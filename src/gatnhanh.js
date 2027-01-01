// Gặt hết và gieo lại bằng một nút: chỉ là tiện tay. Sản lượng, đất, sổ sách vẫn đi qua harvest và sow như làm từng
// luống, nên máy chủ không phải chép gì thêm.
import { CHUONG1, coMon } from './rules.js';

export const GAT_LUONG = 10,
  GAT_CHIN = 5;
export const luongChin = (s) => s.plots.flatMap((p, i) => (p.crop && p.g >= 1 ? [i] : []));
/** Nút Gặt chỉ có ở trại đã rộng (hết chương một) mà đang chín nhiều. */
export const gatDuoc = (s) => s.story >= CHUONG1 && s.plots.length >= GAT_LUONG && luongChin(s).length >= GAT_CHIN;
/** ds: [[luống, giống vừa gặt]]. Chỉ giữ luống còn trống mà gieo tay cũng gieo được. */
export const gieoDuoc = (s, ds) => ds.filter(([i, c]) => s.plots[i] && !s.plots[i].crop && coMon(s, c));
