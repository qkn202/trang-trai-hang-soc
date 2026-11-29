import { describe, expect, it, vi } from 'vitest';
import {
  BURROW_CLOCK_CHIME_DURATION_SEC,
  computeSunShadowTransform,
  createFordAngliaPose,
  createOwlFlockMemberPose,
  createSunShadowTransform,
  EASTER_EGG_COOLDOWN_MS,
  FORD_ANGLIA_DURATION_SEC,
  MapEasterEggSystem,
  OWL_FLOCK_COUNT,
  OWL_FLOCK_DURATION_SEC,
  resolveLandmarkEasterEggKind,
  resolvePeriodToTimeOfDayHours,
  resolveSimTimeOfDayHours,
  sampleFordAngliaState,
  sampleOwlFlockMember,
  WINDMILL_GUST_DURATION_SEC,
} from '../mapEasterEggs';
import { computeSunShadowTransform as buildingsComputeSunShadow } from '../../engine/renderBuildings';
import {
  entitiesDrawMapEasterEggs,
  entitiesGetSunShadowVector,
} from '../../engine/renderEntitiesAndWeather';
import { MAX_PACKED_SPRITES } from '../../render/webgl2/webgl2WorldRenderer';
import type { IsometricRenderer } from '../../engine/renderer';
import type { ParkSimulation } from '../simulation';
import type { Camera } from '../../engine/isometric';

describe('Dynamic Sun-Angle Shadows — computeSunShadowTransform', () => {
  it('re-exports identical computeSunShadowTransform from renderBuildings.ts and bumps MAX_PACKED_SPRITES to >= 768', () => {
    expect(buildingsComputeSunShadow).toBe(computeSunShadowTransform);
    expect(MAX_PACKED_SPRITES).toBeGreaterThanOrEqual(768);
  });

  it('produces long west-stretching shadow at dawn, compact centered at noon, long warm golden east at dusk, and cool diffuse moon at night', () => {
    const dawn = computeSunShadowTransform(6.0);
    const noon = computeSunShadowTransform(12.0);
    const dusk = computeSunShadowTransform(18.0);
    const night = computeSunShadowTransform(23.0);

    // Dawn (6h): long west-stretching shadow
    expect(dawn.dx).toBeLessThan(-14);
    expect(dawn.skewX).toBeLessThan(-0.5);
    expect(dawn.lengthScale).toBeCloseTo(1.45, 2);

    // Noon (12h): compact centered shadow
    expect(Math.abs(noon.dx)).toBeLessThan(0.001);
    expect(Math.abs(noon.skewX)).toBeLessThan(0.001);
    expect(noon.lengthScale).toBeCloseTo(0.85, 2);
    expect(noon.sunElevation).toBeCloseTo(1.0, 2);

    // Dusk (18h): long warm golden-tinted east-stretching shadow
    expect(dusk.dx).toBeGreaterThan(14);
    expect(dusk.skewX).toBeGreaterThan(0.5);
    expect(dusk.lengthScale).toBeCloseTo(1.45, 2);
    expect(dusk.tintR).toBeGreaterThan(dusk.tintB * 2);
    expect(dusk.cssR).toBeGreaterThan(dusk.cssB * 2);

    // Night (23h): soft cool diffuse moon shadow
    expect(night.moonWeight).toBeGreaterThan(0.95);
    expect(night.alpha).toBeLessThan(noon.alpha);
    expect(night.alpha).toBeLessThan(dusk.alpha);
    expect(night.tintB).toBeGreaterThan(night.tintR * 2);
    expect(night.cssB).toBeGreaterThan(night.cssR * 2);
  });

  it('rotates continuously across the 24h cycle (including midnight wrap, negative hours, and overflow)', () => {
    // Monotonic sweep from dawn (6h) through noon (12h) to dusk (18h)
    let prevDx = -Infinity;
    for (let h = 6; h <= 18; h += 0.5) {
      const s = computeSunShadowTransform(h);
      expect(s.dx).toBeGreaterThanOrEqual(prevDx - 1e-6);
      expect(s.lengthScale).toBeGreaterThanOrEqual(0.849);
      expect(s.lengthScale).toBeLessThanOrEqual(1.451);
      prevDx = s.dx;
    }

    // Smooth across midnight boundary (23.95h -> 0.05h)
    const lateNight = computeSunShadowTransform(23.95);
    const earlyMorning = computeSunShadowTransform(0.05);
    expect(Math.abs(lateNight.dx - earlyMorning.dx)).toBeLessThan(0.4);
    expect(Math.abs(lateNight.alpha - earlyMorning.alpha)).toBeLessThan(0.01);
    expect(Math.abs(lateNight.lengthScale - earlyMorning.lengthScale)).toBeLessThan(0.01);

    // Wrapping & NaN safety
    expect(computeSunShadowTransform(-6).dx).toBeCloseTo(computeSunShadowTransform(18).dx, 5);
    expect(computeSunShadowTransform(30).dx).toBeCloseTo(computeSunShadowTransform(6).dx, 5);
    expect(computeSunShadowTransform(Number.NaN).lengthScale).toBeCloseTo(0.85, 2);
  });

  it('reuses caller-supplied scratch object for zero per-frame allocations', () => {
    const scratch = createSunShadowTransform();
    const res1 = computeSunShadowTransform(6.5, scratch);
    expect(res1).toBe(scratch);
    const dawnDx = scratch.dx;
    const res2 = computeSunShadowTransform(17.5, scratch);
    expect(res2).toBe(scratch);
    expect(scratch.dx).toBeGreaterThan(0);
    expect(dawnDx).toBeLessThan(0);
  });

  it('resolves sim timeOverride and reduced-motion quantized realtime hours accurately', () => {
    expect(resolvePeriodToTimeOfDayHours('dawn')).toBe(6);
    expect(resolvePeriodToTimeOfDayHours('day')).toBe(12);
    expect(resolvePeriodToTimeOfDayHours('dusk')).toBe(18);
    expect(resolvePeriodToTimeOfDayHours('night')).toBe(23);

    expect(resolveSimTimeOfDayHours({ state: { settings: { timeOverride: 'dawn' } } }, 0)).toBe(6);
    expect(resolveSimTimeOfDayHours({ state: { settings: { timeOverride: 'dusk' } } }, 0)).toBe(18);

    const sampleMs = new Date(2026, 5, 1, 14, 22, 30).getTime();
    const liveRealtime = resolveSimTimeOfDayHours(
      { state: { settings: { timeOverride: 'realtime' } } },
      sampleMs,
      false
    );
    const reducedRealtime = resolveSimTimeOfDayHours(
      { state: { settings: { timeOverride: 'realtime' } } },
      sampleMs,
      true
    );
    expect(liveRealtime).toBeCloseTo(14 + 22 / 60 + 30 / 3600, 4);
    expect(reducedRealtime).toBeCloseTo(14.25, 4);

    // entitiesGetSunShadowVector reuses a single scratch vector and matches dawn/dusk signs
    const mockSelf = {} as IsometricRenderer;
    const vDawn = entitiesGetSunShadowVector(mockSelf, 'dawn');
    expect(vDawn.dx).toBeLessThan(0);
    const vDusk = entitiesGetSunShadowVector(mockSelf, 'dusk');
    expect(vDusk).toBe(vDawn);
    expect(vDusk.dx).toBeGreaterThan(0);
  });
});

describe('Interactive Landmark Map Easter Eggs — MapEasterEggSystem', () => {
  it('maps all required landmarks and catalog aliases cleanly', () => {
    expect(resolveLandmarkEasterEggKind('arthur_ford_shed')).toBe('ford_anglia_flyover');
    expect(resolveLandmarkEasterEggKind('owl_post_tower')).toBe('owl_flock');
    expect(resolveLandmarkEasterEggKind('hogsmeade_owl_post')).toBe('owl_flock');
    expect(resolveLandmarkEasterEggKind('burrow_owl_perch')).toBe('owl_flock');
    expect(resolveLandmarkEasterEggKind('burrow_owl_post')).toBe('owl_flock');
    expect(resolveLandmarkEasterEggKind('burrow_windmill_canon')).toBe('windmill_gust');
    expect(resolveLandmarkEasterEggKind('burrow_reed_pond_mill')).toBe('windmill_gust');
    expect(resolveLandmarkEasterEggKind('burrow_house_canon')).toBe('burrow_clock_chime');
    expect(resolveLandmarkEasterEggKind('molly_apple_bakery')).toBe('burrow_clock_chime');
    expect(resolveLandmarkEasterEggKind('cauldron')).toBe('burrow_clock_chime');
    expect(resolveLandmarkEasterEggKind('farmland_plot')).toBeNull();
  });

  it('triggers Ford Anglia flyover (5.5s), Owl Flock, Windmill Gust & Burrow Clock Chime with toastVi and sfx', () => {
    const sys = new MapEasterEggSystem();

    const r1 = sys.triggerLandmarkEasterEgg('arthur_ford_shed', 16, 22, 10_000);
    expect(r1.triggered).toBe(true);
    expect(r1.kind).toBe('ford_anglia_flyover');
    expect(r1.sfx).toBe('spell');
    expect(r1.toastVi).toContain('Ford Anglia');

    const r2 = sys.triggerLandmarkEasterEgg('owl_post_tower', 19, 20, 10_100);
    expect(r2.triggered).toBe(true);
    expect(r2.kind).toBe('owl_flock');
    expect(r2.sfx).toBe('owl');
    expect(r2.toastVi).toBeTruthy();

    const r3 = sys.triggerLandmarkEasterEgg('burrow_windmill_canon', 14, 18, 10_200);
    expect(r3.triggered).toBe(true);
    expect(r3.kind).toBe('windmill_gust');
    expect(r3.sfx).toBe('spell');

    const r4 = sys.triggerLandmarkEasterEgg('burrow_house_canon', 18, 24, 10_300);
    expect(r4.triggered).toBe(true);
    expect(r4.kind).toBe('burrow_clock_chime');
    expect(r4.sfx).toBe('click');

    const rUnknown = sys.triggerLandmarkEasterEgg('unknown_shed', 10, 10, 10_400);
    expect(rUnknown).toEqual({ triggered: false });

    const active = sys.getActiveEffects();
    expect(active).toHaveLength(4);
    expect(active[0].durationSec).toBe(FORD_ANGLIA_DURATION_SEC);
    expect(active[1].durationSec).toBe(OWL_FLOCK_DURATION_SEC);
    expect(active[2].durationSec).toBe(WINDMILL_GUST_DURATION_SEC);
    expect(active[3].durationSec).toBe(BURROW_CLOCK_CHIME_DURATION_SEC);
  });

  it('enforces an 8s per-landmark cooldown without blocking other landmarks', () => {
    const sys = new MapEasterEggSystem();
    expect(EASTER_EGG_COOLDOWN_MS).toBe(8_000);

    const first = sys.triggerLandmarkEasterEgg('arthur_ford_shed', 16, 22, 1_000);
    expect(first.triggered).toBe(true);

    // Rapid second click on the same landmark -> blocked by 8s cooldown
    const blocked = sys.triggerLandmarkEasterEgg('arthur_ford_shed', 16, 22, 4_500);
    expect(blocked.triggered).toBe(false);
    expect(blocked.kind).toBe('ford_anglia_flyover');
    expect(blocked.cooldownRemainingMs).toBe(4_500);
    expect(sys.getCooldownRemainingMs('arthur_ford_shed', 4_500)).toBe(4_500);

    // Different landmark triggers immediately while Ford Shed is on cooldown
    const other = sys.triggerLandmarkEasterEgg('molly_apple_bakery', 20, 22, 4_500);
    expect(other.triggered).toBe(true);
    expect(other.kind).toBe('burrow_clock_chime');

    // Just before 8s -> still blocked
    expect(sys.triggerLandmarkEasterEgg('arthur_ford_shed', 16, 22, 8_999).triggered).toBe(false);
    // At exact 8s -> triggers again!
    expect(sys.triggerLandmarkEasterEgg('arthur_ford_shed', 16, 22, 9_000).triggered).toBe(true);
  });

  it('advances trajectories smoothly via update(dt), drives windmill turbo-spin, and expires cleanly', () => {
    const sys = new MapEasterEggSystem();
    sys.triggerLandmarkEasterEgg('arthur_ford_shed', 16, 22, 1_000);
    sys.triggerLandmarkEasterEgg('burrow_owl_perch', 22, 20, 1_000);
    sys.triggerLandmarkEasterEgg('burrow_windmill_canon', 14, 18, 1_000);

    // Ignores invalid dt safely
    sys.update(0);
    sys.update(-0.5);
    sys.update(Number.NaN);
    expect(sys.getActiveEffects()).toHaveLength(3);

    // Step 1.5s forward
    for (let i = 0; i < 15; i++) sys.update(0.1);

    const fordEgg = sys.getActiveEffects().find((e) => e.kind === 'ford_anglia_flyover')!;
    const fordPose = sampleFordAngliaState(fordEgg, createFordAngliaPose());
    expect(fordPose.altPx).toBeGreaterThan(55);
    expect(fordPose.alpha).toBeGreaterThan(0.8);
    expect(Math.hypot(fordPose.gx - 16, fordPose.gy - 22)).toBeGreaterThan(1.5);

    const owlEgg = sys.getActiveEffects().find((e) => e.kind === 'owl_flock')!;
    const owlScratch = createOwlFlockMemberPose();
    const positions = new Set<string>();
    for (let idx = 0; idx < OWL_FLOCK_COUNT; idx++) {
      const op = sampleOwlFlockMember(owlEgg, idx, owlScratch);
      expect(op.alpha).toBeGreaterThan(0.5);
      expect(op.altPx).toBeGreaterThan(40);
      positions.add(`${op.gx.toFixed(2)},${op.gy.toFixed(2)}`);
    }
    expect(positions.size).toBe(OWL_FLOCK_COUNT);

    // Windmill turbo boost active near mill, neutral far away
    expect(sys.getWindmillTurboMultiplier(14, 18)).toBeGreaterThan(2.0);
    expect(sys.getWindmillTurboSpinRad(14, 18)).toBeGreaterThan(2.0);
    expect(sys.getWindmillTurboMultiplier(50, 50)).toBe(1);
    expect(sys.getWindmillTurboSpinRad(50, 50)).toBe(0);

    // Step another 4.5s -> total 6.0s > max duration 5.5s -> all expired cleanly
    for (let i = 0; i < 45; i++) sys.update(0.1);
    expect(sys.hasActiveEffects()).toBe(false);
    expect(sys.getActiveEffects()).toHaveLength(0);
    expect(sys.getWindmillTurboMultiplier(14, 18)).toBe(1);
  });

  it('renders all 4 active Easter Eggs onto Canvas2D safely (both normal and reducedMotion)', () => {
    const sys = new MapEasterEggSystem();
    sys.triggerLandmarkEasterEgg('arthur_ford_shed', 18, 24, 1_000);
    sys.triggerLandmarkEasterEgg('hogsmeade_owl_post', 18, 24, 1_000);
    sys.triggerLandmarkEasterEgg('burrow_reed_pond_mill', 18, 24, 1_000);
    sys.triggerLandmarkEasterEgg('cauldron', 18, 24, 1_000);
    for (let i = 0; i < 12; i++) sys.update(0.1);

    const calls: string[] = [];
    const mockCtx = {
      save: vi.fn(() => calls.push('save')),
      restore: vi.fn(() => calls.push('restore')),
      translate: vi.fn(),
      scale: vi.fn(),
      rotate: vi.fn(),
      beginPath: vi.fn(),
      closePath: vi.fn(),
      moveTo: vi.fn(),
      lineTo: vi.fn(),
      quadraticCurveTo: vi.fn(),
      arc: vi.fn(),
      ellipse: vi.fn(),
      fill: vi.fn(() => calls.push('fill')),
      stroke: vi.fn(() => calls.push('stroke')),
      fillRect: vi.fn(),
      fillText: vi.fn(),
      strokeText: vi.fn(),
      createRadialGradient: vi.fn(() => ({ addColorStop: vi.fn() })),
      createLinearGradient: vi.fn(() => ({ addColorStop: vi.fn() })),
    } as unknown as CanvasRenderingContext2D;

    const mockRenderer = {
      ctx: mockCtx,
      reducedMotion: false,
    } as unknown as IsometricRenderer;

    const mockSim = {
      grid: Array.from({ length: 72 }, () =>
        Array.from({ length: 72 }, () => ({ elevation: 0 }))
      ),
    } as unknown as ParkSimulation;

    const cam: Camera = { x: 0, y: 672, zoom: 0.85, viewRot: 0 };

    expect(() =>
      entitiesDrawMapEasterEggs(mockRenderer, mockSim, cam, 1280, 800, sys)
    ).not.toThrow();
    expect(calls.filter((c) => c === 'fill').length).toBeGreaterThan(20);

    // Reduced motion mode renders safely as well
    mockRenderer.reducedMotion = true;
    expect(() =>
      entitiesDrawMapEasterEggs(mockRenderer, mockSim, cam, 1280, 800, sys)
    ).not.toThrow();
  });
});
