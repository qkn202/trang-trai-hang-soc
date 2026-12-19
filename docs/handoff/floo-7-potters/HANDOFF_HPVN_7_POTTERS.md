# HANDOFF KỸ THUẬT — ⚡ 7 Potters (*Full 27 Vai · 3 Chế Độ · 4–15 Người · Tarot Style A*) trên Mạng Floo (HPVN)

> [!CAUTION]
> **YÊU CẦU TRIỂN KHAI BẮT BUỘC (ĐỌC TRƯỚC KHI CODE):**
> 1. **LÀM ĐÚNG 100% THEO FILE HANDOFF NÀY.**
> 2. **TUYỆT ĐỐI KHÔNG TỰ Ý SỬA ĐỔI BẤT KỲ ĐIỀU GÌ VỀ GAMEPLAY** — bao gồm: đủ **`27` vai** (`17` Cổ Điển HPH + `5` Cổ Điển 4T + `5` Mở Rộng MOD HPVN), **`3` chế độ chơi** (`CLASSIC` / `MOD_HPVN` / `CUSTOM`), sĩ số **`4..15` người** theo `OPTIMAL_BALANCE_SPEC`, **`4 / 5 / 6` Chặng Bay**, **Phục Kích Kép Chặng 3 khi `N >= 12`**, **`2×` Bột Khói Peru khi `N >= 14`**, loại trừ kép Hermione/Arthur khi `N <= 6`, toàn bộ **`11` tầng giải quyết Ban Đêm**, **`2` cơ chế Can Thiệp Khẩn Cấp (`MUNDUNGUS_SWAP`, `TONKS_MORPH`)**, **`Biên Niên Sử Chiến Trường` + nút `📋 Sao chép`**, thưởng `+150.000 Gals`, bùa troll `5 phút`, và **vị trí thanh `.sp-composer` nằm ở PHÍA ĐẦU ngay dưới `.sp-hud` và phía trên lưới ghế `.sp-seats`**.
> 3. **KHÔNG bỏ `Bùa Chống Trộm` của Rương Weasley, KHÔNG cho phép AI nhìn lén role ẩn hoặc đọc mật báo riêng của người chơi, KHÔNG sửa lại thứ tự ưu tiên `.sp-composer` xuống cuối.**

---

## 0. Hợp Đồng Đóng Băng Gameplay & Bố Cục (Frozen Contract)

| Hạng mục đóng băng | Quy chuẩn bắt buộc (KHÔNG SỬA) |
|---|---|
| **Bố cục AAA ưu tiên (Unified Command Bar ở đầu & bỏ khung chat nội bộ)** | Thứ tự DOM trong `.sp-content-layer`: `HUD (1 chip ⚙️ Np·K 4T + Flight Stepper nối đường đồng) → Unified Command Bar (.sp-composer: lá Tarot 3D + tên vai + nút ℹ️ bên trái, nút kỹ năng/Vote bên phải, dải Mật Báo/4T Allies 1 dòng phía dưới) → Thẻ Vai chi tiết (mặc định thu gọn, bật bằng ℹ️) → Ngăn Bàn 2 cột (⚙️) → Rương Weasley → Luật (27 lá) → Biên Niên Sử → Lưới Ghế đối xứng (is-cols-3/4/5, không lặp nhãn "Ẩn vai") → Luồng Bong Bóng (aria-live="polite")`. **KHÔNG có khung nhập chat nội bộ (`.sp-chat-row`)** — người chơi thảo luận trực tiếp trên luồng Mạng Floo. |
| **Chỉnh số người chơi & số Tử Thần Thực Tử (4T)** | Trong 1 chip duy nhất trên HUD (`⚙️ Np · K 4T`), mở ngăn **2 cột stepper**: thẻ **Số người chơi (`4–15`)** (`− / +` + 4 preset `6p/8p/12p/15p`) và thẻ **Tử Thần Thực Tử (`4T`)** (`− / +` + nút `Tự động`) cho `CLASSIC` / `MOD_HPVN`; ở `CUSTOM` theo số lá 4T được chọn. Bảo đảm luôn `evil < nonEvil` để không bao giờ thua ngay lượt 1. |
| **3 Chế độ chơi** | `CLASSIC` (Cổ Điển `22` vai), `MOD_HPVN` (Full `27` vai + tùy chọn **Biến Cố Chaos** + **Bóng Ma Vote `0.5đ`**), `CUSTOM` (chọn lá tùy biến từ đủ `27` lá, khóa `harry` & `voldemort`, kèm thanh **Cân Bằng Lực Lượng**). |
| **Sĩ số & Chặng bay (`4..15` người)** | `4–6p` (`4` chặng), `7–10p` (`5` chặng), `11–15p` (`6` chặng: `Surrey → Mây Giông → Phục Kích → Nhà Tonks → Khóa Cảng → Hang Sóc`). `N <= 6`: chỉ xuất hiện `hermione` HOẶC `arthur`. `N >= 12` tại Chặng 3 (Voldemort sống): **Phục Kích Kép (`2` mục tiêu)**. `N >= 14`: Rương Weasley có **`2` lọ Bột Khói Mù Peru**. |
| **Bộ 27 vai chuẩn `qkn202/7-potters`** | **17 Cổ Điển HPH:** `harry`, `ron`, `hermione`, `dumbledore`, `snape`, `lupin`, `moody`, `hagrid` (`2❤️`), `arthur`, `fred`, `george`, `mundungus`, `kingsley`, `bill`, `fleur`, `tonks`, `decoy`. **5 Cổ Điển 4T:** `voldemort`, `bellatrix`, `lucius`, `pettigrew`, `fenrir`. **5 MOD HPVN:** `mcgonagall`, `neville`, `draco`, `umbridge`, `jester`. |
| **Can Thiệp Khẩn Cấp (Interrupts)** | `MUNDUNGUS_SWAP` (khi Mundungus bị ám sát Ban Đêm, 1 lần, chọn nạn nhân còn sống chết thay) & `TONKS_MORPH` (khi Tonks tử trận Đêm hoặc bị Tước Đũa Ban Ngày, kế thừa vai người khác để sống tiếp; loại trừ `harry`/`voldemort`). |
| **Thứ tự 11 tầng Ban Đêm** | `1.` Khói Peru (Rương/George) → `2.` Dumbledore → `3.` Snape Sectumsempra → `4.` McGonagall / Chaos Shield → `5.` Kingsley Phản Đòn 100% → `6.` Chặng `1–2` Hộ Tống Né Đòn (giữ Lửa Vàng & `2❤️` Hagrid) → `7.` Tia Lửa Vàng (`1` lần cứu Harry) → `8.` Hagrid (`2❤️`, Chặng `3+`) → `9.` Hộ Tống Hy Sinh (Chặng `3+`) → `10.` Ron Xả Thân (chỉ khi còn phe `HPH`) → `11.` Mundungus/Tonks Interrupt → Hậu kỳ: Bill/Neville Giải Ấn, Fleur Kiếm, Fenrir Cắn, Kingsley Cứu 1 đồng đội HPH, Lupin Hồi Sinh, Di chúc Bill. |
| **Pha Ngày & Biên Niên Sử** | Thảo luận trực tiếp trên Mạng Floo (**không có ô nhập chat trong bàn và không phát bong bóng bot chat/ghost giả lập trong `.sp-stream`** — chỉ giữ Báo Cáo Rạng Sáng, Phán Quyết Tước Đũa & thông báo hệ thống) + Phiếu Tước Đũa `Expelliarmus` (hòa = không loại) + `Ghost Vote 0.5đ` (`MOD_HPVN`). `Jester` bị Tước Đũa Ban Ngày = thắng ngay (`NEUTRAL`). Cuối ván sinh **📜 Biên Niên Sử Chiến Trường** 3 phần + nút **`📋 Sao chép`**. |
| **Chống lặp 4T & Kinh tế** | Lưu `prevEvilIds` / `prevKeyRoles` (Hard-swap `harry`/`voldemort`, 0% lặp 4T liên tiếp khi đủ người). Thắng `+150.000 Gals` đúng 1 lần; thua bùa troll `5 phút`. `Umbridge` sống cuối ván với `>= 2` Sắc Lệnh nhận danh hiệu **Đồng Thắng**. |
| **Đồ họa & Hiệu năng iOS Safari 16+** | Đủ **`29` tệp WebP Style A** (`27` lá nhân vật + `card_back.webp` + `table_bg.webp`) trong `./assets/` (`459.0 KB` tổng, max `24.4 KB/tệp`). CSS tiền tố `hpvn-lg-7p-*`, chỉ animate `opacity` & `transform`, `1–2 forwards`, `0` `!important` / `infinite` / `filter` / `backdrop-filter` / `mix-blend-mode` / `<canvas>` / serif font (kể cả trong comment). |

---

## 1. Gói bàn giao tự chứa (`docs/handoff/floo-7-potters/`)

- **Tài liệu Handoff (file này):** [`HANDOFF_HPVN_7_POTTERS.md`](./HANDOFF_HPVN_7_POTTERS.md)
- **Bộ 29 tệp WebP Style A (`459.0 KB` tổng):** [`./assets/`](./assets/)
- **Engine & CSS tham chiếu (nguồn chân lý):**
  - [`./reference/floo-7potters.js`](./reference/floo-7potters.js) (`window.FlooSevenPotters`)
  - [`./reference/floo-7potters.css`](./reference/floo-7potters.css)
- **Lệnh mở bàn trên Mạng Floo:** `/7p` *(alias `/7potters`)* hoặc nút **`⚡ 7 Potters Tarot (Không Chiến)`**.

---

## 2. Danh sách 27 Vai Trò & 29 Tệp Tài Sản WebP Style A

### 2.1. Bảng 27 Vai Trò

| # | Mã | Tên | Phe | Bộ | Tệp WebP | Kỹ năng chính |
|---|---|---|---|---|---|---|
| 1 | `harry` | Harry Potter | HPH | CLASSIC | `card_harry.webp` | Tia Lửa Vàng tự cứu 1 lần; sống đến Hang Sóc = HPH thắng |
| 2 | `ron` | Ron Weasley | HPH | CLASSIC | `card_ron.webp` | Tự động xả thân cứu Harry (khi còn phe HPH) |
| 3 | `hermione` | Hermione Granger | HPH | CLASSIC | `card_hermione.webp` | Soi danh tính chính xác (Snape ẩn thân; phản phệ Harry/Voldy) |
| 4 | `dumbledore` | Albus Dumbledore | HPH | CLASSIC | `card_dumbledore.webp` | Protego bảo vệ (không lặp 2 đêm, reset khi pass/câm) |
| 5 | `snape` | Severus Snape | HPH | CLASSIC | `card_snape.webp` | Bọc lót Sectumsempra (bắn hụt = câm vòng sau) + Bế Quan Bí Thuật |
| 6 | `lupin` | Remus Lupin | HPH | CLASSIC | `card_lupin.webp` | Thuốc Hồi Sinh bí mật ban đêm (1 lần; ngắt nếu Lupin chết cùng đêm) |
| 7 | `moody` | Mắt Điên Moody | HPH | CLASSIC | `card_moody.webp` | 1 phát Bắn Lén Avada Ban Ngày (bắn nhầm HPH tự vẫn) |
| 8 | `hagrid` | Rubeus Hagrid | HPH | CLASSIC | `card_hagrid.webp` | Mô-tô Bảo Kê `2 ❤️ HP` (Chặng 1–2 mất 0 HP) |
| 9 | `arthur` | Arthur Weasley | HPH | CLASSIC | `card_arthur.webp` | Soi phe (`HPH`/`4T`/`NEUTRAL`; Snape & Voldemort ẩn thân Bế Quan) |
| 10 | `fred` | Fred Weasley | HPH | CLASSIC | `card_fred.webp` | Tặng Kẹo Ngất Xỉu (hủy phiếu Ban Ngày; Kingsley miễn nhiễm) |
| 11 | `george` | George Weasley | HPH | CLASSIC | `card_george.webp` | Rải Bột Khói Mù Peru (`SULK` toàn 4T, cooldown nghỉ 1 đêm) |
| 12 | `mundungus` | Mundungus Fletcher | HPH | CLASSIC | `card_mundungus.webp` | `MUNDUNGUS_SWAP`: 1 lần bị giết Đêm chọn người chết thay |
| 13 | `kingsley` | Kingsley Shacklebolt | HPH | CLASSIC | `card_kingsley.webp` | Tự thủ 100% + cứu 1 đồng đội HPH (hồi cứu 1 đêm sau khi kích hoạt) + miễn nhiễm mọi silence |
| 14 | `bill` | Bill Weasley | HPH | CLASSIC | `card_bill.webp` | Phá Bùa giải ấn/kẹo + Di chúc vạch trần 1 kẻ `4T` khi chết |
| 15 | `fleur` | Fleur Delacour | HPH | CLASSIC | `card_fleur.webp` | Lưỡi Kiếm Gryffindor (chém đúng 4T hạ tức thì; nhầm thì tự vẫn) |
| 16 | `tonks` | Nymphadora Tonks | HPH | CLASSIC | `card_tonks.webp` | `TONKS_MORPH`: kế thừa vai trò người khác khi tử trận Đêm/Ngày |
| 17 | `decoy` | Bản Sao Harry | HPH | CLASSIC | `card_decoy.webp` | Hộ tống + 1 lần Lộ Diện Phong Ấn |
| 18 | `voldemort` | Chúa Tể Voldemort | 4T | CLASSIC | `card_voldemort.webp` | Ám sát chính (chọn 2 đích khi Ám Sát Kép/Phục Kích Kép) |
| 19 | `bellatrix` | Bellatrix Lestrange | 4T | CLASSIC | `card_bellatrix.webp` | Bị Tước Đũa Ban Ngày → Ám Sát Kép đêm sau |
| 20 | `lucius` | Lucius Malfoy | 4T | CLASSIC | `card_lucius.webp` | Soi vai xuyên Snape; bị Tước Đũa → khóa Voldemort đêm sau |
| 21 | `pettigrew` | Peter Pettigrew | 4T | CLASSIC | `card_pettigrew.webp` | Đánh hơi Harry/Ron + Hóa Chuột Đào Tẩu 1 lần + Món Nợ Sinh Mệnh |
| 22 | `fenrir` | Fenrir Greyback | 4T | CLASSIC | `card_fenrir.webp` | 1 lần Cắn Chuyển Hóa (từ Đêm 2+; bị Khói Peru & khiên Dumbledore/McGonagall/Neville chặn) sang `4T` |
| 23 | `mcgonagall` | Minerva McGonagall | HPH | MOD_HPVN | `card_mcgonagall.webp` | Hóa Mèo Bọc Lót bảo vệ bản thân hoặc 1 đồng minh mỗi đêm (chặn đòn ám sát & vết cắn Fenrir) |
| 24 | `neville` | Neville Longbottom | HPH | MOD_HPVN | `card_neville.webp` | Thanh Gươm Thức Tỉnh giải sạch phong ấn, chặn vết cắn Fenrir & hộ tống nếu chọn đồng minh |
| 25 | `draco` | Draco Malfoy | NEUTRAL | MOD_HPVN | `card_draco.webp` | Soi phe/Hermione ban đầu hiện `HPH`/`Hagrid`; từ Đêm 2+ chọn Đầu Quân `HPH` hoặc `4T` |
| 26 | `umbridge` | Dolores Umbridge | NEUTRAL | MOD_HPVN | `card_umbridge.webp` | Sắc Lệnh tước phiếu Ngày (sống sót còn Trung Lập với `≥ 2` ở bàn `≤ 10p`, `≥ 3` ở bàn `≥ 11p` = Đồng Thắng) |
| 27 | `jester` | Kẻ Hề Peeves | NEUTRAL | MOD_HPVN | `card_jester.webp` | Bị Tước Đũa Ban Ngày = **Thắng Ngay Lập Tức** |

Tệp dùng chung: `card_back.webp` (mặt lưng ẩn vai, `24.4 KB`) & `table_bg.webp` (nền bầu trời đêm, `14.2 KB`).

### 2.2. Bảng Cân Bằng `OPTIMAL_BALANCE_SPEC` (`4..15` người)

| Sĩ số | 4T | HPH (gồm Trung Lập MOD) | Chặng bay | Quy tắc đặc biệt |
|---:|---:|---:|---:|---|
| 4 | 1 | 3 | 4 | Hermione **hoặc** Arthur |
| 5 | 1 | 4 | 4 | Hermione **hoặc** Arthur · MOD: 1 Trung Lập *(hiệu chỉnh tránh thua ngay Đêm 1)* |
| 6 | 2 | 4 | 4 | Hermione **hoặc** Arthur · MOD: 1 Trung Lập |
| 7 | 2 | 5 | 5 | Mở Trạm Khóa Cảng *(hiệu chỉnh tránh thua ngay Đêm 1)* |
| 8 | 2 | 6 | 5 | Mở Trạm Khóa Cảng *(chuẩn `floor(N/3)`)* |
| 9 | 3 | 6 | 5 | Cho phép tối đa 2 Bản Sao Harry |
| 10 | 3 | 7 | 5 | Cho phép tối đa 2 Bản Sao Harry *(khớp `gameSimulation.ts`)* |
| 11 | 3 | 8 | 6 | Mở Trạm Trung Chuyển Nhà Tonks *(chuẩn `floor(N/3)`)* |
| 12 | 4 | 8 | 6 | **Phục Kích Kép Chặng 3 (2 mục tiêu)** |
| 13 | 4 | 9 | 6 | **Phục Kích Kép Chặng 3 (2 mục tiêu)** · MOD: 1 Trung Lập |
| 14 | 4 | 10 | 6 | **Phục Kích Kép Chặng 3** *(chuẩn `floor(N/3)`)* · MOD: 2 Trung Lập |
| 15 | 5 | 10 | 6 | **Phục Kích Kép Chặng 3** + **`2×` Bột Khói Peru** (`≥ 5 4T`) · MOD: 2 Trung Lập |

---

## 3. Tích hợp vào Production HPVN

1. Sao chép toàn bộ **29 tệp WebP** từ [`./assets/`](./assets/) vào `client/public/images/floo-games/7-potters/`.
2. Nhúng CSS [`./reference/floo-7potters.css`](./reference/floo-7potters.css) và JS [`./reference/floo-7potters.js`](./reference/floo-7potters.js), rồi gọi `window.FlooSevenPotters.setAssets({ harry: "...", ..., back: "...", table: "..." })`.
3. Mọi hành động nút bấm đi qua `data-sp-action` vào `FlooSevenPotters.handleAction(session, btnEl, ctx)`.
4. Giữ nguyên thứ tự DOM `.sp-composer` nằm **ngay dưới `.sp-hud` và phía trên lưới ghế `.sp-seats`**.

---

## 4. Checklist QA Bắt Buộc

- [ ] `.sp-composer` (Unified Command Bar có lá Tarot 3D `.sp-cmd-card` + nút `ℹ️`) nằm sát ngay trên `.sp-seats` (`composerRect.bottom <= seatsRect.top`, khe hở `<= 24px` khi đóng ngăn phụ) trên `1280px`, `820px`, `390px`, và **không còn khung chat `.sp-chat-row` / `data-sp-chat-input`** ở cả pha Ngày lẫn Bóng Ma.
- [ ] HUD chỉ có **1** chip cấu hình `⚙️ Np · K 4T` (không trùng nút `⚙️ Bàn`); Flight Track hiển thị dạng **stepper nối đường đồng**; lưới ghế đối xứng (`4p→4`, `5–6/9p→3`, `7–8/11–12p→4`, `10/13–15p→5`, mobile `390px → 2` cột) và **không lặp nhãn `"🌫️ Ẩn vai"`**.
- [ ] Chỉnh được **số người chơi (`4–15`)** và **số lượng Tử Thần Thực Tử (`1..min(5, floor((N-1)/2))`)** ngay trên ngăn 2 cột stepper `⚙️ Np · K 4T`.
- [ ] Đủ accessibility `:focus-visible` viền vàng tương phản cao, `aria-pressed` trên nút bật/tắt, `role="log" aria-live="polite"` trên `.sp-stream`, nút mobile `>= 30px`.
- [ ] `29/29` tệp WebP tải HTTP `200`, `naturalWidth > 0`, mỗi tệp `< 35 KB`.
- [ ] Kiểm định ma trận đủ `27` vai + `15` bất biến kỹ năng gốc + `300/300` ván fuzz (`4p..15p`, `CLASSIC` & `MOD_HPVN`) đạt `0` crash / `0` soft-lock / `0` `NaN`.
- [ ] `MUNDUNGUS_SWAP` và `TONKS_MORPH` (Đêm & Ngày) không bao giờ treo trận.
- [ ] `Jester` chỉ thắng khi bị Tước Đũa Ban Ngày (không thắng khi chết Đêm / bắn lén).
- [ ] `Biên Niên Sử Chiến Trường` hiển thị đầy đủ 3 phần và nút `📋 Sao chép` hoạt động.
- [ ] Kiểm tra CSS strict: `0` `!important`, `0` `infinite`, `0` `filter`/`backdrop-filter`/`mix-blend-mode`, `0` font serif (kể cả comment).
