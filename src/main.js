// Trại Hang Sóc: nạp các phần theo đúng thứ tự dưới đây. Mỗi phần chỉ nhập từ phần đứng trên nó; cần gọi xuống dưới thì
// qua `goi` trong trai/chung.js.
import './hangtuan.js';
import './trai/trangthai.js'; // Trạng thái trại: đọc, lưu, nhiều thẻ cùng mở, nhịp giờ
import './trai/canh.js'; // Dựng cảnh 3D, mọi mô hình trong trại, bày lại theo trạng thái
import './trai/mayquay.js'; // Máy quay: khung nhìn, kéo, phóng, lướt
import './trai/giaodien.js'; // Thẻ đơn, khay hạt, kho, lời nhắc, số bay
import './trai/bongbong.js'; // Bong bóng nhắc việc: xếp chỗ, né nhau, nép mép màn hình
import './trai/bang.js'; // Mở bảng giấy, dẫn tới chỗ làm ra một món
import './trai/cupnha.js'; // Cúp Nhà trong trại
import './trai/bangdon.js'; // Bảng đơn hàng, báo tin trong bảng
import './trai/banglo.js'; // Bảng lò gạch, vạc, ghế đan, cối xay
import './trai/banghoi.js'; // Hội mùa, sạp làng, việc làm bằng tay, bảng bốn mùa
import './trai/vangmat.js'; // Trại chạy theo giờ máy chủ và lời kể lúc đi vắng về
import './trai/nhasoc.js'; // Hang Sóc lớn lên theo truyện, đổi kiểu nhà
import './trai/diencanh.js'; // Diễn cảnh truyện, lời thoại, giới thiệu thứ vừa mở, hàng đợi bảng tự mở
import './trai/trochoi.js'; // Mở mười một trò và trả quà khi về trại
import './trai/thanhtuu.js'; // Huy chương mới, sổ đăng ký thi Cúp Nhà tối thứ Sáu
import './trai/socan.js'; // Hội cân của bác Hagrid, sổ cân, sổ chuyện đã qua
import './trai/giaodon.js'; // Đơn cú chờ thêm, đơn lớn, giao đẹp, lấy quà thay Sickle, thân thiết
import './trai/suasang.js'; // Hỏi lại khi trả nhiều tiền, sửa sang nhà, báo giờ được giúp
import './trai/giaoviec.js'; // Giao việc chính, lời cảm ơn, cảnh kết
import './trai/goimua.js'; // Vẽ bùa gọi mưa
import './trai/xay.js'; // Khay Xây, sơn nhà, cửa hàng Hẻm Xéo
import './trai/ruong.js'; // Gieo, tưới, bón, gặt, quét tuyết, gặt hết và gieo lại
import './trai/noinho.js'; // Câu nói bâng quơ trên đầu người trong sân
import './trai/cham.js'; // Chạm vào người và vật: ai được nhận cú chạm
import './trai/chupanh.js'; // Tải thêm bộ mô hình, máy ảnh của bác Arthur
import './trai/damcuoi.js'; // Đám cưới Bill và Fleur, chuyện giữa chương, làng bên
import './trai/hogsmeade.js'; // Đường sang làng Hogsmeade, thư, việc ở phố
import './trai/thambanbe.js'; // Sang thăm trại bạn, nhóm giúp làng, dấu khách
import './trai/hoivale.js'; // Hội Tết, sinh vật huyền bí, mùa lễ trong năm
import './trai/datdai.js'; // Mục tiêu đang ghim, mở khu đất, xây món lớn
import './trai/chotrai.js'; // Cừu, món xe hàng, các chỗ bấm được và bong bóng của chúng
import './trai/viectrai.js'; // Trận Quidditch, lên cấp, pháo hoa
import './trai/chamvat.js'; // Thần lùn, bò, lò, gà, cây táo
import './trai/ngontay.js'; // Ngón tay và chuột: quét, kéo, phóng, xoay
import './trai/ketnoi.js'; // Nối máy chủ HPVN, cài đặt, mức hình
import './trai/banphim.js'; // Chơi bằng bàn phím, nút nhổ cây
import './trai/loidan.js'; // Hướng dẫn người mới, mẹo nhỏ lúc rảnh tay
import './trai/vonglap.js'; // Vòng lặp mỗi khung hình
import './trai/taycam.js'; // Trại đứng vào chỗ lần đầu, và tay cầm window.trai cho bài thử
import './trai/khoidong.js'; // Mở trại: tải nốt, màn chờ, việc chạy một lần
