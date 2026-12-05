import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getCatalogItem } from '../../data/catalog';
import { MagicalAudio } from '../../engine/audio';
import { evaluateAllianceWeeklyRewardEligibility } from '../../hpvn/exchange';
import {
  applyHouseCup,
  computeDisciplineBracketTotals,
  computeF2HouseTotals,
  HOUSE_CUP_ALL_DISCIPLINE_ORDER,
  HOUSE_CUP_DISCIPLINE_ORDER,
  houseCupDisciplineSummaries,
  resetHouseCupViewForTest,
} from '../../hpvn/houseCup';
import {
  ALL_LEADERBOARD_GAMES,
  clearCachedCloudLeaderboards,
  ensureMinigameLeaderboardState,
  HOUSE_CUP_LEADERBOARD_GAMES,
  isHouseCupLeaderboardGame,
  isOverallOnlyLeaderboardGame,
  isScoredLeaderboardGame,
  LEADERBOARD_GAME_META,
  OVERALL_ONLY_LEADERBOARD_GAMES,
  SCORED_LEADERBOARD_GAMES,
  setCachedCloudLeaderboardEntries,
  setCachedCloudOverallLeaderboardEntries,
} from '../minigameLeaderboard';
import {
  BONUS_ARCADE_MAX_SINGLE_RUN_COMBO,
  BONUS_ARCADE_MAX_SINGLE_RUN_SCORE,
  BONUS_ARCADE_MAX_STAGE,
  BONUS_ARCADE_MAX_STAGE_JUMP,
  BONUS_ARCADE_META,
  BONUS_ARCADE_ORDER,
  buildBonusArcadeRunProof,
  completeBonusArcadeVictory,
  consumeBonusArcadeMollySupply,
  createBonusArcadeOverallSubmission,
  ensureBonusArcadeState,
  isBonusArcadeGameId,
  recordBonusArcadeScore,
  resolveBonusArcadeMollySupply,
  verifyBonusArcadeRunProof,
} from '../bonusArcadeGames';
import {
  resetBonusArcadeSubmissionReplayCacheForTest,
  submitBonusArcadeOverallRecord,
} from '../../hpvn/bridge';
import { ParkSimulation } from '../simulation';
import { migrateLoadedState } from '../simulationData';
import type { BonusArcadeGameId, FarmItemId } from '../../types/game';

type MinimalNodeFs = {
  readFileSync: (p: string, enc: string) => string;
  existsSync: (p: string) => boolean;
};

async function loadNodeFsAndPath(): Promise<{
  fs: MinimalNodeFs;
  path: { join: (...parts: string[]) => string };
  rootDir: string;
}> {
  const fs = (await import(/* @vite-ignore */ 'node:' + 'fs')) as unknown as MinimalNodeFs;
  const pathMod = (await import(/* @vite-ignore */ 'node:' + 'path')) as {
    join: (...parts: string[]) => string;
  };
  const proc = (globalThis as unknown as { process: { cwd: () => string } }).process;
  return { fs, path: pathMod, rootDir: proc.cwd() };
}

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
    updateSoundscape: vi.fn(),
    pause: vi.fn(),
    resume: vi.fn(),
  } as unknown as MagicalAudio;
}

function createFreshSim(): ParkSimulation {
  const sim = new ParkSimulation(createMockAudio());
  sim.state.sandboxMode = false;
  sim.state.galleons = 2000;
  sim.state.match3.stars = 5;
  sim.state.match3.totalStarsEarned = 5;
  sim.state.herbalCompost = 0;
  sim.state.morningDewPhials = 0;
  const barn = sim.ensureFarmBarn();
  for (const k of Object.keys(barn.crops) as Array<keyof typeof barn.crops>) barn.crops[k] = 0;
  for (const k of Object.keys(barn.goods) as Array<keyof typeof barn.goods>) barn.goods[k] = 0;
  return sim;
}

function addBuildingUnderConstruction(sim: ParkSimulation, now: number, remainingSec = 10_800): string {
  const uid = `bonus_build_${Math.random().toString(36).slice(2, 8)}`;
  sim.state.buildings.push({
    uid,
    itemId: 'burrow_chicken_coop',
    gx: 24,
    gy: 24,
    rotation: 0,
    stars: 1,
    placedAt: now,
    constructEndsAt: now + remainingSec * 1000,
    lastTickAt: now + remainingSec * 1000,
    storedSickle: 0,
    storedXp: 0,
    readyBubbles: 0,
    durability: 100,
    visitorsServed: 0,
  });
  return uid;
}

function attachDerbyObjective(
  sim: ParkSimulation,
  eventKind: 'minigame_win' | 'molly_supply',
  now: number,
  target = 5
) {
  const derby = sim.ensureWeeklyDerby(now);
  const template = derby.boardTasks[0];
  derby.activeTask = {
    ...template,
    acceptedAt: now,
    expiresAt: now + 3_600_000,
    objectives: [
      {
        eventKind,
        labelVi: eventKind === 'minigame_win' ? 'Thắng mini game' : 'Dùng Hộp Tiếp Tế Bà Molly',
        target,
        progress: 0,
      },
    ],
  };
  return derby.activeTask;
}

describe('Bonus Arcade Games (Khảm Ngọc / Vườn Thủ)', () => {
  beforeEach(() => {
    storageMap.clear();
  });

  describe('1. completeBonusArcadeVictory — Rewards, Farm Specialties, Derby & runId Deduplication', () => {
    it('awards Stars, Sickle, XP, Harvest Feast, construction reduction, Derby progress, and Workshop + Plug specialty for Block Blast', () => {
      const sim = createFreshSim();
      const now = Date.now();
      const buildUid = addBuildingUnderConstruction(sim, now, 10_800);
      const derbyTask = attachDerbyObjective(sim, 'minigame_win', now, 5);

      // Active bakery workshop queue (1 hour remaining)
      const queueEndsBefore = now + 3600 * 1000;
      sim.state.buildings.push({
        uid: 'bb_bakery_ws',
        itemId: 'molly_apple_bakery',
        gx: 14,
        gy: 14,
        rotation: 0,
        stars: 1,
        placedAt: now - 5000,
        constructEndsAt: 0,
        lastTickAt: now,
        storedSickle: 0,
        storedXp: 0,
        readyBubbles: 0,
        durability: 100,
        visitorsServed: 0,
        workshopQueue: [
          { goodId: 'cinnamon_apple_pie', startedAt: now, endsAt: queueEndsBefore },
        ],
      });

      const starsBefore = sim.state.match3.stars;
      const sickleBefore = sim.state.galleons;
      const xpBefore = sim.state.xp;
      const feastBefore = sim.state.harvestFeast?.points ?? 0;
      const constructBefore = sim.state.buildings.find((b) => b.uid === buildUid)!.constructEndsAt;

      // Win #1: active workshop accelerates >= 25% (min 5m)
      const w1 = sim.completeBonusArcadeVictory('block_blast', {
        stage: 1,
        score: 1600,
        combo: 6,
        isBoss: false,
        runId: 'bb_test_win_1',
      });
      expect(w1.ok).toBe(true);
      expect(w1.starsEarned).toBe(1);
      expect(sim.state.match3.stars).toBe(starsBefore + 1);
      expect(w1.sickleEarned).toBeGreaterThanOrEqual(24);
      expect(sim.state.galleons).toBe(sickleBefore + w1.sickleEarned);
      expect(w1.xpEarned).toBeGreaterThanOrEqual(3);
      expect(w1.xpEarned).toBeLessThanOrEqual(8);
      expect(sim.state.xp).toBeGreaterThan(xpBefore);
      expect(sim.state.harvestFeast?.points).toBe(feastBefore + 8);
      expect(w1.buildReducedSec).toBeGreaterThanOrEqual(600);
      expect(sim.state.buildings.find((b) => b.uid === buildUid)!.constructEndsAt).toBeLessThan(constructBefore);
      expect(derbyTask.objectives[0].progress).toBe(1);
      expect(w1.specialtySummaryVi).toContain('Ủ');
      const bakeryAfter = sim.state.buildings.find((b) => b.uid === 'bb_bakery_ws')!;
      expect(bakeryAfter.workshopQueue![0].endsAt).toBeLessThanOrEqual(queueEndsBefore - 890_000);
      expect(sim.getFarmItemCount('muggle_plug_kit')).toBe(0);

      // Clear workshop queue -> Win #2 grants fallback +1 fine_wheat_flour
      bakeryAfter.workshopQueue = [];
      const flourBefore = sim.getFarmItemCount('fine_wheat_flour');
      const w2 = completeBonusArcadeVictory(sim, 'block_blast', {
        stage: 2,
        score: 2100,
        combo: 4,
        runId: 'bb_test_win_2',
      });
      expect(w2.ok).toBe(true);
      expect(sim.getFarmItemCount('fine_wheat_flour')).toBe(flourBefore + 1);
      expect(sim.getFarmItemCount('muggle_plug_kit')).toBe(0);
      expect(derbyTask.objectives[0].progress).toBe(2);

      // Win #3 (boss + 3rd win milestone): +2 Stars and +1 muggle_plug_kit!
      const w3 = sim.completeBonusArcadeVictory('block_blast', {
        stage: 3,
        score: 3200,
        combo: 9,
        isBoss: true,
        runId: 'bb_test_win_3',
      });
      expect(w3.ok).toBe(true);
      expect(w3.starsEarned).toBe(2);
      expect(w3.record.winsCount).toBe(3);
      expect(w3.record.unlockedStage).toBe(4);
      expect(sim.getFarmItemCount('muggle_plug_kit')).toBe(1);
      expect(w3.specialtySummaryVi).toContain('Phích Cắm');
      expect(derbyTask.objectives[0].progress).toBe(3);
    });

    it('waters all growing unwatered farmland plots (-30%) & grants +1 Morning Dew specialty for PvZ', () => {
      const sim = createFreshSim();
      const now = Date.now();
      addBuildingUnderConstruction(sim, now, 10_800);
      const derbyTask = attachDerbyObjective(sim, 'minigame_win', now, 5);

      const readyAtBefore = now + 2000 * 1000;
      const plotUids: string[] = [];
      for (let i = 0; i < 2; i++) {
        const uid = `pvz_test_plot_${i}`;
        plotUids.push(uid);
        sim.state.buildings.push({
          uid,
          itemId: 'farmland_plot',
          gx: 16 + i,
          gy: 16,
          rotation: 0,
          stars: 1,
          placedAt: now - 5000,
          constructEndsAt: 0,
          lastTickAt: now,
          storedSickle: 0,
          storedXp: 0,
          readyBubbles: 0,
          durability: 100,
          visitorsServed: 0,
          cropId: 'ottery_wheat',
          cropPlantedAt: now - 10_000,
          cropReadyAt: readyAtBefore,
          cropWateredBoost: false,
        });
      }

      const dewBefore = sim.state.morningDewPhials ?? 0;
      const feastBefore = sim.state.harvestFeast?.points ?? 0;

      const pvzWin = sim.completeBonusArcadeVictory('pvz', {
        stage: 1,
        score: 2400,
        combo: 5,
        isBoss: false,
        runId: 'pvz_test_stage_1',
      });
      expect(pvzWin.ok).toBe(true);
      expect(pvzWin.starsEarned).toBe(1);
      expect(pvzWin.sickleEarned).toBeGreaterThanOrEqual(24);
      expect(pvzWin.xpEarned).toBeGreaterThanOrEqual(3);
      expect(pvzWin.xpEarned).toBeLessThanOrEqual(8);
      expect(sim.state.harvestFeast?.points).toBe(feastBefore + 8);
      expect(pvzWin.buildReducedSec).toBeGreaterThanOrEqual(600);
      expect(sim.state.morningDewPhials).toBe(dewBefore + 1);
      expect(pvzWin.specialtySummaryVi).toContain('Tưới 2 ruộng');
      expect(pvzWin.specialtySummaryVi).toContain('Sương Mai');
      expect(derbyTask.objectives[0].progress).toBe(1);

      for (const uid of plotUids) {
        const plot = sim.state.buildings.find((b) => b.uid === uid)!;
        expect(plot.cropWateredBoost).toBe(true);
        // -30% of 2000s = -600s saved
        expect(plot.cropReadyAt!).toBeLessThanOrEqual(readyAtBefore - 590_000);
      }
    });

    it('deduplicates repeated runId per gameId without double-awarding rewards, while allowing same runId on another gameId', () => {
      const sim = createFreshSim();
      const first = sim.completeBonusArcadeVictory('block_blast', {
        stage: 1,
        score: 1200,
        runId: 'shared_dedupe_run_42',
      });
      expect(first.ok).toBe(true);

      const starsAfterFirst = sim.state.match3.stars;
      const sickleAfterFirst = sim.state.galleons;
      const winsAfterFirst = sim.getBonusArcadeRecord('block_blast').winsCount;

      const duplicate = sim.completeBonusArcadeVictory('block_blast', {
        stage: 1,
        score: 1200,
        runId: 'shared_dedupe_run_42',
      });
      expect(duplicate.ok).toBe(false);
      expect(duplicate.starsEarned).toBe(0);
      expect(duplicate.sickleEarned).toBe(0);
      expect(sim.state.match3.stars).toBe(starsAfterFirst);
      expect(sim.state.galleons).toBe(sickleAfterFirst);
      expect(sim.getBonusArcadeRecord('block_blast').winsCount).toBe(winsAfterFirst);

      // Different gameId with same runId string succeeds (namespaced `${gameId}:${runId}`)
      const otherGame = sim.completeBonusArcadeVictory('pvz', {
        stage: 1,
        score: 1500,
        runId: 'shared_dedupe_run_42',
      });
      expect(otherGame.ok).toBe(true);
    });

    it('blocks reward payout while visiting a neighbor and records monotonic best score updates', () => {
      const sim = createFreshSim();
      const rec1 = recordBonusArcadeScore(sim, 'pvz', { bestScore: 3400, bestCombo: 8, unlockedStage: 3 });
      expect(rec1.bestScore).toBe(3400);
      expect(rec1.bestCombo).toBe(8);
      expect(rec1.unlockedStage).toBe(3);

      // Lower values never regress saved highs
      const rec2 = sim.recordBonusArcadeScore('pvz', { bestScore: 1200, bestCombo: 4, unlockedStage: 1 });
      expect(rec2.bestScore).toBe(3400);
      expect(rec2.bestCombo).toBe(8);
      expect(rec2.unlockedStage).toBe(3);

      const visitSpy = vi.spyOn(sim, 'isVisitingNeighbor', 'get').mockReturnValue(true);
      const blocked = sim.completeBonusArcadeVictory('pvz', { stage: 2, score: 5000, runId: 'neighbor_block_1' });
      expect(blocked.ok).toBe(false);
      expect(blocked.starsEarned).toBe(0);
      visitSpy.mockRestore();
    });
  });

  describe('2. Molly Supply Resolution & Consumption (Primary Dish, Wheat Fallback & Derby Progress)', () => {
    it('prioritizes primary dish over 3x ottery_wheat fallback and records Weekly Derby molly_supply progress', () => {
      const sim = createFreshSim();
      const now = Date.now();
      const derbyTask = attachDerbyObjective(sim, 'molly_supply', now, 10);

      const expectedPrimary: Record<BonusArcadeGameId, FarmItemId> = {
        block_blast: 'cinnamon_apple_pie',
        pvz: 'cream_mushroom_soup',
        bubble_shooter: 'cinnamon_apple_pie',
      };

      let expectedDerbyProgress = 0;

      for (const gameId of BONUS_ARCADE_ORDER) {
        // Empty barn -> not ready
        const emptyRes = resolveBonusArcadeMollySupply(sim, gameId);
        expect(emptyRes.ready).toBe(false);
        expect(emptyRes.itemId).toBe(expectedPrimary[gameId]);
        expect(consumeBonusArcadeMollySupply(sim, gameId).ok).toBe(false);

        // Add 3 ottery_wheat -> fallback ready & consumed
        sim.addFarmItemToBarn('ottery_wheat', 3);
        const fbSupply = sim.getBonusArcadeMollySupply(gameId);
        expect(fbSupply.ready).toBe(true);
        expect(fbSupply.isPrimary).toBe(false);
        expect(fbSupply.itemId).toBe('ottery_wheat');
        expect(fbSupply.qtyNeeded).toBe(3);

        const fbConsume = sim.consumeBonusArcadeMollySupply(gameId);
        expect(fbConsume.ok).toBe(true);
        expect(fbConsume.boostKind).toBe(BONUS_ARCADE_META[gameId].mollyBoostKind);
        expect(sim.getFarmItemCount('ottery_wheat')).toBe(0);
        expectedDerbyProgress += 1;
        expect(derbyTask.objectives[0].progress).toBe(expectedDerbyProgress);

        // Add both wheat AND primary dish -> primary dish prioritized & consumed, wheat untouched!
        sim.addFarmItemToBarn('ottery_wheat', 4);
        sim.addFarmItemToBarn(expectedPrimary[gameId], 1);
        const primarySupply = resolveBonusArcadeMollySupply(sim, gameId);
        expect(primarySupply.ready).toBe(true);
        expect(primarySupply.isPrimary).toBe(true);
        expect(primarySupply.itemId).toBe(expectedPrimary[gameId]);
        expect(primarySupply.qtyNeeded).toBe(1);

        const primaryConsume = consumeBonusArcadeMollySupply(sim, gameId);
        expect(primaryConsume.ok).toBe(true);
        expect(primaryConsume.remaining).toBe(0);
        expect(sim.getFarmItemCount(expectedPrimary[gameId])).toBe(0);
        expect(sim.getFarmItemCount('ottery_wheat')).toBe(4);
        expectedDerbyProgress += 1;
        expect(derbyTask.objectives[0].progress).toBe(expectedDerbyProgress);

        // Clean remaining wheat before next game
        sim.consumeFarmItemFromBarn('ottery_wheat', 4);
      }

      // Sandbox mode: always ready without consuming Barn inventory
      sim.state.sandboxMode = true;
      const sbSupply = resolveBonusArcadeMollySupply(sim, 'pvz');
      expect(sbSupply.ready).toBe(true);
      expect(sbSupply.haveQty).toBe(99);
      const sbConsume = consumeBonusArcadeMollySupply(sim, 'pvz');
      expect(sbConsume.ok).toBe(true);
      expect(sbConsume.remaining).toBe(99);
    });
  });

  describe('3. Save / Load Migration (migrateLoadedState)', () => {
    it('preserves valid bonusArcade records and safely clamps tampered or malformed fields', () => {
      const sim = createFreshSim();
      const bonus = ensureBonusArcadeState(sim.state);
      bonus.block_blast = {
        unlockedStage: 7,
        clearedStages: 6,
        bestScore: 14_500,
        bestCombo: 9,
        winsCount: 8,
        lastPlayedAt: 1_730_000_000_000,
      };
      bonus.pvz = {
        unlockedStage: 5,
        clearedStages: 4,
        bestScore: 9100,
        bestCombo: 12,
        winsCount: 4,
        lastPlayedAt: 1_730_000_123_000,
      };

      const roundTripped = migrateLoadedState(JSON.parse(JSON.stringify(sim.state)));
      expect(roundTripped.bonusArcade).toBeDefined();
      expect(roundTripped.bonusArcade!.block_blast).toEqual(bonus.block_blast);
      expect(roundTripped.bonusArcade!.pvz).toEqual(bonus.pvz);

      // Tampered payload + legacy removed suika fields get safely clamped / dropped
      const tampered = JSON.parse(JSON.stringify(sim.state));
      tampered.lastPlayedMinigame = 'suika';
      tampered.bonusArcade = {
        block_blast: {
          unlockedStage: -5,
          clearedStages: 999_999,
          bestScore: Number.NaN,
          bestCombo: -2,
          winsCount: 123_456,
          lastPlayedAt: -99,
        },
        suika: { unlockedStage: 4, clearedStages: 3, bestScore: 6250, bestCombo: 10, winsCount: 5 },
        pvz: null,
      };
      const sanitized = migrateLoadedState(tampered);
      expect(sanitized.lastPlayedMinigame).toBe('match3');
      expect(sanitized.bonusArcade!.block_blast.unlockedStage).toBe(1);
      expect(sanitized.bonusArcade!.block_blast.clearedStages).toBe(99_999);
      expect(sanitized.bonusArcade!.block_blast.bestScore).toBe(0);
      expect(sanitized.bonusArcade!.block_blast.bestCombo).toBe(0);
      expect(sanitized.bonusArcade!.block_blast.winsCount).toBe(99_999);
      expect(sanitized.bonusArcade!.block_blast.lastPlayedAt).toBeUndefined();
      expect((sanitized.bonusArcade as unknown as Record<string, unknown>).suika).toBeUndefined();
      expect(sanitized.bonusArcade!.pvz.unlockedStage).toBe(1);

      // Legacy save without bonusArcade migrates cleanly without crashing
      const legacy = JSON.parse(JSON.stringify(sim.state));
      delete legacy.bonusArcade;
      const migratedLegacy = migrateLoadedState(legacy);
      expect(migratedLegacy.bonusArcade).toBeUndefined();
      expect(isBonusArcadeGameId('block_blast')).toBe(true);
      expect(isBonusArcadeGameId('suika')).toBe(false);
      expect(isBonusArcadeGameId('pvz')).toBe(true);
      expect(isBonusArcadeGameId('bubble_shooter')).toBe(true);
      expect(isBonusArcadeGameId('caro')).toBe(false);
    });
  });

  describe('4. Embedded public/minigames/*.html Asset & Bridge Invariants', () => {
    const expectedFiles: Array<{ id: BonusArcadeGameId; file: string }> = [
      { id: 'block_blast', file: 'block-blast.html' },
      { id: 'pvz', file: 'pvz.html' },
      { id: 'bubble_shooter', file: 'bubble-shooter.html' },
    ];

    it('confirms removed Hợp Quả (suika.html and public/paintings/suika) assets are absent', async () => {
      const { fs, path, rootDir } = await loadNodeFsAndPath();
      expect(fs.existsSync(path.join(rootDir, 'public', 'minigames', 'suika.html'))).toBe(false);
      expect(fs.existsSync(path.join(rootDir, 'public', 'paintings', 'suika'))).toBe(false);
    });

    it.each(expectedFiles)(
      'verifies public/minigames/$file exists, implements hs-bonus-arcade bridge, uses ../ asset paths, and has zero legacy image formats',
      async ({ id, file }) => {
        const { fs, path, rootDir } = await loadNodeFsAndPath();
        const publicDir = path.join(rootDir, 'public');
        const fullPath = path.join(publicDir, 'minigames', file);
        expect(fs.existsSync(fullPath)).toBe(true);
        const html = fs.readFileSync(fullPath, 'utf8');
        expect(html.length).toBeGreaterThan(5000);

        // Bridge channel and exact gameId present
        expect(html).toContain('hs-bonus-arcade');
        expect(html).toContain(id);

        // Zero unrewritten ./sprites/, ./fonts/, or ./paintings/ paths
        const unrewritten = [...html.matchAll(/(?<!\.)\.\/(sprites|fonts|paintings)\//g)];
        expect(unrewritten).toEqual([]);

        // Zero .png / .jpg / .jpeg / .gif image paths
        const legacyImg = [...html.matchAll(/\.(png|jpe?g|gif)\b/gi)];
        expect(legacyImg).toEqual([]);

        // Zero outside http(s) URLs (except SVG namespace)
        const outsideUrls = [...html.matchAll(/https?:\/\/(?!www\.w3\.org)/gi)];
        expect(outsideUrls).toEqual([]);

        // Every referenced ../(sprites|fonts|paintings)/* file exists under public/
        const refs = [...new Set([...html.matchAll(/\.\.\/(sprites|fonts|paintings)\/[^'"`\s)]+/g)].map((m) => m[0]))];
        expect(refs.length).toBeGreaterThan(0);
        const missing = refs.filter((rel) => !fs.existsSync(path.join(publicDir, rel.slice(3))));
        expect(missing).toEqual([]);

        // Verify BONUS_ARCADE_META spriteIcon exists under public/sprites/
        const iconRel = BONUS_ARCADE_META[id].spriteIcon.replace(/^\/game\/trang-trai-hang-soc\//, '');
        expect(fs.existsSync(path.join(publicDir, iconRel))).toBe(true);
        expect(getCatalogItem('farmland_plot')?.isFarmlandPlot).toBe(true);

        // Stage-only invariant: zero Endless mode controls or branches across both Bonus Arcade games
        expect(html).not.toContain('btnModeEndless');
        expect(html).not.toContain('btnResEndless');
        expect(html).not.toMatch(/Đêm Vô Tận|Chế độ Vô Tận|Chơi Vô Tận/);
        expect(html).not.toMatch(/mode\s*===\s*['"]endless['"]/);
      }
    );
  });

  describe('5. Anti-Cheat Proof Digest & Anti-Spike Bounds', () => {
    it('builds deterministic ba1:<hex8>-<hex8> proof digests and clamps extreme inputs identically', () => {
      const p1 = buildBonusArcadeRunProof('block_blast', 4, 18_500, 12, 'run_det_1');
      const p2 = buildBonusArcadeRunProof('block_blast', 4, 18_500, 12, 'run_det_1');
      expect(p1).toMatch(/^ba1:[0-9a-f]{8}-[0-9a-f]{8}$/);
      expect(p1).toBe(p2);

      // Sensitivity to every input field
      expect(buildBonusArcadeRunProof('pvz', 4, 18_500, 12, 'run_det_1')).not.toBe(p1);
      expect(buildBonusArcadeRunProof('block_blast', 5, 18_500, 12, 'run_det_1')).not.toBe(p1);
      expect(buildBonusArcadeRunProof('block_blast', 4, 18_501, 12, 'run_det_1')).not.toBe(p1);
      expect(buildBonusArcadeRunProof('block_blast', 4, 18_500, 13, 'run_det_1')).not.toBe(p1);
      expect(buildBonusArcadeRunProof('block_blast', 4, 18_500, 12, 'run_det_2')).not.toBe(p1);

      // Clamping consistency at upper & lower bounds
      expect(
        buildBonusArcadeRunProof('pvz', 999_999, 99_999_999, 88_888, 'clamp_hi')
      ).toBe(
        buildBonusArcadeRunProof(
          'pvz',
          BONUS_ARCADE_MAX_STAGE,
          BONUS_ARCADE_MAX_SINGLE_RUN_SCORE,
          BONUS_ARCADE_MAX_SINGLE_RUN_COMBO,
          'clamp_hi'
        )
      );
      expect(
        buildBonusArcadeRunProof('pvz', -10, Number.NaN, -5, 'clamp_lo')
      ).toBe(buildBonusArcadeRunProof('pvz', 1, 0, 0, 'clamp_lo'));
    });

    it('enforces anti-spike bounds on completeBonusArcadeVictory and recordBonusArcadeScore with monotonic highs', () => {
      const sim = createFreshSim();
      expect(BONUS_ARCADE_MAX_SINGLE_RUN_SCORE).toBe(500_000);
      expect(BONUS_ARCADE_MAX_STAGE_JUMP).toBe(2);

      // Tampered score report gets clamped to <= 500_000, combo <= 999, stage jump <= prevUnlocked + 2
      const rec = recordBonusArcadeScore(sim, 'block_blast', {
        bestScore: 9_999_999,
        bestCombo: 5_000,
        unlockedStage: 500,
      });
      expect(rec.bestScore).toBe(BONUS_ARCADE_MAX_SINGLE_RUN_SCORE);
      expect(rec.bestCombo).toBe(BONUS_ARCADE_MAX_SINGLE_RUN_COMBO);
      expect(rec.unlockedStage).toBe(1 + BONUS_ARCADE_MAX_STAGE_JUMP);

      // Tampered victory payload on fresh gameId clamps stage jump, score, combo & emits matching proofDigest
      const outcome = completeBonusArcadeVictory(sim, 'pvz', {
        stage: 999,
        score: 2_500_000,
        combo: 4_321,
        isBoss: true,
        runId: 'anti_spike_pvz_1',
      });
      expect(outcome.ok).toBe(true);
      expect(outcome.record.unlockedStage).toBe(1 + BONUS_ARCADE_MAX_STAGE_JUMP);
      expect(outcome.record.bestScore).toBe(BONUS_ARCADE_MAX_SINGLE_RUN_SCORE);
      expect(outcome.record.bestCombo).toBe(BONUS_ARCADE_MAX_SINGLE_RUN_COMBO);
      expect(outcome.proofDigest).toBe(
        buildBonusArcadeRunProof(
          'pvz',
          1 + BONUS_ARCADE_MAX_STAGE_JUMP,
          BONUS_ARCADE_MAX_SINGLE_RUN_SCORE,
          BONUS_ARCADE_MAX_SINGLE_RUN_COMBO,
          'anti_spike_pvz_1'
        )
      );

      // Subsequent lower victory never regresses monotonic highs
      const followUp = completeBonusArcadeVictory(sim, 'pvz', {
        stage: 1,
        score: 1200,
        combo: 2,
        runId: 'anti_spike_pvz_2',
      });
      expect(followUp.ok).toBe(true);
      expect(followUp.record.bestScore).toBe(BONUS_ARCADE_MAX_SINGLE_RUN_SCORE);
      expect(followUp.record.bestCombo).toBe(BONUS_ARCADE_MAX_SINGLE_RUN_COMBO);
      expect(followUp.record.unlockedStage).toBe(1 + BONUS_ARCADE_MAX_STAGE_JUMP);
    });
  });

  describe('6. CSS Line Budget & Single-Toast Embed Regression Guards', () => {
    it('keeps src/styles/main.css safely below 8,500 lines and preserves 2-group tab styles in puzzleArcadeBonus.css', async () => {
      const { fs, path, rootDir } = await loadNodeFsAndPath();
      const mainCssPath = path.join(rootDir, 'src', 'styles', 'main.css');
      const bonusCssPath = path.join(rootDir, 'src', 'styles', 'puzzleArcadeBonus.css');

      const mainCss = fs.readFileSync(mainCssPath, 'utf8');
      const mainLineCount = mainCss.split(/\r?\n/).length;
      expect(mainLineCount).toBeLessThan(8500);

      expect(fs.existsSync(bonusCssPath)).toBe(true);
      const bonusCss = fs.readFileSync(bonusCssPath, 'utf8');
      expect(bonusCss).toContain('.pa-mode-tabs-wrap');
      expect(bonusCss).toContain('.pa-tab-group-label');
      expect(bonusCss).toMatch(/\.pa-mode-tab(?:\.is-bonus-tab|:is\([^)]*\.is-bonus-tab)/);
    });

    it.each([
      {
        file: 'block-blast.html',
        fnName: 'applyMollyClearRescue',
        innerToastRegex: /showToast\(/g,
        expectedGuardedBranches: 1,
      },
      {
        file: 'pvz.html',
        fnName: 'applyMollySunSurge',
        innerToastRegex: /state\.waveBannerText\s*=/g,
        expectedGuardedBranches: 1,
      },
    ])(
      'ensures $file ($fnName) suppresses inner DOM toast when IS_EMBED is true (single-toast UX)',
      async ({ file, fnName, innerToastRegex, expectedGuardedBranches }) => {
        const { fs, path, rootDir } = await loadNodeFsAndPath();
        const html = fs.readFileSync(path.join(rootDir, 'public', 'minigames', file), 'utf8');
        const fnStart = html.indexOf(`function ${fnName}(`);
        expect(fnStart).toBeGreaterThan(-1);

        // Slice until next top-level function declaration in script
        const afterStart = html.slice(fnStart + 10);
        const nextFnOffset = afterStart.search(/\n\s{4}function\s+[a-zA-Z0-9_]+\(/);
        const fnBody = nextFnOffset > 0 ? html.slice(fnStart, fnStart + 10 + nextFnOffset) : html.slice(fnStart, fnStart + 6000);

        // Must notify parent bridge so parent displays the single toast
        expect(fnBody).toContain('boost-applied');

        // Every inner toast/banner trigger in the Molly boost handler must be guarded by if (!IS_EMBED)
        const toastCalls = [...fnBody.matchAll(innerToastRegex)];
        expect(toastCalls.length).toBe(expectedGuardedBranches);
        const embedGuards = [...fnBody.matchAll(/if\s*\(\s*!\s*IS_EMBED\s*\)/g)];
        expect(embedGuards.length).toBeGreaterThanOrEqual(expectedGuardedBranches);

        for (const match of toastCalls) {
          const idx = match.index ?? 0;
          const preceding = fnBody.slice(Math.max(0, idx - 260), idx);
          expect(preceding).toMatch(/if\s*\(\s*!\s*IS_EMBED\s*\)\s*\{[^}]*$/);
        }
      }
    );
  });

  describe('7. 777-Stage Parity (PvZ 1–777 + Block Blast Stage Selector) & Full 9-Discipline Leaderboard / House Cup Integration', () => {
    it('verifies PvZ (pvz.html) expands to 777 stages with preserved opening 1–10, deterministic 11–777 generator, rotating lawn themes & zero Endless controls', async () => {
      const { fs, path, rootDir } = await loadNodeFsAndPath();
      const html = fs.readFileSync(path.join(rootDir, 'public', 'minigames', 'pvz.html'), 'utf8');

      // Badge & victory copy updated from 1–10 -> 1–777, zero Endless controls
      expect(html).toContain('Bảo Vệ 1–777');
      expect(html).not.toContain('Bảo Vệ 1–10');
      expect(html).toContain('const MAX_STAGE = 777;');
      expect(html).toContain('chinh phục trọn vẹn cả 777 màn Vườn Thủ Hang Sóc');
      expect(html).toContain('applyLawnThemeGrading');

      // Extract & execute MAX_STAGE, LAWN_THEMES, STAGES, and getStageConfig directly from pvz.html
      const startIdx = html.indexOf('const MAX_STAGE = 777;');
      const endIdx = html.indexOf('/* =====================================================================\n       SAFE PERSISTENCE');
      expect(startIdx).toBeGreaterThan(-1);
      expect(endIdx).toBeGreaterThan(startIdx);
      const snippet = html.slice(startIdx, endIdx);
      const extracted = new Function(`${snippet}; return { MAX_STAGE, LAWN_THEMES, STAGES, getStageConfig };`)() as {
        MAX_STAGE: number;
        LAWN_THEMES: Array<{ id: string; nameVi: string }>;
        STAGES: Array<{ stage: number; startSun: number; waves: number; hasBoss: boolean; bossHp: number; counts: number[]; weights: Record<string, number> }>;
        getStageConfig: (n: number) => {
          stage: number;
          startSun: number;
          waves: number;
          bossHp: number;
          counts: number[];
          weights: Record<string, number>;
          hasBoss: boolean;
          hpScale: number;
          speedScale: number;
          themeIndex: number;
          themeName: string;
        };
      };

      expect(extracted.MAX_STAGE).toBe(777);
      expect(extracted.STAGES).toHaveLength(10);
      expect(extracted.LAWN_THEMES.length).toBeGreaterThanOrEqual(4);

      // Opening stages 1..10: true PvZ-style gradual curve (Stage 1 basic-only with no Boss; Boss at milestone 3, 5, 8, 10)
      let prevHpScale = 0;
      let prevSpeedScale = 0;
      for (let s = 1; s <= 10; s++) {
        const cfg = extracted.getStageConfig(s);
        const raw = extracted.STAGES[s - 1];
        expect(cfg.stage).toBe(s);
        expect(cfg.startSun).toBe(raw.startSun);
        expect(cfg.waves).toBe(raw.waves);
        expect(cfg.bossHp).toBe(raw.bossHp);
        expect(cfg.counts).toEqual(raw.counts);
        expect(cfg.weights).toEqual(raw.weights);
        expect(cfg.hasBoss).toBe(raw.hasBoss);
        expect(cfg.themeIndex).toBe(0);
        expect(cfg.hpScale).toBeGreaterThanOrEqual(prevHpScale);
        expect(cfg.speedScale).toBeGreaterThanOrEqual(prevSpeedScale);
        prevHpScale = cfg.hpScale;
        prevSpeedScale = cfg.speedScale;
      }
      // Stage 1 is gentle basic-only onboarding without Boss
      expect(extracted.getStageConfig(1).hasBoss).toBe(false);
      expect(extracted.getStageConfig(1).weights).toEqual({ basic: 100, bucket: 0, barrel: 0, sprinter: 0 });
      expect(extracted.getStageConfig(1).hpScale).toBeLessThan(1.0);
      expect(extracted.getStageConfig(1).speedScale).toBeLessThan(1.0);

      // Seamless transition from Stage 10 -> Stage 11 (zero cliff jump!)
      expect(extracted.getStageConfig(11).hpScale - extracted.getStageConfig(10).hpScale).toBeLessThan(0.10);
      expect(extracted.getStageConfig(11).speedScale - extracted.getStageConfig(10).speedScale).toBeLessThan(0.05);

      // Stages 11..777: deterministic, smoothly escalating, sensible fusion-beatable caps, rotating 4 themes
      const seenThemes = new Set<number>();
      let bossStagesCount = 0;
      for (let s = 11; s <= 777; s++) {
        const cfg = extracted.getStageConfig(s);
        expect(cfg).toEqual(extracted.getStageConfig(s)); // strictly deterministic
        expect(cfg.stage).toBe(s);
        expect(cfg.waves).toBeGreaterThanOrEqual(3);
        expect(cfg.waves).toBeLessThanOrEqual(4);
        expect(cfg.counts).toHaveLength(cfg.waves);
        expect(cfg.startSun).toBeGreaterThanOrEqual(250);
        expect(cfg.startSun).toBeLessThanOrEqual(300);
        expect(cfg.bossHp).toBeGreaterThanOrEqual(2700);
        expect(cfg.bossHp).toBeLessThanOrEqual(11500);
        expect(cfg.hpScale).toBeGreaterThanOrEqual(1.18);
        expect(cfg.hpScale).toBeLessThanOrEqual(2.20);
        expect(cfg.hpScale).toBeGreaterThanOrEqual(prevHpScale);
        expect(cfg.speedScale).toBeGreaterThanOrEqual(prevSpeedScale);
        expect(cfg.hasBoss).toBe(s === 777 || s % 5 === 0);
        if (cfg.hasBoss) bossStagesCount++;
        seenThemes.add(cfg.themeIndex);
        prevHpScale = cfg.hpScale;
        prevSpeedScale = cfg.speedScale;
      }
      expect(seenThemes.size).toBe(4);
      expect(bossStagesCount).toBeGreaterThan(140);
      expect(extracted.getStageConfig(777).hasBoss).toBe(true);
      expect(extracted.getStageConfig(9999).stage).toBe(777);
      expect(extracted.getStageConfig(0).stage).toBe(1);
    });

    it('verifies Khảm Ngọc (block-blast.html) exposes compact unlocked stage selector ‹ Màn X › inside .hs-bb-goalbar', async () => {
      const { fs, path, rootDir } = await loadNodeFsAndPath();
      const html = fs.readFileSync(path.join(rootDir, 'public', 'minigames', 'block-blast.html'), 'utf8');

      // Stage nav markup sits inside .hs-bb-goalbar wrapping #uiStageBadge with #btnPrevStage & #btnNextStage
      const goalbarMatch = html.match(/<section class="hs-bb-goalbar"[\s\S]*?<\/section>/);
      expect(goalbarMatch).not.toBeNull();
      const goalbarHtml = goalbarMatch![0];
      expect(goalbarHtml).toContain('class="hs-bb-stage-nav"');
      expect(goalbarHtml).toContain('id="btnPrevStage"');
      expect(goalbarHtml).toContain('id="uiStageBadge"');
      expect(goalbarHtml).toContain('id="btnNextStage"');
      expect(goalbarHtml.indexOf('id="btnPrevStage"')).toBeLessThan(goalbarHtml.indexOf('id="uiStageBadge"'));
      expect(goalbarHtml.indexOf('id="uiStageBadge"')).toBeLessThan(goalbarHtml.indexOf('id="btnNextStage"'));

      // Disable boundaries & click wiring
      expect(html).toContain('btnPrevStage.disabled = state.stage <= 1;');
      expect(html).toContain('btnNextStage.disabled = state.stage >= Math.min(MAX_STAGE, state.unlockedStage);');
      expect(html).toContain('setupStage(state.stage - 1)');
      expect(html).toContain('setupStage(state.stage + 1)');
      expect(html).toContain('const MAX_STAGE = 777;');
    });

    it('scores block_blast, pvz & bubble_shooter on Weekly House Cup Leaderboard (10 disciplines), Alliance 200k eligibility, and House Cup UI cards', async () => {
      clearCachedCloudLeaderboards();
      resetHouseCupViewForTest();
      try {
        expect(SCORED_LEADERBOARD_GAMES).toHaveLength(10);
        expect(ALL_LEADERBOARD_GAMES).toEqual(SCORED_LEADERBOARD_GAMES);
        expect(HOUSE_CUP_LEADERBOARD_GAMES).toHaveLength(10);
        expect(HOUSE_CUP_DISCIPLINE_ORDER).toHaveLength(9);
        expect(HOUSE_CUP_ALL_DISCIPLINE_ORDER).toHaveLength(10);
        expect(OVERALL_ONLY_LEADERBOARD_GAMES).toEqual([]);
        for (const gid of BONUS_ARCADE_ORDER) {
          expect(SCORED_LEADERBOARD_GAMES).toContain(gid);
          expect(HOUSE_CUP_LEADERBOARD_GAMES).toContain(gid);
          expect(isScoredLeaderboardGame(gid)).toBe(true);
          expect(isOverallOnlyLeaderboardGame(gid)).toBe(false);
          expect(isHouseCupLeaderboardGame(gid)).toBe(true);
          expect(HOUSE_CUP_DISCIPLINE_ORDER as readonly string[]).toContain(gid);
          expect(HOUSE_CUP_ALL_DISCIPLINE_ORDER as readonly string[]).toContain(gid);
          expect(LEADERBOARD_GAME_META[gid].cupTitleVi).toContain('Khớp Cúp Nhà');
        }
        expect(LEADERBOARD_GAME_META.block_blast.spriteIcon).toBe('/game/trang-trai-hang-soc/sprites/res_brick.webp');
        expect(LEADERBOARD_GAME_META.pvz.spriteIcon).toBe('/game/trang-trai-hang-soc/sprites/ui_icon_seed_sack.webp');
        expect(LEADERBOARD_GAME_META.bubble_shooter.spriteIcon).toBe(
          '/game/trang-trai-hang-soc/paintings/bubble-shooter/orb_rainbow.webp'
        );

        const sim = createFreshSim();
        sim.lockPlayerHouse('Ravenclaw');
        applyHouseCup({
          weekKey: '2026-W48',
          mode: 'f2',
          unlimited: true,
          house: 'Ravenclaw',
          memberTodayPoints: 0,
          memberDailyCap: 0,
          memberBank: 0,
          memberTier: 1,
          perTier: 300,
        });

        // Seed a real weekly cloud rival in Khảm Ngọc with 3 weekly stages (60 pts) and 3 all-time stages
        setCachedCloudLeaderboardEntries(
          'block_blast',
          [
            {
              userId: 'bb_cloud_rival',
              name: 'Cho Chang',
              parkName: 'Tháp Lam Ngọc',
              friendCode: 'HS-CHOC-09',
              avatarEmoji: '🦅',
              house: 'Ravenclaw',
              weekKey: '2026-W48',
              weeklyCleared: 3,
              weeklyScore: 60,
              weeklyWins: 3,
              bestStage: 3,
              primaryValue: 3,
              ratingScore: 60,
              totalWins: 3,
              bestStreak: 3,
              detailLabelVi: '3 thắng tuần • 🔥×3',
              updatedAt: Date.now(),
            },
          ],
          '2026-W48'
        );
        setCachedCloudOverallLeaderboardEntries('block_blast', [
          {
            userId: 'bb_cloud_rival',
            name: 'Cho Chang',
            parkName: 'Tháp Lam Ngọc',
            friendCode: 'HS-CHOC-09',
            avatarEmoji: '🦅',
            house: 'Ravenclaw',
            bestStage: 3,
            primaryValue: 3,
            ratingScore: 465,
            totalWins: 3,
            bestStreak: 3,
            detailLabelVi: '3 màn tích luỹ',
            updatedAt: Date.now(),
          },
        ]);

        // Race-condition resilience (1): even if a 'score' sync raises unlockedStage AND getPlayerMinigameRank()
        // runs BEFORE 'victory' arrives, stage 1 victory must still award 1 weekly stage & 20 weekly weighted points!
        sim.recordBonusArcadeScore('block_blast', { bestScore: 2300, bestCombo: 4, unlockedStage: 2 });
        expect(sim.getPlayerMinigameRank('block_blast', 'valley')).toBeGreaterThanOrEqual(1);
        expect(sim.state.minigameLeaderboard?.records.block_blast.bestStage).toBe(0);
        const stage1Outcome = sim.completeBonusArcadeVictory('block_blast', {
          stage: 1,
          score: 2300,
          combo: 4,
          runId: 'lb_bb_stage_1',
        });
        expect(stage1Outcome.ok).toBe(true);
        expect(sim.state.minigameLeaderboard?.records.block_blast.weekly?.stagesCleared).toBe(1);
        expect(sim.state.minigameLeaderboard?.records.block_blast.weekly?.weightedScore).toBe(20);
        // Below 5-stage House Cup threshold -> 0 contribution points yet
        expect(sim.getMinigameLeaderboard('block_blast', 'valley').playerEntry.cupContributionPoints).toBe(0);

        // Win stages 2..5 in block_blast (total 5 weekly stages -> 100 weighted pts, +100 House Cup pts at #1, qualifies for 200k Alliance pool!)
        let lastOutcome = stage1Outcome;
        for (let s = 2; s <= 5; s++) {
          lastOutcome = sim.completeBonusArcadeVictory('block_blast', {
            stage: s,
            score: 2000 + s * 300,
            combo: 3 + s,
            runId: `lb_bb_stage_${s}`,
          });
          expect(lastOutcome.ok).toBe(true);
          expect(lastOutcome.leaderboardRankUp).toBeDefined();
          expect(lastOutcome.leaderboardRankUp!.gameId).toBe('block_blast');
        }
        expect(sim.state.minigamePlays?.block_blast).toBe(5);
        const allianceElig = evaluateAllianceWeeklyRewardEligibility(sim.state.minigamePlays);
        expect(allianceElig.qualified).toBe(true);
        expect(allianceElig.bestDiscipline).toBe('block_blast');
        expect(allianceElig.bestPlays).toBe(5);

        // Weekly 'valley' query returns House Cup weekly standings with +100 contribution points at Rank #1
        const weeklyStanding = sim.getMinigameLeaderboard('block_blast', 'valley');
        expect(weeklyStanding.scope).toBe('valley');
        expect(weeklyStanding.weekKey).toBe('2026-W48');
        expect(weeklyStanding.playerRank).toBe(1);
        expect(weeklyStanding.playerEntry.primaryValue).toBe(5);
        expect(weeklyStanding.playerEntry.primaryDisplayVi).toBe('5 màn tuần');
        expect(weeklyStanding.playerEntry.ratingScore).toBe(100);
        expect(weeklyStanding.playerEntry.cupContributionPoints).toBe(100);
        expect(weeklyStanding.playerEntry.allTimeStageDisplayVi).toBe('Màn 5/777');
        expect(sim.state.minigameLeaderboard?.records.block_blast.weekly?.stagesCleared).toBe(5);
        expect(sim.state.minigameLeaderboard?.records.block_blast.weekly?.weightedScore).toBe(100);

        // Overall scope still ranks all-time cleared stages cleanly (with 0 cupContributionPoints on all-time view)
        const overallStanding = sim.getMinigameLeaderboard('block_blast', 'overall');
        expect(overallStanding.scope).toBe('overall');
        expect(overallStanding.weekKey).toBe('all_time');
        expect(overallStanding.playerRank).toBe(1);
        expect(overallStanding.playerEntry.primaryValue).toBe(5);
        expect(overallStanding.playerEntry.primaryDisplayVi).toBe('5 màn');
        expect(overallStanding.playerEntry.cupContributionPoints).toBe(0);

        // Anti-farming check: replaying already-cleared Stage 1 must NOT inflate weekly stages, weekly score, or bestStage
        const replayWin = sim.completeBonusArcadeVictory('block_blast', {
          stage: 1,
          score: 1800,
          combo: 2,
          runId: 'lb_bb_replay_stage_1',
        });
        expect(replayWin.ok).toBe(true);
        expect(sim.getMinigameLeaderboard('block_blast', 'valley').playerEntry.primaryValue).toBe(5);
        expect(sim.getMinigameLeaderboard('block_blast', 'valley').playerEntry.ratingScore).toBe(100);
        expect(sim.getMinigameLeaderboard('block_blast', 'overall').playerEntry.allTimeBestStage).toBe(5);

        // Race-condition resilience (2): even AFTER prior replays (winsCount > bestStage), if 'score' bumps
        // unlockedStage ahead AND getPlayerMinigameRank() runs before 'victory' on Stage 6, Stage 6 still awards +20 weekly pts!
        sim.recordBonusArcadeScore('block_blast', { bestScore: 4200, bestCombo: 9, unlockedStage: 7 });
        expect(sim.getPlayerMinigameRank('block_blast', 'valley')).toBeGreaterThanOrEqual(1);
        expect(sim.state.minigameLeaderboard?.records.block_blast.bestStage).toBe(5);
        const stage6Outcome = sim.completeBonusArcadeVictory('block_blast', {
          stage: 6,
          score: 4200,
          combo: 9,
          runId: 'lb_bb_stage_6_after_replay_score_race',
        });
        expect(stage6Outcome.ok).toBe(true);
        expect(sim.state.minigameLeaderboard?.records.block_blast.weekly?.stagesCleared).toBe(6);
        expect(sim.state.minigameLeaderboard?.records.block_blast.weekly?.weightedScore).toBe(120);

        // Peak-stage (777) anti-farming: at bestStage = 777, replaying Stage 1 via stage-picker awards 0 weekly points,
        // while replaying Stage 777 awards +1 weekly stage & +35 weighted points!
        const peakSim = createFreshSim();
        peakSim.lockPlayerHouse('Ravenclaw');
        const peakRec = ensureBonusArcadeState(peakSim.state).pvz;
        peakRec.unlockedStage = 777;
        peakRec.clearedStages = 777;
        peakRec.highestVerifiedStage = 777;
        peakRec.winsCount = 777;
        ensureMinigameLeaderboardState(peakSim.state);
        expect(peakSim.state.minigameLeaderboard?.records.pvz.bestStage).toBe(777);
        peakSim.completeBonusArcadeVictory('pvz', { stage: 1, score: 2100, combo: 2, runId: 'peak_replay_s1' });
        expect(peakSim.state.minigameLeaderboard?.records.pvz.weekly?.stagesCleared ?? 0).toBe(0);
        expect(peakSim.state.minigameLeaderboard?.records.pvz.weekly?.weightedScore ?? 0).toBe(0);
        peakSim.completeBonusArcadeVictory('pvz', { stage: 777, score: 9500, combo: 8, runId: 'peak_replay_s777' });
        expect(peakSim.state.minigameLeaderboard?.records.pvz.weekly?.stagesCleared).toBe(1);
        expect(peakSim.state.minigameLeaderboard?.records.pvz.weekly?.weightedScore).toBe(35);

        // Win 5 stages in pvz -> records weekly House Cup progress (+100 pts at #1) and minigamePlays.pvz = 5
        for (let s = 1; s <= 5; s++) {
          const pvzWin = sim.completeBonusArcadeVictory('pvz', {
            stage: s,
            score: 2900 + s * 200,
            combo: 2 + s,
            runId: `lb_pvz_${s}`,
          });
          expect(pvzWin.leaderboardRankUp?.gameId).toBe('pvz');
        }
        expect(sim.state.minigameLeaderboard?.records.pvz.bestStage).toBe(5);
        expect(sim.state.minigameLeaderboard?.records.pvz.weekly?.stagesCleared).toBe(5);
        expect(sim.state.minigameLeaderboard?.records.pvz.weekly?.weightedScore).toBe(100);
        expect(sim.state.minigamePlays?.pvz).toBe(5);
        expect(sim.getMinigameLeaderboard('pvz', 'valley').playerEntry.cupContributionPoints).toBe(100);

        // Win 5 stages in bubble_shooter -> records weekly House Cup progress (+100 pts at #1), compost/pasture -25%/dew specialty, and minigamePlays.bubble_shooter = 5
        const nowBs = Date.now();
        const pastureReadyBefore = nowBs + 20 * 60 * 1000;
        sim.state.buildings.push({
          uid: 'bs_test_pasture_1',
          itemId: 'burrow_animal_pasture',
          gx: 18,
          gy: 18,
          rotation: 0,
          stars: 1,
          placedAt: nowBs - 10_000,
          constructEndsAt: 0,
          lastTickAt: nowBs,
          storedSickle: 0,
          storedXp: 0,
          readyBubbles: 0,
          durability: 100,
          visitorsServed: 0,
          pastureAnimalId: 'daisy_cow',
          pastureReadyAt: pastureReadyBefore,
        });
        const compostBeforeBs = sim.state.herbalCompost ?? 0;
        const dewBeforeBs = sim.state.morningDewPhials ?? 0;
        for (let s = 1; s <= 5; s++) {
          const bsWin = sim.completeBonusArcadeVictory('bubble_shooter', {
            stage: s,
            score: 3100 + s * 250,
            combo: 2 + s,
            isBoss: s % 5 === 0,
            runId: `lb_bs_${s}`,
          });
          expect(bsWin.ok).toBe(true);
          expect(bsWin.leaderboardRankUp?.gameId).toBe('bubble_shooter');
          expect(bsWin.specialtySummaryVi).toContain('Phân Ủ');
          if (s === 1) {
            expect(bsWin.specialtySummaryVi).toContain('Chuồng −');
          }
        }
        const bsPasture = sim.state.buildings.find((b) => b.uid === 'bs_test_pasture_1')!;
        expect(bsPasture.pastureReadyAt!).toBeLessThan(pastureReadyBefore - 4 * 60 * 1000);
        expect(sim.state.herbalCompost).toBe(compostBeforeBs + 5);
        expect(sim.state.morningDewPhials).toBe(dewBeforeBs + 1); // +1 Morning Dew at 3rd win
        expect(sim.state.minigameLeaderboard?.records.bubble_shooter.bestStage).toBe(5);
        expect(sim.state.minigameLeaderboard?.records.bubble_shooter.weekly?.stagesCleared).toBe(5);
        expect(sim.state.minigameLeaderboard?.records.bubble_shooter.weekly?.weightedScore).toBe(100);
        expect(sim.state.minigamePlays?.bubble_shooter).toBe(5);
        expect(sim.getMinigameLeaderboard('bubble_shooter', 'valley').playerEntry.cupContributionPoints).toBe(100);

        // Verify block-blast.html emits 'victory' BEFORE emitScoreSync() (matching pvz.html)
        const { fs, path, rootDir } = await loadNodeFsAndPath();
        const bbHtml = fs.readFileSync(path.join(rootDir, 'public', 'minigames', 'block-blast.html'), 'utf8');
        const winBlockIdx = bbHtml.indexOf('if (isAdventureStageCleared())');
        const winBlock = bbHtml.slice(winBlockIdx, winBlockIdx + 700);
        expect(winBlock.indexOf("postToParent('victory'")).toBeGreaterThan(-1);
        expect(winBlock.indexOf('emitScoreSync()')).toBeGreaterThan(winBlock.indexOf("postToParent('victory'"));

        // House Cup totals & bracket scoring include all 10 disciplines (6 classic + block_blast + pvz + bubble_shooter + farm) while still ignoring removed legacy 'suika'
        const payloadWithBonus = {
          match3: { Gryffindor: 100, Slytherin: 80, Ravenclaw: 60, Hufflepuff: 40 },
          caro: { Gryffindor: 80, Slytherin: 100, Ravenclaw: 60, Hufflepuff: 40 },
          sudoku: { Gryffindor: 60, Slytherin: 80, Ravenclaw: 100, Hufflepuff: 40 },
          chess: { Gryffindor: 40, Slytherin: 60, Ravenclaw: 80, Hufflepuff: 100 },
          blocks: { Gryffindor: 100, Slytherin: 60, Ravenclaw: 80, Hufflepuff: 40 },
          jigsaw: { Gryffindor: 60, Slytherin: 100, Ravenclaw: 40, Hufflepuff: 80 },
          block_blast: { Gryffindor: 90, Slytherin: 70, Ravenclaw: 130, Hufflepuff: 50 },
          suika: { Gryffindor: 999, Slytherin: 999, Ravenclaw: 999, Hufflepuff: 999 },
          pvz: { Gryffindor: 50, Slytherin: 120, Ravenclaw: 95, Hufflepuff: 75 },
          bubble_shooter: { Gryffindor: 70, Slytherin: 85, Ravenclaw: 110, Hufflepuff: 140 },
          farm: { Gryffindor: 90, Slytherin: 80, Ravenclaw: 70, Hufflepuff: 110 },
        };
        applyHouseCup({
          weekKey: '2026-W48',
          mode: 'f2',
          disciplines: payloadWithBonus,
          house: 'Ravenclaw',
          memberTodayPoints: 0,
          memberDailyCap: 0,
          memberBank: 0,
          memberTier: 1,
          perTier: 300,
        });
        const cupSummaries = houseCupDisciplineSummaries();
        expect(cupSummaries).toHaveLength(10);
        expect(cupSummaries.map((s) => s.id)).toEqual([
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
        expect(cupSummaries.find((s) => s.id === 'block_blast')?.leaderHouse).toBe('Ravenclaw');
        expect(cupSummaries.find((s) => s.id === 'pvz')?.leaderHouse).toBe('Slytherin');
        expect(cupSummaries.find((s) => s.id === 'bubble_shooter')?.leaderHouse).toBe('Hufflepuff');
        const f2Totals = computeF2HouseTotals(payloadWithBonus as never);
        expect(f2Totals.summaries).toHaveLength(10);
        // Gryffindor = 100+80+60+40+100+60+90+50+70+90 = 740 (suika's 999 strictly ignored!)
        expect(f2Totals.houses.Gryffindor).toBe(740);
        // Ravenclaw = 60+60+100+80+80+40+130+95+110+70 = 825
        expect(f2Totals.houses.Ravenclaw).toBe(825);
        expect(computeDisciplineBracketTotals(payloadWithBonus as never).summaries).toHaveLength(10);

        // House Cup intro dialog renders all 10 discipline cards including Khảm Ngọc, Vườn Thủ & Bắn Bóng
        const { questsUiRenderHouseCupIntroDialog } = await import('../../ui/hudQuestsAndSettings');
        const cupBox = { innerHTML: '', querySelector: () => null, querySelectorAll: () => [] };
        questsUiRenderHouseCupIntroDialog({
          sim,
          root: {
            querySelector: (sel: string) => (sel === '#houseCupIntroDialogContent' ? cupBox : null),
          },
        } as never);
        expect(cupBox.innerHTML).toContain('10 môn Cúp Nhà');
        expect(cupBox.innerHTML).toContain('data-cup-play="block_blast"');
        expect(cupBox.innerHTML).toContain('Khảm Ngọc');
        expect(cupBox.innerHTML).toContain('data-cup-play="pvz"');
        expect(cupBox.innerHTML).toContain('Vườn Thủ');
        expect(cupBox.innerHTML).toContain('data-cup-play="bubble_shooter"');
        expect(cupBox.innerHTML).toContain('Bắn Bóng');

        // LeaderboardModalController renders all 10 tabs; selecting pvz keeps weekly House Cup scope ('valley') with +100 đ Nhà
        const { LeaderboardModalController } = await import('../../ui/leaderboardModal');
        const mount = {
          innerHTML: '',
          querySelectorAll: () => [],
          querySelector: () => null,
        };
        const fakeRoot = {
          querySelector: (sel: string) => (sel === '#leaderboardTabMount' ? mount : null),
        };
        const modal = new LeaderboardModalController(fakeRoot as never, sim);
        modal.configure('pvz', 'valley');
        expect(modal.activeScope).toBe('valley');
        modal.render(mount as never);
        expect(mount.innerHTML).toContain('Khảm Ngọc');
        expect(mount.innerHTML).not.toContain('Hợp Quả');
        expect(mount.innerHTML).toContain('Vườn Thủ');
        expect(mount.innerHTML).toContain('Bắn Bóng');
        expect(mount.innerHTML).toContain('BXH Tuần 2026-W48');
        expect(mount.innerHTML).toContain('data-lb-scope="valley"');
        expect(mount.innerHTML).toContain('+100 đ Nhà');
        expect(mount.innerHTML).not.toContain('Không tính Cúp Nhà');

        // Legacy save migration: backfills leaderboard & House Cup minigamePlays for block_blast & pvz, and strips removed suika records safely
        const legacyRaw = JSON.parse(JSON.stringify(sim.state));
        delete legacyRaw.minigameLeaderboard.records.block_blast;
        legacyRaw.minigameLeaderboard.records.suika = { bestStage: 3, highScore: 1000, bestSessionScore: 500, totalWins: 3, bestStreak: 2, updatedAt: 1 };
        delete legacyRaw.minigameLeaderboard.records.pvz;
        delete legacyRaw.minigamePlays;
        legacyRaw.bonusArcade = {
          block_blast: { unlockedStage: 9, clearedStages: 8, bestScore: 18_200, bestCombo: 7, winsCount: 10 },
          suika: { unlockedStage: 4, clearedStages: 3, bestScore: 6_400, bestCombo: 8, winsCount: 4 },
          pvz: { unlockedStage: 12, clearedStages: 11, bestScore: 22_000, bestCombo: 4, winsCount: 11 },
        };
        const migrated = migrateLoadedState(legacyRaw);
        expect(migrated.minigamePlays?.block_blast).toBe(10);
        expect((migrated.minigamePlays as Record<string, unknown> | undefined)?.suika).toBeUndefined();
        expect(migrated.minigamePlays?.pvz).toBe(11);
        const lbAfterMigrate = ensureMinigameLeaderboardState(migrated);
        expect(lbAfterMigrate.records.block_blast.bestStage).toBe(8);
        expect((lbAfterMigrate.records as unknown as Record<string, unknown>).suika).toBeUndefined();
        expect(lbAfterMigrate.records.pvz.bestStage).toBe(11);
        expect(lbAfterMigrate.records.pvz.highScore).toBeGreaterThan(0);
      } finally {
        clearCachedCloudLeaderboards();
        resetHouseCupViewForTest();
      }
    });
  });

  describe('8. PvZ Fusion 2026 Upgrade (Gói 1 + Gói 2) Mechanics, Recipes, Tools & Biome Laws', () => {
    it('validates PvZ inline JS syntax, 10 seeds, 4 tools, 3-layer grid, 24 recipes, 12 Odyssey buffs, 4 real biomes & 3 new invaders', async () => {
      const { fs, path, rootDir } = await loadNodeFsAndPath();
      const html = fs.readFileSync(path.join(rootDir, 'public', 'minigames', 'pvz.html'), 'utf8');

      // 1. Verify zero JS syntax errors across the entire inline <script>
      const scriptMatches = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
      expect(scriptMatches.length).toBeGreaterThanOrEqual(1);
      const mainScript = scriptMatches[scriptMatches.length - 1][1];
      expect(() => new Function(mainScript)).not.toThrow();

      // 2. Verify required UI elements for 4 tools, Odyssey dialog, Biome pill & Almanac filters
      for (const marker of [
        'id="btnGlove"',
        'id="btnHammer"',
        'id="btnPlantFood"',
        'id="btnShovel"',
        'id="odysseyDialog"',
        'id="uiBiomePill"',
        'id="uiOdysseyChips"',
        'id="almanacFilters"',
        'shellGrid',
        'groundGrid',
        'tombstones',
        'drawWaterLane',
        'drawBiomeFog',
        'drawEnemyShots',
      ]) {
        expect(html).toContain(marker);
      }

      // 3. Extract & execute BASE_SEEDS, PLANT_DEFS, FUSION_RECIPES, getFusionResult, ODYSSEY_BUFFS, INVADER_TYPES, LAWN_THEMES, getStageConfig
      const startIdx = html.indexOf('const BASE_SEEDS = [');
      const endIdx = html.indexOf('/* =====================================================================\n       SAFE PERSISTENCE');
      expect(startIdx).toBeGreaterThan(-1);
      expect(endIdx).toBeGreaterThan(startIdx);
      const snippet = html.slice(startIdx, endIdx);
      const pvz = new Function(
        `${snippet}; return { BASE_SEEDS, PLANT_DEFS, FUSION_RECIPES, getFusionResult, ODYSSEY_BUFFS, INVADER_TYPES, LAWN_THEMES, getStageConfig };`
      )() as {
        BASE_SEEDS: Array<{ id: string; layer?: string; cost: number }>;
        PLANT_DEFS: Record<string, { id: string; tier: number; layer: string; hp: number }>;
        FUSION_RECIPES: Array<{ result: string; a: string; b: string; cat: string }>;
        getFusionResult: (a: string, b: string) => string | null;
        ODYSSEY_BUFFS: Array<{ id: string; title: string }>;
        INVADER_TYPES: Record<string, { id: string; hp: number }>;
        LAWN_THEMES: Array<{ id: string; hasGraves: boolean; hasFog: boolean; hasFrost: boolean; sunCadenceMult: number; fireDmgMult: number }>;
        getStageConfig: (s: number) => {
          themeIndex: number;
          hasWaterLane: boolean;
          tombstoneCount: number;
          bossVariant: string;
          specialWeights: { jumper: number; digger: number; catapult: number };
        };
      };

      // 10 base seeds spanning main, shell, ground & instant layers
      expect(pvz.BASE_SEEDS).toHaveLength(10);
      expect(pvz.BASE_SEEDS.map((s) => s.id)).toEqual(
        expect.arrayContaining(['sunflower', 'peashooter', 'wallnut', 'snowpea', 'fireflower', 'mandrake', 'pumpkin', 'torchwood', 'spikeweed', 'cherrybomb'])
      );
      expect(pvz.PLANT_DEFS.pumpkin.layer).toBe('shell');
      expect(pvz.PLANT_DEFS.spikeweed.layer).toBe('ground');
      expect(pvz.PLANT_DEFS.cherrybomb.layer).toBe('instant');

      // 24 Fusion Recipes — every recipe resolves symmetrically in getFusionResult & exists in PLANT_DEFS
      expect(pvz.FUSION_RECIPES).toHaveLength(24);
      expect(Object.keys(pvz.PLANT_DEFS)).toHaveLength(34);
      for (const rec of pvz.FUSION_RECIPES) {
        expect(pvz.PLANT_DEFS[rec.result]).toBeDefined();
        expect(pvz.getFusionResult(rec.a, rec.b)).toBe(rec.result);
        expect(pvz.getFusionResult(rec.b, rec.a)).toBe(rec.result);
      }

      // Cross-Tier 2 Glove Fusions & Tier 4 Odyssey Ultimate
      expect(pvz.getFusionResult('solar_phoenix', 'cherrybomb')).toBe('doom_phoenix');
      expect(pvz.getFusionResult('gatling_pyro', 'thermal_nova')).toBe('doom_phoenix');
      expect(pvz.getFusionResult('inferno_nut', 'quake_nut')).toBe('obsidian_wall');
      expect(pvz.getFusionResult('fire_spike', 'frost_spike')).toBe('obsidian_spike');
      expect(pvz.getFusionResult('pumpkin', 'spikeweed')).toBe('thorn_pumpkin');
      expect(pvz.PLANT_DEFS.doom_phoenix.tier).toBe(4);

      // 12 Odyssey Roguelike Buffs
      expect(pvz.ODYSSEY_BUFFS).toHaveLength(12);
      expect(new Set(pvz.ODYSSEY_BUFFS.map((b) => b.id)).size).toBe(12);

      // 9 Invader Types including Jumper, Digger, Catapult
      expect(Object.keys(pvz.INVADER_TYPES)).toHaveLength(9);
      expect(pvz.INVADER_TYPES.jumper).toBeDefined();
      expect(pvz.INVADER_TYPES.digger).toBeDefined();
      expect(pvz.INVADER_TYPES.catapult).toBeDefined();

      // 4 Real Biome Laws + Water Lane + Tombstones + Boss Variants
      expect(pvz.LAWN_THEMES).toHaveLength(4);
      const nightTheme = pvz.LAWN_THEMES.find((t) => t.id === 'misty_twilight')!;
      const frostTheme = pvz.LAWN_THEMES.find((t) => t.id === 'frosty_yule')!;
      const duskTheme = pvz.LAWN_THEMES.find((t) => t.id === 'golden_dusk')!;
      expect(nightTheme.hasGraves).toBe(true);
      expect(nightTheme.hasFog).toBe(true);
      expect(nightTheme.sunCadenceMult).toBeGreaterThan(1.3);
      expect(frostTheme.hasFrost).toBe(true);
      expect(duskTheme.fireDmgMult).toBeGreaterThan(1.1);

      // Check deterministic biome mechanics across sample stages
      expect(pvz.getStageConfig(9).hasWaterLane).toBe(true);
      expect(pvz.getStageConfig(10).bossVariant).toBe('pyro_lord');
      expect(pvz.getStageConfig(16).tombstoneCount).toBeGreaterThanOrEqual(2); // Night Forbidden Forest (gradual 2 -> 4 tombstones)
      expect(pvz.getStageConfig(16).bossVariant).toBe('shadow_lord');
      expect(pvz.getStageConfig(21).hasWaterLane).toBe(true); // Frosty Yule + Black Lake Water Lane
      expect(pvz.getStageConfig(21).bossVariant).toBe('frost_lord');
      expect(pvz.getStageConfig(8).specialWeights.catapult).toBeGreaterThan(0);
    });
  });

  describe('9. All-in-One 2026 Polish (PvZ 2.5D Art & Autosave, Block Blast & Suika Upgrades, Lazy Renderers, Edit Mode & ProofDigest Bridge)', () => {
    it('verifies all 18 bespoke PvZ 2.5D artworks exist, are wired in pvz.html, and Pre-Wave Preview + Mid-Stage Autosave are present', async () => {
      const { fs, path, rootDir } = await loadNodeFsAndPath();
      const html = fs.readFileSync(path.join(rootDir, 'public', 'minigames', 'pvz.html'), 'utf8');
      const pvzArtDir = path.join(rootDir, 'public', 'paintings', 'pvz');

      const expectedNewArt = [
        'fusion_doom_phoenix.webp',
        'fusion_gatling_pyro.webp',
        'fusion_gatling_frost.webp',
        'fusion_obsidian_wall.webp',
        'fusion_frost_torch.webp',
        'fusion_solar_torch.webp',
        'fusion_cherry_pea.webp',
        'fusion_cherry_nut.webp',
        'fusion_obsidian_spike.webp',
        'fusion_fire_spike.webp',
        'fusion_frost_spike.webp',
        'fusion_thorn_pumpkin.webp',
        'fusion_inferno_pumpkin.webp',
        'fusion_frost_pumpkin.webp',
        'fusion_solar_pumpkin.webp',
        'villain_jumper.webp',
        'villain_digger.webp',
        'villain_catapult.webp',
      ];
      for (const file of expectedNewArt) {
        expect(fs.existsSync(path.join(pvzArtDir, file))).toBe(true);
        expect(html).toContain(`/${file}`);
      }

      // Pre-wave scouting preview card & mid-stage autosave/resume
      for (const marker of [
        'id="pvzPrepCard"',
        'serializeActiveRun',
        'resumeSavedRun',
        'activeRun',
        'visibilitychange',
        'pagehide',
      ]) {
        expect(html).toContain(marker);
      }
    });

    it('verifies Khảm Ngọc (block-blast.html) authentic 2026 stage-only gameplay: zero Classic/Endless mode, zero rotation, zero gravity, 41 fixed shapes, 3-move combo grace, scoring + All Clear +300, smart DFS deal & 24 Adventure patterns', async () => {
      const { fs, path, rootDir } = await loadNodeFsAndPath();
      const html = fs.readFileSync(path.join(rootDir, 'public', 'minigames', 'block-blast.html'), 'utf8');
      const scriptMatches = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
      expect(scriptMatches.length).toBeGreaterThanOrEqual(1);
      const mainScript = scriptMatches[scriptMatches.length - 1][1];
      expect(() => new Function(mainScript)).not.toThrow();

      // Authentic Block Blast 2026 stage-only UI & zero Classic/non-Block-Blast gimmicks
      for (const marker of [
        'id="btnModeStage"',
        'id="uiGracePips"',
        'id="btnDlgRevive"',
        'id="uiStreakPill"',
        'id="uiHazardHint"',
        'COMBO_GRACE_MOVES = 3',
        'ALL_CLEAR_BONUS = 300',
        'evaluateTripletSolvability',
        'performRevive',
        'bomb_tile',
        'vine',
        'ice',
      ]) {
        expect(html).toContain(marker);
      }
      expect(html).not.toContain('id="btnModeClassic"');
      expect(html).not.toContain('setupClassic');
      expect(html).not.toContain('id="btnRotate"');
      expect(html).not.toContain('id="btnGravityToggle"');
      expect(html).not.toContain('applyTetrisGravity');
      expect(html).not.toContain('btnDragonBlast');

      // Extract & execute core Block Blast 2026 pure rules directly from block-blast.html
      const shapesStart = html.indexOf('const BB_SHAPES = [');
      const audioStart = html.indexOf('    // =========================================================================\n    // 4. AUDIO:');
      expect(shapesStart).toBeGreaterThan(-1);
      expect(audioStart).toBeGreaterThan(shapesStart);
      const coreSnippet = html.slice(shapesStart, audioStart);
      const bb = new Function(
        `const GRID = 8; const MAX_STAGE = 777; const ALL_CLEAR_BONUS = 300;
         const GEM_TYPES = [
           { id: 'ruby', name: 'Hồng Ngọc', sprite: '../sprites/m3_gem_ruby.webp', colorIdx: 0 },
           { id: 'emerald', name: 'Lục Bảo', sprite: '../sprites/m3_gem_emerald.webp', colorIdx: 3 },
           { id: 'sapphire', name: 'Lam Ngọc', sprite: '../sprites/m3_gem_sapphire.webp', colorIdx: 5 },
           { id: 'topaz', name: 'Hoàng Ngọc', sprite: '../sprites/m3_gem_topaz.webp', colorIdx: 2 },
           { id: 'amethyst', name: 'Thạch Anh', sprite: '../sprites/m3_gem_amethyst.webp', colorIdx: 6 },
         ];
         ${coreSnippet};
         return { BB_SHAPES, ADVENTURE_PATTERNS, getStageHazardConfig, getAdventureStageConfig, computeBlockBlastScore };`
      )() as {
        BB_SHAPES: Array<{ id: string; cells: number[][]; rows: number; cols: number; tier: string }>;
        ADVENTURE_PATTERNS: string[][];
        getStageHazardConfig: (s: number) => { hasIce: boolean; hasVine: boolean; hasBombTile: boolean };
        getAdventureStageConfig: (s: number) => {
          stage: number;
          isMilestone: boolean;
          isGemStage: boolean;
          isScoreStage: boolean;
          goalScore: number;
          gemGoals: Array<{ id: string; target: number }>;
        };
        computeBlockBlastScore: (
          cellsPlaced: number,
          linesCleared: number,
          newCombo: number,
          isAllClear: boolean
        ) => { placementPts: number; linePts: number; allClearPts: number; total: number };
      };

      // 41 authentic non-rotatable shapes including 2-block & 3-block diagonals, 1x5 bars & 3x3 square
      expect(bb.BB_SHAPES.length).toBe(41);
      const shapeIds = bb.BB_SHAPES.map((s) => s.id);
      expect(shapeIds).toEqual(expect.arrayContaining(['dot1', 'd2a', 'd2b', 'd3a', 'd3b', 'h5', 'v5', 'bigLa', 'rect23', 'rect32', 'sq3']));
      expect(bb.ADVENTURE_PATTERNS).toHaveLength(24);
      for (const pat of bb.ADVENTURE_PATTERNS) {
        expect(pat).toHaveLength(8);
        for (const row of pat) expect(row).toHaveLength(8);
      }

      // Authentic Block Blast 2026 scoring formula + All Clear +300
      expect(bb.computeBlockBlastScore(9, 0, 0, false)).toEqual({ placementPts: 9, linePts: 0, allClearPts: 0, total: 9 });
      expect(bb.computeBlockBlastScore(4, 1, 1, false)).toEqual({ placementPts: 4, linePts: 10, allClearPts: 0, total: 14 });
      expect(bb.computeBlockBlastScore(5, 2, 3, false)).toEqual({ placementPts: 5, linePts: 120, allClearPts: 0, total: 125 });
      expect(bb.computeBlockBlastScore(3, 3, 4, true)).toEqual({ placementPts: 3, linePts: 360, allClearPts: 300, total: 663 });

      // Adventure progression: Stages 1–3 pure clean (0 hazards), Stage 4 Ice, Stage 8 Vine, Stage 12 Bomb Tile
      expect(bb.getStageHazardConfig(1)).toMatchObject({ hasIce: false, hasVine: false, hasBombTile: false });
      expect(bb.getStageHazardConfig(3)).toMatchObject({ hasIce: false, hasVine: false, hasBombTile: false });
      expect(bb.getStageHazardConfig(4)).toMatchObject({ hasIce: true, hasVine: false, hasBombTile: false });
      expect(bb.getStageHazardConfig(8)).toMatchObject({ hasIce: true, hasVine: true, hasBombTile: false });
      expect(bb.getStageHazardConfig(12)).toMatchObject({ hasIce: true, hasVine: true, hasBombTile: true });

      // Stage goal variety: odd = Gem collection, even = Score target, milestone (5) = Both
      expect(bb.getAdventureStageConfig(1)).toMatchObject({ isGemStage: true, isScoreStage: false });
      expect(bb.getAdventureStageConfig(2)).toMatchObject({ isGemStage: false, isScoreStage: true });
      expect(bb.getAdventureStageConfig(5)).toMatchObject({ isMilestone: true, isGemStage: true, isScoreStage: true });
    });

    it('verifies Khảm Ngọc (block-blast.html) smooth monotonic 1→777 difficulty curve across score, gems, hazards & piece weights', async () => {
      const { fs, path, rootDir } = await loadNodeFsAndPath();
      const html = fs.readFileSync(path.join(rootDir, 'public', 'minigames', 'block-blast.html'), 'utf8');
      const shapesStart = html.indexOf('const BB_SHAPES = [');
      const audioStart = html.indexOf('    // =========================================================================\n    // 4. AUDIO:');
      const coreSnippet = html.slice(shapesStart, audioStart);
      const bb = new Function(
        `const GRID = 8; const MAX_STAGE = 777; const ALL_CLEAR_BONUS = 300;
         const GEM_TYPES = [
           { id: 'ruby', name: 'Hồng Ngọc', sprite: '../sprites/m3_gem_ruby.webp', colorIdx: 0 },
           { id: 'emerald', name: 'Lục Bảo', sprite: '../sprites/m3_gem_emerald.webp', colorIdx: 3 },
           { id: 'sapphire', name: 'Lam Ngọc', sprite: '../sprites/m3_gem_sapphire.webp', colorIdx: 5 },
           { id: 'topaz', name: 'Hoàng Ngọc', sprite: '../sprites/m3_gem_topaz.webp', colorIdx: 2 },
           { id: 'amethyst', name: 'Thạch Anh', sprite: '../sprites/m3_gem_amethyst.webp', colorIdx: 6 },
         ];
         ${coreSnippet};
         return { getStageDifficultyProfile, getStageHazardConfig, getAdventureStageConfig };`
      )() as {
        getStageDifficultyProfile: (s: number) => {
          smallWeightMult: number;
          bigWeightMult: number;
          diagWeightMult: number;
          comboHelpRate: number;
          crowdThreshold: number;
          extraBoardBlocks: number;
          bombCadenceMoves: number;
        };
        getStageHazardConfig: (s: number) => {
          iceCount: number;
          vineCount: number;
          bombTileCount: number;
        };
        getAdventureStageConfig: (s: number) => {
          isMilestone: boolean;
          isGemStage: boolean;
          isScoreStage: boolean;
          goalScore: number;
          gemGoals: Array<{ target: number }>;
          hazards: { iceCount: number; vineCount: number; bombTileCount: number };
        };
      };

      let prevScore = 0;
      let prevGems = 0;
      let prevIce = 0;
      let prevVine = 0;
      let prevBomb = 0;
      let prevSmall = 10;
      let prevBig = 0;
      let prevDiag = 0;
      let prevHelp = 1;
      let prevCrowd = 0;
      let prevExtra = 0;
      let prevBombCadence = 0;

      for (let s = 1; s <= 777; s++) {
        const cfg = bb.getAdventureStageConfig(s);
        const diff = bb.getStageDifficultyProfile(s);
        const hz = cfg.hazards;

        if (cfg.isScoreStage) {
          expect(cfg.goalScore).toBeGreaterThanOrEqual(prevScore);
          prevScore = cfg.goalScore;
        }
        if (cfg.isGemStage) {
          const totalGems = cfg.gemGoals.reduce((sum, g) => sum + g.target, 0);
          expect(totalGems).toBeGreaterThanOrEqual(prevGems);
          prevGems = totalGems;
        }
        expect(hz.iceCount).toBeGreaterThanOrEqual(prevIce);
        expect(hz.vineCount).toBeGreaterThanOrEqual(prevVine);
        expect(hz.bombTileCount).toBeGreaterThanOrEqual(prevBomb);
        expect(diff.smallWeightMult).toBeLessThanOrEqual(prevSmall);
        expect(diff.bigWeightMult).toBeGreaterThanOrEqual(prevBig);
        expect(diff.diagWeightMult).toBeGreaterThanOrEqual(prevDiag);
        expect(diff.comboHelpRate).toBeLessThanOrEqual(prevHelp);
        expect(diff.crowdThreshold).toBeGreaterThanOrEqual(prevCrowd);
        expect(diff.extraBoardBlocks).toBeGreaterThanOrEqual(prevExtra);
        expect(diff.bombCadenceMoves).toBeGreaterThanOrEqual(prevBombCadence);

        prevIce = hz.iceCount;
        prevVine = hz.vineCount;
        prevBomb = hz.bombTileCount;
        prevSmall = diff.smallWeightMult;
        prevBig = diff.bigWeightMult;
        prevDiag = diff.diagWeightMult;
        prevHelp = diff.comboHelpRate;
        prevCrowd = diff.crowdThreshold;
        prevExtra = diff.extraBoardBlocks;
        prevBombCadence = diff.bombCadenceMoves;
      }

      // Key anchor sanity checks (easy opening -> fair & challenging Stage 777 finale)
      expect(bb.getAdventureStageConfig(2).goalScore).toBe(400);
      expect(bb.getAdventureStageConfig(100).goalScore).toBe(1650);
      expect(bb.getAdventureStageConfig(777)).toMatchObject({
        isMilestone: true,
        isGemStage: true,
        isScoreStage: true,
        goalScore: 6000,
      });
      expect(bb.getAdventureStageConfig(777).gemGoals).toHaveLength(5);
      expect(bb.getAdventureStageConfig(777).gemGoals.reduce((sum, g) => sum + g.target, 0)).toBe(36);
      expect(bb.getStageHazardConfig(777)).toMatchObject({ iceCount: 7, vineCount: 6, bombTileCount: 2 });
    });

    it('verifies 5 Puzzle Arcade renderers are lazy-loaded via lazyRenderers.ts with zero static renderer imports in puzzleArcadeModal.ts', async () => {
      const { fs, path, rootDir } = await loadNodeFsAndPath();
      const modalSrc = fs.readFileSync(path.join(rootDir, 'src', 'ui', 'puzzleArcadeModal.ts'), 'utf8');
      expect(modalSrc).toContain('./puzzleRenderers/lazyRenderers');
      expect(modalSrc).not.toMatch(/^import\s+[\s\S]*?from\s+['"]\.\/puzzleRenderers\/(onetRenderer|sudokuRenderer|minesweeperRenderer|fishShooterRenderer|jigsawRenderer)['"]/m);

      const lazy = await import('../../ui/puzzleRenderers/lazyRenderers');
      await Promise.all([
        lazy.ensurePuzzleRendererForMode('blocks'),
        lazy.ensurePuzzleRendererForMode('sudoku'),
        lazy.ensurePuzzleRendererForMode('caro'),
        lazy.ensurePuzzleRendererForMode('chess'),
        lazy.ensurePuzzleRendererForMode('jigsaw'),
      ]);
      expect(lazy.getLoadedOnetRenderer()).not.toBeNull();
      expect(lazy.getLoadedSudokuRenderer()).not.toBeNull();
      expect(lazy.getLoadedMinesRenderer()).not.toBeNull();
      expect(lazy.getLoadedFishRenderer()).not.toBeNull();
      expect(lazy.getLoadedJigsawRenderer()).not.toBeNull();
    });

    it('verifies Valley Edit Mode quick-stash brush, stashed counter badge, Undo/Redo buttons & 3 layout presets', async () => {
      const { fs, path, rootDir } = await loadNodeFsAndPath();
      const hudShell = fs.readFileSync(path.join(rootDir, 'src', 'ui', 'hudShell.ts'), 'utf8');
      const hudSrc = fs.readFileSync(path.join(rootDir, 'src', 'ui', 'hud.ts'), 'utf8');
      const mainSrc = fs.readFileSync(path.join(rootDir, 'src', 'main.ts'), 'utf8');

      for (const marker of ['id="btnEditQuickStash"', 'id="btnEditOpenStash"', 'id="btnEditUndo"', 'id="btnEditRedo"', 'data-edit-preset="layout_1"', 'data-edit-preset="layout_2"', 'data-edit-preset="layout_3"']) {
        expect(hudShell).toContain(marker);
      }
      expect(hudSrc).toContain('quickStashBrushActive');
      expect(mainSrc).toContain('quickStashBrushActive');
    });

    it('verifies anti-cheat verifyBonusArcadeRunProof & submitBonusArcadeOverallRecord (all reject reasons + houseCupEligible: true)', async () => {
      resetBonusArcadeSubmissionReplayCacheForTest();
      const sim = createFreshSim();
      const outcome = sim.completeBonusArcadeVictory('pvz', {
        stage: 3,
        score: 7800,
        combo: 6,
        isBoss: true,
        runId: 'proof_verify_run_1',
      });
      expect(outcome.ok).toBe(true);
      const submission = createBonusArcadeOverallSubmission(sim, 'pvz', outcome, {
        elapsedMs: 42_000,
      });
      expect(submission).not.toBeNull();
      expect(submission!.houseCupEligible).toBe(true);

      // Valid proof passes
      expect(
        verifyBonusArcadeRunProof({
          gameId: 'pvz',
          stage: submission!.stage,
          score: submission!.score,
          combo: submission!.combo,
          runId: submission!.runId,
          proofDigest: submission!.proofDigest,
          elapsedMs: 42_000,
        }).ok
      ).toBe(true);

      // All 7 reject reasons (including removed 'suika')
      expect(verifyBonusArcadeRunProof({ gameId: 'caro' as BonusArcadeGameId, stage: 1, score: 100, combo: 1, runId: 'r1', proofDigest: submission!.proofDigest }).reason).toBe('invalid-game');
      expect(verifyBonusArcadeRunProof({ gameId: 'suika', stage: 1, score: 100, combo: 1, runId: 'r1', proofDigest: submission!.proofDigest }).reason).toBe('invalid-game');
      expect(verifyBonusArcadeRunProof({ gameId: 'pvz', stage: 1, score: 100, combo: 1, runId: '   ', proofDigest: submission!.proofDigest }).reason).toBe('invalid-run-id');
      expect(verifyBonusArcadeRunProof({ gameId: 'pvz', stage: 1, score: 100, combo: 1, runId: 'r1', proofDigest: 'tampered' }).reason).toBe('invalid-format');
      expect(verifyBonusArcadeRunProof({ gameId: 'pvz', stage: 1, score: 999_999, combo: 1, runId: 'r1', proofDigest: submission!.proofDigest }).reason).toBe('bounds-exceeded');
      expect(verifyBonusArcadeRunProof({ gameId: 'pvz', stage: submission!.stage, score: submission!.score, combo: submission!.combo, runId: submission!.runId, proofDigest: submission!.proofDigest, elapsedMs: 400 }).reason).toBe('impossible-duration');
      expect(verifyBonusArcadeRunProof({ gameId: 'pvz', stage: submission!.stage, score: submission!.score, combo: submission!.combo, runId: submission!.runId, proofDigest: submission!.proofDigest, seenRunIds: [`pvz:${submission!.runId}`] }).reason).toBe('replayed-run');
      expect(verifyBonusArcadeRunProof({ gameId: 'pvz', stage: submission!.stage, score: submission!.score + 1, combo: submission!.combo, runId: submission!.runId, proofDigest: submission!.proofDigest }).reason).toBe('digest-mismatch');

      // Bridge submission accepts verified House Cup run cleanly and rejects tampered digest / replays
      const tamperedSubmit = await submitBonusArcadeOverallRecord({
        ...submission!,
        score: submission!.score + 1,
      });
      expect(tamperedSubmit.ok).toBe(false);
      expect(tamperedSubmit.reason).toBe('digest-mismatch');
      expect(tamperedSubmit.houseCupEligible).toBe(false);

      const accepted = await submitBonusArcadeOverallRecord(submission!);
      expect(accepted.ok).toBe(true);
      expect(accepted.houseCupEligible).toBe(true);

      const replayed = await submitBonusArcadeOverallRecord(submission!);
      expect(replayed.ok).toBe(false);
      expect(replayed.reason).toBe('replayed-run');
    });
  });
});
