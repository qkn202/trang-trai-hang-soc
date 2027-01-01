// Tết Hang Sóc: mười bốn ngày, từ 23 tháng Chạp tới mùng 7. Hàm thuần, không đụng tới hình ảnh; máy chủ chép được
// nguyên tệp này.
// Lộc chỉ đổi ra đồ bày sân, màu sơn và áo. Không có Sickle ở bất cứ đâu, và bánh chưng không nằm trong kho nên không
// bán, không giao cho cú được.
import { CHUONG1, coMon, daMo, datGan, datOk, dem, has, ngayThat, soMon, soTay, stock, taken, take } from './rules.js';
import { gioTrai } from './cap.js';

import {
  DAI,
  MOC,
  NAM,
  TEN_NGAY,
  TRUOC,
  bacNeu,
  cacNam,
  coAoTet,
  coMauTet,
  mocCao,
  quaMoc,
  tetCua,
} from './lichtet.js';
export { DAI, MOC, NAM, TEN_NGAY, TRUOC, bacNeu, coAoTet, coMauTet, mocCao, tetCua };

const nayCua = (s) => s.that?.ngay ?? s.day;
/**
 * Bản thử không có máy chủ thì mỗi ngày trong trại là một ngày của hội, và hội đợi tới khi làm xong đủ mười bốn việc.
 */
function lich(s) {
  if (s.that) return tetCua(s.that.ngay);
  const T = s.tet;
  return T?.thu && !T.het && !(T.b >= DAI && s.day > T.cuoi)
    ? { nam: T.nam, n: Math.min(DAI - 1, s.day - T.thu) }
    : null;
}
/** Mở hội ở bản thử (gọi khi máy đang ở đúng dịp Tết, hoặc khi mở trang với ?tet=1). */
export function moThu(s, nam) {
  if (s.that || !NAM[nam] || (s.tet?.nam === nam && (s.tet.thu || s.tet.het)) || !daMo(s, 'tet', s.tet)) return false;
  s.tet = { ...tetMoi(s, nam), thu: s.day };
  return true;
}

/* ---- việc của truyện ---- */
/**
 * Mười bốn việc, mỗi ngày mở một việc. need: hàng phải mang. tay: việc tay [loại, số lần]. thay: khi trại chưa mở thứ việc đó cần.
 * Loại việc tay: ca (thả cá giấy), bui (quét bụi), gat, de (lùa dê), goi (gói bánh), noi (vớt bánh), xong (xông đất), cau (viết câu đối), loc (hái phong bao), chup.
 */
const VIEC_TET = [
  { id: 'ca', ten: 'Thả cá chép xuống suối', tay: ['ca', 3] },
  { id: 'ma', ten: 'Bánh cho con ma xó', need: { banh: 2 } },
  { id: 'bui', ten: 'Dọn nhà đón Tết', tay: ['bui', 5] },
  { id: 'rom', ten: 'Rơm lót nồi bánh', tay: ['gat', 5] },
  { id: 'de', ten: 'Lùa dê khỏi chồng lá dong', tay: ['de', 3] },
  { id: 'goi', ten: 'Gói bánh chưng', tay: ['goi', 1] },
  { id: 'noi', ten: 'Canh nồi bánh đêm giao thừa', tay: ['noi', 1] },
  {
    id: 'xong',
    ten: 'Đi xông đất',
    tay: ['xong', 1],
    thay: { ten: 'Đón Luna xông đất', need: { banh: 2 } },
    can: (s) => daMo(s, 'floo', s.ban),
  },
  { id: 'qua', ten: 'Bày mâm ngũ quả', need: (s) => nguQua(s) },
  { id: 'cau', ten: 'Viết câu đối bằng đũa phép', tay: ['cau', 2] },
  { id: 'loc', ten: 'Hái lộc đầu năm', tay: ['loc', 3] },
  {
    id: 'anh',
    ten: 'Chụp ảnh cả nhà bên cây nêu',
    tay: ['chup', 1],
    thay: { ten: 'Bày sân cho bác Arthur vẽ', tay: ['bay', 1] },
    can: (s) => daMo(s, 'anh', s.anh),
  },
  { id: 'che', ten: 'Nấu chè mang sang làng', need: { sua: 3 } },
  { id: 'ha', ten: 'Hạ nêu, tiễn năm cũ', banh: 2 },
];
const MOI_NGAY = 3; // việc của hôm nay và nhiều nhất hai việc làm bù
/** Năm thứ của mâm ngũ quả: vườn có gì bày nấy, quả trước rồi mới tới rau và bánh. */
export const nguQua = (s) =>
  Object.fromEntries(
    ['man', 'tao', 'dautay', 'bi', 'dau', 'nhay', 'lua', 'ken', 'banhbi', 'banh', 'sua']
      .filter((k) => coMon(s, k))
      .slice(0, 5)
      .map((k) => [k, 1]),
  );
/** Việc thứ i với trại này: { need, tay, banh } sau khi đổi sang việc thay nếu trại chưa mở thứ nó cần. */
export function viecCua(s, i) {
  const v = VIEC_TET[i];
  if (!v) return null;
  const d = v.can && !v.can(s) ? v.thay : v;
  return {
    id: v.id,
    ten: d.ten ?? v.ten,
    thay: d !== v,
    need: typeof d.need === 'function' ? d.need(s) : (d.need ?? null),
    tay: d.tay ?? null,
    banh: d.banh ?? 0,
  };
}

/* ---- Lộc và quà ---- */
export const LOC = { viec: 10, bao: 1, bao4: 2, xong: 3, chu: 3, de: 1, deNhat: 2, canh: 1, nhom: 5 };
export const BAO = 3,
  XONG_NGAY = 3,
  DE_NGAY = 3,
  CANH_NGAY = 3;
export const doiAoTet = (s) => {
  if (!coAoTet(s)) return false;
  s.tet.mac = s.tet.mac ? 0 : 1;
  return true;
};

const tetMoi = (s, nam) => ({
  nam,
  b: 0,
  ngay: 0,
  hom: 0,
  loc: 0,
  moc: 0,
  hai: 0,
  xd: [],
  khach: 0,
  de: 0,
  canh: 0,
  goi: 0,
  vot: 0,
  tham: 0,
  banh: 0,
  gop: 0,
  ke: 0,
  noi: null,
  ...(s.tet?.mac ? { mac: 1 } : {}),
  ...(s.tet
    ? { cu: { ...(s.tet.cu ?? {}), ...(s.tet.nam !== nam ? { [s.tet.nam]: [s.tet.b, s.tet.moc] } : {}) } }
    : {}),
});
/** Hết hội: nồi và bánh thừa đổi thành một đĩa bánh bày sân, Lộc nằm lại trong sổ. */
function ketTet(s) {
  const T = s.tet;
  if (!T || T.het) return;
  if (T.banh > 0 || T.noi || T.cho) {
    s.co.banhchung = stock(s, 'banhchung') + 1;
    T.thua = 1;
  }
  T.het = 1;
  T.banh = 0;
  T.noi = null;
  delete T.cho;
  delete T.bui;
  delete T.vb;
  delete T.dau;
}
/**
 * Hội đang mở hay không. n: hôm nay là ngày thứ mấy. viec: việc đang tới lượt, null là hôm nay hết việc. bu: số việc bù
 * còn làm được.
 */
export function tetNay(s) {
  const L = lich(s);
  if (!L) {
    ketTet(s);
    return null;
  }
  if (!daMo(s, 'tet', s.tet)) return null;
  if (s.tet?.nam !== L.nam) s.tet = tetMoi(s, L.nam);
  const T = s.tet,
    nay = nayCua(s);
  if (T.het) return null;
  if (T.ngay !== nay) {
    T.ngay = nay;
    T.hom = T.hai = T.khach = T.de = T.canh = 0;
    T.xd = [];
  }
  const mo = T.b < DAI && T.b <= L.n && T.hom < MOI_NGAY,
    v = mo ? viecCua(s, T.b) : null;
  if (v && T.vb !== T.b) {
    T.vb = T.b;
    T.dau = v.tay ? soTay(s, v.tay[0]) : 0;
  }
  return {
    nam: L.nam,
    n: L.n,
    ten: TEN_NGAY[L.n],
    b: T.b,
    viec: v,
    lam: v?.tay ? Math.min(v.tay[1], daTay(s, v.tay[0])) : 0,
    tre: Math.max(0, L.n - T.b),
    con: DAI - 1 - L.n,
    loc: T.loc,
    moc: T.moc,
    ke: MOC[T.moc] ?? null,
  };
}
const bit = (n) => {
  let c = 0;
  for (; n; n >>= 1) c += n & 1;
  return c;
};
/** Việc tay đã làm được mấy lần kể từ lúc tới lượt. Bánh và xông đất tính cả hội, phong bao tính trong hôm nay. */
const daTay = (s, k) => {
  const T = s.tet;
  return k === 'goi'
    ? T.goi
    : k === 'noi'
      ? T.vot
      : k === 'xong'
        ? T.tham
        : k === 'loc'
          ? bit(T.hai)
          : soTay(s, k) - T.dau;
};
export const duViecTet = (s) => {
  const h = tetNay(s),
    v = h?.viec;
  return !!v && (!v.need || has(s, v.need)) && (!v.tay || h.lam >= v.tay[1]) && s.tet.banh >= v.banh;
};

/** Cộng Lộc, chạm mốc nào thì nhận quà mốc đó. Trả về các quà vừa nhận. */
function congLoc(s, n) {
  const T = s.tet,
    ra = [];
  T.loc += n;
  while (MOC[T.moc] && T.loc >= MOC[T.moc][0]) {
    const q = quaMoc(T.moc, T.nam);
    T.moc += 1;
    for (const [k, m] of Object.entries(q.co ?? {})) s.co[k] = stock(s, k) + m;
    ra.push({ moc: T.moc, ...q });
  }
  return ra;
}
/** Xong một việc của truyện. Trả về { i, qua: các quà mốc, tang: món của truyện }. */
export function xongViecTet(s) {
  if (!duViecTet(s)) return null;
  const T = s.tet,
    i = T.b,
    v = viecCua(s, i);
  if (v.need) take(s, v.need);
  T.banh -= v.banh;
  T.b += 1;
  T.hom += 1;
  delete T.vb;
  delete T.bui;
  dem(s, 'tet');
  let tang = null;
  if (T.b >= DAI) {
    T.cuoi = nayCua(s);
    if (!soMon(s, 'canhdao')) {
      s.co.canhdao = 1;
      tang = 'canhdao';
    }
  }
  return { i, qua: congLoc(s, LOC.viec), tang };
}
/**
 * Cây nêu tự dựng ngày đầu hội; sân kín chỗ thì nằm trong khay Xây. Trả về món vừa dựng, 'khay', hoặc null nếu đã có.
 */
export function dungNeu(s) {
  if (!tetNay(s) || soMon(s, 'neu')) return null;
  const o = datGan(s, 'neu', [2, 3]);
  if (o) return o;
  s.co.neu = 1;
  return 'khay';
}

/* ---- phong bao trên cây nêu ---- */
/** Hái phong bao thứ q. Mùng 4 là ngày hái lộc nên mỗi bao được gấp đôi. */
export function haiLoc(s, q) {
  const h = tetNay(s);
  if (!h || !(q >= 0 && q < BAO) || s.tet.hai & (1 << q)) return null;
  s.tet.hai |= 1 << q;
  dem(s, 'loc');
  const n = h.n === 10 ? LOC.bao4 : LOC.bao;
  return { n, qua: congLoc(s, n) };
}
export const conBao = (s) => (tetNay(s) ? BAO - bit(s.tet.hai) : 0);

/* ---- quét bụi: năm chỗ quanh sân, chỉ có khi tới lượt việc đó ---- */
export const BUI = 5;
export function buiNay(s) {
  const h = tetNay(s);
  if (h?.viec?.id !== 'bui') return null;
  const T = s.tet;
  if (T.bui) return T.bui;
  const m = taken(s),
    L = [],
    nay = nayCua(s);
  for (let j = -5; j < 12; j++)
    for (let i = -11; i < 9; i++)
      if (datOk(s, i, j) && !m.has(`${i},${j}`))
        L.push([
          ((Math.imul((i + 40) * 91 + (j + 40) * 1213 + nay * 6151, 0x9e3779b1) >>> 0) % 9973) +
            (i < -8 || i > 6 || j > 8 ? 1e4 : 0),
          i,
          j,
        ]);
  const cho = [];
  for (const xa of [4, 2, 0])
    for (const [, i, j] of L.sort((a, b) => a[0] - b[0]))
      if (cho.length < BUI && cho.every(([a, b]) => Math.hypot(a - i, b - j) > xa)) cho.push([i, j]);
  return (T.bui = { cho, quet: 0 });
}
/** Quét chỗ thứ q. Trả về số chỗ còn lại. */
export function quetBui(s, q) {
  const B = buiNay(s);
  if (!B?.cho[q] || B.quet & (1 << q)) return null;
  B.quet |= 1 << q;
  dem(s, 'bui');
  return B.cho.length - bit(B.quet);
}
/** Sân kín đặc không còn ô nào để có bụi thì quét ngay trong bảng. */
export const thieuBui = (s) => {
  const B = buiNay(s);
  return B ? Math.max(0, BUI - B.cho.length) : 0;
};
export const quetTam = (s) => {
  const h = tetNay(s);
  if (h?.viec?.id !== 'bui' || !thieuBui(s) || h.lam >= BUI) return false;
  dem(s, 'bui');
  return true;
};

/* ---- con dê của cụ Aberforth: tới ngày 27 tháng Chạp, ở lại tới hết hội ---- */
export const coDe = (s) => {
  const h = tetNay(s);
  return !!h && h.b >= 4;
};
/** Xua dê một lần. Ba lần đầu trong ngày được Lộc, lần thứ ba nó nhả ra một phong bao nhặt được. */
export function luaDe(s) {
  if (!coDe(s)) return null;
  const T = s.tet;
  dem(s, 'de');
  if (T.de >= DE_NGAY) return { n: 0, nhat: false, qua: [] };
  T.de += 1;
  const nhat = T.de === DE_NGAY,
    n = LOC.de + (nhat ? LOC.deNhat : 0);
  return { n, nhat, qua: congLoc(s, n) };
}

/* ---- nồi bánh chưng ---- */
export const NHAN = { lua: 6, dau: 4 },
  ME = 3; // một mẻ ba cái bánh
const H = (s) => (s.that ? 3.6e6 : 10.8e6); // bản thử: cả mẻ chừng một ngày trong trại
export const NAU = 8,
  LUA_TO = 3,
  CHAM = 0.5; // nồi sôi đều thì tám giờ; mỗi lần tiếp củi lửa to được ba giờ, lửa nhỏ thì nấu chậm một nửa
export const goiDuoc = (s) => {
  const h = tetNay(s);
  return !!h && h.b >= 5 && !s.tet.noi;
};
/** Gói xong một mẻ, bắc nồi lên. dep: mấy cái vuông vắn (0 tới 3), chỉ để hiện hình bánh. */
export function goiBanh(s, dep, may) {
  if (!goiDuoc(s) || !has(s, NHAN)) return false;
  take(s, NHAN);
  const t = gioTrai(s, may);
  s.tet.noi = { luc: t, p: 0, lua: t + LUA_TO * H(s), ghe: 0, dep: Math.max(0, Math.min(ME, Math.floor(dep) || 0)) };
  s.tet.goi += 1;
  dem(s, 'goi');
  return true;
}
const nauToi = (s, N, t) => {
  const to = Math.max(0, Math.min(t, N.lua) - N.luc),
    nho = Math.max(0, t - Math.max(N.luc, N.lua));
  return Math.min(1, N.p + (to + nho * CHAM) / (NAU * H(s)));
};
/**
 * Tình hình nồi: p phần chín, to lửa còn to không, con số mili giây nữa thì chín nếu cứ để vậy, ghe có tiếp củi được
 * không.
 */
export function noiNay(s, may) {
  const N = s.tet?.noi;
  if (!N || !tetNay(s)) return null;
  const t = Math.max(N.luc, gioTrai(s, may)),
    p = nauToi(s, N, t),
    h = H(s),
    can = (1 - p) * NAU * h,
    to = Math.max(0, N.lua - t);
  return {
    p,
    chin: p >= 1,
    to: to > 0,
    con: p >= 1 ? 0 : can <= to ? can : to + (can - to) / CHAM,
    ghe: p < 1 && to < LUA_TO * h * 0.6,
    dep: N.dep,
    lan: N.ghe,
  };
}
/**
 * Ghé tiếp củi và khuấy: lửa to lại, nghe một mẩu chuyện, ba lần đầu trong ngày được Lộc. Trả về { ke: mẩu thứ mấy, n,
 * qua }.
 */
export function gheNoi(s, may) {
  const q = noiNay(s, may);
  if (!q?.ghe) return null;
  const T = s.tet,
    N = T.noi,
    t = Math.max(N.luc, gioTrai(s, may));
  N.p = nauToi(s, N, t);
  N.luc = t;
  N.lua = t + LUA_TO * H(s);
  N.ghe += 1;
  const ke = T.ke;
  T.ke += 1;
  dem(s, 'canh');
  const n = T.canh < CANH_NGAY ? LOC.canh : 0;
  T.canh += 1;
  return { ke, n, qua: n ? congLoc(s, n) : [] };
}
export function votBanh(s, may) {
  const q = noiNay(s, may);
  if (!q?.chin) return 0;
  s.tet.noi = null;
  s.tet.vot += 1;
  s.tet.banh += ME;
  dem(s, 'noi');
  return ME;
}

/* ---- xông đất ---- */
export const xongDuoc = (s) => {
  const h = tetNay(s);
  return !!h && h.n >= TRUOC;
};
/** Bước vào trại của uid: ba trại đầu mỗi ngày được Lộc, mỗi trại một lần. Từ mùng 1. */
export function xongDat(s, uid) {
  if (!xongDuoc(s) || s.tet.xd.includes(uid) || s.tet.xd.length >= XONG_NGAY) return null;
  const T = s.tet;
  T.xd.push(uid);
  T.tham += 1;
  dem(s, 'xong');
  return { n: LOC.xong, qua: congLoc(s, LOC.xong) };
}
/** Có người tới xông đất trại mình (bạn để lại thiệp hay tưới giùm): mỗi ngày tính một lần. */
export function khachXong(s) {
  if (!xongDuoc(s) || s.tet.khach) return null;
  s.tet.khach = 1;
  return { n: LOC.chu, qua: congLoc(s, LOC.chu) };
}

/* ---- nồi bánh của nhóm ---- */
/** Để riêng n cái bánh rồi mới báo máy chủ, giống cách góp hàng ở nhomlang.js. id: mã của lần góp này. */
export function deBanh(s, n, id) {
  const h = tetNay(s),
    T = s.tet;
  if (!h || T.cho || !(n > 0) || T.banh < n) return null;
  T.banh -= n;
  return (T.cho = { id, n });
}
/** Nhóm đã trả lời: nhận mấy cái thì ghi sổ và cộng Lộc, thừa thì trả lại. */
export function chotBanh(s, nhan) {
  const T = s.tet,
    c = T?.cho;
  if (!c) return null;
  const q = Math.max(0, Math.min(c.n, Math.floor(nhan) || 0));
  T.banh += c.n - q;
  delete T.cho;
  if (!q || T.het) return { q, n: 0, qua: [] };
  T.gop += q;
  dem(s, 'gopbanh', q);
  return { q, n: LOC.nhom * q, qua: congLoc(s, LOC.nhom * q) };
}

/* ---- luật cho máy chủ ---- */
const nguyen = (v) => Math.floor(Number(v) || 0);
/** Món k trại này được có nhiều nhất mấy cái nhờ Tết. */
function tangTet(s, k) {
  let n = 0;
  if (!s.tet) return 0;
  if (k === 'neu') return 1;
  if (k === 'canhdao') return cacNam(s).some(([, b]) => b >= DAI) ? 1 : 0;
  if (k === 'banhchung') return cacNam(s).length;
  for (const [nam, , m] of cacNam(s))
    if (NAM[nam]) for (let i = 0; i < Math.min(m, MOC.length); i++) n += quaMoc(i, nam).co?.[k] ?? 0;
  return n;
}
export const MON_TET = [
  'neu',
  'canhdao',
  'banhchung',
  ...new Set([...MOC.flatMap(([, q]) => Object.keys(q.co ?? {})), ...Object.values(NAM).map((q) => q.tuong)]),
];
/** Lộc nhiều nhất có thể có sau b việc và n ngày dự hội. */
const locToiDa = (b, ngay, gop) =>
  b * LOC.viec +
  ngay * (BAO * LOC.bao4 + XONG_NGAY * LOC.xong + LOC.chu + DE_NGAY * LOC.de + LOC.deNhat + CANH_NGAY * LOC.canh) +
  gop * LOC.nhom;
const R_TET = (k) => k === 'congden' || MON_TET.includes(k);
/** Bản lưu có đúng khuôn Tết không. */
export function khuonTet(s) {
  const l = [],
    co = (k) => s.do.filter((o) => o.k === k).length + nguyen(s.co?.[k]);
  if (MON_TET.some((k) => co(k) > tangTet(s, k)) || co('congden') > nguyen(s.nhom?.qua?.congden)) l.push('mon-tet');
  /* cổng đèn lồng: quà nồi bánh của nhóm */
  if (s.do.some((o) => R_TET(o.k) && !o.cu)) l.push('mon-tet');
  const T = s.tet;
  if (T === undefined) return l;
  if (
    !T ||
    typeof T !== 'object' ||
    s.story < CHUONG1 ||
    !NAM[T.nam] ||
    Object.entries(T.cu ?? {}).some(
      ([n, v]) =>
        !NAM[n] ||
        +n >= T.nam ||
        !Array.isArray(v) ||
        !(v[0] >= 0 && v[0] <= DAI) ||
        !(v[1] >= 0 && v[1] <= MOC.length),
    )
  )
    return [...l, 'tet'];
  const so = ['b', 'hom', 'loc', 'moc', 'hai', 'khach', 'de', 'canh', 'goi', 'vot', 'tham', 'banh', 'gop', 'ke'];
  if (so.some((k) => !Number.isInteger(T[k]) || T[k] < 0)) return [...l, 'tet'];
  if (
    T.b > DAI ||
    T.hom > MOI_NGAY ||
    T.hai >= 1 << BAO ||
    !Array.isArray(T.xd) ||
    T.xd.length > XONG_NGAY ||
    (T.cho && !(typeof T.cho.id === 'string' && Number.isInteger(T.cho.n) && T.cho.n > 0)) ||
    T.khach > 1 ||
    T.de > DE_NGAY ||
    T.moc !== MOC.filter(([n]) => T.loc >= n).length ||
    T.vot > T.goi ||
    T.goi - T.vot > 1 ||
    T.banh + T.gop + (T.cho?.n ?? 0) > ME * T.vot ||
    (T.noi && T.goi === T.vot) ||
    (T.mac && !coAoTet(s))
  )
    l.push('tet');
  return l;
}
/** So hai bản lưu. d: hàm đọc sổ đếm giữa hai bản. nowMs: giờ máy chủ. */
export function kiemTet(truoc, sau, d, nowMs) {
  const A = truoc.tet,
    B = sau.tet,
    l = [];
  if (!B) return A ? ['di-lui'] : [];
  if (
    A &&
    (B.nam < A.nam || Object.entries(A.cu ?? {}).some(([n, v]) => B.cu?.[n]?.[0] !== v[0] || B.cu?.[n]?.[1] !== v[1]))
  )
    return ['di-lui'];
  if (!sau.that) return l;
  const cung = A?.nam === B.nam,
    q = NAM[B.nam],
    bat = q.mung1 - TRUOC,
    nay = Math.min(ngayThat(nowMs + 3e5), sau.that.ngay),
    moi = !cung && !B.het;
  if (nay < bat || (moi && nay > bat + DAI)) return ['tet'];
  if (cung && A.het && (!B.het || B.b !== A.b || B.loc !== A.loc)) return ['tet'];
  if (A && !cung && (B.cu?.[A.nam]?.[0] !== A.b || B.cu?.[A.nam]?.[1] !== A.moc)) l.push('tet');
  const cu = (k) => (cung ? nguyen(A[k]) : 0);
  if (['b', 'loc', 'moc', 'goi', 'vot', 'tham', 'gop', 'ke'].some((k) => nguyen(B[k]) < cu(k))) return [...l, 'di-lui'];
  const cuoi = Math.min(DAI - 1, nay - bat),
    tu = Math.max(0, cung ? nguyen(A.ngay) - bat : 0),
    ngay = Math.max(1, cuoi - tu + 1),
    buoc = B.b - cu('b');
  if (B.b > cuoi + 1 || buoc > MOI_NGAY * ngay || (cung && A.ngay === B.ngay && buoc > B.hom - A.hom))
    l.push('tet-viec');
  if (B.loc - cu('loc') > locToiDa(buoc, ngay, B.gop - cu('gop'))) l.push('tet-loc');
  /* mỗi mẻ phải sôi đủ tám giờ; bánh góp cho nhóm phải có trong sổ đếm */
  if (B.vot - cu('vot') > 0 && B.vot - cu('vot') > (cung && A.noi ? 1 : 0) + Math.floor((ngay * 24) / NAU) + 1)
    l.push('tet-banh');
  if (
    B.gop - cu('gop') > d('gopbanh') ||
    B.goi - cu('goi') > d('goi') ||
    B.vot - cu('vot') > d('noi') ||
    B.tham - cu('tham') > d('xong')
  )
    l.push('tet-banh');
  /* các việc tay của những việc vừa qua phải có trong sổ đếm */
  for (let i = cu('b'); i < B.b; i++) {
    const v = viecCua(sau, i),
      w = viecCua(truoc, i),
      t = v.tay;
    if (!t || ['goi', 'noi', 'xong', 'loc'].includes(t[0]) || !w.tay) continue;
    const dau = cung && A.vb === i ? nguyen(A.dau) : soTay(truoc, t[0]);
    if (soTay(sau, t[0]) - dau < t[1]) l.push('tet-viec');
  }
  return [...new Set(l)];
}
