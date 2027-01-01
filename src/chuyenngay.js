// Chuyện nhà mỗi ngày: 87 mẩu đối thoại ngắn, mỗi ngày nghe được một mẩu. Vài mẩu nối nhau thành chuyện dài kỳ.
// o: chỗ hai người đứng (ruong, bo, song, nha, lo). qua: món nhỏ được cho. sau: phải nghe mẩu kia trước. khi: chỉ kể
// khi trại đã có thứ đó, và được kể trước các mẩu khác.
import { GOODS, O_NHA, CHUONG1, CHUONG2, DU_PHAN, STORY, bacLon, coKhu, stock } from './rules.js';
import { coThu } from './thula.js';
import { CAP_XE, capMo } from './cap.js';
import { soAnh } from './albumanh.js';
import { moDuoc } from './luattro.js';
import { quaBa } from './quaba.js';
const khu = (k) => (s) => coKhu(s, k),
  lon =
    (k, b = 1) =>
    (s) =>
      bacLon(s, k) >= b;
/* tro(id): trò đó đã mở. them: đã nghe hết 24 mẩu nền. trai(n): xong truyện chính và trại từ cấp n. thu(id): con đó
   đã về trại. cuoi(n): đã xong n chặng đám cưới. lai(n): có n giống lạ. bay(k): đang bày món k. */
const trai = (n) => (s) => s.story >= STORY.length && capMo(s) >= n,
  thu = (id) => (s) => coThu(s, id);
const them = (s) => CHUYEN.every((c) => c.khi || s.vat?.nghe.includes(c.id)),
  cuoi = (n) => (s) => (s.cuoi?.b ?? 0) >= n,
  lai = (n) => (s) => (s.lai?.co?.length ?? 0) >= n,
  bay = (k) => (s) => s.do.some((o) => o.k === k),
  tro = (id) => (s) => moDuoc(s, id);
export const CHUYEN = [
  {
    id: 'vit1',
    ten: 'Con vịt cao su',
    o: 'nha',
    qua: { dagach: 2 },
    loi: [
      ['arthur', 'Molly này, con vịt cao su không kêu "cạp". Nó kêu "chít".'],
      ['molly', 'Anh bóp nó từ sáng tới giờ rồi đấy, Arthur.'],
      ['arthur', 'Anh đang ghi chép! Tới trang bốn rồi.'],
    ],
  },
  {
    id: 'gat',
    ten: 'Bài học đầu tiên',
    o: 'ruong',
    qua: { lua: 3 },
    loi: [
      ['ginny', 'Harry, cậu gặt lúa hay chải tóc cho lúa vậy?'],
      ['harry', 'Dì Petunia chỉ bắt tớ nhổ cỏ thôi. Tớ đang học.'],
      ['ginny', 'Đưa tay đây. Nắm chặt vào, nó không cắn.'],
    ],
  },
  {
    id: 'kep',
    ten: 'Bánh mì kẹp',
    o: 'lo',
    qua: { banh: 1 },
    loi: [
      ['ron', 'Tớ nghĩ ra rồi. Bánh mì kẹp bánh mì.'],
      ['hermione', 'Đó là ba lát bánh mì, Ron.'],
      ['ron', 'Đúng! Thiên tài hay bị hiểu lầm lắm.'],
    ],
  },
  {
    id: 'ung1',
    ten: 'Thần lùn một chiếc ủng',
    o: 'ruong',
    qua: { dau: 2 },
    loi: [
      ['fred', 'Có con thần lùn tớ ném ba lần, ba lần nó quay lại.'],
      ['george', 'Con đi một chiếc ủng hả? Nó còn vẫy tay chào tớ.'],
      ['fred', 'Vậy đặt tên đi. Ủng.'],
      ['george', 'Đặt tên rồi thì còn ném sao được nữa?'],
    ],
  },
  {
    id: 'dau',
    ten: 'Con vật trên đầu',
    o: 'song',
    qua: { hoa: 1 },
    loi: [
      ['luna', 'Có một con đang ngủ trên đầu cậu đấy, Hermione.'],
      ['hermione', 'Con gì cơ? Tớ có thấy gì đâu.'],
      ['luna', 'Ừ. Nó thích cậu vì cậu hay nghĩ. Trên đó ấm.'],
    ],
  },
  {
    id: 'trung1',
    khi: trai(7),
    ten: 'Quả trứng của Hagrid',
    o: 'bo',
    qua: { phan: 2 },
    loi: [
      ['hagrid', 'Charlie, bác có quả trứng nhặt ở... à, nhặt được. Nó ấm lắm.'],
      ['charlie', 'Bác Hagrid. Trứng gì mà vỏ có vảy?'],
      ['hagrid', 'Trứng gà! Gà... to.'],
    ],
  },
  {
    id: 'trua',
    ten: 'Mười hai giờ đúng',
    o: 'nha',
    qua: { sua: 1 },
    loi: [
      ['percy', 'Theo lịch, hôm nay ăn trưa lúc mười hai giờ đúng.'],
      ['charlie', 'Percy, mẹ nấu xong lúc nào thì trưa lúc đó.'],
      ['percy', 'Vậy tôi ghi mười hai giờ, sai số một nồi súp.'],
    ],
  },
  {
    id: 'vit2',
    sau: 'vit1',
    ten: 'Con vịt cao su, phần hai',
    o: 'song',
    qua: { dagach: 2 },
    loi: [
      ['arthur', 'Harry, nói thật cho bác nghe. Con vịt dùng để làm gì?'],
      ['harry', 'Dạ, để nổi trong bồn tắm ạ.'],
      ['arthur', 'Chỉ để nổi thôi à. Harry, người Muggle thật sâu sắc.'],
    ],
  },
  {
    id: 'toc',
    ten: 'Cây kéo của mẹ',
    o: 'nha',
    qua: { banh: 1 },
    loi: [
      ['molly', 'Bill, tóc con dài quá rồi. Mẹ lấy kéo nhé?'],
      ['bill', 'Mẹ hỏi câu này từ năm con mười bảy tuổi.'],
      ['molly', 'Và mẹ sẽ hỏi tới năm con bảy mươi.'],
    ],
  },
  {
    id: 'coc',
    ten: 'Bốn mươi con cóc',
    o: 'nha',
    qua: { bon: 1 },
    loi: [
      ['george', 'Percy, con dấu của anh tự nhiên đóng ra hình con cóc.'],
      ['percy', 'Tôi đóng tới tờ đơn thứ bốn mươi mới để ý.'],
      ['george', 'Bốn mươi con cóc có chữ ký. Bán được đấy.'],
    ],
  },
  {
    id: 'hat',
    ten: 'Cái cây biết hát',
    o: 'ruong',
    qua: { dau: 2 },
    loi: [
      ['luna', 'Cây của cậu đang hát. Nốt hơi thấp.'],
      ['ginny', 'Chắc nó khát. Để tớ tưới.'],
      ['luna', 'Đó, nó đổi sang bài vui rồi.'],
    ],
  },
  {
    id: 'ung2',
    sau: 'ung1',
    ten: 'Bát cháo ngoài hàng rào',
    o: 'bo',
    qua: { sua: 1 },
    loi: [
      ['molly', 'Ai để bát cháo nhỏ xíu ngoài hàng rào thế này?'],
      ['fred', 'Cho mèo ạ!'],
      ['molly', 'Nhà mình làm gì có mèo.'],
      ['fred', 'Dạ, con mèo đi một chiếc ủng.'],
    ],
  },
  {
    id: 'trung2',
    khi: trai(7),
    sau: 'trung1',
    ten: 'Quả trứng trong lò',
    o: 'lo',
    qua: { banh: 1 },
    loi: [
      ['hagrid', 'Ron, cháu đứng xa lò một chút. Trứng đang... phơi nắng.'],
      ['ron', 'Bác để trứng trong lò bánh của mẹ cháu á?'],
      ['hagrid', 'Suỵt! Nó vừa đạp bác một cái.'],
    ],
  },
  {
    id: 'bat',
    ten: 'Bảng phân công',
    o: 'nha',
    qua: { lua: 3 },
    loi: [
      ['percy', 'Thưa bố, con đã lập bảng phân công rửa bát.'],
      ['arthur', 'Hay quá! Hôm nay ai rửa?'],
      ['percy', 'Con ạ. Cả tuần. Không ai khác chịu ký.'],
    ],
  },
  {
    id: 'co',
    ten: 'Ván cờ bên suối',
    o: 'song',
    qua: { dau: 2 },
    loi: [
      ['ron', 'Đi quân đó là mất hậu đấy.'],
      ['harry', 'Tớ biết. Tớ muốn xem mặt cậu lúc vui.'],
      ['ron', 'Ờ... cảm ơn. Chiếu hết.'],
    ],
  },
  {
    id: 'gac',
    ten: 'Đêm trên gác mái',
    o: 'song',
    qua: { sua: 1 },
    loi: [
      ['charlie', 'Nhớ hồi mình trốn lên gác mái ngắm sao không?'],
      ['bill', 'Nhớ. Em ngủ quên, anh cõng xuống ba tầng.'],
      ['charlie', 'Em có ngủ đâu. Em muốn được cõng đấy.'],
    ],
  },
  {
    id: 'vac',
    ten: 'Cuốn sách về đáy vạc',
    o: 'nha',
    qua: { den: 1 },
    loi: [
      ['hermione', 'Em đọc xong cuốn về đáy vạc của anh rồi.'],
      ['percy', 'Thật sao? Em là người đầu tiên.'],
      ['hermione', 'Chương bảy có một lỗi chính tả.'],
      ['percy', 'Cũng chưa ai đọc tới chương bảy bao giờ.'],
    ],
  },
  {
    id: 'vit3',
    sau: 'vit2',
    ten: 'Vịt đời mới',
    o: 'lo',
    qua: { banh: 1 },
    loi: [
      ['arthur', 'Fred, ai làm con vịt của bố phun lửa?'],
      ['fred', 'Cải tiến đấy bố. Vịt Muggle đời mới.'],
      ['arthur', 'Đừng cho mẹ biết. Mà... làm thêm một con nữa được không?'],
    ],
  },
  {
    id: 'trung3',
    khi: trai(7),
    sau: 'trung2',
    ten: 'Kể chuyện cho trứng',
    o: 'bo',
    qua: { hoa: 2 },
    loi: [
      ['luna', 'Bác Hagrid, quả trứng của bác đang buồn.'],
      ['hagrid', 'Sao cháu biết?'],
      ['luna', 'Nó im. Để cháu kể chuyện cho nó nghe nhé?'],
      ['hagrid', 'Chuyện nào kết thúc vui thôi nhé.'],
    ],
  },
  {
    id: 'len',
    ten: 'Chiếc áo len xanh',
    o: 'nha',
    qua: { sua: 1 },
    loi: [
      ['molly', 'Harry, áo len năm nay màu xanh. Đừng từ chối nhé.'],
      ['harry', 'Cháu đã từ chối cái nào đâu, bác Molly.'],
      ['molly', 'Ừ. Nên năm nào bác cũng đan cho cháu trước tiên.'],
    ],
  },
  {
    id: 'ung3',
    sau: 'ung2',
    ten: 'Trả tiền cháo',
    o: 'ruong',
    qua: { dau: 3 },
    loi: [
      ['ginny', 'Con thần lùn một ủng vừa nhổ cỏ giúp em kìa!'],
      ['george', 'Suỵt. Nó đang làm việc trả tiền cháo.'],
      ['ginny', 'Vậy trả công nó đi. Nó cần chiếc ủng thứ hai.'],
    ],
  },
  {
    id: 'khoa',
    ten: 'Cái khóa khó nhất',
    o: 'song',
    qua: { ghe: 1 },
    loi: [
      ['hermione', 'Anh Bill, lời nguyền khó nhất anh từng phá là gì?'],
      ['bill', 'Cái khóa ngăn kéo của Percy.'],
      ['hermione', 'Trong đó có gì ạ?'],
      ['bill', 'Thư của mẹ. Nó giữ hết, xếp theo ngày.'],
    ],
  },
  {
    id: 'trung4',
    khi: trai(7),
    sau: 'trung3',
    ten: 'Trứng nở',
    o: 'bo',
    qua: { hoa: 2 },
    loi: [
      ['charlie', 'Nứt rồi! Bác Hagrid, nứt rồi!'],
      ['hagrid', 'Nó ra kìa! Đẹp quá... Ơ.'],
      ['charlie', 'Bác ơi. Đúng là gà thật.'],
      ['hagrid', 'Gà có vảy! Bác đặt tên nó là Na Uy.'],
    ],
  },
  {
    id: 'nua',
    ten: 'Nửa to hơn',
    o: 'lo',
    qua: { banhbi: 1 },
    loi: [
      ['ginny', 'Anh Ron giấu gì sau lưng đấy?'],
      ['ron', 'Bánh bí. Anh để phần em nửa to.'],
      ['ginny', 'Nửa to đâu?'],
      ['ron', 'Anh phải ăn thử mới biết nửa nào to chứ.'],
    ],
  },
  {
    id: 've',
    sau: 'coc',
    ten: 'Điều Percy muốn nói',
    o: 'song',
    qua: { sua: 1 },
    loi: [
      ['percy', 'Fred, tôi... hồi đó tôi nên về sớm hơn.'],
      ['fred', 'Anh về là được. Với lại anh còn nợ em bốn mươi con cóc.'],
      ['percy', 'Tôi đóng khung rồi. Treo ở văn phòng.'],
    ],
  },
  {
    id: 'on',
    ten: 'Tiếng ồn',
    o: 'nha',
    qua: { banh: 1 },
    loi: [
      ['harry', 'Ở đây tối nào cũng ồn vậy hả?'],
      ['ginny', 'Tối nào cũng vậy. Cậu chán à?'],
      ['harry', 'Không. Tớ đang cố nhớ thật kỹ.'],
    ],
  },
  {
    id: 'ung4',
    sau: 'ung3',
    ten: 'Năm bó lúa trước cửa',
    o: 'nha',
    qua: { lua: 5 },
    loi: [
      ['george', 'Sáng nay trước cửa có năm bó lúa, buộc bằng dây giày.'],
      ['fred', 'Dây giày của Ủng?'],
      ['george', 'Kèm mẩu giấy vẽ hai đứa mình. Xấu kinh khủng.'],
      ['fred', 'Treo lên. Ngay cạnh đồng hồ chín kim.'],
    ],
  },
  {
    id: 'nha',
    sau: 'on',
    ten: 'Nhà mình đấy',
    o: 'nha',
    qua: { banhbi: 1 },
    loi: [
      ['molly', 'Arthur, anh có nghe thấy không?'],
      ['arthur', 'Nghe gì em?'],
      ['molly', 'Ồn. Cả chín đứa cùng ồn một lúc.'],
      ['arthur', 'Ừ. Nhà mình đấy.'],
    ],
  },
  /* mười bốn mẩu gắn với phần trại mở thêm */
  {
    id: 'xeo',
    khi: (s) => capMo(s) >= CAP_XE,
    ten: 'Người bán hàng Hẻm Xéo',
    o: 'nha',
    qua: { den: 1 },
    loi: [
      ['arthur', 'Molly, cái xe hàng ấy bán cả ổ cắm điện Muggle!'],
      ['molly', 'Nhà mình đâu có điện, Arthur.'],
      ['arthur', 'Thì anh mua cái ổ cắm trước. Từ từ rồi có điện.'],
    ],
  },
  {
    id: 'dau1',
    khi: khu('ao'),
    ten: 'Rổ dâu bị nhẹ',
    o: 'song',
    qua: { dautay: 1 },
    loi: [
      ['ginny', 'Ron, rổ dâu này sáng nay đầy cơ mà.'],
      ['ron', 'Chắc nó co lại. Trời nóng.'],
      ['ginny', 'Co lại rồi dính lên mép anh à?'],
    ],
  },
  {
    id: 'cuu1',
    khi: khu('doi'),
    ten: 'Con cừu thứ năm',
    o: 'bo',
    qua: { len: 1 },
    loi: [
      ['charlie', 'Bác Hagrid, em đếm được năm con cừu. Nhà có bốn thôi.'],
      ['hagrid', 'À. Con thứ năm là Fang. Nó mặc áo len cho vui.'],
      ['charlie', 'Thảo nào nó cứ sủa.'],
    ],
  },
  {
    id: 'chucai',
    khi: khu('doi'),
    ten: 'Chữ cái trên áo',
    o: 'nha',
    qua: { len: 1 },
    loi: [
      ['fred', 'Mẹ thêu chữ F cho con để khỏi quên tên con à?'],
      ['molly', 'Mẹ thêu để nhớ hôm nay ai đang giả làm ai.'],
      ['fred', 'Con là George mà mẹ.'],
    ],
  },
  {
    id: 'quedan',
    khi: khu('doi'),
    ten: 'Que đan không chịu nghỉ',
    o: 'nha',
    qua: { aolen: 1 },
    loi: [
      ['hermione', 'Bác Molly, hai que đan vẫn chạy từ tối qua ạ.'],
      ['molly', 'Chết, bác quên bảo nó dừng. Áo dài tới đâu rồi?'],
      ['hermione', 'Dạ, tới cổng rồi ạ.'],
    ],
  },
  {
    id: 'cuu2',
    sau: 'cuu1',
    khi: khu('doi'),
    ten: 'Fang đi chăn cừu',
    o: 'bo',
    qua: { sua: 1 },
    loi: [
      ['hagrid', 'Fang ngoan lắm. Nó ngủ ngoài chuồng canh cừu cả đêm.'],
      ['luna', 'Cháu thấy cừu canh nó thì đúng hơn. Nó nằm giữa.'],
      ['hagrid', 'Thì... nó canh từ bên trong.'],
    ],
  },
  {
    id: 'hop1',
    khi: khu('sau'),
    ten: 'Cái hộp dưới đất đen',
    o: 'song',
    qua: { dagach: 3 },
    loi: [
      ['bill', 'Bố, con đào trúng một cái hộp sắt bên kia suối.'],
      ['arthur', 'Bill, đừng mở vội. Con thử hết bùa chưa?'],
      ['bill', 'Rồi ạ. Nó không bị ếm. Nó chỉ bị kẹt thôi.'],
    ],
  },
  {
    id: 'hop2',
    sau: 'hop1',
    khi: khu('sau'),
    ten: 'Bức thư trong hộp',
    o: 'nha',
    qua: { dau: 3 },
    loi: [
      ['arthur', 'Molly, trong hộp là chữ của ông nội. Ông ghi mùa vụ.'],
      ['molly', 'Trang cuối ông viết gì thế?'],
      ['arthur', '"Ai đào được cái này thì nhớ tưới dâu giùm ông."'],
    ],
  },
  {
    id: 'sam1',
    khi: khu('rung'),
    ten: 'Giờ ngủ của nhân sâm',
    o: 'ruong',
    qua: { sam: 1 },
    loi: [
      ['luna', 'Suỵt. Tụi nó vừa ngủ xong.'],
      ['ron', 'Luna, đó là củ. Củ thì ngủ kiểu gì?'],
      ['luna', 'Giống cậu. Há miệng và ngáy.'],
    ],
  },
  {
    id: 'sam2',
    khi: khu('rung'),
    ten: 'Quy định bịt tai',
    o: 'ruong',
    qua: { raotrang: 2 },
    loi: [
      ['percy', 'Nội quy số chín: nhổ nhân sâm phải bịt tai hai lớp.'],
      ['george', 'Anh nói gì cơ? Em đang bịt tai hai lớp.'],
      ['percy', 'Tôi nói là... thôi, đúng rồi đấy.'],
    ],
  },
  {
    id: 'guong1',
    khi: lon('guong'),
    ten: 'Máy biết quay',
    o: 'song',
    qua: { hoa: 2 },
    loi: [
      ['arthur', 'Harry, nước đẩy bánh, bánh múc nước. Không phép gì hết!'],
      ['harry', 'Dạ, cháu thấy ở nhà Muggle người ta mở vòi thôi ạ.'],
      ['arthur', 'Mở vòi? Rồi nước tự ra? Kể bác nghe từ đầu!'],
    ],
  },
  {
    id: 'coi1',
    khi: lon('coixay', 2),
    ten: 'Người đứng gió',
    o: 'lo',
    qua: { banh: 2 },
    loi: [
      ['ginny', 'Sao hôm nay cối xay quay nhanh thế?'],
      ['fred', 'Percy đang đọc diễn văn ở phía đầu gió.'],
      ['ginny', 'Vậy bảo anh ấy đọc thêm chương nữa đi.'],
    ],
  },
  {
    id: 'kinh1',
    khi: lon('nhakinh'),
    ten: 'Nhà của mùa hè',
    o: 'ruong',
    qua: { ken: 2 },
    loi: [
      ['hermione', 'Trong nhà kính ấm quanh năm nhờ kính giữ nhiệt.'],
      ['luna', 'Tớ tưởng mùa hè vào đó trốn, rồi không ai mở cửa.'],
      ['hermione', 'Ừ, nói vậy... cũng không sai lắm.'],
    ],
  },
  {
    id: 'san1',
    khi: lon('sanbong'),
    ten: 'Bảy trăm cách phạm luật',
    o: 'nha',
    qua: { banhbi: 1 },
    loi: [
      ['percy', 'Quidditch có bảy trăm cách phạm luật. Tôi thuộc cả.'],
      ['ron', 'Tuần trước nhà mình phạm mấy cách rồi?'],
      ['percy', 'Hai trăm mười hai. Fred tự nghĩ ra thêm ba cái.'],
    ],
  },
  /* hai mươi bảy mẩu sau tháng đầu: chuyện thường ngày, đám cưới, giống lạ, ảnh, món mốc cấp */
  {
    id: 'ghe',
    khi: them,
    ten: 'Chiếc ghế ở góc bàn',
    o: 'nha',
    qua: { sua: 1 },
    loi: [
      ['molly', 'Ai hay ngồi cái ghế ở góc bàn thế nhỉ?'],
      ['harry', 'Dạ, cháu. Nó kêu cót két mỗi lần cháu cười.'],
      ['molly', 'Vậy bác không cho Arthur sửa đâu.'],
    ],
  },
  {
    id: 'kinh',
    khi: them,
    ten: 'Cặp kính của Harry',
    o: 'song',
    qua: { dau: 2 },
    loi: [
      ['hermione', 'Harry, kính cậu lại gãy à? Đưa tớ.'],
      ['harry', 'Cậu sửa cho tớ từ hồi mười một tuổi rồi đấy.'],
      ['hermione', 'Ừ. Tớ quen tay rồi, cậu cứ gãy đi.'],
    ],
  },
  {
    id: 'gacma',
    khi: them,
    ten: 'Con ma trên gác xép',
    o: 'nha',
    qua: { banh: 1 },
    loi: [
      ['ron', 'Con ma gác xép hôm nay im quá. Em lo.'],
      ['percy', 'Tôi vừa lên hỏi thăm. Nó chê tôi ồn.'],
      ['ron', 'Anh làm gì mà ồn?'],
      ['percy', 'Tôi đọc nội quy gác xép cho nó nghe.'],
    ],
  },
  {
    id: 'nauy1',
    khi: them,
    sau: 'trung4',
    ten: 'Na Uy tập gáy',
    o: 'bo',
    qua: { phan: 3 },
    loi: [
      ['hagrid', 'Na Uy gáy buổi đầu rồi! Khói bay ra luôn.'],
      ['charlie', 'Bác chắc nó là gà chứ, bác Hagrid?'],
      ['hagrid', 'Gà nào chẳng... khè một chút.'],
    ],
  },
  {
    id: 'nauy2',
    khi: them,
    sau: 'nauy1',
    ten: 'Trứng luộc sẵn',
    o: 'lo',
    qua: { trung: 2 },
    loi: [
      ['molly', 'Ai luộc sẵn trứng ngay trong ổ gà thế này?'],
      ['hagrid', 'Na Uy đấy. Nó đẻ ra đã chín sẵn.'],
      ['molly', 'Lòng đào nữa chứ. Phải giữ nó lại!'],
    ],
  },
  {
    id: 'thunam1',
    khi: them,
    ten: 'Lá thư năm thứ nhất',
    o: 'nha',
    qua: { sua: 1 },
    loi: [
      ['bill', 'Mẹ giữ thư của con từ năm thứ nhất hả mẹ?'],
      ['molly', 'Có lá con viết: đồ ăn ở trường ngon hơn.'],
      ['bill', 'Con nói dối đấy ạ.'],
      ['molly', 'Mẹ biết. Thư có vết nước mắt mà.'],
    ],
  },
  {
    id: 'doan',
    khi: them,
    ten: 'Đoán xem ai',
    o: 'ruong',
    qua: { dau: 2 },
    loi: [
      ['fred', 'Đoán xem ai đang bịt mắt em?'],
      ['harry', 'Anh Fred. Anh George có bao giờ ăn hành đâu.'],
      ['fred', 'Chết, lộ bí mật nghề nghiệp rồi.'],
    ],
  },
  {
    id: 'dai',
    khi: them,
    ten: 'Điệu nhảy trong bếp',
    o: 'nha',
    qua: { banh: 1 },
    loi: [
      ['arthur', 'Molly, cái đài Muggle chạy rồi! Nghe này!'],
      ['molly', 'Nó kêu rè rè thôi mà, Arthur.'],
      ['arthur', 'Thì mình nhảy điệu rè rè.'],
    ],
  },
  {
    id: 'sach',
    khi: them,
    ten: 'Trả sách trễ',
    o: 'song',
    qua: { lua: 3 },
    loi: [
      ['ginny', 'Hermione, chị trả sách trễ ba ngày kìa!'],
      ['hermione', 'Không thể nào! Trời ơi! Chị phải đi ngay!'],
      ['ginny', 'Em đùa thôi. Chị trắng bệch ra rồi.'],
      ['hermione', 'Chị sẽ nhớ chuyện này, Ginny.'],
    ],
  },
  {
    id: 'ung5',
    khi: them,
    sau: 'ung4',
    ten: 'Ủng có bạn',
    o: 'ruong',
    qua: { lua: 4 },
    loi: [
      ['george', 'Ủng dẫn bạn tới. Bạn nó đeo găng tay.'],
      ['fred', 'Một chiếc thôi hả?'],
      ['george', 'Một chiếc. Giờ hai đứa chia nhau cho đủ bộ.'],
    ],
  },
  {
    id: 'demsao',
    khi: them,
    ten: 'Chín ngôi sao',
    o: 'song',
    qua: { bon: 1 },
    loi: [
      ['luna', 'Tớ đếm được chín ngôi sao đứng sát nhau.'],
      ['ron', 'Giống cái đồng hồ nhà tớ.'],
      ['luna', 'Ừ. Có một ngôi hơi xa, mà vẫn sáng về phía này.'],
    ],
  },
  {
    id: 'trungden',
    khi: them,
    ten: 'Trứng của Percy',
    o: 'lo',
    qua: { banh: 1 },
    loi: [
      ['percy', 'Ginny, trứng tôi chiên có đạt yêu cầu không?'],
      ['ginny', 'Nó đen thui, anh Percy.'],
      ['percy', 'Vậy là đạt về độ đều màu. Còn mùi vị?'],
      ['ginny', 'Ngon. Thật đấy. Ít than hơn hôm qua.'],
    ],
  },
  {
    id: 'cuoi1',
    khi: cuoi(1),
    ten: 'Bài tập cười',
    o: 'nha',
    qua: { sua: 1 },
    loi: [
      ['bill', 'Mẹ, mẹ cười với Fleur như sắp cắn người ta.'],
      ['molly', 'Mẹ đang tập. Từ từ rồi nó mềm ra.'],
      ['bill', 'Cô ấy bảo bà ngoại cô ấy cũng cười y vậy.'],
    ],
  },
  {
    id: 'cuoi3',
    khi: cuoi(3),
    ten: 'Thực đơn hai thứ tiếng',
    o: 'lo',
    qua: { banh: 1 },
    loi: [
      ['hermione', 'Bác ơi, cháu viết xong thực đơn hai thứ tiếng rồi.'],
      ['molly', 'Món này nghe sang quá. Là món gì vậy cháu?'],
      ['hermione', 'Dạ, súp hành của bác đấy ạ.'],
    ],
  },
  {
    id: 'cuoi5',
    khi: cuoi(5),
    ten: 'Cà vạt của Charlie',
    o: 'bo',
    qua: { dau: 2 },
    loi: [
      ['charlie', 'Cà vạt cháy rồi. Rồng con tưởng là đồ ăn.'],
      ['george', 'Để bọn em lo. Có loại cà vạt tự thắt.'],
      ['charlie', 'Nó tự thắt vào đâu?'],
      ['george', 'Đa số là vào cổ.'],
    ],
  },
  {
    id: 'cuoi8',
    khi: cuoi(8),
    ten: 'Người giữ nhẫn',
    o: 'song',
    qua: { banhbi: 1 },
    loi: [
      ['ron', 'Tớ giữ nhẫn cưới. Hai phút tớ kiểm tra một lần.'],
      ['harry', 'Giờ nó đâu?'],
      ['ron', 'Trong túi này... túi kia... Harry, đừng kể ai nhé.'],
    ],
  },
  {
    id: 'cuoi11',
    khi: cuoi(11),
    ten: 'Mười một cái kim',
    o: 'nha',
    qua: { banhbi: 1 },
    loi: [
      ['arthur', 'Bác đếm lại rồi. Mười một cái kim.'],
      ['harry', 'Đồng hồ có nặng hơn không bác?'],
      ['arthur', 'Có. Nặng hơn thì mình treo chắc hơn, cháu ạ.'],
    ],
  },
  {
    id: 'lai1',
    khi: lai(1),
    ten: 'Đặt tên cho cây lạ',
    o: 'ruong',
    qua: { bon: 1 },
    loi: [
      ['ginny', 'Cây lạ này phải có tên chứ. Đặt là Ginny đi.'],
      ['fred', 'Cây lùn thế kia thì đặt tên đó đúng rồi.'],
      ['ginny', 'Anh có ba giây để chạy.'],
    ],
  },
  {
    id: 'lai6',
    khi: lai(6),
    ten: 'Thư của giáo sư Sprout',
    o: 'ruong',
    qua: { bon: 1 },
    loi: [
      ['hermione', 'Tớ gửi hạt lạ cho giáo sư Sprout xem rồi.'],
      ['luna', 'Cô nói gì?'],
      ['hermione', 'Cô bảo đất ở đây biết ơn người trồng nó.'],
    ],
  },
  {
    id: 'lai12',
    khi: lai(12),
    ten: 'Quả bí có ma',
    o: 'lo',
    qua: { banhbi: 1 },
    loi: [
      ['ron', 'Quả bí này trắng quá. Có ma trong đó không?'],
      ['luna', 'Có, mà hiền. Nó chỉ muốn thành bánh thôi.'],
      ['ron', 'Vậy thì tớ giúp nó.'],
    ],
  },
  {
    id: 'anh5',
    khi: (s) => soAnh(s) >= 5,
    ten: 'Tấm ảnh đứng im',
    o: 'nha',
    qua: { raotrang: 2 },
    loi: [
      ['arthur', 'Ảnh Muggle đứng im re, cháu thấy chưa?'],
      ['hermione', 'Dạ, vì người trong ảnh đang giữ khoảnh khắc ạ.'],
      ['arthur', 'Ồ. Người Muggle kiên nhẫn thật.'],
    ],
  },
  {
    id: 'co40',
    khi: bay('cotco'),
    ten: 'Chào cờ bảy giờ',
    o: 'nha',
    qua: { lua: 4 },
    loi: [
      ['percy', 'Bảy giờ sáng chào cờ. Ai trễ phải hát.'],
      ['george', 'Bọn em trễ đây. Hát bài nào cũng được hả?'],
      ['percy', 'Tôi rút lại quy định.'],
    ],
  },
  {
    id: 'vong50',
    khi: bay('vong'),
    ten: 'Đặt chỗ cái võng',
    o: 'ruong',
    qua: { banh: 1 },
    loi: [
      ['ron', 'Anh đặt chỗ cái võng từ hôm qua rồi.'],
      ['ginny', 'Đặt bằng gì?'],
      ['ron', 'Bằng cái bánh để trên gối.'],
      ['ginny', 'Bánh em ăn rồi. Vậy là hết chỗ.'],
    ],
  },
  {
    id: 'phun60',
    khi: bay('daiphun'),
    ten: 'Điều ước dưới nước',
    o: 'song',
    qua: { ken: 2 },
    loi: [
      ['harry', 'Ném đồng xu xuống đài phun thì ước được hả?'],
      ['luna', 'Được. Nhưng nước thích nghe chuyện hơn đồng xu.'],
      ['harry', 'Vậy tớ kể cho nó nghe chuyện hôm nay.'],
    ],
  },
  {
    id: 'sao80',
    khi: bay('kinhthienvan'),
    ten: 'Ngôi sao sáng nhất',
    o: 'song',
    qua: { sua: 2 },
    loi: [
      ['hermione', 'Ngôi sao kia trùng tên với cha đỡ đầu của cậu.'],
      ['harry', 'Tớ biết. Tối nào tớ cũng chào một tiếng.'],
      ['hermione', 'Tối nay tớ chào cùng nhé.'],
    ],
  },
  {
    id: 'phuong100',
    khi: bay('phuonghoang'),
    ten: 'Con chim gật đầu',
    o: 'nha',
    qua: { ghe: 1 },
    loi: [
      ['hagrid', 'Sáng nay nó gật đầu chào bác. Thật đấy.'],
      ['charlie', 'Chim đá hay chim thật vậy bác?'],
      ['hagrid', 'Bác không hỏi. Hỏi vậy mất lòng nó.'],
    ],
  },
  {
    id: 'cup120',
    khi: bay('cupvang'),
    ten: 'Bụi trên chiếc cúp',
    o: 'nha',
    qua: { banhtao: 1 },
    loi: [
      ['molly', 'Chiếc cúp này là của cả nhà. Em lau ba lần rồi.'],
      ['arthur', 'Bốn. Lần thứ tư em vừa lau vừa khóc.'],
      ['molly', 'Bụi thôi mà, Arthur.'],
    ],
  },
  /* mỗi con vật lạ về ở thì thêm một mẩu */
  {
    id: 'vat1',
    khi: thu('arnold'),
    ten: 'Hết hàng',
    o: 'nha',
    qua: { banh: 1 },
    loi: [
      ['george', 'Có khách hỏi mua lùng nhùng màu tím.'],
      ['ginny', 'Bảo họ là hết hàng. Arnold không bán.'],
      ['george', 'Bọn anh còn cả rổ mà.'],
      ['ginny', 'Nhưng Arnold thì chỉ có một.'],
    ],
  },
  {
    id: 'vat2',
    khi: thu('rong'),
    ten: 'Nín hắt hơi',
    o: 'bo',
    qua: { sua: 1 },
    loi: [
      ['charlie', 'Bé rồng ngủ quên trên đống rơm rồi bố ạ.'],
      ['arthur', 'Rơm còn nguyên không con?'],
      ['charlie', 'Còn nguyên. Nó nín hắt hơi cả buổi trưa.'],
      ['arthur', 'Vậy là nó quý nhà mình lắm đấy.'],
    ],
  },
  {
    id: 'vat3',
    khi: thu('bangma'),
    ten: 'Bạn của bù nhìn',
    o: 'ruong',
    qua: { lua: 3 },
    loi: [
      ['hagrid', 'Buckbeak cúi chào bù nhìn cả buổi rồi.'],
      ['harry', 'Bù nhìn có chào lại không bác?'],
      ['hagrid', 'Có gió thì có. Thế là chúng nó thân nhau.'],
    ],
  },
  {
    id: 'vat4',
    khi: thu('niffler'),
    ten: 'Ba cái kẹp tóc',
    o: 'song',
    qua: { hoa: 1 },
    loi: [
      ['hermione', 'Ron, trả tớ cái kẹp tóc.'],
      ['ron', 'Tớ có lấy đâu! Niffler đấy.'],
      ['hermione', 'Nó trả tớ rồi. Kèm ba cái nữa.'],
      ['ron', 'Vậy ba cái kia là của ai?'],
    ],
  },
  {
    id: 'vat5',
    khi: thu('vongma'),
    ten: 'Cái chổi trên nóc',
    o: 'song',
    qua: { trung: 1 },
    loi: [
      ['fred', 'Tối qua chổi của anh tự bay lên nóc chuồng bò.'],
      ['luna', 'Vong mã tha đấy. Nó tưởng anh để quên.'],
      ['fred', 'Vậy nhờ nó tha xuống hộ anh với.'],
    ],
  },
  {
    id: 'vat6',
    khi: thu('kylan'),
    ten: 'Người đi đo cỏ',
    o: 'song',
    qua: { hoa: 2 },
    loi: [
      ['luna', 'Kỳ lân đi qua chỗ nào, cỏ chỗ đó mọc nhanh hơn.'],
      ['percy', 'Tôi đo rồi. Nhanh hơn đúng một đốt tay.'],
      ['luna', 'Anh đi đo cỏ ạ?'],
      ['percy', 'Thì cũng phải có người đo chứ.'],
    ],
  },
  /* mười hai mẩu của Harry, Luna và Fleur: ba người mang trò mới vào Cúp Nhà. Xếp xen kẽ để mỗi ngày nghe một người */
  {
    id: 'bom1',
    khi: tro('minesweeper'),
    ten: 'Đơn xin thêm môn thi',
    o: 'nha',
    qua: { phan: 2 },
    loi: [
      ['harry', 'Anh Percy, em muốn ghi Dò Mìn vào bảng Cúp Nhà.'],
      ['percy', 'Nộp đơn ba bản. Bản nào cũng phải sạch phân.'],
      ['harry', 'Dạ, vậy anh chờ em đi tắm đã.'],
      ['percy', 'Tôi ký rồi đây. Từ nay thắng màn mới là có điểm.'],
    ],
  },
  {
    id: 'muc1',
    khi: tro('fish_shooter'),
    ten: 'Đơn xin của đàn cá',
    o: 'song',
    qua: { man: 1 },
    loi: [
      ['luna', 'Anh Percy, đàn cá muốn thi Cúp Nhà.'],
      ['percy', 'Cá thì thuộc nhà nào?'],
      ['luna', 'Các bạn ấy xin vào cả bốn, cho khỏi ai buồn.'],
      ['percy', 'Thôi được. Tôi ghi Bắn Cá vào bảng, có tính điểm.'],
    ],
  },
  {
    id: 'ke1',
    khi: tro('goods_sort'),
    ten: 'Môn thi trong bếp',
    o: 'lo',
    qua: { banh: 1 },
    loi: [
      ['fleur', 'Percy, trường cũ của chị không có Cúp Nhà. Chị góp một môn nhé?'],
      ['percy', 'Chị cứ nói. Tôi cầm sẵn bút rồi.'],
      ['fleur', 'Xếp Kệ. Thắng thì có điểm, thua thì rửa bát.'],
      ['percy', 'Tôi ghi vào bảng rồi. Cả phần rửa bát.'],
    ],
  },
  {
    id: 'bom2',
    khi: tro('minesweeper'),
    sau: 'bom1',
    ten: 'Quả bom thứ hai mươi',
    o: 'ruong',
    qua: { dau: 2 },
    loi: [
      ['fred', 'Bọn anh giấu hai mươi quả bom phân. Nhớ được mười chín.'],
      ['harry', 'Còn quả cuối thì sao?'],
      ['fred', 'Vì thế mới cần em với tấm bản đồ.'],
    ],
  },
  {
    id: 'muc2',
    khi: tro('fish_shooter'),
    sau: 'muc1',
    ten: 'Đôi giày trên cây',
    o: 'ruong',
    qua: { dau: 2 },
    loi: [
      ['ginny', 'Luna, sao giày cậu treo trên cây thế?'],
      ['luna', 'Ở trường hay có người giấu giày tớ. Tớ giấu trước cho quen.'],
      ['ginny', 'Để cạnh giày tớ này. Ai đụng vào thì biết tay.'],
    ],
  },
  {
    id: 'ke2',
    khi: tro('goods_sort'),
    sau: 'ke1',
    ten: 'Hũ muối biết đi',
    o: 'nha',
    qua: { lua: 3 },
    loi: [
      ['molly', 'Fleur, hũ muối của bác đi đâu rồi cháu?'],
      ['fleur', 'Dạ, cháu để ở ngăn hai, cạnh hũ đường ạ.'],
      ['molly', 'Ba mươi năm nay nó ở ngăn ba.'],
      ['fleur', 'Vậy cháu trả về ngăn ba. Cháu cũng toàn mở nhầm ngăn ấy.'],
    ],
  },
  {
    id: 'bom3',
    khi: tro('minesweeper'),
    sau: 'bom2',
    ten: 'Đội của bố',
    o: 'song',
    qua: { sua: 1 },
    loi: [
      ['hermione', 'Nét vẽ này là của bố cậu, đúng không Harry?'],
      ['harry', 'Ừ. Bố vẽ đường, tớ dò bom. Như chơi chung một đội.'],
      ['hermione', 'Vậy mình ghi cả tên bố cậu vào đội nhé.'],
    ],
  },
  {
    id: 'muc3',
    khi: tro('fish_shooter'),
    sau: 'muc2',
    ten: 'Bài hát của mẹ',
    o: 'song',
    qua: { ken: 1 },
    loi: [
      ['luna', 'Mẹ tớ hay hát cho đàn cá nghe. Tớ quên mất đoạn cuối.'],
      ['harry', 'Thế đàn cá có nhớ không?'],
      ['luna', 'Nhớ. Tối nào các bạn cũng hát lại, mà hát nhỏ lắm.'],
      ['harry', 'Vậy tối nay mình ra ngồi nghe nhé.'],
    ],
  },
  {
    id: 'ke3',
    khi: tro('goods_sort'),
    sau: 'ke2',
    ten: 'Cái cốc mẻ',
    o: 'song',
    qua: { sua: 1 },
    loi: [
      ['fleur', 'Em kể với Gabrielle là cốc ở đây cái nào cũng mẻ.'],
      ['bill', 'Con bé nói sao?'],
      ['fleur', 'Nó xin một cái. Phải mẻ thật, không được giả.'],
      ['bill', 'Để anh nhờ Ron. Ron làm mẻ khéo nhất nhà.'],
    ],
  },
  {
    id: 'bom4',
    khi: tro('minesweeper'),
    sau: 'bom3',
    ten: 'Tìm ra rồi',
    o: 'nha',
    qua: { banhbi: 1 },
    loi: [
      ['percy', 'Harry, quả bom thứ hai mươi vẫn chưa ai thấy à?'],
      ['harry', 'Em tìm ra rồi. Anh khoan đứng dậy đã.'],
      ['percy', 'Tôi đang ngồi lên nó, phải không?'],
      ['harry', 'Dạ. Anh ngồi yên, em đếm tới ba.'],
    ],
  },
  {
    id: 'muc4',
    khi: tro('fish_shooter'),
    sau: 'muc3',
    ten: 'Trọng tài tám tay',
    o: 'nha',
    qua: { sua: 1 },
    loi: [
      ['percy', 'Có lá thư ướt sũng xin làm trọng tài Cúp Nhà.'],
      ['luna', 'Bạn mực khổng lồ đấy ạ. Bạn ấy công bằng lắm.'],
      ['percy', 'Trọng tài phải giơ được cờ của bốn nhà cùng lúc.'],
      ['luna', 'Bạn ấy còn dư bốn tay để vẫy chào.'],
    ],
  },
  {
    id: 'ke4',
    khi: tro('goods_sort'),
    sau: 'ke3',
    ten: 'Ngăn trên cùng',
    o: 'lo',
    qua: { banhtao: 1 },
    loi: [
      ['molly', 'Ngăn trên cùng bác dọn trống rồi. Của cháu đấy.'],
      ['fleur', 'Ngăn đó là của bác mà, bác Molly.'],
      ['molly', 'Ừ. Nên bác mới phải chọn người để dùng chung.'],
    ],
  },
];
const KIM = ['fred', 'george', 'percy', 'charlie', 'bill'],
  coMat = (s, t) => (KIM.includes(t) ? s.kim[t] === O_NHA : true),
  ngay = (s) => (s.that ? s.that.ngay : s.day);
export const nguoiKe = (c) => [...new Set(c.loi.map((l) => l[0]))];
export const daNghe = (s) => CHUYEN.filter((c) => s.vat?.nghe.includes(c.id));
/** Mẩu của hôm nay, null khi hôm nay đã nghe hoặc chưa ai rảnh. Nghe hết các mẩu đang mở thì kể lại từ đầu. */
export function chuyenNay(s) {
  if (s.story < CHUONG1 || s.stage < 4) return null;
  const v = (s.vat ??= { ngay: 0, nghe: [], vong: [] });
  if (v.ngay === ngay(s)) return null;
  const duoc = (c, L) =>
    !L.includes(c.id) &&
    (!c.khi || c.khi(s)) &&
    (!c.sau || v.nghe.includes(c.sau)) &&
    nguoiKe(c).every((t) => coMat(s, t));
  return (
    CHUYEN.find((c) => c.khi && duoc(c, v.nghe)) ??
    CHUYEN.find((c) => duoc(c, v.nghe)) ??
    CHUYEN.find((c) => duoc(c, v.vong)) ??
    null
  );
}
/** Một mẩu chuyện tặng nhiều nhất mấy món bày sân k, để máy chủ đối chiếu. */
export const tangMau = (k) => (GOODS[k] ? 0 : Math.max(0, ...CHUYEN.map((c) => c.qua?.[k] ?? 0)));
/** Số mẩu trại này nghe được lúc này. */
export const soMau = (s) => CHUYEN.filter((c) => !c.khi || c.khi(s) || s.vat?.nghe.includes(c.id)).length;
/**
 * Nghe xong: ghi sổ, nhận món nhỏ. Mẩu tặng phân thì trả về { ba: phần quà chờ chọn }, trừ lúc chương hai mà kho còn ít
 * phân.
 */
export function nghe(s, c) {
  if (chuyenNay(s)?.id !== c.id) return null;
  const v = s.vat;
  v.ngay = ngay(s);
  if (!v.nghe.includes(c.id)) v.nghe.push(c.id);
  else {
    v.vong.push(c.id);
    if (CHUYEN.every((q) => (q.khi && !q.khi(s)) || v.vong.includes(q.id))) v.vong = [];
  }
  /* khoá vừa là nông sản vừa là đồ bày (bi) thì tính là nông sản, nên đừng dùng để tặng đồ bày */
  if (c.qua.phan && !(s.story < CHUONG2 && s.bag.phan < DU_PHAN)) return { ba: quaBa(s, 'nha', c.qua.phan) };
  for (const [k, n] of Object.entries(c.qua))
    if (GOODS[k]) s.bag[k] += n;
    else s.co[k] = stock(s, k) + n;
  return c.qua;
}
