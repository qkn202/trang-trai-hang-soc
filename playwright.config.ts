import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { defineConfig } from '@playwright/test';

const IS_DIST_MODE = process.env.E2E_DIST === '1';
const DIST_PORT = Number(process.env.E2E_DIST_PORT || 4179);
const SERVER_PORT = IS_DIST_MODE ? DIST_PORT : 5173;
const BASE_URL =
  process.env.E2E_BASE_URL ||
  `http://127.0.0.1:${SERVER_PORT}/game/trang-trai-hang-soc/`;

function detectChromiumExecutable(): { channel?: string; executablePath?: string } {
  if (process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH) {
    return { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH };
  }

  const macSystemChrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  if (fs.existsSync(macSystemChrome)) {
    return { channel: 'chrome' };
  }

  const linuxCandidates = [
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ];
  for (const candidate of linuxCandidates) {
    if (fs.existsSync(candidate)) {
      return { executablePath: candidate };
    }
  }

  // Fallback to cached Playwright Chromium binary if already installed locally
  const cacheRoots = [
    path.join(os.homedir(), 'Library', 'Caches', 'ms-playwright'),
    path.join(os.homedir(), '.cache', 'ms-playwright'),
  ];
  for (const root of cacheRoots) {
    if (!fs.existsSync(root)) continue;
    const dirs = fs
      .readdirSync(root)
      .filter((name) => name.startsWith('chromium-'))
      .sort()
      .reverse();
    for (const dir of dirs) {
      const candidates = [
        path.join(
          root,
          dir,
          'chrome-mac-arm64',
          'Google Chrome for Testing.app',
          'Contents',
          'MacOS',
          'Google Chrome for Testing'
        ),
        path.join(
          root,
          dir,
          'chrome-mac',
          'Google Chrome for Testing.app',
          'Contents',
          'MacOS',
          'Google Chrome for Testing'
        ),
        path.join(root, dir, 'chrome-linux', 'chrome'),
      ];
      for (const bin of candidates) {
        if (fs.existsSync(bin)) {
          return { executablePath: bin };
        }
      }
    }
  }

  return { channel: 'chrome' };
}

const browserTarget = detectChromiumExecutable();

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  timeout: 45_000,
  expect: {
    timeout: 15_000,
  },
  reporter: [['list']],
  outputDir: path.join(os.tmpdir(), 'trang-trai-hang-soc-e2e-results'),
  use: {
    baseURL: BASE_URL,
    browserName: 'chromium',
    headless: true,
    ...(browserTarget.channel ? { channel: browserTarget.channel } : {}),
    launchOptions: {
      ...(browserTarget.executablePath ? { executablePath: browserTarget.executablePath } : {}),
      args: ['--no-first-run', '--no-default-browser-check'],
    },
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: IS_DIST_MODE
      ? `npm run preview -- --host 127.0.0.1 --port ${DIST_PORT} --strictPort`
      : 'npm run dev:sandbox -- --host 127.0.0.1 --port 5173 --strictPort',
    port: SERVER_PORT,
    reuseExistingServer: !process.env.CI && !IS_DIST_MODE,
    timeout: 30_000,
  },
  projects: [
    {
      name: 'desktop-1280x800',
      use: {
        viewport: { width: 1280, height: 800 },
        isMobile: false,
        hasTouch: false,
      },
    },
    {
      name: 'mobile-375x812',
      use: {
        viewport: { width: 375, height: 812 },
        isMobile: true,
        hasTouch: true,
        deviceScaleFactor: 2,
      },
    },
  ],
});
