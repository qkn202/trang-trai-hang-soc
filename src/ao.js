// Áo của Hang Sóc, nhà kho và năm căn nhà mua ở cửa hàng: kiểu mái, màu mái, màu tường, màu khung gỗ. Chỉ để đẹp, chỉ tiêu Sickle chứ không bao giờ cho thêm.
// Hàm thuần, máy chủ chép dùng chung. Trong trại: s.ao = { nha: { k, m, t, g }, kho: { m, t, g }, co: ['k.rom', 'm.tim', …] }. Thiếu mục nào là đang để kiểu gốc.
import { dsGiong } from './laigiong.js';
import { coMauTet } from './lichtet.js';

export const KIEU = { rom: { vi: 'Mái rơm', xu: 8_000 }, vay: { vi: 'Ngói vảy cá', xu: 18_000 }, co: { vi: 'Mái cỏ hoa', xu: 35_000 } };
export const XU_MAU = 2_000;
/** [tên, màu, 1 nếu cho không, cấp tặng nếu chỉ có theo cấp]. Bốn màu mái của bốn Nhà ai cũng có sẵn. */
export const MAU = {
  m: { do: ['Đỏ Gryffindor', '#b5232c', 1], lam: ['Lam Ravenclaw', '#2d5aa6', 1], luc: ['Lục Slytherin', '#1f7a4d', 1], vang: ['Vàng Hufflepuff', '#e6a824', 1], tim: ['Tím oải hương', '#7d5bb0'], hong: ['Hồng cánh sen', '#e27c93'], ngoc: ['Xanh ngọc', '#2fa39a'], than: ['Đá phiến', '#4f5a69'], hoanghon: ['Cam hoàng hôn', '#d96528', 0, 4], lasen: ['Xanh lá sen', '#5d8f3e', 0, 21], matong: ['Nâu mật ong', '#9e6224', 0, 34], manchin: ['Đỏ rượu vang', '#6b1d3a', 0, 41], suongsom: ['Xanh sương sớm', '#6c96ad', 0, 49] },
  t: { sua: ['Trắng sữa', '#f1e8d6', 1], bo: ['Vàng bơ', '#f0c763', 1], dao: ['Hồng đào', '#eab09c'], troi: ['Xanh da trời', '#9cc3df'], baha: ['Bạc hà', '#a9cf9f'], dat: ['Đất nung', '#c97d55'], hoaca: ['Tím hoa cà', '#bfa7da'], bac: ['Xám bạc', '#b9bec4'], kemdau: ['Hồng phấn dâu', '#e89ab0', 0, 9], comnon: ['Xanh cốm non', '#c8d67a', 0, 25], catvang: ['Vàng nắng thu', '#e29842', 0, 36], suongmu: ['Xanh khói lam', '#7898a8', 0, 44], quekho: ['Nâu vỏ quế', '#9c6244', 0, 53] },
  g: { trang: ['Trắng ngà', '#ece2cd', 1], den: ['Nâu đen', '#4a342a', 1], do: ['Đỏ mận', '#8e2a35'], lam: ['Lam đêm', '#2f4f86'], luc: ['Lục rêu', '#3d6b3a'], vang: ['Vàng nghệ', '#d99a2b'], tim: ['Tím than', '#54407c'], ngoc: ['Xanh cổ vịt', '#22727a'], gohong: ['Cam gạch son', '#c4542c', 0, 16], hatde: ['Nâu hạt dẻ', '#7a4528', 0, 31], xanhbo: ['Xanh lá trà', '#6e8c4a', 0, 39], hongque: ['Hồng gỗ đào', '#c9727e', 0, 46], dongco: ['Đồng hun cổ', '#8c7238', 0, 58] },
};
/** Màu tự nhuộm, sơn được cả mái, tường và khung, không mua được. g-<giống>: gặt đủ NHUOM giỏ giống lạ đó. p<n>, n<n>: đủ n món phù sa, n bài nấm. l<n>, h<n>: đủ n đơn của làng, n đơn cùng nhóm. y<n>: quà mốc Lộc của Tết. */
export const NHUOM = 3;
const DAT_MAU = { p: { 4: ['Đất phù sa', '#8a5a3c'], 8: ['Rêu suối', '#7f9a55'], 12: ['Sỏi xanh', '#86a9b4'] }, n: { 4: ['Mũ nấm đỏ', '#d4513a'], 8: ['Dạ quang', '#8fe3c4'], 12: ['Đêm rừng', '#33476f'] }, l: { 3: ['Gạch đầu làng', '#b5694a'], 6: ['Cỏ đồi', '#9db86a'], 9: ['Chuông đồng', '#c69a3f'], 12: ['Chiều làng Ottery', '#d98273'] }, h: { 2: ['Bơ bia', '#d9a04e'], 5: ['Khói tàu tốc hành', '#a7a3ad'], 9: ['Mực lông cú', '#3f5570'], 14: ['Nến Đại Sảnh', '#f2d9a0'] }, y: { 1: ['Đỏ Tết', '#c8281e'], 2: ['Vàng mai', '#f2bc2e'] } };
const TU_NHUOM = Object.fromEntries([...Object.entries(dsGiong()).map(([id, v]) => [`g-${id}`, [v[2], v[3], 0, 0, 1]]), ...Object.entries(DAT_MAU).flatMap(([l, M]) => Object.entries(M).map(([n, v]) => [`${l}${n}`, [...v, 0, 0, 1]]))]);
for (const l of ['m', 't', 'g']) Object.assign(MAU[l], TU_NHUOM);
export const tuNhuom = (loai, id) => loai !== 'k' && !!MAU[loai]?.[id]?.[4];
/** Trại s đã nhuộm được màu id chưa. */
export const daNhuom = (s, id) => (id[0] === 'y' ? coMauTet(s ?? {}) : id.startsWith('g-') ? (s?.lai?.co?.includes(id.slice(2)) && (s.lai.nhuom?.[id.slice(2)] ?? 0) >= NHUOM) || false : ((id[0] === 'p' ? s?.phusa?.co?.length : id[0] === 'l' ? s?.lang?.n : id[0] === 'h' ? s?.nhom?.n : s?.nam?.bai) ?? 0) >= +id.slice(1));
/** Đếm màu tự nhuộm đã có và tất cả. Màu Tết chỉ tính khi đã được, để ngoài dịp Tết không ai thấy thiếu hai màu không kiếm được. */
export const demNhuom = (s) => { const L = Object.keys(TU_NHUOM).filter((id) => id[0] !== 'y' || daNhuom(s, id)); return [L.filter((id) => daNhuom(s, id)).length, L.length]; };
export const mauDat = (l, n) => DAT_MAU[l]?.[n]?.[0] ?? '';
const MAU_CAP = Object.fromEntries(Object.entries(MAU).flatMap(([l, M]) => Object.entries(M).filter(([, v]) => v[3]).map(([id, v]) => [v[3], [l, id]])));
export const mauTheoCap = (n) => MAU_CAP[n] ?? null;
/** Màu gốc, chỉ để vẽ ô "Màu gốc" trong khay. Mái có màu gốc riêng theo từng kiểu. */
export const GOC = { nha: { m: { '': '#a34a24', rom: '#b0843f', vay: '#3f6470', co: '#cf8f78' }, t: '#a38158', g: '#7d522a' }, kho: { m: '#66807e', t: '#774824', g: '#7a4c1e' }, choitra: { m: '#cf8088', t: '#dba7ac', g: '#eadfc8' }, thapcu: { m: '#5a7083', t: '#a39a8a', g: '#94592a' }, nhacay: { m: '#7f8a42', t: '#b57e46', g: '#94592a' }, nhahagrid: { m: '#5f6e78', t: '#a39a8a', g: '#94592a' }, tiemweasley: { m: '#a12f45', t: '#e08040', g: '#2f8c84' } };
export const PHAN = { nha: ['k', 'm', 't', 'g'], kho: ['m', 't', 'g'], ...Object.fromEntries(['choitra', 'thapcu', 'nhacay', 'nhahagrid', 'tiemweasley'].map((k) => [k, ['m', 't', 'g']])) };
const la = (loai, id) => typeof id === 'string' && Object.hasOwn(loai === 'k' ? KIEU : MAU[loai] ?? {}, id);
export const tenAo = (loai, id) => (!id ? (loai === 'k' ? 'Ngói đất nung' : 'Màu gốc') : loai === 'k' ? KIEU[id].vi : MAU[loai][id][0]);
export const capAo = (loai, id) => (!id || loai === 'k' ? 0 : MAU[loai]?.[id]?.[3] ?? 0);
export const giaAo = (loai, id) => (!id ? 0 : loai === 'k' ? KIEU[id].xu : MAU[loai][id][2] || capAo(loai, id) || tuNhuom(loai, id) ? 0 : XU_MAU);
export const coAo = (s, loai, id) => (tuNhuom(loai, id) ? daNhuom(s, id) : capAo(loai, id) ? (s?.capNhan ?? 0) >= capAo(loai, id) : !giaAo(loai, id) || !!s?.ao?.co?.includes(`${loai}.${id}`));
/** Đang mặc gì ở chỗ cho (nha hoặc kho). thu: { cho, loai, id } đang ướm thử, chưa mua. */
export const dangAo = (s, cho, thu) => { const a = { ...(s.ao?.[cho] ?? {}) }; if (thu?.cho === cho) { a[thu.loai] = thu.id; if (thu.loai === 'k') delete a.m; } return a; }; // đổi kiểu mái thì mái về màu tự nhiên của kiểu đó
/** Mặc thứ đã có. id rỗng là trở về kiểu gốc. */
export function macAo(s, cho, loai, id) {
  if (!PHAN[cho]?.includes(loai) || (id && !la(loai, id)) || !coAo(s, loai, id)) return false; const a = (s.ao ??= {}), o = (a[cho] ??= {}); if (loai === 'k' && (o.k ?? '') !== (id ?? '')) delete o.m; if (id) o[loai] = id; else delete o[loai]; if (!Object.keys(o).length) delete a[cho]; if (!Object.keys(a).length) delete s.ao; return true;
}
/** Mua một màu hay một kiểu rồi mặc luôn. Mua một lần, dùng mãi, căn nào cũng mặc được. */
export function muaAo(s, cho, loai, id) {
  if (!PHAN[cho]?.includes(loai) || !la(loai, id) || capAo(loai, id) || tuNhuom(loai, id) || coAo(s, loai, id)) return false; const xu = giaAo(loai, id); if (s.xu < xu) return false; s.xu -= xu; (s.ao ??= {}).co = [...(s.ao.co ?? []), `${loai}.${id}`]; return macAo(s, cho, loai, id);
}
/** Bỏ mục lạ trong áo của một trại nhận từ ngoài. Trả về undefined nếu không còn gì. xem: chỉ lấy phần đang mặc, cho người khác xem. */
export function sachAo(ao, xem = false) {
  const r = {}; if (!ao || typeof ao !== 'object') return undefined; for (const cho in PHAN) { const o = {}; for (const loai of PHAN[cho]) if (la(loai, ao[cho]?.[loai])) o[loai] = ao[cho][loai]; if (Object.keys(o).length) r[cho] = o; }
  if (!xem && Array.isArray(ao.co)) { const L = [...new Set(ao.co)].filter((x) => { const [loai, id, du] = String(x).split('.'); return !du && la(loai, id) && giaAo(loai, id) > 0; }); if (L.length) r.co = L; } return Object.keys(r).length ? r : undefined;
}
/** Dọn áo của trại vừa mở: bỏ mục lạ, cởi thứ chưa mua hoặc chưa tới cấp. */
export function dungAo(s) { const ao = sachAo(s.ao); if (ao) for (const cho in PHAN) for (const l in ao[cho] ?? {}) if (!coAo({ ao, capNhan: s.capNhan, lai: s.lai, phusa: s.phusa, nam: s.nam, lang: s.lang, nhom: s.nhom, tet: s.tet }, l, ao[cho][l])) delete ao[cho][l]; const r = sachAo(ao); if (r) s.ao = r; else delete s.ao; }
/** Tiền đã bỏ ra may áo, máy chủ cộng vào của cải để đối chiếu. */
export const tienAo = (s) => (s.ao?.co ?? []).reduce((n, x) => { const [loai, id] = String(x).split('.'); return n + (la(loai, id) && !capAo(loai, id) ? giaAo(loai, id) : Infinity); }, 0);
/** Áo có đúng khuôn không: không có mục lạ, không mặc thứ chưa mua. */
export const aoHop = (s) => { if (s.ao === undefined) return true; const a = sachAo(s.ao), gon = (o) => JSON.stringify(Object.keys(PHAN).map((cho) => o?.[cho] ?? {}).map((q) => Object.entries(q).sort()).concat([[...(o?.co ?? [])].sort()])); return !!a && gon(a) === gon(s.ao) && Object.keys(s.ao).every((k) => k in PHAN || k === 'co') && Object.keys(PHAN).every((cho) => Object.entries(a[cho] ?? {}).every(([loai, id]) => coAo(s, loai, id))); };
