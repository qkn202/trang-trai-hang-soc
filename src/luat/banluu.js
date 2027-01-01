// Đọc và vá bản lưu
import { dungAo } from '../ao.js';
import { MO, coKhu } from './danhmuc.js';
import { giupLuong } from './nhip.js';
import { bayNang } from './hoimua.js';
import { ITEMS, CHO_DAU, traTang } from './mon.js';
import { O_NHA } from './modan.js';
import { STORY } from './truyen.js';
import { GIA, giaDon, giaMam, EXTRA, NHO, LON_DON } from './gia.js';
import { TUI } from './lich.js';
import { dungCuu, dungVac } from './conlo.js';
import { donCu, giaoKho, doCho, sangNay } from './don.js';
import { nangChoBac } from './thoigian.js';

/* ---- bản lưu ---- */
/** Đọc trạng thái đã lưu; null nếu không phải trại của bản này. */
export function moTrai(s) {
  if (
    !s ||
    s.v !== 2 ||
    !Array.isArray(s.plots) ||
    !s.plots.length ||
    !Array.isArray(s.do) ||
    !s.bag ||
    !(s.story >= 0)
  )
    return null;
  if (!s.gia4) {
    s.xu *= 4;
    s.gia4 = 1;
  } // bản thử đầu tính tiền nhỏ hơn bốn lần
  s.bag = { ...TUI, ...s.bag };
  s.vac ??= { kind: null, p: 0, ready: null };
  s.ga ??= { an: 0, trung: 0 };
  s.do = s.do.filter((o) => ITEMS[o.k]);
  for (const [k, [i, j]] of Object.entries(CHO_DAU))
    if (!s.do.some((o) => o.k === k)) s.do.push({ k, i, j, r: 0, cu: 1 }); // bản lưu cũ: nhà và xe còn ở chỗ ban đầu
  if (s.story < STORY.length && s.order?.id !== STORY[s.story].id) {
    s.order = STORY[s.story];
    s.viec = 0;
    giaoKho(s);
  } else if (s.story < STORY.length) s.order = STORY[s.story];
  else if (s.order && !s.order.id && !EXTRA.some((e) => e.say === s.order.say)) s.order = donCu(s, s.order);
  for (const o of [s.order, ...(s.cho ?? [])]) {
    const e = o && !o.id && EXTRA.find((q) => q.say === o.say);
    if (o?.them && !(Array.isArray(o.them) && o.them[1] > 0 && o.need?.[o.them[0]] === o.them[1] && o.them[0] in GIA))
      delete o.them;
    /* bản lưu hỏng thì coi như đơn thường */
    if (e) o.xu = o.them ? giaMam(e.need, o.them) : giaDon(o.need);
    else if (o?.nho) {
      const q = NHO.find((x) => x.say === o.say);
      if (q) o.xu = q.xu;
    }
  } // đơn đang chờ trong bản lưu cũ theo bảng giá mới, kể cả đơn nhỏ
  {
    const o = s.sang?.lon,
      e = o && LON_DON.find((q) => q.say === o.say);
    if (e) o.xu = e.xu;
  } // đơn lớn sáng nay cũng vậy
  s.co ??= {};
  traTang(s); /* sau khi lọc món lạ khỏi sân, trả lại quà bị mất */
  nangChoBac(s);
  giupLuong(s);
  dungAo(s);
  if (s.story >= 1 && s.kim)
    s.kim.molly =
      O_NHA; /* bác Molly ở nhà từ lúc mở màn; bản lưu ghi đúng lúc đang diễn cảnh thì kim còn kẹt ở Đi xa */
  if (s.story >= MO.keo) dungVac(s);
  if (coKhu(s, 'doi')) dungCuu(s);
  doCho(s);
  sangNay(s);
  bayNang(s);
  return s.order ? s : null;
}
