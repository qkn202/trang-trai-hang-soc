import { describe, expect, it } from 'vitest';
import { FARM_CROPS, FARM_GOODS } from '../../data/catalog';
import { MagicalAudio } from '../../engine/audio';
import type { FarmCropId, FarmGoodId, PlacedBuilding } from '../../types/game';
import {
  applyDailyProphetHotItemBonus,
  claimDailyProphetCrossQuest,
  DAILY_PROPHET_HOT_ITEM_BONUS_PCT,
  DAILY_PROPHET_YIELD_BUFF_PCT,
  doesItemMatchDailyProphetBuff,
  ensureDailyProphetEditionState,
  getDailyProphetBadgeCount,
  getDailyProphetEdition,
  getDailyProphetHotItemMultiplier,
  getDailyProphetYieldBonusQty,
  getDailyProphetYieldMultiplier,
  hasDailyProphetUnreadBadge,
  markDailyProphetRead,
  recordDailyProphetCrossQuestProgress,
  sanitizeDailyProphetEditionState,
  type GameStateWithDailyProphet,
} from '../dailyProphetEngine';
import {
  claimDobbyBasket,
  DOBBY_AGUAMENTI_REDUCTION_RATIO,
  DOBBY_BASKET_CAPACITY,
  DOBBY_HIRE_12H_MS,
  DOBBY_HIRE_12H_SICKLE,
  DOBBY_HIRE_6H_MS,
  DOBBY_HIRE_6H_SICKLE,
  DOBBY_MAX_STACK_DURATION_MS,
  ensureDobbyHelperState,
  getDobbyBasketCount,
  hireDobbyHelper,
  isDobbyHelperActive,
  sanitizeDobbyHelperState,
  tickDobbyHelper,
  type GameStateWithDobbyHelper,
} from '../dobbyHelperEngine';
import {
  buildHogwartsExpressCrates,
  callHogwartsExpressEarly,
  dispatchHogwartsExpress,
  ensureHogwartsExpressState,
  EXPRESS_CRATE_COUNT,
  EXPRESS_EARLY_CALL_SAND_COST,
  EXPRESS_RESTOCK_DURATION_MS,
  EXPRESS_STAY_DURATION_MS,
  fulfillExpressHelpFromNeighbor,
  getHogwartsExpressTreasurePreview,
  loadExpressCrate,
  requestExpressCrateHelp,
  sanitizeHogwartsExpressState,
  tickHogwartsExpress,
  type GameStateWithHogwartsExpress,
} from '../hogwartsExpressEngine';
import {
  advanceFishingSession,
  castFishingLine,
  claimFishingAlmanacMilestone,
  computeTensionBarPosition,
  craftFishingBait,
  ensureRiverFishingState,
  FISHING_BAIT_RECIPES,
  getFishingAlmanacProgress,
  reelInFishingLine,
  RIVER_FISH_SPECIES,
  rollRiverFishSpecies,
  sanitizeRiverFishingState,
  type GameStateWithRiverFishing,
} from '../riverFishingEngine';
import { renderDailyProphetHtml } from '../../ui/dailyProphetModal';
import { renderDobbyHelperHtml } from '../../ui/dobbyHelperModal';
import { renderHogwartsExpressHtml } from '../../ui/hogwartsExpressModal';
import type { GameHUD } from '../../ui/hud';
import { renderRiverFishingHtml } from '../../ui/riverFishingModal';
import { ParkSimulation } from '../simulation';

type MinimalNodeFs = {
  readFileSync: (p: string, enc: string) => string;
  existsSync: (p: string) => boolean;
};

type MinimalNodePath = {
  join: (...parts: string[]) => string;
};

async function loadNodeHelpers(): Promise<{
  fs: MinimalNodeFs;
  path: MinimalNodePath;
  root: string;
}> {
  const fsMod = (await import(/* @vite-ignore */ 'node:' + 'fs')) as unknown as MinimalNodeFs;
  const pathMod = (await import(/* @vite-ignore */ 'node:' + 'path')) as unknown as MinimalNodePath;
  const proc = (globalThis as unknown as { process: { cwd: () => string } }).process;
  return { fs: fsMod, path: pathMod, root: proc.cwd() };
}

function createTestSim(level = 8): ParkSimulation {
  const sim = new ParkSimulation(new MagicalAudio());
  sim.state.sandboxMode = false;
  sim.state.level = level;
  sim.state.galleons = 500_000;
  sim.state.timeSand = 6;
  sim.state.morningDewPhials = 2;
  sim.state.herbalCompost = 2;
  sim.state.match3.stars = 5;
  sim.state.match3.totalStarsEarned = 5;
  const barn = sim.ensureFarmBarn();
  barn.capacity = 200;
  return sim;
}

function makeBuilding(
  uid: string,
  itemId: string,
  gx: number,
  gy: number,
  extra: Partial<PlacedBuilding> = {}
): PlacedBuilding {
  return {
    uid,
    itemId,
    gx,
    gy,
    rotation: 0,
    stars: 1,
    placedAt: 1000,
    constructEndsAt: 0,
    lastTickAt: 1000,
    storedSickle: 0,
    storedXp: 0,
    readyBubbles: 0,
    durability: 100,
    visitorsServed: 0,
    harvestCycleCount: 1,
    ...extra,
  };
}

// ============================================================================
// 1. NHẬT BÁO TIÊN TRI (DAILY PROPHET EDITION)
// ============================================================================

describe('Nhật Báo Tiên Tri (dailyProphetEngine)', () => {
  it('generates deterministic editions per UTC+7 date and rolls cleanly across VN midnight', () => {
    // 2026-11-29 23:59:00 UTC+7 = 2026-11-29T16:59:00Z
    const vnDay1Late = Date.UTC(2026, 10, 29, 16, 59, 0);
    // 2026-11-29 08:00:00 UTC+7 = 2026-11-29T01:00:00Z
    const vnDay1Morning = Date.UTC(2026, 10, 29, 1, 0, 0);
    // 2026-11-30 00:01:00 UTC+7 = 2026-11-29T17:01:00Z
    const vnDay2Early = Date.UTC(2026, 10, 29, 17, 1, 0);

    const ed1a = getDailyProphetEdition(10, vnDay1Morning);
    const ed1b = getDailyProphetEdition(10, vnDay1Late);
    const ed2 = getDailyProphetEdition(10, vnDay2Early);

    expect(ed1a.dateKey).toBe('2026-11-29');
    expect(ed1b.dateKey).toBe('2026-11-29');
    expect(ed1a).toEqual(ed1b);

    expect(ed2.dateKey).toBe('2026-11-30');
    expect(ed2.editionNumber).toBe(ed1a.editionNumber + 1);
    expect(ed1a.headlineVi.length).toBeGreaterThan(10);
    expect(ed1a.weatherBuff.bonusPct).toBe(DAILY_PROPHET_YIELD_BUFF_PCT);
    expect(ed1a.hotItem.bonusPct).toBe(DAILY_PROPHET_HOT_ITEM_BONUS_PCT);
  });

  it('applies +20% Daily Weather Harvest Buff strictly to matching category items', () => {
    const sim = createTestSim(12);
    const now = Date.UTC(2026, 10, 29, 4, 0, 0);
    const ed = getDailyProphetEdition(sim, now);
    const cat = ed.weatherBuff.category;

    const allItems = [...(Object.keys(FARM_CROPS) as FarmCropId[]), ...(Object.keys(FARM_GOODS) as FarmGoodId[])];
    const matching = allItems.find((id) => doesItemMatchDailyProphetBuff(id, cat));
    const nonMatching = allItems.find((id) => !doesItemMatchDailyProphetBuff(id, cat));

    expect(matching).toBeDefined();
    expect(nonMatching).toBeDefined();

    expect(getDailyProphetYieldMultiplier(sim, matching!, now)).toBeCloseTo(1.2, 5);
    expect(getDailyProphetYieldBonusQty(sim, matching!, 5, now)).toBe(1);
    expect(getDailyProphetYieldMultiplier(sim, nonMatching!, now)).toBe(1.0);
    expect(getDailyProphetYieldBonusQty(sim, nonMatching!, 5, now)).toBe(0);
  });

  it('applies +35% Sickle bonus on Món Hót Trong Ngày at Roadside Stand', () => {
    const sim = createTestSim(10);
    const now = Date.UTC(2026, 10, 29, 6, 0, 0);
    const ed = getDailyProphetEdition(sim, now);
    const hotId = ed.hotItem.itemId;
    const otherId = hotId === 'ottery_wheat' ? 'honey_carrot' : 'ottery_wheat';

    expect(getDailyProphetHotItemMultiplier(sim, hotId, now)).toBeCloseTo(1.35, 5);
    expect(getDailyProphetHotItemMultiplier(sim, otherId, now)).toBe(1.0);

    const boosted = applyDailyProphetHotItemBonus(sim, hotId, 100, now);
    expect(boosted.isHotItem).toBe(true);
    expect(boosted.totalSickle).toBe(135);
    expect(boosted.bonusSickle).toBe(35);

    const normal = applyDailyProphetHotItemBonus(sim, otherId, 100, now);
    expect(normal.isHotItem).toBe(false);
    expect(normal.totalSickle).toBe(100);
    expect(normal.bonusSickle).toBe(0);
  });

  it('tracks readDateKey unread badge once per day and resets on next UTC+7 date', () => {
    const sim = createTestSim(5);
    const day1 = Date.UTC(2026, 10, 29, 3, 0, 0);
    const day2 = Date.UTC(2026, 10, 30, 3, 0, 0);

    expect(hasDailyProphetUnreadBadge(sim, day1)).toBe(true);
    expect(getDailyProphetBadgeCount(sim, day1)).toBe(1);

    const firstRead = markDailyProphetRead(sim, day1);
    expect(firstRead.newlyRead).toBe(true);
    expect(hasDailyProphetUnreadBadge(sim, day1)).toBe(false);
    expect(getDailyProphetBadgeCount(sim, day1)).toBe(0);

    const secondReadSameDay = markDailyProphetRead(sim, day1 + 60_000);
    expect(secondReadSameDay.newlyRead).toBe(false);

    // Next UTC+7 day restores fresh unread badge
    expect(hasDailyProphetUnreadBadge(sim, day2)).toBe(true);
  });

  it('tracks and claims Farm <-> Minigame Cross-Quest rewards once per day', () => {
    const sim = createTestSim(10);
    const now = Date.UTC(2026, 10, 29, 5, 0, 0);
    const ed = getDailyProphetEdition(sim, now);
    const cq = ed.crossQuest;

    // Cannot claim before completing both objectives
    const earlyClaim = claimDailyProphetCrossQuest(sim, now);
    expect(earlyClaim.ok).toBe(false);

    recordDailyProphetCrossQuestProgress(sim, cq.farmKind, cq.farmTarget, now);
    // Still missing minigame win
    expect(claimDailyProphetCrossQuest(sim, now).ok).toBe(false);

    const mgRes = recordDailyProphetCrossQuestProgress(sim, 'minigame_win', 1, now);
    expect(mgRes.readyToClaim).toBe(true);

    const beforeSickle = sim.state.galleons;
    const beforeDew = sim.state.morningDewPhials ?? 0;
    const beforeSeeds = sim.getSeedCount(cq.rewardSeedCropId);

    const claimed = claimDailyProphetCrossQuest(sim, now);
    expect(claimed.ok).toBe(true);
    expect(sim.state.galleons).toBe(beforeSickle + cq.rewardSickle);
    expect(sim.state.morningDewPhials).toBe(beforeDew + cq.rewardMorningDew);
    expect(sim.getSeedCount(cq.rewardSeedCropId)).toBe(beforeSeeds + cq.rewardSeedQty);

    // Duplicate claim on same day is blocked
    const dup = claimDailyProphetCrossQuest(sim, now);
    expect(dup.ok).toBe(false);

    // Next day resets progress cleanly
    const nextDay = now + 86_400_000;
    const dpNext = ensureDailyProphetEditionState(sim, nextDay);
    expect(dpNext.farmProgress).toBe(0);
    expect(dpNext.minigameProgress).toBe(0);
  });

  it('migrates old or malformed dailyProphetEdition saves safely without crashing', () => {
    const sim = createTestSim(6);
    const ext = sim.state as GameStateWithDailyProphet;
    ext.dailyProphetEdition = {
      readDateKey: 'invalid-date',
      crossQuestDateKey: '2020-01-01',
      farmProgress: -50,
      minigameProgress: Number.NaN,
      editionsReadCount: -10,
      crossQuestsCompletedCount: 999_999_999,
    };
    const now = Date.UTC(2026, 10, 29, 4, 0, 0);
    const cleaned = sanitizeDailyProphetEditionState(ext.dailyProphetEdition, now);
    expect(cleaned.readDateKey).toBeUndefined();
    expect(cleaned.crossQuestDateKey).toBe('2026-11-29');
    expect(cleaned.farmProgress).toBe(0);
    expect(cleaned.minigameProgress).toBe(0);
    expect(cleaned.editionsReadCount).toBe(0);
    expect(cleaned.crossQuestsCompletedCount).toBe(99_999);
  });
});

// ============================================================================
// 2. TÀU HỎA TỐC HOGWARTS EXPRESS
// ============================================================================

describe('Tàu Hỏa Tốc Hogwarts Express (hogwartsExpressEngine)', () => {
  it('cycles deterministically between 6h docked and 4h restocking and generates 3 level-scaled crates', () => {
    const sim = createTestSim(14);
    const t0 = 1_795_000_000_000;
    const exp = ensureHogwartsExpressState(sim, t0);

    expect(exp.trainNumber).toBe(1);
    expect(exp.phase).toBe('docked');
    expect(exp.phaseEndsAt).toBe(t0 + EXPRESS_STAY_DURATION_MS);
    expect(exp.crates).toHaveLength(EXPRESS_CRATE_COUNT);
    for (const c of exp.crates) {
      expect(c.itemId in FARM_CROPS || c.itemId in FARM_GOODS).toBe(true);
      expect(c.qty).toBeGreaterThanOrEqual(1);
    }

    // After 6h -> restocking for 4h
    const tAfterStay = t0 + EXPRESS_STAY_DURATION_MS + 1000;
    const tick1 = tickHogwartsExpress(sim, tAfterStay, true);
    expect(tick1.transitioned).toBe(true);
    expect(tick1.phase).toBe('restocking');

    // After 6h + 4h -> Train #2 arrives docked
    const tNextArrival = t0 + EXPRESS_STAY_DURATION_MS + EXPRESS_RESTOCK_DURATION_MS + 1000;
    const tick2 = tickHogwartsExpress(sim, tNextArrival, true);
    expect(tick2.transitioned).toBe(true);
    expect(tick2.phase).toBe('docked');
    expect(tick2.trainNumber).toBe(2);
  });

  it('scales crate quantities gently with player level', () => {
    const lv1Crates = buildHogwartsExpressCrates(1, 3);
    const lv25Crates = buildHogwartsExpressCrates(25, 3);
    expect(lv1Crates).toHaveLength(3);
    expect(lv25Crates).toHaveLength(3);
    expect(lv25Crates[0].qty).toBeGreaterThanOrEqual(lv1Crates[0].qty);
  });

  it('loadExpressCrate consumes Barn items, pays Sickle/XP/Feast and blocks shortage or double load', () => {
    const sim = createTestSim(8);
    const t0 = 1_795_100_000_000;
    const exp = ensureHogwartsExpressState(sim, t0);
    const c0 = exp.crates[0];

    // Clear barn for c0 first -> should fail cleanly
    sim.consumeFarmItemFromBarn(c0.itemId, sim.getFarmItemCount(c0.itemId));
    const lack = loadExpressCrate(sim, 0, t0);
    expect(lack.ok).toBe(false);

    // Stock exact qty -> should succeed
    sim.addFarmItemToBarn(c0.itemId, c0.qty);
    const beforeSickle = sim.state.galleons;
    const beforeFeast = sim.ensureHarvestFeast().points;

    const res = loadExpressCrate(sim, 0, t0);
    expect(res.ok).toBe(true);
    expect(sim.getFarmItemCount(c0.itemId)).toBe(0);
    expect(sim.state.galleons).toBe(beforeSickle + c0.rewardSickle);
    expect(sim.ensureHarvestFeast().points).toBe(beforeFeast + c0.rewardFeastPoints);
    expect(exp.crates[0].loaded).toBe(true);

    // Double load blocked
    expect(loadExpressCrate(sim, 0, t0).ok).toBe(false);
  });

  it('supports max 1 neighbor help request per train and fulfills crate co-op', () => {
    const sim = createTestSim(8);
    const t0 = 1_795_200_000_000;
    const exp = ensureHogwartsExpressState(sim, t0);

    // Cannot fulfill unrequested crate
    expect(fulfillExpressHelpFromNeighbor(sim, 1, 'Neville Longbottom', t0).ok).toBe(false);

    // Request help on crate 1 -> ok
    expect(requestExpressCrateHelp(sim, 1, t0).ok).toBe(true);
    expect(exp.crates[1].helpRequested).toBe(true);

    // Second help request on same train -> blocked (max 1)
    expect(requestExpressCrateHelp(sim, 2, t0).ok).toBe(false);

    // Neighbor fulfills crate 1
    const helpRes = fulfillExpressHelpFromNeighbor(sim, 1, 'Luna Lovegood', t0);
    expect(helpRes.ok).toBe(true);
    expect(exp.crates[1].loaded).toBe(true);
    expect(exp.crates[1].helpFulfilled).toBe(true);
    expect(exp.crates[1].helperName).toBe('Luna Lovegood');
  });

  it('dispatchHogwartsExpress awards Hogsmeade Treasure Chest and enters 4h restocking', () => {
    const sim = createTestSim(12);
    const t0 = 1_795_300_000_000;
    const exp = ensureHogwartsExpressState(sim, t0);

    // Cannot dispatch before all 3 crates loaded
    expect(dispatchHogwartsExpress(sim, t0).ok).toBe(false);

    // Load all 3 crates
    for (let i = 0; i < 3; i++) {
      const c = exp.crates[i];
      sim.addFarmItemToBarn(c.itemId, c.qty);
      expect(loadExpressCrate(sim, i, t0).ok).toBe(true);
    }

    const preview = getHogwartsExpressTreasurePreview(sim.state.level, exp.trainNumber);
    const beforeStars = sim.state.match3.stars;
    const beforeSickle = sim.state.galleons;
    const beforeShopRev = sim.state.finance.shopRevenue;
    const beforeDew = sim.state.morningDewPhials ?? 0;
    const beforeCompost = sim.state.herbalCompost ?? 0;

    const disp = dispatchHogwartsExpress(sim, t0 + 1000);
    expect(disp.ok).toBe(true);
    expect(disp.trainsDispatched).toBe(1);
    expect(disp.rewardStars).toBe(preview.rewardStars);
    expect(disp.rewardSickle).toBe(preview.rewardSickle);
    // recordFarmScoreAction('cargo_depart') may also grant a Mốc Vụ Mùa milestone bonus (+1 star / +25 Sickle)
    expect(sim.state.match3.stars).toBeGreaterThanOrEqual(beforeStars + preview.rewardStars);
    expect(sim.state.galleons).toBeGreaterThanOrEqual(beforeSickle + preview.rewardSickle);
    expect(sim.state.finance.shopRevenue).toBe(beforeShopRev + preview.rewardSickle);
    if (preview.supplyKind === 'morning_dew') {
      expect(sim.state.morningDewPhials).toBe(beforeDew + preview.supplyQty);
    } else {
      expect(sim.state.herbalCompost).toBe(beforeCompost + preview.supplyQty);
    }

    // Train immediately enters 4h restocking phase
    expect(exp.phase).toBe('restocking');
    expect(exp.phaseEndsAt).toBe(t0 + 1000 + EXPRESS_RESTOCK_DURATION_MS);

    // Early recall consumes 2 Time Sand and brings Train #2 immediately
    const beforeSand = sim.state.timeSand;
    const early = callHogwartsExpressEarly(sim, t0 + 5000);
    expect(early.ok).toBe(true);
    expect(early.trainNumber).toBe(2);
    expect(sim.state.timeSand).toBe(beforeSand - EXPRESS_EARLY_CALL_SAND_COST);
    expect(exp.phase).toBe('docked');
  });

  it('migrates corrupt hogwartsExpress state safely', () => {
    const sim = createTestSim(5);
    const ext = sim.state as GameStateWithHogwartsExpress;
    ext.hogwartsExpress = {
      trainNumber: -5,
      phase: 'docked',
      phaseStartedAt: Number.NaN,
      phaseEndsAt: -1,
      crates: [],
      trainsDispatched: -3,
      cratesLoadedTotal: Number.NaN,
      helpRequestsUsedThisTrain: 99,
    };
    const sanitized = sanitizeHogwartsExpressState(ext.hogwartsExpress, 5, 1_795_400_000_000);
    expect(sanitized.trainNumber).toBe(1);
    expect(sanitized.crates).toHaveLength(3);
    expect(sanitized.trainsDispatched).toBe(0);
    expect(sanitized.helpRequestsUsedThisTrain).toBeLessThanOrEqual(1);
  });
});

// ============================================================================
// 3. TRỢ LÝ GIA TINH DOBBY
// ============================================================================

describe('Trợ Lý Gia Tinh Dobby (dobbyHelperEngine)', () => {
  it('hires Dobby for 6h (180 Sickle), 12h (320 Sickle), or free 6h via specialty pie/stew', () => {
    const sim = createTestSim(6);
    const t0 = 1_795_500_000_000;

    // 6h Sickle hire
    const before1 = sim.state.galleons;
    const h1 = hireDobbyHelper(sim, '6h_sickle', { nowMs: t0 });
    expect(h1.ok).toBe(true);
    expect(sim.state.galleons).toBe(before1 - DOBBY_HIRE_6H_SICKLE);
    expect(h1.expiresAt).toBe(t0 + DOBBY_HIRE_6H_MS);
    expect(isDobbyHelperActive(sim, t0 + 1000)).toBe(true);

    // 12h Sickle hire stacks cleanly
    const before2 = sim.state.galleons;
    const h2 = hireDobbyHelper(sim, '12h_sickle', { nowMs: t0 });
    expect(h2.ok).toBe(true);
    expect(sim.state.galleons).toBe(before2 - DOBBY_HIRE_12H_SICKLE);
    expect(h2.expiresAt).toBe(t0 + DOBBY_HIRE_6H_MS + DOBBY_HIRE_12H_MS);

    // Free 6h meal pass requires specialty pie/stew in Barn
    const barn = sim.ensureFarmBarn();
    barn.goods.pumpkin_pie = 0;
    barn.goods.cinnamon_apple_pie = 0;
    barn.goods.cream_mushroom_soup = 0;
    expect(hireDobbyHelper(sim, '6h_meal', { nowMs: t0 }).ok).toBe(false);

    barn.goods.pumpkin_pie = 1;
    const before3 = sim.state.galleons;
    const h3 = hireDobbyHelper(sim, '6h_meal', { mealGoodId: 'pumpkin_pie', nowMs: t0 });
    expect(h3.ok).toBe(true);
    expect(sim.state.galleons).toBe(before3); // 0 Sickle spent
    expect(barn.goods.pumpkin_pie).toBe(0);
    expect(h3.expiresAt).toBeLessThanOrEqual(t0 + DOBBY_MAX_STACK_DURATION_MS);
  });

  it('auto-waters growing plots (-25% Aguamenti), feeds pastures, and harvests ready items into basket', () => {
    const sim = createTestSim(8);
    const t0 = 1_795_600_000_000;

    // Replace buildings with controlled farmland + pasture test fixtures
    const growingRemainMs = 100_000;
    const growingPlot = makeBuilding('plot_grow', 'farmland_plot', 16, 16, {
      cropId: 'ottery_wheat',
      cropPlantedAt: t0 - 10_000,
      cropReadyAt: t0 + growingRemainMs,
      cropWateredBoost: false,
    });
    const readyPlot = makeBuilding('plot_ready', 'farmland_plot', 18, 16, {
      cropId: 'honey_carrot',
      cropPlantedAt: t0 - 50_000,
      cropReadyAt: t0 - 1000,
      cropWateredBoost: true,
    });
    const growingPasture = makeBuilding('past_grow', 'burrow_animal_pasture', 20, 16, {
      pastureAnimalId: 'burrow_hen',
      pastureStockedAt: t0 - 10_000,
      pastureReadyAt: t0 + 200_000,
      pastureFedBoost: false,
    });
    const readyPasture = makeBuilding('past_ready', 'burrow_animal_pasture', 22, 16, {
      pastureAnimalId: 'ottery_sheep',
      pastureStockedAt: t0 - 50_000,
      pastureReadyAt: t0 - 500,
      pastureFedBoost: true,
    });
    sim.state.buildings = [growingPlot, readyPlot, growingPasture, readyPasture];

    // Inactive Dobby does nothing
    const idleTick = tickDobbyHelper(sim, t0);
    expect(idleTick.active).toBe(false);
    expect(growingPlot.cropWateredBoost).toBe(false);

    // Activate Dobby (hireDobbyHelper immediately runs an initial sweep!)
    const hire = hireDobbyHelper(sim, '6h_sickle', { nowMs: t0 });
    expect(hire.ok).toBe(true);

    // Growing plot watered (-25%)
    expect(growingPlot.cropWateredBoost).toBe(true);
    expect(growingPlot.cropReadyAt).toBe(t0 + Math.round(growingRemainMs * (1 - DOBBY_AGUAMENTI_REDUCTION_RATIO)));

    // Growing pasture fed (-35%)
    expect(growingPasture.pastureFedBoost).toBe(true);
    expect(growingPasture.pastureReadyAt!).toBeLessThan(t0 + 200_000);

    // Ready plot cleared & collected into Dobby basket
    expect(readyPlot.cropId).toBeUndefined();
    const dobby = ensureDobbyHelperState(sim);
    expect(dobby.basket.honey_carrot).toBe(FARM_CROPS.honey_carrot.yieldQty);

    // Ready pasture collected into Dobby basket & cycle automatically restarted
    expect(dobby.basket.creamy_dairy_milk).toBe(1);
    expect(readyPasture.pastureReadyAt!).toBeGreaterThan(t0);
  });

  it('caps Dobby basket strictly at 24 items and preserves unmoved items if Barn fills during claim', () => {
    const sim = createTestSim(8);
    const t0 = 1_795_700_000_000;

    // Create 15 ready plots (15 * 2 = 30 items > 24 capacity)
    const plots: PlacedBuilding[] = [];
    for (let i = 0; i < 15; i++) {
      plots.push(
        makeBuilding(`p_${i}`, 'farmland_plot', 10 + (i % 5) * 2, 10 + Math.floor(i / 5) * 2, {
          cropId: 'ottery_wheat',
          cropPlantedAt: t0 - 60_000,
          cropReadyAt: t0 - 1000,
        })
      );
    }
    sim.state.buildings = plots;

    hireDobbyHelper(sim, '6h_sickle', { nowMs: t0 });
    const dobby = ensureDobbyHelperState(sim);
    expect(getDobbyBasketCount(dobby)).toBe(DOBBY_BASKET_CAPACITY);

    // Set Barn capacity so only 10 slots remain free
    const barn = sim.ensureFarmBarn();
    const usedNow = sim.getBarnTotalUsed();
    barn.capacity = usedNow + 10;

    const partialClaim = claimDobbyBasket(sim);
    expect(partialClaim.ok).toBe(true);
    expect(partialClaim.movedCount).toBe(10);
    expect(partialClaim.remainingInBasket).toBe(DOBBY_BASKET_CAPACITY - 10);
    expect(getDobbyBasketCount(dobby)).toBe(14);

    // Expand Barn and claim remaining 14 safely
    barn.capacity += 50;
    const finalClaim = claimDobbyBasket(sim);
    expect(finalClaim.ok).toBe(true);
    expect(finalClaim.movedCount).toBe(14);
    expect(finalClaim.remainingInBasket).toBe(0);
    expect(getDobbyBasketCount(dobby)).toBe(0);
  });

  it('sanitizes corrupt dobbyHelper state and clamps basket to 24', () => {
    const sim = createTestSim(4);
    const ext = sim.state as GameStateWithDobbyHelper;
    ext.dobbyHelper = {
      expiresAt: -999,
      lastTickAt: Number.NaN,
      basket: {
        ottery_wheat: 99,
        ['fake_crop' as FarmCropId]: 50,
      },
      pendingSickle: -10,
      totalPlotsWatered: Number.NaN,
      totalPasturesTended: -2,
      totalItemsCollected: -1,
      totalHires: -1,
      lastActionVi: '',
    };
    const clean = sanitizeDobbyHelperState(ext.dobbyHelper);
    expect(clean.expiresAt).toBe(0);
    expect(getDobbyBasketCount(clean)).toBe(DOBBY_BASKET_CAPACITY);
    expect(clean.pendingSickle).toBe(0);
    expect(clean.lastActionVi.length).toBeGreaterThan(5);
  });
});

// ============================================================================
// 4. BẾN CÂU CÁ SÔNG OTTERY
// ============================================================================

describe('Bến Câu Cá Sông Ottery (riverFishingEngine)', () => {
  it('defines all 24 canonical wizarding river, lotus lake & Cornish sea catches with exact Vietnamese names', () => {
    expect(RIVER_FISH_SPECIES).toHaveLength(24);
    const names = RIVER_FISH_SPECIES.map((s) => s.nameVi);
    expect(names).toEqual(
      expect.arrayContaining([
        'Plimpy Bóng Bẩy',
        'Cá Chép Vàng Ottery',
        'Mực Khổng Lồ Con',
        'Cá Rô Ánh Trăng',
        'Ngọc Trai Grindylow',
        'Lươn Bạc Sông Sương',
        'Vỏ Cua Lửa',
        'Vảy Kelpie',
      ])
    );
  });

  it('crafts all 3 tiers of magic bait consuming Barn crops and Sickle', () => {
    const sim = createTestSim(6);
    const rf = ensureRiverFishingState(sim);
    expect(rf.baits.wheat_bait).toBe(2); // Starter baits

    // Stock crops for all 3 bait tiers
    sim.addFarmItemToBarn('ottery_wheat', 10);
    sim.addFarmItemToBarn('honey_carrot', 10);
    sim.addFarmItemToBarn('garden_pumpkin', 10);
    sim.addFarmItemToBarn('meadow_daisy', 10);
    sim.addFarmItemToBarn('burrow_apple', 10);

    const beforeSickle = sim.state.galleons;
    const r1 = craftFishingBait(sim, 'wheat_bait', 1);
    const r2 = craftFishingBait(sim, 'herbal_bait', 1);
    const r3 = craftFishingBait(sim, 'starlight_bait', 1);

    expect(r1.ok).toBe(true);
    expect(r2.ok).toBe(true);
    expect(r3.ok).toBe(true);
    expect(rf.baits.wheat_bait).toBe(2 + FISHING_BAIT_RECIPES.wheat_bait.yieldQty);
    expect(rf.baits.herbal_bait).toBe(FISHING_BAIT_RECIPES.herbal_bait.yieldQty);
    expect(rf.baits.starlight_bait).toBe(FISHING_BAIT_RECIPES.starlight_bait.yieldQty);

    const expectedSpent =
      FISHING_BAIT_RECIPES.wheat_bait.costSickle +
      FISHING_BAIT_RECIPES.herbal_bait.costSickle +
      FISHING_BAIT_RECIPES.starlight_bait.costSickle;
    expect(sim.state.galleons).toBe(beforeSickle - expectedSpent);

    // Fails cleanly when crops missing
    sim.consumeFarmItemFromBarn('burrow_apple', sim.getFarmItemCount('burrow_apple'));
    expect(craftFishingBait(sim, 'starlight_bait', 1).ok).toBe(false);
  });

  it('runs deterministic cast -> nibble -> timed reel-in flow with perfect catch, miss, and escape', () => {
    const sim = createTestSim(8);
    const rf = ensureRiverFishingState(sim);
    rf.baits.herbal_bait = 5;
    const t0 = 1_795_800_000_000;

    // 1. Cast -> early reel misses cleanly
    const cast1 = castFishingLine(sim, 'herbal_bait', t0, 12345);
    expect(cast1.ok).toBe(true);
    expect(cast1.session?.phase).toBe('casting');
    expect(rf.baits.herbal_bait).toBe(4);

    const earlyReel = reelInFishingLine(sim, { nowMs: t0 + 200 });
    expect(earlyReel.caught).toBe(false);
    expect(rf.activeSession).toBeNull();

    // 2. Cast -> advance to nibbling -> tension triangle wave oscillates 0..100 -> bullseye reel succeeds!
    const cast2 = castFishingLine(sim, 'herbal_bait', t0 + 10_000, 777);
    expect(cast2.ok).toBe(true);
    const sess2 = cast2.session!;
    const adv = advanceFishingSession(sim, sess2.nibbleAtMs + 100);
    expect(adv.phase).toBe('nibbling');

    const tPos = computeTensionBarPosition(sess2, sess2.nibbleAtMs + 500);
    expect(tPos).toBeGreaterThanOrEqual(0);
    expect(tPos).toBeLessThanOrEqual(100);

    const bullseye = (sess2.sweetZoneStart + sess2.sweetZoneEnd) / 2;
    const beforeSickle = sim.state.galleons;
    const catchRes = reelInFishingLine(sim, {
      nowMs: sess2.nibbleAtMs + 400,
      tensionOverride: bullseye,
    });
    expect(catchRes.ok).toBe(true);
    expect(catchRes.caught).toBe(true);
    expect(catchRes.perfect).toBe(true);
    expect(catchRes.record?.isNewSpecies).toBe(true);
    expect(catchRes.record?.weightKg).toBeGreaterThan(0);
    expect(sim.state.galleons).toBeGreaterThan(beforeSickle);
    expect(getFishingAlmanacProgress(sim).discoveredCount).toBe(1);

    // 3. Cast -> miss outside sweet zone gives consolation XP
    const cast3 = castFishingLine(sim, 'herbal_bait', t0 + 30_000, 999);
    const sess3 = cast3.session!;
    const outsideTension = sess3.sweetZoneStart > 5 ? 0 : 100;
    const missRes = reelInFishingLine(sim, {
      nowMs: sess3.nibbleAtMs + 200,
      tensionOverride: outsideTension,
    });
    expect(missRes.ok).toBe(true);
    expect(missRes.caught).toBe(false);

    // 4. Cast -> timeout expires cleanly to escaped
    const cast4 = castFishingLine(sim, 'herbal_bait', t0 + 60_000, 555);
    const sess4 = cast4.session!;
    const esc = advanceFishingSession(sim, sess4.biteExpiresAtMs + 100);
    expect(esc.phase).toBe('escaped');
    expect(rf.activeSession).toBeNull();
  });

  it('weights rare catches by bait tier and unlocks Fish Almanac milestones at 4/8 and 8/8', () => {
    // Wheat bait never rolls kelpie_scale; starlight bait can roll kelpie_scale & fire_crab_shell
    const wheatSpecies = new Set<string>();
    const starlightSpecies = new Set<string>();
    for (let s = 1; s <= 400; s++) {
      wheatSpecies.add(rollRiverFishSpecies('wheat_bait', s).id);
      starlightSpecies.add(rollRiverFishSpecies('starlight_bait', s).id);
    }
    expect(wheatSpecies.has('kelpie_scale')).toBe(false);
    expect(starlightSpecies.has('kelpie_scale')).toBe(true);
    expect(starlightSpecies.has('fire_crab_shell')).toBe(true);

    // Almanac milestone claiming
    const sim = createTestSim(10);
    const rf = ensureRiverFishingState(sim);
    expect(claimFishingAlmanacMilestone(sim, 4).ok).toBe(false);

    // Discover 4 species
    for (const sp of RIVER_FISH_SPECIES.slice(0, 4)) {
      rf.almanac[sp.id] = { caughtCount: 1, maxWeightKg: 2.0, firstCaughtAt: 1000, lastCaughtAt: 1000 };
    }
    const starsBefore = sim.state.match3.stars;
    expect(claimFishingAlmanacMilestone(sim, 4).ok).toBe(true);
    expect(sim.state.match3.stars).toBe(starsBefore + 1);
    expect(claimFishingAlmanacMilestone(sim, 4).ok).toBe(false); // no double claim
    expect(claimFishingAlmanacMilestone(sim, 8).ok).toBe(false);

    // Discover all 8 species
    for (const sp of RIVER_FISH_SPECIES) {
      rf.almanac[sp.id] = { caughtCount: 1, maxWeightKg: 4.5, firstCaughtAt: 1000, lastCaughtAt: 1000 };
    }
    const sandBefore = sim.state.timeSand;
    expect(claimFishingAlmanacMilestone(sim, 8).ok).toBe(true);
    expect(sim.state.timeSand).toBe(sandBefore + 3);
    expect(getFishingAlmanacProgress(sim).completionPct).toBe(100);
  });

  it('migrates corrupt riverFishing state safely and clears stale activeSession', () => {
    const sim = createTestSim(5);
    const ext = sim.state as GameStateWithRiverFishing;
    ext.riverFishing = {
      baits: { wheat_bait: -5, herbal_bait: Number.NaN, starlight_bait: 99999 },
      almanac: {
        plimpy_glossy: { caughtCount: 2, maxWeightKg: 1.5, firstCaughtAt: 1, lastCaughtAt: 2 },
      },
      claimedAlmanacMilestones: [4, 4, 99],
      totalCasts: -1,
      totalCatches: Number.NaN,
      perfectCatches: -3,
      activeSession: {
        phase: 'nibbling',
        baitId: 'wheat_bait',
        castAtMs: 1,
        nibbleAtMs: 2,
        biteExpiresAtMs: 3,
        hookedSpeciesId: 'plimpy_glossy',
        sweetZoneStart: 20,
        sweetZoneEnd: 50,
        barSpeedPerSec: 60,
        rollSeed: 1,
      },
      lastCatch: null,
    };
    const clean = sanitizeRiverFishingState(ext.riverFishing);
    expect(clean.baits.wheat_bait).toBe(0);
    expect(clean.baits.herbal_bait).toBe(0);
    expect(clean.baits.starlight_bait).toBe(999);
    expect(clean.claimedAlmanacMilestones).toEqual([4]);
    expect(clean.activeSession).toBeNull();
  });
});

// ============================================================================
// 5. VISITING GUARDS, MODAL HTML SMOKE TESTS & HPVN GUARDRAILS
// ============================================================================

describe('Cross-System Safety Guards & UI Modal Smoke Tests', () => {
  it('blocks home-only mutations safely while visiting a neighbor farm', () => {
    const sim = createTestSim(10);
    const t0 = 1_795_900_000_000;
    sim.activeVisitNeighborId = 'hagrid_valley';
    sim.homeStateWhileVisiting = sim.state;

    expect(claimDailyProphetCrossQuest(sim, t0).ok).toBe(false);
    expect(loadExpressCrate(sim, 0, t0).ok).toBe(false);
    expect(requestExpressCrateHelp(sim, 0, t0).ok).toBe(false);
    expect(dispatchHogwartsExpress(sim, t0).ok).toBe(false);
    expect(hireDobbyHelper(sim, '6h_sickle', { nowMs: t0 }).ok).toBe(false);
    expect(claimDobbyBasket(sim).ok).toBe(false);
    expect(craftFishingBait(sim, 'wheat_bait', 1).ok).toBe(false);
    expect(castFishingLine(sim, 'wheat_bait', t0).ok).toBe(false);
  });

  it('catches up cleanly after multi-day offline absence on Hogwarts Express schedule', () => {
    const sim = createTestSim(10);
    const t0 = 1_795_910_000_000;
    const exp = ensureHogwartsExpressState(sim, t0);
    expect(exp.trainNumber).toBe(1);

    // Jump 14 days ahead
    const tLater = t0 + 14 * 86_400_000;
    const tick = tickHogwartsExpress(sim, tLater, true);
    expect(tick.transitioned).toBe(true);
    expect(tick.phase).toBe('docked');
    expect(exp.trainNumber).toBeGreaterThan(1);
    expect(exp.phaseEndsAt).toBeGreaterThan(tLater);
    expect(exp.crates).toHaveLength(3);
  });

  it('renders clean HTML for all 4 modal panels with zero throws and valid WebP asset URLs', () => {
    const sim = createTestSim(10);
    const fakeHud = { sim } as unknown as GameHUD;
    const now = Date.UTC(2026, 10, 29, 8, 0, 0);

    const html1 = renderDailyProphetHtml(fakeHud, now);
    const html2 = renderHogwartsExpressHtml(fakeHud, now);
    const html3 = renderDobbyHelperHtml(fakeHud, now);
    const html4 = renderRiverFishingHtml(fakeHud, 'wheat_bait', now);

    expect(html1).toContain('NHẬT BÁO TIÊN TRI');
    expect(html1).toContain('Món Hót Trong Ngày');
    expect(html2).toContain('Tàu Hỏa Tốc Hogwarts Express');
    expect(html2).toContain('Rương Bảo Vật Hogsmeade');
    expect(html3).toContain('Trợ Lý Gia Tinh Dobby');
    expect(html3).toContain('Giỏ Thu Hoạch Của Dobby');
    expect(html4).toContain('Đại Bến Câu Ao · Hồ Sen · Biển Cornish');
    expect(html4).toContain('Mồi Lúa Mạch');

    const combined = [html1, html2, html3, html4].join('\n');
    expect(combined).toContain('/game/trang-trai-hang-soc/sprites/');
    expect(combined).not.toMatch(/font-weight\s*:\s*900/);
    expect(combined).not.toMatch(/font-size\s*:\s*\d+\.5px/);
  });

  it('enforces all HPVN wording, storage, font, CSS token, and WebP sprite invariants', async () => {
    const { fs, path, root } = await loadNodeHelpers();

    const engineAndUiFiles = [
      'src/sim/dailyProphetEngine.ts',
      'src/sim/hogwartsExpressEngine.ts',
      'src/sim/dobbyHelperEngine.ts',
      'src/sim/riverFishingEngine.ts',
      'src/ui/dailyProphetModal.ts',
      'src/ui/hogwartsExpressModal.ts',
      'src/ui/dobbyHelperModal.ts',
      'src/ui/riverFishingModal.ts',
    ];
    const cssFile = 'src/styles/megaSystems.css';

    const allSource = [...engineAndUiFiles, cssFile]
      .map((rel) => fs.readFileSync(path.join(root, rel), 'utf8'))
      .join('\n');

    // No forbidden APIs, storage, external URLs, serif fonts, or banned HPVN terms
    expect(allSource).not.toMatch(/localStorage|sessionStorage|indexedDB/);
    expect(allSource).not.toMatch(/https?:\/\/(?!www\.w3\.org)/);
    expect(allSource).not.toMatch(/\/api\/|sendBeacon|serviceWorker/);
    expect(allSource).not.toMatch(/Playfair|Georgia|Times New Roman|(?<!sans-)\bserif\b/);
    expect(allSource).not.toMatch(/Galleon/);
    expect(allSource).not.toMatch(/(\d|\}) ?G(?![\p{L}\p{N}_])|🪙 Vàng|>G<\/(text|span)>/u);
    expect(allSource).not.toMatch(/Puffskein|[Tt]ất [Ll]en/);
    expect(allSource).not.toMatch(/housePoints\b|houseCupMilestoneTier|weeklyHouseCupServerStandings/);
    expect(allSource).not.toMatch(/(?<![\w/.-])\/(sprites|paintings|audio|fonts|icons)\//);
    expect(allSource).not.toMatch(/\/(sprites|paintings)\/[^'"`)\s]*\.(png|jpe?g)/);

    // No inline font-weight: 900 or fractional .5px font-size in UI files
    const uiSource = engineAndUiFiles
      .filter((f) => f.startsWith('src/ui/'))
      .map((rel) => fs.readFileSync(path.join(root, rel), 'utf8'))
      .join('\n');
    expect(uiSource).not.toMatch(/font-weight\s*:\s*900/);
    expect(uiSource).not.toMatch(/font-size\s*:\s*\d+\.5px/);

    // CSS file must use :root CSS variables only — zero hardcoded hex or rgb/rgba color literals
    const cssSource = fs.readFileSync(path.join(root, cssFile), 'utf8');
    expect(cssSource).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
    expect(cssSource).not.toMatch(/\brgba?\(/);

    // Every referenced WebP sprite path (literal or via SPRITE_BASE) must exist in public/sprites/
    const spriteMatches = allSource.matchAll(
      /(?:\/game\/trang-trai-hang-soc\/sprites\/|\$\{SPRITE_BASE\})([a-z0-9_-]+\.webp)/g
    );
    const checked = new Set<string>();
    for (const m of spriteMatches) {
      const filename = m[1];
      checked.add(filename);
      const fullPath = path.join(root, 'public/sprites', filename);
      expect(fs.existsSync(fullPath), `Missing sprite: ${filename}`).toBe(true);
    }
    expect(checked.size).toBeGreaterThanOrEqual(15);
  });
});
