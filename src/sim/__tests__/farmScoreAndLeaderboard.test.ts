import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getCatalogItem } from '../../data/catalog';
import { MagicalAudio } from '../../engine/audio';
import { extractFarmProgressSyncPayload } from '../../hpvn/bridge';
import { evaluateAllianceWeeklyRewardEligibility } from '../../hpvn/exchange';
import {
  applyHouseCup,
  computeDisciplineBracketTotals,
  computeF2AllianceStandingsFromDisciplines,
  computeF2HouseTotals,
  getHouseCupWeeklyCycle,
  getWeeklyHouseAlliances,
  HOUSE_CUP_ALL_DISCIPLINE_ORDER,
  houseCupDisciplineSummaries,
  resetHouseCupViewForTest,
} from '../../hpvn/houseCup';
import type { HouseName } from '../../types/game';
import {
  computeCropHarvestFarmXp,
  computeDerbyTaskFarmXp,
  computeFishingCatchFarmXp,
  computeGrowGardenTrophyFarmXp,
  computeMineOreFarmXp,
  computeShippingBinFarmXp,
  FARM_MILESTONE_BANDS,
  getFarmMilestoneXpRequired,
  GODDESS_SEED_MAKER_DAILY_FARM_XP_CAP,
  MINE_ORE_DAILY_FARM_XP_CAP,
  SHIPPING_BIN_DAILY_FARM_XP_CAP,
} from '../farmScoreEngine';
import { ensureGrowGardenState } from '../growGardenEngine';
import {
  claimVillagerHeartEvent,
  depositToShippingBin,
  ensureHarvestMoonState,
  enterHarvestContest,
  mineRockTile,
  offerToLotusGoddessPond,
  settleShippingBin,
  upgradeFarmTool,
  useSeedMaker,
} from '../harvestMoonEngine';
import { ensureRetentionState } from '../retentionAndNarrative';
import {
  castFishingLine,
  collectBeachcombSpot,
  collectCrabPot,
  deployCrabPot,
  ensureBeachcombSpots,
  ensureRiverFishingState,
  reelInFishingLine,
} from '../riverFishingEngine';
import {
  ALL_LEADERBOARD_GAMES,
  buildAllPersonalRecordsSummary,
  clearCachedCloudLeaderboards,
  isScoredLeaderboardGame,
  LEADERBOARD_GAME_META,
  SCORED_LEADERBOARD_GAMES,
  setCachedCloudLeaderboardEntries,
  setCachedCloudOverallLeaderboardEntries,
} from '../minigameLeaderboard';
import { ParkSimulation } from '../simulation';
import { migrateLoadedState } from '../simulationData';

const storageMap = new Map<string, string>();
vi.stubGlobal('localStorage', {
  getItem: (key: string) => storageMap.get(key) ?? null,
  setItem: (key: string, val: string) => storageMap.set(key, String(val)),
  removeItem: (key: string) => storageMap.delete(key),
  clear: () => storageMap.clear(),
});

function createFarmSim(): ParkSimulation {
  const sim = new ParkSimulation(new MagicalAudio());
  sim.state.sandboxMode = false;
  sim.state.galleons = 2000;
  sim.state.timeSand = 5;
  return sim;
}

describe('Unified Farm Scoring System (Mốc Vụ Mùa — Môn #7 like the 6 Minigames)', () => {
  beforeEach(() => {
    storageMap.clear();
    clearCachedCloudLeaderboards();
    resetHouseCupViewForTest();
  });

  afterEach(() => {
    resetHouseCupViewForTest();
  });

  it('registers farm as a scored discipline across Leaderboard (9 tabs), 7-discipline House Cup, and 200k Alliance Reward slots', () => {
    expect(SCORED_LEADERBOARD_GAMES).toEqual([
      'match3',
      'caro',
      'sudoku',
      'chess',
      'blocks',
      'jigsaw',
      'block_blast',
      'pvz',
      'bubble_shooter',
      'farm',
    ]);
    expect(ALL_LEADERBOARD_GAMES).toEqual(SCORED_LEADERBOARD_GAMES);
    expect(isScoredLeaderboardGame('farm')).toBe(true);
    expect(LEADERBOARD_GAME_META.farm.tabVi).toBe('Nông Trại');
    expect(HOUSE_CUP_ALL_DISCIPLINE_ORDER).toHaveLength(10);
    expect(HOUSE_CUP_ALL_DISCIPLINE_ORDER[6]).toBe('block_blast');
    expect(HOUSE_CUP_ALL_DISCIPLINE_ORDER[7]).toBe('pvz');
    expect(HOUSE_CUP_ALL_DISCIPLINE_ORDER[8]).toBe('bubble_shooter');
    expect(HOUSE_CUP_ALL_DISCIPLINE_ORDER[9]).toBe('farm');

    // 5+ farm milestones qualify for the 200,000 Galleons Alliance #1 pool just like 5+ minigame plays
    const eligBefore = evaluateAllianceWeeklyRewardEligibility({ farm: 4 });
    expect(eligBefore.qualified).toBe(false);
    expect(eligBefore.bestDiscipline).toBe('farm');
    expect(eligBefore.remainingGames).toBe(1);

    const eligAfter = evaluateAllianceWeeklyRewardEligibility({ farm: 5 });
    expect(eligAfter.qualified).toBe(true);
    expect(eligAfter.bestDiscipline).toBe('farm');
    expect(eligAfter.bestPlays).toBe(5);
  });

  it('matches 4-band XP curve with Cách A difficulty bands (20/25/30/35 pts/milestone) and awards XP automatically from real farm actions', () => {
    expect(FARM_MILESTONE_BANDS).toHaveLength(4);
    expect(getFarmMilestoneXpRequired(1)).toBe(80);
    expect(getFarmMilestoneXpRequired(15)).toBe(80);
    expect(getFarmMilestoneXpRequired(16)).toBe(110);
    expect(getFarmMilestoneXpRequired(41)).toBe(145);
    expect(getFarmMilestoneXpRequired(81)).toBe(185);
    expect(computeCropHarvestFarmXp(45, false)).toBe(5);
    expect(computeCropHarvestFarmXp(180, false)).toBe(7);
    expect(computeCropHarvestFarmXp(600, false)).toBe(10);
    expect(computeCropHarvestFarmXp(3600, true)).toBe(16);
    expect(computeDerbyTaskFarmXp(300)).toBe(105);

    const sim = createFarmSim();
    const now = Date.now();

    // 1. Water & harvest a crop plot -> automatic farm XP without needing Derby
    const plot = sim.state.buildings.find((b) => getCatalogItem(b.itemId)?.isFarmlandPlot)!;
    plot.constructEndsAt = 0;
    plot.cropId = 'ottery_wheat';
    plot.cropPlantedAt = now - 20_000;
    plot.cropReadyAt = now + 25_000;
    plot.cropWateredBoost = false;
    expect(sim.waterCropPlot(plot.uid).ok).toBe(true);
    expect(sim.getFarmScoreSummary(now).totalSeasonXp).toBe(3);

    plot.cropReadyAt = now - 1000;
    expect(sim.harvestCropPlot(plot.uid).ok).toBe(true);
    expect(sim.getFarmScoreSummary(now).totalSeasonXp).toBe(10); // 3 (water) + 7 (ottery_wheat 120s)

    // 2. Fulfill Owl Order -> +26 XP (or +36 for Feast Marquee)
    const barn = sim.ensureFarmBarn();
    const order = barn.owlOrders[0];
    for (const req of order.requirements) {
      sim.addFarmItemToBarn(req.itemId, req.qty + 2);
    }
    const beforeOwlXp = sim.getFarmScoreSummary().totalSeasonXp;
    expect(sim.fulfillFarmOwlOrder(order.id).ok).toBe(true);
    const afterOwlXp = sim.getFarmScoreSummary().totalSeasonXp;
    expect(afterOwlXp - beforeOwlXp).toBeGreaterThanOrEqual(26);

    // 3. Sell to Gate Visitor -> +12 XP
    const visitors = sim.getFarmVisitors(now);
    sim.addFarmItemToBarn(visitors[0].itemId, visitors[0].qty + 2);
    const beforeVisXp = sim.getFarmScoreSummary().totalSeasonXp;
    expect(sim.acceptFarmVisitorOffer(visitors[0].id, now).ok).toBe(true);
    expect(sim.getFarmScoreSummary().totalSeasonXp - beforeVisXp).toBe(12);

    // 4. Complete a Derby task -> huge synergy XP boost into Farm Milestones (rolls over >= 1 milestone!)
    const derby = sim.ensureWeeklyDerby(now);
    const hybrid = derby.boardTasks[6];
    expect(sim.acceptWeeklyDerbyTask(hybrid.id, now).ok).toBe(true);
    for (const o of derby.activeTask!.objectives) o.progress = o.target;
    const beforeDerbyMilestones = sim.getFarmScoreSummary(now).clearedMilestones;
    expect(sim.completeWeeklyDerbyActiveTask(now).ok).toBe(true);
    const afterDerby = sim.getFarmScoreSummary(now);
    expect(afterDerby.clearedMilestones).toBeGreaterThan(beforeDerbyMilestones);
    expect(afterDerby.weeklyMilestonesCleared).toBe(afterDerby.clearedMilestones);
    expect(afterDerby.weeklyWeightedScore).toBe(afterDerby.clearedMilestones * 20);
    expect(sim.state.minigamePlays?.farm).toBe(afterDerby.clearedMilestones);
  });

  it('scores weekly rankings, House Cup contribution (+100/+80/+65 at >=5 milestones), overall Top 3, and resets cleanly on new week', () => {
    const sim = createFarmSim();
    sim.lockPlayerHouse('Hufflepuff');
    const week1Ms = Date.UTC(2026, 10, 21, 10, 0, 0);
    const week2Ms = Date.UTC(2026, 10, 28, 10, 0, 0);
    const wk1 = getHouseCupWeeklyCycle(week1Ms).weekKey;
    const wk2 = getHouseCupWeeklyCycle(week2Ms).weekKey;
    expect(wk2).not.toBe(wk1);

    // Seed real cloud farm competitors on the same week
    setCachedCloudLeaderboardEntries(
      'farm',
      [
        {
          userId: 'farmer_rival_1',
          name: 'Neville Longbottom',
          parkName: 'Nhà Kính Thảo Dược',
          friendCode: 'HS-NEVL-01',
          avatarEmoji: '🌿',
          house: 'Gryffindor',
          weekKey: wk1,
          weeklyCleared: 4,
          weeklyScore: 80,
          bestStage: 22,
          primaryValue: 4,
          ratingScore: 80,
          totalWins: 4,
          bestStreak: 3,
          detailLabelVi: '4 mốc tuần',
          updatedAt: week1Ms,
        },
        {
          userId: 'farmer_rival_2',
          name: 'Molly Weasley',
          parkName: 'Bếp Hang Sóc',
          friendCode: 'HS-MOLL-02',
          avatarEmoji: '🥧',
          house: 'Gryffindor',
          weekKey: wk1,
          weeklyCleared: 6,
          weeklyScore: 145,
          bestStage: 35,
          primaryValue: 6,
          ratingScore: 145,
          totalWins: 6,
          bestStreak: 5,
          detailLabelVi: '6 mốc tuần',
          updatedAt: week1Ms,
        },
      ],
      wk1
    );

    setCachedCloudOverallLeaderboardEntries('farm', [
      {
        userId: 'farmer_rival_2',
        name: 'Molly Weasley',
        parkName: 'Bếp Hang Sóc',
        friendCode: 'HS-MOLL-02',
        avatarEmoji: '🥧',
        house: 'Gryffindor',
        bestStage: 35,
        primaryValue: 35,
        ratingScore: 35,
        totalWins: 35,
        bestStreak: 5,
        detailLabelVi: '35 mốc tích luỹ',
        updatedAt: week1Ms,
      },
    ]);

    // Earn 5 milestones (5 × 80 XP = 400 XP) -> 100 pts weekly, qualified (>=5), #2 behind Molly (145 pts) -> +80 đ Nhà!
    const sandBefore = sim.state.timeSand;
    for (let i = 0; i < 5; i++) {
      const out = sim.recordFarmScoreAction('owl_order', {
        pointsOverride: 80,
        nowMs: week1Ms + i * 1000,
        silentToast: true,
      });
      expect(out.milestonesClearedDelta).toBe(1);
    }
    expect(sim.state.timeSand).toBe(sandBefore + 1); // +1 Sand bonus on milestone #5

    const standing = sim.getMinigameLeaderboard('farm', 'valley');
    expect(standing.playerEntry.primaryValue).toBe(5);
    expect(standing.playerEntry.ratingScore).toBe(100);
    expect(standing.playerEntry.primaryDisplayVi).toBe('5 mốc tuần');
    expect(standing.playerRank).toBe(2);
    expect(standing.playerEntry.cupContributionPoints).toBe(80); // #2 among qualified (>=5)

    // Overall Top 3 & Personal Records include farm (Molly 35, Neville 22, Player 5)
    const overall = sim.getMinigameLeaderboard('farm', 'overall');
    expect(overall.entries.length).toBe(3);
    expect(overall.entries[0].primaryDisplayVi).toBe('35 mốc');
    expect(overall.entries[1].primaryDisplayVi).toBe('22 mốc');
    expect(overall.entries[2].primaryDisplayVi).toBe('5 mốc');

    const records = buildAllPersonalRecordsSummary(sim.state, undefined, week1Ms);
    const farmRow = records.find((r) => r.gameId === 'farm')!;
    expect(farmRow).toBeDefined();
    expect(farmRow.allTimeBestStage).toBe(5);
    expect(farmRow.allTimeStageDisplayVi).toContain('Mốc 5');

    // Week 2 rollover resets weekly counters to 0 while keeping all-time milestones = 5
    const wk2Summary = sim.getFarmScoreSummary(week2Ms);
    expect(wk2Summary.weekKey).toBe(wk2);
    expect(wk2Summary.clearedMilestones).toBe(5);
    expect(wk2Summary.weeklyMilestonesCleared).toBe(0);
    expect(wk2Summary.weeklyWeightedScore).toBe(0);
  });

  it('persists farmScore across save/load migration, extracts clamped farmProgress payload, and keeps backward compatibility with legacy derby cup replies', () => {
    const sim = createFarmSim();
    const now = Date.UTC(2026, 10, 21, 10, 0, 0);
    sim.recordFarmScoreAction('owl_order', { pointsOverride: 100, nowMs: now, silentToast: true });

    const serialized = JSON.stringify(sim.state);
    const syncPayload = extractFarmProgressSyncPayload(serialized);
    expect(syncPayload).toEqual({
      weekKey: getHouseCupWeeklyCycle(now).weekKey,
      clearedMilestones: 1,
      weeklyMilestonesCleared: 1,
      weeklyWeightedScore: 20,
      totalSeasonXp: 100,
    });

    // Tampered save gets safely clamped
    const tampered = JSON.parse(serialized);
    tampered.farmScore.clearedMilestones = 999_999;
    tampered.farmScore.milestoneXp = 999_999;
    const migrated = migrateLoadedState(tampered);
    expect(migrated.farmScore!.clearedMilestones).toBe(7777);
    expect(migrated.farmScore!.milestoneXp).toBeLessThan(getFarmMilestoneXpRequired(7778));

    // Sandbox mode never awards farm score
    sim.state.sandboxMode = true;
    const blocked = sim.recordFarmScoreAction('owl_order', { pointsOverride: 80, nowMs: now });
    expect(blocked.recorded).toBe(false);

    // House Cup backward compatibility: legacy `derby` key maps cleanly into Môn #7 `farm` without double-counting
    const sixDisciplines: Record<
      'match3' | 'caro' | 'sudoku' | 'chess' | 'blocks' | 'jigsaw',
      Record<HouseName, number>
    > = {
      match3: { Gryffindor: 200, Slytherin: 150, Ravenclaw: 100, Hufflepuff: 50 },
      caro: { Gryffindor: 100, Slytherin: 200, Ravenclaw: 150, Hufflepuff: 50 },
      sudoku: { Gryffindor: 50, Slytherin: 100, Ravenclaw: 200, Hufflepuff: 150 },
      chess: { Gryffindor: 150, Slytherin: 50, Ravenclaw: 100, Hufflepuff: 200 },
      blocks: { Gryffindor: 120, Slytherin: 140, Ravenclaw: 160, Hufflepuff: 80 },
      jigsaw: { Gryffindor: 80, Slytherin: 120, Ravenclaw: 140, Hufflepuff: 160 },
    };

    applyHouseCup({
      weekKey: '2026-W48',
      mode: 'f2',
      disciplines: {
        ...sixDisciplines,
        derby: { Gryffindor: 100, Slytherin: 80, Ravenclaw: 65, Hufflepuff: 200 },
      },
      house: 'Hufflepuff',
      memberTodayPoints: 0,
      memberDailyCap: 0,
      memberBank: 0,
      memberTier: 1,
      perTier: 300,
    });
    const summariesFromLegacy = houseCupDisciplineSummaries();
    expect(summariesFromLegacy).toHaveLength(7);
    expect(summariesFromLegacy[6].id).toBe('farm');
    expect(summariesFromLegacy[6].leaderHouse).toBe('Hufflepuff');

    // If server sends BOTH `farm` and `derby`, only `farm` counts (zero double-counting!)
    const f2WithBoth = computeF2HouseTotals({
      ...sixDisciplines,
      farm: { Gryffindor: 100, Slytherin: 80, Ravenclaw: 65, Hufflepuff: 200 },
      derby: { Gryffindor: 999, Slytherin: 999, Ravenclaw: 999, Hufflepuff: 999 },
    });
    expect(f2WithBoth.summaries).toHaveLength(7);
    expect(f2WithBoth.houses.Hufflepuff).toBe(
      computeF2HouseTotals(sixDisciplines).houses.Hufflepuff + 200
    );

    const bracket = computeDisciplineBracketTotals({
      ...sixDisciplines,
      farm: { Gryffindor: 100, Slytherin: 80, Ravenclaw: 65, Hufflepuff: 200 },
    });
    expect(bracket.summaries).toHaveLength(7);
    expect(bracket.summaries[6].byHouse.Hufflepuff.cupPoints).toBe(100);

    const alliances = getWeeklyHouseAlliances('2026-W48');
    const standings = computeF2AllianceStandingsFromDisciplines(
      {
        ...sixDisciplines,
        farm: { Gryffindor: 100, Slytherin: 80, Ravenclaw: 65, Hufflepuff: 200 },
      },
      alliances,
      { playerHouse: 'Hufflepuff' }
    );
    expect(standings.summaries).toHaveLength(7);
  });

  it('connects Grow a Garden trophies, River/Lake/Sea fishing, Crab Pots, Beachcombing, and Harvest Moon activities to Farm Leaderboard with anti-spam caps', () => {
    // Pure helper formulas
    expect(computeGrowGardenTrophyFarmXp({ sizeRank: 'titanic', variant: 'rainbow', mutationCount: 2 })).toBe(45);
    expect(computeFishingCatchFarmXp({ rarity: 'legendary', biome: 'cornish_sea', perfect: true, isNewSpecies: true })).toBe(50);
    expect(computeMineOreFarmXp('sea_crystal', true)).toBe(28);
    expect(computeShippingBinFarmXp(10, 1)).toBe(0); // < 15 Sickle skipped
    expect(computeShippingBinFarmXp(150, 4)).toBe(8);

    const sim = createFarmSim();
    sim.state.level = 30;
    sim.state.galleons = 500_000;
    sim.state.unlockedZones.push('ho_sen_ngoc', 'vinh_bien_cornish');
    const now = Date.now();

    // 1. Grow a Garden Trophy Harvest awards both harvest_crop AND grow_garden_trophy XP
    const plot = sim.state.buildings.find((b) => getCatalogItem(b.itemId)?.isFarmlandPlot)!;
    plot.constructEndsAt = 0;
    plot.cropId = 'garden_pumpkin';
    plot.cropPlantedAt = now - 60_000;
    plot.cropReadyAt = now - 1_000;
    plot.cropVariant = 'golden';
    plot.cropMutations = ['shocked', 'celestial'];
    plot.cropWeightKg = 18.5;
    const xpBeforeTrophy = sim.getFarmScoreSummary(now).totalSeasonXp;
    expect(sim.harvestCropPlot(plot.uid).ok).toBe(true);
    const afterTrophy = sim.getFarmScoreSummary(now);
    expect(afterTrophy.totalSeasonXp - xpBeforeTrophy).toBeGreaterThanOrEqual(30);
    expect(afterTrophy.recentLog[0].kind).toBe('grow_garden_trophy');

    // 2. River/Lake/Sea Fishing catch + Crab Pot + Beachcombing
    const rf = ensureRiverFishingState(sim);
    rf.baits.herbal_bait = 5;
    const cast = castFishingLine(sim, 'herbal_bait', now, 777);
    expect(cast.ok).toBe(true);
    const sess = cast.session!;
    const xpBeforeFish = sim.getFarmScoreSummary(now).totalSeasonXp;
    const caught = reelInFishingLine(sim, {
      nowMs: sess.nibbleAtMs + 300,
      tensionOverride: (sess.sweetZoneStart + sess.sweetZoneEnd) / 2,
    });
    expect(caught.ok).toBe(true);
    expect(caught.caught).toBe(true);
    expect(sim.getFarmScoreSummary(now).totalSeasonXp).toBeGreaterThan(xpBeforeFish);

    expect(deployCrabPot(sim, 0, 'herbal_bait', now).ok).toBe(true);
    const xpBeforePot = sim.getFarmScoreSummary(now).totalSeasonXp;
    expect(collectCrabPot(sim, 0, now + 31 * 60_000).ok).toBe(true);
    expect(sim.getFarmScoreSummary(now).totalSeasonXp - xpBeforePot).toBe(22);

    const spots = ensureBeachcombSpots(sim, now);
    const xpBeforeBeach = sim.getFarmScoreSummary(now).totalSeasonXp;
    expect(collectBeachcombSpot(sim, spots[0].id, now).ok).toBe(true);
    expect(sim.getFarmScoreSummary(now).totalSeasonXp - xpBeforeBeach).toBe(10);

    // 3. Harvest Moon: Mine + Tool Forge + Seed Maker + Goddess Pond + Shipping Bin + Heart Event + Contest (first-per-season guard!)
    const hm = ensureHarvestMoonState(sim);
    const xpBeforeMine = sim.getFarmScoreSummary(now).totalSeasonXp;
    expect(mineRockTile(sim, 'spring_mine', now).ok).toBe(true);
    expect(sim.getFarmScoreSummary(now).totalSeasonXp).toBeGreaterThan(xpBeforeMine);

    hm.ores.copper_ore = 10;
    const xpBeforeForge = sim.getFarmScoreSummary(now).totalSeasonXp;
    expect(upgradeFarmTool(sim, 'watering_can').ok).toBe(true);
    expect(sim.getFarmScoreSummary(now).totalSeasonXp - xpBeforeForge).toBe(22);

    sim.addFarmItemToBarn('ottery_wheat', 10);
    const xpBeforeSeedMaker = sim.getFarmScoreSummary(now).totalSeasonXp;
    expect(useSeedMaker(sim, 'ottery_wheat').ok).toBe(true);
    expect(sim.getFarmScoreSummary(now).totalSeasonXp - xpBeforeSeedMaker).toBe(6);

    const xpBeforeGoddess = sim.getFarmScoreSummary(now).totalSeasonXp;
    expect(offerToLotusGoddessPond(sim, 'ottery_wheat').ok).toBe(true);
    expect(sim.getFarmScoreSummary(now).totalSeasonXp - xpBeforeGoddess).toBe(12);

    sim.addFarmItemToBarn('garden_pumpkin', 5);
    expect(depositToShippingBin(sim, 'garden_pumpkin', 4).ok).toBe(true);
    const xpBeforeShip = sim.getFarmScoreSummary(now).totalSeasonXp;
    expect(settleShippingBin(sim, now).ok).toBe(true);
    expect(sim.getFarmScoreSummary(now).totalSeasonXp).toBeGreaterThan(xpBeforeShip);

    // Tiny < 15 Sickle shipment gives 0 Farm Score XP (anti-spam!)
    expect(depositToShippingBin(sim, 'ottery_wheat', 1).ok).toBe(true);
    const xpBeforeTinyShip = sim.getFarmScoreSummary(now).totalSeasonXp;
    expect(settleShippingBin(sim, now).ok).toBe(true);
    expect(sim.getFarmScoreSummary(now).totalSeasonXp).toBe(xpBeforeTinyShip);

    // Heart Event & Contest (2nd contest entry in same season must NOT grant extra Farm Score XP!)
    ensureRetentionState(sim.state).npcFriendship.molly = { villagerId: 'molly', level: 3, xp: 300 };
    const xpBeforeHeart = sim.getFarmScoreSummary(now).totalSeasonXp;
    expect(claimVillagerHeartEvent(sim, 'molly', 3).ok).toBe(true);
    expect(sim.getFarmScoreSummary(now).totalSeasonXp - xpBeforeHeart).toBe(35);

    const gg = ensureGrowGardenState(sim);
    gg.trophyHarvests.push({
      id: 'tr_lb_contest',
      cropId: 'starfall_blossom',
      weightKg: 8.5,
      sizeRank: 'titanic',
      variant: 'rainbow',
      mutations: ['celestial'],
      sellValue: 900,
      harvestedAt: now,
      locked: true,
    });
    const xpBeforeContest1 = sim.getFarmScoreSummary(now).totalSeasonXp;
    expect(enterHarvestContest(sim, { trophyId: 'tr_lb_contest' }).ok).toBe(true);
    const xpAfterContest1 = sim.getFarmScoreSummary(now).totalSeasonXp;
    expect(xpAfterContest1 - xpBeforeContest1).toBe(90);
    // Re-entering same season yields 0 Farm Score XP
    expect(enterHarvestContest(sim, { trophyId: 'tr_lb_contest' }).ok).toBe(true);
    expect(sim.getFarmScoreSummary(now).totalSeasonXp).toBe(xpAfterContest1);

    // 4. Daily caps strictly bound mine_ore, shipping_bin, and goddess_and_seed_maker
    storageMap.clear();
    const capSim = createFarmSim();
    for (let i = 0; i < 40; i++) {
      capSim.recordFarmScoreAction('mine_ore', { pointsOverride: 28, nowMs: now, silentToast: true });
    }
    expect(capSim.getFarmScoreSummary(now).totalSeasonXp).toBe(MINE_ORE_DAILY_FARM_XP_CAP);

    storageMap.clear();
    const capShipSim = createFarmSim();
    for (let i = 0; i < 30; i++) {
      capShipSim.recordFarmScoreAction('shipping_bin', { pointsOverride: 36, nowMs: now, silentToast: true });
    }
    expect(capShipSim.getFarmScoreSummary(now).totalSeasonXp).toBe(SHIPPING_BIN_DAILY_FARM_XP_CAP);

    storageMap.clear();
    const capGoddessSim = createFarmSim();
    for (let i = 0; i < 30; i++) {
      capGoddessSim.recordFarmScoreAction('goddess_and_seed_maker', {
        pointsOverride: 20,
        nowMs: now,
        silentToast: true,
      });
    }
    expect(capGoddessSim.getFarmScoreSummary(now).totalSeasonXp).toBe(
      GODDESS_SEED_MAKER_DAILY_FARM_XP_CAP
    );
  });
});
