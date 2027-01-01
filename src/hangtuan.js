// Hai hàng góp vào bảng Hôm nay: quà đang chờ chọn (quaba.js) và hội cân tuần của bác Hagrid (cantuan.js). Bảng của hai
// phần này chỉ tải khi chạm vào.
import { themHang } from './ngan.js';
import { choBa, theBa } from './quaba.js';
import { mocKe, tenCay, tuanNay } from './cantuan.js';
import { HUY } from './rules.js';

const VANG = HUY.at(-1)[1],
  so = (n) => n.toLocaleString('vi-VN');
/** Điều bác để ý trong tuần, nói cho người chơi. */
export const TEN_Y = {
  nuoc: 'tưới đều',
  gan: 'chỗ đặt luống',
  tay: 'đường gặt sạch',
  dat: 'đất màu mỡ',
  doi: 'đổi giống sau mỗi vụ',
  bua: 'mưa gọi thật đẹp',
};
themHang({
  ma: 'quaba',
  ngan: 'lam',
  thu: 14,
  ve: (s) => {
    const L = choBa(s);
    return L.length
      ? {
          hinh: theBa(s, L[0]).find((t) => t.k === 'mon').hinh,
          ten: L.length > 1 ? `${L.length} phần quà chờ bạn chọn` : 'Một phần quà chờ bạn chọn',
          nho: 'Mỗi phần lấy một trong ba thứ, để đó cũng không mất',
          nut: 'Chọn',
        }
      : null;
  },
  du: (s) => choBa(s).length > 0,
  mo: (so_) =>
    void import('./quabave.js')
      .then((m) => m.moQua(so_.g))
      .catch(() => so_.g.hint('Chưa mở được, thử lại sau nhé.', 3)),
});
themHang({
  ma: 'cantuan',
  ngan: 'tuan',
  thu: 40,
  ve: (s) => {
    const c = tuanNay(s),
      k = c && mocKe(c);
    return c
      ? {
          hinh: c.cay,
          ten: `Hội cân tuần: ${tenCay(c).toLowerCase()}`,
          nho: c.bac.length
            ? 'Huy chương Bạc có quà, chọn một trong hai'
            : !c.d
              ? `Tuần này bác Hagrid để ý ${TEN_Y[c.y]}`
              : k
                ? `Tốt nhất ${so(c.d)} điểm, thêm ${so(k[1])} là tới ${k[0]}`
                : `Cỡ Vàng, ${so(c.d)} điểm. Bác treo huy chương rồi`,
          nut: c.bac.length ? 'Chọn' : 'Xem',
        }
      : null;
  },
  du: (s) => !!s.canTuan?.bac.length,
  mo: (so_) => so_.g.moTuan(),
  ghim: {
    p: (s) => (tuanNay(s)?.d ?? 0) / VANG,
    chu: (s) => {
      const c = tuanNay(s),
        k = c && mocKe(c);
      return !c?.d ? 'Chưa cân' : k ? `Thêm ${so(k[1])}` : 'Cỡ Vàng';
    },
    xong: (s) => (tuanNay(s)?.d ?? 0) >= VANG,
  },
});
