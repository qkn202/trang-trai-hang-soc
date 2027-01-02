// Đồng hồ chín kim, mốc chương, thứ mở dần, nhận quà
import { GOODS } from './danhmuc.js';
import { stock, tenNho } from './datmon.js';

/** Đồng hồ chín kim nhà Weasley: ai đang ở đâu. */
export const NHA9 = [
  ['molly', 'Molly'],
  ['arthur', 'Arthur'],
  ['bill', 'Bill'],
  ['charlie', 'Charlie'],
  ['percy', 'Percy'],
  ['fred', 'Fred'],
  ['george', 'George'],
  ['ron', 'Ron'],
  ['ginny', 'Ginny'],
];
export const CHO = ['Ở nhà', 'Đang về', 'Đi làm', 'Đi học', 'Đi xa', 'Lạc đường', 'Đang quậy', 'Đói bụng', 'Nguy to'];
export const O_NHA = 0,
  DANG_VE = 1,
  DI_LAM = 2,
  DI_XA = 4,
  LAC = 5,
  QUAY = 6,
  DOI = 7;

/** Chương một gồm sáu việc đầu; xong là trại vào nhịp thật và mở Cúp Nhà. */
export const CHUONG1 = 6,
  CHUONG2 = 13;
/**
 * Chương hai mở dần: mỗi việc của cốt truyện chỉ thêm một hai thứ mới, để không dồn cả chục thứ vào vài phút đầu. Số là việc thứ mấy (s.story).
 * Mỗi việc chỉ mở một thứ, có thẻ giới thiệu riêng (GIOI trong main.js). Chương hai chỉ mở phần lõi của trại, phần vui thêm để sang chương ba (chủ game quyết 2026-12-31).
 * luong: bác Arthur nhắc cày thêm. so: Sổ trại và cấp. nang: sửa sang nhà. homnay: ba việc và lời nhờ sáng nay. vun: vun gốc. hoi: hội mùa, sạp làng, tuyết. tt: tủ huy chương. can: hội cân. anh: máy ảnh. floo: lò sưởi thăm bạn.
 * Trại đã có thứ đó từ trước thì vẫn giữ.
 */
export const MO_DAN = {
  luong: 7,
  tet: 7,
  so: 8,
  nang: 9,
  homnay: 10,
  vun: 11,
  hoi: 14,
  tt: 15,
  can: 16,
  anh: 17,
  floo: 18,
};
export const nangMo = (s) => s.story >= MO_DAN.nang || Object.values(s.nang ?? {}).some(Boolean);
export const daMo = (s, k, co = false) => s.story >= MO_DAN[k] || (s.story >= CHUONG1 && !!co);
/** Kho đã có chừng này bao phân thì quà phân được đổi thành món bày sân. Trả về { bag } hoặc { co }. */
export const DU_PHAN = 6;
export const quaPhan = (s, n, thay) => (s.bag.phan >= DU_PHAN ? { co: thay } : { bag: { phan: n } });
export function nhanQua(s, q) {
  for (const [k, n] of Object.entries(q.bag ?? {})) s.bag[k] += n;
  for (const [k, n] of Object.entries(q.co ?? {})) {
    s.co ??= {};
    s.co[k] = stock(s, k) + n;
  }
  return q;
}
export const tenQua = (q) =>
  [
    ...Object.entries(q.bag ?? {}).map(([k, n]) => `${n} ${GOODS[k]}`),
    ...Object.entries(q.co ?? {}).map(([k, n]) => `${n} ${tenNho(k)}`),
  ].join(' và ');
