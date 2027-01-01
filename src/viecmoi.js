// Cửa vào của việc ở phố và lời nhờ riêng của bạn thân. Trại chưa tới lúc đó thì không tải gì: luật (viecpho.js,
// than2.js) và chỗ nối (viecnoi.js) chỉ về khi đã xong chương sáu hoặc có người đủ mười lăm tim.
import { xongChuong } from './hogluat.js';

const toiLuc = (s) => !!(s.vp || s.than2) || xongChuong(s, 6) || Object.values(s.than ?? {}).some((v) => v?.[0] >= 15),
  TRA = { theNho: '', nutNgheLai: '', cham: false, chamMon: false };
export function cuaViecMoi(g) {
  let n = null,
    tai = null,
    t = 0;
  const goi =
    (ten) =>
    (...a) =>
      n ? n[ten](...a) : TRA[ten];
  return {
    khung(dt) {
      if (n) {
        n.khung(dt);
        return;
      }
      if (tai || (t -= dt) > 0) return;
      t = 3;
      if (!g.khach() && toiLuc(g.S))
        tai = import('./viecnoi.js').then(
          (m) => {
            n = m.noiViecMoi(g);
          },
          () => {
            tai = null;
            t = 20;
          },
        );
    },
    ...Object.fromEntries(
      ['cham', 'sapMua', 'mua', 'can', 'chup', 'chamMon', 'theNho', 'nutNgheLai', 'so'].map((k) => [k, goi(k)]),
    ),
  };
}
