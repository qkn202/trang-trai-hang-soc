// Mua, đặt, dời, cất, bán món
import { landOk, moO, nuocO, cells, center, span, GUONG } from '../dat.js';
import { GAN } from './hoimua.js';
import { ITEMS, sanNha, duCap, maxLuong, bacLon } from './mon.js';
import { dem } from './phep.js';

/* ---- xây dựng ---- */
/** Mọi món đang có trên đất: luống và đồ đạc. ref là { luong: số } hoặc { do: số }. */
export const refs = (s) => [...s.plots.map((p, n) => ({ luong: n })), ...s.do.map((o, n) => ({ do: n }))];
export const kindOf = (s, ref) => (ref.luong !== undefined ? 'luong' : s.do[ref.do].k);
export const boxOf = (s, ref) => (ref.luong !== undefined ? s.plots[ref.luong] : s.do[ref.do]);
const same = (a, b) => !!a && !!b && a.luong === b.luong && a.do === b.do;
/** Bảng ô đã có đồ, bỏ qua món đang cầm trên tay. */
export function taken(s, skip) {
  const m = new Map();
  for (const ref of refs(s))
    if (!same(ref, skip)) for (const [i, j] of cells(ITEMS[kindOf(s, ref)], boxOf(s, ref))) m.set(`${i},${j}`, ref);
  s.do.forEach((o, n) => {
    if (o.k === 'hangsoc' && skip?.do !== n) for (const [i, j] of sanNha(o)) m.set(`s${i},${j}`, { do: n });
  });
  return m; // khóa có chữ s: ô sân trước nhà
}
/** Guồng nước đang dựng hay đã có thì sáu ô bờ suối để đặt máng. */
export const coGuong = (s) => bacLon(s, 'guong') > 0 || s.tho?.k === 'guong';
export const datOk = (s, i, j) => landOk(i, j, s.khu) && !(coGuong(s) && GUONG.o.some(([a, b]) => a === i && b === j));
/** Cửa nhà phải bước ra được: hai hàng ô giữa sân không phải là nước, và cả sân không có món nào. */
const sanOk = (s, o, m) =>
  sanNha(o).every(
    ([i, j]) =>
      !m.has(`${i},${j}`) && (j > o.j + 8 || i < o.i + 2 || i > o.i + 9 || (moO(i, j, s.khu) && !nuocO(i, j, 1.15))),
  );
export const canPut = (s, k, o, skip, m = taken(s, skip)) =>
  cells(ITEMS[k], o).every(([i, j]) => datOk(s, i, j) && !m.has(`${i},${j}`) && !m.has(`s${i},${j}`)) &&
  (k !== 'hangsoc' || sanOk(s, o, m));
/** Vì sao chưa đặt món k vào ô o được, một câu ngắn. Đặt được thì trả về null. */
export function vuong(s, k, o, skip) {
  const m = taken(s, skip);
  if (canPut(s, k, o, skip, m)) return null;
  const L = cells(ITEMS[k], o),
    san = k === 'hangsoc' ? sanNha(o) : [],
    ten = new Set();
  for (const [i, j] of [...L, ...san]) {
    const q = m.get(`${i},${j}`);
    if (q) ten.add(ITEMS[kindOf(s, q)].vi);
  }
  if (ten.size) {
    const [a, b, ...con] = ten,
      nho = (t) => (/^(Hang|Sân|Bản Đồ Đạo Tặc)/.test(t) ? t : t[0].toLowerCase() + t.slice(1));
    return `Vướng ${nho(a)}${b ? (con.length ? `, ${nho(b)} và ${con.length} món nữa` : ` và ${nho(b)}`) : ''}`;
  }
  if (L.some(([i, j]) => m.has(`s${i},${j}`))) return 'Sân trước nhà phải để trống';
  if (L.some(([i, j]) => !moO(i, j, s.khu))) return 'Đất chỗ này chưa mở';
  if (L.some(([i, j]) => nuocO(i, j))) return 'Sát mép nước quá';
  if (san.some(([i, j]) => nuocO(i, j, 1.15) || !moO(i, j, s.khu))) return 'Trước cửa phải có đất để bước ra';
  return 'Chỗ này là lối lên cầu';
}
/** Luống đất càng về sau càng đắt; các món khác giữ giá. */
export const priceOf = (s, k, back = 0) =>
  k === 'luong' ? ITEMS.luong.gia + Math.max(0, s.plots.length + (s.coMua?.luong ?? 0) - 6 - back) * 80 : ITEMS[k].gia;
export const stock = (s, k) => s.co[k] ?? 0;
/** Trong khay có mấy món k là đồ đã trả tiền (cất cả cụm, áp bố cục). Bày lại thì vẫn là đồ mua, bán lại đủ giá. */
export function themMua(s, k, n) {
  const q = (s.coMua?.[k] ?? 0) + n;
  if (q > 0) (s.coMua ??= {})[k] = q;
  else if (s.coMua) {
    delete s.coMua[k];
    if (!Object.keys(s.coMua).length) delete s.coMua;
  }
}
/** Trại có mấy món k, cả đã bày lẫn còn trong khay. */
export const soMon = (s, k) => (k === 'luong' ? s.plots.length : s.do.filter((o) => o.k === k).length + stock(s, k));
/**
 * Tên món viết giữa câu: chỉ hạ chữ đầu, tên người vẫn viết hoa. Hang Sóc và Bản Đồ Đạo Tặc là tên riêng, giữ nguyên.
 */
export const tenNho = (k) =>
  k === 'hangsoc' || k === 'bando' ? ITEMS[k].vi : ITEMS[k].vi.replace(/^./, (c) => c.toLowerCase());
export function buyItem(s, k, o) {
  if (!canPut(s, k, o) || (k === 'luong' && s.plots.length >= maxLuong(s))) return null;
  const free = stock(s, k) > 0,
    gia = free ? 0 : priceOf(s, k);
  if (
    s.xu < gia ||
    (ITEMS[k].ky && !free) ||
    (ITEMS[k].cap && !free && !duCap(s, k)) ||
    (ITEMS[k].mot && !free && soMon(s, k))
  )
    return null;
  const daTra = free && s.coMua?.[k] > 0;
  if (daTra) themMua(s, k, -1);
  if (free) s.co[k] -= 1;
  s.xu -= gia;
  const own = free && !ITEMS[k].mot && !daTra ? { cu: 1 } : {}; // nhà chỉ có do mua, nên cất rồi bày lại vẫn là đồ đã trả tiền
  if (k === 'luong')
    s.plots.push({ i: o.i, j: o.j, crop: null, g: 0, wet: 0, soil: 2, last: null, hurt: false, ...own });
  else s.do.push({ k, i: o.i, j: o.j, r: o.r ?? 0, ...own });
  if (s.order.viec?.[0] === k || (s.order.viec?.[0] === 'xay' && k !== 'luong')) s.viec += 1;
  if (k !== 'luong') dem(s, 'bay');
  return k === 'luong' ? { luong: s.plots.length - 1 } : { do: s.do.length - 1 };
}
export function moveItem(s, ref, o) {
  if (!canPut(s, kindOf(s, ref), o, ref)) return false;
  Object.assign(boxOf(s, ref), ref.luong !== undefined ? { i: o.i, j: o.j } : { i: o.i, j: o.j, r: o.r ?? 0 });
  return true;
}
/**
 * Món mua thì bán lại đủ giá, món có sẵn thì cất vào kho để dựng lại sau. Trả về số Sickle nhận được, null là không bỏ
 * được.
 */
export function removeItem(s, ref) {
  const k = kindOf(s, ref),
    o = boxOf(s, ref);
  if (ITEMS[k].nha || (k === 'luong' && (o.crop || s.plots.length <= 1))) return null;
  if (s.order.viec?.[0] === 'xay' && k !== 'luong') s.viec = Math.max(0, s.viec - 1);
  const xu = o.cu ? 0 : priceOf(s, k, 1);
  if (o.cu) s.co[k] = stock(s, k) + 1;
  s.xu += xu;
  (k === 'luong' ? s.plots : s.do).splice(k === 'luong' ? ref.luong : ref.do, 1);
  return xu;
}
/** Luống p có món k ở gần không. */
export function near(s, p, k, xa = GAN) {
  const [x, z] = center(ITEMS.luong, p);
  return s.do.some((o) => {
    if (o.k !== k && ITEMS[o.k].nhu !== k) return false;
    const [a, b] = center(ITEMS[o.k], o);
    return Math.hypot(a - x, b - z) <= xa;
  });
}
export { center, span };
