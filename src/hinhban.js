// Bạn học đứng đón khách ở trại máy dựng. Hình lấy từ bộ dân làng của bản cũ (public/sprites), chỉ tải khi sang thăm.
import { KHOP } from './khop.js';
import { taiDo } from './tudo.js';

/** Mỗi trại máy dựng: người đón khách, hình [cao trong cảnh, điểm chạm đất x, y], khớp cổ và mấy câu chào. */
export const BAN_HINH = {
  'thu-neville': {
    ten: 'neville',
    mat: 'assets/mat-neville.webp',
    hinh: { 'n-neville': [2.0, 0.5, 0.02], 'di-neville': [2.0, 0.5, 0.02] },
    khop: [0.5, 0.6, 0.5, 0.46, 0.45],
    chao: [
      'Cậu tới rồi! Lau giày kỹ nhé, cỏ mái nhà tớ hay ghen với đất lạ.',
      'Vào đi cậu. Đừng chạm cây trong chậu này, nó đang tập ngoan.',
      'May quá, có người tới. Tớ nói chuyện với nhân sâm từ sáng.',
    ],
  },
};
/** Tải hình người đón khách của trại uid. Tải hỏng thì thôi, vẫn sang thăm được. */
export async function taiBanHinh(uid) {
  const b = BAN_HINH[uid];
  if (!b) return;
  for (const n of Object.keys(b.hinh)) KHOP[n] ??= b.khop;
  await Promise.all(Object.entries(b.hinh).map(([n, h]) => taiDo(n, h))).catch((e) =>
    console.warn('chưa tải được hình bạn', e),
  );
}
