// Truyện Tết Hang Sóc. Cô Mai, đồng nghiệp của Bill ở Gringotts, kẹt lại trong lăng mộ ở Ai Cập nên Tết này không về Hà
// Nội được.
// Cô và cụ Aberforth chỉ xuất hiện qua thư và lời kể, không có hình. Mỗi câu thoại tối đa hai câu ngắn, giống
// chuyen.js.
// vang: cảnh thay khi trong cảnh có người chưa về nhà (George, Percy, Charlie, Bill về sau chương một), chỉ gồm những
// người đã ở nhà.
// ve: lời khi trại chưa có máy ảnh, bác Arthur vẽ thay cho chụp. thu: lá thư mở đầu ngày hôm đó. say: lời nhờ trong
// bảng [ai nói, câu]. canh: cảnh ngắn sau khi xong việc [[ai, câu]...]. o: góc sân diễn cảnh.
export const TRUYEN_TET = [
  {
    thu: {
      tu: 'Cô Mai',
      ten: 'Thư từ Ai Cập',
      loi: [
        'Chào cả nhà, em là Mai, làm cùng Bill ở Gringotts. Khóa Cảng về Hà Nội bị hoãn tới sau Tết, còn em thì kẹt trong một lăng mộ không có cửa sổ.',
        'Hôm nay 23 tháng Chạp, ở nhà em đang thả cá chép tiễn ông Táo. Em gấp gửi ba con cá giấy. Nhà mình có suối, thả giùm em với nhé.',
      ],
    },
    say: ['molly', 'Không ai ăn Tết một mình cả. Cháu thả cá giúp cô ấy đi, bác viết thư hỏi xem Tết cần những gì.'],
    o: 'song',
    canh: [
      ['ron', 'Ông Táo là ai mà phải cưỡi cá về trời ạ?'],
      ['ginny', 'Cô Mai viết là ông ở gần bếp, nghe hết chuyện trong nhà.'],
      ['ron', 'Ở gần bếp, hay gõ ầm ĩ... Con ma xó trên gác nhà mình chứ ai!'],
      ['molly', 'Suỵt! Vừa gõ ống nước ba tiếng kìa. Chắc ông nhận lời rồi.'],
    ],
  },
  {
    say: ['ron', 'Tớ quyết rồi, ông Táo nhà mình là con ma xó. Mang cho nó hai ổ bánh để nó nói tốt về tớ.'],
    o: 'nha',
    vang: [
      ['ron', 'Anh để bánh ở cửa gác, quay lại thì chỉ còn cái đĩa.'],
      ['ginny', 'Đĩa sạch bóng. Nó rửa đĩa còn kỹ hơn anh.'],
      ['ron', 'Vậy là nó sẽ nói tốt cho anh chứ?'],
      ['ginny', 'Nó gõ ống nước cả đêm. Em nghĩ là nó đang kể tội.'],
    ],
    canh: [
      ['ron', 'Em để bánh ở cửa gác, quay lại thì chỉ còn cái đĩa.'],
      ['percy', 'Đĩa sạch bóng. Nó rửa đĩa còn kỹ hơn em.'],
      ['ron', 'Vậy là nó nói tốt cho em rồi chứ?'],
      ['percy', 'Nó gõ ống nước cả đêm. Anh nghĩ là nó đang kể tội.'],
    ],
  },
  {
    say: [
      'molly',
      'Cô Mai dặn phải dọn sạch trước Tết, ba ngày Tết không được quét kẻo mất lộc. Cháu quét giúp bác năm chỗ bụi ngoài sân nhé.',
    ],
    o: 'nha',
    canh: [
      ['arthur', 'Molly này, nhà kho của anh thì khỏi dọn nhé.'],
      ['molly', 'Trong đó có bốn mươi cái phích cắm.'],
      ['arthur', 'Bốn mươi hai. Lộc cả đấy em ạ.'],
      ['molly', 'Thôi được. Nhưng qua mùng 7 là em quét.'],
    ],
  },
  {
    say: [
      'arthur',
      'Nồi bánh chưng phải lót rơm mới cho khỏi cháy đáy. Cháu gặt năm luống, giống nào cũng được, bác xin phần rơm.',
    ],
    o: 'ruong',
    vang: [
      ['arthur', 'Cô Mai kể Tết người ta bỏ tiền vào phong bao đỏ rồi tặng lại cho nhau.'],
      ['fred', 'Tặng tiền? Rồi người kia tặng lại tiền?'],
      ['arthur', 'Đúng thế! Chẳng ai lời đồng nào mà ai cũng vui. Tuyệt vời!'],
      ['fred', 'Bố đừng viết cho Percy. Anh ấy sẽ đòi biên lai.'],
    ],
    canh: [
      ['arthur', 'Cô Mai kể Tết người ta bỏ tiền vào phong bao đỏ rồi tặng lại cho nhau.'],
      ['fred', 'Tặng tiền? Rồi người kia tặng lại tiền?'],
      ['arthur', 'Đúng thế! Chẳng ai lời đồng nào mà ai cũng vui. Tuyệt vời!'],
      ['george', 'Bố đừng kể với Percy. Anh ấy sẽ đòi biên lai.'],
    ],
  },
  {
    thu: {
      tu: 'Cụ Aberforth',
      ten: 'Thư buộc vào sừng dê',
      loi: ['Nghe nói nhà các người ăn Tết năm Mùi. Mùi là dê. Tôi có dê.', 'Trông hộ nó hai tuần. Đừng cho ăn rèm.'],
    },
    say: ['ginny', 'Con dê đang gặm chồng lá dong cô Mai gửi! Cậu xua nó ba lần giúp tớ, tớ giữ rổ lá.'],
    o: 'bo',
    vang: [
      ['ginny', 'Còn được nửa chồng lá. Với một góc rèm phòng khách.'],
      ['ron', 'Nó vừa nhìn anh như nhìn một cái rèm nữa ấy.'],
      ['ginny', 'Nó vừa nhả ra cái gì kìa anh.'],
      ['ron', 'Phong bao đỏ. Còn mới nguyên, hơi ướt.'],
    ],
    canh: [
      ['ginny', 'Còn được nửa chồng lá. Với một góc rèm phòng khách.'],
      ['charlie', 'Nó giống con Rồng Lưng Gờ hồi bé. Dễ thương mà chẳng nghe lời ai.'],
      ['ginny', 'Nó vừa nhả ra cái gì kìa anh.'],
      ['charlie', 'Phong bao đỏ. Còn mới nguyên, hơi ướt.'],
    ],
  },
  {
    thu: {
      tu: 'Cô Mai',
      ten: 'Cách gói bánh chưng',
      loi: [
        'Xếp lá cho vuông, một lớp nếp, một lớp đậu, thêm một lớp nếp, rồi buộc lạt. Nhà mình không có nếp thì lấy lúa mì cũng được, bà em bảo bánh ngon là ở người gói.',
        'Lần đầu em gói, cái bánh tròn như quả bóng. Cả nhà vẫn ăn hết.',
      ],
    },
    say: ['hermione', 'Tớ đọc kỹ rồi, bốn bước thôi. Một mẻ ba cái, cần 6 bó lúa mì với 4 rổ đậu.'],
    o: 'lo',
    canh: [
      ['hermione', 'Bánh của tớ vuông đúng bốn góc. Tớ đo bằng thước.'],
      ['ron', 'Bánh của tớ có năm góc.'],
      ['hermione', 'Sao gói lá vuông mà ra năm góc được?'],
      ['ron', 'Có góc nó mọc thêm lúc tớ quay đi.'],
    ],
  },
  {
    say: [
      'molly',
      'Bánh phải nấu tám tiếng. Đêm nay cả nhà ngồi canh nồi, lửa nhỏ thì cháu thêm củi, bánh chín thì gọi bác vớt nhé.',
    ],
    o: 'lo',
    dem: true,
    vang: [
      ['molly', 'Lò sưởi vừa bừng lửa xanh. Ai gửi gì sang thế này?'],
      ['arthur', 'Mẹ cô Mai ở Hà Nội. Một hũ dưa hành, với một mảnh giấy.'],
      ['ginny', '"Ở đâu có người canh nồi bánh cùng con, ở đó là nhà."'],
      ['molly', 'Gửi ngay hũ dưa với cái bánh đầu tiên sang Ai Cập cho em. Bill sẽ mang tới tận nơi.'],
      ['fred', 'Nửa đêm rồi! Ron, châm ngòi!'],
      ['ron', 'Chúc mừng năm mới cả nhà!'],
    ],
    canh: [
      ['molly', 'Lò sưởi vừa bừng lửa xanh. Ai gửi gì sang thế này?'],
      ['bill', 'Mẹ cô Mai ở Hà Nội. Một hũ dưa hành, với một mảnh giấy.'],
      ['ginny', '"Ở đâu có người canh nồi bánh cùng con, ở đó là nhà."'],
      ['molly', 'Bill, con gửi hũ dưa với cái bánh đầu tiên sang Ai Cập ngay cho mẹ.'],
      ['fred', 'Nửa đêm rồi! George, châm ngòi!'],
      ['george', 'Chúc mừng năm mới cả nhà!'],
    ],
    phao: true,
  },
  {
    say: [
      'luna',
      'Cô Mai viết là người đầu tiên bước vào nhà ngày mùng 1 mang vận may tới. Cậu sang xông đất một trại bạn đi, nhớ bước chân phải trước.',
    ],
    thay: [
      'luna',
      'Cô Mai viết là mùng 1 phải có người tới xông đất. Tớ tới đây rồi, đi lùi vào cho khỏi rơi vận may cũ. Có hai ổ bánh đãi khách thì càng tốt.',
    ],
    o: 'nha',
    canh: [
      ['luna', 'Chúc mừng năm mới. Tớ đi lùi từ nhà tớ sang đây.'],
      ['ron', 'Đi lùi? Cả hai cây số?'],
      ['luna', 'Ừ, để thấy năm cũ xa dần. Đẹp lắm.'],
      ['ron', 'Cậu giẫm lên con dê rồi kìa.'],
    ],
  },
  {
    say: ['ginny', 'Mâm ngũ quả cần năm thứ khác nhau. Vườn mình có gì bày nấy, cô Mai bảo thế là đúng kiểu rồi.'],
    o: 'ban',
    vang: [
      ['arthur', 'Mùng 2, bố lì xì cả nhà đây. Phong bao đỏ hẳn hoi nhé.'],
      ['fred', 'Bố ơi, trong này là cái phích cắm điện.'],
      ['arthur', 'Cái đẹp nhất trong bộ. Quý hơn vàng đấy con.'],
      ['ron', 'Của anh Fred ba chân, của em có hai. Em được ít hơn.'],
    ],
    canh: [
      ['arthur', 'Mùng 2, bố lì xì cả nhà đây. Phong bao đỏ hẳn hoi nhé.'],
      ['george', 'Bố ơi, trong này là cái phích cắm điện.'],
      ['arthur', 'Cái đẹp nhất trong bộ. Quý hơn vàng đấy con.'],
      ['fred', 'Của em có hai chân. Của anh ba chân. Em được ít hơn.'],
    ],
  },
  {
    say: ['ginny', 'Câu đối đỏ phải viết một hơi, không được nhấc đũa. Cậu vẽ giúp tớ hai nét, tớ đọc thần chú.'],
    o: 'nha',
    canh: [
      ['ginny', '"Tết vui, nhà ấm." Viết xong rồi, đẹp không?'],
      ['ron', 'Chữ của em bò ra khỏi giấy rồi. Chữ T đang leo tường.'],
      ['ginny', 'Em viết nó vui quá mà. Bắt nó lại đi!'],
      ['ron', 'Nó chui vào ống khói mất rồi. Thôi, cứ coi như Tết lên nóc nhà.'],
    ],
  },
  {
    say: ['fred', 'Cô Mai bảo mùng 4 đi hái lộc. Bọn anh treo ba phong bao lên cây nêu, hái đủ ba cái nhé.'],
    o: 'ruong',
    vang: [
      ['fred', 'Cái thứ ba có bùa kêu be be đấy, mở chưa?'],
      ['ron', 'Mở rồi. Con dê tưởng ai gọi nó, chạy tới liền.'],
      ['fred', 'Thế nó đâu?'],
      ['ron', 'Đang ăn cái phong bao.'],
    ],
    canh: [
      ['fred', 'Cái thứ ba có bùa kêu be be đấy, mở chưa?'],
      ['george', 'Mở rồi. Con dê tưởng ai gọi nó, chạy tới liền.'],
      ['fred', 'Thế nó đâu?'],
      ['george', 'Đang ăn cái phong bao.'],
    ],
  },
  {
    say: ['arthur', 'Phải có một tấm ảnh gửi cho cô Mai. Cháu chụp một tấm có cây nêu nhé, bác đứng nghiêm rồi đây.'],
    thay: [
      'arthur',
      'Máy ảnh của bác còn đang tháo tung. Cháu bày thêm một món trong sân cho vui mắt, bác vẽ lại gửi cô Mai.',
    ],
    o: 'ruong',
    vang: [
      ['arthur', 'Mọi người cười lên! Ron, nuốt hết bánh đã con.'],
      ['ron', 'Con đang cười mà bố.'],
      ['molly', 'Sao trong ảnh nhà mình thừa ra một người?'],
      ['arthur', 'Con dê đấy em. Nó đứng bằng hai chân sau, đội mũ của anh.'],
    ],
    canh: [
      ['arthur', 'Mọi người cười lên! Percy, bỏ quyển sổ xuống.'],
      ['percy', 'Con đang ghi giờ chụp.'],
      ['molly', 'Sao trong ảnh nhà mình thừa ra một người?'],
      ['arthur', 'Con dê đấy em. Nó đứng bằng hai chân sau, đội mũ của anh.'],
    ],
    ve: {
      vang: [
        ['arthur', 'Cả nhà đứng yên, bố vẽ sắp xong rồi! Ron, nuốt hết bánh đã con.'],
        ['ron', 'Con đứng yên mà. Chỉ có cái miệng đang bận thôi.'],
        ['molly', 'Sao trong tranh nhà mình thừa ra một người?'],
        ['arthur', 'Con dê đấy em. Nó đứng bằng hai chân sau, đội mũ của anh.'],
      ],
      canh: [
        ['arthur', 'Cả nhà đứng yên, bố vẽ sắp xong rồi! Percy, bỏ quyển sổ xuống.'],
        ['percy', 'Con đang ghi giờ vẽ.'],
        ['molly', 'Sao trong tranh nhà mình thừa ra một người?'],
        ['arthur', 'Con dê đấy em. Nó đứng bằng hai chân sau, đội mũ của anh.'],
      ],
    },
  },
  {
    thu: {
      tu: 'Cô Mai',
      ten: 'Thư mùng 6',
      loi: [
        'Bill mang bánh với hũ dưa của mẹ em tới tận cửa hầm. Hai anh em ăn Tết dưới một bức tượng mèo, vui lắm.',
        'Mai Khóa Cảng của em mở, chỉ ghé qua nhà mình đúng một phút lúc rạng sáng. Mọi người cứ ngủ, em không gõ cửa đâu.',
      ],
    },
    say: [
      'hermione',
      'Mẹ cô Mai gửi công thức chè. Ba bình sữa là nấu được một nồi, mình mang sang cho mấy cụ trong làng.',
    ],
    o: 'lo',
    canh: [
      ['hermione', 'Các cụ khen ngon. Có cụ xin thêm bát thứ tư.'],
      ['ron', 'Đó là tớ.'],
      ['hermione', 'Cậu có phải người trong làng đâu!'],
      ['ron', 'Hôm nay ai cũng là người trong làng mà.'],
    ],
  },
  {
    say: ['molly', 'Mùng 7 rồi, hạ nêu thôi. Để hai cái bánh chưng ra bậc thềm nhé, có người sắp đi ngang qua đấy.'],
    o: 'nha',
    sang: true,
    vang: [
      ['ginny', 'Mẹ ơi, bánh trên bậc thềm biến mất rồi! Có một cành đào để lại.'],
      ['arthur', '"Cảm ơn cả nhà. Sang năm em mang lá dong sang, nhớ nhốt con dê. Mai."'],
      ['molly', 'Cô ấy tới mà không gọi ai dậy. Em còn chưa kịp ôm một cái.'],
      ['arthur', 'Sang năm mình để đèn cả đêm nhé em.'],
      ['molly', 'Để đèn, với để phần một cái ghế.'],
    ],
    canh: [
      ['ginny', 'Mẹ ơi, bánh trên bậc thềm biến mất rồi! Có một cành đào để lại.'],
      ['bill', '"Cảm ơn cả nhà. Sang năm em mang lá dong sang, nhớ nhốt con dê. Mai."'],
      ['molly', 'Cô ấy tới mà không gọi ai dậy. Mẹ còn chưa kịp ôm một cái.'],
      ['arthur', 'Sang năm mình để đèn cả đêm nhé em.'],
      ['molly', 'Để đèn, với để phần một cái ghế.'],
    ],
  },
];

/** Mười hai mẩu chuyện quanh nồi bánh, mỗi lần ghé tiếp củi nghe một mẩu. Hết vòng thì nghe lại từ đầu. */
export const CHUYEN_NOI = [
  ['arthur', 'Hồi bác cưới, trời mưa to, bánh cưới trôi ra tận ao. Hai bác vớt lên ăn vẫn ngọt.'],
  ['ron', 'Hồi bé em sợ nhện, anh Fred bảo nó sợ em hơn. Em ngồi canh nó cả buổi, chẳng thấy nó sợ gì.'],
  [
    'molly',
    'Đêm nào trong nhà cũng đủ chín cái kim thì bác ngủ ngon. Hôm nay bác ngủ được rồi, mà lại không muốn ngủ.',
  ],
  ['bill', 'Có lần anh mở một cửa mộ, bên trong chỉ có mảnh giấy ghi "đi ăn trưa". Ghi từ ba nghìn năm trước.'],
  ['hermione', 'Tết đầu tiên cô Mai ở xa, cô gói bánh bằng giấy da. Cô bảo dở kinh khủng, mà cô ăn hết.'],
  ['fred', 'Cái nồi này từng là vạc độc dược của bọn anh. Đùa thôi. Chắc là đùa.'],
  ['george', 'Anh với Fred từng đổi tên cho nhau cả tuần. Mẹ biết ngay từ bữa sáng đầu tiên, mẹ chỉ không nói.'],
  ['ginny', 'Em tập bay lúc cả nhà ngủ, từ hồi sáu tuổi. Người duy nhất bắt gặp là bố, và bố giả vờ ngắm sao.'],
  [
    'percy',
    'Tôi có ghi lại các lần cả nhà cùng thức khuya. Lần này là lần thứ mười bảy, và là lần đầu tôi không khó chịu.',
  ],
  ['charlie', 'Rồng mẹ ấp trứng cũng phải canh lửa như thế này. Khác cái là nó tự thổi.'],
  ['luna', 'Mẹ tớ bảo hơi nước bay lên là lời nhắn của nồi. Nồi này đang nói: từ từ thôi.'],
  ['hagrid', 'Bác mang bánh đá sang góp. Các cháu cứ thả vào nồi, nấu tám tiếng chắc nó mềm.'],
];
/** Lời chúc trong phong bao; thỉnh thoảng là trò của Fred và George. */
export const LOI_BAO = [
  'Năm mới đất luôn đủ nước.',
  'Chúc ruộng chín đúng lúc bạn vừa tới.',
  'Lộc của cả năm nằm trong tay áo.',
  'Bánh của bạn sẽ không cháy. Phần lớn là không.',
  'Chúc cú nhà bạn không đưa nhầm thư.',
  'Phong bao này do Fred gói. Nó vừa hắt xì.',
  'Năm nay gặp ít thần lùn hơn năm ngoái.',
  'Phong bao này do George gói. Bên trong là lời xin lỗi vì cái trước.',
  'Chúc nhà lúc nào cũng thừa một cái ghế cho khách.',
  'Ăn no, ngủ kỹ, mùa về đủ kim.',
];
/** Câu nhắc khi con dê bị xua. */
export const LOI_DE = [
  'Be be! Nó nhả miếng rèm ra, miễn cưỡng lắm.',
  'Nó nhìn bạn, nhai thêm một cái rồi mới chịu đi.',
  'Nó bỏ đi, mang theo một chiếc tất của Ron.',
  'Nó cúi chào rồi quay lại gặm chỗ khác.',
];
export { THIEP_TET } from './lichtet.js';
