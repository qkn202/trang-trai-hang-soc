// Mỗi bộ mô hình là một lượt tải. Bảng này nói món nào nằm trong bộ nào, và trại đang mở cần những bộ nào: trại mới chỉ
// tải nhà và vườn, có thêm món gì thì tải thêm bộ đó.
import { ITEMS, bacLon } from './rules.js';
import { moRong } from './cap.js';

export const BO = {
  kyniem: ['coden', 'quanco', 'tunho', 'bunhin2', 'kinhlup', 'dongho', 'otrung', 'odenmau', 'cupnha', 'bien'],
  suasang: ['kebanh', 'bomnuoc', 'khomco', 'uphan', 'tuhat', 'chuongcu'],
  hoimua: ['conghoa', 'duhe', 'thapbi', 'caythong', 'phaohoa'],
  chuongba: ['vac', 'banhkem', 'dentroi'],
  hoican: ['bigiai'],
  bepmolly: ['kegiavi'],
  bansuoi: ['bando', 'beca'],
  trangtri: [
    'raotrang',
    'dagach',
    'thungthu',
    'chongchong',
    'boncham',
    'tuonglun',
    'giachoi',
    'banan',
    'xichdu',
    'leutrai',
  ],
  floo: ['lofloo'],
  giong: ['kehat', 'bunhinhoa'],
  khudat: ['que', 'chuongcuu'],
  cuoi: ['leucuoi', 'sannhay', 'banhcuoi', 'dongho10'],
  anh: ['giaanh', 'mayanh'],
  moccap: ['cotco', 'vong', 'daiphun', 'kinhthienvan', 'phuonghoang', 'cupvang'],
  lon1: ['coixay', 'guong'],
  lon2: ['nhakinh', 'sanbong'],
  luatrai: ['luatrai'],
  xom1: ['choitra', 'thapcu', 'nhacay'],
  xom2: ['nhahagrid', 'tiemweasley'],
  minphale: ['minphale'],
  tetqua: ['neu', 'dentet', 'quat', 'caudoi', 'nguqua', 'noibanh', 'tuongde', 'canhdao', 'congden', 'banhchung'],
  tet: ['de', 'cagiay'],
  hogqua: ['hopthu', 'thungbia', 'denbuucuc', 'ghemuriel', 'dengiay'],
};
/* Phố Hogsmeade do hogpho.js tự tải lúc sang làng. Trong bộ có cái đèn, cái cây, cái ghế trùng tên với đồ ở trại,
   nên để ngoài mọi vòng lặp của bảng: không món nào của trại bị trỏ nhầm sang đây. */
Object.defineProperty(BO, 'hog1', {
  value: [
    'bacaychoi',
    'buucuc',
    'buucuc_van',
    'buucuc_mo',
    'tiem1',
    'tiem2',
    'tiem3',
    'tiem4',
    'tiem1_van',
    'tiem2_van',
    'tiem3_van',
    'tiem4_van',
    'lo',
    'den',
    'ghe',
    'bien',
    'thung',
    'tuong',
    'cay',
    'matduong',
    'nui',
    'quan_ban',
    'pho_hoi',
    'buucuc_bien',
    'buucuc_den',
    'lo_cui',
    'lau_dai',
  ],
});
const CUA = Object.fromEntries(Object.entries(BO).flatMap(([bo, L]) => L.map((k) => [k, bo])));
/** Bộ chứa món k; món dựng sẵn cùng nhà và vườn thì không có. */
/** Món sơn lại (`goc` trong ITEMS) dùng mô hình của mẫu gốc nên cần đúng bộ của mẫu đó. */
export const boCua = (k) => CUA[ITEMS[k]?.goc ?? k];
/** Đồ dùng riêng của vài cảnh, tải trước khi diễn. */
export const BO_CANH = { sinhnhat: ['chuongba'], vac: ['chuongba'], cuoi9: ['cuoi', 'hoimua'] };
/** Những bộ mà trại s cần để bày đủ đồ. */
export function canBo(s) {
  const L = new Set();
  for (const o of s.do ?? []) L.add(boCua(o.k));
  for (const [k, n] of Object.entries(s.co ?? {})) if (n > 0) L.add(boCua(k));
  if (moRong(s) || s.khu?.length || s.cuu) L.add('khudat');
  for (const k of [...BO.lon1, ...BO.lon2]) if (bacLon(s, k) || s.tho?.k === k) L.add(boCua(k));
  L.delete(undefined);
  return [...L];
}
