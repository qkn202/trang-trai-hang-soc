# HANDOFF KỸ THUẬT — 🎭 Mật Hội Phù Thủy (*Đấu Trí Chân Dược · Full Đồ Họa Tarot Style A*) trên Mạng Floo (HPVN)

> [!CAUTION]
> **YÊU CẦU TRIỂN KHAI BẮT BUỘC (ĐỌC TRƯỚC KHI CODE):**
> 1. **LÀM ĐÚNG 100% THEO FILE HANDOFF NÀY.**
> 2. **TUYỆT ĐỐI KHÔNG TỰ Ý SỬA ĐỔI BẤT KỲ ĐIỀU GÌ VỀ GAMEPLAY** — bao gồm: luật chơi, số lá bài (`15` lá), danh sách `5` vai, `7` hành động, toàn bộ thông số Galleons (`20k / 10k / 20k / 30k / 20k / 30k / 70k / bắt buộc Avada ở 100k`), `6` edge cases, thứ tự pha, điều kiện thắng/thua, thưởng `+150.000 Gals`, bùa troll `5 phút`, danh hiệu `🎭 Bậc Thầy Bế Quan`, chế độ `👻 Bóng Ma Hogwarts` và từ vựng thuần Harry Potter.
> 3. **KHÔNG thêm vai mới, KHÔNG bớt hành động, KHÔNG tự ý "cân bằng lại" tiền/lượt, KHÔNG đổi ngược tên về Coup gốc** (*Duke, Assassin, Captain, Ambassador, Contessa, Challenge, Coup*).
> 4. Nếu gặp vướng mắc kỹ thuật ở hạ tầng HPVN cần thay đổi bất kỳ chi tiết nào liên quan đến gameplay hoặc hiển thị, **bắt buộc báo lại chủ sản phẩm duyệt trước khi sửa**.

---

## 0. Hợp Đồng Đóng Băng Gameplay (Frozen Gameplay Contract)

Bảng dưới đây là **ranh giới bất biến**. Đội dev triển khai lên HPVN chỉ được phép **chuyển ngữ hạ tầng** (gắn Firestore/Cloud Functions, auth HPVN, đường dẫn ảnh, hệ thống ví/bùa thật) — **cấm thay đổi mọi quy tắc trong bảng này**:

| Hạng mục đóng băng | Quy chuẩn bắt buộc (KHÔNG SỬA) |
|---|---|
| **Bộ bài & số lượng** | Đúng **15 lá** gồm **5 vai × 3 lá mỗi vai** (`goblin`, `auror`, `assassin`, `protector`, `diviner`). Bất biến `deck.length + tổng lá trên tay mọi ghế === 15` ở mọi thời điểm. |
| **Số người chơi** | **3–6 phù thủy** (mặc định **4 người**, ghép Bot AI thông minh khi thiếu người thật). Mỗi người bắt đầu với **2 lá `🪄 Ẩn Danh`** và **`20k G`** trong ván. |
| **7 Hành động & Chi phí** | `income` (`+10k`), `aid` (`+20k`, `goblin` cản), `tax` (`+30k`, khai `goblin`), `steal` (thu tối đa `20k`, khai `auror`, `auror`/`diviner` cản), `assassinate` (`-30k`, khai `assassin`, `protector` cản), `exchange` (bốc 2 chọn giữ, khai `diviner`), `coup` (`-70k`, không cản được). |
| **Luật ép `≥ 100k G`** | Đầu lượt đang giữ **`>= 100k G`** → **bắt buộc** thi triển **`💀 Avada Kedavra (-70k G)`**; khóa toàn bộ 6 hành động còn lại ở cả client và server. |
| **6 Edge Cases bắt buộc** | Giữ nguyên 100% đúng theo **Mục 2.4** (đặc biệt: hoàn `30k` khi `assassinate` bại lộ vs **không hoàn** khi bị `Thần Hộ Mệnh` hóa giải; 1 lá giả danh Hộ Mệnh thua Chân Dược không treo game; `✨ CHÍNH CHỦ!` tráo lá mới về `deck`). |
| **Lời Bế Quan & Bóng Ma** | Cho phép gõ câu thoại Bế Quan tối đa `110` ký tự trước khi chọn phép; người mất hết 2 lá hóa **`👻 Bóng Ma Hogwarts`** (chỉ được nhắn trêu, không can thiệp lượt/phiếu). |
| **Thưởng, Phạt & Danh hiệu** | Quán Quân nhận **`+150.000 Gals`** đúng 1 lần (`rewardPaid: true`); người thua nhận bùa troll **`5 phút`**; người qua mặt Chân Dược nhiều nhất (`>= 1` lần) nhận danh hiệu **`🎭 Bậc Thầy Bế Quan`**. |
| **Thuật ngữ 100% Harry Potter** | Toàn bộ UI, nút bấm, mộc đóng dấu, nhật ký và thoại dùng đúng bảng thuật ngữ ở **Mục 2.1–2.3**. |
| **Đồ họa Tarot Style A** | Dùng nguyên bộ **7 tệp WebP Style A (`121.5 KB` tổng)** đóng gói kèm trong `./assets/`, giữ bố cục bàn 3 tầng, lật bài 3D, nút **`⤢ Mở rộng`**, và **Thẻ Vinh Danh thu gọn** khi ván kết thúc. |
| **Hiệu năng iOS Safari 16+** | Toàn bộ `@keyframes` có tiền tố `hpvn-lg-*`, chỉ hoạt ảnh `opacity` & `transform`, hữu hạn `1–2 forwards`, `0` `!important`, `0` `infinite`, `0` `filter`/`backdrop-filter`/`mix-blend-mode`, `0` `<canvas>`/GIF/video, font duy nhất `Be Vietnam Pro`. |

---

## 1. Tổng quan sản phẩm & Mã nguồn tham chiếu chạy thật

**🎭 Mật Hội Phù Thủy (*Đấu Trí Chân Dược*)** là boardgame đấu trí ẩn danh thuần Harry Potter chạy trực tiếp ngay bên trong luồng chat Mạng Floo (`hpvn-archive.net/floo`), nay được nâng cấp hoàn chỉnh sang **phiên bản Full Đồ Họa Tarot Style A (*Sơn Dầu Cổ Điển Hogwarts & Viền Đồng Cổ*)**.

- **Lệnh mở bàn trên Floo:** `/mathoi` *(alias `/coup`)* hoặc nút **`🎭 Mật Hội Tarot (Coup)`**.
- **Gói bàn giao đầy đủ trong thư mục này (100% tự chứa, không link gãy):**
  - **Tài liệu Handoff (file này):** [`HANDOFF_HPVN_MAT_HOI_PHU_THUY.md`](./HANDOFF_HPVN_MAT_HOI_PHU_THUY.md)
  - **Bộ 7 tệp ảnh WebP Style A đã tối ưu (`121.5 KB`):** [`./assets/`](./assets/) (`card_goblin.webp`, `card_auror.webp`, `card_assassin.webp`, `card_protector.webp`, `card_diviner.webp`, `card_back.webp`, `table_bg.webp`)
  - **Mã nguồn Engine & CSS mẫu (nguồn chân lý tham chiếu gameplay + UI + VFX):** [`./reference/floo-coup.js`](./reference/floo-coup.js) (`window.FlooCoupGame`) & [`./reference/floo-coup.css`](./reference/floo-coup.css)

> Nếu kiểm thử trong bản sandbox cục bộ (có thư mục `docs/floo-offline/`), mở `docs/floo-offline/index.html` qua `python3 -m http.server 3099`, bấm nút **"🎭 Mật Hội Tarot (Coup)"** hoặc gõ `/mathoi` trong ô chat.

---

## 2. Luật chơi thuần Harry Potter (Đóng Băng 100% — Không Sửa Đổi)

> **Quy tắc nội dung bắt buộc:** Toàn bộ văn bản hiển thị cho người chơi phải dùng **thuần thuật ngữ Harry Potter** đúng như các bảng dưới đây.

### 2.1. Bộ bài 15 lá — 5 Vai Hogwarts (mỗi vai đúng 3 lá)

Mỗi phù thủy bắt đầu ván với **2 lá `🪄 Ẩn Danh`** (úp kín bằng `card_back.webp`) và **`20k G`** (*Galleons trong ván*). Khi mất hết 2 lá, phù thủy hóa **`👻 Bóng Ma Hogwarts`**. Người cuối cùng còn ít nhất 1 lá `🪄 Ẩn Danh` trở thành **🏆 Quán Quân Mật Hội**.

| Mã nội bộ | Biểu tượng & Tên hiển thị | Tên ngắn | Tệp ảnh Tarot | Quyền năng chủ động | Khả năng Hóa Giải |
|---|---|---|---|---|---|
| `goblin` | **🏦 Yêu Tinh Gringotts** | `Yêu Tinh` | `card_goblin.webp` | **Mở Hầm Vàng** (`+30k G`) | Hóa giải **🦅 Cú Gửi Vàng** |
| `auror` | **⚡ Thần Sáng** | `Thần Sáng` | `card_auror.webp` | **Bùa Tịch Thu** (thu `20k G` từ 1 đối thủ) | Hóa giải **⚡ Bùa Tịch Thu** |
| `assassin` | **🐍 Tử Thần Thực Tử** | `Thực Tử` | `card_assassin.webp` | **Lời Nguyền Hắc Ám** (`-30k G`, buộc mục tiêu hạ 1 lá) | — |
| `protector` | **🦌 Thần Hộ Mệnh** | `Hộ Mệnh` | `card_protector.webp` | — *(bảo vệ thụ động)* | *Expecto Patronum!* Hóa giải **🐍 Lời Nguyền Hắc Ám** |
| `diviner` | **🔮 Nhà Tiên Tri** | `Tiên Tri` | `card_diviner.webp` | **Xoay Thời Gian** (bốc 2 lá từ bộ bài, chọn giữ đúng số lá còn sống, trả 2 lá dư) | Hóa giải **⚡ Bùa Tịch Thu** |

### 2.2. Bảng 7 Hành động phép thuật (Đóng băng thông số)

| Mã nội bộ | Tên đầy đủ | Nhãn nút gọn | Chi phí / Nhận | Mục tiêu | Vai khai báo | Vai có thể Hóa Giải | Có thể Rót Chân Dược? |
|---|---|---|---|---|---|---|---|
| `income` | **🪙 Nhặt Sickle** | `🪙 +10k` | `+10k G` | Không | Không | Không | Không |
| `aid` | **🦅 Cú Gửi Vàng** | `🦅 Cú +20k` | `+20k G` | Không | Không | `goblin` | Không |
| `tax` | **🏦 Mở Hầm Vàng** | `🏦 Hầm +30k` | `+30k G` | Không | `goblin` | Không | Có |
| `steal` | **⚡ Bùa Tịch Thu** | `⚡ Tịch thu` | Thu tối đa `20k G` | 1 đối thủ | `auror` | `auror`, `diviner` | Có |
| `assassinate` | **🐍 Lời Nguyền Hắc Ám** | `🐍 Hắc Ám -30k` | Trả `-30k G`, mục tiêu hạ 1 lá | 1 đối thủ | `assassin` | `protector` | Có |
| `exchange` | **⏳ Xoay Thời Gian** | `⏳ Xoay TG` | Bốc 2 lá, chọn giữ | Không | `diviner` | Không | Có |
| `coup` | **💀 Avada Kedavra** | `💀 Avada -70k` | Trả `-70k G`, mục tiêu hạ ngay 1 lá | 1 đối thủ | Không | Không | Không |

> **Quy tắc bắt buộc `≥ 100k G`:** Nếu vào đầu lượt mình mà phù thủy đang giữ **`>= 100k G`** (`100.000 G`), **bắt buộc** phải thi triển **`💀 Avada Kedavra (-70k G)`**. Server phải từ chối mọi hành động khác và UI vô hiệu hóa toàn bộ 6 nút còn lại.

### 2.3. Từ điển thuật ngữ UI chuẩn (Bắt buộc đồng nhất)

| Khái niệm | Hiển thị chuẩn trên UI |
|---|---|
| Lá bài úp của đối thủ | `🪄 Ẩn Danh` (hiển thị ảnh `card_back.webp`) |
| Đơn vị tiền trong ván | `G` / `Galleons` *(tách biệt với ví thật)* |
| Nút nghi ngờ / kiểm chứng lời khai | `🧪 Rót Chân Dược!` |
| Nút cản hành động bằng vai phù hợp | `🛡️ Hóa Giải (<Tên ngắn vai>)` |
| Nút chấp nhận không can thiệp | `✅ Tin lời` |
| Mộc khi kẻ khai giả bị bắt | `🧪 BẠI LỘ!` |
| Mộc khi người bị nghi có bài thật | `✨ CHÍNH CHỦ!` |
| Nhãn trêu kẻ rót nhầm Chân Dược | `🤡 UỐNG NHẦM THUỐC!` |
| Mộc khi hành động bị cản thành công | `🛡️ ĐÃ HÓA GIẢI` |
| Mộc khi thi triển Avada Kedavra | `💀 AVADA KEDAVRA!` |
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

- **Galleons trong ván:** Khởi điểm `20k G` mỗi người, hoàn toàn tách biệt với ví thật của người dùng trên HPVN.
- **Thưởng thắng cuộc (ví thật HPVN):**
  - Cộng **`+150.000 Gals`** cho **🏆 Quán Quân Mật Hội** (mặc định đúng theo bản mẫu).
  - Bắt buộc ghi cờ `rewardPaid: true` trong cùng Transaction để chống cộng tiền 2 lần.
- **Bóng Ma, Bùa phạt & Danh hiệu:**
  - Người bị loại hóa **`👻 Bóng Ma Hogwarts`** (được phép gửi câu thoại trêu chọc trên bàn đấu).
  - Cuối ván, các người chơi bại trận nhận bùa troll **`5 phút`** qua hệ thống bùa có sẵn của Mạng Floo.
  - Người có số lần Bế Quan qua mặt Chân Dược thành công cao nhất (`>= 1` lần) nhận danh hiệu **`🎭 Bậc Thầy Bế Quan`** hiển thị ngay trên Thẻ Vinh Danh cuối ván.

---

## 3. Thiết kế Đồ Họa Full Tarot Style A & Chuẩn Hiệu Năng iOS Safari 16+

### 3.1. Bộ 7 tệp tài sản đồ họa WebP Style A (`121.5 KB` tổng — đính kèm sẵn)

Toàn bộ 7 tệp ảnh đã được vẽ đồng bộ phong cách **Sơn Dầu Tarot Cổ Điển Hogwarts (*Dark Velvet & Gold Foil*)**, cắt đúng tỷ lệ và nén WebP tối ưu trong thư mục [`./assets/`](./assets/). Khi tích hợp lên production HPVN, copy nguyên 7 tệp vào `client/public/images/floo-games/mat-hoi/` và cấu hình qua `window.FlooCoupGame.setAssets({ goblin, auror, assassin, protector, diviner, back, table })`:

| Tệp WebP (trong `./assets/`) | Kích thước | Dung lượng thực tế | Cách nạp & sử dụng |
|---|---|---|---|
| `card_goblin.webp` | `240×340` | `15.9 KB` | Lá bài **🏦 Yêu Tinh Gringotts** (`loading="lazy" decoding="async"`) |
| `card_auror.webp` | `240×340` | `18.0 KB` | Lá bài **⚡ Thần Sáng** |
| `card_assassin.webp` | `240×340` | `13.6 KB` | Lá bài **🐍 Tử Thần Thực Tử** |
| `card_protector.webp` | `240×340` | `17.7 KB` | Lá bài **🦌 Thần Hộ Mệnh** |
| `card_diviner.webp` | `240×340` | `17.1 KB` | Lá bài **🔮 Nhà Tiên Tri** |
| `card_back.webp` | `240×340` | `22.5 KB` | **🪄 Mặt Lưng Ẩn Danh** (dấu sáp Phượng Hoàng đỏ) |
| `table_bg.webp` | `800×450` | `16.7 KB` | Nền bàn gỗ sồi–nhung đỏ ánh nến (`background-size: cover`) |
| **Tổng cộng** | **7 tệp** | **`121.5 KB`** | Chỉ tải khi có bàn đấu xuất hiện, cache trình duyệt dài hạn |

### 3.2. Kiến trúc Bàn Tarot 3 Tầng, Chế độ Mở Rộng & Thẻ Vinh Danh Thu Gọn

Toàn bộ bàn đấu đặt trong `.coup-card` nằm thẳng trong dòng chat Floo (`0px` tràn ngang ở cả `1280px`/`800px` lẫn iPhone `390px`):

1. **Thanh đầu bàn (`.coup-head`):**
   - Bên trái: `🎭 Mật Hội Phù Thủy` + `Vòng X` + `🏆 +150kG`.
   - Bên phải: Nút chọn số người (`👥 3P–6P`), âm thanh (`🔊`/`🔇`), chế độ (`🤖 AI` / `👥 Tay`), **`📖 Luật`** (mở bảng luật có sẵn **5 ảnh mini Tarot thật** của từng vai), **`⤢ Mở rộng` / `⤡ Thu gọn`**, và **`🔄`** (ván mới).
2. **Tầng 1 — Hàng ghế đối thủ (`.coup-opps`):**
   - Tự chia cột theo `2`, `3`, hoặc `4–5` đối thủ (xuống `2 cột` trên màn hình `<= 560px`).
   - Mỗi ghế hiện chấm lượt vàng phát sáng, biểu tượng trạng thái (`👻`/`🏆`), tên, số `🪙 20k` (chuyển đỏ khi `>= 100k G`), nhãn nổi cộng/trừ Galleons (`+30k`, `-30k`) và **2 lá bài mini thật**: úp bằng `card_back.webp`; khi bị hạ sẽ **lật 3D (`hpvn-lg-cp-flip`)** lộ tranh nhân vật thật kèm lớp tối & dấu `✕`.
3. **Tầng 2 — Sân khấu trung tâm (`.coup-stage`):**
   - **Cột trái:** Lá bài Tarot Spotlight hiển thị đúng vai đang khai báo/hóa giải (hoặc `card_back.webp` khi mở màn/hành động không vai) + bộ đếm `🃏 X lá úp`.
   - **Cột phải:** Dòng chủ thể → mục tiêu, huy hiệu phép thuật, khung câu thoại **Bế Quan Bí Thuật**, và hàng nút phản ứng 1 chạm ngay bên dưới (**`🧪 Rót Chân Dược!`**, **`🛡️ Hóa Giải (<vai>)`**, **`✅ Tin lời`**).
   - **Đóng mộc & VFX 1–2 nhịp:** `🧪 BẠI LỘ!` (mộc đỏ + lắc 2 nhịp), `✨ CHÍNH CHỦ!` (vầng sáng vàng), `🛡️ ĐÃ HÓA GIẢI` (vầng khiên bạc xanh ngọc), `💀 AVADA KEDAVRA!` (tia chớp lục + lắc 2 nhịp).
   - **Bộ chọn bài bằng tranh Tarot thật:** Khi vào pha **`⏳ Xoay Thời Gian`** (`exchange`) hoặc **`Chọn lá hạ`** (`choose_lose`), sân khấu tự chuyển sang lưới `.coup-pick-grid` trải ngang toàn bộ 3–4 lá bài vẽ thật để người chơi bấm chọn trực tiếp bằng hình ảnh (`✓ Giữ` / `💔 Hạ lá này`).
4. **Tầng 3 — Tay bài xòe quạt & Thanh điều khiển (`.coup-bottom`):**
   - **Bên trái:** 2 lá bài Tarot kích thước lớn của chính chủ (`82×116px` Inline → `112×158px` khi bấm `⤢ Mở rộng`) xòe góc nhẹ `-3deg / +3deg`, bấm vào từng lá để lật thử 3D (`flip_hand_card`), nếu đã hạ sẽ phủ dấu `✕ ĐÃ HẠ`.
   - **Bên phải:** Dòng thông tin `🪙 Xk G · Y/2 lá`, ô nhập câu thoại Bế Quan (`input[data-coup-bluff-input]`, `maxlength="110"`, không bị ticker `1s` của Floo xóa nháp) và hàng 7 nút phép thuật gọn (có chấm lục bảo đánh dấu các vai đang cầm thật). Khi đã hóa **`👻 Bóng Ma Hogwarts`**, đổi thành ô nhắn trêu bàn đấu + nút `👻 Gửi`.
5. **Chân bàn (`.coup-log`):** Hiển thị 2 dòng nhật ký mới nhất + nút `Lịch sử (N)` mở rộng tới 8 dòng (tự mở rộng ở chế độ `⤢ Mở rộng`).
6. **Chế độ `⤢ Mở rộng` & Tự thu gọn thành Thẻ Vinh Danh (`.coup-card.is-archived`):**
   - Bấm **`⤢ Mở rộng`** sẽ tăng kích thước lá bài trên tay, lá Spotlight và lá đối thủ ngay trong luồng chat (không dùng `position: fixed; height: 100vh` gây lỗi cuộn iOS Safari).
   - Ngay khi ván chuyển `phase === "finished"`, bàn tự thu gọn thành **Thẻ Vinh Danh** cao **`~146px`** gồm ảnh lá bài sống sót của Quán Quân, `+150.000 Gals`, `🎭 Bậc Thầy Bế Quan`, nút **`👁️ Xem lại bàn`** (mở lại toàn bộ bàn đã lật đủ bài mọi ghế) và **`🔄 Ván mới`** — giữ danh sách tin Floo luôn gọn nhẹ.

### 3.3. Quy chuẩn hiệu năng CSS HPVNN (iOS Safari 16+ — Bắt buộc)

Mọi hiệu ứng của trò chơi phải tuân thủ tuyệt đối 7 ràng buộc hiệu năng của Mạng Floo (đã kiểm chứng trên `floo-coup.css`):

1. **Tiền tố & thuộc tính GPU:** Toàn bộ `6` `@keyframes` bắt đầu bằng `hpvn-lg-cp-` (`hpvn-lg-cp-stamp`, `hpvn-lg-cp-shake`, `hpvn-lg-cp-flash`, `hpvn-lg-cp-float`, `hpvn-lg-cp-flip`, `hpvn-lg-cp-pop`) và **chỉ hoạt ảnh `opacity` & `transform`**. Cấm hoạt ảnh `box-shadow`, `background-position`, `width/height`, màu.
2. **Hữu hạn tuyệt đối:** Chỉ dùng `1 forwards` hoặc `2 forwards`. **Cấm tuyệt đối từ khóa `infinite`** (kể cả trong comment CSS để tránh chạm regex gate).
3. **Tôn trọng giảm chuyển động:** Mọi khai báo `animation:` nằm trong `@media (prefers-reduced-motion: no-preference) { ... }`. Ở trạng thái tĩnh, bàn đấu và mộc đóng dấu vẫn rõ đẹp.
4. **Cấm thuộc tính gây tụt FPS trên iPhone:** **0 `!important`**, **0 `filter`**, **0 `backdrop-filter`**, **0 `mix-blend-mode`**, **0 `<canvas>`**, **0 `<video>` / GIF / Lottie**.
5. **Tạm dừng ngoài màn hình:** Gắn `animation-play-state: paused;` dưới `.shout-message-row[data-offscreen]` tận dụng `IntersectionObserver` có sẵn của Mạng Floo.
6. **Không phát lại hiệu ứng cũ khi bấm UI phụ:** Các nút `📖 Luật`, `🔊`/`🔇`, `Lịch sử`, `⤢ Mở rộng`, `👁️ Xem lại bàn`, và `lật thử bài trên tay` phải gọi `clearEphemeralFx(game)` trước khi render lại.
7. **Phông chữ & tài nguyên:** Dùng duy nhất họ chữ **`Be Vietnam Pro`** (không dùng font serif), **0 URL ngoài (`https?://`)**, toàn bộ ảnh là 7 tệp WebP nội bộ.

### 3.4. Âm thanh WebAudio tự tổng hợp (0 tệp MP3 ngoài)

- Dùng `window.AudioContext || window.webkitAudioContext` khởi tạo lười **chỉ bên trong click handler của người dùng**, bọc toàn bộ trong `try { ... } catch (_) {}`.
- Nút **`🔊`/`🔇`** đặt ngay thanh đầu bàn (mặc định bật).
- **10 âm sắc ngắn nhẹ** (`gain 0.024–0.075`, thời lượng `55–340ms`): `click`, `card_flip` (lật/tráo bài Tarot), `coin` (cộng/trừ Galleons), `ghost` (tiếng vọng Bóng Ma), `block` (hóa giải), `patronus` (khiên hươu bạc), `truth` (chính chủ), `bluff` (Chân Dược bại lộ), `impact` (hạ lá), `avada` (tia chớp lục Avada Kedavra), `win` (khải hoàn 4 nốt).

---

## 4. Kiến trúc Backend, Bảo mật & Chống Gian Lận (Firestore + Cloud Functions)

> **Cảnh báo bảo mật cốt lõi:** Bản offline (`docs/floo-offline/floo-coup.js`) giữ toàn bộ state tại trình duyệt để test nhanh. **Khi lên production HPVN, tuyệt đối KHÔNG đưa `deck` hay vai các lá `🪄 Ẩn Danh` của đối thủ vào document public của bàn đấu**, nếu không người chơi chỉ cần mở DevTools → Network là thấy sạch bài cả phòng! Trên production, client đối thủ chỉ nhận trạng thái `hidden` để vẽ `card_back.webp`, và chỉ nhận `role` (để vẽ `card_<role>.webp`) khi là chính chủ hoặc khi lá đã được lật công khai.

### 4.1. Mô hình dữ liệu 3 Collection Firestore (Zero-Leak)

| Collection / Document | Quyền đọc Client | Quyền ghi Client | Dữ liệu lưu trữ |
|---|---|---|---|
| `flooMatHoiSecrets/{tableId}` | **Cấm hoàn toàn (`false`)** | **Cấm (`false`)** | `deck: RoleId[]`, `hands: { [uid]: { role, revealed }[] }`, `exchangePool: RoleId[]`, `actionWasBluff: boolean`, `blockWasBluff: boolean`, `bluffCounts: { [uid]: number }`. Chỉ Cloud Functions Admin SDK được đọc/ghi. |
| `flooMatHoiHands/{tableId}_{uid}` | **Chỉ chính chủ (`auth.uid == uid`)** | **Cấm (`false`)** | `tableId`, `uid`, `cards: { role, revealed }[]`, `exchangePool: RoleId[]` *(chỉ populated khi `uid` đang ở pha `exchange`, xóa trống ngay sau khi chọn xong)*. |
| `flooMatHoiTables/{tableId}` | **Thành viên đăng nhập (`auth != null`)** | **Cấm (`false`)** | `version`, `status`, `playerCount`, `round`, `turnIdx`, `phase`, `phaseDeadlineAt`, `deckCount`, `seats: [{ uid, name, icon, house, isBot, coins, aliveCount, revealedRoles: RoleId[] }]`, `spotlight` *(vai khai báo công khai, câu thoại Bế Quan, mộc đóng dấu)*, `pending` *(chỉ metadata công khai: `actorId`, `actionId`, `claimRole`, `targetId`, `blockerId`, `blockRole`, `awaitingIds`)*, `log[]`, `winnerId`, `winnerSurvivingRole` *(chỉ ghi khi `phase === "finished"` để vẽ Thẻ Vinh Danh)*, `bluffKingId`, `bluffKingCount`, `rewardPaid`. |

#### Firestore Security Rules bắt buộc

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

Trên môi trường nhiều người chơi thật (realtime), tách rõ cửa sổ **`challenge_action`** và **`block_window`** (hoặc khóa Transaction 1-chạm tương đương bản mẫu, miễn bảo toàn nguyên vẹn 100% 6 edge cases ở Mục 2.4):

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
    LOSE -->|"Chỉ còn 1 người sống"| FIN["finished (Thẻ Vinh Danh · +150k Gals · Bùa 5p · Bậc Thầy Bế Quan)"]
    LOSE -->|"Còn >= 2 người · có afterLose"| RES
    LOSE -->|"Còn >= 2 người · vào block_window"| BLK
    LOSE -->|"Còn >= 2 người · hết lượt"| NEXT
```

### 4.3. Danh sách Cloud Functions / API Endpoints (Transaction nguyên tử)

Mọi endpoint đều yêu cầu xác thực HPVN (`context.auth.uid`), chạy bên trong `db.runTransaction(...)` và tăng `version` để chống double-click:

| Endpoint | Tham số đầu vào | Nghiệp vụ chính phía Server |
|---|---|---|
| `matHoiCreateTable` | `{ channelId, maxPlayers (3..6), fillBots }` | Tạo bàn ở trạng thái `waiting` (hoặc `active` ngay nếu chơi cùng Bot AI), gắn tin nhắn `kind: "coup"` vào phòng Floo. |
| `matHoiJoinOrStart` | `{ tableId, mode: "join" \| "start" }` | Thêm người vào ghế (`3..6` người). Khi bắt đầu: ghép Bot AI nếu cần, xào đúng `15` lá, ghi `flooMatHoiSecrets`, `flooMatHoiHands/{tableId}_{uid}` riêng từng người, và khởi tạo `flooMatHoiTables` ở pha `action`. |
| `matHoiDeclareAction` | `{ tableId, actionId, targetUid?, customLine? }` | Kiểm tra đúng lượt (`turnIdx`), đúng pha `action`, **bắt buộc `coup` nếu `coins >= 100000`**, đủ tiền trả phí (`30k`/`70k`). Lọc kiểm duyệt + cắt `110` ký tự cho `customLine`, cập nhật `spotlight`, ghi `actionWasBluff` vào `Secrets`, đặt `phaseDeadlineAt`. |
| `matHoiRespondChallenge` | `{ tableId, challenge: boolean }` | Hợp lệ ở `challenge_action` và `challenge_block`. Nếu `false`: loại `uid` khỏi `awaitingIds`. Nếu `true`: đối chiếu `Secrets`, đóng mộc `✨ CHÍNH CHỦ!` (tráo lá mới + ghi `flooMatHoiHands` mới) hoặc `🧪 BẠI LỘ!` (hoàn `30k` nếu là `assassinate`), đưa nạn nhân vào `choose_lose` (hoặc tự hạ lá cuối nếu chỉ còn 1 lá). |
| `matHoiRespondBlock` | `{ tableId, blockRole: RoleId \| null }` | Hợp lệ ở `block_window` cho `blockerPoolIds`. Nếu chọn vai hợp lệ: cập nhật `spotlight` với lá bài hóa giải, lưu `blockWasBluff` trong `Secrets`, chuyển sang `challenge_block`. |
| `matHoiChooseLoseCard` | `{ tableId, cardIndex }` | Chỉ `victimId` được gọi ở `choose_lose`. Lật lá hợp lệ, công khai vào `revealedRoles[]` của public table, cập nhật `flooMatHoiHands`, kiểm tra điều kiện thắng (`alive === 1`) và thực thi `afterLose`. |
| `matHoiChooseExchange` | `{ tableId, keptIndices: number[] }` | Chỉ `actorId` được gọi ở `exchange`. Kiểm tra `keptIndices.length === aliveCount` và không trùng chỉ số, cập nhật bài mới trong `Secrets` & `Hands`, xóa `exchangePool`, trả 2 lá dư về `deck` và xào lại. |
| `matHoiSendGhostQuip` | `{ tableId, text }` | Chỉ cho phép `uid` đã có `aliveCount === 0` (`👻 Bóng Ma Hogwarts`), rate-limit `1` tin / `5` giây, lọc kiểm duyệt + cắt `110` ký tự và ghi log/spotlight Bóng Ma. |
| `matHoiResolveTimeout` | `{ tableId }` | Endpoint an toàn gọi khi `Date.now() > phaseDeadlineAt + 1000` (xem Mục 4.4). |

### 4.4. Cơ chế Timeout chống AFK (15–20 giây/pha) & Chống gian lận

- **Thời hạn mỗi pha (`phaseDeadlineAt`):**
  - `action` và `exchange`: **`20 giây`**.
  - `challenge_action`, `block_window`, `challenge_block`, `choose_lose`: **`15 giây`**.
- **Hành vi tự động khi hết giờ (chạy trong Transaction sau kiểm tra `now >= phaseDeadlineAt`):**
  - Quá giờ ở `action`: tự động thi triển `🪙 Nhặt Sickle (+10k G)`; nếu đang có `>= 100k G` thì tự động `💀 Avada Kedavra (-70k G)` vào đối thủ đang sống có nhiều lá/nhiều vàng nhất.
  - Quá giờ ở `challenge_action`, `block_window`, `challenge_block`: toàn bộ `awaitingIds` chưa phản hồi mặc định **`✅ Tin lời`**.
  - Quá giờ ở `choose_lose`: tự động hạ lá đầu tiên còn ẩn của nạn nhân.
  - Quá giờ ở `exchange`: giữ nguyên các lá ban đầu trên tay, trả 2 lá vừa bốc về `deck` và xào lại.
- **Anti-cheat & Idempotency:**
  - **Không tin dữ liệu client:** mọi kiểm tra tiền, bài thật, đếm `bluffCounts` (`🎭 Bậc Thầy Bế Quan`) chạy 100% từ `flooMatHoiSecrets`.
  - **Trả thưởng đúng 1 lần:** trong Transaction chuyển `finished`, bắt buộc kiểm tra `if (!table.rewardPaid)` rồi đồng thời đặt `rewardPaid: true` và cộng `+150.000 Gals`.
  - **Làm sạch chuỗi thoại người dùng:** lọc từ cấm server-side, cắt tối đa `110` ký tự, luôn thoát HTML (`escapeHtml`) trước khi hiển thị.

---

## 5. Kho câu thoại Bế Quan & Bóng Ma mẫu (thuần Harry Potter)

Dùng làm thoại mặc định khi người chơi bỏ trống ô nhập **`"💬 Gõ lời Bế Quan tự do trước khi chọn phép (không bắt buộc)..."`** hoặc cho Bot AI:

| Tình huống | Câu thoại mẫu |
|---|---|
| **🪙 Nhặt Sickle (+10k)** | *"«Nhặt ít Sickle rơi bên Hẻm Xéo cho chắc cốp!»"* / *"«Tích tiểu thành đại, cứ nhặt +10k G nhẹ nhàng.»"* |
| **🦅 Cú Gửi Vàng (+20k)** | *"«Gọi cú đưa thư mang 20k G tới — Yêu Tinh nào dám cản?»"* / *"«Cú từ Gringotts bay ngang bàn, nhận lẹ +20k G!»"* |
| **🏦 Mở Hầm Vàng (+30k)** | *"«Chìa khóa hầm 713 chính chủ nha, mở lấy +30k G!»"* / *"«Yêu Tinh Gringotts mở kho — ai nghi cứ rót Chân Dược!»"* |
| **⚡ Bùa Tịch Thu (20k)** | *"«Accio túi Galleons nào! Thần Sáng thu giữ 20k G!»"* / *"«Lệnh tuần tra Bộ Pháp Thuật — nộp 20k G ngay!»"* |
| **🐍 Lời Nguyền Hắc Ám (-30k)** | *"«Dấu Hiệu Hắc Ám hiện trên bầu trời — ai dám thề có Hộ Mệnh?»"* / *"«Chi 30k G triệu hồi Lời Nguyền Hắc Ám! Không cản là hạ lá!»"* |
| **⏳ Xoay Thời Gian** | *"«Vặn Xoay Thời Gian nhìn trước tương lai, đổi 2 lá mới!»"* / *"«Quả cầu pha lê hé lộ định mệnh — Nhà Tiên Tri xoay bài!»"* |
| **💀 Avada Kedavra (-70k)** | *"«Tia chớp lục cắt ngang bàn nhung — Avada Kedavra không gì cản nổi!»"* / *"«70k G đổi lấy Lời Nguyền Chết Chóc — hạ bài ngay lập tức!»"* |
| **🛡️ Hóa Giải — Thần Hộ Mệnh** | *"Expecto Patronum! Chú hươu bạc lao ra chắn trọn Lời Nguyền Hắc Ám!"* |
| **🛡️ Hóa Giải — Vai khác** | *"Protego! Bùa Hóa Giải bật khiên ngay giữa bàn!"* |
| **👻 Bóng Ma Hogwarts** | *"Hùuu~ Bóng Ma Hogwarts nhìn thấu hết bài tụi bay rồi nha 👻"* / *"Đừng tin lời nó, nãy nó Bế Quan lừa mình đó 😂👻"* |

---

## 6. Checklist nghiệm thu QA (14 Test Cases bắt buộc)

| # | Hạng mục | Kịch bản kiểm thử | Kết quả đạt yêu cầu |
|---|---|---|---|
| **TC-01** | Khởi tạo & Bộ bài 15 lá | Mở bàn 3, 4, 5, 6 người bằng `/mathoi` và nút mở bàn. | Mỗi người nhận `20k G`, `2` lá ẩn; tổng `deck + tay mọi người = 15` lá (đúng 3 lá mỗi vai). |
| **TC-02** | Bắt buộc Avada Kedavra `≥ 100k G` | Tích lũy tới `100k G` (hoặc `110k G`) rồi thử bấm 6 hành động khác. | Toàn bộ 6 nút khác bị vô hiệu hóa trên UI và bị server từ chối; chỉ `💀 Avada -70k` được chấp nhận. |
| **TC-03** | Bế Quan qua mặt Chân Dược | Khai vai không có trên tay, cả bàn bấm `✅ Tin lời`. | Hành động thực thi thành công, `bluffCounts[uid]` tăng `+1`; người cao nhất cuối ván nhận `🎭 Bậc Thầy Bế Quan`. |
| **TC-04** | `🧪 Rót Chân Dược!` → `🧪 BẠI LỘ!` + hoàn 30k | Khai giả `🐍 Lời Nguyền Hắc Ám (-30k)` rồi bị đối thủ rót Chân Dược. | Sân khấu đóng mộc `🧪 BẠI LỘ!` + lắc 2 nhịp, hoàn lại `30k G` cho kẻ khai, hủy đòn, kẻ khai hạ 1 lá. |
| **TC-05** | `🧪 Rót Chân Dược!` → `✨ CHÍNH CHỦ!` + tráo lá | Khai thật vai đang cầm, bị đối thủ rót Chân Dược. | Sân khấu lóe `✨ CHÍNH CHỦ!` + gắn `🤡 UỐNG NHẦM THUỐC!`, kẻ rót thuốc hạ 1 lá, chủ bài đổi 1 lá mới từ `deck` (vẫn đủ 15 lá). |
| **TC-06** | `Lời Nguyền Hắc Ám` bị `🦌 Thần Hộ Mệnh` hóa giải | Tuyên bố `🐍 Lời Nguyền Hắc Ám (-30k)`, mục tiêu bấm `🛡️ Hóa Giải (🦌 Hộ Mệnh)`, cả bàn `✅ Tin lời`. | Đóng mộc `🛡️ ĐÃ HÓA GIẢI`, mục tiêu không mất lá, và **`30k G` KHÔNG được hoàn lại**. |
| **TC-07** | Edge case 1 lá giả danh `Thần Hộ Mệnh` bị bại lộ | Mục tiêu chỉ còn đúng 1 lá (không phải `protector`) bấm `🛡️ Hóa Giải (🦌 Hộ Mệnh)`, bị rót Chân Dược. | Mục tiêu tự động hạ lá cuối → hóa `👻 Bóng Ma Hogwarts` ngay lập tức, không hỏi hạ lá thứ 2, ván chuyển lượt mượt. |
| **TC-08** | `⏳ Xoay Thời Gian` bằng tranh Tarot | Dùng `⏳ Xoay Thời Gian` khi còn 2 lá và khi còn 1 lá. | Trải ngang 3–4 lá Tarot vẽ thật cho riêng chính chủ, chỉ cho xác nhận khi chọn đúng `keepCount`, trả đúng 2 lá về `deck` và xào lại (đủ 15 lá). |
| **TC-09** | **Bảo mật Network / DevTools** | Mở Network / Firestore listener kiểm tra dữ liệu tải về client trong lúc chơi. | `flooMatHoiTables/{tableId}` tuyệt đối không chứa vai của lá `🪄 Ẩn Danh` đối thủ; đọc trực tiếp `flooMatHoiSecrets` hoặc `flooMatHoiHands` người khác bị `PERMISSION_DENIED`. |
| **TC-10** | **AFK Timeout & Chống Race Condition** | Để hết `15–20s` ở từng pha; 2 client bấm `🧪 Rót Chân Dược!` cùng lúc; bấm nhanh nút cuối ván. | Hết giờ tự xử lý không treo bàn; Transaction chỉ nhận đúng 1 phản hồi đầu tiên; thưởng `+150.000 Gals` chỉ cộng đúng 1 lần (`rewardPaid: true`). |
| **TC-11** | Kiểm duyệt thoại & `👻 Bóng Ma Hogwarts` | Gõ `<img src=x onerror=alert(1)>` và chuỗi dài `> 110` ký tự vào ô Bế Quan / Bóng Ma. | Thoát HTML an toàn (`0` XSS), cắt gọn `<= 110` ký tự; Bóng Ma chỉ chat được lời trêu, không thể hành động/rót thuốc; ticker `1s` của Floo không xóa chữ đang gõ. |
| **TC-12** | **iOS Safari 16+, Mobile `390px` & Âm thanh** | Mở trên iPhone / viewport `390px` ở cả Nền Sáng & Nền Tối; bật *Giảm chuyển động*; bấm `🔊`/`🔇`. | `0px` tràn ngang, `0` lỗi console; mọi `@keyframes` có tiền tố `hpvn-lg-*`, `0` `infinite`, `0` `!important`, `0` `filter`/`backdrop-filter`/`mix-blend-mode`; tắt chuyển động vẫn đẹp; WebAudio không lỗi. |
| **TC-13** | **Đồ họa Tarot Style A, `⤢ Mở rộng` & Thẻ Vinh Danh** | Kiểm tra tải đủ 7 tệp WebP (`121.5 KB`), bấm lật bài 3D, mở `📖 Luật`, bấm `⤢ Mở rộng`, chơi hết ván rồi bấm `👁️ Xem lại bàn`. | `7/7` ảnh WebP nạp HTTP `200` (`naturalWidth > 0`, `0` 404); 5 ảnh mini hiện đủ trong `📖 Luật`; `⤢ Mở rộng` không vỡ layout; kết thúc tự thu gọn thành Thẻ Vinh Danh `~146px`, bấm `👁️ Xem lại bàn` mở lại đủ bàn đã lật bài. |
| **TC-14** | **Đối soát Không Sửa Gameplay (Strict Freeze Audit)** | Đối chiếu từng hằng số, vai trò, hành động, tiền, 6 edge cases và từ vựng của bản triển khai với **Mục 0 & Mục 2** và bản mẫu `floo-coup.js`. | **0 sai lệch gameplay** so với Handoff; bất kỳ đề xuất thay đổi nào (nếu có) đều phải có xác nhận bằng văn bản của chủ sản phẩm trước khi merge. |
