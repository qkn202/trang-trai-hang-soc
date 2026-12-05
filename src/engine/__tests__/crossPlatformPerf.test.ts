import { afterEach, describe, expect, it } from 'vitest';
import {
  computeDevicePerfProfile,
  resetDevicePerfProfileForTest,
} from '../deviceProfile';
import {
  applyPerfShadow,
  clearPerfShadow,
} from '../../ui/puzzleRenderers/sharedCanvasHelpers';

async function loadFs() {
  const fs = (await import(/* @vite-ignore */ 'node:' + 'fs')) as unknown as {
    readFileSync: (p: string, enc: string) => string;
    readdirSync: (p: string) => string[];
  };
  const path = (await import(/* @vite-ignore */ 'node:' + 'path')) as {
    join: (...parts: string[]) => string;
  };
  const rootDir = (globalThis as unknown as { process: { cwd: () => string } }).process.cwd();
  return { fs, path, rootDir };
}

describe('Cross-Platform Performance Optimization Guards', () => {
  afterEach(() => {
    resetDevicePerfProfileForTest();
  });

  it('classifies low-end Android, iOS touch, Save-Data, and high-DPI desktop profiles with safe DPR, shadow & mipmap budgets', () => {
    const lowAndroid = computeDevicePerfProfile({
      hardwareConcurrency: 4,
      deviceMemory: 3,
      maxTouchPoints: 5,
      coarsePointer: true,
      userAgent: 'Mozilla/5.0 (Linux; Android 13; Pixel 4a)',
    });
    expect(lowAndroid.tier).toBe('low');
    expect(lowAndroid.initialDprCap).toBeLessThanOrEqual(1.35);
    expect(lowAndroid.maxDprCap).toBeLessThanOrEqual(1.5);
    expect(lowAndroid.enableCanvasShadows).toBe(false);
    expect(lowAndroid.maxMipCacheEntries).toBeLessThanOrEqual(64);
    expect(lowAndroid.decodeBudgetMs).toBeLessThan(30);

    const iphone = computeDevicePerfProfile({
      hardwareConcurrency: 6,
      maxTouchPoints: 5,
      coarsePointer: true,
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X)',
    });
    expect(iphone.isIOS).toBe(true);
    expect(iphone.isTouch).toBe(true);
    expect(iphone.tier).toBe('mid');
    expect(iphone.initialDprCap).toBeLessThanOrEqual(1.65);
    expect(iphone.enableCanvasShadows).toBe(false);
    expect(iphone.maxMipCacheEntries).toBeLessThanOrEqual(140);

    const saveDataUser = computeDevicePerfProfile({
      hardwareConcurrency: 12,
      deviceMemory: 16,
      saveData: true,
    });
    expect(saveDataUser.tier).toBe('low');
    expect(saveDataUser.spriteConcurrency).toBe(4);

    const desktop = computeDevicePerfProfile({
      hardwareConcurrency: 10,
      deviceMemory: 16,
      maxTouchPoints: 0,
      coarsePointer: false,
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_5)',
    });
    expect(desktop.tier).toBe('high');
    expect(desktop.initialDprCap).toBe(2.0);
    expect(desktop.enableCanvasShadows).toBe(true);
    expect(desktop.spriteConcurrency).toBe(16);
  });

  it('applies and clears Canvas 2D shadows cleanly without leaking blur state', () => {
    const fakeCtx = {
      shadowColor: '',
      shadowBlur: 0,
      shadowOffsetY: 0,
    } as unknown as CanvasRenderingContext2D;

    applyPerfShadow(fakeCtx, 'rgba(0,0,0,0.4)', 10, 3);
    expect(fakeCtx.shadowBlur).toBe(10);
    expect(fakeCtx.shadowOffsetY).toBe(3);

    clearPerfShadow(fakeCtx);
    expect(fakeCtx.shadowColor).toBe('transparent');
    expect(fakeCtx.shadowBlur).toBe(0);
    expect(fakeCtx.shadowOffsetY).toBe(0);
  });

  it('ensures main.ts hibernates the 60fps world rAF to 1 Hz while fullscreen minigames are open', async () => {
    const { fs, path, rootDir } = await loadFs();
    const mainTs = fs.readFileSync(path.join(rootDir, 'src', 'main.ts'), 'utf8');
    expect(mainTs).toContain('startFullscreenBgHeartbeat');
    expect(mainTs).toContain('stopFullscreenBgHeartbeat');
    expect(mainTs).toContain('getDevicePerfProfile');
    expect(mainTs).toContain('if (cachedFullscreenModalOpen)');
  });

  it('ensures all 3 embedded minigames cap DPR <= 2.0 (no 2.5x mobile overdraw), cancel rAF when hidden, and have valid JS syntax', async () => {
    const { fs, path, rootDir } = await loadFs();
    for (const file of ['pvz.html', 'block-blast.html', 'bubble-shooter.html']) {
      const html = fs.readFileSync(path.join(rootDir, 'public', 'minigames', file), 'utf8');
      expect(html).not.toContain('Math.min(window.devicePixelRatio || 1, 2.5)');
      expect(html).toContain('cancelAnimationFrame(');
      expect(html).toContain('hardwareConcurrency');
      const scripts = [...html.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g)];
      expect(scripts.length).toBeGreaterThanOrEqual(1);
      for (const s of scripts) {
        expect(() => new Function(s[1])).not.toThrow();
      }
    }
    // Block Blast includes demand-driven idle throttle
    const bbHtml = fs.readFileSync(path.join(rootDir, 'public', 'minigames', 'block-blast.html'), 'utf8');
    expect(bbHtml).toContain('isBoardBusy');
    expect(bbHtml).toContain('lastIdleBoardDrawMs');
  });

  it('verifies zero live-canvas backdrop-filter blur rules remain in src/styles and content-visibility pairs with contain-intrinsic-size', async () => {
    const { fs, path, rootDir } = await loadFs();
    const stylesDir = path.join(rootDir, 'src', 'styles');
    const cssFiles = fs.readdirSync(stylesDir).filter((f) => f.endsWith('.css'));
    const blurHits: string[] = [];
    for (const file of cssFiles) {
      const css = fs.readFileSync(path.join(stylesDir, file), 'utf8');
      const matches = css.match(/backdrop-filter\s*:\s*blur\(/g);
      if (matches) blurHits.push(`${file}:${matches.length}`);
    }
    expect(blurHits).toEqual([]);

    const mainCss = fs.readFileSync(path.join(stylesDir, 'main.css'), 'utf8');
    expect(mainCss).toContain('content-visibility: auto');
    expect(mainCss).toContain('contain-intrinsic-size: auto none auto');
    expect(mainCss.split(/\r?\n/).length).toBeLessThan(8500);
  });
});
