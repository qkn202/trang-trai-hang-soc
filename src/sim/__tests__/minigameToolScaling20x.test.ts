import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  getMinigameToolSickleCost,
  MINIGAME_TOOL_BASE_SICKLE_COST,
  MINIGAME_TOOL_COST_MULTIPLIER,
  MINIGAME_TOOL_MAX_PURCHASES_PER_STAGE,
} from '../../data/minigameToolPricing';
import { MagicalAudio } from '../../engine/audio';
import {
  BONUS_ARCADE_CHANNEL,
  BonusArcadeBridgeController,
} from '../../ui/bonusArcadeBridge';
import { RunicBlockPuzzleEngine } from '../blocksEngine';
import { CaroGameEngine } from '../caroEngine';
import { WizardChessEngine } from '../chessEngine';
import { FishShooterEngine, sanitizeSavedFishShooterSession } from '../fishShooterEngine';
import { MasterJigsawEngine, sanitizeSavedJigsawSession } from '../jigsawEngine';
import { MinesweeperEngine, sanitizeSavedMinesweeperSession } from '../minesweeperEngine';
import { CreatureOnetEngine } from '../onetEngine';
import { ParkSimulation, setFarmStore } from '../simulation';
import {
  sanitizeSavedCaroSession,
  sanitizeSavedChessSession,
  sanitizeSavedMatch3Session,
  sanitizeSavedOnetSession,
  sanitizeSavedSudokuSession,
  SAVE_KEY,
} from '../simulationData';
import {
  trialsBuyMatch3ExtraMoves,
  trialsSpendOrBuyMatch3Booster,
} from '../simulationTrials';
import { SudokuPuzzleEngine } from '../sudokuEngine';

function createMockAudio(): MagicalAudio {
  return new Proxy(
    {},
    {
      get: (_t, prop) => (prop === 'enabled' || prop === 'bgmEnabled' ? true : vi.fn()),
    }
  ) as unknown as MagicalAudio;
}

describe('Minigame Support Tool Scaling (20 purchases/tool/stage, ×1.25 geometric from 5,000 Sickle)', () => {
  afterEach(() => {
    setFarmStore({
      read: () => globalThis.localStorage?.getItem(SAVE_KEY) ?? null,
      write: (json) => globalThis.localStorage?.setItem(SAVE_KEY, json),
    });
  });

  it('computes exact strictly increasing ×1.25 geometric Sickle costs across all 20 purchases per stage', () => {
    expect(MINIGAME_TOOL_MAX_PURCHASES_PER_STAGE).toBe(20);
    expect(MINIGAME_TOOL_BASE_SICKLE_COST).toBe(5_000);
    expect(MINIGAME_TOOL_COST_MULTIPLIER).toBe(1.25);

    expect(getMinigameToolSickleCost(0)).toBe(5_000);
    expect(getMinigameToolSickleCost(1)).toBe(6_300);
    expect(getMinigameToolSickleCost(2)).toBe(7_800);
    expect(getMinigameToolSickleCost(3)).toBe(9_800);
    expect(getMinigameToolSickleCost(4)).toBe(12_200);
    expect(getMinigameToolSickleCost(19)).toBe(346_900);

    // Clamping invariants
    expect(getMinigameToolSickleCost(-5)).toBe(5_000);
    expect(getMinigameToolSickleCost(Number.NaN)).toBe(5_000);
    expect(getMinigameToolSickleCost(99)).toBe(346_900);

    // Strictly monotonic across purchases 1..20 and always multiples of 100
    let prev = 0;
    for (let i = 0; i < MINIGAME_TOOL_MAX_PURCHASES_PER_STAGE; i++) {
      const c = getMinigameToolSickleCost(i);
      expect(c % 100).toBe(0);
      expect(c).toBeGreaterThan(prev);
      prev = c;
    }
  });

  it('allows 20 paid purchases per tool independently across all 8 puzzle engines, rolls back on refund, and preserves both modern & legacy snapshots', () => {
    // 1. Sudoku: full 20-step geometric curve + refund rollback + snapshot persistence + legacy compatibility
    const se = new SudokuPuzzleEngine(42);
    expect(se.paidHintsLeft).toBe(20);
    expect(se.hintGoldCost).toBe(5_000);

    // Simulate failed hint refund rollback (20 -> 19 -> 20 keeps cost at 5,000!)
    se.paidHintsLeft -= 1;
    expect(se.hintGoldCost).toBe(6_300);
    se.paidHintsLeft += 1;
    expect(se.paidHintsLeft).toBe(20);
    expect(se.hintGoldCost).toBe(5_000);

    // Buy 3 hints, export -> sanitize -> restore
    for (let i = 0; i < 3; i++) {
      expect(se.hintGoldCost).toBe(getMinigameToolSickleCost(i));
      se.paidHintsLeft -= 1;
    }
    expect(se.paidHintsLeft).toBe(17);
    expect(se.hintGoldCost).toBe(getMinigameToolSickleCost(3)); // 9,800

    const seSnap = sanitizeSavedSudokuSession(se.exportSession(), 42);
    expect(seSnap).not.toBeNull();
    expect(seSnap!.paidHintsLeft).toBe(17);
    expect(seSnap!.paidHintsBought).toBe(3);

    const seRestored = new SudokuPuzzleEngine(42);
    expect(seRestored.restoreSession(seSnap)).toBe(true);
    expect(seRestored.paidHintsLeft).toBe(17);
    expect(seRestored.hintGoldCost).toBe(9_800);

    // Legacy mid-stage snapshot (no paidHintsBought, old max paidHintsLeft=1) must start fairly at 5,000 (not 346,900!)
    const legacySudokuSnap = { ...seSnap!, paidHintsLeft: 1 };
    delete (legacySudokuSnap as { paidHintsBought?: number }).paidHintsBought;
    const seLegacy = new SudokuPuzzleEngine(42);
    expect(seLegacy.restoreSession(sanitizeSavedSudokuSession(legacySudokuSnap, 42))).toBe(true);
    expect(seLegacy.paidHintsLeft).toBe(1);
    expect(seLegacy.hintGoldCost).toBe(5_000);

    // 2. Minesweeper: 20 uses + snapshot preserves >9 count without old clamp=9 truncation
    const me = new MinesweeperEngine(10, 12345);
    expect(me.paidHintsLeft).toBe(20);
    me.paidHintsLeft -= 2;
    const meSnap = sanitizeSavedMinesweeperSession(me.exportSession(), 10);
    expect(meSnap!.paidHintsLeft).toBe(18);
    expect(meSnap!.paidHintsBought).toBe(2);
    const meRestored = new MinesweeperEngine(10, 12345);
    expect(meRestored.restoreSession(meSnap)).toBe(true);
    expect(meRestored.paidHintsLeft).toBe(18);
    expect(meRestored.hintGoldCost).toBe(7_800);

    // 3. Fish Shooter: 20 uses + snapshot preserves >9 count
    const fe = new FishShooterEngine(12);
    expect(fe.paidSkillsLeft).toBe(20);
    fe.paidSkillsLeft -= 4;
    const feSnap = sanitizeSavedFishShooterSession(fe.exportSession(), 12);
    expect(feSnap!.paidSkillsLeft).toBe(16);
    expect(feSnap!.paidSkillsBought).toBe(4);
    const feRestored = new FishShooterEngine(12);
    expect(feRestored.restoreSession(feSnap)).toBe(true);
    expect(feRestored.paidSkillsLeft).toBe(16);
    expect(feRestored.skillGoldCost).toBe(12_200);

    // 4. Onet: independent per-tool (Hint vs Shuffle) + snapshot preserves >15 count
    const oe = new CreatureOnetEngine(25);
    expect(oe.paidHintsLeft).toBe(20);
    expect(oe.paidShufflesLeft).toBe(20);
    oe.paidHintsLeft -= 3;
    expect(oe.hintGoldCost).toBe(9_800);
    expect(oe.shuffleGoldCost).toBe(5_000);
    oe.paidShufflesLeft -= 1;
    expect(oe.shuffleGoldCost).toBe(6_300);
    const oeSnap = sanitizeSavedOnetSession(oe.exportSession(), 25);
    expect(oeSnap!.paidHintsLeft).toBe(17);
    expect(oeSnap!.paidHintsBought).toBe(3);
    expect(oeSnap!.paidShufflesLeft).toBe(19);
    expect(oeSnap!.paidShufflesBought).toBe(1);
    const oeRestored = new CreatureOnetEngine(25);
    expect(oeRestored.restoreSession(oeSnap)).toBe(true);
    expect(oeRestored.paidHintsLeft).toBe(17);
    expect(oeRestored.hintGoldCost).toBe(9_800);
    expect(oeRestored.paidShufflesLeft).toBe(19);
    expect(oeRestored.shuffleGoldCost).toBe(6_300);

    // 5. Master Jigsaw: 20 uses + full 20-step exhaustion + snapshot
    const je = new MasterJigsawEngine(30);
    expect(je.paidHintsLeft).toBe(20);
    for (let i = 0; i < 20; i++) {
      expect(je.hintGoldCost).toBe(getMinigameToolSickleCost(i));
      je.paidHintsLeft -= 1;
    }
    expect(je.paidHintsLeft).toBe(0);
    const je2 = new MasterJigsawEngine(30);
    je2.paidHintsLeft -= 2;
    const jeSnap = sanitizeSavedJigsawSession(je2.exportSession(), 30);
    expect(jeSnap!.paidHintsLeft).toBe(18);
    expect(jeSnap!.paidHintsBought).toBe(2);
    const jeRestored = new MasterJigsawEngine(30);
    expect(jeRestored.restoreSession(jeSnap)).toBe(true);
    expect(jeRestored.paidHintsLeft).toBe(18);
    expect(jeRestored.hintGoldCost).toBe(7_800);

    // 6. Legacy engines (Caro, Blocks, Chess) stay 100% consistent
    const caro = new CaroGameEngine(90);
    expect(caro.paidHintsLeft).toBe(20);
    expect(caro.paidUndosLeft).toBe(20);
    caro.paidHintsLeft -= 2;
    const caroSnap = sanitizeSavedCaroSession(caro.exportSession(), 90);
    expect(caroSnap!.paidHintsLeft).toBe(18);
    expect(caroSnap!.paidHintsBought).toBe(2);
    expect(caroSnap!.paidUndosLeft).toBe(20);

    const chess = new WizardChessEngine(70);
    expect(chess.paidAssistsLeft).toBe(20);
    expect(chess.paidUndosLeft).toBe(20);
    chess.paidAssistsLeft -= 1;
    const chessSnap = sanitizeSavedChessSession(chess.exportSession(), 70);
    expect(chessSnap!.paidAssistsLeft).toBe(19);
    expect(chessSnap!.paidAssistsBought).toBe(1);
    expect(chessSnap!.paidUndosLeft).toBe(20);

    const blk = new RunicBlockPuzzleEngine(100);
    expect(blk.paidHelpsLeft).toBe(20);
    expect(blk.assistGoldCost).toBe(5_000);
    blk.paidHelpsLeft -= 1;
    expect(blk.assistGoldCost).toBe(6_300);
  });

  it('enforces independent 20-buy ×1.25 curve for Match-3 boosters and +5 extra moves while consuming bag stock first', () => {
    setFarmStore({ read: () => null, write: () => {} });
    const sim = new ParkSimulation(createMockAudio());
    sim.state.galleons = 20_000_000;
    sim.state.match3.boosters.reparo_hammer = 1;
    sim.state.match3.boosters.alohomora_shuffle = 0;

    // 1. Inventory item consumed first for 0 Sickle, NOT counted as Sickle purchase
    const bagRes = trialsSpendOrBuyMatch3Booster(sim, 'reparo_hammer', 0);
    expect(bagRes.ok).toBe(true);
    expect(bagRes.purchasedWithGold).toBe(false);
    expect(bagRes.cost).toBe(0);
    expect(sim.state.galleons).toBe(20_000_000);
    expect(sim.state.match3.boosters.reparo_hammer).toBe(0);

    // 2. All 20 Sickle purchases succeed with exact geometric cost, then purchase #21 is rejected
    let totalSpent = 0;
    for (let i = 0; i < MINIGAME_TOOL_MAX_PURCHASES_PER_STAGE; i++) {
      const expectedCost = getMinigameToolSickleCost(i);
      const res = trialsSpendOrBuyMatch3Booster(sim, 'reparo_hammer', i);
      expect(res.ok, `failed booster purchase #${i + 1}`).toBe(true);
      expect(res.purchasedWithGold).toBe(true);
      expect(res.cost).toBe(expectedCost);
      totalSpent += expectedCost;
    }
    expect(sim.state.galleons).toBe(20_000_000 - totalSpent);

    const overCap = trialsSpendOrBuyMatch3Booster(
      sim,
      'reparo_hammer',
      MINIGAME_TOOL_MAX_PURCHASES_PER_STAGE
    );
    expect(overCap.ok).toBe(false);
    expect(overCap.msg).toContain('20/20');

    // Other booster type stays independently at purchase #1 (5,000 Sickle)
    const otherBooster = trialsSpendOrBuyMatch3Booster(sim, 'alohomora_shuffle', 0);
    expect(otherBooster.ok).toBe(true);
    expect(otherBooster.cost).toBe(5_000);

    // 3. +5 Extra Moves also follows 20-buy ×1.25 geometric curve
    const em1 = trialsBuyMatch3ExtraMoves(sim, 1, 0);
    expect(em1.ok).toBe(true);
    expect(em1.cost).toBe(5_000);
    const em2 = trialsBuyMatch3ExtraMoves(sim, 1, 1);
    expect(em2.ok).toBe(true);
    expect(em2.cost).toBe(6_300);
    const em20 = trialsBuyMatch3ExtraMoves(sim, 1, 19);
    expect(em20.ok).toBe(true);
    expect(em20.cost).toBe(346_900);
    const em21 = trialsBuyMatch3ExtraMoves(sim, 1, 20);
    expect(em21.ok).toBe(false);
    expect(em21.msg).toContain('20/20');

    // 4. Match-3 mid-stage session sanitizer preserves stageBoosterPurchases & stageExtraMovesPurchases
    const grid8 = Array.from({ length: 8 }, () => Array.from({ length: 8 }, () => null));
    const num8 = Array.from({ length: 8 }, () => Array.from({ length: 8 }, () => 0));
    const mask8 = Array.from({ length: 8 }, () => Array.from({ length: 8 }, () => 1));
    const sanitized = sanitizeSavedMatch3Session(
      {
        levelId: 1,
        size: 8,
        house: 'gryffindor',
        mask: mask8,
        jelly: num8,
        ice: num8,
        frosting: num8,
        chocolate: num8,
        cauldron: num8,
        cauldronCharge: num8,
        lockGrid: num8,
        petrify: num8,
        dementor: num8,
        dementorCharge: num8,
        decree: num8,
        fiendfyre: num8,
        horcrux: num8,
        grid: grid8,
        ingredientsCollected: 0,
        ingredientsSpawned: 0,
        pendingBombSpawns: 0,
        bossHp: 0,
        bossDefeated: false,
        bossEnraged: false,
        pendingBossEnrageBurst: false,
        bossEffectiveCastInterval: 4,
        patronusCharge: 0,
        score: 100,
        movesLeft: 10,
        movesUsed: 2,
        talismanUsed: false,
        status: 'playing',
        failReason: null,
        collected: {},
        specialStats: { striped: 0, wrapped: 0, seeker: 0, color_bomb: 0 },
        movesMadeThisAttempt: 2,
        stageBoosterPurchases: { reparo_hammer: 4, row_col_cannon: 99, alohomora_shuffle: -3 },
        stageExtraMovesPurchases: 6,
        savedAt: Date.now(),
      },
      1
    );
    expect(sanitized).not.toBeNull();
    expect(sanitized!.stageBoosterPurchases).toEqual({
      reparo_hammer: 4,
      row_col_cannon: 20,
      alohomora_shuffle: 0,
    });
    expect(sanitized!.stageExtraMovesPurchases).toBe(6);
  });

  it('enforces parent-authoritative Farm Sickle 20-buy ×1.25 bridge for Bubble Shooter Tiệm Phép and matches bubble-shooter.html contract', async () => {
    setFarmStore({ read: () => null, write: () => {} });
    const sim = new ParkSimulation(createMockAudio());
    sim.state.galleons = 5_000_000;

    const posted: Array<Record<string, unknown>> = [];
    const fakeIframeWindow = {
      postMessage: (msg: Record<string, unknown>) => posted.push(msg),
    };
    const fakeIframe = {
      contentWindow: fakeIframeWindow,
      src: '',
    };
    const fakeRoot = {
      querySelector: (sel: string) => (sel === '#paBonusGameFrame' ? fakeIframe : null),
    } as unknown as HTMLElement;

    const listeners = new Map<string, (ev: MessageEvent) => void>();
    const prevWindow = (globalThis as { window?: unknown }).window;
    (globalThis as { window?: unknown }).window = {
      location: { href: 'http://127.0.0.1:5173/game/trang-trai-hang-soc/', origin: 'http://127.0.0.1:5173' },
      addEventListener: (type: string, fn: (ev: MessageEvent) => void) => listeners.set(type, fn),
      removeEventListener: (type: string) => listeners.delete(type),
      matchMedia: () => ({ matches: false }),
    };

    try {
      const controller = new BonusArcadeBridgeController(fakeRoot, sim, {
        onParentRefresh: vi.fn(),
        showToast: vi.fn(),
      });
      const token = controller.activate('bubble_shooter');
      const onMsg = listeners.get('message')!;
      expect(onMsg).toBeDefined();

      const sendFromIframe = (payload: Record<string, unknown>) => {
        onMsg({
          origin: 'http://127.0.0.1:5173',
          source: fakeIframeWindow,
          data: {
            channel: BONUS_ARCADE_CHANNEL,
            gameId: 'bubble_shooter',
            token,
            ...payload,
          },
        } as unknown as MessageEvent);
      };

      // 1. Handshake 'ready' pushes real Farm Sickle wallet into Bubble Shooter init payload
      sendFromIframe({ type: 'ready' });
      expect(posted.at(-1)?.type).toBe('init');
      expect(posted.at(-1)?.galleons).toBe(5_000_000);
      expect(posted.at(-1)?.sandboxMode).toBe(false);

      // 2. Purchase #1 of 'rainbow' charges 5,000 Sickle
      sendFromIframe({
        type: 'buy-tool',
        requestId: 'req_1',
        itemId: 'rainbow',
        runId: 'bs_stage_1_runA',
        purchasesMade: 0,
        cost: 1, // tampered client cost MUST be ignored!
      });
      expect(posted.at(-1)).toMatchObject({
        type: 'buy-tool-result',
        requestId: 'req_1',
        ok: true,
        itemId: 'rainbow',
        purchasesMade: 1,
        cost: 5_000,
        galleons: 4_995_000,
      });

      // 3. Purchase #2 with spoofed purchasesMade: 0 STILL charges authoritative 6,300 Sickle!
      sendFromIframe({
        type: 'buy-tool',
        requestId: 'req_2',
        itemId: 'rainbow',
        runId: 'bs_stage_1_runA',
        purchasesMade: 0,
      });
      expect(posted.at(-1)).toMatchObject({
        type: 'buy-tool-result',
        requestId: 'req_2',
        ok: true,
        itemId: 'rainbow',
        purchasesMade: 2,
        cost: 6_300,
        galleons: 4_988_700,
      });

      // 4. Independent item 'shots5' in same stage starts at 5,000 Sickle
      sendFromIframe({
        type: 'buy-tool',
        requestId: 'req_s1',
        itemId: 'shots5',
        runId: 'bs_stage_1_runA',
        purchasesMade: 0,
      });
      expect(posted.at(-1)).toMatchObject({
        type: 'buy-tool-result',
        ok: true,
        itemId: 'shots5',
        purchasesMade: 1,
        cost: 5_000,
      });

      // 5. Complete remaining 18 buys of 'rainbow' (total 20) -> buy #21 is rejected!
      for (let i = 2; i < 20; i++) {
        sendFromIframe({
          type: 'buy-tool',
          requestId: `req_r_${i}`,
          itemId: 'rainbow',
          runId: 'bs_stage_1_runA',
          purchasesMade: i,
        });
        expect(posted.at(-1)?.ok).toBe(true);
        expect(posted.at(-1)?.cost).toBe(getMinigameToolSickleCost(i));
      }
      sendFromIframe({
        type: 'buy-tool',
        requestId: 'req_r_21',
        itemId: 'rainbow',
        runId: 'bs_stage_1_runA',
        purchasesMade: 20,
      });
      expect(posted.at(-1)).toMatchObject({
        type: 'buy-tool-result',
        requestId: 'req_r_21',
        ok: false,
        purchasesMade: 20,
      });

      // 6. New stage attempt (new runId) resets 'rainbow' cleanly back to 5,000 Sickle
      sendFromIframe({
        type: 'buy-tool',
        requestId: 'req_next_stage',
        itemId: 'rainbow',
        runId: 'bs_stage_2_runB',
        purchasesMade: 0,
      });
      expect(posted.at(-1)).toMatchObject({
        type: 'buy-tool-result',
        ok: true,
        purchasesMade: 1,
        cost: 5_000,
      });

      controller.deactivate();
    } finally {
      (globalThis as { window?: unknown }).window = prevWindow;
    }

    // 7. Static contract verification on public/minigames/bubble-shooter.html
    const fs = (await import(/* @vite-ignore */ 'node:' + 'fs')) as unknown as {
      readFileSync: (p: string, enc: string) => string;
    };
    const path = (await import(/* @vite-ignore */ 'node:' + 'path')) as {
      join: (...parts: string[]) => string;
      resolve: (...parts: string[]) => string;
    };
    const proc = (globalThis as unknown as { process: { cwd: () => string } }).process;
    const html = fs.readFileSync(
      path.join(path.resolve(proc.cwd()), 'public', 'minigames', 'bubble-shooter.html'),
      'utf8'
    );
    expect(html).toContain('const MINIGAME_TOOL_MAX_PURCHASES_PER_STAGE = 20;');
    expect(html).toContain('const MINIGAME_TOOL_BASE_SICKLE_COST = 5000;');
    expect(html).toContain('const MINIGAME_TOOL_COST_MULTIPLIER = 1.25;');
    expect(html).toContain("type: 'buy-tool'");
    expect(html).toContain("data.type === 'buy-tool-result'");
    expect(html).toContain("data.type === 'wallet-sync'");
  });
});
