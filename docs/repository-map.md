# Repository Map — Trang Trại Hang Sóc & Thung Lũng Hogsmeade

Concise map for AI agents and contributors (Layer 1: Learn). Read this before exploring or editing.

## Directory Map
- **Entry & loop**: `src/main.ts`, `index.html`, `vite.config.ts` (acyclic chunk DAG, zero circular chunks)
- **HPVN host contract**: `src/hpvn/` (`bridge.ts`, `exchange.ts`, `emoji.ts`, `houseCup.ts`, `social.ts`, `saveSync.ts`, `levelBar.ts`) — Sickle-only currency, iframe postMessage handshake, `/game/trang-trai-hang-soc/` base path
- **Simulation (source of truth)**: `src/sim/` (`simulation.ts`, `simulationData.ts`, `simulationLifecycle.ts`, `simulationFarm.ts`, `simulationWorld.ts`, `simulationQuests.ts`, `farmScoreEngine.ts`, `minigameLeaderboard.ts`, `candyHogwartsEngine.ts`, `puzzleArcadeEngine.ts`, `languageQuizEngine.ts`, `neighborSocial.ts`, `buildTransactions.ts`, `proofOfPlay.ts`)
- **2.5D Engine & Sprites**: `src/engine/` (`spriteLoader.ts` — `606` `SPRITE_KEYS` + `19` HUD/overlay WebP = `625` WebP in `public/sprites/`, `renderBuildings.ts`, `groundBlend.ts`, `isometric.ts`, `audio.ts`, `juiceFx.ts`)
- **WebGL2 Renderer & FX**: `src/render/` (`worldSnapshot.ts`, `webgl2/webgl2WorldRenderer.ts`, `fx/minigameGpuFx.ts`, `assets/atlasLoader.ts`)
- **DOM HUD & Modals**: `src/ui/` (`hud.ts`, `hudShell.ts`, `hudShared.ts`, `hudInspector.ts`, `leaderboardModal.ts`, `growGardenHarvestMoonPanel.ts`, `match3Modal.ts`, `puzzleArcadeModal.ts`, `seedQuizModal.ts`)
- **Static Data & Localization**: `src/data/` (`catalog.ts` — buildings, `FARM_CROPS`, `FARM_GOODS`, `PASTURE_ANIMALS`; `zones.ts` — `88×88` map; `levels.ts` — `MAX_LEVEL = 777_777`; `minigameRewardPricing.ts`; `minigameToolPricing.ts`; `quests.ts`; `quizPacks/`)
- **Styles**: `src/styles/` (`main.css` < 8,500 lines, `hpvnPolishAndDialogs.css`, `hudAndMatch3.css`, `minigameHalls.css`, lazy `puzzleArcadeBonus.css`, `leaderboardModal.css`, `hayDayDiegetic.css`)
- **Visual & Audio Assets**: `public/sprites/*.webp` (`625` Plinth-Free WebP ≤ 150 KB), `public/paintings/` (`303` WebP + 12 Spine/Floo support files = `315` files, zero PNG/JPG/GIF), `public/fonts/*.woff2` (`12` `Be Vietnam Pro` self-hosted files, zero serif), `public/audio/` (`5` BGM MP3 + `sfx_atlas.mp3`), and `3` standalone Bonus Arcades in `public/minigames/` (`block-blast.html`, `bubble-shooter.html`, `pvz.html`)
- **Tests**: `src/**/__tests__/*.test.ts` (Vitest) and `tests/e2e/*.spec.ts` (Playwright — dev & `dist/` preview)
- **Deterministic Gates & Tools**: `scripts/deterministic-gate.mjs`, `scripts/test-hpvn-core.mjs`, `tools/validate-sprites.mjs`, `.github/workflows/ci.yml`

## Mandatory Working Rules
1. **Before editing**, locate the nearest tests (`src/**/__tests__/`) and read relevant invariants in `scripts/test-hpvn-core.mjs` and `AGENTS.md`.
2. **Never relax or bypass gates**: Do NOT silently modify `scripts/test-hpvn-core.mjs`, `scripts/deterministic-gate.mjs`, `.github/workflows/ci.yml`, or add `.skip`/`.only`/`@ts-ignore` to make red turn green.
3. **Run deterministic gates before claiming done**:
   - Fast check (secrets, anti-test-gaming, tsc, sprites, HPVN policy): `npm run gate:fast`
   - Full pre-release gate (+ Vitest + Vite build): `npm run gate`
   - Full + Playwright E2E: `npm run gate -- --with-e2e`
4. **Independent review**: For multi-file or architectural changes, invoke the `independent-reviewer` skill in a fresh read-only context before committing or deploying.
