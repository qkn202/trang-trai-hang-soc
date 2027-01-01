// Mấy mảnh nhỏ dùng chung cho các bảng có tên người chơi khác: dấu đầu người theo màu nhà, tim thân thiết, giờ ghé.
import { NHA } from './cup.js';
import { BAN_HINH } from './hinhban.js';

const TIM =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21S3 14.600 3 8.700C3 5.500 5.400 3.600 7.800 3.600c1.800 0 3.300 1 4.200 2.600.9-1.600 2.400-2.600 4.200-2.600 2.400 0 4.800 1.900 4.800 5.100C21 14.600 12 21 12 21Z"/></svg>';
/** Tên do người khác đặt: phải qua đây rồi mới đưa vào HTML. */
export const sach = (t) => String(t ?? '').replace(/[<>&"]/g, (c) => `&#${c.charCodeAt(0)};`);
export const mauNha = (nha) => (Object.hasOwn(NHA, nha ?? '') ? NHA[nha].mau : '#8a6238');
export const dauNha = (b) => {
  const h = Object.hasOwn(BAN_HINH, b.uid ?? '') ? BAN_HINH[b.uid] : null;
  return h
    ? `<i class="dauNha hinh" style="--c:${mauNha(b.nha)}"><img src="${h.mat}" alt=""></i>`
    : `<i class="dauNha" style="--c:${mauNha(b.nha)}">${sach([...(b.ten ?? '?').trim()][0]?.toUpperCase())}</i>`;
};
export const timVe = (n) =>
  `<span class="tim" role="img" aria-label="${n} trên 5 trái tim">${[0, 1, 2, 3, 4].map((i) => TIM.replace('<svg', `<svg class="${i < n ? 'on' : ''}"`)).join('')}</span>`;
/** Cách đây bao lâu. */
export const truoc = (luc, nay) => {
  const p = Math.max(0, Math.floor((nay - luc) / 6e4));
  return p < 2
    ? 'vừa xong'
    : p < 60
      ? `${p} phút trước`
      : p < 1440
        ? `${Math.floor(p / 60)} giờ trước`
        : `${Math.floor(p / 1440)} ngày trước`;
};
