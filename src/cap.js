// Phần chơi dài hạn: cấp trại không có trần, bốn khu đất mở thêm, bốn món lớn xây nhiều chặng, xe hàng Hẻm Xéo cuối
// tuần.
// Hàm thuần, chỉ dùng số đếm và giờ máy chủ, nên máy chủ tính lại được y hệt. Không phần nào ở đây trả Sickle.
import {
  ITEMS,
  CHUONG1,
  NHA_MUA,
  bacLon,
  boxOf,
  choGan,
  coKhu,
  datDuCap,
  datGan,
  dem,
  demVang,
  dungCuu,
  has,
  kindOf,
  moveItem,
  refs,
  stock,
  take,
  tenNho,
} from './rules.js';
import { mauTheoCap } from './ao.js';
import { GUONG, cells } from './dat.js';
import { quaBa } from './quaba.js';

/** Phần này bắt đầu từ chương hai. Trại online đếm theo ngày thật; bản thử đếm theo ngày trong trại. */
export const moRong = (s) => s.story >= CHUONG1;
export const ngayTrai = (s) => s.that?.ngay ?? s.day;
/** Giờ dùng cho thợ xây: giờ máy chủ, còn ở bản thử là số ngày trong trại đổi ra mili giây. */
export const gioTrai = (s, may) => (s.that ? may : (s.day + s.t) * 86_400_000);
const NGAY = 86_400_000,
  GIO = 3_600_000,
  nguyen = (v) => Math.max(0, Math.floor(Number(v) || 0));

/* ---- cấp trại ---- */
/** Mỗi việc nhà nông được chừng này kinh nghiệm. Đơn hàng nặng nhất vì phải làm đủ cả chuỗi mới giao được. */
const KN = {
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
  tran: 80,
  sap: 1,
  tuyet: 4,
  homnay: 20,
};
/** Tổng kinh nghiệm, cộng thẳng từ các số chỉ tăng trong bản lưu, nên trại chơi từ trước cũng được tính đủ. */
export function knCua(s) {
  let n = 25 * nguyen(s.story) + 120 * nguyen(s.hoi?.xong) + 60 * demVang(s) + 150 * (s.khu?.length ?? 0);
  for (const [k, v] of Object.entries(KN)) n += v * nguyen(s.dem?.[k]);
  for (const k in LON) n += 400 * doanLon(s, k);
  for (const r of Object.values(s.tro?.rec ?? {})) for (const c of String(r.sao ?? '')) n += +c;
  return n;
}
/**
 * Từ cấp n lên cấp kế cần bao nhiêu: tăng đều tới cấp 60 rồi giữ nguyên, nên không bao giờ hết cấp mà cũng không nghẹn.
 */
const CAP_DEU = 60;
export const canCap = (n) => 96 * Math.min(n, CAP_DEU);
/** Cấp hiện tại, đã đi được bao nhiêu trên bao nhiêu của cấp này. */
export function capCua(s) {
  let n = 1,
    co = knCua(s);
  while (n < CAP_DEU && co >= canCap(n)) co -= canCap(n++);
  if (n >= CAP_DEU) {
    n += Math.floor(co / canCap(n));
    co %= canCap(CAP_DEU);
  }
  return { cap: n, co, can: canCap(n) };
}
export const capTrai = (s) => capCua(s).cap;
/**
 * Trại dọn từ bản cũ được dùng cấp cũ để mở đất và đặt thợ, khỏi phải chờ lại từ đầu. capGiu: cấp đã đạt trước khi đổi
 * cách tính.
 */
export const capMo = (s) => Math.max(capTrai(s), nguyen(s.cu?.cap), nguyen(s.capGiu));
/**
 * Trại lưu trước khi đổi cách tính cấp: giữ lại cấp cũ để đất đã mở, món đã xây và quà đã nhận vẫn hợp lệ. Gọi một lần
 * lúc mở trại.
 */
export function giuCap(s) {
  if (!s || s.nhip2) return s;
  s.nhip2 = 1;
  if (!moRong(s)) return s;
  let n = 1,
    co = knCua(s);
  const can = (q) => 60 + 32 * Math.min(q, 80);
  while (n < 80 && co >= can(n)) co -= can(n++);
  if (n >= 80) n += Math.floor(co / can(80));
  if (n > capTrai(s)) s.capGiu = n;
  for (const [k, g] of Object.entries(s.gop ?? {})) {
    const c = LON[k] && s.tho?.k !== k ? changKe(s, k).need : null;
    if (c)
      for (const m in g) {
        const du = daGop(s, k, m) - (c[m] ?? 0);
        if (du > 0) {
          g[m] -= du;
          s.bag[m] += du;
        }
      }
  }
  return s; // hàng góp dư so với số mới thì trả về kho
}
const HANG = [
  'Mảnh vườn nhỏ',
  'Vườn nhà',
  'Trại nhỏ ven đồi',
  'Trại quen mặt',
  'Trại có tiếng',
  'Trại lớn',
  'Trại của cả làng',
  'Trại trong sách',
  'Trại kể chuyện',
  'Trại huyền thoại',
];
export const hangTrai = (n) => HANG[Math.min(HANG.length - 1, Math.floor(n / 10))];

/* ---- khu đất ---- */
export const DAT_MO = {
  ao: {
    vi: 'Bãi ven ao',
    cap: 5,
    xu: 6_000,
    moi: 'Dâu tây: gieo một lần, hái ba lượt',
    loi: 'Đất cát mát chân, sương sớm đọng cả buổi. Ông nội ngày xưa trồng dâu ở đây, hái không kịp ăn.',
  },
  doi: {
    vi: 'Đồi cừu',
    cap: 10,
    xu: 20_000,
    moi: 'Đàn cừu và ghế đan của bác Molly',
    loi: 'Cỏ trên đồi non quanh năm. Cô cừu Ba Dư dẫn cả đàn đứng ngoài rào nhìn vào, chắc chúng chọn nhà mình rồi.',
  },
  sau: {
    vi: 'Vườn bên kia suối',
    cap: 18,
    xu: 60_000,
    moi: 'Luống lâu khô gấp đôi, mỗi sáng suối để lại một món lạ',
    loi: 'Mỗi mùa nước lên, suối để lại một lớp đất đen. Bỏ không bao năm nay, tiếc đứt ruột.',
  },
  rung: {
    vi: 'Bìa rừng',
    cap: 26,
    xu: 120_000,
    moi: 'Nhân sâm, và vòng nấm biết hát lúc trời tối',
    loi: 'Dưới gốc sồi có thứ gì đó ngủ ngáy. Nhớ bịt tai trước khi nhổ, còn lại thì nó hiền lắm.',
  },
};
/**
 * Món từ 5.000 Sickle trở lên góp tiền từng phần được, mỗi lần một phần năm, để giá không nhảy cóc từ vài trăm lên hàng
 * chục nghìn. Phần đã góp nằm trong s.gopXu cho tới lúc khởi công.
 */
export const GOP_TU = 5_000,
  SO_PHAN = 5;
const giaCua = (s, k) => (LON[k] ? changKe(s, k).xu : (DAT_MO[k]?.xu ?? 0));
export const daGopXu = (s, k) => nguyen(s.gopXu?.[k]),
  conXu = (s, k) => Math.max(0, giaCua(s, k) - daGopXu(s, k)),
  phanXu = (s, k) => Math.min(conXu(s, k), Math.ceil(giaCua(s, k) / SO_PHAN));
export const gopDuoc = (s, k) =>
  giaCua(s, k) >= GOP_TU &&
  moRong(s) &&
  conXu(s, k) > 0 &&
  s.tho?.k !== k &&
  (LON[k] ? capMo(s) >= LON[k].cap : !coKhu(s, k) && capMo(s) >= DAT_MO[k].cap);
/** Đã góp mấy phần rồi, để vẽ đống vật liệu cao dần. */
export const soPhan = (s, k) =>
  giaCua(s, k) >= GOP_TU ? Math.min(SO_PHAN, Math.floor((daGopXu(s, k) / giaCua(s, k)) * SO_PHAN + 1e-6)) : 0;
export function gopXu(s, k) {
  const n = gopDuoc(s, k) ? phanXu(s, k) : 0;
  if (!n || s.xu < n) return 0;
  s.xu -= n;
  s.gopXu = { ...s.gopXu, [k]: daGopXu(s, k) + n };
  return n;
}
const traGop = (s, k) => {
  if (s.gopXu) {
    const g = { ...s.gopXu };
    delete g[k];
    s.gopXu = g;
  }
};
export const moDuoc = (s, k) =>
  !!DAT_MO[k] && !coKhu(s, k) && moRong(s) && capMo(s) >= DAT_MO[k].cap && s.xu >= conXu(s, k);
export function moDat(s, k) {
  if (!moDuoc(s, k)) return false;
  s.xu -= conXu(s, k);
  traGop(s, k);
  s.khu = [...(s.khu ?? []), k];
  if (k === 'doi') dungCuu(s);
  return true;
}

/* ---- món lớn: mỗi món ba chặng, cả làng chỉ có một tốp thợ ---- */
export const LON = {
  guong: {
    vi: 'Guồng nước',
    cap: 8,
    ten: ['Bánh guồng', 'Máng dẫn nước', 'Nhà guồng'],
    y: ['Sáng nào mọi luống cũng được tưới sẵn', 'Đất giữ nước lâu hơn 15%', 'Đất giữ nước lâu hơn 30%'],
    chang: [
      { xu: 15_000, need: { lua: 30, dau: 20 }, ngay: 1 },
      { xu: 40_000, need: { bi: 20, sua: 20 }, ngay: 2 },
      { xu: 90_000, need: { banh: 20, man: 20 }, ngay: 3 },
    ],
  },
  coixay: {
    vi: 'Cối xay gió',
    cap: 14,
    canh: [-10, 6],
    ten: ['Thân cối đá', 'Bốn cánh buồm', 'Phòng xay bột'],
    y: ['Lò gạch nướng nhanh hơn 10%', 'Lò gạch nướng nhanh hơn 20%', 'Lò gạch nướng nhanh hơn 30%'],
    chang: [
      { xu: 25_000, need: { lua: 50, trung: 20 }, ngay: 1 },
      { xu: 80_000, need: { banh: 20, sua: 20 }, ngay: 2 },
      { xu: 160_000, need: { banhbi: 15, lua: 60 }, ngay: 3 },
    ],
  },
  nhakinh: {
    vi: 'Nhà kính số Ba',
    cap: 20,
    canh: [15, 4],
    ten: ['Khung và kính', 'Lò sưởi và giàn ươm', 'Vòm hoa'],
    y: [
      'Luống ở gần không dính sương giá',
      'Luống ở gần trồng trái mùa vẫn được thêm 1',
      'Luống ở gần lớn nhanh như đúng mùa',
    ],
    chang: [
      { xu: 20_000, need: { ken: 40, dau: 40 }, ngay: 1 },
      { xu: 60_000, need: { nhay: 20, bi: 20 }, ngay: 2 },
      { xu: 120_000, need: { nuoc: 12, keo: 12 }, ngay: 3 },
    ],
  },
  sanbong: {
    vi: 'Sân Quidditch',
    cap: 28,
    canh: [-19, -16],
    ten: ['Sân cỏ và vòng gôn', 'Khán đài', 'Tháp cờ bốn nhà'],
    y: [
      'Thứ Bảy cả nhà đấu một trận, thắng thua đều được chọn quà',
      'Quà xem mỗi trận lớn hơn',
      'Quà xem trận lớn nhất, tối có pháo hoa',
    ],
    chang: [
      { xu: 50_000, need: { sup: 12, banhtao: 12 }, ngay: 1 },
      { xu: 150_000, need: { banh: 35, sua: 35 }, ngay: 2 },
      { xu: 300_000, need: { banhbi: 25, keo: 20, nuoc: 20 }, ngay: 3 },
    ],
  },
};
/**
 * Xây xong ba chặng thì tu bổ được mãi. Lần sau đắt hơn lần trước, chỉ được thêm dây cờ và tiếng thơm, không thêm lợi
 * ích cho ruộng vườn.
 */
export const tuBo = (s, k) => nguyen(s.lon?.[k]?.tu);
export const doanLon = (s, k) => bacLon(s, k) + tuBo(s, k);
/** Chặng thứ i của món k, tính từ 0. Từ chặng thứ tư trở đi là các lần tu bổ. */
export function changThu(k, i) {
  const c = LON[k].chang;
  if (i < 3) return c[i];
  const n = i - 2,
    them = Math.min(3, 1 + 0.25 * n);
  return {
    xu: Math.round((c[2].xu * (1 + 0.5 * n)) / 1000) * 1000,
    need: Object.fromEntries(Object.entries(c[2].need).map(([g, q]) => [g, Math.round(q * them)])),
    ngay: 3,
    tu: n,
  };
}
export const changKe = (s, k) => changThu(k, doanLon(s, k));
/** Tu bổ xong lần n thì trại có thêm gì để nhìn. */
export const khenTu = (n) =>
  n <= 4
    ? `Cả nhà treo thêm dây cờ thứ ${['nhất', 'hai', 'ba', 'tư'][n - 1]}.`
    : n <= 8
      ? `${n - 4} trong 4 dây cờ đã đổi sang vàng kim.`
      : 'Cả làng lại kéo sang xem.';
export const tenChang = (s, k) => LON[k].ten[bacLon(s, k)] ?? `Tu bổ lần ${tuBo(s, k) + 1}`;
/** Hàng đã góp vào thùng của món k, góp dần được qua nhiều ngày. */
export const daGop = (s, k, g) => nguyen(s.gop?.[k]?.[g]);
export const thieu = (s, k) => {
  const c = changKe(s, k),
    r = {};
  if (c) for (const [g, n] of Object.entries(c.need)) if (n > daGop(s, k, g)) r[g] = n - daGop(s, k, g);
  return r;
};
/** Bỏ món g đang có vào thùng, chừa lại giu cái. Trả về số vừa góp. */
export function gopVao(s, k, g, giu = 0) {
  if (!moRong(s) || capMo(s) < LON[k].cap) return 0;
  const n = Math.min(thieu(s, k)[g] ?? 0, Math.max(0, s.bag[g] - giu));
  if (!n) return 0;
  s.bag[g] -= n;
  s.gop = { ...s.gop, [k]: { ...s.gop?.[k], [g]: daGop(s, k, g) + n } };
  return n;
}
export const xayDuoc = (s, k) => {
  const c = changKe(s, k);
  return (
    !!c && moRong(s) && !s.tho && capMo(s) >= LON[k].cap && s.xu >= conXu(s, k) && !Object.keys(thieu(s, k)).length
  );
};
/** Món nào đang nằm trên chỗ sắp đặt máng nước thì dời sang ô trống gần nhất; hết chỗ thì cất vào khay Xây. */
function donBo(s) {
  for (let lan = 0; lan < 8; lan++) {
    const ref = refs(s).find((r) =>
      cells(ITEMS[kindOf(s, r)], boxOf(s, r)).some(([i, j]) => GUONG.o.some(([a, b]) => a === i && b === j)),
    );
    if (!ref) return;
    const k = kindOf(s, ref),
      o = boxOf(s, ref),
      giu = s.tho;
    s.tho = { k: 'guong' };
    const cho = choGan(s, k, [o.i, o.j], ref, o.r ?? 0);
    if (cho) moveItem(s, ref, cho);
    s.tho = giu;
    if (!cho) {
      if (ref.luong !== undefined || ITEMS[k].nha) return;
      s.do.splice(ref.do, 1);
      s.co[k] = stock(s, k) + 1;
    }
  }
}
/** Đặt thợ xây chặng kế. Trả về 'chat' khi trại hết chỗ đặt, true là thợ đã bắt tay vào việc. */
export function goiTho(s, k, now) {
  if (!xayDuoc(s, k)) return false;
  const c = changKe(s, k);
  if (LON[k].canh && !s.do.some((o) => o.k === k) && !datGan(s, k, LON[k].canh)) return 'chat';
  if (k === 'guong' && !s.lon?.guong) donBo(s);
  s.xu -= conXu(s, k);
  traGop(s, k);
  s.gop = { ...s.gop, [k]: {} };
  s.tho = { k, tu: now, den: now + c.ngay * NGAY, an: 0 };
  return true;
}
/** Mời thợ ăn trưa: mỗi ngày một lần, hai ổ bánh mì, xong sớm hơn bốn tiếng. */
export const AN_TRUA = { banh: 2 },
  SOM = 4 * GIO;
export const moAn = (s) => !!s.tho && s.tho.an !== ngayTrai(s) && has(s, AN_TRUA);
export function anTrua(s) {
  if (!moAn(s)) return false;
  take(s, AN_TRUA);
  s.tho.an = ngayTrai(s);
  s.tho.den -= SOM;
  return true;
}
/** Thợ làm xong chưa. Gọi sau mỗi lần trại đi tới giờ mới; trả về khóa món vừa xong. */
export function xongTho(s, now) {
  if (!s.tho || now < s.tho.den) return null;
  const k = s.tho.k;
  const b = bacLon(s, k),
    t = tuBo(s, k);
  s.lon = { ...s.lon, [k]: b < 3 ? { bac: b + 1 } : { bac: 3, tu: t + 1 } };
  s.tho = null;
  return k;
}

/* ---- thứ trong tuần theo ngày của trại, và trận đấu thứ Bảy ---- */
export const thu = (s) => (((ngayTrai(s) + 4) % 7) + 7) % 7; // 0 là Chủ nhật, 6 là thứ Bảy
export const tuanTrai = (s) => Math.floor((ngayTrai(s) - 2) / 7); // tuần bắt đầu từ thứ Bảy
const QUA_TRAN = [0, 3, 5, 8];
export const coTran = (s) => bacLon(s, 'sanbong') > 0 && thu(s) === 6 && s.tran !== tuanTrai(s);
/** Tỉ số của tuần này, ai cũng xem cùng một trận. */
function tiSo(tuan) {
  const r = (n) => {
      const x = Math.sin(tuan * 91.7 + n * 47.3) * 43758.5453;
      return x - Math.floor(x);
    },
    a = 30 + 10 * Math.floor(r(1) * 12),
    b = 30 + 10 * Math.floor(r(2) * 12),
    do_ = r(3) < 0.5;
  return { doi: [a + (do_ ? 150 : 0), b + (do_ ? 0 : 150)], bat: do_ ? 'Ginny' : 'Harry' };
}
export function xemTran(s) {
  if (!coTran(s)) return null;
  s.tran = tuanTrai(s);
  dem(s, 'tran');
  return { ba: quaBa(s, 'tran', QUA_TRAN[bacLon(s, 'sanbong')]), ...tiSo(s.tran) };
}

/* ---- xe hàng Hẻm Xéo: thứ Bảy và Chủ nhật, mỗi tuần ba món ---- */
export const XE = {
    thungthu: 1500,
    chongchong: 2000,
    boncham: 2500,
    tuonglun: 3000,
    giachoi: 4000,
    banan: 5000,
    xichdu: 7000,
    leutrai: 9000,
  },
  CAP_XE = 6;
export const CAP_BAN_XE = CAP_XE;
const DS_XE = Object.keys(XE);
export const coXe = (s) => s.story >= CHUONG1 && capMo(s) >= CAP_XE && (thu(s) === 6 || thu(s) === 0);
export const hangXe = (tuan) =>
  [0, 3, 5].map((n) => DS_XE[(((tuan * 3 + n) % DS_XE.length) + DS_XE.length) % DS_XE.length]);
const soXe = (s) => {
  if (s.xe?.tuan !== tuanTrai(s)) s.xe = { tuan: tuanTrai(s), mua: [] };
  return s.xe;
};
export const daMua = (s, k) => soXe(s).mua.includes(k);
/** Mỗi món mỗi tuần một cái. Mua rồi thì nằm trong khay Xây, cất đi vẫn còn, không bán lại. */
export function muaXe(s, k) {
  if (!coXe(s) || !hangXe(tuanTrai(s)).includes(k) || daMua(s, k) || s.xu < XE[k]) return false;
  s.xu -= XE[k];
  soXe(s).mua.push(k);
  s.hang = { ...s.hang, [k]: nguyen(s.hang?.[k]) + 1 };
  s.co[k] = stock(s, k) + 1;
  return true;
}

/* ---- đặt làm thêm ---- */
/**
 * Món kỷ niệm đã có một cái thì nhờ bác Arthur làm thêm được, giá vừa tay giữa đồ lặt vặt và xe hàng. s.them đếm số cái
 * đã đặt.
 */
export const THEM = {
  odenmau: 300,
  coden: 350,
  bunhin2: 400,
  thungthu: 450,
  kinhlup: 500,
  kegiavi: 550,
  bando: 550,
  tunho: 600,
  chongchong: 650,
  quanco: 700,
  dongho: 750,
  conghoa: 850,
  duhe: 900,
  beca: 900,
  otrung: 950,
  thapbi: 1000,
  caythong: 1100,
  boncham: 1200,
};
export const themDuoc = (s, k) => !!THEM[k] && (stock(s, k) > 0 || s.do.some((o) => o.k === k));
export const datThem = (s, k) => {
  if (!themDuoc(s, k) || s.xu < THEM[k]) return false;
  s.xu -= THEM[k];
  s.them = { ...s.them, [k]: nguyen(s.them?.[k]) + 1 };
  s.co[k] = stock(s, k) + 1;
  return true;
};

/* ---- quà lên cấp ---- */
/**
 * phan, lua...: hàng. mon: món trang trí. mua: từ nay mua được trong khay Xây. Khu đất và món lớn mở theo cấp ghi ở
 * trên.
 */
const QUA = {
  2: { mon: { hoa: 3 } },
  3: { mon: { raotrang: 4 }, mua: 'raotrang' },
  6: { mon: { thungthu: 1 } },
  7: { mon: { dagach: 8 }, mua: 'dagach' },
  11: { mon: { chongchong: 1 } },
  12: { lua: 6, dau: 4 },
  13: { mon: { boncham: 1 } },
  15: { mon: { tuonglun: 1 } },
  17: { mon: { giachoi: 1 } },
  19: { mon: { raotrang: 6 } },
  22: { mon: { banan: 1 } },
  23: { mon: { dagach: 12 } },
  24: { mon: { xichdu: 1 } },
  27: { mon: { tuonglun: 1 } },
  29: { mon: { bon: 3 } },
  30: { mon: { leutrai: 1 } },
  40: { mon: { cotco: 1 } },
  50: { mon: { vong: 1 } },
  60: { mon: { daiphun: 1 } },
  80: { mon: { kinhthienvan: 1 } },
  100: { mon: { phuonghoang: 1 } },
  120: { mon: { cupvang: 1 } },
};
/** Quà chỉ có ở mốc cấp, mỗi trại một cái, không mua được ở đâu khác. */
export const QUA_MOC = [
  [40, 'cotco'],
  [50, 'vong'],
  [60, 'daiphun'],
  [80, 'kinhthienvan'],
  [100, 'phuonghoang'],
  [120, 'cupvang'],
];
/** Mốc kế tiếp chưa tới, để sổ trại chỉ ra một đích xa. */
export const mocKe = (cap) => QUA_MOC.find(([n]) => n > cap) ?? null;
const TRANG_CAP = [{ hoa: 3 }, { bon: 2 }, { den: 1 }, { bi: 1 }, { ghe: 1 }];
export function quaCap(n) {
  const m = mauTheoCap(n);
  if (m) return { mau: m };
  const q = QUA[n];
  if (q) return q;
  if (n <= 30) return { mon: TRANG_CAP[n % 5] }; // cấp mở khu đất, món lớn
  return n % 5 === 0
    ? { mon: { [DS_XE[(n / 5) % DS_XE.length]]: 1 } }
    : n % 5 === 2
      ? { mon: { raotrang: 4, dagach: 4 } }
      : { mon: TRANG_CAP[n % 5] };
}
/** Điều mới mở ra ở cấp n, để viết lên thiệp. */
export const moCap = (n) => [
  ...Object.values(DAT_MO)
    .filter((d) => d.cap === n)
    .map((d) => `Mở được khu đất ${d.vi}`),
  ...Object.values(LON)
    .filter((d) => d.cap === n)
    .map((d) => `Gọi được thợ xây ${d.vi}`),
  ...(n === CAP_XE ? ['Xe hàng Hẻm Xéo ghé trại cuối tuần'] : []),
  ...(QUA[n]?.mua ? [`Mua được ${tenNho(QUA[n].mua)} trong khay Xây`] : []),
  ...NHA_MUA.filter((k) => ITEMS[k].cap === n).map((k) => `Cửa hàng bán ${tenNho(k)}`),
];
export const muaDuoc = (s, k) => !ITEMS[k].cap || capTrai(s) >= ITEMS[k].cap;
/** Nhận quà của mọi cấp chưa nhận, gộp làm một. Trả về null khi không có gì mới. */
export function nhanCap(s) {
  const toi = capTrai(s),
    tu = Math.max(1, nguyen(s.capNhan));
  if (toi <= tu) return null;
  const bag = {},
    mon = {},
    mo = [],
    mau = [];
  for (let n = tu + 1; n <= toi; n++) {
    const { mon: m, mua: _, mau: c, ...b } = quaCap(n);
    for (const [k, v] of Object.entries(b)) bag[k] = (bag[k] ?? 0) + v;
    for (const [k, v] of Object.entries(m ?? {})) mon[k] = (mon[k] ?? 0) + v;
    if (c) mau.push(c);
    mo.push(...moCap(n));
  }
  for (const [k, v] of Object.entries(bag)) s.bag[k] += v;
  for (const [k, v] of Object.entries(mon)) s.co[k] = stock(s, k) + v;
  s.capNhan = toi;
  return { tu, toi, bag, mon, mo, mau };
}
/** Số món trang trí k đã được tặng tới cấp n, để máy chủ đối chiếu. */
export const daTang = (k, n) => {
  let t = 0;
  for (let i = 2; i <= n; i++) t += quaCap(i).mon?.[k] ?? 0;
  return t;
};
datDuCap(muaDuoc);
