// Pure Dynamic Sun-Angle Shadow Transform + Interactive Landmark Map Easter Eggs Engine.
// Zero DOM / zero browser persistence / zero per-frame allocations when scratch targets are supplied.

export interface SunShadowTransform {
  /** Horizontal skew factor (-0.65 west at dawn -> 0 at noon -> +0.65 east at dusk). */
  skewX: number;
  /** Horizontal ground shadow offset in world/screen pixels at zoom=1 (negative = west, positive = east). */
  dx: number;
  /** Vertical ground shadow offset in world/screen pixels at zoom=1. */
  dy: number;
  /** Shadow length scale: 0.85 at solar noon -> 1.45 at dawn/dusk. */
  lengthScale: number;
  /** Shadow opacity in [0..1]. */
  alpha: number;
  /** Normalized RGB shadow tint in [0..1] for WebGL2 uShadowTint uniform. */
  tintR: number;
  tintG: number;
  tintB: number;
  /** Integer RGB shadow tint in [0..255] for Canvas2D rgba() rendering. */
  cssR: number;
  cssG: number;
  cssB: number;
  /** Solar elevation weight in [0..1]: 1 at solar noon, 0 at horizon/night. */
  sunElevation: number;
  /** Diffuse moonlight weight in [0..1]: 1 at deep night, 0 during full daylight. */
  moonWeight: number;
}

export function createSunShadowTransform(): SunShadowTransform {
  return {
    skewX: 0,
    dx: 0,
    dy: 3.2,
    lengthScale: 0.85,
    alpha: 0.22,
    tintR: 0.06,
    tintG: 0.12,
    tintB: 0.14,
    cssR: 34,
    cssG: 56,
    cssB: 26,
    sunElevation: 1,
    moonWeight: 0,
  };
}

function clamp01(v: number): number {
  return v <= 0 ? 0 : v >= 1 ? 1 : v;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Pure sun-angle ground shadow transform for a continuous 24-hour cycle (0..24h):
 * - Dawn (~6h): long west-stretching shadow (dx < 0, skewX < 0, lengthScale ~ 1.45)
 * - Noon (12h): compact centered shadow (dx = 0, skewX = 0, lengthScale = 0.85)
 * - Dusk (~18h): long warm golden-tinted east-stretching shadow (dx > 0, skewX > 0, lengthScale ~ 1.45)
 * - Night (20h..4h): soft cool diffuse moon shadow (lower alpha, cool indigo-blue tint)
 *
 * Pass a reusable `out` scratch object in hot 60fps loops for zero GC allocations per frame.
 */
export function computeSunShadowTransform(
  timeOfDay: number,
  out?: SunShadowTransform
): SunShadowTransform {
  const dst = out ?? createSunShadowTransform();
  const safeHour = Number.isFinite(timeOfDay) ? ((timeOfDay % 24) + 24) % 24 : 12;

  // Smooth C1 daylight envelope across dawn (5..6) through dusk (18..19)
  const rise = smoothstep(4.2, 5.8, safeHour);
  const set = 1 - smoothstep(18.2, 19.8, safeHour);
  const sunPresence = clamp01(rise * set);
  const moonWeight = 1 - sunPresence;

  // Clamped solar hour angle in [-1..+1]: -1 at <=6h (dawn), 0 at 12h (noon), +1 at >=18h (dusk)
  const rawSolarPos = (safeHour - 12) / 6;
  const clampedSolarPos = rawSolarPos < -1 ? -1 : rawSolarPos > 1 ? 1 : rawSolarPos;
  const solarRad = clampedSolarPos * (Math.PI * 0.5);
  const sinSolar = Math.sin(solarRad); // -1 at dawn, 0 at noon, +1 at dusk
  const cosSolar = Math.cos(solarRad); //  0 at dawn, 1 at noon,  0 at dusk

  const sunElevation = cosSolar * sunPresence;

  // Sun shadow kinematics
  const sunSkewX = sinSolar * 0.65;
  const sunDx = sinSolar * 18.0;
  const sunDy = 3.2 + (1 - cosSolar) * 2.8; // 3.2 at noon -> 6.0 at dawn/dusk
  const sunLengthScale = 0.85 + (1 - cosSolar) * 0.60; // exact 0.85 at noon -> 1.45 at dawn/dusk

  // Smooth Gaussian bells around dawn (~6h) and dusk (~18h) for atmospheric tint & contrast
  const dawnDist = (safeHour - 6.0) / 1.85;
  const duskDist = (safeHour - 18.0) / 1.85;
  const dawnWeight = Math.exp(-(dawnDist * dawnDist)) * sunPresence;
  const duskWeight = Math.exp(-(duskDist * duskDist)) * sunPresence;

  // Gentle moon drift across midnight (continuous across 23.99 -> 0.01)
  const nightDelta = ((safeHour + 12) % 24) - 12; // 0 at midnight, -3 at 21h, +3 at 3h
  const moonSkewX = -0.16 + Math.sin((nightDelta / 6) * (Math.PI * 0.5)) * 0.06;
  const moonDx = moonSkewX * 26.0;
  const moonDy = 3.8;
  const moonLengthScale = 1.02;
  const moonAlpha = 0.16;

  // Sun alpha peaks gently at golden hour dusk (0.28) and dawn (0.25), crisp at noon (0.22)
  const sunAlpha = 0.22 + dawnWeight * 0.03 + duskWeight * 0.06;

  // Blend WebGL2 normalized shadow tint (day foliage-slate -> dawn cool-mist -> dusk warm golden-amber -> night cool moon-indigo)
  let dayTintR = lerp(0.06, 0.085, dawnWeight);
  let dayTintG = lerp(0.12, 0.105, dawnWeight);
  let dayTintB = lerp(0.14, 0.165, dawnWeight);

  dayTintR = lerp(dayTintR, 0.21, duskWeight);
  dayTintG = lerp(dayTintG, 0.115, duskWeight);
  dayTintB = lerp(dayTintB, 0.06, duskWeight);

  const tintR = lerp(0.04, dayTintR, sunPresence);
  const tintG = lerp(0.075, dayTintG, sunPresence);
  const tintB = lerp(0.175, dayTintB, sunPresence);

  // Blend Canvas2D RGB shadow tint (0..255)
  let dayCssR = lerp(34, 44, dawnWeight);
  let dayCssG = lerp(56, 52, dawnWeight);
  let dayCssB = lerp(26, 62, dawnWeight);

  dayCssR = lerp(dayCssR, 92, duskWeight);
  dayCssG = lerp(dayCssG, 54, duskWeight);
  dayCssB = lerp(dayCssB, 22, duskWeight);

  const cssR = Math.round(lerp(12, dayCssR, sunPresence));
  const cssG = Math.round(lerp(20, dayCssG, sunPresence));
  const cssB = Math.round(lerp(46, dayCssB, sunPresence));

  dst.skewX = lerp(moonSkewX, sunSkewX, sunPresence);
  dst.dx = lerp(moonDx, sunDx, sunPresence);
  dst.dy = lerp(moonDy, sunDy, sunPresence);
  dst.lengthScale = lerp(moonLengthScale, sunLengthScale, sunPresence);
  dst.alpha = lerp(moonAlpha, sunAlpha, sunPresence);
  dst.tintR = tintR;
  dst.tintG = tintG;
  dst.tintB = tintB;
  dst.cssR = cssR;
  dst.cssG = cssG;
  dst.cssB = cssB;
  dst.sunElevation = sunElevation;
  dst.moonWeight = moonWeight;
  return dst;
}

export function resolvePeriodToTimeOfDayHours(
  period: 'dawn' | 'day' | 'dusk' | 'night'
): number {
  if (period === 'dawn') return 6.0;
  if (period === 'dusk') return 18.0;
  if (period === 'night') return 23.0;
  return 12.0;
}

// Reusable Date object so resolving realtime hours allocates zero heap memory per frame.
const SCRATCH_CLOCK_DATE = new Date(0);

export interface SimTimeSourceLike {
  state?: {
    settings?: {
      timeOverride?: string;
    };
  };
  getRealTimePeriod?: () => 'dawn' | 'day' | 'dusk' | 'night';
}

/**
 * Resolves the renderer's active time-of-day in continuous hours [0..24) with zero GC allocations.
 * When `reducedMotion` is true in realtime mode, quantizes to 15-minute intervals to avoid subtle motion creep.
 */
export function resolveSimTimeOfDayHours(
  sim: SimTimeSourceLike | null | undefined,
  nowMs: number,
  reducedMotion = false
): number {
  const override = sim?.state?.settings?.timeOverride;
  if (override === 'dawn') return 6.0;
  if (override === 'day') return 12.0;
  if (override === 'dusk') return 18.0;
  if (override === 'night') return 23.0;
  if (override === 'realtime') {
    SCRATCH_CLOCK_DATE.setTime(Number.isFinite(nowMs) ? nowMs : Date.now());
    const h = SCRATCH_CLOCK_DATE.getHours();
    const m = SCRATCH_CLOCK_DATE.getMinutes();
    if (reducedMotion) {
      return h + Math.floor(m / 15) * 0.25;
    }
    const s = SCRATCH_CLOCK_DATE.getSeconds();
    return h + m / 60 + s / 3600;
  }
  const period = sim?.getRealTimePeriod?.() ?? 'day';
  return resolvePeriodToTimeOfDayHours(period);
}

// ============================================================================
// Interactive Landmark Map Easter Eggs Engine (Pure, In-Memory Only)
// ============================================================================

export type MapEasterEggKind =
  | 'ford_anglia_flyover'
  | 'owl_flock'
  | 'windmill_gust'
  | 'burrow_clock_chime';

export type MapEasterEggSfx = 'spell' | 'owl' | 'click';

export interface MapEasterEggTriggerResult {
  triggered: boolean;
  kind?: MapEasterEggKind;
  toastVi?: string;
  sfx?: MapEasterEggSfx;
  cooldownRemainingMs?: number;
}

export interface ActiveMapEasterEgg {
  id: number;
  kind: MapEasterEggKind;
  itemId: string;
  originGx: number;
  originGy: number;
  startedAtMs: number;
  elapsedSec: number;
  durationSec: number;
  seed: number;
}

export const EASTER_EGG_COOLDOWN_MS = 8_000;
export const FORD_ANGLIA_DURATION_SEC = 5.5;
export const OWL_FLOCK_DURATION_SEC = 4.6;
export const WINDMILL_GUST_DURATION_SEC = 3.8;
export const BURROW_CLOCK_CHIME_DURATION_SEC = 3.6;
export const OWL_FLOCK_COUNT = 6;
const MAX_ACTIVE_EASTER_EGGS = 16;

interface LandmarkEasterEggDef {
  kind: MapEasterEggKind;
  durationSec: number;
  sfx: MapEasterEggSfx;
  toastVi: string;
}

const EASTER_EGG_DEFS: Readonly<Record<MapEasterEggKind, LandmarkEasterEggDef>> = {
  ford_anglia_flyover: {
    kind: 'ford_anglia_flyover',
    durationSec: FORD_ANGLIA_DURATION_SEC,
    sfx: 'spell',
    toastVi: 'Chiếc Ford Anglia xanh ngọc nhà Weasley vừa vút bay lượn quanh Hang Sóc!',
  },
  owl_flock: {
    kind: 'owl_flock',
    durationSec: OWL_FLOCK_DURATION_SEC,
    sfx: 'owl',
    toastVi: 'Đàn 6 chú cú đưa thư đồng loạt sải cánh vút cao khắp thung lũng!',
  },
  windmill_gust: {
    kind: 'windmill_gust',
    durationSec: WINDMILL_GUST_DURATION_SEC,
    sfx: 'spell',
    toastVi: 'Làn gió phấn hoa ánh kim cuộn xoáy giúp cánh quạt quay tăng tốc!',
  },
  burrow_clock_chime: {
    kind: 'burrow_clock_chime',
    durationSec: BURROW_CLOCK_CHIME_DURATION_SEC,
    sfx: 'click',
    toastVi: 'Đồng hồ nhà Weasley ngân chuông ấm áp cùng chùm sao ống khói!',
  },
};

const LANDMARK_ITEM_TO_KIND: Readonly<Record<string, MapEasterEggKind>> = {
  // Turquoise Ford Anglia Flyover
  arthur_ford_shed: 'ford_anglia_flyover',
  yule_flying_car_tree: 'ford_anglia_flyover',

  // Flock of 6 Swooping Owls
  owl_post_tower: 'owl_flock',
  hogsmeade_owl_post: 'owl_flock',
  burrow_owl_perch: 'owl_flock',
  burrow_owl_post: 'owl_flock',
  eeylops_owl_emporium: 'owl_flock',
  owlery_elf_hut: 'owl_flock',
  yule_owl_post_box: 'owl_flock',

  // Golden Pollen Gust + Blade Turbo-Spin
  burrow_windmill_canon: 'windmill_gust',
  burrow_reed_pond_mill: 'windmill_gust',

  // Weasley Clock Chime & Chimney Starburst
  burrow_house_canon: 'burrow_clock_chime',
  molly_apple_bakery: 'burrow_clock_chime',
  cauldron: 'burrow_clock_chime',
  yule_poinsettia_cauldron: 'burrow_clock_chime',
};

export function resolveLandmarkEasterEggKind(itemId: string): MapEasterEggKind | null {
  return LANDMARK_ITEM_TO_KIND[itemId] ?? null;
}

export interface FordAngliaPose {
  gx: number;
  gy: number;
  altPx: number;
  vx: number;
  vy: number;
  bankRad: number;
  alpha: number;
  headlightIntensity: number;
  progress: number;
}

export function createFordAngliaPose(): FordAngliaPose {
  return {
    gx: 0,
    gy: 0,
    altPx: 40,
    vx: 1,
    vy: 0,
    bankRad: 0,
    alpha: 1,
    headlightIntensity: 1,
    progress: 0,
  };
}

/**
 * Evaluates the Turquoise Ford Anglia figure-8 banking flyover at normalized time `tOverride` (or egg progress).
 * Pure & zero-allocation when `out` is provided.
 */
export function sampleFordAngliaState(
  egg: ActiveMapEasterEgg,
  out?: FordAngliaPose,
  tOverride?: number
): FordAngliaPose {
  const dst = out ?? createFordAngliaPose();
  const rawT =
    tOverride !== undefined
      ? tOverride
      : egg.elapsedSec / Math.max(0.001, egg.durationSec);
  const t = clamp01(rawT);

  // Full figure-8 sweep (Lissajous 1:2) lifted gracefully above the Burrow rooftops
  const theta = t * Math.PI * 2;
  const ampScale = Math.sin(Math.min(1, t / 0.14) * Math.PI * 0.5) * Math.sin(Math.min(1, (1 - t) / 0.14) * Math.PI * 0.5);
  const radGx = 5.8 * (0.28 + 0.72 * ampScale);
  const radGy = 3.4 * (0.28 + 0.72 * ampScale);

  const gx = egg.originGx + Math.sin(theta) * radGx;
  const gy = egg.originGy + Math.sin(theta * 2) * radGy * 0.78;

  // Analytical derivative for smooth tangent direction and banking roll
  const vx = Math.cos(theta) * radGx * (Math.PI * 2);
  const vy = Math.cos(theta * 2) * 2 * radGy * 0.78 * (Math.PI * 2);

  // Takeoff arc -> high soaring figure-8 -> graceful descent back to Arthur's shed
  const cruiseEnv = smoothstep(0.0, 0.15, t) * (1 - smoothstep(0.84, 1.0, t));
  const altPx = 22 + cruiseEnv * (74 + Math.sin(theta * 2 + 0.4) * 16);

  // Smooth banking lean into curves
  const bankRad = Math.sin(theta * 2) * 0.24 * cruiseEnv;

  const fadeIn = smoothstep(0.0, 0.07, t);
  const fadeOut = 1 - smoothstep(0.90, 1.0, t);
  const alpha = clamp01(fadeIn * fadeOut);

  dst.gx = gx;
  dst.gy = gy;
  dst.altPx = altPx;
  dst.vx = vx;
  dst.vy = vy;
  dst.bankRad = bankRad;
  dst.alpha = alpha;
  dst.headlightIntensity = 0.65 + 0.35 * cruiseEnv;
  dst.progress = t;
  return dst;
}

export interface OwlFlockMemberPose {
  gx: number;
  gy: number;
  altPx: number;
  vx: number;
  vy: number;
  flap: number;
  scale: number;
  alpha: number;
  progress: number;
}

export function createOwlFlockMemberPose(): OwlFlockMemberPose {
  return {
    gx: 0,
    gy: 0,
    altPx: 30,
    vx: 1,
    vy: 0,
    flap: 0,
    scale: 1,
    alpha: 1,
    progress: 0,
  };
}

/**
 * Evaluates one of the 6 spiraling owls for an active `owl_flock` Easter Egg.
 * Pure & zero-allocation when `out` is provided.
 */
export function sampleOwlFlockMember(
  egg: ActiveMapEasterEgg,
  owlIndex: number,
  out?: OwlFlockMemberPose,
  reducedMotion = false
): OwlFlockMemberPose {
  const dst = out ?? createOwlFlockMemberPose();
  const idx = ((owlIndex % OWL_FLOCK_COUNT) + OWL_FLOCK_COUNT) % OWL_FLOCK_COUNT;
  const launchDelay = idx * 0.045;
  const rawT = egg.elapsedSec / Math.max(0.001, egg.durationSec);
  const localT = clamp01((rawT - launchDelay) / Math.max(0.1, 1 - launchDelay));

  const baseAngle = (idx / OWL_FLOCK_COUNT) * Math.PI * 2 + egg.seed * 0.7;
  const spiralTurns = 1.65 + (idx % 3) * 0.14;
  const angle = baseAngle + localT * Math.PI * 2 * spiralTurns;
  const radius = 0.55 + Math.pow(localT, 0.85) * (4.6 + (idx % 3) * 0.9);
  const dRadius = (4.6 + (idx % 3) * 0.9) * 0.85;
  const dAngle = Math.PI * 2 * spiralTurns;

  const cosA = Math.cos(angle);
  const sinA = Math.sin(angle);
  const gx = egg.originGx + cosA * radius;
  const gy = egg.originGy + sinA * radius * 0.82;

  const vx = -sinA * radius * dAngle + cosA * dRadius;
  const vy = (cosA * radius * dAngle + sinA * dRadius) * 0.82;

  const altPx = 26 + localT * (148 + (idx % 3) * 20) + Math.sin(localT * Math.PI * 3 + idx) * 6;
  const flap = reducedMotion ? 0.25 : Math.sin(egg.elapsedSec * (11.5 + idx * 0.7) + idx * 1.4);
  const scale = 0.72 + (idx % 3) * 0.11 + Math.sin(localT * Math.PI) * 0.12;
  const fadeIn = smoothstep(0.0, 0.09, localT);
  const fadeOut = 1 - smoothstep(0.76, 1.0, localT);

  dst.gx = gx;
  dst.gy = gy;
  dst.altPx = altPx;
  dst.vx = vx;
  dst.vy = vy;
  dst.flap = flap;
  dst.scale = scale;
  dst.alpha = rawT < launchDelay ? 0 : clamp01(fadeIn * fadeOut);
  dst.progress = localT;
  return dst;
}

/**
 * Computes smooth instantaneous speed multiplier (>= 1) and analytical integrated extra radians
 * for windmill sails / waterwheel rotor turbo-spin during an active `windmill_gust`.
 */
export function evaluateWindmillTurboProfile(
  elapsedSec: number,
  durationSec: number
): { speedMult: number; extraRad: number } {
  const dur = Math.max(0.001, durationSec);
  const u = clamp01(elapsedSec / dur);
  // Instantaneous extra angular speed: peak ~3.2x boost -> total 4.2x speed, smoothly 0 at u=0 and u=1
  const sinPiU = Math.sin(u * Math.PI);
  const cosPiU = Math.cos(u * Math.PI);
  const extraSpeed = 3.2 * sinPiU * (1 - 0.3 * u);
  // Exact analytical integral of sin(pi*x) * (1 - 0.3*x) dx from 0 to u:
  //   ∫ sin(pi*x) dx = (1 - cos(pi*u)) / pi
  //   ∫ x * sin(pi*x) dx = (sin(pi*u) - pi*u*cos(pi*u)) / pi^2
  const pi = Math.PI;
  const int1 = (1 - cosPiU) / pi;
  const int2 = (sinPiU - pi * u * cosPiU) / (pi * pi);
  const extraRad = 9.2 * dur * (int1 - 0.3 * int2);
  return {
    speedMult: 1 + Math.max(0, extraSpeed),
    extraRad: Math.max(0, extraRad),
  };
}

/**
 * Pure state container managing active interactive landmark Easter Eggs & per-landmark 8s cooldowns.
 * Contains zero browser persistence, zero DOM references, and zero per-frame allocations during `update(dt)`.
 */
export class MapEasterEggSystem {
  private readonly active: ActiveMapEasterEgg[] = [];
  private readonly cooldownUntilMs = new Map<string, number>();
  private nextId = 1;

  public triggerLandmarkEasterEgg(
    itemId: string,
    gx: number,
    gy: number,
    nowMs: number
  ): MapEasterEggTriggerResult {
    const kind = resolveLandmarkEasterEggKind(itemId);
    if (!kind) {
      return { triggered: false };
    }

    const safeNow = Number.isFinite(nowMs) ? nowMs : 0;
    const readyAt = this.cooldownUntilMs.get(itemId);
    if (readyAt !== undefined && safeNow < readyAt) {
      return {
        triggered: false,
        kind,
        cooldownRemainingMs: Math.ceil(readyAt - safeNow),
      };
    }

    const def = EASTER_EGG_DEFS[kind];
    this.cooldownUntilMs.set(itemId, safeNow + EASTER_EGG_COOLDOWN_MS);

    if (this.active.length >= MAX_ACTIVE_EASTER_EGGS) {
      this.active.shift();
    }

    const id = this.nextId++;
    const safeGx = Number.isFinite(gx) ? gx : 18;
    const safeGy = Number.isFinite(gy) ? gy : 24;
    this.active.push({
      id,
      kind: def.kind,
      itemId,
      originGx: safeGx,
      originGy: safeGy,
      startedAtMs: safeNow,
      elapsedSec: 0,
      durationSec: def.durationSec,
      seed: ((id * 1.6180339 + safeGx * 0.37 + safeGy * 0.53) % 6.2831853),
    });

    return {
      triggered: true,
      kind: def.kind,
      toastVi: def.toastVi,
      sfx: def.sfx,
    };
  }

  /**
   * Advances all active Easter Egg animations in-place (zero GC allocations).
   */
  public update(dtSec: number): void {
    if (!Number.isFinite(dtSec) || dtSec <= 0 || this.active.length === 0) return;
    const clampedDt = dtSec > 0.25 ? 0.25 : dtSec;
    let writeIdx = 0;
    for (let i = 0; i < this.active.length; i++) {
      const egg = this.active[i];
      egg.elapsedSec += clampedDt;
      if (egg.elapsedSec < egg.durationSec) {
        if (writeIdx !== i) {
          this.active[writeIdx] = egg;
        }
        writeIdx++;
      }
    }
    this.active.length = writeIdx;
  }

  public getActiveEffects(): readonly ActiveMapEasterEgg[] {
    return this.active;
  }

  public hasActiveEffects(): boolean {
    return this.active.length > 0;
  }

  public getCooldownRemainingMs(itemId: string, nowMs: number): number {
    const readyAt = this.cooldownUntilMs.get(itemId);
    if (readyAt === undefined || !Number.isFinite(nowMs)) return 0;
    return Math.max(0, Math.ceil(readyAt - nowMs));
  }

  /**
   * Returns instantaneous windmill/waterwheel speed multiplier (>= 1) for a mill near `(gx, gy)`.
   */
  public getWindmillTurboMultiplier(gx: number, gy: number): number {
    let best = 1;
    for (let i = 0; i < this.active.length; i++) {
      const egg = this.active[i];
      if (egg.kind !== 'windmill_gust') continue;
      const dx = egg.originGx - gx;
      const dy = egg.originGy - gy;
      if (dx * dx + dy * dy <= 16) {
        const mult = evaluateWindmillTurboProfile(egg.elapsedSec, egg.durationSec).speedMult;
        if (mult > best) best = mult;
      }
    }
    return best;
  }

  /**
   * Returns smooth integrated extra rotor radians for a windmill/waterwheel near `(gx, gy)` with zero snap.
   */
  public getWindmillTurboSpinRad(gx: number, gy: number): number {
    let totalRad = 0;
    for (let i = 0; i < this.active.length; i++) {
      const egg = this.active[i];
      if (egg.kind !== 'windmill_gust') continue;
      const dx = egg.originGx - gx;
      const dy = egg.originGy - gy;
      if (dx * dx + dy * dy <= 16) {
        totalRad += evaluateWindmillTurboProfile(egg.elapsedSec, egg.durationSec).extraRad;
      }
    }
    return totalRad;
  }

  public reset(): void {
    this.active.length = 0;
    this.cooldownUntilMs.clear();
    this.nextId = 1;
  }
}

/**
 * Shared runtime Easter Egg system instance read by Canvas2D & WebGL2 renderers
 * and ticked/triggered via the 3-line hook in `src/main.ts`.
 */
export const sharedMapEasterEggs = new MapEasterEggSystem();
