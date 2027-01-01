// Bảng giá, cách tính tiền đơn, lời và món của mọi loại đơn

/**
 * Giá từng món khi tính tiền đơn: cây lâu lớn thì đắt hơn, món nấu luôn đắt hơn đồ đem nấu. Giá đơn suy ra từ đây, không nhập tay.
 * Bảng lần hai, 2027-01-01: sữa và len có hạn đơn riêng nên số đơn mỗi ngày tăng gấp đôi, giá cây vì thế hạ xuống để Sickle mỗi ngày không tăng.
 * Công thức: giá cây = 1,15 × (số phút chín gốc ở nhịp giờ thật)^0,6, dâu tây nhân thêm 0,85 vì hái ba lượt;
 * sữa = đậu + 115; trứng = (lúa + 90) / 2; táo 50; len 165 (món có hạn thì đắt, len ngang sữa để mở đồi cừu không bị thiệt); món nấu = nguyên liệu + công (bánh 18, bánh táo 21, áo len 34, món vạc 35).
 * Đổi giờ chín của cây hay luật đơn thì tính lại bảng này rồi đo lại bằng thu/daihan.mjs, nhiều hạt giống.
 */
export const GIA = {
  lua: 2,
  dau: 9,
  bi: 31,
  man: 17,
  ken: 5,
  nhay: 26,
  dautay: 8,
  sam: 47,
  sua: 124,
  trung: 46,
  tao: 50,
  len: 165,
  banh: 22,
  banhbi: 175,
  banhtao: 169,
  aolen: 529,
  keo: 169,
  nuoc: 119,
  sup: 96,
};
/**
 * Độ nặng công của từng món, đúng bằng bảng giá trước 2027-01-01. Dùng cho việc không trả Sickle: số món thêm trong đơn
 * cả mâm, sạp làng, đơn đổi lấy đồ, điểm công của nhóm giúp làng. Đổi giá thì không đổi bảng này.
 */
export const NANG_MON = {
  lua: 11,
  dau: 37,
  bi: 107,
  man: 60,
  ken: 20,
  nhay: 81,
  dautay: 26,
  sam: 137,
  sua: 57,
  trung: 12,
  tao: 14,
  len: 34,
  banh: 38,
  banhbi: 191,
  banhtao: 70,
  aolen: 136,
  keo: 111,
  nuoc: 148,
  sup: 213,
};
export const NEN_DON = 27,
  DON_MAX = 500;
export const giaDon = (need) =>
  Math.min(DON_MAX, Math.round((NEN_DON + Object.entries(need).reduce((n, [k, q]) => n + GIA[k] * q, 0)) / 10) * 10);
/* Đơn lớn dần: từ cấp 8, một phần đơn cú xin thêm một món nhiều công ("cả mâm"), cấp càng cao càng hay gặp và càng
   nhiều. Mỗi khu đất mở thêm hai luống thì món thêm cũng nhiều hơn một chút. Món thêm tính giá sỉ, và giao đẹp thì
   được hai tim (than.js). */
export const MAM_TU = 8,
  TY_MAM = 0.8;
export const MON_MAM = [
  'ken',
  'man',
  'dau',
  'lua',
  'banhbi',
  'banhtao',
  'sup',
  'nuoc',
  'keo',
  'aolen',
  'sam',
  'dautay',
  'len',
  'nhay',
  'trung',
  'banh',
  'sua',
];
/** Cấp dùng để chọn đơn: cấp đã nhận quà, hoặc cấp mang từ trại cũ sang. */
export const capDon = (s) => Math.max(0, ...[s.capNhan, s.capGiu, s.cu?.cap].map((n) => Math.floor(Number(n) || 0)));
export const giaMam = (need, [k, n]) => Math.min(DON_MAX, giaDon(need) + Math.round((GIA[k] * n * TY_MAM) / 10) * 10);
export const EXTRA = [
  {
    need: { lua: 4, dau: 2 },
    say: 'Charlie gửi cú kể chuyện rồng đẻ trứng. Cho bác 4 bó lúa mì với 2 rổ đậu gửi sang cho nó.',
  },
  { need: { bi: 3 }, say: 'Bác Hagrid đang tìm bí khắc đèn. Cháu có 3 quả không?' },
  { need: { banh: 3 }, say: 'Ron ăn hết bánh sáng nay rồi. Cho bác xin 3 ổ nữa.' },
  {
    need: { sua: 2, banh: 1 },
    say: 'Fred với George viết thư xin đồ ăn mà không nói đang ở đâu. 2 bình sữa, 1 ổ bánh cho hai đứa nhé.',
  },
  { need: { banhbi: 1, dau: 2 }, say: 'Luna bên kia đồi sang chơi. Bác muốn mời bánh bí với đậu.' },
  {
    who: 'ron',
    need: { banh: 2, sua: 1 },
    say: 'Tớ mới ăn sáng xong. Ăn sáng xong thì tới bữa lỡ, cậu có 2 ổ bánh với 1 bình sữa không?',
  },
  {
    who: 'ron',
    need: { banhbi: 2 },
    say: 'Harry cược 2 cái bánh bí là tớ không thắng nổi ván cờ này. Cậu giữ hộ phần cược nhé.',
  },
  {
    who: 'ginny',
    need: { bi: 2, dau: 2 },
    say: 'Tớ cần 2 quả bí làm bia ném bóng, với 2 rổ đậu để bày trận. Đừng kể với mẹ.',
  },
  { who: 'ginny', need: { lua: 5 }, say: 'Gà Dậu nhìn tớ như thể tớ nợ nó. Cho tớ 5 bó lúa mì đi.' },
  {
    who: 'arthur',
    need: { banh: 2, dau: 1 },
    say: 'Cơ quan bác có người chưa từng thấy bánh mì nhà làm. Cho bác 2 ổ với 1 rổ đậu mang đi khoe.',
  },
  {
    who: 'arthur',
    need: { sua: 3 },
    say: 'Bác nghe nói người Muggle cho sữa vào hộp giấy. Cho bác 3 bình, bác thử gấp xem sao.',
  },
  {
    who: 'hagrid',
    need: { bi: 3, sua: 1 },
    say: 'Bác nuôi một bạn mới, răng hơi dài nhưng hiền lắm. Nó thích 3 quả bí với 1 bình sữa.',
  },
  {
    who: 'hagrid',
    need: { banhbi: 2, banh: 1 },
    say: 'Bánh bác tự nướng thì gãy cả răng khách. Bữa trà chiều này cho bác xin 2 bánh bí với 1 ổ bánh mì.',
  },
  {
    who: 'hermione',
    need: { lua: 3, dau: 3 },
    say: 'Tớ tra rồi: 3 bó lúa mì với 3 rổ đậu là đủ dinh dưỡng cho một tuần ôn thi. Cậu có sẵn không?',
  },
  {
    who: 'hermione',
    need: { banh: 2, sua: 2 },
    say: 'Hai cậu ấy lại quên ăn tối. 2 ổ bánh với 2 bình sữa, tớ sẽ bắt họ ngồi xuống bàn.',
  },
  {
    who: 'harry',
    need: { banhbi: 1, banh: 1 },
    say: 'Ở đây bữa nào cũng ngon hơn cả năm tớ sống với dì dượng. Cho tớ xin 1 bánh bí, 1 ổ bánh mì nữa nhé.',
  },
  {
    who: 'luna',
    need: { bi: 1, dau: 2, lua: 2 },
    say: 'Sinh vật vô hình ngoài vườn nhà tớ kén ăn. Hôm nay chúng đòi bí, đậu với lúa mì, mỗi thứ một ít.',
  },
  {
    who: 'luna',
    need: { sua: 2, bi: 1 },
    say: 'Trăng tối nay tròn như bình sữa. Tớ muốn mời trăng 2 bình, với 1 quả bí.',
  },
  {
    who: 'fred',
    need: { dau: 4 },
    say: 'Cần 4 rổ đậu để thử một mặt hàng mới. Đừng hỏi, càng ít người biết càng ít người nổ.',
  },
  { who: 'fred', need: { banhbi: 3 }, say: 'Khách đặt 3 cái bánh bí biết hát. Cậu lo phần bánh, phần hát để bọn tớ.' },
  {
    who: 'george',
    need: { lua: 4, bi: 1 },
    say: 'Fred nói cần 4 bó lúa với 1 quả bí. Tớ là Fred. À không, tớ là George.',
  },
  {
    who: 'george',
    need: { banh: 3, dau: 2 },
    say: 'Tớ với Fred cá nhau xem ai ăn được nhiều hơn. Mang 3 ổ bánh với 2 rổ đậu ra đây làm trọng tài đi.',
  },
  {
    who: 'percy',
    need: { lua: 6, dau: 2 },
    say: 'Theo sổ sách, kho đang thiếu đúng 6 bó lúa mì với 2 rổ đậu. Tôi đã cộng lại ba lần.',
  },
  {
    who: 'percy',
    need: { banh: 2, sua: 1, dau: 1 },
    say: 'Tôi muốn tự tay dọn cho bố một bữa sáng. 2 ổ bánh, 1 bình sữa, 1 rổ đậu. Đừng nói là tôi nhờ.',
  },
  { who: 'charlie', need: { bi: 4 }, say: 'Bé rồng hết sổ mũi rồi, giờ thì đói. 4 quả bí, càng to càng tốt.' },
  { who: 'charlie', need: { sua: 4 }, say: 'Bốn bình sữa cho bé rồng, nhớ để xa nhà kho. Nó chưa quen nén hắt hơi.' },
  {
    who: 'bill',
    need: { banhbi: 2, sua: 2 },
    say: 'Bạn anh từ Ai Cập sang thăm, chưa biết mùa Đông là gì. 2 bánh bí với 2 bình sữa ấm nhé.',
  },
  {
    who: 'bill',
    need: { lua: 3, bi: 2 },
    say: 'Anh cần 3 bó lúa với 2 quả bí để thử một câu thần chú mở cửa mộ. Lý do dài lắm.',
  },
  /* đơn có món mới, chỉ tới khi món đó đã mở */
  { need: { trung: 4, banh: 1 }, say: 'Sáng nay chín đứa chín kiểu trứng. Cho bác 4 quả với 1 ổ bánh, bác chiều hết.' },
  { need: { tao: 4, lua: 2 }, say: 'Bác hấp ít táo để dành cho đứa nào về khuya. 4 quả táo với 2 bó lúa mì nhé.' },
  {
    who: 'ron',
    need: { banhtao: 2 },
    say: 'Bánh táo để nguội mới ngon, mà tớ chưa bao giờ đợi được. Nên cho tớ 2 cái.',
  },
  {
    who: 'luna',
    need: { man: 4 },
    say: 'Đeo mận bay làm khuyên tai thì đầu nhẹ hẳn, nghĩ được nhiều thứ hơn. Tớ xin 4 chùm cho cả lớp.',
  },
  {
    who: 'luna',
    need: { nuoc: 1, ken: 2 },
    say: 'Tớ mời đàn thỏ trên mặt trăng uống nước mận bay, có 2 bó hoa kèn thổi đón. Chúng hay đến muộn.',
  },
  {
    who: 'fred',
    need: { keo: 2 },
    say: 'Kẹo kèn ăn vào là nói ra tiếng kèn. Cho bọn tớ 2 mẻ, tuần này Percy có buổi phát biểu.',
  },
  {
    who: 'george',
    need: { ken: 5 },
    say: 'Chuông cửa tiệm hỏng rồi. 5 bó hoa kèn treo lên là khách bước vào biết liền.',
  },
  {
    who: 'hagrid',
    need: { sup: 1, banh: 2 },
    say: 'Trời trở gió, bác thèm bát súp củ nhảy. Thêm 2 ổ bánh để chặn cho nó khỏi nhảy ra ngoài.',
  },
  {
    who: 'hagrid',
    need: { nhay: 4 },
    say: 'Con chó nhà bác thích đuổi bóng, mà bóng nào cũng rách. Cho bác 4 củ nhảy, thứ đó tự nhảy lấy.',
  },
  {
    who: 'hermione',
    need: { nuoc: 2 },
    say: 'Tớ đang viết bài về đồ uống nhẹ hơn không khí. Cần 2 bình nước mận bay, và ai đó giữ chân tớ lại.',
  },
  {
    who: 'ginny',
    need: { trung: 3, tao: 2 },
    say: 'Đội bóng tập sớm, ai cũng đói. 3 trứng với 2 quả táo, tớ hứa không ném quả nào.',
  },
  {
    who: 'percy',
    need: { keo: 1, banhtao: 1 },
    say: 'Phòng họp cần chút không khí. 1 mẻ kẹo kèn với 1 bánh táo, tôi sẽ đọc biên bản trước khi mời kẹo.',
  },
  {
    who: 'charlie',
    need: { sup: 2 },
    say: 'Bé rồng đang tập bay. 2 bát súp củ nhảy cho nó có đà, còn anh thì có mũ bảo hiểm rồi.',
  },
  {
    who: 'bill',
    need: { banhtao: 1, trung: 3 },
    say: 'Anh có hẹn, muốn tự tay mang đồ ngon đi. 1 bánh táo với 3 trứng, đừng nói với mẹ là hẹn ai.',
  },
  {
    who: 'arthur',
    need: { nuoc: 1, tao: 2 },
    say: 'Rót nước mận bay vào bình xăng thì xe có nhẹ hơn không nhỉ? Cho bác 1 bình với 2 quả táo, bác thử lúc bác gái đi vắng.',
  },
  {
    who: 'harry',
    need: { sup: 1, tao: 2 },
    say: 'Ngày xưa sinh nhật tớ chỉ có cái mắc áo cũ. Giờ tớ muốn nấu cho mọi người ăn, cần 1 bát súp với 2 quả táo.',
  },
  /* đơn có hàng của các khu đất mở thêm */
  {
    need: { dautay: 4, sua: 1 },
    say: 'Dâu đầu mùa phải ăn với kem mới đúng bài. Cho bác 4 rổ dâu với 1 bình sữa, bác đánh kem ngay đây.',
  },
  {
    who: 'ginny',
    need: { dautay: 5 },
    say: 'Tớ cá với Ron là ăn được nhiều dâu hơn anh ấy. Cho tớ 5 rổ, tớ ăn trước lấy đà.',
  },
  {
    who: 'luna',
    need: { dautay: 3, ken: 2 },
    say: 'Dâu tây nghe nhạc thì ngọt hơn. Tớ xin 3 rổ dâu với 2 bó hoa kèn, tối nay tớ thử lại cho chắc.',
  },
  {
    who: 'harry',
    need: { dautay: 3, banh: 1 },
    say: 'Hồi ở với dì, tớ chỉ được rửa rổ dâu chứ không được ăn. Cho tớ 3 rổ với 1 ổ bánh, tớ ăn bù.',
  },
  {
    who: 'ron',
    need: { aolen: 1 },
    say: 'Năm nào mẹ cũng đan áo màu nâu đỏ cho tớ. Tớ chê cho có thôi. Cho tớ 1 cái nữa đi, cái cũ chật rồi.',
  },
  { who: 'fred', need: { aolen: 2 }, say: 'Bọn tớ cần 2 áo có chữ cái, một F một G. Mặc nhầm cho nhau thì mới vui.' },
  {
    who: 'percy',
    need: { len: 4 },
    say: 'Phòng làm việc của tôi lạnh cắt da mà nội quy cấm đốt lửa. 4 cuộn len, tôi sẽ tự đan. Tôi đọc sách dạy đan rồi.',
  },
  {
    who: 'hermione',
    need: { len: 3, dau: 1 },
    say: 'Tớ đang đan mũ tặng gia tinh, mới được có 63 cái. Cho tớ thêm 3 cuộn len với 1 rổ đậu ăn khuya.',
  },
  {
    who: 'hagrid',
    need: { aolen: 1, bi: 2 },
    say: 'Bác xin 1 cái áo cho con chó, nó ba đầu nên chui đầu nào thì tùy nó. Thêm 2 quả bí cho nó gặm.',
  },
  {
    who: 'hermione',
    need: { sam: 2 },
    say: 'Thuốc giải hóa đá cần 2 củ nhân sâm trưởng thành. Cậu nhớ đeo bịt tai, đừng tin Ron khi cậu ấy bảo không sao.',
  },
  {
    who: 'charlie',
    need: { sam: 3 },
    say: 'Rồng con mất ngủ, mà nghe nhân sâm khóc thì nó lại ngủ khì. Gửi anh 3 củ, bịt mồm chúng lại hộ anh.',
  },
  {
    who: 'bill',
    need: { sam: 1, sup: 1 },
    say: 'Đồng nghiệp anh nhìn nhầm thứ không nên nhìn. 1 củ nhân sâm với 1 bát súp nóng là đứng dậy được thôi.',
  },
  /* Fleur nhờ, chỉ tới khi chị đã sang ở (cùng điều kiện với coFleur ở chuongbon.js) */
  {
    who: 'fleur',
    need: { sua: 2, trung: 3 },
    say: 'Chị đánh kem làm bánh cho cả nhà mà trứng với sữa hết veo. Em gửi chị 2 bình sữa với 3 quả trứng nhé.',
  },
  {
    who: 'fleur',
    need: { ken: 3, tao: 2 },
    say: 'Bàn ăn thiếu hoa thì súp cũng buồn. Cho chị 3 bó hoa kèn với 2 quả táo đỏ, chị bày giữa bàn.',
  },
  {
    who: 'fleur',
    need: { sup: 1, banh: 1 },
    say: 'Bill đi làm xa, về tới nhà là lạnh cóng. Cho chị 1 bát súp với 1 ổ bánh để hâm sẵn trên bếp.',
  },
  {
    who: 'fleur',
    need: { dautay: 3, sua: 1 },
    say: 'Ở quê chị, mùa hè là mùa bánh dâu. Em mang 3 rổ dâu với 1 bình sữa tới, chị làm cho em xem.',
  },
  {
    who: 'fleur',
    need: { len: 3 },
    say: 'Bác Molly đang dạy chị đan. Cho chị 3 cuộn len, cuộn đầu tiên chắc chắn sẽ rối.',
  },
];
for (const e of EXTRA) e.xu = giaDon(e.need);
/**
 * Đơn nhỏ: vài món lúc nào cũng có, giao ngay được. Mỗi ngày nhiều nhất ba đơn, để ai cày cả ngày cũng không thu thêm
 * nhờ chúng.
 */
export const NHO_NGAY = 3;
/** Trại lớn thì đơn nhỏ thưa dần. */
export const nhoNgay = (s) => (capDon(s) >= 20 ? 1 : capDon(s) >= 12 ? 2 : NHO_NGAY);
export const NHO = [
  { need: { lua: 3 }, say: 'Bác thiếu đúng nhúm bột áo cho mẻ bánh tối. Cháu có sẵn lúa mì thì cho bác xin.' },
  { who: 'ron', need: { banh: 1, dau: 1 }, say: 'Chỉ lót dạ thôi mà. Một chút xíu, để tớ còn sức chờ tới bữa tối.' },
  {
    who: 'ginny',
    need: { lua: 2, dau: 1 },
    say: 'Con cú bé của Ron đói tới mức gặm bút lông của tớ. Cứu cây bút với.',
  },
  {
    who: 'arthur',
    need: { lua: 2, sua: 1 },
    say: 'Bác thử món người Muggle gọi là ngũ cốc. Sáng nào họ cũng ăn mà chẳng cần tới đũa phép.',
  },
  {
    who: 'luna',
    need: { dau: 2 },
    say: 'Treo đậu trước cửa sổ thì ác mộng mải đếm hạt, quên mất đường vào. Tớ cần một ít thôi.',
  },
  {
    who: 'hagrid',
    need: { dau: 3 },
    say: 'Mấy đứa nhỏ ngoài bìa rừng kén ăn, được mỗi món đậu là chịu. Cho bác một ít nhé.',
  },
  {
    who: 'percy',
    need: { banh: 1, sua: 1 },
    say: 'Bữa sáng đúng bảy giờ. Tôi đã ghi vào lịch rồi nên không hoãn được.',
  },
  { who: 'harry', need: { banh: 2 }, say: 'Hedwig vừa tha mất bữa trưa của tớ. Cho tớ xin ít bánh, đừng mách nó.' },
  {
    who: 'hermione',
    need: { lua: 1, dau: 2 },
    say: 'Tớ cần vài hạt giống để đối chiếu với hình trong sách. Ít thôi, xong tớ trả lại vỏ.',
  },
  {
    who: 'fred',
    need: { lua: 2, banh: 1 },
    say: 'Đang thử xem bánh mì mốc nhanh cỡ nào. Vì khoa học, cậu cho bọn tớ xin mẫu tươi.',
  },
];
export const giaNho = (need) =>
  Math.round((14 + Object.entries(need).reduce((n, [k, q]) => n + GIA[k] * q, 0)) / 10) * 10;
for (const e of NHO) {
  e.xu = giaNho(e.need);
  e.nho = 1;
}
/**
 * Đơn lớn: mỗi sáng nhiều nhất một đơn, hẹn hai ngày. Tiền chỉ bằng sáu phần đơn thường, phần còn lại trả bằng món bày
 * trong sân.
 */
export const LON_DON = [
  {
    need: { banhbi: 2, banh: 3, dau: 3 },
    tang: ['xebi', 1],
    say: 'Làng bên có đám hỏi, họ nhờ bác lo nguyên bàn đồ ăn. Làm kịp thì cái xe bí này là của cháu.',
  },
  {
    who: 'arthur',
    need: { banh: 4, sua: 4 },
    tang: ['ghe', 2],
    say: 'Cơ quan bác đi dã ngoại, mà ai cũng tưởng người khác mang đồ ăn. Cứu bác phen này nhé.',
  },
  {
    who: 'hagrid',
    need: { bi: 4, sua: 3, banh: 2 },
    tang: ['bunhin', 1],
    say: 'Bác lỡ hứa với lũ nhóc trong làng một bữa bí nướng. Chúng đông hơn bác nhớ.',
  },
  {
    who: 'charlie',
    need: { bi: 5, sua: 4 },
    tang: ['gieng', 1],
    say: 'Cả trại rồng sổ mũi một lượt, con nào cũng đòi bát riêng. Em gửi kịp thì anh đào cho cái giếng.',
  },
  {
    who: 'ginny',
    need: { banh: 5, dau: 5 },
    tang: ['cay', 1],
    say: 'Đội bóng ở lại nhà tớ hai hôm, và họ ăn như Ron. Cứu tớ rồi tớ trồng tặng cậu một cây táo.',
  },
  {
    who: 'fred',
    need: { banhbi: 3, dau: 4 },
    tang: ['bi', 2],
    say: 'Khai trương mà không có đồ ăn thử thì ai dám vào tiệm. Ăn xong họ có hóa vịt cũng là chuyện khác.',
  },
  {
    who: 'bill',
    need: { banh: 4, bi: 3, dau: 3 },
    tang: ['den', 2],
    say: 'Đoàn đào mộ của anh ghé ngang, ai cũng mặc áo len giữa trời nắng. Họ đói lắm, em lo giúp anh nhé.',
  },
  {
    who: 'hermione',
    need: { lua: 8, dau: 6, sua: 3 },
    tang: ['tong', 1],
    say: 'Tớ nhận nấu cho cả thư viện trong tuần thi. Giờ tớ mới ngồi tính xem cả thư viện là bao nhiêu người.',
  },
  {
    who: 'percy',
    need: { banhtao: 3, trung: 4, sua: 3 },
    tang: ['bon', 3],
    say: 'Phái đoàn nước ngoài sẽ dùng trà ở đây. Tôi đã lỡ viết trong thư rằng nhà ta quen tiếp khách lớn.',
  },
  {
    who: 'luna',
    need: { nuoc: 2, ken: 5, man: 4 },
    tang: ['hoa', 5],
    say: 'Tối mai cả bầu trời mở tiệc, tớ được giao phần đồ uống với ban nhạc. Cậu tới cùng nhé.',
  },
  {
    who: 'harry',
    need: { sup: 2, banh: 3, tao: 4 },
    tang: ['tong', 1],
    say: 'Tớ muốn đãi cả nhà một bữa, để cô chú ngồi yên cho người khác hầu một lần.',
  },
  {
    who: 'ron',
    need: { keo: 2, banhtao: 2, banh: 3 },
    tang: ['cay', 1],
    say: 'Giải cờ phù thủy của làng tổ chức ở sân nhà tớ. Quân cờ thì khỏi lo, tớ chỉ lo thiếu đồ ăn.',
  },
];
for (const e of LON_DON) {
  e.xu = Math.round((giaDon(e.need) * 0.6) / 10) * 10;
  e.lon = 1;
}
/** Đơn trả bằng đồ: mỗi sáng một đơn, xin đúng thứ nông sản đang dư nhất trong kho. Không có Sickle. */
export const QUA_DON = [
  {
    who: 'hagrid',
    phan: 1,
    say: 'Kho nhà cháu đầy tới nóc rồi kìa. Để bác chở bớt cho lũ thú, đổi lại bác xúc cho ít phân ủ kỹ.',
  },
  {
    who: 'luna',
    mon: ['hoa', 32],
    say: 'Tớ không mang Sickle, chúng kêu leng keng làm đám Nargle thức giấc. Tớ mang hoa tới đổi nhé.',
  },
  {
    who: 'charlie',
    phan: 1,
    say: 'Rồng con dạo này ăn khỏe mà ví anh thì xẹp. Anh trả bằng phân rồng, thứ này bón đất tốt lắm.',
  },
  {
    who: 'arthur',
    mon: ['ghe', 60],
    say: 'Bác vừa đóng xong mấy món bằng tay, không một câu thần chú. Đổi với bác, để bác có cớ khoe nhà bên.',
  },
  {
    who: 'ginny',
    mon: ['rao', 16],
    say: 'Tớ dọn kho được mấy món còn tốt nguyên. Cậu thừa nông sản thì mình đổi, khỏi ai nợ ai.',
  },
  {
    who: 'molly',
    mon: ['bon', 40],
    say: 'Bác ươm hoa nhiều quá, hết cả chỗ để chân. Cháu lấy bớt đi, cho bác ít đồ trong kho là được.',
  },
];
