// Quà chọn một trong ba, thay cho các phần quà chỉ có phân bón: giúp bạn, mốc bạn bè, trận Quidditch, lễ trao cúp,
// chuyện nhà.
// Hàm thuần, máy chủ chép dùng chung. Không có Sickle. Ba thẻ suy ra từ nguồn, ngày và số thứ tự của phần quà, nên đóng
// mở lại vẫn đúng ba thẻ ấy.
// Trong trại: s.quaba = { so: đã phát mấy phần, cho: [[số, nguồn, số phân, ngày]], theo: { nguồn: số phần }, nhan:
// [phấn, món, phân], mon: { món: số cái } }. Vắng là chưa có phần nào.
import { CROPS, stock, tenNho } from './rules.js';
import { GIONG, giongGan, tangPhan } from './laigiong.js';

/** Mỗi nguồn một phần quà đổi ngang nhiều nhất chừng này bao phân. */
export const NGUON = { giup: 2, ban: 8, tran: 8, cup: 12, nha: 3 };
/** Giữ nhiều nhất chừng này phần chưa chọn; thêm nữa thì phần cũ nhất tự thành món bày. */
export const GIU_BA = 10;
/** Một món bày ngang mấy bao phân. Bốn món đầu là món nhỏ, phần quà dưới ba bao chỉ lấy trong đó. */
const DOI = { hoa: 1.6, dagach: 0.75, raotrang: 1, bon: 2.5, bi: 2.5, ghe: 2.5, den: 3 },
  MON = Object.keys(DOI),
  NHO = 4;
const so = (v) => (Number.isInteger(v) && v > 0 ? v : 0),
  nay = (s) => s.that?.ngay ?? s.day;
/** Số món k ngang với n bao phân. */
export const soMonBa = (k, n) => (DOI[k] ? Math.max(1, Math.round(n / DOI[k])) : 0);
const xao = (q, i) =>
  (Math.imul(q[0] * 7919 + q[3] * 104729 + Object.keys(NGUON).indexOf(q[1]) * 613 + i * 31 + 17, 0x9e3779b1) >>> 0) >>>
  9;
/** Hai món bày khác nhau của một phần quà: [món, số cái]. */
function haiMon(q) {
  const L = q[2] < 3 ? NHO : MON.length,
    a = xao(q, 1) % L,
    b = (a + 1 + (xao(q, 2) % (L - 1))) % L;
  return [a, b].map((i) => [MON[i], soMonBa(MON[i], q[2])]);
}
/**
 * Ba thẻ của phần quà q: phấn của giống đang gần đủ nhất (chưa lai được thì thêm một món bày), món bày, và đúng số phân
 * như trước.
 */
export function theBa(s, q) {
  const [m1, m2] = haiMon(q),
    id = giongGan(s),
    mon = ([k, n]) => ({ k: 'mon', mon: k, n, hinh: `x-${k}`, ten: `${n} ${tenNho(k)}`, nho: 'Cất vào khay Xây' }),
    L = [];
  if (id) {
    const [c, b, ten, , can] = GIONG[id],
      co = so(s.lai?.phan?.[id]);
    L.push({
      k: 'giong',
      giong: id,
      hinh: c,
      ten: 'Phấn giống lạ',
      nho: `Thêm 1 cho ${co ? ten.toLowerCase() : `${CROPS[c].vi.toLowerCase()} × ${CROPS[b].vi.toLowerCase()}`} (${co + 1}/${can})`,
    });
  }
  L.push(mon(m1));
  if (!id) L.push(mon(m2));
  L.push({ k: 'phan', phan: q[2], hinh: 'phan', ten: `${q[2]} phân bò`, nho: 'Bón cho luống nghèo' });
  return L;
}
export const choBa = (s) => s.quaba?.cho ?? [];
/**
 * Phát một phần quà của nguồn này, đổi ngang n bao phân. Trả về phần quà đang chờ chọn, null khi không có gì để phát.
 */
export function quaBa(s, nguon, n) {
  n = Math.min(NGUON[nguon] ?? 0, Math.floor(n) || 0);
  if (n < 1) return null;
  const b = (s.quaba ??= { so: 0, cho: [], theo: {}, nhan: [0, 0, 0], mon: {} }),
    q = [(b.so += 1), nguon, n, nay(s)];
  b.theo[nguon] = so(b.theo[nguon]) + 1;
  b.cho.push(q);
  while (b.cho.length > GIU_BA)
    chonBa(
      s,
      b.cho[0][0],
      theBa(s, b.cho[0]).findIndex((t) => t.k === 'mon'),
    );
  return q;
}
/** Chọn thẻ thứ i của phần quà số id. Mỗi phần chọn một lần. Trả về thẻ vừa nhận, hoặc null. */
export function chonBa(s, id, i) {
  const b = s.quaba,
    v = b?.cho.findIndex((q) => q[0] === id) ?? -1;
  if (v < 0) return null;
  const t = theBa(s, b.cho[v])[i];
  if (!t) return null;
  if (t.k === 'giong') {
    if (!tangPhan(s, t.giong)) return null;
    b.nhan[0] += 1;
  } else if (t.k === 'mon') {
    s.co ??= {};
    s.co[t.mon] = stock(s, t.mon) + t.n;
    b.mon[t.mon] = so(b.mon[t.mon]) + t.n;
    b.nhan[1] += 1;
  } else {
    s.bag.phan += t.phan;
    b.nhan[2] += 1;
  }
  b.cho.splice(v, 1);
  return t;
}
/** Món k đã được tặng mấy cái từ các phần quà này. */
export const tangBa = (s, k) => so(s.quaba?.mon?.[k]);

/* ---- máy chủ soi ---- */
const cong = (o) => Object.values(o ?? {}).reduce((a, n) => a + so(n), 0),
  nguyenDuong = (n) => Number.isInteger(n) && n >= 0;
export function khuonBa(s) {
  const b = s.quaba;
  if (b === undefined) return [];
  if (
    !b ||
    !nguyenDuong(b.so) ||
    !Array.isArray(b.cho) ||
    b.cho.length > GIU_BA ||
    !Array.isArray(b.nhan) ||
    b.nhan.length !== 3 ||
    !b.nhan.every(nguyenDuong)
  )
    return ['quaba'];
  const la =
    Object.entries(b.theo ?? {}).some(([k, n]) => !Object.hasOwn(NGUON, k) || !nguyenDuong(n)) ||
    Object.entries(b.mon ?? {}).some(([k, n]) => !Object.hasOwn(DOI, k) || !nguyenDuong(n)) ||
    b.cho.some(
      (q, i) =>
        !Array.isArray(q) ||
        !(q[0] > (b.cho[i - 1]?.[0] ?? 0)) ||
        q[0] > b.so ||
        !Object.hasOwn(NGUON, q[1]) ||
        !(Number.isInteger(q[2]) && q[2] > 0 && q[2] <= NGUON[q[1]]) ||
        !Number.isInteger(q[3]),
    );
  return la || cong(b.theo) !== b.so || b.nhan.reduce((a, n) => a + n, 0) + b.cho.length !== b.so ? ['quaba'] : [];
}
/**
 * Phát nhiều hơn số lần đáng được, món hay phấn nhiều hơn số phần đã chọn. d(k): sổ đếm tăng bao nhiêu. ngay: số ngày
 * có thể đã qua. Trả về mã lỗi.
 */
export function kiemBa(truoc, sau, d, ngay) {
  const a = truoc.quaba,
    b = sau.quaba,
    them = (k) => so(b?.theo?.[k]) - so(a?.theo?.[k]),
    ban = (q) => so(q.ban?.n),
    moc = (q) => so(q.ban?.moc);
  if (!b) return a ? ['di-lui'] : [];
  if (
    b.so < so(a?.so) ||
    Object.keys(NGUON).some((k) => them(k) < 0) ||
    b.nhan.some((n, i) => n < so(a?.nhan?.[i])) ||
    Object.keys(DOI).some((k) => tangBa(sau, k) < tangBa(truoc, k))
  )
    return ['di-lui'];
  const qua =
    them('giup') > Math.min(ban(sau) - ban(truoc), 3 * ngay) ||
    them('ban') > (moc(truoc) < 3 && moc(sau) >= 3 ? 1 : 0) ||
    them('tran') > d('tran') ||
    them('cup') > (sau.cup?.xem !== truoc.cup?.xem ? 1 + Math.floor(ngay / 7) : 0) ||
    them('nha') > (sau.vat?.ngay !== truoc.vat?.ngay ? ngay : 0);
  /* các phần vừa được chọn: phần chờ từ trước thì biết rõ cỡ, phần vừa phát thì lấy cỡ lớn nhất của nguồn */
  const cu = new Map((a?.cho ?? []).map((q) => [q[0], q])),
    moi = b.cho.filter((q) => !cu.has(q[0])),
    co = [...cu.values()].filter((q) => !b.cho.some((x) => x[0] === q[0])).map((q) => q[2]);
  if (moi.some((q) => q[0] <= so(a?.so)) || b.cho.some((q) => cu.has(q[0]) && String(q) !== String(cu.get(q[0]))))
    return ['quaba'];
  for (const k in NGUON) for (let i = moi.filter((q) => q[1] === k).length; i < them(k); i++) co.push(NGUON[k]);
  const lon = Math.max(0, ...co),
    nhanMon = b.nhan[1] - so(a?.nhan?.[1]),
    lo = MON.reduce((t, k) => t + Math.ceil((tangBa(sau, k) - tangBa(truoc, k)) / Math.max(1, soMonBa(k, lon))), 0);
  return qua ||
    lo > nhanMon ||
    MON.some((k) => tangBa(sau, k) - tangBa(truoc, k) > co.reduce((t, n) => t + soMonBa(k, n), 0))
    ? ['quaba']
    : [];
}
/** Số phấn giống lạ vừa nhận, để kiemLai cộng vào mức cho phép. */
export const phanBa = (truoc, sau) => Math.max(0, so(sau.quaba?.nhan?.[0]) - so(truoc.quaba?.nhan?.[0]));
