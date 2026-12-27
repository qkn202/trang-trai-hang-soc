import { CatalogItem, Match3BoosterId, Match3ProgressionState, ZoneDef, ZoneId } from '../types/game';
import {
  getMinigameToolSickleCost,
  MINIGAME_TOOL_BASE_SICKLE_COST,
} from './minigameToolPricing';
import {
  FARM_MILESTONE_CAP,
  isMilestoneStage,
  MILESTONE_STAGES,
  STAGE_COUNT,
  stageStars,
} from './stageCurve';

/** Trần màn của mọi minigame. Độ khó, chặng và sao nằm ở `stageCurve.ts`. */
export const MAX_MINIGAME_STAGE = STAGE_COUNT;
export const MAX_MATCH3_STAGE = STAGE_COUNT;
export const MAX_BONUS_ARCADE_STAGE = STAGE_COUNT;
/** Tám trò: Số Học, Sinh Vật, Khảm Ngọc, Vườn Thủ, Gỡ Ấn, Tìm Điểm, Kính Màu, Chiếm Thành. */
export const TOTAL_MINIGAME_STAGES = MAX_MINIGAME_STAGE * 8;
export const MAX_MATCH3_HEARTS = 5;

/** Trần bậc của một môn trên bảng xếp hạng; Nông Trại đếm Mốc Vụ Mùa nên có thang riêng. */
export function getMaxStageForDiscipline(kind: string): number {
  return kind === 'farm' ? FARM_MILESTONE_CAP : MAX_MINIGAME_STAGE;
}
export const HEART_REGEN_MS = 5 * 60 * 1000; // 5 minutes per heart
export const EXTRA_MOVES_COUNT = 5;
export const EXTRA_MOVES_GOLD_COST = MINIGAME_TOOL_BASE_SICKLE_COST;
export const REFILL_HEARTS_GOLD_COST = 750;

export interface MinigameDifficultyTier {
  tierIndex: number; // 1..7
  label: string;
  badgeEmoji: string;
}

export const MILESTONE_BOSS_STAGES: ReadonlyArray<number> = MILESTONE_STAGES;

/** Màn trùm của tháp 7.777 màn cũ: vương miện đã giành ở đó vẫn được giữ trong hồ sơ người chơi. */
export const LEGACY_CROWN_STAGES: ReadonlyArray<number> = [
  200, 300, 400, 500, 600, 700, 777, 1000, 1111, 1500, 2000, 2222, 2500, 3000, 3333, 4000, 4444, 5000, 5555, 6000, 6666,
  7000, 7500, 7777,
];

export function isMilestoneBossStage(rawStage: number): boolean {
  return isMilestoneStage(rawStage);
}

export interface MilestoneBossMeta {
  stage: number;
  bossTitleVi: string;
  bossGuardianVi: string;
  mechanicTagVi: string;
}

const MILESTONE_BOSS_TITLES: Record<number, { guardian: string; title: string }> = {
  10: { guardian: 'Vua Tinh Nghịch Vườn Bí', title: 'Đại Tiệc Sương Giá Đầu Mùa' },
  25: { guardian: 'Quản Gia Yêu Tinh Gringotts', title: 'Khoá Đồng Hồ Cát Vàng Ròng' },
  50: { guardian: 'Giáo Sư Severus Snape', title: 'Đại Khảo Thí Hầm Độc Dược' },
  75: { guardian: 'Giáo Sư Minerva McGonagall', title: 'Trận Đồ Thạch Quân Biến Hình' },
  100: { guardian: 'Phượng Hoàng Fawkes', title: 'Ngọn Lửa Tái Sinh Tháp Thiên Văn' },
  125: { guardian: 'Rồng Đuôi Gai Hungary', title: 'Lãnh Địa Lửa Đỏ Thung Lũng Rồng' },
  150: { guardian: 'Chúa Tể Hắc Ám', title: 'Đêm Cuối Trên Đỉnh Tháp' },
};

export function getMilestoneBossMeta(rawStage: number): MilestoneBossMeta | null {
  const s = Math.floor(rawStage);
  const found = MILESTONE_BOSS_TITLES[s];
  if (!found) return null;
  return {
    stage: s,
    bossTitleVi: found.title,
    bossGuardianVi: found.guardian,
    mechanicTagVi: s === MAX_MINIGAME_STAGE ? 'Màn cuối, thưởng gấp 1,6' : 'Rương mốc, thưởng gấp 1,35',
  };
}

export function getMinigameDifficultyTier(rawStage: number): MinigameDifficultyTier {
  const s = Math.max(1, Math.min(MAX_MINIGAME_STAGE, Math.floor(rawStage)));
  if (s <= 10) return { tierIndex: 1, label: 'Tân Sinh Nhập Môn', badgeEmoji: '🌱' };
  if (s <= 25) return { tierIndex: 2, label: 'Học Trò Hang Sóc', badgeEmoji: '🌿' };
  if (s <= 50) return { tierIndex: 3, label: 'Phù Thủy Thực Chiến', badgeEmoji: '⚡' };
  if (s <= 75) return { tierIndex: 4, label: 'Cao Thủ Thần Sáng', badgeEmoji: '🔥' };
  if (s <= 100) return { tierIndex: 5, label: 'Bậc Thầy Hội Phượng Hoàng', badgeEmoji: '🦅' };
  if (s <= 125) return { tierIndex: 6, label: 'Đại Pháp Sư Cổ Ngữ', badgeEmoji: '🔮' };
  return { tierIndex: 7, label: 'Huyền Thoại Đỉnh Tháp', badgeEmoji: '👑' };
}

export function getStageStarReward(rawStage: number): number {
  return stageStars(rawStage);
}

export function getExtraMovesGoldCost(_rawLevel: number, purchasesMade = 0): number {
  return getMinigameToolSickleCost(purchasesMade);
}

export type GemColor = 'ruby' | 'sapphire' | 'emerald' | 'topaz' | 'amethyst' | 'candy_pink';

export type SpecialKind = 'none' | 'rocket_h' | 'rocket_v' | 'bomb' | 'snitch';

export interface GemColorMeta {
  id: GemColor;
  name: string;
  emoji: string;
  fillPrimary: string;
  fillLight: string;
  stroke: string;
  glow: string;
}

export const GEM_COLORS: GemColor[] = [
  'ruby',
  'sapphire',
  'emerald',
  'topaz',
  'amethyst',
  'candy_pink',
];

export const GEM_META: Record<GemColor, GemColorMeta> = {
  ruby: {
    id: 'ruby',
    name: 'Dâu Tây Đỏ Mọng',
    emoji: '🍓',
    fillPrimary: '#dc2626',
    fillLight: '#fca5a5',
    stroke: '#7f1d1d',
    glow: 'rgba(239, 68, 68, 0.55)',
  },
  sapphire: {
    id: 'sapphire',
    name: 'Việt Quất Đồi Gió',
    emoji: '🫐',
    fillPrimary: '#2563eb',
    fillLight: '#93c5fd',
    stroke: '#1e3a8a',
    glow: 'rgba(59, 130, 246, 0.55)',
  },
  emerald: {
    id: 'emerald',
    name: 'Lê Xanh Vườn Sóc',
    emoji: '🍐',
    fillPrimary: '#16a34a',
    fillLight: '#86efac',
    stroke: '#14532d',
    glow: 'rgba(34, 197, 94, 0.55)',
  },
  topaz: {
    id: 'topaz',
    name: 'Bí Ngô Mùa Gặt',
    emoji: '🎃',
    fillPrimary: '#ea580c',
    fillLight: '#fdba74',
    stroke: '#7c2d12',
    glow: 'rgba(249, 115, 22, 0.6)',
  },
  amethyst: {
    id: 'amethyst',
    name: 'Mận Tím Hang Sóc',
    emoji: '🍑',
    fillPrimary: '#9333ea',
    fillLight: '#d8b4fe',
    stroke: '#581c87',
    glow: 'rgba(168, 85, 247, 0.55)',
  },
  candy_pink: {
    id: 'candy_pink',
    name: 'Hũ Mật Ong Vàng',
    emoji: '🍯',
    fillPrimary: '#d97706',
    fillLight: '#fde68a',
    stroke: '#78350f',
    glow: 'rgba(245, 158, 11, 0.55)',
  },
};

export interface Match3BoosterDef {
  id: Match3BoosterId;
  name: string;
  shortLabel: string;
  emoji: string;
  goldCost: number;
  requiresCellTarget: boolean;
  description: string;
}

export const MATCH3_BOOSTERS: Match3BoosterDef[] = [
  {
    id: 'reparo_hammer',
    name: 'Búa Kẹo Đũa Phép',
    shortLabel: 'Búa Kẹo',
    emoji: '🔨',
    goldCost: MINIGAME_TOOL_BASE_SICKLE_COST,
    requiresCellTarget: true,
    description:
      'Vung Búa Kẹo Đũa Phép đập vỡ ngay 1 viên kẹo, gỡ Bom, phá Khiên Linh Giá hoặc 1 lớp Vật Cản (không tốn lượt).',
  },
  {
    id: 'row_col_cannon',
    name: 'Đũa Phép Đổi Kẹo',
    shortLabel: 'Đổi Kẹo',
    emoji: '🪄',
    goldCost: MINIGAME_TOOL_BASE_SICKLE_COST,
    requiresCellTarget: true,
    description:
      'Vẫy Đũa Phép Đổi Kẹo hoán đổi tự do 2 viên Kẹo Bertie hoặc Ếch Sô-cô-la liền kề mà không tốn lượt đi.',
  },
  {
    id: 'alohomora_shuffle',
    name: 'Kẹo Xoáy Thời Gian',
    shortLabel: 'Xoáy Kẹo',
    emoji: '🍬',
    goldCost: MINIGAME_TOOL_BASE_SICKLE_COST,
    requiresCellTarget: false,
    description:
      'Xoay Đồng Hồ Đường Vàng xáo trộn mới toàn bộ kẹo trên bàn cờ để mở chuỗi Combo mới (không tốn lượt).',
  },
];

export function createInitialMatch3State(): Match3ProgressionState {
  return {
    stars: 3, // Warm Gardenscapes start so player can immediately build Hang Sóc (3 🌟)!
    totalStarsEarned: 3,
    currentLevel: 1,
    maxClearedLevel: 0,
    winStreak: 0,
    hearts: MAX_MATCH3_HEARTS,
    nextHeartAt: 0,
    boosters: {
      reparo_hammer: 2,
      row_col_cannon: 1,
      alohomora_shuffle: 2,
    },
    levelsWon: 0,
    activeSession: null,
  };
}

// ==================== BALANCED ESTATE STAR ECONOMY (7,150 🌟 TOTAL BUDGET) ====================

const ITEM_STAR_COST_BY_ID: Record<string, number> = {
  // Tổng 33 công trình = 6.400 🌟 (+ 255 🌟 mở 10 vùng đất + 495 🌟 nâng cấp 1★→5★ = 7.150 🌟,
  // khớp trọn vẹn nguồn cung 5 × 1.455 + 3 = 7.278 🌟 cơ bản không khóa cứng cốt truyện).
  burrow_house_canon: 1,
  molly_apple_bakery: 2,
  butterbeer_cart: 2,
  burrow_chicken_coop: 3,
  burrow_self_knitting_loom: 4,
  burrow_pumpkin_gnomes: 5,
  burrow_owl_post: 6,
  // Chapter 2
  arthur_ford_shed: 8,
  burrow_reed_pond_mill: 10,
  burrow_apple_orchard: 14,
  niffler_den: 18,
  burrow_cider_apiary: 22,
  burrow_puffskein_pasture: 28,
  burrow_honeydukes_canon: 35,
  hogsmeade_stone_bridge: 42,
  halloween_arch: 50,
  // Chapter 3
  burrow_windmill_canon: 60,
  burrow_broomsticks_canon: 75,
  burrow_greenhouse_canon: 95,
  floo_fireplace_gate: 115,
  hagrid_bowtruckle: 140,
  burrow_feast_marquee: 165,
  eeylops_owl_emporium: 195,
  // Chapter 4
  hagrid_pumpkin_hut: 230,
  whomping_willow: 270,
  owlery_elf_hut: 315,
  hogsmeade_harvest_fountain: 395,
  hippogriff_glade: 470,
  black_lake_boats: 505,
  // Chapter 5
  thestral_grove: 595,
  unicorn_glade: 705,
  phoenix_perch: 860,
  dragon_lair: 960,
  // Prestige Chapters 11-14 (Lv.150 -> Lv.7.777 Grand Wizarding Landmarks)
  hp_ollivanders_wand_shop: 150,
  hp_weasleys_wizard_wheezes: 220,
  hp_hogwarts_express_station: 300,
  hp_gringotts_vault_hall: 420,
  hp_potions_apothecary_tower: 560,
  hp_quidditch_pitch_pavilion: 720,
  hp_astronomy_observatory_tower: 920,
  hp_hogwarts_grand_castle: 1200,
  // 6 Công trình Ao Hồ – Biển Cornish & Harvest Moon (mua bằng Sickle thuần nông trại, 0 🌟 để giữ nguyên quỹ 6.400 🌟 gốc)
  hp_shipping_bin_stall: 0,
  hp_mineral_mine_entrance: 0,
  hp_lotus_koi_pavilion: 0,
  hp_seaside_harbor_pier: 0,
  hp_beach_tiki_smoothie_bar: 0,
  hp_cornish_lighthouse: 0,
};

const ZONE_STAR_COST_BY_ID: Record<ZoneId, number> = {
  ga_hogsmeade: 0,
  hem_xeo: 0,
  bia_rung_cam: 1,
  ho_den: 2,
  lang_tuyet: 4,
  vuon_thao_duoc: 8,
  ham_gringotts: 16,
  san_quidditch: 32,
  thung_lung_rong: 64,
  lau_dai_hogwarts: 128,
  ho_sen_ngoc: 48,
  vinh_bien_cornish: 96,
};

export function getItemPuzzleStarCost(item: CatalogItem): number {
  if (
    item.category === 'path' ||
    item.category === 'terrain' ||
    Boolean(item.isFarmlandPlot) ||
    Boolean(item.isAnimalPasturePlot) ||
    item.connectableGroup === 'flower_garden' ||
    Boolean(item.isCoasterTrackPiece) ||
    Boolean(item.isZooFence) ||
    Boolean(item.isCreatureFeeder) ||
    Boolean(item.elevationDelta)
  ) {
    return 0; // Paths, terrain, farmland plots & small helpers stay Gold-only for free layout!
  }
  if (
    item.category === 'decor' &&
    item.baseIncome <= 0 &&
    !item.isRuralFarmstead &&
    !item.isFlooPortal
  ) {
    return 0; // Small benches, pines, floating candles & lanterns stay Gold-only!
  }
  const explicitCost = ITEM_STAR_COST_BY_ID[item.id];
  if (typeof explicitCost === 'number') {
    return explicitCost;
  }
  if (item.unlockLevel <= 3) return 8;
  if (item.unlockLevel <= 12) return 64;
  if (item.unlockLevel <= 30) return 256;
  if (item.unlockLevel <= 60) return 512;
  return 1024;
}

export function getUpgradePuzzleStarCost(currentStars: number, _item?: CatalogItem): number {
  const exp = Math.max(0, Math.min(4, Math.floor(currentStars) - 1));
  return Math.pow(2, exp); // 1 -> 2 -> 4 -> 8 -> 16
}

export function getZonePuzzleStarCost(zone: ZoneDef): number {
  const explicit = ZONE_STAR_COST_BY_ID[zone.id];
  if (typeof explicit === 'number') {
    return explicit;
  }
  if (zone.unlockLevel <= 1) return 0;
  if (zone.unlockLevel <= 8) return 2;
  if (zone.unlockLevel <= 25) return 8;
  if (zone.unlockLevel <= 50) return 32;
  return 128;
}

export function getWinStreakGifts(winStreak: number): SpecialKind[] {
  if (winStreak <= 0) return [];
  if (winStreak === 1) return ['rocket_h'];
  if (winStreak === 2) return ['rocket_v', 'bomb'];
  return ['rocket_h', 'bomb', 'snitch'];
}
