/**
 * Mô hình giá của trang trại. Giá mua suy ra từ thời gian hoàn vốn và cấp mở khóa thay vì nhân đều một hệ số,
 * vì thu nhập mỗi ngày tăng theo cấp còn giá gốc trong danh mục chỉ thể hiện món nào sang hơn món nào.
 * Kiểm tra bằng `src/sim/__tests__/economyBalance.test.ts`.
 */

/** Giá trong danh mục (30 Sickle một thửa ruộng) đổi sang mặt bằng thu nhập hiện nay. */
export const SICKLE_PRICE_SCALE = 5;

/**
 * Đơn cú trả gấp chừng 2,8 lần giá bán thô, nên giao hàng luôn là nguồn thu chính.
 * Không nâng tùy tiện: HPVN cho đổi Sickle sang tiền của diễn đàn, thu nhập mỗi ngày phải giữ gần mức cũ.
 */
export const ORDER_PRICE_SCALE = 1.5;

/** Khoảng cách giữa các lần ghé trại của người chơi đều: 7h, 12h, 18h và 22h. */
const VISIT_GAPS_SEC = [5, 6, 4, 9].map((hours) => hours * 3600);

const roundPrice = (value: number): number => {
  const step = value < 1_000 ? 5 : value < 10_000 ? 50 : 100;
  return Math.max(step, Math.round(value / step) * step);
};

/** Giá trang trí, đường đi, địa hình: món mở ở cấp cao đắt dần theo thu nhập (cấp 1 ×1, cấp 60 ×4, cấp 120 ×7). */
export function scaledItemPrice(designPrice: number, unlockLevel: number): number {
  return roundPrice(designPrice * SICKLE_PRICE_SCALE * (1 + (Math.max(1, unlockLevel) - 1) / 20));
}

/** Số chu kỳ thu được trong một ngày nếu ghé trại 4 lần, có tính sức chứa của công trình. */
export function collectableCyclesPerDay(cycleSec: number, maxStorageCycles: number): number {
  if (cycleSec <= 0) return 0;
  return VISIT_GAPS_SEC.reduce((sum, gap) => sum + Math.min(maxStorageCycles, Math.floor(gap / cycleSec)), 0);
}

/** Thu nhập thụ động mỗi ngày của một công trình 1★ mở ở cấp này. */
export function passiveIncomePerDay(unlockLevel: number): number {
  return 20 + 5 * Math.max(1, Math.min(120, unlockLevel));
}

/** Mua công trình thì mấy ngày hoàn vốn: 3 ngày ở cấp 1, 9 ngày ở cấp 120. */
export function purchasePaybackDays(unlockLevel: number): number {
  return 3 + Math.min(120, unlockLevel) / 20;
}

/** Nâng 1★→2★, 2★→3★, 3★→4★, 4★→5★ thì mấy ngày hoàn vốn. */
export const STAR_UPGRADE_PAYBACK_DAYS = [4, 5.5, 7, 9] as const;

export function incomeBuildingPrice(dailyIncome: number, unlockLevel: number): number {
  return roundPrice(dailyIncome * purchasePaybackDays(unlockLevel));
}

export function starUpgradePrice(dailyIncome: number, incomeGain: number, currentStars: number): number {
  const days = STAR_UPGRADE_PAYBACK_DAYS[Math.max(0, Math.min(3, currentStars - 1))]!;
  return roundPrice(dailyIncome * incomeGain * days);
}

/** 12 ô đầu giá gốc, sau đó mỗi ô ruộng hay đồng cỏ thêm 4% cộng dồn: ô thứ 60 gấp 6,6 lần, ô thứ 100 gấp 31 lần. */
export function plotPrice(basePrice: number, ownedPlots: number): number {
  return roundPrice(Math.min(1_000_000, basePrice * Math.pow(1.04, Math.max(0, ownedPlots - 12))));
}

/** Số Sickle chợ làng trả giá đủ mỗi ngày cho nông sản bán thẳng (gặt, bán kho, kho tràn). */
export function marketDailyQuota(level: number): number {
  return 400 + 40 * Math.max(1, Math.min(120, level));
}

/** Phần vượt hạn mức trong ngày chỉ được trả bằng này, nên đơn hàng và chế biến luôn lời hơn bán thô. */
export const MARKET_GLUT_RATE = 0.1;

export function marketPayout(gross: number, soldToday: number, quota: number): number {
  const full = Math.max(0, Math.min(gross, quota - soldToday));
  return Math.round(full + (gross - full) * MARKET_GLUT_RATE);
}
