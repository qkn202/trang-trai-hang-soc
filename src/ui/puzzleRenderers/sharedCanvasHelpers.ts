import {
  CreatureOnetEngine,
  FishShooterEngine,
  JIGSAW_VIRTUAL_H,
  JIGSAW_VIRTUAL_W,
  JigsawAtlasBakeCache,
  LayeredTileCard,
  MasterJigsawEngine,
  MinesweeperEngine,
  OnetPoint,
  TILE_TRAY_CAPACITY,
  WizardingPortraitKey,
} from '../../sim/puzzleArcadeEngine';
import { PuzzleArcadeMode } from '../../types/game';
import { getDevicePerfProfile } from '../../engine/deviceProfile';

/**
 * Applies Canvas 2D shadow only on high-tier non-touch devices; on mobile / low-tier
 * GPUs where Canvas 2D `shadowBlur` forces per-call Gaussian readbacks, keeps `shadowBlur = 0`.
 */
export function applyPerfShadow(
  ctx: CanvasRenderingContext2D,
  color: string,
  blur: number,
  offsetY = 0
): void {
  if (!getDevicePerfProfile().enableCanvasShadows) {
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    return;
  }
  ctx.shadowColor = color;
  ctx.shadowBlur = blur;
  ctx.shadowOffsetY = offsetY;
}

export function clearPerfShadow(ctx: CanvasRenderingContext2D): void {
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
}

export const PA_VIRTUAL_W = JIGSAW_VIRTUAL_W; // 692
export const PA_VIRTUAL_H = JIGSAW_VIRTUAL_H; // 504

export const SUDOKU_DESKTOP_W = 662;
export const SUDOKU_DESKTOP_H = 502;

// Tile Match 3D virtual layout (inside 680 x 440)
export const TILE_CARD_W = 60;
export const TILE_CARD_H = 70;
export const TILE_GRID_ORIGIN_X = 132;
export const TILE_GRID_ORIGIN_Y = 24;
export const TILE_STEP_X = 62;
export const TILE_STEP_Y = 62;
export const TILE_TRAY_X = 104;
export const TILE_TRAY_Y = 346;
export const TILE_TRAY_SLOT_W = 64;
export const TILE_TRAY_W = TILE_TRAY_CAPACITY * TILE_TRAY_SLOT_W + 24; // 472
export const TILE_TRAY_H = 78;

export type SudokuDisplayMode = 'relic_num' | 'relic_only' | 'num_only';
export type SudokuQuickActionKey = 'undo' | 'erase' | 'notes' | 'hint';

export function getSudokuDigitFillColor(
  isInitialClue: boolean,
  isYule: boolean,
  isSelected = false
): string {
  if (isInitialClue) {
    return isYule ? '#0f172a' : '#2b1407';
  }
  return isYule && isSelected ? '#1e3a8a' : '#1d4ed8';
}

export const PORTRAIT_SPRITE_CROPS: Record<
  WizardingPortraitKey,
  {
    spriteKey?: string;
    chessPieceKey?: string;
    sx: number;
    sy: number;
    sw: number;
    sh: number;
    bgTop: string;
    bgBot: string;
  }
> = {
  ron: {
    spriteKey: 'guest_ron_gnome',
    sx: 0.04,
    sy: 0.01,
    sw: 0.56,
    sh: 0.56,
    bgTop: '#fde68a',
    bgBot: '#b45309',
  },
  molly: {
    spriteKey: 'staff_molly_weasley',
    sx: 0.05,
    sy: 0.0,
    sw: 0.78,
    sh: 0.58,
    bgTop: '#fed7aa',
    bgBot: '#9a3412',
  },
  arthur: {
    spriteKey: 'staff_arthur_weasley',
    sx: 0.06,
    sy: 0.0,
    sw: 0.74,
    sh: 0.56,
    bgTop: '#d9f99d',
    bgBot: '#4d7c0f',
  },
  hagrid: {
    spriteKey: 'staff_hagrid_farm',
    sx: 0.14,
    sy: 0.0,
    sw: 0.78,
    sh: 0.54,
    bgTop: '#fde68a',
    bgBot: '#78350f',
  },
  professor: {
    spriteKey: 'staff_wizard',
    sx: 0.14,
    sy: 0.0,
    sw: 0.68,
    sh: 0.52,
    bgTop: '#fecdd3',
    bgBot: '#881337',
  },
  deatheater: {
    chessPieceKey: 'bp',
    sx: 0.1,
    sy: 0.02,
    sw: 0.8,
    sh: 0.72,
    bgTop: '#6ee7b7',
    bgBot: '#064e3b',
  },
  thestral: {
    chessPieceKey: 'bn',
    sx: 0.08,
    sy: 0.02,
    sw: 0.84,
    sh: 0.72,
    bgTop: '#5eead4',
    bgBot: '#0f172a',
  },
  snape: {
    chessPieceKey: 'bb',
    sx: 0.1,
    sy: 0.02,
    sw: 0.8,
    sh: 0.72,
    bgTop: '#34d399',
    bgBot: '#022c22',
  },
  bellatrix: {
    chessPieceKey: 'bq',
    sx: 0.08,
    sy: 0.02,
    sw: 0.84,
    sh: 0.72,
    bgTop: '#a7f3d0',
    bgBot: '#064e3b',
  },
  voldemort: {
    chessPieceKey: 'bk',
    sx: 0.1,
    sy: 0.02,
    sw: 0.8,
    sh: 0.72,
    bgTop: '#6ee7b7',
    bgBot: '#022c22',
  },
};

export interface ArcadeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  age: number;
  duration: number;
  color: string;
}

export interface FlyingTileAnim {
  symbolId: string;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  age: number;
  duration: number;
}

export interface OnetBeamAnim {
  points: Array<{ x: number; y: number }>;
  accent: string;
  age: number;
  duration: number;
  bonusTimeSec?: number;
}

export interface OnetSlideAnim {
  fromR: number;
  fromC: number;
  age: number;
  duration: number;
}

export interface OnetBlockedFlash {
  r: number;
  c: number;
  age: number;
  duration: number;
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

export interface JigsawTrayDragState {
  pointerId: number;
  pieceIdx: number;
  startX: number;
  startY: number;
  currX: number;
  currY: number;
  startScrollLeft: number;
  pointerType: string;
  gesture: 'undecided' | 'lift' | 'scroll';
  dragging: boolean;
  ghostEl: HTMLCanvasElement | null;
}

export interface PuzzleArcadeRenderHost {
  readonly root: HTMLElement;
  readonly canvas: HTMLCanvasElement | null;
  readonly mode: PuzzleArcadeMode;
  readonly fishEngine: FishShooterEngine | null;
  readonly jigsawEngine: MasterJigsawEngine | null;
  readonly victoryClaimed: boolean;
  readonly inspectingTurningPoint: boolean;
  readonly particles: readonly ArcadeParticle[];
  readonly flyingTiles: readonly FlyingTileAnim[];
  readonly hoveredTileUid: number | null;
  readonly onetHoverCell: OnetPoint | null;
  readonly onetCursorCell: OnetPoint | null;
  readonly onetBlockedFlash: OnetBlockedFlash | null;
  readonly onetBeams: readonly OnetBeamAnim[];
  readonly onetSlideAnims: ReadonlyMap<string, OnetSlideAnim>;
  readonly sudokuHoverCell: { r: number; c: number } | null;
  readonly sudokuHoverPadDigit: number | null;
  readonly sudokuPadRects: Map<number, { x: number; y: number; w: number; h: number }>;
  readonly sudokuActionRects: Map<
    SudokuQuickActionKey,
    { x: number; y: number; w: number; h: number }
  >;
  readonly minesHoverCell: { r: number; c: number } | null;
  readonly chessPieceImages: ReadonlyMap<string, HTMLImageElement>;
  readonly parlorBgImage: HTMLImageElement | null;
  readonly hogwartsMinesBgImage: HTMLImageElement | null;
  readonly blackLakeUnderwaterBgImage: HTMLImageElement | null;
  readonly blackLakeCreaturesAtlas: HTMLImageElement | null;
  readonly lakeBgImage: HTMLImageElement | null;
  readonly unicornLakeBgImage: HTMLImageElement | null;
  readonly yuleCaroBgImage: HTMLImageElement | null;
  cachedFishBgCanvas: HTMLCanvasElement | null;
  cachedFishBgKey: string;
  jigsawDragBoardPiece: number | null;
  jigsawActiveBoardPiece: number | null;
  jigsawTrayPage: number;
  jigsawTrayScrollLeft: number;
  jigsawFilterScrollLeft: number;
  jigsawTrayCollapsed: boolean;
  jigsawTrayDragState: JigsawTrayDragState | null;
  observedStageCssW: number;
  observedStageCssH: number;
  observedCanvasCssW: number;
  observedCanvasCssH: number;
  forceImmediateRedraw: boolean;

  isYuleSkinActive(): boolean;
  isSandboxMode(): boolean;
  getVirtualCanvasSize(): { w: number; h: number };
  getSpriteImage(key: string): HTMLImageElement | null;
  getPaintingTokenImage(relKey: string): HTMLImageElement | null;
  getSudokuRelicImage(digit: number): HTMLImageElement | null;
  getSudokuLayoutMetrics(): SudokuLayoutMetrics;
  computeOnetBoardMetrics(engine: CreatureOnetEngine): OnetBoardMetrics;
  onetPointToPixel(
    pt: OnetPoint,
    engine: CreatureOnetEngine,
    m: OnetBoardMetrics
  ): { x: number; y: number };
  getTileScreenCenter(t: LayeredTileCard): { x: number; y: number };
  computeMinesBoardMetrics(engine: MinesweeperEngine): MinesBoardMetrics;
  getFishViewportMetrics(virtW: number, virtH: number): FishViewportMetrics;
  computeJigsawBoardMetrics(engine: MasterJigsawEngine): JigsawBoardMetrics;
  virtualToJigsawNorm(vx: number, vy: number, m: JigsawBoardMetrics): { nx: number; ny: number };
  ensureJigsawBakeReady(
    engine: MasterJigsawEngine,
    targetBoardAspect?: number
  ): JigsawAtlasBakeCache | null;
  cleanupJigsawTrayDrag(): void;
  finalizeJigsawBoardClusterDrop(pieceIdx: number): void;
  persistModeSession(mode: PuzzleArcadeMode, saveToDisk?: boolean): void;
  drawFrame(): void;
  showToast(msg: string, icon?: string): void;
  playAudioClick(): void;
  playAudioChessClack(isCapture: boolean): void;
}

export function fillRoundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  radius: number
): void {
  const r = Math.max(0, Math.min(radius, w * 0.5, h * 0.5));
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function drawWrappedCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 4
): number {
  const words = text.split(/\s+/);
  let line = '';
  let lineIdx = 0;
  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, y + lineIdx * lineHeight);
      line = words[i];
      lineIdx++;
      if (lineIdx >= maxLines - 1) {
        const rest = [line, ...words.slice(i + 1)].join(' ');
        ctx.fillText(rest, x, y + lineIdx * lineHeight);
        return y + (lineIdx + 1) * lineHeight;
      }
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, y + lineIdx * lineHeight);
    lineIdx++;
  }
  return y + lineIdx * lineHeight;
}

// --------------------------------------------------------------------------
// SHARED CANON HANG SÓC × HOGWARTS TABLETOP & PARCHMENT CRAFTSMANSHIP
// --------------------------------------------------------------------------

export function drawParlorTabletopBackdrop(
  host: PuzzleArcadeRenderHost,
  ctx: CanvasRenderingContext2D,
  virtW = PA_VIRTUAL_W,
  virtH = PA_VIRTUAL_H
): void {
  ctx.save();
  const isYule = host.isYuleSkinActive();
  const bgImg =
    isYule && host.yuleCaroBgImage?.complete && host.yuleCaroBgImage.naturalWidth > 0
      ? host.yuleCaroBgImage
      : host.parlorBgImage;
  if (bgImg && bgImg.complete && bgImg.naturalWidth > 0) {
    const sw = bgImg.naturalWidth;
    const sh = bgImg.naturalHeight;
    ctx.drawImage(
      bgImg,
      sw * 0.08,
      sh * 0.24,
      sw * 0.84,
      sh * 0.72,
      0,
      0,
      virtW,
      virtH
    );
    const glaze = ctx.createLinearGradient(0, 0, 0, virtH);
    if (isYule) {
      glaze.addColorStop(0, 'rgba(69, 10, 18, 0.34)');
      glaze.addColorStop(0.5, 'rgba(10, 46, 29, 0.24)');
      glaze.addColorStop(1, 'rgba(30, 12, 16, 0.42)');
    } else {
      glaze.addColorStop(0, 'rgba(92, 46, 18, 0.24)');
      glaze.addColorStop(0.5, 'rgba(72, 34, 12, 0.16)');
      glaze.addColorStop(1, 'rgba(54, 25, 9, 0.34)');
    }
    ctx.fillStyle = glaze;
    ctx.fillRect(0, 0, virtW, virtH);
  } else {
    const woodBg = ctx.createLinearGradient(0, 0, 0, virtH);
    woodBg.addColorStop(0, isYule ? '#4c1118' : '#c88344');
    woodBg.addColorStop(0.5, isYule ? '#14532d' : '#a86432');
    woodBg.addColorStop(1, isYule ? '#092418' : '#7c431d');
    ctx.fillStyle = woodBg;
    ctx.fillRect(0, 0, virtW, virtH);
  }

  // Subtle inlaid brass tabletop border & corner studs
  drawRoundedRect(ctx, 6, 6, virtW - 12, virtH - 12, 14);
  ctx.lineWidth = 1.4;
  ctx.strokeStyle = isYule ? 'rgba(251, 191, 36, 0.52)' : 'rgba(253, 230, 138, 0.32)';
  ctx.stroke();
  ctx.restore();
}

export function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  innerR: number
): void {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const ang = (Math.PI / 4) * i - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    const px = cx + Math.cos(ang) * r;
    const py = cy + Math.sin(ang) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

export function drawBrassCornerBrackets(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  arm = 16
): void {
  ctx.save();
  const corners: ReadonlyArray<[number, number, number, number]> = [
    [x, y, 1, 1],
    [x + w, y, -1, 1],
    [x, y + h, 1, -1],
    [x + w, y + h, -1, -1],
  ];
  for (const [cx, cy, sx, sy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx + sx * 2, cy + sy * arm);
    ctx.lineTo(cx + sx * 2, cy + sy * 2);
    ctx.lineTo(cx + sx * arm, cy + sy * 2);
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#f4c668';
    ctx.stroke();

    // Tiny brass rivet
    ctx.beginPath();
    ctx.arc(cx + sx * 6.5, cy + sy * 6.5, 2, 0, Math.PI * 2);
    ctx.fillStyle = '#fffbeb';
    ctx.fill();
    ctx.lineWidth = 0.9;
    ctx.strokeStyle = '#78350f';
    ctx.stroke();
  }
  ctx.restore();
}

export function drawCharacterPortraitMedallion(
  host: PuzzleArcadeRenderHost,
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  portraitKey: WizardingPortraitKey,
  fallbackEmoji: string
): void {
  const cfg = PORTRAIT_SPRITE_CROPS[portraitKey] ?? PORTRAIT_SPRITE_CROPS.ron;
  const chessImg = cfg.chessPieceKey ? host.chessPieceImages.get(cfg.chessPieceKey) : null;
  const spr =
    chessImg && chessImg.complete && chessImg.naturalWidth > 0
      ? chessImg
      : cfg.spriteKey
        ? host.getSpriteImage(cfg.spriteKey)
        : null;
  const isDarkArts = Boolean(cfg.chessPieceKey);

  ctx.save();
  // Outer drop shadow & gilded/silver portrait ring
  ctx.beginPath();
  ctx.arc(cx, cy + 2.5, radius + 3.5, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(20, 10, 6, 0.44)';
  ctx.fill();

  const ringGrad = ctx.createLinearGradient(cx - radius, cy - radius, cx + radius, cy + radius);
  if (isDarkArts) {
    ringGrad.addColorStop(0, '#ecfdf5');
    ringGrad.addColorStop(0.45, '#34d399');
    ringGrad.addColorStop(1, '#065f46');
  } else {
    ringGrad.addColorStop(0, '#fff3b0');
    ringGrad.addColorStop(0.45, '#e09f3e');
    ringGrad.addColorStop(1, '#8c5319');
  }
  ctx.beginPath();
  ctx.arc(cx, cy, radius + 3.5, 0, Math.PI * 2);
  ctx.fillStyle = ringGrad;
  ctx.fill();
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = isDarkArts ? '#022c22' : '#4a240d';
  ctx.stroke();

  // Inner portrait canvas clip
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.clip();

  const pBg = ctx.createRadialGradient(cx, cy - radius * 0.25, 2, cx, cy, radius);
  pBg.addColorStop(0, cfg.bgTop);
  pBg.addColorStop(1, cfg.bgBot);
  ctx.fillStyle = pBg;
  ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

  if (spr) {
    const sx = spr.naturalWidth * cfg.sx;
    const sy = spr.naturalHeight * cfg.sy;
    const sw = spr.naturalWidth * cfg.sw;
    const sh = spr.naturalHeight * cfg.sh;
    const drawSz = radius * 2.08;
    ctx.drawImage(spr, sx, sy, sw, sh, cx - drawSz * 0.5, cy - drawSz * 0.48, drawSz, drawSz);
  } else {
    ctx.font = `${Math.round(radius * 1.1)}px system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(fallbackEmoji, cx, cy + 1);
  }
  ctx.restore();

  // Inner specular highlight ring
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.lineWidth = 1.4;
  ctx.strokeStyle = isDarkArts ? 'rgba(209, 250, 229, 0.8)' : 'rgba(255, 251, 235, 0.78)';
  ctx.stroke();
  ctx.restore();
}

export function drawParticles(
  host: PuzzleArcadeRenderHost,
  ctx: CanvasRenderingContext2D
): void {
  const isUnderwater = host.mode === 'chess';
  for (const p of host.particles) {
    const alpha = Math.max(0, 1 - p.age / p.duration);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(p.x, p.y);
    if (isUnderwater) {
      const r = Math.max(1.8, p.size * 0.52);
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(-r * 0.25, -r * 0.25, r * 0.42, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
    } else {
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size * 0.5, -p.size * 0.5, p.size, p.size);
    }
    ctx.restore();
  }
}
