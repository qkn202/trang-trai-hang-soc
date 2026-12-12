# Handoff Mạng Floo (HPVNN) — Bộ 4 Khung Huyền Thoại Động Hạng 1 Tuần: Khảm Ngọc, Vườn Thủ, Nông Trại & Bắn Bóng Độc Dược (THỜI HẠN 7 NGÀY)

Tài liệu bàn giao tích hợp **4 khung bong bóng chat Huyền thoại có hiệu ứng động** chuẩn kiến trúc `LEGENDARY_FRAMES` & hiệu năng iOS Safari 16+ (cùng style với `crystal-mine` và `hao-quang-lung-bien`):

> **CHÍNH SÁCH TRAO THƯỞNG & THỜI HẠN (CHỐT):**
> - **Đối tượng nhận:** Các khung mới của mini-game sẽ được **trao cho người đạt Hạng 1 tuần của từng trò chơi tương ứng** (`block_blast` → `champ-block-blast`, `pvz` → `champ-pvz`, `farm` → `champ-farm`, `bubble_shooter` → `champ-bubble-shooter`). Không mở bán ở Hẻm Xéo.
> - **Mốc áp dụng khởi điểm (QUAN TRỌNG):** **Bắt đầu trao từ người đạt Hạng 1 của TUẦN TRƯỚC** (cấp ngay cho chủ nhân Hạng 1 của từng trò chơi trong kỳ tuần vừa chốt trước thời điểm triển khai, sau đó tiếp tục tự động trao định kỳ vào mốc chốt sổ **`17:00 Thứ Sáu` (UTC+7)** hàng tuần).
> - **Thời hạn sử dụng:** **CHỈ 7 NGÀY (`168 giờ`)** mỗi đợt — tính từ **`17:00 Thứ Sáu` (UTC+7)** đến **`17:00 Thứ Sáu` tuần kế tiếp** (`ability: "chat-frame-lease"`, `durationHours: 168`, `permanentOnPurchase: false`). Hết 7 ngày khung tự động hết hạn, trừ khi người chơi tiếp tục giữ Hạng 1 ở tuần mới. *(Khác với 2 khung `hufflepuff-honey-candy` và `dramione-starlight` có thời hạn **vĩnh viễn**.)*

| Bộ môn tuần (`discipline`) | Mã khung (`data-store-frame`) | Tên hiển thị tiếng Việt | Phương án chốt & Hiệu ứng động (`2 forwards`) | Thời hạn | Ảnh WebP phẳng (`< 12 KB`) |
|---|---|---|---|---|---|
| `block_blast` (Hạng 1 tuần) | `champ-block-blast` | **Quán Quân Khảm Ngọc** | **A1 — Nhung Hồng Ngọc**: Hình A (Khối Ngọc Gốc) nhún bật, nền nhung đỏ hồng ngọc, viền đá quý 2.5px + 2 chùm tinh thể tứ sắc bay lên | **7 ngày (`168h`)** | `champ-block-blast.webp` (`7.60 KB`) |
| `pvz` (Hạng 1 tuần) | `champ-pvz` | **Quán Quân Vườn Thủ** | **B2 — Nhà Kính Ánh Trăng**: Hình B (Hướng Dương Hiệp Sĩ) nhún đà, nền xanh cổ vịt ngọc bích đêm, viền ngọc lam–cốm 2.5px + 2 đợt đom đóm ngọc bích | **7 ngày (`168h`)** | `champ-pvz.webp` (`8.63 KB`) |
| `farm` (Hạng 1 tuần) | `champ-farm` | **Quán Quân Nông Trại** | **C3 — Đêm Trăng Đồng Lúa**: Hình C (Cối Xay Gió Hang Sóc) đung đưa êm, nền chàm đêm trăng thu, viền vàng mật–lam trăng 2.5px + 2 đợt đom đóm trăng vàng | **7 ngày (`168h`)** | `champ-farm.webp` (`8.09 KB`) |
| `bubble_shooter` (Hạng 1 tuần) | `champ-bubble-shooter` | **Quán Quân Bắn Bóng Độc Dược** | **C3 — Ngọc Lam Bong Bóng**: Hình C (Bình Độc Dược Có Cánh Phun Bóng) nhún bay nhẹ, nền xanh ngọc lam sâu, viền băng–hồng 2.5px + 2 đợt bong bóng xà cừ rỗng óng ánh bay lên | **7 ngày (`168h`)** | `champ-bubble-shooter.webp` (`8.64 KB`) |

---

## 1. Tuân thủ 100% quy chuẩn hiệu năng iOS Safari 16+ (`floo-animated-chat-frame`)

- **Dùng nguyên DOM có sẵn của `LEGENDARY_FRAMES`**: `.shout-lg-fx > (.shout-lg-aura, .shout-lg-rim, .shout-lg-clip > (.shout-lg-b, .shout-lg-band, .shout-lg-a, .shout-lg-top))` + `.shout-lg-shine` trên `.shout-message-author`. Không thêm thẻ DOM mới.
- **Thuần GPU (`opacity` & `transform`)**: Toàn bộ `@keyframes` mang tiền tố `hpvn-lg-*`, chỉ đổi `opacity` và `transform`.
- **Không `infinite`**: Mọi hiệu ứng chạy đúng `2 forwards` rồi dừng đẹp ở trạng thái tĩnh (0% GPU sau ~8 giây).
- **An toàn giảm chuyển động & ngoài màn hình**: Bọc trong `@media (prefers-reduced-motion: no-preference)`, dừng ngoài màn hình qua `[data-offscreen]`, tự ẩn ở `.is-sonorus`, `.is-prisoner-censored`, `:has(.shout-image-album.is-stack)`, `[data-hide-frames="true"]`.
- **Không vi phạm giới hạn `05-floo`**: `0` `!important`, `0` `filter`, `0` `backdrop-filter`, `0` `mix-blend-mode`, `0` `@property`, `0` PNG / `image-set`, mỗi ảnh WebP phẳng đều `< 12 KB`.

---

## 2. Các bước cắm vào repo HPVNN

1. Copy 4 file WebP phẳng (`< 12 KB` mỗi tệp) từ `public/paintings/floo-items/minigame-champions/` sang `client/public/images/floo-items/minigame-champions/`:
   - `champ-block-blast.webp` (`7.60 KB` — Hình A)
   - `champ-pvz.webp` (`8.63 KB` — Hình B)
   - `champ-farm.webp` (`8.09 KB` — Hình C)
   - `champ-bubble-shooter.webp` (`8.64 KB` — Hình C)
2. Nhúng `minigame-champions-animated-floo.css` vào `client/app/styles/05-floo/20-store-appearance.css` (hoặc tách file mới trong `05-floo/` và import nếu chạm trần 1800 dòng/tệp).
3. Thêm 4 key `"champ-block-blast"`, `"champ-bubble-shooter"`, `"champ-farm"`, `"champ-pvz"` vào:
   - `LEGENDARY_FRAMES` trong `client/app/components/ShoutMessageRow.ts`
   - `client/features/floo/model/itemAppearanceKeys.json` (xếp theo chữ cái)
   - Job chốt sổ Cúp Tuần **`17:00 Thứ Sáu` (UTC+7)** (**áp dụng bắt đầu từ Hạng 1 của tuần trước** — chạy cấp bổ sung 1 lần cho người đạt Hạng 1 từng trò chơi ở kỳ tuần trước, rồi tiếp tục chạy định kỳ hàng tuần): trao lease `chat-frame-lease` (`permanentOnPurchase: false`, `durationHours: 168`) thời hạn **đúng 7 ngày** cho duy nhất người đạt **Hạng 1 tuần** của từng bộ môn tương ứng `block_blast` (`champ-block-blast`), `pvz` (`champ-pvz`), `farm` (`champ-farm`), và `bubble_shooter` (`champ-bubble-shooter`). Hết 7 ngày tự thu hồi nếu không giữ tiếp Hạng 1 tuần sau.
