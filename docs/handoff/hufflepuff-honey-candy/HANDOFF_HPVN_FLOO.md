# Hướng Dẫn Bàn Giao (Handoff): Khung Chat Động Mạng Floo «Kẹo Mật Hufflepuff» (`hufflepuff-honey-candy`) — THAY THẾ KHUNG KẸO CŨ (VĨNH VIỄN)

Gói tài nguyên và stylesheet hoàn chỉnh cho khung bong bóng chat Mạng Floo (HPVNN) **chuẩn hoá 100% theo luật hiệu năng & kiến trúc `20-store-appearance.css` / `LEGENDARY_FRAMES` (iOS Safari 16+)**.

> **CHÍNH SÁCH PHÁT HÀNH (CHỐT):**
> - **Mục đích:** **Thay thế trực tiếp khung kẹo cũ** trên Mạng Floo (nâng cấp toàn bộ hình ảnh, viền mỏng `1.5px` và hiệu ứng que kẹo bay vòng quanh 4 cạnh khung).
> - **Thời hạn sử dụng:** **VĨNH VIỄN** (`permanentOnPurchase: true`, không giới hạn thời gian).
> - **Bảo toàn người đang sở hữu:** Khi tích hợp sang `hpvn-archive.net`, dev có thể giữ nguyên key khung kẹo cũ đang lưu trong dữ liệu người dùng (thay selector `[data-store-frame="hufflepuff-honey-candy"]` bằng key khung kẹo cũ nếu khác tên) để tất cả thành viên đã sở hữu khung kẹo cũ tự động được nâng cấp sang giao diện mới này vĩnh viễn.

---

## 1. Thông tin khung

| Mục | Giá trị |
|---|---|
| Mã khung (key mẫu) | `hufflepuff-honey-candy` *(hoặc giữ nguyên key của khung kẹo cũ đang chạy trên HPVNN để thay thế trực tiếp)* |
| Tên hiển thị tiếng Việt | Kẹo Mật Hufflepuff *(thay thế khung kẹo cũ)* |
| Chủ đề Harry Potter | Bé Lửng Hufflepuff đội nón phù thủy ôm viên kẹo vàng mật ong + que kẹo mút xoắn caramel bay vòng quanh 4 cạnh khung kèm đuôi sao chổi vàng |
| Ai được dùng | **Thay thế khung kẹo cũ** (tất cả người đang sở hữu khung kẹo cũ + bán ở Hẻm Xéo nếu khung cũ đang mở bán) |
| Thời hạn sử dụng | **Vĩnh viễn** (`permanentOnPurchase: true`, không hết hạn) |
| Cấp | Huyền thoại (cắm vào `LEGENDARY_FRAMES`) |
| Ảnh đính kèm | `badger-candy.webp` (`140×127px`, **`8.55 KB`**) & `caramel-lollipop.webp` (`55×76px`, **`2.71 KB`**) — đều `< 12 KB` |

---

## 2. Điểm kỹ thuật & hiệu năng chuẩn iOS Safari 16+

- **Dùng đúng DOM sẵn có của `LEGENDARY_FRAMES` (`ShoutMessageRow.ts`):** không thêm thẻ DOM mới.
- **Viền mảnh `1.5px` sắc nét:** `.shout-lg-rim` sử dụng `-webkit-mask` + `mask` (`xor` / `exclude`), không có viền kép nặng nề.
- **Que kẹo mút bay vòng quanh cả 4 cạnh khung hoàn toàn responsive:** `.shout-lg-a`, `.shout-lg-band`, `.shout-lg-top` đặt `inset: 13px` bên trong `.shout-lg-clip` (`overflow: hidden`) và chạy `translate3d(% , % , 0)` theo 4 đỉnh khung nên khớp mọi chiều rộng/chiều cao bong bóng mà không đẩy layout hay kéo dài vùng cuộn.
- **Thuần GPU (`opacity` & `transform`), dừng hẳn sau 2 vòng (`2 forwards`):** 9 `@keyframes hpvn-lg-hc-*` bọc trong `@media (prefers-reduced-motion: no-preference)`, 0 `!important`, 0 `infinite`, 0 `filter` / `backdrop-filter` / `mix-blend-mode`.
- **Đối xứng `.is-self` & tương thích đầy đủ:** tự đối xứng bé Lửng sang góc trên trái và đảo chiều bay của que kẹo sang góc trên phải ở tin chính chủ; tự ẩn với `[data-offscreen]`, `.is-sonorus`, `.is-prisoner-censored`, album xếp chồng và `[data-hide-frames="true"]`.

---

## 3. Tệp bàn giao

- `public/paintings/floo-items/hufflepuff-honey-candy/badger-candy.webp` (`8.55 KB`)
- `public/paintings/floo-items/hufflepuff-honey-candy/caramel-lollipop.webp` (`2.71 KB`)
- `docs/handoff/hufflepuff-honey-candy/hufflepuff-honey-candy-floo.css`
- `docs/handoff/hufflepuff-honey-candy/preview.html`

---

## 4. Tích hợp sang repo `hpvn-archive.net`

1. Copy 2 tệp WebP vào:
   ```text
   client/public/images/floo-items/hufflepuff-honey-candy/badger-candy.webp
   client/public/images/floo-items/hufflepuff-honey-candy/caramel-lollipop.webp
   ```
2. **Thay thế trực tiếp khung kẹo cũ (thời hạn VĨNH VIỄN):**
   - Gỡ bỏ CSS và ảnh của khung kẹo cũ, thay bằng `hufflepuff-honey-candy-floo.css` cùng 2 tệp WebP trên.
   - Đảm bảo key khung kẹo nằm trong `LEGENDARY_FRAMES` (`client/app/components/ShoutMessageRow.ts`) và `client/features/floo/model/itemAppearanceKeys.json` (theo thứ tự chữ cái).
   - Giữ cấu hình sở hữu **vĩnh viễn** (`permanentOnPurchase: true`, không gắn `durationHours` / lease hết hạn) để mọi thành viên đã có khung kẹo cũ tự động dùng bản mới vĩnh viễn.
3. Nhúng `docs/handoff/hufflepuff-honey-candy/hufflepuff-honey-candy-floo.css` vào `client/app/styles/05-floo/` (tách tệp riêng và import cùng chỗ nếu `20-store-appearance.css` chạm trần 1800 dòng).
4. Chạy bộ test chuẩn (Mục 6 Rule): `flooLegendaryFrameMotion.test.mts`, `flooBubblePrototype.test.mts`, `shout-item-appearance-core.test.js`, `check_architecture.mjs`, và kiểm thử local cổng `3026` trên iOS Safari 16+.
