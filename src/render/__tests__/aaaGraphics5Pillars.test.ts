import { describe, expect, it, vi } from 'vitest';
import { computeFoleyPlaybackVariation, MagicalAudio } from '../../engine/audio';
import { Camera } from '../../engine/isometric';
import { computeSafeZonePlaquePosition } from '../../engine/renderCropsAndTimers';
import { SpriteRegistry } from '../../engine/spriteLoader';
import { ParkSimulation } from '../../sim/simulation';
import {
  decodeHitmasksBinary,
  encodeHitmasksBinary,
  OfflineAtlasManifest,
  packRgbaTo1BitHitmask,
} from '../assets/atlasLoader';
import { parseKtx2MipLevels, selectKtx2AtlasVariant } from '../assets/ktx2Loader';
import {
  computeSurfaceSpecularWeight,
  MaterialMapRegistry,
  packAuthoredNormalAndMaskRgba,
} from '../assets/materialMaps';
import {
  evaluateSpineWeightedMesh,
  getNamedSpineBundle,
  parseSpineSkeletonJson,
  parseSpineTextureAtlas,
  SPINE_CROSSFADE_DURATION_SEC,
  SpinePoseEvaluator,
} from '../spine/spineSkeletonRuntime';
import {
  PARTICLE_STRIDE,
  resolveVillagerEmoteState,
  SpriteIdResolver,
  WorldRenderSnapshotCollector,
} from '../worldSnapshot';
import {
  computeWaterReflectionUniforms,
  WATER_FS,
} from '../webgl2/webgl2WorldRenderer';

const storageMap = new Map<string, string>();
vi.stubGlobal('localStorage', {
  getItem: (k: string) => storageMap.get(k) ?? null,
  setItem: (k: string, v: string) => storageMap.set(k, String(v)),
  removeItem: (k: string) => storageMap.delete(k),
  clear: () => storageMap.clear(),
});

function createMockAudio(): MagicalAudio {
  return {
    enabled: true,
    bgmEnabled: true,
    playTone: vi.fn(),
    playSfx: vi.fn(),
    playClick: vi.fn(),
    playSpell: vi.fn(),
    playPlace: vi.fn(),
    playHarvestBubble: vi.fn(),
    playBuildComplete: vi.fn(),
    playLevelUp: vi.fn(),
    updateSoundscape: vi.fn(),
  } as unknown as MagicalAudio;
}

function createMockResolver(): SpriteIdResolver {
  const map = new Map<string, number>();
  let nextId = 1;
  return {
    resolve(key: string) {
      let id = map.get(key);
      if (id === undefined) {
        id = nextId++;
        map.set(key, id);
      }
      return { id, width: 256, height: 256 };
    },
  };
}

describe('5-Pillar AAA Graphics Pipeline Verification', () => {
  it('Pillar 1 — PBR-Lite specular surface classification, normal+mask packing, and material manifest', () => {
    expect(computeSurfaceSpecularWeight('burrow_greenhouse_canon', 1)).toBeGreaterThanOrEqual(0.7);
    expect(computeSurfaceSpecularWeight('yule_goblet_blue_brazier', 2)).toBeGreaterThanOrEqual(0.8);
    expect(computeSurfaceSpecularWeight('molly_apple_bakery', 1)).toBeCloseTo(0.42, 2);
    expect(computeSurfaceSpecularWeight('crop_plot_tilled', 0)).toBeLessThanOrEqual(0.1);

    // Pack authored normal (nx=200, ny=90) + mask (R=emissive 220, G=specular 180) into 4-channel RGBA8 (0 extra VRAM)
    const normal = new Uint8ClampedArray([200, 90, 255, 255]);
    const mask = new Uint8ClampedArray([220, 180, 120, 255]);
    const packed = packAuthoredNormalAndMaskRgba(normal, mask, 1, 1, 0.4);
    expect(Array.from(packed)).toEqual([200, 90, 180, 220]);

    const reg = new MaterialMapRegistry({ maxCachedEntries: 2, maxConcurrentLoads: 2 });
    // Request BEFORE manifest finishes loading -> queued safely without 404 probes, then replayed on registerManifest
    reg.requestLoad('burrow_house_canon');
    reg.registerManifest({
      version: 1,
      entries: {
        burrow_house_canon: { normal: 'burrow_house_canon_normal.webp', mask: 'burrow_house_canon_mask.webp' },
        molly_apple_bakery: { normal: 'molly_apple_bakery_normal.webp', mask: 'molly_apple_bakery_mask.webp' },
        yule_hogsmeade_arch: { normal: 'yule_hogsmeade_arch_normal.webp', mask: 'yule_hogsmeade_arch_mask.webp' },
      },
    });
    expect(reg.getEntryCount()).toBe(3);
    expect(reg.hasAuthoredEntry('burrow_house_canon')).toBe(true);
    expect(reg.hasAuthoredEntry('unknown_prop')).toBe(false);

    // Bounded mobile LRU cache retains hot entries and evicts oldest beyond maxCachedEntries
    reg.putLoaded({ key: 'burrow_house_canon', normalImg: null, maskImg: null, authoredRes: 372 });
    reg.putLoaded({ key: 'molly_apple_bakery', normalImg: null, maskImg: null, authoredRes: 372 });
    // Touch burrow_house_canon so molly_apple_bakery becomes least-recently-used
    expect(reg.getLoaded('burrow_house_canon')).toBeDefined();
    reg.putLoaded({ key: 'yule_hogsmeade_arch', normalImg: null, maskImg: null, authoredRes: 346 });
    expect(reg.getCachedCount()).toBe(2);
    expect(reg.getEvictedCount()).toBe(1);
    expect(reg.getLoaded('burrow_house_canon')).toBeDefined();
    expect(reg.getLoaded('yule_hogsmeade_arch')).toBeDefined();
    expect(reg.getLoaded('molly_apple_bakery')).toBeUndefined();
  });

  it('Pillar 2 — Offline hitmasks.bin hydrates SpriteRegistry with 0ms CPU and KTX2 parses multi-level mipmaps', () => {
    // Construct a 16x16 sprite whose bottom half is opaque, encode hitmasks.bin, hydrate SpriteRegistry
    const rgba = new Uint8Array(16 * 16 * 4);
    for (let y = 8; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        rgba[(y * 16 + x) * 4 + 3] = 255;
      }
    }
    const hm = packRgbaTo1BitHitmask(rgba, 16, 16);
    const ab = encodeHitmasksBinary([
      { id: 0, cols: hm.cols, rows: hm.rows, origW: 16, origH: 16, bits: hm.bits },
    ]);
    const manifest: OfflineAtlasManifest = {
      version: 1,
      atlasSize: 2048,
      layers: 2,
      pad: 4,
      entries: [
        {
          id: 0,
          key: 'molly_apple_bakery',
          layer: 0,
          x: 4,
          y: 4,
          w: 256,
          h: 256,
          origW: 256,
          origH: 256,
          groundBlended: true,
          hitmaskByteOffset: 12,
          hitmaskCols: hm.cols,
          hitmaskRows: hm.rows,
        },
      ],
    };

    const decoded = decodeHitmasksBinary(ab);
    expect(decoded.size).toBe(1);

    const registry = new SpriteRegistry();
    expect(registry.applyOfflineHitmasks(manifest, ab)).toBe(1);
    expect(registry.getOfflineHitmaskCount()).toBe(1);
    expect(registry.hitTestAlpha('molly_apple_bakery', 0.5, 0.2)).toBe(false);
    expect(registry.hitTestAlpha('molly_apple_bakery', 0.5, 0.8)).toBe(true);

    // Multi-level KTX2 header parsing (3 mip levels) & hardware format priority selection
    const ktxBuf = new ArrayBuffer(80 + 3 * 24 + 64);
    const u8 = new Uint8Array(ktxBuf);
    u8.set([0xab, 0x4b, 0x54, 0x58, 0x20, 0x32, 0x30, 0xbb, 0x0d, 0x0a, 0x1a, 0x0a], 0);
    const dv = new DataView(ktxBuf);
    dv.setUint32(12, 158, true);
    dv.setUint32(20, 2048, true);
    dv.setUint32(24, 2048, true);
    dv.setUint32(32, 4, true);
    dv.setUint32(40, 3, true); // 3 mip levels
    for (let lv = 0; lv < 3; lv++) {
      const idxOff = 80 + lv * 24;
      dv.setBigUint64(idxOff, BigInt(152 + lv * 16), true);
      dv.setBigUint64(idxOff + 8, 16n, true);
      dv.setBigUint64(idxOff + 16, 16n, true);
    }
    const levels = parseKtx2MipLevels(ktxBuf);
    expect(levels.length).toBe(3);
    expect(levels.map((l) => l.width)).toEqual([2048, 1024, 512]);

    const selected = selectKtx2AtlasVariant(
      {
        ...manifest,
        ktx2Layers: {
          astc: ['world_astc_L0.ktx2', 'world_astc_L1.ktx2'],
          etc2: ['world_etc2_L0.ktx2', 'world_etc2_L1.ktx2'],
        },
      },
      {
        preferredFamily: 'astc',
        astc4x4Srgb: 0x93d0,
        bc7Srgb: null,
        etc2Rgba8Srgb: 0x9278,
        s3tcDxt5Srgb: null,
      }
    );
    expect(selected?.family).toBe('astc');
    expect(selected?.internalFormat).toBe(0x93d0);
  });

  it('Pillar 3 — Spine 4.2 weighted mesh skinning & 0.22s smooth crossfade blending', () => {
    const atlas = parseSpineTextureAtlas(
      `villagers_atlas.webp\nsize: 256, 256\ncloak\n  xy: 0, 0\n  size: 64, 64\n`
    );
    const skel = parseSpineSkeletonJson(
      {
        skeleton: { spine: '4.2.0' },
        bones: [
          { name: 'root', x: 0, y: 0, rotation: 0 },
          { name: 'torso', parent: 'root', x: 0, y: 20, rotation: 0 },
        ],
        slots: [{ name: 'cloak', bone: 'torso', attachment: 'cloak' }],
        skins: [
          {
            name: 'molly',
            attachments: {
              cloak: {
                cloak: {
                  type: 'mesh',
                  uvs: [0, 0, 1, 0, 0.5, 1],
                  triangles: [0, 1, 2],
                  // Weighted format: 3 vertices, each bound 50% bone 0 + 50% bone 1
                  vertices: [
                    2, 0, 0, 0, 0.5, 1, 0, 0, 0.5,
                    2, 0, 10, 0, 0.5, 1, 10, 0, 0.5,
                    2, 0, 5, 10, 0.5, 1, 5, 10, 0.5,
                  ],
                },
              },
            },
          },
        ],
        animations: {
          idle: { bones: { torso: { rotate: [{ time: 0, value: 0 }, { time: 1, value: 2 }] } } },
          walk: { bones: { torso: { rotate: [{ time: 0, value: 0 }, { time: 0.5, value: 10 }] } } },
        },
      },
      atlas
    );

    const att = skel.skins.get('molly')!.get('cloak')!;
    expect(att.mesh?.weighted).toBe(true);
    const outVerts = new Float32Array(3 * 6);
    const count = evaluateSpineWeightedMesh(
      att.mesh!,
      1,
      new Float32Array([1, 1]),
      new Float32Array([0, 0]),
      new Float32Array([0, 0]),
      new Float32Array([1, 1]),
      new Float32Array([0, 0]),
      new Float32Array([0, 20]), // bone 1 offset +20 in Y -> 50% weight = +10 in Y
      100,
      200,
      1,
      1,
      1,
      outVerts,
      0
    );
    expect(count).toBe(3);
    expect(outVerts[0]).toBeCloseTo(100, 3);
    expect(outVerts[1]).toBeCloseTo(190, 3); // 200 - (0*0.5 + 20*0.5)

    // Crossfade smoothly ramps walkMix over 0.22s instead of instant 0->1 snap
    const evaluator = new SpinePoseEvaluator();
    const basePose = {
      villagerId: 'molly' as const,
      wx: 0,
      wy: 0,
      drawW: 50,
      drawH: 60,
      spriteId: 1,
      walkPhase: 0,
      isWalking: false,
      facingLeft: false,
      alpha: 1,
      phaseSeed: 1,
    };
    evaluator.evaluate(skel, basePose, 1.0);
    expect(evaluator.getEntityWalkMix('molly:100')).toBe(0);
    evaluator.evaluate(skel, { ...basePose, isWalking: true }, 1.0 + SPINE_CROSSFADE_DURATION_SEC * 0.5);
    const midMix = evaluator.getEntityWalkMix('molly:100');
    expect(midMix).toBeGreaterThan(0.35);
    expect(midMix).toBeLessThan(0.65);
  });

  it('Pillar 4 — WorldRenderSnapshot emits spring blossom petals and winter snow villager footprints', () => {
    const sim = new ParkSimulation(createMockAudio());
    const collector = new WorldRenderSnapshotCollector();
    const resolver = createMockResolver();
    const cam: Camera = { x: 0, y: 700, zoom: 1.0, viewRot: 0 };

    // Spring sunny day -> emits seasonal blossom petals (vColor.x === 3.0)
    sim.state.settings.yuleThemeMode = 'off';
    sim.state.level = 1;
    vi.spyOn(sim, 'getRealTimePeriod').mockReturnValue('day');
    vi.spyOn(sim, 'getCurrentWeather').mockReturnValue({
      kind: 'sunny',
      icon: '☀️',
      labelVi: 'Nắng ấm',
      buffVi: 'Cây lớn nhanh',
      startsInSec: 0,
    });
    collector.collect(sim, cam, 1280, 800, 10_000, resolver, 2000, 8, { wx: 0, wy: 0, active: false }, false);
    let springPetals = 0;
    for (let i = 0; i < collector.particleCount; i++) {
      if (collector.particleData[i * PARTICLE_STRIDE + 3] === 3.0) springPetals++;
    }
    expect(springPetals).toBeGreaterThan(5);

    // Winter snow with walking villager -> records fading snow footprints (vColor.x === -2.0)
    sim.state.settings.yuleThemeMode = 'on';
    vi.spyOn(sim, 'getCurrentWeather').mockReturnValue({
      kind: 'snow',
      icon: '❄️',
      labelVi: 'Tuyết rơi',
      buffVi: 'Lễ hội Yule',
      startsInSec: 0,
    });
    const v0 = sim.villagers[0];
    if (v0) {
      v0.state = 'walking';
      v0.gx = 35;
      v0.gy = 35;
    }
    collector.collect(sim, cam, 1280, 800, 11_000, resolver, 2000, 8, { wx: 0, wy: 0, active: false }, false);
    let footprints = 0;
    for (let i = 0; i < collector.particleCount; i++) {
      if (collector.particleData[i * PARTICLE_STRIDE + 3] === -2.0) footprints++;
    }
    expect(footprints).toBeGreaterThan(0);
  });

  it('Pillar 5 — Organic foley micro-variation keeps musical fanfares in tune while varying farm foley', () => {
    expect(computeFoleyPlaybackVariation('fanfare_win', 2, 0.9)).toEqual({
      rateMult: 1.0,
      shelfGainDb: 0,
    });
    const v1 = computeFoleyPlaybackVariation('harvest', 0, 0.1);
    const v2 = computeFoleyPlaybackVariation('harvest', 1, 0.9);
    expect(v1.rateMult).toBeGreaterThanOrEqual(0.93);
    expect(v2.rateMult).toBeLessThanOrEqual(1.07);
    expect(v1.rateMult).not.toBe(v2.rateMult);
    expect(Math.abs(v2.shelfGainDb)).toBeLessThanOrEqual(1.6);
  });

  it('Artist Production Deliverables — 48 PBR maps, painted 9-slice & FX atlas, Spine workshops/beasts bundles, and live workshop Spine slots', async () => {
    const fsSpec = ['node', 'fs'].join(':');
    const fs = (await import(/* @vite-ignore */ fsSpec)) as {
      statSync: (u: URL) => { size: number };
      existsSync: (u: URL) => boolean;
      readFileSync: (u: URL, enc: 'utf-8') => string;
    };
    const pubUrl = (rel: string) => new URL(`../../../public/${rel}`, import.meta.url);

    // 1. Hand-painted 9-slice UI frame & 4x4 FX Particle Atlas exist and stay compact
    const uiFrameStat = fs.statSync(pubUrl('paintings/ui/dialog_oak_frame_9s.webp'));
    expect(uiFrameStat.size).toBeGreaterThan(2000);
    expect(uiFrameStat.size).toBeLessThan(30_000);
    const fxAtlasStat = fs.statSync(pubUrl('paintings/fx_particle_atlas.webp'));
    expect(fxAtlasStat.size).toBeGreaterThan(15_000);
    expect(fxAtlasStat.size).toBeLessThan(150_000);

    // 2. Expanded 110+ hero landmarks, workshops, cottages, stalls & Yule pieces registered in materials-manifest.json
    const matManifest = JSON.parse(
      fs.readFileSync(pubUrl('materials/materials-manifest.json'), 'utf-8')
    ) as { entries: Record<string, { normal: string; mask: string }> };
    const matKeys = Object.keys(matManifest.entries);
    expect(matKeys.length).toBeGreaterThanOrEqual(110);
    expect(matManifest.entries['yule_hogsmeade_twin_lamp']).toBeDefined();
    expect(matManifest.entries['yule_winter_flora_conservatory']).toBeDefined();
    expect(matManifest.entries['vehicle_lake_boat']).toBeDefined();
    for (const k of matKeys) {
      const e = matManifest.entries[k];
      expect(fs.existsSync(pubUrl(`materials/${e.normal}`))).toBe(true);
      expect(fs.existsSync(pubUrl(`materials/${e.mask}`))).toBe(true);
      expect(fs.statSync(pubUrl(`materials/${e.normal}`)).size).toBeLessThanOrEqual(150_000);
      expect(fs.statSync(pubUrl(`materials/${e.mask}`)).size).toBeLessThanOrEqual(150_000);
    }

    // 3. Multi-part Spine 4.2 workshops & beasts bundles parse cleanly and evaluate non-zero quads
    const wsAtlas = parseSpineTextureAtlas(
      fs.readFileSync(pubUrl('paintings/spine/workshops.atlas'), 'utf-8')
    );
    const wsSkel = parseSpineSkeletonJson(
      fs.readFileSync(pubUrl('paintings/spine/workshops.skel.json'), 'utf-8'),
      wsAtlas
    );
    expect(wsSkel.skins.has('molly_apple_bakery')).toBe(true);
    expect(wsSkel.skins.has('burrow_cider_apiary')).toBe(true);

    const beastsAtlas = parseSpineTextureAtlas(
      fs.readFileSync(pubUrl('paintings/spine/beasts.atlas'), 'utf-8')
    );
    const beastsSkel = parseSpineSkeletonJson(
      fs.readFileSync(pubUrl('paintings/spine/beasts.skel.json'), 'utf-8'),
      beastsAtlas
    );
    expect(beastsSkel.skins.has('phoenix')).toBe(true);
    expect(beastsSkel.skins.has('puffskein')).toBe(true);

    const evaluator = new SpinePoseEvaluator();
    const wsQuads = evaluator.evaluate(
      wsSkel,
      {
        villagerId: 'molly',
        bundleGroup: 'workshops',
        skinId: 'molly_apple_bakery',
        wx: 120,
        wy: 220,
        drawW: 160,
        drawH: 160,
        spriteId: 1,
        walkPhase: 1.2,
        isWalking: true,
        facingLeft: false,
        alpha: 1,
        greetWave: 0.7,
        phaseSeed: 3.1,
      },
      2.5
    );
    expect(wsQuads).toBe(3);

    const beastQuads = evaluator.evaluate(
      beastsSkel,
      {
        villagerId: 'molly',
        bundleGroup: 'beasts',
        skinId: 'phoenix',
        wx: 50,
        wy: 100,
        drawW: 48,
        drawH: 48,
        spriteId: 2,
        walkPhase: 0.5,
        isWalking: true,
        facingLeft: false,
        alpha: 1,
        phaseSeed: 0.4,
      },
      1.8
    );
    expect(beastQuads).toBe(2);

    // 4. WorldRenderSnapshotCollector emits live Spine `workshops` overlay slot for active molly_apple_bakery
    const sim = new ParkSimulation(createMockAudio());
    const existingBakery = sim.state.buildings.find((b) => b.itemId === 'molly_apple_bakery');
    if (!existingBakery) {
      const template = sim.state.buildings[0];
      sim.state.buildings.push({
        ...template,
        uid: 'test-bakery-spine',
        itemId: 'molly_apple_bakery',
        gx: 35,
        gy: 35,
        rotation: 0,
        placedAt: 0,
        constructEndsAt: 0,
        awaitingUnveil: false,
        workshopQueue: [{ goodId: 'cinnamon_apple_pie', startedAt: 1000, endsAt: 999_999 }],
        readyFarmGoods: ['cinnamon_apple_pie'],
      });
    } else {
      existingBakery.constructEndsAt = 0;
      existingBakery.awaitingUnveil = false;
      existingBakery.workshopQueue = [{ goodId: 'cinnamon_apple_pie', startedAt: 1000, endsAt: 999_999 }];
      existingBakery.readyFarmGoods = ['cinnamon_apple_pie'];
    }
    const collector = new WorldRenderSnapshotCollector();
    const cam: Camera = { x: 0, y: 1200, zoom: 0.65, viewRot: 0 };
    collector.collect(sim, cam, 1600, 1200, 12_000, createMockResolver(), 2000, 8, { wx: 0, wy: 0, active: false }, false);
    const emittedWsPose = collector.skeletalPoses
      .slice(0, collector.skeletalCount)
      .find((p) => p.bundleGroup === 'workshops' && p.skinId === 'molly_apple_bakery');
    expect(emittedWsPose).toBeDefined();
    expect(emittedWsPose?.isWalking).toBe(true);
    expect(emittedWsPose?.greetWave ?? 0).toBeGreaterThan(0);

    // 5. WorldRenderSnapshotCollector emits live Spine `beasts` slot for burrow_chicken_coop when beasts bundle is ready
    const beastsBundle = getNamedSpineBundle('beasts');
    const prevReady = beastsBundle.ready;
    beastsBundle.ready = true;
    try {
      const coop = sim.state.buildings.find((b) => b.itemId === 'burrow_chicken_coop');
      if (!coop) {
        const tmpl = sim.state.buildings[0];
        sim.state.buildings.push({
          ...tmpl,
          uid: 'test-coop-spine',
          itemId: 'burrow_chicken_coop',
          gx: 33,
          gy: 35,
          rotation: 0,
          constructEndsAt: 0,
          awaitingUnveil: false,
        });
      }
      collector.collect(sim, cam, 1600, 1200, 12_500, createMockResolver(), 2000, 8, { wx: 0, wy: 0, active: false }, false);
      const emittedBeastPose = collector.skeletalPoses
        .slice(0, collector.skeletalCount)
        .find((p) => p.bundleGroup === 'beasts' && p.skinId === 'hen');
      expect(emittedBeastPose).toBeDefined();
    } finally {
      beastsBundle.ready = prevReady;
    }

    // 6. Locked-zone plaque clears fixed top-right HUD cluster while keeping open-field plaques untouched
    const cleared = computeSafeZonePlaquePosition(1110, 42, 240, 56, 1280, 820);
    expect(cleared.sy - 28).toBeGreaterThanOrEqual(80);
    expect(cleared.sx + 120).toBeLessThanOrEqual(1268);
    const openField = computeSafeZonePlaquePosition(640, 400, 220, 56, 1280, 820);
    expect(openField).toEqual({ sx: 640, sy: 400 });
  });

  it('Ottery River Water Pass — sky/cloud reflection uniforms, weather response, reducedMotion, and GLSL integrity', () => {
    const day = computeWaterReflectionUniforms('day', 'sunny', 'spring', false);
    const dawn = computeWaterReflectionUniforms('dawn', 'sunny', 'spring', false);
    const dusk = computeWaterReflectionUniforms('dusk', 'sunny', 'autumn', false);
    const night = computeWaterReflectionUniforms('night', 'sunny', 'spring', false);
    const rain = computeWaterReflectionUniforms('day', 'rain', 'spring', false);
    const storm = computeWaterReflectionUniforms('dusk', 'storm', 'autumn', false);
    const snow = computeWaterReflectionUniforms('day', 'snow', 'winter', false);
    const reduced = computeWaterReflectionUniforms('day', 'sunny', 'spring', true);

    // Day sky reflection is sunlit cerulean (B > R), dawn/dusk horizon is warm golden (R > B), night is moonlit silver-indigo (B > R, darker zenith)
    expect(day.skyHorizon[2]).toBeGreaterThan(day.skyHorizon[0]);
    expect(dawn.skyHorizon[0]).toBeGreaterThan(dawn.skyHorizon[2]);
    expect(dusk.skyHorizon[0]).toBeGreaterThan(dusk.skyHorizon[2]);
    expect(night.skyZenith[2]).toBeGreaterThan(night.skyZenith[0]);
    expect(night.skyZenith[0]).toBeLessThan(day.skyZenith[0]);
    expect(night.glintStrength).toBeGreaterThan(day.glintStrength);

    // Rain / storm trigger raindrop ripple interference and dampen sun glints; snow raises frost sheen
    expect(rain.rainAmount).toBeGreaterThan(0.7);
    expect(storm.rainAmount).toBe(1.0);
    expect(rain.glintStrength).toBeLessThan(day.glintStrength);
    expect(snow.frostSheen).toBeGreaterThanOrEqual(0.85);
    expect(day.frostSheen).toBe(0);

    // Reduced motion freezes motionScale to 0 and softens glint pulse
    expect(reduced.motionScale).toBe(0);
    expect(day.motionScale).toBe(1);
    expect(reduced.glintStrength).toBeLessThan(day.glintStrength);

    // Shader source integrity: GLSL ES 3.00 header, balanced braces, all reflection uniforms & cheap single-vnoise cloud reflection
    expect(WATER_FS).toContain('#version 300 es');
    expect(WATER_FS).toContain('uniform vec3 uSkyZenithColor;');
    expect(WATER_FS).toContain('uniform vec3 uSkyReflectColor;');
    expect(WATER_FS).toContain('uniform vec3 uCloudReflectColor;');
    expect(WATER_FS).toContain('uniform vec3 uWaterSunDir;');
    expect(WATER_FS).toContain('uniform vec4 uWaterWeatherParams;');
    expect(WATER_FS).toContain('in vec2 vScreenUv;');
    const openBraces = (WATER_FS.match(/\{/g) ?? []).length;
    const closeBraces = (WATER_FS.match(/\}/g) ?? []).length;
    expect(openBraces).toBe(closeBraces);
    expect(openBraces).toBeGreaterThan(8);
  });

  it('Spine Villager Emotes — worldSnapshot wires greet wave, harvest/unveil cheer, and rain_huddle cleanly', () => {
    const baseV = {
      state: 'admiring' as const,
      moodBubble: '✨',
      bubbleTimer: 0,
      greetReactTimer: 0,
      emoteKind: undefined,
      emoteTimer: 0,
    };

    // Greet tap triggers wave; explicit cheer triggers cheer; rain/storm triggers rain_huddle
    const waveRes = resolveVillagerEmoteState(
      { ...baseV, emoteKind: 'wave', emoteTimer: 1.8, greetReactTimer: 1.8 },
      'sunny',
      false,
      10_000,
      0,
      false
    );
    expect(waveRes.activeEmote).toBe('wave');
    expect(waveRes.waveWeight).toBeGreaterThan(0.8);

    const cheerRes = resolveVillagerEmoteState(
      { ...baseV, emoteKind: 'cheer', emoteTimer: 2.0 },
      'sunny',
      false,
      10_000,
      0,
      false
    );
    expect(cheerRes.activeEmote).toBe('cheer');
    expect(cheerRes.cheerWeight).toBeGreaterThan(0.8);

    const rainRes = resolveVillagerEmoteState(baseV, 'rain', false, 10_000, 0, false);
    expect(rainRes.activeEmote).toBe('rain_huddle');
    expect(rainRes.rainHuddleWeight).toBe(1);

    // Reduced motion suppresses celebratory hops/waves while keeping protective rain canopy active
    const reducedRain = resolveVillagerEmoteState(
      { ...baseV, emoteKind: 'cheer', emoteTimer: 2.0 },
      'storm',
      false,
      10_000,
      0,
      true
    );
    expect(reducedRain.cheerWeight).toBe(0);
    expect(reducedRain.rainHuddleWeight).toBe(1);
    expect(reducedRain.activeEmote).toBe('rain_huddle');

    // Live simulation greet & rain collection populate Spine skeletalPoses with emote channels
    const sim = new ParkSimulation(createMockAudio());
    const molly = sim.villagers.find((v) => v.id === 'molly')!;
    molly.gx = 17;
    molly.gy = 24;
    sim.greetVillager('molly');
    expect(molly.emoteKind).toBe('wave');

    vi.spyOn(sim, 'getCurrentWeather').mockReturnValue({
      kind: 'rain',
      icon: '🌧️',
      labelVi: 'Mưa rào',
      buffVi: 'Tự tưới cây',
      startsInSec: 0,
    });
    const collector = new WorldRenderSnapshotCollector();
    const cam: Camera = { x: 0, y: 1200, zoom: 0.7, viewRot: 0 };
    collector.collect(sim, cam, 1600, 1200, 15_000, createMockResolver(), 200, 8, { wx: 0, wy: 0, active: false }, false);
    const mollyPose = collector.skeletalPoses
      .slice(0, collector.skeletalCount)
      .find((p) => p.bundleGroup === 'villagers' && p.villagerId === 'molly');
    expect(mollyPose).toBeDefined();
    expect(mollyPose!.waveWeight).toBeGreaterThan(0);
    expect(mollyPose!.rainHuddleWeight).toBe(1);
  });
});
