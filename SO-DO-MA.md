# Sơ đồ mã: muốn sửa gì thì mở tệp nào

Đọc tệp này trước khi sửa. Trong trại có gì và vì sao làm vậy thì xem `README.md`; phần máy chủ xem `MAY-CHU.md`.

## Mã xếp thế nào

- **`src/luat/`** là luật chơi: con số, giá, đơn, cây, giờ. Không đụng màn hình nên thử được bằng `node`, và máy chủ HPVN chép nguyên về để soát gian lận. Mọi nơi nhập từ `src/rules.js`, không nhập thẳng từ `luat/` (thứ tự nạp sẽ sai).
- **`src/trai/`** là trại đang chạy, chia thành các phần nạp lần lượt theo `src/main.js`. Phần đứng dưới được nhập từ phần đứng trên. Phần đứng trên cần gọi xuống dưới thì dùng `goi.tên()`, biến nhiều phần cùng ghi thì nằm trong `chung`, cả hai ở `src/trai/chung.js`.
- **`src/*.js`** là từng phần của game: thường một tệp luật thuần (`cantuan.js`), một tệp bảng hay hình (`cantuanve.js`), một tệp chữ (`than2chu.js`).
- **`tro/`** là mười một trò, mỗi trò một trang riêng, khung chung `tro/khung.js`.
- **`css/`** là kiểu dáng, nạp lần lượt theo `index.html`; tệp sau đè tệp trước. Lúc đóng gói thì gộp thành một. `hog.css` chỉ nạp khi sang làng.
- **`thu/`** là bài thử. **`may-chu/`** là mẫu cho HPVN. **`blender/`**, **`ve/`**, **`nhac/`** dựng mô hình, hình và nhạc.

## Muốn sửa thì mở

| Việc | Mở tệp |
|---|---|
| Giá nông sản, tiền đơn, món trong đơn | `src/luat/gia.js` (`GIA`, `NEN_DON`, `EXTRA`), lời khác của đơn ở `src/loidon.js` |
| Cú mệt, giờ cây chín, giờ lò, giờ được giúp | `src/luat/nhip.js` (`NHIP`, `CU_MET`, `CHO_MOI`) |
| Giống cây, công thức, mùa, trời | `src/luat/danhmuc.js`; dáng cây ở `src/crops.js` |
| Món bày sân và giá mua | `src/luat/mon.js` (`ITEMS`); dáng ở `src/vuon.js`, hình nhỏ `assets/mon/x-<tên>.webp`, ngăn trong khay `src/khayxay.js` |
| Việc của truyện và thứ mở dần | `src/luat/truyen.js` (`STORY`), `src/luat/modan.js` (`MO_DAN`); cảnh ở `src/chuyen.js`, chương bốn `src/chuongbon.js`, làng `src/hogluat.js` |
| Gieo, tưới, gặt, sản lượng | luật `src/luat/ruong.js`; tay quét `src/trai/ruong.js` |
| Ra đơn, giao đơn | luật `src/luat/don.js`; bảng đơn `src/trai/bangdon.js`, `src/trai/giaodon.js` |
| Chạm vào người hay vật thì ai nhận | `src/trai/cham.js` (`tapThing`) |
| Bong bóng trên từng chỗ | gọi `pin()` trong `bongViec` ở `src/trai/vonglap.js`; cách né nhau ở `src/trai/bongbong.js` |
| Bảng tự mở khi về trại | `src/hangdoi.js` (`UU_TIEN`), tên và người kể ở `TEN_BANG` trong `src/trai/diencanh.js` |
| Một hàng trong bảng Hôm nay | `themHang` trong `src/ngan.js`, mẫu ở `src/hangtuan.js` |
| Cấp trại, khu đất, món lớn | `src/cap.js` |
| Cúp Nhà, Đề thi tuần | `src/cup.js`, máy chủ `may-chu/cupnha.js`, mô tả `CUP-NHA.md` |
| Trò nhỏ | luật và độ khó trong `tro/<trò>-luat.js`, quà `src/luattro.js`, khung `tro/khung.js` |
| Hội Tết, ba mùa lễ | `src/lichtet.js`, `src/tet.js`; `src/lichle.js`, `src/le.js` |
| Thăm trại, nhóm giúp làng | `src/banbe.js`, `src/nhomlang.js` |
| Lưu, tải, giờ máy chủ | `src/mang.js`, `src/trai/trangthai.js`; vá bản lưu cũ `src/luat/banluu.js` |
| Chống gian lận | `src/kiem.js` |
| Màu, cỡ chữ dùng chung | biến ở `:root` đầu `css/nen.css` |

## Thêm thứ mới

- **Ô mới trong bản lưu**: cho phép vắng mặt (trại cũ không có), thêm khuôn vào `dungKhuon` và luật so trước sau vào `soi` trong `src/kiem.js`, rồi ghi vào `MAY-CHU.md`. Quên bước này thì máy chủ từ chối bản lưu của người chơi thật.
- **Món mới**: thêm vào `ITEMS`, dáng, hình nhỏ, ngăn; `node thu/bo.mjs` và `node thu/khayxay.mjs luat` báo chỗ còn thiếu.
- **Đơn mới**: thêm vào cuối `EXTRA` và thêm lời vào cuối `src/loidon.js` (bản lưu nhớ số thứ tự nên không chèn giữa). Chạy lại `node thu/doxu.mjs`: Sickle mỗi ngày không được tăng.
- **Việc chạy mỗi khung hình**: đặt vào bước hợp với nó trong `src/trai/vonglap.js`. `step()` chỉ là danh sách các bước theo thứ tự.
- **Phần mới của trại**: thêm tệp vào `src/trai/`, thêm một dòng vào `src/main.js` đúng chỗ.
- **Hình đặt từ mã qua biến CSS** (`--ten:url(...)`): ghi địa chỉ đầy đủ như `nenTro` trong `src/tro.js`, vì tệp kiểu dáng nằm trong `css/`.

## Trước khi giao

1. `node thu/soatma.mjs` bắt tên gõ sai, khai báo thừa, nhập sai thứ tự. Thêm hay bớt tệp thì chạy thêm `--ghi` để viết lại danh sách dưới đây. `node thu/thutunap.mjs` bắt hằng số tính lúc nạp mà bản gói nạp sai thứ tự.
2. `node thu/tatca.mjs luat`, rồi `node thu/tatca.mjs trang` (chơi thật trong Chrome, chừng một tiếng). Sửa một phần thì chạy bài của phần đó trước.
3. `node dong-goi.mjs` và `node thu/tatca.mjs goi`.

Cách sắp dòng theo `.prettierrc.json`: mỗi câu lệnh một dòng, dài nhất 120 ký tự. Tệp dữ liệu `tro/so-hoc-ban.js`, `tro/soi-ds.js` để nguyên.

## Danh sách tệp

<!-- danh sách tự sinh: node thu/soatma.mjs --ghi -->

### Trại đang chạy: cảnh, giao diện, ngón tay, vòng lặp (thứ tự nạp ở `src/main.js`)

| Tệp | Dòng | Nói về |
|---|---|---|
| `src/trai/bang.js` | 150 | Mở bảng giấy, dẫn tới chỗ làm ra một món |
| `src/trai/bangdon.js` | 300 | Bảng đơn hàng, báo tin trong bảng |
| `src/trai/banghoi.js` | 400 | Hội mùa, sạp làng, việc làm bằng tay, bảng bốn mùa |
| `src/trai/banglo.js` | 300 | Bảng lò gạch, vạc, ghế đan, cối xay |
| `src/trai/banphim.js` | 300 | Chơi bằng bàn phím, nút nhổ cây |
| `src/trai/bongbong.js` | 450 | Bong bóng nhắc việc: xếp chỗ, né nhau, nép mép màn hình |
| `src/trai/canh.js` | 350 | Dựng cảnh 3D, mọi mô hình trong trại, bày lại theo trạng thái |
| `src/trai/cham.js` | 300 | Chạm vào người và vật: ai được nhận cú chạm |
| `src/trai/chamvat.js` | 250 | Thần lùn, bò, lò, gà, cây táo |
| `src/trai/chotrai.js` | 400 | Cừu, món xe hàng, các chỗ bấm được và bong bóng của chúng |
| `src/trai/chung.js` | 50 | Hai thứ dùng chung của mọi phần trong thư mục trai/. |
| `src/trai/chupanh.js` | 250 | Tải thêm bộ mô hình, máy ảnh của bác Arthur |
| `src/trai/cupnha.js` | 150 | Cúp Nhà trong trại |
| `src/trai/damcuoi.js` | 100 | Đám cưới Bill và Fleur, chuyện giữa chương, làng bên |
| `src/trai/datdai.js` | 250 | Mục tiêu đang ghim, mở khu đất, xây món lớn |
| `src/trai/diencanh.js` | 750 | Diễn cảnh truyện, lời thoại, giới thiệu thứ vừa mở, hàng đợi bảng tự mở |
| `src/trai/giaodien.js` | 550 | Thẻ đơn, khay hạt, kho, lời nhắc, số bay |
| `src/trai/giaodon.js` | 350 | Đơn cú chờ thêm, đơn lớn, giao đẹp, lấy quà thay Sickle, thân thiết |
| `src/trai/giaoviec.js` | 150 | Giao việc chính, lời cảm ơn, cảnh kết |
| `src/trai/goimua.js` | 100 | Vẽ bùa gọi mưa |
| `src/trai/hogsmeade.js` | 350 | Đường sang làng Hogsmeade, thư, việc ở phố |
| `src/trai/hoivale.js` | 450 | Hội Tết, sinh vật huyền bí, mùa lễ trong năm |
| `src/trai/ketnoi.js` | 150 | Nối máy chủ HPVN, cài đặt, mức hình |
| `src/trai/khoidong.js` | 200 | Mở trại: tải nốt, màn chờ, việc chạy một lần |
| `src/trai/loidan.js` | 350 | Hướng dẫn người mới, mẹo nhỏ lúc rảnh tay |
| `src/trai/mayquay.js` | 350 | Máy quay: khung nhìn, kéo, phóng, lướt |
| `src/trai/ngontay.js` | 300 | Ngón tay và chuột: quét, kéo, phóng, xoay |
| `src/trai/nhasoc.js` | 100 | Hang Sóc lớn lên theo truyện, đổi kiểu nhà |
| `src/trai/noinho.js` | 150 | Câu nói bâng quơ trên đầu người trong sân |
| `src/trai/ruong.js` | 800 | Gieo, tưới, bón, gặt, quét tuyết, gặt hết và gieo lại |
| `src/trai/socan.js` | 200 | Hội cân của bác Hagrid, sổ cân, sổ chuyện đã qua |
| `src/trai/suasang.js` | 200 | Hỏi lại khi trả nhiều tiền, sửa sang nhà, báo giờ được giúp |
| `src/trai/taycam.js` | 250 | Trại đứng vào chỗ lần đầu, và tay cầm window.trai cho bài thử |
| `src/trai/thambanbe.js` | 400 | Sang thăm trại bạn, nhóm giúp làng, dấu khách |
| `src/trai/thanhtuu.js` | 150 | Thành tựu và sổ đăng ký thi Cúp Nhà trong trại: báo huy chương mới, tự mời ghi tên tối thứ Sáu |
| `src/trai/trangthai.js` | 150 | Trạng thái trại: đọc, lưu, nhiều thẻ cùng mở, nhịp giờ |
| `src/trai/trochoi.js` | 150 | Mở mười một trò và trả quà khi về trại |
| `src/trai/vangmat.js` | 100 | Trại chạy theo giờ máy chủ và lời kể lúc đi vắng về |
| `src/trai/viectrai.js` | 250 | Trận Quidditch, lên cấp, pháo hoa |
| `src/trai/vonglap.js` | 750 | Vòng lặp mỗi khung hình |
| `src/trai/xay.js` | 250 | Khay Xây, sơn nhà, cửa hàng Hẻm Xéo |

### Luật chơi (gom ở `src/rules.js`)

| Tệp | Dòng | Nói về |
|---|---|---|
| `src/luat/banluu.js` | 100 | Đọc và vá bản lưu |
| `src/luat/can.js` | 100 | Hội cân nông sản |
| `src/luat/congio.js` | 200 | Còn bao lâu nữa: các số giờ để hiện cho người chơi |
| `src/luat/conlo.js` | 150 | Bón phân, bò, lò, vạc, cừu, gà, táo |
| `src/luat/danhmuc.js` | 100 | Mùa, trời, giống cây, nông sản, công thức |
| `src/luat/datmon.js` | 150 | Mua, đặt, dời, cất, bán món |
| `src/luat/don.js` | 350 | Đơn hàng: ra đơn, giao, đổi đơn, lời nhờ sáng nay |
| `src/luat/gia.js` | 500 | Bảng giá, cách tính tiền đơn, lời và món của mọi loại đơn |
| `src/luat/hoimua.js` | 300 | Hội mùa, sạp làng, quét tuyết, sổ đếm trong ngày |
| `src/luat/lich.js` | 150 | Lịch mùa, trời từng ngày, trại mới |
| `src/luat/modan.js` | 50 | Đồng hồ chín kim, mốc chương, thứ mở dần, nhận quà |
| `src/luat/mon.js` | 450 | Mọi món bày được và giá của chúng, ô đặc, hạn luống |
| `src/luat/nhip.js` | 200 | Nhịp giờ, lúc nào được cả nhà giúp, cú mệt |
| `src/luat/phep.js` | 100 | Gọi mưa, sổ đếm việc, thư máy chủ, món độc quyền |
| `src/luat/ruong.js` | 150 | Gieo, tưới, vun, bón, gặt, sản lượng |
| `src/luat/suasang.js` | 100 | Sửa sang Hang Sóc, tìm chỗ trống để đặt món |
| `src/luat/thoigian.js` | 200 | Trại chạy theo thời gian, sang ngày, giờ máy chủ |
| `src/luat/truyen.js` | 200 | Các việc của cốt truyện |

### Từng phần của game

| Tệp | Dòng | Nói về |
|---|---|---|
| `src/actors.js` | 1100 | Bò Cúc, nhà Weasley và bạn bè, đàn gà, thần lùn vườn, cú đưa thư, xe bay. |
| `src/albumanh.js` | 200 | Album ảnh: năm mươi thứ trong trại để chụp bằng máy ảnh Muggle của bác Arthur. |
| `src/ao.js` | 350 | Áo của Hang Sóc, nhà kho và năm căn nhà mua ở cửa hàng: kiểu mái, màu mái, màu tường, màu khung gỗ. |
| `src/aonha.js` | 150 | Mặc áo cho Hang Sóc, nhà kho và năm căn nhà mua ở cửa hàng: đổi màu từng vùng trên tấm hình đã nướng, thay phần lợp mái bằng bộ mái khác. |
| `src/audio.js` | 500 | Tiếng động tổng hợp ngay trên máy; nhạc và tiếng thiên nhiên ở nhac.js. |
| `src/baked.js` | 550 | Nhà cửa dựng trong Blender: lưới gọn cộng ba tấm ảnh đã nướng (màu, độ gồ ghề, bóng khe kẽ). |
| `src/banbe.js` | 650 | Luật thăm trại bạn: xem được gì, giúp được gì, quà gì. |
| `src/bangao.js` | 150 | Khung chọn kiểu mái và màu cho Hang Sóc, nhà kho và các căn nhà mua ở cửa hàng, nằm ngay ở khay xây. |
| `src/bangcup.js` | 200 | Bảng Cúp Nhà: bốn đồng hồ cát, hai liên minh kéo co, phần của người chơi ở từng môn, bảng từng môn và lễ trao cúp. |
| `src/bangnhom.js` | 400 | Thẻ "Nhóm làng" trong bảng lò sưởi: tìm nhóm, góp hàng cho đơn lớn, xem ai góp gì. |
| `src/baocao.js` | 150 | Ghi lỗi và tóm tắt phiên chơi. |
| `src/bepbang.js` | 650 | Chạn bếp của bác Molly: làm nguyên liệu bằng tay, sổ công thức với trang nhòe để nấu thử, và món quán Ba Cây Chổi nhờ mỗi tuần. |
| `src/bepluat.js` | 300 | Chạn bếp, xưởng nhà kho, món của quán và thùng quà theo tàu: cách chơi mới của chương sáu tới chương mười. |
| `src/bien3d.js` | 200 | Chữ khắc trên biển trại cũ: tên trại, cấp và số màn đã qua. |
| `src/bo.js` | 100 | Mỗi bộ mô hình là một lượt tải. |
| `src/bocuc.js` | 300 | Lưu bố cục: chụp vị trí và hướng của mọi món, sau này bấm một cái là bày lại như cũ. |
| `src/bodo.js` | 150 | Bộ đồ theo chủ đề: đủ các món của bộ đứng gần nhau thì mở một màu sơn nhà, dùng mãi dù sau đó cất đồ đi. |
| `src/brush.js` | 100 | Tấm vết cọ sinh bằng mã, lặp kín bốn cạnh. |
| `src/caidat.js` | 150 | Bảng Cài đặt: âm lượng, cỡ chữ, chuyển động, độ nét, thẻ giờ trên trại, rung, báo lỗi. |
| `src/canhcuoi.js` | 500 | Mười một cảnh của chương bốn "Kim thứ mười". |
| `src/canhlang.js` | 100 | Cảnh ngắn cuối mỗi đơn của làng, và ba chuyện ở cấp 8, 10, 12. |
| `src/canhle.js` | 100 | Cảnh mở và cảnh khép của ba mùa lễ, chạy bằng lời trong truyenle.js. |
| `src/canhtet.js` | 150 | Mười bốn cảnh ngắn của Tết Hang Sóc, chạy bằng lời trong truyentet.js. |
| `src/canhthu.js` | 50 | Cảnh của mấy con vật lạ: người đứng nói chuyện, con vật đứng bên cạnh và làm theo lời. |
| `src/cantuan.js` | 300 | Hội cân hằng tuần của bác Hagrid: mỗi tuần thật bác chọn một giống, chấm luống tốt nhất của tuần theo ba mốc Đồng, Bạc, Vàng của sổ cân. |
| `src/cantuanve.js` | 150 | Trang "Tuần này" trong sổ cân của bác Hagrid và lời bác nói sau khi cân. |
| `src/cap.js` | 550 | Phần chơi dài hạn: cấp trại không có trần, bốn khu đất mở thêm, bốn món lớn xây nhiều chặng, xe hàng Hẻm Xéo cuối tuần. |
| `src/caykhac.js` | 550 | Cây dại đủ loài, mỗi loài một dáng đọc ra được từ xa: bạch dương thân trắng, dương cao như cột, liễu rủ bên nước, sồi già tán rộng. |
| `src/chuongbon.js` | 200 | Chương bốn, "Kim thứ mười": đám cưới Bill và Fleur. |
| `src/chusau.js` | 50 | Lời nói thường ngày, chuyện của các trò và hình pháo hoa: chữ và số liệu nặng gần 50 KB mà lúc vừa vào trại chưa ai cần. |
| `src/chuyen.js` | 950 | Kịch bản ba chương: từng cảnh ngắn nối các việc ở trại. |
| `src/chuyengiua.js` | 50 | Ba chuyện ngắn ở cấp 8, 9 và 10, lấp quãng từ lúc xong chương ba tới lá thư của Bill ở cấp 12. |
| `src/chuyenngay.js` | 1150 | Chuyện nhà mỗi ngày: 87 mẩu đối thoại ngắn, mỗi ngày nghe được một mẩu. |
| `src/chuyentro.js` | 250 | Lời của người giữ trò. moi: câu mời, thang: lúc thắng, sao3: lúc được đủ ba sao, thua: câu an ủi, thu: sáu mẩu chuyện mở ở màn 3, 10, 25, 50, 100, 150. |
| `src/crops.js` | 1600 | Các luống đất: mỗi cây là một thể hiện riêng nên cắt tới đâu cây rụng tới đó. |
| `src/cuahang.js` | 350 | Cửa hàng Hẻm Xéo: mọi món bày được trong trại ở một chỗ, chia bốn gian. |
| `src/cuaso.js` | 250 | Ô kính chín cánh Bill lắp trên đầu hồi, và bóng rồng lướt qua sân lúc Charlie về. |
| `src/cumxay.js` | 150 | Dời, xoay, cất cả cụm đồ. |
| `src/cup.js` | 550 | Luật Cúp Nhà ở phía trại: lịch tuần, điểm mỗi màn, Đề thi tuần, mốc vụ mùa của nông trại, bảng tổng. |
| `src/cup3d.js` | 250 | Bốn đồng hồ cát Cúp Nhà trong trại: ngọc rơi từ bầu trên xuống bầu dưới theo điểm của từng nhà, cờ của liên minh thắng tuần trước bay phía trên. |
| `src/dangky.js` | 100 | Sổ đăng ký thi Cúp Nhà: bảng mời ghi tên tối thứ Sáu, hàng ở Hôm nay và dòng trạng thái trong bảng Cúp. |
| `src/dat.js` | 350 | Bản đồ trại theo ô: đất nào dựng được, ô nào đã có đồ, đi đường nào cho khỏi đụng. |
| `src/datmoi.js` | 1050 | Cảnh của phần chơi dài hạn: bốn khu đất hoang và lúc phát quang, đàn cừu, que đan, món lớn đang xây và phần quay của chúng, xe hàng cuối tuần. |
| `src/dauban.js` | 50 | Mấy mảnh nhỏ dùng chung cho các bảng có tên người chơi khác: dấu đầu người theo màu nhà, tim thân thiết, giờ ghé. |
| `src/daukhach.js` | 150 | Dấu khách để lại trong sân: bình tưới cắm cờ màu nhà bên luống khách đã tưới, thiệp gác trên bệ lò sưởi. |
| `src/demgio.js` | 400 | Thời gian còn lại của mọi việc đang chạy trong trại: thẻ giờ nhỏ nằm ngay tại chỗ làm, và bảng "Đang chờ" gom tất cả lại. dangChay, xongRoi, dangRanh là hàm thuần, chạy được trong Node; lớp DemGio lo phần vẽ. main.js cho biết chỗ đứng của từng việc. |
| `src/dentroi.js` | 150 | Đèn trời: đèn giấy buộc chùm mận bay, thả lên trời đêm. |
| `src/dogion.js` | 350 | Đồ giỡn đóng ở nhà kho: chạm vào trong sân thì mỗi món làm một trò. |
| `src/doitrai.js` | 100 | Dọn trại của bản cũ sang bản mới. |
| `src/domay.js` | 200 | Bảng đo máy, chỉ mở khi địa chỉ có ?do=1: loại máy, giờ vào trại, số khung hình mỗi giây trong 60 giây máy quay tự đi quanh trại, bộ nhớ nếu trình duyệt cho biết. |
| `src/dongho.js` | 150 | Đồng hồ chín kim nhà Weasley: tấm hình vẽ tay làm mặt, kim và chữ dựng bằng SVG để quay được. |
| `src/donlang.js` | 300 | Đơn của làng: từ cấp 15, mỗi tuần làng Ottery nhờ một việc lớn, gom hàng của nhiều khu đất trong vài ngày. |
| `src/foliage.js` | 350 | Tán lá ghép từ từng chiếc lá, như những chấm cọ chồng lên nhau. |
| `src/fx.js` | 1000 | Hạt bay, khói, mưa tuyết lá, đồ nghề theo ngón tay. |
| `src/gatnhanh.js` | 50 | Gặt hết và gieo lại bằng một nút: chỉ là tiện tay. |
| `src/gatnut.js` | 100 | Nút nhỏ trên khay hạt: "Gặt N luống", gặt lần lượt xong thì hỏi "Gieo lại". |
| `src/ghim.js` | 450 | Ghim một mục tiêu ra màn hình chính: đang ghim gì, đã đi được bao xa, còn thiếu gì, xong hay quá hẹn chưa. |
| `src/ghimnap.js` | 50 | Ghim mục tiêu (theghim.js, ghim.js) tải sau khi trại đã mở để lúc vào game nhẹ hơn. |
| `src/giohoi.js` | 150 | Giỏ của Hội mùa: mỗi mùa ba bộ, mỗi bộ là một chuyện nhỏ năm câu của Luna. |
| `src/goibanh.js` | 250 | Màn gói bánh chưng: ba cái, mỗi cái bốn bước xếp lá, đổ nếp, rải đậu, buộc lạt. |
| `src/haicach.js` | 100 | Đơn có hai cách trả: lấy Sickle như cũ, hoặc nhường Sickle để lấy món quà định sẵn cho đơn đó. |
| `src/haicachbang.js` | 100 | Nút "Chọn quà khác" và khay chọn trong tờ đơn: nhường Sickle để lấy nguyên liệu (laynl.js) hoặc món quà riêng của đơn (haicach.js). g: những thứ bảng đơn cho mượn. |
| `src/hangdoi.js` | 100 | Hàng đợi chung cho các bảng TỰ mở (người chơi tự bấm thì không tính): mỗi lần quay về trại chỉ mở một bảng, bảng cần nhất đi trước. |
| `src/hangtuan.js` | 50 | Hai hàng góp vào bảng Hôm nay: quà đang chờ chọn (quaba.js) và hội cân tuần của bác Hagrid (cantuan.js). |
| `src/haygon.js` | 50 | Hàng món của khay Xây lúc thu gọn. |
| `src/hinh.js` | 50 | Tự sinh khi tách nền hình vẽ: [cao trong cảnh, điểm chạm đất x, y] và mặt đồng hồ trong ảnh. |
| `src/hinhban.js` | 50 | Bạn học đứng đón khách ở trại máy dựng. |
| `src/hinhdong.js` | 250 | Tự sinh bởi ve/tach9.py: hình mặc đồ mùa đông trong assets/dong/. |
| `src/hinhsau.js` | 50 | Tự sinh bởi ve/tach6.py: hình tải sau khi đã vào trại, [cao trong cảnh, điểm chạm đất x, y]. |
| `src/hogbang.js` | 900 | Các bảng của làng Hogsmeade: thư mở chương, lời nhờ của từng chặng, xếp thư kẹt, bưu cục cú với ba thẻ (thư tới, thư cảm ơn, sổ tem). |
| `src/hogcanh.js` | 200 | 42 cảnh của truyện một năm ở làng Hogsmeade, diễn theo dữ liệu: chương năm trong hogtruyen.js, chương sáu và bảy trong hogtruyen6.js, chương tám tới mười trong hogtruyen8.js. |
| `src/hogchuong.js` | 100 | Chương sáu tới chương mười của truyện một năm "Mặt đồng hồ mới": 35 chặng nối tiếp bảy chặng của chương năm, và hai mươi lá thư nữa. |
| `src/hogduong.js` | 500 | Mặt đất, rừng thông và tán lá của phố Hogsmeade. |
| `src/hogluat.js` | 350 | Truyện làng Hogsmeade, chương năm tới chương mười, và ba mươi lá thư. |
| `src/hogpho.js` | 950 | Phố Hogsmeade: con phố 3D của chương năm, tải lúc sang làng lần đầu. |
| `src/hogthem.js` | 1450 | Những thứ phố Hogsmeade có thêm từ chương sáu tới chương mười: ba căn nhà ở rìa phố và đoàn tàu (tấm hình gập theo chân tường), đường ray, đèn hiệu, vòng cầu môn, dây đèn, bàn tiệc, và các hiệu ứng gắn vào câu thoại. hogpho.js giữ một bản ở pho.them. |
| `src/hogthu2.js` | 350 | Hai mươi lá thư của chuyến hai, chuyến ba và lời lẻ ngoài phố: quán nhờ món, mẩu giấy trong thùng quà, các tiệm đã mở. |
| `src/hogtruyen.js` | 400 | Chương năm "Con cú lạc": chữ của làng Hogsmeade. |
| `src/hogtruyen6.js` | 400 | Chương sáu "Công thức thất lạc" và chương bảy "Tiệm của hai anh em": chữ của 14 chặng, cùng khuôn với LOI5 ở hogtruyen.js. |
| `src/hogtruyen8.js` | 550 | Chương tám "Tiếng hú ở Lều Hét", chương chín "Trận cầu của làng", chương mười "Đêm thắp đèn": chữ của 21 chặng, trang cuối Sổ năm và lời về bé rồng. |
| `src/hoile.js` | 400 | Bảng của ba mùa lễ: lời nhờ, việc tay ngoài sân, năm mốc quà và kiểu trang hoàng nhà. |
| `src/hoitet.js` | 800 | Hội Tết trong trại: bảng Tết, nồi bánh, cây nêu, các việc tay và quà mốc. |
| `src/homnay.js` | 300 | "Hôm nay": ba việc đáng làm nhất trong ngày và một mục tiêu của mùa. |
| `src/ket.js` | 100 | Quầy Gringotts: đổi tiền HPVN sang Sickle và ngược lại. |
| `src/khaylon.js` | 900 | Khay Xây mở rộng: lưới món theo ngăn, ô tìm, bộ đồ theo chủ đề, bố cục đã lưu, và chọn nhiều món để dời cả cụm. |
| `src/khayxay.js` | 100 | Khay Xây: món nào nằm ngăn nào, tìm theo tên. |
| `src/khop.js` | 100 | Tự sinh bởi ve/khop.py: khớp cổ [x, y, giữa đầu, nửa rộng đầu, biên độ] và mắt [x1, y1, x2, y2, rx, ry, màu da] của từng dáng người. |
| `src/khuay.js` | 100 | Khuấy vạc bằng ngón tay: ba vòng ngược chiều kim đồng hồ trên mặt vạc nhìn từ trên xuống. |
| `src/kiem.js` | 800 | Luật máy chủ cho trại Hang Sóc: so bản lưu vừa gửi với bản đã nhận lần trước. |
| `src/kit.js` | 650 | Bộ dựng hình: ghép khối cơ bản có tô màu theo đỉnh, cùng một chất liệu cọ vẽ biết đung đưa theo gió, đổi màu theo mùa và phủ tuyết. |
| `src/lacay.js` | 200 | Tấm bốn chùm vẽ bằng mã: hai chùm lá tròn, một chùm hoa, một cành thông. |
| `src/laigiong.js` | 250 | Lai giống: hai giống khác nhau trồng ở hai luống sát nhau, chăm tưới tốt thì mỗi lần gặt được một chút phấn. |
| `src/laynl.js` | 150 | Xong việc nào có trả Sickle thì được đổi phần Sickle đó lấy nguyên liệu. |
| `src/le.js` | 400 | Lễ trong năm ở Hang Sóc: Tựu trường, Halloween, Giáng Sinh. |
| `src/le3d.js` | 450 | Đồ của lễ bày ngoài sân: đồ học để quên, lá thư, cây đèn, quả bí, viên kẹo, cuộn len, cây thông. |
| `src/lichle.js` | 100 | Lịch lễ trong năm và những thứ của lễ giữ được lâu dài: màu sơn, kiểu trang hoàng nhà. |
| `src/lichsu.js` | 150 | Hoàn tác và làm lại trong chế độ Xây. |
| `src/lichtet.js` | 100 | Lịch Tết, mốc Lộc và những thứ giữ được qua các năm. |
| `src/light.js` | 200 | Một mặt trời duy nhất cho cả cảnh: giờ trong ngày, mùa và thời tiết chỉ đổi màu và góc chiếu. |
| `src/loicamon.js` | 100 | Lời cảm ơn khi giao đơn, đúng giọng từng người. |
| `src/loidon.js` | 500 | Lời khác cho mỗi đơn cú, xếp đúng thứ tự của EXTRA trong rules.js. |
| `src/loinguoi.js` | 250 | Lời nói bâng quơ của từng người khi được chạm vào hoặc lúc làm việc trong trại. |
| `src/luatrai.js` | 450 | Lửa trại buổi tối: trời sẩm là nhóm bếp ở bãi cỏ trống gần cầu, sáu người đem gốc cây ra ngồi quanh, mỗi tối một nhóm khác nhau. |
| `src/luattro.js` | 400 | Luật nối mười một trò với trại: ai giữ trò nào, khi nào mở, thắng thì được gì. |
| `src/main.js` | 50 | Trại Hang Sóc: nạp các phần theo đúng thứ tự dưới đây. |
| `src/mang.js` | 550 | Nối trại với tài khoản HPVN: tải, lưu, giờ máy chủ. |
| `src/matdat.js` | 50 | Tấm mặt đất nhiều lớp dựng bằng Blender (blender/matdat.py): R cỏ ngắn, G cỏ cao, B đất nện, A lòng suối. |
| `src/maubo.js` | 50 | Mười hai bộ đồ theo chủ đề và màu sơn mỗi bộ mở ra. |
| `src/mayanh.js` | 300 | Màn chụp ảnh: khung ngắm, nút chụp, tấm ảnh in ra, và quyển album. |
| `src/meo.js` | 200 | Mèo Crookshanks của Hermione: đi loanh quanh sân, ngồi nhìn chim, rình chim rồi vồ hụt, trưa và tối ngủ cạnh lò. |
| `src/mua.js` | 200 | Cơn mưa gọi bằng đũa: mấy đám mây vẽ tay bay tới, mưa rơi đúng trên ruộng, nét đẹp thì có cầu vồng. |
| `src/ngan.js` | 50 | Chỗ để từng phần của game góp hàng vào bảng Hôm nay mà không phải sửa sotrai.js: mỗi phần gọi themHang một lần lúc nạp tệp. |
| `src/nhac.js` | 150 | Nhạc nền và tiếng thiên nhiên. |
| `src/nhacua.js` | 250 | Hang Sóc và chỗ đậu xe bay lúc người chơi dời chỗ: nhấc lên, đặt xuống, và nhìn xuyên qua nhà khi nó đứng chắn trước ruộng. |
| `src/nhacviec.js` | 200 | Nhắc khi có việc: các mốc sắp tới của trại để HPVN gửi lời nhắc, câu "trại xếp đâu vào đấy" lúc mọi việc đã chạy, và số việc đã xong trên tên thẻ trình duyệt. |
| `src/nhip.js` | 150 | Nhịp vẽ: chọn mức hình vừa sức máy, không vẽ thừa khung trên màn hình tần số cao, và nhớ mức đã chọn cho lần mở sau. |
| `src/nhomlang.js` | 500 | Nhóm giúp làng: đông nhất sáu trại cùng góp hàng cho một đơn lớn mỗi tuần. |
| `src/noichuyen.js` | 450 | Chuyện nối của chương bốn: hai mươi tám cảnh ngắn, cứ giao vài đơn thì có một cảnh, để giữa hai chặng đám cưới lúc nào cũng có chuyện đang chờ. |
| `src/noile.js` | 200 | Chỗ nối ba mùa lễ vào trại: hàng ở bảng Hôm nay, nút ở cột trái, và lúc nào thì mới tải phần nặng (hoile.js, trangnha.js). |
| `src/num.js` | 50 | Số học dùng chung, không phụ thuộc tệp nào khác. |
| `src/painted.js` | 400 | Hình vẽ tay 2D HD đứng trong cảnh 3D: tấm hình luôn quay về máy quay, bóng đổ và màu nắng lấy từ mặt trời của cảnh. |
| `src/phao.js` | 450 | Pháo bông của Fred và George: mỗi hạt kéo vệt cong tự bay trong bộ xử lý đồ họa, chỉ tốn một lệnh vẽ. |
| `src/phaohinh.js` | 50 | Điểm sáng của bốn con pháo vẽ hình, lấy sẵn từ tro/hinh/sinh-vat.webp (mỗi điểm năm byte: x, y, đỏ, lục, lam; khung 104 ô). |
| `src/phep.js` | 300 | Vẽ bùa bằng nét đũa: so nét vẽ với mẫu, không cần đúng cỡ hay đúng chỗ. |
| `src/quaba.js` | 150 | Quà chọn một trong ba, thay cho các phần quà chỉ có phân bón: giúp bạn, mốc bạn bè, trận Quidditch, lễ trao cúp, chuyện nhà. |
| `src/quabave.js` | 100 | Ba thẻ quà để chọn một: dùng chung cho bảng lễ trao cúp, bảng sau trận Quidditch, bảng sau chuyện nhà và hàng "quà chờ bạn chọn" ở Hôm nay. |
| `src/rules.js` | 50 | Luật chơi thuần, không đụng tới hình ảnh. |
| `src/sinhhoat.js` | 1150 | Sinh hoạt trong trại: ban ngày ai cũng có việc riêng, đi tới chỗ làm, làm một lúc, gặp nhau thì nói dăm câu; chiều tối về sân nhà. |
| `src/soghe.js` | 50 | Thư khách để lại khi sang chơi: cho thú ăn vặt, đóng dấu vào sổ khách, khen góc bày. |
| `src/sogiong.js` | 150 | Sổ giống lạ của giáo sư Sprout: mười sáu giống, cách lai, phấn đã góp, chọn giống nào mọc ở lần gieo sau. |
| `src/sotrai.js` | 1250 | Sổ trại: cấp trại và quà lên cấp, bốn khu đất, bốn món lớn, xe hàng cuối tuần. |
| `src/taihinh.js` | 50 | Tải một tấm hình làm bề mặt 3D. |
| `src/tet.js` | 600 | Tết Hang Sóc: mười bốn ngày, từ 23 tháng Chạp tới mùng 7. |
| `src/tet3d.js` | 600 | Hình của hội Tết trên sân: con dê của cụ Aberforth, chồng lá dong, cá chép giấy, chỗ bụi, phong bao trên cây nêu và nồi bánh đang sôi. |
| `src/thamban.js` | 600 | Sang thăm trại bạn qua lò sưởi Floo. |
| `src/thamviec.js` | 450 | Việc để làm lúc sang thăm trại bạn: cho thú ăn vặt, tìm món Fred và George giấu, đóng dấu vào sổ khách, đề bày trại mỗi tuần và lời khen. |
| `src/than.js` | 500 | Giao đẹp: kèm vào đơn một món người nhờ thích thì được tim của người đó. |
| `src/than2.js` | 450 | Lời nhờ của bạn thân: ai đã đủ mười lăm tim thì thỉnh thoảng nhờ riêng một việc hợp tính người đó. |
| `src/than2bang.js` | 150 | Bảng lời nhờ riêng của bạn thân: nghe lời nhờ, làm việc, nghe chuyện, đọc lại. |
| `src/than2chu.js` | 1350 | Chữ của lời nhờ riêng: mười bốn người, mỗi người năm lời, mỗi lời kể hai lần (lần đầu và lần quay lại). |
| `src/thanhtuu.js` | 650 | Thành tựu của trại: thành tựu ba bậc Đồng, Bạc, Vàng, mấy thành tựu bí mật, mốc quà và danh hiệu. |
| `src/thanhtuuve.js` | 150 | Thẻ Thành tựu trong Sổ trại: đường mốc quà, danh hiệu, mấy việc sắp đạt, rồi từng nhóm thành tựu. |
| `src/theghim.js` | 150 | Nút ghim trên các hàng và bảng, và thẻ mục tiêu đang ghim ở cột trái màn hình chính. |
| `src/thula.js` | 250 | Sinh vật huyền bí tới trại ở: con nào cũng bước ra từ một chuyện đã kể từ trước. |
| `src/thula3d.js` | 550 | Bảy con vật lạ đi lại trong trại: mỗi con một dáng đi, một chỗ quen và một cách đáp lại khi được vuốt. |
| `src/thulabang.js` | 150 | Bảng của mấy con vật lạ: thẻ từng con (cho ăn, chuyện đã nghe) và trang sưu tầm trong Sổ trại. |
| `src/thulachu.js` | 350 | Lời kể của bảy con vật lạ: ba cảnh mỗi con, câu nói khi cho ăn và khi vuốt. |
| `src/thulahinh.js` | 50 | Tự sinh bằng ve/thula.py: [cao trong cảnh, điểm chạm đất x, y] của từng dáng sinh vật. |
| `src/tin.js` | 50 | Thư báo của HPVN: máy chủ bỏ vào hộp thư với kind 'tin', cú mang tới, người chơi tự mở. |
| `src/trandau.js` | 350 | Trận Quidditch chiều thứ Bảy trên sân tập: hai đội ba người, năm bàn thắng rồi đuổi trái Snitch. |
| `src/trangnha.js` | 250 | Trang hoàng Hang Sóc theo lễ: cờ bốn Nhà, bí khắc với đèn cam, dây đèn nhấp nháy. |
| `src/tro.js` | 500 | Cửa vào mười một trò: bảng người giữ trò, khung nhúng, nhận kết quả và trả quà. |
| `src/troidem.js` | 50 | Trời đêm phía sau đồi: chỉ hiện khi máy quay ngẩng lên xem pháo hoa. |
| `src/truyenle.js` | 200 | Lời của ba mùa lễ. |
| `src/truyentet.js` | 300 | Truyện Tết Hang Sóc. |
| `src/tudo.js` | 100 | Tủ đồ của mọi người: mùa đông mặc bộ áo ấm (assets/dong/), hết đông mặc lại đồ cũ. |
| `src/tuyet.js` | 200 | Mùa đông: mỗi sáng sáu đống tuyết trong sân, quét hết thì người tuyết lớn thêm một phần. |
| `src/vatlieu.js` | 50 | Đống vật liệu bên cạnh món lớn đang được góp tiền: mỗi phần góp thì có thêm một món chở về. |
| `src/vatnho.js` | 400 | Vật nhỏ cho trại sống động: bướm quanh bụi hoa, chim cổ đỏ xuống nhặt thóc rồi bay khi có người lại gần, cá quẫy dưới suối. |
| `src/viecdat.js` | 150 | Việc riêng của hai khu đất cuối: bãi phù sa bên kia suối (mỗi sáng bới được một món nước để lại) và vòng nấm hát ở bìa rừng (mỗi tối học một bài). |
| `src/viecdat3d.js` | 300 | Hình và cách chơi của hai việc ở khu đất cuối: ụ phù sa bên kia suối (chạm ba lần thì bới xong) và vòng nấm hát ở bìa rừng (nghe rồi chạm lại đúng thứ tự). |
| `src/viecmoi.js` | 50 | Cửa vào của việc ở phố và lời nhờ riêng của bạn thân. |
| `src/viecnoi.js` | 200 | Nối việc ở phố (viecpho.js) và lời nhờ riêng của bạn thân (than2.js) vào trại: hàng trong thẻ Hôm nay, dấu nhỏ trên đầu người đang nhờ, mốc gọi mưa, chụp ảnh, gặt. |
| `src/viecpho.js` | 250 | Việc ở phố: xong chương sáu thì mỗi tuần một tiệm ở Hogsmeade nhờ ba việc nhỏ (mang hàng, việc tay, việc bếp). |
| `src/viecphobang.js` | 150 | Bảng việc ở phố: lời nhờ của tiệm tuần này, ba việc, đoạn kết khi xong và sổ ghé tiệm để đọc lại. |
| `src/viecphochu.js` | 750 | Chữ của việc ở phố: mỗi tiệm một chuyện kể trong năm lần nhờ. |
| `src/viectham.js` | 700 | Lớp hình của việc lúc đi thăm: hàng nút ở trại bạn (ăn vặt, tìm đồ, đóng dấu, khen góc), món giấu trong sân, huy hiệu trên biển trại, và ba bảng: sổ khách, đồ giấu, đề tuần. |
| `src/vuon.js` | 1650 | Đồ đạc trong sân vườn: mỗi loại vẽ một lượt cho mọi bản đang có trên đất. |
| `src/world.js` | 1350 | Cảnh Hang Sóc: đồi, suối, ao, vườn táo, lò gạch, chuồng bò, nhà Weasley, nhà kho và xe bay của bác Arthur. |
| `src/xaydung.js` | 1000 | Chế độ xây tự do: chọn món ở khay dưới, kéo trên lưới ô, xoay, đặt, bán lại hoặc cất. |
| `src/xemlai.js` | 300 | Chuyện đã qua: mọi cảnh truyện đã xem, xếp theo chương, bấm là diễn lại. |
| `src/xuongbang.js` | 100 | Xưởng trong nhà kho: Fred và George sơn lại đồ cũ thành đồ giỡn, mỗi ngày ba món, đổi bằng nông sản dư. |

### Mẫu cho máy chủ HPVN

| Tệp | Dòng | Nói về |
|---|---|---|
| `may-chu/cupnha.js` | 100 | Cúp Nhà theo luật mới, viết sẵn cho máy chủ HPVN. |
| `may-chu/firestore.js` | 50 | Mẫu gắn vào Firestore. db là Firestore của Admin SDK; mỗi khoá (uid, `kho:`, `ma:`, `cua:`, `nhom:`) một tài liệu, đọc hết rồi mới ghi, đúng luật giao dịch của Firestore. doc() đọc ngoài giao dịch: danh sách bạn có thể tới bốn mươi trại, khoá cả bốn mươi thì chủ trại không lưu được. |
| `may-chu/trangtrai.js` | 1150 | Phần máy chủ của trang trại mới, viết sẵn để HPVN gắn vào Cloud Function. |

### Kiểu dáng (thứ tự nạp ở `index.html`)

| Tệp | Dòng | Nói về |
|---|---|---|
| `css/anh.css` | 350 | Máy ảnh và album |
| `css/banbe.css` | 750 | Thăm trại bạn, nhóm làng, cài đặt, sổ giống |
| `css/canh.css` | 650 | Diễn cảnh, lời thoại, đồng hồ chín kim, vẽ bùa |
| `css/chatlieu.css` | 300 | Khung hẹp, chất liệu giấy, gỗ, nút nổi |
| `css/cuahang.css` | 500 | Cửa hàng Hẻm Xéo |
| `css/cup.css` | 800 | Cúp Nhà, đơn chờ, sửa sang, hội mùa, bản đồ màn của các trò |
| `css/gio.css` | 550 | Thẻ giờ và bảng giấy |
| `css/hoican.css` | 150 | Hội cân tuần và quà chọn một trong ba |
| `css/homnay.css` | 400 | Quà trong ngày, giống lạ, màu nhuộm, chặng Cao Thủ |
| `css/khay.css` | 700 | Khay hạt dài, sổ cân, sổ trại, trận Quidditch, lời nói nhỏ |
| `css/khaylon.css` | 600 | Khay Xây dạng lưới, hoàn tác, bố cục, bộ đồ |
| `css/lepho.css` | 150 | Lời nhờ riêng, việc ở phố, ba mùa lễ |
| `css/manhinh.css` | 250 | Máy nhỏ và màn xoay ngang |
| `css/nen.css` | 650 | Phông, màu dùng chung, thẻ đơn, khay hạt, bong bóng, lời nhắc |
| `css/ruong.css` | 200 | Chạm ruộng, giờ chờ, mua và xây, nút Gặt hết |
| `css/sotrai.css` | 650 | Bảng Hôm nay ba ngăn, thẻ ghim, chuyện đã qua, hai cách trả |
| `css/tet.css` | 300 | Hội Tết |
| `css/tham.css` | 250 | Việc lúc đi thăm, lời nhắc |
| `css/thanhtuu.css` | 400 | Thẻ Thành tựu, thẻ báo huy chương mới, sổ đăng ký thi Cúp Nhà |
| `css/xay.css` | 300 | Chế độ xây và đổi mái |
| `hog.css` | 1300 | Các bảng của làng Hogsmeade và tiếng nói của bà Rosmerta. |
