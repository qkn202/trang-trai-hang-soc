import { describe, expect, it, vi } from 'vitest';
import {
  AudioCeilingController,
  computeFoleyPlaybackVariation,
  computeSpatialCue,
  getFanfareSequence,
  MagicalAudio,
  pickBgmMood,
  SFX_ATLAS_CUES,
  SfxAtlasCueId,
  softClipGain,
} from '../audio';

describe('Adaptive BGM Mood Engine (pickBgmMood)', () => {
  describe('Festival Priority Overrides', () => {
    it('overrides clear daylight during festival', () => {
      expect(pickBgmMood('day', 'clear', true)).toBe('festival');
    });

    it('overrides severe storm during festival (edge case: festival + storm -> festival)', () => {
      expect(pickBgmMood('day', 'storm', true)).toBe('festival');
    });

    it('overrides nighttime storm during festival', () => {
      expect(pickBgmMood('night', 'storm', true)).toBe('festival');
    });

    it('overrides dusk rain during festival', () => {
      expect(pickBgmMood('dusk', 'rain', true)).toBe('festival');
    });

    it('overrides dawn snow during festival', () => {
      expect(pickBgmMood('dawn', 'snow', true)).toBe('festival');
    });

    it('overrides nighttime fog during festival', () => {
      expect(pickBgmMood('night', 'fog', true)).toBe('festival');
    });

    it('overrides dusk cloudy during festival', () => {
      expect(pickBgmMood('dusk', 'cloudy', true)).toBe('festival');
    });

    it('overrides fireflies night during festival', () => {
      expect(pickBgmMood('night', 'fireflies', true)).toBe('festival');
    });
  });

  describe('Storm Priority (festival inactive)', () => {
    it('selects storm during daytime storm', () => {
      expect(pickBgmMood('day', 'storm', false)).toBe('storm');
    });

    it('selects storm during nighttime storm (storm overrides night)', () => {
      expect(pickBgmMood('night', 'storm', false)).toBe('storm');
    });

    it('selects storm during dusk storm (storm overrides dusk)', () => {
      expect(pickBgmMood('dusk', 'storm', false)).toBe('storm');
    });

    it('selects storm during dawn storm', () => {
      expect(pickBgmMood('dawn', 'storm', false)).toBe('storm');
    });
  });

  describe('Rain / Snow / Fog Weather (weather in [rain, snow, fog])', () => {
    it('maps daytime rain to rain mood', () => {
      expect(pickBgmMood('day', 'rain', false)).toBe('rain');
    });

    it('maps nighttime rain to rain mood', () => {
      expect(pickBgmMood('night', 'rain', false)).toBe('rain');
    });

    it('maps dusk rain to rain mood', () => {
      expect(pickBgmMood('dusk', 'rain', false)).toBe('rain');
    });

    it('maps dawn rain to rain mood', () => {
      expect(pickBgmMood('dawn', 'rain', false)).toBe('rain');
    });

    it('maps daytime snow to rain mood', () => {
      expect(pickBgmMood('day', 'snow', false)).toBe('rain');
    });

    it('maps nighttime snow to rain mood', () => {
      expect(pickBgmMood('night', 'snow', false)).toBe('rain');
    });

    it('maps dusk snow to rain mood', () => {
      expect(pickBgmMood('dusk', 'snow', false)).toBe('rain');
    });

    it('maps dawn snow to rain mood', () => {
      expect(pickBgmMood('dawn', 'snow', false)).toBe('rain');
    });

    it('maps daytime fog to rain mood', () => {
      expect(pickBgmMood('day', 'fog', false)).toBe('rain');
    });

    it('maps nighttime fog to rain mood', () => {
      expect(pickBgmMood('night', 'fog', false)).toBe('rain');
    });

    it('maps dusk fog to rain mood', () => {
      expect(pickBgmMood('dusk', 'fog', false)).toBe('rain');
    });

    it('maps dawn fog to rain mood', () => {
      expect(pickBgmMood('dawn', 'fog', false)).toBe('rain');
    });
  });

  describe('Night & Dusk Time-of-Day (festival & bad weather inactive)', () => {
    it('selects night for clear night', () => {
      expect(pickBgmMood('night', 'clear', false)).toBe('night');
    });

    it('selects night for clear dusk', () => {
      expect(pickBgmMood('dusk', 'clear', false)).toBe('night');
    });

    it('selects night for cloudy night', () => {
      expect(pickBgmMood('night', 'cloudy', false)).toBe('night');
    });

    it('selects night for cloudy dusk', () => {
      expect(pickBgmMood('dusk', 'cloudy', false)).toBe('night');
    });

    it('selects night for night with fireflies', () => {
      expect(pickBgmMood('night', 'fireflies', false)).toBe('night');
    });

    it('selects night for dusk with fireflies', () => {
      expect(pickBgmMood('dusk', 'fireflies', false)).toBe('night');
    });

    it('selects night for sunny weather at night', () => {
      expect(pickBgmMood('night', 'sunny', false)).toBe('night');
    });
  });

  describe('Day & Dawn Peaceful Weather', () => {
    it('selects day for clear day', () => {
      expect(pickBgmMood('day', 'clear', false)).toBe('day');
    });

    it('selects day for clear dawn', () => {
      expect(pickBgmMood('dawn', 'clear', false)).toBe('day');
    });

    it('selects day for cloudy day', () => {
      expect(pickBgmMood('day', 'cloudy', false)).toBe('day');
    });

    it('selects day for cloudy dawn', () => {
      expect(pickBgmMood('dawn', 'cloudy', false)).toBe('day');
    });

    it('selects day for fireflies during day', () => {
      expect(pickBgmMood('day', 'fireflies', false)).toBe('day');
    });

    it('selects day for sunny day (WeatherKind canonical sunny)', () => {
      expect(pickBgmMood('day', 'sunny', false)).toBe('day');
    });
  });

  describe('P2 — Audio Ceiling (5-Bus Mixer, Soft Limiter, Modal Ducking, 3-Stem Intensity, Spatial Cue)', () => {
    it('prevents clipping above headroom via softClipGain', () => {
      expect(softClipGain(0)).toBe(0);
      expect(softClipGain(-1)).toBe(0);
      expect(softClipGain(0.5)).toBeCloseTo(0.5);
      expect(softClipGain(2.5, 0.94)).toBeLessThanOrEqual(0.94);
      expect(softClipGain(10.0, 0.94)).toBeLessThanOrEqual(0.94);
    });

    it('ducks music and ambience smoothly when modal opens and restores when modal closes', () => {
      const ctrl = new AudioCeilingController();
      const baseMusic = ctrl.getEffectiveBusGain('music');
      const baseAmb = ctrl.getEffectiveBusGain('ambience');
      const baseSfx = ctrl.getEffectiveBusGain('sfx');

      ctrl.setModalDucking(true);
      expect(ctrl.isModalDucked()).toBe(true);
      for (let i = 0; i < 10; i++) ctrl.tick(0.05);

      const duckedMusic = ctrl.getEffectiveBusGain('music');
      const duckedAmb = ctrl.getEffectiveBusGain('ambience');
      expect(duckedMusic).toBeLessThan(baseMusic * 0.5);
      expect(duckedAmb).toBeLessThan(baseAmb * 0.6);
      // SFX is not ducked by modal
      expect(ctrl.getEffectiveBusGain('sfx')).toBeCloseTo(baseSfx);

      // Restore modal ducking
      ctrl.setModalDucking(false);
      expect(ctrl.isModalDucked()).toBe(false);
      for (let i = 0; i < 10; i++) ctrl.tick(0.05);
      expect(ctrl.getEffectiveBusGain('music')).toBeCloseTo(baseMusic, 2);
      expect(ctrl.getEffectiveBusGain('ambience')).toBeCloseTo(baseAmb, 2);
    });

    it('transitions 3-stem intensity smoothly on pulse and decays back to baseline without clipping', () => {
      const ctrl = new AudioCeilingController();
      expect(ctrl.getStems().intensity).toBe(0);

      ctrl.triggerIntensityPulse(0.6);
      ctrl.tick(0.2);
      const midIntensity = ctrl.getStems().intensity;
      expect(midIntensity).toBeGreaterThan(0.2);
      expect(ctrl.getEffectiveBusGain('music')).toBeLessThanOrEqual(0.94);

      // Natural decay over several seconds
      for (let i = 0; i < 40; i++) ctrl.tick(0.2);
      expect(ctrl.getStems().intensity).toBe(0);
    });

    it('computes bounded stereo pan [-0.75..0.75] and distance attenuation for spatial cues', () => {
      const leftCue = computeSpatialCue(50, 300, 1000, 600, 1.0);
      const centerCue = computeSpatialCue(500, 300, 1000, 600, 1.0);
      const rightCue = computeSpatialCue(950, 300, 1000, 600, 1.0);

      expect(leftCue.pan).toBeLessThan(0);
      expect(leftCue.pan).toBeGreaterThanOrEqual(-0.75);
      expect(centerCue.pan).toBe(0);
      expect(rightCue.pan).toBeGreaterThan(0);
      expect(rightCue.pan).toBeLessThanOrEqual(0.75);
      expect(centerCue.gainMul).toBeGreaterThan(leftCue.gainMul);
    });

    it('returns non-empty polyphonic fanfare sequences for win, harvest_combo, build_complete, unveil_ribbon', () => {
      expect(getFanfareSequence('win').length).toBeGreaterThanOrEqual(4);
      expect(getFanfareSequence('harvest_combo').length).toBeGreaterThanOrEqual(3);
      expect(getFanfareSequence('build_complete').length).toBeGreaterThanOrEqual(4);
      expect(getFanfareSequence('unveil_ribbon').length).toBeGreaterThanOrEqual(4);
    });

    it('defers rain/river ambience while suspended, replays on resume, and routes thunder through masterFilter', async () => {
      const origWin = globalThis.window;
      let ctxState: AudioContextState = 'suspended';
      let resolveResume: (() => void) | null = null;
      let bufferSourcesStarted = 0;
      const gainConnectTargets: unknown[] = [];
      let masterFilterNode: unknown = null;
      const destinationNode = { tag: 'destination' };
      const listeners = new Map<string, () => void>();

      const mockCtx = {
        get state() {
          return ctxState;
        },
        currentTime: 5,
        sampleRate: 44100,
        destination: destinationNode,
        resume: vi.fn(
          () =>
            new Promise<void>((resolve) => {
              resolveResume = () => {
                ctxState = 'running';
                resolve();
              };
            })
        ),
        createBuffer: vi.fn((_c: number, len: number, sr: number) => ({
          sampleRate: sr,
          length: len,
          getChannelData: () => new Float32Array(len),
        })),
        createBufferSource: vi.fn(() => ({
          buffer: null,
          loop: false,
          connect: vi.fn(),
          disconnect: vi.fn(),
          start: vi.fn(() => {
            bufferSourcesStarted++;
          }),
          stop: vi.fn(),
        })),
        createBiquadFilter: vi.fn(() => {
          const node = {
            type: 'lowpass',
            frequency: { value: 20000, setValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn(), setTargetAtTime: vi.fn() },
            Q: { value: 1 },
            connect: vi.fn((dest: unknown) => {
              if (dest === destinationNode) {
                masterFilterNode = node;
              }
            }),
          };
          return node;
        }),
        createGain: vi.fn(() => ({
          gain: {
            value: 1,
            setValueAtTime: vi.fn(),
            exponentialRampToValueAtTime: vi.fn(),
            setTargetAtTime: vi.fn(),
          },
          connect: vi.fn((target: unknown) => {
            gainConnectTargets.push(target);
          }),
          disconnect: vi.fn(),
        })),
      } as unknown as AudioContext;

      try {
        (globalThis as unknown as { window: unknown }).window = {
          AudioContext: function MockAudioCtx() {
            return mockCtx;
          },
          addEventListener: vi.fn((ev: string, fn: () => void) => {
            listeners.set(ev, fn);
          }),
          removeEventListener: vi.fn(),
        };

        const audio = new MagicalAudio();
        // Simulate first tap unlocking while AudioContext resume is still pending
        (audio as unknown as { unlocked: boolean }).unlocked = true;
        // Force ctx creation in suspended state without resuming yet
        (audio as unknown as { ctx: AudioContext }).ctx = mockCtx;

        // Calling setRainIntensity while suspended (resume still pending async on iOS Safari) must defer without committing
        audio.setRainIntensity(0.8);
        audio.setRiverAmbienceIntensity(0.6);
        expect(bufferSourcesStarted).toBe(0);

        // Async resume resolves -> pending rain + river sources start immediately
        (resolveResume as (() => void) | null)?.();
        await Promise.resolve();
        await Promise.resolve();
        expect(bufferSourcesStarted).toBe(2);

        // Thunder must route through masterFilter, never directly to ctx.destination
        gainConnectTargets.length = 0;
        audio.playThunder(0.9, 0);
        expect(gainConnectTargets).toContain(masterFilterNode);
        expect(gainConnectTargets).not.toContain(destinationNode);
      } finally {
        if (origWin === undefined) {
          delete (globalThis as unknown as { window?: Window }).window;
        } else {
          (globalThis as unknown as { window?: Window }).window = origWin;
        }
      }
    });
  });

  describe('Step 2 — Bonus Arcade Physical Foley Atlas, HSFoley Bridge, Warm BGM & Smooth Minigame Ducking', () => {
    const BONUS_ARCADE_CUES: readonly SfxAtlasCueId[] = [
      'gem_place',
      'gem_shatter',
      'fruit_drop',
      'fruit_merge_juicy',
      'plant_pop',
      'pea_shoot',
      'zombie_bonk',
      'arcade_win_chime',
    ];

    async function loadNodeFsAndPath() {
      const fs = (await import(/* @vite-ignore */ 'node:' + 'fs')) as unknown as {
        existsSync: (p: string) => boolean;
        statSync: (p: string) => { size: number };
        readFileSync: (p: string, enc: string) => string;
      };
      const pathMod = (await import(/* @vite-ignore */ 'node:' + 'path')) as {
        resolve: (...parts: string[]) => string;
      };
      const proc = (globalThis as unknown as { process: { cwd: () => string } }).process;
      return { fs, path: pathMod, rootDir: proc.cwd() };
    }

    it('registers all 30 SFX atlas cues (including 8 Bonus Arcade foley cues) with non-overlapping monotonic bounds and lean MP3 (< 450 KB)', async () => {
      const { fs, path, rootDir } = await loadNodeFsAndPath();
      const entries = Object.entries(SFX_ATLAS_CUES);
      expect(entries.length).toBe(30);

      for (const cue of BONUS_ARCADE_CUES) {
        expect(SFX_ATLAS_CUES[cue], `missing cue ${cue}`).toBeDefined();
        expect(SFX_ATLAS_CUES[cue].duration).toBeGreaterThanOrEqual(0.28);
        expect(SFX_ATLAS_CUES[cue].offset).toBeGreaterThan(19.0);
      }

      let prevEnd = -1;
      for (const [id, spec] of entries) {
        expect(spec.duration, `${id} duration`).toBeGreaterThan(0.2);
        expect(spec.offset, `${id} offset must not overlap previous cue`).toBeGreaterThan(prevEnd);
        prevEnd = spec.offset + spec.duration;
      }
      expect(prevEnd).toBeLessThanOrEqual(25.25);

      const atlasPath = path.resolve(rootDir, 'public/audio/sfx_atlas.mp3');
      expect(fs.existsSync(atlasPath)).toBe(true);
      const atlasBytes = fs.statSync(atlasPath).size;
      expect(atlasBytes).toBeGreaterThan(250_000);
      expect(atlasBytes).toBeLessThan(450 * 1024);

      // Organic percussive bonus cues get subtle variation; musical triumph & marimba stay strictly in tune
      expect(computeFoleyPlaybackVariation('arcade_win_chime', 2, 0.9)).toEqual({
        rateMult: 1.0,
        shelfGainDb: 0,
      });
      expect(computeFoleyPlaybackVariation('fruit_merge_juicy', 2, 0.9)).toEqual({
        rateMult: 1.0,
        shelfGainDb: 0,
      });
      const peaVar = computeFoleyPlaybackVariation('pea_shoot', 1, 0.9);
      expect(peaVar.rateMult).not.toBe(1.0);
      expect(peaVar.rateMult).toBeGreaterThanOrEqual(0.93);
      expect(peaVar.rateMult).toBeLessThanOrEqual(1.07);
    });

    it('ships all 5 warm-mastered acoustic BGM tracks within size caps (400 KB .. 900 KB)', async () => {
      const { fs, path, rootDir } = await loadNodeFsAndPath();
      for (const mood of ['day', 'night', 'festival', 'rain', 'storm']) {
        const mp3Path = path.resolve(rootDir, `public/audio/bgm_${mood}.mp3`);
        expect(fs.existsSync(mp3Path), `${mp3Path} exists`).toBe(true);
        const bytes = fs.statSync(mp3Path).size;
        expect(bytes, `bgm_${mood}.mp3 > 400 KB`).toBeGreaterThan(400 * 1024);
        expect(bytes, `bgm_${mood}.mp3 <= 900 KB`).toBeLessThanOrEqual(900 * 1024);
      }
    });

    it('keeps public/minigames/hs-foley.js cue table in 1:1 sync with SFX_ATLAS_CUES, handles mute/offline fallback, and wires block-blast.html, pvz.html & bubble-shooter.html', async () => {
      const { fs, path, rootDir } = await loadNodeFsAndPath();
      const foleySrc = fs.readFileSync(path.resolve(rootDir, 'public/minigames/hs-foley.js'), 'utf8');
      const bbHtml = fs.readFileSync(path.resolve(rootDir, 'public/minigames/block-blast.html'), 'utf8');
      const pvzHtml = fs.readFileSync(path.resolve(rootDir, 'public/minigames/pvz.html'), 'utf8');
      const bsHtml = fs.readFileSync(path.resolve(rootDir, 'public/minigames/bubble-shooter.html'), 'utf8');

      expect(bbHtml).toContain('<script src="./hs-foley.js"></script>');
      expect(bbHtml).toContain("'gem_place'");
      expect(bbHtml).toContain("'gem_shatter'");
      expect(bbHtml).toContain("'arcade_win_chime'");
      expect(pvzHtml).toContain('<script src="./hs-foley.js"></script>');
      expect(pvzHtml).toContain("'plant_pop'");
      expect(pvzHtml).toContain("'arcade_win_chime'");
      expect(bsHtml).toContain('<script src="./hs-foley.js"></script>');
      expect(bsHtml).toContain("'arcade_win_chime'");

      // Execute hs-foley.js in an isolated fake window with mock WebAudio & fetch
      const startedCalls: Array<{ offset: number; duration: number; rate: number; gain: number }> = [];
      let fetchCount = 0;
      const fakeDecodedBuffer = { duration: 25.25 };
      const fakeCtx = {
        state: 'running',
        currentTime: 2.0,
        destination: { tag: 'dest' },
        resume: vi.fn(() => Promise.resolve()),
        suspend: vi.fn(() => Promise.resolve()),
        createDynamicsCompressor: vi.fn(() => ({
          threshold: { value: 0 },
          knee: { value: 0 },
          ratio: { value: 0 },
          attack: { value: 0 },
          release: { value: 0 },
          connect: vi.fn(),
        })),
        createGain: vi.fn(() => {
          const node = {
            _lastGain: 1,
            gain: {
              value: 1,
              setValueAtTime: vi.fn((v: number) => {
                node._lastGain = v;
              }),
              exponentialRampToValueAtTime: vi.fn(),
              setTargetAtTime: vi.fn(),
            },
            connect: vi.fn(),
          };
          return node;
        }),
        createBufferSource: vi.fn(() => {
          let rateVal = 1.0;
          let lastGain = 0;
          return {
            buffer: null,
            playbackRate: {
              setValueAtTime: vi.fn((r: number) => {
                rateVal = r;
              }),
            },
            connect: vi.fn((g: { _lastGain?: number }) => {
              lastGain = g?._lastGain ?? 0;
            }),
            start: vi.fn((_when: number, offset: number, duration: number) => {
              startedCalls.push({ offset, duration, rate: rateVal, gain: lastGain });
            }),
          };
        }),
        decodeAudioData: vi.fn((_ab: ArrayBuffer, ok?: (buf: unknown) => void) => {
          ok?.(fakeDecodedBuffer);
          return Promise.resolve(fakeDecodedBuffer);
        }),
      };

      const fakeGlobal: Record<string, unknown> = {
        AudioContext: function FakeAC() {
          return fakeCtx;
        },
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      };
      const origFetch = globalThis.fetch;
      globalThis.fetch = vi.fn(() => {
        fetchCount++;
        return Promise.resolve({
          ok: true,
          arrayBuffer: () => Promise.resolve(new ArrayBuffer(16)),
        } as unknown as Response);
      });

      try {
        const loader = new Function('window', 'globalThis', foleySrc);
        loader(fakeGlobal, fakeGlobal);

        const hsFoley = fakeGlobal.HSFoley as {
          ATLAS_URL: string;
          CUES: Record<string, { offset: number; duration: number }>;
          play: (cue: string, opts?: { rate?: number; gain?: number; jitter?: number }) => boolean;
          unlock: () => boolean;
          setMuted: (m: boolean) => boolean;
          isMuted: () => boolean;
          isReady: () => boolean;
        };

        expect(hsFoley).toBeDefined();
        expect(hsFoley.ATLAS_URL).toBe('../audio/sfx_atlas.mp3');
        expect(Object.keys(hsFoley.CUES).sort()).toEqual(Object.keys(SFX_ATLAS_CUES).sort());
        for (const [id, spec] of Object.entries(SFX_ATLAS_CUES)) {
          expect(hsFoley.CUES[id]).toEqual(spec);
        }

        // Playing before unlock/decode fails gracefully without throwing
        expect(hsFoley.play('fruit_drop')).toBe(false);

        // First gesture unlocks & loads atlas once
        expect(hsFoley.unlock()).toBe(true);
        await new Promise((resolve) => setTimeout(resolve, 0));
        expect(fetchCount).toBe(1);
        expect(hsFoley.isReady()).toBe(true);

        // Playing new bonus cues uses exact offsets & respects options
        expect(hsFoley.play('fruit_merge_juicy', { rate: 1.25, gain: 0.5, jitter: 0 })).toBe(true);
        expect(startedCalls).toHaveLength(1);
        expect(startedCalls[0].offset).toBe(SFX_ATLAS_CUES.fruit_merge_juicy.offset);
        expect(startedCalls[0].duration).toBe(SFX_ATLAS_CUES.fruit_merge_juicy.duration);
        expect(startedCalls[0].rate).toBeCloseTo(1.25, 3);

        // Mute sync silences playback cleanly
        hsFoley.setMuted(true);
        expect(hsFoley.isMuted()).toBe(true);
        expect(hsFoley.play('gem_place')).toBe(false);
        expect(startedCalls).toHaveLength(1);
        hsFoley.setMuted(false);
        expect(hsFoley.play('gem_shatter', { gain: 0.48 })).toBe(true);
        expect(startedCalls).toHaveLength(2);

        // Offline / blocked fetch fallback fails silently without throwing
        globalThis.fetch = vi.fn(() => Promise.reject(new Error('offline')));
        const offlineGlobal: Record<string, unknown> = {
          AudioContext: function FakeAC() {
            return fakeCtx;
          },
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
        };
        loader(offlineGlobal, offlineGlobal);
        const offlineFoley = offlineGlobal.HSFoley as typeof hsFoley;
        expect(() => offlineFoley.unlock()).not.toThrow();
        await new Promise((resolve) => setTimeout(resolve, 0));
        expect(offlineFoley.isReady()).toBe(false);
        expect(offlineFoley.play('fruit_drop')).toBe(false);
      } finally {
        globalThis.fetch = origFetch;
      }
    });

    it('ramps music & ambience smoothly on setMinigameDucking without clipping and restores cleanly', () => {
      const ctrl = new AudioCeilingController();
      const baseMusic = ctrl.getEffectiveBusGain('music');
      const baseAmb = ctrl.getEffectiveBusGain('ambience');
      const baseSfx = ctrl.getEffectiveBusGain('sfx');

      ctrl.setMinigameDucking(true, { musicFloor: 0.14, ambienceFloor: 0.12, rampSec: 0.4 });
      expect(ctrl.isMinigameDucked()).toBe(true);

      // Halfway through 0.4s ramp: smoothly descending (no abrupt snap to floor)
      ctrl.tick(0.15);
      const midMusic = ctrl.getEffectiveBusGain('music');
      expect(midMusic).toBeLessThan(baseMusic);
      expect(midMusic).toBeGreaterThan(baseMusic * 0.25);

      // Finish ramp: reaches deep minigame floor while keeping SFX un-ducked
      for (let i = 0; i < 10; i++) ctrl.tick(0.05);
      const duckedMusic = ctrl.getEffectiveBusGain('music');
      const duckedAmb = ctrl.getEffectiveBusGain('ambience');
      expect(duckedMusic).toBeLessThan(baseMusic * 0.2);
      expect(duckedAmb).toBeLessThan(baseAmb * 0.2);
      expect(ctrl.getEffectiveBusGain('sfx')).toBeCloseTo(baseSfx, 3);

      // Exiting minigame hall restores smoothly back to Valley volume without clipping
      ctrl.setMinigameDucking(false);
      expect(ctrl.isMinigameDucked()).toBe(false);
      for (let i = 0; i < 12; i++) {
        ctrl.tick(0.05);
        expect(ctrl.getEffectiveBusGain('music')).toBeLessThanOrEqual(0.94);
      }
      expect(ctrl.getEffectiveBusGain('music')).toBeCloseTo(baseMusic, 2);
      expect(ctrl.getEffectiveBusGain('ambience')).toBeCloseTo(baseAmb, 2);
    });

    it('schedules smooth Web Audio ramps in MagicalAudio.setMinigameDucking and plays playArcadeFoley safely', () => {
      const origWin = globalThis.window;
      const filterTargets: number[] = [];
      const bgmGainTargets: number[] = [];
      const startedCues: Array<{ offset: number; duration: number }> = [];
      const destinationNode = { tag: 'dest' };

      const mockCtx = {
        state: 'running' as AudioContextState,
        currentTime: 4,
        sampleRate: 44100,
        destination: destinationNode,
        createBiquadFilter: vi.fn(() => ({
          type: 'lowpass',
          frequency: {
            value: 20000,
            setTargetAtTime: vi.fn((val: number) => filterTargets.push(val)),
            setValueAtTime: vi.fn(),
          },
          Q: { value: 0.707 },
          gain: { setValueAtTime: vi.fn() },
          connect: vi.fn(),
        })),
        createGain: vi.fn(() => ({
          gain: {
            value: 1,
            setValueAtTime: vi.fn(),
            exponentialRampToValueAtTime: vi.fn(),
            setTargetAtTime: vi.fn(),
          },
          connect: vi.fn(),
        })),
        createBufferSource: vi.fn(() => ({
          buffer: null,
          playbackRate: { setValueAtTime: vi.fn() },
          connect: vi.fn(),
          start: vi.fn((_w: number, offset: number, duration: number) => {
            startedCues.push({ offset, duration });
          }),
        })),
      } as unknown as AudioContext;

      try {
        (globalThis as unknown as { window: unknown }).window = {
          AudioContext: function MockAC() {
            return mockCtx;
          },
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
        };

        const audio = new MagicalAudio();
        (audio as unknown as { ctx: AudioContext }).ctx = mockCtx;
        (audio as unknown as { sfxAtlasBuffer: unknown }).sfxAtlasBuffer = { duration: 25.25 };
        // Attach a mocked routed BGM gain node on slotA to verify smooth gain target glide
        const slotA = (audio as unknown as {
          slotA: { gain: number; gainNode: { gain: { setTargetAtTime: (v: number, t: number, tau: number) => void } } };
        }).slotA;
        slotA.gain = 1.0;
        slotA.gainNode = {
          gain: {
            setTargetAtTime: vi.fn((val: number) => bgmGainTargets.push(val)),
          },
        };

        audio.setMinigameDucking(true, { musicFloor: 0.14, rampSec: 0.45 });
        expect(audio.isMinigameDucked()).toBe(true);
        expect(filterTargets.at(-1)).toBe(2600);
        expect(bgmGainTargets.length).toBeGreaterThanOrEqual(1);
        expect(bgmGainTargets[0]).toBeLessThan(0.08);

        audio.setMinigameDucking(false, { rampSec: 0.45 });
        expect(audio.isMinigameDucked()).toBe(false);
        expect(filterTargets.at(-1)).toBe(20000);
        expect(bgmGainTargets.at(-1)!).toBeGreaterThan(bgmGainTargets[0]);
        expect(bgmGainTargets.at(-1)!).toBeLessThanOrEqual(0.94);

        // Play new physical arcade foley cues cleanly
        expect(audio.playArcadeFoley('zombie_bonk', 0.35, 1.0)).toBe(true);
        expect(audio.playArcadeFoley('arcade_win_chime', 0.4, 1.0)).toBe(true);
        expect(startedCues).toHaveLength(2);
        expect(startedCues[0]).toEqual(SFX_ATLAS_CUES.zombie_bonk);
        expect(startedCues[1]).toEqual(SFX_ATLAS_CUES.arcade_win_chime);
      } finally {
        if (origWin === undefined) {
          delete (globalThis as unknown as { window?: Window }).window;
        } else {
          (globalThis as unknown as { window?: Window }).window = origWin;
        }
      }
    });
  });
});
