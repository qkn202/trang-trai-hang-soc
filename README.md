# 🏡 Trang Trại Hang Sóc & Thung Lũng Hogsmeade

> **Cozy Wizarding Farm & Valley Builder × 10-Discipline Hogwarts House Cup (7.777-Stage Trials)** — Tự tay quy hoạch **Trang Trại Hang Sóc & Thung Lũng Hogsmeade (`88×88` ô, tối đa `Lv.777.777`)**, chinh phục **6 môn khảo thí cốt lõi × `7.777` màn** (*Gác Xép Bùa Gặt Honeydukes, Dò Mìn Cổ Ngữ, Ma Trận Số Học, Bắn Cá Hồ Đen, Nối Hình Sinh Vật, Tranh Ghép Phép Thuật*) cùng **3 Bonus Arcade** (*Khảm Ngọc, Vườn Thủ PvZ, Bắn Bóng Độc Dược*) và **Môn #10 Nông Trại / Mốc Vụ Mùa** để ghi điểm **Cúp 4 Nhà HPVN**, tích luỹ **Sickle** và **Sao Phép Thuật (`🌟`)**, niệm chú gieo hạt qua **Học Viện Thần Chú Đa Ngữ (Leitner 5-Box SRS)**, đỏ lửa Lò Bánh Bà Molly và gửi Cú Đưa Thư giao hàng khắp thung lũng.

Game mô phỏng nông trại xây dựng 2.5D isometric lai **WebGL2 (có fallback Canvas 2D)** — viết bằng **TypeScript strict + Vite 6** phát hành trên **HPVN Game Zone (`/game/trang-trai-hang-soc/`)**, không dùng framework UI nặng. Lấy cảm hứng từ nguyên tác *Harry Potter* hoà quyện vòng lặp **Township × Hay Day × Gardenscapes** với kiến trúc lưu trữ & xếp hạng đồng bộ qua cầu nối **HPVN Host Bridge (`src/hpvn/bridge.ts`)**.

---

## 🎮 Chơi thử & Kiểm thử

> ⚠️ **Không double-click `index.html` để chơi.** Đây là app Vite + TypeScript — mở trực tiếp sẽ trắng trang. Hãy dùng 1 trong 2 cách dưới.

**Cách 1 — macOS, không cần Terminal (nhanh nhất):**
Double-click file [`Chơi Game.command`](./Chơi Game.command) ở thư mục game → tự cài dependencies (lần đầu), khởi động server và mở trình duyệt đúng port.

**Cách 2 — bằng Terminal:**
```bash
npm install
npm run dev
```
Mở <http://localhost:5173> (mở bằng **URL**, không phải bằng file).

**Kiểm thử tự động & Bản build sản xuất:**
```bash
npm test                         # chạy bộ unit & integration tests (Vitest)
npm run gate                     # chạy đầy đủ 8/8 cổng kiểm định (lockfile, secret scan, anti-test-gaming, tsc, sprites, HPVN policy, Vitest, build)
npm run build && npm run preview # kiểm tra kiểu TypeScript + đóng gói Vite (DAG chunk không vòng lặp)
npm run test:e2e                 # chạy Playwright E2E trên dev server
npm run test:e2e:dist            # chạy Playwright E2E trực tiếp trên bản build sản xuất dist/
```

---

## ✨ Tính năng chính

| Hệ thống | Mô tả |
|---|---|
| **Vòng lặp Sao Phép Thuật (`🌟`) × Đại Điền Trang `88×88` (`7.744` ô), Thi Công Thực Tế & Lễ Cắt Băng Khánh Thành (`🎀`)** | Khởi đầu từ thung lũng cỏ xanh rộng mở trên đại bản đồ isometric **`88×88` (`7.744` ô)** lên tới **`Lv.777.777`**. Chinh phục các môn khảo thí & nông trại để thu thập **Sao Phép Thuật (`🌟`)** và **Sickle**, mở khoá các vùng đất và xây dựng/nâng cấp công trình. Mỗi công trình có thời gian thi công riêng kèm giàn giáo gỗ 2.5D & đồng hồ đếm ngược trực tiếp trên bản đồ; rút ngắn giờ xây qua chiến thắng **Khảo Thí Pháp Thuật** hoặc **Học Viện Thần Chú Đa Ngữ** xuống sàn tối thiểu `1 tiếng`, rồi chạm **`🎀 Cắt Băng Khánh Thành!`** nhận quà chúc mừng |
| **Đại Sảnh Khảo Thí Pháp Thuật Hogwarts (`6` Môn Cốt Lõi × `7.777` Màn + `3` Bonus Arcade)** | Lộ trình `7.777` màn mỗi môn với **Pháp Thuật Đề Cử Cụ Dumbledore**, **Đại Trùm Mốc** và phần thưởng **Sickle** chuẩn hoá công bằng (`minigameRewardPricing.ts`):<br>• **Gác Xép Bùa Gặt Honeydukes (`7.777` màn):** Match-3 chủ đề nông trại & phép thuật Hogwarts<br>• **Dò Mìn Cổ Ngữ (`caro`, `7.777` màn)** · **Ma Trận Số Học (`sudoku`, `7.777` màn)** · **Bắn Cá Hồ Đen (`chess`, `7.777` màn)** · **Nối Hình Sinh Vật Huyền Bí (`blocks`, `7.777` màn)** · **Tranh Ghép Phép Thuật (`jigsaw`, `7.777` màn)**<br>• **3 Bonus Arcade độc lập (`public/minigames/`):** *Khảm Ngọc (Block Blast)*, *Vườn Thủ (PvZ)* & *Bắn Bóng Độc Dược (Bubble Shooter)* |
| **Bảng Xếp Hạng & Cúp 4 Nhà HPVN (`10` Môn — Phím `L`, 100% Người Chơi Thật)** | Bảng Xếp Hạng độc lập cho đủ **10 môn tính điểm Cúp 4 Nhà** (`6` môn cốt lõi + `3` Bonus Arcade + **Môn #10 Nông Trại / Mốc Vụ Mùa** với trần XP ngày lưu bền vững & chống quay lùi đồng hồ), đồng bộ trực tiếp qua cầu nối **HPVN Host Bridge (`src/hpvn/bridge.ts`)** |
| **60 Nhiệm Vụ Cốt Truyện 10 Chương & Đại Tiệc Mùa Gặt Hang Sóc (`30` Bậc)** | **60 nhiệm vụ biên niên sử** chia làm **10 Chương** song hành cùng **🥧 Đại Tiệc Mùa Gặt Hang Sóc (`30` bậc phần thưởng thuần hành động)** tặng Sickle, XP, `⏳ Cát Xoay Thời Gian`, `🔥 Bùa Phượng Hoàng` & Hạt Hoa Hiếm |
| **Bùa Trợ Chiến Phượng Hoàng (`🔥`) xuyên hệ thống** | Tích trữ tối đa `12 🔥` (giới hạn `1` lần/lượt thử màn để giữ cân bằng chiến thuật), kiếm từ chăm nông trại, học tập & Đơn Cú |
| **Học Viện Thần Chú Đa Ngữ Hogwarts & Sổ Tay Cổ Ngữ (Play-to-Learn 5 bộ môn)** | Nhận hạt giống & hạt hoa miễn phí `0 Sickle` kiêm rút ngắn giờ xây công trình với **5 bộ môn thần chú ngôn ngữ** (*Anh, Hàn, Hoa, TBN, Nhật*), giọng đọc Web Speech TTS, hộp ôn tập **Leitner 5-Box SRS** và **📖 Sổ Tay Cổ Ngữ (SRS Lexicon Codex)** |
| **Thung Lũng Sống Động 2.5D: WebGL2 + Fallback Canvas 2D & `625` Sprite WebP** | Toàn bộ `625` sprite WebP (`606` `SPRITE_KEYS` + `19` HUD/overlay) chuẩn **Plinth-Free WebP ≤ 150 KB**: cánh buồm *Cối Xay Gió Ottery* và guồng gỗ *Ao Hoa Súng* quay êm mượt, xưởng đỏ lửa, dân làng nhà Weasley đi dạo dọc đường lát |
| **5 Khu Đất/Vườn/Đồng Cỏ ghép rào liền mạch (`mask12`) & 22 Giống Hạt – Hoa Cảnh** | Bộ **5 công trình `2×2`** tự động xoá vách rào ngăn cách khi đặt sát nhau (`Thửa Đất Canh Tác`, `Ô Vườn Hoa Cảnh`, `Đồng Cỏ Chăn Thả`, `Vườn Bí Ngô`, `Sân Đàn Gà Mái`): kéo lướt gieo **22 giống nông sản & hoa cảnh 2.5D** qua 4 giai đoạn, chạm tưới phép *Aguamenti* giảm `25%` thời gian chờ, thả **8 loài gia súc & thú phép** trên Đồng Cỏ |
| **Hướng Dẫn Tân Thủ 6 Bước cùng Bà Molly & Sổ Hàng Xóm Tương Trợ (`N`)** | **Bà Molly Weasley** tận tình hướng dẫn 6 bước khởi nghiệp. Mở **Sổ Hàng Xóm (`N`)** kết bạn và sang thăm thung lũng `88×88` của bạn bè qua Cổng Floo (`src/hpvn/social.ts`): tưới giúp vườn, đóng hộ Đơn Cú, để lại Đèn Lồng và **Giải Cứu Khảo Thí (`1 lần/ngày/bạn`)** |
| **Lò Bánh Bà Molly & 9 nhóm xưởng thủ công** | Hàng đợi lò gạch rực lửa thời gian thực chế biến **14 đặc sản thủ công** & dùng `⏳ Cát Xoay Thời Gian` thúc chín mẻ bánh/mùa vụ |
| **Kho Nông Sản Đỏ & Bảng Đơn Hàng Cú** | Quản lý sức chứa nông sản/thành phẩm trong Kho Đỏ; nhận & giao đơn Cú nhận Sickle, XP, `🔥` & *Phích Cắm Muggle* nâng cấp Kho |
| **Đồng cỏ thú phép, Vali Bảo Tồn & Album Ếch Sô-cô-la** | Chăm sóc thú phép trong đồng cỏ & Vali Bảo Tồn và sưu tập **12 thẻ danh nhân Ếch Sô-cô-la** |
| **Ngày/đêm, 7 kiểu thời tiết & BGM Adaptive 60fps** | Bình minh, nắng ấm, hoàng hôn, đêm đom đóm; 7 kiểu thời tiết với BGM 5 mood crossfade 60fps mượt & HUD chuẩn HPVN safe-area (`--host-inset-*`) |

---

## 🕹️ Điều khiển

### Chuột / cảm ứng
| Thao tác | Kết quả |
|---|---|
| Kéo | Di chuyển camera |
| Cuộn / pinch 2 ngón | Phóng to – thu nhỏ |
| Chạm công trình / thửa ruộng / đồng cỏ | Mở bảng chi tiết xem tiến độ thi công, chọn hạt giống / hoa cảnh / thú chăn thả, tưới nước 1 chạm *Aguamenti* (`-25%` giờ chờ), xếp khay lò bánh hoặc nâng cấp sao (hit-test theo pixel alpha) |
| Quét chuột lên bong bóng | Thu hoạch bánh/áo len ra lò hoặc gặt nông sản, hoa cảnh & sản vật đồng cỏ êm mượt (không rung màn hình) |
| Kéo liên tục trên lưới | Gieo hạt liên hoàn, đặt ghép liền rào Thửa Đất / Vườn Hoa / Đồng Cỏ / Vườn Bí Ngô / Sân Đàn Gà, lát đường quê hoặc dựng hàng rào |

### Phím tắt (desktop)

| Phím | Chức năng |
|---|---|
| `W` `A` `S` `D` / mũi tên | Di chuyển camera |
| `Q` / `E` | Xoay góc nhìn 90° |
| `R` | Xoay hướng cửa công trình |
| `V` | Nhìn xuyên công trình cao |
| `G` | Kẹp gắp (gắp thành viên nhà Weasley / gia tinh) |
| `M` | Di dời công trình miễn phí |
| `X` | Chế độ dọn dẹp / ủi (xoá) |
| `B` | Vali bảo tồn sinh vật |
| `N` | Sổ Hàng Xóm & Hội Tương Trợ Thung Lũng |
| `J` | Gác Xép Bùa Gặt Honeydukes (`7.777` màn) |
| `K` | Đại Sảnh Khảo Thí Pháp Thuật Hogwarts (Dò Mìn, Số Học, Bắn Cá, Sinh Vật, Tranh Ghép + `3` Bonus Arcade: Khảm Ngọc, Vườn Thủ, Bắn Bóng Độc Dược) |
| `L` | Bảng Xếp Hạng & Cúp 4 Nhà (`10` môn: 6 môn cốt lõi + 3 Bonus Arcade + Nông Trại / Mốc Vụ Mùa) |
| `H` | Thu gọn / Mở lại toàn bộ HUD Ingame (hoặc chạm/kéo nút tròn vàng `Thu HUD` trên màn hình) |
| `P` | Chế độ chụp ảnh |

---

## 🧩 Kiến trúc

```
congviengiaitri/
├── index.html                   Entry HTML, font tiếng Việt Be Vietnam Pro (.woff2), CSP, boot shell tức thì
├── vite.config.ts               Đóng gói Vite với DAG chunk không vòng lặp (engine-core / sim-core / engine / ui-hud & quiz-*.js)
├── vitest.config.ts             Cấu hình bộ kiểm thử tự động Vitest
├── playwright.config.ts         Cấu hình bộ kiểm thử E2E Playwright (dev & dist/ preview)
├── src/
│   ├── main.ts                  Bootstrap · input loop · camera · WebGL2/Canvas2D · đặt/xây công trình · URL debug
│   ├── hpvn/                    Cầu nối HPVN (/game/trang-trai-hang-soc/): bridge.ts, exchange.ts, emoji.ts, houseCup.ts, social.ts, saveSync.ts
│   ├── styles/                  CSS tách theo domain (main.css, hpvnPolishAndDialogs.css, hudAndMatch3.css, minigameHalls.css, lazy puzzleArcadeBonus.css, leaderboardModal.css, hayDayDiegetic.css)
│   ├── engine/                  Canvas2D engine, 606 SPRITE_KEYS + WORLD_OVERLAY_SPRITE_PATHS, groundBlend, isometric, pathfinding, audio adaptive 60fps
│   ├── render/                  WebGL2 World Renderer, PBR/bloom mobile ổn định, baked atlas loader & MinigameGpuFxBatcher
│   ├── sim/                     Nguồn sự thật (bản đồ 88×88, Lv.777.777): simulation*.ts, farmScoreEngine.ts, minigameLeaderboard.ts (10 môn), candyHogwartsEngine.ts, puzzleArcadeEngine.ts, languageQuizEngine.ts, buildTransactions.ts, proofOfPlay.ts
│   ├── ui/                      HUD Township, Lễ Cắt Băng, BXH 10 môn Cúp 4 Nhà, Match-3, Đại Sảnh Khảo Thí + 3 Bonus Arcade, Học Viện Thần Chú Đa Ngữ
│   ├── data/                    catalog.ts, zones.ts (88×88), levels.ts (777.777), minigameRewardPricing.ts, minigameToolPricing.ts, match3Levels.ts (7.777), quizPacks/{en,ko,zh,es,ja}
│   └── types/game.ts            Toàn bộ kiểu dữ liệu dùng chung
├── public/
│   ├── sprites/                 625 sprite WebP 2.5D — chuẩn Plinth-Free 100% ≤ 150 KB (606 SPRITE_KEYS + 19 HUD/overlay — xem ASSETS.md)
│   ├── paintings/               303 tệp WebP (+ 12 tệp hỗ trợ Spine/Floo = 315 tệp, 0 PNG/JPG/GIF)
│   ├── minigames/               3 Bonus Arcade độc lập: block-blast.html, bubble-shooter.html, pvz.html
│   ├── audio/                   5 nhạc nền MP3 adaptive + 1 sfx_atlas.mp3 âm thanh vật lý
│   └── fonts/                   12 tệp font Be Vietnam Pro .woff2 tự host đầy đủ dấu tiếng Việt & Latin (không dùng serif)
├── scripts/                     deterministic-gate.mjs (8/8 gate) & test-hpvn-core.mjs (chính sách HPVN)
├── tests/e2e/                   Kiểm thử Playwright E2E (smoke & dist-gameplay)
├── docs/repository-map.md       Bản đồ kho mã nhanh cho AI & contributor
└── tools/                       validate-sprites.mjs, pack-atlases.mjs, compress-images.py, make-bgm.py, make-sfx.py
```

**Luồng dữ liệu:** `input → sim.update(dt) → renderer.render() → hud.refreshX()`.  
[`simulation.ts`](file:///Users/khang/congviengiaitri/src/sim/simulation.ts) là nguồn sự thật duy nhất; renderer và các modal UI chỉ đọc trạng thái từ đó.

---

## 🎨 Đồ hoạ

Game sử dụng định hướng mỹ thuật **"Canon Hang Sóc × Playrix Township 2025–2026 2.5D Cozy Farm"**:
- **Bám sát nguyên tác truyện & phim:** Nhà Hang Sóc 6 tầng vẹo vọ xây nối từ chuồng lợn đá với ống khói nghiêng & bảng `HANG SÓC`, nhà kho tôn ông Arthur thò mũi chiếc Ford Anglia xanh ngọc, lò nướng bánh táo ngoài trời của bà Molly, trạm cú Hedwig/Errol, 5 khu đất/vườn hoa/đồng cỏ/vườn bí ngô/sân đàn gà ghép rào gỗ mộc liền mạch và nhà kính Thảo Dược khung sắt ngọc lục bảo.
- **Công trình & Cây trồng Plinth-Free (không đế thớt):** Mọc trực tiếp từ thảm cỏ mượt và luống đất phù sa với bóng tiếp xúc AO ấm và hoà chân cỏ tự nhiên (`groundBlend.ts`).
- **Chất liệu 2.5D sơn ấm sắc nét:** Mặc định giữ nguyên độ nổi khối 2.5D giàu chi tiết (`toonEnabled = false` trong `spriteLoader.ts`); người chơi vẫn có thể bật chế độ viền mực nâu Storybook bất kỳ lúc nào tại **Cài đặt → Phong cách đồ hoạ**.

Nguồn ảnh, phông chữ & âm thanh:
- `public/sprites/` — **625 sprite WebP 100% Plinth-Free ≤ 150 KB** (`606` `SPRITE_KEYS` + `19` icon HUD/overlay như `ui_gift_box`) — quy chuẩn chi tiết tại [`ASSETS.md`](ASSETS.md).
- `public/paintings/` — **303 tệp WebP** (+ 12 tệp hỗ trợ Spine/Floo = 315 tệp, **0 PNG/JPG/GIF**).
- `public/audio/` — **5 nhạc nền MP3 adaptive** (*bgm_day / bgm_night / bgm_festival / bgm_rain / bgm_storm*) và **1 tệp `sfx_atlas.mp3`** âm thanh vật lý chân thực (giải mã vào `AudioBuffer` Web Audio).
- `public/fonts/` — **12 tệp `.woff2` tự host ngoại tuyến** duy nhất họ phông `Be Vietnam Pro` (400/600/700/800 đầy đủ dấu tiếng Việt & Latin; không dùng font serif theo chính sách HPVN).

---

## 🛠 Công cụ kiểm tra & Gỡ lỗi

```bash
npm test                                       # chạy toàn bộ unit & integration tests (Vitest)
npm run gate                                   # chạy đầy đủ 8/8 cổng kiểm định trước khi phát hành
node tools/validate-sprites.mjs                # kiểm tra toàn bộ 606 SPRITE_KEYS / 625 WebP (kích thước, alpha, ≤ 150 KB)
node scripts/test-hpvn-core.mjs                # kiểm định chính sách HPVN (WebP, không serif/emoji thô/localStorage)
python3 tools/preview-toon.py in.png out.png   # xem trước art khi bật bộ lọc viền nâu Storybook
python3 tools/make-bgm.py                      # sinh lại các bản nhạc nền MP3 (cần numpy)
python3 tools/make-sfx.py                      # sinh lại sfx_atlas.mp3 âm thanh vật lý (cần numpy)
```

### URL debug (dev server)

```
?preview=100                       # mở toàn cảnh Thung Lũng Hang Sóc – Hogsmeade cấp 100 (chỉ hoạt động ở dev/sandbox)
?tutorial=reset                    # khởi động lại luồng Hướng Dẫn Tân Thủ 6 Bước cùng Bà Molly (hỗ trợ &tstep=0..5 hoặc ?tutorial=0)
?time=dawn|day|dusk|night          # ép thời điểm trong ngày
?weather=clear|cloudy|rain|storm|snow|fog|fireflies   # ép hiệu ứng thời tiết
?zoom=0.92&cx=16.2&cy=20.2         # vị trí & độ phóng camera
?rot=1|2|3                         # xoay góc nhìn 90°/180°/270°
?cutaway=1                         # bật chế độ nhìn xuyên công trình cao
?heatmap=cleanliness               # bật bản đồ nhiệt vận hành
?fireworks=1                       # bắn pháo hoa lễ hội ngay khi mở
?dialog=feast                      # mở trực tiếp Đại Tiệc Mùa Gặt Hang Sóc (30 bậc phần thưởng)
?dialog=orders                     # mở trực tiếp Bảng Đơn Hàng Cú Đưa Thư
?dialog=seeds                      # mở trực tiếp Túi Hạt Giống Gieo Nhanh (22 hạt & hoa; hỗ trợ &sfilter=flowers|crops|all)
?dialog=pasture                    # mở trực tiếp Khay Chọn Thú Chăn Thả (Đồng Cỏ ghép liền rào)
?dialog=seedquiz&lang=en           # mở Học Viện Thần Chú Đa Ngữ Hogwarts (en|ko|zh|es|ja, kèm &sqtab=codex&crop=...&tier=...&qformat=...)
?dialog=bakery                     # mở trực tiếp khay Lò Bánh Bà Molly
?dialog=barn                       # mở trực tiếp Kho Nông Sản Đỏ & Lò Rèn Bùa Phượng Hoàng
?dialog=match3&m3level=160         # mở trực tiếp Gác Xép Bùa Gặt Honeydukes ở màn chỉ định (1–7.777)
?dialog=caro|sudoku|chess|blocks|jigsaw # mở trực tiếp từng môn trong Đại Sảnh Khảo Thí (hoặc ?dialog=puzzle&pmode=...)
?dialog=leaderboard&lbgame=chess   # mở trực tiếp Bảng Xếp Hạng 10 môn Cúp 4 Nhà
?dialog=neighbors                  # mở trực tiếp Sổ Hàng Xóm & Kết Giao Người Chơi Thật (0 NPC)
?visit=<neighborId>                # ghé thăm trực tiếp thung lũng của người bạn đã kết giao
?dialog=workshop|suitcase|album|finance
```

---

## 🌐 Tích hợp HPVN Game Zone (Host Bridge & Cloud Save)

Trang Trại Hang Sóc chạy nhúng trong **HPVN Game Zone** tại đường dẫn `/game/trang-trai-hang-soc/` thông qua giao thức `postMessage` trong [`src/hpvn/bridge.ts`](src/hpvn/bridge.ts) (không chạy Cloudflare Worker `server/` hay `localStorage` độc lập ở môi trường sản xuất):

- **Lưu trữ & Đồng bộ Nông trại (`flushFarmSave`):** Mọi trạng thái thung lũng (`88×88`), kho nông sản, tiến độ minigame & chống gian lận được đẩy về máy chủ HPVN qua cầu nối `bridge.ts`, kèm cơ chế flush đồng bộ tức thì trên `pagehide` / `visibilitychange:hidden`.
- **Kinh tế Sickle thống nhất:** Tiền tệ duy nhất là **Sickle**, đồng bộ hai chiều với ví HPVN qua [`src/hpvn/exchange.ts`](src/hpvn/exchange.ts) và kiểm định delta kinh tế (`verifyFarmEconomyDelta`).
- **Cúp 4 Nhà & Bảng Xếp Hạng `10` Môn:** Kết nối trực tiếp qua [`src/hpvn/houseCup.ts`](src/hpvn/houseCup.ts) và [`src/sim/minigameLeaderboard.ts`](src/sim/minigameLeaderboard.ts) (6 môn cốt lõi + 3 Bonus Arcade + Nông Trại / Mốc Vụ Mùa).
- **Hàng xóm & Tương trợ (`src/hpvn/social.ts`):** Kết giao người chơi thật, ghé thăm thung lũng `88×88`, tưới vườn, đóng Đơn Cú và Giải Cứu Khảo Thí (`1 lần/ngày/bạn`).

---

## 📚 Tài liệu liên quan

| File | Dành cho |
|---|---|
| [`AGENTS.md`](AGENTS.md) | Agent & developer — ranh giới công việc, quy tắc bắt buộc, kiến trúc & lệnh kiểm tra |
| [`ASSETS.md`](ASSETS.md) | Artist — style guide Canon Hang Sóc × Playrix Township 2.5D & danh mục đầy đủ 625 sprite WebP |
| [`docs/repository-map.md`](docs/repository-map.md) | Bản đồ kho mã nguồn & 8 cổng kiểm định tự động |

---

## 🧰 Công nghệ

TypeScript (strict) · Vite 6 (DAG code-splitting không vòng lặp) · Vitest · Playwright E2E · WebGL2 + Canvas 2D Fallback · State thuần trong `sim/simulation.ts` · HPVN Host Bridge (`postMessage`) · Web Audio API (`AudioBuffer` SFX Atlas + Adaptive BGM 60fps) · Web Speech TTS · Self-hosted `Be Vietnam Pro` `.woff2` Fonts

Không dependency runtime nào ngoài `input-switch-polyfill`.
