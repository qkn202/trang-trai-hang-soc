// Dời, xoay, cất cả cụm đồ. Luật thuần: hoặc cả cụm vào chỗ mới, hoặc không món nào nhúc nhích.
import { ITEMS, boxOf, canPut, kindOf, refs, stock, taken, tenNho, themMua, vuong } from './rules.js';
import { cells, span } from './dat.js';

/** Hang Sóc và chỗ đậu xe bay không đi theo cụm: nhà còn kéo theo cả sân trước cửa. */
const NGOAI_CUM = ['hangsoc', 'xebay'];
export const chonDuoc = (s, ref) => !!boxOf(s, ref) && !NGOAI_CUM.includes(kindOf(s, ref));
/** Đồ của trại là một đối tượng sống suốt buổi xây, nên cụm nhớ theo chính món đồ, không nhớ số thứ tự. */
const refCua = (s, o) => {
  const n = s.plots.indexOf(o);
  if (n >= 0) return { luong: n };
  const m = s.do.indexOf(o);
  return m >= 0 ? { do: m } : null;
};
const loai = (o) => o.k ?? 'luong';
/** Nhấc một cụm: quay là số lần xoay 90 độ theo chiều kim đồng hồ, (di, dj) là số ô đã kéo đi. */
export function nhacCum(L) {
  const m = L.map((o) => {
      const k = loai(o),
        [w, d] = span(ITEMS[k], { r: o.r ?? 0 });
      return { o, k, i: o.i, j: o.j, r: o.r ?? 0, w, d };
    }),
    i0 = Math.min(...m.map((q) => q.i)),
    j0 = Math.min(...m.map((q) => q.j));
  return {
    m,
    i0,
    j0,
    W: Math.max(...m.map((q) => q.i + q.w)) - i0,
    H: Math.max(...m.map((q) => q.j + q.d)) - j0,
    quay: 0,
    di: 0,
    dj: 0,
  };
}
/**
 * Món vuông không có mặt trước mặt sau thì để nguyên hướng; nhà lớn bề ngang khác bề sâu mà không xoay lẻ được thì cả
 * cụm cũng không xoay được.
 */
const vuongVan = (k) => ITEMS[k].w === ITEMS[k].d;
export const canXoay = (c) => c.m.find((q) => ITEMS[q.k].nha && !ITEMS[q.k].xoay && !vuongVan(q.k))?.k ?? null;
/** Chỗ của từng món sau khi kéo và xoay cả cụm quanh tâm của nó. */
export function choCum(c) {
  const q = ((c.quay % 4) + 4) % 4,
    w = q % 2 ? c.H : c.W,
    h = q % 2 ? c.W : c.H,
    I = c.i0 + Math.floor((c.W - w) / 2) + c.di,
    J = c.j0 + Math.floor((c.H - h) / 2) + c.dj;
  return c.m.map((m) => {
    let x = m.i - c.i0,
      y = m.j - c.j0,
      a = m.w,
      b = m.d,
      H = c.H,
      Wd = c.W;
    for (let n = 0; n < q; n++) {
      [x, y] = [H - y - b, x];
      [a, b] = [b, a];
      [Wd, H] = [H, Wd];
    }
    return { o: m.o, k: m.k, i: I + x, j: J + y, r: ITEMS[m.k].xoay || !vuongVan(m.k) ? (m.r + q) % 4 : m.r };
  });
}
/** Bảng ô đã có đồ, không tính các món trong cụm. */
export function banDo(s, L) {
  const bo = new Set(L),
    m = taken(s);
  for (const [k, ref] of m) if (bo.has(boxOf(s, ref))) m.delete(k);
  return m;
}
/** Những món trong cụm đang vướng ở chỗ mới. Rỗng là cả cụm đặt được. */
export const vuongCum = (
  s,
  P,
  m = banDo(
    s,
    P.map((p) => p.o),
  ),
) => P.filter((p) => !canPut(s, p.k, p, null, m));
/** Câu ngắn nói vì sao vướng, lấy theo món đầu tiên. */
export function loiCum(s, P, m, L = vuongCum(s, P, m)) {
  if (!L.length) return null;
  const p = L[0];
  for (const [i, j] of cells(ITEMS[p.k], p)) {
    const q = m.get(`${i},${j}`);
    if (q) {
      const k = kindOf(s, q);
      return `Vướng ${tenNho(k)}${L.length > 1 ? `, ${L.length} món chưa có chỗ` : ''}`;
    }
  }
  const t = vuong({ ...s, plots: [], do: s.do.filter((o) => o.k === 'hangsoc') }, p.k, p) ?? 'Chỗ này vướng rồi';
  return t;
}
/** Dời cả cụm. Trả về false và không đổi gì nếu còn món nào vướng. */
export function doiCum(s, P) {
  if (!P.length || P.some((p) => !refCua(s, p.o) || NGOAI_CUM.includes(p.k)) || vuongCum(s, P).length) return false;
  for (const p of P) {
    p.o.i = p.i;
    p.o.j = p.j;
    if (p.k !== 'luong') p.o.r = p.r;
  }
  return true;
}
/**
 * Cất một món khỏi đất vào khay, giữ nguyên giá trị: đồ mua thì ghi là đồ đã trả tiền. Không kiểm tra gì, nơi gọi phải
 * chắc món này cất được.
 */
export function vaoKhay(s, o) {
  const k = loai(o),
    L = k === 'luong' ? s.plots : s.do,
    n = L.indexOf(o);
  if (n < 0) return false;
  L.splice(n, 1);
  s.co[k] = stock(s, k) + 1;
  if (!o.cu && !ITEMS[k].mot) themMua(s, k, 1);
  if (s.order?.viec?.[0] === 'xay' && k !== 'luong') s.viec = Math.max(0, (s.viec ?? 0) - 1);
  return true;
}
/**
 * Cất cả cụm vào khay. Nhà của trại, luống đang có cây và luống cuối cùng thì ở lại. Trả về { cat: số món đã cất, lai:
 * các loại ở lại }.
 */
export function catCum(s, L) {
  const lai = [];
  let cat = 0;
  for (const o of L) {
    const k = loai(o);
    if (!refCua(s, o)) continue;
    if (ITEMS[k].nha || (k === 'luong' && (o.crop || s.plots.length <= 1))) {
      lai.push(k);
      continue;
    }
    if (vaoKhay(s, o)) cat++;
  }
  return { cat, lai };
}
/** Món nằm trong khung: trong(x, z) cho biết tâm món có lọt khung không. */
export const trongKhung = (s, trong) =>
  refs(s)
    .filter((r) => chonDuoc(s, r) && trong(r))
    .map((r) => boxOf(s, r));
