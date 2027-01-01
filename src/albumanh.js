// Album ảnh: năm mươi thứ trong trại để chụp bằng máy ảnh Muggle của bác Arthur. Hàm thuần, không đụng hình.
// Bản lưu chỉ giữ tên ảnh và số sao; tấm ảnh nằm lại trên máy của người chơi. Quà là đồ bày và phân bón, không có
// Sickle.
import { CROPS, coMon, daMo, dem, nhanQua, quaPhan, stock, vuCua } from './rules.js';
import { ngayTrai } from './cap.js';

const nguyen = (v) => Math.max(0, Math.floor(Number(v) || 0));
export const TRANG = { nguoi: 'Người nhà', vat: 'Con vật', ruong: 'Ruộng chín', troi: 'Trời và mùa', noi: 'Nơi chốn' };
const NG = {
  molly: 'Bác Molly',
  arthur: 'Bác Arthur',
  ron: 'Ron',
  ginny: 'Ginny',
  harry: 'Harry',
  hermione: 'Hermione',
  luna: 'Luna',
  hagrid: 'Bác Hagrid',
  fred: 'Fred',
  george: 'George',
  percy: 'Percy',
  charlie: 'Charlie',
  bill: 'Bill',
  fleur: 'Fleur',
};
const VANG = 'lúc nắng xiên, sáng sớm hay chiều muộn';
/** id: [trang, tên, khoảnh khắc ba sao]. */
export const ANH = {
  ...Object.fromEntries(
    Object.entries(NG).map(([k, v]) => [
      `p-${k}`,
      ['nguoi', v, k === 'molly' ? 'lúc bác cười hay ôm ai đó' : 'lúc đang làm việc hoặc đang cười'],
    ]),
  ),
  bo: ['vat', 'Bò Cúc', 'lúc Cúc ngủ hoặc đang ăn'],
  ga: ['vat', 'Gà Dậu', 'lúc Dậu mổ thóc'],
  lun: ['vat', 'Thần lùn vườn', 'lúc đang bay qua hàng rào'],
  cu: ['vat', 'Cú đưa thư', 'lúc cú đang bay'],
  buom: ['vat', 'Bướm', 'lúc bướm đậu yên'],
  chim: ['vat', 'Chim cổ đỏ', 'lúc chim vụt bay'],
  ca: ['vat', 'Cá quẫy dưới suối', 'chụp trúng là ba sao'],
  cuu: ['vat', 'Cừu Ba Dư', 'lúc lông còn dày'],
  meo: ['vat', 'Mèo Crookshanks', 'lúc mèo ngủ'],
  'r-lua': ['ruong', 'Lúa mì chín', VANG],
  'r-dau': ['ruong', 'Đậu chín', VANG],
  'r-bi': ['ruong', 'Bí đỏ chín', VANG],
  'r-man': ['ruong', 'Mận bay chín', VANG],
  'r-ken': ['ruong', 'Hoa kèn nở', VANG],
  'r-nhay': ['ruong', 'Củ nhảy chín', VANG],
  'r-dautay': ['ruong', 'Dâu tây chín', VANG],
  'r-sam': ['ruong', 'Nhân sâm lớn', VANG],
  'r-tao': ['ruong', 'Cây táo sai quả', VANG],
  't-xuan': ['troi', 'Hang Sóc mùa Xuân', 'có từ ba người trong ảnh'],
  't-ha': ['troi', 'Hang Sóc mùa Hạ', 'có từ ba người trong ảnh'],
  't-thu': ['troi', 'Hang Sóc mùa Thu', 'có từ ba người trong ảnh'],
  't-dong': ['troi', 'Hang Sóc mùa Đông', 'có từ ba người trong ảnh'],
  't-mua': ['troi', 'Nhà trong mưa', 'có từ ba người trong ảnh'],
  't-tuyet': ['troi', 'Nhà trong tuyết', 'có từ ba người trong ảnh'],
  't-sang': ['troi', 'Bình minh trên mái ngói', 'có từ ba người trong ảnh'],
  't-chieu': ['troi', 'Hoàng hôn', 'có từ ba người trong ảnh'],
  't-dem': ['troi', 'Cửa sổ sáng đèn ban đêm', 'có từ ba người trong ảnh'],
  'n-cau': ['noi', 'Cầu đá qua suối', 'có người đứng gần'],
  'n-coixay': ['noi', 'Cối xay gió', 'có người đứng gần'],
  'n-guong': ['noi', 'Guồng nước', 'có người đứng gần'],
  'n-nhakinh': ['noi', 'Nhà kính số Ba', 'có người đứng gần'],
  'n-sanbong': ['noi', 'Sân Quidditch', 'có người đứng gần'],
  'n-xehang': ['noi', 'Xe hàng Hẻm Xéo', 'có người đứng gần'],
  'n-leucuoi': ['noi', 'Lều cưới', 'có người đứng gần'],
  'n-sannhay': ['noi', 'Sàn nhảy lúc lên đèn', 'có người đứng gần'],
  'n-dongho10': ['noi', 'Đồng hồ mười một kim', 'có người đứng gần'],
};
export const SO_ANH = Object.keys(ANH).length;
/** Đủ chừng này thứ khác nhau thì có quà. mon: món chỉ album mới có, co: món bày sân thường, bag: hàng. */
export const MOC_ANH = [
  [6, { mon: 'giaanh' }],
  [12, { co: { den: 2 } }],
  [18, { co: { bon: 3 } }],
  [25, { mon: 'mayanh' }],
  [35, { co: { bi: 3 } }],
  [SO_ANH, { co: { bon: 5, ghe: 2 }, vang: true }],
];
const HANG = [
  [0, 'Người mới cầm máy'],
  [6, 'Thợ ảnh tập sự'],
  [15, 'Thợ ảnh của làng'],
  [25, 'Phóng viên trại'],
  [35, 'Nhiếp ảnh gia'],
  [SO_ANH, 'Đôi mắt của Hang Sóc'],
];

export const anhDuoc = (s) => daMo(s, 'anh', s.anh);
export const soAnh = (s) => Object.keys(s.anh ?? {}).filter((k) => ANH[k]).length;
export const saoAnh = (s) =>
  Object.entries(s.anh ?? {}).reduce((n, [k, v]) => n + (ANH[k] ? Math.min(3, nguyen(v)) : 0), 0);
export const hangAnh = (s) => HANG.filter(([n]) => soAnh(s) >= n).at(-1)[1];
/**
 * Chấm một thứ trong khung. to: chiều cao so với khung, lech: cách tâm (0 là chính giữa, 1 là mép), dep: đúng khoảnh
 * khắc, che: có người đứng chắn. Trả về 0 tới 3 sao.
 */
export function chamAnh(id, { to, lech, dep, che }) {
  const nho =
    { buom: 0.032, ca: 0.09, chim: 0.075, ga: 0.11, lun: 0.13, bo: 0.13, cuu: 0.12 }[id] ??
    (id.startsWith('p-') ? 0.2 : id.startsWith('t-') ? 0.45 : 0.17);
  if (to < nho || lech > 0.86) return 0;
  const gon = !che && to >= nho * 1.5 && lech < 0.45;
  return gon ? (dep ? 3 : 2) : 1;
}
/**
 * Cất những thứ chụp được. Trả về { moi, hon, qua, nho }: thứ mới, thứ được thêm sao, quà mốc, và có đúng ảnh bác
 * Arthur nhờ không.
 */
export function catAnh(s, ds) {
  if (ds.length) dem(s, 'chup');
  const truoc = soAnh(s),
    moi = [],
    hon = [];
  s.anh ??= {};
  for (const { id, sao } of ds) {
    if (!ANH[id] || !(sao >= 1 && sao <= 3)) continue;
    const cu = nguyen(s.anh[id]);
    if (!cu) moi.push(id);
    else if (sao > cu) hon.push(id);
    s.anh[id] = Math.max(cu, sao);
  }
  const sau = soAnh(s),
    qua = MOC_ANH.filter(([n]) => truoc < n && sau >= n);
  for (const [, q] of qua) {
    if (q.mon) s.co[q.mon] = stock(s, q.mon) + 1;
    nhanQua(s, q);
  }
  let nho = false;
  const n = anhNho(s);
  if (n && !n.xong && ds.some((d) => d.id === n.id && d.sao >= 2)) {
    s.anhNho = { ...s.anhNho, xong: true };
    nho = nhanQua(s, quaNho(s));
    dem(s, 'anhnho');
  }
  return { moi, hon, qua, nho };
}
/* ---- mỗi ngày bác Arthur nhờ một tấm ---- */
export const PHAN_NHO = 3,
  quaNho = (s) => quaPhan(s, PHAN_NHO, { dagach: 2 });
/** Số món bày sân k đã được tặng nhờ các mốc của album. */
export const tangAnh = (s, k) => MOC_ANH.reduce((t, [n, q]) => t + (soAnh(s) >= n ? (q.co?.[k] ?? 0) : 0), 0);
/** Thứ này hôm nay có chụp được không, chỉ xét những điều bản lưu biết. */
function coHomNay(s, id) {
  const [l, k] = id.includes('-') ? [id[0], id.slice(2)] : ['v', id],
    co = (m) => s.do.some((o) => o.k === m);
  if (l === 'p')
    return ['fred', 'george', 'percy', 'charlie', 'bill'].includes(k)
      ? s.kim[k] === 0
      : k === 'fleur'
        ? nguyen(s.cuoi?.b) >= 1
        : true;
  if (l === 'r') return k === 'tao' ? coMon(s, 'tao') : !!CROPS[k] && coMon(s, k);
  if (l === 'n')
    return k === 'cau' ? true : k === 'xehang' ? false : k === 'guong' ? nguyen(s.lon?.guong?.bac) > 0 : co(k);
  if (l === 't')
    return (
      {
        mua: s.weather === 'mua',
        tuyet: s.weather === 'tuyet',
        xuan: vuCua(s) === 0,
        ha: vuCua(s) === 1,
        thu: vuCua(s) === 2,
        dong: vuCua(s) === 3,
      }[k] ?? true
    );
  return id === 'cuu' ? co('chuongcuu') : true;
}
/** Tấm bác Arthur nhờ hôm nay: ưu tiên thứ chưa có, rồi tới thứ ít sao. */
export function anhNho(s) {
  if (!anhDuoc(s)) return null;
  const ngay = ngayTrai(s);
  if (s.anhNho?.ngay === ngay && ANH[s.anhNho.id]) return s.anhNho;
  const L = Object.keys(ANH).filter(
      (id) => coHomNay(s, id) && id !== s.anhNho?.id && !['ca', 'lun', 'meo'].includes(id),
    ),
    it = Math.min(...L.map((id) => nguyen(s.anh?.[id]))),
    M = L.filter((id) => nguyen(s.anh?.[id]) === it);
  return (s.anhNho = { ngay, id: M[(ngay * 7 + 3) % M.length], xong: false });
}
