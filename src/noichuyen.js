// Chuyện nối của chương bốn: hai mươi tám cảnh ngắn, cứ giao vài đơn thì có một cảnh, để giữa hai chặng đám cưới lúc
// nào cũng có chuyện đang chờ. Không có quà, không có Sickle.
// Hàm thuần để máy chủ tính lại được. s.noi = { n: số cảnh đã qua, don: sổ đếm đơn lúc xem cảnh trước, ngay, so: hôm đó
// đã xem mấy cảnh }.
import { STORY } from './rules.js';
import {
  buocCuoi,
  chang,
  choCap,
  conNgay,
  cuoiDuoc,
  cuoiMo,
  daGopCuoi,
  duCuoi,
  viecCuoi,
  xongDuoc,
  CUOI_CAP,
} from './chuongbon.js';
import { capMo, moRong, ngayTrai } from './cap.js';
import { giuaCho } from './chuyengiua.js';

/** Mấy đơn thì có một cảnh, và mỗi ngày xem được nhiều nhất mấy cảnh. */
export const CACH_DON = 3,
  NOI_NGAY = 3;
/** Câu hỏi của từng quãng, hiện trên thanh đơn. Quãng 0 là trước lá thư, quãng n là sau chặng cưới thứ n. */
const QUANG = [
  'Bill giấu cả nhà chuyện gì?',
  'Fleur làm quen Hang Sóc',
  'Hai đầu bếp, một cái bếp',
  'Dựng lều cưới',
  'Giữ lấy chiếc váy cưới',
  'Điệu nhảy bí mật',
  'Một trăm lẻ bốn khách',
  'Mấy ngày cuối trước lễ',
  'Sáng ngày cưới',
  'Đồng hồ còn chờ ai?',
  'Nhà mười một người',
];
/**
 * q: quãng. o: chỗ đứng (xem goc trong main.js). loi: [người, câu, dáng]. dem: cảnh ban đêm. het: hiệu ứng lúc cuối.
 */
export const NOI = [
  {
    q: 0,
    ten: 'Con cú lúc nửa đêm',
    o: 'nha',
    loi: [
      ['ginny', 'Đêm qua lại có cú gõ cửa sổ phòng anh Bill.'],
      ['ron', 'Chắc là thư đòi nợ.'],
      ['ginny', 'Thư đòi nợ mà anh ấy vừa đọc vừa cười à?'],
      ['ron', 'Ờ. Vậy thì đáng lo thật.'],
    ],
    het: 'cu',
  },
  {
    q: 0,
    ten: 'Mùi lạ trên tay áo',
    o: 'song',
    loi: [
      ['hermione', 'Tay áo anh Bill thơm mùi hoa ly. Tớ ngửi thấy hai hôm nay rồi.'],
      ['harry', 'Vườn nhà mình đâu có hoa ly.'],
      ['hermione', 'Đúng. Nên tớ mới ghi lại.'],
      ['harry', 'Cậu ghi cả mùi của mọi người luôn hả?'],
    ],
  },
  {
    q: 0,
    ten: 'Sổ cá cược',
    o: 'lo',
    loi: [
      ['fred', 'Đặt cược nào! Anh Bill giấu rồng, giấu nợ, hay giấu người yêu?'],
      ['george', 'Anh Charlie đặt cửa rồng rồi.'],
      ['percy', 'Cá cược là phạm nội quy số bốn. Tôi đặt một Sickle, cửa thứ ba.'],
    ],
    het: 'no',
  },
  {
    q: 0,
    ten: 'Cái bánh đen thui',
    o: 'lo',
    loi: [
      ['harry', 'Anh Bill ơi, cái gì đen thui trong lò vậy?'],
      ['bill', 'Bánh táo. Anh đang tập nướng.'],
      ['harry', 'Sao tự nhiên anh lại tập?'],
      ['bill', 'Có người bảo đàn ông nhà này chỉ biết ăn. Ờ... trong một cuốn sách.'],
    ],
  },
  {
    q: 0,
    ten: 'Con dấu trên phong bì',
    o: 'nha',
    loi: [
      ['hermione', 'Con dấu trên phong bì là của một ngôi trường bên Pháp. Tớ tra ba cuốn rồi.'],
      ['ginny', 'Bên Pháp thì anh Bill quen ai được nhỉ?'],
      ['luna', 'Quen một người đang nhớ anh ấy. Chữ viết nghiêng hết về phía này.'],
    ],
  },
  {
    q: 0,
    ten: 'Căn phòng trống',
    o: 'nha',
    loi: [
      ['arthur', 'Bill, con đo căn phòng cuối hành lang làm gì thế?'],
      ['bill', 'Dạ, con xem có kê vừa hai cái ghế không.'],
      ['arthur', 'Hai cái? Con có một cái lưng thôi mà.'],
      ['bill', 'Thì... phòng khi con mỏi cả hai bên, bố ạ.'],
    ],
  },
  {
    q: 0,
    ten: 'Bố kể chuyện cái tủ',
    o: 'song',
    dem: 1,
    loi: [
      ['arthur', 'Hồi hỏi cưới mẹ con, bố run tới mức nói nhầm với cái tủ.'],
      ['bill', 'Rồi mẹ trả lời sao ạ?'],
      ['arthur', 'Mẹ con bảo: "Cái tủ đồng ý rồi đấy. Còn em thì để em nghĩ."'],
      ['bill', 'Sao tự nhiên bố kể con nghe chuyện đó?'],
      ['arthur', 'Có gì đâu. Bố đang nói với con vịt cao su mà.'],
    ],
    het: 'tim',
  },
  {
    q: 0,
    ten: 'Lá thư quan trọng nhất',
    o: 'nha',
    loi: [
      ['bill', 'Anh gửi rồi. Câu hỏi quan trọng nhất đời anh, buộc ở chân một con cú già.'],
      ['charlie', 'Sao anh lại chọn con già nhất?'],
      ['bill', 'Nó chưa đưa nhầm lá thư nào bao giờ. Nó chỉ bay chậm thôi.'],
      ['charlie', 'Vậy cứ làm việc đi anh. Cả nhà chờ cùng anh.'],
    ],
    het: 'cu',
  },
  {
    q: 1,
    ten: 'Ba bông hoa khoai',
    o: 'lo',
    loi: [
      ['ginny', 'Chị Fleur gọt củ nào cũng thành một bông hoa.'],
      ['hermione', 'Thì đẹp mà.'],
      ['ginny', 'Đẹp thật. Mà mẹ cần sáu chục củ, chị ấy mới gọt được ba bông.'],
    ],
  },
  {
    q: 1,
    ten: 'Tiếng sóng',
    o: 'song',
    dem: 1,
    loi: [
      ['fleur', 'Đêm ở đây lặng quá. Chị nghe được cả tiếng mình nghĩ.'],
      ['ginny', 'Ở nhà chị thì sao ạ?'],
      ['fleur', 'Sóng vỗ suốt đêm. Từ bé chị đã ngủ với tiếng đó rồi.'],
      ['ginny', 'Ra vậy. Em cứ tưởng chị chê cái giường.'],
    ],
  },
  {
    q: 2,
    ten: 'Nồi súp không biết mình là ai',
    o: 'nha',
    loi: [
      ['ron', 'Mẹ với chị Fleur đang cùng nấu. Chung một cái nồi, Harry ạ.'],
      ['harry', 'Thì sao?'],
      ['ron', 'Mẹ thêm muối, chị ấy bớt muối. Nồi súp giờ không biết mình là ai nữa.'],
    ],
  },
  {
    q: 2,
    ten: 'Lớp học làm giám khảo',
    o: 'bo',
    loi: [
      ['fred', 'Bọn cháu mở lớp cho giám khảo đây. Bài một: nhai.'],
      ['hagrid', 'Bài đó bác thuộc từ nhỏ rồi.'],
      ['luna', 'Bài khó nhất là nói thật mà không ai buồn.'],
      ['hagrid', 'À. Bài đó thì... cho bác học lại từ đầu.'],
    ],
  },
  {
    q: 3,
    ten: 'Một nhúm là bao nhiêu',
    o: 'nha',
    loi: [
      ['molly', 'Bác chép cho cháu công thức súp củ nhảy đây.', 'molly-dua'],
      ['fleur', 'Chỗ này ghi "một nhúm". Một nhúm là bao nhiêu ạ?'],
      ['molly', 'Là vừa tay bác. Đưa tay cháu đây, mình đo lại bằng tay cháu.', 'molly-chao'],
    ],
    het: 'tim',
  },
  {
    q: 3,
    ten: 'Lỗi tại lọ tiêu',
    o: 'bo',
    loi: [
      ['charlie', 'Anh dặn bé rồng rồi, chỉ được thổi ấm mấy cái cọc lều thôi.'],
      ['george', 'Rồi sao nó lại hắt hơi?'],
      ['charlie', 'Có ai để quên lọ tiêu cạnh cọc.'],
      ['george', 'Lạ thật. Để em đi hỏi Fred xem ai.'],
    ],
    het: 'rung',
  },
  {
    q: 4,
    ten: 'Bàn số chín',
    o: 'bo',
    loi: [
      ['ginny', 'Chị mặc váy trắng mà đi qua chuồng bò thật ạ?'],
      ['fleur', 'Cúc cũng là khách mời mà em.'],
      ['hermione', 'Em xếp chỗ rồi. Bàn số chín, cạnh thùng cỏ.'],
    ],
  },
  {
    q: 4,
    ten: 'Dấu chân quanh dây phơi',
    o: 'ruong',
    loi: [
      ['luna', 'Quanh dây phơi váy có dấu chân nhỏ xíu.'],
      ['ron', 'Thần lùn á? Nó mặc sao vừa.'],
      ['luna', 'Nó không mặc đâu. Mùa này chúng nó đang lót tổ.'],
    ],
  },
  {
    q: 5,
    ten: 'Ba người một bí mật',
    o: 'song',
    loi: [
      ['fleur', 'Không ai được kể với mẹ. Nhất là Ron.'],
      ['ron', 'Sao lại nhất là em?'],
      ['harry', 'Vì hôm qua cậu kể quà sinh nhật của tớ cho chính tớ nghe.'],
    ],
  },
  {
    q: 5,
    ten: 'Bạn nhảy của bố',
    o: 'lo',
    loi: [
      ['george', 'Bố ơi, bố đang nhảy với cây chổi ạ?'],
      ['arthur', 'Suỵt! Bố tập. Cây chổi này dẫn khéo lắm.'],
      ['george', 'Nó vừa giẫm lên chân bố kìa.'],
      ['arthur', 'Không. Đó là bố giẫm lên chân bố.'],
    ],
    het: 'not',
  },
  {
    q: 6,
    ten: 'Chỗ ngồi của dì Muriel',
    o: 'nha',
    loi: [
      ['percy', 'Mẹ, dì Muriel đòi ngồi xa trẻ con, xa nhạc và xa người hay cười.'],
      ['molly', 'Vậy còn chỗ nào nữa con?', 'molly-lo'],
      ['percy', 'Con đo rồi. Ngoài đường ạ.'],
    ],
  },
  {
    q: 6,
    ten: 'Tấm thiệp thừa',
    o: 'ruong',
    loi: [
      ['percy', 'Ai gửi thiệp cho "Quý ngài thần lùn, dưới luống đậu"?'],
      ['fred', 'Khách quen mà anh.'],
      ['percy', 'Thiệp ghi rõ là mặc đồ lịch sự.'],
      ['george', 'Nó có một chiếc ủng. Vậy là lịch sự một nửa.'],
    ],
  },
  {
    q: 7,
    ten: 'Đội thử một lần',
    o: 'nha',
    loi: [
      ['ginny', 'Mẹ đưa vương miện cho chị ấy thật ạ?'],
      ['molly', 'Ừ. Con có buồn không?'],
      ['ginny', 'Không ạ. Con chỉ muốn đội thử trước một lần.'],
      ['molly', 'Lại đây. Con đội đi, mẹ giữ gương cho.', 'molly-om'],
    ],
    het: 'tim',
  },
  {
    q: 7,
    ten: 'Mười hai cái rương',
    o: 'song',
    loi: [
      ['fleur', 'Bố mẹ em lên đường rồi. Mang theo mười hai cái rương.'],
      ['bill', 'Mười hai? Nhà mình để vào đâu được?'],
      ['fleur', 'Em viết lại rồi. Mang ít thôi, ở đây ngồi sát nhau mới vui.'],
    ],
    het: 'cu',
  },
  {
    q: 8,
    ten: 'Cà vạt của Ron',
    o: 'nha',
    loi: [
      ['hermione', 'Ron, cậu thắt cà vạt kiểu gì đấy?'],
      ['ron', 'Kiểu tự do.'],
      ['hermione', 'Đứng yên nào. Ngẩng lên. Xong rồi.'],
      ['ron', 'Cậu thắt lại lần nữa được không? Lỡ nó lệch.'],
    ],
  },
  {
    q: 8,
    ten: 'Bài phát biểu một câu',
    o: 'song',
    loi: [
      ['charlie', 'Anh viết lời chúc từ đêm qua, được đúng một câu.'],
      ['fred', 'Câu gì?'],
      ['charlie', '"Hồi nhỏ, anh Bill từng cõng tôi xuống ba tầng lầu." Rồi anh không viết nổi nữa.'],
      ['fred', 'Đọc câu đó thôi. Đủ rồi mà.'],
    ],
    het: 'tim',
  },
  {
    q: 9,
    ten: 'Sáng hôm sau',
    o: 'nha',
    loi: [
      ['ron', 'Bác Hagrid, bác ngủ trong lều cưới ạ?'],
      ['hagrid', 'Đâu có. Bác ngồi nghỉ một chút thôi.'],
      ['ron', 'Bác ơi, cái lều đang nằm trên đầu bác.'],
    ],
    het: 'rung',
  },
  {
    q: 9,
    ten: 'Lúc nào nó cũng rung',
    o: 'nha',
    dem: 1,
    loi: [
      ['ginny', 'Bố, đồng hồ cứ rung đúng lúc có người đi ruộng về.'],
      ['arthur', 'Đi ruộng về? Cả nhà ngồi đây đủ rồi mà.'],
      ['ginny', 'Thì con đang nói tới người chưa ngồi đây đấy.'],
      ['arthur', 'À... Bố hiểu rồi. Để bố đi tìm cái tuốc nơ vít.'],
    ],
  },
  {
    q: 10,
    ten: 'Mười một cái đĩa',
    o: 'nha',
    loi: [
      ['molly', 'Tối nay bày mười một cái đĩa nhé anh.', 'molly-mung'],
      ['arthur', 'Mười một? Ừ nhỉ. Nhà mình đông thật.'],
      ['molly', 'Đông thì mới ấm. Anh gọi cháu nó vào rửa tay đi.', 'molly-chao'],
    ],
    het: 'tim',
  },
  {
    q: 10,
    ten: 'Căn nhà cao thêm',
    o: 'song',
    dem: 1,
    loi: [
      ['luna', 'Hang Sóc cao thêm một chút rồi. Cậu thấy không?'],
      ['harry', 'Nhà thì cao lên sao được?'],
      ['luna', 'Được chứ. Nhà lớn theo số người chờ nhau về ăn tối.'],
    ],
    het: 'sao',
  },
];
const nguyen = (v) => Math.max(0, Math.floor(Number(v) || 0)),
  soDon = (s) => nguyen(s.dem?.don);
const noiMo = (s) => moRong(s) && s.story >= STORY.length;
/** Bắt đầu đếm từ lúc xong chương ba; cảnh đầu chỉ cần hai đơn. */
export function moNoi(s) {
  if (s.noi || !noiMo(s)) return false;
  s.noi = { n: 0, don: soDon(s) - (CACH_DON - 2), ngay: 0, so: 0 };
  return true;
}
const quang = (s) => (cuoiMo(s) ? Math.max(1, buocCuoi(s)) : 0);
/**
 * Cảnh kế tiếp của quãng đang ở. Cảnh của quãng đã qua thì bỏ, vì chuyện đã đi tiếp. Mới nhận thư mà chưa xong chặng
 * đầu thì chưa có cảnh mới.
 */
export function canhNoi(s) {
  if (!s.noi || (cuoiMo(s) && !buocCuoi(s))) return null;
  const q = quang(s),
    i = NOI.findIndex((c, k) => k >= nguyen(s.noi.n) && c.q >= q);
  return i >= 0 && NOI[i].q === q ? { ...NOI[i], i } : null;
}
const homNayNoi = (s) => (s.noi?.ngay === ngayTrai(s) ? nguyen(s.noi.so) : 0);
/** Còn mấy đơn nữa thì có cảnh. */
export const conDon = (s) => Math.max(0, CACH_DON - (soDon(s) - (Number(s.noi?.don) || 0)));
export const noiCho = (s) => {
  const c = canhNoi(s);
  return c && homNayNoi(s) < NOI_NGAY && !conDon(s) ? c : null;
};
export function xemNoi(s) {
  const c = noiCho(s);
  if (!c) return null;
  s.noi = { n: c.i + 1, don: soDon(s), ngay: ngayTrai(s), so: homNayNoi(s) + 1 };
  return c;
}
/**
 * Mục tiêu truyện đang theo, cho thanh đơn trên cùng: { chu, phu, goi, di }. goi: có thứ để xem ngay. di: chạm vào thì
 * làm gì (noi, thu, cuoi, giua, so). null là hết chuyện.
 */
export function mucTieu(s) {
  if (!noiMo(s)) return null;
  const san = noiCho(s),
    c = chang(s),
    ke = canhNoi(s);
  if (cuoiDuoc(s) && !cuoiMo(s)) return { chu: 'Cú già mang thư tới rồi', phu: 'Mở thư', goi: 1, di: 'thu' };
  if (xongDuoc(s)) return { chu: c.ten, phu: 'Xem', goi: 1, di: 'cuoi' };
  const g = giuaCho(s);
  if (g) return { chu: g.ten, phu: 'Xem', goi: 1, di: 'giua' };
  if (san) return { chu: san.ten, phu: 'Xem', goi: 1, di: 'noi' };
  if (ke && homNayNoi(s) < NOI_NGAY) return { chu: QUANG[ke.q], phu: `còn ${conDon(s)} đơn`, di: 'so' };
  if (c) {
    const cap = choCap(s),
      ngay = conNgay(s),
      v = viecCuoi(s),
      tong = Object.values(c.need).reduce((a, b) => a + b, 0) + (v?.n ?? 0),
      co = Object.keys(c.need).reduce((n, k) => n + daGopCuoi(s, k), 0) + (v?.co ?? 0);
    return { chu: c.ten, phu: !duCuoi(s) ? `${co}/${tong}` : cap ? `chờ cấp ${cap}` : `còn ${ngay} ngày`, di: 'so' };
  }
  if (!cuoiMo(s) && capMo(s) < CUOI_CAP) return { chu: 'Thư của Bill đang bay tới', phu: `cấp ${CUOI_CAP}`, di: 'so' };
  return ke ? { chu: QUANG[ke.q], phu: 'mai có tiếp', di: 'so' } : null;
}
export const kiemNoi = (cu, s) => {
  const a = cu.noi,
    b = s.noi;
  if (b === undefined) return a ? ['di-lui'] : [];
  return !b ||
    !Number.isInteger(b.n) ||
    b.n < 0 ||
    b.n > NOI.length ||
    !Number.isFinite(b.don) ||
    b.don > soDon(s) ||
    s.story < STORY.length
    ? ['noi']
    : a && b.n < nguyen(a.n)
      ? ['di-lui']
      : [];
};
