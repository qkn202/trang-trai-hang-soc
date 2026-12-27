import { gameDayKey, gameNow } from './gameClock';
import { FARM_CROPS, getFarmItemMeta } from '../data/catalog';
import type { FarmCropId, GameState, RawIngredientId } from '../types/game';
import { computeFishingCatchFarmXp } from './farmScoreEngine';
import { grantPowerBerry } from './harvestMoonEngine';
import { getValleyWonderModifiers } from './valleyWondersAndWorldEvents';
import type { ParkSimulation } from './simulation';

export type FishingBaitId = 'wheat_bait' | 'herbal_bait' | 'starlight_bait';

export type FishingBiomeId = 'river_pond' | 'lotus_lake' | 'cornish_sea';

export interface FishingBiomeDef {
  id: FishingBiomeId;
  nameVi: string;
  subtitleVi: string;
  unlockLevel: number;
  requiredZoneId?: 'ho_sen_ngoc' | 'vinh_bien_cornish';
  iconSrc: string;
}

export const FISHING_BIOMES: Record<FishingBiomeId, FishingBiomeDef> = {
  river_pond: {
    id: 'river_pond',
    nameVi: 'Ao Làng & Sông Ottery',
    subtitleVi: 'Dòng sông lau sậy & ao ếch hiền hòa quanh Hang Sóc (8 loài nước ngọt)',
    unlockLevel: 1,
    iconSrc: '/game/trang-trai-hang-soc/sprites/prop_lotus_lily_cluster.webp',
  },
  lotus_lake: {
    id: 'lotus_lake',
    nameVi: 'Hồ Sen Ngọc & Đầm Cá Koi',
    subtitleVi: 'Đầm nước sâu nở rộ sen hồng phía Đông — quê hương Cá Koi Hoàng Kim & Rùa Mai Ngọc (8 loài hồ sâu)',
    unlockLevel: 12,
    requiredZoneId: 'ho_sen_ngoc',
    iconSrc: '/game/trang-trai-hang-soc/sprites/hp_lotus_koi_pavilion.webp',
  },
  cornish_sea: {
    id: 'cornish_sea',
    nameVi: 'Vịnh Biển Đại Dương Cornish',
    subtitleVi: 'Sóng xanh đại dương & cầu cảng Hải Đăng — săn Tôm Hùm Vua, Bạch Tuộc & Cá Voi Ánh Trăng (8 loài biển)',
    unlockLevel: 25,
    requiredZoneId: 'vinh_bien_cornish',
    iconSrc: '/game/trang-trai-hang-soc/sprites/hp_seaside_harbor_pier.webp',
  },
};

export const FISHING_BIOME_ORDER: readonly FishingBiomeId[] = [
  'river_pond',
  'lotus_lake',
  'cornish_sea',
];

export type RiverFishSpeciesId =
  // 1. Ao Làng & Sông Ottery (8 loài)
  | 'plimpy_glossy'
  | 'ottery_gold_carp'
  | 'baby_giant_squid'
  | 'moonlight_perch'
  | 'grindylow_pearl'
  | 'mist_silver_eel'
  | 'fire_crab_shell'
  | 'kelpie_scale'
  // 2. Hồ Sen Ngọc & Đầm Cá Koi (8 loài)
  | 'golden_koi_emperor'
  | 'jade_lotus_frog'
  | 'silver_arowana'
  | 'jade_shell_turtle'
  | 'thunder_lake_eel'
  | 'moon_mirror_carp'
  | 'sapphire_crayfish'
  | 'black_lake_nautilus'
  // 3. Vịnh Biển Đại Dương Cornish (8 loài)
  | 'royal_blue_lobster'
  | 'yellowfin_cornish_tuna'
  | 'pearl_queen_scallop'
  | 'crimson_sea_starfish'
  | 'giant_reef_octopus'
  | 'celestial_manta_ray'
  | 'magic_seahorse_king'
  | 'moonlight_baby_whale';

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
  biome?: FishingBiomeId;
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

export interface CrabPotSlot {
  slotIndex: number;
  baitId: FishingBaitId | null;
  deployedAtMs: number;
  readyAtMs: number;
}

export interface BeachcombSpot {
  id: string;
  gx: number;
  gy: number;
  kind: 'conch_shell' | 'coral_starfish' | 'message_bottle' | 'sea_pearl';
  labelVi: string;
  collected: boolean;
}

export interface RiverFishingSession {
  phase: 'casting' | 'nibbling';
  biome?: FishingBiomeId;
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
  biome?: FishingBiomeId;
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
  activeBiome?: FishingBiomeId;
  baits: Record<FishingBaitId, number>;
  almanac: Partial<Record<RiverFishSpeciesId, FishingAlmanacEntry>>;
  claimedAlmanacMilestones: number[]; // [4, 8, 16, 24]
  totalCasts: number;
  totalCatches: number;
  perfectCatches: number;
  seaCatches?: number;
  lakeCatches?: number;
  crabPots?: CrabPotSlot[];
  crabPotsCollected?: number;
  beachcombDayKey?: string;
  beachcombSpots?: BeachcombSpot[];
  beachcombsCollected?: number;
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
    costSickle: 75,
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
    costSickle: 175,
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
    costSickle: 375,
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
    rewardSickle: 450,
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
    rewardSickle: 560,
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
    rewardSickle: 860,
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
    rewardSickle: 980,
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
    rewardSickle: 1650,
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
    rewardSickle: 1850,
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
    rewardSickle: 2900,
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
    rewardSickle: 4500,
    rewardXp: 65,
    rewardFeastPoints: 20,
    ingredientReward: { id: 'starlight_dust', labelVi: 'Bụi Ánh Sao', qty: 2 },
    bonusSupply: 'morning_dew',
    sweetZoneWidth: 18,
    barSpeedPerSec: 100,
    loreVi: 'Chiếc vảy lục bảo huyền thoại của thủy mã Kelpie ẩn mình giữa sương sớm sông Ottery!',
    baitWeights: { wheat_bait: 0, herbal_bait: 1, starlight_bait: 10 },
  },
  // ==================== 2. HỒ SEN NGỌC & ĐẦM CÁ KOI (8 LOÀI HỒ SÂU) ====================
  {
    id: 'golden_koi_emperor',
    biome: 'lotus_lake',
    nameVi: 'Cá Chép Koi Hoàng Kim',
    rarity: 'common',
    rarityLabelVi: 'Thường',
    iconSrc: `${SPRITE_BASE}m3_gem_topaz.webp`,
    minWeightKg: 1.4,
    maxWeightKg: 6.2,
    rewardSickle: 760,
    rewardXp: 24,
    rewardFeastPoints: 10,
    sweetZoneWidth: 30,
    barSpeedPerSec: 68,
    loreVi: 'Chú cá chép Koi vảy vàng ánh ngọc lượn quanh trụ gỗ Thủy Tạ Hồ Sen.',
    baitWeights: { wheat_bait: 30, herbal_bait: 18, starlight_bait: 8 },
  },
  {
    id: 'jade_lotus_frog',
    biome: 'lotus_lake',
    nameVi: 'Ếch Sen Ngọc Bích',
    rarity: 'common',
    rarityLabelVi: 'Thường',
    iconSrc: `${SPRITE_BASE}prop_lotus_lily_cluster.webp`,
    minWeightKg: 0.3,
    maxWeightKg: 1.5,
    rewardSickle: 680,
    rewardXp: 22,
    rewardFeastPoints: 9,
    sweetZoneWidth: 32,
    barSpeedPerSec: 66,
    loreVi: 'Chú ếch xanh ngọc hay đậu trên lá súng hát vang mỗi chiều mưa phớt.',
    baitWeights: { wheat_bait: 32, herbal_bait: 16, starlight_bait: 6 },
  },
  {
    id: 'silver_arowana',
    biome: 'lotus_lake',
    nameVi: 'Cá Rồng Vảy Bạc Hồ Sen',
    rarity: 'uncommon',
    rarityLabelVi: 'Khá Hiếm',
    iconSrc: `${SPRITE_BASE}ui_icon_crop_moon_kelp.webp`,
    minWeightKg: 2.2,
    maxWeightKg: 9.8,
    rewardSickle: 1400,
    rewardXp: 34,
    rewardFeastPoints: 12,
    bonusSupply: 'herbal_compost',
    sweetZoneWidth: 26,
    barSpeedPerSec: 76,
    loreVi: 'Thân dài lấp lánh như ánh trăng trên mặt hồ tĩnh lặng — rất quý trong tiệc Hogsmeade.',
    baitWeights: { wheat_bait: 14, herbal_bait: 24, starlight_bait: 12 },
  },
  {
    id: 'sapphire_crayfish',
    biome: 'lotus_lake',
    nameVi: 'Tôm Càng Lam Đầm Súng',
    rarity: 'uncommon',
    rarityLabelVi: 'Khá Hiếm',
    iconSrc: `${SPRITE_BASE}m3_gem_sapphire.webp`,
    minWeightKg: 0.5,
    maxWeightKg: 2.4,
    rewardSickle: 1250,
    rewardXp: 30,
    rewardFeastPoints: 11,
    sweetZoneWidth: 28,
    barSpeedPerSec: 74,
    loreVi: 'Chú tôm càng màu lam ngọc trốn dưới gốc sen hồng.',
    baitWeights: { wheat_bait: 18, herbal_bait: 24, starlight_bait: 10 },
  },
  {
    id: 'jade_shell_turtle',
    biome: 'lotus_lake',
    nameVi: 'Rùa Mai Ngọc Hồ Tiên',
    rarity: 'rare',
    rarityLabelVi: 'Quý Hiếm',
    iconSrc: `${SPRITE_BASE}res_herb.webp`,
    minWeightKg: 3.5,
    maxWeightKg: 14.0,
    rewardSickle: 2400,
    rewardXp: 46,
    rewardFeastPoints: 15,
    bonusSupply: 'morning_dew',
    sweetZoneWidth: 23,
    barSpeedPerSec: 84,
    loreVi: 'Cụ rùa mai phủ rêu ngọc trăm tuổi canh giữ Đảo Sen Giữa Hồ.',
    baitWeights: { wheat_bait: 4, herbal_bait: 14, starlight_bait: 20 },
  },
  {
    id: 'thunder_lake_eel',
    biome: 'lotus_lake',
    nameVi: 'Lươn Lôi Điện Hồ Sâu',
    rarity: 'rare',
    rarityLabelVi: 'Quý Hiếm',
    iconSrc: `${SPRITE_BASE}prop_lightning_rod.webp`,
    minWeightKg: 1.8,
    maxWeightKg: 8.6,
    rewardSickle: 2650,
    rewardXp: 48,
    rewardFeastPoints: 15,
    ingredientReward: { id: 'magic_cacao', labelVi: 'Hạt Ca Cao Phép', qty: 1 },
    sweetZoneWidth: 22,
    barSpeedPerSec: 88,
    loreVi: 'Vệt điện xanh xẹt ngang mặt hồ mỗi khi mây giông kéo tới!',
    baitWeights: { wheat_bait: 2, herbal_bait: 10, starlight_bait: 18 },
  },
  {
    id: 'moon_mirror_carp',
    biome: 'lotus_lake',
    nameVi: 'Cá Chép Gương Trăng',
    rarity: 'epic',
    rarityLabelVi: 'Sử Thi',
    iconSrc: `${SPRITE_BASE}ui_icon_crop_jade_lotus.webp`,
    minWeightKg: 4.0,
    maxWeightKg: 18.5,
    rewardSickle: 3900,
    rewardXp: 64,
    rewardFeastPoints: 18,
    ingredientReward: { id: 'starlight_dust', labelVi: 'Bụi Ánh Sao', qty: 1 },
    sweetZoneWidth: 19,
    barSpeedPerSec: 94,
    loreVi: 'Vảy cá phản chiếu trọn vẹn vầng trăng tròn giữa Hồ Sen Ngọc.',
    baitWeights: { wheat_bait: 0, herbal_bait: 4, starlight_bait: 16 },
  },
  {
    id: 'black_lake_nautilus',
    biome: 'lotus_lake',
    nameVi: 'Ốc Anh Vũ Cổ Hồ Đen',
    rarity: 'legendary',
    rarityLabelVi: 'Huyền Thoại',
    iconSrc: `${SPRITE_BASE}prop_beach_seashell_cluster.webp`,
    minWeightKg: 5.5,
    maxWeightKg: 22.0,
    rewardSickle: 6200,
    rewardXp: 88,
    rewardFeastPoints: 24,
    ingredientReward: { id: 'starlight_dust', labelVi: 'Bụi Ánh Sao', qty: 2 },
    bonusSupply: 'morning_dew',
    sweetZoneWidth: 17,
    barSpeedPerSec: 100,
    loreVi: 'Sinh vật cổ đại vỏ xoắn xà cừ tỏa ánh lục bảo sâu dưới đáy Hồ Sen!',
    baitWeights: { wheat_bait: 0, herbal_bait: 1, starlight_bait: 10 },
  },
  // ==================== 3. VỊNH BIỂN ĐẠI DƯƠNG CORNISH (8 LOÀI HẢI SẢN BIỂN SÂU) ====================
  {
    id: 'royal_blue_lobster',
    biome: 'cornish_sea',
    nameVi: 'Tôm Hùm Xanh Vịnh Cornish',
    rarity: 'common',
    rarityLabelVi: 'Thường',
    iconSrc: `${SPRITE_BASE}ui_icon_seafood_lobster.webp`,
    minWeightKg: 1.2,
    maxWeightKg: 5.4,
    rewardSickle: 1100,
    rewardXp: 32,
    rewardFeastPoints: 12,
    sweetZoneWidth: 28,
    barSpeedPerSec: 72,
    loreVi: 'Đặc sản trứ danh của ngư dân Vịnh Cornish — nướng bơ tỏi thơm nức cả bãi cát!',
    baitWeights: { wheat_bait: 30, herbal_bait: 20, starlight_bait: 8 },
  },
  {
    id: 'crimson_sea_starfish',
    biome: 'cornish_sea',
    nameVi: 'Sao Biển San Hô Rực Đỏ',
    rarity: 'common',
    rarityLabelVi: 'Thường',
    iconSrc: `${SPRITE_BASE}prop_beach_seashell_cluster.webp`,
    minWeightKg: 0.4,
    maxWeightKg: 2.2,
    rewardSickle: 950,
    rewardXp: 28,
    rewardFeastPoints: 11,
    sweetZoneWidth: 30,
    barSpeedPerSec: 70,
    loreVi: 'Ngôi sao năm cánh màu san hô bám quanh cột gỗ Cầu Cảng Cornish.',
    baitWeights: { wheat_bait: 32, herbal_bait: 18, starlight_bait: 6 },
  },
  {
    id: 'yellowfin_cornish_tuna',
    biome: 'cornish_sea',
    nameVi: 'Cá Ngừ Vây Vàng Đại Dương',
    rarity: 'uncommon',
    rarityLabelVi: 'Khá Hiếm',
    iconSrc: `${SPRITE_BASE}m3_gem_topaz.webp`,
    minWeightKg: 6.0,
    maxWeightKg: 34.0,
    rewardSickle: 1950,
    rewardXp: 44,
    rewardFeastPoints: 14,
    sweetZoneWidth: 25,
    barSpeedPerSec: 82,
    loreVi: 'Tay bơi siêu tốc ngoài khơi Hải Đăng Cornish — giật cần cực đã tay!',
    baitWeights: { wheat_bait: 14, herbal_bait: 24, starlight_bait: 12 },
  },
  {
    id: 'pearl_queen_scallop',
    biome: 'cornish_sea',
    nameVi: 'Sò Điệp Ngọc Trai Hoàng Hậu',
    rarity: 'uncommon',
    rarityLabelVi: 'Khá Hiếm',
    iconSrc: `${SPRITE_BASE}ui_icon_crop_moon_kelp.webp`,
    minWeightKg: 0.8,
    maxWeightKg: 3.6,
    rewardSickle: 1850,
    rewardXp: 42,
    rewardFeastPoints: 14,
    bonusSupply: 'morning_dew',
    sweetZoneWidth: 26,
    barSpeedPerSec: 78,
    loreVi: 'Mở vỏ sò là ánh ngọc trai hồng lung linh — nguyên liệu hầm Súp Sò Điệp thượng hạng.',
    baitWeights: { wheat_bait: 16, herbal_bait: 24, starlight_bait: 12 },
  },
  {
    id: 'giant_reef_octopus',
    biome: 'cornish_sea',
    nameVi: 'Bạch Tuộc Rạn San Hô Khổng Lồ',
    rarity: 'rare',
    rarityLabelVi: 'Quý Hiếm',
    iconSrc: `${SPRITE_BASE}m3_gem_ruby.webp`,
    minWeightKg: 8.0,
    maxWeightKg: 42.0,
    rewardSickle: 3200,
    rewardXp: 58,
    rewardFeastPoints: 18,
    ingredientReward: { id: 'magic_cacao', labelVi: 'Hạt Ca Cao Phép', qty: 1 },
    sweetZoneWidth: 22,
    barSpeedPerSec: 90,
    loreVi: 'Bạch tuộc thông minh thích sưu tầm đồng xu rơi dưới gầm thuyền buồm Cornish.',
    baitWeights: { wheat_bait: 3, herbal_bait: 14, starlight_bait: 20 },
  },
  {
    id: 'magic_seahorse_king',
    biome: 'cornish_sea',
    nameVi: 'Hải Mã Hoàng Gia Phép Thuật',
    rarity: 'rare',
    rarityLabelVi: 'Quý Hiếm',
    iconSrc: `${SPRITE_BASE}m3_gem_sapphire.webp`,
    minWeightKg: 1.5,
    maxWeightKg: 6.8,
    rewardSickle: 3500,
    rewardXp: 62,
    rewardFeastPoints: 18,
    bonusSupply: 'morning_dew',
    sweetZoneWidth: 21,
    barSpeedPerSec: 92,
    loreVi: 'Vua Hải Mã bờm ánh lam lướt giữa sóng bạc bên chân Ngọn Hải Đăng.',
    baitWeights: { wheat_bait: 2, herbal_bait: 10, starlight_bait: 18 },
  },
  {
    id: 'celestial_manta_ray',
    biome: 'cornish_sea',
    nameVi: 'Cá Đuối Tinh Tú Đại Dương',
    rarity: 'epic',
    rarityLabelVi: 'Sử Thi',
    iconSrc: `${SPRITE_BASE}ui_icon_crop_starfall_blossom.webp`,
    minWeightKg: 15.0,
    maxWeightKg: 68.0,
    rewardSickle: 5400,
    rewardXp: 82,
    rewardFeastPoints: 22,
    ingredientReward: { id: 'starlight_dust', labelVi: 'Bụi Ánh Sao', qty: 2 },
    sweetZoneWidth: 18,
    barSpeedPerSec: 98,
    loreVi: 'Đôi cánh rộng phủ chấm sao phát sáng lướt êm như bay giữa đêm biển Cornish.',
    baitWeights: { wheat_bait: 0, herbal_bait: 4, starlight_bait: 16 },
  },
  {
    id: 'moonlight_baby_whale',
    biome: 'cornish_sea',
    nameVi: 'Cá Voi Con Ánh Trăng Huyền Thoại',
    rarity: 'legendary',
    rarityLabelVi: 'Huyền Thoại',
    iconSrc: `${SPRITE_BASE}m3_icon_star.webp`,
    minWeightKg: 28.0,
    maxWeightKg: 99.0,
    rewardSickle: 8500,
    rewardXp: 118,
    rewardFeastPoints: 30,
    ingredientReward: { id: 'starlight_dust', labelVi: 'Bụi Ánh Sao', qty: 3 },
    bonusSupply: 'morning_dew',
    sweetZoneWidth: 16,
    barSpeedPerSec: 104,
    loreVi: 'Chú cá voi con hiền hậu nổi lên phun cầu vồng chào Ngọn Hải Đăng Cornish — báu vật tối thượng của biển cả!',
    baitWeights: { wheat_bait: 0, herbal_bait: 1, starlight_bait: 10 },
  },
];

export function getFishBiome(sp: RiverFishSpeciesDef): FishingBiomeId {
  return sp.biome ?? 'river_pond';
}

export function getSpeciesForBiome(biome: FishingBiomeId): RiverFishSpeciesDef[] {
  return RIVER_FISH_SPECIES.filter((s) => getFishBiome(s) === biome);
}

export const RIVER_FISH_BY_ID: Record<RiverFishSpeciesId, RiverFishSpeciesDef> = Object.fromEntries(
  RIVER_FISH_SPECIES.map((s) => [s.id, s])
) as Record<RiverFishSpeciesId, RiverFishSpeciesDef>;

export interface FishingAlmanacMilestoneDef {
  speciesTarget: 4 | 8 | 16 | 24;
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
    titleVi: 'Mốc 4/24 Loài Ao & Sông Ottery',
    rewardSickle: 2_500,
    rewardStars: 1,
    rewardMorningDew: 2,
    rewardLabelVi: '+2.500 Sickle · +1 Sao · +2 Sương Mai',
  },
  {
    speciesTarget: 8,
    titleVi: 'Mốc 8/24 Bậc Thầy Bến Sông',
    rewardSickle: 6_000,
    rewardStars: 2,
    rewardTimeSand: 3,
    rewardLabelVi: '+6.000 Sickle · +2 Sao · +3 Cát Thời Gian',
  },
  {
    speciesTarget: 16,
    titleVi: 'Mốc 16/24 Thuyền Trưởng Hồ Sen & Biển',
    rewardSickle: 14_000,
    rewardStars: 4,
    rewardMorningDew: 4,
    rewardTimeSand: 4,
    rewardLabelVi: '+14.000 Sickle · +4 Sao · +4 Sương Mai · +4 Cát',
  },
  {
    speciesTarget: 24,
    titleVi: 'Trọn Bộ 24/24 Đại Tuyển Tập Ao – Hồ – Biển',
    rewardSickle: 32_000,
    rewardStars: 8,
    rewardTimeSand: 8,
    rewardLabelVi: '+32.000 Sickle · +8 Sao · +8 Cát Thời Gian',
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
    activeBiome: 'river_pond',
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
    seaCatches: 0,
    lakeCatches: 0,
    crabPots: Array.from({ length: 6 }, (_, i) => ({
      slotIndex: i,
      baitId: null,
      deployedAtMs: 0,
      readyAtMs: 0,
    })),
    crabPotsCollected: 0,
    beachcombDayKey: '',
    beachcombSpots: [],
    beachcombsCollected: 0,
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
    ? raw.claimedAlmanacMilestones.filter((n): n is number => n === 4 || n === 8 || n === 16 || n === 24)
    : [];

  const activeBiome: FishingBiomeId =
    raw.activeBiome === 'lotus_lake' || raw.activeBiome === 'cornish_sea' ? raw.activeBiome : 'river_pond';

  const crabPots: CrabPotSlot[] = Array.from({ length: 6 }, (_, i) => {
    const src = Array.isArray(raw.crabPots) ? raw.crabPots[i] : undefined;
    const validBait: FishingBaitId | null =
      src?.baitId === 'wheat_bait' || src?.baitId === 'herbal_bait' || src?.baitId === 'starlight_bait'
        ? src.baitId
        : null;
    return {
      slotIndex: i,
      baitId: validBait,
      deployedAtMs: validBait ? Math.max(0, Math.round(Number(src?.deployedAtMs) || 0)) : 0,
      readyAtMs: validBait ? Math.max(0, Math.round(Number(src?.readyAtMs) || 0)) : 0,
    };
  });

  const beachcombSpots: BeachcombSpot[] = Array.isArray(raw.beachcombSpots)
    ? raw.beachcombSpots
        .filter((s): s is BeachcombSpot => Boolean(s && typeof s === 'object' && typeof s.id === 'string'))
        .slice(0, 6)
        .map((s) => ({
          id: s.id,
          gx: Math.max(0, Math.min(87, Math.floor(Number(s.gx) || 12))),
          gy: Math.max(72, Math.min(76, Math.floor(Number(s.gy) || 73))),
          kind:
            s.kind === 'coral_starfish' || s.kind === 'message_bottle' || s.kind === 'sea_pearl'
              ? s.kind
              : 'conch_shell',
          labelVi: String(s.labelVi || 'Vỏ Sò Ngọc').slice(0, 48),
          collected: Boolean(s.collected),
        }))
    : [];

  return {
    activeBiome,
    baits,
    almanac,
    claimedAlmanacMilestones: Array.from(new Set(claimed)).sort((a, b) => a - b),
    totalCasts: Math.max(0, Math.min(999_999, Math.floor(Number(raw.totalCasts) || 0))),
    totalCatches: Math.max(0, Math.min(999_999, Math.floor(Number(raw.totalCatches) || 0))),
    perfectCatches: Math.max(0, Math.min(999_999, Math.floor(Number(raw.perfectCatches) || 0))),
    seaCatches: Math.max(0, Math.min(999_999, Math.floor(Number(raw.seaCatches) || 0))),
    lakeCatches: Math.max(0, Math.min(999_999, Math.floor(Number(raw.lakeCatches) || 0))),
    crabPots,
    crabPotsCollected: Math.max(0, Math.min(999_999, Math.floor(Number(raw.crabPotsCollected) || 0))),
    beachcombDayKey: typeof raw.beachcombDayKey === 'string' ? raw.beachcombDayKey.slice(0, 20) : '',
    beachcombSpots,
    beachcombsCollected: Math.max(0, Math.min(999_999, Math.floor(Number(raw.beachcombsCollected) || 0))),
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

export function isFishingBiomeUnlocked(
  stateOrSim: ParkSimulation | GameState,
  biome: FishingBiomeId
): boolean {
  const st = resolveState(stateOrSim);
  if (st.sandboxMode || biome === 'river_pond') return true;
  const def = FISHING_BIOMES[biome];
  if (!def) return false;
  if (def.requiredZoneId && Array.isArray(st.unlockedZones) && st.unlockedZones.includes(def.requiredZoneId)) {
    return true;
  }
  return (st.level ?? 1) >= def.unlockLevel;
}

export function setActiveFishingBiome(
  sim: ParkSimulation,
  biome: FishingBiomeId
): { ok: boolean; msg: string } {
  if (!FISHING_BIOMES[biome]) return { ok: false, msg: 'Thủy vực câu cá không hợp lệ!' };
  if (!isFishingBiomeUnlocked(sim, biome)) {
    const def = FISHING_BIOMES[biome];
    return {
      ok: false,
      msg: `Cần đạt Cấp ${def.unlockLevel} hoặc mở khóa vùng ${def.nameVi} để thả câu tại đây!`,
    };
  }
  const rf = ensureRiverFishingState(sim);
  rf.activeBiome = biome;
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg: `Đã chuyển điểm câu sang ${FISHING_BIOMES[biome].nameVi}!` };
}

export function rollRiverFishSpecies(
  baitId: FishingBaitId,
  seed: number,
  biome: FishingBiomeId = 'river_pond'
): RiverFishSpeciesDef {
  const pool = getSpeciesForBiome(biome);
  const activePool = pool.length > 0 ? pool : RIVER_FISH_SPECIES;
  const h = hashFishingSeed(seed);
  let totalWeight = 0;
  for (const sp of activePool) {
    totalWeight += sp.baitWeights[baitId];
  }
  let target = h % Math.max(1, totalWeight);
  for (const sp of activePool) {
    const w = sp.baitWeights[baitId];
    if (w <= 0) continue;
    if (target < w) return sp;
    target -= w;
  }
  return activePool[0];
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
  nowMs = gameNow(),
  seedOverride?: number,
  biomeOverride?: FishingBiomeId
): { ok: boolean; msg: string; session: RiverFishingSession | null } {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return { ok: false, msg: 'Hãy về Bến Sông Ottery nhà bạn để thả câu!', session: null };
  }
  const rf = ensureRiverFishingState(sim);
  const targetBiome: FishingBiomeId = biomeOverride ?? rf.activeBiome ?? 'river_pond';
  if (!isFishingBiomeUnlocked(sim, targetBiome)) {
    const def = FISHING_BIOMES[targetBiome];
    return {
      ok: false,
      msg: `Cần đạt Cấp ${def.unlockLevel} hoặc mở vùng ${def.nameVi} để thả câu!`,
      session: null,
    };
  }
  rf.activeBiome = targetBiome;
  const recipe = FISHING_BAIT_RECIPES[baitId];
  if (!recipe) {
    return { ok: false, msg: 'Loại mồi không hợp lệ!', session: null };
  }
  if (rf.activeSession) {
    advanceFishingSession(sim, nowMs);
    if (rf.activeSession) {
      return { ok: false, msg: 'Cần câu đang thả xuống nước — hãy chờ cá cắn câu hoặc kéo lên!', session: rf.activeSession };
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
  const species = rollRiverFishSpecies(baitId, rollSeed, targetBiome);

  // Harvest Moon Fishing Rod tier widens sweetZoneWidth (+3 per tier, up to +18 for Blessed Rod!)
  const rodTierIdx = Math.max(0, Math.min(6, Number((sim.state as { harvestMoon?: { toolTiers?: { fishing_rod?: number } } }).harvestMoon?.toolTiers?.fishing_rod ?? 0)));
  const effectiveSweetWidth = Math.min(48, species.sweetZoneWidth + rodTierIdx * 3);

  const nibbleDelayMs = 2000 + (hashFishingSeed(rollSeed + 7) % 1800); // 2.0s .. 3.8s
  const biteWindowMs = 12_000; // 12s thoải mái kéo cần
  const maxStart = Math.max(10, 100 - effectiveSweetWidth - 10);
  const sweetZoneStart = 10 + (hashFishingSeed(rollSeed + 19) % Math.max(1, maxStart - 10));
  const sweetZoneEnd = Math.min(94, sweetZoneStart + effectiveSweetWidth);

  const session: RiverFishingSession = {
    phase: 'casting',
    biome: targetBiome,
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
    msg: `Đã thả cần với ${recipe.nameVi} tại ${FISHING_BIOMES[targetBiome].nameVi} — chú ý phao rung nhé!`,
    session,
  };
}

/** Cập nhật trạng thái thả câu: casting -> nibbling hoặc hết giờ cá chạy mất. */
export function advanceFishingSession(
  sim: ParkSimulation,
  nowMs = gameNow()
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
  const nowMs = options?.nowMs ?? gameNow();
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

  const harborMult = getValleyWonderModifiers(sim.state).commerceSickleMult;
  const rewardSickle = Math.round(species.rewardSickle * (perfect ? 1.25 : 1.0) * harborMult);
  const rewardXp = Math.round(species.rewardXp * (perfect ? 1.25 : 1.0));

  sim.state.galleons += rewardSickle;
  sim.state.finance.harvestRevenue += rewardSickle;
  if (typeof sim.creditVerifiedMilestoneGrant === 'function') {
    sim.creditVerifiedMilestoneGrant({ sickle: rewardSickle });
  }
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
    const prevDew = Math.max(0, Math.floor(sim.state.morningDewPhials ?? 0));
    sim.state.morningDewPhials = Math.max(prevDew, Math.min(999, prevDew + 1));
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
  const caughtBiome = getFishBiome(species);
  if (caughtBiome === 'cornish_sea') {
    rf.seaCatches = (rf.seaCatches ?? 0) + 1;
    if (rf.seaCatches >= 5) {
      grantPowerBerry(sim, 'berry_sea_catch');
    }
  } else if (caughtBiome === 'lotus_lake') {
    rf.lakeCatches = (rf.lakeCatches ?? 0) + 1;
  }
  const record: RiverCatchRecordSummary = {
    success: true,
    perfect,
    biome: caughtBiome,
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
  sim.recordQuestProgress('catch_fish', caughtBiome, 1);
  sim.recordFarmScoreAction('fishing_catch', {
    pointsOverride: computeFishingCatchFarmXp({
      rarity: species.rarity,
      biome: caughtBiome,
      perfect,
      isNewSpecies,
    }),
    labelOverrideVi: `Câu trúng ${species.nameVi} (${weightKg.toFixed(1)} kg)`,
    nowMs,
  });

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
  speciesTarget: 4 | 8 | 16 | 24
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
      msg: `Cần sưu tầm đủ ${speciesTarget}/${prog.totalSpecies} loài thủy sản (hiện có ${prog.discoveredCount}/${prog.totalSpecies})!`,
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
    const prevDew = Math.max(0, Math.floor(sim.state.morningDewPhials ?? 0));
    sim.state.morningDewPhials = Math.max(prevDew, Math.min(999, prevDew + def.rewardMorningDew));
  }
  if (def.rewardTimeSand) {
    sim.state.timeSand += def.rewardTimeSand;
    sim.onRewardFly?.('sand', def.rewardTimeSand);
  }
  if (typeof sim.creditVerifiedMilestoneGrant === 'function') {
    sim.creditVerifiedMilestoneGrant({
      sickle: def.rewardSickle,
      stars: def.rewardStars,
      sand: def.rewardTimeSand,
    });
  }

  sim.audio.playLevelUp();
  sim.onRewardFly?.('stars', def.rewardStars);
  sim.onRewardFly?.('galleons', def.rewardSickle);
  if (speciesTarget >= 8) {
    sim.launchFireworksShow(speciesTarget >= 24 ? 14 : 8);
  }

  const almanacFarmXp =
    speciesTarget >= 24 ? 95 : speciesTarget >= 16 ? 75 : speciesTarget >= 8 ? 55 : 40;
  sim.recordFarmScoreAction('fishing_catch', {
    pointsOverride: almanacFarmXp,
    labelOverrideVi: `Tuyển Tập Thủy Sản (${speciesTarget} loài)`,
  });

  const msg = `Mở rương ${def.titleVi}: ${def.rewardLabelVi}!`;
  sim.onToast?.(msg, '🏆');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg };
}

// ==================== LỒNG BẮT TÔM HÙM / VẸM NGỌC (CRAB POTS) & NHẶT VỎ SÒ BÃI BIỂN ====================
export const MAX_CRAB_POTS = 6;
export const CRAB_POT_DURATION_MS = 30 * 60_000; // 30 phút 1 mẻ lồng tôm

export function ensureCrabPots(sim: ParkSimulation): CrabPotSlot[] {
  const rf = ensureRiverFishingState(sim);
  if (!Array.isArray(rf.crabPots) || rf.crabPots.length !== MAX_CRAB_POTS) {
    rf.crabPots = Array.from({ length: MAX_CRAB_POTS }, (_, i) => ({
      slotIndex: i,
      baitId: rf.crabPots?.[i]?.baitId ?? null,
      deployedAtMs: rf.crabPots?.[i]?.deployedAtMs ?? 0,
      readyAtMs: rf.crabPots?.[i]?.readyAtMs ?? 0,
    }));
  }
  return rf.crabPots;
}

export function deployCrabPot(
  sim: ParkSimulation,
  slotIndex: number,
  baitId: FishingBaitId = 'wheat_bait',
  nowMs = gameNow()
): { ok: boolean; msg: string } {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return { ok: false, msg: 'Hãy về Vịnh Biển Cornish nhà bạn để thả Lồng Tôm Hùm!' };
  }
  if (!isFishingBiomeUnlocked(sim, 'cornish_sea')) {
    return { ok: false, msg: 'Mở khóa Vịnh Biển Cornish (Cấp 25) để thả Lồng Bắt Tôm Hùm!' };
  }
  const pots = ensureCrabPots(sim);
  const slot = pots[slotIndex];
  if (!slot) return { ok: false, msg: 'Ô Lồng Tôm không hợp lệ!' };
  if (slot.baitId) return { ok: false, msg: `Lồng #${slotIndex + 1} đang ngâm dưới sóng biển!` };
  const rf = ensureRiverFishingState(sim);
  if (!sim.state.sandboxMode && (rf.baits[baitId] ?? 0) < 1) {
    return { ok: false, msg: `Cần 1 ${FISHING_BAIT_RECIPES[baitId].nameVi} để thả vào Lồng Tôm!` };
  }
  if (!sim.state.sandboxMode) {
    rf.baits[baitId] = Math.max(0, rf.baits[baitId] - 1);
  }
  const durMs = sim.state.sandboxMode ? 5000 : CRAB_POT_DURATION_MS;
  slot.baitId = baitId;
  slot.deployedAtMs = nowMs;
  slot.readyAtMs = nowMs + durMs;
  sim.audio.playWaterSplash?.();
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg: `Đã thả Lồng Tôm Hùm #${slotIndex + 1} xuống Vịnh Biển Cornish!` };
}

export function collectCrabPot(
  sim: ParkSimulation,
  slotIndex: number,
  nowMs = gameNow()
): { ok: boolean; msg: string; rewardSickle?: number; bonusGoodId?: 'butter_garlic_lobster' | 'pearl_scallop_soup' } {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return { ok: false, msg: 'Hãy về Vịnh Biển Cornish nhà bạn để kéo Lồng Tôm!' };
  }
  const pots = ensureCrabPots(sim);
  const slot = pots[slotIndex];
  if (!slot || !slot.baitId) return { ok: false, msg: 'Lồng này chưa thả mồi!' };
  if (nowMs < slot.readyAtMs) {
    const remMin = Math.max(1, Math.ceil((slot.readyAtMs - nowMs) / 60_000));
    return { ok: false, msg: `Lồng #${slotIndex + 1} cần thêm ~${remMin} phút để tôm hùm & sò chui vào!` };
  }
  const rf = ensureRiverFishingState(sim);
  const bait = slot.baitId;
  const roll = hashFishingSeed((nowMs & 0xffffffff) ^ ((slotIndex + 1) * 7919) ^ ((rf.crabPotsCollected ?? 0) * 3571));
  const tierBonus = bait === 'starlight_bait' ? 1.5 : bait === 'herbal_bait' ? 1.25 : 1.0;
  const rewardSickle = Math.round((75 + (roll % 55)) * tierBonus);
  const rewardXp = Math.round(32 * tierBonus);

  slot.baitId = null;
  slot.deployedAtMs = 0;
  slot.readyAtMs = 0;
  rf.crabPotsCollected = (rf.crabPotsCollected ?? 0) + 1;

  sim.state.galleons += rewardSickle;
  sim.state.finance.harvestRevenue += rewardSickle;
  if (typeof sim.creditVerifiedMilestoneGrant === 'function') {
    sim.creditVerifiedMilestoneGrant({ sickle: rewardSickle });
  }
  sim.addXp(rewardXp);

  let bonusGoodId: 'butter_garlic_lobster' | 'pearl_scallop_soup' | undefined;
  let bonusText = '';
  if (roll % 3 === 0) {
    bonusGoodId = 'butter_garlic_lobster';
    sim.addFarmItemToBarn('butter_garlic_lobster', 1);
    bonusText = ' · +1 Tôm Hùm Nướng Bơ Tỏi';
  } else if (roll % 3 === 1) {
    bonusGoodId = 'pearl_scallop_soup';
    sim.addFarmItemToBarn('pearl_scallop_soup', 1);
    bonusText = ' · +1 Súp Sò Điệp Ngọc';
  } else {
    sim.addCropSeeds('moon_kelp', 1);
    bonusText = ' · +1 hạt Tảo Ánh Trăng';
  }

  sim.recordQuestProgress('catch_fish', 'cornish_sea', 1);
  const crabPotFarmXp = bait === 'starlight_bait' ? 28 : bait === 'herbal_bait' ? 22 : 18;
  sim.recordFarmScoreAction('sea_harvest', {
    pointsOverride: crabPotFarmXp,
    labelOverrideVi: `Kéo Lồng Tôm Hùm #${slotIndex + 1}`,
    nowMs,
  });
  sim.audio.playHarvestBubble();
  sim.onRewardFly?.('galleons', rewardSickle);
  const msg = `Kéo Lồng Tôm #${slotIndex + 1} đầy ắp: +${rewardSickle} Sickle · +${rewardXp} XP${bonusText}!`;
  sim.onToast?.(msg, '🦞');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg, rewardSickle, bonusGoodId };
}

export function ensureBeachcombSpots(sim: ParkSimulation, nowMs = gameNow()): BeachcombSpot[] {
  const rf = ensureRiverFishingState(sim);
  const dayKey = gameDayKey(nowMs);
  if (rf.beachcombDayKey === dayKey && Array.isArray(rf.beachcombSpots) && rf.beachcombSpots.length > 0) {
    return rf.beachcombSpots;
  }
  const templates: ReadonlyArray<{
    kind: BeachcombSpot['kind'];
    labelVi: string;
    gx: number;
    gy: number;
  }> = [
    { kind: 'conch_shell', labelVi: 'Vỏ Sò Xà Cừ Ánh Ngọc', gx: 14, gy: 73 },
    { kind: 'coral_starfish', labelVi: 'Sao Biển San Hô Rực Đỏ', gx: 29, gy: 74 },
    { kind: 'message_bottle', labelVi: 'Chai Thư Trôi Dạt Biển Xa', gx: 48, gy: 73 },
    { kind: 'sea_pearl', labelVi: 'Ngọc Trai Vịnh Cornish', gx: 61, gy: 74 },
  ];
  const seed = hashFishingSeed(Number(dayKey.replace(/-/g, '')) || 20261201);
  rf.beachcombDayKey = dayKey;
  rf.beachcombSpots = templates.map((t, idx) => ({
    id: `bc_${dayKey}_${idx}`,
    gx: t.gx + ((seed >> (idx * 3)) % 5) - 2,
    gy: t.gy,
    kind: t.kind,
    labelVi: t.labelVi,
    collected: false,
  }));
  return rf.beachcombSpots;
}

export function collectBeachcombSpot(
  sim: ParkSimulation,
  spotId: string,
  nowMs = gameNow()
): { ok: boolean; msg: string; rewardSickle?: number } {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return { ok: false, msg: 'Hãy về Vịnh Biển Cornish nhà bạn để nhặt vỏ sò!' };
  }
  if (!isFishingBiomeUnlocked(sim, 'cornish_sea')) {
    return { ok: false, msg: 'Mở khóa Vịnh Biển Cornish (Cấp 25) để nhặt vỏ sò trên bãi cát!' };
  }
  const spots = ensureBeachcombSpots(sim, nowMs);
  const spot = spots.find((s) => s.id === spotId);
  if (!spot) return { ok: false, msg: 'Không tìm thấy báu vật bãi cát!' };
  if (spot.collected) return { ok: false, msg: 'Bạn đã nhặt báu vật này hôm nay rồi!' };

  spot.collected = true;
  const rf = ensureRiverFishingState(sim);
  rf.beachcombsCollected = (rf.beachcombsCollected ?? 0) + 1;

  let rewardSickle = 65;
  let bonusText = '';
  if (spot.kind === 'message_bottle') {
    rewardSickle = 95;
    sim.addCropSeeds('golden_coconut', 1);
    bonusText = ' · +1 hạt Dừa Vàng Bãi Biển';
  } else if (spot.kind === 'sea_pearl') {
    rewardSickle = 140;
    sim.addCropSeeds('coral_pineapple', 1);
    bonusText = ' · +1 hạt Dứa San Hô';
  } else if (spot.kind === 'coral_starfish') {
    rewardSickle = 80;
    sim.state.morningDewPhials = Math.min(99, (sim.state.morningDewPhials ?? 0) + 1);
    bonusText = ' · +1 Sương Mai';
  } else {
    sim.addCropSeeds('jade_lotus', 1);
    bonusText = ' · +1 hạt Sen Ngọc';
  }

  sim.state.galleons += rewardSickle;
  sim.state.finance.harvestRevenue += rewardSickle;
  if (typeof sim.creditVerifiedMilestoneGrant === 'function') {
    sim.creditVerifiedMilestoneGrant({ sickle: rewardSickle });
  }
  sim.addXp(24);
  sim.recordFarmScoreAction('sea_harvest', {
    pointsOverride: 10,
    labelOverrideVi: `Nhặt ${spot.labelVi}`,
    nowMs,
  });
  sim.audio.playCoinChime?.();
  sim.onRewardFly?.('galleons', rewardSickle);
  const msg = `Nhặt được ${spot.labelVi}: +${rewardSickle} Sickle · +24 XP${bonusText}!`;
  sim.onToast?.(msg, '🐚');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg, rewardSickle };
}
