// Lời kể của bảy con vật lạ: ba cảnh mỗi con, câu nói khi cho ăn và khi vuốt. Mỗi câu thoại tối đa hai câu ngắn.
// o: chỗ đứng (xem G.goc trong main.js). lam: lúc nào thì con vật làm gì, tính theo thứ tự câu thoại (0 là trước câu
// đầu).
export const TRUYEN = {
  arnold: {
    ta: 'Cục bông tím Fred và George làm ra ở phòng thí nghiệm trên gác. Vui thì nó rừ rừ, buồn ngủ thì nó lăn.',
    canh: [
      {
        ten: 'Cục bông trong túi áo',
        o: 'nha',
        lam: { 1: 'nay' },
        loi: [
          ['ginny', 'Anh Fred, cái gì đang rừ rừ trong túi áo em thế?'],
          ['fred', 'Hàng mẫu của bọn anh đấy. Lùng nhùng tí hon, màu tím.'],
          ['george', 'Chỉ còn mỗi màu này. Màu kia nó... nổ rồi.'],
          ['ginny', 'Em đặt tên nó là Arnold. Từ giờ nó ở với em.'],
        ],
      },
      {
        ten: 'Cuộn len biết thở',
        o: 'lo',
        lam: { 2: 'nay' },
        loi: [
          ['ginny', 'Mẹ ơi, Arnold trốn đâu từ sáng tới giờ.'],
          ['molly', 'Rổ len của mẹ có một cuộn biết thở đây này.'],
          ['ron', 'Con vừa lấy cuộn đó lau mũi xong.'],
          ['ginny', 'Anh Ron!'],
        ],
      },
      {
        ten: 'Một đêm ngủ ngon',
        o: 'song',
        dem: 1,
        het: 'tim',
        lam: { 3: 'nay' },
        loi: [
          ['harry', 'Tối qua tớ ngủ một mạch tới sáng. Lâu lắm rồi mới vậy.'],
          ['ginny', 'Tớ để Arnold bên gối cậu đấy. Nó rừ rừ cả đêm.'],
          ['harry', 'Thế nó có ngủ được không?'],
          ['ginny', 'Nó ngủ trước cậu. Tớ đứng ngoài cửa nghe mà.'],
        ],
      },
    ],
    an: [
      'Arnold nuốt chửng ổ bánh rồi lăn một vòng.',
      'Arnold ăn xong thì tròn hơn một chút.',
      'Vụn bánh dính đầy lông. Arnold để dành đấy.',
    ],
    vuot: ['Arnold rừ rừ. Ấm cả bàn tay.', 'Arnold nảy lên một cái, hai cái.', 'Arnold dụi vào ống quần cháu.'],
  },
  nauy: {
    ta: 'Nở ra từ quả trứng bác Hagrid ủ trong lò bánh. Đúng là gà thật, chỉ có vảy và hay khè.',
    canh: [
      {
        ten: 'Chỗ ở mới của Na Uy',
        o: 'bo',
        lam: { 1: 'khe' },
        loi: [
          ['hagrid', 'Cho Na Uy ở nhờ nhé. Chòi của bác bằng gỗ, nó lại hay khè.'],
          ['charlie', 'Bác Hagrid, nhà ở đây cũng bằng gỗ mà.'],
          ['hagrid', 'Nhưng ở đây có gà Dậu. Nó cần có bạn.'],
          ['ginny', 'Dậu chịu rồi kìa! Dậu đang rỉa vảy cho nó.'],
        ],
      },
      {
        ten: 'Bếp tự sôi',
        o: 'lo',
        lam: { 1: 'khe' },
        loi: [
          ['molly', 'Bếp nguội ngắt mà nồi cháo lại sôi. Ai làm thế này?'],
          ['ron', 'Na Uy đấy mẹ. Nó hắt hơi vào gầm nồi.'],
          ['hagrid', 'Nó chỉ muốn giúp một tay thôi, Molly.'],
          ['molly', 'Tôi có mắng đâu. Bảo nó mai hắt hơi lúc bảy giờ.'],
        ],
      },
      {
        ten: 'Dưới lớp vảy',
        o: 'bo',
        het: 'tim',
        loi: [
          ['charlie', 'Bác Hagrid, nó đang thay vảy. Ở dưới toàn lông gà.'],
          ['hagrid', 'Vậy nó... là gà thường thôi hả?'],
          ['charlie', 'Gà thường ạ. Bác thương nó quá nên nó tưởng nó là rồng.'],
          ['hagrid', 'Thì cứ để nó tưởng. Có hại gì đâu.'],
        ],
      },
    ],
    an: [
      'Na Uy mổ thóc, hạt nào cũng nướng chín trước.',
      'Na Uy ăn xong thì ợ ra một vòng khói.',
      'Gà Dậu đứng canh cho Na Uy ăn.',
    ],
    vuot: ['Na Uy khè một cái. Đó là lời chào.', 'Vảy ấm như hòn than nhỏ.', 'Na Uy xòe cánh cho cháu xem vảy mới.'],
  },
  rong: {
    ta: 'Bé rồng sổ mũi ngày nào Charlie bế về. Ban ngày nó sang trại chơi, tối nó về với mẹ bên kia đồi.',
    canh: [
      {
        ten: 'Bé rồng tự bay sang',
        o: 'bo',
        bong: 1,
        lam: { 1: 'hathoi' },
        loi: [
          ['charlie', 'Mẹ ơi, bé rồng tự bay qua đồi rồi! Nó đòi ở lại chơi.'],
          ['molly', 'Thế mẹ nó có biết không?'],
          ['charlie', 'Biết ạ. Mẹ nó nằm trên đồi nhìn xuống kìa.'],
          ['molly', 'Vậy ban ngày chơi ở đây, tối phải về. Nhà nào cũng thế.'],
        ],
      },
      {
        ten: 'Biển cấm hắt hơi',
        o: 'nha',
        lam: { 1: 'hathoi' },
        loi: [
          ['percy', 'Tôi đã dựng biển cấm hắt hơi. Nó hắt hơi luôn vào biển.'],
          ['charlie', 'Nó đã biết đọc đâu, Percy.'],
          ['percy', 'Vậy sáng nào tôi cũng sẽ đọc cho nó nghe mười phút.'],
          ['charlie', 'Đọc quy định về vạc à? Nó ngủ mất rồi.'],
        ],
      },
      {
        ten: 'Gọi một tiếng là ngoái lại',
        o: 'bo',
        het: 'tim',
        lam: { 2: 'nay' },
        loi: [
          ['charlie', 'Nó biết tên mình rồi. Gọi một tiếng là nó ngoái lại.'],
          ['hagrid', 'Cháu đặt tên nó là gì thế?'],
          ['charlie', 'Cháu lấy tên của chủ trại này đấy ạ.'],
          ['hagrid', 'Tên hay. Hợp với đứa vừa khỏe vừa tốt bụng.'],
        ],
      },
    ],
    an: [
      'Bé rồng ngoạm quả bí, nướng luôn trong miệng.',
      'Bé rồng ăn xong thì ngủ gật giữa bãi cỏ.',
      'Không hắt hơi lần nào. Hôm nay giỏi lắm.',
    ],
    vuot: [
      'Hắt xì! May mà cháu né kịp.',
      'Bé rồng dụi mũi vào tay cháu. Mũi nóng hổi.',
      'Bé rồng ngoái lại khi nghe gọi tên.',
    ],
  },
  bangma: {
    ta: 'Con chim ưng ngựa bác Hagrid cưng nhất. Phải cúi chào trước, đợi nó chào lại rồi mới được tới gần.',
    canh: [
      {
        ten: 'Cúi chào trước đã',
        o: 'ruong',
        lam: { 2: 'cui', 3: 'nay' },
        loi: [
          ['hagrid', 'Buckbeak biếng ăn cả tuần. Bác dắt nó sang đây đổi gió.'],
          ['hermione', 'Cậu cúi chào trước nhé. Nó cúi lại thì mới được tới gần.'],
          ['harry', 'Nó chào lại rồi! Nó vẫn nhớ tớ.'],
          ['hagrid', 'Nó ăn hết quả táo kìa! Thôi, cho nó ở đây luôn nhé.'],
        ],
      },
      {
        ten: 'Ron học cúi chào',
        o: 'nha',
        lam: { 3: 'cui' },
        loi: [
          ['ron', 'Tớ cúi rồi mà nó không thèm nhìn.'],
          ['harry', 'Lúc nãy cậu cúi xuống nhặt bánh mà.'],
          ['ron', 'Thì cúi là cúi chứ.'],
          ['hermione', 'Nó chào lại kìa. Chào cái bánh.'],
        ],
      },
      {
        ten: 'Khách thứ một trăm lẻ năm',
        o: 'nha',
        het: 'tim',
        lam: { 3: 'cui' },
        loi: [
          ['percy', 'Đám cưới có một trăm lẻ bốn khách. Tôi đếm ra một trăm lẻ năm.'],
          ['hagrid', 'À, Buckbeak đấy. Nó đứng cuối lều, ngoan lắm.'],
          ['molly', 'Nó cúi chào từng người một. Hơn khối đứa nhà tôi.'],
          ['percy', 'Vậy tôi ghi thêm. Khách một trăm lẻ năm, vần B.'],
        ],
      },
    ],
    an: [
      'Buckbeak đón quả táo rất nhẹ, không chạm vào tay.',
      'Buckbeak ăn xong rồi cúi đầu cảm ơn.',
      'Bác Hagrid nhìn nó ăn mà rơm rớm nước mắt.',
    ],
    vuot: [
      'Cháu cúi chào. Buckbeak cúi chào lại.',
      'Buckbeak xòe cánh cho cháu xem.',
      'Lông cổ nó mềm hơn cháu tưởng.',
    ],
  },
  niffler: {
    ta: 'Trốn trong ba lô của Bill từ ngân hàng về. Thấy gì sáng là ôm, nhưng ôm chán thì mang trả.',
    canh: [
      {
        ten: 'Huy hiệu của ai kia',
        o: 'nha',
        lam: { 3: 'nay' },
        loi: [
          ['percy', 'Huy hiệu dự phòng của tôi mất rồi. Cả chín cái thìa nữa.'],
          ['bill', 'Thủ phạm đây. Niffler, trốn trong ba lô của anh từ ngân hàng.'],
          ['percy', 'Nó đang đeo huy hiệu của tôi kìa!'],
          ['molly', 'Nó đeo hợp đấy, Percy. Cho nó mượn ít hôm nhé con.'],
        ],
      },
      {
        ten: 'Ổ của Niffler',
        o: 'song',
        loi: [
          ['arthur', 'Bố tìm ra ổ của nó rồi. Chín cái thìa, ba cái phích cắm.'],
          ['bill', 'Cả nắp hộp bánh quy hình con tàu nữa bố.'],
          ['arthur', 'Cái đó nó ôm lúc ngủ. Để lại cho nó con ạ.'],
          ['bill', 'Bố để lại cả phích cắm à?'],
          ['arthur', 'Phích cắm là quà. Nó với bố cùng sở thích mà.'],
        ],
      },
      {
        ten: 'Chiếc nhẫn ngoài ruộng',
        o: 'ruong',
        het: 'tim',
        lam: { 3: 'nay' },
        loi: [
          ['ron', 'Cưới xong rồi em mới dám kể. Đêm trước lễ em đánh rơi nhẫn.'],
          ['bill', 'Em đánh rơi cái gì cơ?'],
          ['harry', 'Niffler đào lên trả bọn em. Nó không giữ lại.'],
          ['bill', 'Niffler mà chịu trả đồ sáng à? Vậy nó là người nhà rồi.'],
        ],
      },
    ],
    an: [
      'Niffler tách từng củ ra, xếp theo độ bóng.',
      'Niffler giấu một củ vào túi bụng.',
      'Niffler ăn xong thì đánh bóng nắp hộp bánh.',
    ],
    vuot: [
      'Niffler cù lại cháu. Coi chừng cái khuy áo!',
      'Niffler chạy mất, rồi quay lại trả cái khuy.',
      'Túi bụng nó kêu leng keng.',
    ],
  },
  vongma: {
    ta: 'Con ngựa có cánh kéo xe hàng Hẻm Xéo mỗi cuối tuần. Tối xuống nó mới ra bờ suối. Nhiều người không thấy nó.',
    canh: [
      {
        ten: 'Ai kéo xe hàng',
        o: 'song',
        dem: 1,
        lam: { 2: 'canh' },
        loi: [
          ['ron', 'Xe hàng Hẻm Xéo làm gì có ngựa. Nó tự chạy đấy chứ.'],
          ['luna', 'Có mà. Một con vong mã, cánh như cái ô đen.'],
          ['harry', 'Tớ cũng thấy. Nó mỏi chân nên nằm nghỉ bên suối.'],
          ['luna', 'Nó hay đứng cạnh người đang nhớ ai đó. Nó hiền lắm.'],
        ],
      },
      {
        ten: 'Quả trứng tự biến mất',
        o: 'song',
        dem: 1,
        loi: [
          ['ron', 'Tớ đang cho ai ăn đây? Quả trứng tự biến mất rồi.'],
          ['luna', 'Nó vừa liếm tay cậu đấy.'],
          ['ron', 'Thảo nào tay tớ ấm. Bảo nó là tớ gửi lời chào nhé.'],
          ['luna', 'Nó nghe thấy rồi. Nó đứng ngay trước mặt cậu mà.'],
        ],
      },
      {
        ten: 'Đứng cạnh thôi',
        o: 'song',
        dem: 1,
        het: 'tim',
        loi: [
          ['molly', 'Tối qua bác thấy nó, Luna ạ. Con ngựa đen bên suối.'],
          ['luna', 'Dạ. Cháu thấy nó từ năm chín tuổi.'],
          ['molly', 'Lúc đó bác đang nhớ hai cậu em của bác.'],
          ['luna', 'Nó hay thế lắm ạ. Nó không làm gì, chỉ đứng cạnh thôi.'],
        ],
      },
    ],
    an: [
      'Quả trứng biến mất. Có hơi thở ấm trên tay.',
      'Vong mã ăn rất khẽ, như sợ làm ai thức.',
      'Luna bảo nó vừa mỉm cười.',
    ],
    vuot: [
      'Vong mã cúi đầu, đứng yên bên cháu.',
      'Cánh nó mỏng và mát như lá.',
      'Nó không kêu. Nó chỉ đứng cạnh thôi.',
    ],
  },
  kylan: {
    ta: 'Đứa nhỏ kén ăn bác Hagrid hay kể, theo mùi đậu mà ra khỏi bìa rừng. Nó chỉ ở nơi nó tin.',
    canh: [
      {
        ten: 'Đứa nhỏ ngoài bìa rừng',
        o: 'song',
        dem: 1,
        lam: { 2: 'nay' },
        loi: [
          ['hagrid', 'Suỵt. Đứa nhỏ ngoài bìa rừng theo bác về tới đây.'],
          ['luna', 'Kỳ lân ạ. Nó đi theo mùi đậu của trại mình đấy.'],
          ['ginny', 'Nó lại gần thật này! Mũi nó mát ghê.'],
          ['hagrid', 'Kỳ lân kén chỗ lắm. Nó chọn trại này rồi.'],
        ],
      },
      {
        ten: 'Đôi tất biết đi',
        o: 'lo',
        loi: [
          ['molly', 'Bờm nó rụng đầy hàng rào. Bác nhặt được cả nắm.'],
          ['hermione', 'Lông kỳ lân quý lắm bác. Người ta dùng làm lõi đũa phép.'],
          ['molly', 'Thế à? Bác lỡ đan vào đôi tất của Ron rồi.'],
          ['ron', 'Thảo nào sáng nay tất đi trước, con đi sau.'],
        ],
      },
      {
        ten: 'Lớn rồi vẫn chạy theo bướm',
        o: 'song',
        het: 'tim',
        lam: { 2: 'nay' },
        loi: [
          ['hagrid', 'Kỳ lân nhỏ thì lông vàng. Nó trắng rồi, tức là lớn rồi.'],
          ['luna', 'Nó vẫn chạy theo bướm mà bác.'],
          ['hagrid', 'Lớn rồi vẫn được chạy theo bướm chứ.'],
          ['ginny', 'Để cháu về nói câu đó cho anh Percy nghe.'],
        ],
      },
    ],
    an: [
      'Kỳ lân nhặt từng hạt đậu, rất từ tốn.',
      'Chỗ nó đứng ăn vừa nở một bông hoa.',
      'Kỳ lân ăn xong thì cọ sừng vào hàng rào.',
    ],
    vuot: ['Kỳ lân đứng yên cho cháu vuốt bờm.', 'Dưới chân nó nở mấy bông hoa nhỏ.', 'Kỳ lân thổi phù vào tóc cháu.'],
  },
};
