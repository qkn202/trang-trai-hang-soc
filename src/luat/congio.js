// Còn bao lâu nữa: các số giờ để hiện cho người chơi
import { DAY, CROPS, RECIPES, tayNghe } from './danhmuc.js';
import { nhip, GIUP_CAY, GIUP_THU, dangGiup, conCan, anGiup, gioGiup, tocCay, gioCay, gioLam } from './nhip.js';
import { bac } from './suasang.js';
import { bacLon } from './mon.js';
import { seasonOf, NGAY, VN } from './lich.js';
import { seasonFactor, yieldOf } from './ruong.js';
import { daXong, LEN, AN_CUU, TRUNG, TAO_CAY, CAY_CHIN } from './conlo.js';
import { khoCua, troiUot, KHAT } from './thoigian.js';

/** Còn bao nhiêu giây nữa luống i chín nếu lúc nào cũng đủ nước. */
export const conTuoi = (s, i) => {
  const p = s.plots[i];
  return !p.crop || p.g >= 1 ? 0 : (1 - p.g) / tocCay(s, p);
};
/** Số giây còn lại của ngày trong trại. */
const conNgay = (s) => (s.that ? Math.max(0, (s.that.ngay + 1) * NGAY - VN - s.luc) / 1000 : (1 - s.t) * DAY);
/**
 * Còn bao nhiêu giây nữa luống i chín, nếu mùa giữ như bây giờ và không tưới thêm. Đang mưa thì đất ướt tới hết ngày,
 * qua ngày mới bắt đầu khô.
 */
export function conLai(s, i) {
  const p = s.plots[i],
    can = conTuoi(s, i);
  if (!can) return 0;
  const am = !troiUot(s)
    ? p.wet / khoCua(s, p)
    : s.next === 'mua' || s.next === 'tuyet'
      ? Infinity
      : conNgay(s) + 1 / khoCua(s, p);
  return can <= am ? can : am + (can - am) / KHAT;
}
/** Món k làm nhanh gấp mấy lần: xe bay chở bột cho lò, tay nghề cho từng món. */
export const nhanhLo = (s, k) =>
  (s.mill && !RECIPES[k].o ? 2 : 1) * (1 + 0.12 * tayNghe(s, k)) * (1 + (RECIPES[k].o ? 0 : 0.1 * bacLon(s, 'coixay')));
export const conLo = (s, o = 'oven') =>
  s[o].kind ? ((1 - s[o].p) * nhip(s).lo[s[o].kind]) / nhanhLo(s, s[o].kind) : 0;
/** Còn bao nhiêu giây nữa thì mọi mẻ đang xếp đều xong. */
export const conHet = (s, o = 'oven') =>
  conLo(s, o) + (s[o]?.cho ?? []).reduce((n, [k, p]) => n + ((1 - p) * nhip(s).lo[k]) / nhanhLo(s, k), 0);
export const conGa = (s) => s.ga.an * nhip(s).ga;
export const conBo = (s) => s.cow.food * nhip(s).bo;
/** Khoảng thời gian viết cho người đọc: 45 giây, 12 phút, 3 giờ 20 phút, 2 ngày. */
export function doDai(sec) {
  if (sec < 60) return `${Math.max(1, Math.round(sec))} giây`;
  const m = Math.round(sec / 60);
  if (m < 60) return `${m} phút`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} giờ${m % 60 ? ` ${m % 60} phút` : ''}`;
  const d = Math.floor(h / 24);
  return `${d} ngày${h % 24 && d < 4 ? ` ${h % 24} giờ` : ''}`;
}

/* ---- chỉ đọc: con số cho người chơi xem trước, không hàm nào ở đây làm đổi trại ---- */
/**
 * Từng mẻ ở lò hay vạc (mẻ đang làm rồi tới các mẻ xếp sẵn): đang được cả nhà giúp thì trả số giây thường của món đó,
 * không thì 0.
 */
export function meGiup(s, o = 'oven') {
  const m = s[o];
  if (!m?.kind) return [];
  const da = {};
  for (const k of daXong(s, o)) da[k] = (da[k] ?? 0) + 1;
  return [[m.kind, m.p], ...(m.cho ?? [])].map(([k, p]) => {
    const n = nhip(s).lo[k] / nhanhLo(s, k),
      thieu = dangGiup(s) ? (s.order.need[k] ?? 0) - (s.bag[k] ?? 0) - (da[k] ?? 0) : 0;
    da[k] = (da[k] ?? 0) + 1;
    return thieu > 0 && n > gioGiup(s, k) + 1 && (1 - p) * n <= gioGiup(s, k) + 1 ? n : 0;
  });
}
/** Nấu món k bây giờ mà được giúp thì trả số giây thường, không thì 0. */
export const thuongMon = (s, k) => {
  const n = nhip(s).lo[k] / nhanhLo(s, k);
  return gioLam(s, k) < n - 1 ? n : 0;
};
/**
 * Luống i, bò, gà hay cây táo đang được cả nhà giúp thì trả số giây thường, không thì 0. Luống và táo tính từ chỗ đang
 * lớn, bò và gà tính trọn một bữa.
 */
export function thuongCho(s, noi, i = 0) {
  if (!dangGiup(s)) return 0;
  const N = nhip(s),
    an = (k, mon, con) => (con > 0 && anGiup(s, k) < 1 && con <= anGiup(s, k) + 1e-9 && conCan(s, mon) > 0 ? N[k] : 0);
  if (noi === 'luong') {
    const p = s.plots[i];
    if (!p?.crop || p.g >= 1 || !p.giup) return 0;
    const n = 1 / tocCay(s, { ...p, giup: 0 });
    return n > GIUP_CAY + 1 ? (1 - p.g) * n : 0;
  }
  if (noi === 'bo') return an('bo', 'sua', s.cow?.food);
  if (noi === 'ga') return an('ga', 'trung', s.ga?.an);
  return noi === 'tao' && s.tao?.n < CAY_CHIN && N.tao > GIUP_THU + 1 && conCan(s, 'tao') > 0
    ? (1 - s.tao.p) * N.tao
    : 0;
}
/** Còn bao nhiêu giây nữa có thêm một cây táo chín, theo đúng nhịp đang chạy. */
export const conQuaTao = (s) =>
  (1 - (s.tao?.p ?? 0)) * (conCan(s, 'tao') > 0 ? Math.min(nhip(s).tao, GIUP_THU) : nhip(s).tao);
/**
 * Đơn o còn thiếu hàng: món nào phải chờ lâu nhất và chừng mấy giây, { k, giay }; đủ hàng thì null. Tính dè dặt: mọi thứ nối đuôi nhau, luống mới gieo chỉ được hai phần và chỉ tưới một lần.
 * Mỗi đơn tính riêng, coi như cả kho dành cho đơn đó. Chỉ việc truyện mới được tính giờ có người giúp.
 */
export function lauNhat(s, o) {
  const need = o?.need ?? {},
    thieu = (k, n) => Math.max(0, n - (s.bag[k] ?? 0)),
    can = Object.keys(need).filter((k) => thieu(k, need[k]) > 0);
  if (!can.length) return null;
  const N = nhip(s),
    giup = !!o.id && dangGiup(s),
    rut = (n, g) => (giup ? Math.min(n, g) : n),
    tong = {},
    them = (k, n) => {
      tong[k] = (tong[k] ?? 0) + n;
    },
    me = {},
    xong = {},
    den = {};
  for (const k in need) if (!RECIPES[k]) them(k, need[k]);
  for (const k of can)
    if (RECIPES[k]) {
      /* mẻ đã xong, đang làm, đang xếp được tính trước, còn lại mới phải nấu thêm */
      const lo = RECIPES[k].o ?? 'oven',
        m = s[lo],
        L = daXong(s, lo)
          .filter((q) => q === k)
          .map(() => 0);
      let t = m?.kind ? conLo(s, lo) : 0;
      if (m?.kind === k) L.push(t);
      for (const [q, p] of m?.cho ?? []) {
        t += ((1 - p) * N.lo[q]) / nhanhLo(s, q);
        if (q === k) L.push(t);
      }
      const b = Math.ceil(thieu(k, need[k]) / (1 + (lo === 'oven' ? bac(s, 'lo') : 0)));
      me[k] = { lo, san: L[Math.min(b, L.length) - 1] ?? 0, nua: Math.max(0, b - L.length) };
      for (const [q, n] of Object.entries(RECIPES[k].need)) them(q, n * me[k].nua);
    }
  const vat = [
    ['sua', 'bo', 1 + bac(s, 'bo'), s.cow?.milk > 0, s.cow?.food > 0 ? conBo(s) : 0, 'dau', 1],
    ['trung', 'ga', TRUNG, s.ga?.trung > 0, s.ga?.an > 0 ? conGa(s) : 0, 'lua', 1],
    ['len', 'cuu', LEN, s.cuu?.len > 0, s.cuu?.an > 0 ? s.cuu.an * N.cuu : 0, 'lua', AN_CUU],
  ]
    .filter(([k]) => thieu(k, tong[k] ?? 0) > 0)
    .map(([k, noi, moi, san, dang, an, bua]) => {
      const nua = Math.ceil(thieu(k, tong[k]) / moi) - (san || dang ? 1 : 0);
      them(an, bua * nua);
      return [k, dang, nua * (noi === 'cuu' ? N.cuu : rut(N[noi], GIUP_THU)), nua ? an : null];
    });
  const cho = (i) => (s.plots[i].wet <= 0 ? conTuoi(s, i) : conLai(s, i));
  for (const k in tong)
    if (CROPS[k] && thieu(k, tong[k]) > 0) {
      let con = thieu(k, tong[k]),
        t = 0;
      for (const [g, n] of s.plots
        .map((p, i) => [cho(i), p.crop === k ? yieldOf(s, p).n : 0])
        .filter(([, n]) => n)
        .sort((a, b) => a[0] - b[0]))
        if (con > 0) {
          con -= n;
          t = g;
        }
      if (con > 0) {
        const m = Math.ceil(con / 2),
          L = s.plots.map((_, i) => cho(i)).sort((a, b) => a - b),
          n = N.cay[k] / seasonFactor(seasonOf(s), k),
          am = N.uong ? N.uong * N.cay[k] * (seasonOf(s).id === 'ha' ? N.khoHa / N.kho : 1) : Infinity,
          g = giup ? gioCay(s, k) : n;
        t = Math.max(t, L[Math.min(m, L.length) - 1] + Math.ceil(m / L.length) * (g <= am ? g : am + (g - am) / KHAT));
      }
      xong[k] = t;
    }
  for (const [k, dang, nua, an] of vat) xong[k] = Math.max(dang, (an && xong[an]) || 0) + nua;
  if (thieu('tao', tong.tao ?? 0) > 0) {
    const n = Math.ceil(thieu('tao', tong.tao) / TAO_CAY) - (s.tao?.n ?? CAY_CHIN),
      T = rut(N.tao, GIUP_THU);
    xong.tao = !s.do.some((q) => q.k === 'cay') ? Infinity : n > 0 ? (1 - (s.tao?.p ?? 0)) * T + (n - 1) * T : 0;
  }
  for (const k in me) {
    const { lo, san, nua } = me[k],
      n = N.lo[k] / nhanhLo(s, k);
    xong[k] = nua
      ? (den[lo] =
          Math.max(
            den[lo] ?? (s[lo]?.kind ? conHet(s, lo) : 0),
            ...Object.keys(RECIPES[k].need).map((q) => xong[q] ?? 0),
          ) +
          nua * (giup ? Math.min(n, gioGiup(s, k)) : n))
      : san;
  }
  return can.map((k) => ({ k, giay: xong[k] ?? 0 })).reduce((a, b) => (b.giay >= a.giay ? b : a));
}
