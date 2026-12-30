# Việc của máy chủ HPVN khi thay sang Hang Sóc mới

Luật đã viết sẵn thành hàm thuần để chép vào Cloud Function: `src/kiem.js` (chống gian lận), `src/doitrai.js` (dọn trại cũ), `src/cup.js` và `may-chu/cupnha.js` (Cúp Nhà luật mới, mô tả ở `CUP-NHA.md`). Trang thử `thu/hpvn.html` chạy đúng mã `may-chu/trangtrai.js` (ví và Cúp là giả); thử bằng `node thu/mang.mjs` và `node thu/kiem.mjs`.

## Mã viết sẵn

`may-chu/trangtrai.js` gom mọi thao tác mới hoặc đổi: `load`, `save`, `restore`, `archive`, `metrics`; bạn bè `friends`, `visit`, `help`, `thank`, `door`, `befriend`, `answer`, `unfriend`; nhóm giúp làng `village`. Ví Gringotts và vé ván chơi giữ nguyên bản đang chạy. Cúp Nhà đổi luật và có thêm Đề thi tuần: xem `CUP-NHA.md`.

```js
import { taoTrangTrai } from './may-chu/trangtrai.js';
import { khoFirestore } from './may-chu/firestore.js';
const TT = taoTrangTrai({ kho: khoFirestore(db), nguoi, goiY, ghiSo, bao });
const r = await TT.xuLy(uid, thanYeuCau); // uid lấy từ phiên đăng nhập, không bao giờ lấy từ thân yêu cầu
```

- `nguoi(uid)` trả `{ ten, nha }` từ hồ sơ thành viên. HPVN phải tự viết hàm này. Nếu HPVN đã có danh bạ bạn bè thì trả thêm `ban: [uid]`; chưa có cũng được, vì người chơi kết bạn ngay trong game bằng mã trại. `goiY(uid)` bỏ trống được.
- `kho` có hai hàm: `giaoDich` (đọc rồi ghi, có khoá) và `doc` (chỉ đọc, không khoá). Danh sách bạn và lúc sang thăm dùng `doc`, để không cản chủ trại đang lưu.
- `TT.guiTin(uid, { tieuDe, loi, den, mo })` gửi một thư báo cho một người; `TT.chuyenSickle(uid, số)` và `TT.rutSickle(uid, số)` là hai chỗ quầy Gringotts gọi vào khi gửi Sickle vào trại và khi đổi Sickle ra Galleon.
- Thử bằng `node thu/maychu.mjs` (56 phép) và `node thu/nhom.mjs` (85 phép về bạn bè và nhóm), kho nằm trong bộ nhớ. **Chưa chạy trên Firestore thật**: HPVN cần thử trên dự án thử trước khi mở cho người chơi.

Năm điều phải giữ, kể cả khi HPVN tự viết lại phần này:

1. Mọi ô ngoài `trai` (`level`, `galleons`, `puzzleArcade`, `bonusArcade`, `farmScore`, `cupTuan`) do máy chủ tính lại từ `trai` bằng `capLuu` và `choMayChu`, không dùng số game gửi lên.
2. Trước khi gọi `kiem()`, số Sickle của bản đang giữ là số nhỏ hơn giữa `trai.xu` và `galleons`. Không làm vậy thì đổi Sickle xong, gửi lại bản cũ là có lại tiền.
3. Mở lại bản dự phòng thì trừ mọi lần đổi Sickle xảy ra sau bản đó; không đủ thì từ chối (mã `SPENT`).
4. Sickle vừa nhận tính theo thư mà bản mới vừa đọc (`hpvnInboxSeq` tăng qua số thư đó), không tính theo lần chuyển. Hộp thư đầy thì không bao giờ bỏ thư Sickle chưa nhận.
5. Số ván thắng hợp lệ lấy từ vé ván chơi trong máy chủ (`van(uid)`), không lấy từ yêu cầu của game.

## Gửi tệp tĩnh
`node dong-goi.mjs` ra thư mục `goi/`. Ba nhóm tệp cần ba cách giữ khác nhau:

| Tệp | `Cache-Control` | Vì sao |
|---|---|---|
| `src/*`, `style-*.css` | `public, max-age=31536000, immutable` | Tên có dấu băm, đổi nội dung là đổi tên |
| `index.html` | `no-cache` | Để bản mới tới người chơi ngay |
| `assets/*`, `fonts/*`, `tro/*` | `public, max-age=604800, stale-while-revalidate=86400` | Tên không đổi giữa các bản |

- Nén: mỗi tệp chữ có sẵn bản `.br` (nhỏ nhất) và `.gz` nằm cạnh. Máy chủ chọn theo `Accept-Encoding`, gửi kèm `Content-Encoding`, `Vary: Accept-Encoding`, và giữ `Content-Type` của tệp gốc. Đừng nén lại `webp`, `woff2`, `mp3`.
- nginx (bản có mô-đun brotli; thiếu thì bỏ dòng `brotli_static`):

```nginx
location /game/trang-trai-hang-soc/ {
  gzip_static on; brotli_static on; gzip_vary on;
  add_header Cache-Control "public, max-age=604800, stale-while-revalidate=86400";
  location ~ /(src/|style-) { gzip_static on; brotli_static on; add_header Cache-Control "public, max-age=31536000, immutable"; }
  location ~ (/|index\.html)$ { gzip_static on; brotli_static on; add_header Cache-Control "no-cache"; }
}
```

- Nơi đặt tệp tự nén sẵn (Firebase Hosting, Cloudflare) thì xoá các tệp `.gz` và `.br` trong `goi/` trước khi đưa lên, chỉ cần đặt `Cache-Control` như bảng.
- Bật HTTP/2 hoặc HTTP/3: lúc mở có chừng ba mươi tệp nhỏ tải cùng lúc.
- `thu/phucvu.mjs` là máy chủ mẫu làm đúng những điều trên; `node thu/goi.mjs` thử bằng nó.

## Bản lưu mới

Chuỗi JSON dưới 1.000.000 byte (trại thật khoảng 4 tới 12 KB).

| Ô | Nghĩa |
|---|---|
| `game` | Luôn là `hang-soc-2`. Bản cũ không có ô này |
| `level` | Trong chương một: số việc đã xong cộng một. Từ hết chương một: số lớn nhất giữa số đó, cấp trại (`capTrai`) và cấp mang từ bản cũ, tối đa 120. Quầy Gringotts vẫn mở ở cấp 10 |
| `galleons` | Số Sickle. Giữ tên cũ để quầy Gringotts hiện nay đọc và trừ được ngay |
| `hpvnInboxSeq`, `lastSavedAt` | Như bản cũ |
| `puzzleArcade`, `bonusArcade`, `farmScore` | Số màn và mốc vụ mùa, đúng tên ô bản cũ, để máy chủ đọc được ngay |
| `cupTuan` | Số màn, điểm và phần góp Cúp Nhà của tuần này theo luật mới. Xem `CUP-NHA.md` |
| `trai` | Trại đầy đủ |

## Thao tác mới: `archive`

Khai báo `archive` trong `features` của phản hồi `load`. Game gửi `{ op: 'archive' }` đúng một lần, khi thấy bản lưu của game cũ.

1. Bản đang giữ không có ô `game`: chép nguyên văn sang chỗ cất lâu dài, không tính vào hai bản dự phòng theo giờ và theo ngày.
2. Tự tính `doiTrai(bản cũ, giờ máy chủ, R, T)` và giữ kết quả để đối chiếu lần lưu đầu.
3. Chưa cất thì từ chối mọi lần lưu có `game: 'hang-soc-2'` (mã `NEED_ARCHIVE`).

Chưa có thao tác này thì game dừng ở màn "Trại này thuộc phiên bản trước" và không ghi đè gì.

### Dọn sang được gì

| Trại cũ | Trại mới |
|---|---|
| Sickle | Giữ nguyên từng đồng |
| Số màn đã qua của tám trò | Giữ nguyên, tối đa 150; kỷ lục tháp cũ cất trong `trai.cu.kyLuc` |
| Ruộng, đường, hàng rào, đèn, cây, ghế, hoa | Món miễn phí trong khay Xây, theo tỉ lệ, có trần |
| Cấp 20, 50, 90 | Sáu việc sửa sang có sẵn bậc 1, 2, 3 |
| Tên trại và cấp | Biển gỗ dựng cạnh cổng |
| Bạn bè, sinh vật, thẻ bài, Sổ Mùa | Chưa có chỗ trong bản mới, còn trong bản đã cất |

## Chống gian lận trong `save`

`kiem(bản trước, bản mới, giờ nhận trước, giờ này, vé thắng, Sickle vừa gửi qua thư)` trả về `{ ok, loi, thuNhap, toiDa }`.

- Trại sai luật vẫn được cất. Chỉ khóa đổi Sickle sang Galleon (`reverseFlagged`) và không cộng Cúp Nhà, rồi ghi nhật ký cho quản trị xem.
- Bắt được: cộng Sickle, giả số việc, mua mà không trả tiền, nhảy màn, chỉnh giờ, món đặt đè nhau, bậc và món lạ.
- Không bắt được: người viết máy chơi thật từng ván. Mức cày 24 giờ mỗi ngày ở bảng dưới là trần của kiểu này.
- Đã thử 24.408 lần lưu của người chơi máy làm việc nhanh nhất có thể, có mở đất, xây món lớn, tu bổ và mua xe hàng: không báo nhầm lần nào. Cả 88 ca trong `thu/kiem.mjs` đều đúng: kiểu sửa bản lưu nào cũng bị bắt, chơi thật thì không bị báo.
- Hội mùa (`s.hoi`): mỗi ngày một giỏ, năm giỏ một tuần, xong hội cho một món riêng của mùa, không cho Sickle. `kiem()` báo `hoi` khi món mùa hoặc số giỏ tăng nhanh hơn thế.
- Ô mới trong `trai` so với mẫu chương một, máy chủ chỉ cần chép nguyên và để `kiem()` soi:

| Ô | Nghĩa | Mã khi sai |
|---|---|---|
| `rec[trò].sao` | Chuỗi số 1 tới 3, mỗi chữ là sao của một màn | `sao-la` |
| `rec[trò].ct` | Số màn Cao Thủ đã qua sau màn 150, số nguyên 0 tới 99.999, chỉ có khi `xong` bằng 150 và trò thuộc `CAO_THU` (9 trò, trừ Soi Tranh và Kính Màu). Không cho Sickle, sao hay điểm Cúp Nhà; tăng bao nhiêu cộng chung vào hạn mức ván (`VAN_NGAY`, `VAN_NHANH`, vé ván) | `ct-la`, `lui-<trò>`, `man-<trò>` |
| `rec[trò].do` | Ván dở `{ man, d, ms, thi }`: `man` không vượt màn kế tiếp (hoặc màn Cao Thủ `150 + ct + 1`), `d` dài tối đa 2.400 ký tự gồm chữ, số và `. , : -`, `ms` không âm, `thi` là mã tuần khi đó là ván của Đề thi tuần. Chỉ để chơi tiếp, máy chủ không tính thưởng từ đây | `do-la` |
| `rec.goods_sort` | Trò thứ chín, Xếp Kệ. Cùng khuôn với tám trò kia và là một môn của Cúp Nhà, máy chủ phải thêm môn theo `CUP-NHA.md` | `man-la`, `sao-la` |
| `rec.minesweeper`, `rec.fish_shooter` | Trò thứ mười và mười một, Dò Mìn và Bắn Cá. Cùng khuôn với `goods_sort`: là môn của Cúp Nhà, không cho Sickle. Số màn của ba trò mới chỉ nằm trong `trai` và `cupTuan`, không ghi vào ô `bonusArcade`. Số màn hai trò này ở game cũ (tên cũ trên máy chủ là `caro` và `chess`) không chuyển sang, vì game cũ đã đặt lại về 0 | `man-la`, `sao-la` |
| `cup.mon[trò]` | Sổ tuần `{ dau, moi, thi, van }`: màn mới được tính, sao từng màn thi, số ván thắng. Không cho Sickle | `cup`, `cup-moi`, `cup-thi` |
| `giup.tim` | Hộp bánh Fleur gói, 0 tới 3. Mỗi hộp cho lần Giao đẹp kế tiếp thêm 1 tim, không cho Sickle | `giup`; `than` khi tim tăng quá mức cho phép |
| `can[cây]` | Kỷ lục hội cân, số nguyên 0 tới 2.200 cho sáu giống trong `CAN`. Không sinh Sickle. Món `bigiai` chỉ hợp lệ khi có ít nhất một kỷ lục từ 1.850 | `can-la`, `mon-can` |
| `phaohoa` | Hộp pháo hoa Weasley, có khi đủ sao | `mon-sao` |
| `vat` | Chuyện nhà mỗi ngày: ngày, truyện đã nghe | không cho Sickle |
| `ga`, `tao`, `vac` | Trứng, táo, mẻ đang nấu trong vạc | `trung`, `tao`, `vac` |
| `dem.man`, `dem.keo`… | Số lần làm từng món, dùng để tính tay nghề | `chua-mo` khi có món chưa mở |
| `co.dentroi` | Cây đèn trời, chỉ có sau chương ba | `mon-truyen` |
| `sang` | Lời nhờ sáng nay `{ ngay, lon, qua, cu }`. `lon.den` là ngày cuối còn nhận. Đơn lớn có Sickle, nằm trong trần của `kiem()`; đơn `qua` không có Sickle | `don` khi giao mà không đủ hàng |
| `oven.cho`, `oven.xong` (và `vac`, `que`) | Mẻ xếp sẵn `[món, phần đã xong]` và mẻ đã chín chưa lấy | `lo` khi nhiều hơn số mẻ lò giữ được hoặc sai khuôn |
| `plots[i].vun` | Số lần đã vun trong vụ này, 0 tới 2 | `gat`, `gat-k` khi gặt nhanh hơn mức vun và mưa cho phép |
| `hoi.sap`, `hoi.moc`, `dem.sap` | Hàng đã góp cho sạp làng trong mùa và số mốc đã nhận. Không cho Sickle | `sap`; `gop` khi góp nhiều hơn hàng làm ra |
| `tuyet`, `dem.tuyet` | Sáu đống tuyết của ngày, người tuyết cao mấy phần, màu khăn | `tuyet` |
| `homnay`, `dem.homnay` | Ba việc của ngày và đã nhận quà chưa. `ok`, `d0` chỉ có ở nhịp nhanh | `homnay` khi nhận hơn một lần mỗi ngày (nhịp nhanh: mỗi mùa, xem `kyHom`) |
| `xin` | Việc truyện đã xin hàng ở hầm bác Hagrid, chỉ có ở chương một | không cho Sickle |
| `hom.doi`, `hom.kem` | Số lần đổi đơn (3 mỗi ngày) và phân bón tặng kèm (5 mỗi ngày) | không cho Sickle |

### Chơi dài hạn (`src/cap.js`)

Các ô này không sinh Sickle. Máy chủ chép nguyên và để `kiem()` soi.

| Ô | Nghĩa | Mã khi sai |
|---|---|---|
| `khu` | Khu đất đã mở, trong bốn khu `ao`, `doi`, `sau`, `rung` | `khu` khi khu lạ, trùng hoặc chưa đủ cấp; `di-lui` khi mất đi |
| `lon[món].bac` | Số chặng đã xây xong, 0 tới 3 | `lon`, `mon-lon`, `di-lui` |
| `lon[món].tu` | Số lần tu bổ sau khi xong ba chặng, không có trần. Giá và hàng tính bằng `changThu(món, i)` | `lon` khi có mà chưa đủ ba chặng; `di-lui`; `tien` khi không trả tiền |
| `gop[món]` | Hàng đã góp cho chặng kế | `gop` khi góp quá số cần |
| `tho` | Tốp thợ đang làm `{ k, tu, den, an }`, giờ tính bằng mili giây theo giờ máy chủ. Mỗi ngày bớt được tối đa 4 giờ nhờ đãi ăn trưa | `tho` khi xong sớm hoặc tự rút ngắn |
| `capNhan` | Cấp trại đã nhận quà | `cap` khi lớn hơn cấp tính từ `dem`; `di-lui` |
| `cu.cap` | Cấp mang từ bản cũ, không bao giờ đổi | `cap-cu` |
| `capGiu`, `nhip2` | Cấp đã đạt trước khi đổi cách tính cấp ngày 25/12/2026, chỉ có ở bản lưu thử cũ. Trại tạo mới không có `capGiu` | `cap-cu` khi tự thêm hoặc sửa |
| `hang`, `xe` | Món đã mua ở xe hàng cuối tuần, và tuần mua gần nhất | `mon-xe`, `xe` |
| `cuu`, `que`, `dem.len`, `dem.aolen` | Đàn cừu và ghế đan của bác Molly | `len`, `aolen` |
| `tran`, `dem.tran` | Tuần đã xem trận Quidditch, thưởng phân bón | `tran` |

- Cấp trại tính lại được từ `dem` bằng `capTrai(trai)`, nên máy chủ không cần tin con số game gửi lên.
- `kiem()` cộng tiền mở đất, tiền xây và tiền xe hàng vào của cải, nên mở đất mà không trả tiền vẫn bị bắt.
- Vé ván chơi (`runs`) vẫn dùng `src/hpvn/serverRules.ts`. Khi đã phát vé thì truyền số ván thắng hợp lệ vào `kiem()`.

### Đợt 4: tiệc cưới, album, bạn bè, bản nháp

| Ô | Nghĩa | Mã khi sai |
|---|---|---|
| `cuoi` | Việc chuẩn bị tiệc cưới ở chương bốn: chặng đang làm, hàng đã góp, giờ xong. Mở khi xong ba chương đầu và trại cấp 14 (`CUOI_CAP`); mỗi chặng có mốc cấp riêng ở ô `cap` trong `CUOI` (14, 18, 22… tới 50) và số ngày hẹn `nghi`. Không sinh Sickle, chỉ tiêu hàng | `cuoi` khi mở sớm, vượt cấp, vượt ngày hẹn hoặc góp quá số; `di-lui` |
| `phusa` | Bãi phù sa bên kia suối: `{ ngay, co }`, `co` là mã các món đã bới trong `PHU_SA`. Mỗi ngày một món, cần khu `sau`. Không sinh Sickle, không sinh phân bón | `khu-dat`, `di-lui` |
| `nam` | Vòng nấm hát ở bìa rừng: `{ ngay, bai }`, `bai` từ 0 tới 12. Mỗi ngày một bài, cần khu `rung`. Cho 1 phấn giống lạ mỗi lần | `khu-dat`, `di-lui` |
| `khuay`, `dem.khuay` | Ngày khuấy vạc gần nhất. Mỗi ngày một lượt, phải có mẻ đang nấu. Cho nhiều nhất 1 phấn giống lạ, không có Sickle | `khuay`, `di-lui` |
| `hoi.vb`, `hoi.dau` | Giỏ hội nhờ việc tay: đang đếm cho giỏ thứ mấy, và sổ đếm lúc giỏ đó tới lượt. Việc lấy từ `VIEC_TAY` (`dem.lun`, `dem.mua`, `dem.tuyet`, `dem.bay`, `dem.chup`, `dem.khuay`, hoặc tổng các luống đã gặt) | `hoi` khi giao giỏ mà sổ đếm chưa đủ |
| `cuoi.dau` | Như trên, cho chặng cưới có `viec` trong `CUOI`. Không đổi trong suốt một chặng | `cuoi` |
| `lang`, `dem.lang` | Đơn của làng: `{ n, tuan, khu, gop, xem }`. `n` số đơn đã giao, `tuan` tuần giao gần nhất, `khu` các khu đã mở lúc đơn bắt đầu (để số hàng không đổi giữa chừng). Mở từ cấp 15, mỗi tuần nhiều nhất một đơn. Trả bằng món trang trí và 1 phấn giống lạ, không có Sickle, không có phân bón | `lang`, `di-lui` |
| `than` | Tim của từng người: `{ ron: [tim, ngày nhận gần nhất] }`, 13 người, mỗi người 0 tới 15 tim. Mỗi người mỗi ngày nhận một lần, 1 tim, đơn cả mâm 2 tim. Mốc 3, 8, 15 tặng món trang trí, không có Sickle. Tổng tim tăng không quá hai lần số đơn giao thêm | `than`, `di-lui`, `mon-xe` |
| `cho[].them`, `order.them` | Món thêm của đơn cả mâm `[món, số]`, đã gộp sẵn trong `need`. Giá tính bằng `giaMam`, trần 500 trước khi nhân mùa hay gấp đôi | |
| `giua` | Đã xem mấy chuyện ngắn ở cấp 8, 10, 12 (0 tới 3). Mỗi chuyện tặng một món trang trí | `giua`, `di-lui` |
| `gopXu` | Tiền góp trước cho khu đất hoặc món lớn từ 80.000 Sickle, tính là của cải cho tới lúc khởi công | `gop-xu`, `tien` |
| `them` | Số món kỷ niệm đã nhờ làm thêm, giá ở bảng `THEM` trong `cap.js` | `dat-them`, `di-lui`, `tien` |
| `plots` | Nhiều nhất 12 luống cộng 2 cho mỗi khu đất đã mở (`maxLuong`) | `qua-nhieu-mon` |
| `dem.mua`, `dem.chup` | Số lần gọi mưa (mỗi ngày một) và số ảnh đã chụp | `viec-tay` |
| `anh`, `anhNho`, `anhTreo` | Số sao từng chủ đề ảnh, ảnh bác Arthur đang nhờ, chủ đề đang treo trên giá. Ảnh chụp nằm trong máy người chơi, không gửi lên máy chủ | `anh`, `mon-anh` |
| `ban` | Lò sưởi Floo: `{ ngay, giup, n, moc, ai, so, moi, xem, lai }`. `n` là số lần đã giúp; mỗi ngày giúp được 10 trại, chỉ 3 trại đầu có quà; các mốc ở `MOC_BAN` cho món trang trí. `so` là sổ khách 20 dòng, mỗi dòng có `uid`, `o` (luống đã tưới), `on` (đã cảm ơn) | `ban`, `mon-ban`, `di-lui` |
| `nhom` | Phần của người này trong nhóm giúp làng: `{ n, qua, gop, cho }`. `n` số đơn đã xong cùng nhóm, `qua` đồ làng đã tặng, `gop` hàng đã góp, `cho` là `{ id, tuan, g, n }`: hàng đang để riêng chờ máy chủ nhận. `n` và `qua` chỉ tăng theo thư `kind: 'nhom'`; `gop` không được ít hơn số máy chủ đã nhận | `nhom`, `di-lui`, `mon-xe` |
| `phien` (ngoài `trai`) | Mã ngẫu nhiên của lần mở trang đã ghi bản này. Dùng để biết bản nháp trên máy có đúng là phần nối tiếp hay không | không soi |
| `lai` | Sổ giống lạ: `phan` (số lần có phấn của từng giống), `co` (giống đã có, theo thứ tự), `chon` (giống đang gieo của từng cây), `moc` (số mốc quà đã nhận), `nhuom` (số giỏ đã gặt của từng giống đã có, tối đa 3; đủ 3 thì có màu sơn `g-<mã giống>`). Luống có thêm ô `giong`. `kiemLai` trong `src/laigiong.js` soi các ô này, `kiem()` đã gọi sẵn | `lai`, `lai-la`, `mon-lai`, `di-lui` |
| `cotco`, `vong`, `daiphun`, `kinhthienvan`, `phuonghoang`, `cupvang` trong `do`, `co` | Quà mốc cấp 40, 50, 60, 80, 100, 120. Mỗi món một cái, chỉ hợp lệ khi cấp trại đã tới mốc | `mon-cap` |
| `order.l`, `cho[].l` | Số thứ tự lời của đơn cú, 1 tới 3. Chỉ để hiện chữ, không ảnh hưởng tiền | không có |
| `tin` | Năm thư báo gần nhất và số thư chưa đọc. Không có giá trị gì để đổi, không cần soi | không có |

### Dời nhà, kiểu mái và màu (`src/ao.js`)

| Ô | Nghĩa | Mã khi sai |
|---|---|---|
| `hangsoc`, `xebay` trong `do` | Chỗ đứng của Hang Sóc và chỗ đậu xe bay. Trại nào cũng có đúng một cái mỗi thứ, dời thoải mái, không bán được | `nha-xe` khi thiếu hoặc thừa; `de-nhau` khi đè lên món khác |
| `ao` | `{ nha: { k, m, t, g }, kho: { m, t, g }, choitra: { m, t, g }, …, co: ['k.rom', 'm.tim'] }`: kiểu mái, màu mái, màu tường, màu khung đang dùng, và những thứ đã mua. Thiếu mục nào là để kiểu gốc. Màu tự nhuộm (`g-…`, `p4`, `p8`, `p12`, `n4`, `n8`, `n12`) không mua được và không ghi vào `co`: quyền dùng suy thẳng từ `lai.nhuom`, `phusa.co`, `nam.bai` (`daNhuom`) | `ao` khi có mục lạ hoặc mặc thứ chưa mua, chưa nhuộm; `tien` khi tự thêm mà không trả tiền; `di-lui` khi thứ đã mua biến mất |
| `choitra`, `thapcu`, `nhacay`, `nhahagrid`, `tiemweasley` trong `do`, `co` | Năm căn nhà mua ở cửa hàng Hẻm Xéo, 15.000 tới 90.000 Sickle, mở ở cấp 5, 9, 13, 18, 24. Mỗi trại một căn mỗi kiểu, bán lại đúng giá mua, không sinh hàng hay Sickle | `mon-nha` khi chưa tới cấp, có hai căn, hoặc khai là đồ được tặng; `tien` khi tự thêm mà không trả tiền |

- `cuaCai()` cộng tiền đã mua kiểu mái và màu vào của cải. Không có cách nào đổi ngược ra Sickle.
- Khách sang thăm thấy đúng chỗ đứng, mái và màu của chủ trại. `traiXem()` chỉ gửi thứ đang dùng, không gửi danh sách đã mua.
- Bản lưu thử cũ chưa có hai món này thì `moTrai()` đặt vào chỗ ban đầu.

Bản nháp: mất mạng quá 8 giây thì game cất một bản trên máy. Lần mở sau chỉ dùng bản đó khi máy chủ chưa nhận bản nào từ máy khác, hộp thư không lùi và số Sickle máy chủ giữ (`galleons`) còn khớp với `trai.xu`. Dùng rồi vẫn phải lưu lại qua `kiem()` như thường.


## Thư báo: hộp thư `kind: 'tin'`

`{ kind: 'tin', seq, tieuDe, loi, luc, den, mo }`. `tieuDe` tối đa 60 chữ, `loi` tối đa 600 chữ, `den` là giờ hết hạn (bỏ trống thì không hết hạn), `mo` là một trong `cup, hoi, album, so, ban` để thư có nút mở đúng bảng đó. Cú mang thư tới, người chơi tự bấm đọc. Game bỏ mọi địa chỉ trang trong lời thư, và thư không bao giờ kèm quà.

## Bạn bè: thăm trại nhau qua máy chủ

Khai báo `friends` trong `features` của phản hồi `load`. Không khai báo thì game không dựng lò sưởi Floo. Luật thuần nằm trong `src/banbe.js`.

| Thao tác | Game gửi | Máy chủ trả |
|---|---|---|
| `friends` | không có gì | `{ toi: { ma, moCua }, ban, xin, goiY }`. `ma` là mã trại sáu ký tự, `ban` là danh bạ, `xin` là người đang chờ trả lời, `goiY` là trại cùng nhà đang mở cửa. Mỗi người `{ uid, ten, nha, cap, khat }`; `khat` là số luống đang khát, tính bằng `canTuoi()` |
| `visit` | `hostUid` | `{ ban: { uid, ten, nha, cap, khat, quen, daXin }, trai }`, trong đó `trai` là kết quả của `traiXem(bản lưu)` |
| `help` | `hostUid`, `viec: 'tuoi'` kèm `luong: [số]`, hoặc `viec: 'thiep'` kèm `thiep` (một trong tám mã có sẵn) | `{ ok: true }` |
| `thank` | `uids: [uid]`, tối đa 12 | `{ gui: số lời đã gửi }`. Chỉ gửi cho người thật sự đã ghé trong bảy ngày, mỗi lần ghé một lời |
| `door` | `open: true` hoặc `false` | `{ mo }`. Mở hay đóng cửa trại cho người cùng nhà; mặc định là đóng |
| `befriend` | `code` (mã trại) hoặc `hostUid` | `{ ok, ten, da? }`. `da` là hai bên đã thành bạn. Dùng `hostUid` chỉ được với người vừa ghé trại mình, người cùng nhóm, hoặc trại đang mở cửa cho nhà mình |
| `answer` | `hostUid`, `ok: true` hoặc `false` | `{ ok: true }` |
| `unfriend` | `hostUid` | `{ ok: true }`, gỡ cả hai bên |

Mã lỗi game đọc được: `LIMIT`, `NOT_NEEDED`, `HOST_FULL`, `NOT_FOUND`, `NO_CODE`, `SELF`, `BOOK_FULL`. Mã khác thì game báo mạng chập chờn và cho thử lại.

Máy chủ phải tự làm những việc này, đừng tin game:

1. **Chỉ gửi `traiXem()`**, không bao giờ gửi nguyên bản lưu của người khác. Phần đã lọc không có Sickle, túi đồ, đơn hàng, tên thật, nhóm hay hộp thư.
2. Chỉ cho thăm bạn, người cùng nhóm, hoặc trại tự bật mở cửa cho cùng nhà. Người lạ gọi `visit` thì nhận `NOT_FOUND`, giống hệt trại không tồn tại.
3. Mỗi người tưới giúp tối đa 10 trại một ngày, mỗi trại một lần một ngày cho mỗi khách; gửi tối đa 20 lượt tính cả thiệp. Mỗi trại nhận tối đa 12 lượt một ngày.
4. Dựng thư bằng `thuGiup()` và `thuBan()`, bỏ vào hộp thư của chủ trại kèm số `seq` kế tiếp. `uid` trong thư do máy chủ ghi, không lấy từ game. Thiệp chỉ gửi mã, lời do game viết sẵn, nên không có chữ tự do để kiểm duyệt.
5. Không có thao tác nào chuyển Sickle hay hàng hoá từ người này sang người khác.
6. Dò mã trại: gõ sai 10 lần thì chờ sang ngày. Bị từ chối kết bạn thì 30 ngày sau mới xin lại được, và người xin không được báo là đã bị từ chối.

## Nhóm giúp làng: `village`

Khai báo thêm `village` trong `features`. Không khai báo thì game giấu thẻ Nhóm, các phần khác vẫn chạy. Luật thuần nằm trong `src/nhomlang.js`.

Nhóm có từ hai tới sáu trại. Mỗi tuần (bắt đầu thứ Bảy) làng nhờ một đơn lớn, số hàng tính theo số người còn chơi lúc nhận đơn. Ai góp từ 12 phần công trở lên đều nhận quà trang trí khi cả nhóm xong; hết tuần chưa xong thì được hai khóm hoa. Quà không có Sickle và không có phân bón. Không ai làm trưởng nhóm, không ai đuổi được ai, không có ô gõ chữ.

| `viec` | Game gửi thêm | Việc máy chủ làm |
|---|---|---|
| `xem` | không có gì | Trả nhóm đang ở, hoặc `ds`: các nhóm có bạn mình và còn chỗ |
| `lap` | `ten` (số thứ tự trong `TEN_NHOM`), `moi` | Lập nhóm. `moi: true` là nhận cả người lạ |
| `vao` | `nhom` | Vào nhóm của bạn, hoặc nhóm nhận người lạ |
| `ghep` | không có gì | Tìm một nhóm nhận người lạ; không có thì lập nhóm mới |
| `mo` | `moi` | Bật tắt nhận người lạ |
| `roi` | không có gì | Rời nhóm. Hàng đã góp vẫn được tính quà |
| `gop` | `ma` | Nhận phần hàng nằm ở `trai.nhom.cho` của **bản lưu máy chủ đang giữ**, trả `nhan` là số món đã nhận |

Mọi `viec` đều trả `{ nhom, inbox }`; quà nằm trong thư `{ kind: 'nhom', viec: 'xong' | 'lo', tuan, i, qua }`.

Góp hàng đi ba bước để mất mạng cũng không mất hàng: game chuyển hàng vào `trai.nhom.cho` với một mã mới, lưu trại, rồi gọi `gop` với đúng mã đó. Máy chủ đọc số lượng từ bản lưu, không đọc từ yêu cầu. Gửi lại cùng mã thì trả lời y như lần đầu. Tên ô phải là `ma`: ô `id` đã được cầu nối dùng để đánh số tin nhắn.

Mã lỗi: `NOT_SAVED`, `FULL`, `OLD_ORDER`, `NOT_MEMBER`, `FULL_GROUP`, `IN_GROUP`, `NOT_FOUND`, `BUSY`.

Kho cần thêm bốn loại tài liệu ngoài hồ sơ theo uid. uid của HPVN không được chứa dấu hai chấm.

| Khoá | Chứa gì | Cỡ |
|---|---|---|
| `ma:<mã trại>` | uid của chủ mã | rất nhỏ, mỗi người một cái |
| `cua:<nhà>` | Trại cùng nhà đang mở cửa và ngày mở game gần nhất | tối đa 300 trại, quá 14 ngày không mở game thì tự rơi ra |
| `nhom:<mã>` | Một nhóm: người, đơn đang làm, bốn tuần gần nhất | khoảng 5 KB |
| `cua:nhom` | Các nhóm nhận người lạ | tối đa 300 nhóm |

Hồ sơ theo uid có thêm: `ma`, `moCua`, `cuaNgay`, `ban`, `xin`, `tuChoi`, `khach`, `xinNgay`, `sai`, `nhom`, `nhomCu`, `nhomTuan`, `nhomGop`, `gopNhom`. Không ô nào nằm trong `trai`, nên game không sửa được.

Chưa có công cụ báo xấu người chơi, vì trong game chỉ có tên thành viên HPVN và lời viết sẵn. Tên hiển thị lấy từ hồ sơ HPVN nên chỗ kiểm duyệt là HPVN.

## Báo lỗi và số liệu: `metrics`

Khai báo `metrics` trong `features`. Game gửi `{ op: 'metrics', summary }` năm phút một lần, lúc rời trang và bốn giây sau lỗi đầu tiên. Người chơi tắt được trong Cài đặt.

- `summary` gồm: số giây chơi, số giây thật sự mở, loại máy, thời gian vào trại, tốc độ khung hình (trung vị và 1% chậm nhất), số lần mở từng bảng, phần tăng thêm của các bộ đếm, câu chuyện đi từ việc nào tới việc nào, và tối đa 12 lỗi đã gộp.
- Không có tên, mã tài khoản, địa chỉ trang hay phần sau dấu `#`; `lamSach()` cắt những thứ đó trước khi ghi. Máy chủ đừng ghép thêm mã người chơi vào bảng số liệu.
- Nên theo dõi trước tiên: tỉ lệ người qua việc đầu tiên, tỉ lệ quay lại ngày 1 và ngày 7, thời gian vào trại ở mức 90%, và lỗi nào chạm nhiều phiên nhất.

## Kinh tế

Người chơi máy chạy 90 ngày giờ thật (`node thu/daihan.mjs 90`; `AI=Đều` để chạy riêng một kiểu, `MAY=1` cho máy cày 24 giờ). Sickle thu mỗi ngày, trước và sau lần cân bằng ngày 25/12/2026:

| Kiểu chơi | Tuần đầu | Ngày 24 tới 30 | 14 ngày cuối | Còn thừa sau 90 ngày | Bản đang chạy (đã làm lại) |
|---|---|---|---|---|---|
| Ít: 3 lần ghé, mỗi lần 6 phút | 3.166 → 3.106 | 6.025 → 6.203 | 5.361 → 5.174 | 35.405 → 48.270 | 9.533 |
| Đều: 6 lần ghé, mỗi lần 12 phút | 5.736 → 5.002 | 9.489 → 9.094 | 10.034 → 9.814 | 12.850 → 56.270 | 34.947 |
| Nhiều: mở game 10 tiếng | 27.255 → 14.591 | 35.499 → 17.303 | 39.808 → 16.500 | 1.772.590 → 55.255 | 125.015 |
| Máy cày 24 giờ (trước đo 80 ngày, sau đo 60 ngày) | 59.694 → 24.649 | 54.614 → 21.039 | 70.878 → 23.976 | 3.642.300 → 76.530 | chưa đo |

- **Giá đơn suy ra từ bảng `GIA`** trong `src/rules.js` (cây lâu lớn đắt hơn, món nấu luôn đắt hơn đồ đem nấu), không nhập tay. Mỗi đơn từ 120 tới 500 Sickle.
- **Cú mệt** (`CU_MET`, `phanDon`): ba đơn đầu ngày trả gấp đôi, từ đơn thứ 21 trong ngày trả 60%, từ đơn thứ 37 trả 32% (trước 26/12/2026 là 25 và 41, 35%; phần nền của mỗi đơn cũng hạ từ 45 xuống 38 vì ngày nay có thêm đơn lớn và đơn nhỏ). Đây là chỗ giảm thu nhập của người cày và của máy. `kiem()` tính trần tiền theo đúng các nấc này.
- **Tu bổ** (`changThu`, `s.lon[món].tu`): món lớn xong ba chặng thì tu bổ được mãi, mỗi lần đắt hơn lần trước, nên Sickle luôn có chỗ tiêu. Tu bổ chỉ thêm dây cờ để nhìn và kinh nghiệm cấp trại.
- Tỷ giá hiện nay là 1.000.000 Sickle đổi 100.000 Galleon. Nếu không tiêu gì, người chơi đều cần khoảng 105 ngày cho một gói, người mở game 10 tiếng khoảng 60 ngày (trước đây khoảng 27 ngày). Giữ nguyên gói 1.000.000.
- Thắng mười một trò không cho Sickle, chỉ cho quà giúp việc trong trại.
- Chỗ tiêu Sickle: sáu việc sửa sang tổng cộng 120.700, bốn khu đất 206.000, bốn món lớn 1.110.000, tu bổ từ 135.000 một lần và tăng mãi, xe hàng mỗi tuần ba món (1.500 tới 9.000 một món), luống đất đắt dần, đồ trang trí.
- Thần lùn trả công 15 con mỗi ngày; ba đơn đầu ngày trả gấp đôi, để người chơi ít không thua xa.

## Cập nhật quà có chọn và màu theo cấp (Việc 10)

Không phần thưởng nào ở mục này sinh ra Sickle; mọi món trang trí được tặng đều vào `trai.co` (khi đặt xuống sân mang `cu: 1`, giá bán lại bằng 0). Máy chủ chép các hàm thuần mới trong `src/` là tính lại và soi được y hệt:

- **Hàm thuần mới / cập nhật**:
  - `src/homnay.js`: `quaNgay(s)` trả danh sách quà chọn khi xong đủ ba việc trong ngày (phấn giống lạ nếu đã mở lai giống và còn giống chưa đủ phấn, đồ trang trí xoay vòng theo ngày trong `QUAY_TRANG`, hoặc 2 phân bò, kho đủ `DU_PHAN = 6` bao thì thay bằng món trang trí khác trong `QUAY_TRANG`); `coQuaNgay(s)` kiểm tra đang chờ chọn quà; `chonQuaNgay(s, i)` nhận đúng một lần trong ngày (qua ngày mới mà chưa chọn thì `homNay(s)` tự nhận món trang trí của ngày cũ).
  - `src/ao.js` & `src/cap.js`: thêm 15 màu nhà chỉ mở theo cấp trong `MAU` (`capAo(loai, id)`, `mauTheoCap(cap)`). Quyền có màu suy thẳng từ `s.capNhan >= capAo(loai, id)` trong `coAo`, `dungAo`, `tienAo`, `aoHop`; `nhanCap(s)` trả thêm danh sách `mau` vừa mở.
  - `src/laigiong.js`: `giongGan(s)` chọn giống lạ đang lai gần xong nhất; `tangPhan(s, id)` cộng 1 phấn không vượt trần; `tangGiong(s, k)` đếm số món `k` được tặng từ `MOC_GIONG` (mốc 2: `3 hoa`, mốc 4: `kehat`, mốc 8: `boncham`, mốc 12: `bunhinhoa`, mốc 16: `xichdu`) để `dungKhuon()` cộng vào hạn mức `mon-xe`.
  - `src/rules.js`: `QUA_GIO`, `hoiNay(s)`, `giaoGio(s)` (giỏ 1 và 4 cho phấn giống lạ, chưa mở lai thì `2 hoa`; giỏ 2 kèm `2 hoa`, giỏ 3 cho `2 bon`, giỏ 5 cho `1 ghe`, đều vào `s.co`); `uomHoa(s)` và `conUom(s)` đổi 4 phân bò lấy 1 `bon` vào `s.co`, tối đa `UOM_NGAY = 3` lần mỗi ngày.
- **Trường mới trong `trai`**:
  - `hom.uom`: số nguyên `0..3`, đếm số lần bác Molly ươm hoa trong ngày (`kiem()` báo `uom` nếu vượt 3 lần/ngày hoặc tự cộng thêm `bon` miễn phí).
  - `homnay.du`, `homnay.sd`: ghi nhận đã hoàn thành đủ ba việc và mốc đếm đơn đầu ngày để qua ngày tự cộng món trang trí nếu người chơi quên chọn (`kiem()` báo `homnay` nếu nhận quá một lần mỗi ngày hoặc tự cộng đồ trang trí ngày).
  - Màu nhà theo cấp **không ghi thêm trường nào** vào `trai` hay `trai.ao.co` (`kiem()` báo `ao` nếu mặc màu chưa tới `capNhan` hoặc nhét màu theo cấp vào `ao.co`).

## Cập nhật chậu giống lạ (Việc 11)

Chậu giống lạ chỉ tiêu phân bò và bày sân, không sinh Sickle, không bán lại được ra tiền (`gia: 0, ky: 'chau'`).

- **Hàm thuần và món mới**:
  - `src/laigiong.js` & `src/rules.js`: `dsGiong()` sinh 16 món `chau_<mã giống>` trong `ITEMS` (`1×1` ô, `gia: 0`, `ky: 'chau'`, tên `"Chậu <tên giống viết thường>"`); `uomChau(s, id)` trừ `PHAN_CHAU = 3` phân bò trong `s.bag.phan` và cộng 1 `chau_<id>` vào `s.co`, chỉ cho phép khi `daCo(s, id)` và tổng số chậu `soChau(s, id)` (đang bày trong `s.do` cộng trong `s.co`) chưa tới `CHAU_TOI_DA = 2`.
  - `src/kiem.js` (`dungKhuon`): khóa `chau_*` lạ trong `s.co` bị báo `mon-la`; số âm, có chậu của giống chưa sở hữu trong `trai.lai.co`, hoặc tổng số chậu của một giống vượt `2` bị báo `mon-lai`.
- **Không thêm trường mới vào bản lưu `trai`**:
  - Chậu giống lạ dùng đúng `trai.co['chau_<id>']` và `trai.do` sẵn có.
  - Trạng thái bấm `"Nói thẳng"` để xem công thức thay câu đố (`CAU_DO`) chỉ lưu ở `localStorage` của trình duyệt (`hang-soc-giong-thang`), không gửi lên máy chủ.

## Đổi quà và nhịp mở (2026-12-30)

Máy chủ chép lại `src/rules.js`, `src/homnay.js`, `src/cap.js`, `src/chuyenngay.js`, `src/albumanh.js`, `src/banbe.js`, `src/luattro.js`, `src/kiem.js`. Không thêm trường bắt buộc nào, bản lưu cũ dùng tiếp được, Sickle không đổi.

- Quà phân phần lớn đổi thành món bày sân trong `trai.co`. `kiem()` tính số món được phép từ chính các bảng quà: `QUA_GIO`, `SAP` (tổng 13 món một mùa), `tangMau` (chuyện nhà, mỗi ngày một mẩu), `tangAnh` (album), `tangBan` (bạn bè), `daTang` (lên cấp).
- Quà trò Sinh Vật đổi từ 2 phân sang bớt một phần tư thời gian ăn của con vật đang ăn; `kiem()` nới ngưỡng `sua`, `trung`, `len` thêm một lượt mỗi ngày.
- `MO_DAN` lùi lúc mở vài thứ của chương hai. `kiem()` vẫn chấp nhận từ `CHUONG1`, để trại cũ đã mở sớm không bị từ chối.
