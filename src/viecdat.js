// Việc riêng của hai khu đất cuối: bãi phù sa bên kia suối (mỗi sáng bới được một món nước để lại) và vòng nấm hát ở
// bìa rừng (mỗi tối học một bài). Thêm việc khuấy vạc của Hermione, mỗi ngày một lượt.
// Hàm thuần để máy chủ tính lại được. Không sinh Sickle, không sinh phân bón: chỉ có món sưu tầm, chút phấn giống lạ và
// màu sơn riêng.
import { ngayTrai } from './cap.js';
import { coKhu, dem } from './rules.js';
import { giongGan, tangPhan } from './laigiong.js';

/** Mười hai món suối để lại: [mã, tên, ai nhận ra nó, lời người đó]. */
export const PHU_SA = [
  ['cuc', 'Cúc áo đồng', 'molly', 'Cúc áo khoác của Arthur! Bác tìm nó từ hồi Percy còn quấn tã.'],
  ['khoa', 'Chìa khóa có cánh', 'harry', 'Nó còn vẫy cánh kìa. Chắc bay lạc từ trường về đây.'],
  ['bongden', 'Bóng đèn Muggle', 'arthur', 'Nguyên vẹn! Người ta nhốt được ánh sáng vào đây, cháu tin nổi không?'],
  ['vay', 'Vảy rồng nhỏ', 'charlie', 'Vảy của rồng con thay lứa đầu. Em cầm nó, tay sẽ ấm cả buổi.'],
  ['co', 'Quân mã bằng đá', 'ron', 'Quân mã của tớ! Nó bỏ trốn sau ván thua hồi mùa hè.'],
  ['chuong', 'Chuông mèo', 'hermione', 'Của Crookshanks. Tớ đeo cho nó, và nó quyết định là không.'],
  ['kinh', 'Mắt kính vỡ', 'harry', 'À. Cái này đúng là của tớ. Cái thứ bao nhiêu thì tớ không nhớ.'],
  ['lo', 'Lọ mực không cạn', 'percy', 'Tôi tưởng Fred đã ném nó đi. Hóa ra là Fred đã ném nó đi thật.'],
  ['nhan', 'Nhẫn cỏ hóa đá', 'bill', 'Dấu bùa cổ đấy. Người ta tặng nhau để khỏi quên đường về.'],
  ['khuy', 'Tai dài bị cắt', 'fred', 'Bằng chứng! Mẹ cắt nó, mẹ thả xuống suối, và nó vẫn nghe được.'],
  ['trung', 'Trứng đá có vân', 'hagrid', 'Bác nghĩ là đá thôi. Nhưng cháu cứ để gần lò sưởi, biết đâu.'],
  [
    'thu',
    'Lá thư trong chai',
    'luna',
    '“Gửi người nhặt được: hôm nay trời đẹp.” Tớ viết hồi bảy tuổi. Tớ đoán đúng rồi.',
  ],
];
/** Mười hai bài của vòng nấm, học lần lượt mỗi tối một bài. */
export const BAI_NAM = [
  'Ru cây con',
  'Trăng qua giậu',
  'Mưa trên mũ nấm',
  'Ốc sên đi chợ',
  'Cú gọi cú',
  'Điệu nhảy ba chân',
  'Suối kể chuyện',
  'Thần lùn trốn tìm',
  'Đom đóm xếp hàng',
  'Gió ghé ống khói',
  'Rễ sồi ngáy',
  'Bài hát của Hang Sóc',
];
export const SO_NAM = 5;
/** Đủ bấy nhiêu món phù sa hay bài nấm thì được một màu sơn: xem DAT_MAU trong ao.js. */
export const MOC_DAT = [4, 8, 12];

const nguyen = (v) => Math.max(0, Math.floor(Number(v) || 0));
export const daBoi = (s) => (Array.isArray(s.phusa?.co) ? s.phusa.co : []);
export const daHat = (s) => Math.min(BAI_NAM.length, nguyen(s.nam?.bai));
/** Sáng nay còn món nào chờ bới không. */
export const conBoi = (s) =>
  coKhu(s, 'sau') && nguyen(s.phusa?.ngay) !== ngayTrai(s) && (daBoi(s).length < PHU_SA.length || !!giongGan(s));
/** Món sẽ bới được hôm nay: đổi theo ngày, không bao giờ trùng món đã có. null là đã đủ bộ. */
function monBoi(s) {
  const co = new Set(daBoi(s)),
    L = PHU_SA.filter(([id]) => !co.has(id));
  return L.length ? L[(ngayTrai(s) * 7) % L.length] : null;
}
/** Bới xong: trả về { mon, phan, mau } hay null. mau: vừa đủ mốc để có thêm màu sơn. */
export function boi(s) {
  if (!conBoi(s)) return null;
  const mon = monBoi(s);
  s.phusa = { ngay: ngayTrai(s), co: mon ? [...daBoi(s), mon[0]] : daBoi(s) };
  dem(s, 'phusa');
  return {
    mon,
    phan: mon ? null : tangPhan(s),
    mau: mon && MOC_DAT.includes(s.phusa.co.length) ? s.phusa.co.length : 0,
  };
}
/** Tối nay nấm còn bài mới không. Hết mười hai bài thì mỗi tối vẫn hát lại một bài, đổi lấy chút phấn. */
export const conHat = (s) => coKhu(s, 'rung') && nguyen(s.nam?.ngay) !== ngayTrai(s);
/** Giai điệu tối nay: dãy số thứ tự nấm, dài dần từ ba tới bảy nốt, không lặp quá hai lần liền một cây. */
export function baiHat(s) {
  const b = daHat(s),
    n = b >= BAI_NAM.length ? 5 : 3 + Math.floor(b / 2.5),
    L = [];
  let x = (b * 131 + (b >= BAI_NAM.length ? ngayTrai(s) : 0) * 17 + 7) >>> 0;
  while (L.length < n) {
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    const k = (x >>> 16) % SO_NAM;
    if (L.at(-1) === k && L.at(-2) === k) continue;
    L.push(k);
  }
  return L;
}
/** Hát đúng cả bài: trả về { ten, so, moi, phan, mau } hay null. */
export function hatXong(s) {
  if (!conHat(s)) return null;
  const moi = daHat(s) < BAI_NAM.length,
    bai = daHat(s) + (moi ? 1 : 0);
  s.nam = { ngay: ngayTrai(s), bai };
  dem(s, 'nam');
  return {
    ten: BAI_NAM[(moi ? bai : ngayTrai(s) % BAI_NAM.length || 1) - 1],
    so: bai,
    moi,
    phan: tangPhan(s),
    mau: moi && MOC_DAT.includes(bai) ? bai : 0,
  };
}
/** Khuấy vạc: ba vòng ngược chiều kim đồng hồ lúc vạc đang nấu, mỗi ngày một lượt. */
export const conKhuay = (s) => !!s.vac?.kind && nguyen(s.khuay) !== ngayTrai(s);
/** Khuấy xong: trả về { phan } hay null. phan: chút phấn giống lạ vớt được, null là chưa có giống nào cần. */
export function khuayVac(s) {
  if (!conKhuay(s)) return null;
  s.khuay = ngayTrai(s);
  dem(s, 'khuay');
  return { phan: tangPhan(s) };
}
/** Máy chủ soi ba mục này: mã lạ, trùng, đi lùi, nhiều hơn số ngày đã qua, có khi chưa mở đất. */
export function kiemDat(cu, s) {
  const loi = [],
    a = daBoi(cu),
    b = daBoi(s),
    ma = new Set(PHU_SA.map(([id]) => id)),
    ngay = Math.max(0, ngayTrai(s) - ngayTrai(cu));
  if (
    s.phusa !== undefined &&
    (!Array.isArray(s.phusa?.co) ||
      new Set(b).size !== b.length ||
      b.some((id) => !ma.has(id)) ||
      !coKhu(s, 'sau') ||
      nguyen(s.phusa.ngay) > ngayTrai(s))
  )
    loi.push('khu-dat');
  if (
    s.nam !== undefined &&
    (!Number.isInteger(s.nam?.bai) ||
      s.nam.bai < 0 ||
      s.nam.bai > BAI_NAM.length ||
      !coKhu(s, 'rung') ||
      nguyen(s.nam.ngay) > ngayTrai(s))
  )
    loi.push('khu-dat');
  if (s.khuay !== undefined && (!Number.isInteger(s.khuay) || s.khuay < 0 || s.khuay > ngayTrai(s))) loi.push('khuay');
  if (nguyen(s.khuay) < nguyen(cu.khuay)) loi.push('di-lui');
  if ((s.dem?.khuay ?? 0) - (cu.dem?.khuay ?? 0) > ngay + (nguyen(cu.khuay) !== ngayTrai(cu) ? 1 : 0))
    loi.push('khuay');
  if (
    a.some((id) => !b.includes(id)) ||
    daHat(s) < daHat(cu) ||
    nguyen(s.phusa?.ngay) < nguyen(cu.phusa?.ngay) ||
    nguyen(s.nam?.ngay) < nguyen(cu.nam?.ngay)
  )
    loi.push('di-lui');
  const lan = (truoc) => ngay + (nguyen(truoc?.ngay) !== ngayTrai(cu) ? 1 : 0);
  if (
    b.length - a.length > lan(cu.phusa) ||
    daHat(s) - daHat(cu) > lan(cu.nam) ||
    (s.dem?.phusa ?? 0) - (cu.dem?.phusa ?? 0) > lan(cu.phusa) ||
    (s.dem?.nam ?? 0) - (cu.dem?.nam ?? 0) > lan(cu.nam)
  )
    loi.push('khu-dat');
  return [...new Set(loi)];
}
