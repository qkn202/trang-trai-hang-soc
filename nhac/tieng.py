#!/usr/bin/env python3
"""Tiếng động mộc của trại, dựng bằng mô hình vật lý đơn giản. Chạy: python3 nhac/tieng.py → assets/nhac/tieng.js"""
import base64, json, os, subprocess
import numpy as np
from nhac import B, SR, NHAP, RA, loc
R = np.random.default_rng(77); T = lambda d: np.arange(int(d * SR)) / SR; mem = lambda x, a=40, b=400: B._smooth_ends(x, a, b)
def dat(x, t, y, g=1): i = int(t * SR); m = min(len(y), len(x) - i); x[i:i + m] += y[:m] * g
def nat(f, d, q): t = T(d); return loc(len(t), f / q, f * q, int(R.integers(1e6))) * np.exp(-t / (d * 0.25))
def gat():
    """Lưỡi liềm lướt qua bó thân: tiếng xoẹt cong, thân gãy lách tách, lá cọ nhau."""
    t = T(0.34); x = np.zeros(len(t)); w = loc(len(t), 1800, 6800, int(R.integers(1e6))); x += w * np.exp(-((t - 0.07) / 0.045) ** 2) * 0.8 + loc(len(t), 500, 2200, int(R.integers(1e6))) * np.exp(-((t - 0.13) / 0.08) ** 2) * 0.5
    for _ in range(9): dat(x, 0.03 + R.uniform(0, 0.13), nat(R.uniform(900, 3600), 0.03, 1.35), R.uniform(0.3, 0.9))
    return x
def xoi():
    t = T(0.36); x = loc(len(t), 160, 900, int(R.integers(1e6))) * np.exp(-((t - 0.05) / 0.04) ** 2) + 0.6 * np.sin(2 * np.pi * 88 * t) * np.exp(-t / 0.05)
    for _ in range(16): dat(x, 0.05 + abs(R.normal(0, 0.09)), nat(R.uniform(500, 2400), 0.022, 1.5), R.uniform(0.12, 0.5))
    return x
def nuoc():
    t = T(0.75); x = loc(len(t), 900, 5200, int(R.integers(1e6))) * 0.3 * np.sin(np.pi * np.clip(t / 0.7, 0, 1)) ** 0.6
    for _ in range(46): d = R.uniform(0.02, 0.07); u = T(d); f = R.uniform(600, 2300); dat(x, R.uniform(0, 0.62), np.sin(2 * np.pi * (f * u + f * R.uniform(2, 7) * u * u)) * np.exp(-u / (d * 0.3)), R.uniform(0.08, 0.34))
    return x
def xu():
    t = T(0.62); x = np.zeros(len(t))
    for t0, f, g in ((0, 2900, 1), (0.055, 3420, 0.8), (0.13, 2650, 0.5)):
        for m, a, d in ((1, 1, 0.16), (1.51, 0.7, 0.12), (2.27, 0.5, 0.08), (2.93, 0.35, 0.05), (4.1, 0.2, 0.03)): u = T(0.45); dat(x, t0, np.sin(2 * np.pi * f * m * u) * np.exp(-u / d) * (1 - np.exp(-u / 0.0008)), a * g * 0.4)
    return x
def giong(f0, d, F, tho=0.05, rung=0):
    """Tiếng con vật: dây thanh răng cưa qua các hốc cộng hưởng. f0, F: hàm theo t/d."""
    t = T(d); u = t / d; f = f0(u) * (1 + rung * np.sin(2 * np.pi * 21 * t)); ph = np.cumsum(f) / SR; s = 2 * (ph % 1) - 1; s = s + tho * R.standard_normal(len(t)) * 3; N = len(s); o = np.zeros(N); khung = 1024; H = np.hanning(khung)
    for i in range(0, N - khung, khung // 4):
        q = F((i + khung / 2) / N); S = np.fft.rfft(s[i:i + khung] * H); fr = np.fft.rfftfreq(khung, 1 / SR); g = sum(a * np.exp(-0.5 * ((fr - c) / b) ** 2) for c, b, a in q) + 0.012; o[i:i + khung] += np.fft.irfft(S * g, khung) * H
    return o
def ga(k):
    x = np.zeros(int(0.8 * SR)); L = ((0, 0.09, 430), (0.17, 0.08, 460), (0.33, 0.34, 520)) if k else ((0, 0.08, 410), (0.2, 0.1, 440))
    for t0, d, f in L: y = giong(lambda u: f * (1 + 0.55 * np.sin(np.pi * np.clip(u * 1.2, 0, 1))), d + 0.05, lambda u: ((900 + 500 * np.sin(np.pi * u), 190, 1), (2300, 320, 0.45), (3500, 500, 0.15)), 0.08); y *= np.sin(np.pi * np.linspace(0, 1, len(y))) ** 0.5; dat(x, t0, y / np.abs(y).max())
    return x
def bo():
    d = 1.5; y = giong(lambda u: 118 + 46 * np.sin(np.pi * np.clip(u * 1.15, 0, 1)) - 14 * u, d, lambda u: ((300 + 380 * np.sin(np.pi * min(1, u * 1.1)), 90, 1), (820 + 420 * np.sin(np.pi * u), 170, 0.55), (2300, 400, 0.12)), 0.03, 0.006); return y * np.clip(np.linspace(0, 9, len(y)), 0, 1) * np.clip(np.linspace(5, 0, len(y)), 0, 1) ** 1.2
def go():
    t = T(0.3); return sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t / d) for f, a, d in ((182, 1, 0.055), (410, 0.7, 0.035), (735, 0.4, 0.02), (1260, 0.22, 0.012))) + loc(len(t), 700, 3200, 4) * np.exp(-t / 0.006) * 0.6
def giay():
    t = T(0.42); x = np.zeros(len(t))
    for _ in range(34): dat(x, abs(R.normal(0.14, 0.09)), nat(R.uniform(1800, 6800), R.uniform(0.008, 0.03), 1.5), R.uniform(0.1, 0.7))
    return x + loc(len(t), 1200, 5200, 8) * np.exp(-((t - 0.15) / 0.09) ** 2) * 0.35
def lua():
    t = T(1.1); x = loc(len(t), 90, 700, 5) * np.exp(-((t - 0.22) / 0.2) ** 2) * 1.0 + loc(len(t), 400, 2200, 6) * np.exp(-((t - 0.3) / 0.26) ** 2) * 0.35
    for _ in range(18): dat(x, 0.2 + abs(R.normal(0, 0.35)), nat(R.uniform(1100, 4200), 0.02, 1.4), R.uniform(0.2, 0.9))
    return x[:len(t)]
def nau():
    x = np.zeros(int(1.2 * SR))
    for _ in range(22): d = R.uniform(0.05, 0.13); u = T(d); f = R.uniform(170, 520); dat(x, R.uniform(0, 1.0), np.sin(2 * np.pi * (f * u + f * R.uniform(2, 5) * u * u)) * np.sin(np.pi * np.clip(u / d, 0, 1)) ** 0.7, R.uniform(0.3, 1))
    return x
def canh():
    x = np.zeros(int(0.95 * SR))
    for i in range(4): t = T(0.2); dat(x, i * 0.19, loc(len(t), 130, 900, 20 + i) * np.exp(-((t - 0.07) / 0.035) ** 2), 1 - i * 0.18)
    return x
def cat():
    """Cành táo rung: lá xào xạc."""
    t = T(0.6); x = np.zeros(len(t))
    for _ in range(80): dat(x, abs(R.normal(0.2, 0.13)), nat(R.uniform(2200, 7200), R.uniform(0.01, 0.035), 1.4), R.uniform(0.08, 0.45))
    return x
BO = [('gat0', gat(), .8), ('gat1', gat(), .8), ('gat2', gat(), .8), ('xoi0', xoi(), .8), ('xoi1', xoi(), .8), ('nuoc0', nuoc(), .7), ('nuoc1', nuoc(), .7), ('xu', xu(), .6), ('ga0', ga(0), .55), ('ga1', ga(1), .6), ('bo', bo(), .75), ('go', go(), .8), ('giay', giay(), .55), ('lua', lua(), .75), ('nau', nau(), .6), ('canh', canh(), .7), ('la', cat(), .6)]
noi, cho, t = [], {}, 0.05; noi.append(np.zeros(int(0.05 * SR)))
for k, x, g in BO: x = mem(x / np.abs(x).max() * g); cho[k] = [round(t, 4), round(len(x) / SR, 4)]; noi += [x, np.zeros(int(0.06 * SR))]; t += len(x) / SR + int(0.06 * SR) / SR
x = np.concatenate(noi); w, p = os.path.join(NHAP, 'tieng.wav'), os.path.join(NHAP, 'tieng.mp3'); B.write_wav_stereo(w, x, x); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', w, '-ac', '1', '-ar', '44100', '-c:a', 'libmp3lame', '-b:a', '80k', p], check=True)
# mp3 thêm một quãng lặng ở đầu: đo lại bằng đỉnh tương quan để chỗ cắt khớp
g = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout; y = np.frombuffer(g, np.float32); m = min(len(x), len(y)); tre = int(np.argmax(np.correlate(y[:SR // 4 * 3], x[:SR // 2], 'valid'))) / SR
d = open(p, 'rb').read(); open(os.path.join(RA, 'tieng.js'), 'w').write('// Tự sinh bởi nhac/tieng.py\nexport default { cho: ' + json.dumps(cho) + f', mp3: "{base64.b64encode(d).decode()}" }};\n'); print(f'{len(BO)} tiếng, {t:.1f} giây, {len(d) // 1024} KB, trễ {tre * 1000:.1f} ms')
