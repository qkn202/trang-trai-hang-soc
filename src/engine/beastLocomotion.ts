/**
 * Lifelike 4-frame beast locomotion & wander/graze state machine for Trang Trại Hang Sóc.
 *
 * Shared zero-GC animation evaluator consumed identically by:
 *  - WebGL2 2.5D GPU renderer (`src/render/worldSnapshot.ts`)
 *  - Canvas 2D fallback renderer (`src/engine/renderBuildings.ts`)
 *  - Escaped creatures (`src/engine/renderEntitiesAndWeather.ts`)
 *  - Roaming companion pet (`src/engine/renderer.ts`)
 *  - Footstep grass/dust micro-overlay (`src/engine/hayDayWorldOverlay.ts`)
 */

export type BeastGaitKind =
  | 'quadruped'
  | 'biped_strut'
  | 'hop_waddle'
  | 'scurry'
  | 'wing_glide';

export interface BeastAnimationSet {
  readonly baseKey: string;
  readonly idleKey: string;
  readonly actionKey: string;
  readonly walkFrames: readonly [string, string, string, string];
  readonly idleFacingLeft: boolean;
  readonly actionFacingLeft: boolean;
  readonly walkFacingLeft: boolean;
  readonly gaitKind: BeastGaitKind;
  /** World-pixel distance covered per complete 4-frame gait cycle (prevents foot-sliding). */
  readonly stridePx: number;
  /** Segment duration (seconds) combining one wander leg + one calm pause/action. */
  readonly segmentSec: number;
  /** Fraction of each segment spent actively walking vs pausing to graze/peck/play. */
  readonly walkFraction: number;
  /** Vertical stride bounce height in world pixels. */
  readonly bobAmpPx: number;
  /** Subtle organic body tilt amplitude in radians during stride. */
  readonly tiltRad: number;
  /** Persistent hover altitude above ground shadow (0 for grounded beasts, >0 for flying phoenixes). */
  readonly hoverAltitudePx: number;
  /** Optional scale multiplier during walk poses to preserve body volume between sitting idle and horizontal trot. */
  readonly walkScaleMult?: number;
}

export interface BeastLocomotionPose {
  /** World offset relative to enclosure anchor center (world pixels). */
  offsetX: number;
  offsetY: number;
  /** Vertical bounce/hover lift in world pixels (subtract from ground Y). */
  liftY: number;
  /** Sprite key to draw (`_walk1..4`, `idleKey`, or `actionKey`). */
  spriteKey: string;
  /** Whether the selected sprite must be horizontally mirrored to face its movement direction. */
  flipX: boolean;
  /** True when the animal is facing left in screen space. */
  facingLeft: boolean;
  /** Area-preserving stride squash/stretch multipliers. */
  scaleX: number;
  scaleY: number;
  /** Subtle stride lean/pitch rotation in radians. */
  rotRad: number;
  /** Ground contact shadow scale (shrinks smoothly at hop/flight apex). */
  shadowScale: number;
  /** True during active walking/gliding phase; false when planted grazing/resting. */
  isWalking: boolean;
  /** Continuous [0..1) phase within the 4-frame stride cycle (for synchronized footfall dust). */
  strideCyclePhase: number;
  /** Integer footfall step index (increments twice per 4-frame cycle on contact beats). */
  stepIndex: number;
}

export function createBeastLocomotionPose(): BeastLocomotionPose {
  return {
    offsetX: 0,
    offsetY: 0,
    liftY: 0,
    spriteKey: 'beast_hen',
    flipX: false,
    facingLeft: false,
    scaleX: 1,
    scaleY: 1,
    rotRad: 0,
    shadowScale: 0.72,
    isWalking: false,
    strideCyclePhase: 0,
    stepIndex: 0,
  };
}

function makeWalkFrames(baseKey: string): readonly [string, string, string, string] {
  return [
    `${baseKey}_walk1`,
    `${baseKey}_walk2`,
    `${baseKey}_walk3`,
    `${baseKey}_walk4`,
  ] as const;
}

export const BEAST_ANIMATION_SETS: Readonly<Record<string, BeastAnimationSet>> = {
  beast_hen: {
    baseKey: 'beast_hen',
    idleKey: 'beast_hen',
    actionKey: 'beast_hen_peck',
    walkFrames: makeWalkFrames('beast_hen'),
    idleFacingLeft: false,
    actionFacingLeft: false,
    walkFacingLeft: false,
    gaitKind: 'biped_strut',
    stridePx: 20,
    segmentSec: 5.4,
    walkFraction: 0.56,
    bobAmpPx: 2.3,
    tiltRad: 0.036,
    hoverAltitudePx: 0,
  },
  beast_sheep: {
    baseKey: 'beast_sheep',
    idleKey: 'beast_sheep',
    actionKey: 'beast_sheep_graze',
    walkFrames: makeWalkFrames('beast_sheep'),
    idleFacingLeft: false,
    actionFacingLeft: false,
    walkFacingLeft: false,
    gaitKind: 'quadruped',
    stridePx: 26,
    segmentSec: 6.8,
    walkFraction: 0.54,
    bobAmpPx: 1.9,
    tiltRad: 0.024,
    hoverAltitudePx: 0,
  },
  beast_cow: {
    baseKey: 'beast_cow',
    idleKey: 'beast_cow',
    actionKey: 'beast_cow_graze',
    walkFrames: makeWalkFrames('beast_cow'),
    idleFacingLeft: false,
    actionFacingLeft: false,
    walkFacingLeft: false,
    gaitKind: 'quadruped',
    stridePx: 30,
    segmentSec: 7.6,
    walkFraction: 0.52,
    bobAmpPx: 1.6,
    tiltRad: 0.02,
    hoverAltitudePx: 0,
  },
  beast_puffskein: {
    baseKey: 'beast_puffskein',
    idleKey: 'beast_puffskein',
    actionKey: 'beast_puffskein_bounce',
    walkFrames: makeWalkFrames('beast_puffskein'),
    idleFacingLeft: false,
    actionFacingLeft: false,
    walkFacingLeft: false,
    gaitKind: 'hop_waddle',
    stridePx: 22,
    segmentSec: 5.2,
    walkFraction: 0.62,
    bobAmpPx: 3.8,
    tiltRad: 0.045,
    hoverAltitudePx: 0,
  },
  beast_niffler: {
    baseKey: 'beast_niffler',
    idleKey: 'beast_niffler',
    actionKey: 'beast_niffler_play',
    walkFrames: makeWalkFrames('beast_niffler'),
    idleFacingLeft: false,
    actionFacingLeft: false,
    walkFacingLeft: false,
    gaitKind: 'scurry',
    stridePx: 22,
    segmentSec: 5.0,
    walkFraction: 0.62,
    bobAmpPx: 2.0,
    tiltRad: 0.032,
    hoverAltitudePx: 0,
    walkScaleMult: 1.16,
  },
  beast_hippogriff: {
    baseKey: 'beast_hippogriff',
    idleKey: 'beast_hippogriff',
    actionKey: 'beast_hippogriff_bow',
    walkFrames: makeWalkFrames('beast_hippogriff'),
    idleFacingLeft: false,
    actionFacingLeft: false,
    walkFacingLeft: false,
    gaitKind: 'quadruped',
    stridePx: 32,
    segmentSec: 7.2,
    walkFraction: 0.58,
    bobAmpPx: 2.2,
    tiltRad: 0.022,
    hoverAltitudePx: 0,
  },
  beast_thestral: {
    baseKey: 'beast_thestral',
    idleKey: 'beast_thestral',
    actionKey: 'beast_thestral_wings',
    walkFrames: makeWalkFrames('beast_thestral'),
    idleFacingLeft: false,
    actionFacingLeft: false,
    walkFacingLeft: false,
    gaitKind: 'quadruped',
    stridePx: 30,
    segmentSec: 6.6,
    walkFraction: 0.6,
    bobAmpPx: 2.4,
    tiltRad: 0.024,
    hoverAltitudePx: 0,
  },
  beast_unicorn: {
    baseKey: 'beast_unicorn',
    idleKey: 'beast_unicorn',
    actionKey: 'beast_unicorn_prance',
    walkFrames: makeWalkFrames('beast_unicorn'),
    idleFacingLeft: false,
    actionFacingLeft: false,
    walkFacingLeft: false,
    gaitKind: 'quadruped',
    stridePx: 28,
    segmentSec: 6.4,
    walkFraction: 0.6,
    bobAmpPx: 2.6,
    tiltRad: 0.026,
    hoverAltitudePx: 0,
  },
  beast_phoenix: {
    baseKey: 'beast_phoenix',
    idleKey: 'beast_phoenix',
    actionKey: 'beast_phoenix_soar',
    walkFrames: makeWalkFrames('beast_phoenix'),
    idleFacingLeft: true,
    actionFacingLeft: true,
    walkFacingLeft: false,
    gaitKind: 'wing_glide',
    stridePx: 28,
    segmentSec: 5.8,
    walkFraction: 0.78,
    bobAmpPx: 4.5,
    tiltRad: 0.04,
    hoverAltitudePx: 8.5,
  },
  beast_dragon: {
    baseKey: 'beast_dragon',
    idleKey: 'beast_dragon',
    actionKey: 'beast_dragon_roar',
    walkFrames: makeWalkFrames('beast_dragon'),
    idleFacingLeft: false,
    actionFacingLeft: false,
    walkFacingLeft: false,
    gaitKind: 'quadruped',
    stridePx: 30,
    segmentSec: 6.8,
    walkFraction: 0.56,
    bobAmpPx: 2.0,
    tiltRad: 0.024,
    hoverAltitudePx: 0,
  },
  beast_yule_phoenix: {
    baseKey: 'beast_yule_phoenix',
    idleKey: 'beast_yule_phoenix',
    actionKey: 'beast_yule_phoenix_soar',
    walkFrames: makeWalkFrames('beast_yule_phoenix'),
    idleFacingLeft: false,
    actionFacingLeft: false,
    walkFacingLeft: false,
    gaitKind: 'wing_glide',
    stridePx: 28,
    segmentSec: 5.6,
    walkFraction: 0.78,
    bobAmpPx: 4.2,
    tiltRad: 0.038,
    hoverAltitudePx: 8.0,
  },
  beast_yule_unicorn: {
    baseKey: 'beast_yule_unicorn',
    idleKey: 'beast_yule_unicorn',
    actionKey: 'beast_yule_unicorn_prance',
    walkFrames: makeWalkFrames('beast_yule_unicorn'),
    idleFacingLeft: true,
    actionFacingLeft: true,
    walkFacingLeft: false,
    gaitKind: 'quadruped',
    stridePx: 28,
    segmentSec: 6.4,
    walkFraction: 0.6,
    bobAmpPx: 2.5,
    tiltRad: 0.026,
    hoverAltitudePx: 0,
  },
  beast_yule_dragon: {
    baseKey: 'beast_yule_dragon',
    idleKey: 'beast_yule_dragon',
    actionKey: 'beast_yule_dragon_puff',
    walkFrames: makeWalkFrames('beast_yule_dragon'),
    idleFacingLeft: true,
    actionFacingLeft: true,
    walkFacingLeft: false,
    gaitKind: 'biped_strut',
    stridePx: 22,
    segmentSec: 5.8,
    walkFraction: 0.58,
    bobAmpPx: 2.6,
    tiltRad: 0.035,
    hoverAltitudePx: 0,
  },
  beast_vn_bac_ha_dog: {
    baseKey: 'beast_vn_bac_ha_dog',
    idleKey: 'beast_vn_bac_ha_dog',
    actionKey: 'beast_vn_bac_ha_dog_wag',
    walkFrames: makeWalkFrames('beast_vn_bac_ha_dog'),
    idleFacingLeft: true,
    actionFacingLeft: true,
    walkFacingLeft: false,
    gaitKind: 'quadruped',
    stridePx: 25,
    segmentSec: 5.6,
    walkFraction: 0.62,
    bobAmpPx: 2.4,
    tiltRad: 0.03,
    hoverAltitudePx: 0,
  },
  beast_vn_tabby_cat: {
    baseKey: 'beast_vn_tabby_cat',
    idleKey: 'beast_vn_tabby_cat',
    actionKey: 'beast_vn_tabby_cat_play',
    walkFrames: makeWalkFrames('beast_vn_tabby_cat'),
    idleFacingLeft: true,
    actionFacingLeft: true,
    walkFacingLeft: false,
    gaitKind: 'quadruped',
    stridePx: 24,
    segmentSec: 6.0,
    walkFraction: 0.58,
    bobAmpPx: 2.1,
    tiltRad: 0.028,
    hoverAltitudePx: 0,
  },
  beast_vn_brocade_calf: {
    baseKey: 'beast_vn_brocade_calf',
    idleKey: 'beast_vn_brocade_calf',
    actionKey: 'beast_vn_brocade_calf_graze',
    walkFrames: makeWalkFrames('beast_vn_brocade_calf'),
    idleFacingLeft: true,
    actionFacingLeft: true,
    walkFacingLeft: false,
    gaitKind: 'quadruped',
    stridePx: 29,
    segmentSec: 7.4,
    walkFraction: 0.54,
    bobAmpPx: 1.8,
    tiltRad: 0.022,
    hoverAltitudePx: 0,
  },
  beast_vn_scarf_hen: {
    baseKey: 'beast_vn_scarf_hen',
    idleKey: 'beast_vn_scarf_hen',
    actionKey: 'beast_vn_scarf_hen_peck',
    walkFrames: makeWalkFrames('beast_vn_scarf_hen'),
    idleFacingLeft: true,
    actionFacingLeft: false,
    walkFacingLeft: false,
    gaitKind: 'biped_strut',
    stridePx: 21,
    segmentSec: 5.6,
    walkFraction: 0.56,
    bobAmpPx: 2.4,
    tiltRad: 0.035,
    hoverAltitudePx: 0,
  },
};

export const ALL_BEAST_WALK_SPRITE_KEYS: readonly string[] = Object.values(
  BEAST_ANIMATION_SETS
).flatMap((set) => set.walkFrames);

export function getBeastAnimationSet(baseOrAnyKey: string): BeastAnimationSet | undefined {
  const direct = BEAST_ANIMATION_SETS[baseOrAnyKey];
  if (direct) return direct;
  // Normalize `_walk1..4` or action suffix back to baseKey
  const stripped = baseOrAnyKey.replace(
    /(_walk[1-4]|_peck|_graze|_bounce|_play|_bow|_wings|_prance|_soar|_roar|_puff|_wag)$/,
    ''
  );
  return BEAST_ANIMATION_SETS[stripped];
}

export function resolveSanctuaryBeastBaseKey(itemId: string): string | null {
  if (itemId === 'hippogriff_glade') return 'beast_hippogriff';
  if (itemId === 'thestral_grove') return 'beast_thestral';
  if (itemId === 'unicorn_glade') return 'beast_unicorn';
  if (itemId === 'phoenix_perch') return 'beast_phoenix';
  if (itemId === 'dragon_lair') return 'beast_dragon';
  if (itemId === 'hagrid_bowtruckle') return null;
  return 'beast_niffler';
}

export function resolveEscapedSpeciesBaseKey(species: string): string {
  if (species === 'dragon') return 'beast_dragon';
  if (species === 'hippogriff') return 'beast_hippogriff';
  if (species === 'unicorn') return 'beast_unicorn';
  if (species === 'thestral') return 'beast_thestral';
  if (species === 'phoenix') return 'beast_phoenix';
  return 'beast_niffler';
}

function hashUnit(seed: number, step: number): number {
  const x = Math.sin(seed * 127.1 + step * 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

/** Smoothstart/smoothstop ease (C1 continuous, zero sudden velocity snaps). */
function smoothstep01(t: number): number {
  const c = t <= 0 ? 0 : t >= 1 ? 1 : t;
  return c * c * (3 - 2 * c);
}

/** Derivative of smoothstep01 (`6 * t * (1 - t)`), peak 1.5 at mid-walk. */
function smoothstepDeriv01(t: number): number {
  if (t <= 0 || t >= 1) return 0;
  return 6 * t * (1 - t);
}

/** Deterministic waypoint inside an elliptical enclosure with guaranteed horizontal travel. */
function waypointForSegment(
  seed: number,
  segIdx: number,
  spanX: number,
  spanY: number
): { x: number; y: number } {
  const u1 = hashUnit(seed, segIdx * 2 + 1);
  const u2 = hashUnit(seed, segIdx * 2 + 2);
  // Alternate left/right hemisphere slightly on even/odd segments so animals actually stroll across their pen!
  const sideSign = segIdx % 2 === 0 ? -1 : 1;
  const xMag = 0.28 + u1 * 0.68;
  const x = sideSign * xMag * spanX;
  const y = (u2 * 2 - 1) * 0.85 * spanY;
  return { x, y };
}

/**
 * Evaluates a lifelike, zero-GC walking + pausing/grazing pose for any animal inside a
 * pasture plot or magical creature sanctuary.
 */
export function evaluateBeastLocomotion(
  baseKey: string,
  nowMs: number,
  seed: number,
  spanX: number,
  spanY: number,
  isNightDoze: boolean,
  reducedMotion: boolean,
  out: BeastLocomotionPose
): BeastLocomotionPose {
  const set = getBeastAnimationSet(baseKey) ?? BEAST_ANIMATION_SETS.beast_hen;
  const tSec = nowMs * 0.001;

  // Reduced-motion accessibility: calm grounded idle pose with no camera/sprite motion
  if (reducedMotion) {
    const rest = waypointForSegment(seed, 0, spanX * 0.45, spanY * 0.45);
    const wantsLeft = seed % 2 === 1;
    out.offsetX = rest.x;
    out.offsetY = rest.y;
    out.liftY = set.hoverAltitudePx;
    out.spriteKey = set.idleKey;
    out.facingLeft = wantsLeft;
    out.flipX = wantsLeft !== set.idleFacingLeft;
    out.scaleX = 1;
    out.scaleY = 1;
    out.rotRad = 0;
    out.shadowScale = set.hoverAltitudePx > 0 ? 0.56 : 0.72;
    out.isWalking = false;
    out.strideCyclePhase = 0;
    out.stepIndex = 0;
    return out;
  }

  // Nighttime peaceful sleep/doze (grounded livestock settle calmly & breathe softly; phoenixes gently hover)
  if (isNightDoze && set.gaitKind !== 'wing_glide') {
    const rest = waypointForSegment(seed, Math.floor(seed) & 3, spanX * 0.55, spanY * 0.55);
    const wantsLeft = hashUnit(seed, 99) < 0.5;
    const breath = Math.sin(tSec * 1.6 + seed * 1.7) * 0.022;
    out.offsetX = rest.x;
    out.offsetY = rest.y;
    out.liftY = 0;
    out.spriteKey = set.idleKey;
    out.facingLeft = wantsLeft;
    out.flipX = wantsLeft !== set.idleFacingLeft;
    out.scaleX = 1 - breath * 0.7;
    out.scaleY = 1 + breath;
    out.rotRad = 0;
    out.shadowScale = 0.74;
    out.isWalking = false;
    out.strideCyclePhase = 0;
    out.stepIndex = 0;
    return out;
  }

  // Organic per-individual timing offset so two animals in the same pen never march in lockstep
  const timeOffset = hashUnit(seed, 7) * set.segmentSec * 2.5;
  const speedJitter = 0.92 + hashUnit(seed, 13) * 0.16;
  const effSegSec = set.segmentSec / speedJitter;
  const shifted = (tSec + timeOffset) / effSegSec;
  const segIdx = Math.floor(shifted);
  const segU = shifted - segIdx;

  const p0 = waypointForSegment(seed, segIdx, spanX, spanY);
  const p1 = waypointForSegment(seed, segIdx + 1, spanX, spanY);
  const dx = p1.x - p0.x;
  const dy = p1.y - p0.y;
  const segDist = Math.hypot(dx, dy);

  // Determine facing from horizontal direction of travel (preserve consistent heading into pause)
  const wantsLeft = dx < -0.5 ? true : dx > 0.5 ? false : hashUnit(seed, segIdx + 31) < 0.5;

  if (segU < set.walkFraction) {
    // --- ACTIVE WALKING / GLIDING PHASE ---
    const walkU = segU / set.walkFraction;
    const eased = smoothstep01(walkU);
    const speedFactor = smoothstepDeriv01(walkU); // 0 at endpoints, 1.5 mid-stride

    // Gentle subtle curved arc so paths feel natural rather than ruler-straight
    const curveSign = segIdx % 2 === 0 ? 1 : -1;
    const curveOffset = Math.sin(walkU * Math.PI) * Math.min(spanY * 0.28, 7) * curveSign;

    out.offsetX = p0.x + dx * eased;
    out.offsetY = p0.y + dy * eased + curveOffset;
    out.facingLeft = wantsLeft;
    out.isWalking = true;

    if (set.gaitKind === 'wing_glide') {
      // Flying creatures beat their wings continuously at natural frequency synced to travel
      const flapCycles = tSec * 1.75 + hashUnit(seed, 3);
      const cyclePhase = flapCycles - Math.floor(flapCycles);
      const frameIdx = Math.floor(cyclePhase * 4) & 3;
      const wingArc = Math.sin(cyclePhase * Math.PI * 2);
      out.spriteKey = set.walkFrames[frameIdx];
      out.flipX = wantsLeft !== set.walkFacingLeft;
      out.liftY = set.hoverAltitudePx + wingArc * set.bobAmpPx;
      out.scaleX = 1 + wingArc * 0.025;
      out.scaleY = 1 - wingArc * 0.02;
      out.rotRad = (wantsLeft ? -1 : 1) * (0.04 * speedFactor + wingArc * set.tiltRad);
      out.shadowScale = Math.max(0.42, 0.62 - (out.liftY / 28) * 0.16);
      out.strideCyclePhase = cyclePhase;
      out.stepIndex = Math.floor(flapCycles * 2);
      return out;
    }

    // Grounded locomotion: lock 4-frame stride strictly to traveled ground distance (+ gentle min cadence)
    const distSoFar = segDist * eased;
    const minCadenceCycles = walkU * effSegSec * set.walkFraction * 1.35;
    const distCycles = distSoFar / Math.max(12, set.stridePx);
    const cycles = Math.max(distCycles, minCadenceCycles);
    const cyclePhase = cycles - Math.floor(cycles);
    const frameIdx = Math.floor(cyclePhase * 4) & 3;
    const strideAngle = cyclePhase * Math.PI * 2;
    // Two peaks per 4-frame cycle: contact on frames 0 & 2 (bob=0), passing up-step on frames 1 & 3 (bob=max)
    const passingLift = Math.abs(Math.sin(strideAngle));
    const intensity = Math.min(1, 0.35 + speedFactor * 0.65);

    out.spriteKey = set.walkFrames[frameIdx];
    out.flipX = wantsLeft !== set.walkFacingLeft;
    out.liftY = passingLift * set.bobAmpPx * intensity;

    // Area-preserving squash on footfall contact, slight stretch at passing apex
    const squashAmp = set.gaitKind === 'hop_waddle' ? 0.055 : 0.024;
    const sq = (passingLift - 0.5) * 2 * squashAmp * intensity;
    const walkMult = set.walkScaleMult ?? 1;
    out.scaleX = (1 - sq) * walkMult;
    out.scaleY = (1 + sq) * walkMult;

    // Gentle organic weight-shift tilt alternating left/right leg steps
    const dirSign = wantsLeft ? -1 : 1;
    out.rotRad = Math.sin(strideAngle) * set.tiltRad * intensity * dirSign;
    out.shadowScale = Math.max(0.56, 0.72 - (out.liftY / 16) * 0.12);
    out.strideCyclePhase = cyclePhase;
    out.stepIndex = Math.floor(cycles * 2);
    return out;
  }

  // --- PAUSED IDLE / GRAZE / PECK / PLAY PHASE (velocity = 0, ZERO sliding!) ---
  const pauseU = (segU - set.walkFraction) / Math.max(0.01, 1 - set.walkFraction);
  out.offsetX = p1.x;
  out.offsetY = p1.y;
  out.facingLeft = wantsLeft;
  out.isWalking = false;
  out.strideCyclePhase = 0;
  out.stepIndex = 0;

  if (set.gaitKind === 'wing_glide') {
    // Phoenix hovers gracefully showing its soar pose / gentle wing flaps in place
    const flapCycles = tSec * 1.4 + hashUnit(seed, 3);
    const cyclePhase = flapCycles - Math.floor(flapCycles);
    const wingArc = Math.sin(cyclePhase * Math.PI * 2);
    const useSoar = pauseU >= 0.22 && pauseU <= 0.78;
    out.spriteKey = useSoar ? set.actionKey : set.walkFrames[Math.floor(cyclePhase * 4) & 3];
    const nativeLeft = useSoar ? set.actionFacingLeft : set.walkFacingLeft;
    out.flipX = wantsLeft !== nativeLeft;
    out.liftY = set.hoverAltitudePx + 1.5 + wingArc * (set.bobAmpPx * 0.8);
    out.scaleX = 1 + wingArc * 0.02;
    out.scaleY = 1 - wingArc * 0.018;
    out.rotRad = wingArc * 0.025;
    out.shadowScale = Math.max(0.42, 0.6 - (out.liftY / 28) * 0.16);
    return out;
  }

  // Smooth transition: brief settle in idle (0..0.16) -> expressive action pose (0.16..0.86) -> lift head idle (0.86..1.0)
  const inAction = pauseU >= 0.16 && pauseU <= 0.86;
  const breath = Math.sin(tSec * 2.6 + seed * 1.9) * 0.018;
  // Subtle joyful nod/bounce only on action poses that imply lively movement (peck/bounce/wag/prance)
  const actionNudge =
    inAction && (set.gaitKind === 'biped_strut' || set.gaitKind === 'hop_waddle')
      ? Math.abs(Math.sin(tSec * 4.4 + seed)) * (set.gaitKind === 'hop_waddle' ? 2.4 : 1.0)
      : 0;

  out.spriteKey = inAction ? set.actionKey : set.idleKey;
  const nativeLeft = inAction ? set.actionFacingLeft : set.idleFacingLeft;
  out.flipX = wantsLeft !== nativeLeft;
  out.liftY = actionNudge;
  out.scaleX = 1 - breath * 0.6;
  out.scaleY = 1 + breath;
  out.rotRad = inAction ? Math.sin(tSec * 3.1 + seed) * 0.014 : 0;
  out.shadowScale = 0.72;
  return out;
}

/**
 * Resolves the active 4-frame walk sprite & facing flip for simulation-driven moving beasts
 * (Roaming Companion Pet walking along farm roads & Escaped Magical Creatures).
 */
export function evaluateMovingBeastPose(
  baseKey: string,
  walkPhase: number,
  isMoving: boolean,
  wantsLeft: boolean,
  reducedMotion: boolean,
  out: BeastLocomotionPose
): BeastLocomotionPose {
  const set = getBeastAnimationSet(baseKey) ?? BEAST_ANIMATION_SETS.beast_unicorn;

  out.offsetX = 0;
  out.offsetY = 0;
  out.facingLeft = wantsLeft;
  out.isWalking = isMoving && !reducedMotion;

  if (reducedMotion || (!isMoving && set.gaitKind !== 'wing_glide')) {
    out.spriteKey = set.idleKey;
    out.flipX = wantsLeft !== set.idleFacingLeft;
    out.liftY = set.hoverAltitudePx;
    out.scaleX = 1;
    out.scaleY = 1;
    out.rotRad = 0;
    out.shadowScale = set.hoverAltitudePx > 0 ? 0.56 : 0.72;
    out.strideCyclePhase = 0;
    out.stepIndex = 0;
    return out;
  }

  // `walkPhase` advances in radians in simulation; 1 full 2*PI cycle = 4 walk frames
  const cycles = Math.abs(walkPhase) / (Math.PI * 2);
  const cyclePhase = cycles - Math.floor(cycles);
  const frameIdx = Math.floor(cyclePhase * 4) & 3;
  const strideAngle = cyclePhase * Math.PI * 2;
  const passingLift = Math.abs(Math.sin(strideAngle));

  out.spriteKey = set.walkFrames[frameIdx];
  out.flipX = wantsLeft !== set.walkFacingLeft;
  out.liftY = set.hoverAltitudePx + passingLift * set.bobAmpPx;
  const sq = (passingLift - 0.5) * 2 * (set.gaitKind === 'hop_waddle' ? 0.05 : 0.025);
  const walkMult = set.walkScaleMult ?? 1;
  out.scaleX = (1 - sq) * walkMult;
  out.scaleY = (1 + sq) * walkMult;
  out.rotRad = Math.sin(strideAngle) * set.tiltRad * (wantsLeft ? -1 : 1);
  out.shadowScale = Math.max(0.48, 0.72 - (out.liftY / 18) * 0.14);
  out.strideCyclePhase = cyclePhase;
  out.stepIndex = Math.floor(cycles * 2);
  return out;
}
