// Chỗ để từng phần của game góp hàng vào bảng Hôm nay mà không phải sửa sotrai.js: mỗi phần gọi themHang một lần lúc
// nạp tệp.
/** Ba ngăn của bảng: lam (Làm ngay), tuan (Tuần này), duong (Đường dài). */
export const NGAN = { lam: 'Làm ngay', tuan: 'Tuần này', duong: 'Đường dài' };
/**
 * Một hàng: { ma, ngan, thu, ve, du, mo }.
 * ma: tên riêng, dùng làm khoá nút. ngan: một trong ba ngăn. thu: số nhỏ đứng trên.
 * ve(s, so): null khi chưa có gì để hiện, hoặc { hinh, ten, nho, nut } (hinh là khoá ảnh cho so.hinh, ten và nho mỗi dòng một câu).
 * du(s, so): true khi có thứ nhận được hoặc giao được ngay, để hiện chấm đỏ. mo(so): chạm vào thì làm gì.
 */
const HANG = [];
export function themHang(h) {
  const i = HANG.findIndex((q) => q.ma === h.ma);
  if (i >= 0) HANG[i] = h;
  else HANG.push(h);
  HANG.sort((a, b) => a.thu - b.thu);
}
/**
 * Các hàng đang hiện của một ngăn (bỏ trống ngan thì lấy hết): [hàng, { hinh, ten, nho, nut }, có việc làm được ngay].
 */
export const hangNgan = (s, so, ngan) =>
  HANG.filter((h) => !ngan || h.ngan === ngan).flatMap((h) => {
    const v = h.ve(s, so);
    return v ? [[h, v, !!h.du?.(s, so)]] : [];
  });
export const coHangDu = (s, so) => HANG.some((h) => h.ve(s, so) && h.du?.(s, so));
export const hangCua = (ma) => HANG.find((h) => h.ma === ma);
