# Bốn món riêng của Hội mùa: cổng hoa (Xuân), ô dù và quầy nước chanh (Hạ), tháp bí (Thu), cây thông (Đông). Thêm hộp pháo hoa của Fred và George.
#   xem thử:  blender -b --factory-startup -P blender/hoimua.py -- xem anh.png <tên | tat> [khoảng cách]
#   xuất:     blender -b --factory-startup -P blender/hoimua.py -- xuat 2048   rồi   python3 blender/nen.py hoimua
import math
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.argv_goc = list(sys.argv)
import hangsoc as H  # noqa: E402
_A, H.main_, H.main = H.A, H.main, lambda: None
import vuon as V  # noqa: E402,F401  (chỉ mượn các hàm dựng, không chạy)
from hangsoc import huong, B, DA, GO, GO2, GO3, GO4, pick, rr  # noqa: E402
from khoi import grid, Nhom, at, ball, beam, lathe  # noqa: E402
from vuon import ROM, long_den, ong  # noqa: E402
import bocu as X  # noqa: E402

pi, sin, cos = math.pi, math.sin, math.cos
DONG, DONG2, SAT, LA = '#c08a3a', '#8f6428', '#2f3a38', ('#5f9a38', '#74ad3f', '#4b8431')


def nhom(ten): k = Nhom(ten); k.O = at((H.GOC[ten], 0, 0)); k.T = k.O; return k


def xong(k): k.T = np.eye(4); return k


def cot(k, x, z, h, d=0.07, c=GO2, y=0.0): B(k, h, d, d, (x, y + h / 2, z), (0, 0, pi / 2), c)
def la(k, p, s=1.0, c=None, r=None): k.add(ball((0.062 * s, 0.018 * s, 0.045 * s), 1, 1, 0.2), 'bao', c or pick(LA), at(p, r or (rr(0.7), rr(3), 0.4 + rr(0.4))))
def hoa(k, p, c, s=1.0): [k.add(ball((0.02 * s, 0.012 * s, 0.02 * s), 1), 'men', c, at((p[0] + cos(a) * 0.022 * s, p[1], p[2] + sin(a) * 0.022 * s))) for a in (i * 2 * pi / 5 for i in range(5))]; k.add(ball((0.014 * s, 0.014 * s, 0.014 * s), 1), 'men', '#ffc93a', at((p[0], p[1] + 0.008, p[2])))


def conghoa():
    """Cổng vòm theo tranh cũ: hai khung gỗ uốn liền, thanh ngang, giàn mắt cáo, thường xuân phủ cạnh sau, hồng đỏ và nụ kem."""
    k = nhom('conghoa'); W, D, H0 = 0.82, 0.3, 1.36; c, cs = '#b9733a', ('#c27e40', '#b87438', '#ca8848')
    P = [(-W, 0.0), (-W, 0.3), (-W, 0.65), (-W, 1.0)] + [(-cos(t) * W, H0 + sin(t) * W) for t in np.linspace(0, pi, 33)] + [(W, 1.0), (W, 0.65), (W, 0.3), (W, 0.0)]
    for z in (-D, D): X.uon(k, [(x, y, z) for x, y in P], 0.135, 0.13, '#cd8a46' if z > 0 else '#b87638', bev=0.03, wob=0.012)
    for t in np.linspace(0.2, pi - 0.2, 9): u, v = -cos(t) * W, H0 + sin(t) * W; X.van(k, (u, v, -D), (u, v, D), 0.085, 0.055, pick(cs), (-cos(t), sin(t), 0))
    for s in (-1, 1):
        for y in (0.17, 0.66, H0 - 0.02): (y != 0.66) and X.van(k, (s * W, y, -D), (s * W, y, D), 0.075, 0.07, pick(cs), (s, 0, 0))
        for i in range(-2, 6):
            for q in (0, 1): y0, y1 = 0.17 + i * 0.25, 0.17 + i * 0.25 + 0.6; y0, y1 = (y0, y1) if q else (y1, y0); a, b = np.array([s * W, y0, -D]), np.array([s * W, y1, D]); t0 = np.clip([(0.17 - y0) / (y1 - y0), (H0 - y0) / (y1 - y0)], 0, 1); t0.sort(); np.ptp(t0) > 0.1 and X.van(k, a + (b - a) * t0[0] + [0.012 * q, 0, 0], a + (b - a) * t0[1] + [0.012 * q, 0, 0], 0.042, 0.024, '#b0703a' if q else '#a5652f', (s, 0, 0), n=1)
    SANG, XUAN, TOI = ('#639f2e', '#568f2a', '#78b13c'), ('#569330', '#61a036', '#4b862b'), ('#477f2c', '#3e7228', '#548e32')
    # thường xuân rủ dọc cạnh ngoài bên phải, dày ở vai, thưa dần xuống chân
    def rem(t, z, nay=0.0):
        d = t * 2.3
        if d < H0 - 0.25: g, p = 0.0, np.array([W + 0.09 + nay, 0.25 + d, z])
        else: g = (d - (H0 - 0.25)) / (W + 0.09); p = np.array([cos(g) * (W + 0.09 + nay), H0 + sin(g) * (W + 0.09 + nay), z])
        return p, np.array([cos(g), sin(g), 0.0])
    for i in range(185):
        t = (0.04 + 0.96 * X.R.random() ** 0.8)
        if t < 0.34 and X.R.random() < 0.4: continue
        p, ng = rem(t, -0.12 + rr(0.4 if t < 0.3 else 0.56), abs(rr(0.1))); ra = ng * 0.75 + np.array([0.1, 0.2, 0.62]) + np.array([rr(0.5), rr(0.4), rr(0.5)]); X.la_xuan(k, X.truc(p, np.array([rr(0.9), -1.0, rr(0.7)]) + ng * 0.15, ra), 0.108 + rr(0.03), pick(TOI if t < 0.45 else XUAN if t < 0.8 else XUAN + SANG[:2]), 'bao')
    for z0, a in ((-0.3, 0.0), (-0.16, 1.4), (-0.02, 2.6)): k.add(X.ong([tuple(rem(t, z0 + 0.07 * sin(t * 9 + a), -0.03)[0]) for t in np.linspace(0, 0.92, 16)], 0.013, 6), 'go', '#5a6a2a')
    for j in range(9): p = np.array([W + 0.1 + rr(0.05), 0.16 + rr(0.24), -0.22 + rr(0.24)]); X.la_xuan(k, X.truc(p, (rr(1), -1, rr(1)), (0.7, 0.25, 0.6)), 0.085, pick(TOI), 'bao')
    # dây hồng bên trái, ôm khung trước từ chân lên đỉnh
    L = [(-0.93, 0.1, 0.38), (-0.9, 0.35, 0.4), (-0.79, 0.55, 0.4), (-0.74, 0.8, 0.39), (-0.78, 1.02, 0.4), (-0.92, 1.18, 0.4), (-0.95, 1.42, 0.38), (-0.86, 1.72, 0.37), (-0.66, 1.97, 0.35), (-0.42, 2.14, 0.25)]; k.add(X.ong(L, 0.014, 6), 'go', '#6a7a2e')
    for i in range(50): t = (i + X.R.random()) / 50 * (len(L) - 1); j = min(int(t), len(L) - 2); q = np.array(L[j]) + (np.array(L[j + 1]) - np.array(L[j])) * (t - j); X.la_bau(k, X.truc(q, (rr(2), rr(1.4) + 0.2, rr(0.6)), (rr(0.5) - 0.1, 0.4 + rr(0.4), 0.9)), 0.135 + rr(0.03), 0.085, pick(SANG if i % 3 else XUAN))
    for x, y, z in ((-0.7, 1.2, 0.0), (-0.72, 1.32, -0.12), (-0.68, 1.1, -0.2), (-0.7, 1.42, -0.05), (0.44, 2.0, 0.05), (0.52, 1.92, 0.12)): X.la_xuan(k, X.truc((x, y, z), (rr(1), -0.8, rr(1)), (0.5, 0.4, 0.8)), 0.1, pick(XUAN), 'bao')
    # hoa: vị trí đo từ tranh
    DO_, KEM_ = (('#d92a38', '#c41f2d', '#a81723'), ('#d02432', '#bb1b29', '#a01420')), ('#fbe6b4', '#f4d99c', '#e6c27c')
    for x, y, z, do_, r, h in ((-0.66, 2.0, 0.36, 1, 0.082, (-0.2, 0.55, 0.8)), (-0.99, 1.13, 0.4, 1, 0.086, (-0.15, 0.3, 0.9)), (-0.74, 1.24, 0.42, 1, 0.08, (0.15, 0.35, 0.9)), (-0.92, 0.95, 0.42, 1, 0.068, (0.0, 0.2, 0.95)),
                             (-0.47, 2.15, 0.2, 0, 0.072, (0.1, 0.6, 0.75)), (-0.97, 1.45, 0.4, 0, 0.074, (-0.2, 0.35, 0.9)), (-0.97, 0.52, 0.4, 0, 0.06, (0, 0.4, 0.9)), (-0.95, 0.33, 0.4, 0, 0.058, (0, 0.4, 0.9)),
                             (0.72, 1.92, -0.22, 1, 0.092, (0.45, 0.5, 0.75)), (0.99, 1.55, -0.24, 1, 0.082, (0.65, 0.25, 0.7)), (1.0, 1.36, -0.26, 1, 0.076, (0.7, 0.15, 0.7)), (0.97, 1.2, 0.2, 1, 0.094, (0.55, 0.3, 0.8)), (0.98, 1.03, 0.08, 1, 0.08, (0.65, 0.2, 0.7)),
                             (0.93, 1.5, -0.02, 0, 0.08, (0.6, 0.35, 0.7)), (0.6, 2.0, 0.1, 0, 0.076, (0.3, 0.55, 0.75)), (0.36, 2.17, -0.22, 0, 0.072, (0.2, 0.6, 0.75)), (0.36, 2.13, 0.41, 2, 0.056, (0.0, 0.6, 0.8)), (0.46, 2.05, 0.42, 2, 0.06, (0.1, 0.5, 0.85)), (0.52, 1.92, 0.42, 0, 0.062, (0.1, 0.3, 0.95))):
        X.cum_la(k, (x, y, z), 6 if do_ == 1 else 5, 0.075 + r * 0.95, SANG, h, r * 0.62, 0.25); X.hong_canh(k, np.array([x, y, z]) + np.array(h) * 0.02, pick(DO_) if do_ == 1 else KEM_, r, h, nu=do_ == 2)
    for x, y, z in ((0.44, 1.98, 0.42), (0.6, 1.8, 0.42), (0.66, 1.76, 0.4), (0.3, 2.06, 0.41), (0.57, 1.7, 0.41), (0.72, 1.86, 0.3)): X.cum_la(k, (x, y, z), 3, 0.12, SANG, (0.2, 0.3, 0.9), 0.02, 0.3)
    return xong(k)


def long_vu(k, M, p, a, L, c, s):
    """Một chiếc lông cánh dẹt trong mặt phẳng xy, mọc từ p theo góc a; s: mặt trước hay mặt sau."""
    d, n = np.array([cos(a), sin(a)]), np.array([-sin(a), cos(a)]); V = [np.array(p) + d * L * t + n * L * w for t, w in ((0, -0.04), (0.6, -0.13), (0.9, -0.09), (1.05, 0.02), (0.85, 0.1), (0.5, 0.1), (0, 0.04))]; k.add(huong(([(x, y, 0.006 * s) for x, y in V], [list(range(7))]), (0, 0, s)), 'men', c, M)


def duhe():
    """Quầy nước mùa hè mái rơm cột tre: dừa, dứa, chảo tôm và dây đèn."""
    k = nhom('duhe'); a = 0.58; y0 = 0.62
    for s in (-1, 1):
        for i in range(15): x = -a + (i + 0.5) * 2 * a / 15; T = at((0, 0, 0), (0, 0 if s > 0 else pi / 2, 0)); p = lambda y: (T @ np.array([x, y, a, 1]))[:3]; k.add(X.ong([p(0.02), p(y0 - 0.02)], a / 15 * 1.02, 7), 'go', pick(('#d9a64c', '#cf9a42', '#e2b45c', '#c79038')))
        for i in range(8): x = -a + (i + 0.5) * 2 * a / 8; k.add(X.ong([(x, 0.02, -a), (x, y0, -a)], a / 8, 6), 'go', '#c79038'); k.add(X.ong([(-a, 0.02, x), (-a, y0, x)], a / 8, 6), 'go', '#c79038')
    for y in (0.08, 0.5): [X.van(k, p, q, 0.05, 0.05, '#c08a3a', u) for p, q, u in (((-a - 0.03, y, a + 0.05), (a + 0.03, y, a + 0.05), (0, 0, 1)), ((a + 0.05, y, a + 0.03), (a + 0.05, y, -a - 0.03), (1, 0, 0)))]
    for z in (-a + 0.02, a - 0.02): X.van(k, (-a - 0.12, y0 + 0.03, z), (a + 0.12, y0 + 0.03, z), 0.3, 0.07, '#a4491f', n=4)
    for x in (-a + 0.02, a - 0.02): X.van(k, (x, y0 + 0.032, -a), (x, y0 + 0.032, a), 0.3, 0.07, '#ad5024', n=4)
    k.add(beam(0.8, 0.02, 0.8, 0, 1), 'go', '#3a2415', at((0, 0.45, 0)))
    for sx in (-1, 1):
        for sz in (-1, 1): tre(k, (sx * (a + 0.04), 0, sz * (a + 0.04)), (sx * (a + 0.04), 1.62, sz * (a + 0.04)), 0.045)
    # mái rơm ba tầng
    e, ye, yt = a + 0.17, 1.5, 2.3
    H.mai4(k, [(-e, ye, e), (e, ye, e), (e, ye, -e), (-e, ye, -e)], [(-0.03, yt, 0.03), (0.03, yt, 0.03), (0.03, yt, -0.03), (-0.03, yt, -0.03)], 1, 9, ['#a8782c'], (1, 1, 1, 1), 0.02, False, -0.04)
    for q in range(4):
        T = at((0, 0, 0), (0, q * pi / 2, 0))
        for t, n in ((0.4, 6), (0.7, 10), (0.98, 14)):
            for i in range(n):
                u = (i + 0.5) / n * 2 - 1 + rr(0.05); s0 = max(0.03, t - 0.4); f = lambda s: np.array([u * e * s, yt + (ye - yt) * s + 0.05 + 0.04 * sin(s * pi), e * s]); p, r_ = f(s0 + rr(0.06)), f(t + 0.02 + abs(rr(0.08))); p[0] = r_[0] * (s0 / t) ; w = 2 * e * t / n * 1.25; m = np.array([w / 2, 0, 0]); d = r_ - p; V = [p - m * 0.7, p + m * 0.7, (p + r_) / 2 + m + [0, 0.02, 0.012], r_ + m * 0.55 + d * rr(0.05), r_ + d * 0.06, r_ - m * 0.55 + d * rr(0.05), (p + r_) / 2 - m + [0, 0.02, 0.012]]; k.add(huong(([tuple(v) for v in V], [[0, 1, 2, 3, 4, 5, 6]]), (0, 0.7, 0.7)), 'rom', pick(('#e6bb5e', '#dcae50', '#eec76e', '#d4a344')), T, vary=0.08)
        tre(k, (T @ np.array([0.0, yt + 0.02, 0.0, 1]))[:3], (T @ np.array([e + 0.02, ye + 0.05, e + 0.02, 1]))[:3], 0.036, dot=5)
    k.add(X.vanh([(0.06, yt), (0.1, yt), (0.1, yt + 0.09), (0.06, yt + 0.09)], 14), 'rom', '#a8742e'); [X.ria_rom(k, (cos(t) * 0.03, yt + 0.05, sin(t) * 0.03), (cos(t) * 0.35, 1, sin(t) * 0.35), 0.2, 0.034, '#dcab4c') for t in np.linspace(0, 6, 13)]
    # hàng bày: dừa xanh ống hút, dứa, chảo tôm
    y = y0 + 0.07
    for x, z in ((-0.4, a + 0.0), (-0.18, a + 0.04)): k.add(ball((0.095, 0.09, 0.095), 3, 0.9), 'men', '#7fb032', at((x, y + 0.08, z))); k.add(lathe([(0.055, 0.0), (0.07, 0.01), (0.0, 0.012)], 14), 'men', '#fbf6e6', at((x, y + 0.163, z))); k.add(X.ong([(x, y + 0.15, z), (x + 0.03, y + 0.3, z), (x + 0.09, y + 0.33, z)], 0.011, 5), 'men', '#3f9ac0')
    for x, z, s in ((a + 0.0, 0.42, 1.0), (a - 0.06, 0.6, 1.15), (a + 0.05, 0.2, 0.8)):
        k.add(ball((0.085 * s, 0.13 * s, 0.085 * s), 3, 0.85), 'men', '#d9901c', at((x, y + 0.13 * s, z))); [k.add(ball((0.016, 0.016, 0.012), 1), 'men', '#a8641a', at((x + cos(t + h_) * 0.083 * s * math.sqrt(1 - (h_ * 0.9) ** 2), y + 0.13 * s + h_ * 0.13 * s, z + sin(t + h_) * 0.083 * s * math.sqrt(1 - (h_ * 0.9) ** 2)))) for h_ in (-0.6, -0.25, 0.1, 0.45) for t in np.linspace(0, 5.5, 7)]; [X.canh(k, at((x, y + 0.24 * s, z), (0, t * 1.1, 1.0 + 0.35 * (t % 2))), 0.17 * s, 0.045, pick(X.LA)) for t in range(9)]
    M = at((a + 0.0, y, -0.28)); k.add(lathe([(0.12, 0.0), (0.17, 0.05), (0.18, 0.05), (0.13, -0.015), (0.0, -0.015)], 20), 'sat', '#5a4a44', M); k.add(lathe([(0.135, 0.02), (0.0, 0.02)], 18), 'men', '#c8501e', M); k.add(X.ong([(0.05, 0.05, -0.16), (0.1, 0.09, -0.34)], [0.016, 0.022], 6), 'go', X.SAM, M); [k.add(X.ong([(cos(t) * 0.07 + cos(q) * 0.03, 0.035, sin(t) * 0.07 + sin(q) * 0.03) for q in np.linspace(t, t + 3.6, 6)], [0.012, 0.016, 0.017, 0.016, 0.012, 0.006], 6), 'men', '#f0a070', M) for t in np.linspace(0, 5.2, 6)]
    # dây đèn
    for p, q in (((-a, 1.46, a + 0.1), (a, 1.46, a + 0.1)), ((a + 0.1, 1.46, a), (a + 0.1, 1.46, -a))):
        p, q = np.array(p), np.array(q); f = lambda t: p + (q - p) * t - np.array([0, 0.2 * sin(pi * t), 0]); k.add(X.ong([f(t) for t in np.linspace(0, 1, 11)], 0.008, 4), 'bao', '#5f7a3a'); [k.add(ball((0.03, 0.042, 0.03), 2), 'den', '#ffe08a', at(f(t) - np.array([0, 0.05, 0]))) for t in np.linspace(0.1, 0.9, 6)]
    return xong(k)


def _bi(k, x, y, z, s, c, mat=False):
    for i in range(10): a = i * pi / 5; k.add(ball((0.13 * s, 0.17 * s, 0.13 * s), 2), 'bao', c, at((x + cos(a) * 0.12 * s, y + 0.165 * s, z + sin(a) * 0.12 * s)))
    k.add(ong([(x, y + 0.31 * s, z), (x + 0.03 * s, y + 0.42 * s, z + 0.02 * s)], [0.03 * s, 0.018 * s], 7), 'bao', '#6d7d34')
    if mat:
        for q in (-1, 1): k.add(ball((0.036 * s, 0.042 * s, 0.02 * s), 1), 'den', '#ffd257', at((x + q * 0.075 * s, y + 0.215 * s, z + 0.24 * s)))
        k.add(ong([(x + t * 0.11 * s, y + (0.085 + 0.035 * t * t) * s, z + (0.252 - 0.02 * t * t) * s) for t in np.linspace(-1, 1, 7)], [0.012 * s, 0.024 * s, 0.028 * s, 0.03 * s, 0.028 * s, 0.024 * s, 0.012 * s], 7), 'den', '#ffd257')


def thapbi():
    """Tháp bí khắc mặt cười, rơm và ngô treo."""
    k = nhom('thapbi'); k.add(ball((0.62, 0.17, 0.5), 3, 0.75, 0.22, 5), 'bao', '#d9b04e', at((0, 0.13, 0)))
    for i in range(80): a = rr(3.14); B(k, 0.22, 0.013, 0.013, (cos(a) * (0.35 + rr(0.25)), 0.2 + rr(0.09), sin(a) * (0.3 + rr(0.2))), (rr(0.7), rr(3), rr(0.6)), pick(ROM), 1, 0, 'bao', 0)
    _bi(k, -0.3, 0.2, 0.06, 1.12, '#e07a22', True); _bi(k, 0.32, 0.2, 0.02, 1.0, '#e8902e', True); _bi(k, 0.02, 0.2, 0.36, 0.72, '#d96a1e', True); _bi(k, 0.0, 0.52, -0.05, 0.92, '#ea8a2c', True); _bi(k, 0.02, 0.8, -0.06, 0.62, '#f0a040', True)
    k.add(lathe([(0.24, 1.0), (0.25, 1.015), (0.12, 1.03), (0.1, 1.1), (0.06, 1.24), (0.02, 1.36)], 16), 'bao', '#4b3a6a', at((0.02, 0.0, -0.06))); k.add(lathe([(0.122, 1.035), (0.118, 1.07)], 16), 'men', '#ffc93a', at((0.02, 0, -0.06)))
    for x, z in ((-0.6, 0.26), (0.62, 0.3), (-0.5, -0.32)): k.add(lathe([(0.035, 0.0), (0.033, 0.13), (0.0, 0.135)], 10), 'men', '#fff0d2', at((x, 0.02, z))); k.add(ball((0.014, 0.034, 0.014), 1), 'den', '#ffd257', at((x, 0.185, z)))
    for i in range(22): a = i * 0.9; k.add(ball((0.06, 0.012, 0.04), 1, 1, 0.3), 'bao', pick(('#c8432e', '#e08a2c', '#b5602a', '#d9a63a')), at((cos(a) * (0.62 + rr(0.13)), 0.02, sin(a) * (0.52 + rr(0.12))), (rr(0.3), a, rr(0.3))))
    return xong(k)


def caythong():
    """Cây thông Giáng sinh phủ tuyết, nơ đỏ, dải ruy băng, chim phượng trên ngọn, quà quanh gốc."""
    k = nhom('caythong'); k.add(X.ong([(0, -0.05, 0), (0, 0.4, 0)], 0.09, 10), 'go', X.SAM); H_ = 2.05; T_ = 8
    for q in range(T_):
        y = 0.26 + q * (H_ - 0.3) / T_; r = 0.74 * (1 - q / (T_ + 0.35)) ** 0.9 + 0.05; n = max(7, round(17 * r / 0.74)); o = rr(3)
        k.add(lathe([(r * 0.7, 0.0), (0.05, 0.36)], 16), 'bao', '#22593a', at((0, y - 0.02, 0)))
        for i in range(n):
            a = i / n * 2 * pi + o; L = r * (0.94 + rr(0.16)); M = at((0, y + 0.2, 0), (0, -a, 0)); g = pick(('#2f7a49', '#286b40', '#398a55', '#225c37')); w = 2 * pi * r / n * 0.72; V = [(0.08, 0.05, 0), (L * 0.45, 0.02, w * 0.75), (L * 0.75, -0.08, w), (L * 0.88, -0.17, w * 0.55), (L, -0.2, 0), (L * 0.88, -0.17, -w * 0.55), (L * 0.75, -0.08, -w), (L * 0.45, 0.02, -w * 0.75), (L * 0.6, 0.045, 0)]
            k.add(huong((V, [[8, j, j + 1] if j < 7 else [8, 7, 0] for j in range(8)]), (0, 1, 0)), 'bao', g, M)
            if (i + q) % 3: k.add(ball((L * 0.2, 0.03, w * 0.62), 2, 0.9, 0.12), 'bao', '#f4f8fb', M @ at((L * 0.76, -0.035, 0), (0, 0, -0.42)), vary=0.01)
            if i % 3 == q % 3: k.add(ball((0.054, 0.056, 0.054), 2), 'men', pick(('#c8202e', '#3f78c0', '#e8b23a', '#d8343f', '#c04a8a')), M @ at((L * 1.0, -0.24, 0)), vary=0.02); k.add(ball((0.02, 0.02, 0.02), 1), 'men', '#e8c46a', M @ at((L * 1.0, -0.18, 0)))
            else: k.add(lathe([(0.016, 0.0), (0.011, -0.06), (0.0, -0.13)], 5), 'bao', '#e6f2fa', M @ at((L * 0.93, -0.17, w * (0.35 if i % 2 else -0.35))), vary=0.01)
            if i % 4 == 0: k.add(ball((0.018, 0.024, 0.018), 1), 'den', '#ffe08a', M @ at((L * 0.9, -0.09, w * 0.3)))
    for y0, y1, r0, r1, a0 in ((0.62, 0.86, 0.69, 0.6, 0.4), (1.05, 1.28, 0.5, 0.42, 2.2), (1.42, 1.6, 0.33, 0.24, 0.9)): k.add(X.ong([(cos(a0 + t * 3.4) * (r0 + (r1 - r0) * t), y0 + (y1 - y0) * t - 0.05 * abs(sin(t * 9)), sin(a0 + t * 3.4) * (r0 + (r1 - r0) * t)) for t in np.linspace(0, 1, 26)], 0.022, 6), 'bao', '#b01e2c')
    for a, y, r in ((0.7, 0.72, 0.68), (2.1, 0.7, 0.68), (1.35, 1.08, 0.53), (0.1, 1.2, 0.47), (1.0, 1.52, 0.35), (2.5, 1.4, 0.4)): H.no_do_(k, at((cos(a) * r, y, sin(a) * r), (0, pi / 2 - a, 0)), 0.95)
    for a, y, r in ((2.75, 1.5, 0.5), (0.35, 1.5, 0.5), (2.55, 1.0, 0.72), (0.55, 1.0, 0.72)): M = at((cos(a) * r, y, sin(a) * r)); k.add(lathe([(0.026, 0.0), (0.026, 0.15), (0.0, 0.155)], 8), 'bao', '#f6ecd2', M); k.add(lathe([(0.045, -0.012), (0.03, 0.0), (0.0, 0.002)], 8), 'vang', '#e2a83a', M); k.add(ball((0.02, 0.042, 0.02), 1), 'den', '#ffd45e', M @ at((0, 0.2, 0)))
    # chim phượng vàng trên ngọn
    M = at((0, H_ + 0.12, 0)); V_ = '#e2a83a'; k.add(ball((0.045, 0.09, 0.05), 2), 'men', V_, M @ at((0, 0.06, 0))); k.add(ball((0.03, 0.035, 0.035), 2), 'men', V_, M @ at((0, 0.18, 0.02))); [long_vu(k, M, (s * 0.025, 0.1 - j * 0.018), (0.95 - j * 0.3) if s > 0 else pi - 0.95 + j * 0.3, 0.3 - j * 0.03, V_ if j % 2 else '#f0bc48', q) for s in (-1, 1) for j in range(5) for q in (1, -1)]; [long_vu(k, M, (0, 0.0), -pi / 2 + j * 0.35, 0.2, V_, q) for j in (-1, 0, 1) for q in (1, -1)]
    for x, z, w, h, c, d in ((-0.5, 0.52, 0.24, 0.2, '#7a4aa0', '#e8d9b0'), (-0.18, 0.72, 0.22, 0.17, '#2f7a4a', '#c8202e'), (0.16, 0.7, 0.2, 0.2, '#b01e2c', '#f0e6d0'), (0.48, 0.58, 0.24, 0.17, '#3a6aa8', '#e8d9b0'), (0.7, 0.3, 0.18, 0.18, '#c8202e', '#e0a52c'), (-0.72, 0.22, 0.18, 0.16, '#d08a2c', '#7a4aa0')):
        M = at((x, h / 2, z), (0, rr(1.2), 0)); k.add(beam(w, h, w, 0.012, 1), 'vua', c, M, vary=0.02); k.add(beam(w + 0.008, h + 0.006, 0.04, 0.003, 1), 'bao', d, M, vary=0); k.add(beam(0.04, h + 0.006, w + 0.008, 0.003, 1), 'bao', d, M, vary=0); [k.add(ball((0.045, 0.028, 0.02), 2), 'bao', d, M @ at((s * 0.045, h / 2 + 0.025, 0), (0, 0, s * 0.5)), vary=0) for s in (-1, 1)]
    k.add(ball((0.92, 0.05, 0.9), 3, 0.9, 0.05), 'bao', '#eef4f9', vary=0.01); return xong(k)


def phaohoa():
    """Hộp pháo hoa Weasley: hòm gỗ tím viền vàng, sáu quả pháo cắm nghiêng, dây ngòi."""
    k = nhom('phaohoa'); TIM, CAM, VANG_ = '#6a3f8f', '#e8772a', '#ffc93a'
    k.add(beam(1.5, 0.44, 0.62, 0.02, 1), 'son', TIM, at((0, 0.3, 0)))
    for y in (0.11, 0.49): k.add(beam(1.56, 0.06, 0.68, 0.012, 1), 'vang', VANG_, at((0, y, 0)))
    for x in (-0.76, 0.76):
        for z in (-0.32, 0.32): k.add(beam(0.07, 0.5, 0.07, 0.012, 1), 'vang', VANG_, at((x, 0.29, z)))
    for x in (-0.6, 0.6): [k.add(ball((0.07, 0.06, 0.07), 2), 'go', GO3, at((x, 0.03, z))) for z in (-0.2, 0.2)]
    # chữ W vàng trước mặt hòm và hai ngôi sao
    P_ = [(-0.2, 0.4), (-0.1, 0.2), (0.0, 0.35), (0.1, 0.2), (0.2, 0.4)]
    for a, b in zip(P_, P_[1:]): k.add(ong([(a[0], a[1], 0.325), (b[0], b[1], 0.325)], [0.028, 0.028], 8), 'den', '#ffd257')
    for s in (-1, 1): [k.add(ong([(s * 0.48, 0.3, 0.32), (s * 0.48 + cos(a) * 0.1, 0.3 + sin(a) * 0.1, 0.32)], [0.035, 0.004], 6), 'den', '#ffd257') for a in (pi / 2 + i * 2 * pi / 5 for i in range(5))]
    M_ = ('#d9422e', '#2f8fd0', '#f0b52e', '#2f9a5a', '#e0559a', '#e8772a')
    for i, (x, z, h, n) in enumerate(((-0.55, -0.08, 0.62, -0.2), (-0.32, 0.1, 0.74, -0.1), (-0.08, -0.1, 0.92, 0.03), (0.17, 0.08, 0.7, 0.08), (0.4, -0.08, 0.82, 0.16), (0.6, 0.1, 0.58, 0.26))):
        q = at((x, 0.46, z), (0.0, 0, -n)); c = M_[i]; r = 0.085 + 0.01 * (i % 2)
        k.add(lathe([(r * 0.96, 0.0), (r, 0.02), (r, h * 0.66), (r * 0.98, h * 0.67)], 16), 'men', c, q)
        for y in (0.2, 0.42): k.add(lathe([(r * 1.04, h * y), (r * 1.05, h * (y + 0.05)), (r * 1.04, h * (y + 0.1))], 16), 'men', '#fff0d2', q)
        k.add(lathe([(r * 1.35, h * 0.66), (r * 1.3, h * 0.69), (0.0, h * 0.66 + r * 2.9)], 16), 'men', VANG_ if i % 2 else CAM, q)
        k.add(ong([(0, h * 0.02, r), (0.02, -0.05, r + 0.03), (0.05, -0.1, r + 0.02)], [0.009] * 3, 5), 'go', '#8a6238', q)
    k.add(ong([(0.78, 0.4, 0.1), (0.9, 0.24, 0.16), (0.95, 0.06, 0.24), (0.84, 0.03, 0.36), (0.98, 0.03, 0.46)], [0.016] * 5, 7), 'go', '#c9a26a'); k.add(ball((0.035, 0.035, 0.035), 2), 'den', '#ffb347', at((0.98, 0.04, 0.46)))
    return xong(k)


def tre(k, a, b, r=0.045, c='#d9a64c', dot=4):
    """Ống tre có mắt."""
    a, b = np.array(a, float), np.array(b, float); k.add(X.ong([a, (a + b) / 2, b], r, 9), 'go', c, vary=0.06)
    for i in range(dot + 1): p = a + (b - a) * i / dot; k.add(X.vanh([(r, -0.012), (r * 1.22, -0.006), (r * 1.22, 0.006), (r, 0.012)], 10), 'go', '#b9822f', X.truc(p, *(lambda d: (np.cross(d, (0.3, 0.2, 1)) / np.linalg.norm(np.cross(d, (0.3, 0.2, 1))), d))((b - a) / np.linalg.norm(b - a))))


TEN = ('conghoa', 'duhe', 'thapbi', 'caythong', 'phaohoa')
H.main, H.A = H.main_, _A
H.GOC = {n: 6.0 * (i + 1) for i, n in enumerate(TEN)}
H.XOAY = {}
H.GOC_MAU = {'conghoa': 0.66}
H.GIU = set(TEN)
H.NHOM = tuple((n, globals()[n]) for n in TEN)
H.CHE = H.AO = {n: [n] for n in TEN}
H.XEM = {n: [n] for n in TEN}
H.RA = 'nuong-hoimua'
if H.A[0] == 'xem':
    if H.A[2] == 'tat': H.XEM = {'tat': list(TEN)}; H.GOC = {n: (i % 2) * 2.6 - 1.2 for i, n in enumerate(TEN)}; Z = {n: (i // 2) * 2.6 - 3.0 for i, n in enumerate(TEN)}
    else: H.GOC = {n: 0.2 for n in TEN}; Z = {n: 0.0 for n in TEN}
    def nhom(ten): k = Nhom(ten); k.O = at((H.GOC[ten], 0, Z[ten])); k.T = k.O; return k
H.main()
