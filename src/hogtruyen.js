// Chương năm "Con cú lạc": chữ của làng Hogsmeade. Chỉ có chữ, không có luật; luật ở hogluat.js, cảnh ở hogcanh.js.
// Bà Rosmerta chỉ là tiếng nói sau quầy, bóng sau cửa kính và thư. Dì Muriel với Gabrielle chỉ có thư. Mỗi câu thoại
// tối đa hai câu ngắn, giống chuyen.js.
// say: lời nhờ. tin: dòng tin sau khi xong. o: nơi diễn (trai, pho). ai: người đứng trong cảnh. canh: [[ai, câu]...].
// o2, ai2, canh2: phần hai, chỉ chặng đầu có.
export const NGUOI_HOG = {
  rosmerta: { ten: 'Bà Rosmerta' },
  muriel: { ten: 'Dì Muriel', gioi: 'Bà dì khó tính nhất họ. Chê thứ gì là dùng hết thứ đó.' },
  gabrielle: { ten: 'Gabrielle', gioi: 'Em gái của Fleur, mười một tuổi, đang học nấu ăn bằng cách nếm trước.' },
};

/** Lá thư con cú mang tới, đọc lúc mở chương. */
export const THU_MO = {
  ten: 'Thư của bà Rosmerta',
  loi: [
    'Molly thân mến, tôi là Rosmerta ở quán Ba Cây Chổi, làng Hogsmeade đây. Tàu giờ chỉ chạy cuối tuần, người ta đặt hàng qua cú từ Hẻm Xéo, tiệm trong làng đóng cửa dần. Tuần rồi tới lượt ông giao hàng của tôi xin nghỉ.',
    'Nhà bà có trại, bà gửi giúp tôi ít lúa mì với bánh mì được không? Thư trước chắc bà bận nên chưa trả lời, tôi không trách đâu. Lò sưởi của làng vẫn đỏ lửa, bà sang lúc nào cũng được.',
  ],
};

export const LOI5 = {
  cu: {
    ten: 'Con cú lạc',
    say: 'Bà Rosmerta là bạn cũ của bác, mà quán bà ấy hết cả bánh mời khách rồi. Cháu góp giúp bác 30 bó lúa mì với 8 ổ bánh mì nhé. Đủ là mình theo lò sưởi sang Hogsmeade.',
    tin: 'Lò sưởi đã thông sang làng Hogsmeade.',
    o: 'trai',
    ai: ['molly', 'arthur', 'ron'],
    canh: [
      ['molly', 'Con cú ăn hết nửa ổ bánh rồi mà vẫn chưa chịu bay về.'],
      ['arthur', 'Nó có biết đường đâu mà về, mình ơi. Nó lạc ba ngày mới tới được đây.'],
      ['ron', 'Cú đưa thư mà cũng lạc ạ? Vậy hồi đó con lạc là chuyện thường.'],
      ['molly', 'Hồi đi học, em với Rosmerta ngồi chung một bàn. Vậy mà ba năm nay bà ấy chẳng viết chữ nào.'],
      ['arthur', 'Giờ thì viết rồi đấy. Chữ hơi nhòe, tại con cú nằm đè lên.'],
      ['molly', 'Đủ lúa, đủ bánh rồi. Arthur, sao anh lại đội mũ?'],
      ['arthur', 'Anh tiễn em ra lò sưởi. Đội mũ cho trang trọng.'],
      ['molly', 'Percy chờ sẵn ngoài đó rồi. Nó bắt xếp hàng, dù chỉ có ba người đi.'],
      ['ron', 'Mẹ ơi, con cú trèo vào giỏ bánh rồi. Chắc nó xin đi nhờ về.'],
    ],
    o2: 'pho',
    ai2: ['molly', 'percy'],
    canh2: [
      ['percy', 'Con đếm rồi. Bốn tiệm đóng ván, không một bóng người.'],
      ['molly', 'Hồi xưa, thứ Bảy nào ở đây cũng phải lách mới đi được.'],
      ['rosmerta', 'Ai đứng ngoài đó thì vào đi! Cửa không khóa, nó chỉ hơi dỗi thôi.'],
      ['molly', 'Rosmerta! Bà vẫn nói vọng từ sau quầy ra như thế à?'],
      ['rosmerta', 'Molly đấy à? Chờ chút, tôi mà bước ra là nồi trào mất!'],
      ['percy', 'Thưa bác, hàng của bác đây ạ. Ba mươi bó lúa, tám ổ bánh, một con cú.'],
      ['rosmerta', 'Ôi, con cú! Bác cứ tưởng nó bỏ nghề rồi.'],
      ['percy', 'Nó lạc ạ. Đúng luật thì cú phải hỏi đường ở bưu cục làng.'],
      ['rosmerta', 'Bưu cục bên kia đường ấy hả? Ba năm nay có ai mở cửa đâu cháu.'],
      ['percy', 'Ba năm? Thế thư của cả làng đi đâu ạ?'],
      ['rosmerta', 'Có đi đâu đâu. Vẫn nằm cả trong đó.'],
      ['molly', 'Percy, con ngó gì qua khe ván thế?'],
      ['percy', 'Mẹ ơi. Trong đó có mấy chục đôi mắt đang nhìn con.'],
    ],
  },
  buucuc: {
    ten: 'Bưu cục bỏ không',
    say: 'Bưu cục bỏ không ba năm, trái mười một điều luật. Tôi cần 30 bó lúa mì lót ổ với 12 quả trứng cho cú ăn. Rồi bạn sang làng xếp giúp tôi 12 lá thư kẹt nhé.',
    tin: 'Bưu cục cú mở cửa lại, bên trong có thư đang chờ người trả lời.',
    o: 'pho',
    ai: ['percy', 'ginny', 'hermione'],
    canh: [
      ['percy', 'Thư chất tới trần. Không theo vần, không theo ngày, không theo cái gì cả.'],
      ['ginny', 'Có một ngăn đề là "Để mai tính" này anh.'],
      ['percy', 'Anh thấy rồi. Ngăn đó đầy nhất.'],
      ['hermione', 'Có ba mươi hai con cú. Con nào cũng gầy, mà con nào cũng đậu đúng chỗ của nó.'],
      ['ginny', 'Ba năm nay chúng nó chờ có người bảo bay đi đâu.'],
      ['percy', 'Vậy thì anh bảo. Nhưng phải ăn sáng trước đã, xếp hàng theo chiều cao.'],
      ['ginny', 'Con to nhất ăn trứng xong đang dụi đầu vào tai anh kìa.'],
      ['percy', 'Nó đang báo cáo.'],
      ['hermione', 'Mười hai lá cậu xếp thẳng tắp luôn. Tớ kiểm lại hai lượt rồi.'],
      ['percy', 'Theo vần, theo ngày, rồi theo màu mực. Đẹp quá.'],
      ['ginny', 'Anh khóc đấy à?'],
      ['percy', 'Bụi thôi. Bụi ba năm.'],
    ],
  },
  ket: {
    ten: 'Thư kẹt ba năm',
    say: 'Thư trễ ba năm thì phải tới xin lỗi từng nhà. Cho tôi 14 bình sữa với 6 cái bánh bí để mời người nhận. Phần bạn, trả lời giúp tôi đủ 2 lá thư nhé.',
    tin: 'Một lá thư trễ ba năm đã tới đúng tay người nhận.',
    o: 'trai',
    ai: ['percy', 'molly', 'arthur'],
    canh: [
      ['percy', 'Mẹ ơi. Có một lá gửi cho mẹ, trễ ba năm.'],
      ['molly', 'Cho mẹ à? Ai gửi thế con?'],
      ['percy', 'Bác Rosmerta ạ. Con chưa đọc, luật không cho.'],
      ['molly', '"Molly, thứ Bảy này sang tôi chơi nhé. Tôi để phần bà cái bàn cạnh cửa sổ."'],
      ['arthur', 'Mình ơi?'],
      ['molly', 'Em cứ tưởng bà ấy quên em rồi, Arthur ạ. Em giận mất ba năm.'],
      ['arthur', 'Còn bà ấy thì tưởng em bận, nên không dám nhắc.'],
      ['percy', 'Không phải lỗi của ai đâu mẹ. Nó nằm ở ngăn thứ tư, dưới một cái tổ chim.'],
      ['molly', 'Thứ Bảy này… là thứ Bảy nào hả con?'],
      ['percy', 'Trong thư không ghi ngày. Theo luật thì thứ Bảy nào cũng còn hiệu lực.'],
      ['molly', 'Lấy cho mẹ cái khăn choàng. Cái đẹp ấy.'],
      ['arthur', 'Em sang bây giờ luôn à?'],
      ['molly', 'Người ta chờ ba năm rồi. Ai lại bắt chờ thêm.'],
      ['percy', 'Con xin ghi vào sổ: thư trễ ba năm, trả lời trong bốn phút.'],
    ],
  },
  quan: {
    ten: 'Quán chỉ còn một món',
    say: 'Quán của bà Rosmerta giờ có mỗi một món, mà món đó là khoai luộc. Cháu góp 8 bát súp củ nhảy với 6 bình nước mận bay, rồi khuấy vạc giúp bác một lượt nhé. Còn lại để hai bác lo.',
    tin: 'Thực đơn quán Ba Cây Chổi dài thêm hai dòng.',
    o: 'pho',
    ai: ['molly', 'ron', 'harry'],
    canh: [
      ['rosmerta', 'Món hôm nay là khoai luộc. Món hôm qua cũng là khoai luộc.'],
      ['ron', 'Thế còn ngày mai ạ?'],
      ['rosmerta', 'Mai khoai nghiền. Lâu lâu phải đổi món chứ cháu.'],
      ['molly', 'Rosmerta, đứng dịch ra cho tôi nấu với. Bà vẫn bỏ muối trước khi nước sôi à?'],
      ['rosmerta', 'Ba mươi năm nay có ai chê đâu!'],
      ['molly', 'Có tôi chê. Chê từ hồi hai đứa mình mười bảy tuổi.'],
      ['harry', 'Hai bác ấy cãi nhau à?'],
      ['ron', 'Không đâu. Mẹ tớ chỉ cãi kiểu đó với người mẹ quý thôi.'],
      ['rosmerta', 'Molly! Súp của bà nhảy vào túi tạp dề tôi rồi!'],
      ['molly', 'Thì bà đứng yên cho nó nhảy ra!'],
      ['harry', 'Cậu nghe không? Cả hai bác cùng cười kìa.'],
      ['ron', 'Bàn cạnh cửa sổ có tấm biển "Đã đặt". Bụi phủ dày cả đốt tay.'],
      ['harry', 'Đâu còn nữa. Có bàn tay ai vừa cất nó đi rồi.'],
    ],
  },
  tapsu: {
    ten: 'Cả nhà tập sự',
    say: 'Anh Percy bắt cả nhà tập sự đưa thư, phát cả mũ nữa! Cho tớ 8 mẻ kẹo kèn để dỗ cú, với 30 rổ đậu để dỗ tớ. Cậu trả lời đủ 5 lá thư, tính cả mấy lá trước, thì anh ấy mới cho nghỉ.',
    tin: 'Bưu cục có biển hiệu mới do Fred và George sơn.',
    o: 'pho',
    ai: ['percy', 'ron', 'fred', 'george'],
    canh: [
      ['percy', 'Nội quy tập sự có hai mươi ba điều. Điều một: không được ăn thư.'],
      ['ron', 'Sao anh lại nhìn em?'],
      ['percy', 'Điều hai: không được ăn kẹo của cú.'],
      ['ron', 'Anh vẫn đang nhìn em.'],
      ['fred', 'Báo cáo, bọn em đưa xong mười lá! Chín lá qua cửa.'],
      ['percy', 'Còn lá thứ mười?'],
      ['george', 'Qua ống khói. Cụ nhà đó khen lâu lắm mới có khách.'],
      ['ron', 'Con cú của em ăn kẹo kèn xong, bay tới đâu kêu te te tới đó. Cả phố mở cửa sổ ra xem.'],
      ['percy', 'Sáu cái cửa sổ, anh đếm rồi. Hôm qua chưa có cái nào mở.'],
      ['fred', 'Vậy là nhờ bọn em nhé. Tiện thể, bọn em tặng anh cái biển.'],
      ['george', 'Sơn còn ướt. Đọc bằng mắt thôi.'],
      ['percy', '"Bưu cục Hogsmeade. Thư phải tới đúng giờ, không thì Percy buồn."'],
      ['ron', 'Anh có gỡ xuống không?'],
      ['percy', 'Điều hai mươi bốn: biển đã treo thì không được gỡ.'],
    ],
  },
  kimpercy: {
    ten: 'Chỗ trống trên mặt đồng hồ',
    say: 'Cháu ơi, kim của Percy trỏ vào một chỗ chưa có chữ nào! Góp giúp bác 24 chùm mận bay để nhấc đồng hồ xuống xem, với 6 cái bánh táo đãi cả nhà. Cháu chụp thêm 2 tấm ảnh nhé, kẻo không ai tin bác.',
    tin: 'Kim của Percy vẫn trỏ vào chỗ trống, và không hề run.',
    o: 'trai',
    ai: ['arthur', 'molly', 'percy', 'ginny'],
    canh: [
      ['arthur', 'Anh lau rồi, gõ rồi, hỏi nhẹ nhàng cũng rồi. Nó vẫn trỏ vào chỗ trống.'],
      ['molly', 'Chỗ đó xưa nay làm gì có chữ. Hay là nó hỏng?'],
      ['arthur', 'Hỏng thì kim phải run, em ạ. Đằng này nó đứng im, chắc chắn lắm.'],
      ['ginny', 'Anh Percy, anh đang ở đâu mà đồng hồ không gọi được tên thế?'],
      ['percy', 'Anh đang đứng đây. Giữa sân, chân trái hơi ướt.'],
      ['molly', 'Hay con bỏ việc ở Bộ rồi?'],
      ['percy', 'Đâu có ạ. Ngày thường con đi làm, cuối tuần con trông bưu cục.'],
      ['arthur', 'Những hai việc cơ à? Con có mệt không?'],
      ['percy', 'Có ạ. Mà lạ lắm, sáng thứ Bảy nào con cũng dậy trước chuông.'],
      ['ginny', 'Anh ấy còn huýt sáo nữa. Cả nhà nghe thấy hết.'],
      ['percy', 'Đó là tiếng ấm nước.'],
      ['arthur', 'Vậy là đồng hồ chẳng hỏng gì cả! Nó chỉ đang thiếu một chữ.'],
      ['molly', 'Chữ gì hả anh?'],
      ['arthur', 'Anh chưa biết. Anh cứ để sẵn cây cọ với lọ sơn ở đây đã.'],
    ],
  },
  den: {
    ten: 'Đèn bưu cục',
    say: 'Tôi sắp thắp lại đèn bưu cục, lần đầu sau ba năm. Cho tôi 14 ổ bánh mì với 14 bình sữa để mời cả phố, thêm 20 bó hoa kèn để báo giờ mở cửa. Tính từ đầu tới giờ, bạn trả lời đủ 8 lá thư là tôi châm lửa.',
    tin: 'Đèn bưu cục sáng lại sau ba năm. Trên phố thoảng mùi đường cháy.',
    o: 'pho',
    ai: ['percy', 'ron', 'molly', 'luna'],
    canh: [
      ['percy', 'Sổ đã ghi, cú đã ăn, bấc đã cắt. Xin phép được châm đèn.'],
      ['ron', 'Anh xin phép ai thế?'],
      ['percy', 'Xin phép trưởng bưu cục. Hình như… đó là anh.'],
      ['molly', 'Sáng rồi! Percy, sáng rồi con ơi!'],
      ['rosmerta', 'Đèn bưu cục kìa, bà con ơi! Ra lấy thư đi!'],
      ['luna', 'Sau rèm cửa có nhiều cái bóng đang tìm giày. Họ sắp ra đấy.'],
      ['percy', 'Xin mọi người xếp một hàng! Một hàng thôi ạ!'],
      ['molly', 'Có cụ vừa nhận được thiệp sinh nhật từ ba năm trước. Cụ bảo thế là cụ trẻ lại ba tuổi.'],
      ['ron', 'Có người hỏi thư đi Romania mất mấy ngày. Anh Percy trả lời mười phút rồi chưa xong.'],
      ['rosmerta', 'Molly, bưng sữa vào giúp tôi với! Quán hết ghế rồi!'],
      ['molly', 'Hết ghế! Mấy đứa nghe chưa, quán bà ấy hết ghế!'],
      ['luna', 'Cái tiệm đóng ván đằng kia vừa nháy mắt với tớ. Có ánh đèn sau khe ván, rồi tắt.'],
      ['percy', 'Không thể nào. Theo sổ thì nhà đó không có ai ở.'],
      ['ron', 'Thế sao em ngửi thấy mùi đường cháy nhỉ?'],
    ],
  },
};

/**
 * Mười lá thư đầu. loi: thư nhờ, camon: thư cảm ơn đọc vào hôm sau, tem: con tem nhận được.
 * Ba lá đầu của mỗi người là thư kẹt, đọc riêng lá nào cũng hiểu. Từ lá thứ tư thì người viết đã nhận được ít nhất một gói hàng.
 */
export const LOI_THU = {
  m1: {
    ten: 'Đơn khiếu nại',
    loi: [
      'Gửi người trông bưu cục, nếu có ai trông. Tôi là Muriel, và tôi có mười điều cần khiếu nại. Điều thứ nhất: bánh mì tiệm gần nhà tôi cứng tới mức tôi đang dùng một ổ để chặn cửa.',
      'Nghe nói Hang Sóc nướng bánh ăn được. Gửi cho tôi ba ổ bánh mì với bốn quả táo, để tôi xem có đúng thế không. Chín điều còn lại tôi viết sau.',
    ],
    camon: [
      'Thư tôi gửi ba năm trước, hôm nay bánh mới tới. Tôi đã ăn hết, để khỏi phí thôi, đừng tưởng bở.',
      'Có một quả táo méo. Tôi đặt nó lên bậu cửa sổ rồi. Trông cũng được.',
    ],
    tem: 'Ấm trà sứt vòi',
  },
  g1: {
    ten: 'Bonjour bếp Hang Sóc',
    loi: [
      'Bonjour cả nhà! Em là Gabrielle, em gái chị Fleur, em mười một tuổi. Em gửi thư qua Hogsmeade vì nghe nói bưu cục ở đó to nhất, mà chờ mãi chưa thấy ai trả lời.',
      'Em muốn học nấu ăn để sau này nấu cho chị với gia đình mới của chị. Nhà mình cho em bốn bình sữa với bốn quả trứng nhé, em tập làm kem trứng trước. Cái đầu tiên em làm nảy được như bóng.',
    ],
    camon: [
      'Merci cả nhà! Kem trứng lần này mềm lắm, chỉ hơi đen một góc. Bố em ăn góc đó, bố bảo bố thích nhất là góc đen.',
      'Em ghi vào sổ rồi: lần sau không được vừa nấu vừa đọc thư của chị.',
    ],
    tem: 'Quả trứng đội mũ',
  },
  m2: {
    ten: 'Con mèo không phải của tôi',
    loi: [
      'Lại là Muriel. Thư trước không ai trả lời, chắc tại các người viết chữ xấu nên ngại. Gửi cho tôi hai cái bánh táo. Hai cái, vì mua một cái thì người ta tưởng tôi ăn một mình.',
      'Thêm bốn bình sữa cho con mèo. Nó không phải mèo của tôi. Nó chỉ tới lúc bốn giờ mỗi ngày, và tôi cũng chỉ tình cờ mở cửa lúc bốn giờ mỗi ngày.',
    ],
    camon: [
      'Bánh táo hơi ngọt. Tôi ăn một cái, cái kia để phần khách. Không có khách nên hôm sau tôi ăn nốt.',
      'Con mèo uống sữa xong thì lăn ra ngủ trong cái mũ đắt nhất của tôi. Tôi chưa đuổi, vì tôi đang bận.',
    ],
    tem: 'Mèo trong mũ',
  },
  g2: {
    ten: 'Không ai tin em',
    loi: [
      'Lại là em, Gabrielle đây ạ! Chị Fleur kể ở Hang Sóc có thứ kẹo biết kêu với thứ mận biết bay. Em kể lại cho cả lớp nghe, mà không ai tin em.',
      'Nhà mình gửi cho em ba mẻ kẹo kèn với bốn chùm mận bay được không ạ? Em sẽ làm một món tráng miệng rồi mang tới lớp. Em hứa đậy nắp thật chặt.',
    ],
    camon: [
      'Cả lớp tin rồi ạ! Em vừa mở nắp là cái bánh bay thẳng lên trần, kêu te te một hồi mới chịu xuống.',
      'Cô giáo bắt em lau trần nhà. Nhưng lau xong thì cô xin công thức, nên chắc cô không giận lắm đâu.',
    ],
    tem: 'Cái bánh biết bay',
  },
  m3: {
    ten: 'Viết cho khỏi quên chữ',
    loi: [
      'Muriel đây. Thư này tôi không chờ ai trả lời, tôi viết cho khỏi quên chữ thôi. Gửi cho tôi hai bát súp củ nhảy. Đồ đạc trong nhà tôi dạo này cái gì cũng đứng yên quá.',
      'Với sáu rổ đậu để rải cho lũ bồ câu trước cửa. Chúng nó ồn, tôi không ưa. Sáng nay chúng nó không tới, tôi cũng không ưa.',
    ],
    camon: [
      'Súp của các người nhảy khỏi bàn, tôi phải đuổi nó ba vòng quanh phòng khách. Ở tuổi tôi! Lâu lắm rồi tôi mới chạy như thế.',
      'Lũ bồ câu quay lại rồi, còn dắt thêm họ hàng. Các người vừa lòng chưa?',
    ],
    tem: 'Bồ câu gõ cửa',
  },
  g3: {
    ten: 'Bữa tối yên quá',
    loi: [
      'Bonjour cả nhà! Dạo này bữa tối nhà em yên lắm. Mẹ em cứ quen tay bày thừa một cái đĩa ở chỗ chị Fleur.',
      'Chị viết là ở Hang Sóc phải hét lên mới xin được lọ muối. Cho em hai cái bánh bí để em nếm rồi đoán công thức nhé. Thêm sáu bó hoa kèn nữa, để bàn ăn nhà em đỡ yên.',
    ],
    camon: [
      'Hoa kèn thổi to tới mức bố em phải hét lên mới xin được lọ muối! Mẹ em cười mãi, lâu rồi em mới nghe mẹ cười to thế.',
      'Bánh bí thì em đoán ra bí, lúa mì với sữa, còn một thứ nữa em chịu. Em viết thư hỏi chị, chị bảo thứ đó là đông người.',
    ],
    tem: 'Lọ muối đi lạc',
  },
  m4: {
    ten: 'Lũ trẻ dưới cửa sổ',
    loi: [
      'Dạo này thư của tôi có người trả lời. Phiền thật, sáng nào tôi cũng phải ra cửa sổ ngóng cú. Lần này gửi cho tôi hai cái bánh bí, đừng nướng già quá.',
      'Thêm hai mẻ kẹo kèn cho lũ trẻ hàng xóm. Chiều nào chúng nó cũng thổi inh ỏi dưới cửa sổ nhà tôi. Hết kẹo thì chúng nó không tới nữa, nên gửi cho nhanh vào.',
    ],
    camon: [
      'Lũ trẻ phong tôi làm nhạc trưởng. Tôi gõ gậy xuống sàn bảo chúng nó im, thế mà chúng nó tưởng tôi bắt nhịp.',
      'Giờ chiều nào cũng tập, đúng năm giờ. Tôi đã phàn nàn rồi. Tôi phàn nàn là năm giờ thì muộn quá.',
    ],
    tem: 'Cây gậy bắt nhịp',
  },
  g4: {
    ten: 'Nhà hàng một bàn',
    loi: [
      'Em mở nhà hàng ở trong bếp rồi ạ! Nhà hàng có một bàn với ba lượt khách, lượt nào cũng là bà em.',
      'Hôm nay em làm món bánh của riêng em. Nhà mình cho em sáu quả táo với ba bình nước mận bay để mời khách nhé. Em sẽ dặn bà uống từng ngụm nhỏ thôi.',
    ],
    camon: [
      'Em lỡ tay úp ngược cái bánh! Táo nằm hết lên trên, vàng óng, bà bảo từ nay cứ úp ngược mà làm.',
      'Bà uống hơi nhanh nên phải ăn tráng miệng ở gần trần nhà. Lúc xuống, bà đặt bàn luôn cho tuần sau. Merci cả nhà!',
    ],
    tem: 'Bánh táo úp ngược',
  },
  m5: {
    ten: 'Sáu cái tách',
    loi: [
      'Chủ nhật này nhà tôi có khách. Không phải tôi thích khách, chỉ là bộ tách có sáu cái, năm cái kia để không thì bám bụi.',
      'Gửi cho tôi ba cái bánh táo, hai bình nước mận bay với sáu quả trứng. Đứa nào uống xong mà bay lên trần thì tự xuống, tôi không bắc thang đâu. Thang tôi để sẵn sau cửa.',
    ],
    camon: [
      'Khách tới đủ. Ồn, vụn bánh đầy thảm, còn làm vỡ một cái tách. Chủ nhật tuần sau chúng nó lại tới, tôi mua tách mới rồi.',
      'Tôi đang cho gửi cái ghế bành của tôi sang Hang Sóc. Hôm nào tôi ghé thì phải có chỗ ngồi cho ra hồn. Đừng để ai ngồi vào đó, trừ lúc cháu mệt.',
    ],
    tem: 'Hai tách trà',
  },
  g5: {
    ten: 'Cái bánh nghiêng',
    loi: [
      'Em nghĩ ra một cái bánh để tặng gia đình mới của chị Fleur! Nó có ba tầng, và nó nghiêng. Nghiêng là em cố ý đấy ạ.',
      'Nhà mình cho em hai cái bánh táo để làm tầng dưới, sáu bình sữa để đánh kem, với ba mẻ kẹo kèn rắc lên trên nhé. Chị bảo ở Hang Sóc cái gì cũng nghiêng mà vẫn đứng được.',
    ],
    camon: [
      'Cái bánh đứng được từ trưa tới tối luôn ạ! Em đặt tên nó là bánh Hang Sóc. Công thức em chép ở mặt sau, nhờ mọi người đưa bác Molly giúp em.',
      'Em đang dán một cái đèn giấy để gửi sang. Bà em bảo treo đèn trước cửa thì người ở xa biết đường mà tới. Merci cả nhà! Gabrielle, đầu bếp.',
    ],
    tem: 'Đèn giấy trước cửa',
  },
};

/**
 * Chạm vào từng nơi trên phố. dong: thấy gì khi còn đóng. ten của bốn tiệm đóng ván là phần chữ còn đọc được trên biển.
 */
export const TIEM = {
  bacaychoi: {
    ten: 'Quán Ba Cây Chổi',
    loi: [
      'Vào đi cháu! Khỏi lau chân, cái sàn nó quen rồi.',
      'Bác đang dở tay sau quầy. Cháu cứ ngồi, ghế nào không kêu là ghế tốt.',
      'Hôm có tàu thì quán đông. Hôm không có tàu thì bác nói chuyện với cái lò.',
      'Bia bơ còn nóng đấy. Thổi ba cái rồi hẵng uống nhé.',
      'Cháu nhắn Molly giùm bác: muối thì bỏ lúc nào chẳng được. Bà ấy khắc hiểu.',
      'Ba cây chổi trên biển thì có hai cây bay được. Đừng hỏi bác cây nào.',
    ],
  },
  buucuc: {
    ten: 'Bưu cục cú',
    dong: 'Cửa đóng ván, thư chất tới trần. Trong bóng tối có rất nhiều đôi mắt tròn.',
    loi: [
      'Thư gửi trước năm giờ thì bay trong ngày. Gửi sau năm giờ thì vẫn bay, nhưng tôi sẽ thở dài.',
      'Ngăn "Để mai tính" đã bị bãi bỏ. Tôi tự tay ký.',
      'Xin đừng đặt tên cho cú. Có người gọi con số mười bốn là Bông, giờ nó đòi ăn trước.',
      'Hôm nay có ba người tới gửi thư, một người vào trú gió. Tôi ghi sổ cả bốn.',
      'Tem thì dán ở góc phải, phía trên. Đời cũng cần vài thứ chắc chắn.',
      'Tôi vừa cười với một con cú. Mong bạn đừng kể lại.',
    ],
  },
  tiem1: {
    ten: 'Công t… Mật',
    loi: [
      'Ván đóng kín, mà ghé sát khe cửa vẫn còn thơm mùi đường.',
      'Trên kính có dòng chữ viết bằng ngón tay: "Mai mở cửa nhé".',
    ],
  },
  tiem2: {
    ten: 'Tiệm Giỡn …',
    loi: [
      'Tay nắm cửa là một con gà cao su. Bóp vào, nó kêu nghe buồn lắm.',
      'Trên ván có tờ giấy: "Đóng cửa rồi. Lần này không đùa."',
    ],
  },
  tiem3: {
    ten: 'Sách c… và mới',
    loi: [
      'Nhìn qua khe ván thấy một cái thang tựa vào kệ trống.',
      'Còn sót một cuốn sách trên bậu cửa sổ. Hình như nó đang ngáy.',
    ],
  },
  tiem4: {
    ten: 'Áo chùng …ẻ Vui',
    loi: [
      'Hình nộm trong tủ kính vẫn giơ tay chào. Áo của nó phai hết màu rồi.',
      'Có một chiếc tất kẻ sọc kẹt ở khe cửa. Chắc nó định trốn ra ngoài.',
    ],
  },
  lo: { ten: 'Lò sưởi của làng', loi: 'Lửa xanh vẫn cháy đều. Bước vào là về tới Hang Sóc.' },
};
