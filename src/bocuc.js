// Lưu bố cục: chụp vị trí và hướng của mọi món, sau này bấm một cái là bày lại như cũ. Ba ô, tên chọn trong danh sách
// có sẵn. Luật thuần.
// Trong bản lưu: s.cuc = [ô1, ô2, ô3], mỗi ô là null hoặc { t: số thứ tự tên, n: ngày lưu, m: { món: 'abcdef…' } }. Mỗi
// chỗ là ba chữ số cơ số 36: số ô trên bản đồ nhân 4 cộng hướng.
import { ITEMS, SO_O, canPut, maxLuong, stock, taken, themMua } from './rules.js';
import { I0, I1, J0, J1, cells } from './dat.js';
import { vaoKhay } from './cumxay.js';

export const O_CUC = 3,
  TEN_CUC = [
    'Ngày thường',
    'Mùa xuân',
    'Mùa hạ',
    'Mùa thu',
    'Mùa đông',
    'Ngày hội',
    'Ngày Tết',
    'Vườn hoa',
    'Phố đèn',
    'Trại gọn gàng',
    'Tiệc ngoài sân',
    'Bày thử cho vui',
  ];
/** Dài nhất của cả ba ô khi ghi thành chữ. 1.428 món mỗi ô cũng chưa tới mức này. */
const CUC_DAI = 20_000;
const W = I1 - I0 + 1,
  H = J1 - J0 + 1,
  MAX = W * H * 4,
  loai = (o) => o.k ?? 'luong',
  soNgay = (s) => s.that?.ngay ?? s.day;
const ma = (o) => (((o.j - J0) * W + o.i - I0) * 4 + ((o.r ?? 0) & 3)).toString(36).padStart(3, '0');
const giai = (t) => {
  const n = parseInt(t, 36),
    c = n >> 2;
  return { i: (c % W) + I0, j: Math.floor(c / W) + J0, r: n & 3 };
};
const hopO = (c) =>
  c === null ||
  (!!c &&
    typeof c === 'object' &&
    Number.isInteger(c.t) &&
    c.t >= 0 &&
    c.t < TEN_CUC.length &&
    Number.isInteger(c.n) &&
    c.n >= 0 &&
    !!c.m &&
    typeof c.m === 'object' &&
    !Array.isArray(c.m) &&
    Object.keys(c).every((k) => ['t', 'n', 'm'].includes(k)) &&
    Object.entries(c.m).every(
      ([k, v]) =>
        Object.hasOwn(ITEMS, k) &&
        typeof v === 'string' &&
        v.length > 0 &&
        v.length % 3 === 0 &&
        /^[0-9a-z]+$/.test(v) &&
        v.match(/.{3}/g).every((t) => parseInt(t, 36) < MAX),
    ) &&
    soMonCuc(c) <= SO_O);
export const soMonCuc = (c) => Object.values(c?.m ?? {}).reduce((n, v) => n + v.length / 3, 0);
/** Ba ô để hiện ra. Ô hỏng hay thiếu thì coi như trống. */
export const docCuc = (s) =>
  Array.from({ length: O_CUC }, (_, n) => {
    const c = Array.isArray(s.cuc) ? (s.cuc[n] ?? null) : null;
    return hopO(c) ? c : null;
  });
/** Chụp cả trại vào ô n với tên thứ t. */
export function luuCuc(s, n, t) {
  if (!(n >= 0 && n < O_CUC) || !TEN_CUC[t]) return null;
  const m = {};
  for (const o of [...s.plots, ...s.do]) m[loai(o)] = (m[loai(o)] ?? '') + ma(o);
  const L = docCuc(s);
  L[n] = { t, n: soNgay(s), m };
  s.cuc = L;
  return L[n];
}
export function xoaCuc(s, n) {
  const L = docCuc(s);
  if (!L[n]) return false;
  L[n] = null;
  if (L.some(Boolean)) s.cuc = L;
  else delete s.cuc;
  return true;
}
/**
 * Món không bao giờ cất vào khay khi áp bố cục: nhà của trại, luống và giếng. Có chỗ trong bố cục thì dời tới, không có
 * thì ở nguyên.
 */
const GIU = (k) => !!ITEMS[k].nha || k === 'luong' || k === 'gieng';
const xa = (a, b) => Math.hypot(a.i - b.i, a.j - b.j) + ((a.r ?? 0) === (b.r ?? 0) ? 0 : 0.4);
/** Ghép món đang có với chỗ trong bố cục: trùng chỗ trước, rồi gần nhất. Trả về [cặp, món thừa, chỗ thừa]. */
function ghep(L, T) {
  const cap = [],
    con = new Set(T),
    du = [];
  for (const o of L) {
    let t = null;
    for (const q of con)
      if (q.i === o.i && q.j === o.j && q.r === (o.r ?? 0)) {
        t = q;
        break;
      }
    if (t) {
      con.delete(t);
      cap.push([o, t]);
    } else du.push(o);
  }
  const D = [];
  for (const o of du) for (const t of con) D.push([xa(o, t), o, t]);
  D.sort((a, b) => a[0] - b[0]);
  const xong = new Set();
  for (const [, o, t] of D)
    if (!xong.has(o) && con.has(t)) {
      xong.add(o);
      con.delete(t);
      cap.push([o, t]);
    }
  return [cap, du.filter((o) => !xong.has(o)), [...con]];
}
/** Tính trước khi bày: món nào đi đâu. Không đổi gì trong trại. */
function tinhCuc(s, c) {
  const M = {},
    co = {},
    cho = new Map(),
    thieu = {},
    vuong = {},
    kin = taken({ ...s, plots: [], do: [] });
  for (const o of [...s.plots, ...s.do]) (co[loai(o)] ??= []).push(o);
  for (const [k, v] of Object.entries(c.m)) M[k] = v.match(/.{3}/g).map(giai);
  const thu = { ...s, plots: [], do: [] },
    duoc = (k, o) => canPut(thu, k, o, null, kin),
    chiem = (k, o) => {
      const ref = {};
      for (const [i, j] of cells(ITEMS[k], o)) kin.set(`${i},${j}`, ref);
      if (k === 'hangsoc') {
        thu.do = [{ k, i: o.i, j: o.j, r: 0 }];
        for (const [q, v] of taken(thu)) if (q[0] === 's') kin.set(q, v);
        thu.do = [];
      }
    },
    dem = (T, k) => {
      T[k] = (T[k] ?? 0) + 1;
    };
  const loaiCo = [...new Set([...Object.keys(co), ...Object.keys(M)])],
    uu = (k) => (k === 'hangsoc' ? 0 : ITEMS[k].nha ? 1 : 2),
    treo = [],
    dat = [],
    khay = [],
    moi = [];
  /* nhà, luống, giếng trước */
  for (const k of loaiCo
    .filter(GIU)
    .sort((a, b) => uu(a) - uu(b) || ITEMS[b].w * ITEMS[b].d - ITEMS[a].w * ITEMS[a].d)) {
    const [cap, du, con] = ghep(co[k] ?? [], M[k] ?? []);
    for (const [o, t] of cap)
      if (duoc(k, t)) {
        chiem(k, t);
        cho.set(o, t);
      } else treo.push(o);
    treo.push(...du);
    let n = ITEMS[k].nha ? 0 : k === 'luong' ? Math.min(stock(s, k), maxLuong(s) - s.plots.length) : stock(s, k);
    for (const t of con)
      if (n > 0 && duoc(k, t)) {
        n--;
        chiem(k, t);
        moi.push({ k, ...t });
      } else dem(thieu, k);
  }
  /* phần còn lại của nhóm này: ở nguyên nếu chỗ cũ còn trống; chỗ cũ đã có chủ trong bố cục thì dạt sang ô trống gần
     nhất */
  const sap = new Set();
  for (const [k, T] of Object.entries(M))
    if (!GIU(k)) for (const t of T) for (const [i, j] of cells(ITEMS[k], t)) sap.add(`${i},${j}`);
  const ranh = (k, o) => cells(ITEMS[k], o).every(([i, j]) => !sap.has(`${i},${j}`));
  for (const o of treo) {
    const k = loai(o),
      day = { i: o.i, j: o.j, r: o.r ?? 0 };
    let t = duoc(k, day) && ranh(k, day) ? day : null,
      best = 1e9;
    if (!t)
      for (let j = J0; j <= J1; j++)
        for (let i = I0; i <= I1; i++) {
          const q = { i, j, r: day.r },
            d = Math.hypot(i - day.i, j - day.j);
          if (d < best && duoc(k, q) && ranh(k, q)) {
            best = d;
            t = q;
          }
        }
    if (!t) {
      if (duoc(k, day)) t = day;
      else
        for (let j = J0; j <= J1; j++)
          for (let i = I0; i <= I1; i++) {
            const q = { i, j, r: day.r },
              d = Math.hypot(i - day.i, j - day.j);
            if (d < best && duoc(k, q)) {
              best = d;
              t = q;
            }
          }
    }
    if (!t) return { loi: k };
    chiem(k, t);
    cho.set(o, t);
  }
  /* đồ trang trí */
  for (const k of loaiCo.filter((q) => !GIU(q))) {
    const T = (M[k] ?? []).filter((t) => {
        if (duoc(k, t)) {
          chiem(k, t);
          return true;
        }
        dem(vuong, k);
        return false;
      }),
      [cap, du, con] = ghep(co[k] ?? [], T);
    for (const [o, t] of cap) cho.set(o, t);
    khay.push(...du);
    let n = stock(s, k);
    for (const t of con)
      if (n > 0) {
        n--;
        moi.push({ k, ...t });
      } else dem(thieu, k);
  }
  for (const [o, t] of cho) if (o.i !== t.i || o.j !== t.j || (o.r ?? 0) !== t.r) dat.push([o, t]);
  const thua = {};
  for (const o of khay) dem(thua, loai(o));
  return { dat, khay, moi, thieu, vuong, thua };
}
/**
 * Bày lại theo ô n. Cả bố cục vào chỗ rồi mới đổi trại, dở chừng thì không đổi gì. Trả về phần tính được, hoặc { loi }.
 */
export function apCuc(s, n) {
  const c = docCuc(s)[n];
  if (!c) return { loi: 'trong' };
  const r = tinhCuc(s, c);
  if (r.loi) return r;
  for (const o of r.khay) vaoKhay(s, o);
  for (const [o, t] of r.dat) {
    o.i = t.i;
    o.j = t.j;
    if (o.k) o.r = t.r;
  }
  for (const o of r.moi) {
    const tra = !ITEMS[o.k].mot && s.coMua?.[o.k] > 0;
    if (tra) themMua(s, o.k, -1);
    s.co[o.k] -= 1;
    const own = tra || ITEMS[o.k].mot ? {} : { cu: 1 };
    if (o.k === 'luong')
      s.plots.push({ i: o.i, j: o.j, crop: null, g: 0, wet: 0, soil: 2, last: null, hurt: false, ...own });
    else s.do.push({ k: o.k, i: o.i, j: o.j, r: o.r, ...own });
    if (s.order?.viec && (s.order.viec[0] === o.k || (s.order.viec[0] === 'xay' && o.k !== 'luong')))
      s.viec = (s.viec ?? 0) + 1;
  }
  r.doi = r.dat.length + r.khay.length + r.moi.length;
  return r;
}
/* ---- máy chủ soi ---- */
/** Khuôn của bố cục và của phần đồ đã trả tiền đang cất trong khay. */
export function khuonCuc(s) {
  const l = [];
  if (
    s.cuc !== undefined &&
    !(Array.isArray(s.cuc) && s.cuc.length === O_CUC && s.cuc.every(hopO) && JSON.stringify(s.cuc).length <= CUC_DAI)
  )
    l.push('bo-cuc');
  if (
    s.coMua !== undefined &&
    (!s.coMua ||
      typeof s.coMua !== 'object' ||
      Array.isArray(s.coMua) ||
      Object.entries(s.coMua).some(
        ([k, n]) =>
          !Object.hasOwn(ITEMS, k) ||
          ITEMS[k].ky ||
          ITEMS[k].mot ||
          ITEMS[k].nha ||
          !Number.isInteger(n) ||
          n < 1 ||
          n > (s.co?.[k] ?? 0),
      ))
  )
    l.push('co-mua');
  return l;
}
/** Tiền nằm trong đồ đã mua đang cất ở khay (luống tính riêng ở tienLuong). */
export const tienKhay = (s) =>
  Object.entries(s.coMua ?? {}).reduce((t, [k, n]) => t + (k === 'luong' ? 0 : n * (ITEMS[k]?.gia ?? 0)), 0);
