import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  CATALOG,
  FARM_CROPS,
  FARM_GOODS,
  FARM_WORKSHOP_RECIPES,
  getCatalogItem,
  PASTURE_ANIMALS,
} from '../../data/catalog';
import { HARVEST_FEAST_TIERS } from '../../data/quests';
import { CRAFT_RECIPES } from '../../data/synergiesAndSupply';
import { getRiverSamplePoints } from '../../engine/ambientWildlife';
import { MagicalAudio } from '../../engine/audio';
import { worldIso, type Camera } from '../../engine/isometric';
import { JuiceFX } from '../../engine/juiceFx';
import {
  SCENE_STRIDE,
  WorldRenderSnapshotCollector,
  type SpriteAtlasHandle,
  type SpriteIdResolver,
} from '../../render/worldSnapshot';
import type { FarmCropId, FarmGoodId, PlacedBuilding, WeatherForecastSlot } from '../../types/game';
import {
  APIARY_POLLINATION_MAX_PCT,
  APIARY_POLLINATION_RADIUS_TILES,
  APIARY_POLLINATION_STEP_PCT,
  COUNTY_FAIR_RIBBON_MILESTONES,
  COUNTY_FAIR_STAMP_MILESTONES,
  ENDLESS_HARVEST_FEAST_CHEST_COST,
  HARVEST_FEAST_BARN_BONUS_SLOTS,
  MULTITASK_SLOT_COUNT,
  MULTITASK_TRASH_COOLDOWN_MS,
  RIVER_BOAT_EARLY_BIRD_WINDOW_SEC,
} from '../hayDay2026Depth';
import { ParkSimulation } from '../simulation';
import { DECO_COLLECTION_BOOK_META, DECO_COLLECTION_BOOK_MILESTONE } from '../socialFestivalsAndAlmanac';

type MinimalNodeFs = {
  readFileSync: (p: string, enc: string) => string;
  existsSync: (p: string) => boolean;
};

type MinimalNodePath = {
  resolve: (...parts: string[]) => string;
};

type MinimalChildProcess = {
  execFileSync: (cmd: string, args: string[], opts: { cwd: string; encoding: string }) => string;
};

async function loadNodeHelpers(): Promise<{
  fs: MinimalNodeFs;
  path: MinimalNodePath;
  cp: MinimalChildProcess;
  rootDir: string;
}> {
  const fsMod = (await import(/* @vite-ignore */ 'node:' + 'fs')) as unknown as MinimalNodeFs;
  const pathMod = (await import(/* @vite-ignore */ 'node:' + 'path')) as unknown as MinimalNodePath;
  const cpMod = (await import(/* @vite-ignore */ 'node:' + 'child_process')) as unknown as MinimalChildProcess;
  const proc = (globalThis as unknown as { process: { cwd: () => string } }).process;
  return { fs: fsMod, path: pathMod, cp: cpMod, rootDir: proc.cwd() };
}

function createFreshSim(): ParkSimulation {
  const sim = new ParkSimulation(new MagicalAudio());
  sim.state.sandboxMode = false;
  sim.state.galleons = 5000;
  sim.state.timeSand = 5;
  sim.state.morningDewPhials = 3;
  sim.state.herbalCompost = 3;
  sim.state.level = 12;
  sim.state.settings.yuleThemeMode = 'off';
  return sim;
}

function makeBuilding(
  uid: string,
  itemId: string,
  gx: number,
  gy: number,
  extra: Partial<PlacedBuilding> = {}
): PlacedBuilding {
  const now = Date.now();
  return {
    uid,
    itemId,
    gx,
    gy,
    rotation: 0,
    stars: 1,
    placedAt: now - 60_000,
    constructEndsAt: 0,
    lastTickAt: now,
    storedSickle: 0,
    storedXp: 0,
    readyBubbles: 0,
    durability: 100,
    visitorsServed: 0,
    harvestCycleCount: 10,
    ...extra,
  };
}

function weatherSlot(kind: WeatherForecastSlot['kind']): WeatherForecastSlot {
  return {
    kind,
    icon: kind === 'storm' ? '⛈️' : '☀️',
    labelVi: kind,
    buffVi: kind,
    startsInSec: 0,
  };
}

function createFakeSpriteResolver() {
  const keyToId = new Map<string, number>();
  let nextId = 1;
  const resolver: SpriteIdResolver = {
    resolve(key: string): SpriteAtlasHandle {
      let id = keyToId.get(key);
      if (id === undefined) {
        id = nextId++;
        keyToId.set(key, id);
      }
      return { id, width: 128, height: 128 };
    },
  };
  return { resolver, keyToId };
}

function createMinimalCanvas2d() {
  return {
    canvas: { width: 1280, height: 800 },
    globalAlpha: 1,
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 1,
    save: vi.fn(),
    restore: vi.fn(),
    translate: vi.fn(),
    rotate: vi.fn(),
    scale: vi.fn(),
    beginPath: vi.fn(),
    closePath: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    arc: vi.fn(),
    ellipse: vi.fn(),
    fill: vi.fn(),
    stroke: vi.fn(),
    fillRect: vi.fn(),
  } as unknown as CanvasRenderingContext2D;
}

describe('Hay Day 2026 Farm Depth, Bug Fixes & 2.5D Graphics Verification', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('1. Workshop Queue Cancellation (cancelWorkshopQueueSlot)', () => {
    it('refuses slot 0, cancels slot 1+, refunds 100% inputs even at full Barn, and shifts later slots forward', () => {
      const sim = createFreshSim();
      vi.spyOn(sim, 'getCurrentWeather').mockReturnValue(weatherSlot('sunny'));

      const bakery = makeBuilding('ws_bakery_cancel', 'molly_apple_bakery', 18, 20, {
        extraQueueSlots: 2,
      });
      sim.state.buildings.push(bakery);

      const barn = sim.ensureFarmBarn();
      const rPie = FARM_WORKSHOP_RECIPES.find((r) => r.id === 'rcp_apple_pie')!;
      const rSoup = FARM_WORKSHOP_RECIPES.find((r) => r.id === 'rcp_mushroom_soup')!;
      const rPumpkin = FARM_WORKSHOP_RECIPES.find((r) => r.id === 'rcp_pumpkin_pie')!;

      // Stock exact ingredients for all 3 recipes plus fill Barn to capacity to prove refund never drops items
      for (const rec of [rPie, rSoup, rPumpkin]) {
        for (const req of rec.inputs) {
          if (req.itemId in FARM_CROPS) {
            barn.crops[req.itemId as FarmCropId] = (barn.crops[req.itemId as FarmCropId] ?? 0) + req.qty;
          } else {
            barn.goods[req.itemId as FarmGoodId] = (barn.goods[req.itemId as FarmGoodId] ?? 0) + req.qty;
          }
        }
      }

      expect(sim.enqueueWorkshopRecipe(bakery.uid, rPie.id).ok).toBe(true);
      expect(sim.enqueueWorkshopRecipe(bakery.uid, rSoup.id).ok).toBe(true);
      expect(sim.enqueueWorkshopRecipe(bakery.uid, rPumpkin.id).ok).toBe(true);
      expect(bakery.workshopQueue?.length).toBe(3);

      // Fill barn well beyond capacity before cancelling slot 1
      barn.crops.ottery_wheat = (barn.crops.ottery_wheat ?? 0) + 200;

      // Record counts right before cancellation
      const beforeCancelCounts = new Map<string, number>();
      for (const req of rSoup.inputs) {
        beforeCancelCounts.set(req.itemId, sim.getFarmItemCount(req.itemId));
      }
      const slot0Before = { ...bakery.workshopQueue![0] };
      const slot2DurBefore = bakery.workshopQueue![2].endsAt - bakery.workshopQueue![2].startedAt;

      // Slot 0 MUST be refused
      const refuse0 = sim.cancelWorkshopQueueSlot(bakery.uid, 0);
      expect(refuse0.ok).toBe(false);
      expect(bakery.workshopQueue?.length).toBe(3);

      // Out-of-bounds slots MUST be refused
      expect(sim.cancelWorkshopQueueSlot(bakery.uid, -1).ok).toBe(false);
      expect(sim.cancelWorkshopQueueSlot(bakery.uid, 9).ok).toBe(false);

      // Cancel waiting slot 1 -> 100% refund + smooth timestamp shift for slot 2
      const cancel1 = sim.cancelWorkshopQueueSlot(bakery.uid, 1);
      expect(cancel1.ok).toBe(true);
      expect(cancel1.refundedInputs).toEqual(rSoup.inputs);
      expect(bakery.workshopQueue?.length).toBe(2);

      // Verify 100% input refund back into Barn (even while over Barn capacity)
      for (const req of rSoup.inputs) {
        expect(sim.getFarmItemCount(req.itemId)).toBe((beforeCancelCounts.get(req.itemId) ?? 0) + req.qty);
      }

      // Verify slot 0 untouched and previous slot 2 shifted to start immediately at slot0.endsAt
      expect(bakery.workshopQueue![0]).toEqual(slot0Before);
      expect(bakery.workshopQueue![1].recipeId).toBe(rPumpkin.id);
      expect(bakery.workshopQueue![1].startedAt).toBe(slot0Before.endsAt);
      expect(bakery.workshopQueue![1].endsAt).toBe(slot0Before.endsAt + slot2DurBefore);
    });
  });

  describe('2. Multi-Tier Artisan Chain Recipes (chainTier: 2 | 3)', () => {
    it('defines all unique chainTier 2/3 recipes alongside all 32+ base recipes', () => {
      const chainRecipes = FARM_WORKSHOP_RECIPES.filter((r) => r.chainTier === 2 || r.chainTier === 3);
      const nonChainRecipes = FARM_WORKSHOP_RECIPES.filter((r) => !r.chainTier);

      expect(nonChainRecipes.length).toBeGreaterThanOrEqual(32);
      expect(chainRecipes.map((r) => r.id).sort()).toEqual(
        expect.arrayContaining([
          'rcp_chain_cream_butterbeer',
          'rcp_chain_honey_truffle',
          'rcp_chain_royal_apple_pie',
          'rcp_chain_velvet_chowder',
        ])
      );

      const ids = new Set(FARM_WORKSHOP_RECIPES.map((r) => r.id));
      expect(ids.size).toBe(FARM_WORKSHOP_RECIPES.length);

      const names = new Set(chainRecipes.map((r) => r.name));
      expect(names.size).toBe(chainRecipes.length);
    });

    it('records chainTier on queue slots and awards +25%/+40% Sickle & XP, +2 mastery batches & chain_craft progress', () => {
      const sim = createFreshSim();
      vi.spyOn(sim, 'getCurrentWeather').mockReturnValue(weatherSlot('sunny'));

      const bakery = makeBuilding('ws_chain_bakery', 'molly_apple_bakery', 18, 20, {
        extraQueueSlots: 2,
      });
      sim.state.buildings.push(bakery);
      sim.state.workshopMastery = { molly_kitchen: 0 };

      const barn = sim.ensureFarmBarn();
      barn.goods.fine_wheat_flour = 5;
      barn.goods.creamy_dairy_milk = 5;
      barn.goods.blossom_honey_jar = 5;
      barn.crops.garden_pumpkin = 5;

      // Force a multitask slot to track chain_craft
      const mt = sim.ensureMultitaskBoard();
      mt.slots[0] = {
        slotIndex: 0,
        id: 'mt_test_chain',
        kind: 'chain_craft',
        titleVi: 'Hoàn tất 2 món Chuỗi Nghệ Nhân',
        emoji: '⭐',
        target: 2,
        progress: 0,
        rewardRibbons: 60,
        rewardSickle: 42,
        rewardXp: 24,
      };

      // Tier 2: rcp_chain_velvet_chowder (goodId: cream_mushroom_soup)
      expect(sim.enqueueWorkshopRecipe(bakery.uid, 'rcp_chain_velvet_chowder').ok).toBe(true);
      expect(bakery.workshopQueue![0].recipeId).toBe('rcp_chain_velvet_chowder');
      expect(bakery.workshopQueue![0].chainTier).toBe(2);

      const finishT2 = bakery.workshopQueue![0].endsAt + 1000;
      bakery.lastTickAt = finishT2;
      sim.tickProductionToTimestamp(finishT2, true);

      const soupMeta = FARM_GOODS.cream_mushroom_soup;
      const expectedT2Sickle = Math.max(8, Math.round(soupMeta.sellValue * 0.45 * 1.25));
      const expectedT2Xp = Math.max(1, Math.round(soupMeta.xp * 1.25));

      expect(sim.state.workshopMastery.molly_kitchen).toBe(2);
      expect(bakery.storedSickle).toBe(expectedT2Sickle);
      expect(bakery.storedXp).toBe(expectedT2Xp);
      expect(bakery.readyFarmGoods).toContain('cream_mushroom_soup');
      expect(mt.slots[0].progress).toBe(1);

      // Reset stored rewards & enqueue Tier 3: rcp_chain_royal_apple_pie (goodId: cinnamon_apple_pie)
      bakery.storedSickle = 0;
      bakery.storedXp = 0;
      expect(sim.enqueueWorkshopRecipe(bakery.uid, 'rcp_chain_royal_apple_pie').ok).toBe(true);
      expect(bakery.workshopQueue![0].chainTier).toBe(3);

      const finishT3 = bakery.workshopQueue![0].endsAt + 1000;
      bakery.lastTickAt = finishT3;
      sim.tickProductionToTimestamp(finishT3, true);

      const pieMeta = FARM_GOODS.cinnamon_apple_pie;
      const expectedT3Sickle = Math.max(8, Math.round(pieMeta.sellValue * 0.45 * 1.4));
      const expectedT3Xp = Math.max(1, Math.round(pieMeta.xp * 1.4));

      expect(sim.state.workshopMastery.molly_kitchen).toBe(4);
      expect(bakery.storedSickle).toBe(expectedT3Sickle);
      expect(bakery.storedXp).toBe(expectedT3Xp);
      expect(mt.slots[0].progress).toBe(2);
    });
  });

  describe('3. Bug Fixes — Storm -15% Craft Speed & Morning Dew Phial on Active Workshop', () => {
    it('reduces workshop craft duration and brew duration by 15% during storm weather', () => {
      const sim = createFreshSim();
      const bakery = makeBuilding('ws_storm_bakery', 'molly_apple_bakery', 18, 20);
      sim.state.buildings.push(bakery);
      const barn = sim.ensureFarmBarn();
      barn.crops.burrow_apple = 10;
      barn.crops.ottery_wheat = 10;

      const weatherSpy = vi.spyOn(sim, 'getCurrentWeather');

      // Sunny baseline
      weatherSpy.mockReturnValue(weatherSlot('sunny'));
      expect(sim.enqueueWorkshopRecipe(bakery.uid, 'rcp_apple_pie').ok).toBe(true);
      const sunnyDurMs = bakery.workshopQueue![0].endsAt - bakery.workshopQueue![0].startedAt;
      const brewRecipe = CRAFT_RECIPES[0];
      sim.state.supply.brewCompletedCount = 10;
      const sunnyBrewSec = sim.getBrewDurationSec(brewRecipe);

      // Storm (-15%)
      bakery.workshopQueue = [];
      weatherSpy.mockReturnValue(weatherSlot('storm'));
      expect(sim.enqueueWorkshopRecipe(bakery.uid, 'rcp_apple_pie').ok).toBe(true);
      const stormDurMs = bakery.workshopQueue![0].endsAt - bakery.workshopQueue![0].startedAt;
      const stormBrewSec = sim.getBrewDurationSec(brewRecipe);

      expect(sunnyDurMs).toBeGreaterThan(60_000);
      expect(stormDurMs).toBe(Math.round(sunnyDurMs * 0.85));
      expect(stormBrewSec).toBeLessThan(sunnyBrewSec);
      expect(Math.abs(stormBrewSec / sunnyBrewSec - 0.85)).toBeLessThan(0.03);
    });

    it('useMorningDewPhial deducts 1 phial, cuts active workshopQueue[0] by 900s (15m), shifts slot 1, and completes short jobs', () => {
      const sim = createFreshSim();
      const bakery = makeBuilding('ws_dew_bakery', 'molly_apple_bakery', 18, 20);
      sim.state.buildings.push(bakery);
      sim.state.morningDewPhials = 3;

      const now = Date.now();
      bakery.workshopQueue = [
        { goodId: 'cinnamon_apple_pie', startedAt: now - 60_000, endsAt: now + 2_400_000, recipeId: 'rcp_apple_pie' },
        { goodId: 'pumpkin_pie', startedAt: now + 2_400_000, endsAt: now + 3_600_000, recipeId: 'rcp_pumpkin_pie' },
      ];

      const beforeSlot0End = bakery.workshopQueue[0].endsAt;
      const res1 = sim.useMorningDewPhial(bakery.uid);
      expect(res1.ok).toBe(true);
      expect(res1.reducedSec).toBe(900);
      expect(sim.state.morningDewPhials).toBe(2);
      expect(bakery.workshopQueue.length).toBe(2);
      expect(beforeSlot0End - bakery.workshopQueue[0].endsAt).toBe(900_000);
      expect(bakery.workshopQueue[1].startedAt).toBe(bakery.workshopQueue[0].endsAt);
      expect(bakery.workshopQueue[1].endsAt - bakery.workshopQueue[1].startedAt).toBe(1_200_000);

      // When remaining time <= 900s, Morning Dew finishes slot 0 immediately and advances slot 1 to active
      const now2 = Date.now();
      bakery.workshopQueue[0].endsAt = now2 + 300_000;
      bakery.workshopQueue[1].startedAt = now2 + 300_000;
      bakery.workshopQueue[1].endsAt = now2 + 1_500_000;

      const res2 = sim.useMorningDewPhial(bakery.uid);
      expect(res2.ok).toBe(true);
      expect(res2.reducedSec).toBeGreaterThanOrEqual(299);
      expect(res2.reducedSec).toBeLessThanOrEqual(300);
      expect(sim.state.morningDewPhials).toBe(1);
      expect(bakery.readyFarmGoods).toContain('cinnamon_apple_pie');
      expect(bakery.workshopQueue.length).toBe(1);
      expect(bakery.workshopQueue[0].goodId).toBe('pumpkin_pie');
    });
  });

  describe('4. Apiary Pollination Synergy & Active Season Farm Synergy', () => {
    it('grants -5% per nearby blooming flower/garden/healthy orchard within 10 tiles, capped at -25%, and speeds up cider_apiary', () => {
      const sim = createFreshSim();
      vi.spyOn(sim, 'getCurrentWeather').mockReturnValue(weatherSlot('sunny'));

      const apiary = makeBuilding('ws_apiary_1', 'burrow_cider_apiary', 20, 20);
      sim.state.buildings.push(apiary);

      // Baseline: 0 pollination sources
      const baseInfo = sim.computeApiaryPollinationInfo(apiary.uid);
      expect(baseInfo.hasApiary).toBe(true);
      expect(baseInfo.radiusTiles).toBe(APIARY_POLLINATION_RADIUS_TILES);
      expect(baseInfo.countedSources).toBe(0);
      expect(baseInfo.reductionPct).toBe(0);
      expect(baseInfo.speedMult).toBe(1.0);

      const barn = sim.ensureFarmBarn();
      barn.crops.meadow_daisy = 20;
      barn.crops.burrow_apple = 20;
      const honeyRecipe = FARM_WORKSHOP_RECIPES.find((r) => r.workshopGroupId === 'cider_apiary')!;
      for (const req of honeyRecipe.inputs) {
        if (req.itemId in FARM_CROPS) barn.crops[req.itemId as FarmCropId] = 20;
        else barn.goods[req.itemId as FarmGoodId] = 20;
      }

      expect(sim.enqueueWorkshopRecipe(apiary.uid, honeyRecipe.id).ok).toBe(true);
      const baseCraftMs = apiary.workshopQueue![0].endsAt - apiary.workshopQueue![0].startedAt;
      apiary.workshopQueue = [];

      // Add 1 blooming flower plot, 1 flower garden, 1 healthy orchard, 1 withered orchard (ignored), 1 far flower garden (ignored)
      sim.state.buildings.push(
        makeBuilding('fl_plot_1', 'farmland_plot', 22, 20, { cropId: 'meadow_daisy', cropReadyAt: Date.now() + 60_000 }),
        makeBuilding('fl_gdn_1', 'burrow_flower_garden', 24, 20),
        makeBuilding('orch_ok_1', 'burrow_apple_orchard', 20, 24, { needsTreeRevival: false }),
        makeBuilding('orch_withered', 'burrow_apple_orchard', 20, 22, { needsTreeRevival: true }),
        makeBuilding('fl_far', 'burrow_flower_garden', 35, 35)
      );

      const threeInfo = sim.computeApiaryPollinationInfo(apiary.uid);
      expect(threeInfo.nearbySourceCount).toBe(3);
      expect(threeInfo.countedSources).toBe(3);
      expect(threeInfo.reductionPct).toBe(3 * APIARY_POLLINATION_STEP_PCT);
      expect(threeInfo.speedMult).toBe(0.85);

      // Add 4 more sources nearby -> 7 total, capped at 5 (-25%, speedMult = 0.75)
      for (let k = 0; k < 4; k++) {
        sim.state.buildings.push(makeBuilding(`fl_extra_${k}`, 'burrow_flower_garden', 18 + k, 18));
      }
      const cappedInfo = sim.computeApiaryPollinationInfo(apiary.uid);
      expect(cappedInfo.nearbySourceCount).toBe(7);
      expect(cappedInfo.countedSources).toBe(5);
      expect(cappedInfo.reductionPct).toBe(APIARY_POLLINATION_MAX_PCT);
      expect(cappedInfo.speedMult).toBe(0.75);

      // Enqueue with -25% pollination bonus
      expect(sim.enqueueWorkshopRecipe(apiary.uid, honeyRecipe.id).ok).toBe(true);
      const pollinatedCraftMs = apiary.workshopQueue![0].endsAt - apiary.workshopQueue![0].startedAt;
      expect(pollinatedCraftMs).toBe(Math.round(baseCraftMs * 0.75));
    });

    it('computes active Season Farm Synergy for Spring/Summer/Autumn/Winter and speeds up matching crops & molly_kitchen', () => {
      const sim = createFreshSim();
      sim.state.settings.yuleThemeMode = 'off';

      // Spring (level 1..15): flowers -15%
      sim.state.level = 5;
      const spring = sim.getActiveSeasonFarmSynergy('auto');
      expect(spring.seasonId).toBe('spring');
      expect(sim.getSeasonCropSpeedMult('meadow_daisy', 'auto')).toBe(0.85);
      expect(sim.getSeasonCropSpeedMult('ottery_wheat', 'auto')).toBe(1.0);
      expect(sim.getSeasonWorkshopSpeedMult('molly_kitchen', 'auto')).toBe(1.0);

      // Summer (level 16..30): grains -15%
      sim.state.level = 20;
      expect(sim.getActiveSeasonFarmSynergy('auto').seasonId).toBe('summer');
      expect(sim.getSeasonCropSpeedMult('ottery_wheat', 'auto')).toBe(0.85);
      expect(sim.getSeasonCropSpeedMult('golden_corn', 'auto')).toBe(0.85);
      expect(sim.getSeasonCropSpeedMult('meadow_daisy', 'auto')).toBe(1.0);

      // Autumn (level 31..45): produce & glow_mushroom -20%
      sim.state.level = 35;
      expect(sim.getActiveSeasonFarmSynergy('auto').seasonId).toBe('autumn');
      expect(sim.getSeasonCropSpeedMult('garden_pumpkin', 'auto')).toBe(0.8);
      expect(sim.getSeasonCropSpeedMult('glow_mushroom', 'auto')).toBe(0.8);
      expect(sim.getSeasonCropSpeedMult('ottery_wheat', 'auto')).toBe(1.0);

      // Winter (level 46..60): yule/vn crops -20% & molly_kitchen -10%
      sim.state.level = 50;
      expect(sim.getActiveSeasonFarmSynergy('auto').seasonId).toBe('winter');
      expect(sim.getSeasonCropSpeedMult('yule_poinsettia', 'auto')).toBe(0.8);
      expect(sim.getSeasonCropSpeedMult('vn_dalat_frost_strawberry', 'auto')).toBe(0.8);
      expect(sim.getSeasonWorkshopSpeedMult('molly_kitchen', 'auto')).toBe(0.9);
      expect(sim.getSeasonWorkshopSpeedMult('honeydukes', 'auto')).toBe(1.0);

      // Live planting integration check: meadow_daisy grows 15% faster in Spring vs Summer
      const plot = sim.state.buildings.find((b) => getCatalogItem(b.itemId)?.isFarmlandPlot)!;
      plot.constructEndsAt = 0;
      plot.harvestCycleCount = 10;
      plot.cropId = null;
      const barn = sim.ensureFarmBarn();
      barn.seeds!.meadow_daisy = 10;

      sim.state.level = 20; // Summer (1.0x for flowers)
      expect(sim.plantCropOnPlot(plot.uid, 'meadow_daisy').ok).toBe(true);
      const summerGrowMs = plot.cropReadyAt! - plot.cropPlantedAt!;

      plot.cropId = null;
      plot.cropPlantedAt = undefined;
      plot.cropReadyAt = undefined;
      sim.state.level = 5; // Spring (0.85x for flowers)
      expect(sim.plantCropOnPlot(plot.uid, 'meadow_daisy').ok).toBe(true);
      const springGrowMs = plot.cropReadyAt! - plot.cropPlantedAt!;

      expect(springGrowMs).toBeLessThan(summerGrowMs);
      expect(Math.abs(springGrowMs / summerGrowMs - 0.85)).toBeLessThan(0.03);
    });
  });

  describe('5. County Fair Daily Baskets, Ribbon Milestones & 7-Day Calendar Stamps', () => {
    it('fulfills daily baskets -> ribbons -> stamps once/day -> claims ribbon & 3/5/7-day stamp milestones', () => {
      const sim = createFreshSim();
      const day1 = Date.UTC(2026, 4, 10, 5, 0, 0);
      const cf = sim.ensureCountyFair(day1);

      expect(cf.baskets.length).toBe(3);
      expect(cf.dailyRibbons).toBe(0);
      expect(cf.calendarStamps).toBe(0);

      // Stock items for all 3 baskets
      const barn = sim.ensureFarmBarn();
      for (const b of cf.baskets) {
        if (b.itemId in FARM_CROPS) barn.crops[b.itemId as FarmCropId] = 20;
        else barn.goods[b.itemId as FarmGoodId] = 20;
      }

      // Fulfill basket 0 -> earns ribbons + stamps day 1
      const r0 = sim.fulfillCountyFairBasket(cf.baskets[0].id, day1);
      expect(r0.ok).toBe(true);
      expect(r0.ribbonsEarned).toBe(cf.baskets[0].rewardRibbons);
      expect(r0.stampedToday).toBe(true);
      expect(cf.calendarStamps).toBe(1);

      // Fulfill basket 1 & 2 same day -> ribbons accumulate (45 + 75 + 110 = 230), but stamp stays 1
      const r1 = sim.fulfillCountyFairBasket(cf.baskets[1].id, day1);
      const r2 = sim.fulfillCountyFairBasket(cf.baskets[2].id, day1);
      expect(r1.ok && r2.ok).toBe(true);
      expect(r1.stampedToday).toBe(false);
      expect(r2.stampedToday).toBe(false);
      expect(cf.calendarStamps).toBe(1);
      expect(cf.dailyRibbons).toBe(230);

      // Claim 100 & 200 Ribbon milestones; 300 still locked
      expect(sim.claimCountyFairRibbonMilestone(100, day1).ok).toBe(true);
      expect(sim.claimCountyFairRibbonMilestone(100, day1).ok).toBe(false); // no duplicate claim
      expect(sim.claimCountyFairRibbonMilestone(200, day1).ok).toBe(true);
      expect(sim.claimCountyFairRibbonMilestone(300, day1).ok).toBe(false);

      // Push ribbons to 300 via multitask completion / direct addition
      cf.dailyRibbons = 300;
      const sandBefore = sim.state.timeSand;
      const plugsBefore = barn.goods.muggle_plug_kit ?? 0;
      expect(sim.claimCountyFairRibbonMilestone(300, day1).ok).toBe(true);
      expect(sim.state.timeSand).toBe(sandBefore + 1);
      expect(barn.goods.muggle_plug_kit).toBe(plugsBefore + 1);
      expect(cf.claimedRibbonTiers).toEqual(COUNTY_FAIR_RIBBON_MILESTONES.map((m) => m.tier));

      // Advance 6 more days, fulfilling 1 basket per day to reach 7 calendar stamps
      let lastDayMs = day1;
      for (let d = 1; d <= 6; d++) {
        lastDayMs = day1 + d * 86_400_000;
        const nextCf = sim.ensureCountyFair(lastDayMs);
        expect(nextCf.dailyRibbons).toBe(0);
        const firstBasket = nextCf.baskets[0];
        if (firstBasket.itemId in FARM_CROPS) barn.crops[firstBasket.itemId as FarmCropId] = 20;
        else barn.goods[firstBasket.itemId as FarmGoodId] = 20;
        const res = sim.fulfillCountyFairBasket(firstBasket.id, lastDayMs);
        expect(res.ok).toBe(true);
        expect(res.stampedToday).toBe(true);
      }
      expect(sim.ensureCountyFair(lastDayMs).calendarStamps).toBe(7);

      // Claim Day 3, 5, 7 stamp milestones
      for (const sm of COUNTY_FAIR_STAMP_MILESTONES) {
        expect(sim.claimCountyFairStampMilestone(sm.dayTarget, lastDayMs).ok).toBe(true);
        expect(sim.claimCountyFairStampMilestone(sm.dayTarget, lastDayMs).ok).toBe(false);
      }

      // On Day 8, completed 7-day cycle resets stamps cleanly and increments stampCycleCount
      const day8 = lastDayMs + 86_400_000;
      const resetCf = sim.ensureCountyFair(day8);
      expect(resetCf.calendarStamps).toBe(0);
      expect(resetCf.claimedStampMilestones).toEqual([]);
      expect(resetCf.stampCycleCount).toBe(1);
    });
  });

  describe('6. Multitask 4-Slot Event Board (Concurrent Progress, Claim & Free 5m Trash)', () => {
    it('tracks 4 concurrent slots, claims rewards into County Fair ribbons, and refreshes trashed slots after 5 minutes', () => {
      const sim = createFreshSim();
      const t0 = Date.UTC(2026, 4, 11, 4, 0, 0);
      const board = sim.ensureMultitaskBoard(t0);

      expect(board.slots.length).toBe(MULTITASK_SLOT_COUNT);
      // All 4 initial slots have distinct kinds
      expect(new Set(board.slots.map((s) => s.kind)).size).toBe(MULTITASK_SLOT_COUNT);

      // Progress slot 0 & slot 1 concurrently
      const s0 = board.slots[0];
      const s1 = board.slots[1];
      const prog0 = sim.recordMultitaskProgress(s0.kind, s0.target, t0);
      const prog1 = sim.recordMultitaskProgress(s1.kind, Math.max(1, s1.target - 1), t0);
      expect(prog0.updatedSlots).toContain(0);
      expect(prog0.newlyReadySlots).toContain(0);
      expect(prog1.updatedSlots).toContain(1);

      // Claim slot 0 -> grants Ribbons, Sickle, XP, increments completedCount, spawns replacement
      const ribbonsBefore = sim.ensureCountyFair(t0).dailyRibbons;
      const galleonsBefore = sim.state.galleons;
      const oldSlot0Id = s0.id;
      const claim0 = sim.claimMultitaskSlot(0, t0);
      expect(claim0.ok).toBe(true);
      expect(claim0.ribbonsEarned).toBe(s0.rewardRibbons);
      expect(sim.ensureCountyFair(t0).dailyRibbons).toBe(ribbonsBefore + s0.rewardRibbons);
      expect(sim.state.galleons).toBe(galleonsBefore + s0.rewardSickle);
      expect(board.completedCount).toBe(1);
      expect(board.slots[0].id).not.toBe(oldSlot0Id);
      expect(board.slots[0].progress).toBe(0);

      // Trash slot 2 for free (0 Sickle, 0 TimeSand) -> 5 minute cooldown
      const goldPreTrash = sim.state.galleons;
      const sandPreTrash = sim.state.timeSand;
      const oldSlot2Id = board.slots[2].id;
      const trashRes = sim.trashMultitaskSlot(2, t0);
      expect(trashRes.ok).toBe(true);
      expect(trashRes.readyAt).toBe(t0 + MULTITASK_TRASH_COOLDOWN_MS);
      expect(sim.state.galleons).toBe(goldPreTrash);
      expect(sim.state.timeSand).toBe(sandPreTrash);

      // Trashed slot ignores progress & refuses claim/re-trash during cooldown
      sim.recordMultitaskProgress(board.slots[2].kind, 10, t0 + 60_000);
      expect(board.slots[2].progress).toBe(0);
      expect(sim.claimMultitaskSlot(2, t0 + 60_000).ok).toBe(false);
      expect(sim.trashMultitaskSlot(2, t0 + 60_000).ok).toBe(false);

      // After 5 minutes (300_000ms), tickMultitaskBoard spawns a fresh active task
      expect(sim.tickMultitaskBoard(t0 + MULTITASK_TRASH_COOLDOWN_MS - 1)).toBe(false);
      expect(sim.tickMultitaskBoard(t0 + MULTITASK_TRASH_COOLDOWN_MS)).toBe(true);
      expect(board.slots[2].trashedUntilAt).toBeUndefined();
      expect(board.slots[2].id).not.toBe(oldSlot2Id);
    });
  });

  describe('7. Endless Harvest Feast Bonus Chests & Active Perks', () => {
    it('activates Tier 10/20/30 perks (+15 Barn, 0.9x workshop, 1.15x Sickle) and claims Endless Chests at 250 overflow pts', () => {
      const sim = createFreshSim();
      const baseBarnCap = sim.ensureFarmBarn().capacity;

      // Initially no perks active
      const p0 = sim.getHarvestFeastActivePerks();
      expect(p0.barnPerkActive).toBe(false);
      expect(p0.workshopPerkActive).toBe(false);
      expect(p0.sicklePerkActive).toBe(false);
      expect(p0.endlessUnlocked).toBe(false);
      expect(sim.getEffectiveBarnCapacity()).toBe(baseBarnCap);
      expect(sim.claimEndlessHarvestFeastChest().ok).toBe(false);

      // Tier 10 perk -> +15 effective Barn capacity
      const feast = sim.ensureHarvestFeast();
      feast.claimedTiers = [10];
      expect(sim.getHarvestFeastActivePerks().barnBonusCapacity).toBe(HARVEST_FEAST_BARN_BONUS_SLOTS);
      expect(sim.getEffectiveBarnCapacity()).toBe(baseBarnCap + HARVEST_FEAST_BARN_BONUS_SLOTS);

      // Tier 20 + Tier 30 perks + max points -> Endless mode unlocked
      const maxPts = HARVEST_FEAST_TIERS[HARVEST_FEAST_TIERS.length - 1].pointsRequired;
      feast.points = maxPts;
      feast.claimedTiers = HARVEST_FEAST_TIERS.map((t) => t.tier);
      feast.endlessPoints = 0;

      // Overflow points from addHarvestFeastPoints flow into endlessPoints
      sim.addHarvestFeastPoints(ENDLESS_HARVEST_FEAST_CHEST_COST + 40);
      const pMax = sim.getHarvestFeastActivePerks();
      expect(pMax.barnPerkActive).toBe(true);
      expect(pMax.workshopPerkActive).toBe(true);
      expect(pMax.workshopSpeedMult).toBe(0.9);
      expect(pMax.sicklePerkActive).toBe(true);
      expect(pMax.harvestOrderSickleMult).toBe(1.15);
      expect(pMax.endlessUnlocked).toBe(true);
      expect(pMax.endlessPoints).toBe(ENDLESS_HARVEST_FEAST_CHEST_COST + 40);
      expect(pMax.endlessChestsAvailable).toBe(1);

      const goldBefore = sim.state.galleons;
      const compostBefore = sim.state.herbalCompost ?? 0;
      const dewBefore = sim.state.morningDewPhials ?? 0;
      const sandBefore = sim.state.timeSand;

      const claim = sim.claimEndlessHarvestFeastChest();
      expect(claim.ok).toBe(true);
      expect(claim.chestsClaimed).toBe(1);
      expect(claim.remainingEndlessPoints).toBe(40);
      expect(sim.state.galleons).toBe(goldBefore + 65);
      expect(sim.state.herbalCompost).toBe(compostBefore + 1);
      expect(sim.state.morningDewPhials).toBe(dewBefore + 1);
      expect(sim.state.timeSand).toBe(sandBefore + 1);

      // Insufficient remaining endlessPoints refuses second claim
      expect(sim.claimEndlessHarvestFeastChest().ok).toBe(false);
    });
  });

  describe('8. River Boat Forecast & Deco Collection Book Set Claim', () => {
    it('exposes nextCargoPreview and 2-hour Early Bird window on River Boat forecast', () => {
      const sim = createFreshSim();
      const arrivedAt = Date.UTC(2026, 4, 12, 6, 0, 0);
      sim.state.supply.boatArrivedAt = arrivedAt;
      sim.state.supply.cargoTrainIndex = 3;

      const forecastActive = sim.getRiverBoatForecastInfo(arrivedAt + 1800_000); // +30m
      expect(forecastActive.trainIndex).toBe(3);
      expect(forecastActive.nextTrainIndex).toBe(4);
      expect(forecastActive.nextCargoPreview.length).toBeGreaterThanOrEqual(3);
      expect(forecastActive.earlyBirdActive).toBe(true);
      expect(forecastActive.earlyBirdLeftSec).toBe(RIVER_BOAT_EARLY_BIRD_WINDOW_SEC - 1800);

      // Barn stock flows accurately into nextCargoPreview.haveInBarn
      const firstPreview = forecastActive.nextCargoPreview[0];
      const barn = sim.ensureFarmBarn();
      if (firstPreview.farmItemId in FARM_CROPS) {
        barn.crops[firstPreview.farmItemId as FarmCropId] = 17;
      } else {
        barn.goods[firstPreview.farmItemId as FarmGoodId] = 17;
      }
      expect(sim.getRiverBoatForecastInfo(arrivedAt + 1800_000).nextCargoPreview[0].haveInBarn).toBe(17);

      // After 2 hours (7200s), Early Bird window expires
      const forecastExpired = sim.getRiverBoatForecastInfo(arrivedAt + RIVER_BOAT_EARLY_BIRD_WINDOW_SEC * 1000 + 5000);
      expect(forecastExpired.earlyBirdActive).toBe(false);
      expect(forecastExpired.earlyBirdLeftSec).toBe(0);
    });

    it('tracks all 12 Deco Collection Book sets and claims set rewards at milestone threshold', () => {
      const sim = createFreshSim();
      const initialSets = sim.getDecoCollectionBookSets();
      expect(initialSets.length).toBe(DECO_COLLECTION_BOOK_META.length);
      expect(initialSets.length).toBe(12);

      // Pick a set with at least 3 catalog items (e.g., 'burrow')
      const targetMeta = initialSets.find((s) => s.total >= DECO_COLLECTION_BOOK_MILESTONE)!;
      expect(targetMeta).toBeDefined();
      expect(targetMeta.canClaim).toBe(false);
      expect(sim.claimDecoCollectionSetReward(targetMeta.id).ok).toBe(false);

      // Place 3 distinct items from that collection onto the farm
      const setItems = CATALOG.filter((it) => it.yuleCollection === targetMeta.id).slice(0, DECO_COLLECTION_BOOK_MILESTONE);
      expect(setItems.length).toBe(DECO_COLLECTION_BOOK_MILESTONE);
      setItems.forEach((it, idx) => {
        sim.state.buildings.push(makeBuilding(`deco_book_${idx}`, it.id, 10 + idx * 2, 18));
      });

      const updatedSet = sim.getDecoCollectionBookSets().find((s) => s.id === targetMeta.id)!;
      expect(updatedSet.owned).toBeGreaterThanOrEqual(DECO_COLLECTION_BOOK_MILESTONE);
      expect(updatedSet.canClaim).toBe(true);

      const goldBefore = sim.state.galleons;
      const claimRes = sim.claimDecoCollectionSetReward(targetMeta.id);
      expect(claimRes.ok).toBe(true);
      expect(sim.state.galleons).toBe(goldBefore + updatedSet.rewardSickle);

      const postClaim = sim.getDecoCollectionBookSets().find((s) => s.id === targetMeta.id)!;
      expect(postClaim.claimed).toBe(true);
      expect(postClaim.canClaim).toBe(false);
      expect(sim.claimDecoCollectionSetReward(targetMeta.id).ok).toBe(false);
    });
  });

  describe('9. Graphics, World Snapshot, JuiceFX & Repo Hygiene Assertions', () => {
    it('keeps src/styles/main.css strictly under 8,500 lines', async () => {
      const { fs, path, rootDir } = await loadNodeHelpers();
      const cssPath = path.resolve(rootDir, 'src/styles/main.css');
      const lineCount = fs.readFileSync(cssPath, 'utf8').split('\n').length;
      expect(lineCount).toBeLessThan(8500);
    });

    it('scans visible Lv.1 Western Ottery Stream water tiles at gx < 8 in ambientWildlife.ts', () => {
      const sim = createFreshSim();
      const riverPts = getRiverSamplePoints(sim);
      expect(riverPts.length).toBeGreaterThan(0);
      expect(riverPts.some((pt) => pt.gx < 8)).toBe(true);
    });

    it('emits grounded pasture animal shadows (shadowScale > 0) and 5-9 farmland crop clusters in worldSnapshot.ts', () => {
      const sim = createFreshSim();
      const now = Date.now();

      // Ensure starter wheat plot is ripe and starter hen pasture is stocked
      const wheatPlot = sim.state.buildings.find((b) => b.uid === 'burrow_plot_wheat')!;
      wheatPlot.constructEndsAt = 0;
      wheatPlot.cropId = 'ottery_wheat';
      wheatPlot.cropPlantedAt = now - 60_000;
      wheatPlot.cropReadyAt = now - 1_000;

      const henPasture = sim.state.buildings.find((b) => b.uid === 'burrow_pasture_hen')!;
      henPasture.constructEndsAt = 0;
      henPasture.pastureAnimalId = 'burrow_hen';

      const focus = worldIso(15, 25, 0);
      const { resolver, keyToId } = createFakeSpriteResolver();
      const collector = new WorldRenderSnapshotCollector();

      // High zoom (>= 0.68): expects 9 crop cluster sprites & grounded livestock shadowScale > 0
      const camNear: Camera = { x: focus.wx, y: focus.wy, zoom: 1.0, viewRot: 0 };
      collector.collect(sim, camNear, 1280, 800, now, resolver, 500, 8, { wx: 0, wy: 0, active: false }, false, {
        skipReadyBubbleSprites: true,
      });

      const wheatSpriteId = keyToId.get(FARM_CROPS.ottery_wheat.iconKey);
      const henIds = new Set(
        [
          ...PASTURE_ANIMALS.burrow_hen.spritePair,
          ...(PASTURE_ANIMALS.burrow_hen.walkFrames ?? []),
        ]
          .map((k) => keyToId.get(k))
          .filter((v): v is number => v !== undefined)
      );
      expect(wheatSpriteId).toBeDefined();
      expect(henIds.size).toBeGreaterThan(0);

      let nearWheatCount = 0;
      const animalShadowScales: number[] = [];
      for (let i = 0; i < collector.sceneCount; i++) {
        const sid = collector.sceneSpriteIds[i];
        const shadowScale = collector.sceneData[i * SCENE_STRIDE + 9];
        if (sid === wheatSpriteId) {
          nearWheatCount++;
          expect(shadowScale).toBeGreaterThan(0);
        }
        if (henIds.has(sid)) {
          animalShadowScales.push(shadowScale);
        }
      }
      expect(nearWheatCount).toBe(9);
      expect(animalShadowScales.length).toBeGreaterThanOrEqual(2);
      for (const sc of animalShadowScales) {
        expect(sc).toBeGreaterThan(0);
      }

      // Zoomed out (< 0.68): expects 5 LOD farmland crop clusters
      const camFar: Camera = { x: focus.wx, y: focus.wy, zoom: 0.55, viewRot: 0 };
      collector.collect(sim, camFar, 1280, 800, now, resolver, 500, 8, { wx: 0, wy: 0, active: false }, false, {
        skipReadyBubbleSprites: true,
      });
      let farWheatCount = 0;
      for (let i = 0; i < collector.sceneCount; i++) {
        if (collector.sceneSpriteIds[i] === wheatSpriteId) farWheatCount++;
      }
      expect(farWheatCount).toBe(5);
    });

    it('exposes JuiceFX micro-juice emitters (chaff, seed scatter, water splash, build dust) with zero-GC tick/draw', () => {
      const fx = new JuiceFX({ reducedMotion: false });
      expect(typeof fx.emitSwipeHarvestChaff).toBe('function');
      expect(typeof fx.emitSeedScatter).toBe('function');
      expect(typeof fx.emitWaterSplash).toBe('function');
      expect(typeof fx.emitBuildDustPuff).toBe('function');

      expect(fx.emitSwipeHarvestChaff(400, 300, 120, -40, '#fde047')).toBeGreaterThan(0);
      expect(fx.emitSeedScatter(420, 310, 7)).toBe(7);
      expect(fx.emitWaterSplash(430, 320, 10)).toBe(10);
      expect(fx.emitBuildDustPuff(440, 330, 36)).toBeGreaterThan(0);
      expect(fx.microParticles.getActiveCount()).toBeGreaterThan(20);

      const mockCtx = createMinimalCanvas2d();
      expect(() => {
        fx.tick(1 / 60);
        fx.applyTo(mockCtx, 1280, 800);
      }).not.toThrow();

      // Reduced motion suppresses emissions safely
      fx.setReducedMotion(true);
      expect(fx.emitSwipeHarvestChaff(400, 300, 120, -40)).toBe(0);
      expect(fx.emitSeedScatter(400, 300, 7)).toBe(0);
      expect(fx.emitWaterSplash(400, 300, 10)).toBe(0);
      expect(fx.emitBuildDustPuff(400, 300, 36)).toBe(0);
    });

    it('preserves all existing base sprites under public/sprites/* and only permits validated beast/villager/hp landmark/everyday farm/mega expansion additions', async () => {
      const { fs, path, cp, rootDir } = await loadNodeHelpers();
      const gitDir = path.resolve(rootDir, '.git');
      if (!fs.existsSync(gitDir)) return;
      const out = cp
        .execFileSync('git', ['status', '--porcelain', '--', 'public/sprites'], {
          cwd: rootDir,
          encoding: 'utf8',
        })
        .trim();
      if (!out) return;
      const lines = out.split(/\r?\n/).filter(Boolean);
      for (const line of lines) {
        expect(line).toMatch(
          /^(\?\?|A )\s+public\/sprites\/(?:beast_[a-z0-9_]+_walk[1-4]|villager_[a-z0-9_]+|hp_[a-z0-9_]+|prop_[a-z0-9_]+|ui_icon_[a-z0-9_]+|crop_plot_(?:stone|brick|herb|bamboo|marble|white_picket|terracotta|moss_log|slate_blue|brass_gear|sakura_wood|wattle|amethyst|sandstone|coral_shell|copper_patina|autumn_hay|crystal_ice|red_lacquer|pebble_river|candy_wafer|volcanic|clover_hedge|organic_meadow|rice_paddy|raised_lantern|storybook_fairy)_(?:tilled|sprouts)|burrow_(?:oak_picket_fence|boxwood_hedge_fence|cobble_wall_fence|flower_arch_gate)|fence_(?:white_picket|bamboo_zen|wrought_iron_victorian|split_rail_ranch|red_brick_pillar|rose_trellis|wisteria_vine|mushroom_log|driftwood_rope|cactus_adobe|crystal_rune|candy_wafer|slate_dry_stone|pumpkin_hay|sunflower_wattle|brass_steampunk|nordic_timber|pagoda_red_rail|topiary_spiral|stained_glass_garden)|env_(?:tree_(?:sakura|autumn_maple|weeping_willow|golden_birch|lemon_citrus|wisteria|jacaranda|flamboyant_red|cypress_tuscan|olive_ancient|palm_coconut|ginkgo_gold|bamboo_grove|peach_blossom|apricot_tet|baobab_savanna|redwood_giant|orange_grove|cherry_fruit|magnolia_cream|blue_spruce|bonsai_pine|crystal_starlight|candy_cotton|lantern_banyan)|bush_lavender_stone)|house_(?:english_thatch|half_timber_tudor|japanese_machiya|mediterranean_villa|fairy_mushroom|hobbit_hill|alpine_chalet|coastal_boathouse|wizard_spire|victorian_conservatory|windmill_cottage|gingerbread_bakery|treehouse_oak|adobe_pueblo|nordic_red_cabin|french_provence|bamboo_stilt_viet|pumpkin_harvest|clockwork_workshop|crystal_observatory))\.webp$/
        );
      }
    });
  });
});
