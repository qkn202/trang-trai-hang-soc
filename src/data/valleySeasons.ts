import { gameCalendar, gameDate, gameMidnight } from '../sim/gameClock';

// Lịch mùa duy nhất của thung lũng, tính theo ngày thật.
// Cảnh vật, thời tiết, ưu đãi cây trồng, hội thi và mùa chơi đều đọc từ đây.
// (Trước 12/2026 mùa được suy từ cấp người chơi, nên người chơi cấp 46–60 kẹt mãi trong mùa đông.)

export type SeasonId = 'spring' | 'summer' | 'autumn' | 'winter';

export type ValleySeasonKey =
  | 'xuan_tet'
  | 'xuan_gieo_hat'
  | 'ha_quidditch'
  | 'ha_mat_ong'
  | 'thu_den_long'
  | 'dong_yule';

export interface ValleySeasonDef {
  key: ValleySeasonKey;
  seasonId: SeasonId;
  nameVi: string;
  taglineVi: string;
  /** Ngày mở mùa (tháng 1–12). Mùa khép lại ngay trước khi mùa kế tiếp mở. */
  startMonth: number;
  startDay: number;
}

/** Sáu mùa mỗi năm, mỗi mùa khoảng 8 tuần. Mùa Yule khớp với `getActiveFestival()` (15/11 đến hết 5/1). */
export const VALLEY_SEASONS: readonly ValleySeasonDef[] = [
  {
    key: 'xuan_tet',
    seasonId: 'spring',
    nameVi: 'Mùa Tết Hang Sóc',
    taglineVi: 'Dọn vườn đón Tết, hái lộc đầu xuân cùng Bà Molly',
    startMonth: 1,
    startDay: 6,
  },
  {
    key: 'xuan_gieo_hat',
    seasonId: 'spring',
    nameVi: 'Mùa Gieo Hạt',
    taglineVi: 'Hoa nở khắp thung lũng, nhà kính Bà Sprout mở cửa',
    startMonth: 3,
    startDay: 6,
  },
  {
    key: 'ha_quidditch',
    seasonId: 'summer',
    nameVi: 'Mùa Quidditch',
    taglineVi: 'Lúa mì vàng đồng, bốn Nhà tranh Cúp',
    startMonth: 5,
    startDay: 6,
  },
  {
    key: 'ha_mat_ong',
    seasonId: 'summer',
    nameVi: 'Mùa Mật Ong',
    taglineVi: 'Ong về tổ, hội làng và pháo hoa bờ hồ',
    startMonth: 7,
    startDay: 6,
  },
  {
    key: 'thu_den_long',
    seasonId: 'autumn',
    nameVi: 'Mùa Đèn Lồng',
    taglineVi: 'Rước đèn Trung Thu, bí ngô khổng lồ của Bác Hagrid',
    startMonth: 9,
    startDay: 12,
  },
  {
    key: 'dong_yule',
    seasonId: 'winter',
    nameVi: 'Mùa Yule',
    taglineVi: 'Tuyết phủ Hogsmeade, Dạ Vũ Giáng Sinh ở Đại Sảnh',
    startMonth: 11,
    startDay: 15,
  },
];

const DAY_MS = 86_400_000;

export interface ValleySeasonWindow {
  def: ValleySeasonDef;
  /** Khóa duy nhất cho một mùa cụ thể, ví dụ `2026-dong_yule` (lấy năm của ngày mở mùa). */
  id: string;
  startsAt: Date;
  endsAt: Date;
  /** Ngày thứ mấy của mùa, bắt đầu từ 1. */
  dayIndex: number;
  totalDays: number;
  /** Tuần thứ mấy của mùa, bắt đầu từ 1. */
  weekIndex: number;
  totalWeeks: number;
}

function seasonStart(def: ValleySeasonDef, year: number): Date {
  return gameMidnight(year, def.startMonth, def.startDay);
}

/** Mùa đang diễn ra tại thời điểm `now` (theo lịch Việt Nam, giống lịch lễ hội và làm mới hằng ngày). */
export function getValleySeason(now: Date = gameDate()): ValleySeasonWindow {
  const safeNow = Number.isFinite(now.getTime()) ? now : gameDate();
  const { year } = gameCalendar(safeNow);
  let index = VALLEY_SEASONS.length - 1;
  let startYear = year - 1;
  for (let i = 0; i < VALLEY_SEASONS.length; i++) {
    if (seasonStart(VALLEY_SEASONS[i], year).getTime() <= safeNow.getTime()) {
      index = i;
      startYear = year;
    }
  }
  const def = VALLEY_SEASONS[index];
  const nextIsNewYear = index === VALLEY_SEASONS.length - 1;
  const next = VALLEY_SEASONS[(index + 1) % VALLEY_SEASONS.length];
  const startsAt = seasonStart(def, startYear);
  const endsAt = seasonStart(next, nextIsNewYear ? startYear + 1 : startYear);
  const dayIndex = Math.floor((safeNow.getTime() - startsAt.getTime()) / DAY_MS) + 1;
  const totalDays = Math.round((endsAt.getTime() - startsAt.getTime()) / DAY_MS);
  return {
    def,
    id: `${startYear}-${def.key}`,
    startsAt,
    endsAt,
    dayIndex,
    totalDays,
    weekIndex: Math.floor((dayIndex - 1) / 7) + 1,
    totalWeeks: Math.ceil(totalDays / 7),
  };
}
