# Cúp Nhà luật mới và Đề thi tuần: việc của máy chủ HPVN

Tài liệu này dành cho người giữ máy chủ HPVN. Phần trong game đã làm xong ở bản 3D. Máy chủ phải đổi cách cộng điểm thì hai bên mới khớp nhau. Game đang chạy trên HPVN chưa bị sửa gì.

## Vì sao đổi

- Luật đang chạy chỉ cho điểm khi người chơi qua màn mới. Ai xong đủ 150 màn của một trò thì trò đó không còn góp được gì cho Nhà.
- Nếu chỉ cho chơi lại màn cũ để lấy điểm, người chơi nhiều giờ sẽ áp đảo: chạy thử 40 người chơi giả trong 16 tuần, ba người cày góp tới 36% tổng điểm.
- Luật mới cho người đã xong 150 màn có việc mới mỗi tuần, và giới hạn phần được tính của mỗi người.

## Luật

| Việc | Luật đang chạy | Luật mới |
|---|---|---|
| Số môn | 8 trò và nông trại | 11 trò và nông trại, xem mục Ba môn mới |
| Điểm một màn mới | 20, 25, 30, 35 theo bậc màn | Giữ nguyên |
| Số màn được tính mỗi tuần | Không giới hạn | 10 màn mỗi trò, 10 mốc vụ mùa ở nông trại |
| Người đã xong 150 màn | Không có điểm | Đề thi tuần: 10 màn, thắng được 20 điểm, đủ ba sao được 35 |
| Số màn tối thiểu để có điểm | 5 màn mỗi môn | Bỏ, một màn cũng có điểm |
| Đổi ra điểm Nhà | Theo hạng trong bảng: 100, 80, 65, 50, 35, 20 | Bỏ hạng, cộng thẳng số điểm của từng người |
| Số môn được cộng mỗi người | Mọi môn | 4 trò cao điểm nhất, cộng nông trại |
| Mức tối đa mỗi người mỗi tuần | Không có | 1.000 điểm cho Nhà |
| Ai được tính điểm | Mọi người | Chỉ người đã ghi tên tuần đó, xem mục Ghi tên thi |
| Lịch tuần, liên minh, hệ số cân quân số | 17 giờ thứ Sáu tới 16 giờ thứ Sáu sau | Giữ nguyên |
| Quỹ thưởng tuần và điều kiện 5 ván | 200.000 Galleon | Giữ nguyên |

Bốn trò và nông trại cộng lại có thể tới 1.750 điểm, nhưng mỗi người chỉ góp cho Nhà nhiều nhất 1.000 điểm một tuần. Trong bài chạy thử, người chơi đều 4 giờ một tuần đã góp gần đủ mức này. Chơi quá hạn mức vẫn được ghi màn, sao và tên trên bảng từng trò, chỉ không thêm điểm cho Nhà. Luật mới không cho thêm Sickle hay Galleon ở bất cứ chỗ nào.

### Ba môn mới

| Tên môn trên máy chủ | Trò | Người giữ |
|---|---|---|
| `goods_sort` | Xếp Kệ | Fleur |
| `minesweeper` | Dò Mìn | Harry |
| `fish_shooter` | Bắn Cá | Luna |

- Ba môn này theo đúng luật của tám trò cũ: 10 màn mỗi tuần, có Đề thi tuần, tính vào bốn trò cao nhất.
- Mức tối đa mỗi người vẫn là bốn trò và 1.000 điểm, nên có thêm môn thì người chơi có thêm lựa chọn chứ không có thêm điểm.
- Máy chủ phải nhận ba tên môn này ở thao tác `cup` và `board`. Khi chưa thêm, game vẫn chạy: bảng của ba trò báo chưa lấy được, điểm của ba trò chưa vào tổng của Nhà trên máy chủ.
- `HouseCupDisciplineId` trong `src/hpvn/houseCup.ts` của game đang chạy chưa có ba tên này, và chưa bị sửa.

### Ghi tên thi

Chủ game chốt ngày 2027-01-02. Chỉ ai ghi tên mới được tính điểm tuần. Không ghi tên thì vẫn chơi đủ mười một trò, vẫn có sao, quà và qua màn, chỉ không có điểm Cúp và không có tên trong bảng.

- **Ai ghi được:** người đã mở đủ mười một trò.
- **Giờ mở sổ:** thứ Sáu hằng tuần, từ 16:40 tới 23:50 giờ Việt Nam, cho tuần thi bắt đầu lúc 17:00 hôm đó. Trong giờ này game tự hiện bảng mời. Ai chọn không thi vẫn đổi ý được tới 23:50.
- **Điểm tính từ lúc ghi tên.** Màn thắng trước đó không được cộng lại. Quá 23:50 thì chờ thứ Sáu sau.
- **Tuần đầu áp dụng:** `2027-W01`, tức tuần 1/1 tới 8/1/2027. Mốc này là `DK_TU` trong `src/cup.js`.
- **Riêng tuần `2027-W01`**, chủ game cho ghi tên từ 0 giờ thứ Bảy 2/1 tới 23:50 Chủ nhật 3/1/2027. Sổ mở khi tuần đã chạy, nên điểm có từ tối 1/1 vẫn nằm trong `trai.cup.mon`, nhưng chỉ cộng cho Nhà khi có tên. Không ghi tên thì cả tuần không có điểm. Giờ riêng này là `DK_RIENG` trong `src/cup.js`; muốn mở giờ khác cho tuần nào thì thêm một dòng ở đó. Từ thứ Sáu 8/1 sổ mở theo giờ thường.
- **Ngày HPVN bật bản 3D:** trại chuyển từ bản cũ sang chỉ mở sẵn tám trò, phải đi tới chương bốn mới đủ mười một, nên ngày HPVN bật bản 3D chưa ai ghi tên được. Khi biết ngày bật, chủ game cần chọn lại `DK_TU` cho muộn hơn để mấy tuần đầu vẫn có người thi; đổi một dòng này là đủ.
- **Trại chưa mở đủ trò** không ghi tên được nên không có điểm Cúp, kể cả điểm nông trại.

Mọi giờ trên tính ở `soDk()` trong `src/cup.js`. Máy chủ không phải tự mở hay đóng sổ.

### Đề thi tuần

- Có ở cả 11 trò, dành cho người đã qua đủ 150 màn của trò đó.
- Mười màn lấy trong khoảng 101 tới 150, mỗi quãng năm màn lấy một. Hàm `deThi(mã tuần, trò)` tính ra đề, nên ai cũng cùng một đề và máy chủ không phải phát đề.
- Bàn chơi của đề cũng giống nhau cho mọi người và giữ nguyên cả tuần, với các trò xếp bàn theo số ngẫu nhiên có gốc.
- Thi lại được. Lần nhiều sao hơn được giữ: từ 20 lên 35 thì chỉ cộng thêm 15.
- Ai xong màn 150 giữa tuần thì đề ngắn đi đúng bằng số màn mới đã tính trong tuần. Ví dụ đã tính 3 màn mới thì đề còn 7 màn.

**Tuần Tết**: tuần có mùng 1 (năm 2027 là `2027-W06`) thì đề mang tên Đề thi Khai Bút, nhà đang dẫn đầu có cờ Tết trên giá đồng hồ cát. Màn thi và điểm tính như mọi tuần, máy chủ không phải làm gì thêm. `src/cup.js` nay gọi `src/lichtet.js`, nên chép cả hai.

### Ví dụ

Một người ở nhà Gryffindor trong tuần này:

| Môn | Đã làm | Điểm | Cộng cho Nhà |
|---|---|---|---|
| Chiếm Thành | Màn 21 tới 33, tính 10 màn đầu | 250 | Có |
| Sinh Vật | Đề thi, thắng 10 màn, 6 màn đủ ba sao | 290 | Có |
| Số Học | 6 màn, từ 91 tới 96 | 210 | Có |
| Gỡ Ấn | 4 màn, từ 46 tới 49 | 120 | Có |
| Soi Tranh | 3 màn, từ 1 tới 3 | 60 | Không, đứng thứ năm |
| Nông trại | 2 mốc vụ mùa, mốc 7 và 8 | 40 | Có |

Gryffindor được cộng 910 điểm.

Người thứ hai thắng trọn bốn đề thi, đủ ba sao (4 lần 350), và có 300 điểm nông trại, tổng 1.700. Vượt mức tối đa nên Nhà chỉ được cộng 1.000. Các môn cùng bớt theo tỉ lệ để bảng từng môn cộng lại vẫn khớp tổng: nông trại 176, bốn trò lần lượt 206, 206, 206, 206. Số lẻ được làm tròn trong `gopTu()`, máy chủ không phải tự chia.

## Máy chủ phải làm gì

Mã viết sẵn nằm ở `may-chu/cupnha.js` và `src/cup.js`, đều là hàm thuần, không đọc giờ hệ thống và không nối mạng.

1. **Tính lại ô `cupTuan` ở mỗi lần lưu.** `choMayChu(trai, giờ máy chủ)` trả về ô này cùng các ô cũ. `goiLai()` trong `may-chu/trangtrai.js` đã gọi sẵn. Không dùng ô `cupTuan` do game gửi lên.
2. **Cộng điểm cho Nhà.** Sau khi lưu, gọi `soGop(bản vừa cất, { uid, ten, nha, nghi }, sổ trước)` và giữ sổ này trong hồ sơ người chơi. `nghi` ở đây là `!duocCup(hồ sơ, giờ máy chủ)`, hàm nằm trong `may-chu/trangtrai.js`. `chenhLech(sổ trước, sổ mới)` cho biết phải cộng bao nhiêu vào nhà nào, môn nào. Số âm là bình thường: một trò vừa bị trò khác đẩy khỏi bốn trò cao nhất, hoặc người đó đã chạm mức 1.000 nên điểm của các môn được chia lại. Tổng của một người không bao giờ giảm trong tuần.
3. **Trả lời thao tác `cup`.** `houses` là tổng điểm cộng thẳng, `disciplines` là phần của từng môn. `tongCup(mọi sổ, mã tuần)` tính cả hai và nên chạy mỗi ngày một lần để đối soát với số cộng dồn.
4. **Trả lời thao tác `board`**, kể cả cho `goods_sort`, `minesweeper` và `fish_shooter`. `bangMon(mọi sổ, mã tuần, trò)` xếp theo `weeklyScore`. Ai có điểm thì có tên, không cần đủ 5 màn.
5. **Bỏ hai phần cũ:** bảng điểm theo hạng và điều kiện 5 màn mới mỗi môn. Trong `src/hpvn/houseCup.ts` đó là các bậc `HouseCupRankPointTier`. **Cũng thôi tính điểm tuần từ `puzzleArcade`, `bonusArcade` và `farmScore`:** số màn trong mấy ô đó vẫn tăng khi người không ghi tên thắng ván, nên lấy điểm từ đó là tính cả người không thi. Điểm tuần chỉ lấy từ `cupTuan`.
6. **Xét người nhận thưởng tuần** như cũ: ít nhất 5 ván thắng ở một trò. `vanNhieuNhat(sổ)` cho số ván này, đếm cả ván chơi lại.
7. **Trại không được tính điểm** thì `soGop` trả `null`, tức là không có điểm và không có tên trong bảng. Người chưa ghi tên (`cupTuan.thi` là `false`) cũng vậy. `duocCup` trả `false` trong ba trường hợp: sổ đăng ký tuần này không hợp lệ (`dkSai`), trại đang bị giữ vì sai luật (`nghi`), hoặc tuần này có quá 5 ván thắng không có vé (`veThieu`). Trường hợp sau chỉ mất điểm Cúp của tuần đó, không khoá đổi tiền. Người mất quyền giữa tuần vẫn còn điểm cũ trong số cộng dồn, vì `chenhLech(sổ cũ, null)` không trừ: điểm đó chỉ hết khi đối soát bằng `tongCup`, nên phải đối soát trước khi trao Cúp.

### Ô dữ liệu

Trong `trai.cup`, do game ghi:

| Ô | Nghĩa |
|---|---|
| `khoa` | Mã tuần, ví dụ `2026-W53`. Sang tuần mới thì `mon` về rỗng, `dk` và `thoi` bị xoá |
| `dk` | Giờ ghi tên, mili giây theo giờ máy chủ. Không có ô này là chưa ghi tên |
| `thoi` | Bằng 1 khi người chơi chọn tuần này không thi. Chỉ để thôi hỏi lại |
| `mon[trò].dau`, `.moi` | Màn mới đầu tiên được tính trong tuần và số màn mới liền nhau từ đó, tối đa 10 |
| `mon[trò].thi` | Mỗi chữ số là số sao của một màn thi, theo thứ tự trong đề: 0 là chưa thắng, 1 tới 3 là số sao |
| `mon[trò].van` | Số ván thắng trong tuần, để xét thưởng |

Bản lưu không ghi điểm. Điểm luôn tính lại từ bốn ô trên. Sổ ghi theo kiểu cũ (`man`, `diem`) vẫn đọc được và chỉ lấy nhiều nhất 10 màn.

Trong `cupTuan`, do máy chủ tính. `thi` cho biết tuần này người đó có được tính điểm theo sổ đăng ký không. `mon` là điểm thật của từng môn, dùng cho bảng từng trò. `gop` là phần được cộng cho Nhà, đã qua mức tối đa 1.000:

```json
{
  "khoa": "2027-W02",
  "thi": true,
  "mon": { "pvz": { "man": 10, "diem": 250, "van": 13 } },
  "gop": { "mon": { "pvz": 250 }, "tong": 250 }
}
```

Ván đang chơi dở của Đề thi có thêm ô `rec[trò].do.thi` là mã tuần của đề. Sang tuần mới thì game bỏ ván dở đó.

## Chống gian lận

`kiem()` đã gọi `kiemCup()` ở mỗi lần lưu. Sai luật thì trại vẫn được cất, chỉ bị khoá đổi tiền và không cộng Cúp Nhà, như các lỗi khác. Riêng thiếu vé (`ve-<trò>`) và sổ đăng ký sai (`cup-dk`) thì không khoá đổi tiền.

| Mã | Khi nào |
|---|---|
| `cup` | Mã tuần ở tương lai hoặc lùi lại, trò lạ, sai khuôn, quá 10 màn |
| `cup-moi` | Khai màn mới chưa qua, đã qua từ trước, hoặc số màn tụt xuống |
| `cup-thi` | Có điểm thi khi chưa xong 150 màn, hoặc số sao thi tụt xuống |
| `cup-dk` | Có điểm mà không có tên, ghi tên ngoài giờ, chưa mở đủ trò, sửa giờ đã ghi, hoặc tên tới máy chủ quá 2 giờ sau khi đóng sổ. Không gắn `nghi`, chỉ mất điểm Cúp tuần đó (`dkSai`), vì có thể chỉ do mất mạng |
| `man-<trò>` | Màn mới cộng màn thi nhanh hơn mức có thể |
| `ve-<trò>` | Màn mới cộng màn thi nhiều hơn số vé ván thắng. Không gắn `nghi`, chỉ đếm vào `veThieu`; hợp đồng vé ở mục Vé ván chơi trong `MAY-CHU.md` |

**Điểm cần HPVN lo:** máy chủ chỉ biết ván đó có thắng hay không nhờ vé ván chơi. Số sao và việc ván đó đúng là màn thi đều do game báo. Người sửa game vẫn phải thắng đủ số ván thật, nhưng có thể khai 35 điểm thay vì 20. Muốn chặn hẳn thì vé ván chơi phải ghi thêm số màn và số sao.

## Ngày bắt đầu

- Ghi tên thi bắt đầu từ tuần `2027-W01` (ghi trong hai ngày 2/1 và 3/1), từ tuần `2027-W02` ghi tối thứ Sáu. Nên báo trước cho người chơi: thứ Sáu phải vào game trong khoảng 16:40 tới 23:50 thì tuần đó mới có điểm.
- Bật cùng lúc với bản 3D, đúng 17 giờ thứ Sáu, sau khi đã chốt và trả thưởng tuần cũ. Đừng đổi giữa tuần, vì điểm theo hạng và điểm cộng thẳng không so được với nhau.
- Con số tổng của mỗi nhà sẽ lớn hơn trước nhiều lần. Nên đăng một thư báo trước vài ngày.
- Hệ số cân quân số vẫn tính trên ba tuần gần nhất, dùng tiếp số liệu cũ.

**HPVN cần quyết một việc:** người đổi nhà giữa tuần thì điểm về đâu. Mã viết sẵn giữ nhà của lần góp điểm đầu tiên trong tuần, tuần sau mới tính cho nhà mới.

## Đã thử tới đâu

- `node thu/dangky.mjs luat` thử giờ mở sổ, ai ghi được, chín kiểu gian và lúc mở lại bản cũ; `node thu/dangky.mjs dt` bấm thử trên màn hình.
- `node thu/dethi.mjs luat` thử luật, tám kiểu sửa bản lưu, và so số cộng dồn với số tính lại từ đầu, kể cả khi có người chạm mức tối đa. `node thu/dethi.mjs trang` chơi hết một đề trên bốn cỡ màn hình.
- Chạy thử 16 tuần bằng chính các hàm này, 50 lần, với 40 người chơi giả định: 16 người ghé chơi 1 giờ một tuần, 14 người chơi đều 4 giờ, 7 người chăm 10 giờ, 3 người cày 20 giờ.

| Từ tuần 13 tới tuần 16 | Ghé chơi | Chơi đều | Chăm | Cày |
|---|---|---|---|---|
| Điểm góp trung bình mỗi người | 421 | 995 | 1.000 | 1.000 |

- Ba người cày góp 10% tổng điểm. Điểm hai liên minh lệch nhau trung bình 9%.
- Với 12 người chơi thì kém ổn định hơn: người cày góp 12%, hai liên minh lệch 19%. Với 121 người: 7% và 6%.

Vì sao có mức tối đa 1.000 điểm: thử 480 tuần, 40 người chơi giả định.

| | Không có mức tối đa | Có mức 1.000 |
|---|---|---|
| Bỏ ba người cày đi thì đổi liên minh thắng | 13% số tuần | 0% |
| Cả ba người cày dồn về một liên minh thì liên minh đó thắng | 82% số tuần | 66% |
| Như dòng trên, với 114 người chơi | 67% | 60% |

- Nhà nào có nhiều người chơi đều thì vẫn có lợi: tuần nào họ cũng góp gần đủ 1.000 điểm, còn người ghé chơi góp chừng 450. Luật không xoá hẳn được phần này.
- Chạy lại sau khi thêm ba môn (480 tuần, 40 người chơi giả định, cùng cách chia người): bỏ ba người cày đi thì vẫn 0% số tuần đổi liên minh thắng, hai liên minh lệch 8%. Cả ba người cày dồn về một liên minh thì liên minh đó thắng 67% số tuần, bản tám trò đo cùng lúc là 65%. Mức chênh này nằm trong sai số.
- Đây là người chơi giả định, chưa phải số liệu thật. Sau bốn tuần chạy thật nên xem lại.
- Chưa chạy trên Firestore thật.
