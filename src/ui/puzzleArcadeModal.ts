import '../styles/puzzleArcadeModal.css';
import '../styles/minigameFrameHpvn.css';
import '../styles/puzzleArcadeBonus.css';
import { MAX_MINIGAME_STAGE } from '../data/match3Levels';
import { SpriteRegistry } from '../engine/spriteLoader';
import {
  createJigsawAtlasBakeCache,
  CreatureOnetEngine,
  FishShooterEngine,
  JIGSAW_PIECE_BOARD,
  JigsawArtAssetProvider,
  JigsawAtlasBakeCache,
  MasterJigsawEngine,
  MinesweeperEngine,
  OnetPoint,
  stepJigsawAtlasBake,
  SudokuPuzzleEngine,
  syncLockedPiecesToLayer,
  TurningPointReview,
} from '../sim/puzzleArcadeEngine';
import {
  isProofOfPlayGameId,
  ProofOfPlayRecorder,
  verifyProofOfPlayEnvelope,
  type ProofOfPlayGameId,
} from '../sim/proofOfPlay';
import { MinigameGpuFxBatcher } from '../render/fx/minigameGpuFx';
import {
  IS_SANDBOX_BUILD_ENABLED,
  isSandboxRuntimeAllowed,
  ParkSimulation,
} from '../sim/simulation';
import { isBonusArcadeGameId } from '../sim/bonusArcadeGames';
import {
  BonusArcadeBridgeController,
  scrollActiveArcadeTabIntoView,
} from './bonusArcadeBridge';
import {
  BonusArcadeGameId,
  MinigameRescueContext,
  PuzzleArcadeMode,
} from '../types/game';
import {
  clientToLocalNormalized,
  MINIGAME_ZOOM_STEP,
  sharedMinigameViewport,
} from './minigameViewControls';
import {
  type ArcadeParticle,
  type JigsawTrayDragState,
  type OnetBeamAnim,
  type OnetBlockedFlash,
  type OnetSlideAnim,
  PA_VIRTUAL_H,
  PA_VIRTUAL_W,
  type PuzzleArcadeRenderHost,
  SUDOKU_DESKTOP_H,
  SUDOKU_DESKTOP_W,
  type SudokuDisplayMode,
  type SudokuQuickActionKey,
  drawParlorTabletopBackdrop as renderParlorTabletopBackdrop,
  drawParticles as renderArcadeParticles,
  getSudokuDigitFillColor,
} from './puzzleRenderers/sharedCanvasHelpers';
import {
  ensurePuzzleRendererForMode,
  getLoadedFishRenderer,
  getLoadedJigsawRenderer,
  getLoadedMinesRenderer,
  getLoadedOnetRenderer,
  getLoadedSudokuRenderer,
} from './puzzleRenderers/lazyRenderers';

import {
  ArcadeAssetCache,
} from './puzzleArcade/arcadeAssetCache';
import {
  bindPuzzleArcadeDomControls,
  type ArcadeDomBindingsHost,
} from './puzzleArcade/arcadeDomBindings';
import {
  escapeArcadeHtml as escapeHtml,
  renderFishMissionsBarHtml as renderFishMissionsBarMarkup,
  renderPuzzleArcadeDom,
  updatePuzzleArcadeLiveCounters,
  type ArcadeDomViewHost,
  type ArcadeRescueOutcomeData,
  type ArcadeVictorySummaryData,
} from './puzzleArcade/arcadeDomView';
import {
  applySudokuDigitInput,
  drainOnetMatchVfxQueue,
  fireFishShooterShot,
  getMinesCellAtPoint,
  handleArcadePointerDrag,
  handleArcadePointerDown,
  handleArcadePointerHover,
  handleArcadePointerUp,
  handleMinesFlagCell,
  handleMinesTapCell,
  handleOnetTapCell,
  mapCanvasToFishArena,
  triggerSudokuClear,
  triggerSudokuHint,
  triggerSudokuUndo,
  type ArcadeModeInputHost,
} from './puzzleArcade/arcadeModeInput';
import {
  ensureArcadeEngineForMode,
  persistArcadeModeSession,
  type ArcadeSessionHost,
} from './puzzleArcade/arcadeSessionManager';
import {
  spawnArcadeBurst,
  spawnArcadeCelebrationConfetti,
  spawnArcadeStoneShatter,
  spawnArcadeWeasleyFireworks,
  tickArcadeAnimations,
  type ArcadeTickerHost,
} from './puzzleArcade/arcadeVfxAndTicker';
import {
  computeFishViewportMetrics,
  computeJigsawBoardMetricsPure,
  computeMinesBoardMetricsPure,
  computeOnetBoardMetricsPure,
  computeSudokuLayoutMetrics,
  computeVirtualCanvasSize,
  getJigsawMinHitRadiusNormPure,
  onetPointToPixelPure,
  syncFishEngineArenaSize,
  virtualToJigsawNormPure,
  type FishViewportMetrics,
  type JigsawBoardMetrics,
  type MinesBoardMetrics,
  type OnetBoardMetrics,
  type SudokuLayoutMetrics,
} from './puzzleArcade/boardLayoutMetrics';

export { getSudokuDigitFillColor, type SudokuDisplayMode };

const PUZZLE_ARCADE_UNSCORED_BADGE = '10 Môn';

export class PuzzleArcadeModalController {
  private root: HTMLElement;
  private sim: ParkSimulation;
  private onParentRefresh: () => void;
  private showToast: (msg: string, icon?: string) => void;
  private onSwitchToMatch3: () => void;
  public onOpenLeaderboard?: (mode: PuzzleArcadeMode | BonusArcadeGameId) => void;
  private sprites?: SpriteRegistry;
  private readonly assets: ArcadeAssetCache;

  public mode: PuzzleArcadeMode = 'caro';
  private readonly bonusBridge: BonusArcadeBridgeController;
  public sudokuDisplayMode: SudokuDisplayMode = 'num_only';
  public sudokuEngine: SudokuPuzzleEngine | null = null;
  public minesEngine: MinesweeperEngine | null = null;
  public fishEngine: FishShooterEngine | null = null;
  public onetEngine: CreatureOnetEngine | null = null;
  public jigsawEngine: MasterJigsawEngine | null = null;
  private jigsawBakeCache: JigsawAtlasBakeCache | null = null;
  private jigsawAutoSaveAccumSec = 0;
  private jigsawWinRevealTimer = 0;
  private jigsawTrayPage = 0;
  private jigsawTrayScrollLeft = 0;
  private jigsawFilterScrollLeft = 0;
  private jigsawTrayCollapsed = false;
  private jigsawStylePopoverOpen = false;
  private jigsawDragBoardPiece: number | null = null;
  private jigsawDragGrabOffsetNorm: { dx: number; dy: number } = { dx: 0, dy: 0 };
  private jigsawActiveBoardPiece: number | null = null;
  private jigsawTrayDragState: JigsawTrayDragState | null = null;
  private sudokuPadRects = new Map<number, { x: number; y: number; w: number; h: number }>();
  private sudokuActionRects = new Map<
    SudokuQuickActionKey,
    { x: number; y: number; w: number; h: number }
  >();
  private sudokuHoverCell: { r: number; c: number } | null = null;
  private sudokuHoverPadDigit: number | null = null;
  private sudokuHoverAction: SudokuQuickActionKey | null = null;
  private minesHoverCell: { r: number; c: number } | null = null;
  private minesWinRevealTimer = 0;
  private minesFireworkTimer = 0;
  private minesAutoSaveAccumSec = 0;
  private minesModeFlashTimer = 0;
  private minesLongPressTimer: ReturnType<typeof setTimeout> | null = null;
  private minesLongPressTriggered = false;
  private fishWinRevealTimer = 0;
  private fishAutoSaveAccumSec = 0;
  private fishShakeTimer = 0;
  private fishShakeAmp = 0;
  private hitStopTimer = 0;
  private inspectingTurningPoint = false;
  private companionCharge = 0;
  private snackPieUsedThisAttempt = false;
  private lossStreakResetForStage = false;
  private sudokuAutoSaveAccumSec = 0;

  private victoryClaimed = false;
  public rescueContext: MinigameRescueContext | null = null;

  private cancelMinesLongPress(): void {
    if (this.minesLongPressTimer !== null) {
      clearTimeout(this.minesLongPressTimer);
      this.minesLongPressTimer = null;
    }
  }

  private get activeBonusGame(): BonusArcadeGameId | null {
    return this.bonusBridge.activeGame;
  }

  public syncBonusArcadeAudio(soundEnabled?: boolean): void {
    this.bonusBridge.syncAudio(soundEnabled);
  }

  public resetSession(): void {
    this.cancelMinesLongPress();
    this.stopLoop();
    this.bonusBridge.deactivate();
    this.cleanupJigsawTrayDrag();
    this.sudokuEngine = null;
    this.minesEngine = null;
    this.fishEngine = null;
    this.onetEngine = null;
    this.jigsawEngine = null;
    this.jigsawBakeCache = null;
    this.jigsawStylePopoverOpen = false;
    this.victoryClaimed = false;
    this.rescueContext = null;
    this.rescueVictoryOutcome = null;
    this.popRecorders.clear();
    const dlg = this.root.querySelector('#puzzleArcadeDialog') as HTMLDialogElement | null;
    if (dlg?.open) {
      dlg.close();
    }
  }
  private rescueVictoryOutcome: ArcadeRescueOutcomeData | null = null;
  private lastSeenSosRescuedAt = 0;
  private devJumpReturnStage: { mode: PuzzleArcadeMode; stage: number } | null = null;
  private popRecorders = new Map<ProofOfPlayGameId, ProofOfPlayRecorder>();
  private popActionSeq = 0;
  private gpuFx: MinigameGpuFxBatcher | null = null;
  private victorySummary: ArcadeVictorySummaryData | null = null;

  private canvas: HTMLCanvasElement | null = null;
  private canvasResizeObserver: ResizeObserver | null = null;
  private observedStageCssW = 0;
  private observedStageCssH = 0;
  private observedCanvasCssW = 0;
  private observedCanvasCssH = 0;
  private forceImmediateRedraw = true;
  private idleDrawAccumSec = 0;
  private rafId = 0;
  private lastFrameTs = 0;
  private particles: ArcadeParticle[] = [];

  // Pointer interaction state
  private activePointerId: number | null = null;
  private pointerDownPos: { vx: number; vy: number } | null = null;
  private pointerCurrPos: { vx: number; vy: number } = { vx: -999, vy: -999 };
  private hasDragged = false;

  // Magical Creatures Onet Connect interaction & VFX
  private onetHoverCell: OnetPoint | null = null;
  private onetCursorCell: OnetPoint | null = null;
  private onetBlockedFlash: OnetBlockedFlash | null = null;
  private onetBeams: OnetBeamAnim[] = [];
  private onetSlideAnims = new Map<string, OnetSlideAnim>();
  private renderHost: PuzzleArcadeRenderHost | null = null;
  private onetWinRevealTimer = 0;
  private onetAutoSaveAccumSec = 0;
  private lastFishAutoSfxAt = 0;

  constructor(
    root: HTMLElement,
    sim: ParkSimulation,
    onParentRefresh: () => void,
    showToast: (msg: string, icon?: string) => void,
    onSwitchToMatch3: () => void,
    sprites?: SpriteRegistry
  ) {
    this.root = root;
    this.sim = sim;
    this.onParentRefresh = onParentRefresh;
    this.showToast = showToast;
    this.onSwitchToMatch3 = onSwitchToMatch3;
    this.sprites = sprites;
    this.assets = new ArcadeAssetCache(
      {
        onRedrawNeeded: () => {
          this.forceImmediateRedraw = true;
        },
        onJigsawExternalImageLoaded: () => {
          if (this.jigsawBakeCache?.waitingOnExternalImage) {
            this.jigsawBakeCache = null;
            this.forceImmediateRedraw = true;
          }
        },
      },
      sprites
    );
    this.bonusBridge = new BonusArcadeBridgeController(root, sim, {
      onParentRefresh,
      showToast,
    });
    this.preloadAssets();

    const dlg = this.root.querySelector('#puzzleArcadeDialog') as HTMLDialogElement | null;
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      const mql = window.matchMedia('(max-width: 740px)');
      mql.addEventListener?.('change', () => {
        if (dlg?.open && !this.activeBonusGame) {
          this.renderDOM();
        }
      });
    }
    dlg?.addEventListener('close', () => {
      if (dlg.open) return;
      dlg.returnValue = '';
      const wasBonusGame = this.activeBonusGame !== null;
      if (wasBonusGame) {
        this.bonusBridge.deactivate();
      }
      this.cancelMinesLongPress();
      this.hitStopTimer = 0;
      this.inspectingTurningPoint = false;
      this.jigsawStylePopoverOpen = false;
      this.cleanupJigsawTrayDrag();
      if (!wasBonusGame) {
        if ((this.minesWinRevealTimer > 0 || (this.mode === 'caro' && this.minesEngine?.status === 'won')) && !this.victoryClaimed) {
          this.minesWinRevealTimer = 0;
          this.checkAndClaimVictory();
        }
        if ((this.fishWinRevealTimer > 0 || (this.mode === 'chess' && this.fishEngine?.status === 'won')) && !this.victoryClaimed) {
          this.fishWinRevealTimer = 0;
          this.checkAndClaimVictory();
        }
        if ((this.onetWinRevealTimer > 0 || (this.mode === 'blocks' && this.onetEngine?.status === 'won')) && !this.victoryClaimed) {
          this.onetWinRevealTimer = 0;
          this.checkAndClaimVictory();
        }
        if ((this.jigsawWinRevealTimer > 0 || (this.mode === 'jigsaw' && this.jigsawEngine?.status === 'won')) && !this.victoryClaimed) {
          this.jigsawWinRevealTimer = 0;
          this.checkAndClaimVictory();
        }
      }
      if (typeof document === 'undefined' || !document.hidden) {
        this.clearActiveModalResumeMarker();
      }
      const match3StillOpen = Boolean(
        (this.root.querySelector('#match3Dialog') as HTMLDialogElement | null)?.open
      );
      if (!match3StillOpen) {
        this.sim.audio.setMinigameDucking?.(false);
      }
      if (this.rescueContext) {
        this.rescueContext = null;
        this.rescueVictoryOutcome = null;
        this.sudokuEngine = null;
        this.minesEngine = null;
        this.fishEngine = null;
        this.onetEngine = null;
        this.jigsawEngine = null;
        this.jigsawBakeCache = null;
        this.sim.saveToStorage();
      } else if (this.devJumpReturnStage) {
        this.restoreDevJumpStageIfAny(true);
      } else if (!wasBonusGame) {
        this.persistModeSession(this.mode, true);
      } else {
        this.sim.saveToStorage();
      }
      const modalInner =
        typeof dlg.querySelector === 'function'
          ? (dlg.querySelector('.pa-modal-inner') as HTMLElement | null)
          : null;
      sharedMinigameViewport.unbindStageInteractions('arcade');
      sharedMinigameViewport.clearDialogOrientation(dlg, modalInner);
      this.stopLoop();
      this.onParentRefresh();
    });

    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          if (this.activeBonusGame) {
            this.bonusBridge.sendVisibilityPause(true);
          } else {
            this.flushArcadeAndModalBeforeHide();
          }
        } else {
          this.lastFrameTs = performance.now();
          const openDlg = this.root.querySelector('#puzzleArcadeDialog') as HTMLDialogElement | null;
          if (openDlg?.open) {
            if (this.activeBonusGame) {
              this.bonusBridge.sendVisibilityPause(false);
            } else {
              if (!this.rafId) {
                this.startLoop();
              }
              this.renderDOM();
              this.drawFrame();
            }
          }
        }
      });
    }

    if (typeof window !== 'undefined') {
      const flushOnHide = () => {
        if (this.activeBonusGame) {
          this.bonusBridge.sendVisibilityPause(true);
        } else {
          this.flushArcadeAndModalBeforeHide();
        }
      };
      window.addEventListener('pagehide', flushOnHide);
      window.addEventListener('beforeunload', flushOnHide);
      window.addEventListener('hangsoc:before-sw-reload', flushOnHide);
      window.addEventListener('pageshow', () => {
        this.lastFrameTs = performance.now();
        const openDlg = this.root.querySelector('#puzzleArcadeDialog') as HTMLDialogElement | null;
        if (openDlg?.open) {
          if (this.activeBonusGame) {
            this.bonusBridge.sendVisibilityPause(false);
          } else {
            if (!this.rafId) {
              this.startLoop();
            }
            this.renderDOM();
            this.drawFrame();
          }
        }
      });
      const handleViewportResize = () => {
        const openDlg = this.root.querySelector('#puzzleArcadeDialog') as HTMLDialogElement | null;
        if (!openDlg?.open) return;
        const modalInner =
          typeof openDlg.querySelector === 'function'
            ? (openDlg.querySelector('.pa-modal-inner') as HTMLElement | null)
            : null;
        const prevLayout = openDlg.dataset?.mgLayout;
        const prevDockSig = openDlg.dataset?.paDockSig;
        const res = sharedMinigameViewport.applyDialogOrientation(openDlg, modalInner, false);
        const nextFold =
          res.effectiveLayout === 'portrait' ||
          Boolean(window.matchMedia?.('(max-height: 450px) and (orientation: landscape)').matches);
        const nextDesktopWide = Boolean(window.matchMedia?.('(min-width: 980px)').matches);
        const nextDockSig = `${res.effectiveLayout}:${nextFold ? 1 : 0}:${nextDesktopWide ? 1 : 0}`;
        if (this.activeBonusGame) {
          if (openDlg.dataset) {
            openDlg.dataset.paDockSig = nextDockSig;
          }
          return;
        }
        if ((prevLayout && prevLayout !== res.effectiveLayout) || (prevDockSig && prevDockSig !== nextDockSig)) {
          this.renderDOM();
          return;
        }
        this.syncArcadeViewportTransform();
      };
      window.addEventListener('resize', handleViewportResize);
      window.visualViewport?.addEventListener('resize', handleViewportResize);
    }

    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', (e) => {
      const openDlg = this.root.querySelector('#puzzleArcadeDialog') as HTMLDialogElement | null;
      if (!openDlg?.open || this.victoryClaimed || this.activeBonusGame) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'Escape' && this.jigsawStylePopoverOpen) {
        e.preventDefault();
        this.jigsawStylePopoverOpen = false;
        this.renderDOM();
        return;
      }
      if (!e.ctrlKey && !e.metaKey && !e.altKey) {
        if (e.key === '+' || e.key === '=') {
          e.preventDefault();
          sharedMinigameViewport.stepZoom(this.mode, MINIGAME_ZOOM_STEP);
          this.syncArcadeViewportTransform();
          return;
        }
        if (e.key === '-' || e.key === '_') {
          e.preventDefault();
          sharedMinigameViewport.stepZoom(this.mode, -MINIGAME_ZOOM_STEP);
          this.syncArcadeViewportTransform();
          return;
        }
        if ((e.key === '0' || e.key === ')' || e.code === 'Digit0') && e.shiftKey) {
          e.preventDefault();
          sharedMinigameViewport.resetView(this.mode);
          this.syncArcadeViewportTransform();
          return;
        }
      }
      this.forceImmediateRedraw = true;

      if (
        this.mode === 'jigsaw' &&
        this.jigsawEngine &&
        (this.jigsawEngine.status === 'playing' || this.jigsawEngine.status === 'lost')
      ) {
        const je = this.jigsawEngine;
        if (je.status === 'playing') {
          if (e.key === 'h' || e.key === 'H') {
            e.preventDefault();
            (this.root.querySelector('#btnPaJigsawHint') as HTMLButtonElement | null)?.click();
            return;
          }
          if (e.key === 'p' || e.key === 'P' || e.key === 'g' || e.key === 'G') {
            e.preventDefault();
            (this.root.querySelector('#btnPaJigsawPreview') as HTMLButtonElement | null)?.click();
            return;
          }
          if (e.key === 't' || e.key === 'T') {
            e.preventDefault();
            (this.root.querySelector('#btnPaJigsawTidy') as HTMLButtonElement | null)?.click();
            return;
          }
          if (e.key === 's' || e.key === 'S') {
            e.preventDefault();
            (this.root.querySelector('#btnPaJigsawScatterTray') as HTMLButtonElement | null)?.click();
            return;
          }
          if (
            this.jigsawActiveBoardPiece !== null &&
            je.pieceState[this.jigsawActiveBoardPiece] === JIGSAW_PIECE_BOARD
          ) {
            if (
              e.key === 'ArrowUp' ||
              e.key === 'ArrowDown' ||
              e.key === 'ArrowLeft' ||
              e.key === 'ArrowRight'
            ) {
              e.preventDefault();
              const stepCells = e.shiftKey ? 1 : 0.25;
              const cur = je.getBoardPieceNormCenter(this.jigsawActiveBoardPiece);
              const dnx =
                e.key === 'ArrowLeft'
                  ? -stepCells / je.cols
                  : e.key === 'ArrowRight'
                    ? stepCells / je.cols
                    : 0;
              const dny =
                e.key === 'ArrowUp'
                  ? -stepCells / je.rows
                  : e.key === 'ArrowDown'
                    ? stepCells / je.rows
                    : 0;
              je.movePieceClusterToNorm(this.jigsawActiveBoardPiece, cur.nx + dnx, cur.ny + dny);
              this.persistModeSession('jigsaw', false);
              return;
            }
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              this.finalizeJigsawBoardClusterDrop(this.jigsawActiveBoardPiece);
              return;
            }
          }
        }
        return;
      }

      if (
        this.mode === 'blocks' &&
        this.onetEngine &&
        (this.onetEngine.status === 'playing' || this.onetEngine.status === 'lost')
      ) {
        const oe = this.onetEngine;
        if (e.key === 's' || e.key === 'S') {
          e.preventDefault();
          (this.root.querySelector('#btnPaOnetShuffle') as HTMLButtonElement | null)?.click();
          return;
        }
        if (oe.status === 'playing') {
          if (e.key === 'h' || e.key === 'H') {
            e.preventDefault();
            (this.root.querySelector('#btnPaOnetHint') as HTMLButtonElement | null)?.click();
            return;
          }
          if (
            e.key === 'ArrowUp' ||
            e.key === 'ArrowDown' ||
            e.key === 'ArrowLeft' ||
            e.key === 'ArrowRight'
          ) {
            e.preventDefault();
            const cur = this.onetCursorCell ?? oe.selected ?? { r: 0, c: 0 };
            let screenDr = e.key === 'ArrowUp' ? -1 : e.key === 'ArrowDown' ? 1 : 0;
            let screenDc = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0;
            const boardRot = sharedMinigameViewport.getState('blocks').boardQuarterTurns;
            for (let t = 0; t < boardRot; t++) {
              const nextR = -screenDc;
              const nextC = screenDr;
              screenDr = nextR;
              screenDc = nextC;
            }
            const om = this.computeOnetBoardMetrics(oe);
            const dr = om.transposed ? screenDc : screenDr;
            const dc = om.transposed ? screenDr : screenDc;
            this.onetCursorCell = {
              r: (cur.r + dr + oe.rows) % oe.rows,
              c: (cur.c + dc + oe.cols) % oe.cols,
            };
            return;
          }
          if ((e.key === 'Enter' || e.key === ' ') && this.onetCursorCell) {
            e.preventDefault();
            this.handleOnetCellTap(this.onetCursorCell.r, this.onetCursorCell.c);
            return;
          }
        }
      }

      if (
        this.mode === 'caro' &&
        this.minesEngine &&
        this.minesEngine.status === 'playing'
      ) {
        if (e.key === 'f' || e.key === 'F') {
          e.preventDefault();
          (this.root.querySelector('#btnPaMinesFlag') as HTMLButtonElement | null)?.click();
          return;
        }
        if (e.key === 'h' || e.key === 'H') {
          e.preventDefault();
          (this.root.querySelector('#btnPaMinesHint') as HTMLButtonElement | null)?.click();
          return;
        }
      }

      if (
        this.mode === 'chess' &&
        this.fishEngine &&
        this.fishEngine.status === 'playing'
      ) {
        if (e.key === 'a' || e.key === 'A') {
          e.preventDefault();
          (this.root.querySelector('#btnPaFishAuto') as HTMLButtonElement | null)?.click();
          return;
        }
        if (e.key === 'c' || e.key === 'C') {
          e.preventDefault();
          (this.root.querySelector('#btnPaFishPower') as HTMLButtonElement | null)?.click();
          return;
        }
        if (e.key === 'h' || e.key === 'H') {
          e.preventDefault();
          (this.root.querySelector('#btnPaFishSkill') as HTMLButtonElement | null)?.click();
          return;
        }
        if (e.key === ' ') {
          e.preventDefault();
          this.fireFishShooterAtCanvas(this.fishEngine.aimX, this.fishEngine.aimY, true);
          return;
        }
      }

      if (
        this.mode !== 'sudoku' ||
        !this.sudokuEngine ||
        (this.sudokuEngine.status !== 'playing' && this.sudokuEngine.status !== 'lost')
      ) {
        return;
      }
      if (e.key === 'z' || e.key === 'Z') {
        e.preventDefault();
        this.triggerSudokuUndoAction();
      } else if (e.key >= '1' && e.key <= '9' && this.sudokuEngine.status === 'playing') {
        e.preventDefault();
        this.applySudokuDigit(Number(e.key));
      } else if (
        e.key === 'Backspace' ||
        e.key === 'Delete' ||
        e.code === 'Backspace' ||
        e.code === 'Delete' ||
        e.key === '0' ||
        e.code === 'Digit0' ||
        e.code === 'Numpad0' ||
        e.key === 'd' ||
        e.key === 'D' ||
        e.key === 'x' ||
        e.key === 'X'
      ) {
        e.preventDefault();
        this.triggerSudokuClearAction(false);
      } else if ((e.key === 'n' || e.key === 'N') && this.sudokuEngine.status === 'playing') {
        e.preventDefault();
        this.sudokuEngine.pencilMode = !this.sudokuEngine.pencilMode;
        if (this.sudokuEngine.pencilMode) {
          this.sudokuEngine.eraseMode = false;
        }
        this.persistSudokuSession(true);
        this.sim.audio.playClick();
        this.renderDOM();
      } else if ((e.key === 'h' || e.key === 'H') && this.sudokuEngine.status === 'playing') {
        e.preventDefault();
        this.triggerSudokuHintAction();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        this.sudokuEngine.moveSelection(-1, 0);
        this.persistSudokuSession(false);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        this.sudokuEngine.moveSelection(1, 0);
        this.persistSudokuSession(false);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        this.sudokuEngine.moveSelection(0, -1);
        this.persistSudokuSession(false);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        this.sudokuEngine.moveSelection(0, 1);
        this.persistSudokuSession(false);
      }
      });
    }
  }

  private syncArcadeViewportTransform(): void {
    const box = this.root.querySelector('#puzzleArcadeDialogContent') as HTMLElement | null;
    if (!box) return;
    const panArea = box.querySelector('.mg-stage-pan-area') as HTMLElement | null;
    const shell = box.querySelector('.pa-canvas-shell') as HTMLElement | null;
    sharedMinigameViewport.applyCanvasStageTransform(this.mode, panArea, shell);
    sharedMinigameViewport.syncToolbarDOM(box, this.mode);
    this.forceImmediateRedraw = true;
    this.drawFrame();
  }

  private isMobileBoardLayout(): boolean {
    return sharedMinigameViewport.getEffectiveLayout(false) === 'portrait';
  }

  private computeMinesBoardMetrics(engine: MinesweeperEngine): MinesBoardMetrics {
    return computeMinesBoardMetricsPure(engine, this.getVirtualCanvasSize(), this.isMobileBoardLayout());
  }

  private syncFishEngineArena(virtW: number, virtH: number): void {
    syncFishEngineArenaSize(this.fishEngine, virtW, virtH);
  }

  private getFishViewportMetrics(virtW: number, virtH: number): FishViewportMetrics {
    return computeFishViewportMetrics(this.fishEngine, virtW, virtH);
  }

  private getSudokuLayoutMetrics(stageWOverride?: number, stageHOverride?: number): SudokuLayoutMetrics {
    return computeSudokuLayoutMetrics(
      this.observedStageCssW,
      this.observedStageCssH,
      this.isMobileBoardLayout(),
      stageWOverride,
      stageHOverride
    );
  }

  private getVirtualCanvasSize(): { w: number; h: number } {
    return computeVirtualCanvasSize(
      this.mode,
      this.isMobileBoardLayout(),
      this.observedStageCssW,
      this.observedStageCssH,
      this.observedCanvasCssW,
      this.observedCanvasCssH,
      this.canvas
    );
  }

  private preloadAssets(): void {
    this.assets.preloadAssets();
  }

  private isYuleSkinActive(): boolean {
    const mode = this.sim.state.settings.yuleThemeMode ?? 'auto';
    if (mode === 'on') return true;
    if (mode === 'off') return false;
    return this.sim.isYuleVisualThemeActive() || this.sim.isWinterMainMapActive();
  }

  private ensureYuleArcadeAssetsLoaded(): void {
    this.assets.ensureYuleArcadeAssetsLoaded();
  }

  private getSudokuRelicImage(digit: number): HTMLImageElement | null {
    return this.assets.getSudokuRelicImage(digit, this.isYuleSkinActive());
  }

  private getSpriteImage(key: string): HTMLImageElement | null {
    return this.assets.getSpriteImage(key);
  }

  private getPaintingTokenImage(relKey: string): HTMLImageElement | null {
    return this.assets.getPaintingTokenImage(relKey);
  }

  private getJigsawPaintingImage(url: string): HTMLImageElement | null {
    return this.assets.getJigsawPaintingImage(url);
  }

  private getJigsawSpriteImage(key: string): HTMLImageElement | null {
    return this.assets.getJigsawSpriteImage(key);
  }

  private getJigsawArtAssetProvider(): JigsawArtAssetProvider {
    return this.assets.getJigsawArtAssetProvider();
  }
  private getModeStageKey(
    mode: PuzzleArcadeMode
  ): 'sudokuStage' | 'caroStage' | 'chessStage' | 'blockStage' | 'jigsawStage' {
    if (mode === 'sudoku') return 'sudokuStage';
    if (mode === 'caro') return 'caroStage';
    if (mode === 'chess') return 'chessStage';
    if (mode === 'jigsaw') return 'jigsawStage';
    return 'blockStage';
  }

  private resetModeEngineInstance(mode: PuzzleArcadeMode, clearSavedSession: boolean): void {
    const pa = this.sim.state.puzzleArcade;
    if (mode === 'sudoku') {
      if (clearSavedSession) pa.sudokuSession = null;
      this.sudokuEngine = null;
    } else if (mode === 'caro') {
      if (clearSavedSession) pa.minesSession = null;
      this.minesEngine = null;
    } else if (mode === 'chess') {
      if (clearSavedSession) pa.fishingSession = null;
      this.fishEngine = null;
    } else if (mode === 'jigsaw') {
      if (clearSavedSession) pa.jigsawSession = null;
      this.jigsawEngine = null;
      this.jigsawBakeCache = null;
    } else {
      if (clearSavedSession) pa.onetSession = null;
      this.onetEngine = null;
    }
  }

  private restoreDevJumpStageIfAny(saveToDisk: boolean): void {
    if (!this.devJumpReturnStage) return;
    const { mode, stage } = this.devJumpReturnStage;
    const stageKey = this.getModeStageKey(mode);
    const maxNormal = Math.min(
      MAX_MINIGAME_STAGE,
      this.sim.getDisciplineStageInfo(mode).clearedStages + 1
    );
    if ((this.sim.state.puzzleArcade[stageKey] ?? 1) > maxNormal) {
      this.sim.state.puzzleArcade[stageKey] = Math.min(maxNormal, stage);
      this.resetModeEngineInstance(mode, false);
    }
    this.devJumpReturnStage = null;
    if (saveToDisk) {
      this.sim.saveToStorage();
    }
  }

  public open(
    initialMode?: PuzzleArcadeMode | BonusArcadeGameId,
    overrideStage?: number,
    allowDevJump = false
  ): void {
    this.restoreDevJumpStageIfAny(false);
    this.rescueContext = null;
    this.rescueVictoryOutcome = null;

    if (isBonusArcadeGameId(initialMode)) {
      this.stopLoop();
      sharedMinigameViewport.unbindStageInteractions('arcade');
      this.bonusBridge.activate(initialMode);
      this.clearActiveModalResumeMarker();
      this.sim.saveToStorage();

      const dlg = this.root.querySelector('#puzzleArcadeDialog') as HTMLDialogElement | null;
      if (!dlg) return;
      this.renderDOM();
      if (!dlg.open) {
        dlg.showModal();
      }
      this.sim.audio.setMinigameDucking?.(true);
      scrollActiveArcadeTabIntoView(
        this.root.querySelector('#puzzleArcadeDialogContent') as HTMLElement | null,
        true
      );
      this.onParentRefresh();
      return;
    }

    this.bonusBridge.deactivate();
    const rawMode = initialMode ?? this.sim.state.puzzleArcade?.activeMode ?? 'caro';
    const targetMode: PuzzleArcadeMode =
      rawMode === 'sudoku' ||
      rawMode === 'caro' ||
      rawMode === 'chess' ||
      rawMode === 'blocks' ||
      rawMode === 'jigsaw'
        ? rawMode
        : 'caro';
    this.mode = targetMode;
    this.sim.state.puzzleArcade.activeMode = targetMode;
    this.sim.setLastPlayedMinigame(targetMode);
    const safeDevJump = Boolean(
      allowDevJump && IS_SANDBOX_BUILD_ENABLED && isSandboxRuntimeAllowed()
    );
    if (typeof overrideStage === 'number' && Number.isFinite(overrideStage) && overrideStage >= 1) {
      const stageKey = this.getModeStageKey(targetMode);
      const normalMaxAllowed = Math.min(
        MAX_MINIGAME_STAGE,
        this.sim.getDisciplineStageInfo(targetMode).clearedStages + 1
      );
      const maxAllowed =
        this.sim.state.sandboxMode || this.sim.isHeadmasterPreview || safeDevJump
          ? MAX_MINIGAME_STAGE
          : normalMaxAllowed;
      const clampedStage = Math.min(maxAllowed, Math.floor(overrideStage));
      const isTemporaryDevJump =
        safeDevJump &&
        !this.sim.state.sandboxMode &&
        !this.sim.isHeadmasterPreview &&
        clampedStage > normalMaxAllowed;
      if (isTemporaryDevJump) {
        this.devJumpReturnStage = {
          mode: targetMode,
          stage: Math.min(normalMaxAllowed, this.sim.state.puzzleArcade[stageKey] ?? 1),
        };
      }
      if (clampedStage !== this.sim.state.puzzleArcade[stageKey]) {
        this.resetModeEngineInstance(targetMode, !isTemporaryDevJump);
      }
      this.sim.state.puzzleArcade[stageKey] = clampedStage;
    }
    this.ensureEngineForMode(targetMode, false);
    this.preloadRendererForMode(targetMode);
    this.lastSeenSosRescuedAt = this.sim.ensureNeighborSocial().playerMinigameSos?.rescuedAt ?? 0;

    const dlg = this.root.querySelector('#puzzleArcadeDialog') as HTMLDialogElement | null;
    if (!dlg) return;
    this.renderDOM();
    if (!dlg.open) {
      dlg.showModal();
    }
    this.sim.audio.setMinigameDucking?.(true);
    scrollActiveArcadeTabIntoView(
      this.root.querySelector('#puzzleArcadeDialogContent') as HTMLElement | null,
      false
    );
    if (!this.rescueContext && !this.devJumpReturnStage) {
      this.persistModeSession(targetMode, true);
      this.persistActiveModalResumeMarker();
    } else {
      this.clearActiveModalResumeMarker();
    }
    this.startLoop();
    this.onParentRefresh();
  }

  public openRescue(ctx: MinigameRescueContext): void {
    if (ctx.kind === 'match3') return;
    const check = this.sim.canRescueNeighborMinigame(ctx.neighborId);
    if (!check.ok) {
      this.showToast(check.reason ?? 'Không thể giải cứu màn này lúc này!', '🦉');
      return;
    }
    this.bonusBridge.deactivate();
    this.clearActiveModalResumeMarker();
    this.rescueContext = { ...ctx };
    this.rescueVictoryOutcome = null;
    this.mode = ctx.kind;
    this.resetInteractionState();
    this.ensureEngineForMode(ctx.kind, true);
    this.preloadRendererForMode(ctx.kind);

    const dlg = this.root.querySelector('#puzzleArcadeDialog') as HTMLDialogElement | null;
    if (!dlg) return;
    this.renderDOM();
    if (!dlg.open) {
      dlg.showModal();
    }
    this.sim.audio.setMinigameDucking?.(true);
    this.startLoop();
    this.onParentRefresh();
  }

  public switchBonusGame(gameId: BonusArcadeGameId): void {
    if (this.rescueContext) return;
    if (this.activeBonusGame === gameId) return;

    if (!this.activeBonusGame) {
      if (
        (this.minesWinRevealTimer > 0 ||
          this.fishWinRevealTimer > 0 ||
          this.onetWinRevealTimer > 0 ||
          this.jigsawWinRevealTimer > 0 ||
          (this.mode === 'caro' && this.minesEngine?.status === 'won') ||
          (this.mode === 'chess' && this.fishEngine?.status === 'won') ||
          (this.mode === 'blocks' && this.onetEngine?.status === 'won') ||
          (this.mode === 'jigsaw' && this.jigsawEngine?.status === 'won')) &&
        !this.victoryClaimed
      ) {
        this.minesWinRevealTimer = 0;
        this.fishWinRevealTimer = 0;
        this.onetWinRevealTimer = 0;
        this.jigsawWinRevealTimer = 0;
        this.checkAndClaimVictory();
      }
      if (!this.rescueContext && !this.devJumpReturnStage) {
        this.persistModeSession(this.mode, false);
      }
      this.restoreDevJumpStageIfAny(false);
      this.stopLoop();
      sharedMinigameViewport.unbindStageInteractions('arcade');
    }

    this.bonusBridge.activate(gameId);
    this.clearActiveModalResumeMarker();
    this.sim.saveToStorage();
    this.sim.audio.playClick();
    this.renderDOM();
    scrollActiveArcadeTabIntoView(
      this.root.querySelector('#puzzleArcadeDialogContent') as HTMLElement | null,
      true
    );
    this.onParentRefresh();
  }

  public switchMode(nextMode: PuzzleArcadeMode): void {
    if (this.rescueContext) return;
    const wasBonusGame = this.activeBonusGame !== null;
    if (wasBonusGame) {
      this.bonusBridge.deactivate();
    } else {
      if (
        (this.minesWinRevealTimer > 0 ||
          this.fishWinRevealTimer > 0 ||
          this.onetWinRevealTimer > 0 ||
          this.jigsawWinRevealTimer > 0 ||
          (this.mode === 'caro' && this.minesEngine?.status === 'won') ||
          (this.mode === 'chess' && this.fishEngine?.status === 'won') ||
          (this.mode === 'blocks' && this.onetEngine?.status === 'won') ||
          (this.mode === 'jigsaw' && this.jigsawEngine?.status === 'won')) &&
        !this.victoryClaimed
      ) {
        this.minesWinRevealTimer = 0;
        this.fishWinRevealTimer = 0;
        this.onetWinRevealTimer = 0;
        this.jigsawWinRevealTimer = 0;
        this.checkAndClaimVictory();
      }
      if (!this.rescueContext && !this.devJumpReturnStage) {
        this.persistModeSession(this.mode, false);
      }
      this.restoreDevJumpStageIfAny(false);
    }
    this.mode = nextMode;
    this.sim.state.puzzleArcade.activeMode = nextMode;
    this.sim.setLastPlayedMinigame(nextMode);
    this.resetInteractionState();
    this.ensureEngineForMode(nextMode, false);
    this.preloadRendererForMode(nextMode);
    if (!this.rescueContext) {
      this.persistModeSession(nextMode, false);
      this.persistActiveModalResumeMarker();
    } else {
      this.clearActiveModalResumeMarker();
    }
    this.sim.saveToStorage();
    this.renderDOM();
    scrollActiveArcadeTabIntoView(
      this.root.querySelector('#puzzleArcadeDialogContent') as HTMLElement | null,
      true
    );
    if (wasBonusGame || !this.rafId) {
      this.startLoop();
    }
    this.onParentRefresh();
  }

  private resetInteractionState(): void {
    this.cancelMinesLongPress();
    this.minesLongPressTriggered = false;
    this.cleanupJigsawTrayDrag();
    this.activePointerId = null;
    this.onetHoverCell = null;
    this.onetCursorCell = null;
    this.onetBlockedFlash = null;
    this.onetBeams = [];
    this.onetSlideAnims.clear();
    this.onetWinRevealTimer = 0;
    this.onetAutoSaveAccumSec = 0;
    this.jigsawAutoSaveAccumSec = 0;
    this.jigsawWinRevealTimer = 0;
    this.jigsawTrayPage = 0;
    this.jigsawTrayScrollLeft = 0;
    this.jigsawFilterScrollLeft = 0;
    this.jigsawStylePopoverOpen = false;
    this.jigsawDragBoardPiece = null;
    this.jigsawActiveBoardPiece = null;
    this.sudokuHoverCell = null;
    this.sudokuHoverPadDigit = null;
    this.sudokuHoverAction = null;
    this.minesHoverCell = null;
    this.minesWinRevealTimer = 0;
    this.minesFireworkTimer = 0;
    this.minesAutoSaveAccumSec = 0;
    this.minesModeFlashTimer = 0;
    this.fishWinRevealTimer = 0;
    this.fishAutoSaveAccumSec = 0;
    this.fishShakeTimer = 0;
    this.fishShakeAmp = 0;
    getLoadedFishRenderer()?.resetFishSceneFx(this.fishEngine);
    this.hitStopTimer = 0;
    this.inspectingTurningPoint = false;
    this.particles = [];
  }

  private getActiveTurningPointReview(): TurningPointReview | null {
    if (this.mode === 'caro' && this.minesEngine) {
      return this.minesEngine.getTurningPointReview();
    }
    if (this.mode === 'chess' && this.fishEngine) {
      return this.fishEngine.getTurningPointReview();
    }
    if (this.mode === 'blocks' && this.onetEngine) {
      return this.onetEngine.getTurningPointReview();
    }
    if (this.mode === 'jigsaw' && this.jigsawEngine) {
      return this.jigsawEngine.getTurningPointReview();
    }
    return null;
  }

  // HPVN: a won jigsaw shows only its data line «9/9 mảnh · viền 1:43»; the loss strip keeps move + advice
  private renderTurningPointCardHtml(rev: TurningPointReview, won = false): string {
    const dataOnly = won && rev.mode === 'jigsaw';
    const isOptimalMove = rev.playedCoordVi.trim() === rev.recommendedCoordVi.trim();
    return `
      <div class="pa-review-card">
        <div class="pa-review-head">
          ${
            rev.highlightCells.length > 0 && !won && rev.mode !== 'caro' // Minesweeper already reveals all mines on the visible board
              ? `<button id="btnPaToggleReviewInspect" type="button" class="pa-mini-pill ${this.inspectingTurningPoint ? 'active' : ''}">${
                  this.inspectingTurningPoint ? 'Ẩn' : 'Soi bàn'
                }</button>`
              : ''
          }
        </div>
        <div class="pa-review-pills">
          ${
            !dataOnly && isOptimalMove
              ? `<span class="pa-review-pill best">Nước ${rev.plyNumber} · chuẩn: ${escapeHtml(rev.recommendedCoordVi)}</span>`
              : `<span class="pa-review-pill">${dataOnly ? '' : `Nước ${rev.plyNumber} · `}${escapeHtml(rev.playedCoordVi)}</span>
          ${dataOnly ? '' : `<span class="pa-review-pill best">${rev.mode === 'chess' || (won && rev.mode === 'caro') ? escapeHtml(rev.recommendedCoordVi) : `Nên: ${escapeHtml(rev.recommendedCoordVi)}`}</span>`}`
          }
        </div>
      </div>
    `;
  }

  private isActiveEngineWon(): boolean {
    if (this.mode === 'sudoku') return this.sudokuEngine?.status === 'won';
    if (this.mode === 'caro') return this.minesEngine?.status === 'won';
    if (this.mode === 'chess') return this.fishEngine?.status === 'won';
    if (this.mode === 'jigsaw') return this.jigsawEngine?.status === 'won';
    return this.onetEngine?.status === 'won';
  }

  private getActiveEngineStage(): number {
    if (this.rescueContext && this.rescueContext.kind === this.mode) {
      return this.rescueContext.stage;
    }
    const pa = this.sim.state.puzzleArcade;
    if (this.mode === 'sudoku') return this.sudokuEngine?.stage ?? pa.sudokuStage ?? 1;
    if (this.mode === 'caro') return this.minesEngine?.stage ?? pa.caroStage ?? 1;
    if (this.mode === 'chess') return this.fishEngine?.stage ?? pa.chessStage ?? 1;
    if (this.mode === 'jigsaw') return this.jigsawEngine?.stage ?? pa.jigsawStage ?? 1;
    return this.onetEngine?.stage ?? pa.blockStage ?? 1;
  }

  private persistActiveModalResumeMarker(): void {
    if (this.rescueContext || this.victoryClaimed) return;
    // HPVN: the marker rides in the farm save (no browser storage in the frame), so F5 reopens this run
    this.sim.state.activeMinigameResume = {
        dialog: 'puzzleArcade',
        mode: this.mode,
        stage: this.getActiveEngineStage(),
      savedAt: Date.now(),
    };
  }


  private clearActiveModalResumeMarker(): void {
    delete this.sim.state.activeMinigameResume;
  }


  private persistSudokuSession(saveToDisk = true): void {
    this.persistModeSession('sudoku', saveToDisk);
  }

  private persistModeSession(mode: PuzzleArcadeMode, saveToDisk = true): void {
    persistArcadeModeSession(this.getSessionHost(), mode, saveToDisk);
  }
  private flushArcadeAndModalBeforeHide(): void {
    if (
      (this.minesWinRevealTimer > 0 ||
        this.fishWinRevealTimer > 0 ||
        this.onetWinRevealTimer > 0 ||
        this.jigsawWinRevealTimer > 0 ||
        (this.mode === 'caro' && this.minesEngine?.status === 'won') ||
        (this.mode === 'chess' && this.fishEngine?.status === 'won') ||
        (this.mode === 'blocks' && this.onetEngine?.status === 'won') ||
        (this.mode === 'jigsaw' && this.jigsawEngine?.status === 'won')) &&
      !this.victoryClaimed
    ) {
      this.minesWinRevealTimer = 0;
      this.fishWinRevealTimer = 0;
      this.onetWinRevealTimer = 0;
      this.jigsawWinRevealTimer = 0;
      this.checkAndClaimVictory();
    }
    if (!this.rescueContext && !this.devJumpReturnStage) {
      this.persistModeSession(this.mode, true);
    }
    const openDlg = this.root.querySelector('#puzzleArcadeDialog') as HTMLDialogElement | null;
    if (openDlg?.open && !this.rescueContext && !this.devJumpReturnStage && !this.victoryClaimed) {
      this.persistActiveModalResumeMarker();
    }
  }

  private getSessionHost(): ArcadeSessionHost {
    const self = this;
    return {
      get sim() { return self.sim; },
      get mode() { return self.mode; },
      get rescueContext() { return self.rescueContext; },
      get devJumpReturnStage() { return self.devJumpReturnStage; },
      get victoryClaimed() { return self.victoryClaimed; },
      set victoryClaimed(v) { self.victoryClaimed = v; },
      get victorySummary() { return self.victorySummary; },
      set victorySummary(v) { self.victorySummary = v as ArcadeVictorySummaryData | null; },
      get rescueVictoryOutcome() { return self.rescueVictoryOutcome; },
      set rescueVictoryOutcome(v) { self.rescueVictoryOutcome = v as ArcadeRescueOutcomeData | null; },
      get companionCharge() { return self.companionCharge; },
      set companionCharge(v) { self.companionCharge = v; },
      get snackPieUsedThisAttempt() { return self.snackPieUsedThisAttempt; },
      set snackPieUsedThisAttempt(v) { self.snackPieUsedThisAttempt = v; },
      get lossStreakResetForStage() { return self.lossStreakResetForStage; },
      set lossStreakResetForStage(v) { self.lossStreakResetForStage = v; },
      get sudokuAutoSaveAccumSec() { return self.sudokuAutoSaveAccumSec; },
      set sudokuAutoSaveAccumSec(v) { self.sudokuAutoSaveAccumSec = v; },
      get fishAutoSaveAccumSec() { return self.fishAutoSaveAccumSec; },
      set fishAutoSaveAccumSec(v) { self.fishAutoSaveAccumSec = v; },
      get sudokuEngine() { return self.sudokuEngine; },
      set sudokuEngine(v) { self.sudokuEngine = v; },
      get minesEngine() { return self.minesEngine; },
      set minesEngine(v) { self.minesEngine = v; },
      get fishEngine() { return self.fishEngine; },
      set fishEngine(v) { self.fishEngine = v; },
      get onetEngine() { return self.onetEngine; },
      set onetEngine(v) { self.onetEngine = v; },
      get jigsawEngine() { return self.jigsawEngine; },
      set jigsawEngine(v) { self.jigsawEngine = v; },
      get jigsawBakeCache() { return self.jigsawBakeCache; },
      set jigsawBakeCache(v) { self.jigsawBakeCache = v; },
      get jigsawTrayPage() { return self.jigsawTrayPage; },
      set jigsawTrayPage(v) { self.jigsawTrayPage = v; },
      get jigsawTrayScrollLeft() { return self.jigsawTrayScrollLeft; },
      set jigsawTrayScrollLeft(v) { self.jigsawTrayScrollLeft = v; },
      get jigsawFilterScrollLeft() { return self.jigsawFilterScrollLeft; },
      set jigsawFilterScrollLeft(v) { self.jigsawFilterScrollLeft = v; },
      get jigsawTrayCollapsed() { return self.jigsawTrayCollapsed; },
      set jigsawTrayCollapsed(v) { self.jigsawTrayCollapsed = v; },
      getVirtualCanvasSize: () => self.getVirtualCanvasSize(),
      syncFishEngineArena: (w, h) => self.syncFishEngineArena(w, h),
      ensureRestoredPopRecorder: (gid, stg, prior) => self.ensureRestoredPopRecorder(gid, stg, prior),
      resetStageSynergySession: () => self.resetStageSynergySession(),
    };
  }

  private ensureEngineForMode(mode: PuzzleArcadeMode, forceRestart: boolean): void {
    ensureArcadeEngineForMode(this.getSessionHost(), mode, forceRestart);
  }
  private ensureRestoredPopRecorder(
    gameId: ProofOfPlayGameId,
    stage: number,
    priorMoves: number
  ): void {
    let rec = this.popRecorders.get(gameId);
    if (!rec || rec.stage !== stage) {
      rec = new ProofOfPlayRecorder(gameId, stage);
      const seedCount = Math.max(0, Math.min(4, Math.floor(priorMoves)));
      for (let i = 0; i < seedCount; i++) {
        this.popActionSeq = (this.popActionSeq + 1) & 0xffff;
        rec.recordMove(((this.popActionSeq * 131) ^ (i + 1) ^ stage) & 0xffff);
      }
      this.popRecorders.set(gameId, rec);
    }
  }

  private resetStageSynergySession(): void {
    this.companionCharge = 0;
    this.snackPieUsedThisAttempt = false;
    this.lossStreakResetForStage = false;
    if (isProofOfPlayGameId(this.mode)) {
      const stg =
        this.mode === 'sudoku'
          ? (this.sudokuEngine?.stage ?? 1)
          : this.mode === 'caro'
            ? (this.minesEngine?.stage ?? 1)
            : this.mode === 'chess'
              ? (this.fishEngine?.stage ?? 1)
              : this.mode === 'blocks'
                ? (this.onetEngine?.stage ?? 1)
                : (this.jigsawEngine?.stage ?? 1);
      this.popRecorders.set(this.mode, new ProofOfPlayRecorder(this.mode, stg));
    }
  }

  private bumpCompanionCharge(actionHint = 0): void {
    const comp = this.sim.getActiveMinigameCompanion();
    this.companionCharge = Math.min(comp.chargeEveryMoves, this.companionCharge + 1);
    if (isProofOfPlayGameId(this.mode)) {
      let rec = this.popRecorders.get(this.mode);
      const stg =
        this.mode === 'sudoku'
          ? (this.sudokuEngine?.stage ?? 1)
          : this.mode === 'caro'
            ? (this.minesEngine?.stage ?? 1)
            : this.mode === 'chess'
              ? (this.fishEngine?.stage ?? 1)
              : this.mode === 'blocks'
                ? (this.onetEngine?.stage ?? 1)
                : (this.jigsawEngine?.stage ?? 1);
      if (!rec || rec.stage !== stg) {
        rec = new ProofOfPlayRecorder(this.mode, stg);
        this.popRecorders.set(this.mode, rec);
      }
      this.popActionSeq = (this.popActionSeq + 1) & 0xffff;
      rec.recordMove(((this.popActionSeq * 131) ^ (actionHint & 0xffff) ^ stg) & 0xffff);
      if (this.mode === 'jigsaw') {
        const dlg = this.root.querySelector('#puzzleArcadeDialog') as HTMLElement | null;
        if (dlg) {
          if (!this.gpuFx) {
            this.gpuFx = new MinigameGpuFxBatcher(dlg);
          }
          const boardEl = dlg.querySelector('#paBoardCanvas') as HTMLElement | null;
          const rect = boardEl?.getBoundingClientRect();
          const cx = rect ? rect.left + rect.width * 0.5 : (window.innerWidth || 800) * 0.5;
          const cy = rect ? rect.top + rect.height * 0.5 : (window.innerHeight || 600) * 0.5;
          this.gpuFx.spawnStarburst(cx, cy, 24, 0, 0.95);
        }
      }
    }
  }

  private sealValidProofOfPlay(
    gameId: ProofOfPlayGameId,
    sessionScore: number
  ) {
    const rec = this.popRecorders.get(gameId);
    if (!rec || rec.recordedMoves < 1) return undefined;
    const sealed = rec.seal(sessionScore);
    return verifyProofOfPlayEnvelope(sealed, { expectedGameId: gameId }).ok ? sealed : undefined;
  }

  private checkAndClaimVictory(): void {
    if (this.victoryClaimed) return;
    const isWon =
      (this.mode === 'sudoku' && this.sudokuEngine?.status === 'won') ||
      (this.mode === 'caro' && this.minesEngine?.status === 'won') ||
      (this.mode === 'chess' && this.fishEngine?.status === 'won') ||
      (this.mode === 'blocks' && this.onetEngine?.status === 'won') ||
      (this.mode === 'jigsaw' && this.jigsawEngine?.status === 'won');
    if (!isWon) return;

    if (this.rescueContext && this.rescueContext.kind === this.mode) {
      if (this.getActiveEngineStage() !== this.rescueContext.stage) return;
      this.victoryClaimed = true;
      const out = this.sim.completeNeighborMinigameRescue(this.rescueContext);
      this.rescueVictoryOutcome = {
        tokensEarned: out.tokensEarned,
        goldEarned: out.goldEarned,
        xpEarned: out.xpEarned,
        buildReduction: out.buildReduction,
      };
      this.spawnCelebrationConfetti();
      this.onParentRefresh();
      this.renderDOM();
      return;
    }

    const expectedStage = this.sim.getDisciplineStageInfo(this.mode).currentStage;

    if (this.mode === 'sudoku' && this.sudokuEngine?.status === 'won') {
      if (this.sudokuEngine.stage !== expectedStage) return;
      this.victoryClaimed = true;
      this.sim.state.puzzleArcade.sudokuSession = null;
      this.clearActiveModalResumeMarker();
      const sudokuScore = Math.max(
        1200,
        2800 - this.sudokuEngine.mistakesCount * 220
      );
      this.victorySummary = this.sim.completePuzzleArcadeVictory(
        'sudoku',
        this.sudokuEngine.reward,
        {
          sessionScore: sudokuScore,
          efficiency: this.sudokuEngine.mistakesCount,
          proofOfPlay: this.sealValidProofOfPlay('sudoku', sudokuScore),
          completedStage: this.sudokuEngine.stage,
          skipPlayCount: this.lossStreakResetForStage,
        }
      );
      this.spawnCelebrationConfetti();
      this.onParentRefresh();
      this.renderDOM();
    } else if (this.mode === 'caro' && this.minesEngine?.status === 'won') {
      if (this.minesEngine.stage !== expectedStage) return;
      this.victoryClaimed = true;
      this.sim.state.puzzleArcade.minesSession = null;
      this.clearActiveModalResumeMarker();
      const minesScore = Math.max(
        1200,
        2600 + this.minesEngine.totalMines * 25 - this.minesEngine.movesCount * 4
      );
      this.victorySummary = this.sim.completePuzzleArcadeVictory('caro', this.minesEngine.reward, {
        sessionScore: minesScore,
        efficiency: Math.max(1, this.minesEngine.movesCount),
        proofOfPlay: this.sealValidProofOfPlay('caro', minesScore),
        completedStage: this.minesEngine.stage,
        skipPlayCount: this.lossStreakResetForStage,
      });
      this.spawnCelebrationConfetti();
      this.onParentRefresh();
      this.renderDOM();
    } else if (this.mode === 'chess' && this.fishEngine?.status === 'won') {
      if (this.fishEngine.stage !== expectedStage) return;
      this.victoryClaimed = true;
      this.sim.state.puzzleArcade.fishingSession = null;
      this.clearActiveModalResumeMarker();
      const fishScore = Math.max(1200, this.fishEngine.score);
      this.victorySummary = this.sim.completePuzzleArcadeVictory('chess', this.fishEngine.reward, {
        sessionScore: fishScore,
        efficiency: Math.max(1, this.fishEngine.maxCombo),
        proofOfPlay: this.sealValidProofOfPlay('chess', fishScore),
        completedStage: this.fishEngine.stage,
        skipPlayCount: this.lossStreakResetForStage,
      });
      this.spawnCelebrationConfetti();
      this.onParentRefresh();
      this.renderDOM();
    } else if (this.mode === 'blocks' && this.onetEngine?.status === 'won') {
      if (this.onetEngine.stage !== expectedStage) return;
      this.victoryClaimed = true;
      this.sim.state.puzzleArcade.onetSession = null;
      this.clearActiveModalResumeMarker();
      const onetScore = Math.max(1200, this.onetEngine.score);
      this.victorySummary = this.sim.completePuzzleArcadeVictory(
        'blocks',
        this.onetEngine.reward,
        {
          sessionScore: onetScore,
          efficiency: Math.max(1, this.onetEngine.maxCombo),
          proofOfPlay: this.sealValidProofOfPlay('blocks', onetScore),
          completedStage: this.onetEngine.stage,
          skipPlayCount: this.lossStreakResetForStage,
        }
      );
      this.spawnCelebrationConfetti();
      this.onParentRefresh();
      this.renderDOM();
    } else if (this.mode === 'jigsaw' && this.jigsawEngine?.status === 'won') {
      if (this.jigsawEngine.stage !== expectedStage) return;
      this.victoryClaimed = true;
      this.cleanupJigsawTrayDrag();
      this.sim.state.puzzleArcade.jigsawSession = null;
      this.clearActiveModalResumeMarker();
      const jigsawScore = Math.max(1200, this.jigsawEngine.score);
      this.victorySummary = this.sim.completePuzzleArcadeVictory(
        'jigsaw',
        this.jigsawEngine.reward,
        {
          sessionScore: jigsawScore,
          efficiency: Math.max(1, this.jigsawEngine.maxCombo),
          proofOfPlay: this.sealValidProofOfPlay('jigsaw', jigsawScore),
          completedStage: this.jigsawEngine.stage,
          skipPlayCount: this.lossStreakResetForStage,
        }
      );
      this.spawnCelebrationConfetti();
      this.onParentRefresh();
      this.renderDOM();
    }
  }

  private spawnBurst(vx: number, vy: number, color: string, count = 16): void {
    spawnArcadeBurst(this.particles, vx, vy, color, count);
  }

  private spawnStoneShatter(vx: number, vy: number, enemyWasBlack: boolean): void {
    spawnArcadeStoneShatter(this.particles, vx, vy, enemyWasBlack);
  }

  private spawnWeasleyFireworks(centerX = 224, centerY = 198, bursts = 3): void {
    spawnArcadeWeasleyFireworks(this.particles, centerX, centerY, bursts);
  }

  private spawnCelebrationConfetti(): void {
    spawnArcadeCelebrationConfetti(this.particles);
  }

  private getDomViewHost(): ArcadeDomViewHost {
    const self = this;
    return {
      get root() { return self.root; },
      get sim() { return self.sim; },
      get mode() { return self.mode; },
      get activeBonusGame() { return self.activeBonusGame; },
      get bonusBridge() { return self.bonusBridge; },
      get sudokuEngine() { return self.sudokuEngine; },
      get minesEngine() { return self.minesEngine; },
      get fishEngine() { return self.fishEngine; },
      get onetEngine() { return self.onetEngine; },
      get jigsawEngine() { return self.jigsawEngine; },
      get rescueContext() { return self.rescueContext; },
      get rescueVictoryOutcome() { return self.rescueVictoryOutcome; },
      get victorySummary() { return self.victorySummary; },
      get victoryClaimed() { return self.victoryClaimed; },
      get snackPieUsedThisAttempt() { return self.snackPieUsedThisAttempt; },
      get inspectingTurningPoint() { return self.inspectingTurningPoint; },
      get jigsawStylePopoverOpen() { return self.jigsawStylePopoverOpen; },
      unscoredDisciplineBadge: PUZZLE_ARCADE_UNSCORED_BADGE,
      get lossStreakResetForStage() { return self.lossStreakResetForStage; },
      set lossStreakResetForStage(v) { self.lossStreakResetForStage = v; },
      get canvas() { return self.canvas; },
      set canvas(v) { self.canvas = v; },
      isYuleSkinActive: () => self.isYuleSkinActive(),
      ensureYuleArcadeAssetsLoaded: () => self.ensureYuleArcadeAssetsLoaded(),
      isMobileBoardLayout: () => self.isMobileBoardLayout(),
      getActiveEngineStage: () => self.getActiveEngineStage(),
      getActiveTurningPointReview: () => self.getActiveTurningPointReview(),
      renderTurningPointCardHtml: (rev, won) => self.renderTurningPointCardHtml(rev, won),
      computeOnetBoardMetrics: (engine) => self.computeOnetBoardMetrics(engine),
      getVirtualCanvasSize: () => self.getVirtualCanvasSize(),
      cleanupJigsawTrayDrag: () => self.cleanupJigsawTrayDrag(),
      captureJigsawTrayScrollState: () => self.captureJigsawTrayScrollState(),
      bindDOMControls: (box) => self.bindDOMControls(box),
      mountCanvas: (box) => self.mountCanvas(box),
    };
  }

  private getDomBindingsHost(): ArcadeDomBindingsHost {
    const self = this;
    return {
      get root() { return self.root; },
      get sim() { return self.sim; },
      get mode() { return self.mode; },
      get activeBonusGame() { return self.activeBonusGame; },
      get bonusBridge() { return self.bonusBridge; },
      get sudokuEngine() { return self.sudokuEngine; },
      get minesEngine() { return self.minesEngine; },
      get fishEngine() { return self.fishEngine; },
      get onetEngine() { return self.onetEngine; },
      get jigsawEngine() { return self.jigsawEngine; },
      get rescueContext() { return self.rescueContext; },
      get victoryClaimed() { return self.victoryClaimed; },
      get onetSlideAnims() { return self.onetSlideAnims; },
      get forceImmediateRedraw() { return self.forceImmediateRedraw; },
      set forceImmediateRedraw(v) { self.forceImmediateRedraw = v; },
      get minesWinRevealTimer() { return self.minesWinRevealTimer; },
      set minesWinRevealTimer(v) { self.minesWinRevealTimer = v; },
      get minesModeFlashTimer() { return self.minesModeFlashTimer; },
      set minesModeFlashTimer(v) { self.minesModeFlashTimer = v; },
      get fishWinRevealTimer() { return self.fishWinRevealTimer; },
      set fishWinRevealTimer(v) { self.fishWinRevealTimer = v; },
      get onetWinRevealTimer() { return self.onetWinRevealTimer; },
      set onetWinRevealTimer(v) { self.onetWinRevealTimer = v; },
      get jigsawWinRevealTimer() { return self.jigsawWinRevealTimer; },
      set jigsawWinRevealTimer(v) { self.jigsawWinRevealTimer = v; },
      get jigsawTrayCollapsed() { return self.jigsawTrayCollapsed; },
      set jigsawTrayCollapsed(v) { self.jigsawTrayCollapsed = v; },
      get jigsawActiveBoardPiece() { return self.jigsawActiveBoardPiece; },
      set jigsawActiveBoardPiece(v) { self.jigsawActiveBoardPiece = v; },
      get jigsawStylePopoverOpen() { return self.jigsawStylePopoverOpen; },
      set jigsawStylePopoverOpen(v) { self.jigsawStylePopoverOpen = v; },
      get jigsawBakeCache() { return self.jigsawBakeCache; },
      set jigsawBakeCache(v) { self.jigsawBakeCache = v; },
      get snackPieUsedThisAttempt() { return self.snackPieUsedThisAttempt; },
      set snackPieUsedThisAttempt(v) { self.snackPieUsedThisAttempt = v; },
      get lastSeenSosRescuedAt() { return self.lastSeenSosRescuedAt; },
      set lastSeenSosRescuedAt(v) { self.lastSeenSosRescuedAt = v; },
      get inspectingTurningPoint() { return self.inspectingTurningPoint; },
      set inspectingTurningPoint(v) { self.inspectingTurningPoint = v; },
      onParentRefresh: () => self.onParentRefresh(),
      onSwitchToMatch3: () => self.onSwitchToMatch3(),
      onOpenLeaderboard: (m) => self.onOpenLeaderboard?.(m),
      showToast: (msg, icon) => self.showToast(msg, icon),
      switchMode: (m) => self.switchMode(m),
      switchBonusGame: (gid) => self.switchBonusGame(gid),
      ensureYuleArcadeAssetsLoaded: () => self.ensureYuleArcadeAssetsLoaded(),
      renderDOM: () => self.renderDOM(),
      updateLiveCountersOnly: () => self.updateLiveCountersOnly(),
      drawFrame: () => self.drawFrame(),
      triggerSudokuUndoAction: () => self.triggerSudokuUndoAction(),
      triggerSudokuClearAction: (fromBtn) => self.triggerSudokuClearAction(fromBtn),
      triggerSudokuHintAction: () => self.triggerSudokuHintAction(),
      persistSudokuSession: (save) => self.persistSudokuSession(save),
      persistModeSession: (m, save) => self.persistModeSession(m, save),
      bumpCompanionCharge: (hint) => self.bumpCompanionCharge(hint),
      computeMinesBoardMetrics: (engine) => self.computeMinesBoardMetrics(engine),
      computeJigsawBoardMetrics: (engine) => self.computeJigsawBoardMetrics(engine),
      getSudokuLayoutMetrics: () => self.getSudokuLayoutMetrics(),
      getVirtualCanvasSize: () => self.getVirtualCanvasSize(),
      spawnBurst: (vx, vy, color, count) => self.spawnBurst(vx, vy, color, count),
      spawnWeasleyFireworks: (cx, cy, bursts) => self.spawnWeasleyFireworks(cx, cy, bursts),
      resetInteractionState: () => self.resetInteractionState(),
      ensureEngineForMode: (m, force) => self.ensureEngineForMode(m, force),
      isActiveEngineWon: () => self.isActiveEngineWon(),
      getActiveEngineStage: () => self.getActiveEngineStage(),
      checkAndClaimVictory: () => self.checkAndClaimVictory(),
      drainOnetMatchVfx: (skip) => self.drainOnetMatchVfx(skip),
      renderJigsawTrayDockDOM: (preserve) => self.renderJigsawTrayDockDOM(preserve),
      syncJigsawStageAfterTrayResize: () => self.syncJigsawStageAfterTrayResize(),
    };
  }

  public renderDOM(): void {
    renderPuzzleArcadeDom(this.getDomViewHost());
  }

  private updateLiveCountersOnly(): void {
    updatePuzzleArcadeLiveCounters(this.getDomViewHost());
  }

  private bindDOMControls(box: HTMLElement): void {
    bindPuzzleArcadeDomControls(box, this.getDomBindingsHost());
  }
  private mountCanvas(box: HTMLElement): void {
    const cvs = box.querySelector('#paBoardCanvas') as HTMLCanvasElement | null;
    if (!cvs) return;
    this.canvas = cvs;
    this.observedCanvasCssW = 0;
    this.observedCanvasCssH = 0;
    this.forceImmediateRedraw = true;
    if (this.canvasResizeObserver) {
      this.canvasResizeObserver.disconnect();
      this.canvasResizeObserver = null;
    }
    if (
      typeof ResizeObserver !== 'undefined' &&
      typeof Element !== 'undefined' &&
      cvs instanceof Element
    ) {
      this.canvasResizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          if (entry.contentRect.width > 0 && entry.contentRect.height > 0) {
            this.observedCanvasCssW = entry.contentRect.width;
            this.observedCanvasCssH = entry.contentRect.height;
            this.forceImmediateRedraw = true;
          }
        }
      });
      this.canvasResizeObserver.observe(cvs);
    }

    const clientToVirtual = (clientX: number, clientY: number): { vx: number; vy: number } => {
      const rect = cvs.getBoundingClientRect();
      if (cvs.clientWidth > 0 && cvs.clientHeight > 0) {
        this.observedCanvasCssW = cvs.clientWidth;
        this.observedCanvasCssH = cvs.clientHeight;
      }
      const virt = this.getVirtualCanvasSize();
      const netRot = sharedMinigameViewport.getNetQuarterTurns(this.mode);
      const { lu, lv } = clientToLocalNormalized(clientX, clientY, rect, netRot);
      return { vx: lu * virt.w, vy: lv * virt.h };
    };

    const toVirtual = (ev: PointerEvent): { vx: number; vy: number } =>
      clientToVirtual(ev.clientX, ev.clientY);

    const panArea = box.querySelector('.mg-stage-pan-area') as HTMLElement | null;
    const shell = box.querySelector('.pa-canvas-shell') as HTMLElement | null;
    if (panArea && panArea.clientWidth > 24 && panArea.clientHeight > 24) {
      this.observedStageCssW = panArea.clientWidth;
      this.observedStageCssH = panArea.clientHeight;
    }
    sharedMinigameViewport.bindCanvasStageInteractions({
      gameId: this.mode,
      hostKey: 'arcade',
      rootScope: box,
      panAreaEl: panArea,
      canvasShellEl: shell,
      canvasEl: cvs,
      getBoardAspectRatio: (availW, availH) => {
        if (
          this.mode === 'caro' ||
          this.mode === 'chess' ||
          this.mode === 'blocks' ||
          this.mode === 'jigsaw'
        ) {
          return 0;
        }
        if (this.mode === 'sudoku') {
          const sm = this.getSudokuLayoutMetrics(availW, availH);
          return sm.virtW / sm.virtH;
        }
        return 1;
      },
      onStageResized: (availW, availH, boardW, boardH) => {
        this.observedStageCssW = availW;
        this.observedStageCssH = availH;
        this.observedCanvasCssW = boardW;
        this.observedCanvasCssH = boardH;
        this.forceImmediateRedraw = true;
      },
      canSingleFingerPanAt: (clientX, clientY) => {
        if (this.mode === 'jigsaw') {
          if (!this.jigsawEngine || this.jigsawEngine.status !== 'playing') return true;
          const { vx, vy } = clientToVirtual(clientX, clientY);
          const m = this.computeJigsawBoardMetrics(this.jigsawEngine);
          const { nx, ny } = this.virtualToJigsawNorm(vx, vy, m);
          const hitRad = this.getJigsawMinHitRadiusNorm(m);
          if (this.jigsawEngine.pickBoardPieceAtNorm(nx, ny, hitRad.rx, hitRad.ry) !== null) {
            return false;
          }
          if (
            this.jigsawEngine.selectedTrayPieceIdx !== null &&
            nx >= -0.05 &&
            nx <= 1.05 &&
            ny >= -0.05 &&
            ny <= 1.05
          ) {
            return false;
          }
          return true;
        }
        if (this.mode === 'chess' && this.fishEngine?.status === 'playing') {
          return false;
        }
        return true;
      },
      onTransformUpdated: () => {
        this.forceImmediateRedraw = true;
        this.drawFrame();
      },
      onOrientationToggled: () => {
        this.renderDOM();
        this.drawFrame();
      },
      onPlayClick: () => this.sim.audio.playClick(),
    });

    let pendingTouchTap = false;
    let lastRightFlagAt = 0;

    cvs.addEventListener('contextmenu', (ev) => {
      if (this.mode === 'caro' && this.minesEngine?.status === 'playing') {
        ev.preventDefault();
        if (performance.now() - lastRightFlagAt > 400) {
          const pos = toVirtual(ev as unknown as PointerEvent);
          const cell = this.getMinesCellAt(pos.vx, pos.vy);
          if (cell) {
            this.handleMinesFlagAt(cell.r, cell.c);
          }
        }
      }
    });

    cvs.addEventListener('pointerdown', (ev) => {
      if (
        (ev.button === 2 || (ev.pointerType === 'mouse' && ev.button === 0 && ev.ctrlKey)) &&
        this.mode === 'caro' &&
        this.minesEngine?.status === 'playing'
      ) {
        ev.preventDefault();
        lastRightFlagAt = performance.now();
        const pos = toVirtual(ev);
        const cell = this.getMinesCellAt(pos.vx, pos.vy);
        if (cell) this.handleMinesFlagAt(cell.r, cell.c);
        return;
      }
      if (ev.button !== 0 && ev.pointerType === 'mouse') return;
      if (this.victoryClaimed) return;
      if (ev.pointerType === 'touch' && sharedMinigameViewport.isPinchOrCooldownActive()) {
        return;
      }
      this.forceImmediateRedraw = true;
      const pos = toVirtual(ev);
      this.activePointerId = ev.pointerId;
      this.pointerDownPos = pos;
      this.pointerCurrPos = pos;
      this.hasDragged = false;
      this.minesLongPressTriggered = false;
      this.cancelMinesLongPress();
      if (this.mode === 'jigsaw') {
        try {
          cvs.setPointerCapture(ev.pointerId);
        } catch {
          // Ignore synthetic pointer events
        }
      }

      if (ev.pointerType === 'touch') {
        this.handlePointerHover(pos.vx, pos.vy);
        if (this.mode === 'chess' && this.fishEngine && this.fishEngine.status === 'playing') {
          pendingTouchTap = false;
          this.handlePointerDown(pos.vx, pos.vy);
          return;
        }
        if (this.mode === 'jigsaw' && this.jigsawEngine && this.jigsawEngine.status === 'playing') {
          const m = this.computeJigsawBoardMetrics(this.jigsawEngine);
          const { nx, ny } = this.virtualToJigsawNorm(pos.vx, pos.vy, m);
          const hitRad = this.getJigsawMinHitRadiusNorm(m);
          const hitPiece = this.jigsawEngine.pickBoardPieceAtNorm(nx, ny, hitRad.rx, hitRad.ry);
          if (hitPiece !== null) {
            pendingTouchTap = false;
            this.handlePointerDown(pos.vx, pos.vy);
            return;
          }
        }
        if (this.mode === 'caro' && this.minesEngine && this.minesEngine.status === 'playing') {
          const holdCell = this.getMinesCellAt(pos.vx, pos.vy);
          const holdGridCell = holdCell ? this.minesEngine.grid[holdCell.r]?.[holdCell.c] : null;
          if (holdCell && holdGridCell && !holdGridCell.revealed && !holdGridCell.defused) {
            this.minesLongPressTimer = setTimeout(() => {
              this.minesLongPressTimer = null;
              if (!this.hasDragged && this.mode === 'caro' && this.minesEngine?.status === 'playing') {
                this.minesLongPressTriggered = true;
                pendingTouchTap = false;
                this.handleMinesFlagAt(holdCell.r, holdCell.c);
                try {
                  globalThis.navigator?.vibrate?.(14);
                } catch {
                  // Ignore unsupported vibrate
                }
              }
            }, 310);
          }
        }
        pendingTouchTap = true;
        return;
      }

      pendingTouchTap = false;
      this.handlePointerDown(pos.vx, pos.vy);
      if (this.mode === 'chess' && ev.pointerType === 'mouse' && (ev.buttons & 1) === 0) {
        this.activePointerId = null;
        this.pointerDownPos = null;
      }
    });

    cvs.addEventListener('pointermove', (ev) => {
      this.forceImmediateRedraw = true;
      const pos = toVirtual(ev);
      this.pointerCurrPos = pos;
      if (
        this.activePointerId === ev.pointerId &&
        ev.pointerType === 'mouse' &&
        (ev.buttons & 1) === 0
      ) {
        this.activePointerId = null;
        this.pointerDownPos = null;
      }
      if (this.activePointerId === ev.pointerId && this.pointerDownPos) {
        if (Math.hypot(pos.vx - this.pointerDownPos.vx, pos.vy - this.pointerDownPos.vy) > 6) {
          this.hasDragged = true;
          this.cancelMinesLongPress();
        }
        this.handlePointerDrag(pos.vx, pos.vy);
      } else {
        this.handlePointerHover(pos.vx, pos.vy);
      }
    });

    const finishPointer = (ev: PointerEvent) => {
      if (this.activePointerId !== ev.pointerId) return;
      this.cancelMinesLongPress();
      this.forceImmediateRedraw = true;
      if (ev.type === 'pointercancel') {
        pendingTouchTap = false;
        this.jigsawDragBoardPiece = null;
        this.activePointerId = null;
        this.pointerDownPos = null;
        return;
      }
      const pos = toVirtual(ev);
      this.pointerCurrPos = pos;
      if (this.minesLongPressTriggered) {
        this.minesLongPressTriggered = false;
        pendingTouchTap = false;
      } else if (pendingTouchTap) {
        pendingTouchTap = false;
        if (!this.hasDragged && !sharedMinigameViewport.isPinchOrCooldownActive()) {
          this.handlePointerDown(pos.vx, pos.vy);
        }
      } else {
        this.handlePointerUp(pos.vx, pos.vy);
      }
      this.activePointerId = null;
      this.pointerDownPos = null;
    };

    cvs.addEventListener('pointerup', finishPointer);
    cvs.addEventListener('pointercancel', finishPointer);
    cvs.addEventListener('pointerleave', () => {
      this.cancelMinesLongPress();
      if (this.mode !== 'jigsaw') {
        this.activePointerId = null;
        this.pointerDownPos = null;
      }
      this.forceImmediateRedraw = true;
      this.sudokuHoverCell = null;
      this.sudokuHoverPadDigit = null;
      this.sudokuHoverAction = null;
      this.minesHoverCell = null;
      this.onetHoverCell = null;
    });

    if (this.mode === 'jigsaw') {
      this.renderJigsawTrayDockDOM();
    }
  }

  // ==========================================================================
  // POINTER HANDLERS FOR ALL PUZZLE MODES
  // ==========================================================================

  private getModeInputHost(): ArcadeModeInputHost {
    const self = this;
    return {
      get sim() { return self.sim; },
      get mode() { return self.mode; },
      get sudokuEngine() { return self.sudokuEngine; },
      get minesEngine() { return self.minesEngine; },
      get fishEngine() { return self.fishEngine; },
      get onetEngine() { return self.onetEngine; },
      get jigsawEngine() { return self.jigsawEngine; },
      get sudokuPadRects() { return self.sudokuPadRects; },
      get sudokuActionRects() { return self.sudokuActionRects; },
      get onetBeams() { return self.onetBeams; },
      get onetSlideAnims() { return self.onetSlideAnims; },
      get hasDragged() { return self.hasDragged; },
      get sudokuHoverCell() { return self.sudokuHoverCell; },
      set sudokuHoverCell(v) { self.sudokuHoverCell = v; },
      get sudokuHoverPadDigit() { return self.sudokuHoverPadDigit; },
      set sudokuHoverPadDigit(v) { self.sudokuHoverPadDigit = v; },
      get sudokuHoverAction() { return self.sudokuHoverAction; },
      set sudokuHoverAction(v) { self.sudokuHoverAction = v; },
      get minesHoverCell() { return self.minesHoverCell; },
      set minesHoverCell(v) { self.minesHoverCell = v; },
      get minesWinRevealTimer() { return self.minesWinRevealTimer; },
      set minesWinRevealTimer(v) { self.minesWinRevealTimer = v; },
      get minesFireworkTimer() { return self.minesFireworkTimer; },
      set minesFireworkTimer(v) { self.minesFireworkTimer = v; },
      get minesModeFlashTimer() { return self.minesModeFlashTimer; },
      set minesModeFlashTimer(v) { self.minesModeFlashTimer = v; },
      get fishWinRevealTimer() { return self.fishWinRevealTimer; },
      set fishWinRevealTimer(v) { self.fishWinRevealTimer = v; },
      get hitStopTimer() { return self.hitStopTimer; },
      set hitStopTimer(v) { self.hitStopTimer = v; },
      get activePointerId() { return self.activePointerId; },
      set activePointerId(v) { self.activePointerId = v; },
      get pointerDownPos() { return self.pointerDownPos; },
      set pointerDownPos(v) { self.pointerDownPos = v; },
      get lastFishAutoSfxAt() { return self.lastFishAutoSfxAt; },
      set lastFishAutoSfxAt(v) { self.lastFishAutoSfxAt = v; },
      get onetHoverCell() { return self.onetHoverCell; },
      set onetHoverCell(v) { self.onetHoverCell = v; },
      get onetCursorCell() { return self.onetCursorCell; },
      set onetCursorCell(v) { self.onetCursorCell = v; },
      get onetBlockedFlash() { return self.onetBlockedFlash; },
      set onetBlockedFlash(v) { self.onetBlockedFlash = v; },
      get onetWinRevealTimer() { return self.onetWinRevealTimer; },
      set onetWinRevealTimer(v) { self.onetWinRevealTimer = v; },
      get jigsawDragBoardPiece() { return self.jigsawDragBoardPiece; },
      set jigsawDragBoardPiece(v) { self.jigsawDragBoardPiece = v; },
      get jigsawActiveBoardPiece() { return self.jigsawActiveBoardPiece; },
      set jigsawActiveBoardPiece(v) { self.jigsawActiveBoardPiece = v; },
      get jigsawDragGrabOffsetNorm() { return self.jigsawDragGrabOffsetNorm; },
      set jigsawDragGrabOffsetNorm(v) { self.jigsawDragGrabOffsetNorm = v; },
      get forceImmediateRedraw() { return self.forceImmediateRedraw; },
      set forceImmediateRedraw(v) { self.forceImmediateRedraw = v; },
      showToast: (msg, icon) => self.showToast(msg, icon),
      renderDOM: () => self.renderDOM(),
      updateLiveCountersOnly: () => self.updateLiveCountersOnly(),
      persistSudokuSession: (save) => self.persistSudokuSession(save),
      persistModeSession: (m, save) => self.persistModeSession(m, save),
      checkAndClaimVictory: () => self.checkAndClaimVictory(),
      bumpCompanionCharge: (hint) => self.bumpCompanionCharge(hint),
      spawnBurst: (vx, vy, color, count) => self.spawnBurst(vx, vy, color, count),
      spawnWeasleyFireworks: (cx, cy, bursts) => self.spawnWeasleyFireworks(cx, cy, bursts),
      getSudokuLayoutMetrics: () => self.getSudokuLayoutMetrics(),
      computeMinesBoardMetrics: (e) => self.computeMinesBoardMetrics(e),
      getVirtualCanvasSize: () => self.getVirtualCanvasSize(),
      getFishViewportMetrics: (w, h) => self.getFishViewportMetrics(w, h),
      computeOnetBoardMetrics: (e) => self.computeOnetBoardMetrics(e),
      onetPointToPixel: (pt, e, m) => self.onetPointToPixel(pt, e, m),
      computeJigsawBoardMetrics: (e) => self.computeJigsawBoardMetrics(e),
      virtualToJigsawNorm: (vx, vy, m) => self.virtualToJigsawNorm(vx, vy, m),
      getJigsawMinHitRadiusNorm: (m) => self.getJigsawMinHitRadiusNorm(m),
      finalizeJigsawBoardClusterDrop: (idx) => self.finalizeJigsawBoardClusterDrop(idx),
      renderJigsawTrayDockDOM: (preserve) => self.renderJigsawTrayDockDOM(preserve),
    };
  }

  private triggerSudokuUndoAction(): void {
    triggerSudokuUndo(this.getModeInputHost());
  }

  private triggerSudokuHintAction(): void {
    triggerSudokuHint(this.getModeInputHost());
  }

  private applySudokuDigit(digit: number): void {
    applySudokuDigitInput(this.getModeInputHost(), digit);
  }

  private triggerSudokuClearAction(fromButton = false): void {
    triggerSudokuClear(this.getModeInputHost(), fromButton);
  }

  private getMinesCellAt(vx: number, vy: number): { r: number; c: number } | null {
    return getMinesCellAtPoint(this.getModeInputHost(), vx, vy);
  }

  private handleMinesFlagAt(r: number, c: number): void {
    handleMinesFlagCell(this.getModeInputHost(), r, c);
  }

  private handleMinesCellTap(r: number, c: number): void {
    handleMinesTapCell(this.getModeInputHost(), r, c);
  }

  private canvasToFishArena(vx: number, vy: number): { ax: number; ay: number } {
    return mapCanvasToFishArena(this.getModeInputHost(), vx, vy);
  }

  private fireFishShooterAtCanvas(
    vxOrAx: number,
    vyOrAy: number,
    alreadyArena = false,
    fromAutoFireHold = false
  ): void {
    fireFishShooterShot(this.getModeInputHost(), vxOrAx, vyOrAy, alreadyArena, fromAutoFireHold);
  }

  private handlePointerDown(vx: number, vy: number): void {
    handleArcadePointerDown(this.getModeInputHost(), vx, vy);
  }

  private handlePointerDrag(vx: number, vy: number): void {
    handleArcadePointerDrag(this.getModeInputHost(), vx, vy);
  }

  private handlePointerHover(vx: number, vy: number): void {
    handleArcadePointerHover(this.getModeInputHost(), vx, vy);
  }

  private handlePointerUp(vx: number, vy: number): void {
    handleArcadePointerUp(this.getModeInputHost(), vx, vy);
  }

  private computeOnetBoardMetrics(engine: CreatureOnetEngine): OnetBoardMetrics {
    return computeOnetBoardMetricsPure(engine, this.getVirtualCanvasSize(), this.isMobileBoardLayout());
  }

  private onetPointToPixel(
    pt: OnetPoint,
    _engine: CreatureOnetEngine,
    m: OnetBoardMetrics
  ): { x: number; y: number } {
    return onetPointToPixelPure(pt, m);
  }

  private handleOnetCellTap(r: number, c: number): void {
    handleOnetTapCell(this.getModeInputHost(), r, c);
  }

  private drainOnetMatchVfx(skipSlideAnims = false): void {
    drainOnetMatchVfxQueue(this.getModeInputHost(), skipSlideAnims);
  }

  // ==========================================================================
  // 60FPS ANIMATION & HIGH-DPI CANVAS RENDERING
  // ==========================================================================
  private hasActiveVisualAnimations(): boolean {
    const jigsawBaking =
      this.mode === 'jigsaw' &&
      Boolean(
        this.jigsawEngine &&
          (!this.jigsawBakeCache ||
            (!this.jigsawBakeCache.waitingOnExternalImage &&
              this.jigsawBakeCache.bakedPiecesCount < this.jigsawEngine.totalPieces))
      );
    return (
      jigsawBaking ||
      this.hitStopTimer > 0 ||
      this.activePointerId !== null ||
      this.jigsawDragBoardPiece !== null ||
      this.jigsawTrayDragState !== null ||
      this.jigsawWinRevealTimer > 0 ||
      this.minesWinRevealTimer > 0 ||
      this.minesModeFlashTimer > 0 ||
      this.fishWinRevealTimer > 0 ||
      this.fishShakeTimer > 0 ||
      (this.mode === 'chess' && this.fishEngine?.status === 'playing') ||
      this.onetWinRevealTimer > 0 ||
      this.onetBlockedFlash !== null ||
      this.onetBeams.length > 0 ||
      this.onetSlideAnims.size > 0 ||
      this.particles.length > 0
    );
  }

  private startLoop(): void {
    this.stopLoop();
    this.lastFrameTs = performance.now();
    this.forceImmediateRedraw = true;
    this.idleDrawAccumSec = 0;
    const step = (now: number) => {
      if (typeof document !== 'undefined' && document.hidden) {
        this.lastFrameTs = now;
        this.rafId = requestAnimationFrame(step);
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastFrameTs) / 1000));
      this.lastFrameTs = now;
      if (!this.rescueContext) {
        const curRescuedAt = this.sim.ensureNeighborSocial().playerMinigameSos?.rescuedAt ?? 0;
        if (curRescuedAt !== this.lastSeenSosRescuedAt) {
          this.lastSeenSosRescuedAt = curRescuedAt;
          this.renderDOM();
        }
      }
      const hadAnimsBefore = this.hasActiveVisualAnimations();
      this.tickAnimations(dt);
      const hasAnimsNow = this.hasActiveVisualAnimations();
      this.idleDrawAccumSec += dt;
      if (this.forceImmediateRedraw || hadAnimsBefore || hasAnimsNow || this.idleDrawAccumSec >= 0.125) {
        this.forceImmediateRedraw = false;
        this.idleDrawAccumSec = 0;
        this.drawFrame();
      }
      this.rafId = requestAnimationFrame(step);
    };
    this.rafId = requestAnimationFrame(step);
  }

  private stopLoop(): void {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
    if (this.canvasResizeObserver) {
      this.canvasResizeObserver.disconnect();
      this.canvasResizeObserver = null;
    }
  }

  private getTickerHost(): ArcadeTickerHost {
    const self = this;
    return {
      get root() { return self.root; },
      get sim() { return self.sim; },
      get mode() { return self.mode; },
      get victoryClaimed() { return self.victoryClaimed; },
      get rescueContext() { return self.rescueContext; },
      get sudokuEngine() { return self.sudokuEngine; },
      get minesEngine() { return self.minesEngine; },
      get fishEngine() { return self.fishEngine; },
      get onetEngine() { return self.onetEngine; },
      get jigsawEngine() { return self.jigsawEngine; },
      get activePointerId() { return self.activePointerId; },
      get pointerCurrPos() { return self.pointerCurrPos; },
      get particles() { return self.particles; },
      get onetBeams() { return self.onetBeams; },
      get onetSlideAnims() { return self.onetSlideAnims; },
      get hitStopTimer() { return self.hitStopTimer; },
      set hitStopTimer(v) { self.hitStopTimer = v; },
      get sudokuAutoSaveAccumSec() { return self.sudokuAutoSaveAccumSec; },
      set sudokuAutoSaveAccumSec(v) { self.sudokuAutoSaveAccumSec = v; },
      get onetWinRevealTimer() { return self.onetWinRevealTimer; },
      set onetWinRevealTimer(v) { self.onetWinRevealTimer = v; },
      get onetAutoSaveAccumSec() { return self.onetAutoSaveAccumSec; },
      set onetAutoSaveAccumSec(v) { self.onetAutoSaveAccumSec = v; },
      get jigsawWinRevealTimer() { return self.jigsawWinRevealTimer; },
      set jigsawWinRevealTimer(v) { self.jigsawWinRevealTimer = v; },
      get jigsawAutoSaveAccumSec() { return self.jigsawAutoSaveAccumSec; },
      set jigsawAutoSaveAccumSec(v) { self.jigsawAutoSaveAccumSec = v; },
      get minesWinRevealTimer() { return self.minesWinRevealTimer; },
      set minesWinRevealTimer(v) { self.minesWinRevealTimer = v; },
      get minesFireworkTimer() { return self.minesFireworkTimer; },
      set minesFireworkTimer(v) { self.minesFireworkTimer = v; },
      get minesAutoSaveAccumSec() { return self.minesAutoSaveAccumSec; },
      set minesAutoSaveAccumSec(v) { self.minesAutoSaveAccumSec = v; },
      get minesModeFlashTimer() { return self.minesModeFlashTimer; },
      set minesModeFlashTimer(v) { self.minesModeFlashTimer = v; },
      get fishWinRevealTimer() { return self.fishWinRevealTimer; },
      set fishWinRevealTimer(v) { self.fishWinRevealTimer = v; },
      get fishAutoSaveAccumSec() { return self.fishAutoSaveAccumSec; },
      set fishAutoSaveAccumSec(v) { self.fishAutoSaveAccumSec = v; },
      get fishShakeTimer() { return self.fishShakeTimer; },
      set fishShakeTimer(v) { self.fishShakeTimer = v; },
      get fishShakeAmp() { return self.fishShakeAmp; },
      set fishShakeAmp(v) { self.fishShakeAmp = v; },
      get onetBlockedFlash() { return self.onetBlockedFlash; },
      set onetBlockedFlash(v) { self.onetBlockedFlash = v; },
      get forceImmediateRedraw() { return self.forceImmediateRedraw; },
      set forceImmediateRedraw(v) { self.forceImmediateRedraw = v; },
      persistSudokuSession: (save) => self.persistSudokuSession(save),
      persistModeSession: (m, save) => self.persistModeSession(m, save),
      persistActiveModalResumeMarker: () => self.persistActiveModalResumeMarker(),
      checkAndClaimVictory: () => self.checkAndClaimVictory(),
      showToast: (msg, icon) => self.showToast(msg, icon),
      renderDOM: () => self.renderDOM(),
      updateLiveCountersOnly: () => self.updateLiveCountersOnly(),
      cleanupJigsawTrayDrag: () => self.cleanupJigsawTrayDrag(),
      getVirtualCanvasSize: () => self.getVirtualCanvasSize(),
      getFishViewportMetrics: (w, h) => self.getFishViewportMetrics(w, h),
      fireFishShooterAtCanvas: (x, y, arena, isAuto) => self.fireFishShooterAtCanvas(x, y, arena, isAuto),
      bumpCompanionCharge: (hint) => self.bumpCompanionCharge(hint),
      spawnBurst: (vx, vy, color, count) => self.spawnBurst(vx, vy, color, count),
      spawnWeasleyFireworks: (cx, cy, bursts) => self.spawnWeasleyFireworks(cx, cy, bursts),
    };
  }

  private tickAnimations(dt: number): void {
    tickArcadeAnimations(this.getTickerHost(), dt);
  }
  private drawFrame(): void {
    const cvs = this.canvas;
    if (!cvs) return;
    let cssW = this.observedCanvasCssW;
    let cssH = this.observedCanvasCssH;
    if (cssW < 10 || cssH < 10) {
      if (cvs.clientWidth >= 10 && cvs.clientHeight >= 10) {
        cssW = cvs.clientWidth;
        cssH = cvs.clientHeight;
        this.observedCanvasCssW = cssW;
        this.observedCanvasCssH = cssH;
      } else if (typeof cvs.getBoundingClientRect === 'function') {
        const rect = cvs.getBoundingClientRect();
        const netRot = sharedMinigameViewport.getNetQuarterTurns(this.mode);
        const z = Math.max(0.25, sharedMinigameViewport.getState(this.mode).zoom);
        cssW = (netRot % 2 === 1 ? rect.height : rect.width) / z;
        cssH = (netRot % 2 === 1 ? rect.width : rect.height) / z;
        if (cssW >= 10 && cssH >= 10) {
          this.observedCanvasCssW = cssW;
          this.observedCanvasCssH = cssH;
        }
      }
    }
    if (cssW < 10 || cssH < 10) return;

    const isTouch =
      typeof window !== 'undefined' &&
      ('ontouchstart' in window || (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0));
    const baseDpr = Math.min(
      isTouch ? 1.65 : 2.0,
      typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1
    );
    const maxDprZoom = this.mode === 'jigsaw' ? 3.2 : 2.4;
    const viewZoom = Math.max(
      1,
      Math.min(maxDprZoom, sharedMinigameViewport.getState(this.mode).zoom)
    );
    const effectiveBaseDpr = this.mode === 'chess' ? Math.min(1.5, baseDpr) : baseDpr;
    const maxCanvasDim = this.mode === 'chess' ? 1360 : isTouch ? 1560 : 1920;
    const dpr = Math.min(maxCanvasDim / Math.max(1, cssW, cssH), effectiveBaseDpr * viewZoom);
    const targetW = Math.round(cssW * dpr);
    const targetH = Math.round(cssH * dpr);
    if (cvs.width !== targetW || cvs.height !== targetH) {
      cvs.width = targetW;
      cvs.height = targetH;
    }

    const ctx = cvs.getContext('2d');
    if (!ctx) return;

    const virt = this.getVirtualCanvasSize();
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = this.mode === 'chess' ? 'medium' : 'high';
    ctx.scale(targetW / virt.w, targetH / virt.h);

    if (this.mode === 'chess' && this.fishShakeTimer > 0) {
      const now = performance.now();
      const decay = Math.min(1, this.fishShakeTimer / 0.2);
      const amp = this.fishShakeAmp * decay;
      ctx.translate(Math.sin(now * 0.095) * amp, Math.cos(now * 0.125) * amp * 0.72);
    }

    if (this.isYuleSkinActive()) {
      this.ensureYuleArcadeAssetsLoaded();
    }

    if (this.mode === 'chess') {
      this.drawFishShooterBackdrop(ctx, virt.w, virt.h);
    } else if (this.mode === 'sudoku') {
      this.drawClassicSudokuBackdrop(ctx, virt.w, virt.h);
    } else if (this.mode === 'caro') {
      this.drawHogwartsMinesBackdrop(ctx, virt.w, virt.h);
    } else if (this.mode === 'jigsaw') {
      this.drawParlorTabletopBackdrop(ctx, virt.w, virt.h);
    } else {
      this.drawUnicornSanctuaryBackdrop(ctx, virt.w, virt.h);
    }

    if (this.mode === 'sudoku' && this.sudokuEngine) {
      this.drawSudokuScene(ctx, this.sudokuEngine);
    } else if (this.mode === 'caro' && this.minesEngine) {
      this.drawMinesweeperScene(ctx, this.minesEngine);
    } else if (this.mode === 'chess' && this.fishEngine) {
      this.drawFishShooterScene(ctx, this.fishEngine);
    } else if (this.mode === 'blocks' && this.onetEngine) {
      this.drawCreatureOnetScene(ctx, this.onetEngine);
    } else if (this.mode === 'jigsaw' && this.jigsawEngine) {
      this.drawJigsawScene(ctx, this.jigsawEngine);
    }

    this.drawParticles(ctx);
    ctx.restore();
  }

  private getRenderHost(): PuzzleArcadeRenderHost {
    if (this.renderHost) return this.renderHost;
    const self = this;
    this.renderHost = {
      get root() { return self.root; },
      get canvas() { return self.canvas; },
      get mode() { return self.mode; },
      get fishEngine() { return self.fishEngine; },
      get jigsawEngine() { return self.jigsawEngine; },
      get victoryClaimed() { return self.victoryClaimed; },
      get inspectingTurningPoint() { return self.inspectingTurningPoint; },
      get particles() { return self.particles; },
      get onetHoverCell() { return self.onetHoverCell; },
      get onetCursorCell() { return self.onetCursorCell; },
      get onetBlockedFlash() { return self.onetBlockedFlash; },
      get onetBeams() { return self.onetBeams; },
      get onetSlideAnims() { return self.onetSlideAnims; },
      get sudokuHoverCell() { return self.sudokuHoverCell; },
      get sudokuHoverPadDigit() { return self.sudokuHoverPadDigit; },
      get sudokuPadRects() { return self.sudokuPadRects; },
      get sudokuActionRects() { return self.sudokuActionRects; },
      get minesHoverCell() { return self.minesHoverCell; },
      get minesModeFlashTimer() { return self.minesModeFlashTimer; },
      get chessPieceImages() { return self.assets.chessPieceImages; },
      get parlorBgImage() { return self.assets.parlorBgImage; },
      get hogwartsMinesBgImage() { return self.assets.hogwartsMinesBgImage; },
      get blackLakeUnderwaterBgImage() { return self.assets.blackLakeUnderwaterBgImage; },
      get blackLakeCreaturesAtlas() { return self.assets.blackLakeCreaturesAtlas; },
      get lakeBgImage() { return self.assets.lakeBgImage; },
      get unicornLakeBgImage() { return self.assets.unicornLakeBgImage; },
      get yuleCaroBgImage() { return self.assets.yuleCaroBgImage; },
      get cachedFishBgCanvas() { return self.assets.cachedFishBgCanvas; },
      set cachedFishBgCanvas(v) { self.assets.cachedFishBgCanvas = v; },
      get cachedFishBgKey() { return self.assets.cachedFishBgKey; },
      set cachedFishBgKey(v) { self.assets.cachedFishBgKey = v; },
      get jigsawDragBoardPiece() { return self.jigsawDragBoardPiece; },
      set jigsawDragBoardPiece(v) { self.jigsawDragBoardPiece = v; },
      get jigsawActiveBoardPiece() { return self.jigsawActiveBoardPiece; },
      set jigsawActiveBoardPiece(v) { self.jigsawActiveBoardPiece = v; },
      get jigsawTrayPage() { return self.jigsawTrayPage; },
      set jigsawTrayPage(v) { self.jigsawTrayPage = v; },
      get jigsawTrayScrollLeft() { return self.jigsawTrayScrollLeft; },
      set jigsawTrayScrollLeft(v) { self.jigsawTrayScrollLeft = v; },
      get jigsawFilterScrollLeft() { return self.jigsawFilterScrollLeft; },
      set jigsawFilterScrollLeft(v) { self.jigsawFilterScrollLeft = v; },
      get jigsawTrayCollapsed() { return self.jigsawTrayCollapsed; },
      set jigsawTrayCollapsed(v) { self.jigsawTrayCollapsed = v; },
      get jigsawTrayDragState() { return self.jigsawTrayDragState; },
      set jigsawTrayDragState(v) { self.jigsawTrayDragState = v; },
      get observedStageCssW() { return self.observedStageCssW; },
      set observedStageCssW(v) { self.observedStageCssW = v; },
      get observedStageCssH() { return self.observedStageCssH; },
      set observedStageCssH(v) { self.observedStageCssH = v; },
      get observedCanvasCssW() { return self.observedCanvasCssW; },
      set observedCanvasCssW(v) { self.observedCanvasCssW = v; },
      get observedCanvasCssH() { return self.observedCanvasCssH; },
      set observedCanvasCssH(v) { self.observedCanvasCssH = v; },
      get forceImmediateRedraw() { return self.forceImmediateRedraw; },
      set forceImmediateRedraw(v) { self.forceImmediateRedraw = v; },
      isYuleSkinActive: () => self.isYuleSkinActive(),
      isSandboxMode: () => Boolean(self.sim.state.sandboxMode),
      getVirtualCanvasSize: () => self.getVirtualCanvasSize(),
      getSpriteImage: (key) => self.getSpriteImage(key),
      getPaintingTokenImage: (relKey) => self.getPaintingTokenImage(relKey),
      getSudokuRelicImage: (digit) => self.getSudokuRelicImage(digit),
      getSudokuLayoutMetrics: () => self.getSudokuLayoutMetrics(),
      computeOnetBoardMetrics: (engine) => self.computeOnetBoardMetrics(engine),
      onetPointToPixel: (pt, engine, m) => self.onetPointToPixel(pt, engine, m),
      computeMinesBoardMetrics: (engine) => self.computeMinesBoardMetrics(engine),
      getFishViewportMetrics: (virtW, virtH) => self.getFishViewportMetrics(virtW, virtH),
      computeJigsawBoardMetrics: (engine) => self.computeJigsawBoardMetrics(engine),
      virtualToJigsawNorm: (vx, vy, m) => self.virtualToJigsawNorm(vx, vy, m),
      ensureJigsawBakeReady: (engine, aspect) => self.ensureJigsawBakeReady(engine, aspect),
      cleanupJigsawTrayDrag: () => self.cleanupJigsawTrayDrag(),
      finalizeJigsawBoardClusterDrop: (pieceIdx) => self.finalizeJigsawBoardClusterDrop(pieceIdx),
      persistModeSession: (mode, saveToDisk) => self.persistModeSession(mode, saveToDisk),
      drawFrame: () => self.drawFrame(),
      showToast: (msg, icon) => self.showToast(msg, icon),
      playAudioClick: () => self.sim.audio.playClick(),
      playAudioChessClack: (isCapture) => self.sim.audio.playChessClack(isCapture),
    };
    return this.renderHost;
  }

  // --------------------------------------------------------------------------
  // CANVAS 2D RENDERER DELEGATIONS (lazy-split per mode in src/ui/puzzleRenderers/)
  // --------------------------------------------------------------------------

  private preloadRendererForMode(mode: PuzzleArcadeMode): void {
    void ensurePuzzleRendererForMode(mode, () => {
      if (typeof document === 'undefined' || this.mode !== mode || this.activeBonusGame) return;
      this.forceImmediateRedraw = true;
      if (mode === 'jigsaw') {
        this.renderJigsawTrayDockDOM(true);
      }
      this.drawFrame();
    });
  }

  private drawUnicornSanctuaryBackdrop(ctx: CanvasRenderingContext2D, w: number, h: number): void {
    const mod = getLoadedOnetRenderer();
    if (mod) {
      mod.drawUnicornSanctuaryBackdrop(this.getRenderHost(), ctx, w, h);
    } else {
      this.preloadRendererForMode('blocks');
      renderParlorTabletopBackdrop(this.getRenderHost(), ctx, w, h);
    }
  }

  private drawCreatureOnetScene(ctx: CanvasRenderingContext2D, engine: CreatureOnetEngine): void {
    const mod = getLoadedOnetRenderer();
    if (mod) {
      mod.drawCreatureOnetScene(this.getRenderHost(), ctx, engine);
    } else {
      this.preloadRendererForMode('blocks');
    }
  }

  private drawParlorTabletopBackdrop(
    ctx: CanvasRenderingContext2D,
    virtW = PA_VIRTUAL_W,
    virtH = PA_VIRTUAL_H
  ): void {
    renderParlorTabletopBackdrop(this.getRenderHost(), ctx, virtW, virtH);
  }

  private drawClassicSudokuBackdrop(
    ctx: CanvasRenderingContext2D,
    virtW = SUDOKU_DESKTOP_W,
    virtH = SUDOKU_DESKTOP_H
  ): void {
    const mod = getLoadedSudokuRenderer();
    if (mod) {
      mod.drawClassicSudokuBackdrop(this.getRenderHost(), ctx, virtW, virtH);
    } else {
      this.preloadRendererForMode('sudoku');
      renderParlorTabletopBackdrop(this.getRenderHost(), ctx, virtW, virtH);
    }
  }

  private drawSudokuScene(ctx: CanvasRenderingContext2D, engine: SudokuPuzzleEngine): void {
    const mod = getLoadedSudokuRenderer();
    if (mod) {
      mod.drawSudokuScene(this.getRenderHost(), ctx, engine);
    } else {
      this.preloadRendererForMode('sudoku');
    }
  }

  private drawHogwartsMinesBackdrop(
    ctx: CanvasRenderingContext2D,
    virtW = PA_VIRTUAL_W,
    virtH = PA_VIRTUAL_H
  ): void {
    const mod = getLoadedMinesRenderer();
    if (mod) {
      mod.drawHogwartsMinesBackdrop(this.getRenderHost(), ctx, virtW, virtH);
    } else {
      this.preloadRendererForMode('caro');
      renderParlorTabletopBackdrop(this.getRenderHost(), ctx, virtW, virtH);
    }
  }

  private drawMinesweeperScene(ctx: CanvasRenderingContext2D, engine: MinesweeperEngine): void {
    const mod = getLoadedMinesRenderer();
    if (mod) {
      mod.drawMinesweeperScene(this.getRenderHost(), ctx, engine);
    } else {
      this.preloadRendererForMode('caro');
    }
  }

  private drawFishShooterBackdrop(ctx: CanvasRenderingContext2D, virtW: number, virtH: number): void {
    const mod = getLoadedFishRenderer();
    if (mod) {
      mod.drawFishShooterBackdrop(this.getRenderHost(), ctx, virtW, virtH);
    } else {
      this.preloadRendererForMode('chess');
      renderParlorTabletopBackdrop(this.getRenderHost(), ctx, virtW, virtH);
    }
  }

  private renderFishMissionsBarHtml(fe: FishShooterEngine): string {
    return renderFishMissionsBarMarkup(fe);
  }
  private drawFishShooterScene(ctx: CanvasRenderingContext2D, engine: FishShooterEngine): void {
    const mod = getLoadedFishRenderer();
    if (mod) {
      mod.drawFishShooterScene(this.getRenderHost(), ctx, engine);
    } else {
      this.preloadRendererForMode('chess');
    }
  }

  private cleanupJigsawTrayDrag(): void {
    if (this.jigsawTrayDragState?.ghostEl) {
      this.jigsawTrayDragState.ghostEl.remove();
    }
    this.jigsawTrayDragState = null;
  }

  private computeJigsawBoardMetrics(engine: MasterJigsawEngine): JigsawBoardMetrics {
    return computeJigsawBoardMetricsPure(engine, this.getVirtualCanvasSize());
  }

  private virtualToJigsawNorm(vx: number, vy: number, m: JigsawBoardMetrics): { nx: number; ny: number } {
    return virtualToJigsawNormPure(vx, vy, m);
  }

  private getJigsawMinHitRadiusNorm(m: JigsawBoardMetrics): { rx: number; ry: number } {
    return getJigsawMinHitRadiusNormPure(m);
  }
  private finalizeJigsawBoardClusterDrop(pieceIdx: number): void {
    const je = this.jigsawEngine;
    if (!je || je.status !== 'playing') return;
    const m = this.computeJigsawBoardMetrics(je);
    const zoom = Math.max(1, sharedMinigameViewport.getState('jigsaw').zoom);
    const res = je.dropClusterAndResolve(pieceIdx, m.boardW * zoom, m.boardH * zoom);

    if (res.lockedPieces.length > 0) {
      this.jigsawActiveBoardPiece = null;
      this.bumpCompanionCharge();
      for (const lIdx of res.lockedPieces.slice(0, 8)) {
        const tc = je.getTargetNormCenter(lIdx);
        this.spawnBurst(m.boardX + tc.nx * m.boardW, m.boardY + tc.ny * m.boardH, '#fde047', 10);
      }
      this.sim.audio.playMatchPop(Math.min(6, Math.max(1, je.combo)));
      this.forceImmediateRedraw = true;
      if (res.won) {
        this.hitStopTimer = 0.035;
        this.sim.audio.playPowerupBlast();
        this.spawnWeasleyFireworks(m.boardX + m.boardW * 0.5, m.boardY + m.boardH * 0.45, 4);
        this.jigsawWinRevealTimer = 0.45;
        this.updateLiveCountersOnly();
        this.renderJigsawTrayDockDOM();
      } else {
        this.persistModeSession('jigsaw', true);
        this.updateLiveCountersOnly();
        this.renderJigsawTrayDockDOM();
      }
      return;
    }

    if (res.mergedWithNeighbor) {
      this.bumpCompanionCharge();
      const pc = je.getBoardPieceNormCenter(pieceIdx);
      this.spawnBurst(m.boardX + pc.nx * m.boardW, m.boardY + pc.ny * m.boardH, '#34d399', 12);
      this.sim.audio.playChessClack(false);
    } else {
      this.sim.audio.playClick();
    }
    this.persistModeSession('jigsaw', true);
    this.forceImmediateRedraw = true;
  }

  private ensureJigsawBakeReady(
    engine: MasterJigsawEngine,
    targetBoardAspect?: number
  ): JigsawAtlasBakeCache | null {
    const desiredAspect =
      typeof targetBoardAspect === 'number' && Number.isFinite(targetBoardAspect)
        ? targetBoardAspect
        : this.jigsawBakeCache?.boardAspect ?? this.computeJigsawBoardMetrics(engine).boardAspect;
    if (
      !this.jigsawBakeCache ||
      this.jigsawBakeCache.stage !== engine.stage ||
      this.jigsawBakeCache.rows !== engine.rows ||
      this.jigsawBakeCache.cols !== engine.cols ||
      this.jigsawBakeCache.artworkSignature !== engine.artwork.signatureKey ||
      Math.abs(this.jigsawBakeCache.boardAspect - desiredAspect) > 0.025
    ) {
      this.jigsawBakeCache = createJigsawAtlasBakeCache(
        engine,
        this.getJigsawArtAssetProvider(),
        desiredAspect
      );
    }
    const cache = this.jigsawBakeCache;
    if (!cache) return null;

    if (cache.waitingOnExternalImage) {
      return cache;
    }

    if (cache.bakedPiecesCount < engine.totalPieces) {
      const done = stepJigsawAtlasBake(cache, engine, 340);
      if (done) {
        syncLockedPiecesToLayer(cache, engine);
        this.paintVisibleJigsawTrayThumbnails();
      }
    } else {
      syncLockedPiecesToLayer(cache, engine);
    }
    return cache;
  }

  private drawJigsawScene(ctx: CanvasRenderingContext2D, engine: MasterJigsawEngine): void {
    const mod = getLoadedJigsawRenderer();
    if (mod) {
      mod.drawJigsawScene(this.getRenderHost(), ctx, engine);
    } else {
      this.preloadRendererForMode('jigsaw');
    }
  }

  private syncJigsawStageAfterTrayResize(): void {
    const mod = getLoadedJigsawRenderer();
    if (mod) {
      mod.syncJigsawStageAfterTrayResize(this.getRenderHost());
    } else {
      this.preloadRendererForMode('jigsaw');
    }
  }

  private captureJigsawTrayScrollState(): void {
    getLoadedJigsawRenderer()?.captureJigsawTrayScrollState(this.getRenderHost());
  }

  private renderJigsawTrayDockDOM(preserveScroll = true): void {
    const mod = getLoadedJigsawRenderer();
    if (mod) {
      mod.renderJigsawTrayDockDOM(this.getRenderHost(), preserveScroll);
    } else {
      this.preloadRendererForMode('jigsaw');
    }
  }

  private paintVisibleJigsawTrayThumbnails(): void {
    getLoadedJigsawRenderer()?.paintVisibleJigsawTrayThumbnails(this.getRenderHost());
  }

  private paintSingleJigsawPieceCanvas(cvs: HTMLCanvasElement, pieceIdx: number): void {
    getLoadedJigsawRenderer()?.paintSingleJigsawPieceCanvas(this.getRenderHost(), cvs, pieceIdx);
  }

  private drawParticles(ctx: CanvasRenderingContext2D): void {
    renderArcadeParticles(this.getRenderHost(), ctx);
  }
}
