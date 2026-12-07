import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  CATALOG,
  FARM_CROPS,
  getCatalogItem,
  NEW_CUSTOM_FARM_ASSET_PRICE_MULTIPLIER,
} from '../../data/catalog';
import { getItemPuzzleStarCost } from '../../data/match3Levels';
import { GRID_SIZE } from '../../data/zones';
import { MagicalAudio } from '../../engine/audio';
import { shouldGroundBlend } from '../../engine/groundBlend';
import { Camera, centerCameraOnGrid } from '../../engine/isometric';
import {
  isFarmlandSproutsSpriteKey,
  resolveFarmlandPlotSpritePair,
  SPRITE_KEYS,
} from '../../engine/spriteLoader';
import { shouldOutline } from '../../engine/toon';
import { computeSurfaceSpecularWeight } from '../../render/assets/materialMaps';
import {
  getHarmonizedSpriteScale,
  getSpriteLightingProfile,
} from '../../render/spriteLightingProfile';
import {
  canSpriteReceiveWinterSnowCap,
  resolveWebGL2SpriteMaxDim,
} from '../../render/webgl2/webgl2WorldRenderer';
import {
  encodePathKind,
  PATH_KIND_BY_TYPE,
  WorldRenderSnapshotCollector,
} from '../../render/worldSnapshot';
import type { PathType } from '../../types/game';
import {
  classifyClassicDecorSubFilter,
  getCatalogCardImageSrc,
  isWinterChristmasBuildItem,
} from '../../ui/hudShared';
import {
  isDragPaintableCatalogItem,
  isRepeatableCatalogItem,
  ParkSimulation,
  setFarmStore,
} from '../simulation';
import { SAVE_KEY } from '../simulationData';

type MinimalNodeFs = {
  existsSync: (p: string) => boolean;
  readFileSync: (p: string, enc: string) => string;
  statSync: (p: string) => { size: number };
};

async function loadNodeFsAndPath(): Promise<{
  fs: MinimalNodeFs;
  path: { join: (...parts: string[]) => string; resolve: (...parts: string[]) => string };
  rootDir: string;
}> {
  const fs = (await import(/* @vite-ignore */ 'node:' + 'fs')) as unknown as MinimalNodeFs;
  const path = (await import(/* @vite-ignore */ 'node:' + 'path')) as {
    join: (...parts: string[]) => string;
    resolve: (...parts: string[]) => string;
  };
  const proc = (globalThis as unknown as { process: { cwd: () => string } }).process;
  return { fs, path, rootDir: path.resolve(proc.cwd()) };
}

function createMockAudio(): MagicalAudio {
  return new Proxy(
    {},
    {
      get: (_t, prop) => (prop === 'enabled' || prop === 'bgmEnabled' ? true : vi.fn()),
    }
  ) as unknown as MagicalAudio;
}

function findFreeSpot(
  sim: ParkSimulation,
  itemId: string,
  rot: 0 | 1 | 2 | 3 = 0
): { gx: number; gy: number } {
  const item = getCatalogItem(itemId)!;
  const { bw, bh } = sim.getBuildingFootprint(item, rot);
  for (let gy = 0; gy <= GRID_SIZE - bh; gy++) {
    for (let gx = 0; gx <= GRID_SIZE - bw; gx++) {
      if (sim.canPlaceItem(item, gx, gy, rot).ok) {
        return { gx, gy };
      }
    }
  }
  throw new Error(`No free spot found for ${itemId}`);
}

const NEW_20_PATH_SLUGS = [
  'terracotta_brick',
  'sakura_flagstone',
  'moss_stepping',
  'golden_yellow_brick',
  'blue_slate',
  'bamboo_boardwalk',
  'marble_checker',
  'sandstone_mosaic',
  'autumn_leaf_trail',
  'river_pebble',
  'red_carpet_royal',
  'hex_honeycomb',
  'amethyst_rune',
  'pastel_candy',
  'basalt_ember',
  'beach_shell_sand',
  'lavender_cobble',
  'timber_log_slices',
  'crystal_ice_tile',
  'emerald_garden_tile',
] as const;

const NEW_20_FENCE_SLUGS = [
  'white_picket',
  'bamboo_zen',
  'wrought_iron_victorian',
  'split_rail_ranch',
  'red_brick_pillar',
  'rose_trellis',
  'wisteria_vine',
  'mushroom_log',
  'driftwood_rope',
  'cactus_adobe',
  'crystal_rune',
  'candy_wafer',
  'slate_dry_stone',
  'pumpkin_hay',
  'sunflower_wattle',
  'brass_steampunk',
  'nordic_timber',
  'pagoda_red_rail',
  'topiary_spiral',
  'stained_glass_garden',
] as const;

const NEW_20_TREE_SLUGS = [
  'wisteria',
  'jacaranda',
  'flamboyant_red',
  'cypress_tuscan',
  'olive_ancient',
  'palm_coconut',
  'ginkgo_gold',
  'bamboo_grove',
  'peach_blossom',
  'apricot_tet',
  'baobab_savanna',
  'redwood_giant',
  'orange_grove',
  'cherry_fruit',
  'magnolia_cream',
  'blue_spruce',
  'bonsai_pine',
  'crystal_starlight',
  'candy_cotton',
  'lantern_banyan',
] as const;

const NEW_15_PLOT_SLUGS = [
  'bamboo',
  'marble',
  'white_picket',
  'terracotta',
  'moss_log',
  'slate_blue',
  'brass_gear',
  'sakura_wood',
  'wattle',
  'amethyst',
  'sandstone',
  'coral_shell',
  'copper_patina',
  'autumn_hay',
  'crystal_ice',
] as const;

const NEW_70_WORLD_SPRITE_KEYS: ReadonlyArray<string> = [
  ...NEW_20_FENCE_SLUGS.map((s) => `fence_${s}`),
  ...NEW_20_TREE_SLUGS.map((s) => `env_tree_${s}`),
  ...NEW_15_PLOT_SLUGS.flatMap((s) => [`crop_plot_${s}_tilled`, `crop_plot_${s}_sprouts`]),
];

describe('Mega Expansion Phase 1 (75 Buildable Farm Items & 70 New World Sprites)', () => {
  afterEach(() => {
    setFarmStore({
      read: () => globalThis.localStorage?.getItem(SAVE_KEY) ?? null,
      write: (json) => globalThis.localStorage?.setItem(SAVE_KEY, json),
    });
  });

  it('registers all 70 new world sprites cleanly in SPRITE_KEYS (606 total incl. Phase 2 + 4 plot styles), groundBlend, toon, lighting, snow caps & mobile atlas caps', () => {
    const keySet = new Set<string>(SPRITE_KEYS);
    expect(SPRITE_KEYS.length).toBe(606);
    expect(keySet.size).toBe(606);

    for (const key of NEW_70_WORLD_SPRITE_KEYS) {
      expect(keySet.has(key), `SPRITE_KEYS missing ${key}`).toBe(true);
      expect(shouldGroundBlend(key), `groundBlend missing ${key}`).toBe(true);
      expect(shouldOutline(key), `toon should exempt ${key}`).toBe(false);
    }

    for (const slug of NEW_20_FENCE_SLUGS) {
      const key = `fence_${slug}`;
      expect(resolveWebGL2SpriteMaxDim(key, 256)).toBe(128);
      expect(canSpriteReceiveWinterSnowCap(key)).toBe(true);
      expect(getSpriteLightingProfile(key)).toBe(slug === 'crystal_rune' ? 2 : 0);
    }
    expect(computeSurfaceSpecularWeight('fence_stained_glass_garden', 0)).toBeGreaterThanOrEqual(0.7);
    expect(computeSurfaceSpecularWeight('fence_white_picket', 0)).toBeLessThanOrEqual(0.15);

    for (const slug of NEW_20_TREE_SLUGS) {
      const key = `env_tree_${slug}`;
      expect(resolveWebGL2SpriteMaxDim(key, 256)).toBe(128);
      expect(canSpriteReceiveWinterSnowCap(key)).toBe(true);
      const expectedProfile =
        slug === 'crystal_starlight' || slug === 'lantern_banyan' ? 2 : 0;
      expect(getSpriteLightingProfile(key)).toBe(expectedProfile);
    }

    for (const slug of NEW_15_PLOT_SLUGS) {
      const tilled = `crop_plot_${slug}_tilled`;
      const sprouts = `crop_plot_${slug}_sprouts`;
      expect(resolveWebGL2SpriteMaxDim(tilled, 256)).toBe(160);
      expect(resolveWebGL2SpriteMaxDim(sprouts, 256)).toBe(160);
      expect(canSpriteReceiveWinterSnowCap(tilled)).toBe(false);
      expect(canSpriteReceiveWinterSnowCap(sprouts)).toBe(false);
      expect(canSpriteReceiveWinterSnowCap(`conn:${tilled}:16`)).toBe(false);
      expect(getSpriteLightingProfile(tilled)).toBe(0);
      expect(getSpriteLightingProfile(sprouts)).toBe(0);
      expect(resolveFarmlandPlotSpritePair(tilled)).toEqual({ tilled, sprouts });
      expect(resolveFarmlandPlotSpritePair(sprouts)).toEqual({ tilled, sprouts });
      expect(isFarmlandSproutsSpriteKey(sprouts)).toBe(true);
      expect(isFarmlandSproutsSpriteKey(tilled)).toBe(false);
    }
  });

  it('wires all 20 new paths with unique 5-bit WebGL2 path kinds (5..24), Build Dock thumbnails, drag-paint/erase & save/reload', async () => {
    const { fs, path, rootDir } = await loadNodeFsAndPath();
    let savedJson: string | null = null;
    setFarmStore({
      read: () => savedJson,
      write: (v) => {
        savedJson = v;
      },
    });
    const sim = new ParkSimulation(createMockAudio());
    sim.state.level = 10;
    sim.state.galleons = 500_000_000;
    sim.ensureFarmBarn().capacity = 200;

    expect(NEW_CUSTOM_FARM_ASSET_PRICE_MULTIPLIER).toBe(100);
    // Classic pre-existing path prices must stay untouched
    expect(getCatalogItem('path_cobble')!.cost).toBe(500);
    expect(getCatalogItem('path_snow_brick')!.cost).toBe(1_200);
    expect(getCatalogItem('path_wood_pier')!.cost).toBe(1_500);

    const seenKinds = new Set<number>();
    const placedCoords: Array<{ slug: PathType; gx: number; gy: number }> = [];

    NEW_20_PATH_SLUGS.forEach((slug, idx) => {
      const id = `path_${slug}`;
      const item = getCatalogItem(id);
      expect(item, `CATALOG missing ${id}`).toBeDefined();
      expect(CATALOG.filter((c) => c.id === id).length).toBe(1);
      expect(item!.category).toBe('path');
      expect(item!.pathType).toBe(slug);
      expect(item!.width).toBe(1);
      expect(item!.height).toBe(1);
      expect(item!.buildDurationSec).toBe(0);
      expect(getItemPuzzleStarCost(item!)).toBe(0);
      expect(item!.unlockLevel).toBeGreaterThanOrEqual(1);
      expect(item!.unlockLevel).toBeLessThanOrEqual(6);
      expect(item!.cost).toBeGreaterThanOrEqual(80_000);
      expect(item!.cost).toBeLessThanOrEqual(220_000);
      expect(item!.cost % 10_000).toBe(0);
      expect(item!.xpPerCollect).toBeLessThanOrEqual(10);
      expect(item!.wonder).toBeLessThanOrEqual(5);
      expect(item!.comfort).toBeLessThanOrEqual(5);
      expect(isDragPaintableCatalogItem(item!)).toBe(true);
      expect(isWinterChristmasBuildItem(item!)).toBe(false);

      const expectedThumb = `/game/trang-trai-hang-soc/paintings/catalog/${id}.webp`;
      expect(getCatalogCardImageSrc(item!)).toBe(expectedThumb);
      const diskThumb = path.join(rootDir, 'public', 'paintings', 'catalog', `${id}.webp`);
      expect(fs.existsSync(diskThumb), `Missing road thumbnail: ${diskThumb}`).toBe(true);
      expect(fs.statSync(diskThumb).size).toBeLessThanOrEqual(150 * 1024);

      const encoded = encodePathKind(slug);
      expect(encoded).toBe(5 + idx);
      expect(PATH_KIND_BY_TYPE[slug]).toBe(5 + idx);
      expect(seenKinds.has(encoded)).toBe(false);
      seenKinds.add(encoded);

      let spot: { gx: number; gy: number } | null = null;
      for (let gy = 0; gy < GRID_SIZE && !spot; gy++) {
        for (let gx = 0; gx < GRID_SIZE; gx++) {
          if (sim.grid[gy][gx].path === 'none' && sim.canPlaceItem(item!, gx, gy, 0).ok) {
            spot = { gx, gy };
            break;
          }
        }
      }
      expect(spot, `No empty path tile found for ${id}`).not.toBeNull();
      expect(sim.placeItem(item!, spot!.gx, spot!.gy, 0), `failed placing ${id}`).toBe(true);
      expect(sim.grid[spot!.gy][spot!.gx].path).toBe(slug);
      placedCoords.push({ slug, gx: spot!.gx, gy: spot!.gy });
    });

    // Verify save/reload preserves all 20 new path types
    sim.saveToStorage();
    expect(savedJson).toBeTruthy();
    const reloaded = new ParkSimulation(createMockAudio());
    for (const rec of placedCoords) {
      expect(reloaded.grid[rec.gy][rec.gx].path).toBe(rec.slug);
    }

    // Verify drag-erase removes a new path cleanly
    const sample = placedCoords[0];
    expect(reloaded.eraseBrushAtTile(sample.gx, sample.gy)).toBe(true);
    expect(reloaded.grid[sample.gy][sample.gx].path).toBe('none');
  });

  it('ships all 20 drag-paintable/erasable fences and all 20 varied-style trees with exact dimensions, pricing & sub-filters', () => {
    setFarmStore({ read: () => null, write: () => {} });
    const sim = new ParkSimulation(createMockAudio());
    sim.state.level = 10;
    sim.state.galleons = 500_000_000;
    sim.ensureFarmBarn().capacity = 200;

    for (const slug of NEW_20_FENCE_SLUGS) {
      const id = `fence_${slug}`;
      const item = getCatalogItem(id)!;
      expect(item, `CATALOG missing ${id}`).toBeDefined();
      expect(CATALOG.filter((c) => c.id === id).length).toBe(1);
      expect(item.category).toBe('decor');
      expect(item.spriteKey).toBe(id);
      expect(item.width).toBe(1);
      expect(item.height).toBe(1);
      expect(item.buildDurationSec).toBe(0);
      expect(getItemPuzzleStarCost(item)).toBe(0);
      expect(item.unlockLevel).toBeGreaterThanOrEqual(1);
      expect(item.unlockLevel).toBeLessThanOrEqual(6);
      expect(item.cost).toBeGreaterThanOrEqual(160_000);
      expect(item.cost).toBeLessThanOrEqual(450_000);
      expect(item.cost % 10_000).toBe(0);
      expect(item.xpPerCollect).toBeLessThanOrEqual(10);
      expect(item.wonder).toBeLessThanOrEqual(5);
      expect(item.comfort).toBeLessThanOrEqual(5);
      expect(isWinterChristmasBuildItem(item)).toBe(false);
      expect(isDragPaintableCatalogItem(item)).toBe(true);
      expect(isRepeatableCatalogItem(item)).toBe(true);
      expect(classifyClassicDecorSubFilter(item)).toBe('fences');

      const spot = findFreeSpot(sim, id);
      expect(sim.placeItem(item, spot.gx, spot.gy, 0)).toBe(true);
      expect(sim.grid[spot.gy][spot.gx].buildingUid).toBeTruthy();
      expect(sim.eraseBrushAtTile(spot.gx, spot.gy)).toBe(true);
      expect(sim.grid[spot.gy][spot.gx].buildingUid).toBeNull();
    }

    for (const slug of NEW_20_TREE_SLUGS) {
      const id = `tree_${slug}`;
      const item = getCatalogItem(id)!;
      expect(item, `CATALOG missing ${id}`).toBeDefined();
      expect(CATALOG.filter((c) => c.id === id).length).toBe(1);
      expect(item.category).toBe('decor');
      expect(item.spriteKey).toBe(`env_tree_${slug}`);
      const isGiant = slug === 'baobab_savanna' || slug === 'redwood_giant';
      expect(item.width).toBe(isGiant ? 2 : 1);
      expect(item.height).toBe(isGiant ? 2 : 1);
      expect(item.buildDurationSec).toBe(0);
      expect(getItemPuzzleStarCost(item)).toBe(0);
      expect(item.unlockLevel).toBeGreaterThanOrEqual(1);
      expect(item.unlockLevel).toBeLessThanOrEqual(7);
      expect(item.cost).toBeGreaterThanOrEqual(350_000);
      expect(item.cost).toBeLessThanOrEqual(950_000);
      expect(item.cost % 10_000).toBe(0);
      expect(item.xpPerCollect).toBeLessThanOrEqual(20);
      expect(item.wonder).toBeLessThanOrEqual(10);
      expect(item.comfort).toBeLessThanOrEqual(10);
      expect(isWinterChristmasBuildItem(item)).toBe(false);
      expect(classifyClassicDecorSubFilter(item)).toBe('nature');
      expect(getHarmonizedSpriteScale(item)).toBeGreaterThanOrEqual(1.05);

      const spot = findFreeSpot(sim, id);
      expect(sim.placeItem(item, spot.gx, spot.gy, 0)).toBe(true);
    }
  });

  it('supports full farming loop, save/reload persistence, mask12 snapshot & Build Dock priority across all 15 new farmland plots', async () => {
    const { fs, path, rootDir } = await loadNodeFsAndPath();
    const dockSrc = fs.readFileSync(path.join(rootDir, 'src', 'ui', 'hudHeaderAndDock.ts'), 'utf8');

    let savedJson: string | null = null;
    setFarmStore({
      read: () => savedJson,
      write: (v) => {
        savedJson = v;
      },
    });
    const sim = new ParkSimulation(createMockAudio());
    sim.state.level = 10;
    sim.state.galleons = 500_000_000;
    sim.ensureFarmBarn().capacity = 200;

    const placedPlots: Array<{ id: string; uid: string }> = [];

    for (const slug of NEW_15_PLOT_SLUGS) {
      const id = `farmland_plot_${slug}`;
      const item = getCatalogItem(id)!;
      expect(item, `CATALOG missing ${id}`).toBeDefined();
      expect(CATALOG.filter((c) => c.id === id).length).toBe(1);
      expect(item.category).toBe('decor');
      expect(item.isFarmlandPlot).toBe(true);
      expect(item.isRuralFarmstead).toBe(true);
      expect(item.connectableGroup).toBe('farmland');
      expect(item.width).toBe(2);
      expect(item.height).toBe(2);
      expect(item.buildDurationSec).toBe(0);
      expect(getItemPuzzleStarCost(item)).toBe(0);
      expect(item.unlockLevel).toBeGreaterThanOrEqual(1);
      expect(item.unlockLevel).toBeLessThanOrEqual(6);
      expect(item.cost).toBeGreaterThanOrEqual(400_000);
      expect(item.cost).toBeLessThanOrEqual(750_000);
      expect(item.cost % 10_000).toBe(0);
      expect(item.xpPerCollect).toBe(8);
      expect(item.wonder).toBeLessThanOrEqual(10);
      expect(item.comfort).toBeLessThanOrEqual(10);
      expect(item.spriteKey).toBe(`crop_plot_${slug}_tilled`);
      expect(getHarmonizedSpriteScale(item)).toBe(1.0);
      expect(classifyClassicDecorSubFilter(item)).toBe('nature');
      expect(dockSrc).toContain(`'${id}'`);

      const spot = findFreeSpot(sim, id);
      expect(sim.placeItem(item, spot.gx, spot.gy, 0)).toBe(true);
      const plot = sim.state.buildings.at(-1)!;
      expect(plot.itemId).toBe(id);

      expect(sim.buyCropSeedWithGold('ottery_wheat', 2).ok).toBe(true);
      expect(sim.plantCropOnPlot(plot.uid, 'ottery_wheat').ok).toBe(true);
      expect(sim.waterCropPlot(plot.uid).ok).toBe(true);
      plot.cropReadyAt = Date.now() - 1000;
      const beforeWheat = sim.getFarmItemCount('ottery_wheat');
      expect(sim.harvestCropPlot(plot.uid).ok).toBe(true);
      expect(sim.getFarmItemCount('ottery_wheat')).toBeGreaterThanOrEqual(
        beforeWheat + FARM_CROPS.ottery_wheat.yieldQty
      );

      expect(sim.plantCropOnPlot(plot.uid, 'ottery_wheat').ok).toBe(true);
      placedPlots.push({ id, uid: plot.uid });
    }

    // Save/reload preserves all 15 plot IDs without migrating to farmland_plot
    sim.saveToStorage();
    expect(savedJson).toBeTruthy();
    const reloaded = new ParkSimulation(createMockAudio());
    for (const rec of placedPlots) {
      const restored = reloaded.state.buildings.find((b) => b.uid === rec.uid);
      expect(restored, `lost ${rec.id} after reload`).toBeDefined();
      expect(restored!.itemId).toBe(rec.id);
      expect(restored!.cropId).toBe('ottery_wheat');
    }

    // Connected mask12 snapshot check on two new adjacent farmland plots
    const anchor = findFreeSpot(reloaded, 'burrow_house_canon');
    const now = Date.now();
    reloaded.state.buildings.push(
      {
        uid: 'test_mega_bamboo',
        itemId: 'farmland_plot_bamboo',
        gx: anchor.gx,
        gy: anchor.gy,
        rotation: 0,
        stars: 1,
        placedAt: now - 50_000,
        constructEndsAt: 0,
        lastTickAt: now,
        storedSickle: 0,
        storedXp: 0,
        readyBubbles: 0,
        durability: 100,
        visitorsServed: 0,
        cropId: 'ottery_wheat',
        cropPlantedAt: now - 40_000,
        cropReadyAt: now + 60_000,
      },
      {
        uid: 'test_mega_crystal',
        itemId: 'farmland_plot_crystal_ice',
        gx: anchor.gx + 2,
        gy: anchor.gy,
        rotation: 0,
        stars: 1,
        placedAt: now - 50_000,
        constructEndsAt: 0,
        lastTickAt: now,
        storedSickle: 0,
        storedXp: 0,
        readyBubbles: 0,
        durability: 100,
        visitorsServed: 0,
      }
    );
    reloaded.rebuildGrid();

    const resolvedKeys: string[] = [];
    const collector = new WorldRenderSnapshotCollector();
    const cam: Camera = { x: 0, y: 0, zoom: 0.85, viewRot: 0 };
    centerCameraOnGrid(cam, anchor.gx + 2, anchor.gy + 1);
    collector.collect(
      reloaded,
      cam,
      1280,
      800,
      now,
      {
        resolve: (k: string) => {
          resolvedKeys.push(k);
          return { id: 1, width: 372, height: 223 };
        },
      },
      2000,
      8,
      { wx: 0, wy: 0, active: false },
      false
    );
    expect(resolvedKeys.some((k) => k.startsWith('conn:crop_plot_bamboo_sprouts:'))).toBe(true);
    expect(resolvedKeys.some((k) => k.startsWith('conn:crop_plot_crystal_ice_tilled:'))).toBe(true);
  });

  it('ships valid <=150KB WebP files on disk for all 70 new world sprite keys', async () => {
    const { fs, path, rootDir } = await loadNodeFsAndPath();
    const spritesDir = path.join(rootDir, 'public', 'sprites');
    for (const key of NEW_70_WORLD_SPRITE_KEYS) {
      const filePath = path.join(spritesDir, `${key}.webp`);
      expect(fs.existsSync(filePath), `Missing WebP on disk: ${filePath}`).toBe(true);
      expect(fs.statSync(filePath).size).toBeLessThanOrEqual(150 * 1024);
    }
  });
});
