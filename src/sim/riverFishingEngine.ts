import { FARM_CROPS, getFarmItemMeta } from '../data/catalog';
import type { FarmCropId, GameState, RawIngredientId } from '../types/game';
import type { ParkSimulation } from './simulation';

export type FishingBaitId = 'wheat_bait' | 'herbal_bait' | 'starlight_bait';

export type RiverFishSpeciesId =
  | 'plimpy_glossy'
  | 'ottery_gold_carp'
  | 'baby_giant_squid'
  | 'moonlight_perch'
  | 'grindylow_pearl'
  | 'mist_silver_eel'
  | 'fire_crab_shell'
  | 'kelpie_scale';

export type RiverFishRarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';

export interface FishingBaitRecipe {
  id: FishingBaitId;
  tier: 1 | 2 | 3;
  nameVi: string;
  descVi: string;
  iconSrc: string;
  costSickle: number;
  cropInputs: ReadonlyArray<{ cropId: FarmCropId; qty: number }>;
  yieldQty: number;
  craftXp: number;
  rareWeightBonus: number;
}

export interface RiverFishSpeciesDef {
  id: RiverFishSpeciesId;
  nameVi: string;
  rarity: RiverFishRarity;
  rarityLabelVi: string;
  iconSrc: string;
  minWeightKg: number;
  maxWeightKg: number;
  rewardSickle: number;
  rewardXp: number;
  rewardFeastPoints: number;
  ingredientReward?: { id: RawIngredientId; labelVi: string; qty: number };
  bonusSupply?: 'morning_dew' | 'herbal_compost';
  sweetZoneWidth: number;
  barSpeedPerSec: number;
  loreVi: string;
  baitWeights: Record<FishingBaitId, number>;
}

export interface FishingAlmanacEntry {
  caughtCount: number;
  maxWeightKg: number;
  firstCaughtAt: number;
  lastCaughtAt: number;
}

export interface RiverFishingSession {
  phase: 'casting' | 'nibbling';
  baitId: FishingBaitId;
  castAtMs: number;
  nibbleAtMs: number;
  biteExpiresAtMs: number;
  hookedSpeciesId: RiverFishSpeciesId;
  sweetZoneStart: number; // 0..100
  sweetZoneEnd: number;   // 0..100
  barSpeedPerSec: number; // percent-units per second
  rollSeed: number;
}

export interface RiverCatchRecordSummary {
  success: boolean;
  perfect: boolean;
  speciesId: RiverFishSpeciesId;
  speciesNameVi: string;
  rarity: RiverFishRarity;
  weightKg: number;
  isNewSpecies: boolean;
  isNewRecord: boolean;
  rewardSickle: number;
  rewardXp: number;
  bonusLootVi?: string;
  caughtAtMs: number;
}

export interface RiverFishingState {
  baits: Record<FishingBaitId, number>;
  almanac: Partial<Record<RiverFishSpeciesId, FishingAlmanacEntry>>;
  claimedAlmanacMilestones: number[]; // [4, 8]
  totalCasts: number;
  totalCatches: number;
  perfectCatches: number;
  activeSession: RiverFishingSession | null;
  lastCatch: RiverCatchRecordSummary | null;
}

export interface GameStateWithRiverFishing extends GameState {
  riverFishing?: RiverFishingState;
}

const SPRITE_BASE = '/game/trang-trai-hang-soc/sprites/';

export const FISHING_BAIT_RECIPES: Record<FishingBaitId, FishingBaitRecipe> = {
  wheat_bait: {
    id: 'wheat_bait',
    tier: 1,
    nameVi: 'Mồi Lúa Mạch',
    descVi: 'Viên bột lúa mì thơm nhẹ — dễ dẫn dụ cá đồng nội & sinh vật nước hiền lành.',
    iconSrc: `${SPRITE_BASE}ui_icon_crop_ottery_wheat.webp`,
    costSickle: 15,
    cropInputs: [{ cropId: 'ottery_wheat', qty: 2 }],
    yieldQty: 3,
    craftXp: 6,
    rareWeightBonus: 1.0,
  },
  herbal_bait: {
    id: 'herbal_bait',
    tier: 2,
    nameVi: 'Mồi Thảo Dược',
    descVi: 'Hòa quyện cà rốt mật & bí ngô ngọt — tăng mạnh cơ hội gặp thủy quái quý hiếm.',
    iconSrc: `${SPRITE_BASE}res_herb.webp`,
    costSickle: 35,
    cropInputs: [
      { cropId: 'honey_carrot', qty: 2 },
      { cropId: 'garden_pumpkin', qty: 1 },
    ],
    yieldQty: 3,
    craftXp: 10,
    rareWeightBonus: 1.12,
  },
  starlight_bait: {
    id: 'starlight_bait',
    tier: 3,
    nameVi: 'Mồi Sao Lấp Lánh',
    descVi: 'Ướp tinh hương hoa cúc & táo vườn — mồi thượng hạng săn Vỏ Cua Lửa & Vảy Kelpie!',
    iconSrc: `${SPRITE_BASE}m3_icon_star.webp`,
    costSickle: 75,
    cropInputs: [
      { cropId: 'meadow_daisy', qty: 1 },
      { cropId: 'burrow_apple', qty: 1 },
    ],
    yieldQty: 2,
    craftXp: 16,
    rareWeightBonus: 1.25,
  },
};

export const FISHING_BAIT_ORDER: readonly FishingBaitId[] = [
  'wheat_bait',
  'herbal_bait',
  'starlight_bait',
];

export const RIVER_FISH_SPECIES: readonly RiverFishSpeciesDef[] = [
  {
    id: 'plimpy_glossy',
    nameVi: 'Plimpy Bóng Bẩy',
    rarity: 'common',
    rarityLabelVi: 'Thường',
    iconSrc: `${SPRITE_BASE}m3_gem_sapphire.webp`,
    minWeightKg: 0.4,
    maxWeightKg: 1.8,
    rewardSickle: 22,
    rewardXp: 12,
    rewardFeastPoints: 6,
    sweetZoneWidth: 34,
    barSpeedPerSec: 62,
    loreVi: 'Chú cá cầu chân màng tròn xoe hay rỉa gót ủng ở khúc sông nông quanh Hang Sóc.',
    baitWeights: { wheat_bait: 36, herbal_bait: 16, starlight_bait: 5 },
  },
  {
    id: 'ottery_gold_carp',
    nameVi: 'Cá Chép Vàng Ottery',
    rarity: 'common',
    rarityLabelVi: 'Thường',
    iconSrc: `${SPRITE_BASE}m3_gem_topaz.webp`,
    minWeightKg: 0.8,
    maxWeightKg: 3.5,
    rewardSickle: 28,
    rewardXp: 15,
    rewardFeastPoints: 7,
    bonusSupply: 'herbal_compost',
    sweetZoneWidth: 32,
    barSpeedPerSec: 66,
    loreVi: 'Vảy óng ánh nắng chiều sông Ottery, nổi tiếng mang điềm lành cho vụ gặt sắp tới.',
    baitWeights: { wheat_bait: 34, herbal_bait: 18, starlight_bait: 7 },
  },
  {
    id: 'moonlight_perch',
    nameVi: 'Cá Rô Ánh Trăng',
    rarity: 'uncommon',
    rarityLabelVi: 'Ít Gặp',
    iconSrc: `${SPRITE_BASE}m3_gem_emerald.webp`,
    minWeightKg: 0.6,
    maxWeightKg: 2.6,
    rewardSickle: 40,
    rewardXp: 20,
    rewardFeastPoints: 9,
    ingredientReward: { id: 'mandrake_leaf', labelVi: 'Lá Mandrake', qty: 1 },
    sweetZoneWidth: 28,
    barSpeedPerSec: 74,
    loreVi: 'Ánh vây xanh lam tỏa sáng nhẹ dưới làn nước sương, chỉ nổi lên khi dòng sông yên ả.',
    baitWeights: { wheat_bait: 15, herbal_bait: 24, starlight_bait: 12 },
  },
  {
    id: 'mist_silver_eel',
    nameVi: 'Lươn Bạc Sông Sương',
    rarity: 'uncommon',
    rarityLabelVi: 'Ít Gặp',
    iconSrc: `${SPRITE_BASE}m3_gem_candy_pink.webp`,
    minWeightKg: 1.1,
    maxWeightKg: 4.4,
    rewardSickle: 46,
    rewardXp: 23,
    rewardFeastPoints: 10,
    bonusSupply: 'herbal_compost',
    sweetZoneWidth: 26,
    barSpeedPerSec: 78,
    loreVi: 'Thân dài lấp lánh như dải lụa bạc, uốn lượn cực nhanh qua những đám lau sậy ven bờ.',
    baitWeights: { wheat_bait: 10, herbal_bait: 20, starlight_bait: 14 },
  },
  {
    id: 'baby_giant_squid',
    nameVi: 'Mực Khổng Lồ Con',
    rarity: 'rare',
    rarityLabelVi: 'Quý Hiếm',
    iconSrc: `${SPRITE_BASE}m3_gem_amethyst.webp`,
    minWeightKg: 2.5,
    maxWeightKg: 9.2,
    rewardSickle: 68,
    rewardXp: 32,
    rewardFeastPoints: 13,
    ingredientReward: { id: 'magic_cacao', labelVi: 'Hạt Ca Cao Phép', qty: 1 },
    sweetZoneWidth: 22,
    barSpeedPerSec: 86,
    loreVi: 'Họ hàng thân thiện của sinh vật Hồ Đen — rất thích được quăng bánh mì nướng và vẫy xúc tu chào!',
    baitWeights: { wheat_bait: 3, herbal_bait: 10, starlight_bait: 18 },
  },
  {
    id: 'grindylow_pearl',
    nameVi: 'Ngọc Trai Grindylow',
    rarity: 'rare',
    rarityLabelVi: 'Quý Hiếm',
    iconSrc: `${SPRITE_BASE}ui_icon_herb_elixir.webp`,
    minWeightKg: 0.2,
    maxWeightKg: 0.9,
    rewardSickle: 76,
    rewardXp: 36,
    rewardFeastPoints: 14,
    bonusSupply: 'morning_dew',
    sweetZoneWidth: 22,
    barSpeedPerSec: 88,
    loreVi: 'Viên ngọc nước ngọt phản chiếu ánh cầu vồng mà đám Grindylow đánh rơi giữa đám rong.',
    baitWeights: { wheat_bait: 2, herbal_bait: 8, starlight_bait: 18 },
  },
  {
    id: 'fire_crab_shell',
    nameVi: 'Vỏ Cua Lửa',
    rarity: 'epic',
    rarityLabelVi: 'Sử Thi',
    iconSrc: `${SPRITE_BASE}m3_gem_ruby.webp`,
    minWeightKg: 1.5,
    maxWeightKg: 5.8,
    rewardSickle: 112,
    rewardXp: 48,
    rewardFeastPoints: 16,
    ingredientReward: { id: 'starlight_dust', labelVi: 'Bụi Ánh Sao', qty: 1 },
    sweetZoneWidth: 19,
    barSpeedPerSec: 94,
    loreVi: 'Chiếc mai nạm đá quý lấp lánh trôi dạt từ vùng nước ấm — báu vật ai cũng muốn lưu vào Tuyển Tập.',
    baitWeights: { wheat_bait: 0, herbal_bait: 3, starlight_bait: 16 },
  },
  {
    id: 'kelpie_scale',
    nameVi: 'Vảy Kelpie',
    rarity: 'legendary',
    rarityLabelVi: 'Huyền Thoại',
    iconSrc: `${SPRITE_BASE}m3_icon_star.webp`,
    minWeightKg: 3.0,
    maxWeightKg: 14.5,
    rewardSickle: 165,
    rewardXp: 65,
    rewardFeastPoints: 20,
    ingredientReward: { id: 'starlight_dust', labelVi: 'Bụi Ánh Sao', qty: 2 },
    bonusSupply: 'morning_dew',
    sweetZoneWidth: 18,
    barSpeedPerSec: 100,
    loreVi: 'Chiếc vảy lục bảo huyền thoại của thủy mã Kelpie ẩn mình giữa sương sớm sông Ottery!',
    baitWeights: { wheat_bait: 0, herbal_bait: 1, starlight_bait: 10 },
  },
];

export const RIVER_FISH_BY_ID: Record<RiverFishSpeciesId, RiverFishSpeciesDef> = Object.fromEntries(
  RIVER_FISH_SPECIES.map((s) => [s.id, s])
) as Record<RiverFishSpeciesId, RiverFishSpeciesDef>;

export interface FishingAlmanacMilestoneDef {
  speciesTarget: 4 | 8;
  titleVi: string;
  rewardSickle: number;
  rewardStars: number;
  rewardMorningDew?: number;
  rewardTimeSand?: number;
  rewardLabelVi: string;
}

export const FISHING_ALMANAC_MILESTONES: readonly FishingAlmanacMilestoneDef[] = [
  {
    speciesTarget: 4,
    titleVi: 'Mốc 4/8 Loài Sông Ottery',
    rewardSickle: 150,
    rewardStars: 1,
    rewardMorningDew: 2,
    rewardLabelVi: '+150 Sickle · +1 Sao · +2 Sương Mai',
  },
  {
    speciesTarget: 8,
    titleVi: 'Trọn Bộ 8/8 Tuyển Tập Bến Sông',
    rewardSickle: 350,
    rewardStars: 2,
    rewardTimeSand: 3,
    rewardLabelVi: '+350 Sickle · +2 Sao · +3 Cát Thời Gian',
  },
];

function hashFishingSeed(seed: number): number {
  let x = (seed ^ 0x9e3779b9) >>> 0;
  x = Math.imul(x ^ (x >>> 16), 0x85ebca6b) >>> 0;
  x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35) >>> 0;
  return (x ^ (x >>> 16)) >>> 0;
}

function resolveState(stateOrSim: ParkSimulation | GameState): GameStateWithRiverFishing {
  return ('state' in stateOrSim ? stateOrSim.state : stateOrSim) as GameStateWithRiverFishing;
}

export function createInitialRiverFishingState(): RiverFishingState {
  return {
    baits: {
      wheat_bait: 2,
      herbal_bait: 0,
      starlight_bait: 0,
    },
    almanac: {},
    claimedAlmanacMilestones: [],
    totalCasts: 0,
    totalCatches: 0,
    perfectCatches: 0,
    activeSession: null,
    lastCatch: null,
  };
}

export function sanitizeRiverFishingState(
  raw: Partial<RiverFishingState> | undefined | null
): RiverFishingState {
  const base = createInitialRiverFishingState();
  if (!raw || typeof raw !== 'object') return base;

  const baits: Record<FishingBaitId, number> = {
    wheat_bait: Math.max(0, Math.min(999, Math.floor(Number(raw.baits?.wheat_bait) || 0))),
    herbal_bait: Math.max(0, Math.min(999, Math.floor(Number(raw.baits?.herbal_bait) || 0))),
    starlight_bait: Math.max(0, Math.min(999, Math.floor(Number(raw.baits?.starlight_bait) || 0))),
  };

  const almanac: Partial<Record<RiverFishSpeciesId, FishingAlmanacEntry>> = {};
  if (raw.almanac && typeof raw.almanac === 'object') {
    for (const [id, entry] of Object.entries(raw.almanac)) {
      if (!(id in RIVER_FISH_BY_ID) || !entry || typeof entry !== 'object') continue;
      const caughtCount = Math.max(0, Math.min(99_999, Math.floor(Number(entry.caughtCount) || 0)));
      if (caughtCount <= 0) continue;
      almanac[id as RiverFishSpeciesId] = {
        caughtCount,
        maxWeightKg: Math.max(0.1, Math.min(99.9, Number(entry.maxWeightKg) || 0.5)),
        firstCaughtAt: Math.max(0, Math.round(Number(entry.firstCaughtAt) || 0)),
        lastCaughtAt: Math.max(0, Math.round(Number(entry.lastCaughtAt) || 0)),
      };
    }
  }

  const claimed = Array.isArray(raw.claimedAlmanacMilestones)
    ? raw.claimedAlmanacMilestones.filter((n): n is number => n === 4 || n === 8)
    : [];

  return {
    baits,
    almanac,
    claimedAlmanacMilestones: Array.from(new Set(claimed)).sort((a, b) => a - b),
    totalCasts: Math.max(0, Math.min(999_999, Math.floor(Number(raw.totalCasts) || 0))),
    totalCatches: Math.max(0, Math.min(999_999, Math.floor(Number(raw.totalCatches) || 0))),
    perfectCatches: Math.max(0, Math.min(999_999, Math.floor(Number(raw.perfectCatches) || 0))),
    activeSession: null, // Always start cleanly idle after reload
    lastCatch: raw.lastCatch && typeof raw.lastCatch === 'object' && raw.lastCatch.speciesId in RIVER_FISH_BY_ID
      ? raw.lastCatch
      : null,
  };
}

export function ensureRiverFishingState(
  stateOrSim: ParkSimulation | GameState
): RiverFishingState {
  const state = resolveState(stateOrSim);
  if (!state.riverFishing || typeof state.riverFishing !== 'object') {
    state.riverFishing = createInitialRiverFishingState();
  } else if (!state.riverFishing.baits || typeof state.riverFishing.baits !== 'object') {
    state.riverFishing = sanitizeRiverFishingState(state.riverFishing);
  }
  return state.riverFishing;
}

export function getFishingAlmanacProgress(stateOrSim: ParkSimulation | GameState): {
  discoveredCount: number;
  totalSpecies: number;
  completionPct: number;
  totalCatches: number;
} {
  const rf = ensureRiverFishingState(stateOrSim);
  const discoveredCount = RIVER_FISH_SPECIES.filter(
    (sp) => (rf.almanac[sp.id]?.caughtCount ?? 0) > 0
  ).length;
  const totalSpecies = RIVER_FISH_SPECIES.length;
  return {
    discoveredCount,
    totalSpecies,
    completionPct: Math.round((discoveredCount / Math.max(1, totalSpecies)) * 100),
    totalCatches: rf.totalCatches,
  };
}

export function rollRiverFishSpecies(baitId: FishingBaitId, seed: number): RiverFishSpeciesDef {
  const h = hashFishingSeed(seed);
  let totalWeight = 0;
  for (const sp of RIVER_FISH_SPECIES) {
    totalWeight += sp.baitWeights[baitId];
  }
  let target = h % Math.max(1, totalWeight);
  for (const sp of RIVER_FISH_SPECIES) {
    const w = sp.baitWeights[baitId];
    if (w <= 0) continue;
    if (target < w) return sp;
    target -= w;
  }
  return RIVER_FISH_SPECIES[0];
}

export function craftFishingBait(
  sim: ParkSimulation,
  baitId: FishingBaitId,
  batches = 1
): { ok: boolean; msg: string; newCount: number } {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return {
      ok: false,
      msg: 'Hãy về Trang Trại Hang Sóc để chế tạo mồi câu phép thuật!',
      newCount: 0,
    };
  }
  const recipe = FISHING_BAIT_RECIPES[baitId];
  if (!recipe) {
    return { ok: false, msg: 'Loại mồi câu không hợp lệ!', newCount: 0 };
  }
  const rf = ensureRiverFishingState(sim);
  const count = Math.max(1, Math.min(10, Math.floor(batches || 1)));
  const totalSickle = recipe.costSickle * count;

  if (!sim.state.sandboxMode) {
    if (sim.state.galleons < totalSickle) {
      return {
        ok: false,
        msg: `Cần ${totalSickle} Sickle để chế ${recipe.nameVi}!`,
        newCount: rf.baits[baitId],
      };
    }
    for (const inp of recipe.cropInputs) {
      const need = inp.qty * count;
      const have = sim.getFarmItemCount(inp.cropId);
      if (have < need) {
        const meta = getFarmItemMeta(inp.cropId);
        return {
          ok: false,
          msg: `Kho Đỏ còn thiếu ${need - have} ${meta.name} để chế ${recipe.nameVi}!`,
          newCount: rf.baits[baitId],
        };
      }
    }

    sim.state.galleons -= totalSickle;
    sim.state.finance.constructionSpent += totalSickle;
    for (const inp of recipe.cropInputs) {
      sim.consumeFarmItemFromBarn(inp.cropId, inp.qty * count);
    }
  }

  const gained = recipe.yieldQty * count;
  rf.baits[baitId] = Math.min(999, (rf.baits[baitId] ?? 0) + gained);
  sim.addXp(recipe.craftXp * count);
  sim.audio.playPlace();

  const msg = `Chế thành công +${gained} ${recipe.nameVi} (hiện có ${rf.baits[baitId]})!`;
  sim.onToast?.(msg, '🌿');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg, newCount: rf.baits[baitId] };
}

export function castFishingLine(
  sim: ParkSimulation,
  baitId: FishingBaitId,
  nowMs = Date.now(),
  seedOverride?: number
): { ok: boolean; msg: string; session: RiverFishingSession | null } {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return { ok: false, msg: 'Hãy về Bến Sông Ottery nhà bạn để thả câu!', session: null };
  }
  const rf = ensureRiverFishingState(sim);
  const recipe = FISHING_BAIT_RECIPES[baitId];
  if (!recipe) {
    return { ok: false, msg: 'Loại mồi không hợp lệ!', session: null };
  }
  if (rf.activeSession) {
    advanceFishingSession(sim, nowMs);
    if (rf.activeSession) {
      return { ok: false, msg: 'Cần câu đang thả xuống sông — hãy chờ cá cắn câu hoặc kéo lên!', session: rf.activeSession };
    }
  }
  if (!sim.state.sandboxMode && (rf.baits[baitId] ?? 0) < 1) {
    return {
      ok: false,
      msg: `Bạn đã hết ${recipe.nameVi} — hãy chế thêm mồi bằng nông sản trong Kho Đỏ!`,
      session: null,
    };
  }

  if (!sim.state.sandboxMode) {
    rf.baits[baitId] = Math.max(0, rf.baits[baitId] - 1);
  }
  rf.totalCasts += 1;

  const rollSeed =
    typeof seedOverride === 'number'
      ? seedOverride >>> 0
      : hashFishingSeed((nowMs & 0xffffffff) ^ (rf.totalCasts * 2654435761));
  const species = rollRiverFishSpecies(baitId, rollSeed);

  const nibbleDelayMs = 2000 + (hashFishingSeed(rollSeed + 7) % 1800); // 2.0s .. 3.8s
  const biteWindowMs = 12_000; // 12s thoải mái kéo cần
  const maxStart = Math.max(10, 100 - species.sweetZoneWidth - 10);
  const sweetZoneStart = 10 + (hashFishingSeed(rollSeed + 19) % Math.max(1, maxStart - 10));
  const sweetZoneEnd = Math.min(94, sweetZoneStart + species.sweetZoneWidth);

  const session: RiverFishingSession = {
    phase: 'casting',
    baitId,
    castAtMs: nowMs,
    nibbleAtMs: nowMs + nibbleDelayMs,
    biteExpiresAtMs: nowMs + nibbleDelayMs + biteWindowMs,
    hookedSpeciesId: species.id,
    sweetZoneStart,
    sweetZoneEnd,
    barSpeedPerSec: species.barSpeedPerSec,
    rollSeed,
  };
  rf.activeSession = session;

  sim.audio.playWaterSplash?.();
  sim.saveToStorage();
  sim.onUiChange?.();

  return {
    ok: true,
    msg: `Đã thả cần với ${recipe.nameVi} xuống dòng sông Ottery — chú ý phao rung nhé!`,
    session,
  };
}

/** Cập nhật trạng thái thả câu: casting -> nibbling hoặc hết giờ cá chạy mất. */
export function advanceFishingSession(
  sim: ParkSimulation,
  nowMs = Date.now()
): { phase: 'idle' | 'casting' | 'nibbling' | 'escaped'; msg?: string } {
  const rf = ensureRiverFishingState(sim);
  const session = rf.activeSession;
  if (!session) return { phase: 'idle' };

  if (nowMs >= session.biteExpiresAtMs) {
    rf.activeSession = null;
    sim.onUiChange?.();
    return {
      phase: 'escaped',
      msg: 'Phao chìm lâu quá — con cá đã khôn ngoan tuột khỏi lưỡi câu!',
    };
  }
  if (session.phase === 'casting' && nowMs >= session.nibbleAtMs) {
    session.phase = 'nibbling';
    sim.audio.playWaterSplash?.();
    return { phase: 'nibbling', msg: 'Phao giật mạnh! Canh thanh lực vào vùng sáng rồi kéo cần ngay!' };
  }
  return { phase: session.phase };
}

/**
 * Hàm thuần tính vị trí thanh lực kéo cần (`0..100`) dạng sóng tam giác mượt mà theo thời gian.
 */
export function computeTensionBarPosition(
  session: Pick<RiverFishingSession, 'nibbleAtMs' | 'barSpeedPerSec'>,
  nowMs: number
): number {
  const elapsedSec = Math.max(0, (nowMs - session.nibbleAtMs) / 1000);
  const travel = elapsedSec * session.barSpeedPerSec;
  const cycle = travel % 200;
  return cycle <= 100 ? cycle : 200 - cycle;
}

export function cancelFishingSession(sim: ParkSimulation): void {
  const rf = ensureRiverFishingState(sim);
  rf.activeSession = null;
  sim.onUiChange?.();
}

export function reelInFishingLine(
  sim: ParkSimulation,
  options?: { nowMs?: number; tensionOverride?: number }
): {
  ok: boolean;
  caught: boolean;
  perfect: boolean;
  msg: string;
  record?: RiverCatchRecordSummary;
  tensionUsed?: number;
} {
  const nowMs = options?.nowMs ?? Date.now();
  const rf = ensureRiverFishingState(sim);
  const session = rf.activeSession;
  if (!session) {
    return {
      ok: false,
      caught: false,
      perfect: false,
      msg: 'Bạn chưa thả cần câu xuống sông!',
    };
  }

  // Advance phase automatically if nibble time arrived
  if (session.phase === 'casting' && nowMs >= session.nibbleAtMs) {
    session.phase = 'nibbling';
  }

  if (session.phase === 'casting') {
    rf.activeSession = null;
    sim.onUiChange?.();
    return {
      ok: true,
      caught: false,
      perfect: false,
      msg: 'Kéo sớm quá khi cá chưa cắn mồi — hãy đợi phao giật mạnh rồi mới kéo nhé!',
    };
  }

  if (nowMs > session.biteExpiresAtMs) {
    rf.activeSession = null;
    sim.onUiChange?.();
    return {
      ok: true,
      caught: false,
      perfect: false,
      msg: 'Chậm một nhịp rồi — sinh vật sông Ottery vừa lặn mất!',
    };
  }

  const tension =
    typeof options?.tensionOverride === 'number' && Number.isFinite(options.tensionOverride)
      ? Math.max(0, Math.min(100, options.tensionOverride))
      : computeTensionBarPosition(session, nowMs);

  const species = RIVER_FISH_BY_ID[session.hookedSpeciesId] ?? RIVER_FISH_SPECIES[0];
  const bait = FISHING_BAIT_RECIPES[session.baitId];

  // Clear session immediately upon reel attempt
  rf.activeSession = null;

  const inZone = tension >= session.sweetZoneStart && tension <= session.sweetZoneEnd;
  if (!inZone) {
    sim.addXp(4);
    sim.audio.playClick();
    sim.saveToStorage();
    sim.onUiChange?.();
    return {
      ok: true,
      caught: false,
      perfect: false,
      msg: 'Lệch vùng cân bằng lực kéo — dây câu bật nhẹ và cá tuột mất (+4 XP kinh nghiệm)!',
      tensionUsed: tension,
    };
  }

  const center = (session.sweetZoneStart + session.sweetZoneEnd) / 2;
  const halfWidth = Math.max(1, (session.sweetZoneEnd - session.sweetZoneStart) / 2);
  const perfect = Math.abs(tension - center) <= halfWidth * 0.35;

  // Deterministic weight calculation in kg
  const weightRatio = (hashFishingSeed(session.rollSeed + 41) % 1000) / 1000;
  const rawWeight =
    species.minWeightKg +
    (species.maxWeightKg - species.minWeightKg) *
      Math.min(1, weightRatio * bait.rareWeightBonus + (perfect ? 0.18 : 0));
  const weightKg = Math.round(rawWeight * 100) / 100;

  const prevEntry = rf.almanac[species.id];
  const isNewSpecies = !prevEntry || prevEntry.caughtCount <= 0;
  const isNewRecord = !prevEntry || weightKg > prevEntry.maxWeightKg;

  rf.almanac[species.id] = {
    caughtCount: (prevEntry?.caughtCount ?? 0) + 1,
    maxWeightKg: prevEntry ? Math.max(prevEntry.maxWeightKg, weightKg) : weightKg,
    firstCaughtAt: prevEntry?.firstCaughtAt || nowMs,
    lastCaughtAt: nowMs,
  };
  rf.totalCatches += 1;
  if (perfect) rf.perfectCatches += 1;

  const rewardSickle = Math.round(species.rewardSickle * (perfect ? 1.25 : 1.0));
  const rewardXp = Math.round(species.rewardXp * (perfect ? 1.25 : 1.0));

  sim.state.galleons += rewardSickle;
  sim.state.finance.harvestRevenue += rewardSickle;
  sim.addXp(rewardXp);
  sim.addHarvestFeastPoints(species.rewardFeastPoints);
  sim.recordQuestProgress('harvest_galleons', undefined, rewardSickle);

  const bonusParts: string[] = [];
  if (species.ingredientReward && sim.state.supply?.ingredients) {
    const ing = species.ingredientReward;
    sim.state.supply.ingredients[ing.id] = (sim.state.supply.ingredients[ing.id] ?? 0) + ing.qty;
    bonusParts.push(`+${ing.qty} ${ing.labelVi}`);
  }
  if (species.bonusSupply === 'morning_dew') {
    sim.state.morningDewPhials = Math.min(
      99,
      Math.max(0, Math.floor(sim.state.morningDewPhials ?? 0)) + 1
    );
    bonusParts.push('+1 Sương Mai');
  } else if (species.bonusSupply === 'herbal_compost') {
    sim.state.herbalCompost = Math.min(
      99_999,
      Math.max(0, Math.floor(sim.state.herbalCompost ?? 0)) + 1
    );
    bonusParts.push('+1 Phân Ủ');
  }
  if (perfect && species.rarity !== 'common') {
    const bonusCrop: FarmCropId =
      species.rarity === 'legendary' || species.rarity === 'epic'
        ? 'english_rose'
        : species.rarity === 'rare'
          ? 'meadow_daisy'
          : 'honey_carrot';
    sim.addCropSeeds(bonusCrop, 1);
    bonusParts.push(`+1 hạt ${FARM_CROPS[bonusCrop].name}`);
  }

  const bonusLootVi = bonusParts.length > 0 ? bonusParts.join(' · ') : undefined;
  const record: RiverCatchRecordSummary = {
    success: true,
    perfect,
    speciesId: species.id,
    speciesNameVi: species.nameVi,
    rarity: species.rarity,
    weightKg,
    isNewSpecies,
    isNewRecord,
    rewardSickle,
    rewardXp,
    bonusLootVi,
    caughtAtMs: nowMs,
  };
  rf.lastCatch = record;

  sim.audio.playHarvestBubble();
  if (isNewSpecies || species.rarity === 'epic' || species.rarity === 'legendary') {
    sim.audio.playLevelUp();
  } else {
    sim.audio.playCoinChime?.();
  }
  sim.onRewardFly?.('galleons', rewardSickle);

  const perfectTag = perfect ? ' · Kéo Hoàn Hảo!' : '';
  const newTag = isNewSpecies ? ' [LOÀI MỚI]' : isNewRecord ? ' [KỶ LỤC CÂN NẶNG]' : '';
  const lootTag = bonusLootVi ? ` · ${bonusLootVi}` : '';
  const msg = `Câu trúng ${species.nameVi} (${weightKg.toFixed(2)} kg)${newTag}${perfectTag}: +${rewardSickle} Sickle · +${rewardXp} XP${lootTag}!`;
  sim.onToast?.(msg, '🎁');
  sim.saveToStorage();
  sim.onUiChange?.();

  return {
    ok: true,
    caught: true,
    perfect,
    msg,
    record,
    tensionUsed: tension,
  };
}

export function claimFishingAlmanacMilestone(
  sim: ParkSimulation,
  speciesTarget: 4 | 8
): { ok: boolean; msg: string } {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return { ok: false, msg: 'Hãy về Bến Sông Ottery nhà bạn để mở thưởng Tuyển Tập!' };
  }
  const rf = ensureRiverFishingState(sim);
  const def = FISHING_ALMANAC_MILESTONES.find((m) => m.speciesTarget === speciesTarget);
  if (!def) return { ok: false, msg: 'Mốc Tuyển Tập không hợp lệ!' };

  if (rf.claimedAlmanacMilestones.includes(speciesTarget)) {
    return { ok: false, msg: `Bạn đã nhận thưởng ${def.titleVi} rồi!` };
  }
  const prog = getFishingAlmanacProgress(sim);
  if (!sim.state.sandboxMode && prog.discoveredCount < speciesTarget) {
    return {
      ok: false,
      msg: `Cần sưu tầm đủ ${speciesTarget}/${prog.totalSpecies} loài sông Ottery (hiện có ${prog.discoveredCount}/${prog.totalSpecies})!`,
    };
  }

  rf.claimedAlmanacMilestones.push(speciesTarget);
  rf.claimedAlmanacMilestones.sort((a, b) => a - b);

  sim.state.galleons += def.rewardSickle;
  sim.state.finance.harvestRevenue += def.rewardSickle;
  if (sim.state.match3) {
    sim.state.match3.stars += def.rewardStars;
    sim.state.match3.totalStarsEarned += def.rewardStars;
  }
  if (def.rewardMorningDew) {
    sim.state.morningDewPhials = Math.min(
      99,
      Math.max(0, Math.floor(sim.state.morningDewPhials ?? 0)) + def.rewardMorningDew
    );
  }
  if (def.rewardTimeSand) {
    sim.state.timeSand += def.rewardTimeSand;
    sim.onRewardFly?.('sand', def.rewardTimeSand);
  }

  sim.audio.playLevelUp();
  sim.onRewardFly?.('stars', def.rewardStars);
  sim.onRewardFly?.('galleons', def.rewardSickle);
  if (speciesTarget === 8) {
    sim.launchFireworksShow(8);
  }

  const msg = `Mở rương ${def.titleVi}: ${def.rewardLabelVi}!`;
  sim.onToast?.(msg, '🏆');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg };
}
