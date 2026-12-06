# AGENTS.md — Trang Trại Hang Sóc & Thung Lũng Hogsmeade

Dành cho các agent/người làm việc trên repo này. **Đọc file này trước khi sửa code.**

---

## 0. Ranh giới công việc (quan trọng nhất)

Có **hai nhóm người làm việc song song** trên repo này:

| Nhóm | Phạm vi | Không được đụng |
|---|---|---|
| **Agent / developer** | Toàn bộ `src/`, `public/paintings/`, `tools/`, config, build | — |
| **Artist (người vẽ asset)** | **Chỉ** `public/sprites/*.webp` | Mọi thứ trong `src/`, `tools/`, `dist/`, config |

### Nếu bạn là artist
- Đọc [`ASSETS.md`](ASSETS.md) — toàn bộ style guide **Canon Hang Sóc × Playrix Township 2.5D Cozy Farm** (cùng quy chuẩn Plinth-Free), bảng màu, quy tắc kích thước, danh mục **625 sprite WebP** (`public/sprites/*.webp`: `606` `SPRITE_KEYS` + `19` icon HUD/overlay, mọi ảnh ≤ `150 KB`, không dùng PNG/JPG/GIF trong `public/`).
- Chỉ ghi đè file WebP trong `public/sprites/`, **giữ nguyên tên file**.
- Chạy `node tools/validate-sprites.mjs` trước khi bàn giao.
- Xem trước hậu kỳ viền nâu tuỳ chọn bằng `python3 tools/preview-toon.py <file.png> out.png`.
- **Không sửa** `src/engine/spriteLoader.ts` (danh sách key), `src/data/catalog.ts`, hay bất kỳ file `.ts` nào.
- Nếu cần thêm sprite mới: báo lại để agent thêm key vào loader, không tự thêm.

### Nếu bạn là agent/dev
- Được sửa mọi thứ trong `src/`.
- **Không** sửa `public/sprites/*.webp` (asset do artist lo) — trừ khi được yêu cầu rõ ràng.
- Không đổi tên file trong `public/sprites/`.
- Khi thêm sprite mới: thêm key vào `SPRITE_KEYS` (`src/engine/spriteLoader.ts`) **và** thêm vào `REQUIRED` trong `tools/validate-sprites.mjs` (cập nhật cả `ASSETS.md`).
- Base path phát hành trên HPVN: `/game/trang-trai-hang-soc/` (mọi đường dẫn asset tĩnh dùng `/game/trang-trai-hang-soc/sprites/<key>.webp` hoặc helper `iconHtml()` trong `src/hpvn/emoji.ts`).

---

## 1. Cấu trúc dự án

```
congviengiaitri/
├── index.html                 # Entry HTML, preload font tiếng Việt tự host (Be Vietnam Pro .woff2), CSP, boot shell tức thì
├── vite.config.ts             # Cấu hình build Vite (DAG chunk không vòng lặp: engine-core/sim-core/engine/ui-hud & quiz-*.js)
├── vitest.config.ts           # Cấu hình kiểm thử tự động Vitest
├── playwright.config.ts       # Cấu hình kiểm thử E2E Playwright (dev & dist/ preview)
├── src/
│   ├── main.ts                # Bootstrap, input loop, camera, build/place/unveil/greet logic, URL debug
│   ├── hpvn/                  # Cầu nối HPVN (/game/trang-trai-hang-soc/), safe-area host insets, Sickle bridge, bộ lọc emoji → sprite WebP (emoji.ts), Cúp 4 Nhà & thanh màn chơi
│   ├── styles/                # Tách CSS theo domain: main.css (< 8.500 dòng, tokens ở :root), hpvnPolishAndDialogs.css, hudAndMatch3.css, minigameHalls.css, puzzleArcadeBonus.css (lazy-load theo modal), leaderboardModal.css, hayDayDiegetic.css
│   ├── engine/
│   │   ├── isometric.ts       # Toạ độ lưới ↔ pixel, phép chiếu isometric, xoay 90°
│   │   ├── renderer.ts        # Vẽ thung lũng 88×88 sống động: cánh cối xay & guồng nước xoay, giàn giáo & băng khánh thành, dân làng đi dạo, ruộng 4 giai đoạn, mask12
│   │   ├── spriteLoader.ts    # Nạp + cache 606 SPRITE_KEYS + WORLD_OVERLAY_SPRITE_PATHS (ui_gift_box) 100% Plinth-Free WebP, mask12, mipmap 0.5x, 1-bit alpha hit-test
│   │   ├── groundBlend.ts     # Hoà chân tường công trình tự nhiên vào thảm cỏ nắng ấm (PLINTH_KEYS chỉ còn 2 mục đế băng Yule)
│   │   ├── toon.ts            # Hậu kỳ tuỳ chọn Sunlit Storybook (mặc định tắt để giữ chất sơn 2.5D Playrix)
│   │   ├── waterOutlines.ts   # Tách viền bờ hồ: loop bờ nước + Catmull-Rom + lớp bọt/sand
│   │   ├── pathfinding.ts     # Tìm đường cho gia đình Weasley & gia tinh
│   │   ├── audio.ts           # Nhạc nền ADAPTIVE (5 MP3, crossfade 60fps mượt) & SFX vật lý từ sfx_atlas.mp3 + Web Audio
│   │   ├── bgmMood.ts         # Pure function pickBgmMood(timeOfDay, weather, festival) → 5 mood (BGM adaptive theo thời tiết)
│   │   ├── juiceFx.ts         # Hậu kỳ canvas: ScreenShake / Flash / Confetti / MicroFX (reduced-motion aware, không DOM)
│   │   └── __tests__/         # Unit tests cho isometric, pathfinding, renderer, audio, juiceFx & pickBgmMood
│   ├── render/                # WebGL2 World Renderer, PBR/bloom mobile ổn định, baked atlas loader & MinigameGpuFxBatcher
│   ├── sim/
│   │   ├── simulation.ts      # Nguồn sự thật (bản đồ 88×88, tối đa Lv.777.777): Sao Phép Thuật, giờ xây & Cắt Băng, Đại Tiệc 30 bậc, dân làng, Kho Đỏ, Đơn Cú, xưởng, ruộng
│   │   ├── farmScoreEngine.ts # Chấm điểm Mốc Vụ Mùa Nông Trại (trần XP ngày lưu bền vững + chống quay lùi đồng hồ)
│   │   ├── neighborSocial.ts  # Sổ Hàng Xóm, thăm thung lũng 88×88, trợ giúp vườn/Đơn Cú & Giải Cứu Khảo Thí 1 lần/ngày/bạn
│   │   ├── minigameLeaderboard.ts # Bảng xếp hạng & Cúp 4 Nhà gồm 10 môn tính điểm (6 môn cốt lõi + 3 Bonus Arcade + Nông Trại / Mốc Vụ Mùa)
│   │   ├── candyHogwartsEngine.ts # Engine Gác Xép Bùa Gặt Honeydukes (7.777 màn)
│   │   ├── puzzleArcadeEngine.ts  # Barrel các engine Đại Sảnh Khảo Thí đang chạy (Dò Mìn, Số Học, Bắn Cá, Sinh Vật, Tranh Ghép)
│   │   ├── languageQuizEngine.ts  # Engine Học Viện Thần Chú Đa Ngữ 5 bộ môn, Leitner 5-Box SRS & Web Speech TTS
│   │   ├── buildTransactions.ts   # Giao dịch xây dựng Undo/Redo bảo toàn ví Sickle & Sao
│   │   ├── proofOfPlay.ts         # Ghi nhận & xác thực Proof-of-Play chống gian lận
│   │   └── __tests__/             # Unit & integration tests (Vitest)
│   ├── ui/
│   │   ├── hud.ts             # Điều phối HUD chính (tách sang hudShell, hudHeaderAndDock, hudQuestsAndSettings, hudFarmAndWorkshop, hudSocialAndTutorial, hudInspector)
│   │   ├── hayDayRadialWheel.ts # Vòng công cụ gieo/thu hoạch & popover thăm vườn/cây ăn quả trên canvas
│   │   ├── countyFairPanel.ts # Bảng Hội Chợ Mùa Gặt & tem điểm danh 7 ngày
│   │   ├── leaderboardModal.ts # Bảng Xếp Hạng 10 môn Cúp 4 Nhà (tab BXH của #albumDialog)
│   │   ├── match3Modal.ts     # Giao diện fullscreen Gác Xép Bùa Gặt Honeydukes (lazy-load)
│   │   ├── puzzleArcadeModal.ts # Giao diện fullscreen Đại Sảnh Khảo Thí + 3 Bonus Arcade (Khảm Ngọc / Vườn Thủ / Bắn Bóng qua bonusArcadeBridge.ts)
│   │   ├── seedQuizModal.ts   # Giao diện Học Viện Thần Chú Đa Ngữ & Sổ Tay Cổ Ngữ (SRS Lexicon Codex)
│   │   ├── errorMonitor.ts    # Bắt unhandled error → banner thân thiện
│   │   ├── haptics.ts         # Haptic nhẹ qua navigator.vibrate (guarded)
│   │   └── accessibility.ts   # A11y: live-region announce + mirror trạng thái nông trại cho screen reader
│   ├── data/                  # Nội dung tĩnh: catalog, zones (88×88), levels (777.777), quests, minigameRewardPricing, minigameToolPricing, match3Levels (7.777), quizPacks/{en,ko,zh,es,ja}…
│   └── types/game.ts          # Toàn bộ type dùng chung
├── public/
│   ├── sprites/               # 625 sprite WebP 100% Plinth-Free (606 SPRITE_KEYS + 19 HUD/overlay) — ARTIST SỞ HỮU
│   ├── paintings/             # 303 tệp WebP tranh nền/đạo cụ (+ 12 tệp hỗ trợ Spine/Floo = 315 tệp, ≤ 150 KB/ảnh, 0 PNG/JPG/GIF)
│   ├── minigames/             # 3 Bonus Arcade độc lập (block-blast.html, bubble-shooter.html, pvz.html)
│   ├── audio/                 # 5 nhạc nền MP3 adaptive + 1 sfx_atlas.mp3 vật lý
│   └── fonts/                 # 12 tệp font Be Vietnam Pro .woff2 tự host đầy đủ dấu tiếng Việt & Latin (không dùng serif/Playfair)
├── scripts/
│   ├── deterministic-gate.mjs # 8/8 cổng kiểm định tự động (lockfile, secret, anti-test-gaming, tsc, sprites, HPVN policy, Vitest, build)
│   └── test-hpvn-core.mjs     # Kiểm định chính sách HPVN (WebP ≤ 150 KB, không serif/emoji thô/localStorage ngoài phép)
├── tools/
│   ├── validate-sprites.mjs   # Kiểm tra bộ sprite WebP (artist + agent)
│   ├── preview-toon.py        # Xem trước hậu kỳ Sunlit Storybook toon
│   ├── make-bgm.py            # Sinh 5 bản nhạc nền MP3 (python3 + numpy)
│   └── make-sfx.py            # Sinh sfx_atlas.mp3 âm thanh vật lý chân thực (python3 + numpy)
├── tests/e2e/                 # Kiểm thử Playwright E2E (dev & dist/ preview)
├── docs/repository-map.md     # Bản đồ kho mã nhanh cho AI/contributor
├── ASSETS.md                  # Style guide & danh mục 625 sprite WebP cho artist
├── README.md                  # Tổng quan dự án, tính năng & hướng dẫn chạy
└── AGENTS.md                  # File này
```

---

## 2. Kiến trúc

### Vòng lặp game
```
main.ts
  ├─ rAF loop
  │   ├─ sim.update(dt)          # ruộng 4 giai đoạn, hàng đợi xưởng, Đơn Hàng Cú, thời gian, thời tiết, dân làng
  │   ├─ renderer.render(...)    # vẽ thung lũng sông Ottery, ruộng cây trồng, công trình, bong bóng thu hoạch, thời tiết
  │   └─ hud.refreshX()          # cập nhật DOM HUD Township + đồng hồ đếm ngược lò bánh/ruộng (chỉ khi cần)
  └─ input: pointer / keyboard / pinch
```

### Luồng dữ liệu & Kinh tế lai (Hybrid Loop)
- **Sim là nguồn sự thật.** `src/sim/simulation.ts` giữ toàn bộ state:
  - Kinh tế xây dựng & khảo thí pháp thuật: `magicStars` (mở rộng bản đồ `88×88` tới `Lv.777.777`), thời gian thi công riêng theo cấp (`6 phút → tối đa 3 ngày`, hiện đồng hồ đếm ngược trực tiếp trên bản đồ; rút ngắn qua chiến thắng **Khảo Thí Pháp Thuật** hoặc **Học Viện Thần Chú Đa Ngữ** tới sàn tối thiểu `1 tiếng`), `featuredDiscipline` (*Pháp Thuật Đề Cử Cụ Dumbledore*), `phoenixTalismans` (`🔥` tối đa `12`, khoá tối đa `1` lần/lượt thử màn), `timeSand` (`⏳ Cát Xoay Thời Gian`), `match3` (*Gác Xép Bùa Gặt Honeydukes* `7.777` màn) và `puzzleArcade` (*Đại Sảnh Khảo Thí Pháp Thuật Hogwarts* `5 × 7.777` màn: Dò Mìn `caro`, Số Học `sudoku`, Bắn Cá `chess`, Sinh Vật `blocks`, Tranh Ghép `jigsaw` + `3` Bonus Arcade).
  - Nông trại, học viện thần chú, hàng xóm & tân thủ: `farmBarn`, `workshopQueue` (`14` đặc sản), `readyFarmGoods`, `cropId`/`cropReadyAt` (`22` giống hạt & hoa cảnh, chín từ `45 giây → 3 ngày`, tưới 1 chạm *Aguamenti* giảm `25%` giờ chờ, thu hoạch mượt không rung màn hình), `pastureAnimalId`/`pastureReadyAt` (`8` thú chăn thả), 5 nhóm ô ghép liền rào `connectableGroup` (`farmland | pumpkin_patch | chicken_yard | flower_garden | animal_pasture`), `languageQuiz` (*Học Viện Thần Chú Đa Ngữ Hogwarts* 5 bộ môn `en|ko|zh|es|ja` với hộp lặp lại ngắt quãng `srsBoxes` Leitner 1–5), `neighborSocial` (thăm thung lũng hàng xóm `88×88`, tưới vườn, Đơn Cú & Giải Cứu Khảo Thí `1 lần/ngày/bạn`), và `tutorial` (luồng 6 bước cùng Bà Molly).
- **UI đọc từ sim**, không giữ state riêng (trừ vài state UI thuần như tab đang mở, bộ lọc câu hỏi hoặc đơn hàng cú đang chọn). Các gói ngữ liệu lớn trong `src/data/quizPacks/` được tải lười (`dynamic import`) qua `languageQuizBank.ts` để giữ bundle khởi động gọn nhẹ.
- **Renderer là hàm thuần** về mặt render: đọc sim + camera → vẽ. Không mutate state game.
- Lưu game: `sim.saveToStorage()` → đồng bộ về máy chủ HPVN qua cầu nối `src/hpvn/bridge.ts` (`flushFarmSave`, kèm migration & sanitize an toàn trong `simulationData.ts`).

### Sprite pipeline
```
public/sprites/<key>.webp
   └─► spriteLoader.loadAll()
        ├─► toon.toonSprite()              ← tuỳ chọn (mặc định toonEnabled = false; luôn bỏ qua m3_*, ui_icon_*)
        ├─► groundBlend.applyGroundBlend() ← làm dịu rìa đáy công trình tiệp vào nền cỏ (luôn chạy, kể cả chế độ mặc định)
        ├─► rebuildMip()                   ← mipmap 0.5x chống nhấp nháy khi zoom xa (bỏ qua m3_*, ui_icon_*)
        └─► buildAlphaMask()               ← bitmask 1/4 độ phân giải để click chọn công trình chuẩn theo pixel
             └─► renderer.drawImage()      ← vẽ lên lưới isometric kèm bóng AO ấm & cỏ mọc chân tường
```

- Mặc định `toonEnabled = false` trong `SpriteRegistry` để giữ nguyên bề mặt sơn 2.5D giàu chi tiết chuẩn Playrix Township.
- `SpriteRegistry.get()` / `SpriteRegistry.getMip()` trả bản hiện hành (2.5D gốc hoặc đã toon nếu người chơi bật trong Settings) và luôn giữ nguyên ảnh gốc cho `m3_*`, `ui_icon_*`.
- `SpriteRegistry.getRaw()` luôn trả ảnh gốc chưa qua `toon.ts` (và chưa qua de-plinth).
- Bật/tắt toon runtime: Settings → *Phong cách đồ hoạ*, hoặc `sprites.setToonEnabled(true)`.
- **De-plinth là quy tắc render, không phải tuỳ chọn đồ hoạ**: `applyGroundBlend()` chạy ở cả hai chế độ (ASSETS.md §1 "Plinth-Free"). Sprite có đế cỏ bake-in sẽ được hoà sâu hơn (`PLINTH_DEPTH`) để xoá hẳn đế thớt.

---

## 3. Quy tắc bắt buộc

### Không đổi cấu trúc
- **Không đổi tên file**, **không di chuyển file**, **không đổi export** trong `src/` mà không cần thiết — nhiều nơi import theo đường dẫn.
- Không đổi hay xoá key hiện có trong `SPRITE_KEYS` (`src/engine/spriteLoader.ts`) — artist và validator dựa vào danh sách này.
- Không đổi tên sprite trong `public/sprites/`.

### Kiểu dữ liệu
- TypeScript strict. `npm run build` chạy `tsc` trước → **build phải sạch lỗi type**.
- Dùng `type` cho union, `interface` cho object. Kiểu dùng chung đặt ở `src/types/game.ts`.

### Code style
- 2 space, dấu nháy đơn, semicolon.
- Comment bằng tiếng Việt hoặc tiếng Anh — nhất quán trong từng file.
- Ưu tiên hàm thuần. Side effect (DOM, storage, audio) để ở tầng `ui/`/`sim/`.

### CSS
- **Mọi màu mới phải lấy từ token ở `:root`** (`src/styles/main.css`). Không hardcode hex mới rải rác.
- Giữ `src/styles/main.css` dưới ngưỡng `< 8.500` dòng (các phần lớn tách vào `hudAndMatch3.css`, `minigameHalls.css`, `puzzleArcadeBonus.css`, `leaderboardModal.css`, `hayDayDiegetic.css`).
- Giữ nguyên cấu trúc class hiện có — `hud*.ts` dựng HTML bằng chuỗi, đổi tên class sẽ hỏng layout.
- Dùng `var(--host-inset-*, 0px)` và `--hpvn-bottom` thay vì raw `env(safe-area-inset-*)` để tránh double-offset trong khung nhúng HPVN.
- Có breakpoint sẵn: `960px` / `740px` / `720px` / `560px` / `max-height: 520px` / `pointer: coarse` / `forced-colors: active` / `prefers-reduced-motion: reduce`.

### Ngôn ngữ & Phông chữ
- Nội dung tiếng Việt. Tên gọi trong UI giữ nguyên tiếng Việt có dấu. Tiền tệ duy nhất trên HPVN là **Sickle** (không dùng Galleon/Vàng ở UI chính thức).
- **Dùng duy nhất một họ phông chữ `Be Vietnam Pro`** (12 file `.woff2` tự host trong `public/fonts/`, đầy đủ 400/600/700/800 tiếng Việt & Latin). **Tuyệt đối không dùng font serif (`Playfair Display`, `Georgia`, `Times New Roman`)** — chính sách HPVN (`scripts/test-hpvn-core.mjs`) cấm mọi font serif trong UI/CSS.
- **Không** dùng font không hỗ trợ tiếng Việt (ví dụ Baloo 2 chỉ có Latin — sẽ mất dấu).

---

## 4. Lệnh thường dùng

```bash
npm run dev          # dev server (Vite, port mặc định 5173)
npm test             # chạy toàn bộ unit & integration tests (Vitest)
npm run test:watch   # chạy Vitest chế độ theo dõi liên tục
npm run build        # tsc + vite build → dist/ (kèm kiểm tra tách chunk quiz-*.js)
npm run preview      # xem bản build sản xuất
npm run gate         # chạy đầy đủ 8/8 cổng kiểm định (lockfile, secrets, anti-test-gaming, tsc, sprites, HPVN policy, Vitest, build)
npm run test:e2e     # chạy Playwright E2E (dev server)
npm run test:e2e:dist # chạy Playwright E2E trực tiếp trên bản build sản xuất dist/ (vite preview)

node tools/validate-sprites.mjs                    # kiểm tra 625 sprite WebP (606 SPRITE_KEYS + 19 HUD/overlay)
python3 tools/preview-toon.py in.png out.png       # xem trước hậu kỳ toon tuỳ chọn
python3 tools/make-sfx.py                          # sinh lại sfx_atlas.mp3 âm thanh vật lý
```

### URL debug
Dev server hỗ trợ query param để kiểm tra nhanh:
```
?preview=100                       # xem trạng thái Thung Lũng Hang Sóc – Hogsmeade cấp 100 (chỉ hoạt động ở dev/sandbox)
?tutorial=reset                    # khởi động lại luồng Hướng Dẫn Tân Thủ 6 Bước cùng Bà Molly (hỗ trợ &tstep=0..5 hoặc ?tutorial=0)
?time=dawn|day|dusk|night          # ép thời gian trong ngày
?weather=clear|cloudy|rain|storm|snow|fog|fireflies   # ép thời tiết
?zoom=0.92&cx=16.2&cy=20.2         # vị trí & zoom camera
?rot=1|2|3                         # xoay góc nhìn 90/180/270°
?cutaway=1                         # chế độ nhìn xuyên nhà cao
?heatmap=cleanliness               # bản đồ nhiệt
?fireworks=1                       # bắn pháo hoa lễ hội
?dialog=feast                      # mở Đại Tiệc Mùa Gặt Hang Sóc (30 bậc phần thưởng thuần hành động)
?dialog=orders                     # mở Bảng Đơn Hàng Cú Đưa Thư
?dialog=seeds                      # mở Túi Hạt Giống Gieo Nhanh (22 hạt & hoa; hỗ trợ &sfilter=flowers|crops|all)
?dialog=pasture                    # mở Khay Chọn Thú Chăn Thả (Đồng Cỏ ghép liền rào)
?dialog=seedquiz&lang=en           # mở Học Viện Thần Chú Đa Ngữ Hogwarts (en|ko|zh|es|ja, hỗ trợ &sqtab=codex&crop=...&tier=...&qformat=...)
?dialog=bakery                     # mở khay Lò Bánh Bà Molly
?dialog=barn                       # mở Kho Nông Sản Đỏ Hang Sóc & Lò Rèn Bùa Phượng Hoàng
?dialog=match3&m3level=160         # mở Gác Xép Bùa Gặt Honeydukes ở màn chỉ định (1–7.777)
?dialog=caro|sudoku|chess|blocks|jigsaw # mở trực tiếp môn khảo thí trong Đại Sảnh Khảo Thí Pháp Thuật Hogwarts (hoặc ?dialog=puzzle&pmode=...)
?dialog=leaderboard&lbgame=chess   # mở Bảng Xếp Hạng 10 môn Cúp 4 Nhà (match3|caro|sudoku|chess|blocks|jigsaw|block_blast|pvz|bubble_shooter|farm)
?dialog=neighbors                  # mở Sổ Hàng Xóm & Hội Tương Trợ Thung Lũng
?visit=hagrid_valley               # sang thăm trực tiếp vườn hàng xóm (hagrid_valley, luna_valley, neville_valley, hermione_valley, twins_valley)
?dialog=album|finance|workshop|suitcase
```

---

## 5. Phím tắt (desktop)

| Phím | Chức năng |
|---|---|
| `W A S D` / mũi tên | Di chuyển camera |
| `Q` / `E` | Xoay góc nhìn 90° |
| `R` | Xoay hướng cửa công trình |
| `V` | Bật/tắt nhìn xuyên nhà cao |
| `G` | Kẹp gắp (gắp thành viên nhà Weasley / gia tinh) |
| `M` | Di dời công trình |
| `X` | Chế độ ủi (bulldozer) |
| `B` | Vali bảo tồn sinh vật |
| `N` | Sổ Hàng Xóm & Tương Trợ Thung Lũng |
| `J` | Gác Xép Bùa Gặt Honeydukes (`7.777` màn) |
| `K` | Đại Sảnh Khảo Thí Pháp Thuật Hogwarts (Dò Mìn, Số Học, Bắn Cá, Sinh Vật, Tranh Ghép + 3 Bonus Arcade: Khảm Ngọc, Vườn Thủ, Bắn Bóng Độc Dược) |
| `L` | Bảng Xếp Hạng & Cúp 4 Nhà (`10` môn tính điểm: 6 môn cốt lõi + 3 Bonus Arcade + Nông Trại / Mốc Vụ Mùa) |
| `P` | Chế độ chụp ảnh |

---

## 6. Khi nhận việc vẽ asset

1. Đọc [`ASSETS.md`](ASSETS.md) đầy đủ (đặc biệt quy tắc **Plinth-Free — không vẽ đế đất/bệ gỗ dưới chân công trình** và không chừa mảng trắng khép kín bên trong hàng rào/kẽ tay).
2. Vẽ theo style guide **Canon Hang Sóc × Playrix Township 2.5D** + bảng màu ấm đồng quê.
3. Xuất WebP RGBA nền trong suốt (từ PNG nguồn), đúng kích thước theo nhóm trong `public/sprites/*.webp`.
4. `node tools/validate-sprites.mjs` phải không báo lỗi.
5. Nén gọn nhẹ trước khi đưa vào `public/sprites/*.webp`.
6. Bàn giao: danh sách file đã đổi + ảnh preview trên nền cỏ xanh.

**Không cần** (và không được phép) chỉnh sửa file TypeScript nào.
