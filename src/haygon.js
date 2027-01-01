// Hàng món của khay Xây lúc thu gọn. Tách riêng cho nhẹ: danh sách ngăn và phần tìm chỉ cần khi mở khay lớn.
import * as R from './rules.js';

/** Món cơ bản luôn có ở khay thu gọn khi chưa đủ món vừa dùng. */
export const CO_BAN = ['luong', 'rao', 'da', 'hoa', 'den', 'bon', 'ghe', 'cay', 'gieng', 'bunhin'];
/**
 * Hàng thu gọn: món đang cần, món vừa dùng, món có sẵn, rồi món cơ bản cho đủ hàng. co: món nào dựng được hay đang có;
 * can: món việc truyện đang cần.
 */
export function hangGon(s, co, can, vua = [], toiThieu = 8) {
  const L = new Set(),
    them = (D) => {
      for (const k of D) if (co.includes(k)) L.add(k);
    };
  them(can);
  if (s.plots.length < Math.min(R.LUONG_NHA, R.maxLuong(s))) them(['luong']);
  them(vua.slice(0, 8));
  them(co.filter((k) => R.stock(s, k) > 0));
  if (L.size < toiThieu) them(CO_BAN);
  return [...L];
}
