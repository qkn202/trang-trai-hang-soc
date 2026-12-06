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
  computeCargoDepartFarmXp,
  computeCropHarvestFarmXp,
  computeDerbyTaskFarmXp,
  computeFishingCatchFarmXp,
  computeGrowGardenTrophyFarmXp,
  computeMineOreFarmXp,
  computeOwlOrderFarmXp,
  computeShippingBinFarmXp,
  FARM_DAILY_COMMERCE_XP_CAP,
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
import { questsCheckAndDepartCargoTrain } from '../simulationQuests';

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

  it('enforces Hướng 1 (Derby + Value-Chain Commerce with 400 XP/day cap): blocks raw crop/water/feed spam while rewarding Derby, Owl streak & Early Boat', () => {
    expect(FARM_MILESTONE_BANDS).toHaveLength(4);
    expect(getFarmMilestoneXpRequired(1)).toBe(80);
    expect(getFarmMilestoneXpRequired(15)).toBe(80);
    expect(getFarmMilestoneXpRequired(16)).toBe(110);
    expect(getFarmMilestoneXpRequired(41)).toBe(145);
    expect(getFarmMilestoneXpRequired(81)).toBe(185);
    // Raw crop harvest gives 0 competitive Farm Score XP (blocks 45s wheat spam)
    expect(computeCropHarvestFarmXp(45, false)).toBe(0);
    expect(computeCropHarvestFarmXp(180, false)).toBe(0);
    expect(computeCropHarvestFarmXp(3600, true)).toBe(0);
    // Pillar 1 (Derby) = 75% of Derby points (90..260), Pillar 2 bonuses (Early Boat & Owl Streak)
    expect(computeDerbyTaskFarmXp(300)).toBe(225);
    expect(computeDerbyTaskFarmXp(100)).toBe(90);
    expect(computeDerbyTaskFarmXp(400)).toBe(260);
    expect(computeCargoDepartFarmXp(false)).toBe(45);
    expect(computeCargoDepartFarmXp(true)).toBe(70);
    expect(computeOwlOrderFarmXp(false, false)).toBe(28);
    expect(computeOwlOrderFarmXp(true, false)).toBe(40);
    expect(computeOwlOrderFarmXp(false, true)).toBe(40);
    expect(computeOwlOrderFarmXp(true, true)).toBe(52);

    const sim = createFarmSim();
    const now = Date.now();

    // 1. Water & harvest a regular crop plot -> 0 Farm Score XP (anti-spam Hướng 1!)
    const plot = sim.state.buildings.find((b) => getCatalogItem(b.itemId)?.isFarmlandPlot)!;
    plot.constructEndsAt = 0;
    plot.cropId = 'ottery_wheat';
    plot.cropPlantedAt = now - 20_000;
    plot.cropReadyAt = now + 25_000;
    plot.cropWateredBoost = false;
    expect(sim.waterCropPlot(plot.uid).ok).toBe(true);
    expect(sim.getFarmScoreSummary(now).totalSeasonXp).toBe(0);

    plot.cropReadyAt = now - 1000;
    expect(sim.harvestCropPlot(plot.uid).ok).toBe(true);
    expect(sim.getFarmScoreSummary(now).totalSeasonXp).toBe(0);

    // 2. Fulfill Owl Order -> Pillar 2 Commerce XP (+28 normal / +40 Feast / +12 streak)
    const barn = sim.ensureFarmBarn();
    const order = barn.owlOrders[0];
    for (const req of order.requirements) {
      sim.addFarmItemToBarn(req.itemId, req.qty + 2);
    }
    const beforeOwlXp = sim.getFarmScoreSummary(now).totalSeasonXp;
    expect(sim.fulfillFarmOwlOrder(order.id).ok).toBe(true);
    const afterOwl = sim.getFarmScoreSummary(now);
    expect(afterOwl.totalSeasonXp - beforeOwlXp).toBeGreaterThanOrEqual(28);
    expect(afterOwl.weeklyCommerceXp).toBe(afterOwl.totalSeasonXp);
    expect(afterOwl.dailyCommerceXp).toBe(afterOwl.totalSeasonXp);

    // 3. Sell to Gate Visitor -> +12 Commerce XP
    const visitors = sim.getFarmVisitors(now);
    sim.addFarmItemToBarn(visitors[0].itemId, visitors[0].qty + 2);
    const beforeVisXp = sim.getFarmScoreSummary(now).totalSeasonXp;
    expect(sim.acceptFarmVisitorOffer(visitors[0].id, now).ok).toBe(true);
    expect(sim.getFarmScoreSummary(now).totalSeasonXp - beforeVisXp).toBe(12);

    // 4. Complete a Derby task -> Pillar 1 synergy XP (bypasses daily commerce cap & rolls over milestones!)
    const derby = sim.ensureWeeklyDerby(now);
    const hybrid = derby.boardTasks[6];
    expect(sim.acceptWeeklyDerbyTask(hybrid.id, now).ok).toBe(true);
    for (const o of derby.activeTask!.objectives) o.progress = o.target;
    const beforeDerby = sim.getFarmScoreSummary(now);
    expect(sim.completeWeeklyDerbyActiveTask(now).ok).toBe(true);
    const afterDerby = sim.getFarmScoreSummary(now);
    expect(afterDerby.clearedMilestones).toBeGreaterThan(beforeDerby.clearedMilestones);
    expect(afterDerby.weeklyDerbyXp).toBeGreaterThanOrEqual(90);
    expect(afterDerby.dailyCommerceXp).toBe(beforeDerby.dailyCommerceXp); // Derby never consumes daily commerce quota
    expect(afterDerby.weeklyMilestonesCleared).toBe(afterDerby.clearedMilestones);
    expect(afterDerby.weeklyWeightedScore).toBe(afterDerby.clearedMilestones * 20);
    expect(sim.state.minigamePlays?.farm).toBe(afterDerby.clearedMilestones);
  });

  it('caps Pillar 2 daily commerce at 400 XP/day across reloads while keeping Pillar 1 Derby uncapped by day and tracking permanent Reputation', () => {
    const day1 = Date.UTC(2026, 10, 21, 10, 0, 0); // Saturday active phase
    const day2 = day1 + 86_400_000; // Sunday active phase
    vi.useFakeTimers();
    vi.setSystemTime(day1);
    try {
      const sim = createFarmSim();

      // Spam 15 Owl Orders on Day 1 -> capped cleanly at FARM_DAILY_COMMERCE_XP_CAP (400 XP)
      for (let i = 0; i < 15; i++) {
        sim.recordFarmScoreAction('owl_order', {
          pointsOverride: 40,
          nowMs: day1 + i * 1000,
          silentToast: true,
        });
      }
      const day1AfterCommerce = sim.getFarmScoreSummary(day1);
      expect(day1AfterCommerce.dailyCommerceXp).toBe(FARM_DAILY_COMMERCE_XP_CAP);
      expect(day1AfterCommerce.weeklyCommerceXp).toBe(FARM_DAILY_COMMERCE_XP_CAP);
      expect(day1AfterCommerce.totalSeasonXp).toBe(FARM_DAILY_COMMERCE_XP_CAP);

      // Reloading from saved JSON on the SAME Vietnam day preserves dailyCommerceXp (cannot bypass cap by refreshing!)
      const reloaded = migrateLoadedState(JSON.parse(JSON.stringify(sim.state)));
      sim.state = reloaded;
      const blockedCommerce = sim.recordFarmScoreAction('owl_order', {
        pointsOverride: 40,
        nowMs: day1 + 60_000,
        silentToast: true,
      });
      expect(blockedCommerce.recorded).toBe(false);
      expect(blockedCommerce.xpAdded).toBe(0);

      // Permanent reputation counters (earlyBoatDepartures, totalNeighborHelps) STILL record even when daily commerce cap is full
      sim.recordFarmScoreAction('cargo_depart', {
        pointsOverride: 70,
        isEarlyBird: true,
        nowMs: day1 + 65_000,
        silentToast: true,
      });
      sim.recordFarmScoreAction('neighbor_help', { nowMs: day1 + 70_000, silentToast: true });
      expect(sim.getFarmScoreSummary(day1).earlyBoatDepartures).toBe(1);
      expect(sim.getFarmScoreSummary(day1).totalNeighborHelps).toBe(1);

      // Pillar 1 (Derby) STILL awards full XP on the SAME day even after daily commerce hits 400/400!
      const derbyOut = sim.recordFarmScoreAction('derby_task', {
        pointsOverride: 225,
        nowMs: day1 + 75_000,
        silentToast: true,
      });
      expect(derbyOut.recorded).toBe(true);
      expect(derbyOut.xpAdded).toBe(225);
      expect(sim.getFarmScoreSummary(day1).weeklyDerbyXp).toBe(225);
      expect(sim.getFarmScoreSummary(day1).dailyCommerceXp).toBe(FARM_DAILY_COMMERCE_XP_CAP);

      // Next Vietnam day resets dailyCommerceXp to 0 and allows Early Bird Boat (+70 XP) again
      vi.setSystemTime(day2);
      const day2Boat = sim.recordFarmScoreAction('cargo_depart', {
        pointsOverride: computeCargoDepartFarmXp(true),
        isEarlyBird: true,
        nowMs: day2,
        silentToast: true,
      });
      expect(day2Boat.recorded).toBe(true);
      expect(day2Boat.xpAdded).toBe(70);
      expect(sim.getFarmScoreSummary(day2).dailyCommerceXp).toBe(70);
      expect(sim.getFarmScoreSummary(day2).earlyBoatDepartures).toBe(2);
    } finally {
      vi.useRealTimers();
    }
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

    // 1. Grow a Garden Trophy Harvest awards grow_garden_trophy XP (raw harvest_crop is 0 XP under Hướng 1 anti-spam)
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

  it('guards 4-milestone Band-1 Derby jump (79 + 260 XP), Friday break-hour zero-leak, legacy save migration, Owl streak (+12 XP), and early Cargo Train (+70 XP)', () => {
    // 1) 79 + 260 = 339 XP at Band 1 (80 XP/milestone) must roll over all 4 milestones cleanly with 19 XP remainder (zero silent clamp loss)
    const jumpSim = createFarmSim();
    const activeMs = Date.UTC(2026, 10, 21, 10, 0, 0);
    jumpSim.recordFarmScoreAction('owl_order', { pointsOverride: 79, nowMs: activeMs, silentToast: true });
    expect(jumpSim.getFarmScoreSummary(activeMs).milestoneXp).toBe(79);
    const bigDerby = jumpSim.recordFarmScoreAction('derby_task', {
      pointsOverride: 260,
      nowMs: activeMs + 1000,
      silentToast: true,
    });
    expect(bigDerby.milestonesClearedDelta).toBe(4);
    expect(bigDerby.newClearedMilestones).toBe(4);
    const afterJump = jumpSim.getFarmScoreSummary(activeMs + 2000);
    expect(afterJump.milestoneXp).toBe(19);
    expect(afterJump.totalSeasonXp).toBe(339);

    // 2) Friday 16:00-17:00 ICT break phase must NOT leak weeklySeasonXp / weeklyActions / weeklyDerbyXp / weeklyCommerceXp into next week
    storageMap.clear();
    const breakSim = createFarmSim();
    const fri1605Vn = Date.UTC(2026, 10, 27, 9, 5, 0); // 16:05 ICT Fri 27/11/2026
    expect(getHouseCupWeeklyCycle(fri1605Vn).phase).toBe('break');
    const breakDerby = breakSim.recordFarmScoreAction('derby_task', {
      pointsOverride: 180,
      nowMs: fri1605Vn,
      silentToast: true,
    });
    const breakOwl = breakSim.recordFarmScoreAction('owl_order', {
      pointsOverride: 40,
      nowMs: fri1605Vn + 1000,
      silentToast: true,
    });
    expect(breakDerby.recorded).toBe(true);
    expect(breakOwl.recorded).toBe(true);
    const breakSummary = breakSim.getFarmScoreSummary(fri1605Vn + 2000);
    expect(breakSummary.totalSeasonXp).toBe(220); // all-time progress still advances
    expect(breakSummary.weeklySeasonXp).toBe(0);
    expect(breakSummary.weeklyActions).toBe(0);
    expect(breakSummary.weeklyDerbyXp).toBe(0);
    expect(breakSummary.weeklyCommerceXp).toBe(0);
    expect(breakSummary.weeklyMilestonesCleared).toBe(0);
    expect(breakSummary.weeklyWeightedScore).toBe(0);

    // 3) Legacy save omitting all 6 Hướng-1 optional fields migrates cleanly to safe zero defaults
    const legacyRaw = JSON.parse(JSON.stringify(jumpSim.state));
    delete legacyRaw.farmScore.dailyCommerceDayKey;
    delete legacyRaw.farmScore.dailyCommerceXp;
    delete legacyRaw.farmScore.weeklyDerbyXp;
    delete legacyRaw.farmScore.weeklyCommerceXp;
    delete legacyRaw.farmScore.earlyBoatDepartures;
    delete legacyRaw.farmScore.totalNeighborHelps;
    const migratedLegacy = migrateLoadedState(legacyRaw);
    expect(migratedLegacy.farmScore?.dailyCommerceXp).toBe(0);
    expect(migratedLegacy.farmScore?.weeklyDerbyXp).toBe(0);
    expect(migratedLegacy.farmScore?.weeklyCommerceXp).toBe(0);
    expect(migratedLegacy.farmScore?.earlyBoatDepartures).toBe(0);
    expect(migratedLegacy.farmScore?.totalNeighborHelps).toBe(0);

    // 4) End-to-end Owl Order delivery streak (3rd order awards +12 XP streak bonus)
    storageMap.clear();
    const owlSim = createFarmSim();
    const barn = owlSim.ensureFarmBarn();
    barn.deliveryStreak = 2; // next fulfilled order is #3 -> hitDeliveryStreak = true
    const order = barn.owlOrders[0];
    order.isFeastMarquee = false;
    order.trashedUntilAt = undefined;
    for (const req of order.requirements) {
      owlSim.addFarmItemToBarn(req.itemId, req.qty + 2);
    }
    const xpBeforeOwl = owlSim.getFarmScoreSummary().totalSeasonXp;
    expect(owlSim.fulfillFarmOwlOrder(order.id).ok).toBe(true);
    const owlDelta = owlSim.getFarmScoreSummary().totalSeasonXp - xpBeforeOwl;
    expect(owlDelta).toBe(computeOwlOrderFarmXp(false, true)); // 28 + 12 = 40 XP

    // 5) End-to-end Early-Bird Cargo Train departure awards 70 XP and increments earlyBoatDepartures
    storageMap.clear();
    const cargoSim = createFarmSim();
    const cargoNow = Date.now();
    cargoSim.state.supply.boatArrivedAt = cargoNow - 60_000; // within early-bird window
    for (const crate of cargoSim.state.supply.cargoCrates) {
      crate.fulfilled = true;
    }
    const xpBeforeCargo = cargoSim.getFarmScoreSummary(cargoNow).totalSeasonXp;
    const dep = questsCheckAndDepartCargoTrain(cargoSim);
    expect(dep.departed).toBe(true);
    const afterCargo = cargoSim.getFarmScoreSummary();
    expect(afterCargo.totalSeasonXp - xpBeforeCargo).toBe(computeCargoDepartFarmXp(true)); // 45 + 25 = 70 XP
    expect(afterCargo.earlyBoatDepartures).toBe(1);
  });
});
