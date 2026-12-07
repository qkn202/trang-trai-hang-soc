import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getCatalogItem, PASTURE_ANIMALS } from '../../data/catalog';
import { TUTORIAL_STEPS } from '../../data/quests';
import { MagicalAudio } from '../../engine/audio';
import { SPRITE_KEYS, WORLD_OVERLAY_SPRITE_PATHS } from '../../engine/spriteLoader';
import { classifySaveError, computeSaveRetryDelayMs } from '../../hpvn/bridge';
import hpvnSocial from '../../hpvn/social';
import { MinigameGpuFxBatcher } from '../../render/fx/minigameGpuFx';
import {
  buildTxnBeginStroke,
  buildTxnCancelStroke,
  buildTxnCanRedo,
  buildTxnCanUndo,
  buildTxnCommitStroke,
  buildTxnRedo,
  buildTxnUndo,
} from '../buildTransactions';
import { verifyFarmEconomyDelta } from '../economyIntegrity';
import {
  ensureFarmScoreState,
  FARM_DAILY_COMMERCE_XP_CAP,
  isCalendarDayAdvanced,
  recordFarmScoreAction,
  sanitizeFarmScoreState,
} from '../farmScoreEngine';
import { ParkSimulation } from '../simulation';
import { prepareGameStateForPersistence } from '../neighborSocial';
import { migrateLoadedState } from '../simulationData';
import { lifecycleSyncPlayerPrimitivesToHomeState } from '../simulationLifecycle';

type MinimalDirent = { name: string; isDirectory: () => boolean };
type MinimalNodeFs = {
  readFileSync: (p: string, enc: string) => string;
  existsSync: (p: string) => boolean;
  readdirSync: {
    (p: string): string[];
    (p: string, opts: { withFileTypes: true }): MinimalDirent[];
  };
};

async function loadNodeFsAndPath(): Promise<{
  fs: MinimalNodeFs;
  path: {
    join: (...parts: string[]) => string;
    resolve: (...parts: string[]) => string;
    relative: (from: string, to: string) => string;
  };
  rootDir: string;
}> {
  const fs = (await import(/* @vite-ignore */ 'node:' + 'fs')) as unknown as MinimalNodeFs;
  const path = (await import(/* @vite-ignore */ 'node:' + 'path')) as {
    join: (...parts: string[]) => string;
    resolve: (...parts: string[]) => string;
    relative: (from: string, to: string) => string;
  };
  const proc = (globalThis as unknown as { process: { cwd: () => string } }).process;
  return { fs, path, rootDir: path.resolve(proc.cwd()) };
}

function createMockAudio(): MagicalAudio {
  return {
    enabled: true,
    bgmEnabled: true,
    playClick: vi.fn(),
    playPlace: vi.fn(),
    playCoin: vi.fn(),
    playError: vi.fn(),
    playMagic: vi.fn(),
    playSpell: vi.fn(),
    playLevelUp: vi.fn(),
    playUpgrade: vi.fn(),
    playHarvest: vi.fn(),
    playHarvestBubble: vi.fn(),
    playMatchPop: vi.fn(),
    playSplash: vi.fn(),
    playOwl: vi.fn(),
    playSweep: vi.fn(),
    playWoodThump: vi.fn(),
    playDemolish: vi.fn(),
    unlock: vi.fn(),
    setBgmEnabled: vi.fn(),
    setSfxEnabled: vi.fn(),
    updateSoundscape: vi.fn(),
    tickBgmCrossfade: vi.fn(),
  } as unknown as MagicalAudio;
}

function findFreeGrassTile(sim: ParkSimulation): { gx: number; gy: number } {
  const unlocked = new Set(sim.state.unlockedZones);
  for (let y = 26; y < 60; y++) {
    for (let x = 26; x < 60; x++) {
      const cell = sim.grid[y]?.[x];
      if (
        cell &&
        unlocked.has(cell.zoneId) &&
        cell.terrain === 'grass' &&
        cell.path === 'none' &&
        !cell.buildingUid &&
        !sim.state.tileOverrides[`${x},${y}`]
      ) {
        return { gx: x, gy: y };
      }
    }
  }
  return { gx: -1, gy: -1 };
}

describe('Phase 3 — Economy Integrity, Save Hardening, Clock Rollback & Architecture', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  describe('Track 3A — Farm Score Persisted Daily Caps & Clock Rollback Guard', () => {
    it('isCalendarDayAdvanced rejects clock rollback and accepts strict forward dates', () => {
      expect(isCalendarDayAdvanced('2026-12-06', '2026-12-05')).toBe(false);
      expect(isCalendarDayAdvanced('2026-12-06', '2026-12-06')).toBe(false);
      expect(isCalendarDayAdvanced('2026-12-06', '2025-01-01')).toBe(false);
      expect(isCalendarDayAdvanced('2026-12-06', '2026-12-07')).toBe(true);
      expect(isCalendarDayAdvanced('2026-12-31', '2027-01-01')).toBe(true);
      expect(isCalendarDayAdvanced('', '2026-12-06')).toBe(true);
    });

    it('persists per-kind daily XP caps across save/reload and refuses to reset on clock rollback', () => {
      const day6 = new Date('2026-12-06T10:00:00Z').getTime();
      const day5 = new Date('2026-12-05T10:00:00Z').getTime();
      const day7 = new Date('2026-12-07T10:00:00Z').getTime();

      const sim = new ParkSimulation(createMockAudio());
      sim.state.sandboxMode = false;

      // Exhaust roadside_sale daily subcap (240 XP max; 12 XP each => 20 calls; still below 400 total daily commerce cap!)
      for (let i = 0; i < 25; i++) {
        recordFarmScoreAction(sim, 'roadside_sale', { nowMs: day6 });
      }
      const cappedBeforeReload = recordFarmScoreAction(sim, 'roadside_sale', { nowMs: day6 });
      expect(cappedBeforeReload.xpAdded).toBe(0);
      expect(sim.state.farmScore?.dailyKindXp?.roadside_sale).toBe(240);
      expect(sim.state.farmScore?.dailyCommerceXp).toBe(240);

      // Simulate full JSON save + reload into a fresh ParkSimulation via migrateLoadedState on the same calendar day
      vi.spyOn(Date, 'now').mockReturnValue(day6);
      const reloadedSim = new ParkSimulation(createMockAudio());
      reloadedSim.state = migrateLoadedState(JSON.parse(JSON.stringify(sim.state)));
      expect(reloadedSim.state.farmScore?.dailyKindXp?.roadside_sale).toBe(240);

      // Must remain capped immediately after reload on the same day (WeakMap bug is gone!)
      const afterReloadSameDay = recordFarmScoreAction(reloadedSim, 'roadside_sale', { nowMs: day6 });
      expect(afterReloadSameDay.xpAdded).toBe(0);

      // Rolling the system clock backward by 1 day MUST NOT reset daily caps
      const afterClockRollback = recordFarmScoreAction(reloadedSim, 'roadside_sale', { nowMs: day5 });
      expect(afterClockRollback.xpAdded).toBe(0);
      expect(reloadedSim.state.farmScore?.dailyCommerceDayKey).toBe('2026-12-06');

      // Advancing forward to next calendar day resets daily caps cleanly
      const nextDay = recordFarmScoreAction(reloadedSim, 'roadside_sale', { nowMs: day7 });
      expect(nextDay.xpAdded).toBe(12);
      expect(reloadedSim.state.farmScore?.dailyCommerceDayKey).toBe('2026-12-07');
      expect(reloadedSim.state.farmScore?.streakDays).toBe(2);
      expect(reloadedSim.state.farmScore?.lastActiveDayKey).toBe('2026-12-07');

      // Rolling clock back again MUST NOT reset streakDays or overwrite lastActiveDayKey
      recordFarmScoreAction(reloadedSim, 'owl_order', { nowMs: day5 });
      expect(reloadedSim.state.farmScore?.streakDays).toBe(2);
      expect(reloadedSim.state.farmScore?.lastActiveDayKey).toBe('2026-12-07');
    });

    it('sanitizeFarmScoreState strips invalid dailyKindXp keys and NaN/Infinity values', () => {
      const cleaned = sanitizeFarmScoreState(
        {
          totalSeasonXp: Number.POSITIVE_INFINITY,
          dailyCommerceDayKey: '2026-12-06',
          dailyCommerceXp: Number.NaN,
          dailyKindXp: {
            roadside_sale: 120.7,
            visitor_sale: Number.NaN,
            bogus_key: 500,
          },
        },
        new Date('2026-12-06T10:00:00Z').getTime()
      );
      expect(cleaned).toBeDefined();
      expect(Number.isFinite(cleaned!.totalSeasonXp)).toBe(true);
      expect(cleaned!.dailyCommerceXp).toBe(0);
      expect(cleaned!.dailyKindXp).toEqual({ roadside_sale: 120 });
    });

    it('garden quest claim toast reports actual farmScore xpAdded (omitting bonus when capped)', () => {
      const sim = new ParkSimulation(createMockAudio());
      sim.state.sandboxMode = false;
      const toasts: string[] = [];
      sim.onToast = (msg) => toasts.push(msg);

      // Saturate daily commerce cap before claiming garden quest
      const now = Date.now();
      const fs = ensureFarmScoreState(sim.state, now);
      fs.dailyCommerceXp = FARM_DAILY_COMMERCE_XP_CAP;

      const q = sim.state.gardenQuests?.[0];
      expect(q).toBeDefined();
      q!.progress = q!.targetAmount;
      q!.completed = true;
      q!.claimed = false;

      const ok = sim.claimQuest(q!.id);
      expect(ok).toBe(true);
      expect(toasts.length).toBeGreaterThan(0);
      // Since daily commerce XP was already at 400 cap, toast must NOT lie about "+22 Điểm Mùa Vụ"
      expect(toasts.at(-1)).not.toContain('Điểm Mùa Vụ');
    });
  });

  describe('Track 3B — Economy Exploit Closures, Neighbor State Sync & Save Sanitization', () => {
    it('Molly tutorial step 3 hen subsidy does NOT zero player wallet and prevents free-hen demolish exploit', () => {
      const sim = new ParkSimulation(createMockAudio());
      sim.state.sandboxMode = false;
      const hen = PASTURE_ANIMALS.burrow_hen;

      // Put player on Molly tutorial 'pasture_harvest_and_stock' step with wallet below hen.cost (e.g. 200 S)
      const pastureStepIndex = TUTORIAL_STEPS.findIndex((s) => s.id === 'pasture_harvest_and_stock');
      expect(pastureStepIndex).toBeGreaterThanOrEqual(0);
      sim.state.tutorial = {
        active: true,
        skipped: false,
        stepIndex: pastureStepIndex,
        stepId: 'pasture_harvest_and_stock',
        claimedSteps: [pastureStepIndex],
      };
      sim.state.galleons = 200;

      // Clear starter hen first (must refund 0 S because starter hen has pasturePaidSickle = 0!)
      const starterPasture = sim.state.buildings.find((b) => b.pastureAnimalId === 'burrow_hen');
      expect(starterPasture).toBeDefined();
      expect(starterPasture!.pasturePaidSickle).toBe(0);
      const beforeClearStarter = sim.state.galleons;
      expect(sim.clearAnimalFromPasture(starterPasture!.uid).ok).toBe(true);
      expect(sim.state.galleons).toBe(beforeClearStarter); // 0 S refund on free starter hen!

      // Stock a subsidized tutorial hen while wallet is 200 S (< hen.cost)
      expect(sim.stockAnimalOnPasture(starterPasture!.uid, 'burrow_hen').ok).toBe(true);
      expect(sim.state.galleons).toBe(200); // Wallet MUST remain intact, NOT zeroed!
      expect(starterPasture!.pasturePaidSickle).toBe(0);

      // Clearing that subsidized hen must also refund 0 S
      expect(sim.clearAnimalFromPasture(starterPasture!.uid).ok).toBe(true);
      expect(sim.state.galleons).toBe(200);

      // Outside tutorial: paying full hen.cost records pasturePaidSickle and refunds 50%
      sim.state.tutorial = {
        active: false,
        skipped: false,
        stepIndex: TUTORIAL_STEPS.length,
        stepId: TUTORIAL_STEPS[TUTORIAL_STEPS.length - 1].id,
        claimedSteps: [],
        completedAt: Date.now(),
      };
      sim.state.galleons = hen.cost + 500;
      sim.pendingDemolishRefundSickles = 0;
      expect(sim.stockAnimalOnPasture(starterPasture!.uid, 'burrow_hen').ok).toBe(true);
      expect(sim.state.galleons).toBe(500);
      expect(starterPasture!.pasturePaidSickle).toBe(hen.cost);

      sim.batchOperationActive = true;
      expect(sim.clearAnimalFromPasture(starterPasture!.uid).ok).toBe(true);
      const expectedRefund = Math.round(hen.cost * 0.5);
      expect(sim.state.galleons).toBe(500 + expectedRefund);
      expect(sim.pendingDemolishRefundSickles).toBe(expectedRefund);
      sim.batchOperationActive = false;
      sim.saveToStorage();
      expect(sim.pendingDemolishRefundSickles).toBe(0);
      expect(sim.state.economyIntegrity?.anomalyCount ?? 0).toBe(0);

      // Restarting Molly tutorial gifts a free burrow_hen that MUST carry pasturePaidSickle = 0 (no infinite Sickle loop!)
      sim.state.galleons = 1_000;
      sim.restartTutorial();
      const restartedPasture = sim.state.buildings.find((b) => b.pastureAnimalId === 'burrow_hen');
      expect(restartedPasture).toBeDefined();
      expect(restartedPasture!.pasturePaidSickle).toBe(0);
      expect(sim.clearAnimalFromPasture(restartedPasture!.uid).ok).toBe(true);
      expect(sim.state.galleons).toBe(1_000); // 0 S refund on free tutorial-restart hen!
    });

    it('paid path tileOverrides.paidSickle survives prepareGameStateForPersistence + migrateLoadedState (including sandbox 0 S)', () => {
      const sim = new ParkSimulation(createMockAudio());
      sim.state.sandboxMode = false;
      sim.state.galleons = 200_000;
      sim.state.level = 50;

      const pathDef = getCatalogItem('path_golden_yellow_brick') ?? getCatalogItem('path_cobble');
      expect(pathDef).toBeDefined();
      expect(pathDef!.cost).toBeGreaterThan(0);

      const tile1 = findFreeGrassTile(sim);
      expect(tile1.gx).toBeGreaterThanOrEqual(0);
      expect(sim.placeItem(pathDef!, tile1.gx, tile1.gy, 0)).toBe(true);
      const key1 = `${tile1.gx},${tile1.gy}`;

      // Place a 2nd path in sandbox mode (paidSickle = 0)
      sim.state.sandboxMode = true;
      const tile2 = findFreeGrassTile(sim);
      expect(tile2.gx).toBeGreaterThanOrEqual(0);
      expect(sim.placeItem(pathDef!, tile2.gx, tile2.gy, 0)).toBe(true);
      const key2 = `${tile2.gx},${tile2.gy}`;
      sim.state.sandboxMode = false;

      // Full save -> JSON -> reload pipeline
      const persisted = prepareGameStateForPersistence(sim.state);
      const reloaded = migrateLoadedState(JSON.parse(JSON.stringify(persisted)));
      expect(reloaded.tileOverrides[key1]?.paidSickle).toBe(pathDef!.cost);
      expect(reloaded.tileOverrides[key2]?.paidSickle).toBe(0);

      // Demolish both after reload: paid path refunds 65%, sandbox path refunds 0 S (NOT 3 S!)
      const sim2 = new ParkSimulation(createMockAudio());
      sim2.state = reloaded;
      sim2.state.sandboxMode = false;
      sim2.rebuildGrid();

      const walletBeforePaid = sim2.state.galleons;
      expect(sim2.removeAtTile(tile1.gx, tile1.gy)).toBe(true);
      expect(sim2.state.galleons).toBe(walletBeforePaid + Math.max(3, Math.round(pathDef!.cost * 0.65)));

      const walletBeforeSandbox = sim2.state.galleons;
      expect(sim2.removeAtTile(tile2.gx, tile2.gy)).toBe(true);
      expect(sim2.state.galleons).toBe(walletBeforeSandbox); // 0 S refund!
    });

    it('demolishing a paid path refunds 65% of actual paidSickle and passes economy anti-cheat', () => {
      const sim = new ParkSimulation(createMockAudio());
      sim.state.sandboxMode = false;
      sim.state.galleons = 200_000;
      sim.state.level = 50;

      const pathDef = getCatalogItem('path_golden_yellow_brick') ?? getCatalogItem('path_cobble');
      expect(pathDef).toBeDefined();
      expect(pathDef!.cost).toBeGreaterThan(0);

      const { gx, gy } = findFreeGrassTile(sim);
      expect(gx).toBeGreaterThanOrEqual(0);

      const beforePlace = structuredClone(sim.state);
      const placed = sim.placeItem(pathDef!, gx, gy, 0);
      expect(placed).toBe(true);

      const tileKey = `${gx},${gy}`;
      expect(sim.state.tileOverrides[tileKey]?.paidSickle).toBe(pathDef!.cost);
      const afterPlaceGalleons = sim.state.galleons;

      sim.pendingDemolishRefundSickles = 0;
      const beforeRemove = structuredClone(sim.state);
      const removed = sim.removeAtTile(gx, gy);
      expect(removed).toBe(true);

      const expectedRefund = Math.max(3, Math.round(pathDef!.cost * 0.65));
      expect(sim.state.galleons).toBe(afterPlaceGalleons + expectedRefund);
      expect(sim.pendingDemolishRefundSickles).toBe(expectedRefund);

      // Anti-cheat delta check must stay green with pendingDemolishRefundSickles
      const check = verifyFarmEconomyDelta(beforeRemove, sim.state, 1_000, {
        allowDemolishRefundSickles: sim.pendingDemolishRefundSickles,
      });
      expect(check.ok).toBe(true);
      expect(beforePlace.galleons - sim.state.galleons).toBe(pathDef!.cost - expectedRefund);
    });

    it('lifecycleSyncPlayerPrimitivesToHomeState preserves modern state fields across neighbor visits', () => {
      const sim = new ParkSimulation(createMockAudio());
      const home = structuredClone(sim.state);

      sim.state.quizStreakShields = 3;
      sim.state.owlRerollDaily = { dayKey: '2026-12-06', count: 2 };
      sim.state.collectedCards = { dumbledore: 1, harry_potter: 2 };
      sim.state.activeMinigameResume = {
        dialog: 'match3',
        mode: 'match3',
        stage: 42,
        savedAt: 1_700_000_000_000,
      };
      sim.state.growGarden = {
        ...sim.state.growGarden!,
        gearInventory: { ...(sim.state.growGarden?.gearInventory ?? {}), sprinkler_basic: 7 },
      };
      sim.state.harvestMoon = {
        ...sim.state.harvestMoon!,
        mineStamina: 77,
      };

      sim.homeStateWhileVisiting = home;
      lifecycleSyncPlayerPrimitivesToHomeState(sim);

      expect(home.quizStreakShields).toBe(3);
      expect(home.owlRerollDaily).toEqual({ dayKey: '2026-12-06', count: 2 });
      expect(home.collectedCards).toEqual({ dumbledore: 1, harry_potter: 2 });
      expect(home.activeMinigameResume).toEqual({
        dialog: 'match3',
        mode: 'match3',
        stage: 42,
        savedAt: 1_700_000_000_000,
      });
      expect(home.growGarden?.gearInventory.sprinkler_basic).toBe(7);
      expect(home.harvestMoon?.mineStamina).toBe(77);
    });

    it('migrateLoadedState sanitizes NaN and Infinity across timestamps, supply, finance, and stats', () => {
      const poisoned = structuredClone(new ParkSimulation(createMockAudio()).state);
      poisoned.lastSavedAt = Number.NaN;
      poisoned.finance.harvestRevenue = Number.POSITIVE_INFINITY;
      poisoned.finance.constructionSpent = Number.NaN;
      poisoned.stats.totalSickleHarvested = Number.NaN;
      poisoned.stats.pathsPlaced = Number.POSITIVE_INFINITY;
      poisoned.supply.butterbeerBoostEndsAt = Number.NaN;
      poisoned.supply.cargoTrainIndex = Number.NaN;
      poisoned.supply.ingredients.mandrake_leaf = Number.NaN;
      poisoned.supply.goods.aged_butterbeer = Number.POSITIVE_INFINITY;
      if (poisoned.buildings[0]) {
        poisoned.buildings[0].constructEndsAt = Number.NaN;
        poisoned.buildings[0].lastTickAt = Number.POSITIVE_INFINITY;
        poisoned.buildings[0].cropPlantedAt = Number.NaN;
        poisoned.buildings[0].cropReadyAt = Number.NEGATIVE_INFINITY;
        poisoned.buildings[0].pastureStockedAt = Number.NaN;
        poisoned.buildings[0].pastureReadyAt = Number.POSITIVE_INFINITY;
        poisoned.buildings[0].pasturePaidSickle = Number.NaN;
      }

      const safe = migrateLoadedState(poisoned);
      expect(Number.isFinite(safe.lastSavedAt)).toBe(true);
      expect(Number.isFinite(safe.finance.harvestRevenue)).toBe(true);
      expect(Number.isFinite(safe.finance.constructionSpent)).toBe(true);
      expect(Number.isFinite(safe.stats.totalSickleHarvested)).toBe(true);
      expect(Number.isFinite(safe.stats.pathsPlaced)).toBe(true);
      expect(Number.isFinite(safe.supply.butterbeerBoostEndsAt)).toBe(true);
      expect(safe.supply.cargoTrainIndex).toBeGreaterThanOrEqual(1);
      expect(Number.isFinite(safe.supply.ingredients.mandrake_leaf)).toBe(true);
      expect(Number.isFinite(safe.supply.goods.aged_butterbeer)).toBe(true);
      expect(safe.buildings[0].constructEndsAt).toBe(0);
      expect(Number.isFinite(safe.buildings[0].lastTickAt)).toBe(true);
      expect(safe.buildings[0].cropPlantedAt).toBeUndefined();
      expect(safe.buildings[0].cropReadyAt).toBeUndefined();
      expect(safe.buildings[0].pastureStockedAt).toBeUndefined();
      expect(safe.buildings[0].pastureReadyAt).toBeUndefined();
      expect(safe.buildings[0].pasturePaidSickle).toBeUndefined();
    });
  });

  describe('Core Module Coverage — buildTransactions, hpvn/social, bridge & GPU FX', () => {
    it('buildTransactions stroke cancel rolls back wallet and tiles without polluting undo stack; commit supports undo/redo', () => {
      const sim = new ParkSimulation(createMockAudio());
      sim.state.sandboxMode = false;
      sim.state.galleons = 100_000;
      const pathDef = getCatalogItem('path_cobble')!;

      const { gx, gy } = findFreeGrassTile(sim);
      expect(gx).toBeGreaterThanOrEqual(0);

      // 1) Stroke begin -> place -> cancel restores exact state & leaves undo empty
      const startGalleons = sim.state.galleons;
      buildTxnBeginStroke(sim);
      expect(sim.placeItem(pathDef, gx, gy, 0)).toBe(true);
      expect(sim.state.galleons).toBe(startGalleons - pathDef.cost);
      buildTxnCancelStroke(sim);
      expect(sim.state.galleons).toBe(startGalleons);
      expect(sim.state.tileOverrides[`${gx},${gy}`]).toBeUndefined();
      expect(buildTxnCanUndo(sim)).toBe(false);

      // 2) Stroke begin -> place -> commit -> undo -> redo
      buildTxnBeginStroke(sim);
      expect(sim.placeItem(pathDef, gx, gy, 0)).toBe(true);
      buildTxnCommitStroke(sim);
      expect(buildTxnCanUndo(sim)).toBe(true);
      expect(sim.state.galleons).toBe(startGalleons - pathDef.cost);

      expect(buildTxnUndo(sim)).toBe(true);
      expect(sim.state.galleons).toBe(startGalleons);
      expect(sim.state.tileOverrides[`${gx},${gy}`]).toBeUndefined();
      expect(buildTxnCanRedo(sim)).toBe(true);

      expect(buildTxnRedo(sim)).toBe(true);
      expect(sim.state.galleons).toBe(startGalleons - pathDef.cost);
      expect(sim.state.tileOverrides[`${gx},${gy}`]?.path).toBeDefined();
    });

    it('bridge error classification and retry backoff stay deterministic', () => {
      expect(classifySaveError({ code: 'FUNCTIONS/SESSION_REPLACED' })).toBe('replaced');
      expect(classifySaveError({ code: 'TOO_LARGE' })).toBe('too-big');
      expect(classifySaveError({ message: 'network timeout' })).toBe('retryable');
      expect(computeSaveRetryDelayMs(0)).toBe(4_000);
      expect(computeSaveRetryDelayMs(1)).toBe(8_000);
      expect(computeSaveRetryDelayMs(4)).toBe(60_000);
      expect(computeSaveRetryDelayMs(99)).toBe(60_000);
    });

    it('bridge flushFarmSave(true) dispatches synchronously when idle and strictly serializes behind same-tick flush(false)', async () => {
      vi.resetModules();
      const posted: Array<{ msg: Record<string, unknown>; targetOrigin: string }> = [];
      const messageListeners: Array<(ev: MessageEvent) => void> = [];
      const nonce = 'ticket_nonce_123456';
      const handoff = JSON.stringify({
        uid: 'u_test_1',
        displayName: 'Test Wizard',
        house: 'gryffindor',
        nonce,
        issuedAt: Date.now(),
      });
      const fakeParent = {
        postMessage: vi.fn((msg: Record<string, unknown>, targetOrigin: string) => {
          posted.push({ msg, targetOrigin });
        }),
      };
      const fakeWindow = {
        parent: fakeParent,
        setTimeout,
        clearTimeout,
        history: { replaceState: vi.fn() },
        addEventListener: vi.fn((type: string, fn: (ev: MessageEvent) => void) => {
          if (type === 'message') messageListeners.push(fn);
        }),
        removeEventListener: vi.fn(),
      };
      vi.stubGlobal('document', {
        referrer: 'https://hpvn.example/play',
        documentElement: { style: { setProperty: vi.fn() } },
      });
      vi.stubGlobal('location', {
        pathname: '/game/trang-trai-hang-soc/',
        search: '',
        hash: `#hpvn-handoff=${encodeURIComponent(handoff)}&hpvn-ticket=${encodeURIComponent(nonce)}`,
        hostname: 'hpvn.example',
      });
      vi.stubGlobal('window', fakeWindow);
      vi.stubGlobal('addEventListener', fakeWindow.addEventListener);

      const bridgeMod = await import('../../hpvn/bridge');
      const replyLast = (result: unknown = { ok: true }) => {
        const last = posted.at(-1);
        expect(last).toBeDefined();
        const ev = {
          source: fakeParent,
          origin: 'https://hpvn.example',
          data: {
            channel: 'hpvn-game',
            nonce,
            id: last!.msg.id,
            result,
          },
        } as unknown as MessageEvent;
        for (const fn of messageListeners) fn(ev);
      };

      // Case 1: Idle urgent flush dispatches postMessage SYNCHRONOUSLY before awaiting microtasks
      bridgeMod.queueFarmSave('{"v":1,"seq":1}');
      const pSync = bridgeMod.flushFarmSave(true);
      expect(posted.length).toBe(1);
      expect(posted[0].msg.save).toBe('{"v":1,"seq":1}');
      replyLast({ ok: true });
      await pSync;

      // Case 2: Non-urgent flush(false) followed ON THE SAME TICK by urgent flush(true) must serialize strictly (no duplicate PoP nonces!)
      posted.length = 0;
      bridgeMod.enqueueProofOfPlay({
        v: 1,
        gameId: 'match3',
        stage: 1,
        seed: 42,
        nonce: 'pop_nonce_unique_001',
        startedAt: Date.now() - 10_000,
        elapsedMs: 10_000,
        moveCount: 4,
        stride: 1,
        sessionScore: 500,
        chainHi: 1,
        chainLo: 2,
        packedStepsHex: 'deadbeef',
      });
      bridgeMod.queueFarmSave('{"v":1,"seq":2}');
      const p1 = bridgeMod.flushFarmSave(false);
      bridgeMod.queueFarmSave('{"v":1,"seq":3}');
      const p2 = bridgeMod.flushFarmSave(true);

      // Same tick BEFORE microtasks: neither save2 nor save1 raced synchronously!
      expect(posted.length).toBe(0);

      // Drain microtask queue -> ONLY save1 dispatches with the PoP nonce
      await Promise.resolve();
      await Promise.resolve();
      expect(posted.length).toBe(1);
      const firstMsg = posted[0].msg as { save?: string; proofOfPlays?: Array<{ nonce: string }> };
      expect(firstMsg.save).toBe('{"v":1,"seq":2}');
      expect(firstMsg.proofOfPlays?.map((x) => x.nonce)).toEqual(['pop_nonce_unique_001']);

      // Ack save1 -> now save2 dispatches WITHOUT duplicating the already-acked PoP nonce
      replyLast({ ok: true });
      await p1;
      await Promise.resolve();
      expect(posted.length).toBe(2);
      const secondMsg = posted[1].msg as { save?: string; proofOfPlays?: Array<{ nonce: string }> };
      expect(secondMsg.save).toBe('{"v":1,"seq":3}');
      expect(secondMsg.proofOfPlays).toBeUndefined();

      replyLast({ ok: true });
      await p2;
    });

    it('hpvn/social handles offline/unsupported stand-buy & coop-crate gracefully', async () => {
      const standRes = await hpvnSocial.authoritativeClient.buyRoadsideStand({
        hostUid: 'friend_1',
        slotIndex: 0,
        itemId: 'wheat',
        qty: 2,
        totalSickle: 500,
        requestId: 'req_test_1',
      });
      expect(standRes.status).toBe('unsupported');

      const coopRes = await hpvnSocial.authoritativeClient.fetchCoopCrate({
        weekKey: '2026-W49',
      });
      expect(coopRes.status).toBe('unsupported');
    });

    it('MinigameGpuFxBatcher caches uViewportLoc, clamps DPR <= 2, handles context loss, and deletes quadBuf on destroy', () => {
      const deletedBuffers: unknown[] = [];
      const deletedPrograms: unknown[] = [];
      const deletedVaos: unknown[] = [];
      let getUniformCalls = 0;

      const fakeQuadBuf = { tag: 'quadBuf' };
      const fakeInstBuf = { tag: 'instBuf' };
      let bufIdx = 0;
      const fakeProg = { tag: 'prog' };
      const fakeVao = { tag: 'vao' };
      const fakeLoc = { tag: 'uViewport' };

      const fakeGl = {
        VERTEX_SHADER: 1,
        FRAGMENT_SHADER: 2,
        LINK_STATUS: 3,
        ARRAY_BUFFER: 4,
        STATIC_DRAW: 5,
        DYNAMIC_DRAW: 6,
        FLOAT: 7,
        COLOR_BUFFER_BIT: 8,
        BLEND: 9,
        ONE: 10,
        TRIANGLE_STRIP: 11,
        createShader: vi.fn(() => ({})),
        shaderSource: vi.fn(),
        compileShader: vi.fn(),
        createProgram: vi.fn(() => fakeProg),
        attachShader: vi.fn(),
        linkProgram: vi.fn(),
        deleteShader: vi.fn(),
        getProgramParameter: vi.fn(() => true),
        deleteProgram: vi.fn((p) => deletedPrograms.push(p)),
        createBuffer: vi.fn(() => (bufIdx++ === 0 ? fakeQuadBuf : fakeInstBuf)),
        bindBuffer: vi.fn(),
        bufferData: vi.fn(),
        bufferSubData: vi.fn(),
        deleteBuffer: vi.fn((b) => deletedBuffers.push(b)),
        createVertexArray: vi.fn(() => fakeVao),
        bindVertexArray: vi.fn(),
        deleteVertexArray: vi.fn((v) => deletedVaos.push(v)),
        enableVertexAttribArray: vi.fn(),
        vertexAttribPointer: vi.fn(),
        vertexAttribDivisor: vi.fn(),
        getUniformLocation: vi.fn(() => {
          getUniformCalls++;
          return fakeLoc;
        }),
        viewport: vi.fn(),
        clearColor: vi.fn(),
        clear: vi.fn(),
        enable: vi.fn(),
        blendFunc: vi.fn(),
        useProgram: vi.fn(),
        uniform2f: vi.fn(),
        drawArraysInstanced: vi.fn(),
      };

      const listeners = new Map<string, EventListener>();
      const fakeCanvas = {
        className: '',
        width: 0,
        height: 0,
        style: { cssText: '', display: '' },
        setAttribute: vi.fn(),
        getContext: vi.fn(() => fakeGl),
        addEventListener: vi.fn((type: string, fn: EventListener) => listeners.set(type, fn)),
        removeEventListener: vi.fn((type: string) => listeners.delete(type)),
        remove: vi.fn(),
      };
      const fakeHost = { appendChild: vi.fn() } as unknown as HTMLElement;

      const rafCallbacks: FrameRequestCallback[] = [];
      vi.stubGlobal('document', { createElement: vi.fn(() => fakeCanvas) });
      vi.stubGlobal('window', {
        innerWidth: 400,
        innerHeight: 800,
        devicePixelRatio: 3, // Should clamp to 2
        matchMedia: () => ({ matches: false }),
      });
      vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
        rafCallbacks.push(cb);
        return rafCallbacks.length;
      });
      vi.stubGlobal('cancelAnimationFrame', vi.fn());

      const batcher = new MinigameGpuFxBatcher(fakeHost);
      batcher.spawnStarburst(100, 120, 6, 0);
      expect(getUniformCalls).toBe(1);
      expect(listeners.has('webglcontextlost')).toBe(true);

      // Run 2 ticks: uniform location MUST remain cached (still 1 call), canvas sized at clamped DPR=2
      rafCallbacks.shift()?.(16);
      rafCallbacks.shift()?.(32);
      expect(getUniformCalls).toBe(1);
      expect(fakeCanvas.width).toBe(800); // 400 * 2
      expect(fakeCanvas.height).toBe(1600); // 800 * 2

      // Destroy must release BOTH quadBuf and instanceBuf, plus vao & program
      batcher.destroy();
      expect(deletedBuffers).toContain(fakeQuadBuf);
      expect(deletedBuffers).toContain(fakeInstBuf);
      expect(deletedVaos).toContain(fakeVao);
      expect(deletedPrograms).toContain(fakeProg);
      expect(listeners.has('webglcontextlost')).toBe(false);
    });
  });

  describe('Track 3C & 3D — Asset Integrity, Smooth Audio Crossfade & Bundle Hygiene', () => {
    it('loads ui_gift_box via WORLD_OVERLAY_SPRITE_PATHS while preserving 606 SPRITE_KEYS', async () => {
      const { fs, path, rootDir } = await loadNodeFsAndPath();
      expect(SPRITE_KEYS.length).toBe(606);
      expect(WORLD_OVERLAY_SPRITE_PATHS.ui_gift_box).toBe(
        '/game/trang-trai-hang-soc/sprites/ui_gift_box.webp'
      );
      expect(fs.existsSync(path.join(rootDir, 'public/sprites/ui_gift_box.webp'))).toBe(true);
    });

    it('audio.tickBgmCrossfade smoothly ramps BGM and propagates modal ducking & bus volume after fade settles', () => {
      const audio = new MagicalAudio();
      const fakeDeckA = {
        volume: 0,
        paused: false,
        currentTime: 0,
        pause: vi.fn(),
        play: vi.fn(() => Promise.resolve()),
      };
      const internal = audio as unknown as {
        unlocked: boolean;
        bgmEnabled: boolean;
        bgmFileAvailable: boolean;
        externalBgmActive: boolean;
        slotA: { audio: typeof fakeDeckA; gain: number; targetGain: number; mood: string | null };
        ceiling: { triggerIntensityPulse: (v: number) => void; getEffectiveBusGain: (b: 'music') => number };
      };
      internal.unlocked = true;
      internal.bgmEnabled = true;
      internal.bgmFileAvailable = true;
      internal.externalBgmActive = false;
      internal.slotA.audio = fakeDeckA;
      internal.slotA.mood = 'day';
      internal.slotA.gain = 0;
      internal.slotA.targetGain = 1;

      // 1) Ramp up smoothly over multiple 60fps ticks until settled at targetGain = 1
      for (let i = 0; i < 30; i++) audio.tickBgmCrossfade(0.05);
      expect(internal.slotA.gain).toBe(1);
      const settledVol = fakeDeckA.volume;
      expect(settledVol).toBeGreaterThan(0.2);

      // 2) After gain === targetGain, setModalMuffle(true) smoothly ducks BGM on subsequent 60fps ticks
      audio.setModalMuffle(true);
      for (let i = 0; i < 10; i++) audio.tickBgmCrossfade(0.05);
      expect(fakeDeckA.volume).toBeLessThan(settledVol);

      // 3) Restoring unmuffled + changing music bus volume MUST propagate immediately
      audio.setModalMuffle(false);
      for (let i = 0; i < 10; i++) audio.tickBgmCrossfade(0.05);
      audio.setBusVolume('music', 0.25);
      const quarterVol = fakeDeckA.volume;
      expect(quarterVol).toBeLessThan(settledVol * 0.4);

      // 4) Intensity pulse changing musicBus after settled MUST still update volume on next tickBgmCrossfade
      audio.setBusVolume('music', 1.0);
      const prePulseVol = fakeDeckA.volume;
      internal.ceiling.triggerIntensityPulse(0.4);
      audio.tickBgmCrossfade(0.05);
      expect(fakeDeckA.volume).not.toBe(prePulseVol);
    });

    it('enforces zero Playfair font files, zero PNG in public/, lazy puzzleArcadeBonus.css, eager #secondaryMapToolsBar mobile CSS, and zero TileMatchZenEngine in UI', async () => {
      const { fs, path, rootDir } = await loadNodeFsAndPath();
      const fontsDir = path.join(rootDir, 'public/fonts');
      const playfairFiles = fs
        .readdirSync(fontsDir)
        .filter((f: string) => /playfair/i.test(f));
      expect(playfairFiles).toEqual([]);

      const fontsCss = fs.readFileSync(path.join(fontsDir, 'fonts.css'), 'utf8');
      expect(fontsCss).not.toMatch(/Playfair\s+Display/i);

      // Zero PNG/JPG/GIF anywhere under public/
      const forbiddenAssets: string[] = [];
      const walkPublic = (dir: string) => {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
          const full = path.join(dir, entry.name);
          if (entry.isDirectory()) walkPublic(full);
          else if (/\.(png|jpe?g|gif)$/i.test(entry.name)) {
            forbiddenAssets.push(path.relative(rootDir, full));
          }
        }
      };
      walkPublic(path.join(rootDir, 'public'));
      expect(forbiddenAssets).toEqual([]);

      // puzzleArcadeBonus.css must NOT be eagerly imported by src/main.ts
      const mainTs = fs.readFileSync(path.join(rootDir, 'src/main.ts'), 'utf8');
      expect(mainTs).not.toMatch(/import\s+['"]\.\/styles\/puzzleArcadeBonus\.css['"]/);

      // Mobile Build Mode toolbar (#secondaryMapToolsBar) rules must live in eager hpvnPolishAndDialogs.css, NOT lazy puzzleArcadeBonus.css
      const eagerCss = fs.readFileSync(path.join(rootDir, 'src/styles/hpvnPolishAndDialogs.css'), 'utf8');
      const lazyCss = fs.readFileSync(path.join(rootDir, 'src/styles/puzzleArcadeBonus.css'), 'utf8');
      expect(eagerCss).toContain('#secondaryMapToolsBar.secondary-map-tools-bar:not(.hidden)');
      expect(eagerCss).toContain('display: contents');
      expect(lazyCss).not.toContain('#secondaryMapToolsBar');

      // bridge.ts flush uses atomic pendingFlushCount serialization
      const bridgeTs = fs.readFileSync(path.join(rootDir, 'src/hpvn/bridge.ts'), 'utf8');
      expect(bridgeTs).toContain('pendingFlushCount += 1');
      expect(bridgeTs).toContain('urgent && pendingFlushCount === 1');

      // Zero TileMatchZenEngine references remaining in src/ui/
      const uiTileHits: string[] = [];
      const walkUi = (dir: string) => {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
          const full = path.join(dir, entry.name);
          if (entry.isDirectory()) walkUi(full);
          else if (entry.name.endsWith('.ts')) {
            const content = fs.readFileSync(full, 'utf8');
            if (content.includes('TileMatchZenEngine') || content.includes('drawTileMatchScene')) {
              uiTileHits.push(path.relative(rootDir, full));
            }
          }
        }
      };
      walkUi(path.join(rootDir, 'src/ui'));
      expect(uiTileHits).toEqual([]);
    });
  });
});
