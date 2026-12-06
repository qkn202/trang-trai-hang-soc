import { drawAmbientWildlifeOverlay } from './ambientWildlife';
import {
  FARM_CROPS,
  FARM_GOODS,
  formatDurationCountdownVi,
  getCatalogItem,
  PASTURE_ANIMALS,
} from '../data/catalog';
import { getZonePuzzleStarCost } from '../data/match3Levels';
import { getZoneById, GRID_SIZE, ZONES } from '../data/zones';
import { sampleCoasterTrainPositions } from '../sim/coaster';
import { getGardenHelpMetaVi, getPresetNoteMeta } from '../sim/neighborSocial';
import type { ParkSimulation } from '../sim/simulation';
import { STROLL_ROBE_WARDROBE } from '../sim/villagerGiftsPetAndStroll';
import { getBuildingGates } from '../sim/zooAndBackstage';
import {
  CatalogItem,
  ConnectablePlotGroup,
  FarmCropId,
  HeatmapMode,
  HomeOwlLanternMark,
  NeighborGardenHelpKind,
  PastureAnimalId,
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
  drawHayDayDiegeticWorldOverlay,
  HayDaySwipeVisualState,
} from './hayDayWorldOverlay';

import {
  InWorldTimerBadgeInfo,
  InWorldTimerKind,
  JuiceEventKind,
  LockedSceneryProp,
  MAX_WEATHER_PARTICLES,
  ScreenHotspot,
  TERRAIN_PALETTE,
  TopologicalDrawCmd,
  WINTER_VALLEY_CHRISTMAS_SPOTS,
  buildLockedSceneryCatalog,
  computeVisibleRotatedTileWindow,
  computeWeatherParticleBudget,
  isTouchOrIOSDevice,
  resolveBuildingInWorldTimerInfo,
  resolveWinterScenerySpriteKey,
  rotTileToWorldTile,
} from "./rendererShared";
export {
  JuiceFX,
  MAX_WEATHER_PARTICLES,
  buildLockedSceneryCatalog,
  computeAdaptiveDprCap,
  computeVisibleRotatedTileWindow,
  computeWeatherParticleBudget,
  isTouchOrIOSDevice,
  resolveBuildingInWorldTimerInfo,
  rotTileToWorldTile,
  TERRAIN_PALETTE,
} from "./rendererShared";
export type {
  InWorldTimerBadgeInfo,
  InWorldTimerKind,
  JuiceEventKind,
  LockedSceneryProp,
  ScreenHotspot,
  TopologicalDrawCmd,
} from "./rendererShared";

import {
  terrainDrawSkyBackdrop,
  terrainDrawFloatingIslandRim,
  terrainRenderGroundTilesLayer,
  terrainDrawCachedOrLiveGround,
  terrainDrawScrollingCloudShadows,
  terrainDrawAutoTiledPath,
  terrainDrawAutoTiledZooFence,
  terrainDrawCoasterTrackPiece,
  terrainDrawCoasterVehicleSprite,
  terrainRebuildHeatmapCache,
  terrainComputeTileHeatmapColor,
  terrainDrawDiamondOutline,
  terrainRectScreenCorners,
  terrainDrawLockedForestProp,
  terrainDrawScenicRiverBridge,
  terrainDrawSculptedHomesteadWallSeg,
} from './renderTerrain';

import {
  waterDrawOrganicWaterShorelines,
  waterDrawSeamlessWaterDetails,
} from './renderWater';

import {
  buildingsGetCropIconImage,
  buildingsDrawPlacedBuilding,
  buildingsDrawGateIndicators,
  buildingsDrawStarArchitecturalEvolution,
  buildingsDrawLiveBuildingAnimations,
  buildingsComputePlotConnMask,
  buildingsDrawBuildingBaseGrassTufts,
  buildingsDrawMarbleBenchProp,
  buildingsDrawFloatingCandlesProp,
  buildingsDrawHouseBannerProp,
  drawWinterAssetLiveEffects,
  buildingsDrawPatronusLanternProp,
  buildingsDrawSynergyLinks,
} from './renderBuildings';

import {
  cropsDrawEmptyPlotSeedCue,
  cropsDrawEmptyPastureAnimalCue,
  cropsGetPlotFurrowGrid,
  cropsDrawFarmlandSeedlings,
  cropsGetPlotClusterGrid,
  cropsDrawFarmlandCropRows,
  cropsDrawHarvestBubble,
  cropsDrawInWorldWaitTimers,
  cropsDrawInWorldTimerPill,
  cropsDrawNeighborVisitOverlays,
  cropsDrawHomeOwlLanternMarks,
  cropsDrawTutorialWorldTarget,
  cropsDrawHarvestOverflowPill,
  cropsDrawGhostPlacement,
  cropsDrawLockedZonePlaque,
} from './renderCropsAndTimers';

import {
  entitiesGetCompletionPop,
  entitiesDrawCompletionShockwave,
  entitiesDrawCompletionSparkles,
  entitiesCollectOwlPostParcel,
  entitiesGetSunShadowVector,
  entitiesSortDrawablesTopological,
  entitiesDrawSkyFireworks,
  entitiesDrawEscapedCreature,
  entitiesDrawValleyVillager,
  entitiesDrawRadialGlow,
  entitiesDrawNightCandlelightPass,
  entitiesDrawWeatherParticles,
  entitiesDrawAndTickOwlPostEvent,
  entitiesDrawGoldenAtmosphereAndVignette,
  entitiesDrawHarvestBloom,
  entitiesDrawDayNightLightLayer,
  entitiesRenderMinimap,
} from './renderEntitiesAndWeather';
import {
  PresentationCeilingController,
  resolveSeasonFromDayCount,
} from './presentationCeiling';
import {
  createBeastLocomotionPose,
  evaluateMovingBeastPose,
  getBeastAnimationSet,
} from './beastLocomotion';

const ROAMING_PET_POSE_SCRATCH = createBeastLocomotionPose();
const ZERO_SHAKE = { x: 0, y: 0 };
const UNIT_SQUASH_SCALE = { sx: 1, sy: 1 };
export const SQUASH_DURATION_MS = 460;

export class IsometricRenderer {
  public canvas: HTMLCanvasElement;
  public ctx: CanvasRenderingContext2D;
  public sprites: SpriteRegistry;
  public presentation = new PresentationCeilingController();
  public dpr = 1;
  public adaptiveDprCap = isTouchOrIOSDevice() ? 1.5 : 2;
  private resizeObserver: ResizeObserver | null = null;
  private reducedMotionMq: MediaQueryList | null = null;
  private readonly handleReducedMotionChange = (ev: MediaQueryListEvent): void => {
    this.reducedMotion = ev.matches;
    this.juiceFx?.setReducedMotion(ev.matches);
  };
  private observedCssW = 0;
  private observedCssH = 0;
  private viewCssW = 0;
  private viewCssH = 0;
  public hotspots: ScreenHotspot[] = [];
  public particles: Array<{ x: number; y: number; r: number; vy: number; vx: number; hue: string }> = [];
  public rainStreaks: Array<{ x: number; y: number; len: number; speed: number }> = [];
  public skyClouds: Array<{ x: number; y: number; scale: number; speed: number; alpha: number }> = [];
  public tick = 0;
  public frameTimeScale = 1;
  private cachedBarnAnchor: { x: number; y: number; fromDom: boolean } | null = null;
  public buildingMap = new Map<string, PlacedBuilding>();
  public heatmapCache: Array<string | null> = new Array(GRID_SIZE * GRID_SIZE).fill(null);
  public heatmapCacheAt = 0;
  public heatmapCacheMode: HeatmapMode = 'none';
  public heatmapCacheBuildingCount = -1;
  public reducedMotion = false;
  public juiceFx: JuiceFX;
  public harvestBloom: { x: number; y: number; startedAt: number } | null = null;
  private prevRipePlots = new Set<string>();
  private nextRipePlots = new Set<string>();
  private prevRipeSceneKey = '';
  private cachedUnlockedZonesSet = new Set<string>();
  private cachedUnlockedZonesSig = '';
  private drawListScratch: TopologicalDrawCmd[] = [];
  public activeSeedBrushCropId: FarmCropId | null = null;
  public activePastureBrushAnimalId: PastureAnimalId | null = null;
  public activeMovingUid: string | null = null;
  public hayDaySwipeVisual: HayDaySwipeVisualState | null = null;
  public ghostConnectableRect: {
    gx: number;
    gy: number;
    bw: number;
    bh: number;
    elev: number;
    group: ConnectablePlotGroup;
  } | null = null;

  public getCropIconImage(cropId: FarmCropId): CanvasImageSource | undefined { return buildingsGetCropIconImage(this, cropId); }

  // Tactile Squash-and-Stretch spring physics map (entity id -> trigger timestamp ms)
  public squashMap = new Map<string, number>();

  /** Optional callback fired whenever parabolic harvest crop/good flights reach the Barn HUD anchor. */
  public onBarnHarvestFlightArrive: ((arrivedCount: number) => void) | null = null;

  // "Just finished building!" celebration pops (entity id -> trigger timestamp ms).
  // These give the player the one dopamine beat the park was missing: the
  // moment a construction site turns into a working building.
  public completionPopMap = new Map<string, number>();

  // Offscreen Viewport-Overscan Static Ground Cache for 60fps rendering at ALL zoom levels
  public groundCacheCanvas: HTMLCanvasElement | null = null;
  public groundCacheKey = '';
  public groundCacheCamX = 0;
  public groundCacheCamY = 0;
  public groundCacheZoom = 0;
  public groundCacheLogicalW = 0;
  public groundCacheLogicalH = 0;
  public groundCacheReqDpr = 1;
  public groundCacheLastLiveZoom = 0;
  public groundCacheZoomStableFrames = 10;

  // Offscreen static caches for corner minimap & 0.5x golden atmosphere/vignette
  public minimapCacheCanvas: HTMLCanvasElement | null = null;
  public minimapCacheKey = '';
  public atmosCacheCanvas: HTMLCanvasElement | null = null;
  public atmosCacheKey = '';
  public dayNightGradCache: { key: string; grad: CanvasGradient } | null = null;

  // Pre-smoothed organic lake shoreline loops (recomputed only when the
  // map layout changes, keyed by state revision).
  public waterLoops: WaterLoop[] = [];
  public waterLoopsRevision = -1;
  private lockedScenery: LockedSceneryProp[] = buildLockedSceneryCatalog();

  // Owl Post Delivery & Storm Lightning state
  public lightningFlashAlpha = 0;
  public nextLightningAt = 0;
  public nextOwlSpawnAt = 0;
  public owlFlight: {
    startedAt: number;
    durationMs: number;
    startGx: number;
    startGy: number;
    dropGx: number;
    dropGy: number;
    endGx: number;
    endGy: number;
    dropped: boolean;
  } | null = null;
  public owlParcel: {
    gx: number;
    gy: number;
    droppedAt: number;
    expiresAt: number;
  } | null = null;
  public owlCollectBurst: { gx: number; gy: number; startedAt: number } | null = null;

  constructor(canvas: HTMLCanvasElement, sprites: SpriteRegistry) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    this.sprites = sprites;

    const mq =
      typeof window !== 'undefined'
        ? window.matchMedia?.('(prefers-reduced-motion: reduce)')
        : undefined;
    if (mq) {
      this.reducedMotionMq = mq;
      this.reducedMotion = mq.matches;
      mq.addEventListener?.('change', this.handleReducedMotionChange);
    }

    this.juiceFx = new JuiceFX({ reducedMotion: this.reducedMotion });

    if (
      typeof ResizeObserver !== 'undefined' &&
      typeof Element !== 'undefined' &&
      canvas instanceof Element
    ) {
      this.resizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const cr = entry.contentRect;
          if (cr.width > 0 && cr.height > 0) {
            if (this.observedCssW !== cr.width || this.observedCssH !== cr.height) {
              this.cachedBarnAnchor = null;
            }
            this.observedCssW = cr.width;
            this.observedCssH = cr.height;
          }
        }
      });
      this.resizeObserver.observe(canvas);
    }

    for (let i = 0; i < MAX_WEATHER_PARTICLES; i++) {
      this.particles.push({
        x: Math.random(),
        y: Math.random(),
        r: 1.4 + Math.random() * 2.4,
        vy: 0.0008 + Math.random() * 0.0016,
        vx: (Math.random() - 0.5) * 0.0006,
        hue: i % 3 === 0 ? '#fde68a' : '#f8fafc',
      });
    }

    for (let i = 0; i < 120; i++) {
      this.rainStreaks.push({
        x: Math.random(),
        y: Math.random(),
        len: 14 + Math.random() * 14,
        speed: 0.018 + Math.random() * 0.014,
      });
    }

    for (let i = 0; i < 8; i++) {
      this.skyClouds.push({
        x: i / 8 + Math.random() * 0.08,
        y: 0.06 + (i % 3) * 0.065 + Math.random() * 0.025,
        scale: 0.75 + (i % 3) * 0.28,
        speed: 0.00018 + (i % 4) * 0.00006,
        alpha: 0.42 + (i % 3) * 0.14,
      });
    }
  }

  public triggerSquash(id: string): void {
    if (this.reducedMotion) return;
    this.squashMap.set(id, Date.now());
  }

  /** Marks a building as just finishing construction, so the next few
   *  render frames show a brief sparkle shockwave + springy pop-in. */
  public triggerCompletionPop(uid: string): void {
    if (this.reducedMotion) return;
    this.completionPopMap.set(uid, Date.now());
    this.notifyJuice('levelup');
  }

  /** Triggers a shake-free celebratory burst + confetti ribbons when the player cuts a ribbon! */
  public triggerRibbonUnveilPop(uid: string, sx?: number, sy?: number): void {
    if (this.reducedMotion) return;
    this.completionPopMap.set(uid, Date.now());
    const cx = sx ?? this.canvas.clientWidth * 0.5;
    const cy = sy ?? this.canvas.clientHeight * 0.5;
    this.harvestBloom = { x: cx, y: cy, startedAt: Date.now() };
    this.juiceFx.addFlash('#fde047', 0.24, 380);
    this.juiceFx.emitConfetti(cx, cy, 42, ['🎀', '✨', '🎉', '🌟', '🥧']);
  }

  public getJuiceFX(): JuiceFX {
    return this.juiceFx;
  }

  /** Returns the canvas-local CSS pixel center of the Barn HUD button for parabolic crop flights. */
  public getBarnHudAnchor(): { x: number; y: number } {
    if (this.cachedBarnAnchor?.fromDom) {
      return this.cachedBarnAnchor;
    }
    const viewW = this.viewCssW || this.canvas.clientWidth || 1024;
    const viewH = this.viewCssH || this.canvas.clientHeight || 768;
    const canvasRect =
      typeof this.canvas.getBoundingClientRect === 'function'
        ? this.canvas.getBoundingClientRect()
        : { left: 0, top: 0, width: viewW, height: viewH };
    if (typeof document !== 'undefined') {
      const selectors = ['#chipHudBarn', '#btnOpenStorageBarn'];
      for (const sel of selectors) {
        const el = document.querySelector(sel) as HTMLElement | null;
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.width > 4 && r.height > 4) {
          this.cachedBarnAnchor = {
            x: r.left + r.width * 0.5 - canvasRect.left,
            y: r.top + r.height * 0.5 - canvasRect.top,
            fromDom: true,
          };
          return this.cachedBarnAnchor;
        }
      }
    }
    return { x: viewW * 0.14, y: Math.max(40, viewH - 46) };
  }

  public tickJuice(dtSec: number): { x: number; y: number } {
    const safeDt = Math.min(0.05, Math.max(0.001, Number.isFinite(dtSec) ? dtSec : 1 / 60));
    const prevFlights = this.reducedMotion ? 0 : this.juiceFx.flights.getActiveFlightCount();
    this.juiceFx.tick(safeDt);
    if (prevFlights > 0 && !this.reducedMotion) {
      const nextFlights = this.juiceFx.flights.getActiveFlightCount();
      const arrived = prevFlights - nextFlights;
      if (arrived > 0) {
        this.onBarnHarvestFlightArrive?.(arrived);
      }
    }
    if (this.reducedMotion) return ZERO_SHAKE;
    return this.juiceFx.getShakeOffset();
  }

  public releaseGroundCache(): void {
    if (this.groundCacheCanvas) {
      this.groundCacheCanvas.width = 1;
      this.groundCacheCanvas.height = 1;
      this.groundCacheCanvas = null;
    }
    this.groundCacheKey = '';
  }

  public destroy(): void {
    this.releaseGroundCache();
    if (this.minimapCacheCanvas) {
      this.minimapCacheCanvas.width = 1;
      this.minimapCacheCanvas.height = 1;
      this.minimapCacheCanvas = null;
    }
    if (this.atmosCacheCanvas) {
      this.atmosCacheCanvas.width = 1;
      this.atmosCacheCanvas.height = 1;
      this.atmosCacheCanvas = null;
    }
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    this.reducedMotionMq?.removeEventListener?.('change', this.handleReducedMotionChange);
    this.reducedMotionMq = null;
  }

  public notifyJuice(
    kind: 'harvest' | 'levelup' | 'victory',
    x?: number,
    y?: number
  ): void {
    const cx = x ?? this.canvas.clientWidth * 0.5;
    const cy = y ?? this.canvas.clientHeight * 0.5;

    if (kind === 'harvest') {
      this.harvestBloom = { x: cx, y: cy, startedAt: Date.now() };
      if (!this.reducedMotion) {
        this.juiceFx.emitConfetti(cx, cy, 14, ['✨', '🌾', '⭐']);
        this.presentation.particlePool.spawnBurst('harvest_sparkle', cx, cy, 10, this.reducedMotion);
      }
    } else if (kind === 'levelup') {
      this.juiceFx.addFlash('#fde047', 0.32, 450);
      if (!this.reducedMotion) {
        this.juiceFx.addShake(5.5);
        this.juiceFx.emitConfetti(cx, cy, 40, ['⭐', '🌟', '🎉', '🪄']);
      }
    } else if (kind === 'victory') {
      this.juiceFx.addFlash('#f59e0b', 0.42, 600);
      if (!this.reducedMotion) {
        this.juiceFx.addShake(8);
        this.juiceFx.emitConfetti(cx, cy, 65, ['🏆', '✨', '👑', '🎉', '🦉']);
      }
    }
  }

  /** Returns a springy overshoot scale + vertical hop + celebration progress
   *  in [0,1] when a building finishes construction ("Hero Moment" reveal). */
  public getCompletionPop(
    uid: string,
    now: number
  ): { scale: number; liftY: number; ring: number } { return entitiesGetCompletionPop(this, uid, now); }

  public drawCompletionShockwave(
    cx: number,
    bottomY: number,
    drawW: number,
    drawH: number,
    zoom: number,
    ringT: number,
    isNight: boolean
  ): void { return entitiesDrawCompletionShockwave(this, cx, bottomY, drawW, drawH, zoom, ringT, isNight); }

  /** Festive confetti ribbons + twinkling 4-point golden stars bursting from a completed building. */
  public drawCompletionSparkles(
    cx: number,
    bottomY: number,
    drawW: number,
    drawH: number,
    zoom: number,
    ringT: number,
    isNight: boolean
  ): void { return entitiesDrawCompletionSparkles(this, cx, bottomY, drawW, drawH, zoom, ringT, isNight); }

  public collectOwlPostParcel(): { gx: number; gy: number } | null { return entitiesCollectOwlPostParcel(this); }

  public getSquashScale(id: string, now: number): { sx: number; sy: number } {
    if (this.reducedMotion) return UNIT_SQUASH_SCALE;
    const started = this.squashMap.get(id);
    if (started === undefined) return UNIT_SQUASH_SCALE;
    const elapsed = now - started;
    if (elapsed < 0 || elapsed >= SQUASH_DURATION_MS) {
      this.squashMap.delete(id);
      return UNIT_SQUASH_SCALE;
    }
    const t = elapsed / SQUASH_DURATION_MS;
    const amp = 0.145 * Math.exp(-5.4 * t) * Math.sin(t * Math.PI * 3.0);
    return {
      sx: 1 + amp,
      sy: 1 / (1 + amp * 0.92),
    };
  }

  public resize(): void {
    let cssW = this.observedCssW;
    let cssH = this.observedCssH;
    if ((cssW <= 0 || cssH <= 0) && typeof this.canvas.getBoundingClientRect === 'function') {
      const rect = this.canvas.getBoundingClientRect();
      cssW = rect.width;
      cssH = rect.height;
      if (cssW > 0 && cssH > 0) {
        this.observedCssW = cssW;
        this.observedCssH = cssH;
      }
    }
    if (cssW <= 0 || cssH <= 0) {
      cssW = this.canvas.clientWidth || 1;
      cssH = this.canvas.clientHeight || 1;
    }
    if (this.viewCssW !== cssW || this.viewCssH !== cssH) {
      this.cachedBarnAnchor = null;
    }
    this.viewCssW = cssW;
    this.viewCssH = cssH;
    const dpr = Math.min(
      typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1,
      this.adaptiveDprCap
    );
    this.dpr = dpr;
    const w = Math.max(1, Math.floor(cssW * dpr));
    const h = Math.max(1, Math.floor(cssH * dpr));
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  private getSunShadowVector(period: 'dawn' | 'day' | 'dusk' | 'night'): {
    dx: number;
    dy: number;
    alpha: number;
  } { return entitiesGetSunShadowVector(this, period); }

  private sortDrawablesTopological(items: TopologicalDrawCmd[]): TopologicalDrawCmd[] { return entitiesSortDrawablesTopological(this, items); }

  private drawSkyBackdrop(
    viewW: number,
    viewH: number,
    period: 'dawn' | 'day' | 'dusk' | 'night',
    weather: WeatherForecastSlot,
    yuleAurora = false
  ): void { return terrainDrawSkyBackdrop(this, viewW, viewH, period, weather, yuleAurora); }

  private drawFloatingIslandRim(
    sim: ParkSimulation,
    cam: Camera,
    viewW: number,
    viewH: number,
    isNightLike: boolean
  ): void { return terrainDrawFloatingIslandRim(this, sim, cam, viewW, viewH, isNightLike); }

  private renderGroundTilesLayer(
    sim: ParkSimulation,
    cam: Camera,
    viewW: number,
    viewH: number,
    isNightLike: boolean,
    showGridLines: boolean,
    unlockedSet: Set<string>,
    skipCull = false
  ): void { return terrainRenderGroundTilesLayer(this, sim, cam, viewW, viewH, isNightLike, showGridLines, unlockedSet, skipCull); }

  private drawCachedOrLiveGround(
    sim: ParkSimulation,
    cam: Camera,
    viewW: number,
    viewH: number,
    isNightLike: boolean,
    showGridLines: boolean,
    unlockedSet: Set<string>
  ): void { return terrainDrawCachedOrLiveGround(this, sim, cam, viewW, viewH, isNightLike, showGridLines, unlockedSet); }

  /**
   * Draws one continuous, rounded shoreline around every water body.
   *
   * The lake outline is computed from the water mask in grid space (cached
   * per map revision), then projected to screen every frame with the same
   * isometric transform the terrain uses — so it stays glued to the water
   * at any zoom or camera rotation.
   */
  private drawOrganicWaterShorelines(
    sim: ParkSimulation,
    cam: Camera,
    viewW: number,
    viewH: number,
    isNight: boolean,
    unlockedSet: Set<string>
  ): void { return waterDrawOrganicWaterShorelines(this, sim, cam, viewW, viewH, isNight, unlockedSet); }

  private drawScrollingCloudShadows(
    cam: Camera,
    viewW: number,
    viewH: number,
    period: 'dawn' | 'day' | 'dusk' | 'night',
    weather: WeatherForecastSlot
  ): void { return terrainDrawScrollingCloudShadows(this, cam, viewW, viewH, period, weather); }

  public render(
    sim: ParkSimulation,
    cam: Camera,
    hoverTile: { gx: number; gy: number } | null,
    activeBuildItem: CatalogItem | null,
    rotation: 0 | 1 | 2 | 3,
    bulldozerActive: boolean,
    selectedUid: string | null,
    movingBuildingUid: string | null = null,
    pincerPickedLabel: string | null = null,
    dtSec = 1 / 60
  ): void {
    this.resize();
    const clampedDt = Math.min(0.05, Math.max(0, Number.isFinite(dtSec) ? dtSec : 1 / 60));
    this.frameTimeScale = clampedDt * 60;
    if (!this.reducedMotion) {
      this.tick += this.frameTimeScale;
    }
    this.hotspots = [];

    const now = Date.now();
    this.buildingMap.clear();
    for (const b of sim.state.buildings) {
      this.buildingMap.set(b.uid, b);
    }

    const viewW = this.viewCssW || this.canvas.clientWidth;
    const viewH = this.viewCssH || this.canvas.clientHeight;
    const ctx = this.ctx;

    const shake = this.tickJuice(dtSec);
    const hasWorldShake = !this.reducedMotion && (shake.x !== 0 || shake.y !== 0);
    if (hasWorldShake) {
      ctx.save();
      ctx.translate(shake.x, shake.y);
    }

    const viewRot = cam.viewRot ?? 0;
    const cutaway = Boolean(sim.state.settings.cutawayMode);
    const period = sim.getRealTimePeriod();
    const festival = sim.getActiveFestival();
    const weather = sim.getCurrentWeather(now);
    const isNightLike = period === 'night' || period === 'dusk';
    const shadowVec = this.getSunShadowVector(period);
    const zonesSig = `${sim.stateRevision}|${sim.state.unlockedZones.length}|${sim.state.unlockedZones[sim.state.unlockedZones.length - 1] ?? ''}`;
    if (this.cachedUnlockedZonesSig !== zonesSig) {
      this.cachedUnlockedZonesSet.clear();
      for (const zid of sim.state.unlockedZones) {
        this.cachedUnlockedZonesSet.add(zid);
      }
      this.cachedUnlockedZonesSig = zonesSig;
    }
    const unlockedSet = this.cachedUnlockedZonesSet;

    if (
      sim.heatmapMode !== 'none' &&
      (now - this.heatmapCacheAt > 450 ||
        this.heatmapCacheMode !== sim.heatmapMode ||
        this.heatmapCacheBuildingCount !== sim.state.buildings.length)
    ) {
      this.rebuildHeatmapCache(sim, sim.heatmapMode, unlockedSet, now);
    }
    const showGridLines =
      sim.state.settings.showGrid ||
      cutaway ||
      Boolean(activeBuildItem) ||
      bulldozerActive ||
      Boolean(movingBuildingUid) ||
      Boolean(pincerPickedLabel);

    // 1. Sky Backdrop (Time-of-day + Weather tint + Sun/Moon + Magical Yule Aurora + Rainbow + Drifting Clouds)
    const isWinter =
      typeof sim.isWinterMainMapActive === 'function' && sim.isWinterMainMapActive();
    const yuleVisual =
      isWinter ||
      festival === 'christmas' ||
      (typeof sim.isYuleVisualThemeActive === 'function' && sim.isYuleVisualThemeActive());
    this.drawSkyBackdrop(viewW, viewH, period, weather, yuleVisual);
    const season = resolveSeasonFromDayCount(
      sim.state.level ?? 1,
      isWinter ? 'winter' : this.presentation.seasonOverride
    );
    this.presentation.drawParallaxHorizonLayer(ctx, cam, viewW, viewH, period, season);

    const hw = TILE_W * 0.5 * cam.zoom;
    const hh = TILE_H * 0.5 * cam.zoom;
    const margin = Math.max(130, 280 * cam.zoom);
    this.activeMovingUid = movingBuildingUid ?? null;

    // 2. Render 3D Floating Island Rim + Isometric Ground Tiles + Organic Shorelines (Offscreen cached at all zooms!)
    this.drawCachedOrLiveGround(sim, cam, viewW, viewH, isNightLike, showGridLines, unlockedSet);

    // 2h. Soft scrolling cloud shadows gliding over sunlit terrain
    this.drawScrollingCloudShadows(cam, viewW, viewH, period, weather);

    // 3. Kahn's Topological 2.5D Depth-Sorted Drawables (Multi-tile Buildings, Fences, Coasters, Guests, Staff, Beasts)
    const drawList = this.drawListScratch;
    drawList.length = 0;
    const timeSec = now / 1000;

    // 3a. Zoo Fences & Custom Coaster Track Tiles (frustum-culled & rotation-aware!)
    const trackWin = computeVisibleRotatedTileWindow(cam, viewW, viewH, margin);
    for (let sum = trackWin.sumMin; sum <= trackWin.sumMax; sum++) {
      const rxStart = Math.max(0, sum - (GRID_SIZE - 1), Math.floor((sum + trackWin.diffMin) * 0.5) - 1);
      const rxEnd = Math.min(GRID_SIZE - 1, sum, Math.ceil((sum + trackWin.diffMax) * 0.5) + 1);
      for (let rx0 = rxStart; rx0 <= rxEnd; rx0++) {
        const ry0 = sum - rx0;
        const { gx, gy } = rotTileToWorldTile(rx0, ry0, viewRot);
        const c = sim.grid[gy][gx];
        if (!c.zooFence && !c.coasterTrack) continue;
        const sx = viewW * 0.5 + ((rx0 - ry0) * (TILE_W * 0.5) - cam.x) * cam.zoom;
        const sy = viewH * 0.5 + (sum * (TILE_H * 0.5) - c.elevation * ELEV_PX - cam.y) * cam.zoom;
        if (sx < -margin || sx > viewW + margin || sy < -margin || sy > viewH + margin) continue;

        if (c.zooFence) {
          drawList.push({
            rxMin: rx0 + 0.08,
            ryMin: ry0 + 0.08,
            rxMax: rx0 + 0.92,
            ryMax: ry0 + 0.92,
            depth: rx0 + ry0 + 1.05,
            draw: () => this.drawAutoTiledZooFence(sim, rx0, ry0, viewRot, sx, sy, hw, hh, cam.zoom),
          });
        }
        if (c.coasterTrack) {
          drawList.push({
            rxMin: rx0 + 0.08,
            ryMin: ry0 + 0.08,
            rxMax: rx0 + 0.92,
            ryMax: ry0 + 0.92,
            depth: rx0 + ry0 + 1.12,
            draw: () => this.drawCoasterTrackPiece(sim, rx0, ry0, viewRot, c.elevation, sx, sy, hw, hh, cam.zoom),
          });
        }
      }
    }

    // 3b. Live 3-Car Custom Coaster Trains racing along player-built tracks!
    const originRot = rotateGridPoint(0, 0, viewRot);
    for (const [, circuit] of sim.coasterCircuits.entries()) {
      const cars = sampleCoasterTrainPositions(circuit.waypoints, circuit.isClosed, timeSec, 3);
      for (const car of cars) {
        const cp = gridToScreen(car.gx + 0.5, car.gy + 0.5, cam, viewW, viewH, car.elev * ELEV_PX + 10);
        const { rx, ry } = rotateGridPoint(car.gx + 0.5, car.gy + 0.5, viewRot);
        const vecRot = rotateGridPoint(car.dirGx, car.dirGy, viewRot);
        const screenIsoDx = vecRot.rx - originRot.rx - (vecRot.ry - originRot.ry);
        drawList.push({
          rxMin: rx - 0.25,
          ryMin: ry - 0.25,
          rxMax: rx + 0.25,
          ryMax: ry + 0.25,
          depth: rx + ry + 1.18,
          draw: () => this.drawCoasterVehicleSprite(cp.sx, cp.sy, cam.zoom, screenIsoDx < 0),
        });
      }
    }

    // 3c. Buildings (plus Roaming Habitat Creatures & Mechanical Vehicles!)
    this.ghostConnectableRect = null;
    if (
      hoverTile &&
      hoverTile.gx >= 0 &&
      hoverTile.gy >= 0 &&
      hoverTile.gx < GRID_SIZE &&
      hoverTile.gy < GRID_SIZE &&
      !pincerPickedLabel &&
      !bulldozerActive
    ) {
      const ghostItem = movingBuildingUid
        ? (() => {
            const mb = this.buildingMap.get(movingBuildingUid);
            return mb ? getCatalogItem(mb.itemId) : undefined;
          })()
        : activeBuildItem ?? undefined;
      if (ghostItem?.connectableGroup) {
        const gCheck = sim.canPlaceItem(ghostItem, hoverTile.gx, hoverTile.gy, rotation, movingBuildingUid ?? undefined);
        if (gCheck.ok) {
          const { bw: gbw, bh: gbh } = sim.getBuildingFootprint(ghostItem, rotation);
          const gElev = sim.grid[hoverTile.gy]?.[hoverTile.gx]?.elevation ?? 0;
          this.ghostConnectableRect = {
            gx: hoverTile.gx,
            gy: hoverTile.gy,
            bw: gbw,
            bh: gbh,
            elev: gElev,
            group: ghostItem.connectableGroup,
          };
        }
      }
    }

    for (const b of sim.state.buildings) {
      if (movingBuildingUid === b.uid) continue; // Currently picked up on cursor!
      const item = getCatalogItem(b.itemId);
      if (!item) continue;
      const { bw, bh } = sim.getBuildingFootprint(item, b.rotation);
      const { rx0, ry0, rbw, rbh } = rotateGridRect(b.gx, b.gy, bw, bh, viewRot);
      const elev = sim.grid[b.gy]?.[b.gx]?.elevation ?? 0;
      const anchor = rotatedTileDiamondToScreen(b.gx, b.gy, cam, viewW, viewH, elev * ELEV_PX);
      if (
        anchor.sx < -margin * 2.5 ||
        anchor.sx > viewW + margin * 2.5 ||
        anchor.sy < -margin * 2.5 ||
        anchor.sy > viewH + margin * 2.5
      ) {
        continue;
      }

      drawList.push({
        rxMin: rx0 + 0.04,
        ryMin: ry0 + 0.04,
        rxMax: rx0 + rbw - 0.04,
        ryMax: ry0 + rbh - 0.04,
        depth: rx0 + rbw + ry0 + rbh - 0.05,
        draw: () =>
          this.drawPlacedBuilding(
            sim,
            b,
            item,
            bw,
            bh,
            elev,
            cam,
            viewW,
            viewH,
            now,
            isNightLike,
            shadowVec,
            selectedUid === b.uid,
            cutaway
          ),
      });
    }

    // 3d. AAA Scenic 2.5D Arched Mossy Stone River Bridges, Chunky Homestead Stone Walls & Non-Blocking Valley Flora!
    const scenicRiverBridges: Array<[number, number, number, number]> = [
      [4, 22, 4.18, 22.25],
      [4, 34, 4.55, 34.25],
    ];
    for (const [bgx, bgy, cgx, cgy] of scenicRiverBridges) {
      const bCell = sim.grid[bgy]?.[bgx];
      if (!bCell || bCell.buildingUid || bCell.terrain !== 'water') continue;
      if (!sim.state.sandboxMode && !unlockedSet.has(bCell.zoneId)) continue;
      const bAnchor = gridToScreen(cgx, cgy, cam, viewW, viewH, bCell.elevation * ELEV_PX);
      if (
        bAnchor.sx < -margin * 2 ||
        bAnchor.sx > viewW + margin * 2 ||
        bAnchor.sy < -margin * 2 ||
        bAnchor.sy > viewH + margin * 2
      ) {
        continue;
      }
      const { rx0, ry0, rbw, rbh } = rotateGridRect(bgx - 1, bgy, 3, 1, viewRot);
      drawList.push({
        rxMin: rx0 + 0.05,
        ryMin: ry0 + 0.05,
        rxMax: rx0 + rbw - 0.05,
        ryMax: ry0 + rbh - 0.05,
        depth: rx0 + rbw + ry0 + rbh - 0.12,
        draw: () =>
          terrainDrawScenicRiverBridge(
            this,
            cgx,
            cgy,
            bCell.elevation,
            cam,
            viewW,
            viewH,
            isNightLike,
            isWinter
          ),
      });
    }

    // Chunky 2.5D Stacked Grey-Limestone & Emerald-Moss / Snow-Capped Homestead Walls framing the River Ottery bank & Hang Sóc terraces (auto-hides if built upon!)
    const pushHomesteadWall = (wgx: number, wgy: number, axis: 'ew' | 'ns', isGatePost: boolean) => {
      const wCell = sim.grid[wgy]?.[wgx];
      if (!wCell || wCell.buildingUid || wCell.path !== 'none' || wCell.terrain !== 'grass') return;
      if (!sim.state.sandboxMode && !unlockedSet.has(wCell.zoneId)) return;
      const wp = rotatedTileDiamondToScreen(wgx, wgy, cam, viewW, viewH, wCell.elevation * ELEV_PX);
      if (wp.sx < -margin || wp.sx > viewW + margin || wp.sy < -margin || wp.sy > viewH + margin) return;
      const { rx0, ry0 } = rotateGridRect(wgx, wgy, 1, 1, viewRot);
      drawList.push({
        rxMin: rx0 + 0.12,
        ryMin: ry0 + 0.12,
        rxMax: rx0 + 0.88,
        ryMax: ry0 + 0.88,
        depth: rx0 + ry0 + 1.02,
        draw: () =>
          terrainDrawSculptedHomesteadWallSeg(
            this,
            wgx,
            wgy,
            wCell.elevation,
            axis,
            isGatePost,
            cam,
            viewW,
            viewH,
            isNightLike,
            isWinter
          ),
      });
    };
    for (let wgy = 14; wgy <= 20; wgy++) pushHomesteadWall(6, wgy, 'ns', wgy === 14 || wgy === 20);
    for (let wgy = 26; wgy <= 31; wgy++) pushHomesteadWall(6, wgy, 'ns', wgy === 26 || wgy === 31);
    for (let wgx = 7; wgx <= 12; wgx++) pushHomesteadWall(wgx, 13, 'ew', wgx === 12);
    for (let wgx = 19; wgx <= 25; wgx++) pushHomesteadWall(wgx, 13, 'ew', wgx === 19 || wgx === 25);
    for (let wgx = 8; wgx <= 14; wgx++) pushHomesteadWall(wgx, 30, 'ew', wgx === 8 || wgx === 14);

    // Curated non-blocking 2.5D valley scenery: Christmas Welcome Landmarks & Snowy Pines in Winter, Wildflowers in Summer!
    const summerValleyFloraSpots: ReadonlyArray<[number, number, string, number, boolean]> = [
      [2, 17, 'env_bush_flowers', 1.02, false],
      [2, 20, 'env_mossy_rock', 0.96, true],
      [2, 24, 'env_bush_flowers', 1.05, true],
      [2, 28, 'env_flower_patch', 0.98, false],
      [5, 19, 'env_mossy_rock', 0.92, false],
      [5, 25, 'env_mossy_rock', 0.95, true],
      [7, 17, 'env_bush_flowers', 0.98, false],
      [7, 21, 'env_flower_patch', 1.04, true],
      [7, 27, 'env_bush_flowers', 1.02, true],
      [8, 19, 'env_flower_patch', 0.96, false],
      [11, 21, 'env_bush_flowers', 0.95, false],
      [15, 28, 'env_flower_patch', 1.0, true],
      [22, 21, 'env_bush_flowers', 1.02, true],
      [22, 26, 'env_flower_patch', 0.98, false],
      [24, 17, 'env_bush_flowers', 1.04, false],
      [28, 18, 'env_mossy_rock', 0.94, true],
      [30, 23, 'env_bush_flowers', 1.05, false],
      [33, 21, 'env_flower_patch', 1.02, true],
    ];
    const activeValleySpots = isWinter ? WINTER_VALLEY_CHRISTMAS_SPOTS : summerValleyFloraSpots;
    for (const [fgx, fgy, spriteKey, scale, flipX] of activeValleySpots) {
      const fCell = sim.grid[fgy]?.[fgx];
      if (!fCell || fCell.buildingUid || fCell.path !== 'none' || fCell.terrain !== 'grass') continue;
      if (!sim.state.sandboxMode && !unlockedSet.has(fCell.zoneId)) continue;
      if (
        scale >= 1.4 &&
        (sim.grid[fgy - 1]?.[fgx]?.buildingUid ||
          sim.grid[fgy + 1]?.[fgx]?.buildingUid ||
          sim.grid[fgy]?.[fgx - 1]?.buildingUid ||
          sim.grid[fgy]?.[fgx + 1]?.buildingUid)
      ) {
        continue;
      }
      const fp = gridToScreen(fgx + 0.5, fgy + 0.5, cam, viewW, viewH, fCell.elevation * ELEV_PX);
      if (fp.sx < -margin || fp.sx > viewW + margin || fp.sy < -margin || fp.sy > viewH + margin) continue;
      const { rx, ry } = rotateGridPoint(fgx + 0.5, fgy + 0.5, viewRot);
      const floraProp: LockedSceneryProp = { gx: fgx, gy: fgy, zoneId: fCell.zoneId, spriteKey, scale, flipX };
      drawList.push({
        rxMin: rx - 0.22,
        ryMin: ry - 0.22,
        rxMax: rx + 0.22,
        ryMax: ry + 0.22,
        depth: rx + ry + 0.28,
        draw: () => {
          this.drawLockedForestProp(floraProp, fp.sx, fp.sy, cam.zoom, shadowVec, isNightLike, isWinter);
          if (isWinter && (spriteKey.startsWith('yule_') || spriteKey === 'snowy_pines')) {
            const catItem = getCatalogItem(spriteKey);
            const approxW = 54 * scale * cam.zoom;
            const approxH = 62 * scale * cam.zoom;
            drawWinterAssetLiveEffects(
              this,
              spriteKey,
              catItem?.yuleCollection,
              fp.sx,
              fp.sy + 14 * cam.zoom,
              approxW,
              approxH,
              cam.zoom,
              isNightLike,
              fgx,
              fgy
            );
          }
        },
      });
    }

    // 3f. Escaped Creatures (Hand-Inked Beast Sprites!)
    for (const esc of sim.escapedCreatures) {
      const ep = gridToScreen(esc.gx + 0.5, esc.gy + 0.5, cam, viewW, viewH);
      const { rx, ry } = rotateGridPoint(esc.gx + 0.5, esc.gy + 0.5, viewRot);
      drawList.push({
        rxMin: rx - 0.22,
        ryMin: ry - 0.22,
        rxMax: rx + 0.22,
        ryMax: ry + 0.22,
        depth: rx + ry + 0.35,
        draw: () => this.drawEscapedCreature(esc.id, esc.species, ep.sx, ep.sy, cam.zoom),
      });
    }

    // 3f-1. Walking Weasley Family & Hogsmeade Villagers strolling along paths & gardens!
    for (const v of sim.villagers) {
      const vGx = Math.max(0, Math.min(GRID_SIZE - 1, Math.floor(v.gx)));
      const vGy = Math.max(0, Math.min(GRID_SIZE - 1, Math.floor(v.gy)));
      const vElev = sim.grid[vGy]?.[vGx]?.elevation ?? 0;
      const vp = gridToScreen(v.gx, v.gy, cam, viewW, viewH, vElev * ELEV_PX);
      if (vp.sx < -margin || vp.sx > viewW + margin || vp.sy < -margin || vp.sy > viewH + margin) {
        continue;
      }
      const { rx, ry } = rotateGridPoint(v.gx, v.gy, viewRot);
      drawList.push({
        rxMin: rx - 0.18,
        ryMin: ry - 0.18,
        rxMax: rx + 0.18,
        ryMax: ry + 0.18,
        depth: rx + ry + 0.30,
        draw: () => this.drawValleyVillager(v, vp.sx, vp.sy, cam.zoom, isNightLike),
      });
    }

    // 3f-2. Sunlit Enchanted Forest / Snowy Yule Pine Scenery in Locked Zones (viewport-culled, clears magically on unlock!)
    if (!sim.state.sandboxMode) {
      for (const prop of this.lockedScenery) {
        if (unlockedSet.has(prop.zoneId as ZoneDef['id'])) continue;
        const gxInt = Math.max(0, Math.min(GRID_SIZE - 1, Math.round(prop.gx)));
        const gyInt = Math.max(0, Math.min(GRID_SIZE - 1, Math.round(prop.gy)));
        const elev = sim.grid[gyInt]?.[gxInt]?.elevation ?? 0;
        const pp = gridToScreen(prop.gx + 0.5, prop.gy + 0.5, cam, viewW, viewH, elev * ELEV_PX);
        if (pp.sx < -margin || pp.sx > viewW + margin || pp.sy < -margin || pp.sy > viewH + margin) {
          continue;
        }
        const { rx, ry } = rotateGridPoint(prop.gx + 0.5, prop.gy + 0.5, viewRot);
        const effProp = isWinter
          ? { ...prop, spriteKey: resolveWinterScenerySpriteKey(prop) }
          : prop;
        drawList.push({
          rxMin: rx - 0.32,
          ryMin: ry - 0.32,
          rxMax: rx + 0.32,
          ryMax: ry + 0.32,
          depth: rx + ry + 0.42,
          draw: () => this.drawLockedForestProp(effProp, pp.sx, pp.sy, cam.zoom, shadowVec, isNightLike, isWinter),
        });
      }
    }

    const sortedDrawList = this.sortDrawablesTopological(drawList);
    for (const cmd of sortedDrawList) {
      cmd.draw();
    }

    // 3g. District Synergy Golden Combo Links — hidden by default, only shown when Wonder heatmap is active!
    if (sim.heatmapMode === 'wonder') {
      this.drawSynergyLinks(sim, selectedUid, cam, viewW, viewH);
    }

    // 3h. Nighttime Candlelight Atmospheric Glow Pass (multiply twilight veil + lighter lantern pools)
    if (isNightLike) {
      this.drawNightCandlelightPass(sim, cam, viewW, viewH, now, period === 'night');
    }
    this.presentation.drawDynamicNightAndWetPass(
      ctx,
      sim,
      cam,
      viewW,
      viewH,
      now,
      period,
      weather.kind
    );

    // 4. Ghost Build / Move / Pincer / Bulldozer Preview snapped to Grid!
    if (
      hoverTile &&
      hoverTile.gx >= 0 &&
      hoverTile.gy >= 0 &&
      hoverTile.gx < GRID_SIZE &&
      hoverTile.gy < GRID_SIZE
    ) {
      const hElev = sim.grid[hoverTile.gy][hoverTile.gx].elevation;
      if (pincerPickedLabel) {
        const hp = rotatedTileDiamondToScreen(hoverTile.gx, hoverTile.gy, cam, viewW, viewH, hElev * ELEV_PX);
        this.drawDiamondOutline(hp.sx, hp.sy, hw, hh, 'rgba(56, 189, 248, 0.38)', '#38bdf8');
        ctx.save();
        ctx.font = '700 12px "Be Vietnam Pro", sans-serif';
        ctx.textAlign = 'center';
        ctx.strokeStyle = '#1c130d';
        ctx.lineWidth = 3.5;
        ctx.strokeText(`🤏 Thả: ${pincerPickedLabel}`, hp.sx, hp.sy - 8);
        ctx.fillStyle = '#bae6fd';
        ctx.fillText(`🤏 Thả: ${pincerPickedLabel}`, hp.sx, hp.sy - 8);
        ctx.restore();
      } else if (bulldozerActive) {
        const hp = rotatedTileDiamondToScreen(hoverTile.gx, hoverTile.gy, cam, viewW, viewH, hElev * ELEV_PX);
        this.drawDiamondOutline(hp.sx, hp.sy, hw, hh, 'rgba(239, 68, 68, 0.45)', '#fca5a5');
      } else if (movingBuildingUid) {
        const mb = this.buildingMap.get(movingBuildingUid);
        const mItem = mb ? getCatalogItem(mb.itemId) : undefined;
        if (mb && mItem) {
          this.drawGhostPlacement(
            sim,
            mItem,
            hoverTile.gx,
            hoverTile.gy,
            rotation,
            cam,
            viewW,
            viewH,
            movingBuildingUid
          );
        }
      } else if (activeBuildItem) {
        this.drawGhostPlacement(sim, activeBuildItem, hoverTile.gx, hoverTile.gy, rotation, cam, viewW, viewH);
      }
    }

    // 5. Locked Zone Mist Plaques
    if (!sim.state.sandboxMode) {
      for (const z of ZONES) {
        if (!unlockedSet.has(z.id)) {
          this.drawLockedZonePlaque(sim, z, cam, viewW, viewH);
        }
      }
    }

    // 6. Collectible Sickle / XP Rooftop Bubbles (Home) OR Neighbor Co-op Help Bubbles & Mystery Gift (Visiting)!
    if (sim.isVisitingNeighbor) {
      this.drawNeighborVisitOverlays(sim, cam, viewW, viewH, now);
    } else {
      const bubbleCandidates: Array<{
        b: PlacedBuilding;
        sx: number;
        sy: number;
        value: number;
      }> = [];
      for (const b of sim.state.buildings) {
        if (now < b.constructEndsAt || movingBuildingUid === b.uid) continue;
        const item = getCatalogItem(b.itemId);
        if (!item) continue;
        const isRipePlot = Boolean(
          item.isFarmlandPlot && b.cropId && b.cropReadyAt && now >= b.cropReadyAt
        );
        const isRipePasture = Boolean(
          item.isAnimalPasturePlot &&
            b.pastureAnimalId &&
            b.pastureReadyAt &&
            now >= b.pastureReadyAt
        );
        const hasReadyGoods = Boolean(b.readyFarmGoods && b.readyFarmGoods.length > 0);
        if (b.storedSickle > 0 || hasReadyGoods || isRipePlot || isRipePasture) {
          const { bw, bh } = sim.getBuildingFootprint(item, b.rotation);
          const elev = sim.grid[b.gy]?.[b.gx]?.elevation ?? 0;
          const zLift = item.isAnimalPasturePlot
            ? 52
            : item.isFarmlandPlot || item.connectableGroup === 'flower_garden'
              ? 26 + (item.cropBedLiftRatio ? Math.round(item.cropBedLiftRatio * 140) : 0)
              : 48 + Math.max(bw, bh) * 18;
          const topPt = gridToScreen(
            b.gx + bw * 0.5,
            b.gy + bh * 0.5,
            cam,
            viewW,
            viewH,
            elev * ELEV_PX + zLift
          );
          if (topPt.sx < -60 || topPt.sx > viewW + 60 || topPt.sy < -60 || topPt.sy > viewH + 60) continue;
          const prioVal =
            (hasReadyGoods ? 500 : 0) +
            (isRipePasture ? 360 : 0) +
            (isRipePlot ? 350 : 0) +
            b.storedSickle;
          bubbleCandidates.push({ b, sx: topPt.sx, sy: topPt.sy, value: prioVal });
        }
      }
      const MAX_BUBBLES_ON_SCREEN = 28;
      bubbleCandidates.sort((a, c) => c.value - a.value);
      const overflow = bubbleCandidates.length - MAX_BUBBLES_ON_SCREEN;
      for (const cand of bubbleCandidates.slice(0, MAX_BUBBLES_ON_SCREEN)) {
        this.drawHarvestBubble(cand.b, cand.sx, cand.sy, cam.zoom);
      }
      if (overflow > 0) {
        const anchor = bubbleCandidates[0];
        this.drawHarvestOverflowPill(anchor.sx, anchor.sy, cam.zoom, overflow);
      }

      // 6a-timers. Real-time In-World Countdown Badges & 1-Tap Crop Watering / Pasture Feeding Pills!
      this.drawInWorldWaitTimers(
        sim,
        cam,
        viewW,
        viewH,
        now,
        festival,
        selectedUid,
        movingBuildingUid
      );

      // 6a-lantern. Owl Post Lantern Marks left by visiting neighbors on Home Farm!
      this.drawHomeOwlLanternMarks(sim, cam, viewW, viewH);
      this.drawLivingWorldAtmosphereOverlay(sim, cam, viewW, viewH, now, isNightLike, true);
      this.drawFieldMicroEventOverlay(sim, cam, viewW, viewH, now);
      this.drawRoamingPetAndStrollOverlay(sim, cam, viewW, viewH, now, isNightLike);

      // 6a-tutorial. Bà Molly's soft sunlit spotlight diamond & bouncing pointer on target farm plot!
      this.drawTutorialWorldTarget(sim, cam, viewW, viewH);
    }

    // 6a-hayday. Hay Day diegetic courtyard props, visitors, workshop shelves & live swipe ribbon
    drawHayDayDiegeticWorldOverlay(
      this,
      sim,
      cam,
      viewW,
      viewH,
      now,
      isNightLike,
      this.hayDaySwipeVisual,
      false
    );

    // 6b. Internal Juice Hook: Track harvested plots automatically (reset cleanly on scene switch)
    const sceneKey = `${sim.isVisitingNeighbor ? sim.getActiveVisitingNeighbor()?.id ?? 'visit' : 'home'}|${sim.isHeadmasterPreview ? 'preview' : 'live'}`;
    const currentRipePlots = this.nextRipePlots;
    currentRipePlots.clear();
    for (const b of sim.state.buildings) {
      const item = getCatalogItem(b.itemId);
      if (
        (item?.isFarmlandPlot && b.cropId && b.cropReadyAt && now >= b.cropReadyAt) ||
        (item?.isAnimalPasturePlot &&
          b.pastureAnimalId &&
          b.pastureReadyAt &&
          now >= b.pastureReadyAt)
      ) {
        currentRipePlots.add(b.uid);
      }
    }
    if (this.prevRipeSceneKey && this.prevRipeSceneKey === sceneKey) {
      for (const prevUid of this.prevRipePlots) {
        if (!currentRipePlots.has(prevUid)) {
          const b = this.buildingMap.get(prevUid);
          if (b) {
            const pt = gridToScreen(b.gx + 0.5, b.gy + 0.5, cam, viewW, viewH, 18);
            this.notifyJuice('harvest', pt.sx, pt.sy);
          }
        }
      }
    }
    this.prevRipeSceneKey = sceneKey;
    this.nextRipePlots = this.prevRipePlots;
    this.prevRipePlots = currentRipePlots;

    // 7. Floating Text Feedback (elastic pop-in scale + dark pill backing for AAA readability)
    this.drawFloatingEffects(sim, cam, viewW, viewH);

    // 7b. Sky Dragon Fireworks Show!
    this.drawSkyFireworks(sim, cam, viewW, viewH);

    // 7c. Live Narrative Pulse: Snowy Owl Post Delivery & Interactive Parcel!
    if (!sim.isVisitingNeighbor) {
      this.drawAndTickOwlPostEvent(
        sim,
        cam,
        viewW,
        viewH,
        now,
        isNightLike,
        Boolean(movingBuildingUid || activeBuildItem || bulldozerActive)
      );
    }

    // 8. Cozy Weather, Rain/Storm/Lightning, Morning Mist & Seasonal Particles
    this.drawWeatherParticles(sim, viewW, viewH, isNightLike, festival, weather, now);

    // 9. Sunlit Golden Hour God-Rays, Sun-Bloom & Cozy Storybook Vignette
    this.drawGoldenAtmosphereAndVignette(viewW, viewH, period, weather);

    // 10. Post-FX Juice: Harvest Warm Bloom & Day/Night Atmospheric Light Layer
    this.drawHarvestBloom(now, cam.zoom);
    this.drawDayNightLightLayer(viewW, viewH, period);
    this.presentation.drawPostFxAndForegroundCeiling(
      ctx,
      sim,
      cam,
      viewW,
      viewH,
      now,
      period,
      isWinter && weather.kind === 'sunny' ? 'snow' : weather.kind,
      isWinter || festival !== 'none',
      this.reducedMotion,
      Math.hypot(shake.x, shake.y)
    );

    if (hasWorldShake) {
      ctx.restore();
    }

    // 11. Fullscreen Juice Overlays: FlashFX & ConfettiFX
    this.juiceFx.applyTo(ctx, viewW, viewH);
  }

  /**
   * Lightweight screen-space vector UI & timer badge pass rendered transparently on `#gameCanvas`
   * directly above `#gpuWorldCanvas` when running in pure WebGL2 mode (`?renderer=webgl2`).
   * Keeps Vietnamese typography, construction countdown progress bars, harvest bubbles, locked zone
   * plaques, floating feedback text & ribbon confetti 100% razor-sharp outside HDR Bloom!
   */
  public renderWorldUiOverlays(
    sim: ParkSimulation,
    cam: Camera,
    selectedUid: string | null,
    movingBuildingUid: string | null = null,
    suppressOwlClick = false,
    preserveExistingHotspots = true,
    hoverTile: { gx: number; gy: number } | null = null,
    activeBuildItem: CatalogItem | null = null,
    rotation: 0 | 1 | 2 | 3 = 0,
    bulldozerActive = false,
    pincerPickedLabel: string | null = null,
    dtSec = 1 / 60,
    skipJuiceTick = false
  ): void {
    this.resize();
    const clampedDt = Math.min(0.05, Math.max(0, Number.isFinite(dtSec) ? dtSec : 1 / 60));
    this.frameTimeScale = clampedDt * 60;
    if (!this.reducedMotion) {
      this.tick += this.frameTimeScale;
    }
    if (!preserveExistingHotspots) {
      this.hotspots = [];
    }
    const preservedHotspotCount = preserveExistingHotspots ? this.hotspots.length : 0;

    const now = Date.now();
    this.buildingMap.clear();
    for (const b of sim.state.buildings) {
      this.buildingMap.set(b.uid, b);
    }

    const viewW = this.viewCssW || this.canvas.clientWidth;
    const viewH = this.viewCssH || this.canvas.clientHeight;
    const ctx = this.ctx;
    ctx.clearRect(0, 0, viewW, viewH);

    const shake = skipJuiceTick
      ? (this.reducedMotion ? ZERO_SHAKE : this.juiceFx.getShakeOffset())
      : this.tickJuice(dtSec);
    const hasWorldShake = !this.reducedMotion && (shake.x !== 0 || shake.y !== 0);
    if (hasWorldShake) {
      ctx.save();
      ctx.translate(shake.x, shake.y);
    }
    const period = sim.getRealTimePeriod();
    const festival = sim.getActiveFestival();
    const weather = sim.getCurrentWeather(now);
    const isNightLike = period === 'night' || period === 'dusk';
    const hw = TILE_W * 0.5 * cam.zoom;
    const hh = TILE_H * 0.5 * cam.zoom;

    const zonesSig = `${sim.stateRevision}|${sim.state.unlockedZones.length}|${sim.state.unlockedZones[sim.state.unlockedZones.length - 1] ?? ''}`;
    if (this.cachedUnlockedZonesSig !== zonesSig) {
      this.cachedUnlockedZonesSet.clear();
      for (const zid of sim.state.unlockedZones) {
        this.cachedUnlockedZonesSet.add(zid);
      }
      this.cachedUnlockedZonesSig = zonesSig;
    }
    const unlockedSet = this.cachedUnlockedZonesSet;

    // 0-stars. Render 2★–5★ architectural evolution trims over WebGL2 buildings (skipping plots/decor/rural farmstead)
    if (cam.zoom >= 0.52) {
      for (const b of sim.state.buildings) {
        if (b.stars <= 1 || now < b.constructEndsAt || movingBuildingUid === b.uid) continue;
        const it = getCatalogItem(b.itemId);
        if (
          !it ||
          it.isRuralFarmstead ||
          it.category === 'decor' ||
          it.isFarmlandPlot ||
          it.isAnimalPasturePlot ||
          it.connectableGroup
        ) {
          continue;
        }
        const { bw, bh } = sim.getBuildingFootprint(it, b.rotation);
        const elev = sim.grid[b.gy]?.[b.gx]?.elevation ?? 0;
        const basePt = gridToScreen(
          b.gx + bw * 0.5,
          b.gy + bh * 0.5,
          cam,
          viewW,
          viewH,
          elev * ELEV_PX
        );
        if (basePt.sx < -120 || basePt.sx > viewW + 120 || basePt.sy < -120 || basePt.sy > viewH + 160) {
          continue;
        }
        const approxW = Math.max(54, (bw + bh) * 28) * cam.zoom * (it.spriteScale ?? 1);
        const approxH = approxW * 0.92;
        buildingsDrawStarArchitecturalEvolution(
          this,
          b.stars,
          basePt.sx,
          basePt.sy + hh * Math.max(bw, bh) * 0.45,
          approxW,
          approxH,
          cam.zoom
        );
      }
    }

    // 0a. Active Heatmap Overlay & Synergy Links when inspected!
    if (sim.heatmapMode !== 'none') {
      if (
        now - this.heatmapCacheAt > 450 ||
        this.heatmapCacheMode !== sim.heatmapMode ||
        this.heatmapCacheBuildingCount !== sim.state.buildings.length
      ) {
        this.rebuildHeatmapCache(sim, sim.heatmapMode, unlockedSet, now);
      }
      const viewRot = cam.viewRot ?? 0;
      const win = computeVisibleRotatedTileWindow(cam, viewW, viewH, Math.max(96, 180 * cam.zoom));
      for (let sum = win.sumMin; sum <= win.sumMax; sum++) {
        const rxStart = Math.max(0, sum - (GRID_SIZE - 1), Math.floor((sum + win.diffMin) * 0.5) - 1);
        const rxEnd = Math.min(GRID_SIZE - 1, sum, Math.ceil((sum + win.diffMax) * 0.5) + 1);
        for (let rx0 = rxStart; rx0 <= rxEnd; rx0++) {
          const ry0 = sum - rx0;
          const { gx, gy } = rotTileToWorldTile(rx0, ry0, viewRot);
          const cell = sim.grid[gy]?.[gx];
          if (!cell || (!sim.state.sandboxMode && !unlockedSet.has(cell.zoneId))) continue;
          const heatColor = this.heatmapCache[gy * GRID_SIZE + gx];
          if (!heatColor) continue;
          const p = rotatedTileDiamondToScreen(gx, gy, cam, viewW, viewH, cell.elevation * ELEV_PX);
          this.drawDiamondOutline(p.sx, p.sy, hw, hh, heatColor, 'rgba(255, 255, 255, 0.34)');
        }
      }
      if (sim.heatmapMode === 'wonder') {
        this.drawSynergyLinks(sim, selectedUid, cam, viewW, viewH);
      }
    }

    // 0b. Selected Building Footprint & Entrance/Exit Gate Indicators + Empty Plot Seed/Pasture Cues!
    if (selectedUid) {
      const sb = this.buildingMap.get(selectedUid);
      const sItem = sb ? getCatalogItem(sb.itemId) : undefined;
      if (sb && sItem) {
        const { bw, bh } = sim.getBuildingFootprint(sItem, sb.rotation);
        const elev = sim.grid[sb.gy]?.[sb.gx]?.elevation ?? 0;
        const { pTop, pRight, pBottom, pLeft } = this.rectScreenCorners(
          sb.gx,
          sb.gy,
          bw,
          bh,
          cam,
          viewW,
          viewH,
          elev * ELEV_PX
        );
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(pTop.sx, pTop.sy);
        ctx.lineTo(pRight.sx, pRight.sy);
        ctx.lineTo(pBottom.sx, pBottom.sy);
        ctx.lineTo(pLeft.sx, pLeft.sy);
        ctx.closePath();
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.restore();
        if (sItem.category === 'ride' || sItem.category === 'shop') {
          buildingsDrawGateIndicators(this, sim, sb, bw, bh, cam, viewW, viewH);
        }
      }
    }

    if (this.activeSeedBrushCropId || this.activePastureBrushAnimalId) {
      for (const b of sim.state.buildings) {
        if (now < b.constructEndsAt) continue;
        const item = getCatalogItem(b.itemId);
        if (!item) continue;
        const wantsSeedCue = Boolean(this.activeSeedBrushCropId && item.isFarmlandPlot && !b.cropId);
        const wantsPastureCue = Boolean(
          this.activePastureBrushAnimalId && item.isAnimalPasturePlot && !b.pastureAnimalId
        );
        if (!wantsSeedCue && !wantsPastureCue) continue;
        const { bw, bh } = sim.getBuildingFootprint(item, b.rotation);
        const elev = sim.grid[b.gy]?.[b.gx]?.elevation ?? 0;
        const { pRight, pBottom, pLeft } = this.rectScreenCorners(
          b.gx,
          b.gy,
          bw,
          bh,
          cam,
          viewW,
          viewH,
          elev * ELEV_PX
        );
        const footprintW = (bw + bh) * (TILE_W * 0.5) * cam.zoom;
        const drawW = footprintW * (item.spriteScale ?? 1.05);
        const plotSp = item.spriteKey ? this.sprites.get(item.spriteKey) : undefined;
        const drawH = plotSp ? drawW * (plotSp.height / plotSp.width) : drawW * 0.6;
        ctx.save();
        ctx.translate((pLeft.sx + pRight.sx) * 0.5, pBottom.sy + 4 * cam.zoom);
        if (wantsSeedCue) {
          const liftPx = item.cropBedLiftRatio ? -drawH * item.cropBedLiftRatio : 0;
          const spread = item.cropBedSpreadScale ?? 1;
          if (liftPx !== 0 || spread !== 1) {
            const bedCy = -drawH * 0.4888;
            ctx.translate(0, bedCy + liftPx);
            ctx.scale(spread, spread);
            ctx.translate(0, -bedCy);
          }
          this.drawEmptyPlotSeedCue(drawW, drawH);
        } else {
          this.drawEmptyPastureAnimalCue(drawW, drawH);
        }
        ctx.restore();
      }
    }

    // 0c. Build / Move / Bulldozer / Pincer Rotated Footprint Preview (sprite already rendered in WebGL2 IsoSceneSortedPass)
    if (
      hoverTile &&
      hoverTile.gx >= 0 &&
      hoverTile.gy >= 0 &&
      hoverTile.gx < GRID_SIZE &&
      hoverTile.gy < GRID_SIZE
    ) {
      const hElev = sim.grid[hoverTile.gy][hoverTile.gx].elevation;
      if (pincerPickedLabel) {
        const hp = rotatedTileDiamondToScreen(hoverTile.gx, hoverTile.gy, cam, viewW, viewH, hElev * ELEV_PX);
        this.drawDiamondOutline(hp.sx, hp.sy, hw, hh, 'rgba(56, 189, 248, 0.38)', '#38bdf8');
        ctx.save();
        ctx.font = '700 12px "Be Vietnam Pro", sans-serif';
        ctx.textAlign = 'center';
        ctx.strokeStyle = '#1c130d';
        ctx.lineWidth = 3.5;
        ctx.strokeText(`🤏 Thả: ${pincerPickedLabel}`, hp.sx, hp.sy - 8);
        ctx.fillStyle = '#bae6fd';
        ctx.fillText(`🤏 Thả: ${pincerPickedLabel}`, hp.sx, hp.sy - 8);
        ctx.restore();
      } else if (bulldozerActive) {
        const hp = rotatedTileDiamondToScreen(hoverTile.gx, hoverTile.gy, cam, viewW, viewH, hElev * ELEV_PX);
        this.drawDiamondOutline(hp.sx, hp.sy, hw, hh, 'rgba(239, 68, 68, 0.45)', '#fca5a5');
      } else if (movingBuildingUid) {
        const mb = this.buildingMap.get(movingBuildingUid);
        const mItem = mb ? getCatalogItem(mb.itemId) : undefined;
        if (mb && mItem) {
          this.drawGhostPlacement(
            sim,
            mItem,
            hoverTile.gx,
            hoverTile.gy,
            rotation,
            cam,
            viewW,
            viewH,
            movingBuildingUid,
            true
          );
        }
      } else if (activeBuildItem) {
        this.drawGhostPlacement(
          sim,
          activeBuildItem,
          hoverTile.gx,
          hoverTile.gy,
          rotation,
          cam,
          viewW,
          viewH,
          undefined,
          true
        );
      }
    }

    // 0d. Escaped Magical Creatures & Screen-Space Falling Snowflakes / Rain Streaks / Storm Lightning!
    for (const esc of sim.escapedCreatures) {
      const ep = gridToScreen(esc.gx + 0.5, esc.gy + 0.5, cam, viewW, viewH);
      const prevLen = this.hotspots.length;
      this.drawEscapedCreature(esc.id, esc.species, ep.sx, ep.sy, cam.zoom);
      if (preserveExistingHotspots) {
        this.hotspots.length = prevLen;
      }
    }
    // WebGL2 Pass 6 already renders GPU snowflakes & HDR fireflies — only draw fog, rain streaks, splash rings & storm lightning on Canvas2D!
    this.drawWeatherParticles(sim, viewW, viewH, isNightLike, festival, weather, now, true);

    // 1. Locked Zone Plaques
    if (!sim.state.sandboxMode) {
      for (const z of ZONES) {
        if (!unlockedSet.has(z.id)) {
          this.drawLockedZonePlaque(sim, z, cam, viewW, viewH);
        }
      }
    }

    // 2. Harvest Bubbles, Construction & Crop/Workshop Countdown Timers, Owl Lanterns & Tutorial Target
    if (sim.isVisitingNeighbor) {
      this.drawNeighborVisitOverlays(sim, cam, viewW, viewH, now);
    } else {
      const bubbleCandidates: Array<{
        b: PlacedBuilding;
        sx: number;
        sy: number;
        value: number;
      }> = [];
      for (const b of sim.state.buildings) {
        if (now < b.constructEndsAt || movingBuildingUid === b.uid) continue;
        const item = getCatalogItem(b.itemId);
        if (!item) continue;
        const isRipePlot = Boolean(
          item.isFarmlandPlot && b.cropId && b.cropReadyAt && now >= b.cropReadyAt
        );
        const isRipePasture = Boolean(
          item.isAnimalPasturePlot &&
            b.pastureAnimalId &&
            b.pastureReadyAt &&
            now >= b.pastureReadyAt
        );
        const hasReadyGoods = Boolean(b.readyFarmGoods && b.readyFarmGoods.length > 0);
        if (b.storedSickle > 0 || hasReadyGoods || isRipePlot || isRipePasture) {
          const { bw, bh } = sim.getBuildingFootprint(item, b.rotation);
          const elev = sim.grid[b.gy]?.[b.gx]?.elevation ?? 0;
          const zLift = item.isAnimalPasturePlot
            ? 52
            : item.isFarmlandPlot || item.connectableGroup === 'flower_garden'
              ? 26 + (item.cropBedLiftRatio ? Math.round(item.cropBedLiftRatio * 140) : 0)
              : 48 + Math.max(bw, bh) * 18;
          const topPt = gridToScreen(
            b.gx + bw * 0.5,
            b.gy + bh * 0.5,
            cam,
            viewW,
            viewH,
            elev * ELEV_PX + zLift
          );
          if (topPt.sx < -60 || topPt.sx > viewW + 60 || topPt.sy < -60 || topPt.sy > viewH + 60) {
            continue;
          }
          const prioVal =
            (hasReadyGoods ? 500 : 0) +
            (isRipePasture ? 360 : 0) +
            (isRipePlot ? 350 : 0) +
            b.storedSickle;
          bubbleCandidates.push({ b, sx: topPt.sx, sy: topPt.sy, value: prioVal });
        }
      }
      const MAX_BUBBLES_ON_SCREEN = 28;
      bubbleCandidates.sort((a, c) => c.value - a.value);
      const overflow = bubbleCandidates.length - MAX_BUBBLES_ON_SCREEN;
      for (const cand of bubbleCandidates.slice(0, MAX_BUBBLES_ON_SCREEN)) {
        this.drawHarvestBubble(cand.b, cand.sx, cand.sy, cam.zoom);
      }
      if (overflow > 0) {
        const anchor = bubbleCandidates[0];
        this.drawHarvestOverflowPill(anchor.sx, anchor.sy, cam.zoom, overflow);
      }

      // Real-time In-World Construction, Crop, Pasture & Workshop Countdown Badges!
      this.drawInWorldWaitTimers(
        sim,
        cam,
        viewW,
        viewH,
        now,
        festival,
        selectedUid,
        movingBuildingUid
      );
      // Gameplay-critical status badges (parity with Canvas2D renderBuildings): road disconnect, breakdown, backstage shield, escaped, hungry!
      for (const b of sim.state.buildings) {
        if (now < b.constructEndsAt || movingBuildingUid === b.uid) continue;
        const item = getCatalogItem(b.itemId);
        if (!item) continue;
        const isDisconnected = !sim.isBuildingConnected(b.uid);
        const isUnshieldedBackstage = Boolean(
          item.isBackstage && sim.backstageCache.get(b.uid) && !sim.backstageCache.get(b.uid)!.isShielded
        );
        const hasFloatingBubble =
          b.storedSickle > 0 ||
          Boolean(b.readyFarmGoods && b.readyFarmGoods.length > 0) ||
          Boolean(item.isFarmlandPlot && b.cropId && b.cropReadyAt && now >= b.cropReadyAt) ||
          Boolean(
            item.isAnimalPasturePlot &&
              b.pastureAnimalId &&
              b.pastureReadyAt &&
              now >= b.pastureReadyAt
          );
        const isHungry = Boolean(
          item.isCreatureHabitat &&
            !item.isRuralFarmstead &&
            !hasFloatingBubble &&
            (b.creatureHunger ?? 100) < 35
        );
        const isSelectedHabitat = Boolean(
          selectedUid === b.uid && item.isCreatureHabitat && !item.isRuralFarmstead
        );
        if (
          !isDisconnected &&
          !b.isBrokenDown &&
          !isUnshieldedBackstage &&
          !b.isEscaped &&
          !isHungry &&
          !isSelectedHabitat
        ) {
          continue;
        }
        const { bw, bh } = sim.getBuildingFootprint(item, b.rotation);
        const elev = sim.grid[b.gy]?.[b.gx]?.elevation ?? 0;
        const { pRight, pBottom, pLeft } = this.rectScreenCorners(
          b.gx,
          b.gy,
          bw,
          bh,
          cam,
          viewW,
          viewH,
          elev * ELEV_PX
        );
        const centerX = (pLeft.sx + pRight.sx) * 0.5;
        const bottomY = pBottom.sy + 4 * cam.zoom;
        const approxW = (bw + bh) * (TILE_W * 0.5) * cam.zoom * (item.spriteScale ?? 1.05);
        const approxH = approxW * 0.92;
        if (centerX < -100 || centerX > viewW + 100 || bottomY < -40 || bottomY > viewH + 220) {
          continue;
        }
        const statusLabelY = bottomY - approxH - (hasFloatingBubble ? 54 * cam.zoom : 6);
        const drawStatusBadge = (text: string, fill: string, yPos: number) => {
          ctx.save();
          ctx.font = '700 12px "Be Vietnam Pro", sans-serif';
          ctx.textAlign = 'center';
          ctx.strokeStyle = '#1c130d';
          ctx.lineWidth = 3.2;
          ctx.strokeText(text, centerX, yPos);
          ctx.fillStyle = fill;
          ctx.fillText(text, centerX, yPos);
          ctx.restore();
        };
        if (isDisconnected) {
          const bob = this.reducedMotion ? 0 : Math.sin(this.tick * 0.1) * 3;
          drawStatusBadge('🚧 Chưa nối đường!', '#fde047', statusLabelY + bob);
        } else if (b.isBrokenDown) {
          if (!this.reducedMotion) {
            const spX = centerX + Math.sin(this.tick * 0.25) * 14 * cam.zoom;
            const spY = bottomY - approxH * 0.55 + Math.cos(this.tick * 0.3) * 8 * cam.zoom;
            this.drawRadialGlow(spX, spY, 16 * cam.zoom, 'rgba(192, 132, 252, 0.85)');
          }
          drawStatusBadge('⚙️ Sự cố! Cần Reparo', '#e9d5ff', statusLabelY);
        } else if (isUnshieldedBackstage) {
          drawStatusBadge('📦 Cần Hàng Rào Cây che!', '#fca5a5', statusLabelY);
        }
        if (b.isEscaped) {
          drawStatusBadge('🚨 Đang dạo chơi!', '#fca5a5', statusLabelY);
        } else if (isHungry) {
          drawStatusBadge('🥩 Đói bụng!', '#fde047', statusLabelY);
        } else if (isSelectedHabitat) {
          const nick = b.creatureNickname || item.creatureName || item.name;
          const morphIcon =
            b.creatureMorph === 'radiant' ? '✨' : b.creatureMorph === 'mystic' ? '🌙' : '🐾';
          const isOnExp = sim.state.suitcase.activeExpedition?.habitatUid === b.uid;
          const tag = `${morphIcon} ${nick} · Lv.${b.creatureBondLevel ?? 1}💝${isOnExp ? ' (🧭 Thám hiểm)' : ''}`;
          const fill =
            b.creatureMorph === 'radiant'
              ? '#fde047'
              : b.creatureMorph === 'mystic'
                ? '#7dd3fc'
                : '#fef3c7';
          drawStatusBadge(tag, fill, statusLabelY - 2);
        }
      }
      this.drawHomeOwlLanternMarks(sim, cam, viewW, viewH);
      this.drawTutorialWorldTarget(sim, cam, viewW, viewH);
    }

    // 2b. Automatic Ripe-Plot Harvest Juice Hook (confetti + golden bloom in WebGL2 mode too!)
    const sceneKey = `${sim.isVisitingNeighbor ? sim.getActiveVisitingNeighbor()?.id ?? 'visit' : 'home'}|${sim.isHeadmasterPreview ? 'preview' : 'live'}`;
    const currentRipePlots = this.nextRipePlots;
    currentRipePlots.clear();
    for (const b of sim.state.buildings) {
      const item = getCatalogItem(b.itemId);
      if (
        (item?.isFarmlandPlot && b.cropId && b.cropReadyAt && now >= b.cropReadyAt) ||
        (item?.isAnimalPasturePlot &&
          b.pastureAnimalId &&
          b.pastureReadyAt &&
          now >= b.pastureReadyAt)
      ) {
        currentRipePlots.add(b.uid);
      }
    }
    if (this.prevRipeSceneKey && this.prevRipeSceneKey === sceneKey) {
      for (const prevUid of this.prevRipePlots) {
        if (!currentRipePlots.has(prevUid)) {
          const b = this.buildingMap.get(prevUid);
          if (b) {
            const pt = gridToScreen(b.gx + 0.5, b.gy + 0.5, cam, viewW, viewH, 18);
            this.notifyJuice('harvest', pt.sx, pt.sy);
          }
        }
      }
    }
    this.prevRipeSceneKey = sceneKey;
    this.nextRipePlots = this.prevRipePlots;
    this.prevRipePlots = currentRipePlots;

    // 3. Floating Text Feedback (elastic pop-in scale + dark pill backing)
    this.drawFloatingEffects(sim, cam, viewW, viewH);

    // 4. Fireworks, Living World Wildlife, Post-Rain Wet Sheen, 4-Season Particles & Diegetic Overlays
    this.drawSkyFireworks(sim, cam, viewW, viewH);
    this.drawLivingWorldAtmosphereOverlay(sim, cam, viewW, viewH, now, isNightLike, true);
    if (!sim.isVisitingNeighbor) {
      this.drawFieldMicroEventOverlay(sim, cam, viewW, viewH, now);
      this.drawRoamingPetAndStrollOverlay(sim, cam, viewW, viewH, now, isNightLike);
      this.drawAndTickOwlPostEvent(sim, cam, viewW, viewH, now, isNightLike, suppressOwlClick);
    } else if (sim.strollModeActive) {
      this.drawRoamingPetAndStrollOverlay(sim, cam, viewW, viewH, now, isNightLike);
    }
    drawHayDayDiegeticWorldOverlay(
      this,
      sim,
      cam,
      viewW,
      viewH,
      now,
      isNightLike,
      this.hayDaySwipeVisual,
      true
    );

    // 4b. Post-rain wet sheen in WebGL2 mode (GPU Pass 6 already draws seasonal snow/petals/leaves/fireflies — no duplicate Canvas2D particle pool!)
    const wetStrength = this.presentation.getWetSurfaceStrength(now, weather.kind);
    if (wetStrength > 0.01 && typeof ctx.createLinearGradient === 'function') {
      ctx.save();
      const sheen = ctx.createLinearGradient(0, 0, viewW, viewH);
      sheen.addColorStop(0, `rgba(186, 230, 253, ${(wetStrength * 0.05).toFixed(3)})`);
      sheen.addColorStop(0.5, `rgba(224, 242, 254, ${(wetStrength * 0.095).toFixed(3)})`);
      sheen.addColorStop(1, `rgba(56, 189, 248, ${(wetStrength * 0.045).toFixed(3)})`);
      ctx.fillStyle = sheen;
      ctx.fillRect(0, 0, viewW, viewH);
      ctx.restore();
    }

    this.drawHarvestBloom(now, cam.zoom);
    if (hasWorldShake) {
      ctx.restore();
    }
    this.juiceFx.applyTo(ctx, viewW, viewH);

    // Deduplicate only hotspots already emitted by WebGL2 (by kind+id), preserving Canvas2D-only hotspots
    // such as neighbor 'visitor_gift', 'roaming_pet', 'field_micro_event', 'home_visitor_gift', and ripe-crop bubbles.
    if (preserveExistingHotspots && preservedHotspotCount > 0) {
      dedupePreservedHotspots(this.hotspots, preservedHotspotCount);
    }
  }

  public drawSeamlessWaterDetails(
    sim: ParkSimulation,
    rx0: number,
    ry0: number,
    viewRot: 0 | 1 | 2 | 3,
    gx: number,
    gy: number,
    sx: number,
    sy: number,
    hw: number,
    hh: number,
    zoom: number,
    isNight: boolean,
    forStaticCache = false
  ): void { return waterDrawSeamlessWaterDetails(this, sim, rx0, ry0, viewRot, gx, gy, sx, sy, hw, hh, zoom, isNight, forStaticCache); }

  private drawAutoTiledPath(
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
  ): void { return terrainDrawAutoTiledPath(this, sim, rx0, ry0, viewRot, sx, sy, hw, hh, path, overWater, isNight, zoom); }

  private drawAutoTiledZooFence(
    sim: ParkSimulation,
    rx0: number,
    ry0: number,
    viewRot: 0 | 1 | 2 | 3,
    sx: number,
    sy: number,
    hw: number,
    hh: number,
    zoom: number
  ): void { return terrainDrawAutoTiledZooFence(this, sim, rx0, ry0, viewRot, sx, sy, hw, hh, zoom); }

  private drawCoasterTrackPiece(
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
  ): void { return terrainDrawCoasterTrackPiece(this, sim, rx0, ry0, viewRot, elev, sx, sy, hw, hh, zoom); }

  private drawCoasterVehicleSprite(sx: number, sy: number, zoom: number, _flipX: boolean): void { return terrainDrawCoasterVehicleSprite(this, sx, sy, zoom, _flipX); }

  private rebuildHeatmapCache(
    sim: ParkSimulation,
    mode: HeatmapMode,
    unlockedSet: Set<string>,
    now: number
  ): void { return terrainRebuildHeatmapCache(this, sim, mode, unlockedSet, now); }

  private computeTileHeatmapColor(
    sim: ParkSimulation,
    gx: number,
    gy: number,
    mode: HeatmapMode,
    wonderEmitters?: Array<{ cx: number; cy: number; power: number }>
  ): string | null { return terrainComputeTileHeatmapColor(this, sim, gx, gy, mode, wonderEmitters); }

  private drawDiamondOutline(
    sx: number,
    sy: number,
    hw: number,
    hh: number,
    fill: string,
    stroke: string
  ): void { return terrainDrawDiamondOutline(this, sx, sy, hw, hh, fill, stroke); }

  public rectScreenCorners(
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
  } { return terrainRectScreenCorners(this, gx, gy, bw, bh, cam, viewW, viewH, zOff); }

  private drawPlacedBuilding(
    sim: ParkSimulation,
    b: PlacedBuilding,
    item: CatalogItem,
    bw: number,
    bh: number,
    elev: number,
    cam: Camera,
    viewW: number,
    viewH: number,
    now: number,
    isNight: boolean,
    shadowVec: { dx: number; dy: number; alpha: number },
    isSelected: boolean,
    cutaway = false
  ): void { return buildingsDrawPlacedBuilding(this, sim, b, item, bw, bh, elev, cam, viewW, viewH, now, isNight, shadowVec, isSelected, cutaway); }

  public drawGateIndicators(
    sim: ParkSimulation,
    b: PlacedBuilding,
    bw: number,
    bh: number,
    cam: Camera,
    viewW: number,
    viewH: number
  ): void { return buildingsDrawGateIndicators(this, sim, b, bw, bh, cam, viewW, viewH); }

  private drawStarArchitecturalEvolution(
    stars: number,
    cx: number,
    bottomY: number,
    drawW: number,
    drawH: number,
    zoom: number
  ): void { return buildingsDrawStarArchitecturalEvolution(this, stars, cx, bottomY, drawW, drawH, zoom); }

  private drawLiveBuildingAnimations(
    b: PlacedBuilding,
    item: CatalogItem,
    cx: number,
    bottomY: number,
    drawW: number,
    drawH: number,
    zoom: number,
    isNight: boolean,
    plotConnMask = 0
  ): void { return buildingsDrawLiveBuildingAnimations(this, b, item, cx, bottomY, drawW, drawH, zoom, isNight, plotConnMask); }

  private drawLockedForestProp(
    prop: LockedSceneryProp,
    sx: number,
    sy: number,
    zoom: number,
    shadowVec: { dx: number; dy: number; alpha: number },
    isNight: boolean,
    isWinter = false
  ): void { return terrainDrawLockedForestProp(this, prop, sx, sy, zoom, shadowVec, isNight, isWinter); }

  public computePlotConnMask(
    sim: ParkSimulation,
    gx: number,
    gy: number,
    bw: number,
    bh: number,
    elev: number,
    group: ConnectablePlotGroup,
    viewRot: 0 | 1 | 2 | 3,
    now: number
  ): number { return buildingsComputePlotConnMask(this, sim, gx, gy, bw, bh, elev, group, viewRot, now); }

  private drawBuildingBaseGrassTufts(
    pLeft: { sx: number; sy: number },
    pBottom: { sx: number; sy: number },
    pRight: { sx: number; sy: number },
    seed: number,
    zoom: number,
    isNight: boolean,
    openSW = true,
    openSE = true
  ): void { return buildingsDrawBuildingBaseGrassTufts(this, pLeft, pBottom, pRight, seed, zoom, isNight, openSW, openSE); }

  private drawMarbleBenchProp(cx: number, bottomY: number, zoom: number, isNight: boolean): void { return buildingsDrawMarbleBenchProp(this, cx, bottomY, zoom, isNight); }

  private drawFloatingCandlesProp(cx: number, bottomY: number, zoom: number, isNight: boolean): void { return buildingsDrawFloatingCandlesProp(this, cx, bottomY, zoom, isNight); }

  private drawHouseBannerProp(cx: number, bottomY: number, zoom: number, seed: number): void { return buildingsDrawHouseBannerProp(this, cx, bottomY, zoom, seed); }

  private drawPatronusLanternProp(cx: number, bottomY: number, zoom: number): void { return buildingsDrawPatronusLanternProp(this, cx, bottomY, zoom); }

  private drawSynergyLinks(
    sim: ParkSimulation,
    selectedUid: string | null,
    cam: Camera,
    viewW: number,
    viewH: number
  ): void { return buildingsDrawSynergyLinks(this, sim, selectedUid, cam, viewW, viewH); }

  private drawSkyFireworks(
    sim: ParkSimulation,
    cam: Camera,
    viewW: number,
    viewH: number
  ): void { return entitiesDrawSkyFireworks(this, sim, cam, viewW, viewH); }

  private drawEscapedCreature(id: string, species: string, sx: number, sy: number, zoom: number): void { return entitiesDrawEscapedCreature(this, id, species, sx, sy, zoom); }

  public drawEmptyPlotSeedCue(drawW: number, drawH: number): void { return cropsDrawEmptyPlotSeedCue(this, drawW, drawH); }

  public drawEmptyPastureAnimalCue(drawW: number, drawH: number): void { return cropsDrawEmptyPastureAnimalCue(this, drawW, drawH); }

  private getPlotFurrowGrid(drawW: number, drawH: number): Array<{ x: number; y: number; idx: number }> { return cropsGetPlotFurrowGrid(this, drawW, drawH); }

  public drawFarmlandSeedlings(
    drawW: number,
    drawH: number,
    growRatio: number,
    watered: boolean
  ): void { return cropsDrawFarmlandSeedlings(this, drawW, drawH, growRatio, watered); }

  private getPlotClusterGrid(drawW: number, drawH: number): Array<{ x: number; y: number; idx: number }> { return cropsGetPlotClusterGrid(this, drawW, drawH); }

  public drawFarmlandCropRows(
    cropId: FarmCropId,
    drawW: number,
    drawH: number,
    growRatio: number,
    watered: boolean,
    seedHash: number
  ): void { return cropsDrawFarmlandCropRows(this, cropId, drawW, drawH, growRatio, watered, seedHash); }

  private drawHarvestBubble(b: PlacedBuilding, sx: number, sy: number, zoom: number): void { return cropsDrawHarvestBubble(this, b, sx, sy, zoom); }

  private drawInWorldWaitTimers(
    sim: ParkSimulation,
    cam: Camera,
    viewW: number,
    viewH: number,
    now: number,
    activeFestival: string,
    selectedUid: string | null,
    movingBuildingUid: string | null
  ): void { return cropsDrawInWorldWaitTimers(this, sim, cam, viewW, viewH, now, activeFestival, selectedUid, movingBuildingUid); }

  private drawValleyVillager(
    v: ValleyVillagerEntity,
    sx: number,
    sy: number,
    zoom: number,
    isNight: boolean
  ): void { return entitiesDrawValleyVillager(this, v, sx, sy, zoom, isNight); }

  private drawInWorldTimerPill(
    info: InWorldTimerBadgeInfo,
    sx: number,
    sy: number,
    zoom: number,
    isSelected: boolean
  ): void { return cropsDrawInWorldTimerPill(this, info, sx, sy, zoom, isSelected); }

  private drawNeighborVisitOverlays(
    sim: ParkSimulation,
    cam: Camera,
    viewW: number,
    viewH: number,
    now: number
  ): void { return cropsDrawNeighborVisitOverlays(this, sim, cam, viewW, viewH, now); }

  private drawHomeOwlLanternMarks(
    sim: ParkSimulation,
    cam: Camera,
    viewW: number,
    viewH: number
  ): void { return cropsDrawHomeOwlLanternMarks(this, sim, cam, viewW, viewH); }

  private drawFieldMicroEventOverlay(
    sim: ParkSimulation,
    cam: Camera,
    viewW: number,
    viewH: number,
    nowMs: number
  ): void {
    const ev = sim.fieldMicroEvent;
    if (!ev || nowMs > ev.expiresAt || sim.isVisitingNeighbor) return;
    const pt = gridToScreen(ev.gx, ev.gy, cam, viewW, viewH, 34);
    if (pt.sx < -60 || pt.sx > viewW + 60 || pt.sy < -60 || pt.sy > viewH + 60) return;
    const ctx = this.ctx;
    const bob = this.reducedMotion ? 0 : Math.sin(this.tick * 0.11) * 4 * cam.zoom;
    const sy = pt.sy + bob;
    const r = Math.max(18, 22 * cam.zoom);
    ctx.save();
    this.drawRadialGlow(pt.sx, sy, r * 1.45, 'rgba(253, 224, 71, 0.55)');
    ctx.fillStyle = 'rgba(42, 24, 14, 0.88)';
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(pt.sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    const spriteKey =
      ev.kind === 'honey_bees'
        ? 'ui_icon_honey_jar'
        : ev.kind === 'cheeky_gnome'
          ? 'ui_icon_crop_burrow_potato'
          : 'ui_icon_owl_orders';
    const sp = this.sprites.get(spriteKey);
    if (sp) {
      const sz = r * 1.3;
      ctx.drawImage(sp, pt.sx - sz * 0.5, sy - sz * 0.5, sz, sz);
    }
    const leftSec = Math.max(1, Math.ceil((ev.expiresAt - nowMs) / 1000));
    ctx.font = '700 11px "Be Vietnam Pro", sans-serif';
    ctx.textAlign = 'center';
    ctx.strokeStyle = '#1c130d';
    ctx.lineWidth = 3;
    const txt = `${ev.labelVi} (${leftSec}s)`;
    ctx.strokeText(txt, pt.sx, sy + r + 12);
    ctx.fillStyle = '#fef08a';
    ctx.fillText(txt, pt.sx, sy + r + 12);
    ctx.restore();

    this.hotspots.push({
      kind: 'field_micro_event',
      id: ev.id,
      sx: pt.sx,
      sy,
      radius: r + 8,
    });
  }

  /**
   * Renders sim.effects floating feedback text with crisp elastic pop-in scale (0.72 -> 1.08 -> 1.0 in 180ms)
   * and a soft dark pill backing for instant readability over sunlit meadows or winter snow.
   */
  private drawFloatingEffects(
    sim: ParkSimulation,
    cam: Camera,
    viewW: number,
    viewH: number
  ): void {
    if (!sim.effects || sim.effects.length === 0) return;
    const ctx = this.ctx;
    for (let i = 0; i < sim.effects.length; i++) {
      const fx = sim.effects[i];
      const progress = Math.max(0, Math.min(1, fx.life / Math.max(0.01, fx.maxLife)));
      const fp = gridToScreen(fx.gx, fx.gy, cam, viewW, viewH, 32 + progress * 38);
      if (fp.sx < -140 || fp.sx > viewW + 140 || fp.sy < -60 || fp.sy > viewH + 60) continue;

      let popScale = 1;
      if (!this.reducedMotion) {
        const elapsedMs = Math.max(0, fx.life * 1000);
        if (elapsedMs < 110) {
          const u = elapsedMs / 110;
          const easeOut = 1 - (1 - u) * (1 - u);
          popScale = 0.72 + easeOut * 0.36; // 0.72 -> 1.08
        } else if (elapsedMs < 180) {
          const u = (elapsedMs - 110) / 70;
          popScale = 1.08 - u * 0.08; // 1.08 -> 1.0
        }
      }

      const alpha = progress > 0.72 ? Math.max(0, 1 - (progress - 0.72) / 0.28) : 1;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(fp.sx, fp.sy);
      if (popScale !== 1 && typeof ctx.scale === 'function') {
        ctx.scale(popScale, popScale);
      }
      ctx.font = '700 13px "Be Vietnam Pro", sans-serif';
      const measuredW = ctx.measureText?.(fx.text)?.width ?? fx.text.length * 7.5;
      const pillW = Math.max(40, measuredW + 16);
      const pillH = 22;

      ctx.fillStyle = 'rgba(28, 19, 13, 0.74)';
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.26)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(-pillW * 0.5, -pillH * 0.5, pillW, pillH, pillH * 0.5);
      } else {
        ctx.rect?.(-pillW * 0.5, -pillH * 0.5, pillW, pillH);
      }
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.strokeStyle = '#1c130d';
      ctx.lineWidth = 2.8;
      ctx.strokeText(fx.text, 0, 0.5);
      ctx.fillStyle = fx.color;
      ctx.fillText(fx.text, 0, 0.5);
      ctx.restore();
    }
  }

  /**
   * 60fps Living World Atmosphere Overlay (runs in both WebGL2 & Canvas2D):
   *  - Warm hearth ember twinkle on busy workshops (zero duplicate chimney smoke!)
   *  - Gentle cozy "z" sleep motes drifting above stocked pastures at night
   *  - River Ottery wildlife, commuting honeybees, butterflies & gliding birds
   */
  private drawLivingWorldAtmosphereOverlay(
    sim: ParkSimulation,
    cam: Camera,
    viewW: number,
    viewH: number,
    nowMs: number,
    isNight: boolean,
    skipWorkshopSmoke = true
  ): void {
    const ctx = this.ctx;
    const hasSupplyBrew = Boolean(
      sim.state.supply?.activeBrew && sim.state.supply.activeBrew.endsAt > nowMs
    );
    const tSec = nowMs * 0.001;
    let drawnWorkshops = 0;
    let drawnSleepPastures = 0;

    if (!this.reducedMotion) {
      for (let i = 0; i < sim.state.buildings.length; i++) {
        const b = sim.state.buildings[i];
        if (nowMs < b.constructEndsAt || b.awaitingUnveil || b.isBrokenDown) continue;
        const item = getCatalogItem(b.itemId);
        if (!item) continue;

        const queueLen = b.workshopQueue?.length ?? 0;
        const isActiveWs =
          Boolean(queueLen > 0 && b.workshopQueue![0].endsAt > nowMs) ||
          Boolean(item.isWorkshopBrewery && hasSupplyBrew);

        if (isActiveWs && drawnWorkshops < 10) {
          const { bw, bh } = sim.getBuildingFootprint(item, b.rotation);
          const elev = sim.grid[b.gy]?.[b.gx]?.elevation ?? 0;
          const roofPt = gridToScreen(
            b.gx + bw * 0.56,
            b.gy + bh * 0.42,
            cam,
            viewW,
            viewH,
            elev * ELEV_PX + 42 + Math.max(bw, bh) * 14
          );
          if (roofPt.sx >= -70 && roofPt.sx <= viewW + 70 && roofPt.sy >= -70 && roofPt.sy <= viewH + 70) {
            drawnWorkshops++;
            const qDepth = Math.min(5, Math.max(1, queueLen));
            ctx.save();
            // Single-source discipline: skip smoke puffs when WebGL2 Pass 6 or Canvas2D renderBuildings already draws smoke!
            if (!skipWorkshopSmoke) {
              const puffCount = Math.min(6, Math.max(2, 1 + qDepth));
              const riseSpeed = 0.42 + qDepth * 0.1;
              for (let p = 0; p < puffCount; p++) {
                const phase = (tSec * riseSpeed + p / puffCount + (b.gx * 0.17 + b.gy * 0.11)) % 1;
                const driftX = Math.sin(phase * Math.PI * 2 + b.gx) * 8 * cam.zoom + phase * 10 * cam.zoom;
                const liftY = phase * (28 + qDepth * 5) * cam.zoom;
                const rad = (4.2 + phase * (7.5 + qDepth)) * cam.zoom;
                const alpha = Math.sin(phase * Math.PI) * (isNight ? 0.24 : 0.32);
                ctx.fillStyle = isNight
                  ? `rgba(254, 243, 199, ${alpha.toFixed(3)})`
                  : `rgba(255, 250, 238, ${alpha.toFixed(3)})`;
                ctx.beginPath();
                ctx.arc(roofPt.sx + driftX, roofPt.sy - liftY, rad, 0, Math.PI * 2);
                ctx.fill();
              }
            }
            // Crisp warm hearth golden spark embers scaled by queue depth
            const emberCount = qDepth >= 3 ? 3 : 2;
            for (let e = 0; e < emberCount; e++) {
              const ep = (tSec * (0.78 + qDepth * 0.08) + e / emberCount + b.gy * 0.23) % 1;
              const ex = roofPt.sx + Math.cos(ep * 6.28 + e) * 11 * cam.zoom;
              const ey = roofPt.sy - ep * (22 + qDepth * 3) * cam.zoom;
              const ea = Math.sin(ep * Math.PI) * (0.68 + qDepth * 0.05);
              ctx.fillStyle = `rgba(253, 224, 71, ${Math.min(0.95, ea).toFixed(3)})`;
              ctx.beginPath();
              ctx.arc(ex, ey, Math.max(1.4, 2.2 * cam.zoom), 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.restore();
          }
        } else if (isNight && item.isAnimalPasturePlot && b.pastureAnimalId && drawnSleepPastures < 8) {
          const elev = sim.grid[b.gy]?.[b.gx]?.elevation ?? 0;
          const pt = gridToScreen(b.gx + 1, b.gy + 1, cam, viewW, viewH, elev * ELEV_PX + 28);
          if (pt.sx >= -50 && pt.sx <= viewW + 50 && pt.sy >= -50 && pt.sy <= viewH + 50) {
            drawnSleepPastures++;
            const zp = (tSec * 0.42 + b.gx * 0.31 + b.gy * 0.19) % 1;
            const zx = pt.sx + Math.sin(zp * 4.2) * 5 * cam.zoom + zp * 6 * cam.zoom;
            const zy = pt.sy - zp * 22 * cam.zoom;
            const za = Math.sin(zp * Math.PI) * 0.75;
            ctx.save();
            ctx.globalAlpha = za;
            ctx.font = `700 ${Math.max(10, Math.round((10 + zp * 3) * cam.zoom))}px "Be Vietnam Pro", sans-serif`;
            ctx.textAlign = 'center';
            ctx.fillStyle = '#dbeafe';
            ctx.strokeStyle = '#1e293b';
            ctx.lineWidth = 2.5;
            ctx.strokeText('z', zx, zy);
            ctx.fillText('z', zx, zy);
            ctx.restore();
          }
        }
      }
    }

    drawAmbientWildlifeOverlay(ctx, sim, cam, viewW, viewH, nowMs, isNight, this.reducedMotion);
  }

  private drawRoamingPetAndStrollOverlay(
    sim: ParkSimulation,
    cam: Camera,
    viewW: number,
    viewH: number,
    nowMs: number,
    isNight = false
  ): void {
    const ctx = this.ctx;
    const tSec = nowMs * 0.001;

    // 1. Active Roaming Pet Companion (true 4-frame stride cycle + footfall squash-stretch + night zzz)
    if (sim.roamingPet && !sim.isVisitingNeighbor) {
      const pet = sim.roamingPet;
      const pt = gridToScreen(pet.gx, pet.gy, cam, viewW, viewH, 8);
      if (pt.sx >= -60 && pt.sx <= viewW + 60 && pt.sy >= -60 && pt.sy <= viewH + 60) {
        const baseKey = pet.spriteKey || 'beast_unicorn';
        const animSet = getBeastAnimationSet(baseKey);
        const isMoving = !isNight || sim.strollModeActive || pet.walkPhase > 0;
        const pose = evaluateMovingBeastPose(
          baseKey,
          pet.walkPhase,
          isMoving,
          Boolean(pet.facingLeft),
          this.reducedMotion,
          ROAMING_PET_POSE_SCRATCH
        );
        const primarySp = this.sprites.get(pose.spriteKey);
        const sp = primarySp ?? this.sprites.get(baseKey) ?? this.sprites.get('beast_unicorn');
        const effFlipX = primarySp
          ? pose.flipX
          : Boolean(pet.facingLeft) !== (animSet?.idleFacingLeft ?? false);
        const hop = pose.liftY * cam.zoom;
        const breathe = this.reducedMotion ? 0 : Math.sin(tSec * 3.1) * 0.018;
        const sqX = pose.scaleX + breathe;
        const sqY = pose.scaleY - breathe;
        const sz = Math.max(30, 44 * cam.zoom);
        const shRatio = pose.shadowScale / 0.72;
        ctx.save();
        ctx.fillStyle = 'rgba(20, 30, 15, 0.28)';
        ctx.beginPath();
        ctx.ellipse(
          pt.sx,
          pt.sy + 4 * cam.zoom,
          sz * 0.34 * shRatio,
          sz * 0.16 * shRatio,
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();

        const giftReady = nowMs - (sim.state.suitcase?.lastRoamingPetGiftAt ?? 0) >= 45_000;
        if (giftReady) {
          this.drawRadialGlow(pt.sx, pt.sy - sz * 0.45, sz * 0.58, 'rgba(253, 224, 71, 0.52)');
        }
        if (sp) {
          const drawH = sz * (sp.height / Math.max(1, sp.width));
          ctx.save();
          ctx.translate(pt.sx, pt.sy - hop);
          if (pose.rotRad !== 0) ctx.rotate(pose.rotRad);
          ctx.scale((effFlipX ? -1 : 1) * sqX, sqY);
          ctx.drawImage(sp, -sz * 0.5, -drawH * 0.92, sz, drawH);
          ctx.restore();
        }
        if (isNight && !sim.strollModeActive && !this.reducedMotion) {
          const zp = (tSec * 0.5) % 1;
          ctx.globalAlpha = Math.sin(zp * Math.PI) * 0.8;
          ctx.font = `700 ${Math.max(10, Math.round(11 * cam.zoom))}px "Be Vietnam Pro", sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillStyle = '#e0f2fe';
          ctx.fillText('z', pt.sx + 10 * cam.zoom, pt.sy - sz * 0.8 - zp * 14 * cam.zoom);
        }
        ctx.restore();

        this.hotspots.push({
          kind: 'roaming_pet',
          id: pet.habitatUid,
          sx: pt.sx,
          sy: pt.sy - sz * 0.4,
          radius: Math.max(20, sz * 0.48),
        });
      }
    }

    // 2. Player Stroll Avatar (Custom Wardrobe + Articulated Stride + Ground Footstep Dust + Lumos Ring)
    if (sim.strollModeActive && sim.playerStrollAvatar) {
      const av = sim.playerStrollAvatar;
      const robe =
        STROLL_ROBE_WARDROBE[sim.state.settings.strollRobeId ?? 'burrow_classic'] ??
        STROLL_ROBE_WARDROBE.burrow_classic;

      // Ground-matched footstep dust/petal puff behind boots
      if (!this.reducedMotion && (av.stepDustTimer ?? 0) > 0 && av.stepDustGx !== undefined && av.stepDustGy !== undefined) {
        const dp = 1 - Math.min(1, (av.stepDustTimer ?? 0) / 0.42);
        const dPt = gridToScreen(av.stepDustGx, av.stepDustGy, cam, viewW, viewH, 2);
        const surf = av.lastFootstepSurface ?? 'grass';
        const dustCol =
          surf === 'stone'
            ? `rgba(245, 240, 224, ${(1 - dp) * 0.55})`
            : surf === 'wood'
              ? `rgba(253, 230, 138, ${(1 - dp) * 0.5})`
              : `rgba(187, 247, 208, ${(1 - dp) * 0.52})`;
        ctx.save();
        ctx.fillStyle = dustCol;
        ctx.beginPath();
        ctx.arc(dPt.sx - 4 * cam.zoom, dPt.sy - dp * 8 * cam.zoom, (3 + dp * 4.5) * cam.zoom, 0, Math.PI * 2);
        ctx.arc(dPt.sx + 5 * cam.zoom, dPt.sy - dp * 6 * cam.zoom, (2.2 + dp * 3.5) * cam.zoom, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      const pt = gridToScreen(av.gx, av.gy, cam, viewW, viewH, 10);
      if (pt.sx >= -80 && pt.sx <= viewW + 80 && pt.sy >= -80 && pt.sy <= viewH + 80) {
        const moving = Boolean(av.isMoving);
        const strideSin = this.reducedMotion || !moving ? 0 : Math.abs(Math.sin(av.walkPhase));
        const stride = strideSin * 4 * cam.zoom;
        const leanRad = this.reducedMotion || !moving ? 0 : Math.sin(av.walkPhase) * 0.055;
        const breathe = this.reducedMotion ? 0 : Math.sin(tSec * 2.8) * 0.022;
        const sqX = 1 - strideSin * 0.04 + breathe;
        const sqY = 1 + strideSin * 0.05 - breathe;
        const sp = this.sprites.get('staff_wizard');
        const sz = Math.max(38, 56 * cam.zoom);

        ctx.save();
        this.drawRadialGlow(pt.sx, pt.sy, sz * 0.62, robe.auraColor);

        // Lumos expanding spell ring when casting Chăm quanh
        if (av.waveTimer > 0 && !this.reducedMotion) {
          const wp = 1 - Math.min(1, av.waveTimer / 1.4);
          ctx.save();
          ctx.globalAlpha = (1 - wp) * 0.72;
          ctx.strokeStyle = robe.wandGlow;
          ctx.lineWidth = Math.max(2, 4 * cam.zoom * (1 - wp));
          ctx.beginPath();
          ctx.ellipse(pt.sx, pt.sy + 2 * cam.zoom, (24 + wp * 78) * cam.zoom, (12 + wp * 38) * cam.zoom, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        ctx.fillStyle = 'rgba(20, 20, 28, 0.34)';
        ctx.beginPath();
        ctx.ellipse(pt.sx, pt.sy + 4 * cam.zoom, sz * 0.3, sz * 0.14, 0, 0, Math.PI * 2);
        ctx.fill();
        if (sp) {
          ctx.save();
          ctx.translate(pt.sx, pt.sy - stride);
          ctx.rotate(leanRad);
          ctx.scale((av.facingLeft ? -1 : 1) * sqX, sqY);
          ctx.drawImage(sp, -sz * 0.5, -sz * 0.9, sz, sz);
          // Wardrobe scarf / cloak emblem accent across shoulder
          ctx.fillStyle = robe.scarfPrimary;
          ctx.beginPath();
          ctx.roundRect(-sz * 0.17, -sz * 0.44, sz * 0.34, sz * 0.09, sz * 0.04);
          ctx.fill();
          ctx.fillStyle = robe.scarfAccent;
          ctx.fillRect(-sz * 0.1, -sz * 0.44, sz * 0.06, sz * 0.09);
          ctx.fillRect(sz * 0.04, -sz * 0.44, sz * 0.06, sz * 0.09);
          ctx.restore();
        }
        ctx.font = `700 ${Math.max(10, Math.round(11 * cam.zoom))}px "Be Vietnam Pro", sans-serif`;
        ctx.textAlign = 'center';
        ctx.strokeStyle = '#1c130d';
        ctx.lineWidth = 3;
        const label = av.waveTimer > 0 ? '✨ Lumos!' : `Bạn · ${robe.labelVi}`;
        ctx.strokeText(label, pt.sx, pt.sy - sz * 0.94);
        ctx.fillStyle = robe.wandGlow;
        ctx.fillText(label, pt.sx, pt.sy - sz * 0.94);
        ctx.restore();
      }
    }

    // 3. Home Visitor Mystery Gifts left by neighbors on home yard
    if (!sim.isVisitingNeighbor) {
      const gifts = sim.state.neighborSocial?.homeVisitorGifts ?? [];
      for (const gift of gifts) {
        const pt = gridToScreen(gift.gx, gift.gy, cam, viewW, viewH, 10);
        if (pt.sx < -80 || pt.sx > viewW + 80 || pt.sy < -80 || pt.sy > viewH + 80) continue;
        const pulse = this.reducedMotion ? 0 : Math.sin(nowMs * 0.0055 + gift.gx) * 3 * cam.zoom;
        const gsz = Math.max(28, 38 * cam.zoom);
        const gSprite = this.sprites.get('ui_gift_box');
        ctx.save();
        this.drawRadialGlow(pt.sx, pt.sy + pulse, gsz * 0.72, 'rgba(251, 191, 36, 0.48)');
        if (gSprite) {
          ctx.drawImage(gSprite, pt.sx - gsz * 0.5, pt.sy - gsz * 0.8 + pulse, gsz, gsz);
        } else {
          ctx.font = `700 ${Math.round(22 * cam.zoom)}px "Be Vietnam Pro", sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillText('🎁', pt.sx, pt.sy + pulse);
        }
        ctx.font = `700 ${Math.max(10, Math.round(10 * cam.zoom))}px "Be Vietnam Pro", sans-serif`;
        ctx.textAlign = 'center';
        ctx.strokeStyle = '#1c130d';
        ctx.lineWidth = 3;
        const glbl = `🎁 ${gift.senderName}`;
        ctx.strokeText(glbl, pt.sx, pt.sy - gsz * 0.86 + pulse);
        ctx.fillStyle = '#fde68a';
        ctx.fillText(glbl, pt.sx, pt.sy - gsz * 0.86 + pulse);
        ctx.restore();
        this.hotspots.push({
          kind: 'home_visitor_gift',
          id: gift.id,
          sx: pt.sx,
          sy: pt.sy - gsz * 0.35,
          radius: Math.max(24, gsz * 0.65),
        });
      }
    }
  }

  private drawTutorialWorldTarget(
    sim: ParkSimulation,
    cam: Camera,
    viewW: number,
    viewH: number
  ): void { return cropsDrawTutorialWorldTarget(this, sim, cam, viewW, viewH); }

  /** Compact "+N" pill shown when more than MAX_BUBBLES_ON_SCREEN harvests
   *  are ready at once — anchored cleanly above the speech-pin crest so it never overlaps icons. */
  private drawHarvestOverflowPill(sx: number, sy: number, zoom: number, overflow: number): void { return cropsDrawHarvestOverflowPill(this, sx, sy, zoom, overflow); }

  private drawGhostPlacement(
    sim: ParkSimulation,
    item: CatalogItem,
    gx: number,
    gy: number,
    rotation: 0 | 1 | 2 | 3,
    cam: Camera,
    viewW: number,
    viewH: number,
    ignoreBuildingUid?: string,
    skipSprite = false
  ): void { return cropsDrawGhostPlacement(this, sim, item, gx, gy, rotation, cam, viewW, viewH, ignoreBuildingUid, skipSprite); }

  private drawLockedZonePlaque(
    sim: ParkSimulation,
    z: ZoneDef,
    cam: Camera,
    viewW: number,
    viewH: number
  ): void { return cropsDrawLockedZonePlaque(this, sim, z, cam, viewW, viewH); }

  public drawRadialGlow(x: number, y: number, r: number, color: string): void { return entitiesDrawRadialGlow(this, x, y, r, color); }

  private drawNightCandlelightPass(
    sim: ParkSimulation,
    cam: Camera,
    viewW: number,
    viewH: number,
    now: number,
    isFullNight: boolean
  ): void { return entitiesDrawNightCandlelightPass(this, sim, cam, viewW, viewH, now, isFullNight); }

  private drawWeatherParticles(
    sim: ParkSimulation,
    viewW: number,
    viewH: number,
    isNight: boolean,
    festival: string,
    weather: WeatherForecastSlot,
    now: number,
    skipGpuHandledWeather = false
  ): void {
    return entitiesDrawWeatherParticles(
      this,
      sim,
      viewW,
      viewH,
      isNight,
      festival,
      weather,
      now,
      skipGpuHandledWeather
    );
  }

  /**
   * Live Narrative Pulse ("Hello Beat" + periodic village surprise):
   * A Snowy Owl glides across the sunlit village with a ribbon-tied parcel and
   * drops an interactive gift onto the Hogsmeade Station cobbles.
   */
  private drawAndTickOwlPostEvent(
    sim: ParkSimulation,
    cam: Camera,
    viewW: number,
    viewH: number,
    now: number,
    isNight: boolean,
    hideInteractive: boolean
  ): void { return entitiesDrawAndTickOwlPostEvent(this, sim, cam, viewW, viewH, now, isNight, hideInteractive); }

  /**
   * Commits the "Sunlit Hogsmeade" golden-hour visual hook:
   *  - Warm honey sun-bloom + diagonal god-rays slanting gently from the sun
   *  - Soft warm storybook vignette framing the four corners toward the village center
   */
  private drawGoldenAtmosphereAndVignette(
    viewW: number,
    viewH: number,
    period: 'dawn' | 'day' | 'dusk' | 'night',
    weather: WeatherForecastSlot
  ): void { return entitiesDrawGoldenAtmosphereAndVignette(this, viewW, viewH, period, weather); }

  /**
   * Post-FX Layer 1: Warm Golden-Violet Radial Bloom on crop / good / gnome harvest.
   * Draws a soft expanding ring with alpha <= 0.35 at the latest harvest location.
   */
  private drawHarvestBloom(now: number, zoom: number): void { return entitiesDrawHarvestBloom(this, now, zoom); }

  /**
   * Post-FX Layer 2: Day / Night Atmospheric Tint Overlay.
   * Night: cold navy-blue tint (alpha <= 0.18).
   * Dusk: warm sunset-orange glow (alpha <= 0.12).
   * Uses 'soft-light' blend mode with graceful fallback to 'source-over'.
   */
  private drawDayNightLightLayer(
    viewW: number,
    viewH: number,
    period: 'dawn' | 'day' | 'dusk' | 'night'
  ): void { return entitiesDrawDayNightLightLayer(this, viewW, viewH, period); }

  // Interactive Isometric Minimap Radar Renderer (rotation-aware)!
  public renderMinimap(minimapCanvas: HTMLCanvasElement, sim: ParkSimulation, cam: Camera): void { return entitiesRenderMinimap(this, minimapCanvas, sim, cam); }
}

/**
 * Removes Canvas2D overlay hotspots appended at `>= existingCount` whose `(kind, id)` pair
 * was already populated by `WebGL2WorldRenderer.syncInteractiveHotspots`, while preserving
 * all Canvas2D-only hotspots (`visitor_gift`, `roaming_pet`, `field_micro_event`, `home_visitor_gift`,
 * or ripe-crop bubbles not present in WebGL2's list).
 */
export function dedupePreservedHotspots(
  hotspots: ScreenHotspot[],
  existingCount: number
): void {
  if (existingCount <= 0 || hotspots.length <= existingCount) return;
  const existingKeys = new Set<string>();
  for (let i = 0; i < existingCount; i++) {
    const h = hotspots[i];
    existingKeys.add(`${h.kind}:${h.id}`);
  }
  for (let i = hotspots.length - 1; i >= existingCount; i--) {
    const h = hotspots[i];
    if (existingKeys.has(`${h.kind}:${h.id}`)) {
      hotspots.splice(i, 1);
    }
  }
}
