import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getCatalogItem } from '../../data/catalog';
import { getMatch3LevelDef } from '../../data/match3Levels';
import { generateCandyHogwartsLevel } from '../../data/candyHogwartsLevels';
import {
  computeUnifiedMinigameSickleReward,
  getUnifiedMinigameBaseSickle,
  getUnifiedMinigameStageBaseSickle,
  UNIFIED_MINIGAME_BASE_SICKLE_STAGE_1,
  UNIFIED_MINIGAME_REPLAY_MAX_SICKLE,
  UNIFIED_MINIGAME_REPLAY_MIN_SICKLE,
  type UnifiedRewardMinigameId,
} from '../../data/minigameRewardPricing';
import { MagicalAudio } from '../../engine/audio';
import {
  BONUS_ARCADE_CHANNEL,
  BonusArcadeBridgeController,
} from '../../ui/bonusArcadeBridge';
import { captureEconomyBaseline, verifyFarmEconomyDelta } from '../economyIntegrity';
import { FishShooterEngine } from '../fishShooterEngine';
import { MasterJigsawEngine } from '../jigsawEngine';
import { MinesweeperEngine } from '../minesweeperEngine';
import { resolveHpvnAvatarSrc } from '../neighborSocial';
import { CreatureOnetEngine } from '../onetEngine';
import { ParkSimulation, setFarmStore } from '../simulation';
import { SAVE_KEY } from '../simulationData';
import { SudokuPuzzleEngine } from '../sudokuEngine';

const storageMap = new Map<string, string>();
vi.stubGlobal('localStorage', {
  getItem: (k: string) => storageMap.get(k) ?? null,
  setItem: (k: string, v: string) => storageMap.set(k, String(v)),
  removeItem: (k: string) => storageMap.delete(k),
  clear: () => storageMap.clear(),
});

function createMockAudio(): MagicalAudio {
  return new Proxy(
    {},
    {
      get: (_target, prop) => (prop === 'enabled' || prop === 'bgmEnabled' ? true : vi.fn()),
    }
  ) as unknown as MagicalAudio;
}

function createCleanSim(): ParkSimulation {
  const sim = new ParkSimulation(createMockAudio());
  sim.state.sandboxMode = false;
  sim.state.sandboxTainted = false;
  return sim;
}

describe('P0 Hardening & Unified Fair Minigame Sickle Rewards', () => {
  beforeEach(() => {
    storageMap.clear();
  });

  afterEach(() => {
    setFarmStore({
      read: () => globalThis.localStorage?.getItem(SAVE_KEY) ?? null,
      write: (json) => globalThis.localStorage?.setItem(SAVE_KEY, json),
    });
  });

  describe('1. Unified Fair Minigame Sickle Reward Curve across ALL 9 Minigames', () => {
    it('scales monotonically with clean 5-Sickle steps from Stage 1 (100 S) to Stage 7,777 (1,500 S)', () => {
      expect(UNIFIED_MINIGAME_BASE_SICKLE_STAGE_1).toBe(100);
      expect(getUnifiedMinigameStageBaseSickle(1)).toBe(100);
      expect(getUnifiedMinigameStageBaseSickle(10)).toBe(135);
      expect(getUnifiedMinigameStageBaseSickle(51)).toBe(300);
      expect(getUnifiedMinigameStageBaseSickle(101)).toBe(400);
      expect(getUnifiedMinigameStageBaseSickle(251)).toBe(700);
      expect(getUnifiedMinigameStageBaseSickle(777)).toBe(1100);
      expect(getUnifiedMinigameStageBaseSickle(7777)).toBe(1500);

      // Strictly non-decreasing across entire 1..7777 range
      let prev = 0;
      for (const st of [1, 2, 5, 10, 25, 50, 100, 250, 500, 777, 1500, 4000, 7777]) {
        const val = getUnifiedMinigameStageBaseSickle(st);
        expect(val).toBeGreaterThanOrEqual(prev);
        expect(val % 5).toBe(0);
        prev = val;
      }

      // Boss (1.35x) & Finale (1.60x) tier progression
      expect(getUnifiedMinigameBaseSickle(1, 'normal')).toBe(100);
      expect(getUnifiedMinigameBaseSickle(1, 'hard')).toBe(115);
      expect(getUnifiedMinigameBaseSickle(1, 'boss')).toBe(135);
      expect(getUnifiedMinigameBaseSickle(1, 'finale')).toBe(160);
    });

    it('awards identical baseline Stage 1 Sickle across all 8 non-Fish minigames, and +35% specialty Sickle for Fish Shooter', () => {
      const equalBaseGames: UnifiedRewardMinigameId[] = [
        'match3',
        'caro',
        'sudoku',
        'blocks',
        'jigsaw',
        'block_blast',
        'pvz',
        'bubble_shooter',
      ];
      for (const gid of equalBaseGames) {
        const res = computeUnifiedMinigameSickleReward({
          gameId: gid,
          stage: 1,
          isFirstClear: true,
          tier: 'normal',
          winStreak: 0,
        });
        expect(res.baseSickle).toBe(100);
        expect(res.specialtySickleBonus).toBe(0);
        expect(res.totalSickle).toBe(100);
      }

      // Fish Shooter (`chess`) keeps its documented +35% Sickle specialty on top of the exact same 100 S base
      const fishRes = computeUnifiedMinigameSickleReward({
        gameId: 'chess',
        stage: 1,
        isFirstClear: true,
        tier: 'normal',
        winStreak: 0,
      });
      expect(fishRes.baseSickle).toBe(100);
      expect(fishRes.specialtySickleBonus).toBe(35);
      expect(fishRes.totalSickle).toBe(135);

      // Replay payout is strictly uniform (35%, min 35 S, max 350 S) with zero boss/streak inflation
      for (const gid of equalBaseGames) {
        const r1 = computeUnifiedMinigameSickleReward({
          gameId: gid,
          stage: 1,
          isFirstClear: false,
          tier: 'boss',
          winStreak: 10,
          featuredBonusApplied: true,
        });
        expect(r1.totalSickle).toBe(UNIFIED_MINIGAME_REPLAY_MIN_SICKLE);
        const rMax = computeUnifiedMinigameSickleReward({
          gameId: gid,
          stage: 7777,
          isFirstClear: false,
          tier: 'finale',
        });
        expect(rMax.totalSickle).toBe(UNIFIED_MINIGAME_REPLAY_MAX_SICKLE);
      }
    });

    it('aligns stage preview definitions across Match-3, Candy Hogwarts, and all 5 Puzzle Arcade engines to 100 S at Stage 1', () => {
      expect(getMatch3LevelDef(1).goldReward).toBe(100);
      expect(generateCandyHogwartsLevel(1).rewardSickle).toBe(100);
      expect(new SudokuPuzzleEngine(1).reward.gold).toBe(100);
      expect(new MinesweeperEngine(1).reward.gold).toBe(100);
      expect(new FishShooterEngine(1).reward.gold).toBe(100);
      expect(new CreatureOnetEngine(1).reward.gold).toBe(100);
      expect(new MasterJigsawEngine(1).reward.gold).toBe(100);
    });

    it('settles fair unified Sickle payouts across Match-3, Puzzle Arcade, and Bonus Arcades in live ParkSimulation', () => {
      const simA = createCleanSim();
      const simB = createCleanSim();
      const simC = createCleanSim();
      const simD = createCleanSim();

      // Disable featured discipline differences so we compare pure normal Stage 1 parity
      simA.state.match3.winStreak = 0;
      simB.state.match3.winStreak = 0;
      simC.state.match3.winStreak = 0;
      simD.state.match3.winStreak = 0;

      const m3 = simA.completeMatch3LevelVictory(0, { skipCompetitiveScore: true });
      const mines = simB.completePuzzleArcadeVictory(
        'caro',
        new MinesweeperEngine(1).reward,
        { skipCompetitiveScore: true }
      );
      const bb = simC.completeBonusArcadeVictory('block_blast', {
        stage: 1,
        score: 500,
        combo: 1,
        isBoss: false,
        runId: 'fair_parity_bb_1',
      });
      const bs = simD.completeBonusArcadeVictory('bubble_shooter', {
        stage: 1,
        score: 500,
        combo: 1,
        isBoss: false,
        runId: 'fair_parity_bs_1',
      });

      expect(m3.goldEarned).toBe(100);
      expect(mines.goldEarned).toBe(100);
      expect(bb.sickleEarned).toBe(100);
      expect(bs.sickleEarned).toBe(100);

      // Exact preview vs settlement parity on Milestone Boss Stage 25 & Season Finale Stage 111
      const sim25Mines = createCleanSim();
      sim25Mines.state.match3.winStreak = 0;
      sim25Mines.state.puzzleArcade.caroStage = 25;
      sim25Mines.state.puzzleArcade.caroCleared = 24;
      const mines25 = new MinesweeperEngine(25);
      expect(mines25.reward.gold).toBe(265);
      const mines25Win = sim25Mines.completePuzzleArcadeVictory('caro', mines25.reward, {
        skipCompetitiveScore: true,
      });
      expect(mines25Win.goldEarned).toBe(mines25.reward.gold);

      const sim25Sudoku = createCleanSim();
      sim25Sudoku.state.match3.winStreak = 0;
      sim25Sudoku.state.puzzleArcade.sudokuStage = 25;
      sim25Sudoku.state.puzzleArcade.sudokuCleared = 24;
      const sudoku25 = new SudokuPuzzleEngine(25);
      expect(sudoku25.reward.gold).toBe(265);
      const sudoku25Win = sim25Sudoku.completePuzzleArcadeVictory('sudoku', sudoku25.reward, {
        skipCompetitiveScore: true,
      });
      expect(sudoku25Win.goldEarned).toBe(sudoku25.reward.gold);

      const sim111M3 = createCleanSim();
      sim111M3.state.match3.winStreak = 0;
      sim111M3.state.match3.currentLevel = 111;
      sim111M3.state.match3.maxClearedLevel = 110;
      const candy111 = generateCandyHogwartsLevel(111);
      const m3Def111 = getMatch3LevelDef(111);
      const m3Win111 = sim111M3.completeMatch3LevelVictory(0, { skipCompetitiveScore: true });
      expect(candy111.rewardSickle).toBe(m3Win111.goldEarned);
      expect(m3Def111.goldReward).toBe(m3Win111.goldEarned);
    });
  });

  describe('2. P0 Economy & Exploit Fixes', () => {
    it('prevents infinite Harvest Chest / Level / Time Sand / Quest farming via Build-Mode Undo & Cancel', () => {
      const sim = createCleanSim();
      sim.state.galleons = 500_000;
      // Prime farmChestXp right near threshold (200 XP at Lv.1) so placing paths triggers a Harvest Chest (+18 S, +1 Time Sand, +1 level progress)
      sim.state.xp = 195;
      sim.state.farmChestXp = 195;
      sim.state.farmHarvestChestsTotal = 0;
      sim.state.timeSand = 2;
      sim.state.puzzleLevelWinsProgress = 0;

      const pathItem = getCatalogItem('path_cobble')!;
      const beforeGalleons = sim.state.galleons;
      const beforeXp = sim.state.xp;
      const beforeChestXp = sim.state.farmChestXp;
      const beforeChests = sim.state.farmHarvestChestsTotal;
      const beforeSand = sim.state.timeSand;
      const beforeProg = sim.state.puzzleLevelWinsProgress;
      const beforePathsPlaced = sim.state.stats.pathsPlaced;

      sim.beginBuildStroke();
      for (let i = 0; i < 6; i++) {
        sim.placeItem(pathItem, 10 + i, 12, 0);
      }
      sim.commitBuildStroke();

      // Placing paths triggered a Harvest Chest!
      expect(sim.state.farmHarvestChestsTotal).toBeGreaterThan(beforeChests);
      expect(sim.state.timeSand).toBeGreaterThan(beforeSand);
      expect(sim.state.stats.pathsPlaced).toBeGreaterThan(beforePathsPlaced);

      // Undoing MUST completely roll back Harvest Chest, Time Sand, level progress, pathsPlaced, and Galleons!
      expect(sim.undoBuild()).toBe(true);
      expect(sim.state.galleons).toBe(beforeGalleons);
      expect(sim.state.xp).toBe(beforeXp);
      expect(sim.state.farmChestXp).toBe(beforeChestXp);
      expect(sim.state.farmHarvestChestsTotal).toBe(beforeChests);
      expect(sim.state.timeSand).toBe(beforeSand);
      expect(sim.state.puzzleLevelWinsProgress).toBe(beforeProg);
      expect(sim.state.stats.pathsPlaced).toBe(beforePathsPlaced);

      // Redo and then SPEND the Time Sand gained from the chest -> Undo must be refused!
      expect(sim.redoBuild()).toBe(true);
      sim.state.timeSand = 0;
      expect(sim.undoBuild()).toBe(false);
    });

    it('stops offline auto-collect from duplicating Sickles/XP out of unharvested ripe crops & pastures', () => {
      const sim = createCleanSim();
      const now = Date.now();
      // Clear any passive buildings with storedSickle, keep ONLY a ripe farmland plot and a ready animal pasture
      sim.state.buildings = [
        {
          uid: 'offline_ripe_plot',
          itemId: 'farmland_plot',
          gx: 14,
          gy: 14,
          rotation: 0,
          stars: 1,
          placedAt: now - 3_600_000,
          constructEndsAt: 0,
          lastTickAt: now - 3_600_000,
          storedSickle: 0,
          storedXp: 0,
          readyBubbles: 0,
          durability: 100,
          visitorsServed: 0,
          cropId: 'ottery_wheat',
          cropPlantedAt: now - 3_600_000,
          cropReadyAt: now - 600_000,
        },
        {
          uid: 'offline_ready_pasture',
          itemId: 'burrow_animal_pasture',
          gx: 16,
          gy: 14,
          rotation: 0,
          stars: 1,
          placedAt: now - 3_600_000,
          constructEndsAt: 0,
          lastTickAt: now - 3_600_000,
          storedSickle: 0,
          storedXp: 0,
          readyBubbles: 0,
          durability: 100,
          visitorsServed: 0,
          pastureAnimalId: 'burrow_hen',
          pastureStockedAt: now - 3_600_000,
          pastureReadyAt: now - 600_000,
        },
      ];
      sim.state.staffHired.house_elf = 2;
      sim.state.lastSavedAt = now - 600_000;
      const beforeSickles = sim.state.galleons;

      const report1 = sim.processOfflineProgress();
      expect(report1?.galleonsEarned ?? 0).toBe(0);
      expect(sim.state.galleons).toBe(beforeSickles);

      // Reloading a second time still grants 0 duplicate Sickles
      sim.state.lastSavedAt = Date.now() - 600_000;
      const report2 = sim.processOfflineProgress();
      expect(report2?.galleonsEarned ?? 0).toBe(0);
      expect(sim.state.galleons).toBe(beforeSickles);
    });

    it('does NOT trigger SICKLE_SPIKE_EXCEEDED when legitimately demolishing a 1,800,000 S Phase 2 house, but still catches console gold injection', () => {
      const sim = createCleanSim();
      const houseItem = getCatalogItem('house_crystal_observatory')!;
      expect(houseItem.cost).toBe(1_800_000);
      sim.state.level = Math.max(sim.state.level, houseItem.unlockLevel, 50);
      sim.state.galleons = 2_000_000;
      sim.saveToStorage();

      // Find a clean buildable 2×2 tile inside unlocked zones
      let placedX = -1;
      let placedY = -1;
      for (let gy = 10; gy <= 30 && placedX < 0; gy++) {
        for (let gx = 10; gx <= 30 && placedX < 0; gx++) {
          if (sim.canPlaceItem(houseItem, gx, gy, 0).ok) {
            placedX = gx;
            placedY = gy;
          }
        }
      }
      expect(placedX).toBeGreaterThanOrEqual(0);

      // Place and commit house
      expect(sim.placeItem(houseItem, placedX, placedY, 0)).toBe(true);
      const anomalyBefore = sim.state.economyIntegrity?.anomalyCount ?? 0;

      // Legitimately demolish the house -> refunds 65% = 1,170,000 S with ZERO false-positive anti-cheat flags!
      expect(sim.removeAtTile(placedX, placedY)).toBe(true);
      expect(sim.state.economyIntegrity?.anomalyCount ?? 0).toBe(anomalyBefore);

      // Illegitimate console gold injection STILL trips SICKLE_SPIKE_EXCEEDED
      const baseline = captureEconomyBaseline(sim.state, Date.now());
      sim.state.galleons += 1_200_000;
      const tampered = verifyFarmEconomyDelta(baseline, sim.state, 60_000);
      expect(tampered.ok).toBe(false);
      expect(tampered.flags).toContain('SICKLE_SPIKE_EXCEEDED');
    });

    it('blocks infinite Stage-1 Star, Specialty, Derby & Farm-Level XP farming on Bonus Arcade replays', () => {
      const sim = createCleanSim();
      sim.state.galleons = 1_000;
      sim.state.xp = 198;
      sim.state.farmChestXp = 198;
      sim.state.level = 1;
      sim.state.puzzleLevelWinsProgress = 0;

      // First clear of Stage 1 grants full rewards (+1 Star, 100 S, Farm Specialty), but XP does NOT count toward Farm Level
      const first = sim.completeBonusArcadeVictory('bubble_shooter', {
        stage: 1,
        score: 800,
        combo: 1,
        isBoss: false,
        runId: 'bs_first_s1',
      });
      expect(first.ok).toBe(true);
      expect(first.isFirstClear).toBe(true);
      expect(first.starsEarned).toBe(1);
      expect(first.sickleEarned).toBe(100);
      expect(sim.state.puzzleLevelWinsProgress).toBe(0); // countTowardLevel: false enforced!

      const starsAfterFirst = sim.state.match3.stars;
      const compostAfterFirst = sim.state.herbalCompost ?? 0;
      const playsAfterFirst = sim.state.minigamePlays?.bubble_shooter ?? 0;

      // Replaying Stage 1 with a new runId -> 0 Stars, 0 Compost specialty, 0 build reduction, 0 play-count inflation, modest 35 S replay reward
      const replay = sim.completeBonusArcadeVictory('bubble_shooter', {
        stage: 1,
        score: 4000,
        combo: 12,
        isBoss: true,
        runId: 'bs_replay_s1_farm_attempt',
      });
      expect(replay.ok).toBe(true);
      expect(replay.isFirstClear).toBe(false);
      expect(replay.starsEarned).toBe(0);
      expect(replay.sickleEarned).toBe(35);
      expect(replay.buildReducedSec).toBe(0);
      expect(sim.state.match3.stars).toBe(starsAfterFirst);
      expect(sim.state.herbalCompost ?? 0).toBe(compostAfterFirst);
      expect(sim.state.minigamePlays?.bubble_shooter ?? 0).toBe(playsAfterFirst);
    });

    it('blocks Bubble Shooter Restart-to-Reset geometric price exploit, sends victory-result, and rejects unsolicited boost-applied', () => {
      const sim = createCleanSim();
      sim.state.galleons = 1_000_000;
      const posted: Array<Record<string, unknown>> = [];
      const fakeWindowListeners = new Map<string, Set<(ev: MessageEvent) => void>>();
      const prevWindow = globalThis.window;

      const fakeContentWindow = {
        postMessage: (msg: Record<string, unknown>) => posted.push(msg),
      } as unknown as Window;
      const fakeFrame = { contentWindow: fakeContentWindow } as unknown as HTMLIFrameElement;
      const fakeRoot = {
        querySelector: (sel: string) => (sel === '#paBonusGameFrame' ? fakeFrame : null),
      } as unknown as HTMLElement;

      vi.stubGlobal('window', {
        location: {
          href: 'https://hangsoc.example/game/trang-trai-hang-soc/',
          origin: 'https://hangsoc.example',
        },
        matchMedia: () => ({ matches: false }),
        addEventListener: (type: string, fn: (ev: MessageEvent) => void) => {
          let set = fakeWindowListeners.get(type);
          if (!set) {
            set = new Set();
            fakeWindowListeners.set(type, set);
          }
          set.add(fn);
        },
        removeEventListener: (type: string, fn: (ev: MessageEvent) => void) => {
          fakeWindowListeners.get(type)?.delete(fn);
        },
      });

      try {
        const controller = new BonusArcadeBridgeController(fakeRoot, sim, {
          onParentRefresh: vi.fn(),
          showToast: vi.fn(),
        });
        const token = controller.activate('bubble_shooter');
        const dispatch = (data: Record<string, unknown>) => {
          for (const h of fakeWindowListeners.get('message') ?? []) {
            h({
              origin: 'https://hangsoc.example',
              source: fakeContentWindow,
              data: {
                channel: BONUS_ARCADE_CHANNEL,
                gameId: 'bubble_shooter',
                token,
                ...data,
              },
            } as unknown as MessageEvent);
          }
        };

        dispatch({ type: 'ready' });

        // Buy #1 on Stage 3 (run A) -> 5,000 S
        dispatch({
          type: 'buy-tool',
          requestId: 'r1',
          itemId: 'rainbow',
          stage: 3,
          runId: 'bs_stage_3_runA',
          purchasesMade: 0,
        });
        expect(posted.at(-1)).toMatchObject({ type: 'buy-tool-result', ok: true, cost: 5_000, purchasesMade: 1 });

        // Click Restart on Stage 3 (new runId `bs_stage_3_runB`, spoofed purchasesMade: 0) -> STILL 6,300 S!
        dispatch({
          type: 'buy-tool',
          requestId: 'r2',
          itemId: 'rainbow',
          stage: 3,
          runId: 'bs_stage_3_runB',
          purchasesMade: 0,
        });
        expect(posted.at(-1)).toMatchObject({ type: 'buy-tool-result', ok: true, cost: 6_300, purchasesMade: 2 });

        // Win Stage 3 -> emits authoritative `victory-result` AND clears Stage 3 purchase ramp
        dispatch({
          type: 'victory',
          stage: 3,
          score: 1200,
          combo: 2,
          isBoss: false,
          runId: 'bs_win_s3',
          elapsedMs: 42_000,
        });
        const victoryMsg = posted.find((m) => m.type === 'victory-result');
        expect(victoryMsg).toBeDefined();
        expect(victoryMsg?.sickleEarned).toBeGreaterThanOrEqual(100);

        // Unsolicited boost-applied without pendingMollyBoost MUST NOT consume Barn items
        sim.addFarmItemToBarn('cinnamon_apple_pie', 2);
        const piesBefore = sim.getFarmItemCount('cinnamon_apple_pie');
        dispatch({ type: 'boost-applied', ok: true, msgVi: 'Forged boost' });
        expect(sim.getFarmItemCount('cinnamon_apple_pie')).toBe(piesBefore);

        controller.deactivate();
      } finally {
        (globalThis as { window?: unknown }).window = prevWindow;
      }
    });
  });

  describe('3. P0 HPVN Security, Avatar URL & Iframe Safety', () => {
    it('hardens resolveHpvnAvatarSrc against third-party hosts, protocol-relative URLs, SVG XSS, and oversized data URIs', () => {
      // Blocked vectors
      expect(resolveHpvnAvatarSrc('https://evil.example/tracker.png', 'https://hpvn.local')).toBe('');
      expect(resolveHpvnAvatarSrc('http://evil.example/a.jpg', 'https://hpvn.local')).toBe('');
      expect(resolveHpvnAvatarSrc('//evil.example/tracker.png', 'https://hpvn.local')).toBe('');
      expect(resolveHpvnAvatarSrc('data:image/svg+xml;base64,PHN2Zz4=', 'https://hpvn.local')).toBe('');
      expect(
        resolveHpvnAvatarSrc(`data:image/png;base64,${'A'.repeat(40_000)}`, 'https://hpvn.local')
      ).toBe('');
      expect(resolveHpvnAvatarSrc('javascript:alert(1)', 'https://hpvn.local')).toBe('');

      // Legitimate HPVN & safe paths still work
      expect(resolveHpvnAvatarSrc('/forum-images/avatars/harry.png', 'https://hpvn.local')).toBe(
        'https://hpvn.local/media/archive-media%2Fv1%2Fforum-images%2Favatars%2Fharry.png?alt=media'
      );
      expect(resolveHpvnAvatarSrc('/media/avatars/ron.webp', 'https://hpvn.local')).toBe(
        '/media/avatars/ron.webp'
      );
      expect(resolveHpvnAvatarSrc('https://hpvn.local/media/avatars/hermione.webp', 'https://hpvn.local')).toBe(
        'https://hpvn.local/media/avatars/hermione.webp'
      );
      expect(resolveHpvnAvatarSrc('data:image/png;base64,iVBORw0KGgo=', 'https://hpvn.local')).toBe(
        'data:image/png;base64,iVBORw0KGgo='
      );
    });

    it('verifies bubble-shooter.html embed isolation, hudQuestsAndSettings askConfirm, and bridge.ts hash scrubbing', async () => {
      const fs = (await import(/* @vite-ignore */ 'node:' + 'fs')) as unknown as {
        readFileSync: (p: string, enc: string) => string;
      };
      const path = (await import(/* @vite-ignore */ 'node:' + 'path')) as {
        join: (...parts: string[]) => string;
        resolve: (...parts: string[]) => string;
      };
      const root = path.resolve((globalThis as unknown as { process: { cwd: () => string } }).process.cwd());

      const bsHtml = fs.readFileSync(path.join(root, 'public', 'minigames', 'bubble-shooter.html'), 'utf8');
      expect(bsHtml).toContain('if (IS_EMBED) return defaults;');
      expect(bsHtml).toContain('if (IS_EMBED) return;');
      expect(bsHtml).toContain("data.type === 'victory-result'");
      expect(bsHtml).toContain('getUnifiedStageSicklePreview');

      const settingsSrc = fs.readFileSync(
        path.join(root, 'src', 'ui', 'hudQuestsAndSettings.ts'),
        'utf8'
      );
      expect(settingsSrc).not.toContain('window.confirm(');
      expect(settingsSrc).toContain('.askConfirm(');

      const bridgeSrc = fs.readFileSync(path.join(root, 'src', 'hpvn', 'bridge.ts'), 'utf8');
      expect(bridgeSrc).toContain('resolveValidatedParentOrigin');
      expect(bridgeSrc).toContain('scrubIdentityHashFromUrl');
    });
  });
});
