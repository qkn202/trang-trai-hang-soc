// Xong việc nào có trả Sickle thì được đổi phần Sickle đó lấy nguyên liệu. Luật thuần; nút và khay chọn ở haicachbang.js.
// Mỗi món đổi theo giá cao hơn trong hai cột GIA (giá trong đơn) và NANG_MON (công làm ra), cộng thêm một nửa, số
// lượng làm tròn xuống. Đo bằng thu/doxu.mjs: người hay đổi lấy món thiếu (:n) kiếm ít Sickle hơn lối cũ, người tính
// từng đơn (:nk) chỉ hơn 1 tới 4%. Việc càng khó, trả càng nhiều
// Sickle, thì đổi được càng nhiều.
// Trong trại: s.laynl = { món: đã lấy từ trước tới giờ }. Nguyên liệu bếp không vào kho trại mà cộng thẳng vào chạn.
import { thieuCuoi } from './chuongbon.js';
import { DS_NL, ME, NL, laNl, nlMo } from './bepluat.js';
import {
  CHUONG1,
  CROPS,
  GIA,
  NANG_MON,
  RECIPES,
  coMon,
  deliver,
  dem,
  duCho,
  duSang,
  giaoCho,
  giaoSang,
  ready,
  tien,
  tienLon,
  trongLo,
} from './rules.js';

/** Một bao phân ngang chừng này Sickle. TY_DOI: đổi sang hàng thì đắt hơn giá gốc chừng này lần. */
export const GIA_PHAN = 50,
  TY_DOI = 1.5;
export const DS_LAY = ['phan', ...Object.keys(CROPS), 'trung', 'tao', 'sua', 'len', ...DS_NL];
const giaKho = (k) => Math.ceil(Math.max(GIA[k], NANG_MON[k]) * TY_DOI);
/** Đổi một món k tốn mấy Sickle. Nguyên liệu bếp tính theo nông sản để làm ra nó. */
export const giaLay = (k) =>
  k === 'phan'
    ? GIA_PHAN
    : laNl(k)
      ? Object.entries(NL[k].tu).reduce((n, [g, q]) => n + giaKho(g) * q, 0) / ME
      : giaKho(k);
/** Trại đã có món này chưa; chưa mở thì không bày ra cho chọn. */
export const moLay = (s, k) => s.story >= CHUONG1 && (k === 'phan' || (laNl(k) ? nlMo(s, k) : coMon(s, k)));
/** Việc ở chỗ i: -1 là việc chính, 0 trở đi là đơn cú, 'lon' là đơn lớn sáng nay. */
export const viecO = (s, i) => (i === 'lon' ? s.sang?.lon : i < 0 ? s.order : s.cho?.[i]) ?? null;
export const xongO = (s, i) => (i === 'lon' ? duSang(s, 'lon') : i < 0 ? ready(s) : duCho(s, i));
/** Việc này đang trả mấy Sickle, tính cả đơn gấp đôi và cú mệt. */
export const xuO = (s, i) => {
  const o = viecO(s, i);
  return !o || s.story < CHUONG1 ? 0 : i === 'lon' ? tienLon(s, o) : tien(s, o);
};
/** Trộn một chuỗi thành số, để xếp thứ tự ngẫu nhiên mà lần nào tính cũng ra như nhau. */
function tron(chu) {
  let h = 0x811c9dc5;
  for (const c of chu) h = Math.imul(h ^ c.charCodeAt(0), 0x01000193);
  h = Math.imul(h ^ (h >>> 15), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return (h ^ (h >>> 16)) >>> 0;
}
/** Mỗi việc chỉ bày chừng này món, chủ game quyết 2027-01-01. */
export const SO_MON = 3;
/**
 * Ba món ngẫu nhiên của việc này: [món, số lượng]. Suy từ số riêng của đơn (danhSo trong luat/don.js) nên mở lại bảng
 * hay đợi bao lâu cũng vẫn là ba món đó. Xét theo giá gốc của đơn, kẻo hết lượt trả gấp đôi thì món bị đổi.
 */
export const dsLay = (s, i) => {
  const o = viecO(s, i),
    xu = xuO(s, i),
    goc = Math.min(xu, o?.xu ?? 0),
    hat = o?.so ?? o?.id ?? `${o?.say}${JSON.stringify(o?.need)}`;
  return DS_LAY.filter((k) => moLay(s, k) && goc >= giaLay(k))
    .map((k) => [tron(`${hat}:${k}`), k])
    .sort((a, b) => a[0] - b[0])
    .slice(0, SO_MON)
    .map(([, k]) => [k, Math.floor(xu / giaLay(k))]);
};
/** Kho đang thiếu gì cho các việc đang nhận, tính cả đồ đem nấu. bo: chỗ của việc sắp giao, không tính nữa. */
export function dangThieu(s, bo = null) {
  const can = { ...thieuCuoi(s) },
    r = {};
  for (const i of [-1, 'lon', ...(s.cho ?? []).keys()])
    if (i !== bo) for (const [k, n] of Object.entries(viecO(s, i)?.need ?? {})) can[k] = (can[k] ?? 0) + n;
  for (const [k, c] of Object.entries(RECIPES)) {
    const n = Math.max(0, (can[k] ?? 0) - (s.bag[k] ?? 0) - trongLo(s, k));
    for (const [g, q] of Object.entries(c.need)) can[g] = (can[g] ?? 0) + n * q;
  }
  for (const k of DS_LAY) if ((can[k] ?? 0) > (s.bag[k] ?? 0)) r[k] = can[k] - (s.bag[k] ?? 0);
  return r;
}
/** Giao việc ở chỗ i rồi lấy món k thay Sickle. Trả về { o, k, n, r }, r là kết quả giao; null là chưa giao được. */
export function layNl(s, i, k) {
  const o = viecO(s, i),
    n = dsLay(s, i).find(([m]) => m === k)?.[1];
  if (!n || !xongO(s, i)) return null;
  const r = i === 'lon' ? giaoSang(s, 'lon', true) : i < 0 ? deliver(s, true) : giaoCho(s, i, true);
  if (!r) return null;
  if (!laNl(k)) s.bag[k] = (s.bag[k] ?? 0) + n;
  s.laynl = { ...s.laynl, [k]: (s.laynl?.[k] ?? 0) + n };
  dem(s, 'laynl');
  return { o, k, n, r };
}

/* ---- máy chủ soi ---- */
const nguyen = (v) => Math.max(0, Math.floor(Number(v) || 0));
/** Món k đã lấy thêm bao nhiêu giữa hai bản. */
const themLay = (truoc, sau, k) => nguyen(sau.laynl?.[k]) - nguyen(truoc.laynl?.[k]);
/** Nông sản vào kho nhờ đổi quà, để tính hàng đủ giao đơn. */
export const khoLay = (truoc, sau) =>
  Object.fromEntries(DS_LAY.filter((k) => !laNl(k)).map((k) => [k, Math.max(0, themLay(truoc, sau, k))]));
/** Nguyên liệu lấy giữa hai bản đáng mấy Sickle. Máy chủ cộng vào thu nhập, nên lấy quà không vượt được trần tiền. */
export const tienLay = (truoc, sau) =>
  Math.floor(DS_LAY.reduce((n, k) => n + Math.max(0, themLay(truoc, sau, k)) * giaLay(k), 0));
export const khuonLay = (s) => {
  const o = s.laynl,
    n = s.dem?.laynl;
  if (o === undefined && !n) return [];
  return !o ||
    typeof o !== 'object' ||
    Array.isArray(o) ||
    !Number.isInteger(n) ||
    Object.entries(o).some(([k, v]) => !DS_LAY.includes(k) || !moLay(s, k) || !Number.isInteger(v) || v < 1)
    ? ['laynl']
    : [];
};
export const kiemLay = (truoc, sau, d) =>
  DS_LAY.some((k) => themLay(truoc, sau, k) < 0)
    ? ['di-lui']
    : d('laynl') > Math.max(0, d('don')) || (tienLay(truoc, sau) > 0 && d('laynl') < 1)
      ? ['laynl']
      : [];
