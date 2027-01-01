// Ba chuyện ngắn ở cấp 8, 9 và 10, lấp quãng từ lúc xong chương ba tới lá thư của Bill ở cấp 12. Xem xong được một món
// trang trí, không có Sickle.
import { capMo } from './cap.js';
import { STORY, stock } from './rules.js';

export const GIUA = [
  { id: 'giua1', cap: 8, ten: 'Bánh xe dưới suối', who: 'arthur', tang: ['gieng', 1] },
  { id: 'giua2', cap: 9, ten: 'Con cừu mặc áo len', who: 'charlie', tang: ['raotrang', 6] },
  { id: 'giua3', cap: 10, ten: 'Bill tập nói với con vịt', who: 'percy', tang: ['cay', 1] },
];
export const soGiua = (s) => Math.min(GIUA.length, Math.max(0, Math.floor(Number(s.giua) || 0)));
/** Chuyện đang chờ xem. Đã sang chương bốn thì thôi, vì ba chuyện này kể trước lá thư. */
export const giuaCho = (s) => {
  const c = GIUA[soGiua(s)];
  return c && !s.cuoi && s.story >= STORY.length && capMo(s) >= c.cap ? c : null;
};
/** Chuyện kế tiếp còn phải chờ lên cấp mấy, 0 là không có. */
export const giuaKe = (s) => {
  const c = GIUA[soGiua(s)];
  return c && !s.cuoi && s.story >= STORY.length && capMo(s) < c.cap ? c.cap : 0;
};
export function xemGiua(s) {
  const c = giuaCho(s);
  if (!c) return null;
  s.giua = soGiua(s) + 1;
  s.co[c.tang[0]] = stock(s, c.tang[0]) + c.tang[1];
  return c;
}
/** Món k đã được tặng mấy cái nhờ ba chuyện này. */
export const tangGiua = (s, k) => GIUA.slice(0, soGiua(s)).reduce((n, c) => n + (c.tang[0] === k ? c.tang[1] : 0), 0);
export const kiemGiua = (cu, s) =>
  s.giua === undefined
    ? cu.giua
      ? ['di-lui']
      : []
    : !Number.isInteger(s.giua) ||
        s.giua < 0 ||
        s.giua > GIUA.length ||
        (s.giua > 0 && (s.story < STORY.length || capMo(s) < GIUA[s.giua - 1].cap))
      ? ['giua']
      : s.giua < soGiua(cu)
        ? ['di-lui']
        : [];
