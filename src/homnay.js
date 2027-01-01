// "Hôm nay": ba việc đáng làm nhất trong ngày và một mục tiêu của mùa. Hàm thuần; sotrai.js dựng bảng, main.js nối nút.
import * as R from './rules.js';
import { GIONG, giongGan, tangPhan } from './laigiong.js';
import { TRO, conMoi, conQua, loiMoi } from './luattro.js';
import { ANH, anhDuoc, anhNho } from './albumanh.js';
import { PHU_SA, conBoi, daBoi } from './viecdat.js';

/**
 * Danh sách ba việc giữ bao lâu: nhịp thật một ngày, nhịp nhanh (một ngày chỉ hơn một phút) trọn một mùa. Trả về ngày
 * đầu của quãng đang chạy.
 */
export const kyHom = (s) => (s.that ? s.that.ngay : s.day - ((s.day - 1) % R.SEASON_DAYS));
/** Chữ gọi quãng đó trên màn hình. */
export const chuKyHom = (s) => (s.that ? 'hôm nay' : 'mùa này');
const nay = (s) => s.that?.ngay ?? s.day,
  PHAN_NAN = ['thân', 'mình', 'đầu'];
/** Số đơn đã giao: nhịp thật đếm trong ngày, nhịp nhanh đếm từ lúc danh sách mở. */
const soDon = (s) => (s.that ? R.soNgay(s).don : Math.max(0, (s.dem?.don ?? 0) - (s.homnay?.d0 ?? s.dem?.don ?? 0)));
/**
 * Việc k đã xong chưa. Nhịp nhanh thì xong một lần là xong cả mùa; đơn lớn và đổi đồ bay mất lúc quá hẹn không tính là
 * xong.
 */
export function xongViec(s, k) {
  const v = VIEC[k];
  if (!v) return true;
  if (s.that) return v.xong(s);
  if (s.homnay?.ok?.includes(k)) return true;
  if (k === 'lon' || k === 'qua' || !v.xong(s)) return false;
  R.ghiXong(s, k);
  return true;
}
/** co: hôm nay có việc đó không. xong: đã làm chưa. ten, nho: hai dòng chữ. hinh: hình bên trái. */
export const VIEC = {
  don: {
    hinh: () => 'xu',
    co: () => true,
    xong: (s) => soDon(s) >= R.DON_DOI,
    ten: (s) => (s.that ? 'Giao ba đơn được trả gấp đôi' : 'Giao ba đơn cho cú'),
    nho: (s) => `Đã giao ${Math.min(R.DON_DOI, soDon(s))} trên ${R.DON_DOI} đơn`,
  },
  lon: {
    hinh: (s) => s.sang?.lon?.who ?? 'molly',
    co: (s) => !!s.sang?.lon,
    xong: (s) => !s.sang?.lon,
    ten: () => 'Đơn lớn có quà kèm',
    nho: (s) =>
      s.sang?.lon
        ? nay(s) >= s.sang.lon.den
          ? 'Hẹn hết hôm nay'
          : 'Hẹn hết ngày mai'
        : xongViec(s, 'lon')
          ? 'Đã giao'
          : 'Sáng mai cú mang đơn mới tới',
  },
  qua: {
    hinh: (s) => s.sang?.qua?.who ?? 'hagrid',
    co: (s) => !!s.sang?.qua,
    xong: (s) => !s.sang?.qua,
    ten: () => 'Đổi nông sản dư lấy đồ',
    nho: (s) =>
      s.sang?.qua ? 'Kho nhẹ bớt mà sân đẹp thêm' : xongViec(s, 'qua') ? 'Đã đổi' : 'Sáng mai có người nhờ đổi nữa',
  },
  hoi: {
    hinh: () => 'luna',
    co: (s) => {
      const h = R.hoiNay(s);
      return !!h && !h.het && h.con > 0;
    },
    xong: (s) => {
      const h = R.hoiNay(s);
      return !h || h.het || s.hoi.hom > 0;
    },
    ten: (s) => `Mang một giỏ tới ${R.hoiNay(s)?.vi ?? 'hội'}`,
    nho: (s) => {
      const h = R.hoiNay(s);
      return h ? `Đã giao ${h.buoc} trên ${h.tong} giỏ` : '';
    },
  },
  tuyet: {
    hinh: () => 'phan',
    co: (s) => R.conTuyet(s) > 0,
    xong: (s) => R.conTuyet(s) === 0,
    ten: () => 'Quét tuyết trong sân',
    nho: (s) => {
      const n = R.conTuyet(s),
        c = s.tuyet?.cao ?? 0;
      return !n
        ? 'Sân sạch rồi'
        : c < R.NAN
          ? `Còn ${n} đống, quét hết thì nặn được phần ${PHAN_NAN[c]} người tuyết`
          : `Còn ${n} đống`;
    },
  },
  tro: {
    hinh: (s) => `mat-${TRO[loiMoi(s)]?.ai}`,
    co: (s) => !!loiMoi(s) && conMoi(s) && conQua(s) > 0,
    xong: (s) => !conMoi(s),
    ten: (s) => `Qua một màn ${TRO[loiMoi(s)]?.ten ?? ''}`,
    nho: (s) => (conMoi(s) ? 'Màn mới hoặc thêm sao, quà gấp đôi' : 'Đã nhận quà gấp đôi'),
  },
  tho: {
    hinh: () => 'banh',
    co: (s) => !!s.tho && s.tho.an !== nay(s),
    xong: (s) => !s.tho || s.tho.an === nay(s),
    ten: () => 'Đãi thợ xây bữa trưa',
    nho: () => 'Hai ổ bánh mì, thợ xong sớm hơn bốn giờ',
  },
  anh: {
    hinh: () => 'arthur',
    co: (s) => anhDuoc(s) && !anhNho(s).xong,
    xong: (s) => !!anhNho(s).xong,
    ten: () => 'Chụp ảnh cho bác Arthur',
    nho: (s) => `Bác nhờ chụp ${ANH[anhNho(s).id][1]}`,
  },
  phusa: {
    hinh: () => 'arthur',
    co: conBoi,
    xong: (s) => R.coKhu(s, 'sau') && !conBoi(s),
    ten: () => 'Bới bãi phù sa bên kia suối',
    nho: (s) => `Suối để lại món gì đó, đã tìm được ${daBoi(s).length} trên ${PHU_SA.length}`,
  },
  mua: {
    hinh: () => '',
    co: (s) => R.canRain(s),
    xong: (s) => !R.canRain(s),
    ten: () => 'Gọi một cơn mưa',
    nho: () => 'Luống nào cũng đủ nước, vẽ đẹp thì cây lớn thêm',
  },
};
const PHU = ['tro', 'phusa', 'qua', 'anh', 'lon', 'tho', 'mua'],
  sangDem = (s, d) => (s.dem?.don ?? 0) - (s.hom?.ngay === d ? s.hom.don : 0) - s.story;
export const QUAY_TRANG = [
  ['hoa', 2],
  ['dagach', 4],
  ['raotrang', 3],
  ['bon', 2],
  ['den', 1],
  ['bi', 1],
  ['ghe', 1],
];
function xongCu(s, h) {
  const d = h.ngay,
    n = nay(s),
    sd = sangDem(s, d) - (h.sd ?? 0),
    sl = h.L.includes('lon') + h.L.includes('qua');
  return h.L.every((k) =>
    k === 'don'
      ? s.hom?.ngay === d && s.hom.don >= R.DON_DOI
      : k === 'hoi'
        ? (s.hoi?.ngay === d && s.hoi.hom > 0) ||
          (s.hoi?.tuan === (s.that ? Math.floor((d - 2) / 7) : -1 - Math.floor((d - 1) / R.SEASON_DAYS)) &&
            s.hoi.buoc >= 5)
        : k === 'tuyet'
          ? s.tuyet?.ngay === d && s.tuyet.cho.every((_, q) => s.tuyet.quet & (1 << q))
          : k === 'tro'
            ? s.tro?.ngay === d && !!s.tro.moi
            : k === 'phusa'
              ? s.phusa?.ngay === d
              : k === 'tho'
                ? !s.tho || s.tho.an === d
                : k === 'anh'
                  ? s.anhNho?.ngay === d && !!s.anhNho.xong
                  : k === 'mua'
                    ? (s.phep?.ngay ?? 0) >= (s.that ? s.day - (n - d) : d)
                    : s.sang?.ngay === d
                      ? !s.sang[k]
                      : sl > 1
                        ? sd >= 2
                        : sd >= 1,
  );
}
/**
 * Chọn một lần vào đầu quãng rồi giữ nguyên, để danh sách không nhảy khi đang làm. Hết quãng mà chưa chọn quà thì tự
 * nhận món bày sân.
 */
export function homNay(s) {
  if (!R.daMo(s, 'homnay', s.homnay)) return null;
  const n = nay(s),
    ky = kyHom(s);
  if (s.homnay && s.homnay.ngay >= ky && s.homnay.ngay <= n) {
    if (!s.that) s.homnay.d0 ??= s.dem?.don ?? 0;
    /* trại lưu từ bản cũ chưa có mốc đếm đơn */
    return s.homnay;
  }
  if (!s.homnay && !s.that && R.conMua(s) < 2) return null; // mở lần đầu mà mùa sắp hết thì đợi mùa mới, cho đủ giờ làm
  if (
    s.homnay &&
    s.homnay.ngay < ky &&
    !s.homnay.nhan &&
    (s.homnay.du || (s.that ? xongCu(s, s.homnay) : s.homnay.L.every((k) => xongViec(s, k))))
  ) {
    const [mon, sl] = monNgay(s.homnay);
    s.homnay.nhan = 1;
    s.co[mon] = R.stock(s, mon) + sl;
    R.dem(s, 'homnay');
  }
  R.sangNay(s);
  R.tuyetNay(s);
  const co = (k) => VIEC[k].co(s),
    L = ['don'],
    them = (k) => {
      if (L.length < 3 && !L.includes(k) && co(k)) L.push(k);
    };
  if (s.sang?.lon && n >= s.sang.lon.den) them('lon');
  them('tuyet');
  them('hoi');
  for (let i = 0; i < PHU.length; i++) them(PHU[(n + i) % PHU.length]);
  return (s.homnay = {
    ngay: s.that ? n : ky,
    L,
    nhan: 0,
    ...(s.that ? { sd: sangDem(s, n) } : { d0: s.dem?.don ?? 0, ok: [] }),
  });
}
export const soXong = (s) => {
  const h = homNay(s);
  if (!h) return 0;
  const n = h.L.filter((k) => xongViec(s, k)).length;
  if (n >= h.L.length) h.du = 1;
  return n;
};
const QUA_NGAY_XONG = { phan: 2 };
/** Món bày sân của quãng này; them: lấy món khác trong vòng. */
const monNgay = (h, them = 0) =>
  QUAY_TRANG[(((h.ngay + them) % QUAY_TRANG.length) + QUAY_TRANG.length) % QUAY_TRANG.length];
/**
 * Các món quà được chọn khi xong đủ ba việc của hôm nay (2 hoặc 3 thẻ tuỳ đã mở lai giống và còn giống cần phấn chưa).
 */
export function quaNgay(s) {
  const h = homNay(s);
  if (!h) return [];
  const id = giongGan(s),
    theMon = ([mon, n], nho) => ({ k: 'mon', mon, n, hinh: `x-${mon}`, ten: `${n} ${R.tenNho(mon)}`, nho }),
    L = [];
  if (id) {
    const [c, b, ten, , can] = GIONG[id],
      co = s.lai?.phan?.[id] ?? 0;
    L.push({
      k: 'giong',
      giong: id,
      hinh: c,
      mau: GIONG[id][3],
      ten: 'Phấn giống lạ',
      nho: `Thêm 1 phấn cho ${co ? ten.toLowerCase() : `${R.CROPS[c].vi.toLowerCase()} × ${R.CROPS[b].vi.toLowerCase()}`} (${co + 1}/${can})`,
    });
  }
  L.push(
    theMon(monNgay(h), 'Đồ bày sân, cất vào khay Xây'),
    s.bag.phan >= R.DU_PHAN
      ? theMon(monNgay(h, 3), 'Kho còn nhiều phân, đổi lấy đồ bày sân')
      : {
          k: 'phan',
          phan: QUA_NGAY_XONG.phan,
          hinh: 'phan',
          ten: `${QUA_NGAY_XONG.phan} phân bò`,
          nho: 'Bón cho luống nghèo màu mỡ lại',
        },
  );
  return L;
}
export const coQuaNgay = (s) => {
  const h = homNay(s);
  return !!h && !h.nhan && soXong(s) >= h.L.length;
};
/** Chọn quà thứ i một lần duy nhất trong ngày. Trả về món quà vừa nhận, hoặc null. */
export function chonQuaNgay(s, i) {
  if (!coQuaNgay(s)) return null;
  const q = quaNgay(s)[i];
  if (!q) return null;
  s.homnay.nhan = 1;
  if (q.giong) tangPhan(s, q.giong);
  else if (q.mon) s.co[q.mon] = R.stock(s, q.mon) + q.n;
  else s.bag.phan += q.phan;
  R.dem(s, 'homnay');
  return q;
}
/** Giữ cho bài kiểm cũ: tự chọn thẻ cuối một lần trong ngày. */
export function nhanHomNay(s) {
  return !!chonQuaNgay(s, quaNgay(s).length - 1);
}
/** Mục tiêu của mùa: năm giỏ của hội, xong rồi thì sạp làng. k: đã đi được mấy phần. */
export function mucTieu(s) {
  const h = R.hoiNay(s);
  if (!h) return null;
  const con = R.conMua(s),
    het = `còn ${con} ngày`;
  if (!h.het)
    return {
      hinh: `x-${h.mon}`,
      ten: `Đủ ${h.tong} giỏ cho ${h.vi}`,
      nho: `Được ${R.tenNho(h.mon)}, chỉ mùa này mới có, ${het}`,
      k: h.buoc / h.tong,
      so: `${h.buoc}/${h.tong}`,
    };
  const p = R.sapNay(s);
  if (p.ke)
    return {
      hinh: 'lua',
      ten: 'Góp nông sản dư cho sạp làng',
      nho: `Thêm ${p.ke[0] - p.n} món nữa thì có quà, ${het}`,
      k: p.n / p.ke[0],
      so: `${p.n}/${p.ke[0]}`,
    };
  return {
    hinh: `x-${h.mon}`,
    ten: `${h.vi} xong cả rồi`,
    nho: `Nghỉ tay ngắm hội, ${het} nữa thì sang mùa`,
    k: 1,
    so: 'Xong',
  };
}
