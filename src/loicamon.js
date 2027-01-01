// Lời cảm ơn khi giao đơn, đúng giọng từng người. Mỗi lần giao nghe một câu, đi lần lượt để không lặp ngay.
const LOI = {
  molly: [
    'Vừa kịp bữa! Cảm ơn cháu nhé.',
    'Ôi, tươi quá. Cháu ngồi nghỉ đi, để bác lo phần còn lại.',
    'Đúng thứ bác cần. Lát nhớ vào ăn, bác để phần rồi.',
    'Cháu làm bác nhàn hẳn. Mà bác không quen nhàn đâu.',
    'Đủ cả rồi! Cháu là cứu tinh của cái bếp này.',
  ],
  arthur: [
    'Tuyệt vời! Bác ghi vào sổ ngay đây.',
    'Cảm ơn cháu. Người Muggle chắc cũng làm nhanh tới thế là cùng.',
    'Đúng lúc quá! Bác vừa tháo xong cái đài, tay còn đang rảnh.',
    'Hay lắm, hay lắm! Cháu có muốn xem cái phích cắm không?',
    'Bác nợ cháu một vòng xe bay nhé.',
  ],
  ron: [
    'Cậu là nhất! Tớ nói thật, không phải vì đói đâu.',
    'Ngon quá! Ý tớ là nhìn ngon quá. Tớ chưa ăn. Gần như chưa.',
    'Cứu tớ rồi. Cảm ơn cậu nhé!',
    'Tuyệt cú mèo! Đừng kể mẹ là tớ xin thêm.',
    'Có cậu là tớ hết lo. Trừ nhện ra.',
  ],
  ginny: [
    'Nhanh thật đấy! Cậu mà bay chổi thì tớ phải dè chừng.',
    'Cảm ơn cậu! Tớ giấu trước khi mấy anh thấy đã.',
    'Chuẩn luôn! Lần sau tớ nhường cậu gặt trước.',
    'Đẹp quá! Mấy anh tớ mà làm thì phải tới tuần sau.',
    'Cậu giỏi thế này thì tớ khỏi cần nhờ ai nữa.',
  ],
  fred: [
    'Hàng về! George thua cược rồi, nó bảo cậu phải tới tối.',
    'Cảm ơn đối tác! Tên cậu sẽ được in trên hộp, chữ nhỏ thôi.',
    'Hoàn hảo. Nếu có tiếng nổ thì cứ coi như bọn tớ đang cảm ơn.',
    'Cậu mà mở tiệm thì bọn tớ phá sản mất.',
    'Tuyệt! Mẹ hỏi thì cậu chưa gặp tớ nhé.',
  ],
  george: [
    'Fred bảo cậu nhanh. Tớ bảo cậu nhanh hơn thế.',
    'Nhận đủ! Tớ đếm hai lần, tại lần đầu tớ đếm giỡn.',
    'Cảm ơn cậu. Lát nghe tiếng bùm thì đừng quay lại nhìn.',
    'Tốt quá, thế là hôm nay chỉ còn thiếu một cái cớ.',
    'Cậu giúp bọn tớ hoài. Bọn tớ bắt đầu thấy ngại rồi đấy. Hết rồi.',
  ],
  percy: [
    'Đã nhận đủ, đúng giờ. Tôi rất cảm kích.',
    'Xuất sắc. Tôi sẽ ghi vào mục "đáng tin cậy".',
    'Cảm ơn bạn. Đây là lần giao gọn gàng nhất tuần này.',
    'Tôi định nhắc, nhưng bạn đã xong trước. Hiếm lắm đấy.',
    'Đúng quy cách. Tôi xin phép vui một chút.',
  ],
  charlie: [
    'Cảm ơn em! Bé rồng mà biết nói thì nó cũng cảm ơn.',
    'Tuyệt quá! Anh gửi đi ngay, trước khi có đứa nào đói mà phun lửa.',
    'Đỡ cho anh quá. Tay áo anh vừa cháy thêm một bên.',
    'Em khéo tay thật. Trại rồng đang thiếu người như em đấy.',
    'Nhất em! Để anh huýt sáo cho cú bay nhanh hơn.',
  ],
  bill: [
    'Gọn gàng quá, cảm ơn em nhé!',
    'Anh đi gỡ lời nguyền cũng không trơn tru bằng em giao hàng.',
    'Đúng thứ anh cần. Đi xa nhớ nhất là đồ ở nhà mình.',
    'Em lo chu đáo thật. Anh yên tâm đi đêm nay rồi.',
    'Cảm ơn em. Có gì lạ dưới hầm mộ anh kể cho nghe.',
  ],
  harry: [
    'Cảm ơn cậu. Ở đây lúc nào cũng có người giúp, tớ vẫn chưa quen.',
    'Nhanh hơn cả cú! Con cú nhà tớ mà nghe thì nó dỗi.',
    'Tuyệt quá. Tối nay lên nóc nhà ngắm sao với bọn tớ nhé?',
    'Cậu cứu tớ một bàn thua trông thấy đấy.',
    'Đủ cả rồi! Để tớ xách cho, cậu nghỉ tay đi.',
  ],
  hermione: [
    'Đúng số lượng, đúng loại, đúng giờ! Cảm ơn cậu nhiều.',
    'Tớ tính là phải tới chiều cơ. Cậu làm sai hết bảng của tớ rồi, theo hướng tốt.',
    'Tuyệt vời! Tớ sẽ ghi tên cậu ở phần cảm ơn, ngay trang đầu.',
    'Cậu cẩn thận thật đấy. Ron mà được một nửa thế này thì hay.',
    'Cảm ơn cậu! Giờ tớ đọc nốt được chương cuối rồi.',
  ],
  luna: [
    'Cảm ơn cậu. Chúng đang vui lắm, cậu nghe thấy không?',
    'Đẹp quá. Tớ sẽ chào từng cái một trước khi gói.',
    'Hôm nay quanh cậu có một vầng sáng nho nhỏ. Màu của người tốt bụng.',
    'Cậu tới đúng lúc mặt trăng vừa nghĩ tới cậu.',
    'Tớ để dành cho cậu một chuyện lạ. Lát tớ kể nhé.',
  ],
  hagrid: [
    'Ôi, quý hóa quá! Bác cảm ơn cháu nhé.',
    'Nhìn kìa, đầy đặn quá! Mấy đứa nhỏ nhà bác mừng phải biết.',
    'Cháu tốt bụng thật đấy. Bác... bác bị bụi bay vào mắt thôi.',
    'Để bác xách, một tay là đủ! Cảm ơn cháu.',
    'Lúc nào rảnh qua chòi bác uống trà nhé. Bánh đá bác nướng mềm hơn rồi.',
  ],
  fleur: [
    'Ôi, đẹp quá! Cảm ơn em nhé.',
    'Ở quê chị cũng không chọn khéo được như vậy đâu.',
    'Em làm chị thấy ở đây giống nhà rồi.',
    'Tuyệt vời! Để chị khoe với bác Molly.',
  ],
  neville: [
    'Cảm ơn cậu! Tớ sẽ cầm thật chắc, không làm rơi đâu.',
    'Tốt quá. Cây nhà tớ mà thấy chắc nó cũng gật đầu.',
    'Cậu chăm khéo thật. Hôm nào chỉ tớ với nhé?',
  ],
};
const luot = {};
/** Câu cảm ơn kế tiếp của một người. n: số đơn đã giao, để câu đầu mỗi phiên không giống nhau. */
export function loiCamOn(ten, n = 0) {
  const L = LOI[ten] ?? LOI.molly;
  luot[ten] = luot[ten] == null ? n % L.length : (luot[ten] + 1) % L.length;
  return L[luot[ten]];
}
export { LOI as LOI_CAM_ON };
