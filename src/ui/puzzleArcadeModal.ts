import '../styles/puzzleArcadeModal.css';
import { formatDurationCompactVi } from '../data/catalog';
import { getMilestoneBossMeta, MAX_MINIGAME_STAGE } from '../data/match3Levels';
import { SpriteRegistry } from '../engine/spriteLoader';
import {
  createJigsawAtlasBakeCache,
  CREATURE_ONET_SPECIES,
  CreatureOnetEngine,
  getVisualOnetShiftSpec,
  FISH_ARENA_H,
  FISH_ARENA_W,
  FISH_WEAPON_CATALOG,
  FishShooterEngine,
  JIGSAW_PIECE_BOARD,
  JigsawArtAssetProvider,
  JigsawAtlasBakeCache,
  LayeredTileCard,
  MasterJigsawEngine,
  MinesweeperEngine,
  OnetPoint,
  resolveJigsawBoardAspect,
  stepJigsawAtlasBake,
  SudokuPuzzleEngine,
  syncLockedPiecesToLayer,
  TILE_MATCH_SYMBOLS,
  TileMatchZenEngine,
  TurningPointReview,
} from '../sim/puzzleArcadeEngine';
import { MAX_DAILY_MINIGAME_RESCUES } from '../sim/neighborSocial';
import {
  MINIGAME_FARM_SPECIALTIES,
  type MinigameFarmSpecialtyOutcome,
} from '../sim/minigameSynergy';
import {
  isProofOfPlayGameId,
  ProofOfPlayRecorder,
  verifyProofOfPlayEnvelope,
  type ProofOfPlayGameId,
} from '../sim/proofOfPlay';
import { MinigameGpuFxBatcher } from '../render/fx/minigameGpuFx';
import { isScoredLeaderboardGame } from '../sim/minigameLeaderboard';
import {
  IS_SANDBOX_BUILD_ENABLED,
  isSandboxRuntimeAllowed,
  ParkSimulation,
} from '../sim/simulation';
import {
  BONUS_ARCADE_META,
  isBonusArcadeGameId,
} from '../sim/bonusArcadeGames';
import {
  BonusArcadeBridgeController,
  buildBonusArcadeTabGroupLabelHtml,
  scrollActiveArcadeTabIntoView,
} from './bonusArcadeBridge';
import {
  ActiveMinigameResumeRecord,
  BonusArcadeGameId,
  BuildReductionResult,
  LeaderboardRankChange,
  MinigameRescueContext,
  PuzzleArcadeMode,
} from '../types/game';
import {
  clientToLocalNormalized,
  MINIGAME_ZOOM_STEP,
  sharedMinigameViewport,
} from './minigameViewControls';
import { compactSickle, liftToolIcons } from '../hpvn/toolIcons';
import { levelBarHtml, lvIcon, lvStat, LV_MISTAKE } from '../hpvn/levelBar';
import {
  type ArcadeParticle,
  type FlyingTileAnim,
  type JigsawTrayDragState,
  type OnetBeamAnim,
  type OnetBlockedFlash,
  type OnetSlideAnim,
  PA_VIRTUAL_H,
  PA_VIRTUAL_W,
  PORTRAIT_SPRITE_CROPS,
  type PuzzleArcadeRenderHost,
  SUDOKU_DESKTOP_H,
  SUDOKU_DESKTOP_W,
  type SudokuDisplayMode,
  type SudokuQuickActionKey,
  TILE_CARD_H,
  TILE_CARD_W,
  TILE_GRID_ORIGIN_X,
  TILE_GRID_ORIGIN_Y,
  TILE_STEP_X,
  TILE_STEP_Y,
  TILE_TRAY_H,
  TILE_TRAY_SLOT_W,
  TILE_TRAY_X,
  TILE_TRAY_Y,
  drawParlorTabletopBackdrop as renderParlorTabletopBackdrop,
  drawParticles as renderArcadeParticles,
  getSudokuDigitFillColor,
} from './puzzleRenderers/sharedCanvasHelpers';
import {
  drawCreatureOnetScene as renderCreatureOnetScene,
  drawTileMatchScene as renderTileMatchScene,
  drawUnicornSanctuaryBackdrop as renderUnicornSanctuaryBackdrop,
} from './puzzleRenderers/onetRenderer';
import {
  drawClassicSudokuBackdrop as renderClassicSudokuBackdrop,
  drawSudokuScene as renderSudokuScene,
} from './puzzleRenderers/sudokuRenderer';
import {
  drawHogwartsMinesBackdrop as renderHogwartsMinesBackdrop,
  drawMinesweeperScene as renderMinesweeperScene,
} from './puzzleRenderers/minesweeperRenderer';
import {
  drawFishShooterBackdrop as renderFishShooterBackdrop,
  drawFishShooterScene as renderFishShooterScene,
  resetFishSceneFx,
  stepFishShooterFx,
  triggerFishCaptureBurst,
} from './puzzleRenderers/fishShooterRenderer';
import {
  captureJigsawTrayScrollState as captureJigsawTrayScroll,
  drawJigsawScene as renderJigsawScene,
  paintSingleJigsawPieceCanvas as paintSingleJigsawPiece,
  paintVisibleJigsawTrayThumbnails as paintVisibleJigsawTrayThumbs,
  renderJigsawTrayDockDOM as renderJigsawTrayDock,
  syncJigsawStageAfterTrayResize as syncJigsawStageAfterResize,
} from './puzzleRenderers/jigsawRenderer';

export { getSudokuDigitFillColor, type SudokuDisplayMode };

// Classic Sudoku ("Số Học Huyền Bí") 9x9 virtual layout in Hang Sóc parlor style
const SUDOKU_BOARD_X = 8;
const SUDOKU_BOARD_Y = 8;
const SUDOKU_CELL_PX = 54; // 9 * 54 = 486
const SUDOKU_BOARD_PX = 9 * SUDOKU_CELL_PX;
const SUDOKU_PAD_X = 505;
const SUDOKU_PAD_Y = 6;
const SUDOKU_PAD_H = 490;

function escapeHtml(val: unknown): string {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export class PuzzleArcadeModalController {
  private root: HTMLElement;
  private sim: ParkSimulation;
  private onParentRefresh: () => void;
  private showToast: (msg: string, icon?: string) => void;
  private onSwitchToMatch3: () => void;
  public onOpenLeaderboard?: (mode: PuzzleArcadeMode) => void;
  private sprites?: SpriteRegistry;

  private iconImages = new Map<string, HTMLImageElement>();
  private paintingTokenImages = new Map<string, HTMLImageElement>();
  private chessPieceImages = new Map<string, HTMLImageElement>();
  private jigsawPaintingImages = new Map<string, HTMLImageElement>();
  private parlorBgImage: HTMLImageElement | null = null;
  private hogwartsMinesBgImage: HTMLImageElement | null = null;
  private blackLakeUnderwaterBgImage: HTMLImageElement | null = null;
  private blackLakeCreaturesAtlas: HTMLImageElement | null = null;
  private cachedFishBgCanvas: HTMLCanvasElement | null = null;
  private cachedFishBgKey = '';
  private lakeBgImage: HTMLImageElement | null = null;
  private unicornLakeBgImage: HTMLImageElement | null = null;
  private yuleArcadeAssetsLoaded = false;
  private yuleSudokuRelicImages = new Map<number, HTMLImageElement>();
  private yuleGreatHallBgImage: HTMLImageElement | null = null;
  private yuleCaroBgImage: HTMLImageElement | null = null;

  public mode: PuzzleArcadeMode = 'caro';
  private readonly bonusBridge: BonusArcadeBridgeController;
  public sudokuDisplayMode: SudokuDisplayMode = 'num_only';
  public sudokuEngine: SudokuPuzzleEngine | null = null;
  public minesEngine: MinesweeperEngine | null = null;
  public fishEngine: FishShooterEngine | null = null;
  public onetEngine: CreatureOnetEngine | null = null;
  public jigsawEngine: MasterJigsawEngine | null = null;
  public tileEngine: TileMatchZenEngine | null = null;
  private jigsawBakeCache: JigsawAtlasBakeCache | null = null;
  private jigsawAutoSaveAccumSec = 0;
  private jigsawWinRevealTimer = 0;
  private jigsawTrayPage = 0;
  private jigsawTrayScrollLeft = 0;
  private jigsawFilterScrollLeft = 0;
  private jigsawTrayCollapsed = false;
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
    this.tileEngine = null;
    this.victoryClaimed = false;
    this.rescueContext = null;
    this.rescueVictoryOutcome = null;
    this.popRecorders.clear();
    const dlg = this.root.querySelector('#puzzleArcadeDialog') as HTMLDialogElement | null;
    if (dlg?.open) {
      dlg.close();
    }
  }
  private rescueVictoryOutcome: {
    tokensEarned: number;
    goldEarned: number;
    xpEarned: number;
    buildReduction?: BuildReductionResult;
  } | null = null;
  private lastSeenSosRescuedAt = 0;
  private devJumpReturnStage: { mode: PuzzleArcadeMode; stage: number } | null = null;
  private popRecorders = new Map<ProofOfPlayGameId, ProofOfPlayRecorder>();
  private popActionSeq = 0;
  private gpuFx: MinigameGpuFxBatcher | null = null;
  private victorySummary: {
    starsEarned: number;
    sandEarned: number;
    goldEarned: number;
    xpEarned: number;
    newlyRestoredPainting: boolean;
    nextStage: number;
    featuredBonusApplied?: boolean;
    newMasterLevel?: number;
    isMasterReplay?: boolean;
    buildReduction?: BuildReductionResult;
    leaderboardRankUp?: LeaderboardRankChange;
    specialtyReward?: MinigameFarmSpecialtyOutcome;
  } | null = null;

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
  private flyingTiles: FlyingTileAnim[] = [];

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
  private hoveredTileUid: number | null = null;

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
      if (e.key === '0' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        sharedMinigameViewport.resetView(this.mode);
        this.syncArcadeViewportTransform();
        return;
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

  private computeMinesBoardMetrics(engine: MinesweeperEngine): {
    frameX: number;
    frameY: number;
    frameW: number;
    frameH: number;
    originX: number;
    originY: number;
    cellSize: number;
    boardW: number;
    boardH: number;
    dispRows: number;
    dispCols: number;
    transposed: boolean;
  } {
    const virt = this.getVirtualCanvasSize();
    const minDim = Math.min(virt.w, virt.h);
    const transposed =
      (virt.h > virt.w * 1.03 && engine.cols > engine.rows) ||
      (virt.w > virt.h * 1.03 && engine.rows > engine.cols) ||
      (Math.abs(virt.h - virt.w) <= virt.w * 0.03 &&
        this.isMobileBoardLayout() &&
        engine.cols > engine.rows);
    const dispRows = transposed ? engine.cols : engine.rows;
    const dispCols = transposed ? engine.rows : engine.cols;

    const framePad = Math.max(6, Math.min(12, Math.round(minDim * 0.018)));
    const topSafe = 34;
    const botSafe = 12;
    const availW = Math.max(150, virt.w - (framePad + 8) * 2);
    const availH = Math.max(130, virt.h - framePad * 2 - topSafe - botSafe);
    const maxCell = this.isMobileBoardLayout() ? 52 : 56;
    const cellSize = Math.max(
      13,
      Math.min(maxCell, Math.floor(Math.min(availW / dispCols, availH / dispRows)))
    );
    const boardW = dispCols * cellSize;
    const boardH = dispRows * cellSize;
    const frameW = boardW + framePad * 2;
    const frameH = boardH + framePad * 2;
    const frameX = Math.round((virt.w - frameW) * 0.5);
    const frameY = Math.max(
      topSafe,
      Math.round(topSafe + (availH + framePad * 2 - frameH) * 0.5)
    );
    return {
      frameX,
      frameY,
      frameW,
      frameH,
      originX: frameX + framePad,
      originY: frameY + framePad,
      cellSize,
      boardW,
      boardH,
      dispRows,
      dispCols,
      transposed,
    };
  }

  private syncFishEngineArena(virtW: number, virtH: number): void {
    if (!this.fishEngine || virtW < 60 || virtH < 60) return;
    const aspect = Math.max(0.35, Math.min(3.2, virtW / Math.max(1, virtH)));
    const targetArenaW = aspect >= 1 ? Math.round(540 * aspect) : 520;
    const targetArenaH = aspect >= 1 ? 540 : Math.round(520 / aspect);
    const scaleY = virtH / Math.max(1, targetArenaH);
    const topHudPx = virtH < 410 ? 66 : 92;
    const topHudArenaPad = Math.ceil((topHudPx + 14) / Math.max(0.2, scaleY));
    this.fishEngine.setArenaSize(targetArenaW, targetArenaH, topHudArenaPad);
  }

  private getFishViewportMetrics(virtW: number, virtH: number): {
    scale: number;
    scaleX: number;
    scaleY: number;
    offsetX: number;
    offsetY: number;
    arenaPxW: number;
    arenaPxH: number;
    unitScale: number;
    timerBarX: number;
    timerBarY: number;
    timerBarW: number;
    timerBarH: number;
  } {
    this.syncFishEngineArena(virtW, virtH);
    const arenaW = this.fishEngine?.arenaW ?? FISH_ARENA_W;
    const arenaH = this.fishEngine?.arenaH ?? FISH_ARENA_H;
    const scaleX = virtW / Math.max(1, arenaW);
    const scaleY = virtH / Math.max(1, arenaH);
    const unitScale = Math.min(scaleX, scaleY);
    const timerBarH = 20;
    const timerBarY = 12;
    const timerBarW = Math.min(virtW - 28, 520);
    const timerBarX = (virtW - timerBarW) * 0.5;
    return {
      scale: unitScale,
      scaleX,
      scaleY,
      offsetX: 0,
      offsetY: 0,
      arenaPxW: virtW,
      arenaPxH: virtH,
      unitScale,
      timerBarX,
      timerBarY,
      timerBarW,
      timerBarH,
    };
  }

  private getSudokuLayoutMetrics(
    stageWOverride?: number,
    stageHOverride?: number
  ): {
    variant: 'landscape' | 'portrait-tall' | 'portrait-compact';
    virtW: number;
    virtH: number;
    boardX: number;
    boardY: number;
    cellPx: number;
    boardPx: number;
    framePad: number;
    padX: number;
    padY: number;
    padW: number;
    padH: number;
    trayY: number;
    trayH: number;
  } {
    let sw = stageWOverride && stageWOverride > 40 ? stageWOverride : this.observedStageCssW;
    let sh = stageHOverride && stageHOverride > 40 ? stageHOverride : this.observedStageCssH;
    if (sw <= 40 || sh <= 40) {
      if (typeof window !== 'undefined') {
        const winW = Math.round(window.visualViewport?.width || window.innerWidth || 390);
        const winH = Math.round(window.visualViewport?.height || window.innerHeight || 844);
        if (this.isMobileBoardLayout()) {
          sw = Math.max(260, winW - 18);
          sh = Math.max(300, winH - 188);
        } else {
          sw = Math.max(420, winW - 250);
          sh = Math.max(300, winH - 24);
        }
      } else {
        sw = this.isMobileBoardLayout() ? 372 : 662;
        sh = this.isMobileBoardLayout() ? 520 : 502;
      }
    }

    const wideRatio = sw / Math.max(1, sh);
    const tallRatio = sh / Math.max(1, sw);
    const cellPx = SUDOKU_CELL_PX;
    const boardPx = SUDOKU_BOARD_PX;

    if (wideRatio >= 1.18 || (!this.isMobileBoardLayout() && wideRatio >= 1.06)) {
      const boardX = SUDOKU_BOARD_X;
      const boardY = SUDOKU_BOARD_Y;
      const virtH = SUDOKU_DESKTOP_H;
      const padX = SUDOKU_PAD_X;
      const padY = SUDOKU_PAD_Y;
      const padH = SUDOKU_PAD_H;
      const desiredVirtW = Math.round(
        virtH * Math.min(1.42, Math.max(1.275, wideRatio * 0.985))
      );
      const padW = Math.max(129, Math.min(200, desiredVirtW - padX - 6));
      const virtW = padX + padW + 6;
      return {
        variant: 'landscape',
        virtW,
        virtH,
        boardX,
        boardY,
        cellPx,
        boardPx,
        framePad: 5.5,
        padX,
        padY,
        padW,
        padH,
        trayY: 0,
        trayH: 0,
      };
    }

    const boardX = 5;
    const boardY = 5;
    const virtW = boardPx + boardX * 2; // 496
    const virtH = 578;
    const trayY = boardY + boardPx + 6; // 497
    const trayH = virtH - trayY - 2;
    return {
      variant: 'portrait-compact',
      virtW,
      virtH,
      boardX,
      boardY,
      cellPx,
      boardPx,
      framePad: 4,
      padX: 0,
      padY: 0,
      padW: 0,
      padH: 0,
      trayY,
      trayH,
    };
  }

  private getVirtualCanvasSize(): { w: number; h: number } {
    switch (this.mode) {
      case 'sudoku': {
        const sm = this.getSudokuLayoutMetrics();
        return { w: sm.virtW, h: sm.virtH };
      }
      case 'caro':
      case 'chess':
      case 'blocks':
      case 'jigsaw': {
        if (this.observedCanvasCssW >= 60 && this.observedCanvasCssH >= 60) {
          return { w: Math.round(this.observedCanvasCssW), h: Math.round(this.observedCanvasCssH) };
        }
        if (this.canvas) {
          const cw = this.canvas.clientWidth;
          const ch = this.canvas.clientHeight;
          if (cw >= 60 && ch >= 60) {
            return { w: Math.round(cw), h: Math.round(ch) };
          }
          if (typeof this.canvas.getBoundingClientRect === 'function') {
            const r = this.canvas.getBoundingClientRect();
            const netRot = sharedMinigameViewport.getNetQuarterTurns(this.mode);
            const z = Math.max(0.25, sharedMinigameViewport.getState(this.mode).zoom);
            const rw = (netRot % 2 === 1 ? r.height : r.width) / z;
            const rh = (netRot % 2 === 1 ? r.width : r.height) / z;
            if (rw >= 60 && rh >= 60) {
              return { w: Math.round(rw), h: Math.round(rh) };
            }
          }
        }
        return this.isMobileBoardLayout() ? { w: 540, h: 720 } : { w: 864, h: 540 };
      }
    }
  }

  private preloadAssets(): void {
    const parlorImg = new Image();
    parlorImg.decoding = 'async';
    parlorImg.src = '/game/trang-trai-hang-soc/paintings/burrow_parlor_bg.webp';
    this.parlorBgImage = parlorImg;

    const minesBgImg = new Image();
    minesBgImg.decoding = 'async';
    minesBgImg.onload = () => {
      this.forceImmediateRedraw = true;
    };
    minesBgImg.src = '/game/trang-trai-hang-soc/paintings/hogwarts_mines_bg.webp';
    this.hogwartsMinesBgImage = minesBgImg;

    const blackLakeBgImg = new Image();
    blackLakeBgImg.decoding = 'async';
    blackLakeBgImg.onload = () => {
      this.cachedFishBgKey = '';
      this.forceImmediateRedraw = true;
    };
    blackLakeBgImg.src = '/game/trang-trai-hang-soc/paintings/black_lake_underwater_bg.webp?v=sea2';
    this.blackLakeUnderwaterBgImage = blackLakeBgImg;

    const blackLakeCreaturesImg = new Image();
    blackLakeCreaturesImg.decoding = 'async';
    blackLakeCreaturesImg.onload = () => {
      this.forceImmediateRedraw = true;
    };
    blackLakeCreaturesImg.src = '/game/trang-trai-hang-soc/paintings/black_lake_creatures.webp?v=sea2';
    this.blackLakeCreaturesAtlas = blackLakeCreaturesImg;

    const lakeImg = new Image();
    lakeImg.decoding = 'async';
    lakeImg.src = '/game/trang-trai-hang-soc/paintings/jigsaw_silver_stag_lake.webp';
    this.lakeBgImage = lakeImg;

    const unicornLakeImg = new Image();
    unicornLakeImg.decoding = 'async';
    unicornLakeImg.src = '/game/trang-trai-hang-soc/paintings/p5_unicorn_lake.webp';
    this.unicornLakeBgImage = unicornLakeImg;

    const paintingTokenKeys = [
      'mines_flag',
      'caro/phoenix_seal',
      'caro/dark_mark_seal',
      'caro-yule/phoenix_seal',
      'caro-yule/dark_mark_seal',
      'candy-hogwarts/candy-horcrux',
      'candy-hogwarts/candy-fiendfyre',
    ];
    for (const tk of paintingTokenKeys) {
      const pImg = new Image();
      pImg.decoding = 'async';
      pImg.onload = () => {
        this.forceImmediateRedraw = true;
      };
      pImg.src = `/game/trang-trai-hang-soc/paintings/${tk}.webp${tk === 'mines_flag' ? '?v=flag1' : ''}`;
      this.paintingTokenImages.set(tk, pImg);
    }

    const spriteKeys = new Set<string>([
      ...CREATURE_ONET_SPECIES.map((s) => s.spriteKey),
      ...TILE_MATCH_SYMBOLS.map((s) => s.spriteKey),
      ...Object.values(PORTRAIT_SPRITE_CROPS)
        .map((v) => v.spriteKey)
        .filter((k): k is string => Boolean(k)),
      'm3_icon_star',
      'm3_sp_bomb',
      'm3_farm_jam_bomb',
      'm3_boost_cannon',
      'm3_sp_snitch',
      'm3_gem_sapphire',
      'ui_lock',
      'ui_icon_hammer_wand',
      'ui_icon_golden_sickle',
    ]);
    for (const key of spriteKeys) {
      const img = new Image();
      img.decoding = 'async';
      img.src = `/game/trang-trai-hang-soc/sprites/${key}.webp`;
      this.iconImages.set(key, img);
    }
  }

  private isYuleSkinActive(): boolean {
    const mode = this.sim.state.settings.yuleThemeMode ?? 'auto';
    if (mode === 'on') return true;
    if (mode === 'off') return false;
    return this.sim.isYuleVisualThemeActive() || this.sim.isWinterMainMapActive();
  }

  private ensureYuleArcadeAssetsLoaded(): void {
    if (this.yuleArcadeAssetsLoaded || typeof Image === 'undefined') return;
    this.yuleArcadeAssetsLoaded = true;

    const markReady = () => {
      this.forceImmediateRedraw = true;
    };

    const yHall = new Image();
    yHall.decoding = 'async';
    yHall.onload = markReady;
    yHall.src = '/game/trang-trai-hang-soc/paintings/yule_great_hall_chess_bg.webp';
    this.yuleGreatHallBgImage = yHall;

    const yCaroBg = new Image();
    yCaroBg.decoding = 'async';
    yCaroBg.onload = markReady;
    yCaroBg.src = '/game/trang-trai-hang-soc/paintings/yule_caro_bg.webp';
    this.yuleCaroBgImage = yCaroBg;

    for (let d = 1; d <= 9; d++) {
      const rImg = new Image();
      rImg.decoding = 'async';
      rImg.onload = markReady;
      rImg.src = `/game/trang-trai-hang-soc/paintings/sudoku-yule/relic_${d}.webp`;
      this.yuleSudokuRelicImages.set(d, rImg);
    }
  }

  private getSudokuRelicImage(digit: number): HTMLImageElement | null {
    if (!this.isYuleSkinActive()) return null;
    this.ensureYuleArcadeAssetsLoaded();
    const img = this.yuleSudokuRelicImages.get(digit);
    if (img && img.complete && img.naturalWidth > 0) return img;
    return null;
  }

  private getSpriteImage(key: string): HTMLImageElement | null {
    const fromReg = this.sprites?.getRaw(key);
    if (fromReg && fromReg.complete && fromReg.naturalWidth > 0) return fromReg;
    let local = this.iconImages.get(key);
    if (!local && typeof Image !== 'undefined') {
      local = new Image();
      local.decoding = 'async';
      local.onload = () => {
        this.forceImmediateRedraw = true;
        if (this.jigsawBakeCache?.waitingOnExternalImage) {
          this.jigsawBakeCache = null;
        }
      };
      local.src = `/game/trang-trai-hang-soc/sprites/${key}.webp`;
      this.iconImages.set(key, local);
    }
    if (local && local.complete && local.naturalWidth > 0) return local;
    return null;
  }

  private getPaintingTokenImage(relKey: string): HTMLImageElement | null {
    let img = this.paintingTokenImages.get(relKey);
    if (!img && typeof Image !== 'undefined') {
      img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        this.forceImmediateRedraw = true;
      };
      img.src = `/game/trang-trai-hang-soc/paintings/${relKey}.webp`;
      this.paintingTokenImages.set(relKey, img);
    }
    if (img && img.complete && img.naturalWidth > 0) return img;
    return null;
  }

  private getJigsawPaintingImage(url: string): HTMLImageElement | null {
    let img = this.jigsawPaintingImages.get(url);
    if (!img && typeof Image !== 'undefined') {
      img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        if (this.jigsawBakeCache?.waitingOnExternalImage) {
          this.jigsawBakeCache = null;
          this.forceImmediateRedraw = true;
        }
      };
      img.src = url;
      this.jigsawPaintingImages.set(url, img);
    }
    if (img && img.complete && img.naturalWidth > 0) return img;
    return null;
  }

  private getJigsawSpriteImage(key: string): HTMLImageElement | null {
    const existing = this.getSpriteImage(key);
    if (existing) return existing;
    if (!this.iconImages.has(key) && typeof Image !== 'undefined') {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        if (this.jigsawBakeCache?.waitingOnExternalImage) {
          this.jigsawBakeCache = null;
          this.forceImmediateRedraw = true;
        }
      };
      img.src = `/game/trang-trai-hang-soc/sprites/${key}.webp`;
      this.iconImages.set(key, img);
    }
    return null;
  }

  private getJigsawArtAssetProvider(): JigsawArtAssetProvider {
    return {
      getPaintingImage: (url) => this.getJigsawPaintingImage(url),
      getSpriteImage: (spriteKey) => this.getJigsawSpriteImage(spriteKey),
    };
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
    this.lastSeenSosRescuedAt = this.sim.ensureNeighborSocial().playerMinigameSos?.rescuedAt ?? 0;

    const dlg = this.root.querySelector('#puzzleArcadeDialog') as HTMLDialogElement | null;
    if (!dlg) return;
    this.renderDOM();
    if (!dlg.open) {
      dlg.showModal();
    }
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

    const dlg = this.root.querySelector('#puzzleArcadeDialog') as HTMLDialogElement | null;
    if (!dlg) return;
    this.renderDOM();
    if (!dlg.open) {
      dlg.showModal();
    }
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
    this.jigsawDragBoardPiece = null;
    this.jigsawActiveBoardPiece = null;
    this.sudokuHoverCell = null;
    this.sudokuHoverPadDigit = null;
    this.sudokuHoverAction = null;
    this.minesHoverCell = null;
    this.minesWinRevealTimer = 0;
    this.minesFireworkTimer = 0;
    this.fishWinRevealTimer = 0;
    this.fishAutoSaveAccumSec = 0;
    this.fishShakeTimer = 0;
    this.fishShakeAmp = 0;
    resetFishSceneFx(this.fishEngine);
    this.hitStopTimer = 0;
    this.inspectingTurningPoint = false;
    this.particles = [];
    this.flyingTiles = [];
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
          ${dataOnly ? '' : `<span class="pa-review-pill best">${rev.mode === 'chess' ? escapeHtml(rev.recommendedCoordVi) : `Nên: ${escapeHtml(rev.recommendedCoordVi)}`}</span>`}`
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
    if (this.rescueContext || this.devJumpReturnStage) return;
    const pa = this.sim.state.puzzleArcade;
    const extra =
      this.mode === mode
        ? {
            companionCharge: this.companionCharge,
            snackPieUsed: this.snackPieUsedThisAttempt,
          }
        : undefined;

    if (mode === 'sudoku') {
      if (!this.sudokuEngine || this.sudokuEngine.stage !== pa.sudokuStage) return;
      if (this.sudokuEngine.status === 'won' || (this.mode === 'sudoku' && this.victoryClaimed)) {
        if (pa.sudokuSession) {
          pa.sudokuSession = null;
          if (saveToDisk) this.sim.saveToStorage();
        }
        return;
      }
      this.sudokuAutoSaveAccumSec = 0;
      pa.sudokuSession = this.sudokuEngine.exportSession(
        extra ?? {
          companionCharge: pa.sudokuSession?.companionCharge ?? 0,
          snackPieUsed: pa.sudokuSession?.snackPieUsed ?? false,
        }
      );
      if (saveToDisk) this.sim.saveToStorage();
      return;
    }

    if (mode === 'caro') {
      if (!this.minesEngine || this.minesEngine.stage !== pa.caroStage) return;
      if (this.minesEngine.status === 'won' || (this.mode === 'caro' && this.victoryClaimed)) {
        if (pa.minesSession) {
          pa.minesSession = null;
          if (saveToDisk) this.sim.saveToStorage();
        }
        return;
      }
      pa.minesSession = this.minesEngine.exportSession(
        extra ?? {
          companionCharge: pa.minesSession?.companionCharge ?? 0,
          snackPieUsed: pa.minesSession?.snackPieUsed ?? false,
        }
      );
      if (saveToDisk) this.sim.saveToStorage();
      return;
    }

    if (mode === 'chess') {
      if (!this.fishEngine || this.fishEngine.stage !== pa.chessStage) return;
      if (this.fishEngine.status === 'won' || (this.mode === 'chess' && this.victoryClaimed)) {
        if (pa.fishingSession) {
          pa.fishingSession = null;
          if (saveToDisk) this.sim.saveToStorage();
        }
        return;
      }
      this.fishAutoSaveAccumSec = 0;
      pa.fishingSession = this.fishEngine.exportSession(
        extra ?? {
          companionCharge: pa.fishingSession?.companionCharge ?? 0,
          snackPieUsed: pa.fishingSession?.snackPieUsed ?? false,
        }
      );
      if (saveToDisk) this.sim.saveToStorage();
      return;
    }

    if (mode === 'jigsaw') {
      if (!this.jigsawEngine || this.jigsawEngine.stage !== pa.jigsawStage) return;
      if (this.jigsawEngine.status === 'won' || (this.mode === 'jigsaw' && this.victoryClaimed)) {
        if (pa.jigsawSession) {
          pa.jigsawSession = null;
          if (saveToDisk) this.sim.saveToStorage();
        }
        return;
      }
      pa.jigsawSession = this.jigsawEngine.exportSession(
        extra ?? {
          companionCharge: pa.jigsawSession?.companionCharge ?? 0,
          snackPieUsed: pa.jigsawSession?.snackPieUsed ?? false,
        }
      );
      if (saveToDisk) this.sim.saveToStorage();
      return;
    }

    if (!this.onetEngine || this.onetEngine.stage !== pa.blockStage) return;
    if (this.onetEngine.status === 'won' || (this.mode === 'blocks' && this.victoryClaimed)) {
      if (pa.onetSession) {
        pa.onetSession = null;
        if (saveToDisk) this.sim.saveToStorage();
      }
      return;
    }
    pa.onetSession = this.onetEngine.exportSession(
      extra ?? {
        companionCharge: pa.onetSession?.companionCharge ?? 0,
        snackPieUsed: pa.onetSession?.snackPieUsed ?? false,
      }
    );
    if (saveToDisk) this.sim.saveToStorage();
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

  private ensureEngineForMode(mode: PuzzleArcadeMode, forceRestart: boolean): void {
    const pa = this.sim.state.puzzleArcade;
    this.victoryClaimed = false;
    this.victorySummary = null;
    this.rescueVictoryOutcome = null;

    const rescueStage =
      this.rescueContext && this.rescueContext.kind === mode ? this.rescueContext.stage : null;

    if (mode === 'sudoku') {
      const stage = rescueStage ?? pa.sudokuStage ?? 1;
      if (
        forceRestart ||
        !this.sudokuEngine ||
        this.sudokuEngine.stage !== stage ||
        this.sudokuEngine.status === 'won'
      ) {
        if (forceRestart && !rescueStage && pa.sudokuSession) {
          pa.sudokuSession = null;
          this.sim.saveToStorage();
        }
        const nextEngine = new SudokuPuzzleEngine(stage);
        let restored = false;
        if (
          !forceRestart &&
          !rescueStage &&
          pa.sudokuSession &&
          pa.sudokuSession.stage === stage
        ) {
          restored = nextEngine.restoreSession(pa.sudokuSession);
        }
        this.sudokuEngine = nextEngine;
        if (restored && pa.sudokuSession) {
          this.companionCharge = Math.max(0, Math.round(pa.sudokuSession.companionCharge ?? 0));
          this.snackPieUsedThisAttempt = Boolean(pa.sudokuSession.snackPieUsed);
          this.lossStreakResetForStage = false;
          this.ensureRestoredPopRecorder('sudoku', stage, 3);
        } else {
          this.resetStageSynergySession();
          if (!rescueStage) {
            this.persistModeSession('sudoku', true);
          }
        }
      } else if (!rescueStage && pa.sudokuSession?.stage === stage) {
        this.companionCharge = Math.max(0, Math.round(pa.sudokuSession.companionCharge ?? 0));
        this.snackPieUsedThisAttempt = Boolean(pa.sudokuSession.snackPieUsed);
      }
    } else if (mode === 'caro') {
      const stage = rescueStage ?? pa.caroStage ?? 1;
      if (
        forceRestart ||
        !this.minesEngine ||
        this.minesEngine.stage !== stage ||
        this.minesEngine.status === 'won' ||
        this.minesEngine.status === 'lost'
      ) {
        if ((forceRestart || pa.minesSession?.status === 'lost') && !rescueStage && pa.minesSession) {
          pa.minesSession = null;
          this.sim.saveToStorage();
        }
        const nextEngine = new MinesweeperEngine(stage);
        let restored = false;
        if (
          !forceRestart &&
          !rescueStage &&
          pa.minesSession &&
          pa.minesSession.stage === stage &&
          pa.minesSession.status !== 'lost'
        ) {
          restored = nextEngine.restoreSession(pa.minesSession);
        }
        this.minesEngine = nextEngine;
        if (restored && pa.minesSession) {
          this.companionCharge = Math.max(0, Math.round(pa.minesSession.companionCharge ?? 0));
          this.snackPieUsedThisAttempt = Boolean(pa.minesSession.snackPieUsed);
          this.lossStreakResetForStage = false;
          this.ensureRestoredPopRecorder('caro', stage, Math.max(1, pa.minesSession.movesCount));
        } else {
          this.resetStageSynergySession();
          if (!rescueStage) {
            this.persistModeSession('caro', true);
          }
        }
      } else if (!rescueStage && pa.minesSession?.stage === stage) {
        this.companionCharge = Math.max(0, Math.round(pa.minesSession.companionCharge ?? 0));
        this.snackPieUsedThisAttempt = Boolean(pa.minesSession.snackPieUsed);
      }
    } else if (mode === 'chess') {
      const stage = rescueStage ?? pa.chessStage ?? 1;
      if (
        forceRestart ||
        !this.fishEngine ||
        this.fishEngine.stage !== stage ||
        this.fishEngine.status === 'won' ||
        this.fishEngine.status === 'lost'
      ) {
        const savedFish =
          !forceRestart &&
          !rescueStage &&
          pa.fishingSession?.stage === stage &&
          pa.fishingSession.status !== 'lost'
            ? pa.fishingSession
            : null;
        if ((forceRestart || pa.fishingSession?.status === 'lost') && !rescueStage && pa.fishingSession) {
          pa.fishingSession = null;
          this.sim.saveToStorage();
        }
        const nextEngine = new FishShooterEngine(stage);
        let restored = false;
        if (savedFish) {
          restored = nextEngine.restoreSession(savedFish);
        }
        this.fishEngine = nextEngine;
        const initVirt = this.getVirtualCanvasSize();
        this.syncFishEngineArena(initVirt.w, initVirt.h);
        if (restored && savedFish) {
          this.companionCharge = Math.max(0, Math.round(savedFish.companionCharge ?? 0));
          this.snackPieUsedThisAttempt = Boolean(savedFish.snackPieUsed);
          this.lossStreakResetForStage = false;
          this.ensureRestoredPopRecorder(
            'chess',
            stage,
            Math.max(1, savedFish.caughtCount || savedFish.shotsFired)
          );
        } else {
          this.resetStageSynergySession();
          if (!rescueStage) {
            this.persistModeSession('chess', true);
          }
        }
      } else if (!rescueStage && pa.fishingSession?.stage === stage) {
        this.companionCharge = Math.max(0, Math.round(pa.fishingSession.companionCharge ?? 0));
        this.snackPieUsedThisAttempt = Boolean(pa.fishingSession.snackPieUsed);
      }
    } else if (mode === 'jigsaw') {
      const stage = rescueStage ?? pa.jigsawStage ?? 1;
      if (
        forceRestart ||
        !this.jigsawEngine ||
        this.jigsawEngine.stage !== stage ||
        this.jigsawEngine.status === 'won'
      ) {
        if (forceRestart && !rescueStage && pa.jigsawSession) {
          pa.jigsawSession = null;
          this.sim.saveToStorage();
        }
        const nextEngine = new MasterJigsawEngine(stage);
        let restored = false;
        if (
          !forceRestart &&
          !rescueStage &&
          pa.jigsawSession &&
          pa.jigsawSession.stage === stage
        ) {
          restored = nextEngine.restoreSession(pa.jigsawSession);
        }
        this.jigsawEngine = nextEngine;
        this.jigsawBakeCache = null;
        this.jigsawTrayPage = 0;
        this.jigsawTrayScrollLeft = 0;
        this.jigsawFilterScrollLeft = 0;
        this.jigsawTrayCollapsed = false;
        if (restored && pa.jigsawSession) {
          this.companionCharge = Math.max(0, Math.round(pa.jigsawSession.companionCharge ?? 0));
          this.snackPieUsedThisAttempt = Boolean(pa.jigsawSession.snackPieUsed);
          this.lossStreakResetForStage = false;
          this.ensureRestoredPopRecorder(
            'jigsaw',
            stage,
            Math.max(pa.jigsawSession.movesCount || 0, nextEngine.lockedCount || 0, 1)
          );
        } else {
          this.resetStageSynergySession();
          if (!rescueStage) {
            this.persistModeSession('jigsaw', true);
          }
        }
      } else {
        if (this.jigsawBakeCache && this.jigsawBakeCache.stage !== stage) {
          this.jigsawBakeCache = null;
        }
        if (!rescueStage && pa.jigsawSession?.stage === stage) {
          this.companionCharge = Math.max(0, Math.round(pa.jigsawSession.companionCharge ?? 0));
          this.snackPieUsedThisAttempt = Boolean(pa.jigsawSession.snackPieUsed);
        }
      }
    } else {
      const stage = rescueStage ?? pa.blockStage ?? 1;
      if (
        forceRestart ||
        !this.onetEngine ||
        this.onetEngine.stage !== stage ||
        this.onetEngine.status === 'won'
      ) {
        if (forceRestart && !rescueStage && pa.onetSession) {
          pa.onetSession = null;
          this.sim.saveToStorage();
        }
        const nextEngine = new CreatureOnetEngine(stage);
        let restored = false;
        if (
          !forceRestart &&
          !rescueStage &&
          pa.onetSession &&
          pa.onetSession.stage === stage
        ) {
          restored = nextEngine.restoreSession(pa.onetSession);
        }
        this.onetEngine = nextEngine;
        if (restored && pa.onetSession) {
          this.companionCharge = Math.max(0, Math.round(pa.onetSession.companionCharge ?? 0));
          this.snackPieUsedThisAttempt = Boolean(pa.onetSession.snackPieUsed);
          this.lossStreakResetForStage = false;
          this.ensureRestoredPopRecorder('blocks', stage, pa.onetSession.movesAttempted ?? 4);
        } else {
          this.resetStageSynergySession();
          if (!rescueStage) {
            this.persistModeSession('blocks', true);
          }
        }
      } else if (!rescueStage && pa.onetSession?.stage === stage) {
        this.companionCharge = Math.max(0, Math.round(pa.onetSession.companionCharge ?? 0));
        this.snackPieUsedThisAttempt = Boolean(pa.onetSession.snackPieUsed);
      }
    }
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
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const spd = 65 + Math.random() * 145;
      this.particles.push({
        x: vx,
        y: vy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 35,
        size: 4 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 8,
        age: 0,
        duration: 0.45 + Math.random() * 0.25,
        color,
      });
    }
  }

  private spawnStoneShatter(vx: number, vy: number, enemyWasBlack: boolean): void {
    const palette = enemyWasBlack
      ? ['#10b981', '#34d399', '#1e293b', '#e2e8f0', '#fde047', '#fb7185']
      : ['#ef4444', '#f59e0b', '#fef08a', '#f5e4c0', '#7dd3fc', '#ffffff'];
    for (let i = 0; i < 30; i++) {
      const ang = (Math.PI * 2 * i) / 30 + (Math.random() - 0.5) * 0.42;
      const spd = 75 + Math.random() * 185;
      this.particles.push({
        x: vx,
        y: vy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 52,
        size: 4 + Math.random() * 7,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 12,
        age: 0,
        duration: 0.52 + Math.random() * 0.34,
        color: palette[i % palette.length],
      });
    }
  }

  private spawnWeasleyFireworks(centerX = 224, centerY = 198, bursts = 3): void {
    const palettes: ReadonlyArray<ReadonlyArray<string>> = [
      ['#fde047', '#f97316', '#ef4444', '#fffbeb'],
      ['#f472b6', '#c084fc', '#fde047', '#ffffff'],
      ['#34d399', '#38bdf8', '#facc15', '#ecfdf5'],
    ];
    for (let b = 0; b < bursts; b++) {
      const bx = centerX + (Math.random() - 0.5) * 230;
      const by = Math.max(48, Math.min(340, centerY + (Math.random() - 0.5) * 190));
      const pal = palettes[b % palettes.length];
      for (let i = 0; i < 22; i++) {
        const ang = (Math.PI * 2 * i) / 22 + (Math.random() - 0.5) * 0.25;
        const spd = 75 + Math.random() * 175;
        this.particles.push({
          x: bx,
          y: by,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 55,
          size: 4.5 + Math.random() * 6,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 11,
          age: 0,
          duration: 0.62 + Math.random() * 0.42,
          color: pal[i % pal.length],
        });
      }
    }
  }

  private spawnCelebrationConfetti(): void {
    const colors = ['#facc15', '#fb7185', '#38bdf8', '#34d399', '#c084fc'];
    for (let i = 0; i < 42; i++) {
      this.particles.push({
        x: 120 + Math.random() * 440,
        y: 80 + Math.random() * 180,
        vx: (Math.random() - 0.5) * 220,
        vy: -80 - Math.random() * 140,
        size: 5 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 10,
        age: 0,
        duration: 0.75 + Math.random() * 0.45,
        color: colors[i % colors.length],
      });
    }
  }

  public renderDOM(): void {
    const box = this.root.querySelector('#puzzleArcadeDialogContent') as HTMLElement | null;
    if (!box) return;

    const dlg = this.root.querySelector('#puzzleArcadeDialog') as HTMLDialogElement | null;
    const modalInner = this.root.querySelector(
      '#puzzleArcadeDialog .pa-modal-inner'
    ) as HTMLElement | null;
    const orientRes = sharedMinigameViewport.applyDialogOrientation(dlg, modalInner, false);
    const activeBonus = this.activeBonusGame;
    const activeBonusMeta = activeBonus ? BONUS_ARCADE_META[activeBonus] : null;
    if (dlg?.dataset) {
      dlg.dataset.paActiveMode = activeBonus ?? this.mode;
      const curFold =
        orientRes.effectiveLayout === 'portrait' ||
        Boolean(globalThis.matchMedia?.('(max-height: 450px) and (orientation: landscape)').matches);
      const curDesktopWide = Boolean(globalThis.matchMedia?.('(min-width: 980px)').matches);
      dlg.dataset.paDockSig = `${orientRes.effectiveLayout}:${curFold ? 1 : 0}:${curDesktopWide ? 1 : 0}`;
    }
    modalInner?.classList.toggle('pa-great-hall-mode', !activeBonus && this.mode === 'chess');
    modalInner?.classList.toggle('pa-potions-sudoku-mode', !activeBonus && this.mode === 'sudoku');
    modalInner?.classList.toggle('pa-marauder-caro-mode', !activeBonus && this.mode === 'caro');
    modalInner?.classList.toggle('pa-bonus-embed-mode', Boolean(activeBonus));

    const modalTitle = this.root.querySelector('#puzzleArcadeDialogTitle') as HTMLElement | null;
    if (modalTitle) {
      if (this.isYuleSkinActive()) {
        this.ensureYuleArcadeAssetsLoaded();
      }

      if (activeBonusMeta) {
        modalTitle.innerHTML = `<img src="${activeBonusMeta.spriteIcon}" alt="" style="width:28px;height:28px;object-fit:contain;vertical-align:-7px;margin-right:6px;filter:drop-shadow(0 2px 3px rgba(0,0,0,0.45));" />${escapeHtml(activeBonusMeta.titleVi)}`;
      } else if (this.mode === 'chess') {
        modalTitle.innerHTML =
          '<img src="/game/trang-trai-hang-soc/paintings/plimpy_icon.webp?v=sea2" alt="" style="width:28px;height:28px;object-fit:contain;vertical-align:-7px;margin-right:6px;filter:drop-shadow(0 2px 3px rgba(0,0,0,0.5));" />Bắn Cá Hồ Đen';
      } else if (this.mode === 'sudoku') {
        modalTitle.innerHTML =
          '<img src="/game/trang-trai-hang-soc/sprites/m3_piece_scroll.webp" alt="" style="width:26px;height:26px;object-fit:contain;vertical-align:-6px;margin-right:6px;filter:drop-shadow(0 2px 3px rgba(0,0,0,0.45));" />Số Học Huyền Bí';
      } else if (this.mode === 'caro') {
        modalTitle.innerHTML =
          '<img src="/game/trang-trai-hang-soc/paintings/mines_flag.webp?v=flag1" alt="" style="width:28px;height:28px;object-fit:contain;vertical-align:-7px;margin-right:6px;filter:drop-shadow(0 2px 3px rgba(0,0,0,0.5));" />Dò Mìn Phép Thuật';
      } else if (this.mode === 'jigsaw') {
        modalTitle.innerHTML =
          '<img src="/game/trang-trai-hang-soc/sprites/ui_icon_jigsaw.webp" alt="" style="width:28px;height:28px;object-fit:contain;vertical-align:-7px;margin-right:6px;filter:drop-shadow(0 2px 3px rgba(0,0,0,0.45));" />Tranh Ghép Phép Thuật';
      } else {
        modalTitle.innerHTML =
          '<img src="/game/trang-trai-hang-soc/sprites/beast_niffler.webp" alt="" style="width:28px;height:28px;object-fit:contain;vertical-align:-7px;margin-right:6px;filter:drop-shadow(0 2px 3px rgba(0,0,0,0.45));" />Sinh Vật Huyền Bí';
      }
    }

    const st = this.sim.state;
    const talismanQty = this.sim.getPhoenixTalismanCount();
    const talismanDisp = st.sandboxMode ? '∞' : String(talismanQty);
    const talismanDaily = this.sim.getPhoenixTalismanDailyStatus();
    const usedTodayInMode = talismanDaily.usedByGame[this.mode] === true;
    const talismanTooltip = usedTodayInMode
      ? `Bùa Phượng Hoàng — Đã dùng 1/1 lượt hôm nay ở môn này (${talismanDaily.usedCount}/${talismanDaily.maxDaily} môn hôm nay, mở lại sau 00:00)`
      : `Bùa Phượng Hoàng — Tối đa 1 lần/môn/ngày (Đã dùng ${talismanDaily.usedCount}/${talismanDaily.maxDaily} môn hôm nay)`;
    const reqTrial = this.sim.getRequiredLevelTrial();
    const curInfo = this.sim.getDisciplineStageInfo(this.mode);
    const isScoredMode = isScoredLeaderboardGame(this.mode);
    const activeModeRank = isScoredMode ? this.sim.getPlayerMinigameRank(this.mode, 'valley') : 0;

    // the level bar (hpvn/levelBar.ts): stage number, one sub line, the figures; a loss sets `stageAlert` (+ the rescue action)
    let stageSub = '';
    let stageStats = '';
    let stageAlert: string | undefined;
    let stageAction = '';
    let canActiveTalisman = false;
    const rescueBtn = (can: boolean): string =>
      can ? `<button id="btnPaRescuePhoenixTalisman" type="button" class="pa-tool-btn talisman hs-lv-act">Bùa ×${talismanDisp}</button>` : '';
    const timeIcon = lvIcon('res_time_sand');
    let controlsHtml = '';
    let statusBannerHtml = '';

    const socialState = this.sim.ensureNeighborSocial();
    const activeStageNum = this.getActiveEngineStage();
    const bossMeta = getMilestoneBossMeta(activeStageNum);
    if (bossMeta) {
      statusBannerHtml += `
        <div class="pa-boss-strip">
          <span class="pa-boss-crown">👑 TRÙM MỐC ${activeStageNum}</span>
          <span class="pa-boss-text"><strong>${escapeHtml(bossMeta.bossGuardianVi)}</strong> • <em>${escapeHtml(bossMeta.mechanicTagVi)}</em></span>
        </div>
      `;
    }
    const mySosArcade =
      !this.rescueContext &&
      socialState.playerMinigameSos &&
      !socialState.playerMinigameSos.claimed &&
      socialState.playerMinigameSos.kind === this.mode &&
      socialState.playerMinigameSos.stage === activeStageNum
        ? socialState.playerMinigameSos
        : null;
    const rescuesReceivedLeft = Math.max(
      0,
      MAX_DAILY_MINIGAME_RESCUES - socialState.dailyRescuesReceivedCount
    );

    if (this.rescueContext) {
      statusBannerHtml += `
        <div class="pa-trial-strip urgent">
          <span>⚔️ <strong>CỨU MÀN ${this.rescueContext.stage}</strong> (${escapeHtml(this.rescueContext.neighborEmoji)} <strong class="hs-raw">${escapeHtml(this.rescueContext.neighborName)}</strong>) • <strong>+3 🍀 + 95 Sickle</strong></span>
        </div>
      `;
    } else if (mySosArcade) {
      if (mySosArcade.rescuedAt) {
        statusBannerHtml += `
          <div class="pa-trial-strip done">
            <span>🎉 <strong>${escapeHtml(mySosArcade.rescuerEmoji ?? '🦉')} ${escapeHtml(mySosArcade.rescuerName ?? 'Hàng xóm')}</strong> đã cứu Màn ${mySosArcade.stage}!</span>
            <button type="button" id="btnPaClaimSosRescue" class="pa-mini-pill active">🎉 Qua Màn</button>
          </div>
        `;
      } else {
        statusBannerHtml += `
          <div class="pa-trial-strip">
            <span>🦉 Đang gọi cứu viện <strong>Màn ${mySosArcade.stage}</strong>...</span>
          </div>
        `;
      }
    }

    if (this.mode === 'sudoku' && this.sudokuEngine) {
      const se = this.sudokuEngine;
      stageSub = escapeHtml(se.classicDifficultyVi);
      stageStats =
        lvStat('Đã điền', `<strong id="paSudokuFilled">${se.filledCount}/81</strong>`) +
        lvStat('Lỗi', `<strong id="paSudokuMistakes" class="${se.mistakesCount > 0 ? 'pa-err-inline' : ''}">${se.mistakesCount}/${se.maxMistakes}</strong>`, LV_MISTAKE);
      const canSudokuHint =
        se.status === 'playing' && (st.sandboxMode || se.freeHintsLeft + se.paidHintsLeft > 0);
      const talismanLocked = se.talismanUsed || usedTodayInMode;
      const canTalisman =
        (se.status === 'playing' || se.status === 'lost') &&
        !talismanLocked &&
        (st.sandboxMode || talismanQty > 0);
      canActiveTalisman = canTalisman;
      const hintCostLbl = st.sandboxMode
        ? '∞'
        : se.freeHintsLeft > 0
          ? `${se.freeHintsLeft}`
          : se.paidHintsLeft > 0
            ? `${se.hintGoldCost} Sickle`
            : '0';
      controlsHtml = `
        <button id="btnPaSudokuUndo" type="button" class="pa-tool-btn" ${!se.canUndo ? 'disabled' : ''} title="Hoàn tác bước vừa điền (Z)">
          ↩️ Hoàn Tác
        </button>
        <button id="btnPaSudokuPencil" type="button" class="pa-tool-btn ${se.pencilMode ? 'active' : ''}" aria-pressed="${se.pencilMode}" ${se.status !== 'playing' ? 'disabled' : ''} title="Bật/tắt chế độ ghi chú bút chì 1–9 (N)">
          ✏️ Ghi Chú${se.pencilMode ? ' ✓' : ''}
        </button>
        <button id="btnPaSudokuClear" type="button" class="pa-tool-btn ${se.eraseMode ? 'active' : ''}" aria-pressed="${se.eraseMode}" ${se.status !== 'playing' && se.status !== 'lost' ? 'disabled' : ''} title="Xoá ô đang chọn hoặc bật tẩy (Del / Backspace)">
          🧹 Xoá${se.eraseMode ? ' ✓' : ''}
        </button>
        <button id="btnPaSudokuHint" type="button" class="pa-tool-btn gold" ${!canSudokuHint ? 'disabled' : ''} title="Điền đúng 1 ô trên bảng (H)">
          💡 Gợi Ý <span class="pa-cost-pill">${hintCostLbl}</span>
        </button>
        <button id="btnPaPhoenixTalisman" type="button" class="pa-tool-btn talisman" ${!canTalisman ? 'disabled' : ''} title="${talismanTooltip}">
          🔥 Bùa <span class="pa-cost-pill">${talismanLocked ? '✓ 1/1' : `×${talismanDisp}`}</span>
        </button>
        <button id="btnPaRestart" type="button" class="pa-tool-btn">
          🔄 Ván Mới
        </button>
      `;
      if (se.status === 'lost') {
        stageAlert = `Sai ${se.mistakesCount}/${se.maxMistakes} · Hoàn Tác hoặc Xoá`;
        stageAction = rescueBtn(canTalisman);
      } else if (se.fullBoardMismatch) {
        stageAlert = `Kín 81/81 nhưng chưa đúng · ${se.mistakesCount}/${se.maxMistakes}`;
      }
    } else if (this.mode === 'caro' && this.minesEngine) {
      const me = this.minesEngine;
      stageSub = `${me.rows}×${me.cols} · Khiên ${st.sandboxMode ? '∞' : me.shieldsLeft}`;
      const flagStatIcon =
        '<img class="hs-ico" src="/game/trang-trai-hang-soc/paintings/mines_flag.webp?v=flag1" alt="" aria-hidden="true">';
      stageStats =
        lvStat(
          'Cờ cắm',
          `<strong id="paMinesFlags">${me.flaggedCount}/${me.totalMines}</strong>`,
          flagStatIcon
        ) +
        lvStat('Mìn còn', `<strong id="paMinesLeft">${me.remainingMinesCount}</strong>`, lvIcon('m3_sp_bomb')) +
        lvStat('Đã mở', `<strong id="paMinesProgress">${me.revealedSafeCount}/${me.safeCellCount}</strong>`, lvIcon('m3_icon_star'));
      const canMinesHint =
        me.status === 'playing' && (st.sandboxMode || me.freeHintsLeft + me.paidHintsLeft > 0);
      const talismanLocked = me.talismanUsed || usedTodayInMode;
      const canTalisman =
        (me.status === 'playing' || me.status === 'lost') &&
        !talismanLocked &&
        (st.sandboxMode || talismanQty > 0);
      canActiveTalisman = canTalisman;
      const hintLbl = st.sandboxMode
        ? '∞'
        : me.freeHintsLeft > 0
          ? `${me.freeHintsLeft}`
          : me.paidHintsLeft > 0
            ? `${me.hintGoldCost} Sickle`
            : '0';
      controlsHtml = `
        <div class="pa-submode-switch" role="group" aria-label="Chế độ mở ô hoặc cắm cờ">
          <button id="btnPaMinesDig" type="button" class="pa-mini-pill ${!me.flagMode ? 'active' : ''}" aria-pressed="${!me.flagMode}" ${me.status !== 'playing' ? 'disabled' : ''} title="Chế độ Mở Ô: chạm ô để mở (F)">🪄 Mở Ô</button>
          <button id="btnPaMinesFlag" type="button" class="pa-mini-pill ${me.flagMode ? 'active' : ''}" aria-pressed="${me.flagMode}" ${me.status !== 'playing' ? 'disabled' : ''} title="Chế độ Cắm Cờ: chạm ô để cắm hoặc gỡ cờ đánh dấu (F)"><span class="pa-ico"><img class="hs-ico" src="/game/trang-trai-hang-soc/paintings/mines_flag.webp?v=flag1" alt="" aria-hidden="true" draggable="false"></span>Cắm Cờ</button>
        </div>
        <button id="btnPaMinesHint" type="button" class="pa-tool-btn gold" ${!canMinesHint ? 'disabled' : ''} title="Dò và mở an toàn 1 ô trên Bản Đồ Đạo Tặc (H)">
          🪄 Dò An Toàn <span class="pa-cost-pill">${hintLbl}</span>
        </button>
        <button id="btnPaPhoenixTalisman" type="button" class="pa-tool-btn talisman" ${!canTalisman ? 'disabled' : ''} title="${talismanTooltip}">
          🔥 Bùa <span class="pa-cost-pill">${talismanLocked ? '✓ 1/1' : `×${talismanDisp}`}</span>
        </button>
        <button id="btnPaRestart" type="button" class="pa-tool-btn">
          🔄 Ván Mới
        </button>
      `;
      if (me.status === 'lost') {
        const minesRev = me.getTurningPointReview();
        stageAlert = 'Chạm mìn nổ';
        stageAction = rescueBtn(canTalisman);
        if (minesRev) statusBannerHtml += `<div class="pa-alert-strip">${this.renderTurningPointCardHtml(minesRev)}</div>`;
      }
    } else if (this.mode === 'chess' && this.fishEngine) {
      const fe = this.fishEngine;
      const isCompactFishBar = this.isMobileBoardLayout();
      const activeWeaponText =
        fe.activeWeaponTimer > 0 && fe.activeWeapon !== 'normal'
          ? isCompactFishBar
            ? `${fe.activeWeaponDef.shortVi} ${Math.ceil(fe.activeWeaponTimer)}s`
            : `${fe.activeWeaponDef.shortVi} (${Math.ceil(fe.activeWeaponTimer)}s)`
          : 'Ngọc ∞';
      if (isCompactFishBar) {
        stageSub = `<span id="paFishSub">Đũa ×${fe.cannonTier}</span> · <span id="paFishAmmo">${escapeHtml(activeWeaponText)}</span>`;
        stageStats =
          lvStat('Thời gian', `<strong id="paFishTimer" class="${!st.sandboxMode && fe.isTimeCritical ? 'pa-err-inline' : ''}">${st.sandboxMode ? '∞' : fe.formatRemainingTime()}</strong>`, timeIcon) +
          lvStat('Điểm', `<strong id="paFishScore">${fe.score.toLocaleString('vi-VN')}/${fe.targetScore.toLocaleString('vi-VN')}</strong>`, lvIcon('m3_icon_star'));
      } else {
        stageSub = `<span id="paFishSub">Đũa ×${fe.cannonTier} · Combo ×${Math.max(1, fe.combo)}</span>`;
        stageStats =
          lvStat('Thời gian', `<strong id="paFishTimer" class="${!st.sandboxMode && fe.isTimeCritical ? 'pa-err-inline' : ''}">${st.sandboxMode ? '∞' : fe.formatRemainingTime()}</strong>`, timeIcon) +
          lvStat('Điểm', `<strong id="paFishScore">${fe.score.toLocaleString('vi-VN')}/${fe.targetScore.toLocaleString('vi-VN')}</strong>`, lvIcon('m3_icon_star')) +
          lvStat('Loại đạn', `<strong id="paFishAmmo">${escapeHtml(activeWeaponText)}</strong>`, lvIcon('m3_gem_sapphire'));
      }
      const canFishSkill =
        fe.status === 'playing' && (st.sandboxMode || fe.freeSkillsLeft + fe.paidSkillsLeft > 0);
      const talismanLocked = fe.talismanUsed || usedTodayInMode;
      const canTalisman =
        (fe.status === 'playing' || fe.status === 'lost') &&
        !talismanLocked &&
        (st.sandboxMode || talismanQty > 0);
      canActiveTalisman = canTalisman;
      const skillLbl = st.sandboxMode
        ? '∞'
        : fe.freeSkillsLeft > 0
          ? `${fe.freeSkillsLeft}`
          : fe.paidSkillsLeft > 0
            ? `${fe.skillGoldCost} Sickle`
            : '0';
      controlsHtml = `
        <button id="btnPaFishAuto" type="button" class="pa-tool-btn ${fe.autoFire ? 'active' : ''}" aria-pressed="${fe.autoFire}" ${fe.status !== 'playing' ? 'disabled' : ''} title="Bật/tắt chế độ Đài Đũa bắn liên tục tự động (A)"><span class="pa-ico"><img class="hs-ico" src="/game/trang-trai-hang-soc/sprites/m3_gem_sapphire.webp" alt="" aria-hidden="true" draggable="false"></span>Liên Thanh <span class="pa-cost-pill">${fe.autoFire ? 'BẬT' : 'TẮT'}</span></button>
        <button id="btnPaFishPower" type="button" class="pa-tool-btn ${fe.cannonTier > 1 ? 'active' : ''}" ${fe.status !== 'playing' ? 'disabled' : ''} title="Đổi bậc Đũa Phép ×1 / ×2 / ×3 (C)"><span class="pa-ico"><img class="hs-ico" src="/game/trang-trai-hang-soc/sprites/ui_icon_hammer_wand.webp" alt="" aria-hidden="true" draggable="false"></span>Đũa Phép <span class="pa-cost-pill">×${fe.cannonTier}</span></button>
        <button id="btnPaFishSkill" type="button" class="pa-tool-btn gold" ${!canFishSkill ? 'disabled' : ''} title="Băng Phong Glacius đóng băng toàn Hồ Đen (H)"><span class="pa-ico"><img class="hs-ico" src="/game/trang-trai-hang-soc/sprites/m3_obs_ice.webp" alt="" aria-hidden="true" draggable="false"></span>Băng Phong <span class="pa-cost-pill">${skillLbl}</span></button>
        <button id="btnPaPhoenixTalisman" type="button" class="pa-tool-btn talisman" ${!canTalisman ? 'disabled' : ''} title="${talismanTooltip}">
          🔥 Bùa <span class="pa-cost-pill">${talismanLocked ? '✓ 1/1' : `×${talismanDisp}`}</span>
        </button>
        <button id="btnPaRestart" type="button" class="pa-tool-btn">
          🔄 Ván Mới
        </button>
      `;
      if (fe.status === 'lost') {
        const fishRev = fe.getTurningPointReview();
        stageAlert =
          fe.score >= fe.targetScore && !fe.allMissionsCompleted
            ? `Hết giờ · Chưa xong nhiệm vụ (${fe.completedMissionsCount}/${fe.missions.length})`
            : `Hết giờ · ${fe.score.toLocaleString('vi-VN')}/${fe.targetScore.toLocaleString('vi-VN')} điểm · NV ${fe.completedMissionsCount}/${fe.missions.length}`;
        stageAction = rescueBtn(canTalisman);
        if (fishRev) statusBannerHtml += `<div class="pa-alert-strip">${this.renderTurningPointCardHtml(fishRev)}</div>`;
      }
      statusBannerHtml += this.renderFishMissionsBarHtml(fe);
    } else if (this.mode === 'blocks' && this.onetEngine) {
      const oe = this.onetEngine;
      const om = this.computeOnetBoardMetrics(oe);
      const visualShift = getVisualOnetShiftSpec(
        oe.shiftMode,
        om.transposed,
        sharedMinigameViewport.getState('blocks').boardQuarterTurns
      );
      // the shift direction is the board's rule: it tags the sub line (a fourth cell does not fit 360px beside «Màn 7777/7777»)
      stageSub = `${oe.rows}×${oe.cols} · <span id="paOnetShiftTag" class="hs-lv-tag" data-shift-raw="${escapeHtml(visualShift.badgeVi)}">${escapeHtml(visualShift.badgeVi)}</span>`;
      stageStats =
        lvStat('Thời gian', `<strong id="paOnetTimer" class="${!st.sandboxMode && oe.isTimeCritical ? 'pa-err-inline' : ''}">${st.sandboxMode ? '∞' : oe.formatRemainingTime()}</strong>`, timeIcon) +
        lvStat('Lượt đổi', `<strong id="paOnetLives" class="${!st.sandboxMode && oe.lives <= 2 ? 'pa-err-inline' : ''}">${st.sandboxMode ? '∞' : oe.lives}</strong>`, lvIcon('m3_icon_heart')) +
        lvStat('Cặp đã nối', `<strong id="paOnetProgress">${oe.matchedPairs}/${oe.totalPairs}</strong>`, lvIcon('ui_icon_jigsaw'));
      const canHint =
        oe.status === 'playing' && (st.sandboxMode || oe.freeHintsLeft + oe.paidHintsLeft > 0);
      const canShuffle =
        (oe.status === 'playing' || (oe.status === 'lost' && oe.lossReason !== 'timeout')) &&
        (st.sandboxMode || oe.lives + oe.paidShufflesLeft > 0);
      const talismanLocked = oe.talismanUsed || usedTodayInMode;
      const canTalisman =
        (oe.status === 'playing' || oe.status === 'lost') &&
        !talismanLocked &&
        (st.sandboxMode || talismanQty > 0);
      canActiveTalisman = canTalisman;
      const hintCostLbl = st.sandboxMode
        ? '∞'
        : oe.freeHintsLeft > 0
          ? `${oe.freeHintsLeft}`
          : oe.paidHintsLeft > 0
            ? `${oe.hintGoldCost} Sickle`
            : '0';
      const shuffleCostLbl = st.sandboxMode
        ? '❤️∞'
        : oe.lives > 0
          ? `❤️${oe.lives}`
          : oe.paidShufflesLeft > 0
            ? `${oe.shuffleGoldCost} Sickle`
            : '0';
      controlsHtml = `
        <button id="btnPaOnetHint" type="button" class="pa-tool-btn gold" ${!canHint ? 'disabled' : ''} title="Dò Cặp (H)">
          🔍 Dò <span class="pa-cost-pill">${hintCostLbl}</span>
        </button>
        <button id="btnPaOnetShuffle" type="button" class="pa-tool-btn" ${!canShuffle ? 'disabled' : ''} title="Đổi Vị Trí Bàn Cờ (S)">
          🔀 Đổi <span class="pa-cost-pill">${shuffleCostLbl}</span>
        </button>
        <button id="btnPaPhoenixTalisman" type="button" class="pa-tool-btn talisman" ${!canTalisman ? 'disabled' : ''} title="${talismanTooltip}">
          🔥 Bùa <span class="pa-cost-pill">${talismanLocked ? '✓ 1/1' : `×${talismanDisp}`}</span>
        </button>
        <button id="btnPaRestart" type="button" class="pa-tool-btn">
          🔄 Ván Mới
        </button>
      `;
      if (oe.status === 'lost') {
        stageAlert = oe.lossReason === 'timeout' ? `Hết giờ · còn ${oe.remainingPairs} cặp` : 'Hết đường nối';
        stageAction = rescueBtn(canTalisman);
      }
    } else if (this.mode === 'jigsaw' && this.jigsawEngine) {
      const je = this.jigsawEngine;
      stageSub = `${je.rows}×${je.cols} · ${escapeHtml(je.artwork.titleVi)}`;
      stageStats =
        lvStat('Thời gian', `<strong id="paJigsawTimer" class="${!st.sandboxMode && je.isTimeCritical ? 'pa-err-inline' : ''}">${st.sandboxMode ? '∞' : je.formatRemainingTime()}</strong>`, timeIcon) +
        lvStat('Mảnh đã ghép', `<strong id="paJigsawProgress">${je.lockedCount.toLocaleString('vi-VN')}/${je.totalPieces.toLocaleString('vi-VN')}</strong>`, lvIcon('ui_icon_jigsaw'));
      const canHint =
        je.status === 'playing' && (st.sandboxMode || je.freeHintsLeft + je.paidHintsLeft > 0);
      const talismanLocked = je.talismanUsed || usedTodayInMode;
      const canTalisman =
        (je.status === 'playing' || je.status === 'lost') &&
        !talismanLocked &&
        (st.sandboxMode || talismanQty > 0);
      canActiveTalisman = canTalisman;
      const hintCostLbl = st.sandboxMode
        ? '∞'
        : je.freeHintsLeft > 0
          ? `${je.freeHintsLeft}`
          : je.paidHintsLeft > 0
            ? `${je.hintGoldCost} Sickle`
            : '0';
      controlsHtml = `
        <button id="btnPaJigsawPreview" type="button" class="pa-tool-btn ${je.showGhostPreview ? 'active' : ''}" aria-pressed="${je.showGhostPreview}" ${je.status !== 'playing' ? 'disabled' : ''} title="Bật/tắt ảnh mẫu mờ trên khung tranh (P)">
          👁️ Mẫu${je.showGhostPreview ? ' ✓' : ''}
        </button>
        <button id="btnPaJigsawHint" type="button" class="pa-tool-btn gold" ${!canHint ? 'disabled' : ''} title="Tự khớp chuẩn mảnh tranh vào khung (H)">
          💡 Gợi Ý <span class="pa-cost-pill">${hintCostLbl}</span>
        </button>
        <button id="btnPaJigsawTidy" type="button" class="pa-tool-btn" ${je.status !== 'playing' ? 'disabled' : ''} title="Thu gọn các mảnh đơn lẻ trên mặt bàn về khay (T)">
          🧹 Gọn Bàn
        </button>
        <button id="btnPaPhoenixTalisman" type="button" class="pa-tool-btn talisman" ${!canTalisman ? 'disabled' : ''} title="${talismanTooltip}">
          🔥 Bùa <span class="pa-cost-pill">${talismanLocked ? '✓ 1/1' : `×${talismanDisp}`}</span>
        </button>
        <button id="btnPaRestart" type="button" class="pa-tool-btn">
          🔄 Ván Mới
        </button>
      `;
      if (je.status === 'lost') {
        const jigRev = je.getTurningPointReview();
        stageAlert = `Hết giờ · còn ${je.remainingPieces.toLocaleString('vi-VN')} mảnh`;
        stageAction = rescueBtn(canTalisman);
        if (jigRev) statusBannerHtml += `<div class="pa-alert-strip">${this.renderTurningPointCardHtml(jigRev)}</div>`;
      }
    }

    if (!this.rescueContext && !this.victorySummary) {
      controlsHtml += mySosArcade?.rescuedAt
        ? `
          <button id="btnPaSideClaimSos" type="button" class="pa-tool-btn active">
            🎉 Qua Màn!
          </button>
        `
        : `
          <button id="btnPaAskFriendSos" type="button" class="pa-tool-btn" ${rescuesReceivedLeft <= 0 && !mySosArcade ? 'disabled' : ''} title="Nhờ bạn bè giải cứu">
            ${mySosArcade ? '🦉 Đang gọi' : `🆘 Cứu ${rescuesReceivedLeft}/${MAX_DAILY_MINIGAME_RESCUES}`}
          </button>
        `;
    }

    let inspectReturnBarHtml = '';
    let victoryOverlayHtml = '';
    if (this.rescueContext && this.rescueVictoryOutcome) {
      const rv = this.rescueVictoryOutcome;
      victoryOverlayHtml = `
        <div class="pa-victory-overlay" role="region" aria-label="Giải cứu thành công">
          <div class="pa-victory-card">
            <div class="pa-victory-title">
              Cứu <span class="hs-raw">${escapeHtml(this.rescueContext.neighborName)}</span> · Xong
            </div>
            <div class="m3-reward-badges">
              <span class="m3-reward-chip star">+${rv.tokensEarned} Huy hiệu</span>
              <span class="m3-reward-chip">+${rv.goldEarned} Sickle</span>
              <span class="m3-reward-chip">+${rv.xpEarned} XP</span>
              ${
                rv.buildReduction && rv.buildReduction.reducedSec > 0
                  ? `<span class="m3-reward-chip">Xây −${formatDurationCompactVi(rv.buildReduction.reducedSec)}</span>`
                  : ''
              }
            </div>
            <div class="pa-victory-actions">
              <button id="btnPaBackToPark" type="button" class="brass-btn gold-cta">Về vườn</button>
            </div>
          </div>
        </div>
      `;
    } else if (this.victorySummary) {
      const vs = this.victorySummary;
      const winReview = this.getActiveTurningPointReview();

      const isStagePeakWin = curInfo.isMaxed || activeStageNum >= MAX_MINIGAME_STAGE;

      if (this.inspectingTurningPoint && winReview) {
        inspectReturnBarHtml = `
          <div class="pa-inspect-return-bar" role="region" aria-label="Đang soi Gương Chiếu Hậu Pháp Thuật">
            <span>${escapeHtml(winReview.playedCoordVi)} → <strong>${escapeHtml(winReview.recommendedCoordVi)}</strong></span>
            <div class="pa-inspect-return-actions">
              <button id="btnPaReturnVictoryCard" type="button" class="brass-btn gold-cta">Bảng thưởng</button>
              <button id="btnPaNextStage" type="button" class="brass-btn">${isStagePeakWin ? 'Chơi lại' : `Màn ${vs.nextStage}`}</button>
            </div>
          </div>
        `;
      } else {
        victoryOverlayHtml = `
          <div class="pa-victory-overlay" role="region" aria-label="Hoàn thành màn giải đố">
            <div class="pa-victory-card">
              <div class="pa-victory-title">${
                isStagePeakWin
                  ? `${MAX_MINIGAME_STAGE}/${MAX_MINIGAME_STAGE} · Xong`
                  : `Màn ${activeStageNum} · Xong`
              }</div>
              <div class="m3-reward-badges">
                ${
                  vs.starsEarned > 0
                    ? `<span class="m3-reward-chip star">+${vs.starsEarned} ★</span>`
                    : isStagePeakWin
                      ? `<span class="m3-reward-chip star">${MAX_MINIGAME_STAGE}/${MAX_MINIGAME_STAGE}</span>`
                      : ''
                }
                ${vs.goldEarned > 0 ? `<span class="m3-reward-chip">+${vs.goldEarned} Sickle</span>` : ''} <!-- HPVN: Sickle reward -->
                ${
                  vs.specialtyReward
                    ? `<span class="m3-reward-chip specialty" title="${escapeHtml(vs.specialtyReward.detailToastVi)}">${escapeHtml(vs.specialtyReward.badgeLabelVi)}</span>`
                    : ''
                }
                ${
                  this.mode === 'jigsaw' && this.jigsawEngine
                    ? `<span class="m3-reward-chip pa-victory-art">${escapeHtml(this.jigsawEngine.artwork.titleVi)}</span>`
                    : ''
                }
              </div>
              ${winReview ? this.renderTurningPointCardHtml(winReview, true) : ''}
              <div class="pa-victory-actions">
                <button id="btnPaNextStage" type="button" class="brass-btn gold-cta">
                  ${isStagePeakWin ? `Chơi lại` : `Màn ${vs.nextStage}`}
                </button>
                ${
                  isScoredMode
                    ? `<button id="btnPaVictoryLeaderboard" type="button" class="brass-btn">Hạng ${activeModeRank}</button>`
                    : ''
                }
                <button id="btnPaBackToPark" type="button" class="brass-btn">Về vườn · ${st.sandboxMode ? '∞' : st.match3.stars} ★</button>
                ${winReview?.highlightCells.length ? '<button id="btnPaVictoryReviewInspect" type="button" class="brass-btn">Soi bàn</button>' : ''}
              </div>
            </div>
          </div>
        `;
      }
    }

    const trialBadgeFor = (kind: PuzzleArcadeMode | 'match3'): string => {
      if (!reqTrial || st.sandboxMode || this.sim.isHeadmasterPreview) return '';
      if (reqTrial.kind !== kind) return '';
      return `<span class="pa-tab-trial" role="img" aria-label="Môn Đề Cử"></span>`; // HPVN: a red dot; the stage line names it
    };

    const fmtTabLv = (kind: PuzzleArcadeMode | 'match3'): string => {
      const inf = this.sim.getDisciplineStageInfo(kind);
      return inf.isMaxed ? `👑${inf.maxStage}` : `${inf.currentStage}/${inf.maxStage}`;
    };

    const isFailedNow =
      !activeBonus &&
      ((this.mode === 'sudoku' && this.sudokuEngine?.status === 'lost') ||
        (this.mode === 'blocks' && this.onetEngine?.status === 'lost') ||
        (this.mode === 'jigsaw' && this.jigsawEngine?.status === 'lost') ||
        (this.mode === 'caro' && this.minesEngine?.status === 'lost') ||
        (this.mode === 'chess' && this.fishEngine?.status === 'lost'));
    if (isFailedNow && !this.lossStreakResetForStage && !this.rescueContext) {
      this.lossStreakResetForStage = true;
      this.sim.resetExamWinStreak();
      this.sim.recordMinigamePlay(this.mode);
    }
    if (isFailedNow && !this.victorySummary && !this.rescueVictoryOutcome && !inspectReturnBarHtml) {
      inspectReturnBarHtml = `
        <div class="pa-inspect-return-bar pa-loss-return-bar" role="region" aria-label="Kết thúc lượt chơi">
          <span>${escapeHtml(stageAlert ?? 'Chưa qua màn')} · Màn ${activeStageNum}</span>
          <div class="pa-inspect-return-actions">
            ${canActiveTalisman ? `<button id="btnPaLossTalisman" type="button" class="brass-btn">Bùa ×${talismanDisp}</button>` : ''}
            <button id="btnPaLossRetry" type="button" class="brass-btn gold-cta">Chơi Lại</button>
            <button id="btnPaLossHome" type="button" class="brass-btn">Về vườn</button>
          </div>
        </div>
      `;
    }

    const paKit = this.sim.getMollySupplyForMinigame(this.mode);
    const paSynergyDockHtml = activeBonus
      ? ''
      : `
      <div class="aaa-synergy-dock" role="region" aria-label="Hộp Tiếp Tế Bà Molly">
        <button
          id="btnPaSnackApplePie"
          type="button"
          class="aaa-snack-btn"
          ${this.snackPieUsedThisAttempt || this.victoryClaimed || !paKit.ready ? 'disabled' : ''}
          title="${escapeHtml(paKit.tooltipVi)}"
        >
          <img src="/game/trang-trai-hang-soc/sprites/ui_icon_pie_ready.webp" alt="" width="20" height="20" class="aaa-synergy-sprite" />
          <span><span class="aaa-lbl-full">${escapeHtml(paKit.shortLabelVi)} </span><strong>${this.snackPieUsedThisAttempt ? '✓' : st.sandboxMode ? '∞' : `×${paKit.haveQty}`}</strong></span>
        </button>
      </div>
    `;

    // HPVN: portrait = pie and companion join the tool row under the board, so the board gets their row; desktop (≥980px)
    // too, so the dock keeps room for the game list (main.css «desktop minigame frame»)
    const synergyInControls =
      (this.root.querySelector('#puzzleArcadeDialog') as HTMLElement | null)?.dataset?.mgLayout === 'portrait' ||
      globalThis.matchMedia?.('(min-width: 980px)').matches ||
      globalThis.matchMedia?.('(max-height: 450px) and (orientation: landscape)').matches;

    if (!activeBonus && this.mode === 'jigsaw') {
      this.cleanupJigsawTrayDrag();
      this.captureJigsawTrayScrollState();
    }

    const bonusTabsHtml = this.bonusBridge.buildTabsHtml();
    const bonusMarkup = activeBonus ? this.bonusBridge.buildViewMarkup() : null;

    let renderedLevelBarHtml = '';
    let renderedStageViewportHtml = '';
    let renderedControlsBarHtml = '';

    if (activeBonus && bonusMarkup) {
      renderedLevelBarHtml = bonusMarkup.levelBarHtml;
      renderedStageViewportHtml = bonusMarkup.stageViewportHtml;
      renderedControlsBarHtml = bonusMarkup.controlsBarHtml;
    } else {
      renderedLevelBarHtml = levelBarHtml({
        stage: `Màn ${activeStageNum}/${MAX_MINIGAME_STAGE}`,
        sub: `${trialBadgeFor(this.mode) ? 'Đề cử · ' : ''}${stageSub}`,
        stats: stageStats,
        alert: stageAlert,
        action: stageAction,
      });
      renderedStageViewportHtml = `
        <div class="pa-stage-viewport ${this.mode === 'jigsaw' ? 'pa-jigsaw-stage-viewport' : ''}">
          <div class="mg-stage-pan-area">
            <div class="pa-canvas-shell" data-pa-board-mode="${this.mode}">
              <canvas id="paBoardCanvas" width="${this.getVirtualCanvasSize().w}" height="${this.getVirtualCanvasSize().h}" aria-label="Bàn chơi Đại Sảnh Khảo Thí Phép Thuật"></canvas>
              ${inspectReturnBarHtml}
            </div>
          </div>
          ${this.mode === 'jigsaw' ? '<div id="paJigsawTrayDock" class="pa-jigsaw-tray-dock" role="region" aria-label="Khay mảnh ghép thông minh"></div>' : ''}
        </div>
      `;
      renderedControlsBarHtml = `
        <div class="pa-controls-bar">
          ${controlsHtml}
          ${synergyInControls ? paSynergyDockHtml : ''}
        </div>
      `;
    }

    box.innerHTML = `
      <div class="pa-layout-shell" data-pa-active-mode="${activeBonus ?? this.mode}" data-pa-bonus-active="${activeBonus ? 'true' : 'false'}">
        <aside class="pa-side-dock" aria-label="Bảng chọn trò chơi và công cụ">
          <div class="pa-top-bar">
            <div class="pa-dock-head-row">
              <div class="pa-currencies">
                <span class="m3-res-chip" title="Sao Phép Thuật">
                  <img src="/game/trang-trai-hang-soc/sprites/m3_icon_star.webp" alt="Sao" class="m3-res-icon" />
                  <strong id="paStarsText">${st.sandboxMode ? '∞' : compactSickle(st.match3.stars)}</strong>
                </span>
                <span class="m3-res-chip" title="Cát Xoay Thời Gian">
                  <img src="/game/trang-trai-hang-soc/sprites/res_time_sand.webp" alt="" class="m3-res-icon" />
                  <strong id="paSandText">${st.sandboxMode ? '∞' : st.timeSand}</strong>
                </span>
                <span class="m3-res-chip" title="Sickle">
                  <span class="g-coin" style="font-size:11px;">S</span>
                  <strong id="paGoldText">${st.sandboxMode ? '∞' : compactSickle(st.galleons)}</strong>
                </span>
                <span class="m3-res-chip" title="Bùa Phượng Hoàng">
                  <img src="/game/trang-trai-hang-soc/sprites/beast_phoenix.webp" alt="" class="m3-res-icon" /><!-- HPVN: no emoji -->
                  <strong id="paTalismanText">${talismanDisp}</strong>
                </span>
                <button id="btnPaToggleYuleSkin" type="button" class="m3-res-chip yule-skin-toggle-pill ${this.isYuleSkinActive() ? 'is-yule-active' : ''}" aria-pressed="${this.isYuleSkinActive()}" title="Bật/Tắt giao diện Giáng Sinh">
                  <span>Noel</span>
                </button>
              </div>
              <button id="btnPaOpenLeaderboard" type="button" class="minigame-lb-chip" title="${isScoredMode ? 'Bảng Xếp Hạng môn này' : 'Bảng Xếp Hạng 7 Môn Tính Điểm (Bùa Gặt • Dò Mìn • Số Học • Bắn Cá • Sinh Vật • Tranh Ghép • Nông Trại)'}">
                <img src="/game/trang-trai-hang-soc/sprites/ui_trophy_cup.webp" alt="" class="m3-res-icon" />
                <strong id="paRankText">${isScoredMode ? `#${compactSickle(activeModeRank)}` : '7 Môn'}</strong>
              </button>
              <form method="dialog" class="pa-inline-close-form">
                <button type="submit" value="close" class="brass-btn pa-inline-close-btn" title="Về Trang Trại (Esc)" aria-label="Về Trang Trại"><img src="/game/trang-trai-hang-soc/sprites/burrow_house_canon.webp" alt="" class="m3-res-icon pa-close-home-ico" aria-hidden="true" /><span class="pa-close-home-lbl">Về vườn</span></button>
              </form>
            </div>

            <div class="pa-mode-tabs-wrap">
              <div class="pa-mode-tabs" role="tablist"${globalThis.matchMedia?.('(min-width: 980px)').matches ? ' aria-orientation="vertical"' : ''} aria-label="Chọn môn khảo thí phép thuật Hogwarts" ${this.rescueContext ? 'style="opacity:0.65;pointer-events:none;"' : ''}>
                ${buildBonusArcadeTabGroupLabelHtml('Cúp 4 Nhà (6)', false)}
                <button type="button" role="tab" aria-selected="${!activeBonus && this.mode === 'caro'}" data-pa-mode="caro" class="pa-mode-tab ${!activeBonus && this.mode === 'caro' ? 'active' : ''}" title="Dò Mìn Phép Thuật • ${MINIGAME_FARM_SPECIALTIES.caro.shortTagVi}">
                  <span class="pa-tab-name"><span class="pa-tab-name-full">Dò Mìn Phép Thuật</span><span class="pa-tab-name-short"><span class="pa-tab-ico"></span> Dò Mìn</span></span> <span class="pa-tab-badges"><span class="pa-tab-lv">${fmtTabLv('caro')}</span>${trialBadgeFor('caro')}</span>
                </button>
                <button type="button" role="tab" aria-selected="${!activeBonus && this.mode === 'sudoku'}" data-pa-mode="sudoku" class="pa-mode-tab ${!activeBonus && this.mode === 'sudoku' ? 'active' : ''}" title="Số Học Huyền Bí • ${MINIGAME_FARM_SPECIALTIES.sudoku.shortTagVi}">
                  <span class="pa-tab-name"><span class="pa-tab-name-full">🔢 Số Học Huyền Bí</span><span class="pa-tab-name-short"><span class="pa-tab-ico">🔢</span> Số Học</span></span> <span class="pa-tab-badges"><span class="pa-tab-lv">${fmtTabLv('sudoku')}</span>${trialBadgeFor('sudoku')}</span>
                </button>
                <button type="button" role="tab" aria-selected="${!activeBonus && this.mode === 'chess'}" data-pa-mode="chess" class="pa-mode-tab ${!activeBonus && this.mode === 'chess' ? 'active' : ''}" title="Bắn Cá Hồ Đen • ${MINIGAME_FARM_SPECIALTIES.chess.shortTagVi}">
                  <span class="pa-tab-name"><span class="pa-tab-name-full">Bắn Cá Hồ Đen</span><span class="pa-tab-name-short"><span class="pa-tab-ico"></span> Bắn Cá</span></span> <span class="pa-tab-badges"><span class="pa-tab-lv">${fmtTabLv('chess')}</span>${trialBadgeFor('chess')}</span>
                </button>
                <button type="button" role="tab" aria-selected="${!activeBonus && this.mode === 'blocks'}" data-pa-mode="blocks" class="pa-mode-tab ${!activeBonus && this.mode === 'blocks' ? 'active' : ''}" title="Sinh Vật Huyền Bí • ${MINIGAME_FARM_SPECIALTIES.blocks.shortTagVi}">
                  <span class="pa-tab-name"><span class="pa-tab-name-full">🦄 Sinh Vật Huyền Bí</span><span class="pa-tab-name-short"><span class="pa-tab-ico">🦄</span> Sinh Vật</span></span> <span class="pa-tab-badges"><span class="pa-tab-lv">${fmtTabLv('blocks')}</span>${trialBadgeFor('blocks')}</span>
                </button>
                <button type="button" role="tab" aria-selected="${!activeBonus && this.mode === 'jigsaw'}" data-pa-mode="jigsaw" class="pa-mode-tab ${!activeBonus && this.mode === 'jigsaw' ? 'active' : ''}" title="Tranh Ghép Phép Thuật • ${MINIGAME_FARM_SPECIALTIES.jigsaw.shortTagVi}">
                  <span class="pa-tab-name"><span class="pa-tab-name-full">🧩 Tranh Ghép Phép Thuật</span><span class="pa-tab-name-short"><span class="pa-tab-ico">🧩</span> Tranh Ghép</span></span> <span class="pa-tab-badges"><span class="pa-tab-lv">${fmtTabLv('jigsaw')}</span>${trialBadgeFor('jigsaw')}</span>
                </button>
                <button id="btnPaGoMatch3" type="button" role="tab" aria-selected="false" class="pa-mode-tab" title="Bùa Gặt Honeydukes • ${MINIGAME_FARM_SPECIALTIES.match3.shortTagVi}">
                  <span class="pa-tab-name"><span class="pa-tab-name-full">🍬 Bùa Gặt Honeydukes</span><span class="pa-tab-name-short"><span class="pa-tab-ico">🍬</span> Bùa Gặt</span></span> <span class="pa-tab-badges"><span class="pa-tab-lv">${fmtTabLv('match3')}</span>${trialBadgeFor('match3')}</span>
                </button>
                ${buildBonusArcadeTabGroupLabelHtml('Giải Trí Mới (3)', true)}
                ${bonusTabsHtml}
              </div>
            </div>
          </div>

          ${renderedLevelBarHtml}

          ${activeBonus ? '' : statusBannerHtml}
          ${synergyInControls || activeBonus ? '' : paSynergyDockHtml}
        </aside>

        ${renderedStageViewportHtml}

        ${renderedControlsBarHtml}
        ${activeBonus ? '' : victoryOverlayHtml}
      </div>
    `;

    liftToolIcons(box);
    this.bindDOMControls(box);
    if (activeBonus) {
      this.canvas = null;
      sharedMinigameViewport.unbindStageInteractions('arcade');
    } else {
      this.mountCanvas(box);
    }
  }

  private updateLiveCountersOnly(): void {
    const box = this.root.querySelector('#puzzleArcadeDialogContent') as HTMLElement | null;
    if (!box) return;
    const st = this.sim.state;
    const starsEl = box.querySelector('#paStarsText');
    if (starsEl) starsEl.textContent = st.sandboxMode ? '∞' : compactSickle(st.match3.stars);
    const sandEl = box.querySelector('#paSandText');
    if (sandEl) sandEl.textContent = st.sandboxMode ? '∞' : String(st.timeSand);
    const goldEl = box.querySelector('#paGoldText');
    if (goldEl) goldEl.textContent = st.sandboxMode ? '∞' : compactSickle(st.galleons);
    const talEl = box.querySelector('#paTalismanText');
    if (talEl) talEl.textContent = st.sandboxMode ? '∞' : String(this.sim.getPhoenixTalismanCount());

    if (this.mode === 'sudoku' && this.sudokuEngine) {
      const se = this.sudokuEngine;
      const filledEl = box.querySelector('#paSudokuFilled');
      if (filledEl) {
        filledEl.textContent = `${se.filledCount}/81`;
      }
      const mistEl = box.querySelector('#paSudokuMistakes');
      if (mistEl) {
        mistEl.textContent = `${se.mistakesCount}/${se.maxMistakes}`;
        mistEl.classList.toggle('pa-err-inline', se.mistakesCount > 0);
      }
      const undoBtn = box.querySelector('#btnPaSudokuUndo') as HTMLButtonElement | null;
      if (undoBtn) {
        undoBtn.disabled = !se.canUndo;
      }
      const hintBtn = box.querySelector('#btnPaSudokuHint') as HTMLButtonElement | null;
      if (hintBtn) {
        const canHint =
          se.status === 'playing' && (st.sandboxMode || se.freeHintsLeft + se.paidHintsLeft > 0);
        hintBtn.disabled = !canHint;
        const pill = hintBtn.querySelector('.pa-cost-pill');
        if (pill) {
          pill.textContent = st.sandboxMode
            ? '∞'
            : se.freeHintsLeft > 0
              ? `${se.freeHintsLeft}`
              : se.paidHintsLeft > 0
                ? `${se.hintGoldCost} Sickle`
                : '0';
        }
      }
    } else if (this.mode === 'caro' && this.minesEngine) {
      const me = this.minesEngine;
      const flagsEl = box.querySelector('#paMinesFlags');
      if (flagsEl) {
        flagsEl.textContent = `${me.flaggedCount}/${me.totalMines}`;
      }
      const leftEl = box.querySelector('#paMinesLeft');
      if (leftEl) {
        leftEl.textContent = String(me.remainingMinesCount);
      }
      const progEl = box.querySelector('#paMinesProgress');
      if (progEl) {
        progEl.textContent = `${me.revealedSafeCount}/${me.safeCellCount}`;
      }
      const digBtn = box.querySelector('#btnPaMinesDig') as HTMLButtonElement | null;
      if (digBtn) {
        digBtn.disabled = me.status !== 'playing';
        digBtn.classList.toggle('active', !me.flagMode);
        digBtn.setAttribute('aria-pressed', String(!me.flagMode));
      }
      const flagBtn = box.querySelector('#btnPaMinesFlag') as HTMLButtonElement | null;
      if (flagBtn) {
        flagBtn.disabled = me.status !== 'playing';
        flagBtn.classList.toggle('active', me.flagMode);
        flagBtn.setAttribute('aria-pressed', String(me.flagMode));
      }
      const hintBtn = box.querySelector('#btnPaMinesHint') as HTMLButtonElement | null;
      if (hintBtn) {
        hintBtn.disabled =
          me.status !== 'playing' || (!st.sandboxMode && me.freeHintsLeft + me.paidHintsLeft <= 0);
        const pill = hintBtn.querySelector('.pa-cost-pill');
        if (pill) {
          pill.textContent = st.sandboxMode
            ? '∞'
            : me.freeHintsLeft > 0
              ? String(me.freeHintsLeft)
              : me.paidHintsLeft > 0
                ? `${me.hintGoldCost} Sickle`
                : '0';
        }
      }
    } else if (this.mode === 'chess' && this.fishEngine) {
      const fe = this.fishEngine;
      const isCompactFishBar = this.isMobileBoardLayout();
      const subEl = box.querySelector('#paFishSub');
      if (subEl) {
        subEl.textContent = isCompactFishBar
          ? `Đũa ×${fe.cannonTier}`
          : `Đũa ×${fe.cannonTier} · Combo ×${Math.max(1, fe.combo)}`;
      }
      const timerEl = box.querySelector('#paFishTimer');
      if (timerEl) {
        timerEl.textContent = st.sandboxMode ? '∞' : fe.formatRemainingTime();
        timerEl.classList.toggle('pa-err-inline', !st.sandboxMode && fe.isTimeCritical);
      }
      const scoreEl = box.querySelector('#paFishScore');
      if (scoreEl) {
        scoreEl.textContent = `${fe.score.toLocaleString('vi-VN')}/${fe.targetScore.toLocaleString('vi-VN')}`;
      }
      const ammoEl = box.querySelector('#paFishAmmo');
      if (ammoEl) {
        ammoEl.textContent =
          fe.activeWeaponTimer > 0 && fe.activeWeapon !== 'normal'
            ? isCompactFishBar
              ? `${fe.activeWeaponDef.shortVi} ${Math.ceil(fe.activeWeaponTimer)}s`
              : `${fe.activeWeaponDef.shortVi} (${Math.ceil(fe.activeWeaponTimer)}s)`
            : 'Ngọc ∞';
        ammoEl.classList.remove('pa-err-inline');
      }
      const autoBtn = box.querySelector('#btnPaFishAuto') as HTMLButtonElement | null;
      if (autoBtn) {
        autoBtn.disabled = fe.status !== 'playing';
        autoBtn.classList.toggle('active', fe.autoFire);
        autoBtn.setAttribute('aria-pressed', String(fe.autoFire));
        const pill = autoBtn.querySelector('.pa-cost-pill');
        if (pill) pill.textContent = fe.autoFire ? 'BẬT' : 'TẮT';
      }
      const powerBtn = box.querySelector('#btnPaFishPower') as HTMLButtonElement | null;
      if (powerBtn) {
        powerBtn.disabled = fe.status !== 'playing';
        powerBtn.classList.toggle('active', fe.cannonTier > 1);
        const pill = powerBtn.querySelector('.pa-cost-pill');
        if (pill) pill.textContent = `×${fe.cannonTier}`;
      }
      const skillBtn = box.querySelector('#btnPaFishSkill') as HTMLButtonElement | null;
      if (skillBtn) {
        skillBtn.disabled =
          fe.status !== 'playing' || (!st.sandboxMode && fe.freeSkillsLeft + fe.paidSkillsLeft <= 0);
        const pill = skillBtn.querySelector('.pa-cost-pill');
        if (pill) {
          pill.textContent = st.sandboxMode
            ? '∞'
            : fe.freeSkillsLeft > 0
              ? String(fe.freeSkillsLeft)
              : fe.paidSkillsLeft > 0
                ? `${fe.skillGoldCost} Sickle`
                : '0';
        }
      }
      const missionRatioEl = box.querySelector('#paFishMissionRatio');
      if (missionRatioEl) {
        missionRatioEl.textContent = `${fe.completedMissionsCount}/${fe.missions.length}`;
      }
      const needsMissionsOnly = fe.score >= fe.targetScore && !fe.allMissionsCompleted;
      const missionsBar = box.querySelector('#paFishMissionsBar');
      if (missionsBar) {
        missionsBar.classList.toggle('is-urgent', needsMissionsOnly);
        missionsBar.classList.toggle('is-all-done', fe.allMissionsCompleted);
      }
      for (const m of fe.missions) {
        const pillEl = box.querySelector<HTMLElement>(`[data-fish-mission-id="${m.id}"]`);
        if (!pillEl) continue;
        pillEl.classList.toggle('is-done', m.completed);
        pillEl.classList.toggle('is-urgent', needsMissionsOnly && !m.completed);
        const countEl = pillEl.querySelector('.pa-fish-mission-count');
        if (countEl) {
          countEl.textContent = m.completed ? '✓' : `${m.current}/${m.target}`;
        }
      }
    } else if (this.mode === 'blocks' && this.onetEngine) {
      const oe = this.onetEngine;
      const timerEl = box.querySelector('#paOnetTimer');
      if (timerEl) {
        timerEl.textContent = st.sandboxMode ? '∞' : oe.formatRemainingTime();
        timerEl.classList.toggle('pa-err-inline', !st.sandboxMode && oe.isTimeCritical);
      }
      const livesEl = box.querySelector('#paOnetLives');
      if (livesEl) {
        livesEl.textContent = st.sandboxMode ? '∞' : String(oe.lives);
        livesEl.classList.toggle('pa-err-inline', !st.sandboxMode && oe.lives <= 2);
      }
      const prog = box.querySelector('#paOnetProgress');
      if (prog) {
        prog.textContent = `${oe.matchedPairs}/${oe.totalPairs}`;
      }
      const hintBtn = box.querySelector('#btnPaOnetHint') as HTMLButtonElement | null;
      if (hintBtn) {
        const canHint =
          oe.status === 'playing' && (st.sandboxMode || oe.freeHintsLeft + oe.paidHintsLeft > 0);
        hintBtn.disabled = !canHint;
        const pill = hintBtn.querySelector('.pa-cost-pill');
        if (pill) {
          pill.textContent = st.sandboxMode
            ? '∞'
            : oe.freeHintsLeft > 0
              ? String(oe.freeHintsLeft)
              : oe.paidHintsLeft > 0
                ? `${oe.hintGoldCost} Sickle`
                : '0';
        }
      }
      const shufBtn = box.querySelector('#btnPaOnetShuffle') as HTMLButtonElement | null;
      if (shufBtn) {
        const canShuf =
          (oe.status === 'playing' || (oe.status === 'lost' && oe.lossReason !== 'timeout')) &&
          (st.sandboxMode || oe.lives + oe.paidShufflesLeft > 0);
        shufBtn.disabled = !canShuf;
        const pill = shufBtn.querySelector('.pa-cost-pill');
        if (pill) {
          pill.textContent = st.sandboxMode
            ? '❤️∞'
            : oe.lives > 0
              ? `❤️${oe.lives}`
              : oe.paidShufflesLeft > 0
                ? `${oe.shuffleGoldCost} Sickle`
                : '0';
        }
      }
    } else if (this.mode === 'jigsaw' && this.jigsawEngine) {
      const je = this.jigsawEngine;
      const timerEl = box.querySelector('#paJigsawTimer');
      if (timerEl) {
        timerEl.textContent = st.sandboxMode ? '∞' : je.formatRemainingTime();
        timerEl.classList.toggle('pa-err-inline', !st.sandboxMode && je.isTimeCritical);
      }
      const prog = box.querySelector('#paJigsawProgress');
      if (prog) {
        prog.textContent = `${je.lockedCount.toLocaleString('vi-VN')}/${je.totalPieces.toLocaleString('vi-VN')}`;
      }
      const hintBtn = box.querySelector('#btnPaJigsawHint') as HTMLButtonElement | null;
      if (hintBtn) {
        const canHint =
          je.status === 'playing' && (st.sandboxMode || je.freeHintsLeft + je.paidHintsLeft > 0);
        hintBtn.disabled = !canHint;
        const pill = hintBtn.querySelector('.pa-cost-pill');
        if (pill) {
          pill.textContent = st.sandboxMode
            ? '∞'
            : je.freeHintsLeft > 0
              ? String(je.freeHintsLeft)
              : je.paidHintsLeft > 0
                ? `${je.hintGoldCost} Sickle`
                : '0';
        }
      }
    }
  }

  private bindDOMControls(box: HTMLElement): void {
    box.querySelectorAll<HTMLButtonElement>('[data-pa-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const m = btn.dataset.paMode as PuzzleArcadeMode;
        if (m && (this.activeBonusGame !== null || m !== this.mode)) {
          this.switchMode(m);
        }
      });
    });

    this.bonusBridge.bindControls(box, (gid) => {
      this.switchBonusGame(gid);
    });

    box.querySelector('#btnPaGoMatch3')?.addEventListener('click', () => {
      if (this.activeBonusGame) {
        this.bonusBridge.deactivate();
      }
      const dlg = this.root.querySelector('#puzzleArcadeDialog') as HTMLDialogElement | null;
      dlg?.close();
      this.onSwitchToMatch3();
    });

    box.querySelector('#btnPaOpenLeaderboard')?.addEventListener('click', () => {
      this.sim.audio.playClick();
      this.onOpenLeaderboard?.(this.mode);
    });

    box.querySelector('#btnPaToggleYuleSkin')?.addEventListener('click', () => {
      this.sim.audio.playClick();
      const active = this.sim.toggleYuleVisualTheme();
      if (typeof document !== 'undefined') {
        document.documentElement.dataset.yuleTheme = active ? 'true' : 'false';
      }
      if (active) {
        this.ensureYuleArcadeAssetsLoaded();
      }
      this.forceImmediateRedraw = true;
      this.onParentRefresh();
      if (this.activeBonusGame) {
        const toggleBtn = box.querySelector('#btnPaToggleYuleSkin');
        toggleBtn?.classList.toggle('is-yule-active', active);
        toggleBtn?.setAttribute('aria-pressed', String(active));
      } else {
        this.renderDOM();
      }
    });

    box.querySelector('#btnPaVictoryLeaderboard')?.addEventListener('click', () => {
      this.sim.audio.playClick();
      this.onOpenLeaderboard?.(this.mode);
    });

    box.querySelector('#btnPaJumpRequiredTrial')?.addEventListener('click', () => {
      const req = this.sim.getRequiredLevelTrial();
      if (!req) return;
      if (req.kind === 'match3') {
        const dlg = this.root.querySelector('#puzzleArcadeDialog') as HTMLDialogElement | null;
        dlg?.close();
        this.onSwitchToMatch3();
      } else {
        this.switchMode(req.kind);
      }
    });

    // Classic Sudoku controls
    box.querySelector('#btnPaSudokuUndo')?.addEventListener('click', () => {
      this.triggerSudokuUndoAction();
    });

    box.querySelector('#btnPaSudokuPencil')?.addEventListener('click', () => {
      if (!this.sudokuEngine || this.sudokuEngine.status !== 'playing') return;
      this.sudokuEngine.pencilMode = !this.sudokuEngine.pencilMode;
      if (this.sudokuEngine.pencilMode) {
        this.sudokuEngine.eraseMode = false;
      }
      this.persistSudokuSession(true);
      this.sim.audio.playClick();
      this.renderDOM();
    });

    box.querySelector('#btnPaSudokuClear')?.addEventListener('click', () => {
      this.triggerSudokuClearAction(true);
    });

    box.querySelector('#btnPaSudokuHint')?.addEventListener('click', () => {
      this.triggerSudokuHintAction();
    });

    // Minesweeper ("Dò Mìn Phép Thuật") controls
    box.querySelector('#btnPaMinesDig')?.addEventListener('click', () => {
      const me = this.minesEngine;
      if (!me || me.status !== 'playing') return;
      if (!me.flagMode) return;
      me.flagMode = false;
      this.persistModeSession('caro', true);
      this.sim.audio.playClick();
      this.renderDOM();
    });

    box.querySelector('#btnPaMinesFlag')?.addEventListener('click', () => {
      const me = this.minesEngine;
      if (!me || me.status !== 'playing') return;
      me.flagMode = !me.flagMode;
      this.persistModeSession('caro', true);
      this.sim.audio.playClick();
      this.renderDOM();
    });

    box.querySelector('#btnPaMinesHint')?.addEventListener('click', () => {
      const me = this.minesEngine;
      if (!me || me.status !== 'playing') return;
      if (!this.sim.state.sandboxMode && me.freeHintsLeft <= 0 && me.paidHintsLeft <= 0) {
        this.showToast('Màn này đã dùng hết lượt Dò An Toàn!', '💡');
        return;
      }
      if (me.freeHintsLeft > 0) {
        me.freeHintsLeft -= 1;
      } else {
        const pay = this.sim.spendPuzzleHelperGold(me.hintGoldCost);
        if (!pay.ok) {
          this.showToast(pay.msg, '🪙');
          return;
        }
        if (!this.sim.state.sandboxMode) {
          me.paidHintsLeft = Math.max(0, me.paidHintsLeft - 1);
        }
      }
      const res = me.useSafeRadarHint();
      if (res.ok) {
        this.bumpCompanionCharge();
        const m = this.computeMinesBoardMetrics(me);
        for (const p of res.revealedCells.slice(0, 10)) {
          const dc = m.transposed ? p.r : p.c;
          const dr = m.transposed ? p.c : p.r;
          const cx = m.originX + (dc + 0.5) * m.cellSize;
          const cy = m.originY + (dr + 0.5) * m.cellSize;
          this.spawnBurst(cx, cy, '#34d399', 9);
        }
        this.sim.audio.playMatchPop(2);
        this.onParentRefresh();
        if (res.won) {
          this.minesWinRevealTimer = 0.42;
          this.updateLiveCountersOnly();
        } else {
          this.persistModeSession('caro', true);
          this.renderDOM();
        }
      }
    });

    // Fish Shooter ("Bắn Cá Hồ Đen") controls
    box.querySelector('#btnPaFishAuto')?.addEventListener('click', () => {
      const fe = this.fishEngine;
      if (!fe || fe.status !== 'playing') return;
      fe.toggleAutoFire();
      this.persistModeSession('chess', false);
      this.sim.audio.playClick();
      this.updateLiveCountersOnly();
      this.forceImmediateRedraw = true;
    });

    box.querySelector('#btnPaFishPower')?.addEventListener('click', () => {
      const fe = this.fishEngine;
      if (!fe || fe.status !== 'playing') return;
      fe.cycleCannonTier();
      this.persistModeSession('chess', false);
      this.sim.audio.playClick();
      this.updateLiveCountersOnly();
      this.forceImmediateRedraw = true;
    });

    box.querySelector('#btnPaFishSkill')?.addEventListener('click', () => {
      const fe = this.fishEngine;
      if (!fe || fe.status !== 'playing') return;
      if (!this.sim.state.sandboxMode && fe.freeSkillsLeft <= 0 && fe.paidSkillsLeft <= 0) {
        this.showToast('Màn này đã dùng hết lượt Băng Phong!', '💡');
        return;
      }
      if (fe.freeSkillsLeft > 0) {
        fe.freeSkillsLeft -= 1;
      } else {
        const pay = this.sim.spendPuzzleHelperGold(fe.skillGoldCost);
        if (!pay.ok) {
          this.showToast(pay.msg, '🪙');
          return;
        }
        if (!this.sim.state.sandboxMode) {
          fe.paidSkillsLeft = Math.max(0, fe.paidSkillsLeft - 1);
        }
      }
      const res = fe.useFrostShockwaveSkill();
      if (res.ok) {
        this.bumpCompanionCharge();
        for (const ev of res.caughtEvents) {
          triggerFishCaptureBurst(fe, ev);
        }
        const virt = this.getVirtualCanvasSize();
        this.spawnBurst(virt.w * 0.5, virt.h * 0.45, '#67e8f9', 26);
        this.sim.audio.playPowerupBlast();
        this.showToast('🌟 Băng Phong Hồ Đen: làm chậm toàn đàn cá & +8 Đạn Ngọc!', '✨');
        this.onParentRefresh();
        if (res.won) {
          this.fishWinRevealTimer = 0.42;
          this.updateLiveCountersOnly();
        } else {
          this.persistModeSession('chess', true);
          this.renderDOM();
        }
      }
    });

    box.querySelector('#btnPaNextStage')?.addEventListener('click', () => {
      this.resetInteractionState();
      this.ensureEngineForMode(this.mode, true);
      this.renderDOM();
    });

    box.querySelector('#btnPaBackToPark')?.addEventListener('click', () => {
      const dlg = this.root.querySelector('#puzzleArcadeDialog') as HTMLDialogElement | null;
      dlg?.close();
    });

    box.querySelector('#btnPaLossHome')?.addEventListener('click', () => {
      this.sim.audio.playClick();
      const dlg = this.root.querySelector('#puzzleArcadeDialog') as HTMLDialogElement | null;
      dlg?.close();
    });

    const handleRestartStage = () => {
      if (this.isActiveEngineWon() && !this.victoryClaimed) {
        this.checkAndClaimVictory();
        return;
      }
      this.resetInteractionState();
      this.ensureEngineForMode(this.mode, true);
      this.sim.audio.playClick();
      this.renderDOM();
    };
    box.querySelector('#btnPaRestart')?.addEventListener('click', handleRestartStage);
    box.querySelector('#btnPaLossRetry')?.addEventListener('click', handleRestartStage);

    // Magical Creatures Onet Connect controls
    box.querySelector('#btnPaOnetHint')?.addEventListener('click', () => {
      const oe = this.onetEngine;
      if (!oe || oe.status !== 'playing') return;
      if (!this.sim.state.sandboxMode && oe.freeHintsLeft <= 0 && oe.paidHintsLeft <= 0) {
        this.showToast('Màn này đã dùng hết lượt Dò Cặp Sinh Vật!', '🔍');
        return;
      }
      if (!oe.findAnyValidPair()) {
        this.showToast('Không còn cặp nối trực tiếp — hãy Đổi Bàn!', '🔍');
        return;
      }
      if (oe.freeHintsLeft > 0) {
        oe.freeHintsLeft -= 1;
      } else {
        const pay = this.sim.spendPuzzleHelperGold(oe.hintGoldCost);
        if (!pay.ok) {
          this.showToast(pay.msg, '🪙');
          return;
        }
        if (!this.sim.state.sandboxMode) {
          oe.paidHintsLeft = Math.max(0, oe.paidHintsLeft - 1);
        }
      }
      const res = oe.useHint();
      if (res.ok) {
        this.persistModeSession('blocks', true);
        this.sim.audio.playClick();
        this.showToast(res.msg, '🔍');
        this.renderDOM();
      }
    });

    box.querySelector('#btnPaOnetShuffle')?.addEventListener('click', () => {
      const oe = this.onetEngine;
      if (
        !oe ||
        (oe.status !== 'playing' && !(oe.status === 'lost' && oe.lossReason !== 'timeout'))
      ) {
        return;
      }
      if (this.sim.state.sandboxMode) {
        const res = oe.useManualShuffle(true);
        if (res.ok) {
          this.persistModeSession('blocks', true);
          this.onetSlideAnims.clear();
          const virt = this.getVirtualCanvasSize();
          this.spawnBurst(virt.w * 0.5, virt.h * 0.5, '#ef4444', 22);
          this.sim.audio.playPowerupBlast();
          this.showToast(res.msg, '🔀');
          this.renderDOM();
        }
        return;
      }
      if (oe.lives <= 0 && oe.paidShufflesLeft <= 0) {
        this.showToast('Màn này đã dùng hết lượt ❤️ Đổi Bàn!', '🔀');
        return;
      }
      let res: { ok: boolean; msg: string };
      if (oe.lives > 0) {
        res = oe.useManualShuffle(false);
      } else {
        const pay = this.sim.spendPuzzleHelperGold(oe.shuffleGoldCost);
        if (!pay.ok) {
          this.showToast(pay.msg, '🪙');
          return;
        }
        oe.paidShufflesLeft = Math.max(0, oe.paidShufflesLeft - 1);
        res = oe.useManualShuffle(true);
      }
      if (res.ok) {
        this.persistModeSession('blocks', true);
        this.onetSlideAnims.clear();
        const virt = this.getVirtualCanvasSize();
        this.spawnBurst(virt.w * 0.5, virt.h * 0.5, '#ef4444', 22);
        this.sim.audio.playPowerupBlast();
        this.showToast(res.msg, '🔀');
        this.onParentRefresh();
        this.renderDOM();
      }
    });

    // Phoenix Talisman (strictly 1 use per game per day — max 6 uses/day across all 6 games, never resets until next day)
    // Jigsaw Puzzle ("Tranh Ghép Phép Thuật") controls
    box.querySelector('#btnPaJigsawPreview')?.addEventListener('click', () => {
      if (!this.jigsawEngine || this.jigsawEngine.status !== 'playing') return;
      this.jigsawEngine.showGhostPreview = !this.jigsawEngine.showGhostPreview;
      this.forceImmediateRedraw = true;
      this.sim.audio.playClick();
      const btn = box.querySelector('#btnPaJigsawPreview') as HTMLButtonElement | null;
      if (btn) {
        btn.classList.toggle('active', this.jigsawEngine.showGhostPreview);
        btn.setAttribute('aria-pressed', String(this.jigsawEngine.showGhostPreview));
        btn.textContent = `👁️ Mẫu${this.jigsawEngine.showGhostPreview ? ' ✓' : ''}`;
      }
      this.drawFrame();
    });

    box.querySelector('#btnPaJigsawTidy')?.addEventListener('click', () => {
      if (!this.jigsawEngine || this.jigsawEngine.status !== 'playing') return;
      const moved = this.jigsawEngine.tidyLooseSinglePieces();
      this.sim.audio.playClick();
      if (moved > 0) {
        const wasCollapsed = this.jigsawTrayCollapsed;
        if (wasCollapsed && this.jigsawEngine.getBoardClustersSortedByZ(true).length === 0) {
          this.jigsawTrayCollapsed = false;
        }
        this.jigsawActiveBoardPiece = null;
        this.persistModeSession('jigsaw', true);
        this.renderJigsawTrayDockDOM();
        if (wasCollapsed !== this.jigsawTrayCollapsed) {
          this.syncJigsawStageAfterTrayResize();
        }
        this.forceImmediateRedraw = true;
        this.showToast(`🧹 Đã thu gọn ${moved} mảnh đơn lẻ về khay mảnh!`, '🧹');
      } else {
        this.showToast('Mặt bàn đã gọn gàng (các cụm đã ghép được giữ nguyên)!', '✨');
      }
    });

    box.querySelector('#btnPaJigsawHint')?.addEventListener('click', () => {
      const je = this.jigsawEngine;
      if (!je || je.status !== 'playing') return;
      if (!this.sim.state.sandboxMode && je.freeHintsLeft <= 0 && je.paidHintsLeft <= 0) {
        this.showToast('Màn này đã dùng hết lượt 💡 Bùa Chỉ Điểm!', '💡');
        return;
      }
      if (je.freeHintsLeft > 0) {
        je.freeHintsLeft -= 1;
      } else {
        const pay = this.sim.spendPuzzleHelperGold(je.hintGoldCost);
        if (!pay.ok) {
          this.showToast(pay.msg, '🪙');
          return;
        }
        if (!this.sim.state.sandboxMode) {
          je.paidHintsLeft = Math.max(0, je.paidHintsLeft - 1);
        }
      }
      const res = je.useMagicHint();
      if (res.ok) {
        this.bumpCompanionCharge();
        const m = this.computeJigsawBoardMetrics(je);
        for (const pIdx of res.lockedPieces.slice(0, 6)) {
          const tc = je.getTargetNormCenter(pIdx);
          this.spawnBurst(m.boardX + tc.nx * m.boardW, m.boardY + tc.ny * m.boardH, '#fde047', 12);
        }
        this.sim.audio.playPowerupBlast();
        this.showToast(res.msg, '💡');
        this.onParentRefresh();
        this.forceImmediateRedraw = true;
        if (res.won) {
          this.jigsawWinRevealTimer = 0.42;
          this.updateLiveCountersOnly();
          this.renderJigsawTrayDockDOM();
        } else {
          this.persistModeSession('jigsaw', true);
          this.updateLiveCountersOnly();
          this.renderJigsawTrayDockDOM();
        }
      }
    });

    const handlePhoenixTalisman = () => {
      if (this.victoryClaimed || this.isActiveEngineWon()) {
        this.showToast('Màn chơi đã hoàn thành!', '🔥');
        return;
      }
      const gate = this.sim.canUsePhoenixTalismanInGame(this.mode);
      if (!gate.ok) {
        this.showToast(gate.msg, '🔥');
        return;
      }
      const activeUsed =
        this.mode === 'sudoku'
          ? this.sudokuEngine?.talismanUsed
          : this.mode === 'caro'
            ? this.minesEngine?.talismanUsed
            : this.mode === 'chess'
              ? this.fishEngine?.talismanUsed
              : this.mode === 'jigsaw'
                ? this.jigsawEngine?.talismanUsed
                : this.onetEngine?.talismanUsed;
      if (activeUsed) {
        this.showToast(
          'Bùa Phượng Hoàng: mỗi môn 1 lần/ngày, hôm nay đã dùng',
          '🔥'
        );
        return;
      }
      const pay = this.sim.consumePhoenixTalisman(this.mode);
      if (!pay.ok) {
        this.showToast(pay.msg, '🔥');
        return;
      }

      if (this.mode === 'sudoku' && this.sudokuEngine) {
        const res = this.sudokuEngine.applyPhoenixTalisman();
        if (!res.ok) {
          this.sim.refundPhoenixTalismanAttempt(this.mode);
          this.showToast(res.msg, '🔥');
          return;
        }
        const sm = this.getSudokuLayoutMetrics();
        this.spawnWeasleyFireworks(
          sm.boardX + sm.boardPx * 0.5,
          sm.boardY + sm.boardPx * 0.5,
          2
        );
        this.sim.audio.playPowerupBlast();
        this.showToast(res.msg, '🔥');
        this.onParentRefresh();
        if (res.won) {
          this.checkAndClaimVictory();
        } else {
          this.persistSudokuSession(true);
          this.renderDOM();
        }
      } else if (this.mode === 'caro' && this.minesEngine) {
        const res = this.minesEngine.applyPhoenixTalisman();
        if (!res.ok) {
          this.sim.refundPhoenixTalismanAttempt(this.mode);
          this.showToast(res.msg, '🔥');
          return;
        }
        const virt = this.getVirtualCanvasSize();
        this.spawnWeasleyFireworks(virt.w * 0.5, virt.h * 0.5, 2);
        this.sim.audio.playPowerupBlast();
        this.showToast(res.msg, '🔥');
        this.onParentRefresh();
        if (res.won) {
          this.minesWinRevealTimer = 0.42;
          this.renderDOM();
        } else {
          this.persistModeSession('caro', true);
          this.renderDOM();
        }
      } else if (this.mode === 'chess' && this.fishEngine) {
        const res = this.fishEngine.applyPhoenixTalisman();
        if (!res.ok) {
          this.sim.refundPhoenixTalismanAttempt(this.mode);
          this.showToast(res.msg, '🔥');
          return;
        }
        const virt = this.getVirtualCanvasSize();
        this.spawnWeasleyFireworks(virt.w * 0.5, virt.h * 0.45, 3);
        this.sim.audio.playPowerupBlast();
        this.showToast(res.msg, '🔥');
        this.onParentRefresh();
        if (res.won) {
          this.fishWinRevealTimer = 0.42;
          this.renderDOM();
        } else {
          this.persistModeSession('chess', true);
          this.renderDOM();
        }
      } else if (this.mode === 'blocks' && this.onetEngine) {
        const res = this.onetEngine.applyPhoenixTalisman();
        if (!res.ok) {
          this.sim.refundPhoenixTalismanAttempt(this.mode);
          this.showToast(res.msg, '🔥');
          return;
        }
        this.drainOnetMatchVfx();
        const virt = this.getVirtualCanvasSize();
        this.spawnWeasleyFireworks(virt.w * 0.38, virt.h * 0.5, 2);
        this.sim.audio.playPowerupBlast();
        this.showToast(res.msg, '🔥');
        this.onParentRefresh();
        if (res.won) {
          this.onetWinRevealTimer = 0.28;
        } else {
          this.persistModeSession('blocks', true);
          this.renderDOM();
        }
      } else if (this.mode === 'jigsaw' && this.jigsawEngine) {
        const res = this.jigsawEngine.applyPhoenixTalisman();
        if (!res.ok) {
          this.sim.refundPhoenixTalismanAttempt(this.mode);
          this.showToast(res.msg, '🔥');
          return;
        }
        const m = this.computeJigsawBoardMetrics(this.jigsawEngine);
        this.spawnWeasleyFireworks(m.boardX + m.boardW * 0.5, m.boardY + m.boardH * 0.5, 3);
        this.sim.audio.playPowerupBlast();
        this.showToast(res.msg, '🔥');
        this.onParentRefresh();
        if (res.won) {
          this.jigsawWinRevealTimer = 0.42;
          this.renderDOM();
        } else {
          this.persistModeSession('jigsaw', true);
          this.renderDOM();
        }
      }
    };

    box.querySelector('#btnPaPhoenixTalisman')?.addEventListener('click', handlePhoenixTalisman);
    box
      .querySelector('#btnPaRescuePhoenixTalisman')
      ?.addEventListener('click', handlePhoenixTalisman);
    box.querySelector('#btnPaLossTalisman')?.addEventListener('click', handlePhoenixTalisman);

    box.querySelector('#btnPaSnackApplePie')?.addEventListener('click', () => {
      if (this.victoryClaimed || this.isActiveEngineWon() || this.snackPieUsedThisAttempt) return;
      const res = this.sim.consumeMollySupplyKit(this.mode);
      if (!res.ok) {
        this.showToast(res.msg, '🥧');
        return;
      }
      this.snackPieUsedThisAttempt = true;
      this.bumpCompanionCharge(0x7002);
      let jigsawWonFromPie = false;
      if (this.mode === 'sudoku' && this.sudokuEngine) {
        this.sudokuEngine.mistakesCount = Math.max(0, this.sudokuEngine.mistakesCount - 1);
        if (this.sudokuEngine.status === 'lost') {
          this.sudokuEngine.status = 'playing';
        }
        this.sudokuEngine.freeHintsLeft += res.isSignature ? 2 : 1;
        this.sudokuEngine.peerScanActive = true;
      } else if (this.mode === 'caro' && this.minesEngine) {
        this.minesEngine.applyApplePieBoost();
        if (res.isSignature) {
          this.minesEngine.shieldsLeft += 1;
        }
      } else if (this.mode === 'chess' && this.fishEngine) {
        this.fishEngine.applyApplePieBoost();
        if (res.isSignature) {
          this.fishEngine.ammo = Math.min(999, this.fishEngine.ammo + 15);
        }
      } else if (this.mode === 'blocks' && this.onetEngine) {
        this.onetEngine.reviveWithExtraLives(2, 35);
        this.onetEngine.freeHintsLeft += res.isSignature ? 2 : 1;
      } else if (this.mode === 'jigsaw' && this.jigsawEngine) {
        const boost = this.jigsawEngine.applyApplePieBoost();
        if (res.isSignature) {
          this.jigsawEngine.freeHintsLeft += 1;
        }
        jigsawWonFromPie = boost.won;
      }
      this.persistModeSession(this.mode, true);
      this.onParentRefresh();
      this.showToast(res.msg, '🥧');
      if (jigsawWonFromPie) {
        this.jigsawWinRevealTimer = 0.35;
      }
      this.renderDOM();
    });

    box.querySelector('#btnPaAskFriendSos')?.addEventListener('click', () => {
      if (this.rescueContext) return;
      const res = this.sim.requestPlayerMinigameSos(this.mode, this.getActiveEngineStage());
      this.showToast(res.msg, res.ok ? '🦉' : '⚠️');
      if (res.ok) {
        this.sim.audio.playClick();
        this.onParentRefresh();
        this.renderDOM();
      }
    });

    const handleClaimSosRescue = () => {
      const res = this.sim.claimPlayerMinigameSosRescue();
      this.showToast(res.msg, res.ok ? '🎉' : '⚠️');
      if (res.ok) {
        this.sim.audio.playLevelUp();
        this.lastSeenSosRescuedAt = 0;
        this.resetInteractionState();
        this.ensureEngineForMode(this.mode, true);
        this.onParentRefresh();
        this.renderDOM();
      }
    };
    box.querySelector('#btnPaClaimSosRescue')?.addEventListener('click', handleClaimSosRescue);
    box.querySelector('#btnPaSideClaimSos')?.addEventListener('click', handleClaimSosRescue);

    box.querySelectorAll('#btnPaToggleReviewInspect, #btnPaVictoryReviewInspect').forEach((btn) => btn.addEventListener('click', () => {
      this.inspectingTurningPoint = !this.inspectingTurningPoint;
      this.sim.audio.playClick();
      this.renderDOM();
    }));
    box.querySelector('#btnPaReturnVictoryCard')?.addEventListener('click', () => {
      this.inspectingTurningPoint = false;
      this.sim.audio.playClick();
      this.renderDOM();
    });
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
          if (holdCell) {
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
      this.hoveredTileUid = null;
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

  private triggerSudokuUndoAction(): void {
    const se = this.sudokuEngine;
    if (!se || !se.canUndo) {
      this.sim.audio.playClick();
      return;
    }
    const wasLost = se.status === 'lost';
    const wasFullMismatch = se.fullBoardMismatch;
    if (se.undo()) {
      this.persistSudokuSession(true);
      if (se.selected) {
        const sm = this.getSudokuLayoutMetrics();
        const cx = sm.boardX + (se.selected.c + 0.5) * sm.cellPx;
        const cy = sm.boardY + (se.selected.r + 0.5) * sm.cellPx;
        this.spawnBurst(cx, cy, '#fcd34d', 10);
      }
      this.sim.audio.playClick();
      if (wasLost || wasFullMismatch !== se.fullBoardMismatch) {
        this.renderDOM();
      } else {
        this.updateLiveCountersOnly();
      }
    }
  }

  private triggerSudokuHintAction(): void {
    if (!this.sudokuEngine || this.sudokuEngine.status !== 'playing') return;
    const se = this.sudokuEngine;
    if (!this.sim.state.sandboxMode && se.freeHintsLeft <= 0 && se.paidHintsLeft <= 0) {
      this.showToast('Màn này đã dùng hết lượt Gợi Ý!', '💡');
      return;
    }
    const usedFree = se.freeHintsLeft > 0;
    const paidCost = usedFree ? 0 : se.hintGoldCost;
    if (usedFree) {
      se.freeHintsLeft -= 1;
    } else {
      const pay = this.sim.spendPuzzleHelperGold(paidCost);
      if (!pay.ok) {
        this.showToast(pay.msg, '🪙');
        return;
      }
      if (!this.sim.state.sandboxMode) {
        se.paidHintsLeft = Math.max(0, se.paidHintsLeft - 1);
      }
    }
    const res = se.useMagicHint();
    if (!res.ok) {
      // Hoàn lại lượt gợi ý / Sickle nếu không có ô hợp lệ để gợi ý (ví dụ bảng đầy đang chọn ô cho sẵn)
      if (usedFree) {
        se.freeHintsLeft += 1;
      } else {
        if (!this.sim.state.sandboxMode) {
          se.paidHintsLeft += 1;
          this.sim.state.galleons += paidCost;
          this.sim.saveToStorage();
        }
      }
      this.showToast('Hãy chọn 1 ô bạn đã điền sai (hoặc còn trống) rồi bấm Gợi Ý nhé!', '💡');
      this.renderDOM();
      return;
    }
    if (res.ok) {
      this.bumpCompanionCharge(res.r * 9 + res.c);
      const sm = this.getSudokuLayoutMetrics();
      const cx = sm.boardX + (res.c + 0.5) * sm.cellPx;
      const cy = sm.boardY + (res.r + 0.5) * sm.cellPx;
      this.spawnBurst(cx, cy, '#fbbf24', 18);
      this.sim.audio.playPowerupBlast();
      if (res.won) {
        this.checkAndClaimVictory();
      } else {
        this.persistSudokuSession(true);
        this.renderDOM();
      }
    }
  }

  private applySudokuDigit(digit: number): void {
    if (!this.sudokuEngine || this.sudokuEngine.status !== 'playing') return;
    const wasFullMismatch = this.sudokuEngine.fullBoardMismatch;
    const prevRem = this.sudokuEngine.getRemainingDigitCounts()[digit] ?? 0;
    const res = this.sudokuEngine.inputDigit(digit);
    if (!res.changed) {
      this.persistSudokuSession(false);
      this.sim.audio.playClick();
      return;
    }
    const sel = this.sudokuEngine.selected;
    const sm = this.getSudokuLayoutMetrics();
    if (res.fullBoardError) {
      // Tuyệt đối không bắn tia đỏ vào ô vừa bấm để tránh hiểu nhầm/lộ vị trí sai — chỉ hiệu ứng trung tính giữa bàn
      this.spawnBurst(sm.boardX + sm.boardPx * 0.5, sm.boardY + sm.boardPx * 0.5, '#f59e0b', 14);
      this.sim.audio.playClick();
    } else {
      if (sel) {
        const cx = sm.boardX + (sel.c + 0.5) * sm.cellPx;
        const cy = sm.boardY + (sel.r + 0.5) * sm.cellPx;
        this.spawnBurst(cx, cy, this.sudokuEngine.pencilMode ? '#d97706' : '#2563eb', 12);
        const nextRem = this.sudokuEngine.getRemainingDigitCounts()[digit] ?? 0;
        if (prevRem === 1 && nextRem === 0) {
          const padRect = this.sudokuPadRects.get(digit);
          if (padRect) {
            this.spawnBurst(padRect.x + padRect.w * 0.5, padRect.y + padRect.h * 0.5, '#fde047', 18);
          }
        }
      }
      this.bumpCompanionCharge();
      this.sim.audio.playMatchPop(1);
    }

    if (res.won) {
      this.checkAndClaimVictory();
    } else if (res.lost) {
      this.persistSudokuSession(true);
      this.renderDOM(); // the level bar states the loss (role=status) — no toast over the HUD
    } else if (res.fullBoardError) {
      this.persistSudokuSession(true);
      this.renderDOM(); // the level bar states the full-board mismatch
    } else {
      this.persistSudokuSession(true);
      if (wasFullMismatch !== this.sudokuEngine.fullBoardMismatch) {
        this.renderDOM();
      } else {
        this.updateLiveCountersOnly();
      }
    }
  }

  private triggerSudokuClearAction(fromButton = false): void {
    const se = this.sudokuEngine;
    if (!se || (se.status !== 'playing' && se.status !== 'lost')) return;
    const wasLost = se.status === 'lost';
    const wasEraseMode = se.eraseMode;
    const wasFullMismatch = se.fullBoardMismatch;
    if (se.clearSelectedCell()) {
      se.eraseMode = false;
      this.persistSudokuSession(true);
      if (se.selected) {
        const sm = this.getSudokuLayoutMetrics();
        const cx = sm.boardX + (se.selected.c + 0.5) * sm.cellPx;
        const cy = sm.boardY + (se.selected.r + 0.5) * sm.cellPx;
        this.spawnBurst(cx, cy, '#e7cba0', 10);
      }
      this.sim.audio.playClick();
      if (wasLost || wasEraseMode || wasFullMismatch !== se.fullBoardMismatch) {
        this.renderDOM();
      } else {
        this.updateLiveCountersOnly();
      }
      return;
    }

    if (fromButton) {
      se.eraseMode = !se.eraseMode;
      if (se.eraseMode) {
        se.pencilMode = false;
        this.showToast('🧹 Đã bật tẩy — chạm vào ô bạn đã điền để xoá!', '🧹');
      }
      this.persistSudokuSession(true);
      this.sim.audio.playClick();
      this.renderDOM();
    } else {
      this.sim.audio.playClick();
    }
  }

  private getMinesCellAt(vx: number, vy: number): { r: number; c: number } | null {
    const me = this.minesEngine;
    if (!me) return null;
    const m = this.computeMinesBoardMetrics(me);
    if (
      vx < m.originX ||
      vx >= m.originX + m.boardW ||
      vy < m.originY ||
      vy >= m.originY + m.boardH
    ) {
      return null;
    }
    const dc = Math.min(m.dispCols - 1, Math.max(0, Math.floor((vx - m.originX) / m.cellSize)));
    const dr = Math.min(m.dispRows - 1, Math.max(0, Math.floor((vy - m.originY) / m.cellSize)));
    const r = m.transposed ? dc : dr;
    const c = m.transposed ? dr : dc;
    return { r, c };
  }

  private handleMinesFlagAt(r: number, c: number): void {
    const me = this.minesEngine;
    if (!me || me.status !== 'playing') return;
    const res = me.toggleFlag(r, c);
    if (!res.changed) return;
    if (res.flagged) {
      this.bumpCompanionCharge(r * 31 + c);
    }
    const m = this.computeMinesBoardMetrics(me);
    const dc = m.transposed ? r : c;
    const dr = m.transposed ? c : r;
    const cx = m.originX + (dc + 0.5) * m.cellSize;
    const cy = m.originY + (dr + 0.5) * m.cellSize;
    this.spawnBurst(cx, cy, res.flagged ? '#ef4444' : '#fde047', 10);
    this.sim.audio.playClick();
    this.persistModeSession('caro', true);
    this.updateLiveCountersOnly();
  }

  private handleMinesCellTap(r: number, c: number): void {
    const me = this.minesEngine;
    if (!me || me.status !== 'playing') return;
    const isSandbox = Boolean(this.sim.state.sandboxMode);
    const res = me.tapCell(r, c, isSandbox);
    if (res.action === 'noop' || res.action === 'blocked_flag') {
      this.sim.audio.playClick();
      return;
    }
    const m = this.computeMinesBoardMetrics(me);
    if (res.action === 'flagged') {
      const targets = res.revealedCells.length > 0 ? res.revealedCells : [{ r, c }];
      const nowFlagged = Boolean(me.grid[r]?.[c]?.flagged);
      if (nowFlagged || res.revealedCells.length > 0) {
        this.bumpCompanionCharge(r * 31 + c);
      }
      for (const pt of targets.slice(0, 8)) {
        const dc = m.transposed ? pt.r : pt.c;
        const dr = m.transposed ? pt.c : pt.r;
        const ptFlagged = Boolean(me.grid[pt.r]?.[pt.c]?.flagged);
        this.spawnBurst(
          m.originX + (dc + 0.5) * m.cellSize,
          m.originY + (dr + 0.5) * m.cellSize,
          ptFlagged ? '#ef4444' : '#fde047',
          10
        );
      }
      this.sim.audio.playClick();
      this.persistModeSession('caro', true);
      this.updateLiveCountersOnly();
      return;
    }
    this.bumpCompanionCharge();
    if (res.shieldSaved && res.defusedCell) {
      const dc = m.transposed ? res.defusedCell.r : res.defusedCell.c;
      const dr = m.transposed ? res.defusedCell.c : res.defusedCell.r;
      this.spawnBurst(m.originX + (dc + 0.5) * m.cellSize, m.originY + (dr + 0.5) * m.cellSize, '#34d399', 18);
      if (!res.lost && !res.won) {
        this.sim.audio.playPowerupBlast();
        this.showToast(`Khiên Bảo Vệ đỡ giúp 1 mìn! Còn ${me.shieldsLeft} khiên`, '✨');
        this.persistModeSession('caro', true);
        this.renderDOM();
        return;
      }
    }
    if (res.lost) {
      const dc = m.transposed ? r : c;
      const dr = m.transposed ? c : r;
      this.spawnBurst(m.originX + (dc + 0.5) * m.cellSize, m.originY + (dr + 0.5) * m.cellSize, '#ef4444', 26);
      this.sim.audio.playCheekyAlert();
      this.persistModeSession('caro', true);
      this.renderDOM();
      return;
    }
    for (const p of res.revealedCells.slice(0, 12)) {
      const dc = m.transposed ? p.r : p.c;
      const dr = m.transposed ? p.c : p.r;
      this.spawnBurst(m.originX + (dc + 0.5) * m.cellSize, m.originY + (dr + 0.5) * m.cellSize, '#fde047', 6);
    }
    this.sim.audio.playMatchPop(res.revealedCells.length > 4 ? 3 : 1);
    if (res.won) {
      this.hitStopTimer = 0.035;
      this.sim.audio.playPowerupBlast();
      this.spawnWeasleyFireworks(m.originX + m.boardW * 0.5, m.originY + m.boardH * 0.45, 3);
      this.minesFireworkTimer = 0.24;
      this.minesWinRevealTimer = 0.48;
      this.updateLiveCountersOnly();
    } else {
      this.persistModeSession('caro', true);
      this.updateLiveCountersOnly();
    }
  }

  private canvasToFishArena(vx: number, vy: number): { ax: number; ay: number } {
    const virt = this.getVirtualCanvasSize();
    const vp = this.getFishViewportMetrics(virt.w, virt.h);
    return {
      ax: (vx - vp.offsetX) / Math.max(0.01, vp.scaleX),
      ay: (vy - vp.offsetY) / Math.max(0.01, vp.scaleY),
    };
  }

  private fireFishShooterAtCanvas(
    vxOrAx: number,
    vyOrAy: number,
    alreadyArena = false,
    fromAutoFireHold = false
  ): void {
    const fe = this.fishEngine;
    if (!fe || fe.status !== 'playing') return;
    const { ax, ay } = alreadyArena
      ? { ax: vxOrAx, ay: vyOrAy }
      : this.canvasToFishArena(vxOrAx, vyOrAy);

    // Tapping right on the turret base cycles cannon tier once (never on 60fps auto-fire hold)
    if (!alreadyArena && !fromAutoFireHold && Math.hypot(ax - fe.turretX, ay - fe.turretY) <= 44) {
      fe.cycleCannonTier();
      this.activePointerId = null;
      this.pointerDownPos = null;
      this.persistModeSession('chess', false);
      this.sim.audio.playClick();
      this.updateLiveCountersOnly();
      return;
    }

    const res = fe.fireShot(ax, ay, Boolean(this.sim.state.sandboxMode));
    if (res.fired) {
      if (!fromAutoFireHold) {
        this.bumpCompanionCharge();
        const virt = this.getVirtualCanvasSize();
        const vp = this.getFishViewportMetrics(virt.w, virt.h);
        const muzzleX = vp.offsetX + (fe.turretX + Math.cos(fe.aimAngle) * 32) * vp.scaleX;
        const muzzleY = vp.offsetY + (fe.turretY + Math.sin(fe.aimAngle) * 32) * vp.scaleY;
        const muzzleColor =
          res.weaponId !== 'normal'
            ? FISH_WEAPON_CATALOG[res.weaponId].accentColor
            : res.tier === 3
              ? '#fbbf24'
              : '#38bdf8';
        this.spawnBurst(muzzleX, muzzleY, muzzleColor, 5);
      }
      const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
      if (!fromAutoFireHold || nowMs - this.lastFishAutoSfxAt >= 280) {
        this.lastFishAutoSfxAt = nowMs;
        this.sim.audio.playClick();
      }
      if (!fromAutoFireHold) {
        this.updateLiveCountersOnly();
      }
    } else if (res.reason === 'no_ammo') {
      this.sim.audio.playClick();
    }
  }

  private handlePointerDown(vx: number, vy: number): void {
    if (this.mode === 'sudoku' && this.sudokuEngine) {
      const se = this.sudokuEngine;
      for (const [act, rect] of this.sudokuActionRects.entries()) {
        if (vx >= rect.x && vx <= rect.x + rect.w && vy >= rect.y && vy <= rect.y + rect.h) {
          if (act === 'undo') {
            this.triggerSudokuUndoAction();
          } else if (act === 'erase') {
            this.triggerSudokuClearAction(true);
          } else if (act === 'notes') {
            if (se.status === 'playing') {
              se.pencilMode = !se.pencilMode;
              if (se.pencilMode) se.eraseMode = false;
              this.persistSudokuSession(true);
              this.sim.audio.playClick();
              this.renderDOM();
            } else {
              this.sim.audio.playClick();
            }
          } else if (act === 'hint') {
            this.triggerSudokuHintAction();
          }
          return;
        }
      }

      const sm = this.getSudokuLayoutMetrics();
      if (
        vx >= sm.boardX &&
        vx <= sm.boardX + sm.boardPx &&
        vy >= sm.boardY &&
        vy <= sm.boardY + sm.boardPx
      ) {
        const c = Math.min(8, Math.max(0, Math.floor((vx - sm.boardX) / sm.cellPx)));
        const r = Math.min(8, Math.max(0, Math.floor((vy - sm.boardY) / sm.cellPx)));
        if (se.eraseMode) {
          const wasLost = se.status === 'lost';
          const wasErase = se.eraseMode;
          const wasFullMismatch = se.fullBoardMismatch;
          if (se.clearCellAt(r, c)) {
            se.eraseMode = false;
            se.selectCell(r, c);
            this.persistSudokuSession(true);
            const cx = sm.boardX + (c + 0.5) * sm.cellPx;
            const cy = sm.boardY + (r + 0.5) * sm.cellPx;
            this.spawnBurst(cx, cy, '#e7cba0', 10);
            this.sim.audio.playClick();
            if (wasLost || wasErase || wasFullMismatch !== se.fullBoardMismatch) {
              this.renderDOM();
            } else {
              this.updateLiveCountersOnly();
            }
            return;
          }
        }
        se.selectCell(r, c);
        this.persistSudokuSession(true);
        this.sim.audio.playClick();
        return;
      }

      for (const [digit, rect] of this.sudokuPadRects.entries()) {
        if (vx >= rect.x && vx <= rect.x + rect.w && vy >= rect.y && vy <= rect.y + rect.h) {
          this.applySudokuDigit(digit);
          return;
        }
      }
      return;
    }

    if (this.mode === 'caro' && this.minesEngine) {
      if (this.minesEngine.status !== 'playing' || this.minesWinRevealTimer > 0) return;
      const cell = this.getMinesCellAt(vx, vy);
      if (!cell) return;
      this.handleMinesCellTap(cell.r, cell.c);
      return;
    }

    if (this.mode === 'chess' && this.fishEngine) {
      if (this.fishEngine.status !== 'playing' || this.fishWinRevealTimer > 0) return;
      this.fireFishShooterAtCanvas(vx, vy, false);
      return;
    }

    if (this.mode === 'blocks' && this.onetEngine && this.onetEngine.status === 'playing') {
      const m = this.computeOnetBoardMetrics(this.onetEngine);
      if (
        vx >= m.originX &&
        vx <= m.originX + m.boardW &&
        vy >= m.originY &&
        vy <= m.originY + m.boardH
      ) {
        const dc = Math.min(
          m.dispCols - 1,
          Math.max(0, Math.floor((vx - m.originX) / m.cellW))
        );
        const dr = Math.min(
          m.dispRows - 1,
          Math.max(0, Math.floor((vy - m.originY) / m.cellH))
        );
        const r = m.transposed ? dc : dr;
        const c = m.transposed ? dr : dc;
        this.onetCursorCell = { r, c };
        this.handleOnetCellTap(r, c);
      } else {
        this.onetEngine.selected = null;
      }
      return;
    }

    if (this.mode === 'jigsaw' && this.jigsawEngine && this.jigsawEngine.status === 'playing') {
      const je = this.jigsawEngine;
      const m = this.computeJigsawBoardMetrics(je);
      const { nx, ny } = this.virtualToJigsawNorm(vx, vy, m);
      const hitRad = this.getJigsawMinHitRadiusNorm(m);
      const hitPiece = je.pickBoardPieceAtNorm(nx, ny, hitRad.rx, hitRad.ry);
      if (hitPiece !== null) {
        je.elevateCluster(hitPiece);
        const pc = je.getBoardPieceNormCenter(hitPiece);
        this.jigsawDragBoardPiece = hitPiece;
        this.jigsawActiveBoardPiece = hitPiece;
        this.jigsawDragGrabOffsetNorm = {
          dx: pc.nx - nx,
          dy: pc.ny - ny,
        };
        this.sim.audio.playClick();
        return;
      }
      if (je.selectedTrayPieceIdx !== null && nx >= -0.05 && nx <= 1.05 && ny >= -0.05 && ny <= 1.05) {
        const trayIdx = je.selectedTrayPieceIdx;
        if (je.spawnTrayPieceOntoBoard(trayIdx, nx, ny)) {
          this.jigsawActiveBoardPiece = trayIdx;
          this.finalizeJigsawBoardClusterDrop(trayIdx);
          this.renderJigsawTrayDockDOM();
        }
      }
      return;
    }
  }

  private handlePointerDrag(vx: number, vy: number): void {
    if (
      this.mode === 'jigsaw' &&
      this.jigsawEngine &&
      this.jigsawEngine.status === 'playing' &&
      this.jigsawDragBoardPiece !== null
    ) {
      const m = this.computeJigsawBoardMetrics(this.jigsawEngine);
      const { nx, ny } = this.virtualToJigsawNorm(vx, vy, m);
      this.jigsawEngine.movePieceClusterToNorm(
        this.jigsawDragBoardPiece,
        nx + this.jigsawDragGrabOffsetNorm.dx,
        ny + this.jigsawDragGrabOffsetNorm.dy
      );
      return;
    }

    if (this.mode === 'chess' && this.fishEngine && this.fishEngine.status === 'playing') {
      const { ax, ay } = this.canvasToFishArena(vx, vy);
      this.fishEngine.aimAt(ax, ay);
      return;
    }
  }

  private handlePointerHover(vx: number, vy: number): void {
    if (this.mode === 'chess' && this.fishEngine && this.fishEngine.status === 'playing') {
      const { ax, ay } = this.canvasToFishArena(vx, vy);
      this.fishEngine.aimAt(ax, ay);
      return;
    }

    if (this.mode === 'sudoku' && this.sudokuEngine) {
      const sm = this.getSudokuLayoutMetrics();
      if (
        vx >= sm.boardX &&
        vx <= sm.boardX + sm.boardPx &&
        vy >= sm.boardY &&
        vy <= sm.boardY + sm.boardPx
      ) {
        const c = Math.min(8, Math.max(0, Math.floor((vx - sm.boardX) / sm.cellPx)));
        const r = Math.min(8, Math.max(0, Math.floor((vy - sm.boardY) / sm.cellPx)));
        this.sudokuHoverCell = { r, c };
      } else {
        this.sudokuHoverCell = null;
      }
      let hoverPad: number | null = null;
      for (const [digit, rect] of this.sudokuPadRects.entries()) {
        if (vx >= rect.x && vx <= rect.x + rect.w && vy >= rect.y && vy <= rect.y + rect.h) {
          hoverPad = digit;
          break;
        }
      }
      this.sudokuHoverPadDigit = hoverPad;

      let hoverAct: SudokuQuickActionKey | null = null;
      for (const [act, rect] of this.sudokuActionRects.entries()) {
        if (vx >= rect.x && vx <= rect.x + rect.w && vy >= rect.y && vy <= rect.y + rect.h) {
          hoverAct = act;
          break;
        }
      }
      this.sudokuHoverAction = hoverAct;
      return;
    }
    this.sudokuHoverCell = null;
    this.sudokuHoverPadDigit = null;
    this.sudokuHoverAction = null;

    if (this.mode === 'caro' && this.minesEngine && this.minesEngine.status === 'playing') {
      this.minesHoverCell = this.getMinesCellAt(vx, vy);
      return;
    }
    this.minesHoverCell = null;

    if (this.mode === 'blocks' && this.onetEngine && this.onetEngine.status === 'playing') {
      const m = this.computeOnetBoardMetrics(this.onetEngine);
      if (
        vx >= m.originX &&
        vx <= m.originX + m.boardW &&
        vy >= m.originY &&
        vy <= m.originY + m.boardH
      ) {
        const dc = Math.min(
          m.dispCols - 1,
          Math.max(0, Math.floor((vx - m.originX) / m.cellW))
        );
        const dr = Math.min(
          m.dispRows - 1,
          Math.max(0, Math.floor((vy - m.originY) / m.cellH))
        );
        const r = m.transposed ? dc : dr;
        const c = m.transposed ? dr : dc;
        this.onetHoverCell = this.onetEngine.grid[r]?.[c] ? { r, c } : null;
      } else {
        this.onetHoverCell = null;
      }
      return;
    }
    this.onetHoverCell = null;
  }

  private handlePointerUp(vx: number, vy: number): void {
    if (this.mode === 'jigsaw' && this.jigsawEngine && this.jigsawDragBoardPiece !== null) {
      const draggedPiece = this.jigsawDragBoardPiece;
      this.jigsawDragBoardPiece = null;
      if (this.hasDragged && this.jigsawEngine.status === 'playing') {
        const m = this.computeJigsawBoardMetrics(this.jigsawEngine);
        const { nx, ny } = this.virtualToJigsawNorm(vx, vy, m);
        this.jigsawEngine.movePieceClusterToNorm(
          draggedPiece,
          nx + this.jigsawDragGrabOffsetNorm.dx,
          ny + this.jigsawDragGrabOffsetNorm.dy
        );
      }
      this.finalizeJigsawBoardClusterDrop(draggedPiece);
      return;
    }
  }

  private computeOnetBoardMetrics(engine: CreatureOnetEngine): {
    timerBarX: number;
    timerBarY: number;
    timerBarW: number;
    timerBarH: number;
    frameX: number;
    frameY: number;
    frameW: number;
    frameH: number;
    originX: number;
    originY: number;
    cellW: number;
    cellH: number;
    outerTrackMargin: number;
    boardW: number;
    boardH: number;
    dispRows: number;
    dispCols: number;
    transposed: boolean;
  } {
    const virt = this.getVirtualCanvasSize();
    const minDim = Math.min(virt.w, virt.h);
    // Tự xoay chiều lưới cols × rows theo tỷ lệ thực tế của màn hình mobile dọc / ngang / gập
    const transposed =
      (virt.h > virt.w * 1.03 && engine.cols > engine.rows) ||
      (virt.w > virt.h * 1.03 && engine.rows > engine.cols) ||
      (Math.abs(virt.h - virt.w) <= virt.w * 0.03 &&
        this.isMobileBoardLayout() &&
        engine.cols > engine.rows);
    const dispRows = transposed ? engine.cols : engine.rows;
    const dispCols = transposed ? engine.rows : engine.cols;

    const outerTrackMargin = Math.max(4, Math.min(10, Math.round(minDim * 0.013)));
    const timerHeaderGap = minDim < 360 ? 3 : 4;
    const timerBarH = minDim < 360 ? 14 : 17;
    const timerHeaderTotal = timerBarH + timerHeaderGap;
    const boxPad = minDim < 360 ? 1 : 2;
    const availW = Math.max(140, virt.w - (outerTrackMargin + boxPad) * 2);
    const availH = Math.max(120, virt.h - (outerTrackMargin + boxPad) * 2 - timerHeaderTotal);
    const maxTileSide = this.isMobileBoardLayout() ? 116 : 126;
    const rawCellW = Math.min(maxTileSide, availW / dispCols);
    const rawCellH = Math.min(maxTileSide * 1.08, availH / dispRows);
    const cellW = Math.min(rawCellW, rawCellH * 1.35);
    const cellH = Math.min(rawCellH, rawCellW * 1.35);
    const boardW = dispCols * cellW;
    const boardH = dispRows * cellH;
    const frameW = boardW + outerTrackMargin * 2;
    const frameH = boardH + outerTrackMargin * 2;
    const totalUnitH = timerHeaderTotal + frameH;
    const unitTopY = (virt.h - totalUnitH) * 0.5;
    const frameX = (virt.w - frameW) * 0.5;
    const frameY = unitTopY + timerHeaderTotal;
    const originX = frameX + outerTrackMargin;
    const originY = frameY + outerTrackMargin;
    const timerBarW = Math.min(virt.w - 10, Math.max(Math.min(220, virt.w - 12), frameW));
    const timerBarX = (virt.w - timerBarW) * 0.5;
    const timerBarY = unitTopY;
    return {
      timerBarX,
      timerBarY,
      timerBarW,
      timerBarH,
      frameX,
      frameY,
      frameW,
      frameH,
      originX,
      originY,
      cellW,
      cellH,
      outerTrackMargin,
      boardW,
      boardH,
      dispRows,
      dispCols,
      transposed,
    };
  }

  private onetPointToPixel(
    pt: OnetPoint,
    _engine: CreatureOnetEngine,
    m: ReturnType<PuzzleArcadeModalController['computeOnetBoardMetrics']>
  ): { x: number; y: number } {
    const dr = m.transposed ? pt.c : pt.r;
    const dc = m.transposed ? pt.r : pt.c;
    const borderOffset = Math.round(m.outerTrackMargin * 0.58);
    const px =
      dc < 0
        ? m.originX - borderOffset
        : dc >= m.dispCols
          ? m.originX + m.boardW + borderOffset
          : m.originX + (dc + 0.5) * m.cellW;
    const py =
      dr < 0
        ? m.originY - borderOffset
        : dr >= m.dispRows
          ? m.originY + m.boardH + borderOffset
          : m.originY + (dr + 0.5) * m.cellH;
    return { x: px, y: py };
  }

  private handleOnetCellTap(r: number, c: number): void {
    if (!this.onetEngine || this.onetEngine.status !== 'playing') return;
    const res = this.onetEngine.tapCell(r, c);
    if (
      res.action === 'empty' ||
      res.action === 'selected' ||
      res.action === 'deselected' ||
      res.action === 'switched'
    ) {
      this.persistModeSession('blocks', false);
      this.sim.audio.playClick();
      return;
    }
    if (res.action === 'blocked') {
      this.onetBlockedFlash = { r, c, age: 0, duration: 0.28 };
      this.sim.audio.playClick();
      this.updateLiveCountersOnly();
      return;
    }
    if (res.action === 'matched') {
      this.bumpCompanionCharge();
      this.drainOnetMatchVfx(Boolean(res.autoShuffled));
      const comboLv = Math.min(6, Math.max(1, this.onetEngine.combo));
      this.sim.audio.playMatchPop(comboLv);
      if (this.onetEngine.combo >= 4) {
        this.hitStopTimer = 0.028;
      }
      if ((res.autoShuffled || res.lost) && this.onetEngine.lastAutoShuffleNotice) {
        this.showToast(this.onetEngine.lastAutoShuffleNotice, res.lost ? '💔' : '🔀');
      }
      if (res.won) {
        this.onetWinRevealTimer = 0.3;
        this.updateLiveCountersOnly();
      } else if (res.lost || res.autoShuffled) {
        this.persistModeSession('blocks', true);
        this.renderDOM();
      } else {
        this.persistModeSession('blocks', true);
        this.updateLiveCountersOnly();
      }
    }
  }

  private drainOnetMatchVfx(skipSlideAnims = false): void {
    if (!this.onetEngine) return;
    const m = this.computeOnetBoardMetrics(this.onetEngine);
    while (this.onetEngine.matchVfxQueue.length > 0) {
      const ev = this.onetEngine.matchVfxQueue.shift()!;
      const pts = ev.waypoints.map((wp) => this.onetPointToPixel(wp, this.onetEngine!, m));
      this.onetBeams.push({
        points: pts,
        accent: '#ef4444',
        age: 0,
        duration: 0.45,
        bonusTimeSec: ev.bonusTimeSec,
      });
      const pFrom = this.onetPointToPixel(ev.from, this.onetEngine, m);
      const pTo = this.onetPointToPixel(ev.to, this.onetEngine, m);
      this.spawnBurst(pFrom.x, pFrom.y, '#ef4444', 10);
      this.spawnBurst(pTo.x, pTo.y, '#ef4444', 10);
    }
    if (skipSlideAnims) {
      this.onetEngine.slideVfxQueue.length = 0;
      this.onetSlideAnims.clear();
      return;
    }
    while (this.onetEngine.slideVfxQueue.length > 0) {
      const sev = this.onetEngine.slideVfxQueue.shift()!;
      this.onetSlideAnims.set(`${sev.toR},${sev.toC}`, {
        fromR: sev.fromR,
        fromC: sev.fromC,
        age: 0,
        duration: 0.19,
      });
    }
  }

  private drainTilePopVfx(): void {
    if (!this.tileEngine) return;
    while (this.tileEngine.poppedSymbolVfx.length > 0) {
      const ev = this.tileEngine.poppedSymbolVfx.shift()!;
      const sym = TILE_MATCH_SYMBOLS.find((s) => s.id === ev.symbolId);
      const sx = TILE_TRAY_X + 12 + (ev.slotIdx + 0.5) * TILE_TRAY_SLOT_W;
      const sy = TILE_TRAY_Y + TILE_TRAY_H * 0.5;
      this.spawnBurst(sx, sy, sym?.accent ?? '#facc15', 24);
    }
  }

  private getTileScreenCenter(t: LayeredTileCard): { x: number; y: number } {
    const lift = t.layer * 4.5;
    return {
      x: TILE_GRID_ORIGIN_X + (t.gx + 0.5) * TILE_STEP_X - lift * 0.6,
      y: TILE_GRID_ORIGIN_Y + (t.gy + 0.5) * TILE_STEP_Y - lift,
    };
  }

  private findTopFreeTileAt(vx: number, vy: number): LayeredTileCard | null {
    if (!this.tileEngine || this.tileEngine.status !== 'playing') return null;
    const freeTiles = this.tileEngine.tiles
      .filter((t) => this.tileEngine!.isTileFree(t))
      .sort((a, b) => (b.layer !== a.layer ? b.layer - a.layer : b.gy - a.gy));

    for (const t of freeTiles) {
      const pos = this.getTileScreenCenter(t);
      if (
        Math.abs(vx - pos.x) <= TILE_CARD_W * 0.5 &&
        Math.abs(vy - pos.y) <= TILE_CARD_H * 0.5
      ) {
        return t;
      }
    }
    return null;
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
            this.jigsawBakeCache.bakedPiecesCount < this.jigsawEngine.totalPieces)
      );
    return (
      jigsawBaking ||
      this.hitStopTimer > 0 ||
      this.activePointerId !== null ||
      this.jigsawDragBoardPiece !== null ||
      this.jigsawTrayDragState !== null ||
      this.jigsawWinRevealTimer > 0 ||
      this.minesWinRevealTimer > 0 ||
      this.fishWinRevealTimer > 0 ||
      this.fishShakeTimer > 0 ||
      (this.mode === 'chess' && this.fishEngine?.status === 'playing') ||
      this.onetWinRevealTimer > 0 ||
      this.onetBlockedFlash !== null ||
      this.onetBeams.length > 0 ||
      this.onetSlideAnims.size > 0 ||
      this.particles.length > 0 ||
      this.flyingTiles.length > 0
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

  private tickAnimations(dt: number): void {
    if (this.hitStopTimer > 0) {
      this.hitStopTimer = Math.max(0, this.hitStopTimer - dt);
      return;
    }

    if (!this.victoryClaimed) {
      if (this.mode === 'sudoku' && this.sudokuEngine) {
        const isPageHidden = typeof document !== 'undefined' && document.hidden;
        if (!isPageHidden && !this.rescueContext && this.sudokuEngine.status === 'playing') {
          this.sudokuAutoSaveAccumSec += dt;
          if (this.sudokuAutoSaveAccumSec >= 5) {
            this.sudokuAutoSaveAccumSec = 0;
            this.persistSudokuSession(true);
            this.persistActiveModalResumeMarker();
          }
        }
      } else if (this.mode === 'blocks') {
        if (this.onetWinRevealTimer > 0) {
          this.onetWinRevealTimer -= dt;
          if (this.onetWinRevealTimer <= 0) {
            this.onetWinRevealTimer = 0;
            this.checkAndClaimVictory();
          }
        } else if (this.onetEngine && this.onetEngine.status === 'playing') {
          const isPageHidden = typeof document !== 'undefined' && document.hidden;
          const openDlg = this.root.querySelector('#puzzleArcadeDialog') as HTMLDialogElement | null;
          if (!isPageHidden && openDlg?.open) {
            const tick = this.onetEngine.tickTimer(dt, Boolean(this.sim.state.sandboxMode));
            if (tick.timedOut) {
              this.onetAutoSaveAccumSec = 0;
              this.persistModeSession('blocks', true);
              this.sim.audio.playCheekyAlert();
              if (this.onetEngine.lastAutoShuffleNotice) {
                this.showToast(this.onetEngine.lastAutoShuffleNotice, '⏰');
              }
              this.renderDOM();
            } else {
              if (tick.wholeSecondChanged) {
                this.updateLiveCountersOnly();
              }
              if (!this.rescueContext) {
                this.onetAutoSaveAccumSec += dt;
                if (this.onetAutoSaveAccumSec >= 5) {
                  this.onetAutoSaveAccumSec = 0;
                  this.persistModeSession('blocks', true);
                  this.persistActiveModalResumeMarker();
                }
              }
            }
          }
        }
      } else if (this.mode === 'jigsaw') {
        if (this.jigsawWinRevealTimer > 0) {
          this.jigsawWinRevealTimer -= dt;
          if (this.jigsawWinRevealTimer <= 0) {
            this.jigsawWinRevealTimer = 0;
            this.checkAndClaimVictory();
          }
        } else if (this.jigsawEngine && this.jigsawEngine.status === 'playing') {
          const isPageHidden = typeof document !== 'undefined' && document.hidden;
          const openDlg = this.root.querySelector('#puzzleArcadeDialog') as HTMLDialogElement | null;
          if (!isPageHidden && openDlg?.open) {
            const tick = this.jigsawEngine.tickTimer(dt, Boolean(this.sim.state.sandboxMode));
            if (tick.timedOut) {
              this.jigsawAutoSaveAccumSec = 0;
              this.cleanupJigsawTrayDrag();
              this.persistModeSession('jigsaw', true);
              this.sim.audio.playCheekyAlert();
              this.showToast('Hết giờ ghép tranh · dùng Bùa Phượng Hoàng để tiếp sức', '⏰');
              this.renderDOM();
            } else {
              if (tick.wholeSecondChanged) {
                this.updateLiveCountersOnly();
                this.forceImmediateRedraw = true;
              }
              if (!this.rescueContext) {
                this.jigsawAutoSaveAccumSec += dt;
                if (this.jigsawAutoSaveAccumSec >= 5) {
                  this.jigsawAutoSaveAccumSec = 0;
                  this.persistModeSession('jigsaw', true);
                  this.persistActiveModalResumeMarker();
                }
              }
            }
          }
        }
      } else if (this.mode === 'caro' && this.minesWinRevealTimer > 0) {
        this.minesWinRevealTimer -= dt;
        this.minesFireworkTimer -= dt;
        if (this.minesFireworkTimer <= 0) {
          this.minesFireworkTimer = 0.24;
          const virt = this.getVirtualCanvasSize();
          this.spawnWeasleyFireworks(virt.w * 0.5, virt.h * 0.45, 2);
        }
        if (this.minesWinRevealTimer <= 0) {
          this.minesWinRevealTimer = 0;
          this.checkAndClaimVictory();
        }
      } else if (this.mode === 'caro' && this.minesEngine?.status === 'won' && !this.victoryClaimed) {
        this.checkAndClaimVictory();
      } else if (this.mode === 'chess') {
        if (this.fishWinRevealTimer > 0) {
          stepFishShooterFx(this.fishEngine, dt, performance.now() * 0.001);
          this.fishWinRevealTimer -= dt;
          if (this.fishWinRevealTimer <= 0) {
            this.fishWinRevealTimer = 0;
            this.checkAndClaimVictory();
          }
        } else if (this.fishEngine && this.fishEngine.status === 'won') {
          this.checkAndClaimVictory();
        } else if (this.fishEngine && this.fishEngine.status === 'playing') {
          const isPageHidden = typeof document !== 'undefined' && document.hidden;
          const openDlg = this.root.querySelector('#puzzleArcadeDialog') as HTMLDialogElement | null;
          if (!isPageHidden && openDlg?.open) {
            if (
              (this.fishEngine.autoFire || this.activePointerId !== null) &&
              this.fishEngine.fireCooldown <= 0
            ) {
              if (this.activePointerId !== null) {
                this.fireFishShooterAtCanvas(
                  this.pointerCurrPos.vx,
                  this.pointerCurrPos.vy,
                  false,
                  true
                );
              } else {
                this.fireFishShooterAtCanvas(
                  this.fishEngine.aimX,
                  this.fishEngine.aimY,
                  true,
                  true
                );
              }
            }
            const tick = this.fishEngine.tick(dt, Boolean(this.sim.state.sandboxMode));
            stepFishShooterFx(this.fishEngine, dt, performance.now() * 0.001);
            const virt = this.getVirtualCanvasSize();
            const vp = this.getFishViewportMetrics(virt.w, virt.h);
            if (tick.wallBounces?.length) {
              for (const wb of tick.wallBounces.slice(0, 2)) {
                this.spawnBurst(vp.offsetX + wb.x * vp.scaleX, vp.offsetY + wb.y * vp.scaleY, '#67e8f9', 2);
              }
            }
            if (tick.collectedDrops?.length) {
              for (const dropEv of tick.collectedDrops) {
                const dx = vp.offsetX + dropEv.x * vp.scaleX;
                const dy = vp.offsetY + dropEv.y * vp.scaleY;
                this.spawnBurst(dx, dy, dropEv.color, 14);
                this.sim.audio.playPowerupBlast();
              }
            }
            if (tick.completedMissions?.length) {
              this.spawnBurst(virt.w * 0.5, 86, '#34d399', 18);
              this.sim.audio.playPowerupBlast();
            }
            if (tick.caughtEvents.length > 0) {
              this.bumpCompanionCharge();
            }
            for (const ev of tick.caughtEvents) {
              const cx = vp.offsetX + ev.x * vp.scaleX;
              const cy = vp.offsetY + ev.y * vp.scaleY;
              triggerFishCaptureBurst(this.fishEngine, ev);
              this.spawnBurst(cx, cy, ev.isExplosion ? '#67e8f9' : '#34d399', ev.isExplosion ? 10 : 6);
              this.spawnBurst(cx, cy, '#fde047', ev.isExplosion ? 8 : 5);
              if (ev.isExplosion) {
                this.sim.audio.playPowerupBlast();
                const reducedMotion =
                  typeof window !== 'undefined' &&
                  Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
                if (!reducedMotion) {
                  this.fishShakeTimer = 0.2;
                  this.fishShakeAmp = 3.2;
                }
              } else {
                this.sim.audio.playMatchPop(Math.min(6, Math.max(1, this.fishEngine.combo)));
              }
            }
            if (tick.won) {
              this.hitStopTimer = 0.035;
              this.sim.audio.playPowerupBlast();
              this.spawnWeasleyFireworks(virt.w * 0.5, virt.h * 0.45, 3);
              this.fishWinRevealTimer = 0.48;
              this.updateLiveCountersOnly();
            } else if (tick.timedOut) {
              this.fishAutoSaveAccumSec = 0;
              this.persistModeSession('chess', true);
              this.sim.audio.playCheekyAlert();
              this.renderDOM();
            } else {
              if (
                tick.wholeSecondChanged ||
                tick.caughtEvents.length > 0 ||
                Boolean(tick.collectedDrops?.length) ||
                Boolean(tick.completedMissions?.length)
              ) {
                this.updateLiveCountersOnly();
              }
              if (!this.rescueContext) {
                this.fishAutoSaveAccumSec += dt;
                if (this.fishAutoSaveAccumSec >= 5) {
                  this.fishAutoSaveAccumSec = 0;
                  this.persistModeSession('chess', true);
                  this.persistActiveModalResumeMarker();
                }
              }
            }
          }
        }
      }
    }

    if (this.fishShakeTimer > 0) {
      this.fishShakeTimer = Math.max(0, this.fishShakeTimer - dt);
    }

    if (this.onetBlockedFlash) {
      this.onetBlockedFlash.age += dt;
      if (this.onetBlockedFlash.age >= this.onetBlockedFlash.duration) {
        this.onetBlockedFlash = null;
      }
    }

    for (let i = this.onetBeams.length - 1; i >= 0; i--) {
      const b = this.onetBeams[i];
      b.age += dt;
      if (b.age >= b.duration) {
        this.onetBeams.splice(i, 1);
      }
    }

    for (const [key, anim] of this.onetSlideAnims.entries()) {
      anim.age += dt;
      if (anim.age >= anim.duration) {
        this.onetSlideAnims.delete(key);
      }
    }

    const isUnderwater = this.mode === 'chess';
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.age += dt;
      if (p.age >= p.duration) {
        this.particles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (isUnderwater) {
        p.vy -= 38 * dt;
        p.vx *= Math.max(0, 1 - 2.2 * dt);
        p.vy *= Math.max(0, 1 - 1.6 * dt);
      } else {
        p.vy += 320 * dt;
      }
      p.rot += p.vRot * dt;
    }

    for (let i = this.flyingTiles.length - 1; i >= 0; i--) {
      const f = this.flyingTiles[i];
      f.age += dt;
      if (f.age >= f.duration) {
        this.flyingTiles.splice(i, 1);
      }
    }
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
      get flyingTiles() { return self.flyingTiles; },
      get hoveredTileUid() { return self.hoveredTileUid; },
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
      get chessPieceImages() { return self.chessPieceImages; },
      get parlorBgImage() { return self.parlorBgImage; },
      get hogwartsMinesBgImage() { return self.hogwartsMinesBgImage; },
      get blackLakeUnderwaterBgImage() { return self.blackLakeUnderwaterBgImage; },
      get blackLakeCreaturesAtlas() { return self.blackLakeCreaturesAtlas; },
      get lakeBgImage() { return self.lakeBgImage; },
      get unicornLakeBgImage() { return self.unicornLakeBgImage; },
      get yuleCaroBgImage() { return self.yuleCaroBgImage; },
      get cachedFishBgCanvas() { return self.cachedFishBgCanvas; },
      set cachedFishBgCanvas(v) { self.cachedFishBgCanvas = v; },
      get cachedFishBgKey() { return self.cachedFishBgKey; },
      set cachedFishBgKey(v) { self.cachedFishBgKey = v; },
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
      getTileScreenCenter: (t) => self.getTileScreenCenter(t),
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
  // CANVAS 2D RENDERER DELEGATIONS (extracted to src/ui/puzzleRenderers/)
  // --------------------------------------------------------------------------

  private drawUnicornSanctuaryBackdrop(ctx: CanvasRenderingContext2D, w: number, h: number): void {
    renderUnicornSanctuaryBackdrop(this.getRenderHost(), ctx, w, h);
  }

  private drawCreatureOnetScene(ctx: CanvasRenderingContext2D, engine: CreatureOnetEngine): void {
    renderCreatureOnetScene(this.getRenderHost(), ctx, engine);
  }

  private drawTileMatchScene(ctx: CanvasRenderingContext2D, engine: TileMatchZenEngine): void {
    renderTileMatchScene(this.getRenderHost(), ctx, engine);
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
    renderClassicSudokuBackdrop(this.getRenderHost(), ctx, virtW, virtH);
  }

  private drawSudokuScene(ctx: CanvasRenderingContext2D, engine: SudokuPuzzleEngine): void {
    renderSudokuScene(this.getRenderHost(), ctx, engine);
  }

  private drawHogwartsMinesBackdrop(
    ctx: CanvasRenderingContext2D,
    virtW = PA_VIRTUAL_W,
    virtH = PA_VIRTUAL_H
  ): void {
    renderHogwartsMinesBackdrop(this.getRenderHost(), ctx, virtW, virtH);
  }

  private drawMinesweeperScene(ctx: CanvasRenderingContext2D, engine: MinesweeperEngine): void {
    renderMinesweeperScene(this.getRenderHost(), ctx, engine);
  }

  private drawFishShooterBackdrop(ctx: CanvasRenderingContext2D, virtW: number, virtH: number): void {
    renderFishShooterBackdrop(this.getRenderHost(), ctx, virtW, virtH);
  }

  private renderFishMissionsBarHtml(fe: FishShooterEngine): string {
    const needsMissionsOnly = fe.score >= fe.targetScore && !fe.allMissionsCompleted;
    const pillsHtml = fe.missions
      .map((m) => {
        const cls = `pa-fish-mission-pill${m.completed ? ' is-done' : ''}${
          needsMissionsOnly && !m.completed ? ' is-urgent' : ''
        }`;
        const progress = m.completed ? '✓' : `${m.current}/${m.target}`;
        return `<span class="${cls}" data-fish-mission-id="${escapeHtml(m.id)}" title="${escapeHtml(m.labelVi)}"><span class="pa-fish-mission-lbl">${escapeHtml(m.labelVi)}</span><strong class="pa-fish-mission-count">${progress}</strong></span>`;
      })
      .join('');
    return `
      <div id="paFishMissionsBar" class="pa-fish-missions-bar${needsMissionsOnly ? ' is-urgent' : ''}${fe.allMissionsCompleted ? ' is-all-done' : ''}" role="region" aria-label="Nhiệm vụ qua màn Bắn Cá">
        <span class="pa-fish-missions-head">Nhiệm vụ <strong id="paFishMissionRatio">${fe.completedMissionsCount}/${fe.missions.length}</strong></span>
        <div class="pa-fish-missions-list">${pillsHtml}</div>
      </div>
    `;
  }

  private drawFishShooterScene(ctx: CanvasRenderingContext2D, engine: FishShooterEngine): void {
    renderFishShooterScene(this.getRenderHost(), ctx, engine);
  }

  private cleanupJigsawTrayDrag(): void {
    if (this.jigsawTrayDragState?.ghostEl) {
      this.jigsawTrayDragState.ghostEl.remove();
    }
    this.jigsawTrayDragState = null;
  }

  private computeJigsawBoardMetrics(engine: MasterJigsawEngine): {
    timerBarX: number;
    timerBarY: number;
    timerBarW: number;
    timerBarH: number;
    frameX: number;
    frameY: number;
    frameW: number;
    frameH: number;
    boardX: number;
    boardY: number;
    boardW: number;
    boardH: number;
    boardAspect: number;
    cellW: number;
    cellH: number;
  } {
    const virt = this.getVirtualCanvasSize();
    const minDim = Math.min(virt.w, virt.h);
    const timerBarH = minDim < 380 ? 13 : 15;
    const timerGap = 2;
    const timerTotal = timerBarH + timerGap;
    const framePad = Math.max(3, Math.min(6, Math.round(minDim * 0.009)));
    const outerMargin = 2;
    const availW = Math.max(120, virt.w - (outerMargin + framePad) * 2);
    const availH = Math.max(96, virt.h - timerTotal - (outerMargin + framePad) * 2);
    const boardAspect = resolveJigsawBoardAspect(engine.rows, engine.cols, availW, availH);

    let boardW = availW;
    let boardH = boardW / boardAspect;
    if (boardH > availH) {
      boardH = availH;
      boardW = boardH * boardAspect;
    }

    const frameW = boardW + framePad * 2;
    const frameH = boardH + framePad * 2;
    const totalH = timerTotal + frameH;
    const topY = Math.max(1, (virt.h - totalH) * 0.5);
    const frameX = (virt.w - frameW) * 0.5;
    const frameY = topY + timerTotal;
    const boardX = frameX + framePad;
    const boardY = frameY + framePad;
    const timerBarW = Math.min(virt.w - 6, Math.max(Math.min(220, virt.w - 8), frameW));
    const timerBarX = (virt.w - timerBarW) * 0.5;

    return {
      timerBarX,
      timerBarY: topY,
      timerBarW,
      timerBarH,
      frameX,
      frameY,
      frameW,
      frameH,
      boardX,
      boardY,
      boardW,
      boardH,
      boardAspect,
      cellW: boardW / Math.max(1, engine.cols),
      cellH: boardH / Math.max(1, engine.rows),
    };
  }

  private virtualToJigsawNorm(
    vx: number,
    vy: number,
    m: ReturnType<PuzzleArcadeModalController['computeJigsawBoardMetrics']>
  ): { nx: number; ny: number } {
    return {
      nx: (vx - m.boardX) / Math.max(1, m.boardW),
      ny: (vy - m.boardY) / Math.max(1, m.boardH),
    };
  }

  private getJigsawMinHitRadiusNorm(
    m: ReturnType<PuzzleArcadeModalController['computeJigsawBoardMetrics']>
  ): { rx: number; ry: number } {
    const z = Math.max(0.5, sharedMinigameViewport.getState('jigsaw').zoom);
    const minHitCssPx = 19;
    return {
      rx: Math.min(0.16, minHitCssPx / Math.max(40, m.boardW * z)),
      ry: Math.min(0.16, minHitCssPx / Math.max(40, m.boardH * z)),
    };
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
    renderJigsawScene(this.getRenderHost(), ctx, engine);
  }

  private syncJigsawStageAfterTrayResize(): void {
    syncJigsawStageAfterResize(this.getRenderHost());
  }

  private captureJigsawTrayScrollState(): void {
    captureJigsawTrayScroll(this.getRenderHost());
  }

  private renderJigsawTrayDockDOM(preserveScroll = true): void {
    renderJigsawTrayDock(this.getRenderHost(), preserveScroll);
  }

  private paintVisibleJigsawTrayThumbnails(): void {
    paintVisibleJigsawTrayThumbs(this.getRenderHost());
  }

  private paintSingleJigsawPieceCanvas(cvs: HTMLCanvasElement, pieceIdx: number): void {
    paintSingleJigsawPiece(this.getRenderHost(), cvs, pieceIdx);
  }

  private drawParticles(ctx: CanvasRenderingContext2D): void {
    renderArcadeParticles(this.getRenderHost(), ctx);
  }
}
