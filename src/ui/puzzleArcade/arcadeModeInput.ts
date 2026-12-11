// Per-mode pointer, hover, drag & gameplay action handlers for Đại Sảnh Khảo Thí.

import {
  CreatureOnetEngine,
  FISH_WEAPON_CATALOG,
  FishShooterEngine,
  MasterJigsawEngine,
  MinesweeperEngine,
  OnetPoint,
  SudokuPuzzleEngine,
} from '../../sim/puzzleArcadeEngine';
import { ParkSimulation } from '../../sim/simulation';
import { PuzzleArcadeMode } from '../../types/game';
import {
  OnetBeamAnim,
  OnetBlockedFlash,
  OnetSlideAnim,
  SudokuQuickActionKey,
} from '../puzzleRenderers/sharedCanvasHelpers';
import {
  FishViewportMetrics,
  JigsawBoardMetrics,
  MinesBoardMetrics,
  OnetBoardMetrics,
  SudokuLayoutMetrics,
} from './boardLayoutMetrics';

export interface ArcadeModeInputHost {
  readonly sim: ParkSimulation;
  readonly mode: PuzzleArcadeMode;
  readonly sudokuEngine: SudokuPuzzleEngine | null;
  readonly minesEngine: MinesweeperEngine | null;
  readonly fishEngine: FishShooterEngine | null;
  readonly onetEngine: CreatureOnetEngine | null;
  readonly jigsawEngine: MasterJigsawEngine | null;
  readonly sudokuPadRects: Map<number, { x: number; y: number; w: number; h: number }>;
  readonly sudokuActionRects: Map<SudokuQuickActionKey, { x: number; y: number; w: number; h: number }>;
  readonly onetBeams: OnetBeamAnim[];
  readonly onetSlideAnims: Map<string, OnetSlideAnim>;
  readonly hasDragged: boolean;
  sudokuHoverCell: { r: number; c: number } | null;
  sudokuHoverPadDigit: number | null;
  sudokuHoverAction: SudokuQuickActionKey | null;
  minesHoverCell: { r: number; c: number } | null;
  minesWinRevealTimer: number;
  minesFireworkTimer: number;
  minesModeFlashTimer: number;
  fishWinRevealTimer: number;
  hitStopTimer: number;
  activePointerId: number | null;
  pointerDownPos: { vx: number; vy: number } | null;
  lastFishAutoSfxAt: number;
  onetHoverCell: OnetPoint | null;
  onetCursorCell: OnetPoint | null;
  onetBlockedFlash: OnetBlockedFlash | null;
  onetWinRevealTimer: number;
  jigsawDragBoardPiece: number | null;
  jigsawActiveBoardPiece: number | null;
  jigsawDragGrabOffsetNorm: { dx: number; dy: number };
  forceImmediateRedraw: boolean;
  showToast: (msg: string, icon?: string) => void;
  renderDOM: () => void;
  updateLiveCountersOnly: () => void;
  persistSudokuSession: (saveToDisk?: boolean) => void;
  persistModeSession: (mode: PuzzleArcadeMode, saveToDisk?: boolean) => void;
  checkAndClaimVictory: () => void;
  bumpCompanionCharge: (actionHint?: number) => void;
  spawnBurst: (vx: number, vy: number, color: string, count?: number) => void;
  spawnWeasleyFireworks: (cx?: number, cy?: number, bursts?: number) => void;
  getSudokuLayoutMetrics: () => SudokuLayoutMetrics;
  computeMinesBoardMetrics: (engine: MinesweeperEngine) => MinesBoardMetrics;
  getVirtualCanvasSize: () => { w: number; h: number };
  getFishViewportMetrics: (virtW: number, virtH: number) => FishViewportMetrics;
  computeOnetBoardMetrics: (engine: CreatureOnetEngine) => OnetBoardMetrics;
  onetPointToPixel: (pt: OnetPoint, engine: CreatureOnetEngine, m: OnetBoardMetrics) => { x: number; y: number };
  computeJigsawBoardMetrics: (engine: MasterJigsawEngine) => JigsawBoardMetrics;
  virtualToJigsawNorm: (vx: number, vy: number, m: JigsawBoardMetrics) => { nx: number; ny: number };
  getJigsawMinHitRadiusNorm: (m: JigsawBoardMetrics) => { rx: number; ry: number };
  finalizeJigsawBoardClusterDrop: (pieceIdx: number) => void;
  renderJigsawTrayDockDOM: (preserveScroll?: boolean) => void;
}

export function triggerSudokuUndo(host: ArcadeModeInputHost): void {
  const se = host.sudokuEngine;
  if (!se || !se.canUndo) {
    host.sim.audio.playClick();
    return;
  }
  const wasLost = se.status === 'lost';
  const wasFullMismatch = se.fullBoardMismatch;
  if (se.undo()) {
    host.persistSudokuSession(true);
    if (se.selected) {
      const sm = host.getSudokuLayoutMetrics();
      const cx = sm.boardX + (se.selected.c + 0.5) * sm.cellPx;
      const cy = sm.boardY + (se.selected.r + 0.5) * sm.cellPx;
      host.spawnBurst(cx, cy, '#fcd34d', 10);
    }
    host.sim.audio.playClick();
    if (wasLost || wasFullMismatch !== se.fullBoardMismatch) {
      host.renderDOM();
    } else {
      host.updateLiveCountersOnly();
    }
  }
}

export function triggerSudokuHint(host: ArcadeModeInputHost): void {
  if (!host.sudokuEngine || host.sudokuEngine.status !== 'playing') return;
  const se = host.sudokuEngine;
  if (!host.sim.state.sandboxMode && se.freeHintsLeft <= 0 && se.paidHintsLeft <= 0) {
    host.showToast('Màn này đã dùng hết lượt Gợi Ý!', '💡');
    return;
  }
  const usedFree = se.freeHintsLeft > 0;
  const paidCost = usedFree ? 0 : se.hintGoldCost;
  if (usedFree) {
    se.freeHintsLeft -= 1;
  } else {
    const pay = host.sim.spendPuzzleHelperGold(paidCost);
    if (!pay.ok) {
      host.showToast(pay.msg, '🪙');
      return;
    }
    if (!host.sim.state.sandboxMode) {
      se.paidHintsLeft = Math.max(0, se.paidHintsLeft - 1);
    }
  }
  const res = se.useMagicHint();
  if (!res.ok) {
    if (usedFree) {
      se.freeHintsLeft += 1;
    } else if (!host.sim.state.sandboxMode) {
      se.paidHintsLeft += 1;
      host.sim.state.galleons += paidCost;
      if (paidCost > 0) host.sim.pendingDemolishRefundSickles += paidCost;
      host.sim.saveToStorage();
    }
    host.showToast('Hãy chọn 1 ô bạn đã điền sai (hoặc còn trống) rồi bấm Gợi Ý nhé!', '💡');
    host.renderDOM();
    return;
  }
  host.bumpCompanionCharge(res.r * 9 + res.c);
  const sm = host.getSudokuLayoutMetrics();
  const cx = sm.boardX + (res.c + 0.5) * sm.cellPx;
  const cy = sm.boardY + (res.r + 0.5) * sm.cellPx;
  host.spawnBurst(cx, cy, '#fbbf24', 18);
  host.sim.audio.playPowerupBlast();
  if (res.won) {
    host.checkAndClaimVictory();
  } else {
    host.persistSudokuSession(true);
    host.renderDOM();
  }
}

export function applySudokuDigitInput(host: ArcadeModeInputHost, digit: number): void {
  if (!host.sudokuEngine || host.sudokuEngine.status !== 'playing') return;
  const wasFullMismatch = host.sudokuEngine.fullBoardMismatch;
  const prevRem = host.sudokuEngine.getRemainingDigitCounts()[digit] ?? 0;
  const res = host.sudokuEngine.inputDigit(digit);
  if (!res.changed) {
    host.persistSudokuSession(false);
    host.sim.audio.playClick();
    return;
  }
  const sel = host.sudokuEngine.selected;
  const sm = host.getSudokuLayoutMetrics();
  if (res.fullBoardError) {
    host.spawnBurst(sm.boardX + sm.boardPx * 0.5, sm.boardY + sm.boardPx * 0.5, '#f59e0b', 14);
    host.sim.audio.playClick();
  } else {
    if (sel) {
      const cx = sm.boardX + (sel.c + 0.5) * sm.cellPx;
      const cy = sm.boardY + (sel.r + 0.5) * sm.cellPx;
      host.spawnBurst(cx, cy, host.sudokuEngine.pencilMode ? '#d97706' : '#2563eb', 12);
      const nextRem = host.sudokuEngine.getRemainingDigitCounts()[digit] ?? 0;
      if (prevRem === 1 && nextRem === 0) {
        const padRect = host.sudokuPadRects.get(digit);
        if (padRect) {
          host.spawnBurst(padRect.x + padRect.w * 0.5, padRect.y + padRect.h * 0.5, '#fde047', 18);
        }
      }
    }
    host.bumpCompanionCharge();
    host.sim.audio.playMatchPop(1);
  }

  if (res.won) {
    host.checkAndClaimVictory();
  } else if (res.lost) {
    host.persistSudokuSession(true);
    host.renderDOM();
  } else if (res.fullBoardError) {
    host.persistSudokuSession(true);
    host.renderDOM();
  } else {
    host.persistSudokuSession(true);
    if (wasFullMismatch !== host.sudokuEngine.fullBoardMismatch) {
      host.renderDOM();
    } else {
      host.updateLiveCountersOnly();
    }
  }
}

export function triggerSudokuClear(host: ArcadeModeInputHost, fromButton = false): void {
  const se = host.sudokuEngine;
  if (!se || (se.status !== 'playing' && se.status !== 'lost')) return;
  const wasLost = se.status === 'lost';
  const wasEraseMode = se.eraseMode;
  const wasFullMismatch = se.fullBoardMismatch;
  if (se.clearSelectedCell()) {
    se.eraseMode = false;
    host.persistSudokuSession(true);
    if (se.selected) {
      const sm = host.getSudokuLayoutMetrics();
      const cx = sm.boardX + (se.selected.c + 0.5) * sm.cellPx;
      const cy = sm.boardY + (se.selected.r + 0.5) * sm.cellPx;
      host.spawnBurst(cx, cy, '#e7cba0', 10);
    }
    host.sim.audio.playClick();
    if (wasLost || wasEraseMode || wasFullMismatch !== se.fullBoardMismatch) {
      host.renderDOM();
    } else {
      host.updateLiveCountersOnly();
    }
    return;
  }

  if (fromButton) {
    se.eraseMode = !se.eraseMode;
    if (se.eraseMode) {
      se.pencilMode = false;
      host.showToast('🧹 Đã bật tẩy — chạm vào ô bạn đã điền để xoá!', '🧹');
    }
    host.persistSudokuSession(true);
    host.sim.audio.playClick();
    host.renderDOM();
  } else {
    host.sim.audio.playClick();
  }
}

export function getMinesCellAtPoint(
  host: ArcadeModeInputHost,
  vx: number,
  vy: number
): { r: number; c: number } | null {
  const me = host.minesEngine;
  if (!me) return null;
  const m = host.computeMinesBoardMetrics(me);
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

export function handleMinesFlagCell(host: ArcadeModeInputHost, r: number, c: number): void {
  const me = host.minesEngine;
  if (!me || me.status !== 'playing') return;
  const res = me.toggleFlag(r, c);
  if (!res.changed) return;
  if (res.flagged) {
    host.bumpCompanionCharge(r * 31 + c);
  }
  const m = host.computeMinesBoardMetrics(me);
  const dc = m.transposed ? r : c;
  const dr = m.transposed ? c : r;
  const cx = m.originX + (dc + 0.5) * m.cellSize;
  const cy = m.originY + (dr + 0.5) * m.cellSize;
  host.spawnBurst(cx, cy, res.flagged ? '#ef4444' : '#fde047', 10);
  host.sim.audio.playClick();
  host.persistModeSession('caro', true);
  host.updateLiveCountersOnly();
}

export function handleMinesTapCell(host: ArcadeModeInputHost, r: number, c: number): void {
  const me = host.minesEngine;
  if (!me || me.status !== 'playing') return;
  const isSandbox = Boolean(host.sim.state.sandboxMode);
  const res = me.tapCell(r, c, isSandbox);
  if (res.action === 'noop' || res.action === 'blocked_flag') {
    host.sim.audio.playClick();
    return;
  }
  const m = host.computeMinesBoardMetrics(me);
  if (res.action === 'toggled_mode') {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
      const dc = m.transposed ? r : c;
      const dr = m.transposed ? c : r;
      host.spawnBurst(
        m.originX + (dc + 0.5) * m.cellSize,
        m.originY + (dr + 0.5) * m.cellSize,
        me.flagMode ? '#ef4444' : '#2dd4bf',
        10
      );
      host.minesModeFlashTimer = 0.36;
    }
    host.sim.audio.playClick();
    host.persistModeSession('caro', true);
    host.forceImmediateRedraw = true;
    host.updateLiveCountersOnly();
    return;
  }
  if (res.action === 'flagged') {
    const targets = res.revealedCells.length > 0 ? res.revealedCells : [{ r, c }];
    const nowFlagged = Boolean(me.grid[r]?.[c]?.flagged);
    if (nowFlagged || res.revealedCells.length > 0) {
      host.bumpCompanionCharge(r * 31 + c);
    }
    for (const pt of targets.slice(0, 8)) {
      const dc = m.transposed ? pt.r : pt.c;
      const dr = m.transposed ? pt.c : pt.r;
      const ptFlagged = Boolean(me.grid[pt.r]?.[pt.c]?.flagged);
      host.spawnBurst(
        m.originX + (dc + 0.5) * m.cellSize,
        m.originY + (dr + 0.5) * m.cellSize,
        ptFlagged ? '#ef4444' : '#fde047',
        10
      );
    }
    host.sim.audio.playClick();
    host.persistModeSession('caro', true);
    host.updateLiveCountersOnly();
    return;
  }
  host.bumpCompanionCharge();
  if (res.shieldSaved && res.defusedCell) {
    const dc = m.transposed ? res.defusedCell.r : res.defusedCell.c;
    const dr = m.transposed ? res.defusedCell.c : res.defusedCell.r;
    host.spawnBurst(m.originX + (dc + 0.5) * m.cellSize, m.originY + (dr + 0.5) * m.cellSize, '#34d399', 18);
    if (!res.lost && !res.won) {
      host.sim.audio.playPowerupBlast();
      host.showToast(`Khiên Bảo Vệ đỡ giúp 1 mìn! Còn ${me.shieldsLeft} khiên`, '✨');
      host.persistModeSession('caro', true);
      host.renderDOM();
      return;
    }
  }
  if (res.lost) {
    const dc = m.transposed ? r : c;
    const dr = m.transposed ? c : r;
    host.spawnBurst(m.originX + (dc + 0.5) * m.cellSize, m.originY + (dr + 0.5) * m.cellSize, '#ef4444', 26);
    host.sim.audio.playCheekyAlert();
    host.persistModeSession('caro', true);
    host.renderDOM();
    return;
  }
  for (const p of res.revealedCells.slice(0, 12)) {
    const dc = m.transposed ? p.r : p.c;
    const dr = m.transposed ? p.c : p.r;
    host.spawnBurst(m.originX + (dc + 0.5) * m.cellSize, m.originY + (dr + 0.5) * m.cellSize, '#fde047', 6);
  }
  host.sim.audio.playMatchPop(res.revealedCells.length > 4 ? 3 : 1);
  if (res.won) {
    host.hitStopTimer = 0.035;
    host.sim.audio.playPowerupBlast();
    host.spawnWeasleyFireworks(m.originX + m.boardW * 0.5, m.originY + m.boardH * 0.45, 3);
    host.minesFireworkTimer = 0.24;
    host.minesWinRevealTimer = 0.48;
    host.updateLiveCountersOnly();
  } else {
    host.persistModeSession('caro', true);
    host.updateLiveCountersOnly();
  }
}

export function mapCanvasToFishArena(
  host: ArcadeModeInputHost,
  vx: number,
  vy: number
): { ax: number; ay: number } {
  const virt = host.getVirtualCanvasSize();
  const vp = host.getFishViewportMetrics(virt.w, virt.h);
  return {
    ax: (vx - vp.offsetX) / Math.max(0.01, vp.scaleX),
    ay: (vy - vp.offsetY) / Math.max(0.01, vp.scaleY),
  };
}

export function fireFishShooterShot(
  host: ArcadeModeInputHost,
  vxOrAx: number,
  vyOrAy: number,
  alreadyArena = false,
  fromAutoFireHold = false
): void {
  const fe = host.fishEngine;
  if (!fe || fe.status !== 'playing') return;
  const { ax, ay } = alreadyArena
    ? { ax: vxOrAx, ay: vyOrAy }
    : mapCanvasToFishArena(host, vxOrAx, vyOrAy);

  if (!alreadyArena && !fromAutoFireHold && Math.hypot(ax - fe.turretX, ay - fe.turretY) <= 44) {
    fe.cycleCannonTier();
    host.activePointerId = null;
    host.pointerDownPos = null;
    host.persistModeSession('chess', false);
    host.sim.audio.playClick();
    host.updateLiveCountersOnly();
    return;
  }

  const res = fe.fireShot(ax, ay, Boolean(host.sim.state.sandboxMode));
  if (res.fired) {
    if (!fromAutoFireHold) {
      host.bumpCompanionCharge();
      const virt = host.getVirtualCanvasSize();
      const vp = host.getFishViewportMetrics(virt.w, virt.h);
      const muzzleX = vp.offsetX + (fe.turretX + Math.cos(fe.aimAngle) * 32) * vp.scaleX;
      const muzzleY = vp.offsetY + (fe.turretY + Math.sin(fe.aimAngle) * 32) * vp.scaleY;
      const muzzleColor =
        res.weaponId !== 'normal'
          ? FISH_WEAPON_CATALOG[res.weaponId].accentColor
          : res.tier === 3
            ? '#fbbf24'
            : '#38bdf8';
      host.spawnBurst(muzzleX, muzzleY, muzzleColor, 5);
    }
    const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (!fromAutoFireHold || nowMs - host.lastFishAutoSfxAt >= 280) {
      host.lastFishAutoSfxAt = nowMs;
      host.sim.audio.playClick();
    }
    if (!fromAutoFireHold) {
      host.updateLiveCountersOnly();
    }
  } else if (res.reason === 'no_ammo') {
    host.sim.audio.playClick();
  }
}

export function drainOnetMatchVfxQueue(
  host: ArcadeModeInputHost,
  skipSlideAnims = false
): void {
  if (!host.onetEngine) return;
  const m = host.computeOnetBoardMetrics(host.onetEngine);
  while (host.onetEngine.matchVfxQueue.length > 0) {
    const ev = host.onetEngine.matchVfxQueue.shift()!;
    const pts = ev.waypoints.map((wp) => host.onetPointToPixel(wp, host.onetEngine!, m));
    host.onetBeams.push({
      points: pts,
      accent: '#ef4444',
      age: 0,
      duration: 0.45,
      bonusTimeSec: ev.bonusTimeSec,
    });
    const pFrom = host.onetPointToPixel(ev.from, host.onetEngine, m);
    const pTo = host.onetPointToPixel(ev.to, host.onetEngine, m);
    host.spawnBurst(pFrom.x, pFrom.y, '#ef4444', 10);
    host.spawnBurst(pTo.x, pTo.y, '#ef4444', 10);
  }
  if (skipSlideAnims) {
    host.onetEngine.slideVfxQueue.length = 0;
    host.onetSlideAnims.clear();
    return;
  }
  while (host.onetEngine.slideVfxQueue.length > 0) {
    const sev = host.onetEngine.slideVfxQueue.shift()!;
    host.onetSlideAnims.set(`${sev.toR},${sev.toC}`, {
      fromR: sev.fromR,
      fromC: sev.fromC,
      age: 0,
      duration: 0.19,
    });
  }
}

export function handleOnetTapCell(host: ArcadeModeInputHost, r: number, c: number): void {
  if (!host.onetEngine || host.onetEngine.status !== 'playing') return;
  const res = host.onetEngine.tapCell(r, c);
  if (
    res.action === 'empty' ||
    res.action === 'selected' ||
    res.action === 'deselected' ||
    res.action === 'switched'
  ) {
    host.persistModeSession('blocks', false);
    host.sim.audio.playClick();
    return;
  }
  if (res.action === 'blocked') {
    host.onetBlockedFlash = { r, c, age: 0, duration: 0.28 };
    host.sim.audio.playClick();
    host.updateLiveCountersOnly();
    return;
  }
  if (res.action === 'matched') {
    host.bumpCompanionCharge();
    drainOnetMatchVfxQueue(host, Boolean(res.autoShuffled));
    const comboLv = Math.min(6, Math.max(1, host.onetEngine.combo));
    host.sim.audio.playMatchPop(comboLv);
    if (host.onetEngine.combo >= 4) {
      host.hitStopTimer = 0.028;
    }
    if ((res.autoShuffled || res.lost) && host.onetEngine.lastAutoShuffleNotice) {
      host.showToast(host.onetEngine.lastAutoShuffleNotice, res.lost ? '💔' : '🔀');
    }
    if (res.won) {
      host.onetWinRevealTimer = 0.3;
      host.updateLiveCountersOnly();
    } else if (res.lost || res.autoShuffled) {
      host.persistModeSession('blocks', true);
      host.renderDOM();
    } else {
      host.persistModeSession('blocks', true);
      host.updateLiveCountersOnly();
    }
  }
}

export function handleArcadePointerDown(host: ArcadeModeInputHost, vx: number, vy: number): void {
  if (host.mode === 'sudoku' && host.sudokuEngine) {
    const se = host.sudokuEngine;
    for (const [act, rect] of host.sudokuActionRects.entries()) {
      if (vx >= rect.x && vx <= rect.x + rect.w && vy >= rect.y && vy <= rect.y + rect.h) {
        if (act === 'undo') {
          triggerSudokuUndo(host);
        } else if (act === 'erase') {
          triggerSudokuClear(host, true);
        } else if (act === 'notes') {
          if (se.status === 'playing') {
            se.pencilMode = !se.pencilMode;
            if (se.pencilMode) se.eraseMode = false;
            host.persistSudokuSession(true);
            host.sim.audio.playClick();
            host.renderDOM();
          } else {
            host.sim.audio.playClick();
          }
        } else if (act === 'hint') {
          triggerSudokuHint(host);
        }
        return;
      }
    }

    const sm = host.getSudokuLayoutMetrics();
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
          host.persistSudokuSession(true);
          const cx = sm.boardX + (c + 0.5) * sm.cellPx;
          const cy = sm.boardY + (r + 0.5) * sm.cellPx;
          host.spawnBurst(cx, cy, '#e7cba0', 10);
          host.sim.audio.playClick();
          if (wasLost || wasErase || wasFullMismatch !== se.fullBoardMismatch) {
            host.renderDOM();
          } else {
            host.updateLiveCountersOnly();
          }
          return;
        }
      }
      se.selectCell(r, c);
      host.persistSudokuSession(true);
      host.sim.audio.playClick();
      return;
    }

    for (const [digit, rect] of host.sudokuPadRects.entries()) {
      if (vx >= rect.x && vx <= rect.x + rect.w && vy >= rect.y && vy <= rect.y + rect.h) {
        applySudokuDigitInput(host, digit);
        return;
      }
    }
    return;
  }

  if (host.mode === 'caro' && host.minesEngine) {
    if (host.minesEngine.status !== 'playing' || host.minesWinRevealTimer > 0) return;
    const cell = getMinesCellAtPoint(host, vx, vy);
    if (!cell) return;
    handleMinesTapCell(host, cell.r, cell.c);
    return;
  }

  if (host.mode === 'chess' && host.fishEngine) {
    if (host.fishEngine.status !== 'playing' || host.fishWinRevealTimer > 0) return;
    fireFishShooterShot(host, vx, vy, false);
    return;
  }

  if (host.mode === 'blocks' && host.onetEngine && host.onetEngine.status === 'playing') {
    const m = host.computeOnetBoardMetrics(host.onetEngine);
    if (
      vx >= m.originX &&
      vx <= m.originX + m.boardW &&
      vy >= m.originY &&
      vy <= m.originY + m.boardH
    ) {
      const dc = Math.min(m.dispCols - 1, Math.max(0, Math.floor((vx - m.originX) / m.cellW)));
      const dr = Math.min(m.dispRows - 1, Math.max(0, Math.floor((vy - m.originY) / m.cellH)));
      const r = m.transposed ? dc : dr;
      const c = m.transposed ? dr : dc;
      host.onetCursorCell = { r, c };
      handleOnetTapCell(host, r, c);
    } else {
      host.onetEngine.selected = null;
    }
    return;
  }

  if (host.mode === 'jigsaw' && host.jigsawEngine && host.jigsawEngine.status === 'playing') {
    const je = host.jigsawEngine;
    const m = host.computeJigsawBoardMetrics(je);
    const { nx, ny } = host.virtualToJigsawNorm(vx, vy, m);
    const hitRad = host.getJigsawMinHitRadiusNorm(m);
    const hitPiece = je.pickBoardPieceAtNorm(nx, ny, hitRad.rx, hitRad.ry);
    if (hitPiece !== null) {
      je.elevateCluster(hitPiece);
      const pc = je.getBoardPieceNormCenter(hitPiece);
      host.jigsawDragBoardPiece = hitPiece;
      host.jigsawActiveBoardPiece = hitPiece;
      host.jigsawDragGrabOffsetNorm = {
        dx: pc.nx - nx,
        dy: pc.ny - ny,
      };
      host.sim.audio.playClick();
      return;
    }
    if (je.selectedTrayPieceIdx !== null && nx >= -0.05 && nx <= 1.05 && ny >= -0.05 && ny <= 1.05) {
      const trayIdx = je.selectedTrayPieceIdx;
      if (je.spawnTrayPieceOntoBoard(trayIdx, nx, ny)) {
        host.jigsawActiveBoardPiece = trayIdx;
        host.finalizeJigsawBoardClusterDrop(trayIdx);
        host.renderJigsawTrayDockDOM();
      }
    }
  }
}

export function handleArcadePointerDrag(host: ArcadeModeInputHost, vx: number, vy: number): void {
  if (
    host.mode === 'jigsaw' &&
    host.jigsawEngine &&
    host.jigsawEngine.status === 'playing' &&
    host.jigsawDragBoardPiece !== null
  ) {
    const m = host.computeJigsawBoardMetrics(host.jigsawEngine);
    const { nx, ny } = host.virtualToJigsawNorm(vx, vy, m);
    host.jigsawEngine.movePieceClusterToNorm(
      host.jigsawDragBoardPiece,
      nx + host.jigsawDragGrabOffsetNorm.dx,
      ny + host.jigsawDragGrabOffsetNorm.dy
    );
    return;
  }

  if (host.mode === 'chess' && host.fishEngine && host.fishEngine.status === 'playing') {
    const { ax, ay } = mapCanvasToFishArena(host, vx, vy);
    host.fishEngine.aimAt(ax, ay);
  }
}

export function handleArcadePointerHover(host: ArcadeModeInputHost, vx: number, vy: number): void {
  if (host.mode === 'chess' && host.fishEngine && host.fishEngine.status === 'playing') {
    const { ax, ay } = mapCanvasToFishArena(host, vx, vy);
    host.fishEngine.aimAt(ax, ay);
    return;
  }

  if (host.mode === 'sudoku' && host.sudokuEngine) {
    const sm = host.getSudokuLayoutMetrics();
    if (
      vx >= sm.boardX &&
      vx <= sm.boardX + sm.boardPx &&
      vy >= sm.boardY &&
      vy <= sm.boardY + sm.boardPx
    ) {
      const c = Math.min(8, Math.max(0, Math.floor((vx - sm.boardX) / sm.cellPx)));
      const r = Math.min(8, Math.max(0, Math.floor((vy - sm.boardY) / sm.cellPx)));
      host.sudokuHoverCell = { r, c };
    } else {
      host.sudokuHoverCell = null;
    }
    let hoverPad: number | null = null;
    for (const [digit, rect] of host.sudokuPadRects.entries()) {
      if (vx >= rect.x && vx <= rect.x + rect.w && vy >= rect.y && vy <= rect.y + rect.h) {
        hoverPad = digit;
        break;
      }
    }
    host.sudokuHoverPadDigit = hoverPad;

    let hoverAct: SudokuQuickActionKey | null = null;
    for (const [act, rect] of host.sudokuActionRects.entries()) {
      if (vx >= rect.x && vx <= rect.x + rect.w && vy >= rect.y && vy <= rect.y + rect.h) {
        hoverAct = act;
        break;
      }
    }
    host.sudokuHoverAction = hoverAct;
    return;
  }
  host.sudokuHoverCell = null;
  host.sudokuHoverPadDigit = null;
  host.sudokuHoverAction = null;

  if (host.mode === 'caro' && host.minesEngine && host.minesEngine.status === 'playing') {
    host.minesHoverCell = getMinesCellAtPoint(host, vx, vy);
    return;
  }
  host.minesHoverCell = null;

  if (host.mode === 'blocks' && host.onetEngine && host.onetEngine.status === 'playing') {
    const m = host.computeOnetBoardMetrics(host.onetEngine);
    if (
      vx >= m.originX &&
      vx <= m.originX + m.boardW &&
      vy >= m.originY &&
      vy <= m.originY + m.boardH
    ) {
      const dc = Math.min(m.dispCols - 1, Math.max(0, Math.floor((vx - m.originX) / m.cellW)));
      const dr = Math.min(m.dispRows - 1, Math.max(0, Math.floor((vy - m.originY) / m.cellH)));
      const r = m.transposed ? dc : dr;
      const c = m.transposed ? dr : dc;
      host.onetHoverCell = host.onetEngine.grid[r]?.[c] ? { r, c } : null;
    } else {
      host.onetHoverCell = null;
    }
    return;
  }
  host.onetHoverCell = null;
}

export function handleArcadePointerUp(host: ArcadeModeInputHost, vx: number, vy: number): void {
  if (host.mode === 'jigsaw' && host.jigsawEngine && host.jigsawDragBoardPiece !== null) {
    const draggedPiece = host.jigsawDragBoardPiece;
    host.jigsawDragBoardPiece = null;
    if (host.hasDragged && host.jigsawEngine.status === 'playing') {
      const m = host.computeJigsawBoardMetrics(host.jigsawEngine);
      const { nx, ny } = host.virtualToJigsawNorm(vx, vy, m);
      host.jigsawEngine.movePieceClusterToNorm(
        draggedPiece,
        nx + host.jigsawDragGrabOffsetNorm.dx,
        ny + host.jigsawDragGrabOffsetNorm.dy
      );
    }
    host.finalizeJigsawBoardClusterDrop(draggedPiece);
  }
}
