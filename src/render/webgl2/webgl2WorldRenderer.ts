// Mốc 1–5 Vertical Slice: True Multi-Pass WebGL2 2.5D GPU World Renderer.
// - Dùng `TEXTURE_2D_ARRAY` (`sampler2DArray`) gộp toàn bộ thung lũng đã sort tô-pô (`IsoSceneSortedPass`) chỉ trong ~8–10 GPU Draw Calls.
// - Tự động bake 2.5D Bevel Normal Map + Mặt nạ cửa sổ phát sáng (Emissive Window Mask) ngay trên GPU khi nạp sprite (0ms vòng lặp pixel CPU).
// - Bao gồm: Sông Ottery khúc xạ caustics + bọt bờ SDF + sóng gợn tương tác, Thảm cỏ GPU Instancing rẽ theo trỏ chuột & bước chân NPC,
//   Forward 2.5D Normal Lighting + Đũa phép Lumos động + Dual-Pass Kawase HDR Bloom.

import { getCatalogItem } from '../../data/catalog';
import { GRID_SIZE, ZONES } from '../../data/zones';
import { shouldGroundBlend } from '../../engine/groundBlend';
import {
  Camera,
  ELEV_PX,
  gridToScreen,
  rotateGridRect,
  shouldFlipBuildingSprite,
  TILE_H,
  TILE_W,
  worldIso,
} from '../../engine/isometric';
import { computeSafeZonePlaquePosition } from '../../engine/renderCropsAndTimers';
import {
  isTouchOrIOSDevice,
  resolveBuildingInWorldTimerInfo,
  ScreenHotspot,
} from '../../engine/rendererShared';
import {
  ConnectablePlotSpriteKey,
  resolveCatalogPropSpriteKey,
  resolveFarmlandPlotSpritePair,
  SpriteRegistry,
  SpriteSource,
} from '../../engine/spriteLoader';
import type { ParkSimulation } from '../../sim/simulation';
import type { SeasonId } from '../../engine/presentationCeiling';
import type { WeatherKind } from '../../types/game';
import {
  GPU_QUALITY_PROFILES,
  GpuFrameStats,
  GpuMockSettings,
} from '../core/renderDevice';
import { PixiGpuDevice } from '../pixi/pixiGpuDevice';
import {
  computeSurfaceSpecularWeight,
  MaterialMapRegistry,
  packAuthoredNormalAndMaskRgba,
} from '../assets/materialMaps';
import {
  appendAssetVersion,
  getRuntimeAtlasBuildHash,
  loadBakedAtlasPages,
  uploadBakedAtlasToWebGL2Array,
  type OfflineAtlasManifest,
} from '../assets/atlasLoader';
import {
  detectGpuCompressedSupport,
  type GpuCompressedSupport,
  selectKtx2AtlasVariant,
  uploadPretranscodedKtx2Layer,
} from '../assets/ktx2Loader';
import { getHarmonizedSpriteScale, getSpriteLightingProfile } from '../spriteLightingProfile';
import {
  buildIsoSceneRangeSlices,
  RangeSliceSegment,
  SpineSlotAdapter,
} from '../spine/spineAdapter';
import {
  GameplayRenderOverlay,
  GRASS_STRIDE,
  INTERACTOR_STRIDE,
  LIGHT_STRIDE,
  MAX_PARTICLE_INSTANCES,
  PARTICLE_STRIDE,
  SCENE_STRIDE,
  SpriteAtlasHandle,
  SpriteIdResolver,
  TERRAIN_STRIDE,
  WATER_STRIDE,
  WorldRenderSnapshotCollector,
} from '../worldSnapshot';
import {
  computeSunShadowTransform,
  createFordAngliaPose,
  createOwlFlockMemberPose,
  createSunShadowTransform,
  OWL_FLOCK_COUNT,
  resolveSimTimeOfDayHours,
  sampleFordAngliaState,
  sampleOwlFlockMember,
  sharedMapEasterEggs,
  type SunShadowTransform,
} from '../../sim/mapEasterEggs';

const ATLAS_SIZE = 2048;

const YULE_BAKED_HALO_CLEANSE_KEYS: ReadonlySet<string> = new Set([
  'yule_floating_candelabra',
  'yule_goblet_blue_brazier',
  'yule_hogwarts_boathouse_ice',
  'yule_snowdrop_moss_log',
  'yule_hermione_bluebell_jars',
  'yule_glowing_puffapod_bush',
]);

/**
 * Xác định các công trình & cây cối gốc của Hang Sóc – Hogsmeade được phủ tuyết tự động bằng GPU shader
 * vào mùa Đông / lễ hội Noel (loại trừ toàn bộ `yule_*` và `snowy_pines` vốn đã vẽ sẵn tuyết, cũng như ô đất phẳng & UI).
 */
export function canSpriteReceiveWinterSnowCap(key: string): boolean {
  if (
    key.startsWith('conn:') ||
    key.startsWith('yule_') ||
    key.startsWith('ui_icon_') ||
    key.startsWith('m3_') ||
    key.startsWith('beast_') ||
    key.startsWith('vehicle_') ||
    key.startsWith('staff_') ||
    key.startsWith('guest_') ||
    key.startsWith('prop_') ||
    key.startsWith('crop_plot_') ||
    key === 'snowy_pines' ||
    key === 'env_pine_snow' ||
    key === 'catalog_floating_candles_post' ||
    key === 'catalog_patronus_ward_lantern'
  ) {
    return false;
  }
  return shouldGroundBlend(key);
}

/**
 * Xác định nhóm sprite Noel có quầng mờ bán trong suốt vẽ sẵn cho Canvas 2D cũ,
 * để GPU gọt sạch sương đục ngoài rìa và nhường cho HDR Dual-Kawase Bloom toả sáng trong trẻo.
 */
export function shouldCleanseSpriteBakedHalo(key: string): boolean {
  return YULE_BAKED_HALO_CLEANSE_KEYS.has(key);
}
const ATLAS_LAYERS_DESKTOP = 8;
const ATLAS_LAYERS_MOBILE = 4;
const NORMAL_ATLAS_SIZE = ATLAS_SIZE >> 1; // 1024x1024 half-res normals/emissive (-75% VRAM)
const ALBEDO_MIP_LEVELS = 4; // Trilinear GPU mipmaps eliminate zoom-out shimmer
export const MAX_PACKED_SPRITES = 768;
const ATLAS_PAD = 4; // 4px padding keeps 4-level mipmaps bleed-free
const STREAMING_UPLOADS_PER_FRAME = 8;
const MIPMAP_COALESCE_FRAMES = 8;

/**
 * 2-tier sprite packing resolution on mobile WebGL2:
 * Caps walk/idle animation frames, beasts, icons & 1x1 props/decor to 128px (plots to 160px)
 * while keeping multi-tile buildings & landmarks at 256px so all 400+ sprites fit in 4 mobile layers with headroom.
 */
export function resolveWebGL2SpriteMaxDim(key: string, baseMaxDim: number): number {
  if (baseMaxDim > 256) return baseMaxDim;
  if (
    key.includes('_walk') ||
    key.includes('_idle') ||
    key.startsWith('beast_') ||
    key.startsWith('villager_') ||
    key.startsWith('staff_') ||
    key.startsWith('guest_') ||
    key.startsWith('ui_icon_') ||
    key.startsWith('m3_') ||
    key.startsWith('catalog_') ||
    key.startsWith('env_') ||
    key.startsWith('fence_') ||
    key.startsWith('npc_') ||
    (key.startsWith('prop_') &&
      key !== 'prop_construction_site' &&
      key !== 'prop_hay_cart_decor') ||
    key === 'vehicle_lake_boat'
  ) {
    return Math.min(baseMaxDim, 128);
  }
  if (
    key.startsWith('conn:') ||
    key.startsWith('crop_plot_') ||
    key.startsWith('house_') ||
    key === 'prop_construction_site' ||
    key === 'prop_hay_cart_decor'
  ) {
    return Math.min(baseMaxDim, 160);
  }
  const cat = getCatalogItem(key);
  if (cat) {
    if (cat.width <= 1 && cat.height <= 1) {
      return Math.min(baseMaxDim, 128);
    }
    if (cat.width <= 2 && cat.height <= 2 && cat.category === 'decor') {
      return Math.min(baseMaxDim, 160);
    }
  }
  return baseMaxDim;
}

export interface WebGL2AtlasBudget {
  atlasSize: number;
  normalAtlasSize: number;
  atlasLayers: number;
  albedoMipLevels: number;
  spriteMaxDim: number;
  useHalfFloatFbo: boolean;
  allocatedAtlasVramMb: number;
}

/**
 * Pure GPU memory budget planner for WebGL2 `TEXTURE_2D_ARRAY` & HDR FBOs.
 * Keeps iOS Safari / mobile devices well below WebKit jetsam crash limits while enabling trilinear mipmaps.
 */
export function computeWebGL2AtlasBudget(
  isTouch: boolean,
  supportsHalfFloatHdr: boolean
): WebGL2AtlasBudget {
  const atlasLayers = isTouch ? ATLAS_LAYERS_MOBILE : ATLAS_LAYERS_DESKTOP;
  const spriteMaxDim = isTouch ? 256 : 512;
  const useHalfFloatFbo = !isTouch && supportsHalfFloatHdr;
  // Exact 4-level mip chain factor: 1 + 1/4 + 1/16 + 1/64 = 1.328125
  const albedoMipFactor = 1.328125;
  const albedoMb =
    atlasLayers * ((ATLAS_SIZE * ATLAS_SIZE * 4) / (1024 * 1024)) * albedoMipFactor;
  const normalMb =
    atlasLayers * ((NORMAL_ATLAS_SIZE * NORMAL_ATLAS_SIZE * 4) / (1024 * 1024));
  return {
    atlasSize: ATLAS_SIZE,
    normalAtlasSize: NORMAL_ATLAS_SIZE,
    atlasLayers,
    albedoMipLevels: ALBEDO_MIP_LEVELS,
    spriteMaxDim,
    useHalfFloatFbo,
    allocatedAtlasVramMb: Number((albedoMb + normalMb).toFixed(1)),
  };
}

function compileShader(gl: WebGL2RenderingContext, type: number, src: string): WebGLShader {
  const sh = gl.createShader(type)!;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    const info = gl.getShaderInfoLog(sh) || 'Unknown shader compile error';
    gl.deleteShader(sh);
    throw new Error(`[WebGL2 Shader] ${info}`);
  }
  return sh;
}

function createProgram(gl: WebGL2RenderingContext, vsSrc: string, fsSrc: string): WebGLProgram {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
  const prog = gl.createProgram()!;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    const info = gl.getProgramInfoLog(prog) || 'Unknown program link error';
    gl.deleteProgram(prog);
    throw new Error(`[WebGL2 Link] ${info}`);
  }
  return prog;
}

const FULLSCREEN_VS = `#version 300 es
precision highp float;
out vec2 vUv;
void main() {
  vec2 pos = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  vUv = pos;
  gl_Position = vec4(pos * 2.0 - 1.0, 0.0, 1.0);
}
`;

// GPU Bake Pass: computes 2.5D rounded silhouette bevel normals + dome foliage relief + smart local-contrast window emissive!
const BAKE_NORMAL_FS = `#version 300 es
precision highp float;
precision highp sampler2DArray;
in vec2 vUv;
uniform sampler2DArray uAlbedo;
uniform float uLayer;
uniform vec2 uTexel;
uniform int uLightingProfile; // 0 = non-emissive organic/dome, 1 = framed architectural windows, 2 = magic/lantern glow
uniform float uBaseSpecular;  // PBR-Lite base specular/gloss weight [0..1]
uniform vec4 uSpriteBounds;   // (x0, y0, w, h) in normalized atlas space
out vec4 fragColor;

float luma(vec3 c) {
  return dot(c, vec3(0.299, 0.587, 0.114));
}

vec4 samplePremulUnpacked(vec2 uv) {
  vec4 s = texture(uAlbedo, vec3(clamp(uv, vec2(0.0), vec2(1.0)), uLayer));
  if (s.a > 0.004) {
    s.rgb /= s.a;
  }
  return s;
}

void main() {
  vec4 c = samplePremulUnpacked(vUv);
  if (c.a < 0.02) {
    fragColor = vec4(0.5, 0.5, 1.0, 0.0);
    return;
  }

  // Multi-scale silhouette bevel + interior painterly relief
  vec2 r1 = uTexel * 2.0;
  vec2 r2 = uTexel * 6.5;

  float aL1 = texture(uAlbedo, vec3(vUv - vec2(r1.x, 0.0), uLayer)).a;
  float aR1 = texture(uAlbedo, vec3(vUv + vec2(r1.x, 0.0), uLayer)).a;
  float aU1 = texture(uAlbedo, vec3(vUv - vec2(0.0, r1.y), uLayer)).a;
  float aD1 = texture(uAlbedo, vec3(vUv + vec2(0.0, r1.y), uLayer)).a;

  float aL2 = texture(uAlbedo, vec3(vUv - vec2(r2.x, 0.0), uLayer)).a;
  float aR2 = texture(uAlbedo, vec3(vUv + vec2(r2.x, 0.0), uLayer)).a;
  float aU2 = texture(uAlbedo, vec3(vUv - vec2(0.0, r2.y), uLayer)).a;
  float aD2 = texture(uAlbedo, vec3(vUv + vec2(0.0, r2.y), uLayer)).a;

  float lL = luma(samplePremulUnpacked(vUv - vec2(r1.x, 0.0)).rgb);
  float lR = luma(samplePremulUnpacked(vUv + vec2(r1.x, 0.0)).rgb);
  float lU = luma(samplePremulUnpacked(vUv - vec2(0.0, r1.y)).rgb);
  float lD = luma(samplePremulUnpacked(vUv + vec2(0.0, r1.y)).rgb);

  // Screen Y points downward: silhouette empty above -> normal points UP (negative screen Y)
  float nx = (aL1 - aR1) * 0.85 + (aL2 - aR2) * 1.15 + (lL - lR) * 0.45;
  float ny = (aU1 - aD1) * 0.85 + (aU2 - aD2) * 1.15 + (lU - lD) * 0.45;
  if (uLightingProfile == 0) {
    vec2 localUv = clamp((vUv - uSpriteBounds.xy) / max(uSpriteBounds.zw, vec2(0.0001)), vec2(0.0), vec2(1.0));
    vec2 dome = vec2(localUv.x - 0.5, localUv.y - 0.45) * 0.85;
    nx = mix(nx, nx + dome.x, 0.35);
    ny = mix(ny, ny + dome.y, 0.35);
  }
  vec3 n = normalize(vec3(nx, ny, 1.0));

  // Detect warm lit cottage windows & magical cores with lighting-profile discipline
  float lum = luma(c.rgb);
  float warmth = c.r * 0.58 + c.g * 0.42 - c.b * 0.72;
  float emissive = 0.0;
  if (uLightingProfile == 2) {
    float warmGlow = smoothstep(0.20, 0.46, warmth) * smoothstep(0.54, 0.82, lum);
    float magicCore = smoothstep(0.18, 0.46, max(c.g, c.b) - c.r * 0.78) * smoothstep(0.52, 0.85, lum);
    emissive = clamp(max(warmGlow, magicCore * 0.96), 0.0, 1.0);
  } else if (uLightingProfile == 1) {
    float minNeighborLum = min(min(lL, lR), min(lU, lD));
    float localContrast = clamp((lum - minNeighborLum - 0.08) / 0.24, 0.0, 1.0);
    float warmWindow = smoothstep(0.24, 0.50, warmth) * smoothstep(0.64, 0.90, lum);
    float magicPane = smoothstep(0.20, 0.48, max(c.g, c.b) - c.r * 0.78) * smoothstep(0.60, 0.88, lum);
    emissive = clamp(max(warmWindow, magicPane * 0.92) * mix(0.14, 1.0, localContrast), 0.0, 1.0);
  }

  // Pack PBR-Lite Specular/Glossiness into B channel (normal Z is reconstructed analytically in SCENE_FS -> 0 extra VRAM!)
  float slopeBoost = smoothstep(0.15, -0.55, n.y) * 0.20;
  float specGloss = clamp(
    uBaseSpecular * (0.68 + 0.48 * smoothstep(0.30, 0.88, lum)) + slopeBoost * uBaseSpecular,
    0.04,
    0.96
  );

  fragColor = vec4(n.x * 0.5 + 0.5, n.y * 0.5 + 0.5, specGloss, emissive);
}
`;

const SKY_FS = `#version 300 es
precision highp float;
in vec2 vUv;
uniform float uTime;
uniform int uPeriod; // 0 dawn, 1 day, 2 dusk, 3 night
uniform int uWeather; // 0 clear, 1 rain/storm, 2 snow
out vec4 fragColor;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float skyNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float skyFbm(vec2 p) {
  float v = 0.0;
  v += 0.56 * skyNoise(p);
  v += 0.29 * skyNoise(p * 2.08 + vec2(13.1, 7.7));
  v += 0.15 * skyNoise(p * 4.15 + vec2(29.4, 19.3));
  return v;
}

void main() {
  float y = 1.0 - vUv.y; // 0 top -> 1 bottom
  vec3 topCol;
  vec3 botCol;
  if (uPeriod == 0) {
    topCol = vec3(0.36, 0.64, 0.94);
    botCol = vec3(0.99, 0.88, 0.72);
  } else if (uPeriod == 2) {
    topCol = vec3(0.32, 0.34, 0.64);
    botCol = vec3(0.98, 0.68, 0.48);
  } else if (uPeriod == 3) {
    topCol = vec3(0.11, 0.19, 0.40);
    botCol = vec3(0.24, 0.38, 0.64);
  } else {
    topCol = vec3(0.36, 0.68, 0.96);
    botCol = vec3(0.90, 0.96, 1.0);
  }

  if (uWeather == 1) {
    topCol = mix(topCol, vec3(0.38, 0.48, 0.60), 0.42);
    botCol = mix(botCol, vec3(0.62, 0.70, 0.80), 0.42);
  }

  vec3 col = mix(topCol, botCol, smoothstep(0.0, 1.0, y));

  // Soft glowing Sun / Moon orb + volumetric golden-hour diagonal sunbeams
  float orbVisibility = uWeather == 1 ? 0.22 : (uWeather == 2 ? 0.58 : 1.0);
  vec2 orbCenter = uPeriod == 0
    ? vec2(0.80, 0.22)
    : uPeriod == 2
      ? vec2(0.19, 0.25)
      : uPeriod == 3
        ? vec2(0.78, 0.19)
        : vec2(0.22, 0.16);
  vec2 aspectDelta = (vec2(vUv.x, y) - orbCenter) * vec2(1.6, 1.0);
  float orbDist = length(aspectDelta);

  if (uPeriod == 3) {
    float moonCore = smoothstep(0.046, 0.026, orbDist);
    float moonHalo = exp(-orbDist * 7.2) * 0.34;
    col += vec3(0.86, 0.93, 1.08) * (moonCore * 0.82 + moonHalo) * orbVisibility;
  } else {
    float sunCore = smoothstep(0.056, 0.024, orbDist);
    float sunHalo = exp(-orbDist * 4.4) * (uPeriod == 1 ? 0.26 : 0.42);
    vec3 sunTint = uPeriod == 0
      ? vec3(1.0, 0.86, 0.56)
      : uPeriod == 2
        ? vec3(1.0, 0.68, 0.36)
        : vec3(1.0, 0.96, 0.82);
    col += sunTint * (sunCore * 0.78 + sunHalo) * orbVisibility;

    // Subtle diagonal volumetric golden-hour god-rays (strongest at dawn/dusk, whisper-soft in clear day)
    float rayStrength = uPeriod == 0 ? 0.16 : uPeriod == 2 ? 0.19 : 0.065;
    if (uWeather != 1 && y < 0.78) {
      float ang = atan(aspectDelta.y, aspectDelta.x);
      float rays = 0.5 + 0.5 * sin(ang * 9.0 + uTime * 0.16);
      float raysFine = 0.5 + 0.5 * sin(ang * 17.0 - uTime * 0.11 + 1.4);
      float shaft = pow(rays * 0.65 + raysFine * 0.35, 2.4);
      float downBias = smoothstep(-0.08, 0.24, y - orbCenter.y + 0.12);
      float falloff = exp(-orbDist * 2.15) * smoothstep(0.78, 0.12, y);
      col += sunTint * shaft * downBias * falloff * rayStrength * orbVisibility;
    }
  }

  // Gently drifting painterly cumulus sky clouds across the upper horizon
  if (y < 0.62) {
    float cloudBand = smoothstep(0.62, 0.26, y) * smoothstep(0.0, 0.12, y);
    vec2 cUv1 = vec2(vUv.x * 3.4 + uTime * 0.011, y * 4.2);
    vec2 cUv2 = vec2(vUv.x * 5.8 - uTime * 0.006 + 4.3, y * 6.5 + 2.1);
    float puff1 = smoothstep(0.50, 0.78, skyFbm(cUv1));
    float puff2 = smoothstep(0.56, 0.82, skyFbm(cUv2));
    float cloudMask = clamp((puff1 * 0.72 + puff2 * 0.42) * cloudBand, 0.0, 1.0);
    vec3 cloudCol = uPeriod == 0
      ? vec3(1.0, 0.93, 0.84)
      : uPeriod == 2
        ? vec3(1.0, 0.78, 0.62)
        : uPeriod == 3
          ? vec3(0.32, 0.44, 0.66)
          : vec3(0.99, 0.99, 0.97);
    if (uWeather == 1) {
      cloudCol = mix(cloudCol, vec3(0.54, 0.61, 0.70), 0.55);
    }
    float cloudAlpha = uPeriod == 3 ? 0.22 : (uWeather == 1 ? 0.44 : 0.34);
    col = mix(col, cloudCol, cloudMask * cloudAlpha);
  }

  // Twinkling pinpoint night/dusk stars & subtle emerald-violet aurora ribbon
  if (uPeriod == 3 || uPeriod == 2) {
    float starStrength = uPeriod == 3 ? 1.0 : 0.35;
    vec2 starUv = vUv * vec2(140.0, 82.0);
    vec2 grid = floor(starUv);
    vec2 f = fract(starUv);
    float h = hash(grid);
    if (h > 0.945 && y < 0.68) {
      vec2 starCenter = vec2(hash(grid + vec2(13.7, 5.3)), hash(grid + vec2(29.1, 41.9))) * 0.56 + 0.22;
      float d = length(f - starCenter);
      float pinpoint = smoothstep(0.14, 0.015, d);
      float tw = 0.45 + 0.55 * sin(uTime * (2.2 + h * 4.5) + h * 40.0);
      col += vec3(0.95, 0.98, 1.25) * pinpoint * tw * starStrength;
    }
    if (uPeriod == 3) {
      float auroraWave = sin(vUv.x * 5.5 + uTime * 0.28) * 0.05 + sin(vUv.x * 11.0 - uTime * 0.19) * 0.025;
      float band = exp(-pow((y - (0.24 + auroraWave)) * 9.5, 2.0));
      float yuleBoost = uWeather == 2 ? 1.85 : 1.0;
      col += mix(vec3(0.06, 0.52, 0.38), vec3(0.28, 0.18, 0.58), vUv.x) * band * 0.28 * yuleBoost;
      if (uWeather == 2) {
        float highCurtain = exp(-pow((y - (0.14 - auroraWave * 0.7)) * 11.0, 2.0));
        col += mix(vec3(0.14, 0.58, 0.82), vec3(0.56, 0.24, 0.72), 1.0 - vUv.x) * highCurtain * 0.30;
      }
    }
  }

  fragColor = vec4(col, 1.0);
}
`;

const TERRAIN_VS = `#version 300 es
precision highp float;
layout(location = 0) in vec2 aCorner; // [-1..1] diamond corner
layout(location = 1) in vec2 iWorldPos;
layout(location = 2) in vec3 iBaseColor;
layout(location = 3) in vec3 iMeta; // [pathCode, elevAndUnlock, terrainKindCode]

uniform vec3 uCamera; // (camX, camY, zoom)
uniform vec2 uViewport;

out vec2 vLocal;
out vec2 vWorldPos;
out vec3 vColor;
out vec3 vMeta;

void main() {
  // Expand diamond by 1.036 so adjacent tiles fuse seamlessly without hairline gaps or grid lines
  vec2 offset = vec2(aCorner.x * ${TILE_W * 0.5 * 1.036}, aCorner.y * ${TILE_H * 0.5 * 1.036});
  vec2 wp = iWorldPos + offset;
  vec2 sp = uViewport * 0.5 + (wp - uCamera.xy) * uCamera.z;
  vec2 clip = vec2((sp.x / uViewport.x) * 2.0 - 1.0, 1.0 - (sp.y / uViewport.y) * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  vLocal = aCorner;
  vWorldPos = wp;
  vColor = iBaseColor;
  vMeta = iMeta;
}
`;

const TERRAIN_FS = `#version 300 es
precision highp float;
in vec2 vLocal;
in vec2 vWorldPos;
in vec3 vColor;
in vec3 vMeta;

uniform float uTime;
uniform float uWinterSnow;
uniform float uRainWetness;
uniform float uCloudShadowStrength;
uniform vec3 uAmbientTint;
uniform int uLightCount;
uniform vec4 uLightPosRad[16]; // (wx, wy, z, radius)
uniform vec4 uLightColInt[16]; // (r, g, b, intensity)

out vec4 fragColor;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float fbm3(vec2 p) {
  float v = 0.0;
  v += 0.55 * vnoise(p);
  v += 0.30 * vnoise(p * 2.07 + vec2(19.3, 7.1));
  v += 0.15 * vnoise(p * 4.13 + vec2(43.7, 29.5));
  return v;
}

vec3 evalSculptedWinterSnow(vec2 isoPos, float brushBroad, float timeSec) {
  // Wind-swept snowdrift coordinate frame (gentle NE-SW rolling drifts + sculpted sastrugi cushions)
  vec2 windPos = vec2(isoPos.x * 0.86 + isoPos.y * 0.44, isoPos.y * 1.12 - isoPos.x * 0.34);
  float macroDrift = fbm3(windPos * 0.0050 + vec2(41.3, 17.8));
  float midDrift = fbm3(windPos * 0.0132 + vec2(71.2, 19.6));
  float driftH = macroDrift * 0.60 + midDrift * 0.40;

  // Directional 2.5D relief slope (sunlight grazing top-left crests, cool periwinkle leeward troughs)
  vec2 slopeStep = windPos + vec2(9.5, 8.5);
  float driftHNext = fbm3(slopeStep * 0.0050 + vec2(41.3, 17.8)) * 0.60
                   + fbm3(slopeStep * 0.0132 + vec2(71.2, 19.6)) * 0.40;
  float slope = clamp((driftH - driftHNext) * 4.4, -1.0, 1.0);

  // Subtle wind-carved snow ripples across rolling dunes
  float ripple = 0.5 + 0.5 * sin(windPos.y * 0.048 + midDrift * 4.8);
  float troughMask = clamp(smoothstep(0.50, 0.18, driftH) * 0.65 + clamp(-slope, 0.0, 1.0) * 0.44, 0.0, 1.0);
  float crestMask = clamp(
    smoothstep(0.34, 0.74, driftH) * 0.72 + clamp(slope, 0.0, 1.0) * 0.40 + smoothstep(0.68, 0.96, ripple) * 0.14,
    0.0,
    1.0
  );

  // Rich tonal snow palette: soft sky-periwinkle trough shadows vs sunlit warm-ivory crests (zero flat blowout!)
  vec3 snowTrough = vec3(0.84, 0.90, 0.97);
  vec3 snowMid = vec3(0.925, 0.955, 0.988);
  vec3 snowCrest = vec3(0.99, 0.985, 0.97);
  vec3 snow = mix(snowMid, snowTrough, troughMask * 0.90);
  snow = mix(snow, snowCrest, crestMask * 0.92);
  snow += (brushBroad - 0.5) * vec3(0.018, 0.020, 0.024);

  // Delicate sunlit diamond snow-crystal micro-sparkle glints on bright crests
  vec2 spUv = isoPos * 0.135;
  vec2 spCell = floor(spUv);
  vec2 spFrac = fract(spUv) - 0.5;
  float spRand = hash(spCell);
  float spTwinkle = 0.5 + 0.5 * sin(timeSec * 1.7 + spRand * 47.0);
  float spGlint = smoothstep(0.17, 0.02, length(spFrac))
                * step(0.962, spRand)
                * smoothstep(0.68, 0.98, spTwinkle)
                * smoothstep(0.44, 0.68, driftH);
  snow += vec3(0.11, 0.13, 0.16) * spGlint;
  return snow;
}

// Seamless procedural road primitives (world-space continuous, 0 tile-edge seams)
vec4 evalVoronoiRoad(vec2 uv, float jitterScale) {
  vec2 baseCell = floor(uv);
  vec2 fracCell = fract(uv);
  float minDist = 8.0;
  float secondDist = 8.0;
  vec2 bestVec = vec2(0.0);
  float stoneHue = 0.5;
  float jOff = (1.0 - jitterScale) * 0.5;
  for (int oy = -1; oy <= 1; oy++) {
    for (int ox = -1; ox <= 1; ox++) {
      vec2 neighbor = vec2(float(ox), float(oy));
      vec2 cid = baseCell + neighbor;
      vec2 jitter = vec2(hash(cid), hash(cid + vec2(37.0, 19.0))) * jitterScale + jOff;
      vec2 diff = neighbor + jitter - fracCell;
      float d = length(diff);
      if (d < minDist) {
        secondDist = minDist;
        minDist = d;
        bestVec = diff;
        stoneHue = hash(cid + vec2(91.0, 13.0));
      } else if (d < secondDist) {
        secondDist = d;
      }
    }
  }
  float edgeGap = secondDist - minDist;
  float bevel = clamp(0.88 + (-bestVec.x * 0.55 - bestVec.y * 0.75) * 0.60, 0.68, 1.18);
  return vec4(edgeGap, stoneHue, bevel, minDist);
}

vec4 evalBrickRoad(vec2 gridUv, vec2 scale, float mortarW, float staggerAmt) {
  vec2 p = gridUv * scale;
  float row = floor(p.y);
  float px = p.x + mod(row, 2.0) * staggerAmt;
  vec2 cid = vec2(floor(px), row);
  vec2 f = fract(vec2(px, p.y));
  float ex = min(f.x, 1.0 - f.x) * (scale.y / max(scale.x, 0.01));
  float ey = min(f.y, 1.0 - f.y);
  float edgeMin = min(ex, ey);
  float mask = smoothstep(mortarW, mortarW + 0.065, edgeMin);
  float hue = hash(cid + vec2(31.0, 71.0));
  float bevel = clamp(0.88 + ((0.5 - f.x) * 0.34 + (0.5 - f.y) * 0.46), 0.72, 1.18);
  return vec4(mask, hue, bevel, edgeMin);
}

vec4 evalBasketweaveRoad(vec2 gridUv, float scale, float mortarW) {
  vec2 p = gridUv * scale;
  vec2 macro = floor(p);
  vec2 f = fract(p);
  float parity = mod(macro.x + macro.y, 2.0);
  vec2 bf = parity < 0.5 ? vec2(f.x, fract(f.y * 2.0)) : vec2(f.y, fract(f.x * 2.0));
  float sub = parity < 0.5 ? floor(f.y * 2.0) : floor(f.x * 2.0);
  float ex = min(bf.x, 1.0 - bf.x) * 2.0;
  float ey = min(bf.y, 1.0 - bf.y);
  float mask = smoothstep(mortarW, mortarW + 0.065, min(ex, ey));
  float hue = hash(macro * 3.0 + vec2(sub * 11.0, parity * 23.0));
  float bevel = clamp(0.88 + ((0.5 - bf.x) * 0.34 + (0.5 - bf.y) * 0.44), 0.72, 1.18);
  return vec4(mask, hue, bevel, parity);
}

vec4 evalHexRoad(vec2 p) {
  const vec2 r = vec2(1.0, 1.7320508);
  const vec2 h = r * 0.5;
  const vec2 hexN = vec2(0.5, 0.8660254);
  vec2 a = mod(p, r) - h;
  vec2 b = mod(p - h, r) - h;
  vec2 gv = dot(a, a) < dot(b, b) ? a : b;
  vec2 id = floor((p - gv) * 2.0 + 0.5);
  vec2 av = abs(gv);
  float hexDist = max(dot(av, hexN), av.x);
  float edgeDist = 0.5 - hexDist;
  float hue = hash(id + vec2(17.0, 53.0));
  float bevel = clamp(0.90 + (-gv.x * 0.65 - gv.y * 0.85) * 0.65, 0.72, 1.18);
  return vec4(edgeDist, hue, bevel, length(gv));
}

void main() {
  float manhattan = abs(vLocal.x) + abs(vLocal.y);
  if (manhattan > 1.038) discard;

  // Isometric ground-plane projection (2:1 foreshortening correction) so meadow patches look round in 2.5D
  vec2 isoPos = vec2(vWorldPos.x, vWorldPos.y * 1.92);
  float terrainKind = vMeta.z; // 0 = meadow, 1 = forest, 2 = stone, 3 = snow
  vec3 col = vColor;

  if (terrainKind < 1.5) {
    // 1. Continuous Zero-Seam Rolling Meadow Glades (Playrix Township / Hay Day Cozy 2.5D)
    float hill = fbm3(isoPos * 0.0052);
    float glade = fbm3(isoPos * 0.0145 + vec2(31.4, 12.8));

    // Vibrant emerald valley hollows -> rich meadow lawn -> warm sun-kissed golden-chartreuse hilltops
    vec3 deepHollow = vColor * vec3(0.76, 0.88, 0.78);
    vec3 sunlitCrest = min(vec3(1.0), vColor * vec3(1.42, 1.24, 1.06) + vec3(0.06, 0.05, 0.0));
    col = mix(deepHollow, vColor, smoothstep(0.22, 0.50, hill));
    col = mix(col, sunlitCrest, smoothstep(0.46, 0.78, hill * 0.68 + glade * 0.32) * 0.85);

    // 2. Soft Organic Clover Cushions with subtle top-left sunlit 2.5D rim
    float clover = vnoise(isoPos * 0.026 + vec2(11.0, 27.0)) * 0.65 + vnoise(isoPos * 0.058) * 0.35;
    float cloverNeighbor = vnoise((isoPos + vec2(3.5, 3.5)) * 0.026 + vec2(11.0, 27.0)) * 0.65
                         + vnoise((isoPos + vec2(3.5, 3.5)) * 0.058) * 0.35;
    float cloverMask = smoothstep(0.56, 0.73, clover);
    float cloverRim = clamp((clover - cloverNeighbor) * 2.2, -0.12, 0.22) * cloverMask;
    vec3 cloverHue = col * vec3(0.86, 1.05, 0.84) + vec3(0.02, 0.05, 0.01) + cloverRim * vec3(0.24, 0.28, 0.05);
    col = mix(col, cloverHue, cloverMask * 0.50);

    // 3. Velvety Gouache Directional Brushstroke Micro-Fiber (replaces flat plastic fill up close)
    float brushBroad = vnoise(vec2(vWorldPos.x * 0.19, vWorldPos.y * 0.46));
    float brushFine = vnoise(vec2(vWorldPos.x * 0.46 + 9.2, vWorldPos.y * 1.08));
    float stroke = (brushBroad - 0.5) * 0.07 + (brushFine - 0.5) * 0.04;
    col += stroke * vec3(0.10, 0.12, 0.02);

    // 4. Sculpted 2.5D Rolling Winter Snowdrifts (directional warm-ivory crests vs sky-periwinkle trough shadows!)
    if (uWinterSnow > 0.01) {
      float snowCover = mix(0.96, 1.0, smoothstep(0.12, 0.48, hill));
      vec3 sculptedSnow = evalSculptedWinterSnow(isoPos, brushBroad, uTime);
      col = mix(col, sculptedSnow, snowCover * uWinterSnow * 0.99);
    }
  } else if (terrainKind > 3.5) {
    // 5. Golden Sunlit Cornish Beach Sand (gentle rolling dunes + subtle pearlescent shell sparkle)
    float dune = fbm3(isoPos * 0.0085 + vec2(7.2, 19.4));
    float ripple = vnoise(vec2(vWorldPos.x * 0.12, vWorldPos.y * 0.34));
    vec3 warmGold = vec3(0.96, 0.87, 0.65);
    vec3 coolDune = vec3(0.84, 0.72, 0.49);
    col = mix(coolDune, warmGold, smoothstep(0.24, 0.76, dune));
    col += (ripple - 0.5) * vec3(0.05, 0.04, 0.025);
    // Warm sunlit beach keeps a coastal breeze even during Yule (light frost dusting only)
    if (uWinterSnow > 0.01) {
      col = mix(col, vec3(0.92, 0.90, 0.86), uWinterSnow * 0.25);
    }
  } else if (terrainKind > 2.5) {
    float brushBroad = vnoise(vec2(vWorldPos.x * 0.19, vWorldPos.y * 0.46));
    col = evalSculptedWinterSnow(isoPos, brushBroad, uTime);
  } else {
    float macro = vnoise(isoPos * 0.018);
    float detail = vnoise(isoPos * 0.095);
    col = vColor * (0.94 + macro * 0.11 + (detail - 0.5) * 0.05);
  }

  // Sculpted 2.5D Procedural Paths (24 distinct styles: 1..4 classic + 5..24 varied collection) — 100% Seamless!
  int rawPath = int(vMeta.x + 0.5);
  int basePathKind = rawPath & 31;
  int curbMask = rawPath >> 5;
  vec3 pathEmissive = vec3(0.0);
  if (basePathKind > 0) {
    // u in [-1..1] along rx, v in [-1..1] along ry; fade ONLY on outer curb edges where neighbor is non-path!
    float u = vLocal.x + vLocal.y;
    float v = vLocal.y - vLocal.x;
    float curbDist = 2.0;
    if ((curbMask & 1) != 0) curbDist = min(curbDist, 1.0 + v); // ry - 1 grass bank
    if ((curbMask & 4) != 0) curbDist = min(curbDist, 1.0 - v); // ry + 1 grass bank
    if ((curbMask & 8) != 0) curbDist = min(curbDist, 1.0 + u); // rx - 1 grass bank
    if ((curbMask & 2) != 0) curbDist = min(curbDist, 1.0 - u); // rx + 1 grass bank

    bool crispBorder = (basePathKind == 4 || basePathKind == 10 || basePathKind == 11 || basePathKind == 12
                     || basePathKind == 15 || basePathKind == 18 || basePathKind == 23 || basePathKind == 24);
    float edgeWave = (vnoise(isoPos * 0.15) - 0.5) * (crispBorder ? 0.065 : 0.18);
    float warpedCurb = curbDist + edgeWave;
    float earthVerge = smoothstep(0.02, 0.34, warpedCurb);
    float roadMask = smoothstep(0.12, 0.38, warpedCurb);

    // Continuous isometric grid-axis coordinates (1.0 = 1 tile along rx/ry) + organic Voronoi UVs
    vec2 gridUv = vec2(
      vWorldPos.x / ${TILE_W.toFixed(1)} + vWorldPos.y / ${TILE_H.toFixed(1)},
      vWorldPos.y / ${TILE_H.toFixed(1)} - vWorldPos.x / ${TILE_W.toFixed(1)}
    );
    vec2 cellUv = vec2(vWorldPos.x * 0.125, vWorldPos.y * 0.235);

    vec3 roadCol = vec3(0.70, 0.60, 0.45);
    vec3 vergeCol = vec3(0.50, 0.40, 0.26);
    float stoneMask = 1.0;
    float mossAllowed = 1.0;
    float wetBoost = 1.0;
    vec3 pathGlow = vec3(0.0);

    if (basePathKind <= 3) {
      // 1=cobble, 2=wood_pier, 3=snow_brick — preserved faithfully!
      vec4 vor = evalVoronoiRoad(cellUv, 0.72);
      stoneMask = smoothstep(0.055, 0.14, vor.x);
      vec3 mortarCol = vec3(0.28, 0.21, 0.14);
      vec3 baseStone = basePathKind == 1
        ? mix(vec3(0.62, 0.49, 0.34), vec3(0.79, 0.65, 0.47), vor.y)
        : basePathKind == 2
          ? mix(vec3(0.52, 0.36, 0.20), vec3(0.66, 0.47, 0.28), vor.y)
          : mix(vec3(0.72, 0.69, 0.63), vec3(0.85, 0.82, 0.76), vor.y);
      roadCol = mix(mortarCol, baseStone * vor.z, stoneMask);
    } else if (basePathKind == 4) {
      // 4=queue_gold: crimson velvet queue lane with woven gold trim
      float weave = vnoise(gridUv * 12.0) * 0.08 + vnoise(isoPos * 0.35) * 0.05;
      roadCol = vec3(0.64, 0.12, 0.15) + vec3(0.14, 0.05, 0.04) * weave;
      float goldBand = smoothstep(0.54, 0.46, warpedCurb) * smoothstep(0.32, 0.40, warpedCurb);
      roadCol = mix(roadCol, vec3(0.98, 0.80, 0.24), goldBand * 0.92);
      vergeCol = vec3(0.56, 0.40, 0.14);
      mossAllowed = 0.0;
      wetBoost = 0.55;
    } else if (basePathKind == 5) {
      // 5=terracotta_brick: warm Mediterranean interlocking basketweave kiln-fired brick
      vec4 bw = evalBasketweaveRoad(gridUv, 2.25, 0.085);
      stoneMask = bw.x;
      float clayGrain = (vnoise(isoPos * 0.32) - 0.5) * 0.08;
      vec3 brickCol = mix(vec3(0.72, 0.30, 0.18), vec3(0.90, 0.49, 0.30), bw.y) + vec3(clayGrain);
      vec3 limeMortar = vec3(0.84, 0.76, 0.63);
      roadCol = mix(limeMortar, brickCol * bw.z, stoneMask);
      vergeCol = vec3(0.64, 0.43, 0.28);
    } else if (basePathKind == 6) {
      // 6=sakura_flagstone: pale rose-quartz flagstones with scattered cherry-blossom petals
      vec4 vor = evalVoronoiRoad(cellUv * 0.82, 0.68);
      stoneMask = smoothstep(0.05, 0.13, vor.x);
      vec3 flagCol = mix(vec3(0.83, 0.76, 0.79), vec3(0.95, 0.89, 0.92), vor.y);
      roadCol = mix(vec3(0.56, 0.47, 0.51), flagCol * vor.z, stoneMask);
      // Scatter delicate two-lobe sakura petals across stones & seams
      vec2 pUv = isoPos * 0.23;
      vec2 pCell = floor(pUv);
      vec2 pF = fract(pUv) - vec2(hash(pCell + vec2(3.0, 9.0)), hash(pCell + vec2(17.0, 5.0))) * 0.60 - 0.20;
      float pChance = step(0.62, hash(pCell + vec2(41.0, 29.0)));
      float petalD = min(length(pF * vec2(1.0, 1.55)), length((pF - vec2(0.11, -0.05)) * vec2(1.4, 1.0)));
      float petalMask = smoothstep(0.18, 0.07, petalD) * pChance;
      vec3 petalCol = mix(vec3(1.0, 0.66, 0.79), vec3(1.0, 0.86, 0.92), hash(pCell + vec2(7.0, 61.0)));
      roadCol = mix(roadCol, petalCol, petalMask * 0.92);
      vergeCol = vec3(0.68, 0.58, 0.60);
    } else if (basePathKind == 7) {
      // 7=moss_stepping: big rounded limestone stepping stones bedded in lush velvety clover moss
      vec4 vor = evalVoronoiRoad(cellUv * 0.74, 0.76);
      stoneMask = smoothstep(0.145, 0.265, vor.x);
      float mossTex = fbm3(isoPos * 0.18);
      vec3 mossBed = mix(vec3(0.20, 0.47, 0.16), vec3(0.41, 0.68, 0.24), mossTex);
      vec3 stepStone = mix(vec3(0.66, 0.65, 0.58), vec3(0.84, 0.82, 0.74), vor.y);
      float rimShadow = smoothstep(0.08, 0.16, vor.x) * (1.0 - stoneMask);
      mossBed *= 1.0 - rimShadow * 0.25;
      roadCol = mix(mossBed, stepStone * vor.z, stoneMask);
      vergeCol = vec3(0.32, 0.54, 0.20);
    } else if (basePathKind == 8) {
      // 8=golden_yellow_brick: fairytale sunlit golden yellow-brick road with warm glints
      vec4 br = evalBrickRoad(gridUv, vec2(2.6, 5.0), 0.085, 0.5);
      stoneMask = br.x;
      vec3 goldBrick = mix(vec3(0.88, 0.65, 0.13), vec3(1.0, 0.87, 0.31), br.y);
      float glint = smoothstep(0.88, 0.98, vnoise(isoPos * 0.45 + vec2(uTime * 0.25, 0.0))) * stoneMask;
      goldBrick += vec3(0.16, 0.14, 0.05) * glint;
      roadCol = mix(vec3(0.52, 0.33, 0.10), goldBrick * br.z, stoneMask);
      vergeCol = vec3(0.70, 0.53, 0.20);
    } else if (basePathKind == 9) {
      // 9=blue_slate: architectural Cornish blue-slate rectangular slabs with cleavage striations
      vec4 br = evalBrickRoad(gridUv, vec2(1.95, 3.4), 0.068, 0.5);
      stoneMask = br.x;
      float grain = (vnoise(vec2(isoPos.x * 0.09, isoPos.y * 0.32)) - 0.5) * 0.10;
      vec3 slateCol = mix(vec3(0.29, 0.40, 0.52), vec3(0.49, 0.60, 0.71), br.y) + vec3(grain);
      roadCol = mix(vec3(0.16, 0.21, 0.28), slateCol * br.z, stoneMask);
      vergeCol = vec3(0.35, 0.42, 0.47);
      wetBoost = 1.35;
    } else if (basePathKind == 10) {
      // 10=bamboo_boardwalk: Zen golden-olive bamboo culm slats with dark nodes & rattan bindings
      vec2 bp = vec2(gridUv.x * 1.15, gridUv.y * 5.6);
      float slatRow = floor(bp.y);
      float slatX = bp.x + mod(slatRow, 2.0) * 0.5;
      vec2 slatF = fract(vec2(slatX, bp.y));
      float seamY = smoothstep(0.06, 0.15, min(slatF.y, 1.0 - slatF.y));
      float seamX = smoothstep(0.015, 0.045, min(slatF.x, 1.0 - slatF.x));
      stoneMask = seamY * seamX;
      float cylShade = 0.80 + 0.28 * sin(slatF.y * 3.14159);
      float nodeLine = smoothstep(0.055, 0.012, abs(fract(slatX * 2.0 + 0.25) - 0.5));
      float slatHue = hash(vec2(floor(slatX), slatRow) + vec2(13.0, 47.0));
      vec3 bambooBase = mix(vec3(0.62, 0.66, 0.29), vec3(0.83, 0.80, 0.42), slatHue);
      bambooBase += vec3((vnoise(vec2(slatX * 2.5, bp.y * 12.0)) - 0.5) * 0.06);
      bambooBase = mix(bambooBase, vec3(0.37, 0.35, 0.14), nodeLine * 0.78);
      // Woven dark twine binding near outer curb shoulders
      float twine = smoothstep(0.49, 0.42, warpedCurb) * smoothstep(0.34, 0.40, warpedCurb);
      bambooBase = mix(bambooBase, vec3(0.32, 0.21, 0.11), twine * 0.70);
      roadCol = mix(vec3(0.17, 0.19, 0.08), bambooBase * cylShade, stoneMask);
      vergeCol = vec3(0.43, 0.46, 0.21);
      mossAllowed = 0.45;
    } else if (basePathKind == 11) {
      // 11=marble_checker: polished alternating Carrara ivory & charcoal marble checkerboard with veins
      vec2 mp = gridUv * 2.0;
      vec2 mid = floor(mp);
      vec2 mf = fract(mp);
      float parity = mod(mid.x + mid.y, 2.0);
      float grout = smoothstep(0.032, 0.075, min(min(mf.x, 1.0 - mf.x), min(mf.y, 1.0 - mf.y)));
      stoneMask = grout;
      float veinWave = sin(isoPos.x * 0.10 + isoPos.y * 0.07 + fbm3(isoPos * 0.048) * 5.6);
      float vein = smoothstep(0.68, 0.96, abs(veinWave));
      vec3 lightMarble = mix(vec3(0.94, 0.92, 0.89), vec3(0.76, 0.74, 0.72), vein * 0.55);
      vec3 darkMarble = mix(vec3(0.20, 0.23, 0.29), vec3(0.44, 0.47, 0.53), vein * 0.48);
      float tileBevel = clamp(0.93 + ((0.5 - mf.x) * 0.18 + (0.5 - mf.y) * 0.22), 0.82, 1.10);
      vec3 marbleCol = (parity < 0.5 ? lightMarble : darkMarble) * tileBevel;
      roadCol = mix(vec3(0.55, 0.53, 0.49), marbleCol, stoneMask);
      vergeCol = vec3(0.62, 0.60, 0.56);
      mossAllowed = 0.20;
      wetBoost = 1.45;
    } else if (basePathKind == 12) {
      // 12=sandstone_mosaic: ornamental Sahara sandstone border + terracotta diamond + turquoise inlay
      vec2 sp = gridUv * 1.85;
      vec2 sid = floor(sp);
      vec2 sf = fract(sp);
      vec2 ad = abs(sf - 0.5);
      float grout = smoothstep(0.035, 0.075, 0.5 - max(ad.x, ad.y));
      stoneMask = grout;
      float tileRand = hash(sid + vec2(23.0, 59.0));
      vec3 sandBase = mix(vec3(0.86, 0.72, 0.47), vec3(0.94, 0.82, 0.58), tileRand);
      float outerFrame = smoothstep(0.35, 0.38, max(ad.x, ad.y));
      float innerRing = smoothstep(0.29, 0.25, ad.x + ad.y);
      float jewelCenter = smoothstep(0.15, 0.11, ad.x + ad.y);
      vec3 mosCol = mix(sandBase, vec3(0.73, 0.42, 0.24), outerFrame * 0.88);
      mosCol = mix(mosCol, vec3(0.70, 0.36, 0.20), innerRing * 0.90);
      mosCol = mix(mosCol, vec3(0.17, 0.64, 0.62), jewelCenter * 0.95);
      float bevel = clamp(0.92 + ((0.5 - sf.x) * 0.20 + (0.5 - sf.y) * 0.24), 0.80, 1.12);
      roadCol = mix(vec3(0.47, 0.35, 0.22), mosCol * bevel, stoneMask);
      vergeCol = vec3(0.74, 0.60, 0.38);
      mossAllowed = 0.35;
    } else if (basePathKind == 13) {
      // 13=autumn_leaf_trail: warm cinnamon woodland path blanketed in maple crimson/amber/gold leaves
      float dirtFbm = fbm3(isoPos * 0.045);
      float grain = vnoise(isoPos * 0.28);
      roadCol = mix(vec3(0.51, 0.35, 0.20), vec3(0.68, 0.49, 0.31), dirtFbm) + vec3((grain - 0.5) * 0.05);
      // Embedded trail stepping-pebble hints
      float trackWear = smoothstep(0.38, 0.68, vnoise(isoPos * 0.11 + vec2(9.1, 4.2)));
      roadCol = mix(roadCol, vec3(0.74, 0.58, 0.38), trackWear * 0.22);
      // Layer 1 & 2 scattered autumn leaves (crimson, pumpkin orange, harvest gold)
      vec2 lUv1 = isoPos * 0.165;
      vec2 lC1 = floor(lUv1);
      vec2 lF1 = fract(lUv1) - vec2(hash(lC1 + vec2(11.0, 2.0)), hash(lC1 + vec2(5.0, 23.0))) * 0.58 - 0.21;
      float lHit1 = smoothstep(0.24, 0.10, length(lF1 * vec2(1.0, 1.35))) * step(0.38, hash(lC1 + vec2(37.0, 17.0)));
      float lHue1 = hash(lC1 + vec2(83.0, 19.0));
      vec3 leafCol1 = lHue1 < 0.34
        ? vec3(0.84, 0.22, 0.12)
        : lHue1 < 0.68 ? vec3(0.95, 0.51, 0.13) : vec3(0.96, 0.77, 0.19);
      roadCol = mix(roadCol, leafCol1, lHit1 * 0.90);
      vec2 lUv2 = isoPos * 0.27 + vec2(7.3, 13.7);
      vec2 lC2 = floor(lUv2);
      vec2 lF2 = fract(lUv2) - vec2(hash(lC2 + vec2(19.0, 7.0)), hash(lC2 + vec2(3.0, 41.0))) * 0.56 - 0.22;
      float lHit2 = smoothstep(0.22, 0.09, length(lF2 * vec2(1.3, 1.0))) * step(0.46, hash(lC2 + vec2(61.0, 11.0)));
      float lHue2 = hash(lC2 + vec2(29.0, 71.0));
      vec3 leafCol2 = lHue2 < 0.5 ? vec3(0.90, 0.34, 0.12) : vec3(0.97, 0.72, 0.18);
      roadCol = mix(roadCol, leafCol2, lHit2 * 0.85);
      vergeCol = vec3(0.46, 0.31, 0.17);
      wetBoost = 0.65;
    } else if (basePathKind == 14) {
      // 14=river_pebble: dense plump multi-toned wet stream pebbles in river sand
      vec4 vor = evalVoronoiRoad(cellUv * 1.75, 0.74);
      stoneMask = smoothstep(0.065, 0.17, vor.x);
      vec3 pebCol = vor.y < 0.25
        ? vec3(0.84, 0.80, 0.72)
        : vor.y < 0.50
          ? vec3(0.51, 0.61, 0.54)
          : vor.y < 0.75
            ? vec3(0.77, 0.61, 0.44)
            : vec3(0.47, 0.56, 0.65);
      float dome = clamp(0.82 + smoothstep(0.42, 0.04, vor.w) * 0.32, 0.78, 1.18);
      roadCol = mix(vec3(0.25, 0.24, 0.21), pebCol * dome * (0.86 + vor.z * 0.14), stoneMask);
      vergeCol = vec3(0.44, 0.42, 0.36);
      wetBoost = 1.45;
    } else if (basePathKind == 15) {
      // 15=red_carpet_royal: imperial scarlet velvet runner + damask center weave + double gold brocade borders
      float pile = (vnoise(isoPos * 0.42) - 0.5) * 0.06;
      vec2 df = abs(fract(gridUv * 2.5) - 0.5);
      float damask = smoothstep(0.26, 0.22, df.x + df.y) - smoothstep(0.18, 0.14, df.x + df.y);
      vec3 crimson = vec3(0.72, 0.09, 0.15) + vec3(pile) + vec3(0.14, 0.04, 0.03) * max(0.0, damask);
      float outerGold = smoothstep(0.54, 0.47, warpedCurb) * smoothstep(0.35, 0.41, warpedCurb);
      float innerGold = smoothstep(0.66, 0.61, warpedCurb) * smoothstep(0.57, 0.60, warpedCurb);
      float edgePipe = smoothstep(0.40, 0.34, warpedCurb);
      vec3 goldCol = vec3(0.99, 0.82, 0.26);
      roadCol = mix(crimson, goldCol, clamp(outerGold * 0.94 + innerGold * 0.75, 0.0, 1.0));
      roadCol = mix(roadCol, vec3(0.36, 0.04, 0.08), edgePipe * 0.75);
      vergeCol = vec3(0.48, 0.14, 0.12);
      mossAllowed = 0.0;
      wetBoost = 0.45;
    } else if (basePathKind == 16) {
      // 16=hex_honeycomb: seamless interlocking hexagonal honeycomb golden pavers
      vec4 hx = evalHexRoad(isoPos * 0.072);
      stoneMask = smoothstep(0.032, 0.085, hx.x);
      vec3 hexCol = mix(vec3(0.83, 0.58, 0.19), vec3(0.98, 0.81, 0.36), hx.y);
      hexCol = mix(hexCol, vec3(0.75, 0.46, 0.16), step(0.80, hx.y) * 0.55);
      roadCol = mix(vec3(0.36, 0.23, 0.11), hexCol * hx.z, stoneMask);
      vergeCol = vec3(0.66, 0.49, 0.22);
    } else if (basePathKind == 17) {
      // 17=amethyst_rune: deep violet obsidian flagstones inlaid with pulsing arcane lavender runes
      vec2 rp = gridUv * 1.45;
      vec2 rid = floor(rp);
      vec2 rf = fract(rp);
      float grout = smoothstep(0.035, 0.08, min(min(rf.x, 1.0 - rf.x), min(rf.y, 1.0 - rf.y)));
      stoneMask = grout;
      float rHue = hash(rid + vec2(43.0, 19.0));
      vec3 obsStone = mix(vec3(0.21, 0.15, 0.33), vec3(0.34, 0.23, 0.49), rHue);
      float bevel = clamp(0.90 + ((0.5 - rf.x) * 0.24 + (0.5 - rf.y) * 0.30), 0.76, 1.14);
      roadCol = mix(vec3(0.10, 0.07, 0.17), obsStone * bevel, stoneMask);
      vec2 rc = rf - 0.5;
      float ring = smoothstep(0.042, 0.012, abs(length(rc) - 0.26));
      float diamond = smoothstep(0.036, 0.010, abs(abs(rc.x) + abs(rc.y) - 0.22));
      float dotC = smoothstep(0.075, 0.03, length(rc));
      float hasRune = step(0.32, hash(rid + vec2(77.0, 31.0)));
      float pulse = 0.72 + 0.28 * sin(uTime * 2.1 + rHue * 6.283);
      float runeMask = clamp((ring + diamond * 0.8 + dotC) * hasRune * stoneMask, 0.0, 1.0);
      vec3 runeCol = mix(vec3(0.82, 0.48, 1.0), vec3(0.98, 0.84, 1.0), dotC);
      roadCol = mix(roadCol, runeCol, runeMask * 0.90);
      pathGlow = runeCol * (runeMask * 0.34 * pulse);
      vergeCol = vec3(0.24, 0.18, 0.35);
      mossAllowed = 0.15;
    } else if (basePathKind == 18) {
      // 18=pastel_candy: glossy Honeydukes macaron sugar-wafer tiles with vanilla icing & sprinkles
      vec2 cp = gridUv * 2.25;
      vec2 cid = floor(cp);
      vec2 cf = fract(cp);
      vec2 dEdge = abs(cf - 0.5);
      // Rounded-corner wafer tile SDF
      float rDist = length(max(dEdge - vec2(0.31), vec2(0.0))) - 0.11;
      stoneMask = smoothstep(0.03, -0.02, rDist);
      float idx = mod(cid.x + cid.y * 2.0, 4.0);
      vec3 candyCol = idx < 0.5
        ? vec3(0.98, 0.69, 0.81)
        : idx < 1.5
          ? vec3(0.64, 0.93, 0.81)
          : idx < 2.5
            ? vec3(0.99, 0.91, 0.60)
            : vec3(0.69, 0.86, 0.99);
      float glaze = smoothstep(0.24, 0.04, length(cf - vec2(0.33, 0.31))) * 0.18;
      candyCol = min(vec3(1.0), candyCol * (0.94 + (0.5 - cf.y) * 0.14) + vec3(glaze));
      roadCol = mix(vec3(0.98, 0.95, 0.90), candyCol, stoneMask);
      // Tiny rainbow sprinkles
      vec2 sUv = isoPos * 0.34;
      vec2 sC = floor(sUv);
      vec2 sF = fract(sUv) - 0.5;
      float sHit = smoothstep(0.16, 0.06, length(sF * vec2(1.0, 1.8))) * step(0.80, hash(sC + vec2(11.0, 39.0)));
      float sH = hash(sC + vec2(53.0, 7.0));
      vec3 sprCol = sH < 0.34 ? vec3(0.98, 0.40, 0.58) : sH < 0.67 ? vec3(0.30, 0.82, 0.72) : vec3(1.0, 0.78, 0.24);
      roadCol = mix(roadCol, sprCol, sHit * stoneMask * 0.90);
      vergeCol = vec3(0.94, 0.86, 0.84);
      mossAllowed = 0.0;
    } else if (basePathKind == 19) {
      // 19=basalt_ember: cracked dark volcanic basalt plates with glowing molten ember crevices
      vec4 vor = evalVoronoiRoad(cellUv * 1.05, 0.78);
      stoneMask = smoothstep(0.065, 0.155, vor.x);
      float rockTex = (vnoise(isoPos * 0.36) - 0.5) * 0.06;
      vec3 basalt = mix(vec3(0.16, 0.15, 0.18), vec3(0.26, 0.23, 0.27), vor.y) + vec3(rockTex);
      float lavaCrack = smoothstep(0.14, 0.015, vor.x);
      float lavaCore = smoothstep(0.055, 0.005, vor.x);
      float pulse = 0.76 + 0.24 * sin(uTime * 2.6 + vor.y * 6.283 + isoPos.x * 0.02);
      vec3 emberCol = mix(vec3(0.98, 0.28, 0.04), vec3(1.0, 0.80, 0.22), lavaCore);
      roadCol = mix(emberCol, basalt * vor.z, stoneMask);
      roadCol += emberCol * lavaCrack * (1.0 - stoneMask) * 0.35;
      pathGlow = emberCol * (lavaCrack * 0.42 * pulse);
      vergeCol = vec3(0.22, 0.18, 0.19);
      mossAllowed = 0.0;
    } else if (basePathKind == 20) {
      // 20=beach_shell_sand: sunlit wind-rippled ivory coastal sand dotted with pastel sea shells
      float dune = fbm3(isoPos * 0.045 + vec2(5.1, 14.2));
      float ripple = 0.5 + 0.5 * sin(isoPos.x * 0.20 + isoPos.y * 0.09 + dune * 3.8);
      roadCol = mix(vec3(0.89, 0.80, 0.60), vec3(0.99, 0.94, 0.79), dune * 0.68 + ripple * 0.32);
      vec2 shUv = isoPos * 0.21;
      vec2 shC = floor(shUv);
      vec2 shF = fract(shUv) - vec2(hash(shC + vec2(4.0, 17.0)), hash(shC + vec2(29.0, 8.0))) * 0.58 - 0.21;
      float shHit = smoothstep(0.20, 0.08, length(shF * vec2(1.0, 1.3))) * step(0.68, hash(shC + vec2(71.0, 13.0)));
      float shHue = hash(shC + vec2(19.0, 57.0));
      vec3 shCol = shHue < 0.34 ? vec3(0.99, 0.68, 0.63) : shHue < 0.67 ? vec3(0.99, 0.97, 0.92) : vec3(0.66, 0.86, 0.89);
      roadCol = mix(roadCol, shCol, shHit * 0.92);
      vergeCol = vec3(0.91, 0.83, 0.64);
      mossAllowed = 0.0;
      wetBoost = 0.65;
    } else if (basePathKind == 21) {
      // 21=lavender_cobble: Provence lilac-cream limestone cobblestones with fragrant purple lavender sprigs
      vec4 vor = evalVoronoiRoad(cellUv * 1.15, 0.72);
      stoneMask = smoothstep(0.055, 0.145, vor.x);
      vec3 provStone = mix(vec3(0.76, 0.70, 0.83), vec3(0.90, 0.85, 0.93), vor.y);
      roadCol = mix(vec3(0.45, 0.36, 0.56), provStone * vor.z, stoneMask);
      float lavTuft = smoothstep(0.46, 0.76, vnoise(isoPos * 0.26 + vec2(12.3, 4.7)))
                    * (1.0 - stoneMask * 0.78);
      vec3 lavFlower = mix(vec3(0.55, 0.30, 0.86), vec3(0.76, 0.58, 0.98), vnoise(isoPos * 0.55));
      roadCol = mix(roadCol, lavFlower, lavTuft * 0.86);
      vergeCol = vec3(0.55, 0.45, 0.62);
    } else if (basePathKind == 22) {
      // 22=timber_log_slices: round cedar tree-trunk stepping slices with concentric growth rings & bark in mulch
      vec4 vor = evalVoronoiRoad(cellUv * 0.88, 0.64);
      float r = vor.w;
      float woodMask = smoothstep(0.32, 0.27, r);
      float barkMask = smoothstep(0.39, 0.34, r) * (1.0 - woodMask);
      stoneMask = smoothstep(0.39, 0.32, r);
      float mulchTex = fbm3(isoPos * 0.22);
      vec3 mulchCol = mix(vec3(0.28, 0.21, 0.13), vec3(0.36, 0.44, 0.19), smoothstep(0.52, 0.78, mulchTex) * (1.0 - uWinterSnow));
      float rings = 0.5 + 0.5 * sin(r * 54.0 + vor.y * 6.28);
      vec3 cutWood = mix(vec3(0.62, 0.42, 0.22), vec3(0.89, 0.72, 0.47), smoothstep(0.22, 0.78, rings));
      cutWood = mix(cutWood, vec3(0.54, 0.35, 0.18), smoothstep(0.10, 0.0, r) * 0.45);
      vec3 barkCol = vec3(0.31, 0.19, 0.10) * vor.z;
      roadCol = mix(mulchCol, barkCol, barkMask);
      roadCol = mix(roadCol, cutWood * vor.z, woodMask);
      vergeCol = vec3(0.38, 0.30, 0.18);
    } else if (basePathKind == 23) {
      // 23=crystal_ice_tile: translucent faceted glacial crystal tiles with frost edges & diamond sparkles
      vec2 ip = gridUv * 2.1;
      vec2 iid = floor(ip);
      vec2 ifrac = fract(ip);
      float grout = smoothstep(0.032, 0.075, min(min(ifrac.x, 1.0 - ifrac.x), min(ifrac.y, 1.0 - ifrac.y)));
      stoneMask = grout;
      float iHue = hash(iid + vec2(17.0, 89.0));
      float diagFacet = smoothstep(-0.08, 0.12, (ifrac.x - 0.5) * 0.75 + (ifrac.y - 0.5) * 0.90 + (iHue - 0.5) * 0.30);
      vec3 iceCol = mix(vec3(0.56, 0.86, 0.99), vec3(0.87, 0.97, 1.0), diagFacet * 0.75 + iHue * 0.25);
      float rimFrost = smoothstep(0.24, 0.06, min(min(ifrac.x, 1.0 - ifrac.x), min(ifrac.y, 1.0 - ifrac.y)));
      iceCol = mix(iceCol, vec3(0.97, 0.99, 1.0), rimFrost * 0.52);
      roadCol = mix(vec3(0.28, 0.58, 0.84), iceCol, stoneMask);
      float tw = 0.5 + 0.5 * sin(uTime * 2.4 + iHue * 31.0);
      float sparkle = smoothstep(0.13, 0.02, length(ifrac - vec2(0.32 + iHue * 0.34, 0.30 + (1.0 - iHue) * 0.34)))
                    * smoothstep(0.55, 0.98, tw) * stoneMask;
      roadCol += vec3(0.28, 0.34, 0.40) * sparkle;
      pathGlow = vec3(0.45, 0.82, 1.0) * (sparkle * 0.42 + rimFrost * stoneMask * 0.06);
      vergeCol = vec3(0.78, 0.92, 0.99);
      mossAllowed = 0.0;
      wetBoost = 1.5;
    } else {
      // 24=emerald_garden_tile: botanical carved stone courtyard frame + glazed jade-emerald tile + gold clover heart
      vec2 ep = gridUv * 1.9;
      vec2 eid = floor(ep);
      vec2 ef = fract(ep);
      vec2 ad = abs(ef - 0.5);
      float grout = smoothstep(0.036, 0.080, 0.5 - max(ad.x, ad.y));
      stoneMask = grout;
      float eHue = hash(eid + vec2(61.0, 29.0));
      vec3 jadeInner = mix(vec3(0.19, 0.57, 0.38), vec3(0.35, 0.75, 0.50), eHue);
      vec3 creamFrame = vec3(0.77, 0.87, 0.73);
      float frameMask = smoothstep(0.31, 0.35, max(ad.x, ad.y));
      float cloverHeart = smoothstep(0.17, 0.12, ad.x + ad.y);
      vec3 gardenCol = mix(jadeInner, creamFrame, frameMask * 0.90);
      gardenCol = mix(gardenCol, vec3(0.87, 0.79, 0.40), cloverHeart * 0.88);
      float bevel = clamp(0.92 + ((0.5 - ef.x) * 0.22 + (0.5 - ef.y) * 0.26), 0.78, 1.14);
      roadCol = mix(vec3(0.13, 0.34, 0.20), gardenCol * bevel, stoneMask);
      vergeCol = vec3(0.34, 0.56, 0.30);
    }

    // Pillar 4: Painterly moss/clover creeping into outer stone/brick road edges (spring/summer)
    // + glistening rain-wet sheen & dark damp mortar seams during rain!
    if (mossAllowed > 0.01) {
      float edgeMoss = smoothstep(0.55, 0.20, warpedCurb)
                     * smoothstep(0.42, 0.72, vnoise(isoPos * 0.24 + vec2(17.1, 8.3)))
                     * (1.0 - stoneMask * 0.65)
                     * (1.0 - uWinterSnow)
                     * mossAllowed;
      roadCol = mix(roadCol, vec3(0.32, 0.50, 0.22), edgeMoss * 0.68);
    }
    if (uRainWetness > 0.01) {
      float puddleNoise = vnoise(isoPos * 0.065 + vec2(3.1, 14.7));
      float puddleMask = smoothstep(0.56, 0.78, puddleNoise) * stoneMask;
      float wetSheen = (0.14 + puddleMask * 0.26) * uRainWetness * wetBoost;
      roadCol *= mix(1.0, 0.78 + stoneMask * 0.12, uRainWetness * 0.85);
      roadCol = mix(roadCol, vec3(0.56, 0.70, 0.86), clamp(wetSheen, 0.0, 0.62));
    }

    vec3 finalVerge = mix(vergeCol, vec3(0.88, 0.93, 0.99), uWinterSnow * 0.92);
    col = mix(col, mix(col * 0.90, finalVerge, 0.58), earthVerge * (1.0 - roadMask) * 0.80);
    col = mix(col, roadCol, roadMask * 0.98);
    pathEmissive = pathGlow * roadMask;
  } else if (terrainKind > 1.5 && terrainKind < 2.5) {
    // Subtle plaza slab bevel ONLY on stone terrain — NEVER draw diamond grid seams on grass/snow!
    float edge = smoothstep(0.88, 1.0, manhattan);
    col *= 1.0 - edge * 0.045;
  }

  // Subtle sunlit elevation contour shading so terraced hills feel sculpted and alive
  float elevVal = vMeta.y >= 9.5 ? (vMeta.y - 10.0) : vMeta.y;
  if (elevVal > 0.05 && terrainKind < 2.5) {
    float slopeShade = clamp(-vLocal.x * 0.35 - vLocal.y * 0.45, -0.4, 0.5);
    float contourLift = clamp(elevVal * 0.045, 0.0, 0.14) + slopeShade * 0.036;
    col *= 1.0 + contourLift * (1.0 - uWinterSnow * 0.65);
  }

  // Multi-octave soft dappled cumulus shadow bands (0.09-0.13 daylight/cloudy, 0 at night or winter snow)
  if (uCloudShadowStrength > 0.005) {
    vec2 cloudUv = isoPos * 0.0018 + vec2(uTime * 0.026, -uTime * 0.015);
    float c1 = vnoise(cloudUv);
    float c2 = vnoise(cloudUv * 2.15 + vec2(17.4, -9.2) + vec2(uTime * 0.012, uTime * 0.006));
    float c3 = vnoise(cloudUv * 4.30 + vec2(-11.8, 23.1));
    float cumulus = c1 * 0.58 + c2 * 0.28 + c3 * 0.14;
    float dapple = smoothstep(0.46, 0.78, cumulus);
    float shadowAmt = dapple * uCloudShadowStrength * (1.0 - uWinterSnow);
    col = mix(col, col * vec3(0.84, 0.90, 0.98), shadowAmt);
    col *= 1.0 + (1.0 - dapple) * (uCloudShadowStrength * 0.22) * (1.0 - uWinterSnow);
  }

  // Apply time-of-day ambient & soft-compressed dynamic 2.5D ground light spill (prevents multi-lamp blowout on snow!)
  vec3 lit = col * uAmbientTint + pathEmissive;
  vec3 pointSum = vec3(0.0);
  for (int i = 0; i < 16; i++) {
    if (i >= uLightCount) break;
    vec4 lp = uLightPosRad[i];
    vec4 lc = uLightColInt[i];
    vec2 d = (vWorldPos - lp.xy) * vec2(1.0, 1.65); // Isometric ground ellipse correction
    float dist = length(d);
    float att = pow(clamp(1.0 - dist / lp.w, 0.0, 1.0), 2.15);
    pointSum += lc.rgb * (att * lc.w * 0.52);
  }
  pointSum = pointSum / (vec3(1.0) + pointSum * 1.15);
  lit += col * pointSum * 0.55 + pointSum * 0.08;

  // Bright pastel frost glaze over locked outer zones (never dark!)
  if (vMeta.y >= 9.5) {
    lit = mix(lit, uAmbientTint * vec3(0.94, 0.97, 1.0), 0.14);
  }

  fragColor = vec4(lit, 1.0);
}
`;

export interface WaterReflectionUniforms {
  skyZenith: [number, number, number];
  skyHorizon: [number, number, number];
  cloudReflect: [number, number, number];
  sunDir: [number, number, number];
  rainAmount: number;
  frostSheen: number;
  glintStrength: number;
  motionScale: number;
}

export function createWaterReflectionUniforms(): WaterReflectionUniforms {
  return {
    skyZenith: [0.30, 0.64, 0.95],
    skyHorizon: [0.62, 0.86, 0.99],
    cloudReflect: [0.98, 0.99, 0.97],
    sunDir: [-0.42, -0.52, 0.74],
    rainAmount: 0,
    frostSheen: 0,
    glintStrength: 1.05,
    motionScale: 1,
  };
}

/**
 * Pure deterministic Ottery River reflection & specular shimmer uniform solver.
 * Tuned for warm golden dawn/dusk, sunlit cerulean day, moonlit silver-indigo night,
 * rippled rain/storm reflection, gentle frost sheen in snow, and reduced-motion compliance.
 */
export function computeWaterReflectionUniforms(
  period: 'dawn' | 'day' | 'dusk' | 'night',
  weatherKind: WeatherKind,
  seasonId: SeasonId,
  reducedMotion: boolean,
  out: WaterReflectionUniforms = createWaterReflectionUniforms()
): WaterReflectionUniforms {
  let zr = 0.30;
  let zg = 0.64;
  let zb = 0.95;
  let hr = 0.62;
  let hg = 0.86;
  let hb = 0.99;
  let cr = 0.98;
  let cg = 0.99;
  let cb = 0.97;
  let sx = -0.42;
  let sy = -0.52;
  let sz = 0.74;
  let glint = 1.05;

  if (period === 'dawn') {
    zr = 0.38;
    zg = 0.60;
    zb = 0.88;
    hr = 0.98;
    hg = 0.78;
    hb = 0.58;
    cr = 1.0;
    cg = 0.92;
    cb = 0.80;
    sx = 0.66;
    sy = -0.38;
    sz = 0.65;
    glint = 1.24;
  } else if (period === 'dusk') {
    zr = 0.32;
    zg = 0.34;
    zb = 0.66;
    hr = 0.96;
    hg = 0.64;
    hb = 0.44;
    cr = 1.0;
    cg = 0.78;
    cb = 0.60;
    sx = -0.72;
    sy = -0.35;
    sz = 0.60;
    glint = 1.32;
  } else if (period === 'night') {
    zr = 0.10;
    zg = 0.18;
    zb = 0.38;
    hr = 0.26;
    hg = 0.44;
    hb = 0.70;
    cr = 0.46;
    cg = 0.60;
    cb = 0.84;
    sx = 0.36;
    sy = -0.52;
    sz = 0.77;
    glint = 1.55;
  }

  const isRain = weatherKind === 'rain' || weatherKind === 'storm';
  const isSnow = weatherKind === 'snow';
  const isWinterFrost = isSnow || (seasonId === 'winter' && !isRain);
  const rainAmount = weatherKind === 'storm' ? 1.0 : weatherKind === 'rain' ? 0.78 : 0.0;
  const frostSheen = isSnow ? 0.90 : isWinterFrost ? 0.62 : 0.0;

  if (isRain) {
    const slateMix = weatherKind === 'storm' ? 0.52 : 0.42;
    zr = zr * (1 - slateMix) + 0.34 * slateMix;
    zg = zg * (1 - slateMix) + 0.44 * slateMix;
    zb = zb * (1 - slateMix) + 0.56 * slateMix;
    hr = hr * (1 - slateMix) + 0.54 * slateMix;
    hg = hg * (1 - slateMix) + 0.64 * slateMix;
    hb = hb * (1 - slateMix) + 0.74 * slateMix;
    cr = cr * (1 - slateMix) + 0.52 * slateMix;
    cg = cg * (1 - slateMix) + 0.59 * slateMix;
    cb = cb * (1 - slateMix) + 0.68 * slateMix;
    glint *= weatherKind === 'storm' ? 0.34 : 0.44;
  } else if (isWinterFrost) {
    zr = zr * 0.86 + 0.42 * 0.14;
    zg = zg * 0.86 + 0.70 * 0.14;
    zb = zb * 0.86 + 0.96 * 0.14;
    hr = hr * 0.82 + 0.82 * 0.18;
    hg = hg * 0.82 + 0.92 * 0.18;
    hb = hb * 0.82 + 1.0 * 0.18;
    glint *= 0.94;
  } else if (weatherKind === 'cloudy' || weatherKind === 'fog') {
    glint *= 0.68;
  }

  out.skyZenith[0] = zr;
  out.skyZenith[1] = zg;
  out.skyZenith[2] = zb;
  out.skyHorizon[0] = hr;
  out.skyHorizon[1] = hg;
  out.skyHorizon[2] = hb;
  out.cloudReflect[0] = cr;
  out.cloudReflect[1] = cg;
  out.cloudReflect[2] = cb;
  out.sunDir[0] = sx;
  out.sunDir[1] = sy;
  out.sunDir[2] = sz;
  out.rainAmount = rainAmount;
  out.frostSheen = frostSheen;
  out.glintStrength = reducedMotion ? glint * 0.75 : glint;
  out.motionScale = reducedMotion ? 0.0 : 1.0;
  return out;
}

const WATER_VS = `#version 300 es
precision highp float;
layout(location = 0) in vec2 aCorner;
layout(location = 1) in vec2 iWorldPos;
layout(location = 2) in vec4 iWaterMeta; // [shoreMask, depthFactor, unlocked, seed]

uniform vec3 uCamera;
uniform vec2 uViewport;

out vec2 vLocal;
out vec2 vWorldPos;
out vec4 vWaterMeta;
out vec2 vScreenUv;

void main() {
  vec2 offset = vec2(aCorner.x * ${TILE_W * 0.5 * 1.045}, aCorner.y * ${TILE_H * 0.5 * 1.045});
  vec2 wp = iWorldPos + offset;
  vec2 sp = uViewport * 0.5 + (wp - uCamera.xy) * uCamera.z;
  vec2 clip = vec2((sp.x / uViewport.x) * 2.0 - 1.0, 1.0 - (sp.y / uViewport.y) * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  vLocal = aCorner;
  vWorldPos = wp;
  vWaterMeta = iWaterMeta;
  vScreenUv = clamp(sp / max(uViewport, vec2(1.0)), vec2(0.0), vec2(1.0));
}
`;

export const WATER_FS = `#version 300 es
precision highp float;
in vec2 vLocal;
in vec2 vWorldPos;
in vec4 vWaterMeta;
in vec2 vScreenUv;

uniform float uTime;
uniform float uWinterSnow;
uniform vec3 uAmbientTint;
uniform vec3 uSkyZenithColor;
uniform vec3 uSkyReflectColor;
uniform vec3 uCloudReflectColor;
uniform vec3 uSunColor;
uniform vec3 uWaterSunDir;
uniform vec4 uWaterWeatherParams; // (rainAmount, frostSheen, glintStrength, motionScale)
uniform int uInteractorCount;
uniform vec4 uInteractors[16]; // (wx, wy, radius, strength)
uniform int uLightCount;
uniform vec4 uLightPosRad[16];
uniform vec4 uLightColInt[16];

out vec4 fragColor;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float causticPattern(vec2 uv, float t) {
  vec2 p1 = uv * 0.075 + vec2(t * 0.35, t * 0.22);
  vec2 p2 = uv * 0.092 - vec2(t * 0.28, -t * 0.31);
  float w1 = sin(p1.x * 6.283 + sin(p1.y * 6.283));
  float w2 = cos(p2.y * 6.283 + cos(p2.x * 6.283));
  return pow(clamp((w1 * w2) * 0.5 + 0.5, 0.0, 1.0), 3.2);
}

void main() {
  float manhattan = abs(vLocal.x) + abs(vLocal.y);
  if (manhattan > 1.04) discard;

  float rainAmt = uWaterWeatherParams.x;
  float frostSheen = uWaterWeatherParams.y;
  float glintStrength = uWaterWeatherParams.z;
  float motionScale = uWaterWeatherParams.w;
  float animT = uTime * motionScale;

  // Dual-octave flow-mapped water normal
  vec2 flowUv = vec2(vWorldPos.x * 0.038, vWorldPos.y * 0.068);
  float n1 = vnoise(flowUv + vec2(animT * 0.55, animT * 0.85));
  float n2 = vnoise(flowUv * 2.1 - vec2(animT * 0.42, -animT * 0.62));
  vec2 waveGrad = vec2(n1 - n2, (n1 + n2) - 1.0) * (0.55 + rainAmt * 0.18);

  // Lightweight tiled raindrop ripple rings (0 ALU when clear)
  float rainRingGlow = 0.0;
  if (rainAmt > 0.01) {
    vec2 rUv = vWorldPos * 0.095;
    vec2 rCell = floor(rUv);
    vec2 rFrac = fract(rUv) - 0.5;
    float rSeed = hash(rCell);
    float rLife = fract(animT * (0.72 + rSeed * 0.46) + rSeed * 7.3);
    float rDist = length(rFrac * vec2(1.0, 1.45));
    float rRing = smoothstep(0.085, 0.0, abs(rDist - rLife * 0.42)) * (1.0 - rLife);
    waveGrad += normalize(rFrac + vec2(0.001)) * rRing * 0.44 * rainAmt;
    rainRingGlow = rRing * rainAmt;
  }

  // Interactive concentric ripples around cursor & riverside villagers!
  float interactiveRing = 0.0;
  for (int i = 0; i < 16; i++) {
    if (i >= uInteractorCount) break;
    vec4 intr = uInteractors[i];
    float d = length((vWorldPos - intr.xy) * vec2(1.0, 1.7));
    if (d < intr.z * 1.35) {
      float falloff = smoothstep(intr.z * 1.35, 0.0, d);
      float ring = sin(d * 0.36 - animT * 6.8) * falloff * intr.w;
      interactiveRing += ring;
      waveGrad += normalize(vWorldPos - intr.xy + vec2(0.001)) * ring * 0.35;
    }
  }

  float seaMix = smoothstep(1.12, 1.48, vWaterMeta.y);
  float localDepth = mix(clamp(vWaterMeta.y, 0.0, 1.0), clamp((vWaterMeta.y - 1.25) / 0.70, 0.0, 1.0), seaMix);
  vec3 lakeDeep = mix(vec3(0.06, 0.44, 0.64), vec3(0.05, 0.34, 0.56), uWinterSnow);
  vec3 lakeShallow = mix(vec3(0.16, 0.72, 0.80), vec3(0.32, 0.76, 0.92), uWinterSnow);
  vec3 seaDeep = mix(vec3(0.03, 0.28, 0.54), vec3(0.03, 0.22, 0.44), uWinterSnow);
  vec3 seaShallow = mix(vec3(0.10, 0.66, 0.84), vec3(0.22, 0.68, 0.88), uWinterSnow);
  vec3 waterDeep = mix(lakeDeep, seaDeep, seaMix);
  vec3 waterShallow = mix(lakeShallow, seaShallow, seaMix);
  vec3 baseWater = mix(waterShallow, waterDeep, localDepth);

  // Rolling turquoise whitecap surf swells across the Cornish Sea!
  if (seaMix > 0.05) {
    float swell = sin(vWorldPos.y * 0.055 - animT * 2.1 + vnoise(vWorldPos * 0.025) * 4.5);
    float whitecap = smoothstep(0.76, 0.96, swell) * (0.45 + 0.55 * vnoise(vWorldPos * 0.14 + vec2(animT * 0.4, 0.0)));
    baseWater = mix(baseWater, vec3(0.86, 0.97, 1.0), whitecap * seaMix * 0.36);
  }

  // Refractive sunlit caustics dancing on shallow pebbles & coastal sandbars
  float caus = causticPattern(vWorldPos + waveGrad * 22.0, animT);
  baseWater += uSunColor * caus * (1.25 - localDepth * 0.55) * (0.42 * (1.0 - rainAmt * 0.55));

  // Procedural sky-gradient + drifting cloud reflection sheared along Ottery River ripples (1 vnoise + 1 sin!)
  vec3 normal = normalize(vec3(waveGrad.x, waveGrad.y, 1.0));
  float skyGradT = clamp(vScreenUv.y * 0.78 + 0.14 + waveGrad.y * 0.16, 0.0, 1.0);
  vec3 reflectedSky = mix(uSkyZenithColor, uSkyReflectColor, skyGradT);
  vec2 cloudReflUv = vec2(vWorldPos.x * 0.0052 + animT * 0.052, vWorldPos.y * 0.0092 - animT * 0.020) + waveGrad * 0.24;
  float cBase = vnoise(cloudReflUv);
  float cPuff = 0.5 + 0.5 * sin(cloudReflUv.x * 5.2 + cBase * 3.6 - cloudReflUv.y * 3.1);
  float cloudRefl = smoothstep(0.50, 0.80, cBase * 0.68 + cPuff * 0.32);
  float cloudBlend = cloudRefl * mix(0.36, 0.22, rainAmt) * (1.0 - frostSheen * 0.32);
  reflectedSky = mix(reflectedSky, uCloudReflectColor, cloudBlend);
  reflectedSky += vec3(0.16, 0.20, 0.28) * rainRingGlow;

  // Depth & grazing Fresnel sky reflection + Sun/Moon glint ripple sparkle
  float fresnel = clamp(0.16 + vWaterMeta.y * 0.16 + (1.0 - normal.z) * 0.44 + frostSheen * 0.06, 0.14, 0.48);
  vec3 col = mix(baseWater * uAmbientTint, reflectedSky, fresnel);

  vec3 sunDir = normalize(uWaterSunDir);
  vec3 halfVec = normalize(sunDir + vec3(0.0, 0.18, 0.984));
  float nDotH = max(dot(normal, halfVec), 0.0);
  float specBroad = pow(nDotH, 18.0) * 0.48;
  float glintTwinkle = mix(
    0.72,
    0.55 + 0.45 * sin(vWorldPos.x * 0.16 + vWorldPos.y * 0.24 + animT * 3.6 + n1 * 6.283),
    motionScale
  );
  float specPinpoint = pow(nDotH, 52.0) * (0.85 + 0.95 * glintTwinkle);
  col += uSunColor * (specBroad + specPinpoint) * glintStrength;
  col += vec3(0.75, 0.96, 1.0) * max(0.0, interactiveRing) * 0.28;

  // Gentle crystalline frost sheen across winter/snowy River Ottery
  if (frostSheen > 0.01) {
    float frostMask = smoothstep(0.42, 0.84, n1 * 0.6 + n2 * 0.4) * (0.24 + 0.36 * (1.0 - normal.z));
    vec3 frostCol = vec3(0.84, 0.94, 1.0) * max(uAmbientTint, vec3(0.55));
    col = mix(col, frostCol, frostMask * frostSheen * 0.40);
  }

  // Subtle crystalline glacier ice floes drifting along River Ottery in Winter Christmas mode!
  if (uWinterSnow > 0.01) {
    vec2 floeUv = vec2(vWorldPos.x * 0.052, vWorldPos.y * 0.088 + animT * 0.05);
    float floeField = vnoise(floeUv) * 0.72 + vnoise(floeUv * 2.4 + vec2(7.3, 19.1)) * 0.28;
    float floeRim = smoothstep(0.74, 0.78, floeField);
    float floeCore = smoothstep(0.78, 0.84, floeField);
    vec3 iceRimCol = vec3(0.56, 0.86, 0.99) * max(uAmbientTint, vec3(0.45));
    vec3 iceTopCol = vec3(0.95, 0.985, 1.0) * max(uAmbientTint, vec3(0.52));
    col = mix(col, iceRimCol, floeRim * uWinterSnow * 0.85);
    col = mix(col, iceTopCol, floeCore * uWinterSnow * 0.92);
  }

  // Organic SDF shoreline foam / crystalline snowy frost shelf where water meets riverbanks
  int mask = int(vWaterMeta.x + 0.5);
  if (mask > 0) {
    // vLocal.x = drx - dry, vLocal.y = drx + dry  =>  u = 2*drx [-1..1], v = 2*dry [-1..1]
    float u = (vLocal.x + vLocal.y); // [-1..1] along rx
    float v = (vLocal.y - vLocal.x); // [-1..1] along ry
    float shoreDist = 2.0;
    if ((mask & 1) != 0) shoreDist = min(shoreDist, 1.0 + v); // ry - 1 bank
    if ((mask & 4) != 0) shoreDist = min(shoreDist, 1.0 - v); // ry + 1 bank
    if ((mask & 8) != 0) shoreDist = min(shoreDist, 1.0 + u); // rx - 1 bank
    if ((mask & 2) != 0) shoreDist = min(shoreDist, 1.0 - u); // rx + 1 bank
    float waveNoise = vnoise(vWorldPos * 0.09 + vec2(animT * 0.9, -animT * 0.6)) * 0.14;
    float lap = sin(animT * 2.6 + (vWorldPos.x + vWorldPos.y) * 0.065) * 0.06 + waveNoise;
    float foamWidth = mix(0.28, 0.42, uWinterSnow);
    float foam = smoothstep(foamWidth + lap * (1.0 - uWinterSnow * 0.55), 0.04, shoreDist);
    vec3 shoreCol = mix(vec3(0.90, 0.98, 1.0), vec3(0.95, 0.985, 1.0), uWinterSnow);
    col = mix(col, shoreCol * max(uAmbientTint, vec3(0.48)), foam * mix(0.72, 0.92, uWinterSnow));
  }

  // Shimmering reflections of nearby 2.5D lanterns, Floo fire & Lumos wand on water!
  for (int i = 0; i < 16; i++) {
    if (i >= uLightCount) break;
    vec4 lp = uLightPosRad[i];
    vec4 lc = uLightColInt[i];
    vec2 d = (vWorldPos - lp.xy) * vec2(1.0, 1.55);
    float dist = length(d);
    if (dist < lp.w * 1.15) {
      float att = pow(clamp(1.0 - dist / (lp.w * 1.15), 0.0, 1.0), 1.8);
      float shimmer = mix(0.78, 0.65 + 0.35 * sin(waveGrad.x * 9.0 + animT * 5.0), motionScale);
      col += lc.rgb * att * lc.w * shimmer * 0.72;
    }
  }

  fragColor = vec4(col, 0.96);
}
`;

// Pass 3: GPU Instanced Multi-Blade Fanned Painterly Grass Tufts + 5-Petal Cozy Cottage Wildflowers!
const GRASS_VS = `#version 300 es
precision highp float;
layout(location = 0) in vec2 aQuadVert; // x in [-0.5..0.5], y in [0..1] (0 = root, 1 = crown)
layout(location = 1) in vec2 iWorldPos;
layout(location = 2) in vec4 iGrassMeta; // [height, hueVar, phase, isFlower]

uniform vec3 uCamera;
uniform vec2 uViewport;
uniform float uTime;
uniform float uWindStrength;
uniform int uInteractorCount;
uniform vec4 uInteractors[16];

out vec2 vTuftUv;
out float vHueVar;
out float vFlower;
out vec2 vWorldPos;

void main() {
  float t = aQuadVert.y;
  float bendWeight = t * t;

  // Gentle rolling meadow wind gusts sweeping across the valley
  float gust = sin(iWorldPos.x * 0.015 + iWorldPos.y * 0.012 - uTime * 2.15 + iGrassMeta.z)
             + 0.42 * sin(iWorldPos.x * 0.038 - uTime * 3.6 + iGrassMeta.z * 1.7);
  vec2 bendOffset = vec2(gust * 3.1 * uWindStrength, abs(gust) * 0.65 * uWindStrength) * bendWeight;

  // Interactive proximity bending away from cursor & walking villagers!
  for (int i = 0; i < 16; i++) {
    if (i >= uInteractorCount) break;
    vec4 intr = uInteractors[i];
    vec2 diff = iWorldPos - intr.xy;
    vec2 isoDiff = diff * vec2(1.0, 1.65);
    float dist = length(isoDiff);
    if (dist < intr.z && dist > 0.001) {
      float push = smoothstep(intr.z, 0.0, dist) * intr.w;
      vec2 dir = normalize(diff);
      bendOffset += vec2(dir.x * 10.5, dir.y * 5.0 + 2.6) * push * bendWeight;
    }
  }

  float quadWidth = iGrassMeta.w > 0.5 ? 11.5 : (11.5 + iGrassMeta.y * 3.5);
  float quadHeight = iGrassMeta.x;
  vec2 localOffset = vec2(aQuadVert.x * quadWidth, -t * quadHeight) + bendOffset;
  vec2 wp = iWorldPos + localOffset;

  vec2 sp = uViewport * 0.5 + (wp - uCamera.xy) * uCamera.z;
  vec2 clip = vec2((sp.x / uViewport.x) * 2.0 - 1.0, 1.0 - (sp.y / uViewport.y) * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);

  vTuftUv = aQuadVert; // x in [-0.5..0.5], y in [0..1]
  vHueVar = iGrassMeta.y;
  vFlower = iGrassMeta.w;
  vWorldPos = iWorldPos;
}
`;

const GRASS_FS = `#version 300 es
precision highp float;
in vec2 vTuftUv;
in float vHueVar;
in float vFlower;
in vec2 vWorldPos;

uniform float uWinterSnow;
uniform vec3 uAmbientTint;
uniform vec3 uSunColor;
uniform int uLightCount;
uniform vec4 uLightPosRad[16];
uniform vec4 uLightColInt[16];

out vec4 fragColor;

float bladeShape(vec2 uv, float baseX, float lean, float h, float wBase) {
  if (uv.y > h || uv.y < 0.0) return 0.0;
  float yn = uv.y / h;
  float center = baseX + lean * yn * yn;
  // Soft rounded painterly blade (tapers gently with rounded tip, never needle-sharp)
  float halfW = wBase * (1.0 - 0.72 * yn * yn) * smoothstep(1.0, 0.84, yn);
  float d = abs(uv.x - center);
  return smoothstep(halfW + 0.032, max(0.0, halfW - 0.025), d);
}

void main() {
  vec2 uv = vTuftUv;
  float alpha = 0.0;
  vec3 col = vec3(0.0);
  float shadeGrad = clamp(uv.y, 0.0, 1.0);

  if (vFlower < 0.5) {
    // Unified Plump 3-Leaf Fanned Meadow Cushion (overlapping leaves = zero comb-teeth, warmer/brighter than turf!)
    float flip = vHueVar > 0.5 ? -1.0 : 1.0;
    float leafL = bladeShape(uv, -0.11 * flip, -0.19 * flip, 0.78, 0.185);
    float leafC = bladeShape(uv,  0.00,         0.02 * flip, 0.96, 0.205);
    float leafR = bladeShape(uv,  0.11 * flip,  0.19 * flip, 0.74, 0.180);
    float mask = max(leafC, max(leafL, leafR));
    float rootFade = smoothstep(0.04, 0.34, uv.y);
    alpha = mask * rootFade * 0.88;
    if (alpha < 0.02) discard;

    vec3 baseCol = mix(vec3(0.36, 0.66, 0.17), vec3(0.42, 0.71, 0.19), vHueVar);
    vec3 tipCol = mix(vec3(0.56, 0.83, 0.24), vec3(0.68, 0.88, 0.28), vHueVar);
    col = mix(baseCol, tipCol, smoothstep(0.18, 0.90, uv.y));

    if (uWinterSnow > 0.01) {
      vec3 frostBase = vec3(0.76, 0.85, 0.94);
      vec3 frostTip = vec3(0.98, 0.99, 1.0);
      vec3 winterTuft = mix(frostBase, frostTip, smoothstep(0.24, 0.86, uv.y));
      col = mix(col, winterTuft, uWinterSnow * 0.95);
      alpha *= mix(1.0, 0.44, uWinterSnow);
    }
  } else {
    // Cozy 5-Petal Cottage Wildflower (Summer) -> Delicate Frosted Snowdrop / Ice-Crystal Glint (Winter)
    float stem = bladeShape(uv, 0.0, (vHueVar - 0.5) * 0.10, 0.68, 0.068);
    float leafL = bladeShape(uv, -0.08, -0.18, 0.44, 0.075);
    float leafR = bladeShape(uv,  0.08,  0.18, 0.42, 0.075);
    float foliageMask = max(stem, max(leafL, leafR)) * smoothstep(0.02, 0.22, uv.y);

    vec2 bp = vec2(uv.x - (vHueVar - 0.5) * 0.04, (uv.y - 0.70) * 1.12);
    float r = length(bp);
    float ang = atan(bp.y, bp.x) + vHueVar * 6.283;
    float petalRadius = 0.205 + 0.055 * cos(ang * 5.0);
    float petalMask = smoothstep(petalRadius + 0.032, petalRadius - 0.025, r);
    float centerMask = smoothstep(0.095, 0.055, r);

    alpha = max(foliageMask * 0.85, petalMask * 0.96);
    if (alpha < 0.02) discard;

    bool isRareWinterBerry = vHueVar > 0.90;
    vec3 winterStemCol = isRareWinterBerry ? vec3(0.24, 0.46, 0.40) : vec3(0.56, 0.72, 0.82);
    vec3 stemCol = mix(vec3(0.30, 0.58, 0.16), winterStemCol, uWinterSnow * 0.94);
    vec3 summerPetalCol = vHueVar < 0.38
      ? vec3(0.99, 0.98, 0.92) // Cream cottage daisy
      : vHueVar < 0.68
        ? vec3(0.99, 0.84, 0.22) // Golden buttercup
        : vHueVar < 0.85
          ? vec3(0.84, 0.70, 0.99) // Soft lavender
          : vec3(0.99, 0.74, 0.85); // Blush rose
    vec3 winterPetalCol = isRareWinterBerry
      ? vec3(0.76, 0.22, 0.24) // Ultra-rare subtle winterberry accent
      : vec3(0.93, 0.965, 1.0); // Delicate pearl-white / glacier-blue snowdrop crystal
    vec3 petalCol = mix(summerPetalCol, winterPetalCol, uWinterSnow);
    vec3 summerHeartCol = vHueVar < 0.38 ? vec3(0.96, 0.65, 0.12) : vec3(0.99, 0.93, 0.58);
    vec3 winterHeartCol = vec3(1.0, 0.99, 0.97); // Soft diamond snow glint
    vec3 heartCol = mix(summerHeartCol, winterHeartCol, uWinterSnow);
    vec3 bloomCol = mix(petalCol, heartCol, centerMask);
    col = mix(stemCol, bloomCol, petalMask);
    alpha *= mix(1.0, isRareWinterBerry ? 0.82 : 0.62, uWinterSnow);
    shadeGrad = mix(uv.y, 0.95, petalMask);
  }

  // Translucent sunlit tip rim + dynamic 2.5D point lights
  vec3 lit = col * uAmbientTint + uSunColor * (shadeGrad * shadeGrad * 0.10);
  for (int i = 0; i < 16; i++) {
    if (i >= uLightCount) break;
    vec4 lp = uLightPosRad[i];
    vec4 lc = uLightColInt[i];
    float dist = length((vWorldPos - lp.xy) * vec2(1.0, 1.65));
    float att = pow(clamp(1.0 - dist / lp.w, 0.0, 1.0), 2.0);
    lit += col * lc.rgb * (att * lc.w * 1.05);
  }

  fragColor = vec4(lit, alpha);
}
`;

// Pass 4a: Directional Projected Ground Shadows for IsoSceneSortedPass
const SHADOW_VS = `#version 300 es
precision highp float;
layout(location = 0) in vec2 aQuad; // x in [-0.5..0.5], y in [0..1] (0 = bottom, 1 = top)
layout(location = 1) in vec4 iRect; // [wx, wy, drawW, drawH]
layout(location = 2) in vec4 iAnim; // [spriteId, swayAmp, rotRad, pivotY]
layout(location = 3) in vec4 iShade; // [alpha, shadowScale, emissiveBoost, phaseSeed]

uniform vec3 uCamera;
uniform vec2 uViewport;
uniform sampler2D uUvTable;
uniform vec2 uShadowSkew; // directional sun shadow offset (dx, dy)
uniform float uShadowLengthScale; // 0.85 at noon -> 1.45 at dawn/dusk
uniform float uShadowAlphaScale;  // dynamic time-of-day shadow opacity multiplier
uniform float uTime;
uniform float uWindStrength;

out vec2 vUv;
flat out float vLayer;
out float vShadowAlpha;

void main() {
  if (iShade.y <= 0.01 || iShade.x <= 0.35) {
    gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
    vUv = vec2(0.0);
    vLayer = 0.0;
    vShadowAlpha = 0.0;
    return;
  }

  int sid = int(iAnim.x + 0.5);
  vec4 uvRect = texelFetch(uUvTable, ivec2(sid, 0), 0);
  vec4 meta = texelFetch(uUvTable, ivec2(sid, 1), 0);

  float flipSign = iRect.z < 0.0 ? -1.0 : 1.0;
  float absW = abs(iRect.z);
  float h = iRect.w;
  float yNorm = aQuad.y;

  float sway = sin(uTime * 1.9 + iShade.w) * iAnim.y * uWindStrength * (yNorm * yNorm);
  // Project upright silhouette onto the isometric ground plane with dynamic sun angle & length scale
  float projLen = h * 0.28 * uShadowLengthScale;
  vec2 groundOffset = vec2(
    aQuad.x * absW * 0.92 + uShadowSkew.x * yNorm * (h * 0.018) * uShadowLengthScale + sway * 0.6,
    -yNorm * projLen + uShadowSkew.y * yNorm * (h * 0.016) * uShadowLengthScale
  );

  vec2 wp = iRect.xy + groundOffset;
  vec2 sp = uViewport * 0.5 + (wp - uCamera.xy) * uCamera.z;
  vec2 clip = vec2((sp.x / uViewport.x) * 2.0 - 1.0, 1.0 - (sp.y / uViewport.y) * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);

  float uCoord = flipSign < 0.0 ? (0.5 - aQuad.x) : (aQuad.x + 0.5);
  vUv = mix(uvRect.xy, uvRect.zw, vec2(uCoord, 1.0 - yNorm));
  vLayer = meta.x;
  vShadowAlpha = uShadowAlphaScale * iShade.y * (1.0 - yNorm * 0.48);
}
`;

const SHADOW_FS = `#version 300 es
precision highp float;
precision highp sampler2DArray;
in vec2 vUv;
flat in float vLayer;
in float vShadowAlpha;

uniform sampler2DArray uAlbedo;
uniform vec3 uShadowTint;
out vec4 fragColor;

void main() {
  float a = texture(uAlbedo, vec3(vUv, vLayer)).a;
  if (a < 0.08) discard;
  float sa = a * vShadowAlpha;
  fragColor = vec4(uShadowTint * sa, sa);
}
`;

// Pass 4b: Unified IsoSceneSortedPass with 2.5D Normal-Mapped Sun & Point Lights + Warm Emissive Windows!
const SCENE_VS = `#version 300 es
precision highp float;
layout(location = 0) in vec2 aQuad; // x in [-0.5..0.5], y in [0..1] (0 = bottom, 1 = top)
layout(location = 1) in vec4 iRect; // [wx, wy, drawW, drawH]
layout(location = 2) in vec4 iAnim; // [spriteId, swayAmp, rotRad, pivotY]
layout(location = 3) in vec4 iShade; // [alpha, shadowScale, emissiveBoost, phaseSeed]

uniform vec3 uCamera;
uniform vec2 uViewport;
uniform sampler2D uUvTable;
uniform float uTime;
uniform float uWindStrength;

out vec2 vUv;
flat out float vLayer;
flat out float vFlipSign;
flat out float vTintFlag;
flat out float vSnowCapEligible;
flat out float vHaloCleanse;
out vec2 vWorldPos;
out float vHeightPx;
out float vYNorm;
out float vAlpha;
out float vEmissiveBoost;

void main() {
  int sid = int(iAnim.x + 0.5);
  vec4 uvRect = texelFetch(uUvTable, ivec2(sid, 0), 0);
  vec4 meta = texelFetch(uUvTable, ivec2(sid, 1), 0);

  float flipSign = iRect.z < 0.0 ? -1.0 : 1.0;
  float absW = abs(iRect.z);
  float h = iRect.w;
  float yNorm = aQuad.y;

  // Local sprite coordinates anchored at (0, pivotY)
  vec2 local = vec2(aQuad.x * absW, -(yNorm - iAnim.w) * h);
  if (abs(iAnim.z) > 0.0001) {
    float c = cos(iAnim.z);
    float s = sin(iAnim.z);
    local = vec2(local.x * c - local.y * s, local.x * s + local.y * c);
  }

  // Base-pinned organic wind sway on trees, bushes & mature crops!
  float sway = (sin(uTime * 2.05 + iShade.w) + 0.4 * sin(uTime * 3.7 + iShade.w * 1.9))
             * iAnim.y * uWindStrength * (yNorm * yNorm);
  local.x += sway;

  vec2 wp = iRect.xy + local;
  vec2 sp = uViewport * 0.5 + (wp - uCamera.xy) * uCamera.z;
  vec2 clip = vec2((sp.x / uViewport.x) * 2.0 - 1.0, 1.0 - (sp.y / uViewport.y) * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);

  float uCoord = flipSign < 0.0 ? (0.5 - aQuad.x) : (aQuad.x + 0.5);
  vUv = mix(uvRect.xy, uvRect.zw, vec2(uCoord, 1.0 - yNorm));
  vLayer = meta.x;
  vSnowCapEligible = meta.z;
  vHaloCleanse = meta.w;
  vFlipSign = flipSign;
  float decodedTint = floor(iShade.x * 0.5);
  vTintFlag = decodedTint;
  // Ground-projected world coordinate + vertical pixel elevation for accurate 2.5D 3D light vectors!
  vWorldPos = vec2(iRect.x + local.x, iRect.y);
  vHeightPx = yNorm * h * 0.72;
  vYNorm = yNorm;
  vAlpha = clamp(iShade.x - decodedTint * 2.0, 0.0, 1.0);
  vEmissiveBoost = iShade.z;
}
`;

const SCENE_FS = `#version 300 es
precision highp float;
precision highp sampler2DArray;
in vec2 vUv;
flat in float vLayer;
flat in float vFlipSign;
flat in float vTintFlag;
flat in float vSnowCapEligible;
flat in float vHaloCleanse;
in vec2 vWorldPos;
in float vHeightPx;
in float vYNorm;
in float vAlpha;
in float vEmissiveBoost;

uniform sampler2DArray uAlbedo;
uniform sampler2DArray uNormalEmissive;
uniform vec3 uAmbientTint;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uNormalStrength;
uniform float uWindowGlowStrength;
uniform float uWinterSnow;
uniform float uRainWetness;
uniform int uLightCount;
uniform vec4 uLightPosRad[16];
uniform vec4 uLightColInt[16];

out vec4 fragColor;

void main() {
  vec4 tex = texture(uAlbedo, vec3(vUv, vLayer));
  if (tex.a < 0.012) discard;

  // Un-premultiply BEFORE optional outer halo refinement so edge colors stay pure
  vec3 albedo = tex.rgb / max(tex.a, 0.004);
  if (vHaloCleanse > 0.5 && tex.a < 0.85) {
    tex.a = mix(tex.a, smoothstep(0.24, 0.80, tex.a), 0.76);
    if (tex.a < 0.015) discard;
  }

  vec4 ne = texture(uNormalEmissive, vec3(vUv, vLayer));
  float rawNy = ne.g * 2.0 - 1.0;

  // Procedural 2.5D Winter Roof & Bough Snow Cap on canon Hang Sóc structures (0 extra PNGs!)
  if (uWinterSnow > 0.01 && vSnowCapEligible > 0.5) {
    float drift = sin(vWorldPos.x * 0.19) * 0.5 + sin(vWorldPos.x * 0.47 + vHeightPx * 0.09) * 0.5;
    float upwardMask = smoothstep(-0.10 + drift * 0.08, -0.44 + drift * 0.06, rawNy);
    float heightGate = smoothstep(0.22, 0.44, vYNorm);
    float lumBase = dot(albedo, vec3(0.299, 0.587, 0.114));
    // Preserve dark painted outlines & warm glowing cottage windows
    float inkProtect = smoothstep(0.16, 0.34, lumBase);
    float windowProtect = 1.0 - smoothstep(0.16, 0.42, ne.a);
    float snowAmt = clamp(upwardMask * heightGate * inkProtect * windowProtect * uWinterSnow * 0.88, 0.0, 0.90);
    albedo = mix(albedo, vec3(0.94, 0.97, 1.0), snowAmt);
  }

  float rawNx = (ne.r * 2.0 - 1.0) * vFlipSign * uNormalStrength;
  float rawNyScaled = rawNy * uNormalStrength;
  float nz = sqrt(max(0.14, 1.0 - clamp(rawNx * rawNx + rawNyScaled * rawNyScaled, 0.0, 0.86)));
  vec3 normal = normalize(vec3(rawNx, rawNyScaled, nz));
  float baseGloss = ne.b;

  // 1. Energy-Conserving 2.5D Directional Shading (bright, clean Playrix storybook interior)
  float nDotSun = max(dot(normal, uSunDir), 0.0);
  float baseAo = mix(0.96, 1.0, clamp(vHeightPx / 26.0, 0.0, 1.0));
  vec3 totalLight = (uAmbientTint + uSunColor * (nDotSun * 0.56)) * baseAo;

  // 2. Dynamic 2.5D Point Lights (Floo Emerald Hearth, Yule Ice/Patronus, Warm Windows, Lumos Wand Cursor!)
  vec3 pointLightAccum = vec3(0.0);
  for (int i = 0; i < 16; i++) {
    if (i >= uLightCount) break;
    vec4 lp = uLightPosRad[i];
    vec4 lc = uLightColInt[i];
    vec3 delta = vec3(
      lp.x - vWorldPos.x,
      (lp.y - vWorldPos.y) * 1.45,
      lp.z - vHeightPx
    );
    float dist = length(delta);
    if (dist < lp.w) {
      vec3 lDir = delta / max(dist, 0.001);
      float att = pow(clamp(1.0 - dist / lp.w, 0.0, 1.0), 2.05);
      float nDotL = mix(0.35, max(dot(normal, lDir), 0.0), clamp(uNormalStrength * 0.7, 0.0, 1.0));
      pointLightAccum += lc.rgb * (att * lc.w * nDotL * 1.18);
    }
  }
  totalLight += pointLightAccum / (vec3(1.0) + pointLightAccum * 0.72);

  vec3 lit = albedo * totalLight;

  // 2b. PBR-Lite Blinn-Phong Sun/Moon Specular Catchlight + Rain-Wetness Sheen + Subtle Sun Rim Separation
  float effGloss = clamp(baseGloss + uRainWetness * (0.34 - baseGloss * 0.24), 0.04, 0.96);
  vec3 halfVec = normalize(uSunDir + vec3(0.0, 0.16, 0.987));
  float specPow = mix(18.0, 44.0, effGloss);
  float specAmt = pow(max(dot(normal, halfVec), 0.0), specPow) * effGloss * (0.26 + uRainWetness * 0.24);
  float rimAlign = max(dot(normalize(normal.xy + vec2(0.0001)), normalize(uSunDir.xy + vec2(0.0001))), 0.0);
  float fresnelRim = pow(clamp(1.0 - normal.z, 0.0, 1.0), 2.15) * rimAlign;
  float snowDampen = 1.0 - clamp(uWinterSnow * vSnowCapEligible * 0.55, 0.0, 0.55);
  lit += (uSunColor + vec3(0.14, 0.13, 0.10)) * (specAmt + fresnelRim * (0.12 + effGloss * 0.10)) * snowDampen;

  // 3. Self-Illuminated Warm Cottage Windows & Cool Magical Emissive Cores (preserves sapphire/emerald flames!)
  float winMask = ne.a * vEmissiveBoost * uWindowGlowStrength;
  if (winMask > 0.01) {
    float coolMagic = clamp(max(albedo.b, albedo.g) - albedo.r * 0.82, 0.0, 1.0);
    vec3 coolHue = albedo * 1.18 + vec3(0.06, 0.16, 0.24);
    vec3 targetHue = mix(vec3(1.0, 0.78, 0.34), coolHue, smoothstep(0.04, 0.24, coolMagic));
    vec3 glowHue = mix(albedo, targetHue, 0.50);
    lit += glowHue * (winMask * 1.75);
  }

  // 4. Gameplay Build-Mode Ghost / Selection / Bulldoze Tinting (Track B3 Parity)
  if (vTintFlag > 0.5) {
    if (vTintFlag < 1.5) {
      // Valid placement: crisp emerald aura
      lit = mix(lit, vec3(0.32, 1.18, 0.62), 0.42);
    } else if (vTintFlag < 2.5) {
      // Blocked placement: warm crimson warning
      lit = mix(lit, vec3(1.25, 0.26, 0.24), 0.52);
    } else if (vTintFlag < 3.5) {
      // Selected building: golden highlight rim
      lit = lit * 1.12 + vec3(0.16, 0.12, 0.02);
    } else {
      // Bulldoze hover: warning amber-crimson pulse
      lit = mix(lit, vec3(1.30, 0.36, 0.18), 0.48);
    }
  }

  float outA = tex.a * vAlpha;
  fragColor = vec4(lit * outA, outA);
}
`;

// Pass 5: GPU Atmospheric Fireflies / Floo Sparks / Snow
const PARTICLE_VS = `#version 300 es
precision highp float;
layout(location = 0) in vec2 aQuad; // [-0.5..0.5] x [-0.5..0.5]
layout(location = 1) in vec3 iPosSize; // [wx, wy, radius]
layout(location = 2) in vec3 iColor;

uniform vec3 uCamera;
uniform vec2 uViewport;

out vec2 vLocal;
out vec3 vColor;

void main() {
  vec2 wp = iPosSize.xy + aQuad * (iPosSize.z * 2.4);
  vec2 sp = uViewport * 0.5 + (wp - uCamera.xy) * uCamera.z;
  vec2 clip = vec2((sp.x / uViewport.x) * 2.0 - 1.0, 1.0 - (sp.y / uViewport.y) * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  vLocal = aQuad * 2.0;
  vColor = iColor;
}
`;

const PARTICLE_FS = `#version 300 es
precision highp float;
in vec2 vLocal;
in vec3 vColor;
uniform float uIsSnow;
uniform float uWinterSnow;
uniform float uHasParticleAtlas;
uniform sampler2D uParticleAtlas;
out vec4 fragColor;

vec4 sampleAtlasCell(int cellIdx, vec2 localPt, float rotRad) {
  float c = cos(rotRad);
  float s = sin(rotRad);
  vec2 rotP = vec2(localPt.x * c - localPt.y * s, localPt.x * s + localPt.y * c);
  vec2 cellUv = rotP * 0.5 + 0.5;
  if (cellUv.x < 0.0 || cellUv.x > 1.0 || cellUv.y < 0.0 || cellUv.y > 1.0) {
    return vec4(0.0);
  }
  float colIdx = float(cellIdx & 3);
  float rowIdx = float(cellIdx >> 2);
  vec2 uv = (vec2(colIdx, rowIdx) + clamp(cellUv, vec2(0.02), vec2(0.98))) * 0.25;
  return texture(uParticleAtlas, uv);
}

void main() {
  // Dual-blend premultiplied output (blendFunc ONE, ONE_MINUS_SRC_ALPHA):
  // - Alpha-blended particles (footprints, smoke, snow, petals/leaves): vec4(rgb * a, a)
  // - Additive HDR glowing motes (fireflies, Floo sparks): vec4(rgb * a, 0.0)

  // 1) World-space fading snow / rain-mud footprints behind walking villagers (vColor = [-2.0, alpha, angleRad])
  if (vColor.x < -1.5) {
    vec3 printTint = mix(vec3(0.36, 0.27, 0.18), vec3(0.56, 0.70, 0.88), uWinterSnow);
    if (uHasParticleAtlas > 0.5) {
      vec4 tex = sampleAtlasCell(13, vLocal, vColor.z);
      float a = tex.a * vColor.y;
      if (a < 0.01) discard;
      fragColor = vec4(printTint * a, a);
    } else {
      float d = length(vLocal * vec2(1.25, 0.9));
      if (d > 1.0) discard;
      float a = smoothstep(1.0, 0.2, d) * vColor.y * 0.65;
      fragColor = vec4(printTint * a, a);
    }
    return;
  }

  // 2) Painterly rising chimney smoke / bakery steam puff (vColor = [-1.0, alpha, warmth])
  if (vColor.x < -0.5) {
    vec3 smokeCol = mix(vec3(0.92, 0.90, 0.88), vec3(1.0, 0.90, 0.76), vColor.z);
    if (uHasParticleAtlas > 0.5) {
      int smokeCell = int(floor(fract(vColor.z * 7.3) * 4.0));
      vec4 tex = sampleAtlasCell(smokeCell, vLocal, vColor.z * 6.283);
      float a = tex.a * vColor.y;
      if (a < 0.01) discard;
      vec3 outCol = mix(tex.rgb * smokeCol, smokeCol, 0.35);
      fragColor = vec4(outCol * a, a);
    } else {
      float d = length(vLocal);
      if (d > 1.0) discard;
      float puff = pow(1.0 - d, 1.85) * vColor.y;
      fragColor = vec4(smokeCol * puff, puff);
    }
    return;
  }

  // 2b) Forced Additive HDR Magic Sparkles (Map Easter Eggs: Ford Anglia exhaust, golden pollen, starbursts — bypasses uIsSnow!)
  if (vColor.x > 5.0) {
    vec3 hdrCol = vec3(vColor.x - 6.0, vColor.y, vColor.z);
    if (uHasParticleAtlas > 0.5) {
      vec4 tex = sampleAtlasCell(7, vLocal, 0.0);
      float a = tex.a;
      if (a < 0.01) discard;
      fragColor = vec4(hdrCol * tex.rgb * a, 0.0);
    } else {
      float d = length(vLocal);
      if (d > 1.0) discard;
      float glow = pow(1.0 - d, 2.2);
      fragColor = vec4(hdrCol * glow, 0.0);
    }
    return;
  }

  // 3) Seasonal painterly Spring blossom petals (vColor.x ~ 3.0) & Autumn maple leaves (vColor.x ~ 4.0)
  if (vColor.x > 2.5) {
    int leafCell = vColor.x > 3.5 ? 9 : 8;
    float spin = vColor.y * 6.2831853;
    float aScale = vColor.z;
    if (uHasParticleAtlas > 0.5) {
      vec4 tex = sampleAtlasCell(leafCell, vLocal, spin);
      float a = tex.a * aScale;
      if (a < 0.015) discard;
      fragColor = vec4(tex.rgb * a, a);
    } else {
      float d = length(vLocal * vec2(1.4, 0.9));
      if (d > 1.0) discard;
      vec3 fallbackCol = leafCell == 9 ? vec3(0.92, 0.56, 0.22) : vec3(1.0, 0.84, 0.88);
      float a = smoothstep(1.0, 0.2, d) * aScale;
      fragColor = vec4(fallbackCol * a, a);
    }
    return;
  }

  // 4) Winter crystalline snowflakes (vColor = [spinPhase, styleSeed, alpha])
  if (uIsSnow > 0.5) {
    if (uHasParticleAtlas > 0.5) {
      int snowCell = vColor.y < 0.28 ? 4 : (vColor.y < 0.52 ? 5 : 6);
      vec4 tex = sampleAtlasCell(snowCell, vLocal, vColor.x * 6.2831853);
      float a = tex.a * vColor.z;
      if (a < 0.015) discard;
      fragColor = vec4(tex.rgb * a, a);
      return;
    }
    float d = length(vLocal);
    if (d > 1.0) discard;
    float style = vColor.y;
    vec2 pBody = vLocal + vec2(0.06, 0.08);
    vec2 pShadow = vLocal - vec2(0.14, 0.18);
    if (style < 0.36) {
      float angB = atan(pBody.y, pBody.x) + vColor.x * 6.2831853;
      float starRB = mix(0.22, 0.86, pow(0.5 + 0.5 * cos(angB * 6.0), 2.6));
      float body = 1.0 - smoothstep(starRB * 0.45, starRB, length(pBody));
      float angS = atan(pShadow.y, pShadow.x) + vColor.x * 6.2831853;
      float starRS = mix(0.24, 0.88, pow(0.5 + 0.5 * cos(angS * 6.0), 2.6));
      float sh = (1.0 - smoothstep(starRS * 0.40, starRS, length(pShadow))) * 0.34;
      float alpha = clamp(body * 0.96 + sh * (1.0 - body), 0.0, 1.0) * vColor.z;
      vec3 col = mix(vec3(0.45, 0.66, 0.88), vec3(1.0, 1.0, 1.0), clamp(body * 1.15, 0.0, 1.0));
      fragColor = vec4(col * alpha, alpha);
    } else {
      float body = 1.0 - smoothstep(0.22, 0.62, length(pBody));
      float sh = (1.0 - smoothstep(0.20, 0.66, length(pShadow))) * 0.30;
      float alpha = clamp(body * 0.94 + sh * (1.0 - body), 0.0, 1.0) * vColor.z;
      vec3 col = mix(vec3(0.48, 0.69, 0.90), vec3(1.0, 1.0, 1.0), clamp(body * 1.15, 0.0, 1.0));
      fragColor = vec4(col * alpha, alpha);
    }
    return;
  }

  // 5) Additive HDR Fireflies & Floo Emerald Sparks (alpha = 0.0 -> pure additive glow!)
  if (uHasParticleAtlas > 0.5) {
    vec4 tex = sampleAtlasCell(7, vLocal, 0.0);
    float a = tex.a;
    if (a < 0.01) discard;
    fragColor = vec4(vColor * tex.rgb * a, 0.0);
  } else {
    float d = length(vLocal);
    if (d > 1.0) discard;
    float glow = pow(1.0 - d, 2.4);
    fragColor = vec4(vColor * glow, 0.0);
  }
}
`;

// Pass 6: Dual-Kawase HDR Bloom Extract (Strictly > 1.12 HDR Sources Only!) & sRGB-Preserving Rich Composite
const BLOOM_EXTRACT_FS = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uScene;
out vec4 fragColor;

void main() {
  vec3 c = texture(uScene, vUv).rgb;
  float brightness = max(max(c.r, c.g), c.b);
  // Threshold > 1.12 ensures white painted walls in daylight NEVER bleed milky haze; only true HDR lights bloom!
  float soft = clamp((brightness - 1.12) / 0.85, 0.0, 1.9);
  fragColor = vec4(c * soft * 0.62, 1.0);
}
`;

const BLOOM_BLUR_FS = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uOffset;
out vec4 fragColor;

void main() {
  vec3 sum = texture(uTex, vUv).rgb * 0.28;
  sum += texture(uTex, vUv + vec2(uOffset.x, uOffset.y)).rgb * 0.18;
  sum += texture(uTex, vUv + vec2(-uOffset.x, uOffset.y)).rgb * 0.18;
  sum += texture(uTex, vUv + vec2(uOffset.x, -uOffset.y)).rgb * 0.18;
  sum += texture(uTex, vUv + vec2(-uOffset.x, -uOffset.y)).rgb * 0.18;
  fragColor = vec4(sum, 1.0);
}
`;

const COMPOSITE_FS = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform float uBloomIntensity;
out vec4 fragColor;

// Preserves 1:1 sRGB blacks & midtones in [0..0.86] so hand-painted outlines never look washed out,
// while smoothly rolling off HDR highlights (> 0.86) without harsh clipping!
vec3 srgbHdrShoulder(vec3 x) {
  const float k = 0.94;
  vec3 over = max(x - k, vec3(0.0));
  vec3 compressed = k + (1.0 - k) * (1.0 - exp(-over / (1.0 - k)));
  return clamp(mix(x, compressed, step(vec3(k), x)), 0.0, 1.0);
}

void main() {
  vec3 hdr = texture(uScene, vUv).rgb;
  vec3 bloom = texture(uBloom, vUv).rgb * uBloomIntensity;
  vec3 combined = hdr + bloom;

  // Bright, unvignetted Playrix-style composite (zero corner darkening or shadow crush!)
  vec3 col = srgbHdrShoulder(combined);
  float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = clamp(mix(vec3(lum), col, 1.06), 0.0, 1.0);

  fragColor = vec4(col, 1.0);
}
`;

interface ShelfState {
  layer: number;
  curX: number;
  curY: number;
  rowH: number;
}

export class WebGL2WorldRenderer implements SpriteIdResolver {
  public readonly canvas: HTMLCanvasElement;
  public readonly gpuDevice: PixiGpuDevice;
  private readonly gl: WebGL2RenderingContext;
  private readonly sprites: SpriteRegistry;
  private readonly snapshot = new WorldRenderSnapshotCollector();
  private readonly spineAdapter: SpineSlotAdapter;
  private readonly materialMaps = new MaterialMapRegistry();
  private readonly gpuCompressedSupport: GpuCompressedSupport;
  private ktx2ActiveFamily: 'astc' | 'bc7' | 'etc2' | null = null;
  private readonly spriteAtlasRects = new Map<
    string,
    { x: number; y: number; pw: number; ph: number; layer: number }
  >();
  private readonly rangeSlices: RangeSliceSegment[] = [];

  // Programs (rebuilt cleanly on WebGL context restore)
  private bakeNormalProg!: WebGLProgram;
  private skyProg!: WebGLProgram;
  private terrainProg!: WebGLProgram;
  private waterProg!: WebGLProgram;
  private grassProg!: WebGLProgram;
  private shadowProg!: WebGLProgram;
  private sceneProg!: WebGLProgram;
  private particleProg!: WebGLProgram;
  private bloomExtractProg!: WebGLProgram;
  private bloomBlurProg!: WebGLProgram;
  private compositeProg!: WebGLProgram;

  // VAOs & Buffers
  private emptyVao!: WebGLVertexArrayObject;
  private diamondBuf!: WebGLBuffer;
  private uprightBuf!: WebGLBuffer;
  private centeredBuf!: WebGLBuffer;
  private terrainVao!: WebGLVertexArrayObject;
  private terrainInstanceBuf!: WebGLBuffer;
  private waterVao!: WebGLVertexArrayObject;
  private waterInstanceBuf!: WebGLBuffer;
  private grassVao!: WebGLVertexArrayObject;
  private grassInstanceBuf!: WebGLBuffer;
  private sceneVao!: WebGLVertexArrayObject;
  private sceneInstanceBuf!: WebGLBuffer;
  private particleVao!: WebGLVertexArrayObject;
  private particleInstanceBuf!: WebGLBuffer;

  // Texture2DArray & UV Lookup Table
  private albedoArrayTex!: WebGLTexture;
  private normalEmissiveArrayTex!: WebGLTexture;
  private bakeFbo!: WebGLFramebuffer;
  private uvTableTex!: WebGLTexture;
  private particleAtlasTex: WebGLTexture | null = null;
  private particleAtlasImg: HTMLImageElement | null = null;
  private particleAtlasReady = false;
  private readonly uvTableData = new Float32Array(MAX_PACKED_SPRITES * 2 * 4);
  private uvTableDirty = false;
  private albedoMipDirty = false;
  private hasGeneratedInitialMipmaps = false;
  private framesSinceLastMipGen = 0;
  private uploadsThisFrame = 0;
  private frameUploadBudget = Number.POSITIVE_INFINITY;
  private initialPackDone = false;
  private readonly spriteHandles = new Map<string, SpriteAtlasHandle>();
  private readonly overflowedSpriteKeys = new Set<string>();
  private dynamicShelfExhausted = false;
  private readonly shelf: ShelfState = { layer: 0, curX: ATLAS_PAD, curY: ATLAS_PAD, rowH: 0 };
  private readonly uploadScratchCanvas: HTMLCanvasElement;
  private readonly uploadScratchCtx: CanvasRenderingContext2D;
  private readonly unlockedZonesScratch = new Set<string>();
  private readonly atlasBudget: WebGL2AtlasBudget;
  private nextSpriteId = 0;
  private contextRestoreCount = 0;
  private observedCssW = 0;
  private observedCssH = 0;
  private resizeObserver: ResizeObserver | null = null;

  // Offscreen Scene & Bloom FBOs
  private readonly useHalfFloatFbo: boolean;
  private fboW = 0;
  private fboH = 0;
  private sceneFbo: WebGLFramebuffer | null = null;
  private sceneColorTex: WebGLTexture | null = null;
  private bloomFboA: WebGLFramebuffer | null = null;
  private bloomTexA: WebGLTexture | null = null;
  private bloomFboB: WebGLFramebuffer | null = null;
  private bloomTexB: WebGLTexture | null = null;

  private uploadedStaticGen = -1;
  private uniformLocs = new WeakMap<WebGLProgram, Map<string, WebGLUniformLocation | null>>();
  private readonly lightPosUniform = new Float32Array(16 * 4);
  private readonly lightColUniform = new Float32Array(16 * 4);
  private readonly sunShadowScratch: SunShadowTransform = createSunShadowTransform();
  private readonly waterReflScratch: WaterReflectionUniforms = createWaterReflectionUniforms();
  private readonly shadowTintUniform = new Float32Array(3);
  private readonly fordPoseScratch = createFordAngliaPose();
  private readonly owlPoseScratch = createOwlFlockMemberPose();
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

  // Rolling FPS tracker
  private fpsAccumMs = 0;
  private fpsFrames = 0;
  private currentFps = 60;
  private lastFrameTs = 0;
  private atlasLoadEpoch = 0;
  private bakedAtlasLoading = false;
  private destroyed = false;
  private readonly requestedAuthoredMaterials = new Set<string>();

  public stats: GpuFrameStats = {
    backend: 'webgl2',
    fps: 60,
    cpuCollectMs: 0,
    drawCalls: 0,
    terrainTiles: 0,
    waterTiles: 0,
    grassInstances: 0,
    sortedSprites: 0,
    particleInstances: 0,
    activeLights: 0,
    atlasLayers: 1,
    atlasSpritesPacked: 0,
    vramEstimateMb: 0,
  };

  constructor(canvas: HTMLCanvasElement, sprites: SpriteRegistry) {
    this.canvas = canvas;
    this.sprites = sprites;
    this.gpuDevice = new PixiGpuDevice({
      canvas,
      preserveDrawingBuffer: false,
      onContextRestored: () => {
        this.handleContextRestored();
      },
    });
    const gl = this.gpuDevice.gl;
    this.gl = gl;
    const isTouch = isTouchOrIOSDevice();
    this.atlasBudget = computeWebGL2AtlasBudget(
      isTouch,
      this.gpuDevice.supportsHalfFloatHdr
    );
    this.useHalfFloatFbo = this.atlasBudget.useHalfFloatFbo;
    this.gpuCompressedSupport = detectGpuCompressedSupport(gl);
    this.spineAdapter = new SpineSlotAdapter(gl);
    this.materialMaps.setCacheLimits(
      isTouch
        ? { maxCachedEntries: 28, maxConcurrentLoads: 3 }
        : { maxCachedEntries: 64, maxConcurrentLoads: 6 }
    );
    this.materialMaps.onMaterialReady = (key) => {
      this.uploadAuthoredMaterialForKey(key);
    };
    void this.materialMaps.preloadManifest();
    if (this.sprites.isToonEnabled()) {
      void this.sprites.loadDeferredWorldSprites();
    } else {
      void this.tryPreloadKtx2AtlasBundle();
    }
    this.preloadParticleAtlas();

    this.uploadScratchCanvas = document.createElement('canvas');
    this.uploadScratchCanvas.width = 256;
    this.uploadScratchCanvas.height = 256;
    this.uploadScratchCtx = this.uploadScratchCanvas.getContext('2d')!;

    if (
      typeof ResizeObserver !== 'undefined' &&
      typeof Element !== 'undefined'
    ) {
      const targetEl = canvas.parentElement ?? canvas;
      if (targetEl instanceof Element) {
        this.resizeObserver = new ResizeObserver((entries) => {
          for (const entry of entries) {
            const cr = entry.contentRect;
            if (cr.width > 0 && cr.height > 0) {
              this.observedCssW = cr.width;
              this.observedCssH = cr.height;
            }
          }
        });
        this.resizeObserver.observe(targetEl);
      }
    }

    this.initGpuResources();
  }

  public getAtlasBudget(): WebGL2AtlasBudget {
    return this.atlasBudget;
  }

  public getContextRestoreCount(): number {
    return this.contextRestoreCount;
  }

  private handleContextRestored(): void {
    this.contextRestoreCount += 1;
    this.atlasLoadEpoch += 1;
    this.bakedAtlasLoading = false;
    this.uniformLocs = new WeakMap();
    this.fboW = 0;
    this.fboH = 0;
    this.sceneFbo = null;
    this.sceneColorTex = null;
    this.bloomFboA = null;
    this.bloomTexA = null;
    this.bloomFboB = null;
    this.bloomTexB = null;
    this.uploadedStaticGen = -1;
    this.particleAtlasTex = null;
    this.particleAtlasReady = false;
    this.ktx2ActiveFamily = null;
    this.invalidateSpriteAtlas();
    try {
      this.initGpuResources();
    } catch {
      return;
    }
    if (this.particleAtlasImg) {
      this.uploadParticleAtlasTexture(this.particleAtlasImg);
    }
    this.spineAdapter.rebuildGpuResources();
    // Re-preload dense offline baked atlas after restore so mobile 4-layer budget is preserved (skip when toon is active)
    if (this.sprites.isToonEnabled()) {
      void this.sprites.loadDeferredWorldSprites();
    } else {
      void this.tryPreloadKtx2AtlasBundle();
    }
  }

  private initGpuResources(): void {
    const gl = this.gl;

    this.bakeNormalProg = createProgram(gl, FULLSCREEN_VS, BAKE_NORMAL_FS);
    this.skyProg = createProgram(gl, FULLSCREEN_VS, SKY_FS);
    this.terrainProg = createProgram(gl, TERRAIN_VS, TERRAIN_FS);
    this.waterProg = createProgram(gl, WATER_VS, WATER_FS);
    this.grassProg = createProgram(gl, GRASS_VS, GRASS_FS);
    this.shadowProg = createProgram(gl, SHADOW_VS, SHADOW_FS);
    this.sceneProg = createProgram(gl, SCENE_VS, SCENE_FS);
    this.particleProg = createProgram(gl, PARTICLE_VS, PARTICLE_FS);
    this.bloomExtractProg = createProgram(gl, FULLSCREEN_VS, BLOOM_EXTRACT_FS);
    this.bloomBlurProg = createProgram(gl, FULLSCREEN_VS, BLOOM_BLUR_FS);
    this.compositeProg = createProgram(gl, FULLSCREEN_VS, COMPOSITE_FS);

    this.emptyVao = gl.createVertexArray()!;

    // 1. Isometric Diamond Quad Geometry ([-1,0], [0,-1], [0,1], [1,0])
    const diamondVerts = new Float32Array([-1, 0, 0, -1, 0, 1, 1, 0]);
    const diamondBuf = gl.createBuffer()!;
    this.diamondBuf = diamondBuf;
    gl.bindBuffer(gl.ARRAY_BUFFER, diamondBuf);
    gl.bufferData(gl.ARRAY_BUFFER, diamondVerts, gl.STATIC_DRAW);

    this.terrainVao = gl.createVertexArray()!;
    this.terrainInstanceBuf = gl.createBuffer()!;
    gl.bindVertexArray(this.terrainVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, diamondBuf);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.terrainInstanceBuf);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 2, gl.FLOAT, false, TERRAIN_STRIDE * 4, 0);
    gl.vertexAttribDivisor(1, 1);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 3, gl.FLOAT, false, TERRAIN_STRIDE * 4, 2 * 4);
    gl.vertexAttribDivisor(2, 1);
    gl.enableVertexAttribArray(3);
    gl.vertexAttribPointer(3, 3, gl.FLOAT, false, TERRAIN_STRIDE * 4, 5 * 4);
    gl.vertexAttribDivisor(3, 1);

    this.waterVao = gl.createVertexArray()!;
    this.waterInstanceBuf = gl.createBuffer()!;
    gl.bindVertexArray(this.waterVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, diamondBuf);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.waterInstanceBuf);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 2, gl.FLOAT, false, WATER_STRIDE * 4, 0);
    gl.vertexAttribDivisor(1, 1);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 4, gl.FLOAT, false, WATER_STRIDE * 4, 2 * 4);
    gl.vertexAttribDivisor(2, 1);

    // 2. Upright Sprite & Painterly Grass Tuft Quad (x in [-0.5..0.5], y in [0..1])
    const uprightQuad = new Float32Array([
      -0.5, 0.0,
       0.5, 0.0,
      -0.5, 1.0,
       0.5, 1.0,
    ]);
    const uprightBuf = gl.createBuffer()!;
    this.uprightBuf = uprightBuf;
    gl.bindBuffer(gl.ARRAY_BUFFER, uprightBuf);
    gl.bufferData(gl.ARRAY_BUFFER, uprightQuad, gl.STATIC_DRAW);

    this.grassVao = gl.createVertexArray()!;
    this.grassInstanceBuf = gl.createBuffer()!;
    gl.bindVertexArray(this.grassVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, uprightBuf);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.grassInstanceBuf);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 2, gl.FLOAT, false, GRASS_STRIDE * 4, 0);
    gl.vertexAttribDivisor(1, 1);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 4, gl.FLOAT, false, GRASS_STRIDE * 4, 2 * 4);
    gl.vertexAttribDivisor(2, 1);

    this.sceneVao = gl.createVertexArray()!;
    this.sceneInstanceBuf = gl.createBuffer()!;
    gl.bindVertexArray(this.sceneVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, uprightBuf);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.sceneInstanceBuf);
    gl.bufferData(gl.ARRAY_BUFFER, this.snapshot.sceneData.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 4, gl.FLOAT, false, SCENE_STRIDE * 4, 0);
    gl.vertexAttribDivisor(1, 1);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 4, gl.FLOAT, false, SCENE_STRIDE * 4, 4 * 4);
    gl.vertexAttribDivisor(2, 1);
    gl.enableVertexAttribArray(3);
    gl.vertexAttribPointer(3, 4, gl.FLOAT, false, SCENE_STRIDE * 4, 8 * 4);
    gl.vertexAttribDivisor(3, 1);

    // 4. Centered Particle Quad ([-0.5..0.5] x [-0.5..0.5])
    const centeredQuad = new Float32Array([
      -0.5, -0.5,
       0.5, -0.5,
      -0.5,  0.5,
       0.5,  0.5,
    ]);
    const centeredBuf = gl.createBuffer()!;
    this.centeredBuf = centeredBuf;
    gl.bindBuffer(gl.ARRAY_BUFFER, centeredBuf);
    gl.bufferData(gl.ARRAY_BUFFER, centeredQuad, gl.STATIC_DRAW);

    this.particleVao = gl.createVertexArray()!;
    this.particleInstanceBuf = gl.createBuffer()!;
    gl.bindVertexArray(this.particleVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, centeredBuf);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.particleInstanceBuf);
    gl.bufferData(gl.ARRAY_BUFFER, this.snapshot.particleData.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, PARTICLE_STRIDE * 4, 0);
    gl.vertexAttribDivisor(1, 1);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 3, gl.FLOAT, false, PARTICLE_STRIDE * 4, 3 * 4);
    gl.vertexAttribDivisor(2, 1);

    gl.bindVertexArray(null);

    // 5. Allocate TEXTURE_2D_ARRAY for Albedo (with GPU mipmaps) & Half-Res GPU-Baked Normal+Emissive (-75% VRAM)
    const { atlasSize, normalAtlasSize, atlasLayers, albedoMipLevels } = this.atlasBudget;
    this.albedoArrayTex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.albedoArrayTex);
    gl.texStorage3D(
      gl.TEXTURE_2D_ARRAY,
      albedoMipLevels,
      gl.RGBA8,
      atlasSize,
      atlasSize,
      atlasLayers
    );
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    this.normalEmissiveArrayTex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.normalEmissiveArrayTex);
    gl.texStorage3D(
      gl.TEXTURE_2D_ARRAY,
      1,
      gl.RGBA8,
      normalAtlasSize,
      normalAtlasSize,
      atlasLayers
    );
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    this.bakeFbo = gl.createFramebuffer()!;

    this.uvTableTex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, this.uvTableTex);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA32F,
      MAX_PACKED_SPRITES,
      2,
      0,
      gl.RGBA,
      gl.FLOAT,
      this.uvTableData
    );
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }

  private uLoc(prog: WebGLProgram, name: string): WebGLUniformLocation | null {
    let byName = this.uniformLocs.get(prog);
    if (!byName) {
      byName = new Map();
      this.uniformLocs.set(prog, byName);
    }
    let loc = byName.get(name);
    if (loc === undefined) {
      loc = this.gl.getUniformLocation(prog, name);
      byName.set(name, loc);
    }
    return loc;
  }

  /**
   * Pillar 2: Hardware-Compressed KTX2 `TEXTURE_2D_ARRAY` Runtime Preloader.
   * When offline `toktx` layers exist in `public/atlases/atlas-manifest.json`, allocates a single
   * hardware-compressed GPU array (`ASTC 4x4` / `BC7` / `ETC2`) with pre-baked mipmaps (-75% VRAM)
   * and populates `uvTableData` in one shot. Falls back seamlessly to dynamic WebP packing when absent.
   */
  private async tryPreloadKtx2AtlasBundle(): Promise<void> {
    if (typeof fetch === 'undefined') {
      void this.sprites.loadDeferredWorldSprites();
      return;
    }
    if (this.sprites.isToonEnabled()) {
      void this.sprites.loadDeferredWorldSprites();
      return;
    }
    const epoch = this.atlasLoadEpoch;
    const isStale = () => this.destroyed || this.gpuDevice.contextLost || this.atlasLoadEpoch !== epoch;
    let bakedAtlasUploaded = false;
    this.bakedAtlasLoading = true;
    try {
      const envBase =
        typeof import.meta !== 'undefined' &&
        (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL;
      const base =
        envBase && envBase !== '/'
          ? (envBase.endsWith('/') ? envBase : `${envBase}/`)
          : '/game/trang-trai-hang-soc/';
      const manifestUrl = appendAssetVersion(
        `${base}atlases/atlas-manifest.json`,
        getRuntimeAtlasBuildHash()
      );
      const res = await fetch(manifestUrl, { cache: 'no-cache' });
      if (!res.ok || isStale()) return;
      const manifest = (await res.json()) as OfflineAtlasManifest;
      if (isStale() || manifest.layers <= 0 || manifest.atlasSize !== ATLAS_SIZE) return;

      const gl = this.gl;
      let loadedEntries:
        | Array<Pick<OfflineAtlasManifest['entries'][number], 'key' | 'layer' | 'x' | 'y' | 'w' | 'h' | 'origW' | 'origH'>>
        | null = null;
      let uploadedKtx2 = false;

      // Path A: Hardware-compressed KTX2 layers when available & supported
      const variant =
        this.gpuCompressedSupport.preferredFamily !== 'rgba8-fallback'
          ? selectKtx2AtlasVariant(manifest, this.gpuCompressedSupport)
          : null;
      if (variant) {
        const buffers = await Promise.all(
          variant.urls.slice(0, manifest.layers).map(async (rel) => {
            const r = await fetch(
              appendAssetVersion(`${base}atlases/${rel}`, manifest.buildHash),
              { cache: 'default' }
            );
            return r.ok ? r.arrayBuffer() : null;
          })
        );
        if (isStale()) return;
        if (!buffers.some((b) => !b)) {
          const mipLevels = Math.max(1, Math.min(manifest.ktx2MipLevels ?? ALBEDO_MIP_LEVELS, 12));
          const compressedTex = gl.createTexture();
          if (compressedTex) {
            gl.bindTexture(gl.TEXTURE_2D_ARRAY, compressedTex);
            gl.texStorage3D(
              gl.TEXTURE_2D_ARRAY,
              mipLevels,
              variant.internalFormat,
              manifest.atlasSize,
              manifest.atlasSize,
              manifest.layers
            );
            gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
            gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
            gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

            let allOk = true;
            for (let l = 0; l < manifest.layers; l++) {
              if (!uploadPretranscodedKtx2Layer(gl, compressedTex, l, variant.internalFormat, buffers[l]!)) {
                allOk = false;
                break;
              }
            }
            if (allOk) {
              gl.deleteTexture(this.albedoArrayTex);
              this.albedoArrayTex = compressedTex;
              this.ktx2ActiveFamily = variant.family;
              loadedEntries = manifest.entries;
              uploadedKtx2 = true;
            } else {
              gl.deleteTexture(compressedTex);
            }
          }
        }
      }

      // Path B: Pre-composited WebP GPU strip sheets (`public/atlases/world_atlas_*.webp`)
      if (!loadedEntries && Array.isArray(manifest.pages) && manifest.pages.length > 0) {
        if (manifest.layers > this.atlasBudget.atlasLayers) return;
        const baked = await loadBakedAtlasPages({ manifest, baseUrl: base });
        if (!baked) return;
        if (isStale()) {
          baked.dispose();
          return;
        }
        const { uploadedLayers, entries } = uploadBakedAtlasToWebGL2Array(
          gl,
          this.albedoArrayTex,
          baked,
          this.atlasBudget.atlasLayers
        );
        baked.dispose();
        if (uploadedLayers <= 0 || entries.length === 0) return;
        if (uploadedLayers >= this.atlasBudget.atlasLayers) {
          // Resume dynamic shelf packing in any remaining free vertical band of the last uploaded layer
          // instead of prematurely disabling dynamic crop / conn:* packing when the final layer is mostly empty.
          const lastLayer = uploadedLayers - 1;
          let maxLastLayerBottomY = ATLAS_PAD;
          for (const e of entries) {
            if (e.layer === lastLayer) {
              const bottom = e.y + e.h;
              if (bottom > maxLastLayerBottomY) maxLastLayerBottomY = bottom;
            }
          }
          const resumeY = maxLastLayerBottomY + ATLAS_PAD;
          if (resumeY + 128 < ATLAS_SIZE) {
            this.dynamicShelfExhausted = false;
            this.shelf.layer = lastLayer;
            this.shelf.curX = ATLAS_PAD;
            this.shelf.curY = resumeY;
            this.shelf.rowH = 0;
          } else {
            this.dynamicShelfExhausted = true;
            this.shelf.layer = this.atlasBudget.atlasLayers - 1;
            this.shelf.curX = ATLAS_SIZE;
            this.shelf.curY = ATLAS_SIZE;
            this.shelf.rowH = 0;
          }
        } else {
          this.dynamicShelfExhausted = false;
          this.shelf.layer = uploadedLayers;
          this.shelf.curX = ATLAS_PAD;
          this.shelf.curY = ATLAS_PAD;
          this.shelf.rowH = 0;
        }
        loadedEntries = entries;
      }

      if (!loadedEntries || loadedEntries.length === 0) return;

      this.spriteHandles.clear();
      this.spriteAtlasRects.clear();
      this.overflowedSpriteKeys.clear();
      this.requestedAuthoredMaterials.clear();
      this.uvTableData.fill(0);
      this.nextSpriteId = 0;

      for (const entry of loadedEntries) {
        if (this.nextSpriteId >= MAX_PACKED_SPRITES) break;
        const id = this.nextSpriteId++;
        const r0 = id * 4;
        this.uvTableData[r0] = (entry.x + 0.5) / ATLAS_SIZE;
        this.uvTableData[r0 + 1] = (entry.y + 0.5) / ATLAS_SIZE;
        this.uvTableData[r0 + 2] = (entry.x + entry.w - 0.5) / ATLAS_SIZE;
        this.uvTableData[r0 + 3] = (entry.y + entry.h - 0.5) / ATLAS_SIZE;
        const r1 = (MAX_PACKED_SPRITES + id) * 4;
        this.uvTableData[r1] = entry.layer;
        this.uvTableData[r1 + 1] = entry.origW / Math.max(1, entry.origH);
        this.uvTableData[r1 + 2] = canSpriteReceiveWinterSnowCap(entry.key) ? 1.0 : 0.0;
        this.uvTableData[r1 + 3] = shouldCleanseSpriteBakedHalo(entry.key) ? 1.0 : 0.0;
        this.spriteAtlasRects.set(entry.key, {
          x: entry.x,
          y: entry.y,
          pw: entry.w,
          ph: entry.h,
          layer: entry.layer,
        });
        this.spriteHandles.set(entry.key, { id, width: entry.origW, height: entry.origH });
      }
      this.uvTableDirty = true;
      this.albedoMipDirty = !uploadedKtx2;
      if (uploadedKtx2) {
        this.hasGeneratedInitialMipmaps = true;
      }

      // Bake PBR-Lite half-res Normal + Specular + Emissive for every pre-packed entry on GPU
      const nSize = this.atlasBudget.normalAtlasSize;
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.bakeFbo);
      gl.enable(gl.SCISSOR_TEST);
      gl.disable(gl.BLEND);
      gl.useProgram(this.bakeNormalProg);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.albedoArrayTex);
      if (!uploadedKtx2) {
        // Sample freshly uploaded level-0 baked atlas pixels cleanly before mipmap generation
        gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      }
      gl.uniform1i(this.uLoc(this.bakeNormalProg, 'uAlbedo'), 0);
      gl.uniform2f(this.uLoc(this.bakeNormalProg, 'uTexel'), 1 / ATLAS_SIZE, 1 / ATLAS_SIZE);
      gl.viewport(0, 0, nSize, nSize);
      gl.bindVertexArray(this.emptyVao);
      try {
        for (const entry of loadedEntries) {
          if (entry.layer >= this.atlasBudget.atlasLayers) continue;
          const lightingProfile = getSpriteLightingProfile(entry.key);
          const baseSpec = computeSurfaceSpecularWeight(entry.key, lightingProfile);
          const nx = Math.max(0, Math.floor(entry.x * 0.5) - 1);
          const ny = Math.max(0, Math.floor(entry.y * 0.5) - 1);
          const nw = Math.min(nSize - nx, Math.ceil(entry.w * 0.5) + 2);
          const nh = Math.min(nSize - ny, Math.ceil(entry.h * 0.5) + 2);
          gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, this.normalEmissiveArrayTex, 0, entry.layer);
          gl.scissor(nx, ny, nw, nh);
          gl.uniform1f(this.uLoc(this.bakeNormalProg, 'uLayer'), entry.layer);
          gl.uniform1i(this.uLoc(this.bakeNormalProg, 'uLightingProfile'), lightingProfile);
          gl.uniform1f(this.uLoc(this.bakeNormalProg, 'uBaseSpecular'), baseSpec);
          gl.uniform4f(
            this.uLoc(this.bakeNormalProg, 'uSpriteBounds'),
            entry.x / ATLAS_SIZE,
            entry.y / ATLAS_SIZE,
            entry.w / ATLAS_SIZE,
            entry.h / ATLAS_SIZE
          );
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        }
      } finally {
        if (!uploadedKtx2) {
          gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        }
        gl.disable(gl.SCISSOR_TEST);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      }
      bakedAtlasUploaded = true;
    } catch {
      // Seamless fallback to dynamic WebP atlas packing
    } finally {
      if (this.atlasLoadEpoch === epoch) {
        this.bakedAtlasLoading = false;
      }
      if (!bakedAtlasUploaded && !isStale()) {
        // Baked atlas failed or exceeded GPU layer budget — stream individual world sprites for dynamic shelf packing
        void this.sprites.loadDeferredWorldSprites();
      }
    }
  }

  private preloadParticleAtlas(): void {
    if (typeof Image === 'undefined') return;
    const envBase =
      typeof import.meta !== 'undefined' &&
      (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL;
    const base =
      envBase && envBase !== '/'
        ? (envBase.endsWith('/') ? envBase : `${envBase}/`)
        : '/game/trang-trai-hang-soc/';
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (img.naturalWidth > 0) {
        this.particleAtlasImg = img;
        this.uploadParticleAtlasTexture(img);
      }
    };
    img.src = `${base}paintings/fx_particle_atlas.webp`;
  }

  private uploadParticleAtlasTexture(img: HTMLImageElement): void {
    const gl = this.gl;
    if (this.particleAtlasTex) {
      gl.deleteTexture(this.particleAtlasTex);
    }
    const tex = gl.createTexture();
    if (!tex) return;
    gl.activeTexture(gl.TEXTURE4);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.activeTexture(gl.TEXTURE0);
    this.particleAtlasTex = tex;
    this.particleAtlasReady = true;
  }

  public getActiveCompressedTextureFamily(): 'astc' | 'bc7' | 'etc2' | 'rgba8-fallback' {
    return this.ktx2ActiveFamily ?? 'rgba8-fallback';
  }

  public invalidateSpriteAtlas(): void {
    this.atlasLoadEpoch += 1;
    this.bakedAtlasLoading = false;
    this.spriteHandles.clear();
    this.spriteAtlasRects.clear();
    this.overflowedSpriteKeys.clear();
    this.requestedAuthoredMaterials.clear();
    this.dynamicShelfExhausted = false;
    this.shelf.layer = 0;
    this.shelf.curX = ATLAS_PAD;
    this.shelf.curY = ATLAS_PAD;
    this.shelf.rowH = 0;
    this.nextSpriteId = 0;
    this.uvTableData.fill(0);
    this.uvTableDirty = true;
    this.albedoMipDirty = false;
    this.hasGeneratedInitialMipmaps = false;
    this.framesSinceLastMipGen = 0;
    this.initialPackDone = false;
  }

  public resolve(key: string): SpriteAtlasHandle | undefined {
    const existing = this.spriteHandles.get(key);
    if (existing) {
      // Lazily upgrade visible baked-atlas hero landmarks with authored PBR normal/mask maps on demand
      // (re-uploads immediately from CPU cache after WebGL context restore before requesting network load)
      if (!this.requestedAuthoredMaterials.has(key) && this.materialMaps.hasAuthoredEntry(key)) {
        this.requestedAuthoredMaterials.add(key);
        if (!this.uploadAuthoredMaterialForKey(key)) {
          this.materialMaps.requestLoad(key);
        }
      }
      return existing;
    }
    if (this.bakedAtlasLoading && this.sprites.isKeyInBakedAtlas(key)) {
      // Wait for in-flight baked atlas download instead of redundantly shelf-packing on Frame 1
      return undefined;
    }
    if (this.overflowedSpriteKeys.has(key)) return undefined;
    if (this.nextSpriteId >= MAX_PACKED_SPRITES) {
      this.overflowedSpriteKeys.add(key);
      return undefined;
    }
    if (this.uploadsThisFrame >= this.frameUploadBudget) return undefined;

    if (key.startsWith('conn:')) {
      const parts = key.split(':');
      const stageKey = parts[1] as ConnectablePlotSpriteKey;
      const mask = Number(parts[2] ?? 0);
      if (stageKey && Number.isFinite(mask) && mask > 0) {
        const connSrc = this.sprites.getConnectedFarmlandSprite(stageKey, mask, 372);
        if (connSrc) {
          return this.packSpriteIntoArray(key, connSrc);
        }
      }
      return undefined;
    }

    const src = this.sprites.get(key);
    if (!src) return undefined;
    return this.packSpriteIntoArray(key, src);
  }

  private packSpriteIntoArray(key: string, src: SpriteSource): SpriteAtlasHandle | undefined {
    // Hardware-compressed KTX2 array textures cannot accept uncompressed texSubImage3D uploads
    if (this.ktx2ActiveFamily !== null) return undefined;
    if (this.dynamicShelfExhausted) {
      this.overflowedSpriteKeys.add(key);
      return undefined;
    }
    const rawW = src.width;
    const rawH = src.height;
    if (!rawW || !rawH) return undefined;

    const maxDim = resolveWebGL2SpriteMaxDim(key, this.atlasBudget.spriteMaxDim);
    const scale = Math.min(1, maxDim / Math.max(rawW, rawH));
    const pw = Math.max(4, Math.round(rawW * scale));
    const ph = Math.max(4, Math.round(rawH * scale));

    if (this.shelf.curX + pw + ATLAS_PAD > ATLAS_SIZE) {
      this.shelf.curX = ATLAS_PAD;
      this.shelf.curY += this.shelf.rowH + ATLAS_PAD;
      this.shelf.rowH = 0;
    }
    if (this.shelf.curY + ph + ATLAS_PAD > ATLAS_SIZE) {
      if (this.shelf.layer + 1 >= this.atlasBudget.atlasLayers) {
        this.overflowedSpriteKeys.add(key);
        return undefined;
      }
      this.shelf.layer += 1;
      this.shelf.curX = ATLAS_PAD;
      this.shelf.curY = ATLAS_PAD;
      this.shelf.rowH = 0;
    }

    const x = this.shelf.curX;
    const y = this.shelf.curY;
    const layer = this.shelf.layer;
    this.shelf.curX += pw + ATLAS_PAD;
    this.shelf.rowH = Math.max(this.shelf.rowH, ph);

    const gl = this.gl;
    let uploadSrc: TexImageSource = src;
    if (scale < 1) {
      if (this.uploadScratchCanvas.width !== pw || this.uploadScratchCanvas.height !== ph) {
        this.uploadScratchCanvas.width = pw;
        this.uploadScratchCanvas.height = ph;
      } else {
        this.uploadScratchCtx.clearRect(0, 0, pw, ph);
      }
      this.uploadScratchCtx.imageSmoothingEnabled = true;
      this.uploadScratchCtx.imageSmoothingQuality = 'high';
      this.uploadScratchCtx.drawImage(src, 0, 0, pw, ph);
      uploadSrc = this.uploadScratchCanvas;
    }

    gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.albedoArrayTex);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
    gl.texSubImage3D(
      gl.TEXTURE_2D_ARRAY,
      0,
      x,
      y,
      layer,
      pw,
      ph,
      1,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      uploadSrc
    );
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0);
    this.albedoMipDirty = true;
    this.uploadsThisFrame += 1;

    // GPU-bake 2.5D Normal + PBR-Lite Specular + Window Emissive strictly inside the newly uploaded rect at half-res (1024x1024 = -75% VRAM)!
    const nSize = this.atlasBudget.normalAtlasSize;
    const lightingProfile = getSpriteLightingProfile(key);
    const baseSpec = computeSurfaceSpecularWeight(key, lightingProfile);
    this.spriteAtlasRects.set(key, { x, y, pw, ph, layer });

    const uploadedAuthored = this.uploadAuthoredMaterialForKey(key);
    if (!uploadedAuthored) {
      this.materialMaps.requestLoad(key);
      const nx = Math.max(0, Math.floor(x * 0.5) - 1);
      const ny = Math.max(0, Math.floor(y * 0.5) - 1);
      const nw = Math.min(nSize - nx, Math.ceil(pw * 0.5) + 2);
      const nh = Math.min(nSize - ny, Math.ceil(ph * 0.5) + 2);
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.bakeFbo);
      gl.framebufferTextureLayer(
        gl.FRAMEBUFFER,
        gl.COLOR_ATTACHMENT0,
        this.normalEmissiveArrayTex,
        0,
        layer
      );
      gl.enable(gl.SCISSOR_TEST);
      gl.scissor(nx, ny, nw, nh);
      gl.disable(gl.BLEND);
      gl.useProgram(this.bakeNormalProg);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.albedoArrayTex);
      // Sample base level 0 of albedo during normal bake (before mipmaps regenerate)
      gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.uniform1i(this.uLoc(this.bakeNormalProg, 'uAlbedo'), 0);
      gl.uniform1f(this.uLoc(this.bakeNormalProg, 'uLayer'), layer);
      gl.uniform2f(this.uLoc(this.bakeNormalProg, 'uTexel'), 1 / ATLAS_SIZE, 1 / ATLAS_SIZE);
      gl.uniform1i(this.uLoc(this.bakeNormalProg, 'uLightingProfile'), lightingProfile);
      gl.uniform1f(this.uLoc(this.bakeNormalProg, 'uBaseSpecular'), baseSpec);
      gl.uniform4f(
        this.uLoc(this.bakeNormalProg, 'uSpriteBounds'),
        x / ATLAS_SIZE,
        y / ATLAS_SIZE,
        pw / ATLAS_SIZE,
        ph / ATLAS_SIZE
      );
      gl.viewport(0, 0, nSize, nSize);
      gl.bindVertexArray(this.emptyVao);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.disable(gl.SCISSOR_TEST);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }

    const id = this.nextSpriteId++;
    const r0 = id * 4;
    this.uvTableData[r0] = (x + 0.5) / ATLAS_SIZE;
    this.uvTableData[r0 + 1] = (y + 0.5) / ATLAS_SIZE;
    this.uvTableData[r0 + 2] = (x + pw - 0.5) / ATLAS_SIZE;
    this.uvTableData[r0 + 3] = (y + ph - 0.5) / ATLAS_SIZE;

    const r1 = (MAX_PACKED_SPRITES + id) * 4;
    this.uvTableData[r1] = layer;
    this.uvTableData[r1 + 1] = rawW / rawH;
    this.uvTableData[r1 + 2] = canSpriteReceiveWinterSnowCap(key) ? 1.0 : 0.0;
    this.uvTableData[r1 + 3] = shouldCleanseSpriteBakedHalo(key) ? 1.0 : 0.0;
    this.uvTableDirty = true;

    const handle: SpriteAtlasHandle = { id, width: rawW, height: rawH };
    this.spriteHandles.set(key, handle);
    return handle;
  }

  private uploadAuthoredMaterialForKey(key: string): boolean {
    const mat = this.materialMaps.getLoaded(key);
    const rect = this.spriteAtlasRects.get(key);
    if (!mat || !rect || (!mat.normalImg && !mat.maskImg)) return false;

    const nSize = this.atlasBudget.normalAtlasSize;
    const nx = Math.max(0, Math.floor(rect.x * 0.5));
    const ny = Math.max(0, Math.floor(rect.y * 0.5));
    const nw = Math.max(2, Math.min(nSize - nx, Math.ceil(rect.pw * 0.5)));
    const nh = Math.max(2, Math.min(nSize - ny, Math.ceil(rect.ph * 0.5)));

    const readRgba = (img: HTMLImageElement | null): Uint8ClampedArray | null => {
      if (!img) return null;
      if (this.uploadScratchCanvas.width !== nw || this.uploadScratchCanvas.height !== nh) {
        this.uploadScratchCanvas.width = nw;
        this.uploadScratchCanvas.height = nh;
      } else {
        this.uploadScratchCtx.clearRect(0, 0, nw, nh);
      }
      this.uploadScratchCtx.imageSmoothingEnabled = true;
      this.uploadScratchCtx.imageSmoothingQuality = 'high';
      this.uploadScratchCtx.drawImage(img, 0, 0, nw, nh);
      return this.uploadScratchCtx.getImageData(0, 0, nw, nh).data;
    };

    try {
      const normalRgba = readRgba(mat.normalImg);
      const maskRgba = readRgba(mat.maskImg);
      const fallbackSpec = computeSurfaceSpecularWeight(key, getSpriteLightingProfile(key));
      const packed = packAuthoredNormalAndMaskRgba(normalRgba, maskRgba, nw, nh, fallbackSpec);
      const gl = this.gl;
      gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.normalEmissiveArrayTex);
      gl.texSubImage3D(
        gl.TEXTURE_2D_ARRAY,
        0,
        nx,
        ny,
        rect.layer,
        nw,
        nh,
        1,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        packed
      );
      return true;
    } catch {
      return false;
    }
  }

  private ensureRenderTargets(pixelW: number, pixelH: number): void {
    if (this.fboW === pixelW && this.fboH === pixelH && this.sceneFbo) return;
    const gl = this.gl;
    this.fboW = pixelW;
    this.fboH = pixelH;

    const cleanPair = (fbo: WebGLFramebuffer | null, tex: WebGLTexture | null) => {
      if (fbo) gl.deleteFramebuffer(fbo);
      if (tex) gl.deleteTexture(tex);
    };
    cleanPair(this.sceneFbo, this.sceneColorTex);
    cleanPair(this.bloomFboA, this.bloomTexA);
    cleanPair(this.bloomFboB, this.bloomTexB);

    const makeTarget = (w: number, h: number): { fbo: WebGLFramebuffer; tex: WebGLTexture } => {
      const tex = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      if (this.useHalfFloatFbo) {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
      } else {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      }
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

      const fbo = gl.createFramebuffer()!;
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      return { fbo, tex };
    };

    const bw = Math.max(2, pixelW >> 1);
    const bh = Math.max(2, pixelH >> 1);
    const s = makeTarget(pixelW, pixelH);
    this.sceneFbo = s.fbo;
    this.sceneColorTex = s.tex;

    const a = makeTarget(bw, bh);
    this.bloomFboA = a.fbo;
    this.bloomTexA = a.tex;

    const b = makeTarget(bw, bh);
    this.bloomFboB = b.fbo;
    this.bloomTexB = b.tex;

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }

  private drawInstancedSceneRange(firstInstance: number, count: number): void {
    if (count <= 0) return;
    const gl = this.gl;
    const baseBytes = firstInstance * SCENE_STRIDE * 4;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.sceneInstanceBuf);
    gl.vertexAttribPointer(1, 4, gl.FLOAT, false, SCENE_STRIDE * 4, baseBytes);
    gl.vertexAttribPointer(2, 4, gl.FLOAT, false, SCENE_STRIDE * 4, baseBytes + 16);
    gl.vertexAttribPointer(3, 4, gl.FLOAT, false, SCENE_STRIDE * 4, baseBytes + 32);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, count);
  }

  public syncInteractiveHotspots(
    sim: ParkSimulation,
    cam: Camera,
    cssW: number,
    cssH: number,
    nowMs: number,
    selectedBuildingUid: string | null,
    out: ScreenHotspot[]
  ): void {
    out.length = 0;
    const viewRot = cam.viewRot ?? 0;
    const zoom = Math.max(0.25, cam.zoom);
    const activeFestival = sim.getActiveFestival();
    const unlockedSet = this.unlockedZonesScratch;
    unlockedSet.clear();
    for (let i = 0; i < sim.state.unlockedZones.length; i++) {
      unlockedSet.add(sim.state.unlockedZones[i]);
    }

    // 1. Locked Zone Plaques (uses identical HUD-safe clearance as `cropsDrawLockedZonePlaque`)
    if (!sim.state.sandboxMode && !sim.isVisitingNeighbor) {
      for (const z of ZONES) {
        if (unlockedSet.has(z.id)) continue;
        const cx = (z.x1 + z.x2 + 1) * 0.5;
        const cy = (z.y1 + z.y2 + 1) * 0.5;
        const rawPt = gridToScreen(cx, cy, cam, cssW, cssH, 14);
        if (rawPt.sx >= -140 && rawPt.sx <= cssW + 140 && rawPt.sy >= -100 && rawPt.sy <= cssH + 100) {
          const estW = Math.max(186, Math.ceil((z.name.length + 3) * 7.5) + 28);
          const safePt = computeSafeZonePlaquePosition(rawPt.sx, rawPt.sy, estW, 56, cssW, cssH);
          out.push({
            kind: 'zone_plaque',
            id: z.id,
            sx: safePt.sx,
            sy: safePt.sy,
            radius: Math.max(36, 56 * Math.min(1, zoom + 0.15)),
          });
        }
      }
    }

    // 2. Buildings, Unveil Ribbons, Water/Feed Actions, Bubbles & Home Lanterns
    const lanternMarks = !sim.isVisitingNeighbor
      ? sim.ensureNeighborSocial().homeLanternMarks
      : [];

    for (const b of sim.state.buildings) {
      const item = getCatalogItem(b.itemId);
      if (!item) continue;
      const { bw, bh } = sim.getBuildingFootprint(item, b.rotation);
      const { rx0, ry0, rbw, rbh } = rotateGridRect(b.gx, b.gy, bw, bh, viewRot);
      const elev = sim.grid[b.gy]?.[b.gx]?.elevation ?? 0;
      const worldCx = ((rx0 - ry0) + (rbw - rbh) * 0.5) * (TILE_W * 0.5);
      const worldBottomY = (rx0 + rbw + ry0 + rbh) * (TILE_H * 0.5) - elev * ELEV_PX;
      const sx = cssW * 0.5 + (worldCx - cam.x) * zoom;
      const syBottom = cssH * 0.5 + (worldBottomY - cam.y) * zoom;
      if (sx < -220 || sx > cssW + 220 || syBottom < -60 || syBottom > cssH + 280) continue;

      const footprintPx = (bw + bh) * (TILE_W * 0.5) * zoom;
      const scaleMult = nowMs < b.constructEndsAt ? 1.04 : getHarmonizedSpriteScale(item);
      const activeKey =
        nowMs < b.constructEndsAt
          ? 'prop_construction_site'
          : item.isFarmlandPlot
            ? resolveFarmlandPlotSpritePair(item.spriteKey).tilled
            : resolveCatalogPropSpriteKey(item.id, item.spriteKey);
      const atlasHandle = activeKey ? this.spriteHandles.get(activeKey) : undefined;
      const rawSp =
        !atlasHandle && activeKey && !(this.bakedAtlasLoading && this.sprites.isKeyInBakedAtlas(activeKey))
          ? this.sprites.get(activeKey)
          : undefined;
      const aspectRatio =
        atlasHandle && atlasHandle.width > 0 && atlasHandle.height > 0
          ? atlasHandle.height / atlasHandle.width
          : rawSp && rawSp.width > 0 && rawSp.height > 0
            ? rawSp.height / rawSp.width
            : null;
      const boxW = Math.max(28, footprintPx * scaleMult);
      const isGroundPlot = Boolean(item.connectableGroup || item.isFarmlandPlot);
      const boxH =
        aspectRatio !== null
          ? boxW * aspectRatio
          : Math.max(26, (isGroundPlot ? 0.55 : 1.05) * footprintPx);
      const centerSy = syBottom - boxH * 0.45;
      const flipX = shouldFlipBuildingSprite(
        b.rotation,
        viewRot,
        item.width !== item.height,
        isGroundPlot
      );

      out.push({
        kind: 'building',
        id: b.uid,
        sx,
        sy: centerSy,
        radius: Math.max(26, Math.max(boxW, boxH) * 0.52),
        spriteKey: activeKey,
        flipX,
        boxLeft: sx - boxW * 0.5,
        boxTop: syBottom - boxH + 4 * zoom,
        boxW,
        boxH,
      });

      if (sim.isVisitingNeighbor) {
        const helpSt = sim.getVisitedBuildingHelpStatus(b);
        if (helpSt.canHelp) {
          out.push({
            kind: 'neighbor_help',
            id: b.uid,
            sx,
            sy: syBottom - boxH * 0.85,
            radius: Math.max(22, 28 * zoom),
          });
        }
        continue;
      }

      const timerInfo = resolveBuildingInWorldTimerInfo(
        b,
        item,
        nowMs,
        activeFestival,
        selectedBuildingUid === b.uid
      );
      if (timerInfo?.interactiveHotspotKind) {
        out.push({
          kind: timerInfo.interactiveHotspotKind,
          id: b.uid,
          sx,
          sy: syBottom - boxH * 0.82,
          radius: Math.max(22, 28 * zoom),
        });
      }

      if ((b.readyBubbles ?? 0) > 0 || (b.readyFarmGoods?.length ?? 0) > 0) {
        out.push({
          kind: 'bubble',
          id: b.uid,
          sx,
          sy: syBottom - boxH * 0.88,
          radius: Math.max(24, 30 * zoom),
        });
      }

      const mark = lanternMarks.find((m) => m.buildingUid === b.uid);
      if (mark) {
        out.push({
          kind: 'home_lantern',
          id: mark.id,
          sx,
          sy: syBottom - boxH * 0.92,
          radius: Math.max(22, 28 * zoom),
        });
      }
    }

    // 3. Walking Villagers
    for (const v of sim.villagers) {
      const iso = worldIso(v.gx, v.gy, viewRot);
      const vGx = Math.max(0, Math.min(GRID_SIZE - 1, Math.floor(v.gx)));
      const vGy = Math.max(0, Math.min(GRID_SIZE - 1, Math.floor(v.gy)));
      const elev = sim.grid[vGy]?.[vGx]?.elevation ?? 0;
      const sx = cssW * 0.5 + (iso.wx - cam.x) * zoom;
      const sy = cssH * 0.5 + (iso.wy - elev * ELEV_PX - 24 - cam.y) * zoom;
      if (sx >= -60 && sx <= cssW + 60 && sy >= -60 && sy <= cssH + 60) {
        out.push({
          kind: 'villager',
          id: v.id,
          sx,
          sy,
          radius: Math.max(20, 26 * zoom),
        });
      }
    }

    // 4. Escaped Creatures
    for (const esc of sim.escapedCreatures) {
      const iso = worldIso(esc.gx, esc.gy, viewRot);
      const sx = cssW * 0.5 + (iso.wx - cam.x) * zoom;
      const sy = cssH * 0.5 + (iso.wy - 18 - cam.y) * zoom;
      out.push({
        kind: 'escaped',
        id: esc.id,
        sx,
        sy,
        radius: Math.max(22, 28 * zoom),
      });
    }
  }

  public renderFrame(
    sim: ParkSimulation,
    cam: Camera,
    settings: GpuMockSettings,
    pointerWorld: { wx: number; wy: number; active: boolean },
    nowMs: number,
    overlay?: GameplayRenderOverlay
  ): void {
    if (this.gpuDevice.contextLost) return;
    const gl = this.gl;
    const profile = GPU_QUALITY_PROFILES[settings.qualityTier];
    let cssW = this.observedCssW;
    let cssH = this.observedCssH;
    if (cssW <= 0 || cssH <= 0) {
      cssW = Math.max(1, this.canvas.parentElement?.clientWidth || window.innerWidth);
      cssH = Math.max(1, this.canvas.parentElement?.clientHeight || window.innerHeight);
      this.observedCssW = cssW;
      this.observedCssH = cssH;
    }
    const effectiveDprCap = overlay?.adaptiveDprCap
      ? Math.min(profile.dprCap, overlay.adaptiveDprCap)
      : profile.dprCap;
    const dpr = Math.min(effectiveDprCap, window.devicePixelRatio || 1);
    const pixelW = Math.max(2, Math.round(cssW * dpr));
    const pixelH = Math.max(2, Math.round(cssH * dpr));

    if (this.canvas.width !== pixelW || this.canvas.height !== pixelH) {
      this.canvas.width = pixelW;
      this.canvas.height = pixelH;
    }

    if (this.lastFrameTs > 0) {
      const dt = nowMs - this.lastFrameTs;
      if (dt > 0 && dt < 250) {
        this.fpsAccumMs += dt;
        this.fpsFrames += 1;
        if (this.fpsAccumMs >= 350) {
          this.currentFps = Math.round((this.fpsFrames * 1000) / this.fpsAccumMs);
          this.fpsAccumMs = 0;
          this.fpsFrames = 0;
        }
      }
    }
    this.lastFrameTs = nowMs;

    const t0 = performance.now();
    this.uploadsThisFrame = 0;
    this.frameUploadBudget = this.initialPackDone
      ? STREAMING_UPLOADS_PER_FRAME
      : Number.POSITIVE_INFINITY;
    this.snapshot.collect(
      sim,
      cam,
      cssW,
      cssH,
      nowMs,
      this,
      profile.maxGrassInstances,
      profile.maxPointLights,
      pointerWorld,
      settings.lumosWandEnabled,
      overlay
    );
    this.frameUploadBudget = Number.POSITIVE_INFINITY;
    if (!this.initialPackDone && this.nextSpriteId > 0) {
      this.initialPackDone = true;
    }
    if (overlay?.hotspotsOut) {
      this.syncInteractiveHotspots(
        sim,
        cam,
        cssW,
        cssH,
        nowMs,
        overlay.selectedBuildingUid ?? null,
        overlay.hotspotsOut
      );
    }
    const cpuCollectMs = performance.now() - t0;

    if (this.albedoMipDirty) {
      this.framesSinceLastMipGen += 1;
      const shouldRegenMips =
        !this.hasGeneratedInitialMipmaps ||
        this.uploadsThisFrame === 0 ||
        this.framesSinceLastMipGen >= MIPMAP_COALESCE_FRAMES;
      gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.albedoArrayTex);
      if (shouldRegenMips) {
        gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
        gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        this.albedoMipDirty = false;
        this.hasGeneratedInitialMipmaps = true;
        this.framesSinceLastMipGen = 0;
      } else {
        // Sample level 0 cleanly while incremental streaming uploads coalesce before mip regen
        gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      }
    }

    if (this.uvTableDirty) {
      gl.bindTexture(gl.TEXTURE_2D, this.uvTableTex);
      gl.texSubImage2D(
        gl.TEXTURE_2D,
        0,
        0,
        0,
        MAX_PACKED_SPRITES,
        2,
        gl.RGBA,
        gl.FLOAT,
        this.uvTableData
      );
      this.uvTableDirty = false;
    }

    if (this.uploadedStaticGen !== this.snapshot.staticDirtyGeneration) {
      this.uploadedStaticGen = this.snapshot.staticDirtyGeneration;
      gl.bindBuffer(gl.ARRAY_BUFFER, this.terrainInstanceBuf);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        this.snapshot.terrainData.subarray(0, this.snapshot.terrainCount * TERRAIN_STRIDE),
        gl.STATIC_DRAW
      );
      gl.bindBuffer(gl.ARRAY_BUFFER, this.waterInstanceBuf);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        this.snapshot.waterData.subarray(0, this.snapshot.waterCount * WATER_STRIDE),
        gl.STATIC_DRAW
      );
      gl.bindBuffer(gl.ARRAY_BUFFER, this.grassInstanceBuf);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        this.snapshot.grassData.subarray(0, this.snapshot.grassCount * GRASS_STRIDE),
        gl.STATIC_DRAW
      );
    }

    // Upload dynamic sorted scene & particles
    if (this.snapshot.sceneCount > 0) {
      gl.bindBuffer(gl.ARRAY_BUFFER, this.sceneInstanceBuf);
      gl.bufferSubData(
        gl.ARRAY_BUFFER,
        0,
        this.snapshot.sceneData.subarray(0, this.snapshot.sceneCount * SCENE_STRIDE)
      );
    }
    if (this.snapshot.particleCount > 0) {
      gl.bindBuffer(gl.ARRAY_BUFFER, this.particleInstanceBuf);
      gl.bufferSubData(
        gl.ARRAY_BUFFER,
        0,
        this.snapshot.particleData.subarray(0, this.snapshot.particleCount * PARTICLE_STRIDE)
      );
    }

    // Pack light uniform arrays & inject active Map Easter Egg dynamic GPU lights + HDR sparkles (zero GC allocations)
    let lc = this.snapshot.lightCount;
    for (let i = 0; i < lc; i++) {
      const srcBase = i * LIGHT_STRIDE;
      const dstBase = i * 4;
      this.lightPosUniform[dstBase] = this.snapshot.lightData[srcBase];
      this.lightPosUniform[dstBase + 1] = this.snapshot.lightData[srcBase + 1];
      this.lightPosUniform[dstBase + 2] = this.snapshot.lightData[srcBase + 2];
      this.lightPosUniform[dstBase + 3] = this.snapshot.lightData[srcBase + 3];

      this.lightColUniform[dstBase] = this.snapshot.lightData[srcBase + 4];
      this.lightColUniform[dstBase + 1] = this.snapshot.lightData[srcBase + 5];
      this.lightColUniform[dstBase + 2] = this.snapshot.lightData[srcBase + 6];
      this.lightColUniform[dstBase + 3] = this.snapshot.lightData[srcBase + 7];
    }

    const reducedMotion = this.isReducedMotion();
    const activeEggs = sharedMapEasterEggs.getActiveEffects();
    let totalParticles = this.snapshot.particleCount;
    if (activeEggs.length > 0) {
      const viewRot = cam.viewRot ?? 0;
      const pData = this.snapshot.particleData;
      for (let eIdx = 0; eIdx < activeEggs.length; eIdx++) {
        const egg = activeEggs[eIdx];
        if (egg.kind === 'ford_anglia_flyover') {
          const pose = sampleFordAngliaState(egg, this.fordPoseScratch, reducedMotion ? 0.05 : undefined);
          const iso = worldIso(pose.gx, pose.gy, viewRot);
          if (lc < 16 && pose.alpha > 0.05) {
            const lb = lc * 4;
            this.lightPosUniform[lb] = iso.wx;
            this.lightPosUniform[lb + 1] = iso.wy;
            this.lightPosUniform[lb + 2] = pose.altPx * 0.65;
            this.lightPosUniform[lb + 3] = 225;
            this.lightColUniform[lb] = 0.42;
            this.lightColUniform[lb + 1] = 0.96;
            this.lightColUniform[lb + 2] = 0.88;
            this.lightColUniform[lb + 3] = 1.25 * pose.alpha;
            lc++;
          }
          if (!reducedMotion) {
            for (let k = 1; k <= 8 && totalParticles < MAX_PARTICLE_INSTANCES; k++) {
              const tt = pose.progress - k * 0.016;
              if (tt <= 0.01) continue;
              const tp = sampleFordAngliaState(egg, this.fordPoseScratch, tt);
              const tIso = worldIso(tp.gx, tp.gy, viewRot);
              const pb = totalParticles * PARTICLE_STRIDE;
              const decay = 1 - k / 9;
              pData[pb] = tIso.wx + Math.sin(k * 2.7 + egg.elapsedSec * 8) * 6;
              pData[pb + 1] = tIso.wy - tp.altPx + Math.cos(k * 2.1 + egg.elapsedSec * 7) * 4;
              pData[pb + 2] = 4.5 + decay * 4.5;
              // Encoded forced-HDR sparkle (vColor.x = 6.0 + r)
              if (k % 2 === 0) {
                pData[pb + 3] = 6.0 + 0.35 * decay;
                pData[pb + 4] = 1.65 * decay;
                pData[pb + 5] = 1.45 * decay;
              } else {
                pData[pb + 3] = 6.0 + 1.75 * decay;
                pData[pb + 4] = 1.40 * decay;
                pData[pb + 5] = 0.42 * decay;
              }
              totalParticles++;
            }
          }
        } else if (egg.kind === 'owl_flock') {
          const u = Math.min(1, egg.elapsedSec / Math.max(0.001, egg.durationSec));
          const env = Math.sin(u * Math.PI);
          if (!reducedMotion && env > 0.05) {
            for (let oi = 0; oi < OWL_FLOCK_COUNT && totalParticles < MAX_PARTICLE_INSTANCES; oi++) {
              const op = sampleOwlFlockMember(egg, oi, this.owlPoseScratch, false);
              if (op.alpha <= 0.05) continue;
              const oIso = worldIso(op.gx, op.gy, viewRot);
              const pb = totalParticles * PARTICLE_STRIDE;
              pData[pb] = oIso.wx;
              pData[pb + 1] = oIso.wy - op.altPx;
              pData[pb + 2] = 3.8 + op.scale * 2.2;
              pData[pb + 3] = 6.0 + 1.35 * op.alpha;
              pData[pb + 4] = 1.25 * op.alpha;
              pData[pb + 5] = 0.92 * op.alpha;
              totalParticles++;
            }
          }
        } else if (egg.kind === 'windmill_gust' || egg.kind === 'burrow_clock_chime') {
          const u = Math.min(1, egg.elapsedSec / Math.max(0.001, egg.durationSec));
          const env = Math.sin(u * Math.PI);
          const iso = worldIso(egg.originGx, egg.originGy, viewRot);
          if (lc < 16 && env > 0.05) {
            const lb = lc * 4;
            this.lightPosUniform[lb] = iso.wx;
            this.lightPosUniform[lb + 1] = iso.wy;
            this.lightPosUniform[lb + 2] = 52;
            this.lightPosUniform[lb + 3] = egg.kind === 'windmill_gust' ? 210 : 190;
            this.lightColUniform[lb] = 1.0;
            this.lightColUniform[lb + 1] = 0.84;
            this.lightColUniform[lb + 2] = 0.36;
            this.lightColUniform[lb + 3] = 1.15 * env;
            lc++;
          }
          if (!reducedMotion && env > 0.05) {
            const sparkCount = egg.kind === 'windmill_gust' ? 10 : 8;
            for (let k = 0; k < sparkCount && totalParticles < MAX_PARTICLE_INSTANCES; k++) {
              const ang = (k / sparkCount) * Math.PI * 2 + egg.seed + u * 3.8;
              const dist = 16 + u * (egg.kind === 'windmill_gust' ? 76 : 48);
              const pb = totalParticles * PARTICLE_STRIDE;
              pData[pb] = iso.wx + Math.cos(ang) * dist;
              pData[pb + 1] = iso.wy - (42 + u * 36) + Math.sin(ang) * dist * 0.45;
              pData[pb + 2] = 3.8 + env * 3.4;
              pData[pb + 3] = 6.0 + 1.85 * env;
              pData[pb + 4] = 1.45 * env;
              pData[pb + 5] = 0.40 * env;
              totalParticles++;
            }
          }
        }
      }
      if (totalParticles > this.snapshot.particleCount) {
        this.snapshot.particleCount = totalParticles;
        gl.bindBuffer(gl.ARRAY_BUFFER, this.particleInstanceBuf);
        gl.bufferSubData(
          gl.ARRAY_BUFFER,
          0,
          this.snapshot.particleData.subarray(0, totalParticles * PARTICLE_STRIDE)
        );
      }
    }

    // Resolve lighting mood vectors by Time of Day & Weather
    const p = this.snapshot.period;
    const w = this.snapshot.weatherKind;
    const isRain = w === 'rain' || w === 'storm';
    const isSnow = w === 'snow';
    const winterSnowAmount = isSnow || (this.snapshot.seasonId === 'winter' && !isRain) ? 1.0 : 0.0;
    const periodIdx = p === 'dawn' ? 0 : p === 'dusk' ? 2 : p === 'night' ? 3 : 1;
    const weatherIdx = isRain ? 1 : (isSnow || this.snapshot.seasonId === 'winter') ? 2 : 0;

    let ambient: [number, number, number] = [1.03, 1.03, 1.01];
    let sunDir: [number, number, number] = [-0.42, -0.52, 0.74];
    let sunCol: [number, number, number] = [0.22, 0.20, 0.14];
    let winGlow = 0.20;

    if (p === 'dawn') {
      ambient = [1.00, 0.97, 0.92];
      sunDir = [0.68, -0.38, 0.62];
      sunCol = [0.30, 0.24, 0.15];
      winGlow = 0.30;
    } else if (p === 'dusk') {
      ambient = [0.92, 0.85, 0.89];
      sunDir = [-0.74, -0.35, 0.57];
      sunCol = [0.40, 0.26, 0.16];
      winGlow = 0.68;
    } else if (p === 'night') {
      // Bright, crystal-clear silver-blue moonlit evening (100% readable across the entire map!)
      ambient = winterSnowAmount > 0.5 ? [0.80, 0.87, 0.99] : [0.74, 0.81, 0.95];
      sunDir = [0.35, -0.55, 0.75];
      sunCol = [0.16, 0.22, 0.36];
      winGlow = 0.82;
    }

    if (isRain) {
      ambient = [ambient[0] * 0.92, ambient[1] * 0.94, ambient[2] * 0.97];
      sunCol = [sunCol[0] * 0.65, sunCol[1] * 0.68, sunCol[2] * 0.75];
      winGlow = Math.max(winGlow, 0.55);
    }

    const timeSec = nowMs * 0.001;
    let drawCalls = 0;
    const invZoomSafe = 1 / Math.max(0.15, cam.zoom);
    const renderCamX = cam.x - (overlay?.shakeX ?? 0) * invZoomSafe;
    const renderCamY = cam.y - (overlay?.shakeY ?? 0) * invZoomSafe;

    // Only run 4-pass Kawase HDR bloom when RGBA16F half-float FBO is active.
    // On mobile/touch RGBA8 FBOs, values clamp to <= 1.0 so BLOOM_EXTRACT_FS (threshold 1.12) outputs pure black.
    const useBloom = this.useHalfFloatFbo && profile.bloomEnabled && settings.bloomIntensity > 0.02;
    if (useBloom) {
      this.ensureRenderTargets(pixelW, pixelH);
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.sceneFbo);
    } else {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }

    gl.viewport(0, 0, pixelW, pixelH);
    gl.disable(gl.BLEND);

    // PASS 1: Atmospheric Sky Backdrop
    gl.useProgram(this.skyProg);
    gl.uniform1f(this.uLoc(this.skyProg, 'uTime'), timeSec);
    gl.uniform1i(this.uLoc(this.skyProg, 'uPeriod'), periodIdx);
    gl.uniform1i(this.uLoc(this.skyProg, 'uWeather'), weatherIdx);
    gl.bindVertexArray(this.emptyVao);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    drawCalls++;

    // PASS 2: Isometric Terrain + Cobblestone Paths + Dappled Cloud Shadows + Ground Light Pools
    const cloudShadowStrength =
      p === 'night' || winterSnowAmount > 0.5
        ? 0.0
        : isRain
          ? 0.055
          : w === 'cloudy'
            ? 0.13
            : p === 'day'
              ? 0.11
              : 0.095;
    if (this.snapshot.terrainCount > 0) {
      gl.useProgram(this.terrainProg);
      gl.uniform3f(this.uLoc(this.terrainProg, 'uCamera'), renderCamX, renderCamY, cam.zoom);
      gl.uniform2f(this.uLoc(this.terrainProg, 'uViewport'), cssW, cssH);
      gl.uniform1f(this.uLoc(this.terrainProg, 'uTime'), timeSec);
      gl.uniform1f(this.uLoc(this.terrainProg, 'uWinterSnow'), winterSnowAmount);
      gl.uniform1f(this.uLoc(this.terrainProg, 'uRainWetness'), isRain ? 1.0 : 0.0);
      gl.uniform1f(this.uLoc(this.terrainProg, 'uCloudShadowStrength'), cloudShadowStrength);
      gl.uniform3fv(this.uLoc(this.terrainProg, 'uAmbientTint'), ambient);
      gl.uniform1i(this.uLoc(this.terrainProg, 'uLightCount'), lc);
      if (lc > 0) {
        gl.uniform4fv(this.uLoc(this.terrainProg, 'uLightPosRad'), this.lightPosUniform);
        gl.uniform4fv(this.uLoc(this.terrainProg, 'uLightColInt'), this.lightColUniform);
      }
      gl.bindVertexArray(this.terrainVao);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, this.snapshot.terrainCount);
      drawCalls++;
    }

    // PASS 3: Refractive River Ottery Water + Sky/Cloud Reflection + Sun/Moon Glints + Caustics + SDF Foam + Interactive Ripples
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    if (this.snapshot.waterCount > 0) {
      const waterRefl = computeWaterReflectionUniforms(
        p,
        w,
        this.snapshot.seasonId,
        reducedMotion,
        this.waterReflScratch
      );
      gl.useProgram(this.waterProg);
      gl.uniform3f(this.uLoc(this.waterProg, 'uCamera'), renderCamX, renderCamY, cam.zoom);
      gl.uniform2f(this.uLoc(this.waterProg, 'uViewport'), cssW, cssH);
      gl.uniform1f(this.uLoc(this.waterProg, 'uTime'), reducedMotion ? 0 : timeSec);
      gl.uniform1f(this.uLoc(this.waterProg, 'uWinterSnow'), winterSnowAmount);
      gl.uniform3fv(this.uLoc(this.waterProg, 'uAmbientTint'), ambient);
      gl.uniform3fv(this.uLoc(this.waterProg, 'uSkyZenithColor'), waterRefl.skyZenith);
      gl.uniform3fv(this.uLoc(this.waterProg, 'uSkyReflectColor'), waterRefl.skyHorizon);
      gl.uniform3fv(this.uLoc(this.waterProg, 'uCloudReflectColor'), waterRefl.cloudReflect);
      gl.uniform3fv(this.uLoc(this.waterProg, 'uSunColor'), sunCol);
      gl.uniform3fv(this.uLoc(this.waterProg, 'uWaterSunDir'), waterRefl.sunDir);
      gl.uniform4f(
        this.uLoc(this.waterProg, 'uWaterWeatherParams'),
        waterRefl.rainAmount,
        waterRefl.frostSheen,
        waterRefl.glintStrength,
        waterRefl.motionScale
      );
      gl.uniform1i(
        this.uLoc(this.waterProg, 'uInteractorCount'),
        this.snapshot.interactorCount
      );
      if (this.snapshot.interactorCount > 0) {
        gl.uniform4fv(
          this.uLoc(this.waterProg, 'uInteractors'),
          this.snapshot.interactorData
        );
      }
      gl.uniform1i(this.uLoc(this.waterProg, 'uLightCount'), lc);
      if (lc > 0) {
        gl.uniform4fv(this.uLoc(this.waterProg, 'uLightPosRad'), this.lightPosUniform);
        gl.uniform4fv(this.uLoc(this.waterProg, 'uLightColInt'), this.lightColUniform);
      }
      gl.bindVertexArray(this.waterVao);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, this.snapshot.waterCount);
      drawCalls++;
    }

    // PASS 4: GPU Instanced Wind-Swaying & Proximity-Bending Meadow Grass + Wildflowers
    if (this.snapshot.grassCount > 0) {
      gl.useProgram(this.grassProg);
      gl.uniform3f(this.uLoc(this.grassProg, 'uCamera'), renderCamX, renderCamY, cam.zoom);
      gl.uniform2f(this.uLoc(this.grassProg, 'uViewport'), cssW, cssH);
      gl.uniform1f(this.uLoc(this.grassProg, 'uTime'), timeSec);
      gl.uniform1f(this.uLoc(this.grassProg, 'uWindStrength'), settings.windStrength);
      gl.uniform1f(this.uLoc(this.grassProg, 'uWinterSnow'), winterSnowAmount);
      gl.uniform3fv(this.uLoc(this.grassProg, 'uAmbientTint'), ambient);
      gl.uniform3fv(this.uLoc(this.grassProg, 'uSunColor'), sunCol);
      gl.uniform1i(
        this.uLoc(this.grassProg, 'uInteractorCount'),
        this.snapshot.interactorCount
      );
      if (this.snapshot.interactorCount > 0) {
        gl.uniform4fv(
          this.uLoc(this.grassProg, 'uInteractors'),
          this.snapshot.interactorData
        );
      }
      gl.uniform1i(this.uLoc(this.grassProg, 'uLightCount'), lc);
      if (lc > 0) {
        gl.uniform4fv(this.uLoc(this.grassProg, 'uLightPosRad'), this.lightPosUniform);
        gl.uniform4fv(this.uLoc(this.grassProg, 'uLightColInt'), this.lightColUniform);
      }
      gl.bindVertexArray(this.grassVao);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, this.snapshot.grassCount);
      drawCalls++;
    }

    // PASS 5: Unified IsoSceneSortedPass (Projected Shadows + 2.5D Normal-Lit Sprites via TEXTURE_2D_ARRAY)
    if (this.snapshot.sceneCount > 0) {
      // Premultiplied alpha blending eliminates dark bilinear fringes around roofs & trees!
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.albedoArrayTex);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.normalEmissiveArrayTex);
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, this.uvTableTex);

      gl.bindVertexArray(this.sceneVao);

      // 5a. Dynamic Sun-Angle Projected Ground Shadows (zero per-frame GC allocations, reduced-motion aware)
      const sunShadow = computeSunShadowTransform(
        resolveSimTimeOfDayHours(sim, nowMs, reducedMotion),
        this.sunShadowScratch
      );
      const winterShadowMix = winterSnowAmount * 0.45;
      this.shadowTintUniform[0] = sunShadow.tintR * (1 - winterShadowMix) + 0.08 * winterShadowMix;
      this.shadowTintUniform[1] = sunShadow.tintG * (1 - winterShadowMix) + 0.14 * winterShadowMix;
      this.shadowTintUniform[2] = sunShadow.tintB * (1 - winterShadowMix) + 0.24 * winterShadowMix;
      const shadowAlphaScale =
        Math.max(0.18, Math.min(0.46, sunShadow.alpha * 1.48)) * (winterSnowAmount > 0.5 ? 0.78 : 1.0);

      gl.useProgram(this.shadowProg);
      gl.uniform3f(this.uLoc(this.shadowProg, 'uCamera'), renderCamX, renderCamY, cam.zoom);
      gl.uniform2f(this.uLoc(this.shadowProg, 'uViewport'), cssW, cssH);
      gl.uniform1i(this.uLoc(this.shadowProg, 'uAlbedo'), 0);
      gl.uniform1i(this.uLoc(this.shadowProg, 'uUvTable'), 2);
      gl.uniform2f(
        this.uLoc(this.shadowProg, 'uShadowSkew'),
        sunShadow.dx,
        sunShadow.dy
      );
      gl.uniform1f(this.uLoc(this.shadowProg, 'uShadowLengthScale'), sunShadow.lengthScale);
      gl.uniform1f(this.uLoc(this.shadowProg, 'uShadowAlphaScale'), shadowAlphaScale);
      gl.uniform1f(this.uLoc(this.shadowProg, 'uTime'), timeSec);
      gl.uniform1f(
        this.uLoc(this.shadowProg, 'uWindStrength'),
        reducedMotion ? 0.0 : settings.windStrength
      );
      gl.uniform3fv(this.uLoc(this.shadowProg, 'uShadowTint'), this.shadowTintUniform);
      this.drawInstancedSceneRange(0, this.snapshot.sceneCount);
      drawCalls++;

      // 5b. Range-Sliced IsoSceneSortedPass with Interleaved Articulated Spine 2D Slots
      // Uniforms live per-program in WebGL2: upload frame-invariant scene uniforms ONCE, then rebind VAO/program only on slice switches!
      gl.useProgram(this.sceneProg);
      gl.uniform3f(this.uLoc(this.sceneProg, 'uCamera'), renderCamX, renderCamY, cam.zoom);
      gl.uniform2f(this.uLoc(this.sceneProg, 'uViewport'), cssW, cssH);
      gl.uniform1i(this.uLoc(this.sceneProg, 'uAlbedo'), 0);
      gl.uniform1i(this.uLoc(this.sceneProg, 'uNormalEmissive'), 1);
      gl.uniform1i(this.uLoc(this.sceneProg, 'uUvTable'), 2);
      gl.uniform1f(this.uLoc(this.sceneProg, 'uTime'), timeSec);
      gl.uniform1f(this.uLoc(this.sceneProg, 'uWindStrength'), settings.windStrength);
      gl.uniform3fv(this.uLoc(this.sceneProg, 'uAmbientTint'), ambient);
      gl.uniform3fv(this.uLoc(this.sceneProg, 'uSunDir'), sunDir);
      gl.uniform3fv(this.uLoc(this.sceneProg, 'uSunColor'), sunCol);
      gl.uniform1f(this.uLoc(this.sceneProg, 'uNormalStrength'), settings.normalStrength);
      gl.uniform1f(this.uLoc(this.sceneProg, 'uWindowGlowStrength'), winGlow);
      gl.uniform1f(this.uLoc(this.sceneProg, 'uWinterSnow'), winterSnowAmount);
      gl.uniform1f(this.uLoc(this.sceneProg, 'uRainWetness'), isRain ? 1.0 : 0.0);
      gl.uniform1i(this.uLoc(this.sceneProg, 'uLightCount'), lc);
      if (lc > 0) {
        gl.uniform4fv(this.uLoc(this.sceneProg, 'uLightPosRad'), this.lightPosUniform);
        gl.uniform4fv(this.uLoc(this.sceneProg, 'uLightColInt'), this.lightColUniform);
      }

      const sliceCount = buildIsoSceneRangeSlices(
        this.snapshot.sceneCount,
        this.snapshot.skeletalSortedIndices,
        this.snapshot.skeletalCount,
        this.rangeSlices
      );
      let sceneStateBound = true;
      for (let sIdx = 0; sIdx < sliceCount; sIdx++) {
        const seg = this.rangeSlices[sIdx];
        if (seg.kind === 'instanced_range') {
          if (!sceneStateBound) {
            gl.useProgram(this.sceneProg);
            gl.bindVertexArray(this.sceneVao);
            sceneStateBound = true;
          }
          this.drawInstancedSceneRange(seg.firstInstance, seg.instanceCount);
          drawCalls++;
        } else {
          const pose = this.snapshot.skeletalPoses[seg.skeletalSlotIndex];
          if (pose) {
            this.spineAdapter.renderArticulatedSlot(
              pose,
              renderCamX,
              renderCamY,
              cam.zoom,
              cssW,
              cssH,
              timeSec,
              ambient,
              this.albedoArrayTex,
              this.uvTableTex
            );
            sceneStateBound = false;
            drawCalls++;
          }
        }
      }
    }

    // PASS 6: Unified Dual-Blend Premultiplied Particle Sprite-Sheet Atlas
    // (Footprints, Billowing Chimney Smoke, Crystalline Snow, Spring Petals, Autumn Leaves + Additive HDR Fireflies in 1 draw call!)
    if (this.snapshot.particleCount > 0) {
      const snowParticles = winterSnowAmount > 0.5 || isSnow;
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(this.particleProg);
      gl.uniform3f(this.uLoc(this.particleProg, 'uCamera'), renderCamX, renderCamY, cam.zoom);
      gl.uniform2f(this.uLoc(this.particleProg, 'uViewport'), cssW, cssH);
      gl.uniform1f(this.uLoc(this.particleProg, 'uIsSnow'), snowParticles ? 1.0 : 0.0);
      gl.uniform1f(this.uLoc(this.particleProg, 'uWinterSnow'), winterSnowAmount);
      gl.uniform1f(
        this.uLoc(this.particleProg, 'uHasParticleAtlas'),
        this.particleAtlasReady && this.particleAtlasTex ? 1.0 : 0.0
      );
      if (this.particleAtlasReady && this.particleAtlasTex) {
        gl.activeTexture(gl.TEXTURE4);
        gl.bindTexture(gl.TEXTURE_2D, this.particleAtlasTex);
        gl.uniform1i(this.uLoc(this.particleProg, 'uParticleAtlas'), 4);
      }
      gl.bindVertexArray(this.particleVao);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, this.snapshot.particleCount);
      gl.activeTexture(gl.TEXTURE0);
      drawCalls++;
    }

    // PASS 7: Dual-Pass Kawase HDR Bloom + ACES Filmic Tonemapping
    if (useBloom && this.sceneColorTex && this.bloomFboA && this.bloomFboB && this.bloomTexA && this.bloomTexB) {
      gl.disable(gl.BLEND);
      const bw = Math.max(2, pixelW >> 1);
      const bh = Math.max(2, pixelH >> 1);
      gl.bindVertexArray(this.emptyVao);

      // 7a. Extract HDR highlights
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.bloomFboA);
      gl.viewport(0, 0, bw, bh);
      gl.useProgram(this.bloomExtractProg);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, this.sceneColorTex);
      gl.uniform1i(this.uLoc(this.bloomExtractProg, 'uScene'), 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      drawCalls++;

      // 7b. Kawase Ping-Pong Blur (2 wide passes)
      gl.useProgram(this.bloomBlurProg);
      gl.uniform1i(this.uLoc(this.bloomBlurProg, 'uTex'), 0);

      gl.bindFramebuffer(gl.FRAMEBUFFER, this.bloomFboB);
      gl.bindTexture(gl.TEXTURE_2D, this.bloomTexA);
      gl.uniform2f(this.uLoc(this.bloomBlurProg, 'uOffset'), 1.5 / bw, 1.5 / bh);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      drawCalls++;

      gl.bindFramebuffer(gl.FRAMEBUFFER, this.bloomFboA);
      gl.bindTexture(gl.TEXTURE_2D, this.bloomTexB);
      gl.uniform2f(this.uLoc(this.bloomBlurProg, 'uOffset'), 3.2 / bw, 3.2 / bh);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      drawCalls++;

      // 7c. Composite Scene + HDR Bloom -> Screen with ACES Filmic Curve
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, pixelW, pixelH);
      gl.useProgram(this.compositeProg);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, this.sceneColorTex);
      gl.uniform1i(this.uLoc(this.compositeProg, 'uScene'), 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, this.bloomTexA);
      gl.uniform1i(this.uLoc(this.compositeProg, 'uBloom'), 1);
      gl.uniform1f(
        this.uLoc(this.compositeProg, 'uBloomIntensity'),
        settings.bloomIntensity
      );
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      drawCalls++;
    }

    gl.bindVertexArray(null);

    const activeLayers = this.shelf.layer + 1;
    // Honest GPU VRAM accounting: full immutable texStorage3D allocation (albedo mipmaps + half-res normals) + active FBOs
    const fboBytesPerPx = this.useHalfFloatFbo ? 8 : 4;
    const fboMb = useBloom
      ? ((pixelW * pixelH * 1.5 * fboBytesPerPx) / (1024 * 1024))
      : 0;

    this.stats = {
      backend: 'webgl2',
      fps: this.currentFps,
      cpuCollectMs: Number(cpuCollectMs.toFixed(2)),
      drawCalls,
      terrainTiles: this.snapshot.terrainCount,
      waterTiles: this.snapshot.waterCount,
      grassInstances: this.snapshot.grassCount,
      sortedSprites: this.snapshot.sceneCount,
      particleInstances: this.snapshot.particleCount,
      activeLights: lc,
      atlasLayers: activeLayers,
      atlasSpritesPacked: this.nextSpriteId,
      vramEstimateMb: Number((this.atlasBudget.allocatedAtlasVramMb + fboMb).toFixed(1)),
    };
  }

  public destroy(): void {
    this.destroyed = true;
    this.atlasLoadEpoch += 1;
    this.bakedAtlasLoading = false;
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    this.reducedMotionMq?.removeEventListener?.('change', this.handleReducedMotionChange);
    this.reducedMotionMq = null;
    this.snapshot.destroy();
    this.materialMaps.clearCache();
    this.uploadScratchCanvas.width = 1;
    this.uploadScratchCanvas.height = 1;
    const gl = this.gl;
    this.spineAdapter.destroy();
    gl.deleteProgram(this.bakeNormalProg);
    gl.deleteProgram(this.skyProg);
    gl.deleteProgram(this.terrainProg);
    gl.deleteProgram(this.waterProg);
    gl.deleteProgram(this.grassProg);
    gl.deleteProgram(this.shadowProg);
    gl.deleteProgram(this.sceneProg);
    gl.deleteProgram(this.particleProg);
    gl.deleteProgram(this.bloomExtractProg);
    gl.deleteProgram(this.bloomBlurProg);
    gl.deleteProgram(this.compositeProg);
    gl.deleteVertexArray(this.emptyVao);
    gl.deleteVertexArray(this.terrainVao);
    gl.deleteVertexArray(this.waterVao);
    gl.deleteVertexArray(this.grassVao);
    gl.deleteVertexArray(this.sceneVao);
    gl.deleteVertexArray(this.particleVao);
    gl.deleteBuffer(this.diamondBuf);
    gl.deleteBuffer(this.uprightBuf);
    gl.deleteBuffer(this.centeredBuf);
    gl.deleteBuffer(this.terrainInstanceBuf);
    gl.deleteBuffer(this.waterInstanceBuf);
    gl.deleteBuffer(this.grassInstanceBuf);
    gl.deleteBuffer(this.sceneInstanceBuf);
    gl.deleteBuffer(this.particleInstanceBuf);
    gl.deleteTexture(this.albedoArrayTex);
    gl.deleteTexture(this.normalEmissiveArrayTex);
    gl.deleteTexture(this.uvTableTex);
    if (this.particleAtlasTex) {
      gl.deleteTexture(this.particleAtlasTex);
      this.particleAtlasTex = null;
    }
    if (this.sceneColorTex) gl.deleteTexture(this.sceneColorTex);
    if (this.bloomTexA) gl.deleteTexture(this.bloomTexA);
    if (this.bloomTexB) gl.deleteTexture(this.bloomTexB);
    gl.deleteFramebuffer(this.bakeFbo);
    if (this.sceneFbo) gl.deleteFramebuffer(this.sceneFbo);
    if (this.bloomFboA) gl.deleteFramebuffer(this.bloomFboA);
    if (this.bloomFboB) gl.deleteFramebuffer(this.bloomFboB);
    this.gpuDevice.destroy();
  }
}
