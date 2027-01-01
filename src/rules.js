// Luật chơi thuần, không đụng tới hình ảnh. Một ngày trong demo dài DAY giây.
import { landOk, moO, nuocO, cells, center, span, khuCua, GUONG, I0, I1, J0, J1 } from './dat.js';

import { dungAo } from './ao.js';
import { dsGiong, giongGan, tangPhan } from './laigiong.js';
import { dung } from './luattro.js';

export const DAY = 60;
export const SEASON_DAYS = 4;

export const SEASONS = [
  { id: 'xuan', vi: 'Xuân', love: 'dau', phep: 'ken', khu: 'dautay', note: 'Mưa nhiều. Đậu lên nhanh nhất.', sky: { nang: 5, mua: 5 } },
  { id: 'ha', vi: 'Hạ', love: 'lua', phep: 'man', note: 'Nắng to, đất mau khô. Lúa mì trĩu bông.', sky: { nang: 7, mua: 3 } },
  { id: 'thu', vi: 'Thu', love: 'bi', note: 'Bí lớn nhanh. Coi chừng sương giá.', sky: { nang: 5, mua: 2, suong: 3 } },
  { id: 'dong', vi: 'Đông', love: null, phep: 'nhay', khu: 'sam', note: 'Tuyết phủ trắng đồi. Cây nào cũng lớn chậm.', sky: { nang: 5, tuyet: 5 } },
];

export const WEATHER = {
  nang: { vi: 'nắng' },
  mua: { vi: 'mưa' },
  suong: { vi: 'sương giá' },
  tuyet: { vi: 'tuyết' },
};

/** soil: đất được thêm hay mất bao nhiêu màu sau vụ. */
export const CROPS = {
  lua: { vi: 'Lúa mì', soil: -1, unit: 'bó lúa mì' },
  dau: { vi: 'Đậu', soil: 1, unit: 'rổ đậu' },
  bi: { vi: 'Bí đỏ', soil: -2, unit: 'quả bí' },
  /* cây phép của chương ba: mỗi cây gặt một kiểu */
  man: { vi: 'Mận bay', soil: -2, unit: 'chùm mận bay' },
  ken: { vi: 'Hoa kèn', soil: -1, unit: 'bó hoa kèn' },
  nhay: { vi: 'Củ nhảy', soil: 1, unit: 'củ nhảy' },
  /* giống của các khu mở thêm. luot: hái xong mọc lại, tổng số lượt hái của một lần gieo. dem: nhổ lúc trời tối được thêm 1 */
  dautay: { vi: 'Dâu tây', soil: -1, unit: 'rổ dâu tây', luot: 3 },
  sam: { vi: 'Nhân sâm', soil: -2, unit: 'củ nhân sâm', dem: true },
};
/** Món nào mở từ việc thứ mấy của cốt truyện; món không ghi ở đây có từ đầu. */
export const MO = { trung: 13, man: 14, tao: 15, banhtao: 15, ken: 16, keo: 17, nuoc: 17, nhay: 18, sup: 18 };
/** Món chỉ có khi đã mở khu đất của nó. */
export const MO_KHU = { dautay: 'ao', len: 'doi', aolen: 'doi', sam: 'rung' };
export const coKhu = (s, k) => !!s.khu?.includes(k);
export const coMon = (s, k) => s.story >= (MO[k] ?? 0) && (!MO_KHU[k] || coKhu(s, MO_KHU[k]));
/** Cây hợp mùa: mỗi mùa có một cây thường và một cây phép. */
export const hopMua = (season, crop) => season.love === crop || season.phep === crop || season.khu === crop;

export const GOODS = {
  lua: 'lúa mì', dau: 'đậu', bi: 'bí đỏ', sua: 'sữa', banh: 'bánh mì', banhbi: 'bánh bí', phan: 'phân bò',
  man: 'mận bay', ken: 'hoa kèn', nhay: 'củ nhảy', trung: 'trứng', tao: 'táo', banhtao: 'bánh táo', keo: 'kẹo kèn', nuoc: 'nước mận bay', sup: 'súp củ nhảy',
  dautay: 'dâu tây', sam: 'nhân sâm', len: 'cuộn len', aolen: 'áo len',
};

export const RECIPES = {
  banh: { vi: 'Bánh mì', need: { lua: 2 } },
  banhbi: { vi: 'Bánh bí', need: { bi: 1, lua: 1, sua: 1 } },
  banhtao: { vi: 'Bánh táo', need: { tao: 2, lua: 1, trung: 1 } },
  /* đan bằng que tự động của bác Molly */
  aolen: { vi: 'Áo len', need: { len: 3 }, o: 'que' },
  /* nấu trong vạc của Hermione */
  keo: { vi: 'Kẹo kèn', need: { ken: 2, sua: 1 }, o: 'vac' },
  nuoc: { vi: 'Nước mận bay', need: { man: 2, tao: 1 }, o: 'vac' },
  sup: { vi: 'Súp củ nhảy', need: { nhay: 2, dau: 1 }, o: 'vac' },
};
/** Tay nghề từng món: làm đủ chừng này mẻ thì lên một bậc, mỗi bậc món đó xong nhanh hơn 12%. */
export const TAY = [5, 20, 60];
export const tayNghe = (s, k) => TAY.filter((n) => (s.dem?.[k] ?? 0) >= n).length;

/**
 * Hai nhịp thời gian, tính bằng giây. nhanh: chương một và bản thử. that: từ chương hai, chạy theo giờ máy chủ.
 * cay: từ gieo tới chín khi đủ nước. kho, khoHa: đất ướt được bao lâu.
 * uong: ở nhịp thật, cây uống hết nước sau chừng này thời gian lớn, nên giống nào cũng chỉ cần tưới một hai lần. bo: bò ăn xong. lo: một mẻ bánh.
 * Cả hai bảng rút ngắn: chủ game quyết 2026-12-31, chờ ngắn cho mọi trại, mở đủ trò rồi cũng không dài lại.
 */
const PHUT = 60, GIO = 3600;
export const NHIP = {
  nhanh: { cay: { lua: 0.45 * DAY, dau: 0.35 * DAY, bi: 0.6 * DAY, man: 0.5 * DAY, ken: 0.36 * DAY, nhay: 0.55 * DAY, dautay: 0.4 * DAY, sam: 0.66 * DAY }, kho: DAY / 0.9, khoHa: DAY / 1.15, bo: 0.15 * DAY, ga: 0.15 * DAY, cuu: 0.15 * DAY, tao: 0.06 * DAY, lo: { banh: 5, banhbi: 6, banhtao: 6, keo: 5, nuoc: 6, sup: 7, aolen: 8 } },
  that: { cay: { lua: PHUT, dau: 9 * PHUT, bi: 25 * PHUT, man: 12 * PHUT, ken: 3 * PHUT, nhay: 18 * PHUT, dautay: 7 * PHUT, sam: GIO }, kho: GIO, khoHa: 47 * PHUT, uong: 0.85, bo: 4 * PHUT, ga: 4 * PHUT, cuu: 7 * PHUT, tao: 7 * PHUT, lo: { banh: PHUT, banhbi: 4 * PHUT, banhtao: 3 * PHUT, keo: 2 * PHUT, nuoc: 3 * PHUT, sup: 5 * PHUT, aolen: 7 * PHUT } },
};
/** Bảng nhịp của trại: mọi trại cùng một mức chờ, chỉ khác nhịp nhanh hay giờ thật. */
export const nhip = (s) => (s.that ? NHIP.that : NHIP.nhanh);

/**
 * Chương hai và ba: người nhà về tới đâu thì xúm vào giúp tới đó. Cây với món mà việc truyện đang làm còn thiếu thì chỉ mất chừng này giây, bò với gà cũng ăn nhanh,
 * để việc truyện chỉ phải chờ vài phút (chủ game quyết 2026-12-31: chờ ngắn cho mọi trại, mở đủ trò rồi cũng không dài lại). Chỉ đúng số còn thiếu, trồng dư thì lớn như thường. p.giup ghi ở luống lúc gieo.
 * GIUP_ME: đơn cần nhiều mẻ thì cả loạt mẻ cũng chỉ mất chừng này, mỗi mẻ không dưới nửa phút, nên đơn trên bốn mẻ thì lâu hơn.
 */
export const GIUP_CAY = 1.5 * PHUT, GIUP_LO = 0.5 * PHUT, GIUP_THU = 0.5 * PHUT, GIUP_ME = 2 * PHUT;
export const dangGiup = (s) => !!s.that && s.story >= CHUONG1 && s.story < STORY.length && !!s.order?.need;
/** Việc truyện đang làm còn thiếu mấy món k; đồ đem nấu thì tính cả phần cho các mẻ còn phải nấu. */
function conCan(s, k) {
  if (!dangGiup(s)) return 0; let n = s.order.need[k] ?? 0; if (RECIPES[k]) return n - s.bag[k] - trongLo(s, k);
  for (const q in s.order.need) if (RECIPES[q]?.need[k]) n += RECIPES[q].need[k] * Math.max(0, conCan(s, q));
  if (k === 'dau') n += Math.max(0, Math.ceil(Math.max(0, conCan(s, 'sua')) / (1 + bac(s, 'bo'))) - (s.cow?.food > 0 || s.cow?.milk > 0 ? 1 : 0)); // đậu cho Cúc ăn để đủ sữa
  if (k === 'lua' && coMon(s, 'trung')) n += Math.max(0, Math.ceil(Math.max(0, conCan(s, 'trung')) / TRUNG) - (s.ga?.an > 0 || s.ga?.trung > 0 ? 1 : 0)); // lúa cho gà ăn để đủ trứng
  return n - (s.bag[k] ?? 0);
}
/** Việc truyện kiểu "gặt mấy luống": còn thiếu mấy lượt gặt. Lúc đó giống nào cũng được giúp, vì luống có khi đang kẹt cây dài ngày. */
const gatThieu = (s) => (dangGiup(s) && s.order.viec?.[0] === 'gat' ? Math.max(0, s.order.viec[1] - (s.viec ?? 0)) : 0);
const giupCay = (s, k) => { const g = gatThieu(s); return (g || conCan(s, k)) - s.plots.filter((p) => p.giup && (g || p.crop === k)).length > 0; };
/** Việc mới vừa tới: luống đang trồng sẵn đúng giống thì cũng được giúp luôn. */
export function giupLuong(s) {
  if (!dangGiup(s)) return; for (const p of s.plots) if (p.crop && p.g < 1 && !p.giup && giupCay(s, p.crop)) p.giup = 1;
  if (s.cow?.food > 0 && conCan(s, 'sua') > 0) s.cow.food = Math.min(s.cow.food, anGiup(s, 'bo')); if (s.ga?.an > 0 && conCan(s, 'trung') > 0) s.ga.an = Math.min(s.ga.an, anGiup(s, 'ga')); giupMe(s);
}
/** Bò hay gà được giúp thì bữa này chỉ còn mấy phần. */
const anGiup = (s, k) => Math.min(1, GIUP_THU / nhip(s)[k]);
/** Việc truyện cần tất cả mấy mẻ ở lò hay vạc này, và mỗi mẻ được giúp thì mất mấy giây. */
const meDon = (s, o) => Object.keys(s.order?.need ?? {}).reduce((n, q) => n + (RECIPES[q] && (RECIPES[q].o ?? 'oven') === o ? s.order.need[q] : 0), 0);
const gioGiup = (s, k) => Math.min(GIUP_LO, Math.max(30, GIUP_ME / Math.max(1, meDon(s, RECIPES[k].o ?? 'oven'))));
/** Mẻ đang nướng dở hay đang xếp hàng mà việc truyện cần thì cũng được đẩy nhanh, tính đúng số còn thiếu. */
function giupMe(s) {
  for (const o of ['oven', 'vac']) { const m = s[o]; if (!m?.kind) continue; const da = {};
    const day = (k, p) => { const thieu = (s.order.need[k] ?? 0) - (s.bag[k] ?? 0) - (da[k] ?? 0); da[k] = (da[k] ?? 0) + 1; if (thieu <= 0) return p; const n = nhip(s).lo[k] / nhanhLo(s, k); return Math.max(p, 1 - Math.min(n, gioGiup(s, k)) / n); };
    m.p = day(m.kind, m.p); if (m.cho?.length) m.cho = m.cho.map(([k, p]) => [k, day(k, p)]); }
}
/** Mỗi giây luống p lớn thêm bao nhiêu khi đủ nước. */
const tocCay = (s, p) => { const v = (tocMua(s, p) * (1 + 0.05 * bac(s, 'giong'))) / nhip(s).cay[p.crop]; return p.giup ? Math.max(v, 1 / GIUP_CAY) : v; };
/** Gieo giống k, nấu món k bây giờ thì mất chừng mấy giây. */
export const gioCay = (s, k) => { const n = nhip(s).cay[k] / seasonFactor(seasonOf(s), k); return giupCay(s, k) ? Math.min(n, GIUP_CAY) : n; };
export const gioLam = (s, k) => { const n = nhip(s).lo[k] / nhanhLo(s, k); return conCan(s, k) > 0 ? Math.min(n, gioGiup(s, k)) : n; };

export const SOIL_NAMES = ['bạc màu', 'hơi nghèo', 'tốt', 'màu mỡ'];
export const MILL_COST = 360; // sửa xe bay của bác Arthur
export const LUN_XU = 10, LUN_NGAY = 15; // tiền công ném một thần lùn vườn, trả tối đa chừng này con mỗi ngày
export const DON_DOI = 3; // số đơn đầu ngày được trả gấp đôi
/**
 * Cú bay nhiều thì mệt: từ đơn thứ mấy trong ngày thì mỗi đơn còn được trả mấy phần. Người chơi vài lượt một ngày không chạm tới.
 * Mốc mệt giống nhau cho mọi trại, không kéo sớm theo giờ chờ (chủ game quyết 2026-12-31: chờ ngắn cho mọi trại, mở đủ trò rồi cũng không dài lại).
 * Từ đơn thứ CU_NGHI trong ngày cú nghỉ hẳn, không chở Sickle nữa (chủ game duyệt 2027-01-01, số đo ở docs/de-xuat-kinh-te-2027-01.md):
 * đơn vẫn giao được, quà kèm và sổ đếm vẫn tính. Người ngồi liền dưới ba giờ rưỡi không chạm tới; máy cày 24 giờ thì hết lợi.
 */
export const CU_NGHI = 300;
export const CU_MET = [[CU_NGHI, 0], [100, 0.1], [60, 0.3], [30, 0.6]];
export const phanDon = (n) => (n < DON_DOI ? 2 : (CU_MET.find(([tu]) => n >= tu)?.[1] ?? 1));
/** Đơn kế tiếp của hôm nay được trả mấy phần. */
export const phanNay = (s) => phanDon(soNgay(s).don);
/** Hôm nay cú đã nghỉ chở Sickle chưa. */
export const cuNghi = (s) => phanNay(s) === 0;

/** Sửa sang Hang Sóc: chỗ tiêu Sickle lâu dài. gia: giá từng bậc. y: lợi ích ở bậc n. */
export const NANG = {
  lo: { vi: 'Lò gạch', mon: 'kebanh', canh: [-6, -2], gia: [1500, 6000, 18000], y: (n) => `Mỗi mẻ được thêm ${n} ổ` },
  nuoc: { vi: 'Bơm nước', mon: 'bomnuoc', canh: [-6, 5], gia: [1200, 5000, 15000], y: (n) => `Đất giữ nước lâu hơn ${n * 25}%` },
  bo: { vi: 'Máng cỏ của Cúc', mon: 'khomco', canh: [6, -3], gia: [2000, 8000], y: (n) => `Mỗi lần vắt được thêm ${n} bình sữa` },
  dat: { vi: 'Thùng ủ phân', mon: 'uphan', canh: [-9, 0], gia: [1500, 7000], y: (n) => `Mỗi sáng có thêm ${n} bao phân bón` },
  giong: { vi: 'Sổ hạt giống', mon: 'tuhat', canh: [6, 8], gia: [3000, 10000, 28000], y: (n) => `Mọi cây lớn nhanh hơn ${n * 5}%` },
  cu: { vi: 'Chuồng cú', mon: 'chuongcu', canh: [5, 11], gia: [2500, 12000], y: (n) => `${n + 2} đơn chờ thêm, tiền mỗi đơn tăng ${n * 5}%` },
};
export const bac = (s, k) => s.nang?.[k] ?? 0;
export const giaNang = (s, k) => NANG[k].gia[bac(s, k)] ?? null;
export function nangCap(s, k) { const g = giaNang(s, k); if (g === null || s.xu < g) return false; s.xu -= g; s.nang = { ...s.nang, [k]: bac(s, k) + 1 }; if (k === 'cu') doCho(s); bayNang(s); return true; }
/** Đặt món k vào ô trống gần [i0, j0] nhất. Trả về món vừa đặt, null là hết chỗ. */
/** Ô trống gần chỗ muốn nhất. thoang: món lớn thì né chỗ có đồ chắn sát mặt trước, để chân nhà không bị hàng rào che. */
export function choGan(s, k, [i0, j0], skip, r = 0, thoang = false) {
  const { w, d: sau } = ITEMS[k], che = (i, j, m) => thoang && Array.from({ length: w }, (_, q) => `${i + q},${j + sau}`).some((q) => m.has(q));
  const khuat = (i, j, m) => { let n = 0; if (thoang) for (let q = 0; q < w; q++) for (let h = 1; h <= 3; h++) if (m.has(`${i + q},${j - h}`)) n += 1.6; return n; }; // nhà cao đứng ngay trước món khác thì che mất món đó
  let best = null, bd = 1e9; const m = taken(s, skip); for (let j = J0; j <= J1; j++) for (let i = I0; i <= I1; i++) { const d = Math.hypot(i - i0, j - j0) + (j < -5 && j0 > -6 ? 40 : 0) + (che(i, j, m) ? 4 : 0) + khuat(i, j, m), o = { i, j, r }; if (d < bd && canPut(s, k, o, skip, m)) { bd = d; best = o; } } // bên kia suối chỉ dùng khi bên này đã kín
  return best;
}
export function datGan(s, k, at) { const best = choGan(s, k, at, undefined, 0, !!ITEMS[k].nha && ITEMS[k].w >= 4); if (!best) return null; const o = { k, ...best, cu: 1 }; s.do.push(o); return o; }

/* ---- hội mùa: mỗi mùa một hội, năm giỏ, mỗi ngày một giỏ. Quà không bao giờ là Sickle; giỏ cuối cho món chỉ có ở mùa đó. ---- */
/**
 * Việc tay: giỏ hội và chặng cưới có khi không xin hàng mà nhờ làm một việc. Đếm bằng sổ đếm chung (dem), tính từ lúc việc đó tới lượt.
 * lun: ném thần lùn, mua: gọi mưa, gat: gặt luống, tuyet: quét đống tuyết, bay: bày món, chup: chụp ảnh, khuay: khuấy vạc.
 */
export const VIEC_TAY = ['lun', 'mua', 'gat', 'tuyet', 'bay', 'chup', 'khuay'];
export const soTay = (s, k) => (k === 'gat' ? Object.keys(CROPS).reduce((n, c) => n + (s.dem?.[c] ?? 0), 0) : s.dem?.[k] ?? 0);
export const HOI = [
  { vi: 'Hội Hoa', mon: 'conghoa', gio: [
    [{ dau: 3 }, 'Ong tỉnh giấc rồi. Bọn tớ cần 3 rổ đậu để dụ chúng về dự hội.'], [{}, 'Thần lùn bứt hoa của hội về cài đầu. Ném giúp tớ 3 con, nhẹ tay thôi nhé.', ['lun', 3]], [{ lua: 4, banh: 1 }, 'Vòng đội đầu bện bằng lúa mì mới bền. Cho tớ 4 bó, thêm 1 ổ bánh để vừa bện vừa ăn.'], [{ banh: 2, sua: 2 }, 'Tối nay thử đèn. 2 ổ bánh với 2 bình sữa cho người leo thang nhé.'], [{ dau: 5, banhbi: 1 }, 'Mai mở hội! 5 rổ đậu với 1 bánh bí nữa là xong.']] },
  { vi: 'Hội Nắng', mon: 'duhe', gio: [
    [{ lua: 5 }, 'Nón rơm bán chạy lắm. Cậu cho tớ 5 bó lúa mì nhé.'], [{ sua: 3 }, 'Kem tan trước khi kịp bán. Cần thêm 3 bình sữa lạnh.'], [{ banh: 3 }, 'Đội Quidditch làng bên ghé chơi, ai cũng đòi bánh. 3 ổ là vừa.'], [{}, 'Sân hội nứt nẻ hết rồi. Cậu vẽ bùa gọi một trận mưa, tớ đứng dưới hứng.', ['mua', 1]], [{ banhbi: 2, sua: 2 }, 'Mai mở hội! 2 bánh bí với 2 bình sữa cho bàn giám khảo.']] },
  { vi: 'Hội Bí', mon: 'thapbi', gio: [
    [{ bi: 2 }, 'Thi khắc bí sắp bắt đầu mà chưa có bí. Cho tớ 2 quả tròn nhất.'], [{}, 'Mê cung rơm còn thiếu tường. Cậu gặt 5 luống gì cũng được, tớ chỉ xin phần rơm.', ['gat', 5]], [{ banhbi: 1, dau: 2 }, 'Ma trong nhà đòi nếm thử. 1 bánh bí với 2 rổ đậu, nó hứa không hú.'], [{ bi: 3, banh: 1 }, 'Thêm 3 quả bí để xếp tháp, với 1 ổ bánh cho người xếp.'], [{ banhbi: 3 }, 'Mai mở hội! 3 bánh bí đặt trên đỉnh bàn, đừng cho Ron biết.']] },
  { vi: 'Hội Tuyết', mon: 'caythong', gio: [
    [{ banh: 2 }, 'Người đi đốn thông đói meo. Cậu gửi 2 ổ bánh nóng nhé.'], [{ sua: 3 }, 'Ca cao cho cả làng cần 3 bình sữa. Tớ sẽ khuấy ngược chiều kim đồng hồ.'], [{}, 'Xe tuần lộc không có đường vào. Quét giúp tớ 6 đống tuyết trong sân nhé.', ['tuyet', 6]], [{ banhbi: 1, banh: 2 }, 'Tối nay treo quả châu. 1 bánh bí với 2 ổ bánh cho người giữ thang.'], [{ banhbi: 2, sua: 2 }, 'Mai mở hội! 2 bánh bí với 2 bình sữa, để phần ông già áo đỏ.']] },
];
export const QUA_GIO = [{ lai: 1, alt: { co: { hoa: 2 } } }, { bag: { lua: 3 }, co: { hoa: 2 } }, { co: { bon: 2 } }, { bag: { dau: 3 }, lai: 1, alt: { co: { hoa: 2 } } }, { co: { ghe: 1 } }];
/** Hội đang mở, null khi chưa xong chương một. con: số giỏ còn giao được trong hôm nay. */
export function hoiNay(s) {
  if (!daMo(s, 'hoi', s.hoi)) return null; const tuan = s.that ? Math.floor((s.that.ngay - 2) / 7) : -1 - Math.floor((s.day - 1) / SEASON_DAYS), nay = s.that ? s.that.ngay : s.day; if (s.hoi?.tuan !== tuan) s.hoi = { tuan, buoc: 0, ngay: nay, hom: 0, xong: s.hoi?.xong ?? 0 };
  if (s.hoi.ngay !== nay) { s.hoi.ngay = nay; s.hoi.hom = 0; } const h = HOI[vuCua(s)], het = s.hoi.buoc >= h.gio.length, [need, say, tay] = h.gio[Math.min(s.hoi.buoc, h.gio.length - 1)], viec = het ? null : tay ?? null;
  if (viec && s.hoi.vb !== s.hoi.buoc) { s.hoi.vb = s.hoi.buoc; s.hoi.dau = soTay(s, viec[0]); } // việc tay đếm từ lúc giỏ này tới lượt
  const g = QUA_GIO[Math.min(s.hoi.buoc, 4)], id = g.lai ? giongGan(s) : null, qua = { ...(g.bag ?? {}), ...(g.lai && !id ? g.alt : {}), ...(g.co ? { co: g.co } : {}), ...(id ? { giong: id } : {}) };
  return { ...h, buoc: s.hoi.buoc, tong: h.gio.length, het, need, say, viec, lam: viec ? Math.min(viec[1], soTay(s, viec[0]) - s.hoi.dau) : 0, qua, con: het ? 0 : (s.that ? 1 : 2) - s.hoi.hom };
}
export const duGio = (s) => { const h = hoiNay(s); return !!h && h.con > 0 && has(s, h.need) && (!h.viec || h.lam >= h.viec[1]); };
/** Giao một giỏ. mon: khóa món của mùa nếu đó là giỏ cuối. */
export function giaoGio(s) {
  if (!duGio(s)) return null; const h = hoiNay(s), { co, giong, ...bag } = h.qua; take(s, h.need); for (const [k, n] of Object.entries(bag)) s.bag[k] += n; for (const [k, n] of Object.entries(co ?? {})) s.co[k] = stock(s, k) + n; if (giong) tangPhan(s, giong);
  ghiXong(s, 'hoi'); s.hoi.buoc += 1; s.hoi.hom += 1; const mon = s.hoi.buoc >= h.tong ? h.mon : null; if (mon) { s.hoi.xong += 1; s.co[mon] = (s.co[mon] ?? 0) + 1; } return { qua: h.qua, mon, vi: h.vi };
}

/**
 * Sạp làng: suốt mùa hội, nông sản dư góp bao nhiêu cũng được, mỗi món một điểm. Đủ mốc thì cả làng gửi quà, không có Sickle.
 * Qua mùa thì đếm lại từ đầu. mon: món của mùa đó [khóa, số cái].
 */
export const SAP = [[15, { mon: 1 }], [40, { mon: 2 }], [80, { mon: 2 }], [130, { mon: 3 }], [200, { mon: 5 }]];
const MON_SAP = ['hoa', 'bon', 'bi', 'den'];
export const sapNay = (s) => { if (!hoiNay(s)) return null; const n = s.hoi.sap ?? 0, m = s.hoi.moc ?? 0; return { n, moc: m, ke: SAP[m] ?? null, mon: MON_SAP[vuCua(s)] }; };
export const nhanSap = (s) => Object.keys(CROPS).filter((k) => coMon(s, k));
/** Góp n món k vào sạp. Trả về số đã góp và quà vừa chạm mốc. */
export function gopSap(s, k, n) {
  const h = sapNay(s); if (!h || !nhanSap(s).includes(k)) return null; n = Math.min(n, s.bag[k]); if (!(n > 0)) return null; s.bag[k] -= n; s.hoi.sap = h.n + n; dem(s, 'sap', n); const qua = [];
  while (SAP[s.hoi.moc ?? 0] && s.hoi.sap >= SAP[s.hoi.moc ?? 0][0]) { const q = SAP[s.hoi.moc ?? 0][1]; s.hoi.moc = (s.hoi.moc ?? 0) + 1; s.co[h.mon] = stock(s, h.mon) + q.mon; qua.push({ mon: [h.mon, q.mon] }); }
  return { n, qua };
}

/* ---- mùa đông: quét tuyết, nặn người tuyết ----
   Mỗi sáng mùa Đông có sáu đống tuyết trong sân. Quét hết thì đủ nặn một phần người tuyết: thân, mình, rồi đầu. Hết mùa thì tan. */
export const DONG_TUYET = 6, NAN = 3;
export function tuyetNay(s) {
  if (!daMo(s, 'hoi', s.tuyet) || vuCua(s) !== 3) { if (s.tuyet) delete s.tuyet; return null; } const nay = s.that?.ngay ?? s.day, T = (s.tuyet ??= { ngay: 0, cho: [], quet: 0, cao: 0, khan: 0 }); if (T.ngay === nay) return T; T.ngay = nay; T.quet = 0; T.cho = [];
  const m = taken(s), L = []; for (let j = -5; j < 13; j++) for (let i = -12; i < 10; i++) if (datOk(s, i, j) && !m.has(`${i},${j}`)) L.push([((Math.imul((i + 40) * 73 + (j + 40) * 1741 + nay * 7919, 0x9e3779b1) >>> 0) % 9973) + (i < -9 || i > 7 || j > 9 ? 1e4 : 0), i, j]); // ưu tiên giữa sân: sát mép dưới thì khay hạt che mất, sát hai bên thì điện thoại không thấy
  for (const [, i, j] of L.sort((a, b) => a[0] - b[0])) { if (T.cho.length >= DONG_TUYET) break; if (T.cho.every(([a, b]) => Math.hypot(a - i, b - j) > 4)) T.cho.push([i, j]); } return T;
}
export const conTuyet = (s) => { const T = tuyetNay(s); return T ? T.cho.filter((_, q) => !(T.quet & (1 << q))).length : 0; };
/** Quét đống thứ q. Trả về null, hoặc { con, nan: phần người tuyết vừa nặn xong (1 tới 3), phan }. */
export function quetTuyet(s, q) {
  const T = tuyetNay(s); if (!T || !T.cho[q] || T.quet & (1 << q)) return null; T.quet |= 1 << q; dem(s, 'tuyet'); const con = conTuyet(s), ra = { con, nan: 0, phan: 0 }; if (con) return ra;
  ra.phan = 1; if (T.cao < NAN) { T.cao += 1; ra.nan = T.cao; if (T.cao === NAN) { s.co.den = stock(s, 'den') + 1; ra.mon = 'den'; } } s.bag.phan += ra.phan; return ra;
}
/** Đổi khăn cho người tuyết đã nặn xong, lần lượt bốn màu của bốn Nhà. */
export function doiKhan(s) { if (s.tuyet?.cao !== NAN) return false; s.tuyet.khan = ((s.tuyet.khan ?? 0) + 1) % 4; return true; }

/** Mỗi việc đã sửa đều có món của nó trong trại: đặt ở ô trống gần chỗ quen, hết chỗ thì nằm trong khay Xây. */
export function bayNang(s) {
  for (const [k, n] of Object.entries(NANG)) { if (!bac(s, k) || stock(s, n.mon) || s.do.some((o) => o.k === n.mon)) continue; if (!datGan(s, n.mon, n.canh)) s.co[n.mon] = 1; }
}
/** Sổ đếm trong ngày: số đơn đã giao, số thần lùn đã được trả công. */
export function soNgay(s) { const n = s.that ? s.that.ngay : s.day; if (s.hom?.ngay !== n) s.hom = { ngay: n, don: 0, lun: 0 }; return s.hom; }
export const UOM_PHAN = 4, UOM_NGAY = 3;
export const conUom = (s) => Math.max(0, UOM_NGAY - (soNgay(s).uom ?? 0));
/** Bác Molly ươm hoa khi dư phân: 4 phân đổi 1 bồn hoa vào khay Xây, tối đa 3 lần mỗi ngày. */
export function uomHoa(s) { if (s.bag.phan < UOM_PHAN || !conUom(s)) return false; s.bag.phan -= UOM_PHAN; soNgay(s).uom = (s.hom.uom ?? 0) + 1; s.co.bon = stock(s, 'bon') + 1; return true; }
/** Tiền thật trả cho một đơn lúc này. Đơn của cốt truyện trả đúng giá đã ghi. */
export const tien = (s, o) => (o.id ? o.xu : Math.round((o.xu * (1 + 0.05 * bac(s, 'cu')) * phanNay(s)) / 5) * 5);

/**
 * Món xây được. w x d: số ô chiếm. gia: giá mua, bán lại đủ giá. xoay: xoay được.
 * nha: công trình có sẵn, dời được chứ không bán. giup: giúp các luống ở gần (trong tầm GAN).
 */
export const GAN = 3.35;
export const ITEMS = {
  luong: { vi: 'Luống đất', w: 4, d: 4, gia: 160 },
  gieng: { vi: 'Giếng', w: 2, d: 2, gia: 180, giup: 'Luống ở gần lâu khô gấp đôi' },
  tong: { vi: 'Tổ ong', w: 2, d: 1, gia: 140, xoay: true, giup: 'Đậu, bí, mận, hoa ở gần được thêm 1' },
  bunhin: { vi: 'Bù nhìn', w: 2, d: 1, gia: 100, giup: 'Lúa mì ở gần được thêm 1' },
  den: { vi: 'Đèn bão', w: 1, d: 1, gia: 80, xoay: true, giup: 'Luống ở gần không dính sương giá' },
  cay: { vi: 'Cây táo', w: 2, d: 2, gia: 120 },
  rao: { vi: 'Hàng rào', w: 2, d: 1, gia: 16, xoay: true },
  da: { vi: 'Đường đá', w: 1, d: 1, gia: 8, xoay: true },
  hoa: { vi: 'Bụi hoa', w: 1, d: 1, gia: 32 },
  bon: { vi: 'Bồn hoa', w: 1, d: 1, gia: 40 },
  ghe: { vi: 'Ghế gỗ', w: 2, d: 1, gia: 60, xoay: true },
  minphale: { vi: 'Tượng mìn pha lê', w: 4, d: 4, gia: 0, xoay: true, ky: 'rieng', nhu: 'den', giup: 'Vật phẩm độc quyền — sáng rực như đèn bão, luống ở gần không dính sương giá' },
  bi: { vi: 'Bí khắc đèn', w: 2, d: 1, gia: 50, xoay: true },
  xebi: { vi: 'Xe bí', w: 3, d: 2, gia: 160 },
  goc: { vi: 'Gốc chẻ củi', w: 2, d: 2, gia: 40, xoay: true },
  coden: { vi: 'Cột đèn Muggle', w: 1, d: 1, gia: 0, xoay: true, ky: 'screw_jam', nhu: 'den', giup: 'Sáng như đèn bão: luống ở gần không dính sương giá' },
  quanco: { vi: 'Quân mã đá', w: 2, d: 2, gia: 0, xoay: true, ky: 'hogwarts_conquest' },
  tunho: { vi: 'Tủ trang sức', w: 2, d: 1, gia: 0, ky: 'block_blast' },
  bunhin2: { vi: 'Bù nhìn đội nồi', w: 2, d: 1, gia: 0, ky: 'pvz', nhu: 'bunhin', giup: 'Canh như bù nhìn: lúa mì ở gần được thêm 1' },
  kinhlup: { vi: 'Kính lúp khổng lồ', w: 2, d: 1, gia: 0, ky: 'spot_diff', nhu: 'bunhin', giup: 'Soi kỹ từng bông: lúa mì ở gần được thêm 1' },
  dongho: { vi: 'Đồng hồ mặt trời', w: 1, d: 1, gia: 0, ky: 'sudoku', nhu: 'gieng', giup: 'Nhắc đúng giờ tưới: luống ở gần lâu khô gấp đôi' },
  otrung: { vi: 'Ổ trứng rồng', w: 2, d: 2, gia: 0, xoay: true, ky: 'blocks', nhu: 'tong', giup: 'Ấm đất: đậu, bí, mận, hoa ở gần được thêm 1' },
  kegiavi: { vi: 'Kệ gia vị', w: 2, d: 1, gia: 0, xoay: true, ky: 'goods_sort' },
  bando: { vi: 'Bản Đồ Đạo Tặc', w: 2, d: 1, gia: 0, xoay: true, ky: 'minesweeper' },
  beca: { vi: 'Bồn cá Plimpy', w: 2, d: 2, gia: 0, xoay: true, ky: 'fish_shooter' },
  odenmau: { vi: 'Lồng đèn kính màu', w: 1, d: 1, gia: 0, xoay: true, ky: 'magic_coloring', nhu: 'den', giup: 'Sáng như đèn bão: luống ở gần không dính sương giá' },
  bien: { vi: 'Biển trại cũ', w: 3, d: 1, gia: 0, xoay: true, ky: 'cu' },
  kebanh: { vi: 'Kệ bánh', w: 3, d: 1, gia: 0, xoay: true, ky: 'nang' },
  bomnuoc: { vi: 'Bơm nước', w: 2, d: 2, gia: 0, xoay: true, ky: 'nang' },
  khomco: { vi: 'Máng cỏ', w: 3, d: 1, gia: 0, xoay: true, ky: 'nang' },
  uphan: { vi: 'Thùng ủ', w: 2, d: 2, gia: 0, xoay: true, ky: 'nang' },
  tuhat: { vi: 'Tủ hạt giống', w: 2, d: 1, gia: 0, xoay: true, ky: 'nang' },
  chuongcu: { vi: 'Chuồng cú', w: 2, d: 2, gia: 0, xoay: true, ky: 'nang' },
  dentroi: { vi: 'Cây đèn trời', w: 2, d: 2, gia: 0, ky: 'truyen', nhu: 'den', giup: 'Đèn giấy sáng cả đêm: luống ở gần không dính sương giá' },
  bigiai: { vi: 'Quả bí giải nhất', w: 2, d: 2, gia: 0, xoay: true, ky: 'can' },
  phaohoa: { vi: 'Hộp pháo hoa Weasley', w: 2, d: 1, gia: 0, xoay: true, ky: 'sao' },
  conghoa: { vi: 'Cổng hoa Hội Xuân', w: 3, d: 1, gia: 0, xoay: true, ky: 'hoi' },
  duhe: { vi: 'Quầy nước Hội Nắng', w: 2, d: 2, gia: 0, xoay: true, ky: 'hoi' },
  thapbi: { vi: 'Tháp bí Hội Thu', w: 2, d: 2, gia: 0, xoay: true, ky: 'hoi', nhu: 'den', giup: 'Bí khắc cháy cả đêm: luống ở gần không dính sương giá' },
  caythong: { vi: 'Cây thông Hội Đông', w: 2, d: 2, gia: 0, xoay: true, ky: 'hoi', nhu: 'den', giup: 'Đèn trên cây giữ ấm: luống ở gần không dính sương giá' },
  lo: { vi: 'Lò gạch', w: 4, d: 3, nha: true },
  ga: { vi: 'Chuồng gà', w: 4, d: 3, nha: true },
  chuong: { vi: 'Chuồng bò', w: 6, d: 4, nha: true },
  kho: { vi: 'Nhà kho', w: 5, d: 4, nha: true },
  vac: { vi: 'Vạc của Hermione', w: 2, d: 2, nha: true },
  cupnha: { vi: 'Đồng hồ cát Cúp Nhà', w: 3, d: 1, nha: true, xoay: true },
  raotrang: { vi: 'Rào trắng', w: 2, d: 1, gia: 30, xoay: true, cap: 3 },
  dagach: { vi: 'Đường gạch', w: 1, d: 1, gia: 14, xoay: true, cap: 7 },
  thungthu: { vi: 'Hộp thư cú', w: 1, d: 1, gia: 0, xoay: true, ky: 'xe' },
  chongchong: { vi: 'Chong chóng gió', w: 1, d: 1, gia: 0, xoay: true, ky: 'xe' },
  boncham: { vi: 'Bồn tắm chim', w: 1, d: 1, gia: 0, ky: 'xe' },
  tuonglun: { vi: 'Tượng thần lùn', w: 1, d: 1, gia: 0, xoay: true, ky: 'xe' },
  giachoi: { vi: 'Giá chổi bay', w: 2, d: 1, gia: 0, xoay: true, ky: 'xe' },
  banan: { vi: 'Bàn ăn ngoài vườn', w: 3, d: 2, gia: 0, xoay: true, ky: 'xe' },
  xichdu: { vi: 'Xích đu giàn hoa', w: 3, d: 2, gia: 0, xoay: true, ky: 'xe' },
  leutrai: { vi: 'Lều cắm trại', w: 4, d: 3, gia: 0, xoay: true, ky: 'xe', nhu: 'den', giup: 'Trong lều thắp đèn cả đêm: luống ở gần không dính sương giá' },
  leucuoi: { vi: 'Lều cưới', w: 5, d: 4, gia: 0, xoay: true, ky: 'cuoi', nhu: 'den', giup: 'Đèn trong lều thắp cả đêm: luống ở gần không dính sương giá' },
  sannhay: { vi: 'Sàn nhảy', w: 4, d: 4, gia: 0, ky: 'cuoi', giup: 'Tối tới có người nhảy ở đây' },
  banhcuoi: { vi: 'Bánh cưới', w: 2, d: 2, gia: 0, ky: 'cuoi' },
  dongho10: { vi: 'Đồng hồ ngoài sân', w: 2, d: 1, gia: 0, xoay: true, ky: 'cuoi', giup: 'Mười một kim, có một kim khắc tên bạn' },
  giaanh: { vi: 'Giá ảnh', w: 2, d: 1, gia: 0, xoay: true, ky: 'anh', giup: 'Treo tấm ảnh đẹp nhất của trại' },
  mayanh: { vi: 'Máy ảnh chân gỗ', w: 1, d: 1, gia: 0, xoay: true, ky: 'anh', giup: 'Chạm vào là cầm máy ra chụp' },
  lofloo: { vi: 'Lò sưởi Floo', w: 4, d: 2, gia: 0, xoay: true, ky: 'floo', nhu: 'den', giup: 'Chạm vào là sang thăm trại bạn bè' },
  kehat: { vi: 'Kệ hạt giống', w: 2, d: 1, gia: 0, xoay: true, ky: 'giong', giup: 'Chạm vào là mở sổ giống lạ' },
  bunhinhoa: { vi: 'Bù nhìn cài hoa', w: 1, d: 1, gia: 0, xoay: true, ky: 'giong', nhu: 'bunhin', giup: 'Giữ ruộng như bù nhìn thường, mà chim lại thích' },
  ...Object.fromEntries(Object.entries(dsGiong()).map(([id, [, , ten]]) => [`chau_${id}`, { vi: `Chậu ${ten.replace(/^./, (c) => c.toLowerCase())}`, w: 1, d: 1, gia: 0, ky: 'chau' }])),
  /* đồ Tết: quà mốc Lộc và quà của truyện Tết (tet.js), chỉ để bày, không giúp luống */
  neu: { vi: 'Cây nêu', w: 1, d: 1, gia: 0, xoay: true, ky: 'tet' },
  canhdao: { vi: 'Cành đào của cô Mai', w: 1, d: 1, gia: 0, xoay: true, ky: 'tet', giup: 'Tết nào cũng nở hoa' },
  dentet: { vi: 'Đèn lồng đỏ', w: 1, d: 1, gia: 0, xoay: true, ky: 'tet' },
  quat: { vi: 'Chậu quất', w: 1, d: 1, gia: 0, xoay: true, ky: 'tet' },
  caudoi: { vi: 'Cổng câu đối', w: 3, d: 1, gia: 0, xoay: true, ky: 'tet' },
  nguqua: { vi: 'Mâm ngũ quả', w: 2, d: 1, gia: 0, xoay: true, ky: 'tet' },
  noibanh: { vi: 'Nồi bánh chưng', w: 2, d: 2, gia: 0, xoay: true, ky: 'tet' },
  tuongde: { vi: 'Tượng dê năm Mùi', w: 2, d: 2, gia: 0, xoay: true, ky: 'tet' },
  congden: { vi: 'Cổng đèn lồng', w: 3, d: 1, gia: 0, xoay: true, ky: 'tet' },
  banhchung: { vi: 'Đĩa bánh chưng', w: 1, d: 1, gia: 0, xoay: true, ky: 'tet' },
  /* đồ làng Hogsmeade: quà của chương năm và của hai người viết thư (hogluat.js), chỉ để bày */
  hopthu: { vi: 'Hộp thư Hogsmeade', w: 1, d: 1, gia: 0, xoay: true, ky: 'hog' },
  thungbia: { vi: 'Thùng bia bơ', w: 1, d: 1, gia: 0, xoay: true, ky: 'hog' },
  denbuucuc: { vi: 'Đèn bưu cục', w: 1, d: 1, gia: 0, xoay: true, ky: 'hog' },
  ghemuriel: { vi: 'Ghế bành của dì Muriel', w: 2, d: 2, gia: 0, xoay: true, ky: 'hog' },
  dengiay: { vi: 'Đèn giấy kiểu Pháp', w: 1, d: 1, gia: 0, xoay: true, ky: 'hog' },
  /* đồ sơn lại từ mẫu có sẵn. goc: mẫu gốc, mau: màu sơn (dogion.js). ky 'hog' là quà của truyện làng và thư, 'xuong' là đồ giỡn đóng ở nhà kho (bepluat.js) */
  ...Object.fromEntries([
    ['densach', 'Đèn đọc sách', 1, 1, 'den', '#6fc08a'], ['kekeo', 'Kệ kẹo Công tước Mật', 3, 1, 'kebanh', '#f3a0c4'], ['phaotim', 'Pháo khai trương', 2, 1, 'phaohoa', '#a77be0'], ['muvui', 'Lồng đèn khai trương', 1, 1, 'odenmau', '#d85fb4'],
    ['leurong', 'Lều canh rồng', 4, 3, 'leutrai', '#8aa566'], ['trungda', 'Ổ trứng đá', 2, 2, 'otrung', '#b7aecb'], ['gheban', 'Ghế khán đài', 2, 1, 'ghe', '#d8574a'], ['congco', 'Cổng cờ trận cầu', 3, 1, 'conghoa', '#e3a83c'],
    ['denga', 'Đèn hiệu nhà ga', 1, 1, 'coden', '#d95f45'], ['dongholang', 'Đồng hồ Ở làng', 2, 1, 'dongho10', '#5fae9e'], ['bepkeo', 'Kệ gia vị Ba Cây Chổi', 2, 1, 'kegiavi', '#7fae6a'],
    ['chongbay', 'Chong chóng mận bay', 1, 1, 'chongchong', '#9a6ad0'], ['bonngay', 'Bồn cây biết ngáy', 1, 1, 'bon', '#8cc06a'], ['trungrong', 'Ngựa đá Romania', 2, 2, 'quanco', '#8fb39a'], ['maivang', 'Cành mai vàng', 1, 1, 'canhdao', '#f2cf4a'],
  ].map(([k, vi, w, d, goc, mau]) => [k, { vi, w, d, gia: 0, ...(goc === 'bon' ? {} : { xoay: true }), ky: 'hog', goc, mau }])),
  ...Object.fromEntries([
    ['gx_bunhin', 'Bù nhìn nhảy múa', 2, 1, 'bunhin', '#b57ad6'], ['gx_rao', 'Rào gợn sóng', 2, 1, 'raotrang', '#8fd0ea'], ['gx_bon', 'Bồn hoa phun phấn', 1, 1, 'bon', '#f0b2de'], ['gx_den', 'Đèn đổi màu', 1, 1, 'den', '#e8d25a'],
    ['gx_ghe', 'Ghế biết kêu', 2, 1, 'ghe', '#93c45a'], ['gx_bi', 'Bí biết cười', 2, 1, 'bi', '#b48ae2'], ['gx_chong', 'Chong chóng chóng mặt', 1, 1, 'chongchong', '#48c0b0'], ['gx_lun', 'Thần lùn nhún nhảy', 1, 1, 'tuonglun', '#6aa6e4'],
    ['gx_gach', 'Gạch kẹo', 1, 1, 'dagach', '#f2a4c2'], ['gx_phao', 'Hộp pháo giấy', 2, 1, 'phaohoa', '#58b898'], ['gx_chim', 'Bồn tắm bong bóng', 1, 1, 'boncham', '#96d4f2'], ['gx_thu', 'Hộp thư biết cãi', 1, 1, 'thungthu', '#e59a58'],
  ].map(([k, vi, w, d, goc, mau]) => [k, { vi, w, d, gia: 0, ...(/^b(on|unhin|oncham)$/.test(goc) ? {} : { xoay: true }), ky: 'xuong', goc, mau }])),
  cotco: { vi: 'Cột cờ trại', w: 2, d: 2, gia: 0, ky: 'cap', giup: 'Lá cờ của riêng trại bạn, bạn bè ghé thăm sẽ thấy' },
  vong: { vi: 'Võng ngủ trưa', w: 4, d: 2, gia: 0, xoay: true, ky: 'cap', giup: 'Chạm vào xem hôm nay ai ngủ quên' },
  daiphun: { vi: 'Đài phun Snitch', w: 3, d: 3, gia: 0, ky: 'cap', nhu: 'gieng', giup: 'Hơi nước mát: luống ở gần lâu khô gấp đôi' },
  kinhthienvan: { vi: 'Kính thiên văn', w: 2, d: 2, gia: 0, ky: 'cap', giup: 'Mỗi đêm ngắm được một chòm sao' },
  phuonghoang: { vi: 'Phượng hoàng', w: 2, d: 2, gia: 0, ky: 'cap', nhu: 'den', giup: 'Lông ấm cả đêm: luống ở gần không dính sương giá' },
  cupvang: { vi: 'Cúp vàng Hang Sóc', w: 2, d: 2, gia: 0, ky: 'cap', giup: 'Khắc lại những gì bạn đã làm được ở trại' },
  chuongcuu: { vi: 'Bãi cừu', w: 6, d: 5, nha: true },
  que: { vi: 'Ghế đan của bác Molly', w: 2, d: 2, nha: true },
  coixay: { vi: 'Cối xay gió', w: 4, d: 4, nha: true },
  nhakinh: { vi: 'Nhà kính số Ba', w: 6, d: 4, nha: true },
  sanbong: { vi: 'Sân Quidditch', w: 7, d: 6, nha: true },
  /* nhà mua ở cửa hàng Hẻm Xéo: chỉ để đẹp, không giúp gì thêm. mot: mỗi trại một căn. dan: lời giới thiệu */
  choitra: { vi: 'Chòi trà', w: 4, d: 4, gia: 15_000, xoay: true, cap: 5, mot: true, dan: 'Chòi tám cạnh mái hồng, trên nóc là ấm trà to, bên trong bày sẵn bánh ngọt' },
  thapcu: { vi: 'Tháp cú', w: 3, d: 3, gia: 25_000, xoay: true, cap: 9, mot: true, dan: 'Tháp đá cao có mấy ô cửa cho cú đậu nghỉ' },
  nhacay: { vi: 'Nhà trên cây', w: 4, d: 4, gia: 40_000, xoay: true, cap: 13, mot: true, dan: 'Căn nhà gỗ trên chạc sồi, có thang dây và đèn lồng' },
  nhahagrid: { vi: 'Nhà gỗ của bác Hagrid', w: 5, d: 4, gia: 60_000, xoay: true, cap: 18, mot: true, dan: 'Hai gian tám cạnh, ống khói đá, bí to để trước cửa' },
  tiemweasley: { vi: 'Tiệm của Fred và George', w: 5, d: 4, gia: 90_000, xoay: true, cap: 24, mot: true, dan: 'Hai ô kính đầy pháo và thuốc giỡn, trên nóc có chiếc mũ biết cười' },
  hangsoc: { vi: 'Hang Sóc', w: 12, d: 7, nha: true, dan: 'Hang Sóc: sân trước và cả nhà dời theo' },
  xebay: { vi: 'Chỗ đậu xe bay', w: 5, d: 2, nha: true, dan: 'Chỗ đậu xe bay: bác Arthur dời theo' },
};
/** Phần đặc của món, tính từ ô góc: [cột đầu, cột cuối, hàng đầu, hàng cuối]. Quanh thân nhà và cạnh xe bay còn chỗ cho người đi. */
const DAC = { hangsoc: [1, 10, 0, 5], xebay: [0, 2, 0, 1] };
/** Các ô người không đi xuyên qua được và cỏ không mọc. */
export const oDac = (k, o) => { const L = cells(ITEMS[k], o), d = DAC[k]; return d ? L.filter(([i, j]) => i - o.i >= d[0] && i - o.i <= d[1] && j - o.j >= d[2] && j - o.j <= d[3]) : L; };
/** Sân trước nhà: ba hàng ô ngay trước cửa, để trống cho cả nhà đứng. */
export const sanNha = (o) => cells({ w: ITEMS.hangsoc.w, d: 3 }, { i: o.i, j: o.j + ITEMS.hangsoc.d, r: 0 });
/** Chỗ ban đầu của nhà và xe bay. */
export const CHO_DAU = { hangsoc: [-4, -20], xebay: [-10, -15] };
/** Món phải lên cấp mới mua được. cap.js đặt hàm này để hai tệp khỏi gọi vòng nhau lúc nạp. */
let duCap = () => true; export const datDuCap = (f) => { duCap = f; };
/** hogluat.js đăng ký: trả lại quà của làng khi mở trại (nhập thẳng từ đây thì thành vòng nhập). */
let traTang = () => {}; export const datTraTang = (f) => { traTang = f; };
/** Đất nhà mười hai luống, mỗi khu đất mở thêm được hai luống nữa. MAX_PLOTS: nhiều nhất có thể, để dựng hình. */
export const LUONG_NHA = 12, LUONG_KHU = 2, maxLuong = (s) => LUONG_NHA + LUONG_KHU * Math.min(4, s.khu?.length ?? 0);
/** Liềm sắc dần: gặt đủ chừng này luống thì mỗi đường quét rộng thêm một nấc. Chỉ đỡ mỏi tay, không thêm nông sản. */
export const LIEM = [100, 400, 1200], bacLiem = (s) => LIEM.filter((n) => soTay(s, 'gat') >= n).length, tamLiem = (s) => 1 + 0.28 * bacLiem(s);
/** SO_O: số ô của cả bản đồ. Đồ bày không giới hạn số món, hết đất mới thôi; máy chủ dùng số này để chặn bản lưu bịa. */
export const MAX_PLOTS = LUONG_NHA + LUONG_KHU * 4, SO_O = (I1 - I0 + 1) * (J1 - J0 + 1);
/** Món lớn đang ở bậc mấy (xem cap.js). */
export const bacLon = (s, k) => s.lon?.[k]?.bac ?? 0;
/** Luống nằm sát nhà kính: tính tới mép nhà vì nhà kính dài. */
export const GAN_KINH = 4.6;
export const trongKinh = (s, p, n = 1) => bacLon(s, 'nhakinh') >= n && near(s, p, 'nhakinh', GAN_KINH);

/** Đồng hồ chín kim nhà Weasley: ai đang ở đâu. */
export const NHA9 = [
  ['molly', 'Molly'], ['arthur', 'Arthur'], ['bill', 'Bill'], ['charlie', 'Charlie'], ['percy', 'Percy'], ['fred', 'Fred'], ['george', 'George'], ['ron', 'Ron'], ['ginny', 'Ginny'],
];
export const CHO = ['Ở nhà', 'Đang về', 'Đi làm', 'Đi học', 'Đi xa', 'Lạc đường', 'Đang quậy', 'Đói bụng', 'Nguy to'];
export const O_NHA = 0, DANG_VE = 1, DI_LAM = 2, DI_XA = 4, LAC = 5, QUAY = 6, DOI = 7;

/** Chương một gồm sáu việc đầu; xong là trại vào nhịp thật và mở Cúp Nhà. */
export const CHUONG1 = 6, CHUONG2 = 13;
/**
 * Chương hai mở dần: mỗi việc của cốt truyện chỉ thêm một hai thứ mới, để không dồn cả chục thứ vào vài phút đầu. Số là việc thứ mấy (s.story).
 * Mỗi việc chỉ mở một thứ, có thẻ giới thiệu riêng (GIOI trong main.js). Chương hai chỉ mở phần lõi của trại, phần vui thêm để sang chương ba (chủ game quyết 2026-12-31).
 * luong: bác Arthur nhắc cày thêm. so: Sổ trại và cấp. nang: sửa sang nhà. homnay: ba việc và lời nhờ sáng nay. vun: vun gốc. hoi: hội mùa, sạp làng, tuyết. can: hội cân. anh: máy ảnh. floo: lò sưởi thăm bạn.
 * Trại đã có thứ đó từ trước thì vẫn giữ.
 */
export const MO_DAN = { luong: 7, tet: 7, so: 8, nang: 9, homnay: 10, vun: 11, hoi: 14, can: 16, anh: 17, floo: 18 };
export const nangMo = (s) => s.story >= MO_DAN.nang || Object.values(s.nang ?? {}).some(Boolean);
export const daMo = (s, k, co = false) => s.story >= MO_DAN[k] || (s.story >= CHUONG1 && !!co);
/** Kho đã có chừng này bao phân thì quà phân được đổi thành món bày sân. Trả về { bag } hoặc { co }. */
export const DU_PHAN = 6;
export const quaPhan = (s, n, thay) => (s.bag.phan >= DU_PHAN ? { co: thay } : { bag: { phan: n } });
export function nhanQua(s, q) { for (const [k, n] of Object.entries(q.bag ?? {})) s.bag[k] += n; for (const [k, n] of Object.entries(q.co ?? {})) { s.co ??= {}; s.co[k] = stock(s, k) + n; } return q; }
export const tenQua = (q) => [...Object.entries(q.bag ?? {}).map(([k, n]) => `${n} ${GOODS[k]}`), ...Object.entries(q.co ?? {}).map(([k, n]) => `${n} ${tenNho(k)}`)].join(' và ');
/**
 * Chương một: đưa Ron về. Chương hai: năm kim còn lại. need: hàng phải giao. viec: việc phải làm [loại, số lần].
 * Loại việc: mua (gọi mưa), den (đặt đèn), lun (ném thần lùn), gat (gặt luống bất kỳ), xay (bày thêm món). kho: món tặng kèm khi nhận việc.
 * stage: nhà đổi khác tới đâu khi xong. kim: kim đồng hồ quay sau khi xong. Mỗi lời nói tối đa hai câu.
 */
export const STORY = [
  { id: 'bep', who: 'molly', need: { lua: 6 }, xu: 160, stage: 1, kim: { arthur: DANG_VE },
    say: 'Bếp nguội thì chẳng ai muốn về. Cháu gặt giúp bác 6 bó lúa mì để nhóm lửa nhé.' },
  { id: 'arthur', who: 'molly', need: { banh: 2, dau: 2 }, phan: 2, xu: 240, stage: 2, kim: { arthur: O_NHA, ron: LAC },
    say: 'Kim của bác Arthur đang trỏ Đang về kìa! Nướng 2 ổ bánh mì, hái 2 rổ đậu, ông ấy ngửi mùi mà lái cho nhanh.' },
  { id: 'mua', who: 'arthur', need: {}, viec: ['mua', 1], xu: 100, stage: 2,
    say: 'Nắng gắt quá, luống nào cũng khát. Bấm vào đũa phép, bác dạy cháu bùa gọi mưa.' },
  { id: 'den', who: 'molly', need: {}, viec: ['den', 2], xu: 100, stage: 2, kim: { ron: DANG_VE },
    say: 'Kim của Ron trỏ Lạc đường, mà trời sắp tối rồi. Cháu dựng 2 cây đèn cho nó thấy lối về nhé.' },
  { id: 'ron', who: 'molly', need: { banhbi: 1, sua: 1 }, xu: 320, stage: 3, kim: { ron: O_NHA, ginny: DANG_VE },
    say: 'Thằng bé đi đường chắc đói lả. Cho bác 1 cái bánh bí nóng với 1 bình sữa.' },
  { id: 'tiec', who: 'molly', need: { banhbi: 2, dau: 3 }, xu: 480, stage: 4, kim: { ginny: O_NHA, fred: QUAY, george: QUAY },
    say: 'Ginny cũng đang về, dắt theo cả đám bạn. Cho bác 2 cái bánh bí với 3 rổ đậu để mở tiệc.' },
  { id: 'fred', who: 'molly', need: {}, viec: ['lun', 5], xu: 180, stage: 4, kim: { fred: O_NHA },
    say: 'Từ đêm qua thần lùn kéo về đông lạ thường. Cháu ném giúp bác 5 con, bác ngờ có bàn tay của hai đứa kia.' },
  { id: 'george', who: 'fred', need: { banhbi: 2, sua: 1 }, xu: 360, stage: 4, kim: { george: O_NHA, percy: DI_LAM },
    say: 'George dính keo trên nóc kho, gỡ mãi không ra. Nó thề ngửi thấy 2 cái bánh bí với 1 bình sữa là tự bong ngay.' },
  { id: 'thu', who: 'molly', need: { banh: 3, sua: 2 }, xu: 340, stage: 4, kim: { percy: DANG_VE },
    say: 'Percy cãi nhau với bố rồi bỏ đi, lâu lắm không viết về. Bác gửi nó 3 ổ bánh mì với 2 bình sữa, kèm một lá thư.' },
  { id: 'percy', who: 'arthur', need: {}, viec: ['gat', 6], xu: 360, stage: 4, kim: { percy: O_NHA, charlie: DANG_VE },
    say: 'Percy đứng ở đầu dốc từ sáng, ngại chưa dám vào. Mình gặt 6 luống cho sân rộn ràng, nó sẽ có cớ xuống giúp.' },
  { id: 'charlie', who: 'hagrid', need: { bi: 3, sua: 2 }, xu: 520, stage: 4, kim: { charlie: O_NHA, bill: DANG_VE },
    say: 'Charlie đang bay về với một bé rồng sổ mũi. Nó chỉ chịu ăn bí hấp sữa, cháu kiếm giúp 3 quả bí với 2 bình sữa nhé.' },
  { id: 'bill', who: 'molly', need: {}, viec: ['xay', 3], kho: { bon: 1, ghe: 1, bi: 1 }, xu: 320, stage: 5, kim: { bill: O_NHA },
    say: 'Bill về tới nơi rồi, mang theo món quà bọc kín lắm. Cháu bày thêm 3 món cho sân đẹp mặt, trong kho bác có sẵn đấy.' },
  { id: 'canha', who: 'molly', need: { banhbi: 2, banh: 4, dau: 4, sua: 2 }, xu: 1280, stage: 5, kim: {},
    say: 'Tối nay lần đầu đủ chín người. Cho bác 2 bánh bí, 4 ổ bánh mì, 4 rổ đậu với 2 bình sữa, bác nấu một bữa nhớ đời.' },
  /* chương ba: cả nhà giấu bác Molly chuẩn bị sinh nhật. vac: dựng vạc khi nhận việc. */
  { id: 'trung', who: 'ginny', need: { trung: 4 }, xu: 240, stage: 5,
    say: 'Suỵt, sắp tới sinh nhật mẹ rồi! Làm bánh phải có 4 quả trứng, mà cô gà Dậu chỉ đẻ khi được ăn lúa mì.' },
  { id: 'man', who: 'luna', need: { man: 3 }, xu: 320, stage: 5,
    say: 'Đèn trời thì phải có thứ gì kéo nó lên. Tớ mang hạt mận bay sang đây, cậu trồng lấy 3 chùm nhé, hái là chúng bay đấy.' },
  { id: 'tao', who: 'ron', need: { banhtao: 1, tao: 4 }, xu: 340, stage: 5,
    say: 'Mẹ thích nhất bánh táo. Cậu hái thêm 4 quả táo, nướng trước 1 cái, tớ xung phong nếm thử cho chắc.' },
  { id: 'ken', who: 'fred', need: { ken: 4 }, xu: 330, stage: 5,
    say: 'Tiệc mà không có nhạc thì là họp gia đình. Trồng cho bọn tớ 4 bó hoa kèn, quét tay qua là chúng tự thổi.' },
  { id: 'vac', who: 'hermione', need: { keo: 1, nuoc: 1 }, vac: 1, xu: 400, stage: 5,
    say: 'Tớ dựng cái vạc cạnh lò rồi, đúng từng bước trong sách. Cậu nấu thử 1 mẻ kẹo kèn với 1 bình nước mận bay nhé?' },
  { id: 'nhay', who: 'hagrid', need: { nhay: 2, sup: 1 }, xu: 440, stage: 5,
    say: 'Củ nhảy bác đào ở rìa rừng, nấu súp thì ấm tới gót chân. Cho bác 2 củ với 1 bát súp, nhớ giữ cho chặt.' },
  { id: 'sinhnhat', who: 'percy', need: { banhtao: 2, keo: 2, nuoc: 1, trung: 4 }, mon: 'dentroi', xu: 1400, stage: 5,
    say: 'Mục cuối của kế hoạch: 2 bánh táo, 2 kẹo kèn, 1 nước mận bay, 4 trứng cho bánh kem. Tôi canh cửa, mẹ chưa biết gì đâu.' },
];

/**
 * Giá từng món khi tính tiền đơn: cây lâu lớn thì đắt hơn, món nấu luôn đắt hơn đồ đem nấu. Giá đơn suy ra từ đây, không nhập tay.
 * Cân lại 2027-01-01 theo giờ chờ đã rút (chủ game duyệt, số đo ở docs/de-xuat-kinh-te-2027-01.md): giá cây = 11 × (số phút chín ở nhịp giờ thật)^0,6,
 * dâu tây tính theo một lượt hái; sữa = đậu + 20; trứng = (lúa + 14) / 2; món nấu = nguyên liệu + công như cũ (bánh 16, bánh táo 19, áo len 34, món vạc 14).
 * Trước đó lúa mì lời gấp 12,5 lần nhân sâm trên cùng một luống, nay còn 5,2 lần; Sickle mỗi ngày của từng kiểu người chơi gần như giữ nguyên.
 * Đổi giờ chín của cây thì tính lại bảng này bằng công thức trên rồi đo lại bằng thu/thunhap.mjs và thu/daihan.mjs.
 */
export const GIA = { lua: 11, dau: 41, bi: 76, man: 49, ken: 21, nhay: 62, dautay: 30, sam: 128, sua: 61, trung: 12, tao: 14, len: 34, banh: 38, banhbi: 164, banhtao: 70, aolen: 136, keo: 117, nuoc: 126, sup: 179 };
export const NEN_DON = 38, DON_MAX = 500;
export const giaDon = (need) => Math.min(DON_MAX, Math.round((NEN_DON + Object.entries(need).reduce((n, [k, q]) => n + GIA[k] * q, 0)) / 10) * 10);
/* Đơn lớn dần: từ cấp 8, một phần đơn cú xin thêm một món nhiều công ("cả mâm"), cấp càng cao càng hay gặp và càng nhiều. Món thêm trả hơn giá thường vì tốn nhiều công, và giao đẹp thì được hai tim (than.js). Đo 24 hạt giống bằng thu/daihan.mjs: Sickle mỗi ngày không tăng. */
export const MAM_TU = 8, TY_MAM = 1.6;
const MON_MAM = ['banhbi', 'banhtao', 'sup', 'nuoc', 'keo', 'aolen', 'sam', 'dautay', 'len', 'nhay', 'trung', 'banh', 'sua'];
/** Cấp dùng để chọn đơn: cấp đã nhận quà, hoặc cấp mang từ trại cũ sang. */
export const capDon = (s) => Math.max(0, ...[s.capNhan, s.capGiu, s.cu?.cap].map((n) => Math.floor(Number(n) || 0)));
export const giaMam = (need, [k, n]) => Math.min(DON_MAX, giaDon(need) + Math.round((GIA[k] * n * TY_MAM) / 10) * 10);
export const EXTRA = [
  { need: { lua: 4, dau: 2 }, say: 'Charlie gửi cú kể chuyện rồng đẻ trứng. Cho bác 4 bó lúa mì với 2 rổ đậu gửi sang cho nó.' },
  { need: { bi: 3 }, say: 'Bác Hagrid đang tìm bí khắc đèn. Cháu có 3 quả không?' },
  { need: { banh: 3 }, say: 'Ron ăn hết bánh sáng nay rồi. Cho bác xin 3 ổ nữa.' },
  { need: { sua: 2, banh: 1 }, say: 'Fred với George viết thư xin đồ ăn mà không nói đang ở đâu. 2 bình sữa, 1 ổ bánh cho hai đứa nhé.' },
  { need: { banhbi: 1, dau: 2 }, say: 'Luna bên kia đồi sang chơi. Bác muốn mời bánh bí với đậu.' },
  { who: 'ron', need: { banh: 2, sua: 1 }, say: 'Tớ mới ăn sáng xong. Ăn sáng xong thì tới bữa lỡ, cậu có 2 ổ bánh với 1 bình sữa không?' },
  { who: 'ron', need: { banhbi: 2 }, say: 'Harry cược 2 cái bánh bí là tớ không thắng nổi ván cờ này. Cậu giữ hộ phần cược nhé.' },
  { who: 'ginny', need: { bi: 2, dau: 2 }, say: 'Tớ cần 2 quả bí làm bia ném bóng, với 2 rổ đậu để bày trận. Đừng kể với mẹ.' },
  { who: 'ginny', need: { lua: 5 }, say: 'Gà Dậu nhìn tớ như thể tớ nợ nó. Cho tớ 5 bó lúa mì đi.' },
  { who: 'arthur', need: { banh: 2, dau: 1 }, say: 'Cơ quan bác có người chưa từng thấy bánh mì nhà làm. Cho bác 2 ổ với 1 rổ đậu mang đi khoe.' },
  { who: 'arthur', need: { sua: 3 }, say: 'Bác nghe nói người Muggle cho sữa vào hộp giấy. Cho bác 3 bình, bác thử gấp xem sao.' },
  { who: 'hagrid', need: { bi: 3, sua: 1 }, say: 'Bác nuôi một bạn mới, răng hơi dài nhưng hiền lắm. Nó thích 3 quả bí với 1 bình sữa.' },
  { who: 'hagrid', need: { banhbi: 2, banh: 1 }, say: 'Bánh bác tự nướng thì gãy cả răng khách. Bữa trà chiều này cho bác xin 2 bánh bí với 1 ổ bánh mì.' },
  { who: 'hermione', need: { lua: 3, dau: 3 }, say: 'Tớ tra rồi: 3 bó lúa mì với 3 rổ đậu là đủ dinh dưỡng cho một tuần ôn thi. Cậu có sẵn không?' },
  { who: 'hermione', need: { banh: 2, sua: 2 }, say: 'Hai cậu ấy lại quên ăn tối. 2 ổ bánh với 2 bình sữa, tớ sẽ bắt họ ngồi xuống bàn.' },
  { who: 'harry', need: { banhbi: 1, banh: 1 }, say: 'Ở đây bữa nào cũng ngon hơn cả năm tớ sống với dì dượng. Cho tớ xin 1 bánh bí, 1 ổ bánh mì nữa nhé.' },
  { who: 'luna', need: { bi: 1, dau: 2, lua: 2 }, say: 'Sinh vật vô hình ngoài vườn nhà tớ kén ăn. Hôm nay chúng đòi bí, đậu với lúa mì, mỗi thứ một ít.' },
  { who: 'luna', need: { sua: 2, bi: 1 }, say: 'Trăng tối nay tròn như bình sữa. Tớ muốn mời trăng 2 bình, với 1 quả bí.' },
  { who: 'fred', need: { dau: 4 }, say: 'Cần 4 rổ đậu để thử một mặt hàng mới. Đừng hỏi, càng ít người biết càng ít người nổ.' },
  { who: 'fred', need: { banhbi: 3 }, say: 'Khách đặt 3 cái bánh bí biết hát. Cậu lo phần bánh, phần hát để bọn tớ.' },
  { who: 'george', need: { lua: 4, bi: 1 }, say: 'Fred nói cần 4 bó lúa với 1 quả bí. Tớ là Fred. À không, tớ là George.' },
  { who: 'george', need: { banh: 3, dau: 2 }, say: 'Tớ với Fred cá nhau xem ai ăn được nhiều hơn. Mang 3 ổ bánh với 2 rổ đậu ra đây làm trọng tài đi.' },
  { who: 'percy', need: { lua: 6, dau: 2 }, say: 'Theo sổ sách, kho đang thiếu đúng 6 bó lúa mì với 2 rổ đậu. Tôi đã cộng lại ba lần.' },
  { who: 'percy', need: { banh: 2, sua: 1, dau: 1 }, say: 'Tôi muốn tự tay dọn cho bố một bữa sáng. 2 ổ bánh, 1 bình sữa, 1 rổ đậu. Đừng nói là tôi nhờ.' },
  { who: 'charlie', need: { bi: 4 }, say: 'Bé rồng hết sổ mũi rồi, giờ thì đói. 4 quả bí, càng to càng tốt.' },
  { who: 'charlie', need: { sua: 4 }, say: 'Bốn bình sữa cho bé rồng, nhớ để xa nhà kho. Nó chưa quen nén hắt hơi.' },
  { who: 'bill', need: { banhbi: 2, sua: 2 }, say: 'Bạn anh từ Ai Cập sang thăm, chưa biết mùa Đông là gì. 2 bánh bí với 2 bình sữa ấm nhé.' },
  { who: 'bill', need: { lua: 3, bi: 2 }, say: 'Anh cần 3 bó lúa với 2 quả bí để thử một câu thần chú mở cửa mộ. Lý do dài lắm.' },
  /* đơn có món mới, chỉ tới khi món đó đã mở */
  { need: { trung: 4, banh: 1 }, say: 'Sáng nay chín đứa chín kiểu trứng. Cho bác 4 quả với 1 ổ bánh, bác chiều hết.' },
  { need: { tao: 4, lua: 2 }, say: 'Bác hấp ít táo để dành cho đứa nào về khuya. 4 quả táo với 2 bó lúa mì nhé.' },
  { who: 'ron', need: { banhtao: 2 }, say: 'Bánh táo để nguội mới ngon, mà tớ chưa bao giờ đợi được. Nên cho tớ 2 cái.' },
  { who: 'luna', need: { man: 4 }, say: 'Đeo mận bay làm khuyên tai thì đầu nhẹ hẳn, nghĩ được nhiều thứ hơn. Tớ xin 4 chùm cho cả lớp.' },
  { who: 'luna', need: { nuoc: 1, ken: 2 }, say: 'Tớ mời đàn thỏ trên mặt trăng uống nước mận bay, có 2 bó hoa kèn thổi đón. Chúng hay đến muộn.' },
  { who: 'fred', need: { keo: 2 }, say: 'Kẹo kèn ăn vào là nói ra tiếng kèn. Cho bọn tớ 2 mẻ, tuần này Percy có buổi phát biểu.' },
  { who: 'george', need: { ken: 5 }, say: 'Chuông cửa tiệm hỏng rồi. 5 bó hoa kèn treo lên là khách bước vào biết liền.' },
  { who: 'hagrid', need: { sup: 1, banh: 2 }, say: 'Trời trở gió, bác thèm bát súp củ nhảy. Thêm 2 ổ bánh để chặn cho nó khỏi nhảy ra ngoài.' },
  { who: 'hagrid', need: { nhay: 4 }, say: 'Con chó nhà bác thích đuổi bóng, mà bóng nào cũng rách. Cho bác 4 củ nhảy, thứ đó tự nhảy lấy.' },
  { who: 'hermione', need: { nuoc: 2 }, say: 'Tớ đang viết bài về đồ uống nhẹ hơn không khí. Cần 2 bình nước mận bay, và ai đó giữ chân tớ lại.' },
  { who: 'ginny', need: { trung: 3, tao: 2 }, say: 'Đội bóng tập sớm, ai cũng đói. 3 trứng với 2 quả táo, tớ hứa không ném quả nào.' },
  { who: 'percy', need: { keo: 1, banhtao: 1 }, say: 'Phòng họp cần chút không khí. 1 mẻ kẹo kèn với 1 bánh táo, tôi sẽ đọc biên bản trước khi mời kẹo.' },
  { who: 'charlie', need: { sup: 2 }, say: 'Bé rồng đang tập bay. 2 bát súp củ nhảy cho nó có đà, còn anh thì có mũ bảo hiểm rồi.' },
  { who: 'bill', need: { banhtao: 1, trung: 3 }, say: 'Anh có hẹn, muốn tự tay mang đồ ngon đi. 1 bánh táo với 3 trứng, đừng nói với mẹ là hẹn ai.' },
  { who: 'arthur', need: { nuoc: 1, tao: 2 }, say: 'Rót nước mận bay vào bình xăng thì xe có nhẹ hơn không nhỉ? Cho bác 1 bình với 2 quả táo, bác thử lúc bác gái đi vắng.' },
  { who: 'harry', need: { sup: 1, tao: 2 }, say: 'Ngày xưa sinh nhật tớ chỉ có cái mắc áo cũ. Giờ tớ muốn nấu cho mọi người ăn, cần 1 bát súp với 2 quả táo.' },
  /* đơn có hàng của các khu đất mở thêm */
  { need: { dautay: 4, sua: 1 }, say: 'Dâu đầu mùa phải ăn với kem mới đúng bài. Cho bác 4 rổ dâu với 1 bình sữa, bác đánh kem ngay đây.' },
  { who: 'ginny', need: { dautay: 5 }, say: 'Tớ cá với Ron là ăn được nhiều dâu hơn anh ấy. Cho tớ 5 rổ, tớ ăn trước lấy đà.' },
  { who: 'luna', need: { dautay: 3, ken: 2 }, say: 'Dâu tây nghe nhạc thì ngọt hơn. Tớ xin 3 rổ dâu với 2 bó hoa kèn, tối nay tớ thử lại cho chắc.' },
  { who: 'harry', need: { dautay: 3, banh: 1 }, say: 'Hồi ở với dì, tớ chỉ được rửa rổ dâu chứ không được ăn. Cho tớ 3 rổ với 1 ổ bánh, tớ ăn bù.' },
  { who: 'ron', need: { aolen: 1 }, say: 'Năm nào mẹ cũng đan áo màu nâu đỏ cho tớ. Tớ chê cho có thôi. Cho tớ 1 cái nữa đi, cái cũ chật rồi.' },
  { who: 'fred', need: { aolen: 2 }, say: 'Bọn tớ cần 2 áo có chữ cái, một F một G. Mặc nhầm cho nhau thì mới vui.' },
  { who: 'percy', need: { len: 4 }, say: 'Phòng làm việc của tôi lạnh cắt da mà nội quy cấm đốt lửa. 4 cuộn len, tôi sẽ tự đan. Tôi đọc sách dạy đan rồi.' },
  { who: 'hermione', need: { len: 3, dau: 1 }, say: 'Tớ đang đan mũ tặng gia tinh, mới được có 63 cái. Cho tớ thêm 3 cuộn len với 1 rổ đậu ăn khuya.' },
  { who: 'hagrid', need: { aolen: 1, bi: 2 }, say: 'Bác xin 1 cái áo cho con chó, nó ba đầu nên chui đầu nào thì tùy nó. Thêm 2 quả bí cho nó gặm.' },
  { who: 'hermione', need: { sam: 2 }, say: 'Thuốc giải hóa đá cần 2 củ nhân sâm trưởng thành. Cậu nhớ đeo bịt tai, đừng tin Ron khi cậu ấy bảo không sao.' },
  { who: 'charlie', need: { sam: 3 }, say: 'Rồng con mất ngủ, mà nghe nhân sâm khóc thì nó lại ngủ khì. Gửi anh 3 củ, bịt mồm chúng lại hộ anh.' },
  { who: 'bill', need: { sam: 1, sup: 1 }, say: 'Đồng nghiệp anh nhìn nhầm thứ không nên nhìn. 1 củ nhân sâm với 1 bát súp nóng là đứng dậy được thôi.' },
  /* Fleur nhờ, chỉ tới khi chị đã sang ở (cùng điều kiện với coFleur ở chuongbon.js) */
  { who: 'fleur', need: { sua: 2, trung: 3 }, say: 'Chị đánh kem làm bánh cho cả nhà mà trứng với sữa hết veo. Em gửi chị 2 bình sữa với 3 quả trứng nhé.' },
  { who: 'fleur', need: { ken: 3, tao: 2 }, say: 'Bàn ăn thiếu hoa thì súp cũng buồn. Cho chị 3 bó hoa kèn với 2 quả táo đỏ, chị bày giữa bàn.' },
  { who: 'fleur', need: { sup: 1, banh: 1 }, say: 'Bill đi làm xa, về tới nhà là lạnh cóng. Cho chị 1 bát súp với 1 ổ bánh để hâm sẵn trên bếp.' },
  { who: 'fleur', need: { dautay: 3, sua: 1 }, say: 'Ở quê chị, mùa hè là mùa bánh dâu. Em mang 3 rổ dâu với 1 bình sữa tới, chị làm cho em xem.' },
  { who: 'fleur', need: { len: 3 }, say: 'Bác Molly đang dạy chị đan. Cho chị 3 cuộn len, cuộn đầu tiên chắc chắn sẽ rối.' },
];
for (const e of EXTRA) e.xu = giaDon(e.need);
/** Đơn nhỏ: vài món lúc nào cũng có, giao ngay được. Mỗi ngày nhiều nhất ba đơn, để ai cày cả ngày cũng không thu thêm nhờ chúng. */
export const NHO_NGAY = 3;
/** Trại lớn thì đơn nhỏ thưa dần. */
export const nhoNgay = (s) => (capDon(s) >= 20 ? 1 : capDon(s) >= 12 ? 2 : NHO_NGAY);
export const NHO = [
  { need: { lua: 3 }, say: 'Bác thiếu đúng nhúm bột áo cho mẻ bánh tối. Cháu có sẵn lúa mì thì cho bác xin.' },
  { who: 'ron', need: { banh: 1, dau: 1 }, say: 'Chỉ lót dạ thôi mà. Một chút xíu, để tớ còn sức chờ tới bữa tối.' },
  { who: 'ginny', need: { lua: 2, dau: 1 }, say: 'Con cú bé của Ron đói tới mức gặm bút lông của tớ. Cứu cây bút với.' },
  { who: 'arthur', need: { lua: 2, sua: 1 }, say: 'Bác thử món người Muggle gọi là ngũ cốc. Sáng nào họ cũng ăn mà chẳng cần tới đũa phép.' },
  { who: 'luna', need: { dau: 2 }, say: 'Treo đậu trước cửa sổ thì ác mộng mải đếm hạt, quên mất đường vào. Tớ cần một ít thôi.' },
  { who: 'hagrid', need: { dau: 3 }, say: 'Mấy đứa nhỏ ngoài bìa rừng kén ăn, được mỗi món đậu là chịu. Cho bác một ít nhé.' },
  { who: 'percy', need: { banh: 1, sua: 1 }, say: 'Bữa sáng đúng bảy giờ. Tôi đã ghi vào lịch rồi nên không hoãn được.' },
  { who: 'harry', need: { banh: 2 }, say: 'Hedwig vừa tha mất bữa trưa của tớ. Cho tớ xin ít bánh, đừng mách nó.' },
  { who: 'hermione', need: { lua: 1, dau: 2 }, say: 'Tớ cần vài hạt giống để đối chiếu với hình trong sách. Ít thôi, xong tớ trả lại vỏ.' },
  { who: 'fred', need: { lua: 2, banh: 1 }, say: 'Đang thử xem bánh mì mốc nhanh cỡ nào. Vì khoa học, cậu cho bọn tớ xin mẫu tươi.' },
];
export const giaNho = (need) => Math.round((14 + Object.entries(need).reduce((n, [k, q]) => n + GIA[k] * q, 0)) / 10) * 10;
for (const e of NHO) { e.xu = giaNho(e.need); e.nho = 1; }
/** Đơn lớn: mỗi sáng nhiều nhất một đơn, hẹn hai ngày. Tiền chỉ bằng sáu phần đơn thường, phần còn lại trả bằng món bày trong sân. */
export const LON_DON = [
  { need: { banhbi: 2, banh: 3, dau: 3 }, tang: ['xebi', 1], say: 'Làng bên có đám hỏi, họ nhờ bác lo nguyên bàn đồ ăn. Làm kịp thì cái xe bí này là của cháu.' },
  { who: 'arthur', need: { banh: 4, sua: 4 }, tang: ['ghe', 2], say: 'Cơ quan bác đi dã ngoại, mà ai cũng tưởng người khác mang đồ ăn. Cứu bác phen này nhé.' },
  { who: 'hagrid', need: { bi: 4, sua: 3, banh: 2 }, tang: ['bunhin', 1], say: 'Bác lỡ hứa với lũ nhóc trong làng một bữa bí nướng. Chúng đông hơn bác nhớ.' },
  { who: 'charlie', need: { bi: 5, sua: 4 }, tang: ['gieng', 1], say: 'Cả trại rồng sổ mũi một lượt, con nào cũng đòi bát riêng. Em gửi kịp thì anh đào cho cái giếng.' },
  { who: 'ginny', need: { banh: 5, dau: 5 }, tang: ['cay', 1], say: 'Đội bóng ở lại nhà tớ hai hôm, và họ ăn như Ron. Cứu tớ rồi tớ trồng tặng cậu một cây táo.' },
  { who: 'fred', need: { banhbi: 3, dau: 4 }, tang: ['bi', 2], say: 'Khai trương mà không có đồ ăn thử thì ai dám vào tiệm. Ăn xong họ có hóa vịt cũng là chuyện khác.' },
  { who: 'bill', need: { banh: 4, bi: 3, dau: 3 }, tang: ['den', 2], say: 'Đoàn đào mộ của anh ghé ngang, ai cũng mặc áo len giữa trời nắng. Họ đói lắm, em lo giúp anh nhé.' },
  { who: 'hermione', need: { lua: 8, dau: 6, sua: 3 }, tang: ['tong', 1], say: 'Tớ nhận nấu cho cả thư viện trong tuần thi. Giờ tớ mới ngồi tính xem cả thư viện là bao nhiêu người.' },
  { who: 'percy', need: { banhtao: 3, trung: 4, sua: 3 }, tang: ['bon', 3], say: 'Phái đoàn nước ngoài sẽ dùng trà ở đây. Tôi đã lỡ viết trong thư rằng nhà ta quen tiếp khách lớn.' },
  { who: 'luna', need: { nuoc: 2, ken: 5, man: 4 }, tang: ['hoa', 5], say: 'Tối mai cả bầu trời mở tiệc, tớ được giao phần đồ uống với ban nhạc. Cậu tới cùng nhé.' },
  { who: 'harry', need: { sup: 2, banh: 3, tao: 4 }, tang: ['tong', 1], say: 'Tớ muốn đãi cả nhà một bữa, để cô chú ngồi yên cho người khác hầu một lần.' },
  { who: 'ron', need: { keo: 2, banhtao: 2, banh: 3 }, tang: ['cay', 1], say: 'Giải cờ phù thủy của làng tổ chức ở sân nhà tớ. Quân cờ thì khỏi lo, tớ chỉ lo thiếu đồ ăn.' },
];
for (const e of LON_DON) { e.xu = Math.round((giaDon(e.need) * 0.6) / 10) * 10; e.lon = 1; }
/** Đơn trả bằng đồ: mỗi sáng một đơn, xin đúng thứ nông sản đang dư nhất trong kho. Không có Sickle. */
export const QUA_DON = [
  { who: 'hagrid', phan: 1, say: 'Kho nhà cháu đầy tới nóc rồi kìa. Để bác chở bớt cho lũ thú, đổi lại bác xúc cho ít phân ủ kỹ.' },
  { who: 'luna', mon: ['hoa', 32], say: 'Tớ không mang Sickle, chúng kêu leng keng làm đám Nargle thức giấc. Tớ mang hoa tới đổi nhé.' },
  { who: 'charlie', phan: 1, say: 'Rồng con dạo này ăn khỏe mà ví anh thì xẹp. Anh trả bằng phân rồng, thứ này bón đất tốt lắm.' },
  { who: 'arthur', mon: ['ghe', 60], say: 'Bác vừa đóng xong mấy món bằng tay, không một câu thần chú. Đổi với bác, để bác có cớ khoe nhà bên.' },
  { who: 'ginny', mon: ['rao', 16], say: 'Tớ dọn kho được mấy món còn tốt nguyên. Cậu thừa nông sản thì mình đổi, khỏi ai nợ ai.' },
  { who: 'molly', mon: ['bon', 40], say: 'Bác ươm hoa nhiều quá, hết cả chỗ để chân. Cháu lấy bớt đi, cho bác ít đồ trong kho là được.' },
];

function rand(s) {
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

/* ---- lịch thật: một ngày trong trại là một ngày ở Việt Nam, mỗi mùa một tuần, thứ Bảy đổi mùa (Cúp Nhà chốt chiều thứ Sáu) ---- */
const NGAY = 86_400_000, VN = 7 * 3_600_000, VONG = 24 * 60_000;
export const ngayThat = (ms) => Math.floor((ms + VN) / NGAY);
export const vuThat = (ngay) => (Math.floor((ngay - 2) / 7) + 3) % 4;
/** Trời của một ngày thật: giống nhau ở mọi trại, không cần hỏi máy chủ. Mưa không kéo quá một ngày: trong một chuỗi ngày mưa, ngày thứ hai, thứ tư... đổi thành nắng, để còn có việc tưới và gọi mưa. */
export function troiThat(ngay) { if (troiGoc(ngay) !== 'mua') return troiGoc(ngay); let k = 1; while (k < 40 && troiGoc(ngay - k) === 'mua') k++; return k % 2 ? 'mua' : 'nang'; }
function troiGoc(ngay) {
  const sky = SEASONS[vuThat(ngay)].sky; let r = (rand({ seed: Math.imul(ngay, 0x9e3779b1) | 0 })) * Object.values(sky).reduce((a, b) => a + b, 0);
  for (const [k, w] of Object.entries(sky)) if ((r -= w) < 0) return k; return 'nang';
}
/** Số ngày còn lại của mùa, kể cả hôm nay. */
export const conMua = (s) => (s.that ? 7 - ((s.that.ngay - 2) % 7) : SEASON_DAYS - ((s.day - 1) % SEASON_DAYS));
/** Phần đã qua của ngày thật, cho vòng cung trên lịch. */
export const phanNgay = (ms) => ((ms + VN) % NGAY) / NGAY;
/** Sáng tối trên màn hình ở nhịp thật chỉ để ngắm: một vòng 24 phút, để ai chơi buổi tối cũng có lúc thấy nắng. */
export const sangToi = (ms, lech = 0) => ((ms % VONG) / VONG + lech) % 1;

function rollWeather(s, day) {
  const sky = SEASONS[seasonIndex(day)].sky;
  let r = rand(s) * Object.values(sky).reduce((a, b) => a + b, 0);
  for (const [k, w] of Object.entries(sky)) if ((r -= w) < 0) return k;
  return 'nang';
}

const TUI = Object.fromEntries(Object.keys(GOODS).map((k) => [k, 0]));
export function newGame(seed = 7) {
  const plot = (i, j, o) => ({ i, j, crop: null, g: 0, wet: 0, soil: 2, last: null, hurt: false, cu: 1, ...o });
  const at = (k, i, j, r = 0) => ({ k, i, j, r, cu: 1 });
  return {
    v: 2, gia4: 1, nhip2: 1, seed, day: 1, t: 0.12, weather: 'nang', next: 'nang', xu: 0, mo: false,
    bag: { ...TUI, dau: 1, phan: 2 },
    plots: [
      plot(-4, 0, {}), plot(0, 0, { last: 'lua', soil: 1 }),
      plot(-4, 4, { crop: 'dau', g: 0.45 }), plot(0, 4, { crop: 'bi', g: 0.3, wet: 0.7 }),
      plot(-4, 8, { crop: 'lua', g: 1, wet: 0.6, soil: 3 }), plot(0, 8, { crop: 'lua', g: 1, wet: 0.6 }),
    ],
    do: [
      at('lo', -6, -6), at('ga', -12, -4), at('chuong', 0, -6), at('kho', -12, -19), at('gieng', -7, 9), at('xebi', -8, 2), at('bunhin', 4, 1),
      at('cay', -11, 7), at('cay', 7, 6), at('cay', -9, -8), at('cay', 9, -6), at('cay', 11, -16), at('hoa', -13, 1), at('hoa', -13, 3), at('hoa', 7, 2), at('hoa', -10, 5), at('hoa', 7, 10), at('goc', -9, 4, 0),
      at('rao', -8, 13), at('rao', -10, 13), at('rao', 6, 13), at('rao', 8, 13), at('ghe', 5, 4, 0), at('bon', -1, -1), at('bon', 5, -1),
      ...Object.entries(CHO_DAU).map(([k, [i, j]]) => at(k, i, j)),
    ],
    co: {}, phep: { hoc: false, ngay: 0 },
    kim: Object.fromEntries(NHA9.map(([k]) => [k, DI_XA])),
    cow: { food: 0, milk: 0, love: 0 },
    oven: { kind: null, p: 0, ready: null }, vac: { kind: null, p: 0, ready: null }, ga: { an: 0, trung: 0 },
    story: 0, viec: 0, order: STORY[0], stage: 0, mill: false,
    stats: { harvests: 0, best: 0 },
  };
}

/* ---- xây dựng ---- */
/** Mọi món đang có trên đất: luống và đồ đạc. ref là { luong: số } hoặc { do: số }. */
export const refs = (s) => [...s.plots.map((p, n) => ({ luong: n })), ...s.do.map((o, n) => ({ do: n }))];
export const kindOf = (s, ref) => (ref.luong !== undefined ? 'luong' : s.do[ref.do].k);
export const boxOf = (s, ref) => (ref.luong !== undefined ? s.plots[ref.luong] : s.do[ref.do]);
const same = (a, b) => !!a && !!b && a.luong === b.luong && a.do === b.do;
/** Bảng ô đã có đồ, bỏ qua món đang cầm trên tay. */
export function taken(s, skip) {
  const m = new Map(); for (const ref of refs(s)) if (!same(ref, skip)) for (const [i, j] of cells(ITEMS[kindOf(s, ref)], boxOf(s, ref))) m.set(`${i},${j}`, ref);
  s.do.forEach((o, n) => { if (o.k === 'hangsoc' && skip?.do !== n) for (const [i, j] of sanNha(o)) m.set(`s${i},${j}`, { do: n }); }); return m; // khóa có chữ s: ô sân trước nhà
}
/** Guồng nước đang dựng hay đã có thì sáu ô bờ suối để đặt máng. */
export const coGuong = (s) => bacLon(s, 'guong') > 0 || s.tho?.k === 'guong';
export const datOk = (s, i, j) => landOk(i, j, s.khu) && !(coGuong(s) && GUONG.o.some(([a, b]) => a === i && b === j));
/** Cửa nhà phải bước ra được: hai hàng ô giữa sân không phải là nước, và cả sân không có món nào. */
const sanOk = (s, o, m) => sanNha(o).every(([i, j]) => !m.has(`${i},${j}`) && (j > o.j + 8 || i < o.i + 2 || i > o.i + 9 || (moO(i, j, s.khu) && !nuocO(i, j, 1.15))));
export const canPut = (s, k, o, skip, m = taken(s, skip)) => cells(ITEMS[k], o).every(([i, j]) => datOk(s, i, j) && !m.has(`${i},${j}`) && !m.has(`s${i},${j}`)) && (k !== 'hangsoc' || sanOk(s, o, m));
/** Vì sao chưa đặt món k vào ô o được, một câu ngắn. Đặt được thì trả về null. */
export function vuong(s, k, o, skip) {
  const m = taken(s, skip); if (canPut(s, k, o, skip, m)) return null; const L = cells(ITEMS[k], o), san = k === 'hangsoc' ? sanNha(o) : [], ten = new Set();
  for (const [i, j] of [...L, ...san]) { const q = m.get(`${i},${j}`); if (q) ten.add(ITEMS[kindOf(s, q)].vi); }
  if (ten.size) { const [a, b, ...con] = ten, nho = (t) => (/^(Hang|Sân|Bản Đồ Đạo Tặc)/.test(t) ? t : t[0].toLowerCase() + t.slice(1)); return `Vướng ${nho(a)}${b ? (con.length ? `, ${nho(b)} và ${con.length} món nữa` : ` và ${nho(b)}`) : ''}`; }
  if (L.some(([i, j]) => m.has(`s${i},${j}`))) return 'Sân trước nhà phải để trống'; if (L.some(([i, j]) => !moO(i, j, s.khu))) return 'Đất chỗ này chưa mở'; if (L.some(([i, j]) => nuocO(i, j))) return 'Sát mép nước quá'; if (san.some(([i, j]) => nuocO(i, j, 1.15) || !moO(i, j, s.khu))) return 'Trước cửa phải có đất để bước ra';
  return 'Chỗ này là lối lên cầu';
}
/** Luống đất càng về sau càng đắt; các món khác giữ giá. */
export const priceOf = (s, k, back = 0) => (k === 'luong' ? ITEMS.luong.gia + Math.max(0, s.plots.length - 6 - back) * 80 : ITEMS[k].gia);
export const stock = (s, k) => s.co[k] ?? 0;
/** Trại có mấy món k, cả đã bày lẫn còn trong khay. */
export const soMon = (s, k) => (k === 'luong' ? s.plots.length : s.do.filter((o) => o.k === k).length + stock(s, k));
/** Tên món viết giữa câu: chỉ hạ chữ đầu, tên người vẫn viết hoa. Hang Sóc và Bản Đồ Đạo Tặc là tên riêng, giữ nguyên. */
export const tenNho = (k) => (k === 'hangsoc' || k === 'bando' ? ITEMS[k].vi : ITEMS[k].vi.replace(/^./, (c) => c.toLowerCase()));
/** Các căn nhà mua được, xếp theo giá. */
export const NHA_MUA = Object.keys(ITEMS).filter((k) => ITEMS[k].mot);
export function buyItem(s, k, o) {
  if (!canPut(s, k, o) || (k === 'luong' && s.plots.length >= maxLuong(s))) return null;
  const free = stock(s, k) > 0, gia = free ? 0 : priceOf(s, k); if (s.xu < gia || (ITEMS[k].ky && !free) || (ITEMS[k].cap && !free && !duCap(s, k)) || (ITEMS[k].mot && !free && soMon(s, k))) return null;
  if (free) s.co[k] -= 1; s.xu -= gia; const own = free && !ITEMS[k].mot ? { cu: 1 } : {}; // nhà chỉ có do mua, nên cất rồi bày lại vẫn là đồ đã trả tiền
  if (k === 'luong') s.plots.push({ i: o.i, j: o.j, crop: null, g: 0, wet: 0, soil: 2, last: null, hurt: false, ...own }); else s.do.push({ k, i: o.i, j: o.j, r: o.r ?? 0, ...own });
  if (s.order.viec?.[0] === k || (s.order.viec?.[0] === 'xay' && k !== 'luong')) s.viec += 1; if (k !== 'luong') dem(s, 'bay');
  return k === 'luong' ? { luong: s.plots.length - 1 } : { do: s.do.length - 1 };
}
export function moveItem(s, ref, o) { if (!canPut(s, kindOf(s, ref), o, ref)) return false; Object.assign(boxOf(s, ref), ref.luong !== undefined ? { i: o.i, j: o.j } : { i: o.i, j: o.j, r: o.r ?? 0 }); return true; }
/** Món mua thì bán lại đủ giá, món có sẵn thì cất vào kho để dựng lại sau. Trả về số Sickle nhận được, null là không bỏ được. */
export function removeItem(s, ref) {
  const k = kindOf(s, ref), o = boxOf(s, ref); if (ITEMS[k].nha || (k === 'luong' && (o.crop || s.plots.length <= 1))) return null; if (s.order.viec?.[0] === 'xay' && k !== 'luong') s.viec = Math.max(0, s.viec - 1);
  const xu = o.cu ? 0 : priceOf(s, k, 1); if (o.cu) s.co[k] = stock(s, k) + 1; s.xu += xu; (k === 'luong' ? s.plots : s.do).splice(k === 'luong' ? ref.luong : ref.do, 1); return xu;
}
/** Luống p có món k ở gần không. */
export function near(s, p, k, xa = GAN) { const [x, z] = center(ITEMS.luong, p); return s.do.some((o) => { if (o.k !== k && ITEMS[o.k].nhu !== k) return false; const [a, b] = center(ITEMS[o.k], o); return Math.hypot(a - x, b - z) <= xa; }); }
export { center, span };

/* ---- phép gọi mưa ---- */
export const canRain = (s) => s.phep.hoc && s.phep.ngay !== s.day;
/** dep: nét đũa giống mẫu tới đâu (0 tới 1). Nét thật đẹp thì cây lớn thêm một đoạn. */
export function castRain(s, dep) {
  if (!canRain(s)) return null; s.phep.ngay = s.day; const tot = dep >= 0.86;
  for (const p of s.plots) { p.wet = 1; if (tot && p.crop && p.g < 1) { const len = Math.min(0.22, 1 - p.g); p.g += len; p.nuoc = (p.nuoc ?? 0) + len; p.bua = 1; } }
  s.stats.mua = (s.stats.mua ?? 0) + 1; dem(s, 'mua'); return { tot };
}

/** Đếm việc đã làm, để tính mốc vụ mùa (cup.js). Chỉ tăng, không bao giờ giảm. */
export const dem = (s, k, n = 1) => { s.dem ??= {}; s.dem[k] = (s.dem[k] ?? 0) + n; const v = s.order.viec?.[0]; if (v === k || (v === 'gat' && CROPS[k])) s.viec += n; };
/** Dựng giá đồng hồ cát ở chỗ trống gần sau luống nhất; đã có thì thôi. */
export function dungCup(s) {
  if (s.do.some((o) => o.k === 'cupnha')) return false; let best = null, bd = 1e9; for (let j = -4; j < 13; j++) for (let i = -13; i < 11; i++) { const d = Math.hypot(i - 1, (j + 1) * 1.6), o = { i, j, r: 0 }; if (d < bd && canPut(s, 'cupnha', o)) { bd = d; best = o; } }
  if (!best) return false; s.do.push({ k: 'cupnha', ...best, cu: 1 }); return true;
}

/** Thư máy chủ gửi (Sickle đổi ở Gringotts, quà Cúp Đợt). Mỗi thư nhận đúng một lần theo số thứ tự. Trả về số Sickle vừa nhận. */
export function nhanThu(s, L) {
  let n = 0; for (const e of (Array.isArray(L) ? L : []).filter((q) => Number.isSafeInteger(q?.seq) && q.seq > (s.thu ?? 0)).sort((a, b) => a.seq - b.seq)) { if (['sickles', 'cup', 'stand-sale'].includes(e.kind) && Number.isSafeInteger(e.sickle) && e.sickle > 0) { s.xu += e.sickle; n += e.sickle; } s.thu = e.seq; }
  return n;
}
/** Vật phẩm độc quyền gắn cố định theo mã tài khoản HPVN (1 thành viên duy nhất). */
export const DOC_QUYEN = { minphale: 'pangting' };
export const laChuDocQuyen = (k, uid) => !!DOC_QUYEN[k] && typeof uid === 'string' && uid.trim().toLowerCase() === DOC_QUYEN[k].toLowerCase();
/** Cấp tự động vật phẩm độc quyền đúng chủ sở hữu khi chưa có (tối đa 1 cái). */
export function capDocQuyen(s, uid) {
  const daCap = [];
  for (const k of Object.keys(DOC_QUYEN)) if (laChuDocQuyen(k, uid) && soMon(s, k) === 0) { s.co[k] = 1; daCap.push(k); }
  return daCap;
}
/** Nhận vật phẩm độc quyền (ky === 'rieng', tối đa 1 cái) do máy chủ trao qua hộp thư. Gọi trước nhanThu để không lỡ thư. */
export function nhanMon(s, L, uid = null) {
  const daNhan = []; for (const e of (Array.isArray(L) ? L : []).filter((q) => Number.isSafeInteger(q?.seq) && q.seq > (s.thu ?? 0)).sort((a, b) => a.seq - b.seq)) { if (e.kind === 'mon' && ITEMS[e.mon]?.ky === 'rieng' && (!DOC_QUYEN[e.mon] || uid === null || laChuDocQuyen(e.mon, uid)) && soMon(s, e.mon) === 0) { s.co[e.mon] = 1; daNhan.push(e.mon); } }
  return daNhan;
}
/** Dựng biển trại cũ cạnh cổng nếu còn chỗ; hết chỗ thì để trong khay Xây. */
export function dungBien(s) {
  if (!stock(s, 'bien')) return false; let best = null, bd = 1e9; for (let j = -2; j < 13; j++) for (let i = -13; i < 11; i++) { const d = Math.hypot(i - 5, j - 11), o = { i, j, r: 0 }; if (d < bd && canPut(s, 'bien', o)) { bd = d; best = o; } }
  if (!best) return false; s.co.bien -= 1; s.do.push({ k: 'bien', ...best, cu: 1 }); return true;
}

export const has = (s, need) => Object.entries(need).every(([k, n]) => s.bag[k] >= n);
export const take = (s, need) => { for (const [k, n] of Object.entries(need)) s.bag[k] -= n; };

/** Tốc độ lớn của một giống trong mùa này. Mùa đông cây nào cũng còn lớn, chỉ chậm đi; hai giống ưa lạnh thì khỏe hơn. */
export function seasonFactor(season, crop) {
  if (season.id === 'dong') return crop === 'nhay' || crop === 'sam' ? 1.2 : 0.5;
  return hopMua(season, crop) ? 1.35 : 0.85;
}

/** Tốc độ lớn của luống p theo mùa, có tính nhà kính bậc 3 ở gần. */
export const tocMua = (s, p, crop = p.crop) => { const v = seasonFactor(seasonOf(s), crop); return trongKinh(s, p, 3) ? Math.max(1.35, v) : v; };
/** Trời đang tối: từ chập tối tới gần sáng. */
export const nuaDem = (s) => s.t > 0.74 || s.t < 0.04;
/** Sản lượng nếu gặt luống này, kèm lý do để người chơi hiểu. */
export function yieldOf(s, p) {
  let n = 3;
  const why = [];
  if (p.soil >= 3) { n += 1; why.push('đất màu mỡ +1'); }
  if (p.soil === 1) { n -= 1; why.push('đất nghèo −1'); }
  if (p.soil <= 0) { n -= 2; why.push('đất bạc màu −2'); }
  if (hopMua(seasonOf(s), p.crop)) { n += 1; why.push('đúng mùa +1'); } else if (trongKinh(s, p, 2)) { n += 1; why.push('trong nhà kính +1'); }
  if (CROPS[p.crop].dem && nuaDem(s)) { n += 1; why.push('nhổ lúc nó ngủ +1'); }
  if (p.last === p.crop) { n -= 1; why.push('trồng lặp −1'); }
  if (p.crop === 'lua' && near(s, p, 'bunhin')) { n += 1; why.push('có bù nhìn +1'); }
  if (!['lua', 'nhay', 'sam'].includes(p.crop) && near(s, p, 'tong')) { n += 1; why.push('có ong +1'); }
  if (p.hurt) { n -= 1; why.push('dính sương giá −1'); }
  return { n: Math.max(1, n), why };
}

/** Gieo crop vào luống p có bị tính trồng lặp không. */
export const lapGiong = (p, crop) => p.last === crop;
/** Đất luống p nghèo tới mức gieo crop bây giờ sẽ mất nông sản. Đậu trả màu cho đất nên không tính. */
export const datYeu = (p, crop) => p.soil <= 1 && !(CROPS[crop]?.soil > 0);

export function sow(s, i, crop) {
  const p = s.plots[i];
  if (p.crop || !coMon(s, crop)) return false;
  const giup = giupCay(s, crop); Object.assign(p, { crop, g: 0.001, hurt: false, nuoc: 0, bua: 0, hai: 0, vun: 0 }); if (giup) p.giup = 1; else delete p.giup;
  return true;
}

/**
 * Vun gốc: việc tay lúc cây đang lớn, có từ chương hai. Mỗi lần cây lớn thêm một đoạn; một lần lúc còn non, một lần từ giữa vụ.
 * Đất khô thì chưa vun được.
 */
export const VUN = 0.1;
export const canVun = (s, i) => { const p = s.plots[i]; return daMo(s, 'vun', s.dem?.vun) && !!p?.crop && p.g < 1 && p.wet > 0 && (p.vun ?? 0) < (p.g >= 0.5 ? 2 : 1); };
export function vunGoc(s, i) { if (!canVun(s, i)) return false; const p = s.plots[i], len = Math.min(VUN, 1 - p.g); p.vun = (p.vun ?? 0) + 1; p.g = p.g + len >= 1 - 1e-9 ? 1 : p.g + len; p.nuoc = (p.nuoc ?? 0) + len; dem(s, 'vun'); return true; }

export function water(s, i) {
  const p = s.plots[i];
  if (p.wet > 0.35) return false;
  p.wet = 1;
  return true;
}

/** Nhổ cây đang lớn vì trồng nhầm: luống trống lại ngay, không được gì, đất và dấu giống cũ giữ nguyên. Cây chín rồi thì gặt chứ không nhổ. Trả về giống vừa nhổ. */
export function nhoBo(s, i) {
  const p = s.plots[i]; if (!p?.crop || p.g >= 1) return null; const k = p.crop;
  Object.assign(p, { crop: null, g: 0, hurt: false, nuoc: 0, bua: 0, hai: 0, vun: 0 }); delete p.giup; delete p.giong; giupLuong(s); return k;
}

/** kheo: 0 tới 1, đường quét sạch và liền tay tới đâu. Chỉ làm nông sản nặng cân hơn, không thêm số lượng. */
export function harvest(s, i, kheo = 0) {
  const p = s.plots[i];
  if (!p.crop || p.g < 1) return null;
  const { n: goc, why } = yieldOf(s, p), n = goc + (dung(s, 'vu') ? 1 : 0); if (n > goc) why.unshift('Fred giữ vườn +1');
  const crop = p.crop, can = canCay(s, p, kheo);
  s.bag[crop] += n; delete p.giup;
  s.stats.harvests += 1; dem(s, crop);
  s.stats.best = Math.max(s.stats.best, n);
  const con = (CROPS[crop].luot ?? 1) - 1 - (p.hai ?? 0); // dâu tây hái xong mọc lại từ lá, chỉ lượt cuối mới tốn đất
  if (con > 0) Object.assign(p, { g: 0.35, hai: (p.hai ?? 0) + 1, hurt: false, nuoc: 0.35 * Math.min(1, p.nuoc ?? 0), bua: 0, vun: 0 });
  else Object.assign(p, { crop: null, g: 0, hai: 0, last: crop, hurt: false, soil: Math.max(0, Math.min(3, p.soil + CROPS[crop].soil)) });
  return { crop, n, why, can, con };
}

/* ---- hội cân nông sản của bác Hagrid ----
   Mỗi luống gặt được cân một lần, nặng nhẹ do cách chăm. Chỉ ghi kỷ lục và huy chương, không cho Sickle.
   Lưu ở s.can[cây] = điểm (1000 là cân nặng khi chẳng chăm gì), nên đổi số kg sau này không hỏng bản lưu. */
export const CAN = { lua: ['Bó lúa', 6], dau: ['Rổ đậu', 3], bi: ['Quả bí', 90], man: ['Chùm mận', 2], ken: ['Bó hoa kèn', 1.5], nhay: ['Củ nhảy', 8], dautay: ['Rổ dâu', 2.5], sam: ['Củ nhân sâm', 5] };
export const HUY = [['Đồng', 1400], ['Bạc', 1650], ['Vàng', 1850]], KHEO = 150, CAN_MAX = 2200;
export const huyCua = (d) => HUY.filter(([, m]) => d >= m).length;
export const kgCua = (crop, d) => { const kg = (CAN[crop][1] * d) / 1000; return `${kg >= 20 ? Math.round(kg) : kg.toFixed(1).replace('.', ',')} kg`; };
const GAN_MON = { lua: ['bunhin', 'đặt bù nhìn gần luống'], nhay: ['gieng', 'trồng gần giếng'] };
/** Từng cách chăm: [mã, đang được, được nhiều nhất, lời khuyên]. */
export function chamCay(s, p) {
  const c = p.crop, mua = SEASONS.find((m) => hopMua(m, c)), [mon, loi] = GAN_MON[c] ?? ['tong', 'đặt tổ ong gần luống'];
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
export const nenLam = (s, p) => chamCay(s, p).filter((x) => x[2] - x[1] >= 40).sort((a, b) => b[2] - b[1] - (a[2] - a[1])).slice(0, 2).map((x) => x[3]);
export const coCan = (s) => daMo(s, 'can', s.can);
export const demVang = (s) => Object.values(s.can ?? {}).filter((d) => huyCua(d) === 3).length;
function canCay(s, p, kheo = 0) {
  if (!coCan(s)) return null; const moi = !s.can, c = p.crop, cu = (s.can ??= {})[c] ?? 0, x = Math.imul((s.seed ?? 7) * 31 + s.stats.harvests * 977 + c.length, 0x9e3779b1) >>> 0;
  const tay = Math.round(KHEO * Math.max(0, Math.min(1, kheo))), d = Math.min(CAN_MAX, diemCan(s, p) + tay + (x % 81) - 40), truoc = demVang(s); if (d > cu) s.can[c] = d; // may rủi 4 phần trăm
  if (demVang(s) && !truoc && !stock(s, 'bigiai') && !s.do.some((o) => o.k === 'bigiai')) s.co.bigiai = 1;
  return { d, cu, tay, huy: huyCua(d), huyCu: huyCua(cu), moi, bi: demVang(s) && !truoc };
}

export function fertilize(s, i) {
  const p = s.plots[i];
  if (s.bag.phan < 1 || p.soil >= 3) return false;
  s.bag.phan -= 1;
  p.soil = Math.min(3, p.soil + 2);
  return true;
}

export function feedCow(s) {
  if (s.bag.dau < 1 || s.cow.food > 0 || s.cow.milk > 0) return false;
  s.bag.dau -= 1;
  s.cow.food = Math.min(dung(s, 'nhai') ? 0.5 : 1, conCan(s, 'sua') > 0 ? anGiup(s, 'bo') : 1);
  return true;
}

export function milkCow(s) {
  if (s.cow.milk < 1) return false;
  s.cow.milk = 0;
  s.bag.sua += 1 + bac(s, 'bo'); dem(s, 'sua');
  s.bag.phan += 1;
  return true;
}

/**
 * Lò, vạc, ghế đan. kind và p: mẻ đang làm. cho: các mẻ xếp sẵn phía sau, mỗi mẻ là [món, đã đi được mấy phần]. ready và xong: mẻ đã chín chờ lấy.
 * Từ chương hai xếp sẵn được vài mẻ, để người chơi rời trại vẫn có thứ tự nướng nối nhau.
 */
export const CHO_LO = { oven: 3, vac: 3, que: 2 };
export const choLo = (s, o = 'oven') => (s.story < CHUONG1 ? 1 : CHO_LO[o] + (o === 'oven' ? bac(s, 'lo') : 0));
/** Các mẻ đã chín và số mẻ đang giữ ở một nơi. */
export const daXong = (s, o = 'oven') => (s[o]?.ready ? [s[o].ready, ...(s[o].xong ?? [])] : []);
export const meLo = (s, o = 'oven') => daXong(s, o).length + (s[o]?.kind ? 1 : 0) + (s[o]?.cho?.length ?? 0);
/** Số mẻ món k đang làm, đang xếp hàng hoặc đã chín chưa lấy. */
export const trongLo = (s, k) => { const o = RECIPES[k].o ?? 'oven', m = s[o]; return m ? [m.kind, ...(m.cho ?? []).map((q) => q[0]), ...daXong(s, o)].filter((q) => q === k).length : 0; };
export function bake(s, kind) {
  const r = RECIPES[kind], o = r.o ?? 'oven', m = (s[o] ??= { kind: null, p: 0, ready: null });
  if (!coMon(s, kind) || meLo(s, o) >= choLo(s, o) || !has(s, r.need)) return false;
  const giup = conCan(s, kind) > 0 ? 1 - gioLam(s, kind) / (nhip(s).lo[kind] / nhanhLo(s, kind)) : 0; take(s, r.need); const p = giup || (o === 'oven' && dung(s, 'lo') ? 0.5 : 0);
  if (!m.kind) Object.assign(m, { kind, p }); else { m.cho ??= []; const i = giup ? m.cho.findIndex((q) => !(s.order.need?.[q[0]] > 0)) : -1; if (i >= 0) m.cho.splice(i, 0, [kind, p]); else m.cho.push([kind, p]); } // mẻ của việc truyện chen lên trước các mẻ nấu thêm
  return true;
}

/** Lấy mọi mẻ đã xong ở lò (oven), vạc (vac) hoặc ghế đan (que). Trả về món của mẻ đầu. */
export function takeBread(s, o = 'oven') {
  const L = daXong(s, o); if (!L.length) return null;
  for (const k of L) { s.bag[k] += 1 + (o === 'oven' ? bac(s, 'lo') : 0); dem(s, k); }
  s[o].ready = null; s[o].xong = [];
  return L[0];
}

/* ---- đàn cừu trên đồi ---- */
export const LEN = 2, AN_CUU = 2; // mỗi lượt ăn hai bó lúa mì, cho hai cuộn len
/** Chạm bãi cừu: xén len nếu đã dày, không thì cho ăn. Trả về 'len', 'an' hoặc null. */
export function chamCuu(s) {
  if (!coKhu(s, 'doi')) return null; const c = (s.cuu ??= { an: 0, len: 0 }); if (c.len) { const n = c.len; s.bag.len += n; c.len = 0; dem(s, 'len', n); return 'len'; }
  if (c.an > 0 || s.bag.lua < AN_CUU) return null; s.bag.lua -= AN_CUU; c.an = 1; return 'an';
}

/** Đặt món của truyện ở ô trống gần at. Sân kín thì để một cái trong khay Xây, có rồi thì thôi. Trả về true nếu vừa đặt lên sân. */
function datHoacCat(s, k, at) { if (s.do.some((o) => o.k === k) || stock(s, k) > 0) return false; if (datGan(s, k, at)) return true; s.co[k] = 1; return false; }
/** Mở đồi cừu xong thì có bãi cừu trên đồi và ghế đan cạnh nhà. */
export function dungCuu(s) { datHoacCat(s, 'chuongcuu', [-20, 1]); datHoacCat(s, 'que', [-15, 7]); s.cuu ??= { an: 0, len: LEN }; }

/* ---- gà và táo ---- */
/** Chạm chuồng gà: nhặt trứng nếu có, không thì rải một bó lúa mì. Trả về 'trung', 'an' hoặc null. */
export function chamGa(s) {
  if (!coMon(s, 'trung')) return null; const g = s.ga; if (g.trung) { const n = g.trung; s.bag.trung += n; g.trung = 0; dem(s, 'trung', n); return 'trung'; }
  if (g.an > 0 || s.bag.lua < 1) return null; s.bag.lua -= 1; g.an = conCan(s, 'trung') > 0 ? anGiup(s, 'ga') : 1; return 'an';
}
export const TRUNG = 2, TAO_CAY = 2, CAY_CHIN = 4; // mỗi lượt gà đẻ hai trứng; tối đa bốn cây táo chín cùng lúc, mỗi cây hai quả
/** Số cây táo đang chín. Cây chín dần theo thời gian (troi), không cần chăm. */
export const conTao = (s) => (coMon(s, 'tao') ? Math.min(s.tao?.n ?? CAY_CHIN, s.do.filter((o) => o.k === 'cay').length) : 0);
/** Cây thứ mấy trong trại đang chín: các cây đầu danh sách, trừ cây vừa hái. */
export const cayChin = (s, o) => { let n = conTao(s); if (!n || o.k !== 'cay') return false; const L = s.do.filter((q) => q.k === 'cay'); return L.indexOf(o) >= L.length - n; };
export function haiTao(s, o) { const n = conTao(s); if (!n || o?.k !== 'cay') return 0; s.tao = { n: n - 1, p: s.tao?.p ?? 0 }; const L = s.do.indexOf(o); s.do.splice(L, 1); s.do.splice(s.do.findIndex((q) => q.k === 'cay') < 0 ? L : s.do.findIndex((q) => q.k === 'cay'), 0, o); s.bag.tao += TAO_CAY; dem(s, 'tao', TAO_CAY); return TAO_CAY; }
/** Dựng vạc của Hermione ở chỗ trống gần lò gạch nhất. */
export function dungVac(s) { const lo = s.do.find((o) => o.k === 'lo') ?? { i: -6, j: -6 }; return datHoacCat(s, 'vac', [lo.i + 1, lo.j + 4]); }

/** Đơn hàng hay việc đang làm đã đủ để trả chưa. */
export const ready = (s) => (s.order.viec ? s.viec >= s.order.viec[1] : has(s, s.order.need));
/** Đơn cú hằng ngày: mỗi người nhà một giọng, không lặp lại người vừa nhờ. */
/** Đơn chỉ hỏi món đã mở; ai không còn cây táo nào thì không bị hỏi món có táo. */
const lamDuoc = (s) => (e) => (e.who !== 'fleur' || (s.cuoi?.b ?? 0) >= 1) && Object.keys(e.need).every((k) => coMon(s, k) && (!['tao', 'banhtao', 'nuoc'].includes(k) || s.do.some((o) => o.k === 'cay')));
/** Mỗi đơn có bốn lời (loidon.js). Số thứ tự lời đi theo số đơn đã giao, nên lần sau gặp lại món này thì nghe câu khác. */
const coLoi = (s, e) => { if (!e) return e; const l = ((s.dem?.don ?? 0) * 3 + EXTRA.indexOf(e) + (s.cho?.length ?? 0)) % 4; return l ? { ...e, l } : { ...e }; };
/** Thêm một món nhiều công vào đơn. han: đơn khác đang xin trứng hay táo rồi, nên đơn này không xin nữa. */
function lonDan(s, e, han) {
  const cap = capDon(s); if (!e || cap < MAM_TU || rand(s) >= Math.min(0.5, 0.2 + (cap - MAM_TU) * 0.02)) return e;
  const L = MON_MAM.filter((k) => !(k in e.need) && lamDuoc(s)({ need: { [k]: 1 } }) && !((han || coHan(e)) && HAN.includes(k))); if (!L.length) return e;
  const k = L[Math.floor(rand(s) * L.length)], n = Math.max(1, Math.min(5, Math.round((cap >= 22 ? 190 : cap >= 14 ? 150 : 110) / GIA[k]))); return { ...e, need: { ...e.need, [k]: n }, them: [k, n], xu: giaMam(e.need, [k, n]) };
}
function donCu(s, truoc) { const han = (s.cho ?? []).some(coHan), L = EXTRA.filter(lamDuoc(s)).filter((e) => !(han && coHan(e)) && e.say !== truoc.say && (e.who ?? 'molly') !== (truoc.who ?? 'molly')); return lonDan(s, coLoi(s, L[Math.floor(rand(s) * L.length)]), han); }
/** Món kèm theo việc, chỉ đưa một lần. */
function giaoKho(s) { for (const [k, n] of Object.entries(s.order.kho ?? {})) s.co[k] = stock(s, k) + n; if (s.order.kho) s.mo = true; }
export function deliver(s) {
  const o = s.order;
  if (!ready(s)) return null;
  const xu = tien(s, o); take(s, o.need); nhanKem(s, o); dem(s, 'don'); if (!o.id) soNgay(s).don += 1;
  s.xu += xu;
  const story = s.story < STORY.length, truoc = s.stage, phan = (story && STORY[s.story].phan) || 0;
  if (story) { s.story += 1; s.stage = o.stage; Object.assign(s.kim, o.kim); s.bag.phan += phan; }
  s.viec = 0;
  s.order = s.story < STORY.length ? STORY[s.story] : donCu(s, o); giaoKho(s);
  if (s.order.viec?.[0] === 'mua') { s.phep.hoc = true; s.phep.ngay = 0; nangChoBac(s); for (const p of s.plots) p.wet = 0; }
  if (s.order.viec?.[0] === 'den') { s.mo = true; s.co.den = stock(s, 'den') + s.order.viec[1]; }
  if (story && o.mon && !datGan(s, o.mon, [5, -1])) s.co[o.mon] = stock(s, o.mon) + 1;
  if (s.order.vac) dungVac(s); giupLuong(s); doCho(s); sangNay(s); return { xu, id: story ? o.id : null, stage: story && s.stage !== truoc ? s.stage : null, phan };
}

/**
 * Mùa đông cây lớn chậm mà việc của cốt truyện đang thiếu nông sản: bác Hagrid có đồ để dành trong hầm. Trả về hàng còn thiếu, null là chưa cần tới bác.
 * Chỉ ở nhịp nhanh, mỗi việc xin được một lần, và chỉ vừa đủ cho việc đó. Lúa mì thì mau chín nên bác không cho mượn.
 */
export function hangHam(s) {
  const o = s.order; if (s.that || !o.id || s.xin === s.story || seasonOf(s).id !== 'dong') return null; const can = {}, ra = {};
  const them = (k, n) => { if (!RECIPES[k]) { can[k] = (can[k] ?? 0) + n; return; } const thieu = n - s.bag[k] - trongLo(s, k); if (thieu > 0) for (const [q, m] of Object.entries(RECIPES[k].need)) them(q, m * thieu); };
  for (const [k, n] of Object.entries(o.need ?? {})) them(k, n);
  const sua = (can.sua ?? 0) - s.bag.sua - s.cow.milk - (s.cow.food > 0 ? 1 : 0); if (sua > 0) can.dau = (can.dau ?? 0) + sua; // thiếu sữa nghĩa là thiếu đậu cho bò
  for (const [k, n] of Object.entries(can)) { if (!CROPS[k] || k === 'lua' || seasonFactor(SEASONS[3], k) > 0.5 || s.plots.some((p) => p.crop === k && p.g >= 1)) continue; if (n > s.bag[k]) ra[k] = n - s.bag[k]; }
  return Object.keys(ra).length ? ra : null;
}
export function xinHam(s) { const h = hangHam(s); if (!h) return null; for (const [k, n] of Object.entries(h)) s.bag[k] += n; s.xin = s.story; return h; }

/** Đơn cú chờ thêm bên cạnh việc chính, có từ sau chương một. Giao đơn nào cũng được. */
export function doCho(s) { if (s.story < CHUONG1) return; s.cho ??= []; const n = 2 + bac(s, 'cu'); while (s.cho.length < n) s.cho.push(donMoi(s)); }
/** Trứng và táo có hạn, nên mỗi lúc chỉ một đơn chờ hỏi tới chúng; các đơn khác vẫn chạy đều. */
const HAN = ['trung', 'tao', 'banhtao', 'nuoc'], coHan = (o) => Object.keys(o?.need ?? {}).some((k) => HAN.includes(k));
function donMoi(s, bo = -1) {
  const co = [s.order, ...(s.cho ?? []).filter((_, i) => i !== bo), s.sang?.lon, s.sang?.qua].filter(Boolean), han = co.some(coHan), khac = (e) => co.every((o) => o.say !== e.say && (o.who ?? 'molly') !== (e.who ?? 'molly'));
  if (!co.some((o) => o.nho) && (soNgay(s).nho ?? 0) < nhoNgay(s)) { s.hom.nho = (s.hom.nho ?? 0) + 1; const N = NHO.filter(khac), L = N.length ? N : NHO, e = L[Math.floor(rand(s) * L.length)], l = Math.floor(rand(s) * 4); return l ? { ...e, l } : { ...e }; }
  const L = EXTRA.filter(lamDuoc(s)).filter((e) => !(han && coHan(e)) && co.every((o) => o.say !== e.say)), M = L.filter(khac); return lonDan(s, coLoi(s, (M.length ? M : L)[Math.floor(rand(s) * (M.length || L.length))]), han);
}
/** Đổi một đơn chờ lấy đơn khác, mỗi ngày ba lần. i = -1: đơn chính, đổi được khi đã hết truyện. */
export const DOI_NGAY = 3;
export const conDoi = (s) => DOI_NGAY - (soNgay(s).doi ?? 0);
export const doiDuoc = (s, i) => conDoi(s) > 0 && (i < 0 ? s.story >= STORY.length && !s.order.id : !!s.cho?.[i]);
export function doiDon(s, i) { if (!doiDuoc(s, i)) return false; soNgay(s).doi = (soNgay(s).doi ?? 0) + 1; if (i < 0) s.order = donCu(s, s.order); else s.cho[i] = donMoi(s, i); return true; }
export const duCho = (s, i) => !!s.cho?.[i] && has(s, s.cho[i].need);
/** Đơn có món của chương ba thì người nhờ gửi kèm một bao phân bón, thay cho tiền; mỗi ngày tối đa năm bao. */
export const kem = (s, o) => (!o.id && (soNgay(s).kem ?? 0) < 5 && Object.keys(o.need ?? {}).some((k) => k in MO) ? 1 : 0);
const nhanKem = (s, o) => { const n = kem(s, o); if (n) { s.bag.phan += n; s.hom.kem = (s.hom.kem ?? 0) + n; } };
export function giaoCho(s, i) { if (!duCho(s, i)) return null; const o = s.cho[i], xu = tien(s, o); take(s, o.need); nhanKem(s, o); soNgay(s).don += 1; s.xu += xu; dem(s, 'don'); s.cho[i] = donMoi(s, i); return { xu, o }; }

/* ---- lời nhờ sáng nay: một đơn lớn hẹn hai ngày, một đơn trả bằng đồ ---- */
const HEN_LON = 2, ngayNay = (s) => s.that?.ngay ?? s.day;
/** Lúa và đậu để dành cho bò, gà, cừu ăn. */
const DE_DANH = 6;
/** Nông sản dư trong kho sau khi chừa phần các đơn và giỏ hội đang chờ: [món, số dư], món nhiều giá trị nhất đứng đầu. */
export function thua(s) { const giu = {}; for (const o of [s.order, ...(s.cho ?? []), s.sang?.lon]) for (const [k, n] of Object.entries(o?.need ?? {})) giu[k] = (giu[k] ?? 0) + n; const h = hoiNay(s); if (h && !h.het) for (const [k, n] of Object.entries(h.need)) giu[k] = (giu[k] ?? 0) + n; for (const k of ['lua', 'dau']) giu[k] = (giu[k] ?? 0) + DE_DANH; return Object.keys(CROPS).filter((k) => coMon(s, k)).map((k) => [k, Math.max(0, s.bag[k] - (giu[k] ?? 0))]).sort((a, b) => b[1] * GIA[b[0]] - a[1] * GIA[a[0]]); }
/** Đơn trả bằng đồ: kho càng dư thì xin càng nhiều và trả càng nhiều, có mức trần. Kho đã nhiều phân bón thì người nhờ trả bằng món bày sân. */
function donQua(s) {
  const ai = [s.order, ...(s.cho ?? []), s.sang?.lon].map((o) => o?.who ?? (o ? 'molly' : null)), L = QUA_DON.filter((e) => !ai.includes(e.who) && !(e.phan && s.bag.phan >= DU_PHAN)), e = (L.length ? L : QUA_DON)[Math.floor(rand(s) * (L.length || QUA_DON.length))], [k, du] = thua(s)[0];
  const gia = Math.max(160, Math.min(480, du * GIA[k] * 0.4)), n = Math.max(3, Math.round(gia / GIA[k])); return { who: e.who, say: e.say, l: Math.floor(rand(s) * 3), xu: 0, need: { [k]: n }, tra: e.phan ? { phan: Math.max(2, Math.min(6, Math.round((n * GIA[k]) / 80))) } : { mon: [e.mon[0], Math.max(1, Math.min(6, Math.round((n * GIA[k]) / 1.6 / e.mon[1])))] } };
}
/** Bày lời nhờ của ngày mới. Đơn lớn quá hẹn thì bay đi, không phạt gì. */
export function sangNay(s) {
  if (!daMo(s, 'homnay', s.sang)) return null; const nay = ngayNay(s), g = (s.sang ??= { ngay: 0, lon: null, qua: null }); if (g.ngay === nay) return g; g.ngay = nay;
  if (g.lon && nay > g.lon.den) g.lon = null; g.qua = null;
  if (!g.lon) { const co = [s.order, ...(s.cho ?? [])].map((o) => o?.who ?? 'molly'), D = LON_DON.filter(lamDuoc(s)), L = D.filter((e) => !co.includes(e.who ?? 'molly') && e.say !== g.cu); const e = (L.length ? L : D)[Math.floor(rand(s) * (L.length || D.length))]; g.lon = { ...e, den: nay + HEN_LON - 1 }; g.cu = e.say; }
  g.qua = donQua(s); return g;
}
/** Nhịp nhanh giữ danh sách ba việc suốt một mùa, nên việc nào làm xong thì ghi lại ngay, kẻo sang ngày mới lại thành chưa xong. */
export function ghiXong(s, k) { const h = s.homnay; if (!s.that && h?.L?.includes(k) && !(h.ok ??= []).includes(k)) h.ok.push(k); }
export const duSang = (s, k) => !!s.sang?.[k] && has(s, s.sang[k].need);
/** Giao đơn lớn (lon) hoặc đơn trả bằng đồ (qua). Cả hai không được nhân đôi và cũng không chiếm chỗ của ba đơn nhân đôi trong ngày. */
export const tienLon = (s, o) => Math.round((o.xu * (1 + 0.05 * bac(s, 'cu')) * Math.min(1, phanNay(s))) / 5) * 5;
export function giaoSang(s, k) {
  if (!duSang(s, k)) return null; const o = s.sang[k], xu = k === 'lon' ? tienLon(s, o) : 0, tra = o.tra ?? { mon: o.tang }; take(s, o.need); s.xu += xu; dem(s, 'don'); s.sang[k] = null; ghiXong(s, k);
  if (tra.phan) s.bag.phan += tra.phan; if (tra.mon) s.co[tra.mon[0]] = stock(s, tra.mon[0]) + tra.mon[1]; return { xu, o, tra };
}

export function tossGnome(s) { const h = soNgay(s), xu = h.lun < LUN_NGAY ? LUN_XU : 0; h.lun += 1; s.xu += xu; dem(s, 'lun'); s.stats.lun = (s.stats.lun ?? 0) + 1; return xu; }

/** Sửa xe bay: xe chở bột từ làng về nên lò nướng nhanh gấp đôi. */
export function buildMill(s) {
  if (s.mill || s.xu < MILL_COST) return false;
  s.xu -= MILL_COST;
  s.mill = true;
  return true;
}

/** Nhảy tới ngày đầu của một mùa (nút xem thử). */
export function jumpToSeason(s, index) {
  do s.day += 1; while (seasonIndex(s.day) !== index || (s.day - 1) % SEASON_DAYS !== 0);
  s.t = 0.12;
  s.weather = index === 3 ? 'tuyet' : 'nang';
  s.next = rollWeather(s, s.day + 1);
}

/** Đất của luống p khô đi bao nhiêu mỗi giây. */
const khoCua = (s, p) => { const N = nhip(s), ha = seasonOf(s).id === 'ha'; return (near(s, p, 'gieng') || khuCua(p.i, p.j) === 'sau' ? 0.5 : 1) / (1 + 0.25 * bac(s, 'nuoc') + 0.15 * Math.max(0, bacLon(s, 'guong') - 1)) / (N.uong && p.crop ? N.uong * N.cay[p.crop] * (ha ? N.khoHa / N.kho : 1) : ha ? N.khoHa : N.kho); };
const troiUot = (s) => s.weather === 'mua' || s.weather === 'tuyet';
const KHAT = 0.25; // đất khô thì cây chỉ lớn bằng chừng này

/**
 * Cây, bò và lò đi tiếp sec giây trong cùng một ngày. Dùng công thức đóng, nên tính một lần cho cả buổi vắng mặt
 * cũng ra đúng như tính từng khung hình, và máy chủ tính lại được y hệt.
 */
function troi(s, sec) {
  const ev = [], N = nhip(s), uot = troiUot(s);
  s.plots.forEach((p, i) => {
    const kho = khoCua(s, p), am = uot ? sec : Math.min(sec, p.wet / kho); p.wet = uot ? 1 : Math.max(0, p.wet - sec * kho);
    if (!p.crop || p.g >= 1) return;
    const v = tocCay(s, p); p.nuoc = (p.nuoc ?? 0) + Math.min(1 - p.g, v * am); // phần cây lớn lên lúc đất còn ẩm
    p.g += v * (am + (sec - am) * KHAT);
    if (p.g >= 1 - 1e-9) { p.g = 1; ev.push({ k: 'ripe', i, crop: p.crop }); }
  });
  if (s.cow.food > 0) { s.cow.food -= sec / N.bo; if (s.cow.food <= 1e-9) { s.cow.food = 0; s.cow.milk = 1; ev.push({ k: 'milk' }); } }
  for (const o of ['oven', 'vac', 'que']) {
    const m = s[o]; for (let con = sec; m?.kind;) { /* mẻ này xong thì phần giờ còn lại chuyển cho mẻ xếp sau */
      const v = nhanhLo(s, m.kind) / N.lo[m.kind], p = m.p + con * v; if (p < 1 - 1e-9) { m.p = p; break; }
      const banh = m.kind, ke = m.cho?.shift(); if (m.ready) (m.xong ??= []).push(banh); else m.ready = banh; ev.push({ k: 'bread', banh, o }); con = Math.max(0, (p - 1) / v); m.kind = ke?.[0] ?? null; m.p = ke?.[1] ?? 0;
    }
  }
  if (coMon(s, 'tao')) { const T = (s.tao ??= { n: CAY_CHIN, p: 0 }); if (T.n < CAY_CHIN) { T.p += sec / (conCan(s, 'tao') > 0 ? Math.min(N.tao, GIUP_THU) : N.tao); /* táo cho việc truyện cũng chín nhanh */ const n = Math.min(CAY_CHIN - T.n, Math.floor(T.p + 1e-9)); if (n) { T.n += n; T.p = T.n >= CAY_CHIN ? 0 : Math.max(0, T.p - n); ev.push({ k: 'tao' }); } } }
  if (s.cuu?.an > 0) { s.cuu.an -= sec / N.cuu; if (s.cuu.an <= 1e-9) { s.cuu.an = 0; s.cuu.len = LEN; ev.push({ k: 'len' }); } }
  if (s.ga.an > 0) { s.ga.an -= sec / N.ga; if (s.ga.an <= 1e-9) { s.ga.an = 0; s.ga.trung = TRUNG; ev.push({ k: 'trung' }); } }
  return ev;
}

/** Bác Arthur than nắng gắt và dạy bùa gọi mưa: chừng nào chưa trả xong việc này thì trời còn nắng, kẻo lời bác nói trái với trời. */
export function nangChoBac(s) { if (s.order?.id !== 'mua') return; s.weather = 'nang'; if (s.next === 'mua') s.next = 'nang'; }

/** Sang ngày mới: đổi trời, đổi mùa, sương giá. */
function sangNgay(s) {
  const truoc = vuCua(s); s.day += 1; s.bag.phan += bac(s, 'dat'); if (s.that) s.that.ngay += 1; s.weather = s.next; s.next = s.that ? troiThat(s.that.ngay + 1) : rollWeather(s, s.day + 1); nangChoBac(s); const ev = [];
  if (bacLon(s, 'guong')) for (const p of s.plots) p.wet = 1; // guồng nước tưới sẵn mỗi sáng
  if (s.weather === 'suong' && dung(s, 'den')) ev.push({ k: 'canh' }); else if (s.weather === 'suong') { let n = 0; for (const p of s.plots) if (p.crop && !['lua', 'nhay', 'sam'].includes(p.crop) && !p.hurt && !near(s, p, 'den') && !trongKinh(s, p)) { p.hurt = true; n += 1; } if (n) ev.push({ k: 'frost', hit: n }); }
  sangNay(s); ev.push({ k: 'day', newSeason: vuCua(s) !== truoc }); return ev;
}

/** Nhịp nhanh, người chơi đang ở trong một trò: cây, con vật và lò đi tiếp dt giây, còn ngày và mùa đứng yên chờ, để không ai mất cây vì sương giá mà không thấy. */
export const troiTiep = (s, dt) => troi(s, dt);
/** Nhịp nhanh chỉ ngủ được từ lúc chập tối. Ngủ giữa trưa thì mỗi lần bấm nút là xong hết cây với bánh, chẳng còn gì để chờ. */
export const NGU_TU = 0.6;
export const nguDuoc = (s) => !s.that && s.t >= NGU_TU;
/** Còn bao nhiêu giây nữa thì ngủ được. */
export const conNgu = (s) => Math.max(0, NGU_TU - s.t) * DAY;
/** Nhịp nhanh: chạy tiếp dt giây; trả về các việc vừa xảy ra để màn hình phản ứng. */
export function tick(s, dt) { const ev = troi(s, dt); s.t += dt / DAY; if (s.t >= 1) { s.t -= 1; ev.push(...sangNgay(s)); } return ev; }

/* ---- giờ máy chủ ---- */
/**
 * Đưa trại tới giờ máy chủ now. s.luc là giờ đã tính tới lần trước.
 * Nhịp thật: qua từng ngày một. Nhịp nhanh: cây, bò, lò đi tiếp, còn ngày và mùa đứng yên chờ người chơi.
 * Giờ lùi (máy chủ sửa lại giờ sai) thì chỉ đặt lại mốc, không tính gì.
 */
export function denGio(s, now) {
  const luc = s.luc ?? now, ev = []; s.luc = now; if (now <= luc) return ev;
  if (!s.that) return troi(s, Math.min(GIO, (now - luc) / 1000));
  if (now - luc > 120 * NGAY) { const ngay = ngayThat(now) - 1, bo = ngay - s.that.ngay; for (const p of s.plots) if (p.crop) p.g = 1; s.that.ngay = ngay; s.day += bo; s.next = troiThat(ngay + 1); }
  for (let t = Math.max(luc, now - 120 * NGAY); t < now;) { const het = (s.that.ngay + 1) * NGAY - VN, toi = Math.min(now, Math.max(t, het)); ev.push(...troi(s, (toi - t) / 1000)); if (toi === het || het < t) ev.push(...sangNgay(s)); t = toi; }
  return ev;
}
/** Hết chương một thì trại vào nhịp thật. */
export const xongChuong = (s) => s.story >= CHUONG1;
export function vaoNhipThat(s, now) { const ngay = ngayThat(now); s.that = { ngay, lech: (s.t - sangToi(now) + 1) % 1 }; s.luc = now; // lech: sáng tối nối tiếp từ chỗ đang chơi
  s.weather = troiThat(ngay); s.next = troiThat(ngay + 1); s.phep.ngay = 0; s.sang = null; sangNay(s); }
/** Còn bao nhiêu giây nữa luống i chín nếu lúc nào cũng đủ nước. */
export const conTuoi = (s, i) => { const p = s.plots[i]; return !p.crop || p.g >= 1 ? 0 : (1 - p.g) / tocCay(s, p); };
/** Số giây còn lại của ngày trong trại. */
const conNgay = (s) => (s.that ? Math.max(0, (s.that.ngay + 1) * NGAY - VN - s.luc) / 1000 : (1 - s.t) * DAY);
/** Còn bao nhiêu giây nữa luống i chín, nếu mùa giữ như bây giờ và không tưới thêm. Đang mưa thì đất ướt tới hết ngày, qua ngày mới bắt đầu khô. */
export function conLai(s, i) {
  const p = s.plots[i], can = conTuoi(s, i); if (!can) return 0;
  const am = !troiUot(s) ? p.wet / khoCua(s, p) : s.next === 'mua' || s.next === 'tuyet' ? Infinity : conNgay(s) + 1 / khoCua(s, p); return can <= am ? can : am + (can - am) / KHAT;
}
/** Món k làm nhanh gấp mấy lần: xe bay chở bột cho lò, tay nghề cho từng món. */
export const nhanhLo = (s, k) => (s.mill && !RECIPES[k].o ? 2 : 1) * (1 + 0.12 * tayNghe(s, k)) * (1 + (RECIPES[k].o ? 0 : 0.1 * bacLon(s, 'coixay')));
export const conLo = (s, o = 'oven') => (s[o].kind ? ((1 - s[o].p) * nhip(s).lo[s[o].kind]) / nhanhLo(s, s[o].kind) : 0);
/** Còn bao nhiêu giây nữa thì mọi mẻ đang xếp đều xong. */
export const conHet = (s, o = 'oven') => conLo(s, o) + (s[o]?.cho ?? []).reduce((n, [k, p]) => n + ((1 - p) * nhip(s).lo[k]) / nhanhLo(s, k), 0);
export const conGa = (s) => s.ga.an * nhip(s).ga;
export const conBo = (s) => s.cow.food * nhip(s).bo;
/** Khoảng thời gian viết cho người đọc: 45 giây, 12 phút, 3 giờ 20 phút, 2 ngày. */
export function doDai(sec) {
  if (sec < 60) return `${Math.max(1, Math.round(sec))} giây`; const m = Math.round(sec / 60); if (m < 60) return `${m} phút`;
  const h = Math.floor(m / 60); if (h < 24) return `${h} giờ${m % 60 ? ` ${m % 60} phút` : ''}`; const d = Math.floor(h / 24); return `${d} ngày${h % 24 && d < 4 ? ` ${h % 24} giờ` : ''}`;
}

/* ---- chỉ đọc: con số cho người chơi xem trước, không hàm nào ở đây làm đổi trại ---- */
/** Từng mẻ ở lò hay vạc (mẻ đang làm rồi tới các mẻ xếp sẵn): đang được cả nhà giúp thì trả số giây thường của món đó, không thì 0. */
export function meGiup(s, o = 'oven') {
  const m = s[o]; if (!m?.kind) return []; const da = {}; for (const k of daXong(s, o)) da[k] = (da[k] ?? 0) + 1;
  return [[m.kind, m.p], ...(m.cho ?? [])].map(([k, p]) => { const n = nhip(s).lo[k] / nhanhLo(s, k), thieu = dangGiup(s) ? (s.order.need[k] ?? 0) - (s.bag[k] ?? 0) - (da[k] ?? 0) : 0; da[k] = (da[k] ?? 0) + 1; return thieu > 0 && n > gioGiup(s, k) + 1 && (1 - p) * n <= gioGiup(s, k) + 1 ? n : 0; });
}
/** Nấu món k bây giờ mà được giúp thì trả số giây thường, không thì 0. */
export const thuongMon = (s, k) => { const n = nhip(s).lo[k] / nhanhLo(s, k); return gioLam(s, k) < n - 1 ? n : 0; };
/** Luống i, bò, gà hay cây táo đang được cả nhà giúp thì trả số giây thường, không thì 0. Luống và táo tính từ chỗ đang lớn, bò và gà tính trọn một bữa. */
export function thuongCho(s, noi, i = 0) {
  if (!dangGiup(s)) return 0; const N = nhip(s), an = (k, mon, con) => (con > 0 && anGiup(s, k) < 1 && con <= anGiup(s, k) + 1e-9 && conCan(s, mon) > 0 ? N[k] : 0);
  if (noi === 'luong') { const p = s.plots[i]; if (!p?.crop || p.g >= 1 || !p.giup) return 0; const n = 1 / tocCay(s, { ...p, giup: 0 }); return n > GIUP_CAY + 1 ? (1 - p.g) * n : 0; }
  if (noi === 'bo') return an('bo', 'sua', s.cow?.food); if (noi === 'ga') return an('ga', 'trung', s.ga?.an);
  return noi === 'tao' && s.tao?.n < CAY_CHIN && N.tao > GIUP_THU + 1 && conCan(s, 'tao') > 0 ? (1 - s.tao.p) * N.tao : 0;
}
/** Còn bao nhiêu giây nữa có thêm một cây táo chín, theo đúng nhịp đang chạy. */
export const conQuaTao = (s) => (1 - (s.tao?.p ?? 0)) * (conCan(s, 'tao') > 0 ? Math.min(nhip(s).tao, GIUP_THU) : nhip(s).tao);
/**
 * Đơn o còn thiếu hàng: món nào phải chờ lâu nhất và chừng mấy giây, { k, giay }; đủ hàng thì null. Tính dè dặt: mọi thứ nối đuôi nhau, luống mới gieo chỉ được hai phần và chỉ tưới một lần.
 * Mỗi đơn tính riêng, coi như cả kho dành cho đơn đó. Chỉ việc truyện mới được tính giờ có người giúp.
 */
export function lauNhat(s, o) {
  const need = o?.need ?? {}, thieu = (k, n) => Math.max(0, n - (s.bag[k] ?? 0)), can = Object.keys(need).filter((k) => thieu(k, need[k]) > 0); if (!can.length) return null;
  const N = nhip(s), giup = !!o.id && dangGiup(s), rut = (n, g) => (giup ? Math.min(n, g) : n), tong = {}, them = (k, n) => { tong[k] = (tong[k] ?? 0) + n; }, me = {}, xong = {}, den = {};
  for (const k in need) if (!RECIPES[k]) them(k, need[k]);
  for (const k of can) if (RECIPES[k]) { /* mẻ đã xong, đang làm, đang xếp được tính trước, còn lại mới phải nấu thêm */
    const lo = RECIPES[k].o ?? 'oven', m = s[lo], L = daXong(s, lo).filter((q) => q === k).map(() => 0); let t = m?.kind ? conLo(s, lo) : 0; if (m?.kind === k) L.push(t); for (const [q, p] of m?.cho ?? []) { t += ((1 - p) * N.lo[q]) / nhanhLo(s, q); if (q === k) L.push(t); }
    const b = Math.ceil(thieu(k, need[k]) / (1 + (lo === 'oven' ? bac(s, 'lo') : 0))); me[k] = { lo, san: L[Math.min(b, L.length) - 1] ?? 0, nua: Math.max(0, b - L.length) }; for (const [q, n] of Object.entries(RECIPES[k].need)) them(q, n * me[k].nua);
  }
  const vat = [['sua', 'bo', 1 + bac(s, 'bo'), s.cow?.milk > 0, s.cow?.food > 0 ? conBo(s) : 0, 'dau', 1], ['trung', 'ga', TRUNG, s.ga?.trung > 0, s.ga?.an > 0 ? conGa(s) : 0, 'lua', 1], ['len', 'cuu', LEN, s.cuu?.len > 0, s.cuu?.an > 0 ? s.cuu.an * N.cuu : 0, 'lua', AN_CUU]].filter(([k]) => thieu(k, tong[k] ?? 0) > 0)
    .map(([k, noi, moi, san, dang, an, bua]) => { const nua = Math.ceil(thieu(k, tong[k]) / moi) - (san || dang ? 1 : 0); them(an, bua * nua); return [k, dang, nua * (noi === 'cuu' ? N.cuu : rut(N[noi], GIUP_THU)), nua ? an : null]; });
  const cho = (i) => (s.plots[i].wet <= 0 ? conTuoi(s, i) : conLai(s, i));
  for (const k in tong) if (CROPS[k] && thieu(k, tong[k]) > 0) {
    let con = thieu(k, tong[k]), t = 0; for (const [g, n] of s.plots.map((p, i) => [cho(i), p.crop === k ? yieldOf(s, p).n : 0]).filter(([, n]) => n).sort((a, b) => a[0] - b[0])) if (con > 0) { con -= n; t = g; }
    if (con > 0) { const m = Math.ceil(con / 2), L = s.plots.map((_, i) => cho(i)).sort((a, b) => a - b), n = N.cay[k] / seasonFactor(seasonOf(s), k), am = N.uong ? N.uong * N.cay[k] * (seasonOf(s).id === 'ha' ? N.khoHa / N.kho : 1) : Infinity, g = giup ? gioCay(s, k) : n; t = Math.max(t, L[Math.min(m, L.length) - 1] + Math.ceil(m / L.length) * (g <= am ? g : am + (g - am) / KHAT)); }
    xong[k] = t;
  }
  for (const [k, dang, nua, an] of vat) xong[k] = Math.max(dang, (an && xong[an]) || 0) + nua;
  if (thieu('tao', tong.tao ?? 0) > 0) { const n = Math.ceil(thieu('tao', tong.tao) / TAO_CAY) - (s.tao?.n ?? CAY_CHIN), T = rut(N.tao, GIUP_THU); xong.tao = !s.do.some((q) => q.k === 'cay') ? Infinity : n > 0 ? (1 - (s.tao?.p ?? 0)) * T + (n - 1) * T : 0; }
  for (const k in me) { const { lo, san, nua } = me[k], n = N.lo[k] / nhanhLo(s, k); xong[k] = nua ? (den[lo] = Math.max(den[lo] ?? (s[lo]?.kind ? conHet(s, lo) : 0), ...Object.keys(RECIPES[k].need).map((q) => xong[q] ?? 0)) + nua * (giup ? Math.min(n, gioGiup(s, k)) : n)) : san; }
  return can.map((k) => ({ k, giay: xong[k] ?? 0 })).reduce((a, b) => (b.giay >= a.giay ? b : a));
}

/* ---- bản lưu ---- */
/** Đọc trạng thái đã lưu; null nếu không phải trại của bản này. */
export function moTrai(s) {
  if (!s || s.v !== 2 || !Array.isArray(s.plots) || !s.plots.length || !Array.isArray(s.do) || !s.bag || !(s.story >= 0)) return null;
  if (!s.gia4) { s.xu *= 4; s.gia4 = 1; } // bản thử đầu tính tiền nhỏ hơn bốn lần
  s.bag = { ...TUI, ...s.bag }; s.vac ??= { kind: null, p: 0, ready: null }; s.ga ??= { an: 0, trung: 0 };
  s.do = s.do.filter((o) => ITEMS[o.k]); for (const [k, [i, j]] of Object.entries(CHO_DAU)) if (!s.do.some((o) => o.k === k)) s.do.push({ k, i, j, r: 0, cu: 1 }); // bản lưu cũ: nhà và xe còn ở chỗ ban đầu
  if (s.story < STORY.length && s.order?.id !== STORY[s.story].id) { s.order = STORY[s.story]; s.viec = 0; giaoKho(s); } else if (s.story < STORY.length) s.order = STORY[s.story]; else if (s.order && !s.order.id && !EXTRA.some((e) => e.say === s.order.say)) s.order = donCu(s, s.order);
  for (const o of [s.order, ...(s.cho ?? [])]) { const e = o && !o.id && EXTRA.find((q) => q.say === o.say); if (o?.them && !(Array.isArray(o.them) && o.them[1] > 0 && o.need?.[o.them[0]] === o.them[1] && o.them[0] in GIA)) delete o.them; /* bản lưu hỏng thì coi như đơn thường */ if (e) o.xu = o.them ? giaMam(e.need, o.them) : giaDon(o.need); else if (o?.nho) { const q = NHO.find((x) => x.say === o.say); if (q) o.xu = q.xu; } } // đơn đang chờ trong bản lưu cũ theo bảng giá mới, kể cả đơn nhỏ
  s.co ??= {}; traTang(s); /* sau khi lọc món lạ khỏi sân, trả lại quà bị mất */
  nangChoBac(s); giupLuong(s); dungAo(s);
  if (s.story >= 1 && s.kim) s.kim.molly = O_NHA; /* bác Molly ở nhà từ lúc mở màn; bản lưu ghi đúng lúc đang diễn cảnh thì kim còn kẹt ở Đi xa */
  if (s.story >= MO.keo) dungVac(s); if (coKhu(s, 'doi')) dungCuu(s); doCho(s); sangNay(s); bayNang(s); return s.order ? s : null;
}
