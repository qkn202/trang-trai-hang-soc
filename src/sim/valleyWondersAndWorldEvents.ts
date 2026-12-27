import { gameNow } from './gameClock';
import { FARM_GOODS } from '../data/catalog';
import { GRID_SIZE, ZONES, isWaterLikeTerrain } from '../data/zones';
import type {
  FarmGoodId,
  GameState,
  LiveWorldSpawn,
  LiveWorldSpawnKind,
  ValleyWonderId,
  ValleyWondersState,
} from '../types/game';
import { ensureHarvestMoonState, MINE_ORE_META, type MineOreId } from './harvestMoonEngine';
import { getActiveValleyBuffsAndSquad } from './valleySynergyAndAlchemy';
import type { ParkSimulation } from './simulation';

export const MAX_VALLEY_WONDER_LEVEL = 10;
export const MAX_LIVE_WORLD_SPAWNS = 4;
export const WORLD_SPAWN_INTERVAL_MS = 18 * 60_000; // 18 phút sinh 1 sự kiện thế giới (hoặc khi đổi thời tiết hiếm)
export const WORLD_SPAWN_LIFETIME_MS = 35 * 60_000; // Tồn tại 35 phút trên bản đồ 88×88

export interface ValleyWonderDef {
  id: ValleyWonderId;
  nameVi: string;
  subtitleVi: string;
  iconKey: string;
  oreId: MineOreId;
  goodId: FarmGoodId;
  baseSickleCost: number;
  baseStarCost: number;
  perkPerLevelVi: string;
}

export const VALLEY_WONDERS: readonly ValleyWonderDef[] = [
  {
    id: 'hogsmeade_observatory',
    nameVi: 'Tháp Thiên Văn Hogsmeade',
    subtitleVi: 'Hấp thụ tinh tú bầu trời, tăng mạnh Đột Biến cho nông sản',
    iconKey: 'ui_icon_crop_starfall_blossom',
    oreId: 'copper_ore',
    goodId: 'blossom_honey_jar',
    baseSickleCost: 1_250,
    baseStarCost: 5,
    perkPerLevelVi: '+3% Đột Biến Thời Tiết & +3% cân nặng Quả Khổng Lồ mỗi bậc (tối đa +30%)',
  },
  {
    id: 'royal_herbology_dome',
    nameVi: 'Nhà Kính Hoàng Gia Bà Sprout',
    subtitleVi: 'Mái vòm pha lê nuôi dưỡng mọi luống rau, hoa và thảo dược',
    iconKey: 'res_herb',
    oreId: 'silver_ore',
    goodId: 'floral_bouquet_gift',
    baseSickleCost: 1_750,
    baseStarCost: 6,
    perkPerLevelVi: 'Giảm −2% thời gian chín mọi cây trồng mỗi bậc (tối đa −20%)',
  },
  {
    id: 'weasley_grand_clock',
    nameVi: 'Đại Đồng Hồ Gia Đình Weasley',
    subtitleVi: 'Điều hòa nhịp thời gian toàn thung lũng cho lò bánh và công trình',
    iconKey: 'res_time_sand',
    oreId: 'gold_ore',
    goodId: 'pumpkin_pie',
    baseSickleCost: 2_250,
    baseStarCost: 8,
    perkPerLevelVi: 'Giảm −2% thời gian Xưởng Chế Biến & Xây Dựng mỗi bậc (tối đa −20%)',
  },
  {
    id: 'cornish_dragon_harbor',
    nameVi: 'Bến Cảng Rồng Vàng Cornish',
    subtitleVi: 'Mở tuyến giao thương hoàng gia tăng mạnh Sickle thương vụ',
    iconKey: 'hp_seaside_harbor_pier',
    oreId: 'mithril_ore',
    goodId: 'frothy_butterbeer',
    baseSickleCost: 3_000,
    baseStarCost: 10,
    perkPerLevelVi: '+5% Sickle từ Đơn Cú, Tàu Hỏa & Câu Cá mỗi bậc (tối đa +50%)',
  },
  {
    id: 'founders_monument',
    nameVi: 'Tượng Đài Bốn Nhà Sáng Lập',
    subtitleVi: 'Kỳ quan tối thượng tăng sức chứa Kho Đỏ & hào quang Mỹ Quan',
    iconKey: 'm3_icon_star',
    oreId: 'sea_crystal',
    goodId: 'cinnamon_apple_pie',
    baseSickleCost: 3_750,
    baseStarCost: 12,
    perkPerLevelVi: '+250 sức chứa Kho Đỏ & +4% thưởng Rương Hợp Lực mỗi bậc (tối đa +2.500 kho & +40%)',
  },
] as const;

const WONDER_BY_ID: Readonly<Record<ValleyWonderId, ValleyWonderDef>> = Object.fromEntries(
  VALLEY_WONDERS.map((w) => [w.id, w])
) as Record<ValleyWonderId, ValleyWonderDef>;

export interface ValleyWonderUpgradeCost {
  nextLevel: number;
  sickleCost: number;
  starCost: number;
  oreId: MineOreId;
  oreQty: number;
  goodId: FarmGoodId;
  goodQty: number;
}

export function getValleyWonderUpgradeCost(
  wonderId: ValleyWonderId,
  currentLevel: number
): ValleyWonderUpgradeCost | null {
  const def = WONDER_BY_ID[wonderId];
  const lv = Math.max(0, Math.min(MAX_VALLEY_WONDER_LEVEL, Math.floor(currentLevel || 0)));
  if (!def || lv >= MAX_VALLEY_WONDER_LEVEL) return null;
  const nextLevel = lv + 1;
  const scale = 1 + lv * 0.72 + lv * lv * 0.12;
  const sickleCost = Math.round((def.baseSickleCost * scale) / 50) * 50;
  const starCost = Math.round(def.baseStarCost * (1 + lv * 0.45));
  const oreQty = Math.min(25, 2 + lv * 2);
  const goodQty = Math.min(18, 2 + Math.floor(lv * 1.5));
  return {
    nextLevel,
    sickleCost,
    starCost,
    oreId: def.oreId,
    oreQty,
    goodId: def.goodId,
    goodQty,
  };
}

export interface LiveWorldSpawnMeta {
  kind: LiveWorldSpawnKind;
  nameVi: string;
  badgeEmoji: string;
  accentColor: string;
  descVi: string;
}

export const LIVE_WORLD_SPAWN_META: Record<LiveWorldSpawnKind, LiveWorldSpawnMeta> = {
  star_fragment: {
    kind: 'star_fragment',
    nameVi: 'Mảnh Sao Băng Rơi',
    badgeEmoji: '🌟',
    accentColor: '#e879f9',
    descVi: 'Chạm nhặt nhận +1 Sao Phép Thuật, +1 Cát Xoay & Sickle!',
  },
  niffler_pouch: {
    kind: 'niffler_pouch',
    nameVi: 'Túi Xu Niffler Đánh Rơi',
    badgeEmoji: '🪙',
    accentColor: '#facc15',
    descVi: 'Kho báu sáng lấp lánh của Niffler — thưởng đậm Sickle!',
  },
  glowing_mushroom: {
    kind: 'glowing_mushroom',
    nameVi: 'Nấm Phát Sáng Rừng Cấm',
    badgeEmoji: '🍄',
    accentColor: '#34d399',
    descVi: 'Thảo mộc huyền bí — tặng Phân Ủ Thảo Dược & Sương Mai!',
  },
  driftwood_chest: {
    kind: 'driftwood_chest',
    nameVi: 'Rương Bọt Biển Cornish',
    badgeEmoji: '📦',
    accentColor: '#38bdf8',
    descVi: 'Trôi dạt theo sóng gió — chứa Quặng Hiếm, Mồi Câu & Sickle!',
  },
};

export function createInitialValleyWondersState(): ValleyWondersState {
  return {
    levels: {},
    totalSickleInvested: 0,
    totalStarsInvested: 0,
    liveWorldSpawns: [],
    lastWorldSpawnAt: 0,
    worldSpawnsCollected: 0,
  };
}

export function sanitizeValleyWondersState(
  raw: Partial<ValleyWondersState> | undefined | null
): ValleyWondersState {
  const base = createInitialValleyWondersState();
  if (!raw || typeof raw !== 'object') return base;
  const cleanLevels: Partial<Record<ValleyWonderId, number>> = {};
  if (raw.levels && typeof raw.levels === 'object') {
    for (const def of VALLEY_WONDERS) {
      const lv = Math.max(0, Math.min(MAX_VALLEY_WONDER_LEVEL, Math.floor(Number(raw.levels[def.id]) || 0)));
      if (lv > 0) cleanLevels[def.id] = lv;
    }
  }
  const cleanSpawns: LiveWorldSpawn[] = [];
  if (Array.isArray(raw.liveWorldSpawns)) {
    for (const sp of raw.liveWorldSpawns) {
      if (!sp || typeof sp !== 'object') continue;
      if (!(sp.kind in LIVE_WORLD_SPAWN_META)) continue;
      const gx = Math.max(0, Math.min(GRID_SIZE - 1, Math.floor(Number(sp.gx) || 0)));
      const gy = Math.max(0, Math.min(GRID_SIZE - 1, Math.floor(Number(sp.gy) || 0)));
      const expiresAt = Math.max(0, Math.round(Number(sp.expiresAt) || 0));
      if (expiresAt <= 0) continue;
      cleanSpawns.push({
        id: typeof sp.id === 'string' && sp.id.trim() ? sp.id.slice(0, 64) : `ws_${gx}_${gy}`,
        kind: sp.kind as LiveWorldSpawnKind,
        gx,
        gy,
        spawnedAt: Math.max(0, Math.round(Number(sp.spawnedAt) || 0)),
        expiresAt,
        weatherTag: typeof sp.weatherTag === 'string' ? sp.weatherTag.slice(0, 24) : 'clear',
      });
      if (cleanSpawns.length >= MAX_LIVE_WORLD_SPAWNS) break;
    }
  }
  return {
    levels: cleanLevels,
    totalSickleInvested: Math.max(0, Math.floor(Number(raw.totalSickleInvested) || 0)),
    totalStarsInvested: Math.max(0, Math.floor(Number(raw.totalStarsInvested) || 0)),
    liveWorldSpawns: cleanSpawns,
    lastWorldSpawnAt: Math.max(0, Math.round(Number(raw.lastWorldSpawnAt) || 0)),
    worldSpawnsCollected: Math.max(0, Math.floor(Number(raw.worldSpawnsCollected) || 0)),
  };
}

export function ensureValleyWondersState(
  stateOrSim: ParkSimulation | GameState
): ValleyWondersState {
  const st = 'state' in stateOrSim ? stateOrSim.state : stateOrSim;
  if (!st.valleyWonders || typeof st.valleyWonders !== 'object') {
    st.valleyWonders = createInitialValleyWondersState();
  }
  return st.valleyWonders;
}

export interface AggregatedWonderModifiers {
  totalWonderLevels: number;
  mutationBonusAdd: number;
  trophyWeightBonus: number;
  cropTimeMult: number;
  workshopAndBuildTimeMult: number;
  commerceSickleMult: number;
  barnBonusCapacity: number;
  raidRewardMult: number;
}

export function getValleyWonderModifiers(state: GameState): AggregatedWonderModifiers {
  const levels = state.valleyWonders?.levels ?? {};
  const obs = Math.max(0, Math.min(MAX_VALLEY_WONDER_LEVEL, Math.floor(levels.hogsmeade_observatory ?? 0)));
  const dome = Math.max(0, Math.min(MAX_VALLEY_WONDER_LEVEL, Math.floor(levels.royal_herbology_dome ?? 0)));
  const clock = Math.max(0, Math.min(MAX_VALLEY_WONDER_LEVEL, Math.floor(levels.weasley_grand_clock ?? 0)));
  const harbor = Math.max(0, Math.min(MAX_VALLEY_WONDER_LEVEL, Math.floor(levels.cornish_dragon_harbor ?? 0)));
  const founders = Math.max(0, Math.min(MAX_VALLEY_WONDER_LEVEL, Math.floor(levels.founders_monument ?? 0)));
  return {
    totalWonderLevels: obs + dome + clock + harbor + founders,
    mutationBonusAdd: obs * 0.03,
    trophyWeightBonus: obs * 0.03,
    cropTimeMult: Math.max(0.75, 1 - dome * 0.02),
    workshopAndBuildTimeMult: Math.max(0.75, 1 - clock * 0.02),
    commerceSickleMult: 1 + harbor * 0.05,
    barnBonusCapacity: founders * 250,
    raidRewardMult: 1 + founders * 0.04,
  };
}

export function upgradeValleyWonder(
  sim: ParkSimulation,
  wonderId: ValleyWonderId
): { ok: boolean; msg: string; newLevel: number } {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return { ok: false, msg: 'Hãy về Trang Trại Hang Sóc để nâng cấp Đại Kỳ Quan!', newLevel: 0 };
  }
  const def = WONDER_BY_ID[wonderId];
  if (!def) return { ok: false, msg: 'Kỳ Quan không hợp lệ!', newLevel: 0 };
  const ws = ensureValleyWondersState(sim);
  const curLv = Math.max(0, Math.min(MAX_VALLEY_WONDER_LEVEL, Math.floor(ws.levels[wonderId] ?? 0)));
  const cost = getValleyWonderUpgradeCost(wonderId, curLv);
  if (!cost) {
    return { ok: false, msg: `${def.nameVi} đã đạt Bậc ${MAX_VALLEY_WONDER_LEVEL}/${MAX_VALLEY_WONDER_LEVEL} tối đa!`, newLevel: curLv };
  }

  const hm = ensureHarvestMoonState(sim.state);
  const haveOre = Math.max(0, Math.floor(hm.ores[cost.oreId] ?? 0));
  const haveGood = sim.getFarmItemCount(cost.goodId);
  const haveStars = Math.max(0, Math.floor(sim.state.match3?.stars ?? 0));

  if (!sim.state.sandboxMode) {
    if (sim.state.galleons < cost.sickleCost) {
      return {
        ok: false,
        msg: `Cần ${cost.sickleCost.toLocaleString('vi-VN')} Sickle để nâng ${def.nameVi} lên Bậc ${cost.nextLevel}!`,
        newLevel: curLv,
      };
    }
    if (haveStars < cost.starCost) {
      return {
        ok: false,
        msg: `Cần ${cost.starCost} Sao Phép Thuật (hiện có ${haveStars})!`,
        newLevel: curLv,
      };
    }
    if (haveOre < cost.oreQty) {
      return {
        ok: false,
        msg: `Thiếu ${cost.oreQty - haveOre} ${MINE_ORE_META[cost.oreId].nameVi} từ Hầm Mỏ!`,
        newLevel: curLv,
      };
    }
    if (haveGood < cost.goodQty) {
      return {
        ok: false,
        msg: `Thiếu ${cost.goodQty - haveGood} ${FARM_GOODS[cost.goodId].name} trong Kho Đỏ!`,
        newLevel: curLv,
      };
    }
    sim.state.galleons -= cost.sickleCost;
    sim.state.match3.stars -= cost.starCost;
    hm.ores[cost.oreId] = Math.max(0, haveOre - cost.oreQty);
    sim.consumeFarmItemFromBarn(cost.goodId, cost.goodQty);
    ws.totalSickleInvested += cost.sickleCost;
    ws.totalStarsInvested += cost.starCost;
  }

  ws.levels[wonderId] = cost.nextLevel;
  sim.addXp(80 + cost.nextLevel * 20);
  sim.audio.playLevelUp();
  sim.launchFireworksShow(cost.nextLevel >= 5 ? 10 : 5);
  const msg = `🏛️ Đã nâng ${def.nameVi} lên Bậc ${cost.nextLevel}/${MAX_VALLEY_WONDER_LEVEL}!`;
  sim.onToast?.(msg, '🏛️');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg, newLevel: cost.nextLevel };
}

function hashSpawn(seed: number): number {
  let x = (seed ^ 0x9e3779b9) >>> 0;
  x = Math.imul(x ^ (x >>> 16), 0x85ebca6b) >>> 0;
  x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35) >>> 0;
  return (x ^ (x >>> 16)) >>> 0;
}

function pickSpawnKindForWeather(weather: string, seed: number): LiveWorldSpawnKind {
  if (weather === 'fireflies' || weather === 'storm') return 'star_fragment';
  if (weather === 'rain' || weather === 'fog') return 'glowing_mushroom';
  if (weather === 'snow') return 'driftwood_chest';
  const pool: LiveWorldSpawnKind[] = [
    'niffler_pouch',
    'star_fragment',
    'glowing_mushroom',
    'driftwood_chest',
  ];
  return pool[seed % pool.length];
}

function pickValidSpawnTile(sim: ParkSimulation, seed: number): { gx: number; gy: number } | null {
  const unlockedIds = new Set(sim.state.unlockedZones ?? ['ga_hogsmeade', 'hem_xeo']);
  const zones = ZONES.filter((z) => unlockedIds.has(z.id));
  if (zones.length === 0) return null;
  const occupied = new Set<string>();
  for (const b of sim.state.buildings) {
    occupied.add(`${b.gx},${b.gy}`);
  }
  const existing = sim.state.valleyWonders?.liveWorldSpawns ?? [];
  for (const sp of existing) {
    occupied.add(`${sp.gx},${sp.gy}`);
  }

  for (let attempt = 0; attempt < 24; attempt++) {
    const h = hashSpawn(seed + attempt * 131);
    const z = zones[h % zones.length];
    const gx = z.x1 + 1 + ((h >>> 4) % Math.max(1, z.x2 - z.x1 - 1));
    const gy = z.y1 + 1 + ((h >>> 12) % Math.max(1, z.y2 - z.y1 - 1));
    if (occupied.has(`${gx},${gy}`)) continue;
    const cell = sim.grid[gy]?.[gx];
    if (cell && (cell.buildingUid || isWaterLikeTerrain(cell.terrain))) continue;
    return { gx, gy };
  }
  return null;
}

/**
 * Sinh định kỳ các Sự Kiện Thế Giới tương tác trực tiếp trên bản đồ 88×88
 * (tối đa 4 điểm rơi đồng thời, tự dọn điểm hết hạn).
 */
export function tickLiveWorldSpawns(
  sim: ParkSimulation,
  nowMs = gameNow(),
  forceSpawn = false
): number {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) return 0;
  const ws = ensureValleyWondersState(sim);
  // Prune expired spawns
  ws.liveWorldSpawns = ws.liveWorldSpawns.filter((s) => s.expiresAt > nowMs);

  if (ws.liveWorldSpawns.length >= MAX_LIVE_WORLD_SPAWNS) return 0;
  const due =
    forceSpawn ||
    ws.lastWorldSpawnAt <= 0 ||
    nowMs - ws.lastWorldSpawnAt >= WORLD_SPAWN_INTERVAL_MS;
  if (!due) return 0;

  const seed = Math.floor(nowMs / 1000) + ws.worldSpawnsCollected * 37 + ws.liveWorldSpawns.length * 19;
  const tile = pickValidSpawnTile(sim, seed);
  if (!tile) return 0;

  const weather = String(sim.getCurrentWeather(nowMs).kind ?? 'clear');
  const kind = pickSpawnKindForWeather(weather, hashSpawn(seed));
  const spawn: LiveWorldSpawn = {
    id: `ws_${kind}_${nowMs}_${tile.gx}_${tile.gy}`,
    kind,
    gx: tile.gx,
    gy: tile.gy,
    spawnedAt: nowMs,
    expiresAt: nowMs + WORLD_SPAWN_LIFETIME_MS,
    weatherTag: weather,
  };
  ws.liveWorldSpawns.push(spawn);
  ws.lastWorldSpawnAt = nowMs;
  return 1;
}

export interface CollectWorldSpawnOutcome {
  ok: boolean;
  msg: string;
  rewardSickle: number;
  rewardStars: number;
}

export function collectLiveWorldSpawn(
  sim: ParkSimulation,
  spawnId: string,
  nowMs = gameNow()
): CollectWorldSpawnOutcome {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return { ok: false, msg: 'Hãy về Trang Trại Hang Sóc để nhặt kho báu thế giới!', rewardSickle: 0, rewardStars: 0 };
  }
  const ws = ensureValleyWondersState(sim);
  const idx = ws.liveWorldSpawns.findIndex((s) => s.id === spawnId);
  if (idx === -1) {
    return { ok: false, msg: 'Vật phẩm sự kiện thế giới đã biến mất!', rewardSickle: 0, rewardStars: 0 };
  }
  const sp = ws.liveWorldSpawns[idx];
  if (sp.expiresAt <= nowMs) {
    ws.liveWorldSpawns.splice(idx, 1);
    return { ok: false, msg: 'Vật phẩm sự kiện thế giới đã hết hạn biến mất!', rewardSickle: 0, rewardStars: 0 };
  }
  ws.liveWorldSpawns.splice(idx, 1);
  ws.worldSpawnsCollected += 1;

  const squad = getActiveValleyBuffsAndSquad(sim.state);
  const meta = LIVE_WORLD_SPAWN_META[sp.kind];
  let rewardSickle = 0;
  let rewardStars = 0;
  let extraTag = '';

  if (sp.kind === 'star_fragment') {
    rewardSickle = Math.round(1_800 * squad.worldSpawnSickleMult);
    rewardStars = 1;
    sim.state.timeSand = Math.min(999, Math.max(0, Math.floor(sim.state.timeSand ?? 0)) + 1);
    extraTag = ' · +1 Sao · +1 Cát Xoay';
  } else if (sp.kind === 'niffler_pouch') {
    rewardSickle = Math.round((2_400 + Math.min(2_600, sim.state.level * 80)) * squad.worldSpawnSickleMult);
    extraTag = ' · Kho Báu Niffler';
  } else if (sp.kind === 'glowing_mushroom') {
    rewardSickle = Math.round(1_200 * squad.worldSpawnSickleMult);
    sim.state.herbalCompost = Math.min(99_999, Math.max(0, Math.floor(sim.state.herbalCompost ?? 0)) + 3);
    const prevDew = Math.max(0, Math.floor(sim.state.morningDewPhials ?? 0));
    sim.state.morningDewPhials = Math.max(prevDew, Math.min(999, prevDew + 1));
    extraTag = ' · +3 Phân Ủ · +1 Sương Mai';
  } else {
    rewardSickle = Math.round(1_600 * squad.worldSpawnSickleMult);
    const hm = ensureHarvestMoonState(sim.state);
    hm.ores.silver_ore = Math.min(9999, (hm.ores.silver_ore ?? 0) + 2);
    hm.ores.copper_ore = Math.min(9999, (hm.ores.copper_ore ?? 0) + 2);
    extraTag = ' · +2 Quặng Đồng · +2 Quặng Bạc';
  }

  sim.state.galleons += rewardSickle;
  sim.state.finance.harvestRevenue += rewardSickle;
  if (rewardStars > 0 && sim.state.match3) {
    sim.state.match3.stars += rewardStars;
    sim.state.match3.totalStarsEarned += rewardStars;
  }
  if (typeof sim.creditVerifiedMilestoneGrant === 'function') {
    sim.creditVerifiedMilestoneGrant({
      sickle: rewardSickle,
      stars: rewardStars,
      compost: sp.kind === 'glowing_mushroom' ? 3 : 0,
      sand: sp.kind === 'star_fragment' ? 1 : 0,
    });
  }
  sim.addXp(28);
  sim.audio.playHarvestBubble();
  sim.onRewardFly?.('galleons', rewardSickle, sp.gx, sp.gy);
  if (rewardStars > 0) sim.onRewardFly?.('stars', rewardStars, sp.gx, sp.gy);
  sim.spawnFloatingText(sp.gx + 0.5, sp.gy + 0.5, `${meta.badgeEmoji} +${rewardSickle.toLocaleString('vi-VN')} S`, meta.accentColor);

  const msg = `${meta.badgeEmoji} Nhặt ${meta.nameVi}: +${rewardSickle.toLocaleString('vi-VN')} Sickle${extraTag}!`;
  sim.onToast?.(msg, meta.badgeEmoji);
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg, rewardSickle, rewardStars };
}
