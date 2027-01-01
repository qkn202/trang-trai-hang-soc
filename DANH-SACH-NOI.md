# Danh sách nối Hang Sóc 3D vào HPVN

Làm từ trên xuống. Mỗi dòng một việc, có người làm và cách biết đã xong. Chi tiết của từng việc nằm ở `MAY-CHU.md` và `CUP-NHA.md`.

Người làm: **HPVN** là người giữ máy chủ và trang chủ HPVN. **Game** là người giữ mã trang trại. **Chủ game** là người quyết.

## Đợt 0: quyết trước khi bắt tay

| # | Việc | Ai | Biết là xong khi |
|---|---|---|---|
| 1 | Chốt tỷ giá đổi Sickle ra Galleon và hạn mức ngày, tuần | Chủ game, HPVN | Có ba con số ghi lại trong `MAY-CHU.md`, mục Kinh tế |
| 2 | Chốt người đổi nhà giữa tuần thì điểm Cúp về đâu | HPVN | Có câu trả lời. Mã viết sẵn đang giữ nhà của lần góp đầu tiên trong tuần |
| 3 | Chốt tên miền của trang cha được phép nhúng game | HPVN | Có danh sách tên miền để điền vào `VITE_HPVN_PARENT_HOSTS` |
| 4 | Chọn ngày mở: một ngày thứ Sáu, 17 giờ | Chủ game, HPVN | Ngày nằm trong lịch. Muốn có hội Tết thì phải trước 30/1/2027 |

## Đợt 1: máy chủ thử, chưa ai thấy

| # | Việc | Ai | Biết là xong khi |
|---|---|---|---|
| 5 | Dựng một dự án Firestore thử, tách khỏi dự án thật | HPVN | Có địa chỉ máy chủ thử |
| 6 | Chép mã của game vào Cloud Function bằng `node may-chu/chep.mjs <thư mục>` | HPVN | `node thu/maychu.mjs` và `node thu/anninh.mjs` chạy đúng hết trên bản vừa chép |
| 7 | Viết hàm `nguoi(uid)` trả `{ ten, nha }` từ hồ sơ thành viên | HPVN | Gọi với uid thật ra đúng tên và nhà. uid không có dấu hai chấm |
| 8 | Gắn `taoTrangTrai({ kho: khoFirestore(db), nguoi, … })`, lấy uid từ phiên đăng nhập | HPVN | Bài soát ở việc 10 đạt dòng "uid lấy từ phiên đăng nhập" |
| 9 | Tạo hai tài khoản thử cùng một nhà, chưa từng chơi trang trại | HPVN | Có khoá đăng nhập của hai tài khoản |
| 10 | Chạy bài soát: `SOAT_KHOA_A=… SOAT_KHOA_B=… node thu/soatnoi.mjs <địa chỉ>` | HPVN | Dòng cuối ghi `0 hỏng`. Dòng "bỏ qua" là phần chưa khai báo |
| 11 | Chép một trại cũ thật sang máy chủ thử rồi mở game bằng tài khoản đó | HPVN, Game | Đúng số Sickle cũ, có biển gỗ ghi cấp cũ, và khoá `kho:<uid>` có nguyên văn trại cũ |
| 12 | Cho năm người mở cùng lúc, giúp nhau và lưu liên tục 10 phút | HPVN | Nhật ký không có giao dịch lỗi, không ai bị báo sai luật |

## Đợt 2: vé ván chơi và Cúp Nhà

| # | Việc | Ai | Biết là xong khi |
|---|---|---|---|
| 13 | Thêm `goods_sort`, `minesweeper`, `fish_shooter` vào bảng thời gian tối thiểu của vé | HPVN | Bài soát đạt đủ mười một dòng "vé ván chơi" |
| 14 | Nối `van(uid)` và `dungVe(uid, số)`, khai báo `runs` | HPVN | Thắng một ván, lưu, rồi xem: vé vừa dùng đã bị trừ |
| 15 | Đổi cách cộng điểm Cúp theo `may-chu/cupnha.js`, nhận ba môn mới ở `cup` và `board` | HPVN | `node thu/dethi.mjs luat` chạy đúng, và bảng của ba môn mới mở được trong game |
| 16 | Chạy `tongCup` mỗi ngày một lần để đối soát | HPVN | Nhật ký có dòng đối soát, số lệch bằng 0 |

## Đợt 3: ví, hộp thư, nhắc

| # | Việc | Ai | Biết là xong khi |
|---|---|---|---|
| 17 | Quầy Gringotts gọi `TT.chuyenSickle` khi gửi vào và `TT.rutSickle` khi đổi ra | HPVN | Gửi 100 Sickle vào thì trại nhận đúng 100 một lần, mở lại game không nhận thêm |
| 18 | Mở lại bản dự phòng sau khi đã đổi Sickle | HPVN | Trại mở lại bị trừ đúng số đã đổi, hoặc nhận mã `SPENT` |
| 19 | Làm trang quản trị xem trại bị giữ và nút gọi `TT.goNghi(uid, lý do)` | HPVN | Gỡ thử một trại, tài khoản đó đổi được Sickle trở lại |
| 20 | Nhắc khi cây chín: cứ năm phút lấy `kho.denHen(giờ)` rồi gọi `TT.guiNhac(danh sách, gui)` | HPVN | Bật nút nhắc trong Cài đặt, đóng game, tới giờ nhận đúng một thông báo |
| 21 | Nếu chưa làm việc 20 thì bỏ `nhac` khỏi `features` | HPVN | Cài đặt trong game không còn nút nhắc |

## Đợt 4: đặt bản tĩnh

| # | Việc | Ai | Biết là xong khi |
|---|---|---|---|
| 22 | Dựng gói: `VITE_HPVN_PARENT_HOSTS=<tên miền> node dong-goi.mjs goi --hpvn --map ../map-<ngày>` | Game | Có thư mục `goi/`. Thư mục map để riêng, không đưa lên |
| 23 | Đặt gói vào một thư mục riêng của bản phát hành, đặt `Cache-Control` theo bảng trong `MAY-CHU.md` | HPVN | `DIA=<địa chỉ index.html> node thu/goi404.mjs` đạt |
| 24 | Trỏ khung game của một trang thử vào thư mục đó | HPVN | Mở trang thử trên điện thoại, vào được trại, lưu xong mở lại vẫn còn |
| 25 | Đo trên ba máy thật bằng `?do=1` ở cuối địa chỉ gói | Game, HPVN | Có bảng số đo theo mục 7 của `CHOI-THU.md` |

## Đợt 5: mở cho người chơi

| # | Việc | Ai | Biết là xong khi |
|---|---|---|---|
| 26 | Sao lưu toàn bộ bản lưu trang trại cũ | HPVN | Đọc thử được mười bản bất kỳ từ bản sao |
| 27 | Gửi thư báo trước ba ngày: trại mới, Sickle giữ nguyên, cách tính Cúp mới | HPVN | Thư hiện trong hộp thư của tài khoản thử |
| 28 | Mời 10 tới 20 người chơi thử một tuần theo `CHOI-THU.md` | Chủ game, Game | Ba lỗi nhiều người gặp nhất đã sửa |
| 29 | 17 giờ thứ Sáu: chốt và trả thưởng tuần Cúp cũ, rồi bật luật mới cùng lúc với bản 3D | HPVN | Bảng Cúp bắt đầu tuần mới từ 0, trang chủ mở ra bản 3D |
| 30 | Ngày đầu, cứ một giờ xem ba thứ: lỗi lưu, số trại bị giữ, thời gian vào trại | HPVN, Game | Sau 24 giờ không có lỗi nào lặp ở nhiều người |
| 31 | Giữ bản cũ sẵn sàng trong hai tuần | HPVN | Đã thử trỏ khung game về bản cũ một lần trên trang thử |

## Khi bài soát báo hỏng

| Dòng hỏng | Thường là do |
|---|---|
| `load` mã `MANG` hoặc `HTTP_…` | Sai địa chỉ, hoặc thân yêu cầu không đúng kiểu. Thử `--than=phang` |
| `load` mã `UNAUTHENTICATED` | Khoá đăng nhập hết hạn. Lấy khoá mới |
| uid lấy từ phiên đăng nhập | Máy chủ đang đọc uid trong thân yêu cầu. Phải sửa ngay, vì ai cũng mở được trại người khác |
| `visit` không lộ Sickle | Máy chủ gửi nguyên bản lưu của bạn. Chỉ được gửi kết quả của `traiXem()` |
| máy mở trước mất quyền ghi | Chưa so `nonce` của yêu cầu với `phien` trong hồ sơ |
| vé ván chơi, ba trò mới | Chưa làm việc 13 |

Bài soát chỉ ghi vào hai tài khoản thử. Gặp tài khoản đang có trại thật thì nó dừng và không ghi gì. Bài này đã thử với máy chủ giả, chưa chạy lần nào với máy chủ thật của HPVN.
