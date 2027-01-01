# Đồ Tết. BO=tet: con dê của cụ Aberforth, chân dê, cá chép giấy (chỉ tải trong mười bốn ngày Tết). BO=tetqua: cây nêu bốn bậc và các món quà ở lại trại.
#   xem thử:  BO=tetqua blender -b --factory-startup -P blender/tet.py -- xem anh.png <tên | tat> [khoảng cách]
#   xuất:     bash blender/nuong.sh tet tetqua
import math
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hangsoc as H  # noqa: E402
_A, H.main_, H.main = H.A, H.main, lambda: None
import vuon as V  # noqa: E402,F401  (chỉ mượn các hàm dựng, không chạy)
from hangsoc import huong, B, GO, GO2, GO3, pick, rr  # noqa: E402
from khoi import grid, Nhom, at, ball, beam, lathe  # noqa: E402
from vuon import ong  # noqa: E402
import bocu as X  # noqa: E402

pi, sin, cos = math.pi, math.sin, math.cos
DO, DO2, DO3, VG, VG2 = '#cf2a20', '#b41f1a', '#e23b2a', '#f0b93a', '#d99a24'
TRE = ('#a9b84a', '#9dae42', '#b5c256'); LA = ('#5f9a38', '#74ad3f', '#4b8431'); LADONG = ('#4f7a2c', '#5b8a34', '#44702a')


def nhom(ten): k = Nhom(ten); k.O = at((H.GOC[ten], 0, 0)); k.T = k.O; return k
def xong(k): k.T = np.eye(4); return k


def long_do(k, T, r=0.17, c=DO3):
    """Đèn lồng tròn vải đỏ, gân nổi, chóp và tua vàng. T là tâm đèn."""
    n = 12; k.add(lathe([(r * a, r * b) for a, b in ((0.42, -0.8), (0.74, -0.62), (0.95, -0.3), (1.0, 0.0), (0.95, 0.3), (0.74, 0.62), (0.42, 0.8))], n * 4, lambda a, i: r * 0.035 * (abs(sin(a * n / 2)) ** 0.7 - 0.6)), 'den', c, T, vary=0.02)
    for s in (-1, 1): k.add(lathe([(r * 0.46, 0.0), (r * 0.48, r * 0.05), (r * 0.44, r * 0.2), (0.0, r * 0.21)], 18), 'vang', VG, T @ at((0, s * r * 0.76, 0), (0 if s > 0 else pi, 0, 0)))
    k.add(ong([(0, r * 0.95, 0), (0, r * 1.35, 0)], [r * 0.05] * 2, 5), 'vang', VG2, T)
    k.add(ball((r * 0.13, r * 0.13, r * 0.13), 2), 'men', VG, T @ at((0, -r * 1.06, 0)))
    for i in range(9): a = i * 2 * pi / 9; k.add(ong([(cos(a) * r * 0.05, -r * 1.1, sin(a) * r * 0.05), (cos(a) * r * 0.1, -r * 1.5, sin(a) * r * 0.1), (cos(a) * r * 0.13, -r * 1.95, sin(a) * r * 0.13)], [r * 0.05, r * 0.05, r * 0.03], 4), 'bao', pick((VG, VG2, '#f6cc5a')), T)


def la_tre(k, p, d, L=0.2):
    d = np.asarray(d, float); d = d / np.linalg.norm(d); M = X.truc(p, d, (rr(0.5), 1, rr(0.5))); w = L * 0.13
    for s in (1, -1): k.add(huong(([(x, y + s * 0.0015, z) for x, y, z in ((0, 0, 0), (L * 0.35, 0.012, w), (L * 0.75, -0.01, w * 0.7), (L, -0.05, 0), (L * 0.75, -0.01, -w * 0.7), (L * 0.35, 0.012, -w), (L * 0.5, 0.025, 0))], [[6, i, i + 1] if i < 5 else [6, 5, 0] for i in range(6)]), (0, s, 0)), 'bao', pick(LA), M)


# ---- cây nêu: thân tre, bốn bậc đồ treo cùng một gốc
NGON = [(0, -0.05, 0), (0.015, 0.7, 0.0), (0.02, 1.5, 0.0), (0.05, 2.3, 0.01), (0.13, 2.95, 0.02), (0.32, 3.45, 0.03), (0.6, 3.72, 0.05), (0.86, 3.74, 0.07)]


def tren(t):
    P = np.array(NGON); L = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]); return np.array([np.interp(t * L[-1], L, P[:, i]) for i in range(3)])


def neu():
    k = nhom('neu')
    for i in range(11): a = i * 0.571 + rr(0.1); r = 0.2 + rr(0.03); k.add(ball((0.075 + rr(0.02), 0.06 + rr(0.015), 0.07 + rr(0.02)), 2, 1, 0.16), 'dasach', pick(('#b3aa9a', '#9d9585', '#c2b9a6')), at((r * cos(a), 0.035, r * sin(a)), (0, a, 0)))
    k.add(ball((0.19, 0.09, 0.19), 3, 1, 0.12), 'bao', '#7a5532', at((0, 0.03, 0)))
    ts = np.linspace(0, 1, 34); R = lambda t: 0.056 * (1 - 0.66 * t) + 0.004
    k.add(ong([tuple(tren(t)) for t in ts], [R(t) for t in ts], 10), 'go', '#a9b84a', vary=0.04)
    for t in np.linspace(0.05, 0.97, 13): p, q = tren(t), tren(min(1, t + 0.01)); d = (q - p) / np.linalg.norm(q - p); k.add(X.vanh([(R(t), -0.012), (R(t) * 1.28, -0.006), (R(t) * 1.28, 0.006), (R(t), 0.012)], 12), 'go', '#7f8f34', X.truc(p, np.cross(d, (0.3, 0.2, 1)), d))
    # vải đỏ quấn thân, nơ và bùa giấy vàng
    k.add(X.vanh([(0.055, -0.1), (0.072, -0.095), (0.072, 0.095), (0.055, 0.1)], 18), 'bao', DO, at((0.018, 1.02, 0))); k.add(X.vanh([(0.07, -0.014), (0.079, -0.01), (0.079, 0.01), (0.07, 0.014)], 18), 'vang', VG, at((0.018, 1.02, 0)))
    for s in (-1, 1): k.add(ball((0.07, 0.042, 0.026), 2), 'bao', DO3, at((0.018 + s * 0.06, 1.02, 0.075), (0, 0, s * 0.45))); k.add(ong([(0.018, 1.01, 0.08), (0.018 + s * 0.05, 0.9, 0.095), (0.018 + s * 0.085, 0.74, 0.085)], [0.02, 0.022, 0.012], 5), 'bao', DO)
    k.add(ball((0.024, 0.024, 0.02), 2), 'bao', DO2, at((0.018, 1.02, 0.092)))
    # nhánh nhỏ và lá ở ngọn
    for t, s, L in ((0.62, 1, 0.3), (0.68, -1, 0.34), (0.75, 1, 0.34), (0.8, -1, 0.3), (0.86, 1, 0.26), (0.9, -1, 0.26), (0.95, 1, 0.2)):
        p = tren(t); e = p + np.array([s * 0.1 + 0.12, 0.16, s * L * 0.7]); k.add(ong([tuple(p), tuple((p + e) / 2 + np.array([0, 0.04, 0])), tuple(e)], [0.013, 0.01, 0.006], 5), 'go', '#8a9a3a')
        for j in range(7): q = p + (e - p) * (0.35 + 0.65 * j / 6); la_tre(k, q, (rr(1.2) + 0.25, 0.15 + rr(0.9), s * 0.4 + rr(1.4)), 0.2 + rr(0.06))
    for j in range(12): la_tre(k, tren(0.985), (0.8 + rr(0.8), rr(1.3), rr(1.7)), 0.23 + rr(0.06))
    return xong(k)


def neuden():
    k = nhom('neuden')
    for y, s, r in ((2.42, 1, 0.19), (1.72, -1, 0.17)):
        p = np.array([0.05 if y > 2 else 0.025, y, 0.01]); e = p + np.array([s * 0.5, 0.07, 0.06]); k.add(ong([tuple(p - np.array([s * 0.09, 0.01, 0.01])), tuple(p), tuple(e)], [0.018, 0.019, 0.013], 7), 'go', '#8a9a3a'); k.add(ong([tuple(e - np.array([s * 0.05, 0, 0])), tuple(e - np.array([s * 0.05, 0.12, 0]))], [0.006] * 2, 4), 'rom', '#c9973a'); long_do(k, at(e - np.array([s * 0.05, 0.12 + r * 1.3, 0])), r)
    return xong(k)


def neuchuong():
    """Vòng tre treo ở ngọn, khánh đất nung và chuông đồng lủng lẳng."""
    k = nhom('neuchuong'); c = tren(0.93) + np.array([0.02, -0.52, 0.0]); n = tren(0.93)
    k.add(ong([(c[0] + 0.21 * cos(a), c[1], c[2] + 0.21 * sin(a)) for a in np.linspace(0, 2 * pi, 25)], [0.016] * 25, 6), 'go', '#c9a24a')
    for i in range(5):
        a = i * 2 * pi / 5 + 0.3; p = c + np.array([0.21 * cos(a), 0, 0.21 * sin(a)]); k.add(ong([tuple(n), tuple(p)], [0.005, 0.005], 4), 'rom', '#d9b878'); L = 0.12 + 0.05 * (i % 2); k.add(ong([tuple(p), tuple(p - np.array([0, L, 0]))], [0.005] * 2, 4), 'rom', '#d9b878'); q = at(p - np.array([0, L + 0.1, 0]))
        if i % 2: k.add(lathe([(0.0, 0.1), (0.022, 0.098), (0.036, 0.07), (0.042, 0.02), (0.056, 0.0)][::-1], 16), 'vang', '#c98f30', q); k.add(ball((0.014, 0.02, 0.014), 1), 'sat', '#5a4a30', q @ at((0, -0.01, 0)))
        else: k.add(beam(0.1, 0.1, 0.016, 0.02, 2), 'men', '#b5532c', q @ at((0, 0.045, 0), (0, a, 0.785))); k.add(ball((0.018, 0.018, 0.014), 1), 'vang', VG, q @ at((0, 0.045, 0.0)))
    return xong(k)


def ca(k, T, L=0.5, c=DO3, giay='bao'):
    """Cá chép giấy: thân gấp nếp, vảy vàng, đuôi xòe. Đầu hướng +x."""
    M = lambda *a: T @ at(*a)
    P = [(-0.36, 0.05, 0.03), (-0.22, 0.13, 0.07), (0.0, 0.2, 0.11), (0.2, 0.19, 0.12), (0.36, 0.13, 0.09), (0.46, 0.05, 0.04)]; n = 14
    Vv = [(x * L, sin(a) * h * L, cos(a) * w * L) for x, h, w in P for a in (j / n * 2 * pi for j in range(n))]; F = [[i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j] for i in range(len(P) - 1) for j in range(n)] + [list(range(n))[::-1], [(len(P) - 1) * n + j for j in range(n)]]
    v = sum(np.dot(Vv[q[0]], np.cross(Vv[q[i]], Vv[q[i + 1]])) for q in F for i in range(1, len(q) - 1)); k.add((Vv, F if v > 0 else [q[::-1] for q in F]), giay, c, T, vary=0.02)
    for s in (-1, 1):
        for i in range(4):
            for j in range(3): x = (-0.16 + i * 0.12) * L; y = (0.1 - j * 0.09 - (i % 2) * 0.03) * L; w = (0.075 + 0.035 * (1 - abs(i - 2) / 2)) * L * math.sqrt(max(0.1, 1 - (y / (0.21 * L)) ** 2)); k.add(ball((0.05 * L, 0.036 * L, 0.012 * L), 1), giay, pick((VG, '#f7cf62')), M((x, y, s * (w + 0.012 * L))))
        k.add(ball((0.05 * L, 0.05 * L, 0.02 * L), 2), 'men', '#fff6e0', M((0.33 * L, 0.05 * L, s * 0.088 * L))); k.add(ball((0.024 * L, 0.03 * L, 0.012 * L), 1), 'men', '#2a1a12', M((0.345 * L, 0.05 * L, s * 0.104 * L)))
        k.add(ball((0.1 * L, 0.02 * L, 0.055 * L), 2), giay, VG, M((0.12 * L, -0.1 * L, s * 0.15 * L), (s * 0.6, s * 0.7, 0))); k.add(ong([tuple((M((0.43 * L, 0.0, s * 0.03 * L)))[:3, 3]), tuple((M((0.5 * L, -0.06 * L, s * 0.07 * L)))[:3, 3]), tuple((M((0.5 * L, -0.12 * L, s * 0.09 * L)))[:3, 3])], [0.009 * L, 0.007 * L, 0.004 * L], 4), giay, VG)
        for q in (-1, 1): k.add(huong(([(-0.34 * L, 0, 0), (-0.52 * L, q * 0.2 * L, 0.02 * L * s), (-0.72 * L, q * 0.25 * L, 0), (-0.6 * L, q * 0.06 * L, 0.01 * L * s)], [[0, 1, 2, 3]]), (0, 0, s)), giay, VG if q > 0 else '#f7cf62', T)
        k.add(huong(([(-0.12 * L, 0.15 * L, 0), (-0.06 * L, 0.32 * L, 0.012 * L * s), (0.1 * L, 0.36 * L, 0), (0.2 * L, 0.19 * L, 0)], [[0, 1, 2, 3]]), (0, 0, s)), giay, VG, T)


def neuca():
    k = nhom('neuca')
    for p, q, L, c, g in ((tren(0.86), tren(0.86) + np.array([0.0, -0.42, 0.16]), 0.52, DO3, 0.5), (np.array([-0.4, 2.98, 0.06]), np.array([-0.4, 2.62, 0.08]), 0.42, '#f08a2c', -0.4)): k.add(ong([tuple(p), tuple(q + np.array([0, L * 0.2, 0]))], [0.006] * 2, 4), 'rom', '#d9b878'); ca(k, at(q, (0, g, -0.12)), L, c)
    k.add(ong([(0.2, 2.86, 0.0), (0.1, 2.88, 0.01), (-0.44, 3.0, 0.06)], [0.016, 0.016, 0.01], 7), 'go', '#8a9a3a')
    return xong(k)


def neuphao():
    """Dây pháo giấy đỏ rủ dọc thân."""
    k = nhom('neuphao'); x0, y0 = 0.05, 2.15; k.add(ong([(x0, y0 + 0.12, 0.05), (x0 + 0.03, y0, 0.12), (x0 + 0.02, 1.22, 0.13)], [0.009] * 3, 5), 'rom', '#c9973a')
    for i in range(15):
        y = y0 - 0.03 - i * 0.062
        for s in (-1, 1): a = s * (0.75 + rr(0.25)); M = at((x0 + 0.02 + s * 0.055, y, 0.13 + rr(0.03)), (rr(0.4), 0, a)); k.add(lathe([(0.0, -0.056), (0.024, -0.054), (0.024, 0.054), (0.0, 0.056)], 9), 'bao', pick((DO, DO3, DO2)), M); [k.add(X.vanh([(0.0235, u - 0.007), (0.027, u - 0.005), (0.027, u + 0.005), (0.0235, u + 0.007)], 9), 'vang', VG, M) for u in (-0.04, 0.04)]
    k.add(ball((0.055, 0.075, 0.055), 2), 'bao', DO2, at((x0 + 0.02, 1.17, 0.13))); k.add(X.vanh([(0.05, -0.012), (0.06, -0.008), (0.06, 0.008), (0.05, 0.012)], 14), 'vang', VG, at((x0 + 0.02, 1.19, 0.13)))
    for i in range(8): a = i * pi / 4; k.add(ong([(x0 + 0.02 + cos(a) * 0.02, 1.11, 0.13 + sin(a) * 0.02), (x0 + 0.02 + cos(a) * 0.04, 0.96, 0.13 + sin(a) * 0.04)], [0.009, 0.006], 4), 'bao', pick((VG, VG2)))
    return xong(k)


# ---- quà mốc Lộc
def dentet():
    """Cọc gỗ uốn móc, đèn lồng đỏ."""
    k = nhom('dentet'); k.add(lathe([(0.17, 0.0), (0.17, 0.05), (0.12, 0.09), (0.07, 0.12)], 8), 'dasach', '#b3aa9a'); X.uon(k, [(-0.1, 0.05, 0), (-0.1, 0.5, 0), (-0.1, 1.0, 0), (-0.07, 1.26, 0), (0.03, 1.4, 0), (0.14, 1.39, 0), (0.2, 1.3, 0)], 0.075, 0.07, '#8e3a22', bev=0.02, wob=0.005)
    for y in (0.24, 0.98): k.add(beam(0.09, 0.045, 0.085, 0.01, 1), 'vang', VG2, at((-0.1, y, 0)))
    k.add(ong([(0.17, 1.33, 0), (0.17, 1.17, 0)], [0.008] * 2, 5), 'vang', VG2); long_do(k, at((0.17, 0.9, 0)), 0.205); k.add(ball((0.03, 0.03, 0.03), 2), 'vang', VG, at((0.2, 1.29, 0))); return xong(k)


def chau(k, r, h, c, vien, y=0.0):
    k.add(lathe([(r * a, h * b + y) for a, b in ((0.62, 0.0), (0.66, 0.04), (0.92, 0.42), (1.0, 0.78), (0.94, 0.9), (1.06, 0.93), (1.08, 1.0), (0.94, 1.0), (0.88, 0.9))], 30), 'men', c); [k.add(X.vanh([(r * a, h * b - 0.01 + y), (r * a + 0.012, h * b - 0.006 + y), (r * a + 0.012, h * b + 0.006 + y), (r * a, h * b + 0.01 + y)], 30), 'men', vien) for a, b in ((0.76, 0.2), (0.985, 0.74))]; k.add(lathe([(r * 0.9, h * 0.9 + y), (0.0, h * 0.93 + y)], 20), 'bao', '#5b381f')


def quat():
    """Chậu quất tán chóp trĩu quả."""
    k = nhom('quat'); chau(k, 0.25, 0.32, '#e9eef2', '#2f5fa8')
    for i in range(7): a = i * 0.9; k.add(ball((0.03, 0.03, 0.012), 1), 'men', '#2f5fa8', at((cos(a) * 0.235, 0.17, sin(a) * 0.235), (0, pi / 2 - a, 0)))
    k.add(ong([(0, 0.26, 0), (0.01, 0.42, 0), (0, 0.6, 0)], [0.035, 0.03, 0.02], 8), 'go', '#6b4a2a'); y0, y1, R0 = 0.4, 1.36, 0.36
    for q, (y, r) in enumerate(((0.52, 0.31), (0.72, 0.28), (0.92, 0.225), (1.1, 0.16), (1.25, 0.09))): k.add(ball((r, 0.15, r), 3, 1, 0.14, 4), 'bao', '#3f7a2c', at((0, y, 0)), vary=0.04)
    for i in range(230):
        t = X.R.random() ** 1.25; y = y0 + (y1 - y0) * t; r = R0 * (1 - t) ** 0.8 + 0.03; a = i * 2.399; p = (cos(a) * r, y, sin(a) * r); X.la_bau(k, X.truc(p, (cos(a) + rr(1.1), 0.5 + rr(1.0), sin(a) + rr(1.1)), (rr(0.6), 1, rr(0.6))), 0.095 + rr(0.03), 0.045, pick(('#4f8f34', '#5da03c', '#417c2c', '#6bae45')))
    for i in range(64): t = X.R.random() ** 1.1; y = y0 + 0.02 + (y1 - y0 - 0.1) * t; r = R0 * (1 - t) ** 0.8 + 0.045; a = i * 2.399 + 0.7; c = pick(('#f58a1e', '#f79a2c', '#ee7a16', '#fbb03c')); k.add(ball((0.036, 0.034, 0.036), 2), 'men', c, at((cos(a) * r, y, sin(a) * r)), vary=0.03)
    k.add(X.vanh([(0.268, -0.02), (0.278, -0.014), (0.278, 0.014), (0.268, 0.02)], 28), 'bao', DO, at((0, 0.265, 0))); H.no_do_(k, at((0, 0.265, 0.28)), 1.0); return xong(k)


CHU = {'T': [[(-1, 1), (1, 1)], [(0, 1), (0, -1)]], 'E': [[(0.9, 1), (-0.8, 1), (-0.8, -1), (0.9, -1)], [(-0.8, 0.05), (0.6, 0.05)]], 'V': [[(-1, 1), (0, -1), (1, 1)]], 'U': [[(-0.85, 1), (-0.85, -0.45), (-0.4, -1), (0.4, -1), (0.85, -0.45), (0.85, 1)]], 'I': [[(0, 1), (0, -1)]], 'N': [[(-0.85, -1), (-0.85, 1), (0.85, -1), (0.85, 1)]], 'H': [[(-0.85, 1), (-0.85, -1)], [(0.85, 1), (0.85, -1)], [(-0.85, 0.05), (0.85, 0.05)]], 'A': [[(-1, -1), (0, 1), (1, -1)], [(-0.6, -0.3), (0.6, -0.3)]], 'M': [[(-1, -1), (-0.9, 1), (0, -0.4), (0.9, 1), (1, -1)]], 'P': [[(-0.8, -1), (-0.8, 1), (0.4, 1), (0.85, 0.6), (0.4, 0.05), (-0.8, 0.05)]], 'C': [[(0.9, 0.6), (0.3, 1), (-0.5, 0.95), (-0.9, 0.3), (-0.9, -0.4), (-0.4, -1), (0.4, -1), (0.9, -0.6)]],
       '^': [[(-0.55, 1.35), (0, 1.75), (0.55, 1.35)]], '/': [[(0.35, 1.45), (0.75, 1.95)]], '`': [[(0.1, 1.45), (-0.4, 1.9)]], "'": [[(-0.1, 1.4), (0.35, 1.9)]]}


def chu(k, T, x, y, r, dau, w=None):
    """Một chữ viết nét tròn mạ vàng, dấu đi kèm: 'E^/' là Ế."""
    for q in dau: [k.add(ong([(x + a * r * (w or 0.72), y + b * r, 0.016) for a, b in P], [r * 0.17] * len(P), 6), 'vang', '#f9d873', T) for P in CHU[q]]


def cuon(k, T, w, h, vong=True):
    """Cuốn giấy đỏ viền vàng. T: tâm, mặt hướng +z."""
    k.add(beam(w, h, 0.016, 0.004, 3), 'bao', DO, T, vary=0.02); [k.add(beam(w * 0.9, 0.013, 0.022, 0.003, 1), 'vang', VG, T @ at((0, s * (h * 0.5 - 0.035), 0))) for s in (-1, 1)]; [k.add(beam(h - 0.07, 0.013, 0.022, 0.003, 1), 'vang', VG, T @ at((s * w * 0.45, 0, 0), (0, 0, pi / 2))) for s in (-1, 1)]
    if vong:
        for s in (-1, 1): k.add(ong([(-w * 0.58, s * h * 0.5, 0), (w * 0.58, s * h * 0.5, 0)], [0.022, 0.022], 9), 'go', '#7a2f1c', T); [k.add(ball((0.026, 0.026, 0.026), 2), 'vang', VG, T @ at((q * w * 0.6, s * h * 0.5, 0))) for q in (-1, 1)]


def caudoi():
    """Cổng nhà mái ngói nhỏ treo đôi câu đối: Tết vui, Nhà ấm; bức hoành đề chữ Phúc."""
    k = nhom('caudoi'); G = '#8e3a22'
    for s in (-1, 1): X.van(k, (s * 0.58, 0.0, 0), (s * 0.58, 1.6, 0), 0.105, 0.105, G, (0, 0, 1), n=4, wob=0.005, bev=0.014); k.add(beam(0.2, 0.1, 0.2, 0.02, 1), 'dasach', '#b3aa9a', at((s * 0.58, 0.05, 0))); k.add(beam(0.12, 0.05, 0.12, 0.01, 1), 'vang', VG2, at((s * 0.58, 1.47, 0))); X.van(k, (s * 0.58, 1.6, -0.24), (s * 0.58, 1.6, 0.24), 0.07, 0.07, G, bev=0.01, wob=0.003)
    X.van(k, (-0.78, 1.56, 0), (0.78, 1.56, 0), 0.09, 0.1, G, bev=0.014, wob=0.004); X.van(k, (-0.8, 1.86, 0), (0.8, 1.86, 0), 0.08, 0.08, G, bev=0.01, wob=0.003); [X.van(k, (s * 0.58, 1.58, 0), (s * 0.58, 1.86, 0), 0.07, 0.07, G, (0, 0, 1), bev=0.01, wob=0.003) for s in (-1, 1)]
    for s in (-1, 1): X.lop_van(k, (-0.88, 1.91, s * 0.02), (1, 0, 0), (0, -0.62, s * 0.78), 1.76, 0.36, 3, 13, X.NGOI_CAM, t=0.03)
    k.add(ong([(-0.93, 1.955, 0), (-0.5, 1.94, 0), (0.5, 1.94, 0), (0.93, 1.955, 0)], [0.045] * 4, 10), 'ngoi', '#a5472a'); [k.add(ong([(s * 0.9, 1.95, 0), (s * 1.0, 2.0, 0), (s * 1.03, 2.08, 0)], [0.042, 0.034, 0.012], 8), 'ngoi', '#a5472a') for s in (-1, 1)]
    for s, L in ((-1, ('T', 'E^/', 'T', 'V', 'U', 'I')), (1, ('N', 'H', 'A`', 'A^/', 'M'))):
        M = at((s * 0.37, 0.82, 0.08)); cuon(k, M, 0.27, 1.06); W = [1.55 if '/' in q or '^' in q else 1.35 if len(q) > 1 else 1.0 for q in L]; b = 0.92 / sum(W); y = 0.46
        for q, w in zip(L, W): y -= w * b; chu(k, M, 0, y + b * 0.5, 0.05, q)
    M = at((0, 1.36, 0.1), (-0.12, 0, 0)); cuon(k, M, 0.44, 0.2, False); [chu(k, M, -0.15 + i * 0.1, -0.012, 0.045, q, 0.66) for i, q in enumerate(('P', 'H', 'U/', 'C'))]
    for s in (-1, 1): k.add(ong([(s * 0.37, 1.56, 0.05), (s * 0.37, 1.37, 0.05)], [0.006] * 2, 4), 'rom', '#d9b878'); k.add(ong([(s * 0.78, 1.56, 0.02), (s * 0.78, 1.42, 0.02)], [0.006] * 2, 4), 'rom', '#d9b878'); long_do(k, at((s * 0.78, 1.28, 0.02)), 0.11)
    return xong(k)


def nguqua():
    """Mâm ngũ quả: chuối, bưởi, thanh long, hồng, quất, hai cây nến trên bàn phủ vải đỏ."""
    k = nhom('nguqua'); w, d, h = 1.14, 0.58, 0.5
    for sx in (-1, 1):
        for sz in (-1, 1): X.van(k, (sx * (w / 2 - 0.07), 0, sz * (d / 2 - 0.06)), (sx * (w / 2 - 0.05), h, sz * (d / 2 - 0.05)), 0.075, 0.075, '#7a3a20', (0, 0, 1), bev=0.012)
    for i in range(4): z = -d / 2 + (i + 0.5) * d / 4; X.van(k, (-w / 2, h, z), (w / 2, h, z), d / 4 * 0.97, 0.05, pick(('#8e4526', '#9a4d2c')), bev=0.008)
    f = lambda u, v: (-w / 2 - 0.012 + u * (w + 0.024), h + 0.044 - max(0, v - 0.3) * 0.44 - (0.03 * abs(sin(u * 5 * pi)) if v > 0.95 else 0), 0.04 + min(v, 0.3) / 0.3 * (d / 2 - 0.005) + 0.012 * sin(u * 22) * (v > 0.3))
    for s in (1, -1): k.add(huong(grid(f, 30, 10), (0, 0.4 * s, s)), 'bao', DO if s > 0 else DO2, vary=0.02)
    for i in range(16): u = (i + 0.5) / 16; x, y, z = f(u, 1.0); k.add(ong([(x, y + 0.01, z), (x, y - 0.055, z + 0.004)], [0.012, 0.006], 4), 'bao', VG)
    k.add(ong([f(u, 0.86)[:2] + (f(u, 0.86)[2] + 0.006,) for u in np.linspace(0, 1, 31)], [0.01] * 31, 4), 'bao', VG)
    y = h + 0.044; k.add(lathe([(0.13, 0.0), (0.09, 0.03), (0.07, 0.07), (0.16, 0.1), (0.3, 0.125), (0.335, 0.16), (0.31, 0.16), (0.0, 0.13)], 34), 'vang', '#c98f30', at((0, y, -0.02)))
    T = at((0, y + 0.15, -0.02))
    for i in range(9): a = -1.15 + i * 0.29; b = -0.09 + rr(0.02); P = [(0.02 * a, 0.0, -0.1), (0.13 * a, 0.09, -0.13), (0.2 * a, 0.21, -0.1), (0.21 * a, 0.33 - 0.03 * abs(a), -0.02)]; k.add(ong(P, [0.022, 0.04, 0.038, 0.012], 7), 'men', pick(('#8fb83a', '#a9c444', '#7fae34')), T)
    k.add(ball((0.13, 0.135, 0.13), 3, 1, 0.03), 'men', '#c8c94a', T @ at((-0.06, 0.12, 0.05))); k.add(ong([(-0.06, 0.25, 0.05), (-0.055, 0.29, 0.055)], [0.014, 0.01], 5), 'go', '#6b4a2a', T); [X.la_bau(k, T @ X.truc((-0.055, 0.28, 0.055), (cos(a), 0.4, sin(a)), (0, 1, 0)), 0.12, 0.05, pick(('#4f8f34', '#5da03c'))) for a in (0.4, 2.6)]
    k.add(ball((0.085, 0.105, 0.085), 3), 'men', '#e0357a', T @ at((0.16, 0.09, 0.06), (0, 0, -0.4))); [k.add(huong(([(0, 0, 0.02), (0, 0.0, -0.02), (0.075, 0.03, 0)], [[0, 1, 2]]), (0, q, 0)), 'bao', '#7cc04a', T @ at((0.16, 0.09, 0.06), (0, 0, -0.4)) @ at((cos(a) * 0.07, -0.05 + j * 0.05, sin(a) * 0.07), (0, -a, 0.6))) for j in range(4) for a in (i * 1.57 + j * 0.8 for i in range(4)) for q in (1, -1)]
    for x, z in ((-0.2, 0.12), (-0.08, 0.2), (0.05, 0.2)): X.tao(k, (x, 0.05, z), 0.062, pick(('#e8642a', '#dd5320')), T)
    for i in range(12): a = i * 2.399; r = 0.245 + rr(0.03); k.add(ball((0.034,) * 3, 2), 'men', pick(('#f58a1e', '#f79a2c', '#fbb03c')), T @ at((cos(a) * r, 0.02, abs(sin(a)) * r * 0.9 + 0.02)))
    for s in (-1, 1): k.add(lathe([(0.055, 0.0), (0.05, 0.02), (0.02, 0.04), (0.018, 0.09), (0.04, 0.11)], 14), 'vang', VG2, at((s * 0.46, y, 0.02))); k.add(lathe([(0.024, 0.1), (0.022, 0.28), (0.0, 0.285)], 10), 'men', DO3, at((s * 0.46, y, 0.02))); k.add(ball((0.016, 0.038, 0.016), 2), 'den', '#ffd257', at((s * 0.46, y + 0.32, 0.02)))
    return xong(k)


def banh(k, T, s=0.24, lech=0.0):
    """Một cái bánh chưng: lá dong gấp nếp, lạt tre buộc ô vuông. T: tâm đáy."""
    h = s * 0.42; k.add(beam(s, h, s, 0.02, 3, 0, 0.004), 'bao', pick(LADONG), T @ at((0, h / 2, 0), (0, lech, 0)), vary=0.05); k.add(beam(s * 0.99, 0.006, s * 0.36, 0.002, 2), 'bao', '#6a9a3e', T @ at((0, h + 0.002, s * 0.12), (0, lech, 0)))
    for u in (-0.22, 0.22):
        for g in (0, pi / 2): M = T @ at((0, h / 2, 0), (0, lech + g, 0)); [k.add(beam(s * 1.035, 0.008, 0.014, 0.003, 1), 'rom', '#e8d48a', M @ at((0, q * (h / 2 + 0.005), u * s))) for q in (-1, 1)]; [k.add(beam(h * 1.06, 0.008, 0.014, 0.003, 1), 'rom', '#e8d48a', M @ at((q * (s / 2 + 0.004), 0, u * s), (0, 0, pi / 2))) for q in (-1, 1)]


def noibanh():
    """Nồi bánh chưng trên ba hòn gạch: củi cháy, đòn bánh vừa vớt, bó củi khô."""
    k = nhom('noibanh'); c = (-0.12, 0, -0.08); O_ = at(c)
    for i in range(3): a = i * 2 * pi / 3 + 0.5; [k.add(beam(0.24, 0.09, 0.14, 0.012, 1), 'dasach', pick(('#b0583a', '#a44e32', '#bc6644')), O_ @ at((cos(a) * 0.33, 0.045 + j * 0.092, sin(a) * 0.33), (0, -a + j * 0.2, 0))) for j in range(2)]
    k.add(lathe([(0.42, 0.0), (0.4, 0.018), (0.0, 0.02)], 22), 'bao', '#4a4038', O_)
    for i in range(6): a = i * 1.05 + 0.2; X.van(k, (c[0] + cos(a) * 0.5, 0.05, c[2] + sin(a) * 0.5), (c[0] + cos(a) * 0.06, 0.1, c[2] + sin(a) * 0.06), 0.075, 0.075, pick(('#6b4426', '#7d5230', '#5a3a22')), n=2, wob=0.02)
    for i in range(11): a = i * 2.399; r = 0.05 * math.sqrt(i) + 0.03; h = 0.2 - r * 0.35; k.add(lathe([(0.0, 0.0), (0.045, 0.03), (0.04, h * 0.5), (0.0, h)], 7), 'den', pick(('#ffb02e', '#ff8a24', '#ffd257', '#ff6a1e')), O_ @ at((cos(a) * r, 0.05, sin(a) * r), (rr(0.4), 0, rr(0.4))))
    N = O_ @ at((0, 0.19, 0)); k.add(lathe([(0.3, 0.0), (0.4, 0.03), (0.46, 0.14), (0.47, 0.42), (0.45, 0.5), (0.5, 0.52), (0.5, 0.56), (0.44, 0.56), (0.43, 0.46)], 36), 'sat', '#3c3f45', N); k.add(X.vanh([(0.468, 0.3), (0.482, 0.306), (0.482, 0.324), (0.468, 0.33)], 36), 'sat', '#5a5e66', N); k.add(lathe([(0.43, 0.46), (0.0, 0.465)], 30), 'nuoc', '#7f9a4a', N)
    for s in (-1, 1): k.add(ong([(s * 0.47, 0.42, 0.09), (s * 0.58, 0.44, 0.07), (s * 0.58, 0.44, -0.07), (s * 0.47, 0.42, -0.09)], [0.02] * 4, 7), 'sat', '#5a5e66', N)
    for x, z, a, g in ((-0.14, 0.1, 0.2, 0.25), (0.15, -0.06, -0.3, -0.2), (0.02, -0.22, 0.9, 0.15)): banh(k, N @ at((x, 0.4, z), (g, a, g * 0.6)), 0.22)
    k.add(ong([(0.2, 0.42, 0.2), (0.38, 0.72, 0.3), (0.52, 0.98, 0.36)], [0.02, 0.017, 0.015], 7), 'go', '#a9793e', N); k.add(ball((0.075, 0.03, 0.06), 2), 'go', '#b98548', N @ at((0.19, 0.45, 0.19), (0, 0, 0.8)))
    # bánh vừa vớt xếp trên mẹt tre
    M = at((0.44, 0.0, 0.42)); k.add(lathe([(0.27, 0.0), (0.3, 0.045), (0.285, 0.05), (0.26, 0.018), (0.0, 0.015)], 28), 'rom', '#d3ab5c', M); banh(k, M @ at((-0.1, 0.02, 0.03)), 0.22, 0.3); banh(k, M @ at((0.12, 0.02, -0.03)), 0.22, -0.2); banh(k, M @ at((0.01, 0.112, 0.0)), 0.22, 0.75)
    for i in range(7): x = -0.5 + (i % 4) * 0.07 - (i > 3) * -0.03; y = 0.04 + (i > 3) * 0.066; k.add(ong([(x, y, 0.22), (x + rr(0.03), y + 0.004, 0.6)], [0.036, 0.034], 7, 0.08), 'go', pick(('#8a5a34', '#9a6a40', '#7a4e2c')))
    k.add(ong([(-0.55 + 0.135 + cos(a) * 0.16, 0.075 + sin(a) * 0.085, 0.41) for a in np.linspace(0, 2 * pi, 17)], [0.012] * 17, 5), 'rom', '#c9973a'); return xong(k)


def tum(k, da, c, p, d, L, r, T=None):
    """Túm lông thuôn nhọn mọc từ p theo hướng d."""
    d = np.asarray(d, float); d = d / np.linalg.norm(d); M = X.truc(p, np.cross(d, (0.31, 0.12, 0.94)), d); k.add(lathe([(r * 0.5, -0.1 * L), (r * 0.95, 0.12 * L), (r, 0.38 * L), (r * 0.62, 0.74 * L), (0.0, L)], 8), da, c, M if T is None else T @ M, vary=0.025)


def de_(k, da, da2, sung, mom, mat_='men', chan=True, no=True):
    """Con dê đứng, đầu hướng +x. da: mã chất liệu."""
    t = 0.52; A = lambda VF, c, T=None, vary=0.03: k.add(VF, da, c, T, vary=vary)
    A(ball((0.33, 0.2, 0.185), 4, 0.96, 0.05), da2, at((-0.02, t, 0))); A(ball((0.18, 0.19, 0.165), 3, 1, 0.04), da2, at((0.2, t + 0.02, 0))); A(ball((0.17, 0.18, 0.16), 3, 1, 0.04), da2, at((-0.22, t + 0.01, 0)))
    if mat_ == 'men':  # lông dài rủ hai bên sườn, xếp ba lớp so le; bờm dọc sống lưng
        for s in (-1, 1):
            for q, (y, z, L) in enumerate(((t - 0.1, 0.16, 0.17), (t - 0.02, 0.198, 0.15), (t + 0.07, 0.196, 0.14))):
                for i in range(13): x = -0.34 + i * 0.049 + q * 0.018 + rr(0.012); e = max(0.0, 1 - ((x + 0.03) / 0.42) ** 2) ** 0.5; tum(k, da, pick((da2, '#efe3cd', '#e0cfb0')), (x, y + rr(0.02), s * (z * (0.35 + 0.65 * e) - 0.012)), (-0.22 + rr(0.2), -1, s * (0.28 - 0.1 * (2 - q))), L + rr(0.03), 0.036)
        for i in range(14): x = 0.24 - i * 0.043; tum(k, da, pick((da2, '#d9c6a6', '#efe3cd')), (x, t + 0.165 - 0.05 * abs(i - 7) / 7, rr(0.03)), (-1, 0.42 + rr(0.2), rr(0.5)), 0.12 + rr(0.03), 0.034)
    A(ong([(-0.36, t + 0.09, 0), (-0.44, t + 0.2, 0.0), (-0.42, t + 0.29, 0.01)], [0.045, 0.045, 0.012], 8), da2)
    if chan: [_chan(k, at((x, t - 0.08, z)), da, da2) for x, z in CHAN]
    A(ong([(0.27, t + 0.06, 0), (0.37, t + 0.2, 0), (0.42, t + 0.33, 0)], [0.12, 0.092, 0.08], 14), da2)
    D = k.O @ (np.linalg.inv(k.O) @ k.T) @ at((0.45, t + 0.4, 0), (0, 0, -0.25)); cu = k.T; k.T = D
    A(ball((0.13, 0.085, 0.08), 3, 0.95), da2, at((0.05, 0.0, 0))); A(ball((0.075, 0.058, 0.06), 3), mom, at((0.16, -0.022, 0))); A(ball((0.03, 0.018, 0.035), 2), '#7a4a44' if mat_ == 'men' else mom, at((0.222, -0.002, 0)))
    for s in (-1, 1):
        A(ball((0.03, 0.022, 0.085), 2), da2, at((-0.02, 0.02, s * 0.115), (s * 0.35, 0.3 * s, 0)))
        k.add(ong([(-0.01, 0.07, s * 0.035), (-0.05, 0.17, s * 0.055), (-0.13, 0.25, s * 0.085), (-0.23, 0.265, s * 0.115), (-0.3, 0.21, s * 0.135)], [0.032, 0.029, 0.024, 0.017, 0.006], 9), 'go' if mat_ == 'men' else da, sung)
        if mat_ == 'men': [k.add(X.vanh([(r, -0.006), (r * 1.14, 0.0), (r, 0.006)], 10), 'go', '#6a5a46', X.truc(p, np.cross(d, (0, 0.1, 1)), d)) for p, d, r in (((-0.035, 0.13, s * 0.047), (-0.35, 0.9, s * 0.15), 0.03), ((-0.085, 0.21, s * 0.068), (-0.7, 0.7, s * 0.25), 0.026), ((-0.16, 0.262, s * 0.095), (-1, 0.25, s * 0.3), 0.022))]
        A(ball((0.028, 0.034, 0.014), 2), '#f4c53a' if mat_ == 'men' else sung, at((0.075, 0.03, s * 0.07), (0, -s * 0.25, 0)), 0.0); A(ball((0.02, 0.009, 0.01), 1), '#1d1614' if mat_ == 'men' else mom, at((0.08, 0.03, s * 0.081), (0, -s * 0.25, 0)), 0.0)
    for i in range(7): a = (i - 3) * 0.3; tum(k, da, pick(('#f8f0e0', '#ece0c8')) if mat_ == 'men' else da2, (0.1, -0.05, a * 0.055), (-0.18 + rr(0.1), -1, -a * 0.12), 0.19 - abs(a) * 0.07, 0.025, k.T)
    if mat_ == 'men': [tum(k, da, pick(('#f8f0e0', da2)), (-0.01, 0.075, z), (1, 0.12 + rr(0.2), z * 5), 0.1, 0.026, k.T) for z in (-0.04, -0.02, 0.0, 0.02, 0.04)]
    k.T = cu
    if no:  # khăn đỏ và chuông vàng
        p, d = np.array([0.355, t + 0.17, 0]), np.array([0.5, 0.86, 0]); M = X.truc(p, np.cross(d, (0, 0, 1)), d); k.add(X.vanh([(0.09, -0.035), (0.122, -0.025), (0.122, 0.025), (0.09, 0.035)], 22), 'bao', DO3, M); k.add(ball((0.045, 0.045, 0.045), 3), 'vang', VG, at((0.47, t + 0.06, 0))); k.add(ball((0.012, 0.014, 0.05), 1), 'sat', '#5a3a14', at((0.47, t + 0.035, 0)))
        for s in (-1, 1): k.add(ong([(0.42, t + 0.13, s * 0.06), (0.42, t + 0.02, s * 0.115), (0.39, t - 0.08, s * 0.125)], [0.028, 0.032, 0.012], 5), 'bao', DO)


CHAN = ((0.2, 0.1), (0.2, -0.1), (-0.23, 0.1), (-0.23, -0.1))


def _chan(k, T, da, c, mong='#3a2f28'):
    k.add(ong([(0, 0.08, 0), (0.005, -0.08, 0), (0.0, -0.22, 0), (0.0, -0.4, 0)], [0.072, 0.056, 0.036, 0.034], 10), da, c, T, vary=0.03); k.add(ball((0.048, 0.034, 0.04), 2), da, mong, T @ at((0.012, -0.412, 0)))


def tuongde():
    """Tượng dê vàng năm Mùi trên bệ đá, một chân ghếch lên tảng đá, nơ đỏ."""
    k = nhom('tuongde'); BV, BD = '#e2a83a', '#b3aa9a'
    k.add(beam(1.12, 0.12, 0.86, 0.03, 2), 'dasach', BD, at((0, 0.06, 0))); k.add(beam(0.96, 0.24, 0.7, 0.03, 2), 'dasach', '#c2b9a6', at((0, 0.24, 0))); k.add(beam(1.04, 0.08, 0.78, 0.024, 2), 'dasach', BD, at((0, 0.39, 0)))
    k.add(beam(0.5, 0.15, 0.02, 0.006, 1), 'vang', VG, at((0, 0.24, 0.355))); [k.add(ball((0.022, 0.022, 0.014), 2), 'bao', DO, at((-0.14 + i * 0.14, 0.24, 0.366))) for i in range(3)]
    O_ = k.T; k.T = O_ @ at((-0.02, 0.43, 0), (0, 0, 0.1)); t = 0.52; de_(k, 'men', BV, '#c98a24', '#d0982e', 'tuong', False, True); k.T = O_ @ at((-0.02, 0.43, 0))
    for x, z, h in ((-0.23, 0.1, 0.0), (-0.23, -0.1, 0.0), (0.18, -0.1, 0.03)): _chan(k, at((x, t - 0.08 - h * 0.2, z)), 'men', BV, '#c98a24')
    k.add(ong([(0.2, t + 0.04, 0.1), (0.31, t - 0.08, 0.12), (0.3, t - 0.24, 0.13)], [0.072, 0.05, 0.036], 10), 'men', BV); k.add(ball((0.046, 0.032, 0.04), 2), 'men', '#c98a24', at((0.31, t - 0.26, 0.13)))
    k.T = O_; k.add(ball((0.17, 0.15, 0.13), 3, 0.8, 0.14), 'dasach', '#a8a090', at((0.34, 0.5, 0.14))); return xong(k)


def canh_dao():
    """Khung cành dùng chung cho phần cành và phần hoa."""
    import random
    r = random.Random(27); L = []
    def moc(p, d, dai, day, bac):
        P = [p]; q = np.array(p, float); d = np.array(d, float) / np.linalg.norm(d)
        for i in range(4): d = d + np.array([r.uniform(-0.28, 0.28), r.uniform(-0.05, 0.2), r.uniform(-0.28, 0.28)]); d /= np.linalg.norm(d); q = q + d * dai / 4; P.append(tuple(q))
        L.append((P, day, bac))
        if bac < 2:
            for i in range(1, 5):
                for s in ((-1, 1) if bac == 0 else (r.choice((-1, 1)),)): n = np.cross(d, (r.uniform(-1, 1), 0.2, r.uniform(-1, 1))); n /= np.linalg.norm(n); moc(P[i], d * 0.75 + n * s * 0.9 + np.array([0, 0.25, 0]), dai * (0.5 if bac == 0 else 0.42) * r.uniform(0.8, 1.15), day * 0.5, bac + 1)
    moc((0.0, 0.5, 0.0), (0.12, 1, 0.05), 0.95, 0.032, 0); moc((0.02, 0.5, 0.02), (-0.5, 1, 0.12), 0.72, 0.025, 0); return L


def canhdao():
    """Cành đào của cô Mai trong bình men lam: ngoài dịp Tết chỉ có cành và lá non."""
    k = nhom('canhdao'); k.add(lathe([(0.12, 0.0), (0.13, 0.03), (0.2, 0.16), (0.215, 0.27), (0.17, 0.4), (0.085, 0.49), (0.08, 0.55), (0.115, 0.6), (0.1, 0.605), (0.065, 0.55)], 32), 'men', '#eef2f4'); [k.add(X.vanh([(r, y - 0.012), (r + 0.01, y - 0.008), (r + 0.01, y + 0.008), (r, y + 0.012)], 32), 'men', '#2f5fa8') for r, y in ((0.137, 0.05), (0.158, 0.42), (0.082, 0.52), (0.112, 0.59))]
    for i in range(6):
        a = i * pi / 3 + 0.25; M = at((cos(a) * 0.212, 0.245, sin(a) * 0.212), (0, pi / 2 - a, 0)); [k.add(ball((0.02, 0.013, 0.008), 1), 'men', '#2f5fa8', M @ at((cos(b) * 0.03, sin(b) * 0.03, 0), (0, 0, b))) for b in (j * 2 * pi / 5 for j in range(5))]; k.add(ball((0.012, 0.012, 0.01), 1), 'men', '#4f7fc4', M)
    k.add(X.vanh([(0.09, -0.02), (0.1, -0.014), (0.1, 0.014), (0.09, 0.02)], 24), 'bao', DO, at((0, 0.5, 0))); H.no_do_(k, at((0, 0.5, 0.105), (-0.35, 0, 0)), 0.8, DO3)
    for P, d, b in canh_dao():
        k.add(ong(P, [d * (1 - 0.14 * i) for i in range(5)], 7 if b < 2 else 5, 0.08), 'go', pick(('#6a4232', '#5e3a2c', '#744a38')))
        if b: [X.la_bau(k, X.truc(P[j], (rr(1.6), 0.6 + rr(0.8), rr(1.6)), (rr(0.7), 1, rr(0.7))), 0.085 + rr(0.02), 0.032, pick(('#7cba48', '#8fca58', '#6aa83c'))) for j in range(2, 5)]
    return xong(k)


def canhdaohoa():
    k = nhom('canhdaohoa'); C = (('#f58aa8', '#fba6bd', '#f8c0cf'), ('#ef6f94', '#f58aa8', '#fba6bd'))
    for P, d, b in canh_dao():
        for j in range(1 if b else 3, 5):
            for q in range(2):
                p = np.array(P[j]) + np.array([rr(0.07), rr(0.06) + 0.01, rr(0.07)]); c = pick(C); s = 0.03 + rr(0.01); M = X.truc(p, (1 + rr(0.6), rr(1.2), rr(1.2)), (rr(1.3), 1, 0.7 + rr(1.2)))
                if X.R.random() < 0.16: k.add(ball((s * 0.55, s * 0.7, s * 0.55), 2), 'bao', '#e2527c', M); continue
                Vh = [(0, 0, 0)]; Fh = []
                for i in range(5): a = i * 2 * pi / 5; g = lambda w, r, y: (cos(a + w) * s * r, y * s, sin(a + w) * s * r); o = len(Vh); Vh += [g(-0.42, 1.0, 0.32), g(-0.24, 1.55, 0.5), g(0.24, 1.55, 0.5), g(0.42, 1.0, 0.32), g(0, 1.05, 0.16)]; Fh += [[0, o, o + 4], [o, o + 1, o + 4], [o + 1, o + 2, o + 4], [o + 2, o + 3, o + 4], [o + 3, 0, o + 4]]
                mh = pick(c); [k.add(huong(([(x, y + e * 0.0015, z) for x, y, z in Vh], Fh), (0, e, 0)), 'bao', mh, M, vary=0.05) for e in (1, -1)]
                k.add(ball((s * 0.3, s * 0.22, s * 0.3), 1), 'bao', VG, M @ at((0, s * 0.26, 0)))
    return xong(k)


def congden():
    """Cổng chào của làng Ottery: tre uốn vòm, lá dong cài quanh, năm đèn lồng, dây cờ giấy."""
    k = nhom('congden'); V_ = lambda t, r=1.0: np.array([-0.95 * cos(t * pi) * r, 1.35 + 0.86 * sin(t * pi) * r, 0.0])
    for s in (-1, 1):
        k.add(lathe([(0.17, 0.0), (0.18, 0.1), (0.15, 0.2), (0.12, 0.22)], 12), 'dasach', '#b3aa9a', at((s * 0.95, 0, 0)))
        for z in (-0.085, 0.085): _tre(k, (s * 0.95, 0.12, z), (s * 0.95, 1.4, z), 0.045, 5)
        for y in (0.42, 1.2): k.add(X.vanh([(0.05, -0.05), (0.066, -0.04), (0.066, 0.04), (0.05, 0.05)], 14), 'bao', DO, at((s * 0.95, y, 0), (0, 0, 0), 2.1)); 
        H.no_do_(k, at((s * 0.95, 1.22, 0.14)), 1.1, DO3)
    for z in (-0.085, 0.085):
        k.add(ong([tuple(V_(t) + np.array([0, 0, z])) for t in np.linspace(-0.02, 1.02, 25)], [0.04] * 25, 9), 'go', '#a9b84a', vary=0.04)
        for t in np.linspace(0.08, 0.92, 9): p, q = V_(t), V_(t + 0.01); d = (q - p) / np.linalg.norm(q - p); k.add(X.vanh([(0.04, -0.012), (0.05, -0.006), (0.05, 0.006), (0.04, 0.012)], 12), 'go', '#7f8f34', X.truc(p + np.array([0, 0, z]), np.cross(d, (0.3, 0.2, 1)), d))
    for i in range(74): t = 0.02 + 0.96 * i / 73; p = V_(t, 1.03); n = p - np.array([0, 1.35, 0]); la_tre(k, p + np.array([0, 0, rr(0.16)]), (n[0] + rr(1.1), n[1] + rr(1.0) + 0.1, rr(1.5)), 0.24 + rr(0.08))
    k.add(ong([tuple(V_(t, 0.955) + np.array([0, 0, 0.1 + 0.03 * sin(t * 40)])) for t in np.linspace(0.02, 0.98, 41)], [0.017] * 41, 6), 'bao', DO)
    for x, y, r in ((-0.62, 1.2, 0.125), (-0.33, 1.4, 0.145), (0, 1.5, 0.175), (0.33, 1.4, 0.145), (0.62, 1.2, 0.125)): t = 1 - math.acos(max(-1, min(1, x / 0.95))) / pi; k.add(ong([tuple(V_(t)), (x, y + r * 1.25, 0)], [0.007] * 2, 5), 'rom', '#d9b878'); long_do(k, at((x, y, 0)), r, DO3 if abs(x) != 0.33 else '#f0a02c')
    return xong(k)


def _tre(k, a, b, r, dot):
    a, b = np.array(a, float), np.array(b, float); k.add(X.ong([a, (a + b) / 2, b], r, 9), 'go', '#a9b84a', vary=0.04); d = (b - a) / np.linalg.norm(b - a)
    for i in range(dot + 1): k.add(X.vanh([(r, -0.012), (r * 1.25, -0.006), (r * 1.25, 0.006), (r, 0.012)], 12), 'go', '#7f8f34', X.truc(a + (b - a) * i / dot, np.cross(d, (0.3, 0.2, 1)), d))


def banhchung():
    """Đĩa bánh chưng trên ghế đẩu: một cái cắt tư thấy nhân, một cái còn gói."""
    k = nhom('banhchung'); [X.van(k, (sx * 0.17, 0, sz * 0.17), (sx * 0.14, 0.32, sz * 0.14), 0.05, 0.05, '#8e5a30', (0, 0, 1), bev=0.01) for sx in (-1, 1) for sz in (-1, 1)]; [X.van(k, (-0.24, 0.34, z), (0.24, 0.34, z), 0.15, 0.045, pick(X.VAN), bev=0.01) for z in (-0.16, 0, 0.16)]
    k.add(lathe([(0.14, 0.0), (0.24, 0.025), (0.265, 0.045), (0.24, 0.045), (0.0, 0.02)], 32), 'men', '#eef2f4', at((0, 0.365, 0))); k.add(X.vanh([(0.236, 0.043), (0.25, 0.046), (0.25, 0.049), (0.236, 0.05)], 32), 'men', '#2f5fa8', at((0, 0.365, 0)))
    T = at((0, 0.39, 0)); banh(k, T @ at((-0.07, 0, -0.07)), 0.2, 0.5)
    for a in (0.1, 0.9):  # hai miếng cắt: vỏ nếp xanh, lòng đậu vàng, thịt hồng
        M = T @ at((0.06 + 0.07 * sin(a * 2), 0.0, 0.09 - 0.08 * (a > 0.5)), (0, a, 0)); k.add(beam(0.115, 0.085, 0.115, 0.01, 1), 'bao', '#a9bf5e', M @ at((0, 0.043, 0)), vary=0.02); k.add(beam(0.105, 0.042, 0.004, 0.001, 1), 'bao', '#f0cf5a', M @ at((0, 0.043, 0.0585)), vary=0); k.add(beam(0.07, 0.018, 0.004, 0.001, 1), 'bao', '#d98a7a', M @ at((0, 0.043, 0.061)), vary=0)
    return xong(k)


# ---- chỉ có trong mười bốn ngày Tết
def de(): k = nhom('de'); de_(k, 'longcuu', '#e8dabf', '#8a7860', '#c9a68e', 'men', False, True); return xong(k)
def dechan(): k = nhom('dechan'); _chan(k, at(), 'longcuu', '#dccba8'); return xong(k)
def cagiay(): k = nhom('cagiay'); ca(k, at((0, 0.12, 0)), 0.56); return xong(k)


BO = {'tet': ('de', 'dechan', 'cagiay'), 'tetqua': ('neu', 'neuden', 'neuchuong', 'neuca', 'neuphao', 'dentet', 'quat', 'caudoi', 'nguqua', 'noibanh', 'tuongde', 'canhdao', 'canhdaohoa', 'congden', 'banhchung')}
TEN = BO[os.environ.get('BO', 'tetqua')]
H.main, H.A = H.main_, _A
H.GOC = {n: 6.0 * (i + 1) for i, n in enumerate(TEN)}
H.XOAY = {}
H.GOC_MAU = {n: 0.5 for n in TEN}
H.GIU = set(TEN)
H.NHOM = tuple((n, globals()[n]) for n in TEN)
H.CHE = H.AO = {n: [n] for n in TEN}
H.XEM = {n: [n] for n in TEN}
H.RA = 'nuong-' + os.environ.get('BO', 'tetqua')
if H.A[0] == 'xem':
    CHO = {'neuden': 'neu', 'neuchuong': 'neu', 'neuca': 'neu', 'neuphao': 'neu', 'canhdaohoa': 'canhdao'}; Z = {n: 0.0 for n in TEN}
    if H.A[2] == 'tat':
        G = [n for n in TEN if n not in CHO]; H.XEM = {'tat': list(TEN)}; X0 = {n: (i % 5) * 1.9 - 3.8 for i, n in enumerate(G)}; Z0 = {n: (i // 5) * 2.4 - 2.4 for i, n in enumerate(G)}; H.GOC = {n: X0[CHO.get(n, n)] for n in TEN}; Z = {n: Z0[CHO.get(n, n)] for n in TEN}
    else: H.XEM = {H.A[2]: [n for n in TEN if CHO.get(n, n) == H.A[2]]}; H.GOC = {n: 0.2 for n in TEN}
    def nhom(ten): k = Nhom(ten); k.O = at((H.GOC[ten], 0, Z[ten])); k.T = k.O; return k
H.main()
