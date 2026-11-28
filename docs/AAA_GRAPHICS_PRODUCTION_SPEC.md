# Đặc Tả Kỹ Thuật Sản Xuất Đồ Họa AAA — Trang Trại Hang Sóc & Thung Lũng Hogsmeade

Tài liệu khóa chuẩn kỹ thuật cho **5 Trụ cột Đồ họa AAA** (đồng bộ trực tiếp với runtime `WebGL2WorldRenderer`, `SpriteRegistry`, `SpineSlotAdapter` và các công cụ trong `tools/`). Artist, 3D/Blender, Spine Animator và Sound Designer chỉ cần xuất đúng định dạng trong tài liệu này — engine sẽ tự nhận và hiển thị ngay mà không cần sửa code.

---

## Trụ cột 1 — Asset 3D-to-2.5D Độ Phân Giải Cao & PBR-Lite Material Maps

### 1.1. Chuẩn độ phân giải nguồn (`public/sprites/*.webp`)
- **Công trình lớn (`3×3`, Landmark):** `768×768` → `1024×1024 px` (RGBA nền trong suốt, Plinth-Free, không viền trắng).
- **Nhà & Xưởng (`2×2`):** `512×512` → `640×640 px`.
- **Cây, Thú nuôi, Dân làng, Đạo cụ (`1×1`):** `256×256` → `384×384 px`.
- **Biểu tượng HUD / Match-3 (`ui_icon_*`, `m3_*`):** `192×192` → `256×256 px`.

### 1.2. Thiết lập góc chiếu & ánh sáng chuẩn (Blender Orthographic)
- **Camera:** Orthographic Isometric `2:1` (`rotation_euler = (60°, 0°, 45°)` hoặc true dimetric `pitch = 26.565°` cho tỷ lệ pixel `TILE_W : TILE_H = 2 : 1`).
- **Hướng nắng chuẩn:** Tây-Bắc (`sunDir ≈ normalize(-0.42, -0.52, 0.74)`), ánh sáng ấm đồng quê Playrix Township; không bake bóng đổ nền cứng vào albedo (bóng nghiêng do GPU `SHADOW_VS/FS` chiếu động theo giờ trong ngày).

### 1.3. Bản đồ vật liệu kèm theo (`public/materials/`)
Đăng ký khóa đã có map thật trong `public/materials/materials-manifest.json` (tránh HTTP 404 cho các sprite chưa nâng cấp):
```json
{
  "version": 1,
  "entries": {
    "burrow_house_canon": {
      "normal": "burrow_house_canon_normal.webp",
      "mask": "burrow_house_canon_mask.webp",
      "authoredRes": 768
    }
  }
}
```
- **`<key>_normal.webp` (Tangent/Screen-Space Normal):**
  - `R = nx * 0.5 + 0.5` (`+X` sang phải màn hình)
  - `G = ny * 0.5 + 0.5` (`+Y` xuống dưới màn hình, mặt mái hướng lên trời mang giá trị `G < 0.5`)
  - `B = nz * 0.5 + 0.5` (engine tái tạo `nz = sqrt(1 - nx² - ny²)` tự động trong shader)
- **`<key>_mask.webp` (PBR-Lite Material Channels):**
  - `R` = **Emissive Mask (`0..255`)**: chỉ tô sáng ô cửa sổ, lò sưởi, ngọn lửa phép, đèn lồng.
  - `G` = **Specular / Glossiness (`0..255`)**: kính nhà kính `210–245`, mái ngói tráng men / kim loại đồng `140–190`, gỗ đánh bóng `80–110`, đất/cỏ/vải mờ `10–35`.
  - `B` = **Winter Snow Cap Mask (`0..255`)**: vùng mái/tán đón tuyết mùa Đông Yule.
  - `A` = **Rain Wetness Multiplier (`0..255`)**: mức tăng phản xạ ướt khi trời mưa.

---

## Trụ cột 2 — Pre-Baked KTX2 Multi-Format Atlas & `hitmasks.bin`

### 2.1. Công cụ đóng gói offline (`tools/pack-atlases.mjs`)
- Chạy `npm run bake:atlases` (chỉ đọc `public/sprites/*.webp`, **không bao giờ sửa file của artist**):
  - Sinh `public/atlases/atlas-manifest.json` (bảng toạ độ UV đóng gói sẵn + danh sách layer).
  - Sinh `public/atlases/hitmasks.bin` (mặt nạ click 1-bit tỉ lệ 1/4 độ phân giải → `0ms` CPU `getImageData` khi khởi động).
- Khi máy build có `toktx` (KTX-Software / Basis Universal), chạy `npm run bake:atlases -- --ktx2` để xuất trực tiếp các layer nén phần cứng GPU (kèm đủ chuỗi mipmap):
  - **iOS / Android mới:** `ASTC 4×4 sRGB` (`--encode uastc --uastc_quality 2 --genmipmap`) → `world_astc_L*.ktx2`.
  - **Desktop:** `BC7 sRGB` → `world_bc7_L*.ktx2`.
  - **Fallback GPU cũ:** `ETC2 RGBA8 sRGB` → `world_etc2_L*.ktx2`.
- **Ngân sách VRAM mục tiêu:** Mobile `<= 40 MB` (giữ nguyên độ nét `256px` không cần hạ `128px`), Desktop `<= 85 MB`.

---

## Trụ cột 3 — Spine 2D Nghệ Thuật Tách Khớp (`public/paintings/spine/`)

### 3.1. Chuẩn bộ phận & overpaint khớp
- **Tuyệt đối không cắt thẳng từ 1 ảnh phẳng rồi kéo sọc dọc.** Mọi khớp xoay (cổ, vai, khuỷu, hông, gối, nắp lò) phải vẽ **bù nền (overpaint) ít nhất `12–16px`** dưới vùng chồng lấp.
- Tích hợp hỗ trợ **Spine 4.1/4.2 Weighted Mesh** (`type: "mesh"` với bone weights & triangles), **Crossfade Blending (`0.22s`)** và **chớp mắt tự nhiên (eyelid blink slot)** ngay trong `SpinePoseEvaluator` + `SpineSlotAdapter`.

### 3.2. Danh sách clip bắt buộc theo nhóm
| Nhóm | Tệp bundle (`public/paintings/spine/`) | Clip bắt buộc |
|---|---|---|
| **Dân làng (6+ nhân vật)** | `villagers.skel.json` + `.atlas` + `_atlas.webp` | `idle`, `walk`, `work`, `greet`, `carry` |
| **Xưởng sản xuất lõi** | `workshops.skel.json` + `.atlas` + `_atlas.webp` | `idle`, `working`, `ready` |
| **Thú nuôi & Sinh vật** | `beasts.skel.json` + `.atlas` + `_atlas.webp` | `idle_eat`, `walk`, `sleep`, `happy_harvest` |

---

## Trụ cột 4 — Địa Hình, Chuyển Tiếp Vẽ Tay & GPU Particle Sprite-Sheet Atlas

### 4.1. Bản đồ 4×4 GPU Particle Atlas (`public/paintings/fx_particle_atlas.webp` — `512×512`)
Mỗi ô kích thước `128×128 px`, nền trong suốt RGBA:
| Ô (Index) | Nội dung | Công dụng trong WebGL2 `PARTICLE_FS` |
|---:|---|---|
| `0–3` | Khói lò bánh / hơi nước ấm (4 biến thể mềm) | Ống khói Hang Sóc, Lò Bánh Bà Molly, Vạc Độc Dược |
| `4–5` | Tinh thể tuyết 6 cánh sắc nét (2 kiểu) | Mùa Đông / Lễ Hội Yule |
| `6` | Hạt tuyết tròn bông mềm | Tuyết chiều sâu xa |
| `7` | Đốm sáng ma thuật & Đom đóm (lõi sao + quầng mềm) | Đêm, Bụi Phép, Lò Sưởi Floo |
| `8` | Cánh hoa đào / cánh hoa mùa xuân | Gió mùa Xuân & thu hoạch hoa |
| `9` | Lá phong thu vàng cam | Gió mùa Thu |
| `10` | Bông lúa mì / rơm vàng | Thu hoạch nông sản |
| `11` | Giọt nước trong suốt bắn tóe | Tưới nước *Aguamenti* & mưa |
| `12` | Ngôi sao lấp lánh 4 cánh | Nâng sao, Cắt băng, Cây chín |
| `13` | Dấu chân in mờ trên tuyết / đất ẩm | Dấu chân tạm thời sau dân làng mùa Đông & mưa |
| `14` | Tia lửa lò rèn / ngọn lửa vàng | Xưởng đang hoạt động & Bếp Bia Bơ |
| `15` | Lông vũ / Bụi vàng Niffler | Chăm thú chuồng & thu hoạch đồng cỏ |

---

## Trụ cột 5 — UI 9-Slice Diegetic & Spatial Foley Audio

### 5.1. Bộ tài nguyên UI 9-Slice (`public/paintings/ui/`)
- `dialog_oak_frame_9s.webp` (`192×192`, vùng lát cắt `border-image-slice: 44`): khung gỗ sồi chạm khắc bo góc ấm, viền chỉ đồng cổ.
- `parchment_grain.webp` (`256×256` seamless tile): vân giấy da ấm tinh tế lót nền modal (opacity nhẹ, không giảm tương phản WCAG AA).
- `brass_header_crest.webp`: đường chỉ đồng mảnh nhấn tiêu đề hộp thoại.

### 5.2. Chuẩn âm thanh Foley & Spatial Ambience (`public/audio/`)
- Định dạng bản ghi nguồn: `48 kHz mono`, chuẩn hóa `-14 LUFS`, cắt sạch khoảng lặng đầu (`< 5ms`), tối thiểu `3–4` biến thể cho mỗi hành động tần suất cao (gieo, tưới, gặt, mở kho, đồng xu, bước chân trên cỏ/đá/tuyết).
- Runtime `MagicalAudio` tự áp **biến thiên cao độ vi mô (`±5–7%`)** & **lọc sắc âm nhẹ** chống lặp máy móc, đồng thời tự pha **âm thanh không gian (Spatial Ambient)** theo vị trí camera tới Sông Ottery (suối chảy) và cụm Hang Sóc / Xưởng đang chạy (tiếng lò ấm, chim đồng quê).
