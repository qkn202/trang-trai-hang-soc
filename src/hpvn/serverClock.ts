import { deviceEstimateSinceSync, isClockTrusted, trustClock } from '../sim/gameClock';

/**
 * Lấy giờ máy chủ từ tiêu đề `Date` của một tệp tĩnh của chính trang game. Cùng nguồn, không gửi dữ liệu người chơi,
 * không gọi dịch vụ ngoài. Khi cổng HPVN trả kèm `serverNow` trong `op: load/save` thì dùng thẳng giờ đó (bridge.ts).
 */
const PROBE_URL = '/game/trang-trai-hang-soc/sprites/ui_icon_staff.webp';
const RESYNC_EVERY_MS = 15 * 60_000;
const RETRY_DELAYS_MS = [4_000, 12_000, 30_000];

export async function readServerTime(timeoutMs = 4_000): Promise<number | null> {
  const startedAt = performance.now();
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), timeoutMs);
  try {
    // HEAD và tham số riêng mỗi lần: tránh nhận lại phản hồi cũ từ bộ nhớ đệm của trình duyệt hay CDN
    const res = await fetch(`${PROBE_URL}?clock=${Math.random().toString(36).slice(2)}`, {
      method: 'HEAD',
      cache: 'no-store',
      signal: abort.signal,
    });
    const header = res.headers.get('date');
    if (!header || Number(res.headers.get('age') || 0) > 5) return null;
    const serverMs = Date.parse(header);
    // Tiêu đề chỉ có độ mịn 1 giây: cộng nửa giây và nửa thời gian đi về
    return Number.isFinite(serverMs) ? serverMs + 500 + (performance.now() - startedAt) / 2 : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

let onClockJump: ((deltaMs: number) => void) | null = null;

/** Cổng HPVN gửi kèm giờ máy chủ trong phản hồi tải/lưu trại. */
export function acceptServerNow(serverNow: unknown): void {
  if (typeof serverNow !== 'number') return;
  const jump = trustClock(serverNow);
  if (jump !== 0) onClockJump?.(jump);
}

/** Đồng bộ một lần trước khi mở trại. Hết `timeoutMs` thì chơi tiếp bằng giờ thiết bị và thử lại sau. */
export async function syncClockOnce(timeoutMs = 2_500): Promise<number> {
  const serverMs = await readServerTime(timeoutMs);
  return serverMs === null ? 0 : trustClock(serverMs);
}

/** Giữ đồng hồ đúng suốt phiên chơi: khi quay lại tab, khi có mạng lại, và mỗi 15 phút. */
export function keepClockInSync(onJump: (deltaMs: number) => void): void {
  onClockJump = onJump;
  let running = false;
  const resync = async (attempt = 0): Promise<void> => {
    if (running && attempt === 0) return;
    running = true;
    const serverMs = await readServerTime();
    const retryDelay = RETRY_DELAYS_MS[attempt];
    if (serverMs === null && retryDelay !== undefined) {
      setTimeout(() => void resync(attempt + 1), retryDelay);
      return;
    }
    running = false;
    // Hỏi mãi không được: lấy giờ thiết bị trôi từ lần đồng bộ trước, để máy vừa ngủ dậy không mất thời gian chờ
    const nextMs = serverMs ?? (isClockTrusted() ? deviceEstimateSinceSync() : null);
    const jump = nextMs === null ? 0 : trustClock(nextMs);
    if (jump !== 0) onJump(jump);
  };
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) void resync();
  });
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) void resync();
  });
  window.addEventListener('online', () => void resync());
  setInterval(() => {
    if (!document.hidden) void resync();
  }, RESYNC_EVERY_MS);
  if (!isClockTrusted()) void resync();
}
