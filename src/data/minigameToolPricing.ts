/**
 * Quy chuẩn chung cho công cụ hỗ trợ mua bằng Sickle trong mọi mini game:
 * - Tối đa 20 lượt mua bằng Sickle cho MỖI loại công cụ trong 1 màn.
 * - Giá mua tăng theo cấp số nhân với công bội ×1,25, khởi đầu 5.000 Sickle (làm tròn bậc 100):
 *     Lần 1:   5.000  | Lần 2:   6.300  | Lần 3:   7.800  | Lần 4:   9.800
 *     Lần 5:  12.200  | Lần 10: 37.300  | Lần 15: 113.700 | Lần 20: 346.900
 * - Lượt miễn phí / vật phẩm có sẵn trong túi không tính vào 20 lượt mua bằng Sickle.
 */
export const MINIGAME_TOOL_MAX_PURCHASES_PER_STAGE = 20;
export const MINIGAME_TOOL_BASE_SICKLE_COST = 5_000;
export const MINIGAME_TOOL_COST_MULTIPLIER = 1.25;

export function clampMinigameToolCount(
  raw: unknown,
  fallback = MINIGAME_TOOL_MAX_PURCHASES_PER_STAGE
): number {
  if (typeof raw !== 'number' || !Number.isFinite(raw)) return fallback;
  return Math.max(0, Math.min(MINIGAME_TOOL_MAX_PURCHASES_PER_STAGE, Math.round(raw)));
}

/**
 * Tính giá Sickle cho lượt mua kế tiếp (0-indexed: `purchasesMade` = 0..19).
 * Luôn tăng nghiêm ngặt từ 5.000 Sickle (lần 1) tới 346.900 Sickle (lần 20).
 */
export function getMinigameToolSickleCost(purchasesMade: number): number {
  const idx = Math.max(
    0,
    Math.min(
      MINIGAME_TOOL_MAX_PURCHASES_PER_STAGE - 1,
      Math.floor(Number.isFinite(purchasesMade) ? purchasesMade : 0)
    )
  );
  return (
    Math.round(
      (MINIGAME_TOOL_BASE_SICKLE_COST * Math.pow(MINIGAME_TOOL_COST_MULTIPLIER, idx)) / 100
    ) * 100
  );
}

/**
 * Helper trạng thái lượt mua bằng Sickle cho 1 loại công cụ trong 1 màn.
 * Giữ tương thích ngược 100% với snapshot cũ (không có `paidBought`):
 * - Nếu snapshot cũ chưa lưu `paidBought`, bắt đầu bậc giá từ 0 (5.000 Sickle) thay vì nhảy vọt giá.
 * - Khi hoàn tiền (tăng lại `left`), tự động lùi `bought` tương ứng để không bị phạt bậc giá.
 */
export interface MinigamePaidToolCounter {
  left: number;
  bought: number;
}

export function createMinigamePaidToolCounter(
  initialLeft = MINIGAME_TOOL_MAX_PURCHASES_PER_STAGE
): MinigamePaidToolCounter {
  return {
    left: clampMinigameToolCount(initialLeft, MINIGAME_TOOL_MAX_PURCHASES_PER_STAGE),
    bought: 0,
  };
}

export function setMinigamePaidToolLeft(
  counter: MinigamePaidToolCounter,
  nextRaw: number
): void {
  const next = clampMinigameToolCount(nextRaw, counter.left);
  const delta = counter.left - next;
  if (delta > 0) {
    counter.bought = Math.min(MINIGAME_TOOL_MAX_PURCHASES_PER_STAGE, counter.bought + delta);
  } else if (delta < 0) {
    counter.bought = Math.max(0, counter.bought + delta);
  }
  counter.left = next;
}

export function restoreMinigamePaidToolCounter(
  counter: MinigamePaidToolCounter,
  savedLeft: unknown,
  savedBought?: unknown,
  fallbackLeft = MINIGAME_TOOL_MAX_PURCHASES_PER_STAGE
): void {
  counter.left = clampMinigameToolCount(savedLeft, fallbackLeft);
  counter.bought =
    typeof savedBought === 'number' && Number.isFinite(savedBought)
      ? clampMinigameToolCount(savedBought, 0)
      : 0;
}
