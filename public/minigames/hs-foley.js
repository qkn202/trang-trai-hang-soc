/**
 * hs-foley.js — Shared Zero-Bloat Physical-Modeling Foley Bridge (window.HSFoley)
 * Loads & decodes ../audio/sfx_atlas.mp3 once on first user gesture via Web Audio API.
 * Exact cue offsets & durations match tools/make-sfx.py and src/engine/audio.ts.
 */
(function (global) {
  'use strict';

  const ATLAS_URL = '../audio/sfx_atlas.mp3';

  const CUES = Object.freeze({
    click: Object.freeze({ offset: 0.0, duration: 0.35 }),
    place: Object.freeze({ offset: 0.6, duration: 0.55 }),
    harvest: Object.freeze({ offset: 1.4, duration: 0.55 }),
    water: Object.freeze({ offset: 2.2, duration: 0.65 }),
    chess_clack: Object.freeze({ offset: 3.1, duration: 0.5 }),
    crate_crack: Object.freeze({ offset: 3.9, duration: 0.6 }),
    match_pop: Object.freeze({ offset: 4.8, duration: 0.48 }),
    talisman_blast: Object.freeze({ offset: 5.6, duration: 0.95 }),
    build_complete: Object.freeze({ offset: 6.8, duration: 1.05 }),
    fanfare_win: Object.freeze({ offset: 8.1, duration: 1.45 }),
    powerup_blast: Object.freeze({ offset: 9.9, duration: 0.62 }),
    wand_spell: Object.freeze({ offset: 10.8, duration: 0.52 }),
    coin_chime: Object.freeze({ offset: 11.6, duration: 0.58 }),
    hearth_crackle: Object.freeze({ offset: 12.4, duration: 0.85 }),
    villager_hello_warm: Object.freeze({ offset: 13.5, duration: 0.68 }),
    villager_hello_jolly: Object.freeze({ offset: 14.4, duration: 0.74 }),
    orchard_birds: Object.freeze({ offset: 15.4, duration: 0.9 }),
    festive_chimes: Object.freeze({ offset: 16.45, duration: 0.95 }),
    step_grass: Object.freeze({ offset: 17.55, duration: 0.28 }),
    step_stone: Object.freeze({ offset: 17.95, duration: 0.26 }),
    step_wood: Object.freeze({ offset: 18.35, duration: 0.3 }),
    pet_chirp: Object.freeze({ offset: 18.8, duration: 0.55 }),
    // Bonus Arcade physical foley cues
    gem_place: Object.freeze({ offset: 19.55, duration: 0.36 }),
    gem_shatter: Object.freeze({ offset: 20.05, duration: 0.78 }),
    fruit_drop: Object.freeze({ offset: 20.98, duration: 0.38 }),
    fruit_merge_juicy: Object.freeze({ offset: 21.5, duration: 0.62 }),
    plant_pop: Object.freeze({ offset: 22.28, duration: 0.42 }),
    pea_shoot: Object.freeze({ offset: 22.85, duration: 0.3 }),
    zombie_bonk: Object.freeze({ offset: 23.3, duration: 0.38 }),
    arcade_win_chime: Object.freeze({ offset: 23.85, duration: 1.18 }),
  });

  const PITCHED_CUES = new Set([
    'fanfare_win',
    'build_complete',
    'talisman_blast',
    'arcade_win_chime',
    'fruit_merge_juicy',
  ]);

  const HIGH_PRIORITY_CUES = new Set([
    'fanfare_win',
    'build_complete',
    'talisman_blast',
    'arcade_win_chime',
  ]);

  let ctx = null;
  let compNode = null;
  let masterGain = null;
  let atlasBuffer = null;
  let loadingPromise = null;
  let loadFailed = false;
  let muted = false;
  let visibilitySuspended = false;
  let gestureUnlocked = false;
  let listenersBound = false;

  const lastPlayedAt = Object.create(null);
  const voiceStamps = [];

  function nowMs() {
    return typeof performance !== 'undefined' && typeof performance.now === 'function'
      ? performance.now()
      : Date.now();
  }

  function ensureContext() {
    if (ctx) return ctx;
    try {
      const AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      if (typeof ctx.createDynamicsCompressor === 'function') {
        compNode = ctx.createDynamicsCompressor();
        compNode.threshold.value = -14;
        compNode.knee.value = 18;
        compNode.ratio.value = 6;
        compNode.attack.value = 0.004;
        compNode.release.value = 0.14;
      }
      masterGain = ctx.createGain();
      masterGain.gain.value = muted ? 0.0001 : 0.92;
      if (compNode) {
        compNode.connect(masterGain);
      }
      masterGain.connect(ctx.destination);
      return ctx;
    } catch {
      ctx = null;
      compNode = null;
      masterGain = null;
      return null;
    }
  }

  function decodeBufferCompat(audioCtx, arrayBuf) {
    return new Promise((resolve, reject) => {
      try {
        const maybePromise = audioCtx.decodeAudioData(arrayBuf, resolve, reject);
        if (maybePromise && typeof maybePromise.then === 'function') {
          maybePromise.then(resolve, reject);
        }
      } catch (err) {
        reject(err);
      }
    });
  }

  function loadAtlasOnce() {
    if (atlasBuffer || loadingPromise || loadFailed || muted) return loadingPromise;
    if (typeof fetch !== 'function') return null;
    const c = ensureContext();
    if (!c) return null;

    loadingPromise = fetch(ATLAS_URL)
      .then((res) => (res && res.ok ? res.arrayBuffer() : Promise.reject(new Error('atlas_http'))))
      .then((ab) => {
        if (!ctx || !ab) return null;
        return decodeBufferCompat(ctx, ab);
      })
      .then((decoded) => {
        if (decoded) {
          atlasBuffer = decoded;
        }
        return atlasBuffer;
      })
      .catch(() => {
        loadFailed = true;
        return null;
      })
      .finally(() => {
        loadingPromise = null;
      });

    return loadingPromise;
  }

  function unbindGestureListeners() {
    if (!listenersBound || typeof global.removeEventListener !== 'function') return;
    listenersBound = false;
    global.removeEventListener('pointerdown', onFirstGesture);
    global.removeEventListener('touchend', onFirstGesture);
    global.removeEventListener('keydown', onFirstGesture);
  }

  function onFirstGesture() {
    unlock();
  }

  function bindGestureListeners() {
    if (listenersBound || typeof global.addEventListener !== 'function') return;
    listenersBound = true;
    global.addEventListener('pointerdown', onFirstGesture, { passive: true });
    global.addEventListener('touchend', onFirstGesture, { passive: true });
    global.addEventListener('keydown', onFirstGesture, { passive: true });
  }

  function unlock() {
    gestureUnlocked = true;
    if (muted || visibilitySuspended) return false;
    const c = ensureContext();
    if (!c) return false;
    try {
      if (c.state === 'suspended' || c.state === 'interrupted') {
        const p = c.resume();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            if (ctx && ctx.state === 'running') unbindGestureListeners();
          }).catch(() => {});
        }
      } else if (c.state === 'running') {
        unbindGestureListeners();
      }
    } catch {
      // Ignore blocked resume silently
    }
    loadAtlasOnce();
    return true;
  }

  function canAllocateVoice(tMs, highPriority) {
    if (highPriority) return true;
    while (voiceStamps.length > 0 && tMs - voiceStamps[0] > 110) {
      voiceStamps.shift();
    }
    if (voiceStamps.length >= 6) return false;
    voiceStamps.push(tMs);
    return true;
  }

  function play(cueName, opts) {
    if (muted || visibilitySuspended) return false;
    const def = CUES[cueName];
    if (!def) return false;

    const options = opts && typeof opts === 'object' ? opts : {};
    const tMs = nowMs();
    const throttleMs = Number(options.throttleMs) || 0;
    if (throttleMs > 0 && lastPlayedAt[cueName] && tMs - lastPlayedAt[cueName] < throttleMs) {
      return false;
    }

    if (!ctx && gestureUnlocked) {
      ensureContext();
    }
    if (!atlasBuffer) {
      if (gestureUnlocked && !loadFailed) {
        loadAtlasOnce();
      }
      return false;
    }
    if (!ctx) return false;
    if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
      if (gestureUnlocked) {
        try {
          ctx.resume().catch(() => {});
        } catch {}
      }
      return false;
    }
    if (ctx.state !== 'running') return false;

    const highPriority = Boolean(options.highPriority) || HIGH_PRIORITY_CUES.has(cueName);
    if (!canAllocateVoice(tMs, highPriority)) return false;

    const baseRate = Number.isFinite(options.rate) ? options.rate : 1.0;
    const defaultJitter = PITCHED_CUES.has(cueName) ? 0 : 0.038;
    const jitter = Number.isFinite(options.jitter)
      ? Math.max(0, Math.min(0.15, options.jitter))
      : defaultJitter;
    const rateFactor = jitter > 0 ? 1 + (Math.random() * 2 - 1) * jitter : 1;
    const finalRate = Math.max(0.5, Math.min(2.2, baseRate * rateFactor));
    const gainVal = Number.isFinite(options.gain)
      ? Math.max(0.001, Math.min(1.0, options.gain))
      : 0.42;
    const delaySec = Number.isFinite(options.delay) ? Math.max(0, options.delay) : 0;
    const panVal = Number.isFinite(options.pan)
      ? Math.max(-0.85, Math.min(0.85, options.pan))
      : 0;

    try {
      const startAt = ctx.currentTime + delaySec;
      const playDur = Math.max(0.04, def.duration / Math.max(0.5, finalRate));
      const fadeStart = startAt + Math.max(0.02, playDur - 0.02);
      const endAt = startAt + playDur;

      const src = ctx.createBufferSource();
      src.buffer = atlasBuffer;
      src.playbackRate.setValueAtTime(finalRate, startAt);

      const g = ctx.createGain();
      g.gain.setValueAtTime(gainVal, startAt);
      g.gain.setValueAtTime(gainVal, fadeStart);
      g.gain.exponentialRampToValueAtTime(0.0001, endAt);

      const dest = compNode || masterGain || ctx.destination;
      src.connect(g);
      if (Math.abs(panVal) > 0.01 && typeof ctx.createStereoPanner === 'function') {
        const panner = ctx.createStereoPanner();
        panner.pan.value = panVal;
        g.connect(panner);
        panner.connect(dest);
      } else {
        g.connect(dest);
      }

      src.start(startAt, def.offset, def.duration);
      lastPlayedAt[cueName] = tMs;
      return true;
    } catch {
      return false;
    }
  }

  function setMuted(nextMuted) {
    muted = Boolean(nextMuted);
    if (ctx && masterGain) {
      try {
        const target = muted ? 0.0001 : 0.92;
        if (typeof masterGain.gain.setTargetAtTime === 'function') {
          masterGain.gain.setTargetAtTime(target, ctx.currentTime, 0.02);
        } else {
          masterGain.gain.value = target;
        }
      } catch {}
    }
    if (muted) {
      if (ctx && ctx.state === 'running') {
        try {
          ctx.suspend().catch(() => {});
        } catch {}
      }
    } else if (!visibilitySuspended && gestureUnlocked) {
      unlock();
    }
    return muted;
  }

  function suspend() {
    visibilitySuspended = true;
    if (ctx && ctx.state === 'running') {
      try {
        ctx.suspend().catch(() => {});
      } catch {}
    }
  }

  function resume() {
    visibilitySuspended = false;
    if (!muted && gestureUnlocked && ctx && ctx.state === 'suspended') {
      try {
        ctx.resume().catch(() => {});
      } catch {}
    }
  }

  bindGestureListeners();

  global.HSFoley = Object.freeze({
    ATLAS_URL,
    CUES,
    play,
    unlock,
    preload: loadAtlasOnce,
    setMuted,
    setEnabled(enabled) {
      return !setMuted(!enabled);
    },
    isMuted() {
      return muted;
    },
    isEnabled() {
      return !muted;
    },
    isReady() {
      return Boolean(atlasBuffer && ctx && ctx.state === 'running');
    },
    suspend,
    resume,
  });
})(typeof window !== 'undefined' ? window : globalThis);
