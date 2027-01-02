# Việc của máy chủ HPVN khi thay sang Hang Sóc mới

Luật đã viết sẵn thành hàm thuần để chép vào Cloud Function: `src/kiem.js` (chống gian lận), `src/doitrai.js` (dọn trại cũ), `src/cup.js` và `may-chu/cupnha.js` (Cúp Nhà luật mới, mô tả ở `CUP-NHA.md`). Trang thử `thu/hpvn.html` chạy đúng mã `may-chu/trangtrai.js` (ví và Cúp là giả); thử bằng `node thu/mang.mjs` và `node thu/kiem.mjs`.

## Chép những tệp nào

```bash
node may-chu/chep.mjs <thư mục trong Cloud Function>
```

Lệnh này chép đúng những tệp máy chủ cần, giữ nguyên `src/` và `may-chu/`, và chạy lại được mỗi lần game đổi luật. Các mục bên dưới có ghi "chép lại tệp này, tệp kia" thì chạy lệnh trên là đủ.

- Từ 2027-01-01 luật chơi được chia ra thư mục `src/luat/`; `src/rules.js` chỉ gom lại nên **phải chép cả thư mục đó**. Lệnh trên đã tính. Con số và cách tính không đổi vì việc chia tệp.
- Đừng sửa các tệp này trên máy chủ. Hai bên khác luật thì người chơi thật bị báo nhầm là gian lận.

## Mã viết sẵn

`may-chu/trangtrai.js` gom mọi thao tác mới hoặc đổi: `load`, `save`, `restore`, `archive`, `metrics`; bạn bè `friends`, `visit`, `help`, `thank`, `door`, `befriend`, `answer`, `unfriend`; nhóm giúp làng `village`. Ví Gringotts giữ nguyên bản đang chạy; vé ván chơi phải thêm ba trò, xem mục Vé ván chơi. Cúp Nhà đổi luật và có thêm Đề thi tuần: xem `CUP-NHA.md`.

```js
import { taoTrangTrai } from './may-chu/trangtrai.js';
import { khoFirestore } from './may-chu/firestore.js';
const TT = taoTrangTrai({ kho: khoFirestore(db), nguoi, goiY, van, dungVe, ghiSo, bao });
const r = await TT.xuLy(uid, thanYeuCau); // uid lấy từ phiên đăng nhập, không bao giờ lấy từ thân yêu cầu
```

- `nguoi(uid)` trả `{ ten, nha }` từ hồ sơ thành viên. HPVN phải tự viết hàm này. Nếu HPVN đã có danh bạ bạn bè thì trả thêm `ban: [uid]`; chưa có cũng được, vì người chơi kết bạn ngay trong game bằng mã trại. `goiY(uid)` bỏ trống được.
- `kho` có hai hàm: `giaoDich` (đọc rồi ghi, có khoá) và `doc` (chỉ đọc, không khoá). Danh sách bạn và lúc sang thăm dùng `doc`, để không cản chủ trại đang lưu.
- `TT.guiTin(uid, { tieuDe, loi, den, mo })` gửi một thư báo cho một người; `TT.chuyenSickle(uid, số)` và `TT.rutSickle(uid, số)` là hai chỗ quầy Gringotts gọi vào khi gửi Sickle vào trại và khi đổi Sickle ra Galleon.
- `TT.goNghi(uid, lý do)` là hàm quản trị: gỡ cờ `nghi` sau khi đã xem lại một trại bị giữ. Mỗi lần gỡ ghi vào `daGo` của hồ sơ (giờ, lý do, các mã đã gỡ), giữ 10 lần gần nhất. Trại không bị giữ thì trả `NOT_FOUND`. Cờ không tự hết, nên phải có người gọi hàm này khi báo nhầm.
- `TT.duocCup(uid)` (hoặc hàm thuần `duocCup(hồ sơ, giờ máy chủ)`) cho biết người này tuần này có được tính điểm Cúp Nhà không. Xem mục Vé ván chơi.
- `nguoi`, `van`, `dungVe`, `ghiSo`, `bao` luôn được gọi ngoài giao dịch, vì Firestore có thể chạy lại một giao dịch nhiều lần. `bao` và `dungVe` chạy sau khi bản lưu đã cất; chúng hỏng thì chỉ ghi nhật ký, người chơi vẫn nhận lời báo lưu xong.
- Thử bằng `node thu/maychu.mjs` (59 phép), `node thu/anninh.mjs` (206 phép, các kiểu gian lận tiền và bản lưu độc) và `node thu/nhom.mjs` (85 phép về bạn bè và nhóm), kho nằm trong bộ nhớ. **Chưa chạy trên Firestore thật**: HPVN cần thử trên dự án thử trước khi mở cho người chơi.

Tám điều phải giữ, kể cả khi HPVN tự viết lại phần này:

1. Mọi ô ngoài `trai` (`level`, `galleons`, `puzzleArcade`, `bonusArcade`, `farmScore`, `cupTuan`) do máy chủ tính lại từ `trai` bằng `capLuu` và `choMayChu`, không dùng số game gửi lên.
2. Trước khi gọi `kiem()`, số Sickle của bản đang giữ là số nhỏ hơn giữa `trai.xu` và `galleons`. Không làm vậy thì đổi Sickle xong, gửi lại bản cũ là có lại tiền.
3. Mở lại bản dự phòng thì trừ mọi lần đổi Sickle xảy ra sau bản đó, dù đã bao lâu; không đủ thì từ chối (mã `SPENT`). Hồ sơ giữ tổng đã đổi từ trước tới giờ (`tongRut`), mỗi bản dự phòng nhớ tổng đó lúc cất (`rut`), phần chênh là số phải trừ. Đừng so bằng `savedAt`: ô này lấy từ `lastSavedAt` do game gửi.
4. Sickle vừa nhận tính theo thư mà bản mới vừa đọc (`hpvnInboxSeq` tăng qua số thư đó), không tính theo lần chuyển. Mỗi thư chỉ tính một lần: máy chủ tự giữ số thứ tự thư cao nhất đã tính (`daThu`), game lùi `trai.thu` cũng không được cộng lại. Mở bản dự phòng thì `daThu` về đúng mức lúc cất bản đó. Thư có Sickle gồm ba loại `sickles`, `cup`, `stand-sale`, và chỉ tính khi `sickle` là số nguyên dương, đúng như `nhanThu` trong `src/luat/phep.js`; thiếu một loại là báo nhầm người nhận quà Cúp. Hộp thư đầy thì không bao giờ bỏ thư có Sickle chưa nhận.
5. Số ván thắng hợp lệ lấy từ vé ván chơi trong máy chủ (`van(uid)`), không lấy từ yêu cầu của game. Dùng vé nào rồi thì trừ vé đó (`dungVe`). Xem mục Vé ván chơi.
6. Mốc giờ để so hai bản lưu luôn là giờ máy chủ: `nhan` (lúc nhận bản trước), hoặc `taoLuc` (lần `load` đầu tiên) khi tài khoản chưa lưu lần nào. Thiếu mốc này thì lần lưu đầu được coi như đã chơi từ năm 1970.
7. Trước khi cất, chạy thử trên bản sao mọi việc sẽ làm với trại này về sau (mở trại, chạy tới 1 giờ và 30 giờ sau, đếm luống khát, tính cấp, lọc cho khách xem). Ném lỗi, hoặc `that.ngay` nhỏ hơn 20.000 (tháng 10/2024), thì trả `BAD_SAVE` và không cất.
8. Trại của người khác mà hỏng thì bỏ riêng trại đó khỏi danh sách, hoặc trả `NOT_FOUND`, không để hỏng cả thao tác.

Bản đang giữ đã có `trai.that` (trại chạy giờ thật) mà bản mới không còn thì `kiem()` từ chối với mã `di-lui`: bỏ ô đó là tự đẩy được ngày.

## Gửi tệp tĩnh
Dựng bản đặt lên HPVN:

```
VITE_HPVN_PARENT_HOSTS=<tên miền trang cha, cách nhau bằng dấu phẩy> node dong-goi.mjs goi --hpvn --map ../map-<ngày dựng>
```

- `--hpvn`: thiếu biến trên thì thoát mã 1, không dựng. Dựng không có cờ là bản chơi công khai, chưa khoá trang cha, đừng đặt lên HPVN.
- `--map <thư mục>`: tệp tra ngược của mã gộp. Đặt ngoài gói, **không đưa lên máy chủ**, giữ riêng theo từng lần phát hành. Mỗi map chỉ khớp gói dựng cùng lượt, nên đừng dựng lại để lấy map cho gói đã đưa lên.
- Lỗi người chơi gửi về ghi `main-XXXX.js:dòng:cột`; tra bằng `src/main-XXXX.js.map` trong thư mục đó. Lỗi trong khung các trò (`tro/`) chưa có map.
- Thử gói trước khi đưa lên: `DIA=<địa chỉ index.html của gói> node thu/goi404.mjs`.

**Đệm, cách nên dùng: mỗi bản phát hành một thư mục** mang mã bản dựng, ví dụ `/game/trang-trai-hang-soc/<mã>/`. Trang cha trỏ khung game vào `index.html` của thư mục mới. Mã, hình và khung trò luôn cùng một bản. Giữ thư mục cũ thêm vài ngày cho người đang mở game.

| Tệp trong thư mục của bản | `Cache-Control` |
|---|---|
| `index.html` | `no-cache` |
| Mọi tệp khác | `public, max-age=31536000, immutable` |

```nginx
location /game/trang-trai-hang-soc/ {
  gzip_static on; brotli_static on; gzip_vary on;
  add_header Cache-Control "public, max-age=31536000, immutable";
  location ~ (/|index\.html)$ { gzip_static on; brotli_static on; add_header Cache-Control "no-cache"; }
}
```

Đã phát hành thì không sửa tệp nào trong thư mục đó, kể cả một tấm hình: người chơi giữ bản cũ cả năm. Muốn sửa thì ra thư mục mới.

**Cách thay thế: giữ một thư mục**, bản mới chép đè lên bản cũ. Đổi lại, mỗi lượt mở có khoảng 100 yêu cầu hỏi lại máy chủ.

| Tệp | `Cache-Control` | Vì sao |
|---|---|---|
| `src/*`, `style-*.css`, `hog-*.css` | `public, max-age=31536000, immutable` | Tên có dấu băm, đổi nội dung là đổi tên |
| `index.html`, `assets/*`, `tro/*`, `fonts/*` | `no-cache` | Tên không đổi giữa các bản. Trình duyệt hỏi lại, tệp không đổi thì nhận 304 |

```nginx
location /game/trang-trai-hang-soc/ {
  gzip_static on; brotli_static on; gzip_vary on;
  add_header Cache-Control "no-cache";
  location ~ /(src/|style-|hog-) { gzip_static on; brotli_static on; add_header Cache-Control "public, max-age=31536000, immutable"; }
}
```

- Đừng đệm `assets/*` và `tro/*` 7 ngày như bản hướng dẫn trước: người chơi cũ sẽ chạy mã mới với hình hay khung trò cũ. Riêng `fonts/*` ít đổi, để 7 ngày cũng được.
- Cả hai cách đều cần bật `ETag` hoặc `Last-Modified`, không thì `no-cache` phải tải lại cả tệp.
- Nén: mỗi tệp chữ có sẵn bản `.br` (nhỏ nhất) và `.gz` nằm cạnh. Máy chủ chọn theo `Accept-Encoding`, gửi kèm `Content-Encoding`, `Vary: Accept-Encoding`, và giữ `Content-Type` của tệp gốc. Đừng nén lại `webp`, `woff2`, `mp3`.
- Hai đoạn nginx ở trên dùng bản có mô-đun brotli; thiếu thì bỏ `brotli_static on;`.
- Nơi đặt tệp tự nén sẵn (Firebase Hosting, Cloudflare) thì xoá các tệp `.gz` và `.br` trong `goi/` trước khi đưa lên, chỉ cần đặt `Cache-Control` như bảng của cách đã chọn.
- Bật HTTP/2 hoặc HTTP/3: lúc mở có chừng ba mươi tệp nhỏ tải cùng lúc.
- `thu/phucvu.mjs` là máy chủ mẫu cho phần nén (không đặt `Cache-Control`); `node thu/goi.mjs` thử bằng nó.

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

1. Bản đang giữ không có ô `game`: chép nguyên văn sang tài liệu riêng `kho:<uid>`, không tính vào hai bản dự phòng theo giờ và theo ngày. Tài liệu chính chỉ giữ dấu `kho: true`, và từ đó không chép trại cũ vào bản dự phòng nữa, vì một tài liệu Firestore chỉ chứa được 1 MiB.
2. Tự tính `doiTrai(bản cũ, giờ máy chủ, R, T)` và giữ kết quả để đối chiếu lần lưu đầu.
3. Chưa cất thì từ chối mọi lần lưu có `game: 'hang-soc-2'` (mã `NEED_ARCHIVE`).

Đọc lại trại cũ: `(await kho.doc(['kho:' + uid])).get('kho:' + uid)` trả `{ luc, save, cu, hong }`. `save` là nguyên văn chuỗi JSON của game cũ, `luc` là giờ cất, `cu` và `hong` là các bản dự phòng của game cũ nếu lúc đó có. Đừng xoá tài liệu này. Với trại cũ 900 KB, tài liệu chính sau ba lần lưu còn dưới 200 KB.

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

`kiem(bản trước, bản mới, giờ nhận trước, giờ này, vé thắng, Sickle vừa gửi qua thư)` trả về `{ ok, loi, thuNhap, toiDa, ve }`. Bản lưu méo tới mức không soi được thì trả mã `khuon`, không ném lỗi. Bản thiếu ô `gia4` cũng là `khuon`, vì `moTrai()` sẽ nhân Sickle của bản đó lên bốn.

- Trại sai luật vẫn được cất. Chỉ khóa đổi Sickle sang Galleon (`reverseFlagged`) và không cộng Cúp Nhà, rồi ghi nhật ký cho quản trị xem. Gỡ cờ bằng `goNghi`. Riêng mã `ve-<trò>` không gắn cờ, xem mục Vé ván chơi.
- Bắt được: cộng Sickle, giả số việc, mua mà không trả tiền, nhảy màn, chỉnh giờ, món đặt đè nhau, bậc và món lạ.
- Không bắt được: người viết máy chơi thật từng ván. Mức cày 24 giờ mỗi ngày ở bảng dưới là trần của kiểu này.
- **Trần tiền** khi cả hai bản đều chạy giờ thật: tính theo đúng vị trí của từng đơn trong ngày (`hom.don` và `R.phanDon`).
  - Trong một ngày: `hom.don` không được lùi (`di-lui`), và phải tăng khớp với `dem.don` sau khi trừ đơn truyện và lời nhờ sáng nay (`don`). Tiền tối đa là tổng `phanDon` của đúng các vị trí vừa đi qua.
  - Qua ngày: đơn của ngày mới tính từ vị trí 0; phần còn lại xếp vào chỗ trả cao nhất còn trống của ngày cũ và các ngày ở giữa.
  - Lời nhờ sáng nay không chiếm vị trí. Số lời nhờ giao được tính theo ô `sang` của hai bản: đang có, cộng mỗi ngày mới một cái, trừ cái còn lại. `sang.ngay` không được lùi.
  - Tiền thần lùn cũng theo vị trí (`hom.lun`), 15 con một ngày.
  - Trần cứng `DON_NGAY` là 4.000 đơn thường một ngày game (mã `don`). Máy cày đúng luật nhanh nhất đo được là 1.964 đơn.
  - Khi một trong hai bản chưa chạy giờ thật thì giữ công thức theo số ngày như trước, thêm trần 4.000 đơn mỗi ngày.
- Đo bằng `node thu/anninh.mjs`, số Sickle nhiều nhất mà người chỉ sửa bản lưu còn lọt qua:

| Cách gian | Trước | Sau |
|---|---|---|
| (a) Trại 6 luống không chơi 24 giờ, rồi sửa sổ đếm | 5.283.750 | 269.151 |
| Như trên, sửa cả sổ đếm trong ngày để dùng trần của hai ngày game | 5.283.950 | 538.501 |
| (b) Lưu dồn dập 500 lần cách nhau 10 giây, lần nào cũng xin mức tối đa | 35.280.000 | 269.318 |

- Từ 2027-01-01 có thêm trần đơn 300 (`CU_NGHI`, xem mục cuối tệp), nên ba mức ở cột Sau nay là 65.650, 131.500 và 65.800 (đo lại bằng `node thu/anninh.mjs`). Mức đó gấp khoảng hai lần máy cày 24 giờ (31.841). Hạn mức đổi theo ngày và tuần ở ví Gringotts vẫn cần giữ.
- Đã thử 24.496 lần lưu của người chơi máy làm việc nhanh nhất có thể, có mở đất, xây món lớn, tu bổ và mua xe hàng: không báo nhầm lần nào. Cả 122 ca trong `thu/kiem.mjs` đều đúng. `thu/anninh.mjs` thử thêm máy cày 24 giờ lưu mỗi 30 giây, 5 giờ và 26 giờ, chơi qua nửa đêm, và đi vắng ba ngày rồi về: cũng không báo nhầm.
- Hội mùa (`s.hoi`): mỗi ngày một giỏ, năm giỏ một tuần, xong hội cho một món riêng của mùa, không cho Sickle. `kiem()` báo `hoi` khi món mùa hoặc số giỏ tăng nhanh hơn thế.
- Ô mới trong `trai` so với mẫu chương một, máy chủ chỉ cần chép nguyên và để `kiem()` soi:

| Ô | Nghĩa | Mã khi sai |
|---|---|---|
| `rec[trò].sao` | Chuỗi số 1 tới 3, mỗi chữ là sao của một màn | `sao-la` |
| `rec[trò].ct` | Số màn Cao Thủ đã qua sau màn 150, số nguyên 0 tới 99.999, chỉ có khi `xong` bằng 150 và trò thuộc `CAO_THU` (9 trò, trừ Soi Tranh và Kính Màu). Không cho Sickle, sao hay điểm Cúp Nhà; tăng bao nhiêu cộng chung vào hạn mức ván (`VAN_NGAY`, `VAN_NHANH`, vé ván) | `ct-la`, `lui-<trò>`, `man-<trò>`, `ve-<trò>` |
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
| `sang` | Lời nhờ sáng nay `{ ngay, lon, qua, cu }`. `lon.den` là ngày cuối còn nhận. Đơn lớn có Sickle, nằm trong trần của `kiem()`; đơn `qua` không có Sickle | `don` khi giao mà không đủ hàng hoặc nhiều hơn số lời nhờ có thật; `di-lui` khi `ngay` lùi |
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
- Vé ván chơi (`runs`) dùng `src/hpvn/serverRules.ts`, thêm ba trò còn thiếu ở mục Vé ván chơi. Khi đã phát vé thì truyền số ván thắng hợp lệ vào `kiem()`.

### Vé ván chơi

Game chỉ gửi hai thao tác dưới đây khi `features` trong câu trả lời của `load` có `runs`. Không có thì vẫn chơi và lưu như thường; lúc đó `van` phải trả `null`, đừng trả `{}`.

| Thao tác | Game gửi | Lúc nào | Máy chủ trả |
|---|---|---|---|
| `run-start` | `{ op, gameId }` | Vào một trò hoặc bắt đầu một màn mà chưa giữ vé của trò đó. Chơi lại màn hay tải lại trang thì dùng tiếp vé đang giữ. Vé giữ quá 20 giờ thì xin vé mới | `{ ticket }` |
| `run-finish` | `{ op, gameId, ticket, stage, score }` | Ngay khi thắng: màn thường, màn chơi lại, màn thi tuần, màn Cao Thủ | `{ ok, reason, ticket }`, `ticket` là vé của ván kế. Không có `ticket` thì game tự gửi `run-start` |

- **`MIN_RUN_MS` trong `src/hpvn/serverRules.ts` thiếu ba trò** `goods_sort`, `minesweeper`, `fish_shooter`: `finishRun` trả `unknown-game`, người thắng thật bị đếm thiếu vé. Máy chủ phải dùng bảng `VAN_NHANH` trong `src/kiem.js`, đủ 11 trò (ba trò này là 4.000, 2.000 và 3.000 mili giây).
- `stage` từ 1 tới 150; màn Cao Thủ thứ n là 150 + n. `score` là số nguyên không âm. Game chỉ đọc ô `ticket`; vé bị từ chối thì trò vẫn chơi bình thường.
- **Thứ tự so với `save`:** bản lưu có màn vừa thắng chỉ được gửi sau khi `run-finish` có trả lời, hoặc sau 4 giây kể từ lúc thắng. Vé chưa về lúc thắng thì game chờ tối đa 2 giây rồi mới nộp. Ngoại lệ: trang bị ẩn hoặc đóng mà trình duyệt không cho cất bản nháp thì game gửi bản lưu ngay.
- **Lỗi mạng:** `run-finish` được gửi lại với cùng vé, cách nhau 3 giây rồi thưa dần tới 15 giây, tối đa 40 lần, và ngay khi có mạng lại. Cùng một vé tới lần hai thì không cộng thêm ván. Mã lỗi `REPLACED`, `UNSUPPORTED`, hoặc có chữ `INVALID`, `DENIED`, `UNAUTH`, `NOT_FOUND` thì game không gửi lại.
- **Vé qua lượt tải lại:** game cất vé đang giữ trên máy, riêng từng tài khoản, để chơi nốt ván dở vẫn nộp được. Vì vậy `load` không được làm hỏng vé đang mở, và vé phải dùng được ít nhất 20 giờ. Bản lưu cuối trên máy chủ do phiên của máy khác gửi thì game bỏ vé đã cất và xin vé mới. Mỗi trò chỉ có một vé: `run-start` mới làm vé cũ của trò đó hết hiệu lực, như `startRun`.
- `van(uid)` trả `{ [trò]: số ván thắng có vé hợp lệ mà CHƯA dùng cho lần lưu nào }`, hoặc `null` khi máy chủ chưa phát vé. `null` thì không kiểm vé; `{}` nghĩa là đã phát vé mà người này không có vé nào.
- `dungVe(uid, { [trò]: số })` được gọi sau khi lần lưu đã cất, để HPVN trừ số vé vừa dùng. Không dùng vé nào thì không gọi. Quên trừ thì một vé dùng được mãi.
- Hai mã tách nhau. `man-<trò>`: thắng nhanh hơn mức có thể, là gian lận, gắn cờ `nghi`. `ve-<trò>`: thắng nhiều hơn số vé, có thể chỉ vì mất mạng đúng lúc thắng, nên **không** gắn `nghi` và không khoá đổi tiền.
- Số ván thiếu vé cộng vào `veThieu: { tuan, n }` của hồ sơ, sang tuần Cúp Nhà mới thì đếm lại từ 0. Quá `GIOI.veThieu` (5) ván trong một tuần thì `duocCup` trả `false`: người đó không có điểm Cúp tuần ấy, trại và Sickle không ảnh hưởng.
- **Đánh đổi của số 5:** người thắng thật cũng có thể bị đếm thiếu vé. Bốn ca đã biết: mất mạng từ lúc vào màn tới lúc thắng; mạng chập chờn quá 4 giây nên `save` tới trước `run-finish`; chơi tiếp ván dở sắp xong trên máy khác, hoặc trên trình duyệt không cho cất dữ liệu, nên vé mới phát vài giây đã thắng (`too-fast`); trang đóng đúng lúc mất mạng sau khi thắng nên vé không được gửi lại. Vé về muộn không trừ lại số đã đếm. Người mạng yếu có thể mất điểm Cúp cả tuần; nâng số này thì người sửa bản lưu được thêm bấy nhiêu ván mỗi tuần. HPVN chỉnh bằng một hằng số `GIOI.veThieu` trong `may-chu/trangtrai.js`.
- Người mất quyền tính Cúp giữa tuần vẫn còn điểm cũ trong số cộng dồn của nhà, vì `chenhLech(sổ cũ, null)` không trừ. Đối soát bằng `tongCup` thì mới hết, xem điều 7 trong `CUP-NHA.md`.

### Đợt 4: tiệc cưới, album, bạn bè, bản nháp

| Ô | Nghĩa | Mã khi sai |
|---|---|---|
| `cuoi` | Việc chuẩn bị tiệc cưới ở chương bốn: chặng đang làm, hàng đã góp, giờ xong. Mở khi xong ba chương đầu và trại cấp 12 (`CUOI_CAP`); mỗi chặng có mốc cấp riêng ở ô `cap` trong `CUOI` (12, 14, 16… tới 30) và số ngày hẹn `nghi`. Không sinh Sickle, chỉ tiêu hàng | `cuoi` khi mở sớm, vượt cấp, vượt ngày hẹn hoặc góp quá số; `di-lui` |
| `phusa` | Bãi phù sa bên kia suối: `{ ngay, co }`, `co` là mã các món đã bới trong `PHU_SA`. Mỗi ngày một món, cần khu `sau`. Không sinh Sickle, không sinh phân bón | `khu-dat`, `di-lui` |
| `nam` | Vòng nấm hát ở bìa rừng: `{ ngay, bai }`, `bai` từ 0 tới 12. Mỗi ngày một bài, cần khu `rung`. Cho 1 phấn giống lạ mỗi lần | `khu-dat`, `di-lui` |
| `khuay`, `dem.khuay` | Ngày khuấy vạc gần nhất. Mỗi ngày một lượt, phải có mẻ đang nấu. Cho nhiều nhất 1 phấn giống lạ, không có Sickle | `khuay`, `di-lui` |
| `hoi.vb`, `hoi.dau` | Giỏ hội nhờ việc tay: đang đếm cho giỏ thứ mấy, và sổ đếm lúc giỏ đó tới lượt. Việc lấy từ `VIEC_TAY` (`dem.lun`, `dem.mua`, `dem.tuyet`, `dem.bay`, `dem.chup`, `dem.khuay`, hoặc tổng các luống đã gặt) | `hoi` khi giao giỏ mà sổ đếm chưa đủ |
| `cuoi.dau` | Như trên, cho chặng cưới có `viec` trong `CUOI`. Không đổi trong suốt một chặng | `cuoi` |
| `lang`, `dem.lang` | Đơn của làng: `{ n, tuan, khu, gop, xem }`. `n` số đơn đã giao, `tuan` tuần giao gần nhất, `khu` các khu đã mở lúc đơn bắt đầu (để số hàng không đổi giữa chừng). Mở từ cấp 15, mỗi tuần nhiều nhất một đơn. Trả bằng món trang trí và 1 phấn giống lạ, không có Sickle, không có phân bón | `lang`, `di-lui` |
| `than` | Tim của từng người: `{ ron: [tim, ngày nhận gần nhất] }`, 13 người, mỗi người 0 tới 15 tim. Mỗi người mỗi ngày nhận một lần, 1 tim, đơn cả mâm 2 tim. Mốc 3, 8, 15 tặng món trang trí, không có Sickle. Tổng tim tăng không quá hai lần số đơn giao thêm | `than`, `di-lui`, `mon-xe` |
| `cho[].them`, `order.them` | Món thêm của đơn cả mâm `[món, số]`, đã gộp sẵn trong `need`. Giá tính bằng `giaMam`, trần 500 trước khi nhân mùa hay gấp đôi | |
| `giua` | Đã xem mấy chuyện ngắn ở cấp 8, 9, 10 (0 tới 3). Mỗi chuyện tặng một món trang trí | `giua`, `di-lui` |
| `gopXu` | Tiền góp trước cho khu đất hoặc món lớn từ 80.000 Sickle, tính là của cải cho tới lúc khởi công | `gop-xu`, `tien` |
| `them` | Số món kỷ niệm đã nhờ làm thêm, giá ở bảng `THEM` trong `cap.js` | `dat-them`, `di-lui`, `tien` |
| `plots` | Nhiều nhất 12 luống cộng 2 cho mỗi khu đất đã mở (`maxLuong`) | `qua-nhieu-mon` |
| `do` | Không giới hạn số món bày, hết đất mới thôi. Chỉ chặn khi nhiều hơn số ô của cả bản đồ (`SO_O`, 1.428) | `qua-nhieu-mon` |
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
| `gopbanh` | `ma` | Chỉ trong hội Tết: nhận bánh chưng nằm ở `trai.tet.cho`, trả `nhan`. Xem mục Hội Tết |

Mọi `viec` đều trả `{ nhom, inbox }`; quà nằm trong thư `{ kind: 'nhom', viec: 'xong' | 'lo' | 'tet', tuan, i, qua }`.

Góp hàng đi ba bước để mất mạng cũng không mất hàng: game chuyển hàng vào `trai.nhom.cho` với một mã mới, lưu trại, rồi gọi `gop` với đúng mã đó. Máy chủ đọc số lượng từ bản lưu, không đọc từ yêu cầu. Gửi lại cùng mã thì trả lời y như lần đầu. Tên ô phải là `ma`: ô `id` đã được cầu nối dùng để đánh số tin nhắn.

Mã lỗi: `NOT_SAVED`, `FULL`, `OLD_ORDER`, `NOT_MEMBER`, `FULL_GROUP`, `IN_GROUP`, `NOT_FOUND`, `BUSY`.

Kho cần thêm năm loại tài liệu ngoài hồ sơ theo uid. uid của HPVN không được chứa dấu hai chấm.

| Khoá | Chứa gì | Cỡ |
|---|---|---|
| `kho:<uid>` | Trại của game cũ đã cất, xem mục `archive` | tới khoảng 1 MB, chỉ ghi một lần |
| `ma:<mã trại>` | uid của chủ mã | rất nhỏ, mỗi người một cái |
| `cua:<nhà>` | Trại cùng nhà đang mở cửa và ngày mở game gần nhất | tối đa 300 trại, quá 14 ngày không mở game thì tự rơi ra |
| `nhom:<mã>` | Một nhóm: người, đơn đang làm, bốn tuần gần nhất | khoảng 5 KB |
| `cua:nhom` | Các nhóm nhận người lạ | tối đa 300 nhóm |

Hồ sơ theo uid có thêm: `ma`, `moCua`, `cuaNgay`, `ban`, `xin`, `tuChoi`, `khach`, `xinNgay`, `sai`, `nhom`, `nhomCu`, `nhomTuan`, `nhomGop`, `gopNhom`, `tetGop`, `nhomTet`, `taoLuc`, `daThu`, `tongRut`, `veThieu`, `daGo`. Không ô nào nằm trong `trai`, nên game không sửa được.

Chưa có công cụ báo xấu người chơi, vì trong game chỉ có tên thành viên HPVN và lời viết sẵn. Tên hiển thị lấy từ hồ sơ HPVN nên chỗ kiểm duyệt là HPVN.

## Báo lỗi và số liệu: `metrics`

Khai báo `metrics` trong `features`. Game gửi `{ op: 'metrics', summary }` năm phút một lần, lúc rời trang và bốn giây sau lỗi đầu tiên. Người chơi tắt được trong Cài đặt.

- `summary` gồm: số giây chơi, số giây thật sự mở, loại máy, thời gian vào trại, tốc độ khung hình (trung vị và 1% chậm nhất), số lần mở từng bảng, phần tăng thêm của các bộ đếm, câu chuyện đi từ việc nào tới việc nào, và tối đa 12 lỗi đã gộp.
- Không có tên, mã tài khoản, địa chỉ trang hay phần sau dấu `#`; `lamSach()` cắt những thứ đó trước khi ghi. Máy chủ đừng ghép thêm mã người chơi vào bảng số liệu.
- Nên theo dõi trước tiên: tỉ lệ người qua việc đầu tiên, tỉ lệ quay lại ngày 1 và ngày 7, thời gian vào trại ở mức 90%, và lỗi nào chạm nhiều phiên nhất.

## Kinh tế

### Số đo hiện nay (2027-01-01, giờ chờ như cũ, trần đơn 300, bảng giá hệ số 4)

Các bảng Sickle khác trong tệp này chỉ còn là lịch sử. Sickle thu mỗi ngày của người chơi máy có tiêu tiền, 90 ngày (`node thu/daihan.mjs 90`; máy cày: `MAY=1`):

| Kiểu chơi | Tuần đầu | Ngày 24 tới 30 | 14 ngày cuối | Cả đợt | Đơn/ngày (14 ngày cuối) | Còn thừa cuối đợt |
|---|---|---|---|---|---|---|
| Ít: 3 lần ghé, mỗi lần 6 phút | 2.024 | 6.341 | 4.205 | 4.340 | 9 | 95.735 |
| Đều: 6 lần ghé, mỗi lần 12 phút | 4.654 | 6.589 | 6.430 | 7.055 | 13 | 89.520 |
| Nhiều: mở game 10 tiếng | 18.170 | 17.085 | 17.888 | 17.423 | 48 | 68.340 |
| Máy cày 24 giờ | 23.672 | 25.707 | 24.980 | 25.369 | 122 | 63.480 |

`node thu/thunhap.mjs 30` đo riêng tiền kiếm được, tuần đầu rồi tuần cuối: Ít 1.460 rồi 5.487; Đều 5.017 rồi 10.282; Nhiều 15.455 rồi 18.476; máy cày 19.900 rồi 22.574.

Tỷ giá 1.000.000 Sickle đổi 100.000 Galleon. Không tiêu gì thì đủ một gói sau: Ít khoảng 230 ngày, Đều 142, Nhiều 57, máy cày 39.

### Số đo lúc giờ chờ rút ngắn (2027-01-01, lịch sử)

Sickle thu mỗi ngày của người chơi máy có tiêu tiền (`node thu/daihan.mjs 90`; máy cày: `MAY=1`, 60 ngày):

| Kiểu chơi | Tuần đầu | Ngày 24 tới 30 | 14 ngày cuối | Cả đợt | Đơn/ngày (14 ngày cuối) | Còn thừa cuối đợt |
|---|---|---|---|---|---|---|
| Ít: 3 lần ghé, mỗi lần 6 phút | 4.966 | 4.206 | 3.723 | 4.930 | 8 | 19.755 |
| Đều: 6 lần ghé, mỗi lần 12 phút | 16.659 | 11.864 | 13.376 | 13.109 | 38 | 6.630 |
| Nhiều: mở game 10 tiếng | 27.044 | 28.316 | 28.445 | 28.481 | 200 | 115.595 |
| Máy cày 24 giờ | 29.516 | 32.107 | 32.564 | 31.841 | 498 | 183.745 |

Cột Cả đợt trước khi có trần đơn 300 và bảng giá cân lại: 4.634, 12.839, 27.779 và 39.255.

`node thu/thunhap.mjs` đo riêng tiền kiếm được, tuần đầu rồi tuần thứ tư: Ít 4.750 rồi 9.848; Đều 14.496 rồi 17.457; Nhiều 20.500 rồi 21.619; máy cày 20.764 rồi 22.091. Trước đợt này: 4.757 rồi 9.892; 13.331 rồi 17.617; 30.771 rồi 31.873; 55.602 rồi 59.800. Máy cày vẫn giao 1.457 tới 2.036 đơn một ngày, nhưng chỉ 300 đơn đầu có Sickle.

Tỷ giá đang là 1.000.000 Sickle đổi 100.000 Galleon. Nếu không tiêu gì, để đủ một gói cần:

| Kiểu chơi | Số ngày |
|---|---|
| Ít | khoảng 200 |
| Đều | khoảng 75 |
| Nhiều | khoảng 35 |
| Máy cày 24 giờ | khoảng 31 (trước là 15 tới 25) |

- **Trần Sickle mỗi ngày (chủ game duyệt 2027-01-01):** 300 đơn đầu trong ngày có Sickle, từ đơn thứ 301 thì không (`CU_NGHI = 300`, nấc cuối của `CU_MET`). Đơn vẫn giao được, vẫn đếm, quà kèm vẫn có; việc của truyện giữ giá. Tỷ giá do chủ game và HPVN quyết.
- Trần của `kiem()` nay khoảng 65.650 Sickle một ngày game (trước là 270.000). Đó là mức chặn bản lưu sửa tay, không phải mức thu nhập được phép.

### Lần cân bằng 25/12/2026 (lịch sử)

Người chơi máy chạy 90 ngày giờ thật (`node thu/daihan.mjs 90`; `AI=Đều` để chạy riêng một kiểu, `MAY=1` cho máy cày 24 giờ). Sickle thu mỗi ngày, trước và sau lần cân bằng ngày 25/12/2026:

| Kiểu chơi | Tuần đầu | Ngày 24 tới 30 | 14 ngày cuối | Còn thừa sau 90 ngày | Bản đang chạy (đã làm lại) |
|---|---|---|---|---|---|
| Ít: 3 lần ghé, mỗi lần 6 phút | 3.166 → 3.106 | 6.025 → 6.203 | 5.361 → 5.174 | 35.405 → 48.270 | 9.533 |
| Đều: 6 lần ghé, mỗi lần 12 phút | 5.736 → 5.002 | 9.489 → 9.094 | 10.034 → 9.814 | 12.850 → 56.270 | 34.947 |
| Nhiều: mở game 10 tiếng | 27.255 → 14.591 | 35.499 → 17.303 | 39.808 → 16.500 | 1.772.590 → 55.255 | 125.015 |
| Máy cày 24 giờ (trước đo 80 ngày, sau đo 60 ngày) | 59.694 → 24.649 | 54.614 → 21.039 | 70.878 → 23.976 | 3.642.300 → 76.530 | chưa đo |

Chỉ bảng trên là lịch sử, các luật dưới đây vẫn đang dùng:

- **Giá đơn suy ra từ bảng `GIA`** trong `src/rules.js` (cây lâu lớn đắt hơn, món nấu luôn đắt hơn đồ đem nấu), không nhập tay. Mỗi đơn cú từ 90 tới 500 Sickle, đơn nhỏ từ 50 tới 140. Bảng cân lại 2027-01-01 theo giờ chín của cây, xem mục cuối tệp.
- **Cú mệt** (`CU_MET`, `phanDon`, `phanNay`): ba đơn đầu ngày trả gấp đôi, từ đơn thứ 30 trong ngày trả 60%, thứ 60 trả 30%, thứ 100 trả 10%, giống nhau cho mọi trại. Sau 300 đơn trong ngày thì cú nghỉ, đơn không còn Sickle (`CU_NGHI`, `cuNghi`). `kiem()` tính trần tiền theo đúng các nấc này.
- **Tu bổ** (`changThu`, `s.lon[món].tu`): món lớn xong ba chặng thì tu bổ được mãi, mỗi lần đắt hơn lần trước, nên Sickle luôn có chỗ tiêu. Tu bổ chỉ thêm dây cờ để nhìn và kinh nghiệm cấp trại.
- Tỷ giá và số ngày để đủ một gói: xem Số đo hiện nay ở đầu mục.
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

## Rút giờ chờ (2026-12-31) (đã thay, xem mục Chờ ngắn cho mọi trại)

**Máy chủ phải đổi cùng lúc với bản tĩnh.** Bản mới cho cây và con vật lớn nhanh hơn; máy chủ còn giữ luật cũ thì sẽ báo nhầm người chơi thật là gian lận (`gat`, `sua`, `trung`, `man`).

Chép lại `src/rules.js`, `src/kiem.js`, `src/luattro.js`. Không thêm trường nào vào bản lưu, trại cũ dùng tiếp được và cũng được rút giờ.

- Giờ thường ở nhịp thật (`NHIP.that`): sữa và trứng 16 phút, mận bay 45 phút, củ nhảy 75 phút, bí 2 giờ. Các món khác giữ nguyên.
- Giờ chờ theo tiến độ (`phanCho`): 50% tới khi mở đủ mười một trò, xong chặng cưới 1, 2, 3, 4 là 60, 70, 80, 90%, từ chặng 5 là 100%. `kiem()` dùng mức của **bản lưu trước**, tức mức ngắn hơn.
- Mùa đông giống nào cũng lớn, chậm một nửa (`seasonFactor`); củ nhảy và sâm vẫn thích đông. Không còn chuyện đứng im.
- Đơn truyện thứ hai tặng thêm 2 bao phân, trại mới có 2 bao thay vì 1.
- Bảng `GIA` hạ nhẹ các món nay làm nhanh hơn, `CU_MET` đổi nấc (xem mục Kinh tế).

Sickle mỗi ngày trước và sau, người chơi máy 45 ngày giờ thật, trung bình bốn lần chạy (`HAT=5|23|37|61 node thu/daihan.mjs 45`):

| Kiểu chơi | Tuần đầu | Ngày 24 tới 30 | 14 ngày cuối | Cả 45 ngày |
|---|---|---|---|---|
| Ít | 2.680 → 2.411 | 5.149 → 4.233 | 4.842 → 4.690 | 4.409 → 4.084 |
| Đều | 5.032 → 6.176 | 7.521 → 6.509 | 7.054 → 6.053 | 7.148 → 7.192 |
| Nhiều | 14.940 → 12.406 | 13.992 → 13.500 | 13.726 → 13.398 | 14.253 → 13.521 |

Kiểu Đều tuần đầu kiếm hơn vì đi truyện nhanh hơn, các tuần sau thấp hơn, tính cả đợt thì như cũ (hơn 0,6%).

## Sáu chỗ sau lượt chơi mới (2026-12-31) (giờ chờ đã thay, xem mục Chờ ngắn cho mọi trại)

**Máy chủ phải đổi cùng lúc với bản tĩnh.** Chương ba nay có cây chín trong 4 phút; máy chủ còn giữ luật cũ thì sẽ báo nhầm người chơi thật là gian lận.

Chép lại `src/rules.js`, `src/kiem.js`, `src/luattro.js`, `src/homnay.js`, thêm tệp mới `src/noichuyen.js`. Trại cũ dùng tiếp được.

- `plots[i].giup = 1`: luống được giúp cho đơn truyện chương ba (`dangGiup`), gặt xong thì tự xóa. Mẻ nấu của đơn đó bắt đầu sẵn một phần, gà bắt đầu sẵn nửa lượt.
- `trai.noi = { n, don, ngay, so }`: chuyện nối của chương bốn đã xem tới cảnh nào, số đơn lúc xem cảnh gần nhất, ngày và số cảnh trong ngày. `kiemNoi` chặn xem vượt số cảnh. Không có quà.
- Quà trò nhỏ: thêm một phần riêng cho ván thắng đầu của mỗi trò. Giới hạn cũ trong `kiem()` vẫn đủ rộng nên không đổi.
- `MO_DAN` lùi thêm và có khóa mới (`so`, `nang`, `vun`). `kiem()` vẫn nhận trại đã mở sớm từ `CHUONG1`.
- Lúc việc gọi mưa đang chờ, `weather` luôn là `nang`.

Sickle không đổi. Người chơi máy 45 ngày sau truyện ra đúng số cũ ở cả ba kiểu. Tính từ lúc vào chương hai, đi qua cả truyện, tổng 14 ngày đầu trước và sau (trung bình sáu trại):

| Kiểu chơi | Trước | Sau |
|---|---|---|
| Ít | 24.102 | 24.086 |
| Đều | 63.023 | 63.286 |
| Nhiều | 105.718 | 105.973 |

## Sửa nốt (2026-12-31, sau sáu chỗ ở trên) (giờ chờ đã thay, xem mục Chờ ngắn cho mọi trại)

**Máy chủ phải đổi cùng lúc với bản tĩnh.** Chương hai nay cũng có cây chín trong 4 phút và bò có sữa sau 75 giây; máy chủ còn luật cũ thì sẽ báo nhầm người chơi thật là gian lận.

Chép lại `src/rules.js`, `src/kiem.js`, `src/cap.js`. Không có ô mới trong bản lưu. Trại cũ dùng tiếp được.

- `dangGiup` mở từ `CHUONG1`: việc truyện ở chương hai và ba đều được giúp. `GIUP_CAY` 4 phút, `GIUP_LO` 75 giây, `GIUP_THU` 75 giây cho bò, gà và cây táo, `GIUP_ME` 5 phút chia đều cho số mẻ của đơn (mỗi mẻ không dưới 30 giây).
- Đậu cho bò ăn và lúa cho gà ăn để đủ sữa, trứng của việc truyện cũng tính là "còn thiếu", nên luống đậu, lúa đó được giúp.
- Việc "gặt N luống": N luống đầu gieo lúc đó được giúp, giống nào cũng vậy.
- Lò và vạc: mẻ của việc truyện chen lên trước mẻ nấu thêm trong `cho`; lúc việc truyện tới, mẻ đang nướng dở mà việc cần thì `p` được đẩy lên.
- `kiem()` nới theo số việc truyện trong quãng giữa hai lần lưu (`them`): mỗi việc cho thêm một lượt gặt mỗi luống, 5 bình sữa, 2 lượt trứng, 6 mẻ lò, 3 mẻ vạc. Ngoài chương hai, ba thì `them = 0`, giới hạn như cũ.
- Nhổ cây (`nhoBo`): luống đang có cây chưa chín trở thành luống trống, `last` và `soil` giữ nguyên. Không có gì để kiểm thêm.
- `troiThat(ngay)`: trong một chuỗi ngày mưa, ngày thứ hai, thứ tư... đổi thành nắng. Trời vẫn tính thẳng từ ngày, không lưu. Máy chủ nào tự tính trời thì chép hàm này.
- `GOP_TU` từ 80.000 xuống 5.000: `gopXu` nhận góp cho khu đất và món lớn từ 5.000 Sickle. Luật kiểm `gop-xu` không đổi.

Sickle mỗi ngày không đổi: người chơi máy 45 ngày sau truyện ra đúng số cũ ở cả ba kiểu. Tổng 14 ngày đầu, đi qua cả truyện (trung bình sáu trại):

| Kiểu chơi | Trước | Sau | Xong truyện sau |
|---|---|---|---|
| Ít | 24.086 | 29.638 | 5,2 ngày xuống 2,3 ngày |
| Đều | 63.286 | 64.297 | 32 giờ xuống 12 giờ |
| Nhiều | 105.973 | 105.674 | 2,1 giờ xuống 59 phút |

Người chơi ít xong truyện sớm ba ngày nên phần Sickle của ba ngày đó dồn về hai tuần đầu, khoảng 5.500 một lần cho mỗi trại. Sau đó mỗi ngày như cũ.

Đã thử cho ủ nông sản dư thành phân bón rồi gỡ ra, vì người chơi ít kiếm thêm 4 tới 12% mỗi ngày.

## Tám chỗ sau lượt chấm lại (2026-12-31)

**Không con số luật nào đổi** (giờ, giá, thưởng, sản lượng, trần mỗi ngày). Máy chủ chỉ cần chép lại các tệp `src` dùng chung như mọi lần.

- `src/rules.js` thêm năm hàm chỉ đọc: `meGiup`, `thuongMon`, `thuongCho`, `conQuaTao`, `lauNhat`.
- `src/noichuyen.js`: `CACH_DON` 4 xuống 3. `kiem()` và `may-chu/` không dựa vào số này; cảnh nối không trao Sickle hay vật phẩm.
- Khóa lưu mới `gioThuong` (1 khi trại đã nghe lời dặn chương bốn): máy chủ phải giữ khóa này trong bản lưu, không thì thẻ hiện lại mỗi lần tải.
- Sickle: đo lại y hệt trước và sau.

## Chờ ngắn cho mọi trại (2026-12-31) (giờ chờ và bảng giá đã thay, xem mục Trả giờ chờ về như cũ)

Chủ game quyết 2026-12-31: chờ ngắn cho mọi trại, mở đủ trò rồi cũng không dài lại, không cần giữ mức Sickle mỗi ngày. Mục này thay các con số giờ ở "Rút giờ chờ" và các mục sau đó.

**Máy chủ phải đổi cùng lúc với bản tĩnh.** Cây và con vật lớn nhanh hơn nhiều; máy chủ còn giữ luật cũ thì sẽ báo nhầm người chơi thật là gian lận. Chép lại `src/rules.js` và `src/kiem.js` (cùng các tệp `src` dùng chung). Không thêm trường nào vào bản lưu.

- Bỏ hẳn mức chờ theo tiến độ (`phanCho`, `CHO_MOI`): `nhip(s)` chỉ còn phụ thuộc `s.that`, `kiem()` dùng đúng bảng đó.

| Nhịp thật (`NHIP.that`) | Giờ |
|---|---|
| Lúa, kèn, dâu, đậu | 1, 3, 7, 9 phút |
| Mận, củ nhảy, bí, sâm | 12, 18, 25 phút, 1 giờ |
| Sữa, trứng, lông cừu, táo | 4, 4, 7, 7 phút |
| Bánh mì, kẹo, bánh táo, nước mận, bánh bí, súp, áo len | 1, 2, 3, 3, 4, 5, 7 phút |

- Nhịp nhanh (chương một): cây từ 0,35 tới 0,66 ngày trại (21 tới 40 giây), bò, gà, cừu 9 giây, táo 3,6 giây, lò 5 tới 8 giây.
- Được cả nhà giúp: `GIUP_CAY` 90 giây, `GIUP_LO` 30 giây, `GIUP_THU` 30 giây, `GIUP_ME` 2 phút (mỗi mẻ không dưới 30 giây).
- Cú mệt: `CU_MET` từ đơn 30, 60, 100 trong ngày, giống nhau cho mọi trại, bỏ `CU_KHOE`.
- Ngày nghỉ giữa các chặng truyện giảm nửa (chủ game quyết 2026-12-31): chương bốn từ 43 còn 22 ngày (`nghi` trong `CUOI`, `src/chuongbon.js`), chương năm từ 42 còn 21 ngày (`nghi` trong `CHANG5`, `src/hogluat.js`), thư tới bốn lá mỗi tuần thay vì hai. Máy chủ còn luật cũ thì báo nhầm `cuoi`, `hog-som`, `hog-thu`, nên phải chép hai tệp này cùng lúc với bản tĩnh.
- Mốc cấp chương bốn hạ (chủ game quyết 2026-12-31): thư tới ở cấp 12 thay vì 14, mười chặng ở cấp 12, 14, 16… tới 30 thay vì 14, 18, 22… tới 50 (`CUOI_CAP` và `cap` trong `CUOI`, `src/chuongbon.js`). Ba chuyện ngắn trước lá thư dồn lại, từ cấp 8, 10, 12 còn 8, 9, 10 (`src/chuyengiua.js`). Máy chủ còn mốc cũ thì báo nhầm `cuoi` và `giua`, nên chép cùng lúc với bản tĩnh. Mốc chỉ hạ, bản lưu cũ vẫn hợp lệ.
- Mã mới `nhip`: bản trước đã xong chương một mà bản mới không có `that.ngay` và có thêm đơn đã giao thì từ chối. Trò chơi tự sang giờ thật khi hết cảnh cuối chương, nên người chơi thật không gặp mã này.

Sickle mỗi ngày trước và sau, người chơi máy 45 ngày giờ thật, trung bình ba lần chạy (`HAT=5|23|37 node thu/daihan.mjs 45`):

| Kiểu chơi | Tuần đầu | Ngày 24 tới 30 | 14 ngày cuối | Cả 45 ngày | Đơn/ngày (cả đợt) |
|---|---|---|---|---|---|
| Ít | 2.595 → 4.960 | 4.333 → 5.161 | 4.644 → 3.957 | 4.138 → 5.796 | 10 → 15 |
| Đều | 6.316 → 16.448 | 6.672 → 12.329 | 6.501 → 11.175 | 7.325 → 12.873 | 22 → 39 |
| Nhiều | 12.255 → 29.690 | 13.976 → 27.425 | 13.479 → 28.024 | 13.639 → 27.916 | 80 → 212 |

## Hội Tết 2027 (mở 0 giờ thứ Bảy 30/1, hết ngày thứ Sáu 12/2)

**Máy chủ phải đổi trước 30/1.** Máy chủ còn luật cũ thì sẽ từ chối bản lưu có ô `tet`, tức là chặn người chơi thật.

Chép lại `src/lichtet.js` và `src/tet.js` (hai tệp mới), cùng `src/rules.js`, `src/kiem.js`, `src/ao.js`, `src/banbe.js`, `src/nhomlang.js`, `src/cup.js`, `may-chu/trangtrai.js`. Hội tự mở và tự đóng theo giờ máy chủ, không cần bấm gì.

Hội **không cho Sickle**. Quà là đồ bày sân, hai màu sơn và áo Tết. Bánh chưng không bán được, không giao đơn được. Không trò nào bắt buộc và không trò nào cho Lộc.

| Trường trong `trai.tet` | Nghĩa | Mã lỗi khi sai |
|---|---|---|
| `nam`, `ngay`, `het` | Năm của hội, ngày thật mở lần gần nhất, đã hết hội chưa | `tet` |
| `b`, `hom`, `vb`, `dau` | Đã xong mấy việc trên 14, hôm nay làm mấy việc, việc đang làm và số đếm lúc bắt đầu. Mỗi ngày nhiều nhất ba việc, không làm trước ngày | `tet-viec` |
| `loc`, `moc` | Lộc đã hái và số mốc quà đã chạm (10, 25, 45, 70, 95, 125, 155, 190) | `tet-loc` |
| `hai`, `xd`, `khach`, `de`, `canh`, `tham` | Trong ngày: phong bao đã hái, trại đã xông đất, có khách xông đất chưa, số lần xua dê, thăm nồi | `tet`, `tet-loc` |
| `noi`, `goi`, `vot`, `banh` | Nồi đang nấu, số mẻ đã gói, đã vớt, số bánh đang có. Mỗi mẻ ba cái, nấu ít nhất tám giờ | `tet-banh` |
| `gop`, `cho` | Bánh đã góp cho nhóm và phần đang để riêng chờ máy chủ nhận | `tet-banh` |
| `mac` | Cả nhà đang mặc áo Tết (từ mốc 125 Lộc) | `tet` |
| `cu` | Các năm trước: `{ 2027: [số việc, số mốc] }`, chỉ thêm chứ không sửa | `di-lui` |

Mười món có `ky: 'tet'` trong `ITEMS` không bán lại được; nhiều hơn số được tặng thì báo `mon-tet`.

**Nồi bánh của nhóm** (`village`, `viec: 'gopbanh'`): mỗi người góp nhiều nhất sáu cái, cả nhóm đủ ba cái một người thì ai góp cũng được một cổng đèn lồng. Cũng đi ba bước như `gop`: để riêng ở `trai.tet.cho`, lưu trại, rồi gọi với đúng mã. Mỗi người một cổng cho cả mùa Tết, đổi nhóm không được thêm.

**Thăm trại**: `visit` trả thêm `tet: { nam, moc, mac }` để bạn thấy cây nêu và áo Tết của chủ trại. Thiệp có thêm tám câu chúc viết sẵn (`THIEP_TET`), vẫn không có ô gõ chữ.

**Cúp Nhà**: tuần có mùng 1 (17 giờ 5/2 tới 16 giờ 12/2, mã `2027-W06`) thì Đề thi tuần mang tên Đề thi Khai Bút, nhà đang dẫn đầu có cờ Tết; tuần sau cờ của liên minh thắng có thêm bông mai. Chỉ là hình và tên, luật điểm không đổi.

Năm sau: thêm một dòng vào `NAM` trong `src/lichtet.js` (ngày mùng 1, tên năm, con giáp, món tượng) và dựng thêm tượng con giáp đó.

Thử: `node thu/tet.mjs luat` (máy chơi 14, 10, 6 và 2 ngày, bản lưu nào cũng qua máy chủ soi, và mười kiểu gian lận đều bị bắt). `node thu/tetthat.mjs` chơi qua trang HPVN giả từ 29/1 tới 13/2 bằng đúng mã máy chủ ở `may-chu/`. **Chưa chạy trên máy chủ thật.**

## Làng Hogsmeade, chương năm và thư

**Máy chủ phải đổi trước khi đưa bản game có làng lên.** Máy chủ còn luật cũ thì sẽ từ chối bản lưu có món quà của làng (báo `mon-la`), tức là chặn người chơi thật.

Chép lại `src/hogluat.js` (tệp mới), cùng `src/rules.js` và `src/kiem.js`; `src/chuongbon.js` và `src/cap.js` dùng như đang có. Không có ngày mở cố định: ai xong ba chương đầu và năm chặng cưới thì chương tự mở.

Làng **không cho Sickle**, không thêm tiền tệ, không bán hay tặng được gì giữa người chơi. Hàng góp vào chặng và hàng gói gửi đi là mất khỏi kho, không lấy lại được (`kiem.js` cộng chúng vào phần đã góp).

| Trường | Nghĩa | Mã lỗi khi sai |
|---|---|---|
| `trai.hog.b`, `tu` | Đã xong mấy chặng trên 7, ngày bước vào chặng đang làm. Mỗi lần lưu nhiều nhất một chặng; từ chặng hai, mỗi chặng chờ đủ số ngày ở ô `nghi` của `CHANG5` (3 hoặc 4) | `hog`, `hog-som`, `di-lui` |
| `trai.hog.gop`, `dau` | Hàng đã góp cho chặng đang làm (không quá số cần, không rút lại), số đếm việc tay lúc bước vào chặng | `hog`, `di-lui` |
| `trai.dem.xep` | Số thư kẹt đã xếp, nhiều nhất 12, chỉ đếm khi đang ở chặng bưu cục | `hog-xep` |
| `trai.hogthu.tu` | Ngày bưu cục mở, có đúng khi đã xong hai chặng | `hog-thu`, `di-lui` |
| `trai.hogthu.gui` | `{ id thư: ngày gửi quà }`. Chỉ lá đã tới (mỗi tuần bốn lá, `THU_TUAN`, dồn nhiều nhất ba), ngày không ở tương lai, không sửa hay xoá | `hog-thu`, `di-lui` |
| `trai.hogthu.doc` | Id đã đọc thư cảm ơn: chỉ từ hôm sau ngày gửi | `hog-thu`, `di-lui` |

`trai.thu` vẫn là số thứ tự thư máy chủ như cũ, không liên quan tới thư của làng.

Năm món có `ky: 'hog'` trong `ITEMS` (`hopthu`, `thungbia`, `denbuucuc`, `ghemuriel`, `dengiay`) chỉ có do được tặng, mỗi món một cái; nhiều hơn thì báo `mon-hog`.

Thử: `node thu/hogluat.mjs` (máy chơi 70 ngày, lần lưu nào cũng qua máy chủ soi, và 26 kiểu gian lận đều bị bắt). **Chưa chạy trên máy chủ thật.**

### Chương sáu tới chương mười (2026-12-31)

Chép thêm `src/hogchuong.js` và `src/bepluat.js` (tệp mới), cùng `hogluat.js`, `thula.js`, `rules.js`, `kiem.js`. `trai.hog.b` nay chạy tới 42: bảy chặng mỗi chương, cùng một luật chờ ngày, góp hàng, việc tay và số thư. Tới 30 lá thư, chia bốn chuyến (`CHUYEN_THU`).

| Trường | Nghĩa | Mã lỗi khi sai |
|---|---|---|
| `trai.hogthu.m` | Ngày mở các chuyến thư sau: xong 9, 25 và 28 chặng | `hog-thu` |
| `trai.bep.lam`, `nau` | Tổng số phần nguyên liệu đã làm và món đã nấu từ trước tới giờ. Số còn trong chạn không ghi riêng: máy chủ lấy tổng trừ phần đã vào truyện, thư và quán, ra số âm là gian lận | `bep`, `di-lui` |
| `trai.bep.biet` | Công thức đã tìm lại, đúng thứ tự trong `MON`, mỗi chặng chương sáu nhiều nhất một trang | `bep` |
| `trai.quan` | Tuần gần nhất đã gửi món cho quán và số suất từng món, mỗi tuần một lần | `quan` |
| `trai.xuong` | Đồ giỡn đã đóng, mỗi ngày nhiều nhất ba món | `xuong` |
| `trai.tau` | Thùng quà theo tàu, mỗi tuần một thùng, mở từ chặng 38 | `tau` |
| `trai.dem.nl`, `nau`, `nhuom`, `dong`, `quan`, `rong` | Sổ đếm mẻ nguyên liệu, món nấu, mẻ nhuộm, đồ đóng, tuần gửi quán, bữa của bé rồng | |

27 món mới có trường `goc` là mẫu cũ sơn màu khác, giá 0, không mua bán: 15 món `ky: 'hog'` (quà truyện và thư, mỗi món một cái, `mon-hog`; `bepkeo` theo tuần quán, `quan`) và 12 món `ky: 'xuong'`. Không phần nào trả Sickle. Thử: `node thu/namluat.mjs` (đi trọn 42 chặng, lần lưu nào cũng qua máy chủ soi, 11 kiểu gian lận bị bắt).

## Sinh vật huyền bí (2026-12-31)

Bảy con vật lạ về trại ở sau chương ba. Luật nằm trọn ở `src/thula.js`, chép nguyên tệp; `src/kiem.js` đã gọi `kiemThu` và `tangThu`, `src/chuyenngay.js` đổi theo.

- **Bản lưu mới:** `s.sv = { ngay, con: { <id>: [số bữa, ngày ăn gần nhất, số cảnh đã xem] } }`. Trại cũ chưa có thì để trống.
- **Lúc tới:** Arnold cấp 7; Na Uy sau khi nghe mẩu `trung4`; bé rồng cấp 11; Buckbeak cấp 13; Niffler khi xong ba chặng đám cưới; vong mã cấp 17; kỳ lân khi mở khu `rung`. Mỗi ngày nhiều nhất một con mới.
- **Cho ăn:** mỗi con mỗi ngày một bữa, trừ hàng trong kho, không trả Sickle. Hai bữa thì có cảnh hai, năm bữa thì có cảnh ba. Cảnh ba của Buckbeak và Niffler đợi xong chín chặng đám cưới.
- **Quà:** chỉ là đồ bày sân đã có (hoa, bồn hoa, rào trắng, đèn, đường gạch, ghế, bí khắc), nhận ở cảnh hai và cảnh ba.
- **Máy chủ chặn** (mã `sinh-vat`, `di-lui`): con chưa tới lúc, số bữa tăng nhanh hơn số ngày, xem cảnh khi chưa đủ bữa, quà nhiều hơn số cảnh đã xem.
- Bốn mẩu chuyện `trung1` tới `trung4` nay kể liền từ cấp 7, thêm sáu mẩu `vat1` tới `vat6`. HPVN phải chép cùng lúc `thula.js`, `chuyenngay.js`, `kiem.js`.

## Đợt sửa 2027-01-01 (sau lượt chấm của nhà làm game)

Phần máy chủ (bản lưu đầu, thư lặp, bản dự phòng, trần tiền theo vị trí đơn, vé ván, `archive`) đã ghi ở các mục *Chống gian lận trong `save`*, *Vé ván chơi*, *Số đo hiện nay*. Ngoài ra `src/rules.js` đổi bốn chỗ nhỏ; HPVN chép cùng lúc `rules.js`, `kiem.js`, `may-chu/trangtrai.js`, `may-chu/firestore.js`:

- **Món của truyện vào khay khi sân kín:** `s.co` nay có thể có `vac`, `chuongcuu`, `que`, mỗi món nhiều nhất 1 (`datHoacCat`). Trước đây sân kín thì món không được đặt và cũng không vào khay. `kiem()` không phải đổi: đã thử lát kín sân rồi giao việc mở vạc, đặt lại vạc từ khay, không mã lỗi nào.
- **Việc gọi mưa:** `nangChoBac` giữ trời nắng tới khi trả xong việc `mua`, không chỉ tới lúc niệm bùa.
- **`moTrai`:** trại đã qua cảnh mở đầu (`story >= 1`) thì kim bác Molly về nhà.
- Lời của việc `arthur` ghi "hái 2 rổ đậu" (chỉ đổi chữ).
- Sickle mỗi ngày không đổi: `thu/thunhap.mjs` vẫn ra 54.324 cho máy cày 24 giờ.

## Đợt kinh tế 2027-01-01: trần đơn 300 và bảng giá cân lại

Chủ game duyệt 2027-01-01. Số đo và lý do nằm ở `docs/de-xuat-kinh-te-2027-01.md` trong gốc kho. Máy chủ chép lại `src/rules.js` và `src/nhomlang.js` như mọi lần; `src/kiem.js` không đổi dòng nào.

- **Trần đơn.** `CU_NGHI = 300`, `CU_MET = [[CU_NGHI, 0], [100, 0.1], [60, 0.3], [30, 0.6]]`. 300 đơn đầu trong ngày game có Sickle; từ đơn thứ 301, `tien()` và `tienLon()` trả 0. Đơn chính và đơn chờ đếm chung `hom.don`. Việc của truyện (đơn có `id`) giữ giá. `cuNghi(s)` cho biết cú đã nghỉ chưa; game báo ngay trong bảng đơn. `kiem()` đọc `CU_MET` nên tự siết theo: mức lọt qua từ 269.151 còn 65.650 Sickle một ngày game.
- **Bảng giá.** `GIA` mới: lúa mì 11, hoa kèn 21, dâu tây 30, đậu 41, mận bay 49, củ nhảy 62, bí đỏ 76, nhân sâm 128; sữa 61, trứng 12, táo 14, len 34; bánh mì 38, bánh bí 164, bánh táo 70, áo len 136, kẹo kèn 117, nước mận bay 126, súp củ nhảy 179. Công thức ghi ở chú thích ngay trên bảng. Đơn cú từ 90 tới 500 Sickle, trung bình 236 (trước 224). Việc của truyện giữ nguyên số `xu` đã nhập.
- **Trại cũ.** `moTrai()` tính lại giá các đơn đang treo theo bảng hiện hành, nay kể cả đơn nhỏ. Bản lưu trên máy chủ không phải sửa; số Sickle đang có không đổi.
- **Nhóm giúp làng.** `CONG` suy ra từ `GIA` nên mười món đổi phần công: bí đỏ 4 thành 5, mận bay 2 thành 4, hoa kèn 1 thành 2, củ nhảy 3 thành 4, nhân sâm 7 thành 9, bánh mì 4 thành 3, bánh bí 11 thành 12, bánh táo 6 thành 5, nước mận bay 7 thành 9, súp củ nhảy 9 thành 13. `GOP_IT` vẫn là 12 công. Nhóm chưa bật ở HPVN nên không có sổ cũ phải đổi.
- **Bài kiểm.** `thu/gio.mjs` thêm phần cú nghỉ, trại cũ và công thức giá. `thu/giocho.mjs` lấy dấu `gia` mới và soi thêm mốc 299, 300, 5.000. `thu/than.mjs` nới khung giá món kèm từ 40 tới 170 thành 35 tới 180 (một ổ bánh mì nay 38, một bát súp 179; công làm ra không đổi). `thu/nhom.mjs` góp bốn ổ bánh thay vì ba cho đủ 12 công.
- **Số đo sau khi sửa:** xem Số đo hiện nay trong mục Kinh tế. Ở phép đo 90 ngày, người chơi ít, đều, nhiều tăng 6%, 2% và 3%; máy cày 24 giờ giảm 19%. Ở phép đo chỉ giao đơn, tuần thứ tư người chơi ít và đều lệch dưới 1%, máy cày giảm 63%; riêng tuần đầu người chơi đều tăng 9%.
- **Chưa làm:** chỗ tiêu mới (tu bổ có danh tiếng, món quý theo tháng) và việc nhà bán lại nửa giá; chờ chủ game quyết.

## Trả giờ chờ về như cũ (2027-01-01)

Chủ game bảo trả thời gian cây lớn và các hoạt động về như cũ. "Như cũ" là bảng giờ có từ 2026-12-29: giờ gốc ở dưới, và mọi việc chỉ chờ **một nửa** cho tới khi trại mở đủ mười một trò. Trần đơn 300, ngày nghỉ giữa các chặng, mốc cấp chương bốn không đổi.

**Máy chủ chép cùng lúc với bản tĩnh:** `src/rules.js`, `src/kiem.js`, `src/luattro.js`, `src/nhomlang.js`. Giờ và giá đều đổi, nên hai bên khác luật thì có thể báo nhầm người chơi thật. Không thêm trường nào vào bản lưu.

| Nhịp thật (`NHIP.that`) | Giờ gốc | Khi chưa mở đủ 11 trò |
|---|---|---|
| Lúa, kèn, dâu, đậu | 5, 15, 30, 40 phút | 2,5; 7,5; 15; 20 phút |
| Mận, củ nhảy, bí, sâm | 90, 150 phút, 4 giờ, 6 giờ | 45, 75 phút, 2 giờ, 3 giờ |
| Sữa, trứng, lông cừu, táo | 30 phút | 15 phút |
| Bánh mì, kẹo, bánh táo, nước mận, bánh bí, súp, áo len | 5, 8, 12, 12, 15, 20, 30 phút | một nửa |

- `choNhanh(s)` là `!moHet(s)`; `nhipKhi(that, nhanh)` trả bảng giờ. `kiem()` lấy mức của **bản lưu trước**, tức mức ngắn hơn, nên lúc vừa mở đủ trò không báo nhầm.
- Được cả nhà giúp ở chương hai và ba: `GIUP_CAY` 4 phút, `GIUP_LO` 75 giây, `GIUP_THU` 75 giây, `GIUP_ME` 5 phút cho cả loạt mẻ.
- **Bảng giá** giữ nguyên tắc đã duyệt (giá theo giờ chín), hệ số từ 11 còn 4 vì số phút dài ra: lúa mì 11, hoa kèn 20, dâu tây 26, đậu 37, mận bay 60, củ nhảy 81, bí đỏ 107, nhân sâm 137; sữa 57, trứng 12, táo 14, len 34; bánh mì 38, bánh bí 191, bánh táo 70, áo len 136, kẹo kèn 111, nước mận bay 148, súp củ nhảy 213. Hệ số này cho thu nhập lệch dưới 5% so với bảng giá trước 2027-01-01 ở cùng giờ chờ. Đơn đang treo của trại cũ được tính lại khi mở trại. `CONG` của nhóm giúp làng suy ra từ `GIA`.
- **Sickle mỗi ngày**, người chơi máy 45 ngày, trung bình ba lần chạy, trước và sau: Ít 5.750 còn 4.355; Đều 13.058 còn 7.301; Nhiều 28.545 còn 17.374.
- **Truyện dài ra một chút:** chặng cuối ở Hogsmeade xong ngày 153 với người chơi nhiều, ngày 170 với người chơi đều; người chơi ít mới tới chặng 34 trên 42 ở ngày 196.

## Đợt nâng cấp 2027-01

Các phần dưới đây lên cùng một bản. **Máy chủ phải chép luật mới cùng lúc với việc đưa bản tĩnh lên**: giữ `kiem.js` cũ thì trại chơi đúng vẫn bị báo sai và bị khóa phần đổi tiền. Danh sách việc nối máy chủ theo thứ tự nằm ở `DANH-SACH-NOI.md`.

### Giờ chờ mới (chủ game duyệt 2027-01-01)

Thay bảng ở mục *Trả giờ chờ về như cũ*. Chép cùng lúc với bản tĩnh: `src/rules.js` và cả thư mục `src/luat/`.

| Nhịp thật (`NHIP.that`) | Giờ gốc | Khi chưa mở đủ 11 trò |
|---|---|---|
| Lúa, kèn, dâu, đậu | 3, 10, 30, 30 phút | 1,5; 5; 15; 15 phút |
| Mận, củ nhảy, bí, sâm | 90 phút, 3, 4, 8 giờ | 45 phút, 1,5; 2; 4 giờ |
| Trứng, sữa, táo, lông cừu | 15, 30, 45 phút, 2 giờ | một nửa |
| Lò và vạc | không đổi | một nửa |

- Đất khô: cây lớn 50% tốc độ (`KHAT`, trước là 25%). Mùa đông: 70% (`CHAM_DONG`, trước là 50%), hai giống ưa lạnh vẫn 120%.
- Giá cây = 1,15 × phút chín^0,6 (trước là 1,3); món nấu và sữa, trứng suy theo.
- Không có trường lưu mới. Cây đang lớn giữ phần đã lớn, bữa ăn đang dở giữ phần đã ăn.

### Giá đơn, hàng có hạn và đơn hai cách trả

- Chép cùng lúc với bản tĩnh: `src/rules.js`, `src/kiem.js`, `src/nhomlang.js`, `src/than.js`, và hai tệp mới `src/haicach.js`, `src/laynl.js`.
- Trường mới trong bản lưu, vắng mặt thì coi như chưa có: `haiCach` (1 là đã xem câu giải thích), `dem.layqua` (số đơn đã lấy quà), `dem.layphan` (số lần lấy phấn), `laynl` (`{ món: tổng đã đổi }`, chỉ các món trong `DS_LAY`, số nguyên dương), `dem.laynl` (số việc đã đổi lấy nguyên liệu).
- Soi thêm, mã lỗi `haicach`: số lần lấy quà không quá số đơn giao thêm, số lần lấy phấn không quá số lần lấy quà, chưa xong chương hai thì phải bằng 0. Phấn được nới đúng bằng `dem.layphan`. Tim và đồ bày vẫn theo trần cũ của đơn đã giao.
- Đơn cú, đơn chính sau truyện và đơn lớn sáng nay có thêm số `so` (nguyên, dưới 1.000.003): ba nguyên liệu bày ra suy từ số này. Máy chủ không cần soi riêng, vì giá trị lấy được đã nằm dưới trần thu nhập.
- Soi thêm, mã lỗi `laynl`: sổ `laynl` chỉ được tăng; số việc đổi nguyên liệu không quá số việc giao thêm; món chưa mở thì phải bằng 0. Số nguyên liệu đổi được cộng vào phần hàng làm ra, và giá của nó (`tienLay`) cộng vào thu nhập như Sickle đã nhận, nên vẫn nằm dưới cùng một trần. Nguyên liệu bếp đổi được nằm trong chạn qua `coBep`, không có kho riêng.
- **Đơn theo giá cũ**: lúc mở trại, `moTrai` tính lại `xu` của đơn chính, đơn chờ, đơn nhỏ, và nay cả đơn lớn `sang.lon`. Trang cũ chưa nạp lại mà giao đơn giá cũ thì không bị báo gian lận, vì trần mỗi đơn là `DON_MAX` = 500.
- **Trần thu nhập cao hơn trước**: đơn 30 tới 100 nay trả đủ, nên trần lý thuyết của 300 đơn một ngày tăng từ khoảng 83 lên khoảng 148 lần mức 500. Đây là mức khai khống tối đa mà máy chủ không chặn được, không phải thu nhập thật (máy cày đo được thấp hơn trước).

### Gặt cả ruộng và các chỗ nhỏ

- không có trường lưu mới, không luật mới máy chủ phải chép (gặt và gieo vẫn là harvest/sow từng luống). Thêm hàm thuần deHong chỉ để nhắc.

### Khay Xây, hoàn tác, bố cục, bộ đồ

Ba trường mới trong bản lưu, vắng mặt thì hiểu là chưa có gì:

| Trường | Khuôn | Ý nghĩa |
|---|---|---|
| `s.coMua` | `{ món: số }`, không lớn hơn `s.co[món]` | phần đồ trong khay đã trả tiền thật (cất vào khay khi cất cả cụm hay áp bố cục). Lấy ra bày lại thì bán vẫn đủ giá. Tính vào của cải theo giá mua. |
| `s.cuc` | mảng tối đa 3 ô, mỗi ô `null` hoặc `{ t, n, m }` | bố cục đã lưu: số thứ tự tên, ngày lưu, chuỗi vị trí theo từng món (ba ký tự cơ số 36 một cái). Cả ba không quá 20.000 ký tự. |
| `s.bo` | mảng id trong `BO_DO`, không lặp | bộ đồ đã mở màu. Chỉ thêm, không bớt. |

Luật máy chủ phải chép: `bocuc.js` (`khuonCuc`, `tienKhay`), `bodo.js` và `maubo.js` (`khuonBo`, `kiemBo`: bộ mới mở thì sân phải đang bày đủ món), cùng phần đã đổi trong `rules.js` (`themMua`, `buyItem`, `priceOf` của luống), `ao.js` (màu `b-<id>` chỉ mặc được khi `s.bo` có id đó, không bán), `kiem.js`.

Hoàn tác không lưu lên máy chủ: bản lưu sau khi hoàn tác giống hệt bản lưu trước lúc mua.

### Sổ trại ba ngăn, ghim mục tiêu, bảng tự mở, chuyện đã qua

- Hai trường tùy chọn trong bản lưu, chỉ để hiện, không phát gì: `s.ghim` (vắng mặt, `null`, hoặc `{ k: 'loại:mã', n: số nguyên, d?: 1 }`) và `s.bangCho` (mảng khoá trong `GIU_LAI`, không trùng).
- `dungKhuon` báo `ghim` khi `s.ghim` sai khuôn, `bang-cho` khi `s.bangCho` sai khuôn. Chép thêm `src/ghim.js`, `src/hangdoi.js` cùng `src/kiem.js`. Không có luật so trước sau nào mới. Trại cũ dùng tiếp được.

### Việc ở phố và lời nhờ của bạn thân

- Trường mới trong bản lưu, vắng mặt thì hiểu là chưa bắt đầu:
  - `vp = { tuan, tiem, dau, xong?, xem?, so: { <tiệm>: [số lần xong, tuần nhờ gần nhất, { hàng đã góp }] } }`
  - `than2 = { ngay, ai: { <người>: [số lời xong, ngày nhờ gần nhất] }, dang: { <người>: { dau?, gop?, co? } } }`
  - sổ đếm `dem.pho`, `dem.than2`.
- Luật máy chủ phải chép: `viecpho.js`, `than2.js`, `noiDung` trong `bepluat.js` (món trong chạn đã đưa đi), nhóm màu `a1` tới `a14` trong `ao.js`, 26 món trong `rules.js`, và các dòng gọi trong `kiem.js`. Mã lỗi mới: `viec-pho`, `than2`.
- `kiem.js` phải nạp cả `viecpho.js` và `than2.js`: thiếu một tệp thì `noiDung` không chạy và bản lưu của người chơi đúng sẽ bị báo `bep`.
- Không việc nào trả Sickle.

### Hội mùa ba bộ giỏ và ba mùa lễ

- **Không có lệnh máy chủ mới.** Máy chủ phải chép lại `giohoi.js`, `lichle.js`, `le.js` (mới) cùng bản mới của `rules.js`, `kiem.js`, `ao.js`, `banbe.js`. Hạn: trước 28/8/2027 cho lễ đầu. Riêng hội mùa thì phải chép **cùng lúc** đưa bản này lên. Đã thử bộ soi cũ với trại chơi bộ hai, bộ ba: nó báo `hoi` ở giỏ việc tay, và sau khi trại nhận món thì báo `mon-xe` ở mọi lần lưu. Theo lịch thật thì từ nay tới 22/1/2027 là bộ hai, 23/1 tới 19/2 là bộ ba, nên lên trang là chạm ngay, không có thời gian đệm.
- Trường bản lưu mới:
  - `s.hoi.bo`: bộ giỏ của kỳ hội (0, 1, 2; không có là 0). `s.quaHoi`: `{ món: số lượng }` hội đã tặng ở bộ hai, bộ ba.
  - `s.le.so`: `{ tên lễ: { năm: số việc đã xong, 1 tới 7 } }`, giữ mãi, chỉ tăng. `s.le.mac`: kiểu đang treo trên nhà. Còn lại là việc đang dở của mùa này, mất cũng không sao: `k`, `nam`, `vb`, `dau`, `cho`, `nhat`, `giu`, `mo`, `xem`, `thu`, `cuoi`.
  - Sổ đếm: `s.dem.le` (đồ lễ đã chạm), `s.dem.net` (nét vẽ xong).
  - Trại bạn gửi về: `le: { mac, so }` rút gọn qua `sachLe`, chỉ đủ để vẽ nhà.
- Luật máy chủ soi (`khuonLe`, `kiemLe`, `khuonHoi`, `kiemHoi`): số việc không lùi, không vượt số ngày đã mở theo giờ máy chủ, hết lễ thì sổ năm đó khoá; việc tay phải có đủ số đếm tăng lên; món quà lễ, quà hội tính lại từ sổ. Mã nghi mới: `le`, `le-viec`.

### Hội cân tuần và quà chọn một trong ba

Chép cùng lúc: `quaba.js`, `cantuan.js`, `kiem.js`, `rules.js`, `ao.js`, `cap.js`, `cup.js`, `banbe.js`, `chuyenngay.js`. Máy chủ giữ `kiem.js` cũ mà game đã mới thì món tặng và màu sơn mới bị báo sai, khóa oan phần đổi tiền.

Hai trường mới, vắng là chưa có, không trường nào bắt buộc:
- `quaba = { so, cho: [[số, nguồn, số phân, ngày]], theo: { giup, ban, tran, cup, nha }, nhan: [phấn, món, phân], mon: { món: số cái } }`. Luôn đúng: tổng `theo` bằng `so`, tổng `nhan` cộng số phần đang chờ cũng bằng `so`.
- `canTuan = { mo, tuan, cay, y, d, nhan, loi, so: [Đồng, Bạc, Vàng], mau, mon, bac: [tuần chờ chọn], su: [[tuần, giống, mốc, điểm]], gioi }`.

Mã lỗi mới: `quaba` (phát quá số lần đáng được, món hay phấn nhiều hơn số phần), `can-tuan` (quá một lần mỗi mốc mỗi tuần, điểm lên mà không gặt đúng giống, quá trần 2.250). Lùi sổ thì `di-lui`.

Kết quả trả về đổi: `xemTran(s)` có `ba` thay `phan`; `traoCup` trả `qua: { mon, ba }`; `ghiGiup` trả `ba: []`, bỏ `phan`; `nghe` trả `{ ba }` khi mẩu chuyện tặng phân. Bốn hàm này không tự cộng phân vào kho nữa, trừ chuyện nhà ở chương hai lúc kho dưới 6 phân.

Giới hạn của phần soi: máy chủ chỉ biết có gặt đúng giống hay không, không tính lại được điểm từng luống. Bản lưu sửa tay vẫn khai được điểm cao tới 2.250 sau một lượt gặt thật, đổi lại chỉ được món bày và màu sơn của đúng tuần đó.

### Việc lúc thăm trại, nhắc giờ, đo máy, soát máy chủ

Chép: `src/soghe.js`, `src/thamviec.js`, `src/nhacviec.js` (tệp mới), và `src/kiem.js`, `src/banbe.js`, `src/ao.js`, `may-chu/trangtrai.js`, `may-chu/firestore.js` (đổi). Số phép thử nay là: `maychu` 80, `anninh` 250.

**Ô mới trong bản lưu:** `trai.tham`, thiếu thì coi như chưa có gì.

| Ô | Nghĩa |
|---|---|
| `ngay`, `cho` | Ngày đang đếm và việc đã làm hôm nay, mỗi việc một chuỗi `việc:uid` |
| `vat` | Các món đã tìm ra, tối đa mười hai, không trùng |
| `dau` | Sổ khách `[{ uid, d, ten, nha, luc }]`, tối đa 40 người |
| `de` | `{ tuan, n }`: tuần gần nhất bày đúng đề và số lần đã đúng |
| `khen` | `{ tuan, cho }`: lời khen đã gửi tuần này |
| `duoc` | `{ tuan, n }`: lời khen nhận được |

`kiem()` soi qua `khuonTham` và `kiemTham`. Máy chủ gắn thêm mã `vat-giau` khi bản lưu có món mà chính máy chủ chưa trao.

**`features`:** thêm `friends2` (bốn việc lúc đi thăm) và `nhac`. Không khai báo thì game giấu đúng phần đó.

| Thao tác | Game gửi | Máy chủ trả |
|---|---|---|
| `treat` | `hostUid`, `con`: `bo`, `ga` hoặc `cuu` | `{ ok }` |
| `find` | `hostUid` | `{ vat }`, loại món do máy chủ tính. Hỏi lại trong ngày thì đáp y như lần đầu |
| `stamp` | `hostUid`, `dau`: một trong tám mã | `{ ok }` |
| `praise` | `hostUid` | `{ ok }`, chỉ khi trại đó đang có huy hiệu tuần này |
| `remind` | `moc: [{ luc, ma }]`, rỗng là tắt | `{ so }`, số mốc được giữ sau khi lọc |

- Hạn mức: mỗi việc mỗi trại mỗi ngày một lần; mỗi ngày mười trại (`GIOI.gheNgay`); mỗi trại nhận 30 lượt (`GIOI.nhanGhe`); ba lời khen một tuần. Mã lỗi như nhóm `friends`.
- Thư mới trong hộp thư: `{ kind: 'ghe', viec: 'anvat' | 'dau' | 'khen', uid, ten, nha, luc }`. Hộp đầy thì thư này bị bỏ trước, không bao giờ đẩy thư có Sickle.
- `traiXem()` thêm đúng một ô `huyDe`: số tuần của đề, chỉ có khi trại đang có huy hiệu của tuần này.
- Ô mới trong hồ sơ, không nằm trong `trai`: `ghe`, `vat`, `khen` (người đi), `nhanGhe` (chủ trại), `nhac`, `nhacKe`.
- **Gửi lời nhắc:** cứ năm phút gọi `TT.guiNhac(await kho.denHen(Date.now()), gui)`, `gui(uid, { ma, loi })` là hàm thông báo của HPVN. Lời viết sẵn, không có tên người. Nhiều nhất ba lời một ngày, không có lời nào từ 22 giờ tới 7 giờ, trễ quá 45 phút hoặc người chơi đang mở game thì bỏ. Firestore cần chỉ mục một ô cho `nhacKe`, có sẵn theo mặc định.

## Thành tựu và ghi tên thi Cúp Nhà (2027-01-02)

Chép lại bằng `node may-chu/chep.mjs`. Tệp mới máy chủ cần: `src/thanhtuu.js`. Tệp đổi: `src/cup.js`, `src/kiem.js`, `src/ao.js`, `src/nhacviec.js`, `src/luat/modan.js`, `may-chu/trangtrai.js`, `may-chu/cupnha.js`.

**Ghi tên thi:** luật và ô dữ liệu ở `CUP-NHA.md`, mục Ghi tên thi.

- `goiLai()` đã tính `cupTuan.thi`, `soGop()` đã bỏ qua người chưa ghi tên. Không phải viết thêm.
- Mã `cup-dk` không gắn `nghi`. `save` ghi `dkSai: <mã tuần>` vào hồ sơ, `duocCup` trả `false` tới hết tuần đó. Trại và việc đổi Sickle không ảnh hưởng.
- `restore` giữ tên đã ghi trong tuần (`giuTen`), vì sổ đóng rồi người chơi không ghi lại được.
- Tuần `2027-W01` có giờ ghi tên riêng (`DK_RIENG` trong `src/cup.js`): bản lưu tuần đó có điểm mà chưa có tên là bình thường, `kiem()` không báo, `soGop()` không cộng cho tới khi có tên.
- Game gửi bản lưu ngay sau khi ghi tên, không chờ lượt lưu định kỳ.
- `remind` có thêm mã `thi`: lời nhắc lúc 16:40 thứ Sáu cho người đã mở đủ trò.

**Thành tựu:** 53 thành tựu, mỗi cái ba bậc Đồng, Bạc, Vàng, và bảy chuyện bí mật. Ô mới `trai.tt`, thiếu thì coi như chưa mở tủ.

| Ô | Nghĩa |
|---|---|
| `nhan` | `{ mã: bậc đã nhận }`, 1 tới 3. Bậc tính lại được từ các sổ đếm có sẵn trong trại |
| `moc` | Số mốc quà đã nhận, 0 tới 12 |
| `deo` | Mã thành tựu có danh hiệu đang đeo, rỗng là không đeo |
| `bm` | Các chuyện bí mật đã tìm ra, không trùng |
| `cao` | Điểm Cúp Nhà cao nhất từng góp trong một tuần, tối đa 1.000 |

- Quà ở các mốc là đồ trang trí, màu sơn và viền huy hiệu. **Không có Sickle, không có phân bón.**
- `kiem()` soi qua `khuonTt` và `kiemTt`, mã lỗi `thanh-tuu`. Nhận bậc chưa đạt, nhận mốc chưa tới, lùi bậc hoặc đeo danh hiệu chưa có đều bị bắt.
- `friends` trả thêm `hieu`: danh hiệu đang đeo, chuỗi rỗng khi không có.
- **Đừng nâng mốc** của thành tựu đã phát hành: người đã nhận sẽ bị báo nhầm là gian lận.
