export type TerrainType = 'grass' | 'snow' | 'stone' | 'forest' | 'water' | 'volcanic' | 'sand' | 'sea';

export type PathType =
  | 'none'
  | 'cobble'
  | 'snow_brick'
  | 'queue_gold'
  | 'wood_pier'
  | 'terracotta_brick'
  | 'sakura_flagstone'
  | 'moss_stepping'
  | 'golden_yellow_brick'
  | 'blue_slate'
  | 'bamboo_boardwalk'
  | 'marble_checker'
  | 'sandstone_mosaic'
  | 'autumn_leaf_trail'
  | 'river_pebble'
  | 'red_carpet_royal'
  | 'hex_honeycomb'
  | 'amethyst_rune'
  | 'pastel_candy'
  | 'basalt_ember'
  | 'beach_shell_sand'
  | 'lavender_cobble'
  | 'timber_log_slices'
  | 'crystal_ice_tile'
  | 'emerald_garden_tile';

export type HouseName = 'Gryffindor' | 'Slytherin' | 'Ravenclaw' | 'Hufflepuff';

export type HeatmapMode = 'none' | 'cleanliness' | 'wonder' | 'biome';

import type { DailyProphetEditionState } from '../sim/dailyProphetEngine';
import type { HogwartsExpressState } from '../sim/hogwartsExpressEngine';
import type { DobbyHelperState } from '../sim/dobbyHelperEngine';
import type { RiverFishingState } from '../sim/riverFishingEngine';
import type { CropEnvMutationId, CropGrowthVariant, GrowGardenState } from '../sim/growGardenEngine';
import type { HarvestMoonState } from '../sim/harvestMoonEngine';

export type ZoneId =
  | 'ga_hogsmeade'
  | 'hem_xeo'
  | 'lang_tuyet'
  | 'vuon_thao_duoc'
  | 'bia_rung_cam'
  | 'ho_den'
  | 'ham_gringotts'
  | 'san_quidditch'
  | 'thung_lung_rong'
  | 'lau_dai_hogwarts'
  | 'ho_sen_ngoc'
  | 'vinh_bien_cornish';

export type BuildingCategory =
  | 'path'
  | 'terrain'
  | 'shop'
  | 'ride'
  | 'creature'
  | 'decor'
  | 'staff';

export type CreatureGrowthStage = 'egg' | 'baby' | 'adult' | 'legendary';

export type CreatureMorphVariant = 'normal' | 'mystic' | 'radiant';

export type SuitcaseExpeditionId =
  | 'glowing_mushroom_cave'
  | 'moonlit_black_lake'
  | 'ancient_dragon_ridge';

export type FestivalType =
  | 'none'
  | 'halloween'
  | 'christmas'
  | 'quidditch_cup'
  | 'lunar_tet'
  | 'mid_autumn';

export type TimeOverride = 'realtime' | 'dawn' | 'day' | 'dusk' | 'night';

export type StrollRobeId =
  | 'burrow_classic'
  | 'gryffindor_scarf'
  | 'ravenclaw_cloak'
  | 'hufflepuff_knit'
  | 'slytherin_emerald'
  | 'yule_winter_coat';

export type WeatherKind = 'sunny' | 'cloudy' | 'rain' | 'storm' | 'snow' | 'fog';

export type WeatherOverride =
  | 'auto'
  | 'clear'
  | 'cloudy'
  | 'rain'
  | 'storm'
  | 'snow'
  | 'fog'
  | 'fireflies';

export type FlyRewardKind = 'galleons' | 'stars' | 'sand' | 'xp';

export interface WeatherForecastSlot {
  kind: WeatherKind;
  icon: string;
  labelVi: string;
  buffVi: string;
  startsInSec: number;
  isRainbow?: boolean;
}

export type IsoDirection = 'se' | 'sw' | 'ne' | 'nw';

export type RawIngredientId = 'mandrake_leaf' | 'sweet_pumpkin' | 'starlight_dust' | 'magic_cacao';

export type CraftedGoodId = 'aged_butterbeer' | 'felix_potion' | 'golden_choc_box' | 'dragon_firework';

export type FarmCropId =
  | 'ottery_wheat'
  | 'honey_carrot'
  | 'garden_pumpkin'
  | 'golden_corn'
  | 'crisp_cabbage'
  | 'ruby_strawberry'
  | 'burrow_apple'
  | 'burrow_potato'
  | 'baby_mandrake'
  | 'ruby_tomato'
  | 'dew_blueberry'
  | 'dried_lavender'
  | 'hedge_sunflower'
  | 'glow_mushroom'
  | 'meadow_daisy'
  | 'english_rose'
  | 'golden_daffodil'
  | 'rainbow_tulip'
  | 'forest_bluebell'
  | 'blush_peony'
  | 'moonlight_flower'
  | 'phoenix_fireflower'
  | 'yule_poinsettia'
  | 'yule_snowdrop'
  | 'yule_hellebore'
  | 'yule_holly_sprig'
  | 'yule_paperwhite'
  | 'yule_frost_cranberry'
  | 'yule_amaryllis'
  | 'yule_mistletoe'
  | 'yule_dwarf_fir'
  | 'yule_edelweiss'
  | 'yule_winter_camellia'
  | 'yule_frost_orchid'
  | 'yule_peppermint_cane'
  | 'yule_sugarplum_bush'
  | 'yule_ginger_anise'
  | 'yule_ember_chestnut'
  | 'vn_dalat_frost_strawberry'
  | 'vn_noel_golden_kumquat'
  | 'vn_highland_coffee_berry'
  | 'vn_winter_sweet_potato'
  | 'giant_beanstalk'
  | 'jade_lotus'
  | 'golden_coconut'
  | 'coral_pineapple'
  | 'moon_kelp'
  | 'starfall_blossom';

export type YuleCollectionId =
  | 'burrow'
  | 'hogwarts'
  | 'hogsmeade'
  | 'express'
  | 'creatures'
  | 'modular'
  | 'landmarks'
  | 'book_lore'
  | 'yule_trees'
  | 'yule_flowers'
  | 'hogwarts_crests'
  | 'vietnam_noel';

export type YuleThemeMode = 'auto' | 'on' | 'off';

export type FarmGoodId =
  | 'pumpkin_pie'
  | 'cinnamon_apple_pie'
  | 'cream_mushroom_soup'
  | 'weasley_sweater_w'
  | 'honey_apple_cider'
  | 'blossom_honey_jar'
  | 'fine_wheat_flour'
  | 'farm_egg_wool'
  | 'muggle_plug_kit'
  | 'frothy_butterbeer'
  | 'choc_frog_sweet'
  | 'sprout_growth_elixir'
  | 'floral_bouquet_gift'
  | 'creamy_dairy_milk'
  | 'yule_log_cake'
  | 'yule_flaming_pudding'
  | 'yule_gingerbread_burrow'
  | 'yule_spiced_butterbeer_set'
  | 'yule_roast_turkey_feast'
  | 'vn_egg_coffee_cookies'
  | 'vn_grilled_corn_sweetpotato'
  | 'vn_banh_mi_ginger_soymilk'
  | 'vn_pandan_berry_yule_log'
  | 'vn_ginger_sweet_rice_balls'
  | 'lotus_honey_tea'
  | 'beach_coconut_drink'
  | 'butter_garlic_lobster'
  | 'pearl_scallop_soup'
  | 'coral_pineapple_tart'
  | 'sea_pearl_elixir';

export type PastureAnimalId =
  | 'burrow_hen'
  | 'ottery_sheep'
  | 'daisy_cow'
  | 'golden_puffskein'
  | 'treasure_niffler'
  | 'silver_hippogriff'
  | 'shadow_thestral'
  | 'moon_unicorn'
  | 'yule_star_phoenix'
  | 'yule_holly_unicorn'
  | 'yule_candle_dragon'
  | 'vn_noel_bac_ha_dog'
  | 'vn_noel_tabby_cat'
  | 'vn_noel_brocade_calf'
  | 'vn_noel_scarf_hen';

export type FarmItemId = FarmCropId | FarmGoodId;

export interface FarmOrderRequirement {
  itemId: FarmItemId;
  qty: number;
}

export interface FarmOwlOrder {
  id: string;
  senderId: string;
  senderName: string;
  senderTitle: string;
  portraitSprite?: string;
  portraitEmoji: string;
  owlName: 'Hedwig' | 'Errol' | 'Pigwidgeon';
  noteVi: string;
  requirements: FarmOrderRequirement[];
  rewardSickle: number;
  rewardXp: number;
  rewardMugglePlug?: number;
  isFeastMarquee?: boolean;
  /** Hay Day Truck Board: đơn đã bị xé đang chờ hồi lại sau 5 phút */
  trashedUntilAt?: number;
}

export interface WorkshopQueueSlot {
  goodId: FarmGoodId;
  startedAt: number;
  endsAt: number;
  recipeId?: string;
  chainTier?: 2 | 3;
}

export interface FarmBarnState {
  crops: Record<FarmCropId, number>;
  goods: Record<FarmGoodId, number>;
  seeds?: Partial<Record<FarmCropId, number>>;
  capacity: number;
  owlOrders: FarmOwlOrder[];
  ordersDelivered: number;
  /** Chuỗi giao Đơn Cú liên tiếp (mỗi 3 đơn thưởng thêm +20% Sickle & +1 Phân Ủ) */
  deliveryStreak?: number;
  lastPlantedCropId?: FarmCropId;
  farmHelperEndsAt?: number;
  farmHelperFreeDayKey?: string;
}

export interface RoadsideStandSlot {
  slotIndex: number;
  itemId: FarmItemId | null;
  qty: number;
  unitPrice: number;
  listedAt: number;
  soldAt?: number;
  buyerName?: string;
  buyerEmoji?: string;
  /** Hay Day Roadside Shop: ô hàng đã đăng lên Nhật Báo Tiên Tri (bán nhanh ×3) */
  advertised?: boolean;
}

export interface RoadsideStandState {
  slots: RoadsideStandSlot[];
  dailyFriendBuysDayKey?: string;
  dailyFriendBoughtIds?: string[];
  totalRevenueClaimed?: number;
  /** Mốc thời gian gần nhất đăng báo miễn phí (hồi mỗi 3 phút) */
  lastAdPublishedAt?: number;
}

export interface FarmVisitorOffer {
  id: string;
  slotIndex: 0 | 1;
  visitorName: string;
  visitorEmoji: string;
  quoteVi: string;
  itemId: FarmItemId;
  qty: number;
  offerSickle: number;
  offerXp: number;
  spawnedAt: number;
  /** Nếu > Date.now(), vị khách đang trên đường tới (sau 90s kể từ khi khách trước rời đi) */
  arrivesAt?: number;
}

export interface NewspaperClassifiedAd {
  id: string;
  sellerName: string;
  sellerEmoji: string;
  kind: 'farm_item' | 'muggle_plug' | 'compost' | 'morning_dew';
  itemId?: FarmItemId;
  qty: number;
  priceSickle: number;
  isRareDeal?: boolean;
  sold?: boolean;
}

export interface DailyProphetNewspaperState {
  editionId: number;
  issuedAt: number;
  nextRefreshAt: number;
  ads: NewspaperClassifiedAd[];
}

export type WeeklyDerbyEventKind =
  | 'harvest_crop'
  | 'owl_order'
  | 'workshop_batch'
  | 'visitor_sale'
  | 'cargo_crate'
  | 'pasture_harvest'
  | 'minigame_win'
  | 'molly_supply';

export interface WeeklyDerbyTaskObjective {
  eventKind: WeeklyDerbyEventKind;
  labelVi: string;
  target: number;
  progress: number;
}

export interface WeeklyDerbyTask {
  id: string;
  slotIndex: number; // 0..7
  titleVi: string;
  emoji: string;
  isHybridCombo: boolean; // true = kết hợp Nông Trại + Mini Game (điểm cao 280-320)
  points: number; // 110..320
  durationSec: number; // 6h..24h
  objectives: WeeklyDerbyTaskObjective[];
  trashedUntilAt?: number; // 15-min cooldown when trashed from board
}

export interface WeeklyDerbyActiveTask extends WeeklyDerbyTask {
  acceptedAt: number;
  expiresAt: number;
  completedAt?: number;
}

export interface WeeklyDerbyState {
  weekKey: string; // synced with getActiveHouseCupWeekKey() (Fri 17:00 -> Fri 16:00 VN)
  points: number; // capped at MAX_WEEKLY_DERBY_SCORE (2500)
  tasksCompleted: number; // max 7 base (+1 bonus via 2 Time Sand = 8 max)
  bonusSlotUnlocked: boolean;
  claimedMilestones: number[]; // milestone tiers 1..5 claimed
  boardSeedOffset: number;
  boardTasks: WeeklyDerbyTask[]; // 8 slots
  activeTask: WeeklyDerbyActiveTask | null;
}

export type FieldMicroEventKind = 'honey_bees' | 'cheeky_gnome' | 'vip_owl';

export interface FieldMicroEvent {
  id: string;
  kind: FieldMicroEventKind;
  gx: number;
  gy: number;
  spawnedAt: number;
  expiresAt: number;
  labelVi: string;
  emoji: string;
}

export type ConnectablePlotGroup =
  | 'farmland'
  | 'pumpkin_patch'
  | 'flower_garden'
  | 'chicken_yard'
  | 'animal_pasture';

export type QuizLanguageId = 'en' | 'ko' | 'zh' | 'es' | 'ja';

export type QuizProficiencyTier = 'beginner' | 'intermediate' | 'advanced';

export type QuizFormatKind =
  | 'vocab_context'
  | 'grammar_cloze'
  | 'dialogue_reply'
  | 'sentence_builder'
  | 'match_pairs'
  | 'listening_comprehension';

export interface LanguageReviewItem {
  qId: string;
  dueAtTurn: number;
  misses: number;
  box?: number; // Leitner SRS Box 1..5
}

export interface LanguageSrsEntry {
  box: number; // 1..5 (5 = Mastered / Thuộc lòng)
  dueAtTurn: number;
  lapses: number;
}

export interface LanguageProfileState {
  tier: QuizProficiencyTier;
  masteryScore: number; // 1..100 adaptive difficulty mapped across Level 1 -> 100
  streak: number;
  bestStreak: number;
  totalAnswered: number;
  totalCorrect: number;
  seedsEarned: number;
  recentIds: string[];
  reviewQueue: LanguageReviewItem[];
  srsBoxes?: Record<string, LanguageSrsEntry>;
}

export interface LanguageQuizState {
  activeLang: QuizLanguageId;
  autoSpeak: boolean;
  preferredFormat: 'all' | QuizFormatKind;
  preferredTopic?: 'all' | 'farm' | 'daily' | 'travel' | 'study_tech' | 'health_hobby' | 'magic';
  dailyStreakCount?: number;
  bestDailyStreakCount?: number;
  lastStudyDayKey?: string;
  todayAnsweredCount?: number;
  todayStudyDayKey?: string;
  claimedStreakMilestones?: number[];
  profiles: Record<QuizLanguageId, LanguageProfileState>;
}

export interface ZoneDef {
  id: ZoneId;
  name: string;
  subtitle: string;
  x1: number;
  y1: number;
  x2: number; // inclusive
  y2: number; // inclusive
  defaultTerrain: TerrainType;
  unlockLevel: number;
  unlockCost: number;
  guardianName: string;
  guardianQuote: string;
  accentColor: string;
}

export interface CatalogItem {
  id: string;
  name: string;
  category: BuildingCategory;
  description: string;
  loreTip: string;
  width: number;
  height: number;
  cost: number;
  unlockLevel: number;
  spriteKey?: string;
  terrainType?: TerrainType;
  pathType?: PathType;
  elevationDelta?: 1 | -1; // Terrain raise/lower tool
  isCoasterTrackPiece?: boolean; // Paintable coaster rail tile
  isZooFence?: boolean; // Paintable Zoo Tycoon sanctuary fence tile
  buildDurationSec: number; // Real-time construction or egg incubation duration
  baseIncome: number; // Sickle produced per cycle
  xpPerCollect: number; // XP earned when bubble is harvested
  cycleSec: number; // Seconds to generate a collectible bubble
  maxStorageCycles: number; // Offline storage cap (scales with stars)
  wonder: number; // Kỳ Diệu
  thrill: number; // Kịch Tính
  comfort: number; // Tiện Nghi
  ticketPrice?: number;
  grantsWand?: boolean;
  grantsButterbeer?: boolean;
  grantsHouseScarf?: boolean;
  causesCanaryPrank?: boolean;
  curesStatus?: boolean;
  isRestroom?: boolean;
  isBench?: boolean;
  isBackstage?: boolean;
  isPrivacyShield?: boolean;
  isCustomCoasterStation?: boolean;
  isCreatureFeeder?: boolean;
  isInteractiveSpellSpot?: boolean;
  isCreatureHabitat?: boolean;
  creatureName?: string;
  preferredTerrains?: TerrainType[];
  canEscape?: boolean;
  isHouseElfStation?: boolean;
  // V3 Essential Systems flags
  isFlooPortal?: boolean; // Instant Floo Network teleportation between distant zones
  isWorkshopBrewery?: boolean; // Speeds up supply-chain crafting
  producesIngredient?: RawIngredientId; // Yields raw magical ingredient upon harvest
  isFireworksLauncher?: boolean; // Launches nighttime dragon fireworks
  // V5 Playrix Township 2.5D Canon Farmstead flags
  productIconKey?: string; // Specific 3D product sprite inside floating harvest bubble
  spriteScale?: number; // Custom visual footprint multiplier for landmark fidelity
  isRuralFarmstead?: boolean; // Rural Burrow building (never shows urban road warning)
  isFarmlandPlot?: boolean; // Unified 4-stage interactive farmland plot (Swipe-to-Plant & Swipe-to-Harvest)
  cropBedLiftRatio?: number; // Optional vertical lift fraction of drawH for elevated 3D planter crop beds
  cropBedSpreadScale?: number; // Optional inner soil-bed spread scale (0..1) for walled 3D planter boxes
  isAnimalPasturePlot?: boolean; // Unified connectable 2x2 animal pasture plot (Swipe-to-Stock & Swipe-to-Harvest)
  connectableGroup?: ConnectablePlotGroup; // Auto-merges shared wooden borders with same-group 2x2 neighbors
  workshopGroupId?: string; // Canon workshop recipe family ('molly_kitchen', 'knitting_loom', etc.)
  isThemeParkLegacy?: boolean; // Hidden theme-park coaster/ride/restroom legacy item
  yuleCollection?: YuleCollectionId; // Christmas × Harry Potter 11-collection sub-filter tag
}

export interface TileOverrideData {
  terrain?: TerrainType;
  path?: PathType;
  paidSickle?: number; // Exact Sickle spent placing a paid path (for fair 65% demolish refund)
  hasLitter?: boolean;
  elevation?: number; // 0..3
  coasterTrack?: boolean;
  zooFence?: boolean;
}

export interface TileCell {
  gx: number;
  gy: number;
  zoneId: ZoneId;
  terrain: TerrainType;
  path: PathType;
  elevation: number; // 0..3
  coasterTrack: boolean;
  zooFence: boolean;
  buildingUid: string | null;
  hasLitter: boolean; // Rác phép thuật / vũng bùa lỗi cần dọn
}

export interface CoasterTrackStats {
  tileCount: number;
  lengthMeters: number;
  maxDrop: number;
  turns: number;
  hasChainLift?: boolean;
  topSpeedKmh?: number;
  isClosedCircuit: boolean;
  excitement: number;
  intensity: number;
  nausea: number;
}

export interface PlacedBuilding {
  uid: string;
  itemId: string;
  gx: number;
  gy: number;
  rotation: 0 | 1 | 2 | 3;
  stars: number; // 1 to 5
  placedAt: number;
  constructEndsAt: number; // Date.now() timestamp when ready
  lastTickAt: number;
  storedSickle: number;
  storedXp: number;
  readyBubbles: number; // Number of cycles ready to harvest
  durability: number; // 0..100 for rides / containment wards
  isBrokenDown?: boolean; // V3 RCT Breakdown requiring Artificer or Reparo
  breakdownReason?: string;
  visitorsServed: number;
  customPrice?: number; // Player micro-adjusted ticket / shop price
  coasterStats?: CoasterTrackStats;
  // Creature specific
  creatureStage?: CreatureGrowthStage;
  creatureHunger?: number; // 0..100
  creatureHappiness?: number; // 0..100
  biomeScore?: number; // 0..100 Zoo Tycoon habitat suitability
  hasBabyOffspring?: boolean; // Unlocked when biomeScore >= 80
  feedCount?: number;
  isEscaped?: boolean;
  creatureNickname?: string; // Custom pet name in Magical Suitcase
  creatureBondXp?: number; // Bonding closeness XP
  creatureBondLevel?: number; // 1..10 Bond Rank
  creatureMorph?: CreatureMorphVariant; // 'normal' | 'mystic' | 'radiant'
  lastGroomedAt?: number;
  lastTrainedAt?: number;
  isIndestructible?: boolean;
  builtInSandbox?: boolean;
  /** Tổng số Sickle thực tế đã chi để xây & nâng cấp công trình này (0 cho ô khởi đầu/quà miễn phí/xây bằng Sao) */
  paidSickle?: number;
  constructionNotified?: boolean;
  awaitingUnveil?: boolean; // Chờ Lễ Cắt Băng Khánh Thành công trình mới xây xong
  buildReducedSec?: number; // Tổng số giây đã rút ngắn xây dựng nhờ thắng Minigame & Quiz Ngoại Ngữ
  // V6 Canon Farmstead 4-Stage Crops, Connectable Pastures & Workshop Production Queue
  cropId?: FarmCropId | null;
  cropPlantedAt?: number;
  cropReadyAt?: number;
  cropWateredBoost?: boolean;
  cropRotatedBonus?: boolean; // Mùa Vụ Vàng Luân Canh (+100% sản lượng khi đổi họ cây trồng)
  soilTier?: SoilFertilityTier; // Bậc đất màu mỡ vĩnh viễn của thửa ruộng (I..V)
  cropCompostBoost?: boolean; // Đã bón Phân Ủ Thảo Dược ở vụ hiện tại (+2 sản lượng & xoá mỏi đất)
  // V11 Grow a Garden on-plot mutations, weight & multi-harvest state
  cropVariant?: CropGrowthVariant;
  cropMutations?: CropEnvMutationId[];
  cropWeightKg?: number;
  cropBatchIndex?: number; // 0..maxBatches-1 cho cây đa thu hoạch
  cropFavoriteLock?: boolean; // Khóa yêu thích tránh gặt nhầm để nuôi thêm đột biến
  cropGeneBoost?: boolean; // Hạt ép từ Máy Ép Hạt Giống Harvest Moon (+15% cân nặng)
  pastureAnimalId?: PastureAnimalId | null;
  pastureStockedAt?: number;
  pastureReadyAt?: number;
  pasturePaidSickle?: number; // Exact Sickle spent stocking the current pasture animal (0 for free starter/tutorial gift)
  pastureFedBoost?: boolean;
  pastureGourmetBoost?: boolean; // Đã cho ăn Bữa Thượng Hạng từ nông sản ruộng (×2 sản lượng & +2 Phân Ủ)
  workshopQueue?: WorkshopQueueSlot[];
  /** Hay Day Machine Slots: số khay mở thêm trên xưởng bằng Sickle (0..3) */
  extraQueueSlots?: number;
  readyFarmGoods?: FarmGoodId[];
  readyFruitCrops?: FarmCropId[];
  lastPlantedCropId?: FarmCropId;
  orchardHarvestsUsed?: number;
  needsTreeRevival?: boolean;
  harvestCycleCount?: number; // Số lần đã thu hoạch / hoàn thành chu kỳ kinh tế (lần đầu = 1h, các lần sau nhân 2^n)
}

export interface BuildReductionResult {
  reducedSec: number;
  targetUid?: string;
  targetName?: string;
  remainAfterSec?: number;
  floorSec?: number;
  hitMinFloor?: boolean;
  allActiveAtFloor?: boolean;
  activeCount: number;
  /** HPVN: crops / animals / workshop jobs were shortened too (not only buildings) */
  ecoReduced?: boolean;
}

export interface GuestEntity {
  id: string;
  name: string;
  house: HouseName;
  gx: number;
  gy: number;
  targetGx: number;
  targetGy: number;
  facing: IsoDirection;
  speed: number;
  happiness: number;
  hunger: number;
  energy: number;
  bladder: number;
  galleons: number;
  hasWand: boolean;
  hasButterbeer: boolean;
  wearingHouseScarf: boolean;
  canaryTimer: number; // > 0 means transformed into a giant yellow canary!
  spellCooldown: number;
  flooCooldown?: number;
  isVip?: boolean;
  vipEmoji?: string;
  spellBeamTarget?: { gx: number; gy: number; timer: number };
  thought: string;
  thoughtIcon: string;
  state: 'walking' | 'queuing' | 'riding' | 'sitting';
  queueBuildingUid?: string;
  queueSlotIndex?: number;
  ridingTimer: number;
  sittingTimer: number;
  patrolCenter?: { gx: number; gy: number; radius: number };
}

export interface StaffEntity {
  id: string;
  role: 'caretaker' | 'artificer' | 'magizoologist' | 'auror' | 'house_elf';
  name: string;
  gx: number;
  gy: number;
  targetGx: number;
  targetGy: number;
  facing: IsoDirection;
  actionText: string;
  busyTimer: number;
  patrolZoneId?: ZoneId | 'all';
  patrolCenter?: { gx: number; gy: number; radius: number };
}

export type ValleyVillagerId =
  | 'molly'
  | 'arthur'
  | 'ron'
  | 'ginny'
  | 'hagrid'
  | 'hermione'
  | 'harry'
  | 'luna'
  | 'neville'
  | 'dobby';

export type VillagerEmoteKind = 'none' | 'cheer' | 'wave' | 'rain_huddle';

export interface ValleyVillagerEntity {
  id: ValleyVillagerId;
  nameVi: string;
  titleVi: string;
  idleSprite: string;
  walkSprite: string;
  gx: number;
  gy: number;
  targetGx: number;
  targetGy: number;
  facingLeft: boolean;
  state: 'walking' | 'admiring';
  pauseTimer: number;
  speed: number;
  moodBubble: string;
  bubbleTimer: number;
  greetCooldownSec: number;
  favoriteItemIds: string[];
  walkPhase: number;
  greetReactTimer?: number;
  tendingSpotTimer?: number;
  emoteKind?: VillagerEmoteKind;
  emoteTimer?: number;
}

export interface RibbonUnveilCelebration {
  uid: string;
  itemId: string;
  buildingName: string;
  gx: number;
  gy: number;
  speakerName: string;
  speakerEmoji: string;
  quoteVi: string;
  bonusSickle: number;
  bonusXp: number;
  feastPoints: number;
}

export interface HarvestFeastTierDef {
  tier: number; // 1..30
  pointsRequired: number;
  titleVi: string;
  icon: string;
  rewardSickle?: number;
  rewardXp?: number;
  rewardTimeSand?: number;
  rewardSeedCropId?: FarmCropId;
  rewardSeedQty?: number;
  rewardGoodId?: FarmGoodId;
  rewardGoodQty?: number;
  rewardMugglePlug?: number;
  rewardPhoenixTalisman?: number;
}

export interface HarvestFeastState {
  seasonCycle: number; // 1+ (prestigeable after claiming all 30 tiers)
  points: number;
  claimedTiers: number[]; // 1..30
  totalPointsAllTime: number;
  unveilsCompleted: number;
  /** Điểm tràn sau Bậc 30 dùng mở Rương Mùa Gặt Vô Tận (mỗi 250 🍁 = 1 rương) */
  endlessPoints?: number;
  endlessChestsClaimed?: number;
}

export interface EscapedCreatureEntity {
  id: string;
  buildingUid: string;
  species: 'niffler' | 'dragon' | 'hippogriff';
  name: string;
  gx: number;
  gy: number;
  vx: number;
  vy: number;
  stolenCoins: number;
}

export interface FloatingEffect {
  id: string;
  gx: number;
  gy: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
}

export interface FireworkBurst {
  id: string;
  gx: number;
  gy: number;
  zHeight: number;
  color: string;
  life: number;
  maxLife: number;
}

export const MAX_STAFF_PER_ROLE = 6;
export const MAX_RIDE_QUEUE = 8;

export type QuestObjectiveType =
  | 'build_item'
  | 'harvest_galleons'
  | 'serve_butterbeer'
  | 'sell_wands'
  | 'cast_spells'
  | 'feed_creatures'
  | 'upgrade_star'
  | 'unlock_zone'
  | 'reach_level'
  | 'place_paths'
  | 'win_minigame'
  | 'plant_crops'
  | 'water_crops'
  | 'harvest_crops'
  | 'harvest_pastures'
  | 'craft_workshop'
  | 'fulfill_owl_order'
  | 'sell_farm_trade'
  | 'load_river_boat'
  | 'catch_fish'
  | 'harvest_mutation'
  | 'harvest_giant'
  | 'mine_ore'
  | 'upgrade_tool'
  | 'win_contest'
  | 'ship_goods'
  | 'goddess_offering';

export type MinigameTrialKind = 'match3' | 'sudoku' | 'caro' | 'chess' | 'blocks' | 'jigsaw';

export interface PhoenixTalismanDailyUsageState {
  dayKey: string; // YYYY-MM-DD (không reset khi chơi lại/qua màn, chỉ mở lại khi sang ngày mới)
  usedByGame: Partial<Record<MinigameTrialKind, boolean>>;
}

export interface LevelTrialRequirement {
  kind: MinigameTrialKind;
  icon: string;
  shortVi: string;
  titleVi: string;
  descVi: string;
}

export interface QuestDef {
  id: string;
  kind: 'story' | 'owl_order' | 'daily' | 'garden';
  chapter?: number;
  giverName: string;
  giverTitle: string;
  giverEmoji: string;
  title: string;
  dialogue: string;
  objectiveType: QuestObjectiveType;
  targetId?: string;
  targetAmount: number;
  progress: number;
  rewardSickle: number;
  rewardXp: number;
  rewardTimeSand: number;
  rewardFarmXp?: number;
  rerollCooldownUntil?: number;
  completed: boolean;
  claimed: boolean;
}

export interface LevelRewardInfo {
  level: number;
  xpRequired: number;
  rewardSickle: number;
  rewardTimeSand: number;
  titleUnlock?: string;
  unlockedItemIds: string[];
  unlockedZoneId?: ZoneId;
  milestoneNote?: string;
  trialRequirement?: LevelTrialRequirement;
}

export interface OfflineReport {
  awaySeconds: number;
  galleonsEarned: number;
  xpEarned: number;
  buildingsFinished: number;
  houseElfAutoCollected: number;
}

export interface FinanceLedger {
  gateRevenue: number;
  ticketRevenue: number;
  shopRevenue: number;
  harvestRevenue: number;
  staffWagesPaid: number;
  constructionSpent: number;
}

export interface ExpressCargoCrate {
  id: string;
  goodId: CraftedGoodId;
  farmItemId?: FarmItemId;
  qtyRequired: number;
  fulfilled: boolean;
  rewardSickle: number;
  rewardXp: number;
  rewardTimeSand: number;
  helpRequestedAt?: number;
  helpedByNeighborName?: string;
  helpedByNeighborEmoji?: string;
}

export interface SupplyChainState {
  ingredients: Record<RawIngredientId, number>;
  goods: Record<CraftedGoodId, number>;
  activeBrew?: {
    goodId: CraftedGoodId;
    endsAt: number;
  } | null;
  butterbeerBoostEndsAt: number; // +100% shop income while active
  felixBoostEndsAt: number; // +35% card chance & +25% XP while active
  cargoTrainIndex: number;
  cargoCrates: ExpressCargoCrate[];
  boatArrivedAt?: number; // Thời điểm chuyến Tàu Sông Ottery cập bến (cửa sổ thưởng xuất bến sớm 2 giờ)
  lastHerbPlotHarvestAt: number;
  brewCompletedCount?: number; // Số mẻ nấu đã hoàn thành (lần đầu = 1h, các lần sau tăng theo cấp số nhân)
  dailyNpcCargoHelpDayKey?: string; // 1 lần/ngày Bác Hagrid đóng hộ 1 kiện tàu khi chưa có bạn bè
}

export interface ActiveVipVisit {
  vipId: string;
  name: string;
  title: string;
  emoji: string;
  guestId: string;
  goalLabel: string;
  endsAt: number;
  satisfiedScore: number; // 0..100
}

export interface SuitcaseSanctuaryState {
  discoveredMorphs: string[]; // Format: `${itemId}:${morph}`
  activeIncubation?: {
    habitatUid: string;
    itemId: string;
    boostedWithStarlight: boolean;
    startedAt: number;
    endsAt: number;
  } | null;
  activeExpedition?: {
    habitatUid: string;
    expeditionId: SuitcaseExpeditionId;
    startedAt: number;
    endsAt: number;
  } | null;
  totalGrooms: number;
  totalExpeditions: number;
  totalMorphsHatched: number;
  activeRoamingPetId?: string | null;
  lastRoamingPetGiftAt?: number;
}

export type Match3BoosterId = 'reparo_hammer' | 'row_col_cannon' | 'alohomora_shuffle';

export type PuzzleArcadeMode = 'sudoku' | 'caro' | 'chess' | 'blocks' | 'jigsaw';

export const ACTIVE_MINIGAME_RESUME_KEY = 'hangsoc_active_minigame_modal_v1';

export interface ActiveMinigameResumeRecord {
  dialog: 'puzzleArcade' | 'match3';
  mode: PuzzleArcadeMode | 'match3';
  stage: number;
  savedAt: number;
}

export interface SavedSudokuUndoItem {
  grid: number[][];
  notes: number[][];
  selected: { r: number; c: number } | null;
}

export interface SavedSudokuSession {
  stage: number;
  solution: number[][];
  initialGiven: boolean[][];
  given: boolean[][];
  grid: number[][];
  notes: number[][];
  mistakesCount: number;
  maxMistakes: number;
  freeHintsLeft: number;
  paidHintsLeft: number;
  paidHintsBought?: number;
  talismanUsed: boolean;
  pencilMode: boolean;
  eraseMode: boolean;
  selected: { r: number; c: number } | null;
  highlightDigit: number;
  elapsedSec: number;
  status: 'playing' | 'lost';
  editHistory: Array<{ r: number; c: number }>;
  undoStack: SavedSudokuUndoItem[];
  companionCharge?: number;
  snackPieUsed?: boolean;
  /** Ghim ID bức tranh sơn dầu đang ghép dở (khi đã khoá >= 1 mảnh) để tải lại không đổi tranh. */
  lockedArtworkId?: string;
  savedAt: number;
}

export interface SavedCaroSession {
  stage: number;
  grid: Array<Array<0 | 1 | 2 | 3>>;
  moveHistory: Array<{ r: number; c: number; stone: 1 | 2 }>;
  initialHistoryLen: number;
  runeSealCount: number;
  winningLine: Array<{ r: number; c: number }> | null;
  hintCell: { r: number; c: number } | null;
  freeUndosLeft: number;
  paidUndosLeft: number;
  paidUndosBought?: number;
  freeHintsLeft: number;
  paidHintsLeft: number;
  paidHintsBought?: number;
  talismanUsed: boolean;
  status: 'playing' | 'ai_thinking' | 'lost' | 'draw';
  companionCharge?: number;
  snackPieUsed?: boolean;
  /** Ghim ID bức tranh sơn dầu đang ghép dở (khi đã khoá >= 1 mảnh) để tải lại không đổi tranh. */
  lockedArtworkId?: string;
  savedAt: number;
}

export interface SavedChessPiece {
  color: 'w' | 'b';
  type: 'p' | 'n' | 'b' | 'r' | 'q' | 'k';
}

export interface SavedChessCastling {
  wK: boolean;
  wQ: boolean;
  bK: boolean;
  bQ: boolean;
}

export interface SavedChessHistoryItem {
  board: Array<Array<SavedChessPiece | null>>;
  turn: 'w' | 'b';
  castling: SavedChessCastling;
  enPassant: { r: number; c: number } | null;
  capturedByWhite: Array<'p' | 'n' | 'b' | 'r' | 'q' | 'k'>;
  capturedByBlack: Array<'p' | 'n' | 'b' | 'r' | 'q' | 'k'>;
  lastMove: { fromR: number; fromC: number; toR: number; toC: number } | null;
  halfMoveClock: number;
}

export interface SavedChessSession {
  stage: number;
  subMode: 'tactics' | 'match';
  loadedFen: string;
  board: Array<Array<SavedChessPiece | null>>;
  turn: 'w' | 'b';
  castling: SavedChessCastling;
  enPassant: { r: number; c: number } | null;
  capturedByWhite: Array<'p' | 'n' | 'b' | 'r' | 'q' | 'k'>;
  capturedByBlack: Array<'p' | 'n' | 'b' | 'r' | 'q' | 'k'>;
  lastMove: { fromR: number; fromC: number; toR: number; toC: number } | null;
  hintMove: { fromR: number; fromC: number; toR: number; toC: number } | null;
  selected: { r: number; c: number } | null;
  halfMoveClock: number;
  moveCount: number;
  freeUndosLeft: number;
  paidUndosLeft: number;
  paidUndosBought?: number;
  freeHintsLeft: number;
  paidAssistsLeft: number;
  paidAssistsBought?: number;
  talismanUsed: boolean;
  status: 'playing' | 'ai_thinking' | 'lost' | 'draw';
  history: SavedChessHistoryItem[];
  companionCharge?: number;
  snackPieUsed?: boolean;
  /** Ghim ID bức tranh sơn dầu đang ghép dở (khi đã khoá >= 1 mảnh) để tải lại không đổi tranh. */
  lockedArtworkId?: string;
  savedAt: number;
}

export interface SavedOnetSession {
  stage: number;
  rows: number;
  cols: number;
  grid: Array<Array<string | null>>;
  selected: { r: number; c: number } | null;
  hintPair: [{ r: number; c: number }, { r: number; c: number }] | null;
  hintPath: Array<{ r: number; c: number }> | null;
  matchedPairs: number;
  combo: number;
  maxCombo: number;
  score: number;
  movesAttempted: number;
  autoShufflesCount: number;
  lives: number;
  freeHintsLeft: number;
  paidHintsLeft: number;
  paidHintsBought?: number;
  paidShufflesLeft: number;
  paidShufflesBought?: number;
  talismanUsed: boolean;
  timeLimitSec?: number;
  timeRemainingSec?: number;
  lossReason?: 'deadlock' | 'timeout' | null;
  status: 'playing' | 'lost';
  companionCharge?: number;
  snackPieUsed?: boolean;
  /** Ghim ID bức tranh sơn dầu đang ghép dở (khi đã khoá >= 1 mảnh) để tải lại không đổi tranh. */
  lockedArtworkId?: string;
  savedAt: number;
}

export interface SavedMatch3Piece {
  color: number;
  special:
    | 'firecracker'
    | 'bomb'
    | 'dynamite'
    | 'tnt'
    | 'striped_h'
    | 'striped_v'
    | 'wrapped'
    | 'seeker'
    | 'color_bomb'
    | null;
  blocker: 'swirl' | null;
  isIngredient: boolean;
  bombTimer: number | null;
  hasKey: boolean;
  primedWrapped: boolean;
  primedMega: boolean;
}

export interface SavedMatch3Session {
  levelId: number;
  size: number;
  house: 'gryffindor' | 'slytherin' | 'ravenclaw' | 'hufflepuff';
  mask: number[][];
  jelly: number[][];
  ice: number[][];
  frosting: number[][];
  chocolate: number[][];
  cauldron: number[][];
  cauldronCharge: number[][];
  lockGrid: number[][];
  petrify: number[][];
  dementor: number[][];
  dementorCharge: number[][];
  decree: number[][];
  fiendfyre: number[][];
  horcrux: number[][];
  grid: Array<Array<SavedMatch3Piece | null>>;
  ingredientsCollected: number;
  ingredientsSpawned: number;
  pendingBombSpawns: number;
  bossHp: number;
  bossDefeated: boolean;
  bossEnraged: boolean;
  pendingBossEnrageBurst: boolean;
  bossEffectiveCastInterval: number;
  patronusCharge: number;
  rainbowCharge?: number;
  pendingRainbowSpawns?: number;
  superRainbow?: boolean;
  score: number;
  movesLeft: number;
  movesUsed: number;
  talismanUsed: boolean;
  status: 'playing' | 'out_of_moves';
  failReason: 'moves' | 'bomb' | null;
  collected: Record<string, number>;
  specialStats: {
    striped: number;
    wrapped: number;
    seeker: number;
    color_bomb: number;
  };
  movesMadeThisAttempt: number;
  stageBoosterPurchases?: Partial<Record<Match3BoosterId, number>>;
  stageExtraMovesPurchases?: number;
  companionCharge?: number;
  snackPieUsed?: boolean;
  /** Ghim ID bức tranh sơn dầu đang ghép dở (khi đã khoá >= 1 mảnh) để tải lại không đổi tranh. */
  lockedArtworkId?: string;
  savedAt: number;
}

export type JigsawTrayFilter = 'all' | 'edges' | 'q0' | 'q1' | 'q2' | 'q3';

export type JigsawArtStyle =
  | 'oil_twilight_castle'
  | 'oil_candlelight_hall'
  | 'oil_pastoral_valley'
  | 'oil_nocturne_moon'
  | 'oil_winter_impasto'
  | 'oil_epic_romantic'
  | 'oil_flemish_stilllife'
  | 'oil_oldtown_gaslight';

export interface SavedJigsawSession {
  stage: number;
  seed: number;
  rows: number;
  cols: number;
  timeLimitSec: number;
  timeRemainingSec: number;
  /** Bitset Base64 nén trạng thái đã khoá của tối đa 2.000 mảnh (chỉ ~336 ký tự) */
  placedBitsetB64: string;
  /** Các cụm mảnh rời đang đặt trên mặt bàn: [rootIdx, normX1000, normY1000, memberIndices] */
  looseClusters: Array<[number, number, number, number[]]>;
  trayFilter: JigsawTrayFilter;
  movesCount: number;
  combo: number;
  maxCombo: number;
  score: number;
  freeHintsLeft: number;
  paidHintsLeft: number;
  paidHintsBought?: number;
  talismanUsed: boolean;
  lossReason?: 'timeout' | null;
  status: 'playing' | 'lost';
  companionCharge?: number;
  snackPieUsed?: boolean;
  /** Ghim ID bức tranh sơn dầu đang ghép dở (khi đã khoá >= 1 mảnh) để tải lại không đổi tranh. */
  lockedArtworkId?: string;
  savedAt: number;
}

export interface SavedMinesweeperSession {
  v: 1;
  stage: number;
  rows: number;
  cols: number;
  totalMines: number;
  minesGenerated: boolean;
  mineIndices: number[];
  revealedIndices: number[];
  flaggedIndices: number[];
  defusedIndices: number[];
  shieldsLeft: number;
  explodedIndex: number | null;
  flagMode: boolean;
  movesCount: number;
  elapsedSec?: number;
  freeHintsLeft: number;
  paidHintsLeft: number;
  paidHintsBought?: number;
  talismanUsed: boolean;
  status: 'playing' | 'won' | 'lost';
  companionCharge?: number;
  snackPieUsed?: boolean;
}

export type FishWeaponId =
  | 'normal'
  | 'trident_spread'
  | 'chain_lightning'
  | 'piercing_lance'
  | 'vortex_bomb'
  | 'rapid_frost';

export interface SavedFishShooterSession {
  v: 1;
  stage: number;
  score: number;
  targetScore: number;
  ammo: number;
  cannonTier: 1 | 2 | 3;
  remainingSec: number;
  timeLimitSec: number;
  combo: number;
  maxCombo: number;
  caughtCount: number;
  shotsFired: number;
  freeSkillsLeft: number;
  paidSkillsLeft: number;
  paidSkillsBought?: number;
  freezeTimer: number;
  talismanUsed: boolean;
  status: 'playing' | 'won' | 'lost';
  autoFire?: boolean;
  activeWeapon?: FishWeaponId;
  activeWeaponTimer?: number;
  missionProgress?: number[];
  companionCharge?: number;
  snackPieUsed?: boolean;
}

export interface PuzzleArcadeState {
  arcadeDisciplineRev?: number;
  activeMode: PuzzleArcadeMode;
  sudokuStage: number;
  caroStage: number;
  chessStage: number;
  jigsawStage: number;
  blockStage: number;
  tileStage: number;
  sudokuCleared?: number;
  caroCleared?: number;
  chessCleared?: number;
  jigsawCleared?: number;
  blockCleared?: number;
  featuredWinsCount?: number;
  restoredPaintings: string[];
  totalPuzzlesSolved: number;
  sudokuSession?: SavedSudokuSession | null;
  caroSession?: SavedCaroSession | null;
  chessSession?: SavedChessSession | null;
  minesSession?: SavedMinesweeperSession | null;
  fishingSession?: SavedFishShooterSession | null;
  onetSession?: SavedOnetSession | null;
  jigsawSession?: SavedJigsawSession | null;
  /** Bộ lọc trường phái tranh sơn dầu cổ điển (undefined = Trộn cả 8 trường phái mặc định). */
  jigsawPreferredStyles?: JigsawArtStyle[];
}

export type BonusArcadeGameId = 'block_blast' | 'pvz' | 'bubble_shooter';

export interface BonusArcadeGameRecord {
  unlockedStage: number; // >= 1
  clearedStages: number; // >= 0
  highestVerifiedStage?: number; // >= 0, only bumped by verified victory (never by 'score' sync)
  bestScore: number;     // >= 0
  bestCombo: number;     // max combo / max wave
  winsCount: number;     // total victories / milestones claimed
  lastPlayedAt?: number;
}

export type BonusArcadeState = Record<BonusArcadeGameId, BonusArcadeGameRecord>;

export interface Match3ProgressionState {
  stars: number; // 🌟 Sao Phép Thuật (Gardenscapes / Royal Match central progression currency)
  totalStarsEarned: number;
  currentLevel: number; // Tower Stage 1 -> 7777
  maxClearedLevel?: number; // Highest cleared Match-3 stage (0 -> 7777)
  winStreak: number; // 0..3+ Butler Gift pre-level power-up streak
  hearts: number; // 0..5 ❤️ Lives
  nextHeartAt: number; // Timestamp ms when next heart regenerates (0 when full)
  boosters: Record<Match3BoosterId, number>;
  levelsWon: number;
  activeSession?: SavedMatch3Session | null;
}

export type LeaderboardGameId =
  | 'match3'
  | 'caro'
  | 'sudoku'
  | 'chess'
  | 'blocks'
  | 'jigsaw'
  | 'block_blast'
  | 'pvz'
  | 'bubble_shooter'
  | 'farm'
  | 'seedquiz';

export type LeaderboardScope = 'valley' | 'overall' | 'friends' | 'personal';

export interface LeaderboardRankChange {
  gameId: LeaderboardGameId;
  previousRank: number;
  newRank: number;
  rankUpBy: number;
  totalEntries: number;
  playerHouse?: HouseName;
  houseRank?: number;
}

export interface MinigameWeeklyProgress {
  weekKey: string; // Mã tuần khớp Cúp Nhà (VD '2026-W48')
  stagesCleared: number; // Số màn vượt mới trong tuần (reset về 0 mỗi tuần mới)
  weightedScore: number; // Điểm tuần Cách A theo khung độ khó màn (20/25/30/35 đ/màn)
  wins: number; // Số trận thắng trong tuần
  bestStreak: number; // Chuỗi thắng cao nhất trong tuần
  bestSessionScore: number; // Điểm ván cao nhất trong tuần
  updatedAt: number;
}

export interface MinigamePersonalRecord {
  bestStage: number; // Highest cleared stage (0..7777), or combined mastery (0..500) for seedquiz
  highScore: number; // Best rating / cumulative score in this discipline
  bestSessionScore: number; // Best single-match score (or best streak score)
  totalWins: number; // Total victories / correct spell incantations in this discipline
  bestStreak: number; // Highest streak achieved in this discipline
  bestEfficiency?: number; // Fewest turns (caro/chess), fewest mistakes (sudoku), max lines (blocks), or mastered Box-5 words (seedquiz)
  lastRankValley?: number;
  updatedAt: number;
  /** Tiến độ cá nhân theo từng tuần, tự reset về 0 khi sang tuần Cúp Nhà mới */
  weekly?: MinigameWeeklyProgress;
}

export interface MinigameLeaderboardState {
  playerHouse?: HouseName;
  playerHouseExplicit?: boolean;
  playerHouseLockedByServer?: boolean;
  includeSeededRivals?: boolean;
  /** Mã tuần Cúp Nhà gần nhất đã đồng bộ cho BXH cá nhân tuần */
  activeWeekKey?: string;
  records: Record<LeaderboardGameId, MinigamePersonalRecord>;
}

export type NeighborPresetNoteId =
  | 'bountiful_harvest'
  | 'cozy_hearth'
  | 'sweet_bakery'
  | 'lucky_stars'
  | 'owl_greetings';

export type NeighborGardenHelpKind = 'water_crop' | 'tend_yard' | 'stoke_workshop';

export interface NeighborOwlHelpCrate {
  id: string;
  senderName: string;
  itemId: FarmItemId;
  qty: number;
  rewardSickle: number;
  rewardXp: number;
  rewardTokens: number;
  fulfilledByPlayerToday?: boolean;
}

export interface NeighborMinigameSos {
  kind: MinigameTrialKind;
  stage: number;
  noteVi: string;
  rescuedToday?: boolean;
}

export interface NeighborHelpedBuildingMark {
  buildingUid: string;
  kind: NeighborGardenHelpKind;
  helperName: string;
  noteId?: NeighborPresetNoteId;
  noteText: string;
  helpedAt: number;
}

export interface VerifiedRealPlayerProfile {
  userId: string;
  friendCode: string;
  name: string;
  parkName: string;
  level: number;
  house: HouseName;
  avatarEmoji?: string;
  avatarUrl?: string;
  bioVi?: string;
  buildings?: PlacedBuilding[];
  tileOverrides?: Record<string, TileOverrideData>;
  unlockedZones?: ZoneId[];
  scene?: {
    weather?: string;
    atmosphere?: string;
    event?: string;
  };
  updatedAt?: number;
}

export interface FlooVisitDirectoryRow {
  uid: string;
  friendCode?: string;
  username: string;
  parkName?: string;
  house?: HouseName;
  avatarEmoji?: string;
  avatarUrl?: string;
  level: number;
  growing: number;
  helped?: boolean;
  hostHelpsLeft?: number;
  fire?: {
    mode: string;
    since: number;
    until: number;
    burned?: number;
  } | null;
  scene?: {
    weather?: string;
    atmosphere?: string;
    event?: string;
  };
  rawClientSave?: Record<string, unknown>;
  updatedAt?: number;
}

export interface HonorGardenTourDef {
  id: string;
  ownerName: string;
  titleVi: string;
  keeperTitleVi: string;
  avatarEmoji: string;
  house: HouseName;
  level: number;
  atmosphere: TimeOverride;
  weather: WeatherOverride;
  descVi: string;
}

export interface NeighborProfileState {
  id: string;
  remoteUserId?: string;
  isVerifiedPlayer?: boolean;
  friendCode: string;
  name: string;
  titleVi: string;
  parkName: string;
  avatarEmoji: string;
  avatarUrl?: string;
  portraitSprite?: string;
  house: HouseName;
  level: number;
  likesCount: number;
  isCanonPreset?: boolean;
  bioVi: string;
  valleyBuildings?: PlacedBuilding[];
  valleyTileOverrides?: Record<string, TileOverrideData>;
  valleyUnlockedZones?: ZoneId[];
  // Floo Portal directory live metadata (`hagridfarm` style)
  growingCount?: number;
  helpedViaFlooToday?: boolean;
  hostHelpsLeft?: number;
  fireUntilMs?: number | null;
  scene?: {
    weather?: string;
    atmosphere?: string;
    event?: string;
  };
  // Daily interactive states on this neighbor's farm (reset at 00:00 local)
  helpedMarksToday: NeighborHelpedBuildingMark[];
  owlHelpCrates: NeighborOwlHelpCrate[];
  minigameSos: NeighborMinigameSos | null;
  mysteryGiftGx: number;
  mysteryGiftGy: number;
}

export interface HomeOwlLanternMark {
  id: string;
  buildingUid: string;
  helperId: string;
  helperName: string;
  helperEmoji: string;
  helperAvatarUrl?: string;
  kind: NeighborGardenHelpKind;
  noteVi: string;
  createdAt: number;
}

export interface PlayerMinigameSosState {
  id: string;
  kind: MinigameTrialKind;
  stage: number;
  requestedAt: number;
  rescuedAt?: number; // Timestamp when neighbor completes rescue (ready to claim!)
  rescuerId?: string;
  rescuerName?: string;
  rescuerEmoji?: string;
  rescuerNoteVi?: string;
  ghostReplaySummaryVi?: string;
  ghostReplayMoves?: string[];
  claimed?: boolean;
}

export type CropFamily = 'grain' | 'produce' | 'flower' | 'magical';

export type SoilFertilityTier = 1 | 2 | 3 | 4 | 5;

export interface PlotSoilStateEntry {
  lastFamily: CropFamily;
  fatigueStep: number;
  soilTier?: SoilFertilityTier;
  updatedAt: number;
}

export type MarketFairDealKind = 'bulk_buyout' | 'seed_barter' | 'artisan_plug';

export interface MarketFairDeal {
  id: string;
  kind: MarketFairDealKind;
  merchantName: string;
  merchantEmoji: string;
  inputItemId: FarmItemId;
  inputQty: number;
  rewardSickle: number;
  rewardXp: number;
  rewardCompost?: number;
  rewardSeedCropId?: FarmCropId;
  rewardSeedQty?: number;
  rewardMorningDew?: number;
  rewardMugglePlug?: number;
  rewardTimeSand?: number;
  rewardFeastPoints?: number;
  claimed?: boolean;
}

export interface HogsmeadeMarketFairState {
  dayKey: string;
  spotlightCropId: FarmCropId;
  spotlightGoodId: FarmGoodId;
  spotlightLotsSold: number;
  rerollsUsed: number;
  seedOffset: number;
  deals: MarketFairDeal[];
}

export type LayoutPresetId = 'layout_1' | 'layout_2' | 'layout_3';

export interface LayoutPresetEntry {
  id: LayoutPresetId;
  label: string;
  savedAt: number;
  placements: Array<{
    uid: string;
    itemId: string;
    gx: number;
    gy: number;
    rotation: 0 | 1 | 2 | 3;
  }>;
  pathMap?: Record<string, PathType>;
}

export interface PlayerOwlCrateHelpRequest {
  orderId: string;
  reqIndex: number;
  itemId: FarmItemId;
  qty: number;
  requestedAt: number;
  fulfilledAt?: number;
  helperName?: string;
  helperEmoji?: string;
}

export interface NeighborSocialLogEntry {
  id: string;
  timestamp: number;
  icon: string;
  textVi: string;
}

export interface MinigameRescueContext {
  neighborId: string;
  neighborName: string;
  neighborEmoji: string;
  kind: MinigameTrialKind;
  stage: number;
}

export type PostcardFrameThemeId = 'classic_burrow' | 'starry_hogwarts' | 'festive_lantern';

export interface CoopSupplyCrateState {
  weekKey: string;
  contributedPoints: number;
  playerContributedToday: number;
  lastContributeDayKey?: string;
  claimedMilestones: number[];
}

export interface HomeVisitorMysteryGift {
  id: string;
  senderName: string;
  senderEmoji: string;
  gx: number;
  gy: number;
  createdAt: number;
}

export interface NeighborSocialState {
  playerFriendCode: string;
  playerDisplayName?: string;
  playerAvatarUrl?: string;
  selectedPresetNoteId: NeighborPresetNoteId;
  friendshipTokens: number; // 🍀 Huy Hiệu Tình Bạn (10 -> Mở Rương Quà Tình Bạn)
  chestsOpened: number;
  heartsReceivedCount: number;
  lastSocialResetKey: string; // YYYY-MM-DD local date (00:00 reset)
  dailyRescuesGivenIds: string[]; // Max 5 friends/day, strictly 1/friend/day
  dailyRescuesReceivedCount: number; // Max 5 rescues received/day
  dailyLikedNeighborIds: string[]; // 1 like/friend/day
  dailyMysteryClaimedIds: string[]; // 1 mystery basket/friend/day
  dailyMysterySentIds?: string[]; // 1 mystery gift placed on friend's farm/day
  dailyOwlHelpRequestedCount: number; // Max 5 owl crate help calls/day
  dailyGardenHelpsCount?: number; // Max 5 garden helps/day across all friends
  dailyHomeLanternsClaimedCount?: number; // Max 5 home lantern helps received/claimed per day
  dailyHonorTourClaimed?: boolean; // 1x/day inspiration gift from touring an Honor Garden
  flooShareRewardDay?: string; // HPVN: VN day the postcard gift was last paid
  dailyFlooShareClaimed?: boolean; // 1x/day gift from sharing/saving a Valley Postcard to Floo
  lastSeenHelperAt?: number; // Latest helper notification timestamp shown as toast
  postcardTheme?: PostcardFrameThemeId;
  coopSupplyCrate?: CoopSupplyCrateState;
  homeVisitorGifts?: HomeVisitorMysteryGift[];
  neighbors: NeighborProfileState[];
  homeLanternMarks: HomeOwlLanternMark[];
  playerMinigameSos: PlayerMinigameSosState | null;
  playerOwlHelpRequests: PlayerOwlCrateHelpRequest[];
  activityLog: NeighborSocialLogEntry[];
}

export type AchievementCategory =
  | 'farm'
  | 'building'
  | 'puzzle'
  | 'language'
  | 'social'
  | 'collection';

export interface AchievementProgressEntry {
  unlockedAt?: number;
  claimedAt?: number;
  notifiedAt?: number;
}

export interface NpcFriendshipEntry {
  villagerId: ValleyVillagerId;
  level: number; // 1..10
  xp: number;
  lastTalkedDayKey?: string;
  lastGiftedDayKey?: string;
  claimedMilestones?: number[];
}

export interface SeasonalFestivalProgressState {
  claimedTaskIds: string[];
  lastLiXiClaimDayKey?: string;
}

export type AlmanacChapterId = 'crops' | 'artisan' | 'creatures' | 'keepsakes';

export interface CollectionAlmanacState {
  claimedChapters: AlmanacChapterId[];
  claimedGrandTrophy?: boolean;
  claimedDecoSets?: string[];
}

export interface CountyFairBasket {
  id: string;
  slotIndex: 0 | 1 | 2;
  titleVi: string;
  emoji: string;
  itemId: FarmItemId;
  qty: number;
  rewardRibbons: number;
  rewardSickle: number;
  rewardXp: number;
  fulfilled: boolean;
}

export interface CountyFairState {
  dayKey: string;
  dailyRibbons: number;
  claimedRibbonTiers: number[];
  baskets: CountyFairBasket[];
  calendarStamps: number;
  dailyStampedDayKey?: string;
  claimedStampMilestones: number[];
  totalBasketsFulfilled?: number;
  stampCycleCount?: number;
}

export type MultitaskTaskKind =
  | 'harvest_crop'
  | 'water_crop'
  | 'pasture_feed'
  | 'workshop_craft'
  | 'chain_craft'
  | 'owl_order'
  | 'visitor_sale'
  | 'stand_claim';

export interface MultitaskBoardSlot {
  slotIndex: 0 | 1 | 2 | 3;
  id: string;
  kind: MultitaskTaskKind;
  titleVi: string;
  emoji: string;
  target: number;
  progress: number;
  rewardRibbons: number;
  rewardSickle: number;
  rewardXp: number;
  trashedUntilAt?: number;
}

export type FarmScoreActionKind =
  | 'harvest_crop'
  | 'water_crop'
  | 'pasture_feed'
  | 'pasture_harvest'
  | 'fruit_tree_revive'
  | 'workshop_batch'
  | 'owl_order'
  | 'visitor_sale'
  | 'roadside_sale'
  | 'cargo_crate'
  | 'cargo_depart'
  | 'county_fair_basket'
  | 'multitask_claim'
  | 'derby_task'
  | 'building_unveil'
  | 'neighbor_help'
  | 'garden_quest'
  | 'grow_garden_trophy'
  | 'fishing_catch'
  | 'sea_harvest'
  | 'mine_ore'
  | 'tool_forge'
  | 'shipping_bin'
  | 'goddess_and_seed_maker'
  | 'harvest_contest';

export interface FarmScoreRecentEntry {
  kind: FarmScoreActionKind;
  points: number;
  labelVi: string;
  at: number;
}

export interface FarmScoreState {
  /** Tổng Mốc Vụ Mùa đã vượt tích luỹ mọi thời đại (0..7777 — tương đương bestStage của 6 mini-game) */
  clearedMilestones: number;
  /** Điểm Mùa Vụ đang tích luỹ trong Mốc hiện tại (0 .. ngưỡng - 1) */
  milestoneXp: number;
  /** Tổng Điểm Mùa Vụ tích luỹ mọi thời đại */
  totalSeasonXp: number;
  /** Tổng số thao tác nông trại đã ghi nhận */
  totalActions: number;
  /** Mã tuần Cúp Nhà đang hoạt động (VD '2026-W48') */
  weeklyWeekKey: string;
  /** Số Mốc Vụ Mùa vượt mới trong tuần (tự reset 0 mỗi tuần 17:00 T6) */
  weeklyMilestonesCleared: number;
  /** Điểm Tuần Cách A (20/25/30/35 đ/mốc theo khung độ khó mốc, tự reset 0 mỗi tuần) */
  weeklyWeightedScore: number;
  /** Tổng Điểm Mùa Vụ tích trong tuần hiện tại */
  weeklySeasonXp: number;
  /** Số thao tác nông trại trong tuần hiện tại */
  weeklyActions: number;
  /** Số ngày chơi nông trại liên tiếp */
  streakDays: number;
  /** Ngày lịch Việt Nam gần nhất có hoạt động nông trại (YYYY-MM-DD) */
  lastActiveDayKey?: string;
  /** Ngày lịch Việt Nam của Quỹ Thương Vụ Ngày hiện tại (YYYY-MM-DD, lưu bền qua F5) */
  dailyCommerceDayKey?: string;
  /** Số XP Thương Vụ đã tích trong ngày VN hiện tại (0..FARM_DAILY_COMMERCE_XP_CAP) */
  dailyCommerceXp?: number;
  /** Trần con XP theo từng nguồn thương vụ trong ngày VN hiện tại (lưu bền qua F5, thay thế WeakMap RAM) */
  dailyKindXp?: Partial<Record<FarmScoreActionKind, number>>;
  /** Tổng XP từ Trụ cột 1 — Nhiệm Vụ Derby trong tuần hiện tại (không chịu trần ngày) */
  weeklyDerbyXp?: number;
  /** Tổng XP từ Trụ cột 2 — Thương Vụ Xuất Hàng & hoạt động giá trị trong tuần hiện tại */
  weeklyCommerceXp?: number;
  /** Danh Vọng: tổng số chuyến Tàu Tốc Hành xuất bến sớm tích luỹ mọi thời đại */
  earlyBoatDepartures?: number;
  /** Danh Vọng: tổng số lượt giúp vườn hàng xóm tích luỹ mọi thời đại */
  totalNeighborHelps?: number;
  /** Thời điểm cập nhật gần nhất (epoch ms) */
  updatedAt: number;
  /** Tối đa 6 bản ghi hành động cộng điểm gần nhất */
  recentLog?: FarmScoreRecentEntry[];
}

export interface MultitaskEventBoardState {
  dayKey: string;
  seedOffset: number;
  completedCount: number;
  /** Số việc Đa Nhiệm đã nhận thưởng trong ngày VN (`dayKey`), tối đa MULTITASK_DAILY_LIMIT (15/ngày) */
  dailyCompletedCount?: number;
  slots: MultitaskBoardSlot[];
}

export type StarAlchemyRecipeId =
  | 'star_to_compost'
  | 'star_to_dew'
  | 'star_to_sand'
  | 'star_to_phoenix';

export interface StarAlchemyDailyState {
  dayKey: string; // Vietnam YYYY-MM-DD
  counts: Partial<Record<StarAlchemyRecipeId, number>>;
  totalStarsSpent?: number;
}

export type SaveSlotId = 'slot_1' | 'slot_2' | 'slot_3' | 'autosave';

export interface RetentionNarrativeState {
  schemaVersion: number;
  achievements: Record<string, AchievementProgressEntry>;
  pendingToasts: string[];
  npcFriendship: Record<string, NpcFriendshipEntry>;
  unlockedStoryChapters: string[];
  claimedLoginDays: number[]; // [1..7]
  lastLoginClaimDayKey?: string;
  activeSaveSlotId: SaveSlotId;
}

export interface YuleEventState {
  schemaVersion: number;
  claimedMainDays: number[];
  claimedSideTaskIds: string[];
  unlockedAssetIds: string[];
  purchasedAssetIds: string[];
}

export interface GameState {
  /** HPVN: the mini-game dialog open at the last save (reopened after a reload) */
  activeMinigameResume?: ActiveMinigameResumeRecord;
  /** HPVN: the last server inbox entry (helps from other members) this save has applied */
  hpvnInboxSeq?: number;
  /** HPVN: the one-time «lương phụ tá» explanation toast was shown */
  wageToastShown?: boolean;
  /** HPVN: owl-order rerolls used on the current VN day */
  owlRerollDaily?: { dayKey: string; count: number };
  /** HPVN: rewarded correct quiz answers on the current VN day (cap per day) */
  quizRewardDaily?: { dayKey: string; count: number };
  /** HPVN: building types (itemId) whose ribbon-cut reward was already paid on this farm */
  ribbonPaidItems?: string[];
  version: number;
  parkName: string;
  level: number;
  xp: number;
  galleons: number;
  timeSand: number; // Cát Xoay Thời Gian (Time-Turner charges)
  sandboxMode: boolean;
  sandboxTainted?: boolean; // Đánh dấu vĩnh viễn hồ sơ từng bật Sandbox (chặn đẩy lên Cloud/BXH)
  parkEntryFee: number; // 0..50 Sickle gate fee
  unlockedZones: ZoneId[];
  buildings: PlacedBuilding[];
  /** Bảo toàn công trình từ bản mở rộng mới hơn khi mở trên tab/thiết bị cache cũ */
  unknownBuildings?: PlacedBuilding[];
  tileOverrides: Record<string, TileOverrideData>;
  storyQuestIndex: number;
  storyQuestProgress: Record<string, number>;
  storyClaimedIds: string[];
  owlQuests: QuestDef[];
  dailyQuests: QuestDef[];
  /** Chuỗi Nhiệm Vụ Làm Vườn Liên Hoàn (4 ô thuần nông trại, tối đa 15 việc/ngày VN) */
  gardenQuests?: QuestDef[];
  gardenQuestSeed?: number;
  gardenQuestsCompleted?: number;
  /** Bộ đếm lượt nhận thưởng Nhiệm Vụ Làm Vườn theo ngày VN (reset 00:00 giờ VN) */
  gardenQuestDaily?: { dayKey: string; claimedCount: number };
  lastDailyResetKey: string; // YYYY-MM-DD local date
  collectedCards: Record<string, number>; // Chocolate Frog Wizard Cards id -> count
  supply: SupplyChainState;
  farmBarn?: FarmBarnState;
  languageQuiz?: LanguageQuizState;
  neighborSocial?: NeighborSocialState;
  tutorial?: TutorialState;
  harvestFeast?: HarvestFeastState;
  minigameLeaderboard?: MinigameLeaderboardState;
  suitcase: SuitcaseSanctuaryState;
  match3: Match3ProgressionState;
  puzzleArcade: PuzzleArcadeState;
  bonusArcade?: BonusArcadeState;
  lastPlayedMinigame?: LeaderboardGameId;
  levelUpTrialCompletedLevel?: number;
  puzzleLevelWinsProgress?: number;
  /** XP tích luỹ hiện tại hướng tới Rương Mùa Gặt kế tiếp (mốc tăng dần theo cấp qua getFarmHarvestChestXp) */
  farmChestXp?: number;
  /** Tổng số Rương Mùa Gặt XP đã mở (dùng cho chu kỳ thưởng Bùa Trợ Lực mỗi 3 rương) */
  farmHarvestChestsTotal?: number;
  featuredStarClaimedLevel?: number;
  phoenixTalismans?: number; // 🔥 Bùa Hộ Mệnh Phượng Hoàng (earned via Owl Orders & Language Quiz, never via losing!)
  phoenixTalismanDaily?: PhoenixTalismanDailyUsageState; // Khóa cứng 1 lần/môn/ngày (tối đa 5 lần/ngày trên 5 môn khảo thí)
  quizTalismanProgress?: number; // 0..7 correct quiz answers toward next Phoenix Talisman
  quizStreakShields?: number; // 🛡️ Khiên Bảo Vệ Chuỗi Học Tập (nhận mỗi 10 lần thu hoạch nông trại, tối đa 3)
  /** Hay Day Wheating Bonus Drop: bộ đếm thu hoạch tích luỹ rơi vật phẩm hiếm (Phích Cắm, Phân Ủ, Sương Mai, Cát) */
  hayDayHarvestDropMeter?: number;
  hayDayHarvestDropsTotal?: number;
  /** Hay Day Machine Mastery: số mẻ đã chế biến xong theo nhóm xưởng (10->★1, 30->★2, 65->★3 nhanh -15%) */
  workshopMastery?: Record<string, number>;
  /** Hay Day Farm Visitors: 2 vị khách hàng xóm ghé cổng Hang Sóc hỏi mua nông sản trực tiếp */
  farmVisitors?: FarmVisitorOffer[];
  /** Hay Day Daily Dirt -> Nhật Báo Tiên Tri: 6 tin rao mua hàng làm mới mỗi 3 phút */
  dailyProphetNewspaper?: DailyProphetNewspaperState;
  /** Hệ thống tính điểm chơi Nông Trại theo Mốc Vụ Mùa (Môn #7 thống nhất Cúp Nhà & BXH như 6 mini-game) */
  farmScore?: FarmScoreState;
  /** Derby Nông Trại 4 Nhà theo tuần (Thứ Sáu 17:00 -> Thứ Sáu 16:00 VN, đồng hành Cúp 4 Nhà) */
  weeklyDerby?: WeeklyDerbyState;
  /** Hội Chợ Nông Sản Hằng Ngày (3 Giỏ Thu Hoạch, Ruy-băng 100/200/300 & Lịch Đóng Dấu 7 Ngày) */
  countyFair?: CountyFairState;
  /** Bảng Sự Kiện Đa Nhiệm 4 Ô chạy song song & đổi miễn phí 5 phút */
  multitaskBoard?: MultitaskEventBoardState;
  /** Đài Tinh Luyện Sao Phép Thuật cuối game (theo ngày Việt Nam) */
  starAlchemyDaily?: StarAlchemyDailyState;
  cropMastery?: Partial<Record<FarmCropId, number>>; // Account-bound harvests per crop (Tier I..V)
  plotSoilState?: Record<string, PlotSoilStateEntry>; // Persisted by "gx,gy" to prevent bulldoze-plot reset exploit
  herbalCompost?: number; // 🌿 Phân Ủ Thảo Dược (tạo từ chuồng thú, dùng nâng bậc đất & bón ruộng +2 sản lượng)
  marketFair?: HogsmeadeMarketFairState; // 🎪 Chợ Phiên Hogsmeade hằng ngày
  morningDewPhials?: number; // 🧪 Bình Sương Mai (-15m targeted timer warp)
  examWinStreak?: number; // Consecutive minigame stage wins (x1 -> x3 timer reduction)
  stashedDecorInventory?: Record<string, number>; // Quick-stashed decor items ready to re-place for 0 Sickle
  stashedDecorStars?: Record<string, number[]>; // Preserves 1★–5★ upgrade tiers for stashed decor items
  stashedDecorPaidSickle?: Record<string, number[]>; // Preserves actual Sickle spent for stashed items (0 for free event/starter gifts)
  finishXpItemIds?: string[]; // Building types that have already claimed their one-time construction finish XP
  layoutPresets?: Partial<Record<LayoutPresetId, LayoutPresetEntry>>;
  a11ySettings?: {
    colorblindMode: 'none' | 'protanopia' | 'deuteranopia' | 'tritanopia';
    fontScale: 100 | 125 | 150;
    highContrast: boolean;
    keyboardFocusVisible?: boolean;
    volumes: { master: number; music: number; sfx: number; ambience: number; voice: number };
  };
  retention?: RetentionNarrativeState;
  yuleEvent?: YuleEventState;
  roadsideStand?: RoadsideStandState;
  /** Nhật Báo Tiên Tri hàng ngày: buff mùa vụ, món hót Quầy Ven Đường & nhiệm vụ liên thông minigame. */
  dailyProphetEdition?: DailyProphetEditionState;
  /** Chuyến Tàu Hỏa Tốc Hogwarts Express định kỳ 3 toa + gọi bạn/Nhà chất hộ. */
  hogwartsExpress?: HogwartsExpressState;
  /** Trợ lý Gia Tinh Dobby tự động tưới ruộng, chăm chuồng & gom nông sản 6–12 giờ. */
  dobbyHelper?: DobbyHelperState;
  /** Bến Câu Cá 3 Thủy Vực (Ao – Hồ Sen – Biển Cornish), Lồng Tôm Hùm & Nhặt Vỏ Sò. */
  riverFishing?: RiverFishingState;
  /** Grow a Garden: Đột biến 2 kênh, cân nặng kg, Tủ Nông Sản Quý, Sạp Hạt & Tiệm Dụng Cụ 5 phút. */
  growGarden?: GrowGardenState;
  /** Harvest Moon: Lò Rèn 4 Nông Cụ 6 Bậc, Hầm Mỏ 2 Tầng, Suối Nước Nóng, Máy Ép Hạt, Thùng Xuất Hàng & Hội Thi. */
  harvestMoon?: HarvestMoonState;
  seasonalFestivalState?: SeasonalFestivalProgressState;
  almanacState?: CollectionAlmanacState;
  staffPatrolZones: Record<string, ZoneId | 'all'>;
  lastProphetHeadline?: {
    title: string;
    subtitle: string;
    positive: boolean;
  };
  finance: FinanceLedger;
  stats: {
    totalSickleHarvested: number;
    farmHarvestsCount?: number;
    cropsPlantedTotal?: number;
    pasturesHarvestedTotal?: number;
    workshopBatchesCompleted?: number;
    farmTradesDone?: number;
    cargoCratesLoadedTotal?: number;
    neighborHelpsDone?: number;
    butterbeerServed: number;
    wandsSold: number;
    spellsCastByGuests: number;
    creaturesFed: number;
    starUpgradesDone: number;
    pathsPlaced: number;
    nifflersCaught: number;
    coasterRiders: number;
    cardsFound: number;
    repairsDone?: number;
    cargoTrainsSent?: number;
    vipsHosted?: number;
    minigamesWon?: number;
  };
  staffHired: {
    caretaker: number;
    artificer: number;
    magizoologist: number;
    auror: number;
    house_elf: number;
  };
  settings: {
    showGrid: boolean;
    /** HPVN: «Viền nâu» choice, kept across reloads (unset = the default look) */
    toonEnabled?: boolean;
    cutawayMode?: boolean;
    soundEnabled: boolean;
    bgmEnabled: boolean;
    weatherOverride: WeatherOverride;
    timeOverride: TimeOverride;
    activeFestival: 'auto' | FestivalType;
    yuleThemeMode?: YuleThemeMode;
    rendererMode?: 'webgl2' | 'canvas';
    strollRobeId?: StrollRobeId;
    youtubeBgmEnabled?: boolean;
    youtubeBgmUrl?: string;
  };
  economyIntegrity?: {
    seal: string;
    verifiedAt: number;
    anomalyCount: number;
    lastFlags?: string[];
  };
  minigamePlays?: Partial<
    Record<
      | 'match3'
      | 'caro'
      | 'sudoku'
      | 'chess'
      | 'blocks'
      | 'jigsaw'
      | 'block_blast'
      | 'pvz'
      | 'bubble_shooter'
      | 'farm',
      number
    >
  >;
  lastSavedAt: number;
}

export type TutorialStepId =
  | 'harvest_wheat'
  | 'sow_and_merge_plot'
  | 'pasture_harvest_and_stock'
  | 'seed_quiz_or_buy'
  | 'earn_magic_star'
  | 'build_and_owl_order'
  | 'completed';

export type TutorialNpcPose = 'npc_molly_welcome' | 'npc_molly_guide' | 'npc_molly_cheer';

export interface TutorialStepDef {
  index: number;
  id: Exclude<TutorialStepId, 'completed'>;
  pose: TutorialNpcPose;
  speakerName: string;
  speakerTitle: string;
  title: string;
  dialogue: string;
  hintVi: string;
  ctaLabel: string;
  rewardLabel: string;
  rewardSickle: number;
  rewardXp: number;
  rewardStars?: number;
  rewardTimeSand?: number;
  rewardTalismans?: number;
  rewardSeedCropId?: FarmCropId;
  rewardSeedQty?: number;
  rewardGoodId?: FarmGoodId;
  rewardGoodQty?: number;
}

export interface TutorialState {
  active: boolean;
  stepIndex: number;
  stepId: TutorialStepId;
  skipped: boolean;
  minimized?: boolean;
  completedAt?: number;
  pastureHarvestedInStep3?: boolean;
  claimedSteps: number[];
}
