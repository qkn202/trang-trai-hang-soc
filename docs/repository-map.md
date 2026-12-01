# Repository Map — Trang Trại Hang Sóc & Thung Lũng Hogsmeade

Concise map for AI agents and contributors (Layer 1: Learn). Read this before exploring or editing.

## Directory Map
- **Entry & loop**: `src/main.ts`, `index.html`, `vite.config.ts`
- **HPVN host contract**: `src/hpvn/` (`bridge.ts`, `exchange.ts`, `emoji.ts`) — Sickle-only currency, iframe postMessage handshake, `/game/trang-trai-hang-soc/` base path
- **Simulation (source of truth)**: `src/sim/` (`simulation.ts`, `simulationLifecycle.ts`, `minigameLeaderboard.ts`, `match3Engine.ts`, `puzzleArcadeEngine.ts`, `languageQuizEngine.ts`, `neighborSocial.ts`)
- **2.5D Engine & Sprites**: `src/engine/` (`spriteLoader.ts` — 478 eager + 168 lazy upgrade sprites, `renderBuildings.ts`, `groundBlend.ts`, `isometric.ts`, `audio.ts`, `juiceFx.ts`)
- **WebGL2 Renderer**: `src/render/` (`worldSnapshot.ts`, `webgl2/webgl2WorldRenderer.ts`)
- **DOM HUD & Modals**: `src/ui/` (`hud.ts`, `hudShell.ts`, `hudShared.ts`, `hudInspector.ts`, `leaderboardModal.ts`, `growGardenHarvestMoonPanel.ts`, `match3Modal.ts`, `puzzleArcadeModal.ts`, `seedQuizModal.ts`)
- **Static Data & Localization**: `src/data/` (`catalog.ts` — buildings, `FARM_CROPS`, `FARM_GOODS`, `PASTURE_ANIMALS`; `quests.ts`; `quizPacks/`)
- **Styles**: `src/styles/` (`main.css` < 8,500 lines, domain CSS files)
- **Visual Assets**: `public/sprites/*.webp` (100% Plinth-Free WebP ≤ 150 KB; base assets + `_s2..s5` building tiers + `crop_plot_tier_2..5` + `ui_tool_*_t0..t6`) and standalone minigames in `public/minigames/`
- **Tests**: `src/**/__tests__/*.test.ts` (Vitest) and `tests/e2e/*.spec.ts` (Playwright)
- **Deterministic Gates & Tools**: `scripts/deterministic-gate.mjs`, `scripts/test-hpvn-core.mjs`, `tools/validate-sprites.mjs`, `.github/workflows/ci.yml`

## Mandatory Working Rules
1. **Before editing**, locate the nearest tests (`src/**/__tests__/`) and read relevant invariants in `scripts/test-hpvn-core.mjs` and `AGENTS.md`.
2. **Never relax or bypass gates**: Do NOT silently modify `scripts/test-hpvn-core.mjs`, `scripts/deterministic-gate.mjs`, `.github/workflows/ci.yml`, or add `.skip`/`.only`/`@ts-ignore` to make red turn green.
3. **Run deterministic gates before claiming done**:
   - Fast check (secrets, anti-test-gaming, tsc, sprites, HPVN policy): `npm run gate:fast`
   - Full pre-release gate (+ Vitest + Vite build): `npm run gate`
   - Full + Playwright E2E: `npm run gate -- --with-e2e`
4. **Independent review**: For multi-file or architectural changes, invoke the `independent-reviewer` skill in a fresh read-only context before committing or deploying.
