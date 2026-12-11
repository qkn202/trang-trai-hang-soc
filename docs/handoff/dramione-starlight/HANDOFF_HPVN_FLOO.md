# Hướng Dẫn Bàn Giao (Handoff): Khung Chat Động Mạng Floo «Đêm Sao Dramione» (`dramione-starlight`) — GẮN RIÊNG USER `Aries` (VĨNH VIỄN)

Gói tài nguyên và stylesheet hoàn chỉnh cho khung bong bóng chat Mạng Floo (HPVNN) **chuẩn hoá 100% theo luật hiệu năng & kiến trúc `20-store-appearance.css` / `LEGENDARY_FRAMES` (iOS Safari 16+)** — sử dụng **đúng bộ hình gốc** (Hermione cầm đèn lồng nhìn Draco + Rái Cá Thần Hộ Mệnh cưỡi viền) trên nền đêm sao đen tuyền hoa trắng, bỏ hiệu ứng bắn phép đầu đũa.

> **CHÍNH SÁCH PHÁT HÀNH (CHỐT):**
> - **Đối tượng sở hữu:** **Gắn riêng cho user ID / username `Aries`** trong `functions/galleons/gringotts-own-floo-frames.json` (khung độc quyền cá nhân, **không** mở bán đại trà ở Hẻm Xéo).
> - **Thời hạn sử dụng:** **VĨNH VIỄN** (permanent, không hết hạn).

---

## 1. Thông tin khung

| Mục | Giá trị |
|---|---|
| Mã khung (key) | `dramione-starlight` |
| Tên hiển thị tiếng Việt | Đêm Sao Dramione |
| Chủ đề Harry Potter | Nền đêm sao đen tuyền & hoa 5 cánh trắng bay nhẹ, hình gốc Hermione cầm đèn lồng ấm & Draco ở góc dưới trái, cụm Rái Cá Thần Hộ Mệnh bạc–lam gốc cưỡi viền góc trên phải |
| Ai được dùng | **Khung riêng của user ID / username `Aries`** (`functions/galleons/gringotts-own-floo-frames.json`, không mở bán đại trà) |
| Thời hạn sử dụng | **Vĩnh viễn** (không hết hạn, không dùng lease 7 ngày) |
| Cấp | Huyền thoại (cắm vào `LEGENDARY_FRAMES`) |
| Ảnh đính kèm | `dramione-duo.webp` (`183×106px`, **`8.30 KB`**) & `patronus-otters.webp` (`139×114px`, **`9.26 KB`**) — đều `< 12 KB` |

---

## 2. Điểm kỹ thuật & hiệu năng chuẩn iOS Safari 16+

- **Dùng đúng DOM sẵn có của `LEGENDARY_FRAMES` (`ShoutMessageRow.ts`):** không thêm thẻ DOM mới.
- **Khớp nguyên bản gốc:** dùng đúng ảnh gốc Hermione cầm đèn lồng & Draco (góc dưới trái) cùng cụm Rái Cá Thần Hộ Mệnh (cưỡi viền góc trên phải), nền đen tuyền hoa trắng, viền trắng bạc `2px`, không có hiệu ứng bắn phép đầu đũa.
- **Thuần GPU (`opacity` & `transform`), dừng hẳn sau 2 lượt (`2 forwards`):** 7 keyframe `hpvn-lg-dr-*` bọc trong `@media (prefers-reduced-motion: no-preference)`, 0 `!important`, 0 `infinite`, 0 `filter` / `backdrop-filter` / `mix-blend-mode`.
- **Đối xứng `.is-self` & tương thích đầy đủ:** tự đối xứng góc trái/phải ở tin chính chủ; tự ẩn với `[data-offscreen]`, `.is-sonorus`, `.is-prisoner-censored`, album xếp chồng và `[data-hide-frames="true"]`.

---

## 3. Tệp bàn giao

- `public/paintings/floo-items/dramione-starlight/dramione-duo.webp` (`8.30 KB` — hình gốc đã tách nền sạch)
- `public/paintings/floo-items/dramione-starlight/patronus-otters.webp` (`9.26 KB` — hình gốc đã tách nền sạch)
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
