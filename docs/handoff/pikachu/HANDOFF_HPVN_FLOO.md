# Hướng Dẫn Bàn Giao (Handoff): Khung Chat Động Mạng Floo «Pikachu» (`pikachu`) — GẮN RIÊNG USER `Nguyên` (VĨNH VIỄN)

Gói tài nguyên và stylesheet hoàn chỉnh cho khung bong bóng chat Mạng Floo (HPVNN) **chuẩn hoá 100% theo luật hiệu năng & kiến trúc `20-store-appearance.css` / `LEGENDARY_FRAMES` (iOS Safari 16+)**.

> **CHÍNH SÁCH PHÁT HÀNH (CHỐT):**
> - **Tên khung:** **`Pikachu`** (key: `pikachu`; chủ trang đặt tên `pikachu`).
> - **Đối tượng sở hữu:** **Gắn riêng cho user ID / username `Nguyên`** trong `functions/galleons/gringotts-own-floo-frames.json` (khung độc quyền cá nhân, **không** mở bán đại trà ở Hẻm Xéo).
> - **Thời hạn sử dụng:** **VĨNH VIỄN** (permanent, không hết hạn, không dùng lease theo ngày).
> - **Xem trước trực tiếp trên trình duyệt:** https://qkn202.github.io/trang-trai-hang-soc/handoff/pikachu/preview.html

---

## 1. Thông tin khung

| Mục | Giá trị |
|---|---|
| Mã khung (key) | `pikachu` |
| Tên hiển thị tiếng Việt | `Pikachu` *(tên gốc đặt: `pikachu`)* |
| Chủ đề & bố cục | Nền đỏ lấp lánh sương sa hột lựu màu tối tương phản cao; góc trên bên phải chùm **cẩm chướng xanh cỡ đại** (`116×88px` desktop / `88×67px` mobile — lớn hơn rõ rệt so với Luna); góc dưới bên trái **Luna chibi** cầm que gỗ chọt; cạnh dưới bên phải **chú cua đỏ chòm sao Cự Giải** guồng 6 chân bò ngang 4 khớp động như thật, khựng lại kẹp càng nghe ngóng, bị Luna chọt thì bung rộng 2 càng nhảy giật mình + loé chòm sao vàng rồi lủi nhanh về góc phải |
| Ai được dùng | **Khung riêng của user ID / username `Nguyên`** (`functions/galleons/gringotts-own-floo-frames.json`, không mở bán đại trà ở `store-catalog.json`) |
| Thời hạn sử dụng | **Vĩnh viễn** (không hết hạn) |
| Cấp | Huyền thoại (cắm vào `LEGENDARY_FRAMES`) |
| Ảnh đính kèm | [`blue-carnation.webp`](./assets/blue-carnation.webp) (`166×126px`, **`8.04 KB`**), [`luna-poking.webp`](./assets/luna-poking.webp) (`161×176px`, **`10.35 KB`**), [`cancer-crab-sheet4.webp`](./assets/cancer-crab-sheet4.webp) (`336×74px` gồm 4 khung `84×74px`, **`11.32 KB`**) — cả 3 đều là WebP phẳng `< 12 KB` |

---

## 2. Điểm kỹ thuật & hiệu năng chuẩn iOS Safari 16+

- **Dùng đúng DOM sẵn có của `LEGENDARY_FRAMES` (`ShoutMessageRow.ts`):** không thêm bất kỳ thẻ DOM mới nào.
- **Animation 4 khớp chân/càng cua thật 100% thuần GPU (không animate `background-position`):**
  - `.shout-lg-clip` mang `overflow: hidden` + `container-type: inline-size` (hỗ trợ chuẩn từ Safari 16.0), giúp cua bò vừa khít mọi chiều rộng bong bóng mà không đẩy layout hay kéo dài vùng cuộn.
  - `.shout-lg-a` là khung cắt `52×46px` (`44×39px` mobile) trượt ngang bằng `hpvn-lg-pk-crab-path` (`-sm` trên `≤ 640px`).
  - `.shout-lg-a::before` mang sprite-sheet 4 khung (`width: 400%; height: 100%`) và đổi tư thế bằng `hpvn-lg-pk-crab-frames` (`steps(1)`) chỉ dùng `transform: translate3d(0% | -25% | -50% | -75%, 0, 0)`:
    1. **Frame 0 (`0%`)**: Bước chân A & tư thế nghỉ chuẩn.
    2. **Frame 1 (`-25%`)**: Đảo 6 chân chéo bước B + kẹp nhẹ.
    3. **Frame 2 (`-50%`)**: Thu người kẹp càng nghe ngóng / hờn dỗi.
    4. **Frame 3 (`-75%`)**: Bị Luna chọt — bung rộng 2 càng, xoè 6 chân nhảy giật mình + loé sáng chòm sao Cự Giải.
- **Thuần `opacity` & `transform`, dừng hẳn sau 2 lượt (`2 forwards`):** toàn bộ `10` `@keyframes hpvn-lg-pk-*` bọc trong `@media (prefers-reduced-motion: no-preference)`; `0` `!important`, `0` `infinite`, `0` `filter` / `backdrop-filter` / `mix-blend-mode` / `<canvas>`.
- **Đầy đủ trạng thái Mạng Floo & tương thích:** dùng `-webkit-mask` + `mask`, `-webkit-background-clip: text` + `background-clip: text`, padding cố định bảo vệ giờ gửi (`21:14`/`21:15`) và nội dung trên cả `.is-self`, tin người khác, `≤ 640px` và desktop; tự ẩn/dừng với `[data-offscreen]`, `.is-sonorus`, `.is-prisoner-censored`, `.shout-message-bubble:has(.shout-image-album.is-stack)`, `[data-hide-frames="true"]`, và `@media (forced-colors: active)`.

---

## 3. Tệp bàn giao (tự chứa 100% trong thư mục này)

- [`HANDOFF_HPVN_FLOO.md`](./HANDOFF_HPVN_FLOO.md) — tài liệu tích hợp này
- [`pikachu-floo.css`](./pikachu-floo.css) — CSS chuẩn `20-store-appearance.css`
- [`preview.html`](./preview.html) — bản xem trước tự chứa offline (hiển thị user `Nguyên`, chuyển sáng/tối, `390px`, trạng thái tĩnh)
- [`assets/blue-carnation.webp`](./assets/blue-carnation.webp) (`8,236 B` = **`8.04 KB`**)
- [`assets/luna-poking.webp`](./assets/luna-poking.webp) (`10,602 B` = **`10.35 KB`**)
- [`assets/cancer-crab-sheet4.webp`](./assets/cancer-crab-sheet4.webp) (`11,592 B` = **`11.32 KB`**)

---

## 4. Tích hợp sang repo `hpvn-archive.net`

> **Lưu ý nhánh:** Làm trong worktree riêng tách từ `codex/production`, không deploy/push trực tiếp lên `codex/production` trước khi chủ trang thử nghiệm xong trên cổng `3026`.

1. **Copy 3 tệp WebP phẳng từ [`assets/`](./assets/) vào thư mục public của client:**
   ```text
   client/public/images/floo-items/pikachu/blue-carnation.webp
   client/public/images/floo-items/pikachu/luna-poking.webp
   client/public/images/floo-items/pikachu/cancer-crab-sheet4.webp
   ```
2. **Đăng ký key `"pikachu"` và gắn vĩnh viễn cho user `Nguyên`:**
   - `client/app/components/ShoutMessageRow.ts`: thêm `"pikachu"` vào tập `LEGENDARY_FRAMES`.
   - `client/features/floo/model/itemAppearanceKeys.json`: thêm `"pikachu"` đúng thứ tự chữ cái.
   - `functions/galleons/gringotts-own-floo-frames.json`: tra `uid` của tài khoản **`Nguyên`** trong Firestore rồi gắn riêng khung `"pikachu"` với tên hiển thị **`Pikachu`** (thời hạn **vĩnh viễn**, **không** đưa vào `store-catalog.json`).
   - Nếu khung cũng được xem trước trong game (ví dụ Khu vườn Hagrid), đồng bộ thêm khai báo biến màu khung `"pikachu"` ở `client/public/game/khu-vuon-hagrid/game-panels.css`.
3. **Nhúng CSS [`pikachu-floo.css`](./pikachu-floo.css) vào `client/app/styles/05-floo/`:**
   - Nếu nối trực tiếp vào `20-store-appearance.css` vượt trần `1800` dòng/tệp, tách thành tệp riêng (ví dụ `21-store-appearance-pikachu.css`) trong `client/app/styles/05-floo/` và import cùng chỗ với `20-store-appearance.css`.
   - Kiểm tra đảm bảo **không** phát sinh `!important` mới trong `05-floo/` (đang chạm trần `1262/1262`).
4. **Chạy đủ bộ kiểm thử bắt buộc trước khi bàn giao (Mục 6 Rule):**
   ```bash
   node --test client/tests/flooLegendaryFrameMotion.test.mts client/tests/flooBubblePrototype.test.mts
   node --test functions/test/shout-item-appearance-core.test.js
   node .agents/skills/hpvnn-floo-architecture/scripts/check_architecture.mjs
   ```
   Sau đó chạy local cổng `3026` với `≥ 12` bong bóng dùng khung `pikachu`:
   - Chrome DevTools › Performance (CPU 4× throttle): cuộn mượt, sau ~15.2 giây (2 lượt × 7.6s) ngừng vẽ lại hoàn toàn (`Paint flashing` không nhấp nháy).
   - Bật `prefers-reduced-motion: reduce`: khung đứng yên đẹp mắt, cua đậu ở góc dưới phải, cẩm chướng xanh XL ở góc trên phải, Luna ở góc dưới trái.
   - Cuộn tin ra khỏi viewport rồi quay lại (`data-offscreen`): hiệu ứng chạy lại mượt, không nhảy vị trí đọc, không dài thêm vùng cuộn.
   - Kiểm tra thực tế trên Safari Simulator iOS 16+ ở cả tin của `Nguyên` (`.is-self`) lẫn tin người khác, cả desktop lẫn `≤ 640px`.
