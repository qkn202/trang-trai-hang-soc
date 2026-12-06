import { describe, expect, it, vi } from 'vitest';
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
import {
  getHarmonizedSpriteScale,
  getSpriteLightingProfile,
} from '../../render/spriteLightingProfile';
import {
  canSpriteReceiveWinterSnowCap,
  resolveWebGL2SpriteMaxDim,
} from '../../render/webgl2/webgl2WorldRenderer';
import { WorldRenderSnapshotCollector } from '../../render/worldSnapshot';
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

const NEW_20_SPRITE_KEYS = [
  'crop_plot_stone_tilled',
  'crop_plot_stone_sprouts',
  'crop_plot_brick_tilled',
  'crop_plot_brick_sprouts',
  'crop_plot_herb_tilled',
  'crop_plot_herb_sprouts',
  'burrow_oak_picket_fence',
  'burrow_boxwood_hedge_fence',
  'burrow_cobble_wall_fence',
  'burrow_flower_arch_gate',
  'env_tree_sakura',
  'env_tree_autumn_maple',
  'env_tree_weeping_willow',
  'env_tree_golden_birch',
  'env_tree_lemon_citrus',
  'env_bush_lavender_stone',
  'prop_wooden_well',
  'prop_scarecrow_pumpkin',
  'prop_stone_bench_lantern',
  'prop_hay_cart_decor',
] as const;

const NEW_3_FARMLAND_PLOT_IDS = [
  'farmland_plot_stone',
  'farmland_plot_brick',
  'farmland_plot_herb',
] as const;

const NEW_4_FENCE_AND_GATE_IDS = [
  'burrow_oak_picket_fence',
  'burrow_boxwood_hedge_fence',
  'burrow_cobble_wall_fence',
  'burrow_flower_arch_gate',
] as const;

const NEW_6_TREE_AND_NATURE_IDS = [
  'burrow_sakura_tree',
  'burrow_autumn_maple_tree',
  'burrow_weeping_willow_tree',
  'burrow_golden_birch_tree',
  'burrow_lemon_citrus_tree',
  'burrow_lavender_stone_bush',
] as const;

const NEW_4_FARM_PROP_IDS = [
  'burrow_wooden_well',
  'burrow_scarecrow_pumpkin',
  'burrow_stone_bench_lantern',
  'burrow_hay_cart_decor',
] as const;

const ALL_17_NEW_CATALOG_IDS = [
  ...NEW_3_FARMLAND_PLOT_IDS,
  ...NEW_4_FENCE_AND_GATE_IDS,
  ...NEW_6_TREE_AND_NATURE_IDS,
  ...NEW_4_FARM_PROP_IDS,
] as const;

describe('Everyday Hang Sóc Farm Assets Expansion (20 Sprites & 17 Buildable Catalog Items)', () => {
  it('registers all 20 new sprites in SPRITE_KEYS, groundBlend, toon exclusion, lighting profiles, snow caps & mobile atlas dims', () => {
    const keySet = new Set<string>(SPRITE_KEYS);
    expect(SPRITE_KEYS.length).toBe(606);
    expect(keySet.size).toBe(606);

    for (const key of NEW_20_SPRITE_KEYS) {
      expect(keySet.has(key), `SPRITE_KEYS missing ${key}`).toBe(true);
      expect(shouldGroundBlend(key), `groundBlend missing ${key}`).toBe(true);
      expect(shouldOutline(key), `toon should exempt ${key}`).toBe(false);
      expect(resolveWebGL2SpriteMaxDim(key, 256)).toBeLessThanOrEqual(160);
    }

    // Farmland plots stay snow-free & organic matte (profile 0)
    for (const key of [
      'crop_plot_stone_tilled',
      'crop_plot_stone_sprouts',
      'crop_plot_brick_tilled',
      'crop_plot_brick_sprouts',
      'crop_plot_herb_tilled',
      'crop_plot_herb_sprouts',
    ]) {
      expect(canSpriteReceiveWinterSnowCap(key)).toBe(false);
      expect(canSpriteReceiveWinterSnowCap(`conn:${key}:16`)).toBe(false);
      expect(getSpriteLightingProfile(key)).toBe(0);
    }

    // Trees & fences receive winter snow caps cleanly; lantern bench gets emissive profile 2
    for (const key of [
      'env_tree_sakura',
      'env_tree_autumn_maple',
      'env_tree_weeping_willow',
      'env_tree_golden_birch',
      'env_tree_lemon_citrus',
      'env_bush_lavender_stone',
      'burrow_oak_picket_fence',
      'burrow_boxwood_hedge_fence',
      'burrow_cobble_wall_fence',
      'burrow_flower_arch_gate',
    ]) {
      expect(canSpriteReceiveWinterSnowCap(key)).toBe(true);
      expect(getSpriteLightingProfile(key)).toBe(0);
    }

    expect(getSpriteLightingProfile('prop_wooden_well')).toBe(0);
    expect(getSpriteLightingProfile('prop_scarecrow_pumpkin')).toBe(0);
    expect(getSpriteLightingProfile('prop_hay_cart_decor')).toBe(0);
    expect(getSpriteLightingProfile('prop_stone_bench_lantern')).toBe(2);

    // Helper mapping for farmland plot tilled/sprouts pairs
    expect(resolveFarmlandPlotSpritePair('crop_plot_tilled')).toEqual({
      tilled: 'crop_plot_tilled',
      sprouts: 'crop_plot_sprouts',
    });
    expect(resolveFarmlandPlotSpritePair('crop_plot_stone_tilled')).toEqual({
      tilled: 'crop_plot_stone_tilled',
      sprouts: 'crop_plot_stone_sprouts',
    });
    expect(resolveFarmlandPlotSpritePair('crop_plot_brick_sprouts')).toEqual({
      tilled: 'crop_plot_brick_tilled',
      sprouts: 'crop_plot_brick_sprouts',
    });
    expect(resolveFarmlandPlotSpritePair('crop_plot_herb_tilled')).toEqual({
      tilled: 'crop_plot_herb_tilled',
      sprouts: 'crop_plot_herb_sprouts',
    });
    expect(isFarmlandSproutsSpriteKey('crop_plot_stone_sprouts')).toBe(true);
    expect(isFarmlandSproutsSpriteKey('crop_plot_brick_sprouts')).toBe(true);
    expect(isFarmlandSproutsSpriteKey('crop_plot_herb_sprouts')).toBe(true);
    expect(isFarmlandSproutsSpriteKey('crop_plot_stone_tilled')).toBe(false);
  });

  it('ships all 17 new everyday non-winter buildable catalog items unlocked early (Lv.1-4), 100x price scale, 0 stars, 0s build time, and placeable', () => {
    expect(NEW_CUSTOM_FARM_ASSET_PRICE_MULTIPLIER).toBe(100);
    const expectedCosts: Record<(typeof ALL_17_NEW_CATALOG_IDS)[number], number> = {
      farmland_plot_stone: 400_000,
      farmland_plot_brick: 450_000,
      farmland_plot_herb: 600_000,
      burrow_oak_picket_fence: 180_000,
      burrow_boxwood_hedge_fence: 220_000,
      burrow_cobble_wall_fence: 250_000,
      burrow_flower_arch_gate: 650_000,
      burrow_sakura_tree: 550_000,
      burrow_autumn_maple_tree: 500_000,
      burrow_weeping_willow_tree: 950_000,
      burrow_golden_birch_tree: 450_000,
      burrow_lemon_citrus_tree: 600_000,
      burrow_lavender_stone_bush: 300_000,
      burrow_wooden_well: 750_000,
      burrow_scarecrow_pumpkin: 450_000,
      burrow_stone_bench_lantern: 550_000,
      burrow_hay_cart_decor: 800_000,
    };

    setFarmStore({ read: () => null, write: () => {} });
    const sim = new ParkSimulation(createMockAudio());
    sim.state.level = 5;
    sim.state.galleons = 500_000_000;
    const spriteSet = new Set<string>(SPRITE_KEYS);

    for (const id of ALL_17_NEW_CATALOG_IDS) {
      const item = getCatalogItem(id);
      expect(item, `CATALOG missing ${id}`).toBeDefined();
      expect(CATALOG.filter((c) => c.id === id).length).toBe(1);
      expect(isWinterChristmasBuildItem(item!)).toBe(false);
      expect(item!.category).toBe('decor');
      expect(item!.cost).toBe(expectedCosts[id]);
      expect(item!.xpPerCollect).toBeLessThanOrEqual(20);
      expect(item!.wonder).toBeLessThanOrEqual(10);
      expect(item!.comfort).toBeLessThanOrEqual(10);
      expect(item!.buildDurationSec).toBe(0);
      expect(item!.unlockLevel).toBeGreaterThanOrEqual(1);
      expect(item!.unlockLevel).toBeLessThanOrEqual(4);
      expect(getItemPuzzleStarCost(item!)).toBe(0);
      expect(item!.spriteKey && spriteSet.has(item!.spriteKey)).toBe(true);
      expect(getCatalogCardImageSrc(item!)).toBe(
        `/game/trang-trai-hang-soc/sprites/${item!.spriteKey}.webp`
      );
      expect(item!.isZooFence).toBeFalsy();

      const beforeGold = sim.state.galleons;
      const spot = findFreeSpot(sim, id);
      expect(sim.placeItem(item!, spot.gx, spot.gy, 0), `failed placing ${id}`).toBe(true);
      expect(sim.state.galleons).toBe(beforeGold - expectedCosts[id]);
      const placed = sim.state.buildings.find((b) => b.itemId === id);
      expect(placed).toBeDefined();
      expect(placed!.paidSickle).toBe(expectedCosts[id]);
    }
  });

  it('supports full farming loop (plant, water, grow, harvest, save/reload, mask12 snapshot) identically across all 3 new farmland plots', () => {
    let savedJson: string | null = null;
    setFarmStore({
      read: () => savedJson,
      write: (v) => {
        savedJson = v;
      },
    });
    const sim = new ParkSimulation(createMockAudio());
    sim.state.level = 6;
    sim.state.galleons = 500_000_000;

    // Place all 3 new farmland plot types adjacent to existing/each other and test full crop lifecycle
    const placedUids: Array<{ id: string; uid: string; tilled: string; sprouts: string }> = [];
    for (const id of NEW_3_FARMLAND_PLOT_IDS) {
      const item = getCatalogItem(id)!;
      expect(item.isFarmlandPlot).toBe(true);
      expect(item.isRuralFarmstead).toBe(true);
      expect(item.connectableGroup).toBe('farmland');
      expect(item.width).toBe(2);
      expect(item.height).toBe(2);
      expect(getHarmonizedSpriteScale(item)).toBe(1.0);
      expect(isRepeatableCatalogItem(item)).toBe(true);
      expect(classifyClassicDecorSubFilter(item)).toBe('nature');

      const spot = findFreeSpot(sim, id);
      expect(sim.placeItem(item, spot.gx, spot.gy, 0)).toBe(true);
      const plot = sim.state.buildings.at(-1)!;
      expect(plot.itemId).toBe(id);

      // Buy seed, plant, water (Aguamenti), verify sprouts stage sprite, harvest
      expect(sim.buyCropSeedWithGold('ottery_wheat', 2).ok).toBe(true);
      expect(sim.plantCropOnPlot(plot.uid, 'ottery_wheat').ok).toBe(true);
      expect(plot.cropId).toBe('ottery_wheat');

      const beforeReadyAt = plot.cropReadyAt!;
      expect(sim.waterCropPlot(plot.uid).ok).toBe(true);
      expect(plot.cropWateredBoost).toBe(true);
      expect(plot.cropReadyAt!).toBeLessThan(beforeReadyAt);

      // Ready & harvest
      plot.cropReadyAt = Date.now() - 1000;
      const beforeWheat = sim.getFarmItemCount('ottery_wheat');
      expect(sim.harvestCropPlot(plot.uid).ok).toBe(true);
      expect(sim.getFarmItemCount('ottery_wheat')).toBeGreaterThanOrEqual(
        beforeWheat + FARM_CROPS.ottery_wheat.yieldQty
      );
      expect(plot.cropId ?? null).toBeNull();

      // Re-plant for save/reload persistence check
      expect(sim.plantCropOnPlot(plot.uid, 'ottery_wheat').ok).toBe(true);
      const pair = resolveFarmlandPlotSpritePair(item.spriteKey);
      placedUids.push({ id, uid: plot.uid, tilled: pair.tilled, sprouts: pair.sprouts });
    }

    // Save and reload: NONE of the 3 new farmland plots may be migrated into 'farmland_plot'
    sim.saveToStorage();
    expect(savedJson).toBeTruthy();
    const reloaded = new ParkSimulation(createMockAudio());
    for (const rec of placedUids) {
      const restored = reloaded.state.buildings.find((b) => b.uid === rec.uid);
      expect(restored, `lost ${rec.id} after reload`).toBeDefined();
      expect(restored!.itemId).toBe(rec.id);
      expect(restored!.cropId).toBe('ottery_wheat');
    }

    // Place 2 stone plots side-by-side at open coords and verify WorldRenderSnapshot emits own `conn:crop_plot_stone_*`
    const anchor = findFreeSpot(reloaded, 'burrow_house_canon');
    const stoneItem = getCatalogItem('farmland_plot_stone')!;
    const brickItem = getCatalogItem('farmland_plot_brick')!;
    const now = Date.now();
    reloaded.state.buildings.push(
      {
        uid: 'test_conn_stone',
        itemId: 'farmland_plot_stone',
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
        cropReadyAt: now + 60_000, // ~40% grown -> sprouts stage!
      },
      {
        uid: 'test_conn_brick',
        itemId: 'farmland_plot_brick',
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
    expect(stoneItem.connectableGroup).toBe('farmland');
    expect(brickItem.connectableGroup).toBe('farmland');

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
    expect(resolvedKeys.some((k) => k.startsWith('conn:crop_plot_stone_sprouts:'))).toBe(true);
    expect(resolvedKeys.some((k) => k.startsWith('conn:crop_plot_brick_tilled:'))).toBe(true);
  });

  it('wires drag-paint/erase for 1x1 fences, decor sub-filters for all 14 scenery items, and bench/stash flags cleanly', () => {
    setFarmStore({ read: () => null, write: () => {} });
    const sim = new ParkSimulation(createMockAudio());
    sim.state.level = 5;
    sim.state.galleons = 500_000_000;

    for (const fenceId of [
      'burrow_oak_picket_fence',
      'burrow_boxwood_hedge_fence',
      'burrow_cobble_wall_fence',
    ]) {
      const fence = getCatalogItem(fenceId)!;
      expect(isDragPaintableCatalogItem(fence)).toBe(true);
      expect(isRepeatableCatalogItem(fence)).toBe(true);
      expect(classifyClassicDecorSubFilter(fence)).toBe('fences');
      const spot = findFreeSpot(sim, fenceId);
      expect(sim.placeItem(fence, spot.gx, spot.gy, 0)).toBe(true);
      expect(sim.grid[spot.gy][spot.gx].zooFence).toBe(false);
      expect(sim.grid[spot.gy][spot.gx].buildingUid).toBeTruthy();
      expect(sim.eraseBrushAtTile(spot.gx, spot.gy)).toBe(true);
      expect(sim.grid[spot.gy][spot.gx].buildingUid).toBeNull();
    }

    const arch = getCatalogItem('burrow_flower_arch_gate')!;
    expect(classifyClassicDecorSubFilter(arch)).toBe('fences');
    expect(isDragPaintableCatalogItem(arch)).toBe(false);

    for (const treeId of NEW_6_TREE_AND_NATURE_IDS) {
      expect(classifyClassicDecorSubFilter(getCatalogItem(treeId)!)).toBe('nature');
    }

    const benchLantern = getCatalogItem('burrow_stone_bench_lantern')!;
    expect(benchLantern.isBench).toBe(true);
    expect(classifyClassicDecorSubFilter(benchLantern)).toBe('lights');

    for (const propId of [
      'burrow_wooden_well',
      'burrow_scarecrow_pumpkin',
      'burrow_hay_cart_decor',
    ]) {
      expect(classifyClassicDecorSubFilter(getCatalogItem(propId)!)).toBe('landmarks');
    }
  });

  it('keeps all 3 new farmland plots visible in Build Dock (PROD_PLOT_PRIORITY and not excluded from decor)', async () => {
    const { fs, path, rootDir } = await loadNodeFsAndPath();
    const dockSrc = fs.readFileSync(path.join(rootDir, 'src', 'ui', 'hudHeaderAndDock.ts'), 'utf8');
    for (const plotId of NEW_3_FARMLAND_PLOT_IDS) {
      expect(dockSrc).toContain(`'${plotId}'`);
      expect(dockSrc).not.toContain(`c.id === '${plotId}'`);
    }
  });

  it('ships valid <=150KB WebP files on disk for all 20 new sprite keys', async () => {
    const { fs, path, rootDir } = await loadNodeFsAndPath();
    const spritesDir = path.join(rootDir, 'public', 'sprites');
    for (const key of NEW_20_SPRITE_KEYS) {
      const filePath = path.join(spritesDir, `${key}.webp`);
      expect(fs.existsSync(filePath), `Missing WebP on disk: ${filePath}`).toBe(true);
      expect(fs.statSync(filePath).size).toBeLessThanOrEqual(150 * 1024);
    }
  });
});
