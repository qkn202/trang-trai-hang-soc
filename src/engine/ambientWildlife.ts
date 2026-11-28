import { FARM_CROPS, getCatalogItem } from '../data/catalog';
import type { ParkSimulation } from '../sim/simulation';
import { Camera, ELEV_PX, gridToScreen } from './isometric';

export interface AmbientOwlFlyby {
  startedAt: number;
  durationMs: number;
  startYRatio: number;
  endYRatio: number;
  fromLeft: boolean;
}

interface GridPoint {
  gx: number;
  gy: number;
}

interface ReedPoint {
  gx: number;
  gy: number;
  seed: number;
}

interface WildlifeSimCache {
  waterSamplePoints: GridPoint[] | null;
  waterSampleRev: number;
  lilyPadPoints: GridPoint[] | null;
  lilyPadRev: number;
  reedPoints: ReedPoint[] | null;
  reedRev: number;
}

let activeOwlFlyby: AmbientOwlFlyby | null = null;
const wildlifeCacheBySim = new WeakMap<ParkSimulation, WildlifeSimCache>();

function getSimWildlifeCache(sim: ParkSimulation): WildlifeSimCache {
  let cache = wildlifeCacheBySim.get(sim);
  if (!cache) {
    cache = {
      waterSamplePoints: null,
      waterSampleRev: -1,
      lilyPadPoints: null,
      lilyPadRev: -1,
      reedPoints: null,
      reedRev: -1,
    };
    wildlifeCacheBySim.set(sim, cache);
  }
  return cache;
}

// Pre-allocated zero-GC scratch arrays for Flower <-> Apiary commuting honeybees
const MAX_COMMUTER_ANCHORS = 12;
const apiaryScratch: GridPoint[] = Array.from({ length: MAX_COMMUTER_ANCHORS }, () => ({ gx: 0, gy: 0 }));
const flowerScratch: GridPoint[] = Array.from({ length: MAX_COMMUTER_ANCHORS }, () => ({ gx: 0, gy: 0 }));

function safeEllipse(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  rot = 0,
  start = 0,
  end = Math.PI * 2
): void {
  const srx = Math.max(0.4, rx);
  const sry = Math.max(0.4, ry);
  if (typeof ctx.ellipse === 'function') {
    ctx.ellipse(x, y, srx, sry, rot, start, end);
    return;
  }
  ctx.arc(x, y, (srx + sry) * 0.5, start, end);
}

function safeQuadTo(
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
  ctx.lineTo?.(x, y);
}

/**
 * Goi khi nguoi choi vua giao thanh cong Don Hang Cu hoac nhan thu ban be
 * de tha mot chu cu dua thu bay luot cheo bau troi thung lung.
 */
export function triggerAmbientOwlFlyby(nowMs = Date.now()): void {
  const fromLeft = Math.floor(nowMs / 100) % 2 === 0;
  activeOwlFlyby = {
    startedAt: nowMs,
    durationMs: 3600,
    startYRatio: 0.22 + (nowMs % 7) * 0.025,
    endYRatio: 0.14 + ((nowMs >> 3) % 6) * 0.025,
    fromLeft,
  };
}

export function getActiveAmbientOwlFlyby(nowMs = Date.now()): AmbientOwlFlyby | null {
  if (!activeOwlFlyby) return null;
  if (nowMs - activeOwlFlyby.startedAt > activeOwlFlyby.durationMs) {
    activeOwlFlyby = null;
    return null;
  }
  return activeOwlFlyby;
}

function isBridgeOrDockWaterTile(gx: number, gy: number): boolean {
  // Keep clear of Western Ottery Stream stone bridges (gy=22, gy=34) and cargo boat dock (gy=26..29)
  if (gx <= 6 && (Math.abs(gy - 22) <= 1 || Math.abs(gy - 34) <= 1 || (gy >= 26 && gy <= 29))) {
    return true;
  }
  return false;
}

/**
 * Scans from gx = 1 so the visible Lv.1 Western Ottery Stream (gx = 3..6) is rich with living fish,
 * ripples, lily pads, and reeds, then appends wider valley water tiles.
 */
export function getRiverSamplePoints(sim: ParkSimulation): GridPoint[] {
  const rev = sim.stateRevision ?? 0;
  const cache = getSimWildlifeCache(sim);
  if (cache.waterSamplePoints && cache.waterSampleRev === rev) {
    return cache.waterSamplePoints;
  }
  const pts: GridPoint[] = [];
  const grid = sim.grid;
  const rows = grid.length;

  // Priority pass 1: visible Lv.1 Western Ottery Stream (gx = 1..7, gy = 14..39)
  for (let gy = 14; gy < Math.min(rows - 2, 40); gy += 3) {
    const row = grid[gy];
    if (!row) continue;
    for (let gx = 1; gx <= Math.min(row.length - 2, 7); gx++) {
      const cell = row[gx];
      if (cell?.terrain === 'water' && cell.path === 'none' && !isBridgeOrDockWaterTile(gx, gy)) {
        pts.push({ gx: gx + 0.5, gy: gy + 0.5 });
        break;
      }
    }
    if (pts.length >= 10) break;
  }

  // Priority pass 2: remaining Ottery marsh & Highland lakes across gx = 1..gridW-2
  for (let gy = 4; gy < rows - 4 && pts.length < 20; gy += 4) {
    const row = grid[gy];
    if (!row) continue;
    for (let gx = 1; gx < row.length - 2 && pts.length < 20; gx += 4) {
      const cell = row[gx];
      if (cell?.terrain === 'water' && cell.path === 'none' && !isBridgeOrDockWaterTile(gx, gy)) {
        let dup = false;
        for (let k = 0; k < pts.length; k++) {
          if (Math.abs(pts[k].gx - (gx + 0.5)) < 1.5 && Math.abs(pts[k].gy - (gy + 0.5)) < 1.5) {
            dup = true;
            break;
          }
        }
        if (!dup) {
          pts.push({ gx: gx + 0.5, gy: gy + 0.5 });
        }
      }
    }
  }

  cache.waterSamplePoints = pts;
  cache.waterSampleRev = rev;
  return pts;
}

function getRiverLilyPadPoints(sim: ParkSimulation): GridPoint[] {
  const rev = sim.stateRevision ?? 0;
  const cache = getSimWildlifeCache(sim);
  if (cache.lilyPadPoints && cache.lilyPadRev === rev) {
    return cache.lilyPadPoints;
  }
  const pts: GridPoint[] = [];
  const grid = sim.grid;
  const rows = grid.length;
  // Pick 6 serene water pockets along Western Ottery Stream (clear of bridges & boat dock)
  const targetRows = [16, 19, 24, 31, 37, 41];
  for (let i = 0; i < targetRows.length; i++) {
    const gy = targetRows[i];
    if (gy < 1 || gy >= rows - 1) continue;
    const row = grid[gy];
    if (!row) continue;
    for (let gx = 1; gx <= Math.min(row.length - 2, 7); gx++) {
      const cell = row[gx];
      if (cell?.terrain === 'water' && cell.path === 'none' && !isBridgeOrDockWaterTile(gx, gy)) {
        pts.push({ gx: gx + 0.48 + (i % 2) * 0.22, gy: gy + 0.52 });
        break;
      }
    }
  }
  cache.lilyPadPoints = pts;
  cache.lilyPadRev = rev;
  return pts;
}

function getRiverBankReedPoints(sim: ParkSimulation): ReedPoint[] {
  const rev = sim.stateRevision ?? 0;
  const cache = getSimWildlifeCache(sim);
  if (cache.reedPoints && cache.reedRev === rev) {
    return cache.reedPoints;
  }
  const pts: ReedPoint[] = [];
  const grid = sim.grid;
  const rows = grid.length;
  for (let gy = 15; gy < Math.min(rows - 2, 42) && pts.length < 10; gy += 3) {
    if (Math.abs(gy - 22) <= 1 || Math.abs(gy - 34) <= 1 || (gy >= 26 && gy <= 29)) continue;
    const row = grid[gy];
    if (!row) continue;
    for (let gx = 1; gx <= Math.min(row.length - 2, 8); gx++) {
      const cell = row[gx];
      if (!cell || cell.terrain !== 'grass' || cell.path !== 'none' || cell.buildingUid) continue;
      const westWater = row[gx - 1]?.terrain === 'water';
      const eastWater = row[gx + 1]?.terrain === 'water';
      if (westWater || eastWater) {
        const edgeShift = westWater ? 0.24 : 0.76;
        pts.push({
          gx: gx + edgeShift,
          gy: gy + 0.5,
          seed: gx * 1.7 + gy * 0.9,
        });
        break;
      }
    }
  }
  cache.reedPoints = pts;
  cache.reedRev = rev;
  return pts;
}

const BUTTERFLY_PALETTE = ['#fde047', '#f9a8d4', '#93c5fd', '#fdba74', '#d8b4fe', '#fef08a'];

/**
 * Lop sinh vat tu nhien song dong 60fps (zero per-frame GC allocations):
 *  - Dam sen & hoa sung hong, lau say ven bo song Ottery va ca bac nhay khoi mat nuoc kem bot song
 *  - Dan ong mat bay noi giua Trai Ong / Vuon Tao va luong hoa/ruong dang no ro
 *  - Buom pastel bay luon quanh vuon hoa & ruong chin vao ban ngay
 *  - Dan chim 3 con luot cheo thung lung kem bong do theo ty le zoom
 *  - Cu dua thu bay ngang bau troi khi vua giao Don Hang Cu
 */
export function drawAmbientWildlifeOverlay(
  ctx: CanvasRenderingContext2D,
  sim: ParkSimulation,
  cam: Camera,
  viewW: number,
  viewH: number,
  nowMs: number,
  isNight: boolean,
  reducedMotion = false
): void {
  const weather = sim.getCurrentWeather(nowMs).kind;
  const isWinterMap =
    typeof sim.isWinterMainMapActive === 'function' && sim.isWinterMainMapActive();
  const isStormOrSnow = weather === 'storm' || weather === 'rain' || weather === 'snow';
  const tSec = nowMs * 0.001;
  const z = cam.zoom;

  // 1a. Painterly Lily Pads with Pink Water-Lily Blooms along Western Ottery Stream (calm non-winter)
  if (!isWinterMap) {
    const lilyPts = getRiverLilyPadPoints(sim);
    if (lilyPts.length > 0) {
      ctx.save();
      for (let i = 0; i < lilyPts.length; i++) {
        const lp = lilyPts[i];
        const sp = gridToScreen(lp.gx, lp.gy, cam, viewW, viewH, 0);
        if (sp.sx < -40 || sp.sx > viewW + 40 || sp.sy < -40 || sp.sy > viewH + 40) continue;
        const bob = reducedMotion ? 0 : Math.sin(tSec * 1.6 + i * 2.1) * 1.1 * z;
        const padRx = (6.8 + (i % 2) * 1.6) * z;
        const padRy = padRx * 0.5;
        const px = sp.sx;
        const py = sp.sy + bob;

        // Soft water shadow under pad
        ctx.fillStyle = isNight ? 'rgba(6, 28, 46, 0.36)' : 'rgba(10, 68, 78, 0.24)';
        ctx.beginPath();
        safeEllipse(ctx, px, py + 1.5 * z, padRx * 1.06, padRy * 1.04, 0, 0, Math.PI * 2);
        ctx.fill();

        // Primary notched emerald lily pad
        const notchAngle = 0.25 + (i % 3) * 1.8;
        ctx.fillStyle = isNight ? '#166534' : '#228b42';
        ctx.strokeStyle = isNight ? '#052e16' : '#14532d';
        ctx.lineWidth = Math.max(0.8, 1.1 * z);
        ctx.beginPath();
        ctx.moveTo(px, py);
        safeEllipse(ctx, px, py, padRx, padRy, 0, notchAngle + 0.35, notchAngle + Math.PI * 2 - 0.35);
        ctx.closePath?.();
        ctx.fill();
        ctx.stroke();

        // Companion smaller leaf pad beside it
        const subX = px + (i % 2 === 0 ? 7.8 : -7.8) * z;
        const subY = py + 3.1 * z;
        ctx.fillStyle = isNight ? '#15803d' : '#34a853';
        ctx.beginPath();
        safeEllipse(ctx, subX, subY, padRx * 0.62, padRy * 0.58, 0, 0, Math.PI * 2);
        ctx.fill();

        // Blush-pink water-lily bloom with golden center on every 2nd lily pad
        if (i % 2 === 0 && z >= 0.45) {
          const bloomR = 3.2 * z;
          ctx.fillStyle = isNight ? '#f472b6' : '#fbcfe8';
          ctx.beginPath();
          safeEllipse(ctx, px - bloomR * 0.55, py - 1.2 * z, bloomR * 0.65, bloomR * 0.38, -0.3, 0, Math.PI * 2);
          safeEllipse(ctx, px + bloomR * 0.55, py - 1.2 * z, bloomR * 0.65, bloomR * 0.38, 0.3, 0, Math.PI * 2);
          safeEllipse(ctx, px, py - 2.2 * z, bloomR * 0.52, bloomR * 0.58, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#fde047';
          ctx.beginPath();
          ctx.arc(px, py - 1.4 * z, Math.max(1.1, 1.35 * z), 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }
  }

  // 1b. Swaying Riverbank Cattail Reeds along Western Ottery Stream banks
  const reedPts = getRiverBankReedPoints(sim);
  if (reedPts.length > 0 && z >= 0.42) {
    ctx.save();
    ctx.lineCap = 'round';
    for (let i = 0; i < reedPts.length; i++) {
      const rp = reedPts[i];
      const sp = gridToScreen(rp.gx, rp.gy, cam, viewW, viewH, 0);
      if (sp.sx < -40 || sp.sx > viewW + 40 || sp.sy < -40 || sp.sy > viewH + 40) continue;
      const sway = reducedMotion ? 0 : Math.sin(tSec * 2.1 + rp.seed) * 2.6 * z;

      // 3 curved reed blades
      ctx.strokeStyle = isWinterMap
        ? isNight
          ? '#64748b'
          : '#94a3b8'
        : isNight
          ? '#166534'
          : '#3f7d20';
      ctx.lineWidth = Math.max(1.1, 1.5 * z);
      for (let b = -1; b <= 1; b++) {
        const bx = sp.sx + b * 3.1 * z;
        const h = (11.5 + (b === 0 ? 3.5 : 0)) * z;
        const lean = b * 2.8 * z + sway * (b === 0 ? 1.15 : 0.85);
        ctx.beginPath();
        ctx.moveTo(bx, sp.sy + 1 * z);
        safeQuadTo(ctx, bx + lean * 0.45, sp.sy - h * 0.55, bx + lean, sp.sy - h);
        ctx.stroke();
      }

      // 1-2 velvety brown cattail heads
      const headX = sp.sx + sway * 0.95;
      const headY = sp.sy - 11.2 * z;
      ctx.strokeStyle = isWinterMap ? '#78716c' : '#5c2d0c';
      ctx.lineWidth = Math.max(2.2, 3.1 * z);
      ctx.beginPath();
      ctx.moveTo(headX, headY + 2.5 * z);
      ctx.lineTo?.(headX + sway * 0.12, headY - 2.4 * z);
      ctx.stroke();
      if (isWinterMap) {
        ctx.fillStyle = '#f1f5f9';
        ctx.beginPath();
        ctx.arc(headX + sway * 0.12, headY - 2.4 * z, Math.max(1, 1.4 * z), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  // 1c. Leaping Silvery River Fish (parabolic jump + 3 splash droplets + expanding ripple rings)
  const riverPts = getRiverSamplePoints(sim);
  if (riverPts.length > 0) {
    ctx.save();
    const activeFishSlots = Math.min(3, riverPts.length);
    for (let i = 0; i < activeFishSlots; i++) {
      const rawPhase = tSec * 0.22 + i * 0.37;
      const cycle = rawPhase % 1;
      const pIdx = (Math.floor(rawPhase) * 3 + i * 2) % riverPts.length;
      const rp = riverPts[pIdx];
      const sp = gridToScreen(rp.gx, rp.gy, cam, viewW, viewH, 0);
      if (sp.sx < -45 || sp.sx > viewW + 45 || sp.sy < -45 || sp.sy > viewH + 45) continue;

      if (reducedMotion) {
        if (cycle < 0.7) {
          const rx = (5 + cycle * 11) * z;
          ctx.strokeStyle = isNight ? 'rgba(186, 230, 253, 0.24)' : 'rgba(255, 255, 255, 0.36)';
          ctx.lineWidth = Math.max(1, 1.2 * z);
          ctx.beginPath();
          safeEllipse(ctx, sp.sx, sp.sy, rx, rx * 0.48, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        continue;
      }

      const dir = i % 2 === 0 ? 1 : -1;
      const jumpSpanX = 16 * z * dir;
      const jumpPeakY = 15 * z;

      // Parabolic leaping silvery trout (cycle 0.00 -> 0.32)
      if (!isWinterMap && cycle >= 0.0 && cycle <= 0.32) {
        const u = cycle / 0.32; // 0..1
        const fx = sp.sx + (u - 0.5) * jumpSpanX;
        const fy = sp.sy - Math.sin(u * Math.PI) * jumpPeakY;
        const dvx = jumpSpanX;
        const dvy = -Math.cos(u * Math.PI) * Math.PI * jumpPeakY;
        const ang = Math.atan2(dvy, dvx);
        const bodyLen = 5.4 * z;
        const bodyH = 2.2 * z;

        ctx.save();
        ctx.translate(fx, fy);
        ctx.rotate?.(ang);
        // Silvery-teal dorsal body
        ctx.fillStyle = isNight ? '#bae6fd' : '#e2e8f0';
        ctx.strokeStyle = '#0f4c5c';
        ctx.lineWidth = Math.max(0.8, 1.0 * z);
        ctx.beginPath();
        safeEllipse(ctx, 0, 0, bodyLen, bodyH, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Tiny forked tail fin
        ctx.fillStyle = '#94a3b8';
        ctx.beginPath();
        ctx.moveTo(-bodyLen * 0.85, 0);
        ctx.lineTo?.(-bodyLen * 1.45, -bodyH * 0.95);
        ctx.lineTo?.(-bodyLen * 1.45, bodyH * 0.95);
        ctx.closePath?.();
        ctx.fill();
        // Bright silver belly gleam
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        safeEllipse(ctx, bodyLen * 0.15, -bodyH * 0.18, bodyLen * 0.48, bodyH * 0.32, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 3 sparkling splash droplets arcing out at water re-entry (cycle 0.28 -> 0.52)
      const landX = sp.sx + 0.5 * jumpSpanX;
      if (!isWinterMap && cycle >= 0.28 && cycle <= 0.52) {
        const su = (cycle - 0.28) / 0.24;
        const dropAlpha = (1 - su) * 0.88;
        ctx.fillStyle = `rgba(224, 242, 254, ${dropAlpha.toFixed(3)})`;
        for (let d = -1; d <= 1; d++) {
          const dx = landX + d * (4.5 + su * 7.5) * z;
          const dy = sp.sy - Math.sin(su * Math.PI) * (7.5 + (d === 0 ? 3.5 : 0)) * z;
          ctx.beginPath();
          ctx.arc(dx, dy, Math.max(1.1, (2.1 - su * 0.9) * z), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Dual expanding water ripple rings (cycle 0.26 -> 0.86)
      if (cycle >= 0.26 && cycle <= 0.86) {
        const prog = (cycle - 0.26) / 0.60;
        const rx = (3.8 + prog * 16.5) * z;
        const ry = rx * 0.48;
        const alpha = (1 - prog) * (isNight ? 0.32 : 0.48);
        ctx.strokeStyle = isNight
          ? `rgba(186, 230, 253, ${alpha.toFixed(3)})`
          : `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.lineWidth = Math.max(1, 1.35 * z);
        ctx.beginPath();
        safeEllipse(ctx, landX, sp.sy, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();

        if (prog > 0.22) {
          const prog2 = (prog - 0.22) / 0.78;
          const rx2 = (2.6 + prog2 * 11.5) * z;
          const alpha2 = (1 - prog2) * (isNight ? 0.22 : 0.34);
          ctx.strokeStyle = isNight
            ? `rgba(186, 230, 253, ${alpha2.toFixed(3)})`
            : `rgba(255, 255, 255, ${alpha2.toFixed(3)})`;
          ctx.beginPath();
          safeEllipse(ctx, landX, sp.sy, rx2, rx2 * 0.48, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    }
    ctx.restore();
  }

  // 2. Flower <-> Apiary Commuting Striped Golden Honeybees (zero-GC scratch pools)
  if (!isNight && !isStormOrSnow && !isWinterMap && !reducedMotion) {
    let apiaryCount = 0;
    let flowerCount = 0;
    const buildings = sim.state.buildings;
    for (let i = 0; i < buildings.length; i++) {
      const b = buildings[i];
      if (nowMs < b.constructEndsAt || b.awaitingUnveil) continue;
      if (
        (b.itemId === 'burrow_cider_apiary' || b.itemId === 'burrow_apple_orchard') &&
        apiaryCount < MAX_COMMUTER_ANCHORS
      ) {
        apiaryScratch[apiaryCount].gx = b.gx + 1.0;
        apiaryScratch[apiaryCount].gy = b.gy + 1.0;
        apiaryCount++;
      }
      const isFlowerGarden = b.itemId === 'burrow_flower_garden';
      const isBloomingPlot = Boolean(
        b.cropId &&
          (FARM_CROPS[b.cropId]?.isFlowerCrop || (b.cropReadyAt && nowMs >= b.cropReadyAt))
      );
      if ((isFlowerGarden || isBloomingPlot) && flowerCount < MAX_COMMUTER_ANCHORS) {
        flowerScratch[flowerCount].gx = b.gx + 1.0;
        flowerScratch[flowerCount].gy = b.gy + 1.0;
        flowerCount++;
      }
    }

    // If an apiary/orchard exists (or >=2 flower/crop plots exist), fly 4-6 commuting honeybees!
    const hasCommuteRoute = (apiaryCount > 0 && flowerCount > 0) || flowerCount >= 2;
    if (hasCommuteRoute) {
      const beeCount = apiaryCount > 0 ? 6 : 4;
      ctx.save();
      for (let bIdx = 0; bIdx < beeCount; bIdx++) {
        const src = apiaryCount > 0
          ? apiaryScratch[bIdx % apiaryCount]
          : flowerScratch[bIdx % flowerCount];
        const dst = apiaryCount > 0
          ? flowerScratch[bIdx % flowerCount]
          : flowerScratch[(bIdx + 1) % flowerCount];
        const speed = 0.28 + (bIdx % 3) * 0.06;
        const phase = tSec * speed + bIdx * 1.17;
        // Smooth out-and-back commute progress u in [0..1]
        const u = 0.5 - 0.5 * Math.cos(phase);
        const du = 0.5 * Math.sin(phase);
        const arcSide = bIdx % 2 === 0 ? 1 : -1;
        const dx = dst.gx - src.gx;
        const dy = dst.gy - src.gy;
        const ctrlGx = (src.gx + dst.gx) * 0.5 - dy * 0.24 * arcSide;
        const ctrlGy = (src.gy + dst.gy) * 0.5 + dx * 0.24 * arcSide;
        const inv = 1 - u;
        const gx = inv * inv * src.gx + 2 * inv * u * ctrlGx + u * u * dst.gx;
        const gy = inv * inv * src.gy + 2 * inv * u * ctrlGy + u * u * dst.gy;
        const liftPx = 18 + Math.sin(u * Math.PI) * 14 + Math.sin(tSec * 7.5 + bIdx * 1.9) * 3.2;
        const pt = gridToScreen(gx, gy, cam, viewW, viewH, liftPx);
        if (pt.sx < -30 || pt.sx > viewW + 30 || pt.sy < -30 || pt.sy > viewH + 30) continue;

        // Trailing tiny golden pollen motes
        const prevU = Math.max(0, Math.min(1, u - (du >= 0 ? 0.045 : -0.045)));
        const pInv = 1 - prevU;
        const pGx = pInv * pInv * src.gx + 2 * pInv * prevU * ctrlGx + prevU * prevU * dst.gx;
        const pGy = pInv * pInv * src.gy + 2 * pInv * prevU * ctrlGy + prevU * prevU * dst.gy;
        const trailPt = gridToScreen(pGx, pGy, cam, viewW, viewH, liftPx - 1.5);
        ctx.fillStyle = 'rgba(253, 224, 71, 0.72)';
        ctx.beginPath();
        ctx.arc(trailPt.sx, trailPt.sy, Math.max(1.0, 1.35 * z), 0, Math.PI * 2);
        ctx.fill();

        const beeScale = Math.max(0.7, Math.min(1.3, z));
        const wingFlutter = Math.sin(tSec * 36 + bIdx * 2.1) * 1.4 * beeScale;
        const bodyRx = 3.1 * beeScale;
        const bodyRy = 2.0 * beeScale;

        // Translucent fluttering wings
        ctx.fillStyle = 'rgba(255, 255, 255, 0.84)';
        ctx.beginPath();
        safeEllipse(ctx, pt.sx - 1.1 * beeScale, pt.sy - 2.3 * beeScale + wingFlutter * 0.4, 2.3 * beeScale, 1.3 * beeScale, -0.45, 0, Math.PI * 2);
        safeEllipse(ctx, pt.sx + 1.1 * beeScale, pt.sy - 2.3 * beeScale - wingFlutter * 0.4, 2.3 * beeScale, 1.3 * beeScale, 0.45, 0, Math.PI * 2);
        ctx.fill();

        // Striped golden abdomen
        ctx.fillStyle = '#facc15';
        ctx.strokeStyle = '#451a03';
        ctx.lineWidth = Math.max(0.8, 1.0 * beeScale);
        ctx.beginPath();
        safeEllipse(ctx, pt.sx, pt.sy, bodyRx, bodyRy, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Twin dark-brown honeybee stripes
        ctx.fillStyle = '#451a03';
        ctx.fillRect(pt.sx - 1.3 * beeScale, pt.sy - bodyRy * 0.85, 1.0 * beeScale, bodyRy * 1.7);
        ctx.fillRect(pt.sx + 0.5 * beeScale, pt.sy - bodyRy * 0.85, 1.0 * beeScale, bodyRy * 1.7);
      }
      ctx.restore();
    }
  }

  // 3. Pastel butterflies fluttering around flowers & ripe plots in calm non-winter daylight
  if (!isNight && !isStormOrSnow && !isWinterMap && !reducedMotion) {
    let drawnButterflies = 0;
    ctx.save();
    for (let i = 0; i < sim.state.buildings.length && drawnButterflies < 6; i++) {
      const b = sim.state.buildings[i];
      if (nowMs < b.constructEndsAt || b.awaitingUnveil) continue;
      const isFlower = b.itemId === 'burrow_flower_garden';
      const isRipeCrop = Boolean(b.cropId && b.cropReadyAt && nowMs >= b.cropReadyAt);
      if (!isFlower && !isRipeCrop) continue;
      const item = getCatalogItem(b.itemId);
      if (!item) continue;

      const elev = sim.grid[b.gy]?.[b.gx]?.elevation ?? 0;
      const orbitA = tSec * (1.15 + (drawnButterflies % 3) * 0.22) + b.gx * 1.7 + b.gy * 0.9;
      const gx = b.gx + 0.5 + Math.cos(orbitA) * 0.48;
      const gy = b.gy + 0.5 + Math.sin(orbitA * 1.3) * 0.42;
      const bobPx = 14 + Math.sin(orbitA * 2.4) * 5;
      const pt = gridToScreen(gx, gy, cam, viewW, viewH, elev * ELEV_PX + bobPx);
      if (pt.sx < -30 || pt.sx > viewW + 30 || pt.sy < -30 || pt.sy > viewH + 30) continue;

      const flap = Math.abs(Math.sin(tSec * 14 + drawnButterflies * 1.3));
      const wingW = (2.6 + flap * 3.1) * Math.max(0.65, z);
      const wingH = 3.2 * Math.max(0.65, z);
      const color = BUTTERFLY_PALETTE[drawnButterflies % BUTTERFLY_PALETTE.length];

      ctx.fillStyle = color;
      ctx.beginPath();
      safeEllipse(ctx, pt.sx - wingW * 0.55, pt.sy, wingW, wingH, -0.35, 0, Math.PI * 2);
      safeEllipse(ctx, pt.sx + wingW * 0.55, pt.sy, wingW, wingH, 0.35, 0, Math.PI * 2);
      ctx.fill();
      drawnButterflies++;
    }
    ctx.restore();
  }

  // 4. Gliding 3-bird storybook flock crossing the valley every ~22s with volumetric feather shading & soft ground shadows
  if (!isNight && !isStormOrSnow && !reducedMotion) {
    const flockPeriod = 22;
    const flockPhase = (tSec % flockPeriod) / 9.5;
    if (flockPhase >= 0 && flockPhase <= 1) {
      const baseX = -60 + flockPhase * (viewW + 120);
      const baseY = viewH * 0.2 + Math.sin(flockPhase * Math.PI * 1.4) * 28;
      const zScale = Math.max(0.55, Math.min(1.45, z));
      const shadowDx = 18 * zScale;
      const shadowDy = 48 * zScale;
      ctx.save();
      ctx.lineCap = 'round';
      for (let bIdx = 0; bIdx < 3; bIdx++) {
        const bx = baseX - bIdx * 22 * zScale;
        const by = baseY + (bIdx === 1 ? -11 : bIdx === 2 ? 12 : 0) * zScale;
        const flapY = Math.sin(tSec * 7.5 + bIdx * 1.1) * 4.2 * zScale;
        const wingExpand = 1 + Math.abs(Math.sin(tSec * 7.5 + bIdx * 1.1)) * 0.14;

        // Ground-projected zoom-scaled soft wingbeat shadow
        ctx.fillStyle = isWinterMap ? 'rgba(62, 92, 134, 0.13)' : 'rgba(42, 26, 14, 0.12)';
        ctx.beginPath();
        safeEllipse(
          ctx,
          bx + shadowDx,
          by + shadowDy,
          7.2 * zScale * wingExpand,
          2.9 * zScale,
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();

        // Soft volumetric painted bird wings (frost-ivory in winter, warm parchment-sparrow in summer)
        ctx.fillStyle = isWinterMap ? '#f4f8fc' : '#fbf2de';
        ctx.strokeStyle = 'rgba(107, 75, 50, 0.62)';
        ctx.lineWidth = Math.max(0.7, 0.85 * zScale);
        ctx.beginPath();
        ctx.moveTo(bx - 7.8 * zScale, by + flapY);
        safeQuadTo(ctx, bx - 3.6 * zScale, by - 4.2 * zScale, bx, by - 0.6 * zScale);
        safeQuadTo(ctx, bx + 3.6 * zScale, by - 4.2 * zScale, bx + 7.8 * zScale, by + flapY);
        safeQuadTo(ctx, bx + 3.2 * zScale, by - 1.2 * zScale, bx, by + 1.4 * zScale);
        safeQuadTo(ctx, bx - 3.2 * zScale, by - 1.2 * zScale, bx - 7.8 * zScale, by + flapY);
        ctx.closePath?.();
        ctx.fill();
        ctx.stroke();

        // Warm sculpted tiny body core + gentle sepia wing-tip accents
        ctx.fillStyle = isWinterMap ? '#d8e4f0' : '#c6986b';
        ctx.beginPath();
        safeEllipse(ctx, bx + 0.6 * zScale, by + 0.3 * zScale, 2.7 * zScale, 1.35 * zScale, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  // 5. Owl Post delivery flyby triggered on fulfilled Owl Orders (volumetric 2.5D storybook snowy owl)
  const flyby = getActiveAmbientOwlFlyby(nowMs);
  if (flyby) {
    const prog = Math.max(0, Math.min(1, (nowMs - flyby.startedAt) / flyby.durationMs));
    const sx = flyby.fromLeft
      ? -50 + prog * (viewW + 100)
      : viewW + 50 - prog * (viewW + 100);
    const sy =
      viewH * (flyby.startYRatio + (flyby.endYRatio - flyby.startYRatio) * prog) -
      Math.sin(prog * Math.PI) * 38;
    const flapNorm = reducedMotion ? -0.25 : Math.sin(nowMs * 0.018);
    const wingBeat = flapNorm * 7.2;

    ctx.save();
    // Soft ground-projected shadow gliding beneath the delivery owl
    ctx.fillStyle = isWinterMap ? 'rgba(62, 92, 134, 0.14)' : 'rgba(42, 60, 28, 0.14)';
    ctx.beginPath();
    safeEllipse(
      ctx,
      sx + (flyby.fromLeft ? 14 : -14),
      sy + 44,
      11.5 * (1 + Math.abs(flapNorm) * 0.14),
      4.4,
      0,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Subtle trailing golden stardust motes
    for (let s = 1; s <= 4; s++) {
      const dir = flyby.fromLeft ? -1 : 1;
      const spX = sx + dir * s * 14;
      const spY = sy + Math.sin(nowMs * 0.01 + s) * 4 + s * 1.6;
      const sa = Math.max(0, 0.68 - s * 0.14) * Math.sin(prog * Math.PI);
      ctx.fillStyle = `rgba(253, 224, 71, ${sa.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(spX, spY, 2.8 - s * 0.4, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.translate(sx, sy);
    if (!flyby.fromLeft) ctx.scale?.(-1, 1);
    ctx.lineCap = 'round';

    const makeBodyGrad = (
      x0: number,
      y0: number,
      x1: number,
      y1: number,
      c0: string,
      c1: string,
      fallback: string
    ): string | CanvasGradient => {
      if (typeof ctx.createLinearGradient !== 'function') return fallback;
      try {
        const g = ctx.createLinearGradient(x0, y0, x1, y1);
        g.addColorStop(0, c0);
        g.addColorStop(1, c1);
        return g;
      } catch {
        return fallback;
      }
    };

    // Subtle golden letter-envelope gleam beneath talons
    ctx.fillStyle = 'rgba(254, 240, 138, 0.34)';
    ctx.beginPath();
    ctx.arc(0, 6.8, 7.2, 0, Math.PI * 2);
    ctx.fill();

    // Carried parchment letter envelope with scarlet wax seal
    ctx.fillStyle = '#fcf4df';
    ctx.strokeStyle = 'rgba(107, 75, 50, 0.72)';
    ctx.lineWidth = 0.8;
    ctx.fillRect(-4.0, 4.5, 8.0, 5.0);
    ctx.beginPath();
    ctx.moveTo(-4.0, 4.5);
    ctx.lineTo?.(0, 7.2);
    ctx.lineTo?.(4.0, 4.5);
    ctx.stroke();
    ctx.fillStyle = '#c83e37';
    ctx.beginPath();
    ctx.arc(0, 7.0, 1.15, 0, Math.PI * 2);
    ctx.fill();

    // Back snowy wing (soft dove-parchment gradient + delicate sepia rim)
    ctx.fillStyle = makeBodyGrad(-2, -6, -15, 4, '#f5f1e8', '#cdd8e6', '#e4eaf2');
    ctx.strokeStyle = 'rgba(107, 75, 50, 0.62)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(-2, -1);
    safeQuadTo(ctx, -10, -7.5 + wingBeat * 0.55, -16, wingBeat * 0.85);
    safeQuadTo(ctx, -9, 3.2, -1.5, 2.2);
    ctx.closePath?.();
    ctx.fill();
    ctx.stroke();

    // Volumetric plump snowy-parchment body & rounded head
    ctx.fillStyle = makeBodyGrad(0, -5, 0, 6, '#ffffff', '#dde4ee', '#faf5e9');
    ctx.strokeStyle = 'rgba(107, 75, 50, 0.68)';
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    safeEllipse(ctx, 0, 0.8, 7.2, 4.8, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(5.4, -1.8, 3.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Front snowy wing with soft sepia wing-tip feather accents (#6b4b32)
    ctx.fillStyle = makeBodyGrad(2, -7, -11, 5, '#ffffff', '#e2e7f0', '#ffffff');
    ctx.strokeStyle = 'rgba(107, 75, 50, 0.70)';
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.moveTo(1.8, -0.2);
    safeQuadTo(ctx, -6, -9.5 + wingBeat * 0.65, -13.5, wingBeat + 1.2);
    safeQuadTo(ctx, -4.5, 4.6, 2.6, 2.5);
    ctx.closePath?.();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = 'rgba(107, 75, 50, 0.54)';
    ctx.lineWidth = 0.75;
    ctx.beginPath();
    ctx.moveTo(-8.5, wingBeat * 0.62 + 0.8);
    ctx.lineTo?.(-11.4, wingBeat * 0.82 + 1.4);
    ctx.moveTo(-5.4, wingBeat * 0.35 + 1.5);
    ctx.lineTo?.(-7.8, wingBeat * 0.5 + 2.1);
    ctx.stroke();

    // Warm amber eye & tiny golden-ochre beak
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(6.8, -2.2, 1.0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d97706';
    ctx.beginPath();
    ctx.moveTo(8.8, -1.8);
    ctx.lineTo?.(11.0, -1.0);
    ctx.lineTo?.(8.8, -0.3);
    ctx.closePath?.();
    ctx.fill();
    ctx.restore();
  }
}
