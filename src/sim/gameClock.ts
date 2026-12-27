/**
 * Đồng hồ của trò chơi: nơi duy nhất trả lời câu hỏi "bây giờ là mấy giờ" cho vụ mùa, xưởng, đơn cú và quà ngày.
 *
 * - Chưa biết giờ máy chủ: dùng giờ thiết bị.
 * - Đã biết giờ máy chủ (`trustClock`): đếm tiếp bằng `performance.now()`, nên chỉnh giờ điện thoại không có tác dụng.
 *
 * File này không import gì để mọi tầng (data, engine, sim, ui, hpvn) đều dùng được mà không tạo vòng lặp.
 */

interface TrustedBase {
  serverMs: number;
  perfMs: number;
  deviceMs: number;
}

let trusted: TrustedBase | null = null;

/** Lệch dưới mức này là sai số mạng và làm tròn giây, không cần chỉnh. */
export const CLOCK_TOLERANCE_MS = 2_000;

const EARLIEST_VALID_MS = Date.UTC(2026, 0, 1);
const LATEST_VALID_MS = Date.UTC(2100, 0, 1);

/** Thay cho `Date.now()` trong toàn bộ logic trò chơi. */
export function gameNow(): number {
  if (!trusted) return Date.now();
  return Math.round(trusted.serverMs + (performance.now() - trusted.perfMs));
}

/** Thay cho `new Date()` trong toàn bộ logic trò chơi. */
export function gameDate(): Date {
  return new Date(gameNow());
}

const VN_OFFSET_MS = 7 * 3_600_000;
const DAY_MS = 86_400_000;
let cachedDay = -1;
let cachedDayKey = '';

/**
 * Ngày của trò chơi dạng `YYYY-MM-DD`, đổi lúc 0 giờ Việt Nam cho mọi người chơi. Không theo múi giờ của thiết bị,
 * nên đổi múi giờ qua lại không làm nhiệm vụ và quà ngày được giao lại.
 */
export function gameDayKey(nowMs = gameNow()): string {
  const day = Math.floor((nowMs + VN_OFFSET_MS) / DAY_MS);
  if (day !== cachedDay) {
    cachedDay = day;
    cachedDayKey = new Date(day * DAY_MS).toISOString().slice(0, 10);
  }
  return cachedDayKey;
}

export interface GameCalendarDate {
  year: number;
  /** 1 đến 12. */
  month: number;
  day: number;
  /** 0 là Chủ nhật. */
  weekday: number;
}

/** Ngày tháng theo lịch Việt Nam của một thời điểm: mọi người chơi cùng đón mùa, lễ hội và sinh nhật dân làng. */
export function gameCalendar(at: Date): GameCalendarDate {
  const vn = new Date(at.getTime() + VN_OFFSET_MS);
  return { year: vn.getUTCFullYear(), month: vn.getUTCMonth() + 1, day: vn.getUTCDate(), weekday: vn.getUTCDay() };
}

/** Thời điểm 0 giờ Việt Nam của một ngày. */
export function gameMidnight(year: number, month: number, day: number): Date {
  return new Date(Date.UTC(year, month - 1, day) - VN_OFFSET_MS);
}

export function isClockTrusted(): boolean {
  return trusted !== null;
}

/**
 * Nhận giờ máy chủ. Trả về số mili giây mà đồng hồ trò chơi vừa nhảy (âm: thiết bị đang chạy nhanh hơn máy chủ),
 * hoặc 0 khi giờ không hợp lệ hoặc lệch không đáng kể.
 */
export function trustClock(serverMs: number): number {
  if (!Number.isFinite(serverMs) || serverMs < EARLIEST_VALID_MS || serverMs > LATEST_VALID_MS) return 0;
  const jump = Math.round(serverMs - gameNow());
  const base: TrustedBase = { serverMs, perfMs: performance.now(), deviceMs: Date.now() };
  if (Math.abs(jump) < CLOCK_TOLERANCE_MS) {
    // Giữ nguyên nhịp đang chạy để thời gian không giật lùi, chỉ ghi nhận mốc mới
    trusted = { ...base, serverMs: gameNow() };
    return 0;
  }
  trusted = base;
  return jump;
}

/**
 * Giờ ước tính theo đồng hồ thiết bị kể từ lần đồng bộ gần nhất. `performance.now()` đứng yên khi máy ngủ trên một số
 * trình duyệt; dùng hàm này khi hỏi lại giờ máy chủ nhiều lần không được, để người chơi không bị mất thời gian ngủ.
 */
export function deviceEstimateSinceSync(): number | null {
  if (!trusted) return null;
  const estimate = trusted.serverMs + (Date.now() - trusted.deviceMs);
  return estimate > gameNow() ? estimate : null;
}

export function resetClockForTests(): void {
  trusted = null;
}

/** Tiền trong game tối đa 999.999.999 nên mọi số lớn hơn mốc này trong bản lưu đều là mốc thời gian. */
const EPOCH_FLOOR_MS = 1_500_000_000_000;

/**
 * Dời mọi mốc thời gian trong `node` đi `deltaMs` (sửa tại chỗ), để thời gian còn lại của mọi việc giữ nguyên.
 * `seen` chặn việc dời hai lần những phần mà hai trạng thái dùng chung.
 */
export function shiftTimes(node: unknown, deltaMs: number, seen: Set<object> = new Set()): void {
  if (!node || typeof node !== 'object' || deltaMs === 0 || seen.has(node)) return;
  seen.add(node);
  const record = node as Record<string, unknown>;
  for (const key in record) {
    const value = record[key];
    if (typeof value === 'number') {
      if (value > EPOCH_FLOOR_MS && value < LATEST_VALID_MS) record[key] = value + deltaMs;
    } else if (value && typeof value === 'object') {
      shiftTimes(value, deltaMs, seen);
    }
  }
}

/** Bản lưu đến từ thiết bị chạy nhanh hơn giờ hiện tại quá mức này thì được kéo về hiện tại. */
const FUTURE_SAVE_TOLERANCE_MS = 2 * 60_000;

/** Kéo một bản lưu "từ tương lai" về hiện tại; mọi vụ mùa còn đúng số phút như lúc lưu. Trả về số ms đã dời. */
export function rewindFutureSave(save: { lastSavedAt?: unknown }, nowMs = gameNow()): number {
  const savedAt = Number(save.lastSavedAt);
  if (!Number.isFinite(savedAt) || savedAt <= nowMs + FUTURE_SAVE_TOLERANCE_MS) return 0;
  const delta = nowMs - savedAt;
  shiftTimes(save, delta);
  return delta;
}
