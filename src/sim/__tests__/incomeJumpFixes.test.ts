import { describe, expect, it, vi } from 'vitest';
import { getCatalogItem, SICKLE_PURCHASE_PRICE_MULTIPLIER } from '../../data/catalog';
import { ZONES } from '../../data/zones';
import { MagicalAudio } from '../../engine/audio';
import {
  computeTrophySellValue,
  ensureGrowGardenState,
  MAX_TROPHY_SELL_VALUE,
  sanitizeGrowGardenState,
  sellAllUnlockedTrophies,
  sellTrophyHarvest,
} from '../growGardenEngine';
import { ParkSimulation } from '../simulation';
import { migrateLoadedState } from '../simulationData';

function createMockAudio(): MagicalAudio {
  return {
    playClick: vi.fn(),
    playPlace: vi.fn(),
    playCash: vi.fn(),
    playLevelUp: vi.fn(),
    playSpell: vi.fn(),
    playHarvestBubble: vi.fn(),
    playWaterSplash: vi.fn(),
    playBuildComplete: vi.fn(),
    playRibbonCut: vi.fn(),
    playMatchPop: vi.fn(),
    playPowerupBlast: vi.fn(),
    playChessClack: vi.fn(),
    playCrateCrack: vi.fn(),
    playTalismanBlast: vi.fn(),
    playFlyTick: vi.fn(),
    playThunder: vi.fn(),
  } as unknown as MagicalAudio;
}

describe('Economy Income Jump Fixes — Passive Scaling, Minigame Tick Guard, Bulldoze paidSickle & Trophy Cap', () => {
  it('1. Compresses high-tier building baseIncome proportionally to cycle compression and caps composite passive multiplier at <= 5x', () => {
    const sim = new ParkSimulation(createMockAudio());
    sim.state.level = 7777;
    sim.state.unlockedZones = ZONES.map((z) => z.id);
    sim.state.supply.butterbeerBoostEndsAt = Date.now() + 600_000;

    const gringotts = getCatalogItem('hp_gringotts_vault_hall')!;
    const hogwarts = getCatalogItem('hp_hogwarts_grand_castle')!;
    const unicorn = getCatalogItem('unicorn_glade')!;

    expect(gringotts.baseIncome).toBeLessThanOrEqual(200);
    expect(hogwarts.baseIncome).toBeLessThanOrEqual(500);
    expect(unicorn.baseIncome).toBeLessThanOrEqual(50);

    const bGringotts = {
      uid: 'test_gringotts_5s',
      itemId: gringotts.id,
      gx: 18,
      gy: 20,
      rotation: 0 as const,
      stars: 5,
      placedAt: Date.now() - 10_000,
      constructEndsAt: Date.now() - 5_000,
      lastTickAt: Date.now(),
      storedSickle: 0,
      storedXp: 0,
      readyBubbles: 0,
      durability: 100,
      visitorsServed: 0,
    };
    sim.state.buildings.push(bGringotts);
    sim.rebuildGrid();

    const prod = sim.getBuildingProductionPerCycle(bGringotts, gringotts);
    expect(prod.galleons).toBeLessThanOrEqual(gringotts.baseIncome * 5);
    expect(prod.galleons).toBeGreaterThanOrEqual(gringotts.baseIncome);
  });

  it('2. Winning a minigame/quiz does NOT rewind b.lastTickAt or mint instant passive Sickle on finished income buildings', () => {
    const sim = new ParkSimulation(createMockAudio());
    sim.state.level = 100;
    sim.state.unlockedZones = ZONES.map((z) => z.id);
    const now = Date.now();
    const bakery = getCatalogItem('molly_apple_bakery')!;

    const bBakery = {
      uid: 'test_bakery_passive',
      itemId: bakery.id,
      gx: 20,
      gy: 20,
      rotation: 0 as const,
      stars: 3,
      placedAt: now - 60_000,
      constructEndsAt: now - 10_000,
      lastTickAt: now,
      storedSickle: 0,
      storedXp: 0,
      readyBubbles: 0,
      durability: 100,
      visitorsServed: 0,
    };
    sim.state.buildings.push(bBakery);
    sim.rebuildGrid();

    sim.applyConstructionReductionFromGameplay(3600, 'Bùa Gặt Honeydukes');
    expect(bBakery.lastTickAt).toBeGreaterThanOrEqual(now - 5);
    expect(bBakery.storedSickle).toBe(0);
    expect(bBakery.readyBubbles).toBe(0);
  });

  it('3. Bulldozing free starter plots, free Yule decor, or legacy saves never mints 100x free Sickle, and stash/undo/layoutEdit preserve exact paidSickle without ghost exploits', () => {
    const sim = new ParkSimulation(createMockAudio());
    const startGalleons = sim.state.galleons;

    // 3a. Free Lv.1 starter plots & pastures have paidSickle = 0 -> bulldozing refunds 0 Sickle!
    for (const b of [...sim.state.buildings]) {
      if (b.isIndestructible) continue;
      expect(sim.removeAtTile(b.gx, b.gy)).toBe(true);
    }
    expect(sim.state.galleons).toBe(startGalleons);

    // 3b. Free Yule decor placed from stash -> paidSickle = 0 -> bulldozing refunds 0 Sickle!
    const decorItem = getCatalogItem('yule_castle_snowglobe')!;
    sim.state.level = 100;
    sim.state.unlockedZones = ZONES.map((z) => z.id);
    sim.state.stashedDecorInventory = { [decorItem.id]: 1 };
    sim.rebuildGrid();
    expect(sim.placeItem(decorItem, 18, 22, 0)).toBe(true);
    const placedYule = sim.state.buildings.find((b) => b.itemId === decorItem.id)!;
    expect(placedYule.paidSickle).toBe(0);
    expect(sim.removeAtTile(18, 22)).toBe(true);
    expect(sim.state.galleons).toBe(startGalleons);

    // 3c. Legacy pre-100x building (paidSickle === undefined) refunds pre-100x base only
    const plotItem = getCatalogItem('farmland_plot')!;
    sim.state.buildings.push({
      uid: 'legacy_pre100x_plot_1',
      itemId: plotItem.id,
      gx: 20,
      gy: 22,
      rotation: 0,
      stars: 1,
      placedAt: Date.now() - 86_400_000,
      constructEndsAt: Date.now() - 86_400_000,
      lastTickAt: Date.now(),
      storedSickle: 0,
      storedXp: 0,
      readyBubbles: 0,
      durability: 100,
      visitorsServed: 0,
    });
    sim.rebuildGrid();
    const beforeLegacyRemove = sim.state.galleons;
    expect(sim.removeAtTile(20, 22)).toBe(true);
    expect(sim.state.galleons - beforeLegacyRemove).toBeLessThanOrEqual(
      Math.round((plotItem.cost / SICKLE_PURCHASE_PRICE_MULTIPLIER) * 0.65)
    );

    // 3d. Paid decor: stash + undoBuild MUST NOT leave ghost paidSickle entries in stash!
    sim.state.galleons = 500_000;
    expect(sim.placeItem(decorItem, 22, 22, 0)).toBe(true);
    const boughtDecor = sim.state.buildings.find((b) => b.gx === 22 && b.gy === 22)!;
    boughtDecor.constructEndsAt = Date.now() - 1000;
    expect(boughtDecor.paidSickle).toBe(decorItem.cost);

    expect(sim.stashBuilding(boughtDecor.uid).ok).toBe(true);
    expect(sim.state.stashedDecorPaidSickle?.[decorItem.id]).toEqual([decorItem.cost]);
    expect(sim.undoBuild()).toBe(true);
    expect(sim.state.stashedDecorPaidSickle?.[decorItem.id]).toBeUndefined();
    expect(sim.state.buildings.find((b) => b.uid === boughtDecor.uid)?.paidSickle).toBe(decorItem.cost);

    // 3e. Layout Edit Mode: stash + cancelLayoutEditMode MUST restore both building and stashedDecorPaidSickle cleanly!
    expect(sim.enterLayoutEditMode().ok).toBe(true);
    expect(sim.stashBuilding(boughtDecor.uid).ok).toBe(true);
    expect(sim.state.stashedDecorPaidSickle?.[decorItem.id]).toEqual([decorItem.cost]);
    expect(sim.cancelLayoutEditMode().ok).toBe(true);
    expect(sim.state.stashedDecorPaidSickle?.[decorItem.id]).toBeUndefined();
    expect(sim.state.buildings.find((b) => b.uid === boughtDecor.uid)?.paidSickle).toBe(decorItem.cost);

    // 3f. Honest stash -> restore -> bulldoze preserves exact 65% refund of paidSickle
    expect(sim.stashBuilding(boughtDecor.uid).ok).toBe(true);
    expect(sim.placeItem(decorItem, 22, 22, 0)).toBe(true);
    const restored = sim.state.buildings.find((b) => b.gx === 22 && b.gy === 22)!;
    expect(restored.paidSickle).toBe(decorItem.cost);
    const beforePaidRemove = sim.state.galleons;
    expect(sim.removeAtTile(22, 22)).toBe(true);
    expect(sim.state.galleons).toBe(beforePaidRemove + Math.round(decorItem.cost * 0.65));

    // 3g. migrateLoadedState prunes orphaned/excess stashedDecorPaidSickle beyond stashedDecorInventory qty
    const migrated = migrateLoadedState({
      ...structuredClone(sim.state),
      stashedDecorInventory: { [decorItem.id]: 1 },
      stashedDecorPaidSickle: {
        [decorItem.id]: [111, 222, 333],
        [plotItem.id]: [999_999],
      },
    });
    expect(migrated.stashedDecorPaidSickle?.[decorItem.id]).toEqual([333]);
    expect(migrated.stashedDecorPaidSickle?.[plotItem.id]).toBeUndefined();
  });

  it('4. Caps Grow a Garden trophy sell value & legacy vaulted payouts at <= 2,500 Sickle even at Lv.7777', () => {
    expect(computeTrophySellValue('starfall_blossom', 999, 'rainbow', ['celestial', 'shocked'], 30)).toBeLessThanOrEqual(1_100);
    expect(computeTrophySellValue('starfall_blossom', 999, 'rainbow', ['celestial', 'shocked'], 1000)).toBeLessThanOrEqual(MAX_TROPHY_SELL_VALUE);
    expect(computeTrophySellValue('starfall_blossom', 999, 'rainbow', ['celestial', 'shocked'], 7777)).toBeLessThanOrEqual(MAX_TROPHY_SELL_VALUE);
    expect(computeTrophySellValue('starfall_blossom', 999, 'rainbow', ['celestial', 'shocked'], Number.NaN)).toBeLessThanOrEqual(MAX_TROPHY_SELL_VALUE);

    // Pre-patch vaulted trophy with 250,000 sellValue is clamped on sanitization AND on single/bulk sell
    const sanitized = sanitizeGrowGardenState({
      trophyHarvests: [
        {
          id: 'legacy_huge_1',
          cropId: 'starfall_blossom',
          weightKg: 99,
          sizeRank: 'titanic',
          variant: 'rainbow',
          mutations: ['celestial', 'shocked'],
          sellValue: 250_000,
          harvestedAt: Date.now(),
          locked: false,
        },
      ],
    });
    expect(sanitized.trophyHarvests[0].sellValue).toBeLessThanOrEqual(MAX_TROPHY_SELL_VALUE);

    const sim = new ParkSimulation(createMockAudio());
    sim.state.level = 7777;
    const gg = ensureGrowGardenState(sim);
    gg.trophyHarvests = [
      {
        id: 't1',
        cropId: 'starfall_blossom',
        weightKg: 99,
        sizeRank: 'titanic',
        variant: 'rainbow',
        mutations: ['celestial', 'shocked'],
        sellValue: 250_000,
        harvestedAt: Date.now(),
        locked: false,
      },
      {
        id: 't2',
        cropId: 'starfall_blossom',
        weightKg: 99,
        sizeRank: 'titanic',
        variant: 'rainbow',
        mutations: ['celestial', 'shocked'],
        sellValue: 250_000,
        harvestedAt: Date.now(),
        locked: false,
      },
    ];
    const singleRes = sellTrophyHarvest(sim, 't1');
    expect(singleRes.ok).toBe(true);
    expect(singleRes.sickleEarned).toBeLessThanOrEqual(MAX_TROPHY_SELL_VALUE);

    const bulkRes = sellAllUnlockedTrophies(sim);
    expect(bulkRes.ok).toBe(true);
    expect(bulkRes.sickleEarned).toBeLessThanOrEqual(MAX_TROPHY_SELL_VALUE);
  });
});
