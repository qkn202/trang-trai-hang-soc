// Tách tự động từ src/engine/renderer.ts (P0 — tách god file theo domain).
// Pattern delegation: hàm nhận `self` để giữ nguyên state, không đổi hành vi.

import {
  FARM_CROPS,
  FARM_GOODS,
  formatDurationCountdownVi,
  getCatalogItem,
  PASTURE_ANIMALS,
} from '../data/catalog';
import { getZonePuzzleStarCost } from '../data/match3Levels';
import { getZoneById, GRID_SIZE, isWaterLikeTerrain, ZONES } from '../data/zones';
import { sampleCoasterTrainPositions } from '../sim/coaster';
import { getGardenHelpMetaVi, getPresetNoteMeta } from '../sim/neighborSocial';
import type { ParkSimulation } from '../sim/simulation';
import { getBuildingGates } from '../sim/zooAndBackstage';
import {
  CatalogItem,
  ConnectablePlotGroup,
  FarmCropId,
  HeatmapMode,
  HomeOwlLanternMark,
  NeighborGardenHelpKind,
  PastureAnimalId,
  PathType,
  PlacedBuilding,
  TerrainType,
  ValleyVillagerEntity,
  WeatherForecastSlot,
  ZoneDef,
} from '../types/game';
import {
  Camera,
  ELEV_PX,
  getCameraFocusGrid,
  gridToScreen,
  rotatedTileDiamondToScreen,
  rotateGridPoint,
  rotateGridRect,
  TILE_H,
  TILE_W,
} from './isometric';
import { SpriteRegistry } from './spriteLoader';
import { computeWaterShoreLoops, WaterLoop } from './waterOutlines';
import { JuiceFX } from './juiceFx';
import {
  InWorldTimerBadgeInfo,
  InWorldTimerKind,
  JuiceEventKind,
  LockedSceneryProp,
  MAX_WEATHER_PARTICLES,
  ScreenHotspot,
  TERRAIN_PALETTE,
  TopologicalDrawCmd,
  buildLockedSceneryCatalog,
  computeVisibleRotatedTileWindow,
  computeWeatherParticleBudget,
  isTouchOrIOSDevice,
  resolveBuildingInWorldTimerInfo,
  rotTileToWorldTile,
} from "./rendererShared";
import {
  waterDrawAnimatedGroundOverlays,
  waterDrawOrganicWaterShorelines,
} from './renderWater';
import type { IsometricRenderer } from './renderer';

type VariedPathType = Exclude<PathType, 'none' | 'cobble' | 'wood_pier' | 'snow_brick' | 'queue_gold'>;
type CanvasPathPattern =
  | 'brick'
  | 'sakura'
  | 'stepping'
  | 'bamboo'
  | 'checker'
  | 'mosaic'
  | 'leaves'
  | 'pebble'
  | 'carpet'
  | 'hex'
  | 'rune'
  | 'candy'
  | 'ember'
  | 'shells'
  | 'lavender'
  | 'log_slices'
  | 'ice'
  | 'emerald';

interface CanvasPathStyle {
  pattern: CanvasPathPattern;
  fillDay: string;
  fillNight: string;
  curbDay: string;
  curbNight: string;
  darkDay: string;
  darkNight: string;
  lightDay: string;
  lightNight: string;
  accentDay?: string;
  accentNight?: string;
}

const CANVAS_VARIED_PATH_STYLES: Readonly<Record<VariedPathType, CanvasPathStyle>> = {
  terracotta_brick: {
    pattern: 'brick',
    fillDay: '#d46e42',
    fillNight: '#7d3e24',
    curbDay: '#7c341d',
    curbNight: '#471c0e',
    darkDay: 'rgba(116, 46, 22, 0.42)',
    darkNight: 'rgba(56, 20, 10, 0.48)',
    lightDay: 'rgba(246, 226, 196, 0.65)',
    lightNight: 'rgba(182, 162, 138, 0.34)',
  },
  sakura_flagstone: {
    pattern: 'sakura',
    fillDay: '#eadde3',
    fillNight: '#897d85',
    curbDay: '#8e7380',
    curbNight: '#4e3f48',
    darkDay: 'rgba(130, 106, 118, 0.34)',
    darkNight: 'rgba(58, 46, 54, 0.42)',
    lightDay: '#ff9ec0',
    lightNight: '#c97494',
    accentDay: '#ffd9e8',
    accentNight: '#a87d8f',
  },
  moss_stepping: {
    pattern: 'stepping',
    fillDay: '#539438',
    fillNight: '#2c5420',
    curbDay: '#356322',
    curbNight: '#1d3814',
    darkDay: '#8d8b7d',
    darkNight: '#535249',
    lightDay: '#d6d1bf',
    lightNight: '#848175',
  },
  golden_yellow_brick: {
    pattern: 'brick',
    fillDay: '#f0c438',
    fillNight: '#9a7a1e',
    curbDay: '#946212',
    curbNight: '#58390a',
    darkDay: 'rgba(138, 92, 16, 0.45)',
    darkNight: 'rgba(72, 46, 8, 0.50)',
    lightDay: 'rgba(255, 246, 178, 0.72)',
    lightNight: 'rgba(214, 186, 102, 0.32)',
  },
  blue_slate: {
    pattern: 'brick',
    fillDay: '#64829c',
    fillNight: '#3a4c5e',
    curbDay: '#2d3d4f',
    curbNight: '#1b2430',
    darkDay: 'rgba(28, 38, 52, 0.45)',
    darkNight: 'rgba(14, 20, 30, 0.54)',
    lightDay: 'rgba(182, 208, 228, 0.44)',
    lightNight: 'rgba(120, 146, 168, 0.24)',
  },
  bamboo_boardwalk: {
    pattern: 'bamboo',
    fillDay: '#b8b85c',
    fillNight: '#6d6e35',
    curbDay: '#595922',
    curbNight: '#333513',
    darkDay: '#5d5a22',
    darkNight: '#333112',
    lightDay: '#dde089',
    lightNight: '#8c8f4b',
  },
  marble_checker: {
    pattern: 'checker',
    fillDay: '#eceae3',
    fillNight: '#94928c',
    curbDay: '#807d76',
    curbNight: '#4a4844',
    darkDay: '#373e4d',
    darkNight: '#20242e',
    lightDay: '#faf9f5',
    lightNight: '#adaaa2',
  },
  sandstone_mosaic: {
    pattern: 'mosaic',
    fillDay: '#e2c184',
    fillNight: '#88724d',
    curbDay: '#876238',
    curbNight: '#4f3920',
    darkDay: '#ba6438',
    darkNight: '#703a20',
    lightDay: '#2da6a0',
    lightNight: '#1d6965',
  },
  autumn_leaf_trail: {
    pattern: 'leaves',
    fillDay: '#a47548',
    fillNight: '#614529',
    curbDay: '#614122',
    curbNight: '#382513',
    darkDay: '#d9381e',
    darkNight: '#8a2313',
    lightDay: '#f59c24',
    lightNight: '#9c6216',
    accentDay: '#f7cd36',
    accentNight: '#a38422',
  },
  river_pebble: {
    pattern: 'pebble',
    fillDay: '#6c685d',
    fillNight: '#3f3d36',
    curbDay: '#4b473d',
    curbNight: '#292722',
    darkDay: '#849e8a',
    darkNight: '#506154',
    lightDay: '#dbd2c0',
    lightNight: '#878175',
    accentDay: '#7990a6',
    accentNight: '#495866',
  },
  red_carpet_royal: {
    pattern: 'carpet',
    fillDay: '#c41b29',
    fillNight: '#78121b',
    curbDay: '#facc15',
    curbNight: '#ca9b16',
    darkDay: '#8f111c',
    darkNight: '#520a10',
    lightDay: '#fde047',
    lightNight: '#d9b526',
  },
  hex_honeycomb: {
    pattern: 'hex',
    fillDay: '#eab849',
    fillNight: '#91702a',
    curbDay: '#7a5018',
    curbNight: '#472e0d',
    darkDay: '#754b1c',
    darkNight: '#42290e',
    lightDay: '#fce28b',
    lightNight: '#b09143',
  },
  amethyst_rune: {
    pattern: 'rune',
    fillDay: '#4a3269',
    fillNight: '#2d1d42',
    curbDay: '#27183b',
    curbNight: '#160d24',
    darkDay: '#2e1d45',
    darkNight: '#190f26',
    lightDay: '#df85ff',
    lightNight: '#e99bff',
    accentDay: '#f7d1ff',
    accentNight: '#f7d1ff',
  },
  pastel_candy: {
    pattern: 'candy',
    fillDay: '#faf3eb',
    fillNight: '#9e9790',
    curbDay: '#d9b4b0',
    curbNight: '#826b68',
    darkDay: '#faacc8',
    darkNight: '#a36f82',
    lightDay: '#a2ebd0',
    lightNight: '#669986',
    accentDay: '#fce89a',
    accentNight: '#a69862',
  },
  basalt_ember: {
    pattern: 'ember',
    fillDay: '#322f37',
    fillNight: '#1e1c22',
    curbDay: '#18161c',
    curbNight: '#0e0c11',
    darkDay: '#ff5210',
    darkNight: '#ff5a14',
    lightDay: '#ffd23f',
    lightNight: '#ffda54',
  },
  beach_shell_sand: {
    pattern: 'shells',
    fillDay: '#f5e4b8',
    fillNight: '#998e70',
    curbDay: '#c7ae77',
    curbNight: '#6e6041',
    darkDay: '#fcada0',
    darkNight: '#a36d65',
    lightDay: '#fffaf0',
    lightNight: '#b5b0a6',
    accentDay: '#9fdbe0',
    accentNight: '#628a8e',
  },
  lavender_cobble: {
    pattern: 'lavender',
    fillDay: '#cdc2db',
    fillNight: '#7b7485',
    curbDay: '#6e5a85',
    curbNight: '#3f334f',
    darkDay: '#8e7ba6',
    darkNight: '#544863',
    lightDay: '#ebe4f2',
    lightNight: '#9992a1',
    accentDay: '#924ee0',
    accentNight: '#7e48bd',
  },
  timber_log_slices: {
    pattern: 'log_slices',
    fillDay: '#544028',
    fillNight: '#312516',
    curbDay: '#3a2714',
    curbNight: '#21160b',
    darkDay: '#59371c',
    darkNight: '#362110',
    lightDay: '#deb274',
    lightNight: '#8a6d45',
    accentDay: '#9c6838',
    accentNight: '#5e3e20',
  },
  crystal_ice_tile: {
    pattern: 'ice',
    fillDay: '#a4e2fc',
    fillNight: '#6098b8',
    curbDay: '#4994c7',
    curbNight: '#2b5a80',
    darkDay: '#65b8e6',
    darkNight: '#3c7194',
    lightDay: '#ffffff',
    lightNight: '#dff5ff',
  },
  emerald_garden_tile: {
    pattern: 'emerald',
    fillDay: '#3da36b',
    fillNight: '#256341',
    curbDay: '#245935',
    curbNight: '#153620',
    darkDay: '#c5dec0',
    darkNight: '#768773',
    lightDay: '#ded066',
    lightNight: '#948940',
  },
};

export function terrainDrawSkyBackdrop(self: IsometricRenderer, 
    viewW: number,
    viewH: number,
    period: 'dawn' | 'day' | 'dusk' | 'night',
    weather: WeatherForecastSlot,
    yuleAurora = false
  ): void {
    const ctx = self.ctx;
    const isNightLike = period === 'night' || period === 'dusk';
    const isOvercast = weather.kind === 'rain' || weather.kind === 'storm';

    const sky = ctx.createLinearGradient(0, 0, 0, viewH);
    if (period === 'night') {
      sky.addColorStop(0, '#0b1030');
      sky.addColorStop(0.55, '#1a2350');
      sky.addColorStop(1, '#2b2350');
    } else if (period === 'dusk') {
      sky.addColorStop(0, '#3b2c66');
      sky.addColorStop(0.55, '#8a5570');
      sky.addColorStop(1, '#e0a071');
    } else if (isOvercast) {
      sky.addColorStop(0, weather.kind === 'storm' ? '#3d4f66' : '#587694');
      sky.addColorStop(0.58, weather.kind === 'storm' ? '#5c6f84' : '#85a2bc');
      sky.addColorStop(1, '#b8cad8');
    } else if (period === 'dawn') {
      sky.addColorStop(0, '#6fa3d4');
      sky.addColorStop(0.55, '#bcd0e4');
      sky.addColorStop(1, '#f6cfae');
    } else if (yuleAurora) {
      sky.addColorStop(0, '#3d9fe3');
      sky.addColorStop(0.52, '#a3daf8');
      sky.addColorStop(1, '#f0f8ff');
    } else {
      sky.addColorStop(0, '#62bae6');
      sky.addColorStop(0.52, '#a7def4');
      sky.addColorStop(1, '#e8f4e2');
    }
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, viewW, viewH);

    // Twinkling stars at night/dusk
    if (isNightLike && weather.kind !== 'storm') {
      ctx.fillStyle = 'rgba(255, 248, 210, 0.72)';
      for (let i = 0; i < 48; i++) {
        const sx = (i * 173) % viewW;
        const sy = (i * 67) % Math.max(120, viewH * 0.45);
        const tw = 1.2 + Math.sin(self.tick * 0.05 + i) * 0.65;
        ctx.fillRect(sx, sy, tw, tw);
      }

      // Magical Yule Aurora ribbons shimmering gently across the winter night sky
      if (yuleAurora) {
        const phase = self.reducedMotion ? 0.6 : self.tick * 0.014;
        const ribbons: ReadonlyArray<{
          yFrac: number;
          amp: number;
          colTop: string;
          colMid: string;
        }> = [
          {
            yFrac: 0.14,
            amp: 16,
            colTop: 'rgba(52, 211, 153, 0)',
            colMid: period === 'night' ? 'rgba(52, 211, 153, 0.20)' : 'rgba(52, 211, 153, 0.11)',
          },
          {
            yFrac: 0.21,
            amp: 20,
            colTop: 'rgba(56, 189, 248, 0)',
            colMid: period === 'night' ? 'rgba(56, 189, 248, 0.17)' : 'rgba(56, 189, 248, 0.10)',
          },
          {
            yFrac: 0.27,
            amp: 14,
            colTop: 'rgba(192, 132, 252, 0)',
            colMid: period === 'night' ? 'rgba(192, 132, 252, 0.13)' : 'rgba(251, 191, 36, 0.09)',
          },
        ];
        ctx.save();
        for (let r = 0; r < ribbons.length; r++) {
          const rb = ribbons[r];
          const baseY = viewH * rb.yFrac;
          const bandH = Math.max(42, viewH * 0.11);
          const grad = ctx.createLinearGradient(0, baseY - bandH * 0.5, 0, baseY + bandH * 0.65);
          grad.addColorStop(0, rb.colTop);
          grad.addColorStop(0.48, rb.colMid);
          grad.addColorStop(1, rb.colTop);
          ctx.fillStyle = grad;
          ctx.beginPath();
          const steps = 10;
          for (let s = 0; s <= steps; s++) {
            const x = (s / steps) * viewW;
            const wave = Math.sin(s * 0.72 + phase + r * 1.4) * rb.amp;
            const y = baseY - bandH * 0.42 + wave;
            if (s === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          for (let s = steps; s >= 0; s--) {
            const x = (s / steps) * viewW;
            const wave = Math.sin(s * 0.72 + phase + r * 1.4 + 0.45) * rb.amp;
            ctx.lineTo(x, baseY + bandH * 0.52 + wave);
          }
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }
    }

    // Sun or Crescent Moon on upper arc
    if (!isOvercast) {
      const orbX = viewW * (period === 'dawn' ? 0.2 : period === 'dusk' ? 0.8 : 0.76);
      const orbY = Math.max(58, viewH * 0.14);
      if (period === 'night') {
        self.drawRadialGlow(orbX, orbY, 54, 'rgba(254, 243, 199, 0.28)');
        ctx.save();
        ctx.fillStyle = '#fef3c7';
        ctx.beginPath();
        ctx.arc(orbX, orbY, 17, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#141b41';
        ctx.beginPath();
        ctx.arc(orbX + 6, orbY - 4, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else {
        self.drawRadialGlow(orbX, orbY, 76, 'rgba(254, 240, 138, 0.42)');
        ctx.fillStyle = '#fef9c3';
        ctx.beginPath();
        ctx.arc(orbX, orbY, 20, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Post-Rain 7-Band Storybook Rainbow Arc!
    if (weather.isRainbow && period !== 'night') {
      const bands = [
        'rgba(248, 113, 113, 0.24)',
        'rgba(251, 146, 60, 0.24)',
        'rgba(250, 204, 21, 0.24)',
        'rgba(74, 222, 128, 0.24)',
        'rgba(56, 189, 248, 0.24)',
        'rgba(129, 140, 248, 0.22)',
        'rgba(192, 132, 252, 0.22)',
      ];
      const rcx = viewW * 0.5;
      const rcy = viewH * 0.72;
      const baseR = Math.min(viewW, viewH) * 0.58;
      ctx.save();
      ctx.lineCap = 'round';
      bands.forEach((col, idx) => {
        ctx.strokeStyle = col;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(rcx, rcy, baseR - idx * 6.5, Math.PI * 1.12, Math.PI * 1.88);
        ctx.stroke();
      });
      ctx.restore();
    }

    // Parallax puffy storybook clouds drifting gently across sky
    ctx.save();
    for (const c of self.skyClouds) {
      if (!self.reducedMotion) {
        c.x = (c.x + c.speed) % 1.25;
      }
      const cx = (c.x - 0.12) * viewW;
      const cy = c.y * viewH;
      const s = c.scale;
      ctx.fillStyle = isNightLike
        ? `rgba(148, 163, 198, ${c.alpha * 0.25})`
        : isOvercast
          ? `rgba(203, 213, 225, ${c.alpha * 0.85})`
          : `rgba(255, 253, 246, ${c.alpha * 0.82})`;
      ctx.beginPath();
      ctx.arc(cx, cy, 24 * s, 0, Math.PI * 2);
      ctx.arc(cx + 20 * s, cy - 6 * s, 20 * s, 0, Math.PI * 2);
      ctx.arc(cx - 20 * s, cy - 3 * s, 18 * s, 0, Math.PI * 2);
      ctx.arc(cx + 36 * s, cy + 3 * s, 15 * s, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
}

export function terrainDrawFloatingIslandRim(self: IsometricRenderer, 
    sim: ParkSimulation,
    cam: Camera,
    viewW: number,
    viewH: number,
    isNightLike: boolean
  ): void {
    const ctx = self.ctx;
    const viewRot = cam.viewRot ?? 0;
    const hw = TILE_W * 0.5 * cam.zoom;
    const hh = TILE_H * 0.5 * cam.zoom;
    const rimDepth = 54 * cam.zoom;
    const isWinter =
      typeof sim.isWinterMainMapActive === 'function' && sim.isWinterMainMapActive();

    const toScreenRot = (rx: number, ry: number, zOff = 0) => {
      const wx = (rx - ry) * (TILE_W * 0.5);
      const wy = (rx + ry) * (TILE_H * 0.5);
      return {
        sx: viewW * 0.5 + (wx - cam.x) * cam.zoom,
        sy: viewH * 0.5 + (wy - zOff - cam.y) * cam.zoom,
      };
    };

    const pLeft = toScreenRot(0, GRID_SIZE, 0);
    const pBottom = toScreenRot(GRID_SIZE, GRID_SIZE, 0);
    const pRight = toScreenRot(GRID_SIZE, 0, 0);

    // Quick off-screen cull if zoomed deep into northern interior
    if (
      Math.min(pLeft.sy, pRight.sy) > viewH + rimDepth * 2 ||
      pBottom.sy < -rimDepth * 2 ||
      pRight.sx < -120 ||
      pLeft.sx > viewW + 120
    ) {
      return;
    }

    ctx.save();
    // 1. Soft floating island sky-shadow underneath the tapered rock base
    ctx.fillStyle = isNightLike ? 'rgba(6, 10, 26, 0.36)' : 'rgba(28, 52, 78, 0.18)';
    ctx.beginPath();
    ctx.moveTo(pLeft.sx + hw * 2, pLeft.sy + rimDepth * 0.75);
    ctx.lineTo(pBottom.sx, pBottom.sy + rimDepth * 1.48);
    ctx.lineTo(pRight.sx - hw * 2, pRight.sy + rimDepth * 0.75);
    ctx.quadraticCurveTo(pBottom.sx, pBottom.sy + rimDepth * 0.9, pLeft.sx + hw * 2, pLeft.sy + rimDepth * 0.75);
    ctx.fill();

    // 1b. Drifting mist bank under the island's rim. Visible mainly when the
    // camera zooms out enough to show the floating-island edge, so the valley
    // reads as a piece of land above the clouds instead of the map's corner.
    if (pBottom.sy < viewH + rimDepth) {
      const mistY = pBottom.sy + rimDepth * 1.15;
      const puffs = 4;
      for (let i = 0; i < puffs; i++) {
        const fx =
          (pLeft.sx + pRight.sx) / 2 +
          Math.cos((i / puffs) * Math.PI * 2 + 0.6) * (pRight.sx - pLeft.sx) * 0.32;
        const fy = mistY + Math.sin(i * 2.3 + 1.1) * rimDepth * 0.5;
        const fr = (90 + (i % 2) * 30) * cam.zoom;
        const g = ctx.createRadialGradient(fx, fy, 0, fx, fy, fr);
        g.addColorStop(0, isNightLike ? 'rgba(150, 160, 190, 0.22)' : 'rgba(255, 255, 255, 0.32)');
        g.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(fx, fy, fr, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 2. Left-Front Floating Cliff Skirt (ry = GRID_SIZE, rx0 = 0..GRID_SIZE-1)
    for (let rx0 = 0; rx0 < GRID_SIZE; rx0++) {
      const { gx, gy } = rotTileToWorldTile(rx0, GRID_SIZE - 1, viewRot);
      const cell = sim.grid[gy]?.[gx];
      const elev = cell?.elevation ?? 0;
      const p = rotatedTileDiamondToScreen(gx, gy, cam, viewW, viewH, elev * ELEV_PX);
      if (p.sx + hw < -60 || p.sx - hw > viewW + 60 || p.sy > viewH + rimDepth + 40) continue;

      const jag = ((rx0 * 19 + 7) % 5) * 3.2 * cam.zoom;
      const drop = rimDepth + elev * ELEV_PX * cam.zoom + jag;

      ctx.beginPath();
      ctx.moveTo(p.sx - hw, p.sy + hh);
      ctx.lineTo(p.sx, p.sy + hh * 2);
      ctx.lineTo(p.sx, p.sy + hh * 2 + drop);
      ctx.lineTo(p.sx - hw, p.sy + hh + drop * 0.92);
      ctx.closePath();
      ctx.fillStyle = isWinter
        ? isNightLike
          ? '#2c3952'
          : '#6c7e96'
        : isNightLike
          ? '#3b3345'
          : '#9c7a5b';
      ctx.fill();
      ctx.strokeStyle = isWinter ? 'rgba(15, 23, 42, 0.45)' : 'rgba(42, 26, 16, 0.42)';
      ctx.lineWidth = Math.max(0.8, 1.1 * cam.zoom);
      ctx.stroke();

      // Grassy / snowy / mossy overhang lip
      const lipCol =
        isWinter || cell?.terrain === 'snow'
          ? isNightLike
            ? '#a3bad4'
            : '#f8fbff'
          : isWaterLikeTerrain(cell?.terrain)
            ? '#38bdf8'
            : cell?.terrain === 'sand'
              ? '#e4c583'
              : isNightLike
                ? '#2e5d46'
                : '#65ad55';
      ctx.fillStyle = lipCol;
      ctx.beginPath();
      ctx.moveTo(p.sx - hw, p.sy + hh);
      ctx.lineTo(p.sx, p.sy + hh * 2);
      ctx.lineTo(p.sx, p.sy + hh * 2 + (isWinter ? 7.2 : 5.5) * cam.zoom);
      ctx.lineTo(p.sx - hw, p.sy + hh + (isWinter ? 7.2 : 5.5) * cam.zoom);
      ctx.closePath();
      ctx.fill();

      if (isWinter && cell?.terrain !== 'water' && rx0 % 2 === 0) {
        const ix = p.sx - hw * 0.46;
        const iy = p.sy + hh * 1.54 + 5.5 * cam.zoom;
        const iLen = (9 + (rx0 % 3) * 4) * cam.zoom;
        ctx.fillStyle = isNightLike ? 'rgba(186, 230, 253, 0.72)' : 'rgba(224, 242, 254, 0.94)';
        ctx.beginPath();
        ctx.moveTo(ix - 2.2 * cam.zoom, iy);
        ctx.lineTo(ix + 2.2 * cam.zoom, iy + 1.1 * cam.zoom);
        ctx.lineTo(ix, iy + iLen);
        ctx.closePath();
        ctx.fill();
      }
    }

    // 3. Right-Front Floating Cliff Skirt (rx = GRID_SIZE, ry0 = 0..GRID_SIZE-1)
    for (let ry0 = 0; ry0 < GRID_SIZE; ry0++) {
      const { gx, gy } = rotTileToWorldTile(GRID_SIZE - 1, ry0, viewRot);
      const cell = sim.grid[gy]?.[gx];
      const elev = cell?.elevation ?? 0;
      const p = rotatedTileDiamondToScreen(gx, gy, cam, viewW, viewH, elev * ELEV_PX);
      if (p.sx + hw < -60 || p.sx - hw > viewW + 60 || p.sy > viewH + rimDepth + 40) continue;

      const jag = ((ry0 * 23 + 11) % 5) * 3.2 * cam.zoom;
      const drop = rimDepth + elev * ELEV_PX * cam.zoom + jag;

      ctx.beginPath();
      ctx.moveTo(p.sx, p.sy + hh * 2);
      ctx.lineTo(p.sx + hw, p.sy + hh);
      ctx.lineTo(p.sx + hw, p.sy + hh + drop * 0.92);
      ctx.lineTo(p.sx, p.sy + hh * 2 + drop);
      ctx.closePath();
      ctx.fillStyle = isWinter
        ? isNightLike
          ? '#1e293d'
          : '#52637a'
        : isNightLike
          ? '#2a2434'
          : '#785c43';
      ctx.fill();
      ctx.strokeStyle = isWinter ? 'rgba(15, 23, 42, 0.48)' : 'rgba(42, 26, 16, 0.45)';
      ctx.lineWidth = Math.max(0.8, 1.1 * cam.zoom);
      ctx.stroke();

      const lipCol =
        isWinter || cell?.terrain === 'snow'
          ? isNightLike
            ? '#8aa2be'
            : '#e6f0fa'
          : isWaterLikeTerrain(cell?.terrain)
            ? '#0ea5e9'
            : cell?.terrain === 'sand'
              ? '#d4b16a'
              : isNightLike
                ? '#234937'
                : '#4f9342';
      ctx.fillStyle = lipCol;
      ctx.beginPath();
      ctx.moveTo(p.sx, p.sy + hh * 2);
      ctx.lineTo(p.sx + hw, p.sy + hh);
      ctx.lineTo(p.sx + hw, p.sy + hh + (isWinter ? 7.2 : 5.5) * cam.zoom);
      ctx.lineTo(p.sx, p.sy + hh * 2 + (isWinter ? 7.2 : 5.5) * cam.zoom);
      ctx.closePath();
      ctx.fill();

      if (isWinter && cell?.terrain !== 'water' && ry0 % 2 === 1) {
        const ix = p.sx + hw * 0.46;
        const iy = p.sy + hh * 1.54 + 5.5 * cam.zoom;
        const iLen = (8.5 + (ry0 % 3) * 3.8) * cam.zoom;
        ctx.fillStyle = isNightLike ? 'rgba(147, 197, 253, 0.68)' : 'rgba(207, 236, 252, 0.92)';
        ctx.beginPath();
        ctx.moveTo(ix - 2.1 * cam.zoom, iy + 1.0 * cam.zoom);
        ctx.lineTo(ix + 2.1 * cam.zoom, iy);
        ctx.lineTo(ix, iy + iLen);
        ctx.closePath();
        ctx.fill();
      }
    }
    ctx.restore();
}

export function terrainRenderGroundTilesLayer(self: IsometricRenderer, 
    sim: ParkSimulation,
    cam: Camera,
    viewW: number,
    viewH: number,
    isNightLike: boolean,
    showGridLines: boolean,
    unlockedSet: Set<string>,
    skipCull = false,
    forStaticCache = false
  ): void {
    const ctx = self.ctx;
    const viewRot = cam.viewRot ?? 0;
    const hw = TILE_W * 0.5 * cam.zoom;
    const hh = TILE_H * 0.5 * cam.zoom;
    const margin = Math.max(130, 280 * cam.zoom);
    const isWinter =
      typeof sim.isWinterMainMapActive === 'function' && sim.isWinterMainMapActive();

    terrainDrawFloatingIslandRim(self, sim, cam, viewW, viewH, isNightLike);

    const getRotNeighborElev = (rx0: number, ry0: number): number => {
      if (rx0 < 0 || ry0 < 0 || rx0 >= GRID_SIZE || ry0 >= GRID_SIZE) return 0;
      const { gx: ngx, gy: ngy } = rotTileToWorldTile(rx0, ry0, viewRot);
      return sim.grid[ngy]?.[ngx]?.elevation ?? 0;
    };

    const win = skipCull
      ? { sumMin: 0, sumMax: (GRID_SIZE - 1) * 2, diffMin: -GRID_SIZE, diffMax: GRID_SIZE }
      : computeVisibleRotatedTileWindow(cam, viewW, viewH, margin);
    const p = { sx: 0, sy: 0 };

    for (let sum = win.sumMin; sum <= win.sumMax; sum++) {
      const rxStart = skipCull
        ? Math.max(0, sum - (GRID_SIZE - 1))
        : Math.max(0, sum - (GRID_SIZE - 1), Math.floor((sum + win.diffMin) * 0.5) - 1);
      const rxEnd = skipCull
        ? Math.min(GRID_SIZE - 1, sum)
        : Math.min(GRID_SIZE - 1, sum, Math.ceil((sum + win.diffMax) * 0.5) + 1);
      for (let rx0 = rxStart; rx0 <= rxEnd; rx0++) {
        const ry0 = sum - rx0;
        const { gx, gy } = rotTileToWorldTile(rx0, ry0, viewRot);
        const cell = sim.grid[gy][gx];
        const zOff = cell.elevation * ELEV_PX;
        p.sx = viewW * 0.5 + ((rx0 - ry0) * (TILE_W * 0.5) - cam.x) * cam.zoom;
        p.sy = viewH * 0.5 + (sum * (TILE_H * 0.5) - zOff - cam.y) * cam.zoom;
        if (
          !skipCull &&
          (p.sx < -margin || p.sx > viewW + margin || p.sy < -margin || p.sy > viewH + margin)
        ) {
          continue;
        }

        const unlocked = sim.state.sandboxMode || unlockedSet.has(cell.zoneId);
        const pal = TERRAIN_PALETTE[cell.terrain];

        // 2a. 3D Isometric Rock Cliff Walls if elevated above screen-front neighbors!
        if (cell.elevation > 0) {
          const leftFrontElev = getRotNeighborElev(rx0, ry0 + 1);
          const rightFrontElev = getRotNeighborElev(rx0 + 1, ry0);
          if (cell.elevation > leftFrontElev) {
            const dropPx = (cell.elevation - leftFrontElev) * ELEV_PX * cam.zoom;
            ctx.beginPath();
            ctx.moveTo(p.sx - hw, p.sy + hh);
            ctx.lineTo(p.sx, p.sy + hh * 2);
            ctx.lineTo(p.sx, p.sy + hh * 2 + dropPx);
            ctx.lineTo(p.sx - hw, p.sy + hh + dropPx);
            ctx.closePath();
            ctx.fillStyle = isNightLike ? '#3b3746' : '#a39383';
            ctx.fill();
            ctx.strokeStyle = 'rgba(20, 16, 14, 0.55)';
            ctx.lineWidth = 1.1;
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(p.sx - hw, p.sy + hh + dropPx * 0.5);
            ctx.lineTo(p.sx, p.sy + hh * 2 + dropPx * 0.5);
            ctx.strokeStyle = 'rgba(255, 248, 230, 0.2)';
            ctx.stroke();
          }
          if (cell.elevation > rightFrontElev) {
            const dropPx = (cell.elevation - rightFrontElev) * ELEV_PX * cam.zoom;
            ctx.beginPath();
            ctx.moveTo(p.sx, p.sy + hh * 2);
            ctx.lineTo(p.sx + hw, p.sy + hh);
            ctx.lineTo(p.sx + hw, p.sy + hh + dropPx);
            ctx.lineTo(p.sx, p.sy + hh * 2 + dropPx);
            ctx.closePath();
            ctx.fillStyle = isNightLike ? '#292533' : '#7d6f61';
            ctx.fill();
            ctx.strokeStyle = 'rgba(20, 16, 14, 0.55)';
            ctx.lineWidth = 1.1;
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(p.sx, p.sy + hh * 2 + dropPx * 0.5);
            ctx.lineTo(p.sx + hw, p.sy + hh + dropPx * 0.5);
            ctx.strokeStyle = 'rgba(15, 12, 10, 0.35)';
            ctx.stroke();
          }
        }

        // 2b. Top Diamond Surface (expanded 0.9px so adjacent sunlit meadow / winter snow tiles fuse seamlessly without grid seams!)
        const shw = hw + 0.9;
        const shh = hh + 0.7;
        ctx.beginPath();
        ctx.moveTo(p.sx, p.sy - 0.7);
        ctx.lineTo(p.sx + shw, p.sy + hh);
        ctx.lineTo(p.sx, p.sy + hh + shh);
        ctx.lineTo(p.sx - shw, p.sy + hh);
        ctx.closePath();

        if (isWinter && (cell.terrain === 'grass' || cell.terrain === 'forest')) {
          ctx.fillStyle = unlocked
            ? isNightLike
              ? '#b0c6e2'
              : '#eaf3fc'
            : isNightLike
              ? '#97b0d0'
              : '#dce8f6';
        } else if (isWinter && cell.terrain === 'water') {
          ctx.fillStyle = isNightLike ? '#0c3f63' : '#1f83a8';
        } else if (cell.terrain === 'sea') {
          ctx.fillStyle = isNightLike ? '#092e4d' : isWinter ? '#12648f' : '#1089b8';
        } else if (cell.terrain === 'sand') {
          ctx.fillStyle = isNightLike ? '#736451' : '#ebd297';
        } else {
          ctx.fillStyle = isNightLike ? pal.night : pal.day;
        }
        ctx.fill();

        // Warm sunlit sandy beach dune shimmer & wet-sand tide border
        if (cell.terrain === 'sand' && !cell.buildingUid && cell.path === 'none') {
          const sandRipple = Math.sin(gx * 0.25 + gy * 0.18) + Math.cos(gx * 0.14 - gy * 0.22);
          if (!isNightLike && sandRipple > 0.1) {
            ctx.fillStyle = `rgba(255, 248, 220, ${(Math.min(0.28, sandRipple * 0.14)).toFixed(3)})`;
            ctx.fill();
          }
          const nearSea =
            sim.grid[gy + 1]?.[gx]?.terrain === 'sea' ||
            sim.grid[gy - 1]?.[gx]?.terrain === 'sea' ||
            sim.grid[gy]?.[gx + 1]?.terrain === 'sea' ||
            sim.grid[gy]?.[gx - 1]?.terrain === 'sea';
          if (nearSea) {
            ctx.fillStyle = isNightLike ? 'rgba(42, 34, 24, 0.24)' : 'rgba(176, 134, 72, 0.24)';
            ctx.fill();
          }
        }

        // AAA 2.5D Seamless Sunlit Rolling Meadow OR Sculpted Winter Snowdrifts
        if (!cell.buildingUid && cell.path === 'none') {
          const hillMacro = Math.sin(gx * 0.14 + gy * 0.11) + Math.cos(gx * 0.09 - gy * 0.15);
          const meadowWave = Math.sin(gx * 0.26 + gy * 0.19) + Math.cos(gx * 0.17 - gy * 0.24);
          if ((cell.terrain === 'grass' || cell.terrain === 'forest') && isWinter) {
            if (!isNightLike) {
              if (hillMacro > 0.0) {
                const sunAmt = Math.min(0.56, hillMacro * (unlocked ? 0.34 : 0.22));
                ctx.fillStyle = `rgba(255, 253, 248, ${sunAmt.toFixed(3)})`;
                ctx.fill();
              } else if (hillMacro < -0.02) {
                const shadeAmt = Math.min(0.34, (-hillMacro - 0.02) * (unlocked ? 0.20 : 0.14));
                ctx.fillStyle = `rgba(162, 194, 232, ${shadeAmt.toFixed(3)})`;
                ctx.fill();
              }
              if (meadowWave > 0.24 && unlocked) {
                ctx.fillStyle = 'rgba(255, 252, 244, 0.34)';
                ctx.fill();
              }
            } else {
              if (hillMacro > 0.18) {
                ctx.fillStyle = 'rgba(186, 230, 253, 0.14)';
                ctx.fill();
              } else if (hillMacro < -0.18) {
                ctx.fillStyle = 'rgba(15, 23, 42, 0.20)';
                ctx.fill();
              }
            }
          } else if ((cell.terrain === 'grass' || cell.terrain === 'forest') && !isNightLike) {
            // Smooth low-frequency sunlit glade wash (gentle gradient across neighbor tiles — zero stepped mosaic!)
            if (hillMacro > 0.02) {
              const sunAmt = Math.min(0.26, (hillMacro - 0.02) * (unlocked ? 0.15 : 0.10));
              ctx.fillStyle = `rgba(218, 240, 88, ${sunAmt.toFixed(3)})`;
              ctx.fill();
            } else if (hillMacro < -0.04) {
              const shadeAmt = Math.min(0.20, (-hillMacro - 0.04) * (unlocked ? 0.11 : 0.08));
              ctx.fillStyle = `rgba(26, 86, 32, ${shadeAmt.toFixed(3)})`;
              ctx.fill();
            }
            if (meadowWave > 0.30 && unlocked) {
              ctx.fillStyle = 'rgba(238, 248, 136, 0.13)';
              ctx.fill();
            }
          } else if ((cell.terrain === 'grass' || cell.terrain === 'forest') && isNightLike) {
            if (hillMacro > 0.28) {
              ctx.fillStyle = 'rgba(74, 222, 180, 0.06)';
              ctx.fill();
            } else if (hillMacro < -0.28) {
              ctx.fillStyle = 'rgba(6, 18, 24, 0.15)';
              ctx.fill();
            }
          } else if (cell.terrain === 'stone') {
            // Hogsmeade Stone Plaza: warm bevelled cobblestone slabs (with soft snow-dusted rims in winter!)
            const stTone = (gx + gy) % 2 === 0
              ? (isNightLike ? '#6c6372' : '#ead7b7')
              : (isNightLike ? '#5d5564' : '#d8c19d');
            ctx.fillStyle = isNightLike ? '#3b3442' : '#967856';
            ctx.beginPath();
            ctx.ellipse(p.sx - 4.5 * cam.zoom, p.sy + hh + 1.1 * cam.zoom, 5.2 * cam.zoom, 2.7 * cam.zoom, 0, 0, Math.PI * 2);
            ctx.ellipse(p.sx + 4.8 * cam.zoom, p.sy + hh - 0.5 * cam.zoom, 4.8 * cam.zoom, 2.5 * cam.zoom, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = stTone;
            ctx.beginPath();
            ctx.ellipse(p.sx - 4.5 * cam.zoom, p.sy + hh, 5.2 * cam.zoom, 2.7 * cam.zoom, 0, 0, Math.PI * 2);
            ctx.ellipse(p.sx + 4.8 * cam.zoom, p.sy + hh - 1.5 * cam.zoom, 4.8 * cam.zoom, 2.5 * cam.zoom, 0, 0, Math.PI * 2);
            ctx.fill();
            if (isWinter && (gx + gy) % 3 === 0) {
              ctx.fillStyle = isNightLike ? 'rgba(203, 213, 225, 0.65)' : 'rgba(255, 255, 255, 0.88)';
              ctx.beginPath();
              ctx.ellipse(p.sx - 5.2 * cam.zoom, p.sy + hh - 1.2 * cam.zoom, 3.0 * cam.zoom, 1.3 * cam.zoom, -0.2, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          const hVal = Math.abs((gx * 73 + gy * 41 + ((gx ^ (gy * 3)) * 19)) % 29);
          const jx = (((gx * 17 + gy * 31) % 11) - 5) * 1.15 * cam.zoom;
          const jy = (((gx * 29 + gy * 13) % 9) - 4) * 0.65 * cam.zoom;
          if (cell.terrain === 'grass' && isWinter && meadowWave > -0.35) {
            // 1. Multi-layered Sculpted 2.5D Snowdrift Contour Crescents (cool glacier-blue trough + crisp cream-white wind crest)
            if (meadowWave > -0.05 && hVal < 14) {
              const driftTilt = -0.18 + ((hVal % 3) - 1) * 0.07;
              const driftRx = (6.4 + (hVal % 4) * 1.1) * cam.zoom;
              const driftRy = (2.6 + (hVal % 3) * 0.45) * cam.zoom;
              // Soft cool glacier-blue shadow edge beneath snowdrift ridge
              ctx.fillStyle = isNightLike ? 'rgba(66, 94, 134, 0.38)' : 'rgba(182, 208, 236, 0.36)';
              ctx.beginPath();
              ctx.ellipse(
                p.sx + jx + 0.8 * cam.zoom,
                p.sy + hh + jy + 1.6 * cam.zoom,
                driftRx * 1.06,
                driftRy * 1.05,
                driftTilt,
                0,
                Math.PI * 2
              );
              ctx.ellipse(
                p.sx + jx + 4.4 * cam.zoom,
                p.sy + hh + jy + 0.4 * cam.zoom,
                driftRx * 0.68,
                driftRy * 0.72,
                driftTilt * 0.8,
                0,
                Math.PI * 2
              );
              ctx.fill();

              // Crisp cream-white wind-swept snow crest crowning the drift
              ctx.fillStyle = isNightLike ? 'rgba(206, 224, 246, 0.70)' : 'rgba(255, 255, 255, 0.85)';
              ctx.beginPath();
              ctx.ellipse(
                p.sx + jx - 0.3 * cam.zoom,
                p.sy + hh + jy - 0.1 * cam.zoom,
                driftRx * 0.96,
                driftRy * 0.86,
                driftTilt,
                0,
                Math.PI * 2
              );
              ctx.ellipse(
                p.sx + jx + 3.8 * cam.zoom,
                p.sy + hh + jy - 1.0 * cam.zoom,
                driftRx * 0.62,
                driftRy * 0.64,
                driftTilt * 0.8,
                0,
                Math.PI * 2
              );
              ctx.fill();
            }

            // 1b. Subtle pale ice-blue wind-swept snow ripples across open drifts
            if (cam.zoom >= 0.48 && (hVal === 3 || hVal === 10 || hVal === 18 || hVal === 24)) {
              const rx = p.sx + jx;
              const ry = p.sy + hh + jy;
              ctx.lineCap = 'round';
              ctx.strokeStyle = isNightLike ? 'rgba(130, 168, 212, 0.30)' : 'rgba(176, 206, 236, 0.36)';
              ctx.lineWidth = Math.max(0.85, 1.25 * cam.zoom);
              ctx.beginPath();
              ctx.moveTo(rx - 6.8 * cam.zoom, ry + 0.8 * cam.zoom);
              ctx.quadraticCurveTo(rx - 1.0 * cam.zoom, ry - 1.5 * cam.zoom, rx + 5.8 * cam.zoom, ry - 0.3 * cam.zoom);
              ctx.stroke();

              ctx.strokeStyle = isNightLike ? 'rgba(218, 234, 252, 0.42)' : 'rgba(255, 255, 255, 0.72)';
              ctx.lineWidth = Math.max(0.7, 1.0 * cam.zoom);
              ctx.beginPath();
              ctx.moveTo(rx - 6.4 * cam.zoom, ry - 0.1 * cam.zoom);
              ctx.quadraticCurveTo(rx - 0.8 * cam.zoom, ry - 2.3 * cam.zoom, rx + 5.4 * cam.zoom, ry - 1.1 * cam.zoom);
              ctx.stroke();
            }

            // 2. Occasional Frosted Blue-Spruce Twigs peeking softly through snowdrifts
            if (cam.zoom >= 0.54 && (hVal === 2 || hVal === 11 || hVal === 22)) {
              const bx = p.sx + jx * 1.1;
              const by = p.sy + hh + jy * 1.05;
              ctx.lineCap = 'round';
              ctx.strokeStyle = isNightLike ? 'rgba(54, 96, 92, 0.68)' : 'rgba(46, 102, 86, 0.68)';
              ctx.lineWidth = Math.max(1.0, 1.5 * cam.zoom);
              ctx.beginPath();
              ctx.moveTo(bx - 1.7 * cam.zoom, by);
              ctx.quadraticCurveTo(bx - 2.4 * cam.zoom, by - 2.0 * cam.zoom, bx - 3.1 * cam.zoom, by - 3.5 * cam.zoom);
              ctx.moveTo(bx, by + 0.2 * cam.zoom);
              ctx.quadraticCurveTo(bx, by - 2.4 * cam.zoom, bx + 0.2 * cam.zoom, by - 4.2 * cam.zoom);
              ctx.moveTo(bx + 1.7 * cam.zoom, by);
              ctx.quadraticCurveTo(bx + 2.4 * cam.zoom, by - 1.9 * cam.zoom, bx + 3.1 * cam.zoom, by - 3.4 * cam.zoom);
              ctx.stroke();

              // Generous crisp white frost tips on needles
              ctx.strokeStyle = isNightLike ? 'rgba(208, 228, 250, 0.80)' : 'rgba(255, 255, 255, 0.94)';
              ctx.lineWidth = Math.max(0.9, 1.25 * cam.zoom);
              ctx.beginPath();
              ctx.moveTo(bx - 2.3 * cam.zoom, by - 2.1 * cam.zoom);
              ctx.lineTo(bx - 3.1 * cam.zoom, by - 3.5 * cam.zoom);
              ctx.moveTo(bx + 0.1 * cam.zoom, by - 2.4 * cam.zoom);
              ctx.lineTo(bx + 0.2 * cam.zoom, by - 4.2 * cam.zoom);
              ctx.moveTo(bx + 2.3 * cam.zoom, by - 2.0 * cam.zoom);
              ctx.lineTo(bx + 3.1 * cam.zoom, by - 3.4 * cam.zoom);
              ctx.stroke();
            }

            // 3. Rare Festive Holly Sprigs (ONLY occasional high-crest clusters — never dotted across open snow!)
            if (hVal === 0 && meadowWave > 0.68) {
              const fx1 = p.sx + 4.0 * cam.zoom;
              const fy1 = p.sy + hh + 1.0 * cam.zoom;
              ctx.fillStyle = isNightLike ? '#165336' : '#1f7a4c';
              ctx.beginPath();
              ctx.ellipse(fx1 - 2.2 * cam.zoom, fy1 + 0.5 * cam.zoom, 2.5 * cam.zoom, 1.2 * cam.zoom, -0.35, 0, Math.PI * 2);
              ctx.ellipse(fx1 + 2.1 * cam.zoom, fy1 + 0.6 * cam.zoom, 2.4 * cam.zoom, 1.15 * cam.zoom, 0.35, 0, Math.PI * 2);
              ctx.fill();

              ctx.fillStyle = isNightLike ? '#b91c1c' : '#cf2e2e';
              ctx.beginPath();
              ctx.arc(fx1 - 0.8 * cam.zoom, fy1, 1.25 * cam.zoom, 0, Math.PI * 2);
              ctx.arc(fx1 + 0.9 * cam.zoom, fy1 + 0.2 * cam.zoom, 1.15 * cam.zoom, 0, Math.PI * 2);
              ctx.arc(fx1 + 0.1 * cam.zoom, fy1 - 1.0 * cam.zoom, 1.2 * cam.zoom, 0, Math.PI * 2);
              ctx.fill();

              ctx.fillStyle = '#ffffff';
              ctx.beginPath();
              ctx.arc(fx1 - 1.0 * cam.zoom, fy1 - 0.35 * cam.zoom, 0.48 * cam.zoom, 0, Math.PI * 2);
              ctx.fill();
            } else if (!isNightLike && (hVal === 5 || hVal === 13 || hVal === 19 || hVal === 25) && cam.zoom >= 0.50) {
              // 4-point diamond winter sun-sparkle glint with soft ice-blue frost halo on fresh powder snow
              const sxG = p.sx + jx * 0.9;
              const syG = p.sy + hh + jy * 0.9;
              const rG = 2.7 * cam.zoom;
              ctx.fillStyle = 'rgba(186, 230, 253, 0.48)';
              ctx.beginPath();
              ctx.arc(sxG, syG, 1.6 * cam.zoom, 0, Math.PI * 2);
              ctx.fill();
              ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
              ctx.lineWidth = Math.max(0.85, 1.15 * cam.zoom);
              ctx.beginPath();
              ctx.moveTo(sxG - rG, syG);
              ctx.lineTo(sxG + rG, syG);
              ctx.moveTo(sxG, syG - rG);
              ctx.lineTo(sxG, syG + rG);
              ctx.stroke();
            } else if (unlocked && hVal === 14 && gx >= 10 && gx <= 26 && gy >= 21 && gy <= 30) {
              // Warm honey-limestone garden stepping stones dusted with snow rims
              ctx.fillStyle = isNightLike ? '#47403a' : '#8a7254';
              ctx.beginPath();
              ctx.ellipse(p.sx - 2.2 * cam.zoom, p.sy + hh + 1.3 * cam.zoom, 4.2 * cam.zoom, 2.1 * cam.zoom, 0.12, 0, Math.PI * 2);
              ctx.ellipse(p.sx + 3.6 * cam.zoom, p.sy + hh - 0.6 * cam.zoom, 3.1 * cam.zoom, 1.6 * cam.zoom, -0.15, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = isNightLike ? '#8a8175' : '#ead8b8';
              ctx.beginPath();
              ctx.ellipse(p.sx - 2.2 * cam.zoom, p.sy + hh + 0.3 * cam.zoom, 4.1 * cam.zoom, 2.0 * cam.zoom, 0.12, 0, Math.PI * 2);
              ctx.ellipse(p.sx + 3.6 * cam.zoom, p.sy + hh - 1.4 * cam.zoom, 3.0 * cam.zoom, 1.5 * cam.zoom, -0.15, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = isNightLike ? '#cbd5e1' : '#ffffff';
              ctx.beginPath();
              ctx.ellipse(p.sx - 2.8 * cam.zoom, p.sy + hh - 0.6 * cam.zoom, 2.5 * cam.zoom, 0.95 * cam.zoom, 0, 0, Math.PI * 2);
              ctx.fill();
            }
          } else if (cell.terrain === 'grass' && meadowWave > -0.18) {
            // Clustered painterly clover cushions (jittered per-tile so zero repetitive wallpaper grid!)
            if (meadowWave > 0.22 && hVal < 11) {
              ctx.fillStyle = isNightLike
                ? 'rgba(42, 92, 68, 0.52)'
                : hillMacro > 0.18
                  ? 'rgba(132, 204, 62, 0.55)'
                  : 'rgba(84, 164, 48, 0.46)';
              ctx.beginPath();
              ctx.ellipse(p.sx + jx, p.sy + hh + jy, 4.8 * cam.zoom, 2.3 * cam.zoom, 0, 0, Math.PI * 2);
              ctx.ellipse(p.sx + jx + 3.2 * cam.zoom, p.sy + hh + jy - 1.1 * cam.zoom, 3.6 * cam.zoom, 1.8 * cam.zoom, 0, 0, Math.PI * 2);
              ctx.fill();
            }
            // Soft curved multi-blade sunlit grass tufts (2-tone body + warm sunlit tip, never dark needles!)
            if (cam.zoom >= 0.52 && hVal < 10) {
              const bladeSway =
                forStaticCache || self.reducedMotion
                  ? 0
                  : Math.sin(self.tick * 0.042 + gx * 0.6 + gy * 0.4) * 1.25 * cam.zoom;
              const bx = p.sx + jx * 1.25;
              const by = p.sy + hh + jy * 1.15;
              ctx.lineCap = 'round';
              ctx.strokeStyle = isNightLike ? 'rgba(64, 128, 92, 0.78)' : 'rgba(72, 152, 38, 0.82)';
              ctx.lineWidth = Math.max(1.15, 1.75 * cam.zoom);
              ctx.beginPath();
              ctx.moveTo(bx - 2.1 * cam.zoom, by);
              ctx.quadraticCurveTo(bx - 2.8 * cam.zoom, by - 2.6 * cam.zoom, bx - 3.8 * cam.zoom + bladeSway, by - 4.6 * cam.zoom);
              ctx.moveTo(bx, by + 0.4 * cam.zoom);
              ctx.quadraticCurveTo(bx + bladeSway * 0.5, by - 3.2 * cam.zoom, bx + bladeSway * 1.1, by - 5.6 * cam.zoom);
              ctx.moveTo(bx + 2.1 * cam.zoom, by);
              ctx.quadraticCurveTo(bx + 2.8 * cam.zoom, by - 2.5 * cam.zoom, bx + 3.7 * cam.zoom + bladeSway, by - 4.4 * cam.zoom);
              ctx.stroke();

              if (!isNightLike) {
                ctx.strokeStyle = 'rgba(176, 228, 72, 0.75)';
                ctx.lineWidth = Math.max(0.85, 1.15 * cam.zoom);
                ctx.beginPath();
                ctx.moveTo(bx - 2.9 * cam.zoom + bladeSway * 0.6, by - 2.8 * cam.zoom);
                ctx.lineTo(bx - 3.8 * cam.zoom + bladeSway, by - 4.6 * cam.zoom);
                ctx.moveTo(bx + bladeSway * 0.6, by - 3.3 * cam.zoom);
                ctx.lineTo(bx + bladeSway * 1.1, by - 5.6 * cam.zoom);
                ctx.stroke();
              }
            }
            // Cozy clustered cottage wildflowers (cream daisies with amber centers, buttercups, lavender & blush rose)
            if (meadowWave > 0.28 && hVal <= 4) {
              const flowerCol = isNightLike
                ? hVal % 2 === 0
                  ? 'rgba(110, 231, 183, 0.82)'
                  : 'rgba(196, 181, 253, 0.78)'
                : hVal === 0 || hVal === 4
                  ? '#fde047'
                  : hVal === 1 || hVal === 5
                    ? '#fffdf2'
                    : hVal === 2
                      ? '#d8b4fe'
                      : '#fbcfe8';
              const fx1 = p.sx + 4.4 * cam.zoom;
              const fy1 = p.sy + hh + 1.1 * cam.zoom;
              const fx2 = p.sx + 1.4 * cam.zoom;
              const fy2 = p.sy + hh + 2.7 * cam.zoom;
              ctx.fillStyle = isNightLike ? '#1d4d38' : '#3f8729';
              ctx.beginPath();
              ctx.arc(fx1, fy1 + 0.8 * cam.zoom, 2.4 * cam.zoom, 0, Math.PI * 2);
              ctx.arc(fx2, fy2 + 0.7 * cam.zoom, 1.9 * cam.zoom, 0, Math.PI * 2);
              ctx.fill();

              ctx.fillStyle = flowerCol;
              ctx.beginPath();
              ctx.arc(fx1, fy1, 2.15 * cam.zoom, 0, Math.PI * 2);
              ctx.arc(fx2, fy2, 1.65 * cam.zoom, 0, Math.PI * 2);
              if (hVal <= 2) {
                ctx.arc(p.sx - 4.8 * cam.zoom, p.sy + hh - 1.4 * cam.zoom, 1.85 * cam.zoom, 0, Math.PI * 2);
              }
              ctx.fill();
              if (!isNightLike && (hVal === 1 || hVal === 5)) {
                ctx.fillStyle = '#f59e0b';
                ctx.beginPath();
                ctx.arc(fx1, fy1, 0.85 * cam.zoom, 0, Math.PI * 2);
                ctx.arc(fx2, fy2, 0.65 * cam.zoom, 0, Math.PI * 2);
                ctx.fill();
              }
            } else if (unlocked && hVal === 14 && gx >= 10 && gx <= 26 && gy >= 21 && gy <= 30) {
              // Warm honey-limestone garden stepping stones scattered naturally around the central Hang Sóc yard!
              ctx.fillStyle = isNightLike ? '#47403a' : '#8a7254';
              ctx.beginPath();
              ctx.ellipse(p.sx - 2.2 * cam.zoom, p.sy + hh + 1.3 * cam.zoom, 4.2 * cam.zoom, 2.1 * cam.zoom, 0.12, 0, Math.PI * 2);
              ctx.ellipse(p.sx + 3.6 * cam.zoom, p.sy + hh - 0.6 * cam.zoom, 3.1 * cam.zoom, 1.6 * cam.zoom, -0.15, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = isNightLike ? '#8a8175' : '#ead8b8';
              ctx.beginPath();
              ctx.ellipse(p.sx - 2.2 * cam.zoom, p.sy + hh + 0.3 * cam.zoom, 4.1 * cam.zoom, 2.0 * cam.zoom, 0.12, 0, Math.PI * 2);
              ctx.ellipse(p.sx + 3.6 * cam.zoom, p.sy + hh - 1.4 * cam.zoom, 3.0 * cam.zoom, 1.5 * cam.zoom, -0.15, 0, Math.PI * 2);
              ctx.fill();
            }
          } else if (cell.terrain === 'snow' && hVal < 4) {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.76)';
            ctx.beginPath();
            ctx.ellipse(p.sx, p.sy + hh, 3.4 * cam.zoom, 1.6 * cam.zoom, 0, 0, Math.PI * 2);
            ctx.fill();
          }

          // AAA 2.5D Sculpted Mossy Devon Dry-Stone Homestead Perimeter Walls along unlocked zone frontiers!
          if (unlocked && cell.terrain === 'grass' && !sim.state.sandboxMode) {
            const nCellN = sim.grid[gy - 1]?.[gx];
            const nCellW = sim.grid[gy]?.[gx - 1];
            const borderN = Boolean(nCellN && !unlockedSet.has(nCellN.zoneId) && nCellN.terrain !== 'water');
            const borderW = Boolean(nCellW && !unlockedSet.has(nCellW.zoneId) && nCellW.terrain !== 'water');
            if (borderN || borderW) {
              const isGateGap = (gx + gy) % 6 === 2;
              ctx.save();
              ctx.lineCap = 'round';
              ctx.lineJoin = 'round';
              const wallH = Math.max(5.5, 9.8 * cam.zoom);
              const outlineCol = isNightLike ? '#1d1c26' : '#3b2818';
              const wallFaceDark = isNightLike ? '#4f5163' : '#8b7e6e';
              const wallFaceMid = isNightLike ? '#63667a' : '#a69886';
              const wallCapLight = isNightLike ? '#8b8ea3' : '#e6dccb';
              const mossBase = isWinter
                ? isNightLike
                  ? '#94a8c4'
                  : '#cbd5e1'
                : isNightLike
                  ? '#265c3e'
                  : '#53a634';
              const mossHighlight = isWinter
                ? isNightLike
                  ? '#dbeafe'
                  : '#ffffff'
                : isNightLike
                  ? '#3c8459'
                  : '#8ce04a';

              const drawStonePillar = (px: number, py: number) => {
                const pw = Math.max(3.6, 6.2 * cam.zoom);
                const ph = wallH * 1.24;
                ctx.fillStyle = isNightLike ? 'rgba(10, 14, 24, 0.52)' : 'rgba(46, 34, 18, 0.36)';
                ctx.beginPath();
                ctx.ellipse(px + 1.5 * cam.zoom, py + 2.2 * cam.zoom, pw * 0.95, pw * 0.52, 0, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = wallFaceDark;
                ctx.strokeStyle = outlineCol;
                ctx.lineWidth = Math.max(1.0, 1.45 * cam.zoom);
                ctx.beginPath();
                ctx.roundRect(px - pw * 0.5, py - ph, pw, ph + 1.5 * cam.zoom, 2.2 * cam.zoom);
                ctx.fill();
                ctx.stroke();

                ctx.fillStyle = wallCapLight;
                ctx.beginPath();
                ctx.ellipse(px, py - ph, pw * 0.62, pw * 0.36, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();

                ctx.fillStyle = mossBase;
                ctx.beginPath();
                ctx.ellipse(px - 0.6 * cam.zoom, py - ph - 0.4 * cam.zoom, pw * 0.38, pw * 0.22, 0, 0, Math.PI * 2);
                ctx.fill();
              };

              const drawSculptedStoneWall = (ax: number, ay: number, bx: number, by: number, shadedRight: boolean) => {
                if (isGateGap) {
                  drawStonePillar(ax + (bx - ax) * 0.14, ay + (by - ay) * 0.14);
                  drawStonePillar(ax + (bx - ax) * 0.86, ay + (by - ay) * 0.86);
                  return;
                }
                // 1. Warm cast shadow on meadow grass
                ctx.strokeStyle = isNightLike ? 'rgba(8, 12, 24, 0.56)' : 'rgba(44, 34, 18, 0.38)';
                ctx.lineWidth = Math.max(3.0, 6.2 * cam.zoom);
                ctx.beginPath();
                ctx.moveTo(ax + 1.5 * cam.zoom, ay + 2.6 * cam.zoom);
                ctx.lineTo(bx + 1.5 * cam.zoom, by + 2.6 * cam.zoom);
                ctx.stroke();

                // 2. 3D Isometric Stacked Stone Wall Extrusion Quad
                ctx.fillStyle = shadedRight ? wallFaceDark : wallFaceMid;
                ctx.strokeStyle = outlineCol;
                ctx.lineWidth = Math.max(1.0, 1.45 * cam.zoom);
                ctx.beginPath();
                ctx.moveTo(ax, ay + 1.2 * cam.zoom);
                ctx.lineTo(bx, by + 1.2 * cam.zoom);
                ctx.lineTo(bx, by - wallH);
                ctx.lineTo(ax, ay - wallH);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();

                // 3. Individual rounded stone course seams inside the wall face
                ctx.strokeStyle = isNightLike ? 'rgba(24, 24, 36, 0.68)' : 'rgba(62, 42, 24, 0.58)';
                ctx.lineWidth = Math.max(0.8, 1.1 * cam.zoom);
                ctx.beginPath();
                ctx.moveTo(ax, ay - wallH * 0.46);
                ctx.lineTo(bx, by - wallH * 0.46);
                for (const tJoint of [0.28, 0.56, 0.82]) {
                  const jx = ax + (bx - ax) * tJoint;
                  const jy = ay + (by - ay) * tJoint;
                  ctx.moveTo(jx, jy + 0.8 * cam.zoom);
                  ctx.lineTo(jx, jy - wallH * 0.46);
                  const jx2 = ax + (bx - ax) * (tJoint - 0.13);
                  const jy2 = ay + (by - ay) * (tJoint - 0.13);
                  ctx.moveTo(jx2, jy2 - wallH * 0.46);
                  ctx.lineTo(jx2, jy2 - wallH);
                }
                ctx.stroke();

                // 4. Sunlit Bevelled Cream-Limestone Top Capstone Coping
                ctx.strokeStyle = outlineCol;
                ctx.lineWidth = Math.max(2.6, 4.8 * cam.zoom);
                ctx.beginPath();
                ctx.moveTo(ax, ay - wallH);
                ctx.lineTo(bx, by - wallH);
                ctx.stroke();

                ctx.strokeStyle = wallCapLight;
                ctx.lineWidth = Math.max(1.6, 3.0 * cam.zoom);
                ctx.beginPath();
                ctx.moveTo(ax, ay - wallH);
                ctx.lineTo(bx, by - wallH);
                ctx.stroke();

                // 5. Plump Velvet-Emerald Moss Cushions draped over stone coping
                for (const mPos of [0.26, 0.72]) {
                  if ((gx + gy) % 2 === 1 && mPos > 0.5) continue;
                  const mx = ax + (bx - ax) * mPos;
                  const my = ay + (by - ay) * mPos - wallH - 0.5 * cam.zoom;
                  ctx.fillStyle = mossBase;
                  ctx.beginPath();
                  ctx.ellipse(mx, my, 4.2 * cam.zoom, 2.0 * cam.zoom, shadedRight ? 0.22 : -0.22, 0, Math.PI * 2);
                  ctx.fill();
                  if (!isNightLike || isWinter) {
                    ctx.fillStyle = mossHighlight;
                    ctx.beginPath();
                    ctx.ellipse(mx - 0.8 * cam.zoom, my - 0.5 * cam.zoom, 2.5 * cam.zoom, 1.15 * cam.zoom, 0, 0, Math.PI * 2);
                    ctx.fill();
                  }
                  if (isWinter && (gx + gy) % 7 === 0 && mPos < 0.5) {
                    ctx.fillStyle = '#cf2e2e';
                    ctx.beginPath();
                    ctx.arc(mx + 1.8 * cam.zoom, my - 0.2 * cam.zoom, 0.95 * cam.zoom, 0, Math.PI * 2);
                    ctx.fill();
                  }
                }
              };
              if (borderN) {
                drawSculptedStoneWall(p.sx, p.sy, p.sx + hw, p.sy + hh, true);
              }
              if (borderW) {
                drawSculptedStoneWall(p.sx - hw, p.sy + hh, p.sx, p.sy, false);
              }
              ctx.restore();
            }
          }
        }

        if (showGridLines && unlocked) {
          ctx.strokeStyle = 'rgba(255, 248, 224, 0.32)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // 2c. Seamless Auto-Tiled Water & Sea Shorelines, Lilypads & Ripples
        if (isWaterLikeTerrain(cell.terrain) && unlocked) {
          self.drawSeamlessWaterDetails(
            sim,
            rx0,
            ry0,
            viewRot,
            gx,
            gy,
            p.sx,
            p.sy,
            hw,
            hh,
            cam.zoom,
            isNightLike,
            forStaticCache
          );
        }

        // 2d. Seamless Auto-Tiled Footpaths, Velvet Queue Ropes & Automatic Arched Wooden Bridges!
        const hasStandingBuilding = Boolean(
          cell.buildingUid && cell.buildingUid !== self.activeMovingUid
        );
        if (cell.path !== 'none' && !hasStandingBuilding && unlocked) {
          terrainDrawAutoTiledPath(self, 
            sim,
            rx0,
            ry0,
            viewRot,
            p.sx,
            p.sy,
            hw,
            hh,
            cell.path,
            isWaterLikeTerrain(cell.terrain),
            isNightLike,
            cam.zoom
          );
        }

        // 2e. Litter / Spell Backfire puddle (rendered dynamically via overlay when using static ground cache)
        if (!forStaticCache && cell.hasLitter && unlocked) {
          ctx.fillStyle = '#a855f7';
          ctx.beginPath();
          ctx.ellipse(p.sx, p.sy + hh, 7 * cam.zoom, 4 * cam.zoom, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#4ade80';
          ctx.beginPath();
          ctx.arc(p.sx + 2 * cam.zoom, p.sy + hh - 2 * cam.zoom, 2.6 * cam.zoom, 0, Math.PI * 2);
          ctx.fill();
        }

        // 2f. Active Heatmap Overlay! (O(1) cached lookup per tile)
        if (sim.heatmapMode !== 'none' && unlocked) {
          const heatColor = self.heatmapCache[gy * GRID_SIZE + gx];
          if (heatColor) {
            ctx.beginPath();
            ctx.moveTo(p.sx, p.sy);
            ctx.lineTo(p.sx + hw, p.sy + hh);
            ctx.lineTo(p.sx, p.sy + hh * 2);
            ctx.lineTo(p.sx - hw, p.sy + hh);
            ctx.closePath();
            ctx.fillStyle = heatColor;
            ctx.fill();
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.38)';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // 2g. Sunlit Enchanted Forest Mist Glaze on Locked Zones (bright pastel mist in day, frosty snow mist in winter!)
        if (!unlocked) {
          ctx.fillStyle = isNightLike
            ? 'rgba(20, 28, 54, 0.44)'
            : isWinter || cell.terrain === 'snow'
              ? 'rgba(232, 244, 255, 0.28)'
              : 'rgba(218, 242, 216, 0.22)';
          ctx.beginPath();
          ctx.moveTo(p.sx, p.sy - 0.35);
          ctx.lineTo(p.sx + shw, p.sy + hh);
          ctx.lineTo(p.sx, p.sy + hh + shh);
          ctx.lineTo(p.sx - shw, p.sy + hh);
          ctx.closePath();
          ctx.fill();
        }
      }
    }
}

export function terrainDrawCachedOrLiveGround(self: IsometricRenderer, 
    sim: ParkSimulation,
    cam: Camera,
    viewW: number,
    viewH: number,
    isNightLike: boolean,
    showGridLines: boolean,
    unlockedSet: Set<string>
  ): void {
    const canUseViewportCache =
      sim.heatmapMode === 'none' &&
      !showGridLines &&
      viewW > 4 &&
      viewH > 4 &&
      typeof document !== 'undefined';

    if (!canUseViewportCache) {
      terrainRenderGroundTilesLayer(
        self,
        sim,
        cam,
        viewW,
        viewH,
        isNightLike,
        showGridLines,
        unlockedSet,
        false,
        false
      );
      waterDrawOrganicWaterShorelines(self, sim, cam, viewW, viewH, isNightLike, unlockedSet);
      return;
    }

    const viewRot = cam.viewRot ?? 0;
    const isWinter =
      typeof sim.isWinterMainMapActive === 'function' && sim.isWinterMainMapActive();
    const stateKey = `aaa_v7|${viewRot}|${isNightLike ? 1 : 0}|${isWinter ? 1 : 0}|${sim.stateRevision}|${sim.state.sandboxMode ? 1 : 0}|${self.activeMovingUid ?? ''}`;
    const zoomChanged = Math.abs(cam.zoom - self.groundCacheLastLiveZoom) > 1e-4;
    self.groundCacheLastLiveZoom = cam.zoom;
    self.groundCacheZoomStableFrames = zoomChanged
      ? 0
      : Math.min(10, self.groundCacheZoomStableFrames + 1);

    if (
      self.groundCacheCanvas &&
      self.groundCacheKey === stateKey &&
      self.groundCacheLogicalW > 0 &&
      self.groundCacheZoom > 0
    ) {
      const scaleRatio = cam.zoom / self.groundCacheZoom;
      const destW = self.groundCacheLogicalW * scaleRatio;
      const destH = self.groundCacheLogicalH * scaleRatio;
      const destX =
        viewW * 0.5 +
        (-self.groundCacheLogicalW * 0.5 / self.groundCacheZoom + self.groundCacheCamX - cam.x) *
          cam.zoom;
      const destY =
        viewH * 0.5 +
        (-self.groundCacheLogicalH * 0.5 / self.groundCacheZoom + self.groundCacheCamY - cam.y) *
          cam.zoom;

      const coversViewport =
        destX <= 0.5 &&
        destY <= 0.5 &&
        destX + destW >= viewW - 0.5 &&
        destY + destH >= viewH - 0.5;
      const exactZoomAndDpr =
        Math.abs(cam.zoom - self.groundCacheZoom) < 1e-4 &&
        Math.abs(self.dpr - self.groundCacheReqDpr) < 0.05;
      const allowTransientZoomScale =
        self.groundCacheZoomStableFrames < 3 && scaleRatio >= 0.62 && scaleRatio <= 1.55;

      if (coversViewport && (exactZoomAndDpr || allowTransientZoomScale)) {
        self.ctx.drawImage(self.groundCacheCanvas, destX, destY, destW, destH);
        waterDrawAnimatedGroundOverlays(self, sim, cam, viewW, viewH, isNightLike, unlockedSet);
        return;
      }
    }

    // While actively pinch-zooming out beyond cached bounds, draw culled 1x viewport until zoom settles
    if (self.groundCacheZoomStableFrames < 2 && zoomChanged) {
      terrainRenderGroundTilesLayer(
        self,
        sim,
        cam,
        viewW,
        viewH,
        isNightLike,
        false,
        unlockedSet,
        false,
        false
      );
      waterDrawOrganicWaterShorelines(self, sim, cam, viewW, viewH, isNightLike, unlockedSet);
      return;
    }

    const padCssX = Math.round(Math.min(340, Math.max(128, viewW * 0.26)));
    const padCssY = Math.round(Math.min(300, Math.max(128, viewH * 0.26)));
    const logicalW = Math.max(1, Math.ceil(viewW + padCssX * 2));
    const logicalH = Math.max(1, Math.ceil(viewH + padCssY * 2));

    // Keep offscreen backing store well below iOS 16 Safari's 16.77M-pixel single-canvas limit
    // and tight on mobile VRAM (<= 4.5M px on touch/iOS, <= 8.5M px on desktop).
    const maxSafeArea = isTouchOrIOSDevice() ? 4_500_000 : 8_500_000;
    const reqDpr = Math.max(1, self.dpr || 1);
    const rawArea = logicalW * logicalH * reqDpr * reqDpr;
    const cacheDpr = rawArea > maxSafeArea ? reqDpr * Math.sqrt(maxSafeArea / rawArea) : reqDpr;
    const cacheW = Math.max(1, Math.round(logicalW * cacheDpr));
    const cacheH = Math.max(1, Math.round(logicalH * cacheDpr));

    if (!self.groundCacheCanvas) {
      self.groundCacheCanvas = document.createElement('canvas');
    }
    if (self.groundCacheCanvas.width !== cacheW || self.groundCacheCanvas.height !== cacheH) {
      self.groundCacheCanvas.width = cacheW;
      self.groundCacheCanvas.height = cacheH;
    }

    const cCtx = self.groundCacheCanvas.getContext('2d');
    if (!cCtx) {
      terrainRenderGroundTilesLayer(
        self,
        sim,
        cam,
        viewW,
        viewH,
        isNightLike,
        false,
        unlockedSet,
        false,
        false
      );
      waterDrawOrganicWaterShorelines(self, sim, cam, viewW, viewH, isNightLike, unlockedSet);
      return;
    }

    cCtx.setTransform(cacheDpr, 0, 0, cacheDpr, 0, 0);
    cCtx.clearRect(0, 0, logicalW, logicalH);

    const savedCtx = self.ctx;
    self.ctx = cCtx;
    const cacheCam: Camera = {
      x: cam.x,
      y: cam.y,
      zoom: cam.zoom,
      viewRot,
    };
    try {
      terrainRenderGroundTilesLayer(
        self,
        sim,
        cacheCam,
        logicalW,
        logicalH,
        isNightLike,
        false,
        unlockedSet,
        false,
        true
      );
      waterDrawOrganicWaterShorelines(self, sim, cacheCam, logicalW, logicalH, isNightLike, unlockedSet);
    } finally {
      self.ctx = savedCtx;
    }

    self.groundCacheKey = stateKey;
    self.groundCacheCamX = cam.x;
    self.groundCacheCamY = cam.y;
    self.groundCacheZoom = cam.zoom;
    self.groundCacheLogicalW = logicalW;
    self.groundCacheLogicalH = logicalH;
    self.groundCacheReqDpr = reqDpr;

    self.ctx.drawImage(self.groundCacheCanvas, -padCssX, -padCssY, logicalW, logicalH);
    waterDrawAnimatedGroundOverlays(self, sim, cam, viewW, viewH, isNightLike, unlockedSet);
}

export function terrainDrawScrollingCloudShadows(self: IsometricRenderer, 
    cam: Camera,
    viewW: number,
    viewH: number,
    period: 'dawn' | 'day' | 'dusk' | 'night',
    weather: WeatherForecastSlot
  ): void {
    if (period === 'night' || weather.kind === 'storm' || weather.kind === 'rain') return;
    const ctx = self.ctx;
    ctx.save();
    const alpha = weather.kind === 'cloudy' ? 0.085 : 0.055;
    ctx.fillStyle = `rgba(22, 38, 62, ${alpha})`;
    const t = self.reducedMotion ? 0 : self.tick * 0.35;
    const spanX = GRID_SIZE * TILE_W;
    const spanY = GRID_SIZE * TILE_H * 0.88;
    for (let i = 0; i < 7; i++) {
      const wx = ((i * 820 + t) % spanX) - spanX * 0.5;
      const wy = 180 + ((i * 390 + t * 0.35) % spanY);
      const sx = viewW * 0.5 + (wx - cam.x) * cam.zoom;
      const sy = viewH * 0.5 + (wy - cam.y) * cam.zoom;
      const rx = (210 + (i % 3) * 65) * cam.zoom;
      const ry = rx * 0.48;
      if (sx + rx < 0 || sx - rx > viewW || sy + ry < 0 || sy - ry > viewH) continue;
      ctx.beginPath();
      ctx.ellipse(sx, sy, rx, ry, -0.18, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
}

export function terrainDrawAutoTiledPath(self: IsometricRenderer, 
    sim: ParkSimulation,
    rx0: number,
    ry0: number,
    viewRot: 0 | 1 | 2 | 3,
    sx: number,
    sy: number,
    hw: number,
    hh: number,
    path: string,
    overWater: boolean,
    isNight: boolean,
    zoom: number
  ): void {
    const ctx = self.ctx;
    const hasNeighborRot = (nrx: number, nry: number) => {
      if (nrx < 0 || nry < 0 || nrx >= GRID_SIZE || nry >= GRID_SIZE) return false;
      const { gx: nx, gy: ny } = rotTileToWorldTile(nrx, nry, viewRot);
      const nc = sim.grid[ny]?.[nx];
      return Boolean(nc && (nc.path !== 'none' || Boolean(nc.buildingUid)));
    };

    const connN = hasNeighborRot(rx0, ry0 - 1); // Screen top-right edge
    const connE = hasNeighborRot(rx0 + 1, ry0); // Screen bottom-right edge
    const connS = hasNeighborRot(rx0, ry0 + 1); // Screen bottom-left edge
    const connW = hasNeighborRot(rx0 - 1, ry0); // Screen top-left edge

    const { gx: tileGx, gy: tileGy } = rotTileToWorldTile(rx0, ry0, viewRot);
    const isWinter =
      typeof sim.isWinterMainMapActive === 'function' && sim.isWinterMainMapActive();

    // Rustic Flat Isometric Oak Plank Boardwalk Bridge when path crosses water — EXCEPT at the 2 scenic 2.5D Arched Stone River Bridges!
    if (overWater) {
      if (tileGx >= 3 && tileGx <= 5 && (tileGy === 22 || tileGy === 34)) {
        return;
      }
      ctx.save();
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      // Soft marsh water shadow beneath boardwalk planks
      ctx.fillStyle = 'rgba(14, 38, 42, 0.38)';
      ctx.beginPath();
      ctx.moveTo(sx, sy + 4 * zoom);
      ctx.lineTo(sx + hw * 0.96, sy + hh + 4 * zoom);
      ctx.lineTo(sx, sy + hh * 2 + 4 * zoom);
      ctx.lineTo(sx - hw * 0.96, sy + hh + 4 * zoom);
      ctx.closePath();
      ctx.fill();

      // Submerged oak timber pilings on front corners
      ctx.fillStyle = '#4a2912';
      ctx.strokeStyle = '#261407';
      ctx.lineWidth = Math.max(1, 1.3 * zoom);
      for (const pxOff of [-hw * 0.62, 0, hw * 0.62]) {
        const pyBase = sy + hh + (1 - Math.abs(pxOff) / hw) * hh;
        ctx.fillRect(sx + pxOff - 2.4 * zoom, pyBase - 2 * zoom, 4.8 * zoom, 9 * zoom);
        ctx.strokeRect(sx + pxOff - 2.4 * zoom, pyBase - 2 * zoom, 4.8 * zoom, 9 * zoom);
      }

      const deckLift = 2.5 * zoom;
      const dTop = { x: sx, y: sy - deckLift };
      const dRight = { x: sx + hw * 0.96, y: sy + hh - deckLift };
      const dBottom = { x: sx, y: sy + hh * 2 - deckLift };
      const dLeft = { x: sx - hw * 0.96, y: sy + hh - deckLift };

      // 3D front plank thickness skirt
      const skirt = 4.2 * zoom;
      ctx.fillStyle = isNight ? '#5c3518' : '#8c5125';
      ctx.strokeStyle = '#361c0a';
      ctx.lineWidth = Math.max(1.1, 1.5 * zoom);
      ctx.beginPath();
      ctx.moveTo(dLeft.x, dLeft.y);
      ctx.lineTo(dBottom.x, dBottom.y);
      ctx.lineTo(dRight.x, dRight.y);
      ctx.lineTo(dRight.x, dRight.y + skirt);
      ctx.lineTo(dBottom.x, dBottom.y + skirt);
      ctx.lineTo(dLeft.x, dLeft.y + skirt);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Sunlit oak boardwalk deck surface
      ctx.fillStyle = isNight ? '#7c4d2b' : '#c98445';
      ctx.strokeStyle = '#3b1f0c';
      ctx.lineWidth = Math.max(1.2, 1.7 * zoom);
      ctx.beginPath();
      ctx.moveTo(dTop.x, dTop.y);
      ctx.lineTo(dRight.x, dRight.y);
      ctx.lineTo(dBottom.x, dBottom.y);
      ctx.lineTo(dLeft.x, dLeft.y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Individual transverse wooden plank seams + warm grain highlights
      const alongSE = (connE || connW) && !(connN && connS);
      ctx.strokeStyle = 'rgba(58, 30, 10, 0.68)';
      ctx.lineWidth = Math.max(1, 1.35 * zoom);
      for (const u of [-0.6, -0.2, 0.2, 0.6]) {
        ctx.beginPath();
        if (alongSE) {
          // Bridge runs top-left to bottom-right (+gx): planks run bottom-left to top-right!
          const cxP = sx + u * hw * 0.48;
          const cyP = sy + hh - deckLift + u * hh * 0.48;
          ctx.moveTo(cxP - hw * 0.45, cyP + hh * 0.45);
          ctx.lineTo(cxP + hw * 0.45, cyP - hh * 0.45);
        } else {
          const cxP = sx + u * hw * 0.48;
          const cyP = sy + hh - deckLift - u * hh * 0.48;
          ctx.moveTo(cxP - hw * 0.45, cyP - hh * 0.45);
          ctx.lineTo(cxP + hw * 0.45, cyP + hh * 0.45);
        }
        ctx.stroke();
      }

      // Low rustic side stringer timbers on open water edges (no modern streetlamps!)
      const sideBeams: Array<[boolean, { x: number; y: number }, { x: number; y: number }]> = [
        [!connN, dTop, dRight],
        [!connE, dRight, dBottom],
        [!connS, dBottom, dLeft],
        [!connW, dLeft, dTop],
      ];
      for (const [openEdge, p1, p2] of sideBeams) {
        if (!openEdge) continue;
        ctx.strokeStyle = '#3b1f0c';
        ctx.lineWidth = Math.max(2.4, 3.8 * zoom);
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
        ctx.strokeStyle = isNight ? '#8c5830' : '#deb887';
        ctx.lineWidth = Math.max(1.2, 1.9 * zoom);
        ctx.stroke();
        if (isWinter) {
          ctx.strokeStyle = isNight ? '#cbd5e1' : '#ffffff';
          ctx.lineWidth = Math.max(1.1, 1.75 * zoom);
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y - 1.1 * zoom);
          ctx.lineTo(p2.x, p2.y - 1.1 * zoom);
          ctx.stroke();
        }
      }

      ctx.restore();
      return;
    }

    const groundTerrain = sim.grid[tileGy]?.[tileGx]?.terrain ?? 'grass';

    // AAA Warm Honey-Gold 2.5D Homestead Cobblestone Lane (`cobble` on grass/stone/forest): 9 chunky bevelled river stones + grass tufts!
    if (path === 'cobble' && (groundTerrain === 'grass' || groundTerrain === 'forest' || groundTerrain === 'stone')) {
      const inN = connN ? 1.05 : 0.88;
      const inE = connE ? 1.05 : 0.88;
      const inS = connS ? 1.05 : 0.88;
      const inW = connW ? 1.05 : 0.88;
      const pTopC = { x: sx, y: sy + hh * (1 - (inN + inW) * 0.5) };
      const pRightC = { x: sx + hw * ((inN + inE) * 0.5), y: sy + hh };
      const pBottomC = { x: sx, y: sy + hh * (1 + (inE + inS) * 0.5) };
      const pLeftC = { x: sx - hw * ((inS + inW) * 0.5), y: sy + hh };
      const mortarCol = isNight ? '#524234' : '#c49c68';
      const curbColC = isNight ? '#2e2116' : '#54391d';

      ctx.save();
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      // 1. Seamless warm golden-tan mortar roadbed connecting neighboring cobble tiles
      ctx.beginPath();
      ctx.moveTo(pTopC.x, pTopC.y);
      ctx.lineTo(pRightC.x, pRightC.y);
      ctx.lineTo(pBottomC.x, pBottomC.y);
      ctx.lineTo(pLeftC.x, pLeftC.y);
      ctx.closePath();
      ctx.fillStyle = mortarCol;
      ctx.fill();
      if (!connN || !connE || !connS || !connW) {
        ctx.strokeStyle = mortarCol;
        ctx.lineWidth = Math.max(2.6, 5.2 * zoom);
        ctx.stroke();
      }

      // 2. Nine interlocking multi-toned honey-gold 2.5D cobble slabs with 3D bottom drop & sunlit top rim
      const alongSE = (connE || connW) && !(connN && connS);
      const slabs: Array<[number, number, number, number, number]> = alongSE
        ? [
            [-0.58, -0.32, 6.2, 3.3, 0],
            [-0.08, -0.36, 6.6, 3.5, 1],
            [0.44, -0.28, 6.0, 3.2, 2],
            [-0.36, 0.04, 6.4, 3.4, 2],
            [0.14, 0.0, 6.8, 3.6, 0],
            [0.60, 0.10, 5.6, 3.0, 1],
            [-0.46, 0.38, 5.8, 3.1, 1],
            [0.02, 0.36, 6.5, 3.4, 2],
            [0.48, 0.40, 5.9, 3.1, 0],
          ]
        : [
            [-0.32, -0.58, 6.2, 3.3, 0],
            [-0.36, -0.08, 6.6, 3.5, 1],
            [-0.28, 0.44, 6.0, 3.2, 2],
            [0.04, -0.36, 6.4, 3.4, 2],
            [0.0, 0.14, 6.8, 3.6, 0],
            [0.10, 0.60, 5.6, 3.0, 1],
            [0.38, -0.46, 5.8, 3.1, 1],
            [0.36, 0.02, 6.5, 3.4, 2],
            [0.40, 0.48, 5.9, 3.1, 0],
          ];
      const stoneTonesDay = ['#faebd0', '#eed5a7', '#dfb97f'];
      const stoneTonesNight = ['#968a7a', '#847868', '#746858'];
      for (const [u, v, rw, rh, toneIdx] of slabs) {
        const px = sx + (u - v) * hw * 0.46;
        const py = sy + hh + (u + v) * hh * 0.46;
        // 3D bottom bevel shadow
        ctx.fillStyle = isNight ? '#2a221b' : '#6e4d2c';
        ctx.beginPath();
        ctx.ellipse(px, py + 1.85 * zoom, rw * zoom, rh * zoom, 0, 0, Math.PI * 2);
        ctx.fill();

        // Sculpted honey-limestone face
        ctx.fillStyle = isNight ? stoneTonesNight[toneIdx] : stoneTonesDay[toneIdx];
        ctx.strokeStyle = isNight ? '#382e25' : '#54391d';
        ctx.lineWidth = Math.max(0.95, 1.35 * zoom);
        ctx.beginPath();
        ctx.ellipse(px, py, rw * zoom, rh * zoom, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Sunlit top-left specular bevel highlight
        if (!isNight) {
          ctx.fillStyle = 'rgba(255, 253, 240, 0.72)';
          ctx.beginPath();
          ctx.ellipse(px - 1.2 * zoom, py - 0.85 * zoom, rw * 0.54 * zoom, rh * 0.45 * zoom, -0.15, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 3. Rounded stone curb + lush emerald grass tufts overlapping outer road shoulders
      const cobbleCurbs: Array<[boolean, { x: number; y: number }, { x: number; y: number }]> = [
        [!connN, pTopC, pRightC],
        [!connE, pRightC, pBottomC],
        [!connS, pBottomC, pLeftC],
        [!connW, pLeftC, pTopC],
      ];
      ctx.strokeStyle = curbColC;
      ctx.lineWidth = Math.max(1.2, 1.85 * zoom);
      for (const [isOuter, a, bPt] of cobbleCurbs) {
        if (!isOuter) continue;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(bPt.x, bPt.y);
        ctx.stroke();

        if (groundTerrain === 'grass') {
          const mx = (a.x + bPt.x) * 0.5;
          const my = (a.y + bPt.y) * 0.5;
          if (isWinter) {
            ctx.fillStyle = isNight ? '#8da3c2' : '#cbd5e1';
            ctx.beginPath();
            ctx.ellipse(mx, my + 0.6 * zoom, 3.6 * zoom, 1.65 * zoom, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = isNight ? '#dbeafe' : '#ffffff';
            ctx.beginPath();
            ctx.ellipse(mx, my - 0.1 * zoom, 3.2 * zoom, 1.35 * zoom, 0, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = isNight ? '#2c6144' : '#5bb538';
            ctx.beginPath();
            ctx.ellipse(mx, my, 3.0 * zoom, 1.45 * zoom, 0, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      ctx.restore();
      return;
    }

    // Rural Hang Sóc Warm Garden Dirt Trail (`wood_pier` on grass) — seamless auto-tiled ribbon!
    if (path === 'wood_pier' && groundTerrain === 'grass') {
      const inN = connN ? 1.03 : 0.78;
      const inE = connE ? 1.03 : 0.78;
      const inS = connS ? 1.03 : 0.78;
      const inW = connW ? 1.03 : 0.78;
      const pTopD = { x: sx, y: sy + hh * (1 - (inN + inW) * 0.5) };
      const pRightD = { x: sx + hw * ((inN + inE) * 0.5), y: sy + hh };
      const pBottomD = { x: sx, y: sy + hh * (1 + (inE + inS) * 0.5) };
      const pLeftD = { x: sx - hw * ((inS + inW) * 0.5), y: sy + hh };
      const dirtFill = isNight ? '#6e553b' : '#cfa876';
      const dirtCurb = isNight ? '#4a3724' : '#8f693e';

      ctx.save();
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(pTopD.x, pTopD.y);
      ctx.lineTo(pRightD.x, pRightD.y);
      ctx.lineTo(pBottomD.x, pBottomD.y);
      ctx.lineTo(pLeftD.x, pLeftD.y);
      ctx.closePath();
      ctx.fillStyle = dirtFill;
      ctx.fill();
      if (!connN || !connE || !connS || !connW) {
        ctx.strokeStyle = dirtFill;
        ctx.lineWidth = Math.max(2, 3.8 * zoom);
        ctx.stroke();
      }

      // Subtle sunlit garden pebbles
      ctx.fillStyle = isNight ? 'rgba(42, 30, 18, 0.25)' : 'rgba(138, 98, 56, 0.24)';
      ctx.beginPath();
      ctx.ellipse(sx - 5 * zoom, sy + hh - 1.5 * zoom, 3.1 * zoom, 1.5 * zoom, 0, 0, Math.PI * 2);
      ctx.ellipse(sx + 4.8 * zoom, sy + hh + 1.8 * zoom, 3.2 * zoom, 1.5 * zoom, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = isNight ? 'rgba(226, 210, 185, 0.12)' : 'rgba(255, 244, 218, 0.36)';
      ctx.beginPath();
      ctx.ellipse(sx + 0.8 * zoom, sy + hh - 2.6 * zoom, 2.8 * zoom, 1.3 * zoom, 0, 0, Math.PI * 2);
      ctx.fill();

      // Soft grassy dirt edge ONLY on unconnected outer sides (no per-tile grid boxes!)
      const dirtEdges: Array<[boolean, { x: number; y: number }, { x: number; y: number }]> = [
        [!connN, pTopD, pRightD],
        [!connE, pRightD, pBottomD],
        [!connS, pBottomD, pLeftD],
        [!connW, pLeftD, pTopD],
      ];
      ctx.strokeStyle = dirtCurb;
      ctx.lineWidth = Math.max(1.1, 1.7 * zoom);
      for (const [isOuter, a, bPt] of dirtEdges) {
        if (!isOuter) continue;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(bPt.x, bPt.y);
        ctx.stroke();
      }
      ctx.restore();
      return;
    }

    // Palette selection — classic paths + all 20 varied path styles with day/night palettes & pattern accents!
    const variedStyle = CANVAS_VARIED_PATH_STYLES[path as VariedPathType];
    let fillCol = isNight ? '#877a6b' : '#e4d5b7';
    let curbCol = isNight ? '#4a3726' : '#7a5638';
    let stoneDotDark = isNight ? 'rgba(42, 30, 20, 0.22)' : 'rgba(138, 102, 66, 0.24)';
    let stoneDotLight = isNight ? 'rgba(226, 214, 196, 0.12)' : 'rgba(255, 250, 238, 0.48)';
    if (variedStyle) {
      fillCol = isNight ? variedStyle.fillNight : variedStyle.fillDay;
      curbCol = isNight ? variedStyle.curbNight : variedStyle.curbDay;
      stoneDotDark = isNight ? variedStyle.darkNight : variedStyle.darkDay;
      stoneDotLight = isNight ? variedStyle.lightNight : variedStyle.lightDay;
    } else if (path === 'snow_brick') {
      fillCol = isNight ? '#94a3b8' : '#e2edf8';
      curbCol = '#64748b';
      stoneDotDark = 'rgba(100, 116, 139, 0.22)';
      stoneDotLight = 'rgba(255, 255, 255, 0.65)';
    } else if (path === 'queue_gold') {
      fillCol = isNight ? '#7f1d1d' : '#b91c1c';
      curbCol = '#fbbf24';
      stoneDotDark = 'rgba(69, 10, 10, 0.24)';
      stoneDotLight = 'rgba(254, 202, 202, 0.18)';
    } else if (path === 'wood_pier') {
      fillCol = isNight ? '#5c3a21' : '#9a5b2d';
      curbCol = '#4a2c16';
      stoneDotDark = 'rgba(69, 26, 3, 0.26)';
      stoneDotLight = 'rgba(253, 230, 138, 0.16)';
    }

    // Full seamless tile fill when connected, inset softly with rounded corners on unconnected edges!
    const inN = connN ? 1.03 : 0.84;
    const inE = connE ? 1.03 : 0.84;
    const inS = connS ? 1.03 : 0.84;
    const inW = connW ? 1.03 : 0.84;

    const pTop = { x: sx, y: sy + hh * (1 - (inN + inW) * 0.5) };
    const pRight = { x: sx + hw * ((inN + inE) * 0.5), y: sy + hh };
    const pBottom = { x: sx, y: sy + hh * (1 + (inE + inS) * 0.5) };
    const pLeft = { x: sx - hw * ((inS + inW) * 0.5), y: sy + hh };

    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    ctx.beginPath();
    ctx.moveTo(pTop.x, pTop.y);
    ctx.lineTo(pRight.x, pRight.y);
    ctx.lineTo(pBottom.x, pBottom.y);
    ctx.lineTo(pLeft.x, pLeft.y);
    ctx.closePath();
    ctx.fillStyle = fillCol;
    ctx.fill();
    // Rounded stroke in same fillCol softens sharp diamond corners on path ends & bends!
    if (!connN || !connE || !connS || !connW) {
      ctx.strokeStyle = fillCol;
      ctx.lineWidth = Math.max(2, 4.2 * zoom);
      ctx.stroke();
    }

    const cy = sy + hh;
    const accentCol = variedStyle
      ? isNight
        ? (variedStyle.accentNight ?? stoneDotLight)
        : (variedStyle.accentDay ?? stoneDotLight)
      : stoneDotLight;

    if (!variedStyle) {
      // Classic cobblestone / snow_brick / queue_gold / wood_pier pebbles
      ctx.fillStyle = stoneDotDark;
      ctx.beginPath();
      ctx.ellipse(sx - 6 * zoom, cy - 2 * zoom, 3.6 * zoom, 1.8 * zoom, 0, 0, Math.PI * 2);
      ctx.ellipse(sx + 5.5 * zoom, cy + 2.2 * zoom, 3.8 * zoom, 1.8 * zoom, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = stoneDotLight;
      ctx.beginPath();
      ctx.ellipse(sx + 1 * zoom, cy - 3.2 * zoom, 3.0 * zoom, 1.4 * zoom, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (variedStyle.pattern === 'brick') {
      // Isometric staggered brick mortar lines + sunlit brick highlight
      ctx.strokeStyle = stoneDotDark;
      ctx.lineWidth = Math.max(0.85, 1.15 * zoom);
      ctx.beginPath();
      ctx.moveTo(sx - hw * 0.38, cy - hh * 0.14);
      ctx.lineTo(sx + hw * 0.14, cy - hh * 0.66);
      ctx.moveTo(sx - hw * 0.14, cy + hh * 0.66);
      ctx.lineTo(sx + hw * 0.38, cy + hh * 0.14);
      ctx.moveTo(sx - hw * 0.22, cy - hh * 0.22);
      ctx.lineTo(sx + hw * 0.22, cy + hh * 0.22);
      ctx.stroke();
      ctx.fillStyle = stoneDotLight;
      ctx.beginPath();
      ctx.ellipse(sx - 4 * zoom, cy - 1.5 * zoom, 4.2 * zoom, 1.9 * zoom, -0.35, 0, Math.PI * 2);
      ctx.ellipse(sx + 5 * zoom, cy + 2.5 * zoom, 3.8 * zoom, 1.7 * zoom, -0.35, 0, Math.PI * 2);
      ctx.fill();
    } else if (variedStyle.pattern === 'sakura') {
      // Flagstone joints + scattered cherry-blossom petals
      ctx.strokeStyle = stoneDotDark;
      ctx.lineWidth = Math.max(0.9, 1.2 * zoom);
      ctx.beginPath();
      ctx.moveTo(sx - hw * 0.36, cy);
      ctx.lineTo(sx + hw * 0.34, cy - hh * 0.18);
      ctx.moveTo(sx - hw * 0.04, cy - hh * 0.52);
      ctx.lineTo(sx + hw * 0.08, cy + hh * 0.48);
      ctx.stroke();
      const petals: ReadonlyArray<[number, number, boolean]> = [
        [-8, -2, false],
        [6, -4, true],
        [-2, 4, true],
        [9, 2.5, false],
      ];
      for (const [dx, dy, pale] of petals) {
        ctx.fillStyle = pale ? accentCol : stoneDotLight;
        ctx.beginPath();
        ctx.ellipse(sx + dx * zoom, cy + dy * zoom, 2.3 * zoom, 1.3 * zoom, 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (variedStyle.pattern === 'stepping') {
      // Plump rounded limestone stepping stones over velvety emerald moss bed
      const stones: ReadonlyArray<[number, number, number, number]> = [
        [-8.5, -2.5, 5.4, 2.8],
        [6.5, -3.5, 4.8, 2.5],
        [0.5, 0.8, 6.0, 3.1],
        [-5.5, 4.2, 4.6, 2.3],
        [7.5, 3.6, 4.9, 2.4],
      ];
      for (const [dx, dy, rw, rh] of stones) {
        ctx.fillStyle = stoneDotDark;
        ctx.beginPath();
        ctx.ellipse(sx + dx * zoom, cy + (dy + 1.2) * zoom, rw * zoom, rh * zoom, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = stoneDotLight;
        ctx.beginPath();
        ctx.ellipse(sx + dx * zoom, cy + dy * zoom, rw * zoom, rh * zoom, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (variedStyle.pattern === 'bamboo') {
      // Parallel isometric bamboo boardwalk slats with darker culm-node bands
      const alongSE = (connE || connW) && !(connN && connS);
      ctx.strokeStyle = stoneDotDark;
      ctx.lineWidth = Math.max(1, 1.35 * zoom);
      for (const t of [-0.52, -0.18, 0.18, 0.52]) {
        ctx.beginPath();
        if (alongSE) {
          const cxB = sx + t * hw * 0.45;
          const cyB = cy + t * hh * 0.45;
          ctx.moveTo(cxB - hw * 0.36, cyB + hh * 0.36);
          ctx.lineTo(cxB + hw * 0.36, cyB - hh * 0.36);
        } else {
          const cxB = sx + t * hw * 0.45;
          const cyB = cy - t * hh * 0.45;
          ctx.moveTo(cxB - hw * 0.36, cyB - hh * 0.36);
          ctx.lineTo(cxB + hw * 0.36, cyB + hh * 0.36);
        }
        ctx.stroke();
      }
      ctx.strokeStyle = stoneDotLight;
      ctx.lineWidth = Math.max(0.9, 1.15 * zoom);
      ctx.beginPath();
      ctx.moveTo(sx - hw * 0.28, cy);
      ctx.lineTo(sx + hw * 0.28, cy);
      ctx.stroke();
    } else if (variedStyle.pattern === 'checker') {
      // Crisp 2x2 isometric diamond marble checkerboard (2 opposite dark quadrants)
      const qx = hw * 0.42;
      const qy = hh * 0.42;
      ctx.fillStyle = stoneDotDark;
      for (const [ox, oy] of [[0, -qy], [0, qy]] as const) {
        ctx.beginPath();
        ctx.moveTo(sx + ox, cy + oy - qy);
        ctx.lineTo(sx + ox + qx, cy + oy);
        ctx.lineTo(sx + ox, cy + oy + qy);
        ctx.lineTo(sx + ox - qx, cy + oy);
        ctx.closePath();
        ctx.fill();
      }
    } else if (variedStyle.pattern === 'mosaic' || variedStyle.pattern === 'emerald') {
      // Ornamental isometric inner frame + centered jewel/clover diamond
      ctx.strokeStyle = stoneDotDark;
      ctx.lineWidth = Math.max(1.2, 1.8 * zoom);
      ctx.beginPath();
      ctx.moveTo(sx, cy - hh * 0.56);
      ctx.lineTo(sx + hw * 0.56, cy);
      ctx.lineTo(sx, cy + hh * 0.56);
      ctx.lineTo(sx - hw * 0.56, cy);
      ctx.closePath();
      ctx.stroke();
      ctx.fillStyle = stoneDotLight;
      ctx.beginPath();
      ctx.moveTo(sx, cy - hh * 0.26);
      ctx.lineTo(sx + hw * 0.26, cy);
      ctx.lineTo(sx, cy + hh * 0.26);
      ctx.lineTo(sx - hw * 0.26, cy);
      ctx.closePath();
      ctx.fill();
    } else if (variedStyle.pattern === 'leaves') {
      // Multi-colored fallen maple & oak leaves scattered across woodland trail
      const leaves: ReadonlyArray<[number, number, string]> = [
        [-8, -2.2, stoneDotDark],
        [5.5, -3.5, stoneDotLight],
        [-1.5, 2.8, accentCol],
        [8.5, 2.0, stoneDotDark],
        [-7, 4.2, stoneDotLight],
        [2, -0.8, accentCol],
      ];
      for (const [dx, dy, col] of leaves) {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.ellipse(sx + dx * zoom, cy + dy * zoom, 2.9 * zoom, 1.5 * zoom, 0.35, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (variedStyle.pattern === 'pebble' || variedStyle.pattern === 'lavender') {
      // Smooth stream pebbles (+ purple lavender blossoms for lavender_cobble)
      const pebs: ReadonlyArray<[number, number, number, number, string]> = [
        [-8.5, -2.0, 3.8, 2.0, stoneDotLight],
        [-1.5, -4.2, 3.6, 1.9, stoneDotDark],
        [6.5, -2.2, 3.9, 2.0, accentCol],
        [-4.5, 2.6, 4.0, 2.1, accentCol],
        [3.5, 2.8, 3.7, 1.9, stoneDotLight],
        [0.5, -0.4, 3.5, 1.8, stoneDotDark],
      ];
      for (const [dx, dy, rw, rh, col] of pebs) {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.ellipse(sx + dx * zoom, cy + dy * zoom, rw * zoom, rh * zoom, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (variedStyle.pattern === 'carpet') {
      // Imperial scarlet runner with inner gold damask diamond motif
      ctx.strokeStyle = stoneDotLight;
      ctx.lineWidth = Math.max(1.1, 1.5 * zoom);
      ctx.beginPath();
      ctx.moveTo(sx, cy - hh * 0.34);
      ctx.lineTo(sx + hw * 0.34, cy);
      ctx.lineTo(sx, cy + hh * 0.34);
      ctx.lineTo(sx - hw * 0.34, cy);
      ctx.closePath();
      ctx.stroke();
    } else if (variedStyle.pattern === 'hex') {
      // Interlocking golden honeycomb hexagonal outlines
      ctx.strokeStyle = stoneDotDark;
      ctx.lineWidth = Math.max(0.95, 1.3 * zoom);
      for (const [ox, oy] of [[-7, -1.5], [7, -1.5], [0, 3.2]] as const) {
        const hx = sx + ox * zoom;
        const hy = cy + oy * zoom;
        const rx = 5.2 * zoom;
        const ry = 2.8 * zoom;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3;
          const px = hx + Math.cos(a) * rx;
          const py = hy + Math.sin(a) * ry;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fillStyle = stoneDotLight;
        ctx.fill();
        ctx.stroke();
      }
    } else if (variedStyle.pattern === 'rune') {
      // Glowing arcane violet circular & diamond rune sigil
      ctx.strokeStyle = stoneDotLight;
      ctx.lineWidth = Math.max(1.1, 1.5 * zoom);
      ctx.beginPath();
      ctx.ellipse(sx, cy, 8.5 * zoom, 4.4 * zoom, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = accentCol;
      ctx.beginPath();
      ctx.ellipse(sx, cy, 2.6 * zoom, 1.4 * zoom, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (variedStyle.pattern === 'candy') {
      // Pastel macaron wafer quadrants in vanilla icing
      const wafers: ReadonlyArray<[number, number, string]> = [
        [-6.5, -2.0, stoneDotDark],
        [6.5, -2.0, stoneDotLight],
        [-5.5, 3.2, accentCol],
        [5.5, 3.2, stoneDotDark],
      ];
      for (const [dx, dy, col] of wafers) {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.ellipse(sx + dx * zoom, cy + dy * zoom, 4.6 * zoom, 2.3 * zoom, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (variedStyle.pattern === 'ember') {
      // Glowing volcanic magma fissure network across dark basalt
      ctx.strokeStyle = stoneDotDark;
      ctx.lineWidth = Math.max(1.4, 2.1 * zoom);
      ctx.beginPath();
      ctx.moveTo(sx - hw * 0.42, cy - hh * 0.08);
      ctx.lineTo(sx - hw * 0.05, cy + hh * 0.12);
      ctx.lineTo(sx + hw * 0.38, cy - hh * 0.14);
      ctx.moveTo(sx - hw * 0.05, cy + hh * 0.12);
      ctx.lineTo(sx + hw * 0.08, cy + hh * 0.52);
      ctx.stroke();
      ctx.strokeStyle = stoneDotLight;
      ctx.lineWidth = Math.max(0.75, 1.0 * zoom);
      ctx.stroke();
    } else if (variedStyle.pattern === 'shells') {
      // Rippled beach sand + cute pastel sea-shells
      const shells: ReadonlyArray<[number, number, string]> = [
        [-7.5, -1.8, stoneDotDark],
        [6.0, -3.2, stoneDotLight],
        [1.5, 3.0, accentCol],
        [-4.5, 4.0, stoneDotLight],
      ];
      for (const [dx, dy, col] of shells) {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.ellipse(sx + dx * zoom, cy + dy * zoom, 2.8 * zoom, 1.5 * zoom, 0.25, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (variedStyle.pattern === 'log_slices') {
      // Round cedar tree-trunk cross-sections with dark bark & concentric rings
      const logs: ReadonlyArray<[number, number, number, number]> = [
        [-7.5, -1.8, 5.2, 2.8],
        [6.8, -2.6, 4.8, 2.5],
        [0.5, 2.8, 5.6, 3.0],
      ];
      for (const [dx, dy, rw, rh] of logs) {
        ctx.fillStyle = stoneDotDark;
        ctx.beginPath();
        ctx.ellipse(sx + dx * zoom, cy + dy * zoom, (rw + 1.0) * zoom, (rh + 0.6) * zoom, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = stoneDotLight;
        ctx.beginPath();
        ctx.ellipse(sx + dx * zoom, cy + dy * zoom, rw * zoom, rh * zoom, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = accentCol;
        ctx.lineWidth = Math.max(0.7, 0.9 * zoom);
        ctx.beginPath();
        ctx.ellipse(sx + dx * zoom, cy + dy * zoom, rw * 0.55 * zoom, rh * 0.55 * zoom, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (variedStyle.pattern === 'ice') {
      // Faceted glacial crystal tile lines & crisp white ice glint
      ctx.strokeStyle = stoneDotDark;
      ctx.lineWidth = Math.max(0.9, 1.2 * zoom);
      ctx.beginPath();
      ctx.moveTo(sx - hw * 0.40, cy);
      ctx.lineTo(sx + hw * 0.40, cy);
      ctx.moveTo(sx, cy - hh * 0.50);
      ctx.lineTo(sx, cy + hh * 0.50);
      ctx.stroke();
      ctx.fillStyle = stoneDotLight;
      ctx.beginPath();
      ctx.moveTo(sx - 5 * zoom, cy - 3 * zoom);
      ctx.lineTo(sx + 2 * zoom, cy - 5 * zoom);
      ctx.lineTo(sx - 1 * zoom, cy - 1 * zoom);
      ctx.closePath();
      ctx.fill();
    }

    // Draw outer stone curbs / velvet queue ropes ONLY on unconnected borders!
    const curbEdges: Array<[boolean, { x: number; y: number }, { x: number; y: number }]> = [
      [!connN, pTop, pRight],
      [!connE, pRight, pBottom],
      [!connS, pBottom, pLeft],
      [!connW, pLeft, pTop],
    ];
    ctx.strokeStyle = curbCol;
    ctx.lineWidth =
      path === 'queue_gold' || path === 'red_carpet_royal'
        ? Math.max(1.6, 2.3 * zoom)
        : Math.max(1, 1.6 * zoom);
    for (const [isOuter, a, bPt] of curbEdges) {
      if (!isOuter) continue;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(bPt.x, bPt.y);
      ctx.stroke();

      // Golden velvet stanchion posts on Queue Gold!
      if (path === 'queue_gold') {
        ctx.fillStyle = '#fde047';
        ctx.fillRect(a.x - 1.5 * zoom, a.y - 6 * zoom, 3 * zoom, 6 * zoom);
      }
    }
    ctx.restore();
}

export function terrainDrawAutoTiledZooFence(self: IsometricRenderer, 
    sim: ParkSimulation,
    rx0: number,
    ry0: number,
    viewRot: 0 | 1 | 2 | 3,
    sx: number,
    sy: number,
    hw: number,
    hh: number,
    zoom: number
  ): void {
    const ctx = self.ctx;
    const cy = sy + hh;
    const hasFenceRot = (nrx: number, nry: number) => {
      if (nrx < 0 || nry < 0 || nrx >= GRID_SIZE || nry >= GRID_SIZE) return false;
      const { gx: nx, gy: ny } = rotTileToWorldTile(nrx, nry, viewRot);
      return Boolean(sim.grid[ny]?.[nx] && (sim.grid[ny][nx].zooFence || sim.grid[ny][nx].buildingUid !== null));
    };

    // Center stone rune pillar
    ctx.fillStyle = '#78716c';
    ctx.strokeStyle = '#1c1917';
    ctx.lineWidth = 1.4;
    ctx.fillRect(sx - 3 * zoom, cy - 13 * zoom, 6 * zoom, 13 * zoom);
    ctx.strokeRect(sx - 3 * zoom, cy - 13 * zoom, 6 * zoom, 13 * zoom);
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(sx, cy - 15 * zoom, 2.4 * zoom, 0, Math.PI * 2);
    ctx.fill();

    // Connect iron rails to neighboring fence tiles
    const dirs: Array<[boolean, number, number]> = [
      [hasFenceRot(rx0, ry0 - 1), sx + hw * 0.5, sy + hh * 0.5],
      [hasFenceRot(rx0 + 1, ry0), sx + hw * 0.5, sy + hh * 1.5],
      [hasFenceRot(rx0, ry0 + 1), sx - hw * 0.5, sy + hh * 1.5],
      [hasFenceRot(rx0 - 1, ry0), sx - hw * 0.5, sy + hh * 0.5],
    ];
    ctx.strokeStyle = '#27272a';
    ctx.lineWidth = 2.2 * zoom;
    for (const [conn, tx, ty] of dirs) {
      if (!conn) continue;
      ctx.beginPath();
      ctx.moveTo(sx, cy - 9 * zoom);
      ctx.lineTo(tx, ty - 9 * zoom);
      ctx.moveTo(sx, cy - 4 * zoom);
      ctx.lineTo(tx, ty - 4 * zoom);
      ctx.stroke();
    }
}

export function terrainDrawCoasterTrackPiece(self: IsometricRenderer, 
    sim: ParkSimulation,
    rx0: number,
    ry0: number,
    viewRot: 0 | 1 | 2 | 3,
    elev: number,
    sx: number,
    sy: number,
    hw: number,
    hh: number,
    zoom: number
  ): void {
    const ctx = self.ctx;
    const cy = sy + hh - 6 * zoom;

    // Wooden trestle support structure down to ground!
    const supportHeight = (8 + elev * ELEV_PX) * zoom;
    ctx.strokeStyle = '#5c3a21';
    ctx.lineWidth = 2.2 * zoom;
    ctx.beginPath();
    ctx.moveTo(sx - 6 * zoom, cy);
    ctx.lineTo(sx - 6 * zoom, cy + supportHeight);
    ctx.moveTo(sx + 6 * zoom, cy);
    ctx.lineTo(sx + 6 * zoom, cy + supportHeight);
    ctx.stroke();

    const isTrackOrStationRot = (nrx: number, nry: number): { ok: boolean; nElev: number } => {
      if (nrx < 0 || nry < 0 || nrx >= GRID_SIZE || nry >= GRID_SIZE) return { ok: false, nElev: elev };
      const { gx: nx, gy: ny } = rotTileToWorldTile(nrx, nry, viewRot);
      const c = sim.grid[ny]?.[nx];
      if (!c) return { ok: false, nElev: elev };
      if (c.coasterTrack) return { ok: true, nElev: c.elevation };
      if (c.buildingUid) {
        const b = self.buildingMap.get(c.buildingUid);
        const bit = b ? getCatalogItem(b.itemId) : undefined;
        return { ok: Boolean(bit?.isCustomCoasterStation), nElev: c.elevation };
      }
      return { ok: false, nElev: elev };
    };

    const neighbors: Array<[number, number, number, number]> = [
      [rx0, ry0 - 1, sx + hw * 0.5, sy + hh * 0.5],
      [rx0 + 1, ry0, sx + hw * 0.5, sy + hh * 1.5],
      [rx0, ry0 + 1, sx - hw * 0.5, sy + hh * 1.5],
      [rx0 - 1, ry0, sx - hw * 0.5, sy + hh * 0.5],
    ];

    let drewAny = false;
    for (const [nrx, nry, ex, ey] of neighbors) {
      const check = isTrackOrStationRot(nrx, nry);
      if (!check.ok) continue;
      drewAny = true;
      const eDiffPx = ((check.nElev - elev) * ELEV_PX * 0.5) * zoom;
      const targetY = ey - 6 * zoom - eDiffPx;

      // Cross-tie & twin brass rails
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 5 * zoom;
      ctx.beginPath();
      ctx.moveTo(sx, cy);
      ctx.lineTo(ex, targetY);
      ctx.stroke();

      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2 * zoom;
      ctx.beginPath();
      ctx.moveTo(sx - 2 * zoom, cy - 1 * zoom);
      ctx.lineTo(ex - 2 * zoom, targetY - 1 * zoom);
      ctx.moveTo(sx + 2 * zoom, cy + 1 * zoom);
      ctx.lineTo(ex + 2 * zoom, targetY + 1 * zoom);
      ctx.stroke();

      // V3 System #5: Brass Chain-Lift Teeth on uphill slopes!
      if (check.nElev !== elev) {
        ctx.save();
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 1.6 * zoom;
        ctx.setLineDash([2.2 * zoom, 2.2 * zoom]);
        ctx.beginPath();
        ctx.moveTo(sx, cy);
        ctx.lineTo(ex, targetY);
        ctx.stroke();
        ctx.restore();
      }
    }

    if (!drewAny) {
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.ellipse(sx, cy, 9 * zoom, 5 * zoom, 0, 0, Math.PI * 2);
      ctx.fill();
    }
}

export function terrainDrawCoasterVehicleSprite(self: IsometricRenderer, sx: number, sy: number, zoom: number, _flipX: boolean): void {
    const ctx = self.ctx;
    ctx.fillStyle = '#b45309';
    ctx.beginPath();
    ctx.arc(sx, sy, 8 * zoom, 0, Math.PI * 2);
    ctx.fill();
}

export function terrainRebuildHeatmapCache(self: IsometricRenderer, 
    sim: ParkSimulation,
    mode: HeatmapMode,
    unlockedSet: Set<string>,
    now: number
  ): void {
    self.heatmapCacheAt = now;
    self.heatmapCacheMode = mode;
    self.heatmapCacheBuildingCount = sim.state.buildings.length;

    const wonderEmitters: Array<{ cx: number; cy: number; power: number }> = [];
    if (mode === 'wonder') {
      for (const b of sim.state.buildings) {
        const it = getCatalogItem(b.itemId);
        if (!it || it.wonder <= 0) continue;
        wonderEmitters.push({
          cx: b.gx + 0.5,
          cy: b.gy + 0.5,
          power: it.wonder * b.stars,
        });
      }
    }

    for (let gy = 0; gy < GRID_SIZE; gy++) {
      for (let gx = 0; gx < GRID_SIZE; gx++) {
        const cell = sim.grid[gy][gx];
        const idx = gy * GRID_SIZE + gx;
        if (!sim.state.sandboxMode && !unlockedSet.has(cell.zoneId)) {
          self.heatmapCache[idx] = null;
          continue;
        }
        self.heatmapCache[idx] = terrainComputeTileHeatmapColor(self, sim, gx, gy, mode, wonderEmitters);
      }
    }
}

export function terrainComputeTileHeatmapColor(self: IsometricRenderer, 
    sim: ParkSimulation,
    gx: number,
    gy: number,
    mode: HeatmapMode,
    wonderEmitters?: Array<{ cx: number; cy: number; power: number }>
  ): string | null {
    const cell = sim.grid[gy][gx];
    if (mode === 'cleanliness') {
      if (cell.hasLitter) return 'rgba(239, 68, 68, 0.72)';
      // Check backstage shielding / penalty radius
      for (const [uid, ev] of sim.backstageCache.entries()) {
        const hut = self.buildingMap.get(uid);
        if (!hut) continue;
        if (Math.hypot(hut.gx + 1 - gx, hut.gy + 1 - gy) <= 3.8) {
          return ev.isShielded ? 'rgba(16, 185, 129, 0.55)' : 'rgba(239, 68, 68, 0.62)';
        }
      }
      return cell.path !== 'none' ? 'rgba(34, 197, 94, 0.42)' : 'rgba(56, 189, 248, 0.12)';
    }

    if (mode === 'wonder') {
      let score = 0;
      const emitters = wonderEmitters ?? [];
      for (const em of emitters) {
        const dx = em.cx - gx;
        const dy = em.cy - gy;
        if (Math.abs(dx) > 5 || Math.abs(dy) > 5) continue;
        const d = Math.hypot(dx, dy);
        if (d <= 5) score += em.power * (1 - d / 6);
      }
      if (score >= 8) return 'rgba(250, 204, 21, 0.45)';
      if (score >= 3) return 'rgba(56, 189, 248, 0.32)';
      return 'rgba(148, 163, 184, 0.18)';
    }

    if (mode === 'biome') {
      for (const [uid, bio] of sim.biomeCache.entries()) {
        const hab = self.buildingMap.get(uid);
        if (!hab) continue;
        if (Math.hypot(hab.gx + 1 - gx, hab.gy + 1 - gy) <= 4) {
          return bio.score >= 80
            ? 'rgba(34, 197, 94, 0.45)'
            : bio.score >= 55
              ? 'rgba(250, 204, 21, 0.38)'
              : 'rgba(248, 113, 113, 0.42)';
        }
      }
      return null;
    }

    return null;
}

export function terrainDrawDiamondOutline(self: IsometricRenderer, 
    sx: number,
    sy: number,
    hw: number,
    hh: number,
    fill: string,
    stroke: string
  ): void {
    const ctx = self.ctx;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + hw, sy + hh);
    ctx.lineTo(sx, sy + hh * 2);
    ctx.lineTo(sx - hw, sy + hh);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.stroke();
}

export function terrainRectScreenCorners(self: IsometricRenderer, 
    gx: number,
    gy: number,
    bw: number,
    bh: number,
    cam: Camera,
    viewW: number,
    viewH: number,
    zOff: number
  ): {
    pTop: { sx: number; sy: number };
    pRight: { sx: number; sy: number };
    pBottom: { sx: number; sy: number };
    pLeft: { sx: number; sy: number };
  } {
    const { rx0, ry0, rbw, rbh } = rotateGridRect(gx, gy, bw, bh, cam.viewRot ?? 0);
    const toScreen = (rx: number, ry: number) => {
      const wx = (rx - ry) * (TILE_W * 0.5);
      const wy = (rx + ry) * (TILE_H * 0.5);
      return {
        sx: viewW * 0.5 + (wx - cam.x) * cam.zoom,
        sy: viewH * 0.5 + (wy - zOff - cam.y) * cam.zoom,
      };
    };
    return {
      pTop: toScreen(rx0, ry0),
      pRight: toScreen(rx0 + rbw, ry0),
      pBottom: toScreen(rx0 + rbw, ry0 + rbh),
      pLeft: toScreen(rx0, ry0 + rbh),
    };
}

export function terrainDrawLockedForestProp(self: IsometricRenderer, 
    prop: LockedSceneryProp,
    sx: number,
    sy: number,
    zoom: number,
    shadowVec: { dx: number; dy: number; alpha: number },
    isNight: boolean,
    isWinter = false
  ): void {
    const rawSp = self.sprites.get(prop.spriteKey);
    if (!rawSp) return;
    const ctx = self.ctx;
    const isGroundCover =
      prop.spriteKey === 'env_flower_patch' ||
      prop.spriteKey === 'env_bush_flowers' ||
      prop.spriteKey === 'env_mossy_rock' ||
      prop.spriteKey === 'yule_holly_hedgerow' ||
      prop.spriteKey === 'yule_snowdrop_moss_log' ||
      prop.spriteKey === 'yule_edelweiss_alpine_rockery' ||
      prop.spriteKey === 'yule_puffskein_snowballs';
    const isRigidProp =
      prop.spriteKey === 'env_mossy_rock' ||
      prop.spriteKey === 'yule_hogsmeade_twin_lamp' ||
      prop.spriteKey === 'yule_hogsmeade_arch' ||
      prop.spriteKey === 'yule_snowy_signpost' ||
      prop.spriteKey === 'yule_butterbeer_hot_cart' ||
      prop.spriteKey === 'yule_roasted_chestnut_stand' ||
      prop.spriteKey === 'yule_owl_post_box' ||
      prop.spriteKey === 'yule_hedwig_gift_sleigh' ||
      prop.spriteKey === 'yule_burrow_gnome_snowman' ||
      prop.spriteKey === 'yule_poinsettia_tiered_stand' ||
      prop.spriteKey === 'yule_puffskein_snowballs';
    const baseW = (isGroundCover ? 36 : 58) * prop.scale * zoom;
    const drawH = baseW * (rawSp.height / rawSp.width);
    const sp = self.sprites.getMip(prop.spriteKey, baseW * self.dpr) ?? rawSp;

    ctx.save();
    // Soft dappled forest / winter snow canopy shadow
    ctx.fillStyle = isNight
      ? 'rgba(10, 14, 28, 0.28)'
      : isWinter
        ? 'rgba(44, 72, 110, 0.22)'
        : 'rgba(34, 62, 28, 0.2)';
    ctx.beginPath();
    ctx.ellipse(
      sx + shadowVec.dx * 0.35 * zoom,
      sy + 1.5 * zoom,
      baseW * 0.36,
      baseW * 0.17,
      0,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Warm Christmas lantern & fairy-light glow on scenic festive landmarks!
    const isWarmYuleLandmark =
      prop.spriteKey === 'yule_great_hall_tree' ||
      prop.spriteKey === 'yule_hogsmeade_twin_lamp' ||
      prop.spriteKey === 'yule_hogsmeade_arch' ||
      prop.spriteKey === 'yule_butterbeer_hot_cart' ||
      prop.spriteKey === 'yule_roasted_chestnut_stand' ||
      prop.spriteKey === 'yule_ribbon_house_pine';
    const isIcyYuleLandmark =
      prop.spriteKey === 'yule_blue_spruce_starlight' ||
      prop.spriteKey === 'yule_birch_fairy_grove' ||
      prop.spriteKey === 'yule_glowing_puffapod_bush';
    if (isWarmYuleLandmark || isIcyYuleLandmark) {
      const pulse = self.reducedMotion
        ? 1
        : 0.9 + 0.1 * Math.sin(self.tick * 0.06 + prop.gx * 1.7 + prop.gy);
      const glowR = baseW * (prop.spriteKey === 'yule_great_hall_tree' ? 0.68 : 0.56) * pulse;
      const glowY = sy - drawH * 0.48;
      const g = ctx.createRadialGradient(sx, glowY, 2, sx, glowY, glowR);
      if (isIcyYuleLandmark) {
        g.addColorStop(0, isNight ? 'rgba(125, 211, 252, 0.46)' : 'rgba(186, 230, 253, 0.28)');
        g.addColorStop(1, 'rgba(125, 211, 252, 0)');
      } else {
        g.addColorStop(0, isNight ? 'rgba(253, 224, 71, 0.52)' : 'rgba(254, 240, 138, 0.32)');
        g.addColorStop(0.55, isNight ? 'rgba(251, 146, 60, 0.24)' : 'rgba(251, 191, 36, 0.12)');
        g.addColorStop(1, 'rgba(251, 191, 36, 0)');
      }
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(sx, glowY, glowR, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2.5D Traveling Wind Gust Shear: roots stay planted on soil while canopy sways organically!
    const windWave =
      self.reducedMotion || isRigidProp
        ? 0
        : Math.sin(self.tick * 0.036 - prop.gx * 0.28 - prop.gy * 0.19) *
          (isGroundCover ? 0.024 : 0.042);
    ctx.translate(sx, sy + 4 * zoom);
    if (windWave !== 0) {
      ctx.transform(1, 0, windWave, 1, 0, 0);
    }
    if (prop.flipX) ctx.scale(-1, 1);
    ctx.globalAlpha = isNight ? 0.92 : 0.98;
    ctx.drawImage(sp, -baseW * 0.5, -drawH, baseW, drawH);
    ctx.restore();
}

/**
 * AAA Scenic 2.5D Arched Mossy / Snowy Stone Bridge spanning River Ottery crossings (`gy = 22` & `gy = 34`),
 * complete with foaming whitewater mist & river-boulder abutments (Mockup 1).
 */
export function terrainDrawScenicRiverBridge(
  self: IsometricRenderer,
  gxCenter: number,
  gyCenter: number,
  elev: number,
  cam: Camera,
  viewW: number,
  viewH: number,
  isNight: boolean,
  isWinter = false
): void {
  const rawBridge = self.sprites.get('hogsmeade_stone_bridge');
  if (!rawBridge) return;
  const ctx = self.ctx;
  const zoom = cam.zoom;
  const pt = gridToScreen(gxCenter, gyCenter, cam, viewW, viewH, elev * ELEV_PX);
  const drawW = TILE_W * 2.58 * zoom;
  const drawH = drawW * (rawBridge.height / rawBridge.width);
  const sp = self.sprites.getMip('hogsmeade_stone_bridge', drawW * self.dpr) ?? rawBridge;

  ctx.save();
  // 1. Foaming whitewater / icy winter mist & shimmering turquoise arch reflection beneath bridge
  const mistPulse = self.reducedMotion ? 1 : 0.88 + Math.sin(self.tick * 0.06 + gyCenter) * 0.12;
  const mistGrad = ctx.createRadialGradient(
    pt.sx,
    pt.sy + 6 * zoom,
    4 * zoom,
    pt.sx,
    pt.sy + 6 * zoom,
    drawW * 0.46
  );
  mistGrad.addColorStop(
    0,
    isNight ? `rgba(165, 243, 252, ${0.28 * mistPulse})` : `rgba(255, 255, 255, ${0.62 * mistPulse})`
  );
  mistGrad.addColorStop(0.55, isNight ? 'rgba(56, 189, 248, 0.14)' : 'rgba(224, 247, 250, 0.34)');
  mistGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = mistGrad;
  ctx.beginPath();
  ctx.ellipse(pt.sx, pt.sy + 6 * zoom, drawW * 0.46, drawW * 0.22, 0, 0, Math.PI * 2);
  ctx.fill();

  // 2. Bridge arch shadow cast into river current
  ctx.fillStyle = isNight ? 'rgba(8, 22, 38, 0.44)' : 'rgba(14, 58, 72, 0.34)';
  ctx.beginPath();
  ctx.ellipse(pt.sx + 4 * zoom, pt.sy + 9 * zoom, drawW * 0.38, drawW * 0.16, 0, 0, Math.PI * 2);
  ctx.fill();

  // 3. 2.5D Painted Arched Stone Bridge Sprite
  const rotMod = (cam.viewRot ?? 0) % 4;
  ctx.save();
  ctx.translate(pt.sx, pt.sy + drawH * 0.34);
  if (rotMod === 1 || rotMod === 3) {
    ctx.scale(-1, 1);
  }
  ctx.drawImage(sp, -drawW * 0.5, -drawH, drawW, drawH);

  // Soft snow-cap cushions along arched stone bridge parapet in winter!
  if (isWinter) {
    ctx.strokeStyle = isNight ? 'rgba(219, 234, 254, 0.78)' : 'rgba(255, 255, 255, 0.94)';
    ctx.lineWidth = Math.max(2.2, 3.8 * zoom);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-drawW * 0.38, -drawH * 0.44);
    ctx.quadraticCurveTo(0, -drawH * 0.68, drawW * 0.38, -drawH * 0.44);
    ctx.stroke();
  }
  ctx.restore();
  ctx.restore();
}

/**
 * AAA Chunky 2.5D Isometric Stacked Grey-Limestone & Moss / Snow-Capped Dry-Stone Homestead Wall Segment
 * (depth-sorted in `renderer.ts` along the River Ottery bank & Hang Sóc homestead terraces — Mockup 1).
 */
export function terrainDrawSculptedHomesteadWallSeg(
  self: IsometricRenderer,
  gx: number,
  gy: number,
  elev: number,
  axis: 'ew' | 'ns',
  isGatePost: boolean,
  cam: Camera,
  viewW: number,
  viewH: number,
  isNight: boolean,
  isWinter = false
): void {
  const ctx = self.ctx;
  const zoom = cam.zoom;
  const zOff = elev * ELEV_PX;
  const p = rotatedTileDiamondToScreen(gx, gy, cam, viewW, viewH, zOff);
  const hw = TILE_W * 0.5 * zoom;
  const hh = TILE_H * 0.5 * zoom;

  const viewRot = cam.viewRot ?? 0;
  // Project axis in rotated isometric view so walls stay glued to tile spine at any rotation!
  const alongRightEdge =
    (axis === 'ew' && (viewRot === 0 || viewRot === 2)) ||
    (axis === 'ns' && (viewRot === 1 || viewRot === 3));

  const ax = alongRightEdge ? p.sx - hw * 0.52 : p.sx + hw * 0.52;
  const ay = p.sy + hh * 0.48;
  const bx = alongRightEdge ? p.sx + hw * 0.52 : p.sx - hw * 0.52;
  const by = p.sy + hh * 1.52;

  const wallH = Math.max(8, 15.5 * zoom);
  const outlineCol = isNight ? '#1c1b26' : '#382618';
  const wallFaceDark = isNight ? '#505368' : '#857a6e';
  const wallFaceLight = isNight ? '#686b82' : '#aba092';
  const wallCapLight = isWinter
    ? isNight
      ? '#b8cae3'
      : '#f8fbff'
    : isNight
      ? '#9397b0'
      : '#ebe3d5';
  const mossDark = isWinter
    ? isNight
      ? '#94a8c6'
      : '#cbd5e1'
    : isNight
      ? '#1f5438'
      : '#3f8f29';
  const mossBright = isWinter
    ? isNight
      ? '#dbeafe'
      : '#ffffff'
    : isNight
      ? '#388558'
      : '#87dc42';

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  if (isGatePost) {
    const cx = (ax + bx) * 0.5;
    const cy = (ay + by) * 0.5;
    const pw = Math.max(7, 12.5 * zoom);
    const ph = wallH * 1.32;

    // Ground shadow
    ctx.fillStyle = isNight
      ? 'rgba(8, 12, 24, 0.52)'
      : isWinter
        ? 'rgba(38, 64, 102, 0.32)'
        : 'rgba(34, 48, 22, 0.38)';
    ctx.beginPath();
    ctx.ellipse(cx + 3 * zoom, cy + 3 * zoom, pw * 0.85, pw * 0.45, 0, 0, Math.PI * 2);
    ctx.fill();

    // Stone Gate Pillar body
    ctx.fillStyle = wallFaceLight;
    ctx.strokeStyle = outlineCol;
    ctx.lineWidth = Math.max(1.1, 1.65 * zoom);
    ctx.beginPath();
    ctx.roundRect(cx - pw * 0.5, cy - ph, pw, ph + 2 * zoom, 3.2 * zoom);
    ctx.fill();
    ctx.stroke();

    // Horizontal course mortar lines
    ctx.strokeStyle = isNight ? 'rgba(24, 24, 38, 0.65)' : 'rgba(56, 38, 24, 0.55)';
    ctx.lineWidth = Math.max(0.9, 1.2 * zoom);
    ctx.beginPath();
    ctx.moveTo(cx - pw * 0.46, cy - ph * 0.62);
    ctx.lineTo(cx + pw * 0.46, cy - ph * 0.62);
    ctx.moveTo(cx - pw * 0.46, cy - ph * 0.28);
    ctx.lineTo(cx + pw * 0.46, cy - ph * 0.28);
    ctx.stroke();

    // Rounded limestone capstone + moss / snow cushion
    ctx.fillStyle = wallCapLight;
    ctx.strokeStyle = outlineCol;
    ctx.lineWidth = Math.max(1.1, 1.55 * zoom);
    ctx.beginPath();
    ctx.ellipse(cx, cy - ph, pw * 0.62, pw * 0.36, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = mossDark;
    ctx.beginPath();
    ctx.ellipse(cx - 1.2 * zoom, cy - ph - 0.8 * zoom, pw * 0.44, pw * 0.25, 0, 0, Math.PI * 2);
    ctx.fill();
    if (!isNight || isWinter) {
      ctx.fillStyle = mossBright;
      ctx.beginPath();
      ctx.ellipse(cx - 1.5 * zoom, cy - ph - 1.3 * zoom, pw * 0.32, pw * 0.17, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    if (isWinter) {
      // Festive holly wreath berry accent on gate pillar!
      ctx.fillStyle = '#15803d';
      ctx.beginPath();
      ctx.ellipse(cx + 1.8 * zoom, cy - ph * 0.78, 2.8 * zoom, 1.5 * zoom, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.arc(cx + 1.8 * zoom, cy - ph * 0.78, 1.35 * zoom, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    return;
  }

  // Normal orthogonal thickness vector for chunky 3D wall top coping!
  const nx = alongRightEdge ? -4.2 * zoom : 4.2 * zoom;
  const ny = -2.2 * zoom;

  // 1. Cast shadow on sunlit grass / snow
  ctx.strokeStyle = isNight
    ? 'rgba(8, 12, 24, 0.54)'
    : isWinter
      ? 'rgba(38, 64, 102, 0.32)'
      : 'rgba(30, 52, 20, 0.38)';
  ctx.lineWidth = Math.max(5, 9.5 * zoom);
  ctx.beginPath();
  ctx.moveTo(ax + 3.2 * zoom, ay + 3.2 * zoom);
  ctx.lineTo(bx + 3.2 * zoom, by + 3.2 * zoom);
  ctx.stroke();

  // 2. Front 3D stacked-boulder extrusion face
  ctx.fillStyle = alongRightEdge ? wallFaceLight : wallFaceDark;
  ctx.strokeStyle = outlineCol;
  ctx.lineWidth = Math.max(1.1, 1.6 * zoom);
  ctx.beginPath();
  ctx.moveTo(ax, ay + 1.5 * zoom);
  ctx.lineTo(bx, by + 1.5 * zoom);
  ctx.lineTo(bx, by - wallH);
  ctx.lineTo(ax, ay - wallH);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // 3. Individual rounded dry-stone courses & mortar seams
  ctx.strokeStyle = isNight ? 'rgba(24, 24, 38, 0.7)' : 'rgba(56, 38, 24, 0.62)';
  ctx.lineWidth = Math.max(0.9, 1.25 * zoom);
  ctx.beginPath();
  ctx.moveTo(ax, ay - wallH * 0.48);
  ctx.lineTo(bx, by - wallH * 0.48);
  for (const tJ of [0.25, 0.54, 0.8]) {
    const jx = ax + (bx - ax) * tJ;
    const jy = ay + (by - ay) * tJ;
    ctx.moveTo(jx, jy + 1.2 * zoom);
    ctx.lineTo(jx, jy - wallH * 0.48);
    const jx2 = ax + (bx - ax) * (tJ - 0.12);
    const jy2 = ay + (by - ay) * (tJ - 0.12);
    ctx.moveTo(jx2, jy2 - wallH * 0.48);
    ctx.lineTo(jx2, jy2 - wallH);
  }
  ctx.stroke();

  // 4. Chunky 3D Bevelled Cream-Limestone / Snow-Blanketed Top Capstone Coping Quad
  ctx.fillStyle = wallCapLight;
  ctx.strokeStyle = outlineCol;
  ctx.lineWidth = Math.max(1.05, 1.5 * zoom);
  ctx.beginPath();
  ctx.moveTo(ax, ay - wallH);
  ctx.lineTo(bx, by - wallH);
  ctx.lineTo(bx + nx, by - wallH + ny);
  ctx.lineTo(ax + nx, ay - wallH + ny);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // 5. Plump Snow-Cap Cushions & Icicles (Winter) OR Velvet-Emerald Moss Cushions (Summer)
  const seed = (gx * 17 + gy * 31) % 5;
  for (const mT of [0.24, 0.68]) {
    if (seed === 2 && mT > 0.5) continue;
    const mx = ax + (bx - ax) * mT + nx * 0.42;
    const my = ay + (by - ay) * mT - wallH + ny * 0.42;
    ctx.fillStyle = mossDark;
    ctx.beginPath();
    ctx.ellipse(mx, my, 5.8 * zoom, 2.6 * zoom, alongRightEdge ? 0.22 : -0.22, 0, Math.PI * 2);
    ctx.fill();
    if (!isNight || isWinter) {
      ctx.fillStyle = mossBright;
      ctx.beginPath();
      ctx.ellipse(mx - 0.9 * zoom, my - 0.6 * zoom, 3.8 * zoom, 1.65 * zoom, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    if (isWinter && mT < 0.5 && seed <= 2) {
      // Delicate crystal icicle hanging off the stone coping!
      const ix = ax + (bx - ax) * 0.44;
      const iy = ay + (by - ay) * 0.44 - wallH + 1.0 * zoom;
      ctx.fillStyle = isNight ? 'rgba(186, 230, 253, 0.8)' : 'rgba(224, 242, 254, 0.96)';
      ctx.beginPath();
      ctx.moveTo(ix - 1.5 * zoom, iy);
      ctx.lineTo(ix + 1.5 * zoom, iy);
      ctx.lineTo(ix, iy + 5.6 * zoom);
      ctx.closePath();
      ctx.fill();
    }
  }
  // Base snow-drift cushion (winter) or grass tuft (summer) hugging stone foot
  const fx = (ax + bx) * 0.5;
  const fy = (ay + by) * 0.5 + 1.8 * zoom;
  ctx.fillStyle = isWinter
    ? isNight
      ? '#b8cae3'
      : '#ffffff'
    : isNight
      ? '#24593c'
      : '#4fa330';
  ctx.beginPath();
  ctx.ellipse(fx, fy, 4.8 * zoom, 2.0 * zoom, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}
