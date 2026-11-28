import { describe, expect, it, vi } from 'vitest';
import { getPentatonicHarvestFreq, MagicalAudio } from '../audio';
import { IsometricRenderer, SQUASH_DURATION_MS } from '../renderer';
import { CrossLayerFlyingCollectibles } from '../../render/fx/flyingCollectibles';

function makeRenderer(reducedMotion = false): IsometricRenderer {
  const mockCtx = {
    canvas: { width: 1200, height: 800 },
    save: vi.fn(),
    restore: vi.fn(),
    translate: vi.fn(),
    scale: vi.fn(),
    rotate: vi.fn(),
    fillRect: vi.fn(),
    beginPath: vi.fn(),
    arc: vi.fn(),
    fill: vi.fn(),
    stroke: vi.fn(),
    setTransform: vi.fn(),
    createRadialGradient: vi.fn(() => ({ addColorStop: vi.fn() })),
    createLinearGradient: vi.fn(() => ({ addColorStop: vi.fn() })),
  };
  const mockCanvas = {
    getContext: vi.fn(() => mockCtx),
    clientWidth: 1200,
    clientHeight: 800,
  } as unknown as HTMLCanvasElement;
  const mockSprites = {
    get: vi.fn(),
    getMip: vi.fn(),
    getRaw: vi.fn(),
  } as any;

  const renderer = new IsometricRenderer(mockCanvas, mockSprites);
  renderer.reducedMotion = reducedMotion;
  renderer.juiceFx.setReducedMotion(reducedMotion);
  return renderer;
}

describe('AAA Lever 2 — Tactile Squash-and-Stretch, Flying Collectibles & Pentatonic Foley Audio', () => {
  describe('1. Elastic Volume-Preserving Squash-and-Stretch (460ms damped spring)', () => {
    it('produces outward squish, elastic rebound, preserves volume, and settles cleanly after 460ms', () => {
      const renderer = makeRenderer(false);
      const t0 = 10_000;
      renderer.squashMap.set('b_bakery', t0);

      // Early impulse (~55ms): crisp outward squish (sx > 1, sy < 1)
      const squish = renderer.getSquashScale('b_bakery', t0 + 55);
      expect(squish.sx).toBeGreaterThan(1.04);
      expect(squish.sy).toBeLessThan(0.96);
      // Volume preservation: sx * sy stays very close to 1.0
      expect(squish.sx * squish.sy).toBeGreaterThan(0.99);
      expect(squish.sx * squish.sy).toBeLessThan(1.02);

      // Rebound #1 (~230ms, t = 0.5): tall vertical stretch (sx < 1, sy > 1)
      const rebound1 = renderer.getSquashScale('b_bakery', t0 + 230);
      expect(rebound1.sx).toBeLessThan(1);
      expect(rebound1.sy).toBeGreaterThan(1);

      // Rebound #2 (~383ms, t = 5/6): softer secondary squish (sx > 1, sy < 1, smaller amplitude than initial)
      const rebound2 = renderer.getSquashScale('b_bakery', t0 + 383);
      expect(rebound2.sx).toBeGreaterThan(1);
      expect(rebound2.sy).toBeLessThan(1);
      expect(Math.abs(rebound2.sx - 1)).toBeLessThan(Math.abs(squish.sx - 1));

      // Settles cleanly back to { sx: 1, sy: 1 } at/after 460ms and cleans squashMap
      const settled = renderer.getSquashScale('b_bakery', t0 + SQUASH_DURATION_MS);
      expect(settled).toEqual({ sx: 1, sy: 1 });
      expect(renderer.squashMap.has('b_bakery')).toBe(false);
    });

    it('returns { sx: 1, sy: 1 } under prefers-reduced-motion even if squashMap has an entry', () => {
      const renderer = makeRenderer(true);
      const t0 = 20_000;
      // triggerSquash is ignored under reduced motion
      renderer.triggerSquash('b_plot');
      expect(renderer.squashMap.size).toBe(0);

      // Even if a pre-existing entry was present before toggling reducedMotion
      renderer.squashMap.set('b_plot', t0);
      expect(renderer.getSquashScale('b_plot', t0 + 55)).toEqual({ sx: 1, sy: 1 });
      expect(renderer.getSquashScale('b_plot', t0 + 230)).toEqual({ sx: 1, sy: 1 });
    });

    it('fires onBarnHarvestFlightArrive when pooled crop harvest flights complete in tickJuice', () => {
      const renderer = makeRenderer(false);
      const arrivals: number[] = [];
      renderer.onBarnHarvestFlightArrive = (count) => arrivals.push(count);

      const spawned = renderer.juiceFx.spawnHarvestFlight(400, 360, 120, 70, null, '#fde047', 2);
      expect(spawned).toBe(2);

      for (let i = 0; i < 40; i++) {
        renderer.tickJuice(0.04);
      }

      const totalArrived = arrivals.reduce((acc, n) => acc + n, 0);
      expect(totalArrived).toBe(2);
    });
  });

  describe('2. Pentatonic Harvest Scale Helper (getPentatonicHarvestFreq)', () => {
    it('ascends strictly monotonically across C-major pentatonic degrees 0..7 and clamps cleanly', () => {
      const expected = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];
      for (let i = 0; i < expected.length; i++) {
        expect(getPentatonicHarvestFreq(i)).toBeCloseTo(expected[i], 2);
        if (i > 0) {
          expect(getPentatonicHarvestFreq(i)).toBeGreaterThan(getPentatonicHarvestFreq(i - 1));
        }
      }
      // Clamping & safety bounds
      expect(getPentatonicHarvestFreq(-3)).toBeCloseTo(523.25, 2);
      expect(getPentatonicHarvestFreq(8)).toBeCloseTo(1318.51, 2);
      expect(getPentatonicHarvestFreq(999)).toBeCloseTo(1318.51, 2);
      expect(getPentatonicHarvestFreq(Number.NaN)).toBeCloseTo(523.25, 2);
    });
  });

  describe('3. Layered Harvest Chime, HUD Arrival Clink & Tactile Wood Tap (getMasterOutput routing)', () => {
    it('routes playHudArrivalClink, playTactileWoodTap, and playHarvestBubble safely through getMasterOutput', () => {
      const origWin = globalThis.window;
      const destinationNode = { tag: 'destination' };
      let masterFilterNode: unknown = null;
      const gainConnectTargets: unknown[] = [];
      const startedFreqs: number[] = [];

      const mockCtx = {
        state: 'running' as AudioContextState,
        currentTime: 10,
        sampleRate: 44100,
        destination: destinationNode,
        createBiquadFilter: vi.fn(() => {
          const node = {
            type: 'lowpass',
            frequency: { value: 20000, setTargetAtTime: vi.fn() },
            Q: { value: 0.707 },
            connect: vi.fn((dest: unknown) => {
              if (dest === destinationNode) masterFilterNode = node;
            }),
          };
          return node;
        }),
        createOscillator: vi.fn(() => ({
          type: 'sine',
          frequency: {
            setValueAtTime: vi.fn((freq: number) => {
              startedFreqs.push(freq);
            }),
            exponentialRampToValueAtTime: vi.fn(),
          },
          connect: vi.fn(),
          start: vi.fn(),
          stop: vi.fn(),
        })),
        createGain: vi.fn(() => ({
          gain: {
            value: 1,
            setValueAtTime: vi.fn(),
            exponentialRampToValueAtTime: vi.fn(),
          },
          connect: vi.fn((target: unknown) => {
            gainConnectTargets.push(target);
          }),
        })),
      } as unknown as AudioContext;

      try {
        (globalThis as unknown as { window: unknown }).window = {
          AudioContext: function MockAudioCtx() {
            return mockCtx;
          },
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
        };

        const audio = new MagicalAudio();
        (audio as unknown as { ctx: AudioContext }).ctx = mockCtx;

        // Tactile wood tap (~180Hz -> 110Hz) routed through masterFilter
        audio.playTactileWoodTap();
        expect(masterFilterNode).not.toBeNull();
        expect(gainConnectTargets).toContain(masterFilterNode);
        expect(gainConnectTargets).not.toContain(destinationNode);
        expect(startedFreqs.some((f) => f >= 165 && f <= 200)).toBe(true);

        // HUD arrival clink routed through masterFilter & throttled >= 75ms
        const beforeClinkCount = gainConnectTargets.length;
        audio.playHudArrivalClink('galleons', 0);
        const afterFirstClink = gainConnectTargets.length;
        expect(afterFirstClink).toBeGreaterThan(beforeClinkCount);
        expect(gainConnectTargets).not.toContain(destinationNode);

        // Immediate second clink (<75ms) is throttled
        audio.playHudArrivalClink('barn', 1);
        expect(gainConnectTargets.length).toBe(afterFirstClink);

        // Pentatonic harvest bubble streak advances within 1650ms window
        startedFreqs.length = 0;
        const nowSpy = vi.spyOn(performance, 'now');
        nowSpy.mockReturnValue(1000);
        audio.playHarvestBubble();
        nowSpy.mockReturnValue(1500); // +500ms within 1650ms -> D5 (587.33 Hz)
        audio.playHarvestBubble();
        nowSpy.mockReturnValue(4000); // +2500ms > 1650ms -> resets to C5 (523.25 Hz)
        audio.playHarvestBubble();
        nowSpy.mockRestore();

        expect(startedFreqs).toContain(523.25);
        expect(startedFreqs).toContain(587.33);
        expect(gainConnectTargets).not.toContain(destinationNode);
      } finally {
        if (origWin === undefined) {
          delete (globalThis as unknown as { window?: Window }).window;
        } else {
          (globalThis as unknown as { window: unknown }).window = origWin;
        }
      }
    });

    it('never throws when muted or running headless without AudioContext', () => {
      const audio = new MagicalAudio();
      expect(() => audio.playTactileWoodTap()).not.toThrow();
      expect(() => audio.playHudArrivalClink('galleons', 0)).not.toThrow();
      expect(() => audio.playHudArrivalClink('stars', 1)).not.toThrow();
      expect(() => audio.playHudArrivalClink('sand', 2)).not.toThrow();
      expect(() => audio.playHudArrivalClink('xp', 3)).not.toThrow();
      expect(() => audio.playHudArrivalClink('barn', 4)).not.toThrow();
      expect(() => audio.playHarvestBubble()).not.toThrow();

      audio.enabled = false;
      expect(() => audio.playTactileWoodTap()).not.toThrow();
      expect(() => audio.playHudArrivalClink('galleons', 0)).not.toThrow();
      expect(() => audio.playHarvestBubble()).not.toThrow();
    });
  });

  describe('4. Expressive Flying Collectibles Reduced-Motion Respect', () => {
    it('skips WAAPI bounce and invokes onArrival cleanly under reduced motion', () => {
      const origWin = globalThis.window;
      const animateSpy = vi.fn();
      const targetEl = {
        getBoundingClientRect: () => ({ left: 100, top: 20, width: 60, height: 28 }),
        animate: animateSpy,
        classList: { add: vi.fn(), remove: vi.fn() },
      };
      const fakeRoot = {
        querySelector: vi.fn(() => targetEl),
      } as unknown as HTMLElement;
      const onArrival = vi.fn();

      try {
        (globalThis as unknown as { window: unknown }).window = {
          matchMedia: vi.fn(() => ({ matches: true })),
        };
        const fly = new CrossLayerFlyingCollectibles(fakeRoot, { onArrival });
        const ok = fly.spawnBurstToHud('stars', 3, 200, 200);
        expect(ok).toBe(true);
        expect(onArrival).toHaveBeenCalledWith('stars', 0);
        expect(animateSpy).not.toHaveBeenCalled();
        expect(fly.getActiveCount()).toBe(0);
      } finally {
        if (origWin === undefined) {
          delete (globalThis as unknown as { window?: Window }).window;
        } else {
          (globalThis as unknown as { window: unknown }).window = origWin;
        }
      }
    });
  });
});
