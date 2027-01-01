// Lời của ba mùa lễ. Chỉ người đã ở nhà từ cuối chương một và bạn bè ghé trại mới nói, nên trại nào cũng đủ người để
// diễn. Mỗi câu thoại tối đa hai câu ngắn.
// mo: ba bộ câu mở đầu, lần đầu dự lễ dùng bộ đầu, các năm sau đổi qua lại hai bộ kia. viec: theo đúng thứ tự VIEC
// trong le.js, say là lời nhờ, xong là câu nói lúc xong việc.
// ket: cảnh khép lễ; ketSau: từ năm thứ hai. o: góc sân diễn cảnh. sang: một câu để lại ở bảng khi đã xong cả bảy việc.
export const TRUYEN_LE = {
  tutruong: {
    o: 'nha',
    vat: null,
    mo: [
      [
        ['molly', 'Bác tiễn bảy đứa con lên tàu rồi. Chưa sót đứa nào, chỉ sót một cái rương.'],
        ['ron', 'Rương của con mẹ ạ. Con mặc nhờ quần anh Fred tới tận Giáng Sinh.'],
        ['molly', 'Năm nay làng mình có năm đứa đi lần đầu. Cả nhà mình lo cho chúng nhé.'],
      ],
      [
        ['arthur', 'Mấy đứa nhỏ trong làng lại sắp lên tàu. Bác vẽ sẵn bản đồ sân ga rồi.'],
        ['hermione', 'Bác ơi, bản đồ này dẫn thẳng vào quầy bán phích cắm.'],
        ['arthur', 'Ừ, tiện đường thì ghé. Mười một giờ tàu mới chạy mà.'],
      ],
      [
        ['ginny', 'Con thần lùn đi học hôm nọ về rồi. Nó đòi lên lớp.'],
        ['fred', 'Nó có bằng hẳn hoi. Bằng khoai tây, nhưng đóng dấu đàng hoàng.'],
        ['molly', 'Ai đi học thì nhà mình tiễn. Ra sửa soạn thôi các con.'],
      ],
    ],
    viec: [
      {
        say: ['ginny', 'Năm đứa nhỏ chạy qua đây chào, rơi đồ khắp sân. Cậu nhặt giúp tớ 5 món nhé.'],
        xong: ['ginny', 'Đủ cả. Riêng cái mũ có dấu răng bé xíu, không phải răng người.'],
      },
      {
        say: ['luna', 'Mẹ nào cũng viết sẵn thư cho con đỡ nhớ nhà. Cậu thả 3 lá cho cú mang đi nhé.'],
        xong: ['luna', 'Có lá thứ tư chữ như giun bò, xin một chỗ trên tàu. Nó ký bằng dấu chân.'],
      },
      {
        say: ['hermione', 'Rương nào cũng giống nhau, năm nào cũng lạc. Cậu vẽ 2 nét bùa ghi tên giúp tớ.'],
        xong: ['hermione', 'Năm cái rương mà có sáu cái tên. Tớ đếm lại ba lần rồi.'],
      },
      {
        say: ['ron', 'Có cái rương cứ hắt hơi, mở ra thì thần lùn nhảy đầy sân. Ném giúp tớ 3 con!'],
        xong: ['ron', 'Ném rồi mà một con quay lại, đeo cà vạt tử tế. Tớ không nỡ ném nữa.'],
      },
      {
        say: ['molly', 'Tàu chạy sớm, đứa nào cũng kêu không đói. Cháu mang 3 ổ bánh với 2 bình sữa nhé.'],
        xong: ['molly', 'Kêu không đói mà sạch cả rổ. Có một phần biến mất ngay dưới gầm bàn.'],
      },
      {
        say: ['arthur', 'Xe chở rương xóc lắm, phải lót rơm. Cháu gặt 5 luống, giống nào cũng được.'],
        xong: ['arthur', 'Êm như nhung! Bác ngồi thử thì trong rơm có ai bảo bác ngồi dịch ra.'],
      },
      { say: ['molly', 'Tàu sắp qua đầu làng. Cháu thắp 5 ngọn đèn cho bọn nhỏ thấy nhà mình vẫy nhé.'] },
    ],
    ket: [
      ['ron', 'Tàu đi rồi. Ơ, con thần lùn đeo cà vạt đâu mất tiêu?'],
      ['hermione', 'Toa cuối, ghế cạnh cửa sổ. Nó vẫy cái khăn to hơn cả người.'],
      ['luna', 'Nó có vé đàng hoàng. Tớ cho nó mượn vé hồi năm nhất của tớ.'],
      ['molly', 'Thôi, vào ăn sáng cả nhà. Bác lỡ nấu cho mười hai người rồi.'],
    ],
    ketSau: [
      ['ginny', 'Tàu đi rồi. Con thần lùn vẫn ngồi toa cuối như mọi năm.'],
      ['luna', 'Nó bảo năm nay nó giữ chỗ cho bạn cùng bàn.'],
      ['ron', 'Bạn cùng bàn của nó là con cóc của Neville thì phải.'],
      ['molly', 'Miễn là có bạn. Vào ăn sáng thôi cả nhà, bác lại nấu dư rồi.'],
    ],
    sang: ['molly', 'Cú vừa về, sáu lá thư cả thảy. Có một lá viết bằng dấu chân, bác cất kỹ rồi.'],
  },
  halloween: {
    o: 'ruong',
    dem: true,
    mo: [
      [
        ['ginny', 'Con ma xó thả giấy xuống bếp: “Halloween, nộp kẹo. Không thì gõ cả đêm.”'],
        ['ron', 'Đêm nào nó chẳng gõ cả đêm.'],
        ['fred', 'Thì năm nay mình mở hội cho nó. Biết đâu nó gõ đúng nhịp.'],
      ],
      [
        ['arthur', 'Con ma xó chấm hội lần trước bảy điểm. Nó chê thiếu ghế cho ma.'],
        ['ron', 'Ma bay được thì cần gì ghế ạ?'],
        ['arthur', 'Bác cũng hỏi thế. Nó gõ ống nước một tiếng để giải thích.'],
      ],
      [
        ['luna', 'Con ma xó hỏi năm nay tớ hóa trang thành gì.'],
        ['ginny', 'Cậu trả lời sao?'],
        ['luna', 'Tớ bảo thành nó. Nó im lặng lâu lắm, chắc là cảm động.'],
      ],
    ],
    viec: [
      {
        say: ['fred', 'Ngoài sân có 3 quả bí chưa có mặt mũi gì. Cậu chạm đũa khắc cho mỗi quả một cái.'],
        xong: ['fred', 'Quả giữa giống Ron y hệt. Tớ xoay nó nhìn thẳng vào cửa sổ phòng Ron.'],
      },
      {
        say: ['ron', 'Con ma xó gõ đòi kẹo mà kẹo hết rồi. Thử 3 ổ bánh với 1 bình sữa xem sao.'],
        xong: ['ron', 'Nó ăn sạch rồi trả cái đĩa, kèm mảnh giấy ghi: “Tạm được.”'],
      },
      {
        say: ['ginny', 'Nó chê kẹo cứng, ném cả gói xuống sân. Cậu nhặt 5 viên giúp tớ, trước lũ gà.'],
        xong: ['ginny', 'Đủ 5 viên. Viên thứ sáu gà Dậu nuốt rồi, giờ nó cục tác ra bong bóng.'],
      },
      {
        say: ['hagrid', 'Bác bện mấy hình nộm cho vui, chỉ thiếu rơm. Cháu gặt 5 luống gì cũng được nhé.'],
        xong: ['hagrid', 'Xong bốn cái. Cái thứ năm tự đứng dậy đi mất, bác chưa kịp đặt tên.'],
      },
      {
        say: ['harry', 'Thần lùn trùm khăn trải bàn đi dọa gà. Cậu ném giúp 4 con, giữ lại cái khăn nhé.'],
        xong: ['harry', 'Bốn con, bốn cái khăn. Có cái thêu tên bác Molly, tớ chưa dám mang trả.'],
      },
      {
        say: ['hermione', 'Trên cửa phải có bùa mời ma tử tế. Cậu vẽ 2 nét, đừng nhấc đũa giữa chừng.'],
        xong: ['hermione', 'Đẹp lắm. Ma tử tế thì vào, ma ném đồ thì tự thấy ngại mà về.'],
      },
      { say: ['luna', 'Tối nay cả làng đi đèn quanh ruộng. Cậu thắp 5 ngọn cho ma nhỏ khỏi lạc đường.'] },
    ],
    ket: [
      ['neville', 'Nhìn kìa, cửa sổ gác xép cũng có một ngọn đèn.'],
      ['ginny', 'Ma xó tự khắc đấy. Mặt quả bí trông hệt như nó.'],
      ['ron', 'Nó vẫy mình xuống... à không, nó vẫy mình lên.'],
      ['fred', 'Lên thôi, nhớ mang kẹo. Nó kê sẵn đủ ghế cho cả nhà rồi.'],
    ],
    ketSau: [
      ['neville', 'Gác xép sáng đèn rồi. Năm nay những hai quả bí.'],
      ['ginny', 'Quả nhỏ là nó khắc cho ma khách. Nó bắt đầu có bạn đấy.'],
      ['ron', 'Nghe kìa, nó gõ đúng nhịp thật rồi.'],
      ['luna', 'Bài này tên là “Mời lên chơi”. Tớ vừa đặt xong.'],
    ],
    sang: ['ron', 'Con ma xó chấm hội năm nay chín điểm. Một điểm trừ vì tớ giẫm lên đuôi khăn của nó.'],
  },
  giangsinh: {
    o: 'nha',
    dem: true,
    vat: 'caythong',
    mo: [
      [
        ['ron', 'Mẹ lại đan áo. Kim đan chạy suốt đêm, anh nằm mơ cũng thấy chữ R.'],
        ['ginny', 'Mẹ đan thừa một cái, trên ngực chưa có chữ gì.'],
        ['molly', 'Hai đứa thôi soi rổ len của mẹ. Ra dựng cây thông đi nào!'],
      ],
      [
        ['ginny', 'Năm nay mẹ giấu rổ len, mà lại để kim đan kêu lách cách.'],
        ['fred', 'Kim gõ đúng nhịp đoàn hát của làng. Anh đứng nghe nãy giờ.'],
        ['molly', 'Đứa nào rảnh tai thì ra sân giúp mẹ. Lễ tới nơi rồi!'],
      ],
      [
        ['arthur', 'Bác thử mắc dây đèn Muggle lên mái. Bấm một cái, nóng ran cả chuồng gà.'],
        ['hermione', 'Bác cắm dây đèn vào ổ của gà Dậu rồi ạ.'],
        ['arthur', 'Thảo nào sáng nay nó đẻ trứng luộc sẵn.'],
      ],
    ],
    viec: [
      {
        say: ['molly', 'Bác đan dở thì đổ rổ, 5 cuộn len lăn ra sân. Cháu nhặt giúp bác trước lũ cừu nhé.'],
        xong: ['molly', 'Đủ len rồi cháu. Năm nay bác đan thêm một cái, đừng hỏi cho ai nhé.'],
      },
      {
        say: ['ron', 'Cây thông dựng rồi mà trụi lủi. Cậu treo 5 quả châu lên, chừa quả đang cắn người.'],
        xong: ['ron', 'Quả thứ sáu cắn tớ rồi. Fred bảo nó chỉ cắn người đẹp trai.'],
      },
      {
        say: ['ginny', 'Đoàn hát làng mình đứng hát mà răng lập cập. 3 ổ bánh với 2 bình sữa nhé.'],
        xong: ['ginny', 'Ăn xong họ hát thêm bốn bài. Bài cuối hát về bò Cúc, nó đứng nghe tới hết.'],
      },
      {
        say: ['hermione', 'Tớ gói xong quà rồi mà nơ cứ tuột. Cậu vẽ 2 nét bùa buộc lại giúp tớ.'],
        xong: ['hermione', 'Chắc lắm. Có một gói tớ không được nói là của ai, nên cậu đừng nhìn nhé.'],
      },
      {
        say: ['hagrid', 'Đêm nay lạnh, bác lót ổ cho mọi con vật. Cháu gặt 5 luống cho bác xin rơm nhé.'],
        xong: ['hagrid', 'Con nào cũng ấm. Có thần lùn nằm sẵn trong ổ gà, bác đắp rơm cho nó luôn.'],
      },
      {
        say: ['luna', 'Thiệp của làng xong rồi mà cú ngủ hết. Cậu thả 3 tấm lên gió, gió cũng biết đường.'],
        xong: ['luna', 'Gió chuyển nhầm một tấm sang năm sau. Không sao, sang năm mình nhận.'],
      },
      { say: ['molly', 'Đêm nay nhà mình để phần một đĩa ở thềm. Cháu mang 2 ổ bánh với 1 bình sữa nhé.'] },
    ],
    ket: [
      ['molly', 'Áo của cháu đây. Cái thừa ấy, bác đan cho cháu từ đầu tháng.'],
      ['ron', 'Mặc vào là người nhà nhé. Ngứa cổ một tí, quen ngay thôi.'],
      ['ginny', 'Ơ, đĩa bánh ngoài thềm sạch trơn rồi kìa.'],
      ['arthur', 'Có mảnh giấy để lại: “Ngon lắm. Sang năm tôi ghé nữa.”'],
    ],
    ketSau: [
      ['molly', 'Áo năm nay của cháu đây, bác nới thêm hai phân. Cháu lớn nhanh quá.'],
      ['fred', 'Cả nhà mặc áo rồi, đứng sát vào. Trông như một rổ len biết đi.'],
      ['ginny', 'Đĩa bánh ngoài thềm lại sạch trơn. Lần này còn gấp cả khăn.'],
      ['arthur', 'Giấy để lại ghi: “Tôi nhớ đường rồi.”'],
    ],
    sang: ['molly', 'Cái áo ấy mặc quanh năm cũng được. Cổ rộng ra thì mang đây bác sửa.'],
  },
};
