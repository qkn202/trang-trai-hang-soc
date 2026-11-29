// Pure board layout & coordinate-mapping math for Đại Sảnh Khảo Thí Pháp Thuật Hogwarts.

import {
  CreatureOnetEngine,
  FISH_ARENA_H,
  FISH_ARENA_W,
  FishShooterEngine,
  LayeredTileCard,
  MasterJigsawEngine,
  MinesweeperEngine,
  OnetPoint,
  resolveJigsawBoardAspect,
  TileMatchZenEngine,
} from '../../sim/puzzleArcadeEngine';
import { PuzzleArcadeMode } from '../../types/game';
import { sharedMinigameViewport } from '../minigameViewControls';
import {
  SUDOKU_DESKTOP_H,
  TILE_CARD_H,
  TILE_CARD_W,
  TILE_GRID_ORIGIN_X,
  TILE_GRID_ORIGIN_Y,
  TILE_STEP_X,
  TILE_STEP_Y,
} from '../puzzleRenderers/sharedCanvasHelpers';

// Classic Sudoku ("Số Học Huyền Bí") 9x9 virtual layout in Hang Sóc parlor style
export const SUDOKU_BOARD_X = 8;
export const SUDOKU_BOARD_Y = 8;
export const SUDOKU_CELL_PX = 54; // 9 * 54 = 486
export const SUDOKU_BOARD_PX = 9 * SUDOKU_CELL_PX;
export const SUDOKU_PAD_X = 505;
export const SUDOKU_PAD_Y = 6;
export const SUDOKU_PAD_H = 490;

export interface MinesBoardMetrics {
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
}

export interface FishViewportMetrics {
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
}

export interface SudokuLayoutMetrics {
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
}

export interface OnetBoardMetrics {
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
}

export interface JigsawBoardMetrics {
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
}

export function computeMinesBoardMetricsPure(
  engine: MinesweeperEngine,
  virt: { w: number; h: number },
  isMobile: boolean
): MinesBoardMetrics {
  const minDim = Math.min(virt.w, virt.h);
  const transposed =
    (virt.h > virt.w * 1.03 && engine.cols > engine.rows) ||
    (virt.w > virt.h * 1.03 && engine.rows > engine.cols) ||
    (Math.abs(virt.h - virt.w) <= virt.w * 0.03 && isMobile && engine.cols > engine.rows);
  const dispRows = transposed ? engine.cols : engine.rows;
  const dispCols = transposed ? engine.rows : engine.cols;

  const framePad = Math.max(6, Math.min(12, Math.round(minDim * 0.018)));
  const topSafe = 34;
  const botSafe = 12;
  const availW = Math.max(150, virt.w - (framePad + 8) * 2);
  const availH = Math.max(130, virt.h - framePad * 2 - topSafe - botSafe);
  const maxCell = isMobile ? 52 : 56;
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

export function syncFishEngineArenaSize(
  fishEngine: FishShooterEngine | null,
  virtW: number,
  virtH: number
): void {
  if (!fishEngine || virtW < 60 || virtH < 60) return;
  const aspect = Math.max(0.35, Math.min(3.2, virtW / Math.max(1, virtH)));
  const targetArenaW = aspect >= 1 ? Math.round(540 * aspect) : 520;
  const targetArenaH = aspect >= 1 ? 540 : Math.round(520 / aspect);
  const scaleY = virtH / Math.max(1, targetArenaH);
  const topHudPx = virtH < 410 ? 66 : 92;
  const topHudArenaPad = Math.ceil((topHudPx + 14) / Math.max(0.2, scaleY));
  fishEngine.setArenaSize(targetArenaW, targetArenaH, topHudArenaPad);
}

export function computeFishViewportMetrics(
  fishEngine: FishShooterEngine | null,
  virtW: number,
  virtH: number
): FishViewportMetrics {
  syncFishEngineArenaSize(fishEngine, virtW, virtH);
  const arenaW = fishEngine?.arenaW ?? FISH_ARENA_W;
  const arenaH = fishEngine?.arenaH ?? FISH_ARENA_H;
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

export function computeSudokuLayoutMetrics(
  observedStageCssW: number,
  observedStageCssH: number,
  isMobile: boolean,
  stageWOverride?: number,
  stageHOverride?: number
): SudokuLayoutMetrics {
  let sw = stageWOverride && stageWOverride > 40 ? stageWOverride : observedStageCssW;
  let sh = stageHOverride && stageHOverride > 40 ? stageHOverride : observedStageCssH;
  if (sw <= 40 || sh <= 40) {
    if (typeof window !== 'undefined') {
      const winW = Math.round(window.visualViewport?.width || window.innerWidth || 390);
      const winH = Math.round(window.visualViewport?.height || window.innerHeight || 844);
      if (isMobile) {
        sw = Math.max(260, winW - 18);
        sh = Math.max(300, winH - 188);
      } else {
        sw = Math.max(420, winW - 250);
        sh = Math.max(300, winH - 24);
      }
    } else {
      sw = isMobile ? 372 : 662;
      sh = isMobile ? 520 : 502;
    }
  }

  const wideRatio = sw / Math.max(1, sh);
  const cellPx = SUDOKU_CELL_PX;
  const boardPx = SUDOKU_BOARD_PX;

  if (wideRatio >= 1.18 || (!isMobile && wideRatio >= 1.06)) {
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

export function computeVirtualCanvasSize(
  mode: PuzzleArcadeMode,
  isMobile: boolean,
  observedStageCssW: number,
  observedStageCssH: number,
  observedCanvasCssW: number,
  observedCanvasCssH: number,
  canvas: HTMLCanvasElement | null
): { w: number; h: number } {
  switch (mode) {
    case 'sudoku': {
      const sm = computeSudokuLayoutMetrics(observedStageCssW, observedStageCssH, isMobile);
      return { w: sm.virtW, h: sm.virtH };
    }
    case 'caro':
    case 'chess':
    case 'blocks':
    case 'jigsaw': {
      if (observedCanvasCssW >= 60 && observedCanvasCssH >= 60) {
        return { w: Math.round(observedCanvasCssW), h: Math.round(observedCanvasCssH) };
      }
      if (canvas) {
        const cw = canvas.clientWidth;
        const ch = canvas.clientHeight;
        if (cw >= 60 && ch >= 60) {
          return { w: Math.round(cw), h: Math.round(ch) };
        }
        if (typeof canvas.getBoundingClientRect === 'function') {
          const r = canvas.getBoundingClientRect();
          const netRot = sharedMinigameViewport.getNetQuarterTurns(mode);
          const z = Math.max(0.25, sharedMinigameViewport.getState(mode).zoom);
          const rw = (netRot % 2 === 1 ? r.height : r.width) / z;
          const rh = (netRot % 2 === 1 ? r.width : r.height) / z;
          if (rw >= 60 && rh >= 60) {
            return { w: Math.round(rw), h: Math.round(rh) };
          }
        }
      }
      return isMobile ? { w: 540, h: 720 } : { w: 864, h: 540 };
    }
  }
}

export function computeOnetBoardMetricsPure(
  engine: CreatureOnetEngine,
  virt: { w: number; h: number },
  isMobile: boolean
): OnetBoardMetrics {
  const minDim = Math.min(virt.w, virt.h);
  // Tự xoay chiều lưới cols × rows theo tỷ lệ thực tế của màn hình mobile dọc / ngang / gập
  const transposed =
    (virt.h > virt.w * 1.03 && engine.cols > engine.rows) ||
    (virt.w > virt.h * 1.03 && engine.rows > engine.cols) ||
    (Math.abs(virt.h - virt.w) <= virt.w * 0.03 && isMobile && engine.cols > engine.rows);
  const dispRows = transposed ? engine.cols : engine.rows;
  const dispCols = transposed ? engine.rows : engine.cols;

  const outerTrackMargin = Math.max(4, Math.min(10, Math.round(minDim * 0.013)));
  const timerHeaderGap = minDim < 360 ? 3 : 4;
  const timerBarH = minDim < 360 ? 14 : 17;
  const timerHeaderTotal = timerBarH + timerHeaderGap;
  const boxPad = minDim < 360 ? 1 : 2;
  const availW = Math.max(140, virt.w - (outerTrackMargin + boxPad) * 2);
  const availH = Math.max(120, virt.h - (outerTrackMargin + boxPad) * 2 - timerHeaderTotal);
  const maxTileSide = isMobile ? 116 : 126;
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

export function onetPointToPixelPure(
  pt: OnetPoint,
  m: OnetBoardMetrics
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

export function computeJigsawBoardMetricsPure(
  engine: MasterJigsawEngine,
  virt: { w: number; h: number }
): JigsawBoardMetrics {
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

export function virtualToJigsawNormPure(
  vx: number,
  vy: number,
  m: JigsawBoardMetrics
): { nx: number; ny: number } {
  return {
    nx: (vx - m.boardX) / Math.max(1, m.boardW),
    ny: (vy - m.boardY) / Math.max(1, m.boardH),
  };
}

export function getJigsawMinHitRadiusNormPure(m: JigsawBoardMetrics): { rx: number; ry: number } {
  const z = Math.max(0.5, sharedMinigameViewport.getState('jigsaw').zoom);
  const minHitCssPx = 19;
  return {
    rx: Math.min(0.16, minHitCssPx / Math.max(40, m.boardW * z)),
    ry: Math.min(0.16, minHitCssPx / Math.max(40, m.boardH * z)),
  };
}

export function getTileScreenCenterPure(t: LayeredTileCard): { x: number; y: number } {
  const lift = t.layer * 4.5;
  return {
    x: TILE_GRID_ORIGIN_X + (t.gx + 0.5) * TILE_STEP_X - lift * 0.6,
    y: TILE_GRID_ORIGIN_Y + (t.gy + 0.5) * TILE_STEP_Y - lift,
  };
}

export function findTopFreeTileAtPure(
  tileEngine: TileMatchZenEngine | null,
  vx: number,
  vy: number
): LayeredTileCard | null {
  if (!tileEngine || tileEngine.status !== 'playing') return null;
  const freeTiles = tileEngine.tiles
    .filter((t) => tileEngine.isTileFree(t))
    .sort((a, b) => (b.layer !== a.layer ? b.layer - a.layer : b.gy - a.gy));

  for (const t of freeTiles) {
    const pos = getTileScreenCenterPure(t);
    if (
      Math.abs(vx - pos.x) <= TILE_CARD_W * 0.5 &&
      Math.abs(vy - pos.y) <= TILE_CARD_H * 0.5
    ) {
      return t;
    }
  }
  return null;
}
