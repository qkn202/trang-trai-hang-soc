# HANDOFF KỸ THUẬT — 🎭 Mật Hội Phù Thủy (*Đấu Trí Chân Dược*) trên Mạng Floo (HPVN)

> **Phạm vi tài liệu:** Hướng dẫn triển khai **duy nhất mini-boardgame đấu trí thuần Harry Potter (`🎭 Mật Hội Phù Thủy` / `🎭 Mật Hội Bong Bóng`)** trực tiếp trong luồng chat Mạng Floo (`hpvn-archive.net/floo`), bao gồm luật chơi, giao diện, hiệu ứng chuẩn iOS Safari 16+, kiến trúc bảo mật Firestore + Cloud Functions, thoại mẫu và bộ kiểm thử QA.

---

## 1. Tổng quan sản phẩm & Trải nghiệm trên Mạng Floo

**🎭 Mật Hội Phù Thủy (*Đấu Trí Chân Dược*)** là boardgame đấu trí ẩn danh dành cho **3–6 phù thủy** (mặc định **4 người**, hỗ trợ ghép Bot AI thông minh nếu chưa đủ người thật) chạy trực tiếp ngay trong phòng chat Mạng Floo mà không cần rời trang.

### Hai chế độ giao diện đã có prototype chạy thật 100% offline

| Chế độ | Tên hiển thị | Lệnh chat hỗ trợ | Mô tả trải nghiệm |
|---|---|---|---|
| **Bong Bóng Chat** *(khuyên dùng trên Floo)* | **🎭 Mật Hội Bong Bóng** | `/cb`, `/mathoibongbong` | Mỗi nước đi là một bong bóng chat thật khoác khung vai tạm thời trong ván, kèm ô gõ lời Bế Quan tự do, nút `🧪 Rót Chân Dược!` / `🛡️ Hóa Giải` / `✅ Tin lời` nằm ngay trong bong bóng, mộc đóng dấu trực tiếp và chế độ `👻 Bóng Ma Hogwarts` cho người bị loại. |
| **Bàn Gọn** | **⚔️ Mật Hội Phù Thủy** | `/mathoi` *(alias `/coup`)* | Một thẻ bàn đấu siêu gọn (`~245–262px` trên desktop `800px`), gồm 4 ghế nằm ngang, thanh 7 nút phép thuật 1 dòng và nhật ký diễn biến 2 dòng. |

### Tham chiếu mã nguồn prototype 100% offline trong kho mã

Toàn bộ cơ chế luật, máy trạng thái, AI đấu trí, VFX 1-nhịp chuẩn HPVNN và WebAudio SFX đã được dựng và kiểm thử thực tế tại:

- **Trang chạy thử tổng hợp:** [`docs/floo-offline/index.html`](../../floo-offline/index.html) (hướng dẫn chạy trong [`docs/floo-offline/README.md`](../../floo-offline/README.md))
- **Chế độ Mật Hội Bong Bóng:** [`docs/floo-offline/floo-coup-bubbles.js`](../../floo-offline/floo-coup-bubbles.js) (`window.FlooCoupBubbles`) & [`docs/floo-offline/floo-coup-bubbles.css`](../../floo-offline/floo-coup-bubbles.css)
- **Chế độ Bàn Gọn Mật Hội Phù Thủy:** [`docs/floo-offline/floo-coup.js`](../../floo-offline/floo-coup.js) (`window.FlooCoupGame`) & [`docs/floo-offline/floo-coup.css`](../../floo-offline/floo-coup.css)
- **Vỏ tích hợp sandbox offline:** [`docs/floo-offline/floo-offline.js`](../../floo-offline/floo-offline.js)

Chạy thử ngay tại máy (không cần internet):

```bash
python3 -m http.server 3099
# Mở trình duyệt tại: http://127.0.0.1:3099/docs/floo-offline/index.html
```

---

## 2. Luật chơi thuần Harry Potter (100% từ vựng Pháp thuật)

> **Quy tắc nội dung bắt buộc:** Toàn bộ văn bản hiển thị cho người chơi (tên game, vai trò, hành động, nút bấm, mộc đóng dấu, thoại AI, luật nhanh) phải dùng **thuần thuật ngữ Harry Potter** theo đúng bảng dưới đây.

### 2.1. Bộ bài 15 lá — 5 Vai Hogwarts (mỗi vai đúng 3 lá)

Mỗi phù thủy bắt đầu ván với **2 lá `🪄 Ẩn Danh`** (úp kín) và **`20k G`** (*Galleons trong ván*). Khi mất hết 2 lá, phù thủy hóa **`👻 Bóng Ma Hogwarts`**. Người cuối cùng còn ít nhất 1 lá `🪄 Ẩn Danh` trở thành **🏆 Quán Quân Mật Hội**.

| Mã nội bộ | Biểu tượng & Tên hiển thị | Tên ngắn | Quyền năng chủ động | Khả năng Hóa Giải |
|---|---|---|---|---|
| `goblin` | **🏦 Yêu Tinh Gringotts** | `Yêu Tinh` | **Mở Hầm Vàng** (`+30k G`) | Hóa giải **🦅 Cú Gửi Vàng** |
| `auror` | **⚡ Thần Sáng** | `Thần Sáng` | **Bùa Tịch Thu** (thu `20k G` từ 1 đối thủ) | Hóa giải **⚡ Bùa Tịch Thu** |
| `assassin` | **🐍 Tử Thần Thực Tử** | `Thực Tử` | **Lời Nguyền Hắc Ám** (`-30k G`, buộc mục tiêu hạ 1 lá) | — |
| `protector` | **🦌 Thần Hộ Mệnh** | `Hộ Mệnh` | — *(bảo vệ thụ động)* | *Expecto Patronum!* Hóa giải **🐍 Lời Nguyền Hắc Ám** |
| `diviner` | **🔮 Nhà Tiên Tri** | `Tiên Tri` | **Xoay Thời Gian** (bốc 2 lá từ bộ bài, chọn giữ đúng số lá còn sống, trả 2 lá dư) | Hóa giải **⚡ Bùa Tịch Thu** |

### 2.2. Bảng 7 Hành động phép thuật

| Mã nội bộ | Tên đầy đủ | Nhãn nút gọn | Chi phí / Nhận | Mục tiêu | Vai khai báo | Vai có thể Hóa Giải | Có thể Rót Chân Dược? |
|---|---|---|---|---|---|---|---|
| `income` | **🪙 Nhặt Sickle** | `🪙 +10k` | `+10k G` | Không | Không | Không | Không |
| `aid` | **🦅 Cú Gửi Vàng** | `🦅 Cú +20k` | `+20k G` | Không | Không | `goblin` | Không |
| `tax` | **🏦 Mở Hầm Vàng** | `🏦 Hầm +30k` | `+30k G` | Không | `goblin` | Không | Có |
| `steal` | **⚡ Bùa Tịch Thu** | `⚡ Tịch thu` | Thu tối đa `20k G` | 1 đối thủ | `auror` | `auror`, `diviner` | Có |
| `assassinate` | **🐍 Lời Nguyền Hắc Ám** | `🐍 Hắc Ám -30k` | Trả `-30k G`, mục tiêu hạ 1 lá | 1 đối thủ | `assassin` | `protector` | Có |
| `exchange` | **⏳ Xoay Thời Gian** | `⏳ Xoay TG` | Bốc 2 lá, chọn giữ | Không | `diviner` | Không | Có |
| `coup` | **💀 Avada Kedavra** | `💀 Avada -70k` | Trả `-70k G`, mục tiêu hạ ngay 1 lá | 1 đối thủ | Không | Không | Không |

> **Quy tắc bắt buộc `≥ 100k G`:** Nếu vào đầu lượt mình mà phù thủy đang giữ **`>= 100k G`** (`100.000 G`), **bắt buộc** phải thi triển **`💀 Avada Kedavra (-70k G)`**. Server phải từ chối mọi hành động khác và UI khóa toàn bộ 6 nút còn lại.

### 2.3. Từ điển thuật ngữ UI chuẩn (Bắt buộc đồng nhất)

| Khái niệm | Hiển thị chuẩn trên UI |
|---|---|
| Lá bài úp của đối thủ | `🪄 Ẩn Danh` |
| Đơn vị tiền trong ván | `G` / `Galleons` *(tách biệt với ví thật)* |
| Nút nghi ngờ / kiểm chứng lời khai | `🧪 Rót Chân Dược!` |
| Nút cản hành động bằng vai phù hợp | `🛡️ Hóa Giải (<Tên ngắn vai>)` |
| Nút chấp nhận không can thiệp | `✅ Tin lời` |
| Mộc khi kẻ khai giả bị bắt | `🧪 BẠI LỘ!` |
| Mộc khi người bị nghi có bài thật | `✨ CHÍNH CHỦ!` |
| Nhãn trêu kẻ rót nhầm Chân Dược | `🤡 UỐNG NHẦM THUỐC!` |
| Mộc khi hành động bị cản thành công | `🛡️ ĐÃ HÓA GIẢI` |
| Trạng thái người hết 2 lá | `👻 Bóng Ma Hogwarts` |
| Danh hiệu cuối ván nhiều pha Bế Quan qua mặt Chân Dược nhất | `🎭 Bậc Thầy Bế Quan` |

### 2.4. Cơ chế Bế Quan Bí Thuật, `🧪 Rót Chân Dược!` & 6 Edge Cases bắt buộc

Trong lượt của mình hoặc khi hóa giải đòn của đối thủ, phù thủy được phép dùng **Bế Quan Bí Thuật** để khai **bất kỳ vai nào** dù không cầm lá đó trên tay. Khi có người bấm **`🧪 Rót Chân Dược!`**, máy chủ kiểm tra bài thật trong kho bí mật:

1. **Hoàn tiền vs Mất tiền ở `🐍 Lời Nguyền Hắc Ám (-30k G)`:**
   - Trừ `30k G` ngay lúc tuyên bố `assassinate`.
   - Nếu đối thủ bấm `🧪 Rót Chân Dược!` và người khai **không có `🐍 Tử Thần Thực Tử`** → hành động bị hủy, người khai hạ 1 lá và **được hoàn lại `30k G`**.
   - Nếu mục tiêu dùng `🦌 Thần Hộ Mệnh` hóa giải thành công (không bị Chân Dược vạch trần) → hành động bị hóa giải nhưng **`30k G` vẫn bị trừ** (không hoàn).
2. **Mục tiêu còn đúng 1 lá giả danh `🦌 Thần Hộ Mệnh` và bị `🧪 BẠI LỘ!`:**
   - Mục tiêu hạ ngay lá cuối cùng vì thua Chân Dược → hóa `👻 Bóng Ma Hogwarts` ngay lập tức.
   - Khi chuyển sang thực thi `Lời Nguyền Hắc Ám`, hệ thống kiểm tra `!isAlive(target)` → bỏ qua đòn hạ lá thứ 2 và chuyển lượt sạch sẽ, **tuyệt đối không treo game** chờ nạn nhân đã bị loại chọn lá.
   - Nếu mục tiêu vốn có **2 lá** và thua Chân Dược khi giả danh `Thần Hộ Mệnh`: chọn hạ 1 lá vì bại lộ, sau đó Lời Nguyền Hắc Ám tự động hạ nốt lá duy nhất còn lại → hóa Bóng Ma ngay (1 pha hạ kép đúng luật).
3. **Chứng minh `✨ CHÍNH CHỦ!` và tráo bài mới:**
   - Nếu người bị nghi **thật sự cầm lá đã khai**: kẻ rót thuốc hạ 1 lá + đóng nhãn `🤡 UỐNG NHẦM THUỐC!`.
   - Người vừa chứng minh trả đúng lá đó vào `deck`, **xào lại `deck`**, và rút 1 lá mới về cùng vị trí để danh tính tiếp tục được giấu kín.
   - Nếu hành động ban đầu vốn có thể bị hóa giải (`⚡ Bùa Tịch Thu` hoặc `🐍 Lời Nguyền Hắc Ám`) và mục tiêu vẫn còn sống sau khi hạ lá → chuyển tiếp vào `block_window` cho mục tiêu có quyền `🛡️ Hóa Giải` (không mở lại `challenge_action` lần thứ 2).
4. **Tự động hạ lá khi chỉ còn 1 lá `🪄 Ẩn Danh`:**
   - Nếu nạn nhân chỉ còn đúng 1 lá chưa lật, máy chủ lật luôn lá cuối cùng (không vào pha `choose_lose`) để ván đấu nhanh gọn và tránh thừa một vòng chờ AFK.
5. **Bùa Tịch Thu khi mục tiêu có dưới `20k G`:**
   - Chỉ thu đúng `Math.min(20000, target.coins)` (`0 G` hoặc `10k G`), không bao giờ làm âm tiền.
6. **Bất biến 15 lá ở `⏳ Xoay Thời Gian`:**
   - Rút `take = Math.min(2, deck.length)` lá (thường là 2 lá), ghép với `keepCount` lá còn ẩn trên tay (`1` hoặc `2` lá) thành `pool` (`3` hoặc `4` lá).
   - Người chơi chọn đúng `keepCount` chỉ số duy nhất hợp lệ; `2` lá không chọn được đẩy lại vào `deck` và xào ngẫu nhiên. Tổng số lá (`deck.length + tổng lá trên tay mọi người`) **luôn đúng 15 lá (3 lá mỗi vai)**.

### 2.5. Kinh tế Galleons, Danh hiệu & Bùa phạt vui

- **Galleons trong ván:** Khởi điểm `20k G` mỗi người, chỉ dùng bên trong bàn đấu để đảm bảo công bằng.
- **Thưởng thắng cuộc (ví thật HPVN):**
  - Mặc định theo prototype: cộng **`+150.000 Gals`** cho **🏆 Quán Quân Mật Hội** (hoặc tuỳ chọn mô hình pot cược đầu vào `entryFee × số người` trừ lúc vào bàn, trả toàn bộ pot cho người thắng — quyết định bằng cấu hình server).
  - Bắt buộc ghi cờ `rewardPaid: true` trong cùng Transaction để chống cộng tiền 2 lần.
- **Bóng Ma & Bùa phạt vui:**
  - Người bị loại hóa **`👻 Bóng Ma Hogwarts`** (được phép thả bong bóng trêu chọc trên luồng ván đấu).
  - Cuối ván, những người bại trận có thể nhận bùa troll ngắn **`5 phút`** nếu gắn sẵn hệ thống bùa của Mạng Floo.
  - Người có số lần Bế Quan qua mặt Chân Dược thành công cao nhất (`>= 1` lần) nhận huy hiệu **`🎭 Bậc Thầy Bế Quan`** hiển thị trong bong bóng tổng kết ván.

---

## 3. Thiết kế giao diện «Mật Hội Bong Bóng» & Chuẩn hiệu năng iOS Safari 16+

### 3.1. Kiến trúc 3 tầng gọn nhẹ (Chat-Native UI)

Toàn bộ giao diện gói trong một khung `.cb-shell` thả trực tiếp vào luồng chat hoặc tab game, đảm bảo **0px tràn ngang** ở cả desktop (`800px`) lẫn iPhone (`390px`):

1. **Thanh HUD ghim mỏng trên cùng (`.cb-hud`, ~52–87px trên desktop):**
   - Hàng tiêu đề mảnh: `🎭 Mật Hội Bong Bóng · Vòng X · Y lá` + 4 nút gọn `🔊`/`🔇`, `🤖 AI`/`👥 Đổi vai` (nếu có chế độ bot/thử nghiệm), `📖 Luật`, `🔄`.
   - Dải 4 ghế ngang (`grid-template-columns: repeat(4, minmax(0, 1fr))` trên desktop, `2×2` dưới `<= 520px`): mỗi ghế hiển thị chấm lượt vàng phát sáng, biểu tượng trạng thái (`👻`/`🏆`/`🎭`/`🧪`), tên, số `🪙 20k` (nền đỏ khi `>= 100k G`), và **2 lá bài mini đặt ngay trong ghế** — chính chủ thấy thẳng 2 vai thật có màu ngọc + tooltip quyền năng; đối thủ chỉ hiện `🪄` (ẩn) hoặc `✕<icon>` gạch ngang (đã hạ). Không tạo hộp bài bí mật trùng lặp!
   - Nhãn nổi cộng/trừ Galleons (`+30k`, `-30k`, `+150k`) bay lên trên góc ghế khi đổi tiền.
2. **Luồng bong bóng chat mang khung vai tạm thời (`.cb-stream-wrap`):**
   - Hiển thị mặc định **4 bong bóng gần nhất** (kèm nút `Xem thêm N bong bóng cũ` mở tới 10 tin) để không kéo dài trang chat.
   - Tin của chính mình căn phải (`.cb-row.is-self`), tin đối thủ căn trái (`.cb-row.is-other`), thông báo hệ thống căn giữa (`.cb-row.is-system`).
   - **7 khung vai tạm thời bằng thuần CSS** (chỉ áp dụng cho bong bóng bên trong ván đấu):
     - `frame-goblin`: Vàng đồng Gringotts (`🏦 Khai Yêu Tinh`)
     - `frame-auror`: Lam saphia sấm sét (`⚡ Khai Thần Sáng`)
     - `frame-assassin`: Đỏ thẫm hắc ám (`🐍 Khai Thực Tử`)
     - `frame-protector`: Lục bảo Hộ Mệnh (`🦌 Khai Hộ Mệnh`)
     - `frame-diviner`: Tím thạch anh Tiên Tri (`🔮 Khai Tiên Tri`)
     - `frame-coup`: Đỏ-vàng hoàng gia (`💀 Avada Kedavra`)
     - `frame-ghost`: Xám bạc mờ nét đứt, chữ nghiêng (`👻 Bóng Ma Hogwarts`)
   - **Tương tác trực tiếp bên trong bong bóng đang mở:** hàng nút `🧪 Rót Chân Dược!`, `🛡️ Hóa Giải (<vai>)`, `✅ Tin lời` đặt ngay chân bong bóng vừa khai.
   - **Mộc đóng dấu trực tiếp trên đầu bong bóng (không đè chữ):**
     - `🧪 BẠI LỘ!` — chuyển nền sang vết nứt tối, đóng mộc xoay góc (`hpvn-lg-cb-stamp`, `1 forwards`) + rung 2 nhịp (`hpvn-lg-cb-shake`, `2 forwards`).
     - `✨ CHÍNH CHỦ!` — lóe hào quang vàng (`hpvn-lg-cb-flash`, `2 forwards`) + gắn huy hiệu `🤡 UỐNG NHẦM THUỐC: <tên> (-1 lá)`.
     - `🛡️ ĐÃ HÓA GIẢI` — đóng mộc tím bạc khi bùa bị hóa giải.
3. **Thanh hành động dưới đáy (`.cb-composer`):**
   - Khi tới lượt: 1 ô nhập câu thoại Bế Quan (`maxlength="110"`, giữ nguyên nháp khi mở bước chọn mục tiêu) + 1 hàng 7 nút phép thuật gọn (`🪙 +10k`, `🦅 Cú +20k`, `🏦 Hầm +30k`, `⚡ Tịch thu`, `🐍 Hắc Ám -30k`, `⏳ Xoay TG`, `💀 Avada -70k`), chấm xanh lục trên các vai chính chủ.
   - Khi đang chờ phản hồi trên bong bóng: 1 dòng nhắc ngắn `👆 Bấm 🧪 Rót Chân Dược!, 🛡️ Hóa Giải hoặc ✅ Tin lời ngay trong bong bóng đang sáng phía trên!`.
   - Khi ở pha `choose_lose` / `exchange`: đổi thành các nút chọn lá bài gọn 1 hàng.
   - Khi đã hóa **`👻 Bóng Ma Hogwarts`**: hiện ô nhập `👻 Bạn đã hóa Bóng Ma Hogwarts — nhắn trêu Đại Sảnh...` + nút `👻 Gửi`.

### 3.2. Quy chuẩn hiệu năng CSS HPVNN (iOS Safari 16+ — Bắt buộc)

Mọi hiệu ứng của trò chơi phải tuân thủ tuyệt đối 7 ràng buộc hiệu năng của Mạng Floo:

1. **Tiền tố & thuộc tính GPU:** Toàn bộ `@keyframes` bắt đầu bằng `hpvn-lg-` (ví dụ `hpvn-lg-cb-in`, `hpvn-lg-cb-stamp`, `hpvn-lg-cb-shake`, `hpvn-lg-cb-flash`, `hpvn-lg-cb-float`, `hpvn-lg-cb-sparkle`) và **chỉ hoạt ảnh `opacity` & `transform`**. Cấm hoạt ảnh `box-shadow`, `background-position`, `width/height`, màu.
2. **Hữu hạn tuyệt đối:** Chỉ dùng `1 forwards` hoặc `2 forwards`. **Cấm tuyệt đối từ khóa `infinite`**.
3. **Tôn trọng giảm chuyển động:** Mọi khai báo `animation:` nằm trong `@media (prefers-reduced-motion: no-preference) { ... }`. Ở trạng thái tĩnh, giao diện vẫn phải đẹp và rõ ràng.
4. **Cấm thuộc tính gây tụt FPS trên iPhone:** **0 `!important`**, **0 `filter`**, **0 `backdrop-filter`**, **0 `mix-blend-mode`**, **0 `<canvas>`**, **0 `<video>` / GIF / Lottie**.
5. **Tạm dừng ngoài màn hình:** Tận dụng bộ quan sát `IntersectionObserver` gắn `[data-offscreen]` sẵn có của Mạng Floo để đặt `animation-play-state: paused;` cho mọi lớp động bên trong bàn đấu.
6. **Không phát lại hiệu ứng cũ khi bấm UI phụ:** Khi người chơi bấm `📖 Luật`, `🔊/🔇` hoặc `Xem thêm`, xóa sạch cờ tạm (`isNew`, `justStamped`, `lastDeltaBySeat`) trước khi render lại.
7. **Phông chữ & tài nguyên:** Dùng duy nhất họ chữ **`Be Vietnam Pro`** (không dùng font serif), **0 URL ngoài (`https?://`)**, trang trí góc bàn bằng SVG nội tuyến thuần (không nhúng ảnh nặng).

### 3.3. Âm thanh WebAudio tự tổng hợp (0 tệp MP3 ngoài)

- Dùng `window.AudioContext || window.webkitAudioContext` khởi tạo lười **chỉ bên trong click handler của người dùng** (tuân thủ chính sách autoplay của Safari iOS & Chrome), bọc toàn bộ trong `try { ... } catch (_) {}`.
- Nút **`🔊`/`🔇`** đặt ngay thanh HUD (mặc định bật), lưu trạng thái theo phiên/local preference.
- 8 âm sắc ngắn nhẹ (`gain 0.03–0.07`, thời lượng `55–340ms`): `click` (chạm nút), `coin` (cộng/trừ Galleons), `block` (hóa giải), `truth` (chính chủ), `bluff` (Chân Dược bại lộ), `impact` (hạ lá / Avada Kedavra), `ghost` (Bóng Ma nhắn), `win` (khải hoàn 4 nốt).

---

## 4. Kiến trúc Backend, Bảo mật & Chống Gian Lận (Firestore + Cloud Functions)

> **Cảnh báo bảo mật cốt lõi:** Trong bản chạy thử offline (`docs/floo-offline/`), toàn bộ bài nằm ở trình duyệt để test nhanh. **Khi lên production HPVN, tuyệt đối KHÔNG đưa `deck` hay lá bài ẩn của đối thủ vào document public của bàn đấu**, nếu không người chơi chỉ cần mở DevTools → Network là thấy sạch bài cả phòng!

### 4.1. Mô hình dữ liệu 3 Collection Firestore (Zero-Leak)

| Collection / Document | Quyền đọc Client | Quyền ghi Client | Dữ liệu lưu trữ |
|---|---|---|---|
| `flooMatHoiSecrets/{tableId}` | **Cấm hoàn toàn (`false`)** | **Cấm (`false`)** | `deck: RoleId[]`, `hands: { [uid]: { role, revealed }[] }`, `exchangePool: RoleId[]`, `actionWasBluff: boolean`, `blockWasBluff: boolean`, `bluffCounts: { [uid]: number }`. Chỉ Cloud Functions Admin SDK được đọc/ghi. |
| `flooMatHoiHands/{tableId}_{uid}` | **Chỉ chính chủ (`auth.uid == uid`)** | **Cấm (`false`)** | `tableId`, `uid`, `cards: { role, revealed }[]`, `exchangePool: RoleId[]` *(chỉ populated khi `uid` đang ở pha `exchange`, xóa trống ngay sau khi chọn xong)*. |
| `flooMatHoiTables/{tableId}` | **Thành viên đăng nhập (`auth != null`)** | **Cấm (`false`)** | `version`, `status`, `round`, `turnIdx`, `phase`, `phaseDeadlineAt`, `deckCount`, `seats: [{ uid, name, icon, house, isBot, coins, aliveCount, revealedRoles: RoleId[] }]`, `pending` *(chỉ metadata công khai: `actorId`, `actionId`, `claimRole`, `targetId`, `blockerId`, `blockRole`, `awaitingIds`, `bubbleId`)*, `bubbles[]`, `winnerId`, `bluffKingId`, `rewardPaid`. |

#### Firestore Security Rules đề xuất

```rules
match /flooMatHoiSecrets/{tableId} {
  allow read, write: if false;
}

match /flooMatHoiHands/{handDocId} {
  allow read: if request.auth != null && resource.data.uid == request.auth.uid;
  allow write: if false;
}

match /flooMatHoiTables/{tableId} {
  allow read: if request.auth != null;
  allow write: if false;
}
```

### 4.2. Máy trạng thái 7 pha chuẩn xác (Server Authoritative)

Trên môi trường nhiều người chơi thật (realtime), tách rõ cửa sổ **`challenge_action`** và **`block_window`** để tránh xung đột khi một người bấm `🧪 Rót Chân Dược!` đúng mili-giây người khác bấm `🛡️ Hóa Giải`:

```mermaid
flowchart TD
    A["action (Lượt phù thủy hiện tại)"] -->|"income (+10k)"| NEXT["advanceTurn -> action"]
    A -->|"coup (-70k)"| LOSE["choose_lose (Nạn nhân chọn hạ lá)"]
    A -->|"aid (+20k)"| BLK["block_window (Cửa sổ Hóa Giải)"]
    A -->|"tax / steal / assassinate / exchange"| CH1["challenge_action (Cửa sổ Rót Chân Dược)"]

    CH1 -->|"Tất cả Tin lời · không hóa giải được"| RES["resolveAction"]
    CH1 -->|"Tất cả Tin lời · hóa giải được"| BLK
    CH1 -->|"Rót Chân Dược → BẠI LỘ"| LOSE
    CH1 -->|"Rót Chân Dược → CHÍNH CHỦ"| LOSE

    BLK -->|"Tất cả Tin lời"| RES
    BLK -->|"Có người khai Hóa Giải"| CH2["challenge_block (Rót Chân Dược vào lá Hóa Giải)"]

    CH2 -->|"Tất cả Tin lời → ĐÃ HÓA GIẢI"| NEXT
    CH2 -->|"Rót Chân Dược → CHÍNH CHỦ"| LOSE
    CH2 -->|"Rót Chân Dược → BẠI LỘ"| LOSE

    RES -->|"exchange (Nhà Tiên Tri)"| EX["exchange (Chọn giữ lá từ pool)"]
    RES -->|"assassinate"| LOSE
    RES -->|"aid / tax / steal"| NEXT

    EX --> NEXT
    LOSE -->|"Chỉ còn 1 người sống"| FIN["finished (Trả thưởng +150k Gals & Bậc Thầy Bế Quan)"]
    LOSE -->|"Còn >= 2 người · có afterLose"| RES
    LOSE -->|"Còn >= 2 người · vào block_window"| BLK
    LOSE -->|"Còn >= 2 người · hết lượt"| NEXT
```

> **Ghi chú đồng bộ với prototype:** Ở prototype 1 người + AI (`floo-coup-bubbles.js`), `challenge_action` và `block_window` được hiển thị chung trong một pha `react_action` (nút `🧪 Rót Chân Dược!`, `🛡️ Hóa Giải`, `✅ Tin lời` nằm cùng hàng trong bong bóng) để người chơi thao tác trong 1 chạm. Trên production multiplayer, server vẫn có thể giữ UX 1 chạm đó nếu khóa bằng Transaction (ai bấm trước thắng) HOẶC chạy tuần tự 7 pha như sơ đồ trên để chặt chẽ tuyệt đối theo luật gốc.

### 4.3. Danh sách Cloud Functions / API Endpoints (Transaction nguyên tử)

Mọi endpoint đều yêu cầu xác thực HPVN (`context.auth.uid`), chạy bên trong `db.runTransaction(...)` và tăng `version` để chống double-click:

| Endpoint | Tham số đầu vào | Nghiệp vụ chính phía Server |
|---|---|---|
| `matHoiCreateTable` | `{ channelId, maxPlayers (3..6), entryFee?, fillBots }` | Tạo bàn ở trạng thái `waiting` (hoặc `active` ngay nếu chọn chơi ngay với Bot AI), gắn tin nhắn `kind: "mat_hoi"` vào phòng Floo. |
| `matHoiJoinOrStart` | `{ tableId, mode: "join" \| "start" }` | Thêm người vào ghế (khấu trừ `entryFee` nếu bật cược). Khi đủ người hoặc chủ bàn bấm Bắt đầu: ghép thêm Bot AI nếu cần, xào `15` lá bài, ghi `flooMatHoiSecrets`, `flooMatHoiHands/{tableId}_{uid}` riêng từng người, và khởi tạo `flooMatHoiTables` ở pha `action`. |
| `matHoiDeclareAction` | `{ tableId, actionId, targetUid?, customLine? }` | Kiểm tra đúng lượt (`turnIdx`), đúng pha `action`, bắt buộc `coup` nếu `coins >= 100000`, đủ tiền trả phí (`30k`/`70k`). Lọc kiểm duyệt ngôn từ + cắt `110` ký tự cho `customLine`, tạo bong bóng mới, ghi `actionWasBluff` vào `Secrets`, đặt `phaseDeadlineAt = now + 15000`. |
| `matHoiRespondChallenge` | `{ tableId, challenge: boolean }` | Hợp lệ ở `challenge_action` và `challenge_block`. Nếu `challenge === false`: loại `uid` khỏi `awaitingIds` (rỗng thì sang bước kế). Nếu `challenge === true`: đối chiếu `Secrets`, đóng mộc `✨ CHÍNH CHỦ!` (tráo lá mới + ghi `flooMatHoiHands` mới cho chủ bài) hoặc `🧪 BẠI LỘ!` (hoàn `30k` nếu là `assassinate`), đưa nạn nhân vào `choose_lose` (hoặc hạ luôn nếu chỉ còn 1 lá). |
| `matHoiRespondBlock` | `{ tableId, blockRole: RoleId \| null }` | Hợp lệ ở `block_window` cho các `uid` trong `blockerPoolIds`. Nếu chọn vai hợp lệ: tạo bong bóng Hóa Giải mới, lưu `blockWasBluff` trong `Secrets`, chuyển sang `challenge_block`. |
| `matHoiChooseLoseCard` | `{ tableId, cardIndex }` | Chỉ `victimId` được gọi ở `choose_lose`. Lật lá hợp lệ, công khai vào `revealedRoles[]` của public table, cập nhật `flooMatHoiHands`, kiểm tra điều kiện thắng và thực thi `afterLose`. |
| `matHoiChooseExchange` | `{ tableId, keptIndices: number[] }` | Chỉ `actorId` được gọi ở `exchange`. Kiểm tra `keptIndices.length === aliveCount` và không trùng chỉ số, cập nhật bài mới trong `Secrets` & `Hands`, xóa `exchangePool`, trả 2 lá dư về `deck` và xào lại. |
| `matHoiSendGhostQuip` | `{ tableId, text }` | Chỉ cho phép `uid` đã có `aliveCount === 0` (`👻 Bóng Ma Hogwarts`), rate-limit `1` tin / `5` giây, qua bộ lọc kiểm duyệt và đẩy bong bóng `frame-ghost`. |
| `matHoiResolveTimeout` | `{ tableId }` | Endpoint an toàn cho mọi thành viên hoặc Cloud Task gọi khi `Date.now() > phaseDeadlineAt + 1000` (xem mục 4.4). |

### 4.4. Cơ chế Timeout chống AFK (15–20 giây/pha) & Chống gian lận

- **Thời hạn mỗi pha (`phaseDeadlineAt`):**
  - `action` và `exchange`: **`20 giây`**.
  - `challenge_action`, `block_window`, `challenge_block`, `choose_lose`: **`15 giây`**.
- **Hành vi tự động khi hết giờ (chạy trong Transaction sau kiểm tra `now >= phaseDeadlineAt`):**
  - Quá giờ ở `action`: tự động thi triển `🪙 Nhặt Sickle (+10k G)`; nếu đang có `>= 100k G` thì tự động `💀 Avada Kedavra (-70k G)` vào đối thủ đang sống có nhiều lá/nhiều vàng nhất.
  - Quá giờ ở `challenge_action`, `block_window`, `challenge_block`: toàn bộ `awaitingIds` chưa phản hồi mặc định **`✅ Tin lời`** → tự tiến sang pha tiếp theo.
  - Quá giờ ở `choose_lose`: tự động hạ lá đầu tiên còn ẩn của nạn nhân.
  - Quá giờ ở `exchange`: giữ nguyên các lá ban đầu trên tay, trả 2 lá vừa bốc về `deck` và xào lại.
- **Anti-cheat & Idempotency:**
  - **Không tin dữ liệu client:** client chỉ gửi `actionId`, `targetUid`, `blockRole`, `cardIndex`, `keptIndices`, `customLine`; toàn bộ tính tiền, kiểm tra vai thật, đếm `bluffCounts` (cho `🎭 Bậc Thầy Bế Quan`) đều tính từ `flooMatHoiSecrets`.
  - **Trả thưởng đúng 1 lần:** trong Transaction chuyển sang `finished`, bắt buộc kiểm tra `if (!table.rewardPaid)` rồi đồng thời đặt `rewardPaid: true` và cộng `+150.000 Gals` (cùng ghi sổ lịch sử Gringotts nếu có).
  - **Làm sạch chuỗi thoại người dùng:** lọc từ cấm server-side, cắt tối đa `110` ký tự, luôn thoát HTML (`escapeHtml`) trước khi hiển thị ở client.

---

## 5. Kho câu thoại Bế Quan mẫu (thuần Harry Potter)

Dùng làm thoại mặc định khi người chơi bỏ trống ô nhập **`"Gõ lời Bế Quan đánh lừa Đại Sảnh (bỏ trống sẽ dùng thoại mẫu)..."`** hoặc cho Bot AI:

| Tình huống | Câu thoại mẫu |
|---|---|
| **🪙 Nhặt Sickle (+10k)** | *"Nhặt nhẹ 10k Sickle ghé quán Ba Cây Chổi làm ly Bia Bơ đã 🍺"* / *"Gom 10k Galleons an toàn trước, không bùa nào hóa giải nổi!"* |
| **🦅 Cú Gửi Vàng (+20k)** | *"Cú Hedwig vừa mang 20k Galleons tới — có Yêu Tinh Gringotts nào cản đường không 👀"* / *"Gọi Cú Gửi Vàng +20k G nào, hứa lát nữa không niệm Bùa Tịch Thu ai đâu!"* |
| **🏦 Mở Hầm Vàng (+30k)** | *"Chìa khóa hầm 713 chính chủ nha! Mở Hầm Vàng lấy nhẹ +30k G!"* / *"Yêu Tinh Gringotts mở sổ kho bạc đây, ai dám rót 3 giọt Chân Dược thì cứ tự nhiên 😏"* / *"Bế Quan Bí Thuật vững như tường Hogwarts — rút +30k Galleons nhẹ nhàng!"* |
| **⚡ Bùa Tịch Thu (20k)** | *"Accio túi Galleons nào! Thần Sáng tịch thu tạm 20k G của {target} ⚡"* / *"Kiểm tra đồ hắc ám theo lệnh Bộ Pháp Thuật — thu giữ 20k G của {target}!"* |
| **🐍 Lời Nguyền Hắc Ám (-30k)** | *"Morsmordre! Chi 30k G triệu hồi Tử Thần Thực Tử nhắm thẳng vào {target} 🐍"* / *"Đêm nay {target} có triệu hồi nổi Thần Hộ Mệnh không đây? 👀"* |
| **⏳ Xoay Thời Gian** | *"Vặn Xoay Thời Gian thấy trước kết quả rồi — đổi 2 lá bài mới ngay ⏳"* / *"Quả cầu pha lê Tháp Tiên Tri hé lộ điềm lành, cho ta đổi 2 lá nào 🔮"* |
| **💀 Avada Kedavra (-70k)** | *"Đủ 70k Galleons rồi — Avada Kedavra thẳng tay vào {target}, không bùa nào hóa giải nổi! 💀"* / *"Tia chớp lục giáng thẳng xuống {target} — hết đường cứu vãn!"* |
| **🛡️ Hóa Giải — Yêu Tinh** | *"Khoan đã! Yêu Tinh Gringotts khóa hầm đây, hóa giải Cú Gửi Vàng ngay 🏦"* |
| **🛡️ Hóa Giải — Thần Sáng** | *"Protego! Dám niệm Bùa Tịch Thu trước mặt Thần Sáng hả? Hóa giải luôn ⚡"* |
| **🛡️ Hóa Giải — Nhà Tiên Tri** | *"Vặn Xoay Thời Gian thấy trước ý đồ từ 3 bước rồi — hóa giải Bùa Tịch Thu luôn 🔮"* |
| **🛡️ Hóa Giải — Thần Hộ Mệnh** | *"🦌 Expecto Patronum! Thần Hộ Mệnh tỏa sáng hóa giải Lời Nguyền Hắc Ám!"* |
| **👻 Bóng Ma Hogwarts** | *"Lơ lửng trên trần Đại Sảnh cùng Nick Suýt Mất Đầu xem đấu trí cười xỉu 👻😂"* / *"Rót 3 giọt Chân Dược của thầy Snape đi mọi người, pha đó mùi Bế Quan nồng nặc luôn 👻"* |

---

## 6. Checklist nghiệm thu QA (12 Test Case bắt buộc)

| # | Hạng mục | Kịch bản kiểm thử | Kết quả đạt yêu cầu |
|---|---|---|---|
| **TC-01** | Khởi tạo & Bộ bài 15 lá | Mở bàn 4 người bằng `/cb` và `/mathoi`. | Mỗi người nhận `20k G`, `2` lá ẩn; tổng `deck + tay 4 người = 15` lá (đúng 3 lá mỗi vai). |
| **TC-02** | Bắt buộc Avada Kedavra `≥ 100k G` | Tích lũy tới `100k G` (hoặc `110k G`) rồi thử bấm 6 hành động khác. | Toàn bộ 6 nút khác bị vô hiệu hóa trên UI và bị server từ chối; chỉ `💀 Avada -70k` được chấp nhận. |
| **TC-03** | Bế Quan qua mặt Chân Dược | Khai vai không có trên tay, cả bàn bấm `✅ Tin lời`. | Hành động thực thi thành công, `bluffCounts[uid]` tăng `+1`; người cao nhất cuối ván được vinh danh `🎭 Bậc Thầy Bế Quan`. |
| **TC-04** | `🧪 Rót Chân Dược!` → `🧪 BẠI LỘ!` + hoàn 30k | Khai giả `🐍 Lời Nguyền Hắc Ám (-30k)` rồi bị đối thủ rót Chân Dược. | Bong bóng đóng mộc `🧪 BẠI LỘ!` + lắc 2 nhịp, hoàn lại `30k G` cho kẻ khai, hủy đòn, kẻ khai hạ 1 lá. |
| **TC-05** | `🧪 Rót Chân Dược!` → `✨ CHÍNH CHỦ!` + tráo lá | Khai thật vai đang cầm, bị đối thủ rót Chân Dược. | Bong bóng lóe `✨ CHÍNH CHỦ!` + gắn `🤡 UỐNG NHẦM THUỐC: <tên>`, kẻ rót thuốc hạ 1 lá, chủ bài đổi sang 1 lá mới từ `deck` (vẫn đủ 15 lá). |
| **TC-06** | `Lời Nguyền Hắc Ám` bị `🦌 Thần Hộ Mệnh` hóa giải | Tuyên bố `🐍 Lời Nguyền Hắc Ám (-30k)`, mục tiêu bấm `🛡️ Hóa Giải (🦌 Hộ Mệnh)` và người đánh bấm `✅ Tin lời`. | Bong bóng gốc đóng mộc `🛡️ ĐÃ HÓA GIẢI`, mục tiêu không mất lá, và **`30k G` KHÔNG được hoàn lại**. |
| **TC-07** | Edge case 1 lá giả danh `Thần Hộ Mệnh` bị bại lộ | Mục tiêu chỉ còn đúng 1 lá (không phải `protector`) bấm `🛡️ Hóa Giải (🦌 Hộ Mệnh)`, bị rót Chân Dược. | Mục tiêu tự động hạ lá cuối → hóa `👻 Bóng Ma Hogwarts` ngay lập tức, không hỏi hạ lá thứ 2, ván chuyển lượt mượt. |
| **TC-08** | `⏳ Xoay Thời Gian` | Dùng `⏳ Xoay Thời Gian` khi còn 2 lá và khi còn 1 lá. | Chỉ hiện 3 hoặc 4 lá cho riêng chính chủ, chỉ cho xác nhận khi chọn đúng `keepCount`, trả đúng 2 lá về `deck` và xào lại. |
| **TC-09** | **Bảo mật Network / DevTools** | Trong lúc chơi mở Network / Firestore listener kiểm tra dữ liệu tải về client. | `flooMatHoiTables/{tableId}` tuyệt đối không chứa vai của lá `🪄 Ẩn Danh` đối thủ; đọc trực tiếp `flooMatHoiSecrets` hay `flooMatHoiHands` của người khác nhận lỗi `PERMISSION_DENIED`. |
| **TC-10** | **AFK Timeout & Chống Race Condition** | Để hết `15–20s` ở từng pha; 2 client bấm `🧪 Rót Chân Dược!` cùng lúc; bấm nhanh nhiều lần nút thắng cuối. | Hết giờ tự xử lý không treo bàn; Transaction chỉ nhận đúng 1 phản hồi đầu tiên; thưởng `+150.000 Gals` chỉ cộng đúng 1 lần (`rewardPaid: true`). |
| **TC-11** | Kiểm duyệt thoại & `👻 Bóng Ma Hogwarts` | Gõ `<img src=x onerror=alert(1)>` và chuỗi dài `> 110` ký tự vào ô thoại Bế Quan và ô thoại Bóng Ma. | Chuỗi được thoát HTML an toàn (0 XSS), cắt gọn `<= 110` ký tự; Bóng Ma chỉ chat được bong bóng `frame-ghost`, không thể hành động/rót thuốc. |
| **TC-12** | **iOS Safari 16+, Mobile `390px` & Âm thanh** | Mở trên iPhone / viewport `390px` ở cả Nền Sáng & Nền Tối; bật *Giảm chuyển động*; bấm `🔊`/`🔇`. | `0px` tràn ngang, `0` lỗi console; mọi `@keyframes` có tiền tố `hpvn-lg-*`, `0 infinite`, `0 !important`, `0 filter/backdrop-filter/mix-blend-mode`; tắt chuyển động vẫn đẹp; WebAudio không lỗi khi bấm tắt/bật. |
