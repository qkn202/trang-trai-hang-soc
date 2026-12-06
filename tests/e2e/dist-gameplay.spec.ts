import { expect, Page, test } from '@playwright/test';

interface ErrorGuards {
  consoleErrors: string[];
  pageErrors: string[];
  httpErrors: Array<{ url: string; status: number }>;
  failedRequests: Array<{ url: string; reason: string }>;
  loadedUrls: Map<string, number>;
}

function isDevRootFaviconUrl(url: string): boolean {
  try {
    return new URL(url).pathname === '/favicon.ico';
  } catch {
    return url.endsWith('/favicon.ico');
  }
}

function attachErrorGuards(page: Page): ErrorGuards {
  const guards: ErrorGuards = {
    consoleErrors: [],
    pageErrors: [],
    httpErrors: [],
    failedRequests: [],
    loadedUrls: new Map<string, number>(),
  };

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      const locUrl = msg.location()?.url ?? '';
      if (isDevRootFaviconUrl(locUrl)) return;
      guards.consoleErrors.push(locUrl ? `${msg.text()} (${locUrl})` : msg.text());
    }
  });

  page.on('pageerror', (err) => {
    guards.pageErrors.push(err.message || String(err));
  });

  page.on('response', (res) => {
    const url = res.url();
    const status = res.status();
    guards.loadedUrls.set(url, status);
    if (status >= 400 && !isDevRootFaviconUrl(url)) {
      guards.httpErrors.push({ url, status });
    }
  });

  page.on('requestfailed', (req) => {
    const reason = req.failure()?.errorText || 'requestfailed';
    if (reason.includes('ERR_ABORTED')) return;
    const url = req.url();
    if (isDevRootFaviconUrl(url)) return;
    guards.failedRequests.push({ url, reason });
  });

  return guards;
}

function assertCleanRun(guards: ErrorGuards, label: string): void {
  expect(guards.consoleErrors, `[${label}] console errors`).toEqual([]);
  expect(guards.pageErrors, `[${label}] uncaught page errors`).toEqual([]);
  expect(guards.httpErrors, `[${label}] HTTP >= 400 responses`).toEqual([]);
  expect(guards.failedRequests, `[${label}] failed network requests`).toEqual([]);
}

async function dismissIntroDialogs(page: Page): Promise<void> {
  const cupIntroClose = page.locator('#houseCupIntroDialog[open] #btnCupIntroClose');
  if (await cupIntroClose.isVisible().catch(() => false)) {
    await cupIntroClose.click();
  }
}

async function waitForRenderFrames(page: Page, frames = 8): Promise<void> {
  await page.evaluate(
    (count) =>
      new Promise<void>((resolve) => {
        let left = count;
        const step = () => {
          left -= 1;
          if (left <= 0) resolve();
          else requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }),
    frames
  );
}

test.describe('Trang Trại Hang Sóc — Interactive Gameplay & Production dist/ E2E', () => {
  test('Production boot shell dismisses cleanly, lazy CSS is deferred until minigame open, and zero Playfair font is requested', async ({
    page,
  }, testInfo) => {
    const guards = attachErrorGuards(page);

    await page.goto('./', { waitUntil: 'domcontentloaded' });

    await page.waitForFunction(() => {
      const c = document.querySelector('canvas');
      const shell = document.getElementById('hangsoc-boot-shell');
      return Boolean(c && c.width > 0 && c.height > 0 && !shell);
    });
    await waitForRenderFrames(page, 10);
    await dismissIntroDialogs(page);

    // Zero Playfair font files should ever be requested
    const playfairReqs = Array.from(guards.loadedUrls.keys()).filter((u) => /playfair/i.test(u));
    expect(playfairReqs, 'No Playfair Display requests').toEqual([]);

    // In production dist/ mode, bonusArcadeBridge lazy CSS must NOT be downloaded before opening a minigame
    if (process.env.E2E_DIST === '1') {
      const preMinigameBonusCss = Array.from(guards.loadedUrls.keys()).filter((u) =>
        /bonusArcadeBridge.*\.css/i.test(u)
      );
      expect(preMinigameBonusCss, 'Lazy minigame CSS stays deferred on initial farm load').toEqual([]);
    }

    // Open Đại Sảnh Khảo Thí via Manage Menu -> Dò Mìn (loads lazy minigame chunk + lazy CSS)
    await page.locator('#btnToggleManageMenu').click();
    const puzzleBtn = page.locator('#btnOpenPuzzleArcade');
    await expect(puzzleBtn).toBeVisible();
    await puzzleBtn.click();

    const puzzleDialog = page.locator('#puzzleArcadeDialog[open]');
    await expect(puzzleDialog).toBeVisible();
    await waitForRenderFrames(page, 10);

    if (process.env.E2E_DIST === '1') {
      const postMinigameBonusCss = Array.from(guards.loadedUrls.entries()).filter(
        ([u, st]) => /bonusArcadeBridge.*\.css/i.test(u) && st >= 200 && st < 400
      );
      expect(postMinigameBonusCss.length, 'Lazy minigame CSS loads HTTP 200 on modal open').toBeGreaterThan(0);
    }

    assertCleanRun(guards, `Boot & Lazy CSS (${testInfo.project.name})`);
  });

  test('Interactive Farm HUD loop: Seed Silo, Pasture Tray, Build Dock, Orders, House Cup, Match-3, Accio, Settings & Reload', async ({
    page,
  }, testInfo) => {
    const guards = attachErrorGuards(page);

    await page.goto('./', { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => {
      const c = document.querySelector('canvas');
      return Boolean(c && c.width > 0 && c.height > 0 && !document.getElementById('hangsoc-boot-shell'));
    });
    await waitForRenderFrames(page, 8);
    await dismissIntroDialogs(page);

    // 1. Open Seed Silo tray (#seedBrushTray), trigger real "Gieo tất cả" sow action, and close via #btnCloseSeedTray
    const seedBtn = page.locator('#btnOpenSeedSilo');
    await expect(seedBtn).toBeVisible();
    await seedBtn.click();
    await expect(page.locator('#seedBrushTray')).toBeVisible();
    const plantAllBtn = page.locator('#btnSeedTrayPlantAll');
    if (await plantAllBtn.isVisible().catch(() => false)) {
      await plantAllBtn.click();
    }
    await page.locator('#btnCloseSeedTray').click();
    await expect(page.locator('#seedBrushTray')).toBeHidden();

    // 2. Open & close Pasture tray (#pastureBrushTray) via #btnClosePastureTray
    const pastureBtn = page.locator('#btnOpenPastureTray');
    await expect(pastureBtn).toBeVisible();
    await pastureBtn.click();
    await expect(page.locator('#pastureBrushTray')).toBeVisible();
    await page.locator('#btnClosePastureTray').click();
    await expect(page.locator('#pastureBrushTray')).toBeHidden();

    // 3. Open & close Build Dock via #btnBuildDone
    const buildBtn = page.locator('#btnToggleBuildDock');
    await expect(buildBtn).toBeVisible();
    await buildBtn.click();
    await expect(page.locator('#btnBuildDone')).toBeVisible();
    await waitForRenderFrames(page, 4);
    await page.locator('#btnBuildDone').click();
    await expect(page.locator('#btnBuildDone')).toBeHidden();

    // 4. Open Owl Orders / Quest dialog (#questDialog) and close with Escape
    await page.locator('#btnOpenQuests').click();
    const questDlg = page.locator('#questDialog[open]');
    await expect(questDlg).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(questDlg).not.toBeVisible();

    // 5. Open House Cup & 10-discipline Leaderboard modal (#albumDialog) and close
    await page.locator('#btnHudHouseCup').click();
    const albumDlg = page.locator('#albumDialog[open]');
    await expect(albumDlg).toBeVisible();
    const jumpLbBtn = albumDlg.locator('#btnOpenLeaderboardFromCup');
    await expect(jumpLbBtn).toBeVisible();
    await jumpLbBtn.click();
    await expect(albumDlg.locator('.lb-game-tab').first()).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(albumDlg).not.toBeVisible();

    // 6. Open Manage Menu -> Accio harvest pulse, then Settings modal, then Match-3 Honeydukes
    const openManageMenu = async () => {
      if (!(await page.locator('#btnOpenSettings').isVisible().catch(() => false))) {
        await page.locator('#btnToggleManageMenu').click();
      }
    };
    await openManageMenu();
    await page.locator('#btnAccioAll').click();
    await waitForRenderFrames(page, 6);

    await openManageMenu();
    await page.locator('#btnOpenSettings').click();
    const settingsDlg = page.locator('#settingsDialog[open]');
    await expect(settingsDlg).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(settingsDlg).not.toBeVisible();

    await openManageMenu();
    await page.locator('#btnOpenMatch3').click();
    const match3Dlg = page.locator('#match3Dialog[open]');
    await expect(match3Dlg).toBeVisible();
    await waitForRenderFrames(page, 8);
    await page.keyboard.press('Escape');
    await expect(match3Dlg).not.toBeVisible();

    // 7. Verify no horizontal overflow after interactive flows
    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.innerWidth + 1);

    // 8. Full reload resilience check on production built bundle
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => {
      const c = document.querySelector('canvas');
      return Boolean(c && c.width > 0 && c.height > 0 && !document.getElementById('hangsoc-boot-shell'));
    });
    await waitForRenderFrames(page, 8);

    assertCleanRun(guards, `Interactive Farm Loop & Reload (${testInfo.project.name})`);
  });

  const BONUS_ARCADES = [
    { name: 'PvZ Vườn Thủ', path: './minigames/pvz.html', canvasSelector: '#gardenCanvas' },
    { name: 'Bắn Bóng Độc Dược', path: './minigames/bubble-shooter.html', canvasSelector: '#bubbleCanvas' },
    { name: 'Block Blast Khảm Ngọc', path: './minigames/block-blast.html', canvasSelector: '#boardCanvas' },
  ] as const;

  for (const arcade of BONUS_ARCADES) {
    test(`Production dist/ Bonus Arcade: ${arcade.name} renders cleanly with zero errors`, async ({
      page,
    }, testInfo) => {
      const guards = attachErrorGuards(page);
      await page.goto(arcade.path, { waitUntil: 'load' });
      const canvas = page.locator(arcade.canvasSelector);
      await expect(canvas).toBeVisible();
      await page.waitForFunction((sel) => {
        const c = document.querySelector(sel) as HTMLCanvasElement | null;
        return Boolean(c && c.width > 0 && c.height > 0 && c.getBoundingClientRect().width > 100);
      }, arcade.canvasSelector);
      await waitForRenderFrames(page, 6);
      assertCleanRun(guards, `dist ${arcade.name} (${testInfo.project.name})`);
    });
  }
});
