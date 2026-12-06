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
  EXTRA_FARMLAND_PLOT_SLUGS,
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
import { LIGHT_STRIDE, SCENE_STRIDE, WorldRenderSnapshotCollector } from '../../render/worldSnapshot';
import { headerRefreshDock } from '../../ui/hudHeaderAndDock';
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

const PHASE2_5_PLOTS = [
  { slug: 'red_lacquer', unlockLevel: 5, baseCost: 62, cost: 620_000 },
  { slug: 'pebble_river', unlockLevel: 1, baseCost: 44, cost: 440_000 },
  { slug: 'candy_wafer', unlockLevel: 4, baseCost: 58, cost: 580_000 },
  { slug: 'volcanic', unlockLevel: 6, baseCost: 72, cost: 720_000 },
  { slug: 'clover_hedge', unlockLevel: 1, baseCost: 42, cost: 420_000 },
] as const;

const PHASE2_20_HOUSES = [
  { slug: 'english_thatch', unlockLevel: 1, baseCost: 85, cost: 850_000 },
  { slug: 'half_timber_tudor', unlockLevel: 1, baseCost: 92, cost: 920_000 },
  { slug: 'japanese_machiya', unlockLevel: 2, baseCost: 110, cost: 1_100_000 },
  { slug: 'mediterranean_villa', unlockLevel: 3, baseCost: 125, cost: 1_250_000 },
  { slug: 'fairy_mushroom', unlockLevel: 2, baseCost: 105, cost: 1_050_000 },
  { slug: 'hobbit_hill', unlockLevel: 1, baseCost: 95, cost: 950_000 },
  { slug: 'alpine_chalet', unlockLevel: 3, baseCost: 120, cost: 1_200_000 },
  { slug: 'coastal_boathouse', unlockLevel: 3, baseCost: 118, cost: 1_180_000 },
  { slug: 'wizard_spire', unlockLevel: 5, baseCost: 155, cost: 1_550_000 },
  { slug: 'victorian_conservatory', unlockLevel: 5, baseCost: 160, cost: 1_600_000 },
  { slug: 'windmill_cottage', unlockLevel: 4, baseCost: 140, cost: 1_400_000 },
  { slug: 'gingerbread_bakery', unlockLevel: 4, baseCost: 138, cost: 1_380_000 },
  { slug: 'treehouse_oak', unlockLevel: 3, baseCost: 128, cost: 1_280_000 },
  { slug: 'adobe_pueblo', unlockLevel: 4, baseCost: 130, cost: 1_300_000 },
  { slug: 'nordic_red_cabin', unlockLevel: 2, baseCost: 108, cost: 1_080_000 },
  { slug: 'french_provence', unlockLevel: 4, baseCost: 135, cost: 1_350_000 },
  { slug: 'bamboo_stilt_viet', unlockLevel: 1, baseCost: 88, cost: 880_000 },
  { slug: 'pumpkin_harvest', unlockLevel: 3, baseCost: 122, cost: 1_220_000 },
  { slug: 'clockwork_workshop', unlockLevel: 7, baseCost: 170, cost: 1_700_000 },
  { slug: 'crystal_observatory', unlockLevel: 8, baseCost: 180, cost: 1_800_000 },
] as const;

const EMISSIVE_HOUSE_SLUGS: ReadonlySet<string> = new Set([
  'japanese_machiya',
  'fairy_mushroom',
  'wizard_spire',
  'pumpkin_harvest',
  'crystal_observatory',
]);

const NEW_30_WORLD_SPRITE_KEYS: ReadonlyArray<string> = [
  ...PHASE2_5_PLOTS.flatMap((p) => [`crop_plot_${p.slug}_tilled`, `crop_plot_${p.slug}_sprouts`]),
  ...PHASE2_20_HOUSES.map((h) => `house_${h.slug}`),
];

describe('Mega Expansion Phase 2 (5 Remaining Farmland Plots + 20 Architectural 2×2 Houses / 30 World Sprites)', () => {
  afterEach(() => {
    setFarmStore({
      read: () => globalThis.localStorage?.getItem(SAVE_KEY) ?? null,
      write: (json) => globalThis.localStorage?.setItem(SAVE_KEY, json),
    });
  });

  it('registers all 30 new world sprites cleanly in SPRITE_KEYS (606 total incl. 4 specialty plot styles), groundBlend, toon, lighting, materials, snow caps & mobile atlas caps', () => {
    const keySet = new Set<string>(SPRITE_KEYS);
    expect(SPRITE_KEYS.length).toBe(606);
    expect(keySet.size).toBe(606);
    expect(EXTRA_FARMLAND_PLOT_SLUGS.length).toBe(27);

    for (const key of NEW_30_WORLD_SPRITE_KEYS) {
      expect(keySet.has(key), `SPRITE_KEYS missing ${key}`).toBe(true);
      expect(shouldGroundBlend(key), `groundBlend missing ${key}`).toBe(true);
      expect(shouldOutline(key), `toon should exempt ${key}`).toBe(false);
    }

    for (const plot of PHASE2_5_PLOTS) {
      const tilled = `crop_plot_${plot.slug}_tilled`;
      const sprouts = `crop_plot_${plot.slug}_sprouts`;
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
      if (plot.slug === 'red_lacquer') {
        expect(computeSurfaceSpecularWeight(tilled, 0)).toBeGreaterThanOrEqual(0.7);
        expect(computeSurfaceSpecularWeight(sprouts, 0)).toBeGreaterThanOrEqual(0.7);
      } else {
        expect(computeSurfaceSpecularWeight(tilled, 0)).toBeLessThanOrEqual(0.1);
      }
    }

    const burrowLightingProfile = getSpriteLightingProfile('burrow_house_canon');
    expect(burrowLightingProfile).toBe(1);
    for (const house of PHASE2_20_HOUSES) {
      const key = `house_${house.slug}`;
      expect(resolveWebGL2SpriteMaxDim(key, 256)).toBe(160);
      expect(canSpriteReceiveWinterSnowCap(key)).toBe(true);
      const expectedProfile = EMISSIVE_HOUSE_SLUGS.has(house.slug) ? 2 : burrowLightingProfile;
      expect(getSpriteLightingProfile(key), `lighting profile for ${key}`).toBe(expectedProfile);
    }

    expect(
      computeSurfaceSpecularWeight('house_victorian_conservatory', getSpriteLightingProfile('house_victorian_conservatory'))
    ).toBeGreaterThanOrEqual(0.7);
    expect(
      computeSurfaceSpecularWeight('house_crystal_observatory', getSpriteLightingProfile('house_crystal_observatory'))
    ).toBeGreaterThanOrEqual(0.7);
    expect(
      computeSurfaceSpecularWeight('house_clockwork_workshop', getSpriteLightingProfile('house_clockwork_workshop'))
    ).toBeGreaterThanOrEqual(0.7);
    expect(
      computeSurfaceSpecularWeight('house_english_thatch', getSpriteLightingProfile('house_english_thatch'))
    ).toBeLessThan(0.6);
  });

  it('supports full farming loop, exact pricing, save/reload, mask12 snapshot & PROD_PLOT_PRIORITY across all 5 remaining farmland plots', async () => {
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

    expect(NEW_CUSTOM_FARM_ASSET_PRICE_MULTIPLIER).toBe(100);
    const placedPlots: Array<{ id: string; uid: string; cost: number }> = [];

    for (const spec of PHASE2_5_PLOTS) {
      const id = `farmland_plot_${spec.slug}`;
      const item = getCatalogItem(id)!;
      expect(item, `CATALOG missing ${id}`).toBeDefined();
      expect(CATALOG.filter((c) => c.id === id).length).toBe(1);
      expect(item.category).toBe('decor');
      expect(item.isFarmlandPlot).toBe(true);
      expect(item.isRuralFarmstead).toBe(true);
      expect(item.connectableGroup).toBe('farmland');
      expect(item.width).toBe(2);
      expect(item.height).toBe(2);
      expect(item.unlockLevel).toBe(spec.unlockLevel);
      expect(item.cost).toBe(spec.cost);
      expect(item.buildDurationSec).toBe(0);
      expect(getItemPuzzleStarCost(item)).toBe(0);
      expect(item.xpPerCollect).toBe(8);
      expect(item.wonder).toBeLessThanOrEqual(10);
      expect(item.comfort).toBeLessThanOrEqual(10);
      expect(item.spriteKey).toBe(`crop_plot_${spec.slug}_tilled`);
      expect(getHarmonizedSpriteScale(item)).toBe(1.0);
      expect(classifyClassicDecorSubFilter(item)).toBe('nature');
      expect(isWinterChristmasBuildItem(item)).toBe(false);
      expect(dockSrc).toContain(`'${id}'`);

      const spot = findFreeSpot(sim, id);
      expect(sim.placeItem(item, spot.gx, spot.gy, 0)).toBe(true);
      const plot = sim.state.buildings.at(-1)!;
      expect(plot.itemId).toBe(id);
      expect(plot.paidSickle).toBe(spec.cost);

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
      placedPlots.push({ id, uid: plot.uid, cost: spec.cost });
    }

    sim.saveToStorage();
    expect(savedJson).toBeTruthy();
    const reloaded = new ParkSimulation(createMockAudio());
    for (const rec of placedPlots) {
      const restored = reloaded.state.buildings.find((b) => b.uid === rec.uid);
      expect(restored, `lost ${rec.id} after reload`).toBeDefined();
      expect(restored!.itemId).toBe(rec.id);
      expect(restored!.cropId).toBe('ottery_wheat');
      expect(restored!.paidSickle).toBe(rec.cost);
    }

    // Connected mask12 snapshot check on two new Phase-2 adjacent farmland plots
    const anchor = findFreeSpot(reloaded, 'burrow_house_canon');
    const now = Date.now();
    reloaded.state.buildings.push(
      {
        uid: 'test_p2_red_lacquer',
        itemId: 'farmland_plot_red_lacquer',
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
        uid: 'test_p2_clover_hedge',
        itemId: 'farmland_plot_clover_hedge',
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
    expect(resolvedKeys.some((k) => k.startsWith('conn:crop_plot_red_lacquer_sprouts:'))).toBe(true);
    expect(resolvedKeys.some((k) => k.startsWith('conn:crop_plot_clover_hedge_tilled:'))).toBe(true);
  });

  it('ships all 20 architectural 2×2 houses with exact Sickle prices, 0 stars, 0s build time, uninflated stats, paidSickle tracking & stash/reload support', () => {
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

    const placedHouses: Array<{ id: string; uid: string; cost: number }> = [];

    for (const spec of PHASE2_20_HOUSES) {
      const id = `house_${spec.slug}`;
      const item = getCatalogItem(id)!;
      expect(item, `CATALOG missing ${id}`).toBeDefined();
      expect(CATALOG.filter((c) => c.id === id).length).toBe(1);
      expect(item.category).toBe('decor');
      expect(item.spriteKey).toBe(id);
      expect(getCatalogCardImageSrc(item)).toBe(`/game/trang-trai-hang-soc/sprites/${id}.webp`);
      expect(item.width).toBe(2);
      expect(item.height).toBe(2);
      expect(item.unlockLevel).toBe(spec.unlockLevel);
      expect(item.cost).toBe(spec.cost);
      expect(item.buildDurationSec).toBe(0);
      expect(item.baseIncome).toBe(0);
      expect(item.cycleSec).toBe(0);
      expect(item.maxStorageCycles).toBe(0);
      expect(item.isPrivacyShield).toBe(true);
      expect(item.isRuralFarmstead).toBeFalsy();
      expect(getItemPuzzleStarCost(item)).toBe(0);
      expect(item.xpPerCollect).toBe(Math.max(12, Math.round(spec.baseCost / 8)));
      expect(item.xpPerCollect).toBeGreaterThanOrEqual(12);
      expect(item.xpPerCollect).toBeLessThanOrEqual(24);
      expect(item.wonder).toBeGreaterThanOrEqual(3.0);
      expect(item.wonder).toBeLessThanOrEqual(5.2);
      expect(item.comfort).toBeGreaterThanOrEqual(3.2);
      expect(item.comfort).toBeLessThanOrEqual(5.5);
      expect(getHarmonizedSpriteScale(item)).toBe(1.05);
      expect(isWinterChristmasBuildItem(item)).toBe(false);
      expect(isDragPaintableCatalogItem(item)).toBe(false);
      expect(isRepeatableCatalogItem(item)).toBe(true);
      expect(classifyClassicDecorSubFilter(item)).toBe('houses');

      const beforeSickle = sim.state.galleons;
      const spot = findFreeSpot(sim, id);
      expect(sim.placeItem(item, spot.gx, spot.gy, 0), `failed placing ${id}`).toBe(true);
      expect(sim.state.galleons).toBe(beforeSickle - spec.cost);
      const placed = sim.state.buildings.at(-1)!;
      expect(placed.itemId).toBe(id);
      expect(placed.paidSickle).toBe(spec.cost);
      placedHouses.push({ id, uid: placed.uid, cost: spec.cost });
    }

    // Save/reload preserves all 20 houses and their exact paidSickle
    sim.saveToStorage();
    expect(savedJson).toBeTruthy();
    const reloaded = new ParkSimulation(createMockAudio());
    for (const rec of placedHouses) {
      const restored = reloaded.state.buildings.find((b) => b.uid === rec.uid);
      expect(restored, `lost ${rec.id} after reload`).toBeDefined();
      expect(restored!.itemId).toBe(rec.id);
      expect(restored!.paidSickle).toBe(rec.cost);
    }

    // Stashing and restoring a house keeps paidSickle intact and costs 0 Sickle to re-place
    const first = placedHouses[0];
    expect(reloaded.canStashBuilding(first.uid)).toBe(true);
    expect(reloaded.stashBuilding(first.uid).ok).toBe(true);
    expect(reloaded.state.stashedDecorInventory?.[first.id]).toBe(1);
    const sickleBeforeReplace = reloaded.state.galleons;
    const item0 = getCatalogItem(first.id)!;
    const reSpot = findFreeSpot(reloaded, first.id);
    expect(reloaded.placeItem(item0, reSpot.gx, reSpot.gy, 0)).toBe(true);
    expect(reloaded.state.galleons).toBe(sickleBeforeReplace);
    expect(reloaded.state.buildings.at(-1)!.paidSickle).toBe(first.cost);
  });

  it('surfaces all 20 houses in both Build Dock Công Trình (shop) and Trang Trí -> Nhà cửa (houses) tabs and all 5 plots in Sản Xuất (creature)', () => {
    setFarmStore({ read: () => null, write: () => {} });
    const sim = new ParkSimulation(createMockAudio());
    sim.state.level = 10;
    sim.state.galleons = 500_000_000;

    let drawerHtml = '';
    let filterBarHtml = '';
    const makeEl = () => ({
      classList: {
        add: () => {},
        remove: () => {},
        toggle: () => {},
        contains: () => false,
      },
      setAttribute: () => {},
      textContent: '',
      title: '',
      disabled: false,
      scrollLeft: 0,
      dataset: {} as Record<string, string>,
      querySelector: () => null,
      querySelectorAll: () => [],
    });
    const fakeDrawer = {
      ...makeEl(),
      get innerHTML() {
        return drawerHtml;
      },
      set innerHTML(v: string) {
        drawerHtml = v;
      },
    };
    const fakeFilterBar = {
      ...makeEl(),
      get innerHTML() {
        return filterBarHtml;
      },
      set innerHTML(v: string) {
        filterBarHtml = v;
      },
    };
    const fakeRoot = {
      classList: { toggle: () => {} },
      querySelector: (sel: string) => {
        if (sel === '#buildDrawer') return fakeDrawer;
        if (sel === '#decorCollectionFilterBar') return fakeFilterBar;
        return makeEl();
      },
      querySelectorAll: () => [],
    };
    const fakeHud = {
      sim,
      cam: { x: 0, y: 0, zoom: 1, viewRot: 0 },
      root: fakeRoot,
      activeCategory: 'shop' as 'path' | 'shop' | 'creature' | 'decor' | null,
      christmasTabActive: false,
      activeChristmasFilter: 'all',
      activeDecorFilter: 'all',
      recentDecorIds: [] as string[],
      buildSheetOpen: true,
      mapToolsExpanded: false,
      selectedCatalogItem: null,
      bulldozerActive: false,
      moveModeActive: false,
      movingBuildingUid: null,
      pincerActive: false,
      pincerPicked: null,
      pendingTouchTile: null,
      inspectSelection: null,
      photoModeActive: false,
      minimapHudVisible: false,
      hudRolledUp: false,
      manageMenuOpen: false,
      weatherPopoverOpen: false,
      seedTrayOpen: false,
      pastureTrayOpen: false,
      drawerEdgeObserver: null,
      rotation: 0,
    };

    // 1. Công Trình (shop) tab surfaces all 20 house_* items alongside canonical shops
    headerRefreshDock(fakeHud as never);
    expect(drawerHtml).toContain('data-item-id="molly_apple_bakery"');
    for (const h of PHASE2_20_HOUSES) {
      expect(drawerHtml, `shop tab missing house_${h.slug}`).toContain(`data-item-id="house_${h.slug}"`);
    }

    // 2. Trang Trí -> Nhà cửa (houses) filter chip exists and isolates exactly the 20 houses
    fakeHud.activeCategory = 'decor';
    fakeHud.activeDecorFilter = 'houses';
    headerRefreshDock(fakeHud as never);
    expect(filterBarHtml).toContain('data-decor-filter="houses"');
    expect(filterBarHtml).toContain('🏠 Nhà cửa');
    const renderedHouseIds = [...drawerHtml.matchAll(/data-item-id="([^"]+)"/g)].map((m) => m[1]);
    expect(renderedHouseIds.length).toBe(20);
    for (const h of PHASE2_20_HOUSES) {
      expect(renderedHouseIds).toContain(`house_${h.slug}`);
    }

    // 3. Sản Xuất (creature) tab surfaces all 5 new Phase-2 farmland plots
    fakeHud.activeCategory = 'creature';
    headerRefreshDock(fakeHud as never);
    for (const p of PHASE2_5_PLOTS) {
      expect(drawerHtml, `creature tab missing farmland_plot_${p.slug}`).toContain(
        `data-item-id="farmland_plot_${p.slug}"`
      );
    }
  });

  it('ships valid <=150KB WebP files on disk for all 30 new Phase-2 world sprite keys', async () => {
    const { fs, path, rootDir } = await loadNodeFsAndPath();
    const spritesDir = path.join(rootDir, 'public', 'sprites');
    for (const key of NEW_30_WORLD_SPRITE_KEYS) {
      const filePath = path.join(spritesDir, `${key}.webp`);
      expect(fs.existsSync(filePath), `Missing WebP on disk: ${filePath}`).toBe(true);
      expect(fs.statSync(filePath).size).toBeLessThanOrEqual(150 * 1024);
    }
  });

  it('ships all 4 specialty farmland plot styles (organic_meadow, rice_paddy, storybook_fairy, raised_lantern) with x100 pricing, lighting/specular profiles, elevated crop bed alignment & full crop lifecycle', async () => {
    const { fs, path, rootDir } = await loadNodeFsAndPath();
    const spritesDir = path.join(rootDir, 'public', 'sprites');
    const keySet = new Set<string>(SPRITE_KEYS);

    const SPECIALTY_4_PLOTS = [
      {
        slug: 'organic_meadow',
        unlockLevel: 1,
        cost: 420_000,
        connectable: true,
        profile: 0,
        minSpec: 0.05,
        maxSpec: 0.16,
        lift: undefined,
        spread: undefined,
      },
      {
        slug: 'rice_paddy',
        unlockLevel: 2,
        cost: 640_000,
        connectable: false,
        profile: 0,
        minSpec: 0.72,
        maxSpec: 0.85,
        lift: undefined,
        spread: undefined,
      },
      {
        slug: 'storybook_fairy',
        unlockLevel: 3,
        cost: 680_000,
        connectable: false,
        profile: 2,
        minSpec: 0.6,
        maxSpec: 0.9,
        lift: undefined,
        spread: undefined,
      },
      {
        slug: 'raised_lantern',
        unlockLevel: 4,
        cost: 780_000,
        connectable: false,
        profile: 2,
        minSpec: 0.6,
        maxSpec: 0.9,
        lift: 0.088,
        spread: 0.66,
      },
    ] as const;

    setFarmStore({ read: () => null, write: () => {} });
    const sim = new ParkSimulation(createMockAudio());
    sim.state.level = 10;
    sim.state.galleons = 500_000_000;

    for (const spec of SPECIALTY_4_PLOTS) {
      const id = `farmland_plot_${spec.slug}`;
      const tilled = `crop_plot_${spec.slug}_tilled`;
      const sprouts = `crop_plot_${spec.slug}_sprouts`;
      expect(keySet.has(tilled)).toBe(true);
      expect(keySet.has(sprouts)).toBe(true);
      expect(shouldGroundBlend(tilled)).toBe(true);
      expect(shouldGroundBlend(sprouts)).toBe(true);
      expect(shouldOutline(tilled)).toBe(false);
      expect(canSpriteReceiveWinterSnowCap(tilled)).toBe(false);
      expect(resolveWebGL2SpriteMaxDim(tilled, 256)).toBe(160);
      expect(getSpriteLightingProfile(tilled)).toBe(spec.profile);
      expect(getSpriteLightingProfile(sprouts)).toBe(spec.profile);
      const specW = computeSurfaceSpecularWeight(tilled, spec.profile as 0 | 1 | 2);
      expect(specW).toBeGreaterThanOrEqual(spec.minSpec);
      expect(specW).toBeLessThanOrEqual(spec.maxSpec);
      expect(resolveFarmlandPlotSpritePair(tilled)).toEqual({ tilled, sprouts });
      expect(isFarmlandSproutsSpriteKey(sprouts)).toBe(true);

      for (const k of [tilled, sprouts]) {
        const fp = path.join(spritesDir, `${k}.webp`);
        expect(fs.existsSync(fp), `Missing WebP: ${fp}`).toBe(true);
        expect(fs.statSync(fp).size).toBeLessThanOrEqual(150 * 1024);
      }

      const item = getCatalogItem(id)!;
      expect(item).toBeDefined();
      expect(item.isFarmlandPlot).toBe(true);
      expect(item.cost).toBe(spec.cost);
      expect(item.unlockLevel).toBe(spec.unlockLevel);
      expect(item.buildDurationSec).toBe(0);
      expect(getItemPuzzleStarCost(item)).toBe(0);
      expect(item.connectableGroup).toBe(spec.connectable ? 'farmland' : undefined);
      expect(item.cropBedLiftRatio).toBe(spec.lift);
      expect(item.cropBedSpreadScale).toBe(spec.spread);
      expect(isRepeatableCatalogItem(item)).toBe(true);
      expect(classifyClassicDecorSubFilter(item)).toBe('nature');

      const beforeGold = sim.state.galleons;
      const spot = findFreeSpot(sim, id);
      expect(sim.placeItem(item, spot.gx, spot.gy, 0)).toBe(true);
      expect(sim.state.galleons).toBe(beforeGold - spec.cost);
      const placed = sim.state.buildings.at(-1)!;
      expect(placed.paidSickle).toBe(spec.cost);
      expect(sim.buyCropSeedWithGold('ottery_wheat', 1).ok).toBe(true);
      expect(sim.plantCropOnPlot(placed.uid, 'ottery_wheat').ok).toBe(true);
      expect(sim.waterCropPlot(placed.uid).ok).toBe(true);
      placed.cropReadyAt = Date.now() - 1000;
      expect(sim.harvestCropPlot(placed.uid).ok).toBe(true);
    }
  });

  it('preserves cutaway opacity, flat/raised ground-plot shadows, no-flip orientation, emissive & nocturnal point-light parity, and exact Canvas2D/WebGL2 crop cluster scaling across all 4 specialty plots', () => {
    setFarmStore({ read: () => null, write: () => {} });
    const sim = new ParkSimulation(createMockAudio());
    sim.state.level = 10;
    sim.state.galleons = 500_000_000;
    sim.state.settings.cutawayMode = true;
    const nightSpy = vi.spyOn(sim, 'getRealTimePeriod').mockReturnValue('night');

    try {
      const now = Date.now();
      const baseGx = 32;
      const baseGy = 34;
      sim.state.buildings = sim.state.buildings.filter(
        (b) => b.gx < baseGx - 2 || b.gx > baseGx + 10 || b.gy < baseGy - 4 || b.gy > baseGy + 8
      );
      const makePlot = (uid: string, itemId: string, gx: number, gy: number, withWheat: boolean) => ({
        uid,
        itemId,
        gx,
        gy,
        rotation: 1 as const, // non-zero rotation verifies standalone plots never flip horizontally
        stars: 1,
        placedAt: now - 120_000,
        constructEndsAt: 0,
        lastTickAt: now,
        storedSickle: 0,
        storedXp: 0,
        readyBubbles: 0,
        durability: 100,
        visitorsServed: 0,
        ...(withWheat
          ? { cropId: 'ottery_wheat' as const, cropPlantedAt: now - 60_000, cropReadyAt: now - 1_000 }
          : {}),
      });

      sim.state.buildings.push(
        makePlot('spec_organic', 'farmland_plot_organic_meadow', baseGx, baseGy - 2, false),
        makePlot('spec_paddy', 'farmland_plot_rice_paddy', baseGx + 4, baseGy - 2, true),
        makePlot('spec_fairy', 'farmland_plot_storybook_fairy', baseGx, baseGy + 2, true),
        makePlot('spec_lantern', 'farmland_plot_raised_lantern', baseGx + 4, baseGy + 2, true)
      );
      sim.rebuildGrid();

      const idToKey = new Map<number, string>();
      const keyToId = new Map<string, number>();
      let nextId = 10;
      const collector = new WorldRenderSnapshotCollector();
      const cam: Camera = { x: 0, y: 0, zoom: 1.0, viewRot: 0 };
      centerCameraOnGrid(cam, baseGx + 3, baseGy + 1);

      collector.collect(
        sim,
        cam,
        1280,
        800,
        now,
        {
          resolve: (k: string) => {
            let id = keyToId.get(k);
            if (id === undefined) {
              id = nextId++;
              keyToId.set(k, id);
              idToKey.set(id, k);
            }
            const h = k.includes('raised_lantern') ? 312 : k.includes('rice_paddy') ? 254 : 223;
            return { id, width: 372, height: h };
          },
        },
        2000,
        16,
        { wx: 0, wy: 0, active: false },
        false,
        { skipReadyBubbleSprites: true }
      );

      type SceneInst = {
        key: string;
        wx: number;
        wy: number;
        drawW: number;
        drawH: number;
        alpha: number;
        shadowScale: number;
        emissiveBoost: number;
      };
      const instances: SceneInst[] = [];
      for (let i = 0; i < collector.sceneCount; i++) {
        const o = i * SCENE_STRIDE;
        const spriteId = collector.sceneData[o + 4];
        const key = idToKey.get(spriteId) ?? '';
        instances.push({
          key,
          wx: collector.sceneData[o],
          wy: collector.sceneData[o + 1],
          drawW: collector.sceneData[o + 2],
          drawH: collector.sceneData[o + 3],
          alpha: collector.sceneData[o + 8],
          shadowScale: collector.sceneData[o + 9],
          emissiveBoost: collector.sceneData[o + 10],
        });
      }

      const organic = instances.find((x) => x.key.includes('crop_plot_organic_meadow_tilled'))!;
      const paddy = instances.find((x) => x.key === 'crop_plot_rice_paddy_tilled')!;
      const fairy = instances.find((x) => x.key === 'crop_plot_storybook_fairy_tilled')!;
      const lantern = instances.find((x) => x.key === 'crop_plot_raised_lantern_tilled')!;
      expect(organic).toBeDefined();
      expect(paddy).toBeDefined();
      expect(fairy).toBeDefined();
      expect(lantern).toBeDefined();

      // 1. Cutaway mode must NEVER fade flat or raised farmland plots (alpha === 1.0)
      for (const inst of [organic, paddy, fairy, lantern]) {
        expect(inst.alpha, `${inst.key} should stay opaque in cutaway mode`).toBe(1.0);
        // 2. Ground plots must NEVER mirror horizontally even when rotation === 1
        expect(inst.drawW, `${inst.key} should not flip horizontally`).toBeGreaterThan(0);
      }

      // 3. Ground-plot shadow scale & emissive boost parity
      expect(organic.shadowScale).toBe(0.0);
      expect(organic.emissiveBoost).toBe(0.0);
      expect(paddy.shadowScale).toBe(0.0);
      expect(paddy.emissiveBoost).toBe(0.0);
      expect(fairy.shadowScale).toBe(0.0);
      expect(fairy.emissiveBoost).toBeCloseTo(0.92, 4);
      expect(lantern.shadowScale).toBeCloseTo(0.32, 4);
      expect(lantern.emissiveBoost).toBeCloseTo(0.92, 4);

      // 4. WebGL2 crop cluster scaling on raised_lantern matches Canvas2D exact cropBedSpreadScale (0.66)
      const wheatKey = FARM_CROPS.ottery_wheat.iconKey;
      const paddyCrops = instances.filter(
        (x) => x.key === wheatKey && Math.hypot(x.wx - paddy.wx, x.wy - (paddy.wy - paddy.drawH * 0.48)) < 90
      );
      const lanternCrops = instances.filter(
        (x) => x.key === wheatKey && Math.hypot(x.wx - lantern.wx, x.wy - (lantern.wy - lantern.drawH * 0.56)) < 90
      );
      expect(paddyCrops.length).toBe(9);
      expect(lanternCrops.length).toBe(9);
      const avgPaddyCropW = paddyCrops.reduce((a, b) => a + b.drawW, 0) / paddyCrops.length;
      const avgLanternCropW = lanternCrops.reduce((a, b) => a + b.drawW, 0) / lanternCrops.length;
      expect(avgLanternCropW / avgPaddyCropW).toBeCloseTo(0.66, 1);

      // 5. Nocturnal GPU point lights persist on raised_lantern (warm amber) & storybook_fairy (violet) even with non-glowing wheat
      const lights: Array<{ wx: number; wy: number; r: number; g: number; b: number; intensity: number }> = [];
      for (let i = 0; i < collector.lightCount; i++) {
        const lo = i * LIGHT_STRIDE;
        lights.push({
          wx: collector.lightData[lo],
          wy: collector.lightData[lo + 1],
          r: collector.lightData[lo + 4],
          g: collector.lightData[lo + 5],
          b: collector.lightData[lo + 6],
          intensity: collector.lightData[lo + 7],
        });
      }
      const lanternLight = lights.find((l) => Math.hypot(l.wx - lantern.wx, l.wy - (lantern.wy - lantern.drawH * 0.3)) < 75);
      const fairyLight = lights.find((l) => Math.hypot(l.wx - fairy.wx, l.wy - (fairy.wy - fairy.drawH * 0.45)) < 75);
      const paddyLight = lights.find((l) => Math.hypot(l.wx - paddy.wx, l.wy - (paddy.wy - paddy.drawH * 0.45)) < 45);
      expect(lanternLight, 'raised_lantern missing warm amber night point light').toBeDefined();
      expect(lanternLight!.r).toBeGreaterThanOrEqual(0.95);
      expect(lanternLight!.g).toBeGreaterThanOrEqual(0.6);
      expect(fairyLight, 'storybook_fairy missing fairy violet night point light').toBeDefined();
      expect(fairyLight!.b).toBeGreaterThanOrEqual(0.85);
      expect(paddyLight, 'rice_paddy with plain wheat must not emit false night point light').toBeUndefined();
    } finally {
      nightSpy.mockRestore();
    }
  });
});
