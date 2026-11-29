#!/usr/bin/env python3
"""
tools/make-sfx.py — Physical-Modeling SFX Atlas Generator
Synthesizes crisp acoustic/physical sound effects (walnut click, timber thud,
sickle harvest snip, Aguamenti water splash, marble chess clack, crate crack,
candy pop, Phoenix flame chime, cottage unveil bell, victory harp fanfare)
into a single zero-latency Web Audio sprite: public/audio/sfx_atlas.mp3.
"""

import math
import os
import subprocess
import tempfile
import wave
import numpy as np

SR = 44100


def env_ad(n: int, attack_s: float, decay_s: float) -> np.ndarray:
    t = np.arange(n, dtype=np.float64) / SR
    att = np.clip(t / max(1e-4, attack_s), 0.0, 1.0)
    dec = np.exp(-np.maximum(0.0, t - attack_s) / max(1e-4, decay_s))
    return att * dec


def bandpass_1pole(sig: np.ndarray, f_lo: float, f_hi: float) -> np.ndarray:
    # Simple FFT zero-phase bandpass for offline synthesis cleanliness
    spec = np.fft.rfft(sig)
    freqs = np.fft.rfftfreq(len(sig), 1.0 / SR)
    mask = np.exp(-0.5 * ((np.maximum(0.0, f_lo - freqs) / max(20.0, f_lo * 0.25)) ** 2))
    mask *= np.exp(-0.5 * ((np.maximum(0.0, freqs - f_hi) / max(40.0, f_hi * 0.22)) ** 2))
    return np.fft.irfft(spec * mask, n=len(sig))


def _early_reflections(sig: np.ndarray, taps_ms: list[tuple[float, float]]) -> np.ndarray:
    """Adds warm cozy-cottage wooden early reflections for natural acoustic depth."""
    out = sig.copy()
    n = len(sig)
    for delay_ms, gain in taps_ms:
        d = int(round((delay_ms / 1000.0) * SR))
        if 0 < d < n:
            out[d:] += sig[: n - d] * gain
    return out


def _warm_saturate(sig: np.ndarray, drive: float = 1.18) -> np.ndarray:
    """Gentle analog warmth without harsh digital clipping."""
    return np.tanh(sig * drive) / math.tanh(drive)


def synth_click(rng: np.random.Generator) -> np.ndarray:
    n = int(0.35 * SR)
    t = np.arange(n) / SR
    # Carved walnut cabinet click: hollow cavity + mechanical latch + soft felt stop
    modes = (
        0.52 * np.sin(2 * math.pi * 540 * t) * env_ad(n, 0.0010, 0.026)
        + 0.42 * np.sin(2 * math.pi * 1140 * t) * env_ad(n, 0.0007, 0.015)
        + 0.26 * np.sin(2 * math.pi * 2420 * t) * env_ad(n, 0.0004, 0.007)
        + 0.14 * np.sin(2 * math.pi * 3880 * t) * env_ad(n, 0.0003, 0.004)
    )
    transient = bandpass_1pole(rng.normal(0, 1, n), 1100, 4800) * env_ad(n, 0.0004, 0.0055) * 0.38
    return _warm_saturate(_early_reflections(modes + transient, [(7.5, 0.12), (14.2, 0.06)])) * 0.72


def synth_place(rng: np.random.Generator) -> np.ndarray:
    n = int(0.55 * SR)
    t = np.arange(n) / SR
    # Warm soil-cushioned timber placement thud + dry oak knock + wooden dowel peg lock at +52ms
    sweep = 148 * np.exp(-t * 15) + 64
    body = np.sin(2 * math.pi * np.cumsum(sweep) / SR) * env_ad(n, 0.002, 0.092) * 0.66
    wood = (
        0.40 * np.sin(2 * math.pi * 295 * t) * env_ad(n, 0.0018, 0.052)
        + 0.28 * np.sin(2 * math.pi * 518 * t) * env_ad(n, 0.0010, 0.034)
        + 0.16 * np.sin(2 * math.pi * 912 * t) * env_ad(n, 0.0007, 0.018)
    )
    peg = np.zeros(n)
    d = int(0.052 * SR)
    m = n - d
    tp = np.arange(m) / SR
    peg[d:] = (
        0.40 * np.sin(2 * math.pi * 587.33 * tp) * env_ad(m, 0.0012, 0.088)
        + 0.24 * np.sin(2 * math.pi * 880.0 * tp) * env_ad(m, 0.0010, 0.056)
        + 0.12 * np.sin(2 * math.pi * 1760.0 * tp) * env_ad(m, 0.0008, 0.028)
    )
    thud_noise = bandpass_1pole(rng.normal(0, 1, n), 110, 920) * env_ad(n, 0.001, 0.026) * 0.34
    straw = bandpass_1pole(rng.normal(0, 1, n), 1800, 5600) * env_ad(n, 0.008, 0.038) * 0.12
    return _warm_saturate(_early_reflections(body + wood + peg + thud_noise + straw, [(11.0, 0.14), (21.5, 0.07)])) * 0.76


def synth_harvest(rng: np.random.Generator) -> np.ndarray:
    n = int(0.55 * SR)
    t = np.arange(n) / SR
    # Crisp wheat sickle stalk snip + golden chaff rustle + wicker basket pop + warm C5 marimba/celesta bloom
    snip = bandpass_1pole(rng.normal(0, 1, n), 2400, 8200) * env_ad(n, 0.0008, 0.017) * 0.44
    chaff = bandpass_1pole(rng.normal(0, 1, n), 1200, 4400) * env_ad(n, 0.006, 0.048) * 0.20
    pop_f = 265 + 290 * (1 - np.exp(-t * 48))
    pop = np.sin(2 * math.pi * np.cumsum(pop_f) / SR) * env_ad(n, 0.0018, 0.052) * 0.34
    d = int(0.026 * SR)
    bell = np.zeros(n)
    tb = np.arange(n - d) / SR
    f0 = 523.25
    bell[d:] = (
        0.52 * np.sin(2 * math.pi * f0 * tb) * env_ad(n - d, 0.0025, 0.17)
        + 0.28 * np.sin(2 * math.pi * (f0 * 1.5) * tb) * env_ad(n - d, 0.0020, 0.12)
        + 0.18 * np.sin(2 * math.pi * (f0 * 2.0) * tb) * env_ad(n - d, 0.0012, 0.085)
        + 0.08 * np.sin(2 * math.pi * (f0 * 3.0) * tb) * env_ad(n - d, 0.0008, 0.045)
    )
    return _warm_saturate(_early_reflections(snip + chaff + pop + bell, [(9.5, 0.15), (19.0, 0.08)])) * 0.78


def synth_water(rng: np.random.Generator) -> np.ndarray:
    n = int(0.65 * SR)
    # Lush Aguamenti watering-can stream (silky body + bright spray) + 5 Helmholtz rising bubble bloops
    wash_body = bandpass_1pole(rng.normal(0, 1, n), 480, 2400) * env_ad(n, 0.022, 0.20) * 0.30
    wash_sparkle = bandpass_1pole(rng.normal(0, 1, n), 2400, 6200) * env_ad(n, 0.015, 0.15) * 0.18
    drops = np.zeros(n)
    for delay_s, f_start, f_end, amp in [
        (0.018, 410, 960, 0.34),
        (0.072, 520, 1210, 0.32),
        (0.135, 650, 1480, 0.30),
        (0.205, 784, 1680, 0.26),
        (0.280, 920, 1890, 0.22),
    ]:
        i0 = int(delay_s * SR)
        m = min(int(0.13 * SR), n - i0)
        td = np.arange(m) / SR
        # Exponential upward Helmholtz bubble chirp
        f_inst = f_start * ((f_end / f_start) ** np.clip(td / 0.068, 0.0, 1.0))
        drops[i0 : i0 + m] += np.sin(2 * math.pi * np.cumsum(f_inst) / SR) * env_ad(m, 0.0018, 0.042) * amp
    return _warm_saturate(_early_reflections(wash_body + wash_sparkle + drops, [(12.0, 0.16), (25.0, 0.08)])) * 0.82


def synth_chess_clack(rng: np.random.Generator) -> np.ndarray:
    n = int(0.50 * SR)
    t = np.arange(n) / SR
    # Heavy carved marble chess piece / wax seal clack on stone board
    stone_modes = (
        0.58 * np.sin(2 * math.pi * 196 * t) * env_ad(n, 0.0008, 0.055)
        + 0.44 * np.sin(2 * math.pi * 468 * t) * env_ad(n, 0.0006, 0.032)
        + 0.32 * np.sin(2 * math.pi * 1190 * t) * env_ad(n, 0.0004, 0.016)
        + 0.22 * np.sin(2 * math.pi * 2640 * t) * env_ad(n, 0.0003, 0.008)
    )
    impact = bandpass_1pole(rng.normal(0, 1, n), 500, 5200) * env_ad(n, 0.0004, 0.009) * 0.48
    return (stone_modes + impact) * 0.80


def synth_crate_crack(rng: np.random.Generator) -> np.ndarray:
    n = int(0.60 * SR)
    out = np.zeros(n)
    # 3 staggered crisp pine-slat cracks + warm crystalline release
    for delay_s, fc, amp in [(0.0, 1450, 0.52), (0.038, 1920, 0.44), (0.082, 1180, 0.38)]:
        i0 = int(delay_s * SR)
        m = n - i0
        tm = np.arange(m) / SR
        burst = bandpass_1pole(rng.normal(0, 1, m), fc * 0.45, fc * 2.1) * env_ad(m, 0.0006, 0.022) * amp
        wood = np.sin(2 * math.pi * (fc * 0.28) * tm) * env_ad(m, 0.001, 0.04) * (amp * 0.65)
        out[i0:] += burst + wood
    t = np.arange(n) / SR
    sparkle = 0.22 * np.sin(2 * math.pi * 1046.5 * t) * env_ad(n, 0.015, 0.14)
    return (out + sparkle) * 0.78


def synth_match_pop(rng: np.random.Generator) -> np.ndarray:
    n = int(0.48 * SR)
    t = np.arange(n) / SR
    # Glossy Honeydukes fruit/candy pop tuned to C5 (523.25Hz)
    f_pop = 392.0 + 260.0 * (1.0 - np.exp(-t * 55.0))
    bubble = np.sin(2 * math.pi * np.cumsum(f_pop) / SR) * env_ad(n, 0.0015, 0.05) * 0.45
    chime = (
        0.50 * np.sin(2 * math.pi * 523.25 * t) * env_ad(n, 0.002, 0.13)
        + 0.28 * np.sin(2 * math.pi * 783.99 * t) * env_ad(n, 0.0015, 0.10)
        + 0.14 * np.sin(2 * math.pi * 1567.98 * t) * env_ad(n, 0.001, 0.07)
    )
    fizz = bandpass_1pole(rng.normal(0, 1, n), 3000, 8500) * env_ad(n, 0.001, 0.012) * 0.18
    return (bubble + chime + fizz) * 0.78


def synth_talisman_blast(rng: np.random.Generator) -> np.ndarray:
    n = int(0.95 * SR)
    # Phoenix fire whoosh + ascending golden E-major9 chime arpeggio
    whoosh = bandpass_1pole(rng.normal(0, 1, n), 380, 2900) * env_ad(n, 0.045, 0.26) * 0.42
    chimes = np.zeros(n)
    notes = [329.63, 415.30, 493.88, 659.25, 830.61, 987.77]
    for idx, freq in enumerate(notes):
        i0 = int(idx * 0.042 * SR)
        m = n - i0
        tm = np.arange(m) / SR
        chimes[i0:] += (
            0.34 * np.sin(2 * math.pi * freq * tm) * env_ad(m, 0.003, 0.26)
            + 0.18 * np.sin(2 * math.pi * freq * 2.0 * tm) * env_ad(m, 0.002, 0.16)
        )
    return (whoosh + chimes) * 0.72


def synth_build_complete(rng: np.random.Generator) -> np.ndarray:
    n = int(1.05 * SR)
    # Ribbon snip + warm celesta & brass cottage completion chord
    snip = bandpass_1pole(rng.normal(0, 1, n), 2400, 7800) * env_ad(n, 0.001, 0.016) * 0.32
    out = snip.copy()
    notes = [(0.02, 523.25), (0.08, 659.25), (0.14, 783.99), (0.20, 1046.50), (0.28, 1318.51)]
    for d_s, freq in notes:
        i0 = int(d_s * SR)
        m = n - i0
        tm = np.arange(m) / SR
        out[i0:] += (
            0.34 * np.sin(2 * math.pi * freq * tm) * env_ad(m, 0.004, 0.34)
            + 0.16 * np.sin(2 * math.pi * freq * 2.0 * tm) * env_ad(m, 0.002, 0.20)
            + 0.09 * np.sin(2 * math.pi * freq * 3.0 * tm) * env_ad(m, 0.002, 0.12)
        )
    return out * 0.72


def synth_fanfare_win(_rng: np.random.Generator) -> np.ndarray:
    n = int(1.45 * SR)
    out = np.zeros(n)
    # Harp glissando + warm French horn & celesta major triad bloom
    gliss = [440.0, 493.88, 554.37, 659.25, 739.99, 880.0, 987.77, 1108.73, 1318.51]
    for idx, freq in enumerate(gliss):
        i0 = int(idx * 0.045 * SR)
        m = n - i0
        tm = np.arange(m) / SR
        out[i0:] += (
            0.24 * np.sin(2 * math.pi * freq * tm) * env_ad(m, 0.003, 0.32)
            + 0.11 * np.sin(2 * math.pi * freq * 2.0 * tm) * env_ad(m, 0.002, 0.18)
        )
    # Warm chord at 0.42s (A4, E5, A5, C#6, E6)
    i_ch = int(0.42 * SR)
    mc = n - i_ch
    tc = np.arange(mc) / SR
    for freq, amp in [(440.0, 0.24), (659.25, 0.22), (880.0, 0.26), (1108.73, 0.22), (1318.51, 0.24)]:
        out[i_ch:] += (
            amp * np.sin(2 * math.pi * freq * tc) * env_ad(mc, 0.018, 0.52)
            + (amp * 0.35) * np.sin(2 * math.pi * freq * 2.0 * tc) * env_ad(mc, 0.01, 0.30)
        )
    return out * 0.68


def synth_powerup_blast(rng: np.random.Generator) -> np.ndarray:
    n = int(0.62 * SR)
    t = np.arange(n) / SR
    # Punchy sub-bass thump (124Hz -> 36Hz) + crisp burst crackle + golden harmonic bloom
    f_sub = 36.0 + 88.0 * np.exp(-t * 24.0)
    sub = np.sin(2 * math.pi * np.cumsum(f_sub) / SR) * env_ad(n, 0.002, 0.14) * 0.68
    crackle = bandpass_1pole(rng.normal(0, 1, n), 240, 4200) * env_ad(n, 0.001, 0.09) * 0.42
    bloom = np.zeros(n)
    i0 = int(0.025 * SR)
    m = n - i0
    tb = np.arange(m) / SR
    bloom[i0:] = (
        0.34 * np.sin(2 * math.pi * 523.25 * tb) * env_ad(m, 0.004, 0.22)
        + 0.24 * np.sin(2 * math.pi * 783.99 * tb) * env_ad(m, 0.003, 0.18)
        + 0.18 * np.sin(2 * math.pi * 1046.50 * tb) * env_ad(m, 0.002, 0.14)
    )
    return (sub + crackle + bloom) * 0.78


def synth_wand_spell(rng: np.random.Generator) -> np.ndarray:
    n = int(0.52 * SR)
    # Silky wand swish + crystalline E-major celesta shimmer
    whoosh = bandpass_1pole(rng.normal(0, 1, n), 850, 5200) * env_ad(n, 0.03, 0.14) * 0.30
    shimmer = np.zeros(n)
    for idx, freq in enumerate([659.25, 783.99, 987.77, 1318.51]):
        i0 = int(idx * 0.036 * SR)
        m = n - i0
        tm = np.arange(m) / SR
        shimmer[i0:] += (
            0.36 * np.sin(2 * math.pi * freq * tm) * env_ad(m, 0.003, 0.18)
            + 0.16 * np.sin(2 * math.pi * freq * 2.0 * tm) * env_ad(m, 0.002, 0.11)
        )
    return (whoosh + shimmer) * 0.74


def synth_coin_chime(rng: np.random.Generator) -> np.ndarray:
    """Weighted silver Sickle coin clinks (genuine metallic partials) + soft leather pouch settle."""
    n = int(0.58 * SR)
    out = np.zeros(n)
    t = np.arange(n) / SR
    out += np.sin(2 * math.pi * 178.0 * t) * env_ad(n, 0.002, 0.048) * 0.24
    out += bandpass_1pole(rng.normal(0, 1, n), 550, 2400) * env_ad(n, 0.001, 0.024) * 0.16
    for delay_s, base_f, amp in [(0.010, 2460.0, 0.42), (0.064, 3690.0, 0.36), (0.124, 5180.0, 0.30)]:
        i0 = int(delay_s * SR)
        m = n - i0
        tm = np.arange(m) / SR
        out[i0:] += (
            0.54 * np.sin(2 * math.pi * base_f * tm) * env_ad(m, 0.0006, 0.125)
            + 0.28 * np.sin(2 * math.pi * (base_f * 1.49) * tm) * env_ad(m, 0.0005, 0.078)
            + 0.14 * np.sin(2 * math.pi * (base_f * 2.34) * tm) * env_ad(m, 0.0004, 0.042)
        ) * amp
    return _warm_saturate(_early_reflections(out, [(9.0, 0.14), (18.5, 0.07)])) * 0.80


def synth_hearth_crackle(rng: np.random.Generator) -> np.ndarray:
    """Warm cozy cottage stone-hearth fire rumble + 7 crisp oak-ember pops."""
    n = int(0.85 * SR)
    bed = bandpass_1pole(rng.normal(0, 1, n), 110, 560) * env_ad(n, 0.07, 0.56) * 0.26
    out = bed.copy()
    for delay_s, fc, amp in [
        (0.04, 1850, 0.44),
        (0.13, 2740, 0.34),
        (0.24, 1380, 0.42),
        (0.35, 3260, 0.32),
        (0.47, 2140, 0.36),
        (0.59, 1620, 0.30),
        (0.71, 2890, 0.24),
    ]:
        i0 = int(delay_s * SR)
        m = min(int(0.045 * SR), n - i0)
        tm = np.arange(m) / SR
        snap = bandpass_1pole(rng.normal(0, 1, m), fc * 0.62, fc * 1.65) * env_ad(m, 0.0004, 0.0085) * amp
        wood_pop = np.sin(2 * math.pi * (fc * 0.35) * tm) * env_ad(m, 0.0004, 0.007) * (amp * 0.32)
        out[i0 : i0 + m] += snap + wood_pop
    return _warm_saturate(_early_reflections(out, [(13.0, 0.16), (26.0, 0.08)])) * 0.78


def _synth_formant_syllable(f0_start: float, f0_end: float, dur_s: float, f1: float, f2: float) -> np.ndarray:
    m = int(dur_s * SR)
    tm = np.arange(m) / SR
    f0 = f0_start + (f0_end - f0_start) * np.clip(tm / max(0.01, dur_s), 0.0, 1.0)
    ph = 2 * math.pi * np.cumsum(f0) / SR
    # Harmonic buzz shaped by two gentle vocal formants (no harsh aliasing)
    sig = np.zeros(m)
    for k in range(1, 10):
        fq = f0 * k
        w1 = np.exp(-0.5 * ((fq - f1) / (f1 * 0.28)) ** 2)
        w2 = np.exp(-0.5 * ((fq - f2) / (f2 * 0.24)) ** 2) * 0.65
        amp = (w1 + w2) / (k ** 0.7)
        sig += amp * np.sin(k * ph)
    fade = min(int(0.018 * SR), m // 4)
    env = env_ad(m, 0.018, dur_s * 0.55)
    if fade > 0:
        env[-fade:] *= np.linspace(1.0, 0.0, fade)
    return sig * env


def synth_villager_hello_warm(_rng: np.random.Generator) -> np.ndarray:
    """Friendly non-verbal 3-syllable rising greeting hum (Molly/Hermione/Luna/Ginny)."""
    n = int(0.68 * SR)
    out = np.zeros(n)
    syllables = [
        (0.0, 392.0, 415.0, 0.14, 520.0, 1450.0, 0.36),
        (0.13, 493.88, 523.25, 0.14, 580.0, 1650.0, 0.40),
        (0.27, 587.33, 622.25, 0.34, 480.0, 1820.0, 0.44),
    ]
    for d_s, f_a, f_b, dur_s, fm1, fm2, amp in syllables:
        i0 = int(d_s * SR)
        seg = _synth_formant_syllable(f_a, f_b, dur_s, fm1, fm2) * amp
        end = min(n, i0 + len(seg))
        out[i0:end] += seg[: end - i0]
    return out * 0.80


def synth_villager_hello_jolly(_rng: np.random.Generator) -> np.ndarray:
    """Warm jovial baritone 3-syllable greeting chuckle (Arthur/Hagrid/Ron)."""
    n = int(0.74 * SR)
    out = np.zeros(n)
    syllables = [
        (0.0, 220.0, 238.0, 0.16, 420.0, 980.0, 0.40),
        (0.15, 293.66, 277.18, 0.16, 480.0, 1120.0, 0.38),
        (0.31, 329.63, 349.23, 0.36, 460.0, 1240.0, 0.44),
    ]
    for d_s, f_a, f_b, dur_s, fm1, fm2, amp in syllables:
        i0 = int(d_s * SR)
        seg = _synth_formant_syllable(f_a, f_b, dur_s, fm1, fm2) * amp
        end = min(n, i0 + len(seg))
        out[i0:end] += seg[: end - i0]
    return out * 0.80


def synth_orchard_birds(rng: np.random.Generator) -> np.ndarray:
    """Realistic FM-modulated countryside birdsong (two gentle sunlit robin trills)."""
    n = int(0.90 * SR)
    out = np.zeros(n)
    chirps = [
        (0.03, 0.14, 2450.0, 3420.0, 26.0, 140.0, 0.34),
        (0.20, 0.12, 2980.0, 2320.0, 32.0, 110.0, 0.28),
        (0.42, 0.18, 2620.0, 3780.0, 22.0, 190.0, 0.36),
        (0.64, 0.16, 3320.0, 2740.0, 28.0, 125.0, 0.26),
    ]
    for d_s, dur_s, f_a, f_b, vib_hz, vib_depth, amp in chirps:
        i0 = int(d_s * SR)
        m = min(int(dur_s * SR), n - i0)
        if m <= 16:
            continue
        tm = np.arange(m) / SR
        base_f = f_a + (f_b - f_a) * np.sin(math.pi * tm / dur_s)
        f_inst = base_f + vib_depth * np.sin(2 * math.pi * vib_hz * tm)
        ph = 2 * math.pi * np.cumsum(f_inst) / SR
        env = np.sin(math.pi * np.clip(tm / dur_s, 0.0, 1.0)) ** 1.4
        out[i0 : i0 + m] += (0.82 * np.sin(ph) + 0.18 * np.sin(2.0 * ph)) * env * amp
    breeze = bandpass_1pole(rng.normal(0, 1, n), 420, 1900) * env_ad(n, 0.08, 0.55) * 0.04
    return (out + breeze) * 0.72


def synth_festive_chimes(rng: np.random.Generator) -> np.ndarray:
    """Inharmonic brass & crystal wind-chimes cluster (physical bar modes 1 : 2.756 : 5.404)."""
    n = int(0.95 * SR)
    out = np.zeros(n)
    bars = [
        (0.00, 1046.50, 0.28),
        (0.09, 1318.51, 0.25),
        (0.19, 1567.98, 0.24),
        (0.32, 1975.53, 0.20),
        (0.46, 2093.00, 0.18),
    ]
    for d_s, f0, amp in bars:
        i0 = int(d_s * SR)
        m = n - i0
        tm = np.arange(m) / SR
        sig = (
            0.64 * np.sin(2 * math.pi * f0 * tm) * env_ad(m, 0.002, 0.36)
            + 0.26 * np.sin(2 * math.pi * (f0 * 2.756) * tm) * env_ad(m, 0.001, 0.18)
            + 0.10 * np.sin(2 * math.pi * (f0 * 5.404) * tm) * env_ad(m, 0.0008, 0.09)
        )
        out[i0:] += sig * amp
    shimmer = bandpass_1pole(rng.normal(0, 1, n), 3800, 9200) * env_ad(n, 0.02, 0.22) * 0.05
    return (out + shimmer) * 0.72


def synth_step_grass(rng: np.random.Generator) -> np.ndarray:
    """Soft crisp meadow grass-blade rustle footstep."""
    n = int(0.28 * SR)
    t = np.arange(n) / SR
    rustle = bandpass_1pole(rng.normal(0, 1, n), 1100, 5400) * env_ad(n, 0.014, 0.055) * 0.48
    soil = np.sin(2 * math.pi * 115.0 * t) * env_ad(n, 0.004, 0.028) * 0.26
    return (rustle + soil) * 0.70


def synth_step_stone(rng: np.random.Generator) -> np.ndarray:
    """Warm cobblestone heel-tap modal foley."""
    n = int(0.26 * SR)
    t = np.arange(n) / SR
    tap = (
        0.52 * np.sin(2 * math.pi * 245.0 * t) * env_ad(n, 0.001, 0.028)
        + 0.34 * np.sin(2 * math.pi * 620.0 * t) * env_ad(n, 0.0008, 0.016)
        + 0.20 * np.sin(2 * math.pi * 1580.0 * t) * env_ad(n, 0.0005, 0.009)
    )
    grit = bandpass_1pole(rng.normal(0, 1, n), 750, 4200) * env_ad(n, 0.0006, 0.012) * 0.42
    return (tap + grit) * 0.74


def synth_step_wood(rng: np.random.Generator) -> np.ndarray:
    """Hollow wooden bridge/pier plank step resonance."""
    n = int(0.30 * SR)
    t = np.arange(n) / SR
    plank = (
        0.62 * np.sin(2 * math.pi * 142.0 * t) * env_ad(n, 0.002, 0.058)
        + 0.38 * np.sin(2 * math.pi * 318.0 * t) * env_ad(n, 0.0015, 0.036)
        + 0.20 * np.sin(2 * math.pi * 740.0 * t) * env_ad(n, 0.001, 0.018)
    )
    knock = bandpass_1pole(rng.normal(0, 1, n), 240, 1650) * env_ad(n, 0.001, 0.018) * 0.32
    return (plank + knock) * 0.76


def synth_pet_chirp(rng: np.random.Generator) -> np.ndarray:
    """Warm affectionate magical creature double-trill."""
    n = int(0.55 * SR)
    out = np.zeros(n)
    for d_s, dur_s, f_a, f_b, amp in [
        (0.01, 0.14, 680.0, 1180.0, 0.44),
        (0.17, 0.22, 880.0, 1560.0, 0.48),
    ]:
        i0 = int(d_s * SR)
        m = min(int(dur_s * SR), n - i0)
        tm = np.arange(m) / SR
        f_inst = f_a + (f_b - f_a) * (1.0 - np.exp(-tm * 12.0)) + 42.0 * np.sin(2 * math.pi * 24.0 * tm)
        ph = 2 * math.pi * np.cumsum(f_inst) / SR
        env = env_ad(m, 0.008, dur_s * 0.55)
        out[i0 : i0 + m] += (0.76 * np.sin(ph) + 0.24 * np.sin(2.0 * ph)) * env * amp
    puff = bandpass_1pole(rng.normal(0, 1, n), 1400, 4800) * env_ad(n, 0.01, 0.09) * 0.08
    return (out + puff) * 0.78


def _tail_fade(sig: np.ndarray, fade_ms: float = 12.0) -> np.ndarray:
    """Smooth zero-click fade-out on cue tail."""
    k = min(int(round(fade_ms * 0.001 * SR)), len(sig) // 3)
    if k > 1:
        sig = sig.copy()
        sig[-k:] *= np.linspace(1.0, 0.0, k)
    return sig


def synth_gem_place(rng: np.random.Generator) -> np.ndarray:
    """Crisp carved stone/crystal set thock for Khảm Ngọc (Block Blast)."""
    n = int(0.36 * SR)
    t = np.arange(n) / SR
    # Dense carved stone/slate seat impact (downward micro-pitch lock)
    f_body = 148.0 + 132.0 * np.exp(-t * 42.0)
    body = np.sin(2 * math.pi * np.cumsum(f_body) / SR) * env_ad(n, 0.0008, 0.042) * 0.54
    # Carved obsidian / quartz modal knock + crisp crystal facet kiss
    modes = (
        0.44 * np.sin(2 * math.pi * 312.0 * t) * env_ad(n, 0.0007, 0.032)
        + 0.34 * np.sin(2 * math.pi * 742.0 * t) * env_ad(n, 0.0005, 0.020)
        + 0.24 * np.sin(2 * math.pi * 1680.0 * t) * env_ad(n, 0.0004, 0.014)
        + 0.16 * np.sin(2 * math.pi * 3240.0 * t) * env_ad(n, 0.0004, 0.018)
        + 0.09 * np.sin(2 * math.pi * 4980.0 * t) * env_ad(n, 0.0003, 0.012)
    )
    click = bandpass_1pole(rng.normal(0, 1, n), 1300, 5600) * env_ad(n, 0.0004, 0.0065) * 0.44
    sig = _warm_saturate(_early_reflections(body + modes + click, [(6.5, 0.14), (13.0, 0.07)]))
    return _tail_fade(sig * 0.78)


def synth_gem_shatter(rng: np.random.Generator) -> np.ndarray:
    """Crystalline glass chime + multi-facet burst for Khảm Ngọc line clears."""
    n = int(0.78 * SR)
    t = np.arange(n) / SR
    out = np.zeros(n)
    # Tactile fracture punch (warm low thump + crisp glass snap)
    f_sub = 66.0 + 118.0 * np.exp(-t * 32.0)
    out += np.sin(2 * math.pi * np.cumsum(f_sub) / SR) * env_ad(n, 0.0012, 0.068) * 0.42
    out += bandpass_1pole(rng.normal(0, 1, n), 2400, 8800) * env_ad(n, 0.0005, 0.016) * 0.44
    # 7 staggered vitreous crystal shards (inharmonic glass bar partials 1 : 2.32 : 3.85)
    shards = [
        (0.004, 1567.98, 0.30, 0.18),
        (0.022, 2093.00, 0.28, 0.20),
        (0.046, 2637.02, 0.25, 0.22),
        (0.074, 3135.96, 0.22, 0.19),
        (0.108, 1975.53, 0.20, 0.21),
        (0.145, 3520.00, 0.17, 0.16),
        (0.188, 4186.01, 0.14, 0.14),
    ]
    for d_s, f0, amp, dec_s in shards:
        i0 = int(d_s * SR)
        m = n - i0
        tm = np.arange(m) / SR
        shard = (
            0.62 * np.sin(2 * math.pi * f0 * tm) * env_ad(m, 0.0006, dec_s)
            + 0.26 * np.sin(2 * math.pi * min(SR * 0.42, f0 * 2.32) * tm) * env_ad(m, 0.0005, dec_s * 0.52)
            + 0.12 * np.sin(2 * math.pi * min(SR * 0.44, f0 * 3.85) * tm) * env_ad(m, 0.0004, dec_s * 0.28)
        )
        out[i0:] += shard * amp
    # Sparkling micro-grain scatter tail
    scatter = bandpass_1pole(rng.normal(0, 1, n), 3400, 9200) * env_ad(n, 0.018, 0.14) * 0.14
    sig = _warm_saturate(_early_reflections(out + scatter, [(10.5, 0.16), (22.0, 0.09)]), drive=1.12)
    return _tail_fade(sig * 0.74, 18.0)


def synth_fruit_drop(rng: np.random.Generator) -> np.ndarray:
    """Soft hollow oak-barrel plop for Hợp Quả (Suika)."""
    n = int(0.38 * SR)
    t = np.arange(n) / SR
    # Warm damped oak-barrel Helmholtz cavity drop (220Hz -> 114Hz)
    f_plop = 114.0 + 108.0 * np.exp(-t * 28.0)
    plop = np.sin(2 * math.pi * np.cumsum(f_plop) / SR) * env_ad(n, 0.0022, 0.072) * 0.62
    # Hollow oak stave modes (warm wood cavity)
    oak = (
        0.34 * np.sin(2 * math.pi * 278.0 * t) * env_ad(n, 0.0018, 0.044)
        + 0.20 * np.sin(2 * math.pi * 512.0 * t) * env_ad(n, 0.0012, 0.025)
        + 0.10 * np.sin(2 * math.pi * 890.0 * t) * env_ad(n, 0.0008, 0.014)
    )
    # Soft fleshy thump + dry oak rim touch
    knock = bandpass_1pole(rng.normal(0, 1, n), 320, 1850) * env_ad(n, 0.0012, 0.016) * 0.28
    sig = _warm_saturate(_early_reflections(plop + oak + knock, [(8.8, 0.15), (17.6, 0.08)]))
    return _tail_fade(sig * 0.78)


def synth_fruit_merge_juicy(rng: np.random.Generator) -> np.ndarray:
    """Warm juicy pop + rising harmonic rosewood marimba ping (tuned to C5 = 523.25Hz) for Hợp Quả."""
    n = int(0.62 * SR)
    t = np.arange(n) / SR
    # 1. Succulent upward bubble/fruit suction pop (235Hz -> 645Hz)
    f_pop = 235.0 + 410.0 * (1.0 - np.exp(-t * 48.0))
    pop = np.sin(2 * math.pi * np.cumsum(f_pop) / SR) * env_ad(n, 0.0016, 0.048) * 0.44
    # 2. Fresh orchard juice splash + 2 bright droplet micro-blips
    splash = bandpass_1pole(rng.normal(0, 1, n), 2100, 6800) * env_ad(n, 0.002, 0.024) * 0.22
    droplets = np.zeros(n)
    for d_s, f_a, f_b, amp in [(0.016, 760.0, 1380.0, 0.16), (0.044, 980.0, 1680.0, 0.13)]:
        i0 = int(d_s * SR)
        m = min(int(0.075 * SR), n - i0)
        td = np.arange(m) / SR
        fi = f_a * ((f_b / f_a) ** np.clip(td / 0.042, 0.0, 1.0))
        droplets[i0 : i0 + m] += np.sin(2 * math.pi * np.cumsum(fi) / SR) * env_ad(m, 0.0012, 0.026) * amp
    # 3. Rising warm rosewood marimba ping tuned cleanly to C5 (523.25Hz) + G5 fifth + C6 wood overtone
    d_m = int(0.020 * SR)
    marimba = np.zeros(n)
    tm = np.arange(n - d_m) / SR
    f0 = 523.25
    marimba[d_m:] = (
        0.56 * np.sin(2 * math.pi * f0 * tm) * env_ad(n - d_m, 0.0022, 0.19)
        + 0.28 * np.sin(2 * math.pi * (f0 * 1.5) * tm) * env_ad(n - d_m, 0.0020, 0.13)
        + 0.16 * np.sin(2 * math.pi * (f0 * 2.0) * tm) * env_ad(n - d_m, 0.0014, 0.085)
        + 0.08 * np.sin(2 * math.pi * (f0 * 3.98) * tm) * env_ad(n - d_m, 0.0008, 0.032)
    )
    sig = _warm_saturate(_early_reflections(pop + splash + droplets + marimba, [(9.5, 0.14), (19.5, 0.07)]))
    return _tail_fade(sig * 0.78, 16.0)


def synth_plant_pop(rng: np.random.Generator) -> np.ndarray:
    """Organic garden leaf/root pop for Vườn Thủ (PvZ)."""
    n = int(0.42 * SR)
    t = np.arange(n) / SR
    # Warm garden loam tuck thump (142Hz -> 72Hz)
    f_soil = 72.0 + 70.0 * np.exp(-t * 26.0)
    soil = np.sin(2 * math.pi * np.cumsum(f_soil) / SR) * env_ad(n, 0.0025, 0.068) * 0.48
    # Buoyant organic root/stem pop rising at +18ms (210Hz -> 520Hz)
    pop = np.zeros(n)
    i_pop = int(0.018 * SR)
    mp = n - i_pop
    tp = np.arange(mp) / SR
    f_stem = 210.0 + 310.0 * (1.0 - np.exp(-tp * 44.0))
    pop[i_pop:] = (
        0.46 * np.sin(2 * math.pi * np.cumsum(f_stem) / SR) * env_ad(mp, 0.0018, 0.062)
        + 0.18 * np.sin(2 * math.pi * 659.25 * tp) * env_ad(mp, 0.0025, 0.075)
    )
    # Fresh foliage leaf-unfurl rustle (two-stage soft green flutter)
    leaf1 = bandpass_1pole(rng.normal(0, 1, n), 1500, 5600) * env_ad(n, 0.006, 0.034) * 0.30
    leaf2 = np.zeros(n)
    i_l2 = int(0.055 * SR)
    m2 = n - i_l2
    leaf2[i_l2:] = bandpass_1pole(rng.normal(0, 1, m2), 2100, 6400) * env_ad(m2, 0.008, 0.048) * 0.22
    sig = _warm_saturate(_early_reflections(soil + pop + leaf1 + leaf2, [(8.0, 0.12), (16.5, 0.06)]))
    return _tail_fade(sig * 0.78)


def synth_pea_shoot(rng: np.random.Generator) -> np.ndarray:
    """Tight woody blowdart thwip for Vườn Thủ (PvZ) peashooters."""
    n = int(0.30 * SR)
    t = np.arange(n) / SR
    # Tight hollow bamboo/reed tube pop (540Hz -> 215Hz crisp pneumatic snap)
    f_tube = 215.0 + 325.0 * np.exp(-t * 58.0)
    tube = np.sin(2 * math.pi * np.cumsum(f_tube) / SR) * env_ad(n, 0.0010, 0.032) * 0.58
    # Woody bore second resonance
    wood = 0.24 * np.sin(2 * math.pi * 680.0 * t) * env_ad(n, 0.0008, 0.018)
    # Compressed-air blowdart puff + crisp reed lip release
    puff = bandpass_1pole(rng.normal(0, 1, n), 950, 3900) * env_ad(n, 0.0009, 0.019) * 0.42
    snap = bandpass_1pole(rng.normal(0, 1, n), 2200, 5800) * env_ad(n, 0.0004, 0.006) * 0.24
    sig = _warm_saturate(_early_reflections(tube + wood + puff + snap, [(5.5, 0.10), (11.5, 0.05)]))
    return _tail_fade(sig * 0.80)


def synth_zombie_bonk(rng: np.random.Generator) -> np.ndarray:
    """Hollow timber/pot bonk for Vườn Thủ (PvZ) hits."""
    n = int(0.38 * SR)
    t = np.arange(n) / SR
    # Hollow clay-pot / oak-bucket pitch dip (335Hz -> 212Hz)
    f_bonk = 212.0 + 123.0 * np.exp(-t * 36.0)
    cavity = np.sin(2 * math.pi * np.cumsum(f_bonk) / SR) * env_ad(n, 0.0009, 0.056) * 0.60
    # Hollow timber & ceramic modal overtones
    modes = (
        0.38 * np.sin(2 * math.pi * 488.0 * t) * env_ad(n, 0.0008, 0.034)
        + 0.24 * np.sin(2 * math.pi * 816.0 * t) * env_ad(n, 0.0006, 0.020)
        + 0.14 * np.sin(2 * math.pi * 1360.0 * t) * env_ad(n, 0.0005, 0.011)
    )
    # Blunt percussive impact thwack
    thwack = bandpass_1pole(rng.normal(0, 1, n), 380, 2350) * env_ad(n, 0.0006, 0.012) * 0.40
    sig = _warm_saturate(_early_reflections(cavity + modes + thwack, [(7.2, 0.14), (15.0, 0.07)]))
    return _tail_fade(sig * 0.80)


def synth_arcade_win_chime(_rng: np.random.Generator) -> np.ndarray:
    """Warm brass + celesta 3-note triumph for Bonus Arcade stage victory."""
    n = int(1.18 * SR)
    out = np.zeros(n)
    # 3-note heroic rising cadence: G4/C5 -> E5 -> G5+C6 full warm bloom
    notes = [
        (0.00, 392.00, 0.24, 0.32),  # G4 brass pickup
        (0.14, 523.25, 0.28, 0.36),  # C5 confident step
        (0.28, 659.25, 0.62, 0.42),  # E5 triumphant peak
    ]
    for d_s, freq, dec_s, amp in notes:
        i0 = int(d_s * SR)
        m = n - i0
        tm = np.arange(m) / SR
        # Warm French horn / mellow brass voice (soft swell, warm 1..4 harmonics)
        brass_env = env_ad(m, 0.016, dec_s)
        brass = (
            0.58 * np.sin(2 * math.pi * freq * tm)
            + 0.28 * np.sin(2 * math.pi * (freq * 2.0) * tm)
            + 0.11 * np.sin(2 * math.pi * (freq * 3.0) * tm)
            + 0.04 * np.sin(2 * math.pi * (freq * 4.0) * tm)
        ) * brass_env
        # Sparkling felt-hammer celesta octave chime
        cel_f = freq * 2.0
        cel = (
            0.48 * np.sin(2 * math.pi * cel_f * tm) * env_ad(m, 0.0025, dec_s * 0.92)
            + 0.20 * np.sin(2 * math.pi * (cel_f * 2.0) * tm) * env_ad(m, 0.0018, dec_s * 0.55)
            + 0.08 * np.sin(2 * math.pi * (cel_f * 3.01) * tm) * env_ad(m, 0.0012, dec_s * 0.32)
        )
        out[i0:] += (brass * 0.62 + cel * 0.48) * amp

    # Warm final major triad resonance bloom at 0.30s (C5 + G5 + C6)
    i_ch = int(0.30 * SR)
    mc = n - i_ch
    tc = np.arange(mc) / SR
    for freq, amp in [(523.25, 0.22), (783.99, 0.24), (1046.50, 0.26)]:
        out[i_ch:] += (
            amp * np.sin(2 * math.pi * freq * tc) * env_ad(mc, 0.018, 0.48)
            + (amp * 0.30) * np.sin(2 * math.pi * (freq * 2.0) * tc) * env_ad(mc, 0.010, 0.28)
        )

    sig = _warm_saturate(_early_reflections(out, [(12.0, 0.16), (25.5, 0.09)]), drive=1.10)
    return _tail_fade(sig * 0.72, 24.0)


def main() -> None:
    rng = np.random.default_rng(7772026)
    # Fixed offsets matching SFX_ATLAS_CUES in src/engine/audio.ts and public/minigames/hs-foley.js
    cues = [
        ("click", 0.0, synth_click(rng)),
        ("place", 0.6, synth_place(rng)),
        ("harvest", 1.4, synth_harvest(rng)),
        ("water", 2.2, synth_water(rng)),
        ("chess_clack", 3.1, synth_chess_clack(rng)),
        ("crate_crack", 3.9, synth_crate_crack(rng)),
        ("match_pop", 4.8, synth_match_pop(rng)),
        ("talisman_blast", 5.6, synth_talisman_blast(rng)),
        ("build_complete", 6.8, synth_build_complete(rng)),
        ("fanfare_win", 8.1, synth_fanfare_win(rng)),
        ("powerup_blast", 9.9, synth_powerup_blast(rng)),
        ("wand_spell", 10.8, synth_wand_spell(rng)),
        ("coin_chime", 11.6, synth_coin_chime(rng)),
        ("hearth_crackle", 12.4, synth_hearth_crackle(rng)),
        ("villager_hello_warm", 13.5, synth_villager_hello_warm(rng)),
        ("villager_hello_jolly", 14.4, synth_villager_hello_jolly(rng)),
        ("orchard_birds", 15.4, synth_orchard_birds(rng)),
        ("festive_chimes", 16.45, synth_festive_chimes(rng)),
        ("step_grass", 17.55, synth_step_grass(rng)),
        ("step_stone", 17.95, synth_step_stone(rng)),
        ("step_wood", 18.35, synth_step_wood(rng)),
        ("pet_chirp", 18.8, synth_pet_chirp(rng)),
        # Bonus Arcade physical foley cues
        ("gem_place", 19.55, synth_gem_place(rng)),
        ("gem_shatter", 20.05, synth_gem_shatter(rng)),
        ("fruit_drop", 20.98, synth_fruit_drop(rng)),
        ("fruit_merge_juicy", 21.50, synth_fruit_merge_juicy(rng)),
        ("plant_pop", 22.28, synth_plant_pop(rng)),
        ("pea_shoot", 22.85, synth_pea_shoot(rng)),
        ("zombie_bonk", 23.30, synth_zombie_bonk(rng)),
        ("arcade_win_chime", 23.85, synth_arcade_win_chime(rng)),
    ]

    total_sec = 25.25
    total_samples = int(total_sec * SR)
    left = np.zeros(total_samples, dtype=np.float64)
    right = np.zeros(total_samples, dtype=np.float64)

    for name, offset_s, mono in cues:
        i0 = int(round(offset_s * SR))
        end = min(total_samples, i0 + len(mono))
        seg = mono[: end - i0]
        # Subtle 8ms Haas stereo warmth on reverb tail
        left[i0:end] += seg
        right[i0:end] += seg * 0.96
        delay = int(0.008 * SR)
        if i0 + delay < total_samples:
            r_end = min(total_samples, i0 + delay + len(seg))
            right[i0 + delay : r_end] += seg[: r_end - (i0 + delay)] * 0.14
        print(f"  cue {name:16s} @ {offset_s:4.2f}s  ({len(seg)/SR:.2f}s)")

    peak = max(1e-6, float(max(np.max(np.abs(left)), np.max(np.abs(right)))))
    scale = 0.88 / peak
    stereo = np.empty((total_samples, 2), dtype=np.int16)
    stereo[:, 0] = np.clip(left * scale * 32767.0, -32767, 32767).astype(np.int16)
    stereo[:, 1] = np.clip(right * scale * 32767.0, -32767, 32767).astype(np.int16)

    out_dir = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public", "audio")
    os.makedirs(out_dir, exist_ok=True)
    out_mp3 = os.path.join(out_dir, "sfx_atlas.mp3")

    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tmp:
        wav_path = tmp.name
    try:
        with wave.open(wav_path, "wb") as wf:
            wf.setnchannels(2)
            wf.setsampwidth(2)
            wf.setframerate(SR)
            wf.writeframes(stereo.tobytes())

        subprocess.run(
            [
                "ffmpeg",
                "-y",
                "-loglevel",
                "error",
                "-i",
                wav_path,
                "-codec:a",
                "libmp3lame",
                "-b:a",
                "128k",
                out_mp3,
            ],
            check=True,
        )
    finally:
        if os.path.exists(wav_path):
            os.remove(wav_path)

    size_kb = os.path.getsize(out_mp3) / 1024.0
    print(f"Generated {out_mp3} ({size_kb:.1f} KB)")
    assert size_kb < 450.0, f"sfx_atlas.mp3 size {size_kb:.1f} KB exceeds 450 KB budget!"


if __name__ == "__main__":
    main()
