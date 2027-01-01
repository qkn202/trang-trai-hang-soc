// Hội cân nông sản
import { SEASONS, hopMua } from './danhmuc.js';
import { daMo } from './modan.js';
import { seasonOf } from './lich.js';
import { stock, near } from './datmon.js';

/* ---- hội cân nông sản của bác Hagrid ----
   Mỗi luống gặt được cân một lần, nặng nhẹ do cách chăm. Chỉ ghi kỷ lục và huy chương, không cho Sickle.
   Lưu ở s.can[cây] = điểm (1000 là cân nặng khi chẳng chăm gì), nên đổi số kg sau này không hỏng bản lưu. */
export const CAN = {
  lua: ['Bó lúa', 6],
  dau: ['Rổ đậu', 3],
  bi: ['Quả bí', 90],
  man: ['Chùm mận', 2],
  ken: ['Bó hoa kèn', 1.5],
  nhay: ['Củ nhảy', 8],
  dautay: ['Rổ dâu', 2.5],
  sam: ['Củ nhân sâm', 5],
};
export const HUY = [
    ['Đồng', 1400],
    ['Bạc', 1650],
    ['Vàng', 1850],
  ],
  KHEO = 150,
  CAN_MAX = 2200;
export const huyCua = (d) => HUY.filter(([, m]) => d >= m).length;
export const kgCua = (crop, d) => {
  const kg = (CAN[crop][1] * d) / 1000;
  return `${kg >= 20 ? Math.round(kg) : kg.toFixed(1).replace('.', ',')} kg`;
};
const GAN_MON = { lua: ['bunhin', 'đặt bù nhìn gần luống'], nhay: ['gieng', 'trồng gần giếng'] };
/** Từng cách chăm: [mã, đang được, được nhiều nhất, lời khuyên]. */
export function chamCay(s, p) {
  const c = p.crop,
    mua = SEASONS.find((m) => hopMua(m, c)),
    [mon, loi] = GAN_MON[c] ?? ['tong', 'đặt tổ ong gần luống'];
  return [
    ['dat', p.soil >= 3 ? 250 : p.soil === 2 ? 100 : 0, 250, 'bón phân cho đất màu mỡ'],
    ['nuoc', Math.round(250 * Math.min(1, (p.nuoc ?? 0) / Math.max(0.05, p.g))), 250, 'tưới đều, đừng để đất khô'],
    ['mua', hopMua(seasonOf(s), c) ? 200 : 0, 200, `trồng vào mùa ${mua.vi}`],
    ['doi', p.last === c ? 0 : 100, 100, 'đừng trồng lại giống vừa gặt'],
    ['gan', near(s, p, mon) ? 100 : 0, 100, loi],
    ['bua', p.bua ? 100 : 0, 100, 'gọi mưa thật đẹp lúc cây đang lớn'],
  ];
}
export const diemCan = (s, p) => 1000 + chamCay(s, p).reduce((a, x) => a + x[1], 0) - (p.hurt ? 200 : 0);
/** Hai cách làm nặng thêm nhiều nhất, để nhắc lúc bấm vào cây. */
export const nenLam = (s, p) =>
  chamCay(s, p)
    .filter((x) => x[2] - x[1] >= 40)
    .sort((a, b) => b[2] - b[1] - (a[2] - a[1]))
    .slice(0, 2)
    .map((x) => x[3]);
export const coCan = (s) => daMo(s, 'can', s.can);
export const demVang = (s) => Object.values(s.can ?? {}).filter((d) => huyCua(d) === 3).length;
export function canCay(s, p, kheo = 0) {
  if (!coCan(s)) return null;
  const moi = !s.can,
    c = p.crop,
    cu = (s.can ??= {})[c] ?? 0,
    x = Math.imul((s.seed ?? 7) * 31 + s.stats.harvests * 977 + c.length, 0x9e3779b1) >>> 0;
  const tay = Math.round(KHEO * Math.max(0, Math.min(1, kheo))),
    d = Math.min(CAN_MAX, diemCan(s, p) + tay + (x % 81) - 40),
    truoc = demVang(s);
  if (d > cu) s.can[c] = d; // may rủi 4 phần trăm
  if (demVang(s) && !truoc && !stock(s, 'bigiai') && !s.do.some((o) => o.k === 'bigiai')) s.co.bigiai = 1;
  return {
    d,
    cu,
    tay,
    huy: huyCua(d),
    huyCu: huyCua(cu),
    moi,
    bi: demVang(s) && !truoc,
    cham: chamCay(s, p),
    hurt: !!p.hurt,
  };
}
