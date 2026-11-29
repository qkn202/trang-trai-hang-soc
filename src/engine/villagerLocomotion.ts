/**
 * Lifelike 4-frame walking locomotion selector & procedural breathing/stride evaluator
 * for Main-Map Villagers (6 Core Weasley/Hogsmeade Villagers + 4 New Canon HP Villagers).
 *
 * Mirrors `src/engine/beastLocomotion.ts` architecture: pure, deterministic, zero side effects,
 * safe fallback to legacy 2-frame `_walk` / `_idle` sprites, and reduced-motion compliant.
 */

export const CORE_VILLAGER_IDS = [
  'molly',
  'arthur',
  'ginny',
  'ron',
  'hermione',
  'hagrid',
] as const;

export const EXTRA_HP_VILLAGER_IDS = [
  'harry',
  'luna',
  'neville',
  'dobby',
] as const;

export const ALL_ANIMATED_VILLAGER_IDS = [
  ...CORE_VILLAGER_IDS,
  ...EXTRA_HP_VILLAGER_IDS,
] as const;

export type CoreVillagerId = (typeof CORE_VILLAGER_IDS)[number];
export type ExtraHpVillagerId = (typeof EXTRA_HP_VILLAGER_IDS)[number];
export type AnimatedVillagerId = (typeof ALL_ANIMATED_VILLAGER_IDS)[number];

export type VillagerWalkTuple = readonly [string, string, string, string];

function makeVillagerWalkFrames(id: string): VillagerWalkTuple {
  return [
    `villager_${id}_walk1`,
    `villager_${id}_walk2`,
    `villager_${id}_walk3`,
    `villager_${id}_walk4`,
  ] as const;
}

/**
 * 4-frame smooth walk cycle sprite keys for all 10 main-map villagers:
 * - Frame 0 (`walk1`): Right-foot contact stride
 * - Frame 1 (`walk2`): Right-leg passing lift
 * - Frame 2 (`walk3`): Left-foot contact stride
 * - Frame 3 (`walk4`): Left-leg passing lift
 */
export const VILLAGER_WALK_FRAMES: Readonly<Record<string, VillagerWalkTuple>> = {
  molly: makeVillagerWalkFrames('molly'),
  arthur: makeVillagerWalkFrames('arthur'),
  ginny: makeVillagerWalkFrames('ginny'),
  ron: makeVillagerWalkFrames('ron'),
  hermione: makeVillagerWalkFrames('hermione'),
  hagrid: makeVillagerWalkFrames('hagrid'),
  harry: makeVillagerWalkFrames('harry'),
  luna: makeVillagerWalkFrames('luna'),
  neville: makeVillagerWalkFrames('neville'),
  dobby: makeVillagerWalkFrames('dobby'),
};

export const ALL_VILLAGER_WALK_SPRITE_KEYS: readonly string[] = ALL_ANIMATED_VILLAGER_IDS.flatMap(
  (id) => VILLAGER_WALK_FRAMES[id]
);

export interface VillagerAnimationSet {
  readonly villagerId: AnimatedVillagerId;
  readonly idleKey: string;
  readonly legacyWalkKey: string;
  readonly walkFrames: VillagerWalkTuple;
  /** True if the native idle sprite faces left (all canonical villagers face 3/4 right). */
  readonly idleFacingLeft: boolean;
  /** True if native `walk1..4` sprites face left (all 4-frame sheets face 3/4 right). */
  readonly walkFacingLeft: boolean;
  /** Render height on the valley map in world pixels (Hagrid taller, Dobby petite). */
  readonly baseHeightPx: number;
  /** Vertical passing-step bounce amplitude in world pixels. */
  readonly bobAmpPx: number;
  /** Subtle idle breathing bounce amplitude in world pixels. */
  readonly idleBobPx: number;
  /** Area-preserving stride squash/stretch amplitude. */
  readonly squashAmp: number;
  /** Subtle idle chest-breath scale amplitude. */
  readonly breathAmp: number;
  /** Gentle organic stride sway/lean in radians. */
  readonly tiltRad: number;
}

export const VILLAGER_ANIMATION_SETS: Readonly<Record<AnimatedVillagerId, VillagerAnimationSet>> = {
  molly: {
    villagerId: 'molly',
    idleKey: 'villager_molly_idle',
    legacyWalkKey: 'villager_molly_walk',
    walkFrames: VILLAGER_WALK_FRAMES.molly,
    idleFacingLeft: false,
    walkFacingLeft: false,
    baseHeightPx: 52,
    bobAmpPx: 2.2,
    idleBobPx: 0.65,
    squashAmp: 0.02,
    breathAmp: 0.016,
    tiltRad: 0.028,
  },
  arthur: {
    villagerId: 'arthur',
    idleKey: 'villager_arthur_idle',
    legacyWalkKey: 'villager_arthur_walk',
    walkFrames: VILLAGER_WALK_FRAMES.arthur,
    idleFacingLeft: false,
    walkFacingLeft: false,
    baseHeightPx: 52,
    bobAmpPx: 2.4,
    idleBobPx: 0.65,
    squashAmp: 0.022,
    breathAmp: 0.016,
    tiltRad: 0.032,
  },
  ginny: {
    villagerId: 'ginny',
    idleKey: 'villager_ginny_idle',
    legacyWalkKey: 'villager_ginny_walk',
    walkFrames: VILLAGER_WALK_FRAMES.ginny,
    idleFacingLeft: false,
    walkFacingLeft: false,
    baseHeightPx: 52,
    bobAmpPx: 2.6,
    idleBobPx: 0.7,
    squashAmp: 0.024,
    breathAmp: 0.017,
    tiltRad: 0.034,
  },
  ron: {
    villagerId: 'ron',
    idleKey: 'villager_ron_idle',
    legacyWalkKey: 'villager_ron_walk',
    walkFrames: VILLAGER_WALK_FRAMES.ron,
    idleFacingLeft: false,
    walkFacingLeft: false,
    baseHeightPx: 52,
    bobAmpPx: 2.5,
    idleBobPx: 0.65,
    squashAmp: 0.022,
    breathAmp: 0.016,
    tiltRad: 0.032,
  },
  hermione: {
    villagerId: 'hermione',
    idleKey: 'villager_hermione_idle',
    legacyWalkKey: 'villager_hermione_walk',
    walkFrames: VILLAGER_WALK_FRAMES.hermione,
    idleFacingLeft: false,
    walkFacingLeft: false,
    baseHeightPx: 52,
    bobAmpPx: 2.4,
    idleBobPx: 0.65,
    squashAmp: 0.022,
    breathAmp: 0.016,
    tiltRad: 0.03,
  },
  hagrid: {
    villagerId: 'hagrid',
    idleKey: 'villager_hagrid_idle',
    legacyWalkKey: 'villager_hagrid_walk',
    walkFrames: VILLAGER_WALK_FRAMES.hagrid,
    idleFacingLeft: false,
    walkFacingLeft: false,
    baseHeightPx: 62,
    bobAmpPx: 1.9,
    idleBobPx: 0.55,
    squashAmp: 0.018,
    breathAmp: 0.015,
    tiltRad: 0.024,
  },
  harry: {
    villagerId: 'harry',
    idleKey: 'villager_harry_idle',
    legacyWalkKey: 'villager_harry_walk1',
    walkFrames: VILLAGER_WALK_FRAMES.harry,
    idleFacingLeft: false,
    walkFacingLeft: false,
    baseHeightPx: 52,
    bobAmpPx: 2.6,
    idleBobPx: 0.7,
    squashAmp: 0.024,
    breathAmp: 0.017,
    tiltRad: 0.034,
  },
  luna: {
    villagerId: 'luna',
    idleKey: 'villager_luna_idle',
    legacyWalkKey: 'villager_luna_walk1',
    walkFrames: VILLAGER_WALK_FRAMES.luna,
    idleFacingLeft: false,
    walkFacingLeft: false,
    baseHeightPx: 52,
    bobAmpPx: 2.8,
    idleBobPx: 0.8,
    squashAmp: 0.024,
    breathAmp: 0.018,
    tiltRad: 0.038,
  },
  neville: {
    villagerId: 'neville',
    idleKey: 'villager_neville_idle',
    legacyWalkKey: 'villager_neville_walk1',
    walkFrames: VILLAGER_WALK_FRAMES.neville,
    idleFacingLeft: false,
    walkFacingLeft: false,
    baseHeightPx: 52,
    bobAmpPx: 2.2,
    idleBobPx: 0.65,
    squashAmp: 0.02,
    breathAmp: 0.016,
    tiltRad: 0.028,
  },
  dobby: {
    villagerId: 'dobby',
    idleKey: 'villager_dobby_idle',
    legacyWalkKey: 'villager_dobby_walk1',
    walkFrames: VILLAGER_WALK_FRAMES.dobby,
    idleFacingLeft: false,
    walkFacingLeft: false,
    baseHeightPx: 42,
    bobAmpPx: 3.1,
    idleBobPx: 0.85,
    squashAmp: 0.032,
    breathAmp: 0.02,
    tiltRad: 0.044,
  },
};

export function getVillagerAnimationSet(villagerId: string): VillagerAnimationSet | undefined {
  return (VILLAGER_ANIMATION_SETS as Readonly<Record<string, VillagerAnimationSet | undefined>>)[
    villagerId
  ];
}

export function getVillagerBaseHeightPx(villagerId: string): number {
  return getVillagerAnimationSet(villagerId)?.baseHeightPx ?? 52;
}

export interface VillagerLocomotionOptions {
  /** Monotonic animation time (seconds) for smooth idle breathing/greet wave; defaults to `walkPhase`. */
  readonly idleTimeSec?: number;
  /** Respect `prefers-reduced-motion` accessibility mode (freezes stride frames & bobbing). */
  readonly reducedMotion?: boolean;
  /** Normalized greet cheer reaction intensity [0..1] when player taps the villager. */
  readonly greetWave?: number;
}

export interface VillagerLocomotionPose {
  /** Resolved sprite key to draw (`villager_<id>_walk1..4`, `legacyWalkKey`, or `idleKey`). */
  spriteKey: string;
  /** True when the resolved key comes from the 4-frame smooth walk sequence. */
  usesFourFrameWalk: boolean;
  /** Active walk frame index (0..3) while moving on 4-frame stride, or -1 otherwise. */
  frameIndex: number;
  /** Normalized [0..1) cycle position inside the 4-frame stride (0 when idle). */
  strideCyclePhase: number;
  /** Integer footfall beat counter (increments twice per 4-frame cycle on contact frames 0 & 2). */
  stepIndex: number;
  /** Vertical stride bounce or subtle idle breathing/greet wave offset in world pixels. */
  bobOffsetPx: number;
  /** Area-preserving horizontal squash/stretch scale multiplier. */
  scaleX: number;
  /** Area-preserving vertical squash/stretch scale multiplier. */
  scaleY: number;
  /** Gentle stride weight-shift tilt or greet sway in radians. */
  tiltRad: number;
  /** Contact shadow scale multiplier beneath boots. */
  shadowScale: number;
}

export function createVillagerLocomotionPose(): VillagerLocomotionPose {
  return {
    spriteKey: 'villager_molly_idle',
    usesFourFrameWalk: false,
    frameIndex: -1,
    strideCyclePhase: 0,
    stepIndex: 0,
    bobOffsetPx: 0,
    scaleX: 1,
    scaleY: 1,
    tiltRad: 0,
    shadowScale: 1,
  };
}

const DEFAULT_FALLBACK_SET: VillagerAnimationSet = VILLAGER_ANIMATION_SETS.molly;

/**
 * Zero-GC in-place evaluator for hot Canvas2D / WebGL2 render loops.
 */
export function evaluateVillagerLocomotion(
  villagerId: string,
  idleKey: string,
  legacyWalkKey: string,
  isMoving: boolean,
  walkPhase: number,
  hasSprite: ((key: string) => boolean) | undefined,
  out: VillagerLocomotionPose,
  options?: VillagerLocomotionOptions
): VillagerLocomotionPose {
  const animSet = getVillagerAnimationSet(villagerId) ?? DEFAULT_FALLBACK_SET;
  const reducedMotion = Boolean(options?.reducedMotion);
  const safePhase = Number.isFinite(walkPhase) ? Math.abs(walkPhase) : 0;
  const greetWave =
    !reducedMotion && options?.greetWave !== undefined && Number.isFinite(options.greetWave)
      ? Math.max(0, Math.min(1, options.greetWave))
      : 0;

  const canUse = (key: string | undefined): key is string =>
    Boolean(key && (!hasSprite || hasSprite(key)));

  const resolveIdleSprite = (): string => {
    if (canUse(idleKey)) return idleKey;
    if (canUse(animSet.idleKey)) return animSet.idleKey;
    if (canUse(legacyWalkKey)) return legacyWalkKey;
    return idleKey || animSet.idleKey;
  };

  if (reducedMotion || !isMoving) {
    out.spriteKey = resolveIdleSprite();
    out.usesFourFrameWalk = false;
    out.frameIndex = -1;
    out.strideCyclePhase = 0;
    out.stepIndex = 0;

    if (reducedMotion) {
      out.bobOffsetPx = 0;
      out.scaleX = 1;
      out.scaleY = 1;
      out.tiltRad = 0;
      out.shadowScale = 1;
      return out;
    }

    const idleT =
      options?.idleTimeSec !== undefined && Number.isFinite(options.idleTimeSec)
        ? options.idleTimeSec
        : safePhase;
    const breathWave = Math.sin(idleT * 2.4);
    const greetHop = greetWave > 0 ? Math.abs(Math.sin(idleT * 8.5)) * 4.2 * greetWave : 0;
    out.bobOffsetPx = breathWave * animSet.idleBobPx + greetHop;
    out.scaleX = 1 - breathWave * animSet.breathAmp * 0.7;
    out.scaleY = 1 + breathWave * animSet.breathAmp;
    out.tiltRad = greetWave > 0 ? Math.sin(idleT * 7.2) * 0.042 * greetWave : 0;
    out.shadowScale = Math.max(0.76, 1 - Math.max(0, out.bobOffsetPx) / 22);
    return out;
  }

  // Moving: `walkPhase` advances in radians; 1 full 2*PI cycle = 4 smooth walk frames
  const cycles = safePhase / (Math.PI * 2);
  const cyclePhase = cycles - Math.floor(cycles);
  const frameIdx = Math.floor(cyclePhase * 4) & 3;
  const strideAngle = cyclePhase * Math.PI * 2;
  // Two smooth lift peaks per 4-frame cycle: contact on frames 0 & 2 (lift=0), passing on frames 1 & 3 (lift=1)
  const passingLift = Math.abs(Math.sin(strideAngle));

  const walkFrames = VILLAGER_WALK_FRAMES[villagerId];
  const candidate = walkFrames?.[frameIdx];
  if (candidate && canUse(candidate)) {
    out.spriteKey = candidate;
    out.usesFourFrameWalk = true;
    out.frameIndex = frameIdx;
  } else {
    // Graceful fallback to legacy 2-frame `_walk` / `_idle` alternation when 4-frame sheet is absent
    const useLegacyStep = Math.floor(safePhase * 1.4) % 2 === 1;
    if (useLegacyStep && canUse(legacyWalkKey)) {
      out.spriteKey = legacyWalkKey;
    } else if (canUse(idleKey)) {
      out.spriteKey = idleKey;
    } else if (canUse(legacyWalkKey)) {
      out.spriteKey = legacyWalkKey;
    } else {
      out.spriteKey = idleKey || legacyWalkKey;
    }
    out.usesFourFrameWalk = false;
    out.frameIndex = -1;
  }

  const sq = (passingLift - 0.5) * 2 * animSet.squashAmp;
  const greetHop = greetWave > 0 ? Math.abs(Math.sin(safePhase * 2.2)) * 3.2 * greetWave : 0;
  out.strideCyclePhase = cyclePhase;
  out.stepIndex = Math.floor(cycles * 2);
  out.bobOffsetPx = passingLift * animSet.bobAmpPx + greetHop;
  out.scaleX = 1 - sq;
  out.scaleY = 1 + sq;
  out.tiltRad = Math.sin(strideAngle) * animSet.tiltRad;
  out.shadowScale = Math.max(0.76, 1 - out.bobOffsetPx / 18);
  return out;
}

/**
 * Pure convenience selector returning the active 4-frame stride key (with safe fallback to
 * `legacyWalkKey` / `idleKey`) plus subtle vertical breathing/stride bob and squash-stretch.
 */
export function resolveVillagerLocomotionSprite(
  villagerId: string,
  idleKey: string,
  legacyWalkKey: string,
  isMoving: boolean,
  walkPhase: number,
  hasSprite?: (key: string) => boolean,
  options?: VillagerLocomotionOptions
): VillagerLocomotionPose {
  return evaluateVillagerLocomotion(
    villagerId,
    idleKey,
    legacyWalkKey,
    isMoving,
    walkPhase,
    hasSprite,
    createVillagerLocomotionPose(),
    options
  );
}
