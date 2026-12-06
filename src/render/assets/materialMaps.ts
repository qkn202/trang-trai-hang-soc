/**
 * Pillar 1 — PBR-Lite Material Companion Registry & Surface Specular Classifier.
 *
 * Supports optional artist-authored / 3D-baked tangent Normal Maps (`<key>_normal.webp`)
 * and RGBA Material Masks (`<key>_mask.webp`: R=emissive, G=specular, B=snowCap, A=rainWet)
 * listed in `public/materials/materials-manifest.json` — zero 404 probes for sprites
 * without companion maps yet, and seamless procedural PBR-Lite fallback for all 425 WebP sprites.
 */

import type { SpriteLightingProfile } from '../spriteLightingProfile';

export interface AuthoredMaterialManifestEntry {
  normal?: string;
  mask?: string;
  authoredRes?: number;
}

export interface AuthoredMaterialManifest {
  version: number;
  entries: Record<string, AuthoredMaterialManifestEntry>;
}

export interface LoadedAuthoredMaterial {
  key: string;
  normalImg: HTMLImageElement | null;
  maskImg: HTMLImageElement | null;
  authoredRes: number;
}

const HIGH_GLOSS_RE =
  /greenhouse|glass|conservatory|observatory|ice|crystal|fountain|pond|lake|boat|lantern|candle|lamp|brazier|goblet|candelabra|mirror|jar|elixir|potion|cauldron|honeydukes|clock|star_arch|patronus|snitch|red_lacquer/;

const MEDIUM_GLOSS_RE =
  /bakery|burrow_house|house_|broomsticks|windmill|waterwheel|bridge|shed|shop|emporium|marquee|castle|arch|bell|coop|apiary|loom|oven|hearth|floo|owl_post|hut|brass|wrought_iron|pagoda_red_rail|red_brick_pillar/;

const MATTE_ORGANIC_RE =
  /crop_plot_|farmland_plot|env_tree|env_bush|env_flower|env_mossy|snowy_pines|env_pine|pasture|pumpkin_gnomes|flower_garden|grass|hay|compost|picket_fence|hedge_fence|scarecrow|fence_white_picket|fence_bamboo_zen|fence_split_rail|fence_rose_trellis|fence_wisteria_vine|fence_mushroom_log|fence_driftwood_rope|fence_cactus_adobe|fence_candy_wafer|fence_slate_dry_stone|fence_pumpkin_hay|fence_sunflower_wattle|fence_nordic_timber|fence_topiary_spiral/;

/**
 * Deterministic PBR-Lite base specular/glossiness weight `[0.04..0.88]` for procedural fallback
 * when a sprite does not yet ship an artist-authored `<key>_mask.webp`.
 * - Glass, ice, crystal, water & brass lanterns: `0.68–0.85`
 * - Glazed ceramic roofs, painted wood & architectural buildings: `0.34–0.52`
 * - Matte foliage, soil, pastures & cloth: `0.06–0.16`
 */
export function computeSurfaceSpecularWeight(
  key: string,
  lightingProfile: SpriteLightingProfile
): number {
  if (lightingProfile === 2) {
    return HIGH_GLOSS_RE.test(key) ? 0.84 : 0.66;
  }
  if (key.includes('rice_paddy')) {
    return 0.78;
  }
  if (key.includes('red_lacquer')) {
    return 0.72;
  }
  if (MATTE_ORGANIC_RE.test(key)) {
    return 0.08;
  }
  if (HIGH_GLOSS_RE.test(key)) {
    return 0.76;
  }
  if (key.startsWith('beast_') || key.startsWith('villager_') || key.startsWith('staff_') || key.startsWith('guest_')) {
    return 0.18;
  }
  if (MEDIUM_GLOSS_RE.test(key) || lightingProfile === 1) {
    return 0.42;
  }
  return 0.14;
}

/**
 * Packs an authored normal map + authored material mask (when present) into a single
 * RGBA8 canvas matching the GPU `normalEmissiveArrayTex` G-buffer layout:
 * - R: Normal X (`0..255`, `128 = 0`)
 * - G: Normal Y (`0..255`, `128 = 0`)
 * - B: PBR-Lite Specular / Glossiness (`mask.G`, or fallback specular byte)
 * - A: Emissive Window / Magic Glow (`mask.R`, or `0`)
 *
 * Because unit normal Z is reconstructed analytically in `SCENE_FS` (`sqrt(1 - nx^2 - ny^2)`),
 * this carries Normal XY + Specular + Emissive in ONE half-res RGBA8 texture array (0 extra VRAM!).
 */
export function packAuthoredNormalAndMaskRgba(
  normalRgba: Uint8ClampedArray | Uint8Array | null,
  maskRgba: Uint8ClampedArray | Uint8Array | null,
  width: number,
  height: number,
  fallbackSpecularWeight: number
): Uint8ClampedArray {
  const pixelCount = Math.max(0, width * height);
  const out = new Uint8ClampedArray(pixelCount * 4);
  const fallbackSpecByte = Math.max(0, Math.min(255, Math.round(fallbackSpecularWeight * 255)));

  for (let i = 0; i < pixelCount; i++) {
    const o = i * 4;
    out[o] = normalRgba ? (normalRgba[o] ?? 128) : 128;
    out[o + 1] = normalRgba ? (normalRgba[o + 1] ?? 128) : 128;
    out[o + 2] = maskRgba ? (maskRgba[o + 1] ?? fallbackSpecByte) : fallbackSpecByte;
    out[o + 3] = maskRgba ? (maskRgba[o] ?? 0) : 0;
  }
  return out;
}

function resolveMaterialBaseUrl(): string {
  const envBase =
    typeof import.meta !== 'undefined' &&
    (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL;
  if (envBase && envBase !== '/') {
    return envBase.endsWith('/') ? envBase : `${envBase}/`;
  }
  return '/game/trang-trai-hang-soc/';
}

export interface MaterialCacheOptions {
  /** Maximum decoded material pairs retained in CPU memory (LRU evicted once exceeded). */
  maxCachedEntries?: number;
  /** Maximum concurrent material image pairs fetched/decoded simultaneously. */
  maxConcurrentLoads?: number;
}

export const DEFAULT_MAX_CACHED_MATERIALS = 48;
export const DEFAULT_MAX_CONCURRENT_MATERIAL_LOADS = 4;

export class MaterialMapRegistry {
  private manifestLoaded = false;
  private manifestLoading = false;
  private maxCachedEntries: number;
  private maxConcurrentLoads: number;
  private evictedCount = 0;
  private readonly manifestEntries = new Map<string, AuthoredMaterialManifestEntry>();
  private readonly loaded = new Map<string, LoadedAuthoredMaterial>();
  private readonly pendingLoads = new Set<string>();
  private readonly loadQueue: string[] = [];
  private readonly queuedSet = new Set<string>();
  private readonly deferredKeys = new Set<string>();
  public onMaterialReady: ((key: string) => void) | null = null;

  constructor(options?: MaterialCacheOptions) {
    this.maxCachedEntries = Math.max(
      1,
      Math.floor(options?.maxCachedEntries ?? DEFAULT_MAX_CACHED_MATERIALS)
    );
    this.maxConcurrentLoads = Math.max(
      1,
      Math.floor(options?.maxConcurrentLoads ?? DEFAULT_MAX_CONCURRENT_MATERIAL_LOADS)
    );
  }

  public setCacheLimits(options: MaterialCacheOptions): void {
    if (options.maxCachedEntries !== undefined) {
      this.maxCachedEntries = Math.max(1, Math.floor(options.maxCachedEntries));
      this.evictOverflow();
    }
    if (options.maxConcurrentLoads !== undefined) {
      this.maxConcurrentLoads = Math.max(1, Math.floor(options.maxConcurrentLoads));
      this.drainLoadQueue();
    }
  }

  public registerManifest(manifest: AuthoredMaterialManifest | null | undefined): void {
    this.manifestEntries.clear();
    this.manifestLoaded = true;
    if (!manifest || manifest.version !== 1 || !manifest.entries) {
      this.deferredKeys.clear();
      return;
    }
    for (const [key, entry] of Object.entries(manifest.entries)) {
      if (entry && (entry.normal || entry.mask)) {
        this.manifestEntries.set(key, entry);
      }
    }
    if (this.deferredKeys.size > 0) {
      const queued = Array.from(this.deferredKeys);
      this.deferredKeys.clear();
      for (const key of queued) {
        if (this.manifestEntries.has(key)) {
          this.requestLoad(key);
        }
      }
    }
  }

  public async preloadManifest(): Promise<void> {
    if (this.manifestLoaded || this.manifestLoading || typeof fetch === 'undefined') return;
    this.manifestLoading = true;
    try {
      const url = `${resolveMaterialBaseUrl()}materials/materials-manifest.json`;
      const res = await fetch(url, { cache: 'default' });
      if (!res.ok) {
        this.manifestLoaded = true;
        return;
      }
      const parsed = (await res.json()) as AuthoredMaterialManifest;
      this.registerManifest(parsed);
    } catch {
      this.manifestLoaded = true;
    } finally {
      this.manifestLoading = false;
    }
  }

  public hasAuthoredEntry(key: string): boolean {
    return this.manifestEntries.has(key);
  }

  public getLoaded(key: string): LoadedAuthoredMaterial | undefined {
    const existing = this.loaded.get(key);
    if (!existing) return undefined;
    // Touch LRU order: move accessed key to most-recently-used tail
    this.loaded.delete(key);
    this.loaded.set(key, existing);
    return existing;
  }

  public putLoaded(material: LoadedAuthoredMaterial): void {
    if (this.loaded.has(material.key)) {
      this.loaded.delete(material.key);
    }
    this.loaded.set(material.key, material);
    this.evictOverflow();
  }

  public releaseCached(key: string): boolean {
    return this.loaded.delete(key);
  }

  public clearCache(): void {
    this.loaded.clear();
    this.loadQueue.length = 0;
    this.queuedSet.clear();
    this.deferredKeys.clear();
  }

  private evictOverflow(): void {
    while (this.loaded.size > this.maxCachedEntries) {
      const oldestKey = this.loaded.keys().next().value;
      if (oldestKey === undefined) break;
      this.loaded.delete(oldestKey);
      this.evictedCount += 1;
    }
  }

  public requestLoad(key: string): void {
    if (!this.manifestLoaded) {
      this.deferredKeys.add(key);
      return;
    }
    const entry = this.manifestEntries.get(key);
    if (!entry) return;
    if (this.loaded.has(key)) {
      this.getLoaded(key);
      return;
    }
    if (this.pendingLoads.has(key) || this.queuedSet.has(key)) return;
    if (typeof Image === 'undefined') return;
    this.queuedSet.add(key);
    this.loadQueue.push(key);
    this.drainLoadQueue();
  }

  private drainLoadQueue(): void {
    if (typeof Image === 'undefined') return;
    const base = `${resolveMaterialBaseUrl()}materials/`;
    while (this.pendingLoads.size < this.maxConcurrentLoads && this.loadQueue.length > 0) {
      const key = this.loadQueue.shift()!;
      this.queuedSet.delete(key);
      const entry = this.manifestEntries.get(key);
      if (!entry || this.loaded.has(key) || this.pendingLoads.has(key)) continue;

      this.pendingLoads.add(key);
      const loadImg = (relPath: string | undefined): Promise<HTMLImageElement | null> =>
        new Promise((resolve) => {
          if (!relPath) {
            resolve(null);
            return;
          }
          const img = new Image();
          img.decoding = 'async';
          img.onload = () => resolve(img);
          img.onerror = () => resolve(null);
          img.src = `${base}${relPath}`;
        });

      void Promise.all([loadImg(entry.normal), loadImg(entry.mask)]).then(([normalImg, maskImg]) => {
        this.pendingLoads.delete(key);
        if (normalImg || maskImg) {
          this.putLoaded({
            key,
            normalImg,
            maskImg,
            authoredRes:
              entry.authoredRes ?? Math.max(normalImg?.naturalWidth ?? 0, maskImg?.naturalWidth ?? 0),
          });
          this.onMaterialReady?.(key);
        }
        this.drainLoadQueue();
      });
    }
  }

  public getEntryCount(): number {
    return this.manifestEntries.size;
  }

  public getCachedCount(): number {
    return this.loaded.size;
  }

  public getMaxCachedEntries(): number {
    return this.maxCachedEntries;
  }

  public getQueuedCount(): number {
    return this.loadQueue.length;
  }

  public getInFlightCount(): number {
    return this.pendingLoads.size;
  }

  public getEvictedCount(): number {
    return this.evictedCount;
  }
}
