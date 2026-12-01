import { beforeEach, describe, expect, it, vi } from 'vitest';
import { FARM_CROPS, FARM_GOODS, FARM_WORKSHOP_RECIPES, getCatalogItem } from '../../data/catalog';
import { createDailyQuests, STORY_CHAPTER_TITLES_VI, STORY_QUESTS } from '../../data/quests';
import { getDefaultTerrainAt, getZoneAt, GRID_SIZE, ZONES } from '../../data/zones';
import { MagicalAudio } from '../../engine/audio';
import { SPRITE_KEYS } from '../../engine/spriteLoader';
import { isGlossyUntoonedSprite } from '../../engine/toon';
import { verifyFarmEconomyDelta } from '../economyIntegrity';
import { renderGrowGardenTabHtml, renderHarvestMoonTabHtml } from '../../ui/growGardenHarvestMoonPanel';
import type { GameHUD } from '../../ui/hud';
import { renderRiverFishingHtml } from '../../ui/riverFishingModal';
import {
  buyFromRotatingGearStock,
  buyFromRotatingSeedStock,
  computeGrowGardenMultiplier,
  computeTrophySellValue,
  ensureGrowGardenState,
  getRotatingGearStock,
  getRotatingSeedStock,
  MAX_TROPHY_HARVESTS,
  mergeCropEnvMutations,
  movePlantWithTrowel,
  placeGardenGear,
  processGrowGardenOnHarvest,
  sellAllUnlockedTrophies,
  sellTrophyHarvest,
  tickGrowGardenWeatherMutations,
  togglePlotFavoriteLock,
  toggleTrophyLock,
} from '../growGardenEngine';
import {
  BASE_MINE_STAMINA,
  claimVillagerHeartEvent,
  depositToShippingBin,
  eatDishForMineStamina,
  ensureHarvestMoonState,
  enterHarvestContest,
  getMaxMineStamina,
  mineRockTile,
  offerToLotusGoddessPond,
  POWER_BERRY_STAMINA_BONUS,
  settleShippingBin,
  soakInHotSpring,
  upgradeFarmTool,
  useSeedMaker,
} from '../harvestMoonEngine';
import { ensureRetentionState } from '../retentionAndNarrative';
import {
  collectBeachcombSpot,
  collectCrabPot,
  deployCrabPot,
  ensureBeachcombSpots,
  ensureCrabPots,
  ensureRiverFishingState,
  FISHING_ALMANAC_MILESTONES,
  getSpeciesForBiome,
  isFishingBiomeUnlocked,
  RIVER_FISH_SPECIES,
  setActiveFishingBiome,
} from '../riverFishingEngine';
import { ParkSimulation } from '../simulation';
import { migrateLoadedState } from '../simulationData';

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
    playCheekyAlert: vi.fn(),
    playOwlHoot: vi.fn(),
    playMatchPop: vi.fn(),
    playPowerupBlast: vi.fn(),
    playThunder: vi.fn(),
    playCardFound: vi.fn(),
    playCoinChime: vi.fn(),
    playWaterSplash: vi.fn(),
    playTrainWhistle: vi.fn(),
    updateSoundscape: vi.fn(),
    pause: vi.fn(),
    resume: vi.fn(),
  } as unknown as MagicalAudio;
}

const NEW_20_SPRITES = [
  'hp_cornish_lighthouse',
  'hp_seaside_harbor_pier',
  'hp_lotus_koi_pavilion',
  'hp_mineral_mine_entrance',
  'hp_shipping_bin_stall',
  'hp_beach_tiki_smoothie_bar',
  'prop_sprinkler_magic',
  'prop_lightning_rod',
  'prop_crab_pot_buoy',
  'prop_lotus_lily_cluster',
  'prop_beach_seashell_cluster',
  'ui_icon_crop_jade_lotus',
  'ui_icon_crop_golden_coconut',
  'ui_icon_crop_starfall_blossom',
  'ui_icon_crop_giant_beanstalk',
  'ui_icon_crop_coral_pineapple',
  'ui_icon_crop_moon_kelp',
  'ui_icon_seafood_lobster',
  'ui_icon_mineral_ore',
  'ui_icon_power_berry',
] as const;

describe('Grow a Garden × Harvest Moon × Expanded 88×88 Lakes & Sea + 120 Quests up to Lv.7.777', () => {
  beforeEach(() => {
    storageMap.clear();
  });

  it('expands grid to 88×88 (12 non-overlapping zones), generates 0-byte procedural lake & sea terrain, and registers all 20 new WebP sprites', async () => {
    expect(GRID_SIZE).toBe(88);
    expect(ZONES).toHaveLength(12);

    // Exact 88×88 = 7,744 tile coverage with zero gap and zero overlap
    let covered = 0;
    for (let gy = 0; gy < GRID_SIZE; gy++) {
      for (let gx = 0; gx < GRID_SIZE; gx++) {
        const hits = ZONES.filter((z) => gx >= z.x1 && gx <= z.x2 && gy >= z.y1 && gy <= z.y2);
        expect(hits).toHaveLength(1);
        covered++;
      }
    }
    expect(covered).toBe(88 * 88);

    // Zone 11 (Hồ Sen Ngọc) has lake water + central lotus island; Zone 12 (Vịnh Biển Cornish) has sand beach + open sea
    expect(getZoneAt(79, 32).id).toBe('ho_sen_ngoc');
    expect(getDefaultTerrainAt(79, 32)).toBe('grass'); // Central Lotus Island
    expect(getDefaultTerrainAt(75, 32)).toBe('water'); // Surrounding Lotus Lake

    expect(getZoneAt(42, 76).id).toBe('vinh_bien_cornish');
    let sandCount = 0;
    let seaCount = 0;
    for (let gy = 72; gy < 88; gy++) {
      for (let gx = 0; gx < 88; gx++) {
        const t = getDefaultTerrainAt(gx, gy);
        if (t === 'sand') sandCount++;
        if (t === 'sea') seaCount++;
      }
    }
    expect(sandCount).toBeGreaterThan(250);
    expect(seaCount).toBeGreaterThan(600);

    // 0-byte procedural terrain: new zones (gx >= 72 or gy >= 72) add ZERO tileOverrides, total JSON well under 1 MiB cap
    const sim = new ParkSimulation(createMockAudio());
    const newZoneOverrides = Object.keys(sim.state.tileOverrides ?? {}).filter((k) => {
      const [x, y] = k.split(',').map(Number);
      return x >= 72 || y >= 72;
    });
    expect(newZoneOverrides).toHaveLength(0);
    const jsonBytes = new TextEncoder().encode(JSON.stringify(sim.state)).length;
    expect(jsonBytes).toBeLessThan(200_000);

    // Preview 7777 places all 6 new Lake/Sea/Harvest Moon landmarks
    sim.toggleHeadmasterPreview(7777);
    const placedIds = new Set(sim.state.buildings.map((b) => b.itemId));
    for (const id of [
      'hp_shipping_bin_stall',
      'hp_mineral_mine_entrance',
      'hp_lotus_koi_pavilion',
      'hp_seaside_harbor_pier',
      'hp_beach_tiki_smoothie_bar',
      'hp_cornish_lighthouse',
    ]) {
      expect(placedIds.has(id), `preview=7777 should place ${id}`).toBe(true);
    }

    // Legacy 72×72 save migrates cleanly to 88×88 keeping existing buildings
    const migrated = migrateLoadedState({
      level: 15,
      galleons: 1200,
      buildings: [
        {
          uid: 'legacy_house',
          itemId: 'burrow_house_canon',
          gx: 24,
          gy: 24,
          rotation: 0,
          stars: 2,
          placedAt: 1000,
          constructEndsAt: 1000,
          lastTickAt: 1000,
          storedSickle: 0,
          storedXp: 0,
          readyBubbles: 0,
          visitorsServed: 0,
          durability: 100,
          isBrokenDown: false,
        },
      ],
    } as unknown as Parameters<typeof migrateLoadedState>[0]);
    expect(migrated.buildings.some((b) => b.uid === 'legacy_house')).toBe(true);
    expect(migrated.growGarden).toBeDefined();
    expect(migrated.harvestMoon).toBeDefined();

    // Verify all 20 WebP files exist, <= 150 KB, registered in SPRITE_KEYS & exempt from toon outline
    const fsMod = (await import(/* @vite-ignore */ ('node:' + 'fs'))) as {
      existsSync: (p: string) => boolean;
      statSync: (p: string) => { size: number };
    };
    const pathMod = (await import(/* @vite-ignore */ ('node:' + 'path'))) as {
      resolve: (...parts: string[]) => string;
      join: (...parts: string[]) => string;
    };
    const proc = (globalThis as unknown as { process: { cwd: () => string } }).process;
    const spritesDir = pathMod.resolve(proc.cwd(), 'public', 'sprites');
    const keySet = new Set<string>(SPRITE_KEYS);

    for (const key of NEW_20_SPRITES) {
      expect(keySet.has(key), `SPRITE_KEYS missing ${key}`).toBe(true);
      expect(isGlossyUntoonedSprite(key), `toon exemption missing ${key}`).toBe(true);
      const p = pathMod.join(spritesDir, `${key}.webp`);
      expect(fsMod.existsSync(p), `Missing WebP ${p}`).toBe(true);
      expect(fsMod.statSync(p).size).toBeLessThanOrEqual(150 * 1024);
    }
  });

  it('supports 3-biome fishing (24 species), crab pots, and daily beachcombing treasures', () => {
    const sim = new ParkSimulation(createMockAudio());
    expect(RIVER_FISH_SPECIES).toHaveLength(24);
    expect(getSpeciesForBiome('river_pond')).toHaveLength(8);
    expect(getSpeciesForBiome('lotus_lake')).toHaveLength(8);
    expect(getSpeciesForBiome('cornish_sea')).toHaveLength(8);
    expect(FISHING_ALMANAC_MILESTONES.map((m) => m.speciesTarget)).toEqual([4, 8, 16, 24]);

    // Lv.1: only river_pond is unlocked
    expect(isFishingBiomeUnlocked(sim, 'river_pond')).toBe(true);
    expect(isFishingBiomeUnlocked(sim, 'lotus_lake')).toBe(false);
    expect(isFishingBiomeUnlocked(sim, 'cornish_sea')).toBe(false);

    // Unlock zones at Lv.25
    sim.state.level = 25;
    sim.state.unlockedZones.push('ho_sen_ngoc', 'vinh_bien_cornish');
    expect(isFishingBiomeUnlocked(sim, 'lotus_lake')).toBe(true);
    expect(isFishingBiomeUnlocked(sim, 'cornish_sea')).toBe(true);
    expect(setActiveFishingBiome(sim, 'cornish_sea').ok).toBe(true);

    // Crab Pots: 6 slots, deploy with wheat_bait & collect after ready
    const rf = ensureRiverFishingState(sim);
    rf.baits.wheat_bait = 4;
    const pots = ensureCrabPots(sim);
    expect(pots).toHaveLength(6);

    const now = Date.UTC(2026, 11, 1, 10, 0, 0);
    expect(deployCrabPot(sim, 0, 'wheat_bait', now).ok).toBe(true);
    const collect = collectCrabPot(sim, 0, now + 31 * 60_000);
    expect(collect.ok).toBe(true);
    expect(rf.crabPotsCollected).toBe(1);

    // Daily Beachcombing: 4 treasures
    const spots = ensureBeachcombSpots(sim, now);
    expect(spots).toHaveLength(4);
    const pick = collectBeachcombSpot(sim, spots[0].id, now);
    expect(pick.ok).toBe(true);
    expect(rf.beachcombsCollected).toBe(1);
    expect(collectBeachcombSpot(sim, spots[0].id, now).ok).toBe(false);
  });

  it('implements Grow a Garden 2-channel mutations, capped super-linear weight pricing, favorite locks, multi-harvest regrowth, rotating stock & gear', () => {
    const sim = new ParkSimulation(createMockAudio());
    sim.state.level = 30;
    sim.state.galleons = 50_000;
    sim.state.unlockedZones.push('ho_sen_ngoc', 'vinh_bien_cornish');

    // Mutation stacking formula: wet + chilled merges into frozen
    const merged = mergeCropEnvMutations(['wet'], 'chilled');
    expect(merged).toContain('frozen');
    expect(merged).not.toContain('wet');
    expect(merged).not.toContain('chilled');

    const mult = computeGrowGardenMultiplier('rainbow', ['frozen', 'shocked', 'celestial']);
    // Rainbow (10) × (1 + 2.2 + 3.0 + 5.0) = 112
    expect(mult).toBe(112);

    // Trophy sell value is strictly capped and passes economyIntegrity delta check!
    const beforeState = JSON.parse(JSON.stringify(sim.state));
    const cappedVal = computeTrophySellValue('starfall_blossom', 999, 'rainbow', ['celestial', 'shocked'], sim.state.level);
    expect(cappedVal).toBeLessThanOrEqual(600 + sim.state.level * 45);

    // Rotating 5-min stock is deterministic within window
    const t0 = Date.UTC(2026, 11, 1, 12, 0, 0);
    const stockA = getRotatingSeedStock(sim, t0);
    const stockB = getRotatingSeedStock(sim, t0 + 60_000);
    expect(stockA.slotKey).toBe(stockB.slotKey);
    expect(stockA.offers.length).toBeGreaterThanOrEqual(8);

    const firstInStock = stockA.offers.find((o) => o.inStock && o.qtyLeft > 0)!;
    expect(buyFromRotatingSeedStock(sim, firstInStock.cropId, t0).ok).toBe(true);

    const gearStock = getRotatingGearStock(sim, t0);
    const inStockGear = gearStock.offers.find((o) => o.inStock && o.qtyLeft > 0)!;
    expect(buyFromRotatingGearStock(sim, inStockGear.kind, t0).ok).toBe(true);

    // Place a Lightning Rod & Sprinkler near a planted multi-harvest plot
    const plotItem = getCatalogItem('farmland_plot')!;
    expect(sim.placeItem(plotItem, 20, 28, 0)).toBe(true);
    expect(sim.placeItem(plotItem, 22, 28, 0)).toBe(true);
    const plotA = sim.state.buildings.find((b) => b.gx === 20 && b.gy === 28)!;
    const plotB = sim.state.buildings.find((b) => b.gx === 22 && b.gy === 28)!;

    const gg = ensureGrowGardenState(sim);
    gg.gearInventory.lightning_rod = 2;
    gg.gearInventory.harvest_trowel = 2;
    expect(placeGardenGear(sim, 'lightning_rod', 20, 27, t0).ok).toBe(true);

    sim.addCropSeeds('giant_beanstalk', 2);
    expect(sim.plantCropOnPlot(plotA.uid, 'giant_beanstalk').ok).toBe(true);
    plotA.cropVariant = 'golden';
    plotA.cropMutations = ['wet'];
    plotA.cropWeightKg = 14.5;

    // Storm + Lightning Rod applies 'shocked'
    sim.state.settings.weatherOverride = 'storm';
    const mutCount = tickGrowGardenWeatherMutations(sim, t0 + 10_000, true);
    expect(mutCount).toBeGreaterThanOrEqual(1);
    expect(plotA.cropMutations).toContain('shocked');

    // Trowel moves growing crop + mutations cleanly to empty plotB
    expect(movePlantWithTrowel(sim, plotA.uid, plotB.uid).ok).toBe(true);
    expect(plotA.cropId).toBeNull();
    expect(plotB.cropId).toBe('giant_beanstalk');
    expect(plotB.cropMutations).toContain('shocked');

    // Favorite Lock blocks accidental harvesting on plotB
    expect(togglePlotFavoriteLock(sim, plotB.uid).locked).toBe(true);
    plotB.cropReadyAt = Date.now() - 1000;
    expect(sim.harvestCropPlot(plotB.uid).ok).toBe(false);

    // Unlock -> harvest Multi-Harvest crop: regrows cleanly (plot keeps giant_beanstalk!) & creates Trophy Harvest!
    expect(togglePlotFavoriteLock(sim, plotB.uid).locked).toBe(false);
    const harv = sim.harvestCropPlot(plotB.uid);
    expect(harv.ok).toBe(true);
    expect(plotB.cropId).toBe('giant_beanstalk'); // Multi-Harvest stays planted!
    expect(plotB.cropBatchIndex).toBe(1);
    expect(gg.trophyHarvests.length).toBeGreaterThanOrEqual(1);

    // Trophy Favorite Lock protects against sell & sellAll
    const trophyId = gg.trophyHarvests[0].id;
    expect(toggleTrophyLock(sim, trophyId).locked).toBe(true);
    expect(sellTrophyHarvest(sim, trophyId).ok).toBe(false);
    expect(sellAllUnlockedTrophies(sim).ok).toBe(false);

    expect(toggleTrophyLock(sim, trophyId).locked).toBe(false);
    const sold = sellTrophyHarvest(sim, trophyId);
    expect(sold.ok).toBe(true);
    expect(sold.sickleEarned).toBeGreaterThan(0);

    // Trophy Vault strictly capped at MAX_TROPHY_HARVESTS (40)
    for (let i = 0; i < MAX_TROPHY_HARVESTS + 10; i++) {
      plotB.cropVariant = 'golden';
      plotB.cropWeightKg = 10 + i * 0.1;
      processGrowGardenOnHarvest(sim, plotB, 'giant_beanstalk', t0 + i * 1000);
    }
    expect(gg.trophyHarvests.length).toBeLessThanOrEqual(MAX_TROPHY_HARVESTS);

    // Economy integrity audit passes cleanly with Grow a Garden sales
    const audit = verifyFarmEconomyDelta(beforeState, sim.state, 60_000);
    expect(audit.ok).toBe(true);
  });

  it('implements Harvest Moon 6-tier tool forge, 2-tier mine + stamina/hot spring/dishes/power berries, seed maker, goddess pond, shipping bin, heart events & contests', () => {
    const sim = new ParkSimulation(createMockAudio());
    sim.state.level = 30;
    sim.state.galleons = 1_000_000;
    sim.state.unlockedZones.push('ho_sen_ngoc', 'vinh_bien_cornish');

    const hm = ensureHarvestMoonState(sim);
    expect(getMaxMineStamina(hm)).toBe(BASE_MINE_STAMINA);

    // Mine rock in Spring Mine consumes mineStamina and drops ore
    const m1 = mineRockTile(sim, 'spring_mine');
    expect(m1.ok).toBe(true);
    expect(hm.mineStamina).toBeLessThan(BASE_MINE_STAMINA);
    expect(hm.totalOresMined).toBeGreaterThanOrEqual(1);

    // Mine stamina NEVER blocks planting or watering crops!
    hm.mineStamina = 0;
    const plotItem = getCatalogItem('farmland_plot')!;
    expect(sim.placeItem(plotItem, 22, 28, 0)).toBe(true);
    const plot = sim.state.buildings.find((b) => b.gx === 22 && b.gy === 28)!;
    sim.addCropSeeds('ottery_wheat', 2);
    expect(sim.plantCropOnPlot(plot.uid, 'ottery_wheat').ok).toBe(true);
    expect(sim.waterCropPlot(plot.uid).ok).toBe(true);

    // Hot Spring restores +50% Mine Stamina
    const soak = soakInHotSpring(sim, Date.now());
    expect(soak.ok).toBe(true);
    expect(hm.mineStamina).toBeGreaterThanOrEqual(50);

    // Eating cooked dish restores Mine Stamina
    sim.addFarmItemToBarn('cinnamon_apple_pie', 2);
    const eat = eatDishForMineStamina(sim, 'cinnamon_apple_pie');
    expect(eat.ok).toBe(true);
    expect(hm.mineStamina).toBeGreaterThan(50);

    // Upgrade Watering Can from Wood (0) -> Copper (1) -> Silver (2) -> Gold (3) -> Mithril (4)
    hm.ores.copper_ore = 20;
    hm.ores.silver_ore = 20;
    hm.ores.gold_ore = 20;
    hm.ores.mithril_ore = 20;
    hm.ores.sea_crystal = 10;
    expect(upgradeFarmTool(sim, 'watering_can').newTier).toBe(1);
    expect(upgradeFarmTool(sim, 'watering_can').newTier).toBe(2);
    expect(upgradeFarmTool(sim, 'watering_can').newTier).toBe(3);
    expect(upgradeFarmTool(sim, 'watering_can').newTier).toBe(4);

    // Cursed (5) -> Blessed (6) requires sea_crystal + sea_pearl_elixir
    hm.toolTiers.watering_can = 5;
    sim.addFarmItemToBarn('sea_pearl_elixir', 2);
    expect(upgradeFarmTool(sim, 'watering_can').newTier).toBe(6);

    // Seed Maker: standard crop (+2 seeds) + Trophy (+3 Elite Genetics seeds)
    sim.addFarmItemToBarn('ottery_wheat', 3);
    const sm1 = useSeedMaker(sim, 'ottery_wheat');
    expect(sm1.ok).toBe(true);
    expect(sm1.seedsGained).toBe(2);

    const gg = ensureGrowGardenState(sim);
    gg.trophyHarvests.push({
      id: 'tr_seed_test',
      cropId: 'jade_lotus',
      weightKg: 8.5,
      sizeRank: 'giant',
      variant: 'golden',
      mutations: ['seamist'],
      sellValue: 480,
      harvestedAt: Date.now(),
      locked: false,
    });
    const sm2 = useSeedMaker(sim, 'jade_lotus', 'tr_seed_test');
    expect(sm2.ok).toBe(true);
    expect(sm2.seedsGained).toBe(3);
    expect(sm2.eliteGranted).toBe(true);
    expect(gg.eliteSeedGenetics.jade_lotus).toBeGreaterThanOrEqual(3);

    // Harvest Goddess Pond: 10 offerings unlock berry_goddess_pond (+20 max stamina!)
    sim.addFarmItemToBarn('ottery_wheat', 12);
    let unlockedBerry = false;
    for (let i = 0; i < 10; i++) {
      const offer = offerToLotusGoddessPond(sim, 'ottery_wheat');
      expect(offer.ok).toBe(true);
      if (offer.berryUnlocked) unlockedBerry = true;
    }
    expect(unlockedBerry).toBe(true);
    expect(hm.powerBerries).toContain('berry_goddess_pond');
    expect(getMaxMineStamina(hm)).toBe(BASE_MINE_STAMINA + POWER_BERRY_STAMINA_BONUS);

    // Shipping Bin deposit (+15%) & settlement
    sim.addFarmItemToBarn('garden_pumpkin', 4);
    expect(depositToShippingBin(sim, 'garden_pumpkin', 3).ok).toBe(true);
    const settled = settleShippingBin(sim);
    expect(settled.ok).toBe(true);
    expect(settled.summary?.totalItems).toBe(3);
    expect(hm.totalShippedItems).toBe(3);

    // Villager 10-Heart Event unlocks berry_best_friend
    const ret = ensureRetentionState(sim.state);
    ret.npcFriendship.molly = { villagerId: 'molly', level: 10, xp: 999 };
    expect(claimVillagerHeartEvent(sim, 'molly', 10).ok).toBe(true);
    expect(hm.powerBerries).toContain('berry_best_friend');

    // Seasonal Contest with high-scoring Trophy wins Champion & unlocks berry_contest_win
    gg.trophyHarvests.push({
      id: 'tr_contest_champ',
      cropId: 'starfall_blossom',
      weightKg: 9.0,
      sizeRank: 'titanic',
      variant: 'rainbow',
      mutations: ['celestial', 'shocked'],
      sellValue: 960,
      harvestedAt: Date.now(),
      locked: true,
    });
    const contest = enterHarvestContest(sim, { trophyId: 'tr_contest_champ' });
    expect(contest.ok).toBe(true);
    expect(contest.result?.rank).toBe('champion');
    expect(hm.contestWinsCount).toBe(1);
    expect(hm.powerBerries).toContain('berry_contest_win');
  });

  it('distributes 120 story quests evenly across 20 chapters up to Lv.7.777, adds 12 daily quests & renders clean UI HTML', () => {
    expect(STORY_QUESTS).toHaveLength(120);
    const ids = new Set(STORY_QUESTS.map((q) => q.id));
    expect(ids.size).toBe(120);

    for (let ch = 1; ch <= 20; ch++) {
      expect(STORY_CHAPTER_TITLES_VI[ch]).toBeTruthy();
      expect(STORY_QUESTS.filter((q) => q.chapter === ch)).toHaveLength(6);
    }

    // Verify all 14 major landmarks (8 Hogwarts + 6 Lake/Sea/Harvest Moon) and both new zones appear in STORY_QUESTS
    const buildTargets = new Set(
      STORY_QUESTS.filter((q) => q.objectiveType === 'build_item').map((q) => q.targetId)
    );
    for (const id of [
      'hp_lotus_koi_pavilion',
      'hp_shipping_bin_stall',
      'hp_mineral_mine_entrance',
      'hp_seaside_harbor_pier',
      'hp_cornish_lighthouse',
      'hp_beach_tiki_smoothie_bar',
      'hp_ollivanders_wand_shop',
      'hp_weasleys_wizard_wheezes',
      'hp_hogwarts_express_station',
      'hp_gringotts_vault_hall',
      'hp_potions_apothecary_tower',
      'hp_quidditch_pitch_pavilion',
      'hp_astronomy_observatory_tower',
      'hp_hogwarts_grand_castle',
    ]) {
      expect(buildTargets.has(id), `STORY_QUESTS missing build target ${id}`).toBe(true);
    }

    const zoneTargets = new Set(
      STORY_QUESTS.filter((q) => q.objectiveType === 'unlock_zone').map((q) => q.targetId)
    );
    expect(zoneTargets.has('ho_sen_ngoc')).toBe(true);
    expect(zoneTargets.has('vinh_bien_cornish')).toBe(true);

    // Final quest is Lv.7777 & level milestones span evenly across 100 -> 7777
    expect(STORY_QUESTS[STORY_QUESTS.length - 1].objectiveType).toBe('reach_level');
    expect(STORY_QUESTS[STORY_QUESTS.length - 1].targetAmount).toBe(7777);
    const levelMilestones = STORY_QUESTS.filter((q) => q.objectiveType === 'reach_level').map((q) => q.targetAmount);
    expect(levelMilestones).toEqual(expect.arrayContaining([100, 250, 777, 3777, 5777, 6777, 7777]));

    // 12 daily quests + 6 new seaside goods + 6 seaside recipes
    expect(createDailyQuests(50, '2026-12-01')).toHaveLength(12);
    expect(Object.keys(FARM_CROPS)).toHaveLength(48);
    expect(FARM_GOODS.butter_garlic_lobster).toBeDefined();
    expect(FARM_WORKSHOP_RECIPES.some((r) => r.workshopGroupId === 'beach_bar')).toBe(true);

    // UI smoke renders (zero throws, valid WebP base path, HPVN typography compliance)
    const sim = new ParkSimulation(createMockAudio());
    sim.state.level = 30;
    const fakeHud = { sim } as unknown as GameHUD;
    const htmlGarden = renderGrowGardenTabHtml(fakeHud);
    const htmlMine = renderHarvestMoonTabHtml(fakeHud);
    const htmlFish = renderRiverFishingHtml(fakeHud);
    const allHtml = `${htmlGarden}\n${htmlMine}\n${htmlFish}`;
    expect(htmlGarden).toContain('Quầy Cân Đột Biến');
    expect(htmlMine).toContain('Hầm Mỏ 2 Tầng');
    expect(htmlMine).toContain('Lò Rèn Nông Cụ 6 Bậc');
    expect(htmlFish).toContain('Đại Bến Câu Ao · Hồ Sen · Biển Cornish');
    expect(allHtml).toContain('/game/trang-trai-hang-soc/sprites/');
    expect(allHtml).not.toMatch(/font-weight\s*:\s*900/);
    expect(allHtml).not.toMatch(/font-size\s*:\s*\d+\.5px/);
  });
});
