# Kế hoạch nâng cấp (chủ game giao 2026-12-24)

Yêu cầu: làm hết các việc đã đề xuất, kỹ, đẹp, có chiều sâu, giữ chân người chơi; tự chấm và sửa tới khi trên 9 điểm. Được dùng Antigravity và Blender không cần hỏi. Không commit, không cập nhật trang riêng tư khi chưa được bảo. Không sửa `public/sprites`, `tools/previews/hogwarts-rogue`, hai bản làng quê cũ và `src/` của game đang chạy.

## Quyết định thiết kế
- Trò mới nằm ở `tro/` trong thư mục này, chép từ `public/minigames/` rồi sửa, để game đang chạy không đổi. Khung chung `tro/khung.js`, `tro/khung.css`.
- 9 môn Cúp ứng với 9 kim: Molly nông trại, Arthur Gỡ Ấn, Ron Chiếm Thành, Ginny Khảm Ngọc (hộp trang sức dì Muriel), Fred Vườn Thủ, George Soi Tranh, Percy Số Học, Charlie Sinh Vật, Bill Kính Màu.
- Trò mở khi người đó về nhà; trại chuyển từ bản cũ thì mở sẵn trò đã qua màn. Quà là đồ giúp việc trại, ba màn thắng đầu mỗi ngày, không trả Sickle.
- Giữ 150 màn, giữ luật và cách tính điểm. Giữ tên ô số màn trong bản lưu như game cũ để máy chủ Cúp đọc được.
- Vườn Thủ: sân dọc, thần lùn đi từ hàng rào trên xuống nhà phía dưới. Soi Tranh: ảnh chụp từ cảnh 3D, đổi vật thật. Kính Màu: tranh kính dựng bằng mã.
- Đổi mùa dời sang thứ Bảy. Cúp: bốn đồng hồ cát trước nhà, nhà thắng tuần treo cờ.

## Tiến độ (đánh dấu khi xong và đã thử)
- [x] 1 Hình đợt 2 (`ve/hang2.sh`, chạy lại được, chỉ vẽ hình còn thiếu; xong thì `python3 tach.py`)
- [x] 2 Khung nối trò với trại, quà giúp việc (`node thu/tro.mjs` thử cả đường đi; còn thiếu: món kỷ niệm màn 10 trong khay Xây, xem khi có hình)
- [x] 3 Gỡ Ấn (còn chờ hình nền b-arthur → `tro/hinh/go-an-nen.webp`)
- [x] 4 Khảm Ngọc (`tro/kham-ngoc-hinh.js`; chờ nền b-ginny → `tro/hinh/kham-ngoc-nen.webp`)
- [x] 5 Chiếm Thành
- [x] 6 Sinh Vật
- [x] 7 Số Học
- [x] 8 Soi Tranh
- [x] 9 Kính Màu: đủ 30 ô vẽ tay, 43 tới 175 mảnh, cắt bằng dò tương phản đường chì (`ve/kinh.py`); bốn hình Vườn Thủ vẽ tay
- [x] 10 Vườn Thủ
- [x] 11 Cúp Nhà trong trại, đổi mùa thứ Bảy (`src/cup.js` luật, `src/cup3d.js` đồng hồ cát, `src/bangcup.js` bảng; thử `node thu/cup.mjs`, `node thu/mang.mjs cup`)
- [x] 11b Chương hai "Năm kim còn lại" (7 việc nối vào `STORY`, `CHUONG1 = 6`; cảnh trong `src/chuyen.js`; thử `node thu/canh.mjs fred,george,thu,percy,charlie,bill,canha`, PC=1 cho khung máy tính; ô kính chín cánh `src/cuaso.js`)
- [x] 12 Chống gian lận (`src/kiem.js`), kinh tế (`node thu/thunhap.mjs 30`), dọn trại cũ (`src/doitrai.js`, biển gỗ `src/bien3d.js`), quầy Gringotts (`src/ket.js`), đơn cú chờ thêm và sáu việc sửa sang (`NANG` trong `src/rules.js`); hợp đồng máy chủ ở `MAY-CHU.md`; thử `node thu/kiem.mjs`, `node thu/don.mjs`, `node thu/mang.mjs don,vi`
- [x] 12b Sửa sang thấy được trong trại: 6 món, mỗi bậc thêm một phần (`blender/suasang.py`, `assets/suasang/`, `bayNang` trong `src/rules.js`; thử `node thu/don.mjs`)
- [x] 12c Hội mùa (thử `node thu/hoi.mjs`, chống gian lận trong `src/kiem.js`) (giữ chân sau chương hai): mỗi mùa một hội 5 giỏ, mỗi ngày một giỏ, quà không phải Sickle, giỏ cuối cho món riêng của mùa (`blender/hoimua.py`: conghoa, duhe, thapbi, caythong; luật `HOI` trong `src/rules.js`, bảng ở phiếu mùa trong `src/main.js`)
- [x] 12d Ba sao mỗi màn (mục tiêu riêng từng trò, `sao:` trong `HSKit.create`), bản đồ 150 màn, bảng thắng mới có người giữ trò, lời thắng riêng từng người. Thử `node thu/sao.mjs`, `node thu/thang.mjs`
- [x] 12e Hộp pháo hoa Weasley (25/90/240/500/1000/2000 sao), Bột Tối Peru, máy quay ngẩng lên trời đêm (`src/troidem.js`, `src/phao.js`, `src/phaohinh.js`), dùng cả ở hai cảnh cuối chương. Thử `node thu/phao.mjs`
- [x] 12f Chuyện nhà mỗi ngày (`src/chuyenngay.js`): 28 mẩu, mỗi ngày một mẩu, có năm chuyện nhiều kỳ, tặng món nhỏ, đọc lại trong Sổ chuyện nhà. Bong bóng lời không còn che mặt người đứng cạnh, ở cả cảnh truyện. Thử `node thu/ngay.mjs`
- [x] 12g Chiều sâu nông trại + chương ba "Sinh nhật bác Molly" (chấm lần 1: trồng trọt chỉ 6,5 vì có 3 cây, 4 món). Thử `node thu/phepcay.mjs`, `node thu/choi.mjs dt 3`, `node thu/canh.mjs trung,man,tao,ken,vac,nhay,sinhnhat`. Thiết kế:
  - Ba cây phép, mỗi cây gặt một kiểu: `ken` thủy tiên kèn (Xuân, 15 phút, quét qua là kêu thành giai điệu, đất -1), `man` mận khí cầu (Hạ, 90 phút, hái là bay lên, đất -2), `cu` củ nhảy (Đông, 150 phút, nhảy tưng khi gặt, đất +1).
  - `trung` trứng gà (chạm chuồng gà, cho ăn lúa mì), `tao` táo (chạm cây táo, mỗi cây một lần mỗi ngày, tối đa 4 cây).
  - Vạc của Hermione (nhà, 2x2): `keo` kẹo kèn (ken 2, sua 1), `nuoc` nước mận bay (man 2, tao 1), `sup` súp củ nhảy (cu 2, dau 1). Lò thêm `banhtao` bánh táo (tao 2, lua 1, trung 1).
  - Sổ công thức: làm món nào nhiều thì lên tay nghề (3 bậc), mỗi bậc món đó xong nhanh hơn. Không tăng Sickle.
  - Chương ba, 6 việc, mọi người giấu bác Molly chuẩn bị sinh nhật; cuối chương thả đèn trời buộc mận khí cầu, dùng góc máy ngẩng và trời đêm.
  - Đơn cú có món mới chỉ khi món đó đã mở; tiền mỗi đơn vẫn ≤ 500, thu nhập ngày không được tăng (đo bằng `node thu/thunhap.mjs 30`).
- [x] 12h Âm thanh: bảy bản nhạc (`nhac/nhac.py`, ba bài gốc), ba nền thiên nhiên, 17 tiếng động mộc (`nhac/tieng.py`), trình phát `src/nhac.js`, nút loa ba mức. Thử `node thu/am.mjs`
- [x] 12i Hội cân nông sản của bác Hagrid (`node thu/hoican.mjs`), món `bigiai`
- [x] 13 Chấm điểm từng trò và cả trại, sửa tới khi trên 9
- [x] 14 Chạy toàn bộ bài thử, cập nhật README, ghi nhớ, báo cáo

## Đợt 2: chơi dài hạn (chủ game giao 2026-12-25: "Làm cả bước 1: mở đất bên kia suối, cấp trại, món lớn; chưa làm phần chơi cùng bạn")
Lý do: mô phỏng 30 ngày cho thấy ai cũng mở hết 12 luống và mọi món sửa sang (120.700 Sickle), người chơi đều còn dư 149.475 Sickle, chuyện ngày lặp lại sau 28 ngày.
Luật giữ: thu nhập Sickle mỗi ngày KHÔNG tăng (Ít 5.621, Đều 10.391, Nhiều 36.959, 24 giờ 52.189, đo `node thu/thunhap.mjs 30`); mỗi đơn vẫn ≤ 500. Không làm thăm bạn, quà, việc chung của làng. Không commit, không cập nhật trang riêng tư. Hình dựng bằng Blender; Antigravity chỉ dùng khi thật cần nhân vật vẽ tay.
Lưới ô trong `src/dat.js` hiện là I0=-13..I1=12, J0=-20..J1=13, cạnh 0,73; suối ở z = streamZ(x) khoảng -6,5, sân nhà đã ở bên kia suối. Khu mới nằm ngoài lưới cũ, địa hình phải là phẳng (`groundY` đang dốc lên từ |x| > 11).
- [x] D1 Bốn khu đất (`KHU` trong dat.js, `s.khu`), mỗi khu có bụi rậm, đá, biển gỗ; mở thì dọn cỏ có hoạt cảnh, quây rào:
  - `ao` Bãi ven ao, đông, i 13..22, j -3..13, cấp 5, 12.000
  - `doi` Đồi cừu, tây, i -23..-14, j -3..13, cấp 10, 30.000, có đàn cừu
  - `sau` Vườn bên kia suối, tây bắc, i -23..-14, j -20..-10, cấp 18, 60.000
  - `rung` Bìa rừng bên kia suối, đông bắc, i 13..22, j -20..-9, cấp 26, 120.000
- [x] D2 Cấp trại không trần (`src/cap.js`): kinh nghiệm từ gặt, giao đơn, con vật, hội mùa, huy chương, sao trò. Mỗi cấp một thứ nhỏ (phân bón, món trang trí, giống cây, quyền mở khu); sau bảng quà thì quà xoay vòng, không bao giờ là Sickle. Trại đã chơi lâu được tính ngược từ `s.dem`. Kiểm `level` gửi lên HPVN trong `src/mang.js` vì đổi Galleon cần cấp 10.
- [x] D3 Giống mới, mỗi cây một kiểu: `dautay` dâu tây (hái xong mọc lại, ba lượt mới tàn), `sam` nhân sâm (nhổ thì hét, nhổ ban đêm lúc nó ngủ được thêm 1).
- [x] D4 Đàn cừu trên đồi (ăn lúa, cho len) và que đan tự động của bác Molly: `len` thành `ao` áo len chữ W.
- [x] D5 Bốn món lớn, mỗi món ba chặng, trả Sickle và nông sản, thợ làm 1, 2, 3 ngày thật, thấy mọc dần trong trại: Guồng nước 15k/40k/90k (sáng nào luống cũng ẩm sẵn), Cối xay gió 25k/80k/160k (lò nhanh hơn), Nhà kính số Ba 20k/60k/120k (luống ở gần coi như đúng mùa), Sân Quidditch 50k/150k/300k (chiều thứ Bảy cả nhà bay).
- [x] D6 Xe hàng Hẻm Xéo: thứ Bảy ghé, ba món trang trí mỗi tuần, chỗ tiêu tiền không cạn.
- [x] D7 Chống gian lận (`src/kiem.js`), MAY-CHU.md, dọn trại cũ, mô phỏng 90 ngày.
- [x] D8 Thử, chụp, sửa; chạy lại mọi bài; README, ghi nhớ, báo cáo.

Kết quả (2026-12-25):
- Thu nhập 14 ngày cuối của 90 ngày, chưa có phần này → có: Ít 5.534 → 5.361, Đều 10.865 → 10.034, Nhiều 39.913 → 39.808. Tiền còn thừa sau 90 ngày: Ít 356.380 → 35.405, Đều 823.705 → 12.850, Nhiều 3.325.835 → 1.772.590.
- Cấp trại ngày 30 / 60 / 90: Ít 36 / 55 / 69, Đều 55 / 83 / 107, Nhiều 121 / 208 / 296.
- Người chơi đều mở đất ngày 14, 22, 32, 59; tới ngày 90 còn cối xay chặng ba, nhà kính chặng ba và sân bóng chặng hai, ba để theo đuổi. Người mở game 10 tiếng mỗi ngày xong hết ở ngày 49, sau đó chỉ còn xe hàng, cấp trại, hội cân và Cúp Nhà.
- Đổi so với dự tính: thiệp lên cấp không tự bật ra nữa, người chơi bấm huy hiệu để nhận; cừu cho len nhanh gấp đôi bản nháp vì len từng làm nghẽn đơn của người chơi nhiều.

## Đợt 3: cân bằng (chủ game giao 2026-12-25: "cân bằng kinh tế, cân bằng game, nâng độ khó của mini game")
Đo trước khi sửa: món nấu rẻ hơn cả nguyên liệu (súp, kẹo, bánh bí); người mở game 10 tiếng xong hết ở ngày 49 rồi dư 1,77 triệu Sickle; khu đất đầu tiên phải chờ tới ngày 14 hoặc 21; Sinh Vật và Gỡ Ấn gần như không thể thua, Kính Màu không có cách nào thua, Chiếm Thành quá dễ tới màn 75.
- [x] Giá đơn suy ra từ bảng `GIA`, cú mệt từ đơn thứ 25 và 41 trong ngày (`CU_MET`; từ Đợt 11 là 21 và 37).
- [x] Đất đầu tiên rẻ hơn: Bãi ven ao 12.000 → 6.000, Đồi cừu 30.000 → 20.000. Hàng góp cho chặng hai và ba của món lớn bớt khoảng một phần ba tới một nửa.
- [x] Đường cấp chậm và đều hơn: `canCap(n) = 96 × min(n, 60)`. Trại lưu trước đó giữ cấp cũ ở `capGiu` nên không mất đất, không mất quà.
- [x] Tu bổ không có điểm dừng cho bốn món lớn, dây cờ bốn màu rồi đổi sang vàng kim.
- [x] Tám trò khó dần theo một đường chung (`dich` trong `thu/maytro.mjs`), con số từng màn ở `tro/muc.js`. Luật mới: Khảm Ngọc có số khối, Kính Màu có giờ và số lần gắn nhầm, Sinh Vật và Soi Tranh tính giờ chặt hơn, Gỡ Ấn bớt đồ trợ giúp, 150 bàn Số Học mới, vua lùn hết kiên nhẫn sau 80 giây. Thua ba ván liền thì ván sau nhẹ bớt.

Kết quả máy đo, 90 ngày:
- Thu nhập 14 ngày cuối: Ít 5.361 → 5.174, Đều 10.034 → 9.814, Nhiều 39.808 → 16.500, máy cày 24 giờ 70.878 → 23.976.
- Khu đất đầu tiên: Ít ngày 21 → 10, Đều ngày 14 → 7. Người mở game 10 tiếng không còn lúc nào hết việc: ngày 90 vẫn còn sân bóng chặng ba và các lần tu bổ.
- Cấp trại ngày 30 / 60 / 90: Ít 22 / 33 / 41, Đều 33 / 49 / 61, Nhiều 67 / 104 / 140.

## Đợt 4: nâng tới mức hàng đầu (chủ game giao 2026-12-25: "sửa tất cả, làm đến khi nào bạn tự chấm game trên 9, khắt khe vào")
Chấm khắt khe trước khi sửa: 5,8/10 (cảnh vật 8; trồng trọt 7; truyện 7; tám trò 6,5; tải 6,5; phút đầu 6; giao diện 6; giữ chân 5,5; nhân vật 5; sẵn sàng phát hành 4; online 2; âm thanh chưa chấm). Thước: 10 là game nông trại hàng đầu. Vẫn không commit, không đụng trang riêng tư, không tăng thu nhập Sickle.
- [x] E1 Giao diện: lời nhắc và hai cột nút tự né theo cỡ thật (`datKhung`), bong bóng tự tìm chỗ trống (`choTrong`); bài thử mới `thu/giaodien.mjs` soi năm cỡ màn qua mọi đơn.
- [x] E2 Mở đầu: 22 giây xuống 8,6 giây là chạm được ruộng; bàn tay mẫu (`chiTay`) dẫn tới lúc giao đơn đầu; cảnh đồng hồ dời sang sau đơn đầu; bài thử `thu/modau.mjs`.
- [x] E3 Vườn Thủ: Vạc Nổ hạ một lùn khổng lồ, soạn lại 150 màn. Máy "giỏi" cũ chỉ bấm nhanh nên đo sai; máy có chiến thuật nằm ở `thu/caotay.mjs`.
- [x] E4 Nhân vật: 41 hình mới bằng Antigravity (dáng đi, dáng làm, dáng vui của 11 người; lễ phục Bill và Fleur; mèo, chim cổ đỏ). `src/sinhhoat.js` cho mỗi người việc riêng và lịch trong ngày. Sinh lại lời vẽ `ve/loi-ve6.py`, tách nền `ve/tach6.py`.
- [x] E5 Ruộng ban đêm sáng hơn; chim, bướm vẽ tay (`src/vatnho.js`), mèo Crookshanks vuốt được (`src/meo.js`).
- [x] E6 Chương bốn đám cưới Bill và Fleur (`src/chuongbon.js`, `src/canhcuoi.js`), album ảnh, lai mười sáu giống lạ (`src/laigiong.js`, `src/sogiong.js`).
- [x] E7 Sang thăm và giúp bạn qua lò sưởi Floo, báo lỗi tự động, thư báo HPVN; máy chủ viết sẵn `may-chu/`, chưa chạy trên Firestore thật.
- [x] E8 Cài đặt, bàn phím, bản nháp khi mất mạng. Xoay góc nhìn (thêm ngoài danh sách).
- [x] E9 `dong-goi.mjs`, `thu/goi.mjs`, `thu/tatca.mjs`; cổng kiểm của dự án chạy luật bản 3D (`farm3d_rules`).
- [x] E10a Sáu quà mốc cấp (`blender/moccap.py`), máy chủ viết sẵn soi lại cấp, thư và Sickle (41 điều kiểm).
- [x] E10b Đỡ lặp: 56 đơn cú mỗi đơn bốn lời (`src/loidon.js`; một câu nghe lại sau chừng 56 đơn, trước là 20), chuyện nhà 42 lên 69 mẩu, lời nói bâng quơ 86 lên 170 câu theo mùa và trời.
- [x] E10c Dòng đơn cú rộng hết khung, lời nhắc xây tắt khi bấm Xong, thẻ hạt giống trên máy tính rộng hơn.
- [x] E10d Lửa trại buổi tối: mười ba dáng ngồi (`ve/loi-ve8.py`), bếp lửa (`blender/luatrai.py`), `src/luatrai.js`, bài thử `thu/luatrai.mjs`.
- [x] E10e Soi Tranh: gần nửa số chỗ khác nhau mờ tới mức không thấy, giờ mỗi cảnh soạn tay các vật bỏ đi, thêm vào, đổi màu (`ve/soi_vat.py`), soạn lại 150 mốc giờ.
- [x] E10f Người trong trại sống động hơn: 73 dáng có khớp cổ, 62 dáng biết chớp mắt (`ve/khop.py` ra `src/khop.js`), đầu gật theo lời nói, ngực thở; hai chân đánh đổi trước sau, bước khớp quãng đường (trước đó chân bị bóp thành mũi nhọn giữa bước); bài thử `thu/songdong.mjs`.
- [x] E10g Chạm: việc đang chờ (trứng, sữa, bánh, táo) được nhường trước người đi ngang. Trước đó George đứng chắn chuồng gà thì chạm vào ra bảng mời Soi Tranh; người chơi máy kẹt vì chỗ này 2 trên 9 lần.
- [x] E10h Mùa đông giữa trưa hết cháy sáng (`DONG` trong `src/light.js`), chân đồi quanh khu đất lượn sóng thay vì thẳng tắp (`phang` trong `src/dat.js`), bong bóng mời chơi né chuồng gà, bò, lò, vạc (`viecO`).
- [x] E10 Chạy lại toàn bộ, chấm lại. E11 Tài liệu, báo cáo.

## Đợt 5: nhẹ và mượt (chủ game giao 2026-12-25: "xử lý cho chạy mượt, nhẹ nhất có thể trên trình duyệt web, có thể giảm poly, nén gzip")
Đo trên máy Mac M4 với Chrome giả lập điện thoại 390 × 844, trại cuối game. Chưa đo trên điện thoại thật.

| | Trước | Sau |
|---|---|---|
| Tam giác mỗi khung, kể cả bóng đổ | 1.006.594 | 518.112 |
| Bộ nhớ lưới 3D | 46,7 MB | 15,6 MB |
| Bộ nhớ hình của cảnh đang thấy | 112 MB | khoảng 80 MB |
| Card đồ hoạ vẽ một khung (đo luân phiên ba lượt) | 4,4 tới 4,9 mili giây | 3,1 tới 3,7 mili giây |
| Vào trại, bộ xử lý chậm 6 lần | 3,3 giây | 2,0 giây |
| Trại mới, tải trong sáu giây sau khi vào | 7,3 MB, 111 tệp | 1,3 MB, 47 tệp |
| Trại mới, tải trước khi vào | 2,4 MB | 2,1 MB |
| Cả gói, chưa tính bản nén sẵn | 39,1 MB | 34,1 MB |

- Cách làm nằm ở mục *Nhẹ và mượt* trong `README.md`; việc của máy chủ ở mục *Gửi tệp tĩnh* trong `MAY-CHU.md`.
- Hình trước và sau so bằng mắt ở 12 cảnh (hai cỡ màn hình; ngày, đêm, mưa, đông, phóng to nhà và ruộng): không thấy khác, chỉ lệch hạt cỏ và bóng người đi lại.
- Còn nặng nhất: viền mực của nhà (chừng 28.000 tam giác), tán cây và bụi hoang. Muốn nhẹ thêm nữa thì phải đổi nét vẽ, nên dừng ở đây.

## Đợt 6: mỗi trại một dáng (chủ game giao 2026-12-26: "Cho dời nhà và xưởng, thêm màu và kiểu mái; chưa sửa địa hình")
- [x] Dời Hang Sóc và chỗ đậu xe bay của bác Arthur tới bất cứ chỗ nào còn trống trên đất đã mở. Nhà kho vốn đã dời được từ trước. Người nhà, lối đá, bụi cây, khói bếp và mọi cảnh truyện đi theo.
- [x] Nhà đứng chắn trước ruộng thì mờ đi khi trỏ vào luống phía sau; lúc xây có nút Nhìn xuyên.
- [x] Bốn kiểu mái (ngói gốc, rơm 8.000, vảy cá 18.000, cỏ hoa 35.000 Sickle), ba bộ mới dựng bằng Blender trên đúng khung nhà cũ.
- [x] Tám màu mái, tám màu tường, tám màu khung và cửa cho nhà; nhà kho sơn được mái tôn, ván gỗ, khung. Màu bốn Nhà và vài màu cơ bản cho không, còn lại 2.000 Sickle một màu, mua một lần dùng mãi. Giá do Claude đặt, chủ game chưa góp ý.
- [x] Khách sang thăm thấy đúng nhà của chủ trại; bốn trại bạn học mỗi trại một kiểu.
- [x] Luật máy chủ (`src/kiem.js`) soi hai phần mới; không thêm Sickle cho ai.
- Chưa làm theo đúng lời giao: đào suối, đắp gò, đổi địa hình.

## Đợt 7: áo mùa đông, cửa hàng, năm căn nhà (chủ game giao 2026-12-26: "Vẽ khăn, mũ, áo ấm cho mọi nhân vật rồi ghép vào mùa đông" và "Làm cửa hàng Hẻm Xéo và dựng năm căn nhà bằng Blender, chỉ để trang trí")
- [x] Áo mùa đông cho 71 dáng (Antigravity, `ve/hang9.txt`, ghép bằng `ve/tach9.py`): đủ cả 71, đã nhìn từng hình.
- [x] Mùa đông cả nhà thay áo cùng một khung hình, hết đông mặc lại đồ cũ (`src/tudo.js`).
- [x] Nút Cửa hàng riêng dưới nút Xây, bốn gian Nhà cửa, Trang trí, Nông trại, Sưu tầm. Bấm Đặt mới trừ tiền. Món không bán ghi rõ cách kiếm.
- [x] Năm căn nhà dựng theo tranh bản cũ (`blender/xom.py`): chòi trà, tháp cú, nhà trên cây, nhà gỗ của bác Hagrid, tiệm của Fred và George. Đặt đâu cũng được, xoay bốn hướng, sơn riêng từng căn, bán lại đúng giá mua. Tổng cộng 230.000 Sickle, không căn nào cho thêm hàng hay Sickle. Giá và cấp mở do Claude đặt, chủ game chưa góp ý.
- [x] Luật máy chủ (`mon-nha` trong `src/kiem.js`): bắt nhà chưa tới cấp, nhà trùng, nhà không trả tiền.
- [x] Bày cả năm căn: 9,3 tới 9,6 ms mỗi khung, không bày: 9,4 tới 10,0 ms (điện thoại giả lập, đo luân phiên hai lượt, máy đang bận), tức là không chậm hơn.

## Đợt 8: mười một lỗi hình, lượt chấm thứ hai (2026-12-26, bản trước 6,5/10)
- [x] Mảnh lạ trên sân, đồ chồng vào nhau, lối đi và suối, khói, dây cờ, cánh thông, tuyết mùa đông.
- [x] Lỗ thủng sau cửa sổ nhà: thêm vách tối bên trong (`lot` trong `src/world.js`).
- [x] Đuôi bong bóng không vẽ chéo qua bong bóng khác (`pin` trong `src/main.js`).
- [x] Trại của bạn: nhà, biển tên, người của trại đó.
- [x] Soi Tranh: bỏ 63 vệt màu đánh dấu, 24 cảnh nay chỉ khác nhau ở đồ vật thật, đèn tắt hay sáng (`ve/soi_vat.py`, rồi `ve/soi_tuoi.py`, rồi `node thu/soanman.mjs --write soi-tranh`).
- [x] Gỡ Ấn: tấm gỗ phóng to và canh giữa, bỏ vòng cam và vết ấn chìm.
- [x] Danh sách trò: mỗi trò một màu, một tranh (`ve/thetro.py`), mặt người giữ trò ở góc.
- [x] Kính Màu: đường chì cong mượt, mảnh nhỏ cũng có số (`ve/kinh_muot.py`). Số mảnh, số màu, màn chơi giữ nguyên nên ván dở của người chơi không hỏng.
- [x] Vườn Thủ màn ngang: hai mảng vườn vẽ liền với sân, mỗi bên một cảnh (`ve/vuon_ben.py`), bỏ hai dải xanh cạnh cứng. Bong bóng sát mép trên chĩa đuôi ngang vào mặt người. Xe hàng chừa lối đi và chặn đường đi; cả nhà không chọn chỗ đứng khuất sau cây.
- [x] Lỗi nhỏ: tay chỉ né lời nhắc, mặt trăng ban đêm, lúa bớt sáng ban đêm, thẻ hạt khoá đặc màu, hình bụi hoa và bồn hoa đủ lá, hai bên Vườn Thủ trên máy tính, chữ tiếng Anh trong Khảm Ngọc, món lớn tự đặt không sát hàng rào.
- [x] Áo mùa đông: xem Đợt 7.

## Đợt 9: lỗi còn lại sau lượt chấm thứ ba (chủ game giao 2026-12-26: "sửa tiếp", chỉ bằng mã và Blender; bản trước 7,0 và 6,8)
- [x] Không ai đứng xuyên bàn, dây phơi, thùng heo: nhà tự ghi ô sân đang bị chiếm (`doSan` trong `src/world.js`, `nav.chanThem` trong `src/dat.js`). Bong bóng của người ngoài màn hình nằm ở mép, có mũi tên chỉ hướng. Lời nhắc trên điện thoại nằm ngay dưới thanh đơn.
- [x] Suối gợn mềm, bọt mỏng; mưa có vòng nước và lối đi ướt; hoàng hôn vàng ấm; luống mùa đông phủ tuyết từng mảng.
- [x] Ba dáng cây mới và tán nhiều sắc, đá bờ suối đứng thành cụm, cỏ có mảng ba lá và hoa dại, lối đất nối tới cối xay, nhà kính, chuồng cừu, sân bóng. Món lớn tự đặt không che món khác.
- [x] Dựng lại bằng Blender: mái cỏ liền tấm có viền rủ, chân heo (mái rơm vẫn còn một khe thủng cạnh ống khói, xem lượt chấm thứ tư); nhân sâm và dâu tây dựng lại trong `src/crops.js`.
- [x] Cảnh pháo hoa: máy quay lùi và mở góc, thấy trọn nhà, cả gia đình và bầu trời; pháo có vệt, có lõi sáng, hắt màu xuống sân.
- [x] Chiếm Thành bỏ đường thừa, huy hiệu quân về chân thành, lính to hơn. Gỡ Ấn: ốc bị che thì mờ hẳn. Vườn Thủ: cây gọn trong ô, thanh máu luôn ở trên cùng, hai bên vườn tối dần.
- [x] Bốn trại bạn học mỗi trại một bản vẽ (`bo` trong `src/banbe.js`). Trại Neville có Neville ra đón (`src/hinhban.js`, hình lấy từ bộ dân làng cũ), bỏ dây áo len và xe bay. Cây cao không đứng trước ruộng và chuồng bò.
- [x] Lỗi nhỏ: bờ ao tròn, lá thu có gân và đung đưa, khiên bốn nhà đúng thứ tự, huy hiệu Cúp Nhà mới, nền cỏ cho hình trong cửa hàng, lò sưởi không tự đứng trước lò bánh, đầu trang trò hiện hình trò thay cho mặt người bị lặp, chân người trong bảng thắng không mờ.
- [x] Cảnh cưới: bánh cưới lộ ra, chú rể mặc đồ cưới cả lúc khiêu vũ, khách không dồn vào một chỗ (`datNhom` trong `src/actors.js`), đá trước sân nhỏ lại.
- Soi Tranh giữ tranh tả thực: chủ game quyết ngày 2026-12-26 ("bỏ sửa phần soi tranh, giữ tranh tả thực"). Không tính là lỗi.

## Đợt 10: chín lỗi hình sau lượt chấm thứ tư (chủ game giao 2026-12-26: "Sửa cả chín lỗi", chỉ dùng mã và Blender, không vẽ thêm hình)

- [x] Dâu tây (`quaDau` trong `src/crops.js`): năm lá đài nhọn ôm vai quả, phồng cùng quả khi chín; quả thót đuôi, có hạt.
- [x] Nhân sâm (`mandrake`): củ một khối có nếp và ngấn, tay chân là rễ cong, mi mắt liền nét, không còn lá đâm qua mặt. Bề mặt loại 6 trong `src/kit.js` là vỏ nhám, không bóng.
- [x] Mái rơm: khe thủng do `loc_mat` (`blender/hangsoc.py`) dò quá thưa nên bỏ nhầm mặt của bó rơm nằm dưới. Nay có `DO_DAY` dò theo lưới cho mặt nhỏ, chỉ bật cho mái rơm.
- [x] Bong bóng ở mép: mũi tên mọc ra từ viền (`muiTen` trong `src/main.js`); nhiều bong bóng cùng mép thì xếp thành một hàng.
- [x] Pháo hoa trên máy tính: máy quay lùi và cúi xuống, thấy đủ chân mọi người.
- [x] Điện thoại xoay ngang: lời nhắc nằm ở cột trái, dưới thẻ ngày.
- [x] Chỗ đứng trước nhà: Ginny sang trái bác Molly, Ron và Hermione tách ra.
- [x] Trại bạn: ghế và xích đu cách luống, nhà, chuồng ít nhất một ô (`satQua` trong `src/banbe.js`, có bài thử trong `thu/banbe.mjs`).
- [x] Chiếm Thành: vương miện của thành trùm nằm trên huy hiệu quân của chính thành đó.

## Đợt 11: lối chơi (chủ game giao 2026-12-26: "làm tất cả"; bản trước chấm lối chơi 6,8/10)

Bảy lỗi tìm được khi chơi thử:
- [x] Mua luống rồi bán lại không còn bị nghi gian và khoá đổi Sickle (`tienLuong`, `cuaCai` trong `src/kiem.js`).
- [x] Cả tám trò giữ ván dở (trước đây năm trò mất ván khi thoát giữa chừng).
- [x] Chương một rơi vào mùa đông: bác Hagrid mở hầm cho đúng phần còn thiếu, một lần mỗi việc (`hangHam`); đất đóng băng thì nói rõ còn mấy ngày.
- [x] Đồng hồ chín kim hiện đủ khuôn mặt cả nhà, kể cả Fred, George, Percy.
- [x] Kính Màu sáu màn ghi 90.000 giây: đo lại giờ, màn nào cũng có số thật.
- [x] Nhà kính bậc 3: giờ còn lại game báo khớp giờ thật (`conLai`).
- [x] "Chơi lại từ đầu" hỏi lại, nút chính là giữ trại.

Lỗi nhỏ sửa kèm: đóng trò này mở ngay trò khác không còn kẹt màn hình; mất mạng lúc mở game thì game tự thử lại; bong bóng không bao giờ đè nhau; khung vừa thấp vừa hẹp (320×440) xếp như màn dọc, trước đó khay hạt bị ép dẹp; tay chỉ không che nút.

Nâng cấp lối chơi:
- [x] Chọn đơn: đơn chính đổi được sau truyện, mỗi sáng có một đơn lớn hẹn hai ngày và một đơn trả bằng đồ, mỗi ngày tối đa ba đơn nhỏ. Giao mà làm thiếu hàng cho việc của người nhà thì nhắc trước (`layMat`).
- [x] Đồ dư: sạp làng trong bảng Hội mùa, năm mốc quà mỗi mùa, không trả Sickle.
- [x] Bớt chờ: lò, vạc giữ ba mẻ, ghế đan hai; vun gốc hai lần mỗi vụ, mỗi lần cây lớn thêm 10%.
- [x] Bảng "Hôm nay": ba việc và một mục tiêu mùa. Bong bóng tối đa 4 cái ở điện thoại, 6 cái ở máy tính.
- [x] Gặt khéo: quét kín cả luống trong một lần chạm thì nặng cân hơn; quét thiếu thì game nói còn bỏ sót.
- [x] Mùa Đông: quét tuyết, nặn người tuyết. Dựng bằng mã, không vẽ thêm hình.
- [ ] Chơi cùng bạn: chờ máy chủ HPVN.

Đo bằng người chơi máy ở nhịp giờ thật (`node thu/thunhap.mjs`), trước và sau:

| Kiểu chơi | Sickle mỗi ngày sau truyện | Xong truyện | Phần thời gian có việc làm | Lúa dư |
|---|---|---|---|---|
| 1 lần, 15 phút | chưa đo riêng | ngày 28 → 24 | 29–35% → 43–54% | hàng nghìn → dưới 50 |
| Ít: 3 lần, mỗi lần 8 phút (thu nhập: 6 phút) | 5.184 → 5.310 | ngày 12 → 8 | 66–81% (sau) | dưới 50 |
| Đều: 6 lần, mỗi lần 12 phút | 9.440 → 8.440 | ngày 5 (sau) | 52–63% (sau) | dưới 50 |
| Nhiều: mở game 10 tiếng | 19.151 → 17.037 | | | |
| Máy cày 24 giờ | 28.886 → 27.764 | | | |

Mục tiêu "có việc ít nhất 60% mỗi lần vào" CHƯA đạt với người chỉ vào một lần mỗi ngày. Đã thử cho máng bò và máng gà chứa ba bữa: thu nhập tăng 50 tới 80% nên gỡ ra. Muốn kéo thêm thì phải bằng việc không ra Sickle.

## Đợt 12: năm việc về hình (chủ game giao 2026-12-27: "làm tất cả các việc", chỉ dùng mã và Blender, không vẽ thêm hình)

- [x] Bóng và ánh sáng nhân vật: mặt trời luôn ở bên trái, viền bóng mềm theo cỡ bản đồ bóng (`src/light.js`, `vaoBac` trong `src/main.js`); người có khối sáng tối, bóng chạm đất hai lớp, xoay người không còn lúc mỏng như tờ giấy (`uFlip` trong `src/painted.js`).
- [x] Mặt đất nhiều lớp: bốn tấm nền dựng bằng Blender (cỏ ngắn, cỏ cao, đất, sỏi), cỏ cao mọc đúng chỗ nền tô cỏ cao, hoa dại mọc thành đám, mùa thu có lá rụng, mùa đông có ngọn cỏ ló qua tuyết.
- [x] Nước có chiều sâu: thấy đáy sỏi, có cá, bóng lá súng, vệt nước quanh đá, vòng mưa; mùa đông băng nứt có mép tuyết.
- [x] Dáng cây khác nhau: bạch dương, dương cột, liễu rủ, sồi già, thông đỏ, thông non (`src/caykhac.js`). Cây người chơi trồng giữ nguyên.
- [x] Chất liệu các bảng: giấy da, khung gỗ góc đồng, thanh ván, nút nổi (`blender/giao.py`, mục "chất liệu" cuối `style.css`).

| Đo trên máy Mac, điện thoại giả lập | Trước | Sau |
|---|---|---|
| Khung hình ban ngày, điện thoại | 10,1 ms | 10,5 và 11,2 ms |
| Khung hình đêm tiệc, điện thoại | 10,8 ms | 10,8 và 11,0 ms |
| Khung hình ban ngày, máy tính 2x | 23,3 ms | 22,7 và 21,2 ms |
| Số tam giác ban ngày, điện thoại | 544k | 613k |
| Vào trại, 4G giả lập và máy yếu (mức 3,9), máy rảnh | 3,7 giây | 3,7 giây |
| Như trên, đo xen kẽ chín lượt lúc máy bận | 3,96 giây | 3,96 giây |
| Bản đóng gói | 40,7 MB | 40,9 MB |

Cột sau có hai lượt đo: trước và sau khi tỉa bớt lá cây rừng, cỏ cao (630k xuống 613k tam giác). Cột trước chỉ có một lượt đo cũ, nên chênh lệch chừng 1 ms chưa kết luận được là chậm hơn. Chưa đo trên điện thoại thật.

## Đợt 13: vòng lặp tới 9 điểm (chủ game giao 2026-12-27: "chấm, đề xuất cải tiến, sửa liên tục cả phần hình ảnh lẫn gameplay đến khi nào đạt 9 điểm"; vòng một: hình 7,5, gameplay 8,4)

Cách làm: người chấm mới mỗi vòng, cùng một đề bài; Antigravity sửa theo bản giao viết sẵn; mỗi việc được đọc mã, xem ảnh và chạy bài kiểm trước khi gộp.

- [x] Bong bóng gọn: tin quan trọng (thư, giống lạ, bác Hagrid) luôn hiện, sự kiện có hạn đứng trước lời mời thường.
- [x] Lúa, suối và đất, người trong sân, mưa hai lớp có vòng gợn, hoàng hôn vàng mật.
- [x] Cảnh truyện có bố cục (không cắt người trên điện thoại), pháo hoa có vệt cong, khung ngẩng thấy cả nhà lẫn trời.
- [x] Heo, đèn cầu, cỡ người (Bill, Fleur, bác Arthur), bốn con cừu khác cỡ khác màu.
- [x] Giao diện: số trong giỏ tăng theo từng bó bay tới, món bằng 0 thì ẩn, thẻ cuối mờ dần, lời nhắc gặt tắt ngay khi chạm luống và không hiện lại sau ba lần gặt.
- [x] Các trò: màn đầu có bàn tay mẫu và lời chỉ (Chiếm Thành, Khảm Ngọc), "Chạm để đánh tiếp", sao tính đúng (Sinh Vật, Vườn Thủ), năm tranh đầu của Kính Màu sáng hơn, nút "Về trại" ở bảng thắng và thua.
- [x] Lông cừu có lọn, tuyết không phủ mặt.
- [x] Tuyết trên mái và quầng đèn.
- [x] Thao tác trên điện thoại.
- [x] Quà ngày chọn một trong ba, mỗi cấp một thứ nhìn thấy được.
- [x] Chậu giống lạ để khoe trong sân, kệ hạt đúng số giống, câu đố thay công thức, Sổ trại chia ba thẻ.
- [x] Chạy đủ bài, đưa vào thư mục thật, chấm lại vòng hai: hình 7,8, gameplay 8,7.

## Đợt 14: lỗi lối chơi từ lượt chấm vòng hai (chủ game bảo 2026-12-27: "chỉ sửa cái quan trọng, phần nhìn có thể bỏ qua lúc này")

Phần nhìn dừng ở đây: cảnh truyện, đất đá, mùa đông và hình người nhìn từ sau lưng chưa làm. Chỉ sửa thứ ảnh hưởng lúc chơi.

- [x] Người trong sân không giẫm lên luống; lời mời ở mép màn hình không che nhau; ốc trong Gỡ Ấn không đè nhau.
- [x] Lúa, đậu, dâu, nhân sâm chín nhìn là biết.
- [x] Sinh Vật không kẹt bàn khi chạm nhanh (`thu/chamnhanh.mjs`).
- [x] Chạm mặt người nhờ thì mở tờ đơn, chỉ nút Giao mới giao; mười lăm người có lời cảm ơn riêng (`src/loicamon.js`).
- [x] Ảnh không ghi tên người đang trú mưa; Cúc không khuyên để dành khi đơn chính cần sữa; cầm phân bò vẫn xoa được mầm; rải rào không tự buông (`thu/loichoi.mjs`).
- [x] Chương bốn mở từ cấp 14 thay vì 38, mỗi chặng một mốc cấp (từ 2026-12-31 mở từ cấp 12).
- [x] Hai khu đất cuối có việc riêng, giống lạ nấu thành màu sơn (`thu/viecdat.mjs`).
- [x] Ba màn đầu Chiếm Thành quân địch đợi mình ra tay (tối đa 25 giây); tab "Hôm nay" có lối vào tám trò; trại bạn vắng chủ có mẩu giấy; sang trại bạn không ai đứng trên luống (`thu/gopy.mjs`).
- [x] Trên điện thoại, xe hàng Hẻm Xéo và trận Quidditch mỗi tuần không còn bị lời mời khác giấu mất (`thu/lon.mjs`).
- [x] Chạy đủ bài, đưa vào thư mục thật, chấm lại gameplay: 8,8 (người chấm mới, 2026-12-27).

## Đợt 15: lỗi và việc người chấm vòng ba nói là phải làm để lên 9 (2026-12-27)

- [x] Thẻ cảm ơn trong bảng đơn thôi che đơn sau vài giây; tin của hầm bác Hagrid, đổi đơn, sạp làng, giỏ hội nằm ngay trong bảng thay vì bị bảng che.
- [x] Không chạm trúng người đang ẩn; khay hạt sang mùa thì về đầu; quét bắt đầu lệch mép luống vẫn làm luống đó.
- [x] Dấu khát và dấu mầm nằm giữa luống của nó. Mỗi mảng ruộng một dấu mầm, một đường quét vừa tưới vừa vun.
- [x] Món còn thiếu trong tờ đơn chạm được: cầm sẵn hạt, mở lò, mở vạc, hoặc đưa máy quay tới bò, gà, cây táo, cừu.
- [x] Đang cầm món mới trong Xây thì không nhấc nhầm đồ đã bày; nút đổi kiểu mái lên đầu khay; chữ nổi ở Vườn Thủ không bị mép cắt.
- [x] Khuấy vạc bằng ngón tay, mỗi ngày một lượt (`src/khuay.js`, `khuayVac` trong `src/viecdat.js`).
- [x] Năm chặng cưới và mỗi hội một giỏ nhờ việc tay thay vì góp hàng (`VIEC_TAY` trong `src/rules.js`). Số hàng ở các chặng khác tăng lên để thu nhập ngày không đổi.
- [x] Bài kiểm mới: `thu/vong3.mjs`, `thu/viectay.mjs`.
- [x] Chạy đủ bài, đưa vào thư mục thật, chấm lại gameplay: 8,7 (người chấm mới, 2026-12-27). Hai lỗi mức vừa kéo điểm xuống: lai giống im lặng và bong bóng thư Bill kẹt lại.

## Đợt 16: việc bắt buộc của vòng bốn (2026-12-27)

Luật giữ nguyên: Sickle mỗi ngày không tăng, phần thưởng mới không bao giờ là Sickle.

- [x] Gieo tiếp giống lạ đã có cạnh cây khác vẫn được phấn của giống khác (`thuPhan`). Bong bóng "Thư của Bill" và "Kim thứ mười" là hai cái riêng.
- [x] Trại bạn có mưa thì luống ướt; Khảm Ngọc không nhảy bàn khi lời nhắc tan; Chiếm Thành khuyên theo đúng ván vừa thua; cảnh truyện diễn lúc trời tạnh; đống tuyết to hơn và cắm xẻng đỏ.
- [x] Đang cầm hạt thì luống trống vụ trước trồng đúng giống đó hiện dấu hai mũi tên xoay (`Lap` trong `src/fx.js`).
- [x] Trại lớn tiếp sau 12 luống: mỗi khu đất cho thêm 2 luống, đủ bốn khu là 20 (`maxLuong` trong `src/rules.js`).
- [x] Liềm sắc dần ở 100, 400, 1.200 luống đã gặt, mỗi đường quét rộng hơn (`LIEM`, `tamLiem`).
- [x] Đơn của làng từ cấp 15, mỗi tuần một đơn, mười hai chuyện, gom hàng của nhiều khu; trả bằng món trang trí, phấn giống lạ và bốn màu sơn (`src/donlang.js`, cảnh ở `src/canhlang.js`).
- [x] Món từ 80.000 Sickle góp thành năm phần, mỗi phần một chuyến vật liệu và một câu chuyện (`gopXu` trong `src/cap.js`, `src/vatlieu.js`).
- [x] Ba chuyện ngắn ở cấp 8, 10, 12 (từ 2026-12-31 là 8, 9, 10) lấp quãng trước lá thư của Bill (`src/chuyengiua.js`).
- [x] Trang trí giá vừa: món kỷ niệm đã có thì nhờ bác Arthur làm thêm, 300 tới 1.200 Sickle (`THEM` trong `src/cap.js`). Đường đá, gạch, rào, bụi hoa rải được theo tay (`raiO` trong `src/xaydung.js`).
- [x] Vừa hết chương một thì mỗi lúc chỉ ba bong bóng; chuyện nhà và lò Floo đợi một, hai việc sau mới tới.
- [x] Bài kiểm mới: `thu/donlang.mjs` (luật), `thu/vong4.mjs` (màn hình).
- [x] Chạy đủ bài, đưa vào thư mục thật, chấm lại gameplay: vòng năm được **8,4**.

## Sau vòng năm: chưa làm, chủ game bảo dừng (2026-12-27)

Điểm vòng năm: phút đầu 9,0; tay 8,7; vòng chơi 8,4; nhịp 8,2; xây 8,5; truyện 9,4; tám trò 7,6; dễ dùng 7,9; ổn định 7,6; bất ngờ 9,1. Người chấm nhảy thẳng từ cấp 6 lên cấp 30, và báo cáo không nhắc tới đơn của làng, ba chuyện cấp 8, 10, 12 hay góp tiền năm phần.

Lỗi:
- [x] (Đợt 17) NẶNG, đã đo lại (vẽ 642, hiện 538 ở 390×844): Kính Màu chạm lệch chỗ vì `co()` ở `tro/kinh-mau.html:117` chỉ chạy khi cửa sổ đổi cỡ. Dùng `ResizeObserver` cho `#san` như Khảm Ngọc và Gỡ Ấn, thêm bài kiểm ba cỡ màn.
- [x] (Đợt 17) VỪA: xem thử mái thì hàng thẻ nhảy lên, nút Mua hiện đúng chỗ ngón tay (`src/bangao.js:27`). Chừa sẵn chỗ cho nút, hỏi lại khi giá từ 5.000 Sickle.
- [ ] NHẸ: Soi Tranh nhảy 11 điểm ảnh khi lời ngắn lại; lời Ginny che mục tiêu Khảm Ngọc ở 360×640; lúa gần chín trông như lúa chín; câu "Nắng gắt quá" nói lúc mưa hoặc đêm (`src/rules.js:317`); ống khói lò Floo và mái kho che người đang nói.

Việc nâng lối chơi người chấm đòi:
- [x] (Đợt 17) Lời nhờ dạy mua thêm luống ở đầu chương hai; thẻ Luống đất và hạt mới đứng đầu khay.
- [ ] Quãng cấp 6 tới 14: xem lại vì ba chuyện ở Đợt 16 chưa được người chấm nào chơi tới.
- [x] (Đợt 17) Đơn hằng ngày về sau lớn lên và có lựa chọn; bớt bong bóng cùng lúc.
- [ ] Mấy màn đầu Khảm Ngọc dễ hơn; Chiếm Thành chỉ rõ vì sao thua.

## Đợt 17: đơn hàng có lựa chọn, dẫn đường rõ hơn (2026-12-27)
Chủ game duyệt mục 1, mục 2 và hai lỗi ở trên, bảo chỉ sửa, không chấm lại.

- **Kính Màu**: `ResizeObserver` cho khung tranh, vẽ lại mỗi khi khung lời cao thấp đổi.
- **Khung mái và màu**: chừa sẵn chỗ cho nút Mua nên hàng thẻ đứng yên; từ 5.000 Sickle phải bấm lần hai (`HOI_LAI` trong `src/bangao.js`).
- **Đơn cả mâm** (`lonDan` trong `src/rules.js`): từ cấp 8, đơn cú có lúc xin thêm một món nhiều công. Cấp 10 khoảng 24% số đơn, cấp 30 khoảng 48%. Đơn nhỏ thưa dần: ngày 3, rồi 2 từ cấp 12, rồi 1 từ cấp 20.
- **Giao đẹp** (`src/than.js`): từ chương ba, kèm một món người nhờ thích thì được 1 tim (đơn cả mâm 2 tim), Sickle vẫn như cũ. Mỗi người mỗi ngày một lần. Đủ 3, 8, 15 tim thì người đó kể một chuyện và tặng một món bày sân. 13 người, 39 chuyện, đọc lại ở Sổ trại, thẻ Sưu tầm, hàng Thân thiết.
- **Dẫn đường**: bác Arthur nhờ cày thêm cho đủ tám luống, bấm là cầm sẵn luống trong Xây; thẻ Luống đất và hạt vừa mở đứng đầu khay; mỗi lúc ba bong bóng trên mọi màn hình, phần còn lại nằm ở Sổ trại, thẻ Hôm nay, "Đang chờ ngoài trại".
- **Sickle mỗi ngày** (24 hạt giống, `thu/daihan.mjs`): chơi nhiều 14.405 ± 53 (trước 15.564 ± 56), chơi đều 7.253 ± 72 (trước 7.277 ± 46). Người chơi nhiều nhận ít hơn chừng 7% vì hàng dồn vào đơn lớn chứ không ra chợ; muốn bù thì tăng `TY_MAM`, đang là 1,6.

## Chạm thẳng vào người giữ trò (2026-12-29)
Chủ game báo: bấm vào bác Arthur không hiện trò chơi.

- **Nguyên nhân** (`tapThing` trong `src/main.js`): bác Arthur bị bỏ khỏi danh sách người mời chơi, chạm vào bác bị tính là chạm vào xe bay. Nay chạm bác thì mời Gỡ Ấn, chạm xe thì vẫn là chuyện của xe. Bong bóng mời cũng đi theo bác.
- **Chạm vào mặt**: vùng chạm của người trước đây chỉ quanh ngực, nên chạm đầu người cao (Percy, Bill) lại trúng bác Molly hay ngôi nhà phía sau. Nay đo cả đoạn từ ngực lên đầu.
- **Bài kiểm mới**: `thu/chamnguoi.mjs`. Bài `tro` cũ chỉ bấm bong bóng mời nên không thấy lỗi này.

## Trò thứ chín: Xếp Kệ (chủ game giao 2026-12-29: "làm thêm sắp xếp đồ")
Xếp ba món giống nhau vào một ngăn thì được cất. Tính theo lượt nhấc, không có đồng hồ. Hình dựng bằng Blender, không vẽ thêm.

- **Người giữ trò**: chủ game đổi từ bác Molly sang Fleur cùng ngày, biết trước là người mới phải chơi tới phần đám cưới mới thấy. Trò mở khi Fleur tới ở (`mo` của `goods_sort` trong `src/luattro.js`). Chạm Fleur ra lời mời, chạm bác Molly vẫn là tờ đơn.
- **Quà**: không cho Sickle. Hộp bánh thêm 1 tim cho lần Giao đẹp kế tiếp, giữ nhiều nhất ba hộp. Vẫn chung ba phần quà mỗi ngày với các trò khác. Màn 10 được Kệ gia vị (`kegiavi`).
- **Cúp Nhà**: tính điểm từ 2026-12-29 (xem mục Ba môn mới của Cúp Nhà). Lúc đầu không tính vì máy chủ chỉ có môn cho tám trò cũ.
- **Độ khó** (máy tay thường, thắng ngay ván đầu): màn 10 khoảng 78%, màn 50 57%, màn 100 56%, màn 150 53%. Các màn cuối dễ hơn đường chung (48% và 36%) vì tủ khó hơn nữa thì hay kẹt cứng, không công bằng. Chưa đo trên người thật.
- **Đồ kèm theo**: thêm khay thì chỗ thừa cạnh khay được lấp bằng ngăn kéo hẹp; danh sách trò xếp ba cột trên máy tính, thẻ lẻ cuối nằm ngang trên điện thoại.
- **Mất tín hiệu chuột trên Safari** (máy Mac, bấm nhanh lúc máy bận): `pointerup`, rồi cả `pointerdown` kế tiếp, bị đổi thành `pointermove`; `mousedown` và `mouseup` vẫn tới đủ. Trước khi sửa, năm trong tám trò cũ bị hụt lượt: Chiếm Thành, Gỡ Ấn, Khảm Ngọc, Soi Tranh, Vườn Thủ. `buChuot()` trong `tro/khung.js` phát bù cho cả chín trò. Kiểm bằng `thu/matchuot.mjs` (Chrome) và `thu/webkit/chuot.sh` (nhân Safari). Trại chính (`src/main.js`) cũng nghe `pointerup` nhưng chưa kiểm.
- **Chủ game chơi thử** (2026-12-29): "game ổn", không yêu cầu sửa gì.
- **Đã kiểm** (2026-12-29): trình duyệt 85 trên 87 trong một lượt chạy chung, hai bài quá giờ (`tro`, `vando`) chạy riêng đều đạt; cổng dự án 10 trên 10; bản gói 4G giả lập máy yếu 3,2 giây (mức là 3,9); nhân Safari chơi hết ba màn cả lúc máy bận. Cách chia tủ sửa sau lượt chạy chung, đã chạy lại `xepke`, `vando`, `tro` cho trò này.
- **Bài kiểm mới**: `thu/xepke.mjs`. `thu/vando.mjs`, `tro.mjs`, `thang.mjs`, `sao.mjs`, `than.mjs`, `chamnguoi.mjs` đã có thêm trò này.

## Trò thứ mười và mười một: Dò Mìn và Bắn Cá (chủ game giao 2026-12-29: "chuyển 2 game bắn cá và dò mìn từ phiên bản cũ qua hang sóc bản mới")
Giữ tranh và ý chính của game cũ, viết lại trên khung chung `tro/khung.js`: 150 màn, ba sao, giữ ván dở, lời mời, quà, món kỷ niệm. Không vẽ thêm hình.

- **Người giữ trò**: Harry giữ Dò Mìn, Luna giữ Bắn Cá, vì hai bạn chưa có trò nào. Hai bạn không có kim nên trò mở theo truyện: Dò Mìn sau bữa tối đủ chín người, Bắn Cá sau khi giao mận cho Luna. Trước đó chạm vào hai bạn thì chỉ chào như cũ.
- **Khác bản cũ, Dò Mìn**: không bàn nào phải đoán (bản cũ có). Đã giải 1.800 bàn trên cả 150 màn, không bàn nào cần đoán. Mỗi bàn sinh trong máy dưới 0,15 giây. Ở màn khó, mỗi lần sinh hỏng quá nhiều thì bớt một quả bom, nhiều nhất ba quả.
- **Khác bản cũ, Bắn Cá**: bỏ số đạn, mốc điểm và đồ mua bằng Sickle. Mỗi màn có danh sách cá phải đưa về trong giờ cho trước, đồng hồ chờ phát bắn đầu. Cá bơi nhanh, cá bơi đàn, cá to nhiều sức thì mỗi loại hợp một cỡ lưới khác nhau.
- **Quà**: không cho Sickle, vẫn chung ba phần quà mỗi ngày. Harry nhặt 2 rổ nông sản đúng mùa, Luna tưới mọi luống. Màn 10 được Bản Đồ Đạo Tặc và Bồn cá Plimpy (`blender/bansuoi.py`, bộ `assets/bansuoi`).
- **Cúp Nhà**: tính điểm từ 2026-12-29, cùng lúc với Xếp Kệ. Số màn ở game cũ không chuyển sang vì game cũ đã đặt lại về 0.
- **Độ khó** (máy tay thường, thắng ngay ván đầu): Dò Mìn từ 100% ở màn đầu xuống khoảng 54 tới 73% ở các màn cuối, Bắn Cá từ 97 tới 100% xuống khoảng 63 tới 82%. Dễ hơn đường chung, cố ý, vì chưa đo trên người thật.
- **Lỗi bắt được khi thử**: chạm nhanh hơn một khung hình thì Bắn Cá nuốt mất phát bắn; bấm liên hồi thì lưới to bắn nhanh hơn mức nạp. Đã sửa cả hai (biến `phat` trong `tro/ban-ca.html`).
- **Bài kiểm mới**: `thu/domin.mjs`, `thu/banca.mjs`. `tro`, `thang`, `vando`, `sao`, `kyniem`, `chamnguoi`, `matchuot`, `dokho` và bài Safari đã có thêm hai trò.
- **Đã kiểm** (2026-12-29): 19 bài luật đạt cả. Trình duyệt 87 trên 91 trong một lượt chạy chung; bốn bài hỏng (`ngay`, `tro`, `vando`, `homnay`) chạy riêng đều đạt. `tro` và `vando` hỏng vì bài thử phụ thuộc tốc độ máy, đã sửa bài thử. `homnay` (quét tuyết trên điện thoại) lúc đạt lúc hỏng ở cả bản đã commit trước đó, chưa tìm nguyên nhân. Nhân Safari chơi được cả mười một trò lúc máy bận. Bản gói 4G giả lập máy yếu 3,3 giây (mức là 3,9). Cổng dự án 10 trên 10.
- **Chưa có người chơi thử** hai trò này.

## Bắn Cá dễ trúng hơn, Sinh Vật dịu mắt, giờ còn lại, trại mới chờ một nửa (chủ game giao 2026-12-29)
- **Bắn Cá**: đo thấy chạm đúng con cá mà lưới hụt chừng 49% ở màn 1, vì lưới bay nửa giây còn cá bơi tiếp; người chơi thường gần như không qua nổi màn 80 và 145. Nay chạm vào con nào thì lưới bám và đón đầu con đó (`nham`, `donDau` trong `tro/ban-ca-luat.js`), trúng 80 tới 95%. Gom ba con một lưới được cộng giờ, cứ 14 con nạp thêm một lượt sương giá, hụt một phát không mất chuỗi. Sao đổi thành "Gom ba con một lưới". Máy tay thường thắng 100% ở đầu, 63 tới 95% ở cuối.
- **Sinh Vật** (người chơi báo nền làm mỏi mắt): thẻ gần trắng trên nền gần đen, chênh sáng tới 17 lần khi bàn gỡ dở, có tranh nền, chớp đỏ và nét đứt chạy. Nay nền một màu xanh xám, chênh sáng còn 1,9 tới 2,5, không còn gì nhấp nháy. Bản 2.5D đang chạy (`src/ui/puzzleRenderers/onetRenderer.ts`) sửa cùng kiểu, chỉ đổi màu. Đo bằng `thu/matdiu.mjs`. Đây là phép đo ánh sáng, không phải kết luận y khoa. `tro/hinh/sinh-vat-ho.webp` không còn dùng.
- **Giờ còn lại** (`src/demgio.js`): thẻ giờ tại chỗ và bảng Đang chờ.
- **Trại mới chờ một nửa** tới khi mở đủ mười một trò. Đo 14 ngày: người chơi theo truyện kiếm hơn chừng 7 tới 12% trong hai tuần đầu, mở đủ trò rồi thì y như cũ. Kẽ hở: ai cố tình không đón Fleur về thì giữ được giờ chờ một nửa mãi, mở game 10 tiếng một ngày kiếm hơn chừng 58% (`node thu/thunhap.mjs 14 nua`). Chủ game biết và chấp nhận kẽ hở này (2026-12-29), không đặt hạn ngày.
- **Sinh Vật, sửa tiếp** (chủ game duyệt): lời báo của nút Dò và nút Đổi hiện đúng chỗ thanh thông tin phía trên, không đè lên thẻ; hai phần ba số loại hình ở các màn đầu là con vật (`pickSpecies`), càng về sau thêm đồ vật và cây cỏ. Thử bằng `thu/sinhvat.mjs`.
- **Bài `vando`** hay hỏng ngẫu nhiên ở Khảm Ngọc và Bắn Cá vì người chơi máy trong bài đặt khối bừa (một phần tư số lần thua trước khi đóng trang) và ngắm kiểu cũ (không bắt được con nào). Đã sửa bài thử, trò không có lỗi.
- **Đề thi tuần và luật Cúp Nhà mới** (2026-12-29, chủ game duyệt "Làm cả hai"): ai xong 150 màn của một trò thì mỗi tuần có đề 10 màn lấy từ màn 101 tới 150, có ở cả 11 trò. Cúp Nhà tính 10 màn mỗi trò mỗi tuần (màn mới 20 tới 35 điểm, màn thi 20, đủ ba sao 35), cộng 4 trò cao nhất của mỗi người và nông trại, cộng thẳng, bỏ điểm theo hạng và mức tối thiểu 5 màn. Không thêm Sickle, quỹ tuần giữ nguyên.
  - Luật ở `src/cup.js`, màn hình ở `src/tro.js` và `src/bangcup.js`, thẻ kết quả ở `tro/khung.js`, kiểm bản lưu ở `kiemCup()`, mã cộng điểm cho máy chủ ở `may-chu/cupnha.js`. Mô tả cho HPVN: `CUP-NHA.md`. Thử: `node thu/dethi.mjs`.
  - Chạy thử 40 người chơi giả định trong 16 tuần: ba người cày góp 13% tổng điểm, hai liên minh lệch 12%.
  - Còn chờ HPVN đổi cách cộng điểm, bật lúc 17 giờ thứ Sáu cùng bản 3D. Game đang chạy trên HPVN vẫn theo luật cũ. Máy chủ chưa biết số sao thật của ván thi, vì vé ván chơi chỉ ghi thắng.
- **Bùa hỗ trợ trở lại Vườn Thủ** (2026-12-29, chủ game báo bản mới thiếu so với bản gốc): Găng Tay, Búa Thần, Tinh Hoa và thẻ bùa chọn 1 trong 3. Bùa yếu hơn bản gốc vì vườn mới chỉ năm làn tám hàng: giữ nguyên sức cũ thì máy chơi tay thường thắng gần như mọi màn. Bản gốc mời thẻ ở mỗi đợt, bản này chỉ ở đợt 2 và đợt 4, có mười một thẻ (bỏ thẻ Sốc Nhiệt vì không có lửa lạnh ghép). Biểu tượng vẽ bằng nét, không vẽ thêm hình. Trận đang chơi dở từ trước vẫn mở được.
  - Độ khó 150 màn soạn lại, tính trên một nửa số ván có dùng bùa và một nửa quên bùa.
  - Chưa làm: Nồi Súp của Molly (bản gốc trả bằng nông sản trong trại).
  - Đo bằng máy chơi, thắng ngay ván đầu, trung bình 17 màn: tay thường có dùng bùa 83%, quên bùa 50%, trước khi có bùa 59%. Tính gộp thì bám đường độ khó định trước.
  - Đã kiểm: 22 bài luật, `bua trang` trên bốn cỡ màn hình, `giaivuon`, `vando`, `matchuot`, `tro`, `thang`, `vong3 dt`, bài đóng gói đều đạt (hai bài `tro` và `thang` phải chạy riêng vì máy bận).
- **Vườn Thủ sâu như bản gốc** (2026-12-29, chủ game duyệt "Làm cả ba bước", không vẽ thêm hình): 24 cây lai và Sổ lai tạo, ba lớp một ô, chiêu riêng cho từng loại lùn, lùn ném đá (từ màn 33), bốn kiểu vua đổi chiêu khi còn nửa máu, lạch nước, băng giá, hoàng hôn, bia đá, thẻ bùa thứ mười hai (Sốc Nhiệt), nút tạm dừng, số lượng từng loại lùn ở bảng chuẩn bị. Vua lùn từ 15 lên 27 màn. Hai lỗi nhỏ đã sửa: lời Fred che chữ "Thần lùn tới!", phần Cách chơi nói sai số lần mời thẻ.
  - Hình cây lai lấy từ bản gốc, đổi tông bằng `ve/hinhlai.py`. Lạch nước, bia đá, hòn đá, tuyết vẽ bằng mã.
  - Trận đang chơi dở của bản trước vẫn mở được; gai trong trận cũ tự về lớp gai.
  - Sổ lai tạo chỉ nhớ trên máy người chơi, đổi máy thì đếm lại từ 0. Công thức thì lúc nào cũng xem được.
  - Khác bản gốc: bản gốc có 66 lùn ở màn 45, bản này chừng 27, vì vườn năm làn trên điện thoại không đủ chỗ. Nồi Súp Molly vẫn chưa làm.
  - Cân lại 150 màn bằng 400 ván mỗi màn rồi khớp đường cong (`thu/soanman.mjs`). Máy chơi tay thường thắng 100% ở 15 màn đầu, 72% ở màn 46 tới 60, 43% ở 15 màn cuối. Màn 87 còn hơi dễ (78%, đáng ra 58%). Chưa đo trên người thật.
- **Ba môn mới của Cúp Nhà** (2026-12-29, chủ game bảo "tạo thêm story của các nhân vật có game ko tính vào điểm cúp, biến thành tính điểm cup"): bảng ở đồng hồ cát trước đó chỉ có tám trò, nay đủ mười một.
  - Xếp Kệ, Dò Mìn, Bắn Cá theo đúng luật của tám trò kia. Mức tối đa mỗi người không đổi (bốn trò, 1.000 điểm).
  - Chuyện mới: 12 mẩu chuyện nhà cho Harry, Luna, Fleur; năm đơn cú và ba chuyện thân thiết cho Fleur, người duy nhất trước đó chưa có. Không vẽ thêm hình. Đơn của Fleur trả theo cùng bảng giá nên Sickle mỗi ngày không đổi.
  - Máy chủ HPVN chưa có ba môn này. Việc phải làm ghi ở `CUP-NHA.md`; chưa làm thì điểm ba trò chưa lên bảng thật.
- **Dân cày và Cúp Nhà** (2026-12-29, chủ game nhờ chạy giả lập): 40 người chơi giả định, 480 tuần, luật mới. Rải đều thì bỏ ba dân cày đi chỉ đổi phe thắng ở 13% số tuần. Dồn cả ba về một phe thì phe đó thắng 82%, với 114 người là 67%. Người chăm 10 giờ mỗi tuần kéo mạnh ngang người cày 20 giờ (81%). Chủ game chọn đặt trần 1.000 điểm mỗi người mỗi tuần (`TRAN` trong `src/cup.js`): hai số trên còn 0% và 66% (114 người: 60%). Vượt trần thì các môn cùng bớt theo tỉ lệ. Bảng Cúp, bảng mời, thẻ thắng và lời báo vụ mùa đều nói rõ khi đã đủ. `CUP-NHA.md` đã sửa theo.
- **Lỗi bắt được khi kiểm**: tranh cá về trước tranh nền thì Bắn Cá báo lỗi liên tục. Đã sửa, thử bằng `thu/chamtranh.mjs`.
- **Đã kiểm** (2026-12-29): 20 bài luật đạt cả. Trình duyệt 87 trên 95 trong một lượt chạy chung lúc máy nặng tải và có công cụ khác sửa tệp giữa chừng; tám bài hỏng (`choi` ba kiểu, `tro`, `mang`, `vando`, `banca`, `chamnguoi`) chạy lại riêng đều đạt, trong đó `tro` lộ ra lời báo đổi nhịp che mất lời mời của George (đã rút ngắn), `mang dem` và `banca` là bài thử viết chưa chặt. Nhân Safari chơi được mười một trò. Bản gói 4G giả lập máy yếu 3,3 giây (mức là 3,9).

## Chín lỗi từ lượt chơi như người mới (chủ game giao 2026-12-30: "Sửa cả chín lỗi", chưa đưa lên GitHub)

- [x] Ô giờ dưới 10 giây không rớt chữ: đổi tên lớp trùng với kiểu của sạp làng (`src/demgio.js`).
- [x] Quà bớt phân, thêm món bày sân: `QUA_GIO`, `SAP`, quà cấp, chuyện nhà, album, bạn bè, ba việc, Sinh Vật.
- [x] Chương hai mở dần theo `MO_DAN`, mỗi lần mở có một câu báo; lò Floo dựng ngay lúc báo (`thu/lanchoi.mjs`).
- [x] Ba việc ở nhịp nhanh giữ trọn một mùa.
- [x] Mùa chỉ gieo được một giống thì không trừ vì trồng lặp (`motGiong`, `lapGiong`).
- [x] Bấm bong bóng đơn thì cuộn tới đúng dòng đó và sáng lên; nút đóng của mọi bảng luôn ở góc.
- [x] Không ai đứng lại trước lò, vạc, ghế đan, chuồng gà, chuồng bò; chạm chỗ làm việc thì ưu tiên chỗ đó, muốn mời chơi thì chạm vào mặt người.
- [x] "Làm luôn" ở việc ném thần lùn gọi thần lùn lên ngay trước mắt.
- [x] Sinh Vật cùng kiểu mười trò kia: Charlie dẫn lời, nền chuồng gỗ, nút giấy, không emoji; vẫn dịu mắt.

## Thăm trại qua máy chủ HPVN, dấu khách, nhóm giúp làng (chủ game giao 2026-12-30: "làm lại phần thăm trại, có thể đi thăm trại nhau thông qua máy chủ hpvn, ngoài ra làm thêm mục 2 và 3")

Mục 2 là "Bạn thật", mục 3 là "Việc chung" trong bảng gợi ý chơi cùng nhau. Mục 1 (thách đấu bằng đường dẫn) và mục 4 (gặp trực tiếp) không được chọn.

- **Thăm trại**: kết bạn bằng mã trại sáu ký tự, hoặc với người vừa ghé, người cùng nhóm; mở cửa trại cho người cùng nhà là tuỳ chọn, mặc định đóng. Đang ở trại bạn thì sang thẳng trại kế tiếp. Trước đây danh sách bạn chỉ lấy từ HPVN, mà HPVN chưa có danh bạ, nên không ai thăm được ai.
- **Dấu khách**: bình tưới có cờ màu nhà ở góc luống, thiệp trên bệ lò sưởi, giữ hai ngày. Cảm ơn một chạm, hoặc cảm ơn cả loạt.
- **Nhóm giúp làng**: hai tới sáu trại, mỗi tuần một đơn. Tối thiểu là hai chứ không phải bốn, để lập nhóm xong là chơi được. Giả lập 4.000 nhóm có số người và mức chăm khác nhau: nhóm nào cũng có thể xong, sau khi bỏ trần góp mỗi người trong hai ngày cuối (trước đó 262 nhóm bị kẹt).
- **Không đổi**: Sickle mỗi ngày y như trước (`thunhap 6`: máy cày 21.326 trước và sau). Không tặng, không bán hàng cho nhau, không gõ chữ tự do.
- **Lỗi bắt được lúc thử hai người**: ô `id` của lần góp bị cầu nối ghi đè nên máy chủ không nhận hàng (đổi thành `ma`); mở thẳng thẻ Kết bạn lúc danh sách chưa tải thì game báo lỗi; máy chủ chưa hỗ trợ Cúp Nhà thì game hỏi lại mỗi giây (nay 20 giây một lần).
- **Lò sưởi có người có, người không** (chủ game báo 2026-12-30, bảo sửa cả hai, đã lên GitHub cùng ngày ở `78c1294`): lò từng đòi thêm điều kiện ngầm là đã bấm huy hiệu nhận quà cấp ít nhất một lần, và sân kín thì lặng lẽ vào khay Xây. Nay qua Bill là tự dựng, sân kín thì báo và có nút Đặt trong Sổ trại.
- **Còn chờ HPVN**: gắn `may-chu/trangtrai.js`, khai `friends` và `village`; mô tả ở `MAY-CHU.md`. Chưa chạy trên Firestore thật.
- **Đã kiểm** (2026-12-30): 24 bài luật đạt cả. Bài trình duyệt chạy lúc máy rất bận và có công cụ khác sửa tệp cùng thư mục, nên hơn mười bài quá giờ hoặc bị nạp trang giữa chừng; chạy riêng thì đều đạt. Bài mới: `nhom` (85 phép), `lofloo`, `mang hainguoi`. Bản đóng gói sạch (4G giả lập máy yếu 3,5 giây, mức là 3,9). Cổng dự án đạt chín trên mười; Vitest 1.010 trên 1.011, bài còn lại của Hogwarts Rogue cũ quá 5 giây khi máy bận, chạy riêng thì đạt. `thu/trinhduyet.mjs` nay chặn tín hiệu nạp lại của Vite, nên sửa tệp trong lúc thử không còn làm hỏng bài. Nhân Safari mở bảng, vào nhóm và góp hàng được (bản thử không máy chủ).

## Rút giờ chờ và chín chỗ khác (chủ game giao 2026-12-31: "sửa tất cả, áp dụng sửa cho tất cả trại"; chỉ trên máy)

- [x] Rút giờ sữa, trứng 16 phút, mận 45 phút, củ nhảy 75 phút, bí 2 giờ (`NHIP.that`), cho mọi trại kể cả trại đã mở đủ trò.
- [x] Giờ chờ dài dần trong chương bốn thay vì nhảy gấp đôi khi Fleur tới (`phanCho`: 50, 60, 70, 80, 90, 100%).
- [x] Sau đó cùng ngày chủ game quyết chờ ngắn cho mọi trại: bỏ `phanCho`, giờ chờ mở đủ trò rồi cũng không dài lại, không cần giữ mức Sickle mỗi ngày (bảng số ở `MAY-CHU.md`, "Chờ ngắn cho mọi trại"). Thay các con số giờ ở trên.
- [x] Thiếu sữa mà đủ tiền thì bảng đơn và Cúc mách sửa máng cỏ, bấm là tới chỗ sửa.
- [x] Nút Ngủ chỉ dùng từ chập tối (`NGU_TU`), ban ngày bấm thì nói còn bao lâu.
- [x] Nhịp nhanh: trại chạy tiếp lúc chơi trò, ngày đứng yên, ra khỏi trò có câu báo (`troiTiep`, `theoGio`).
- [x] Mùa đông giống nào cũng lớn, chậm một nửa.
- [x] Quét gặt bắt đầu từ luống xanh vẫn gặt được luống chín, vẫn tưới được luống khát.
- [x] Nút hạt đứng yên một chỗ quanh năm; đồng hồ cây lúc đất khô ghi số giờ nếu tưới ngay, kèm giọt nước.
- [x] Bắn Cá để súng tự bắn thì chỉ được một sao (`saoVan` trong `tro/ban-ca-luat.js`).
- [x] Trại mới có 2 bao phân, đơn thứ hai tặng thêm 2; cầm hạt lên là thấy luống nào nghèo đất.
- **Giữ Sickle**: hạ nhẹ giá các món nay làm nhanh hơn, cú mệt thêm nấc và mệt sớm hơn khi giờ chờ còn ngắn. Bảng đo ở `MAY-CHU.md`, mục Rút giờ chờ.
- **Nhịp truyện ở giờ thật** (người chơi máy, 12 trại): ngồi canh thì chương hai 2 giờ 43 phút còn chừng 1 giờ, chương ba 4 giờ 15 phút còn 2,3 giờ. Ghé sáu lần một ngày thì 9 giờ và 23 giờ.
- **Còn chờ HPVN**: máy chủ phải chép luật mới cùng lúc với bản tĩnh, không thì báo nhầm gian lận.
- **Lỗi bắt được khi kiểm**: lời nhắc máng cỏ làm bảng đơn không mở được với đơn đòi món thô (lỗi mới, đã sửa); mở game đúng lúc một việc truyện vừa đủ thì cảnh truyện bị bỏ mất (lỗi có từ trước, đã sửa).
- **Đã kiểm** (2026-12-31): 25 bài luật đạt cả, bản đóng gói đạt. Trình duyệt 90 trên 106 trong lượt chạy chung; 16 bài còn lại do lỗi bảng đơn ở trên, do bài thử còn theo luật cũ, hoặc do máy bận, sửa rồi chạy riêng đều đạt. Bài mới: `nhipmoi`. Bài `mang hainguoi` trước đây hỏng vào ngày trời mưa thật, nay tự đặt trời nắng.

## Bày đồ tới khi hết đất (chủ game giao 2026-12-31: "Bỏ hẳn giới hạn. Cho đặt tới khi hết đất, chấp nhận điện thoại yếu có thể giật; vẫn giữ giới hạn luống"; chỉ trên máy)

- [x] Bỏ mức 222 món (`MAX_ITEMS`) ở `buyItem`, `datGan`, cửa hàng. Luống vẫn 12 tới 20, mỗi kiểu nhà vẫn một căn.
- [x] Máy chủ soi chỉ chặn khi số món nhiều hơn số ô của cả bản đồ (`SO_O`, 1.428). Bản sao luật ở HPVN phải lấy theo.
- [x] Quanh màn hình kín thì tự tìm ô trống khắp trại; hết đất thì bảng cầm món nói rõ. Không dựng được vì lý do khác cũng nói lý do (`khongMua`).
- [x] Bài thử `thu/hetdat.mjs` (`luat`, `dt`, `pc`).

Đo khi trại kín 922 món: bản lưu 30 KB; cỡ điện thoại, giả lập máy tính chậm 4 lần, mỗi khung 17,7 ms (trại 222 món là 13,6). Giả lập không làm chậm phần đồ hoạ, nên điện thoại rất yếu có thể giật hơn.

## Hội Tết 2027 (chủ game giao 2026-12-31: "Làm theo đề xuất. Bản đủ, có cô Mai, 14 ngày, không vẽ thêm người; chưa đưa lên mạng")

Bản đề xuất đã duyệt: `docs/de-xuat-tet-2027.md`. Hội mở 30/1/2027, đóng hết 12/2/2027, xem trước bằng `?tet=1`.

- [x] Luật: lịch, mười bốn việc, Lộc, tám mốc quà, nồi bánh tám giờ, con dê, bụi, phong bao (`src/lichtet.js`, `src/tet.js`).
- [x] Truyện: mười bốn cảnh, thư của cô Mai và cụ Aberforth, giọng Molly kể. Không vẽ thêm người.
- [x] Hình dựng bằng Blender và mã: cây nêu bốn bậc, cành đào, đèn lồng, chậu quất, cổng câu đối, mâm ngũ quả, nồi bánh, tượng dê, con dê biết đi, cổng đèn lồng, đĩa bánh (`blender/tet.py`). Áo Tết là áo mùa đông đổi màu.
- [x] Chơi cùng nhau: xông đất, thiệp chúc, nồi bánh của nhóm. Chạy thật khi HPVN bật máy chủ.
- [x] Nhạc Tết 51 giây dựng bằng mã, đèn lồng sáng ban đêm, gian Sưu tầm có mục Hội Tết.
- [x] Cúp Nhà: tuần có mùng 1 mang tên Đề thi Khai Bút, nhà dẫn đầu có cờ Tết. Điểm không đổi.
- [x] Máy chủ soi: thêm ô `tet` và bước `gopbanh`, xem mục Hội Tết trong `MAY-CHU.md`. HPVN phải chép trước 30/1.

Không có Sickle ở bất cứ phần nào: máy chơi 14, 10, 6 và 2 ngày đều cộng đúng 0. Chưa có người thật chơi thử; nhạc hay hay không phải có người nghe.

- **Đã kiểm** (2026-12-31): luật Tết đạt (`thu/tet.mjs luat`); chơi bằng chạm đủ 14 ngày ở điện thoại đứng, điện thoại ngang và máy tính (`thu/tet.mjs`); lịch thật từ 29/1 tới 13/2 qua máy chủ giả, máy chủ không báo nghi ngờ (`thu/tetthat.mjs`); trại chương hai chưa có lò sưởi và máy ảnh vẫn đủ việc (`thu/tetthay.mjs`). Lượt này tìm ra hai lỗi và đã sửa: ở màn ngang cây nêu lệch khỏi khung ngắm nên ảnh không được tính; trại chưa có máy ảnh vẫn nghe lời cảnh "chụp ảnh".

## Sáu chỗ sau lượt chơi của người chấm mới (chủ game giao 2026-12-31: "Sửa cả sáu cho mọi trại, giữ Sickle mỗi ngày, chỉ trên máy")

- [x] Bảng thắng mất khi nhấc tay: sửa ở `openCard` trong `tro/khung.js`, đủ 11 trò (`thu/bangthang.mjs`).
- [x] Chương ba chờ nhiều: cả nhà giúp đúng số còn thiếu. Ngồi canh thì cả chương từ 2,1 giờ xuống 44 phút, ghé sáu lần một ngày thì từ 23,5 xuống 14,1 giờ. Lâu nhất là việc cuối, bánh sinh nhật 12 phút vì phải qua ba khâu nối nhau.
- [x] Chương bốn thiếu truyện: 28 cảnh ngắn (`src/noichuyen.js`) và dòng mục tiêu truyện trên thanh đơn (`thu/noichuyen.mjs`).
- [x] Quà trò nhỏ hết sớm: quà riêng cho ván thắng đầu của mỗi trò, quà ngày chỉ cho màn mới hoặc sao mới.
- [x] Thứ mới dồn dập: mỗi việc mở một thứ, bốn thứ dời sang chương ba, có thẻ giới thiệu thay một dòng chữ.
- [x] Việc gọi mưa: trời giữ nắng cho tới khi gọi được (`nangChoBac`), trại đang dở việc này cũng được sửa lúc mở lên.
- Bài kiểm chung cho bốn chỗ sau: `thu/sauviec.mjs`.
- Chưa làm, ngoài sáu chỗ: việc của George và Molly ở chương hai còn chờ khoảng 20 và 38 phút khi ngồi canh; giá nhảy từ vài trăm lên hàng chục nghìn; không nhổ được cây trồng nhầm.
- **Đã kiểm**: (2026-12-31): 29 bài luật và bản đóng gói đạt cả. Trình duyệt 114 trên 122 trong lượt chạy chung; bảy bài quá giờ vì máy bận, chạy lại riêng đều đạt; bài `hoi` chỉnh theo mốc mở mới rồi đạt. Sickle 14 ngày đầu, đi qua cả truyện, lệch dưới 0,5%. Chưa commit, chưa đẩy

## Sửa nốt sau lượt chơi của người chấm mới (chủ game giao 2026-12-31: "fix hết rồi chấm lại")

- [x] Chương hai chờ lâu: người nhà về tới đâu giúp tới đó, như chương ba. Bò, gà và cây táo của việc truyện xong trong 75 giây, mẻ nướng 75 giây, đơn nhiều mẻ thì cả loạt 5 phút. Mẻ của việc truyện chen lên trước mẻ nấu thêm, mẻ đang nướng dở cũng được đẩy nhanh. Việc "gặt 6 luống" thì 6 luống đầu chín trong 4 phút dù là giống dài ngày. Ngồi canh: chương hai từ 1,6 giờ xuống 20 phút, chương ba từ 43 xuống 25 phút, đơn lâu nhất 6 phút. Ghé sáu lần một ngày: chương hai từ 14,7 xuống 2,6 giờ, chương ba từ 14,1 xuống 7,2 giờ.
- [x] Nhổ cây trồng nhầm: chạm cây đang lớn thì hiện nút "Nhổ cây" cạnh luống, bấm thì hỏi lại rồi mới nhổ (`nhoBo` trong `src/rules.js`). Không được gì, không mất gì.
- [x] Giá nhảy cóc: món từ 5.000 Sickle góp từng phần năm được (`GOP_TU` trong `src/cap.js`, trước là 80.000). Khu đất đầu 6.000 thành năm lần 1.200, chặng một Guồng nước thành năm lần 3.000.
- [x] Nút đồng hồ: bảng trò mở ra có dòng đầu nói mấy kim đã về, ai chưa về và đang ở đâu, bấm thì xem đồng hồ.
- [x] Chữ nổi đè nhau: chữ sau luôn xếp dưới chữ trước khi chữ trước còn hiện, kể cả lúc máy chậm; chữ sát mép không tràn ra ngoài. Thẻ giờ đụng thẻ khác thì né lên hoặc xuống một nấc thay vì biến mất.
- [x] Lời nhắc "trồng lặp giống cũ" chỉ hiện ba lần đầu.
- [x] Mưa suốt ở nhịp thật: `troiThat` không cho hai ngày mưa liền nhau, còn chừng một ngày mưa trong năm ngày.
- [x] Câu về Cúp Nhà viết lại: "Cúp Nhà chỉ cộng 4 trò bạn cao điểm nhất trong tuần, trò này chưa lọt vào nên tổng chưa đổi".
- Bài kiểm: `thu/suanot.mjs` (luật và trình duyệt), thêm phần chương hai trong `thu/sauviec.mjs`.
- **Đã thử rồi gỡ**: cho ủ nông sản dư thành phân bón. Người chơi ít kiếm thêm 4 tới 12% Sickle mỗi ngày, trái quy định, nên bỏ. Nông sản dư vẫn chỉ có sạp làng, đổi đồ bày sân và góp hàng cho món lớn. Muốn thêm chỗ dùng thì chủ game phải chọn.
- **Chưa làm lại được**: người chấm kể một lần bấm "Giao" không ăn và một lần bấm bò, lò lúc sang ngày không ăn. Thử lại nhiều lần không gặp, chưa sửa gì.
- **Sickle**: người chơi máy 45 ngày sau truyện ra đúng số cũ ở cả ba kiểu. Hai tuần đầu thì người chơi ít được nhiều hơn 23% (24.086 lên 29.638) vì xong truyện sớm ba ngày, từ 5,2 xuống 2,3 ngày; đây là dồn về sớm một lần, không phải tăng mỗi ngày. Kiểu đều lệch +1,6%, kiểu nhiều -0,3%.
- **Đã kiểm**: (2026-12-31): 30 bài luật và bản đóng gói đạt cả (`kiem` đúng cả 118). Trình duyệt 116 trên 123 trong lượt chạy chung; bảy bài (`tet dt 0-4`, `tro`, `vando`, `thang`, `matchuot`, `mang hainguoi`, `modau`) hỏng vì máy bận, chạy lại riêng đều đạt. Bài `donlang` chỉnh theo mức góp dần mới. Chưa commit, chưa đẩy

## Tám chỗ sau lượt chấm lại (chủ game giao 2026-12-31: "Có sửa hết", ba thợ làm song song, Claude duyệt và ghép)

- **Thần lùn**: hình to gấp 1,6 (`CO_LUN` trong `src/actors.js`), nhún lắc và có hai vòng sáng dưới chân. Vùng chạm tính cả thân, lệch 40 điểm ảnh vẫn trúng (`trungLun`, `tapGnome`). Mũi tên `#muiLun` chỉ trên đầu (`veMuiLun`, `choMui`), bấm nút thì máy quay đưa tới. Nút ở việc này ghi "Chỉ chỗ thần lùn". Thưởng và trần mỗi ngày (`LUN_XU`, `LUN_NGAY`) không đổi.
- **Người đi lại không cướp cú chạm trên ruộng**: chạm trong ruộng hoặc sát mép thì bỏ qua người đang đi (`trenRuong` trong `tapThing`). Ghim của người đi ngang ruộng tạm ẩn, người đứng sát ruộng thì ghim dạt ra ngoài (`deLuong`, `vePin`).
- **Biểu tượng trên luống**: chạm đơn vào dấu đất nghèo hay dấu trồng lặp thì chỉ giải thích, chạm lần nữa trong 8 giây mới gieo (`trungDau`, `giaiDau`, `dauCu`); đang cầm phân bò thì bón luôn. Nút "Nhổ cây" chỉ hiện sau một cú chạm đơn (`moNho`), không bật sau đường quét.
- **Lò chạm không ăn**: nguyên nhân là mèo ngủ sát góc lò được ưu tiên. Lò, bò, chuồng gà, vạc nay có khối thân riêng (`THAN`, `trungThan`), chạm trúng thân thì thắng mèo và người đứng cạnh. Đây cũng là lỗi "bấm lò không ăn" còn treo ở mục trước.
- **Chương bốn**: `CACH_DON` trong `src/noichuyen.js` từ 4 xuống 3 (ba đơn một cảnh, cảnh đầu vẫn hai đơn). Thẻ bác Molly "Ai về việc nấy" hiện một lần mỗi trại ở nhịp giờ thật (`noiGioThuong`, khóa lưu `S.gioThuong`), kèm giờ thật lấy từ luật và lối sang bảng sửa máng cỏ. Bảng đơn có dòng "Lâu nhất: sữa, khoảng 16 phút" (`choLau`, `R.lauNhat`). KHÔNG rút giờ ở chương bốn vì sẽ làm tăng Sickle.
- **Giờ được giúp**: lò, vạc, luống, bò, gà, táo ghi rõ "Cả nhà đang giúp: … (thường …)" (`gioMon`, `chuGiup`, `R.meGiup`, `R.thuongMon`, `R.thuongCho`, `R.conQuaTao`). Thẻ giờ ngoài sân có viền vàng và ngôi sao (`.duocGiup`, dùng trong `src/demgio.js`). Lúc giờ vừa bị rút có lời báo và chữ nổi tại chỗ (`ghiGiup`, `baoGiup`).
- **Nướng ăn vào hàng của việc chính**: có dòng nhắc trên công thức. Món nướng ra không phải thứ việc chính cần thì hỏi lại "Vẫn nướng" hay "Thôi" (`layNau`, `nauMe`).
- **Mua từ 1.000 Sickle thì hỏi lại**: một hàm chung `hoiTra` trong `src/main.js`, dùng ở sửa sang, góp tiền công, mở đất, gọi thợ, xe hàng, làm thêm ở cửa hàng, màu 2.000 và nút Đặt khi phải trả từ 1.000; chống bấm đúp 0,4 giây. Để nguyên: món dưới 1.000, màu và mái từ 5.000 và đổi Galleon (đã có bước bấm lần nữa), "Rải theo tay".
- **Chế độ Xây**: đang cầm món thì khay ẩn, còn một hàng nút cao 56 điểm ảnh (`body.dangdat`). Thêm nút "Chỗ trống gần nhất" (`gan()` trong `src/xaydung.js`).
- **Lỗi chữ**: dòng quà ở bảng thắng không còn hạ chữ đầu nên tên người viết hoa đúng (`src/tro.js`); "sân Quidditch", "làng Ottery" giữ chữ hoa; Sổ trại ghi đúng điều kiện mở album ("Mở khi xong 17 việc trong truyện, bạn đã xong N").
- **Bốn chỗ để lại, sửa nốt cùng ngày** (chủ game: "chỉ sửa ko chấm", rồi "tiếp tục sửa, nhớ đối chiếu bên kia, nếu sửa rồi thì bỏ qua"; một thợ làm, Claude duyệt):
  - `tenNho` và `vuong` trong `src/rules.js` giữ nguyên "Hang Sóc", "Bản Đồ Đạo Tặc"; dòng quà màn 10 của các trò (`src/tro.js`) dùng `tenNho`, nên "cột đèn Muggle", "bồn cá Plimpy" cũng đúng chữ hoa.
  - "Rải theo tay": một đường kéo dừng trước mức hỏi lại 1.000 Sickle (`raiO`, `g.hoiTu`), nhấc tay thì báo "Kéo thêm một đường nữa nếu muốn rải tiếp." Món còn trong kho không tính.
  - Mũi tên thần lùn né các nút ở hai cột bên (`veMuiLun`), khung nút đo lại tối đa hai lần mỗi giây.
  - Giọt nước: chạm vẫn tưới luôn vì tưới không tốn gì; chỉ thêm lời giải thích một lần mỗi lần mở trang, tới hết chương hai (`nhacKho`).
  - Giờ sữa chương bốn: bỏ qua, vì nhịp chờ ngắn mới cho mọi trại (chủ game quyết cùng ngày ở phiên kia) đã lo.
  - Bài kiểm mới `thu/bonnho.mjs` (có phần `luat`), đã thêm vào `thu/tatca.mjs`.
  - Đã kiểm trên game thật: bộ luật đạt cả 33 bài; `bonnho`, `xay`, `muaxay` dt và pc, `chamruong` hai nhịp, `suanot`, `viectay` dt và pc, `tro` (11 trò), `modau`, `hog` đủ các phần: đạt. `chamruong nhanh` từng hỏng chập chờn vì bài chỉ đặt giờ trong ngày một lần mà nhịp nhanh một ngày chỉ 60 giây; nay hàm `don` đặt lại giờ ban ngày cho từng cảnh, chạy ba lượt đều đạt.
- **Sickle**: đo bằng người chơi máy (45 ngày ba kiểu người chơi, và 14 ngày) trước và sau đợt này ra y hệt từng con số; `src/rules.js` chỉ thêm hàm đọc.
- **Bài kiểm mới**: `thu/chamruong.mjs`, `thu/giocho.mjs` (có phần `luat`), `thu/muaxay.mjs`, đã thêm vào `thu/tatca.mjs`. Bài cũ phải thêm cú bấm "Mua": `cuahang`, `lon`, `vong4`, `nhipmoi`, `don`; `noichuyen` đổi theo ba đơn.
- **Đã kiểm** (2026-12-31, sau khi ghép chung với phần làng Hogsmeade): `tatca luat` đạt cả 32 bài, `tatca goi` đạt, `tatca trang` 127 trên 129. Lượt chạy chung hỏng 11 bài, chín bài chạy lại riêng đều đạt (máy bận). `phepcay nho` hỏng thật: trên màn hình 320×568 vùng chạm 24 điểm ảnh của dấu đất nghèo lấn sang vạc; đã sửa ở `trungDau` (chạm ngoài mặt ruộng thì phải trúng đúng hình) và đạt lại cả bốn cỡ màn hình. `ngay` còn hỏng vì ghim "Thư của bà Rosmerta" của phần làng chiếm một trong ba chỗ ghim, phiên làm làng nhận sửa. Sau lượt sửa cuối chạy lại riêng `phepcay`, `chamruong` hai nhịp, `chamnguoi`, `viectay`, `lofloo`, `suanot`, `bongbong`, `modau`: đạt.

## Sinh vật huyền bí (chủ game giao 2026-12-31, chỉ trên máy)

- Đã làm: bảy con vật lạ, con nào cũng nối vào chuyện đã kể từ trước (Arnold của Ginny, gà Na Uy, bé rồng của Charlie, Buckbeak, Niffler với huy hiệu của Percy và nhẫn cưới Ron giữ, vong mã kéo xe hàng Hẻm Xéo, kỳ lân bìa rừng). Mỗi con ba cảnh, một bữa mỗi ngày, trang sưu tầm trong Sổ trại, thẻ Sưu tầm. Không trả Sickle.
- Hình lấy từ `public/sprites/beast_*` của bản cũ, không vẽ mới; `ve/thula.py` cắt hình, đổi màu Arnold và gà Na Uy, ghi `assets/thula` (422 KB) và `src/thulahinh.js`. Chỉ tải khi trại có con đầu tiên.
- Tệp: `src/thula.js` (luật), `thulachu.js` (lời), `canhthu.js` (cảnh), `thula3d.js` (đi lại, đáp lời), `thulabang.js` (thẻ, trang sưu tầm). Bài thử `thu/thula.mjs [luat|dt|pc|nho]`.
- Chưa làm: con vật chưa vào album ảnh (thêm vào sẽ đổi mốc quà cuối của album); tiếng kêu riêng vẫn dùng tiếng có sẵn.

## Làng Hogsmeade, đợt 1 (chỉ trên máy)

- Đã làm: chương năm "Con cú lạc" bảy chặng, phố Hogsmeade 3D, bưu cục cú với mười lá thư và sổ tem, năm món trang trí, luật máy chủ viết sẵn. Không trả Sickle. Bài thử trang: `thu/hog.mjs`.
- Lượt soát cuối, 2026-12-31, đã sửa: bong bóng lời không che mặt người đang nói (`datLoi`); mọi thứ của trại (tiếng, mũi tên thần lùn, cảnh Tết, lễ trao cúp, thẻ "Cháu về rồi à!", quà nhóm) chờ về trại mới hiện (`oTrai()`); "Bỏ qua" thoát cảnh trong khoảng 0,4 giây kể cả khi phố chưa tải xong; dùng được bàn phím ở làng và ở bảng xếp thư; phóng gần được trên màn dọc (`zMax()`); luật máy chủ nhận bản lưu đi qua hai chặng một lần, chặn việc bỏ `that`, trả quà làng mà bản cũ làm mất.
- Hình phố nướng lại cùng ngày: đường đá, lửa Floo xanh ngọc, bảng thực đơn, bàn ghế, biển và đèn bưu cục hiện dần theo chặng; tải lần đầu sang làng 2,55 MB. Hai cảnh `den` và `tapsu` gọi `thap()`, `treo()` đúng lúc câu thoại.
- Còn lại: màn ngang điện thoại, vài câu của `percy`, `bill`, `kimpercy` bong bóng che mặt người đứng cạnh (không phải người nói); cỡ chữ trên bảng thực đơn và biển bưu cục nhỏ ở mức phóng mặc định trên điện thoại; chưa đo trên điện thoại thật.
- Ngày nghỉ giữa các chặng giảm nửa (chủ game quyết 2026-12-31): chương bốn 22 ngày, chương năm 21 ngày, thư bốn lá mỗi tuần. Mốc cấp chương bốn hạ cùng tối đó (chủ game quyết): thư ở cấp 12, mười chặng từ cấp 12 tới 30, mỗi chặng cách hai cấp; ba chuyện ngắn trước thư dồn về cấp 8, 9, 10 (không để cấp 6, vì lúc xong chương ba trại đã cấp 5 hoặc 6, chuyện sẽ bật ra ngay sau đoạn kết). Máy chơi 100 ngày, ba hạt, tính từ lúc xong ba chương đầu: đám cưới xong ngày 34 tới 38 với người ghé ít (trước không xong trong 100 ngày), ngày 25 với người chơi đều, ngày 23 với người chơi nhiều; chương năm xong ngày 41 tới 45, 34 và 32. Kế hoạch trọn 365 ngày phải tính lại ở đợt sau.
- Con vật có tên (chủ game đặt 2026-12-31): bò Cúc, gà đầu đàn Dậu, cừu đầu đàn Ba Dư.
- Đợt 2 tới đợt 6: xem mục dưới. HPVN phải chép luật máy chủ ở mục "Làng Hogsmeade, chương năm và thư" trong `MAY-CHU.md` trước khi đưa lên.

## Điểm tự chấm lần cuối, 2026-12-25
Thước: 10 là game nông trại hàng đầu. Bảng cũ (toàn 9,1 tới 9,3) quá cao, đã bỏ. Trung bình 11 mặt: **8,1** (trước đợt 4 là 5,8). Riêng chín mặt nằm trong tầm mã và hình: 8,6. **Chưa đạt mốc 9** chủ game đặt ra.

| Mặt | Trước | Nay | Còn thiếu gì để cao hơn |
|---|---|---|---|
| Cảnh vật, mô hình | 8 | 9,0 | |
| Cốt truyện | 7 | 8,8 | Chưa ai đọc thử ngoài máy |
| Giao diện | 6 | 8,8 | Chưa có ngón tay thật |
| Tám trò | 6,5 | 8,6 | Độ khó đo bằng máy chơi |
| Trồng trọt | 7 | 8,5 | Vòng gặt, nấu, giao vẫn là trục chính về lâu dài |
| Phút đầu | 6 | 8,5 | 9 giây mới chạm được ruộng; chưa có người mới chơi thử |
| Tải và tốc độ | 6,5 | 8,8 | Số đo từ mạng và điện thoại giả lập (sau đợt 5) |
| Giữ chân lâu dài | 5,5 | 8,4 | Mốc rải tới ngày 87 theo mô phỏng, chưa có số quay lại thật |
| Nhân vật | 5 | 8,3 | Mỗi dáng là một hình phẳng, tay chưa cử động riêng |
| Online và vận hành | 2 | 6,0 | Máy chủ viết sẵn, chưa chạy trên Firestore thật |
| Sẵn sàng phát hành | 4 | 5,5 | Chưa có người thật chơi thử (`CHOI-THU.md`) |
| Âm thanh | chưa chấm | chưa chấm | Phải có người nghe |

Hai mặt cuối cần HPVN và người thật. Giữ nguyên hai điểm đó thì chín mặt kia có lên 9,5 hết, trung bình cũng chỉ 8,8.

## Nhật ký
- 2026-12-24 23:40: đã có `src/luattro.js` (luật, quà), `src/chuyentro.js` (lời kể), `src/tro.js` (PhongTro), `tro/*.html` chép từ game cũ, `tro/khung.js` đã vá (mặt người giữ trò trong bảng kết quả). Hình đợt 2 đang vẽ nền: `ve/out/hang2.log`. Đang nối PhongTro vào `src/main.js`.
- Việc hình: trò còn trỏ tới `../sprites`, `../paintings` (chưa có ở đây): khi sửa từng trò thì chép hình cần dùng vào `tro/hinh/`. Nền trò: `ve` b-<người>, đích `assets/<tệp trò>.webp`. Người giữ trò: đích `assets/n-<tên>.webp`, mặt `assets/mat-<tên>.webp`.
- Gỡ Ấn đang sửa trong `tro/go-an.html`: giữ luật, sinh màn và vật lý (dòng 554-2220), chỉ đổi phần vẽ (`drawPlate`, `drawWorkshopPegboard`, `drawToolbox`, `drawNextToolboxPreview`, `drawSpareDockTray`) và bảng màu CSS đầu tệp. Hướng: bàn thợ gỗ, tấm thiếc sơn men, đồng, da; ốc đồng nhiều màu; hộp thiếc đựng ốc.
- 23:40: Gỡ Ấn xong phần vẽ. `node thu/anhtro.mjs <tệp trò> 1,24,90` rồi `python3 thu/gop.py 760 t-<tệp>-1 …` để xem. Đang làm Khảm Ngọc (`tro/kham-ngoc.html`).
- 23:50: Khảm Ngọc xong. Mẹo: máy chủ dev trả index.html cho đường dẫn hình sai nên không báo 404, phải nhìn ảnh chụp. Tiếp: Chiếm Thành.
- 00:00: Chiếm Thành xong phần chữ, nút, khung (hình cũ đã đẹp, chép vào `tro/hinh/chiem-thanh/`). Vẽ hình phải chạy TỪNG HÌNH MỘT (`ve/hang2.sh` đã sửa): chạy hai hàng thì n-fred nhận nhầm hình thần lùn; hình hỏng để ở `ve/out/hong-n-fred`. Hình đã xem và đạt: t-thuong, t-noi, t-nhanh, t-to, t-dao, t-vua, n-ginny, b-arthur.
- 00:15: Số Học viết mới (`tro/so-hoc.html`, 150 bàn cũ trong `so-hoc-ban.js`, thử `node thu/giaisohoc.mjs`). `khung.css` đã theo giấy và gạch của trại. Tiếp: Sinh Vật (dùng `src/sim/onetEngine.ts` làm chuẩn luật), rồi Kính Màu, Soi Tranh, Vườn Thủ.
- 00:25: Sinh Vật viết mới (`tro/sinh-vat.html`, thử `node thu/giaisinhvat.mjs 1,30,150`, tờ hình `ve/bo-sinhvat.py`; chạy lại sau khi có `assets/t-thuong.webp` để thần lùn thay ô 12). Tiếp: Kính Màu (`tro/kinh-mau.html`).
- 23:50 (giờ thật, các mốc trên ghi lệch vài chục phút): `node thu/tro.mjs` đi qua cả 8 trò trong 13 giây. `ve/tach2.py` tách hình đợt 2, chạy lại mỗi khi có hình mới (nền vào `tro/hinh/<trò>-nen.webp`, người vào `assets/n-*.webp`, mặt vào `assets/mat-*.webp`). Hình đạt thêm: n-fred, n-george, b-ginny, b-ron.
- VIỆC KẾ TIẾP, theo thứ tự:
  1. `cat ve/out/hang2.log`; hình thiếu thì chạy lại `ve/hang2.sh` (nền, từng hình một). Rồi `python3 ve/tach2.py`, NHÌN từng hình mới.
  2. Lỗi cần tìm: Vườn Thủ nhận quà 2 lần cho một ván thắng giả (`qua` = 2). Thêm chặn trùng `runId` trong `src/tro.js` (`nghe`), rồi xem vuon-thu.html có tự gửi victory không.
  3. Kính Màu viết mới `tro/kinh-mau.html`: khung cửa kính vòm dọc 3:4, 30 bức vẽ bằng mã (hoa, cú, rồng, xe bay, Hang Sóc, bốn nhà…), mỗi bức chia 24 tới 110 mảnh có đường chì dày; mảnh chưa tô là kính mờ có số, tô xong sáng rực màu trong, nắng rọi xuyên qua sàn khi xong. Giữ luật cũ: chọn màu, chạm mảnh cùng số, quét liền, tìm mảnh sót, chuỗi, 150 màn. Số mảnh theo `REGION_CURVE` bản cũ.
  4. Soi Tranh `tro/soi-tranh.html`: hiện thiếu hình (`../paintings/jigsaw-art`). Chụp cặp ảnh từ cảnh 3D của trại, đổi vật thật (đổi màu, dời chỗ, mất, thêm), ghi sẵn tọa độ chỗ khác; không dùng hai bản tranh dầu bị tô đè nữa.
  5. Vườn Thủ màn dọc với thần lùn mới (t-*) và cây mới (y-*).
  6. Món kỷ niệm màn 10 trong khay Xây (tên khóa ở `ky` trong `src/luattro.js`).
  7. Cúp Nhà, đổi mùa thứ Bảy, chống gian lận, kinh tế, chuyển trại cũ; rồi chấm điểm và sửa.
- 2026-12-25 00:12: ĐỦ 34 hình, đã tách nền và xem từng hình, tất cả đạt (tờ xem `thu/out/dot2.jpg`). Bỏ qua bước 1 ở trên, bắt đầu từ bước 2. Harry, Hermione, Luna, bác Hagrid có bản vẽ mới `assets/n-*.webp`: thay cho hình cũ trong cảnh và bảng thoại khi chấm điểm trại.
- 2026-12-25 01:55: lỗi quà hai lần ĐÃ SỬA (`tro/khung.js` chỉ nhận thắng khi đang chơi; Vườn Thủ báo thắng lúc sân còn trống). Kính Màu viết mới `tro/kinh-mau.html` + bộ tách mảnh `ve/kinh.py` (đọc `ve/out/k-*`, xuất `tro/hinh/kinh/*` và `tro/kinh-ds.js`; tờ xem `thu/out/kinh.jpg`), 30 bức đang vẽ nền bằng `ve/hang3.sh` (log `ve/out/hang3.log`, chạy lại thì bỏ qua hình đã có). Khi đủ hình: chạy `python3 ve/kinh.py`, nhìn tờ xem, `node thu/giaikinh.mjs 1,7,33,64,150`. Trong lúc chờ: làm Soi Tranh.
- 2026-12-25 02:40: Soi Tranh viết mới (`tro/soi-tranh.html`, ảnh `tro/hinh/soi/` và `tro/soi-ds.js` do `node ve/chupcap.mjs` chụp từ trại 3D: 24 cảnh, mỗi cảnh 10 tới 18 chỗ đổi; thử `node thu/giaisoi.mjs 1,5,8,13,10,150,2p`). Đang viết lại Vườn Thủ `tro/vuon-thu.html` cho màn dọc.
- 2026-12-25 03:20: Vườn Thủ viết mới (`tro/vuon-luat.js` luật thuần, `tro/vuon-thu.html` hình; máy tự đấu `node thu/dauvuon.mjs 6`, chơi trong trang `node thu/giaivuon.mjs 1,27,60p`). Hình bù nhìn, cà rốt, nắng, ụ đất đang vẽ (`ve/hang4.sh`, log `ve/out/hang4.log`): xong thì chạy `python3 ve/tach2.py` rồi nhìn lại trò. Đang làm món kỷ niệm (khóa `ky`).
- 2026-12-25 02:40 (giờ máy): món kỷ niệm (`blender/kyniem.py`, `assets/kyniem/`), Cúp Nhà, chương hai và 23 đơn cú mới đã xong, đã nhìn ảnh. Người trong sân giờ là hình mới `n-*` (Harry, Hermione, Luna, Hagrid, Fred, George, Percy, Charlie, Bill), chạm vào người là được mời chơi. Tiếp: mục 12.
- 2026-12-25 03:00 (giờ máy): xong mục 12. Hình Kính Màu còn thiếu 15 bức vì Antigravity hết hạn mức, `ve/hang5.sh` tự chờ rồi vẽ tiếp. Tiếp: 12b, rồi 13 chấm điểm.
- 2026-12-25 04:20: 12g xong: `src/dentroi.js` (đèn trời), `blender/chuongba.py` (vạc, bánh kem, cây đèn trời), bảy cảnh trong `src/chuyen.js`, bảng lò và vạc có tay nghề, đổi đơn, táo đỏ chỉ hiện ở cây chín. Người chơi máy đi hết ba chương 46,9 phút giờ trong game. Tiếp: mục 13 (chấm điểm), hình còn thiếu của mục 9.
- 2026-12-25 04:10 (giờ thật): 12h xong. Chủ game chưa nghe nhạc: nhắc trong báo cáo cuối.
- 2026-12-25 04:30: Kính Màu đủ 30 ô (15 ô vẽ bằng mã `ve/kinhmau.py` + `ve/kinhve.py`, `ve/kinh.py` tự ưu tiên bức vẽ tay nếu có). Bốn món Vườn Thủ dựng bằng Blender (`blender/vatvuon.py` → `ve/vatvuon.py`, bù nhìn có mặt trước và mặt sau). Ván dở giữ được ở Số Học, Kính Màu, Sinh Vật (`kit.giu`, `kit.dangDo` trong `tro/khung.js`, `giuVan` trong `src/luattro.js`, mã `do-la` trong `src/kiem.js`; thử `node thu/vando.mjs`). Percy giảng mẹo khó (khóa số, cặp đóng), kiểm đúng cả 150 bàn. Ron nói theo thế trận (`node thu/ron.mjs`).
- Antigravity có lượt lại từ 04:21, `ve/hang5.sh` đang vẽ tiếp. Khi có hình: `python3 ve/tach2.py` (t-*), `cd ve && python3 kinh.py` (k-*), NHÌN `thu/out/kinh.jpg`, bức nào vẽ tay kém hơn bức vẽ mã thì đổi tên thư mục `ve/out/k-<tên>` thành `ve/out/hong-k-<tên>` rồi chạy lại kinh.py.
- 2026-12-25 04:35: bốn hình Vườn Thủ dùng bản vẽ tay của Antigravity (đẹp hơn bản Blender). MAY-CHU.md và `thu/kiem.mjs` đã có trường `do` (60 ca đúng cả). Khay hạt ở máy tính xếp hai hàng, nút đồng hồ vẽ đủ chín kim, thử mười cỡ màn hình bằng `node thu/toancanh.mjs` (tự bắt nút đè nhau). WebKit giải mã đủ nhạc, `npm run gate:fast` đạt.
- 2026-12-25 05:06: XONG cả đợt. Chạy lại sau lần sửa cuối: choi dt 3, choi pc 3, mang, kiem 63/63, hoican, phepcay, hoi, don, toancanh, vando, tro, xay, ngay, sao, gio, webkit, gate:fast đều đạt. Thu nhập không đổi (Ít 5.621, Đều 10.391, Nhiều 36.959 Sickle mỗi ngày). Việc chờ chủ game: nghe nhạc, chơi thử, cho phép commit và cập nhật trang riêng tư; máy chủ thật theo MAY-CHU.md; bước thăm bạn.
- 2026-12-25 (chủ game giao "đối chiếu các asset trong bản cũ để dựng lại mô hình 3D bằng blender tương đương, chỉnh sửa liên tục đến khi giống nhất"): dựng lại theo tranh cũ nhà, xưởng, xe, chuồng gà, 16 món vườn, chuồng cú, cột đèn đôi, giá Cúp Nhà, cổng hoa, quầy nước, cây thông, rào trắng, thùng thư, góc đan, bàn tiệc, lều, cối xay, guồng, nhà kính, sân Quidditch. Các món khác đổi chất liệu. Thêm viền mực, khung gỗ quanh luống, đá phủ rêu, ao sen viền đá; gà đi trong sân chuồng.
  Trùng hình bóng với tranh sau vòng cuối: nhà 86%, quầy nước 87%, cối xay và nhà kính 82%, chuồng gà 82%, giếng, cầu, cây thông 80%, xe bò 75%, kho 72%, lều 70%. Cố ý khác tranh: sân đấu giữ sân cỏ, giá Cúp Nhà là một hàng dài (game đặt đồng hồ cát ở đó), áo len chữ W chỉ hiện khi que đang đan, không chép tuyết trên cột đèn, thùng thư, giá Cúp Nhà. Đo `do.mjs`: máy tính 7,5 ms ngày, 7,8 ms đêm tiệc (trước 7,1 và 7,3); điện thoại giả lập 4,7 ms (trước 4,5). Bài thử, WebKit, `gate:fast` đều đạt. `thang` và `tro` có thể báo quá giờ nếu chạy cùng lúc với Blender, chạy lại lúc máy rảnh là đạt.
- 2026-12-25 (chủ game bảo "Sửa tiếp món còn lệch": góc đan và cổng hoa): dựng lại cả hai theo số đo trên tranh. Góc đan 52% lên 73%, cổng hoa 63% lên 74% (cùng một thước; `doichieu.py` giờ bỏ chấm lạc trong tranh nên điểm góc đan cũ 46% đọc lại là 52%). Góc đan xoay sẵn 0,42 trong `que()`. Áo len chữ W nay luôn hiện ở góc đan, chỗ đặt là `H.LECH_MAU` trong `dodung.py` và `kim` trong `src/datmoi.js`, phải đổi cùng nhau; đang đan thì que chạy và có bụi phép. Khối mới trong `bocu.py`: `uon` (thanh gỗ uốn liền), `hong_canh`, `la_bau`, `cum_la`, `muot`; chất liệu mới `hoa` trong `chatlieu.py`. Mái giàn cao hơn tranh một chút để thấy ghế từ góc máy quay trong game.
- 2026-12-25 (chủ game bảo "xử lý cho chạy mượt, nhẹ nhất có thể trên trình duyệt web, có thể giảm poly, nén gzip"): xong Đợt 5, số đo ở bảng trên. Lượt chạy hết có 69 trên 71 bài đạt; hai bài hỏng (`album`, `phepcay nho`) là do người đi ngang trúng chỗ bấm của bài thử, đã dời người ra rồi chạy lại nhiều lượt đều đạt. Trại đã chơi hết truyện tải nhiều hơn trại mới: 2,5 MB trước khi vào, thêm 6,0 MB trong bảy giây sau đó (chưa đo bản cũ ở cảnh này). Chưa commit, trang riêng tư chưa đụng.
- 2026-12-26 (chủ game bảo "Cho dời nhà và xưởng, thêm màu và kiểu mái; chưa sửa địa hình"): xong Đợt 6. Trại để kiểu gốc nhìn y như trước và không nặng thêm; đổi mái, đổi màu cũng không chậm hơn (3,4 tới 3,7 ms mỗi khung trên điện thoại giả lập). Trại đã đổi mái tải thêm chừng 0,3 tới 0,4 MB trước khi vào. Bộ thử 77 bài: 76 đạt ngay, bài `bo` hỏng vì chưa biết ba bộ mái mới, đã thêm phần kiểm cho mái rồi chạy lại đạt. `npm run gate`, WebKit (có thêm trang `thu/webkit/ao.html`) và bản đóng gói đều đạt. Chưa commit, trang riêng tư chưa đụng.
- 2026-12-26 (chủ game cho chuyển 11 lỗi hình từ lượt chấm khắt khe 6,3/10 sang để sửa): đã sửa cả 11, riêng áo mùa đông của nhân vật còn chờ vẽ. Tán cây, bụi, thông dùng lá dán hình (`src/lacay.js`); bướm, bông lúa, bí non, nến dựng lại; đèn đêm màu mật ong; ban ngày mỗi người một chỗ; đầu Bill, Fleur, Percy to thêm; cừu nướng lại; Soi Tranh 24 bức và Kính Màu 6 bức nhuộm lại bằng mã, bản gốc còn trong `ve/out/`; nền Vườn Thủ bỏ ủng và đồ lặt vặt. Giao diện trên điện thoại che 22,6% màn hình 390 × 844 (trước 36%), 30,9% ở 360 × 640 (trước 40,5%), 23% ở 844 × 390 (trước 28,2%); khi có dòng nhắc là 26,3%, 37,2%, 26,8%.
  Lúc kiểm WebKit thấy thêm lỗi do chính tán lá mới: mép lá ghi độ trong suốt vào khung hình, Safari ra chấm đen trên cây tuyết. Đã sửa ở `mat()` trong `src/kit.js`, thêm bài `ducthung` canh. Tam giác tăng 6% (525k lên 558k); so luân phiên bốn lượt cùng máy, lúc máy bận: bản cũ 7,3 tới 11,1 ms, bản mới 7,1 tới 9,9 ms, chưa thấy chậm hơn. Bộ thử 78 bài: 73 đạt ngay, năm bài (`am`, `thang`, `songdong dt`, `luatrai pc`, `modau`) hỏng vì phiên khác sửa Hogwarts Rogue làm Vite nạp lại trang hoặc máy bận, chạy riêng đều đạt. `npm run gate`, WebKit, bản đóng gói (35,3 MB) đều đạt. Địa hình giữ nguyên. Chưa commit, trang riêng tư chưa đụng.
- 2026-12-26 (chủ game bảo "Vẽ khăn, mũ, áo ấm cho mọi nhân vật", "Làm cửa hàng Hẻm Xéo và dựng năm căn nhà", rồi lượt chấm hình thứ hai 6,5/10): cửa hàng, năm căn nhà và cả 11 lỗi hình đã xong (Đợt 7, Đợt 8). Áo mùa đông có 46 trên 71 dáng: Google báo hết chỗ vẽ từ 09:22, hàng chờ `HANG=hang9.txt bash ve/hang6.sh` tự thử lại. Bill, Ginny, Harry, Hermione, Luna, bác Hagrid chưa đủ dáng nên mùa đông vẫn mặc đồ thường (`chuaDu` trong `src/tudo.js`), vẽ đủ là tự thay. Khung hình 14,5 ms trên máy tính 2x, 6,6 tới 7,2 ms trên điện thoại giả lập. Safari chạy riêng từng trang đều đúng; chạy năm trang cùng lúc lúc máy bận thì ảnh chụp trúng màn chờ, đó là do bài thử. Chưa commit, trang riêng tư chưa đụng.
- 2026-12-26 (chủ game bảo "sửa tiếp" sau lượt chấm hình thứ ba, 7,0 và 6,8): xong Đợt 9, đủ 71 hình áo mùa đông. Cổng dự án đạt 10 trên 10. Luật 15 trên 15. Trình duyệt 65 trên 69 ở lượt chạy chung, bốn bài hỏng (`vando`, `tro`, `ngay`, `modau`) chạy riêng đều đạt; `modau` sát mức (9,7 giây mới chạm được ruộng, mức là 10). Bài `goi` CHƯA đạt: 4G giả lập máy yếu 4,2 giây, mức là 3,9. Đo xen kẽ bốn lượt cùng lúc đó, bản trước Đợt 9 mất 4,28 tới 4,57 giây, bản này 4,38 tới 4,48 giây, tức là không nặng thêm; máy đang bận việc khác, cần chạy lại `node thu/goi.mjs` lúc máy rảnh. Chưa commit.
- 2026-12-26, lượt chấm hình thứ tư (một người chấm mới, 43 ảnh cũ và 43 ảnh mới, tên bộ bị giấu): bản cũ 6,4, bản mới 7,1. Người chấm có lỡ thấy ghi chú dự án kèm điểm cũ nên không mù hẳn. Lỗi còn lại của bản mới, đã soi lại bằng ảnh cắt: đài lá dâu che quả (bản cũ đẹp hơn), khe thủng mái rơm cạnh ống khói, mũi tên rời khỏi bong bóng ở mép màn hình (lỗi mới của Đợt 9), nhân sâm như nhựa, pháo hoa máy tính cắt chân Ron và Luna, lời nhắc màn ngang che bác Hagrid, bác Molly bị Ginny che trước nhà, ghế sát luống và chuồng gà ở trại Neville, vương miện Chiếm Thành lạc chân tháp. Chủ game bảo chưa sửa.
- 2026-12-26 (chủ game bảo "Sửa cả chín lỗi", chỉ dùng mã và Blender): xong Đợt 10. Luật 15 trên 15, trình duyệt 69 trên 69 trong một lượt chạy chung, cổng dự án 10 trên 10. Bài `goi` nay đạt: 4G giả lập máy yếu 3,7 giây, mức là 3,9 (lượt trước 4,2 giây là do máy bận). Chụp lại 43 góc, chín chỗ đều đã hết lỗi khi so ảnh cắt. Chưa cho người chấm mới xem lại, nên điểm 7,1 vẫn là điểm của bản trước. Chưa commit.
- 2026-12-26 (chủ game bảo "làm tất cả" sau lượt chấm lối chơi 6,8/10): xong Đợt 11, trừ chơi cùng bạn còn chờ máy chủ HPVN. Luật 16 trên 16, trình duyệt 70 trên 70 trong một lượt chạy chung, cổng dự án đạt cả, bài `goi` đạt (4G giả lập máy yếu 3,7 giây, mức là 3,9), Safari vào được cả ba kiểu mở. Bài thử mới: `viecmoi`, `homnay`. Lúc kiểm thấy thêm hai lỗi và đã sửa: quét tuyết trên máy chậm bị tính thiếu vì chỉ đọc điểm cuối của mỗi khung hình; khung 320×440 ép dẹp khay hạt. `thu/webkit/chay.sh` nay để công cụ ở thư mục riêng, vì WebKit tạo thư mục đệm trùng tên. Chưa ai chấm lại điểm. Chưa commit.
- 2026-12-27 (chủ game bảo "làm tất cả các việc", chỉ dùng mã và Blender, không vẽ thêm hình): xong Đợt 12, cả năm việc về hình. Trình duyệt 70 trên 70 trong một lượt chạy chung. Sau đó sửa thêm ba tệp (`src/matdat.js`, `src/caykhac.js`, `src/vuon.js`) rồi chạy lại trọn bộ: 80 trên 87 đạt ngay, `luat` và `goi` đạt (4G giả lập máy yếu 3,8 giây, mức là 3,9); bảy bài trình duyệt quá giờ vì phiên khác chạy nhiều Chrome cùng lúc (tải máy trên 20), chạy riêng từng bài đều đạt. Cổng dự án 10 trên 10. Chụp lại 43 góc, so với bộ trước đợt. Số tam giác tăng 13% (544k lên 613k ở điện thoại giả lập); thời gian mỗi khung chênh chừng 1 ms, chưa đủ lượt đo để kết luận. Nhân Safari mở được cả năm kiểu trang khi chạy lần lượt; chạy `thu/webkit/chay.sh` (năm trang cùng lúc) thì ảnh vẫn trúng màn chờ. Lúc kiểm Safari thấy lớp chi tiết mặt cỏ không nạp được trong khung cách ly, đã sửa bằng `crossOrigin` ở `src/matdat.js`. Cành trụi lá mùa đông trước dựng ngay lúc mở, nay dựng khi cần. Chưa đo trên điện thoại thật. Chưa ai chấm lại điểm hình. Chưa commit, trang riêng tư chưa đụng.

## Truyện một năm, đợt 2 tới đợt 6 (chủ game giao 2026-12-31: "làm nốt tất cả chặng truyện còn lại", chỉ trên máy)

- Năm chương nữa, 35 chặng, 20 lá thư: 6 "Công thức thất lạc", 7 "Tiệm của hai anh em", 8 "Tiếng hú ở Lều Hét", 9 "Trận cầu của làng", 10 "Đêm thắp đèn" và đoạn kết. Luật ở `src/hogchuong.js`, `src/hogluat.js`, `src/bepluat.js`.
- Cách chơi mới: chạn bếp với bảy món hai tầng và trò đoán công thức, món của quán mỗi tuần, xưởng đồ giỡn, bé rồng dời sang Lều Hét rồi về Romania, len nhuộm, thùng quà theo tàu, Sổ năm.
- **Không vẽ mới, không dựng Blender mới.** Bốn tiệm mở cửa dùng mô hình đã có từ đợt 1; Lều Hét, nhà ga, đoàn tàu, quán Đầu Heo và hình món ăn lấy từ `public/sprites` của bản cũ; 27 món bày sân là mẫu cũ sơn màu mới.
- Máy chơi 200 ngày: hết chương mười ở ngày 164 / 154 / 152 (Ít / Đều / Nhiều). Sickle không đổi: ba hạt khác nhau của người chơi Đều, có làng hơn không làng 0,9%, nằm trong sai số.

## Lượt chấm "nhà làm game khó tính" và đợt sửa theo đó (chủ game giao 2027-01-01: "chấm điểm mới toàn game như 1 game developer khó tính nhất, sau đó sửa nếu cần")

Ba người chấm mới (chơi thật, đọc mã, soi thiết kế và kinh tế). Claude tự kiểm từng lỗi rồi mới giao; sáu thợ làm trong bản sao riêng, Claude duyệt, ghép và chạy lại bài kiểm. Chỉ trên máy, chưa commit, chưa đẩy.

- **Máy chủ viết sẵn và bộ chống gian lận** (`may-chu/trangtrai.js`, `may-chu/firestore.js`, `src/kiem.js`):
  - Bản lưu đầu tiên của một trại mới có sẵn một triệu Sickle từng được nhận. Nay bản đầu chỉ được tối đa `NGAY_DAU = 20.000`, quá thì trại bị gắn `nghi` và `rutSickle` trả `LOCKED`.
  - Thư có tiền (`sickles`, `cup`, `stand-sale`, gom ở `THU_TIEN`) nhận hai lần thì bị bắt (`thuTu`, `daThu`).
  - Mở bản dự phòng rồi đổi Sickle lần nữa: sổ `tongRut` đi theo bản dự phòng, `restore` trừ phần đã rút.
  - Trần tiền mỗi ngày của `kiem()` từng là khoảng 5.280.000 Sickle, nay khoảng 270.000: tính theo vị trí từng đơn trong ngày (`phanTu`, `phanCao`, `soSang`). Vẫn CHƯA có trần cứng mỗi ngày; xem mục *Số đo hiện nay* trong `MAY-CHU.md`.
  - `kiem()` gặp bản lưu sai khuôn thì trả `khuon`, không ném lỗi làm sập máy chủ. `save` chạy thử bản lưu trước khi cất (`thuChay`, hỏng thì `BAD_SAVE`).
  - `bao` và `dungVe` chạy sau khi giao dịch đã cất. Trại cũ lúc `archive` dời sang khoá `kho:<uid>`, tài liệu chính còn khoảng 8 KB.
  - Thiếu vé ván có mã riêng `ve-<trò>`, không gắn `nghi` ngay mà đếm theo tuần (`GIOI.veThieu = 5`).
  - Bài mới `thu/anninh.mjs` (206 phép, có trong `tatca luat`).
- **Vé ván ở phía trang chơi** (`src/mang.js`, `src/tro.js`): `veVan.vao` lúc vào màn, `veVan.thang` lúc thắng, chỉ khi trang chủ báo có `runs`. Vé giữ qua lượt tải lại. Trang giả `thu/hpvn.html` phát vé (`?ve=0|im|cham`); bảy mục mới trong `thu/mang.mjs`.
- **Bản đóng gói** (`dong-goi.mjs`, `src/hogcanh.js`): `hog.css` từng không vào gói nên làng Hogsmeade ở bản phát hành mất kiểu chữ; nay gói kèm dấu băm. Cờ `--hpvn` bắt buộc có `VITE_HPVN_PARENT_HOSTS`. Cờ `--map <thư mục>` xuất bản đồ mã ra ngoài gói. Bài mới `thu/goi404.mjs`, `thu/goi.mjs` gọi luôn bài này.
- **Ba trò ở điện thoại nằm ngang** (`tro/so-hoc.html`, `tro/go-an.html`, `tro/vuon-thu.html`): trước chỉ thấy một phần bàn; nay có bố cục ngang riêng. Số Học giữ chỗ cho lời Percy nên bàn số không nhảy. Dò Mìn bỏ dấu chân ở ô có số. Bài mới `thu/suav-ngang.mjs`, `thu/suav-yen.mjs`.
- **Trong trại** (`src/main.js`, `src/rules.js`, `style.css`, `src/loinguoi.js`, `src/cuahang.js`):
  - Lưu ở bản công khai: bản hỏng được cất riêng (`…-v2-hong`), trại mở lại từ bản trước (`…-v2-truoc`, chép tối đa năm phút một lần) và có bảng báo. Hai thẻ cùng mở thì thẻ cũ dừng, không ghi đè (`…-v2-phien`, `nhuongThe`). Máy hết chỗ thì thẻ ngày báo "chưa lưu".
  - Việc mỗi khung hình: `choGan` từ 180 lần mỗi giây về 0 (`choGopNho`), số lần đổi trang từ 2.711 về 83 mỗi giây, bộ nhớ cấp phát từ 315 về 10,5 MB mỗi giây.
  - Sân kín lúc truyện cho vạc, bãi cừu, ghế đan: món vào khay Xây (`datHoacCat`), có lời nhắc; trước đây món mất hẳn.
  - Bảng lò, vạc, ghế đan: dòng giờ tự chạy, mẻ xong thì bảng tự đổi, có nút "Lấy ra" (`chayLo`).
  - Lời báo ngoài bảng bắt đầu bằng chữ thường thì thêm tên người nói ("Bác Molly cho cháu 2 bao phân bón").
  - Máy quay: bấm Xong ở Xây thì lướt về chỗ cũ; la bàn hiện khi đã kéo xa giữa trại, bấm là về giữa (`luotVe`).
  - Chạm nhẹ lên luống chín thì nhắc "Quét ngón tay qua luống để gặt"; chữ nổi không đè nút đồng hồ.
  - Bảng mời trò: nút chính ghim ở đáy, cả 11 trò ở bốn cỡ màn đều thấy nút không cần cuộn.
  - Kim bác Molly về nhà khi tải lại giữa cảnh mở đầu; bảy câu nói không còn trái thời tiết; việc gọi mưa giữ trời nắng tới khi trả việc; chặn bấm đúp ở nút Giao (từng giao hai đơn) và ở khay Xây; mấy chỗ chữ nhỏ ở cửa hàng và khay hạt.
  - Bảy bài mới `thu/suau-*.mjs`. Sickle mỗi ngày không đổi (`thunhap` vẫn ra 54.324).
- **Màn khó quá mức ở các trò** (`tro/muc.js`, `thu/soanman.mjs`, `thu/dokho.mjs`): đo mọi màn 11 tới 150 của mười trò, mỗi màn 200 tới 300 ván cho từng kiểu tay, rồi chỉ nới những màn tay thường dưới sàn quá 8 điểm hoặc tay giỏi dưới đường quá 15 điểm. Không màn nào bị làm khó thêm, không đụng luật trò.
  - Đã nới 95 màn: Xếp Kệ 36, Chiếm Thành 22, Gỡ Ấn 15, Khảm Ngọc 15, Sinh Vật 7. Ví dụ Xếp Kệ màn 42 tay thường từ 27% lên 61% (sàn 54%), Gỡ Ấn màn 24 từ 27% lên 75% (sàn 70%), Chiếm Thành màn 12 từ 39% lên 85% (sàn 88%).
  - Sáu màn Xếp Kệ 60, 98, 99, 120, 132, 147 Claude nới thêm một lượt bằng tay: tay thường từ 6 tới 28% lên 11 tới 37%, tay giỏi cao hơn mức trần 1 tới 8 điểm. Chấp nhận vì các màn này là tường chắn với người chơi thường.
  - Còn lệch, chưa sửa được bằng con số: Xếp Kệ 85, 103, 144; Chiếm Thành 30, 94 và mươi màn sát ngưỡng (59, 68, 69, 72, 73, 85, 90, 91, 92, 105, 106, 119: sức địch làm tròn hai số lẻ nên giảm một nấc là nhảy quá sàn); Khảm Ngọc khoảng 45 màn chỉ lệch ở tay giỏi (khay khối ngẫu nhiên, phải đổi luật); Dò Mìn 41, 42, 43, 45, 47, 49, 52, 53, 58, 61 (số bom nằm ở `tro/do-min-luat.js`); Sinh Vật 65, 93, 102.
  - Vườn Thủ: thước `dokho` đo trung bình nhiều bàn, còn người chơi luôn gặp đúng một bàn gốc. Thử riêng bàn gốc thì 49 màn ngoài đường, tám màn (45, 66, 70, 87, 124, 130, 144, 145) máy tay thường gần như thua hết. Máy này gần như tất định nên đây mới là dấu hiệu, chưa phải tỉ lệ thật. Chưa sửa.
  - Số Học không có máy chơi ra tỉ lệ thắng; 150 bàn không bàn nào phải đoán.
- **Bài kiểm phải sửa theo**: `thu/cuoi.mjs` dựng trại thử lùi ngày mà giữ lời nhờ sáng của ngày sau, luật mới coi là đơn của ngày chưa tới; bài bỏ lời nhờ đó. `thu/dethi.mjs`, `thu/caothu.mjs`, `thu/than.mjs` đổi mã `man-` thành `ve-` ở chỗ thiếu vé.
- **Đã kiểm** (2027-01-01, bản gộp đủ sáu thợ): `tatca luat` đạt cả 37 bài; `tatca goi` đạt (có `goi404`); `mang.mjs` đủ các mục đạt; `tatca trang` 171 trên 176 ở lượt chạy chung, năm bài còn lại chạy riêng đều đạt (`thula pc`, `tet dt`, `tet pc`, `chamnguoi` hỏng chập chờn lúc máy bận, cả trên bản chưa sửa; `cuoi` là bài phải sửa nói trên). Các phép thử lỗ hổng chạy lại trên bản đã vá đều bị chặn.
- **Chưa làm, chờ chủ game quyết**:
  - Tỷ giá Sickle sang tiền diễn đàn, thêm chỗ tiêu Sickle (tu bổ có danh tiếng, món quý theo tháng, nhà bán lại nửa giá), quà trò nhỏ mất giá sau khi rút giờ chờ. Bảng đề xuất: `docs/de-xuat-kinh-te-2027-01.md` ở gốc kho.
  - Chia nhỏ `src/main.js`, thêm lint; `window.trai` còn trong bản phát hành; hình chưa nén kiểu GPU.
  - Trần thiếu vé `GIOI.veThieu = 5` là đánh đổi: vé về muộn vẫn bị đếm.
  - Bấm "Chơi ở thẻ này" có thể mất khoảng 5 giây cuối của thẻ kia.

## Đợt kinh tế 2027-01-01: trần đơn 300 và bảng giá cân lại

Chủ game duyệt "làm cả gói" sau khi xem bảng đề xuất `docs/de-xuat-kinh-te-2027-01.md` (ở gốc kho). Làm trên máy, chưa đưa lên GitHub.

- [x] Trần đơn: 300 đơn đầu trong ngày có Sickle, từ đơn thứ 301 cú nghỉ (`CU_NGHI`, `cuNghi` trong `src/rules.js`). Bảng đơn báo rõ "cú nghỉ chở Sickle tới nửa đêm".
- [x] Bảng giá `GIA` theo giờ chín của cây (giá cây = 11 × phút^0,6). Lúa mì 20 còn 11, nhân sâm 96 lên 128. Trại cũ mở lên thì đơn đang treo theo giá mới.
- [x] Bài kiểm: `gio` thêm phần cú nghỉ và công thức giá; `giocho`, `than`, `nhom` sửa theo bảng mới.
- [x] Đo lại trên game thật, khớp bảng đề xuất. Máy cày 24 giờ: 59.800 còn 22.091 (chỉ giao đơn), 39.255 còn 31.841 (chơi dài hạn). Người chơi ít và đều: lệch từ âm 1% tới cộng 6%, riêng tuần đầu của người chơi đều tăng 9%. Mức lọt qua bộ chống gian lận: 269.151 còn 65.650 Sickle một ngày.
- [x] Đã kiểm trên game thật: `tatca luat` đạt cả 37 bài; `tatca goi` đạt; `tatca trang` 174 trên 176 ở lượt chạy chung, hai bài còn lại (`homnay`, `chamnguoi`) chạy riêng thì đạt.
- [ ] `homnay dt` hỏng chập chờn từ trước đợt này: chạy tám lượt thì bản chưa sửa hỏng ba, bản đã sửa hỏng một, cùng một chỗ. Ở màn điện thoại, bấm vào lò đôi khi mở bảng đơn của người đang đứng che lò. Chưa sửa.
- [ ] Chỗ tiêu mới và nhà bán lại nửa giá: chờ chủ game quyết.
- [ ] HPVN chép lại `src/rules.js`, `src/nhomlang.js`; xem mục cuối `MAY-CHU.md`.

## Trả giờ chờ về như cũ (chủ game giao 2027-01-01)

- [x] `NHIP` về bảng giờ trước 2026-12-31, lại có mức chờ một nửa tới khi mở đủ mười một trò, và câu báo lúc trại về nhịp thường. Thay mục "chờ ngắn cho mọi trại".
- [x] Bảng giá tính lại theo giờ chín mới: hệ số 4 thay vì 11. Đã đo ba hệ số 4, 5 và bảng giá cũ.
- [x] Trần đơn 300, ngày nghỉ giữa các chặng, mốc cấp chương bốn giữ nguyên.
- [x] Bảng Cúp Nhà: kiểm lại, đủ Nông trại và mười một trò.
- [x] Con dê ngày Tết đứng sau cây táo chín: chạm vào là xua dê, không hái táo nữa (`tapThing` trong `src/main.js`).
- [x] Bài kiểm theo giờ mới: `gio`, `giocho`, `than`, `sauviec`, `demgio`, `mang`, `hog`, `bep`. `hog` và `bep` nay lấy giờ thật, vì tối thứ Sáu đã sang tuần Cúp mới mà bài cũ còn giả giờ trưa.
- [x] Đề xuất nâng cấp sau lượt chấm cả game: `docs/de-xuat-nang-cap-2027-01.md` ở gốc kho. Chủ game duyệt hết cùng ngày, xem hai mục dưới.
- [ ] GitHub và HPVN còn bản giờ ngắn; đẩy lên phải được chủ game bảo. HPVN chép luật theo mục cuối `MAY-CHU.md`.

## Hai mươi đề xuất nâng cấp (chủ game duyệt hết 2027-01-01)

Tám thợ làm trên tám bản sao, Claude duyệt từng phần rồi ghép. Cách hoạt động của từng phần ở `README.md`, mục *Đợt nâng cấp 2027-01*; phần máy chủ ở `MAY-CHU.md`, mục cùng tên.

- [x] **Nghề nông** (1 tới 4): món có hạn chia hai nhóm nên ruộng có giá trị trở lại; bảng giá mới, tiền nền mỗi đơn 27, cú mệt muộn hơn; đơn có hai cách trả; hội cân hằng tuần; quà chọn một trong ba thay quà phân bón.
  - Đủ luống nay hơn sáu luống 53% (trước thì thua), chăm đủ hơn không tưới không bón 77%.
  - Sickle mỗi ngày, 200 ngày, ba hạt giống, làm cả việc mới: chơi ít 3.735 thành 3.928, đều 7.101 thành 7.014, nhiều 17.340 thành 15.922. Người chơi ít không tặng tim thì 3.838 thành 4.128 (+8%).
  - Còn lệch: không mở khu đất nào vẫn kiếm hơn mở hết đất 8% (trước là 20%).
- [x] **Nội dung sau tháng thứ ba** (5 tới 8): việc ở phố mỗi tuần, ba bộ giỏ cho mỗi mùa, ba mùa lễ (Tựu trường 28/8, Halloween 25/10, Giáng Sinh 19/12), lời nhờ riêng của bạn thân.
- [x] **Bày trại** (9 tới 12): khay Xây dạng lưới, hoàn tác, dời cả cụm, lưu bố cục, bộ đồ theo chủ đề, việc để làm lúc thăm trại.
- [x] **Biết phải làm gì** (13 tới 17): bảng Hôm nay ba ngăn, ghim mục tiêu, gặt hết và gieo lại, mỗi lần về trại một bảng tự mở, xem lại cảnh cũ, câu hẹn lúc rời trại. Chuông báo thật chờ HPVN.
- [x] Chín lỗi nhỏ ở cuối bản đề xuất, và chỗ kẹt 99 quân ở Chiếm Thành màn 2.
- [ ] **Trước khi mở cho mọi người** (18 tới 20), chỉ chủ game và HPVN làm được. Đã soạn sẵn: `DANH-SACH-NOI.md` và bài soát `thu/soatnoi.mjs`; bảng đo máy mở bằng `?do=1`; kế hoạch một tuần ở `CHOI-THU.md`.

## Chọn Sickle hay nguyên liệu (chủ game giao 2027-01-01)

Lời giao: xong một nhiệm vụ bất kỳ thì được chọn lấy Sickle hoặc nguyên liệu, là toàn bộ nguyên liệu để chơi chứ không chỉ vài món.

- [x] Luật `src/laynl.js`, khay chọn trong tờ đơn, soi gian lận ở `src/kiem.js`. Cách tính ở `README.md`, mục *Đợt nâng cấp 2027-01*.
- [x] Chủ game chốt thêm cùng ngày: mỗi việc chỉ bày **ba món ngẫu nhiên**, chọn một. Ba món đứng yên tới lúc giao.
- [x] Đo Sickle mỗi ngày trên bảng giờ mới, 60 ngày, sáu hạt: người tính từng đơn (chỉ đổi khi nhờ vậy giao ngay được đơn đắt hơn) chơi ít 3.580 thành 3.724 (+4%), đều 6.498 thành 6.565 (+1%).
- [x] Bài kiểm `thu/chonqua.mjs`: luật, khai khống, bấm thật ở bốn cỡ màn.

## Bảng giờ chờ mới (chủ game duyệt 2027-01-01: "Áp bảng giờ mới")

- [x] Nghiên cứu, bảng giờ và số đo ở `docs/de-xuat-gio-cho-2027-01.md` ở gốc kho. Đã áp: giờ cây, giờ con vật, đất khô 50%, mùa đông 70%, giá nông sản tính lại.
- [x] Sickle mỗi ngày, 90 ngày, ba hạt, trước và sau: ít 3.734 và 3.678, đều 6.535 và 6.701, nhiều 15.399 và 14.326.
- [x] Kiểm: 53 bài luật đạt cả; 236 bài chơi thật đạt 228 ở lượt chung, tám bài còn lại đã sửa và chạy riêng thì đạt (ba bài còn theo luật cũ, một bài tìm câu chữ ở tệp đã chia, bốn bài bấm món ngày lễ trượt).
- [x] Con dê Tết hay món ngày lễ nấp sau cây táo chín: bong bóng táo cất đi, bấm vào là trúng dê chứ không hái táo.
- [x] Hai chỗ ăn theo con số mùa đông cũ: hầm bác Hagrid (`hangHam`) và nhãn "Lớn chậm" ở khay hạt, nay đọc `CHAM_DONG`.
- [ ] Mức chờ một nửa tăng dần theo số trò đã mở: chủ game chưa cho làm.

## Dọn mã (chủ game giao 2027-01-01)

Chơi vẫn y như cũ, chỉ đổi cách xếp. Bản đồ ở `SO-DO-MA.md`.

- [x] Mỗi câu lệnh một dòng, dài nhất 120 ký tự, theo `.prettierrc.json`. Đã so: 357 tệp rút gọn ra mã giống hệt trước và sau.
- [x] `src/main.js` (10.344 dòng sau khi sắp) chia thành 39 phần trong `src/trai/`; `src/rules.js` (3.260 dòng) chia thành 18 phần trong `src/luat/`; `style.css` (8.396 dòng) chia thành 19 tệp trong `css/`. Nơi khác vẫn nhập từ `rules.js` như cũ.
- [x] Vòng lặp mỗi khung hình chia thành mười hai bước có tên.
- [x] Bỏ 37 khai báo không ai dùng, đóng 69 hàm chỉ dùng trong một tệp.
- [x] `thu/soatma.mjs` giữ cho mã không rối lại; `may-chu/chep.mjs` chép đúng những tệp máy chủ cần.
- [x] Bản gói kẹt ở màn chờ vì `NHA_MUA` tính trước khi `ITEMS` có (bản chạy thẳng không bị): đã dời về cạnh `ITEMS`, thêm bài `thu/thutunap.mjs` để bắt lỗi kiểu này.
- [ ] Còn to: `tro/vuon-luat.js`, `tro/khung.js`, `src/vuon.js`, `src/crops.js`. Mỗi tệp chỉ lo một việc nên để sau.

## Thành tựu và ghi tên thi Cúp Nhà (chủ game giao 2027-01-02)

- [x] Thành tựu: 53 cái ba bậc, bảy chuyện bí mật, mười hai mốc quà, danh hiệu cho bạn bè thấy. Không có Sickle.
- [x] Ghi tên thi: thứ Sáu 16:40 tới 23:50, chỉ người đã mở đủ mười một trò; không ghi tên thì chơi như thường, không tính điểm tuần. Tuần thường ghi tối thứ Sáu, lần đầu 8/1/2027.
- [x] Riêng tuần 1/1 tới 8/1/2027: chủ game cho ghi tên từ 2/1 tới 23:50 Chủ nhật 3/1. Ghi tên thì điểm từ đầu tuần được giữ; không ghi thì tuần đó không tính.
- [x] Mẫu máy chủ và `CUP-NHA.md`, `MAY-CHU.md`.
- [x] Soát trước khi đưa lên mạng, cùng ngày. Đã sửa: màu sơn thưởng bị mất khi tải lại trang; thẻ giới thiệu tủ huy chương hiện lại mãi sau khi bấm Để sau; thẻ báo huy chương đã nhận rồi; "Hội nào cũng có mặt" đếm theo món nhặt thay vì việc xong (mốc nay là 3, 14, 30); đóng bảng mời thì một giờ thật sau mới hỏi lại; 16:00 tới 16:40 thứ Sáu nói nhầm là không thi; lời ở bảng trò và sau ván khi sổ còn mở; máy chủ phạt đúng tuần của bản lưu tới muộn; ô `farmScore` không có điểm tuần của người không ghi tên.
- [ ] HPVN chép luật mới trước 16:40 thứ Sáu 8/1/2027.
- [ ] Ngày HPVN bật bản 3D, trại chuyển từ bản cũ chỉ mở sẵn tám trò nên chưa ai ghi tên được: chủ game chọn lại tuần đầu (`DK_TU`).
