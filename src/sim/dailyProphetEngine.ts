import { gameNow } from './gameClock';
import {
  FARM_CROPS,
  FARM_GOODS,
  getCropFamily,
  getFarmItemMeta,
} from '../data/catalog';
import type {
  CropFamily,
  FarmCropId,
  FarmGoodId,
  FarmItemId,
  GameState,
} from '../types/game';
import { getVietnamCalendarKey } from './neighborSocial';
import type { ParkSimulation } from './simulation';

export type DailyProphetBuffCategory = CropFamily | 'artisan';

export type DailyProphetFarmActionKind = 'farm_harvest' | 'farm_craft' | 'farm_pasture';

export type DailyProphetProgressKind = DailyProphetFarmActionKind | 'minigame_win';

export interface DailyProphetDispatchTemplate {
  id: string;
  headlineVi: string;
  subheadVi: string;
  bodyVi: string;
  bylineVi: string;
  buffCategory: DailyProphetBuffCategory;
  weatherNoteVi: string;
  illustrationSprite: string;
}

export interface DailyProphetCrossQuestSpec {
  id: string;
  titleVi: string;
  farmKind: DailyProphetFarmActionKind;
  farmLabelVi: string;
  farmTarget: number;
  minigameLabelVi: string;
  minigameTarget: number;
  rewardSickle: number;
  rewardXp: number;
  rewardMorningDew: number;
  rewardSeedCropId: FarmCropId;
  rewardSeedQty: number;
  rewardFeastPoints: number;
}

export interface DailyProphetEdition {
  dateKey: string;
  editionNumber: number;
  headlineVi: string;
  subheadVi: string;
  bodyVi: string;
  bylineVi: string;
  illustrationSprite: string;
  weatherBuff: {
    category: DailyProphetBuffCategory;
    categoryLabelVi: string;
    bonusPct: number;
    weatherNoteVi: string;
  };
  hotItem: {
    itemId: FarmItemId;
    nameVi: string;
    iconSrc: string;
    bonusPct: number;
    baseSellValue: number;
    boostedSellValue: number;
  };
  crossQuest: DailyProphetCrossQuestSpec;
}

export interface DailyProphetEditionState {
  readDateKey?: string;
  questClaimedDateKey?: string;
  crossQuestDateKey: string;
  farmProgress: number;
  minigameProgress: number;
  editionsReadCount: number;
  crossQuestsCompletedCount: number;
}

export interface GameStateWithDailyProphet extends GameState {
  dailyProphetEdition?: DailyProphetEditionState;
}

export const DAILY_PROPHET_YIELD_BUFF_PCT = 20;
export const DAILY_PROPHET_HOT_ITEM_BONUS_PCT = 35;

const SPRITE_BASE = '/game/trang-trai-hang-soc/sprites/';

const CATEGORY_LABEL_VI: Record<DailyProphetBuffCategory, string> = {
  grain: 'Ngũ Cốc Đồng Nội',
  produce: 'Rau Củ Quả Tươi',
  flower: 'Hoa Cảnh Vườn Sóc',
  magical: 'Thảo Mộc & Nấm Phép',
  artisan: 'Đặc Sản Xưởng Quê',
};

const CORE_HOT_GOODS: ReadonlyArray<{ id: FarmGoodId; minLevel: number }> = [
  { id: 'cinnamon_apple_pie', minLevel: 1 },
  { id: 'fine_wheat_flour', minLevel: 1 },
  { id: 'farm_egg_wool', minLevel: 1 },
  { id: 'creamy_dairy_milk', minLevel: 1 },
  { id: 'pumpkin_pie', minLevel: 2 },
  { id: 'blossom_honey_jar', minLevel: 3 },
  { id: 'weasley_sweater_w', minLevel: 3 },
  { id: 'honey_apple_cider', minLevel: 4 },
  { id: 'cream_mushroom_soup', minLevel: 5 },
  { id: 'frothy_butterbeer', minLevel: 6 },
  { id: 'choc_frog_sweet', minLevel: 6 },
  { id: 'floral_bouquet_gift', minLevel: 6 },
];

const RARE_SEED_POOL: ReadonlyArray<FarmCropId> = [
  'english_rose',
  'golden_corn',
  'ruby_strawberry',
  'golden_daffodil',
  'burrow_potato',
  'rainbow_tulip',
  'baby_mandrake',
  'ruby_tomato',
  'forest_bluebell',
  'dew_blueberry',
  'dried_lavender',
  'blush_peony',
];

export const DAILY_PROPHET_DISPATCHES: readonly DailyProphetDispatchTemplate[] = [
  {
    id: 'ottery_dew_wind',
    headlineVi: 'Gió Sương Đồi Ottery Khiến Lúa Mì Trổ Bông Rực Rỡ!',
    subheadVi: 'Nông dân vùng Devon ghi nhận năng suất tăng vọt sau cơn gió sớm.',
    bodyVi: 'Sở Khí Tượng Bộ Pháp Thuật xác nhận luồng gió ấm từ thung lũng Ottery St Catchpole đang tiếp thêm sức sống cho từng luống ngũ cốc. Bà Molly Weasley chia sẻ chỉ cần một sớm mai tưới nước là đã nghe hương bánh thơm khắp sân nhà.',
    bylineVi: 'Barnabas Cuffe · Tổng biên tập Nhật Báo Tiên Tri',
    buffCategory: 'grain',
    weatherNoteVi: 'Gió ấm nắng nhẹ · +20% sản lượng Ngũ Cốc',
    illustrationSprite: `${SPRITE_BASE}m3_piece_scroll.webp`,
  },
  {
    id: 'hogsmeade_pie_craze',
    headlineVi: 'Quán Ba Cây Chổi Cháy Hàng Bánh Táo Quế Trong Buổi Sáng!',
    subheadVi: 'Bà Rosmerta cử cả đàn cú đưa thư đặt thêm đặc sản Hang Sóc.',
    bodyVi: 'Khách ghé Hogsmeade cuối tuần đông bất ngờ khiến các khay bánh và hũ mật trong kho hết veo trước giờ trưa. Quầy Ven Đường hôm nay trả thưởng cao đột biến cho mặt hàng đặc biệt được săn đón.',
    bylineVi: 'Rita Skeeter · Đặc phái viên Làng Hogsmeade',
    buffCategory: 'artisan',
    weatherNoteVi: 'Hương bếp ấm nồng · +20% sản lượng Đặc Sản Xưởng Quê',
    illustrationSprite: `${SPRITE_BASE}ui_icon_pie_ready.webp`,
  },
  {
    id: 'sprout_bloom_report',
    headlineVi: 'Giáo Sư Sprout Khen Ngợi Vườn Hoa Thung Lũng Nở Rộ!',
    subheadVi: 'Đàn ong mật và bướm nắng kéo về rợp trời quanh nhà kính.',
    bodyVi: 'Trong chuyến thị sát đầu ngày, Giáo sư Sprout đặc biệt ấn tượng với sắc hoa hồng Anh và cúc họa mi rực rỡ tại Hang Sóc. Các luống hoa nở rộ hôm nay hứa hẹn cho thêm nhiều nhánh tươi mọng.',
    bylineVi: 'Neville Longbottom · Chuyên mục Thảo Dược Học',
    buffCategory: 'flower',
    weatherNoteVi: 'Nắng mật thụ phấn · +20% sản lượng Hoa Cảnh',
    illustrationSprite: `${SPRITE_BASE}ui_icon_rose_bouquet.webp`,
  },
  {
    id: 'hagrid_giant_pumpkin',
    headlineVi: 'Bác Hagrid Tiết Lộ Bí Quyết Trồng Bí Ngô & Rau Củ Khổng Lồ!',
    subheadVi: 'Mưa phùn ban đêm thấm đều khiến củ quả căng tròn bất thường.',
    bodyVi: 'Sau cơn mưa sương nhẹ đêm qua, đất phù sa quanh rìa Rừng Cấm trở nên tơi xốp lạ thường. Bác Hagrid khuyên mọi chủ trang trại hãy tranh thủ thu hoạch rau củ để gom trọn vụ mùa bội thu.',
    bylineVi: 'Rubeus Hagrid · Góc Đồng Ruộng Rừng Cấm',
    buffCategory: 'produce',
    weatherNoteVi: 'Đất ẩm phù sa · +20% sản lượng Rau Củ Quả',
    illustrationSprite: `${SPRITE_BASE}ui_icon_crop_garden_pumpkin.webp`,
  },
  {
    id: 'luna_moon_spores',
    headlineVi: 'Luna Lovegood Phát Hiện Bụi Nấm Sáng Lấp Lánh Bờ Đầm Sậy!',
    subheadVi: 'Sương bạc sớm mai đánh thức linh khí trong mọi luống thảo mộc.',
    bodyVi: 'Sáng nay Luna mang chiếc kính rực rỡ đi dạo dọc đầm sậy và nhìn thấy những đốm sáng dịu nhảy múa quanh củ Mandrake non. Những nhà vườn trồng thảo mộc và nấm phép sẽ nhận thêm thu hoạch bất ngờ.',
    bylineVi: 'Luna Lovegood · Góc Kỳ Bí Kẻ Lý Sự',
    buffCategory: 'magical',
    weatherNoteVi: 'Linh khí sương bạc · +20% sản lượng Thảo Mộc & Nấm Phép',
    illustrationSprite: `${SPRITE_BASE}ui_icon_crop_glow_mushroom.webp`,
  },
  {
    id: 'arthur_mill_upgrade',
    headlineVi: 'Ông Arthur Weasley Trình Làng Guồng Gió Cải Tiến Kiểu Muggle!',
    subheadVi: 'Cánh cối xay quay êm ru giúp hạt lúa mẩy đều và bột mịn hơn.',
    bodyVi: 'Sau cả tuần mày mò phích cắm và bánh răng, ông Arthur vui mừng báo tin sức gió thung lũng hôm nay đạt mức lý tưởng. Cả cánh đồng lúa mì lẫn bắp ngọt đều đón nắng mật rực rỡ.',
    bylineVi: 'Arthur Weasley · Chuyên trang Sáng Chế Vườn Nhà',
    buffCategory: 'grain',
    weatherNoteVi: 'Gió đồi thuận chiều · +20% sản lượng Ngũ Cốc',
    illustrationSprite: `${SPRITE_BASE}ui_icon_flour_sack.webp`,
  },
  {
    id: 'honeydukes_sweet_rush',
    headlineVi: 'Tiệm Honeydukes Mở Hội Thử Nếm Kẹo & Nước Ép Trái Cây!',
    subheadVi: 'Học sinh Hogwarts xếp hàng dài trước quầy đồ ngọt cuối tuần.',
    bodyVi: 'Ông bà Flume tại Honeydukes đang tìm mua nguồn nguyên liệu thượng hạng từ các trang trại quanh vùng. Bất kỳ mẻ bánh, hũ mật hay thức uống nào ra lò hôm nay đều đầy ắp hương vị.',
    bylineVi: 'Ambrosius Flume · Bản Tin Thương Mại Hogsmeade',
    buffCategory: 'artisan',
    weatherNoteVi: 'Hội chợ đường phố · +20% sản lượng Đặc Sản Xưởng Quê',
    illustrationSprite: `${SPRITE_BASE}ui_icon_honey_jar.webp`,
  },
  {
    id: 'meadow_pollen_breeze',
    headlineVi: 'Cơn Gió Phấn Hoa Mang Sắc Xuân Tràn Về Hàng Rào Hang Sóc!',
    subheadVi: 'Mọi khóm tulip, thủy tiên và mẫu đơn đồng loạt khoe sắc.',
    bodyVi: 'Đài Quan Sát Thiên Văn Hogwarts đo được dải nắng dịu hiếm có phủ xuống khắp sườn đồi Devon. Đây là thời điểm lý tưởng để thu hoạch các loài hoa cảnh và bó hoa gửi tặng hàng xóm.',
    bylineVi: 'Hermione Granger · Ký Sự Sinh Thái Thung Lũng',
    buffCategory: 'flower',
    weatherNoteVi: 'Nắng xuân trong trẻo · +20% sản lượng Hoa Cảnh',
    illustrationSprite: `${SPRITE_BASE}ui_icon_crop_rainbow_tulip.webp`,
  },
  {
    id: 'burrow_harvest_table',
    headlineVi: 'Bàn Tiệc Gia Đình Weasley Rộn Ràng Mùa Rau Củ Mới!',
    subheadVi: 'Cà rốt mật, khoai tây đất đỏ và bắp cải xanh tươi rói đầu mùa.',
    bodyVi: 'Cả nhà Weasley tất bật chuẩn bị nồi súp hầm thơm nức cho buổi tụ họp cuối ngày. Không khí mát lành giúp từng luống rau củ quả nảy lộc dày hơn hẳn thường lệ.',
    bylineVi: 'Ginny Weasley · Nhật Ký Hang Sóc',
    buffCategory: 'produce',
    weatherNoteVi: 'Khí trời mát dịu · +20% sản lượng Rau Củ Quả',
    illustrationSprite: `${SPRITE_BASE}ui_icon_crop_honey_carrot.webp`,
  },
  {
    id: 'floo_herb_convoy',
    headlineVi: 'Đoàn Bào Chế Độc Dược Đặt Mua Thảo Mộc Quý Từ Hang Sóc!',
    subheadVi: 'Các hiệu thuốc Hẻm Xéo ca ngợi chất lượng thảo dược sông Ottery.',
    bodyVi: 'Màn sương sớm vắt qua đầm sậy tạo điều kiện hoàn hảo cho oải hương, nấm sáng và Mandrake hấp thụ tinh túy đất trời. Chủ vườn đừng bỏ lỡ ngày hội thu hoạch thảo mộc hiếm này.',
    bylineVi: 'Horace Slughorn · Chuyên mục Độc Dược & Dược Thảo',
    buffCategory: 'magical',
    weatherNoteVi: 'Sương mai tinh khiết · +20% sản lượng Thảo Mộc & Nấm Phép',
    illustrationSprite: `${SPRITE_BASE}ui_icon_herb_elixir.webp`,
  },
];

function hashProphetSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function computeEditionNumberFromDateKey(dateKey: string): number {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateKey);
  if (!m) return 1;
  const utc = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  const epoch = Date.UTC(2026, 0, 1);
  return Math.max(1, Math.floor((utc - epoch) / 86_400_000) + 1);
}

function resolveState(stateOrSim: ParkSimulation | GameState): GameStateWithDailyProphet {
  return ('state' in stateOrSim ? stateOrSim.state : stateOrSim) as GameStateWithDailyProphet;
}

export function createInitialDailyProphetEditionState(nowMs = gameNow()): DailyProphetEditionState {
  return {
    crossQuestDateKey: getVietnamCalendarKey(nowMs),
    farmProgress: 0,
    minigameProgress: 0,
    editionsReadCount: 0,
    crossQuestsCompletedCount: 0,
  };
}

export function sanitizeDailyProphetEditionState(
  raw: Partial<DailyProphetEditionState> | undefined | null,
  nowMs = gameNow()
): DailyProphetEditionState {
  const todayKey = getVietnamCalendarKey(nowMs);
  const base = createInitialDailyProphetEditionState(nowMs);
  if (!raw || typeof raw !== 'object') return base;

  const crossQuestDateKey =
    typeof raw.crossQuestDateKey === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.crossQuestDateKey)
      ? raw.crossQuestDateKey
      : todayKey;

  const sameDay = crossQuestDateKey === todayKey;
  return {
    readDateKey:
      typeof raw.readDateKey === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.readDateKey)
        ? raw.readDateKey
        : undefined,
    questClaimedDateKey:
      typeof raw.questClaimedDateKey === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.questClaimedDateKey)
        ? raw.questClaimedDateKey
        : undefined,
    crossQuestDateKey: todayKey,
    farmProgress: sameDay ? Math.max(0, Math.min(999, Math.floor(Number(raw.farmProgress) || 0))) : 0,
    minigameProgress: sameDay ? Math.max(0, Math.min(99, Math.floor(Number(raw.minigameProgress) || 0))) : 0,
    editionsReadCount: Math.max(0, Math.min(99_999, Math.floor(Number(raw.editionsReadCount) || 0))),
    crossQuestsCompletedCount: Math.max(
      0,
      Math.min(99_999, Math.floor(Number(raw.crossQuestsCompletedCount) || 0))
    ),
  };
}

export function ensureDailyProphetEditionState(
  stateOrSim: ParkSimulation | GameState,
  nowMs = gameNow()
): DailyProphetEditionState {
  const state = resolveState(stateOrSim);
  const todayKey = getVietnamCalendarKey(nowMs);
  if (!state.dailyProphetEdition || typeof state.dailyProphetEdition !== 'object') {
    state.dailyProphetEdition = createInitialDailyProphetEditionState(nowMs);
    return state.dailyProphetEdition;
  }
  const cur = state.dailyProphetEdition;
  if (cur.crossQuestDateKey !== todayKey) {
    state.dailyProphetEdition = sanitizeDailyProphetEditionState(cur, nowMs);
  } else {
    cur.farmProgress = Math.max(0, Math.min(999, Math.floor(Number(cur.farmProgress) || 0)));
    cur.minigameProgress = Math.max(0, Math.min(99, Math.floor(Number(cur.minigameProgress) || 0)));
    cur.editionsReadCount = Math.max(0, Math.min(99_999, Math.floor(Number(cur.editionsReadCount) || 0)));
    cur.crossQuestsCompletedCount = Math.max(
      0,
      Math.min(99_999, Math.floor(Number(cur.crossQuestsCompletedCount) || 0))
    );
  }
  return state.dailyProphetEdition;
}

/**
 * Sinh ấn bản Nhật Báo Tiên Tri xác định theo ngày UTC+7 (`YYYY-MM-DD`) và cấp độ người chơi.
 */
export function getDailyProphetEdition(
  levelOrSim: number | ParkSimulation | GameState,
  nowMs = gameNow()
): DailyProphetEdition {
  const rawLevel =
    typeof levelOrSim === 'number'
      ? levelOrSim
      : resolveState(levelOrSim).level;
  const safeLevel = Math.max(1, Math.floor(rawLevel || 1));
  const dateKey = getVietnamCalendarKey(nowMs);
  const seed = hashProphetSeed(`daily_prophet_edition#${dateKey}`);
  const editionNumber = computeEditionNumberFromDateKey(dateKey);

  const tpl = DAILY_PROPHET_DISPATCHES[seed % DAILY_PROPHET_DISPATCHES.length];

  // Featured "Món Hót Trong Ngày" (+35% Sickle at Roadside Stand)
  const unlockedCoreCrops = (Object.keys(FARM_CROPS) as FarmCropId[]).filter(
    (cid) => !cid.startsWith('yule_') && !cid.startsWith('vn_') && FARM_CROPS[cid].unlockLevel <= safeLevel
  );
  const unlockedCoreGoods = CORE_HOT_GOODS.filter((g) => g.minLevel <= safeLevel && g.id in FARM_GOODS).map(
    (g) => g.id
  );
  const hotPool: FarmItemId[] = [...unlockedCoreCrops, ...unlockedCoreGoods];
  const hotItemId: FarmItemId =
    hotPool.length > 0 ? hotPool[(seed >>> 4) % hotPool.length] : 'ottery_wheat';
  const hotMeta = getFarmItemMeta(hotItemId);
  const boostedSellValue = Math.max(
    hotMeta.sellValue + 1,
    Math.round(hotMeta.sellValue * (1 + DAILY_PROPHET_HOT_ITEM_BONUS_PCT / 100))
  );

  // Linked Farm <-> Minigame Cross-Quest
  const farmVariants: ReadonlyArray<{
    kind: DailyProphetFarmActionKind;
    target: number;
    labelVi: (n: number) => string;
    titleVi: string;
  }> = [
    {
      kind: 'farm_harvest',
      target: safeLevel >= 8 ? 5 : 3,
      labelVi: (n) => `Thu hoạch ${n} luống nông sản tại Hang Sóc`,
      titleVi: 'Liên Thông Thu Hoạch & Khảo Thí',
    },
    {
      kind: 'farm_craft',
      target: safeLevel >= 6 ? 2 : 1,
      labelVi: (n) => `Hoàn tất ${n} mẻ đặc sản tại Xưởng Quê`,
      titleVi: 'Liên Thông Bếp Lò & Khảo Thí',
    },
    {
      kind: 'farm_pasture',
      target: safeLevel >= 6 ? 2 : 1,
      labelVi: (n) => `Chăm sóc hoặc thu hoạch ${n} lượt Đồng Cỏ Thú`,
      titleVi: 'Liên Thông Đồng Cỏ & Khảo Thí',
    },
  ];
  const chosenFarm = farmVariants[(seed >>> 8) % farmVariants.length];

  const unlockedRareSeeds = RARE_SEED_POOL.filter(
    (cid) => cid in FARM_CROPS && FARM_CROPS[cid].unlockLevel <= Math.max(2, safeLevel)
  );
  const rewardSeedCropId: FarmCropId =
    unlockedRareSeeds.length > 0
      ? unlockedRareSeeds[(seed >>> 12) % unlockedRareSeeds.length]
      : 'english_rose';

  const rewardSickle = 2_500 + Math.min(3_500, safeLevel * 120);
  const rewardXp = 45 + Math.min(45, safeLevel * 2);

  return {
    dateKey,
    editionNumber,
    headlineVi: tpl.headlineVi,
    subheadVi: tpl.subheadVi,
    bodyVi: tpl.bodyVi,
    bylineVi: tpl.bylineVi,
    illustrationSprite: tpl.illustrationSprite,
    weatherBuff: {
      category: tpl.buffCategory,
      categoryLabelVi: CATEGORY_LABEL_VI[tpl.buffCategory],
      bonusPct: DAILY_PROPHET_YIELD_BUFF_PCT,
      weatherNoteVi: tpl.weatherNoteVi,
    },
    hotItem: {
      itemId: hotItemId,
      nameVi: hotMeta.name,
      iconSrc: hotMeta.iconSrc,
      bonusPct: DAILY_PROPHET_HOT_ITEM_BONUS_PCT,
      baseSellValue: hotMeta.sellValue,
      boostedSellValue,
    },
    crossQuest: {
      id: `dp_cq_${dateKey}`,
      titleVi: chosenFarm.titleVi,
      farmKind: chosenFarm.kind,
      farmLabelVi: chosenFarm.labelVi(chosenFarm.target),
      farmTarget: chosenFarm.target,
      minigameLabelVi: 'Thắng 1 màn Đại Sảnh Khảo Thí hoặc Bonus Arcade',
      minigameTarget: 1,
      rewardSickle,
      rewardXp,
      rewardMorningDew: safeLevel >= 10 ? 2 : 1,
      rewardSeedCropId,
      rewardSeedQty: 2,
      rewardFeastPoints: 15,
    },
  };
}

export function doesItemMatchDailyProphetBuff(
  itemId: FarmItemId,
  category: DailyProphetBuffCategory
): boolean {
  if (category === 'artisan') {
    return itemId in FARM_GOODS;
  }
  if (!(itemId in FARM_CROPS)) return false;
  return getCropFamily(itemId as FarmCropId) === category;
}

/** Hệ số nhân sản lượng (+20%) khi nông sản/đặc sản trùng danh mục Weather Harvest Buff hôm nay. */
export function getDailyProphetYieldMultiplier(
  stateOrSim: ParkSimulation | GameState,
  itemId: FarmItemId,
  nowMs = gameNow()
): number {
  const edition = getDailyProphetEdition(stateOrSim, nowMs);
  return doesItemMatchDailyProphetBuff(itemId, edition.weatherBuff.category)
    ? 1 + DAILY_PROPHET_YIELD_BUFF_PCT / 100
    : 1.0;
}

/** Trả về sản lượng tăng thêm (+20%, tối thiểu +1 khi trúng buff) để cộng vào thu hoạch. */
export function getDailyProphetYieldBonusQty(
  stateOrSim: ParkSimulation | GameState,
  itemId: FarmItemId,
  baseYieldQty: number,
  nowMs = gameNow()
): number {
  if (baseYieldQty <= 0) return 0;
  const edition = getDailyProphetEdition(stateOrSim, nowMs);
  if (!doesItemMatchDailyProphetBuff(itemId, edition.weatherBuff.category)) return 0;
  return Math.max(1, Math.round(baseYieldQty * (DAILY_PROPHET_YIELD_BUFF_PCT / 100)));
}

/** Hệ số nhân giá bán Quầy Ven Đường (+35%) cho Món Hót Trong Ngày. */
export function getDailyProphetHotItemMultiplier(
  stateOrSim: ParkSimulation | GameState,
  itemId: FarmItemId,
  nowMs = gameNow()
): number {
  const edition = getDailyProphetEdition(stateOrSim, nowMs);
  return edition.hotItem.itemId === itemId ? 1 + DAILY_PROPHET_HOT_ITEM_BONUS_PCT / 100 : 1.0;
}

export function applyDailyProphetHotItemBonus(
  stateOrSim: ParkSimulation | GameState,
  itemId: FarmItemId,
  basePayoutSickle: number,
  nowMs = gameNow()
): { totalSickle: number; bonusSickle: number; isHotItem: boolean } {
  const safeBase = Math.max(0, Math.round(basePayoutSickle));
  const mult = getDailyProphetHotItemMultiplier(stateOrSim, itemId, nowMs);
  if (mult <= 1) {
    return { totalSickle: safeBase, bonusSickle: 0, isHotItem: false };
  }
  const totalSickle = Math.max(safeBase + 1, Math.round(safeBase * mult));
  return { totalSickle, bonusSickle: totalSickle - safeBase, isHotItem: true };
}

export function isDailyProphetCrossQuestReady(
  stateOrSim: ParkSimulation | GameState,
  nowMs = gameNow()
): boolean {
  const state = resolveState(stateOrSim);
  const dp = ensureDailyProphetEditionState(state, nowMs);
  const edition = getDailyProphetEdition(state, nowMs);
  if (dp.questClaimedDateKey === edition.dateKey) return false;
  if (state.sandboxMode) return true;
  return (
    dp.farmProgress >= edition.crossQuest.farmTarget &&
    dp.minigameProgress >= edition.crossQuest.minigameTarget
  );
}

export function hasDailyProphetUnreadBadge(
  stateOrSim: ParkSimulation | GameState,
  nowMs = gameNow()
): boolean {
  const dp = ensureDailyProphetEditionState(stateOrSim, nowMs);
  const todayKey = getVietnamCalendarKey(nowMs);
  return dp.readDateKey !== todayKey || isDailyProphetCrossQuestReady(stateOrSim, nowMs);
}

export function getDailyProphetBadgeCount(
  stateOrSim: ParkSimulation | GameState,
  nowMs = gameNow()
): number {
  const dp = ensureDailyProphetEditionState(stateOrSim, nowMs);
  const todayKey = getVietnamCalendarKey(nowMs);
  let count = 0;
  if (dp.readDateKey !== todayKey) count += 1;
  if (isDailyProphetCrossQuestReady(stateOrSim, nowMs)) count += 1;
  return count;
}

export function markDailyProphetRead(
  sim: ParkSimulation,
  nowMs = gameNow()
): { ok: boolean; newlyRead: boolean; dateKey: string } {
  const dp = ensureDailyProphetEditionState(sim, nowMs);
  const todayKey = getVietnamCalendarKey(nowMs);
  const newlyRead = dp.readDateKey !== todayKey;
  if (newlyRead) {
    dp.readDateKey = todayKey;
    dp.editionsReadCount += 1;
    sim.audio.playMailboxRustle?.();
    sim.saveToStorage();
    sim.onUiChange?.();
  }
  return { ok: true, newlyRead, dateKey: todayKey };
}

export function recordDailyProphetCrossQuestProgress(
  sim: ParkSimulation,
  kind: DailyProphetProgressKind,
  delta = 1,
  nowMs = gameNow()
): { updated: boolean; readyToClaim: boolean } {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview || delta <= 0) {
    return { updated: false, readyToClaim: false };
  }
  const dp = ensureDailyProphetEditionState(sim, nowMs);
  const edition = getDailyProphetEdition(sim, nowMs);
  if (dp.questClaimedDateKey === edition.dateKey) {
    return { updated: false, readyToClaim: false };
  }

  const step = Math.max(1, Math.floor(delta));
  const wasReady = isDailyProphetCrossQuestReady(sim, nowMs);
  let updated = false;

  if (kind === 'minigame_win') {
    if (dp.minigameProgress < edition.crossQuest.minigameTarget) {
      dp.minigameProgress = Math.min(edition.crossQuest.minigameTarget, dp.minigameProgress + step);
      updated = true;
    }
  } else if (kind === edition.crossQuest.farmKind) {
    if (dp.farmProgress < edition.crossQuest.farmTarget) {
      dp.farmProgress = Math.min(edition.crossQuest.farmTarget, dp.farmProgress + step);
      updated = true;
    }
  }

  const nowReady = isDailyProphetCrossQuestReady(sim, nowMs);
  if (updated && !wasReady && nowReady) {
    sim.onToast?.(
      'Nhiệm vụ Liên Thông trên Nhật Báo Tiên Tri đã hoàn tất — mở báo để nhận thưởng ngay!',
      '📜'
    );
  }
  return { updated, readyToClaim: nowReady };
}

export function claimDailyProphetCrossQuest(
  sim: ParkSimulation,
  nowMs = gameNow()
): {
  ok: boolean;
  msg: string;
  rewardSickle: number;
  rewardXp: number;
  rewardMorningDew: number;
  rewardSeedCropId?: FarmCropId;
  rewardSeedQty: number;
} {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return {
      ok: false,
      msg: 'Hãy về Trang Trại Hang Sóc để nhận thưởng Nhiệm Vụ Liên Thông!',
      rewardSickle: 0,
      rewardXp: 0,
      rewardMorningDew: 0,
      rewardSeedQty: 0,
    };
  }
  const dp = ensureDailyProphetEditionState(sim, nowMs);
  const edition = getDailyProphetEdition(sim, nowMs);
  const cq = edition.crossQuest;

  if (dp.questClaimedDateKey === edition.dateKey) {
    return {
      ok: false,
      msg: 'Bạn đã nhận thưởng Nhiệm Vụ Liên Thông của ấn bản hôm nay rồi!',
      rewardSickle: 0,
      rewardXp: 0,
      rewardMorningDew: 0,
      rewardSeedQty: 0,
    };
  }

  if (!sim.state.sandboxMode) {
    if (dp.farmProgress < cq.farmTarget || dp.minigameProgress < cq.minigameTarget) {
      return {
        ok: false,
        msg: `Chưa hoàn tất mục tiêu hôm nay (Nông trại ${dp.farmProgress}/${cq.farmTarget} · Mini Game ${dp.minigameProgress}/${cq.minigameTarget})!`,
        rewardSickle: 0,
        rewardXp: 0,
        rewardMorningDew: 0,
        rewardSeedQty: 0,
      };
    }
  }

  dp.readDateKey = edition.dateKey;
  dp.questClaimedDateKey = edition.dateKey;
  dp.crossQuestsCompletedCount += 1;

  sim.state.galleons += cq.rewardSickle;
  sim.state.finance.harvestRevenue += cq.rewardSickle;
  sim.addXp(cq.rewardXp);
  const prevDew = Math.max(0, Math.floor(sim.state.morningDewPhials ?? 0));
  sim.state.morningDewPhials = Math.max(prevDew, Math.min(999, prevDew + cq.rewardMorningDew));
  if (typeof sim.creditVerifiedMilestoneGrant === 'function') {
    sim.creditVerifiedMilestoneGrant({ sickle: cq.rewardSickle });
  }
  sim.addCropSeeds(cq.rewardSeedCropId, cq.rewardSeedQty);
  sim.addHarvestFeastPoints(cq.rewardFeastPoints);
  sim.recordQuestProgress('harvest_galleons', undefined, cq.rewardSickle);

  sim.audio.playLevelUp();
  sim.onRewardFly?.('galleons', cq.rewardSickle);
  sim.onRewardFly?.('xp', cq.rewardXp);

  const seedMeta = FARM_CROPS[cq.rewardSeedCropId];
  const msg = `Nhận thưởng Nhật Báo #${edition.editionNumber}: +${cq.rewardSickle} Sickle · +${cq.rewardXp} XP · +${cq.rewardMorningDew} Sương Mai · +${cq.rewardSeedQty} hạt ${seedMeta.name}!`;
  sim.onToast?.(msg, '🎁');
  sim.saveToStorage();
  sim.onUiChange?.();

  return {
    ok: true,
    msg,
    rewardSickle: cq.rewardSickle,
    rewardXp: cq.rewardXp,
    rewardMorningDew: cq.rewardMorningDew,
    rewardSeedCropId: cq.rewardSeedCropId,
    rewardSeedQty: cq.rewardSeedQty,
  };
}
