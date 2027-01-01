// Đơn của làng: từ cấp 15, mỗi tuần làng Ottery nhờ một việc lớn, gom hàng của nhiều khu đất trong vài ngày.
// Hàm thuần để máy chủ tính lại được. Không trả Sickle, không trả phân bón: chỉ có món trang trí, phấn giống lạ, màu
// sơn riêng và một cảnh ngắn.
import { capMo, moRong, tuanTrai } from './cap.js';
import { STORY, coKhu, dem, stock } from './rules.js';
import { tangPhan } from './laigiong.js';

const nguyen = (v) => Math.max(0, Math.floor(Number(v) || 0));
const LANG_CAP = 15;
/** Đủ bấy nhiêu đơn của làng thì được một màu sơn: xem DAT_MAU trong ao.js. */
export const MOC_LANG = [3, 6, 9, 12];
/**
 * who: ai mang lời nhờ tới. need: hàng cần khi đã mở đủ bốn khu. tang: món trang trí. o: chỗ diễn cảnh (xem goc trong main.js). canh: cảnh ngắn lúc giao xong. tin: dòng trong sổ.
 * Khu nào chưa mở thì hàng của khu đó đổi sang món khác, theo bảng THAY.
 */
export const LANG = [
  {
    id: 'cho',
    ten: 'Phiên chợ đầu tháng',
    who: 'molly',
    need: { banhtao: 5, dautay: 10, lua: 12 },
    tang: ['banan', 1],
    say: 'Cô bán hàng ở chợ làng ốm, cả sạp để trống. Mình bày thay cô ấy một phiên nhé cháu.',
    o: 'nha',
    canh: [
      ['molly', 'Bán hết từ lúc chưa tới chín giờ!'],
      ['ron', 'Con bán giỏi mà mẹ.'],
      ['molly', 'Con mua hết nửa sạp, Ron.'],
    ],
    tin: 'Cô bán hàng khỏe lại, tặng trại cái bàn ăn ngoài vườn.',
  },
  {
    id: 'aoam',
    ten: 'Áo ấm cho lớp học nhỏ',
    who: 'hermione',
    need: { aolen: 3, sua: 12, trung: 10 },
    tang: ['chongchong', 1],
    say: 'Lò sưởi trường làng hỏng mất rồi. Tớ sửa được lò, nhưng mấy bạn nhỏ cần áo len với sữa nóng ngay hôm nay.',
    o: 'nha',
    canh: [
      ['hermione', 'Có một bé hỏi áo này có phép không.'],
      ['ginny', 'Cậu trả lời sao?'],
      ['hermione', 'Tớ nói có. Phép của bác Molly.'],
    ],
    tin: 'Cả lớp cùng làm tặng trại một cái chong chóng gió.',
  },
  {
    id: 'cau',
    ten: 'Cây cầu bị nước cuốn',
    who: 'charlie',
    need: { banh: 14, sup: 6, dau: 14 },
    tang: ['dagach', 24],
    say: 'Nước lên làm trôi cây cầu đầu làng. Hai chục người đang dựng lại dưới mưa, anh lo phần ăn cho họ mà anh chỉ biết nướng cháy.',
    o: 'song',
    canh: [
      ['charlie', 'Cầu xong rồi. Chắc hơn cả cầu cũ.'],
      ['fred', 'Bọn em có khắc tên lên đó.'],
      ['charlie', 'Tên ai?'],
      ['fred', 'Tên anh Percy. Để ai hỏi thì hỏi anh ấy.'],
    ],
    tin: 'Gạch thừa của cây cầu chở hết về trại.',
  },
  {
    id: 'benh',
    ten: 'Trạm xá thiếu thuốc',
    who: 'hermione',
    need: { sam: 6, nuoc: 5, ken: 14 },
    tang: ['tuonglun', 1],
    say: 'Cả xóm dưới bị cảm rồng, hắt hơi ra khói. Trạm xá cần nhân sâm làm thuốc, với hoa kèn cho phòng bệnh đỡ buồn.',
    o: 'nha',
    canh: [
      ['hermione', 'Mọi người khỏi cả rồi, chỉ còn một ông cụ vẫn hắt hơi ra khói.'],
      ['charlie', 'Ông ấy chưa khỏi à?'],
      ['hermione', 'Khỏi rồi. Ông thích vậy, châm bếp cho tiện.'],
    ],
    tin: 'Ông cụ tạc tặng trại một ông thần lùn bằng đá.',
  },
  {
    id: 'dem',
    ten: 'Đêm ngắm sao băng',
    who: 'luna',
    need: { keo: 5, dautay: 12, banhbi: 5 },
    tang: ['leutrai', 1],
    say: 'Tuần này sao rơi nhiều lắm. Cả làng sẽ nằm trên đồi, mà nằm lâu thì đói. Sao cũng đói, nhưng chúng ăn ít.',
    o: 'song',
    canh: [
      ['luna', 'Tớ đếm được bốn mươi mốt ngôi sao rơi.'],
      ['harry', 'Cậu ước gì?'],
      ['luna', 'Tớ ước cho chúng rơi trúng chỗ êm.'],
    ],
    tin: 'Cả làng để lại cái lều cho trại, dặn sang năm lại lên đồi.',
  },
  {
    id: 'cuu',
    ten: 'Bầy cừu của bác hàng xóm',
    who: 'hagrid',
    need: { len: 10, lua: 20, sua: 10 },
    tang: ['giachoi', 1],
    say: 'Hàng xóm mất bầy cừu trong đêm bão. Chưa tìm ra thì nhà ông ấy lạnh lắm. Mình góp ít len với đồ ăn nhé.',
    o: 'bo',
    canh: [
      ['hagrid', 'Tìm được cừu rồi! Cả bầy ngủ trong bếp của bác.'],
      ['ginny', 'Bác không thấy lạ ạ?'],
      ['hagrid', 'Bác tưởng đó là tấm thảm mới.'],
    ],
    tin: 'Bác hàng xóm đóng tặng một cái giá treo chổi bay.',
  },
  {
    id: 'thuyen',
    ten: 'Cuộc đua thuyền giấy',
    who: 'fred',
    need: { banhtao: 5, trung: 12, tao: 24 },
    tang: ['boncham', 1],
    say: 'Cả làng đua thuyền dọc suối. Bọn tớ bán vé, bọn tớ bán đồ ăn, bọn tớ cũng làm trọng tài. Công bằng tuyệt đối.',
    o: 'song',
    canh: [
      ['george', 'Thuyền của bố thắng.'],
      ['fred', 'Thuyền của bố có gắn động cơ, George.'],
      ['george', 'Trọng tài không thấy gì hết.'],
      ['fred', 'Trọng tài là hai đứa mình mà.'],
    ],
    tin: 'Tiền vé góp lại mua được cái bồn tắm cho chim.',
  },
  {
    id: 'thuvien',
    ten: 'Cái thư viện dột',
    who: 'percy',
    need: { ken: 16, banh: 12, nhay: 8 },
    tang: ['thungthu', 1],
    say: 'Mái thư viện làng dột đúng kệ sách luật. Tôi đã xếp ca cho người vá mái, còn thiếu suất ăn trưa. Kèm phụ lục.',
    o: 'nha',
    canh: [
      ['percy', 'Không cuốn nào bị ướt.'],
      ['molly', 'Con che bằng gì vậy?'],
      ['percy', 'Bằng áo choàng mới của con.'],
      ['molly', 'Lại đây mẹ ôm một cái nào.'],
    ],
    tin: 'Thư viện tặng hộp thư cú, để trại mượn sách qua đường bay.',
  },
  {
    id: 'ongbut',
    ten: 'Quà cho xóm cuối đường',
    who: 'george',
    need: { aolen: 3, keo: 5, banhbi: 5 },
    tang: ['xebi', 1],
    say: 'Xóm cuối đường không ai ghé bao giờ. Bọn tớ tính để quà trước cửa rồi chạy. Chạy là phần bọn tớ giỏi nhất.',
    o: 'lo',
    canh: [
      ['fred', 'Có bà cụ mở cửa đúng lúc bọn mình đặt quà.'],
      ['george', 'Bà cụ đuổi theo hai đứa.'],
      ['fred', 'Để đưa bánh. Bọn mình chạy mất nửa làng mới biết.'],
    ],
    tin: 'Giờ tuần nào hai anh em cũng ghé nhà bà cụ ăn bánh.',
  },
  {
    id: 'nhac',
    ten: 'Ban nhạc không có trống',
    who: 'arthur',
    need: { bi: 10, man: 12, sup: 5 },
    tang: ['bunhin', 2],
    say: 'Ban nhạc làng rơi mất cái trống xuống hồ. Bác nghĩ ra rồi: bí to khoét ruột, gõ kêu lắm. Còn mận bay để buộc cho trống khỏi rơi lần nữa.',
    o: 'nha',
    canh: [
      ['arthur', 'Cả làng nhảy tới nửa đêm!'],
      ['molly', 'Anh gõ cái thìa vào nồi của em suốt buổi, Arthur.'],
      ['arthur', 'Nó cùng tông với quả bí mà em.'],
    ],
    tin: 'Hai con bù nhìn đứng gõ phách hay quá, làng cho trại luôn.',
  },
  {
    id: 'duong',
    ten: 'Con đường tối',
    who: 'bill',
    need: { sam: 6, nuoc: 5, banh: 14 },
    tang: ['raotrang', 14],
    say: 'Đường từ làng về đây tối om, lại có lời nguyền cũ làm ai đi cũng lạc. Anh gỡ được, nhưng phải thức mấy đêm. Tiếp sức cho anh nhé.',
    o: 'song',
    canh: [
      ['bill', 'Gỡ xong rồi. Hóa ra là bùa chống trộm của một cụ phù thủy đãng trí.'],
      ['hermione', 'Chống trộm gì ạ?'],
      ['bill', 'Trộm trứng gà. Cụ quên nói với lời nguyền là ai không phải trộm.'],
    ],
    tin: 'Đường về trại giờ sáng, hai bên có rào trắng tới tận cổng.',
  },
  {
    id: 'tiec',
    ten: 'Bữa tiệc cảm ơn',
    who: 'molly',
    need: { banhtao: 6, aolen: 3, sam: 5, dautay: 12 },
    tang: ['xichdu', 1],
    say: 'Cả làng muốn mở tiệc cảm ơn cháu. Bác bảo họ cứ ngồi yên, để nhà mình nấu. Bác không để ai khác vào bếp đâu.',
    o: 'nha',
    canh: [
      ['molly', 'Họ mang tới mười bảy cái bánh. Mười bảy!'],
      ['arthur', 'Anh tưởng em cấm ai nấu.'],
      ['molly', 'Em cấm rồi. Họ học ở cháu đấy, cứ thấy ai cần là làm.'],
    ],
    tin: 'Cả làng đóng tặng cái xích đu giàn hoa, có khắc tên trại.',
  },
];
/** Hàng của khu chưa mở đổi sang món thường: [khu, món thay, mấy phần]. */
const THAY = {
  dautay: ['ao', 'dau', 1],
  len: ['doi', 'sua', 1],
  aolen: ['doi', 'banhbi', 2],
  sam: ['rung', 'bi', 1.5],
};
const langMo = (s) => moRong(s) && s.story >= STORY.length && capMo(s) >= LANG_CAP;
export const soLang = (s) => nguyen(s.lang?.n);
/** Vào đơn mới: nhớ lại đang có những khu nào, để đang góp dở mà mở thêm đất thì số hàng không đổi. */
const vao = (s, n, tuan) => ({ n, tuan, khu: ['ao', 'doi', 'rung'].filter((k) => coKhu(s, k)), gop: {} });
export function moLang(s) {
  if (s.lang || !langMo(s)) return false;
  s.lang = vao(s, 0, null);
  return true;
}
/** Hàng của đơn thứ n khi có các khu này. Hết mười hai đơn thì quay lại từ đầu, mỗi vòng xin nhiều hơn. */
export function hangLang(n, khu) {
  const r = {},
    vong = 1 + 0.25 * Math.min(4, Math.floor(n / LANG.length));
  for (const [g, q] of Object.entries(LANG[n % LANG.length].need)) {
    const t = THAY[g],
      [k, he] = t && !khu.includes(t[0]) ? [t[1], t[2]] : [g, 1];
    r[k] = (r[k] ?? 0) + Math.ceil(q * he * vong);
  }
  return r;
}
/** Đơn đang chờ góp. null: chưa mở, hoặc tuần này làng đã được giúp rồi. */
export const donLang = (s) =>
  s.lang && s.lang.tuan !== tuanTrai(s)
    ? { ...LANG[soLang(s) % LANG.length], need: hangLang(soLang(s), s.lang.khu ?? []) }
    : null;
export const daGopLang = (s, g) => nguyen(s.lang?.gop?.[g]);
export const thieuLang = (s) => {
  const c = donLang(s),
    r = {};
  if (c) for (const [g, n] of Object.entries(c.need)) if (n > daGopLang(s, g)) r[g] = n - daGopLang(s, g);
  return r;
};
export function gopLang(s, g, giu = 0) {
  const n = Math.min(thieuLang(s)[g] ?? 0, Math.max(0, s.bag[g] - giu));
  if (!(n > 0)) return 0;
  s.bag[g] -= n;
  s.lang.gop = { ...s.lang.gop, [g]: daGopLang(s, g) + n };
  return n;
}
export const duLang = (s) => !!donLang(s) && !Object.keys(thieuLang(s)).length;
/** Giao đơn của làng: trả về { don, phan, mau } hay null. mau: vừa đủ mốc để có màu sơn. */
export function giaoLang(s) {
  if (!duLang(s)) return null;
  const don = donLang(s),
    n = soLang(s) + 1;
  s.lang = vao(s, n, tuanTrai(s));
  s.co[don.tang[0]] = stock(s, don.tang[0]) + don.tang[1];
  dem(s, 'lang');
  return { don, phan: tangPhan(s), mau: MOC_LANG.includes(n) ? n : 0 };
}
/** Món k đã được làng tặng mấy cái. */
export function tangLang(s, k) {
  let t = 0;
  for (const [i, c] of LANG.entries())
    if (c.tang[0] === k) t += c.tang[1] * Math.max(0, Math.ceil((Math.min(soLang(s), 9999) - i) / LANG.length));
  return t;
}
/** Hàng đã đổ vào đơn của làng, đếm ít nhất có thể: đơn cũ không biết lúc đó có khu nào. */
export function daDoLang(s, tong) {
  let n = tong(s.lang?.gop ?? {});
  for (let i = 0; i < Math.min(soLang(s), 9999); i++)
    n += Math.min(tong(hangLang(i, [])), tong(hangLang(i, ['ao', 'doi', 'rung'])));
  return n;
}
/** Máy chủ soi: đúng khuôn, không đi lùi, mỗi tuần nhiều nhất một đơn, góp không quá số cần. */
export function kiemLang(cu, s) {
  const loi = [],
    a = soLang(cu),
    b = soLang(s);
  if (cu.lang && !s.lang) return ['di-lui'];
  if (!s.lang) return loi;
  const L = s.lang;
  if (
    !Number.isInteger(L.n) ||
    L.n < 0 ||
    !langMo(s) ||
    !(L.tuan === null || Number.isInteger(L.tuan)) ||
    (L.tuan ?? -1) > tuanTrai(s) ||
    L.n > 0 !== (L.tuan !== null) ||
    !Array.isArray(L.khu) ||
    L.khu.some((k) => !THAY_KHU.has(k) || !coKhu(s, k))
  )
    return ['lang'];
  const need = hangLang(L.n, L.khu);
  if (Object.entries(L.gop ?? {}).some(([g, v]) => !(nguyen(v) <= (need[g] ?? 0)))) loi.push('lang');
  if (b < a) loi.push('di-lui');
  if (
    b - a >
    (cu.lang && cu.lang.tuan !== null
      ? Math.max(0, tuanTrai(s) - cu.lang.tuan)
      : Math.max(0, tuanTrai(s) - tuanTrai(cu)) + 1)
  )
    loi.push('lang');
  if ((s.dem?.lang ?? 0) - (cu.dem?.lang ?? 0) !== b - a) loi.push('lang');
  return loi;
}
const THAY_KHU = new Set(Object.values(THAY).map(([k]) => k));
