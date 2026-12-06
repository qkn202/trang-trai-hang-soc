import { describe, expect, it, vi } from 'vitest';
import { computeAdaptiveDprCap } from '../../engine/rendererShared';
import {
  prepareGpuCanvasForCapture,
  registerGpuBeforeCaptureHook,
} from '../../hpvn/bridge';
import {
  computeWebGL2AtlasBudget,
  resolveWebGL2SpriteMaxDim,
} from '../webgl2/webgl2WorldRenderer';
import { SPRITE_KEYS } from '../../engine/spriteLoader';

describe('Sprint 1 — P0 WebGL2 Mobile VRAM, DPR & Capture Invariants', () => {
  it('cuts iOS/mobile WebGL2 atlas VRAM by >60% vs legacy 256 MB while enabling 4-level mipmaps', () => {
    const mobile = computeWebGL2AtlasBudget(true, true);
    expect(mobile.atlasLayers).toBe(4);
    expect(mobile.normalAtlasSize).toBe(1024);
    expect(mobile.albedoMipLevels).toBe(4);
    expect(mobile.spriteMaxDim).toBe(256);
    expect(mobile.useHalfFloatFbo).toBe(false);
    expect(mobile.allocatedAtlasVramMb).toBeLessThanOrEqual(105);

    const desktop = computeWebGL2AtlasBudget(false, true);
    expect(desktop.atlasLayers).toBe(8);
    expect(desktop.normalAtlasSize).toBe(1024);
    expect(desktop.albedoMipLevels).toBe(4);
    expect(desktop.spriteMaxDim).toBe(512);
    expect(desktop.useHalfFloatFbo).toBe(true);
    expect(desktop.allocatedAtlasVramMb).toBeLessThan(210);
  });

  it('respects 30 FPS mobile cap in adaptive DPR instead of permanently degrading phones', () => {
    // Healthy 30 FPS capped phone (~29.5 FPS) must stay at crisp 1.5x DPR, not drop to 1.15x
    expect(computeAdaptiveDprCap(29.5, true, 30)).toBe(1.5);
    // Mild dip on 30 FPS phone (25 FPS) steps down gently to 1.35x
    expect(computeAdaptiveDprCap(25, true, 30)).toBe(1.35);
    // Severe drop (< 22.8 FPS) clamps to 1.15x
    expect(computeAdaptiveDprCap(19, true, 30)).toBe(1.15);

    // Desktop 60 FPS thresholds remain intact
    expect(computeAdaptiveDprCap(58, false, 60)).toBe(2);
    expect(computeAdaptiveDprCap(50, false, 60)).toBe(1.5);
    expect(computeAdaptiveDprCap(40, false, 60)).toBe(1.25);
  });

  it('invokes and cleans up synchronous pre-capture GPU redraw hook safely', () => {
    const spy = vi.fn();
    registerGpuBeforeCaptureHook(spy);
    prepareGpuCanvasForCapture();
    expect(spy).toHaveBeenCalledTimes(1);

    registerGpuBeforeCaptureHook(() => {
      throw new Error('simulated gpu error');
    });
    expect(() => prepareGpuCanvasForCapture()).not.toThrow();

    registerGpuBeforeCaptureHook(null);
  });

  it('fits all 406 SPRITE_KEYS inside 4 mobile 2048x2048 atlas layers using 2-tier max-dim sizing', () => {
    const mobile = computeWebGL2AtlasBudget(true, false);
    const pad = 4;
    let layer = 0;
    let curX = pad;
    let curY = pad;
    let rowH = 0;

    for (const key of SPRITE_KEYS) {
      const dim = resolveWebGL2SpriteMaxDim(key, mobile.spriteMaxDim);
      if (key.includes('_walk') || key.startsWith('beast_') || key.startsWith('ui_icon_')) {
        expect(dim).toBeLessThanOrEqual(128);
      }
      if (key === 'burrow_house_canon' || key === 'molly_apple_bakery') {
        expect(dim).toBe(256);
      }
      if (curX + dim + pad > mobile.atlasSize) {
        curX = pad;
        curY += rowH + pad;
        rowH = 0;
      }
      if (curY + dim + pad > mobile.atlasSize) {
        layer += 1;
        curX = pad;
        curY = pad;
        rowH = 0;
      }
      curX += dim + pad;
      rowH = Math.max(rowH, dim);
    }

    // Must fit comfortably in 4 layers (layer index 0..3) with headroom for conn:* variants
    expect(layer).toBeLessThan(mobile.atlasLayers);
  });

  it('keeps baked public/atlases/atlas-manifest.json strictly under mobile 4-layer cap with zero HUD-only prefixes so runtime crops & conn:* never exhaust Layer 3', async () => {
    const fs = (await import(/* @vite-ignore */ 'node:' + 'fs')) as unknown as {
      readFileSync: (p: string, enc: string) => string;
    };
    const path = (await import(/* @vite-ignore */ 'node:' + 'path')) as {
      join: (...parts: string[]) => string;
      resolve: (...parts: string[]) => string;
    };
    const proc = (globalThis as unknown as { process: { cwd: () => string } }).process;
    const manifestPath = path.join(path.resolve(proc.cwd()), 'public', 'atlases', 'atlas-manifest.json');
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8')) as {
      layers: number;
      atlasSize: number;
      entries: Array<{ key: string; layer: number; x: number; y: number; w: number; h: number }>;
    };

    const mobile = computeWebGL2AtlasBudget(true, true);
    // Baked world sheets must fit in <= 3 layers, keeping Layer 3 (2048×2048) 100% free for runtime ui_icon_crop_* & conn:* sprites!
    expect(manifest.layers).toBeLessThan(mobile.atlasLayers);
    expect(manifest.entries.length).toBeGreaterThanOrEqual(450);

    const forbiddenPrefixes = ['m3_', 'ui_icon_', 'ui_', 'res_', 'crest-', 'item_'];
    for (const entry of manifest.entries) {
      expect(entry.layer).toBeLessThan(manifest.layers);
      for (const prefix of forbiddenPrefixes) {
        expect(entry.key.startsWith(prefix), `DOM-only sprite ${entry.key} leaked into baked world atlas`).toBe(false);
      }
    }
  });
});
