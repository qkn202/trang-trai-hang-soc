import { expect, Page, test } from '@playwright/test';

interface ErrorGuards {
  consoleErrors: string[];
  pageErrors: string[];
  httpErrors: Array<{ url: string; status: number }>;
  failedWebpRequests: Array<{ url: string; reason: string }>;
  failedRequests: Array<{ url: string; reason: string }>;
  loadedUrls: Map<string, number>;
}

function isDevRootFaviconUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.pathname === '/favicon.ico';
  } catch {
    return url.endsWith('/favicon.ico');
  }
}

function attachErrorGuards(page: Page): ErrorGuards {
  const guards: ErrorGuards = {
    consoleErrors: [],
    pageErrors: [],
    httpErrors: [],
    failedWebpRequests: [],
    failedRequests: [],
    loadedUrls: new Map<string, number>(),
  };

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      const locUrl = msg.location()?.url ?? '';
      // Vite serves the app under /game/trang-trai-hang-soc/, so Chrome's implicit root /favicon.ico 404s in local dev.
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
    if (status >= 400) {
      if (isDevRootFaviconUrl(url)) return;
      guards.httpErrors.push({ url, status });
      if (/\.webp(\?|$)/i.test(url)) {
        guards.failedWebpRequests.push({ url, reason: `HTTP ${status}` });
      }
    }
  });

  page.on('requestfailed', (req) => {
    const reason = req.failure()?.errorText || 'requestfailed';
    // Ignore intentional navigation aborts when Playwright tears down or redirects
    if (reason.includes('ERR_ABORTED')) return;
    const url = req.url();
    if (isDevRootFaviconUrl(url)) return;
    guards.failedRequests.push({ url, reason });
    if (/\.webp(\?|$)/i.test(url)) {
      guards.failedWebpRequests.push({ url, reason });
    }
  });

  return guards;
}

function assertCleanRun(guards: ErrorGuards, label: string): void {
  expect(guards.consoleErrors, `[${label}] console errors`).toEqual([]);
  expect(guards.pageErrors, `[${label}] uncaught page errors`).toEqual([]);
  expect(guards.httpErrors, `[${label}] HTTP >= 400 responses`).toEqual([]);
  expect(guards.failedRequests, `[${label}] failed network requests`).toEqual([]);
}

async function waitForRenderFrames(page: Page, frames = 6): Promise<void> {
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

test.describe('Trang Trại Hang Sóc — E2E Smoke Suite', () => {
  test('Main Farm (?preview=100) renders canvas cleanly with zero console/page/HTTP errors', async ({
    page,
  }, testInfo) => {
    const guards = attachErrorGuards(page);

    await page.goto('./?preview=100', { waitUntil: 'domcontentloaded' });

    const canvas = page.locator('canvas').first();
    await expect(canvas).toBeVisible();

    await page.waitForFunction(() => {
      const c = document.querySelector('canvas');
      if (!c) return false;
      const rect = c.getBoundingClientRect();
      return rect.width > 120 && rect.height > 120 && c.width > 0 && c.height > 0;
    });

    await waitForRenderFrames(page, 10);
    await page.waitForTimeout(450);

    const box = await canvas.boundingBox();
    expect(box, 'Main farm canvas bounding box').not.toBeNull();
    expect(box!.width).toBeGreaterThan(200);
    expect(box!.height).toBeGreaterThan(200);

    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(
      overflow.scrollWidth,
      `[${testInfo.project.name}] Main farm horizontal overflow`
    ).toBeLessThanOrEqual(overflow.innerWidth + 1);

    // Top-right House Cup shortcut button: visible, non-overlapping with supplies pill, opens Cúp Nhà & BXH từng môn
    const cupBtn = page.locator('#btnHudHouseCup');
    await expect(cupBtn).toBeVisible();
    const layoutCheck = await page.evaluate(() => {
      const pill = document.querySelector('.hg-supplies-pill')?.getBoundingClientRect();
      const cup = document.querySelector('#btnHudHouseCup')?.getBoundingClientRect();
      return {
        pillRight: pill?.right ?? 0,
        cupLeft: cup?.left ?? 0,
        cupRight: cup?.right ?? 0,
        innerWidth: window.innerWidth,
      };
    });
    expect(layoutCheck.cupLeft, 'House Cup button does not overlap supplies pill').toBeGreaterThanOrEqual(
      layoutCheck.pillRight - 1
    );
    expect(layoutCheck.cupRight, 'House Cup button stays inside viewport').toBeLessThanOrEqual(
      layoutCheck.innerWidth + 1
    );

    // Dismiss auto-opened House Cup intro modal on first visit if present
    const cupIntroClose = page.locator('#houseCupIntroDialog[open] #btnCupIntroClose');
    if (await cupIntroClose.isVisible().catch(() => false)) {
      await cupIntroClose.click();
    }

    await cupBtn.click();
    const albumDlg = page.locator('#albumDialog[open]');
    await expect(albumDlg).toBeVisible();
    await expect(albumDlg.locator('[data-atab="cup"][aria-selected="true"]')).toBeVisible();
    const jumpLbBtn = albumDlg.locator('#btnOpenLeaderboardFromCup');
    await expect(jumpLbBtn).toBeVisible();
    await jumpLbBtn.click();
    await expect(albumDlg.locator('[data-atab="leaderboard"][aria-selected="true"]')).toBeVisible();
    await expect(albumDlg.locator('.lb-game-tab').first()).toBeVisible();

    assertCleanRun(guards, `Main Farm (${testInfo.project.name})`);
  });

  const BONUS_ARCADES = [
    { name: 'PvZ Vườn Thủ', path: './minigames/pvz.html', canvasSelector: '#gardenCanvas' },
    {
      name: 'Bắn Bóng Độc Dược',
      path: './minigames/bubble-shooter.html',
      canvasSelector: '#bubbleCanvas',
    },
    {
      name: 'Block Blast Khảm Ngọc',
      path: './minigames/block-blast.html',
      canvasSelector: '#boardCanvas',
    },
  ] as const;

  for (const arcade of BONUS_ARCADES) {
    test(`Bonus Arcade: ${arcade.name} (${arcade.path}) renders canvas, loads WebP assets & has no overflow`, async ({
      page,
    }, testInfo) => {
      const guards = attachErrorGuards(page);

      await page.goto(arcade.path, { waitUntil: 'load' });

      const canvas = page.locator(arcade.canvasSelector);
      await expect(canvas).toBeVisible();

      await page.waitForFunction((sel) => {
        const c = document.querySelector(sel) as HTMLCanvasElement | null;
        if (!c) return false;
        const rect = c.getBoundingClientRect();
        return rect.width > 100 && rect.height > 100 && c.width > 0 && c.height > 0;
      }, arcade.canvasSelector);

      await waitForRenderFrames(page, 8);
      await page.waitForTimeout(400);

      const box = await canvas.boundingBox();
      expect(box, `${arcade.name} canvas bounding box`).not.toBeNull();
      expect(box!.width).toBeGreaterThan(100);
      expect(box!.height).toBeGreaterThan(100);

      const layout = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        bodyScrollWidth: document.body.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(
        Math.max(layout.scrollWidth, layout.bodyScrollWidth),
        `[${testInfo.project.name}] ${arcade.name} horizontal overflow`
      ).toBeLessThanOrEqual(layout.innerWidth + 1);

      expect(
        guards.failedWebpRequests,
        `[${testInfo.project.name}] ${arcade.name} failed .webp requests`
      ).toEqual([]);
      assertCleanRun(guards, `${arcade.name} (${testInfo.project.name})`);
    });
  }

  const CLASSIC_DIALOGS = [
    { name: 'Match-3 Honeydukes', query: './?dialog=match3', dialogSelector: '#match3Dialog' },
    { name: 'Đại Sảnh Khảo Thí (Puzzle)', query: './?dialog=puzzle', dialogSelector: '#puzzleArcadeDialog' },
    {
      name: 'Bắn Cá Hồ Đen (Black Lake Fish Shooter)',
      query: './?dialog=chess',
      dialogSelector: '#puzzleArcadeDialog',
      expectFishCanvas: true,
    },
    { name: 'Học Viện Thần Chú (Seed Quiz)', query: './?dialog=seedquiz', dialogSelector: '#seedQuizDialog' },
    {
      name: 'Bắn Bóng Độc Dược (Embedded in Đại Sảnh)',
      query: './?dialog=bubble_shooter',
      dialogSelector: '#puzzleArcadeDialog',
    },
  ] as const;

  for (const dlg of CLASSIC_DIALOGS) {
    test(`Classic Minigame Dialog: ${dlg.name} (${dlg.query}) opens cleanly with zero errors`, async ({
      page,
    }, testInfo) => {
      const guards = attachErrorGuards(page);

      await page.goto(dlg.query, { waitUntil: 'domcontentloaded' });

      const openDialog = page.locator(`${dlg.dialogSelector}[open]`);
      await expect(openDialog).toBeVisible();

      if ('expectFishCanvas' in dlg && dlg.expectFishCanvas) {
        const fishCanvas = openDialog.locator('canvas').first();
        await expect(fishCanvas).toBeVisible();
        await page.waitForFunction((sel) => {
          const c = document.querySelector(`${sel} canvas`) as HTMLCanvasElement | null;
          if (!c) return false;
          const rect = c.getBoundingClientRect();
          return rect.width > 150 && rect.height > 120 && c.width > 0 && c.height > 0;
        }, dlg.dialogSelector);

        // Fire a spell shot on the Black Lake canvas to exercise live animations & capture bursts
        const box = await fishCanvas.boundingBox();
        if (box) {
          await page.mouse.click(box.x + box.width * 0.5, box.y + box.height * 0.48);
        }
        await waitForRenderFrames(page, 18);
        await page.waitForTimeout(350);

        const loadedCreaturesAtlas = Array.from(guards.loadedUrls.entries()).some(
          ([url, status]) => url.includes('black_lake_creatures.webp') && status >= 200 && status < 400
        );
        expect(loadedCreaturesAtlas, 'black_lake_creatures.webp loaded cleanly').toBe(true);
      } else {
        await waitForRenderFrames(page, 12);
        await page.waitForTimeout(400);
      }

      assertCleanRun(guards, `${dlg.name} (${testInfo.project.name})`);
    });
  }
});
