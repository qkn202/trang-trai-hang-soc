import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  appendAssetVersion,
  decodeHitmasksBinary,
  getAtlasSpriteRegion,
  loadBakedAtlasPages,
  OfflineAtlasManifest,
  registerLoadedAtlasManifest,
  uploadBakedAtlasToWebGL2Array,
} from '../assets/atlasLoader';

type MinimalNodeFs = {
  readFileSync: ((p: string, enc: 'utf8') => string) & ((p: string) => Uint8Array);
  existsSync: (p: string) => boolean;
  statSync: (p: string) => { size: number };
};

async function loadNodeFsAndPath(): Promise<{
  fs: MinimalNodeFs;
  path: { resolve: (...parts: string[]) => string };
  rootDir: string;
}> {
  const fs = (await import(/* @vite-ignore */ 'node:' + 'fs')) as unknown as MinimalNodeFs;
  const path = (await import(/* @vite-ignore */ 'node:' + 'path')) as {
    resolve: (...parts: string[]) => string;
  };
  const proc = (globalThis as unknown as { process: { cwd: () => string } }).process;
  return { fs, path, rootDir: proc.cwd() };
}

function asciiAt(bytes: Uint8Array, start: number, len: number): string {
  let out = '';
  for (let i = 0; i < len; i++) {
    out += String.fromCharCode(bytes[start + i] ?? 0);
  }
  return out;
}

afterEach(() => {
  registerLoadedAtlasManifest(null);
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('Baked GPU World Sprite Atlas — Disk & Manifest Verification', () => {
  it('lists valid baked world_atlas_*.webp sheets on disk within HPVN 150 KB cap and valid 2048×2048 UV bounds', async () => {
    const { fs, path, rootDir } = await loadNodeFsAndPath();
    const publicDir = path.resolve(rootDir, 'public');
    const manifestPath = path.resolve(publicDir, 'atlases/atlas-manifest.json');

    expect(fs.existsSync(manifestPath)).toBe(true);
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8')) as OfflineAtlasManifest;

    expect(manifest.atlasSize).toBe(2048);
    expect(manifest.pad).toBeGreaterThanOrEqual(4);
    expect(manifest.buildHash).toMatch(/^[a-f0-9]{12}$/);
    expect(manifest.layers).toBeGreaterThanOrEqual(1);
    // Must stay within mobile WebGL2 ATLAS_LAYERS_MOBILE (4) so GPU upload succeeds on iOS/Android
    expect(manifest.layers).toBeLessThanOrEqual(4);

    const pages = manifest.pages ?? [];
    expect(pages.length).toBeGreaterThanOrEqual(manifest.layers);

    for (const relPath of pages) {
      expect(relPath).toMatch(/^atlases\/world_atlas_\d+\.webp$/);
      const absPath = path.resolve(publicDir, relPath);
      expect(fs.existsSync(absPath)).toBe(true);

      const size = fs.statSync(absPath).size;
      expect(size).toBeGreaterThan(256);
      expect(size).toBeLessThanOrEqual(150 * 1024);

      // Verify WebP RIFF container signature ("RIFF....WEBP")
      const raw = fs.readFileSync(absPath);
      expect(asciiAt(raw, 0, 4)).toBe('RIFF');
      expect(asciiAt(raw, 8, 4)).toBe('WEBP');
    }

    if (manifest.pageRects) {
      expect(manifest.pageRects.length).toBe(pages.length);
      const coveredLayers = new Set<number>();
      for (const rect of manifest.pageRects) {
        expect(rect.layer).toBeGreaterThanOrEqual(0);
        expect(rect.layer).toBeLessThan(manifest.layers);
        expect(rect.x).toBeGreaterThanOrEqual(0);
        expect(rect.y).toBeGreaterThanOrEqual(0);
        expect(rect.w).toBeGreaterThan(0);
        expect(rect.h).toBeGreaterThan(0);
        expect(rect.x + rect.w).toBeLessThanOrEqual(manifest.atlasSize);
        expect(rect.y + rect.h).toBeLessThanOrEqual(manifest.atlasSize);
        coveredLayers.add(rect.layer);
      }
      for (let l = 0; l < manifest.layers; l++) {
        expect(coveredLayers.has(l)).toBe(true);
      }
    }

    expect(manifest.entries.length).toBeGreaterThanOrEqual(300);
    const seenKeys = new Set<string>();
    for (const entry of manifest.entries) {
      expect(seenKeys.has(entry.key)).toBe(false);
      seenKeys.add(entry.key);
      expect(entry.layer).toBeGreaterThanOrEqual(0);
      expect(entry.layer).toBeLessThan(manifest.layers);
      expect(entry.x).toBeGreaterThanOrEqual(0);
      expect(entry.y).toBeGreaterThanOrEqual(0);
      expect(entry.w).toBeGreaterThan(0);
      expect(entry.h).toBeGreaterThan(0);
      expect(entry.x + entry.w).toBeLessThanOrEqual(2048);
      expect(entry.y + entry.h).toBeLessThanOrEqual(2048);

      const region = getAtlasSpriteRegion(entry.key, manifest);
      expect(region).not.toBeNull();
      expect(region!.u0).toBeGreaterThan(0);
      expect(region!.v0).toBeGreaterThan(0);
      expect(region!.u1).toBeLessThan(1);
      expect(region!.v1).toBeLessThan(1);
      expect(region!.u0).toBeLessThan(region!.u1);
      expect(region!.v0).toBeLessThan(region!.v1);
    }

    expect(getAtlasSpriteRegion('nonexistent_sprite_key_xyz', manifest)).toBeNull();
  });

  it('keeps hitmasks.bin aligned with atlas-manifest.json entry count', async () => {
    const { fs, path, rootDir } = await loadNodeFsAndPath();
    const publicDir = path.resolve(rootDir, 'public');
    const manifestPath = path.resolve(publicDir, 'atlases/atlas-manifest.json');
    const hitmasksPath = path.resolve(publicDir, 'atlases/hitmasks.bin');

    expect(fs.existsSync(hitmasksPath)).toBe(true);
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8')) as OfflineAtlasManifest;
    const raw = fs.readFileSync(hitmasksPath);
    const copy = new Uint8Array(raw.byteLength);
    copy.set(raw);
    const decoded = decodeHitmasksBinary(copy.buffer);
    expect(decoded.size).toBe(manifest.entries.length);
  });
});

describe('Baked Atlas Loader — Runtime Decode, Fallback & WebGL2 Upload', () => {
  const sampleManifest: OfflineAtlasManifest = {
    version: 2,
    atlasSize: 2048,
    layers: 2,
    pad: 4,
    pages: ['atlases/world_atlas_0.webp', 'atlases/world_atlas_1.webp'],
    pageRects: [
      { layer: 0, x: 0, y: 0, w: 2048, h: 256 },
      { layer: 1, x: 0, y: 0, w: 2048, h: 256 },
    ],
    entries: [
      {
        id: 0,
        key: 'burrow_house_canon',
        layer: 0,
        x: 4,
        y: 4,
        w: 320,
        h: 240,
        origW: 512,
        origH: 384,
        groundBlended: true,
        hitmaskByteOffset: 0,
        hitmaskCols: 128,
        hitmaskRows: 96,
      },
      {
        id: 1,
        key: 'crop_wheat_4',
        layer: 1,
        x: 4,
        y: 4,
        w: 128,
        h: 128,
        origW: 256,
        origH: 256,
        groundBlended: false,
        hitmaskByteOffset: 1536,
        hitmaskCols: 64,
        hitmaskRows: 64,
      },
    ],
  };

  it('preloads baked atlas sheets, populates getAtlasSpriteRegion(), uploads to WebGL2 with premultiply, and disposes cleanly', async () => {
    class MockImageBitmap {
      public readonly width = 2048;
      public readonly height = 256;
      public closed = false;
      public close(): void {
        this.closed = true;
      }
    }

    const createdBitmaps: MockImageBitmap[] = [];
    vi.stubGlobal('ImageBitmap', MockImageBitmap);
    vi.stubGlobal(
      'createImageBitmap',
      vi.fn(async () => {
        const bm = new MockImageBitmap();
        createdBitmaps.push(bm);
        return bm;
      })
    );
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string) => {
        if (url.endsWith('atlas-manifest.json')) {
          return {
            ok: true,
            json: async () => sampleManifest,
          };
        }
        return {
          ok: true,
          blob: async () => new Blob([new Uint8Array([1, 2, 3, 4])], { type: 'image/webp' }),
        };
      })
    );

    const loaded = await loadBakedAtlasPages({ baseUrl: '/game/trang-trai-hang-soc/' });
    expect(loaded).not.toBeNull();
    expect(loaded!.pages.length).toBe(2);
    expect(loaded!.slices.length).toBe(2);
    expect(loaded!.slices[0].layer).toBe(0);
    expect(loaded!.slices[1].layer).toBe(1);

    // Module cache should now serve getAtlasSpriteRegion(key) without passing manifest
    const region = getAtlasSpriteRegion('burrow_house_canon');
    expect(region).not.toBeNull();
    expect(region!.layer).toBe(0);
    expect(region!.u0).toBeCloseTo(4.5 / 2048, 6);
    expect(region!.u1).toBeCloseTo(323.5 / 2048, 6);

    // Verify WebGL2 upload with maxLayers clamping (e.g. clamp to 1 layer)
    const pixelStoreCalls: Array<[number, number]> = [];
    const subImageCalls: Array<{ layer: number; w: number; h: number }> = [];
    const mockGl = {
      TEXTURE_2D_ARRAY: 0x8c1a,
      UNPACK_PREMULTIPLY_ALPHA_WEBGL: 0x9241,
      RGBA: 0x1908,
      UNSIGNED_BYTE: 0x1401,
      bindTexture: vi.fn(),
      pixelStorei: vi.fn((pname: number, param: number) => {
        pixelStoreCalls.push([pname, param]);
      }),
      texSubImage3D: vi.fn(
        (
          _target: number,
          _level: number,
          _x: number,
          _y: number,
          zoffset: number,
          w: number,
          h: number
        ) => {
          subImageCalls.push({ layer: zoffset, w, h });
        }
      ),
    } as unknown as WebGL2RenderingContext;

    const uploadRes = uploadBakedAtlasToWebGL2Array(
      mockGl,
      {} as WebGLTexture,
      loaded!,
      1
    );
    expect(uploadRes.uploadedLayers).toBe(1);
    expect(uploadRes.uploadedSlices).toBe(1);
    expect(uploadRes.entries.map((e) => e.key)).toEqual(['burrow_house_canon']);
    expect(subImageCalls).toEqual([{ layer: 0, w: 2048, h: 256 }]);
    expect(pixelStoreCalls).toEqual([
      [0x9241, 1],
      [0x9241, 0],
    ]);

    loaded!.dispose();
    expect(createdBitmaps.every((b) => b.closed)).toBe(true);
  });

  it('falls back cleanly to null and closes partial bitmaps if any sheet fails to load', async () => {
    class MockImageBitmap {
      public closed = false;
      public close(): void {
        this.closed = true;
      }
    }

    const createdBitmaps: MockImageBitmap[] = [];
    vi.stubGlobal('ImageBitmap', MockImageBitmap);
    vi.stubGlobal(
      'createImageBitmap',
      vi.fn(async () => {
        const bm = new MockImageBitmap();
        createdBitmaps.push(bm);
        return bm;
      })
    );
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string) => {
        if (url.endsWith('world_atlas_0.webp')) {
          return {
            ok: true,
            blob: async () => new Blob([new Uint8Array([1, 2])], { type: 'image/webp' }),
          };
        }
        return { ok: false, status: 404 };
      })
    );

    const loaded = await loadBakedAtlasPages({
      baseUrl: '/game/trang-trai-hang-soc/',
      manifest: sampleManifest,
      concurrency: 1,
    });
    expect(loaded).toBeNull();
    expect(createdBitmaps.length).toBe(1);
    expect(createdBitmaps[0].closed).toBe(true);
    expect(getAtlasSpriteRegion('burrow_house_canon')).toBeNull();
  });

  it('appends ?v=<buildHash> to every atlas strip fetch and uses no-cache on manifest to prevent UV skew', async () => {
    class MockImageBitmap {
      public readonly width = 2048;
      public readonly height = 256;
      public closed = false;
      public close(): void {
        this.closed = true;
      }
    }

    vi.stubGlobal('ImageBitmap', MockImageBitmap);
    vi.stubGlobal(
      'createImageBitmap',
      vi.fn(async () => new MockImageBitmap())
    );

    const requested: Array<{ url: string; cache?: RequestCache }> = [];
    const hashedManifest: OfflineAtlasManifest = {
      ...sampleManifest,
      buildHash: 'deadbeef1234',
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init?: RequestInit) => {
        requested.push({ url, cache: init?.cache });
        if (url.includes('atlas-manifest.json')) {
          return { ok: true, json: async () => hashedManifest };
        }
        return {
          ok: true,
          blob: async () => new Blob([new Uint8Array([1, 2, 3, 4])], { type: 'image/webp' }),
        };
      })
    );

    const loaded = await loadBakedAtlasPages({ baseUrl: '/game/trang-trai-hang-soc/' });
    expect(loaded).not.toBeNull();
    expect(requested[0]?.url).toBe('/game/trang-trai-hang-soc/atlases/atlas-manifest.json');
    expect(requested[0]?.cache).toBe('no-cache');
    expect(requested.slice(1).map((r) => r.url).sort()).toEqual([
      '/game/trang-trai-hang-soc/atlases/world_atlas_0.webp?v=deadbeef1234',
      '/game/trang-trai-hang-soc/atlases/world_atlas_1.webp?v=deadbeef1234',
    ]);
    expect(appendAssetVersion('/a/b.webp', 'abc')).toBe('/a/b.webp?v=abc');
    expect(appendAssetVersion('/a/b.webp?x=1', 'abc')).toBe('/a/b.webp?x=1&v=abc');
    expect(appendAssetVersion('/a/b.webp?v=old', 'abc')).toBe('/a/b.webp?v=old');
    loaded!.dispose();
  });

  it('rejects and disposes cleanly if a decoded atlas strip dimensions mismatch pageRects', async () => {
    class MismatchedBitmap {
      public readonly width = 2048;
      public readonly height = 128; // mismatched vs expected 256
      public closed = false;
      public close(): void {
        this.closed = true;
      }
    }

    const created: MismatchedBitmap[] = [];
    vi.stubGlobal('ImageBitmap', MismatchedBitmap);
    vi.stubGlobal(
      'createImageBitmap',
      vi.fn(async () => {
        const bm = new MismatchedBitmap();
        created.push(bm);
        return bm;
      })
    );
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({
        ok: true,
        blob: async () => new Blob([new Uint8Array([1, 2])], { type: 'image/webp' }),
      }))
    );

    const loaded = await loadBakedAtlasPages({
      baseUrl: '/game/trang-trai-hang-soc/',
      manifest: { ...sampleManifest, buildHash: 'abc123def456' },
      concurrency: 1,
    });
    expect(loaded).toBeNull();
    expect(created.length).toBe(1);
    expect(created[0].closed).toBe(true);
  });
});
