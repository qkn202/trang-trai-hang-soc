#!/usr/bin/env python3
"""Nhạc và tiếng thiên nhiên cho Hang Sóc vẽ tay.

Tám bản nhạc, bốn bài hát gốc: "Chủ đề Hang Sóc" (lấy từ tools/make-bgm.py, người chơi cũ nghe là nhận ra),
"Bếp bác Molly" (valse 3/4) "Điệu nhảy thần lùn" (6/8) và "Sân nhà ngày Tết" (4/4, thang năm nốt). Ba nền thiên nhiên: ban ngày, ban đêm, mưa.
Chạy: python3 nhac/nhac.py [tên ...]   → assets/nhac/<tên>.js (mp3 dạng chữ, vì trang riêng tư chặn tải tệp thường)
"""
import base64, importlib.util, math, os, subprocess, sys, wave
from concurrent.futures import ProcessPoolExecutor
import numpy as np

O = os.path.dirname(os.path.abspath(__file__)); RA = os.path.join(O, '..', 'assets', 'nhac'); NHAP = os.path.join(O, 'out')
_s = importlib.util.spec_from_file_location('mb', os.path.join(O, '..', '..', '..', 'make-bgm.py')); B = importlib.util.module_from_spec(_s); _s.loader.exec_module(B)
SR, n, hz, loc = B.SR, B.n, B.midi_to_hz, B._bandpass_noise

# ---------------------------------------------------------------- nhạc cụ thêm

def guitar(midi, dur):
    """Đàn dây nylon: gảy gần lỗ đàn, hài cao tắt nhanh, thùng gỗ ngân."""
    f = hz(midi); N = int((dur + 1.3) * SR); t = np.arange(N) / SR; o = np.zeros(N); d0 = 1.9 * (220 / f) ** 0.45
    for k in range(1, 13):
        fk = f * k * math.sqrt(1 + 0.00006 * k * k)
        if fk > SR * 0.4: break
        o += abs(math.sin(k * math.pi * 0.23)) / k ** 1.25 * np.sin(2 * np.pi * fk * t + k * 0.4) * (0.72 * np.exp(-t / (d0 / (1 + 0.42 * (k - 1)))) + 0.28 * np.exp(-t / (d0 * 2.2 / (1 + 0.6 * (k - 1)))))
    o *= 1 - np.exp(-t / 0.0022); tay = np.where(t > dur, np.exp(-(t - dur) / 0.16), 1.0)
    o = o * tay + 0.16 * np.sin(2 * np.pi * 104 * t) * np.exp(-t / 0.07) + 0.08 * np.sin(2 * np.pi * 212 * t) * np.exp(-t / 0.05) + loc(N, 900, 3400, int(midi * 13)) * np.exp(-t / 0.006) * 0.07
    return B._smooth_ends(o, 40, 700)

def piano(midi, dur):
    """Đàn piano đứng, búa bọc nỉ: hai dây lệch nhẹ, tiếng búa mềm."""
    f = hz(midi); N = int((dur + 1.5) * SR); t = np.arange(N) / SR; o = np.zeros(N); d0 = 2.6 * (262 / f) ** 0.5
    for s, lech in ((1, 1 - 0.00045), (1, 1 + 0.0005)):
        for k in range(1, 11):
            fk = f * lech * k * math.sqrt(1 + 0.0004 * k * k)
            if fk > SR * 0.4: break
            o += 0.5 / k ** 1.75 * np.sin(2 * np.pi * fk * t + k) * np.exp(-t / (d0 / (1 + 0.5 * (k - 1))))
    o *= 1 - np.exp(-t / 0.006); tay = np.where(t > dur, np.exp(-(t - dur) / 0.22), 1.0)
    return B._smooth_ends(o * tay + loc(N, 180, 900, int(midi * 7)) * np.exp(-t / 0.018) * 0.09, 60, 800)

def phong(midi, dur):
    """Phong cầm: ba lưỡi gà lệch nhau, bễ đẩy hơi."""
    f = hz(midi); N = int((dur + 0.16) * SR); t = np.arange(N) / SR; o = np.zeros(N)
    for lech in (2 ** (-9 / 1200), 1.0, 2 ** (10 / 1200)):
        for k in range(1, 15):
            if f * k > 6500: break
            o += (1 / k ** 1.05) * (1.25 if k % 2 else 0.8) / (1 + (f * k / 2300) ** 2) * np.sin(2 * np.pi * f * lech * k * t + k * 1.3)
    e = B.adsr(N, 0.05, 0.1, 0.86, 0.12); return B._smooth_ends(o / 3 * e * (1 + 0.05 * np.sin(2 * np.pi * 4.6 * t)) + loc(N, 700, 2600, 5) * e * 0.012, 120, 500)

def vi(midi, dur):
    """Vĩ cầm đồng quê: cộng hưởng thùng đàn, rung nhẹ, tiếng cựa vĩ."""
    f = hz(midi); N = int((dur + 0.2) * SR); t = np.arange(N) / SR; r = 1 + np.clip((t - 0.1) / 0.2, 0, 1) * 0.006 * np.sin(2 * np.pi * 5.8 * t); ph = 2 * np.pi * np.cumsum(f * r) / SR; o = np.zeros(N)
    for k in range(1, 18):
        fk = f * k
        if fk > 8000: break
        g = 0.35 + math.exp(-((fk - 460) / 170) ** 2) + 0.8 * math.exp(-((fk - 980) / 330) ** 2) + 0.55 * math.exp(-((fk - 2500) / 700) ** 2); o += g / k ** 1.08 * np.sin(k * ph + k * 0.7)
    e = B.adsr(N, 0.045, 0.12, 0.82, 0.12); return B._smooth_ends(o * 0.8 * e + loc(N, 1500, 4200, int(midi * 3)) * (np.exp(-t / 0.03) * 0.09 + 0.012) * e, 90, 420)

def clarinet(midi, dur):
    """Kèn gỗ: hài lẻ, hơi vào mềm."""
    f = hz(midi); N = int((dur + 0.2) * SR); t = np.arange(N) / SR; ph = 2 * np.pi * np.cumsum(f * (1 + np.clip((t - 0.2) / 0.3, 0, 1) * 0.003 * np.sin(2 * np.pi * 4.8 * t))) / SR; o = np.zeros(N)
    for k, a in ((1, 1), (2, 0.06), (3, 0.42), (4, 0.05), (5, 0.2), (6, 0.04), (7, 0.1), (9, 0.05)):
        if f * k < SR * 0.4: o += a * np.sin(k * ph)
    e = B.adsr(N, 0.05, 0.1, 0.85, 0.14); return B._smooth_ends(o * e * 0.8 + loc(N, f, min(4000, f * 4), int(midi * 29)) * np.exp(-t / 0.05) * 0.07, 120, 420)

def bung(midi, dur):
    """Dây đàn cung bấm bằng ngón tay."""
    f = hz(midi); N = int(0.62 * SR); t = np.arange(N) / SR; o = sum(1 / k ** 1.45 * np.sin(2 * np.pi * f * k * t + k) * np.exp(-t / (0.24 * (262 / f) ** 0.4 / (1 + 0.55 * (k - 1)))) for k in range(1, 9) if f * k < SR * 0.4)
    return B._smooth_ends(o * (1 - np.exp(-t / 0.002)) + loc(N, 300, 1500, int(midi * 19)) * np.exp(-t / 0.007) * 0.12, 40, 700)

def vo(midi, dur):
    """Vỗ tay lác đác của bốn người."""
    N = int(0.3 * SR); o = np.zeros(N); r = np.random.default_rng(int(midi))
    for _ in range(4):
        a = int(r.uniform(0, 0.022) * SR); m = N - a; t = np.arange(m) / SR; f = r.uniform(900, 1500); o[a:] += loc(m, f * 0.7, f * 1.9, int(r.integers(1e6))) * np.exp(-t / r.uniform(0.012, 0.03))
    return B._smooth_ends(o * 0.5, 20, 500)

def tranh(midi, dur):
    """Đàn tranh: dây kim loại gảy sát ngựa đàn, tiếng sáng, tay trái nhấn cho nốt rung lên một chút."""
    f = hz(midi); N = int((dur + 1.1) * SR); t = np.arange(N) / SR; o = np.zeros(N); d0 = 1.5 * (294 / f) ** 0.5
    ph = 2 * np.pi * np.cumsum(f * (1 + 0.006 * np.exp(-t / 0.03) + np.clip((t - 0.16) / 0.25, 0, 1) * 0.0055 * np.sin(2 * np.pi * 5.2 * t))) / SR
    for k in range(1, 17):
        if f * k > SR * 0.4: break
        o += abs(math.sin(k * math.pi * 0.13)) / k ** 0.95 * np.sin(k * ph * (1 + 0.00004 * k * k) + k * 0.5) * np.exp(-t / (d0 / (1 + 0.34 * (k - 1))))
    o *= 1 - np.exp(-t / 0.0012); tay = np.where(t > dur, np.exp(-(t - dur) / 0.3), 1.0)
    return B._smooth_ends(o * tay * 0.85 + loc(N, 1800, 5200, int(midi * 17)) * np.exp(-t / 0.004) * 0.06, 30, 700)

def mo(midi, dur):
    """Mõ gỗ nhỏ giữ nhịp."""
    N = int(0.22 * SR); t = np.arange(N) / SR; f = hz(midi)
    return B._smooth_ends((np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 2.42 * t)) * np.exp(-t / 0.035) + loc(N, 700, 2600, 77) * np.exp(-t / 0.005) * 0.2, 20, 500)

# ---------------------------------------------------------------- người phối cho nhịp 3/4, 4/4 và 6/8

HOP = {'G': 'G B D', 'C': 'C E G', 'D7': 'D F# A C', 'Em': 'E G B', 'Am': 'A C E', 'Am7': 'A C E G', 'Bm': 'B D F#', 'D': 'D F# A', 'A7': 'A C# E G', 'A': 'A C# E', 'F': 'F A C'}
pcs = lambda c: [n(x + '4') % 12 for x in HOP[c].split()]
VALSE = {
    'A': ('G G C G Em Am7 D7 D7 G G C G Am D7 G G'.split(), 'D5 1 G5 1 B5 1|B5 1 A5 .5 G5 .5 D5 1|E5 1 G5 1 C6 1|B5 2 D5 1|G5 1 B5 1 A5 .5 G5 .5|E5 1 A5 1 G5 1|F#5 2 E5 1|D5 2 - 1|D5 1 G5 1 B5 1|D6 1.5 B5 .5 G5 1|E5 1 G5 1 C6 1|B5 2 G5 1|C6 1 B5 .5 A5 .5 E5 1|F#5 1 A5 1 C6 .5 A5 .5|G5 3|- 3'),
    'B': ('C D7 Bm Em C D7 G G C D7 Bm Em Am D7 G G'.split(), 'E5 1 G5 1 C6 1|A5 2 F#5 1|D5 1 F#5 1 B5 1|G5 2 E5 1|C6 1 B5 .5 A5 .5 G5 1|A5 1 G5 .5 F#5 .5 A5 1|B5 3|- 1 D5 .5 E5 .5 F#5 1|E5 1 G5 1 C6 1|D6 1.5 C6 .5 A5 1|B5 1 F#5 1 D5 1|G5 2 B5 1|A5 1 C6 1 E6 1|D6 1 C6 .5 A5 .5 F#5 1|G5 3|- 3')}
NHAY = {
    'A': ('D D G A D D A7 D'.split(), 'A5 1 F#5 1 D5 1 F#5 1 E5 1 D5 1|F#5 1 A5 1 F#5 1 D5 2 E5 1|G5 1 B5 1 G5 1 D5 1 G5 1 B5 1|A5 1 G5 1 E5 1 C#5 2 E5 1|A5 1 F#5 1 D5 1 F#5 1 E5 1 D5 1|F#5 1 A5 1 D6 1 A5 2 F#5 1|G5 1 F#5 1 E5 1 C#5 1 D5 1 E5 1|D5 3 D5 2 - 1'),
    'B': ('G D A7 D G D A7 D'.split(), 'B5 1 G5 1 B5 1 D6 2 B5 1|A5 1 F#5 1 A5 1 D5 2 F#5 1|E5 1 F#5 1 G5 1 A5 1 G5 1 E5 1|F#5 1 G5 1 A5 1 F#5 2 D5 1|B5 1 A5 1 G5 1 B5 1 D6 1 B5 1|A5 1 G5 1 F#5 1 A5 2 D6 1|C#6 1 B5 1 A5 1 G5 1 E5 1 C#5 1|D5 3 D5 2 - 1')}

TET = {
    'A': ('D D Bm A D G A D'.split(), 'D5 1 E5 .5 F#5 .5 A5 1 F#5 1|A5 1 B5 .5 A5 .5 F#5 1 E5 1|D5 1 F#5 1 E5 .5 D5 .5 B4 1|E5 3 - 1|A5 1 F#5 .5 A5 .5 B5 1 D6 1|B5 1 A5 .5 F#5 .5 E5 1 F#5 1|A5 .5 F#5 .5 E5 1 F#5 .5 E5 .5 B4 1|D5 3 - 1'),
    'B': ('G D Em Bm G D A D'.split(), 'B5 1.5 A5 .5 B5 1 D6 1|A5 2 F#5 1 A5 1|B5 1 A5 .5 F#5 .5 E5 1 D5 1|F#5 3 - 1|D6 1 B5 .5 A5 .5 B5 1 A5 1|F#5 1 A5 1 E5 .5 F#5 .5 D5 1|E5 1 F#5 .5 E5 .5 D5 1 B4 1|D5 3 - 1'),
}

class Ban:
    """Xếp một bài theo ô nhịp p phách; mọi nốt lệch nhẹ như người chơi thật."""
    def __init__(self, bai, form, p, giay, dich=0, seed=1):
        self.bai, self.form, self.p, self.giay, self.dich = bai, form, p, giay, dich; self.r = np.random.default_rng(seed); self.o = sum(len(bai[s][0]) for s in form); N = int(self.o * p * giay * SR); self.l, self.rr = np.zeros(N), np.zeros(N); self.nho = {}
        self.dau = np.cumsum([0] + [len(bai[s][0]) for s in form]); self.hop = [c for s in form for c in bai[s][0]]
        for s in bai:
            for i, o in enumerate(bai[s][1].split('|')):
                L = o.split(); assert abs(sum(float(x) for x in L[1::2]) - p) < 1e-6, (s, i); d = L[0]; assert d == '-' or n(d) % 12 in pcs(bai[s][0][i]), (s, i, d)
    def danh(self, ai, phach, dai, midi, g, pan, tho=0.009):
        o = phach % (self.p * 4) / (self.p * 4); v = (0.88 + 0.17 * math.sin(math.pi * o)) * (1.07 if phach % self.p < 1e-6 else 1) * float(self.r.normal(1, 0.05)); s = dai * self.giay; k = (ai.__name__, midi, round(s, 3))
        if k not in self.nho: self.nho[k] = ai(midi + self.dich, s)
        B.pan_add(self.l, self.rr, max(0, phach * self.giay + float(self.r.normal(0, tho))), self.nho[k], g * v, pan)
    def hat(self, ai, doan, g, pan, tam=0, duoi=False):
        t0 = self.dau[doan] * self.p; hop, chu = self.bai[self.form[doan]]
        for i, o in enumerate(chu.split('|')):
            L = o.split(); t = t0 + i * self.p
            for a, d in zip(L[::2], L[1::2]):
                d = float(d)
                if a != '-':
                    m = n(a)
                    if duoi:
                        U = [q for q in range(m - 9, m - 2) if q % 12 in pcs(hop[i])]
                        if d >= 1 and U: self.danh(ai, t, d * 0.93, U[-1] + 12 * tam, g, pan)
                    else: self.danh(ai, t, d * 0.95, m + 12 * tam, g, pan)
                t += d
    def oi(self): return [(i, next(k for k in range(len(self.form)) if self.dau[k] <= i < self.dau[k + 1]), c) for i, c in enumerate(self.hop)]
    def dem(self, ai, g, pan, mau, thap=52, doan=None):
        """mau: [(phách, dài, bậc hay danh sách bậc trong hợp âm)]"""
        for i, s, c in self.oi():
            if doan is not None and s not in doan: continue
            T = [m for m in range(thap, thap + 26) if m % 12 in pcs(c)]
            for a, d, b in mau:
                for q, x in enumerate(b if isinstance(b, tuple) else (b,)): self.danh(ai, i * self.p + a + q * 0.02, d, T[x], g, pan)
    def tram(self, ai, g, pan, mau, doan=None):
        for i, s, c in self.oi():
            if doan is not None and s not in doan: continue
            R = 36 + (pcs(c)[0] - 36) % 12; Q = next(m for m in range(R + 5, R + 12) if m % 12 in pcs(c)[1:])
            for a, d, b in mau: self.danh(ai, i * self.p + a, d, Q if b else R, g, pan)
    def day(self, g, doan, thap=55):
        truoc = None
        for i, s, c in self.oi():
            P = [m for m in range(thap - 3, thap + 17) if m % 12 in pcs(c)[:3]]; V = [(a, b, d) for a in P for b in P for d in P if a < b < d and len({a % 12, b % 12, d % 12}) == 3 and d - a <= 14]; v = min(V, key=lambda q: sum(abs(x - y) for x, y in zip(q, truoc or (thap, thap + 5, thap + 9)))); truoc = v
            if s in doan: x = B.render_warm_strings([float(m + self.dich) for m in v], self.p * self.giay); [B.pan_add(self.l, self.rr, i * self.p * self.giay + 0.015 * q, x, g, -0.4 + 0.8 * q) for q in (0, 1)]
    def go(self, ai, midi, mau, g, pan, doan):
        for i, s, _ in self.oi():
            if s in doan: [self.danh(ai, i * self.p + a, 0.5, midi - self.dich, g * v, pan, 0.005) for a, v in mau]
    def xong(self, phong_, tat, uot): return B.circular_reverb_stereo(self.l, self.rr, B.make_ir_pair(phong_, tat), uot)

# ---------------------------------------------------------------- bảy bản

def sang():
    """Ban ngày: chủ đề Hang Sóc, đàn dây nylon dạo, sáo gỗ và celesta thay nhau hát."""
    m = B.Mood(88, 0, ['A', 'B', 'C', 'A2'], seed=7); m.lead(B.render_wood_flute, 0, 0.27, 0.12); m.answer(B.render_celesta, 0, 0.24, 0.3); m.lead(B.render_celesta, 1, 0.33, -0.08); m.harmony(clarinet, 1, 0.12, 0.22, -1); m.lead(clarinet, 2, 0.2, 0.1); m.answer(B.render_celesta, 2, 0.24, -0.3); m.lead(B.render_wood_flute, 3, 0.25, 0.12); m.harmony(vi, 3, 0.1, -0.24)
    m.broken_chords(guitar, 0.2, -0.24, (0, 2, 3, 4, 3, 2, 4, 3), sections=(0, 1, 3)); m.broken_chords(guitar, 0.18, -0.24, (0, None, 2, 3, 4, None, 3, 2), sections=(2,)); m.bass(0.17); m.pads(0.12, sections=(2, 3)); return m.finish(1.8, 3.3, 0.24)
def bep():
    """Ban ngày, bản thứ hai: valse trong bếp bác Molly."""
    m = Ban(VALSE, ['A', 'B', 'A'], 3, 60 / 132, 0, 13); m.hat(clarinet, 0, 0.21, 0.12); m.hat(phong, 1, 0.17, -0.12); m.hat(B.render_celesta, 1, 0.12, 0.3, 0, True); m.hat(vi, 2, 0.17, 0.1); m.hat(phong, 2, 0.085, -0.25, 0, True)
    m.tram(bung, 0.42, 0.05, [(0, 1, 0)]); m.dem(guitar, 0.13, -0.28, [(1, 0.8, (2, 3, 4)), (2, 0.7, (2, 3, 4))]); m.day(0.09, (2,)); m.go(B.render_shaker, 60, ((1, 0.7), (2, 0.9)), 0.03, 0.35, (1, 2)); return m.xong(1.5, 3.8, 0.2)
def toi():
    """Đêm: hộp nhạc và piano nỉ, dây vào muộn."""
    m = B.Mood(62, -4, ['A', 'C', 'A2'], seed=29); m.lead(B.render_celesta, 0, 0.3, 0.08); m.lead(B.render_wood_flute, 1, 0.21, 0.16, octave=-1); m.answer(B.render_celesta, 1, 0.24, 0.28, 1); m.lead(piano, 2, 0.34, -0.04); m.harmony(B.render_cello, 2, 0.13, 0.2, -1)
    m.broken_chords(piano, 0.17, -0.16, (0, None, 2, None, 4, None, 3, None)); m.bass(0.13, pattern=((0, 3.8, 0),)); m.pads(0.15, sections=(1, 2), low=53); return m.finish(3.0, 2.1, 0.36)
def mua():
    """Trời mưa: piano một mình bên cửa sổ, cello đáp lời."""
    m = B.Mood(70, -2, ['C', 'B', 'C'], seed=31); m.lead(piano, 0, 0.34, 0.02); m.lead(piano, 1, 0.33, 0.02); m.harmony(clarinet, 1, 0.1, 0.25, -1); m.lead(B.render_cello, 2, 0.26, -0.1, octave=-1); m.answer(piano, 2, 0.24, 0.2)
    m.broken_chords(piano, 0.14, -0.14, (0, None, 3, None, 2, None, 4, None)); m.bass(0.12, pattern=((0, 3.6, 0),)); m.pads(0.13, sections=(1, 2), low=53); return m.finish(2.4, 2.6, 0.3)
def hoi():
    """Tiệc và cảnh vui: điệu nhảy thần lùn, vĩ cầm với phong cầm đuổi nhau."""
    m = Ban(NHAY, ['A', 'A', 'B', 'B', 'A', 'B', 'B', 'A'], 6, 60 / 342, 0, 41)
    for i, (a, b) in enumerate(((vi, None), (vi, phong), (phong, None), (vi, phong), (B.render_wood_flute, None), (vi, B.render_wood_flute), (phong, vi), (vi, phong))):
        m.hat(a, i, 0.2 if a is not phong else 0.17, -0.08)
        if b: m.hat(b, i, 0.09, 0.28, 0, True)
    m.tram(bung, 0.42, 0.04, [(0, 2, 0), (3, 2, 1)]); m.dem(guitar, 0.12, -0.3, [(2, 0.8, (2, 3, 4)), (5, 0.8, (2, 3, 4))]); m.go(B.render_frame_drum, 42, ((0, 1), (2, 0.4), (3, 0.75), (5, 0.5)), 0.3, 0.05, range(1, 8)); m.go(vo, 60, ((3, 0.9),), 0.16, 0.3, (2, 3, 5, 6, 7)); m.day(0.08, (3, 6, 7)); return m.xong(1.4, 4.0, 0.18)
def thuong():
    """Khoảnh khắc thương: chủ đề thật chậm, dây dâng lên. Dùng khi có người về nhà và khi thả đèn trời."""
    m = B.Mood(58, 0, ['C', 'A2'], seed=53); m.lead(piano, 0, 0.32, -0.04); m.harmony(B.render_cello, 0, 0.13, 0.2, -1); m.lead(vi, 1, 0.17, 0.08); m.lead(B.render_celesta, 1, 0.16, -0.2); m.harmony(B.render_wood_flute, 1, 0.12, 0.28); m.broken_chords(B.render_harp, 0.14, -0.25, (0, 2, 3, 4, 5, 4, 3, 2)); m.bass(0.17, pattern=((0, 3.8, 0),)); m.pads(0.14, sections=(0,)); m.pads(0.26, sections=(1,)); m.hits(B.render_bell, 86, ((0, 0.6),), 0.08, 0.35, sections=(1,), every=2); return m.finish(3.2, 2.0, 0.36)
def tet():
    """Ban ngày trong mười bốn ngày Tết: đàn tranh hát trước, sáo tiếp lời, cả hai cùng về."""
    m = Ban(TET, ['A', 'B', 'A'], 4, 60 / 112, 0, 67); m.hat(tranh, 0, 0.3, -0.1); m.hat(B.render_wood_flute, 1, 0.24, 0.14); m.hat(tranh, 1, 0.12, -0.3, 0, True); m.hat(tranh, 2, 0.27, -0.12); m.hat(B.render_wood_flute, 2, 0.15, 0.2); m.hat(B.render_celesta, 2, 0.08, 0.34, 1)
    m.tram(bung, 0.4, 0.05, [(0, 1.6, 0), (2, 1.4, 1)]); m.dem(guitar, 0.12, 0.3, [(1, 0.8, (2, 3)), (1.5, 0.5, 4), (3, 0.8, (2, 3)), (3.5, 0.5, 4)]); m.day(0.075, (1, 2))
    m.go(B.render_frame_drum, 45, ((0, 0.9), (1.5, 0.35), (2, 0.6), (3.5, 0.4)), 0.2, -0.05, (1, 2)); m.go(mo, 79, ((1, 0.8), (2.5, 0.5), (3, 0.9)), 0.055, 0.36, (0, 1, 2)); return m.xong(1.7, 3.4, 0.2)
def tro():
    """Trong tám trò: nhún nhảy, ít nốt, để còn nghĩ."""
    m = B.Mood(100, 3, ['A', 'B', 'A2'], seed=61, swing=0.08); m.lead(clarinet, 0, 0.13, 0.1); m.lead(B.render_celesta, 1, 0.22, -0.1); m.lead(B.render_wood_flute, 2, 0.14, 0.14); m.broken_chords(bung, 0.2, -0.22, (0, None, 3, None, 2, None, 4, None)); m.broken_chords(bung, 0.1, 0.28, (None, None, None, 4, None, None, None, 5)); m.bass(0.24, pattern=((0, 0.9, 0), (2, 0.9, 7)), renderer=bung); m.hits(B.render_shaker, 60, ((1, 0.8), (3, 0.8)), 0.03, 0.3); return m.finish(1.4, 4.0, 0.2)

# ---------------------------------------------------------------- thiên nhiên (vòng 20 giây, đầu nối đuôi)

VONG = 20
def _on(lo, hi, seed, N): r = np.random.default_rng(seed); X = np.fft.rfft(r.standard_normal(N)); f = np.fft.rfftfreq(N, 1 / SR); X *= np.exp(-0.5 * (np.log2(np.maximum(f, 1) / math.sqrt(lo * hi)) / (math.log2(hi / lo) / 2)) ** 2); x = np.fft.irfft(X, N); return x / np.abs(x).max()
def _song(N, cham, seed): t = np.arange(N) / N * 2 * np.pi; r = np.random.default_rng(seed); return sum(np.sin(t * k + r.uniform(0, 6.3)) / k ** 0.5 for k in range(1, cham))
def _suoi(l, r, g, seed=3):
    """Suối: nền rì rào và hàng trăm bọt nước vỡ."""
    N = len(l); q = np.random.default_rng(seed); e = 1 + 0.1 * _song(N, 9, seed); l += _on(320, 1500, seed, N) * g * 0.42 * e; r += _on(320, 1500, seed + 1, N) * g * 0.42 * e
    for _ in range(620): d = q.uniform(0.03, 0.11); m = int(d * SR); t = np.arange(m) / SR; f = q.uniform(380, 1500); B.pan_add(l, r, q.uniform(0, VONG), np.sin(2 * np.pi * (f * t + f * q.uniform(1, 5) * t * t)) * np.exp(-t / (d * 0.28)) * (1 - np.exp(-t / 0.002)), g * q.uniform(0.05, 0.26), q.uniform(-0.8, 0.8))
def _chim(l, r, t0, loai, g, pan, seed):
    q = np.random.default_rng(seed); t = t0
    if loai == 'bac-ma': K = [(4200, 3400, 0.16), (3300, 3250, 0.2)] * 3
    elif loai == 'oanh': K = [(2600, 3500, 0.09), (3600, 2700, 0.07), (2900, 4100, 0.12), (4000, 2500, 0.16), (2500, 2700, 0.22), (3700, 3100, 0.08), (3000, 3900, 0.1)]
    elif loai == 'se': K = [(4300 + q.uniform(-300, 300), 3300, 0.06) for _ in range(5)]
    else: K = [(620, 560, 0.3), (520, 500, 0.42)]  # cu gáy
    for a, b, d in K:
        m = int((d + 0.05) * SR); x = np.arange(m) / SR; f = a + (b - a) * np.clip(x / d, 0, 1) + (90 if a > 1000 else 6) * np.sin(2 * np.pi * 38 * x) * (loai == 'oanh'); e = np.sin(np.pi * np.clip(x / d, 0, 1)) ** 0.8; ph = 2 * np.pi * np.cumsum(f) / SR; B.pan_add(l, r, t % VONG, (np.sin(ph) + 0.12 * np.sin(2 * ph)) * e, g, pan); t += d + q.uniform(0.03, 0.09) + (0.1 if a < 1000 else 0)
def _nen(): N = VONG * SR; return np.zeros(N), np.zeros(N)
def _vang(l, r, uot, g=1): return B.circular_reverb_stereo(l, r, B.make_ir_pair(1.6, 4.2), uot)
def nngay():
    l, r = _nen(); _suoi(l, r, 0.5); gio = _on(180, 620, 9, len(l)) * 0.16 * np.clip(0.8 + 0.4 * _song(len(l), 4, 5), 0.1, 2); l += gio; r += np.roll(gio, 900); a, b = _nen()
    for t, k, g, p, s in ((0.6, 'bac-ma', 0.1, -0.6, 1), (3.4, 'se', 0.09, 0.5, 2), (5.2, 'oanh', 0.11, 0.7, 3), (8.0, 'cu', 0.14, -0.3, 4), (9.3, 'cu', 0.14, -0.3, 5), (11.2, 'bac-ma', 0.06, 0.8, 6), (13.0, 'oanh', 0.08, -0.7, 7), (15.6, 'se', 0.08, -0.4, 8), (17.2, 'oanh', 0.1, 0.4, 9)): _chim(a, b, t, k, g, p, s)
    a, b = _vang(a, b, 0.42); return l + a, r + b
def ndem():
    l, r = _nen(); _suoi(l, r, 0.34, 13); q = np.random.default_rng(17); N = len(l); t = np.arange(N) / SR
    for i in range(7):
        f = q.uniform(3900, 5000); nhip = round(q.uniform(1.6, 2.7) * VONG) / VONG; xung = round(q.uniform(26, 34) * VONG) / VONG; ph = q.uniform(0, 1); u = (t * nhip + ph) % 1; e = np.clip(np.sin(2 * np.pi * xung * t), 0, 1) ** 2 * np.where(u < 0.42, np.sin(np.pi * u / 0.42) ** 0.6, 0); x = np.sin(2 * np.pi * round(f * VONG) / VONG * t) * e * q.uniform(0.012, 0.034); p = q.uniform(-0.9, 0.9); l += x * (1 - p) / 2; r += x * (1 + p) / 2
    a, b = _nen()
    for t0, f in ((4.2, 390), (12.9, 370)):
        for d0, d in ((0, 0.55), (0.95, 0.16), (1.2, 0.9)): m = int((d + 0.1) * SR); x = np.arange(m) / SR; e = np.sin(np.pi * np.clip(x / d, 0, 1)) ** 0.7; B.pan_add(a, b, t0 + d0, np.sin(2 * np.pi * np.cumsum(f * (1 + 0.012 * np.sin(2 * np.pi * 7 * x))) / SR) * e, 0.13, 0.55)
    a, b = _vang(a, b, 0.6); return l + a, r + b
def nmua():
    l, r = _nen(); q = np.random.default_rng(23); N = len(l)
    for k, (lo, hi, g) in enumerate(((900, 5200, 0.42), (240, 900, 0.24))): e = 1 + 0.08 * _song(N, 7, k + 40); l += _on(lo, hi, 50 + k, N) * g * e; r += _on(lo, hi, 60 + k, N) * g * e
    for _ in range(900): m = int(q.uniform(0.012, 0.05) * SR); t = np.arange(m) / SR; f = q.uniform(700, 2600); B.pan_add(l, r, q.uniform(0, VONG), np.sin(2 * np.pi * f * t * (1 - 1.5 * t)) * np.exp(-t / (m / SR * 0.25)), q.uniform(0.02, 0.17), q.uniform(-1, 1))
    return l, r

NHAC = dict(sang=sang, bep=bep, toi=toi, mua=mua, hoi=hoi, thuong=thuong, tro=tro, tet=tet); NEN = dict(nngay=nngay, ndem=ndem, nmua=nmua)
TRAM = {'hoi': -7.0, 'bep': -5.0, 'toi': -3.5, 'thuong': -3.0, 'tet': -5.0} # bớt tiếng trầm (dB dưới 160 Hz): loa điện thoại không phát được, chỉ làm bản nhạc nghe mỏng đi
def can_am(l, r, tram):
    """Sáng tiếng hơn cho loa nhỏ: hạ phần trầm, nâng phần dây và hơi trên 1,8 kHz. Lọc theo vòng nên chỗ nối không đổi."""
    f = np.fft.rfftfreq(len(l), 1 / SR); x = 1 / (1 + (f / 160.0) ** 3); y = 1 / (1 + (1800.0 / np.maximum(f, 1.0)) ** 2); z = 1 / (1 + (f / 11000.0) ** 6); g = 10 ** ((tram * x + 6.5 * y * z) / 20)
    return tuple(np.fft.irfft(np.fft.rfft(q) * g, len(q)) for q in (l, r))
def lam(k):
    l, r = (NHAC.get(k) or NEN[k])(); giay = len(l) / SR
    if k in NHAC: l, r = can_am(l, r, TRAM.get(k, -1.5))
    l, r = B.normalize_stereo(l, r, -17.0 if k in NHAC else -25.0); 
    # bản nhạc: để đuôi ngân tắt hẳn rồi nghỉ; nền: chép thêm nửa giây ở hai đầu để cắt vòng không hở
    if k in NEN: m = SR // 2; l, r = (np.concatenate([x[-m:], x, x[:m]]) for x in (l, r))
    os.makedirs(NHAP, exist_ok=True); os.makedirs(RA, exist_ok=True); w, p = os.path.join(NHAP, k + '.wav'), os.path.join(NHAP, k + '.mp3'); B.write_wav_stereo(w, l, r)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', w, '-ar', '32000', '-ac', '2', '-c:a', 'libmp3lame', '-b:a', '56k', p], check=True); d = open(p, 'rb').read()
    open(os.path.join(RA, k + '.js'), 'w').write(f'// Tự sinh bởi nhac/nhac.py\nexport default {{ dai: {giay:.4f}, mp3: "{base64.b64encode(d).decode()}" }};\n'); return f'{k}: {giay:.1f} giây, {len(d) // 1024} KB, đỉnh {max(np.abs(l).max(), np.abs(r).max()):.2f}, độ to {B._k_weighted_lufs(l, r):.1f}'
if __name__ == '__main__':
    with ProcessPoolExecutor(4) as x: [print(s, flush=True) for s in x.map(lam, sys.argv[1:] or [*NHAC, *NEN])]
