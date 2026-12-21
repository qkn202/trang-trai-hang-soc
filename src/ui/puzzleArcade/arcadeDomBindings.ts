// DOM event bindings for Đại Sảnh Khảo Thí Pháp Thuật Hogwarts toolbar, tabs, boosters & overlays.

import {
  CreatureOnetEngine,
  FishShooterEngine,
  JigsawArtStyle,
  JigsawAtlasBakeCache,
  MasterJigsawEngine,
  MinesweeperEngine,
  sanitizeJigsawPreferredStyles,
  SudokuPuzzleEngine,
} from '../../sim/puzzleArcadeEngine';
import { ParkSimulation } from '../../sim/simulation';
import {
  BonusArcadeGameId,
  MinigameRescueContext,
  PuzzleArcadeMode,
} from '../../types/game';
import { BonusArcadeBridgeController } from '../bonusArcadeBridge';
import { getLoadedFishRenderer } from '../puzzleRenderers/lazyRenderers';
import { OnetSlideAnim } from '../puzzleRenderers/sharedCanvasHelpers';
import {
  JigsawBoardMetrics,
  MinesBoardMetrics,
  SudokuLayoutMetrics,
} from './boardLayoutMetrics';

export interface ArcadeDomBindingsHost {
  readonly root: HTMLElement;
  readonly sim: ParkSimulation;
  readonly mode: PuzzleArcadeMode;
  readonly activeBonusGame: BonusArcadeGameId | null;
  readonly bonusBridge: BonusArcadeBridgeController;
  readonly sudokuEngine: SudokuPuzzleEngine | null;
  readonly minesEngine: MinesweeperEngine | null;
  readonly fishEngine: FishShooterEngine | null;
  readonly onetEngine: CreatureOnetEngine | null;
  readonly jigsawEngine: MasterJigsawEngine | null;
  readonly rescueContext: MinigameRescueContext | null;
  readonly victoryClaimed: boolean;
  readonly onetSlideAnims: Map<string, OnetSlideAnim>;
  forceImmediateRedraw: boolean;
  minesWinRevealTimer: number;
  minesModeFlashTimer: number;
  fishWinRevealTimer: number;
  onetWinRevealTimer: number;
  jigsawWinRevealTimer: number;
  jigsawTrayCollapsed: boolean;
  jigsawActiveBoardPiece: number | null;
  jigsawStylePopoverOpen: boolean;
  jigsawBakeCache: JigsawAtlasBakeCache | null;
  snackPieUsedThisAttempt: boolean;
  lastSeenSosRescuedAt: number;
  inspectingTurningPoint: boolean;
  onParentRefresh: () => void;
  onSwitchToMatch3: () => void;
  onOpenLeaderboard?: (mode: PuzzleArcadeMode | BonusArcadeGameId) => void;
  showToast: (msg: string, icon?: string) => void;
  switchMode: (mode: PuzzleArcadeMode) => void;
  switchBonusGame: (gameId: BonusArcadeGameId) => void;
  ensureYuleArcadeAssetsLoaded: () => void;
  renderDOM: () => void;
  updateLiveCountersOnly: () => void;
  drawFrame: () => void;
  triggerSudokuUndoAction: () => void;
  triggerSudokuClearAction: (fromButton?: boolean) => void;
  triggerSudokuHintAction: () => void;
  persistSudokuSession: (saveToDisk?: boolean) => void;
  persistModeSession: (mode: PuzzleArcadeMode, saveToDisk?: boolean) => void;
  bumpCompanionCharge: (actionHint?: number) => void;
  computeMinesBoardMetrics: (engine: MinesweeperEngine) => MinesBoardMetrics;
  computeJigsawBoardMetrics: (engine: MasterJigsawEngine) => JigsawBoardMetrics;
  getSudokuLayoutMetrics: () => SudokuLayoutMetrics;
  getVirtualCanvasSize: () => { w: number; h: number };
  spawnBurst: (vx: number, vy: number, color: string, count?: number) => void;
  spawnWeasleyFireworks: (cx?: number, cy?: number, bursts?: number) => void;
  resetInteractionState: () => void;
  ensureEngineForMode: (mode: PuzzleArcadeMode, forceRestart: boolean) => void;
  isActiveEngineWon: () => boolean;
  getActiveEngineStage: () => number;
  checkAndClaimVictory: () => void;
  drainOnetMatchVfx: (skipSlideAnims?: boolean) => void;
  renderJigsawTrayDockDOM: (preserveScroll?: boolean) => void;
  syncJigsawStageAfterTrayResize: () => void;
}

export function bindPuzzleArcadeDomControls(box: HTMLElement, host: ArcadeDomBindingsHost): void {
  box.querySelectorAll<HTMLButtonElement>('[data-pa-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = btn.dataset.paMode as PuzzleArcadeMode;
      if (m && (host.activeBonusGame !== null || m !== host.mode)) {
        host.switchMode(m);
      }
    });
  });

  host.bonusBridge.bindControls(box, (gid) => {
    host.switchBonusGame(gid);
  });

  box.querySelector('#btnPaGoMatch3')?.addEventListener('click', () => {
    if (host.activeBonusGame) {
      host.bonusBridge.deactivate();
    }
    const dlg = host.root.querySelector('#puzzleArcadeDialog') as HTMLDialogElement | null;
    dlg?.close();
    host.onSwitchToMatch3();
  });

  box.querySelector('#btnPaOpenLeaderboard')?.addEventListener('click', () => {
    host.sim.audio.playClick();
    host.onOpenLeaderboard?.(host.activeBonusGame ?? host.mode);
  });

  box.querySelector('#btnPaToggleYuleSkin')?.addEventListener('click', () => {
    host.sim.audio.playClick();
    const active = host.sim.toggleYuleVisualTheme();
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.yuleTheme = active ? 'true' : 'false';
    }
    if (active) {
      host.ensureYuleArcadeAssetsLoaded();
    }
    host.forceImmediateRedraw = true;
    host.onParentRefresh();
    if (host.activeBonusGame) {
      const toggleBtn = box.querySelector('#btnPaToggleYuleSkin');
      toggleBtn?.classList.toggle('is-yule-active', active);
      toggleBtn?.setAttribute('aria-pressed', String(active));
    } else {
      host.renderDOM();
    }
  });

  box.querySelector('#btnPaVictoryLeaderboard')?.addEventListener('click', () => {
    host.sim.audio.playClick();
    host.onOpenLeaderboard?.(host.mode);
  });

  box.querySelector('#btnPaJumpRequiredTrial')?.addEventListener('click', () => {
    const req = host.sim.getRequiredLevelTrial();
    if (!req) return;
    if (req.kind === 'match3') {
      const dlg = host.root.querySelector('#puzzleArcadeDialog') as HTMLDialogElement | null;
      dlg?.close();
      host.onSwitchToMatch3();
    } else {
      host.switchMode(req.kind);
    }
  });

  // Classic Sudoku controls
  box.querySelector('#btnPaSudokuUndo')?.addEventListener('click', () => {
    host.triggerSudokuUndoAction();
  });

  box.querySelector('#btnPaSudokuPencil')?.addEventListener('click', () => {
    if (!host.sudokuEngine || host.sudokuEngine.status !== 'playing') return;
    host.sudokuEngine.pencilMode = !host.sudokuEngine.pencilMode;
    if (host.sudokuEngine.pencilMode) {
      host.sudokuEngine.eraseMode = false;
    }
    host.persistSudokuSession(true);
    host.sim.audio.playClick();
    host.renderDOM();
  });

  box.querySelector('#btnPaSudokuClear')?.addEventListener('click', () => {
    host.triggerSudokuClearAction(true);
  });

  box.querySelector('#btnPaSudokuHint')?.addEventListener('click', () => {
    host.triggerSudokuHintAction();
  });

  // Minesweeper ("Dò Mìn Phép Thuật") controls
  const triggerMinesModeFlash = () => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
      host.minesModeFlashTimer = 0.36;
    }
  };

  box.querySelector('#btnPaMinesDig')?.addEventListener('click', () => {
    const me = host.minesEngine;
    if (!me || me.status !== 'playing') return;
    if (!me.flagMode) return;
    me.flagMode = false;
    triggerMinesModeFlash();
    host.forceImmediateRedraw = true;
    host.persistModeSession('caro', true);
    host.sim.audio.playClick();
    host.updateLiveCountersOnly();
  });

  box.querySelector('#btnPaMinesFlag')?.addEventListener('click', () => {
    const me = host.minesEngine;
    if (!me || me.status !== 'playing') return;
    me.flagMode = !me.flagMode;
    triggerMinesModeFlash();
    host.forceImmediateRedraw = true;
    host.persistModeSession('caro', true);
    host.sim.audio.playClick();
    host.updateLiveCountersOnly();
  });

  box.querySelector('#btnPaMinesHint')?.addEventListener('click', () => {
    const me = host.minesEngine;
    if (!me || me.status !== 'playing') return;
    if (!host.sim.state.sandboxMode && me.freeHintsLeft <= 0 && me.paidHintsLeft <= 0) {
      host.showToast('Màn này đã dùng hết lượt Dò An Toàn!', '💡');
      return;
    }
    const usedFree = me.freeHintsLeft > 0;
    const paidCost = usedFree ? 0 : me.hintGoldCost;
    if (usedFree) {
      me.freeHintsLeft -= 1;
    } else {
      const pay = host.sim.spendPuzzleHelperGold(paidCost);
      if (!pay.ok) {
        host.showToast(pay.msg, '🪙');
        return;
      }
      if (!host.sim.state.sandboxMode) {
        me.paidHintsLeft = Math.max(0, me.paidHintsLeft - 1);
      }
    }
    const res = me.useSafeRadarHint();
    if (!res.ok) {
      if (usedFree) {
        me.freeHintsLeft += 1;
      } else if (!host.sim.state.sandboxMode) {
        me.paidHintsLeft += 1;
        host.sim.state.galleons += paidCost;
        if (paidCost > 0) host.sim.pendingDemolishRefundSickles += paidCost;
        host.sim.saveToStorage();
        host.onParentRefresh();
      }
      host.showToast('Không còn ô an toàn nào cần dò thêm!', '💡');
      host.renderDOM();
      return;
    }
    if (res.ok) {
      host.bumpCompanionCharge();
      const m = host.computeMinesBoardMetrics(me);
      for (const p of res.revealedCells.slice(0, 10)) {
        const dc = m.transposed ? p.r : p.c;
        const dr = m.transposed ? p.c : p.r;
        const cx = m.originX + (dc + 0.5) * m.cellSize;
        const cy = m.originY + (dr + 0.5) * m.cellSize;
        host.spawnBurst(cx, cy, '#34d399', 9);
      }
      host.sim.audio.playMatchPop(2);
      host.onParentRefresh();
      if (res.won) {
        host.minesWinRevealTimer = 0.42;
        host.updateLiveCountersOnly();
      } else {
        host.persistModeSession('caro', true);
        host.renderDOM();
      }
    }
  });

  // Fish Shooter ("Bắn Cá Hồ Đen") controls
  box.querySelector('#btnPaFishAuto')?.addEventListener('click', () => {
    const fe = host.fishEngine;
    if (!fe || fe.status !== 'playing') return;
    fe.toggleAutoFire();
    host.persistModeSession('chess', false);
    host.sim.audio.playClick();
    host.updateLiveCountersOnly();
    host.forceImmediateRedraw = true;
  });

  box.querySelector('#btnPaFishPower')?.addEventListener('click', () => {
    const fe = host.fishEngine;
    if (!fe || fe.status !== 'playing') return;
    fe.cycleCannonTier();
    host.persistModeSession('chess', false);
    host.sim.audio.playClick();
    host.updateLiveCountersOnly();
    host.forceImmediateRedraw = true;
  });

  box.querySelector('#btnPaFishSkill')?.addEventListener('click', () => {
    const fe = host.fishEngine;
    if (!fe || fe.status !== 'playing') return;
    if (!host.sim.state.sandboxMode && fe.freeSkillsLeft <= 0 && fe.paidSkillsLeft <= 0) {
      host.showToast('Màn này đã dùng hết lượt Băng Phong!', '💡');
      return;
    }
    const usedFree = fe.freeSkillsLeft > 0;
    const paidCost = usedFree ? 0 : fe.skillGoldCost;
    if (usedFree) {
      fe.freeSkillsLeft -= 1;
    } else {
      const pay = host.sim.spendPuzzleHelperGold(paidCost);
      if (!pay.ok) {
        host.showToast(pay.msg, '🪙');
        return;
      }
      if (!host.sim.state.sandboxMode) {
        fe.paidSkillsLeft = Math.max(0, fe.paidSkillsLeft - 1);
      }
    }
    const res = fe.useFrostShockwaveSkill();
    if (!res.ok) {
      if (usedFree) {
        fe.freeSkillsLeft += 1;
      } else if (!host.sim.state.sandboxMode) {
        fe.paidSkillsLeft += 1;
        host.sim.state.galleons += paidCost;
        if (paidCost > 0) host.sim.pendingDemolishRefundSickles += paidCost;
        host.sim.saveToStorage();
        host.onParentRefresh();
      }
      host.showToast('Chưa thể kích hoạt Băng Phong lúc này!', '✨');
      host.renderDOM();
      return;
    }
    if (res.ok) {
      host.bumpCompanionCharge();
      for (const ev of res.caughtEvents) {
        getLoadedFishRenderer()?.triggerFishCaptureBurst(fe, ev);
      }
      const virt = host.getVirtualCanvasSize();
      host.spawnBurst(virt.w * 0.5, virt.h * 0.45, '#67e8f9', 26);
      host.sim.audio.playPowerupBlast();
      host.showToast('🌟 Băng Phong Hồ Đen: làm chậm toàn đàn cá & +8 Đạn Ngọc!', '✨');
      host.onParentRefresh();
      if (res.won) {
        host.fishWinRevealTimer = 0.42;
        host.updateLiveCountersOnly();
      } else {
        host.persistModeSession('chess', true);
        host.renderDOM();
      }
    }
  });

  box.querySelector('#btnPaNextStage')?.addEventListener('click', () => {
    host.resetInteractionState();
    host.ensureEngineForMode(host.mode, true);
    host.renderDOM();
  });

  box.querySelector('#btnPaBackToPark')?.addEventListener('click', () => {
    const dlg = host.root.querySelector('#puzzleArcadeDialog') as HTMLDialogElement | null;
    dlg?.close();
  });

  box.querySelector('#btnPaLossHome')?.addEventListener('click', () => {
    host.sim.audio.playClick();
    const dlg = host.root.querySelector('#puzzleArcadeDialog') as HTMLDialogElement | null;
    dlg?.close();
  });

  const handleRestartStage = () => {
    if (host.isActiveEngineWon() && !host.victoryClaimed) {
      host.checkAndClaimVictory();
      return;
    }
    host.resetInteractionState();
    host.ensureEngineForMode(host.mode, true);
    host.sim.audio.playClick();
    host.renderDOM();
  };
  box.querySelector('#btnPaRestart')?.addEventListener('click', handleRestartStage);
  box.querySelector('#btnPaLossRetry')?.addEventListener('click', handleRestartStage);

  // Magical Creatures Onet Connect controls
  box.querySelector('#btnPaOnetHint')?.addEventListener('click', () => {
    const oe = host.onetEngine;
    if (!oe || oe.status !== 'playing') return;
    if (!host.sim.state.sandboxMode && oe.freeHintsLeft <= 0 && oe.paidHintsLeft <= 0) {
      host.showToast('Màn này đã dùng hết lượt Dò Cặp Sinh Vật!', '🔍');
      return;
    }
    if (!oe.findAnyValidPair()) {
      host.showToast('Không còn cặp nối trực tiếp — hãy Đổi Bàn!', '🔍');
      return;
    }
    const usedFree = oe.freeHintsLeft > 0;
    const paidCost = usedFree ? 0 : oe.hintGoldCost;
    if (usedFree) {
      oe.freeHintsLeft -= 1;
    } else {
      const pay = host.sim.spendPuzzleHelperGold(paidCost);
      if (!pay.ok) {
        host.showToast(pay.msg, '🪙');
        return;
      }
      if (!host.sim.state.sandboxMode) {
        oe.paidHintsLeft = Math.max(0, oe.paidHintsLeft - 1);
      }
    }
    const res = oe.useHint();
    if (!res.ok) {
      if (usedFree) {
        oe.freeHintsLeft += 1;
      } else if (!host.sim.state.sandboxMode) {
        oe.paidHintsLeft += 1;
        host.sim.state.galleons += paidCost;
        if (paidCost > 0) host.sim.pendingDemolishRefundSickles += paidCost;
        host.sim.saveToStorage();
        host.onParentRefresh();
      }
      host.showToast(res.msg || 'Không còn cặp nối trực tiếp — hãy Đổi Bàn!', '🔍');
      host.renderDOM();
      return;
    }
    if (res.ok) {
      host.persistModeSession('blocks', true);
      host.sim.audio.playClick();
      host.showToast(res.msg, '🔍');
      host.renderDOM();
    }
  });

  box.querySelector('#btnPaOnetShuffle')?.addEventListener('click', () => {
    const oe = host.onetEngine;
    if (
      !oe ||
      (oe.status !== 'playing' && !(oe.status === 'lost' && oe.lossReason !== 'timeout'))
    ) {
      return;
    }
    if (host.sim.state.sandboxMode) {
      const res = oe.useManualShuffle(true);
      if (res.ok) {
        host.persistModeSession('blocks', true);
        host.onetSlideAnims.clear();
        const virt = host.getVirtualCanvasSize();
        host.spawnBurst(virt.w * 0.5, virt.h * 0.5, '#ef4444', 22);
        host.sim.audio.playPowerupBlast();
        host.showToast(res.msg, '🔀');
        host.renderDOM();
      }
      return;
    }
    if (oe.lives <= 0 && oe.paidShufflesLeft <= 0) {
      host.showToast('Màn này đã dùng hết lượt ❤️ Đổi Bàn!', '🔀');
      return;
    }
    let res: { ok: boolean; msg: string };
    let usedPaidCost = 0;
    if (oe.lives > 0) {
      res = oe.useManualShuffle(false);
    } else {
      usedPaidCost = oe.shuffleGoldCost;
      const pay = host.sim.spendPuzzleHelperGold(usedPaidCost);
      if (!pay.ok) {
        host.showToast(pay.msg, '🪙');
        return;
      }
      oe.paidShufflesLeft = Math.max(0, oe.paidShufflesLeft - 1);
      res = oe.useManualShuffle(true);
    }
    if (!res.ok) {
      if (usedPaidCost > 0) {
        oe.paidShufflesLeft += 1;
        host.sim.state.galleons += usedPaidCost;
        host.sim.pendingDemolishRefundSickles += usedPaidCost;
        host.sim.saveToStorage();
        host.onParentRefresh();
      }
      host.showToast(res.msg || 'Chưa thể Đổi Bàn lúc này!', '🔀');
      host.renderDOM();
      return;
    }
    if (res.ok) {
      host.persistModeSession('blocks', true);
      host.onetSlideAnims.clear();
      const virt = host.getVirtualCanvasSize();
      host.spawnBurst(virt.w * 0.5, virt.h * 0.5, '#ef4444', 22);
      host.sim.audio.playPowerupBlast();
      host.showToast(res.msg, '🔀');
      host.onParentRefresh();
      host.renderDOM();
    }
  });

  // Jigsaw Puzzle ("Tranh Ghép Phép Thuật") controls
  const applyJigsawStylePreference = (nextRaw: JigsawArtStyle[] | undefined): void => {
    const normalized = sanitizeJigsawPreferredStyles(nextRaw);
    const pa = host.sim.state.puzzleArcade;
    if (normalized) {
      pa.jigsawPreferredStyles = normalized;
    } else {
      delete pa.jigsawPreferredStyles;
    }
    host.sim.saveToStorage();
    host.sim.audio.playClick();

    const je = host.jigsawEngine;
    if (je && je.lockedCount === 0 && je.status === 'playing') {
      je.refreshArtworkPreference(normalized);
      host.jigsawBakeCache = null;
      host.jigsawActiveBoardPiece = null;
      host.persistModeSession('jigsaw', true);
      host.forceImmediateRedraw = true;
      host.renderDOM();
      host.drawFrame();
    } else if (je && je.lockedCount > 0) {
      host.showToast(
        '🌟 Đã lưu trường phái — áp dụng từ màn kế tiếp để giữ nguyên tranh đang ghép!',
        '🌟'
      );
      host.renderDOM();
    } else {
      host.renderDOM();
    }
  };

  box.querySelector('#btnPaJigsawStyleFilter')?.addEventListener('click', () => {
    host.jigsawStylePopoverOpen = !host.jigsawStylePopoverOpen;
    host.sim.audio.playClick();
    host.renderDOM();
  });

  box.querySelector('#btnPaJigsawStyleClose')?.addEventListener('click', () => {
    if (!host.jigsawStylePopoverOpen) return;
    host.jigsawStylePopoverOpen = false;
    host.sim.audio.playClick();
    host.renderDOM();
  });

  const stylePopoverEl = box.querySelector('#paJigsawStylePopover');
  stylePopoverEl?.addEventListener('click', (ev) => {
    if (ev.target === stylePopoverEl && host.jigsawStylePopoverOpen) {
      host.jigsawStylePopoverOpen = false;
      host.sim.audio.playClick();
      host.renderDOM();
    }
  });

  box.querySelector('#btnPaJigsawStyleMixAll')?.addEventListener('click', () => {
    applyJigsawStylePreference(undefined);
  });

  box.querySelectorAll<HTMLButtonElement>('[data-jigsaw-oil-style]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const styleId = btn.dataset.jigsawOilStyle as JigsawArtStyle | undefined;
      if (!styleId) return;
      const cur = sanitizeJigsawPreferredStyles(host.sim.state.puzzleArcade.jigsawPreferredStyles);
      if (!cur) {
        applyJigsawStylePreference([styleId]);
        return;
      }
      const next = cur.includes(styleId)
        ? cur.filter((s) => s !== styleId)
        : [...cur, styleId];
      applyJigsawStylePreference(next.length === 0 ? undefined : next);
    });
  });

  box.querySelector('#btnPaJigsawPreview')?.addEventListener('click', () => {
    if (!host.jigsawEngine || host.jigsawEngine.status !== 'playing') return;
    host.jigsawEngine.showGhostPreview = !host.jigsawEngine.showGhostPreview;
    host.forceImmediateRedraw = true;
    host.sim.audio.playClick();
    const btn = box.querySelector('#btnPaJigsawPreview') as HTMLButtonElement | null;
    if (btn) {
      btn.classList.toggle('active', host.jigsawEngine.showGhostPreview);
      btn.setAttribute('aria-pressed', String(host.jigsawEngine.showGhostPreview));
      btn.textContent = `👁️ Mẫu${host.jigsawEngine.showGhostPreview ? ' ✓' : ''}`;
    }
    host.drawFrame();
  });

  box.querySelector('#btnPaJigsawTidy')?.addEventListener('click', () => {
    if (!host.jigsawEngine || host.jigsawEngine.status !== 'playing') return;
    const moved = host.jigsawEngine.tidyLooseSinglePieces();
    host.sim.audio.playClick();
    if (moved > 0) {
      const wasCollapsed = host.jigsawTrayCollapsed;
      if (wasCollapsed && host.jigsawEngine.getBoardClustersSortedByZ(true).length === 0) {
        host.jigsawTrayCollapsed = false;
      }
      host.jigsawActiveBoardPiece = null;
      host.persistModeSession('jigsaw', true);
      host.renderJigsawTrayDockDOM();
      if (wasCollapsed !== host.jigsawTrayCollapsed) {
        host.syncJigsawStageAfterTrayResize();
      }
      host.forceImmediateRedraw = true;
      host.showToast(`🧹 Đã thu gọn ${moved} mảnh đơn lẻ về khay mảnh!`, '🧹');
    } else {
      host.showToast('Mặt bàn đã gọn gàng (các cụm đã ghép được giữ nguyên)!', '✨');
    }
  });

  box.querySelector('#btnPaJigsawHint')?.addEventListener('click', () => {
    const je = host.jigsawEngine;
    if (!je || je.status !== 'playing') return;
    if (!host.sim.state.sandboxMode && je.freeHintsLeft <= 0 && je.paidHintsLeft <= 0) {
      host.showToast('Màn này đã dùng hết lượt 💡 Bùa Chỉ Điểm!', '💡');
      return;
    }
    const usedFree = je.freeHintsLeft > 0;
    const paidCost = usedFree ? 0 : je.hintGoldCost;
    if (usedFree) {
      je.freeHintsLeft -= 1;
    } else {
      const pay = host.sim.spendPuzzleHelperGold(paidCost);
      if (!pay.ok) {
        host.showToast(pay.msg, '🪙');
        return;
      }
      if (!host.sim.state.sandboxMode) {
        je.paidHintsLeft = Math.max(0, je.paidHintsLeft - 1);
      }
    }
    const res = je.useMagicHint();
    if (!res.ok) {
      if (usedFree) {
        je.freeHintsLeft += 1;
      } else if (!host.sim.state.sandboxMode) {
        je.paidHintsLeft += 1;
        host.sim.state.galleons += paidCost;
        if (paidCost > 0) host.sim.pendingDemolishRefundSickles += paidCost;
        host.sim.saveToStorage();
        host.onParentRefresh();
      }
      host.showToast(res.msg || 'Không còn mảnh trống để gợi ý!', '💡');
      host.renderDOM();
      return;
    }
    if (res.ok) {
      host.bumpCompanionCharge();
      const m = host.computeJigsawBoardMetrics(je);
      for (const pIdx of res.lockedPieces.slice(0, 6)) {
        const tc = je.getTargetNormCenter(pIdx);
        host.spawnBurst(m.boardX + tc.nx * m.boardW, m.boardY + tc.ny * m.boardH, '#fde047', 12);
      }
      host.sim.audio.playPowerupBlast();
      host.showToast(res.msg, '💡');
      host.onParentRefresh();
      host.forceImmediateRedraw = true;
      if (res.won) {
        host.jigsawWinRevealTimer = 0.42;
        host.updateLiveCountersOnly();
        host.renderJigsawTrayDockDOM();
      } else {
        host.persistModeSession('jigsaw', true);
        host.updateLiveCountersOnly();
        host.renderJigsawTrayDockDOM();
      }
    }
  });

  // Phoenix Talisman (1 use per game per day)
  const handlePhoenixTalisman = () => {
    if (host.victoryClaimed || host.isActiveEngineWon()) {
      host.showToast('Màn chơi đã hoàn thành!', '🔥');
      return;
    }
    const gate = host.sim.canUsePhoenixTalismanInGame(host.mode);
    if (!gate.ok) {
      host.showToast(gate.msg, '🔥');
      return;
    }
    const activeUsed =
      host.mode === 'sudoku'
        ? host.sudokuEngine?.talismanUsed
        : host.mode === 'caro'
          ? host.minesEngine?.talismanUsed
          : host.mode === 'chess'
            ? host.fishEngine?.talismanUsed
            : host.mode === 'jigsaw'
              ? host.jigsawEngine?.talismanUsed
              : host.onetEngine?.talismanUsed;
    if (activeUsed) {
      host.showToast('Bùa Phượng Hoàng: mỗi môn 1 lần/ngày, hôm nay đã dùng', '🔥');
      return;
    }
    const pay = host.sim.consumePhoenixTalisman(host.mode);
    if (!pay.ok) {
      host.showToast(pay.msg, '🔥');
      return;
    }

    if (host.mode === 'sudoku' && host.sudokuEngine) {
      const res = host.sudokuEngine.applyPhoenixTalisman();
      if (!res.ok) {
        host.sim.refundPhoenixTalismanAttempt(host.mode);
        host.showToast(res.msg, '🔥');
        return;
      }
      const sm = host.getSudokuLayoutMetrics();
      host.spawnWeasleyFireworks(sm.boardX + sm.boardPx * 0.5, sm.boardY + sm.boardPx * 0.5, 2);
      host.sim.audio.playPowerupBlast();
      host.showToast(res.msg, '🔥');
      host.onParentRefresh();
      if (res.won) {
        host.checkAndClaimVictory();
      } else {
        host.persistSudokuSession(true);
        host.renderDOM();
      }
    } else if (host.mode === 'caro' && host.minesEngine) {
      const res = host.minesEngine.applyPhoenixTalisman();
      if (!res.ok) {
        host.sim.refundPhoenixTalismanAttempt(host.mode);
        host.showToast(res.msg, '🔥');
        return;
      }
      const virt = host.getVirtualCanvasSize();
      host.spawnWeasleyFireworks(virt.w * 0.5, virt.h * 0.5, 2);
      host.sim.audio.playPowerupBlast();
      host.showToast(res.msg, '🔥');
      host.onParentRefresh();
      if (res.won) {
        host.minesWinRevealTimer = 0.42;
        host.renderDOM();
      } else {
        host.persistModeSession('caro', true);
        host.renderDOM();
      }
    } else if (host.mode === 'chess' && host.fishEngine) {
      const res = host.fishEngine.applyPhoenixTalisman();
      if (!res.ok) {
        host.sim.refundPhoenixTalismanAttempt(host.mode);
        host.showToast(res.msg, '🔥');
        return;
      }
      const virt = host.getVirtualCanvasSize();
      host.spawnWeasleyFireworks(virt.w * 0.5, virt.h * 0.45, 3);
      host.sim.audio.playPowerupBlast();
      host.showToast(res.msg, '🔥');
      host.onParentRefresh();
      if (res.won) {
        host.fishWinRevealTimer = 0.42;
        host.renderDOM();
      } else {
        host.persistModeSession('chess', true);
        host.renderDOM();
      }
    } else if (host.mode === 'blocks' && host.onetEngine) {
      const res = host.onetEngine.applyPhoenixTalisman();
      if (!res.ok) {
        host.sim.refundPhoenixTalismanAttempt(host.mode);
        host.showToast(res.msg, '🔥');
        return;
      }
      host.drainOnetMatchVfx();
      const virt = host.getVirtualCanvasSize();
      host.spawnWeasleyFireworks(virt.w * 0.38, virt.h * 0.5, 2);
      host.sim.audio.playPowerupBlast();
      host.showToast(res.msg, '🔥');
      host.onParentRefresh();
      if (res.won) {
        host.onetWinRevealTimer = 0.28;
      } else {
        host.persistModeSession('blocks', true);
        host.renderDOM();
      }
    } else if (host.mode === 'jigsaw' && host.jigsawEngine) {
      const res = host.jigsawEngine.applyPhoenixTalisman();
      if (!res.ok) {
        host.sim.refundPhoenixTalismanAttempt(host.mode);
        host.showToast(res.msg, '🔥');
        return;
      }
      const m = host.computeJigsawBoardMetrics(host.jigsawEngine);
      host.spawnWeasleyFireworks(m.boardX + m.boardW * 0.5, m.boardY + m.boardH * 0.5, 3);
      host.sim.audio.playPowerupBlast();
      host.showToast(res.msg, '🔥');
      host.onParentRefresh();
      if (res.won) {
        host.jigsawWinRevealTimer = 0.42;
        host.renderDOM();
      } else {
        host.persistModeSession('jigsaw', true);
        host.renderDOM();
      }
    }
  };

  box.querySelector('#btnPaPhoenixTalisman')?.addEventListener('click', handlePhoenixTalisman);
  box.querySelector('#btnPaRescuePhoenixTalisman')?.addEventListener('click', handlePhoenixTalisman);
  box.querySelector('#btnPaLossTalisman')?.addEventListener('click', handlePhoenixTalisman);

  box.querySelector('#btnPaSnackApplePie')?.addEventListener('click', () => {
    if (host.victoryClaimed || host.isActiveEngineWon() || host.snackPieUsedThisAttempt) return;
    const res = host.sim.consumeMollySupplyKit(host.mode);
    if (!res.ok) {
      host.showToast(res.msg, '🥧');
      return;
    }
    host.snackPieUsedThisAttempt = true;
    host.bumpCompanionCharge(0x7002);
    let jigsawWonFromPie = false;
    if (host.mode === 'sudoku' && host.sudokuEngine) {
      host.sudokuEngine.mistakesCount = Math.max(0, host.sudokuEngine.mistakesCount - 1);
      if (host.sudokuEngine.status === 'lost') {
        host.sudokuEngine.status = 'playing';
      }
      host.sudokuEngine.freeHintsLeft += res.isSignature ? 2 : 1;
      host.sudokuEngine.peerScanActive = true;
    } else if (host.mode === 'caro' && host.minesEngine) {
      host.minesEngine.applyApplePieBoost();
      if (res.isSignature) {
        host.minesEngine.shieldsLeft += 1;
      }
    } else if (host.mode === 'chess' && host.fishEngine) {
      host.fishEngine.applyApplePieBoost();
      if (res.isSignature) {
        host.fishEngine.ammo = Math.min(999, host.fishEngine.ammo + 15);
      }
    } else if (host.mode === 'blocks' && host.onetEngine) {
      host.onetEngine.reviveWithExtraLives(2, 35);
      host.onetEngine.freeHintsLeft += res.isSignature ? 2 : 1;
    } else if (host.mode === 'jigsaw' && host.jigsawEngine) {
      const boost = host.jigsawEngine.applyApplePieBoost();
      if (res.isSignature) {
        host.jigsawEngine.freeHintsLeft += 1;
      }
      jigsawWonFromPie = boost.won;
    }
    host.persistModeSession(host.mode, true);
    host.onParentRefresh();
    host.showToast(res.msg, '🥧');
    if (jigsawWonFromPie) {
      host.jigsawWinRevealTimer = 0.35;
    }
    host.renderDOM();
  });

  box.querySelector('#btnPaAskFriendSos')?.addEventListener('click', () => {
    if (host.rescueContext) return;
    const res = host.sim.requestPlayerMinigameSos(host.mode, host.getActiveEngineStage());
    host.showToast(res.msg, res.ok ? '🦉' : '⚠️');
    if (res.ok) {
      host.sim.audio.playClick();
      host.onParentRefresh();
      host.renderDOM();
    }
  });

  const handleClaimSosRescue = () => {
    const res = host.sim.claimPlayerMinigameSosRescue();
    host.showToast(res.msg, res.ok ? '🎉' : '⚠️');
    if (res.ok) {
      host.sim.audio.playLevelUp();
      host.lastSeenSosRescuedAt = 0;
      host.resetInteractionState();
      host.ensureEngineForMode(host.mode, true);
      host.onParentRefresh();
      host.renderDOM();
    }
  };
  box.querySelector('#btnPaClaimSosRescue')?.addEventListener('click', handleClaimSosRescue);
  box.querySelector('#btnPaSideClaimSos')?.addEventListener('click', handleClaimSosRescue);

  box.querySelectorAll('#btnPaToggleReviewInspect, #btnPaVictoryReviewInspect').forEach((btn) =>
    btn.addEventListener('click', () => {
      host.inspectingTurningPoint = !host.inspectingTurningPoint;
      host.sim.audio.playClick();
      host.renderDOM();
    })
  );
  box.querySelector('#btnPaReturnVictoryCard')?.addEventListener('click', () => {
    host.inspectingTurningPoint = false;
    host.sim.audio.playClick();
    host.renderDOM();
  });
}
