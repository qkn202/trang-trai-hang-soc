// Đơn có hai cách trả: lấy Sickle như cũ, hoặc nhường Sickle để lấy món quà định sẵn cho đơn đó. Luật thuần, màn hình ở
// haicachbang.js.
// Quà chỉ là tim, phấn giống lạ hay đồ bày sân, không thứ nào bán lại lấy Sickle được. Lấy quà vẫn tính vào số đơn
// trong ngày.
import { CHUONG2, ITEMS, capDon, deliver, dem, giaoCho, has, phanNay, stock } from './rules.js';
import { QUAY_TRANG } from './homnay.js';
import { THICH, congTim, nhanTim } from './than.js';
import { giongGan, tangPhan } from './laigiong.js';
export const TIM_QUA = 2,
  MON_TOI_DA = 6;
const bam = (t) => {
  let h = 7;
  for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) >>> 0;
  return h;
};
const hat = (o) => bam(`${o.say}|${o.l ?? 0}|${o.them?.[0] ?? ''}`);
/** Món bày sân có tổng giá gần mà không vượt giá đơn. Cấp chưa tới thì chưa tặng món đó. */
function monVua(s, o, h) {
  const L = QUAY_TRANG.map(([k]) => [k, Math.min(MON_TOI_DA, Math.floor(o.xu / ITEMS[k].gia))]).filter(
    ([k, n]) => n > 0 && (ITEMS[k].cap ?? 0) <= capDon(s),
  );
  if (!L.length) return null;
  const dat = ([k, n]) => n * ITEMS[k].gia,
    cao = Math.max(...L.map(dat)),
    V = L.filter((q) => dat(q) >= cao * 0.7),
    [k, n] = V[h % V.length];
  return { loai: 'mon', k, n };
}
/**
 * Quà của đơn o, null là đơn này chỉ trả Sickle. Tính từ chính đơn đó nên mở lại trại vẫn đúng món ấy; quà không hợp
 * lúc này thì đổi sang đồ bày sân.
 */
export function quaDon(s, o) {
  if (!o || s.story < CHUONG2 || o.id || o.nho || o.lon || o.tra || o.viec || !(o.xu > 0) || phanNay(s) < 1)
    return null; /* cú đã mệt thì không chở quà */
  const h = hat(o),
    loai = h % 3,
    w = o.who ?? 'molly';
  if (loai === 0 && THICH[w] && nhanTim(s, w)) return { loai: 'tim', w, n: TIM_QUA };
  const id = loai === 1 ? giongGan(s) : null;
  return id ? { loai: 'phan', id, n: 1 } : monVua(s, o, Math.floor(h / 3));
}
/** Giao đơn i (-1 là đơn chính) rồi lấy quà thay Sickle. Trả về { o, q, moc, qua, phan }, null là chưa giao được. */
export function layQua(s, i) {
  const o = i < 0 ? s.order : s.cho?.[i],
    q = quaDon(s, o);
  if (!q || !has(s, o.need) || !(i < 0 ? deliver(s, true) : giaoCho(s, i, true))) return null;
  dem(s, 'layqua');
  if (q.loai === 'tim') return { o, q, ...congTim(s, q.w, q.n) };
  if (q.loai === 'phan') {
    dem(s, 'layphan');
    return { o, q, phan: tangPhan(s, q.id) };
  }
  s.co[q.k] = stock(s, q.k) + q.n;
  return { o, q };
}
const nguyen = (v) => Math.floor(Number(v) || 0);
/** Máy chủ soi. Khuôn: chưa xong chương hai thì chưa có đơn nào lấy quà; phấn không nhiều hơn số lần lấy quà. */
export const khuonHaiCach = (s) => {
  const a = s.dem?.layqua,
    b = s.dem?.layphan;
  return (s.haiCach !== undefined && s.haiCach !== 1) ||
    [a, b].some((n) => n !== undefined && !Number.isInteger(n)) ||
    nguyen(b) > nguyen(a) ||
    (a && s.story < CHUONG2)
    ? ['haicach']
    : [];
};
/**
 * Mỗi lần lấy quà là một đơn đã giao, và mỗi lần chỉ được một thứ: lấy tim hay lấy đồ thì không có phấn. d(k): số đếm
 * tăng thêm giữa hai bản.
 */
export const kiemHaiCach = (d) =>
  d('layqua') > Math.max(0, d('don')) || d('layphan') > d('layqua') ? ['haicach'] : [];
