// Mốc 1–3: Zero-Allocation TypedArray WorldRenderSnapshot + IsoSceneSortedPass Collector.
// - Tách biệt hoàn toàn khỏi mutation của ParkSimulation.
// - Địa hình (5.184 ô), sông Ottery và thảm cỏ GPU chỉ cập nhật khi `terrainRevision` đổi (0.00ms CPU mỗi frame khi kéo/zoom camera).
// - Toàn bộ công trình, ruộng cây, cầu đá, rừng cây và dân làng trộn chung vào 1 đồ thị tô-pô Kahn (`IsoSceneSortedPass`) để giữ chuẩn 100% thứ tự che khuất Isometric 2.5D.

import { FARM_CROPS, getCatalogItem, PASTURE_ANIMALS } from '../data/catalog';
import { GRID_SIZE, isWaterLikeTerrain } from '../data/zones';
import {
  Camera,
  ELEV_PX,
  getCameraFocusGrid,
  rotateGridPoint,
  rotateGridRect,
  shouldFlipBuildingSprite,
  TILE_H,
  TILE_W,
  worldIso,
} from '../engine/isometric';
import { resolveSeasonFromDayCount, SeasonId } from '../engine/presentationCeiling';
import {
  buildLockedSceneryCatalog,
  LockedSceneryProp,
  resolveWinterScenerySpriteKey,
  rotTileToWorldTile,
  ScreenHotspot,
  WINTER_VALLEY_CHRISTMAS_SPOTS,
} from '../engine/rendererShared';
import {
  resolveCatalogPropSpriteKey,
  resolveFarmlandPlotSpritePair,
} from '../engine/spriteLoader';
import {
  getVillagerBaseHeightPx,
  resolveVillagerLocomotionSprite,
} from '../engine/villagerLocomotion';
import {
  createBeastLocomotionPose,
  evaluateBeastLocomotion,
  getBeastAnimationSet,
  resolveSanctuaryBeastBaseKey,
} from '../engine/beastLocomotion';
import { getHarmonizedSpriteScale } from './spriteLightingProfile';
import { computeWorkshopKineticState } from './workshopKinetics';
import type { ParkSimulation } from '../sim/simulation';
import {
  CatalogItem,
  ConnectablePlotGroup,
  PathType,
  PlacedBuilding,
  ValleyVillagerEntity,
  ValleyVillagerId,
  VillagerEmoteKind,
  WeatherKind,
} from '../types/game';
import type { SkeletalEntityPose } from './spine/spineAdapter';
import { getNamedSpineBundle, SpineBundleGroup } from './spine/spineSkeletonRuntime';

export interface ResolvedVillagerEmoteState {
  activeEmote: VillagerEmoteKind;
  cheerWeight: number;
  waveWeight: number;
  rainHuddleWeight: number;
}

/**
 * Pure deterministic Spine villager emote resolver.
 * Priority: explicit `cheer` / `wave` reaction -> neighbor-visit welcome wave -> unveil gathering cheer,
 * while `rain_huddle` (hunched posture + warm brass-canopy umbrella) layers cleanly during `rain` / `storm`.
 */
export function resolveVillagerEmoteState(
  v: Pick<
    ValleyVillagerEntity,
    'state' | 'moodBubble' | 'bubbleTimer' | 'greetReactTimer' | 'emoteKind' | 'emoteTimer'
  >,
  weatherKind: WeatherKind,
  isVisitingNeighbor: boolean,
  nowMs: number,
  villagerIndex: number,
  reducedMotion: boolean
): ResolvedVillagerEmoteState {
  const isRainy = weatherKind === 'rain' || weatherKind === 'storm' || v.moodBubble === '☔';
  const rainHuddleWeight = isRainy ? 1 : 0;

  let cheerWeight = 0;
  let waveWeight = 0;

  if (!reducedMotion) {
    const emoteT = Math.max(0, v.emoteTimer ?? 0);
    const greetT = Math.max(0, v.greetReactTimer ?? 0);
    if (v.emoteKind === 'cheer' && emoteT > 0) {
      cheerWeight = Math.min(1, emoteT / 0.5);
    } else if (v.emoteKind === 'wave' && emoteT > 0) {
      waveWeight = Math.min(1, emoteT / 0.5);
    } else if (greetT > 0) {
      if (v.moodBubble === '🎉' || v.moodBubble === '👏') {
        cheerWeight = Math.min(1, greetT / 0.6);
      } else {
        waveWeight = Math.min(1, greetT / 0.6);
      }
    } else if (
      (v.moodBubble === '🎉' || v.moodBubble === '👏') &&
      v.bubbleTimer > 0 &&
      v.state !== 'walking' &&
      !isRainy
    ) {
      cheerWeight = Math.min(1, v.bubbleTimer / 0.6);
    } else if (isVisitingNeighbor && v.state !== 'walking' && !isRainy) {
      // Warm periodic welcoming wave from neighbor valley villagers
      const cycle = ((nowMs * 0.001 + villagerIndex * 2.3) % 7.0 + 7.0) % 7.0;
      if (cycle < 2.2) {
        const edge = Math.min(cycle / 0.35, (2.2 - cycle) / 0.35, 1);
        waveWeight = Math.max(0, edge) * 0.85;
      }
    }
  }

  let activeEmote: VillagerEmoteKind = 'none';
  if (cheerWeight > 0.01) activeEmote = 'cheer';
  else if (waveWeight > 0.01) activeEmote = 'wave';
  else if (rainHuddleWeight > 0.01) activeEmote = 'rain_huddle';

  return {
    activeEmote,
    cheerWeight,
    waveWeight,
    rainHuddleWeight,
  };
}

export const TERRAIN_STRIDE = 8; // [wx, wy, r, g, b, pathKind, elev, seed]

/**
 * Deterministic 5-bit basePathKind table (0 = none, 1..24 = rendered road styles).
 * Packed in `terrainData[ti + 5]` as `basePathKind + curbMask * 32` (max 24 + 15 * 32 = 504),
 * decoded in `TERRAIN_FS` as `basePathKind = rawPath & 31; curbMask = rawPath >> 5;`.
 */
export const PATH_KIND_BY_TYPE: Readonly<Record<PathType, number>> = {
  none: 0,
  cobble: 1,
  wood_pier: 2,
  snow_brick: 3,
  queue_gold: 4,
  terracotta_brick: 5,
  sakura_flagstone: 6,
  moss_stepping: 7,
  golden_yellow_brick: 8,
  blue_slate: 9,
  bamboo_boardwalk: 10,
  marble_checker: 11,
  sandstone_mosaic: 12,
  autumn_leaf_trail: 13,
  river_pebble: 14,
  red_carpet_royal: 15,
  hex_honeycomb: 16,
  amethyst_rune: 17,
  pastel_candy: 18,
  basalt_ember: 19,
  beach_shell_sand: 20,
  lavender_cobble: 21,
  timber_log_slices: 22,
  crystal_ice_tile: 23,
  emerald_garden_tile: 24,
};

/** Pure helper encoding a `PathType` into its 5-bit WebGL2 shader `basePathKind` (`0..24`). */
export function encodePathKind(path: PathType): number {
  return PATH_KIND_BY_TYPE[path] ?? 0;
}
export const WATER_STRIDE = 6;   // [wx, wy, shoreMask, depthFactor, unlocked, seed]
export const GRASS_STRIDE = 6;   // [wx, wy, heightPx, hueVar, phaseSeed, flowerFlag]
export const SCENE_STRIDE = 12;  // [wx, wy, drawW, drawH, spriteId, swayAmp, rotRad, pivotY, alpha, shadowScale, emissiveBoost, phaseSeed]
export const LIGHT_STRIDE = 8;   // [wx, wy, zHeight, radius, r, g, b, intensity]
export const INTERACTOR_STRIDE = 4; // [wx, wy, radius, strength]
export const PARTICLE_STRIDE = 6; // [wx, wy, size, r, g, b]

const MAX_SCENE_INSTANCES = 2048;
const MAX_GRASS_CAPACITY = 8000;
const MAX_LIGHT_SLOTS = 16;
const MAX_INTERACTOR_SLOTS = 16;
export const MAX_PARTICLE_INSTANCES = 320;
const MAX_CHIMNEY_EMITTERS = 24;
const CHIMNEY_STRIDE = 4; // [wx, wy, seed, queueDepth] (0 = cozy idle cottage woodsmoke, 1..5 = active workshop queue depth)
const BEAST_POSE_SCRATCH = createBeastLocomotionPose();
const COTTAGE_CHIMNEY_IDS: ReadonlySet<string> = new Set([
  'burrow_house_canon',
  'molly_apple_bakery',
  'burrow_broomsticks_canon',
  'burrow_honeydukes_canon',
  'three_broomsticks',
  'hagrid_pumpkin_hut',
  'hagrid_bowtruckle',
  'owlery_elf_hut',
]);

// Pre-allocated static isometric farmland cluster layouts (0 per-frame GC allocations, back-to-front sorted by y)
const FARMLAND_CLUSTER_9: ReadonlyArray<readonly [number, number, number]> = (() => {
  const uv = [0.24, 0.5, 0.76] as const;
  const pts: Array<[number, number, number]> = [];
  let idx = 0;
  for (let i = 0; i < uv.length; i++) {
    for (let j = 0; j < uv.length; j++) {
      const u = uv[i];
      const v = uv[j];
      pts.push([(u - v) * 0.455, -0.4888 + (u + v - 1.0) * 0.395, idx++]);
    }
  }
  pts.sort((a, b) => a[1] - b[1] || a[0] - b[0]);
  return pts;
})();

const FARMLAND_CLUSTER_5: ReadonlyArray<readonly [number, number, number]> = [
  [0.0, -0.4888 - 0.52 * 0.395, 0],   // back corner (0.24, 0.24)
  [-0.2366, -0.4888, 2],               // left corner (0.24, 0.76)
  [0.2366, -0.4888, 6],                // right corner (0.76, 0.24)
  [0.0, -0.4888, 4],                   // center (0.5, 0.5)
  [0.0, -0.4888 + 0.52 * 0.395, 8],    // front corner (0.76, 0.76)
];

export interface SpriteAtlasHandle {
  id: number;
  width: number;
  height: number;
}

export interface SpriteIdResolver {
  resolve(key: string): SpriteAtlasHandle | undefined;
}

export interface YuleMagicalLightProfile {
  family: 'ice-patronus' | 'fairy-violet' | 'slytherin-emerald' | 'festive-gold';
  rgb: [number, number, number];
  radius: number;
  intensity: number;
  emissiveBoost: number;
  activeInDaySnow: boolean;
  secondaryLakePool?: boolean;
}

const YULE_ICE_PATRONUS_IDS: ReadonlySet<string> = new Set([
  'yule_goblet_blue_brazier',
  'yule_hermione_bluebell_jars',
  'yule_stag_patronus_topiary',
  'yule_ice_phoenix_fountain',
  'yule_ice_stag_sculpture',
  'yule_ice_swan_arch',
  'yule_sword_frozen_pool',
  'yule_mirror_of_erised',
  'yule_castle_snowglobe',
  'yule_crystal_banquet_table',
  'yule_crystal_lotus_fountain_pot',
  'yule_blue_spruce_starlight',
  'yule_hogwarts_boathouse_ice',
]);

const YULE_FAIRY_VIOLET_IDS: ReadonlySet<string> = new Set([
  'yule_glowing_puffapod_bush',
  'yule_birch_fairy_grove',
  'yule_weasley_wheezes_facade',
  'yule_poinsettia_cauldron',
  'yule_sugarplum_tower',
]);

const YULE_EMERALD_IDS: ReadonlySet<string> = new Set([
  'yule_slytherin_serpent_mascot',
  'yule_four_house_hourglasses',
]);

/**
 * Bảng phân màu đèn GPU chuyên biệt cho bộ sưu tập Giáng Sinh `yule_*` (0 đụng file PNG):
 * - Lửa Cốc Lửa / Lọ Chuông Xanh Hermione / Hươu Patronus / Tượng Băng -> Lam Băng & Bạc Patronus
 * - Bụi Puffapod / Rừng Tiên / Tiệm Phù Thủy Quỷ Quái -> Tím Hồng Phép Thuật
 * - Linh Vật Slytherin / Đồng Hồ Cát Nhà -> Lục Bảo
 * - Cây Thông Đại Sảnh / Lâu Đài Hogwarts Thu Nhỏ / Đèn Hogsmeade -> Vàng Nến Ấm Áp
 */
export function resolveYuleMagicalLightProfile(itemId: string): YuleMagicalLightProfile | null {
  if (!itemId.startsWith('yule_')) return null;
  if (YULE_ICE_PATRONUS_IDS.has(itemId)) {
    return {
      family: 'ice-patronus',
      rgb: [0.28, 0.80, 1.0],
      radius: 175,
      intensity: 1.38,
      emissiveBoost: 1.28,
      activeInDaySnow: true,
    };
  }
  if (YULE_FAIRY_VIOLET_IDS.has(itemId)) {
    return {
      family: 'fairy-violet',
      rgb: [0.94, 0.52, 1.0],
      radius: 170,
      intensity: 1.25,
      emissiveBoost: 1.18,
      activeInDaySnow: false,
    };
  }
  if (YULE_EMERALD_IDS.has(itemId)) {
    return {
      family: 'slytherin-emerald',
      rgb: [0.20, 0.94, 0.62],
      radius: 155,
      intensity: 1.16,
      emissiveBoost: 1.12,
      activeInDaySnow: false,
    };
  }
  const isGrandYuleLandmark =
    itemId === 'yule_mini_hogwarts_castle' ||
    itemId === 'yule_great_hall_tree' ||
    itemId === 'yule_gringotts_dragon_dome' ||
    itemId === 'yule_hogwarts_snow_loco';
  return {
    family: 'festive-gold',
    rgb: [1.0, 0.76, 0.30],
    radius: isGrandYuleLandmark ? 215 : 162,
    intensity: isGrandYuleLandmark ? 1.44 : 1.08,
    emissiveBoost: isGrandYuleLandmark ? 1.26 : 1.05,
    activeInDaySnow: false,
    secondaryLakePool: itemId === 'yule_mini_hogwarts_castle',
  };
}

export type SceneTintFlag = 0 | 1 | 2 | 3 | 4; // 0=normal, 1=valid-ghost, 2=invalid-ghost, 3=selected, 4=bulldoze

export interface GameplayRenderOverlay {
  hoverTile?: { gx: number; gy: number } | null;
  selectedCatalogItem?: CatalogItem | null;
  rotation?: 0 | 1 | 2 | 3;
  bulldozerActive?: boolean;
  selectedBuildingUid?: string | null;
  movingBuildingUid?: string | null;
  hotspotsOut?: ScreenHotspot[];
  skipReadyBubbleSprites?: boolean;
  /** Adaptive DPR cap from main frame-pacing controller (honored by WebGL2 on mobile thermal pressure). */
  adaptiveDprCap?: number;
  /** Shared tactile squash-and-stretch timestamps from IsometricRenderer for WebGL2 parity. */
  squashMap?: Map<string, number>;
  /** Shared construction-completion elastic pop timestamps from IsometricRenderer for WebGL2 parity. */
  completionPopMap?: Map<string, number>;
  /** Screen-space world shake offsets (px) from JuiceFX for WebGL2 camera parity. */
  shakeX?: number;
  shakeY?: number;
}

const SPINE_WORKSHOP_OVERLAY_KEYS: ReadonlySet<string> = new Set([
  'molly_apple_bakery',
  'burrow_cider_apiary',
  'burrow_self_knitting_loom',
  'burrow_windmill_canon',
  'burrow_broomsticks_canon',
  'burrow_reed_pond_mill',
]);
const SPINE_BEAST_SKIN_BY_SPRITE: Readonly<Record<string, string>> = {
  beast_hen: 'hen',
  beast_sheep: 'sheep',
  beast_cow: 'cow',
  beast_puffskein: 'puffskein',
  beast_niffler: 'niffler',
  beast_phoenix: 'phoenix',
};
const MAX_SKELETAL_SLOTS = 72;

interface TopoSceneSlot {
  rxMin: number;
  ryMin: number;
  rxMax: number;
  ryMax: number;
  depth: number;
  wx: number;
  wy: number;
  drawW: number;
  drawH: number;
  spriteId: number;
  swayAmp: number;
  rotRad: number;
  pivotY: number;
  alpha: number;
  tintFlag: SceneTintFlag;
  skeletalPoseIdx: number; // -1 for instanced sprite, >=0 for articulated Spine slot!
  shadowScale: number;
  emissiveBoost: number;
  phaseSeed: number;
  extraCount: number; // 0..4 attached overlay sprites (rotor / crop cluster / scaffolding / unveil ribbon / ready bubble)
  extraStart: number;
}

interface ExtraOverlaySprite {
  wx: number;
  wy: number;
  drawW: number;
  drawH: number;
  spriteId: number;
  swayAmp: number;
  rotRad: number;
  pivotY: number;
  alpha: number;
  tintFlag: SceneTintFlag;
  shadowScale: number;
  emissiveBoost: number;
  phaseSeed: number;
}

const VALLEY_FLORA_SPOTS: ReadonlyArray<[number, number, string, number, boolean]> = [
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

const SCENIC_RIVER_BRIDGES: ReadonlyArray<[number, number, number, number]> = [
  [4, 22, 4.18, 22.25],
  [4, 34, 4.55, 34.25],
];

function hash2d(x: number, y: number): number {
  let h = (x * 374761393 + y * 668265263) | 0;
  h = ((h ^ (h >>> 13)) * 1274126177) | 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

function parseRgbaRgb(cssColor: string | undefined, fallback: [number, number, number]): [number, number, number] {
  if (!cssColor) return fallback;
  const m = cssColor.match(/(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
  if (!m) return fallback;
  return [Number(m[1]) / 255, Number(m[2]) / 255, Number(m[3]) / 255];
}

export class WorldRenderSnapshotCollector {
  // Dirty-cached static GPU buffers (only rebuilt when grid/zones/rotation/grassBudget changes)
  public readonly terrainData = new Float32Array(GRID_SIZE * GRID_SIZE * TERRAIN_STRIDE);
  public terrainCount = 0;

  public readonly waterData = new Float32Array(GRID_SIZE * GRID_SIZE * WATER_STRIDE);
  public waterCount = 0;

  public readonly grassData = new Float32Array(MAX_GRASS_CAPACITY * GRASS_STRIDE);
  public grassCount = 0;

  public staticDirtyGeneration = 0;
  private cachedStaticKey = '';

  // Reusable per-frame scratch maps & cached reduced-motion state (0 allocation per frame)
  private readonly buildingByUidScratch = new Map<string, PlacedBuilding>();
  private cachedReducedMotion: boolean | null = null;
  private reducedMotionMq: MediaQueryList | null = null;
  private readonly handleReducedMotionChange = (ev: MediaQueryListEvent): void => {
    this.cachedReducedMotion = ev.matches;
  };

  private isReducedMotion(): boolean {
    if (this.cachedReducedMotion === null) {
      const mq =
        typeof window !== 'undefined'
          ? window.matchMedia?.('(prefers-reduced-motion: reduce)')
          : undefined;
      this.cachedReducedMotion = Boolean(mq?.matches);
      if (mq && !this.reducedMotionMq) {
        this.reducedMotionMq = mq;
        mq.addEventListener?.('change', this.handleReducedMotionChange);
      }
    }
    return this.cachedReducedMotion;
  }

  public destroy(): void {
    this.reducedMotionMq?.removeEventListener?.('change', this.handleReducedMotionChange);
    this.reducedMotionMq = null;
  }

  public get terrainRevision(): number {
    return this.staticDirtyGeneration;
  }

  // Dynamic per-frame pre-allocated SoA TypedArrays (0 GC allocation per frame!)
  public readonly sceneData = new Float32Array(MAX_SCENE_INSTANCES * SCENE_STRIDE);
  public readonly sceneSpriteIds = new Uint16Array(MAX_SCENE_INSTANCES);
  public readonly sceneTintFlags = new Uint8Array(MAX_SCENE_INSTANCES);
  public sceneCount = 0;

  // Range-sliced Spine / Articulated Skeletal slot interleaving (Iron Law #3)
  public readonly skeletalSortedIndices = new Int32Array(MAX_SKELETAL_SLOTS);
  public readonly skeletalPoses: SkeletalEntityPose[] = Array.from(
    { length: MAX_SKELETAL_SLOTS },
    () => ({
      villagerId: 'molly' as ValleyVillagerId,
      bundleGroup: 'villagers' as SpineBundleGroup,
      skinId: undefined,
      wx: 0,
      wy: 0,
      drawW: 0,
      drawH: 0,
      spriteId: 0,
      walkPhase: 0,
      isWalking: false,
      facingLeft: false,
      alpha: 1,
      greetWave: 0,
      tendingLean: 0,
      phaseSeed: 0,
      cheerWeight: 0,
      waveWeight: 0,
      rainHuddleWeight: 0,
      activeEmote: 'none' as VillagerEmoteKind,
    })
  );
  private readonly rawSkeletalPoses: SkeletalEntityPose[] = Array.from(
    { length: MAX_SKELETAL_SLOTS },
    () => ({
      villagerId: 'molly' as ValleyVillagerId,
      bundleGroup: 'villagers' as SpineBundleGroup,
      skinId: undefined,
      wx: 0,
      wy: 0,
      drawW: 0,
      drawH: 0,
      spriteId: 0,
      walkPhase: 0,
      isWalking: false,
      facingLeft: false,
      alpha: 1,
      greetWave: 0,
      tendingLean: 0,
      phaseSeed: 0,
      cheerWeight: 0,
      waveWeight: 0,
      rainHuddleWeight: 0,
      activeEmote: 'none' as VillagerEmoteKind,
    })
  );
  public skeletalCount = 0;

  private readonly chimneyEmitters = new Float32Array(MAX_CHIMNEY_EMITTERS * CHIMNEY_STRIDE); // [wx, wy, seed, queueDepth]
  public chimneyCount = 0;

  public readonly lightData = new Float32Array(MAX_LIGHT_SLOTS * LIGHT_STRIDE);
  public lightCount = 0;

  public readonly interactorData = new Float32Array(MAX_INTERACTOR_SLOTS * INTERACTOR_STRIDE);
  public interactorCount = 0;

  public readonly particleData = new Float32Array(MAX_PARTICLE_INSTANCES * PARTICLE_STRIDE);
  public particleCount = 0;

  // Pillar 4: Zero-allocation world-space snow / rain-mud footprint ring buffer [wx, wy, angleRad, spawnedMs]
  private readonly footprintRing = new Float32Array(32 * 4);
  private footprintCursor = 0;
  private footprintCount = 0;
  private readonly lastFootprintPosByVillager = new Map<string, { wx: number; wy: number; at: number }>();

  public period: 'dawn' | 'day' | 'dusk' | 'night' = 'day';
  public weatherKind: WeatherKind = 'sunny';
  public seasonId: SeasonId = 'spring';
  public sunShadowDx = 9;
  public sunShadowDy = 4.5;

  private readonly lockedScenery: LockedSceneryProp[] = buildLockedSceneryCatalog();
  private readonly unlockedZonesSet = new Set<string>();

  // Pre-allocated Topological Sort pools
  private readonly slots: TopoSceneSlot[] = Array.from({ length: MAX_SCENE_INSTANCES }, () => ({
    rxMin: 0,
    ryMin: 0,
    rxMax: 0,
    ryMax: 0,
    depth: 0,
    wx: 0,
    wy: 0,
    drawW: 0,
    drawH: 0,
    spriteId: 0,
    swayAmp: 0,
    rotRad: 0,
    pivotY: 0,
    alpha: 1,
    tintFlag: 0,
    skeletalPoseIdx: -1,
    shadowScale: 1,
    emissiveBoost: 0,
    phaseSeed: 0,
    extraCount: 0,
    extraStart: 0,
  }));
  private readonly extras: ExtraOverlaySprite[] = Array.from({ length: MAX_SCENE_INSTANCES }, () => ({
    wx: 0,
    wy: 0,
    drawW: 0,
    drawH: 0,
    spriteId: 0,
    swayAmp: 0,
    rotRad: 0,
    pivotY: 0,
    alpha: 1,
    tintFlag: 0,
    shadowScale: 0,
    emissiveBoost: 0,
    phaseSeed: 0,
  }));

  private topoHead = new Int32Array(MAX_SCENE_INSTANCES);
  private topoTail = new Int32Array(MAX_SCENE_INSTANCES);
  private topoInDeg = new Int32Array(MAX_SCENE_INSTANCES);
  private topoReady = new Int32Array(MAX_SCENE_INSTANCES);
  private topoEmitted = new Uint8Array(MAX_SCENE_INSTANCES);
  private topoSweepOrder = new Int32Array(MAX_SCENE_INSTANCES);
  private topoIsoL = new Float32Array(MAX_SCENE_INSTANCES);
  private topoIsoR = new Float32Array(MAX_SCENE_INSTANCES);
  private topoEdgeCap = 8192;
  private topoNext = new Int32Array(8192);
  private topoTo = new Int32Array(8192);

  // Pre-allocated light candidate buffer for nearest-light selection
  private readonly lightCandidates: Array<{
    distSq: number;
    wx: number;
    wy: number;
    z: number;
    radius: number;
    r: number;
    g: number;
    b: number;
    intensity: number;
  }> = Array.from({ length: 128 }, () => ({
    distSq: 0,
    wx: 0,
    wy: 0,
    z: 0,
    radius: 0,
    r: 1,
    g: 1,
    b: 1,
    intensity: 1,
  }));

  private ensureEdgeCap(needed: number): void {
    if (needed <= this.topoEdgeCap) return;
    this.topoEdgeCap = Math.max(this.topoEdgeCap * 2, needed);
    const next = new Int32Array(this.topoEdgeCap);
    const to = new Int32Array(this.topoEdgeCap);
    next.set(this.topoNext);
    to.set(this.topoTo);
    this.topoNext = next;
    this.topoTo = to;
  }

  public collect(
    sim: ParkSimulation,
    cam: Camera,
    viewW: number,
    viewH: number,
    nowMs: number,
    sprites: SpriteIdResolver,
    maxGrassInstances: number,
    maxPointLights: number,
    pointerWorld: { wx: number; wy: number; active: boolean },
    lumosWandEnabled: boolean,
    overlay?: GameplayRenderOverlay
  ): void {
    const viewRot = cam.viewRot ?? 0;
    this.period = sim.getRealTimePeriod();
    const weather = sim.getCurrentWeather(nowMs);
    this.weatherKind = weather.kind;
    const yuleMode = sim.state?.settings?.yuleThemeMode ?? 'auto';
    const yuleActive =
      yuleMode === 'off'
        ? false
        : (typeof sim.isWinterMainMapActive === 'function' && sim.isWinterMainMapActive()) ||
          sim.getActiveFestival() === 'christmas' ||
          (typeof sim.isYuleVisualThemeActive === 'function' && sim.isYuleVisualThemeActive());
    const season = resolveSeasonFromDayCount(sim.state.level ?? 1, yuleActive ? 'winter' : 'auto');
    this.seasonId = yuleMode === 'off' && season.id === 'winter' ? 'autumn' : season.id;

    if (this.period === 'dawn') {
      this.sunShadowDx = 14;
      this.sunShadowDy = 5.5;
    } else if (this.period === 'dusk') {
      this.sunShadowDx = -15;
      this.sunShadowDy = 6.0;
    } else if (this.period === 'night') {
      this.sunShadowDx = 8;
      this.sunShadowDy = 4.5;
    } else {
      this.sunShadowDx = 9.5;
      this.sunShadowDy = 4.2;
    }

    this.unlockedZonesSet.clear();
    for (const zid of sim.state.unlockedZones) {
      this.unlockedZonesSet.add(zid);
    }

    const staticKey = `${sim.stateRevision}|${viewRot}|${season.id}|${yuleActive ? 1 : 0}|${sim.state.sandboxMode ? 1 : 0}|${maxGrassInstances}`;
    if (this.cachedStaticKey !== staticKey) {
      this.cachedStaticKey = staticKey;
      this.rebuildStaticValleyBuffers(sim, viewRot, yuleActive, season.id, maxGrassInstances);
      this.staticDirtyGeneration++;
    }

    this.collectInteractors(sim, viewRot, pointerWorld);
    this.collectSortedSceneAndLights(
      sim,
      cam,
      viewW,
      viewH,
      nowMs,
      sprites,
      maxPointLights,
      pointerWorld,
      lumosWandEnabled,
      overlay
    );
    this.collectAtmosphericParticles(cam, nowMs);
  }

  private rebuildStaticValleyBuffers(
    sim: ParkSimulation,
    viewRot: 0 | 1 | 2 | 3,
    yuleActive: boolean,
    seasonId: SeasonId,
    maxGrassInstances: number
  ): void {
    let tCount = 0;
    let wCount = 0;
    const grassEligibleTiles: Array<[number, number, number]> = [];

    for (let gy = 0; gy < GRID_SIZE; gy++) {
      const row = sim.grid[gy];
      for (let gx = 0; gx < GRID_SIZE; gx++) {
        const c = row[gx];
        const unlocked = sim.state.sandboxMode || this.unlockedZonesSet.has(c.zoneId);
        const { rx0, ry0 } = rotateGridRect(gx, gy, 1, 1, viewRot);
        const elev = c.elevation ?? 0;
        const wx = (rx0 - ry0) * (TILE_W * 0.5);
        const wy = (rx0 + ry0 + 1) * (TILE_H * 0.5) - elev * ELEV_PX;
        const seed = hash2d(gx, gy);

        if (isWaterLikeTerrain(c.terrain)) {
          const isSea = c.terrain === 'sea';
          // Encode neighbor land flags (ry-1, rx+1, ry+1, rx-1 in rotated diamond space) for shoreline SDF foam
          let shoreMask = 0;
          const neighbors: ReadonlyArray<[number, number]> = [
            [gx, gy - 1],
            [gx + 1, gy],
            [gx, gy + 1],
            [gx - 1, gy],
          ];
          for (const [ngx, ngy] of neighbors) {
            const outOfMap = ngx < 0 || ngy < 0 || ngx >= GRID_SIZE || ngy >= GRID_SIZE;
            if (isSea && outOfMap) continue; // Open Cornish ocean horizon never draws a fake shore rim!
            if (!isWaterLikeTerrain(sim.grid[ngy]?.[ngx]?.terrain)) {
              const { rx0: nrx, ry0: nry } = rotateGridRect(ngx, ngy, 1, 1, viewRot);
              const drx = nrx - rx0;
              const dry = nry - ry0;
              if (dry === -1) shoreMask |= 1;
              else if (drx === 1) shoreMask |= 2;
              else if (dry === 1) shoreMask |= 4;
              else if (drx === -1) shoreMask |= 8;
            }
          }
          const seaDepthBoost = isSea ? 1.38 + Math.min(0.55, Math.max(0, (gy - 75) * 0.055)) : 0;
          const depthFactor = isSea
            ? shoreMask === 0
              ? Math.max(1.55, seaDepthBoost)
              : 1.32
            : shoreMask === 0
              ? 1.0
              : 0.42;

          const wi = wCount * WATER_STRIDE;
          this.waterData[wi] = wx;
          this.waterData[wi + 1] = wy;
          this.waterData[wi + 2] = shoreMask;
          this.waterData[wi + 3] = depthFactor;
          this.waterData[wi + 4] = unlocked ? 1.0 : 0.55;
          this.waterData[wi + 5] = seed;
          wCount++;
          continue;
        }

        let r = 0.36;
        let g = 0.63;
        let b = 0.175;
        let terrainKindCode = 0; // 0 = meadow grass, 1 = forest, 2 = stone plaza, 3 = snow field, 4 = coastal beach sand
        const effectiveTerrain = c.terrain;

        // Zero per-tile random RGB jumps on natural terrain so adjacent isometric diamonds
        // weld with 0.00 seam; all rolling hills, clover beds, beach dunes & snow drifts are Continuous FBM in TERRAIN_FS!
        if (effectiveTerrain === 'sand') {
          r = 0.92;
          g = 0.825;
          b = 0.59;
          terrainKindCode = 4;
        } else if (effectiveTerrain === 'snow') {
          r = 0.92;
          g = 0.95;
          b = 0.99;
          terrainKindCode = 3;
        } else if (effectiveTerrain === 'stone') {
          r = 0.82 + (seed - 0.5) * 0.03;
          g = 0.74 + (seed - 0.5) * 0.03;
          b = 0.61 + (seed - 0.5) * 0.025;
          terrainKindCode = 2;
        } else if (effectiveTerrain === 'volcanic') {
          // Dark volcanic basalt matching Canvas2D TERRAIN_PALETTE.volcanic
          r = 0.28 + (seed - 0.5) * 0.025;
          g = 0.24 + (seed - 0.5) * 0.02;
          b = 0.23 + (seed - 0.5) * 0.02;
          terrainKindCode = 2;
        } else if (effectiveTerrain === 'forest') {
          r = 0.26;
          g = 0.55;
          b = 0.175;
          terrainKindCode = 1;
        } else {
          terrainKindCode = 0;
          if (seasonId === 'autumn') {
            r = 0.42;
            g = 0.63;
            b = 0.165;
          } else {
            // Vibrant sunlit Hang Sóc emerald meadow (#5ea82b -> #84cc36)
            r = 0.365;
            g = 0.655;
            b = 0.168;
          }
        }

        if (!unlocked) {
          r = r * 0.90 + 0.06;
          g = g * 0.91 + 0.06;
          b = b * 0.92 + 0.07;
        }

        const basePathKind = encodePathKind(c.path);

        let pathCode = 0;
        if (basePathKind > 0) {
          // Encode non-path neighbor edges (1=ry-1, 2=rx+1, 4=ry+1, 8=rx-1) so connected road tiles weld seamlessly!
          // Pack 5-bit basePathKind (1..24) + 4-bit curbMask (0..15) * 32 (max 504).
          let curbMask = 0;
          const roadNeighbors: ReadonlyArray<[number, number]> = [
            [gx, gy - 1],
            [gx + 1, gy],
            [gx, gy + 1],
            [gx - 1, gy],
          ];
          for (const [ngx, ngy] of roadNeighbors) {
            const nc = sim.grid[ngy]?.[ngx];
            if (!nc || nc.path === 'none') {
              const { rx0: nrx, ry0: nry } = rotateGridRect(ngx, ngy, 1, 1, viewRot);
              const drx = nrx - rx0;
              const dry = nry - ry0;
              if (dry === -1) curbMask |= 1;
              else if (drx === 1) curbMask |= 2;
              else if (dry === 1) curbMask |= 4;
              else if (drx === -1) curbMask |= 8;
            }
          }
          pathCode = basePathKind + curbMask * 32;
        }

        const ti = tCount * TERRAIN_STRIDE;
        this.terrainData[ti] = wx;
        this.terrainData[ti + 1] = wy;
        this.terrainData[ti + 2] = r;
        this.terrainData[ti + 3] = g;
        this.terrainData[ti + 4] = b;
        this.terrainData[ti + 5] = pathCode;
        this.terrainData[ti + 6] = elev + (unlocked ? 0 : 10);
        this.terrainData[ti + 7] = terrainKindCode;
        tCount++;

        if (
          unlocked &&
          (c.terrain === 'grass' || c.terrain === 'forest') &&
          c.path === 'none' &&
          !c.buildingUid
        ) {
          grassEligibleTiles.push([wx, wy, seed]);
        }
      }
    }

    this.terrainCount = tCount;
    this.waterCount = wCount;

    // Scatter GPU instanced painterly multi-blade tufts & cozy wildflowers in natural organic clumps
    // (leaving smooth velvety mowed lawn clearings between lush clover/tuft pillows — zero mechanical stubble!)
    // In Yule winter snow, keep open drifts clean & sculpted with sparse frosted spruce wisps and ultra-rare frost blooms.
    const isWinterGrass = yuleActive || seasonId === 'winter';
    const rawTargetGrass = Math.min(MAX_GRASS_CAPACITY, Math.max(0, maxGrassInstances));
    const targetGrass = isWinterGrass ? Math.round(rawTargetGrass * 0.28) : rawTargetGrass;
    let gCount = 0;
    if (grassEligibleTiles.length > 0 && targetGrass > 0) {
      const maxPerClumpTile = isWinterGrass
        ? 2
        : Math.max(2, Math.min(5, Math.ceil((targetGrass * 1.65) / grassEligibleTiles.length)));
      for (let i = 0; i < grassEligibleTiles.length && gCount < targetGrass; i++) {
        const [twx, twy, tSeed] = grassEligibleTiles[i];
        const isoY = twy * 1.9;
        const clumpField =
          Math.sin(twx * 0.017 + isoY * 0.015) +
          Math.cos(twx * 0.026 - isoY * 0.021) +
          0.55 * Math.sin(twx * 0.051 + isoY * 0.043);
        // Open lawn clearings & snowdrifts stay clean and velvety; sheltered clusters get soft tufts
        const clumpThreshold = isWinterGrass ? 0.42 : -0.05;
        if (clumpField < clumpThreshold) {
          if (!isWinterGrass && hash2d(i * 19, 311) > 0.90 && gCount < targetGrass) {
            const ox = (hash2d(i * 7, 41) - 0.5) * (TILE_W * 0.45);
            const oy = (hash2d(i * 11, 83) - 1.0) * (TILE_H * 0.45);
            const gi = gCount * GRASS_STRIDE;
            this.grassData[gi] = twx + ox;
            this.grassData[gi + 1] = twy + oy;
            this.grassData[gi + 2] = 6.5 + tSeed * 2.5;
            this.grassData[gi + 3] = tSeed;
            this.grassData[gi + 4] = tSeed * 6.28318;
            this.grassData[gi + 5] = 0.0;
            gCount++;
          }
          continue;
        }

        const densityFrac = Math.min(1, (clumpField - clumpThreshold) / (isWinterGrass ? 1.45 : 1.85));
        const tuftCount = Math.max(1, Math.round(1 + densityFrac * (maxPerClumpTile - 1)));
        const anchorU = 0.25 + hash2d(i * 5, 67) * 0.5;
        const anchorV = 0.25 + hash2d(i * 9, 131) * 0.5;
        const patchHasBlooms = isWinterGrass
          ? clumpField > 1.08 && hash2d(i * 17, 257) > 0.85
          : clumpField > 0.58 && hash2d(i * 17, 257) > 0.42;

        for (let k = 0; k < tuftCount && gCount < targetGrass; k++) {
          const s1 = hash2d(i * 13 + k * 7, 91);
          const s2 = hash2d(i * 29 + k * 11, 173);
          const u = Math.max(0.08, Math.min(0.92, anchorU + (s1 - 0.5) * 0.58));
          const v = Math.max(0.08, Math.min(0.92, anchorV + (s2 - 0.5) * 0.58));
          const ox = (u - v) * (TILE_W * 0.42);
          const oy = (u + v - 1.0) * (TILE_H * 0.42);
          const isFlower =
            patchHasBlooms && hash2d(i + k * 31, 409) > (isWinterGrass ? 0.78 : 0.56) ? 1.0 : 0.0;
          const gi = gCount * GRASS_STRIDE;
          this.grassData[gi] = twx + ox;
          this.grassData[gi + 1] = twy + oy;
          this.grassData[gi + 2] = isWinterGrass
            ? (isFlower > 0.5 ? 6.4 : 5.6) + hash2d(i * 3 + k, 53) * 2.8
            : (isFlower > 0.5 ? 8.2 : 7.2) + hash2d(i * 3 + k, 53) * 4.4;
          this.grassData[gi + 3] = hash2d(i * 23 + k * 17, 509);
          this.grassData[gi + 4] = (s1 * 6.28318 + s2 * 3.14159) % 6.28318;
          this.grassData[gi + 5] = isFlower;
          gCount++;
        }
      }
    }
    this.grassCount = gCount;
  }

  private collectInteractors(
    sim: ParkSimulation,
    viewRot: 0 | 1 | 2 | 3,
    pointerWorld: { wx: number; wy: number; active: boolean }
  ): void {
    let count = 0;
    if (pointerWorld.active) {
      this.interactorData[0] = pointerWorld.wx;
      this.interactorData[1] = pointerWorld.wy;
      this.interactorData[2] = 66.0;
      this.interactorData[3] = 1.35;
      count = 1;
    }

    for (let i = 0; i < sim.villagers.length && count < MAX_INTERACTOR_SLOTS; i++) {
      const v = sim.villagers[i];
      const vGx = Math.max(0, Math.min(GRID_SIZE - 1, Math.floor(v.gx)));
      const vGy = Math.max(0, Math.min(GRID_SIZE - 1, Math.floor(v.gy)));
      const elev = sim.grid[vGy]?.[vGx]?.elevation ?? 0;
      const iso = worldIso(v.gx, v.gy, viewRot);
      const base = count * INTERACTOR_STRIDE;
      this.interactorData[base] = iso.wx;
      this.interactorData[base + 1] = iso.wy - elev * ELEV_PX;
      this.interactorData[base + 2] = 34.0;
      this.interactorData[base + 3] = 0.95;
      count++;
    }
    this.interactorCount = count;
  }

  private collectSortedSceneAndLights(
    sim: ParkSimulation,
    cam: Camera,
    viewW: number,
    viewH: number,
    nowMs: number,
    sprites: SpriteIdResolver,
    maxPointLights: number,
    pointerWorld: { wx: number; wy: number; active: boolean },
    lumosWandEnabled: boolean,
    overlay?: GameplayRenderOverlay
  ): void {
    const viewRot = cam.viewRot ?? 0;
    const cutaway = Boolean(sim.state.settings.cutawayMode);
    const reducedMotion = this.isReducedMotion();
    const beastsSpineReady = !reducedMotion && getNamedSpineBundle('beasts').ready;
    const emitSpineBeastSlot = (
      baseKey: string,
      wx: number,
      wy: number,
      bwPx: number,
      bhPx: number,
      effFlipX: boolean,
      isWalking: boolean,
      walkPhase: number,
      greetWave: number,
      phaseSeed: number,
      rx0: number,
      ry0: number,
      rbw: number,
      rbh: number,
      depth: number,
      spriteId: number
    ): boolean => {
      if (!beastsSpineReady || slotCount >= MAX_SCENE_INSTANCES || rawSkelCount >= MAX_SKELETAL_SLOTS) {
        return false;
      }
      const skinId = SPINE_BEAST_SKIN_BY_SPRITE[baseKey];
      if (!skinId) return false;
      const skelIdx = rawSkelCount++;
      const sp = this.rawSkeletalPoses[skelIdx];
      sp.villagerId = 'molly';
      sp.bundleGroup = 'beasts';
      sp.skinId = skinId;
      sp.wx = wx;
      sp.wy = wy;
      sp.drawW = effFlipX ? -bwPx : bwPx;
      sp.drawH = bhPx;
      sp.spriteId = spriteId;
      sp.walkPhase = walkPhase;
      sp.isWalking = isWalking;
      sp.facingLeft = effFlipX;
      sp.alpha = 1.0;
      sp.greetWave = greetWave;
      sp.tendingLean = 0;
      sp.phaseSeed = phaseSeed;
      sp.cheerWeight = 0;
      sp.waveWeight = 0;
      sp.rainHuddleWeight = 0;
      sp.activeEmote = 'none';

      const bs = this.slots[slotCount++];
      bs.rxMin = rx0 + rbw - 0.12;
      bs.ryMin = ry0 + rbh - 0.12;
      bs.rxMax = rx0 + rbw - 0.02;
      bs.ryMax = ry0 + rbh - 0.02;
      bs.depth = depth;
      bs.wx = wx;
      bs.wy = wy;
      bs.drawW = sp.drawW;
      bs.drawH = bhPx;
      bs.spriteId = spriteId;
      bs.swayAmp = 0;
      bs.rotRad = 0;
      bs.pivotY = 0;
      bs.alpha = 0;
      bs.tintFlag = 0;
      bs.skeletalPoseIdx = skelIdx;
      bs.shadowScale = 0;
      bs.emissiveBoost = 0;
      bs.phaseSeed = phaseSeed;
      bs.extraCount = 0;
      bs.extraStart = 0;
      return true;
    };
    const invZoom = 1 / Math.max(0.15, cam.zoom);
    const marginW = (viewW * 0.5 + 380) * invZoom;
    const marginH = (viewH * 0.5 + 420) * invZoom;
    const minWx = cam.x - marginW;
    const maxWx = cam.x + marginW;
    const minWy = cam.y - marginH;
    const maxWy = cam.y + marginH;

    let slotCount = 0;
    let extraCountTotal = 0;
    let rawSkelCount = 0;
    let lightCandCount = 0;
    this.chimneyCount = 0;
    const hasSupplyBrew = Boolean(
      sim.state.supply.activeBrew && sim.state.supply.activeBrew.endsAt > nowMs
    );
    const hoveredBulldozeUid =
      overlay?.bulldozerActive && overlay.hoverTile
        ? (sim.grid[overlay.hoverTile.gy]?.[overlay.hoverTile.gx]?.buildingUid ?? null)
        : null;
    const focus = getCameraFocusGrid(cam);
    const focusIso = worldIso(focus.fgx, focus.fgy, viewRot);

    const pushLightCandidate = (
      wx: number,
      wy: number,
      z: number,
      radius: number,
      r: number,
      g: number,
      b: number,
      intensity: number
    ): void => {
      if (lightCandCount >= this.lightCandidates.length) return;
      const dx = wx - focusIso.wx;
      const dy = wy - focusIso.wy;
      const cand = this.lightCandidates[lightCandCount++];
      cand.distSq = dx * dx + dy * dy;
      cand.wx = wx;
      cand.wy = wy;
      cand.z = z;
      cand.radius = radius;
      cand.r = r;
      cand.g = g;
      cand.b = b;
      cand.intensity = intensity;
    };

      // 1. Scenic River Stone Bridges
    const isNightLike = this.period === 'night' || this.period === 'dusk';
    const bridgeHandle = sprites.resolve('hogsmeade_stone_bridge');
    if (bridgeHandle) {
      for (const [bgx, bgy, cgx, cgy] of SCENIC_RIVER_BRIDGES) {
        const bCell = sim.grid[bgy]?.[bgx];
        if (!bCell || bCell.buildingUid || bCell.terrain !== 'water') continue;
        if (!sim.state.sandboxMode && !this.unlockedZonesSet.has(bCell.zoneId)) continue;
        const iso = worldIso(cgx, cgy, viewRot);
        const wy = iso.wy - bCell.elevation * ELEV_PX + 12;
        if (iso.wx < minWx || iso.wx > maxWx || wy < minWy || wy > maxWy) continue;
        if (slotCount >= MAX_SCENE_INSTANCES) break;
        const { rx0, ry0, rbw, rbh } = rotateGridRect(bgx - 1, bgy, 3, 1, viewRot);
        const drawW = 148;
        const drawH = drawW * (bridgeHandle.height / bridgeHandle.width);
        const s = this.slots[slotCount++];
        s.rxMin = rx0 + 0.05;
        s.ryMin = ry0 + 0.05;
        s.rxMax = rx0 + rbw - 0.05;
        s.ryMax = ry0 + rbh - 0.05;
        s.depth = rx0 + rbw + ry0 + rbh - 0.12;
        s.wx = iso.wx;
        s.wy = wy;
        s.drawW = drawW;
        s.drawH = drawH;
        s.spriteId = bridgeHandle.id;
        s.swayAmp = 0;
        s.rotRad = 0;
        s.pivotY = 0;
        s.alpha = 1;
        s.tintFlag = 0;
        s.skeletalPoseIdx = -1;
        s.shadowScale = 0.85;
        s.emissiveBoost = 0.35;
        s.phaseSeed = bgx * 0.7 + bgy;
        s.extraCount = 0;
        s.extraStart = 0;

        // Warm bridge lantern reflecting into River Ottery at dusk/night!
        if (isNightLike) {
          pushLightCandidate(iso.wx, wy - 14, 30, 155, 1.0, 0.76, 0.30, 1.25);
        }
      }
    }

    // 2. Placed Buildings, Connected Farmland, Mature Crop Clusters & Kinetic Rotors
    const buildingByUid = this.buildingByUidScratch;
    buildingByUid.clear();
    for (let i = 0; i < sim.state.buildings.length; i++) {
      const b = sim.state.buildings[i];
      buildingByUid.set(b.uid, b);
    }

    let ghostConnRect: {
      gx: number;
      gy: number;
      bw: number;
      bh: number;
      elev: number;
      group: ConnectablePlotGroup;
    } | null = null;
    if (overlay?.hoverTile && !overlay.bulldozerActive) {
      const movingB = overlay.movingBuildingUid
        ? buildingByUid.get(overlay.movingBuildingUid)
        : undefined;
      const gItem =
        overlay.selectedCatalogItem ?? (movingB ? getCatalogItem(movingB.itemId) : undefined);
      if (gItem?.connectableGroup) {
        const gRot = overlay.rotation ?? 0;
        if (
          sim.canPlaceItem(
            gItem,
            overlay.hoverTile.gx,
            overlay.hoverTile.gy,
            gRot,
            overlay.movingBuildingUid ?? undefined
          ).ok
        ) {
          const { bw: gbw, bh: gbh } = sim.getBuildingFootprint(gItem, gRot);
          ghostConnRect = {
            gx: overlay.hoverTile.gx,
            gy: overlay.hoverTile.gy,
            bw: gbw,
            bh: gbh,
            elev: sim.grid[overlay.hoverTile.gy]?.[overlay.hoverTile.gx]?.elevation ?? 0,
            group: gItem.connectableGroup,
          };
        }
      }
    }

    const computeConnMask = (
      gx: number,
      gy: number,
      bw: number,
      bh: number,
      elev: number,
      group: ConnectablePlotGroup
    ): number => {
      const { rx0: crx0, ry0: cry0 } = rotateGridRect(gx, gy, bw, bh, viewRot);
      const isSameGroupAtRot = (rx: number, ry: number): boolean => {
        const { gx: wx, gy: wy } = rotTileToWorldTile(rx, ry, viewRot);
        if (wx < 0 || wy < 0 || wx >= GRID_SIZE || wy >= GRID_SIZE) return false;
        if (
          ghostConnRect &&
          ghostConnRect.group === group &&
          ghostConnRect.elev === elev &&
          wx >= ghostConnRect.gx &&
          wx < ghostConnRect.gx + ghostConnRect.bw &&
          wy >= ghostConnRect.gy &&
          wy < ghostConnRect.gy + ghostConnRect.bh
        ) {
          return true;
        }
        const cell = sim.grid[wy]?.[wx];
        if (!cell || !cell.buildingUid || cell.buildingUid === overlay?.movingBuildingUid) {
          return false;
        }
        if ((cell.elevation ?? 0) !== elev) return false;
        const nb = buildingByUid.get(cell.buildingUid);
        if (!nb || nowMs < nb.constructEndsAt) return false;
        return getCatalogItem(nb.itemId)?.connectableGroup === group;
      };

      let mask = 0;
      if (isSameGroupAtRot(crx0 - 1, cry0)) mask |= 1 << 0;
      if (isSameGroupAtRot(crx0 - 1, cry0 + 1)) mask |= 1 << 1;
      if (isSameGroupAtRot(crx0, cry0 - 1)) mask |= 1 << 2;
      if (isSameGroupAtRot(crx0 + 1, cry0 - 1)) mask |= 1 << 3;
      if (isSameGroupAtRot(crx0 + 2, cry0)) mask |= 1 << 4;
      if (isSameGroupAtRot(crx0 + 2, cry0 + 1)) mask |= 1 << 5;
      if (isSameGroupAtRot(crx0, cry0 + 2)) mask |= 1 << 6;
      if (isSameGroupAtRot(crx0 + 1, cry0 + 2)) mask |= 1 << 7;
      if (isSameGroupAtRot(crx0 - 1, cry0 - 1)) mask |= 1 << 8;
      if (isSameGroupAtRot(crx0 + 2, cry0 - 1)) mask |= 1 << 9;
      if (isSameGroupAtRot(crx0 + 2, cry0 + 2)) mask |= 1 << 10;
      if (isSameGroupAtRot(crx0 - 1, cry0 + 2)) mask |= 1 << 11;
      return mask;
    };

    for (let i = 0; i < sim.state.buildings.length && slotCount < MAX_SCENE_INSTANCES; i++) {
      const b = sim.state.buildings[i];
      const item = getCatalogItem(b.itemId);
      if (!item) continue;

      const { bw, bh } = sim.getBuildingFootprint(item, b.rotation);
      const { rx0, ry0, rbw, rbh } = rotateGridRect(b.gx, b.gy, bw, bh, viewRot);
      const elev = sim.grid[b.gy]?.[b.gx]?.elevation ?? 0;

      const worldCx = ((rx0 - ry0) + (rbw - rbh) * 0.5) * (TILE_W * 0.5);
      const worldBottomY = (rx0 + rbw + ry0 + rbh) * (TILE_H * 0.5) - elev * ELEV_PX;
      if (worldCx < minWx || worldCx > maxWx || worldBottomY < minWy || worldBottomY > maxWy) {
        continue;
      }

      const underConstruction = nowMs < b.constructEndsAt;
      let activeKey = underConstruction
        ? 'prop_construction_site'
        : resolveCatalogPropSpriteKey(item.id, item.spriteKey);
      let plotGrowRatio = 0;

      if (!underConstruction && item.isFarmlandPlot) {
        const plotSprites = resolveFarmlandPlotSpritePair(item.spriteKey);
        if (!b.cropId) {
          activeKey = plotSprites.tilled;
        } else {
          const plantedAt = b.cropPlantedAt ?? nowMs - 10_000;
          const readyAt = b.cropReadyAt ?? nowMs;
          const totalMs = Math.max(1000, readyAt - plantedAt);
          plotGrowRatio = nowMs >= readyAt ? 1 : Math.max(0, Math.min(0.99, (nowMs - plantedAt) / totalMs));
          activeKey = plotGrowRatio >= 0.25 && plotGrowRatio < 0.66 ? plotSprites.sprouts : plotSprites.tilled;
        }
      }

      if (!activeKey) continue;
      const isConnectable = Boolean(item.connectableGroup);
      const plotConnMask =
        !underConstruction && item.connectableGroup
          ? computeConnMask(b.gx, b.gy, bw, bh, elev, item.connectableGroup)
          : 0;
      const spHandle =
        (plotConnMask > 0 ? sprites.resolve(`conn:${activeKey}:${plotConnMask}`) : undefined) ??
        sprites.resolve(activeKey);
      if (!spHandle) continue;

      const isNonSquare = item.width !== item.height;
      const scaleMult = underConstruction ? 1.04 : getHarmonizedSpriteScale(item);
      const footprintW = (bw + bh) * (TILE_W * 0.5);
      const drawW = footprintW * scaleMult;
      const drawH = drawW * (spHandle.height / spHandle.width);
      const wsKin = computeWorkshopKineticState(item, b, nowMs, reducedMotion, hasSupplyBrew);

      const isGroundPlot = isConnectable || Boolean(item.isFarmlandPlot);
      const flipX = shouldFlipBuildingSprite(b.rotation, viewRot, isNonSquare, isGroundPlot);

      const isFoliage = Boolean(activeKey.startsWith('env_')) && activeKey !== 'env_mossy_rock';
      const isTallForCutaway = cutaway && !isGroundPlot && (bw >= 2 || bh >= 2 || drawH > 95);

      const isBeingMoved = overlay?.movingBuildingUid === b.uid;
      const buildingTint: SceneTintFlag =
        hoveredBulldozeUid === b.uid
          ? 4
          : overlay?.selectedBuildingUid === b.uid
            ? 3
            : 0;

      // Parity with Canvas2D: 460ms volume-preserving elastic squash-and-stretch + ready pulse + workshop chug!
      let squashSx = 1;
      let squashSy = 1;
      let popScale = 1;
      let popLiftY = 0;
      let craftBreathX = wsKin.scaleX;
      let craftBreathY = wsKin.scaleY;
      let readyBreathX = 1;
      let readyBreathY = 1;
      if (!reducedMotion) {
        const squashStarted = overlay?.squashMap?.get(b.uid);
        if (squashStarted !== undefined) {
          const elapsed = nowMs - squashStarted;
          if (elapsed >= 460 || elapsed < 0) {
            overlay?.squashMap?.delete(b.uid);
          } else {
            const st = elapsed / 460;
            const amp = 0.145 * Math.exp(-5.4 * st) * Math.sin(st * Math.PI * 3.0);
            squashSx = 1 + amp;
            squashSy = 1 / (1 + amp * 0.92);
          }
        }
        const popStarted = overlay?.completionPopMap?.get(b.uid);
        if (popStarted !== undefined) {
          const pt = (nowMs - popStarted) / 1300;
          if (pt >= 1 || pt < 0) {
            overlay?.completionPopMap?.delete(b.uid);
          } else {
            const spring = Math.sin(pt * Math.PI * 2.8) * Math.exp(-pt * 3.4);
            popScale = pt < 0.11 ? 0.72 + (pt / 0.11) * 0.34 : 1 + spring * 0.13;
            popLiftY = pt < 0.36 ? Math.sin((pt / 0.36) * Math.PI) * 14 : 0;
          }
        }
        if (wsKin.isActive) {
          const chugPhase = wsKin.pulsePhase;
          const chugWave = Math.sin(chugPhase) * 0.032 + Math.sin(chugPhase * 2.0 + 0.45) * 0.0055;
          craftBreathX = 1 + chugWave;
          craftBreathY = 1 / (1 + chugWave * 1.04);
        }
        if (!underConstruction && !b.awaitingUnveil && !b.isBrokenDown) {
          const isReadyToCollect =
            (b.readyBubbles ?? 0) > 0 ||
            Boolean(b.readyFarmGoods && b.readyFarmGoods.length > 0) ||
            Boolean(item.isFarmlandPlot && b.cropId && b.cropReadyAt && nowMs >= b.cropReadyAt) ||
            Boolean(item.isAnimalPasturePlot && b.pastureAnimalId && b.pastureReadyAt && nowMs >= b.pastureReadyAt);
          if (isReadyToCollect) {
            const readyPhase = nowMs * 0.0026 + b.gx * 1.93 + b.gy * 2.71;
            const readyAmp = wsKin.isActive ? 0.008 : 0.016;
            const readyWave = Math.sin(readyPhase) * readyAmp;
            readyBreathX = 1 - readyWave * 0.88;
            readyBreathY = 1 + readyWave;
          }
        }
      }

      const s = this.slots[slotCount++];
      s.rxMin = rx0 + 0.04;
      s.ryMin = ry0 + 0.04;
      s.rxMax = rx0 + rbw - 0.04;
      s.ryMax = ry0 + rbh - 0.04;
      s.depth = rx0 + rbw + ry0 + rbh - 0.05;
      s.wx = worldCx;
      s.wy = worldBottomY + 4.0 - popLiftY;
      const effDrawW = drawW * craftBreathX * readyBreathX * squashSx * popScale;
      const effDrawH = drawH * craftBreathY * readyBreathY * squashSy * popScale;
      s.drawW = flipX ? -effDrawW : effDrawW;
      s.drawH = effDrawH;
      s.spriteId = spHandle.id;
      s.swayAmp = isFoliage ? 3.8 : item.category === 'creature' ? 1.4 : 0.0;
      s.rotRad = 0;
      s.pivotY = 0;
      s.alpha = isBeingMoved ? 0.35 : isTallForCutaway ? 0.3 : 1.0;
      s.tintFlag = buildingTint;
      s.skeletalPoseIdx = -1;
      const yuleLight = resolveYuleMagicalLightProfile(item.id);
      const isEmissiveFarmlandPlot = Boolean(
        item.isFarmlandPlot &&
          (item.id === 'farmland_plot_raised_lantern' || item.id === 'farmland_plot_storybook_fairy')
      );
      s.shadowScale = isGroundPlot ? (item.cropBedLiftRatio ? 0.32 : 0.0) : 1.0;
      s.emissiveBoost =
        (item.isFlooPortal
          ? 1.35
          : yuleLight
            ? yuleLight.emissiveBoost
            : isEmissiveFarmlandPlot
              ? 0.92
              : isGroundPlot
                ? 0.0
                : 0.85) + wsKin.furnaceGlowBoost;
      s.phaseSeed = b.gx * 1.7 + b.gy * 2.3;
      s.extraStart = extraCountTotal;
      s.extraCount = 0;

      if (!underConstruction && !b.isBrokenDown && !reducedMotion && this.chimneyCount < MAX_CHIMNEY_EMITTERS) {
        if (wsKin.smokeIntensity > 0) {
          const qDepth = Math.min(5, Math.max(1, b.workshopQueue?.length ?? 1));
          const cb = this.chimneyCount * CHIMNEY_STRIDE;
          this.chimneyEmitters[cb] =
            item.id === 'burrow_house_canon' ? worldCx - drawW * 0.04 : worldCx + drawW * 0.14;
          this.chimneyEmitters[cb + 1] = worldBottomY - drawH * 0.80;
          this.chimneyEmitters[cb + 2] = s.phaseSeed;
          this.chimneyEmitters[cb + 3] = qDepth;
          this.chimneyCount++;
        } else if (COTTAGE_CHIMNEY_IDS.has(item.id)) {
          // Parity with Canvas2D: gentle idle cottage woodsmoke curls from The Burrow, Bakery, Three Broomsticks & Hagrid's Hut
          const cb = this.chimneyCount * CHIMNEY_STRIDE;
          this.chimneyEmitters[cb] =
            item.id === 'burrow_house_canon' ? worldCx - drawW * 0.04 : worldCx + drawW * 0.14;
          this.chimneyEmitters[cb + 1] =
            worldBottomY - drawH * (item.id === 'burrow_house_canon' ? 0.92 : 0.82);
          this.chimneyEmitters[cb + 2] = s.phaseSeed;
          this.chimneyEmitters[cb + 3] = 0; // 0 = cozy idle cottage woodsmoke (3 curls)
          this.chimneyCount++;
        }
      }

      // Enchanted Construction Hammer Overlay
      if (underConstruction) {
        const scaffHandle = sprites.resolve('ui_icon_hammer_wand');
        if (scaffHandle && extraCountTotal < this.extras.length) {
          const ex = this.extras[extraCountTotal++];
          const hammerSize = Math.min(36, Math.max(22, drawW * 0.28));
          ex.wx = worldCx + drawW * 0.2;
          ex.wy = worldBottomY - drawH * 0.62 + Math.sin(nowMs * 0.006 + s.phaseSeed) * 3;
          ex.drawW = hammerSize;
          ex.drawH = hammerSize * (scaffHandle.height / scaffHandle.width);
          ex.spriteId = scaffHandle.id;
          ex.swayAmp = 0;
          ex.rotRad = Math.sin(nowMs * 0.008 + b.gx) * 0.24;
          ex.pivotY = 0.5;
          ex.alpha = 0.95;
          ex.tintFlag = 0;
          ex.shadowScale = 0.0;
          ex.emissiveBoost = 0.85;
          ex.phaseSeed = s.phaseSeed;
          s.extraCount++;
        }
      } else if (b.awaitingUnveil) {
        // Bouncing Grand Ribbon Unveil Overlay!
        const ribHandle = sprites.resolve('prop_ribbon_unveil');
        if (ribHandle && extraCountTotal < this.extras.length) {
          const ex = this.extras[extraCountTotal++];
          const bob = Math.sin(nowMs * 0.005 + s.phaseSeed) * 4.5;
          const ribSize = Math.min(54, Math.max(32, drawW * 0.42));
          ex.wx = worldCx;
          ex.wy = worldBottomY - drawH * 0.55 + bob;
          ex.drawW = ribSize;
          ex.drawH = ribSize * (ribHandle.height / ribHandle.width);
          ex.spriteId = ribHandle.id;
          ex.swayAmp = 0;
          ex.rotRad = Math.sin(nowMs * 0.0035) * 0.06;
          ex.pivotY = 0.5;
          ex.alpha = 1.0;
          ex.tintFlag = 0;
          ex.shadowScale = 0.0;
          ex.emissiveBoost = 1.15;
          ex.phaseSeed = s.phaseSeed;
          s.extraCount++;
        }
      }

      // Pillar 3: Articulated Spine 2D kinetic overlay for active/ready core workshops (hearth flame, bees, needles, foam & ready beacon)
      if (
        !underConstruction &&
        !b.awaitingUnveil &&
        !b.isBrokenDown &&
        !reducedMotion &&
        SPINE_WORKSHOP_OVERLAY_KEYS.has(item.id) &&
        (wsKin.isActive || (b.readyFarmGoods && b.readyFarmGoods.length > 0)) &&
        slotCount < MAX_SCENE_INSTANCES &&
        rawSkelCount < MAX_SKELETAL_SLOTS
      ) {
        const wsSkelIdx = rawSkelCount++;
        const sp = this.rawSkeletalPoses[wsSkelIdx];
        const hasReady = Boolean(b.readyFarmGoods && b.readyFarmGoods.length > 0);
        sp.villagerId = 'molly';
        sp.bundleGroup = 'workshops';
        sp.skinId = item.id;
        sp.wx = worldCx;
        sp.wy = worldBottomY + 4.0 - popLiftY;
        sp.drawW = flipX ? -effDrawW : effDrawW;
        sp.drawH = effDrawH;
        sp.spriteId = spHandle.id;
        sp.walkPhase = (nowMs * 0.0052 + s.phaseSeed) % (Math.PI * 2);
        sp.isWalking = wsKin.isActive;
        sp.facingLeft = flipX;
        sp.alpha = s.alpha;
        sp.greetWave = hasReady ? 0.55 + 0.45 * Math.sin(nowMs * 0.005 + s.phaseSeed) : 0;
        sp.tendingLean = 0;
        sp.phaseSeed = s.phaseSeed;
        sp.cheerWeight = 0;
        sp.waveWeight = 0;
        sp.rainHuddleWeight = 0;
        sp.activeEmote = 'none';

        const wsSlot = this.slots[slotCount++];
        wsSlot.rxMin = rx0 + rbw - 0.14;
        wsSlot.ryMin = ry0 + rbh - 0.14;
        wsSlot.rxMax = rx0 + rbw - 0.01;
        wsSlot.ryMax = ry0 + rbh - 0.01;
        wsSlot.depth = s.depth + 0.04;
        wsSlot.wx = sp.wx;
        wsSlot.wy = sp.wy;
        wsSlot.drawW = sp.drawW;
        wsSlot.drawH = sp.drawH;
        wsSlot.spriteId = spHandle.id;
        wsSlot.swayAmp = 0;
        wsSlot.rotRad = 0;
        wsSlot.pivotY = 0;
        wsSlot.alpha = 0;
        wsSlot.tintFlag = 0;
        wsSlot.skeletalPoseIdx = wsSkelIdx;
        wsSlot.shadowScale = 0;
        wsSlot.emissiveBoost = 0;
        wsSlot.phaseSeed = s.phaseSeed;
        wsSlot.extraCount = 0;
        wsSlot.extraStart = 0;
      }

      // Attach spinning windmill sails / waterwheel rotor & active workshop crafting emblem
      const rotorFlipSign = flipX ? -1 : 1;
      if (!underConstruction && item.id === 'burrow_windmill_canon') {
        const sailHandle = sprites.resolve('prop_windmill_sails');
        if (sailHandle && extraCountTotal < this.extras.length) {
          const ex = this.extras[extraCountTotal++];
          const sailSize = drawW * 0.78;
          ex.wx = worldCx - drawW * 0.06 * rotorFlipSign;
          ex.wy = worldBottomY + 4.0 - drawH * 0.67;
          ex.drawW = flipX ? -sailSize : sailSize;
          ex.drawH = sailSize;
          ex.spriteId = sailHandle.id;
          ex.swayAmp = 0;
          ex.rotRad = reducedMotion ? 0.38 : (nowMs * 0.0013 + wsKin.extraRotorRad) % 6.28318;
          ex.pivotY = 0.5;
          ex.alpha = s.alpha;
          ex.tintFlag = buildingTint;
          ex.shadowScale = 0.0;
          ex.emissiveBoost = 0.1;
          ex.phaseSeed = s.phaseSeed;
          s.extraCount++;
        }
      } else if (!underConstruction && item.id === 'burrow_reed_pond_mill') {
        const wheelHandle = sprites.resolve('prop_waterwheel_rotor');
        if (wheelHandle && extraCountTotal < this.extras.length) {
          const ex = this.extras[extraCountTotal++];
          const wheelSize = drawW * 0.44;
          ex.wx = worldCx + drawW * 0.18 * rotorFlipSign;
          ex.wy = worldBottomY + 4.0 - drawH * 0.34;
          ex.drawW = flipX ? -wheelSize : wheelSize;
          ex.drawH = wheelSize;
          ex.spriteId = wheelHandle.id;
          ex.swayAmp = 0;
          ex.rotRad = reducedMotion ? 0.2 : (nowMs * 0.0018 + wsKin.extraRotorRad) % 6.28318;
          ex.pivotY = 0.5;
          ex.alpha = s.alpha;
          ex.tintFlag = buildingTint;
          ex.shadowScale = 0.0;
          ex.emissiveBoost = 0.05;
          ex.phaseSeed = s.phaseSeed;
          s.extraCount++;
        }
      }

      // Floating subtle crafting-good badge above actively baking/milling workshops when ready shelf is empty
      if (
        !underConstruction &&
        wsKin.isActive &&
        wsKin.activeGoodIconKey &&
        !(b.readyFarmGoods && b.readyFarmGoods.length > 0) &&
        !(b.readyBubbles && b.readyBubbles > 0) &&
        extraCountTotal < this.extras.length
      ) {
        const goodHandle = sprites.resolve(wsKin.activeGoodIconKey);
        if (goodHandle) {
          const ex = this.extras[extraCountTotal++];
          const gBob = reducedMotion ? 0 : Math.sin(nowMs * 0.0052 + s.phaseSeed) * 2.8;
          const gSize = Math.min(26, Math.max(18, drawW * 0.2));
          ex.wx = worldCx;
          ex.wy = worldBottomY - Math.max(30, drawH * 0.72) + gBob;
          ex.drawW = gSize;
          ex.drawH = gSize * (goodHandle.height / goodHandle.width);
          ex.spriteId = goodHandle.id;
          ex.swayAmp = 0;
          ex.rotRad = 0;
          ex.pivotY = 0.5;
          ex.alpha = 0.9 * s.alpha;
          ex.tintFlag = 0;
          ex.shadowScale = 0.0;
          ex.emissiveBoost = 0.65;
          ex.phaseSeed = s.phaseSeed;
          s.extraCount++;
        }
      }

      // Attach lush 3x3 (LOD: 9 clusters when zoom >= 0.68, 5 clusters zoomed out) swaying 2.5D crop bushes on farmland plots
      if (!underConstruction && item.isFarmlandPlot && b.cropId && plotGrowRatio >= 0.45) {
        const cropMeta = FARM_CROPS[b.cropId];
        const cropHandle = cropMeta ? sprites.resolve(cropMeta.iconKey) : undefined;
        if (cropHandle) {
          const isRipe = plotGrowRatio >= 1;
          const growthScale = isRipe
            ? 1.0
            : 0.56 + Math.max(0, Math.min(1, (plotGrowRatio - 0.45) / 0.55)) * 0.38;
          const useDenseCluster = cam.zoom >= 0.68 && extraCountTotal < MAX_SCENE_INSTANCES - 480;
          const clusterGrid = useDenseCluster ? FARMLAND_CLUSTER_9 : FARMLAND_CLUSTER_5;
          let baseScaleMult = 0.285;
          if (
            b.cropId === 'garden_pumpkin' ||
            b.cropId === 'crisp_cabbage' ||
            b.cropId === 'ruby_strawberry' ||
            b.cropId === 'dew_blueberry' ||
            b.cropId === 'blush_peony' ||
            b.cropId === 'honey_carrot'
          ) {
            baseScaleMult = 0.295;
          } else if (
            b.cropId === 'burrow_apple' ||
            b.cropId === 'golden_corn' ||
            b.cropId === 'ruby_tomato' ||
            b.cropId === 'hedge_sunflower'
          ) {
            baseScaleMult = 0.305;
          } else if (b.cropId === 'baby_mandrake') {
            baseScaleMult = 0.275;
          }
          const cropSpread = item.cropBedSpreadScale ?? 1;
          const cropLiftPx = item.cropBedLiftRatio ? drawH * item.cropBedLiftRatio : 0;
          const lodScaleBoost = useDenseCluster ? 1.0 : 1.12;
          const baseClW = drawW * baseScaleMult * growthScale * lodScaleBoost * cropSpread;
          const aspect = cropHandle.height / Math.max(1, cropHandle.width);
          const isHeavyGroundCrop =
            b.cropId === 'garden_pumpkin' ||
            b.cropId === 'crisp_cabbage' ||
            b.cropId === 'baby_mandrake' ||
            b.cropId === 'glow_mushroom';
          const clusterSway = reducedMotion ? 0 : isHeavyGroundCrop ? 0.95 : 2.85;
          const seedHash = b.gx * 7 + b.gy * 13;
          const baseBottomY = worldBottomY + 4.0 - cropLiftPx;

          for (let cIdx = 0; cIdx < clusterGrid.length && extraCountTotal < this.extras.length; cIdx++) {
            const pt = clusterGrid[cIdx];
            const pIdx = pt[2];
            const tuftJitter = 0.94 + (((pIdx * 7 + Math.abs(seedHash)) % 5) * 0.025);
            const clW = baseClW * tuftJitter;
            const clH = clW * aspect;
            const jx = (hash2d(b.gx * 13 + pIdx, b.gy * 7 + 3) - 0.5) * 3.4;
            const jy = (hash2d(b.gx * 5 + 11, b.gy * 17 + pIdx) - 0.5) * 2.0;

            const ex = this.extras[extraCountTotal++];
            ex.wx = worldCx + pt[0] * drawW * cropSpread + jx;
            ex.wy =
              baseBottomY +
              (-0.4888 + (pt[1] + 0.4888) * cropSpread) * drawH +
              clH * 0.1 +
              jy;
            ex.drawW = clW * squashSx * (isRipe ? readyBreathX : 1);
            ex.drawH = clH * squashSy * (isRipe ? readyBreathY : 1);
            ex.spriteId = cropHandle.id;
            ex.swayAmp = clusterSway;
            ex.rotRad = 0;
            ex.pivotY = 0;
            ex.alpha = 1.0;
            ex.tintFlag = 0;
            ex.shadowScale = 0.55;
            ex.emissiveBoost = cropMeta?.nocturnalGlowColor ? 1.15 : 0.08;
            ex.phaseSeed = s.phaseSeed + pIdx * 0.65;
            s.extraCount++;
          }
        }
      }

      // Attach live roaming 4-frame walking livestock & magical beasts inside Connectable Animal Pastures (`burrow_animal_pasture`)!
      if (!underConstruction && item.isAnimalPasturePlot && b.pastureAnimalId) {
        const animalMeta = PASTURE_ANIMALS[b.pastureAnimalId];
        if (animalMeta) {
          const mergedHoriz = (plotConnMask & ((1 << 2) | (1 << 3) | (1 << 6) | (1 << 7))) !== 0;
          const mergedVert = (plotConnMask & ((1 << 0) | (1 << 1) | (1 << 4) | (1 << 5))) !== 0;
          const spanX = drawW * (mergedHoriz ? 0.30 : 0.21);
          const spanY = drawH * (mergedVert ? 0.14 : 0.09);
          const baseScale =
            b.pastureAnimalId === 'daisy_cow' ||
            b.pastureAnimalId === 'silver_hippogriff' ||
            b.pastureAnimalId === 'shadow_thestral' ||
            b.pastureAnimalId === 'moon_unicorn' ||
            b.pastureAnimalId === 'vn_noel_brocade_calf'
              ? 48
              : b.pastureAnimalId === 'ottery_sheep' ||
                  b.pastureAnimalId === 'yule_holly_unicorn' ||
                  b.pastureAnimalId === 'vn_noel_bac_ha_dog'
                ? 44
                : 39;
          const baseBottomY = worldBottomY + 4.0;
          const pastureRipe = Boolean(b.pastureReadyAt && nowMs >= b.pastureReadyAt);
          const isNightDoze = this.period === 'night' && !pastureRipe;
          const baseKey = animalMeta.spritePair[0];
          const animSet = getBeastAnimationSet(baseKey);

          for (let idx = 0; idx < 2 && extraCountTotal < this.extras.length; idx++) {
            const seed = b.gx * 19.3 + b.gy * 31.7 + idx * 53.1;
            const pose = evaluateBeastLocomotion(
              baseKey,
              nowMs,
              seed,
              spanX,
              spanY,
              isNightDoze,
              reducedMotion,
              BEAST_POSE_SCRATCH
            );
            const resolvedPrimary = sprites.resolve(pose.spriteKey);
            const animalHandle = resolvedPrimary ?? sprites.resolve(baseKey);
            if (!animalHandle) continue;

            const effFlipX = resolvedPrimary
              ? pose.flipX
              : pose.facingLeft !== (animSet?.idleFacingLeft ?? false);
            const anchorX = worldCx + (idx === 0 ? -drawW * 0.05 : drawW * 0.07);
            const anchorY = baseBottomY - drawH * (idx === 0 ? 0.43 : 0.31);
            const szScale = idx === 0 ? 1.0 : 0.84;
            const bwPx = baseScale * szScale * pose.scaleX;
            const bhPx =
              baseScale * szScale * (animalHandle.height / animalHandle.width) * pose.scaleY;
            const beastWx = anchorX + pose.offsetX;
            const beastWy = anchorY + pose.offsetY - pose.liftY;
            if (
              emitSpineBeastSlot(
                baseKey,
                beastWx,
                beastWy,
                bwPx,
                bhPx,
                effFlipX,
                pose.isWalking,
                pose.strideCyclePhase * Math.PI * 2,
                pastureRipe ? 0.65 : 0,
                s.phaseSeed + idx * 1.7,
                rx0,
                ry0,
                rbw,
                rbh,
                s.depth + 0.025 + idx * 0.004,
                animalHandle.id
              )
            ) {
              continue;
            }

            const ex = this.extras[extraCountTotal++];
            ex.wx = beastWx;
            ex.wy = beastWy;
            ex.drawW = effFlipX ? -bwPx : bwPx;
            ex.drawH = bhPx;
            ex.spriteId = animalHandle.id;
            ex.swayAmp = 0;
            ex.rotRad = pose.rotRad;
            ex.pivotY = 0;
            ex.alpha = 1.0;
            ex.tintFlag = 0;
            ex.shadowScale = pose.shadowScale;
            ex.emissiveBoost =
              b.pastureAnimalId === 'moon_unicorn' || b.pastureAnimalId === 'yule_star_phoenix'
                ? 0.55
                : 0.10;
            ex.phaseSeed = s.phaseSeed + idx * 1.7;
            s.extraCount++;
          }
        }
      }

      // Attach live 4-frame walking hens inside `burrow_chicken_coop` and walking puffskein + scurrying niffler inside `burrow_puffskein_pasture`!
      if (
        !underConstruction &&
        (item.id === 'burrow_chicken_coop' || item.id === 'burrow_puffskein_pasture')
      ) {
        const ruralBeasts: ReadonlyArray<{
          baseKey: string;
          scale: number;
          offXFrac: number;
          offYFrac: number;
        }> =
          item.id === 'burrow_chicken_coop'
            ? [{ baseKey: 'beast_hen', scale: 36, offXFrac: 0.02, offYFrac: 0.34 }]
            : [
                { baseKey: 'beast_puffskein', scale: 35, offXFrac: -0.07, offYFrac: 0.42 },
                { baseKey: 'beast_niffler', scale: 36, offXFrac: 0.08, offYFrac: 0.30 },
              ];
        const baseBottomY = worldBottomY + 4.0;
        const isNightDoze = this.period === 'night';
        const spanX = drawW * (item.id === 'burrow_puffskein_pasture' ? 0.22 : 0.18);
        const spanY = drawH * 0.09;

        for (let rIdx = 0; rIdx < ruralBeasts.length && extraCountTotal < this.extras.length; rIdx++) {
          const rb = ruralBeasts[rIdx];
          const animSet = getBeastAnimationSet(rb.baseKey);
          const seed = b.gx * 29.7 + b.gy * 17.3 + rIdx * 47.9;
          const pose = evaluateBeastLocomotion(
            rb.baseKey,
            nowMs,
            seed,
            spanX,
            spanY,
            isNightDoze,
            reducedMotion,
            BEAST_POSE_SCRATCH
          );
          const resolvedPrimary = sprites.resolve(pose.spriteKey);
          const beastHandle = resolvedPrimary ?? sprites.resolve(rb.baseKey);
          if (!beastHandle) continue;

          const effFlipX = resolvedPrimary
            ? pose.flipX
            : pose.facingLeft !== (animSet?.idleFacingLeft ?? false);
          const bwPx = rb.scale * pose.scaleX;
          const bhPx = rb.scale * (beastHandle.height / beastHandle.width) * pose.scaleY;
          const ruralWx = worldCx + drawW * rb.offXFrac + pose.offsetX;
          const ruralWy = baseBottomY - drawH * rb.offYFrac + pose.offsetY - pose.liftY;
          if (
            emitSpineBeastSlot(
              rb.baseKey,
              ruralWx,
              ruralWy,
              bwPx,
              bhPx,
              effFlipX,
              pose.isWalking,
              pose.strideCyclePhase * Math.PI * 2,
              (b.readyFarmGoods?.length ?? 0) > 0 || (b.readyBubbles ?? 0) > 0 ? 0.55 : 0,
              s.phaseSeed + rIdx * 1.9,
              rx0,
              ry0,
              rbw,
              rbh,
              s.depth + 0.028 + rIdx * 0.004,
              beastHandle.id
            )
          ) {
            continue;
          }

          const ex = this.extras[extraCountTotal++];
          ex.wx = ruralWx;
          ex.wy = ruralWy;
          ex.drawW = effFlipX ? -bwPx : bwPx;
          ex.drawH = bhPx;
          ex.spriteId = beastHandle.id;
          ex.swayAmp = 0;
          ex.rotRad = pose.rotRad;
          ex.pivotY = 0;
          ex.alpha = 1.0;
          ex.tintFlag = 0;
          ex.shadowScale = pose.shadowScale;
          ex.emissiveBoost = 0.08;
          ex.phaseSeed = s.phaseSeed + rIdx * 1.9;
          s.extraCount++;
        }
      }

      // Attach roaming 4-frame walking/flying Magical Beasts inside Creature Sanctuaries (`hippogriff_glade`, `unicorn_glade`, etc.) & Lake Boats!
      if (!underConstruction && item.isCreatureHabitat && !item.isRuralFarmstead && !b.isEscaped) {
        const baseKey = resolveSanctuaryBeastBaseKey(item.id);
        if (baseKey && extraCountTotal < this.extras.length) {
          const animSet = getBeastAnimationSet(baseKey);
          const spanX = drawW * 0.24;
          const spanY = drawH * 0.10;
          const baseBottomY = worldBottomY + 4.0;
          const parentSeed = b.gx * 23.1 + b.gy * 17.9 + 5.0;
          const pose = evaluateBeastLocomotion(
            baseKey,
            nowMs,
            parentSeed,
            spanX,
            spanY,
            false,
            reducedMotion,
            BEAST_POSE_SCRATCH
          );
          const resolvedPrimary = sprites.resolve(pose.spriteKey);
          const beastHandle = resolvedPrimary ?? sprites.resolve(baseKey);
          if (beastHandle) {
            const stageScale =
              b.creatureStage === 'baby' ? 0.60 : b.creatureStage === 'legendary' ? 1.08 : 0.88;
            const effFlipX = resolvedPrimary
              ? pose.flipX
              : pose.facingLeft !== (animSet?.idleFacingLeft ?? false);
            const bwPx = 42 * stageScale * pose.scaleX;
            const bhPx = 42 * stageScale * (beastHandle.height / beastHandle.width) * pose.scaleY;
            const sancWx = worldCx + pose.offsetX;
            const sancWy = baseBottomY - drawH * 0.22 + pose.offsetY - pose.liftY;
            const usedSpineSanctuary = emitSpineBeastSlot(
              baseKey,
              sancWx,
              sancWy,
              bwPx,
              bhPx,
              effFlipX,
              pose.isWalking,
              pose.strideCyclePhase * Math.PI * 2,
              (b.readyBubbles ?? 0) > 0 ? 0.6 : 0,
              s.phaseSeed,
              rx0,
              ry0,
              rbw,
              rbh,
              s.depth + 0.03,
              beastHandle.id
            );
            if (!usedSpineSanctuary) {
              const ex = this.extras[extraCountTotal++];
              ex.wx = sancWx;
              ex.wy = sancWy;
              ex.drawW = effFlipX ? -bwPx : bwPx;
              ex.drawH = bhPx;
              ex.spriteId = beastHandle.id;
              ex.swayAmp = 0;
              ex.rotRad = pose.rotRad;
              ex.pivotY = 0;
              ex.alpha = 1.0;
              ex.tintFlag = 0;
              ex.shadowScale = pose.shadowScale;
              ex.emissiveBoost =
                b.creatureMorph === 'radiant' || b.creatureMorph === 'mystic' ? 0.85 : 0.14;
              ex.phaseSeed = s.phaseSeed;
              s.extraCount++;
            }

            if (b.hasBabyOffspring && extraCountTotal < this.extras.length) {
              // Baby follows parent 650ms behind on the exact same trail!
              const babyPose = evaluateBeastLocomotion(
                baseKey,
                Math.max(0, nowMs - 650),
                parentSeed,
                spanX * 0.92,
                spanY * 0.92,
                false,
                reducedMotion,
                BEAST_POSE_SCRATCH
              );
              const babyPrimary = sprites.resolve(babyPose.spriteKey);
              const babyHandle = babyPrimary ?? beastHandle;
              const babyFlipX = babyPrimary
                ? babyPose.flipX
                : babyPose.facingLeft !== (animSet?.idleFacingLeft ?? false);
              const babyW = 24 * babyPose.scaleX;
              const babyH = 24 * (babyHandle.height / babyHandle.width) * babyPose.scaleY;
              const babyEx = this.extras[extraCountTotal++];
              babyEx.wx = worldCx + babyPose.offsetX;
              babyEx.wy = baseBottomY - drawH * 0.16 + babyPose.offsetY - babyPose.liftY;
              babyEx.drawW = babyFlipX ? -babyW : babyW;
              babyEx.drawH = babyH;
              babyEx.spriteId = babyHandle.id;
              babyEx.swayAmp = 0;
              babyEx.rotRad = babyPose.rotRad;
              babyEx.pivotY = 0;
              babyEx.alpha = 1.0;
              babyEx.tintFlag = 0;
              babyEx.shadowScale = babyPose.shadowScale;
              babyEx.emissiveBoost = 0.14;
              babyEx.phaseSeed = s.phaseSeed + 2.3;
              s.extraCount++;
            }
          }
        }
      } else if (!underConstruction && item.id === 'black_lake_boats') {
        const boatHandle = sprites.resolve('vehicle_lake_boat');
        if (boatHandle) {
          const baseBottomY = worldBottomY + 4.0;
          for (let i = 0; i < 2 && extraCountTotal < this.extras.length; i++) {
            const a = nowMs * 0.0015 + i * Math.PI;
            const w = 36;
            const h = w * (boatHandle.height / boatHandle.width);
            const ex = this.extras[extraCountTotal++];
            ex.wx = worldCx + Math.cos(a) * drawW * 0.34;
            ex.wy = baseBottomY - drawH * 0.16 + Math.sin(a) * drawH * 0.11 + h * 0.25;
            ex.drawW = -Math.sin(a) < 0 ? -w : w;
            ex.drawH = h;
            ex.spriteId = boatHandle.id;
            ex.swayAmp = 0;
            ex.rotRad = 0;
            ex.pivotY = 0;
            ex.alpha = 1.0;
            ex.tintFlag = 0;
            ex.shadowScale = 0.55;
            ex.emissiveBoost = 0.25;
            ex.phaseSeed = s.phaseSeed + i;
            s.extraCount++;
          }
        }
      }

      // Ready-to-harvest floating icon (skipped when crisp screen-space `renderWorldUiOverlays` draws glass bubbles)
      if (
        !overlay?.skipReadyBubbleSprites &&
        !underConstruction &&
        !b.awaitingUnveil &&
        extraCountTotal < this.extras.length
      ) {
        let readyIconKey: string | undefined;
        if (item.isFarmlandPlot && b.cropId && plotGrowRatio >= 1) {
          readyIconKey = FARM_CROPS[b.cropId]?.iconKey;
        } else if (
          item.isAnimalPasturePlot &&
          b.pastureAnimalId &&
          b.pastureReadyAt &&
          nowMs >= b.pastureReadyAt
        ) {
          readyIconKey = PASTURE_ANIMALS[b.pastureAnimalId]?.iconKey;
        } else if ((b.readyFarmGoods?.length ?? 0) > 0 || (b.readyBubbles ?? 0) > 0) {
          readyIconKey = 'ui_icon_golden_sickle';
        }
        const readyHandle = readyIconKey ? sprites.resolve(readyIconKey) : undefined;
        if (readyHandle) {
          const ex = this.extras[extraCountTotal++];
          const bob = Math.sin(nowMs * 0.0046 + s.phaseSeed) * 3.8;
          ex.wx = worldCx;
          ex.wy = worldBottomY - Math.max(34, drawH * 0.78) + bob;
          ex.drawW = 24;
          ex.drawH = 24 * (readyHandle.height / readyHandle.width);
          ex.spriteId = readyHandle.id;
          ex.swayAmp = 0;
          ex.rotRad = 0;
          ex.pivotY = 0.5;
          ex.alpha = 0.98;
          ex.tintFlag = 0;
          ex.shadowScale = 0.0;
          ex.emissiveBoost = 1.18;
          ex.phaseSeed = s.phaseSeed;
          s.extraCount++;
        }
      }

      // Emit dynamic 2.5D point lights for portals, cottages, workshops & bioluminescent crops
      if (!underConstruction) {
        if (item.isFlooPortal) {
          const flicker = 0.92 + Math.sin(nowMs * 0.006 + b.gx) * 0.12;
          pushLightCandidate(
            worldCx,
            worldBottomY - 8,
            34,
            195,
            0.16,
            0.96,
            0.64,
            (isNightLike ? 1.65 : 0.95) * flicker
          );
        } else if (item.isFarmlandPlot) {
          const glowCss = b.cropId ? FARM_CROPS[b.cropId]?.nocturnalGlowColor : undefined;
          if (glowCss) {
            const [lr, lg, lb] = parseRgbaRgb(glowCss, [0.35, 0.82, 0.98]);
            pushLightCandidate(
              worldCx,
              worldBottomY - 10,
              20,
              96,
              lr,
              lg,
              lb,
              isNightLike ? 1.15 : 0.45
            );
          }
          if (isNightLike && isEmissiveFarmlandPlot) {
            const flicker = 0.94 + Math.sin(nowMs * 0.005 + b.gx * 2.1 + b.gy * 1.3) * 0.06;
            const isFairy = item.id === 'farmland_plot_storybook_fairy';
            pushLightCandidate(
              worldCx,
              worldBottomY - (isFairy ? 10 : 18),
              isFairy ? 22 : 34,
              isFairy ? 115 : 145,
              isFairy ? 0.82 : 1.0,
              isFairy ? 0.66 : 0.76,
              isFairy ? 1.0 : 0.32,
              (isFairy ? 0.88 : 1.05) * flicker
            );
          }
        } else if (yuleLight) {
          const isSnowOrWinter = this.weatherKind === 'snow' || this.seasonId === 'winter';
          if (isNightLike || (yuleLight.activeInDaySnow && isSnowOrWinter)) {
            const flicker = 0.94 + Math.sin(nowMs * 0.0052 + b.gx * 1.9 + b.gy * 1.3) * 0.06;
            const dayAtten = isNightLike ? 1.0 : 0.38;
            pushLightCandidate(
              worldCx,
              worldBottomY - (yuleLight.secondaryLakePool ? 24 : 12),
              yuleLight.secondaryLakePool ? 52 : 36,
              yuleLight.radius,
              yuleLight.rgb[0],
              yuleLight.rgb[1],
              yuleLight.rgb[2],
              yuleLight.intensity * dayAtten * flicker
            );
            if (isNightLike && yuleLight.secondaryLakePool) {
              // Phản chiếu mặt băng Hồ Đen xanh lam dưới chân Lâu Đài Hogwarts Thu Nhỏ
              pushLightCandidate(
                worldCx + 18,
                worldBottomY - 4,
                22,
                135,
                0.30,
                0.78,
                1.0,
                0.98 * flicker
              );
            }
          }
        } else if (bw >= 2 || bh >= 2 || item.category === 'shop' || item.category === 'decor') {
          const isWarmHearth =
            item.id === 'burrow_house_canon' ||
            item.id === 'molly_apple_bakery' ||
            item.id === 'burrow_broomsticks_canon' ||
            item.id === 'burrow_honeydukes_canon' ||
            item.id === 'burrow_feast_marquee';
          if (isNightLike) {
            const flicker = 0.95 + Math.sin(nowMs * 0.0045 + b.gx * 2.1) * 0.06;
            pushLightCandidate(
              worldCx,
              worldBottomY - (item.id === 'burrow_house_canon' ? 26 : 14),
              item.id === 'burrow_house_canon' ? 56 : 42,
              isWarmHearth ? 200 : 140,
              1.0,
              0.72,
              0.26,
              (isWarmHearth ? 1.35 : 0.85) * flicker
            );
            if (item.id === 'burrow_house_canon') {
              // Signature emerald Floo hearth spill at the foot of Hang Sóc
              pushLightCandidate(
                worldCx - 16,
                worldBottomY - 6,
                28,
                130,
                0.14,
                0.95,
                0.52,
                1.15 * (0.92 + Math.sin(nowMs * 0.0068) * 0.08)
              );
            }
          } else if (wsKin.isActive) {
            const qDepth = Math.min(5, Math.max(1, b.workshopQueue?.length ?? 1));
            const furnaceFlicker = 0.9 + Math.sin(nowMs * (0.008 + qDepth * 0.0014) + b.gx * 1.7) * 0.1;
            pushLightCandidate(
              worldCx,
              worldBottomY - 12,
              36,
              138 + qDepth * 14,
              1.0,
              0.68,
              0.24,
              (0.62 + qDepth * 0.13) * furnaceFlicker
            );
          }
        }
      }
    }

    // 3. Open-Valley Riverside Flora & Winter Christmas Welcome Landmarks
    const isWinterScene = this.seasonId === 'winter' || this.weatherKind === 'snow';
    const activeFloraSpots = isWinterScene ? WINTER_VALLEY_CHRISTMAS_SPOTS : VALLEY_FLORA_SPOTS;
    for (const [fgx, fgy, spriteKey, scale, flipX] of activeFloraSpots) {
      if (slotCount >= MAX_SCENE_INSTANCES) break;
      const fCell = sim.grid[fgy]?.[fgx];
      if (!fCell || fCell.buildingUid || fCell.path !== 'none' || fCell.terrain !== 'grass') continue;
      if (!sim.state.sandboxMode && !this.unlockedZonesSet.has(fCell.zoneId)) continue;
      if (
        scale >= 1.4 &&
        (sim.grid[fgy - 1]?.[fgx]?.buildingUid ||
          sim.grid[fgy + 1]?.[fgx]?.buildingUid ||
          sim.grid[fgy]?.[fgx - 1]?.buildingUid ||
          sim.grid[fgy]?.[fgx + 1]?.buildingUid)
      ) {
        continue;
      }
      const iso = worldIso(fgx + 0.5, fgy + 0.5, viewRot);
      const wy = iso.wy - fCell.elevation * ELEV_PX;
      if (iso.wx < minWx || iso.wx > maxWx || wy < minWy || wy > maxWy) continue;
      const h = sprites.resolve(spriteKey);
      if (!h) continue;
      const { rx, ry } = rotateGridPoint(fgx + 0.5, fgy + 0.5, viewRot);
      const isGroundCover =
        spriteKey === 'env_flower_patch' ||
        spriteKey === 'env_bush_flowers' ||
        spriteKey === 'env_mossy_rock' ||
        spriteKey === 'yule_holly_hedgerow' ||
        spriteKey === 'yule_snowdrop_moss_log' ||
        spriteKey === 'yule_edelweiss_alpine_rockery' ||
        spriteKey === 'yule_puffskein_snowballs';
      const baseW = (isGroundCover ? 36 : 58) * scale;
      const drawH = baseW * (h.height / h.width);
      const yuleLandmarkLight = resolveYuleMagicalLightProfile(spriteKey);
      const s = this.slots[slotCount++];
      s.rxMin = rx - 0.22;
      s.ryMin = ry - 0.22;
      s.rxMax = rx + 0.22;
      s.ryMax = ry + 0.22;
      s.depth = rx + ry + 0.28;
      s.wx = iso.wx;
      s.wy = wy;
      s.drawW = flipX ? -baseW : baseW;
      s.drawH = drawH;
      s.spriteId = h.id;
      s.swayAmp = spriteKey === 'env_mossy_rock' || spriteKey.startsWith('yule_') ? 0 : 2.8;
      s.rotRad = 0;
      s.pivotY = 0;
      s.alpha = 1;
      s.tintFlag = 0;
      s.skeletalPoseIdx = -1;
      s.shadowScale = 0.72;
      s.emissiveBoost = yuleLandmarkLight ? yuleLandmarkLight.emissiveBoost : 0;
      s.phaseSeed = fgx * 1.3 + fgy * 0.9;
      s.extraCount = 0;
      s.extraStart = 0;

      if (yuleLandmarkLight && (isNightLike || yuleLandmarkLight.activeInDaySnow)) {
        pushLightCandidate(
          iso.wx,
          wy - 12,
          36,
          yuleLandmarkLight.radius * 0.82,
          yuleLandmarkLight.rgb[0],
          yuleLandmarkLight.rgb[1],
          yuleLandmarkLight.rgb[2],
          yuleLandmarkLight.intensity * (isNightLike ? 0.58 : 0.24)
        );
      }
    }

    // 3b. Build-Mode / Move-Mode Ghost Preview (Valid Emerald = tintFlag 1, Invalid Crimson = tintFlag 2)
    if (overlay?.hoverTile && slotCount < MAX_SCENE_INSTANCES) {
      const movingBuilding = overlay.movingBuildingUid
        ? buildingByUid.get(overlay.movingBuildingUid)
        : undefined;
      const ghostItem =
        overlay.selectedCatalogItem ??
        (movingBuilding ? getCatalogItem(movingBuilding.itemId) : undefined);
      const ghostKey = ghostItem
        ? resolveCatalogPropSpriteKey(ghostItem.id, ghostItem.spriteKey)
        : undefined;
      if (ghostItem && ghostKey) {
        const gRot = overlay.rotation ?? 0;
        const gHandle = sprites.resolve(ghostKey);
        if (gHandle) {
          const { gx, gy } = overlay.hoverTile;
          const { bw, bh } = sim.getBuildingFootprint(ghostItem, gRot);
          const { rx0, ry0, rbw, rbh } = rotateGridRect(gx, gy, bw, bh, viewRot);
          const elev = sim.grid[gy]?.[gx]?.elevation ?? 0;
          const worldCx = ((rx0 - ry0) + (rbw - rbh) * 0.5) * (TILE_W * 0.5);
          const worldBottomY = (rx0 + rbw + ry0 + rbh) * (TILE_H * 0.5) - elev * ELEV_PX;
          const isNonSquare = ghostItem.width !== ghostItem.height;
          const isGroundPlotGhost = Boolean(ghostItem.connectableGroup || ghostItem.isFarmlandPlot);
          const scaleMult = getHarmonizedSpriteScale(ghostItem);
          const drawW = (bw + bh) * (TILE_W * 0.5) * scaleMult;
          const drawH = drawW * (gHandle.height / gHandle.width);
          const flipX = shouldFlipBuildingSprite(gRot, viewRot, isNonSquare, isGroundPlotGhost);
          const canPlace = sim.canPlaceItem(
            ghostItem,
            gx,
            gy,
            gRot,
            overlay.movingBuildingUid ?? undefined
          ).ok;

          const s = this.slots[slotCount++];
          s.rxMin = rx0 + 0.04;
          s.ryMin = ry0 + 0.04;
          s.rxMax = rx0 + rbw - 0.04;
          s.ryMax = ry0 + rbh - 0.04;
          s.depth = rx0 + rbw + ry0 + rbh + 0.02;
          s.wx = worldCx;
          s.wy = worldBottomY + 4.0 - Math.abs(Math.sin(nowMs * 0.005)) * 2.5;
          s.drawW = flipX ? -drawW : drawW;
          s.drawH = drawH;
          s.spriteId = gHandle.id;
          s.swayAmp = 0;
          s.rotRad = 0;
          s.pivotY = 0;
          s.alpha = 0.82;
          s.tintFlag = canPlace ? 1 : 2;
          s.skeletalPoseIdx = -1;
          s.shadowScale = 0.5;
          s.emissiveBoost = 0.45;
          s.phaseSeed = gx + gy;
          s.extraCount = 0;
          s.extraStart = 0;
        }
      }
    }

    // 4. Walking Weasley Family & Hogsmeade Villagers (Articulated Spine 2D Slots — Iron Law #3!)
    for (let i = 0; i < sim.villagers.length && slotCount < MAX_SCENE_INSTANCES; i++) {
      const v = sim.villagers[i];
      const vGx = Math.max(0, Math.min(GRID_SIZE - 1, Math.floor(v.gx)));
      const vGy = Math.max(0, Math.min(GRID_SIZE - 1, Math.floor(v.gy)));
      const elev = sim.grid[vGy]?.[vGx]?.elevation ?? 0;
      const iso = worldIso(v.gx, v.gy, viewRot);
      const wy = iso.wy - elev * ELEV_PX;
      if (iso.wx < minWx || iso.wx > maxWx || wy < minWy || wy > maxWy) continue;

      const isWalking = v.state === 'walking';
      if (
        isWalking &&
        !reducedMotion &&
        (this.weatherKind === 'snow' || this.seasonId === 'winter' || this.weatherKind === 'rain' || this.weatherKind === 'storm')
      ) {
        const prevFp = this.lastFootprintPosByVillager.get(v.id);
        const dxFp = prevFp ? iso.wx - prevFp.wx : 999;
        const dyFp = prevFp ? wy - prevFp.wy : 999;
        if (!prevFp || (dxFp * dxFp + dyFp * dyFp >= 256 && nowMs - prevFp.at >= 420)) {
          const angle = prevFp ? Math.atan2(dyFp, dxFp) + Math.PI * 0.5 : (v.facingLeft ? -0.45 : 0.45);
          const fBase = this.footprintCursor * 4;
          this.footprintRing[fBase] = iso.wx;
          this.footprintRing[fBase + 1] = wy;
          this.footprintRing[fBase + 2] = angle;
          this.footprintRing[fBase + 3] = nowMs;
          this.footprintCursor = (this.footprintCursor + 1) % 32;
          if (this.footprintCount < 32) this.footprintCount++;
          if (prevFp) {
            prevFp.wx = iso.wx;
            prevFp.wy = wy;
            prevFp.at = nowMs;
          } else {
            this.lastFootprintPosByVillager.set(v.id, { wx: iso.wx, wy, at: nowMs });
          }
        }
      }
      const greetWaveVal = reducedMotion
        ? 0
        : Math.min(1, Math.max(0, (v.greetReactTimer ?? 0) / 0.6));
      const loco = resolveVillagerLocomotionSprite(
        v.id,
        v.idleSprite,
        v.walkSprite,
        isWalking,
        v.walkPhase,
        (k) => Boolean(sprites.resolve(k)),
        {
          idleTimeSec: nowMs * 0.001 + v.gx * 0.7,
          reducedMotion,
          greetWave: greetWaveVal,
        }
      );
      const spHandle = sprites.resolve(loco.spriteKey) ?? sprites.resolve(v.idleSprite);
      if (!spHandle) continue;

      const baseH = getVillagerBaseHeightPx(v.id);
      const drawW = baseH * (spHandle.width / spHandle.height);
      const hop = loco.bobOffsetPx;
      const strideLean = loco.tiltRad;
      const { rx, ry } = rotateGridPoint(v.gx, v.gy, viewRot);

      const emote = resolveVillagerEmoteState(
        v,
        this.weatherKind,
        Boolean(sim.isVisitingNeighbor),
        nowMs,
        i,
        reducedMotion
      );
      const isCoreSpineSkin =
        v.id === 'molly' ||
        v.id === 'arthur' ||
        v.id === 'ron' ||
        v.id === 'ginny' ||
        v.id === 'hagrid' ||
        v.id === 'hermione';
      let skelIdx = -1;
      if (
        isCoreSpineSkin &&
        rawSkelCount < MAX_SKELETAL_SLOTS &&
        (!loco.usesFourFrameWalk || emote.activeEmote !== 'none')
      ) {
        skelIdx = rawSkelCount++;
        const sp = this.rawSkeletalPoses[skelIdx];
        sp.villagerId = v.id;
        sp.bundleGroup = 'villagers';
        sp.skinId = v.id;
        sp.wx = iso.wx;
        sp.wy = wy - hop;
        sp.drawW = v.facingLeft ? -drawW : drawW;
        sp.drawH = baseH;
        sp.spriteId = spHandle.id;
        sp.walkPhase = v.walkPhase;
        sp.isWalking = isWalking;
        sp.facingLeft = Boolean(v.facingLeft);
        sp.alpha = 1.0;
        sp.greetWave = greetWaveVal;
        sp.tendingLean = !reducedMotion && !isWalking && (v.tendingSpotTimer ?? 0) > 0 ? 1 : 0;
        sp.phaseSeed = i * 2.1;
        sp.cheerWeight = emote.cheerWeight;
        sp.waveWeight = emote.waveWeight;
        sp.rainHuddleWeight = emote.rainHuddleWeight;
        sp.activeEmote = emote.activeEmote;
      }

      const s = this.slots[slotCount++];
      s.rxMin = rx - 0.18;
      s.ryMin = ry - 0.18;
      s.rxMax = rx + 0.18;
      s.ryMax = ry + 0.18;
      s.depth = rx + ry + 0.30;
      s.wx = iso.wx;
      s.wy = wy - hop;
      s.drawW = v.facingLeft ? -drawW : drawW;
      s.drawH = baseH;
      s.spriteId = spHandle.id;
      s.swayAmp = 0.8;
      s.rotRad = strideLean;
      s.pivotY = 0;
      s.alpha = 1.0;
      s.tintFlag = 0;
      s.skeletalPoseIdx = skelIdx;
      s.shadowScale = 0.72;
      s.emissiveBoost = 0.12;
      s.phaseSeed = i * 2.1;
      s.extraCount = 0;
      s.extraStart = 0;
    }

    // 5. Locked Enchanted Forest Canopy Trees & Rocks
    if (!sim.state.sandboxMode) {
      for (let i = 0; i < this.lockedScenery.length && slotCount < MAX_SCENE_INSTANCES; i++) {
        const prop = this.lockedScenery[i];
        if (this.unlockedZonesSet.has(prop.zoneId)) continue;
        const gxInt = Math.max(0, Math.min(GRID_SIZE - 1, Math.round(prop.gx)));
        const gyInt = Math.max(0, Math.min(GRID_SIZE - 1, Math.round(prop.gy)));
        const elev = sim.grid[gyInt]?.[gxInt]?.elevation ?? 0;
        const iso = worldIso(prop.gx + 0.5, prop.gy + 0.5, viewRot);
        const wy = iso.wy - elev * ELEV_PX;
        if (iso.wx < minWx || iso.wx > maxWx || wy < minWy || wy > maxWy) continue;

        const effKey = isWinterScene ? resolveWinterScenerySpriteKey(prop) : prop.spriteKey;
        const h = sprites.resolve(effKey);
        if (!h) continue;
        const isGroundCover =
          effKey === 'env_flower_patch' ||
          effKey === 'env_bush_flowers' ||
          effKey === 'env_mossy_rock' ||
          effKey === 'yule_holly_hedgerow' ||
          effKey === 'yule_snowdrop_moss_log' ||
          effKey === 'yule_edelweiss_alpine_rockery';
        const baseW = (isGroundCover ? 34 : 58) * prop.scale;
        const drawH = baseW * (h.height / h.width);
        const { rx, ry } = rotateGridPoint(prop.gx + 0.5, prop.gy + 0.5, viewRot);

        const s = this.slots[slotCount++];
        s.rxMin = rx - 0.32;
        s.ryMin = ry - 0.32;
        s.rxMax = rx + 0.32;
        s.ryMax = ry + 0.32;
        s.depth = rx + ry + 0.42;
        s.wx = iso.wx;
        s.wy = wy;
        s.drawW = prop.flipX ? -baseW : baseW;
        s.drawH = drawH;
        s.spriteId = h.id;
        s.swayAmp = prop.spriteKey === 'env_mossy_rock' ? 0 : isGroundCover ? 2.6 : 4.8;
        s.rotRad = 0;
        s.pivotY = 0;
        s.alpha = 1.0;
        s.tintFlag = 0;
        s.skeletalPoseIdx = -1;
        s.shadowScale = 0.85;
        s.emissiveBoost = prop.spriteKey === 'env_tree_magic' ? 0.55 : 0.0;
        s.phaseSeed = prop.gx * 0.9 + prop.gy * 1.4;
        s.extraCount = 0;
        s.extraStart = 0;
      }
    }

    // 6. Kahn's Topological 2.5D Depth Sort -> write directly into contiguous `this.sceneData`
    this.sortAndPackSceneInstances(slotCount);

    // 7. Pack Dynamic Point Lights (Lumos Wand cursor spotlight disabled so map stays evenly & clearly lit!)
    let outLights = 0;
    const maxL = Math.min(MAX_LIGHT_SLOTS, Math.max(0, maxPointLights));
    void lumosWandEnabled;
    void pointerWorld;

    // Partial selection sort for closest K lights (zero array allocation)
    for (let k = 0; k < lightCandCount && outLights < maxL; k++) {
      let bestIdx = k;
      let bestDist = this.lightCandidates[k].distSq;
      for (let j = k + 1; j < lightCandCount; j++) {
        if (this.lightCandidates[j].distSq < bestDist) {
          bestDist = this.lightCandidates[j].distSq;
          bestIdx = j;
        }
      }
      if (bestIdx !== k) {
        const tmp = this.lightCandidates[k];
        this.lightCandidates[k] = this.lightCandidates[bestIdx];
        this.lightCandidates[bestIdx] = tmp;
      }
      const c = this.lightCandidates[k];
      if (c.intensity <= 0.02) continue;
      const base = outLights * LIGHT_STRIDE;
      this.lightData[base] = c.wx;
      this.lightData[base + 1] = c.wy;
      this.lightData[base + 2] = c.z;
      this.lightData[base + 3] = c.radius;
      this.lightData[base + 4] = c.r;
      this.lightData[base + 5] = c.g;
      this.lightData[base + 6] = c.b;
      this.lightData[base + 7] = c.intensity;
      outLights++;
    }
    this.lightCount = outLights;
  }

  private sortAndPackSceneInstances(n: number): void {
    this.skeletalCount = 0;
    if (n === 0) {
      this.sceneCount = 0;
      return;
    }

    this.topoHead.fill(-1, 0, n);
    this.topoTail.fill(-1, 0, n);
    this.topoInDeg.fill(0, 0, n);
    this.topoEmitted.fill(0, 0, n);

    let edgeCount = 0;
    const eps = 0.04;

    const addEdge = (u: number, v: number): void => {
      this.ensureEdgeCap(edgeCount + 1);
      const e = edgeCount++;
      this.topoTo[e] = v;
      this.topoNext[e] = -1;
      if (this.topoHead[u] === -1) {
        this.topoHead[u] = e;
        this.topoTail[u] = e;
      } else {
        this.topoNext[this.topoTail[u]] = e;
        this.topoTail[u] = e;
      }
      this.topoInDeg[v]++;
    };

    // Sweep-line theo trục iso-X (rxMin - ryMax): giảm độ phức tạp từ O(n^2) xuống O(n log n + k) không cấp phát rác
    const sweep = this.topoSweepOrder;
    const isoL = this.topoIsoL;
    const isoR = this.topoIsoR;
    for (let i = 0; i < n; i++) {
      const s = this.slots[i];
      sweep[i] = i;
      isoL[i] = s.rxMin - s.ryMax;
      isoR[i] = s.rxMax - s.ryMin;
    }
    // Ciura gap sequence shellsort trên mảng chỉ số (0-allocation, cực nhanh cho n <= 2048)
    const gaps = [701, 301, 132, 57, 23, 10, 4, 1];
    for (let g = 0; g < gaps.length; g++) {
      const gap = gaps[g];
      if (gap >= n) continue;
      for (let i = gap; i < n; i++) {
        const idx = sweep[i];
        const key = isoL[idx];
        let j = i;
        while (j >= gap && isoL[sweep[j - gap]] > key) {
          sweep[j] = sweep[j - gap];
          j -= gap;
        }
        sweep[j] = idx;
      }
    }

    for (let si = 0; si < n; si++) {
      const i = sweep[si];
      const a = this.slots[i];
      const aIsoR = isoR[i];
      for (let sj = si + 1; sj < n; sj++) {
        const j = sweep[sj];
        if (isoL[j] >= aIsoR - eps) break; // Mọi phần tử sau đều nằm ngoài khoảng iso-X của a
        const b = this.slots[j];
        if (isoR[j] <= isoL[i] + eps) continue;

        const aBehindB =
          (a.rxMax <= b.rxMin + eps && a.ryMin < b.ryMax - eps) ||
          (a.ryMax <= b.ryMin + eps && a.rxMin < b.rxMax - eps);
        const bBehindA =
          (b.rxMax <= a.rxMin + eps && b.ryMin < a.ryMax - eps) ||
          (b.ryMax <= a.ryMin + eps && b.rxMin < a.rxMax - eps);

        if (aBehindB && !bBehindA) {
          addEdge(i, j);
        } else if (bBehindA && !aBehindB) {
          addEdge(j, i);
        }
      }
    }

    let readyHead = 0;
    let readyTail = 0;
    for (let i = 0; i < n; i++) {
      if (this.topoInDeg[i] === 0) {
        const d = this.slots[i].depth;
        let lo = readyHead;
        let hi = readyTail;
        while (lo < hi) {
          const mid = (lo + hi) >> 1;
          if (this.slots[this.topoReady[mid]].depth <= d) lo = mid + 1;
          else hi = mid;
        }
        if (lo < readyTail) {
          this.topoReady.copyWithin(lo + 1, lo, readyTail);
        }
        this.topoReady[lo] = i;
        readyTail++;
      }
    }

    let outCount = 0;
    const emitSlot = (idx: number): void => {
      if (outCount >= MAX_SCENE_INSTANCES) return;
      const s = this.slots[idx];
      if (s.skeletalPoseIdx >= 0 && this.skeletalCount < MAX_SKELETAL_SLOTS) {
        const dstIdx = this.skeletalCount++;
        this.skeletalSortedIndices[dstIdx] = outCount;
        const srcPose = this.rawSkeletalPoses[s.skeletalPoseIdx];
        const dstPose = this.skeletalPoses[dstIdx];
        dstPose.villagerId = srcPose.villagerId;
        dstPose.bundleGroup = srcPose.bundleGroup ?? 'villagers';
        dstPose.skinId = srcPose.skinId;
        dstPose.wx = srcPose.wx;
        dstPose.wy = srcPose.wy;
        dstPose.drawW = srcPose.drawW;
        dstPose.drawH = srcPose.drawH;
        dstPose.spriteId = srcPose.spriteId;
        dstPose.walkPhase = srcPose.walkPhase;
        dstPose.isWalking = srcPose.isWalking;
        dstPose.facingLeft = srcPose.facingLeft;
        dstPose.alpha = srcPose.alpha;
        dstPose.greetWave = srcPose.greetWave ?? 0;
        dstPose.tendingLean = srcPose.tendingLean ?? 0;
        dstPose.phaseSeed = srcPose.phaseSeed ?? 0;
        dstPose.cheerWeight = srcPose.cheerWeight ?? 0;
        dstPose.waveWeight = srcPose.waveWeight ?? 0;
        dstPose.rainHuddleWeight = srcPose.rainHuddleWeight ?? 0;
        dstPose.activeEmote = srcPose.activeEmote ?? 'none';
      }

      const base = outCount * SCENE_STRIDE;
      this.sceneSpriteIds[outCount] = s.spriteId;
      this.sceneTintFlags[outCount] = s.tintFlag;
      this.sceneData[base] = s.wx;
      this.sceneData[base + 1] = s.wy;
      this.sceneData[base + 2] = s.drawW;
      this.sceneData[base + 3] = s.drawH;
      this.sceneData[base + 4] = s.spriteId;
      this.sceneData[base + 5] = s.swayAmp;
      this.sceneData[base + 6] = s.rotRad;
      this.sceneData[base + 7] = s.pivotY;
      this.sceneData[base + 8] = s.alpha + s.tintFlag * 2.0;
      this.sceneData[base + 9] = s.shadowScale;
      this.sceneData[base + 10] = s.emissiveBoost;
      this.sceneData[base + 11] = s.phaseSeed;
      outCount++;

      for (let eIdx = 0; eIdx < s.extraCount && outCount < MAX_SCENE_INSTANCES; eIdx++) {
        const ex = this.extras[s.extraStart + eIdx];
        this.sceneSpriteIds[outCount] = ex.spriteId;
        this.sceneTintFlags[outCount] = ex.tintFlag;
        const eb = outCount * SCENE_STRIDE;
        this.sceneData[eb] = ex.wx;
        this.sceneData[eb + 1] = ex.wy;
        this.sceneData[eb + 2] = ex.drawW;
        this.sceneData[eb + 3] = ex.drawH;
        this.sceneData[eb + 4] = ex.spriteId;
        this.sceneData[eb + 5] = ex.swayAmp;
        this.sceneData[eb + 6] = ex.rotRad;
        this.sceneData[eb + 7] = ex.pivotY;
        this.sceneData[eb + 8] = ex.alpha + ex.tintFlag * 2.0;
        this.sceneData[eb + 9] = ex.shadowScale;
        this.sceneData[eb + 10] = ex.emissiveBoost;
        this.sceneData[eb + 11] = ex.phaseSeed;
        outCount++;
      }
    };

    while (readyHead < readyTail) {
      const cur = this.topoReady[readyHead++];
      this.topoEmitted[cur] = 1;
      emitSlot(cur);
      for (let e = this.topoHead[cur]; e !== -1; e = this.topoNext[e]) {
        const nxt = this.topoTo[e];
        this.topoInDeg[nxt]--;
        if (this.topoInDeg[nxt] === 0) {
          const d = this.slots[nxt].depth;
          let lo = readyHead;
          let hi = readyTail;
          while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (this.slots[this.topoReady[mid]].depth <= d) lo = mid + 1;
            else hi = mid;
          }
          if (lo < readyTail) {
            this.topoReady.copyWithin(lo + 1, lo, readyTail);
          }
          this.topoReady[lo] = nxt;
          readyTail++;
        }
      }
    }

    // Cycle fallback if any overlapping multi-tile footprints occur
    for (let i = 0; i < n; i++) {
      if (!this.topoEmitted[i]) {
        emitSlot(i);
      }
    }

    this.sceneCount = outCount;
  }

  private collectAtmosphericParticles(cam: Camera, nowMs: number): void {
    const t = nowMs * 0.001;
    const isNightLike = this.period === 'night' || this.period === 'dusk';
    const isRainOrFog =
      this.weatherKind === 'rain' || this.weatherKind === 'storm' || this.weatherKind === 'fog';
    const isSnow = !isRainOrFog && (this.weatherKind === 'snow' || this.seasonId === 'winter');
    let chimneyBudgetNeeded = 0;
    for (let c = 0; c < this.chimneyCount; c++) {
      const rawQ = this.chimneyEmitters[c * CHIMNEY_STRIDE + 3];
      if (rawQ <= 0) {
        chimneyBudgetNeeded += 3;
      } else {
        const qDepth = Math.min(5, Math.max(1, rawQ));
        chimneyBudgetNeeded += Math.min(7, Math.max(4, Math.round(3 + qDepth)));
      }
    }
    const chimneyParticles = Math.min(128, chimneyBudgetNeeded);
    const maxWeather = Math.max(0, MAX_PARTICLE_INSTANCES - chimneyParticles - this.footprintCount);
    const rawWeatherCount = isRainOrFog ? 0 : isSnow ? 190 : isNightLike ? 160 : 110;
    const weatherCount = Math.min(rawWeatherCount, maxWeather);
    const zoomSafe = Math.max(0.42, cam.zoom);
    const spanX = Math.max(920, 780 / zoomSafe);
    const spanY = Math.max(580, 500 / zoomSafe);
    const snowZoomComp = 1 / Math.max(0.65, Math.min(1.25, cam.zoom));
    const isSpringDay = !isNightLike && !isSnow && !isRainOrFog && this.seasonId === 'spring';
    const isAutumnDay = !isNightLike && !isSnow && !isRainOrFog && this.seasonId === 'autumn';

    for (let i = 0; i < weatherCount; i++) {
      const s1 = hash2d(i, 17);
      const s2 = hash2d(i, 89);
      const s3 = hash2d(i, 233);
      // Wrap smoothly around camera focus in world space
      const isSeasonalLeaf = (isSpringDay || isAutumnDay) && i % 3 === 0;
      const fallSpeed = isSeasonalLeaf ? 22 + s2 * 18 : 38 + s2 * 34;
      const driftX = isSnow
        ? t * (14 + s1 * 10) + Math.sin(t * (0.85 + s3 * 0.55) + i) * 26
        : isSeasonalLeaf
          ? t * (18 + s1 * 14) + Math.sin(t * (1.2 + s3 * 0.6) + i) * 32
          : Math.sin(t * 0.65 + i * 1.7) * 38;
      const driftY = isSnow || isSeasonalLeaf
        ? t * fallSpeed
        : -t * 12 + Math.cos(t * 0.8 + i * 1.3) * 24;
      const rawWx = s1 * spanX * 2 + driftX;
      const rawWy = s2 * spanY * 2 + driftY;
      const wx = cam.x - spanX + (((rawWx % (spanX * 2)) + spanX * 2) % (spanX * 2));
      const wy = cam.y - spanY + (((rawWy % (spanY * 2)) + spanY * 2) % (spanY * 2));

      const base = i * PARTICLE_STRIDE;
      this.particleData[base] = wx;
      this.particleData[base + 1] = wy;

      if (isSnow) {
        // Steady crystal & powder snowflakes (no firefly blinking); vColor encodes [spinPhase, styleSeed, alpha]
        const flakeSize = (1.5 + s3 * 1.9) * snowZoomComp;
        this.particleData[base + 2] = flakeSize;
        this.particleData[base + 3] = (s3 + t * (0.07 + s1 * 0.06)) % 1.0;
        this.particleData[base + 4] = s1;
        this.particleData[base + 5] = 0.80 + 0.18 * s2;
      } else if (isSeasonalLeaf) {
        // Painterly Spring blossom petals (3.0) & Autumn maple leaves (4.0) from fx_particle_atlas.webp!
        this.particleData[base + 2] = (2.8 + s3 * 2.2) * snowZoomComp;
        this.particleData[base + 3] = isAutumnDay ? 4.0 : 3.0;
        this.particleData[base + 4] = (s3 + t * (0.22 + s1 * 0.18)) % 1.0;
        this.particleData[base + 5] = 0.72 + 0.22 * s2;
      } else {
        const pulse = 0.45 + 0.55 * Math.sin(t * (2.2 + s3 * 2.0) + i * 3.1);
        this.particleData[base + 2] = (2.6 + s3 * 4.2) * pulse;
        if (i % 5 === 0) {
          // Emerald Floo spark
          this.particleData[base + 3] = 0.25;
          this.particleData[base + 4] = 1.35;
          this.particleData[base + 5] = 0.82;
        } else {
          // Warm golden firefly / sunlit pollen
          this.particleData[base + 3] = 1.45;
          this.particleData[base + 4] = 1.12;
          this.particleData[base + 5] = 0.36;
        }
      }
    }

    let outCount = weatherCount;
    // Emit fading snow/rain villager footprints (vColor = [-2.0, alpha, angleRad])
    for (let f = 0; f < this.footprintCount && outCount < MAX_PARTICLE_INSTANCES; f++) {
      const fb = f * 4;
      const ageMs = nowMs - this.footprintRing[fb + 3];
      if (ageMs < 0 || ageMs > 7500) continue;
      const alpha = (1 - ageMs / 7500) * 0.34;
      if (alpha <= 0.015) continue;
      const base = outCount * PARTICLE_STRIDE;
      this.particleData[base] = this.footprintRing[fb];
      this.particleData[base + 1] = this.footprintRing[fb + 1];
      this.particleData[base + 2] = 4.6;
      this.particleData[base + 3] = -2.0;
      this.particleData[base + 4] = alpha;
      this.particleData[base + 5] = this.footprintRing[fb + 2];
      outCount++;
    }
    for (let c = 0; c < this.chimneyCount; c++) {
      const cb = c * CHIMNEY_STRIDE;
      const eWx = this.chimneyEmitters[cb];
      const eWy = this.chimneyEmitters[cb + 1];
      const seed = this.chimneyEmitters[cb + 2];
      const rawQ = this.chimneyEmitters[cb + 3];
      const isIdleCottage = rawQ <= 0;
      const qDepth = isIdleCottage ? 0 : Math.min(5, Math.max(1, rawQ));
      const puffCount = isIdleCottage ? 3 : Math.min(7, Math.max(4, Math.round(3 + qDepth)));
      const riseSpeed = isIdleCottage ? 0.34 : 0.42 + qDepth * 0.11;
      const riseHeight = isIdleCottage ? 22 : 26 + qDepth * 6;
      const alphaPeak = isIdleCottage ? 0.28 : 0.34 + qDepth * 0.05;
      const warmth = isIdleCottage ? 0.32 : 0.52 + qDepth * 0.09;
      for (let p = 0; p < puffCount && outCount < MAX_PARTICLE_INSTANCES; p++) {
        const life = (t * riseSpeed + p / puffCount + seed * 0.17) % 1.0;
        const base = outCount * PARTICLE_STRIDE;
        this.particleData[base] = eWx + Math.sin(t * (1.6 + qDepth * 0.18) + seed + p * 1.6) * (3 + life * (7 + qDepth * 1.2));
        this.particleData[base + 1] = eWy - life * riseHeight;
        this.particleData[base + 2] = (isIdleCottage ? 3.2 : 4.2) + life * (isIdleCottage ? 4.8 : 6.5 + qDepth * 0.85);
        this.particleData[base + 3] = -1.0;
        this.particleData[base + 4] = Math.sin(life * Math.PI) * alphaPeak;
        this.particleData[base + 5] = warmth;
        outCount++;
      }
    }
    this.particleCount = outCount;
  }
}
