import { LevelRewardInfo, LevelTrialRequirement, MinigameTrialKind, ZoneId } from '../types/game';
import { CATALOG } from './catalog';
import { ZONES } from './zones';

/** Trần cấp. Tiến độ sau trần chuyển thành bậc Danh Vọng (`fameRank`), chỉ đổi danh hiệu chứ không mở khóa gì. */
export const MAX_LEVEL = 120;

/** Số tiến độ cho mỗi bậc Danh Vọng sau cấp 120. */
export const FAME_RANK_WINS = 100;

export const LEVEL_WIN_BANDS: ReadonlyArray<{ maxLevel: number; wins: number }> = [
  { maxLevel: 1, wins: 2 },
  { maxLevel: 2, wins: 3 },
  { maxLevel: 3, wins: 4 },
  { maxLevel: 7, wins: 6 },
  { maxLevel: 15, wins: 12 },
  { maxLevel: 30, wins: 22 },
  { maxLevel: 50, wins: 38 },
  { maxLevel: 75, wins: 56 },
  { maxLevel: 100, wins: 72 },
  { maxLevel: MAX_LEVEL, wins: 85 },
];

/**
 * Số màn mini-game mới (hoặc Rương Mùa Gặt Nông Trại) cần vượt qua ở Cấp `level` để thăng lên `level + 1`.
 * Tổng từ Cấp 1 tới 100 là 4.347 tiến độ, tới trần 120 là 6.034: khoảng 9 tháng nếu mỗi ngày kiếm hơn 20 tiến độ.
 */
export function getWinsRequiredForNextLevel(level: number): number {
  const lv = Number.isFinite(level) ? Math.max(1, Math.floor(level)) : 1;
  for (const band of LEVEL_WIN_BANDS) {
    if (lv <= band.maxLevel) return band.wins;
  }
  return LEVEL_WIN_BANDS[LEVEL_WIN_BANDS.length - 1].wins;
}

/** Tổng tiến độ từ Cấp 1 tới trần. */
export const TOTAL_WINS_FOR_MAX_LEVEL = (() => {
  let total = 0;
  let prevMax = 0;
  for (const band of LEVEL_WIN_BANDS) {
    const upper = Math.min(band.maxLevel, MAX_LEVEL - 1);
    if (upper > prevMax) {
      total += (upper - prevMax) * band.wins;
      prevMax = upper;
    }
    if (prevMax >= MAX_LEVEL - 1) break;
  }
  return total;
})();

const FEATURED_DISCIPLINE_ROTATION: ReadonlyArray<{
  kind: MinigameTrialKind;
  icon: string;
  shortVi: string;
  descVi: string;
}> = [
  {
    kind: 'sudoku',
    icon: '🔢',
    shortVi: 'Số Học Huyền Bí',
    descVi: 'Điền chuẩn xác bảng 9×9 trong Số Học Huyền Bí để nhận Sao Đề Cử & +1 ⏳ Cát!',
  },
  {
    kind: 'blocks',
    icon: '🦄',
    shortVi: 'Sinh Vật Huyền Bí',
    descVi: 'Ghép đôi các loài trong Sinh Vật Huyền Bí bằng đường nối tối đa 3 đoạn thẳng để nhận Sao Đề Cử & +1 ⏳ Cát!',
  },
];

/**
 * Môn Đề Cử Cụ Dumbledore ở mỗi Cấp Điền Trang:
 * Vài màn mới đầu tiên trong ngày góp tiến độ lên cấp (`MINIGAME_LEVEL_PROGRESS_PER_DAY`), dù ở mini-game nào;
 * chơi đúng Môn Đề Cử nhận thêm +1 🌟 Sao mở màn cấp (và mỗi 5 trận đề cử), +1 ⏳ Cát & +35% Sickle!
 */
export function getLevelTrialRequirement(
  level: number,
  maxedKinds?: ReadonlySet<MinigameTrialKind>
): LevelTrialRequirement {
  const safeLv = Number.isFinite(level)
    ? Math.max(1, Math.min(MAX_LEVEL, Math.floor(level)))
    : 1;
  const startIdx = (safeLv - 1) % FEATURED_DISCIPLINE_ROTATION.length;
  let entry = FEATURED_DISCIPLINE_ROTATION[startIdx];
  if (maxedKinds && maxedKinds.size > 0 && maxedKinds.size < FEATURED_DISCIPLINE_ROTATION.length) {
    for (let offset = 0; offset < FEATURED_DISCIPLINE_ROTATION.length; offset++) {
      const candidate = FEATURED_DISCIPLINE_ROTATION[(startIdx + offset) % FEATURED_DISCIPLINE_ROTATION.length];
      if (!maxedKinds.has(candidate.kind)) {
        entry = candidate;
        break;
      }
    }
  }
  return {
    kind: entry.kind,
    icon: entry.icon,
    shortVi: entry.shortVi,
    titleVi: `Đề cử Cấp ${safeLv} → ${safeLv + 1}: ${entry.shortVi}`,
    descVi: entry.descVi,
  };
}

const TITLES_BY_MILESTONE: Record<number, string> = {
  1: 'Người Khai Hoang Đồi Hang Sóc',
  4: 'Người Gác Guồng Nước Đầm Sậy',
  8: 'Người Chăn Quái Lùng Nhùng & Gà Nâu',
  14: 'Trưởng Ban Đại Tiệc Lều Lụa',
  21: 'Nghệ Nhân Ngõ Đá Hogsmeade',
  30: 'Bậc Thầy Nhà Kính Bà Sprout',
  42: 'Chủ Cối Xay Gió Đồi Devon',
  58: 'Tri Kỷ Rừng Bí Ngô Bác Hagrid',
  76: 'Tổng Quản Hội Mùa Màng Phù Thủy',
  96: 'Bậc Thầy Thuần Rồng',
  100: 'Huyền Thoại Kiến Tạo Điền Trang',
  102: 'Nghệ Nhân Đũa Phép Hẻm Xéo',
  104: 'Chủ Tiệm Trò Đùa Pháp Thuật Nhà Weasley',
  107: 'Trưởng Ga Tốc Hành Hogwarts Express',
  110: 'Tổng Quản Ngân Khố Phù Thủy Gringotts',
  112: 'Đại Sư Độc Dược & Cố Vấn Hogwarts',
  115: 'Đội Trưởng Quidditch Tứ Đại Nhà',
  117: 'Bậc Thầy Thiên Văn & Tinh Tú Cổ Đại',
  120: 'Chí Tôn Huyền Thoại Điền Trang Hogwarts',
};

/** Danh hiệu theo bậc Danh Vọng, dành cho người đã chạm trần cấp 120. */
const FAME_TITLES: ReadonlyArray<readonly [rank: number, title: string]> = [
  [10, 'Đại Hiền Triết Thất Tinh Hang Sóc'],
  [50, 'Hội Trưởng Hội Đồng Phù Thủy Thung Lũng'],
  [250, 'Hộ Vệ Thánh Tích Bảo Bối Tử Thần'],
  [1_000, 'Đại Pháp Sư Thất Tinh Vô Cực'],
  [5_000, 'Kiến Trúc Sư Tinh Vân Hogsmeade'],
  [25_000, 'Chưởng Môn Tứ Đại Sáng Lập Hogwarts'],
  [100_000, 'Đấng Huyền Thoại Bất Diệt Hang Sóc'],
];

const MILESTONE_NOTES: Record<number, string> = {
  1: 'Khởi đầu từ đồi cỏ trống: Tự tay dựng Nhà Hang Sóc 6 Tầng (1 🌟) & Lò Nướng Bánh Bà Molly (2 🌟)!',
  2: 'Mở khóa bản vẽ Xe Gỗ Bán Bia Bơ Nóng + hạt Bắp Ngọt & Bò Sữa Đốm Kem!',
  3: 'Mở khóa Chuồng Gà Mái Nâu Hang Sóc — thu hoạch Giỏ Trứng Gà tươi!',
  4: 'Mở khóa Vùng Đất Ao Ếch & Đầm Lau Sậy + Khung Đan Áo Len Phép Chữ W!',
  6: 'Mở khóa Trạm Thư Cú Hang Sóc (Hedwig & Errol) nhận Đơn Hàng Cú!',
  7: 'Mở khóa Kho Tôn & Xe Bay Ford Anglia của ông Arthur Weasley!',
  8: 'Mở khóa Vùng Đất Đồng Cỏ Quái Lùng Nhùng + Guồng Nước Gỗ Đầm Sậy!',
  11: 'Mở khóa Khu Bảo Tồn Đào Mỏ (Niffler) tinh nghịch!',
  12: 'Mở khóa Vùng Đất Hồ Sen Ngọc (Đông Thung Lũng) + Thủy Tạ Hồ Sen & Cá Koi + Ngư Trường Hồ Sen (8 loài cá)!',
  14: 'Mở khóa Vùng Đất Rạp Lều Lụa Trắng Hội Mùa Gặt!',
  17: 'Mở khóa Tiệm Kẹo Công Tước Mật (Honeydukes) — tiệm kẹo ngọt nổi tiếng làng Hogsmeade!',
  21: 'Mở khóa Vùng Đất Cầu Đá Rêu & Ngõ Đá Cuội Hogsmeade + Cổng Bí Ngô Mùa Thu!',
  24: 'Mở khóa Cối Xay Gió Đồi Devon nghiền Bột Mì Mịn!',
  25: 'Mở khóa Vùng Đất Vịnh Biển Cornish (Nam Thung Lũng) + Cầu Cảng Cá Biển + Lồng Bắt Tôm Hùm & Nhặt Vỏ Sò!',
  27: 'Mở khóa Quán Ba Cây Chổi Hogsmeade ủ Bia Bơ sủi bọt kem!',
  28: 'Mở khóa Quán Sinh Tố Dừa & Hải Sản Bãi Biển Cornish chế biến Tôm Hùm & Nước Dừa!',
  30: 'Mở khóa Khu Nhà Kính Thảo Dược Bà Sprout!',
  31: 'Mở khóa Bản vẽ Nhà Kính Thảo Dược Học Ngọc Lục Bảo!',
  35: 'Mở khóa Hải Đăng Cornish Phép Thuật soi đèn biển & gọi mưa sao băng!',
  42: 'Mở khóa Vùng Đất Đồi Cối Xay Gió & Cánh Đồng Lúa Mạch!',
  48: 'Mở khóa Chòi Đá & Bí Ngô Khổng Lồ Bác Hagrid!',
  56: 'Mở khóa Tháp Cú Đưa Thư & Trạm Gia Tinh tự động gom mùa!',
  58: 'Mở khóa Vùng Đất Bìa Rừng Bác Hagrid & Suối Bằng Mã!',
  65: 'Mở khóa Trảng Cỏ Bằng Mã Buckbeak oai vệ!',
  75: 'Mở khóa Thung Lũng Vong Mã Đèn Đom Đóm!',
  76: 'Mở khóa Quảng Trường Lễ Hội Mùa Màng Hogsmeade!',
  82: 'Mở khóa Suối Nguồn Kỳ Lân Trắng Ánh Trăng!',
  89: 'Mở khóa Đài Phượng Hoàng Lửa Fawkes!',
  96: 'Mở khóa Hang Rồng Đuôi Gai Hungary Huyền Thoại (960 🌟)!',
  100: 'Đạt Cấp 100 — Hào Quang Bội Thu Toàn Điền Trang (+50% Sản Lượng)!',
  102: 'Mở khóa Tiệm Đũa Phép Ollivanders lịch sử giữa ngõ cổ Hogsmeade – Hẻm Xéo!',
  104: 'Mở khóa Tiệm Trò Đùa Pháp Thuật Nhà Weasley rực rỡ pháo hoa Fred & George!',
  107: 'Mở khóa Nhà Ga Hogsmeade & Đầu Máy Hơi Nước Đỏ Thẫm Hogwarts Express!',
  108: 'Hào Quang Bội Thu Toàn Điền Trang lên +65% Sản Lượng!',
  110: 'Mở khóa Ngân Hàng Phù Thủy Gringotts mái vòm đồng thau & rồng đá uy nghi!',
  112: 'Mở khóa Tháp Độc Dược & Cửa Tiệm Slug & Jiggers chưng cất tinh dầu phép thuật!',
  115: 'Mở khóa Khán Đài Quidditch Tứ Đại Nhà & Vòng Ghi Điểm Vàng — Hào Quang Bội Thu +80%!',
  117: 'Mở khóa Tháp Thiên Văn & Kính Viễn Vọng Hoàng Kim soi bầu trời tinh tú Hogwarts!',
  120: 'Đỉnh Cấp 120 — Mở khóa Đại Sảnh Đường & Lâu Đài Hogwarts Huyền Thoại (+100% Sản Lượng Toàn Điền Trang)! Từ đây tiến độ đổi thành bậc Danh Vọng.',
};

const UNLOCKED_ITEMS_BY_LEVEL = new Map<number, string[]>();
for (const c of CATALOG) {
  if (c.isThemeParkLegacy || c.category === 'terrain') continue;
  const list = UNLOCKED_ITEMS_BY_LEVEL.get(c.unlockLevel);
  if (list) list.push(c.id);
  else UNLOCKED_ITEMS_BY_LEVEL.set(c.unlockLevel, [c.id]);
}

const UNLOCKED_ZONE_BY_LEVEL = new Map<number, ZoneId>();
for (const z of ZONES) {
  if (z.unlockLevel > 1 && !UNLOCKED_ZONE_BY_LEVEL.has(z.unlockLevel)) {
    UNLOCKED_ZONE_BY_LEVEL.set(z.unlockLevel, z.id);
  }
}

function buildLevelRewardInfo(rawLevel: number): LevelRewardInfo {
  const level = Number.isFinite(rawLevel)
    ? Math.max(1, Math.min(MAX_LEVEL, Math.floor(rawLevel)))
    : 1;
  const xpRequired =
    level === 1
      ? 0
      : Math.round(35 + Math.pow(level - 1, 1.58) * 28);

  const rewardSickle = Math.round(40 + level * 25 + Math.pow(level, 1.45) * 6);
  const rewardTimeSand = level === MAX_LEVEL ? 15 : level % 5 === 0 ? 3 : level % 2 === 0 ? 1 : 0;

  return {
    level,
    xpRequired,
    rewardSickle,
    rewardTimeSand,
    titleUnlock: TITLES_BY_MILESTONE[level],
    unlockedItemIds: UNLOCKED_ITEMS_BY_LEVEL.get(level) ?? [],
    unlockedZoneId: UNLOCKED_ZONE_BY_LEVEL.get(level),
    milestoneNote: MILESTONE_NOTES[level],
    trialRequirement: level < MAX_LEVEL ? getLevelTrialRequirement(level) : undefined,
  };
}

export const LEVELS: LevelRewardInfo[] = Array.from({ length: MAX_LEVEL }, (_, i) => buildLevelRewardInfo(i + 1));

export type RoadmapEraFilter = 'all' | 'classic' | 'prestige' | 'legend';

/** Lộ trình cấp: 'all' là các mốc lớn, ba bộ lọc còn lại liệt kê đủ từng cấp của chặng đó. */
export function getRoadmapMilestoneLevels(
  currentLevel: number,
  era: RoadmapEraFilter = 'all'
): LevelRewardInfo[] {
  if (era === 'classic') return LEVELS.slice(0, 40);
  if (era === 'prestige') return LEVELS.slice(40, 80);
  if (era === 'legend') return LEVELS.slice(80);
  return LEVELS.filter(
    (info) =>
      info.level === currentLevel ||
      info.level % 10 === 0 ||
      Boolean(info.titleUnlock || info.milestoneNote || info.unlockedZoneId)
  );
}

export function getLevelInfo(level: number): LevelRewardInfo {
  const safe = Number.isFinite(level) ? Math.max(1, Math.min(MAX_LEVEL, Math.floor(level))) : 1;
  return LEVELS[safe - 1]!;
}

export function getNextLevelXp(level: number): number {
  return getLevelInfo(level + 1).xpRequired;
}

export function getPlayerTitle(level: number, fameRank = 0): string {
  let current = TITLES_BY_MILESTONE[1]!;
  for (const [lvStr, title] of Object.entries(TITLES_BY_MILESTONE)) {
    if (level >= Number(lvStr)) current = title;
  }
  for (const [rank, title] of FAME_TITLES) {
    if (fameRank >= rank) current = title;
  }
  return fameRank > 0 ? `${current} · Danh Vọng ${fameRank.toLocaleString('vi-VN')}` : current;
}
