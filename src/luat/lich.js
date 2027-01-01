// Lịch mùa, trời từng ngày, trại mới
import { SEASON_DAYS, SEASONS, GOODS } from './danhmuc.js';
import { CHO_DAU } from './mon.js';
import { NHA9, DI_XA } from './modan.js';
import { STORY } from './truyen.js';

export function rand(s) {
  s.seed = (s.seed + 0x6d2b79f5) | 0;
  let t = Math.imul(s.seed ^ (s.seed >>> 15), 1 | s.seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

export const seasonIndex = (day) => Math.floor((day - 1) / SEASON_DAYS + 1) % 4; // bắt đầu từ Hạ
/** Mùa đang ở, 0 tới 3. Nhịp thật thì theo lịch chung của mọi trại. */
export const vuCua = (s) => (s.that ? vuThat(s.that.ngay) : seasonIndex(s.day));
/** Mùa của ngày mai. */
export const vuMai = (s) => (s.that ? vuThat(s.that.ngay + 1) : seasonIndex(s.day + 1));
export const seasonOf = (s) => SEASONS[vuCua(s)];
export const ghiChuMua = (s, i = vuCua(s)) => SEASONS[i].note;

/* ---- lịch thật: một ngày trong trại là một ngày ở Việt Nam, mỗi mùa một tuần, thứ Bảy đổi mùa (Cúp Nhà chốt chiều
   thứ Sáu) ---- */
export const NGAY = 86_400_000,
  VN = 7 * 3_600_000,
  VONG = 24 * 60_000;
export const ngayThat = (ms) => Math.floor((ms + VN) / NGAY);
export const vuThat = (ngay) => (Math.floor((ngay - 2) / 7) + 3) % 4;
/**
 * Trời của một ngày thật: giống nhau ở mọi trại, không cần hỏi máy chủ. Mưa không kéo quá một ngày: trong một chuỗi
 * ngày mưa, ngày thứ hai, thứ tư... đổi thành nắng, để còn có việc tưới và gọi mưa.
 */
export function troiThat(ngay) {
  if (troiGoc(ngay) !== 'mua') return troiGoc(ngay);
  let k = 1;
  while (k < 40 && troiGoc(ngay - k) === 'mua') k++;
  return k % 2 ? 'mua' : 'nang';
}
function troiGoc(ngay) {
  const sky = SEASONS[vuThat(ngay)].sky;
  let r = rand({ seed: Math.imul(ngay, 0x9e3779b1) | 0 }) * Object.values(sky).reduce((a, b) => a + b, 0);
  for (const [k, w] of Object.entries(sky)) if ((r -= w) < 0) return k;
  return 'nang';
}
/** Số ngày còn lại của mùa, kể cả hôm nay. */
export const conMua = (s) => (s.that ? 7 - ((s.that.ngay - 2) % 7) : SEASON_DAYS - ((s.day - 1) % SEASON_DAYS));
/** Phần đã qua của ngày thật, cho vòng cung trên lịch. */
export const phanNgay = (ms) => ((ms + VN) % NGAY) / NGAY;
/** Sáng tối trên màn hình ở nhịp thật chỉ để ngắm: một vòng 24 phút, để ai chơi buổi tối cũng có lúc thấy nắng. */
export const sangToi = (ms, lech = 0) => ((ms % VONG) / VONG + lech) % 1;

export function rollWeather(s, day) {
  const sky = SEASONS[seasonIndex(day)].sky;
  let r = rand(s) * Object.values(sky).reduce((a, b) => a + b, 0);
  for (const [k, w] of Object.entries(sky)) if ((r -= w) < 0) return k;
  return 'nang';
}

export const TUI = Object.fromEntries(Object.keys(GOODS).map((k) => [k, 0]));
export function newGame(seed = 7) {
  const plot = (i, j, o) => ({ i, j, crop: null, g: 0, wet: 0, soil: 2, last: null, hurt: false, cu: 1, ...o });
  const at = (k, i, j, r = 0) => ({ k, i, j, r, cu: 1 });
  return {
    v: 2,
    gia4: 1,
    nhip2: 1,
    seed,
    day: 1,
    t: 0.12,
    weather: 'nang',
    next: 'nang',
    xu: 0,
    mo: false,
    bag: { ...TUI, dau: 1, phan: 2 },
    plots: [
      plot(-4, 0, {}),
      plot(0, 0, { last: 'lua', soil: 1 }),
      plot(-4, 4, { crop: 'dau', g: 0.45 }),
      plot(0, 4, { crop: 'bi', g: 0.3, wet: 0.7 }),
      plot(-4, 8, { crop: 'lua', g: 1, wet: 0.6, soil: 3 }),
      plot(0, 8, { crop: 'lua', g: 1, wet: 0.6 }),
    ],
    do: [
      at('lo', -6, -6),
      at('ga', -12, -4),
      at('chuong', 0, -6),
      at('kho', -12, -19),
      at('gieng', -7, 9),
      at('xebi', -8, 2),
      at('bunhin', 4, 1),
      at('cay', -11, 7),
      at('cay', 7, 6),
      at('cay', -9, -8),
      at('cay', 9, -6),
      at('cay', 11, -16),
      at('hoa', -13, 1),
      at('hoa', -13, 3),
      at('hoa', 7, 2),
      at('hoa', -10, 5),
      at('hoa', 7, 10),
      at('goc', -9, 4, 0),
      at('rao', -8, 13),
      at('rao', -10, 13),
      at('rao', 6, 13),
      at('rao', 8, 13),
      at('ghe', 5, 4, 0),
      at('bon', -1, -1),
      at('bon', 5, -1),
      ...Object.entries(CHO_DAU).map(([k, [i, j]]) => at(k, i, j)),
    ],
    co: {},
    phep: { hoc: false, ngay: 0 },
    kim: Object.fromEntries(NHA9.map(([k]) => [k, DI_XA])),
    cow: { food: 0, milk: 0, love: 0 },
    oven: { kind: null, p: 0, ready: null },
    vac: { kind: null, p: 0, ready: null },
    ga: { an: 0, trung: 0 },
    story: 0,
    viec: 0,
    order: STORY[0],
    stage: 0,
    mill: false,
    stats: { harvests: 0, best: 0 },
  };
}
