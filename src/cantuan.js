// Hội cân hằng tuần của bác Hagrid: mỗi tuần thật bác chọn một giống, chấm luống tốt nhất của tuần theo ba mốc Đồng,
// Bạc, Vàng của sổ cân.
// Hàm thuần, máy chủ chép dùng chung. Không có Sickle: Đồng một món bày nhỏ, Bạc chọn một trong hai, Vàng một màu sơn
// (DAT_MAU.c trong ao.js), đủ tám màu rồi thì món bày.
// Trong trại: s.canTuan = { mo, tuan, cay, y, d, nhan, loi, so: [Đồng, Bạc, Vàng đã nhận], mau, mon, bac: [tuần chờ
// chọn quà Bạc], su: [[tuần, giống, mốc, điểm]] }. Vắng là trại chưa tới lúc mở.
import {
  CAN,
  CROPS,
  DAY,
  HUY,
  chamCay,
  coCan,
  coMon,
  huyCua,
  nhip,
  seasonFactor,
  seasonOf,
  stock,
  tenNho,
} from './rules.js';
import { tuanTrai } from './cap.js';
import { mauDat } from './ao.js';

/** Điều bác để ý trong tuần: cách chăm ấy được chấm thêm chừng này phần nữa. tay là đường gặt sạch. */
export const Y_TUAN = { nuoc: 0.5, gan: 1, tay: 1, dat: 0.5, doi: 1, bua: 1 };
const DS_Y = Object.keys(Y_TUAN),
  CHIA = 4;
/** Bác tự chọn giống nên trái mùa không bị thiệt: ô "trồng đúng mùa" luôn tính chừng này. */
export const MUA_TUAN = 100;
/** Không luống nào được hơn chừng này điểm. */
export const TUAN_MAX = 2250;
export const SO_MAU = 8,
  GIU_SU = 10,
  GIU_BAC = 4;
const DONG = [
    ['hoa', 1],
    ['dagach', 3],
    ['raotrang', 2],
    ['bon', 1],
  ],
  BAC = [
    ['bon', 2],
    ['den', 1],
    ['raotrang', 4],
    ['bi', 2],
    ['hoa', 3],
    ['ghe', 1],
    ['dagach', 6],
  ],
  VANG = [
    ['den', 2],
    ['ghe', 2],
    ['bon', 3],
    ['bi', 3],
  ];
const so = (v) => (Number.isInteger(v) && v > 0 ? v : 0),
  du = (a, n) => ((a % n) + n) % n;

/**
 * Giống của tuần: xoay vòng theo số tuần trong các giống trại đã trồng được, bỏ giống lớn quá lâu, không trùng tuần
 * trước.
 */
export function cayTuan(s, tuan, truoc = null) {
  const co = Object.keys(CAN).filter((k) => coMon(s, k)),
    dai = s.that ? 7 * 86400 : 7 * DAY,
    kip = co.filter((k) => nhip(s).cay[k] / seasonFactor(seasonOf(s), k) <= dai / CHIA),
    L = kip.length > 1 ? kip : co,
    n = L.length,
    i = du(tuan + Math.floor(tuan / n), n);
  return L[i] === truoc ? L[(i + 1) % n] : L[i];
}
export const yTuan = (tuan) => DS_Y[du(tuan + 2 * Math.floor(tuan / DS_Y.length), DS_Y.length)];
/**
 * Sổ của tuần này, sang tuần thì cất tuần cũ vào dải huy chương. null khi chưa mở; hội mở từ tuần sau lúc có sổ cân.
 */
export function tuanNay(s) {
  if (!coCan(s)) return null;
  const t = tuanTrai(s),
    c = (s.canTuan ??= {
      mo: t,
      tuan: t,
      cay: null,
      y: '',
      d: 0,
      nhan: 0,
      loi: -1,
      so: [0, 0, 0],
      mau: 0,
      mon: {},
      bac: [],
      su: [],
    });
  if (t > c.tuan) {
    if (c.d) c.su = [...c.su, [c.tuan, c.cay, huyCua(c.d), c.d]].slice(-GIU_SU);
    c.tuan = t;
    c.cay = cayTuan(s, t, c.cay);
    c.y = yTuan(t);
    c.d = 0;
    c.nhan = 0;
    c.loi = -1;
  }
  return c.cay ? c : null;
}
/** Hai thẻ quà Bạc của một tuần. */
export function haiBac(tuan) {
  const a = du(tuan * 3 + 1, BAC.length),
    b = (a + 1 + du(tuan, BAC.length - 1)) % BAC.length;
  return [a, b].map((i) => ({
    k: 'mon',
    mon: BAC[i][0],
    n: BAC[i][1],
    hinh: `x-${BAC[i][0]}`,
    ten: `${BAC[i][1]} ${tenNho(BAC[i][0])}`,
    nho: 'Cất vào khay Xây',
  }));
}
export const quaDong = (tuan) => DONG[du(tuan, DONG.length)];
const tang = (s, [k, n]) => {
  const c = s.canTuan;
  s.co ??= {};
  s.co[k] = stock(s, k) + n;
  c.mon[k] = so(c.mon[k]) + n;
  return { mon: k, n };
};
/** Chọn quà Bạc của tuần ấy, mỗi tuần một lần. Trả về thẻ vừa nhận, hoặc null. */
export function chonBac(s, tuan, i) {
  const c = s.canTuan,
    v = c?.bac.indexOf(tuan) ?? -1,
    q = haiBac(tuan)[i];
  if (v < 0 || !q) return null;
  c.bac.splice(v, 1);
  tang(s, [q.mon, q.n]);
  return q;
}
/** Mốc thứ i của tuần này: trả về { huy, mon, n } hoặc { huy, mau } hoặc { huy, bac: tuần }. */
function traMoc(s, c, i) {
  c.so[i] += 1;
  if (i === 0) return { huy: 1, ...tang(s, quaDong(c.tuan)) };
  if (i === 1) {
    c.bac.push(c.tuan);
    while (c.bac.length > GIU_BAC) chonBac(s, c.bac[0], 0);
    return { huy: 2, bac: c.tuan };
  }
  if (c.mau < SO_MAU) {
    c.mau += 1;
    return { huy: 3, mau: mauDat('c', c.mau) };
  }
  return { huy: 3, ...tang(s, VANG[du(c.tuan, VANG.length)]) };
}
/** Điểm cộng của điều bác để ý. */
const themY = (c, cham, tay) =>
  Math.round(Y_TUAN[c.y] * (c.y === 'tay' ? tay : (cham.find((x) => x[0] === c.y)?.[1] ?? 0)));
/** Cây đang lớn ở luống p mà gặt bây giờ thì được chừng mấy điểm hội cân, chưa tính tay gặt. */
export function diemTuan(s, p) {
  const c = tuanNay(s);
  if (!c || p.crop !== c.cay) return null;
  const L = chamCay(s, p);
  return 1000 + MUA_TUAN + L.reduce((a, x) => a + (x[0] === 'mua' ? 0 : x[1]), 0) + themY(c, L, 0) - (p.hurt ? 200 : 0);
}
/** Hai cách lên điểm nhiều nhất của luống p, tính cả điều bác để ý. */
export function nenTuan(s, p) {
  const c = tuanNay(s);
  return !c || p.crop !== c.cay
    ? []
    : chamCay(s, p)
        .filter((x) => x[0] !== 'mua')
        .map((x) => [(x[2] - x[1]) * (1 + (x[0] === c.y ? Y_TUAN[c.y] : 0)), x[3]])
        .filter((x) => x[0] >= 40)
        .sort((a, b) => b[0] - a[0])
        .slice(0, 2)
        .map((x) => x[1]);
}
/**
 * Lời nào của bác hợp với lần cân này: 0 tới 7 theo giống, 8 tới 15 theo mốc, 16 tới 23 theo cách chăm. Câu chữ ở
 * cantuanve.js.
 */
function cauNao(s, c, huy, cham, tay, hurt) {
  const n = s.stats?.harvests ?? 0;
  if (n % 3 === 0) return Object.keys(CAN).indexOf(c.cay);
  if (n % 3 === 1) return 8 + huy * 2 + ((n >> 2) % 2);
  if (hurt) return 22;
  const thieu = [
    ...cham.filter((x) => x[0] !== 'mua').map((x) => [x[0], (x[2] - x[1]) * (x[0] === 'bua' ? 0.5 : 1)]),
    ['tay', 90 - tay],
  ] /* mưa gọi là thứ thêm vào nên nhắc sau cùng */
    .filter((x) => x[1] >= 40)
    .sort((a, b) => b[1] - a[1])[0];
  return thieu ? 16 + ['dat', 'nuoc', 'gan', 'doi', 'bua', 'tay'].indexOf(thieu[0]) : 23;
}
/**
 * Gọi ngay sau khi gặt; r là kết quả của harvest. Trả về null khi không phải giống của tuần, hoặc
 * { w: điểm, cu: điểm tốt nhất trước đó, cao: có hơn không, huy: cỡ của luống này, qua: các mốc vừa nhận, ke: [tên mốc kế, còn thiếu] hoặc null, loi }.
 */
export function ghiTuan(s, r) {
  const c = r?.can && tuanNay(s);
  if (!c || r.crop !== c.cay) return null;
  const { d, tay, cham, hurt } = r.can,
    w = Math.min(TUAN_MAX, Math.max(0, d - cham.find((x) => x[0] === 'mua')[1] + MUA_TUAN + themY(c, cham, tay))),
    cu = c.d,
    cao = w > cu,
    huy = huyCua(w),
    qua = [];
  if (cao) c.d = w;
  c.loi = cauNao(s, c, huy, cham, tay, hurt);
  while (c.nhan < huyCua(c.d)) qua.push(traMoc(s, c, c.nhan++));
  return { w, cu, cao, huy, qua, ke: mocKe(c), loi: c.loi };
}
/** Mốc kế của tuần: [tên, còn thiếu mấy điểm], null khi đã có Vàng. */
export const mocKe = (c) => {
  const m = HUY[huyCua(c.d)];
  return m ? [m[0], m[1] - c.d] : null;
};
export const tenCay = (c) => CROPS[c.cay].vi;
/** Món k đã được tặng mấy cái ở hội cân tuần. */
export const tangCan = (s, k) => so(s.canTuan?.mon?.[k]);

/* ---- máy chủ soi ---- */
const nguyen = (n) => Number.isInteger(n) && n >= 0,
  MON = [...new Set([...DONG, ...BAC, ...VANG].map(([k]) => k))],
  nhieu = (L, k) => Math.max(0, ...L.filter(([q]) => q === k).map(([, n]) => n));
export function khuonCan(s) {
  const c = s.canTuan;
  if (c === undefined) return [];
  if (
    !c ||
    !coCan(s) ||
    !Number.isInteger(c.tuan) ||
    !Number.isInteger(c.mo) ||
    c.tuan < c.mo ||
    c.tuan > tuanTrai(s) ||
    !nguyen(c.d) ||
    c.d > TUAN_MAX ||
    !Array.isArray(c.so) ||
    c.so.length !== 3 ||
    !c.so.every(nguyen) ||
    !Array.isArray(c.bac) ||
    !Array.isArray(c.su)
  )
    return ['can-tuan'];
  const [a, b, v] = c.so,
    tuan = c.tuan - c.mo,
    sai =
      (c.cay === null
        ? c.d || tuan
        : !Object.hasOwn(CAN, c.cay) || !coMon(s, c.cay) || !Object.hasOwn(Y_TUAN, c.y) || !tuan) ||
      c.nhan !== huyCua(c.d) ||
      a < b ||
      b < v ||
      a > tuan ||
      c.mau !== Math.min(v, SO_MAU) ||
      !(Number.isInteger(c.loi) && c.loi >= -1 && c.loi < 24) ||
      c.bac.length > GIU_BAC ||
      c.bac.some((t, i) => !Number.isInteger(t) || t <= c.mo || t > c.tuan || (i && t <= c.bac[i - 1])) ||
      c.bac.length > b ||
      c.su.length > GIU_SU ||
      c.su.some(
        (q, i) =>
          !Array.isArray(q) ||
          !(q[0] > (c.su[i - 1]?.[0] ?? c.mo)) ||
          q[0] >= c.tuan ||
          !Object.hasOwn(CAN, q[1]) ||
          !nguyen(q[3]) ||
          q[3] > TUAN_MAX ||
          q[2] !== huyCua(q[3]),
      ) ||
      Object.entries(c.mon ?? {}).some(
        ([k, n]) =>
          !MON.includes(k) ||
          !nguyen(n) ||
          n > nhieu(DONG, k) * a + nhieu(BAC, k) * (b - c.bac.length) + nhieu(VANG, k) * Math.max(0, v - SO_MAU),
      );
  return sai ? ['can-tuan'] : [];
}
/** Mỗi tuần nhận mỗi mốc một lần, điểm chỉ lên khi có gặt đúng giống. d(k): sổ đếm tăng bao nhiêu. Trả về mã lỗi. */
export function kiemCan(truoc, sau, d) {
  const a = truoc.canTuan,
    b = sau.canTuan;
  if (!b) return a ? ['di-lui'] : [];
  const A = a ?? { mo: b.mo, tuan: b.mo, d: 0, nhan: 0, so: [0, 0, 0], mau: 0, bac: [] },
    qua = b.tuan - A.tuan;
  if (
    qua < 0 ||
    b.mo !== A.mo ||
    b.so.some((n, i) => n < A.so[i]) ||
    b.mau < A.mau ||
    MON.some((k) => tangCan(sau, k) < tangCan(truoc, k)) ||
    (!qua && (b.cay !== (A.cay ?? null) || b.d < A.d))
  )
    return ['di-lui'];
  const gat = Object.keys(CAN).some((k) => d(k) > 0),
    them = b.so.map((n, i) => n - A.so[i]),
    dc = them[1] + A.bac.length - b.bac.length; // dc: số quà Bạc vừa chọn
  return them.some((n, i) => n > qua + (A.nhan > i ? 0 : 1)) ||
    ((them.some(Boolean) || (qua ? b.d > 0 : b.d > A.d)) && !gat) ||
    (b.d > (qua ? 0 : A.d) && !(d(b.cay) > 0)) ||
    MON.some(
      (k) =>
        tangCan(sau, k) - tangCan(truoc, k) > nhieu(DONG, k) * them[0] + nhieu(BAC, k) * dc + nhieu(VANG, k) * them[2],
    )
    ? ['can-tuan']
    : [];
}
