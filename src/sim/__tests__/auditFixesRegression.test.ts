import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CATALOG, getCatalogItem } from '../../data/catalog';
import { MagicalAudio } from '../../engine/audio';
import { classifySaveError, MAX_SAVE_BYTES } from '../../hpvn/bridge';
import {
  applyHouseCup,
  getActiveHouseCupWeekKey,
  getHouseCupWeeklyCycle,
  houseCupAllianceStandings,
  resetHouseCupViewForTest,
} from '../../hpvn/houseCup';
import type { PlacedBuilding } from '../../types/game';
import { captureEconomyBaseline, verifyFarmEconomyDelta } from '../economyIntegrity';
import { ROADSIDE_SALE_DAILY_FARM_XP_CAP } from '../farmScoreEngine';
import { ensureMultitaskBoard } from '../hayDay2026Depth';
import {
  prepareGameStateForPersistence,
  resolveHpvnAvatarSrc,
} from '../neighborSocial';
import { ParkSimulation } from '../simulation';
import { migrateLoadedState } from '../simulationData';
import { setFarmStore } from '../simulationLifecycle';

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
    playTalismanBlast: vi.fn(),
    updateSoundscape: vi.fn(),
    pause: vi.fn(),
    resume: vi.fn(),
  } as unknown as MagicalAudio;
}

function createFreshSim(): ParkSimulation {
  const sim = new ParkSimulation(createMockAudio());
  sim.state.sandboxMode = false;
  sim.state.sandboxTainted = false;
  sim.state.level = 25;
  sim.state.galleons = 500_000;
  sim.state.match3.stars = 50;
  sim.state.timeSand = 10;
  return sim;
}

describe('Full-Game Audit Regression Fixes (P0 / P1 / P2)', () => {
  let savedJson: string | null = null;

  beforeEach(() => {
    savedJson = null;
    setFarmStore({
      read: () => savedJson,
      write: (json) => {
        savedJson = json;
      },
    });
    resetHouseCupViewForTest();
  });

  afterEach(() => {
    resetHouseCupViewForTest();
    vi.restoreAllMocks();
  });

  it('[P0-1] Layout Edit Mode blocks removeAtTile, eraseBrushAtTile, and non-stash purchases while allowing move/stash/restore without Sickle or Star duplication', () => {
    const sim = createFreshSim();
    const decor = CATALOG.find(
      (c) =>
        c.category === 'decor' &&
        !c.isFlooPortal &&
        !c.isFarmlandPlot &&
        !c.isAnimalPasturePlot &&
        !c.isRuralFarmstead &&
        !c.isZooFence &&
        !c.isCoasterTrackPiece &&
        !c.elevationDelta &&
        c.width === 1 &&
        c.height === 1 &&
        c.cost > 0
    )!;
    expect(decor).toBeDefined();
    expect(sim.placeItem(decor, 15, 22, 0)).toBe(true);
    const placed = sim.state.buildings.find((b) => b.itemId === decor.id && b.gx === 15 && b.gy === 22)!;
    placed.constructEndsAt = 0;

    // Place a cobble path on a verified empty grass tile
    const cobble = getCatalogItem('path_cobble')!;
    let pathX = -1;
    let pathY = -1;
    for (let gy = 18; gy <= 28 && pathX < 0; gy++) {
      for (let gx = 10; gx <= 28; gx++) {
        if (
          sim.grid[gy]?.[gx]?.path === 'none' &&
          !sim.grid[gy]?.[gx]?.buildingUid &&
          sim.canPlaceItem(cobble, gx, gy, 0).ok
        ) {
          pathX = gx;
          pathY = gy;
          break;
        }
      }
    }
    expect(pathX).toBeGreaterThanOrEqual(0);
    expect(sim.placeItem(cobble, pathX, pathY, 0)).toBe(true);

    const sicklesBefore = sim.state.galleons;
    const starsBefore = sim.state.match3.stars;

    expect(sim.enterLayoutEditMode().ok).toBe(true);
    expect(sim.isLayoutEditModeActive()).toBe(true);

    // 1. Removing buildings or paths and drag-erasing MUST be forbidden during layout edit mode
    expect(sim.removeAtTile(15, 22)).toBe(false);
    expect(sim.removeAtTile(pathX, pathY)).toBe(false);
    expect(sim.eraseBrushAtTile(pathX, pathY)).toBe(false);
    expect(sim.state.galleons).toBe(sicklesBefore);
    expect(sim.state.match3.stars).toBe(starsBefore);

    // 2. Non-stash purchases MUST be blocked
    const buyCheck = sim.canPlaceItem(decor, 17, 22, 0);
    expect(buyCheck.ok).toBe(false);
    expect(sim.placeItem(decor, 17, 22, 0)).toBe(false);

    // 3. Moving, stashing decor, and placing from stash MUST still work
    expect(sim.moveBuilding(placed.uid, 17, 22, 1).ok).toBe(true);
    expect(sim.stashBuilding(placed.uid).ok).toBe(true);
    expect(sim.state.stashedDecorInventory?.[decor.id]).toBe(1);
    expect(sim.placeItem(decor, 17, 22, 0)).toBe(true);

    // 4. Cancel restores original layout cleanly with 0 Sickle/Star leak
    expect(sim.cancelLayoutEditMode().ok).toBe(true);
    expect(sim.isLayoutEditModeActive()).toBe(false);
    expect(sim.state.galleons).toBe(sicklesBefore);
    expect(sim.state.match3.stars).toBe(starsBefore);
    expect(sim.state.buildings.some((b) => b.uid === placed.uid && b.gx === 15 && b.gy === 22)).toBe(true);
  });

  it('[P0-2] Layout Preset pathMap restore charges exact catalog Sickle cost for net-new paths so erase + apply cannot duplicate Sickles', () => {
    const sim = createFreshSim();
    const woodPier = getCatalogItem('path_wood_pier')!;
    const coords: Array<[number, number]> = [
      [15, 21],
      [16, 21],
      [17, 21],
      [18, 21],
    ];
    for (const [gx, gy] of coords) {
      sim.state.tileOverrides[`${gx},${gy}`] = { path: 'wood_pier' };
    }
    sim.rebuildGrid();
    sim.saveLayoutPreset('layout_1', 'Test Paths');

    const startSickles = sim.state.galleons;

    // Erase all 4 wood_pier paths (+3 Sickles each = +12)
    for (const [gx, gy] of coords) {
      expect(sim.eraseBrushAtTile(gx, gy)).toBe(true);
    }
    expect(sim.state.galleons).toBe(startSickles + 12);

    // Re-apply preset -> must charge exact catalog cost (4 * 15 = 60 Sickles), net negative (-48)
    const applyRes = sim.applyLayoutPreset('layout_1');
    expect(applyRes.ok).toBe(true);
    expect(sim.state.galleons).toBe(startSickles + 12 - 4 * woodPier.cost);
    expect(sim.state.galleons).toBeLessThan(startSickles);

    // With 0 Sickles after erasing, net-new paths MUST NOT be created for free
    for (const [gx, gy] of coords) {
      sim.eraseBrushAtTile(gx, gy);
    }
    sim.state.galleons = 0;
    sim.applyLayoutPreset('layout_1');
    for (const [gx, gy] of coords) {
      expect(sim.state.tileOverrides[`${gx},${gy}`]?.path).not.toBe('wood_pier');
    }
  });

  it('[P0-3] Pasture Stock -> Feed -> Clear 0-second loop is rate-limited per plot/tile (15 min) for Farm Score, XP, and Multitask', () => {
    const sim = createFreshSim();
    const now = Date.now();
    const pasture: PlacedBuilding = {
      uid: 'pasture_audit_1',
      itemId: 'burrow_animal_pasture',
      gx: 20,
      gy: 20,
      rotation: 0,
      stars: 1,
      placedAt: now - 10_000,
      constructEndsAt: 0,
      lastTickAt: now,
      storedSickle: 0,
      storedXp: 0,
      readyBubbles: 0,
      durability: 100,
      visitorsServed: 0,
    };
    sim.state.buildings.push(pasture);
    sim.rebuildGrid();

    const board = ensureMultitaskBoard(sim, now);
    board.slots[0] = {
      slotIndex: 0,
      id: 'mt_test_feed',
      kind: 'pasture_feed',
      titleVi: 'Cho thú ăn',
      emoji: '🍀',
      target: 10,
      progress: 0,
      rewardRibbons: 40,
      rewardSickle: 20,
      rewardXp: 12,
    };

    // 1st stock & feed -> normal XP + Multitask granted; Farm Score stays 0 under Hướng 1 anti-spam
    expect(sim.stockAnimalOnPasture(pasture.uid, 'burrow_hen').ok).toBe(true);
    const xpBefore1 = sim.state.xp;
    const farmXpBefore1 = sim.state.farmScore?.totalSeasonXp ?? 0;
    expect(sim.feedAnimalPasture(pasture.uid).ok).toBe(true);
    expect(sim.state.xp).toBe(xpBefore1 + 5);
    expect(sim.state.farmScore?.totalSeasonXp ?? 0).toBe(farmXpBefore1);
    expect(board.slots[0].progress).toBe(1);

    // Clear, re-stock, and immediately feed again -> timer boost works, but 0 Farm Score XP / 0 XP / 0 Multitask
    expect(sim.clearAnimalFromPasture(pasture.uid).ok).toBe(true);
    expect(sim.stockAnimalOnPasture(pasture.uid, 'burrow_hen').ok).toBe(true);
    const readyBeforeBoost = pasture.pastureReadyAt!;
    const xpBefore2 = sim.state.xp;
    const farmXpBefore2 = sim.state.farmScore?.totalSeasonXp ?? 0;
    expect(sim.feedAnimalPasture(pasture.uid).ok).toBe(true);
    expect(pasture.pastureReadyAt!).toBeLessThan(readyBeforeBoost);
    expect(sim.state.xp).toBe(xpBefore2);
    expect(sim.state.farmScore?.totalSeasonXp ?? 0).toBe(farmXpBefore2);
    expect(board.slots[0].progress).toBe(1);
  });

  it('[P0-4] Roadside Stand 1-wheat (< 15 Sickles) gives 0 Farm Score XP & 0 stand_claim Multitask; valid sales scale & cap at 240 XP/day', () => {
    const sim = createFreshSim();
    const now = Date.now();
    const barn = sim.ensureFarmBarn();
    barn.crops.ottery_wheat = 50;
    barn.goods.cinnamon_apple_pie = 50;

    const board = ensureMultitaskBoard(sim, now);
    board.slots[0] = {
      slotIndex: 0,
      id: 'mt_test_stand',
      kind: 'stand_claim',
      titleVi: 'Thu tiền Sạp',
      emoji: '🧺',
      target: 10,
      progress: 0,
      rewardRibbons: 40,
      rewardSickle: 20,
      rewardXp: 12,
    };

    // 1-wheat bargain listing (< 15 Sickles total) -> 0 Farm Score XP & 0 stand_claim
    expect(sim.listOnRoadsideStand(0, 'ottery_wheat', 1, 'bargain', now).ok).toBe(true);
    const stand = sim.ensureRoadsideStand();
    stand.slots[0].soldAt = now + 1000;
    const farmXpBeforeCheap = sim.state.farmScore?.totalSeasonXp ?? 0;
    const cheapClaim = sim.claimRoadsideStandSlot(0);
    expect(cheapClaim.ok).toBe(true);
    expect(cheapClaim.earnedSickle).toBeLessThan(15);
    expect(sim.state.farmScore?.totalSeasonXp ?? 0).toBe(farmXpBeforeCheap);
    expect(board.slots[0].progress).toBe(0);

    // Valid high-value listing (>= 180 Sickles -> 12 XP) advances stand_claim and respects 240 XP/day cap
    let totalFarmXpFromStand = 0;
    for (let i = 0; i < 25; i++) {
      const before = sim.state.farmScore?.totalSeasonXp ?? 0;
      barn.goods.cinnamon_apple_pie = 20;
      expect(sim.listOnRoadsideStand(0, 'cinnamon_apple_pie', 10, 'premium', now).ok).toBe(true);
      stand.slots[0].soldAt = now + 1000;
      const claim = sim.claimRoadsideStandSlot(0);
      expect(claim.ok).toBe(true);
      expect(claim.earnedSickle).toBeGreaterThanOrEqual(180);
      totalFarmXpFromStand += (sim.state.farmScore?.totalSeasonXp ?? 0) - before;
    }
    expect(board.slots[0].progress).toBe(10);
    expect(totalFarmXpFromStand).toBe(ROADSIDE_SALE_DAILY_FARM_XP_CAP);
  });

  it('[P0-5] SOS Rescue skips competitive Weekly Leaderboard, minigamePlays, and Weekly Derby progress', () => {
    const sim = createFreshSim();
    const social = sim.ensureNeighborSocial();
    social.neighbors.push({
      id: 'friend_test_1',
      friendCode: 'HS-TEST-01',
      name: 'Ron Weasley',
      titleVi: 'Bạn Thân',
      parkName: 'Vườn Ron',
      avatarEmoji: '🦊',
      house: 'Gryffindor',
      level: 20,
      likesCount: 1,
      isCanonPreset: false,
      bioVi: 'Test',
      helpedMarksToday: [],
      owlHelpCrates: [],
      minigameSos: { kind: 'match3', stage: 1, noteVi: 'Help', rescuedToday: false },
      mysteryGiftGx: 12,
      mysteryGiftGy: 12,
    });

    const now = Date.now();
    const derby = sim.ensureWeeklyDerby(now);
    const hybrid = derby.boardTasks.find((t) => t.objectives.some((o) => o.eventKind === 'minigame_win'))!;
    expect(sim.acceptWeeklyDerbyTask(hybrid.id, now).ok).toBe(true);

    // 1. Match-3 SOS rescue
    const reqM3 = sim.requestPlayerMinigameSos('match3', 1);
    expect(reqM3.ok).toBe(true);
    sim.tickNeighborSocialBackground(Date.now() + 6_000);
    const claimM3 = sim.claimPlayerMinigameSosRescue();
    expect(claimM3.ok).toBe(true);
    expect(sim.state.match3.maxClearedLevel).toBe(1);
    expect(sim.state.minigamePlays?.match3 ?? 0).toBe(0);
    expect(sim.state.minigameLeaderboard?.records?.match3?.weekly?.stagesCleared ?? 0).toBe(0);
    const winObj = derby.activeTask?.objectives.find((o) => o.eventKind === 'minigame_win');
    expect(winObj?.progress ?? 0).toBe(0);

    // 2. Puzzle Arcade (sudoku) SOS rescue
    const reqSud = sim.requestPlayerMinigameSos('sudoku', 1);
    expect(reqSud.ok).toBe(true);
    sim.tickNeighborSocialBackground(Date.now() + 12_000);
    const claimSud = sim.claimPlayerMinigameSosRescue();
    expect(claimSud.ok).toBe(true);
    expect(sim.state.puzzleArcade.sudokuCleared).toBe(1);
    expect(sim.state.minigamePlays?.sudoku ?? 0).toBe(0);
    expect(sim.state.minigameLeaderboard?.records?.sudoku?.weekly?.stagesCleared ?? 0).toBe(0);
  });

  it('[P1-A4] morningDewPhials caps at 99 (not 20) on exam streaks & neighbor_help milestone rewards survive visit save', () => {
    const sim = createFreshSim();
    sim.state.morningDewPhials = 25;
    sim.state.examWinStreak = 2; // 3rd win awards +1 Morning Dew Phial
    sim.completeMatch3LevelVictory(0);
    expect(sim.state.morningDewPhials).toBe(26);

    sim.state.morningDewPhials = 98;
    sim.state.examWinStreak = 2;
    sim.completePuzzleArcadeVictory('sudoku', { stars: 1, sand: 0, gold: 40, xp: 20 });
    expect(sim.state.morningDewPhials).toBe(99);

    // Simulate visiting a neighbor with homeStateWhileVisiting pointing to home state
    const homeState = sim.state;
    const homeSicklesBefore = homeState.galleons;
    const homeSandBefore = homeState.timeSand;
    homeState.farmScore = {
      clearedMilestones: 4,
      milestoneXp: 75, // 5 XP away from milestone #5 (awards +25 Sickle and +1 Time Sand!)
      totalSeasonXp: 395,
      totalActions: 10,
      weeklyWeekKey: getActiveHouseCupWeekKey(),
      weeklyMilestonesCleared: 4,
      weeklyWeightedScore: 80,
      weeklySeasonXp: 395,
      weeklyActions: 10,
      streakDays: 1,
      lastActiveDayKey: '2026-11-28',
      updatedAt: Date.now(),
      recentLog: [],
    };
    const visitClone = structuredClone(homeState);
    sim.homeStateWhileVisiting = homeState;
    sim.state = visitClone;
    sim.activeVisitNeighborId = 'friend_visit_1';

    const outcome = sim.recordFarmScoreAction('neighbor_help', {
      pointsOverride: 15,
      nowMs: Date.UTC(2026, 10, 21, 10, 0, 0), // Saturday active phase
      silentToast: true,
    });
    expect(outcome.recorded).toBe(true);
    expect(outcome.milestonesClearedDelta).toBe(1);
    expect(outcome.rewardSickle).toBe(25);
    expect(outcome.rewardSand).toBe(1);
    // Home state MUST keep the reward after saveToStorage() -> lifecycleSyncPlayerPrimitivesToHomeState()
    expect(homeState.galleons).toBe(homeSicklesBefore + 25);
    expect(homeState.timeSand).toBe(homeSandBefore + 1);
    expect(homeState.farmScore?.clearedMilestones).toBe(5);
    expect(sim.state.galleons).toBe(homeSicklesBefore + 25);
    expect(sim.state.timeSand).toBe(homeSandBefore + 1);
  });

  it('[P1-A1/A2/A5] exchangeInFlight blocks Sickle spend, sandboxTainted blocks competitive scoring, House Cup rollover & Friday break work cleanly', () => {
    const sim = createFreshSim();
    sim.exchangeInFlight = true;
    expect(sim.buyCropSeedWithGold('ottery_wheat', 1).ok).toBe(false);
    expect(sim.upgradeFarmBarn().ok).toBe(false);
    sim.exchangeInFlight = false;
    expect(sim.buyCropSeedWithGold('ottery_wheat', 1).ok).toBe(true);

    // sandboxTainted blocks competitive Farm Score (both Derby & Commerce + reputation counters) & Derby even when sandboxMode is turned off
    sim.state.sandboxTainted = true;
    sim.state.sandboxMode = false;
    expect(sim.recordFarmScoreAction('owl_order').recorded).toBe(false);
    expect(sim.recordFarmScoreAction('derby_task', { pointsOverride: 180 }).recorded).toBe(false);
    expect(sim.recordFarmScoreAction('neighbor_help').recorded).toBe(false);
    expect(sim.state.farmScore?.totalNeighborHelps ?? 0).toBe(0);
    expect(sim.completeWeeklyDerbyActiveTask().ok).toBe(false);

    // House Cup week key falls back to local weekly cycle once nowMs >= view.endsAt
    const fri1605Vn = Date.UTC(2026, 10, 27, 9, 5, 0); // 16:05 ICT Fri 27/11/2026 (break phase)
    const fri1600Vn = Date.UTC(2026, 10, 27, 9, 0, 0);
    applyHouseCup({
      weekKey: '2026-W48',
      endsAt: fri1600Vn,
      mode: 'f2',
      houses: { Gryffindor: 100, Slytherin: 80, Ravenclaw: 60, Hufflepuff: 40 },
      allianceBalance: {
        windowWeeks: 3,
        rosterFloor: 4,
        multiplierCap: 2.5,
        byAlliance: {
          alliance_a: { activeAvg: 8, effectiveRoster: 8, multiplier: 1, rawPoints: 180, scaledPoints: 180 },
          alliance_b: { activeAvg: 4, effectiveRoster: 4, multiplier: 2, rawPoints: 100, scaledPoints: 200 },
        },
      },
    });
    expect(getActiveHouseCupWeekKey(fri1600Vn - 1000)).toBe('2026-W48');
    expect(getActiveHouseCupWeekKey(fri1605Vn)).toBe(getHouseCupWeeklyCycle(fri1605Vn).weekKey);

    // Updating houses without fresh allianceBalance MUST recompute alliance rawPoints/scaledPoints
    applyHouseCup({
      houses: { Gryffindor: 300, Slytherin: 200, Ravenclaw: 100, Hufflepuff: 50 },
    });
    const standings = houseCupAllianceStandings('Gryffindor');
    const aStanding = standings.find((s) => s.id === 'alliance_a')!;
    expect(aStanding.rawPoints).toBe(aStanding.memberHouseScores[0] + aStanding.memberHouseScores[1]);
    expect(aStanding.points).toBe(Math.round(aStanding.rawPoints * aStanding.balanceMultiplier));

    // Friday break phase grants clearedMilestones & rewardSickle but does NOT mutate weeklyMilestonesCleared
    const simBreak = createFreshSim();
    const resBreak = simBreak.recordFarmScoreAction('owl_order', {
      pointsOverride: 120,
      nowMs: fri1605Vn,
      silentToast: true,
    });
    expect(resBreak.milestonesClearedDelta).toBe(1);
    expect(resBreak.rewardSickle).toBe(25);
    expect(simBreak.state.farmScore?.clearedMilestones).toBe(1);
    expect(simBreak.state.farmScore?.weeklyMilestonesCleared).toBe(0);
  });

  it('[P1-A6/P2-2/P2-5] Save compaction stays under MAX_SAVE_BYTES, ABORTED is retryable, SVG avatar is blocked, and integrity checks catch Star/Milestone spikes', () => {
    const sim = createFreshSim();
    // Inject junk overrides, orphaned soil state, dead caro/chess sessions, long undoStack, and huge bloat
    sim.state.tileOverrides['10,10'] = { path: 'none', elevation: 0 };
    sim.state.tileOverrides['999,999'] = { path: 'cobble' };
    sim.state.plotSoilState = {
      '60,60': { lastFamily: 'grain', fatigueStep: 2, updatedAt: Date.now() },
    };
    sim.state.puzzleArcade.arcadeDisciplineRev = 2;
    sim.state.puzzleArcade.caroStage = 1;
    sim.state.puzzleArcade.chessStage = 1;
    sim.state.puzzleArcade.caroSession = { stage: 99 } as never;
    sim.state.puzzleArcade.chessSession = { stage: 99 } as never;
    sim.state.puzzleArcade.sudokuSession = {
      stage: 1,
      board: [],
      fixed: [],
      notes: [],
      mistakes: 0,
      hintsUsed: 0,
      undoStack: Array.from({ length: 40 }, (_, i) => ({ r: i % 9, c: 0, prevVal: 0, prevNotes: [] })),
    } as never;

    // Inflate save > 900 KB via logs & quiz srsBoxes
    sim.state.neighborSocial!.activityLog = Array.from({ length: 1200 }, (_, i) => ({
      id: `log_${i}`,
      timestamp: Date.now() - i,
      icon: '🦉',
      textVi: 'A'.repeat(600),
    }));
    const srs: Record<string, { box: number; dueAtTurn: number; lapses: number }> = {};
    for (let i = 0; i < 6000; i++) {
      srs[`q_${i}_${'x'.repeat(20)}`] = { box: 5, dueAtTurn: i, lapses: 0 };
    }
    sim.state.languageQuiz!.profiles.en.srsBoxes = srs;

    const rawBytesBefore = new TextEncoder().encode(JSON.stringify(sim.state)).length;
    expect(rawBytesBefore).toBeGreaterThan(850_000);

    const compacted = prepareGameStateForPersistence(sim.state);
    expect(compacted.tileOverrides['10,10']).toBeUndefined();
    expect(compacted.tileOverrides['999,999']).toBeUndefined();
    expect(compacted.plotSoilState?.['60,60']).toBeUndefined();
    expect(compacted.puzzleArcade.caroSession).toBeNull();
    expect(compacted.puzzleArcade.chessSession).toBeNull();
    expect((compacted.puzzleArcade.sudokuSession?.undoStack.length ?? 0)).toBeLessThanOrEqual(15);

    const compactedBytes = new TextEncoder().encode(JSON.stringify(compacted)).length;
    expect(compactedBytes).toBeLessThan(MAX_SAVE_BYTES);

    // Bridge error classification: ABORTED is retryable, SESSION_REPLACED is replaced
    expect(classifySaveError({ code: 'ABORTED', message: 'transaction contention' })).toBe('retryable');
    expect(classifySaveError({ code: 'SESSION_REPLACED', message: 'replaced' })).toBe('replaced');

    // Avatar resolver blocks SVG data URI XSS while allowing PNG/WebP & forum paths
    expect(resolveHpvnAvatarSrc('data:image/svg+xml;base64,PHN2Zz4=')).toBe('');
    expect(resolveHpvnAvatarSrc('data:image/png;base64,iVBORw0KGgo=')).toBe('data:image/png;base64,iVBORw0KGgo=');
    expect(resolveHpvnAvatarSrc('/forum-images/avatars/harry.png', 'https://hpvn.local')).toContain('/media/');

    // Migration deduplicates yuleEvent arrays and prunes invalid tileOverrides
    const rawMigrated = migrateLoadedState({
      ...structuredClone(sim.state),
      tileOverrides: { '10,10': { path: 'none' }, '999,999': { path: 'cobble' } },
      yuleEvent: {
        schemaVersion: 1,
        claimedMainDays: [1, 1, 2, 2, 3],
        claimedSideTaskIds: ['t1', 't1'],
        unlockedAssetIds: ['a1', 'a1'],
        purchasedAssetIds: ['p1', 'p1'],
      },
    });
    expect(rawMigrated.tileOverrides['999,999']).toBeUndefined();
    expect(rawMigrated.yuleEvent?.claimedMainDays).toEqual([1, 2, 3]);
    expect(rawMigrated.yuleEvent?.claimedSideTaskIds).toEqual(['t1']);

    // Economy integrity detects Magic Star & Farm Milestone spikes
    const cleanSim = createFreshSim();
    const baseline = captureEconomyBaseline(cleanSim.state, Date.now());
    cleanSim.state.match3.stars += 500;
    cleanSim.state.farmScore = {
      ...(cleanSim.state.farmScore ?? {
        clearedMilestones: 0,
        milestoneXp: 0,
        totalSeasonXp: 0,
        totalActions: 0,
        weeklyWeekKey: '2026-W48',
        weeklyMilestonesCleared: 0,
        weeklyWeightedScore: 0,
        weeklySeasonXp: 0,
        weeklyActions: 0,
        streakDays: 1,
        lastActiveDayKey: '2026-11-28',
        updatedAt: Date.now(),
        recentLog: [],
      }),
      clearedMilestones: 80,
    };
    const verdict = verifyFarmEconomyDelta(baseline, cleanSim.state, 60_000);
    expect(verdict.ok).toBe(false);
    expect(verdict.flags).toContain('MAGIC_STAR_SPIKE_EXCEEDED');
    expect(verdict.flags).toContain('FARM_MILESTONE_SPIKE_EXCEEDED');
  });
});
