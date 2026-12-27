// "Hôm nay": ba việc đáng làm nhất trong ngày và một mục tiêu của mùa. Hàm thuần; sotrai.js dựng bảng, main.js nối nút.
import * as R from './rules.js';
import { GIONG, giongGan, tangPhan } from './laigiong.js';
import { TRO, conMoi, conQua, loiMoi } from './luattro.js';
import { ANH, anhDuoc, anhNho } from './albumanh.js';
import { PHU_SA, conBoi, daBoi } from './viecdat.js';

const nay = (s) => s.that?.ngay ?? s.day, PHAN_NAN = ['thân', 'mình', 'đầu'];
/** co: hôm nay có việc đó không. xong: đã làm chưa. ten, nho: hai dòng chữ. hinh: hình bên trái. */
export const VIEC = {
  don: { hinh: () => 'xu', co: () => true, xong: (s) => R.soNgay(s).don >= R.DON_DOI, ten: () => 'Giao ba đơn được trả gấp đôi', nho: (s) => `Đã giao ${Math.min(R.DON_DOI, R.soNgay(s).don)} trên ${R.DON_DOI} đơn` },
  lon: { hinh: (s) => s.sang?.lon?.who ?? 'molly', co: (s) => !!s.sang?.lon, xong: (s) => !s.sang?.lon, ten: () => 'Đơn lớn có quà kèm', nho: (s) => (s.sang?.lon ? (nay(s) >= s.sang.lon.den ? 'Hẹn hết hôm nay' : 'Hẹn hết ngày mai') : 'Đã giao') },
  qua: { hinh: (s) => s.sang?.qua?.who ?? 'hagrid', co: (s) => !!s.sang?.qua, xong: (s) => !s.sang?.qua, ten: () => 'Đổi nông sản dư lấy đồ', nho: (s) => (s.sang?.qua ? 'Kho nhẹ bớt mà sân đẹp thêm' : 'Đã đổi') },
  hoi: { hinh: () => 'luna', co: (s) => { const h = R.hoiNay(s); return !!h && !h.het && h.con > 0; }, xong: (s) => { const h = R.hoiNay(s); return !h || h.het || s.hoi.hom > 0; }, ten: (s) => `Mang một giỏ tới ${R.hoiNay(s)?.vi ?? 'hội'}`, nho: (s) => { const h = R.hoiNay(s); return h ? `Đã giao ${h.buoc} trên ${h.tong} giỏ` : ''; } },
  tuyet: { hinh: () => 'phan', co: (s) => R.conTuyet(s) > 0, xong: (s) => R.conTuyet(s) === 0, ten: () => 'Quét tuyết trong sân', nho: (s) => { const n = R.conTuyet(s), c = s.tuyet?.cao ?? 0; return !n ? 'Sân sạch rồi' : c < R.NAN ? `Còn ${n} đống, quét hết thì nặn được phần ${PHAN_NAN[c]} người tuyết` : `Còn ${n} đống`; } },
  tro: { hinh: (s) => `mat-${TRO[loiMoi(s)]?.ai}`, co: (s) => !!loiMoi(s) && conMoi(s) && conQua(s) > 0, xong: (s) => !conMoi(s), ten: (s) => `Thắng một ván ${TRO[loiMoi(s)]?.ten ?? ''}`, nho: (s) => (conMoi(s) ? 'Hôm nay trò này cho quà gấp đôi' : 'Đã nhận quà gấp đôi') },
  tho: { hinh: () => 'banh', co: (s) => !!s.tho && s.tho.an !== nay(s), xong: (s) => !s.tho || s.tho.an === nay(s), ten: () => 'Đãi thợ xây bữa trưa', nho: () => 'Hai ổ bánh mì, thợ xong sớm hơn bốn giờ' },
  anh: { hinh: () => 'arthur', co: (s) => anhDuoc(s) && !anhNho(s).xong, xong: (s) => !!anhNho(s).xong, ten: () => 'Chụp ảnh cho bác Arthur', nho: (s) => `Bác nhờ chụp ${ANH[anhNho(s).id][1]}` },
  phusa: { hinh: () => 'arthur', co: conBoi, xong: (s) => R.coKhu(s, 'sau') && !conBoi(s), ten: () => 'Bới bãi phù sa bên kia suối', nho: (s) => `Suối để lại món gì đó, đã tìm được ${daBoi(s).length} trên ${PHU_SA.length}` },
  mua: { hinh: () => '', co: (s) => R.canRain(s), xong: (s) => !R.canRain(s), ten: () => 'Gọi một cơn mưa', nho: () => 'Luống nào cũng đủ nước, vẽ đẹp thì cây lớn thêm' },
};
const PHU = ['tro', 'phusa', 'qua', 'anh', 'lon', 'tho', 'mua'], sangDem = (s, d) => (s.dem?.don ?? 0) - (s.hom?.ngay === d ? s.hom.don : 0) - s.story;
export const QUAY_TRANG = [['hoa', 2], ['dagach', 4], ['raotrang', 3], ['bon', 2], ['den', 1], ['bi', 1], ['ghe', 1]];
function xongCu(s, h) {
  const d = h.ngay, n = nay(s), sd = sangDem(s, d) - (h.sd ?? 0), sl = h.L.includes('lon') + h.L.includes('qua');
  return h.L.every((k) => (k === 'don' ? s.hom?.ngay === d && s.hom.don >= R.DON_DOI : k === 'hoi' ? (s.hoi?.ngay === d && s.hoi.hom > 0) || (s.hoi?.tuan === (s.that ? Math.floor((d - 2) / 7) : -1 - Math.floor((d - 1) / R.SEASON_DAYS)) && s.hoi.buoc >= 5) : k === 'tuyet' ? s.tuyet?.ngay === d && s.tuyet.cho.every((_, q) => s.tuyet.quet & (1 << q)) : k === 'tro' ? s.tro?.ngay === d && !!s.tro.moi : k === 'phusa' ? s.phusa?.ngay === d : k === 'tho' ? !s.tho || s.tho.an === d : k === 'anh' ? s.anhNho?.ngay === d && !!s.anhNho.xong : k === 'mua' ? (s.phep?.ngay ?? 0) >= (s.that ? s.day - (n - d) : d) : s.sang?.ngay === d ? !s.sang[k] : sl > 1 ? sd >= 2 : sd >= 1));
}
/** Chọn một lần vào đầu ngày rồi giữ nguyên, để danh sách không nhảy khi đang làm. Qua ngày mà chưa chọn quà thì tự nhận phân bò. */
export function homNay(s) {
  if (s.story < R.CHUONG1) return null; const n = nay(s); if (s.homnay?.ngay === n) return s.homnay;
  if (s.homnay && s.homnay.ngay < n && !s.homnay.nhan && (s.homnay.du || xongCu(s, s.homnay))) { s.homnay.nhan = 1; s.bag.phan += QUA_NGAY_XONG.phan; R.dem(s, 'homnay'); }
  R.sangNay(s); R.tuyetNay(s);
  const co = (k) => VIEC[k].co(s), L = ['don'], them = (k) => { if (L.length < 3 && !L.includes(k) && co(k)) L.push(k); };
  if (s.sang?.lon && n >= s.sang.lon.den) them('lon'); them('tuyet'); them('hoi'); for (let i = 0; i < PHU.length; i++) them(PHU[(n + i) % PHU.length]); return (s.homnay = { ngay: n, L, nhan: 0, sd: sangDem(s, n) });
}
export const soXong = (s) => { const h = homNay(s); if (!h) return 0; const n = h.L.filter((k) => !VIEC[k] || VIEC[k].xong(s)).length; if (n >= h.L.length) h.du = 1; return n; };
export const QUA_NGAY_XONG = { phan: 2 };
/** Các món quà được chọn khi xong đủ ba việc của hôm nay (2 hoặc 3 thẻ tuỳ đã mở lai giống và còn giống cần phấn chưa). */
export function quaNgay(s) {
  const h = homNay(s); if (!h) return []; const id = giongGan(s), [mon, n] = QUAY_TRANG[((h.ngay % QUAY_TRANG.length) + QUAY_TRANG.length) % QUAY_TRANG.length], L = [];
  if (id) { const [c, b, ten, , can] = GIONG[id], co = s.lai?.phan?.[id] ?? 0; L.push({ k: 'giong', giong: id, hinh: c, mau: GIONG[id][3], ten: 'Phấn giống lạ', nho: `Thêm 1 phấn cho ${co ? ten.toLowerCase() : `${R.CROPS[c].vi.toLowerCase()} × ${R.CROPS[b].vi.toLowerCase()}`} (${co + 1}/${can})` }); }
  L.push({ k: 'mon', mon, n, hinh: `x-${mon}`, ten: `${n} ${R.tenNho(mon)}`, nho: 'Đồ trang trí của ngày, cất vào khay Xây' }, { k: 'phan', phan: QUA_NGAY_XONG.phan, hinh: 'phan', ten: `${QUA_NGAY_XONG.phan} phân bò`, nho: 'Bón cho luống nghèo màu mỡ lại' });
  return L;
}
export const coQuaNgay = (s) => { const h = homNay(s); return !!h && !h.nhan && soXong(s) >= h.L.length; };
/** Chọn quà thứ i một lần duy nhất trong ngày. Trả về món quà vừa nhận, hoặc null. */
export function chonQuaNgay(s, i) {
  if (!coQuaNgay(s)) return null; const q = quaNgay(s)[i]; if (!q) return null;
  s.homnay.nhan = 1; if (q.giong) tangPhan(s, q.giong); else if (q.mon) s.co[q.mon] = R.stock(s, q.mon) + q.n; else s.bag.phan += q.phan; R.dem(s, 'homnay'); return q;
}
/** Giữ cho bài kiểm cũ: tự chọn thẻ phân bò một lần trong ngày. */
export function nhanHomNay(s) { return !!chonQuaNgay(s, quaNgay(s).findIndex((q) => q.phan)); }
/** Mục tiêu của mùa: năm giỏ của hội, xong rồi thì sạp làng. k: đã đi được mấy phần. */
export function mucTieu(s) {
  const h = R.hoiNay(s); if (!h) return null; const con = R.conMua(s), het = `còn ${con} ngày`;
  if (!h.het) return { hinh: `x-${h.mon}`, ten: `Đủ ${h.tong} giỏ cho ${h.vi}`, nho: `Được ${R.tenNho(h.mon)}, chỉ mùa này mới có, ${het}`, k: h.buoc / h.tong, so: `${h.buoc}/${h.tong}` };
  const p = R.sapNay(s); if (p.ke) return { hinh: 'lua', ten: 'Góp nông sản dư cho sạp làng', nho: `Thêm ${p.ke[0] - p.n} món nữa thì có quà, ${het}`, k: p.n / p.ke[0], so: `${p.n}/${p.ke[0]}` };
  return { hinh: `x-${h.mon}`, ten: `${h.vi} xong cả rồi`, nho: `Nghỉ tay ngắm hội, ${het} nữa thì sang mùa`, k: 1, so: 'Xong' };
}
