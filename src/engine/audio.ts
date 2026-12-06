import { WeatherKind } from '../types/game';
import { BgmMood, BgmWeather, pickBgmMood, TimeOfDay } from './bgmMood';
import {
  AudioBusName,
  AudioBusVolumes,
  AudioCeilingController,
  computeSpatialCue,
  FanfareKind,
  getFanfareSequence,
  MinigameDuckingOptions,
  softClipGain,
} from './audioCeiling';

export { AudioCeilingController, computeSpatialCue, getFanfareSequence, pickBgmMood, softClipGain };
export type {
  AudioBusName,
  AudioBusVolumes,
  BgmMood,
  BgmWeather,
  FanfareKind,
  MinigameDuckingOptions,
  TimeOfDay,
};

// Procedural Symphonic Music Box (Celesta & Harp) Fallback Melodies & Basses for 5 Moods
const DAY_MELODY = [
  587.33, 659.25, 783.99, 880.0, 987.77, 880.0, 783.99, 659.25,
  739.99, 880.0, 1174.66, 987.77, 880.0, 783.99, 659.25, 587.33,
];
const DAY_BASS = [293.66, 369.99, 440.0, 329.63, 392.0, 440.0, 369.99, 293.66];

const NIGHT_MELODY = [
  493.88, 659.25, 783.99, 739.99, 659.25, 987.77, 880.0, 739.99,
  659.25, 783.99, 739.99, 622.25, 659.25, 493.88, 587.33, 493.88,
];
const NIGHT_BASS = [246.94, 329.63, 392.0, 369.99, 293.66, 329.63, 246.94, 246.94];

const FESTIVAL_MELODY = [
  783.99, 880.0, 987.77, 1174.66, 1318.51, 1174.66, 987.77, 880.0,
  783.99, 987.77, 1174.66, 1318.51, 1567.98, 1318.51, 1174.66, 1046.5,
];
const FESTIVAL_BASS = [261.63, 392.0, 349.23, 392.0, 261.63, 440.0, 349.23, 392.0];

const STORM_MELODY = [
  293.66, 349.23, 440.0, 392.0, 466.16, 440.0, 349.23, 392.0,
  293.66, 329.63, 349.23, 277.18, 293.66, 220.0, 261.63, 220.0,
];
const STORM_BASS = [73.42, 98.0, 58.27, 55.0, 73.42, 110.0, 58.27, 73.42];

const RAIN_MELODY = [
  440.0, 523.25, 392.0, 349.23, 440.0, 293.66, 329.63, 349.23,
  440.0, 523.25, 659.25, 523.25, 440.0, 392.0, 329.63, 349.23,
];
const RAIN_BASS = [87.31, 130.81, 73.42, 58.27, 87.31, 98.0, 73.42, 87.31];

interface FallbackProfile {
  beatSec: number;
  melody: number[];
  bass: number[];
  melodyType: OscillatorType;
  shimmerType: OscillatorType;
  bassType: OscillatorType;
  melodyGain: number;
  shimmerGain: number;
  bassGain: number;
  bassInterval: number;
}

const FALLBACK_PROFILES: Record<BgmMood, FallbackProfile> = {
  day: {
    beatSec: 0.46,
    melody: DAY_MELODY,
    bass: DAY_BASS,
    melodyType: 'sine',
    shimmerType: 'triangle',
    bassType: 'triangle',
    melodyGain: 0.022,
    shimmerGain: 0.007,
    bassGain: 0.018,
    bassInterval: 2,
  },
  night: {
    beatSec: 0.62,
    melody: NIGHT_MELODY,
    bass: NIGHT_BASS,
    melodyType: 'sine',
    shimmerType: 'triangle',
    bassType: 'triangle',
    melodyGain: 0.02,
    shimmerGain: 0.006,
    bassGain: 0.022,
    bassInterval: 2,
  },
  festival: {
    beatSec: 0.34,
    melody: FESTIVAL_MELODY,
    bass: FESTIVAL_BASS,
    melodyType: 'triangle',
    shimmerType: 'sine',
    bassType: 'triangle',
    melodyGain: 0.024,
    shimmerGain: 0.01,
    bassGain: 0.02,
    bassInterval: 1,
  },
  storm: {
    beatSec: 0.72,
    melody: STORM_MELODY,
    bass: STORM_BASS,
    melodyType: 'sine',
    shimmerType: 'triangle',
    bassType: 'sawtooth',
    melodyGain: 0.024,
    shimmerGain: 0.006,
    bassGain: 0.024,
    bassInterval: 2,
  },
  rain: {
    beatSec: 0.68,
    melody: RAIN_MELODY,
    bass: RAIN_BASS,
    melodyType: 'sine',
    shimmerType: 'sine',
    bassType: 'sine',
    melodyGain: 0.016,
    shimmerGain: 0.004,
    bassGain: 0.016,
    bassInterval: 2,
  },
};

function resolveAudioAssetBaseUrl(): string {
  const envBase =
    typeof import.meta !== 'undefined' &&
    (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL;
  if (envBase && envBase !== '/') {
    return envBase.endsWith('/') ? envBase : `${envBase}/`;
  }
  return '/game/trang-trai-hang-soc/';
}

const AUDIO_ASSET_BASE = resolveAudioAssetBaseUrl();
const FEMALE_VOICES: ReadonlySet<string> = new Set(['molly', 'hermione', 'luna', 'ginny']);

const PENTATONIC_HARVEST_SCALE_HZ = [
  523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51,
] as const;

/**
 * Maps a harvest streak index (0..7) to its C-major pentatonic pitch (C5 -> E6),
 * clamping safely for out-of-range or non-finite inputs.
 */
export function getPentatonicHarvestFreq(streakIndex: number): number {
  const raw = Number.isFinite(streakIndex) ? Math.floor(streakIndex) : 0;
  const clamped = Math.max(0, Math.min(PENTATONIC_HARVEST_SCALE_HZ.length - 1, raw));
  return PENTATONIC_HARVEST_SCALE_HZ[clamped];
}

/**
 * Rendered background music tracks (public/audio/*.mp3). These are real instrument
 * recordings rendered offline by tools/make-bgm.py across 5 adaptive moods.
 */
export const BGM_TRACKS: Record<BgmMood, string> = {
  day: `${AUDIO_ASSET_BASE}audio/bgm_day.mp3`,
  night: `${AUDIO_ASSET_BASE}audio/bgm_night.mp3`,
  festival: `${AUDIO_ASSET_BASE}audio/bgm_festival.mp3`,
  storm: `${AUDIO_ASSET_BASE}audio/bgm_storm.mp3`,
  rain: `${AUDIO_ASSET_BASE}audio/bgm_rain.mp3`,
};

export type SfxAtlasCueId =
  | 'click'
  | 'place'
  | 'harvest'
  | 'water'
  | 'chess_clack'
  | 'crate_crack'
  | 'match_pop'
  | 'talisman_blast'
  | 'build_complete'
  | 'fanfare_win'
  | 'powerup_blast'
  | 'wand_spell'
  | 'coin_chime'
  | 'hearth_crackle'
  | 'villager_hello_warm'
  | 'villager_hello_jolly'
  | 'orchard_birds'
  | 'festive_chimes'
  | 'step_grass'
  | 'step_stone'
  | 'step_wood'
  | 'pet_chirp'
  | 'gem_place'
  | 'gem_shatter'
  | 'fruit_drop'
  | 'fruit_merge_juicy'
  | 'plant_pop'
  | 'pea_shoot'
  | 'zombie_bonk'
  | 'arcade_win_chime';

export type FootstepSurface = 'grass' | 'stone' | 'wood';

export const SFX_ATLAS_URL = `${AUDIO_ASSET_BASE}audio/sfx_atlas.mp3`;

export const SFX_ATLAS_CUES: Record<SfxAtlasCueId, { offset: number; duration: number }> = {
  click: { offset: 0.0, duration: 0.35 },
  place: { offset: 0.6, duration: 0.55 },
  harvest: { offset: 1.4, duration: 0.55 },
  water: { offset: 2.2, duration: 0.65 },
  chess_clack: { offset: 3.1, duration: 0.5 },
  crate_crack: { offset: 3.9, duration: 0.6 },
  match_pop: { offset: 4.8, duration: 0.48 },
  talisman_blast: { offset: 5.6, duration: 0.95 },
  build_complete: { offset: 6.8, duration: 1.05 },
  fanfare_win: { offset: 8.1, duration: 1.45 },
  powerup_blast: { offset: 9.9, duration: 0.62 },
  wand_spell: { offset: 10.8, duration: 0.52 },
  coin_chime: { offset: 11.6, duration: 0.58 },
  hearth_crackle: { offset: 12.4, duration: 0.85 },
  villager_hello_warm: { offset: 13.5, duration: 0.68 },
  villager_hello_jolly: { offset: 14.4, duration: 0.74 },
  orchard_birds: { offset: 15.4, duration: 0.9 },
  festive_chimes: { offset: 16.45, duration: 0.95 },
  step_grass: { offset: 17.55, duration: 0.28 },
  step_stone: { offset: 17.95, duration: 0.26 },
  step_wood: { offset: 18.35, duration: 0.3 },
  pet_chirp: { offset: 18.8, duration: 0.55 },
  gem_place: { offset: 19.55, duration: 0.36 },
  gem_shatter: { offset: 20.05, duration: 0.78 },
  fruit_drop: { offset: 20.98, duration: 0.38 },
  fruit_merge_juicy: { offset: 21.5, duration: 0.62 },
  plant_pop: { offset: 22.28, duration: 0.42 },
  pea_shoot: { offset: 22.85, duration: 0.3 },
  zombie_bonk: { offset: 23.3, duration: 0.38 },
  arcade_win_chime: { offset: 23.85, duration: 1.18 },
};

export interface ProximityAmbientInput {
  camZoom: number;
  waterDistPx: number;
  activeWorkshopDistPx: number;
  pastureDistPx: number;
  orchardDistPx?: number;
  festiveDistPx?: number;
  ambienceBusGain: number;
  modalMuffled: boolean;
}

/**
 * Computes spatial + zoom ambient gain levels for River Ottery murmur,
 * active workshop hearth fire, sunlit animal pasture ambience, orchard birdsong & festive chimes.
 */
export function computeProximityAmbientMix(input: ProximityAmbientInput): {
  riverGain: number;
  hearthGain: number;
  pastureGain: number;
  orchardGain?: number;
  festiveGain?: number;
} {
  const hasExtended = input.orchardDistPx !== undefined || input.festiveDistPx !== undefined;
  const bus = Math.max(0, Math.min(1, Number.isFinite(input.ambienceBusGain) ? input.ambienceBusGain : 0));
  if (bus <= 0.001) {
    return hasExtended
      ? { riverGain: 0, hearthGain: 0, pastureGain: 0, orchardGain: 0, festiveGain: 0 }
      : { riverGain: 0, hearthGain: 0, pastureGain: 0 };
  }
  const safeZoom = Number.isFinite(input.camZoom) ? input.camZoom : 0.8;
  const zoomFactor =
    Math.max(0.1, Math.min(1.0, (safeZoom - 0.5) / 0.7)) * (input.modalMuffled ? 0.25 : 1.0);
  const falloff = (distPx: number, radius = 460): number => {
    if (!Number.isFinite(distPx) || distPx >= radius) return 0;
    const d = Math.max(0, distPx);
    const t = 1 - d / radius;
    return t * t;
  };
  const base = {
    riverGain: Number((falloff(input.waterDistPx) * zoomFactor * bus).toFixed(4)),
    hearthGain: Number((falloff(input.activeWorkshopDistPx) * zoomFactor * bus).toFixed(4)),
    pastureGain: Number((falloff(input.pastureDistPx) * zoomFactor * bus).toFixed(4)),
  };
  if (!hasExtended) {
    return base;
  }
  return {
    ...base,
    orchardGain: Number((falloff(input.orchardDistPx ?? Number.POSITIVE_INFINITY) * zoomFactor * bus).toFixed(4)),
    festiveGain: Number((falloff(input.festiveDistPx ?? Number.POSITIVE_INFINITY) * zoomFactor * bus).toFixed(4)),
  };
}

interface BgmSlot {
  id: 'A' | 'B';
  audio: HTMLAudioElement | null;
  mediaSource: MediaElementAudioSourceNode | null;
  gainNode: GainNode | null;
  mood: BgmMood | null;
  gain: number;       // Normalized current gain [0.0 .. 1.0]
  targetGain: number; // Normalized target gain [0.0 .. 1.0]
}

const ORGANIC_FOLEY_CUES: ReadonlySet<SfxAtlasCueId> = new Set([
  'harvest',
  'water',
  'place',
  'click',
  'coin_chime',
  'crate_crack',
  'chess_clack',
  'pet_chirp',
  'hearth_crackle',
  'orchard_birds',
  'gem_place',
  'gem_shatter',
  'fruit_drop',
  'plant_pop',
  'pea_shoot',
  'zombie_bonk',
]);

/**
 * Pillar 5: Organic Foley Micro-Variation (prevents robotic machine-gun repetition on rapid farm actions).
 * Applies natural subtle pitch variance (+-4.5%) and warm acoustic shelf timbre shift (+-1.6 dB)
 * while keeping musical fanfares & pitched chimes strictly in tune.
 */
export function computeFoleyPlaybackVariation(
  cue: SfxAtlasCueId,
  consecutiveHits: number,
  rand01: number
): { rateMult: number; shelfGainDb: number } {
  if (!ORGANIC_FOLEY_CUES.has(cue)) {
    return { rateMult: 1.0, shelfGainDb: 0 };
  }
  const centered = Math.max(-1, Math.min(1, rand01 * 2 - 1));
  const stepNudge = consecutiveHits > 0 ? ((consecutiveHits % 3) - 1) * 0.018 : 0;
  const rateMult = Math.max(0.93, Math.min(1.07, 1.0 + centered * 0.042 + stepNudge));
  const shelfGainDb = Number((centered * 1.6).toFixed(2));
  return { rateMult, shelfGainDb };
}

export class MagicalAudio {
  private ctx: AudioContext | null = null;
  public enabled = true; // SFX enabled
  public bgmEnabled = true; // Cozy Symphonic Celesta BGM enabled
  public externalBgmActive = false; // True when streaming direct YouTube BGM (0 server bandwidth)
  public readonly ceiling = new AudioCeilingController();
  private unlocked = false;
  private harvestStreakCount = 0;
  private lastHarvestChimeAt = 0;
  private lastHudArrivalClinkAt = 0;

  private bgmStep = 0;
  private bgmAcc = 0;
  private ambientAcc = 0;
  private proximityFoleyAcc = 0;

  // Dual <audio> deck architecture for smooth 1.2s crossfading
  private slotA: BgmSlot;
  private slotB: BgmSlot;
  private activeSlotId: 'A' | 'B' = 'A';
  private bgmCurrentMood: BgmMood | null = null;
  private bgmFileAvailable = false;
  private bgmCrossfadeExternallyTicked = false;
  private lastAppliedMusicBusGain = -1;
  private readonly bgmMasterVolume = 0.34;
  private readonly bgmCrossfadeDuration = 1.2; // 1.2s crossfade ramp

  private noiseBuffer: AudioBuffer | null = null;
  private rainSource: AudioBufferSourceNode | null = null;
  private rainGain: GainNode | null = null;
  private bgmPlayBackoffUntil = 0;
  private lastRainLevel = -1;
  private pendingRainLevel: number | null = null;
  private riverSource: AudioBufferSourceNode | null = null;
  private riverGain: GainNode | null = null;
  private lastRiverLevel = -1;
  private pendingRiverLevel: number | null = null;
  private sfxAtlasBuffer: AudioBuffer | null = null;
  private sfxAtlasLoading = false;
  private readonly lastFoleyCueStamp = new Map<SfxAtlasCueId, { atMs: number; hits: number }>();
  private masterFilter: BiquadFilterNode | null = null;
  private modalMuffled = false;
  private minigameDucked = false;
  private minigameDuckRampSec = 0.45;
  private sfxVoiceTimestamps: number[] = [];
  private unlockListenersRemoved = false;

  private getTargetMasterCutoffHz(): number {
    if (this.modalMuffled) return 1800;
    if (this.minigameDucked) return 2600;
    return 20000;
  }

  private applyMasterFilterTarget(timeConstant = 0.16): void {
    if (!this.ctx || this.ctx.state !== 'running') return;
    this.getMasterOutput(this.ctx);
    if (this.masterFilter) {
      const targetFreq = this.getTargetMasterCutoffHz();
      if (typeof this.masterFilter.frequency.setTargetAtTime === 'function') {
        this.masterFilter.frequency.setTargetAtTime(targetFreq, this.ctx.currentTime, timeConstant);
      } else {
        this.masterFilter.frequency.value = targetFreq;
      }
    }
  }

  private flushPendingAmbience(): void {
    if (!this.ctx || this.ctx.state !== 'running') return;
    if (this.modalMuffled || this.minigameDucked) {
      const tc = this.minigameDucked ? Math.max(0.08, this.minigameDuckRampSec * 0.35) : 0.16;
      this.applyMasterFilterTarget(tc);
    }
    if (this.pendingRainLevel !== null) {
      const target = this.pendingRainLevel;
      this.pendingRainLevel = null;
      this.setRainIntensity(target);
    }
    if (this.pendingRiverLevel !== null) {
      const target = this.pendingRiverLevel;
      this.pendingRiverLevel = null;
      this.setRiverAmbienceIntensity(target);
    }
  }

  private resumeCtxSafely(ctx: AudioContext): void {
    try {
      const p = ctx.resume();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          this.flushPendingAmbience();
        }).catch(() => {});
      }
    } catch {
      // Ignore resume errors on restricted platforms
    }
  }

  /** Polyphony cap (max 5 non-essential SFX / 120ms) chống méo tiếng khi vuốt thu hoạch hàng loạt kiểu Hay Day. */
  public canPlaySfxVoice(nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now(), highPriority = false): boolean {
    if (highPriority) return true;
    while (this.sfxVoiceTimestamps.length > 0 && nowMs - this.sfxVoiceTimestamps[0] > 120) {
      this.sfxVoiceTimestamps.shift();
    }
    if (this.sfxVoiceTimestamps.length >= 5) return false;
    this.sfxVoiceTimestamps.push(nowMs);
    return true;
  }

  /**
   * Định tuyến BGM qua Web Audio GainNode -> masterFilter để crossfade, thanh âm lượng và muffle 1800 Hz
   * hoạt động chuẩn trên iOS Safari (nơi `HTMLAudioElement.volume` chỉ đọc = 1.0).
   */
  private ensureBgmWebAudioRoute(slot: BgmSlot): GainNode | null {
    if (slot.gainNode) return slot.gainNode;
    if (!slot.audio || !this.unlocked) return null;
    const ctx = this.ensureCtx();
    if (!ctx || typeof ctx.createMediaElementSource !== 'function' || typeof ctx.createGain !== 'function') {
      return null;
    }
    try {
      const src = ctx.createMediaElementSource(slot.audio);
      const gain = ctx.createGain();
      const musicBus = this.ceiling.getEffectiveBusGain('music');
      gain.gain.value = Math.max(0, Math.min(1, slot.gain * this.bgmMasterVolume * musicBus));
      src.connect(gain);
      gain.connect(this.getMasterOutput(ctx));
      slot.mediaSource = src;
      slot.gainNode = gain;
      slot.audio.volume = 1;
      return gain;
    } catch {
      return null;
    }
  }

  constructor() {
    this.slotA = this.initBgmSlot('A');
    this.slotB = this.initBgmSlot('B');

    if (typeof window === 'undefined') return;
    const removeUnlockListeners = () => {
      if (this.unlockListenersRemoved || typeof window === 'undefined') return;
      this.unlockListenersRemoved = true;
      window.removeEventListener?.('pointerdown', unlockHandler);
      window.removeEventListener?.('touchend', unlockHandler);
      window.removeEventListener?.('click', unlockHandler);
      window.removeEventListener?.('keydown', unlockHandler);
    };
    const unlockHandler = () => {
      this.unlocked = true;
      this.bgmPlayBackoffUntil = 0;
      const ctx = this.ensureCtx();
      if (ctx && (ctx.state === 'suspended' || (ctx.state as string) === 'interrupted')) {
        this.resumeCtxSafely(ctx);
      } else if (ctx && ctx.state === 'running') {
        this.flushPendingAmbience();
      }
      this.ensureSfxAtlasLoaded();
      // If BGM should be active, attach Web Audio gain route BEFORE play() so iOS Safari never blasts 100% volume
      if (this.bgmEnabled && !this.externalBgmActive) {
        const active = this.activeSlotId === 'A' ? this.slotA : this.slotB;
        if (active.audio && active.audio.paused && active.targetGain > 0) {
          this.ensureBgmWebAudioRoute(active);
          active.audio.play().then(() => {
            this.bgmFileAvailable = true;
          }).catch(() => {});
        }
      }
      if (ctx && ctx.state === 'running') {
        removeUnlockListeners();
      }
    };
    window.addEventListener('pointerdown', unlockHandler, { passive: true });
    window.addEventListener('touchend', unlockHandler, { passive: true });
    window.addEventListener('click', unlockHandler, { passive: true });
    window.addEventListener('keydown', unlockHandler, { passive: true });
  }

  private ensureSfxAtlasLoaded(): void {
    // HPVN: SFX off = no atlas download; the tap listeners stay, so turning SFX on loads it on the next tap.
    if (!this.enabled || this.sfxAtlasBuffer || this.sfxAtlasLoading || typeof window === 'undefined') return;
    if (typeof fetch !== 'function') return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    this.sfxAtlasLoading = true;
    fetch(SFX_ATLAS_URL)
      .then((res) => (res.ok ? res.arrayBuffer() : Promise.reject(new Error('sfx 404'))))
      .then(
        (buf) =>
          new Promise<AudioBuffer>((resolve, reject) => {
            try {
              const maybePromise = ctx.decodeAudioData(buf, resolve, reject);
              if (maybePromise && typeof maybePromise.then === 'function') {
                maybePromise.then(resolve, reject);
              }
            } catch (err) {
              reject(err);
            }
          })
      )
      .then((decoded) => {
        this.sfxAtlasBuffer = decoded;
      })
      .catch(() => {
        // Keep procedural oscillator fallback silently
      })
      .finally(() => {
        this.sfxAtlasLoading = false;
      });
  }

  private getMasterOutput(ctx: AudioContext): AudioNode {
    if (!this.masterFilter && typeof ctx.createBiquadFilter === 'function') {
      try {
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = this.getTargetMasterCutoffHz();
        filter.Q.value = 0.707;
        filter.connect(ctx.destination);
        this.masterFilter = filter;
      } catch {
        this.masterFilter = null;
      }
    }
    return this.masterFilter ?? ctx.destination;
  }

  private connectWithOptionalPan(ctx: AudioContext, sourceGain: AudioNode, pan = 0): void {
    const dest = this.getMasterOutput(ctx);
    const clampedPan = Math.max(-0.85, Math.min(0.85, Number.isFinite(pan) ? pan : 0));
    if (Math.abs(clampedPan) > 0.01 && typeof ctx.createStereoPanner === 'function') {
      try {
        const panner = ctx.createStereoPanner();
        panner.pan.value = clampedPan;
        sourceGain.connect(panner);
        panner.connect(dest);
        return;
      } catch {
        // Fallback directly to master output
      }
    }
    sourceGain.connect(dest);
  }

  private playAtlasCue(
    cue: SfxAtlasCueId,
    gainVal = 0.28,
    playbackRate = 1.0,
    pan = 0
  ): boolean {
    if (!this.enabled || !this.sfxAtlasBuffer) return false;
    const ctx = this.ensureCtx();
    if (!ctx || ctx.state !== 'running') return false;
    const def = SFX_ATLAS_CUES[cue];
    const now = ctx.currentTime;
    const nowMs = Date.now();
    const prev = this.lastFoleyCueStamp.get(cue);
    const consecutiveHits = prev && nowMs - prev.atMs < 950 ? prev.hits + 1 : 0;
    this.lastFoleyCueStamp.set(cue, { atMs: nowMs, hits: consecutiveHits });
    const foleyVar = computeFoleyPlaybackVariation(cue, consecutiveHits, Math.random());
    const finalRate = Math.max(0.5, Math.min(2.4, playbackRate * foleyVar.rateMult));

    const src = ctx.createBufferSource();
    src.buffer = this.sfxAtlasBuffer;
    src.playbackRate.setValueAtTime(finalRate, now);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(Math.max(0.001, gainVal), now);
    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      now + Math.max(0.06, def.duration / Math.max(0.6, finalRate))
    );
    if (Math.abs(foleyVar.shelfGainDb) > 0.15 && typeof ctx.createBiquadFilter === 'function') {
      const shelf = ctx.createBiquadFilter();
      shelf.type = 'highshelf';
      shelf.frequency.setValueAtTime(2400, now);
      shelf.gain.setValueAtTime(foleyVar.shelfGainDb, now);
      src.connect(shelf);
      shelf.connect(gain);
    } else {
      src.connect(gain);
    }
    this.connectWithOptionalPan(ctx, gain, pan);
    src.start(now, def.offset, def.duration);
    return true;
  }

  private initBgmSlot(id: 'A' | 'B'): BgmSlot {
    let audio: HTMLAudioElement | null = null;
    if (typeof Audio !== 'undefined') {
      try {
        audio = new Audio();
        audio.loop = true;
        audio.preload = 'auto';
        audio.volume = 0;
        audio.addEventListener('error', () => {
          this.bgmFileAvailable = false;
        });
      } catch {
        audio = null;
      }
    }
    return {
      id,
      audio,
      mediaSource: null,
      gainNode: null,
      mood: null,
      gain: 0,
      targetGain: 0,
    };
  }

  private ensureCtx(allowAutoCreate = true): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.enabled && !this.bgmEnabled) return null;
    if (!this.ctx && allowAutoCreate) {
      const AudioCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtor) {
        this.ctx = new AudioCtor();
      }
    }
    if (
      this.ctx &&
      (this.ctx.state === 'suspended' || (this.ctx.state as string) === 'interrupted') &&
      this.unlocked
    ) {
      this.resumeCtxSafely(this.ctx);
    }
    return this.ctx;
  }

  /**
   * Switches background music to the given mood using dual <audio> crossfade.
   * Incoming track ramps up to 1.0 over 1.2s; outgoing track ramps down to 0 and pauses.
   */
  private switchBgmMood(mood: BgmMood): void {
    if (this.bgmCurrentMood === mood) return;

    // The other slot becomes incoming
    const outgoing = this.activeSlotId === 'A' ? this.slotA : this.slotB;
    const incoming = this.activeSlotId === 'A' ? this.slotB : this.slotA;

    outgoing.targetGain = 0;

    incoming.mood = mood;
    incoming.targetGain = 1.0;
    this.activeSlotId = incoming.id;
    this.bgmCurrentMood = mood;

    if (incoming.audio) {
      const trackSrc = BGM_TRACKS[mood];
      if (!incoming.audio.src.endsWith(trackSrc)) {
        incoming.audio.src = trackSrc;
        incoming.audio.currentTime = 0;
      }
      if (incoming.gain <= 0 && !incoming.gainNode) {
        incoming.audio.volume = 0;
      }
      if (this.unlocked && this.bgmEnabled) {
        this.ensureBgmWebAudioRoute(incoming);
        incoming.audio
          .play()
          .then(() => {
            this.bgmFileAvailable = true;
          })
          .catch(() => {
            // Browser autoplay restrictions or missing file -> fallback oscillator
            this.bgmFileAvailable = false;
          });
      }
    }
  }

  /**
   * Smoothly steps BGM deck crossfades at rAF cadence (60fps) without running the 4 Hz spatial tile scan.
   */
  public tickBgmCrossfade(dt: number): void {
    this.bgmCrossfadeExternallyTicked = true;
    const clampedDt = Math.min(0.1, Math.max(0, dt));
    if (clampedDt <= 0) return;
    this.ceiling.tick(clampedDt);
    if (!this.bgmEnabled || !this.unlocked || this.externalBgmActive || !this.bgmFileAvailable) {
      return;
    }
    const curMusicBus = this.ceiling.getEffectiveBusGain('music');
    const musicBusChanged = Math.abs(curMusicBus - this.lastAppliedMusicBusGain) > 0.0005;
    if (
      musicBusChanged ||
      this.slotA.gain !== this.slotA.targetGain ||
      this.slotB.gain !== this.slotB.targetGain ||
      (this.slotA.audio && this.slotA.audio.paused && this.slotA.targetGain > 0) ||
      (this.slotB.audio && this.slotB.audio.paused && this.slotB.targetGain > 0)
    ) {
      this.updateCrossfade(clampedDt);
    }
  }

  /**
   * Smoothly updates volume gains for both <audio> decks over 1.2s.
   * Any deck that reaches 0 gain is paused to conserve resources.
   */
  private updateCrossfade(dt: number): void {
    const rampStep = dt / this.bgmCrossfadeDuration;
    const slots = [this.slotA, this.slotB];
    const musicBus = this.ceiling.getEffectiveBusGain('music');
    this.lastAppliedMusicBusGain = musicBus;

    for (const slot of slots) {
      if (slot.gain < slot.targetGain) {
        slot.gain = Math.min(slot.targetGain, slot.gain + rampStep);
      } else if (slot.gain > slot.targetGain) {
        slot.gain = Math.max(slot.targetGain, slot.gain - rampStep);
      }

      if (slot.audio) {
        const effectiveVol = softClipGain(
          Math.max(0, Math.min(1, slot.gain * this.bgmMasterVolume * musicBus))
        );
        const routedGain = this.ensureBgmWebAudioRoute(slot);
        if (routedGain && this.ctx) {
          routedGain.gain.setTargetAtTime(effectiveVol, this.ctx.currentTime, 0.04);
        } else {
          slot.audio.volume = effectiveVol;
        }

        // "track nào idle thì pause ở 0"
        if (slot.gain <= 0 && slot.targetGain <= 0) {
          if (!slot.audio.paused) {
            slot.audio.pause();
            slot.audio.currentTime = 0;
          }
        } else if (
          slot.gain > 0 &&
          slot.audio.paused &&
          this.unlocked &&
          this.bgmEnabled &&
          Date.now() >= this.bgmPlayBackoffUntil
        ) {
          slot.audio.play().catch(() => {
            // Back off 5s on autoplay/network rejection instead of spamming play() 4 times/sec
            this.bgmPlayBackoffUntil = Date.now() + 5000;
          });
        }
      }
    }
  }

  /** Fade out all BGM tracks (e.g. when player disables BGM). */
  public stopBgm(): void {
    this.slotA.targetGain = 0;
    this.slotA.gain = 0;
    if (this.slotA.gainNode) this.slotA.gainNode.gain.value = 0;
    if (this.slotA.audio && !this.slotA.audio.paused) {
      this.slotA.audio.pause();
      this.slotA.audio.currentTime = 0;
      if (!this.slotA.gainNode) this.slotA.audio.volume = 0;
    }

    this.slotB.targetGain = 0;
    this.slotB.gain = 0;
    if (this.slotB.gainNode) this.slotB.gainNode.gain.value = 0;
    if (this.slotB.audio && !this.slotB.audio.paused) {
      this.slotB.audio.pause();
      this.slotB.audio.currentTime = 0;
      if (!this.slotB.gainNode) this.slotB.audio.volume = 0;
    }

    this.bgmCurrentMood = null;
    this.bgmFileAvailable = false;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    gainVal = 0.08,
    delay = 0,
    pan = 0
  ): void {
    const ctx = this.ensureCtx();
    if (!ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, gainVal), now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    this.connectWithOptionalPan(ctx, gain, pan);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      ch[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buf;
    return buf;
  }

  public setRainIntensity(intensity: number): void {
    const level = this.enabled && this.unlocked ? Math.max(0, Math.min(1, intensity)) : 0;
    if (level <= 0) {
      this.pendingRainLevel = null;
      if (Math.abs(level - this.lastRainLevel) < 0.01 && !this.rainSource) return;
      this.lastRainLevel = 0;
      const ctx = this.ensureCtx(false);
      if (this.rainSource && this.rainGain) {
        const srcToStop = this.rainSource;
        const gainToStop = this.rainGain;
        this.rainSource = null;
        this.rainGain = null;
        try {
          if (ctx && ctx.state === 'running') {
            gainToStop.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.18);
          }
        } catch {
          // Ignore ramp errors on suspended contexts
        }
        if (typeof window !== 'undefined') {
          window.setTimeout(() => {
            try {
              srcToStop.stop();
              srcToStop.disconnect();
              gainToStop.disconnect();
            } catch {
              // Already stopped
            }
          }, 600);
        }
      }
      return;
    }

    if (Math.abs(level - this.lastRainLevel) < 0.01 && this.rainSource) return;
    const ctx = this.ensureCtx(true);
    if (!ctx || ctx.state !== 'running') {
      // Defer until AudioContext resumes so rain never gets stuck silent on iOS Safari
      this.pendingRainLevel = level;
      return;
    }

    if (!this.rainSource) {
      const src = ctx.createBufferSource();
      src.buffer = this.getNoiseBuffer(ctx);
      src.loop = true;

      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 1050;

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 4200;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);

      src.connect(hp);
      hp.connect(lp);
      lp.connect(gain);
      gain.connect(this.getMasterOutput(ctx));
      src.start();

      this.rainSource = src;
      this.rainGain = gain;
    }

    this.lastRainLevel = level;
    this.pendingRainLevel = null;
    if (this.rainGain) {
      const ambBus = this.ceiling.getEffectiveBusGain('ambience');
      const targetGain = Math.max(0.0001, level * 0.036 * ambBus);
      this.rainGain.gain.setTargetAtTime(targetGain, ctx.currentTime, 0.35);
    }
  }

  public setRiverAmbienceIntensity(intensity: number): void {
    const level = this.enabled && this.unlocked ? Math.max(0, Math.min(1, intensity)) : 0;
    if (level <= 0.001) {
      this.pendingRiverLevel = null;
      if (Math.abs(level - this.lastRiverLevel) < 0.01 && !this.riverSource) return;
      this.lastRiverLevel = 0;
      const ctx = this.ensureCtx(false);
      if (this.riverSource && this.riverGain) {
        const srcToStop = this.riverSource;
        const gainToStop = this.riverGain;
        this.riverSource = null;
        this.riverGain = null;
        try {
          if (ctx && ctx.state === 'running') {
            gainToStop.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.22);
          }
        } catch {
          // Ignore ramp errors on suspended contexts
        }
        if (typeof window !== 'undefined') {
          window.setTimeout(() => {
            try {
              srcToStop.stop();
              srcToStop.disconnect();
              gainToStop.disconnect();
            } catch {
              // Already stopped
            }
          }, 650);
        }
      }
      return;
    }

    if (Math.abs(level - this.lastRiverLevel) < 0.01 && this.riverSource) return;
    const ctx = this.ensureCtx(level > 0.002);
    if (!ctx || ctx.state !== 'running') {
      // Defer until AudioContext resumes so river ambience never gets stuck silent on iOS Safari
      this.pendingRiverLevel = level;
      return;
    }

    if (level > 0.002 && !this.riverSource) {
      const src = ctx.createBufferSource();
      src.buffer = this.getNoiseBuffer(ctx);
      src.loop = true;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 460;
      bp.Q.value = 0.85;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);

      src.connect(bp);
      bp.connect(gain);
      gain.connect(this.getMasterOutput(ctx));
      src.start();

      this.riverSource = src;
      this.riverGain = gain;
    }

    this.lastRiverLevel = level;
    this.pendingRiverLevel = null;
    if (this.riverGain) {
      const targetGain = Math.max(0.0001, level * 0.028);
      this.riverGain.gain.setTargetAtTime(targetGain, ctx.currentTime, 0.35);
    }
  }

  public playThunder(intensity = 0.75, delaySec = 0.35): void {
    if (!this.enabled || !this.unlocked) return;
    const ambGain = this.ceiling.getEffectiveBusGain('ambience');
    if (ambGain <= 0.001) return;
    const ctx = this.ensureCtx();
    if (!ctx || ctx.state !== 'running') return;

    const start = ctx.currentTime + Math.max(0, delaySec);
    const dur = 1.35;
    const src = ctx.createBufferSource();
    src.buffer = this.getNoiseBuffer(ctx);
    src.loop = true;

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(390, start);
    lp.frequency.exponentialRampToValueAtTime(68, start + dur);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.002, 0.085 * intensity * ambGain), start + 0.09);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);

    src.connect(lp);
    lp.connect(gain);
    gain.connect(this.getMasterOutput(ctx));
    src.start(start);
    src.stop(start + dur + 0.05);
  }

  public playFlyTick(step = 0): void {
    if (!this.enabled || !this.canPlaySfxVoice()) return;
    const sfxGain = this.ceiling.getEffectiveBusGain('sfx');
    if (sfxGain <= 0.001) return;
    const notes = [1046.5, 1174.66, 1318.51, 1567.98, 1760.0];
    const freq = notes[step % notes.length];
    this.playTone(freq, 0.14, 'sine', 0.048 * sfxGain, 0);
  }

  /**
   * Main audio loop called each frame.
   * Maps current world environment to one of 5 adaptive BGM moods, executes 1.2s crossfading
   * between dual <audio> slots, and manages fallback procedural synthesis and spatial soundscape.
   */
  public setModalDucking(active: boolean): void {
    this.setModalMuffle(active);
  }

  /**
   * Smooth gain ducking when transitioning between the Valley and Minigame halls
   * (especially embedded Bonus Arcade halls with their own adaptive BGM & foley).
   * Ramps BGM & ambience smoothly via AudioCeilingController + Web Audio setTargetAtTime without clipping.
   */
  public setMinigameDucking(active: boolean, options?: MinigameDuckingOptions): void {
    this.minigameDucked = Boolean(active);
    const rampSec =
      options && typeof options.rampSec === 'number' && Number.isFinite(options.rampSec)
        ? Math.max(0.05, Math.min(3.0, options.rampSec))
        : 0.45;
    this.minigameDuckRampSec = rampSec;
    this.ceiling.setMinigameDucking(this.minigameDucked, options);

    const timeConstant = Math.max(0.05, rampSec * 0.34);
    this.applyMasterFilterTarget(timeConstant);

    if (!this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;

    // Schedule smooth Web Audio gain glides on routed BGM decks toward target floor (no sudden step or clipping)
    const targetMusicFloor = this.minigameDucked
      ? Math.max(0, Math.min(0.85, options?.musicFloor ?? 0.14))
      : 1.0;
    const baseMusic = this.ceiling.getVolumes().master * this.ceiling.getVolumes().music;
    const targetMusicBus = softClipGain(
      baseMusic * Math.min(this.modalMuffled ? 0.38 : 1.0, targetMusicFloor)
    );
    for (const slot of [this.slotA, this.slotB]) {
      const targetVol = softClipGain(
        Math.max(0, Math.min(1, slot.gain * this.bgmMasterVolume * targetMusicBus))
      );
      if (slot.gainNode) {
        if (typeof slot.gainNode.gain.setTargetAtTime === 'function') {
          slot.gainNode.gain.setTargetAtTime(targetVol, now, timeConstant);
        } else {
          slot.gainNode.gain.value = targetVol;
        }
      } else if (slot.audio && !slot.audio.paused) {
        slot.audio.volume = targetVol;
      }
    }

    // Smoothly glide running rain ambience too
    if (this.rainGain && this.lastRainLevel > 0) {
      const targetAmbFloor = this.minigameDucked
        ? Math.max(0, Math.min(0.85, options?.ambienceFloor ?? 0.12))
        : 1.0;
      const vols = this.ceiling.getVolumes();
      const targetAmbBus = softClipGain(
        vols.master *
          vols.ambience *
          this.ceiling.getStems().ambience *
          Math.min(this.modalMuffled ? 0.45 : 1.0, targetAmbFloor)
      );
      const rainTarget = Math.max(0.0001, this.lastRainLevel * 0.036 * targetAmbBus);
      if (typeof this.rainGain.gain.setTargetAtTime === 'function') {
        this.rainGain.gain.setTargetAtTime(rainTarget, now, timeConstant);
      } else {
        this.rainGain.gain.value = rainTarget;
      }
    }
  }

  public isMinigameDucked(): boolean {
    return this.minigameDucked;
  }

  /**
   * Plays one of the physical-modeling Bonus Arcade foley cues directly from sfx_atlas.mp3
   * through the SFX bus & polyphony guard (used by TypeScript callers & verification).
   */
  public playArcadeFoley(
    cue: SfxAtlasCueId,
    gainVal = 0.34,
    playbackRate = 1.0,
    pan = 0
  ): boolean {
    const highPriority = cue === 'arcade_win_chime' || cue === 'fanfare_win';
    if (!this.enabled || !this.canPlaySfxVoice(undefined, highPriority)) return false;
    const sfxGain = this.ceiling.getEffectiveBusGain('sfx');
    if (sfxGain <= 0.001) return false;
    const safeGain = softClipGain(Math.max(0.001, gainVal) * sfxGain);
    return this.playAtlasCue(cue, safeGain, playbackRate, pan);
  }

  /**
   * Warm BiquadFilter low-pass muffle (1,800 Hz inside cozy halls/dialogs, 20,000 Hz open valley air)
   * paired with smooth BGM & ambience ducking.
   */
  public setModalMuffle(muffled: boolean): void {
    this.modalMuffled = Boolean(muffled);
    this.ceiling.setModalDucking(this.modalMuffled);
    this.applyMasterFilterTarget(0.16);
    if (this.bgmEnabled && this.unlocked && !this.externalBgmActive && this.bgmFileAvailable) {
      this.updateCrossfade(0);
    }
  }

  public isModalMuffled(): boolean {
    return this.modalMuffled;
  }

  public setBusVolume(bus: AudioBusName, value: number): void {
    this.ceiling.setBusVolume(bus, value);
    if (
      (bus === 'music' || bus === 'master') &&
      this.bgmEnabled &&
      this.unlocked &&
      !this.externalBgmActive &&
      this.bgmFileAvailable
    ) {
      this.updateCrossfade(0);
    }
  }

  /**
   * Pentatonic celesta combo chime ([1, 9/8, 5/4, 3/2, 5/3, 2] over C5) for sequential harvests & combos.
   */
  public playComboChime(step = 0, pan = 0): void {
    this.ceiling.triggerIntensityPulse(0.14);
    if (!this.enabled || !this.canPlaySfxVoice()) return;
    const sfxGain = this.ceiling.getEffectiveBusGain('sfx');
    if (sfxGain <= 0.001) return;
    const pentatonicRatios = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2, 9 / 4, 5 / 2];
    const ratio = pentatonicRatios[Math.min(pentatonicRatios.length - 1, Math.max(0, step))];
    const freq = 523.25 * ratio;
    if (this.playAtlasCue('harvest', 0.32 * sfxGain, Math.min(2.2, ratio), pan)) return;
    this.playTone(freq, 0.2, 'sine', 0.068 * sfxGain, 0, pan);
    this.playTone(freq * 1.5, 0.24, 'triangle', 0.034 * sfxGain, 0.035, pan);
  }

  public playSpatialSfx(
    cue: 'water' | 'creature' | 'workshop',
    screenX: number,
    screenY: number,
    viewW: number,
    viewH: number,
    zoom = 1
  ): void {
    if (!this.enabled) return;
    const spatial = computeSpatialCue(screenX, screenY, viewW, viewH, zoom);
    const sfxGain = this.ceiling.getEffectiveBusGain('sfx') * spatial.gainMul;
    if (cue === 'water') {
      if (!this.playAtlasCue('water', 0.26 * sfxGain, 1.0, spatial.pan)) {
        this.playTone(587.33, 0.14, 'sine', 0.045 * sfxGain, 0, spatial.pan);
      }
    } else if (cue === 'creature') {
      this.playTone(783.99, 0.16, 'triangle', 0.05 * sfxGain, 0, spatial.pan);
    } else {
      this.playTone(440.0, 0.18, 'triangle', 0.048 * sfxGain, 0, spatial.pan);
    }
  }

  public playCoinChime(pan = 0): void {
    if (!this.enabled || !this.canPlaySfxVoice()) return;
    const sfxGain = this.ceiling.getEffectiveBusGain('sfx');
    if (sfxGain <= 0.001) return;
    if (this.playAtlasCue('coin_chime', 0.34 * sfxGain, 0.98 + Math.random() * 0.05, pan)) return;
    this.playTone(2093.0, 0.12, 'sine', 0.045 * sfxGain, 0, pan);
    this.playTone(2637.02, 0.16, 'sine', 0.042 * sfxGain, 0.06, pan);
  }

  /**
   * Non-verbal cozy greeting bark on villager interaction, routed through the `voice` bus.
   */
  public playVillagerVoiceBark(villagerId: string, pan = 0): void {
    const voiceGain = this.ceiling.getEffectiveBusGain('voice');
    if (!this.enabled || voiceGain <= 0.01) return;
    const isWarmVoice = FEMALE_VOICES.has(villagerId);
    const cue: SfxAtlasCueId = isWarmVoice
      ? 'villager_hello_warm'
      : 'villager_hello_jolly';
    let idHash = 0;
    for (let i = 0; i < villagerId.length; i++) {
      idHash += villagerId.charCodeAt(i);
    }
    const pitchShift = 0.94 + (idHash % 13) * 0.01;
    if (this.playAtlasCue(cue, 0.36 * voiceGain, pitchShift, pan)) return;
    const base = isWarmVoice ? 440 : 246.94;
    this.playTone(base * pitchShift, 0.13, 'sine', 0.042 * voiceGain, 0, pan);
    this.playTone(base * 1.25 * pitchShift, 0.18, 'triangle', 0.036 * voiceGain, 0.11, pan);
  }

  public updateSoundscape(
    dt: number,
    isNight: boolean,
    camZoom: number,
    nearStation: boolean,
    weatherKind: WeatherKind = 'sunny',
    isFestival = false,
    timeOfDay?: 'dawn' | 'day' | 'dusk' | 'night',
    proximity?: {
      waterDistPx: number;
      activeWorkshopDistPx: number;
      pastureDistPx: number;
      orchardDistPx?: number;
      festiveDistPx?: number;
    }
  ): void {
    if (!this.bgmCrossfadeExternallyTicked) {
      this.ceiling.tick(dt);
    }
    if (!this.unlocked) return;
    if (this.enabled && !this.sfxAtlasBuffer && !this.sfxAtlasLoading) {
      this.ensureSfxAtlasLoaded();
    }

    const rainTarget =
      weatherKind === 'storm'
        ? 0.92
        : weatherKind === 'rain' || weatherKind === 'snow' || weatherKind === 'fog'
        ? 0.52
        : 0;
    this.setRainIntensity(rainTarget);

    // 1. Adaptive 5-Mood Background Music & Crossfade
    if (this.bgmEnabled && !this.externalBgmActive) {
      const effectiveTime: 'dawn' | 'day' | 'dusk' | 'night' =
        timeOfDay ?? (isNight ? 'night' : 'day');
      const mood = pickBgmMood(
        effectiveTime,
        weatherKind === 'sunny' ? 'clear' : weatherKind,
        isFestival
      );

      this.switchBgmMood(mood);
      if (!this.bgmCrossfadeExternallyTicked) {
        this.updateCrossfade(dt);
      }

      // Fallback procedural synthesis: used whenever rendered audio files cannot be decoded/played
      if (!this.bgmFileAvailable) {
        const musicGain = this.ceiling.getEffectiveBusGain('music');
        const profile = FALLBACK_PROFILES[mood];
        this.bgmAcc += dt;
        if (this.bgmAcc >= profile.beatSec) {
          this.bgmAcc = 0;
          const ctx = this.ensureCtx();
          if (ctx && ctx.state === 'running' && musicGain > 0.001) {
            const note = profile.melody[this.bgmStep % profile.melody.length];
            this.playTone(note, profile.beatSec * 1.45, profile.melodyType, profile.melodyGain * musicGain, 0);
            if (profile.shimmerGain > 0) {
              this.playTone(
                note * 2,
                profile.beatSec * 0.75,
                profile.shimmerType,
                profile.shimmerGain * musicGain,
                0.01
              );
            }
            if (this.bgmStep % profile.bassInterval === 0) {
              const bNote =
                profile.bass[Math.floor(this.bgmStep / profile.bassInterval) % profile.bass.length];
              this.playTone(bNote, profile.beatSec * 2.4, profile.bassType, profile.bassGain * musicGain, 0);
            }
            this.bgmStep++;
          }
        }
      }
    } else {
      this.stopBgm();
    }

    // 2. Spatial Ambient Soundscape (Train whistle near station / Owl hoot at night)
    if (this.enabled) {
      this.ambientAcc += dt;
      if (this.ambientAcc >= 14) {
        this.ambientAcc = 0;
        const zoomGain = Math.min(1.2, Math.max(0.3, camZoom * 0.75));
        if (isNight && Math.random() < 0.55) {
          this.playOwlHoot(0.024 * zoomGain);
        } else if (nearStation && Math.random() < 0.6) {
          this.playTrainWhistle(0.022 * zoomGain);
        }
      }
    }

    // 3. Proximity & Zoom Ambient Foley Mixer (River Ottery brook, Hearth crackle, Pasture breeze)
    if (proximity && this.enabled) {
      const mix = computeProximityAmbientMix({
        camZoom,
        waterDistPx: proximity.waterDistPx,
        activeWorkshopDistPx: proximity.activeWorkshopDistPx,
        pastureDistPx: proximity.pastureDistPx,
        orchardDistPx: proximity.orchardDistPx,
        festiveDistPx: proximity.festiveDistPx,
        ambienceBusGain: this.ceiling.getEffectiveBusGain('ambience'),
        modalMuffled: this.modalMuffled,
      });
      this.setRiverAmbienceIntensity(mix.riverGain);
      const orchG = mix.orchardGain ?? 0;
      const festG = mix.festiveGain ?? 0;
      if (
        mix.hearthGain > 0.08 ||
        mix.pastureGain > 0.08 ||
        orchG > 0.08 ||
        festG > 0.08
      ) {
        this.proximityFoleyAcc += dt;
        if (this.proximityFoleyAcc >= 5.2) {
          this.proximityFoleyAcc = 0;
          if (mix.hearthGain >= mix.pastureGain && mix.hearthGain > 0.08) {
            this.playAtlasCue('hearth_crackle', mix.hearthGain * 0.22, 0.96 + Math.random() * 0.08, 0);
          } else if (festG > 0.08) {
            if (!this.playAtlasCue('festive_chimes', festG * 0.2, 0.96 + Math.random() * 0.08, -0.08)) {
              this.playTone(1318.51, 0.22, 'sine', festG * 0.022, 0, -0.1);
              this.playTone(1567.98, 0.26, 'triangle', festG * 0.018, 0.14, 0.1);
            }
          } else if (!isNight && orchG > 0.08) {
            if (!this.playAtlasCue('orchard_birds', orchG * 0.22, 0.94 + Math.random() * 0.12, 0.12)) {
              this.playTone(1174.66, 0.14, 'sine', orchG * 0.02, 0, 0.15);
              this.playTone(1479.98, 0.16, 'sine', orchG * 0.016, 0.11, -0.1);
            }
          } else if (!isNight && mix.pastureGain > 0.08) {
            if (!this.playAtlasCue('pet_chirp', mix.pastureGain * 0.15, 0.95 + Math.random() * 0.12, 0.12)) {
              this.playTone(783.99, 0.18, 'sine', mix.pastureGain * 0.025, 0, 0.12);
            }
          }
        }
      } else {
        this.proximityFoleyAcc = 0;
      }
    } else {
      this.setRiverAmbienceIntensity(0);
    }
  }

  /**
   * Owl hoot with subtle crisp delivery seal snap ('chát' nhẹ) on conclusion.
   */
  public playOwlHoot(vol = 0.03): void {
    if (!this.enabled) return;
    // Two gentle hoot syllables (high to low)
    this.playTone(587.33, 0.22, 'sine', vol, 0);
    this.playTone(493.88, 0.42, 'sine', vol * 0.9, 0.26);

    // Subtle crisp snap / delivery seal 'chát' right after hoot finishes
    this.playTone(1975.53, 0.06, 'triangle', vol * 0.75, 0.54);
    this.playTone(2637.02, 0.04, 'sine', vol * 0.5, 0.55);
  }

  public playTrainWhistle(vol = 0.025): void {
    if (!this.enabled) return;
    this.playTone(440, 0.45, 'triangle', vol, 0);
    this.playTone(554.37, 0.45, 'triangle', vol * 0.85, 0);
    this.playTone(659.25, 0.45, 'sine', vol * 0.65, 0);
  }

  /**
   * Material-aware Stroll Mode footstep foley (grass / cobblestone / timber pier) with organic pitch jitter.
   */
  public playFootstep(surface: FootstepSurface = 'grass'): void {
    if (!this.enabled) return;
    const cue: SfxAtlasCueId =
      surface === 'stone' ? 'step_stone' : surface === 'wood' ? 'step_wood' : 'step_grass';
    const sfxGain = this.ceiling.getEffectiveBusGain('sfx');
    const rate = 0.93 + Math.random() * 0.14;
    const pan = (Math.random() - 0.5) * 0.12;
    if (this.playAtlasCue(cue, 0.16 * sfxGain, rate, pan)) return;
    const fallbackFreq = surface === 'stone' ? 250 : surface === 'wood' ? 145 : 120;
    this.playTone(fallbackFreq * rate, 0.045, 'triangle', 0.018 * sfxGain, 0, pan);
  }

  /**
   * Warm affectionate creature trill when petting the active roaming companion.
   */
  public playPetChirp(): void {
    if (!this.enabled) return;
    const sfxGain = this.ceiling.getEffectiveBusGain('sfx');
    if (this.playAtlasCue('pet_chirp', 0.28 * sfxGain, 0.96 + Math.random() * 0.1, 0)) return;
    this.playTone(783.99, 0.12, 'sine', 0.042 * sfxGain, 0);
    this.playTone(1174.66, 0.16, 'sine', 0.036 * sfxGain, 0.09);
  }

  private playFilteredNoiseBurst(
    startDelay: number,
    duration: number,
    startFreq: number,
    endFreq: number,
    q: number,
    peakGain: number,
    pan = 0
  ): void {
    const ctx = this.ensureCtx();
    if (!ctx || ctx.state !== 'running') return;
    if (
      typeof ctx.createBufferSource !== 'function' ||
      typeof ctx.createBiquadFilter !== 'function' ||
      typeof ctx.createGain !== 'function'
    ) {
      return;
    }
    const now = ctx.currentTime + Math.max(0, startDelay);
    const dur = Math.max(0.02, duration);
    const src = ctx.createBufferSource();
    src.buffer = this.getNoiseBuffer(ctx);

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(Math.max(40, startFreq), now);
    bp.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + dur);
    bp.Q.setValueAtTime(Math.max(0.1, q), now);

    const gain = ctx.createGain();
    const safePeak = Math.max(0.0002, peakGain);
    const attack = Math.min(0.012, dur * 0.22);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(safePeak, now + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    src.connect(bp);
    bp.connect(gain);
    this.connectWithOptionalPan(ctx, gain, pan);
    src.start(now);
    src.stop(now + dur + 0.015);
  }

  /**
   * Hay Day signature tactile swipe-harvest cue:
   * Crisp 55ms bandpass scythe/wheat swish + bright C-major pentatonic celesta pluck
   * climbing smoothly across comboIndex and clamping softly with warm shimmer at top note.
   */
  public playSwipeHarvestNote(comboIndex: number, pan = 0): void {
    if (!this.enabled || !this.canPlaySfxVoice()) return;
    const sfxGain = this.ceiling.getEffectiveBusGain('sfx');
    if (sfxGain <= 0.001) return;
    this.ceiling.triggerIntensityPulse(0.1);

    const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];
    const rawIdx = Number.isFinite(comboIndex) ? Math.floor(comboIndex) : 0;
    const clampedIdx = Math.min(scale.length - 1, Math.max(0, rawIdx));
    const freq = scale[clampedIdx];

    // 1. Crisp ~55ms scythe/wheat swish through bandpass-filtered noise
    const swishStart = 1850 + clampedIdx * 95;
    const swishEnd = 3350 + clampedIdx * 110;
    this.playFilteredNoiseBurst(0, 0.055, swishStart, swishEnd, 2.2, 0.052 * sfxGain, pan);

    // 2. Warm C-major pentatonic celesta/pluck tone
    this.playTone(freq, 0.2, 'sine', 0.072 * sfxGain, 0.01, pan);
    this.playTone(freq * 1.5, 0.16, 'triangle', 0.028 * sfxGain, 0.022, pan);

    // 3. Gentle warm shimmer when capped past top note so 15+ plot swipes stay euphoric, never shrill
    if (rawIdx >= scale.length) {
      const shimmerFreq = rawIdx % 2 === 0 ? 1567.98 : 1760.0;
      this.playTone(shimmerFreq, 0.18, 'sine', 0.018 * sfxGain, 0.032, pan);
    }
  }

  /**
   * Tactile swipe-sow & swipe-water cue:
   * Soft earthy pat + ascending warm marimba pluck across comboIndex.
   */
  public playSwipeSowNote(comboIndex: number, pan = 0): void {
    if (!this.enabled || !this.canPlaySfxVoice()) return;
    const sfxGain = this.ceiling.getEffectiveBusGain('sfx');
    if (sfxGain <= 0.001) return;

    const scale = [392.0, 440.0, 493.88, 587.33, 659.25, 783.99];
    const rawIdx = Number.isFinite(comboIndex) ? Math.floor(comboIndex) : 0;
    const clampedIdx = Math.min(scale.length - 1, Math.max(0, rawIdx));
    const freq = scale[clampedIdx];

    // 1. Soft earthy soil pat
    this.playFilteredNoiseBurst(0, 0.044, 460, 210, 1.35, 0.046 * sfxGain, pan);
    this.playTone(148, 0.055, 'sine', 0.038 * sfxGain, 0, pan);

    // 2. Ascending warm marimba pluck
    this.playTone(freq, 0.17, 'triangle', 0.064 * sfxGain, 0.01, pan);
    this.playTone(freq * 2, 0.085, 'sine', 0.02 * sfxGain, 0.014, pan);

    if (rawIdx >= scale.length) {
      this.playTone(987.77, 0.12, 'sine', 0.016 * sfxGain, 0.026, pan);
    }
  }

  /**
   * Cheerful ceramic/wooden counter pop ascending gently when collecting artisan goods off a workshop shelf.
   */
  public playWorkshopCollectNote(index = 0, pan = 0): void {
    if (!this.enabled || !this.canPlaySfxVoice()) return;
    const sfxGain = this.ceiling.getEffectiveBusGain('sfx');
    if (sfxGain <= 0.001) return;
    this.ceiling.triggerIntensityPulse(0.1);

    const scale = [587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];
    const rawIdx = Number.isFinite(index) ? Math.floor(index) : 0;
    const clampedIdx = Math.min(scale.length - 1, Math.max(0, rawIdx));
    const freq = scale[clampedIdx];

    // 1. Tactile wooden counter pitch-pop
    const ctx = this.ensureCtx();
    if (ctx && ctx.state === 'running' && typeof ctx.createOscillator === 'function' && typeof ctx.createGain === 'function') {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq * 0.56, now);
      osc.frequency.exponentialRampToValueAtTime(freq, now + 0.042);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, 0.068 * sfxGain), now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.145);

      osc.connect(gain);
      this.connectWithOptionalPan(ctx, gain, pan);
      osc.start(now);
      osc.stop(now + 0.165);
    }

    // 2. Bright ceramic resonance overtone
    this.playTone(freq * 1.5, 0.15, 'sine', 0.04 * sfxGain, 0.03, pan);
    this.playTone(freq * 2.0, 0.1, 'sine', 0.02 * sfxGain, 0.048, pan);
  }

  /**
   * Crisp parchment paper flutter + subtle wooden latch click when opening the Daily Prophet mailbox.
   */
  public playMailboxRustle(pan = 0): void {
    if (!this.enabled || !this.canPlaySfxVoice()) return;
    const sfxGain = this.ceiling.getEffectiveBusGain('sfx');
    if (sfxGain <= 0.001) return;

    // 1. Subtle wooden mailbox latch click
    this.playTone(255, 0.042, 'triangle', 0.05 * sfxGain, 0, pan);
    this.playTone(920, 0.024, 'triangle', 0.028 * sfxGain, 0.014, pan);

    // 2. Two-stage crisp parchment paper flutter
    this.playFilteredNoiseBurst(0.024, 0.085, 2400, 3800, 1.6, 0.048 * sfxGain, pan);
    this.playFilteredNoiseBurst(0.105, 0.095, 2800, 1850, 1.4, 0.036 * sfxGain, pan);
  }

  public playHarvestBubble(): void {
    this.ceiling.triggerIntensityPulse(0.12);
    if (!this.enabled || !this.canPlaySfxVoice()) return;
    const sfxGain = this.ceiling.getEffectiveBusGain('sfx');
    if (sfxGain <= 0.001) return;
    const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (this.lastHarvestChimeAt > 0 && nowMs - this.lastHarvestChimeAt <= 1650) {
      this.harvestStreakCount = Math.min(
        PENTATONIC_HARVEST_SCALE_HZ.length - 1,
        this.harvestStreakCount + 1
      );
    } else {
      this.harvestStreakCount = 0;
    }
    this.lastHarvestChimeAt = nowMs;

    const freq = getPentatonicHarvestFreq(this.harvestStreakCount);
    const atlasRate = Math.min(2.0, freq / PENTATONIC_HARVEST_SCALE_HZ[0]);
    const playedAtlas = this.playAtlasCue('harvest', 0.30 * sfxGain, atlasRate);

    // Layer a soft warm triangle + sine pentatonic harmonic bell at the streak pitch
    // alongside the crisp harvest pop (always routed through getMasterOutput(ctx)).
    const layerMul = playedAtlas ? 0.62 : 1.0;
    this.playTone(freq, 0.21, 'triangle', 0.056 * layerMul * sfxGain, 0);
    this.playTone(freq * 1.5, 0.25, 'sine', 0.036 * layerMul * sfxGain, 0.022);
    if (!playedAtlas) {
      this.playTone(freq * 2.0, 0.14, 'sine', 0.018 * sfxGain, 0.04);
    }
  }

  /**
   * Soft crystalline porcelain/coin micro-tink played when flying rewards or harvested crops
   * land inside their destination HUD pill (throttled >= 75ms, routed through getMasterOutput).
   */
  public playHudArrivalClink(
    kind: 'galleons' | 'stars' | 'sand' | 'xp' | 'barn' = 'galleons',
    arrivalIndex = 0
  ): void {
    if (!this.enabled) return;
    const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (this.lastHudArrivalClinkAt > 0 && nowMs - this.lastHudArrivalClinkAt < 75) return;
    if (!this.canPlaySfxVoice(nowMs)) return;
    const sfxGain = this.ceiling.getEffectiveBusGain('sfx');
    if (sfxGain <= 0.001) return;
    this.lastHudArrivalClinkAt = nowMs;

    const ctx = this.ensureCtx();
    if (
      !ctx ||
      ctx.state !== 'running' ||
      typeof ctx.createOscillator !== 'function' ||
      typeof ctx.createGain !== 'function'
    ) {
      return;
    }

    const idx = Math.abs(Math.floor(Number.isFinite(arrivalIndex) ? arrivalIndex : 0));
    const palette =
      kind === 'stars'
        ? [1046.5, 1318.51, 1567.98, 2093.0]
        : kind === 'sand'
          ? [1174.66, 1479.98, 1760.0, 2349.32]
          : kind === 'xp'
            ? [987.77, 1174.66, 1318.51, 1567.98]
            : kind === 'barn'
              ? [880.0, 1046.5, 1174.66, 1318.51]
              : [1318.51, 1567.98, 1760.0, 2093.0];
    const baseFreq = palette[idx % palette.length];
    const now = ctx.currentTime;

    // Primary crystalline clink
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = kind === 'barn' ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.03, now + 0.045);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, 0.044 * sfxGain), now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.115);

    osc.connect(gain);
    gain.connect(this.getMasterOutput(ctx));
    osc.start(now);
    osc.stop(now + 0.13);

    // Delicate porcelain/coin overtone shimmer
    const over = ctx.createOscillator();
    const overGain = ctx.createGain();
    over.type = 'sine';
    over.frequency.setValueAtTime(baseFreq * (kind === 'galleons' ? 1.98 : 1.5), now + 0.008);

    overGain.gain.setValueAtTime(0.0001, now + 0.008);
    overGain.gain.exponentialRampToValueAtTime(Math.max(0.0002, 0.018 * sfxGain), now + 0.015);
    overGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);

    over.connect(overGain);
    overGain.connect(this.getMasterOutput(ctx));
    over.start(now + 0.008);
    over.stop(now + 0.1);
  }

  /**
   * Warm muted wooden knock (~180Hz -> 110Hz pitch drop over 45ms, routed through getMasterOutput)
   * played when tapping buildings or farmland plots on the valley.
   */
  public playTactileWoodTap(): void {
    if (!this.enabled || !this.canPlaySfxVoice()) return;
    const sfxGain = this.ceiling.getEffectiveBusGain('sfx');
    if (sfxGain <= 0.001) return;
    const ctx = this.ensureCtx();
    if (
      !ctx ||
      ctx.state !== 'running' ||
      typeof ctx.createOscillator !== 'function' ||
      typeof ctx.createGain !== 'function'
    ) {
      return;
    }

    const now = ctx.currentTime;
    const jitter = 0.96 + Math.random() * 0.08;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(180 * jitter, now);
    osc.frequency.exponentialRampToValueAtTime(110 * jitter, now + 0.045);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, 0.072 * sfxGain), now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.068);

    osc.connect(gain);
    gain.connect(this.getMasterOutput(ctx));
    osc.start(now);
    osc.stop(now + 0.08);

    // Subtle soft wood-grain overtone click
    const over = ctx.createOscillator();
    const overGain = ctx.createGain();
    over.type = 'sine';
    over.frequency.setValueAtTime(420 * jitter, now);
    over.frequency.exponentialRampToValueAtTime(240 * jitter, now + 0.028);

    overGain.gain.setValueAtTime(0.0001, now);
    overGain.gain.exponentialRampToValueAtTime(Math.max(0.0002, 0.02 * sfxGain), now + 0.004);
    overGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.036);

    over.connect(overGain);
    overGain.connect(this.getMasterOutput(ctx));
    over.start(now);
    over.stop(now + 0.045);
  }

  /** Âm thanh pha lê ngân vang đặc trưng khi nổ Lộc Mùa Vàng (Hay Day Wheating Bonus Drop). */
  public playWheatingBonusDrop(): void {
    if (!this.enabled) return;
    const sfxGain = this.ceiling.getEffectiveBusGain('sfx');
    if (sfxGain <= 0.001) return;
    const notes = [659.25, 880, 1174.66, 1567.98];
    notes.forEach((n, i) => {
      this.playTone(n, 0.28, 'sine', 0.068 * sfxGain, i * 0.045);
      this.playTone(n * 1.5, 0.2, 'triangle', 0.025 * sfxGain, i * 0.045 + 0.015);
    });
  }

  public playWaterSplash(): void {
    if (!this.enabled || !this.canPlaySfxVoice()) return;
    const sfxGain = this.ceiling.getEffectiveBusGain('sfx');
    if (sfxGain <= 0.001) return;
    if (this.playAtlasCue('water', 0.36 * sfxGain, 0.96 + Math.random() * 0.08)) return;
    this.playTone(587.33, 0.14, 'sine', 0.055 * sfxGain, 0);
    this.playTone(880.0, 0.18, 'sine', 0.045 * sfxGain, 0.06);
  }

  public playChessClack(heavy = false): void {
    if (!this.enabled || typeof window === 'undefined' || !this.canPlaySfxVoice()) return;
    const sfxGain = this.ceiling.getEffectiveBusGain('sfx');
    if (sfxGain <= 0.001) return;
    const rate = heavy ? 0.86 : 0.97 + Math.random() * 0.07;
    if (this.playAtlasCue('chess_clack', (heavy ? 0.42 : 0.32) * sfxGain, rate)) return;
    this.playTone(heavy ? 196 : 293.66, 0.09, 'triangle', 0.065 * sfxGain, 0);
  }

  public playCrateCrack(): void {
    if (!this.enabled || typeof window === 'undefined' || !this.canPlaySfxVoice()) return;
    const sfxGain = this.ceiling.getEffectiveBusGain('sfx');
    if (sfxGain <= 0.001) return;
    if (this.playAtlasCue('crate_crack', 0.38 * sfxGain, 0.96 + Math.random() * 0.08)) return;
    this.playPowerupBlast();
  }

  public playRibbonCut(): void {
    if (!this.enabled) return;
    const sfxGain = this.ceiling.getEffectiveBusGain('sfx');
    if (sfxGain <= 0.001) return;
    if (!this.playAtlasCue('build_complete', 0.42 * sfxGain, 1.04)) {
      this.playBuildComplete();
    }
  }

  public playPlace(): void {
    if (!this.enabled || !this.canPlaySfxVoice()) return;
    const sfxGain = this.ceiling.getEffectiveBusGain('sfx');
    if (sfxGain <= 0.001) return;
    if (this.playAtlasCue('place', 0.34 * sfxGain, 0.97 + Math.random() * 0.06)) return;
    this.playTone(293.66, 0.12, 'triangle', 0.07 * sfxGain, 0);
    this.playTone(440.0, 0.18, 'sine', 0.06 * sfxGain, 0.05);
  }

  /** Warm ascending celesta arpeggio played the moment a building finishes construction. */
  public playBuildComplete(): void {
    if (!this.enabled) return;
    const sfxGain = this.ceiling.getEffectiveBusGain('sfx');
    if (sfxGain <= 0.001) return;
    if (this.playAtlasCue('build_complete', 0.38 * sfxGain, 1.0)) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      this.playTone(n, 0.36, 'sine', 0.062 * sfxGain, i * 0.055);
      this.playTone(n * 2, 0.2, 'triangle', 0.014 * sfxGain, i * 0.055 + 0.01);
    });
  }

  public playClick(): void {
    if (!this.enabled || typeof window === 'undefined' || !this.canPlaySfxVoice()) return;
    const sfxGain = this.ceiling.getEffectiveBusGain('sfx');
    if (sfxGain <= 0.001) return;
    if (this.playAtlasCue('click', 0.24 * sfxGain, 0.98 + Math.random() * 0.05)) return;
    this.playTone(587.33, 0.08, 'triangle', 0.045 * sfxGain, 0);
  }

  public playSpell(): void {
    if (!this.enabled || !this.canPlaySfxVoice()) return;
    const sfxGain = this.ceiling.getEffectiveBusGain('sfx');
    if (sfxGain <= 0.001) return;
    if (typeof window !== 'undefined' && this.playAtlasCue('wand_spell', 0.34 * sfxGain, 0.97 + Math.random() * 0.06)) {
      return;
    }
    const notes = [659.25, 783.99, 987.77, 1318.51];
    notes.forEach((n, i) => this.playTone(n, 0.24, 'sine', 0.055 * sfxGain, i * 0.045));
  }

  /**
   * Phoenix Talisman activation SFX: ascending magical fire chime + fiery noise burst.
   */
  public playTalismanBlast(): void {
    if (!this.enabled) return;
    const sfxGain = this.ceiling.getEffectiveBusGain('sfx');
    if (sfxGain <= 0.001) return;
    if (this.playAtlasCue('talisman_blast', 0.44 * sfxGain, 1.0)) return;
    // 1. Rapid 4-note ascending fire arpeggio (E4, G#4, B4, E5, G#5)
    const fireNotes = [329.63, 415.3, 493.88, 659.25, 830.61];
    fireNotes.forEach((freq, idx) => {
      this.playTone(freq, 0.26, 'triangle', 0.075 * sfxGain, idx * 0.04);
      this.playTone(freq * 1.5, 0.2, 'sine', 0.04 * sfxGain, idx * 0.04 + 0.01);
    });

    // 2. Fiery noise burst (whoosh of phoenix flames)
    const ctx = this.ensureCtx();
    if (ctx && ctx.state === 'running') {
      const now = ctx.currentTime;
      const dur = 0.36;
      const src = ctx.createBufferSource();
      src.buffer = this.getNoiseBuffer(ctx);

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(650, now);
      bp.frequency.exponentialRampToValueAtTime(2200, now + 0.1);
      bp.frequency.exponentialRampToValueAtTime(400, now + dur);
      bp.Q.setValueAtTime(1.8, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, 0.065 * sfxGain), now + 0.035);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      src.connect(bp);
      bp.connect(gain);
      gain.connect(this.getMasterOutput(ctx));
      src.start(now);
      src.stop(now + dur + 0.02);
    }
  }

  public playCardFound(): void {
    if (!this.enabled) return;
    const sfxGain = this.ceiling.getEffectiveBusGain('sfx');
    if (sfxGain <= 0.001) return;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    notes.forEach((n, i) => this.playTone(n, 0.34, 'sine', 0.068 * sfxGain, i * 0.06));
  }

  /**
   * Triumphant level-up fanfare: ascending scale blooming into a bright 3-note major triad fanfare chord.
   */
  public playLevelUp(): void {
    if (!this.enabled) return;
    const sfxGain = this.ceiling.getEffectiveBusGain('sfx');
    if (sfxGain <= 0.001) return;
    if (this.playAtlasCue('fanfare_win', 0.42 * sfxGain, 1.0)) return;
    // Ascending celebratory scale
    const notes = [440, 554.37, 659.25, 880, 1108.73, 1318.51];
    notes.forEach((n, i) => this.playTone(n, 0.42, 'triangle', 0.07 * sfxGain, i * 0.075));
    // Triumphant 3-note major fanfare chord (A5, C#6, E6) blossoming at peak
    const fanfareTriad = [880, 1108.73, 1318.51];
    fanfareTriad.forEach((freq) => {
      this.playTone(freq, 0.65, 'sine', 0.045 * sfxGain, 0.48);
      this.playTone(freq * 2, 0.35, 'triangle', 0.015 * sfxGain, 0.49);
    });
  }

  public playCheekyAlert(): void {
    if (!this.enabled || !this.canPlaySfxVoice()) return;
    const sfxGain = this.ceiling.getEffectiveBusGain('sfx');
    if (sfxGain <= 0.001) return;
    this.playTone(392, 0.14, 'triangle', 0.065 * sfxGain, 0);
    this.playTone(349.23, 0.14, 'triangle', 0.065 * sfxGain, 0.09);
    this.playTone(523.25, 0.2, 'sine', 0.065 * sfxGain, 0.18);
  }

  /**
   * Match-3 pop SFX with special celebratory combo-break chimes when combo >= 4.
   */
  public playMatchPop(combo = 1): void {
    if (!this.enabled || typeof window === 'undefined' || !this.canPlaySfxVoice(undefined, combo >= 4)) return;
    const sfxGain = this.ceiling.getEffectiveBusGain('sfx');
    if (sfxGain <= 0.001) return;
    const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];
    const f = scale[Math.min(scale.length - 1, Math.max(0, combo - 1))];
    const playedAtlas = this.playAtlasCue('match_pop', 0.34 * sfxGain, Math.min(2.2, f / 523.25));
    if (!playedAtlas) {
      this.playTone(f, 0.16, 'sine', 0.07 * sfxGain, 0);
      this.playTone(f * 1.5, 0.18, 'triangle', 0.035 * sfxGain, 0.03);
    }

    // Combo-break SFX when combo >= 4: celebratory high sparkle flourish
    if (combo >= 4) {
      const sparkles = [1318.51, 1567.98, 2093.0];
      sparkles.forEach((sFreq, idx) => {
        this.playTone(sFreq, 0.18, 'sine', 0.04 * sfxGain, 0.06 + idx * 0.045);
        this.playTone(sFreq * 1.25, 0.12, 'triangle', 0.02 * sfxGain, 0.07 + idx * 0.045);
      });
    }
  }

  public playPowerupBlast(): void {
    if (!this.enabled || typeof window === 'undefined' || !this.canPlaySfxVoice(undefined, true)) return;
    const sfxGain = this.ceiling.getEffectiveBusGain('sfx');
    if (sfxGain <= 0.001) return;
    if (this.playAtlasCue('powerup_blast', 0.42 * sfxGain, 0.95 + Math.random() * 0.08)) return;
    this.playTone(220, 0.28, 'triangle', 0.085 * sfxGain, 0);
    this.playTone(440, 0.24, 'sine', 0.065 * sfxGain, 0.03);
    this.playTone(880, 0.3, 'sine', 0.055 * sfxGain, 0.07);
  }

  public pause(): void {
    this.setRiverAmbienceIntensity(0);
    this.setRainIntensity(0);
    if (this.slotA.audio && !this.slotA.audio.paused) {
      this.slotA.audio.pause();
    }
    if (this.slotB.audio && !this.slotB.audio.paused) {
      this.slotB.audio.pause();
    }
    if (this.ctx && this.ctx.state === 'running') {
      this.ctx.suspend().catch(() => {});
    }
  }

  public resume(): void {
    this.bgmPlayBackoffUntil = 0;
    if (
      this.ctx &&
      (this.ctx.state === 'suspended' || (this.ctx.state as string) === 'interrupted') &&
      this.unlocked
    ) {
      this.resumeCtxSafely(this.ctx);
    }
    if (this.bgmEnabled && this.unlocked && !this.externalBgmActive) {
      const active = this.activeSlotId === 'A' ? this.slotA : this.slotB;
      if (active.audio && active.audio.paused && (active.gain > 0 || active.targetGain > 0)) {
        this.ensureBgmWebAudioRoute(active);
        active.audio.play().catch(() => {});
      }
    }
  }
}
