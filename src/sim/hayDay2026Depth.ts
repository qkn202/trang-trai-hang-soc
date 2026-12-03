import {
  FARM_CROPS,
  FARM_GOODS,
  FARM_WORKSHOP_RECIPES,
  FarmWorkshopRecipe,
  formatDurationCompactVi,
  getCatalogItem,
  getCropFamily,
  getFarmItemMeta,
} from '../data/catalog';
import { HARVEST_FEAST_TIERS } from '../data/quests';
import { CRAFTED_TO_BARN_EQUIV, createCargoCrates } from '../data/synergiesAndSupply';
import { resolveSeasonFromDayCount, SeasonId } from '../engine/presentationCeiling';
import type {
  CountyFairBasket,
  CountyFairState,
  ExpressCargoCrate,
  FarmCropId,
  FarmGoodId,
  FarmItemId,
  FarmOrderRequirement,
  MultitaskBoardSlot,
  MultitaskEventBoardState,
  MultitaskTaskKind,
} from '../types/game';
import { getVietnamCalendarKey } from './neighborSocial';
import type { ParkSimulation } from './simulation';

function hashDepthSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// ============================================================================
// 1. WORKSHOP QUEUE CANCELLATION (SLOT 1..N, 100% INPUT REFUND)
// ============================================================================

export function resolveWorkshopSlotRecipe(
  goodId: FarmGoodId,
  recipeId?: string,
  workshopGroupId?: string
): FarmWorkshopRecipe | undefined {
  if (recipeId) {
    const exact = FARM_WORKSHOP_RECIPES.find((r) => r.id === recipeId);
    if (exact) return exact;
  }
  if (workshopGroupId) {
    const byGroup = FARM_WORKSHOP_RECIPES.find(
      (r) => r.goodId === goodId && r.workshopGroupId === workshopGroupId
    );
    if (byGroup) return byGroup;
  }
  return FARM_WORKSHOP_RECIPES.find((r) => r.goodId === goodId);
}

export function cancelWorkshopQueueSlot(
  sim: ParkSimulation,
  uid: string,
  slotIndex: number
): { ok: boolean; msg: string; refundedInputs?: FarmOrderRequirement[] } {
  if (sim.isVisitingNeighbor) {
    return { ok: false, msg: 'Chế độ Khách Tham Quan — không thể huỷ khay lò nhà bạn bè!' };
  }
  const b = sim.state.buildings.find((x) => x.uid === uid);
  if (!b) return { ok: false, msg: 'Không tìm thấy xưởng chế biến!' };
  const queue = b.workshopQueue;
  if (!Array.isArray(queue) || queue.length === 0) {
    return { ok: false, msg: 'Hàng đợi xưởng hiện đang trống!' };
  }
  if (!Number.isInteger(slotIndex) || slotIndex < 0 || slotIndex >= queue.length) {
    return { ok: false, msg: 'Khay hàng đợi không hợp lệ!' };
  }
  if (slotIndex === 0) {
    return { ok: false, msg: 'Không thể huỷ khay #1 đang chế biến trong lò!' };
  }

  const item = getCatalogItem(b.itemId);
  const slot = queue[slotIndex];
  const recipe = resolveWorkshopSlotRecipe(slot.goodId, slot.recipeId, item?.workshopGroupId);

  // Refund 100% inputs directly into Barn even when Barn is near/at capacity
  const refundedInputs: FarmOrderRequirement[] = [];
  if (recipe && !sim.state.sandboxMode) {
    const barn = sim.ensureFarmBarn();
    for (const req of recipe.inputs) {
      if (req.itemId in FARM_CROPS) {
        const cid = req.itemId as FarmCropId;
        barn.crops[cid] = (barn.crops[cid] ?? 0) + req.qty;
      } else if (req.itemId in FARM_GOODS) {
        const gid = req.itemId as FarmGoodId;
        barn.goods[gid] = (barn.goods[gid] ?? 0) + req.qty;
      }
      refundedInputs.push({ itemId: req.itemId, qty: req.qty });
    }
  }

  queue.splice(slotIndex, 1);

  // Shift subsequent waiting slots earlier smoothly with zero gap
  for (let i = slotIndex; i < queue.length; i++) {
    const cur = queue[i];
    const dur = Math.max(1000, cur.endsAt - cur.startedAt);
    const prevEnd = queue[i - 1].endsAt;
    cur.startedAt = prevEnd;
    cur.endsAt = prevEnd + dur;
  }

  const outMeta = FARM_GOODS[slot.goodId];
  const recipeTitle = recipe?.name ?? outMeta.name;
  sim.audio.playClick();
  sim.saveToStorage();
  sim.onUiChange?.();
  const msg = `✕ Đã huỷ khay #${slotIndex + 1} (${outMeta.emoji} ${recipeTitle}) và hoàn 100% nguyên liệu vào Kho Đỏ!`;
  sim.onToast?.(msg, outMeta.emoji);
  return { ok: true, msg, refundedInputs };
}

// ============================================================================
// 2. APIARY POLLINATION SYNERGY & SEASONAL FARM SYNERGY
// ============================================================================

export const APIARY_POLLINATION_RADIUS_TILES = 10;
export const APIARY_POLLINATION_STEP_PCT = 5;
export const APIARY_POLLINATION_MAX_PCT = 25;

export interface ApiaryPollinationInfo {
  hasApiary: boolean;
  apiaryUid: string | null;
  nearbySourceCount: number;
  countedSources: number;
  maxCountedSources: number;
  reductionPct: number; // 0..25
  speedMult: number; // 0.75..1.0
  radiusTiles: number;
  summaryVi: string;
}

export function computeApiaryPollinationInfo(
  sim: ParkSimulation,
  buildingUid?: string
): ApiaryPollinationInfo {
  const now = Date.now();
  const apiary = buildingUid
    ? sim.state.buildings.find((b) => b.uid === buildingUid && b.itemId === 'burrow_cider_apiary')
    : sim.state.buildings.find((b) => b.itemId === 'burrow_cider_apiary');

  if (!apiary) {
    return {
      hasApiary: false,
      apiaryUid: null,
      nearbySourceCount: 0,
      countedSources: 0,
      maxCountedSources: 5,
      reductionPct: 0,
      speedMult: 1.0,
      radiusTiles: APIARY_POLLINATION_RADIUS_TILES,
      summaryVi: 'Chưa dựng Xưởng Ép Táo & Tổ Ong trong thung lũng.',
    };
  }

  let nearbySourceCount = 0;
  for (const b of sim.state.buildings) {
    if (b.uid === apiary.uid) continue;
    if (now < b.constructEndsAt) continue;
    const dist = Math.hypot(b.gx - apiary.gx, b.gy - apiary.gy);
    if (dist > APIARY_POLLINATION_RADIUS_TILES) continue;

    const item = getCatalogItem(b.itemId);
    if (!item) continue;

    const isBloomingFlowerPlot = Boolean(
      item.isFarmlandPlot && b.cropId && FARM_CROPS[b.cropId]?.isFlowerCrop
    );
    const isFlowerGarden = b.itemId === 'burrow_flower_garden';
    const isHealthyAppleOrchard = b.itemId === 'burrow_apple_orchard' && !b.needsTreeRevival;

    if (isBloomingFlowerPlot || isFlowerGarden || isHealthyAppleOrchard) {
      nearbySourceCount++;
    }
  }

  const countedSources = Math.min(5, nearbySourceCount);
  const reductionPct = Math.min(APIARY_POLLINATION_MAX_PCT, countedSources * APIARY_POLLINATION_STEP_PCT);
  const speedMult = Number((1 - reductionPct / 100).toFixed(2));
  const summaryVi =
    reductionPct > 0
      ? `🍯 Thụ Phấn Hoa Vườn: −${reductionPct}% giờ ủ mật/ép táo (${countedSources}/5 nguồn hoa & vườn táo trong bán kính ${APIARY_POLLINATION_RADIUS_TILES} ô)`
      : `🍯 Đặt luống hoa nở, Vườn Hoa hoặc Vườn Táo trong bán kính ${APIARY_POLLINATION_RADIUS_TILES} ô để giảm tới −25% giờ ủ mật!`;

  return {
    hasApiary: true,
    apiaryUid: apiary.uid,
    nearbySourceCount,
    countedSources,
    maxCountedSources: 5,
    reductionPct,
    speedMult,
    radiusTiles: APIARY_POLLINATION_RADIUS_TILES,
    summaryVi,
  };
}

export interface SeasonFarmSynergyInfo {
  seasonId: SeasonId;
  nameVi: string;
  emoji: string;
  dayInSeason: number;
  daysPerSeason: number;
  cropSpeedMult: number;
  workshopGroupId?: string;
  workshopSpeedMult: number;
  cropBonusSummaryVi: string;
  workshopBonusSummaryVi?: string;
  shortBadgeVi: string;
}

export function getActiveSeasonFarmSynergy(
  sim: ParkSimulation,
  overrideSeason?: SeasonId | 'auto'
): SeasonFarmSynergyInfo {
  const effectiveOverride: SeasonId | 'auto' =
    overrideSeason !== undefined
      ? overrideSeason
      : sim.state.settings?.yuleThemeMode !== 'off' &&
          typeof sim.isWinterMainMapActive === 'function' &&
          sim.isWinterMainMapActive()
        ? 'winter'
        : 'auto';
  const profile = resolveSeasonFromDayCount(sim.state.level ?? 1, effectiveOverride);

  if (profile.id === 'spring') {
    return {
      seasonId: 'spring',
      nameVi: profile.nameVi,
      emoji: '🌸',
      dayInSeason: profile.dayInSeason,
      daysPerSeason: profile.daysPerSeason,
      cropSpeedMult: 0.85,
      workshopSpeedMult: 1.0,
      cropBonusSummaryVi: 'Các loài Hoa cảnh nở nhanh hơn −15%',
      shortBadgeVi: '🌸 Xuân: Hoa −15%',
    };
  }
  if (profile.id === 'summer') {
    return {
      seasonId: 'summer',
      nameVi: profile.nameVi,
      emoji: '🌻',
      dayInSeason: profile.dayInSeason,
      daysPerSeason: profile.daysPerSeason,
      cropSpeedMult: 0.85,
      workshopSpeedMult: 1.0,
      cropBonusSummaryVi: 'Ngũ cốc (Lúa Mì, Bắp Ngọt) chín nhanh hơn −15%',
      shortBadgeVi: '🌻 Hạ: Ngũ cốc −15%',
    };
  }
  if (profile.id === 'autumn') {
    return {
      seasonId: 'autumn',
      nameVi: profile.nameVi,
      emoji: '🍁',
      dayInSeason: profile.dayInSeason,
      daysPerSeason: profile.daysPerSeason,
      cropSpeedMult: 0.8,
      workshopSpeedMult: 1.0,
      cropBonusSummaryVi: 'Rau củ quả & Nấm Sáng chín nhanh hơn −20%',
      shortBadgeVi: '🍁 Thu: Rau củ & Nấm −20%',
    };
  }
  return {
    seasonId: 'winter',
    nameVi: profile.nameVi,
    emoji: '❄️',
    dayInSeason: profile.dayInSeason,
    daysPerSeason: profile.daysPerSeason,
    cropSpeedMult: 0.8,
    workshopGroupId: 'molly_kitchen',
    workshopSpeedMult: 0.9,
    cropBonusSummaryVi: 'Cây vụ Đông & Giáng Sinh Việt Nam chín nhanh hơn −20%',
    workshopBonusSummaryVi: 'Lò Bánh Bà Molly nướng nhanh hơn −10%',
    shortBadgeVi: '❄️ Đông: Cây Lễ Hội −20% · Lò Bà Molly −10%',
  };
}

export function getSeasonCropSpeedMult(
  sim: ParkSimulation,
  cropId: FarmCropId,
  overrideSeason?: SeasonId | 'auto'
): number {
  const syn = getActiveSeasonFarmSynergy(sim, overrideSeason);
  const crop = FARM_CROPS[cropId];
  if (!crop) return 1.0;
  if (syn.seasonId === 'spring') {
    return crop.isFlowerCrop ? 0.85 : 1.0;
  }
  if (syn.seasonId === 'summer') {
    return getCropFamily(cropId) === 'grain' ? 0.85 : 1.0;
  }
  if (syn.seasonId === 'autumn') {
    return getCropFamily(cropId) === 'produce' || cropId === 'glow_mushroom' ? 0.8 : 1.0;
  }
  return cropId.startsWith('yule_') || cropId.startsWith('vn_') ? 0.8 : 1.0;
}

export function getSeasonWorkshopSpeedMult(
  sim: ParkSimulation,
  workshopGroupId: string | undefined,
  overrideSeason?: SeasonId | 'auto'
): number {
  if (!workshopGroupId) return 1.0;
  const syn = getActiveSeasonFarmSynergy(sim, overrideSeason);
  if (syn.seasonId === 'winter' && workshopGroupId === 'molly_kitchen') {
    return syn.workshopSpeedMult;
  }
  return 1.0;
}

// ============================================================================
// 3. COUNTY FAIR DAILY RIBBONS & 7-DAY CALENDAR STAMPS
// ============================================================================

export interface CountyFairRibbonMilestoneDef {
  tier: 100 | 200 | 300;
  ribbonsRequired: 100 | 200 | 300;
  labelVi: string;
  rewardSickle: number;
  rewardCompost?: number;
  rewardMorningDew?: number;
  rewardMugglePlug?: number;
  rewardTimeSand?: number;
  rewardLabelVi: string;
}

export const COUNTY_FAIR_RIBBON_MILESTONES: readonly CountyFairRibbonMilestoneDef[] = [
  {
    tier: 100,
    ribbonsRequired: 100,
    labelVi: 'Mốc 100 Ruy-băng',
    rewardSickle: 45,
    rewardCompost: 1,
    rewardLabelVi: '+45 Sickle · +1 🌿 Phân Ủ',
  },
  {
    tier: 200,
    ribbonsRequired: 200,
    labelVi: 'Mốc 200 Ruy-băng',
    rewardSickle: 75,
    rewardMorningDew: 1,
    rewardLabelVi: '+75 Sickle · +1 🧪 Sương Mai',
  },
  {
    tier: 300,
    ribbonsRequired: 300,
    labelVi: 'Mốc 300 Ruy-băng',
    rewardSickle: 110,
    rewardMugglePlug: 1,
    rewardTimeSand: 1,
    rewardLabelVi: '+110 Sickle · +1 🔌 Phích Cắm · +1 ⏳ Cát',
  },
];

export interface CountyFairStampMilestoneDef {
  dayTarget: 3 | 5 | 7;
  labelVi: string;
  rewardSickle: number;
  rewardCompost?: number;
  rewardMorningDew?: number;
  rewardMugglePlug?: number;
  rewardTimeSand?: number;
  rewardLabelVi: string;
}

export const COUNTY_FAIR_STAMP_MILESTONES: readonly CountyFairStampMilestoneDef[] = [
  {
    dayTarget: 3,
    labelVi: 'Dấu Ấn 3 Ngày',
    rewardSickle: 80,
    rewardCompost: 2,
    rewardMorningDew: 1,
    rewardLabelVi: '+80 Sickle · +2 🌿 Phân Ủ · +1 🧪 Sương Mai',
  },
  {
    dayTarget: 5,
    labelVi: 'Dấu Ấn 5 Ngày',
    rewardSickle: 120,
    rewardMugglePlug: 1,
    rewardTimeSand: 2,
    rewardLabelVi: '+120 Sickle · +1 🔌 Phích Cắm · +2 ⏳ Cát',
  },
  {
    dayTarget: 7,
    labelVi: 'Đại Rương 7 Ngày Hội Chợ',
    rewardSickle: 185,
    rewardMugglePlug: 1,
    rewardCompost: 2,
    rewardMorningDew: 2,
    rewardTimeSand: 2,
    rewardLabelVi: '+185 Sickle · +1 🔌 · +2 🌿 · +2 🧪 · +2 ⏳',
  },
];

const COUNTY_FAIR_GOOD_POOL: ReadonlyArray<{ id: FarmGoodId; minLevel: number }> = [
  { id: 'cinnamon_apple_pie', minLevel: 1 },
  { id: 'fine_wheat_flour', minLevel: 1 },
  { id: 'farm_egg_wool', minLevel: 1 },
  { id: 'creamy_dairy_milk', minLevel: 1 },
  { id: 'pumpkin_pie', minLevel: 2 },
  { id: 'blossom_honey_jar', minLevel: 3 },
  { id: 'weasley_sweater_w', minLevel: 3 },
  { id: 'honey_apple_cider', minLevel: 4 },
  { id: 'frothy_butterbeer', minLevel: 6 },
  { id: 'choc_frog_sweet', minLevel: 6 },
  { id: 'sprout_growth_elixir', minLevel: 6 },
  { id: 'floral_bouquet_gift', minLevel: 6 },
];

export function buildDailyCountyFairBaskets(level: number, dayKey: string): CountyFairBasket[] {
  const safeLv = Math.max(1, Math.floor(level || 1));
  const seed = hashDepthSeed(`county_fair#${dayKey}`);

  const unlockedCrops = (Object.keys(FARM_CROPS) as FarmCropId[]).filter(
    (cid) => !cid.startsWith('yule_') && !cid.startsWith('vn_') && FARM_CROPS[cid].unlockLevel <= safeLv
  );
  const cropPool: FarmCropId[] = unlockedCrops.length > 0 ? unlockedCrops : ['ottery_wheat'];
  const unlockedGoods = COUNTY_FAIR_GOOD_POOL.filter(
    (g) => g.minLevel <= safeLv && g.id in FARM_GOODS
  ).map((g) => g.id);
  const goodPool: FarmGoodId[] = unlockedGoods.length > 0 ? unlockedGoods : ['cinnamon_apple_pie'];

  const cropId = cropPool[seed % cropPool.length];
  const cropMeta = FARM_CROPS[cropId];
  const cropQty = safeLv >= 10 ? 4 : 3;

  const good1Id = goodPool[(seed >>> 3) % goodPool.length];
  const good1Meta = FARM_GOODS[good1Id];
  const good1Qty = safeLv >= 12 ? 2 : 1;

  const good2Idx = ((seed >>> 6) + 1) % goodPool.length;
  const good2Id = goodPool.length > 1 && goodPool[good2Idx] === good1Id
    ? goodPool[(good2Idx + 1) % goodPool.length]
    : goodPool[good2Idx];
  const good2Meta = FARM_GOODS[good2Id];
  const good2Qty = safeLv >= 8 ? 2 : 1;

  return [
    {
      id: `cf_${dayKey}_0`,
      slotIndex: 0,
      titleVi: 'Giỏ Nông Sản Tươi Sáng',
      emoji: cropMeta.emoji,
      itemId: cropId,
      qty: cropQty,
      rewardRibbons: 45,
      rewardSickle: Math.max(18, Math.round(cropMeta.sellValue * cropQty * 1.45) + 8),
      rewardXp: 16,
      fulfilled: false,
    },
    {
      id: `cf_${dayKey}_1`,
      slotIndex: 1,
      titleVi: 'Giỏ Đặc Sản Xưởng Quê',
      emoji: good1Meta.emoji,
      itemId: good1Id,
      qty: good1Qty,
      rewardRibbons: 75,
      rewardSickle: Math.max(26, Math.round(good1Meta.sellValue * good1Qty * 1.55) + 12),
      rewardXp: 24,
      fulfilled: false,
    },
    {
      id: `cf_${dayKey}_2`,
      slotIndex: 2,
      titleVi: 'Giỏ Tuyển Chọn Hội Chợ',
      emoji: good2Meta.emoji,
      itemId: good2Id,
      qty: good2Qty,
      rewardRibbons: 110,
      rewardSickle: Math.max(38, Math.round(good2Meta.sellValue * good2Qty * 1.65) + 18),
      rewardXp: 34,
      fulfilled: false,
    },
  ];
}

export function ensureCountyFairState(
  sim: ParkSimulation,
  nowMs = Date.now()
): CountyFairState {
  const dayKey = getVietnamCalendarKey(nowMs);
  const cur = sim.state.countyFair;
  if (!cur || !Array.isArray(cur.baskets) || cur.baskets.length !== 3) {
    const fresh: CountyFairState = {
      dayKey,
      dailyRibbons: 0,
      claimedRibbonTiers: [],
      baskets: buildDailyCountyFairBaskets(sim.state.level, dayKey),
      calendarStamps: 0,
      claimedStampMilestones: [],
      totalBasketsFulfilled: 0,
      stampCycleCount: 0,
    };
    sim.state.countyFair = fresh;
    return fresh;
  }

  if (cur.dayKey !== dayKey) {
    const cycleComplete = cur.calendarStamps >= 7 && cur.claimedStampMilestones.includes(7);
    cur.dayKey = dayKey;
    cur.dailyRibbons = 0;
    cur.claimedRibbonTiers = [];
    cur.baskets = buildDailyCountyFairBaskets(sim.state.level, dayKey);
    if (cycleComplete) {
      cur.calendarStamps = 0;
      cur.claimedStampMilestones = [];
      cur.stampCycleCount = (cur.stampCycleCount ?? 0) + 1;
    }
  }

  return cur;
}

export function addCountyFairRibbons(
  sim: ParkSimulation,
  amount: number,
  nowMs = Date.now()
): number {
  if (amount <= 0) return 0;
  const cf = ensureCountyFairState(sim, nowMs);
  const add = Math.max(1, Math.round(amount));
  cf.dailyRibbons = Math.min(9999, (cf.dailyRibbons ?? 0) + add);
  return cf.dailyRibbons;
}

export function fulfillCountyFairBasket(
  sim: ParkSimulation,
  basketId: string,
  nowMs = Date.now()
): { ok: boolean; msg: string; ribbonsEarned: number; stampedToday: boolean } {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return {
      ok: false,
      msg: 'Hãy về Trang Trại Hang Sóc để giao giỏ hàng Hội Chợ!',
      ribbonsEarned: 0,
      stampedToday: false,
    };
  }
  const cf = ensureCountyFairState(sim, nowMs);
  const basket = cf.baskets.find((b) => b.id === basketId);
  if (!basket) {
    return { ok: false, msg: 'Không tìm thấy giỏ hàng Hội Chợ này!', ribbonsEarned: 0, stampedToday: false };
  }
  if (basket.fulfilled) {
    return { ok: false, msg: 'Giỏ hàng này đã được giao xong hôm nay rồi!', ribbonsEarned: 0, stampedToday: false };
  }

  const have = sim.getFarmItemCount(basket.itemId);
  const meta = getFarmItemMeta(basket.itemId);
  if (!sim.state.sandboxMode && have < basket.qty) {
    return {
      ok: false,
      msg: `Kho Đỏ còn thiếu ${basket.qty - have} ${meta.emoji} ${meta.name} cho "${basket.titleVi}"!`,
      ribbonsEarned: 0,
      stampedToday: false,
    };
  }

  if (!sim.state.sandboxMode) {
    sim.consumeFarmItemFromBarn(basket.itemId, basket.qty);
  }
  basket.fulfilled = true;
  cf.dailyRibbons = Math.min(9999, cf.dailyRibbons + basket.rewardRibbons);
  cf.totalBasketsFulfilled = (cf.totalBasketsFulfilled ?? 0) + 1;

  let stampedToday = false;
  if (cf.dailyStampedDayKey !== cf.dayKey) {
    cf.dailyStampedDayKey = cf.dayKey;
    cf.calendarStamps = Math.min(7, Math.max(0, cf.calendarStamps) + 1);
    stampedToday = true;
  }

  sim.state.galleons += basket.rewardSickle;
  sim.state.finance.shopRevenue += basket.rewardSickle;
  sim.addXp(basket.rewardXp);
  sim.addHarvestFeastPoints(12);
  sim.recordQuestProgress('harvest_galleons', undefined, basket.rewardSickle);
  sim.recordQuestProgress('load_river_boat', undefined, 1);
  sim.recordFarmScoreAction('county_fair_basket', { nowMs });
  sim.audio.playCoinChime?.();
  sim.audio.playHarvestBubble();
  sim.onRewardFly?.('galleons', basket.rewardSickle);

  const stampTag = stampedToday ? ` · 📅 Đóng dấu Ngày ${cf.calendarStamps}/7!` : '';
  const msg = `🎀 Giao "${basket.titleVi}" (${basket.qty} ${meta.emoji}): +${basket.rewardRibbons} 🎀 · +${basket.rewardSickle} Sickle · +${basket.rewardXp} ⭐${stampTag}`;
  sim.onToast?.(msg, '🎀');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg, ribbonsEarned: basket.rewardRibbons, stampedToday };
}

export function claimCountyFairRibbonMilestone(
  sim: ParkSimulation,
  tier: 100 | 200 | 300,
  nowMs = Date.now()
): { ok: boolean; msg: string } {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return { ok: false, msg: 'Hãy về vườn nhà để nhận mốc thưởng Ruy-băng Hội Chợ!' };
  }
  const cf = ensureCountyFairState(sim, nowMs);
  const def = COUNTY_FAIR_RIBBON_MILESTONES.find((m) => m.tier === tier);
  if (!def) return { ok: false, msg: 'Mốc Ruy-băng không hợp lệ!' };
  if (cf.claimedRibbonTiers.includes(tier)) {
    return { ok: false, msg: `Bạn đã nhận mốc ${tier} Ruy-băng hôm nay rồi!` };
  }
  if (!sim.state.sandboxMode && cf.dailyRibbons < def.ribbonsRequired) {
    return {
      ok: false,
      msg: `Cần đạt ${def.ribbonsRequired} 🎀 Ruy-băng hôm nay (hiện có ${cf.dailyRibbons}/${def.ribbonsRequired})!`,
    };
  }

  cf.claimedRibbonTiers.push(tier);
  cf.claimedRibbonTiers.sort((a, b) => a - b);
  sim.state.galleons += def.rewardSickle;
  sim.state.finance.harvestRevenue += def.rewardSickle;
  if (def.rewardCompost) {
    sim.state.herbalCompost = Math.min(99999, Math.max(0, Math.floor(sim.state.herbalCompost ?? 0)) + def.rewardCompost);
  }
  if (def.rewardMorningDew) {
    sim.state.morningDewPhials = Math.min(99, Math.max(0, Math.floor(sim.state.morningDewPhials ?? 0)) + def.rewardMorningDew);
  }
  if (def.rewardMugglePlug) {
    const barn = sim.ensureFarmBarn();
    barn.goods.muggle_plug_kit = (barn.goods.muggle_plug_kit ?? 0) + def.rewardMugglePlug;
  }
  if (def.rewardTimeSand) {
    sim.state.timeSand += def.rewardTimeSand;
    sim.onRewardFly?.('sand', def.rewardTimeSand);
  }
  sim.addHarvestFeastPoints(15);
  sim.onRewardFly?.('galleons', def.rewardSickle);
  sim.audio.playLevelUp();
  const msg = `🎁 Nhận ${def.labelVi}: ${def.rewardLabelVi}!`;
  sim.onToast?.(msg, '🎁');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg };
}

export function claimCountyFairStampMilestone(
  sim: ParkSimulation,
  dayTarget: 3 | 5 | 7,
  nowMs = Date.now()
): { ok: boolean; msg: string } {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return { ok: false, msg: 'Hãy về vườn nhà để mở Rương Lịch Đóng Dấu 7 Ngày!' };
  }
  const cf = ensureCountyFairState(sim, nowMs);
  const def = COUNTY_FAIR_STAMP_MILESTONES.find((m) => m.dayTarget === dayTarget);
  if (!def) return { ok: false, msg: 'Mốc Dấu Ấn Lịch không hợp lệ!' };
  if (cf.claimedStampMilestones.includes(dayTarget)) {
    return { ok: false, msg: `Bạn đã mở Rương Dấu Ấn Ngày ${dayTarget} trong chu kỳ này rồi!` };
  }
  if (!sim.state.sandboxMode && cf.calendarStamps < dayTarget) {
    return {
      ok: false,
      msg: `Cần tích đủ ${dayTarget} dấu ấn lịch Hội Chợ (hiện có ${cf.calendarStamps}/${dayTarget})!`,
    };
  }

  cf.claimedStampMilestones.push(dayTarget);
  cf.claimedStampMilestones.sort((a, b) => a - b);
  sim.state.galleons += def.rewardSickle;
  sim.state.finance.harvestRevenue += def.rewardSickle;
  if (def.rewardCompost) {
    sim.state.herbalCompost = Math.min(99999, Math.max(0, Math.floor(sim.state.herbalCompost ?? 0)) + def.rewardCompost);
  }
  if (def.rewardMorningDew) {
    sim.state.morningDewPhials = Math.min(99, Math.max(0, Math.floor(sim.state.morningDewPhials ?? 0)) + def.rewardMorningDew);
  }
  if (def.rewardMugglePlug) {
    const barn = sim.ensureFarmBarn();
    barn.goods.muggle_plug_kit = (barn.goods.muggle_plug_kit ?? 0) + def.rewardMugglePlug;
  }
  if (def.rewardTimeSand) {
    sim.state.timeSand += def.rewardTimeSand;
    sim.onRewardFly?.('sand', def.rewardTimeSand);
  }
  sim.addHarvestFeastPoints(dayTarget === 7 ? 30 : 18);
  sim.onRewardFly?.('galleons', def.rewardSickle);
  sim.audio.playLevelUp();
  if (dayTarget === 7) sim.launchFireworksShow(6);
  const msg = `📅 Mở ${def.labelVi}: ${def.rewardLabelVi}!`;
  sim.onToast?.(msg, '🏆');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg };
}

// ============================================================================
// 4. MULTITASK 4-SLOT EVENT BOARD (CONCURRENT PROGRESS + FREE 5M TRASH)
// ============================================================================

export const MULTITASK_SLOT_COUNT = 4;
export const MULTITASK_DAILY_LIMIT = 15;
export const MULTITASK_TRASH_COOLDOWN_MS = 300_000; // 5 phút

export function getMultitaskDailyStatus(
  board: MultitaskEventBoardState,
  sandboxMode = false
): {
  dailyClaimed: number;
  dailyLimit: number;
  dailyRemaining: number;
  limitReached: boolean;
} {
  const dailyClaimed = Math.max(0, Math.floor(board.dailyCompletedCount ?? 0));
  const dailyRemaining = sandboxMode
    ? MULTITASK_DAILY_LIMIT
    : Math.max(0, MULTITASK_DAILY_LIMIT - dailyClaimed);
  return {
    dailyClaimed,
    dailyLimit: MULTITASK_DAILY_LIMIT,
    dailyRemaining,
    limitReached: !sandboxMode && dailyClaimed >= MULTITASK_DAILY_LIMIT,
  };
}

interface MultitaskTemplateDef {
  kind: MultitaskTaskKind;
  emoji: string;
  minLevel: number;
  baseTarget: number;
  highTarget: number;
  rewardRibbons: number;
  rewardSickle: number;
  rewardXp: number;
  formatTitle: (target: number) => string;
}

const MULTITASK_TEMPLATES: readonly MultitaskTemplateDef[] = [
  {
    kind: 'harvest_crop',
    emoji: '🌾',
    minLevel: 1,
    baseTarget: 3,
    highTarget: 5,
    rewardRibbons: 40,
    rewardSickle: 24,
    rewardXp: 14,
    formatTitle: (n) => `Thu hoạch ${n} luống nông sản`,
  },
  {
    kind: 'water_crop',
    emoji: '💧',
    minLevel: 1,
    baseTarget: 2,
    highTarget: 4,
    rewardRibbons: 35,
    rewardSickle: 18,
    rewardXp: 12,
    formatTitle: (n) => `Tưới nước ${n} luống cây`,
  },
  {
    kind: 'pasture_feed',
    emoji: '🐾',
    minLevel: 1,
    baseTarget: 2,
    highTarget: 3,
    rewardRibbons: 40,
    rewardSickle: 22,
    rewardXp: 14,
    formatTitle: (n) => `Cho thú đồng cỏ ăn ${n} lần`,
  },
  {
    kind: 'workshop_craft',
    emoji: '🔥',
    minLevel: 1,
    baseTarget: 1,
    highTarget: 2,
    rewardRibbons: 50,
    rewardSickle: 32,
    rewardXp: 18,
    formatTitle: (n) => `Ra lò ${n} sản phẩm xưởng`,
  },
  {
    kind: 'owl_order',
    emoji: '🦉',
    minLevel: 1,
    baseTarget: 1,
    highTarget: 2,
    rewardRibbons: 55,
    rewardSickle: 35,
    rewardXp: 20,
    formatTitle: (n) => `Giao ${n} Đơn Hàng Cú`,
  },
  {
    kind: 'visitor_sale',
    emoji: '🧺',
    minLevel: 1,
    baseTarget: 1,
    highTarget: 2,
    rewardRibbons: 45,
    rewardSickle: 28,
    rewardXp: 16,
    formatTitle: (n) => `Bán hàng cho ${n} khách ghé cổng`,
  },
  {
    kind: 'stand_claim',
    emoji: '🪙',
    minLevel: 1,
    baseTarget: 1,
    highTarget: 2,
    rewardRibbons: 45,
    rewardSickle: 28,
    rewardXp: 16,
    formatTitle: (n) => `Thu tiền ${n} ô Sạp Đầu Ngõ`,
  },
  {
    kind: 'chain_craft',
    emoji: '⭐',
    minLevel: 4,
    baseTarget: 1,
    highTarget: 1,
    rewardRibbons: 60,
    rewardSickle: 42,
    rewardXp: 24,
    formatTitle: (n) => `Hoàn tất ${n} món Chuỗi Nghệ Nhân`,
  },
];

function buildMultitaskSlot(
  level: number,
  dayKey: string,
  slotIndex: 0 | 1 | 2 | 3,
  seedOffset: number,
  excludeKinds?: ReadonlySet<MultitaskTaskKind>
): MultitaskBoardSlot {
  const safeLv = Math.max(1, Math.floor(level || 1));
  const unlocked = MULTITASK_TEMPLATES.filter((t) => t.minLevel <= safeLv);
  const distinctPool = excludeKinds
    ? unlocked.filter((t) => !excludeKinds.has(t.kind))
    : unlocked;
  const pool = distinctPool.length > 0 ? distinctPool : unlocked;
  const seed = hashDepthSeed(`mt#${dayKey}#${slotIndex}#${seedOffset}`);
  const tpl = pool[seed % pool.length];
  const target = safeLv >= 8 && (seed & 1) === 1 ? tpl.highTarget : tpl.baseTarget;

  return {
    slotIndex,
    id: `mt_${dayKey}_${slotIndex}_${seedOffset}`,
    kind: tpl.kind,
    titleVi: tpl.formatTitle(target),
    emoji: tpl.emoji,
    target,
    progress: 0,
    rewardRibbons: tpl.rewardRibbons,
    rewardSickle: tpl.rewardSickle,
    rewardXp: tpl.rewardXp,
  };
}

export function ensureMultitaskBoard(
  sim: ParkSimulation,
  nowMs = Date.now()
): MultitaskEventBoardState {
  const dayKey = getVietnamCalendarKey(nowMs);
  const cur = sim.state.multitaskBoard;
  if (!cur || !Array.isArray(cur.slots) || cur.slots.length !== MULTITASK_SLOT_COUNT) {
    const usedKinds = new Set<MultitaskTaskKind>();
    const slots: MultitaskBoardSlot[] = [];
    for (let i = 0; i < MULTITASK_SLOT_COUNT; i++) {
      const slot = buildMultitaskSlot(
        sim.state.level,
        dayKey,
        i as 0 | 1 | 2 | 3,
        i,
        usedKinds
      );
      usedKinds.add(slot.kind);
      slots.push(slot);
    }
    const fresh: MultitaskEventBoardState = {
      dayKey,
      seedOffset: MULTITASK_SLOT_COUNT,
      completedCount: 0,
      dailyCompletedCount: 0,
      slots,
    };
    sim.state.multitaskBoard = fresh;
    return fresh;
  }

  if (cur.dayKey !== dayKey) {
    cur.dayKey = dayKey;
    cur.dailyCompletedCount = 0;
  } else if (typeof cur.dailyCompletedCount !== 'number' || !Number.isFinite(cur.dailyCompletedCount)) {
    cur.dailyCompletedCount = 0;
  }
  tickMultitaskBoard(sim, nowMs);
  return cur;
}

export function tickMultitaskBoard(sim: ParkSimulation, nowMs = Date.now()): boolean {
  const board = sim.state.multitaskBoard;
  if (!board || !Array.isArray(board.slots)) return false;
  const dayKey = getVietnamCalendarKey(nowMs);
  let refreshedAny = false;
  for (let i = 0; i < board.slots.length; i++) {
    const s = board.slots[i];
    if (s?.trashedUntilAt && nowMs >= s.trashedUntilAt) {
      const otherKinds = new Set<MultitaskTaskKind>(
        board.slots
          .filter((_, idx) => idx !== i)
          .map((x) => x.kind)
      );
      board.seedOffset = (board.seedOffset ?? 0) + 1;
      board.slots[i] = buildMultitaskSlot(
        sim.state.level,
        dayKey,
        i as 0 | 1 | 2 | 3,
        board.seedOffset,
        otherKinds
      );
      refreshedAny = true;
    }
  }
  return refreshedAny;
}

export function recordMultitaskProgress(
  sim: ParkSimulation,
  kind: MultitaskTaskKind,
  delta = 1,
  nowMs = Date.now()
): { updatedSlots: number[]; newlyReadySlots: number[] } {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview || delta <= 0) {
    return { updatedSlots: [], newlyReadySlots: [] };
  }
  const board = ensureMultitaskBoard(sim, nowMs);
  if (getMultitaskDailyStatus(board, Boolean(sim.state.sandboxMode)).limitReached) {
    return { updatedSlots: [], newlyReadySlots: [] };
  }
  const step = Math.max(1, Math.floor(delta));
  const updatedSlots: number[] = [];
  const newlyReadySlots: number[] = [];

  for (let i = 0; i < board.slots.length; i++) {
    const slot = board.slots[i];
    if (!slot || slot.kind !== kind) continue;
    if (slot.trashedUntilAt && slot.trashedUntilAt > nowMs) continue;
    if (slot.progress >= slot.target) continue;
    const before = slot.progress;
    slot.progress = Math.min(slot.target, before + step);
    updatedSlots.push(i);
    if (before < slot.target && slot.progress >= slot.target) {
      newlyReadySlots.push(i);
    }
  }

  return { updatedSlots, newlyReadySlots };
}

export function claimMultitaskSlot(
  sim: ParkSimulation,
  slotIndex: number,
  nowMs = Date.now()
): { ok: boolean; msg: string; ribbonsEarned: number; sickleEarned: number; xpEarned: number } {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return {
      ok: false,
      msg: 'Hãy về Trang Trại Hang Sóc để nhận thưởng Bảng Đa Nhiệm!',
      ribbonsEarned: 0,
      sickleEarned: 0,
      xpEarned: 0,
    };
  }
  const board = ensureMultitaskBoard(sim, nowMs);
  if (getMultitaskDailyStatus(board, Boolean(sim.state.sandboxMode)).limitReached) {
    const msg = `⏳ Đã đạt giới hạn ${MULTITASK_DAILY_LIMIT}/${MULTITASK_DAILY_LIMIT} việc Đa Nhiệm hôm nay — làm mới lúc 00:00!`;
    sim.onToast?.(msg, '⏳');
    return { ok: false, msg, ribbonsEarned: 0, sickleEarned: 0, xpEarned: 0 };
  }
  if (!Number.isInteger(slotIndex) || slotIndex < 0 || slotIndex >= board.slots.length) {
    return { ok: false, msg: 'Ô nhiệm vụ không hợp lệ!', ribbonsEarned: 0, sickleEarned: 0, xpEarned: 0 };
  }
  const slot = board.slots[slotIndex];
  if (slot.trashedUntilAt && slot.trashedUntilAt > nowMs) {
    return {
      ok: false,
      msg: 'Ô nhiệm vụ này đang chờ hồi nhiệm vụ mới!',
      ribbonsEarned: 0,
      sickleEarned: 0,
      xpEarned: 0,
    };
  }
  if (!sim.state.sandboxMode && slot.progress < slot.target) {
    return {
      ok: false,
      msg: `Chưa hoàn thành "${slot.titleVi}" (${slot.progress}/${slot.target})!`,
      ribbonsEarned: 0,
      sickleEarned: 0,
      xpEarned: 0,
    };
  }

  const ribbonsEarned = slot.rewardRibbons;
  const sickleEarned = slot.rewardSickle;
  const xpEarned = slot.rewardXp;
  const finishedTitle = slot.titleVi;
  const finishedEmoji = slot.emoji;

  addCountyFairRibbons(sim, ribbonsEarned, nowMs);
  sim.state.galleons += sickleEarned;
  sim.state.finance.harvestRevenue += sickleEarned;
  sim.addXp(xpEarned);
  sim.addHarvestFeastPoints(10);
  sim.recordQuestProgress('harvest_galleons', undefined, sickleEarned);
  sim.recordFarmScoreAction('multitask_claim', { nowMs });

  board.completedCount = (board.completedCount ?? 0) + 1;
  board.dailyCompletedCount = Math.max(0, Math.floor(board.dailyCompletedCount ?? 0)) + 1;
  board.seedOffset = (board.seedOffset ?? 0) + 1;
  const otherKinds = new Set<MultitaskTaskKind>(
    board.slots.filter((_, idx) => idx !== slotIndex).map((x) => x.kind)
  );
  board.slots[slotIndex] = buildMultitaskSlot(
    sim.state.level,
    board.dayKey,
    slotIndex as 0 | 1 | 2 | 3,
    board.seedOffset,
    otherKinds
  );

  sim.audio.playLevelUp();
  sim.onRewardFly?.('galleons', sickleEarned);
  const msg = `${finishedEmoji} Xong "${finishedTitle}": +${ribbonsEarned} 🎀 Ruy-băng · +${sickleEarned} Sickle · +${xpEarned} ⭐!`;
  sim.onToast?.(msg, '🎀');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg, ribbonsEarned, sickleEarned, xpEarned };
}

export function trashMultitaskSlot(
  sim: ParkSimulation,
  slotIndex: number,
  nowMs = Date.now()
): { ok: boolean; msg: string; readyAt?: number } {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return { ok: false, msg: 'Hãy về Trang Trại Hang Sóc để đổi ô nhiệm vụ!' };
  }
  const board = ensureMultitaskBoard(sim, nowMs);
  if (getMultitaskDailyStatus(board, Boolean(sim.state.sandboxMode)).limitReached) {
    return {
      ok: false,
      msg: `⏳ Đã đạt giới hạn ${MULTITASK_DAILY_LIMIT}/${MULTITASK_DAILY_LIMIT} việc Đa Nhiệm hôm nay — làm mới lúc 00:00!`,
    };
  }
  if (!Number.isInteger(slotIndex) || slotIndex < 0 || slotIndex >= board.slots.length) {
    return { ok: false, msg: 'Ô nhiệm vụ không hợp lệ!' };
  }
  const slot = board.slots[slotIndex];
  if (slot.trashedUntilAt && slot.trashedUntilAt > nowMs) {
    const leftSec = Math.ceil((slot.trashedUntilAt - nowMs) / 1000);
    return {
      ok: false,
      msg: `Ô #${slotIndex + 1} đang làm mới (còn ${formatDurationCompactVi(leftSec)})!`,
      readyAt: slot.trashedUntilAt,
    };
  }
  const readyAt = nowMs + MULTITASK_TRASH_COOLDOWN_MS;
  slot.trashedUntilAt = readyAt;
  slot.progress = 0;
  sim.audio.playClick();
  const msg = `🧹 Đã đổi miễn phí ô Đa Nhiệm #${slotIndex + 1} — nhiệm vụ mới sẽ về sau 5 phút!`;
  sim.onToast?.(msg, '🧹');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg, readyAt };
}

// ============================================================================
// 5. ENDLESS HARVEST FEAST BONUS CHESTS & ACTIVE HARVEST FEAST PERKS
// ============================================================================

export const ENDLESS_HARVEST_FEAST_CHEST_COST = 250;
export const HARVEST_FEAST_BARN_BONUS_SLOTS = 15;

export interface HarvestFeastActivePerks {
  barnPerkActive: boolean;
  barnBonusCapacity: number; // +15 when Tier >= 10 claimed
  workshopPerkActive: boolean;
  workshopSpeedMult: number; // 0.9 when Tier >= 20 claimed
  sicklePerkActive: boolean;
  harvestOrderSickleMult: number; // 1.15 when Tier >= 30 claimed
  endlessUnlocked: boolean;
  endlessPoints: number;
  endlessChestCost: number;
  endlessChestsAvailable: number;
  endlessChestsClaimed: number;
  perks: Array<{
    tierRequired: 10 | 20 | 30;
    titleVi: string;
    descVi: string;
    icon: string;
    active: boolean;
  }>;
}

export function getHarvestFeastActivePerks(sim: ParkSimulation): HarvestFeastActivePerks {
  const feast = sim.state.harvestFeast;
  const claimed = Array.isArray(feast?.claimedTiers) ? feast.claimedTiers : [];
  const maxTier = claimed.length > 0 ? Math.max(...claimed) : 0;
  const maxPts = HARVEST_FEAST_TIERS[HARVEST_FEAST_TIERS.length - 1]?.pointsRequired ?? 5300;

  const barnPerkActive = maxTier >= 10;
  const workshopPerkActive = maxTier >= 20;
  const sicklePerkActive = maxTier >= 30;
  const endlessUnlocked =
    claimed.length >= HARVEST_FEAST_TIERS.length || (feast?.points ?? 0) >= maxPts;
  const endlessPoints = Math.max(0, Math.floor(feast?.endlessPoints ?? 0));
  const endlessChestsClaimed = Math.max(0, Math.floor(feast?.endlessChestsClaimed ?? 0));
  const endlessChestsAvailable = endlessUnlocked
    ? Math.floor(endlessPoints / ENDLESS_HARVEST_FEAST_CHEST_COST)
    : 0;

  return {
    barnPerkActive,
    barnBonusCapacity: barnPerkActive ? HARVEST_FEAST_BARN_BONUS_SLOTS : 0,
    workshopPerkActive,
    workshopSpeedMult: workshopPerkActive ? 0.9 : 1.0,
    sicklePerkActive,
    harvestOrderSickleMult: sicklePerkActive ? 1.15 : 1.0,
    endlessUnlocked,
    endlessPoints,
    endlessChestCost: ENDLESS_HARVEST_FEAST_CHEST_COST,
    endlessChestsAvailable,
    endlessChestsClaimed,
    perks: [
      {
        tierRequired: 10,
        titleVi: 'Đặc Quyền Bậc 10 · Kho Đỏ Mở Rộng',
        descVi: '+15 ô sức chứa Kho Nông Sản Đỏ trong suốt mùa tiệc',
        icon: '📦',
        active: barnPerkActive,
      },
      {
        tierRequired: 20,
        titleVi: 'Đặc Quyền Bậc 20 · Bếp Lò Tăng Tốc',
        descVi: '−10% thời gian chế biến toàn bộ Xưởng Hang Sóc',
        icon: '🔥',
        active: workshopPerkActive,
      },
      {
        tierRequired: 30,
        titleVi: 'Đặc Quyền Bậc 30 · Mùa Gặt Sung Túc',
        descVi: '+15% Sickle khi thu hoạch ruộng & giao Đơn Hàng Cú',
        icon: '🪙',
        active: sicklePerkActive,
      },
    ],
  };
}

export function claimEndlessHarvestFeastChest(sim: ParkSimulation): {
  ok: boolean;
  msg: string;
  remainingEndlessPoints: number;
  chestsClaimed: number;
} {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return {
      ok: false,
      msg: 'Hãy về Trang Trại Hang Sóc để mở Rương Mùa Gặt Vô Tận!',
      remainingEndlessPoints: 0,
      chestsClaimed: 0,
    };
  }
  const feast = sim.ensureHarvestFeast();
  const perks = getHarvestFeastActivePerks(sim);
  if (!perks.endlessUnlocked) {
    return {
      ok: false,
      msg: `Hãy chạm mốc Bậc ${HARVEST_FEAST_TIERS.length} Đại Tiệc Mùa Gặt để mở khoá Rương Vô Tận!`,
      remainingEndlessPoints: perks.endlessPoints,
      chestsClaimed: perks.endlessChestsClaimed,
    };
  }
  if (!sim.state.sandboxMode && perks.endlessPoints < ENDLESS_HARVEST_FEAST_CHEST_COST) {
    return {
      ok: false,
      msg: `Cần ${ENDLESS_HARVEST_FEAST_CHEST_COST} 🍁 điểm dư để mở 1 Rương Vô Tận (hiện có ${perks.endlessPoints}/${ENDLESS_HARVEST_FEAST_CHEST_COST})!`,
      remainingEndlessPoints: perks.endlessPoints,
      chestsClaimed: perks.endlessChestsClaimed,
    };
  }

  if (!sim.state.sandboxMode) {
    feast.endlessPoints = Math.max(0, perks.endlessPoints - ENDLESS_HARVEST_FEAST_CHEST_COST);
  }
  feast.endlessChestsClaimed = perks.endlessChestsClaimed + 1;

  sim.state.galleons += 65;
  sim.state.finance.harvestRevenue += 65;
  sim.state.herbalCompost = Math.min(99999, Math.max(0, Math.floor(sim.state.herbalCompost ?? 0)) + 1);
  sim.state.morningDewPhials = Math.min(99, Math.max(0, Math.floor(sim.state.morningDewPhials ?? 0)) + 1);
  sim.state.timeSand += 1;

  sim.audio.playLevelUp();
  sim.onRewardFly?.('galleons', 65);
  sim.onRewardFly?.('sand', 1);
  const msg = `🍁 Mở Rương Mùa Gặt Vô Tận #${feast.endlessChestsClaimed}: +65 Sickle · +1 🌿 Phân Ủ · +1 🧪 Sương Mai · +1 ⏳ Cát!`;
  sim.onToast?.(msg, '🎁');
  sim.saveToStorage();
  sim.onUiChange?.();
  return {
    ok: true,
    msg,
    remainingEndlessPoints: feast.endlessPoints ?? 0,
    chestsClaimed: feast.endlessChestsClaimed,
  };
}

// ============================================================================
// 6. RIVER BOAT MANIFEST FORECAST & FAST-DEPARTURE EARLY BIRD BONUS
// ============================================================================

export const RIVER_BOAT_EARLY_BIRD_WINDOW_SEC = 7200; // 2 hours

export interface RiverBoatNextCargoItem {
  slotIndex: number;
  farmItemId: FarmItemId;
  nameVi: string;
  emoji: string;
  iconSrc: string;
  qtyRequired: number;
  haveInBarn: number;
}

export interface RiverBoatForecastInfo {
  trainIndex: number;
  cargoCrates: ExpressCargoCrate[];
  fulfilledCount: number;
  totalCount: number;
  nextTrainIndex: number;
  nextCargoPreview: RiverBoatNextCargoItem[];
  boatArrivedAt: number;
  earlyBirdWindowSec: number;
  earlyBirdLeftSec: number;
  earlyBirdActive: boolean;
  earlyBirdBonusLabelVi: string;
}

export function getRiverBoatForecastInfo(
  sim: ParkSimulation,
  nowMs = Date.now()
): RiverBoatForecastInfo {
  const supply = sim.state.supply;
  const trainIndex = Math.max(1, Math.floor(supply.cargoTrainIndex || 1));
  const cargoCrates = Array.isArray(supply.cargoCrates) ? supply.cargoCrates : [];
  const fulfilledCount = cargoCrates.filter((c) => c.fulfilled).length;
  const nextTrainIndex = trainIndex + 1;
  const nextCrates = createCargoCrates(sim.state.level, nextTrainIndex);

  const nextCargoPreview: RiverBoatNextCargoItem[] = nextCrates.map((crate, idx) => {
    const farmItemId: FarmItemId = crate.farmItemId ?? CRAFTED_TO_BARN_EQUIV[crate.goodId];
    const meta = getFarmItemMeta(farmItemId);
    return {
      slotIndex: idx,
      farmItemId,
      nameVi: meta.name,
      emoji: meta.emoji,
      iconSrc: meta.iconSrc,
      qtyRequired: crate.qtyRequired,
      haveInBarn: sim.getFarmItemCount(farmItemId),
    };
  });

  const boatArrivedAt =
    typeof supply.boatArrivedAt === 'number' && supply.boatArrivedAt > 0
      ? supply.boatArrivedAt
      : sim.state.lastSavedAt || nowMs;
  const elapsedSec = Math.max(0, Math.floor((nowMs - boatArrivedAt) / 1000));
  const earlyBirdLeftSec = Math.max(0, RIVER_BOAT_EARLY_BIRD_WINDOW_SEC - elapsedSec);

  return {
    trainIndex,
    cargoCrates,
    fulfilledCount,
    totalCount: cargoCrates.length,
    nextTrainIndex,
    nextCargoPreview,
    boatArrivedAt,
    earlyBirdWindowSec: RIVER_BOAT_EARLY_BIRD_WINDOW_SEC,
    earlyBirdLeftSec,
    earlyBirdActive: earlyBirdLeftSec > 0,
    earlyBirdBonusLabelVi: '+30% Sickle · +1 🌿 Phân Ủ',
  };
}
