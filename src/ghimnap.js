// Ghim mục tiêu (theghim.js, ghim.js) tải sau khi trại đã mở để lúc vào game nhẹ hơn. Chưa tải xong thì các hàng chỉ
// thiếu nút ghim, mọi thứ khác vẫn chạy.
let M = null;
export const napGhim = () => import('./theghim.js').then((m) => (M = m));
export const nutGhim = (...a) => M?.nutGhim(...a) ?? '';
export const coGhim = (s, html, ...a) => M?.coGhim(s, html, ...a) ?? html;
