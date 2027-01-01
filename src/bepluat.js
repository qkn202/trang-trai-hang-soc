// Chạn bếp, xưởng nhà kho, món của quán và thùng quà theo tàu: cách chơi mới của chương sáu tới chương mười. Chỉ có id,
// con số và luật; chữ ở hogtruyen6.js và hogthu2.js.
// Hàm thuần để máy chủ tính lại được (chép nguyên tệp). Không thứ nào bán được, không thứ nào trả Sickle: nông sản dư
// vào đây là ra khỏi kho hẳn.
// Bản lưu: s.bep = { lam: { nguyên liệu: đã làm từ trước tới giờ }, nau: { món: đã nấu }, biet: [món đã biết nấu] }. Số
// còn trong chạn không ghi riêng, luôn tính bằng đã làm cộng đã đổi từ các việc (laynl.js) trừ đã dùng.
// s.quan = { tuan, mon: { món: số suất đã gửi quán } }. s.xuong = { ngay, n, lam: { đồ: đã đóng } }. s.tau = { tuan, n
// }.
import { ngayTrai } from './cap.js';
import { dem, soMon, stock } from './rules.js';

const nguyen = (v) => Math.max(0, Math.floor(Number(v) || 0)),
  laSo = (v) => Number.isInteger(v) && v >= 0,
  laO = (o) => !!o && typeof o === 'object' && !Array.isArray(o);
/**
 * Nguyên liệu bếp: mỗi mẻ tay làm ra hai phần. tu: nông sản cho một mẻ. o: mở từ chặng thứ mấy của truyện làng (đếm từ
 * 0).
 */
export const NL = {
  botmi: { vi: 'bột mì', tu: { lua: 6 }, o: 8 },
  mut: { vi: 'mứt táo mận', tu: { tao: 3, man: 3 }, o: 8 },
  bo: { vi: 'bơ', tu: { sua: 4 }, o: 9 },
  lennhuom: { vi: 'len nhuộm', tu: { ken: 4, man: 4 }, o: 29 },
};
export const ME = 2;
/** Món hai tầng. nau: mỗi món cần gì, mỗi thứ một phần. Thứ tự là thứ tự tìm lại công thức trong chương sáu. */
export const MON = {
  banhmut: { vi: 'bánh nhân mứt', nau: ['botmi', 'mut'] },
  ech: { vi: 'ếch sô-cô-la', nau: ['bo', 'sua', 'keo'] },
  taoam: { vi: 'nước táo ấm', nau: ['mut', 'tao'] },
  biabo: { vi: 'bia bơ', nau: ['bo', 'tao', 'nhay'] },
  pudding: { vi: 'pudding lửa xanh', nau: ['botmi', 'sua', 'mut'] },
  khucui: { vi: 'bánh khúc củi', nau: ['botmi', 'bo', 'trung'] },
  nhabanh: { vi: 'nhà bánh gừng', nau: ['botmi', 'mut', 'keo'] },
};
export const DS_MON = Object.keys(MON),
  DS_NL = Object.keys(NL);
/** Những thứ bày ra bàn lúc nấu thử. */
export const BAN_THU = ['botmi', 'bo', 'mut', 'sua', 'trung', 'tao', 'man', 'nhay', 'keo', 'bi'];
export const laMon = (k) => Object.hasOwn(MON, k),
  laNl = (k) => Object.hasOwn(NL, k);
export const tenBep = (k) => MON[k]?.vi ?? NL[k]?.vi ?? '';

/**
 * hogluat.js đăng ký: món k đã đi vào các chặng truyện và các lá thư bao nhiêu (nhập thẳng thì thành vòng nhập). b: số
 * chặng truyện đã xong.
 */
let dungTruyen = () => 0,
  changLang = () => 0;
export const noiTruyen = (dung, b) => {
  dungTruyen = dung;
  changLang = b;
};
/**
 * Phần khác cũng lấy món trong chạn (việc ở phố, lời nhờ của bạn thân) thì đăng ký thêm ở đây: f(s, k) là số phần k đã
 * lấy.
 */
const DUNG_THEM = [];
export const noiDung = (f) => DUNG_THEM.push(f);
const daLam = (s, k) => nguyen(s.bep?.lam?.[k]),
  daNau = (s, k) => nguyen(s.bep?.nau?.[k]);
/** Nguyên liệu k đã vào nồi hoặc đã góp cho truyện. */
const daDung = (s, k) =>
  (laNl(k) ? DS_MON.reduce((n, m) => n + (MON[m].nau.includes(k) ? daNau(s, m) : 0), 0) : nguyen(s.quan?.mon?.[k])) +
  dungTruyen(s, k) +
  DUNG_THEM.reduce((n, f) => n + f(s, k), 0);
/** Trong chạn đang có mấy phần k (nguyên liệu hoặc món). */
export const coBep = (s, k) => (laNl(k) ? daLam(s, k) + nguyen(s.laynl?.[k]) : daNau(s, k)) - daDung(s, k);
/** Đang có mấy cái k, dù nằm trong kho trại hay trong chạn. */
export const coHang = (s, k) => (laNl(k) || laMon(k) ? coBep(s, k) : nguyen(s.bag?.[k]));
export const bepMo = (s) => changLang(s) >= NL.botmi.o;
export const nlMo = (s, k) => laNl(k) && changLang(s) >= NL[k].o;
export const biet = (s, m) => !!s.bep?.biet?.includes(m);
export const dsBiet = (s) => DS_MON.filter((m) => biet(s, m));
const co = (s, need) => Object.entries(need).every(([g, n]) => nguyen(s.bag[g]) >= n);
/** Làm được mấy mẻ k với hàng trong kho, chừa lại giu cho đơn đang nhận. */
export const meDuoc = (s, k, giu = {}) =>
  nlMo(s, k)
    ? Math.min(
        ...Object.entries(NL[k].tu).map(([g, n]) => Math.floor(Math.max(0, nguyen(s.bag[g]) - nguyen(giu[g])) / n)),
      )
    : 0;
/** Làm một mẻ nguyên liệu (gọi lúc xong việc tay). Trả về số phần vừa có thêm. */
export function lamNl(s, k) {
  if (!nlMo(s, k) || !co(s, NL[k].tu)) return 0;
  for (const [g, n] of Object.entries(NL[k].tu)) s.bag[g] -= n;
  const b = (s.bep ??= { lam: {}, nau: {}, biet: [] });
  b.lam[k] = daLam(s, k) + ME;
  dem(s, k === 'lennhuom' ? 'nhuom' : 'nl');
  return ME;
}
export const thieuMon = (s, m) => MON[m].nau.filter((k) => coHang(s, k) < 1);
/** Nấu một phần món m đã biết. */
export function nauMon(s, m) {
  if (!biet(s, m) || thieuMon(s, m).length) return false;
  for (const k of MON[m].nau) if (!laNl(k)) s.bag[k] -= 1;
  s.bep.nau[m] = daNau(s, m) + 1;
  dem(s, 'nau');
  return true;
}
/** Món kế tiếp trong sổ công thức còn nhòe chữ, null là đã tìm lại đủ. Mỗi chặng chương sáu mở thêm một trang. */
export const monMo = (s) => {
  const m = DS_MON.find((q) => !biet(s, q));
  return m && bepMo(s) && DS_MON.indexOf(m) <= changLang(s) - NL.botmi.o ? m : null;
};
/**
 * Nấu thử: chon là danh sách thứ bỏ vào nồi. Đúng hết thì biết công thức và được luôn phần đầu tiên; sai thì trả lại
 * đồ, báo mấy thứ đúng.
 */
export function nauThu(s, chon) {
  const m = monMo(s),
    L = [...new Set(chon)];
  if (!m || !L.length || L.some((k) => !BAN_THU.includes(k) || coHang(s, k) < 1)) return null;
  const dung = L.filter((k) => MON[m].nau.includes(k)).length,
    can = MON[m].nau.length;
  if (dung !== can || L.length !== can) return { m, dung, can, du: L.length - dung, xong: false };
  (s.bep ??= { lam: {}, nau: {}, biet: [] }).biet.push(m);
  nauMon(s, m);
  return { m, dung, can, du: 0, xong: true };
}

/* ---- món của quán: mỗi tuần bà Rosmerta nhờ một món, ba suất ---- */
export const SUAT = 3,
  tuanTrai = (s) => Math.floor(ngayTrai(s) / 7);
/** Quán nhận món hai tầng từ lúc sổ công thức có trang đầu. */
export const monQuan = (s) => {
  const L = dsBiet(s);
  return L.length ? L[(tuanTrai(s) * 3) % L.length] : null;
};
export const quanXong = (s) => s.quan?.tuan === tuanTrai(s);
export const soQuan = (s) => Object.values(s.quan?.mon ?? {}).reduce((n, v) => n + nguyen(v), 0) / SUAT;
/** Quà mốc: gửi đủ chừng này tuần thì được đồ bày sân, không có Sickle. */
export const QUA_QUAN = {
  1: { hoa: 2 },
  3: { bon: 2 },
  5: { bepkeo: 1 },
  8: { raotrang: 4 },
  12: { den: 2 },
  16: { bon: 3 },
  20: { ghe: 2 },
  26: { hoa: 4, bon: 2 },
  36: { den: 3 },
  48: { raotrang: 8 },
};
const them = (s, o) => {
  for (const [k, n] of Object.entries(o)) s.co[k] = stock(s, k) + n;
};
export function guiQuan(s) {
  const m = monQuan(s);
  if (!m || quanXong(s) || coBep(s, m) < SUAT) return null;
  const q = (s.quan ??= { tuan: -1, mon: {} });
  q.tuan = tuanTrai(s);
  q.mon[m] = nguyen(q.mon[m]) + SUAT;
  const n = soQuan(s),
    qua = QUA_QUAN[n] ?? null;
  if (qua) them(s, qua);
  dem(s, 'quan');
  return { m, n, qua };
}

/* ---- xưởng nhà kho: Fred và George sơn lại đồ cũ thành đồ giỡn ---- */
export const XUONG_NGAY = 3,
  XUONG_O = 15;
/** Đồ đóng ở xưởng: tốn một loại nông sản dư. tro: trò của món khi chạm vào, xem dogion.js. */
export const XUONG = {
  gx_bunhin: { tu: { lua: 40 }, tro: 'nhay' },
  gx_rao: { tu: { dau: 24 }, tro: 'gon' },
  gx_bon: { tu: { ken: 24 }, tro: 'phan' },
  gx_den: { tu: { bi: 24 }, tro: 'doimau' },
  gx_ghe: { tu: { man: 30 }, tro: 'keu' },
  gx_bi: { tu: { bi: 30 }, tro: 'cuoi' },
  gx_chong: { tu: { dau: 36 }, tro: 'xoay' },
  gx_lun: { tu: { nhay: 28 }, tro: 'nhay' },
  gx_gach: { tu: { lua: 24 }, tro: 'gon' },
  gx_phao: { tu: { ken: 36 }, tro: 'phao' },
  gx_chim: { tu: { man: 24 }, tro: 'bong' },
  gx_thu: { tu: { tao: 30 }, tro: 'keu' },
};
export const DS_XUONG = Object.keys(XUONG);
export const xuongMo = (s) => changLang(s) >= XUONG_O;
export const xuongCon = (s) => XUONG_NGAY - (s.xuong?.ngay === ngayTrai(s) ? nguyen(s.xuong.n) : 0);
export const daDong = (s, k) => nguyen(s.xuong?.lam?.[k]);
export const dongDuoc = (s, k, giu = {}) =>
  xuongMo(s) &&
  xuongCon(s) > 0 &&
  Object.entries(XUONG[k]?.tu ?? { x: 1e9 }).every(([g, n]) => nguyen(s.bag[g]) - nguyen(giu[g]) >= n);
export function dongDo(s, k) {
  if (!dongDuoc(s, k)) return false;
  for (const [g, n] of Object.entries(XUONG[k].tu)) s.bag[g] -= n;
  const n = XUONG_NGAY - xuongCon(s);
  s.xuong = { ngay: ngayTrai(s), n: n + 1, lam: { ...s.xuong?.lam, [k]: daDong(s, k) + 1 } };
  s.co[k] = stock(s, k) + 1;
  dem(s, 'dong');
  return true;
}

/* ---- thùng quà theo tàu: mỗi tuần một thùng, mở là có, không tốn gì ---- */
const TAU_O = 38;
const QUA_TAU = [{ hoa: 2 }, { dagach: 6 }, { bon: 1 }, { raotrang: 3 }, { den: 1 }, { hoa: 3 }, { bi: 1 }, { ghe: 1 }];
export const tauMo = (s) => changLang(s) >= TAU_O;
export const thungCho = (s) => tauMo(s) && (s.tau?.tuan ?? -1) < tuanTrai(s);
export function moThung(s) {
  if (!thungCho(s)) return null;
  const n = nguyen(s.tau?.n),
    qua = QUA_TAU[n % QUA_TAU.length];
  s.tau = { tuan: tuanTrai(s), n: n + 1 };
  them(s, qua);
  return { n, qua };
}

/* ---- luật cho máy chủ ---- */
/** Nông sản đã ra khỏi kho vì bếp và xưởng. tong: cách kiem.js đếm một bọc hàng. */
export function daDoBep(s, tong) {
  let n = 0;
  for (const k of DS_NL) n += tong(NL[k].tu) * Math.ceil(daLam(s, k) / ME);
  for (const m of DS_MON)
    n += tong(Object.fromEntries(MON[m].nau.filter((k) => !laNl(k)).map((k) => [k, daNau(s, m)])));
  for (const k of DS_XUONG) n += tong(XUONG[k].tu) * daDong(s, k);
  return n;
}
/** Đồ bày sân món k mà quán và tàu đã tặng tới giờ. */
export function tangBep(s, k) {
  let n = 0;
  const q = soQuan(s);
  for (const [i, o] of Object.entries(QUA_QUAN)) if (q >= +i) n += o[k] ?? 0;
  for (let i = 0; i < nguyen(s.tau?.n); i++) n += QUA_TAU[i % QUA_TAU.length][k] ?? 0;
  return n;
}
/** Món riêng của quán: chỉ có qua mốc tuần. */
export const MON_QUAN = ['bepkeo'];
export function khuonBep(s) {
  const l = [],
    B = s.bep,
    b = changLang(s),
    so = (o, L) => laO(o) && Object.entries(o).every(([k, v]) => L.includes(k) && laSo(v));
  if (B !== undefined) {
    if (!laO(B) || !so(B.lam, DS_NL) || !so(B.nau, DS_MON) || !Array.isArray(B.biet) || !bepMo(s)) return ['bep'];
    /* công thức tìm lại đúng thứ tự, không vượt số trang đã mở; làm và nấu không quá sổ đếm; chạn không âm */
    if (
      B.biet.some((m, i) => DS_MON[i] !== m) ||
      B.biet.length > b - NL.botmi.o + 1 ||
      DS_NL.some((k) => daLam(s, k) % ME || (daLam(s, k) && !nlMo(s, k))) ||
      DS_MON.some((m) => daNau(s, m) && !biet(s, m))
    )
      l.push('bep');
    if (
      ['botmi', 'mut', 'bo'].reduce((n, k) => n + daLam(s, k), 0) > nguyen(s.dem?.nl) * ME ||
      daLam(s, 'lennhuom') > nguyen(s.dem?.nhuom) * ME ||
      DS_MON.reduce((n, m) => n + daNau(s, m), 0) > nguyen(s.dem?.nau)
    )
      l.push('bep');
  }
  if ([...DS_NL, ...DS_MON].some((k) => coBep(s, k) < 0)) l.push('bep');
  if (
    s.quan !== undefined &&
    (!laO(s.quan) ||
      !so(s.quan.mon, DS_MON) ||
      !Number.isInteger(s.quan.tuan) ||
      s.quan.tuan > tuanTrai(s) ||
      !Number.isInteger(soQuan(s)) ||
      soQuan(s) > nguyen(s.dem?.quan))
  )
    l.push('quan');
  if (
    s.xuong !== undefined &&
    (!laO(s.xuong) ||
      !so(s.xuong.lam, DS_XUONG) ||
      !xuongMo(s) ||
      !laSo(s.xuong.ngay) ||
      s.xuong.ngay > ngayTrai(s) ||
      !laSo(s.xuong.n) ||
      s.xuong.n > XUONG_NGAY ||
      DS_XUONG.reduce((n, k) => n + daDong(s, k), 0) > nguyen(s.dem?.dong))
  )
    l.push('xuong');
  if (DS_XUONG.some((k) => soMon(s, k) > daDong(s, k))) l.push('xuong');
  if (MON_QUAN.some((k) => soMon(s, k) > tangBep(s, k))) l.push('quan');
  if (
    s.tau !== undefined &&
    (!laO(s.tau) ||
      !tauMo(s) ||
      !laSo(s.tau.tuan) ||
      s.tau.tuan > tuanTrai(s) ||
      !laSo(s.tau.n) ||
      s.tau.n > s.tau.tuan + 1)
  )
    l.push('tau');
  return [...new Set(l)];
}
/** So hai bản lưu. d: hàm đọc sổ đếm giữa hai bản. ngay: nhiều nhất mấy ngày đã qua. */
export function kiemBep(truoc, sau, d, ngay) {
  const l = new Set(),
    lui = (a, b, L) => L.some((k) => nguyen(b?.[k]) < nguyen(a?.[k])),
    tuan = Math.ceil(ngay / 7) + 1;
  if (
    lui(truoc.bep?.lam, sau.bep?.lam, DS_NL) ||
    lui(truoc.bep?.nau, sau.bep?.nau, DS_MON) ||
    (truoc.bep?.biet?.length ?? 0) > (sau.bep?.biet?.length ?? 0) ||
    lui(truoc.quan?.mon, sau.quan?.mon, DS_MON) ||
    lui(truoc.xuong?.lam, sau.xuong?.lam, DS_XUONG) ||
    nguyen(truoc.tau?.n) > nguyen(sau.tau?.n)
  )
    l.add('di-lui');
  const them2 = (L, f) => L.reduce((n, k) => n + f(sau, k) - f(truoc, k), 0);
  if (
    them2(['botmi', 'mut', 'bo'], daLam) > d('nl') * ME ||
    them2(['lennhuom'], daLam) > d('nhuom') * ME ||
    them2(DS_MON, daNau) > d('nau')
  )
    l.add('bep');
  if (soQuan(sau) - soQuan(truoc) > Math.min(tuan, d('quan'))) l.add('quan');
  if (nguyen(sau.tau?.n) - nguyen(truoc.tau?.n) > tuan) l.add('tau');
  if (
    them2(DS_XUONG, daDong) >
    Math.min(XUONG_NGAY * (Math.max(0, Math.min(ngay, ngayTrai(sau) - ngayTrai(truoc))) + 1), d('dong'))
  )
    l.add('xuong');
  return [...l];
}
