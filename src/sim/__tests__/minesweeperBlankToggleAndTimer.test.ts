import { afterEach, describe, expect, it, vi } from 'vitest';
import { MagicalAudio } from '../../engine/audio';
import { MinesweeperEngine, sanitizeSavedMinesweeperSession } from '../minesweeperEngine';
import { ParkSimulation } from '../simulation';
import { handleMinesTapCell, type ArcadeModeInputHost } from '../../ui/puzzleArcade/arcadeModeInput';
import { tickArcadeAnimations, type ArcadeTickerHost } from '../../ui/puzzleArcade/arcadeVfxAndTicker';
import { updatePuzzleArcadeLiveCounters } from '../../ui/puzzleArcade/arcadeDomView';
import { PuzzleArcadeModalController } from '../../ui/puzzleArcadeModal';

function findRevealedBlankCell(me: MinesweeperEngine): { r: number; c: number } | null {
  for (let r = 0; r < me.rows; r++) {
    for (let c = 0; c < me.cols; c++) {
      const cell = me.grid[r][c];
      if (cell.revealed && !cell.hasMine && cell.adjacentMines === 0) {
        return { r, c };
      }
    }
  }
  return null;
}

function findRevealedNumberCell(me: MinesweeperEngine): { r: number; c: number } | null {
  for (let r = 0; r < me.rows; r++) {
    for (let c = 0; c < me.cols; c++) {
      const cell = me.grid[r][c];
      if (cell.revealed && !cell.hasMine && cell.adjacentMines > 0) {
        return { r, c };
      }
    }
  }
  return null;
}

function solveAllSafeCells(me: MinesweeperEngine): void {
  for (let r = 0; r < me.rows; r++) {
    for (let c = 0; c < me.cols; c++) {
      if (me.status !== 'playing') return;
      const cell = me.grid[r][c];
      if (!cell.hasMine && !cell.revealed) {
        me.flagMode = false;
        me.tapCell(r, c);
      }
    }
  }
}

describe('Minesweeper revealed-blank mode toggle & elapsed stopwatch', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('toggles Dig <-> Flag mode when tapping a revealed 0-adjacent blank cell without counting moves or disturbing numbered chord cells', () => {
    const me = new MinesweeperEngine(1, 101);
    const firstTap = me.tapCell(0, 0);
    expect(firstTap.action).toBe('revealed');
    expect(me.flagMode).toBe(false);

    const blank = findRevealedBlankCell(me);
    const numbered = findRevealedNumberCell(me);
    expect(blank).not.toBeNull();
    expect(numbered).not.toBeNull();

    const movesBefore = me.movesCount;

    // 1. Tap revealed blank in Dig mode -> switches to Flag mode without adding a move
    const toggleToFlag = me.tapCell(blank!.r, blank!.c);
    expect(toggleToFlag.action).toBe('toggled_mode');
    expect(me.flagMode).toBe(true);
    expect(me.movesCount).toBe(movesBefore);
    expect(toggleToFlag.won).toBe(false);
    expect(toggleToFlag.lost).toBe(false);

    // 2. Tapping a revealed numbered cell while in Flag mode does NOT toggle flagMode
    const numTapInFlagMode = me.tapCell(numbered!.r, numbered!.c);
    expect(numTapInFlagMode.action).toBe('noop');
    expect(me.flagMode).toBe(true);

    // 3. Tap revealed blank again in Flag mode -> switches back to Dig mode
    const toggleToDig = me.tapCell(blank!.r, blank!.c);
    expect(toggleToDig.action).toBe('toggled_mode');
    expect(me.flagMode).toBe(false);
    expect(me.movesCount).toBe(movesBefore);

    // 4. Tapping a revealed numbered cell while in Dig mode still performs strict chord check (never toggles flagMode)
    const numTapInDigMode = me.tapCell(numbered!.r, numbered!.c);
    expect(numTapInDigMode.action).toBe('noop');
    expect(me.flagMode).toBe(false);

    // 5. Once stage ends (won), tapping a revealed blank cell is a noop
    solveAllSafeCells(me);
    expect(me.status).toBe('won');
    const postWinTap = me.tapCell(blank!.r, blank!.c);
    expect(postWinTap.action).toBe('noop');
    expect(me.flagMode).toBe(false);
  });

  it('runs a purely informational count-up stopwatch: starts after first move, never times out, freezes on win/loss, resumes on revive, and round-trips through save/restore', () => {
    const me = new MinesweeperEngine(10, 202);
    expect(me.elapsedSec).toBe(0);
    expect(me.formatElapsedTime()).toBe('00:00');

    // Before first move: stopwatch stays paused at 00:00
    expect(me.tickTimer(0.5).wholeSecondChanged).toBe(false);
    expect(me.tickTimer(1.0).wholeSecondChanged).toBe(false);
    expect(me.elapsedSec).toBe(0);

    // First tap starts the board -> stopwatch begins ticking
    me.tapCell(0, 0);
    expect(me.tickTimer(0.6).wholeSecondChanged).toBe(false);
    expect(me.tickTimer(0.5).wholeSecondChanged).toBe(true);
    expect(me.formatElapsedTime()).toBe('00:01');

    // Single huge dt spike is clamped to <= 1s per tick
    me.tickTimer(45);
    expect(me.elapsedSec).toBeCloseTo(2.1, 4);

    // Advance 83 seconds -> 01:25, still playing (no timeout loss ever)
    for (let i = 0; i < 83; i++) {
      me.tickTimer(1);
    }
    expect(me.status).toBe('playing');
    expect(me.formatElapsedTime()).toBe('01:25');

    // Export -> sanitize -> restore preserves elapsedSec accurately
    const exported = me.exportSession();
    expect(exported.elapsedSec).toBeCloseTo(85.1, 1);
    const sanitized = sanitizeSavedMinesweeperSession(exported, 10);
    expect(sanitized?.elapsedSec).toBeCloseTo(85.1, 1);

    const restored = new MinesweeperEngine(10, 999);
    expect(restored.restoreSession(sanitized)).toBe(true);
    expect(restored.elapsedSec).toBeCloseTo(85.1, 1);
    expect(restored.formatElapsedTime()).toBe('01:25');

    // Legacy saves missing elapsedSec or with invalid negative values default safely to 0
    const legacySnap = { ...exported } as Record<string, unknown>;
    delete legacySnap.elapsedSec;
    expect(sanitizeSavedMinesweeperSession(legacySnap, 10)?.elapsedSec).toBe(0);
    expect(sanitizeSavedMinesweeperSession({ ...exported, elapsedSec: -50 }, 10)?.elapsedSec).toBe(0);
    expect(sanitizeSavedMinesweeperSession({ ...exported, elapsedSec: 999_999 }, 10)?.elapsedSec).toBe(359_999);

    // Hour formatting check (1:05:09)
    restored.elapsedSec = 3600 + 5 * 60 + 9;
    expect(restored.formatElapsedTime()).toBe('1:05:09');
    expect(restored.status).toBe('playing');

    // Exploding a mine pauses stopwatch; Phoenix Talisman revive resumes it
    me.shieldsLeft = 0;
    let minePos: { r: number; c: number } | null = null;
    for (let r = 0; r < me.rows && !minePos; r++) {
      for (let c = 0; c < me.cols && !minePos; c++) {
        if (me.grid[r][c].hasMine && !me.grid[r][c].revealed) minePos = { r, c };
      }
    }
    expect(minePos).not.toBeNull();
    me.flagMode = false;
    me.tapCell(minePos!.r, minePos!.c);
    expect(me.status).toBe('lost');
    const pausedAtLoss = me.elapsedSec;
    expect(me.tickTimer(1).wholeSecondChanged).toBe(false);
    expect(me.elapsedSec).toBe(pausedAtLoss);

    const revive = me.applyPhoenixTalisman();
    expect(revive.ok).toBe(true);
    expect(me.status).toBe('playing');
    me.tickTimer(1);
    expect(me.elapsedSec).toBeGreaterThan(pausedAtLoss);

    // Explode another mine & revive via Apple Pie -> stopwatch resumes cleanly too
    me.shieldsLeft = 0;
    let minePos2: { r: number; c: number } | null = null;
    for (let r = 0; r < me.rows && !minePos2; r++) {
      for (let c = 0; c < me.cols && !minePos2; c++) {
        const cell = me.grid[r][c];
        if (cell.hasMine && !cell.revealed && !cell.defused && !cell.flagged) {
          minePos2 = { r, c };
        }
      }
    }
    expect(minePos2).not.toBeNull();
    me.flagMode = false;
    me.tapCell(minePos2!.r, minePos2!.c);
    expect(me.status).toBe('lost');
    const pausedAtLoss2 = me.elapsedSec;
    expect(me.tickTimer(1).wholeSecondChanged).toBe(false);
    const pie = me.applyApplePieBoost();
    expect(pie.ok).toBe(true);
    expect(pie.revived).toBe(true);
    expect(me.status).toBe('playing');
    me.tickTimer(1);
    expect(me.elapsedSec).toBeGreaterThan(pausedAtLoss2);

    // Winning freezes stopwatch permanently and includes clear time in TurningPointReview
    solveAllSafeCells(me);
    expect(me.status).toBe('won');
    const finalElapsed = me.elapsedSec;
    const expectedTimeText = me.formatElapsedTime();
    expect(me.tickTimer(1).wholeSecondChanged).toBe(false);
    expect(me.elapsedSec).toBe(finalElapsed);

    const rev = me.getTurningPointReview();
    expect(rev).not.toBeNull();
    expect(rev!.recommendedCoordVi).toContain(expectedTimeText);
    expect(rev!.summaryVi).toContain(expectedTimeText);
  });

  it('wires handleMinesTapCell for blank-cell mode toggle and tickArcadeAnimations for live Minesweeper stopwatch', () => {
    const sim = new ParkSimulation(new MagicalAudio());
    const me = new MinesweeperEngine(1, 303);
    me.tapCell(0, 0);
    const blank = findRevealedBlankCell(me);
    expect(blank).not.toBeNull();

    let burstCalls = 0;
    let lastBurstColor = '';
    let persisted = 0;
    let liveUpdates = 0;
    const inputHost: ArcadeModeInputHost = {
      sim,
      mode: 'caro',
      sudokuEngine: null,
      minesEngine: me,
      fishEngine: null,
      onetEngine: null,
      jigsawEngine: null,
      sudokuPadRects: new Map(),
      sudokuActionRects: new Map(),
      onetBeams: [],
      onetSlideAnims: new Map(),
      hasDragged: false,
      sudokuHoverCell: null,
      sudokuHoverPadDigit: null,
      sudokuHoverAction: null,
      minesHoverCell: null,
      minesWinRevealTimer: 0,
      minesFireworkTimer: 0,
      minesModeFlashTimer: 0,
      fishWinRevealTimer: 0,
      hitStopTimer: 0,
      activePointerId: null,
      pointerDownPos: null,
      lastFishAutoSfxAt: 0,
      onetHoverCell: null,
      onetCursorCell: null,
      onetBlockedFlash: null,
      onetWinRevealTimer: 0,
      jigsawDragBoardPiece: null,
      jigsawActiveBoardPiece: null,
      jigsawDragGrabOffsetNorm: { dx: 0, dy: 0 },
      forceImmediateRedraw: false,
      showToast: () => {},
      renderDOM: () => {},
      updateLiveCountersOnly: () => {
        liveUpdates += 1;
      },
      persistSudokuSession: () => {},
      persistModeSession: () => {
        persisted += 1;
      },
      checkAndClaimVictory: () => {},
      bumpCompanionCharge: () => {},
      spawnBurst: (_vx, _vy, color) => {
        burstCalls += 1;
        lastBurstColor = color;
      },
      spawnWeasleyFireworks: () => {},
      getSudokuLayoutMetrics: () => ({} as never),
      computeMinesBoardMetrics: () => ({
        originX: 10,
        originY: 20,
        boardW: 320,
        boardH: 320,
        frameX: 6,
        frameY: 16,
        frameW: 328,
        frameH: 328,
        cellSize: 40,
        dispRows: me.rows,
        dispCols: me.cols,
        transposed: false,
      }),
      getVirtualCanvasSize: () => ({ w: 400, h: 500 }),
      getFishViewportMetrics: () => ({} as never),
      computeOnetBoardMetrics: () => ({} as never),
      onetPointToPixel: () => ({ x: 0, y: 0 }),
      computeJigsawBoardMetrics: () => ({} as never),
      virtualToJigsawNorm: () => ({ nx: 0, ny: 0 }),
      getJigsawMinHitRadiusNorm: () => ({ rx: 0, ry: 0 }),
      finalizeJigsawBoardClusterDrop: () => {},
      renderJigsawTrayDockDOM: () => {},
    };

    handleMinesTapCell(inputHost, blank!.r, blank!.c);
    expect(me.flagMode).toBe(true);
    expect(burstCalls).toBe(1);
    expect(lastBurstColor).toBe('#ef4444');
    expect(inputHost.minesModeFlashTimer).toBeGreaterThan(0);
    expect(persisted).toBe(1);
    expect(liveUpdates).toBe(1);
    expect(inputHost.forceImmediateRedraw).toBe(true);

    // Toggle back to Dig mode -> Emerald-Teal burst + flash pulse
    handleMinesTapCell(inputHost, blank!.r, blank!.c);
    expect(me.flagMode).toBe(false);
    expect(lastBurstColor).toBe('#2dd4bf');
    expect(inputHost.minesModeFlashTimer).toBeGreaterThan(0);

    // Tick Minesweeper stopwatch while dialog is open & visible, pause when closed or hidden
    const mockDialog = { open: true };
    const mockRoot = {
      querySelector: (sel: string) => (sel === '#puzzleArcadeDialog' ? mockDialog : null),
    };
    const mockDoc = { hidden: false };
    vi.stubGlobal('document', mockDoc);

    let tickerLiveUpdates = 0;
    let tickerPersists = 0;
    const tickerHost: ArcadeTickerHost = {
      root: mockRoot as unknown as HTMLElement,
      sim,
      mode: 'caro',
      victoryClaimed: false,
      rescueContext: null,
      sudokuEngine: null,
      minesEngine: me,
      fishEngine: null,
      onetEngine: null,
      jigsawEngine: null,
      activePointerId: null,
      pointerCurrPos: { vx: 0, vy: 0 },
      particles: [],
      onetBeams: [],
      onetSlideAnims: new Map(),
      hitStopTimer: 0,
      sudokuAutoSaveAccumSec: 0,
      onetWinRevealTimer: 0,
      onetAutoSaveAccumSec: 0,
      jigsawWinRevealTimer: 0,
      jigsawAutoSaveAccumSec: 0,
      minesWinRevealTimer: 0,
      minesFireworkTimer: 0,
      minesAutoSaveAccumSec: 0,
      minesModeFlashTimer: 0.36,
      fishWinRevealTimer: 0,
      fishAutoSaveAccumSec: 0,
      fishShakeTimer: 0,
      fishShakeAmp: 0,
      onetBlockedFlash: null,
      forceImmediateRedraw: false,
      persistSudokuSession: () => {},
      persistModeSession: () => {
        tickerPersists += 1;
      },
      persistActiveModalResumeMarker: () => {},
      checkAndClaimVictory: () => {},
      showToast: () => {},
      renderDOM: () => {},
      updateLiveCountersOnly: () => {
        tickerLiveUpdates += 1;
      },
      cleanupJigsawTrayDrag: () => {},
      getVirtualCanvasSize: () => ({ w: 400, h: 500 }),
      getFishViewportMetrics: () => ({} as never),
      fireFishShooterAtCanvas: () => {},
      bumpCompanionCharge: () => {},
      spawnBurst: () => {},
      spawnWeasleyFireworks: () => {},
    };

    tickArcadeAnimations(tickerHost, 0.4);
    expect(tickerLiveUpdates).toBe(0);
    expect(tickerHost.minesModeFlashTimer).toBe(0);
    tickArcadeAnimations(tickerHost, 0.7);
    expect(tickerLiveUpdates).toBe(1);
    expect(me.formatElapsedTime()).toBe('00:01');

    // Hidden tab pauses stopwatch
    mockDoc.hidden = true;
    const beforeHidden = me.elapsedSec;
    tickArcadeAnimations(tickerHost, 1.0);
    expect(me.elapsedSec).toBe(beforeHidden);

    // Closed dialog pauses stopwatch
    mockDoc.hidden = false;
    mockDialog.open = false;
    tickArcadeAnimations(tickerHost, 1.0);
    expect(me.elapsedSec).toBe(beforeHidden);

    // Reopen dialog -> ticking 5s triggers periodic autosave
    mockDialog.open = true;
    for (let i = 0; i < 6; i++) {
      tickArcadeAnimations(tickerHost, 1.0);
    }
    expect(me.elapsedSec).toBeGreaterThanOrEqual(7);
    expect(tickerPersists).toBeGreaterThanOrEqual(1);
  });

  it('renders #paMinesTimer in live HUD (normal + sandbox) and shows clear time on Victory card', () => {
    class MockImage {
      public src = '';
      public decoding = 'async';
      public complete = false;
      public naturalWidth = 0;
      public naturalHeight = 0;
    }
    const contentEl = {
      innerHTML: '',
      scrollTop: 0,
      scrollLeft: 0,
      querySelector: () => null,
      querySelectorAll: () => [],
    };
    const titleEl = { innerHTML: '' };
    const modalInnerEl = {
      classList: {
        toggle: () => {},
        remove: () => {},
        add: () => {},
      },
      style: {},
    };
    const ctrlDlgAttrs = new Map<string, string>();
    const dialogEl = {
      open: false,
      dataset: {} as Record<string, string>,
      showModal() {
        this.open = true;
      },
      close() {
        this.open = false;
      },
      addEventListener() {},
      removeEventListener() {},
      querySelector: (sel: string) => (sel === '.pa-modal-inner' ? modalInnerEl : null),
      querySelectorAll: () => [],
      setAttribute(k: string, v: string) {
        ctrlDlgAttrs.set(k, v);
      },
      removeAttribute(k: string) {
        ctrlDlgAttrs.delete(k);
      },
    };
    const mockRoot = {
      querySelector: (sel: string) => {
        if (sel === '#puzzleArcadeDialog') return dialogEl;
        if (sel === '#puzzleArcadeDialogContent') return contentEl;
        if (sel === '#puzzleArcadeDialogTitle') return titleEl;
        if (sel === '#puzzleArcadeDialog .pa-modal-inner') return modalInnerEl;
        return null;
      },
      querySelectorAll: () => [],
    };
    vi.stubGlobal('Image', MockImage);
    vi.stubGlobal('requestAnimationFrame', () => 1);
    vi.stubGlobal('cancelAnimationFrame', () => {});
    vi.stubGlobal('document', {
      hidden: false,
      addEventListener: () => {},
      documentElement: { dataset: {} },
    });

    const sim = new ParkSimulation(new MagicalAudio());
    sim.state.sandboxMode = true;
    const ctrl = new PuzzleArcadeModalController(
      mockRoot as unknown as HTMLElement,
      sim,
      () => {},
      () => {},
      () => {}
    );

    ctrl.open('caro');
    const me = ctrl.minesEngine!;
    me.tapCell(0, 0);
    me.elapsedSec = 94;

    // Live timer DOM update works cleanly
    const timerNode = { textContent: '00:00' };
    const digNode = {
      disabled: false,
      classes: new Set<string>(),
      attrs: new Map<string, string>(),
      classList: {
        toggle(cls: string, on: boolean) {
          if (on) digNode.classes.add(cls);
          else digNode.classes.delete(cls);
        },
      },
      setAttribute(k: string, v: string) {
        digNode.attrs.set(k, v);
      },
    };
    const flagNode = {
      disabled: false,
      classes: new Set<string>(),
      attrs: new Map<string, string>(),
      classList: {
        toggle(cls: string, on: boolean) {
          if (on) flagNode.classes.add(cls);
          else flagNode.classes.delete(cls);
        },
      },
      setAttribute(k: string, v: string) {
        flagNode.attrs.set(k, v);
      },
    };
    const liveBox = {
      querySelector: (sel: string) => {
        if (sel === '#paMinesTimer') return timerNode;
        if (sel === '#btnPaMinesDig') return digNode;
        if (sel === '#btnPaMinesFlag') return flagNode;
        return null;
      },
    };
    const dialogAttrs = new Map<string, string>();
    const liveDlg = {
      setAttribute(k: string, v: string) {
        dialogAttrs.set(k, v);
      },
      removeAttribute(k: string) {
        dialogAttrs.delete(k);
      },
    };
    me.flagMode = true;
    updatePuzzleArcadeLiveCounters({
      root: {
        querySelector: (sel: string) => {
          if (sel === '#puzzleArcadeDialog') return liveDlg;
          if (sel === '#puzzleArcadeDialogContent') return liveBox;
          return null;
        },
      } as unknown as HTMLElement,
      sim,
      mode: 'caro',
      sudokuEngine: null,
      minesEngine: me,
      fishEngine: null,
      onetEngine: null,
      jigsawEngine: null,
      isMobileBoardLayout: () => false,
    } as never);
    expect(timerNode.textContent).toBe('01:34');
    expect(flagNode.classes.has('active')).toBe(true);
    expect(digNode.classes.has('active')).toBe(false);
    expect(dialogAttrs.get('data-mines-mode')).toBe('flag');

    // When Minesweeper ends (lost/won) or Bonus Arcade is active, data-mines-mode is cleared
    me.status = 'lost';
    updatePuzzleArcadeLiveCounters({
      root: {
        querySelector: (sel: string) => {
          if (sel === '#puzzleArcadeDialog') return liveDlg;
          if (sel === '#puzzleArcadeDialogContent') return liveBox;
          return null;
        },
      } as unknown as HTMLElement,
      sim,
      mode: 'caro',
      activeBonusGame: null,
      sudokuEngine: null,
      minesEngine: me,
      fishEngine: null,
      onetEngine: null,
      jigsawEngine: null,
      isMobileBoardLayout: () => false,
    } as never);
    expect(dialogAttrs.has('data-mines-mode')).toBe(false);
    me.status = 'playing';

    // Re-render DOM even in sandbox mode -> shows exact stopwatch time 01:34 (NOT ∞) and sets data-mines-mode
    (ctrl as unknown as { renderDOM: () => void }).renderDOM();
    expect(contentEl.innerHTML).toContain('id="paMinesTimer">01:34</strong>');
    expect(ctrlDlgAttrs.get('data-mines-mode')).toBe('flag');

    // Solve board and claim victory -> Victory overlay displays #paMinesClearTime, omits "Nên:", and clears data-mines-mode
    solveAllSafeCells(me);
    (ctrl as unknown as { checkAndClaimVictory: () => void }).checkAndClaimVictory();
    expect(contentEl.innerHTML).toContain('id="paMinesClearTime">Thời gian 01:34</span>');
    expect(contentEl.innerHTML).not.toContain('Nên: Mở đủ');
    expect(ctrlDlgAttrs.has('data-mines-mode')).toBe(false);

    // Switching to another mode also keeps data-mines-mode absent
    ctrl.switchMode('sudoku');
    expect(ctrlDlgAttrs.has('data-mines-mode')).toBe(false);
  });
});
