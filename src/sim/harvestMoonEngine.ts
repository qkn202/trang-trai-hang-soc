import { gameCalendar, gameDate, gameNow } from './gameClock';
import { FARM_CROPS, FARM_GOODS, getFarmItemMeta } from '../data/catalog';
import { getValleySeason, type SeasonId } from '../data/valleySeasons';
import { DAYS_PER_SEASON, resolveSeasonForDate } from '../engine/presentationCeiling';
import type { FarmCropId, FarmGoodId, FarmItemId, GameState, ValleyVillagerId } from '../types/game';
import { computeMineOreFarmXp, computeShippingBinFarmXp } from './farmScoreEngine';
import {
  computeGrowGardenMultiplier,
  ensureGrowGardenState,
  getCropBaseWeightKg,
} from './growGardenEngine';
import { ensureRetentionState } from './retentionAndNarrative';
import type { ParkSimulation } from './simulation';

export type FarmToolKind = 'watering_can' | 'sickle' | 'hoe' | 'fishing_rod';

/**
 * 0 = Gỗ (Wood)
 * 1 = Đồng (Copper)
 * 2 = Bạc (Silver)
 * 3 = Vàng (Gold)
 * 4 = Mithril Phép (Mystrile)
 * 5 = Cổ Vật Bị Nguyền (Cursed — đào sâu ở Mỏ Hồ Băng)
 * 6 = Thần Khí Hoàng Kim (Blessed — giải nguyền thành công!)
 */
export type FarmToolTier = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export type MineOreId = 'copper_ore' | 'silver_ore' | 'gold_ore' | 'mithril_ore' | 'sea_crystal';

export type MineDepthKind = 'spring_mine' | 'lake_abyss_mine';

export type PowerBerryId =
  | 'berry_mine_deep'
  | 'berry_sea_catch'
  | 'berry_contest_win'
  | 'berry_goddess_pond'
  | 'berry_best_friend';

export interface ShippingBinEntry {
  itemId: string;
  qty: number;
  unitSickle: number;
  labelVi: string;
}

export interface ShippingSettlementSummary {
  settledAt: number;
  totalSickle: number;
  totalItems: number;
  topLabelVi: string;
}

export interface ContestResultSummary {
  seasonKey: string;
  seasonNameVi: string;
  contestTitleVi: string;
  entryLabelVi: string;
  score: number;
  rank: 'bronze' | 'silver' | 'gold' | 'champion';
  rewardSickle: number;
  rewardStars: number;
  judgedAt: number;
}

export interface HarvestMoonState {
  toolTiers: Record<FarmToolKind, FarmToolTier>;
  cursedToolUses: Partial<Record<FarmToolKind, number>>;
  ores: Record<MineOreId, number>;
  mineStamina: number;
  lastStaminaRegenAt: number;
  lastHotSpringAt: number;
  powerBerries: PowerBerryId[];
  springMineFloor: number;
  lakeMineFloor: number;
  mineSwingsOnFloor: number;
  totalOresMined: number;
  goddessOfferingsCount: number;
  shippingBin: ShippingBinEntry[];
  totalShippedSickle: number;
  totalShippedItems: number;
  lastShippingSummary: ShippingSettlementSummary | null;
  contestWinsCount: number;
  lastContestSeasonKey: string;
  lastContestResult: ContestResultSummary | null;
  claimedHeartEvents: string[];
  seedMakerUsesCount: number;
}

export const BASE_MINE_STAMINA = 100;
export const POWER_BERRY_STAMINA_BONUS = 20;
export const MAX_POWER_BERRIES = 5;
export const HOT_SPRING_COOLDOWN_MS = 4 * 3600_000; // 4 giờ 1 lần ngâm Suối Nước Nóng (+50% Thể Lực)
export const STAMINA_REGEN_INTERVAL_MS = 15 * 60_000; // +5 thể lực mỗi 15 phút
export const MINE_SWING_STAMINA_COST = 8;

export const FARM_TOOL_META: Record<
  FarmToolKind,
  { id: FarmToolKind; nameVi: string; iconKey: string; benefitSummaryVi: string }
> = {
  watering_can: {
    id: 'watering_can',
    nameVi: 'Bình Tưới Phép Thuật',
    iconKey: 'ui_icon_watering_can',
    benefitSummaryVi: 'Mở rộng vùng tưới 1 chạm (1×1 → 1×3 → 3×3 → 3×5 → 5×5) & tăng tỉ lệ Đẫm Mưa.',
  },
  sickle: {
    id: 'sickle',
    nameVi: 'Liềm Gặt Hoàng Kim',
    iconKey: 'ui_icon_golden_sickle',
    benefitSummaryVi: 'Quét gặt diện rộng & tăng +5%..+30% cân nặng Quả Khổng Lồ (kg).',
  },
  hoe: {
    id: 'hoe',
    nameVi: 'Cuốc Cày & Búa Mỏ',
    iconKey: 'ui_icon_hammer_wand',
    benefitSummaryVi: 'Đào nhiều quặng hơn mỗi nhát cuốc trong Hầm Mỏ & mở lối xuống Mỏ Hồ Băng.',
  },
  fishing_rod: {
    id: 'fishing_rod',
    nameVi: 'Cần Câu Đại Dương',
    iconKey: 'hp_seaside_harbor_pier',
    benefitSummaryVi: 'Nới rộng thanh kéo cá (+3..+18%) & săn Cá Huyền Thoại Hồ Sen / Vịnh Biển Cornish.',
  },
};

export const FARM_TOOL_ORDER: readonly FarmToolKind[] = [
  'watering_can',
  'sickle',
  'hoe',
  'fishing_rod',
];

export const TOOL_TIER_LABELS_VI: Record<FarmToolTier, string> = {
  0: 'Bậc 1 · Gỗ Mộc',
  1: 'Bậc 2 · Đồng Đỏ',
  2: 'Bậc 3 · Bạc Sáng',
  3: 'Bậc 4 · Vàng Ròng',
  4: 'Bậc 5 · Mithril Phép',
  5: 'Bậc 6 · Cổ Vật Bị Nguyền',
  6: 'Bậc 6 · Thần Khí Hoàng Kim',
};

export const MINE_ORE_META: Record<
  MineOreId,
  { id: MineOreId; nameVi: string; sellValue: number; iconKey: string }
> = {
  copper_ore: { id: 'copper_ore', nameVi: 'Quặng Đồng Đỏ', sellValue: 18, iconKey: 'ui_icon_mineral_ore' },
  silver_ore: { id: 'silver_ore', nameVi: 'Quặng Bạc Lấp Lánh', sellValue: 34, iconKey: 'ui_icon_mineral_ore' },
  gold_ore: { id: 'gold_ore', nameVi: 'Quặng Vàng Ròng', sellValue: 62, iconKey: 'ui_icon_mineral_ore' },
  mithril_ore: { id: 'mithril_ore', nameVi: 'Đá Mithril Phép Thuật', sellValue: 115, iconKey: 'ui_icon_mineral_ore' },
  sea_crystal: { id: 'sea_crystal', nameVi: 'Tinh Thể San Hô Đáy Hồ', sellValue: 165, iconKey: 'ui_icon_mineral_ore' },
};

export const MINE_ORE_ORDER: readonly MineOreId[] = [
  'copper_ore',
  'silver_ore',
  'gold_ore',
  'mithril_ore',
  'sea_crystal',
];

export const DISH_STAMINA_RESTORE: Partial<Record<FarmGoodId, number>> = {
  cinnamon_apple_pie: 25,
  pumpkin_pie: 28,
  cream_mushroom_soup: 40,
  lotus_honey_tea: 30,
  beach_coconut_drink: 35,
  coral_pineapple_tart: 45,
  pearl_scallop_soup: 55,
  butter_garlic_lobster: 75,
  frothy_butterbeer: 32,
  yule_roast_turkey_feast: 65,
};

export interface ToolUpgradeRecipe {
  targetTier: 1 | 2 | 3 | 4 | 6;
  oreId?: MineOreId;
  oreQty: number;
  sickleCost: number;
  requiresElixir?: boolean;
  labelVi: string;
}

export function getNextToolUpgradeRecipe(currentTier: FarmToolTier): ToolUpgradeRecipe | null {
  switch (currentTier) {
    case 0:
      return { targetTier: 1, oreId: 'copper_ore', oreQty: 4, sickleCost: 900, labelVi: 'Rèn Bậc Đồng Đỏ' };
    case 1:
      return { targetTier: 2, oreId: 'silver_ore', oreQty: 5, sickleCost: 2_100, labelVi: 'Rèn Bậc Bạc Sáng' };
    case 2:
      return { targetTier: 3, oreId: 'gold_ore', oreQty: 6, sickleCost: 4_400, labelVi: 'Rèn Bậc Vàng Ròng' };
    case 3:
      return { targetTier: 4, oreId: 'mithril_ore', oreQty: 6, sickleCost: 8_250, labelVi: 'Rèn Bậc Mithril Phép' };
    case 5:
      return {
        targetTier: 6,
        oreId: 'sea_crystal',
        oreQty: 3,
        sickleCost: 11_000,
        requiresElixir: true,
        labelVi: 'Giải Nguyền Thành Thần Khí',
      };
    default:
      return null;
  }
}

export function getToolAreaRadius(tier: FarmToolTier): { dx: number; dy: number; labelVi: string } {
  switch (tier) {
    case 0:
      return { dx: 0, dy: 0, labelVi: '1×1 ô' };
    case 1:
      return { dx: 1, dy: 0, labelVi: '1×3 ô' };
    case 2:
      return { dx: 1, dy: 1, labelVi: '3×3 ô' };
    case 3:
      return { dx: 2, dy: 1, labelVi: '3×5 ô' };
    case 4:
      return { dx: 2, dy: 2, labelVi: '5×5 ô' };
    case 5:
      return { dx: 2, dy: 2, labelVi: '5×5 (Bị Nguyền)' };
    case 6:
      return { dx: 2, dy: 2, labelVi: '5×5 Thần Khí (+Phúc Lành)' };
  }
}

export const POWER_BERRY_META: Record<PowerBerryId, { id: PowerBerryId; nameVi: string; hintVi: string }> = {
  berry_mine_deep: {
    id: 'berry_mine_deep',
    nameVi: 'Quả Sức Mạnh Hầm Mỏ Sâu',
    hintVi: 'Đào xuống từ Tầng 10 trở lên trong Mỏ Đá Hang Sóc.',
  },
  berry_sea_catch: {
    id: 'berry_sea_catch',
    nameVi: 'Quả Sức Mạnh Biển Cornish',
    hintVi: 'Câu được ít nhất 5 lần tại Vịnh Biển Đại Dương Cornish.',
  },
  berry_contest_win: {
    id: 'berry_contest_win',
    nameVi: 'Quả Sức Mạnh Nhà Vô Địch',
    hintVi: 'Đoạt hạng Vàng hoặc Vô Địch tại Hội Thi Nông Sản Mùa Vụ.',
  },
  berry_goddess_pond: {
    id: 'berry_goddess_pond',
    nameVi: 'Quả Sức Mạnh Hồ Tiên Sen Ngọc',
    hintVi: 'Thả đủ 10 lễ vật nông sản xuống Hồ Tiên Sen Ngọc (Vùng Hồ Sen).',
  },
  berry_best_friend: {
    id: 'berry_best_friend',
    nameVi: 'Quả Sức Mạnh Tri Kỷ Thung Lũng',
    hintVi: 'Đạt mốc 10 Tim (10 ❤) thân mật với ít nhất 1 cư dân Hang Sóc.',
  },
};

export interface VillagerBirthdayDef {
  villagerId: ValleyVillagerId;
  /** Ngày sinh theo nguyên tác, tháng 1–12. */
  month: number;
  day: number;
  heartPerkVi: string;
}

export const VILLAGER_BIRTHDAYS: Record<string, VillagerBirthdayDef> = {
  molly: { villagerId: 'molly', month: 10, day: 30, heartPerkVi: '−5% thời gian nướng Lò Bánh Bà Molly' },
  ron: { villagerId: 'ron', month: 3, day: 1, heartPerkVi: '+10% thưởng điểm Khảo Thí & Cúp Nhà' },
  dobby: { villagerId: 'dobby', month: 6, day: 28, heartPerkVi: 'Dobby chăm vườn nhanh hơn +10%' },
  ginny: { villagerId: 'ginny', month: 8, day: 11, heartPerkVi: '+10% giá bán Hoa Cảnh & Bó Hoa' },
  neville: { villagerId: 'neville', month: 7, day: 30, heartPerkVi: '+10% tốc độ lớn cây Thảo Dược & Hồ Sen' },
  harry: { villagerId: 'harry', month: 7, day: 31, heartPerkVi: '+10% tỉ lệ câu Cá Hiếm & Biển Sâu' },
  hermione: { villagerId: 'hermione', month: 9, day: 19, heartPerkVi: '+15% XP Học Viện Thần Chú Đa Ngữ' },
  hagrid: { villagerId: 'hagrid', month: 12, day: 6, heartPerkVi: '+10% cân nặng Nông Sản Khổng Lồ (kg)' },
  luna: { villagerId: 'luna', month: 2, day: 13, heartPerkVi: '+10% tỉ lệ đột biến Nguyệt Quang & Tinh Tú' },
  arthur: { villagerId: 'arthur', month: 2, day: 6, heartPerkVi: '−10% chi phí Sickle khi Rèn Nông Cụ' },
};

export interface SeasonalFestivalCalendarDef {
  season: SeasonId;
  dayInSeason: number;
  titleVi: string;
  locationVi: string;
  descVi: string;
}

export const HARVEST_MOON_FESTIVALS: Record<SeasonId, SeasonalFestivalCalendarDef> = {
  spring: {
    season: 'spring',
    dayInSeason: 14,
    titleVi: 'Hội Hoa & Lễ Dâng Hồ Sen Ngọc',
    locationVi: 'Đảo Sen Giữa Hồ',
    descVi: 'Đem hoa & nông sản tươi nhất dâng Hồ Tiên chấm điểm đầu xuân!',
  },
  summer: {
    season: 'summer',
    dayInSeason: 14,
    titleVi: 'Lễ Hội Bãi Biển & Pháo Hoa Vịnh Cornish',
    locationVi: 'Bãi Cát Vàng Vịnh Cornish',
    descVi: 'Hội thi Nông Sản & Hải Sản mùa hạ kèm pháo hoa rực sáng mặt biển!',
  },
  autumn: {
    season: 'autumn',
    dayInSeason: 14,
    titleVi: 'Đại Hội Thi Nông Sản Khổng Lồ Mùa Thu',
    locationVi: 'Quảng Trường Hang Sóc',
    descVi: 'Ban giám khảo Cụ Dumbledore chấm cân nặng (kg) & đột biến nông sản — tranh Cúp Vô Địch!',
  },
  winter: {
    season: 'winter',
    dayInSeason: 14,
    titleVi: 'Đêm Lửa Trại Bờ Biển & Đêm Tuyết Yule',
    locationVi: 'Hải Đăng Vịnh Cornish',
    descVi: 'Tụ họp lửa trại bên sóng biển, chấm điểm đặc sản mùa đông & nông sản Băng Tinh!',
  },
};

export function createInitialHarvestMoonState(): HarvestMoonState {
  return {
    toolTiers: {
      watering_can: 0,
      sickle: 0,
      hoe: 0,
      fishing_rod: 0,
    },
    cursedToolUses: {},
    ores: {
      copper_ore: 0,
      silver_ore: 0,
      gold_ore: 0,
      mithril_ore: 0,
      sea_crystal: 0,
    },
    mineStamina: BASE_MINE_STAMINA,
    lastStaminaRegenAt: gameNow(),
    lastHotSpringAt: 0,
    powerBerries: [],
    springMineFloor: 1,
    lakeMineFloor: 1,
    mineSwingsOnFloor: 0,
    totalOresMined: 0,
    goddessOfferingsCount: 0,
    shippingBin: [],
    totalShippedSickle: 0,
    totalShippedItems: 0,
    lastShippingSummary: null,
    contestWinsCount: 0,
    lastContestSeasonKey: '',
    lastContestResult: null,
    claimedHeartEvents: [],
    seedMakerUsesCount: 0,
  };
}

export function sanitizeHarvestMoonState(raw: Partial<HarvestMoonState> | undefined | null): HarvestMoonState {
  const base = createInitialHarvestMoonState();
  if (!raw || typeof raw !== 'object') return base;

  const clampTier = (v: unknown): FarmToolTier => {
    const n = Math.floor(Number(v) || 0);
    if (n <= 0) return 0;
    if (n >= 6) return 6;
    return n as FarmToolTier;
  };

  const powerBerries: PowerBerryId[] = Array.isArray(raw.powerBerries)
    ? Array.from(new Set(raw.powerBerries.filter((b): b is PowerBerryId => b in POWER_BERRY_META)))
    : [];
  const maxStam = BASE_MINE_STAMINA + powerBerries.length * POWER_BERRY_STAMINA_BONUS;

  const shippingBin: ShippingBinEntry[] = Array.isArray(raw.shippingBin)
    ? raw.shippingBin
        .filter((e): e is ShippingBinEntry => Boolean(e && typeof e === 'object' && typeof e.itemId === 'string'))
        .slice(0, 30)
        .map((e) => ({
          itemId: e.itemId,
          qty: Math.max(1, Math.min(999, Math.floor(Number(e.qty) || 1))),
          unitSickle: Math.max(1, Math.min(50_000, Math.round(Number(e.unitSickle) || 1))),
          labelVi: String(e.labelVi || e.itemId).slice(0, 48),
        }))
    : [];

  return {
    toolTiers: {
      watering_can: clampTier(raw.toolTiers?.watering_can),
      sickle: clampTier(raw.toolTiers?.sickle),
      hoe: clampTier(raw.toolTiers?.hoe),
      fishing_rod: clampTier(raw.toolTiers?.fishing_rod),
    },
    cursedToolUses:
      raw.cursedToolUses && typeof raw.cursedToolUses === 'object'
        ? {
            watering_can: Math.max(0, Math.floor(Number(raw.cursedToolUses.watering_can) || 0)),
            sickle: Math.max(0, Math.floor(Number(raw.cursedToolUses.sickle) || 0)),
            hoe: Math.max(0, Math.floor(Number(raw.cursedToolUses.hoe) || 0)),
            fishing_rod: Math.max(0, Math.floor(Number(raw.cursedToolUses.fishing_rod) || 0)),
          }
        : {},
    ores: {
      copper_ore: Math.max(0, Math.min(9999, Math.floor(Number(raw.ores?.copper_ore) || 0))),
      silver_ore: Math.max(0, Math.min(9999, Math.floor(Number(raw.ores?.silver_ore) || 0))),
      gold_ore: Math.max(0, Math.min(9999, Math.floor(Number(raw.ores?.gold_ore) || 0))),
      mithril_ore: Math.max(0, Math.min(9999, Math.floor(Number(raw.ores?.mithril_ore) || 0))),
      sea_crystal: Math.max(0, Math.min(9999, Math.floor(Number(raw.ores?.sea_crystal) || 0))),
    },
    mineStamina: Math.max(0, Math.min(maxStam, Math.floor(Number(raw.mineStamina ?? maxStam)))),
    lastStaminaRegenAt: Math.max(0, Math.round(Number(raw.lastStaminaRegenAt) || gameNow())),
    lastHotSpringAt: Math.max(0, Math.round(Number(raw.lastHotSpringAt) || 0)),
    powerBerries,
    springMineFloor: Math.max(1, Math.min(100, Math.floor(Number(raw.springMineFloor) || 1))),
    lakeMineFloor: Math.max(1, Math.min(100, Math.floor(Number(raw.lakeMineFloor) || 1))),
    mineSwingsOnFloor: Math.max(0, Math.min(10, Math.floor(Number(raw.mineSwingsOnFloor) || 0))),
    totalOresMined: Math.max(0, Math.floor(Number(raw.totalOresMined) || 0)),
    goddessOfferingsCount: Math.max(0, Math.floor(Number(raw.goddessOfferingsCount) || 0)),
    shippingBin,
    totalShippedSickle: Math.max(0, Math.floor(Number(raw.totalShippedSickle) || 0)),
    totalShippedItems: Math.max(0, Math.floor(Number(raw.totalShippedItems) || 0)),
    lastShippingSummary: raw.lastShippingSummary ?? null,
    contestWinsCount: Math.max(0, Math.floor(Number(raw.contestWinsCount) || 0)),
    lastContestSeasonKey: typeof raw.lastContestSeasonKey === 'string' ? raw.lastContestSeasonKey.slice(0, 32) : '',
    lastContestResult: raw.lastContestResult ?? null,
    claimedHeartEvents: Array.isArray(raw.claimedHeartEvents)
      ? Array.from(new Set(raw.claimedHeartEvents.filter((s): s is string => typeof s === 'string'))).slice(0, 60)
      : [],
    seedMakerUsesCount: Math.max(0, Math.floor(Number(raw.seedMakerUsesCount) || 0)),
  };
}

export function ensureHarvestMoonState(stateOrSim: ParkSimulation | GameState): HarvestMoonState {
  const st = 'state' in stateOrSim ? stateOrSim.state : stateOrSim;
  if (!st.harvestMoon || typeof st.harvestMoon !== 'object') {
    st.harvestMoon = createInitialHarvestMoonState();
  }
  return st.harvestMoon;
}

export function getMaxMineStamina(hm: HarvestMoonState): number {
  return BASE_MINE_STAMINA + Math.min(MAX_POWER_BERRIES, hm.powerBerries.length) * POWER_BERRY_STAMINA_BONUS;
}

export function syncMineStamina(sim: ParkSimulation, nowMs = gameNow()): { current: number; max: number } {
  const hm = ensureHarvestMoonState(sim);
  const max = getMaxMineStamina(hm);
  if (hm.lastStaminaRegenAt <= 0) {
    hm.lastStaminaRegenAt = nowMs;
  } else if (nowMs > hm.lastStaminaRegenAt && hm.mineStamina < max) {
    const ticks = Math.floor((nowMs - hm.lastStaminaRegenAt) / STAMINA_REGEN_INTERVAL_MS);
    if (ticks > 0) {
      hm.mineStamina = Math.min(max, hm.mineStamina + ticks * 5);
      hm.lastStaminaRegenAt += ticks * STAMINA_REGEN_INTERVAL_MS;
    }
  }
  hm.mineStamina = Math.max(0, Math.min(max, hm.mineStamina));
  return { current: hm.mineStamina, max };
}

export function grantPowerBerry(sim: ParkSimulation, berryId: PowerBerryId): boolean {
  const hm = ensureHarvestMoonState(sim);
  if (hm.powerBerries.includes(berryId)) return false;
  hm.powerBerries.push(berryId);
  const max = getMaxMineStamina(hm);
  hm.mineStamina = max;
  sim.audio.playLevelUp();
  const meta = POWER_BERRY_META[berryId];
  sim.onToast?.(`🍓 Nhận ${meta.nameVi}! Thể Lực Mỏ tối đa tăng vĩnh viễn lên ${max}!`, '🎁');
  return true;
}

export function soakInHotSpring(sim: ParkSimulation, nowMs = gameNow()): { ok: boolean; msg: string; stamina: number } {
  if (sim.isVisitingNeighbor) return { ok: false, msg: 'Hãy về Hang Sóc để ngâm Suối Nước Nóng!', stamina: 0 };
  const hm = ensureHarvestMoonState(sim);
  const { current, max } = syncMineStamina(sim, nowMs);
  if (!sim.state.sandboxMode && hm.lastHotSpringAt > 0 && nowMs - hm.lastHotSpringAt < HOT_SPRING_COOLDOWN_MS) {
    const remMin = Math.max(1, Math.ceil((HOT_SPRING_COOLDOWN_MS - (nowMs - hm.lastHotSpringAt)) / 60_000));
    return {
      ok: false,
      msg: `Suối Nước Nóng đang tích ấm — quay lại sau ~${remMin} phút (hoặc ăn món nấu Lò Bà Molly)!`,
      stamina: current,
    };
  }
  const restore = Math.ceil(max * 0.5);
  hm.mineStamina = Math.min(max, current + restore);
  hm.lastHotSpringAt = nowMs;
  sim.audio.playWaterSplash?.();
  const msg = `Ngâm Suối Nước Nóng Bờ Hồ thật khoan khoái! Hồi +${restore} Thể Lực Mỏ (${hm.mineStamina}/${max})!`;
  sim.onToast?.(msg, '💧');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg, stamina: hm.mineStamina };
}

export function eatDishForMineStamina(
  sim: ParkSimulation,
  goodId: FarmGoodId,
  nowMs = gameNow()
): { ok: boolean; msg: string; stamina: number } {
  if (sim.isVisitingNeighbor) return { ok: false, msg: 'Hãy về nhà bạn để dùng bữa!', stamina: 0 };
  const restore = DISH_STAMINA_RESTORE[goodId];
  const meta = FARM_GOODS[goodId];
  if (!restore || !meta) return { ok: false, msg: 'Món này không dùng để hồi Thể Lực Mỏ!', stamina: ensureHarvestMoonState(sim).mineStamina };
  const hm = ensureHarvestMoonState(sim);
  const { current, max } = syncMineStamina(sim, nowMs);
  if (current >= max) return { ok: false, msg: `Thể Lực Mỏ đang đầy (${current}/${max})!`, stamina: current };
  if (!sim.state.sandboxMode && sim.getFarmItemCount(goodId) < 1) {
    return { ok: false, msg: `Kho Đỏ chưa có ${meta.name} — hãy nấu ở Lò Bánh hoặc Quán Biển!`, stamina: current };
  }
  if (!sim.state.sandboxMode) {
    sim.consumeFarmItemFromBarn(goodId, 1);
  }
  hm.mineStamina = Math.min(max, current + restore);
  sim.audio.playHarvestBubble();
  const msg = `Thưởng thức ${meta.name}: hồi +${restore} Thể Lực Khai Khoáng (${hm.mineStamina}/${max})!`;
  sim.onToast?.(msg, '🥧');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg, stamina: hm.mineStamina };
}

export function mineRockTile(
  sim: ParkSimulation,
  mineKind: MineDepthKind = 'spring_mine',
  nowMs = gameNow(),
  seedOverride?: number
): {
  ok: boolean;
  msg: string;
  oreId?: MineOreId;
  qty?: number;
  floor?: number;
  foundCursedTool?: FarmToolKind;
  foundPowerBerry?: boolean;
} {
  if (sim.isVisitingNeighbor) return { ok: false, msg: 'Không thể khai khoáng trên vườn hàng xóm!' };
  const hm = ensureHarvestMoonState(sim);
  if (mineKind === 'lake_abyss_mine' && !sim.state.sandboxMode && hm.toolTiers.hoe < 2 && sim.state.level < 18) {
    return {
      ok: false,
      msg: 'Cần Cuốc Bạc (Bậc 3) hoặc Cấp 18 để mở lối xuống Mỏ Hồ Băng & San Hô!',
    };
  }
  const { current } = syncMineStamina(sim, nowMs);
  if (!sim.state.sandboxMode && current < MINE_SWING_STAMINA_COST) {
    return {
      ok: false,
      msg: `Hết Thể Lực Mỏ (${current}/${getMaxMineStamina(hm)}) — hãy ngâm Suối Nước Nóng hoặc ăn món nấu!`,
    };
  }
  if (!sim.state.sandboxMode) {
    hm.mineStamina = Math.max(0, current - MINE_SWING_STAMINA_COST);
  }

  const hoeTier = hm.toolTiers.hoe;
  const floor = mineKind === 'lake_abyss_mine' ? hm.lakeMineFloor : hm.springMineFloor;
  const seed =
    typeof seedOverride === 'number'
      ? seedOverride >>> 0
      : (((nowMs & 0xffffffff) ^ ((hm.totalOresMined + 1) * 2654435761) ^ (floor * 977)) >>> 0);
  const r = ((seed ^ (seed >>> 15)) >>> 0) % 100;

  let oreId: MineOreId = 'copper_ore';
  if (mineKind === 'lake_abyss_mine') {
    if (floor >= 15 && r < 24) oreId = 'sea_crystal';
    else if (floor >= 8 && r < 52) oreId = 'mithril_ore';
    else if (r < 78) oreId = 'gold_ore';
    else oreId = 'silver_ore';
  } else {
    if (floor >= 12 && r < 18) oreId = 'mithril_ore';
    else if (floor >= 6 && r < 45) oreId = 'gold_ore';
    else if (floor >= 3 && r < 74) oreId = 'silver_ore';
    else oreId = 'copper_ore';
  }

  const qty = 1 + (hoeTier >= 3 ? 1 : 0) + (hoeTier >= 6 ? 1 : 0);
  hm.ores[oreId] = Math.min(9999, (hm.ores[oreId] ?? 0) + qty);
  hm.totalOresMined += qty;
  hm.mineSwingsOnFloor += 1;

  // Advance deeper every 4 swings (like finding mine stairs!)
  let nextFloor = floor;
  if (hm.mineSwingsOnFloor >= 4) {
    hm.mineSwingsOnFloor = 0;
    nextFloor = Math.min(50, floor + 1);
    if (mineKind === 'lake_abyss_mine') hm.lakeMineFloor = nextFloor;
    else hm.springMineFloor = nextFloor;
  }

  // Track cursed tool uses if player holds a cursed hoe
  if (hm.toolTiers.hoe === 5) {
    hm.cursedToolUses.hoe = (hm.cursedToolUses.hoe ?? 0) + 1;
  }

  let foundPowerBerry = false;
  if (nextFloor >= 10 && !hm.powerBerries.includes('berry_mine_deep') && r % 5 === 0) {
    foundPowerBerry = grantPowerBerry(sim, 'berry_mine_deep');
  }

  // Discover Cursed Tool Blueprint deep in Lake/Abyss Mine (floor >= 15, for any Mithril tier-4 tool!)
  let foundCursedTool: FarmToolKind | undefined;
  if (mineKind === 'lake_abyss_mine' && nextFloor >= 15 && r < 12) {
    const candidate = FARM_TOOL_ORDER.find((tk) => hm.toolTiers[tk] === 4);
    if (candidate) {
      hm.toolTiers[candidate] = 5;
      hm.cursedToolUses[candidate] = 0;
      foundCursedTool = candidate;
    }
  }

  sim.addXp(14 + Math.min(30, nextFloor));
  sim.recordQuestProgress('mine_ore', oreId, qty);
  const oreMeta = MINE_ORE_META[oreId];
  sim.recordFarmScoreAction('mine_ore', {
    pointsOverride: computeMineOreFarmXp(oreId, nextFloor > floor),
    labelOverrideVi: `Đập đá +${qty} ${oreMeta.nameVi}`,
    nowMs,
  });
  sim.audio.playPlace();

  const floorTag = nextFloor > floor ? ` · Xuống Tầng ${nextFloor}!` : ` (Tầng ${floor})`;
  const cursedTag = foundCursedTool
    ? ` · Tìm thấy ${FARM_TOOL_META[foundCursedTool].nameVi} Cổ Bị Nguyền!`
    : '';
  const msg = `Đập đá thu +${qty} ${oreMeta.nameVi}${floorTag}${cursedTag}`;
  sim.onToast?.(msg, '⛏');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg, oreId, qty, floor: nextFloor, foundCursedTool, foundPowerBerry };
}

export function upgradeFarmTool(
  sim: ParkSimulation,
  toolKind: FarmToolKind
): { ok: boolean; newTier: FarmToolTier; msg: string } {
  if (sim.isVisitingNeighbor) return { ok: false, newTier: 0, msg: 'Hãy về Lò Rèn Hang Sóc để nâng cấp nông cụ!' };
  const hm = ensureHarvestMoonState(sim);
  const curTier = hm.toolTiers[toolKind];
  const recipe = getNextToolUpgradeRecipe(curTier);
  if (!recipe) {
    return {
      ok: false,
      newTier: curTier,
      msg:
        curTier === 4
          ? `${FARM_TOOL_META[toolKind].nameVi} đã đạt Mithril Phép — hãy xuống Tầng 15+ Mỏ Hồ Băng tìm Cổ Vật Bị Nguyền để lên Bậc 6!`
          : `${FARM_TOOL_META[toolKind].nameVi} đã đạt cấp tối thượng Thần Khí Hoàng Kim!`,
    };
  }

  // Arthur 6-Heart discount (-10%)
  const arthurDisc = hm.claimedHeartEvents.includes('arthur:6') ? 0.9 : 1.0;
  const finalCost = Math.round(recipe.sickleCost * arthurDisc);

  if (!sim.state.sandboxMode) {
    if (sim.state.galleons < finalCost) {
      return { ok: false, newTier: curTier, msg: `Cần ${finalCost.toLocaleString('vi-VN')} Sickle để ${recipe.labelVi}!` };
    }
    if (recipe.oreId && (hm.ores[recipe.oreId] ?? 0) < recipe.oreQty) {
      return {
        ok: false,
        newTier: curTier,
        msg: `Cần ${recipe.oreQty} ${MINE_ORE_META[recipe.oreId].nameVi} (đang có ${hm.ores[recipe.oreId] ?? 0})!`,
      };
    }
    if (recipe.requiresElixir) {
      const hasUses = (hm.cursedToolUses[toolKind] ?? 0) >= 15;
      const hasElixir = sim.getFarmItemCount('sea_pearl_elixir') >= 1;
      if (!hasUses && !hasElixir) {
        return {
          ok: false,
          newTier: curTier,
          msg: 'Để giải nguyền cần dùng đủ 15 lượt HOẶC nộp 1 Tinh Chất Ngọc Biển & Sao Băng!',
        };
      }
      if (!hasUses && hasElixir) {
        sim.consumeFarmItemFromBarn('sea_pearl_elixir', 1);
      }
    }
    sim.state.galleons -= finalCost;
    sim.state.finance.constructionSpent += finalCost;
    if (recipe.oreId) {
      hm.ores[recipe.oreId] = Math.max(0, hm.ores[recipe.oreId] - recipe.oreQty);
    }
  }

  hm.toolTiers[toolKind] = recipe.targetTier;
  sim.addXp(55 * recipe.targetTier);
  sim.recordQuestProgress('upgrade_tool', toolKind, 1);
  sim.recordFarmScoreAction('tool_forge', {
    pointsOverride: recipe.targetTier * 22,
    labelOverrideVi: `Rèn ${FARM_TOOL_META[toolKind].nameVi} (${TOOL_TIER_LABELS_VI[recipe.targetTier]})`,
  });
  sim.audio.playLevelUp();
  const msg = `Lò Rèn hoàn tất: ${FARM_TOOL_META[toolKind].nameVi} lên ${TOOL_TIER_LABELS_VI[recipe.targetTier]}!`;
  sim.onToast?.(msg, '🔨');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, newTier: recipe.targetTier, msg };
}

/** Harvest Moon Seed Maker: 1 crop (or Trophy Harvest) -> 2-3 seeds (with Elite Genetics bonus if from Trophy!). */
export function useSeedMaker(
  sim: ParkSimulation,
  cropId: FarmCropId,
  trophyId?: string
): { ok: boolean; seedsGained: number; eliteGranted: boolean; msg: string } {
  if (sim.isVisitingNeighbor) return { ok: false, seedsGained: 0, eliteGranted: false, msg: 'Không thể dùng Máy Ép Hạt khi thăm bạn bè!' };
  const meta = FARM_CROPS[cropId];
  if (!meta) return { ok: false, seedsGained: 0, eliteGranted: false, msg: 'Giống cây không hợp lệ!' };

  const hm = ensureHarvestMoonState(sim);
  const gg = ensureGrowGardenState(sim);
  let seedsGained = 2;
  let eliteGranted = false;

  if (trophyId) {
    const idx = gg.trophyHarvests.findIndex((t) => t.id === trophyId && t.cropId === cropId);
    if (idx < 0) return { ok: false, seedsGained: 0, eliteGranted: false, msg: 'Không tìm thấy nông sản quý này trong Tủ!' };
    if (gg.trophyHarvests[idx].locked) {
      return { ok: false, seedsGained: 0, eliteGranted: false, msg: 'Vật phẩm đang Khóa Yêu Thích — mở khóa trước khi ép hạt!' };
    }
    gg.trophyHarvests.splice(idx, 1);
    seedsGained = 3;
    eliteGranted = true;
    gg.eliteSeedGenetics[cropId] = Math.min(99, (gg.eliteSeedGenetics[cropId] ?? 0) + 3);
  } else {
    if (!sim.state.sandboxMode && sim.getFarmItemCount(cropId) < 1) {
      return { ok: false, seedsGained: 0, eliteGranted: false, msg: `Kho Đỏ cần ít nhất 1 ${meta.name} để ép hạt!` };
    }
    if (!sim.state.sandboxMode) {
      sim.consumeFarmItemFromBarn(cropId, 1);
    }
  }

  sim.addCropSeeds(cropId, seedsGained);
  hm.seedMakerUsesCount += 1;
  sim.addXp(eliteGranted ? 28 : 14);
  sim.recordFarmScoreAction('goddess_and_seed_maker', {
    pointsOverride: eliteGranted ? 14 : 6,
    labelOverrideVi: eliteGranted ? `Ép hạt Gen Tinh Tuyển (${meta.name})` : `Máy Ép Hạt (${meta.name})`,
  });
  sim.audio.playPlace();
  const msg = eliteGranted
    ? `Máy Ép Hạt chiết xuất +${seedsGained} hạt ${meta.name} mang Gen Tinh Tuyển (+15% cân nặng & đột biến)!`
    : `Máy Ép Hạt tạo thành công +${seedsGained} hạt ${meta.name}!`;
  sim.onToast?.(msg, '🌱');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, seedsGained, eliteGranted, msg };
}

/** Harvest Goddess Pond Offering at Hồ Sen Ngọc (10 offerings => Power Berry!). */
export function offerToLotusGoddessPond(
  sim: ParkSimulation,
  cropId: FarmCropId
): { ok: boolean; offerings: number; berryUnlocked: boolean; msg: string } {
  if (sim.isVisitingNeighbor) return { ok: false, offerings: 0, berryUnlocked: false, msg: 'Hãy về Hồ Sen Ngọc nhà bạn để thả lễ vật!' };
  const meta = FARM_CROPS[cropId];
  if (!meta) return { ok: false, offerings: 0, berryUnlocked: false, msg: 'Vật phẩm không hợp lệ!' };
  if (!sim.state.sandboxMode && sim.getFarmItemCount(cropId) < 1) {
    return { ok: false, offerings: 0, berryUnlocked: false, msg: `Cần 1 ${meta.name} trong Kho Đỏ để dâng Hồ Tiên!` };
  }
  if (!sim.state.sandboxMode) {
    sim.consumeFarmItemFromBarn(cropId, 1);
  }
  const hm = ensureHarvestMoonState(sim);
  hm.goddessOfferingsCount += 1;
  sim.addXp(22);
  sim.recordQuestProgress('goddess_offering', cropId, 1);

  let berryUnlocked = false;
  if (hm.goddessOfferingsCount >= 10 && !hm.powerBerries.includes('berry_goddess_pond')) {
    berryUnlocked = grantPowerBerry(sim, 'berry_goddess_pond');
  } else {
    sim.audio.playSpell();
  }
  sim.recordFarmScoreAction('goddess_and_seed_maker', {
    pointsOverride: berryUnlocked ? 35 : 12,
    labelOverrideVi: berryUnlocked
      ? 'Hồ Tiên ban Quả Sức Mạnh'
      : `Dâng ${meta.name} Hồ Tiên Sen Ngọc`,
  });
  const msg = berryUnlocked
    ? `Hồ Tiên Sen Ngọc mỉm cười sau 10 lễ vật — ban tặng Quả Sức Mạnh Hồ Tiên!`
    : `Đã thả ${meta.name} dâng Hồ Tiên Sen Ngọc (${hm.goddessOfferingsCount}/10 lễ vật nhận Quả Sức Mạnh)!`;
  sim.onToast?.(msg, '🪷');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, offerings: hm.goddessOfferingsCount, berryUnlocked, msg };
}

/** Harvest Moon Shipping Bin: drop items or ores in, settle ledger for clean summary + XP! */
export function depositToShippingBin(
  sim: ParkSimulation,
  itemId: FarmItemId | MineOreId,
  qty = 1
): { ok: boolean; msg: string } {
  if (sim.isVisitingNeighbor) return { ok: false, msg: 'Không thể bỏ hàng vào Thùng Xuất Hàng của hàng xóm!' };
  const hm = ensureHarvestMoonState(sim);
  const count = Math.max(1, Math.min(50, Math.floor(qty || 1)));

  let unitSickle = 0;
  let labelVi = '';
  if (itemId in MINE_ORE_META) {
    const oreId = itemId as MineOreId;
    const have = hm.ores[oreId] ?? 0;
    if (!sim.state.sandboxMode && have < count) {
      return { ok: false, msg: `Không đủ ${MINE_ORE_META[oreId].nameVi} trong túi quặng!` };
    }
    if (!sim.state.sandboxMode) hm.ores[oreId] = Math.max(0, have - count);
    unitSickle = MINE_ORE_META[oreId].sellValue;
    labelVi = MINE_ORE_META[oreId].nameVi;
  } else {
    const farmId = itemId as FarmItemId;
    const meta = getFarmItemMeta(farmId);
    const have = sim.getFarmItemCount(farmId);
    if (!sim.state.sandboxMode && have < count) {
      return { ok: false, msg: `Kho Đỏ không đủ ${count} ${meta.name}!` };
    }
    if (!sim.state.sandboxMode) sim.consumeFarmItemFromBarn(farmId, count);
    unitSickle = Math.max(2, Math.round(meta.sellValue * 1.15)); // +15% thưởng xuất hàng theo lô Harvest Moon
    labelVi = meta.name;
  }

  const existing = hm.shippingBin.find((e) => e.itemId === itemId);
  if (existing) {
    existing.qty = Math.min(999, existing.qty + count);
  } else {
    hm.shippingBin.push({ itemId, qty: count, unitSickle, labelVi });
  }
  sim.audio.playPlace();
  const msg = `Đã bỏ +${count} ${labelVi} vào Thùng Xuất Hàng (${unitSickle * count} Sickle dự thu)!`;
  sim.onToast?.(msg, '📦');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg };
}

export function settleShippingBin(
  sim: ParkSimulation,
  nowMs = gameNow()
): { ok: boolean; summary: ShippingSettlementSummary | null; msg: string } {
  if (sim.isVisitingNeighbor) return { ok: false, summary: null, msg: 'Hãy về Hang Sóc để chốt sổ xuất hàng!' };
  const hm = ensureHarvestMoonState(sim);
  if (hm.shippingBin.length === 0) {
    return { ok: false, summary: null, msg: 'Thùng Xuất Hàng đang trống — hãy bỏ nông sản hoặc quặng vào trước!' };
  }
  let totalSickle = 0;
  let totalItems = 0;
  let topVal = -1;
  let topLabelVi = '';
  for (const e of hm.shippingBin) {
    const sub = e.qty * e.unitSickle;
    totalSickle += sub;
    totalItems += e.qty;
    if (sub > topVal) {
      topVal = sub;
      topLabelVi = `${e.labelVi} (×${e.qty})`;
    }
  }

  const summary: ShippingSettlementSummary = {
    settledAt: nowMs,
    totalSickle,
    totalItems,
    topLabelVi,
  };
  hm.shippingBin = [];
  hm.totalShippedSickle += totalSickle;
  hm.totalShippedItems += totalItems;
  hm.lastShippingSummary = summary;

  sim.state.galleons += totalSickle;
  sim.state.finance.harvestRevenue += totalSickle;
  sim.addXp(Math.min(250, Math.max(15, Math.round(totalItems * 6))));
  sim.recordQuestProgress('ship_goods', undefined, totalItems);
  const shippingFarmXp = computeShippingBinFarmXp(totalSickle, totalItems);
  if (shippingFarmXp > 0) {
    sim.recordFarmScoreAction('shipping_bin', {
      pointsOverride: shippingFarmXp,
      labelOverrideVi: `Chốt Thùng Xuất Hàng (${totalItems} món)`,
      nowMs,
    });
  }
  sim.audio.playCoinChime?.();
  sim.onRewardFly?.('galleons', totalSickle);
  const msg = `Chốt sổ Thùng Xuất Hàng (${totalItems} món): +${totalSickle.toLocaleString('vi-VN')} Sickle · Nổi bật: ${topLabelVi}!`;
  sim.onToast?.(msg, '🪙');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, summary, msg };
}

export function getVillagerHeartCount(sim: ParkSimulation, villagerId: ValleyVillagerId): number {
  const ret = ensureRetentionState(sim.state);
  const lv = ret.npcFriendship?.[villagerId]?.level ?? 0;
  return Math.max(0, Math.min(10, Math.floor(lv)));
}

export function isVillagerBirthdayToday(villagerId: ValleyVillagerId, now = gameDate()): boolean {
  const bday = VILLAGER_BIRTHDAYS[villagerId];
  const { month, day } = gameCalendar(now);
  return Boolean(bday && month === bday.month && day === bday.day);
}

export function claimVillagerHeartEvent(
  sim: ParkSimulation,
  villagerId: ValleyVillagerId,
  milestone: 3 | 6 | 10
): { ok: boolean; msg: string } {
  const hm = ensureHarvestMoonState(sim);
  const key = `${villagerId}:${milestone}`;
  if (hm.claimedHeartEvents.includes(key)) {
    return { ok: false, msg: `Bạn đã mở Sự Kiện ${milestone} Tim của nhân vật này rồi!` };
  }
  const hearts = getVillagerHeartCount(sim, villagerId);
  if (!sim.state.sandboxMode && hearts < milestone) {
    return { ok: false, msg: `Cần đạt ${milestone} Tim (hiện có ${hearts}/10 Tim) để mở kỷ niệm này!` };
  }
  hm.claimedHeartEvents.push(key);
  const rewardSickle = milestone === 10 ? 500 : milestone === 6 ? 240 : 120;
  const rewardStars = milestone === 10 ? 3 : milestone === 6 ? 2 : 1;
  sim.state.galleons += rewardSickle;
  sim.state.finance.harvestRevenue += rewardSickle;
  if (sim.state.match3) {
    sim.state.match3.stars += rewardStars;
    sim.state.match3.totalStarsEarned += rewardStars;
  }
  if (milestone === 10) {
    grantPowerBerry(sim, 'berry_best_friend');
  }
  const perk = VILLAGER_BIRTHDAYS[villagerId]?.heartPerkVi ?? 'Đặc quyền tri kỷ thung lũng';
  const heartFarmXp = milestone === 10 ? 85 : milestone === 6 ? 55 : 35;
  sim.recordFarmScoreAction('harvest_contest', {
    pointsOverride: heartFarmXp,
    labelOverrideVi: `Sự Kiện ${milestone} Tim dân làng`,
  });
  sim.audio.playLevelUp();
  sim.onRewardFly?.('stars', rewardStars);
  sim.onRewardFly?.('galleons', rewardSickle);
  const msg = `Sự Kiện ${milestone} Tim mở khóa: +${rewardSickle} Sickle · +${rewardStars} Sao${milestone >= 6 ? ` · Đặc quyền: ${perk}` : ''}!`;
  sim.onToast?.(msg, '❤');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg };
}

export function getSeasonalFestivalStatus(sim: ParkSimulation, now = gameDate()): {
  seasonId: SeasonId;
  seasonNameVi: string;
  dayInSeason: number;
  festival: SeasonalFestivalCalendarDef;
  isFestivalWindow: boolean;
  seasonKey: string;
  alreadyEnteredThisSeason: boolean;
} {
  const prof = resolveSeasonForDate(now);
  const season = getValleySeason(now);
  // Mỗi mùa chia thành các kỳ hội thi 15 ngày
  const round = Math.floor((season.dayIndex - 1) / DAYS_PER_SEASON) + 1;
  const seasonKey = `${season.id}#${round}`;
  const hm = ensureHarvestMoonState(sim);
  return {
    seasonId: prof.id,
    seasonNameVi: prof.nameVi,
    dayInSeason: prof.dayInSeason,
    festival: HARVEST_MOON_FESTIVALS[prof.id],
    // Open during days 13..15 OR anytime player has a Trophy Harvest ready to compete!
    isFestivalWindow: prof.dayInSeason >= 13 || ensureGrowGardenState(sim).trophyHarvests.length > 0,
    seasonKey,
    alreadyEnteredThisSeason: hm.lastContestSeasonKey === seasonKey,
  };
}

/**
 * Harvest Moon × Grow a Garden Bridge:
 * Enter a Giant/Mutated Trophy Harvest (or standard Barn crop) into the Seasonal Harvest Contest!
 */
export function enterHarvestContest(
  sim: ParkSimulation,
  opts: { trophyId?: string; cropId?: FarmCropId }
): { ok: boolean; result: ContestResultSummary | null; msg: string } {
  if (sim.isVisitingNeighbor) return { ok: false, result: null, msg: 'Hãy về Hang Sóc để dự Hội Thi Mùa Vụ!' };
  const hm = ensureHarvestMoonState(sim);
  const gg = ensureGrowGardenState(sim);
  const status = getSeasonalFestivalStatus(sim);
  if (status.alreadyEnteredThisSeason && !sim.state.sandboxMode) {
    const daysLeft = DAYS_PER_SEASON - status.dayInSeason + 1;
    return { ok: false, result: null, msg: `Bạn đã dự ${status.festival.titleVi} kỳ này rồi. Kỳ tới mở sau ${daysLeft} ngày.` };
  }

  let score = 0;
  let entryLabelVi = '';

  if (opts.trophyId) {
    const idx = gg.trophyHarvests.findIndex((t) => t.id === opts.trophyId);
    if (idx < 0) return { ok: false, result: null, msg: 'Không tìm thấy vật phẩm trong Tủ Quý!' };
    const tr = gg.trophyHarvests[idx];
    const meta = FARM_CROPS[tr.cropId];
    const baseKg = getCropBaseWeightKg(tr.cropId);
    const weightScore = Math.min(45, Math.round((tr.weightKg / Math.max(0.1, baseKg)) * 16));
    const mutScore = Math.min(45, Math.round(computeGrowGardenMultiplier(tr.variant, tr.mutations) * 4.5));
    const rarityScore = meta.multiHarvest ? 15 : 8;
    score = Math.min(100, weightScore + mutScore + rarityScore);
    entryLabelVi = `${meta.name} (${tr.weightKg.toFixed(2)} kg)`;
    // Keep the trophy in vault (contest showcases it without destroying locked trophies!)
  } else if (opts.cropId) {
    const meta = FARM_CROPS[opts.cropId];
    if (!meta) return { ok: false, result: null, msg: 'Giống nông sản không hợp lệ!' };
    if (!sim.state.sandboxMode && sim.getFarmItemCount(opts.cropId) < 1) {
      return { ok: false, result: null, msg: `Cần 1 ${meta.name} trong Kho Đỏ để nộp dự thi!` };
    }
    if (!sim.state.sandboxMode) sim.consumeFarmItemFromBarn(opts.cropId, 1);
    score = Math.min(82, 42 + Math.min(25, Math.round(meta.sellValue * 0.8)) + (meta.multiHarvest ? 15 : 0));
    entryLabelVi = meta.name;
  } else {
    return { ok: false, result: null, msg: 'Hãy chọn 1 nông sản quý hoặc nông sản trong Kho để dự thi!' };
  }

  const rank: ContestResultSummary['rank'] =
    score >= 88 ? 'champion' : score >= 72 ? 'gold' : score >= 55 ? 'silver' : 'bronze';
  const rewardSickle = rank === 'champion' ? 650 : rank === 'gold' ? 360 : rank === 'silver' ? 200 : 110;
  const rewardStars = rank === 'champion' ? 4 : rank === 'gold' ? 2 : 1;

  const result: ContestResultSummary = {
    seasonKey: status.seasonKey,
    seasonNameVi: status.seasonNameVi,
    contestTitleVi: status.festival.titleVi,
    entryLabelVi,
    score,
    rank,
    rewardSickle,
    rewardStars,
    judgedAt: gameNow(),
  };

  hm.lastContestSeasonKey = status.seasonKey;
  hm.lastContestResult = result;
  if (rank === 'gold' || rank === 'champion') {
    hm.contestWinsCount += 1;
    grantPowerBerry(sim, 'berry_contest_win');
  }

  sim.state.galleons += rewardSickle;
  sim.state.finance.harvestRevenue += rewardSickle;
  if (sim.state.match3) {
    sim.state.match3.stars += rewardStars;
    sim.state.match3.totalStarsEarned += rewardStars;
  }
  sim.addXp(rank === 'champion' ? 120 : 60);
  sim.recordQuestProgress('win_contest', rank, 1);
  if (!status.alreadyEnteredThisSeason) {
    const contestFarmXp =
      rank === 'champion' ? 90 : rank === 'gold' ? 64 : rank === 'silver' ? 42 : 28;
    sim.recordFarmScoreAction('harvest_contest', {
      pointsOverride: contestFarmXp,
      labelOverrideVi: `${status.festival.titleVi} (${score}/100)`,
      nowMs: result.judgedAt,
    });
  }
  sim.audio.playLevelUp();
  if (rank === 'champion') sim.launchFireworksShow(10);
  sim.onRewardFly?.('galleons', rewardSickle);
  sim.onRewardFly?.('stars', rewardStars);

  const rankVi =
    rank === 'champion' ? 'VÔ ĐỊCH' : rank === 'gold' ? 'Huy Chương Vàng' : rank === 'silver' ? 'Huy Chương Bạc' : 'Huy Chương Đồng';
  const msg = `${status.festival.titleVi} — ${entryLabelVi} đạt ${score}/100 điểm (${rankVi}): +${rewardSickle} Sickle · +${rewardStars} Sao!`;
  sim.onToast?.(msg, '🏆');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, result, msg };
}
