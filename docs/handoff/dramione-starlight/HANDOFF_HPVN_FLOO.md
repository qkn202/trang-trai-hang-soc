# Hướng Dẫn Bàn Giao (Handoff): Khung Chat Động Mạng Floo «Đêm Sao Dramione» (`dramione-starlight`) — GẮN RIÊNG USER `Aries` (VĨNH VIỄN)

Gói tài nguyên và stylesheet hoàn chỉnh cho khung bong bóng chat Mạng Floo (HPVNN) **chuẩn hoá 100% theo luật hiệu năng & kiến trúc `20-store-appearance.css` / `LEGENDARY_FRAMES` (iOS Safari 16+)** — đã bỏ hiệu ứng bắn phép đầu đũa theo chốt cuối, giữ phong cách đêm sao ánh trăng dịu nhẹ.

> **CHÍNH SÁCH PHÁT HÀNH (CHỐT):**
> - **Đối tượng sở hữu:** **Gắn riêng cho user ID / username `Aries`** trong `functions/galleons/gringotts-own-floo-frames.json` (khung độc quyền cá nhân, **không** mở bán đại trà ở Hẻm Xéo).
> - **Thời hạn sử dụng:** **VĨNH VIỄN** (permanent, không hết hạn).

---

## 1. Thông tin khung

| Mục | Giá trị |
|---|---|
| Mã khung (key) | `dramione-starlight` |
| Tên hiển thị tiếng Việt | Đêm Sao Dramione |
| Chủ đề Harry Potter | Bầu trời đêm sao & cánh hoa trắng, bộ đôi Hermione (đèn lồng ấm & đũa phép, đồng phục Gryffindor) + Draco (đồng phục Slytherin) gọn ở góc dưới trái và cụm Rái Cá Thần Hộ Mệnh bạc–lam cưỡi viền góc trên phải |
| Ai được dùng | **Khung riêng của user ID / username `Aries`** (`functions/galleons/gringotts-own-floo-frames.json`, không mở bán đại trà) |
| Thời hạn sử dụng | **Vĩnh viễn** (không hết hạn, không dùng lease 7 ngày) |
| Cấp | Huyền thoại (cắm vào `LEGENDARY_FRAMES`) |
| Ảnh đính kèm | `dramione-duo.webp` (`176×126px`, **`11.76 KB`**) & `patronus-otters.webp` (`136×114px`, **`11.49 KB`**) — đều `< 12 KB` |

---

## 2. Điểm kỹ thuật & hiệu năng chuẩn iOS Safari 16+

- **Dùng đúng DOM sẵn có của `LEGENDARY_FRAMES` (`ShoutMessageRow.ts`):** không thêm thẻ DOM mới.
- **Không còn hiệu ứng bắn phép đầu đũa:** `.shout-lg-a`, `.shout-lg-band`, `.shout-lg-top` tắt gọn (`display: none`), chỉ giữ nền đêm sao + cánh hoa trôi nhẹ, vệt ánh trăng lướt ngang và nhịp thở êm cho bộ đôi Hermione–Draco + Rái Cá cưỡi viền.
- **Thuần GPU (`opacity` & `transform`), dừng hẳn sau 2 lượt (`2 forwards`):** 7 `@keyframes hpvn-lg-dr-*` bọc trong `@media (prefers-reduced-motion: no-preference)`, 0 `!important`, 0 `infinite`, 0 `filter` / `backdrop-filter` / `mix-blend-mode`.
- **Đối xứng `.is-self` & tương thích đầy đủ:** tự đối xứng góc trái/phải ở tin chính chủ; tự ẩn với `[data-offscreen]`, `.is-sonorus`, `.is-prisoner-censored`, album xếp chồng và `[data-hide-frames="true"]`.

---

## 3. Tệp bàn giao

- `public/paintings/floo-items/dramione-starlight/dramione-duo.webp` (`11.76 KB`)
- `public/paintings/floo-items/dramione-starlight/patronus-otters.webp` (`11.49 KB`)
- `docs/handoff/dramione-starlight/dramione-starlight-floo.css`
- `docs/handoff/dramione-starlight/preview.html`

---

## 4. Tích hợp sang repo `hpvn-archive.net`

1. Copy 2 tệp WebP vào:
   ```text
   client/public/images/floo-items/dramione-starlight/dramione-duo.webp
   client/public/images/floo-items/dramione-starlight/patronus-otters.webp
   ```
2. Thêm key `"dramione-starlight"` và **gắn vĩnh viễn cho user `Aries`**:
   - `LEGENDARY_FRAMES` trong `client/app/components/ShoutMessageRow.ts`
   - `client/features/floo/model/itemAppearanceKeys.json` (theo thứ tự chữ cái)
   - `functions/galleons/gringotts-own-floo-frames.json`: tra `uid` của tài khoản **`Aries`** trong Firestore rồi gắn riêng khung `"dramione-starlight"` (thời hạn **vĩnh viễn**, không mở bán ở `store-catalog.json`).
3. Nhúng `docs/handoff/dramione-starlight/dramione-starlight-floo.css` vào `client/app/styles/05-floo/`.
4. Chạy bộ test chuẩn (Mục 6 Rule): `flooLegendaryFrameMotion.test.mts`, `flooBubblePrototype.test.mts`, `shout-item-appearance-core.test.js`, `check_architecture.mjs`, và kiểm thử local cổng `3026` trên iOS Safari 16+.
