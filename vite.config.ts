import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const ROOT_DIR = path.dirname(fileURLToPath(import.meta.url));

function readAtlasBuildHash(): string {
  try {
    const manifestPath = path.resolve(ROOT_DIR, 'public/atlases/atlas-manifest.json');
    if (fs.existsSync(manifestPath)) {
      const raw = fs.readFileSync(manifestPath, 'utf8');
      const parsed = JSON.parse(raw) as { buildHash?: string };
      if (typeof parsed.buildHash === 'string' && parsed.buildHash.trim().length > 0) {
        return parsed.buildHash.trim();
      }
      return crypto.createHash('sha256').update(raw).digest('hex').slice(0, 12);
    }
  } catch {
    // Fallback below
  }
  return '';
}

const ATLAS_BUILD_HASH = readAtlasBuildHash();

export default defineConfig({
  // HPVN Game Zone: served under /game/trang-trai-hang-soc/ (play page = /play)
  base: '/game/trang-trai-hang-soc/',
  define: {
    __ATLAS_BUILD_HASH__: JSON.stringify(ATLAS_BUILD_HASH),
  },
  optimizeDeps: {
    exclude: ['input-switch-polyfill'],
  },
  plugins: [
    {
      name: 'redirect-root-to-base',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url === '/' || req.url?.startsWith('/?')) {
            const qIndex = req.url.indexOf('?');
            const search = qIndex >= 0 ? req.url.slice(qIndex) : '';
            res.statusCode = 302;
            res.setHeader('Location', `/game/trang-trai-hang-soc/${search}`);
            res.end();
            return;
          }
          next();
        });
      },
      configurePreviewServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url === '/' || req.url?.startsWith('/?')) {
            const qIndex = req.url.indexOf('?');
            const search = qIndex >= 0 ? req.url.slice(qIndex) : '';
            res.statusCode = 302;
            res.setHeader('Location', `/game/trang-trai-hang-soc/${search}`);
            res.end();
            return;
          }
          next();
        });
      },
    },
    {
      name: 'inline-input-switch-polyfill-css',
      transform(code, id) {
        if (!id.includes('input-switch-polyfill') || !id.endsWith('.js')) return null;
        const cssPath = path.resolve(path.dirname(id.split('?')[0]), 'input-switch-polyfill.css');
        if (!fs.existsSync(cssPath)) return null;
        const cssText = fs.readFileSync(cssPath, 'utf8');
        return code.replace(
          /fetch\(import\.meta\.resolve\(['"]\.\/input-switch-polyfill\.css['"]\)\)\s*\.then\(\(r\)\s*=>\s*r\.text\(\)\)/,
          `Promise.resolve(${JSON.stringify(cssText)})`
        );
      },
    },
  ],
  server: {
    port: 5173,
    host: true,
    headers: {
      'Cache-Control': 'no-cache, max-age=0, must-revalidate',
    },
  },
  build: {
    target: ['es2020', 'safari16'],
    cssTarget: 'safari16',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules') || id.startsWith('\0vite/') || id.startsWith('\0commonjsHelpers')) {
            return 'vendor';
          }
          if (id.includes('/src/data/quizPacks/')) {
            if (id.includes('/packHelper')) return 'quiz-shared';
            const m = id.match(/\/quizPacks\/([a-z]{2})(?:Expanded)?\./);
            if (m) return `quiz-${m[1]}`;
          }
          if (
            id.includes('/src/sim/puzzleArcadeEngine') ||
            id.includes('/src/sim/blocksEngine') ||
            id.includes('/src/sim/sudokuEngine') ||
            id.includes('/src/sim/caroEngine') ||
            id.includes('/src/sim/chessPresets') ||
            id.includes('/src/sim/chessEngine') ||
            id.includes('/src/sim/minesweeperEngine') ||
            id.includes('/src/sim/fishShooterEngine') ||
            id.includes('/src/sim/onetEngine') ||
            id.includes('/src/sim/jigsawEngine') ||
            id.includes('/src/sim/jigsawPaintingComposer') ||
            id.includes('/src/data/chessTacticsPack') ||
            id.includes('/src/sim/match3Engine') ||
            id.includes('/src/sim/candyHogwartsEngine') ||
            id.includes('/src/engine/candyHogwartsRenderer') ||
            id.includes('/src/data/candyHogwartsLevels') ||
            id.includes('/src/ui/match3Modal') ||
            id.includes('/src/ui/puzzleArcadeModal')
          ) {
            return;
          }
          if (
            id.includes('/src/ui/hudFarmAndWorkshop') ||
            id.includes('/src/ui/hudQuestsAndSettings') ||
            id.includes('/src/ui/hudSocialAndTutorial') ||
            id.includes('/src/ui/hudInspect') ||
            id.includes('/src/ui/hudHeaderAndDock') ||
            id.includes('/src/ui/hudShell') ||
            id.includes('/src/ui/hudShared')
          ) {
            return 'ui-hud';
          }
          if (id.includes('/src/data/') || id.includes('/src/engine/villagerLocomotion')) {
            return 'game-data';
          }
          // Leaf engine primitives shared by both sim-core and canvas/WebGL2 renderers (acyclic DAG)
          if (
            id.includes('/src/engine/audio.ts') ||
            id.includes('/src/engine/audioCeiling.ts') ||
            id.includes('/src/engine/bgmMood.ts') ||
            id.includes('/src/engine/pathfinding.ts') ||
            id.includes('/src/engine/presentationCeiling.ts') ||
            id.includes('/src/engine/isometric.ts')
          ) {
            return 'engine-core';
          }
          // Keep core simulation + HPVN bridge/cup modules cohesive so Rollup produces zero circular chunks
          if (
            id.includes('/src/sim/') ||
            (id.includes('/src/hpvn/') && !id.includes('/src/hpvn/levelBar'))
          ) {
            return 'sim-core';
          }
          if (id.includes('/src/engine/')) {
            return 'engine';
          }
        },
      },
    },
  },
});
