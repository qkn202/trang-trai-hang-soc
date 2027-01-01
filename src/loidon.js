// Lời khác cho mỗi đơn cú, xếp đúng thứ tự của EXTRA trong rules.js. Hàng cần và tiền không đổi, chỉ đổi lời, để giao
// ba chục đơn một ngày vẫn có chuyện mới mà nghe.
// Trong lời không ghi số lượng: tấm đơn đã vẽ sẵn món và số cần giao.
import { EXTRA, NHO, QUA_DON } from './rules.js';

const LOI = [
  /* bác Molly: lúa, đậu */
  [
    'Bà dì Muriel sắp ghé. Có lúa mì với đậu trong nhà thì bà bớt chê được một câu.',
    'Bác định rang đậu với lúa mì cho mấy đứa mang theo ăn vặt, đỡ phải mua kẹo dọc đường.',
    'Con ma trên gác xép lại đập ống nước. Bác nấu nồi cháo lúa mì đậu cho nó, may ra nó nguôi.',
  ],
  /* bí */
  [
    'Bác tính làm mứt bí để dành. Năm ngoái làm mười hũ, Ron bảo chỉ thấy có hai.',
    'Hàng xóm khoe bí nhà họ to. Cho bác mượn mấy quả nhà mình đặt trước cổng.',
    'Hôm nay bác thử món súp bí của mẹ bác. Công thức chỉ ghi: nấu tới khi thấy vui.',
  ],
  /* bánh mì */
  [
    'Bánh mì trong nhà này không bao giờ kịp nguội. Cho bác thêm ít ổ nữa.',
    'Arthur mang bánh đi làm chia cho cả phòng. Từ đó phòng bác ấy đi làm đúng giờ hẳn.',
    'Bác cần bánh làm món bánh mì nhồi. Món nào nhồi được thì tụi nhỏ mới chịu ăn rau.',
  ],
  /* sữa, bánh */
  [
    'Có chú mèo hoang ngồi ngoài cửa nhìn bác cả buổi. Bác không nuôi đâu, chỉ cho ăn thôi.',
    'Bác nấu bánh mì sữa cho bữa khuya. Đứa nào về muộn thì ăn, đứa nào về sớm cũng ăn.',
    'Sáng mai bác đãi cả nhà món bánh nhúng sữa. Đừng nói trước kẻo chúng nó thức cả đêm chờ.',
  ],
  /* bánh bí, đậu */
  [
    'Hôm nay bác không muốn nấu gì cầu kỳ. Bánh bí với đậu, thế là thành tiệc rồi.',
    'Bác hứa ai dọn phòng thì được bánh bí. Lần đầu tiên cả ba phòng cùng sạch.',
    'Thầy cũ của Bill ghé chơi. Thầy bảo nhớ nhất bánh bí nhà mình, chứ không nhớ Bill.',
  ],
  /* Ron: bánh, sữa */
  [
    'Tớ đói tới mức nghe tiếng bụng mình mà tưởng có quỷ khổng lồ.',
    'Mẹ bảo chờ tới bữa. Bữa thì còn tận một tiếng rưỡi. Cậu hiểu mà, đúng không?',
    'Tớ mơ thấy một ổ bánh biết đi. Tỉnh dậy buồn hẳn. Cứu tớ với.',
  ],
  /* Ron: bánh bí */
  [
    'Hermione bảo ăn bánh bí thay cơm là không tốt. Nhưng cậu ấy không nói là không được.',
    'Tớ định để dành một cái cho mai. Tớ nói vậy lần nào cũng thật lòng.',
    'Cờ phù thủy tốn sức lắm, quân cờ nó cãi tớ suốt ván. Cho tớ ít bánh bí bồi dưỡng.',
  ],
  /* Ginny: bí, đậu */
  [
    'Tớ tập ném qua ba cái vòng. Bí thay bóng lớn, đậu thì để rắc đường cho dễ nhắm.',
    'Fred thách tớ ném trúng cái mũ của Percy từ sân sau. Cho tớ mượn đồ tập nhé.',
    'Tớ dựng một hàng thủ môn bằng bí. Thủ môn nào cũng giỏi hơn Ron.',
  ],
  /* Ginny: lúa */
  [
    'Gà Dậu đang giận tớ vì tớ gọi nhầm tên. Tớ phải mang quà tới xin lỗi.',
    'Tớ bện chổi con bằng rơm cho lũ trẻ trong làng. Cho tớ một ôm lúa mì nhé.',
    'Đàn gà nhà mình sắp lập đội. Tớ là huấn luyện viên, còn lương thì trả bằng lúa.',
  ],
  /* bác Arthur: bánh, đậu */
  [
    'Bác đổi được một cái ổ cắm điện chỉ bằng hai ổ bánh. Người Muggle kia tưởng bác nói đùa.',
    'Trưa nay bác ăn ở nhà kho cho tiện. Tiện nhất là bác gái không thấy bác đang tháo cái gì.',
    'Bác nghe nói có máy nướng bánh nhảy lên được. Bác cần bánh mì để thử cho công bằng.',
  ],
  /* bác Arthur: sữa */
  [
    'Bác tìm ra cái tủ lạnh rồi. Nó lạnh thật, mà không có phép gì hết! Cho bác sữa bỏ vào ngắm.',
    'Ở cơ quan có cái máy pha cà phê biết cắn người. Thêm sữa vào thì nó hiền hơn.',
    'Bác đang thử xem vịt cao su có uống sữa không. Mới thử được một ngày, chưa kết luận gì.',
  ],
  /* bác Hagrid: bí, sữa */
  [
    'Bác nhặt được ổ gì đó trong rừng, tám cái chân mỗi đứa. Đang tuổi ăn tuổi lớn cả.',
    'Con chim ưng ngựa nhà bác biếng ăn. Bác bày bí ra vườn, nó liếc rồi. Thế là sắp ăn đấy.',
    'Bác đang vỗ bí thi hội. Cho bác mấy quả nhà cháu làm bạn với nó, có bạn nó mới lớn.',
  ],
  /* bác Hagrid: bánh bí, bánh mì */
  [
    'Có khách nhỏ tới chòi bác uống trà. Lần trước bác mời bánh đá, tội nghiệp mấy cái răng.',
    'Bác định viết thư cho mẹ của một chú rồng. Ăn no thì chữ mới ngay được.',
    'Con chó nhà bác nằm canh cái lò mà lò nhà bác thì hư. Mua bánh của cháu là nó vui liền.',
  ],
  /* Hermione: lúa, đậu */
  [
    'Tớ lập bảng ăn trưa cho cả nhóm rồi. Cột của Ron phải kẻ thêm hai hàng.',
    'Tớ thử xem cho cú ăn lúa hay đậu thì bay nhanh hơn. Đây là khoa học, không phải chơi đâu.',
    'Trong sách có bài thuốc ngủ ngon từ lúa mì với đậu. Trước mùa thi ai cũng cần cả.',
  ],
  /* Hermione: bánh, sữa */
  [
    'Tớ học nhóm tới khuya. Có đồ ăn thì Ron mới ở lại tới phần kết luận.',
    'Tớ làm bữa sáng cho gia tinh trong bếp trường, để họ được một hôm ngồi ăn trước.',
    'Tớ đọc quên cả bữa trưa. Cậu đừng kể với Harry, tớ mới mắng cậu ấy chuyện đó hôm qua.',
  ],
  /* Harry: bánh bí, bánh mì */
  [
    'Bác Molly hỏi tớ muốn ăn gì. Lần đầu có người hỏi, tớ nghĩ mất một buổi chiều.',
    'Tớ hứa chia phần cho con cú. Nó khôn lắm, biết đếm cả miếng.',
    'Tớ với Ron định leo lên nóc nhà ngắm sao. Mang theo bánh thì mới gọi là ngắm.',
  ],
  /* Luna: bí, đậu, lúa */
  [
    'Tớ xếp hàng nông sản theo màu cho cầu vồng xuống ăn. Hôm qua nó xuống tới gần chuồng gà rồi.',
    'Bố tớ cần ảnh bìa cho số báo mới: một quả bí đang nói chuyện với đậu và lúa mì.',
    'Có con ốc sên có sừng đi ngang nhà tớ. Tớ chưa thấy nó, nhưng tớ dọn cơm sẵn rồi.',
  ],
  /* Luna: sữa, bí */
  [
    'Sương sớm mà có thêm sữa thì tiên nhỏ tắm được. Quả bí để làm bồn.',
    'Tớ tô mặt cười cho quả bí rồi pha sữa cho nó uống. Nó chưa uống, chắc còn ngại.',
    'Hôm nay là ngày của những thứ tròn. Bí tròn, trăng tròn, đáy bình sữa cũng tròn.',
  ],
  /* Fred: đậu */
  [
    'Đậu nhà cậu nảy đều nhất vùng. Bọn tớ đang làm một thứ cần nảy cho đều.',
    'George nuốt nhầm mẫu thử, giờ hắt hơi ra đậu. Bọn tớ cần đậu thật để so.',
    'Có ông khách mua Kẹo Đậu Đủ Vị mà chê thiếu vị đậu. Lần này sẽ đúng vị đậu, thề luôn.',
  ],
  /* Fred: bánh bí */
  [
    'Bọn tớ bán bánh bí biến người thành chim hoàng yến. Yên tâm, một phút là hết. Chắc vậy.',
    'Khai trương mà không có bánh bí thì mẹ sẽ mang bánh của mẹ tới. Rồi mẹ ở lại cả ngày.',
    'Một cái để bán, một cái để thử, một cái để đền cho người thử.',
  ],
  /* George: lúa, bí */
  [
    'Bọn tớ làm bù nhìn giống Percy. Lúa làm tóc, bí làm đầu. Giống tới mức mẹ chào nó.',
    'Pháo hoa mà nhồi rơm thì cháy ra màu vàng. Nhồi bí thì chưa biết, nên mới phải thử.',
    'Fred bảo tớ xin lúa, tớ bảo Fred xin bí. Không ai chịu đi nên tớ xin luôn cả hai.',
  ],
  /* George: bánh, đậu */
  [
    'Tiệm đông quá, trưa nay không ai được nghỉ. Cho bọn tớ cái gì cầm một tay mà ăn.',
    'Bọn tớ đang thử loại đậu ăn vào là đổi giọng. Bánh mì thì để giọng nào cũng ăn được.',
    'Ai thua ván này phải mặc áo có chữ của người kia. Cho bọn tớ ít đồ ăn, ván này dài lắm.',
  ],
  /* Percy: lúa, đậu */
  [
    'Tôi đang viết báo cáo về độ dày của rơm. Người ta cười, nhưng chưa ai viết dài hơn tôi.',
    'Kho phải có đủ lương thực cho mười hai ngày. Hiện mới đủ mười một ngày rưỡi.',
    'Tôi định xếp lại kho theo vần chữ cái. Lúa với đậu là hai vần còn trống.',
  ],
  /* Percy: bánh, sữa, đậu */
  [
    'Hồi trước tôi bỏ lỡ nhiều bữa sáng của nhà mình. Tôi đang ăn bù, có lập bảng theo dõi.',
    'Mẹ thích uống trà lúc cả nhà còn ngủ. Hôm nay tôi muốn dậy trước mẹ.',
    'Ron bảo tôi không biết đùa. Tôi sẽ bày đồ ăn thành hình mặt cười. Có ghi chú kèm theo.',
  ],
  /* Charlie: bí */
  [
    'Bé rồng mới học phun lửa đúng chỗ. Phần thưởng là bí nướng, tự nó nướng.',
    'Anh dạy nó đừng cắn người lạ. Tập bằng quả bí trước, bí không giận.',
    'Trứng thứ hai nở rồi! Đứa này ăn khỏe hơn cả đứa trước. Gửi anh thêm bí nhé.',
  ],
  /* Charlie: sữa */
  [
    'Anh pha sữa với chút nước gừng. Rồng con uống xong ợ ra tia lửa, đẹp lắm.',
    'Có người bảo rồng không uống sữa. Người đó chưa nghe nó khóc lúc ba giờ sáng.',
    'Anh cháy mất hai tay áo với một bên mày. Cho anh sữa đi, đứa nhỏ chỉ chịu nín vì sữa.',
  ],
  /* Bill: bánh bí, sữa */
  [
    'Đêm nay anh canh một cái rương biết nghiến răng. Có đồ ăn ấm thì đêm ngắn lại.',
    'Đồng nghiệp người lùn của anh khó tính lắm. Mời bánh bí thì họ khó tính bằng giọng nhỏ hơn.',
    'Anh về nhà mấy hôm mà mẹ đã đòi cắt tóc anh hai lần. Cho anh ít bánh ngồi xe cho êm.',
  ],
  /* Bill: lúa, bí */
  [
    'Lối vào hầm có con tượng canh cửa, chỉ cho qua nếu mang quà mùa gặt. Anh hỏi rồi, nó nói vậy thật.',
    'Anh cần bí để đặt vào chỗ cái đầu lâu cũ. Nhìn vui hơn, mà bẫy vẫn tưởng là thật.',
    'Rắc lúa mì lên sàn thì thấy chỗ nào có bùa ngầm. Còn bí thì để anh ăn trưa.',
  ],
  /* bác Molly: trứng, bánh */
  [
    'Bác đếm được tám đứa ngồi bàn mà có chín cái đĩa trống. Thôi cứ chiên thêm cho chắc.',
    'Trứng nhà mình lòng đỏ như mặt trời ấy. Bác khoe trong thư, giờ bà dì đòi ăn thử.',
    'Bác làm bánh trứng cho người đi làm sớm. Ai cũng đi sớm hẳn từ lúc có bánh trứng.',
  ],
  /* bác Molly: táo, lúa */
  [
    'Bác nướng vụn táo phủ lúa mì. Mùi bay sang tận nhà Luna, chiều nào cũng có khách.',
    'Táo rụng thì làm giấm, táo đẹp thì làm bánh. Còn táo Ron cắn dở thì bác chịu.',
    'Bác muốn phơi ít táo khô treo bếp. Vừa thơm vừa che được vết cháy hôm nọ.',
  ],
  /* Ron: bánh táo */
  [
    'Tớ lên kế hoạch ăn một nửa bây giờ, một nửa tối nay. Hermione cười tớ mất năm phút.',
    'Có người ăn vụng bánh táo của tớ. Tớ nghi chính tớ, lúc nửa đêm.',
    'Bánh táo chữa được buồn, chữa được thua cờ, chữa được cả điểm môn Độc dược.',
  ],
  /* Luna: mận bay */
  [
    'Buộc mận bay vào dây giày thì đi đường không mỏi. Chỉ hơi khó dừng lại thôi.',
    'Bố tớ treo mận bay ngoài cửa để khách biết nhà mình thân thiện với trọng lực.',
    'Tớ gửi mận bay cho một người bạn hay buồn. Cầm vào là tay tự giơ lên, giống đang vẫy chào.',
  ],
  /* Luna: nước mận bay, hoa kèn */
  [
    'Tớ mở buổi hòa nhạc cho lũ sâu bướm. Chúng sắp bay được nên cần tập uống nước mận bay.',
    'Hoa kèn nói hôm nay là sinh nhật nó. Tớ không chắc, nhưng cứ mang nước tới chúc.',
    'Bạn tớ sợ độ cao. Uống một ngụm, nghe một điệu kèn, bay lên có một gang tay thôi.',
  ],
  /* Fred: kẹo kèn */
  [
    'Cú đưa thư ăn vụng mẫu của bọn tớ. Giờ thư nào tới cũng có nhạc hiệu.',
    'Có ông khách mua kẹo kèn cho sếp trước buổi họp dài. Bọn tớ giảm giá cho lòng dũng cảm đó.',
    'Bọn tớ đang luyện cả một dàn nhạc chỉ bằng kẹo. Còn thiếu kèn trầm, ai to bụng thì mời.',
  ],
  /* George: hoa kèn */
  [
    'Fred ngủ nướng. Tớ cần một thứ thổi vào tai mà không để lại dấu vết.',
    'Bọn tớ treo hoa kèn báo trộm. Đêm đầu nó báo mẹ đi kiểm tra. Hiệu quả thật.',
    'Bó hoa này tặng cô Angelina. Kèn thì thổi điệu nào hay hay ấy, đừng thổi điệu của Fred.',
  ],
  /* bác Hagrid: súp, bánh */
  [
    'Súp củ nhảy ăn phải đậy vung. Bác quên một lần, giờ trên trần còn một vệt.',
    'Bác đi tuần rìa rừng cả đêm. Có bát súp nóng thì ma quỷ gì cũng ngồi xuống ăn chung.',
    'Bạn bác bị cảm. Người khổng lồ mà cảm thì cả ngọn đồi mất ngủ theo.',
  ],
  /* bác Hagrid: củ nhảy */
  [
    'Bác thả củ nhảy vào chuồng cho lũ nhỏ đuổi chơi. Tối về đứa nào cũng ngủ ngoan.',
    'Có con kia nhất định đòi ăn đồ còn cựa quậy. Củ nhảy là lựa chọn hiền nhất rồi.',
    'Bác định trồng thử sau chòi. Thôi thì mua của cháu trước, để bác tập rượt đã.',
  ],
  /* Hermione: nước mận bay */
  [
    'Tớ cần lấy sách ở kệ trên cùng mà thang thì cứ đổi chỗ. Uống thứ này nhanh hơn.',
    'Thầy cô bảo pha nước mận bay phải khuấy đúng bảy vòng. Tớ muốn đếm thử của cậu.',
    'Cặp sách tớ nặng quá. Nhỏ vài giọt vào quai cặp là vừa đẹp.',
  ],
  /* Ginny: trứng, táo */
  [
    'Trước trận tớ chỉ ăn trứng với táo. Hôm nào ăn khác là hôm đó thua, thống kê hẳn hoi.',
    'Tớ giấu đồ ăn sáng dưới gối cho khỏi phải tranh. Lần này tớ sẽ nhớ là có giấu trứng.',
    'Gà Dậu đang ghen với cây táo. Mua của cả hai thì nhà mới yên.',
  ],
  /* Percy: kẹo kèn, bánh táo */
  [
    'Tôi mời đồng nghiệp ăn trưa. Theo quy trình thì phải có món ngọt và một món gây ngạc nhiên.',
    'Hai em sinh đôi thách tôi ăn kẹo kèn rồi đọc diễn văn. Tôi nhận lời. Tôi đang vui.',
    'Tôi vừa được khen là dễ gần. Tôi định ăn mừng, có chừng mực.',
  ],
  /* Charlie: súp */
  [
    'Rồng con ăn súp củ nhảy xong bay thấp mà nhảy cao. Anh đang ghi chép lại.',
    'Anh nấu ăn dở lắm, trại rồng ai cũng biết. Có súp của cậu là cả trại mừng.',
    'Đêm ở trại rồng lạnh nhưng lò sưởi thì tự tới ngồi cạnh. Chỉ thiếu súp thôi.',
  ],
  /* Bill: bánh táo, trứng */
  [
    'Fleur bảo bánh táo quê cô ấy mỏng hơn. Anh muốn làm trọng tài, nhiều lần.',
    'Anh hứa tự nấu bữa sáng cho một người. Trứng thì anh chiên được, bánh thì nhờ cậu.',
    'Xuống hầm mộ mang theo bánh táo là đúng bài. Xác ướp nào ngửi thấy cũng dịu lại.',
  ],
  /* bác Arthur: nước mận bay, táo */
  [
    'Bác nghe người Muggle bảo mỗi ngày một quả táo thì khỏi gặp bác sĩ. Bác sĩ của họ đáng sợ tới vậy à?',
    'Bác đang chế cái xe đạp bay. Chỗ yên hơi nặng, cần chút nước mận bay.',
    'Hôm qua bác thử một giọt, dính trên trần tới giờ cơm. Hôm nay bác buộc dây rồi.',
  ],
  /* Harry: súp, táo */
  [
    'Hôm nay tới lượt tớ nấu. Ron bảo cứ mua sẵn cho chắc, mà tớ thấy cậu ấy nói đúng.',
    'Tớ mang đồ ăn sang thăm bác Hagrid. Ăn trước ở đó thì đỡ phải ăn bánh đá.',
    'Táo tớ để phần chim ưng ngựa. Cúi chào xong mà có quà thì nó quý mình lắm.',
  ],
  /* bác Molly: dâu, sữa */
  [
    'Bác nấu mứt dâu cả sáng, quay ra còn đúng cái nồi. Phải nấu lại từ đầu thôi.',
    'Bác làm bánh kem cho đứa nào hôm nay ngoan nhất. Tự nhiên đứa nào cũng rửa bát.',
    'Dâu dầm sữa là món bác Arthur tỏ tình với bác hồi xưa. Thôi, đừng kể với tụi nhỏ.',
  ],
  /* Ginny: dâu */
  [
    'Tớ nặn dâu làm máu giả hù Ron. Nó ngất thật. Giờ tớ cần dâu để đền.',
    'Ăn dâu trước trận thì môi đỏ, nhìn dữ hơn hẳn. Đối thủ nào cũng nhìn.',
    'Tớ đang giấu Ron một bụi dâu dại. Cho tớ ít dâu nhà để nó khỏi nghi.',
  ],
  /* Luna: dâu, hoa kèn */
  [
    'Hạt dâu nằm ở ngoài vì nó thích ngắm cảnh. Tớ thổi kèn kể cho nó nghe phong cảnh nhà cậu.',
    'Tớ đeo dâu tây lên tai trái, hoa kèn lên tai phải. Hôm nay tớ nghe được cả hai phía.',
    'Mẹ tớ ngày xưa hay hát lúc hái dâu. Tớ không nhớ lời, nên nhờ hoa kèn nhớ giùm.',
  ],
  /* Harry: dâu, bánh */
  [
    'Tớ ăn thử dâu kẹp bánh mì rồi. Ron nhìn tớ lạ lắm, xong cậu ấy xin một nửa.',
    'Tớ hái dâu giúp bác Molly mà rổ cứ vơi. Tớ không giải thích được. Cho tớ bù lại nhé.',
    'Con cú nhà tớ thích dâu mà giả vờ là không. Để trên bàn một lát là hết.',
  ],
  /* Ron: áo len */
  [
    'Tớ chê áo màu nâu đỏ mười năm rồi. Hôm nào không mặc lại thấy thiếu thiếu.',
    'Áo này mặc đi canh gôn là không thủng lưới. Thủng thì tại gió.',
    'Tớ định tặng cái cũ cho Dobby. Nó thích lắm, nó bảo áo có mùi bánh.',
  ],
  /* Fred: áo len */
  [
    'Bọn tớ mặc áo mẹ đan đi gặp khách lớn. Khách tin ngay. Ai lại nghi người mặc áo mẹ đan.',
    'Áo cũ cháy mất rồi. Cháy đẹp, có ba màu. Đừng kể với mẹ là cháy.',
    'Trời lạnh mà bọn tớ phải thử pháo ngoài đồng. Áo của mẹ dày hơn mọi bùa chắn.',
  ],
  /* Percy: len */
  [
    'Tôi đan được một chiếc tất rồi. Chiếc thứ hai to gấp đôi. Tôi cần đan lại cả hai cho bằng.',
    'Mẹ đan cho tôi mỗi năm một cái áo. Năm nay tôi muốn đan lại cho mẹ một cái khăn.',
    'Đan len có quy tắc rõ ràng: lên hai, xuống hai. Tôi ước công việc nào cũng vậy.',
  ],
  /* Hermione: len, đậu */
  [
    'Mũ tớ đan bị chê là giống cái bánh bí ngủ gật. Tớ sẽ đan tiếp cho tới khi hết giống.',
    'Tớ thức đan cho kịp, nên cần chút đậu cho tỉnh. Mèo thì đang nằm lên cuộn len cũ.',
    'Tớ dạy kim tự đan rồi, mà nó đan nhanh quá, hết sạch len từ nửa đêm.',
  ],
  /* bác Hagrid: áo len, bí */
  [
    'Bác đan cái áo hồng mãi chưa xong tay áo. Thôi cho bác một cái đan sẵn mặc đỡ.',
    'Có chú hươu non lạc mẹ, run cầm cập. Áo để choàng, bí để dỗ.',
    'Bác định làm bù nhìn cho rẫy bí. Bù nhìn cũng lạnh chứ, ai lại bắt nó đứng không.',
  ],
  /* Hermione: nhân sâm */
  [
    'Phòng y tế nhờ tớ gom nhân sâm. Tớ mang ba lớp bịt tai, mà vẫn nghe Ron than.',
    'Bài thực hành thay chậu chỉ có một cách qua: tay phải nhanh hơn tiếng khóc.',
    'Tớ định viết xem nhân sâm khóc theo giọng nào. Hình như là giọng Son thứ.',
  ],
  /* Charlie: nhân sâm */
  [
    'Rồng mẹ nghe nhân sâm khóc là tưởng con mình, chạy về ngay. Khỏi phải đi tìm.',
    'Thuốc bỏng của trại rồng cần nhân sâm. Tuần này thuốc hết sớm, đừng hỏi vì sao.',
    'Có cậu mới vào nghề bị dọa hóa đá. Pha nhân sâm uống là lại chạy được, còn chạy nhanh hơn.',
  ],
  /* Bill: nhân sâm, súp */
  [
    'Cái tủ anh mở hôm qua nguyền cho anh nói toàn vần. Cứu anh với, anh nói vần cả ngày rồi.',
    'Ông bạn cùng tổ ngủ ba hôm chưa dậy. Súp cho lúc dậy, nhân sâm để cho dậy.',
    'Bùa cổ nào cũng có thuốc giải, mà thuốc nào cũng đắng. Nên anh mới xin thêm súp.',
  ],
  /* Fleur: sữa, trứng */
  [
    'Gabrielle viết thư xin công thức bánh kem. Chị phải nướng thử lại, tại chị toàn làm theo cảm giác.',
    'Ron hỏi sao bánh kem của chị cao thế. Chị bảo phải đánh trứng thật lâu, và đừng nếm giữa chừng.',
    'Bác Molly thích bánh kem mà không chịu nói. Chị để ý thấy đĩa của bác lúc nào cũng sạch nhất.',
  ],
  /* Fleur: hoa kèn, táo */
  [
    'Nhà sắp có khách. Chị muốn khách thấy hoa trước rồi mới thấy mấy cái ghế mẻ.',
    'Hoa kèn đặt cạnh táo thì thổi nhỏ lại, vừa đủ nghe lúc ăn tối.',
    'Percy đo bàn để đặt lọ hoa đúng chính giữa. Phần đo có người lo rồi, chị chỉ còn thiếu hoa.',
  ],
  /* Fleur: súp, bánh mì */
  [
    'Bill gỡ lời nguyền cả ngày, về tới cửa chỉ hỏi tối nay có súp không.',
    'Món súp này chị học của bác Molly. Chị bớt hành đi, bác thấy nhưng bác không nói.',
    'Cả nhà ai cũng ăn nhanh quá. Súp phải thật nóng thì mới giữ được họ ngồi lại lâu hơn.',
  ],
  /* Fleur: dâu, sữa */
  [
    'Chị định mời hai bác bánh dâu. Dâu xếp thành vòng tròn thì ai cũng được miếng có dâu.',
    'Ginny bảo dâu thì ăn luôn cho nhanh. Chị cá là em ấy đổi ý sau một miếng bánh.',
    'Trời hôm nay giống hệt mùa hè quê chị. Có dâu với kem nữa là đủ bộ.',
  ],
  /* Fleur: len */
  [
    'Chị đan xong một cái khăn rồi. Bill khen đẹp, mà anh ấy đang đội nó lên đầu.',
    'Mùa đông nước Anh lạnh thấu xương. Chị muốn có áo len thêu chữ cái như mọi người trong nhà.',
    'Que đan của bác Molly tự chạy, que của chị thì đứng im. Chị đan tay vậy, chậm mà chắc.',
  ],
];
/** Lời khác cho đơn nhỏ, xếp đúng thứ tự của NHO. */
const LOI_NHO = [
  [
    'Gà Dậu sáng nay đình công. Cho bác ít lúa mì, để bác thương lượng với nó.',
    'Bác vá cái gối cho Ron mà hết ruột. Lúa mì nhà cháu nhồi vào là êm nhất.',
    'Khách tới cửa rồi mà nồi cháo còn loãng. Cháu tiếp cho bác chút lúa nhé.',
  ],
  [
    'Tớ giấu phần ăn khuya kỹ quá, giờ chính tớ cũng không tìm ra. Cho tớ xin phần khác.',
    'Mẹ bảo chờ tới bữa. Mẹ đâu có nói là không được nhai trong lúc chờ.',
    'Tớ vừa thua cược, phải nhịn tới chiều. Mà cậu thì đâu có cược gì, đúng không?',
  ],
  [
    'Tớ tập ném trúng vòng. Hạt đậu thì nhỏ, nhưng anh Fred thì to, khó trượt lắm.',
    'Con mèo với gà Dậu đang giành nhau một cái bát. Cậu cho tớ ít đồ để chia phe.',
    'Tớ cần chút đồ rang ăn vặt lúc nghe trận đấu. Có gì nhai thì tớ mới bớt hét.',
  ],
  [
    'Bác nấu thử hồ dán theo sách Muggle. Nếu không dính thì bác ăn luôn.',
    'Nghe nói uống sữa trước khi ngủ thì mơ đẹp. Bác định kiểm chứng tối nay.',
    'Bác lỡ đổi phần ăn trưa lấy một cái phích cắm. Cứu bác trước khi bác gái biết nhé.',
  ],
  [
    'Tớ gieo đậu trong chiếc giày cũ. Chiếc còn lại thì để dành cho mưa.',
    'Hôm nay tới lượt hạt đậu chọn người ăn. Chúng nhắc tên cậu đấy.',
    'Bố tớ viết bài về hạt đậu biết hát. Tòa soạn cần vài nhân chứng.',
  ],
  [
    'Có chú nhím lạc vào chòi bác, nó ngồi lì bên lò. Cho bác ít đậu đãi khách.',
    'Nồi đậu bác vừa ninh bị Fang liếm sạch rồi. Cho bác nấu lại nồi nữa.',
    'Trời này ăn đậu nóng là nhất. Đậu nhà cháu mềm, răng bác đỡ phải lo.',
  ],
  [
    'Tôi thức trắng soạn báo cáo về độ dày đáy vạc. Cho tôi thứ gì ăn được bằng một tay.',
    'Thư phải gửi trước trưa. Tôi không kịp xuống bếp, cũng không muốn ai biết là tôi đói.',
    'Khay điểm tâm của tôi bị hai cậu em biến thành con ếch. Tôi cần khay khác, loại không nhảy.',
  ],
  [
    'Tớ định tự nướng, mà cái lò nhìn tớ không có thiện cảm. Cho tớ xin bánh của cậu nhé.',
    'Dobby bảo để khách nhịn đói là có tội với bếp. Tớ ăn chút gì thì nó mới yên lòng.',
    'Tớ hứa chia bữa trưa với Neville, rồi mới nhớ ra mình chưa có bữa trưa.',
  ],
  [
    'Tớ đếm xem một bữa đủ chất cần bao nhiêu hạt. Đếm tới đâu thì Ron ăn tới đó.',
    'Crookshanks giận tớ mấy hôm rồi. Trong sách viết làm lành phải bắt đầu từ cái bát.',
    'Bài Thảo dược cần mẫu hạt tươi. Tớ làm luôn phần của hai người kia, đừng nói với họ.',
  ],
  [
    'George bảo bánh này không nổ được. Bọn tớ không thích nghe câu đó chút nào.',
    'Tớ cần mồi cho con thần lùn biết mách lẻo. Nó chỉ khai khi no bụng.',
    'Bọn tớ đang làm món khô gây cười. Mẫu đầu tiên thì mới chỉ gây ngủ thôi.',
  ],
];
/** Lời khác cho đơn trả bằng đồ, xếp đúng thứ tự của QUA_DON. */
const LOI_QUA = [
  [
    'Bác có đống phân ủ lâu năm, thơm như rừng sau mưa. Đổi cho bác mớ nông sản cháu ăn không xuể nhé.',
    'Cháu trồng giỏi quá, kho sắp bục rồi. Cho bác chở bớt, bác trả bằng thứ giúp cháu trồng giỏi hơn nữa.',
  ],
  [
    'Nghe nói kho cậu đang chật. Vườn hoa nhà tớ cũng vậy, hay là hai bên đổi chỗ cho nhau.',
    'Bụi hoa này hay thở dài, chắc nó muốn đổi vườn. Cậu nhận nó, tớ nhận phần nông sản dư.',
  ],
  [
    'Anh vừa dọn chuồng rồng xong, lông mày còn một bên. Của quý đấy, đổi với em nhé.',
    'Thứ rồng để lại thì anh xúc không kịp, mà ruộng nhà em lại thèm. Mình đổi nhé.',
  ],
  [
    'Cái ghế này ngồi êm lắm, chỉ hay kẽo kẹt lúc nửa đêm. Cháu đổi cho bác ít đồ dư nhé.',
    'Bác học được kiểu đồ gỗ tự ráp của người Muggle. Còn thừa mấy con ốc, nhưng ngồi vẫn vững.',
  ],
  [
    'Đoạn rào này tớ cưỡi chổi nhảy qua chán rồi. Cậu lấy đi, cho tớ ít đồ ăn là được.',
    'Mẹ giao tớ dọn vườn sau. Vứt thì phí nên tớ đem đổi, nghe có lời hơn hẳn.',
  ],
  [
    'Mấy bồn hoa này nở rồi mà chưa có ai ngắm. Cháu đem về bày, bác lấy ít nông sản là vui.',
    'Bác lỡ tay ươm gấp đôi, tại vừa trồng vừa mắng Fred. Cháu bớt giúp bác mấy bồn.',
  ],
];
const BANG = new Map([
  ...EXTRA.map((e, i) => [e.say, LOI[i] ?? []]),
  ...NHO.map((e, i) => [e.say, LOI_NHO[i] ?? []]),
  ...QUA_DON.map((e, i) => [e.say, LOI_QUA[i] ?? []]),
]);
/** Mỗi đơn có mấy lời, kể cả lời gốc. */
export const soLoi = (say) => 1 + (BANG.get(say)?.length ?? 0);
/** Lời của một đơn. o.l: số thứ tự lời, ghi vào đơn lúc đơn tới, nên mở lại trại vẫn đúng câu đó. */
export const loiDon = (o) =>
  o?.id
    ? o.say
    : (BANG.get(o?.say)?.[(o?.l ?? 0) - 1] ?? o?.say ?? '') +
      (o?.them ? ` ${LOI_MAM[o.who ?? 'molly'] ?? LOI_MAM.molly}` : '');
/** Câu nối của đơn cả mâm: người nhờ xin thêm món cuối. */
export const LOI_MAM = {
  fleur: 'Em thêm giúp chị món cuối nhé, nhà đông người ăn.',
  molly: 'Nhà đang đông, cháu thêm giúp bác món cuối nhé.',
  arthur: 'À, bác ghi thêm một món ở mặt sau tờ giấy.',
  ron: 'Với lại thêm món cuối nữa. Tớ ngại nên nói nhỏ thôi.',
  ginny: 'Tiện thì thêm món cuối cho cả đội nhé.',
  hagrid: 'Đông miệng ăn lắm, cháu thêm hộ bác món cuối.',
  hermione: 'Tớ tính dư một món, cậu xem ở cuối danh sách.',
  harry: 'Cả nhà cùng ăn nên tớ xin thêm món cuối.',
  luna: 'Món cuối là cho vị khách tớ chưa nhìn thấy.',
  fred: 'Món cuối là bí mật làm ăn.',
  george: 'Món cuối là Fred viết thêm đấy, không phải tớ.',
  percy: 'Phụ lục có thêm một món, mong bạn xem kỹ.',
  charlie: 'Thêm món cuối nữa nhé, đàn rồng đông hơn anh đếm.',
  bill: 'Anh mời thêm khách nên có thêm món cuối.',
};
