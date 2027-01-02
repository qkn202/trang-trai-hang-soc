// Luật Cúp Nhà ở phía trại: lịch tuần, điểm mỗi màn, Đề thi tuần, mốc vụ mùa của nông trại, bảng tổng. Hàm thuần.
// Lịch, liên minh và bậc điểm khớp với src/hpvn/houseCup.ts đang chạy trên HPVN; hạn mức tuần và Đề thi là luật mới,
// máy chủ phải sửa theo CUP-NHA.md.
import { DS, MAN, TRO, dangMo, moHet } from './luattro.js';
import { NAM } from './lichtet.js';
import { quaBa } from './quaba.js';
import { dem } from './rules.js';

/** Khóa nhà là tên máy chủ dùng, đừng đổi. ngoc: màu ngọc trong đồng hồ cát. */
export const NHA = {
  Gryffindor: { vi: 'Gryffindor', mau: '#b3261e', ngoc: '#ff3b2f', ten: 'hồng ngọc' },
  Hufflepuff: { vi: 'Hufflepuff', mau: '#c98a12', ngoc: '#ffc21f', ten: 'hoàng ngọc' },
  Ravenclaw: { vi: 'Ravenclaw', mau: '#2a5db0', ngoc: '#3f8bff', ten: 'lam ngọc' },
  Slytherin: { vi: 'Slytherin', mau: '#1f7a4d', ngoc: '#1fce74', ten: 'ngọc lục bảo' },
};
export const NHA4 = Object.keys(NHA),
  MON = ['farm', ...DS],
  DU = 5; // DU: qua chừng này màn trong tuần thì môn đó tính vào quà góp sức và chuỗi tuần
/**
 * Hạn mức tuần: mỗi trò tính HAN màn, mỗi người tính TOP trò cao điểm nhất cộng với nông trại, góp cho Nhà nhiều nhất
 * TRAN điểm. Chơi thêm vẫn được màn và sao, chỉ không thêm điểm.
 */
export const HAN = 10,
  TOP = 4,
  TRAN = 1000;
/** Điểm một màn thi theo số sao của ván hay nhất: chưa thắng, một sao, hai sao, ba sao. */
export const DIEM_THI = [0, 20, 20, 35];
const GIO = 3_600_000,
  NGAY = 24 * GIO,
  VN = 7 * GIO,
  nguyen = (v) => Math.max(0, Math.floor(Number(v) || 0));
const DAI = [
    [15, 20, 80],
    [40, 25, 110],
    [80, 30, 145],
    [Infinity, 35, 185],
  ],
  dai = (n) => DAI.find(([m]) => n <= m);
/** Điểm một màn mới (hay một mốc vụ mùa mới) mang về cho Nhà: màn càng cao điểm càng nhiều. */
export const diemMan = (n) => dai(n)[1];
/** Mốc vụ mùa thứ n cần bao nhiêu điểm việc nhà nông. */
export const canMoc = (n) => dai(n)[2];
/** Đề thi tuần của một trò: mười màn trong khoảng 101 tới 150, mỗi quãng năm màn lấy một, ai cũng cùng một đề. */
export const deThi = (khoa, id) =>
  Array.from({ length: HAN }, (_, i) => MAN - 49 + i * 5 + Math.floor(bam(`${khoa}${id}thi${i}`) * 5));

/** Tuần thi: 17:00 thứ Sáu tới 16:00 thứ Sáu sau, giờ Việt Nam; giữa hai tuần nghỉ một giờ để chốt điểm. */
export function chuKy(ms) {
  const d = new Date(ms + VN);
  let tu = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - ((d.getUTCDay() + 2) % 7), 17) - VN;
  if (tu > ms) tu -= 7 * NGAY;
  const den = tu + 7 * NGAY - GIO,
    thi = ms < den,
    q = thi ? tu : tu + 7 * NGAY;
  return { pha: thi ? 'thi' : 'nghi', tu: q, den: q + 7 * NGAY - GIO, khoa: khoaTuan(q + 7 * NGAY - GIO) };
}
/**
 * Sổ đăng ký thi: mở 16:40 thứ Sáu, hai mươi phút trước giờ vào tuần, đóng 23:50 cùng tối. Chủ game quyết 2027-01-02:
 * mở đủ mười một trò mới được ghi tên, có tên thì tuần đó mới tính điểm, không có tên vẫn chơi như thường.
 * DK_TU: tuần đầu tiên phải ghi tên; các tuần trước đó giữ như cũ.
 * DK_RIENG: tuần có giờ mở sổ riêng. Sổ mở khi tuần đã chạy nên điểm từ đầu tuần vẫn được ghi, chỉ cộng cho Nhà khi có
 * tên. Chủ game quyết 2027-01-02: tuần 2027-W01 ghi tên từ 2/1 tới 3/1.
 */
export const DK_RIENG = {
    '2027-W01': { mo: Date.UTC(2027, 0, 2) - VN, dong: Date.UTC(2027, 0, 3, 23, 50) - VN },
  },
  DK_TU = '2027-W01',
  DK_SOM = GIO / 3,
  DK_DAI = 6 * GIO + 50 * 60_000,
  DK_TRE = 2 * GIO; // DK_TRE: tên ghi đúng giờ mà mạng chậm thì máy chủ còn nhận tới chừng này sau giờ đóng sổ
/** Sổ của tuần đang chạy, hoặc sổ sắp mở khi sổ tuần này đã đóng: { khoa, mo, dong, dang }. dang: đang mở ngay lúc này. */
export function soDk(ms) {
  const k = chuKy(ms),
    so = (tu) => {
      const khoa = khoaTuan(tu + 7 * NGAY - GIO);
      return { khoa, mo: tu - DK_SOM, dong: tu + DK_DAI, ...DK_RIENG[khoa] };
    },
    nay = so(k.tu),
    q = ms < nay.dong ? nay : so(k.tu + 7 * NGAY);
  return { ...q, dang: ms >= q.mo };
}
export const canDk = (khoa) => khoa >= DK_TU;
/** Sổ tuần c có được tính điểm không: tuần chưa cần ghi tên, hoặc đã ghi tên. */
const coTen = (c) => !canDk(c.khoa) || !!c.dk;
export const daDk = (s, ms) => coTen(soCup(s, ms));
/** Đang trong giờ mở sổ của một tuần riêng: ván thắng được giữ điểm, ghi tên thì cộng cả. */
export const giuDiem = (ms) => {
  const q = soDk(ms);
  return q.dang && !!DK_RIENG[q.khoa];
};
/**
 * Người này đang ở đâu với sổ đăng ký: 'cu' tuần chưa cần ghi tên, 'co' đã ghi tên, 'moi' ghi được ngay, 'thieu' sổ
 * đang mở mà chưa mở đủ trò, 'dong' sổ đã đóng, 'cho' tuần cũ vừa chốt mà sổ tuần mới chưa mở (16:00 tới 16:40).
 */
export const ttDk = (s, ms) => {
  const c = soCup(s, ms);
  return !canDk(c.khoa)
    ? 'cu'
    : c.dk
      ? 'co'
      : !soDk(ms).dang
        ? chuKy(ms).pha === 'thi'
          ? 'dong'
          : 'cho'
        : moHet(s)
          ? 'moi'
          : 'thieu';
};
/** Còn phải mở mấy trò nữa mới được ghi tên. */
export const thieuTro = (s) => (moHet(s) ? 0 : Math.max(1, DS.length - dangMo(s).length));
/** Ghi tên vào sổ tuần này. Trả về false khi sổ đóng, chưa mở đủ trò hoặc đã có tên. */
export function dangKy(s, ms) {
  if (ttDk(s, ms) !== 'moi') return false;
  const c = soCup(s, ms);
  c.dk = Math.floor(ms);
  delete c.thoi;
  dem(s, 'thi');
  return true;
}
/** Tuần này không thi: thôi không hỏi nữa. Còn giờ thì vẫn đổi ý được. */
export function khongThi(s, ms) {
  if (ttDk(s, ms) !== 'moi') return false;
  soCup(s, ms).thoi = 1;
  return true;
}
/** Mở lại bản lưu cũ: trại moi đã ghi tên tuần này thì bản cu cũng có tên, vì sổ đóng rồi không ghi lại được. */
export function giuTen(moi, cu, ms) {
  if (!moi?.cup?.dk || moi.cup.khoa !== chuKy(ms).khoa) return;
  const c = soCup(cu, ms);
  c.dk = moi.cup.dk;
  delete c.thoi;
  cu.dem = { ...cu.dem, thi: Math.max(nguyen(cu.dem?.thi), nguyen(moi.dem?.thi)) };
}
/** Có nên tự mở bảng mời ghi tên không. */
export const nenMoi = (s, ms) => ttDk(s, ms) === 'moi' && !s.cup.thoi;
/** Mã tuần ISO theo giờ Việt Nam, ví dụ 2026-W52. */
export function khoaTuan(ms) {
  const v = new Date(ms + VN),
    d = new Date(Date.UTC(v.getUTCFullYear(), v.getUTCMonth(), v.getUTCDate()));
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  return `${d.getUTCFullYear()}-W${String(Math.ceil(((d - Date.UTC(d.getUTCFullYear(), 0, 1)) / NGAY + 1) / 7)).padStart(2, '0')}`;
}
/**
 * Tuần thi có mùng 1 Tết: Đề thi tuần mang tên Đề thi Khai Bút, nhà dẫn đầu có cờ Tết. Chỉ đổi tên và cờ, điểm tính như
 * thường.
 */
const TUAN_TET = new Set(Object.values(NAM).map((q) => chuKy(q.mung1 * NGAY + 12 * GIO - VN).khoa));
export const laTuanTet = (khoa) => TUAN_TET.has(khoa),
  tenDe = (khoa) => (laTuanTet(khoa) ? 'Đề thi Khai Bút' : 'Đề thi tuần');
const soTuan = (khoa) => {
  const [, y, w] = /^(\d{4})-W(\d+)$/.exec(khoa),
    j = Date.UTC(+y, 0, 4);
  return Math.round(
    (j - ((new Date(j).getUTCDay() || 7) - 1) * NGAY + (w - 1) * 7 * NGAY - Date.UTC(1970, 0, 5)) / (7 * NGAY),
  );
};
const LIEN = [
  [
    ['Liên Minh Ánh Dương', 'Gryffindor', 'Hufflepuff'],
    ['Liên Minh Nguyệt Ảnh', 'Slytherin', 'Ravenclaw'],
  ],
  [
    ['Liên Minh Lửa & Trí', 'Gryffindor', 'Ravenclaw'],
    ['Liên Minh Ngọc Rừng', 'Slytherin', 'Hufflepuff'],
  ],
  [
    ['Liên Minh Song Hùng', 'Gryffindor', 'Slytherin'],
    ['Liên Minh Tinh Tú', 'Ravenclaw', 'Hufflepuff'],
  ],
];
/** Hai liên minh của tuần: ba cặp xoay vòng, không tuần nào giống tuần trước. */
export const lienMinh = (khoa) => LIEN[((soTuan(khoa) % 3) + 3) % 3].map(([ten, a, b]) => ({ ten, nha: [a, b] }));

/* ---- phần của người chơi, nằm trong bản lưu ---- */
/* Sổ tuần của một môn. dau: màn mới đầu tiên được tính; moi: số màn mới liền nhau từ đó; thi: sao của từng màn thi; van: mọi ván thắng, để xét chia thưởng.
   Chỉ ghi chừng đó rồi suy ra điểm, nên máy chủ tính lại được y hệt. */
const rong = () => ({ dau: 0, moi: 0, thi: '', van: 0 });
const daQua = (s, id) => nguyen(id === 'farm' ? s.vu?.moc : s.tro?.rec?.[id]?.xong);
/** Đọc sổ của một môn, chỉ đọc. Sổ ghi theo luật cũ (man, diem) thì lấy nhiều nhất HAN màn gần đây. */
function docMon(s, id) {
  const m = s.cup?.mon?.[id];
  if (!m) return rong();
  if (m.moi !== undefined) return m;
  const n = nguyen(m.man),
    moi = Math.min(HAN, n);
  return { dau: moi ? Math.max(1, daQua(s, id) - n + 1) : 0, moi, thi: '', van: nguyen(m.van) };
}
export function soCup(s, ms) {
  const { khoa } = chuKy(ms),
    c = (s.cup ??= { khoa, mon: {}, tuan: 0, xem: '' });
  for (const id in c.mon) if (c.mon[id].moi === undefined) c.mon[id] = docMon(s, id);
  if (c.khoa !== khoa) {
    const n = coTen(c) ? duMon(c).length : 0;
    c.truoc = { khoa: c.khoa, mon: n };
    c.tuan = n ? c.tuan + 1 : 0;
    c.khoa = khoa;
    c.mon = {};
    delete c.dk;
    delete c.thoi;
  }
  return c;
}
/**
 * Lễ trao cúp tuần trước. Trả về null khi đã xem; người mới vào thì chỉ ghi nhận chứ không chiếu lễ của tuần mình chưa
 * chơi.
 */
export function traoCup(s, nhat, ms) {
  const c = soCup(s, ms);
  if (!nhat?.khoa || c.xem === nhat.khoa) return null;
  const moi = !c.xem && !c.truoc;
  c.xem = nhat.khoa;
  if (moi) return null;
  const phan = c.truoc?.khoa === nhat.khoa ? c.truoc.mon : 0;
  if (phan) c.truoc.mon = 0;
  return { qua: phan ? { mon: phan, ba: quaBa(s, 'cup', phan) } : null };
}
const soThi = (m) => [...(m.thi ?? '')].filter((q) => q > '0').length,
  duMon = (c) => MON.filter((id) => c.mon[id] && c.mon[id].moi + soThi(c.mon[id]) >= DU);
/** Điểm của một sổ tuần: các màn mới liền nhau từ dau, cộng các màn thi. */
function diemSo(m) {
  let d = 0;
  for (let i = 0; i < m.moi; i++) d += diemMan(m.dau + i);
  for (const q of m.thi ?? '') d += DIEM_THI[+q] ?? 0;
  return d;
}
/** Phần của người chơi ở một môn trong tuần: man là số màn được tính (nhiều nhất HAN), diem là điểm. */
export function phanCua(s, id, ms) {
  const m = soCup(s, ms).mon[id] ?? rong();
  return { ...m, man: m.moi + soThi(m), diem: diemSo(m) };
}
/**
 * Đề thi của người này tuần này: chỉ có khi đã qua đủ 150 màn. Đã dùng mấy suất cho màn mới trong tuần thì đề ngắn đi
 * chừng ấy. sao: 0 là chưa thắng.
 */
export function deCua(s, id, ms) {
  const c = soCup(s, ms),
    m = c.mon[id] ?? rong();
  return daQua(s, id) < MAN || !TRO[id]
    ? []
    : deThi(c.khoa, id)
        .slice(0, HAN - m.moi)
        .map((man, i) => ({ man, sao: +(m.thi?.[i] ?? 0) }));
}
/**
 * Phần góp cho Nhà: TOP trò cao điểm nhất cộng nông trại, không quá TRAN. mon: { trò: điểm } của các môn được cộng;
 * vượt trần thì các môn cùng bớt theo tỉ lệ, số nguyên, cộng lại vẫn đúng bằng tong.
 */
export function gopTu(L) {
  const chon = L.filter(([id, d]) => d > 0 && DS.includes(id))
      .sort((a, b) => b[1] - a[1] || DS.indexOf(a[0]) - DS.indexOf(b[0]))
      .slice(0, TOP),
    farm = L.find(([id, d]) => id === 'farm' && d > 0),
    ds = farm ? [farm, ...chon] : chon,
    het = ds.reduce((n, [, d]) => n + d, 0),
    tong = Math.min(TRAN, het);
  let c = 0,
    ra = 0;
  const mon = Object.fromEntries(
    ds.map(([id, d]) => {
      c += d;
      const p = Math.floor((c * tong) / (het || 1)) - ra;
      ra += p;
      return [id, p];
    }),
  );
  return { mon, tong };
}
export const gopNha = (s, ms) => gopTu(daDk(s, ms) ? MON.map((id) => [id, phanCua(s, id, ms).diem]) : []);
/** Như gopNha nhưng đọc đúng tuần đang ghi trong sổ, không sang tuần. */
export const gopSo = (s) => gopTu(s.cup && coTen(s.cup) ? MON.map((id) => [id, diemSo(docMon(s, id))]) : []);
/**
 * Ghi một ván thắng vào tuần này, trả về số điểm vừa thêm. man: số màn vừa qua; moi: lần đầu qua màn đó.
 * thi: { khoa, sao } khi là ván của Đề thi tuần khoa; thi lại thì giữ lần nhiều sao hơn. Giờ nghỉ chốt điểm và tuần
 * không ghi tên thì không ghi gì, trừ lúc giuDiem.
 */
export function ghiCup(s, id, man, moi, ms, thi = null) {
  if (chuKy(ms).pha !== 'thi' || !MON.includes(id) || !(daDk(s, ms) || giuDiem(ms))) return 0;
  const c = soCup(s, ms),
    m = (c.mon[id] ??= rong());
  m.van += 1;
  if (thi) {
    const de = thi.khoa === c.khoa ? deCua(s, id, ms) : [],
      i = de.findIndex((q) => q.man === man);
    if (i < 0) return 0;
    const sao = Math.max(de[i].sao, Math.min(3, Math.max(1, nguyen(thi.sao))));
    m.thi = de.map((q, k) => (k === i ? sao : q.sao)).join('');
    return DIEM_THI[sao] - DIEM_THI[de[i].sao];
  }
  if (!moi || m.moi >= HAN) return 0;
  if (!m.moi) m.dau = man;
  m.moi += 1;
  return diemMan(man);
}
/** Số màn thi vừa thắng thêm hay thắng lại tốt hơn giữa hai bản lưu, để máy chủ tính vào hạn mức ván. */
export const tangThi = (truoc, sau, id) => {
  const a = truoc.cup?.khoa === sau.cup?.khoa ? docMon(truoc, id).thi : '',
    b = docMon(sau, id).thi;
  let n = 0;
  for (let i = 0; i < b.length; i++) if (b[i] > (a[i] ?? '0')) n += 1;
  return n;
};
/**
 * Sai sổ đăng ký: có điểm mà không có tên, ghi tên ngoài giờ, chưa mở đủ trò, sửa giờ đã ghi, hay tên tới máy chủ quá
 * muộn. cu: sổ tuần ở bản trước khi cùng tuần.
 */
function kiemDk(cu, sau, nowMs) {
  const { dk, khoa, mon } = sau.cup;
  if (dk === undefined) return !!cu.dk || (canDk(khoa) && !DK_RIENG[khoa] && Object.keys(mon).length > 0);
  if (dk === cu.dk) return false;
  const q = Number.isSafeInteger(dk) ? soDk(dk) : null;
  return !q?.dang || q.khoa !== khoa || cu.dk !== undefined || !moHet(sau) || nowMs > q.dong + DK_TRE;
}
/**
 * Máy chủ kiểm sổ tuần: đúng tuần, chỉ dày lên, màn mới phải là màn vừa qua thật, đề thi chỉ dành cho người đã xong 150
 * màn. Trả về danh sách mã lỗi.
 */
export function kiemCup(truoc, sau, nowMs) {
  const c = sau.cup;
  if (!c) return truoc.cup ? ['cup'] : [];
  const l = new Set(),
    nay = chuKy(nowMs + 300_000).khoa,
    cung = truoc.cup?.khoa === c.khoa;
  if (typeof c.khoa !== 'string' || !/^\d{4}-W\d\d$/.test(c.khoa) || !c.mon || typeof c.mon !== 'object')
    return ['cup'];
  if (c.khoa > nay || (truoc.cup && c.khoa < truoc.cup.khoa)) l.add('cup');
  if (kiemDk(cung ? truoc.cup : {}, sau, nowMs)) l.add('cup-dk');
  for (const id in c.mon) {
    if (id !== 'farm' && !TRO[id]) {
      l.add('cup');
      continue;
    }
    const b = docMon(sau, id),
      a = cung ? docMon(truoc, id) : rong(),
      x1 = daQua(sau, id),
      x0 = daQua(truoc, id),
      thi = b.thi ?? '';
    if (
      ![b.dau, b.moi, b.van].every((n) => Number.isInteger(n) && n >= 0) ||
      b.moi > HAN ||
      typeof thi !== 'string' ||
      !/^[0-3]*$/.test(thi) ||
      b.moi + thi.length > HAN
    ) {
      l.add('cup');
      continue;
    }
    if (
      b.moi < a.moi ||
      b.van < a.van ||
      (a.moi && b.dau !== a.dau) ||
      b.moi - a.moi > x1 - x0 ||
      (b.moi && b.dau + b.moi - 1 > x1) ||
      (b.moi && !a.moi && b.dau <= x0)
    )
      l.add('cup-moi');
    if ((thi && x1 < MAN) || [...(a.thi ?? '')].some((q, i) => (thi[i] ?? '0') < q)) l.add('cup-thi');
  }
  return [...l];
}
/** Môn chơi nhiều ván nhất tuần này, để biết đủ điều kiện nhận thưởng chưa. Nông trại không tính. */
export function vanNhieu(s, ms) {
  const c = soCup(s, ms);
  let id = null,
    van = 0;
  for (const k of DS)
    if ((c.mon[k]?.van ?? 0) > van) {
      van = c.mon[k].van;
      id = k;
    }
  return { id, van };
}

/* ---- mốc vụ mùa: việc nhà nông đổi thành điểm. Cộng từ các ô đếm trong s.dem nên máy chủ tính lại được y hệt. ---- */
export const VIEC = {
    lua: 2,
    dau: 5,
    bi: 12,
    sua: 6,
    banh: 6,
    banhbi: 14,
    don: 28,
    lun: 2,
    man: 7,
    ken: 4,
    nhay: 9,
    trung: 2,
    tao: 1,
    banhtao: 14,
    keo: 14,
    nuoc: 14,
    sup: 15,
    dautay: 4,
    sam: 16,
    len: 7,
    aolen: 18,
  },
  TRAN_NGAY = 480;
const tongViec = (s) => Object.entries(VIEC).reduce((n, [k, v]) => n + v * nguyen(s.dem?.[k]), 0);
export const soVu = (s) => (s.vu ??= { moc: 0, xp: 0, tong: 0, da: tongViec(s), ngay: 0, hom: 0 });
/** Trả về số mốc vừa vượt. Mỗi ngày tính tối đa TRAN_NGAY điểm, để không ai phải thức cày. */
export function tinhVu(s, ms) {
  const v = soVu(s),
    t = tongViec(s),
    ngay = Math.floor((ms + VN) / NGAY);
  if (v.ngay !== ngay) {
    v.ngay = ngay;
    v.hom = 0;
  }
  const them = Math.min(Math.max(0, t - v.da), TRAN_NGAY - v.hom);
  v.da = t;
  if (them <= 0) return 0;
  v.hom += them;
  v.xp += them;
  v.tong += them;
  let n = 0;
  while (v.xp >= canMoc(v.moc + 1)) {
    v.xp -= canMoc(v.moc + 1);
    v.moc += 1;
    n += 1;
    ghiCup(s, 'farm', v.moc, true, ms);
  }
  return n;
}

/* Sáu trò có ô này ở game cũ. Ba trò mới chỉ nằm trong trai và cupTuan, để không ghi ô lạ vào chỗ máy chủ cũ đang
   đọc. */
const CU = ['screw_jam', 'hogwarts_conquest', 'block_blast', 'pvz', 'spot_diff', 'magic_coloring'];
/** Ô số màn đặt đúng tên game cũ, để máy chủ Cúp Nhà đang chạy đọc được ngay. Nằm cạnh trại trong bản lưu. */
export function choMayChu(s, ms) {
  const xong = (id) => nguyen(s.tro?.rec?.[id]?.xong),
    c = soCup(s, ms),
    f = daDk(s, ms) ? phanCua(s, 'farm', ms) : { man: 0, diem: 0 }, // không ghi tên thi thì ô cũ cũng không có điểm tuần
    v = soVu(s);
  return {
    puzzleArcade: { sudokuCleared: xong('sudoku'), blockCleared: xong('blocks') },
    bonusArcade: Object.fromEntries(
      CU.map((k) => {
        const r = s.tro?.rec?.[k];
        return [
          k,
          {
            unlockedStage: xong(k) + 1,
            clearedStages: xong(k),
            highestVerifiedStage: xong(k),
            bestScore: nguyen(r?.diem),
            bestCombo: nguyen(r?.chuoi),
            winsCount: nguyen(r?.van),
          },
        ];
      }),
    ),
    farmScore: {
      weeklyWeekKey: c.khoa,
      clearedMilestones: v.moc,
      weeklyMilestonesCleared: f.man,
      weeklyWeightedScore: f.diem,
      totalSeasonXp: v.tong,
    },
    /* Luật mới: số màn, điểm và phần được cộng cho Nhà của tuần này. Máy chủ gọi lại chính hàm này trên bản lưu đã
       kiểm, không tin số game gửi. */
    cupTuan: {
      khoa: c.khoa,
      thi: daDk(s, ms),
      mon: Object.fromEntries(
        MON.map((id) => [id, phanCua(s, id, ms)])
          .filter(([, m]) => m.van || m.man)
          .map(([id, m]) => [id, { man: m.man, diem: m.diem, van: m.van }]),
      ),
      gop: gopNha(s, ms),
    },
  };
}

/* ---- bảng tổng. Bản thử chưa nối HPVN thì đấu với học trò Hogwarts do máy dựng, cùng tuần cho ra cùng bảng. ---- */
const TRO_NHA = {
  Gryffindor: ['Neville', 'Seamus', 'Dean', 'Lavender', 'Parvati'],
  Hufflepuff: ['Cedric', 'Hannah', 'Ernie', 'Susan', 'Justin'],
  Ravenclaw: ['Cho', 'Padma', 'Terry', 'Michael', 'Marietta'],
  Slytherin: ['Draco', 'Pansy', 'Blaise', 'Theodore', 'Daphne'],
};
const bam = (t) => {
  let h = 2166136261;
  for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619);
  h ^= h >>> 13;
  h = Math.imul(h, 1597334677);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
/** Bảng một môn, xếp từ cao xuống. Ai có điểm thì có tên. */
export function bangThu(s, id, nha, ms) {
  const { khoa, tu, den } = chuKy(ms),
    q = Math.min(1, Math.max(0, (ms - tu) / (den - tu))),
    L = [];
  for (const h of NHA4)
    TRO_NHA[h].forEach((ten) => {
      const k = `${khoa}${id}${ten}`;
      if (bam(k) < 0.4) return;
      const man = Math.min(HAN, Math.floor((3 + bam(`${k}m`) * 10) * Math.min(1, q * (0.75 + bam(`${k}n`) * 0.6))));
      if (man > 0) L.push({ ten, nha: h, man, diem: man * [20, 25, 30][Math.floor(bam(`${k}d`) * 3)] });
    });
  const m = phanCua(s, id, ms);
  if (nha && m.diem > 0) L.push({ ten: 'Bạn', nha, man: m.man, diem: m.diem, toi: true });
  return xepHang(L);
}
export function xepHang(L) {
  L.sort((a, b) => b.diem - a.diem || b.man - a.man);
  let r = 0,
    d = -1;
  L.forEach((e, i) => {
    if (e.diem !== d) {
      r = i + 1;
      d = e.diem;
    }
    e.hang = r;
  });
  return L;
}
export function cupThu(s, ms) {
  const k = chuKy(ms),
    nha = s.nha ?? 'Gryffindor',
    mon = {};
  const ai = {};
  for (const id of MON) {
    mon[id] = Object.fromEntries(NHA4.map((h) => [h, 0]));
    for (const e of bangThu(s, id, nha, ms)) (ai[`${e.nha}/${e.ten}`] ??= { nha: e.nha, L: [] }).L.push([id, e.diem]);
  }
  for (const { nha: h, L } of Object.values(ai)) for (const [id, d] of Object.entries(gopTu(L).mon)) mon[id][h] += d;
  const truoc = chuKy(k.tu - 2 * GIO),
    a = lienMinh(truoc.khoa),
    v = vanNhieu(s, ms);
  return tomTat({
    thu: true,
    ...k,
    nha,
    mon,
    nhat: { ...a[bam(`${truoc.khoa}thang`) < 0.5 ? 0 : 1], khoa: truoc.khoa },
    thuong: { quy: 200_000, can: DU, ...v, du: v.van >= DU },
  });
}
/** Cộng các môn thành tổng từng nhà và từng liên minh. */
export function tomTat(c) {
  c.tong ??= Object.fromEntries(NHA4.map((h) => [h, MON.reduce((n, id) => n + nguyen(c.mon?.[id]?.[h]), 0)]));
  c.lien ??= lienMinh(c.khoa).map((l) => ({ ...l, diem: l.nha.reduce((n, h) => n + c.tong[h], 0) }));
  c.dau = NHA4.reduce((a, h) => (c.tong[h] > c.tong[a] ? h : a), NHA4[0]);
  if (!c.tong[c.dau]) c.dau = null;
  return c;
}
