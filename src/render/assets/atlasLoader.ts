// Track B2 + Step 4: Offline-Baked World Sprite Atlas Loader (`world_atlas_*.webp`),
// 1-Bit Alpha Hitmask Binary Codec (`hitmasks.bin`), and GPU `mask12` Seamless Fence Sub-Tile UV Lookup.

export const HITMASK_MAGIC = 0x4d544948; // 'HITM' little-endian
export const HITMASK_VERSION = 1;
export const HITMASK_DOWNSAMPLE = 4;

export interface OfflineSpriteAtlasEntry {
  id: number;
  key: string;
  layer: number;
  x: number;
  y: number;
  w: number;
  h: number;
  origW: number;
  origH: number;
  groundBlended: boolean;
  hitmaskByteOffset: number;
  hitmaskCols: number;
  hitmaskRows: number;
}

export interface OfflineAtlasKtx2Variants {
  astc?: string[];
  bc7?: string[];
  etc2?: string[];
}

export interface OfflineAtlasPageRect {
  layer: number;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface OfflineAtlasManifest {
  version: number;
  /** Deterministic content hash of all baked atlas sheets + hitmasks + UV layout (prevents HTTP cache skew). */
  buildHash?: string;
  atlasSize: number;
  layers: number;
  pad: number;
  /** Pre-composited RGBA WebP atlas sheet paths relative to app base URL (e.g. `"atlases/world_atlas_0.webp"`). */
  pages?: string[];
  /**
   * Optional placement rect inside the 2048x2048 GPU `TEXTURE_2D_ARRAY` for each entry in `pages`.
   * When omitted, `pages[i]` is treated as the full `(layer: i, x: 0, y: 0, w: atlasSize, h: atlasSize)` sheet.
   */
  pageRects?: OfflineAtlasPageRect[];
  ktx2MipLevels?: number;
  ktx2Layers?: OfflineAtlasKtx2Variants;
  entries: OfflineSpriteAtlasEntry[];
}

export interface AtlasSpriteRegion {
  key: string;
  id: number;
  layer: number;
  x: number;
  y: number;
  w: number;
  h: number;
  origW: number;
  origH: number;
  u0: number;
  v0: number;
  u1: number;
  v1: number;
  groundBlended: boolean;
}

export type DecodedAtlasImage = ImageBitmap | HTMLImageElement | HTMLCanvasElement;

export interface BakedAtlasSheetSlice {
  pageIndex: number;
  url: string;
  layer: number;
  x: number;
  y: number;
  w: number;
  h: number;
  image: DecodedAtlasImage;
}

export interface LoadedBakedAtlas {
  manifest: OfflineAtlasManifest;
  /** Decoded atlas sheet images (`ImageBitmap` / `HTMLImageElement` / composited `HTMLCanvasElement`). */
  pages: DecodedAtlasImage[];
  /** Exact sub-rect slices for zero-copy streaming directly into WebGL2 `TEXTURE_2D_ARRAY`. */
  slices: BakedAtlasSheetSlice[];
  /** O(1) UV region table keyed by sprite key. */
  regions: ReadonlyMap<string, AtlasSpriteRegion>;
  /** Releases any decoded `ImageBitmap` GPU/CPU backing memory after uploading to WebGL2. */
  dispose(): void;
}

export interface LoadBakedAtlasOptions {
  baseUrl?: string;
  manifest?: OfflineAtlasManifest;
  /** When true, composites strip slices into 1 `atlasSize x atlasSize` canvas per GPU layer. Default false (lower mobile RAM). */
  compositeLayers?: boolean;
  /** Prefer `createImageBitmap` off-main-thread decode when available. Default true. */
  preferImageBitmap?: boolean;
  /** Max concurrent page fetches. Default 6. */
  concurrency?: number;
}

export interface DecodedHitmaskRecord {
  key: string;
  cols: number;
  rows: number;
  origW: number;
  origH: number;
  bits: Uint8Array;
}

const DEFAULT_ASSET_BASE = '/game/trang-trai-hang-soc/';

/**
 * Returns the compile-time atlas/sprite asset revision injected by Vite (`__ATLAS_BUILD_HASH__`),
 * or an empty string in Node/Vitest environments where `define` is omitted.
 */
export function getRuntimeAtlasBuildHash(): string {
  try {
    if (typeof __ATLAS_BUILD_HASH__ === 'string' && __ATLAS_BUILD_HASH__.length > 0) {
      return __ATLAS_BUILD_HASH__;
    }
  } catch {
    // Undeclared global in non-Vite test runtimes
  }
  return '';
}

/**
 * Appends a deterministic `?v=<version>` cache-key parameter when `version` is non-empty,
 * ensuring browser/CDN caches never pair a freshly fetched manifest with stale atlas strips.
 */
export function appendAssetVersion(url: string, version?: string): string {
  const v = version?.trim();
  if (!v) return url;
  if (/[?&]v=/.test(url)) return url;
  return `${url}${url.includes('?') ? '&' : '?'}v=${encodeURIComponent(v)}`;
}

let cachedLoadedManifest: OfflineAtlasManifest | null = null;
let cachedRegionMap: Map<string, AtlasSpriteRegion> = new Map();
const weakManifestRegionCache = new WeakMap<OfflineAtlasManifest, Map<string, AtlasSpriteRegion>>();

export function resolveAtlasAssetBaseUrl(explicitBaseUrl?: string): string {
  if (explicitBaseUrl) {
    return explicitBaseUrl.endsWith('/') ? explicitBaseUrl : `${explicitBaseUrl}/`;
  }
  const envBase =
    typeof import.meta !== 'undefined' &&
    (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL;
  if (envBase && envBase !== '/') {
    return envBase.endsWith('/') ? envBase : `${envBase}/`;
  }
  return DEFAULT_ASSET_BASE;
}

function buildAtlasRegionMap(manifest: OfflineAtlasManifest): Map<string, AtlasSpriteRegion> {
  const cached = weakManifestRegionCache.get(manifest);
  if (cached) return cached;

  const size = Math.max(1, manifest.atlasSize || 2048);
  const map = new Map<string, AtlasSpriteRegion>();
  for (const e of manifest.entries) {
    map.set(e.key, {
      key: e.key,
      id: e.id,
      layer: e.layer,
      x: e.x,
      y: e.y,
      w: e.w,
      h: e.h,
      origW: e.origW,
      origH: e.origH,
      // Half-texel inset prevents bilinear bleeding across 4px padded edges
      u0: (e.x + 0.5) / size,
      v0: (e.y + 0.5) / size,
      u1: (e.x + e.w - 0.5) / size,
      v1: (e.y + e.h - 0.5) / size,
      groundBlended: e.groundBlended,
    });
  }
  weakManifestRegionCache.set(manifest, map);
  return map;
}

/**
 * Registers a loaded `OfflineAtlasManifest` for O(1) lookups via `getAtlasSpriteRegion(key)`.
 */
export function registerLoadedAtlasManifest(manifest: OfflineAtlasManifest | null): void {
  cachedLoadedManifest = manifest;
  cachedRegionMap = manifest ? buildAtlasRegionMap(manifest) : new Map();
}

/**
 * O(1) UV & layer region lookup for a world sprite key from either an explicit manifest
 * or the module-cached manifest hydrated by `loadBakedAtlasPages()`.
 */
export function getAtlasSpriteRegion(
  key: string,
  manifest?: OfflineAtlasManifest | null
): AtlasSpriteRegion | null {
  if (manifest) {
    return buildAtlasRegionMap(manifest).get(key) ?? null;
  }
  if (!cachedLoadedManifest) return null;
  return cachedRegionMap.get(key) ?? null;
}

function closeIfImageBitmap(img: DecodedAtlasImage): void {
  if (typeof ImageBitmap !== 'undefined' && img instanceof ImageBitmap) {
    try {
      img.close();
    } catch {
      // Ignore already-closed bitmaps
    }
  }
}

async function decodeAtlasImageUrl(
  url: string,
  preferImageBitmap: boolean
): Promise<DecodedAtlasImage | null> {
  if (preferImageBitmap && typeof fetch === 'function' && typeof createImageBitmap === 'function') {
    try {
      const res = await fetch(url, { cache: 'default' });
      if (!res.ok) return null;
      const blob = await res.blob();
      return await createImageBitmap(blob, {
        premultiplyAlpha: 'none',
        colorSpaceConversion: 'none',
      });
    } catch {
      // Fall through to HTMLImageElement decode fallback
    }
  }

  if (typeof Image === 'undefined') return null;
  return await new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (img.naturalWidth > 0 && img.naturalHeight > 0) {
        resolve(img);
      } else {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

function getDecodedImageDims(img: DecodedAtlasImage): { width: number; height: number } {
  if (typeof HTMLImageElement !== 'undefined' && img instanceof HTMLImageElement) {
    return {
      width: img.naturalWidth || img.width || 0,
      height: img.naturalHeight || img.height || 0,
    };
  }
  const anyImg = img as { width?: number; height?: number };
  return {
    width: typeof anyImg.width === 'number' ? anyImg.width : 0,
    height: typeof anyImg.height === 'number' ? anyImg.height : 0,
  };
}

/**
 * Preloads & decodes all baked WebP world atlas pages listed in `atlas-manifest.json`.
 * Returns `null` cleanly (releasing any partial bitmaps) if manifest or any sheet fails to load,
 * allowing callers to fall back seamlessly to dynamic per-sprite packing.
 */
export async function loadBakedAtlasPages(
  options: LoadBakedAtlasOptions = {}
): Promise<LoadedBakedAtlas | null> {
  const base = resolveAtlasAssetBaseUrl(options.baseUrl);
  const preferImageBitmap = options.preferImageBitmap ?? true;
  const concurrency = Math.max(1, Math.min(12, options.concurrency ?? 6));
  const runtimeHash = getRuntimeAtlasBuildHash();

  let manifest = options.manifest ?? null;
  if (!manifest) {
    if (typeof fetch !== 'function') return null;
    try {
      const manifestUrl = appendAssetVersion(`${base}atlases/atlas-manifest.json`, runtimeHash);
      const res = await fetch(manifestUrl, { cache: 'no-cache' });
      if (!res.ok) return null;
      manifest = (await res.json()) as OfflineAtlasManifest;
    } catch {
      return null;
    }
  }

  const pagePaths = manifest?.pages;
  if (
    !manifest ||
    !Array.isArray(pagePaths) ||
    pagePaths.length === 0 ||
    manifest.layers <= 0 ||
    manifest.atlasSize <= 0
  ) {
    return null;
  }

  // Always key every strip fetch to `manifest.buildHash` so HTTP/CDN caches can NEVER mix
  // strips from an older bake with UV coordinates from this manifest.
  const pageVersion = manifest.buildHash?.trim() || undefined;
  const rects = manifest.pageRects;
  const decodedByIndex: Array<DecodedAtlasImage | null> = new Array(pagePaths.length).fill(null);
  let failed = false;
  let cursor = 0;

  const worker = async (): Promise<void> => {
    while (!failed) {
      const idx = cursor++;
      if (idx >= pagePaths.length) return;
      const rel = pagePaths[idx].replace(/^\/+/, '');
      const url = appendAssetVersion(`${base}${rel}`, pageVersion);
      const decoded = await decodeAtlasImageUrl(url, preferImageBitmap);
      if (!decoded) {
        failed = true;
        return;
      }
      const expectedRect = rects?.[idx];
      if (expectedRect) {
        const dims = getDecodedImageDims(decoded);
        if (
          dims.width > 0 &&
          dims.height > 0 &&
          (dims.width !== expectedRect.w || dims.height !== expectedRect.h)
        ) {
          closeIfImageBitmap(decoded);
          failed = true;
          return;
        }
      }
      decodedByIndex[idx] = decoded;
    }
  };

  const workerCount = Math.min(concurrency, pagePaths.length);
  await Promise.all(Array.from({ length: workerCount }, () => worker()));

  if (failed || decodedByIndex.some((img) => !img)) {
    for (const img of decodedByIndex) {
      if (img) closeIfImageBitmap(img);
    }
    return null;
  }

  const rawPages = decodedByIndex as DecodedAtlasImage[];
  const slices: BakedAtlasSheetSlice[] = rawPages.map((image, idx) => {
    const rect = rects?.[idx];
    const rel = pagePaths[idx].replace(/^\/+/, '');
    return {
      pageIndex: idx,
      url: appendAssetVersion(`${base}${rel}`, pageVersion),
      layer: rect ? rect.layer : idx,
      x: rect ? rect.x : 0,
      y: rect ? rect.y : 0,
      w: rect ? rect.w : manifest!.atlasSize,
      h: rect ? rect.h : manifest!.atlasSize,
      image,
    };
  });

  let exposedPages: DecodedAtlasImage[] = rawPages;
  if (options.compositeLayers && rects && rects.length === rawPages.length && typeof document !== 'undefined') {
    const layerCanvases: HTMLCanvasElement[] = Array.from({ length: manifest.layers }, () => {
      const c = document.createElement('canvas');
      c.width = manifest!.atlasSize;
      c.height = manifest!.atlasSize;
      return c;
    });
    for (const s of slices) {
      const target = layerCanvases[s.layer];
      const ctx = target?.getContext('2d');
      if (ctx) {
        ctx.drawImage(s.image, s.x, s.y, s.w, s.h);
      }
    }
    exposedPages = layerCanvases;
  }

  registerLoadedAtlasManifest(manifest);
  const regions = buildAtlasRegionMap(manifest);

  return {
    manifest,
    pages: exposedPages,
    slices,
    regions,
    dispose() {
      for (const img of rawPages) {
        closeIfImageBitmap(img);
      }
    },
  };
}

/**
 * Streams a `LoadedBakedAtlas` directly into an allocated WebGL2 `TEXTURE_2D_ARRAY`
 * (`albedoArrayTex`) with premultiplied-alpha unpack, zero full-layer CPU scratch copies,
 * and strict layer-budget clamping for mobile iOS/Android WebGL2 stability.
 */
export function uploadBakedAtlasToWebGL2Array(
  gl: WebGL2RenderingContext,
  targetArrayTex: WebGLTexture,
  atlas: LoadedBakedAtlas,
  maxLayers?: number
): { uploadedLayers: number; uploadedSlices: number; entries: AtlasSpriteRegion[] } {
  const layerLimit = Math.min(
    atlas.manifest.layers,
    maxLayers !== undefined ? Math.max(0, maxLayers) : atlas.manifest.layers
  );
  if (layerLimit <= 0 || atlas.slices.length === 0) {
    return { uploadedLayers: 0, uploadedSlices: 0, entries: [] };
  }

  gl.bindTexture(gl.TEXTURE_2D_ARRAY, targetArrayTex);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);

  let uploadedSlices = 0;
  let maxUploadedLayer = -1;
  for (const slice of atlas.slices) {
    if (slice.layer < 0 || slice.layer >= layerLimit) continue;
    gl.texSubImage3D(
      gl.TEXTURE_2D_ARRAY,
      0,
      slice.x,
      slice.y,
      slice.layer,
      slice.w,
      slice.h,
      1,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      slice.image
    );
    uploadedSlices += 1;
    if (slice.layer > maxUploadedLayer) {
      maxUploadedLayer = slice.layer;
    }
  }
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0);

  const entries: AtlasSpriteRegion[] = [];
  for (const region of atlas.regions.values()) {
    if (region.layer >= 0 && region.layer < layerLimit) {
      entries.push(region);
    }
  }

  return {
    uploadedLayers: maxUploadedLayer + 1,
    uploadedSlices,
    entries,
  };
}

/**
 * Packs RGBA8 pixel data (width × height) into a 1/4-resolution 1-bit alpha bitmask
 * matching `SpriteRegistry.hitTestAlpha` (`alpha >= alphaThreshold`).
 */
export function packRgbaTo1BitHitmask(
  rgba: Uint8Array | Uint8ClampedArray,
  width: number,
  height: number,
  alphaThreshold = 28
): { cols: number; rows: number; bits: Uint8Array } {
  const cols = Math.max(1, Math.ceil(width / HITMASK_DOWNSAMPLE));
  const rows = Math.max(1, Math.ceil(height / HITMASK_DOWNSAMPLE));
  const totalBits = cols * rows;
  const bits = new Uint8Array(Math.ceil(totalBits / 8));

  for (let my = 0; my < rows; my++) {
    const py = Math.min(height - 1, my * HITMASK_DOWNSAMPLE + (HITMASK_DOWNSAMPLE >> 1));
    for (let mx = 0; mx < cols; mx++) {
      const px = Math.min(width - 1, mx * HITMASK_DOWNSAMPLE + (HITMASK_DOWNSAMPLE >> 1));
      const a = rgba[(py * width + px) * 4 + 3] ?? 0;
      if (a >= alphaThreshold) {
        const bitIdx = my * cols + mx;
        bits[bitIdx >> 3] |= 1 << (bitIdx & 7);
      }
    }
  }
  return { cols, rows, bits };
}

/**
 * Tests normalized sprite UV `(u, v)` in `[0..1]` against a packed 1-bit hitmask in O(1).
 */
export function hitTestPacked1BitMask(
  record: { cols: number; rows: number; bits: Uint8Array },
  u: number,
  v: number,
  flipX = false
): boolean {
  if (u < 0 || u > 1 || v < 0 || v > 1) return false;
  const effU = flipX ? 1 - u : u;
  const mx = Math.min(record.cols - 1, Math.max(0, Math.floor(effU * record.cols)));
  const my = Math.min(record.rows - 1, Math.max(0, Math.floor(v * record.rows)));
  const bitIdx = my * record.cols + mx;
  return (record.bits[bitIdx >> 3] & (1 << (bitIdx & 7))) !== 0;
}

/**
 * Encodes multiple 1-bit hitmask records into a single binary `hitmasks.bin` buffer:
 * Header (12 bytes): [MAGIC u32, VERSION u16, COUNT u16, RESERVED u32]
 * Per Entry: [id u16, cols u16, rows u16, origW u16, origH u16, byteLen u16] + [bits...]
 */
export function encodeHitmasksBinary(
  items: ReadonlyArray<{
    id: number;
    cols: number;
    rows: number;
    origW: number;
    origH: number;
    bits: Uint8Array;
  }>
): ArrayBuffer {
  let totalBytes = 12;
  for (const it of items) {
    totalBytes += 12 + it.bits.byteLength;
  }
  const buf = new ArrayBuffer(totalBytes);
  const view = new DataView(buf);
  const u8 = new Uint8Array(buf);

  view.setUint32(0, HITMASK_MAGIC, true);
  view.setUint16(4, HITMASK_VERSION, true);
  view.setUint16(6, items.length, true);
  view.setUint32(8, 0, true);

  let offset = 12;
  for (const it of items) {
    view.setUint16(offset, it.id, true);
    view.setUint16(offset + 2, it.cols, true);
    view.setUint16(offset + 4, it.rows, true);
    view.setUint16(offset + 6, it.origW, true);
    view.setUint16(offset + 8, it.origH, true);
    view.setUint16(offset + 10, it.bits.byteLength, true);
    offset += 12;
    u8.set(it.bits, offset);
    offset += it.bits.byteLength;
  }
  return buf;
}

export function decodeHitmasksBinary(
  buf: ArrayBuffer
): Map<number, { cols: number; rows: number; origW: number; origH: number; bits: Uint8Array }> {
  const out = new Map<
    number,
    { cols: number; rows: number; origW: number; origH: number; bits: Uint8Array }
  >();
  if (buf.byteLength < 12) return out;
  const view = new DataView(buf);
  const magic = view.getUint32(0, true);
  const version = view.getUint16(4, true);
  if (magic !== HITMASK_MAGIC || version !== HITMASK_VERSION) {
    return out;
  }
  const count = view.getUint16(6, true);
  let offset = 12;
  for (let i = 0; i < count && offset + 12 <= buf.byteLength; i++) {
    const id = view.getUint16(offset, true);
    const cols = view.getUint16(offset + 2, true);
    const rows = view.getUint16(offset + 4, true);
    const origW = view.getUint16(offset + 6, true);
    const origH = view.getUint16(offset + 8, true);
    const byteLen = view.getUint16(offset + 10, true);
    offset += 12;
    if (offset + byteLen > buf.byteLength) break;
    const bits = new Uint8Array(buf.slice(offset, offset + byteLen));
    offset += byteLen;
    out.set(id, { cols, rows, origW, origH, bits });
  }
  return out;
}

export interface Mask12SubTileSegment {
  /** Normalized sub-rect inside the connectable plot sprite `[u0, v0, u1, v1]`. */
  u0: number;
  v0: number;
  u1: number;
  v1: number;
  /** Offset multiplier relative to tile center `[-0.5..0.5]`. */
  ox: number;
  oy: number;
}

/**
 * GPU Sub-Tile UV Lookup for `mask12` seamless perimeter fences (`connectableGroup`).
 * Bits:
 * - `1` (N / top-right edge open), `2` (E / bottom-right edge open),
 *   `4` (S / bottom-left edge open), `8` (W / top-left edge open)
 * - Upper bits `16..2048`: diagonal inner-corner post flags.
 * Returns active perimeter fence sub-segments (0 when surrounded on all 4 cardinal sides!).
 */
const MASK12_SEGMENT_CACHE: Array<ReadonlyArray<Mask12SubTileSegment>> = [];

export function getMask12FenceSubTileSegments(mask12: number): ReadonlyArray<Mask12SubTileSegment> {
  const key = mask12 & 0xfff;
  const cached = MASK12_SEGMENT_CACHE[key];
  if (cached) return cached;

  const segs: Mask12SubTileSegment[] = [];
  // Cardinal perimeter rails (drawn ONLY when neighbor in that direction is NOT connected!)
  if ((key & 1) === 0) {
    // North-East rail
    segs.push({ u0: 0.48, v0: 0.02, u1: 0.98, v1: 0.52, ox: 0.24, oy: -0.24 });
  }
  if ((key & 2) === 0) {
    // South-East rail
    segs.push({ u0: 0.48, v0: 0.48, u1: 0.98, v1: 0.98, ox: 0.24, oy: 0.24 });
  }
  if ((key & 4) === 0) {
    // South-West rail
    segs.push({ u0: 0.02, v0: 0.48, u1: 0.52, v1: 0.98, ox: -0.24, oy: 0.24 });
  }
  if ((key & 8) === 0) {
    // North-West rail
    segs.push({ u0: 0.02, v0: 0.02, u1: 0.52, v1: 0.52, ox: -0.24, oy: -0.24 });
  }
  MASK12_SEGMENT_CACHE[key] = segs;
  return segs;
}
