// Hội mùa, sạp làng, quét tuyết, sổ đếm trong ngày
import { giongGan, tangPhan } from '../laigiong.js';
import { GIO_MOI, boHoi, tangHoi } from '../giohoi.js';
import { SEASON_DAYS, CROPS, coMon } from './danhmuc.js';
import { phanNay } from './nhip.js';
import { NANG, bac, datGan } from './suasang.js';
import { daMo } from './modan.js';
import { vuCua } from './lich.js';
import { taken, datOk, stock } from './datmon.js';
import { dem } from './phep.js';
import { has, take } from './ruong.js';
import { ghiXong } from './don.js';

/* ---- hội mùa: mỗi mùa một hội, năm giỏ, mỗi ngày một giỏ. Quà không bao giờ là Sickle; giỏ cuối cho món chỉ có ở
   mùa đó. ---- */
/**
 * Việc tay: giỏ hội và chặng cưới có khi không xin hàng mà nhờ làm một việc. Đếm bằng sổ đếm chung (dem), tính từ lúc việc đó tới lượt.
 * lun: ném thần lùn, mua: gọi mưa, gat: gặt luống, tuyet: quét đống tuyết, bay: bày món, chup: chụp ảnh, khuay: khuấy vạc.
 */
export const VIEC_TAY = ['lun', 'mua', 'gat', 'tuyet', 'bay', 'chup', 'khuay'];
export const soTay = (s, k) =>
  k === 'gat' ? Object.keys(CROPS).reduce((n, c) => n + (s.dem?.[c] ?? 0), 0) : (s.dem?.[k] ?? 0);
export const HOI = [
  {
    vi: 'Hội Hoa',
    mon: 'conghoa',
    gio: [
      [{ dau: 3 }, 'Ong tỉnh giấc rồi. Bọn tớ cần 3 rổ đậu để dụ chúng về dự hội.'],
      [{}, 'Thần lùn bứt hoa của hội về cài đầu. Ném giúp tớ 3 con, nhẹ tay thôi nhé.', ['lun', 3]],
      [{ lua: 4, banh: 1 }, 'Vòng đội đầu bện bằng lúa mì mới bền. Cho tớ 4 bó, thêm 1 ổ bánh để vừa bện vừa ăn.'],
      [{ banh: 2, sua: 2 }, 'Tối nay thử đèn. 2 ổ bánh với 2 bình sữa cho người leo thang nhé.'],
      [{ dau: 5, banhbi: 1 }, 'Mai mở hội! 5 rổ đậu với 1 bánh bí nữa là xong.'],
    ],
  },
  {
    vi: 'Hội Nắng',
    mon: 'duhe',
    gio: [
      [{ lua: 5 }, 'Nón rơm bán chạy lắm. Cậu cho tớ 5 bó lúa mì nhé.'],
      [{ sua: 3 }, 'Kem tan trước khi kịp bán. Cần thêm 3 bình sữa lạnh.'],
      [{ banh: 3 }, 'Đội Quidditch làng bên ghé chơi, ai cũng đòi bánh. 3 ổ là vừa.'],
      [{}, 'Sân hội nứt nẻ hết rồi. Cậu vẽ bùa gọi một trận mưa, tớ đứng dưới hứng.', ['mua', 1]],
      [{ banhbi: 2, sua: 2 }, 'Mai mở hội! 2 bánh bí với 2 bình sữa cho bàn giám khảo.'],
    ],
  },
  {
    vi: 'Hội Bí',
    mon: 'thapbi',
    gio: [
      [{ bi: 2 }, 'Thi khắc bí sắp bắt đầu mà chưa có bí. Cho tớ 2 quả tròn nhất.'],
      [{}, 'Mê cung rơm còn thiếu tường. Cậu gặt 5 luống gì cũng được, tớ chỉ xin phần rơm.', ['gat', 5]],
      [{ banhbi: 1, dau: 2 }, 'Ma trong nhà đòi nếm thử. 1 bánh bí với 2 rổ đậu, nó hứa không hú.'],
      [{ bi: 3, banh: 1 }, 'Thêm 3 quả bí để xếp tháp, với 1 ổ bánh cho người xếp.'],
      [{ banhbi: 3 }, 'Mai mở hội! 3 bánh bí đặt trên đỉnh bàn, đừng cho Ron biết.'],
    ],
  },
  {
    vi: 'Hội Tuyết',
    mon: 'caythong',
    gio: [
      [{ banh: 2 }, 'Người đi đốn thông đói meo. Cậu gửi 2 ổ bánh nóng nhé.'],
      [{ sua: 3 }, 'Ca cao cho cả làng cần 3 bình sữa. Tớ sẽ khuấy ngược chiều kim đồng hồ.'],
      [{}, 'Xe tuần lộc không có đường vào. Quét giúp tớ 6 đống tuyết trong sân nhé.', ['tuyet', 6]],
      [{ banhbi: 1, banh: 2 }, 'Tối nay treo quả châu. 1 bánh bí với 2 ổ bánh cho người giữ thang.'],
      [{ banhbi: 2, sua: 2 }, 'Mai mở hội! 2 bánh bí với 2 bình sữa, để phần ông già áo đỏ.'],
    ],
  },
];
export const QUA_GIO = [
  { lai: 1, alt: { co: { hoa: 2 } } },
  { bag: { lua: 3 }, co: { hoa: 2 } },
  { co: { bon: 2 } },
  { bag: { dau: 3 }, lai: 1, alt: { co: { hoa: 2 } } },
  { co: { ghe: 1 } },
];
/**
 * Giỏ của hội đang mở: bộ một là HOI, bộ hai và ba ở giohoi.js. Kỳ hội ghi bộ của nó vào s.hoi.bo; trại cũ đang dở hội
 * thì không có ô này, giữ bộ một tới hết tuần.
 */
export const gioNay = (s) => {
  const v = vuCua(s),
    b = s.hoi?.bo ?? 0;
  return b ? { vi: HOI[v].vi, ...GIO_MOI[v][b - 1], bo: b } : { ...HOI[v], bo: 0 };
};
/** Hội đang mở, null khi chưa xong chương một. con: số giỏ còn giao được trong hôm nay. */
export function hoiNay(s) {
  if (!daMo(s, 'hoi', s.hoi)) return null;
  const tuan = s.that ? Math.floor((s.that.ngay - 2) / 7) : -1 - Math.floor((s.day - 1) / SEASON_DAYS),
    nay = s.that ? s.that.ngay : s.day;
  if (s.hoi?.tuan !== tuan) s.hoi = { tuan, buoc: 0, ngay: nay, hom: 0, xong: s.hoi?.xong ?? 0, bo: boHoi(tuan) };
  if (s.hoi.ngay !== nay) {
    s.hoi.ngay = nay;
    s.hoi.hom = 0;
  }
  const h = gioNay(s),
    het = s.hoi.buoc >= h.gio.length,
    [need, say, tay] = h.gio[Math.min(s.hoi.buoc, h.gio.length - 1)],
    viec = het ? null : (tay ?? null);
  if (viec && s.hoi.vb !== s.hoi.buoc) {
    s.hoi.vb = s.hoi.buoc;
    s.hoi.dau = soTay(s, viec[0]);
  } // việc tay đếm từ lúc giỏ này tới lượt
  const g = QUA_GIO[Math.min(s.hoi.buoc, 4)],
    id = g.lai ? giongGan(s) : null,
    qua = {
      ...(g.bag ?? {}),
      ...(g.lai && !id ? g.alt : {}),
      ...(g.co ? { co: g.co } : {}),
      ...(id ? { giong: id } : {}),
    };
  return {
    ...h,
    buoc: s.hoi.buoc,
    tong: h.gio.length,
    het,
    need,
    say,
    viec,
    lam: viec ? Math.min(viec[1], soTay(s, viec[0]) - s.hoi.dau) : 0,
    qua,
    con: het ? 0 : (s.that ? 1 : 2) - s.hoi.hom,
  };
}
export const duGio = (s) => {
  const h = hoiNay(s);
  return !!h && h.con > 0 && has(s, h.need) && (!h.viec || h.lam >= h.viec[1]);
};
/** Giao một giỏ. mon: khóa món của mùa nếu đó là giỏ cuối. */
export function giaoGio(s) {
  if (!duGio(s)) return null;
  const h = hoiNay(s),
    { co, giong, ...bag } = h.qua;
  take(s, h.need);
  for (const [k, n] of Object.entries(bag)) s.bag[k] += n;
  for (const [k, n] of Object.entries(co ?? {})) s.co[k] = stock(s, k) + n;
  if (giong) tangPhan(s, giong);
  ghiXong(s, 'hoi');
  s.hoi.buoc += 1;
  s.hoi.hom += 1;
  const mon = s.hoi.buoc >= h.tong ? h.mon : null;
  if (mon) {
    s.hoi.xong += 1;
    s.co[mon] = (s.co[mon] ?? 0) + 1;
    if (h.bo) s.quaHoi = { ...s.quaHoi, [mon]: tangHoi(s, mon) + 1 };
  }
  return { qua: h.qua, mon, vi: h.vi, ket: h.ket };
}

/**
 * Sạp làng: suốt mùa hội, nông sản dư góp bao nhiêu cũng được, mỗi món một điểm. Đủ mốc thì cả làng gửi quà, không có Sickle.
 * Qua mùa thì đếm lại từ đầu. mon: món của mùa đó [khóa, số cái].
 */
export const SAP = [
  [15, { mon: 1 }],
  [40, { mon: 2 }],
  [80, { mon: 2 }],
  [130, { mon: 3 }],
  [200, { mon: 5 }],
];
const MON_SAP = ['hoa', 'bon', 'bi', 'den'];
export const sapNay = (s) => {
  if (!hoiNay(s)) return null;
  const n = s.hoi.sap ?? 0,
    m = s.hoi.moc ?? 0;
  return { n, moc: m, ke: SAP[m] ?? null, mon: MON_SAP[vuCua(s)] };
};
const nhanSap = (s) => Object.keys(CROPS).filter((k) => coMon(s, k));
/** Góp n món k vào sạp. Trả về số đã góp và quà vừa chạm mốc. */
export function gopSap(s, k, n) {
  const h = sapNay(s);
  if (!h || !nhanSap(s).includes(k)) return null;
  n = Math.min(n, s.bag[k]);
  if (!(n > 0)) return null;
  s.bag[k] -= n;
  s.hoi.sap = h.n + n;
  dem(s, 'sap', n);
  const qua = [];
  while (SAP[s.hoi.moc ?? 0] && s.hoi.sap >= SAP[s.hoi.moc ?? 0][0]) {
    const q = SAP[s.hoi.moc ?? 0][1];
    s.hoi.moc = (s.hoi.moc ?? 0) + 1;
    s.co[h.mon] = stock(s, h.mon) + q.mon;
    qua.push({ mon: [h.mon, q.mon] });
  }
  return { n, qua };
}

/* ---- mùa đông: quét tuyết, nặn người tuyết ----
   Mỗi sáng mùa Đông có sáu đống tuyết trong sân. Quét hết thì đủ nặn một phần người tuyết: thân, mình, rồi đầu. Hết mùa thì tan. */
export const DONG_TUYET = 6,
  NAN = 3;
export function tuyetNay(s) {
  if (!daMo(s, 'hoi', s.tuyet) || vuCua(s) !== 3) {
    if (s.tuyet) delete s.tuyet;
    return null;
  }
  const nay = s.that?.ngay ?? s.day,
    T = (s.tuyet ??= { ngay: 0, cho: [], quet: 0, cao: 0, khan: 0 });
  if (T.ngay === nay) return T;
  T.ngay = nay;
  T.quet = 0;
  T.cho = [];
  const m = taken(s),
    L = [];
  for (let j = -5; j < 13; j++)
    for (let i = -12; i < 10; i++)
      if (datOk(s, i, j) && !m.has(`${i},${j}`))
        L.push([
          ((Math.imul((i + 40) * 73 + (j + 40) * 1741 + nay * 7919, 0x9e3779b1) >>> 0) % 9973) +
            (i < -9 || i > 7 || j > 9 ? 1e4 : 0),
          i,
          j,
        ]); // ưu tiên giữa sân: sát mép dưới thì khay hạt che mất, sát hai bên thì điện thoại không thấy
  for (const [, i, j] of L.sort((a, b) => a[0] - b[0])) {
    if (T.cho.length >= DONG_TUYET) break;
    if (T.cho.every(([a, b]) => Math.hypot(a - i, b - j) > 4)) T.cho.push([i, j]);
  }
  return T;
}
export const conTuyet = (s) => {
  const T = tuyetNay(s);
  return T ? T.cho.filter((_, q) => !(T.quet & (1 << q))).length : 0;
};
/** Quét đống thứ q. Trả về null, hoặc { con, nan: phần người tuyết vừa nặn xong (1 tới 3), phan }. */
export function quetTuyet(s, q) {
  const T = tuyetNay(s);
  if (!T || !T.cho[q] || T.quet & (1 << q)) return null;
  T.quet |= 1 << q;
  dem(s, 'tuyet');
  const con = conTuyet(s),
    ra = { con, nan: 0, phan: 0 };
  if (con) return ra;
  ra.phan = 1;
  if (T.cao < NAN) {
    T.cao += 1;
    ra.nan = T.cao;
    if (T.cao === NAN) {
      s.co.den = stock(s, 'den') + 1;
      ra.mon = 'den';
    }
  }
  s.bag.phan += ra.phan;
  return ra;
}
/** Đổi khăn cho người tuyết đã nặn xong, lần lượt bốn màu của bốn Nhà. */
export function doiKhan(s) {
  if (s.tuyet?.cao !== NAN) return false;
  s.tuyet.khan = ((s.tuyet.khan ?? 0) + 1) % 4;
  return true;
}

/** Mỗi việc đã sửa đều có món của nó trong trại: đặt ở ô trống gần chỗ quen, hết chỗ thì nằm trong khay Xây. */
export function bayNang(s) {
  for (const [k, n] of Object.entries(NANG)) {
    if (!bac(s, k) || stock(s, n.mon) || s.do.some((o) => o.k === n.mon)) continue;
    if (!datGan(s, n.mon, n.canh)) s.co[n.mon] = 1;
  }
}
/** Sổ đếm trong ngày: số đơn đã giao, số thần lùn đã được trả công. */
export function soNgay(s) {
  const n = s.that ? s.that.ngay : s.day;
  if (s.hom?.ngay !== n) s.hom = { ngay: n, don: 0, lun: 0 };
  return s.hom;
}
export const UOM_PHAN = 4,
  UOM_NGAY = 3;
export const conUom = (s) => Math.max(0, UOM_NGAY - (soNgay(s).uom ?? 0));
/** Bác Molly ươm hoa khi dư phân: 4 phân đổi 1 bồn hoa vào khay Xây, tối đa 3 lần mỗi ngày. */
export function uomHoa(s) {
  if (s.bag.phan < UOM_PHAN || !conUom(s)) return false;
  s.bag.phan -= UOM_PHAN;
  soNgay(s).uom = (s.hom.uom ?? 0) + 1;
  s.co.bon = stock(s, 'bon') + 1;
  return true;
}
/** Tiền thật trả cho một đơn lúc này. Đơn của cốt truyện trả đúng giá đã ghi. */
export const tien = (s, o) => (o.id ? o.xu : Math.round((o.xu * (1 + 0.05 * bac(s, 'cu')) * phanNay(s)) / 5) * 5);

/**
 * Món xây được. w x d: số ô chiếm. gia: giá mua, bán lại đủ giá. xoay: xoay được.
 * nha: công trình có sẵn, dời được chứ không bán. giup: giúp các luống ở gần (trong tầm GAN).
 */
export const GAN = 3.35;
