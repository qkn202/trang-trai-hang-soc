import { beforeAll, describe, expect, it, vi } from 'vitest';
import {
  getMaxStageForDiscipline,
  MAX_BONUS_ARCADE_STAGE,
  MAX_BUBBLE_SHOOTER_STAGE,
} from '../../data/match3Levels';
import { getUnifiedMinigameBaseSickle } from '../../data/minigameRewardPricing';
import { MagicalAudio } from '../../engine/audio';
import {
  completeBonusArcadeVictory,
  sanitizeBonusArcadeState,
} from '../bonusArcadeGames';
import { formatAllTimeStageDisplayVi } from '../minigameLeaderboard';
import { ParkSimulation } from '../simulation';

function createMockAudio(): MagicalAudio {
  return new Proxy(
    {},
    {
      get: (_t, prop) => (prop === 'enabled' || prop === 'bgmEnabled' ? true : vi.fn()),
    }
  ) as unknown as MagicalAudio;
}

let html = '';
let script = '';

function extractMainScript(doc: string): string {
  const matches = [...doc.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)];
  const main = matches.find((m) => m[1].includes('function resolveShotImpact'));
  if (!main) throw new Error('Main bubble-shooter script block not found');
  return main[1];
}

describe('Bubble Shooter Upgrade Contracts & Mechanics (public/minigames/bubble-shooter.html)', () => {
  beforeAll(async () => {
    const fs = (await import(/* @vite-ignore */ 'node:' + 'fs')) as unknown as {
      readFileSync: (p: string, enc: string) => string;
    };
    const path = (await import(/* @vite-ignore */ 'node:' + 'path')) as unknown as {
      join: (...parts: string[]) => string;
      resolve: (...parts: string[]) => string;
    };
    const proc = (globalThis as unknown as { process: { cwd: () => string } }).process;
    const htmlPath = path.join(path.resolve(proc.cwd()), 'public', 'minigames', 'bubble-shooter.html');
    html = fs.readFileSync(htmlPath, 'utf8');
    script = extractMainScript(html);
  });

  it('parses the inline game script cleanly with zero syntax errors', () => {
    expect(() => new Function(script)).not.toThrow();
  });

  it('fixes resizeCanvas orientation swap bug and unifies raycast/ballistics physics', () => {
    expect(script).not.toMatch(/\bloadStage\s*\(/);
    expect(script).toMatch(/function resizeCanvas\(\)[\s\S]*?resetStage\('ready'\)/);

    expect(script).toContain('const SUBSTEP_PX = 6;');
    expect(script).toContain('const COLLISION_DIST_SQ = (R * 1.78) * (R * 1.78);');

    // Both traceShotPath and updateGame must share SUBSTEP_PX & COLLISION_DIST_SQ
    const traceSection = script.slice(
      script.indexOf('function traceShotPath('),
      script.indexOf('function findSnapCell(')
    );
    expect(traceSection).toContain('SUBSTEP_PX');
    expect(traceSection).toContain('COLLISION_DIST_SQ');

    const updateSection = script.slice(
      script.indexOf('function updateGame('),
      script.indexOf('function drawStar4(')
    );
    expect(updateSection).toContain('SUBSTEP_PX');
    expect(updateSection).toContain('COLLISION_DIST_SQ');

    // Ceiling shots prioritize row-0 anchor cells
    const snapSection = script.slice(
      script.indexOf('function findSnapCell('),
      script.indexOf('function fireBubble(')
    );
    expect(snapSection).toContain('if (hitCeiling)');
    expect(snapSection).toContain('colsInRow(0)');
  });

  it('supports expanded swap hitbox without aim drift, drag-down shot cancel, Shift fine aim, and fast-forward fireworks', () => {
    expect(script).toContain('function getCanvasLogicalPoint(e)');
    expect(script).toContain('function isPointInSwapZone(lx, ly)');
    expect(script).toContain('pointerCancelZone');
    expect(script).toContain('game.pointerAiming = false;');
    expect(script).toContain('⬇ Thả tay để huỷ bắn');
    expect(script).toContain('keys.ShiftLeft || keys.ShiftRight');
    expect(script).toContain('game.bonusFastForward = true;');
    expect(script).toContain('game.bonusFastForward ? 0.018 : 0.052');
    // Truncated shallow rays (> maxBounces) must not snap to unrelated bubbles
    expect(script).toContain('const snap = hitCell || hitCeiling ? findSnapCell(x, y, hitCell, hitCeiling) : null;');
    // Swap tap checks swap zone BEFORE updating aim angle
    const pdStart = script.indexOf("ui.canvas.addEventListener('pointerdown'");
    const pdEnd = script.indexOf("ui.canvas.addEventListener('pointermove'");
    const pdSection = script.slice(pdStart, pdEnd);
    expect(pdSection.indexOf('isPointInSwapZone(lx, ly)')).toBeLessThan(
      pdSection.indexOf('updateAimFromPointer(e)')
    );
  });

  it('adds 12 hex patterns, Boss stages, smart exposed-color picker, and safe desktop row cap', () => {
    expect(script).toContain('patternIdx: (s - 1) % 12');
    expect(script).toContain('case 8:');
    expect(script).toContain('case 9:');
    expect(script).toContain('case 10:');
    expect(script).toContain('const isBoss = s % 5 === 0 || ASCENSION_MILESTONE_BOSSES.has(s);');
    expect(script).toContain('const maxStartRows = isPortraitArena ? (spec.ascensionTier >= 2 ? 10 : 9) : 7;');
    expect(script).toContain('function getExposedBoardColors()');
    expect(script).toMatch(/function pickNextColorOrb\(\)[\s\S]*?getExposedBoardColors\(\)/);
  });

  it('implements recursive on-board chain orbs (board_bomb & board_bolt) across impact and aim preview', () => {
    expect(script).toContain('function expandBoardChainReactions(');
    expect(script).toContain("tryPlaceSpecial('board_bomb'");
    expect(script).toContain("tryPlaceSpecial('board_bolt'");
    expect(script).toContain("cell.kind === 'board_bomb' || cell.kind === 'board_bolt'");
    expect(script).toContain('💥 NỔ CHUỖI!');
    expect(script).toContain('⚡ SÉT DÂY CHUYỀN!');
    expect(script).toContain('game.lightningFxList');

    // Both resolveShotImpact and computeAimPreviewHighlights share expandBoardChainReactions
    const resolveSection = script.slice(
      script.indexOf('function resolveShotImpact('),
      script.indexOf('function triggerFluffRescue(')
    );
    const previewSection = script.slice(
      script.indexOf('function computeAimPreviewHighlights('),
      script.indexOf('function drawOrbEntity(')
    );
    expect(resolveSection).toContain('expandBoardChainReactions(');
    expect(resolveSection).toContain('directSpecial');
    expect(previewSection).toContain('expandBoardChainReactions(');
    expect(previewSection).toContain('directSpecial');
    expect(previewSection).toContain('return { popSet, dropSet, chainSet, rescueCount }');
  });

  it('renders avalanche preview indicators, on-canvas Phoenix Fever meter, Fever 500 cauldron & portrait layout', () => {
    // Tall portrait arena eliminating black bars
    expect(script).toContain('VH = 960;');
    expect(script).toContain('MAX_ROWS = 18;');
    expect(script).toContain('DANGER_Y = 716;');
    expect(script).toContain('SHOOTER_Y = 804;');
    expect(script).toContain('CAULDRON_Y = 924;');

    // Responsive mobile header goal pill using child spans (no innerHTML wipe, no clipping overflow:hidden)
    expect(html).toContain('id="uiGoalEmoji"');
    expect(html).toContain('id="uiGoalLbl" class="bs-goal-lbl"');
    expect(html).toContain('id="uiGoalVal"');
    expect(script).not.toMatch(/uiGoalPill\.innerHTML/);
    const hudCenterMobileRule = html.match(/\.hs-bs-hud-center\s*\{[\s\S]*?\}/g)?.at(-1) ?? '';
    expect(hudCenterMobileRule).not.toContain('overflow: hidden');

    // Tactical preview + on-canvas Fever UI + Fever 500 cauldron precedence
    expect(script).toContain('dropLit');
    expect(script).toContain('chainLit');
    expect(script).toContain('🦉 Cứu +');
    expect(script).toContain('🌊 +');
    expect(script).toContain('🔥 FEVER ×');
    expect(script).toContain('🔥500');
    expect(script).toContain('const isFeverCenter = ci === 2 && game.streak >= 3;');
    expect(script).toContain('const feverTriggered = !f.isBonusShot && isFeverCenter;');
    expect(script).toContain('Math.max(300, isFeverCenter ? 500 : CAULDRON_PTS[ci])');
  });

  it('executes formatCompactHudNumber, expandBoardChainReactions, and findSnapCell accurately at runtime', () => {
    // 1. formatCompactHudNumber keeps mobile header pills compact for large Sickles/Scores
    const compactMatch = script.match(/function formatCompactHudNumber\([\s\S]*?\n    \}/);
    expect(compactMatch).not.toBeNull();
    const formatCompactHudNumber = new Function(
      `${compactMatch![0]}; return formatCompactHudNumber;`
    )() as (n: number) => string;
    expect(formatCompactHudNumber(0)).toBe('0');
    expect(formatCompactHudNumber(9850)).toBe((9850).toLocaleString('vi-VN'));
    expect(formatCompactHudNumber(12400)).toBe('12.4k');
    expect(formatCompactHudNumber(20000)).toBe('20k');
    expect(formatCompactHudNumber(250000)).toBe('250k');
    expect(formatCompactHudNumber(1250000)).toBe('1.3M');

    // 2. Runtime execution of expandBoardChainReactions: bomb -> chains into adjacent bolt -> clears full row & cracks ice
    const chainMatch = script.match(/function expandBoardChainReactions\([\s\S]*?\n    \}/);
    expect(chainMatch).not.toBeNull();
    const runChainHarness = new Function(
      `
      const COLS_EVEN = 11, COLS_ODD = 10, MAX_ROWS = 6;
      const game = { gridRowParity: 0, grid: Array.from({ length: MAX_ROWS }, () => new Array(COLS_EVEN).fill(null)) };
      const colsInRow = (r) => (r & 1) === 0 ? COLS_EVEN : COLS_ODD;
      const getNeighbors = (row, col) => {
        const even = (row & 1) === 0;
        const deltas = even
          ? [[0, -1], [0, 1], [-1, -1], [-1, 0], [1, -1], [1, 0]]
          : [[0, -1], [0, 1], [-1, 0], [-1, 1], [1, 0], [1, 1]];
        return deltas
          .map(([dr, dc]) => [row + dr, col + dc])
          .filter(([nr, nc]) => nr >= 0 && nr < MAX_ROWS && nc >= 0 && nc < colsInRow(nr));
      };
      // Seed: row 2 has a board_bomb at (2,4), stone at (2,3), board_bolt at (2,5), and row 2 far orb at (2,9)
      game.grid[2][3] = { kind: 'stone', color: -1, ice: false };
      game.grid[2][4] = { kind: 'board_bomb', color: -1, ice: false };
      game.grid[2][5] = { kind: 'board_bolt', color: -1, ice: false };
      game.grid[2][9] = { kind: 'color', color: 1, ice: false };
      game.grid[1][3] = { kind: 'rescue', color: -1, ice: false };
      game.grid[3][2] = { kind: 'color', color: 0, ice: true }; // ring-2 neighbor of stone(2,3) -> should crack ice!
      ${chainMatch![0]}
      const toPop = new Map([['2,4', { r: 2, c: 4, cell: game.grid[2][4], delay: 0 }]]);
      const toCrackIce = new Set();
      const res = expandBoardChainReactions(toPop, toCrackIce, null);
      return {
        poppedKeys: Array.from(toPop.keys()),
        crackedIce: Array.from(toCrackIce),
        bombs: res.triggeredBombs,
        bolts: res.triggeredBolts,
      };
      `
    ) as () => {
      poppedKeys: string[];
      crackedIce: string[];
      bombs: number[][];
      bolts: number[][];
    };
    const chainOut = runChainHarness();
    expect(chainOut.bombs).toEqual([[2, 4]]);
    expect(chainOut.bolts).toEqual([[2, 5]]);
    expect(chainOut.poppedKeys).toContain('2,3'); // stone destroyed by bomb
    expect(chainOut.poppedKeys).toContain('1,3'); // baby owl rescued by bomb
    expect(chainOut.poppedKeys).toContain('2,9'); // far orb on row 2 cleared by chained bolt!
    expect(chainOut.crackedIce).toContain('3,2'); // ring-2 frost cracked by bomb shockwave

    // 3. Runtime execution of findSnapCell: ceiling hit prioritizes empty row-0 cell AND hitCell snaps to closest empty neighbor
    const snapMatch = script.match(/function findSnapCell\([\s\S]*?\n    \}/);
    expect(snapMatch).not.toBeNull();
    const runSnapHarness = new Function(
      `
      const R = 26, DIAM = 52, WALL_L = 18, CEIL_BASE_Y = 18, ROW_H = R * Math.sqrt(3);
      const COLS_EVEN = 11, COLS_ODD = 10, MAX_ROWS = 6;
      const game = { gridRowParity: 0, ceilingOffsetPx: 0, grid: Array.from({ length: MAX_ROWS }, () => new Array(COLS_EVEN).fill(null)) };
      const colsInRow = (r) => (r & 1) === 0 ? COLS_EVEN : COLS_ODD;
      const cellCenter = (row, col) => ({
        x: WALL_L + ((row & 1) === 0 ? R : DIAM) + col * DIAM,
        y: CEIL_BASE_Y + R + row * ROW_H,
      });
      const getNeighbors = (row, col) => {
        const even = (row & 1) === 0;
        const deltas = even
          ? [[0, -1], [0, 1], [-1, -1], [-1, 0], [1, -1], [1, 0]]
          : [[0, -1], [0, 1], [-1, 0], [-1, 1], [1, 0], [1, 1]];
        return deltas
          .map(([dr, dc]) => [row + dr, col + dc])
          .filter(([nr, nc]) => nr >= 0 && nr < MAX_ROWS && nc >= 0 && nc < colsInRow(nr));
      };
      game.grid[0][4] = { kind: 'color', color: 0 };
      game.grid[1][4] = { kind: 'color', color: 1 };
      ${snapMatch![0]}
      const ptCol5 = cellCenter(0, 5);
      const ceilingSnap = findSnapCell(ptCol5.x + 2, CEIL_BASE_Y + R, null, true);
      const belowHit = cellCenter(2, 5);
      const neighborSnap = findSnapCell(belowHit.x, belowHit.y - 4, [1, 4], false);
      return { ceilingSnap, neighborSnap };
      `
    ) as () => { ceilingSnap: [number, number]; neighborSnap: [number, number] };
    const snapOut = runSnapHarness();
    expect(snapOut.ceilingSnap).toEqual([0, 5]);
    expect(snapOut.neighborSnap).toEqual([2, 5]);
  });

  it('expands Bubble Shooter to 7,777 stages across parent bridge, leaderboard, and Sickle reward preview', () => {
    expect(MAX_BUBBLE_SHOOTER_STAGE).toBe(7777);
    expect(MAX_BONUS_ARCADE_STAGE).toBe(777);
    expect(getMaxStageForDiscipline('bubble_shooter')).toBe(7777);
    expect(getMaxStageForDiscipline('block_blast')).toBe(777);
    expect(getMaxStageForDiscipline('pvz')).toBe(777);
    expect(formatAllTimeStageDisplayVi('bubble_shooter', 7777)).toBe('👑 7777/7777');
    expect(formatAllTimeStageDisplayVi('bubble_shooter', 1200)).toBe('Màn 1200/7777');

    // sanitizeBonusArcadeState keeps bubble_shooter highestVerifiedStage up to 7777, while clamping pvz to 777
    const sanitized = sanitizeBonusArcadeState({
      bubble_shooter: { unlockedStage: 7777, highestVerifiedStage: 7777, clearedStages: 7777, winsCount: 7777 },
      pvz: { unlockedStage: 777, highestVerifiedStage: 1200, clearedStages: 777, winsCount: 777 },
      block_blast: { unlockedStage: 10, highestVerifiedStage: 9, clearedStages: 9, winsCount: 9 },
    });
    expect(sanitized?.bubble_shooter.highestVerifiedStage).toBe(7777);
    expect(sanitized?.pvz.highestVerifiedStage).toBe(777);

    // Parent simulation allows Bubble Shooter first-clear progression past 777 up through Finale 7777
    const sim = new ParkSimulation(createMockAudio());
    sim.state.bonusArcade = sanitizeBonusArcadeState({
      bubble_shooter: { unlockedStage: 778, highestVerifiedStage: 777, clearedStages: 777, winsCount: 777 },
    });
    const win778 = completeBonusArcadeVictory(sim, 'bubble_shooter', {
      stage: 778,
      score: 18_500,
      combo: 4,
      isBoss: false,
      runId: 'bs_asc_778_test',
      elapsedMs: 42_000,
    });
    expect(win778.ok).toBe(true);
    expect(win778.isFirstClear).toBe(true);
    expect(win778.record.highestVerifiedStage).toBe(778);
    expect(win778.record.unlockedStage).toBe(779);

    sim.state.bonusArcade = sanitizeBonusArcadeState({
      bubble_shooter: { unlockedStage: 7777, highestVerifiedStage: 7776, clearedStages: 7776, winsCount: 7776 },
    });
    const win7777 = completeBonusArcadeVictory(sim, 'bubble_shooter', {
      stage: 7777,
      score: 95_000,
      combo: 6,
      isBoss: true,
      runId: 'bs_asc_7777_finale_test',
      elapsedMs: 95_000,
    });
    expect(win7777.ok).toBe(true);
    expect(win7777.isFirstClear).toBe(true);
    expect(win7777.record.highestVerifiedStage).toBe(7777);
    expect(win7777.record.unlockedStage).toBe(7777);

    // Peak-stage replay on Finale 7777 keeps unlockedStage capped at 7777, awards peak star + replay Sickle cap (350 S)
    const replay7777 = completeBonusArcadeVictory(sim, 'bubble_shooter', {
      stage: 7778, // tampered above max stage must clamp to 7777
      score: 88_000,
      combo: 5,
      isBoss: true,
      runId: 'bs_asc_7777_peak_replay_test',
      elapsedMs: 65_000,
    });
    expect(replay7777.ok).toBe(true);
    expect(replay7777.isFirstClear).toBe(false);
    expect(replay7777.stage).toBe(7777);
    expect(replay7777.record.unlockedStage).toBe(7777);
    expect(replay7777.record.highestVerifiedStage).toBe(7777);
    expect(replay7777.starsEarned).toBe(1);
    expect(replay7777.sickleEarned).toBe(350);

    // Verify standalone preview function matches authoritative unified Sickle table at key benchmarks 1..7777
    const previewMatch = script.match(/function getUnifiedStageSicklePreview\([\s\S]*?\n    \}/);
    expect(previewMatch).not.toBeNull();
    const previewFn = new Function(
      `const MAX_STAGE = 7777; ${previewMatch![0]}; return getUnifiedStageSicklePreview;`
    )() as (stage: number, isBoss: boolean, isFirstClear: boolean) => number;
    expect(previewFn(1, false, true)).toBe(getUnifiedMinigameBaseSickle(1, 'normal'));
    expect(previewFn(777, true, true)).toBe(getUnifiedMinigameBaseSickle(777, 'boss'));
    expect(previewFn(2000, false, true)).toBe(getUnifiedMinigameBaseSickle(2000, 'boss'));
    expect(previewFn(2001, false, true)).toBe(getUnifiedMinigameBaseSickle(2001, 'normal'));
    expect(previewFn(7777, true, true)).toBe(getUnifiedMinigameBaseSickle(7777, 'finale'));
    expect(previewFn(7777, true, false)).toBe(350);
  });

  it('escalates post-777 Ascension difficulty cleanly across 5 Tiers (778..7777) while keeping 1..777 untouched', () => {
    expect(html).toContain('7.777 Màn Bắn Lục Giác');
    expect(script).toContain('const MAX_STAGE = 7777;');
    expect(script).toContain('⬇ TRẦN HẠ XUỐNG!');
    expect(script).toContain('❄️ NỨT BĂNG!');
    expect(script).toContain('Number(nb.ice || 0) < 2');

    const ascMatch = script.match(/function getAscensionMeta\([\s\S]*?\n    \}/);
    const specMatch = script.match(/function getStageSpec\([\s\S]*?\n    \}/);
    expect(ascMatch).not.toBeNull();
    expect(specMatch).not.toBeNull();

    const evalSpecs = new Function(
      `
      const MAX_STAGE = 7777;
      const ASCENSION_MILESTONE_BOSSES = new Set([777, 1000, 1111, 1500, 2000, 2222, 2500, 3000, 3333, 4000, 4444, 5000, 5555, 6000, 6666, 7000, 7500, 7777]);
      const CHAMBER_THEMES = [{}, {}, {}, {}];
      const isPortraitArena = true;
      ${ascMatch![0]}
      ${specMatch![0]}
      return {
        s1: getStageSpec(1),
        s777: getStageSpec(777),
        s778: getStageSpec(778),
        s1600: getStageSpec(1600),
        s3500: getStageSpec(3500),
        s5500: getStageSpec(5500),
        s7777: getStageSpec(7777),
      };
      `
    )() as Record<string, {
      stage: number;
      isBoss: boolean;
      ascensionTier: number;
      shots: number;
      ceilingDropEvery: number;
      aimPreviewBounces: number;
      exposedColorBias: number;
      doubleFrostCount: number;
      stoneBonus: number;
      starThresholds: number[];
    }>;

    // Legacy 1..777: Ascension modifiers off (zero regression)
    expect(evalSpecs.s1.ascensionTier).toBe(0);
    expect(evalSpecs.s1.ceilingDropEvery).toBe(0);
    expect(evalSpecs.s1.doubleFrostCount).toBe(0);
    expect(evalSpecs.s1.aimPreviewBounces).toBe(2);
    expect(evalSpecs.s777.ascensionTier).toBe(0);
    expect(evalSpecs.s777.isBoss).toBe(true);
    expect(evalSpecs.s777.ceilingDropEvery).toBe(0);
    expect(evalSpecs.s777.doubleFrostCount).toBe(0);

    // Post-777 Ascension Tiers I -> V strictly escalate difficulty
    expect(evalSpecs.s778.ascensionTier).toBe(1);
    expect(evalSpecs.s778.ceilingDropEvery).toBe(7);
    expect(evalSpecs.s778.doubleFrostCount).toBeGreaterThanOrEqual(2);
    expect(evalSpecs.s778.aimPreviewBounces).toBe(2);

    expect(evalSpecs.s1600.ascensionTier).toBe(2);
    expect(evalSpecs.s1600.ceilingDropEvery).toBe(6);

    expect(evalSpecs.s3500.ascensionTier).toBe(3);
    expect(evalSpecs.s3500.ceilingDropEvery).toBe(5);
    expect(evalSpecs.s3500.aimPreviewBounces).toBe(1);

    expect(evalSpecs.s5500.ascensionTier).toBe(4);
    expect(evalSpecs.s5500.ceilingDropEvery).toBe(4);

    expect(evalSpecs.s7777.ascensionTier).toBe(5);
    expect(evalSpecs.s7777.isBoss).toBe(true);
    expect(evalSpecs.s7777.ceilingDropEvery).toBe(3);
    expect(evalSpecs.s7777.aimPreviewBounces).toBe(1);
    expect(evalSpecs.s7777.doubleFrostCount).toBeGreaterThanOrEqual(6);
    expect(evalSpecs.s7777.exposedColorBias).toBeLessThan(evalSpecs.s778.exposedColorBias);
    expect(evalSpecs.s7777.shots).toBeLessThan(evalSpecs.s777.shots);
    expect(evalSpecs.s7777.starThresholds[0]).toBeGreaterThan(evalSpecs.s777.starThresholds[0]);
  });

  it('formats elapsed clear time accurately in MM:SS and shows it in result dialog badge', () => {
    const fnMatch = script.match(/function formatElapsedMmSs\([\s\S]*?\n    \}/);
    expect(fnMatch).not.toBeNull();
    const formatElapsedMmSs = new Function(`${fnMatch![0]}; return formatElapsedMmSs;`)() as (
      ms: number
    ) => string;

    expect(formatElapsedMmSs(0)).toBe('00:00');
    expect(formatElapsedMmSs(72_000)).toBe('01:12');
    expect(formatElapsedMmSs(3_665_000)).toBe('61:05');
    expect(formatElapsedMmSs(-500)).toBe('00:00');
    expect(formatElapsedMmSs(Number.NaN)).toBe('00:00');

    expect(script).toContain('formatElapsedMmSs(elapsedMs)');
  });

  it('preserves all HPVN policy, embed security, and 20x Sickle tool-pricing invariants', () => {
    expect(html).not.toMatch(/postMessage\([^)]*['"]\*['"]/);
    expect(html).not.toMatch(/<form\b/i);
    expect(html).not.toMatch(/type=["']submit["']/i);
    expect(html).not.toMatch(/Playfair|Georgia|Times New Roman/i);
    expect(script).toContain('isTrustedParentMessage');
    expect(script).toContain('const MINIGAME_TOOL_MAX_PURCHASES_PER_STAGE = 20;');
    expect(script).toContain('const MINIGAME_TOOL_BASE_SICKLE_COST = 5000;');
    expect(script).toContain('const MINIGAME_TOOL_COST_MULTIPLIER = 1.25;');
    expect(script).toContain('if (IS_EMBED) return defaults;');
  });
});
