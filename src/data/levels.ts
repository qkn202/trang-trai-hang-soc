import { LevelRewardInfo, LevelTrialRequirement, MinigameTrialKind, ZoneId } from '../types/game';
import { CATALOG } from './catalog';
import { ZONES } from './zones';

export const MAX_LEVEL = 7777;

/**
 * Số màn mini-game mới (hoặc Rương Mùa Gặt Nông Trại) cần vượt qua ở Cấp `level` để thăng lên `level + 1`.
 * - Cấp 1 -> 100: giữ nguyên đường cong kinh điển 3.435 màn.
 * - Cấp 101 -> 7.777 (Cấp Huyền Thoại Điền Trang): nhịp thăng cấp 5–6 màn/cấp (tổng ~46.869 tiến độ,
 *   khớp 1:1 với 46.662 màn của 6 Tháp Khảo Thí × 7.777 màn cộng thêm Rương Mùa Gặt thuần làm vườn).
 */
export function getWinsRequiredForNextLevel(level: number): number {
  const lv = Math.max(1, Math.floor(level));
  if (lv <= 3) return 1; // Lv 1->4: 1 màn/cấp (3 màn đầu làm quen cực nhanh)
  if (lv <= 7) return 3; // Lv 4->8: 3 màn/cấp
  if (lv <= 15) return 8; // Lv 8->16: 8 màn/cấp
  if (lv <= 30) return 18; // Lv 16->31: 18 màn/cấp
  if (lv <= 50) return 32; // Lv 31->51: 32 màn/cấp
  if (lv <= 75) return 46; // Lv 51->76: 46 màn/cấp
  if (lv <= 100) return 54; // Lv 76->101: 54 màn/cấp
  if (lv <= 2776) return 5; // Lv 101->2.777: 5 tiến độ/cấp
  return 6; // Lv 2.777->7.777: 6 tiến độ/cấp
}

export const TOTAL_WINS_FOR_MAX_LEVEL = Array.from({ length: MAX_LEVEL - 1 }, (_, i) =>
  getWinsRequiredForNextLevel(i + 1)
).reduce((acc, n) => acc + n, 0);

const FEATURED_DISCIPLINE_ROTATION: ReadonlyArray<{
  kind: MinigameTrialKind;
  icon: string;
  shortVi: string;
  descVi: string;
}> = [
  {
    kind: 'match3',
    icon: '🍬',
    shortVi: 'Bùa Gặt Honeydukes',
    descVi: 'Vượt màn mới Bùa Gặt Honeydukes (7.777 màn) để tích tiến độ lên cấp + nhận thưởng Sao Đề Cử, +1 ⏳ Cát & +35% Sickle!',
  },
  {
    kind: 'caro',
    icon: '🧨',
    shortVi: 'Dò Mìn Phép Thuật',
    descVi: 'Mở sạch bãi đá cổ và cắm cờ chuẩn xác trong Dò Mìn Phép Thuật (7.777 màn) để tích tiến độ lên cấp + thưởng Sao Đề Cử & +1 ⏳ Cát!',
  },
  {
    kind: 'sudoku',
    icon: '🔢',
    shortVi: 'Số Học Huyền Bí',
    descVi: 'Điền chuẩn xác bảng 9×9 trong Số Học Huyền Bí (7.777 màn) để tích tiến độ lên cấp + thưởng Sao Đề Cử & +1 ⏳ Cát!',
  },
  {
    kind: 'chess',
    icon: '🎯',
    shortVi: 'Bắn Cá Hồ Đen',
    descVi: 'Điều khiển đại bác ngọc trai săn đàn cá phép trong Bắn Cá Hồ Đen (7.777 màn) để tích tiến độ lên cấp + thưởng Sao Đề Cử & +1 ⏳ Cát!',
  },
  {
    kind: 'blocks',
    icon: '🦄',
    shortVi: 'Sinh Vật Huyền Bí',
    descVi: 'Ghép đôi các loài trong Sinh Vật Huyền Bí bằng đường nối tối đa 3 đoạn thẳng (7.777 màn) để tích tiến độ lên cấp + thưởng Sao Đề Cử & +1 ⏳ Cát!',
  },
  {
    kind: 'jigsaw',
    icon: '🧩',
    shortVi: 'Tranh Ghép Phép Thuật',
    descVi: 'Phục chế bức tranh thế giới phù thủy trong Tranh Ghép Phép Thuật (7.777 màn) để tích tiến độ lên cấp + thưởng Sao Đề Cử & +1 ⏳ Cát!',
  },
];

/**
 * Môn Đề Cử Cụ Dumbledore ở mỗi Cấp Điền Trang:
 * Vượt màn mới ở BẤT KỲ mini-game nào (chưa chạm trần 7.777/7.777) đều cộng +1 tiến độ lên cấp;
 * chơi đúng Môn Đề Cử nhận thêm +1 🌟 Sao mở màn cấp (và mỗi 5 trận đề cử), +1 ⏳ Cát & +35% Sickle!
 */
export function getLevelTrialRequirement(
  level: number,
  maxedKinds?: ReadonlySet<MinigameTrialKind>
): LevelTrialRequirement {
  const safeLv = Math.max(1, Math.min(MAX_LEVEL, Math.floor(level)));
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
  const winsReq = getWinsRequiredForNextLevel(safeLv);
  return {
    kind: entry.kind,
    icon: entry.icon,
    shortVi: entry.shortVi,
    titleVi: `Đề cử Cấp ${safeLv} → ${safeLv + 1} (${winsReq} màn): ${entry.shortVi}`,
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
  96: 'Bậc Thầy Thuần Rồng Đỉnh 777',
  100: 'Huyền Thoại Kiến Tạo Điền Trang (Cấp 100)',
  150: 'Nghệ Nhân Đũa Phép Hẻm Xéo',
  300: 'Chủ Tiệm Trò Đùa Pháp Thuật Nhà Weasley',
  500: 'Trưởng Ga Tốc Hành Hogwarts Express',
  777: 'Đại Hiền Triết Thất Tinh Hang Sóc (Cấp 777)',
  1000: 'Tổng Quản Ngân Khố Phù Thủy Gringotts',
  1777: 'Đại Sư Độc Dược & Cố Vấn Hogwarts',
  2777: 'Đội Trưởng Quidditch Tứ Đại Nhà',
  4777: 'Bậc Thầy Thiên Văn & Tinh Tú Cổ Đại',
  6000: 'Hội Trưởng Hội Đồng Phù Thủy Thung Lũng',
  7777: 'Chí Tôn Huyền Thoại Điền Trang Hogwarts (Cấp 7.777)',
};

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
  17: 'Mở khóa Tiệm Kẹo Công Tước Mật (Honeydukes) — cổng tắt vào Gác Xép Bùa Gặt Honeydukes 7.777 màn!',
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
  100: 'Đạt Cấp 100 — Hào Quang Bội Thu Toàn Điền Trang (+50% Sản Lượng) & Khai Mở Kỷ Nguyên 7.777 Cấp!',
  150: 'Mở khóa Tiệm Đũa Phép Ollivanders lịch sử giữa ngõ cổ Hogsmeade – Hẻm Xéo!',
  300: 'Mở khóa Tiệm Trò Đùa Pháp Thuật Nhà Weasley rực rỡ pháo hoa Fred & George!',
  500: 'Mở khóa Nhà Ga Hogsmeade & Đầu Máy Hơi Nước Đỏ Thẫm Hogwarts Express!',
  777: 'Kỳ Tích Thất Tinh Cấp 777 — Nâng Hào Quang Bội Thu Toàn Điền Trang lên +65% Sản Lượng!',
  1000: 'Mở khóa Ngân Hàng Phù Thủy Gringotts mái vòm đồng thau & rồng đá uy nghi!',
  1777: 'Mở khóa Tháp Độc Dược & Cửa Tiệm Slug & Jiggers chưng cất tinh dầu phép thuật!',
  2777: 'Mở khóa Khán Đài Quidditch Tứ Đại Nhà & Vòng Ghi Điểm Vàng — Hào Quang Bội Thu +80%!',
  4777: 'Mở khóa Tháp Thiên Văn & Kính Viễn Vọng Hoàng Kim soi bầu trời tinh tú Hogwarts!',
  6000: 'Danh hiệu Hội Trưởng Hội Đồng Phù Thủy Thung Lũng (Cấp 6.000)!',
  7777: 'Chạm Đỉnh Tối Thượng Cấp 7.777 — Mở khóa Đại Sảnh Đường & Lâu Đài Hogwarts Huyền Thoại (+100% Sản Lượng Toàn Điền Trang)!',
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

const BASE_LV100_SICKLE = Math.round(40 + 100 * 25 + Math.pow(100, 1.45) * 6);

export const LEVELS: LevelRewardInfo[] = Array.from({ length: MAX_LEVEL }, (_, idx) => {
  const level = idx + 1;
  // Smooth monotonic XP curve from Lv 1 -> 7,777
  const xpRequired =
    level === 1
      ? 0
      : Math.round(35 + Math.pow(level - 1, 1.58) * 28);

  const rewardSickle =
    level <= 100
      ? Math.round(40 + level * 25 + Math.pow(level, 1.45) * 6)
      : BASE_LV100_SICKLE + Math.round((level - 100) * 18 + Math.sqrt(level - 100) * 140);

  const rewardTimeSand =
    level <= 100
      ? level % 5 === 0
        ? 3
        : level % 2 === 0
          ? 1
          : 0
      : level === MAX_LEVEL || level % 500 === 0
        ? 15
        : level % 100 === 0
          ? 8
          : level % 25 === 0
            ? 4
            : level % 5 === 0
              ? 2
              : level % 2 === 0
                ? 1
                : 0;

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
});

export type RoadmapEraFilter = 'all' | 'classic' | 'prestige' | 'legend';

/**
 * Trả về danh sách cột mốc gọn (~35–60 mốc thay vì render 7.777 thẻ DOM) để hộp thoại Lộ Trình mượt tức thì.
 */
export function getRoadmapMilestoneLevels(
  currentLevel: number,
  era: RoadmapEraFilter = 'all'
): LevelRewardInfo[] {
  const safeCur = Math.max(1, Math.min(MAX_LEVEL, Math.floor(currentLevel || 1)));
  const specialSet = new Set([777, 1777, 2777, 3777, 4777, 5777, 6777, MAX_LEVEL, safeCur]);
  const out: LevelRewardInfo[] = [];

  for (const lv of LEVELS) {
    const n = lv.level;
    if (era === 'classic' && n > 100) continue;
    if (era === 'prestige' && (n <= 100 || n > 1000)) continue;
    if (era === 'legend' && n <= 1000) continue;

    const isMajor =
      lv.unlockedItemIds.length > 0 ||
      Boolean(lv.unlockedZoneId) ||
      Boolean(lv.milestoneNote) ||
      Boolean(lv.titleUnlock) ||
      specialSet.has(n);

    const isInterval =
      n <= 100
        ? n % 10 === 0
        : n <= 1000
          ? n % 100 === 0
          : n <= 3000
            ? n % 250 === 0
            : n % 500 === 0;

    if (isMajor || isInterval) {
      out.push(lv);
    }
  }
  return out;
}

export function getLevelInfo(level: number): LevelRewardInfo {
  const clamped = Math.max(1, Math.min(MAX_LEVEL, level));
  return LEVELS[clamped - 1];
}

export function getNextLevelXp(level: number): number {
  if (level >= MAX_LEVEL) return LEVELS[MAX_LEVEL - 1].xpRequired;
  return LEVELS[level].xpRequired;
}

export function getPlayerTitle(level: number): string {
  let current = TITLES_BY_MILESTONE[1];
  for (const [lvStr, title] of Object.entries(TITLES_BY_MILESTONE)) {
    if (level >= Number(lvStr)) {
      current = title;
    }
  }
  return current;
}
