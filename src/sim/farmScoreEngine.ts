import { MAX_MINIGAME_STAGE } from '../data/match3Levels';
import {
  computeStageDifficultyPoints,
  computeWeeklyStageProgressScore,
  getActiveHouseCupWeekKey,
  getHouseCupWeeklyCycle,
  houseCupMinStagesForPoints,
  houseCupStageScoreBands,
} from '../hpvn/houseCup';
import type {
  FarmScoreActionKind,
  FarmScoreRecentEntry,
  FarmScoreState,
  GameState,
  LeaderboardRankChange,
} from '../types/game';
import {
  recordMinigameSessionResult,
  submitPlayerCloudLeaderboardEntry,
} from './minigameLeaderboard';
import { getVietnamCalendarKey } from './neighborSocial';
import type { ParkSimulation } from './simulation';

export const MAX_FARM_MILESTONE = MAX_MINIGAME_STAGE; // 7777 — đồng bộ trần tháp mini-game
export const FARM_SCORE_MAX_SINGLE_ACTION_XP = 260;
export const FARM_SCORE_MAX_MILESTONE_JUMP_PER_ACTION = 4;
export const FARM_SCORE_RECENT_LOG_LIMIT = 6;
/** Trụ cột 2 (Hướng 1 — Hay Day × Township): Trần tổng điểm Thương Vụ & hoạt động giá trị mỗi ngày VN (chống cày trâu 24/7). */
export const FARM_DAILY_COMMERCE_XP_CAP = 400;
export const ROADSIDE_SALE_DAILY_FARM_XP_CAP = 240;
export const MINE_ORE_DAILY_FARM_XP_CAP = 320;
export const SHIPPING_BIN_DAILY_FARM_XP_CAP = 260;
export const GODDESS_SEED_MAKER_DAILY_FARM_XP_CAP = 180;

export const FARM_CARGO_DEPART_BASE_XP = 45;
export const FARM_CARGO_DEPART_EARLY_BIRD_BONUS_XP = 25;
export const FARM_OWL_ORDER_BASE_XP = 28;
export const FARM_OWL_ORDER_FEAST_XP = 40;
export const FARM_OWL_ORDER_STREAK_BONUS_XP = 12;

/** Các thao tác canh tác thô (trồng/tưới/cho thú ăn) KHÔNG cộng điểm đua hạng BXH để chống spam lúa 45s. */
export const NON_COMPETITIVE_FARM_ACTION_KINDS: ReadonlySet<FarmScoreActionKind> = new Set([
  'harvest_crop',
  'water_crop',
  'pasture_feed',
]);

export type FarmScorePillar = 'derby' | 'commerce' | 'non_competitive';

export function getFarmScorePillar(kind: FarmScoreActionKind): FarmScorePillar {
  if (kind === 'derby_task') return 'derby';
  if (NON_COMPETITIVE_FARM_ACTION_KINDS.has(kind)) return 'non_competitive';
  return 'commerce';
}

const DAILY_FARM_XP_CAP_BY_KIND: Partial<Record<FarmScoreActionKind, number>> = {
  roadside_sale: ROADSIDE_SALE_DAILY_FARM_XP_CAP,
  mine_ore: MINE_ORE_DAILY_FARM_XP_CAP,
  shipping_bin: SHIPPING_BIN_DAILY_FARM_XP_CAP,
  goddess_and_seed_maker: GODDESS_SEED_MAKER_DAILY_FARM_XP_CAP,
};

/** Chỉ reset hạn mức ngày khi ngày lịch thực sự tiến về phía trước (chống lùi đồng hồ máy 1 ngày để reset cap). */
export function isCalendarDayAdvanced(savedKey: string | undefined, todayKey: string): boolean {
  if (!savedKey || !/^\d{4}-\d{2}-\d{2}$/.test(savedKey)) return true;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(todayKey)) return false;
  return todayKey > savedKey;
}

function sanitizeDailyKindXp(
  raw: unknown
): Partial<Record<FarmScoreActionKind, number>> | undefined {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return undefined;
  const out: Partial<Record<FarmScoreActionKind, number>> = {};
  let hasAny = false;
  for (const [k, cap] of Object.entries(DAILY_FARM_XP_CAP_BY_KIND)) {
    if (!cap) continue;
    const val = clampInt((raw as Record<string, unknown>)[k], 0, cap, 0);
    if (val > 0) {
      out[k as FarmScoreActionKind] = val;
      hasAny = true;
    }
  }
  return hasAny ? out : undefined;
}

export interface FarmScoreActionMeta {
  kind: FarmScoreActionKind;
  emoji: string;
  labelVi: string;
  baseXp: number;
  rangeNoteVi: string;
}

/**
 * Bảng quy đổi Điểm Mùa Vụ Nông Trại (Hướng 1 — chuẩn Hay Day Derby × Township):
 * - Trụ cột 1: Nhiệm Vụ Derby tuần (giới hạn cứng 7+1 suất/tuần, thưởng lớn 0.75× điểm Derby, không bị trần ngày).
 * - Trụ cột 2: Thương Vụ Xuất Hàng & hoạt động giá trị (Đơn Cú, Tàu Tốc Hành thưởng xuất bến sớm, Hội Chợ, Xưởng, Giúp bạn… — trần chung 400 XP/ngày).
 * - Thao tác thô (thu/tưới lúa thường, cho thú ăn) = 0 XP đua hạng để triệt tiêu spam lúa 45s và giữ công bằng cho tân thủ.
 */
export const FARM_SCORE_ACTION_TABLE: Record<FarmScoreActionKind, FarmScoreActionMeta> = {
  harvest_crop: {
    kind: 'harvest_crop',
    emoji: '🌾',
    labelVi: 'Thu hoạch ruộng & hoa thường',
    baseXp: 0,
    rangeNoteVi: '0 XP đua hạng (làm nguyên liệu xưởng, Đơn Cú & Derby)',
  },
  water_crop: {
    kind: 'water_crop',
    emoji: '💧',
    labelVi: 'Tưới nước Aguamenti',
    baseXp: 0,
    rangeNoteVi: '0 XP đua hạng (giảm 25% thời gian chín)',
  },
  pasture_feed: {
    kind: 'pasture_feed',
    emoji: '🍀',
    labelVi: 'Cho thú đồng cỏ ăn',
    baseXp: 0,
    rangeNoteVi: '0 XP đua hạng (tính điểm khi thu thành phẩm)',
  },
  pasture_harvest: {
    kind: 'pasture_harvest',
    emoji: '🐾',
    labelVi: 'Thu hoạch đồng cỏ thú',
    baseXp: 10,
    rangeNoteVi: '+10 XP / mẻ (Quỹ Thương Vụ)',
  },
  fruit_tree_revive: {
    kind: 'fruit_tree_revive',
    emoji: '🍎',
    labelVi: 'Hồi sinh vườn táo',
    baseXp: 12,
    rangeNoteVi: '+12 XP / lần (Quỹ Thương Vụ)',
  },
  workshop_batch: {
    kind: 'workshop_batch',
    emoji: '🥧',
    labelVi: 'Ra lò mẻ xưởng chế biến',
    baseXp: 14,
    rangeNoteVi: '+14–20 XP / mẻ (thêm khi Chuỗi Nghệ Nhân)',
  },
  visitor_sale: {
    kind: 'visitor_sale',
    emoji: '🧺',
    labelVi: 'Bán hàng cho Khách Ghé Cổng',
    baseXp: 12,
    rangeNoteVi: '+12 XP / khách',
  },
  roadside_sale: {
    kind: 'roadside_sale',
    emoji: '🪙',
    labelVi: 'Thu tiền Sạp Đầu Ngõ',
    baseXp: 12,
    rangeNoteVi: '+1–12 XP / lô ≥15 Sickle (trần con 240 XP/ngày)',
  },
  owl_order: {
    kind: 'owl_order',
    emoji: '🦉',
    labelVi: 'Giao Đơn Hàng Cú',
    baseXp: FARM_OWL_ORDER_BASE_XP,
    rangeNoteVi: '+28–40 XP (Đại Tiệc +40 · thưởng Chuỗi 3 đơn +12 XP)',
  },
  cargo_crate: {
    kind: 'cargo_crate',
    emoji: '📦',
    labelVi: 'Đóng kiện Tàu Tốc Hành',
    baseXp: 20,
    rangeNoteVi: '+20 XP / kiện',
  },
  cargo_depart: {
    kind: 'cargo_depart',
    emoji: '🚂',
    labelVi: 'Xuất bến trọn chuyến Tàu',
    baseXp: FARM_CARGO_DEPART_BASE_XP,
    rangeNoteVi: '+45 XP / chuyến (+70 XP khi Xuất Bến Sớm!)',
  },
  county_fair_basket: {
    kind: 'county_fair_basket',
    emoji: '🎀',
    labelVi: 'Giao Giỏ Hội Chợ Ruy-Băng',
    baseXp: 30,
    rangeNoteVi: '+30 XP / giỏ',
  },
  multitask_claim: {
    kind: 'multitask_claim',
    emoji: '⭐',
    labelVi: 'Hoàn tất ô Bảng Đa Nhiệm',
    baseXp: 22,
    rangeNoteVi: '+22 XP / ô',
  },
  derby_task: {
    kind: 'derby_task',
    emoji: '🏆',
    labelVi: 'Nộp Nhiệm Vụ Derby Nông Trại',
    baseXp: 165,
    rangeNoteVi: '+90–260 XP (75% điểm Derby · 7+1 suất/tuần, không bị trần ngày)',
  },
  building_unveil: {
    kind: 'building_unveil',
    emoji: '🎉',
    labelVi: 'Khánh thành công trình mới',
    baseXp: 30,
    rangeNoteVi: '+30 XP (lần đầu mỗi loại)',
  },
  neighbor_help: {
    kind: 'neighbor_help',
    emoji: '🤝',
    labelVi: 'Giúp vườn bạn bè',
    baseXp: 12,
    rangeNoteVi: '+12 XP / lượt giúp (+1 Danh Vọng Tương Trợ)',
  },
  garden_quest: {
    kind: 'garden_quest',
    emoji: '🌱',
    labelVi: 'Nhiệm Vụ Làm Vườn Liên Hoàn',
    baseXp: 10,
    rangeNoteVi: '+8–14 XP / nhiệm vụ làm vườn',
  },
  grow_garden_trophy: {
    kind: 'grow_garden_trophy',
    emoji: '✨',
    labelVi: 'Thu trái Đột Biến / Ngoại Cỡ',
    baseXp: 16,
    rangeNoteVi: '+10–45 XP (tăng theo Bạc/Vàng/Cầu Vồng, Ngoại Cỡ & Đột Biến)',
  },
  fishing_catch: {
    kind: 'fishing_catch',
    emoji: '🐟',
    labelVi: 'Câu cá Ao · Hồ Sen · Biển Cornish',
    baseXp: 14,
    rangeNoteVi: '+8–50 XP / con (Hồ Sen, Biển, Kéo Hoàn Hảo, Loài Mới & Tuyển Tập)',
  },
  sea_harvest: {
    kind: 'sea_harvest',
    emoji: '🦞',
    labelVi: 'Lồng Tôm Hùm & Báu Vật Bãi Biển',
    baseXp: 18,
    rangeNoteVi: '+10–28 XP (kéo Lồng Tôm 30p & nhặt vỏ sò/ngọc trai)',
  },
  mine_ore: {
    kind: 'mine_ore',
    emoji: '⛏️',
    labelVi: 'Khai khoáng Mỏ Đá Quý',
    baseXp: 10,
    rangeNoteVi: '+5–28 XP / lượt đập quặng (trần con 320 XP/ngày)',
  },
  tool_forge: {
    kind: 'tool_forge',
    emoji: '🔨',
    labelVi: 'Rèn Nông Cụ 6 Bậc',
    baseXp: 44,
    rangeNoteVi: '+22–132 XP / bậc (Đồng → Bạc → Vàng → Mithril → Thần Khí)',
  },
  shipping_bin: {
    kind: 'shipping_bin',
    emoji: '📦',
    labelVi: 'Chốt sổ Thùng Xuất Hàng',
    baseXp: 16,
    rangeNoteVi: '+4–36 XP / lần chốt từ 15 Sickle (trần con 260 XP/ngày)',
  },
  goddess_and_seed_maker: {
    kind: 'goddess_and_seed_maker',
    emoji: '🪷',
    labelVi: 'Dâng Hồ Tiên & Máy Ép Hạt',
    baseXp: 12,
    rangeNoteVi: '+6–35 XP (ép hạt Gen Tinh Tuyển & dâng lễ Hồ Sen, trần con 180 XP/ngày)',
  },
  harvest_contest: {
    kind: 'harvest_contest',
    emoji: '🏅',
    labelVi: 'Hội Thi Mùa Vụ & Sự Kiện Tim',
    baseXp: 45,
    rangeNoteVi: '+28–90 XP (dự Hội Thi mỗi mùa & mở mốc 3/6/10 Tim dân làng)',
  },
};

const VALID_FARM_ACTION_KINDS = new Set<string>(Object.keys(FARM_SCORE_ACTION_TABLE));

export interface FarmMilestoneBandDef {
  maxMilestone: number | null;
  xpRequired: number;
  cupPointsPerMilestone: number;
  labelVi: string;
}

/**
 * Ngưỡng Điểm Mùa Vụ cho mỗi Mốc Vụ Mùa — khớp 1:1 với 4 khung độ khó Cách A (20/25/30/35 đ/mốc)
 * của 6 mini-game trong `src/hpvn/houseCup.ts`.
 */
export const FARM_MILESTONE_BANDS: readonly FarmMilestoneBandDef[] = [
  { maxMilestone: 15, xpRequired: 80, cupPointsPerMilestone: 20, labelVi: 'Mốc 1–15' },
  { maxMilestone: 40, xpRequired: 110, cupPointsPerMilestone: 25, labelVi: 'Mốc 16–40' },
  { maxMilestone: 80, xpRequired: 145, cupPointsPerMilestone: 30, labelVi: 'Mốc 41–80' },
  { maxMilestone: null, xpRequired: 185, cupPointsPerMilestone: 35, labelVi: 'Mốc 81+' },
];

/** Trả về số Điểm Mùa Vụ cần tích để vượt qua chính xác `milestoneNumber` (1-based). */
export function getFarmMilestoneXpRequired(milestoneNumber: number): number {
  const m = Math.max(1, Math.floor(Number(milestoneNumber) || 1));
  for (const band of FARM_MILESTONE_BANDS) {
    if (band.maxMilestone === null || m <= band.maxMilestone) {
      return band.xpRequired;
    }
  }
  return 185;
}

/** Thu hoạch ruộng thường không cộng điểm đua hạng (Hướng 1 — chống spam lúa 45s; Trái Quý dùng `grow_garden_trophy`). */
export function computeCropHarvestFarmXp(_growSec: number, _isFlowerCrop = false): number {
  return 0;
}

/** Tính điểm thưởng XP Nông Trại cho Trụ cột 1 — Nhiệm Vụ Derby tuần (0.75× điểm Derby, 90..260 XP, không chịu trần ngày). */
export function computeDerbyTaskFarmXp(derbyPointsEarned: number): number {
  const pts = Math.max(0, Math.floor(Number(derbyPointsEarned) || 0));
  if (pts <= 0) return 0;
  return Math.max(90, Math.min(FARM_SCORE_MAX_SINGLE_ACTION_XP, Math.round(pts * 0.75)));
}

/** Tính điểm thưởng XP Nông Trại khi Xuất Bến Tàu Tốc Hành (thưởng Xuất Bến Sớm chuẩn Hay Day Boat Score). */
export function computeCargoDepartFarmXp(isEarlyBird: boolean): number {
  return FARM_CARGO_DEPART_BASE_XP + (isEarlyBird ? FARM_CARGO_DEPART_EARLY_BIRD_BONUS_XP : 0);
}

/** Tính điểm thưởng XP Nông Trại khi giao Đơn Hàng Cú (đơn Đại Tiệc + thưởng chuỗi 3 đơn liên tiếp). */
export function computeOwlOrderFarmXp(isFeastMarquee: boolean, hitDeliveryStreak = false): number {
  const base = isFeastMarquee ? FARM_OWL_ORDER_FEAST_XP : FARM_OWL_ORDER_BASE_XP;
  return base + (hitDeliveryStreak ? FARM_OWL_ORDER_STREAK_BONUS_XP : 0);
}

/**
 * Chỉ cộng thưởng `grow_garden_trophy` cho Trái Quý thực thụ (Ngoại Cỡ / Kỳ Quan, Biến Thể Bạc/Vàng/Cầu Vồng,
 * hoặc có đột biến thời tiết hiếm ngoài `wet` từ tưới nước thông thường) để chống farm XP từ tưới lúa thường.
 */
export function isQualifyingGrowGardenTrophyForFarmScore(opts: {
  sizeRank: 'normal' | 'large' | 'giant' | 'titanic';
  variant: 'normal' | 'silver' | 'golden' | 'rainbow';
  mutations: readonly string[];
}): boolean {
  if (opts.variant !== 'normal') return true;
  if (opts.sizeRank === 'giant' || opts.sizeRank === 'titanic') return true;
  const rareMuts = opts.mutations.filter((m) => m !== 'wet');
  return rareMuts.length > 0 || opts.mutations.length >= 2;
}

/** Tính điểm thưởng XP Nông Trại cho Nông Sản Quý Grow a Garden (Ngoại Cỡ / Biến Thể / Đột Biến thời tiết). */
export function computeGrowGardenTrophyFarmXp(opts: {
  sizeRank: 'normal' | 'large' | 'giant' | 'titanic';
  variant: 'normal' | 'silver' | 'golden' | 'rainbow';
  mutationCount: number;
}): number {
  const sizeBonus =
    opts.sizeRank === 'titanic'
      ? 20
      : opts.sizeRank === 'giant'
        ? 10
        : opts.sizeRank === 'large'
          ? 4
          : 0;
  const variantBonus =
    opts.variant === 'rainbow'
      ? 18
      : opts.variant === 'golden'
        ? 10
        : opts.variant === 'silver'
          ? 4
          : 0;
  const mutBonus = Math.max(0, Math.floor(opts.mutationCount || 0)) * 4;
  return Math.max(10, Math.min(45, 8 + sizeBonus + variantBonus + mutBonus));
}

/** Tính điểm thưởng XP Nông Trại khi câu trúng cá tại Sông Ottery, Hồ Sen Ngọc hoặc Vịnh Biển Cornish. */
export function computeFishingCatchFarmXp(opts: {
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  biome: 'river_pond' | 'lotus_lake' | 'cornish_sea';
  perfect: boolean;
  isNewSpecies: boolean;
}): number {
  const rarityBase =
    opts.rarity === 'legendary'
      ? 36
      : opts.rarity === 'epic'
        ? 26
        : opts.rarity === 'rare'
          ? 18
          : opts.rarity === 'uncommon'
            ? 12
            : 8;
  const biomeBonus = opts.biome === 'cornish_sea' ? 6 : opts.biome === 'lotus_lake' ? 3 : 0;
  const perfectBonus = opts.perfect ? 4 : 0;
  const discoveryBonus = opts.isNewSpecies ? 8 : 0;
  return Math.max(8, Math.min(50, rarityBase + biomeBonus + perfectBonus + discoveryBonus));
}

/** Tính điểm thưởng XP Nông Trại khi đập đá khai khoáng tại Mỏ Mùa Xuân / Mỏ Hồ Băng. */
export function computeMineOreFarmXp(
  oreId: 'copper_ore' | 'silver_ore' | 'gold_ore' | 'mithril_ore' | 'sea_crystal',
  advancedFloor = false
): number {
  const base =
    oreId === 'sea_crystal'
      ? 24
      : oreId === 'mithril_ore'
        ? 18
        : oreId === 'gold_ore'
          ? 12
          : oreId === 'silver_ore'
            ? 8
            : 5;
  return Math.min(28, base + (advancedFloor ? 4 : 0));
}

/** Tính điểm thưởng XP Nông Trại khi chốt sổ Thùng Xuất Hàng Harvest Moon (bỏ qua lô vụn < 15 Sickle). */
export function computeShippingBinFarmXp(totalSickle: number, totalItems: number): number {
  const sickle = Math.max(0, Math.floor(Number(totalSickle) || 0));
  const items = Math.max(0, Math.floor(Number(totalItems) || 0));
  if (sickle < 15 || items <= 0) return 0;
  return Math.max(4, Math.min(36, Math.floor(sickle / 25) + Math.floor(items / 2)));
}

function clampInt(raw: unknown, min: number, max: number, fallback: number): number {
  const n = Number(raw);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.floor(n)));
}

function resolveFarmScoreWeekKey(nowMs: number): string {
  const cycleNow = getHouseCupWeeklyCycle(nowMs).weekKey;
  const cycleWall = getHouseCupWeeklyCycle(Date.now()).weekKey;
  if (cycleNow !== cycleWall) {
    return cycleNow;
  }
  return getActiveHouseCupWeekKey(nowMs);
}

function getPreviousVietnamDayKey(nowMs: number): string {
  return getVietnamCalendarKey(nowMs - 86_400_000);
}

export function createInitialFarmScoreState(nowMs = Date.now()): FarmScoreState {
  return {
    clearedMilestones: 0,
    milestoneXp: 0,
    totalSeasonXp: 0,
    totalActions: 0,
    weeklyWeekKey: resolveFarmScoreWeekKey(nowMs),
    weeklyMilestonesCleared: 0,
    weeklyWeightedScore: 0,
    weeklySeasonXp: 0,
    weeklyActions: 0,
    weeklyDerbyXp: 0,
    weeklyCommerceXp: 0,
    dailyCommerceDayKey: getVietnamCalendarKey(nowMs),
    dailyCommerceXp: 0,
    earlyBoatDepartures: 0,
    totalNeighborHelps: 0,
    streakDays: 0,
    updatedAt: 0,
    recentLog: [],
  };
}

export function sanitizeFarmScoreState(
  raw: unknown,
  nowMs = Date.now()
): FarmScoreState | undefined {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return undefined;
  }
  const src = raw as Record<string, unknown>;
  const activeWeekKey = resolveFarmScoreWeekKey(nowMs);
  const savedWeekKey =
    typeof src.weeklyWeekKey === 'string' && src.weeklyWeekKey.trim().length > 0
      ? src.weeklyWeekKey.trim().slice(0, 32)
      : activeWeekKey;
  const clearedMilestones = clampInt(src.clearedMilestones, 0, MAX_FARM_MILESTONE, 0);
  const nextMilestoneReq = getFarmMilestoneXpRequired(clearedMilestones + 1);
  const milestoneXp = clampInt(src.milestoneXp, 0, Math.max(0, nextMilestoneReq - 1), 0);
  const totalSeasonXp = Math.max(
    milestoneXp,
    clampInt(src.totalSeasonXp, 0, 999_999_999, milestoneXp)
  );
  const totalActions = clampInt(src.totalActions, 0, 99_999_999, 0);

  const sameWeek = savedWeekKey === activeWeekKey;
  const weeklyMilestonesCleared = sameWeek
    ? clampInt(src.weeklyMilestonesCleared, 0, MAX_FARM_MILESTONE, 0)
    : 0;
  const weeklyWeightedScore = sameWeek
    ? clampInt(src.weeklyWeightedScore, 0, MAX_FARM_MILESTONE * 35, 0)
    : 0;
  const weeklySeasonXp = sameWeek
    ? clampInt(src.weeklySeasonXp, 0, 99_999_999, 0)
    : 0;
  const weeklyActions = sameWeek
    ? clampInt(src.weeklyActions, 0, 9_999_999, 0)
    : 0;

  const lastActiveDayKey =
    typeof src.lastActiveDayKey === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(src.lastActiveDayKey)
      ? src.lastActiveDayKey
      : undefined;
  const todayKey = getVietnamCalendarKey(nowMs);
  const savedDailyDayKey =
    typeof src.dailyCommerceDayKey === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(src.dailyCommerceDayKey)
      ? src.dailyCommerceDayKey
      : undefined;
  const dayAdvanced = isCalendarDayAdvanced(savedDailyDayKey, todayKey);
  const effectiveDailyDayKey = dayAdvanced ? todayKey : (savedDailyDayKey ?? todayKey);
  const dailyCommerceXp = dayAdvanced
    ? 0
    : clampInt(src.dailyCommerceXp, 0, FARM_DAILY_COMMERCE_XP_CAP, 0);
  const dailyKindXp = dayAdvanced ? undefined : sanitizeDailyKindXp(src.dailyKindXp);
  const weeklyDerbyXp = sameWeek ? clampInt(src.weeklyDerbyXp, 0, 99_999_999, 0) : 0;
  const weeklyCommerceXp = sameWeek ? clampInt(src.weeklyCommerceXp, 0, 99_999_999, 0) : 0;
  const earlyBoatDepartures = clampInt(src.earlyBoatDepartures, 0, 9_999_999, 0);
  const totalNeighborHelps = clampInt(src.totalNeighborHelps, 0, 9_999_999, 0);
  const streakDays = clampInt(src.streakDays, 0, 9999, 0);
  const updatedAt = clampInt(src.updatedAt, 0, 9_999_999_999_999, 0);

  const recentLog: FarmScoreRecentEntry[] = Array.isArray(src.recentLog)
    ? src.recentLog
        .filter((x): x is Record<string, unknown> => Boolean(x && typeof x === 'object'))
        .map((x) => {
          const kind =
            typeof x.kind === 'string' && VALID_FARM_ACTION_KINDS.has(x.kind)
              ? (x.kind as FarmScoreActionKind)
              : 'harvest_crop';
          return {
            kind,
            points: clampInt(x.points, 1, FARM_SCORE_MAX_SINGLE_ACTION_XP, 5),
            labelVi:
              typeof x.labelVi === 'string' && x.labelVi.trim()
                ? x.labelVi.trim().slice(0, 64)
                : FARM_SCORE_ACTION_TABLE[kind].labelVi,
            at: clampInt(x.at, 0, 9_999_999_999_999, 0),
          };
        })
        .slice(0, FARM_SCORE_RECENT_LOG_LIMIT)
    : [];

  return {
    clearedMilestones,
    milestoneXp,
    totalSeasonXp,
    totalActions,
    weeklyWeekKey: activeWeekKey,
    weeklyMilestonesCleared,
    weeklyWeightedScore,
    weeklySeasonXp,
    weeklyActions,
    weeklyDerbyXp,
    weeklyCommerceXp,
    dailyCommerceDayKey: effectiveDailyDayKey,
    dailyCommerceXp,
    ...(dailyKindXp ? { dailyKindXp } : {}),
    earlyBoatDepartures,
    totalNeighborHelps,
    streakDays,
    ...(lastActiveDayKey ? { lastActiveDayKey } : {}),
    updatedAt,
    recentLog,
  };
}

export function ensureFarmScoreState(state: GameState, nowMs = Date.now()): FarmScoreState {
  const activeWeekKey = resolveFarmScoreWeekKey(nowMs);
  const todayKey = getVietnamCalendarKey(nowMs);
  if (!state.farmScore || typeof state.farmScore !== 'object') {
    state.farmScore = createInitialFarmScoreState(nowMs);
    return state.farmScore;
  }
  const fs = state.farmScore;
  fs.clearedMilestones = clampInt(fs.clearedMilestones, 0, MAX_FARM_MILESTONE, 0);
  const req = getFarmMilestoneXpRequired(fs.clearedMilestones + 1);
  fs.milestoneXp = clampInt(fs.milestoneXp, 0, Math.max(0, req - 1), 0);
  fs.totalSeasonXp = Math.max(fs.milestoneXp, clampInt(fs.totalSeasonXp, 0, 999_999_999, 0));
  fs.totalActions = clampInt(fs.totalActions, 0, 99_999_999, 0);
  fs.earlyBoatDepartures = clampInt(fs.earlyBoatDepartures, 0, 9_999_999, 0);
  fs.totalNeighborHelps = clampInt(fs.totalNeighborHelps, 0, 9_999_999, 0);

  if (isCalendarDayAdvanced(fs.dailyCommerceDayKey, todayKey)) {
    fs.dailyCommerceDayKey = todayKey;
    fs.dailyCommerceXp = 0;
    fs.dailyKindXp = undefined;
  } else {
    fs.dailyCommerceXp = clampInt(fs.dailyCommerceXp, 0, FARM_DAILY_COMMERCE_XP_CAP, 0);
    fs.dailyKindXp = sanitizeDailyKindXp(fs.dailyKindXp);
  }

  if (fs.weeklyWeekKey !== activeWeekKey) {
    fs.weeklyWeekKey = activeWeekKey;
    fs.weeklyMilestonesCleared = 0;
    fs.weeklyWeightedScore = 0;
    fs.weeklySeasonXp = 0;
    fs.weeklyActions = 0;
    fs.weeklyDerbyXp = 0;
    fs.weeklyCommerceXp = 0;
  } else {
    fs.weeklyMilestonesCleared = clampInt(fs.weeklyMilestonesCleared, 0, MAX_FARM_MILESTONE, 0);
    fs.weeklyWeightedScore = clampInt(fs.weeklyWeightedScore, 0, MAX_FARM_MILESTONE * 35, 0);
    fs.weeklySeasonXp = clampInt(fs.weeklySeasonXp, 0, 99_999_999, 0);
    fs.weeklyActions = clampInt(fs.weeklyActions, 0, 9_999_999, 0);
    fs.weeklyDerbyXp = clampInt(fs.weeklyDerbyXp, 0, 99_999_999, 0);
    fs.weeklyCommerceXp = clampInt(fs.weeklyCommerceXp, 0, 99_999_999, 0);
  }
  return fs;
}

export interface FarmScoreSummary {
  weekKey: string;
  clearedMilestones: number;
  currentMilestone: number;
  milestoneXp: number;
  milestoneXpRequired: number;
  milestoneProgressPct: number;
  nextMilestoneCupPoints: number;
  weeklyMilestonesCleared: number;
  weeklyWeightedScore: number;
  weeklySeasonXp: number;
  weeklyActions: number;
  weeklyDerbyXp: number;
  weeklyCommerceXp: number;
  dailyCommerceXp: number;
  dailyCommerceCap: number;
  dailyCommercePct: number;
  earlyBoatDepartures: number;
  totalNeighborHelps: number;
  minMilestonesForHouseCup: number;
  qualifiedForHouseCup: boolean;
  totalSeasonXp: number;
  totalActions: number;
  streakDays: number;
  recentLog: FarmScoreRecentEntry[];
}

export function getFarmScoreSummary(state: GameState, nowMs = Date.now()): FarmScoreSummary {
  const fs = ensureFarmScoreState(state, nowMs);
  const currentMilestone = Math.min(MAX_FARM_MILESTONE, fs.clearedMilestones + 1);
  const req = getFarmMilestoneXpRequired(currentMilestone);
  const minMilestones = houseCupMinStagesForPoints();
  const stageBands = houseCupStageScoreBands();
  const dailyCommerceXp = fs.dailyCommerceXp ?? 0;
  return {
    weekKey: fs.weeklyWeekKey,
    clearedMilestones: fs.clearedMilestones,
    currentMilestone,
    milestoneXp: fs.milestoneXp,
    milestoneXpRequired: req,
    milestoneProgressPct: Math.min(100, Math.round((fs.milestoneXp / Math.max(1, req)) * 100)),
    nextMilestoneCupPoints: computeStageDifficultyPoints(currentMilestone, stageBands),
    weeklyMilestonesCleared: fs.weeklyMilestonesCleared,
    weeklyWeightedScore: fs.weeklyWeightedScore,
    weeklySeasonXp: fs.weeklySeasonXp,
    weeklyActions: fs.weeklyActions,
    weeklyDerbyXp: fs.weeklyDerbyXp ?? 0,
    weeklyCommerceXp: fs.weeklyCommerceXp ?? 0,
    dailyCommerceXp,
    dailyCommerceCap: FARM_DAILY_COMMERCE_XP_CAP,
    dailyCommercePct: Math.min(100, Math.round((dailyCommerceXp / FARM_DAILY_COMMERCE_XP_CAP) * 100)),
    earlyBoatDepartures: fs.earlyBoatDepartures ?? 0,
    totalNeighborHelps: fs.totalNeighborHelps ?? 0,
    minMilestonesForHouseCup: minMilestones,
    qualifiedForHouseCup: fs.weeklyMilestonesCleared >= minMilestones,
    totalSeasonXp: fs.totalSeasonXp,
    totalActions: fs.totalActions,
    streakDays: fs.streakDays,
    recentLog: Array.isArray(fs.recentLog) ? fs.recentLog.slice(0, FARM_SCORE_RECENT_LOG_LIMIT) : [],
  };
}

export interface FarmScoreActionOutcome {
  recorded: boolean;
  kind: FarmScoreActionKind;
  xpAdded: number;
  milestonesClearedDelta: number;
  newClearedMilestones: number;
  weeklyWeightedScoreDelta: number;
  rewardSickle: number;
  rewardSand: number;
  rewardStars: number;
  leaderboardRankUp?: LeaderboardRankChange;
}

/**
 * Ghi nhận 1 hành động chơi Nông Trại vào hệ thống Điểm Mùa Vụ & Mốc Vụ Mùa (Môn #7).
 * - Khi Điểm Mùa Vụ chạm ngưỡng Mốc hiện tại -> tự động vượt Mốc, cộng Điểm Tuần Cách A (20/25/30/35 đ/mốc),
 *   cập nhật BXH Tuần `farm` & `minigamePlays.farm`, thưởng nhỏ và đồng bộ lưu lên máy chủ HPVN.
 * - Tự động bỏ qua khi đang ở chế độ Sandbox, xem trước Hiệu Trưởng, hoặc thăm vườn bạn (trừ `neighbor_help`).
 */
export function recordFarmScoreAction(
  sim: ParkSimulation,
  kind: FarmScoreActionKind,
  opts?: {
    pointsOverride?: number;
    labelOverrideVi?: string;
    nowMs?: number;
    silentToast?: boolean;
    isEarlyBird?: boolean;
  }
): FarmScoreActionOutcome {
  const allowWhileVisiting = kind === 'neighbor_help';
  const targetState =
    allowWhileVisiting && sim.homeStateWhileVisiting ? sim.homeStateWhileVisiting : sim.state;

  if (
    sim.isHeadmasterPreview ||
    targetState.sandboxMode ||
    targetState.sandboxTainted ||
    sim.state.sandboxMode ||
    sim.state.sandboxTainted ||
    (sim.isVisitingNeighbor && !allowWhileVisiting)
  ) {
    return {
      recorded: false,
      kind,
      xpAdded: 0,
      milestonesClearedDelta: 0,
      newClearedMilestones: targetState.farmScore?.clearedMilestones ?? 0,
      weeklyWeightedScoreDelta: 0,
      rewardSickle: 0,
      rewardSand: 0,
      rewardStars: 0,
    };
  }

  const nowMs = opts?.nowMs ?? Date.now();
  const pillar = getFarmScorePillar(kind);
  // Hướng 1: thao tác canh tác thô (thu/tưới lúa thường, cho thú ăn) luôn 0 XP đua hạng để chống spam lúa 45s.
  if (pillar === 'non_competitive') {
    return {
      recorded: false,
      kind,
      xpAdded: 0,
      milestonesClearedDelta: 0,
      newClearedMilestones: targetState.farmScore?.clearedMilestones ?? 0,
      weeklyWeightedScoreDelta: 0,
      rewardSickle: 0,
      rewardSand: 0,
      rewardStars: 0,
    };
  }

  const fs = ensureFarmScoreState(targetState, nowMs);
  // Ghi nhận Danh Vọng vĩnh viễn kể cả khi Quỹ Thương Vụ ngày đã chạm trần
  if (kind === 'neighbor_help') {
    fs.totalNeighborHelps = (fs.totalNeighborHelps ?? 0) + 1;
  } else if (kind === 'cargo_depart' && opts?.isEarlyBird) {
    fs.earlyBoatDepartures = (fs.earlyBoatDepartures ?? 0) + 1;
  }

  const meta = FARM_SCORE_ACTION_TABLE[kind];
  const rawXp = opts?.pointsOverride !== undefined ? opts.pointsOverride : meta.baseXp;
  let xpAdded = clampInt(rawXp, 0, FARM_SCORE_MAX_SINGLE_ACTION_XP, meta.baseXp);
  const todayKey = getVietnamCalendarKey(nowMs);

  // Trụ cột 2 (Thương Vụ & Hoạt Động Giá Trị): kẹp trần con theo loại + trần tổng ngày 400 XP/ngày (lưu bền qua F5).
  // Trụ cột 1 (Derby Tuần): đã bị chặn cứng 7+1 suất/tuần nên KHÔNG bị trần ngày!
  if (pillar === 'commerce' && xpAdded > 0) {
    const dailySubCap = DAILY_FARM_XP_CAP_BY_KIND[kind];
    let usedSubToday = 0;
    if (dailySubCap) {
      usedSubToday = clampInt(fs.dailyKindXp?.[kind], 0, dailySubCap, 0);
      xpAdded = Math.min(xpAdded, Math.max(0, dailySubCap - usedSubToday));
    }

    const usedCommerceToday = fs.dailyCommerceXp ?? 0;
    const remainingCommerce = Math.max(0, FARM_DAILY_COMMERCE_XP_CAP - usedCommerceToday);
    xpAdded = Math.min(xpAdded, remainingCommerce);

    if (xpAdded > 0) {
      if (!fs.dailyCommerceDayKey || todayKey > fs.dailyCommerceDayKey) {
        fs.dailyCommerceDayKey = todayKey;
      }
      fs.dailyCommerceXp = usedCommerceToday + xpAdded;
      if (dailySubCap) {
        if (!fs.dailyKindXp) fs.dailyKindXp = {};
        fs.dailyKindXp[kind] = usedSubToday + xpAdded;
      }
    }
  }

  if (xpAdded <= 0) {
    if (sim.homeStateWhileVisiting && targetState === sim.homeStateWhileVisiting) {
      sim.state.farmScore = targetState.farmScore;
    }
    return {
      recorded: false,
      kind,
      xpAdded: 0,
      milestonesClearedDelta: 0,
      newClearedMilestones: fs.clearedMilestones,
      weeklyWeightedScoreDelta: 0,
      rewardSickle: 0,
      rewardSand: 0,
      rewardStars: 0,
    };
  }

  const prevCleared = fs.clearedMilestones;

  // Cập nhật chuỗi ngày chơi nông trại theo giờ Việt Nam (chỉ tiến tới — chống quay lùi đồng hồ)
  if (isCalendarDayAdvanced(fs.lastActiveDayKey, todayKey)) {
    const yesterdayKey = getPreviousVietnamDayKey(nowMs);
    fs.streakDays = fs.lastActiveDayKey === yesterdayKey ? fs.streakDays + 1 : 1;
    fs.lastActiveDayKey = todayKey;
  } else if (fs.streakDays <= 0) {
    fs.streakDays = 1;
  }

  const isBreakPhase = getHouseCupWeeklyCycle(nowMs).phase === 'break';

  fs.milestoneXp += xpAdded;
  fs.totalSeasonXp += xpAdded;
  fs.totalActions += 1;
  if (!isBreakPhase) {
    fs.weeklySeasonXp += xpAdded;
    fs.weeklyActions += 1;
    if (pillar === 'derby') {
      fs.weeklyDerbyXp = (fs.weeklyDerbyXp ?? 0) + xpAdded;
    } else {
      fs.weeklyCommerceXp = (fs.weeklyCommerceXp ?? 0) + xpAdded;
    }
  }
  fs.updatedAt = nowMs;

  const logEntry: FarmScoreRecentEntry = {
    kind,
    points: xpAdded,
    labelVi: (opts?.labelOverrideVi || meta.labelVi).slice(0, 64),
    at: nowMs,
  };
  fs.recentLog = [logEntry, ...(fs.recentLog ?? [])].slice(0, FARM_SCORE_RECENT_LOG_LIMIT);

  // Kiểm tra vượt 1 hoặc nhiều Mốc Vụ Mùa (có kẹp chống nhảy bất thường)
  let milestonesClearedDelta = 0;
  while (milestonesClearedDelta < FARM_SCORE_MAX_MILESTONE_JUMP_PER_ACTION) {
    const targetMilestone = Math.min(MAX_FARM_MILESTONE, fs.clearedMilestones + 1);
    const req = getFarmMilestoneXpRequired(targetMilestone);
    if (fs.milestoneXp < req) break;
    fs.milestoneXp -= req;
    milestonesClearedDelta += 1;
    if (fs.clearedMilestones < MAX_FARM_MILESTONE) {
      fs.clearedMilestones += 1;
    }
  }

  let weeklyWeightedScoreDelta = 0;
  let rewardSickle = 0;
  let rewardSand = 0;
  let rewardStars = 0;
  let leaderboardRankUp: LeaderboardRankChange | undefined;

  if (milestonesClearedDelta > 0) {
    const stageBands = houseCupStageScoreBands();
    if (!isBreakPhase) {
      if (fs.clearedMilestones > prevCleared) {
        const progress = computeWeeklyStageProgressScore(
          prevCleared,
          fs.clearedMilestones,
          10,
          stageBands
        );
        weeklyWeightedScoreDelta = progress.weightedScore;
        fs.weeklyMilestonesCleared += progress.deltaStages;
        fs.weeklyWeightedScore += progress.weightedScore;
      } else {
        // Đã chạm đỉnh 7777: vẫn ghi mốc tuần theo khung cao nhất giống 6 mini-game
        const topPts = computeStageDifficultyPoints(MAX_FARM_MILESTONE, stageBands);
        weeklyWeightedScoreDelta = topPts * milestonesClearedDelta;
        fs.weeklyMilestonesCleared += milestonesClearedDelta;
        fs.weeklyWeightedScore += weeklyWeightedScoreDelta;
      }
    }

    // Ghi nhận lượt chơi Nông Trại cho điều kiện >= 5 mốc quỹ 200k Liên Minh #1
    const plays = (targetState.minigamePlays ??= {});
    const prevPlays =
      typeof plays.farm === 'number' && Number.isFinite(plays.farm)
        ? Math.max(prevCleared, Math.floor(plays.farm))
        : prevCleared;
    plays.farm = prevPlays + milestonesClearedDelta;

    // Thưởng khích lệ mỗi khi vượt Mốc Vụ Mùa (+25 Sickle, +1 🌟 Sao Phép Thuật, +1 ⏳ mỗi 5 mốc)
    rewardSickle = 25 * milestonesClearedDelta;
    rewardStars = milestonesClearedDelta;
    targetState.galleons += rewardSickle;
    targetState.finance.harvestRevenue += rewardSickle;
    if (targetState.match3) {
      targetState.match3.stars =
        Math.max(0, Math.floor(targetState.match3.stars ?? 0)) + rewardStars;
    }
    for (let m = prevCleared + 1; m <= prevCleared + milestonesClearedDelta; m++) {
      if (m % 5 === 0) {
        rewardSand += 1;
      }
    }
    if (rewardSand > 0) {
      targetState.timeSand += rewardSand;
    }

    // Đồng bộ BXH Tuần & Cúp Nhà y hệt 6 mini-game (bỏ qua trong khung nghỉ 16:00–17:00 Thứ Sáu)
    if (!isBreakPhase) {
      leaderboardRankUp = recordMinigameSessionResult(targetState, 'farm', {
        previousClearedStage: prevCleared,
        clearedStage: fs.clearedMilestones,
        sessionScore: fs.weeklySeasonXp,
        efficiency: fs.weeklySeasonXp,
        streak: fs.streakDays,
        nowMs,
      });
    }

    // [P1-A4] Khi đang thăm vườn bạn (`homeStateWhileVisiting` khác `sim.state`), đồng bộ ngược các trường đã cộng
    // lên `sim.state` TRƯỚC `sim.saveToStorage()` để `lifecycleSyncPlayerPrimitivesToHomeState` không ghi đè mất thưởng!
    if (sim.homeStateWhileVisiting && targetState === sim.homeStateWhileVisiting) {
      sim.state.galleons = targetState.galleons;
      sim.state.timeSand = targetState.timeSand;
      if (targetState.match3 && sim.state.match3) {
        sim.state.match3.stars = targetState.match3.stars;
      }
      sim.state.finance = { ...targetState.finance };
      sim.state.minigamePlays = targetState.minigamePlays;
      sim.state.minigameLeaderboard = targetState.minigameLeaderboard;
      sim.state.farmScore = targetState.farmScore;
    }

    // Lưu trước rồi đẩy cloud ngay (giống 6 mini-game trong simulationTrials.ts)
    if (!sim.batchOperationActive) {
      sim.saveToStorage();
      void submitPlayerCloudLeaderboardEntry(targetState, 'farm');
    }

    if (!opts?.silentToast && !sim.batchOperationActive) {
      const minCup = houseCupMinStagesForPoints();
      const cupStatus =
        fs.weeklyMilestonesCleared >= minCup
          ? `Đủ mốc Cúp Nhà (${fs.weeklyMilestonesCleared} mốc tuần)`
          : `Mốc tuần ${fs.weeklyMilestonesCleared}/${minCup} Cúp Nhà`;
      const rankTag =
        leaderboardRankUp && leaderboardRankUp.rankUpBy > 0
          ? ` • 🏆 Hạng #${leaderboardRankUp.newRank}`
          : '';
      const starTag = rewardStars > 0 ? ` · +${rewardStars} 🌟` : '';
      const sandTag = rewardSand > 0 ? ` · +${rewardSand} ⏳` : '';
      if (rewardStars > 0) {
        sim.onRewardFly?.('stars', rewardStars);
      }
      sim.audio.playLevelUp?.();
      sim.onToast?.(
        `🌾 Vượt Mốc Nông Trại #${fs.clearedMilestones}! +${weeklyWeightedScoreDelta} đ tuần · +${rewardSickle} Sickle${starTag}${sandTag} (${cupStatus}${rankTag})`,
        '🌾'
      );
    }
  } else if (sim.homeStateWhileVisiting && targetState === sim.homeStateWhileVisiting) {
    // Luôn đồng bộ `farmScore` sang `sim.state` kể cả khi chưa vượt mốc để save khi đang thăm vườn không bị mất XP.
    sim.state.farmScore = targetState.farmScore;
  }

  return {
    recorded: true,
    kind,
    xpAdded,
    milestonesClearedDelta,
    newClearedMilestones: fs.clearedMilestones,
    weeklyWeightedScoreDelta,
    rewardSickle,
    rewardSand,
    rewardStars,
    leaderboardRankUp,
  };
}
