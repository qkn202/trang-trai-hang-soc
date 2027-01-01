// Sửa sang Hang Sóc, tìm chỗ trống để đặt món
import { I0, I1, J0, J1 } from '../dat.js';
import { bayNang } from './hoimua.js';
import { ITEMS } from './mon.js';
import { taken, canPut } from './datmon.js';
import { doCho } from './don.js';

/** Sửa sang Hang Sóc: chỗ tiêu Sickle lâu dài. gia: giá từng bậc. y: lợi ích ở bậc n. */
export const NANG = {
  lo: { vi: 'Lò gạch', mon: 'kebanh', canh: [-6, -2], gia: [1500, 6000, 18000], y: (n) => `Mỗi mẻ được thêm ${n} ổ` },
  nuoc: {
    vi: 'Bơm nước',
    mon: 'bomnuoc',
    canh: [-6, 5],
    gia: [1200, 5000, 15000],
    y: (n) => `Đất giữ nước lâu hơn ${n * 25}%`,
  },
  bo: {
    vi: 'Máng cỏ của Cúc',
    mon: 'khomco',
    canh: [6, -3],
    gia: [2000, 8000],
    y: (n) => `Mỗi lần vắt được thêm ${n} bình sữa`,
  },
  dat: {
    vi: 'Thùng ủ phân',
    mon: 'uphan',
    canh: [-9, 0],
    gia: [1500, 7000],
    y: (n) => `Mỗi sáng có thêm ${n} bao phân bón`,
  },
  giong: {
    vi: 'Sổ hạt giống',
    mon: 'tuhat',
    canh: [6, 8],
    gia: [3000, 10000, 28000],
    y: (n) => `Mọi cây lớn nhanh hơn ${n * 5}%`,
  },
  cu: {
    vi: 'Chuồng cú',
    mon: 'chuongcu',
    canh: [5, 11],
    gia: [2500, 12000],
    y: (n) => `${n + 2} đơn chờ thêm, tiền mỗi đơn tăng ${n * 5}%`,
  },
};
export const bac = (s, k) => s.nang?.[k] ?? 0;
export const giaNang = (s, k) => NANG[k].gia[bac(s, k)] ?? null;
export function nangCap(s, k) {
  const g = giaNang(s, k);
  if (g === null || s.xu < g) return false;
  s.xu -= g;
  s.nang = { ...s.nang, [k]: bac(s, k) + 1 };
  if (k === 'cu') doCho(s);
  bayNang(s);
  return true;
}
/** Đặt món k vào ô trống gần [i0, j0] nhất. Trả về món vừa đặt, null là hết chỗ. */
/**
 * Ô trống gần chỗ muốn nhất. thoang: món lớn thì né chỗ có đồ chắn sát mặt trước, để chân nhà không bị hàng rào che.
 */
export function choGan(s, k, [i0, j0], skip, r = 0, thoang = false) {
  const { w, d: sau } = ITEMS[k],
    che = (i, j, m) => thoang && Array.from({ length: w }, (_, q) => `${i + q},${j + sau}`).some((q) => m.has(q));
  const khuat = (i, j, m) => {
    let n = 0;
    if (thoang) for (let q = 0; q < w; q++) for (let h = 1; h <= 3; h++) if (m.has(`${i + q},${j - h}`)) n += 1.6;
    return n;
  }; // nhà cao đứng ngay trước món khác thì che mất món đó
  let best = null,
    bd = 1e9;
  const m = taken(s, skip);
  for (let j = J0; j <= J1; j++)
    for (let i = I0; i <= I1; i++) {
      const d = Math.hypot(i - i0, j - j0) + (j < -5 && j0 > -6 ? 40 : 0) + (che(i, j, m) ? 4 : 0) + khuat(i, j, m),
        o = { i, j, r };
      if (d < bd && canPut(s, k, o, skip, m)) {
        bd = d;
        best = o;
      }
    } // bên kia suối chỉ dùng khi bên này đã kín
  return best;
}
export function datGan(s, k, at) {
  const best = choGan(s, k, at, undefined, 0, !!ITEMS[k].nha && ITEMS[k].w >= 4);
  if (!best) return null;
  const o = { k, ...best, cu: 1 };
  s.do.push(o);
  return o;
}
