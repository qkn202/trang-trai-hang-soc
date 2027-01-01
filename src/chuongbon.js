// Chương bốn, "Kim thứ mười": đám cưới Bill và Fleur. Mười chặng trải trên nhiều ngày thật, mỗi chặng góp hàng dần dần
// rồi diễn một cảnh.
// Hàm thuần để máy chủ tính lại được. Chương này không trả Sickle: quà là món riêng cho sân trại và người nhà mới.
import { capMo, moRong, ngayTrai } from './cap.js';
import { STORY, dem, soTay } from './rules.js';

const nguyen = (v) => Math.max(0, Math.floor(Number(v) || 0));
/** Xong ba chương đầu và trại lên cấp này thì lá thư đầu tiên tới. */
export const CUOI_CAP = 12;
/** Bản lưu cũ mở chương này ở cấp 38 mà chưa cần xong ba chương: vẫn tính là hợp lệ. */
const CAP_CU = 38;
/**
 * cap: trại lên cấp này mới xem được cảnh, hàng thì góp trước lúc nào cũng được; cứ hai cấp một chặng, để người ghé ít cũng xem được đám cưới trong chừng năm tuần (chủ game quyết 2026-12-31).
 * who: ai nhờ. need: hàng góp vào, góp từng ít một được. viec: [việc tay, số lần], đếm từ lúc chặng này tới lượt (xem VIEC_TAY). nghi: ít nhất mấy ngày sau chặng trước mới xong được chặng này.
 * xong: cảnh diễn khi đủ hàng. qua: món riêng vào khay Xây. tin: dòng trong sổ sau khi xong.
 */
export const CUOI = [
  {
    id: 'thu',
    ten: 'Lá thư mùi hoa ly',
    who: 'bill',
    nghi: 0,
    cap: 12,
    need: { banh: 20, lua: 40 },
    say: 'Anh sắp cưới vợ, em ơi! Theo lệ làng thì phải biếu mỗi nhà một ổ bánh mì với một bó lúa. Em góp giúp anh nhé.',
    tin: 'Cả làng đã nhận bánh báo tin.',
  },
  {
    id: 'phong',
    ten: 'Căn phòng cuối hành lang',
    who: 'ginny',
    nghi: 2,
    cap: 14,
    need: { sua: 10 },
    viec: ['mua', 2],
    say: 'Phòng chị Fleur xong rồi, mà chị bảo ở đây lặng quá, không ngủ được. Cậu gọi hai trận mưa rơi trên mái cho chị nghe nhé, sữa ấm để tớ hâm. Đừng kể với ai là ý của tớ.',
    tin: 'Fleur ngủ ngon lắm, dậy muộn tới tận trưa.',
  },
  {
    id: 'sup',
    ten: 'Cuộc thi nấu súp',
    who: 'fleur',
    nghi: 3,
    cap: 16,
    need: { sup: 14, trung: 24 },
    say: 'Bác Molly và chị thi nấu ăn. Cả làng sẽ chấm, nên cần thật nhiều súp củ nhảy với trứng. Ai thua thì rửa bát.',
    tin: 'Hai nồi súp đều sạch bong. Hòa.',
  },
  {
    id: 'leu',
    ten: 'Cái lều có cửa sổ',
    who: 'charlie',
    nghi: 2,
    cap: 18,
    need: { man: 32, banhtao: 12 },
    qua: 'leucuoi',
    say: 'Lều cưới dựng gần xong thì bé rồng hắt hơi một cái, giờ mái có thêm cửa sổ. Kiếm giúp anh mận bay để nhấc mái lên vá, với bánh táo cho đội vá lều.',
    tin: 'Lều đã vá xong, vết vá nằm phía sau.',
  },
  {
    id: 'vay',
    ten: 'Gấu váy bị tha mất',
    who: 'hermione',
    nghi: 3,
    cap: 20,
    need: { ken: 40 },
    viec: ['lun', 6],
    say: 'Thần lùn tha mất một đoạn gấu váy cưới về lót ổ! Cậu ném giúp tớ sáu con, thể nào cũng có con chịu nhả. Bùa nối vải để tớ lo, chỉ cần hoa kèn kéo thành chỉ vàng.',
    tin: 'Váy đẹp hơn cả lúc đầu.',
  },
  {
    id: 'anh',
    ten: 'Tấm ảnh trong ngăn kéo',
    who: 'fleur',
    nghi: 2,
    cap: 22,
    need: { tao: 40 },
    viec: ['chup', 3],
    say: 'Đừng nói với bác Molly nhé. Chị muốn đám cưới này là của cả hai đôi. Em chụp ba tấm ảnh quanh trại để chị dán cạnh tấm cũ, với hái thật nhiều táo để kết vòng.',
    tin: 'Bác Molly vẫn chưa biết gì.',
  },
  {
    id: 'ghe',
    ten: 'Một trăm lẻ bốn khách',
    who: 'percy',
    nghi: 3,
    cap: 24,
    need: { dau: 40 },
    viec: ['bay', 5],
    qua: 'sannhay',
    say: 'Khách tới sớm sẽ đứng ngơ ngác mười bảy phút trước giờ làm lễ. Bày thêm năm món trong sân cho họ ngắm, với đậu cho họ nhai. Xếp theo thứ tự chữ cái.',
    tin: 'Sơ đồ chỗ ngồi dài mười chín trang.',
  },
  {
    id: 'dem',
    ten: 'Đêm trước ngày cưới',
    who: 'molly',
    nghi: 3,
    cap: 26,
    need: { nuoc: 12, sua: 24 },
    viec: ['khuay', 1],
    say: 'Mai là ngày cưới rồi, đứa nào cũng thao thức. Bác pha sữa nóng với nước mận bay cho cả nhà. Cháu khuấy vạc giúp bác một lượt, tay bác cứ run.',
    tin: 'Đèn phòng Fleur tắt lúc nửa đêm.',
  },
  {
    id: 'cuoi',
    ten: 'Ngày cưới',
    who: 'bill',
    nghi: 3,
    cap: 28,
    need: { banhbi: 22, banhtao: 14, sup: 12 },
    qua: 'banhcuoi',
    say: 'Hôm nay đấy em ơi! Bàn tiệc còn thiếu bánh bí, bánh táo với súp nữa thôi. Đủ là nhạc nổi lên.',
    tin: 'Đèn trời bay kín cả thung lũng.',
  },
  {
    id: 'kim',
    ten: 'Kim thứ mười',
    who: 'arthur',
    nghi: 1,
    cap: 30,
    need: { lua: 10 },
    qua: 'dongho10',
    say: 'Cưới xong rồi mà cái đồng hồ vẫn rung, cháu ạ. Mang giúp bác bó lúa lau mặt men, bác mở nó ra xem sao.',
    tin: 'Đồng hồ hết rung rồi.',
  },
];
export const buocCuoi = (s) => Math.min(CUOI.length, nguyen(s.cuoi?.b));
export const cuoiDuoc = (s) => moRong(s) && capMo(s) >= (s.story >= STORY.length ? CUOI_CAP : CAP_CU);
/** Xong ba chương mà thư chưa tới: còn phải lên cấp mấy. 0 là không phải chờ. */
export const capThu = (s) => (!s.cuoi && s.story >= STORY.length && capMo(s) < CUOI_CAP ? CUOI_CAP : 0);
/** Chương đã mở màn chưa (người chơi đã xem lá thư đầu tiên). */
export const cuoiMo = (s) => !!s.cuoi;
export const cuoiXong = (s) => buocCuoi(s) >= CUOI.length;
export function moCuoi(s) {
  if (s.cuoi || !cuoiDuoc(s)) return false;
  s.cuoi = vao(s, 0);
  return true;
}
/** Bước vào chặng thứ b: ghi ngày, thùng góp trống, và sổ đếm lúc này nếu chặng có việc tay. */
function vao(s, b) {
  const v = CUOI[b]?.viec;
  return { b, tu: ngayTrai(s), gop: {}, ...(v ? { dau: soTay(s, v[0]) } : {}) };
}
export const chang = (s) => (cuoiMo(s) && !cuoiXong(s) ? CUOI[buocCuoi(s)] : null);
export const daGopCuoi = (s, g) => nguyen(s.cuoi?.gop?.[g]);
export const thieuCuoi = (s) => {
  const c = chang(s),
    r = {};
  if (c) for (const [g, n] of Object.entries(c.need)) if (n > daGopCuoi(s, g)) r[g] = n - daGopCuoi(s, g);
  return r;
};
/** Việc tay của chặng đang làm: { k, n, co, du }, null là chặng này không có. */
export const viecCuoi = (s) => {
  const v = chang(s)?.viec;
  if (!v) return null;
  const nay = soTay(s, v[0]),
    co = Math.max(0, Math.min(v[1], nay - (Number.isInteger(s.cuoi.dau) ? s.cuoi.dau : nay)));
  return { k: v[0], n: v[1], co, du: co >= v[1] };
};
/** Bản lưu cũ: hàng đã góp cho món mà chặng này không còn cần thì trả về kho, việc tay thì đếm từ bây giờ. */
export function donCuoi(s) {
  const c = s && chang(s);
  if (!c) return s;
  const gop = {};
  for (const [g, v] of Object.entries(s.cuoi.gop ?? {})) {
    const vua = Math.min(nguyen(v), c.need[g] ?? 0);
    if (vua) gop[g] = vua;
    if (nguyen(v) > vua && Number.isFinite(s.bag?.[g])) s.bag[g] += Math.min(40, nguyen(v) - vua);
  }
  s.cuoi.gop = gop;
  if (c.viec && !Number.isInteger(s.cuoi.dau)) s.cuoi.dau = soTay(s, c.viec[0]);
  return s;
}
/** Còn mấy ngày nữa mới tới hẹn. */
export const conNgay = (s) => {
  const c = chang(s);
  return c ? Math.max(0, nguyen(s.cuoi.tu) + c.nghi - ngayTrai(s)) : 0;
};
export function gopCuoi(s, g, giu = 0) {
  const n = Math.min(thieuCuoi(s)[g] ?? 0, Math.max(0, s.bag[g] - giu));
  if (!n) return 0;
  s.bag[g] -= n;
  s.cuoi.gop = { ...s.cuoi.gop, [g]: daGopCuoi(s, g) + n };
  return n;
}
/** Chặng đang làm còn phải chờ trại lên cấp mấy. 0 là đủ cấp rồi. */
export const choCap = (s) => {
  const c = chang(s);
  return c && capMo(s) < c.cap ? c.cap : 0;
};
/** Đã góp đủ hàng và làm xong việc tay của chặng này. */
export const duCuoi = (s) => !Object.keys(thieuCuoi(s)).length && (viecCuoi(s)?.du ?? true);
export const xongDuoc = (s) => !!chang(s) && !choCap(s) && !conNgay(s) && duCuoi(s);
/** Xong một chặng: sang chặng sau, nhận món riêng nếu có. Trả về chặng vừa xong. */
export function xongChang(s) {
  if (!xongDuoc(s)) return null;
  const c = chang(s);
  s.cuoi = vao(s, buocCuoi(s) + 1);
  if (c.qua) s.co[c.qua] = (s.co[c.qua] ?? 0) + 1;
  dem(s, 'cuoi');
  return c;
}
/** Fleur có mặt ở trại từ sau chặng đầu. */
export const coFleur = (s) => buocCuoi(s) >= 1;
/** Kim đồng hồ sau chương bốn: thêm Fleur, và kim thứ mười. */
export const kimDu = (s) => ({ ...s.kim, ...(cuoiXong(s) ? { chau: 0, fleur: 0 } : {}) });
