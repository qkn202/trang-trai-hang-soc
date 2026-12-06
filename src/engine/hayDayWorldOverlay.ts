import { FARM_CROPS, FARM_GOODS, getCatalogItem, getFarmItemMeta } from '../data/catalog';
import { GRID_SIZE } from '../data/zones';
import {
  classifyCropSizeRank,
  CROP_ENV_MUTATION_META,
  CROP_VARIANT_META,
  getCropBaseWeightKg,
} from '../sim/growGardenEngine';
import { ensureBeachcombSpots, ensureCrabPots } from '../sim/riverFishingEngine';
import type { ParkSimulation } from '../sim/simulation';
import type { ExpressCargoCrate, FarmCropId, FarmVisitorOffer, SoilFertilityTier } from '../types/game';
import { Camera, ELEV_PX, gridToScreen, TILE_H, TILE_W } from './isometric';
import type { IsometricRenderer } from './renderer';
import type { SpriteSource } from './spriteLoader';

export interface HayDaySwipeTrailPoint {
  sx: number;
  sy: number;
  at: number;
}

export type HayDaySwipeTool = 'sickle' | 'water' | 'seed' | 'feed' | 'pasture_harvest';

export interface HayDaySwipeVisualState {
  active: boolean;
  tool: HayDaySwipeTool;
  cropId?: FarmCropId | null;
  x: number;
  y: number;
  points: HayDaySwipeTrailPoint[];
  comboCount: number;
}

interface CourtyardAnchor {
  gx: number;
  gy: number;
}

interface VisitorVisualProfile {
  idleKey?: string;
  walkKey?: string;
  shortLabel: string;
  accentColor: string;
  initial: string;
  tall?: boolean;
}

const FONT_FAMILY = '"Be Vietnam Pro", sans-serif';
const MAX_VISIBLE_SHIMMER_PLOTS = 36;
const SWIPE_TRAIL_MAX_AGE_MS = 260;

// Isometric courtyard offsets relative to the Roadside Stand anchor (ax, ay).
// Chosen along the screen-horizontal (+gx, -gy) axis so Stand awning, Mailbox flag,
// and both tall Visitor speech bubbles + click hotspots have >= 30px clear air at zoom 0.78..1.2.
const MAILBOX_OFFSET = { dx: 1.75, dy: -0.55 } as const;
const VISITOR_SLOT_OFFSETS: ReadonlyArray<{
  destDx: number;
  destDy: number;
  startDx: number;
  startDy: number;
}> = [
  { destDx: -1.35, destDy: 1.75, startDx: -2.55, startDy: 3.05 },
  { destDx: 3.7, destDy: -0.95, startDx: 2.4, startDy: 1.35 },
];

// ============================================================================
// SAFE CANVAS 2D HELPERS (works on browser & lightweight headless test mocks)
// ============================================================================

function safeRoundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const rad = Math.max(0, Math.min(r, w * 0.5, h * 0.5));
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, w, h, rad);
    return;
  }
  if (typeof ctx.arcTo === 'function' && rad > 0.01) {
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
    return;
  }
  if (typeof ctx.rect === 'function') {
    ctx.rect(x, y, w, h);
    return;
  }
  ctx.moveTo(x, y);
  ctx.lineTo(x + w, y);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x, y + h);
  ctx.closePath();
}

function safeEllipse(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  rotation = 0,
  startAngle = 0,
  endAngle = Math.PI * 2
): void {
  if (typeof ctx.ellipse === 'function') {
    ctx.ellipse(x, y, Math.max(0.5, rx), Math.max(0.5, ry), rotation, startAngle, endAngle);
    return;
  }
  ctx.arc(x, y, Math.max(0.5, (rx + ry) * 0.5), startAngle, endAngle);
}

function safeQuadCurveTo(
  ctx: CanvasRenderingContext2D,
  cpx: number,
  cpy: number,
  x: number,
  y: number
): void {
  if (typeof ctx.quadraticCurveTo === 'function') {
    ctx.quadraticCurveTo(cpx, cpy, x, y);
    return;
  }
  ctx.lineTo(x, y);
}

function safeMeasureTextWidth(
  ctx: CanvasRenderingContext2D,
  text: string,
  approxCharPx: number
): number {
  const measured = ctx.measureText?.(text);
  if (measured && typeof measured.width === 'number' && Number.isFinite(measured.width)) {
    return measured.width;
  }
  return text.length * approxCharPx;
}

function safeLinearGrad(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  stops: ReadonlyArray<readonly [number, string]>,
  fallback: string
): string | CanvasGradient {
  if (typeof ctx.createLinearGradient !== 'function') return fallback;
  try {
    const grad = ctx.createLinearGradient(x0, y0, x1, y1);
    for (const [offset, color] of stops) {
      grad.addColorStop(offset, color);
    }
    return grad;
  } catch {
    return fallback;
  }
}

function safeRadialGlow(
  self: IsometricRenderer,
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  color: string
): void {
  if (typeof self.drawRadialGlow === 'function') {
    self.drawRadialGlow(x, y, r, color);
    return;
  }
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, Math.max(2, r * 0.6), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function safeGetSprite(self: IsometricRenderer, key?: string): SpriteSource | undefined {
  if (!key || !self.sprites || typeof self.sprites.get !== 'function') return undefined;
  return self.sprites.get(key);
}

function drawFourPointSparkle(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  fillColor: string
): void {
  const inner = radius * 0.28;
  ctx.save();
  ctx.fillStyle = fillColor;
  ctx.beginPath();
  ctx.moveTo(cx, cy - radius);
  ctx.lineTo(cx + inner, cy - inner);
  ctx.lineTo(cx + radius, cy);
  ctx.lineTo(cx + inner, cy + inner);
  ctx.lineTo(cx, cy + radius);
  ctx.lineTo(cx - inner, cy + inner);
  ctx.lineTo(cx - radius, cy);
  ctx.lineTo(cx - inner, cy - inner);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawFivePointStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  fill: string,
  stroke: string,
  lineWidth: number
): void {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const angle = -Math.PI * 0.5 + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? outerR : innerR;
    const px = cx + Math.cos(angle) * r;
    const py = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lineWidth;
  ctx.stroke();
}

function drawCheckmarkPath(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  color: string
): void {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1.6, size * 0.24);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - size * 0.36, cy + size * 0.02);
  ctx.lineTo(cx - size * 0.08, cy + size * 0.3);
  ctx.lineTo(cx + size * 0.38, cy - size * 0.28);
  ctx.stroke();
  ctx.restore();
}

function drawMiniNewspaperIcon(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  w: number,
  h: number
): void {
  ctx.save();
  const x = cx - w * 0.5;
  const y = cy - h * 0.5;
  // Parchment page
  ctx.fillStyle = '#fef6e4';
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = Math.max(1.1, w * 0.1);
  ctx.beginPath();
  safeRoundRect(ctx, x, y, w, h, Math.max(1.5, w * 0.14));
  ctx.fill();
  ctx.stroke();
  // Daily Prophet masthead bar
  ctx.fillStyle = '#1e3a5f';
  ctx.fillRect(x + w * 0.14, y + h * 0.15, w * 0.72, h * 0.2);
  // Headline ink lines
  ctx.fillStyle = '#475569';
  ctx.fillRect(x + w * 0.14, y + h * 0.46, w * 0.44, Math.max(1, h * 0.11));
  ctx.fillRect(x + w * 0.14, y + h * 0.66, w * 0.7, Math.max(1, h * 0.11));
  // Tiny portrait box
  ctx.fillStyle = '#d97706';
  ctx.fillRect(x + w * 0.64, y + h * 0.44, w * 0.22, h * 0.16);
  ctx.restore();
}

// ============================================================================
// ANCHOR & GRID HELPERS
// ============================================================================

function getElevAt(sim: ParkSimulation, gx: number, gy: number): number {
  const ix = Math.max(0, Math.min(GRID_SIZE - 1, Math.floor(gx)));
  const iy = Math.max(0, Math.min(GRID_SIZE - 1, Math.floor(gy)));
  return sim.grid?.[iy]?.[ix]?.elevation ?? 0;
}

function isPointBlocked(sim: ParkSimulation, gx: number, gy: number): boolean {
  const ix = Math.floor(gx);
  const iy = Math.floor(gy);
  if (ix < 1 || iy < 1 || ix >= GRID_SIZE - 1 || iy >= GRID_SIZE - 1) return true;
  if (sim.grid?.[iy]?.[ix]?.terrain === 'water') return true;
  const buildings = sim.state?.buildings ?? [];
  for (let i = 0; i < buildings.length; i++) {
    const b = buildings[i];
    const item = getCatalogItem(b.itemId);
    const fp =
      item && typeof sim.getBuildingFootprint === 'function'
        ? sim.getBuildingFootprint(item, b.rotation)
        : { bw: item?.width ?? 2, bh: item?.height ?? 2 };
    if (gx >= b.gx - 0.4 && gx <= b.gx + fp.bw + 0.4 && gy >= b.gy - 0.4 && gy <= b.gy + fp.bh + 0.4) {
      return true;
    }
  }
  return false;
}

function clampCourtyardCoord(gx: number, gy: number): CourtyardAnchor {
  return {
    gx: Math.max(7.8, Math.min(GRID_SIZE - 6, gx)),
    gy: Math.max(13.5, Math.min(GRID_SIZE - 6, gy)),
  };
}

function isCourtyardLayoutClear(sim: ParkSimulation, cand: CourtyardAnchor): boolean {
  if (isPointBlocked(sim, cand.gx, cand.gy)) return false;
  if (isPointBlocked(sim, cand.gx + MAILBOX_OFFSET.dx, cand.gy + MAILBOX_OFFSET.dy)) return false;
  for (const slot of VISITOR_SLOT_OFFSETS) {
    if (isPointBlocked(sim, cand.gx + slot.destDx, cand.gy + slot.destDy)) return false;
  }
  return true;
}

const courtyardAnchorCache = new WeakMap<
  ParkSimulation,
  { rev: number; count: number; anchor: CourtyardAnchor }
>();

function computeCourtyardAnchor(sim: ParkSimulation): CourtyardAnchor {
  const buildings = sim.state?.buildings ?? [];
  const burrow = buildings.find(
    (b) => b.itemId === 'burrow_house_canon' || b.itemId === 'weasley_burrow'
  );
  if (burrow) {
    const item = getCatalogItem(burrow.itemId);
    const fp =
      item && typeof sim.getBuildingFootprint === 'function'
        ? sim.getBuildingFootprint(item, burrow.rotation)
        : { bw: item?.width ?? 3, bh: item?.height ?? 3 };
    const burrowCandidates: ReadonlyArray<CourtyardAnchor> = [
      clampCourtyardCoord(burrow.gx - 2.3, burrow.gy + fp.bh + 1.4),
      clampCourtyardCoord(burrow.gx + 0.4, burrow.gy + fp.bh + 1.8),
      clampCourtyardCoord(burrow.gx - 2.3, burrow.gy + fp.bh + 0.7),
    ];
    for (const cand of burrowCandidates) {
      if (isCourtyardLayoutClear(sim, cand)) return cand;
    }
    for (const cand of burrowCandidates) {
      if (!isPointBlocked(sim, cand.gx, cand.gy)) return cand;
    }
    return burrowCandidates[0];
  }

  // Starter Lv.1 valley has open sunlit meadow north of the entrance road (gy = 23),
  // clear of Owl Post (16.5, 23.5), starter pastures (12..15, 25..26), and wheat plots (17..20, 25..26).
  const candidates: ReadonlyArray<CourtyardAnchor> = [
    { gx: 13.9, gy: 20.6 },
    { gx: 15.5, gy: 28.8 },
    { gx: 15.5, gy: 25.5 },
  ];
  for (const cand of candidates) {
    if (isCourtyardLayoutClear(sim, cand)) {
      return cand;
    }
  }
  for (const cand of candidates) {
    if (
      !isPointBlocked(sim, cand.gx, cand.gy) &&
      !isPointBlocked(sim, cand.gx + MAILBOX_OFFSET.dx, cand.gy + MAILBOX_OFFSET.dy)
    ) {
      return cand;
    }
  }
  return { gx: 15.5, gy: 25.5 };
}

function resolveCourtyardAnchor(sim: ParkSimulation): CourtyardAnchor {
  const rev = sim.stateRevision ?? -1;
  const count = sim.state?.buildings?.length ?? 0;
  const cached = courtyardAnchorCache.get(sim);
  if (cached && cached.rev === rev && cached.count === count) {
    return cached.anchor;
  }
  const anchor = computeCourtyardAnchor(sim);
  courtyardAnchorCache.set(sim, { rev, count, anchor });
  return anchor;
}

function isOnScreen(
  sx: number,
  sy: number,
  viewW: number,
  viewH: number,
  margin: number
): boolean {
  return sx >= -margin && sx <= viewW + margin && sy >= -margin && sy <= viewH + margin;
}

// ============================================================================
// A. ROADSIDE STAND STALL (Quầy Sạp Đầu Ngõ)
// ============================================================================

function drawRoadsideStandStall(
  self: IsometricRenderer,
  sim: ParkSimulation,
  cam: Camera,
  viewW: number,
  viewH: number,
  now: number,
  isNight: boolean,
  anchor: CourtyardAnchor
): void {
  const z = cam.zoom;
  const elev = getElevAt(sim, anchor.gx, anchor.gy);
  const pt = gridToScreen(anchor.gx, anchor.gy, cam, viewW, viewH, elev * ELEV_PX);

  self.hotspots.push({
    kind: 'hayday_stand',
    id: 'hayday_roadside_stand',
    sx: pt.sx,
    sy: pt.sy - 20 * z,
    radius: Math.max(26, 32 * z),
    priority: 26,
  });

  if (!isOnScreen(pt.sx, pt.sy, viewW, viewH, 130)) return;

  const ctx = self.ctx;
  const stand = typeof sim.ensureRoadsideStand === 'function' ? sim.ensureRoadsideStand() : null;
  const listedSlots = (stand?.slots ?? []).filter((s) => Boolean(s && s.itemId));
  const soldSlots = listedSlots.filter((s) => Boolean(s.soldAt));
  const hasAdvertisedActive = listedSlots.some((s) => Boolean(s.advertised) && !s.soldAt);
  const totalSoldSickle = soldSlots.reduce((acc, s) => acc + s.qty * s.unitPrice, 0);
  const isWinter =
    typeof sim.isWinterMainMapActive === 'function' && sim.isWinterMainMapActive();
  const period =
    typeof sim.getRealTimePeriod === 'function' ? sim.getRealTimePeriod() : isNight ? 'night' : 'day';
  const showWarmLantern = isNight || period === 'dusk';

  const w = 68 * z;
  const h = 50 * z;
  const baseX = pt.sx;
  const baseY = pt.sy;
  let awningTopY = baseY - h * 1.02;
  let tagRightX = baseX + w * 0.54 - 4 * z;

  // Prefer real 2.5D hand-painted wooden stall WebP sprite (snow-draped chestnut stall in Yule winter,
  // warm red-and-gold striped market cart in sunlit seasons) so Sạp Đầu Ngõ blends seamlessly with the valley!
  const standSprite =
    safeGetSprite(self, isWinter ? 'yule_roasted_chestnut_stand' : 'butterbeer_cart') ??
    safeGetSprite(self, isWinter ? 'yule_vn_banh_mi_soymilk_cart' : 'yule_vn_grilled_corn_stall') ??
    safeGetSprite(self, 'yule_roasted_chestnut_stand');

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // 1. Warm ambient occlusion ground shadow + cozy seasonal ground cushion
  ctx.fillStyle = isNight
    ? 'rgba(8, 13, 24, 0.46)'
    : isWinter
      ? 'rgba(56, 86, 128, 0.26)'
      : 'rgba(32, 54, 18, 0.32)';
  ctx.beginPath();
  safeEllipse(ctx, baseX, baseY + 3.5 * z, w * 0.62, w * 0.25, 0, 0, Math.PI * 2);
  ctx.fill();

  if (isWinter) {
    // Soft sculpted snow cushion settling naturally around the cart base
    ctx.fillStyle = isNight ? 'rgba(182, 206, 236, 0.42)' : 'rgba(255, 255, 255, 0.72)';
    ctx.beginPath();
    safeEllipse(ctx, baseX - w * 0.14, baseY + 2.2 * z, w * 0.42, w * 0.15, -0.08, 0, Math.PI * 2);
    safeEllipse(ctx, baseX + w * 0.20, baseY + 2.8 * z, w * 0.30, w * 0.12, 0.12, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Subtle cozy timber/gravel welcome mat under stand feet
    ctx.fillStyle = isNight ? 'rgba(104, 72, 42, 0.50)' : 'rgba(182, 132, 74, 0.38)';
    ctx.beginPath();
    safeEllipse(ctx, baseX, baseY + 1.8 * z, w * 0.50, w * 0.17, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  if (standSprite && typeof ctx.drawImage === 'function') {
    const drawW = 72 * z;
    const aspect = standSprite.height / Math.max(1, standSprite.width);
    const drawH = drawW * aspect;
    const drawLeft = baseX - drawW * 0.5;
    const drawTop = baseY + 6 * z - drawH;
    awningTopY = drawTop + drawH * 0.08;
    tagRightX = baseX + drawW * 0.44;

    // Subtle warm lantern glow tucked beneath eaves at dusk/night
    if (showWarmLantern) {
      safeRadialGlow(
        self,
        ctx,
        baseX + drawW * 0.04,
        drawTop + drawH * 0.48,
        drawW * 0.68,
        isNight ? 'rgba(251, 191, 36, 0.44)' : 'rgba(251, 191, 36, 0.26)'
      );
    }

    ctx.drawImage(standSprite, drawLeft, drawTop, drawW, drawH);

    // Warm fairy-light micro-glint beneath stall canopy at dusk/night
    if (showWarmLantern) {
      safeRadialGlow(
        self,
        ctx,
        baseX + drawW * 0.14,
        drawTop + drawH * 0.34,
        drawW * 0.26,
        'rgba(254, 240, 138, 0.36)'
      );
    }

    // Dynamic listed item / sold coin badges floating neatly over the stall counter
    const shownSlots = listedSlots.slice(0, 4);
    if (shownSlots.length > 0) {
      const badgeSz = Math.max(14, Math.min(20, 17 * z));
      const badgeSpan = Math.min(drawW * 0.72, (shownSlots.length - 1) * (badgeSz * 0.92));
      const badgeRowY = drawTop + drawH * 0.52;
      for (let i = 0; i < shownSlots.length; i++) {
        const slot = shownSlots[i];
        const frac = shownSlots.length === 1 ? 0.5 : i / (shownSlots.length - 1);
        const ix = baseX - badgeSpan * 0.5 + frac * badgeSpan;
        const bob = self.reducedMotion ? 0 : Math.sin(now * 0.0045 + i * 1.1) * 1.4 * z;
        const iy = badgeRowY + bob;
        const medR = badgeSz * 0.56;

        // Soft warm-parchment medallion backing so goods read crisply over painted cart details
        ctx.fillStyle = slot.soldAt ? 'rgba(254, 249, 195, 0.95)' : 'rgba(255, 250, 238, 0.92)';
        ctx.strokeStyle = slot.soldAt ? '#b45309' : '#6b4b32';
        ctx.lineWidth = Math.max(1.0, 1.3 * z);
        ctx.beginPath();
        ctx.arc(ix, iy, medR, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        if (slot.soldAt) {
          const coinSp = safeGetSprite(self, 'ui_icon_golden_sickle');
          if (coinSp) {
            ctx.drawImage(coinSp, ix - badgeSz * 0.42, iy - badgeSz * 0.42, badgeSz * 0.84, badgeSz * 0.84);
          } else {
            ctx.fillStyle = '#facc15';
            ctx.beginPath();
            ctx.arc(ix, iy, badgeSz * 0.30, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (slot.itemId) {
          const meta = getFarmItemMeta(slot.itemId);
          const sp = safeGetSprite(self, meta.iconKey);
          if (sp) {
            ctx.drawImage(sp, ix - badgeSz * 0.44, iy - badgeSz * 0.44, badgeSz * 0.88, badgeSz * 0.88);
          } else {
            ctx.fillStyle = '#fde68a';
            ctx.beginPath();
            ctx.arc(ix, iy, badgeSz * 0.30, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }

    // Crisp carved warm-wood hanging nameplate ("Sạp Đầu Ngõ") right beneath stall base — zero clipping!
    if (z >= 0.68) {
      const signLabel = 'Sạp Đầu Ngõ';
      const fontPx = Math.max(8, Math.min(10.5, Math.round(8.8 * z)));
      ctx.font = `800 ${fontPx}px ${FONT_FAMILY}`;
      const measuredW = safeMeasureTextWidth(ctx, signLabel, fontPx * 0.56);
      const signW = Math.max(66, Math.ceil(measuredW) + 16);
      const signH = Math.max(14.5, 16.5 * z);
      const signX = baseX - signW * 0.5;
      const signY = baseY + 3.5 * z;

      // Subtle cast shadow under wooden plaque
      ctx.fillStyle = 'rgba(42, 22, 8, 0.24)';
      ctx.beginPath();
      safeRoundRect(ctx, signX, signY + 1.5 * z, signW, signH, 4 * z);
      ctx.fill();

      // Warm oak-framed cream nameplate
      ctx.fillStyle = safeLinearGrad(
        ctx,
        signX,
        signY,
        signX,
        signY + signH,
        [
          [0, '#fff9eb'],
          [0.72, '#f7e5be'],
          [1, '#e7c98f'],
        ],
        '#fdf3d7'
      );
      ctx.strokeStyle = '#6b4226';
      ctx.lineWidth = Math.max(1.25, 1.6 * z);
      ctx.beginPath();
      safeRoundRect(ctx, signX, signY, signW, signH, 4 * z);
      ctx.fill();
      ctx.stroke();

      // Tiny warm brass rivets on plaque ends
      ctx.fillStyle = '#d97706';
      ctx.beginPath();
      ctx.arc(signX + 4.2 * Math.max(0.85, z), signY + signH * 0.5, Math.max(1.1, 1.3 * z), 0, Math.PI * 2);
      ctx.arc(signX + signW - 4.2 * Math.max(0.85, z), signY + signH * 0.5, Math.max(1.1, 1.3 * z), 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#4b2c16';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(signLabel, baseX, signY + signH * 0.5 + 0.5, signW - 14);
    }
  } else {
    // Volumetric fallback while sprite is still streaming (or in headless test mocks where sprites return undefined)
    const counterTopY = baseY - h * 0.36;
    const awningBotY = baseY - h * 0.68;

    // 2. Vertical timber posts supporting the awning
    const postW = Math.max(3.4, 5.2 * z);
    const leftPostX = baseX - w * 0.41;
    const rightPostX = baseX + w * 0.41 - postW;
    const postGrad = safeLinearGrad(
      ctx,
      leftPostX,
      awningBotY,
      leftPostX + postW,
      awningBotY,
      [
        [0, '#a35d2b'],
        [0.55, '#7c3f18'],
        [1, '#582a0e'],
      ],
      '#7c3f18'
    );
    ctx.fillStyle = postGrad;
    ctx.strokeStyle = '#5c3b22';
    ctx.lineWidth = Math.max(0.95, 1.2 * z);
    for (const px of [leftPostX, rightPostX]) {
      ctx.beginPath();
      safeRoundRect(ctx, px, awningBotY - 2 * z, postW, baseY - awningBotY + 3 * z, 1.6 * z);
      ctx.fill();
      ctx.stroke();
    }

    // Dusk/night warm lantern glow tucked beneath canopy
    if (showWarmLantern) {
      safeRadialGlow(self, ctx, baseX, counterTopY - 4 * z, w * 0.62, 'rgba(251, 191, 36, 0.44)');
    }

    // 3. Wooden counter skirt (slatted crate front) + honey-oak counter shelf
    const skirtX = baseX - w * 0.44;
    const skirtW = w * 0.88;
    const skirtH = baseY - counterTopY + 1 * z;
    ctx.fillStyle = safeLinearGrad(
      ctx,
      skirtX,
      counterTopY,
      skirtX,
      baseY,
      [
        [0, '#b96f35'],
        [1, '#8a4a1c'],
      ],
      '#a35d2b'
    );
    ctx.strokeStyle = '#5c3b22';
    ctx.lineWidth = Math.max(0.95, 1.2 * z);
    ctx.beginPath();
    safeRoundRect(ctx, skirtX, counterTopY, skirtW, skirtH, 3 * z);
    ctx.fill();
    ctx.stroke();

    // Plank slat dividers on front skirt
    ctx.strokeStyle = 'rgba(75, 49, 30, 0.34)';
    ctx.lineWidth = Math.max(0.8, 0.95 * z);
    for (let i = 1; i <= 4; i++) {
      const sx = skirtX + (skirtW * i) / 5;
      ctx.beginPath();
      ctx.moveTo(sx, counterTopY + 4 * z);
      ctx.lineTo(sx, baseY - 1.5 * z);
      ctx.stroke();
    }

    // Counter shelf tabletop (beveled warm oak plank overhanging slightly)
    const shelfX = baseX - w * 0.48;
    const shelfW = w * 0.96;
    const shelfH = Math.max(5.5, 8.2 * z);
    ctx.fillStyle = safeLinearGrad(
      ctx,
      shelfX,
      counterTopY - shelfH * 0.55,
      shelfX,
      counterTopY + shelfH * 0.45,
      [
        [0, '#f3c785'],
        [0.55, '#da9a52'],
        [1, '#b16b2d'],
      ],
      '#da9a52'
    );
    ctx.strokeStyle = '#5c3b22';
    ctx.lineWidth = Math.max(0.95, 1.2 * z);
    ctx.beginPath();
    safeRoundRect(ctx, shelfX, counterTopY - shelfH * 0.55, shelfW, shelfH, 2.5 * z);
    ctx.fill();
    ctx.stroke();

    // 4. Up to 4 mini-sprites of listed items displayed on the wooden counter
    const shownSlots = listedSlots.slice(0, 4);
    if (shownSlots.length > 0) {
      const slotSpan = shelfW * 0.78;
      const itemSz = Math.max(12, Math.min(18, 16 * z));
      for (let i = 0; i < shownSlots.length; i++) {
        const slot = shownSlots[i];
        const frac = shownSlots.length === 1 ? 0.5 : i / (shownSlots.length - 1);
        const ix = baseX - slotSpan * 0.5 + frac * slotSpan;
        const iy = counterTopY - shelfH * 0.42;

        ctx.fillStyle = 'rgba(54, 26, 8, 0.28)';
        ctx.beginPath();
        safeEllipse(ctx, ix, iy + 0.5 * z, itemSz * 0.38, itemSz * 0.16, 0, 0, Math.PI * 2);
        ctx.fill();

        if (slot.soldAt) {
          const coinSp = safeGetSprite(self, 'ui_icon_golden_sickle');
          if (coinSp) {
            ctx.drawImage(coinSp, ix - itemSz * 0.46, iy - itemSz * 0.9, itemSz * 0.92, itemSz * 0.92);
          } else {
            ctx.fillStyle = '#facc15';
            ctx.strokeStyle = '#78350f';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.arc(ix, iy - itemSz * 0.42, itemSz * 0.34, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
        } else if (slot.itemId) {
          const meta = getFarmItemMeta(slot.itemId);
          const sp = safeGetSprite(self, meta.iconKey);
          if (sp) {
            ctx.drawImage(sp, ix - itemSz * 0.5, iy - itemSz * 0.96, itemSz, itemSz);
          } else {
            ctx.fillStyle = '#fde68a';
            ctx.strokeStyle = '#78350f';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.arc(ix, iy - itemSz * 0.45, itemSz * 0.34, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
        }
      }
    } else {
      for (const dir of [-1, 1] as const) {
        const bx = baseX + dir * w * 0.18;
        const by = counterTopY - shelfH * 0.46;
        const bw = 12 * z;
        const bh = 6.5 * z;
        ctx.fillStyle = '#c88c44';
        ctx.strokeStyle = '#5c3010';
        ctx.lineWidth = Math.max(0.95, 1.2 * z);
        ctx.beginPath();
        safeRoundRect(ctx, bx - bw * 0.5, by - bh, bw, bh, 2.2 * z);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#f5d491';
        ctx.lineWidth = Math.max(0.8, 1 * z);
        ctx.beginPath();
        ctx.moveTo(bx - bw * 0.38, by - bh * 0.48);
        ctx.lineTo(bx + bw * 0.38, by - bh * 0.48);
        ctx.stroke();
      }
    }

    // 5. Scalloped storybook awning canopy (festive red/pine in winter, red/cream in summer)
    const stripes = 6;
    const topLeftX = baseX - w * 0.44;
    const topW = w * 0.88;
    const botLeftX = baseX - w * 0.54;
    const botW = w * 1.08;
    const scallopR = (botW / stripes) * 0.5;

    ctx.fillStyle = 'rgba(42, 18, 6, 0.22)';
    ctx.fillRect(botLeftX + 3 * z, awningBotY, botW - 6 * z, 4.5 * z);

    for (let i = 0; i < stripes; i++) {
      const t0 = i / stripes;
      const t1 = (i + 1) / stripes;
      const isPrimary = i % 2 === 0;
      const xTop0 = topLeftX + topW * t0;
      const xTop1 = topLeftX + topW * t1;
      const xBot0 = botLeftX + botW * t0;
      const xBot1 = botLeftX + botW * t1;

      ctx.fillStyle = isPrimary ? '#c4342d' : isWinter ? '#2c6b4b' : '#fff6e2';
      ctx.beginPath();
      ctx.moveTo(xTop0, awningTopY);
      ctx.lineTo(xTop1, awningTopY);
      ctx.lineTo(xBot1, awningBotY);
      ctx.arc((xBot0 + xBot1) * 0.5, awningBotY, scallopR, 0, Math.PI, false);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = isPrimary ? 'rgba(96, 20, 16, 0.38)' : 'rgba(138, 86, 40, 0.30)';
      ctx.lineWidth = Math.max(0.75, 0.95 * z);
      ctx.stroke();
    }

    ctx.strokeStyle = '#5c3b22';
    ctx.lineWidth = Math.max(1.05, 1.35 * z);
    ctx.beginPath();
    ctx.moveTo(topLeftX, awningTopY);
    ctx.lineTo(topLeftX + topW, awningTopY);
    ctx.lineTo(botLeftX + botW, awningBotY);
    for (let i = stripes - 1; i >= 0; i--) {
      const cx = botLeftX + (i + 0.5) * (botW / stripes);
      ctx.arc(cx, awningBotY, scallopR, 0, Math.PI, false);
    }
    ctx.closePath();
    ctx.stroke();

    // Soft snow cushion on fallback awning ridge in winter, or sunlit timber ridge in summer
    ctx.fillStyle = isWinter ? '#f4f9ff' : '#8b471b';
    ctx.strokeStyle = isWinter ? '#94b2d4' : '#5c3b22';
    ctx.lineWidth = Math.max(0.9, 1.15 * z);
    ctx.beginPath();
    safeRoundRect(ctx, topLeftX - 2 * z, awningTopY - 3.5 * z, topW + 4 * z, (isWinter ? 6.2 : 4.4) * z, 2.6 * z);
    ctx.fill();
    ctx.stroke();

    // 6. Mini wooden stall placard at medium/close zoom
    if (z >= 0.72) {
      const signLabel = 'Sạp Đầu Ngõ';
      const fontPx = Math.max(7.5, Math.min(9.5, Math.round(8.2 * z)));
      ctx.font = `800 ${fontPx}px ${FONT_FAMILY}`;
      const measuredW = safeMeasureTextWidth(ctx, signLabel, fontPx * 0.56);
      const signW = Math.max(60, Math.ceil(measuredW) + 12);
      const signH = Math.max(13, 15 * z);
      const signY = baseY - skirtH * 0.48 - signH * 0.5;
      ctx.fillStyle = '#fef6e0';
      ctx.strokeStyle = '#5c3b22';
      ctx.lineWidth = Math.max(0.95, 1.15 * z);
      ctx.beginPath();
      safeRoundRect(ctx, baseX - signW * 0.5, signY, signW, signH, 3 * z);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#4b311e';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(signLabel, baseX, signY + signH * 0.5 + 0.5, signW - 8);
    }
  }

  // 7. Advertised tag ("×3" with mini Daily Prophet icon) on awning corner
  if (hasAdvertisedActive) {
    const tagX = tagRightX;
    const tagY = awningTopY - 1 * z;
    const tagW = Math.max(36, 40 * z);
    const tagH = Math.max(17, 19 * z);
    ctx.fillStyle = '#fffbeb';
    ctx.strokeStyle = '#1e3a5f';
    ctx.lineWidth = Math.max(1.4, 1.8 * z);
    ctx.beginPath();
    safeRoundRect(ctx, tagX - tagW * 0.5, tagY - tagH * 0.5, tagW, tagH, tagH * 0.45);
    ctx.fill();
    ctx.stroke();

    drawMiniNewspaperIcon(ctx, tagX - tagW * 0.22, tagY, 10 * Math.max(0.85, z), 9 * Math.max(0.85, z));

    ctx.fillStyle = '#1e3a5f';
    ctx.font = `800 ${Math.max(9.5, Math.round(10 * z))}px ${FONT_FAMILY}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('×3', tagX - 1 * z, tagY + 0.5);
  }

  // 8. Lively bouncing golden Sickle coin pill + sparkles when any slot is sold!
  if (soldSlots.length > 0 && totalSoldSickle > 0) {
    const bob = self.reducedMotion ? 0 : Math.sin(now * 0.0065) * 3.8 * z;
    const pillY = awningTopY - 17 * z + bob;
    const label = `+${totalSoldSickle}`;
    const fontPx = Math.max(11, Math.round(12 * z));
    ctx.font = `800 ${fontPx}px ${FONT_FAMILY}`;
    const textW = safeMeasureTextWidth(ctx, label, fontPx * 0.62);
    const coinSz = Math.max(13, 15 * z);
    const pillW = Math.max(48, Math.ceil(coinSz + 18 + textW));
    const pillH = Math.max(22, 24 * z);

    safeRadialGlow(self, ctx, baseX, pillY, pillW * 0.62, 'rgba(253, 224, 71, 0.56)');

    // Drop shadow
    ctx.fillStyle = 'rgba(46, 24, 8, 0.28)';
    ctx.beginPath();
    safeRoundRect(ctx, baseX - pillW * 0.5, pillY - pillH * 0.5 + 2, pillW, pillH, pillH * 0.5);
    ctx.fill();

    // Warm cream-gold pill body
    ctx.fillStyle = safeLinearGrad(
      ctx,
      baseX,
      pillY - pillH * 0.5,
      baseX,
      pillY + pillH * 0.5,
      [
        [0, '#fffef2'],
        [0.65, '#fef08a'],
        [1, '#f59e0b'],
      ],
      '#fef08a'
    );
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = Math.max(1.8, 2.2 * z);
    ctx.beginPath();
    safeRoundRect(ctx, baseX - pillW * 0.5, pillY - pillH * 0.5, pillW, pillH, pillH * 0.5);
    ctx.fill();
    ctx.stroke();

    const coinX = baseX - pillW * 0.5 + 8 + coinSz * 0.5;
    const coinSp = safeGetSprite(self, 'ui_icon_golden_sickle');
    if (coinSp) {
      ctx.drawImage(coinSp, coinX - coinSz * 0.5, pillY - coinSz * 0.5, coinSz, coinSz);
    } else {
      ctx.fillStyle = '#eab308';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(coinX, pillY, coinSz * 0.42, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    ctx.fillStyle = '#451a03';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, coinX + coinSz * 0.5 + 3, pillY + 0.5);

    // Sparkle glints around sold coin pill
    const spPhase = self.reducedMotion ? 0.5 : (now * 0.004) % 1;
    const spR = (3.4 + Math.sin(spPhase * Math.PI) * 2.4) * Math.max(0.85, z);
    drawFourPointSparkle(ctx, baseX - pillW * 0.52, pillY - pillH * 0.42, spR, '#fef9c3');
    drawFourPointSparkle(ctx, baseX + pillW * 0.52, pillY - pillH * 0.34, spR * 0.85, '#fde047');
  }

  ctx.restore();
}

// ============================================================================
// B. DAILY PROPHET MAILBOX (Hòm Thư Nhật Báo Tiên Tri)
// ============================================================================

function drawDailyProphetMailbox(
  self: IsometricRenderer,
  sim: ParkSimulation,
  cam: Camera,
  viewW: number,
  viewH: number,
  now: number,
  isNight: boolean,
  anchor: CourtyardAnchor
): void {
  const z = cam.zoom;
  const mbGx = anchor.gx + MAILBOX_OFFSET.dx;
  const mbGy = anchor.gy + MAILBOX_OFFSET.dy;
  const elev = getElevAt(sim, mbGx, mbGy);
  const pt = gridToScreen(mbGx, mbGy, cam, viewW, viewH, elev * ELEV_PX);

  self.hotspots.push({
    kind: 'hayday_newspaper',
    id: 'hayday_daily_prophet',
    sx: pt.sx,
    sy: pt.sy - 18 * z,
    radius: Math.max(22, 26 * z),
    priority: 26,
  });

  if (!isOnScreen(pt.sx, pt.sy, viewW, viewH, 110)) return;

  const ctx = self.ctx;
  const paper =
    typeof sim.getDailyProphetNewspaper === 'function' ? sim.getDailyProphetNewspaper(now) : null;
  const hasRareDeal = Boolean(paper?.ads?.some((ad) => Boolean(ad.isRareDeal) && !ad.sold));

  const baseX = pt.sx;
  const baseY = pt.sy;
  const postH = 22 * z;
  const postW = Math.max(4.5, 6 * z);
  const boxW = 28 * z;
  const boxH = 19 * z;
  const pivotY = baseY - postH;
  const wiggleRad = hasRareDeal && !self.reducedMotion ? Math.sin(now * 0.008) * 0.095 : 0;

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // 1. Soft ground shadow
  ctx.fillStyle = isNight ? 'rgba(8, 13, 24, 0.45)' : 'rgba(32, 54, 18, 0.32)';
  ctx.beginPath();
  safeEllipse(ctx, baseX, baseY + 2 * z, 15 * z, 6.8 * z, 0, 0, Math.PI * 2);
  ctx.fill();

  // Pulsing warm golden halo when a rare deal awaits in the newspaper
  if (hasRareDeal) {
    const pulse = self.reducedMotion ? 0.42 : 0.36 + Math.sin(now * 0.0055) * 0.14;
    safeRadialGlow(
      self,
      ctx,
      baseX,
      pivotY - boxH * 0.45,
      30 * z,
      `rgba(251, 191, 36, ${pulse.toFixed(3)})`
    );
  }

  // 2. Sturdy timber post
  ctx.fillStyle = safeLinearGrad(
    ctx,
    baseX - postW * 0.5,
    pivotY,
    baseX + postW * 0.5,
    pivotY,
    [
      [0, '#a86230'],
      [0.55, '#7c3f18'],
      [1, '#54270c'],
    ],
    '#7c3f18'
  );
  ctx.strokeStyle = '#3f1e0a';
  ctx.lineWidth = Math.max(1.2, 1.6 * z);
  ctx.beginPath();
  safeRoundRect(ctx, baseX - postW * 0.5, pivotY - 2 * z, postW, postH + 3 * z, 1.8 * z);
  ctx.fill();
  ctx.stroke();

  // Small cross-brace shelf supporting postbox
  ctx.fillStyle = '#924e22';
  ctx.beginPath();
  safeRoundRect(ctx, baseX - boxW * 0.44, pivotY - 2.5 * z, boxW * 0.88, 4.2 * z, 1.5 * z);
  ctx.fill();
  ctx.stroke();

  // 3. Navy-and-brass storybook postbox (wiggles gently when rare deal available)
  ctx.save();
  ctx.translate(baseX, pivotY - 2 * z);
  ctx.rotate?.(wiggleRad);

  // Curved navy-blue metal roof + side box
  const bx = -boxW * 0.5;
  const by = -boxH;
  ctx.fillStyle = safeLinearGrad(
    ctx,
    bx,
    by,
    bx,
    0,
    [
      [0, '#315a8e'],
      [0.45, '#1e3a5f'],
      [1, '#12243d'],
    ],
    '#1e3a5f'
  );
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = Math.max(1.4, 1.8 * z);
  ctx.beginPath();
  safeRoundRect(ctx, bx, by, boxW, boxH, Math.min(8 * z, boxH * 0.42));
  ctx.fill();
  ctx.stroke();

  // Front arched door plate
  ctx.fillStyle = '#172d4a';
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = Math.max(1.1, 1.4 * z);
  ctx.beginPath();
  safeRoundRect(ctx, bx + 2 * z, by + 2.5 * z, boxW * 0.46, boxH - 4.5 * z, 4.5 * z);
  ctx.fill();
  ctx.stroke();

  // Rolled Daily Prophet paper peeking from mail slot
  ctx.fillStyle = '#fef3c7';
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = Math.max(0.9, 1.1 * z);
  ctx.beginPath();
  safeRoundRect(ctx, bx - 3.2 * z, by + boxH * 0.34, 9.5 * z, 5.2 * z, 2.2 * z);
  ctx.fill();
  ctx.stroke();

  // Brass emblem band across side of postbox
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(bx + boxW * 0.54, by + boxH * 0.24, boxW * 0.38, 2.4 * z);
  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.arc(bx + boxW * 0.72, by + boxH * 0.56, Math.max(1.6, 2.1 * z), 0, Math.PI * 2);
  ctx.fill();

  // 4. Brass mail flag (raised bright gold if rare deal, resting down otherwise)
  ctx.save();
  const flagPivotX = bx + boxW * 0.88;
  const flagPivotY = by + boxH * 0.44;
  ctx.translate(flagPivotX, flagPivotY);
  if (hasRareDeal) {
    // Raised vertical bright golden brass flag!
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = Math.max(1.2, 1.5 * z);
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    safeRoundRect(ctx, -1.2 * z, -14 * z, 2.4 * z, 14 * z, 0.8 * z);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fef08a';
    ctx.strokeStyle = '#92400e';
    ctx.beginPath();
    ctx.moveTo(1 * z, -14 * z);
    ctx.lineTo(10.5 * z, -11.5 * z);
    ctx.lineTo(1 * z, -8 * z);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else {
    // Lowered horizontal muted brass flag
    ctx.fillStyle = '#b47824';
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = Math.max(1, 1.2 * z);
    ctx.beginPath();
    safeRoundRect(ctx, -1 * z, -1.2 * z, 9.5 * z, 2.6 * z, 1 * z);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();

  ctx.restore(); // end mailbox wiggle transform

  // 5. Floating mini newspaper badge when a rare deal is active
  if (hasRareDeal) {
    const badgeBob = self.reducedMotion ? 0 : Math.sin(now * 0.006 + 1.2) * 3.2 * z;
    const badgeY = pivotY - boxH - 16 * z + badgeBob;
    const badgeR = Math.max(11, 12.5 * z);

    ctx.fillStyle = 'rgba(20, 32, 56, 0.94)';
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = Math.max(1.8, 2.1 * z);
    ctx.beginPath();
    ctx.arc(baseX, badgeY, badgeR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    drawMiniNewspaperIcon(ctx, baseX, badgeY, badgeR * 1.12, badgeR * 0.96);
    drawFourPointSparkle(
      ctx,
      baseX + badgeR * 0.82,
      badgeY - badgeR * 0.72,
      Math.max(3.2, 4.2 * z),
      '#fef08a'
    );
  }

  ctx.restore();
}

// ============================================================================
// C. 2 WALKING FARM VISITORS (Khách Dạo Cổng Hang Sóc)
// ============================================================================

function resolveVisitorVisualProfile(visitorName: string): VisitorVisualProfile {
  const lower = visitorName.toLowerCase();
  if (lower.includes('hagrid')) {
    return {
      idleKey: 'villager_hagrid_idle',
      walkKey: 'villager_hagrid_walk',
      shortLabel: 'Bác Hagrid',
      accentColor: '#92400e',
      initial: 'H',
      tall: true,
    };
  }
  if (lower.includes('arthur')) {
    return {
      idleKey: 'villager_arthur_idle',
      walkKey: 'villager_arthur_walk',
      shortLabel: 'Ông Arthur',
      accentColor: '#b45309',
      initial: 'A',
    };
  }
  if (lower.includes('molly')) {
    return {
      idleKey: 'villager_molly_idle',
      walkKey: 'villager_molly_walk',
      shortLabel: 'Bà Molly',
      accentColor: '#dc2626',
      initial: 'M',
    };
  }
  if (lower.includes('rosmerta')) {
    return {
      idleKey: 'villager_molly_idle',
      walkKey: 'villager_molly_walk',
      shortLabel: 'Bà Rosmerta',
      accentColor: '#d97706',
      initial: 'R',
    };
  }
  if (lower.includes('luna')) {
    return {
      idleKey: 'villager_ginny_idle',
      walkKey: 'villager_ginny_walk',
      shortLabel: 'Luna',
      accentColor: '#2563eb',
      initial: 'L',
    };
  }
  if (lower.includes('neville')) {
    return {
      idleKey: 'staff_wizard',
      walkKey: 'staff_wizard',
      shortLabel: 'Neville',
      accentColor: '#15803d',
      initial: 'N',
    };
  }
  if (lower.includes('fred') || lower.includes('george') || lower.includes('ron')) {
    return {
      idleKey: 'villager_ron_idle',
      walkKey: 'villager_ron_walk',
      shortLabel: lower.includes('fred') ? 'Fred & George' : 'Ron',
      accentColor: '#ea580c',
      initial: 'F',
    };
  }
  if (lower.includes('hermione')) {
    return {
      idleKey: 'villager_hermione_idle',
      walkKey: 'villager_hermione_walk',
      shortLabel: 'Hermione',
      accentColor: '#991b1b',
      initial: 'H',
    };
  }
  const initialChar = ([...visitorName.trim()].find((c) => /[\p{L}\p{N}]/u.test(c)) ?? 'K').toUpperCase();
  return {
    shortLabel: visitorName.slice(0, 14),
    accentColor: '#7c3f18',
    initial: initialChar,
  };
}

function drawWoodenMedallionPortrait(
  ctx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  radius: number,
  profile: VisitorVisualProfile
): void {
  ctx.save();
  // Carved mahogany rim
  ctx.fillStyle = '#5c2d0c';
  ctx.strokeStyle = '#fde68a';
  ctx.lineWidth = Math.max(1.5, radius * 0.14);
  ctx.beginPath();
  ctx.arc(sx, sy, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Inner colored crest
  ctx.fillStyle = profile.accentColor;
  ctx.beginPath();
  ctx.arc(sx, sy, radius * 0.78, 0, Math.PI * 2);
  ctx.fill();

  // Crisp initial letter
  ctx.fillStyle = '#fffbeb';
  ctx.font = `800 ${Math.max(11, Math.round(radius * 0.95))}px ${FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(profile.initial, sx, sy + 0.5);
  ctx.restore();
}

function drawWalkingFarmVisitors(
  self: IsometricRenderer,
  sim: ParkSimulation,
  cam: Camera,
  viewW: number,
  viewH: number,
  now: number,
  isNight: boolean,
  anchor: CourtyardAnchor
): void {
  if (typeof sim.getFarmVisitors !== 'function') return;
  const visitors = sim.getFarmVisitors(now);
  if (!Array.isArray(visitors) || visitors.length === 0) return;

  const activeEntries: Array<{
    visitor: FarmVisitorOffer;
    sx: number;
    sy: number;
    isWalking: boolean;
    facingLeft: boolean;
  }> = [];

  for (let i = 0; i < visitors.length; i++) {
    const v = visitors[i];
    if (!v || (v.arrivesAt && v.arrivesAt > now)) continue;

    const slotCfg = VISITOR_SLOT_OFFSETS[v.slotIndex % VISITOR_SLOT_OFFSETS.length] ?? VISITOR_SLOT_OFFSETS[0];
    const startGx = anchor.gx + slotCfg.startDx;
    const startGy = anchor.gy + slotCfg.startDy;
    const destGx = anchor.gx + slotCfg.destDx;
    const destGy = anchor.gy + slotCfg.destDy;
    const elapsed = Math.max(0, now - (v.spawnedAt || 0));
    const rawT = Math.min(1, elapsed / 3500);
    const easedT = 1 - Math.pow(1 - rawT, 3);
    const curGx = startGx + (destGx - startGx) * easedT;
    const curGy = startGy + (destGy - startGy) * easedT;
    const isWalking = rawT < 0.995;

    const elev = getElevAt(sim, curGx, curGy);
    const pt = gridToScreen(curGx, curGy, cam, viewW, viewH, elev * ELEV_PX);
    const destPt = gridToScreen(destGx, destGy, cam, viewW, viewH, elev * ELEV_PX);
    const facingLeft = isWalking ? destPt.sx < pt.sx : v.slotIndex === 1;

    activeEntries.push({
      visitor: v,
      sx: pt.sx,
      sy: pt.sy,
      isWalking,
      facingLeft,
    });
  }

  // Sort back-to-front by screen Y so foreground visitor overlaps cleanly
  activeEntries.sort((a, b) => a.sy - b.sy);

  const ctx = self.ctx;
  const z = cam.zoom;

  for (const entry of activeEntries) {
    const { visitor: v, sx, sy, isWalking, facingLeft } = entry;
    const profile = resolveVisitorVisualProfile(v.visitorName);
    const baseH = (profile.tall ? 58 : 48) * z;
    const headY = sy - baseH - 18 * z;

    self.hotspots.push({
      kind: 'hayday_visitor',
      id: v.id,
      sx,
      sy: headY,
      radius: Math.max(24, 30 * z),
      priority: 28,
    });

    if (!isOnScreen(sx, sy, viewW, viewH, 110)) continue;

    const haveCount =
      typeof sim.getFarmItemCount === 'function' ? sim.getFarmItemCount(v.itemId) : 0;
    const canFulfill = Boolean(sim.state?.sandboxMode || haveCount >= v.qty);

    const walkCycle = now * 0.011 + v.slotIndex * 2.1;
    const breathCycle = now * 0.0032 + v.slotIndex * 1.9;
    const bob = self.reducedMotion
      ? 0
      : isWalking
        ? Math.abs(Math.sin(walkCycle)) * 3.2 * z
        : Math.sin(breathCycle) * 1.1 * z;
    const breathScaleY = self.reducedMotion || isWalking ? 1 : 1 + Math.sin(breathCycle) * 0.018;
    const walkLean = self.reducedMotion || !isWalking ? 0 : Math.sin(walkCycle) * 0.04;

    const useWalkPose = !self.reducedMotion && isWalking && Math.floor(walkCycle / Math.PI) % 2 === 1;
    const sprite =
      safeGetSprite(self, useWalkPose ? profile.walkKey : profile.idleKey) ??
      safeGetSprite(self, profile.idleKey);

    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    // Subtle emerald invitation ring under feet when player can sell immediately
    if (canFulfill) {
      ctx.strokeStyle = 'rgba(22, 163, 74, 0.55)';
      ctx.lineWidth = Math.max(1.5, 2 * z);
      ctx.beginPath();
      safeEllipse(ctx, sx, sy + 2 * z, 15 * z, 7.2 * z, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Soft ground contact shadow
    const shadowShrink = Math.max(0.8, 1 - bob / Math.max(12, 24 * z));
    ctx.fillStyle = isNight ? 'rgba(8, 13, 24, 0.45)' : 'rgba(30, 56, 20, 0.34)';
    ctx.beginPath();
    safeEllipse(
      ctx,
      sx,
      sy + 2 * z,
      13 * z * shadowShrink,
      5.8 * z * shadowShrink,
      0,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Crisp villager sprite OR fallback painted wooden medallion portrait
    if (sprite && sprite.width > 0 && sprite.height > 0) {
      const drawW = baseH * (sprite.width / sprite.height);
      ctx.save();
      ctx.translate(sx, sy - bob);
      if (facingLeft) ctx.scale?.(-1, 1);
      if ((walkLean !== 0 || breathScaleY !== 1) && typeof ctx.transform === 'function') {
        ctx.transform(1, 0, walkLean, breathScaleY, 0, 0);
      }
      ctx.drawImage(sprite, -drawW * 0.5, -baseH, drawW, baseH);
      ctx.restore();
    } else {
      drawWoodenMedallionPortrait(ctx, sx, sy - baseH * 0.46 - bob, Math.max(13, 16 * z), profile);
    }

    // Compact name caption under boots at medium/close zoom
    if (z >= 0.72) {
      const nameFontPx = Math.max(9, Math.round(9.5 * z));
      ctx.font = `700 ${nameFontPx}px ${FONT_FAMILY}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.strokeStyle = 'rgba(28, 18, 10, 0.85)';
      ctx.lineWidth = 2.8;
      ctx.strokeText?.(profile.shortLabel, sx, sy + 5 * z);
      ctx.fillStyle = '#fef3c7';
      ctx.fillText(profile.shortLabel, sx, sy + 5 * z);
    }

    // Hay Day cream speech bubble above visitor's head
    const bubbleBob = self.reducedMotion ? 0 : Math.sin(now * 0.0045 + v.slotIndex * 2.4) * 2.2 * z;
    const bx = sx;
    const by = headY + bubbleBob;
    const qtyLabel = `×${v.qty}`;
    const qtyFontPx = Math.max(10.5, Math.round(11.5 * z));
    ctx.font = `800 ${qtyFontPx}px ${FONT_FAMILY}`;
    const qtyW = safeMeasureTextWidth(ctx, qtyLabel, qtyFontPx * 0.62);
    const iconSz = Math.max(17, Math.min(24, 21 * z));
    const padX = Math.max(7, 8 * z);
    const gap = Math.max(3, 4 * z);
    const bw = Math.max(46, Math.ceil(padX * 2 + iconSz + gap + qtyW));
    const bh = Math.max(26, Math.ceil(iconSz + 9 * Math.max(0.85, z)));
    const left = bx - bw * 0.5;
    const top = by - bh * 0.5;
    const cornerR = Math.min(11 * Math.max(0.85, z), bh * 0.46);
    const tailH = 6 * Math.max(0.85, z);

    if (canFulfill) {
      safeRadialGlow(self, ctx, bx, by, bw * 0.56, 'rgba(34, 197, 94, 0.34)');
    }

    const traceBubble = (offsetY = 0): void => {
      const ty = top + offsetY;
      ctx.beginPath();
      ctx.moveTo(left + cornerR, ty);
      ctx.lineTo(left + bw - cornerR, ty);
      safeQuadCurveTo(ctx, left + bw, ty, left + bw, ty + cornerR);
      ctx.lineTo(left + bw, ty + bh - cornerR);
      safeQuadCurveTo(ctx, left + bw, ty + bh, left + bw - cornerR, ty + bh);
      ctx.lineTo(bx + 4.5, ty + bh);
      ctx.lineTo(bx, ty + bh + tailH);
      ctx.lineTo(bx - 4.5, ty + bh);
      ctx.lineTo(left + cornerR, ty + bh);
      safeQuadCurveTo(ctx, left, ty + bh, left, ty + bh - cornerR);
      ctx.lineTo(left, ty + cornerR);
      safeQuadCurveTo(ctx, left, ty, left + cornerR, ty);
      ctx.closePath();
    };

    // Soft drop shadow
    traceBubble(2.2);
    ctx.fillStyle = 'rgba(34, 20, 8, 0.25)';
    ctx.fill();

    // Cream parchment fill + warm brown or vibrant emerald border
    traceBubble(0);
    ctx.fillStyle = safeLinearGrad(
      ctx,
      bx,
      top,
      bx,
      top + bh,
      canFulfill
        ? [
            [0, '#ffffff'],
            [1, '#ecfdf5'],
          ]
        : [
            [0, '#fffef7'],
            [1, '#fef3d1'],
          ],
      '#fffdf4'
    );
    ctx.fill();
    ctx.strokeStyle = canFulfill ? '#16a34a' : '#6b3e1b';
    ctx.lineWidth = canFulfill ? Math.max(2.2, 2.6 * z) : Math.max(1.8, 2.1 * z);
    ctx.stroke();

    // Requested item sprite inside speech bubble
    const itemMeta = getFarmItemMeta(v.itemId);
    const itemIconKey =
      (v.itemId in FARM_CROPS ? FARM_CROPS[v.itemId as FarmCropId]?.iconKey : undefined) ??
      (v.itemId in FARM_GOODS
        ? FARM_GOODS[v.itemId as keyof typeof FARM_GOODS]?.iconKey
        : undefined) ??
      itemMeta.iconKey;
    const itemSprite = safeGetSprite(self, itemIconKey);
    const iconX = left + padX;
    const iconY = by - iconSz * 0.5;
    if (itemSprite) {
      ctx.drawImage(itemSprite, iconX, iconY, iconSz, iconSz);
    } else {
      ctx.fillStyle = '#fde68a';
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(iconX + iconSz * 0.5, by, iconSz * 0.38, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Requested quantity label
    ctx.fillStyle = canFulfill ? '#14532d' : '#5c2d0c';
    ctx.font = `800 ${qtyFontPx}px ${FONT_FAMILY}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(qtyLabel, iconX + iconSz + gap, by + 0.5);

    // Emerald ready-to-sell checkmark dot on top-right corner of speech bubble
    if (canFulfill) {
      const dotR = Math.max(7, 8.2 * z);
      const dotX = left + bw - 2;
      const dotY = top + 2;
      ctx.fillStyle = '#16a34a';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = Math.max(1.4, 1.8 * z);
      ctx.beginPath();
      ctx.arc(dotX, dotY, dotR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawCheckmarkPath(ctx, dotX, dotY, dotR * 1.15, '#ffffff');
    }

    ctx.restore();
  }
}

// ============================================================================
// D. WORKSHOP READY-GOODS SHELF & MASTERY STARS (Kệ Thành Phẩm & Sao Thông Thạo)
// ============================================================================

function drawWorkshopMasteryAndShelves(
  self: IsometricRenderer,
  sim: ParkSimulation,
  cam: Camera,
  viewW: number,
  viewH: number,
  now: number,
  isNight: boolean
): void {
  const buildings = sim.state?.buildings ?? [];
  if (buildings.length === 0) return;

  const ctx = self.ctx;
  const z = cam.zoom;

  for (let i = 0; i < buildings.length; i++) {
    const b = buildings[i];
    if (now < b.constructEndsAt || b.awaitingUnveil) continue;
    const item = getCatalogItem(b.itemId);
    if (!item?.workshopGroupId) continue;

    const fp =
      typeof sim.getBuildingFootprint === 'function'
        ? sim.getBuildingFootprint(item, b.rotation)
        : { bw: item.width, bh: item.height };
    const elev = getElevAt(sim, b.gx, b.gy);
    const centerGx = b.gx + fp.bw * 0.5;
    const centerGy = b.gy + fp.bh * 0.5;

    // 1. Sleek miniature brass crest showing 1..3 mastery stars near upper roof edge
    const mastery =
      typeof sim.getWorkshopMastery === 'function'
        ? sim.getWorkshopMastery(item.workshopGroupId)
        : null;
    if (mastery && mastery.tier >= 1) {
      const roofPt = gridToScreen(
        centerGx,
        b.gy + fp.bh * 0.35,
        cam,
        viewW,
        viewH,
        elev * ELEV_PX + 48 + Math.max(fp.bw, fp.bh) * 14
      );
      if (isOnScreen(roofPt.sx, roofPt.sy, viewW, viewH, 70)) {
        const starCount = Math.min(3, mastery.tier);
        const starR = Math.max(4.5, 5.4 * z);
        const spacing = starR * 2.25;
        const pillW = Math.max(24, starCount * spacing + 11 * Math.max(0.85, z));
        const pillH = Math.max(15, starR * 2.8);

        ctx.save();
        ctx.fillStyle = 'rgba(46, 22, 9, 0.92)';
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = Math.max(1.4, 1.8 * z);
        ctx.beginPath();
        safeRoundRect(
          ctx,
          roofPt.sx - pillW * 0.5,
          roofPt.sy - pillH * 0.5,
          pillW,
          pillH,
          pillH * 0.5
        );
        ctx.fill();
        ctx.stroke();

        // Inner thin brass gleam line
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.45)';
        ctx.lineWidth = Math.max(0.7, 0.9 * z);
        ctx.stroke();

        const startX = roofPt.sx - ((starCount - 1) * spacing) * 0.5;
        for (let s = 0; s < starCount; s++) {
          drawFivePointStar(
            ctx,
            startX + s * spacing,
            roofPt.sy + 0.3,
            starR,
            starR * 0.46,
            '#fbbf24',
            '#78350f',
            Math.max(0.8, 1 * z)
          );
        }
        ctx.restore();
      }
    }

    // 2. Warm rustic wooden front-door display table with up to 4 ready artisan goods
    const readyGoods = b.readyFarmGoods;
    if (!readyGoods || readyGoods.length === 0) continue;

    const footCenter = gridToScreen(centerGx, centerGy, cam, viewW, viewH, elev * ELEV_PX);
    // Offset cleanly toward the viewer-facing front edge of the isometric footprint across all rotations
    const shelfX = footCenter.sx;
    const shelfY = footCenter.sy + ((fp.bw + fp.bh) * 0.25) * TILE_H * 0.62 * z;
    if (!isOnScreen(shelfX, shelfY, viewW, viewH, 100)) continue;

    const shownCount = Math.min(4, readyGoods.length);
    const itemSz = Math.max(15, Math.min(24, 20 * z));
    const itemStep = Math.max(14, 17 * z);
    const tableW = Math.max(36 * Math.max(0.8, z), shownCount * itemStep + 18 * Math.max(0.8, z));
    const tableH = Math.max(7, 9 * z);

    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    // Soft golden sheen behind ready goods
    safeRadialGlow(self, ctx, shelfX, shelfY - itemSz * 0.35, tableW * 0.68, 'rgba(253, 224, 71, 0.42)');

    // Ground AO shadow underneath wooden table
    ctx.fillStyle = isNight ? 'rgba(8, 13, 24, 0.46)' : 'rgba(34, 52, 18, 0.32)';
    ctx.beginPath();
    safeEllipse(ctx, shelfX, shelfY + 6 * z, tableW * 0.52, tableH * 0.56, 0, 0, Math.PI * 2);
    ctx.fill();

    // Short rustic table legs
    const legW = Math.max(2.6, 3.6 * z);
    const legH = Math.max(5.5, 7 * z);
    ctx.fillStyle = '#6f3815';
    ctx.strokeStyle = '#3f1e0a';
    ctx.lineWidth = Math.max(1, 1.3 * z);
    for (const dir of [-1, 1] as const) {
      const lx = shelfX + dir * (tableW * 0.38) - legW * 0.5;
      ctx.beginPath();
      safeRoundRect(ctx, lx, shelfY, legW, legH, 1 * z);
      ctx.fill();
      ctx.stroke();
    }

    // Wooden plank tabletop with beveled edge
    ctx.fillStyle = safeLinearGrad(
      ctx,
      shelfX,
      shelfY - tableH * 0.6,
      shelfX,
      shelfY + tableH * 0.4,
      [
        [0, '#f3ca8c'],
        [0.55, '#d7964d'],
        [1, '#9c5622'],
      ],
      '#d7964d'
    );
    ctx.strokeStyle = '#47220b';
    ctx.lineWidth = Math.max(1.3, 1.7 * z);
    ctx.beginPath();
    safeRoundRect(ctx, shelfX - tableW * 0.5, shelfY - tableH * 0.55, tableW, tableH, 3 * z);
    ctx.fill();
    ctx.stroke();

    // Ready artisan good sprites sitting side-by-side with staggered hover bob
    const firstX = shelfX - ((shownCount - 1) * itemStep) * 0.5;
    for (let gIdx = 0; gIdx < shownCount; gIdx++) {
      const gid = readyGoods[gIdx];
      const gxPos = firstX + gIdx * itemStep;
      const hoverBob = self.reducedMotion
        ? 0
        : Math.sin(now * 0.0055 + gIdx * 1.15 + b.gx * 0.7) * 2.2 * z;
      const baseItemY = shelfY - tableH * 0.35;

      // Tiny contact shadow on tabletop
      ctx.fillStyle = 'rgba(54, 26, 8, 0.28)';
      ctx.beginPath();
      safeEllipse(ctx, gxPos, baseItemY + 1, itemSz * 0.34, itemSz * 0.13, 0, 0, Math.PI * 2);
      ctx.fill();

      const goodMeta = FARM_GOODS[gid];
      const sp = safeGetSprite(self, goodMeta?.iconKey);
      if (sp) {
        ctx.drawImage(
          sp,
          gxPos - itemSz * 0.5,
          baseItemY - itemSz * 0.92 + hoverBob,
          itemSz,
          itemSz
        );
      } else {
        ctx.fillStyle = '#fde68a';
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(gxPos, baseItemY - itemSz * 0.45 + hoverBob, itemSz * 0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }

    // Overflow pill when more than 4 ready goods are stacked on the shelf
    if (readyGoods.length > 4) {
      const extraLabel = `+${readyGoods.length - 4}`;
      const badgeX = shelfX + tableW * 0.5 + 2;
      const badgeY = shelfY - itemSz * 0.55;
      const badgeR = Math.max(8, 9 * z);
      ctx.fillStyle = '#16a34a';
      ctx.strokeStyle = '#fffdf4';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(badgeX, badgeY, badgeR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = `800 ${Math.max(8.5, Math.round(9.5 * z))}px ${FONT_FAMILY}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(extraLabel, badgeX, badgeY + 0.5);
    }

    ctx.restore();
  }
}

// ============================================================================
// E1. RIPE CROP GOLDEN SHIMMER SWEEP
// ============================================================================

function drawRipeCropGoldenShimmer(
  self: IsometricRenderer,
  sim: ParkSimulation,
  cam: Camera,
  viewW: number,
  viewH: number,
  now: number
): void {
  const buildings = sim.state?.buildings ?? [];
  if (buildings.length === 0) return;

  const ctx = self.ctx;
  const z = cam.zoom;
  const tSec = now * 0.001;
  let drawn = 0;

  for (let i = 0; i < buildings.length; i++) {
    if (drawn >= MAX_VISIBLE_SHIMMER_PLOTS) break;
    const b = buildings[i];
    if (now < b.constructEndsAt || !b.cropId || !b.cropReadyAt || now < b.cropReadyAt) continue;
    const item = getCatalogItem(b.itemId);
    if (!item?.isFarmlandPlot) continue;

    const fp =
      typeof sim.getBuildingFootprint === 'function'
        ? sim.getBuildingFootprint(item, b.rotation)
        : { bw: item.width, bh: item.height };
    const elev = getElevAt(sim, b.gx, b.gy);
    const pt = gridToScreen(
      b.gx + fp.bw * 0.5,
      b.gy + fp.bh * 0.5,
      cam,
      viewW,
      viewH,
      elev * ELEV_PX + 10
    );
    if (!isOnScreen(pt.sx, pt.sy, viewW, viewH, 70)) continue;
    drawn++;

    const halfW = 24 * fp.bw * 0.5 * z;
    const halfH = 12 * fp.bh * 0.5 * z;

    if (self.reducedMotion) {
      drawFourPointSparkle(
        ctx,
        pt.sx - halfW * 0.28,
        pt.sy - halfH * 0.35,
        Math.max(2.6, 3.2 * z),
        'rgba(254, 240, 138, 0.7)'
      );
      drawFourPointSparkle(
        ctx,
        pt.sx + halfW * 0.24,
        pt.sy + halfH * 0.12,
        Math.max(2.2, 2.6 * z),
        'rgba(254, 249, 195, 0.6)'
      );
      continue;
    }

    // Staggered diagonal sunlit sheen sweep cycling every 2.8s across adjacent plots
    const periodSec = 2.8;
    const waveOffset = b.gx * 0.14 + b.gy * 0.09;
    const localCycle = (((tSec - waveOffset) % periodSec) + periodSec) % periodSec;
    const sweepDur = 0.62;
    if (localCycle > sweepDur) continue;

    const p = localCycle / sweepDur; // 0..1 across plot
    const env = Math.sin(p * Math.PI);
    const sweepX = pt.sx + (p * 2 - 1) * halfW * 0.72;
    const sweepY = pt.sy + (p * 2 - 1) * halfH * 0.32;

    ctx.save();
    ctx.translate(sweepX, sweepY);
    ctx.rotate?.(-0.42);
    const bandW = Math.max(6, 9 * z);
    const bandH = Math.max(16, halfW * 0.92);
    ctx.fillStyle = safeLinearGrad(
      ctx,
      -bandW,
      0,
      bandW,
      0,
      [
        [0, 'rgba(254, 249, 195, 0)'],
        [0.5, `rgba(254, 249, 195, ${(0.52 * env).toFixed(3)})`],
        [1, 'rgba(254, 249, 195, 0)'],
      ],
      `rgba(254, 249, 195, ${(0.32 * env).toFixed(3)})`
    );
    ctx.beginPath();
    safeRoundRect(ctx, -bandW, -bandH * 0.5, bandW * 2, bandH, bandW);
    ctx.fill();
    ctx.restore();

    // Two twinkling sunlit star glints riding the sweep crest
    const starSize = Math.max(2.6, (3.2 + env * 3.4) * z);
    drawFourPointSparkle(
      ctx,
      sweepX - 3 * z,
      sweepY - 5 * z,
      starSize,
      `rgba(255, 251, 235, ${(0.92 * env).toFixed(3)})`
    );
    drawFourPointSparkle(
      ctx,
      sweepX + 6 * z,
      sweepY + 4 * z,
      starSize * 0.72,
      `rgba(253, 224, 71, ${(0.85 * env).toFixed(3)})`
    );
  }
}

// ============================================================================
// E2. LIVE CURVED SICKLE / WATER / SEED SWIPE TRAIL & POINTER TOOL
// ============================================================================

function drawCurvedGoldenSickle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angleRad: number
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate?.(angleRad);

  // Soft golden aura under blade
  ctx.fillStyle = 'rgba(253, 224, 71, 0.34)';
  ctx.beginPath();
  ctx.arc(4, -6, 22, 0, Math.PI * 2);
  ctx.fill();

  // Turned walnut wooden handle
  ctx.fillStyle = safeLinearGrad(
    ctx,
    -18,
    10,
    -2,
    22,
    [
      [0, '#b76a32'],
      [0.55, '#7c3f18'],
      [1, '#4c230a'],
    ],
    '#7c3f18'
  );
  ctx.strokeStyle = '#3b1b08';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  safeRoundRect(ctx, -20, 4, 15, 7, 3.5);
  ctx.fill();
  ctx.stroke();

  // Brass collar ferrule joining handle to crescent blade
  ctx.fillStyle = '#fbbf24';
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  safeRoundRect(ctx, -7, 3.2, 5.5, 8.6, 2);
  ctx.fill();
  ctx.stroke();

  // Iconic Hay Day curved golden crescent harvest blade
  ctx.fillStyle = safeLinearGrad(
    ctx,
    -4,
    -24,
    22,
    6,
    [
      [0, '#fffef2'],
      [0.35, '#fde047'],
      [0.75, '#f59e0b'],
      [1, '#b45309'],
    ],
    '#fde047'
  );
  ctx.strokeStyle = '#5c2d0c';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-2, 5);
  safeQuadCurveTo(ctx, 22, 2, 20, -17);
  safeQuadCurveTo(ctx, 13, -29, -8, -22);
  safeQuadCurveTo(ctx, 8, -19, 10, -8);
  safeQuadCurveTo(ctx, 11, 0, -2, 10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Crisp white specular gleam along cutting arc
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -21);
  safeQuadCurveTo(ctx, 14, -22, 15.5, -10);
  ctx.stroke();

  ctx.restore();
}

function drawSwipeWaterTool(
  self: IsometricRenderer,
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angleRad: number
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate?.(angleRad * 0.45);

  ctx.fillStyle = 'rgba(56, 189, 248, 0.34)';
  ctx.beginPath();
  ctx.arc(0, 0, 21, 0, Math.PI * 2);
  ctx.fill();

  const canSp = safeGetSprite(self, 'ui_icon_watering_can');
  if (canSp) {
    ctx.drawImage(canSp, -19, -20, 38, 38);
  } else {
    // Crisp glossy azure water droplet
    ctx.fillStyle = safeLinearGrad(
      ctx,
      0,
      -17,
      0,
      14,
      [
        [0, '#bae6fd'],
        [0.45, '#38bdf8'],
        [1, '#0284c7'],
      ],
      '#38bdf8'
    );
    ctx.strokeStyle = '#0c4a6e';
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.moveTo(0, -17);
    safeQuadCurveTo(ctx, 14, 0, 12, 8);
    ctx.arc(0, 6, 12, 0.16, Math.PI - 0.16, false);
    safeQuadCurveTo(ctx, -14, 0, 0, -17);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Specular droplet glint
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.beginPath();
    safeEllipse(ctx, -4, 3, 2.4, 4.6, -0.35, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawSwipeSeedTool(
  self: IsometricRenderer,
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  cropId: FarmCropId | null | undefined,
  angleRad: number
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate?.(angleRad * 0.32);

  // Soft lush emerald halo ring
  ctx.fillStyle = 'rgba(74, 222, 128, 0.34)';
  ctx.beginPath();
  ctx.arc(0, 0, 22, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fffdf4';
  ctx.strokeStyle = '#15803d';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(0, 0, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  const iconKey =
    cropId && FARM_CROPS[cropId] ? FARM_CROPS[cropId].iconKey : 'ui_icon_seed_sack';
  const sp = safeGetSprite(self, iconKey) ?? safeGetSprite(self, 'ui_icon_seed_sack');
  if (sp) {
    ctx.drawImage(sp, -13, -13, 26, 26);
  } else {
    // Fallback painted emerald leaf sprout
    ctx.fillStyle = '#22c55e';
    ctx.strokeStyle = '#14532d';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    safeEllipse(ctx, -4, -1, 6, 3.8, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    safeEllipse(ctx, 4, -2, 6, 3.8, 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  ctx.restore();
}

const FEED_BUNDLE_ANGLES: ReadonlyArray<number> = [-0.36, 0, 0.36];

function drawSwipeFeedTool(
  self: IsometricRenderer,
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angleRad: number
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate?.(angleRad * 0.38);

  // Warm sunlit golden-clover aura
  ctx.fillStyle = 'rgba(251, 191, 36, 0.34)';
  ctx.beginPath();
  ctx.arc(0, 0, 22, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fffbeb';
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(0, 0, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  const wheatSp = safeGetSprite(self, 'ui_icon_crop_ottery_wheat');
  if (wheatSp) {
    ctx.drawImage(wheatSp, -13, -13, 26, 26);
  } else {
    // Crisp painted tied golden hay bundle
    ctx.strokeStyle = '#78350f';
    ctx.fillStyle = '#facc15';
    ctx.lineWidth = 1.6;
    for (let i = 0; i < FEED_BUNDLE_ANGLES.length; i++) {
      ctx.save();
      ctx.rotate?.(FEED_BUNDLE_ANGLES[i]);
      ctx.beginPath();
      safeRoundRect(ctx, -3, -11, 6, 22, 2.5);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    // Crimson binding ribbon at bundle waist
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(-7, -2, 14, 4);
  }

  // Crisp 3-leaf lucky clover accent tucked on bottom-right rim
  ctx.fillStyle = '#22c55e';
  ctx.strokeStyle = '#14532d';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(10, 8, 3.6, 0, Math.PI * 2);
  ctx.arc(14, 11, 3.4, 0, Math.PI * 2);
  ctx.arc(8, 12, 3.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

function drawSwipePastureHarvestTool(
  self: IsometricRenderer,
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angleRad: number
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate?.(angleRad * 0.36);

  // Soft cream-and-gold harvest aura
  ctx.fillStyle = 'rgba(254, 240, 138, 0.38)';
  ctx.beginPath();
  ctx.arc(0, 0, 22, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fffdf4';
  ctx.strokeStyle = '#92400e';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(0, 0, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  const basketSp =
    safeGetSprite(self, 'ui_icon_milk_wool') ?? safeGetSprite(self, 'ui_icon_egg_basket');
  if (basketSp) {
    ctx.drawImage(basketSp, -13, -13, 26, 26);
  } else {
    // Painted copper-trimmed milk pail / harvest basket
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(0, -4, 7.5, Math.PI, 0, false);
    ctx.stroke();

    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.moveTo(-8, -4);
    ctx.lineTo(8, -4);
    ctx.lineTo(6, 9);
    ctx.lineTo(-6, 9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fef9c3';
    ctx.beginPath();
    safeEllipse(ctx, 0, -4, 7.6, 2.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  ctx.restore();
}

function drawSwipeTrailAndTool(
  self: IsometricRenderer,
  swipeState: HayDaySwipeVisualState,
  viewW: number,
  viewH: number,
  now: number
): void {
  const ctx = self.ctx;
  const palette =
    swipeState.tool === 'water'
      ? {
          main: '#38bdf8',
          glow: 'rgba(56, 189, 248, 0.45)',
          core: '#f0f9ff',
          badgeBg: '#0c4a6e',
          badgeRim: '#38bdf8',
        }
      : swipeState.tool === 'seed'
        ? {
            main: '#4ade80',
            glow: 'rgba(74, 222, 128, 0.45)',
            core: '#f0fdf4',
            badgeBg: '#14532d',
            badgeRim: '#4ade80',
          }
        : swipeState.tool === 'feed'
          ? {
              main: '#fbbf24',
              glow: 'rgba(251, 191, 36, 0.48)',
              core: '#fefce8',
              badgeBg: '#78350f',
              badgeRim: '#4ade80',
            }
          : swipeState.tool === 'pasture_harvest'
            ? {
                main: '#fde68a',
                glow: 'rgba(253, 224, 71, 0.5)',
                core: '#ffffff',
                badgeBg: '#5c2d0c',
                badgeRim: '#f59e0b',
              }
            : {
                main: '#fde047',
                glow: 'rgba(253, 224, 71, 0.5)',
                core: '#fffef2',
                badgeBg: '#5c2d0c',
                badgeRim: '#fde047',
              };

  const pts = Array.isArray(swipeState.points) ? swipeState.points : [];

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // 1. Silky tapered ribbon arc along swipeState.points (zero-allocation index window)
  if (pts.length >= 2) {
    let startIdx = 0;
    const cutoff = now - (SWIPE_TRAIL_MAX_AGE_MS + 80);
    while (startIdx < pts.length && pts[startIdx].at < cutoff) {
      startIdx++;
    }
    if (pts.length - startIdx < 2) {
      startIdx = Math.max(0, pts.length - 8);
    }
    const count = pts.length - startIdx;
    const total = count - 1;

    for (let k = 0; k < total; k++) {
      const p0 = pts[startIdx + k];
      const p1 = pts[startIdx + k + 1];
      const frac = (k + 1) / total; // 0 at tail -> 1 at pointer head
      const ageFade = Math.max(0.15, Math.min(1, 1 - (now - p1.at) / (SWIPE_TRAIL_MAX_AGE_MS + 90)));
      const alpha = frac * ageFade;
      const width = self.reducedMotion ? 4.5 : 2 + Math.pow(frac, 1.35) * 10.5;

      // Outer luminous glow stroke
      ctx.save();
      ctx.globalAlpha = alpha * 0.45;
      ctx.strokeStyle = palette.glow;
      ctx.lineWidth = width * 2.15;
      ctx.beginPath();
      ctx.moveTo(p0.sx, p0.sy);
      ctx.lineTo(p1.sx, p1.sy);
      ctx.stroke();

      // Main vibrant ribbon stroke
      ctx.globalAlpha = alpha * 0.9;
      ctx.strokeStyle = palette.main;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(p0.sx, p0.sy);
      ctx.lineTo(p1.sx, p1.sy);
      ctx.stroke();

      // Bright inner sheen core
      ctx.globalAlpha = alpha * 0.85;
      ctx.strokeStyle = palette.core;
      ctx.lineWidth = Math.max(1.2, width * 0.36);
      ctx.beginPath();
      ctx.moveTo(p0.sx, p0.sy);
      ctx.lineTo(p1.sx, p1.sy);
      ctx.stroke();
      ctx.restore();
    }

    // Crisp twinkle sparkles trailing behind the tool head
    if (!self.reducedMotion) {
      const step = Math.max(1, Math.floor(count / 4));
      for (let k = Math.max(0, count - 4 * step); k < count - 1; k += step) {
        const p = pts[startIdx + k];
        const side = k % 2 === 0 ? 1 : -1;
        drawFourPointSparkle(
          ctx,
          p.sx + side * 8,
          p.sy - side * 6,
          3.2 + (k / Math.max(1, count)) * 2.8,
          palette.core
        );
      }
    }
  }

  // 2. Compute smooth pointer velocity tilt angle
  let tiltAngle = -0.25;
  if (pts.length >= 2) {
    const tail = pts[Math.max(0, pts.length - 4)];
    const head = pts[pts.length - 1];
    const dx = head.sx - tail.sx;
    const dy = head.sy - tail.sy;
    if (Math.hypot(dx, dy) > 3) {
      const rawAng = Math.atan2(dy, dx);
      tiltAngle = Math.max(-0.95, Math.min(0.95, rawAng * 0.45));
    }
  }

  // 3. Draw iconic tool at pointer position
  if (swipeState.tool === 'water') {
    drawSwipeWaterTool(self, ctx, swipeState.x, swipeState.y, tiltAngle);
  } else if (swipeState.tool === 'seed') {
    drawSwipeSeedTool(self, ctx, swipeState.x, swipeState.y, swipeState.cropId, tiltAngle);
  } else if (swipeState.tool === 'feed') {
    drawSwipeFeedTool(self, ctx, swipeState.x, swipeState.y, tiltAngle);
  } else if (swipeState.tool === 'pasture_harvest') {
    drawSwipePastureHarvestTool(self, ctx, swipeState.x, swipeState.y, tiltAngle);
  } else {
    drawCurvedGoldenSickle(ctx, swipeState.x, swipeState.y, tiltAngle);
  }

  // 4. Floating combo badge when comboCount >= 2
  if (swipeState.comboCount >= 2) {
    const comboText = `×${swipeState.comboCount}`;
    const bx = Math.max(34, Math.min(viewW - 34, swipeState.x + 28));
    const by = Math.max(28, Math.min(viewH - 28, swipeState.y - 30));
    const pulse = self.reducedMotion ? 1 : 1 + Math.sin(now * 0.014) * 0.05;

    ctx.save();
    ctx.translate(bx, by);
    ctx.scale?.(pulse, pulse);

    const fontPx = 13;
    ctx.font = `800 ${fontPx}px ${FONT_FAMILY}`;
    const tw = safeMeasureTextWidth(ctx, comboText, 8);
    const pillW = Math.max(38, Math.ceil(tw + 18));
    const pillH = 24;

    ctx.fillStyle = 'rgba(20, 12, 6, 0.35)';
    ctx.beginPath();
    safeRoundRect(ctx, -pillW * 0.5, -pillH * 0.5 + 2, pillW, pillH, pillH * 0.5);
    ctx.fill();

    ctx.fillStyle = palette.badgeBg;
    ctx.strokeStyle = palette.badgeRim;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    safeRoundRect(ctx, -pillW * 0.5, -pillH * 0.5, pillW, pillH, pillH * 0.5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fffef2';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(comboText, 0, 0.5);
    ctx.restore();
  }

  ctx.restore();
}

// ============================================================================
// F. SHARED FARMLAND WET LOAM, SOIL FERTILITY TIER II-V PEGS & STAGE-1 SHOOTS
// ============================================================================

const STAGE1_SEEDLING_NORM: ReadonlyArray<readonly [number, number]> = [
  [-0.22, -0.18],
  [0.0, -0.26],
  [0.22, -0.18],
  [-0.28, 0.0],
  [0.0, 0.0],
  [0.28, 0.0],
  [-0.20, 0.19],
  [0.0, 0.25],
  [0.20, 0.19],
];

const SOIL_TIER_LABELS: ReadonlyArray<string> = ['', '', 'II', 'III', 'IV', 'V'];

function drawFarmlandSoilAndWaterVisuals(
  self: IsometricRenderer,
  sim: ParkSimulation,
  cam: Camera,
  viewW: number,
  viewH: number,
  now: number,
  isWebgl2Overlay: boolean
): void {
  const buildings = sim.state?.buildings ?? [];
  if (buildings.length === 0) return;

  const ctx = self.ctx;
  const z = cam.zoom;
  const tSec = now * 0.001;
  const maxPlots = 96;
  let processed = 0;

  for (let i = 0; i < buildings.length && processed < maxPlots; i++) {
    const b = buildings[i];
    if (now < b.constructEndsAt || b.awaitingUnveil) continue;
    const item = getCatalogItem(b.itemId);
    if (!item?.isFarmlandPlot) continue;

    const fp =
      typeof sim.getBuildingFootprint === 'function'
        ? sim.getBuildingFootprint(item, b.rotation)
        : { bw: item.width, bh: item.height };
    const elev = getElevAt(sim, b.gx, b.gy);
    const centerPt = gridToScreen(
      b.gx + fp.bw * 0.5,
      b.gy + fp.bh * 0.5,
      cam,
      viewW,
      viewH,
      elev * ELEV_PX
    );
    if (!isOnScreen(centerPt.sx, centerPt.sy, viewW, viewH, 90)) continue;
    processed++;

    const bedSpread = item.cropBedSpreadScale ?? 1;
    const rx = (fp.bw + fp.bh) * 0.25 * TILE_W * 0.44 * z * bedSpread;
    const ry = (fp.bw + fp.bh) * 0.25 * TILE_H * 0.44 * z * bedSpread;
    const cx = centerPt.sx;
    const plotSp = item.spriteKey ? self.sprites.get(item.spriteKey) : undefined;
    const approxDrawH =
      (fp.bw + fp.bh) * (TILE_W * 0.5) * z * (item.spriteScale ?? 1.0) * (plotSp ? plotSp.height / plotSp.width : 0.6);
    const cy = centerPt.sy - (item.cropBedLiftRatio ? approxDrawH * item.cropBedLiftRatio : 0);

    const isGrowing = Boolean(b.cropId && b.cropReadyAt && now < b.cropReadyAt);

    // 1. Rich darkened moist loam + sparkling cyan water-dew sheen on ALL watered growing plots
    if (isGrowing && b.cropWateredBoost) {
      ctx.save();
      // Moist dark-loam diamond over plowed soil
      ctx.fillStyle = 'rgba(26, 14, 6, 0.28)';
      ctx.beginPath();
      ctx.moveTo(cx, cy - ry * 0.92);
      ctx.lineTo(cx + rx * 0.92, cy);
      ctx.lineTo(cx, cy + ry * 0.92);
      ctx.lineTo(cx - rx * 0.92, cy);
      ctx.closePath();
      ctx.fill();

      // Subtle hydrated cyan soil sheen ribbon
      ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
      ctx.beginPath();
      ctx.moveTo(cx, cy - ry * 0.72);
      ctx.lineTo(cx + rx * 0.72, cy);
      ctx.lineTo(cx, cy + ry * 0.72);
      ctx.lineTo(cx - rx * 0.72, cy);
      ctx.closePath();
      ctx.fill();

      // 3 sparkling cyan water-dew droplets glinting across moist ridges
      const dewCount = z >= 0.62 ? 4 : 2;
      for (let d = 0; d < dewCount; d++) {
        const phase = self.reducedMotion ? 0.5 : (tSec * 1.45 + d * 0.27 + b.gx * 0.21 + b.gy * 0.13) % 1;
        const tw = Math.sin(phase * Math.PI);
        if (tw <= 0.12) continue;
        const ox = ((d % 2 === 0 ? -1 : 1) * (0.24 + (d >> 1) * 0.18)) * rx;
        const oy = (((d >> 1) === 0 ? -0.22 : 0.22) + (d % 2) * 0.08) * ry;
        const dr = Math.max(1.4, (2.2 + tw * 1.5) * z);
        ctx.fillStyle = `rgba(186, 230, 253, ${(0.88 * tw).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(cx + ox, cy + oy, dr, 0, Math.PI * 2);
        ctx.fill();
        if (tw > 0.65 && z >= 0.72) {
          drawFourPointSparkle(ctx, cx + ox, cy + oy, dr * 1.6, `rgba(224, 242, 254, ${(0.9 * tw).toFixed(3)})`);
        }
      }
      ctx.restore();
    }

    // 2. WebGL2 Stage-1 (<25% progress) germinating emerald seedling shoots so stage 1 never looks bare
    if (isWebgl2Overlay && isGrowing && b.cropReadyAt) {
      const plantedAt = b.cropPlantedAt ?? now - 5_000;
      const totalMs = Math.max(1000, b.cropReadyAt - plantedAt);
      const growRatio = Math.max(0, Math.min(0.99, (now - plantedAt) / totalMs));
      if (growRatio < 0.25) {
        const shootScale = 0.58 + (growRatio / 0.25) * 0.42;
        const u = Math.max(0.55, z * 1.05) * shootScale;
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let s = 0; s < STAGE1_SEEDLING_NORM.length; s++) {
          const sx = cx + STAGE1_SEEDLING_NORM[s][0] * rx * 1.7;
          const sy = cy + STAGE1_SEEDLING_NORM[s][1] * ry * 1.7;
          // Tiny rich soil mound
          ctx.fillStyle = '#3b2110';
          ctx.beginPath();
          safeEllipse(ctx, sx, sy + 1.4 * u, 3.6 * u, 1.8 * u, 0, 0, Math.PI * 2);
          ctx.fill();

          // Twin bright cotyledon shoots
          ctx.strokeStyle = '#14532d';
          ctx.lineWidth = Math.max(0.9, 1.15 * u);
          ctx.fillStyle = '#86efac';
          ctx.beginPath();
          safeEllipse(ctx, sx - 2.0 * u, sy - 2.6 * u, 2.3 * u, 1.35 * u, -0.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#4ade80';
          ctx.beginPath();
          safeEllipse(ctx, sx + 2.0 * u, sy - 2.6 * u, 2.3 * u, 1.35 * u, 0.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    // 3. Visible Soil Fertility Tier II-V Corner Pegs & Emblems
    const soilTier: SoilFertilityTier =
      typeof sim.getPlotEffectiveSoilTier === 'function'
        ? sim.getPlotEffectiveSoilTier(b)
        : (b.soilTier ?? 1);
    if (soilTier >= 2 && z >= 0.45) {
      const pegFill =
        soilTier === 2
          ? '#b45309'
          : soilTier === 3
            ? '#15803d'
            : soilTier === 4
              ? '#cbd5e1'
              : '#f59e0b';
      const capFill =
        soilTier === 2
          ? '#f59e0b'
          : soilTier === 3
            ? '#4ade80'
            : soilTier === 4
              ? '#6ee7b7'
              : '#fef08a';
      const rimCol =
        soilTier === 2
          ? '#451a03'
          : soilTier === 3
            ? '#052e16'
            : soilTier === 4
              ? '#0f766e'
              : '#78350f';

      ctx.save();
      const postW = Math.max(2.6, 3.8 * z);
      const postH = Math.max(5.5, 8.2 * z);
      const capR = Math.max(2.2, 3.1 * z);

      // 4 inset corners around the plot diamond
      for (let c = 0; c < 4; c++) {
        const px =
          c === 0 ? cx : c === 1 ? cx + rx * 0.86 : c === 2 ? cx : cx - rx * 0.86;
        const py =
          c === 0 ? cy - ry * 0.86 : c === 1 ? cy : c === 2 ? cy + ry * 0.86 : cy;

        if (soilTier >= 4) {
          ctx.fillStyle =
            soilTier === 5 ? 'rgba(253, 224, 71, 0.34)' : 'rgba(110, 231, 183, 0.28)';
          ctx.beginPath();
          ctx.arc(px, py - postH * 0.72, capR * 2.1, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = pegFill;
        ctx.strokeStyle = rimCol;
        ctx.lineWidth = Math.max(0.9, 1.2 * z);
        ctx.beginPath();
        safeRoundRect(ctx, px - postW * 0.5, py - postH, postW, postH, 1.2 * z);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = capFill;
        ctx.beginPath();
        ctx.arc(px, py - postH, capR, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Phoenix-gold Tier V subtle sunlit sparkle + compact front Roman emblem
      const frontX = cx;
      const frontY = cy + ry * 0.86 - postH * 0.65;
      if (soilTier === 5 && !self.reducedMotion) {
        const spPulse = 0.55 + 0.45 * Math.sin(tSec * 3.4 + b.gx * 1.9 + b.gy);
        drawFourPointSparkle(
          ctx,
          frontX + 5 * z,
          frontY - 5 * z,
          Math.max(2.4, 3.6 * z * spPulse),
          '#fef9c3'
        );
      }
      if (z >= 0.78) {
        const badgeLabel = SOIL_TIER_LABELS[soilTier] ?? '';
        if (badgeLabel) {
          const bw = Math.max(15, 17 * z);
          const bh = Math.max(11, 12 * z);
          ctx.fillStyle = rimCol;
          ctx.strokeStyle = capFill;
          ctx.lineWidth = Math.max(1.0, 1.3 * z);
          ctx.beginPath();
          safeRoundRect(ctx, frontX - bw * 0.5, frontY - bh * 0.5 + 3 * z, bw, bh, bh * 0.45);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#fffef5';
          ctx.font = `800 ${Math.max(7.5, Math.round(8.2 * z))}px ${FONT_FAMILY}`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(badgeLabel, frontX, frontY + 3.4 * z);
        }
      }
      ctx.restore();
    }
  }
}

// ============================================================================
// G. ACTIVE WORKSHOP HEARTH GLOW & CAULDRON BUBBLES / AROMATIC STEAM WISPS
// ============================================================================

function drawWorkshopKineticsAndCauldrons(
  self: IsometricRenderer,
  sim: ParkSimulation,
  cam: Camera,
  viewW: number,
  viewH: number,
  now: number,
  isNight: boolean
): void {
  const buildings = sim.state?.buildings ?? [];
  if (buildings.length === 0) return;

  const ctx = self.ctx;
  const z = cam.zoom;
  const tSec = now * 0.001;
  const hasSupplyBrew = Boolean(
    sim.state.supply?.activeBrew && sim.state.supply.activeBrew.endsAt > now
  );

  for (let i = 0; i < buildings.length; i++) {
    const b = buildings[i];
    if (now < b.constructEndsAt || b.awaitingUnveil || b.isBrokenDown) continue;
    const item = getCatalogItem(b.itemId);
    if (!item) continue;

    const queueLen = b.workshopQueue?.length ?? 0;
    const isQueueActive = queueLen > 0 && b.workshopQueue![0].endsAt > now;
    const isBrewActive = Boolean(item.isWorkshopBrewery && hasSupplyBrew);
    if (!isQueueActive && !isBrewActive) continue;

    const fp =
      typeof sim.getBuildingFootprint === 'function'
        ? sim.getBuildingFootprint(item, b.rotation)
        : { bw: item.width, bh: item.height };
    const elev = getElevAt(sim, b.gx, b.gy);
    const centerPt = gridToScreen(
      b.gx + fp.bw * 0.5,
      b.gy + fp.bh * 0.5,
      cam,
      viewW,
      viewH,
      elev * ELEV_PX
    );
    if (!isOnScreen(centerPt.sx, centerPt.sy, viewW, viewH, 120)) continue;

    const qDepth = Math.min(5, Math.max(1, queueLen));
    const pulse = self.reducedMotion ? 1 : 0.86 + Math.sin(tSec * (3.6 + qDepth * 0.55) + b.gx) * 0.14;

    // 1. Warm orange-gold hearth/oven ground glow scaled proportionally to queue depth (1..5)
    const glowRx = (22 + qDepth * 5.2) * z * pulse;
    const glowRy = glowRx * 0.46;
    const baseY = centerPt.sy + ((fp.bw + fp.bh) * 0.16) * TILE_H * z;
    const baseAlpha = (isNight ? 0.24 : 0.14) + qDepth * (isNight ? 0.045 : 0.032);

    ctx.save();
    ctx.fillStyle = `rgba(251, 146, 60, ${(baseAlpha * pulse).toFixed(3)})`;
    ctx.beginPath();
    safeEllipse(ctx, centerPt.sx, baseY, glowRx, glowRy, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = `rgba(253, 224, 71, ${(baseAlpha * 0.72 * pulse).toFixed(3)})`;
    ctx.beginPath();
    safeEllipse(ctx, centerPt.sx, baseY - 2 * z, glowRx * 0.58, glowRy * 0.56, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 2. Animated Emerald / Amber Cauldron Bubbles & Aromatic Steam Curls on brewing specialty workshops
    const isGreenhouse = item.id === 'burrow_greenhouse_canon';
    const isBroomsticks = item.id === 'burrow_broomsticks_canon';
    const isHoneydukes = item.id === 'burrow_honeydukes_canon';
    if (!self.reducedMotion && (isGreenhouse || isBroomsticks || isHoneydukes)) {
      const cauldronPt = gridToScreen(
        b.gx + fp.bw * 0.5,
        b.gy + fp.bh * 0.5,
        cam,
        viewW,
        viewH,
        elev * ELEV_PX + 28 + Math.max(fp.bw, fp.bh) * 8
      );
      const bubbleFill = isGreenhouse
        ? '#34d399'
        : isBroomsticks
          ? '#fbbf24'
          : '#f472b6';
      const bubbleRim = isGreenhouse
        ? '#065f46'
        : isBroomsticks
          ? '#92400e'
          : '#9d174d';
      const steamColor = isGreenhouse
        ? 'rgba(167, 243, 208,'
        : isBroomsticks
          ? 'rgba(254, 240, 138,'
          : 'rgba(251, 207, 232,';

      ctx.save();
      ctx.lineCap = 'round';
      // 2..3 sinuous aromatic steam wisps curling upward
      const wispCount = qDepth >= 3 ? 3 : 2;
      for (let w = 0; w < wispCount; w++) {
        const wp = (tSec * (0.48 + qDepth * 0.06) + w / wispCount + b.gx * 0.13) % 1;
        const wa = Math.sin(wp * Math.PI) * 0.52;
        const wx = cauldronPt.sx + (w - (wispCount - 1) * 0.5) * 10 * z;
        const wy = cauldronPt.sy - wp * 18 * z;
        const curl = Math.sin(tSec * 2.6 + w * 2.1) * 5.5 * z;
        ctx.strokeStyle = `${steamColor} ${wa.toFixed(3)})`;
        ctx.lineWidth = Math.max(1.3, (2.2 - wp * 0.7) * z);
        ctx.beginPath();
        ctx.moveTo(wx, wy + 7 * z);
        safeQuadCurveTo(ctx, wx + curl, wy, wx - curl * 0.5, wy - 9 * z);
        ctx.stroke();
      }

      // 3..5 rising glossy cauldron bubbles popping near peak
      const bubbleCount = Math.min(5, 2 + qDepth);
      for (let k = 0; k < bubbleCount; k++) {
        const bp = (tSec * (0.65 + qDepth * 0.08) + k / bubbleCount + b.gy * 0.19) % 1;
        const bx = cauldronPt.sx + Math.sin(bp * 5.2 + k * 2.3) * 11 * z;
        const by = cauldronPt.sy - bp * (24 + qDepth * 3.5) * z;
        const bAlpha = bp > 0.82 ? Math.max(0, 1 - (bp - 0.82) / 0.18) : Math.min(1, bp * 4);
        const br = Math.max(1.8, (2.4 + Math.sin(bp * Math.PI) * 2.6) * z);
        ctx.globalAlpha = bAlpha * 0.92;
        ctx.fillStyle = bubbleFill;
        ctx.strokeStyle = bubbleRim;
        ctx.lineWidth = Math.max(0.8, 1.1 * z);
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Specular highlight dot
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(bx - br * 0.32, by - br * 0.32, Math.max(0.6, br * 0.3), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }
}

// ============================================================================
// H. MOORED RIVER OTTERY CARGO BOAT & WOODEN PIER (Ben Tau Hang Song Ottery)
// ============================================================================

const CARGO_BOAT_GX = 4.6;
const CARGO_BOAT_GY = 27.5;

function canFulfillCargoCrateBadge(sim: ParkSimulation, crate: ExpressCargoCrate): boolean {
  if (crate.fulfilled) return false;
  if (typeof sim.getCargoCrateStockInfo === 'function') {
    return sim.getCargoCrateStockInfo(crate).canFulfill;
  }
  if (sim.state?.sandboxMode) return true;
  if (crate.farmItemId && typeof sim.getFarmItemCount === 'function') {
    return sim.getFarmItemCount(crate.farmItemId) >= crate.qtyRequired;
  }
  return (sim.state?.supply?.goods?.[crate.goodId] ?? 0) >= crate.qtyRequired;
}

function drawRiverCargoBoatDock(
  self: IsometricRenderer,
  sim: ParkSimulation,
  cam: Camera,
  viewW: number,
  viewH: number,
  now: number,
  isNight: boolean
): void {
  const z = cam.zoom;
  const boatPt = gridToScreen(CARGO_BOAT_GX, CARGO_BOAT_GY, cam, viewW, viewH, 0);

  // Register interactive Cargo Boat hotspot at home
  self.hotspots.push({
    kind: 'hayday_cargo_boat',
    id: 'hayday_river_cargo_boat',
    sx: boatPt.sx,
    sy: boatPt.sy - 14 * z,
    radius: Math.max(28, 36 * z),
    priority: 26,
  });

  if (!isOnScreen(boatPt.sx, boatPt.sy, viewW, viewH, 140)) return;

  const ctx = self.ctx;
  const tSec = now * 0.001;
  const bankPt = gridToScreen(6.15, CARGO_BOAT_GY, cam, viewW, viewH, 0);
  const pierTipPt = gridToScreen(5.15, CARGO_BOAT_GY, cam, viewW, viewH, 0);
  const pierNorthBank = gridToScreen(6.15, CARGO_BOAT_GY - 0.55, cam, viewW, viewH, 0);
  const pierSouthBank = gridToScreen(6.15, CARGO_BOAT_GY + 0.55, cam, viewW, viewH, 0);
  const pierNorthTip = gridToScreen(5.15, CARGO_BOAT_GY - 0.55, cam, viewW, viewH, 0);
  const pierSouthTip = gridToScreen(5.15, CARGO_BOAT_GY + 0.55, cam, viewW, viewH, 0);

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // 1. Cozy Timber Pier jutting from east riverbank into Ottery Stream
  // Water shadow beneath pier
  ctx.fillStyle = isNight ? 'rgba(6, 20, 38, 0.45)' : 'rgba(12, 58, 72, 0.30)';
  ctx.beginPath();
  ctx.moveTo(pierNorthBank.sx, pierNorthBank.sy + 5 * z);
  ctx.lineTo(pierNorthTip.sx, pierNorthTip.sy + 5 * z);
  ctx.lineTo(pierSouthTip.sx, pierSouthTip.sy + 5 * z);
  ctx.lineTo(pierSouthBank.sx, pierSouthBank.sy + 5 * z);
  ctx.closePath();
  ctx.fill();

  // Timber pilings driven into river water with tiny foam rings (zero-GC inline loop)
  for (let i = 0; i < 4; i++) {
    const px =
      i === 0
        ? pierNorthTip.sx
        : i === 1
          ? pierSouthTip.sx
          : i === 2
            ? (pierNorthTip.sx + pierNorthBank.sx) * 0.5
            : (pierSouthTip.sx + pierSouthBank.sx) * 0.5;
    const py =
      i === 0
        ? pierNorthTip.sy
        : i === 1
          ? pierSouthTip.sy
          : i === 2
            ? (pierNorthTip.sy + pierNorthBank.sy) * 0.5
            : (pierSouthTip.sy + pierSouthBank.sy) * 0.5;
    ctx.strokeStyle = 'rgba(224, 242, 254, 0.45)';
    ctx.lineWidth = Math.max(0.9, 1.1 * z);
    ctx.beginPath();
    safeEllipse(ctx, px, py + 7 * z, 4.5 * z, 2.0 * z, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#6b3818';
    ctx.strokeStyle = '#3b1c0a';
    ctx.lineWidth = Math.max(1.0, 1.3 * z);
    ctx.beginPath();
    safeRoundRect(ctx, px - 2.4 * z, py - 4 * z, 4.8 * z, 11.5 * z, 1.4 * z);
    ctx.fill();
    ctx.stroke();
  }

  // Plank deck surface
  ctx.fillStyle = safeLinearGrad(
    ctx,
    pierNorthBank.sx,
    pierNorthBank.sy,
    pierSouthTip.sx,
    pierSouthTip.sy,
    [
      [0, '#d89b56'],
      [0.55, '#b87638'],
      [1, '#925724'],
    ],
    '#b87638'
  );
  ctx.strokeStyle = '#47220b';
  ctx.lineWidth = Math.max(1.3, 1.7 * z);
  ctx.beginPath();
  ctx.moveTo(pierNorthBank.sx, pierNorthBank.sy - 2 * z);
  ctx.lineTo(pierNorthTip.sx, pierNorthTip.sy - 2 * z);
  ctx.lineTo(pierSouthTip.sx, pierSouthTip.sy - 2 * z);
  ctx.lineTo(pierSouthBank.sx, pierSouthBank.sy - 2 * z);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Plank slat dividers along pier
  ctx.strokeStyle = 'rgba(63, 30, 10, 0.42)';
  ctx.lineWidth = Math.max(0.9, 1.1 * z);
  for (let s = 1; s <= 4; s++) {
    const f = s / 5;
    const x0 = pierNorthBank.sx + (pierNorthTip.sx - pierNorthBank.sx) * f;
    const y0 = pierNorthBank.sy + (pierNorthTip.sy - pierNorthBank.sy) * f - 2 * z;
    const x1 = pierSouthBank.sx + (pierSouthTip.sx - pierSouthBank.sx) * f;
    const y1 = pierSouthBank.sy + (pierSouthTip.sy - pierSouthBank.sy) * f - 2 * z;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();
  }

  // Pier lantern post on bank side + warm night lantern glow
  const postX = bankPt.sx + 2 * z;
  const postY = bankPt.sy - 3 * z;
  ctx.strokeStyle = '#3f1e0a';
  ctx.lineWidth = Math.max(1.8, 2.5 * z);
  ctx.beginPath();
  ctx.moveTo(postX, postY);
  ctx.lineTo(postX, postY - 22 * z);
  ctx.lineTo(postX - 7 * z, postY - 20 * z);
  ctx.stroke();

  const lx = postX - 7 * z;
  const ly = postY - 17 * z;
  if (isNight) {
    safeRadialGlow(self, ctx, lx, ly, 24 * z, 'rgba(253, 224, 71, 0.58)');
  }
  ctx.fillStyle = isNight ? '#fef08a' : '#fbbf24';
  ctx.strokeStyle = '#5c2d0c';
  ctx.lineWidth = Math.max(1.0, 1.2 * z);
  ctx.beginPath();
  ctx.arc(lx, ly, Math.max(2.4, 3.3 * z), 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // 2. Moored Gently Bobbing Cargo Boat + Water Bow Ripples
  const bobY = self.reducedMotion ? 0 : Math.sin(tSec * 2.6) * 2.2 * z;
  const rockRad = self.reducedMotion ? 0 : Math.sin(tSec * 2.0 + 0.6) * 0.036;
  const bx = boatPt.sx;
  const by = boatPt.sy + bobY;

  // Expanding water bow ripples around moored hull
  for (let rIdx = 0; rIdx < 2; rIdx++) {
    const rp = self.reducedMotion ? (rIdx === 0 ? 0.35 : 0.72) : (tSec * 0.42 + rIdx * 0.5) % 1;
    const rx = (22 + rp * 15) * z;
    const ry = rx * 0.44;
    const ra = (1 - rp) * (isNight ? 0.28 : 0.44);
    ctx.strokeStyle = `rgba(224, 242, 254, ${ra.toFixed(3)})`;
    ctx.lineWidth = Math.max(1.0, 1.3 * z);
    ctx.beginPath();
    safeEllipse(ctx, bx, boatPt.sy + 5 * z, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Mooring rope connecting pier tip bollard to boat bow
  ctx.strokeStyle = '#d6b482';
  ctx.lineWidth = Math.max(1.1, 1.5 * z);
  ctx.beginPath();
  ctx.moveTo(pierTipPt.sx, pierTipPt.sy - 4 * z);
  safeQuadCurveTo(ctx, (pierTipPt.sx + bx) * 0.5, (pierTipPt.sy + by) * 0.5 + 4 * z, bx + 12 * z, by - 2 * z);
  ctx.stroke();

  // Soft water hull shadow
  ctx.fillStyle = isNight ? 'rgba(6, 18, 34, 0.48)' : 'rgba(10, 56, 70, 0.34)';
  ctx.beginPath();
  safeEllipse(ctx, bx, boatPt.sy + 5.5 * z, 24 * z, 10 * z, 0, 0, Math.PI * 2);
  ctx.fill();

  const boatSp = safeGetSprite(self, 'vehicle_lake_boat');
  ctx.save();
  ctx.translate(bx, by);
  ctx.rotate?.(rockRad);
  if (boatSp && boatSp.width > 0 && boatSp.height > 0) {
    const bw = 62 * z;
    const bh = bw * (boatSp.height / boatSp.width);
    ctx.drawImage(boatSp, -bw * 0.5, -bh * 0.74, bw, bh);
  } else {
    // Fallback cozy painted wooden river barge
    ctx.fillStyle = '#9a5422';
    ctx.strokeStyle = '#3f1e0a';
    ctx.lineWidth = Math.max(1.5, 2 * z);
    ctx.beginPath();
    ctx.moveTo(-24 * z, -2 * z);
    ctx.lineTo(24 * z, -2 * z);
    ctx.lineTo(16 * z, 9 * z);
    ctx.lineTo(-16 * z, 9 * z);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();

  if (isNight) {
    safeRadialGlow(self, ctx, bx + 14 * z, by - 10 * z, 20 * z, 'rgba(251, 191, 36, 0.48)');
  }

  // 3. 3 Crisp Miniature Crate Badges hovering cleanly above moored boat
  const crates = sim.state?.supply?.cargoCrates ?? [];
  const badgeCount = Math.min(3, Math.max(3, crates.length));
  const badgeSz = Math.max(15, 17 * z);
  const badgeStep = badgeSz + Math.max(4, 5 * z);
  const rowBob = self.reducedMotion ? 0 : Math.sin(tSec * 3.1) * 2.0 * z;
  const rowY = by - 34 * z + rowBob;
  const startX = bx - ((badgeCount - 1) * badgeStep) * 0.5;

  // Compact dark timber backing bar tying the 3 crate badges together
  const barW = badgeCount * badgeStep + 8;
  const barH = badgeSz + 6;
  ctx.fillStyle = 'rgba(46, 22, 9, 0.82)';
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = Math.max(1.2, 1.5 * z);
  ctx.beginPath();
  safeRoundRect(ctx, bx - barW * 0.5, rowY - barH * 0.5, barW, barH, 6 * z);
  ctx.fill();
  ctx.stroke();

  for (let cIdx = 0; cIdx < badgeCount; cIdx++) {
    const crate = crates[cIdx];
    const cxBadge = startX + cIdx * badgeStep;
    const isFulfilled = Boolean(crate?.fulfilled);
    const isReadyToLoad = Boolean(crate && !isFulfilled && canFulfillCargoCrateBadge(sim, crate));
    const isHelpReq = Boolean(crate && !isFulfilled && crate.helpRequestedAt);

    if (isReadyToLoad) {
      const pulseR = badgeSz * (self.reducedMotion ? 0.78 : 0.74 + Math.sin(tSec * 5.2 + cIdx) * 0.12);
      safeRadialGlow(self, ctx, cxBadge, rowY, pulseR, 'rgba(253, 224, 71, 0.58)');
    }

    ctx.fillStyle = isFulfilled
      ? '#16a34a'
      : isReadyToLoad
        ? '#facc15'
        : isHelpReq
          ? '#e0f2fe'
          : '#fef3c7';
    ctx.strokeStyle = isFulfilled
      ? '#dcfce7'
      : isReadyToLoad
        ? '#92400e'
        : isHelpReq
          ? '#0284c7'
          : '#78350f';
    ctx.lineWidth = Math.max(1.3, 1.6 * z);
    ctx.beginPath();
    safeRoundRect(ctx, cxBadge - badgeSz * 0.5, rowY - badgeSz * 0.5, badgeSz, badgeSz, 4 * z);
    ctx.fill();
    ctx.stroke();

    if (isFulfilled) {
      drawCheckmarkPath(ctx, cxBadge, rowY, badgeSz * 0.62, '#ffffff');
    } else if (isReadyToLoad) {
      const itemMeta = crate?.farmItemId ? getFarmItemMeta(crate.farmItemId) : null;
      const itemSp = itemMeta ? safeGetSprite(self, itemMeta.iconKey) : undefined;
      if (itemSp) {
        const ico = badgeSz * 0.78;
        ctx.drawImage(itemSp, cxBadge - ico * 0.5, rowY - ico * 0.5, ico, ico);
      } else {
        ctx.fillStyle = '#451a03';
        ctx.font = `800 ${Math.max(10, Math.round(badgeSz * 0.66))}px ${FONT_FAMILY}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('!', cxBadge, rowY + 0.5);
      }
    } else {
      ctx.fillStyle = isHelpReq ? '#0369a1' : '#78350f';
      ctx.font = `800 ${Math.max(10, Math.round(badgeSz * 0.64))}px ${FONT_FAMILY}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('?', cxBadge, rowY + 0.5);
    }
  }

  // Crisp dock caption at medium/close zoom
  if (z >= 0.72) {
    const labelY = rowY - barH * 0.5 - 7 * z;
    ctx.font = `800 ${Math.max(8.5, Math.round(9.5 * z))}px ${FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.strokeStyle = 'rgba(28, 18, 10, 0.88)';
    ctx.lineWidth = 2.6;
    ctx.strokeText?.('Tàu Hàng', bx, labelY);
    ctx.fillStyle = '#fef3c7';
    ctx.fillText('Tàu Hàng', bx, labelY);
  }

  ctx.restore();
}

// ============================================================================
// I. LIVING APPLE ORCHARD (Hanging Red Apples, Blossoms & Withered Revival Sign)
// ============================================================================

const ORCHARD_APPLE_CLUSTERS: ReadonlyArray<readonly [number, number]> = [
  [-15, -14],
  [14, -12],
  [-2, -23],
  [-18, -3],
  [16, -2],
  [2, -8],
  [-9, -19],
  [9, -18],
  [0, -1],
];

function drawLivingOrchards(
  self: IsometricRenderer,
  sim: ParkSimulation,
  cam: Camera,
  viewW: number,
  viewH: number,
  now: number,
  isNight: boolean
): void {
  const buildings = sim.state?.buildings ?? [];
  if (buildings.length === 0) return;

  const ctx = self.ctx;
  const z = cam.zoom;
  const tSec = now * 0.001;

  for (let i = 0; i < buildings.length; i++) {
    const b = buildings[i];
    if (b.itemId !== 'burrow_apple_orchard' || now < b.constructEndsAt || b.awaitingUnveil) continue;
    const item = getCatalogItem(b.itemId);
    if (!item) continue;

    const fp =
      typeof sim.getBuildingFootprint === 'function'
        ? sim.getBuildingFootprint(item, b.rotation)
        : { bw: item.width, bh: item.height };
    const elev = getElevAt(sim, b.gx, b.gy);
    const canopyPt = gridToScreen(
      b.gx + fp.bw * 0.5,
      b.gy + fp.bh * 0.5,
      cam,
      viewW,
      viewH,
      elev * ELEV_PX + 28
    );

    if (b.needsTreeRevival) {
      const bob = self.reducedMotion ? 0 : Math.sin(tSec * 4.4 + b.gx) * 3.0 * z;
      const signX = canopyPt.sx;
      const signY = canopyPt.sy - 20 * z + bob;

      // Register orchard revival hotspot
      self.hotspots.push({
        kind: 'hayday_orchard_revive',
        id: b.uid,
        sx: signX,
        sy: signY,
        radius: Math.max(24, 28 * z),
        priority: 27,
      });

      if (!isOnScreen(canopyPt.sx, canopyPt.sy, viewW, viewH, 100)) continue;

      ctx.save();
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      // Muted autumn-withered canopy haze
      ctx.fillStyle = 'rgba(146, 98, 46, 0.36)';
      ctx.beginPath();
      safeEllipse(ctx, canopyPt.sx, canopyPt.sy - 6 * z, 28 * z, 19 * z, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(180, 125, 58, 0.24)';
      ctx.beginPath();
      safeEllipse(ctx, canopyPt.sx - 10 * z, canopyPt.sy - 11 * z, 16 * z, 11 * z, 0, 0, Math.PI * 2);
      safeEllipse(ctx, canopyPt.sx + 11 * z, canopyPt.sy - 9 * z, 15 * z, 10 * z, 0, 0, Math.PI * 2);
      ctx.fill();

      // 2 slowly falling dry ochre leaves
      if (!self.reducedMotion) {
        for (let l = 0; l < 2; l++) {
          const lp = (tSec * 0.32 + l * 0.5 + b.gx * 0.2) % 1;
          const lx = canopyPt.sx + (l === 0 ? -10 : 10) * z + Math.sin(lp * 5.2 + l) * 7 * z;
          const ly = canopyPt.sy - 12 * z + lp * 28 * z;
          ctx.fillStyle = `rgba(180, 83, 9, ${(Math.sin(lp * Math.PI) * 0.8).toFixed(3)})`;
          ctx.beginPath();
          safeEllipse(ctx, lx, ly, 3.0 * z, 1.6 * z, lp * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Bouncing "! Cứu Cây" wooden signpost pill
      const label = '! Cứu Cây';
      const fontPx = Math.max(10, Math.round(11 * z));
      ctx.font = `800 ${fontPx}px ${FONT_FAMILY}`;
      const tw = safeMeasureTextWidth(ctx, label, fontPx * 0.58);
      const pw = Math.max(66, Math.ceil(tw + 18));
      const ph = Math.max(21, 23 * z);

      // Little wooden stake under signpost
      ctx.fillStyle = '#6b3818';
      ctx.strokeStyle = '#3b1c0a';
      ctx.lineWidth = Math.max(1.0, 1.3 * z);
      ctx.fillRect(signX - 2.2 * z, signY + ph * 0.42, 4.4 * z, 9 * z);
      ctx.strokeRect(signX - 2.2 * z, signY + ph * 0.42, 4.4 * z, 9 * z);

      safeRadialGlow(self, ctx, signX, signY, pw * 0.52, 'rgba(245, 158, 11, 0.42)');

      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = Math.max(1.8, 2.2 * z);
      ctx.beginPath();
      safeRoundRect(ctx, signX - pw * 0.5, signY - ph * 0.5, pw, ph, 7 * z);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#9a3412';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, signX, signY + 0.5);
      ctx.restore();
      continue;
    }

    if (!isOnScreen(canopyPt.sx, canopyPt.sy, viewW, viewH, 100)) continue;

    // Flourishing orchard: hanging red apple clusters scaled to remaining harvests (3 - used)
    const remaining = Math.max(0, Math.min(3, 3 - (b.orchardHarvestsUsed ?? 0)));
    const appleCount = remaining * 3;
    ctx.save();
    if (appleCount > 0 && z >= 0.45) {
      const ar = Math.max(2.1, 3.1 * z);
      for (let a = 0; a < appleCount; a++) {
        const off = ORCHARD_APPLE_CLUSTERS[a % ORCHARD_APPLE_CLUSTERS.length];
        const sway = self.reducedMotion ? 0 : Math.sin(tSec * 2.1 + a * 0.9 + b.gx) * 0.8 * z;
        const ax = canopyPt.sx + off[0] * z + sway;
        const ay = canopyPt.sy + off[1] * z;

        ctx.fillStyle = '#dc2626';
        ctx.strokeStyle = '#7f1d1d';
        ctx.lineWidth = Math.max(0.8, 1.0 * z);
        ctx.beginPath();
        ctx.arc(ax, ay, ar, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Crisp glossy highlight on apple skin
        ctx.fillStyle = '#fecaca';
        ctx.beginPath();
        ctx.arc(ax - ar * 0.3, ay - ar * 0.32, ar * 0.32, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Soft drifting pink-white apple blossoms during calm daytime
    if (!self.reducedMotion && !isNight) {
      for (let p = 0; p < 3; p++) {
        const bp = (tSec * 0.36 + p * 0.33 + b.gy * 0.17) % 1;
        const px = canopyPt.sx + (p - 1) * 14 * z + Math.sin(bp * 5.0 + p * 1.8) * 8 * z;
        const py = canopyPt.sy - 22 * z + bp * 32 * z;
        const pa = Math.sin(bp * Math.PI) * 0.85;
        ctx.fillStyle = p % 2 === 0 ? `rgba(251, 207, 232, ${pa.toFixed(3)})` : `rgba(255, 241, 242, ${pa.toFixed(3)})`;
        ctx.beginPath();
        safeEllipse(ctx, px, py, 2.6 * z, 1.5 * z, bp * 3.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }
}

// ============================================================================
// J. PASTURE ANIMAL BIOLOGICAL CUES (Unfed Thought Bubble, Gourmet Hearts, Ready Arc)
// ============================================================================

function drawTinyHeart(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  fill: string,
  stroke: string
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = Math.max(0.8, size * 0.18);
  ctx.beginPath();
  ctx.moveTo(0, size * 0.42);
  safeQuadCurveTo(ctx, -size * 0.85, -size * 0.12, -size * 0.45, -size * 0.52);
  safeQuadCurveTo(ctx, -size * 0.1, -size * 0.82, 0, -size * 0.28);
  safeQuadCurveTo(ctx, size * 0.1, -size * 0.82, size * 0.45, -size * 0.52);
  safeQuadCurveTo(ctx, size * 0.85, -size * 0.12, 0, size * 0.42);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawPastureBiologicalCues(
  self: IsometricRenderer,
  sim: ParkSimulation,
  cam: Camera,
  viewW: number,
  viewH: number,
  now: number
): void {
  const buildings = sim.state?.buildings ?? [];
  if (buildings.length === 0) return;

  const ctx = self.ctx;
  const z = cam.zoom;
  const tSec = now * 0.001;

  for (let i = 0; i < buildings.length; i++) {
    const b = buildings[i];
    if (now < b.constructEndsAt || b.awaitingUnveil || !b.pastureAnimalId) continue;
    const item = getCatalogItem(b.itemId);
    if (!item?.isAnimalPasturePlot) continue;

    const fp =
      typeof sim.getBuildingFootprint === 'function'
        ? sim.getBuildingFootprint(item, b.rotation)
        : { bw: item.width, bh: item.height };
    const elev = getElevAt(sim, b.gx, b.gy);
    const centerPt = gridToScreen(
      b.gx + fp.bw * 0.5,
      b.gy + fp.bh * 0.5,
      cam,
      viewW,
      viewH,
      elev * ELEV_PX
    );
    if (!isOnScreen(centerPt.sx, centerPt.sy, viewW, viewH, 100)) continue;

    const isRipe = Boolean(b.pastureReadyAt && now >= b.pastureReadyAt);
    const isGrowing = Boolean(b.pastureReadyAt && now < b.pastureReadyAt);

    if (isRipe) {
      // Warm golden shimmer arc around ready pasture
      const rx = (fp.bw + fp.bh) * 0.25 * TILE_W * 0.44 * z;
      const ry = (fp.bw + fp.bh) * 0.25 * TILE_H * 0.44 * z;
      const pulse = self.reducedMotion ? 0.65 : 0.48 + Math.sin(tSec * 3.8 + b.gx) * 0.24;
      ctx.save();
      ctx.strokeStyle = `rgba(253, 224, 71, ${pulse.toFixed(3)})`;
      ctx.lineWidth = Math.max(1.6, 2.4 * z);
      ctx.beginPath();
      safeEllipse(ctx, centerPt.sx, centerPt.sy, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();

      if (!self.reducedMotion) {
        const ang = tSec * 1.4 + b.gx * 1.1;
        drawFourPointSparkle(
          ctx,
          centerPt.sx + Math.cos(ang) * rx,
          centerPt.sy + Math.sin(ang) * ry,
          Math.max(2.6, 3.8 * z),
          '#fef08a'
        );
        drawFourPointSparkle(
          ctx,
          centerPt.sx - Math.cos(ang) * rx,
          centerPt.sy - Math.sin(ang) * ry,
          Math.max(2.2, 3.0 * z),
          '#fffef2'
        );
      }
      ctx.restore();
    } else if (isGrowing && b.pastureGourmetBoost) {
      // Bobbing tiny golden heart + sparkle accents above gourmet-fed animals
      const abovePt = gridToScreen(
        b.gx + fp.bw * 0.5,
        b.gy + fp.bh * 0.5,
        cam,
        viewW,
        viewH,
        elev * ELEV_PX + 34
      );
      ctx.save();
      for (let h = 0; h < 2; h++) {
        const hp = self.reducedMotion ? 0.5 : (tSec * 0.58 + h * 0.5 + b.gx * 0.23) % 1;
        const hx = abovePt.sx + (h === 0 ? -12 : 12) * z + Math.sin(hp * 5.0 + h) * 3 * z;
        const hy = abovePt.sy - hp * 16 * z;
        const ha = self.reducedMotion ? 0.9 : Math.sin(hp * Math.PI);
        if (ha <= 0.1) continue;
        ctx.globalAlpha = ha;
        drawTinyHeart(ctx, hx, hy, Math.max(4.5, 5.8 * z), '#fbbf24', '#92400e');
        if (h === 0) {
          drawFourPointSparkle(ctx, hx + 8 * z, hy - 3 * z, Math.max(2.2, 3.0 * z), '#fef08a');
        }
      }
      ctx.restore();
    } else if (isGrowing && !b.pastureFedBoost && z >= 0.72) {
      // Soft mini hay/clover thought bubble above unfed grazing pasture (offset right of center timer)
      const thoughtPt = gridToScreen(
        b.gx + fp.bw * 0.62,
        b.gy + fp.bh * 0.44,
        cam,
        viewW,
        viewH,
        elev * ELEV_PX + 30
      );
      const bob = self.reducedMotion ? 0 : Math.sin(tSec * 3.0 + b.gx * 1.4) * 2.0 * z;
      const bx = thoughtPt.sx + 18 * z;
      const by = thoughtPt.sy - 8 * z + bob;
      const br = Math.max(9.5, 11 * z);

      ctx.save();
      // 2 tiny trailing thought cloud dots
      ctx.fillStyle = 'rgba(255, 253, 245, 0.92)';
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = Math.max(0.9, 1.1 * z);
      ctx.beginPath();
      ctx.arc(bx - br * 0.72, by + br * 0.95, 2.2 * z, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(bx - br * 0.42, by + br * 0.65, 3.2 * z, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Soft cream thought cloud
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Tiny painted golden hay & green clover tuft inside bubble
      ctx.strokeStyle = '#ca8a04';
      ctx.lineWidth = Math.max(1.3, 1.6 * z);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(bx - 4 * z, by + 3.5 * z);
      ctx.lineTo(bx - 1.5 * z, by - 4 * z);
      ctx.moveTo(bx, by + 4 * z);
      ctx.lineTo(bx + 1.5 * z, by - 4.2 * z);
      ctx.moveTo(bx + 3.5 * z, by + 3.2 * z);
      ctx.lineTo(bx + 4.5 * z, by - 2.5 * z);
      ctx.stroke();

      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.arc(bx - 2.2 * z, by + 1.8 * z, 2.1 * z, 0, Math.PI * 2);
      ctx.arc(bx + 2.0 * z, by + 1.8 * z, 2.1 * z, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
}

// ============================================================================
// K. GROW A GARDEN MUTATIONS, PLACED GEAR & LOTUS LAKE / CORNISH SEA PROPS
// ============================================================================

const LOTUS_LAKE_PROP_SPOTS: ReadonlyArray<readonly [number, number]> = [
  [76.4, 18.5],
  [83.2, 22.0],
  [76.2, 38.5],
  [83.8, 43.0],
  [77.8, 51.0],
  [82.4, 54.0],
];

const CRAB_POT_SEA_SPOTS: ReadonlyArray<readonly [number, number]> = [
  [31.5, 78.5],
  [32.5, 81.2],
  [39.5, 78.5],
  [40.5, 81.2],
  [44.5, 79.4],
  [27.5, 79.6],
];

function drawGrowGardenAndMarineWorldProps(
  self: IsometricRenderer,
  sim: ParkSimulation,
  cam: Camera,
  viewW: number,
  viewH: number,
  now: number,
  isNight: boolean
): void {
  const ctx = self.ctx;
  const z = cam.zoom;
  const tSec = now * 0.001;
  const unlockedSet = new Set(sim.state.unlockedZones ?? []);
  const sandbox = Boolean(sim.state.sandboxMode || sim.isHeadmasterPreview);

  // 1. On-plot Grow a Garden Mutation Auras, Lightning Sparks & Giant Weight Badges
  const buildings = sim.state?.buildings ?? [];
  for (let i = 0; i < buildings.length; i++) {
    const b = buildings[i];
    if (!b.cropId) continue;
    const variant = b.cropVariant ?? 'normal';
    const muts = b.cropMutations ?? [];
    const baseKg = getCropBaseWeightKg(b.cropId);
    const weightKg = b.cropWeightKg ?? baseKg;
    const rank = classifyCropSizeRank(weightKg, baseKg);
    if (variant === 'normal' && muts.length === 0 && rank === 'normal' && !b.cropFavoriteLock) continue;

    const item = getCatalogItem(b.itemId);
    if (!item?.isFarmlandPlot) continue;
    const elev = sim.grid[b.gy]?.[b.gx]?.elevation ?? 0;
    const pt = gridToScreen(b.gx + item.width * 0.5, b.gy + item.height * 0.5, cam, viewW, viewH, elev * ELEV_PX);
    if (pt.sx < -90 || pt.sx > viewW + 90 || pt.sy < -90 || pt.sy > viewH + 90) continue;

    ctx.save();
    const glowColor =
      variant === 'rainbow'
        ? `hsla(${Math.round((tSec * 90 + i * 37) % 360)}, 92%, 66%, 0.42)`
        : variant === 'golden'
          ? 'rgba(250, 204, 21, 0.44)'
          : muts.includes('celestial')
            ? 'rgba(232, 121, 249, 0.42)'
            : muts.includes('shocked')
              ? 'rgba(251, 191, 36, 0.40)'
              : muts.includes('frozen')
                ? 'rgba(125, 211, 252, 0.42)'
                : muts.includes('moonlit')
                  ? 'rgba(192, 132, 252, 0.38)'
                  : muts.includes('seamist')
                    ? 'rgba(45, 212, 191, 0.34)'
                    : 'rgba(186, 230, 253, 0.28)';

    const rScale = rank === 'titanic' ? 1.38 : rank === 'giant' ? 1.2 : 1.0;
    safeRadialGlow(self, ctx, pt.sx, pt.sy - 8 * z, 28 * z * rScale, glowColor);

    // Crackling lightning bolt cue for Shocked crops
    if (muts.includes('shocked') && !self.reducedMotion && ((Math.floor(tSec * 5) + i) % 3 === 0)) {
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = Math.max(1.3, 1.8 * z);
      ctx.beginPath();
      ctx.moveTo(pt.sx - 6 * z, pt.sy - 28 * z);
      ctx.lineTo(pt.sx + 2 * z, pt.sy - 18 * z);
      ctx.lineTo(pt.sx - 3 * z, pt.sy - 14 * z);
      ctx.lineTo(pt.sx + 5 * z, pt.sy - 5 * z);
      ctx.stroke();
    }

    // Crisp micro-tag for Giant/Mutated/Locked crops at readable zoom
    if (z >= 0.56) {
      const parts: string[] = [];
      if (b.cropFavoriteLock) parts.push('KHÓA');
      if (variant !== 'normal') parts.push(CROP_VARIANT_META[variant].labelVi);
      else if (muts.length > 0) parts.push(CROP_ENV_MUTATION_META[muts[0]].labelVi);
      if (rank === 'giant' || rank === 'titanic') parts.push(`${weightKg.toFixed(1)}kg`);
      if (parts.length > 0) {
        const tag = parts.slice(0, 2).join(' · ');
        ctx.font = `700 ${Math.max(9, Math.round(9.5 * z))}px ${FONT_FAMILY}`;
        const tw = ctx.measureText(tag).width + 10 * z;
        const th = 14 * z;
        const ty = pt.sy - 26 * z;
        ctx.fillStyle = variant === 'rainbow' ? 'rgba(88, 28, 135, 0.86)' : 'rgba(28, 22, 16, 0.82)';
        ctx.strokeStyle = variant !== 'normal' ? CROP_VARIANT_META[variant].color : '#fde68a';
        ctx.lineWidth = Math.max(1, 1.2 * z);
        ctx.beginPath();
        safeRoundRect(ctx, pt.sx - tw * 0.5, ty - th * 0.5, tw, th, 6 * z);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fef9c3';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(tag, pt.sx, ty + 0.5);
      }
    }
    ctx.restore();
  }

  // 2. Placed Garden Gear (Sprinklers, Lightning Rods, Star Callers)
  const placedGear = sim.state.growGarden?.placedGear ?? [];
  for (let i = 0; i < placedGear.length; i++) {
    const g = placedGear[i];
    if (g.expiresAt <= now || g.chargesLeft <= 0) continue;
    const elev = sim.grid[g.gy]?.[g.gx]?.elevation ?? 0;
    const pt = gridToScreen(g.gx + 0.5, g.gy + 0.5, cam, viewW, viewH, elev * ELEV_PX);
    if (pt.sx < -90 || pt.sx > viewW + 90 || pt.sy < -90 || pt.sy > viewH + 90) continue;

    const spKey =
      g.kind === 'lightning_rod'
        ? 'prop_lightning_rod'
        : g.kind === 'star_caller'
          ? 'ui_icon_crop_starfall_blossom'
          : 'prop_sprinkler_magic';
    const sp = safeGetSprite(self, spKey);
    ctx.save();
    if (g.kind.startsWith('sprinkler_')) {
      const pulse = self.reducedMotion ? 1 : 0.86 + Math.sin(tSec * 4.5 + i) * 0.14;
      safeRadialGlow(self, ctx, pt.sx, pt.sy - 6 * z, 36 * z * pulse, 'rgba(56, 189, 248, 0.24)');
    } else if (g.kind === 'lightning_rod') {
      safeRadialGlow(self, ctx, pt.sx, pt.sy - 14 * z, 28 * z, 'rgba(250, 204, 21, 0.28)');
    } else {
      safeRadialGlow(self, ctx, pt.sx, pt.sy - 12 * z, 30 * z, 'rgba(216, 180, 254, 0.34)');
    }
    if (sp && sp.width > 0 && sp.height > 0) {
      const dh = 46 * z;
      const dw = dh * (sp.width / sp.height);
      ctx.drawImage(sp, pt.sx - dw * 0.5, pt.sy - dh + 6 * z, dw, dh);
    }
    ctx.restore();
  }

  // 3. Scenic Blooming Lotus Clusters floating on Hồ Sen Ngọc (`ho_sen_ngoc`)
  if (sandbox || unlockedSet.has('ho_sen_ngoc')) {
    const lotusSp = safeGetSprite(self, 'prop_lotus_lily_cluster');
    if (lotusSp && lotusSp.width > 0) {
      for (let i = 0; i < LOTUS_LAKE_PROP_SPOTS.length; i++) {
        const [gx, gy] = LOTUS_LAKE_PROP_SPOTS[i];
        const pt = gridToScreen(gx, gy, cam, viewW, viewH, 0);
        if (pt.sx < -60 || pt.sx > viewW + 60 || pt.sy < -60 || pt.sy > viewH + 60) continue;
        const bob = self.reducedMotion ? 0 : Math.sin(tSec * 1.9 + i * 1.4) * 1.8 * z;
        const dw = 36 * z;
        const dh = dw * (lotusSp.height / lotusSp.width);
        ctx.drawImage(lotusSp, pt.sx - dw * 0.5, pt.sy - dh * 0.5 + bob, dw, dh);
      }
    }
  }

  // 4. Cornish Sea Floating Crab Pots & Beachcombing Seashell Clusters (`vinh_bien_cornish`)
  if (sandbox || unlockedSet.has('vinh_bien_cornish')) {
    const buoySp = safeGetSprite(self, 'prop_crab_pot_buoy');
    const pots = ensureCrabPots(sim);
    if (buoySp && buoySp.width > 0) {
      for (let i = 0; i < Math.min(pots.length, CRAB_POT_SEA_SPOTS.length); i++) {
        const pot = pots[i];
        if (!pot.baitId && !sandbox) continue;
        const [gx, gy] = CRAB_POT_SEA_SPOTS[i];
        const pt = gridToScreen(gx, gy, cam, viewW, viewH, 0);
        if (pt.sx < -60 || pt.sx > viewW + 60 || pt.sy < -60 || pt.sy > viewH + 60) continue;
        const bob = self.reducedMotion ? 0 : Math.sin(tSec * 2.5 + i * 1.1) * 2.4 * z;
        const dw = 32 * z;
        const dh = dw * (buoySp.height / buoySp.width);
        if (pot.baitId && now >= pot.readyAtMs) {
          safeRadialGlow(self, ctx, pt.sx, pt.sy + bob, 22 * z, 'rgba(253, 224, 71, 0.48)');
        }
        ctx.drawImage(buoySp, pt.sx - dw * 0.5, pt.sy - dh * 0.6 + bob, dw, dh);
      }
    }

    const shellSp = safeGetSprite(self, 'prop_beach_seashell_cluster');
    const beachSpots = ensureBeachcombSpots(sim, now);
    if (shellSp && shellSp.width > 0) {
      for (let i = 0; i < beachSpots.length; i++) {
        const sp = beachSpots[i];
        if (sp.collected) continue;
        const pt = gridToScreen(sp.gx + 0.5, sp.gy + 0.5, cam, viewW, viewH, 0);
        if (pt.sx < -60 || pt.sx > viewW + 60 || pt.sy < -60 || pt.sy > viewH + 60) continue;
        const dw = 30 * z;
        const dh = dw * (shellSp.height / shellSp.width);
        if (!isNight) {
          safeRadialGlow(self, ctx, pt.sx, pt.sy, 18 * z, 'rgba(254, 240, 138, 0.36)');
        }
        ctx.drawImage(shellSp, pt.sx - dw * 0.5, pt.sy - dh * 0.65, dw, dh);
      }
    }
  }
}

// ============================================================================
// PUBLIC ENTRYPOINT
// ============================================================================

export function drawHayDayDiegeticWorldOverlay(
  self: IsometricRenderer,
  sim: ParkSimulation,
  cam: Camera,
  viewW: number,
  viewH: number,
  now: number,
  isNight: boolean,
  swipeState?: HayDaySwipeVisualState | null,
  isWebgl2Overlay = false
): void {
  if (!self?.ctx || !sim?.state) return;

  // F. Shared wet watered loam, cyan dew sheen, Soil Fertility Tier II-V pegs & WebGL2 Stage-1 shoots
  drawFarmlandSoilAndWaterVisuals(self, sim, cam, viewW, viewH, now, isWebgl2Overlay);

  // E1. Ripe crop sunlit diagonal shimmer across visible ready farmland plots
  drawRipeCropGoldenShimmer(self, sim, cam, viewW, viewH, now);

  // K. Grow a Garden mutations/gear + Lotus Lake lilies + Cornish Sea crab pots & beach shells
  drawGrowGardenAndMarineWorldProps(self, sim, cam, viewW, viewH, now, isNight);

  // J. Pasture animal biological cues (unfed thought bubble, gourmet hearts, ready shimmer arc)
  drawPastureBiologicalCues(self, sim, cam, viewW, viewH, now);

  // I. Living Apple Orchards (hanging red apples, drifting blossoms, withered revival sign + hotspot)
  drawLivingOrchards(self, sim, cam, viewW, viewH, now, isNight);

  // G. Active workshop queue-depth hearth ground glow & cauldron bubbles/steam
  drawWorkshopKineticsAndCauldrons(self, sim, cam, viewW, viewH, now, isNight);

  // D. Workshop Mastery Stars & Ready-Goods Rustic Display Table (active both home & visiting)
  drawWorkshopMasteryAndShelves(self, sim, cam, viewW, viewH, now, isNight);

  // A, B, C, H. Home-only diegetic courtyard props, walking visitors & River Ottery Cargo Boat Dock
  if (!sim.isVisitingNeighbor) {
    const anchor = resolveCourtyardAnchor(sim);
    drawRiverCargoBoatDock(self, sim, cam, viewW, viewH, now, isNight);
    drawRoadsideStandStall(self, sim, cam, viewW, viewH, now, isNight, anchor);
    drawDailyProphetMailbox(self, sim, cam, viewW, viewH, now, isNight, anchor);
    drawWalkingFarmVisitors(self, sim, cam, viewW, viewH, now, isNight, anchor);
  }

  // E2. Live curved sickle / water / seed / feed / pasture_harvest swipe trail & pointer tool on top
  if (swipeState?.active) {
    drawSwipeTrailAndTool(self, swipeState, viewW, viewH, now);
  }
}
