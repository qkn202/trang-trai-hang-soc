// Lời nói bâng quơ của từng người khi được chạm vào hoặc lúc làm việc trong trại. Không có thưởng, chỉ cho trại có tiếng người.
// k: khi nào nói được. Bỏ trống là lúc nào cũng được. mua, tuyet, suong, dem, toi, xuan, ha, thu, dong, chin, bodoi, sua, trung, dondu.
const L = (k, l) => ({ k, l });
export const LOI = {
  molly: [
    L('', 'Rửa tay chưa? Đưa bác xem nào. Mặt sau nữa.'), L('', 'Cháu gầy quá. Đợi đấy, bác lấy thêm bánh.'), L('', 'Nhà đông thì ồn. Ồn mà vui, cháu ạ.'), L('mua', 'Vào hiên đi cháu, mưa thế này là cảm lạnh ngay.'),
    L('tuyet', 'Khăn đâu? Đeo khăn vào rồi hẵng ra ngoài.'), L('dem', 'Khuya rồi đấy. Mai ruộng vẫn còn nguyên đó mà.'), L('chin', 'Lúa chín thơm quá, đứng trong bếp bác cũng ngửi thấy.'), L('dondu', 'Đủ cả rồi kìa! Đưa bác, bác gói cho cú mang đi.'),
    L('xuan', 'Ai hái hoa táo cắm đầy ấm trà của bác thế này? Đẹp đấy, để yên đó.'), L('ha', 'Mùa hè chăn phơi một buổi là khô. Đứa nào cũng ngủ thơm mùi nắng.'), L('thu', 'Trời se lạnh là que đan của bác tự ngọ nguậy.'),
    L('dong', 'Bác nhóm lửa từ sớm rồi. Vào ngồi đi, chỗ nào cũng ấm.'), L('toi', 'Đèn bếp bác để sáng tới khi đứa cuối cùng về.'), L('sua', 'Có sữa mới thì tối nay có chè khoai. Đừng nói với Ron vội.'),
  ],
  arthur: [
    L('', 'Cháu biết ốc vít để làm gì không? Bác vừa tìm ra bảy cách.'), L('', 'Đừng nói với bác gái là xe lại biết bay nhé.'), L('', 'Ổ cắm điện! Ba cái lỗ, mà lỗ nào cũng bí ẩn.'), L('mua', 'Người Muggle có cái cần gạt nước. Thiên tài, cháu ạ.'),
    L('dem', 'Đêm yên thế này nghe được cả tiếng động cơ nguội dần.'), L('', 'Bác đang ghi sổ: pin là gì, vì sao nó hết.'), L('dong', 'Máy sợ lạnh lắm. Bác phải quấn chăn cho nó.'),
    L('xuan', 'Người Muggle có cái máy chỉ để cắt cỏ. Cỏ thôi! Bác muốn một cái.'), L('ha', 'Quạt máy, cháu ạ. Ba cái cánh quay mãi mà không bay đi đâu.'), L('thu', 'Lá rụng mà có máy thổi lá thì vui lắm. Lá lại bay thêm một lần.'),
    L('toi', 'Bác vừa ở chỗ làm về. Việc đầu tiên là ra xem ruộng.'), L('suong', 'Người Muggle rắc muối lên đường cho khỏi trơn. Chắc đường cũng nhạt.'), L('tuyet', 'Bác muốn thử ván trượt tuyết. Bác gái nói không từ lúc bác chưa hỏi.'),
  ],
  ron: [
    L('', 'Cậu có gì ăn không? Tớ hỏi cho biết thôi.'), L('', 'Thấy con thần lùn nào thì gọi tớ. Tớ ném xa lắm.'), L('', 'Mẹ bảo ăn bốn cái thôi. Mẹ có nói cái to hay cái nhỏ đâu.'), L('mua', 'Mưa là trời bảo mình vào nhà ăn bánh đấy.'),
    L('thu', 'Mùa thu là mùa bánh bí. Mùa nào cũng là mùa bánh bí.'), L('dem', 'Tớ không sợ tối. Tớ chỉ sợ nhện trong tối thôi.'), L('chin', 'Lúa chín rồi. Lúa thành bột, bột thành bánh. Nhanh lên!'),
    L('xuan', 'Xuân về là thần lùn dậy hết. Tay tớ khởi động rồi đây.'), L('ha', 'Hè này tớ đề nghị tối nào cũng ăn ngoài sân, và ăn sớm.'), L('dong', 'Tớ mặc hai cái áo len. Cái trong là để trốn khỏi cái ngoài.'),
    L('toi', 'Tới giờ cơm chưa? Tớ hỏi từ chiều tới giờ mới có ba lần.'), L('trung', 'Có trứng kìa! Trứng là bữa sáng, mà bữa sáng thì ăn giờ nào chẳng được.'), L('suong', 'Sương xuống là chân tớ lạnh trước. Chân dài thì khổ vậy đó.'),
  ],
  ginny: [
    L('', 'Con mái mơ kia là chúa trò đấy. Nó dạy cả đàn mổ dây giày.'), L('', 'Thi gặt không? Tớ nhường cậu một luống.'), L('', 'Mấy anh tưởng tớ không biết trò họ bày. Tớ biết hết.'), L('trung', 'Trứng còn ấm nguyên. Cậu ra nhặt đi, tớ giữ con gà trống.'),
    L('xuan', 'Hoa táo rụng đầy tóc rồi này. Kệ, đẹp mà.'), L('tuyet', 'Nặn người tuyết giống Percy đi. Chỉ cần thêm cái kính.'), L('dem', 'Suỵt. Tớ đang rình xem đom đóm ngủ ở đâu.'),
    L('ha', 'Tối nay bay một vòng quanh ao không? Muỗi không đuổi kịp chổi đâu.'), L('thu', 'Gió thu là gió đẹp nhất để tập ném.'), L('mua', 'Mưa thì tập bay càng tốt. Trận thật có ai hoãn vì mưa đâu.'),
    L('toi', 'Dậu dẫn cả đàn lên chuồng rồi. Tớ đếm hai lần, đủ cả.'), L('dong', 'Ao mà đóng băng thì tớ trượt đầu tiên. Đừng mách mẹ.'), L('chin', 'Chín vàng rồi! Ai gặt sau phải rửa bát nhé.'),
  ],
  harry: [
    L('', 'Ở đây chẳng ai bắt tớ làm. Nên tớ lại thích làm.'), L('', 'Tớ chưa từng thấy nhà nào nghiêng mà vững thế này.'), L('', 'Cậu nghe không? Ồn ghê. Tớ thích lắm.'), L('mua', 'Hồi ở phố Privet, trời mưa tớ chỉ được nghe thôi.'),
    L('dem', 'Sao ở đây nhiều thật. Chắc vì không ai tắt chúng đi.'), L('ha', 'Hè năm ngoái tớ đếm từng ngày. Hè này tớ quên mất hôm nay thứ mấy.'), L('dong', 'Bác Molly đan cho tớ cái áo. Đúng cỡ. Chưa ai đo tớ bao giờ.'),
    L('xuan', 'Tớ gieo một hàng rồi đấy. Mọc lên rồi! Mọc thật!'), L('thu', 'Ở trường giờ này lá cũng vàng. Mà ở đây thơm hơn.'), L('tuyet', 'Hồi bé tớ chỉ ngắm tuyết qua khe cửa. Giờ tớ đang đứng giữa nó này.'),
    L('toi', 'Cửa sổ nhà sáng hết cả rồi. Tớ thích đứng ngoài này nhìn một lát.'), L('chin', 'Tớ gặt được chưa? Tớ học đủ chín bài của Ginny rồi.'), L('bodoi', 'Con bò nhìn tớ như dì Petunia nhìn cửa kính bẩn. Chắc nó đói.'),
  ],
  hermione: [
    L('', 'Trong sách ghi thần lùn sợ bị quay vòng. Tội chúng quá.'), L('', 'Tớ lập bảng tưới nước rồi. Có ba màu mực.'), L('', 'Cậu để luống nghỉ một vụ thử xem. Đất cũng cần thở.'), L('suong', 'Tối nay có sương giá. Trang bốn mươi hai nói gặt sớm đi.'),
    L('mua', 'Mưa thì khỏi tưới. Tớ gạch bớt được một dòng rồi.'), L('dem', 'Một chương nữa thôi. Ừ, tớ vừa nói thế ở chương trước.'), L('chin', 'Lúa chín đều ghê. Cậu gieo đúng ngày trong bảng đấy.'),
    L('xuan', 'Tháng này gieo gì cũng lên. Tớ vẫn đọc lại chương ba cho chắc.'), L('ha', 'Hè thì tưới lúc sáng sớm. Trưa tưới là nước bay hết.'), L('thu', 'Đây là mùa đẹp nhất để đọc sách ngoài trời. Còn bốn mùa thì đọc trong nhà.'),
    L('tuyet', 'Tớ sưởi tay bằng lọ lửa xanh. An toàn lắm, tớ đã thử tận bốn lần.'), L('dondu', 'Đủ hàng rồi đấy. Tớ kiểm lại hai lượt, cậu giao đi.'), L('toi', 'Ánh đèn này đọc được thêm nửa tiếng. Rồi tớ chuyển sang đèn kia.'),
  ],
  luna: [
    L('', 'Suối đang kể chuyện. Nó kể chậm lắm, phải ngồi lâu.'), L('', 'Có con gì đó vừa mượn bóng của cậu. Nó sẽ trả thôi.'), L('', 'Bánh pudding này cho bạn tớ. Bạn ấy hơi khó thấy.'), L('mua', 'Mưa là mây xuống chơi. Ngày nào mây cũng muốn mà không được.'),
    L('dem', 'Ban đêm cây lớn nhanh hơn, vì không ai nhìn.'), L('tuyet', 'Mỗi bông tuyết là một lá thư chưa kịp viết chữ.'), L('xuan', 'Hoa nở nghe như tiếng ai gấp giấy. Cậu ghé tai vào xem.'),
    L('ha', 'Nắng hè có vị như mật. Hôm nào nắng cậu há miệng ra thử đi.'), L('thu', 'Lá rụng là cây đang gửi thư cho rễ.'), L('dong', 'Mùa đông không lạnh đâu. Nó chỉ nhút nhát thôi.'),
    L('suong', 'Sương sớm là nước mắt vui của cỏ đấy.'), L('chin', 'Lúa chín cúi đầu chào cậu kìa. Chào lại đi.'), L('toi', 'Giờ này mặt trời đi ngủ ở nhà người khác.'),
  ],
  hagrid: [
    L('', 'Khúc gỗ này nhẹ ấy mà. Fang còn nặng hơn.'), L('', 'Bác không có trứng nào trong túi áo đâu nhé. Đừng hỏi.'), L('', 'Bò Cúc ngoan thật. Giá mà nó biết phun lửa một tí.'), L('mua', 'Mưa này đã là gì. Bác để râu là để hứng nước đấy.'),
    L('thu', 'Bí năm nay to! Bác chỉ thì thầm với nó mấy câu thôi.'), L('dem', 'Nghe tiếng cú không? Nó bảo rừng yên lắm.'), L('dong', 'Lạnh thì vào sau lưng bác mà đứng, chắn được khối gió.'),
    L('xuan', 'Xuân là mùa trứng nở. Trứng gì thì bác không nói.'), L('ha', 'Nóng thì Fang nằm luôn dưới suối. Suối đầy lên một gang.'), L('tuyet', 'Dấu chân to này là của bác. Dấu to hơn kia thì... đi hướng khác nhé.'),
    L('bodoi', 'Bò Cúc đói kìa. Nó húc nhẹ vào bác, nhẹ thôi mà bác cũng ngồi luôn.'), L('trung', 'Trứng gà nhà cháu tròn trịa thật. Bác soi rồi, không có vảy.'), L('toi', 'Bác thắp đèn đi một vòng rìa rừng đây. Có gì bác gọi.'),
  ],
  fred: [
    L('', 'Tớ là George. Đùa đấy. Hay là không đùa nhỉ?'), L('', 'Phân ủ này trộn thêm một chút pháo. Cây lớn trong tiếng nổ.'), L('', 'Ai hỏi thì tớ ở đây cả ngày nhé. Cảm ơn trước.'), L('dem', 'Đêm là giờ làm việc của nhà phát minh.'), L('chin', 'Gặt đi, tớ canh mẹ cho. Ấy, việc này đâu cần canh.'),
    L('xuan', 'Hoa nở, chim hót, pháo nổ. Mùa xuân có đủ cả rồi.'), L('ha', 'Bọn tớ bán kem không chảy. Vấn đề là nó cũng không chịu tan trong miệng.'), L('tuyet', 'Tớ có viên tuyết biết tìm đường về gáy Percy.'),
    L('mua', 'Mưa thì bán ô. Ô của bọn tớ mưa ở bên trong. Khách thích lắm.'), L('toi', 'Giờ này Percy sắp đi kiểm tra đấy. Đèn tắt, cười nhỏ thôi.'), L('thu', 'Lá vàng nhuộm được thành tiền giả của thần lùn. Ấy là tớ nghe kể thôi.'),
  ],
  george: [
    L('', 'Thùng này đừng lắc. Đừng ngửi. Đừng nhìn lâu quá.'), L('', 'Dán nhãn là quan trọng nhất. Lần trước tớ dán nhầm. Vui lắm.'), L('', 'Fred bảo tớ đẹp trai hơn. Nó cũng nói thế với gương.'), L('dem', 'Có tia sáng nào thì là đom đóm nhé. Đom đóm to.'), L('mua', 'Pháo ướt thì thành mì sợi. Bọn tớ thử rồi.'),
    L('xuan', 'Tớ trồng một cây kẹo. Mẹ nhổ mất rồi, mẹ bảo nó cười với mẹ.'), L('ha', 'Hè này tớ thử bùa quạt. Bay mất cái mũ của bác hàng xóm.'), L('thu', 'Bọn tớ khắc bí thành mặt Percy. Quả nào cũng nghiêm.'),
    L('tuyet', 'Người tuyết ngoài kia là Fred đấy. Tớ quên nói nó ra được rồi.'), L('toi', 'Nghe tiếng bụp không? Không phải bọn tớ. Lần này không phải thật.'), L('trung', 'Cẩn thận quả trứng thứ ba. Tớ không nói gì thêm đâu.'),
  ],
  percy: [
    L('', 'Luống số ba lệch nửa gang. Tôi đã ghi vào sổ.'), L('', 'Trại này cần một quy chế. Tôi viết được bốn mươi trang rồi.'), L('', 'Cười à? Tôi không cười. Bụi làm nheo mắt thôi.'), L('dondu', 'Đơn hàng đủ rồi. Giao đúng hẹn, đấy là danh dự.'), L('dem', 'Theo quy định thì giờ này phải ngủ. Tôi đang đi kiểm tra.'),
    L('xuan', 'Lịch gieo hạt mùa xuân có mười hai cột. Cột mười hai là cột ngắm hoa.'), L('ha', 'Tôi cho phép mình xắn tay áo. Một nấc.'), L('mua', 'Mưa bắt đầu lúc mười giờ kém bảy. Tôi có ghi lại, phòng khi ai hỏi.'),
    L('tuyet', 'Có người ném tuyết vào gáy tôi. Tôi sẽ điều tra, và tôi sẽ ném lại.'), L('toi', 'Tối nào tôi cũng đếm đủ chín cái cốc trên bàn. Đủ là tôi yên tâm.'), L('chin', 'Lúa chín đều. Tôi rất hài lòng. Tôi có thể nói thêm lần nữa: rất hài lòng.'),
  ],
  charlie: [
    L('', 'Chải lông bò dễ hơn chải vảy rồng. Bớt cháy tay áo.'), L('', 'Nhìn tai nó kìa. Tai cụp thế là đang vui đấy.'), L('bodoi', 'Bò Cúc đói rồi. Con vật nào đói cũng nhìn mình y như thế.'), L('sua', 'Bầu sữa căng rồi, cậu vắt đi. Nhẹ tay thôi.'), L('dong', 'Ở Romania tuyết ngang ngực. Rồng nằm ngủ, mình ngồi ké cho ấm.'),
    L('xuan', 'Mùa này rồng cũng đi tìm bạn. Ồn hơn nhà mình một chút thôi.'), L('ha', 'Mùa hè mà anh vẫn đeo găng da. Quen rồi, tháo ra thấy thiếu.'), L('mua', 'Rồng ghét mưa lắm. Nó ngồi co lại như con mèo ướt, mà to bằng cái nhà.'),
    L('trung', 'Trứng gà hả? Nhẹ quá. Trứng anh hay bế phải hai người khiêng.'), L('dem', 'Đêm yên quá anh lại khó ngủ. Anh quen có tiếng ngáy phun lửa.'), L('thu', 'Có gió thu là anh lại nhớ mùi súp của mẹ. Giờ thì khỏi nhớ, đi ăn thôi.'),
  ],
  neville: [
    L('', 'Cây này biết cắn, nhưng chỉ cắn người nào nói to.'), L('', 'Bà tớ bảo tớ hay quên. Mà tớ chưa quên tưới cây bữa nào.'), L('', 'Cóc Trevor lại đi lạc rồi. Cậu thấy nó thì bảo nó về ăn tối nhé.'), L('mua', 'Mưa thế này là cây uống no. Tớ đứng ướt chung cho vui.'),
    L('chin', 'Chín hết rồi! Tớ định hát cho chúng nghe một bài rồi mới gặt.'), L('dem', 'Có loại hoa chỉ nở khi không ai nhìn. Nên tớ nhìn hé thôi.'), L('tuyet', 'Tớ quấn khăn cho mấy chậu cây trước, rồi mới tới tớ.'), L('xuan', 'Mầm lên rồi kìa! Tớ chào từng cái một, mất cả buổi sáng.'),
  ],
  bill: [
    L('', 'Anh yểm một lớp bùa quanh ruộng rồi. Thần lùn vẫn vào, nhưng biết xin phép.'), L('', 'Lời nguyền trong mộ cổ dễ gỡ hơn bướu tóc của mẹ.'), L('', 'Nhà mình không bao giờ khóa cửa. Đó mới là bùa mạnh nhất.'), L('dem', 'Ở Ai Cập đêm cũng nhiều sao. Mà không có mùi bánh mì.'), L('xuan', 'Có người viết thư bảo thích hoa táo. Anh định hái một cành.'),
    L('ha', 'Ở Ai Cập nắng gấp ba chỗ này. Mà không có cái ao nào để nhảy xuống.'), L('thu', 'Bùa giữ lá trên cây anh cũng biết. Mà để lá rụng thì đẹp hơn.'), L('mua', 'Mưa thế này mà hầm mộ thì khô ran. Anh vẫn thích ướt ở nhà hơn.'),
    L('tuyet', 'Răng nanh đeo tai mà gặp tuyết là lạnh buốt. Đẹp thì phải chịu.'), L('toi', 'Anh đi kiểm tra bùa quanh nhà một vòng. Thói quen nghề nghiệp thôi.'), L('dondu', 'Đủ hàng rồi kìa. Xem cú có nháy mắt không, nháy là nó chịu bay đấy.'),
  ],
  fleur: [
    L('', 'Bên nhà em, súp phải ăn thật chậm. Ở đây ai chậm là hết phần.'), L('', 'Bác Molly dạy em nhồi bột. Em dạy bác bánh kem. Hòa.'), L('', 'Ngôi nhà này nghiêng mà duyên. Giống Bill.'), L('dem', 'Đom đóm ở Pháp cũng thế này. Em hết nhớ nhà rồi.'),
    L('xuan', 'Hoa táo rơi trắng tóc thế này, em chẳng cần khăn voan nữa.'), L('ha', 'Em ướp hoa vào nước uống. Ron bảo như uống cả khu vườn, mà vẫn xin thêm.'), L('thu', 'Em học làm mứt bí rồi. Bác Molly nếm hai lần. Hai lần là khen đấy.'),
    L('tuyet', 'Bà em nói tuyết đầu mùa thì phải ước. Em ước nhỏ thôi, sợ tuyết nghe thấy.'), L('mua', 'Mưa nước Anh rơi cả tuần không mệt. Em bắt đầu thấy nể nó rồi.'), L('toi', 'Cửa sổ nào cũng sáng đèn. Em đếm xem phòng nào là của tụi em.'),
  ],
};
/** Hai người gặp nhau thì nói một câu đáp một câu. */
export const DOI_DAP = [
  ['fred', 'george', 'Mẹ nhìn kìa.', 'Vậy thì cười lên. Cười hiền vào.'], ['percy', 'fred', 'Ai lấy bút của tôi?', 'Bút nào? Cái biết hát ấy à?'], ['hermione', 'ron', 'Cậu nhai mười lần chưa?', 'Tớ nhai một lần, nhưng to.'], ['harry', 'ginny', 'Để tớ xách cho.', 'Cậu xách nửa kia đi.'],
  ['luna', 'harry', 'Có con gì đậu trên vai cậu.', 'Nó… có vui không?'], ['hagrid', 'charlie', 'Nó hắt hơi ra tia lửa, có sao không?', 'Bác Hagrid, đó là gà mà.'], ['ginny', 'luna', 'Cậu cho ai ăn đấy?', 'Bạn ấy bảo gà của cậu dễ thương.'], ['bill', 'charlie', 'Rồng với mẹ, ai đáng sợ hơn?', 'Rồng thì còn có tài liệu hướng dẫn.'],
  ['arthur', 'harry', 'Vì sao cái chuông cửa lại kêu?', 'Dạ, vì có người bấm ạ.'], ['ron', 'harry', 'Còn bánh không?', 'Cậu đang cầm nó đấy.'], ['george', 'percy', 'Ký vào đây giúp em.', 'Giấy trắng thì ký cái gì?'], ['fleur', 'bill', 'Anh cài nút lệch rồi.', 'Anh chờ em cài lại mà.'],
  ['molly', 'ron', 'Con ăn mấy cái rồi?', 'Dạ, con đếm bằng tay này. Hết tay rồi.'], ['arthur', 'molly', 'Anh kể em nghe về cái cầu chì chưa nhỉ?', 'Nghe rồi, tối qua, tối kia, với hôm cưới.'], ['fred', 'percy', 'Anh cười kìa!', 'Tôi đang ngáp có kiểm soát.'], ['luna', 'ginny', 'Mây kia giống cái chổi của cậu.', 'Vậy nó phải bay nhanh hơn chứ.'],
  ['hermione', 'harry', 'Cậu làm bài chưa?', 'Bài nào? Ý tớ là, sắp rồi.'], ['charlie', 'ginny', 'Em khỏe ghê, vật tay không?', 'Anh có găng da rồi thì cứ thử.'], ['hagrid', 'luna', 'Cháu thấy Fang đâu không?', 'Nó đang chơi trốn tìm. Nó tưởng bác biết rồi.'], ['george', 'ron', 'Kẹo này ngon lắm, thử đi.', 'Lần trước lưỡi tớ dài một mét đấy!'],
  ['bill', 'arthur', 'Bố ơi, ổ cắm này có ếm bùa không?', 'Không! Nó tự giật mình đấy, tuyệt vời chưa?'], ['percy', 'hermione', 'Em thích dấu chấm phẩy không?', 'Dạ có. Nhưng em dùng có chừng mực ạ.'], ['fleur', 'molly', 'Bánh này con để thêm chút bơ nhé?', 'Ừ, thêm đi. Thêm nữa. Đấy, thế mới là con nhà này.'], ['ginny', 'fred', 'Trả em cây chổi.', 'Chổi nào? À, cây đang ở trên nóc ấy hả?'],
];
