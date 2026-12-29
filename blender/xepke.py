# Hình cho trò Xếp Kệ của Fleur, trong bếp bác Molly: 24 món đồ bếp, khăn trùm, vũng mứt, ngăn tủ, cánh cửa khoá, gian bếp. Cùng khối và chất liệu với các món trong trại.
#   chụp món:  blender -b --factory-startup -P blender/xepke.py -- mau <thư mục> mut,mat,...
#   chụp bếp:  blender -b --factory-startup -P blender/xepke.py -- bep <thư mục>
#   ghép:      python3 ve/xepke.py <thư mục>
import math
import os
import sys
import bpy
import numpy as np
from mathutils import Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hangsoc as H  # noqa: E402
_A, H.main_, H.main = H.A, H.main, lambda: None
import vuon as V  # noqa: E402  (chỉ mượn các hàm dựng, không chạy)
import bocu as X  # noqa: E402
import chatlieu  # noqa: E402
from hangsoc import B, GO, GO2, GO3, huong, pick, rr  # noqa: E402
from khoi import Nhom, at, ball, beam, grid, lathe  # noqa: E402
from vuon import ong  # noqa: E402

pi, sin, cos = math.pi, math.sin, math.cos
DONG, KEM, DAY = '#d39a3f', '#fff0cf', '#c9a36a'


def nhom(ten): k = Nhom(ten); k.O = at((H.GOC[ten], 0, 0)); k.T = k.O; return k


def xong(k): k.T = np.eye(4); return k


def vong(r, d, y=0.0, n=30, c=(0, 0)): return ong([(c[0] + cos(a) * r, y, c[1] + sin(a) * r) for a in np.linspace(0, 2 * pi, n)], [d] * n, 7)
def quai(k, x, y, r, d, c, mat='men', tren=pi / 2, duoi=-pi / 2, det=1.0): k.add(ong([(x + cos(a) * r * det, y + sin(a) * r, 0) for a in np.linspace(tren, duoi, 13)], [d] * 13, 9), mat, c)
def nhan(k, r, y0, y1, c=KEM, rong=0.62):
    """Miếng nhãn cong dán trước hũ."""
    P = lambda u, v: (sin((u - 0.5) * 2 * rong) * (r + 0.012), y0 + (y1 - y0) * v, cos((u - 0.5) * 2 * rong) * (r + 0.012)); k.add(huong(grid(P, 10, 2), (0, 0, 1)), 'bao', c, vary=0.02)


def muot(P, n=4):
    """Vuốt mịn đường viền của vật tròn xoay (Catmull-Rom)."""
    P = [np.array(p, float) for p in P]; Q = [P[0]] + P + [P[-1]]; ra = []
    for i in range(1, len(Q) - 2):
        a, b, c, d = Q[i - 1:i + 3]; ra += [tuple(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3)) for t in np.linspace(0, 1, n, endpoint=False)]
    return [(max(0.0, r), y) for r, y in ra] + [tuple(P[-1])]
def ra_ngoai(VF):
    """Quay mọi mặt của một khối lồi ra ngoài."""
    V_ = np.array(VF[0], float); c = V_.mean(0); return VF[0], [f if np.dot(np.cross(V_[f[1]] - V_[f[0]], V_[f[2]] - V_[f[0]]), V_[f].mean(0) - c) > 0 else f[::-1] for f in VF[1]]


# ---- 24 món đồ bếp
def mut():
    k = nhom('mut'); k.add(lathe([(0.0, 0), (0.33, 0), (0.38, 0.05), (0.39, 0.5), (0.34, 0.6), (0.3, 0.63)], 32), 'men', '#c21f38'); nhan(k, 0.39, 0.16, 0.44); k.add(ball((0.075, 0.085, 0.02), 2), 'men', '#d8283c', at((0, 0.29, 0.405))); k.add(ball((0.05, 0.02, 0.02), 2), 'la', '#4f8a34', at((0, 0.375, 0.41)))
    k.add(lathe([(0.0, 0.82), (0.2, 0.81), (0.31, 0.76), (0.345, 0.68), (0.33, 0.62), (0.43, 0.55), (0.44, 0.52)], 40, lambda a, i: 0.03 * sin(a * 9) * (i > 4)), 'caro', '#d23a3a', None, flip=True); k.add(vong(0.345, 0.022, 0.635), 'bao', KEM); return xong(k)
def mat():
    k = nhom('mat'); k.add(lathe(muot([(0.24, 0), (0.28, 0.005), (0.4, 0.12), (0.44, 0.3), (0.4, 0.48), (0.3, 0.56)]) + [(0.3, 0.6), (0.35, 0.63), (0.35, 0.68), (0.29, 0.7), (0.0, 0.69)], 40), 'men', '#e79a1c'); nhan(k, 0.44, 0.2, 0.42, '#fff3c4', 0.5); [k.add(ball((0.05, 0.036, 0.015), 2), 'men', c, at((x, 0.31, 0.445))) for x, c in ((-0.04, '#5a3414'), (0.045, '#f0b52a'))]
    k.add(ong([(0.02, 0.66, 0), (0.14, 0.92, 0.04), (0.24, 1.14, 0.06)], [0.028, 0.028, 0.036], 8), 'go', GO3); k.add(ong([(0.3 * cos(a) * 0 + 0.29, 0.62 - 0.05 * i, 0.12) for i, a in enumerate(np.linspace(0, 1, 5))], [0.05, 0.055, 0.05, 0.055, 0.03], 8), 'men', '#f5b83a'); return xong(k)
def am():
    k = nhom('am'); c = '#3f86c4'; k.add(lathe([(0.0, 0), (0.22, 0)] + muot([(0.23, 0.03), (0.35, 0.15), (0.4, 0.33), (0.35, 0.51), (0.22, 0.6)]) + [(0.0, 0.62)], 44), 'men', c); k.add(lathe([(0.24, 0.58), (0.22, 0.65), (0.1, 0.71), (0.0, 0.72)], 28), 'men', '#fff3da'); k.add(ball((0.06, 0.06, 0.06), 2), 'men', c, at((0, 0.77, 0)))
    k.add(ong([(0.32, 0.22, 0), (0.48, 0.3, 0), (0.54, 0.44, 0), (0.63, 0.55, 0)], [0.09, 0.075, 0.055, 0.045], 12), 'men', c); quai(k, -0.36, 0.34, 0.19, 0.038, c, 'men', pi / 2, 3 * pi / 2, 1.15)
    for i in range(6): a = i * pi / 5 - 0.5 * pi + pi / 2 - pi / 2; k.add(ball((0.045, 0.045, 0.012), 2), 'men', '#fff3da', at((sin((i - 2.5) * 0.42) * 0.4, 0.32 + 0.05 * (i % 2), cos((i - 2.5) * 0.42) * 0.4), (0, (i - 2.5) * 0.42, 0)))
    return xong(k)
def ca():
    k = nhom('ca'); c = '#4f9a5b'; k.add(lathe([(0.0, 0), (0.3, 0), (0.34, 0.04), (0.36, 0.62), (0.38, 0.66), (0.33, 0.66), (0.31, 0.56), (0.0, 0.56)], 34), 'men', c); k.add(lathe([(0.0, 0.585), (0.315, 0.58)], 30), 'men', '#5b2f16', None, flip=True); quai(k, 0.34, 0.36, 0.18, 0.045, c, 'men', pi / 2, -pi / 2, 1.1)
    for x, z, a in ((-0.12, 0.06, 0.3), (0.1, 0.12, 1.0), (0.02, -0.1, 0.6)): k.add(beam(0.15, 0.11, 0.14, 0.03, 2), 'bao', '#fff6ea', at((x, 0.62, z), (0.15, a, 0.1)), vary=0.02)
    k.add(vong(0.352, 0.022, 0.14), 'men', '#fff3da'); k.add(vong(0.36, 0.022, 0.5), 'men', '#fff3da'); return xong(k)
def sua():
    k = nhom('sua'); k.add(lathe([(0.0, 0), (0.24, 0), (0.27, 0.03), (0.27, 0.58), (0.2, 0.76), (0.135, 0.86), (0.135, 0.98), (0.16, 1.0), (0.16, 1.03)], 30), 'men', '#f7f2e6'); k.add(lathe([(0.17, 0.98), (0.18, 1.0), (0.17, 1.08), (0.0, 1.1)], 26, lambda a, i: 0.008 * sin(a * 12) * (i < 2)), 'men', '#3d7fc0'); nhan(k, 0.27, 0.16, 0.46, '#5b9ad6', 0.7); k.add(ball((0.07, 0.095, 0.015), 2), 'men', '#ffffff', at((0, 0.3, 0.288))); return xong(k)
def banhbi():
    k = nhom('banhbi'); r = 0.52; k.add(lathe([(0, 0), (r * 0.74, 0), (r * 0.98, 0.17), (r * 1.02, 0.19), (r * 0.9, 0.2)], 34), 'vang', '#c9c2b4'); k.add(lathe([(r * 0.86, 0.17), (r * 1.1, 0.2), (r * 1.1, 0.27), (r * 0.9, 0.29), (r * 0.82, 0.23)], 40, lambda a, i: 0.022 * sin(a * 13)), 'banh', '#dd9a4a'); k.add(lathe([(r * 0.88, 0.23), (r * 0.5, 0.265), (0, 0.27)], 34), 'men', '#e0701e')
    k.add(lathe([(0.17, 0.26), (0.19, 0.31), (0.14, 0.37), (0.08, 0.42), (0.0, 0.47)], 26, lambda a, i: 0.02 * sin(a * 7 + i) * (i < 4)), 'men', '#fff7e6'); return xong(k)
def banhmi():
    k = nhom('banhmi'); k.add(lathe([(0.0, -0.56), (0.13, -0.53), (0.23, -0.4), (0.27, -0.15), (0.27, 0.15), (0.23, 0.4), (0.13, 0.53), (0.0, 0.56)], 26), 'banh', '#d58a3c', at((0, 0.25, 0), (0, 0.12, pi / 2)) @ at((0, 0, 0), (0, 0, 0)))
    for i in range(4): k.add(ball((0.045, 0.028, 0.17), 2), 'bao', '#f6dca4', at((-0.33 + i * 0.22, 0.5 - 0.035 * abs(i - 1.5), 0.05), (0.35, 0.55, 0)))
    return xong(k)
def noi():
    k = nhom('noi'); c = '#d0703a'; k.add(lathe([(0.0, 0), (0.36, 0), (0.42, 0.05), (0.43, 0.42), (0.47, 0.45), (0.47, 0.48), (0.4, 0.48)], 36), 'vang', c); k.add(lathe([(0.45, 0.48), (0.42, 0.55), (0.22, 0.64), (0.0, 0.66)], 34), 'vang', '#dc8450'); k.add(lathe([(0.03, 0.65), (0.03, 0.7), (0.075, 0.73), (0.06, 0.79), (0.0, 0.8)], 16), 'go', '#4b2c1a')
    for s in (-1, 1): k.add(ong([(s * 0.42, 0.36, 0.12), (s * 0.58, 0.37, 0.09), (s * 0.58, 0.37, -0.09), (s * 0.42, 0.36, -0.12)], [0.032] * 4, 8), 'vang', DONG)
    return xong(k)
def bot():
    k = nhom('bot'); k.add(lathe([(0.0, 0), (0.32, 0.0), (0.41, 0.1), (0.41, 0.34), (0.33, 0.56), (0.17, 0.66), (0.13, 0.7), (0.24, 0.84), (0.27, 0.88), (0.16, 0.82), (0.0, 0.76)], 34, lambda a, i: (0.018 * sin(a * 5 + i) + 0.02 * sin(a * 11) * (i > 4))), 'bao', '#e9d3a2'); k.add(vong(0.145, 0.03, 0.69), 'bao', '#b0702e'); nhan(k, 0.41, 0.13, 0.4, '#fff7e0', 0.45)
    for a in (-0.35, 0, 0.35): k.add(ball((0.024, 0.09, 0.014), 2), 'men', '#dfa02c', at((a * 0.24, 0.27, 0.43), (0, 0, -a)))
    return xong(k)
def giavi():
    k = nhom('giavi'); k.add(lathe([(0.0, 0)] + muot([(0.18, 0), (0.33, 0.11), (0.38, 0.29), (0.32, 0.47), (0.17, 0.6), (0.12, 0.7), (0.12, 0.82)]) + [(0.16, 0.84), (0.16, 0.87), (0.11, 0.87)], 44), 'men', '#7c3fae'); k.add(lathe([(0.1, 0.84), (0.12, 0.98), (0.0, 1.0)], 16), 'go', '#c99a5e'); k.add(vong(0.14, 0.022, 0.67), 'bao', '#e6c27a')
    for x, y, r in ((-0.1, 0.36, 0.05), (0.08, 0.24, 0.035), (0.12, 0.4, 0.028)): k.add(ball((r, r, 0.012), 2), 'men', '#d9a8f0', at((x, y, 0.355)))
    return xong(k)
def trung():
    k = nhom('trung'); 
    for i in range(5): r = 0.36 + 0.03 * i; k.add(ong([(cos(a) * r, 0.04 + i * 0.06 + 0.012 * sin(a * 12 + i * pi), sin(a) * r) for a in np.linspace(0, 2 * pi, 60)], [0.036] * 60, 6), 'bao', ('#c08a42', '#a8742f')[i % 2])
    for x, z, c, q in ((-0.19, 0.08, '#f7ead2', 0.2), (0.17, 0.12, '#e2b083', -0.25), (0.0, -0.14, '#fff6e6', 0.05)): k.add(ball((0.17, 0.22, 0.17), 3), 'men', c, at((x, 0.38, z), (0, 0, q)), vary=0.02)
    return xong(k)
def le():
    k = nhom('le'); k.add(lathe([(0.0, 0.02)] + muot([(0.14, 0.0), (0.32, 0.09), (0.38, 0.26), (0.31, 0.46), (0.2, 0.63), (0.16, 0.76), (0.08, 0.84), (0.0, 0.83)]), 44), 'men', '#b9cc3c'); k.add(ong([(0, 0.8, 0), (0.02, 0.92, 0), (0.07, 1.0, 0)], [0.024, 0.018, 0.024], 7), 'go', GO2); k.add(ball((0.17, 0.02, 0.085), 2, 0.8), 'la', '#4f9038', at((0.2, 0.93, 0.02), (0.5, 0.2, 0.25))); return xong(k)
def bi():
    k = nhom('bi'); V.bi_do(k, (0, 0, 0), 0.47, '#ee7c1e', 0.3, 10); k.add(ong([(0, 0.66, 0), (0.02, 0.82, 0.01), (0.1, 0.92, 0.02)], [0.07, 0.05, 0.06], 9), 'go', '#6d8a34'); k.add(ball((0.18, 0.02, 0.12), 2, 0.8), 'la', '#5a9a3a', at((-0.2, 0.74, 0.12), (0.5, 0.4, 0.3))); return xong(k)
def bapcai():
    k = nhom('bapcai'); k.add(ball((0.35, 0.33, 0.35), 4, 1.0, 0.05), 'la', '#b5d873', at((0, 0.37, 0)), vary=0.02)
    for i in range(12):
        a, cao, day, R_ = i * 2.4, 1.35 + 0.75 * ((i * 5) % 7) / 6, 0.1, 0.39 + 0.012 * (i % 4) + (0.05 if i > 7 else 0)
        def P(u, v, a=a, cao=cao, R_=R_):
            t = day + v * (cao if v < 1 else cao); e = (u - 0.5) * 2; q = a + e * (0.95 - 0.35 * v); r = R_ + 0.05 * v ** 3 + 0.014 * sin(e * 9 + a) * v; t2 = t * (1 - 0.13 * e * e * v)
            return (r * sin(t2) * cos(q), 0.37 - r * 0.94 * cos(t2), r * sin(t2) * sin(q))
        k.add(huong(grid(P, 16, 9), (cos(a), 0.1, sin(a))), 'la', pick(('#8cc152', '#9bcb60', '#7cb347')), vary=0.03)
        k.add(ong([tuple(np.array(P(0.5, v)) * (1.012, 1, 1.012)) for v in np.linspace(0.05, 0.9, 7)], np.linspace(0.026, 0.008, 7), 6), 'la', '#d3e8a0', vary=0.02)
    return xong(k)
def phomat():
    k = nhom('phomat'); a0, a1, r, h = -0.42, 0.42, 1.0, 0.42; n = 10; L = [(cos(a) * r - 0.5, sin(a) * r) for a in np.linspace(a0, a1, n)]; Vv = [(-0.5, 0, 0)] + [(x, 0, z) for x, z in L] + [(-0.5, h, 0)] + [(x, h, z) for x, z in L]; m = n + 1
    F = [[m] + [m + i for i in range(n, 0, -1)], list(range(m))] + [[i, i + 1, m + i + 1, m + i] for i in range(1, n)] + [[0, 1, m + 1, m], [n, 0, m, m + n]]; M = at((0, 0.0, 0.05), (0, 0.5, 0)); k.add(ra_ngoai((Vv, F)), 'men', '#f9c93e', M, vary=0.02)
    for x, y, q in ((-0.12, 0.26, 0.075), (0.1, 0.13, 0.095), (0.24, 0.31, 0.06), (-0.27, 0.12, 0.05)): z = (x + 0.5) * math.tan(0.42); k.add(ball((q, q, 0.02), 2), 'men', '#cf8e1c', M @ at((x, y, z + 0.002), (0, -0.42, 0)))
    for x, z, q in ((0.05, 0.05, 0.08), (0.28, -0.14, 0.06)): k.add(ball((q, 0.015, q), 2), 'men', '#d99a22', M @ at((x, h, z)))
    return xong(k)
def nen():
    k = nhom('nen'); k.add(lathe([(0.0, 0.0), (0.36, 0.0), (0.42, 0.06), (0.4, 0.08), (0.3, 0.05), (0.14, 0.06), (0.12, 0.16), (0.17, 0.2), (0.17, 0.24), (0.0, 0.24)], 32), 'vang', '#d9a441'); k.add(vong(0.1, 0.026, 0.12, 20, (0.44, 0)), 'vang', DONG); k.add(lathe([(0.12, 0.2), (0.12, 0.66), (0.105, 0.7), (0.0, 0.67)], 22, lambda a, i: 0.012 * sin(a * 3) * (i == 1)), 'men', '#fff4de')
    k.add(ong([(0.1, 0.68, 0.05), (0.125, 0.56, 0.06), (0.12, 0.46, 0.06)], [0.024, 0.026, 0.03], 7), 'men', '#fff4de'); k.add(lathe([(0.0, 0.73), (0.05, 0.77), (0.062, 0.84), (0.035, 0.95), (0.0, 1.06)], 18), 'den', '#ffb52a'); k.add(lathe([(0.0, 0.75), (0.026, 0.79), (0.02, 0.87), (0.0, 0.94)], 14), 'den', '#fff2b8', at((0, 0, 0.045))); return xong(k)
def len_():
    k = nhom('len'); c = '#e0709a'; k.add(ball((0.37, 0.37, 0.37), 3), 'len', c, at((0, 0.37, 0)))
    for i in range(26): t, p = rr(pi) + i * 0.9, rr(pi) + i * 1.7; M = at((0, 0.37, 0), (t, p, t * 0.7)); k.add(ong([(cos(a) * 0.378, rr(0.01), sin(a) * 0.378) for a in np.linspace(0, 2 * pi, 30)], [0.02] * 30, 5), 'len', pick((c, '#ec8db0', '#c9587f')), M)
    for s, h in ((-1, 1.02), (1, 0.98)): k.add(ong([(s * -0.12, 0.42, -0.1), (s * 0.34, h, 0.02)], [0.022, 0.026], 8), 'go', '#c08a50'); k.add(ball((0.055, 0.055, 0.055), 2), 'men', '#e8b23a', at((s * 0.35, h + 0.02, 0.02)))
    return xong(k)
def hop():
    k = nhom('hop'); c = '#22406e'; k.add(lathe([(0.0, 0), (0.42, 0), (0.44, 0.02), (0.44, 0.4), (0.42, 0.42)], 40), 'men', c); k.add(lathe([(0.46, 0.36), (0.46, 0.5), (0.43, 0.53), (0.0, 0.56)], 40), 'men', '#2c5490'); [k.add(vong(0.445 + q, 0.018, y), 'vang', '#e3b04b') for y, q in ((0.05, 0), (0.36, 0.018), (0.5, 0.012))]
    k.add(huong(([(cos(pi / 2 + i * pi / 5) * (0.14 if i % 2 == 0 else 0.06), 0.2 + sin(pi / 2 + i * pi / 5) * (0.14 if i % 2 == 0 else 0.06), 0.462) for i in range(10)] + [(0, 0.2, 0.475)], [[i, (i + 1) % 10, 10] for i in range(10)]), (0, 0, 1)), 'men', '#f6c843'); return xong(k)
def dongho():
    k = nhom('dongho'); [k.add(lathe([(0.0, y), (0.32, y), (0.35, y + 0.03), (0.35, y + 0.08), (0.3, y + 0.11), (0.0, y + 0.11)], 28), 'go', '#8a4a28') for y in (0, 0.89)]; k.add(lathe([(0.2, 0.11), (0.25, 0.22), (0.22, 0.36), (0.05, 0.5), (0.22, 0.64), (0.25, 0.78), (0.2, 0.89)], 28), 'nuoc', '#cfe8ee'); k.add(lathe([(0.255, 0.12), (0.262, 0.22), (0.2, 0.31), (0.0, 0.38)], 26), 'men', '#edbb52'); k.add(lathe([(0.09, 0.55), (0.226, 0.64), (0.258, 0.74), (0.0, 0.74)], 26), 'men', '#edbb52')
    for i in range(4): a = i * pi / 2 + pi / 4; k.add(lathe([(0.03, 0.1), (0.042, 0.3), (0.026, 0.5), (0.042, 0.7), (0.03, 0.9)], 10), 'go', GO3, at((cos(a) * 0.3, 0, sin(a) * 0.3)))
    return xong(k)
def kem():
    k = nhom('kem'); k.add(lathe([(0.0, 0), (0.24, 0), (0.33, 0.34), (0.3, 0.36)], 44, lambda a, i: 0.018 * (1 if sin(a * 16) > 0 else -1) * (i < 3)), 'bao', '#7a4a86'); k.add(lathe(muot([(0.33, 0.33), (0.41, 0.42), (0.37, 0.5), (0.29, 0.53), (0.32, 0.61), (0.26, 0.68), (0.19, 0.7), (0.2, 0.77), (0.1, 0.85), (0.0, 0.9)], 3), 54, lambda a, i: 0.02 * sin(a * 7 + i * 0.4) * (i < 24)), 'men', '#f39ab8'); k.add(ball((0.085, 0.085, 0.085), 2), 'men', '#d0182c', at((0, 0.93, 0))); k.add(ong([(0, 0.98, 0), (0.03, 1.07, 0), (0.09, 1.12, 0)], [0.012] * 3, 6), 'go', '#6d8a34')
    for i in range(12): a = i * 2.4; k.add(beam(0.06, 0.02, 0.02, 0.006, 1), 'men', pick(('#ffe27a', '#8fd0e8', '#ffffff')), at((cos(a) * 0.32, 0.5 + 0.02 * (i % 3), sin(a) * 0.32), (0, a, 0.5)))
    return xong(k)
def biabo():
    k = nhom('biabo'); k.add(lathe([(0.0, 0), (0.32, 0), (0.34, 0.3), (0.32, 0.62), (0.28, 0.62)], 40, lambda a, i: 0.01 * (1 if sin(a * 9) > 0 else -1)), 'go', '#a8632f', None, grain=1); [k.add(lathe([(r, y), (r + 0.022, y + 0.01), (r + 0.022, y + 0.06), (r, y + 0.07)], 34), 'vang', '#d8a03c') for r, y in ((0.325, 0.08), (0.325, 0.48))]; quai(k, 0.32, 0.32, 0.2, 0.045, '#8a4e26', 'go', pi / 2, -pi / 2, 1.1)
    for x, z, r in ((0, 0, 0.24), (-0.17, 0.1, 0.17), (0.17, 0.08, 0.17), (0.02, 0.2, 0.17), (0.0, -0.17, 0.17), (0.1, 0.02, 0.18), (-0.08, -0.04, 0.2)): k.add(ball((r, r * 0.85, r), 3), 'men', '#fff3d6', at((x, 0.66 + 0.05 * (r > 0.19), z)), vary=0.01)
    k.add(ball((0.07, 0.12, 0.05), 2), 'men', '#fff3d6', at((-0.17, 0.56, 0.28))); return xong(k)
def nam():
    k = nhom('nam'); k.add(lathe([(0.0, 0), (0.17, 0), (0.2, 0.08), (0.14, 0.24), (0.13, 0.42), (0.0, 0.44)], 24), 'men', '#f7ead2'); k.add(lathe([(0.0, 0.4), (0.3, 0.36), (0.44, 0.38), (0.45, 0.44), (0.38, 0.62), (0.22, 0.76), (0.0, 0.81)], 34), 'men', '#cf2b2b')
    for a, t, r in ((1.57, 0.55, 0.085), (0.75, 0.72, 0.07), (2.4, 0.7, 0.075), (1.2, 1.02, 0.05), (2.0, 1.0, 0.055), (1.5, 0.12, 0.07), (0.2, 0.9, 0.06), (3.0, 0.95, 0.06)): q = sin(t) * 0.455; y = 0.4 + 0.41 * cos(t); k.add(ball((r, r * 0.9, r * 0.5), 2), 'men', '#fff8ea', at((cos(a) * q, y, sin(a) * q), (0, 0, 0)) @ at((0, 0, 0), (0, pi / 2 - a, 0)) @ at((0, 0, 0), (-(pi / 2 - t), 0, 0)))
    return xong(k)
def cu():
    k = nhom('cu'); H.cu_meo(k, np.eye(4), '#f1ece2', '#ffffff', 2.0, False); k.add(vong(0.2, 0.03, 0.03), 'vang', DONG); return xong(k)
def tieu():
    k = nhom('tieu'); k.add(lathe([(0.0, 0), (0.24, 0), (0.25, 0.06), (0.17, 0.16), (0.13, 0.3), (0.17, 0.46), (0.21, 0.52), (0.21, 0.56)], 28), 'go', '#5a2c1c'); k.add(vong(0.2, 0.026, 0.575), 'vang', '#e3b04b'); k.add(lathe([(0.2, 0.58), (0.23, 0.68), (0.2, 0.82), (0.1, 0.9), (0.0, 0.92)], 28), 'go', '#74402a'); k.add(ball((0.065, 0.065, 0.065), 2), 'vang', '#e3b04b', at((0, 0.96, 0))); k.add(vong(0.15, 0.02, 0.22), 'vang', '#e3b04b'); return xong(k)


# ---- khăn trùm, vũng mứt, ngăn tủ, cánh cửa
def khan():
    k = nhom('khan'); P = lambda u, v: (lambda a, t: ((0.12 + 0.36 * min(1, t * 1.5) + 0.05 * sin(a * 7) * max(0, t - 0.4) * 2) * cos(a) * min(1, t * 5 + 0.001), 0.86 - 0.07 * t - 0.78 * max(0, t - 0.28) ** 1.05 / 0.71 * 1.0, (0.12 + 0.36 * min(1, t * 1.5) + 0.05 * sin(a * 7) * max(0, t - 0.4) * 2) * sin(a) * min(1, t * 5 + 0.001)))(u * 2 * pi, v)
    k.add(huong(grid(P, 60, 16), (0, 1, 0)), 'bao', '#6fa8c9', vary=0.02)
    for v0 in (0.62, 0.8): P2 = lambda u, v, v0=v0: tuple(np.array(P(u, v0 + v * 0.07)) * (1.015, 1, 1.015)); k.add(huong(grid(P2, 60, 2), (0, 1, 0)), 'bao', '#fff6e2', vary=0.02)
    return xong(k)
def dinh():
    k = nhom('dinh'); k.add(lathe([(0.0, 0.05), (0.4, 0.045), (0.52, 0.025), (0.55, 0.0)], 60, lambda a, i: (0.06 * sin(a * 5) + 0.035 * sin(a * 9 + 1)) * (i > 0)), 'men', '#b3142f', None, flip=True)
    for x, z, r in ((0.6, 0.12, 0.05), (-0.58, 0.2, 0.06), (0.2, 0.62, 0.05)): k.add(ball((r, 0.02, r), 2), 'men', '#c21f38', at((x, 0.01, z)))
    return xong(k)


def tu(k, w, h=1.36, d=0.62):
    """Một ngăn tủ hở: lưng ghép ván, hai vách, mặt ngăn, thanh gờ trên chạm khắc."""
    n = max(2, round(w / 0.42)); s = w / n
    for i in range(n): B(k, h, 0.05, s * 0.985, (-w / 2 + s * (i + 0.5), h / 2, -d + 0.02), (0, pi / 2, pi / 2), pick(('#8a5733', '#7f4e2d', '#945f39')), 3, 0.006)
    for x in (-w / 2, w / 2): B(k, h + 0.06, 0.1, d + 0.06, (x, h / 2, -d / 2 + 0.02), (0, 0, pi / 2), '#b97f4a', 3, 0.01)
    B(k, w + 0.1, 0.11, d + 0.16, (0, -0.055, -d / 2 + 0.05), (0, 0, 0), '#c98d54', 4, 0.012); B(k, w + 0.1, 0.1, 0.12, (0, h + 0.0, 0.02), (0, 0, 0), '#c08449', 4, 0.01)
    B(k, w + 0.12, 0.05, 0.05, (0, -0.02, 0.135), (0, 0, 0), '#dba468', 4, 0.006)
    return xong(k)
def ngan3(): return tu(nhom('ngan3'), 3.3)
def ngan1(): return tu(nhom('ngan1'), 1.1)
def cua():
    """Hai cánh cửa đóng, ổ khoá đồng ở giữa: phủ vừa khít mặt ngăn ba chỗ."""
    k = nhom('cua'); w, h = 3.24, 1.3
    for s in (-1, 1):
        x = s * w / 4; B(k, w / 2 - 0.02, h, 0.07, (x, h / 2, 0.0), (0, 0, 0), '#a9683a', 3, 0.01)
        for y in (0.1, h - 0.1): B(k, w / 2 - 0.04, 0.15, 0.06, (x, y, 0.05), (0, 0, 0), '#c48a52', 3, 0.01)
        for q in (-1, 1): B(k, h - 0.04, 0.15, 0.06, (x + q * (w / 4 - 0.09), h / 2, 0.05), (0, 0, pi / 2), '#c48a52', 3, 0.01)
        for a in range(4): k.add(beam(0.34, 0.05, 0.04, 0.008, 1), 'go', '#d9a466', at((x, h / 2, 0.05), (0, 0, pi / 4 + a * pi / 2)) @ at((0, 0.17, 0)))
        for y in (0.28, h - 0.28): k.add(beam(0.26, 0.09, 0.03, 0.01, 1), 'vang', DONG, at((s * (w / 2 - 0.12), y, 0.09)))
    return xong(k)

def keo():
    """Ngăn kéo đóng, lấp những ô thừa ở cuối tủ."""
    k = nhom('keo'); tu(k, 3.3); k.T = k.O
    for x in (-0.8, 0.8):
        for y in (0.33, 0.97): B(k, 1.52, 0.6, 0.08, (x, y, 0.0), (0, 0, 0), pick(('#a9683a', '#b0703f')), 4, 0.012); B(k, 1.3, 0.4, 0.05, (x, y, 0.045), (0, 0, 0), pick(('#c08449', '#c98d54')), 4, 0.012); k.add(ball((0.085, 0.085, 0.07), 3), 'vang', DONG, at((x, y, 0.13))); k.add(lathe([(0.0, 0.0), (0.1, 0.0), (0.09, 0.025), (0.0, 0.03)], 20), 'vang', '#b07f30', at((x, y, 0.07), (pi / 2, 0, 0)))
    return xong(k)

def keole():
    """Ngăn kéo hẹp, lấp chỗ thừa bên cạnh chỗ lẻ khi được thêm khay."""
    k = nhom('keole'); tu(k, 1.1); k.T = k.O
    for y in (0.33, 0.97): B(k, 0.96, 0.6, 0.08, (0, y, 0.0), (0, 0, 0), pick(('#a9683a', '#b0703f')), 4, 0.012); B(k, 0.76, 0.4, 0.05, (0, y, 0.045), (0, 0, 0), pick(('#c08449', '#c98d54')), 4, 0.012); k.add(ball((0.085, 0.085, 0.07), 3), 'vang', DONG, at((0, y, 0.13))); k.add(lathe([(0.0, 0.0), (0.1, 0.0), (0.09, 0.025), (0.0, 0.03)], 20), 'vang', '#b07f30', at((0, y, 0.07), (pi / 2, 0, 0)))
    return xong(k)


TEN = ('mut', 'mat', 'am', 'ca', 'sua', 'banhbi', 'banhmi', 'noi', 'bot', 'giavi', 'trung', 'le', 'bi', 'bapcai', 'phomat', 'nen', 'len', 'hop', 'dongho', 'kem', 'biabo', 'nam', 'cu', 'tieu', 'khan', 'dinh', 'ngan3', 'ngan1', 'cua', 'keo', 'keole')
HAM = {**{n: globals().get(n) for n in TEN}, 'len': len_}


def sang(sc, bo):
    """Chất liệu có bóng thật và ba nguồn sáng ấm, dùng chung cho ảnh món và ảnh bếp."""
    for t, (m, (g, out, pas, img)) in bo.items():
        d = pas['noi'].node; r, kl, _ = chatlieu.PBR[t]
        if t == 'den': g.put(out.inputs[0], g.new('ShaderNodeEmission', 0, {0: d.inputs['Color'].links[0].from_socket, 1: 1.25})); continue
        g.put(out.inputs[0], g.new('ShaderNodeBsdfPrincipled', 0, {'Base Color': d.inputs['Color'].links[0].from_socket, 'Normal': d.inputs['Normal'].links[0].from_socket, 'Roughness': max(0.24, r), 'Metallic': kl * 0.55}))


def den_(sc, ten, vi, nham, w, mau, co): L = bpy.data.lights.new(ten, 'AREA'); L.energy = w; L.color = mau; L.size = co; o = bpy.data.objects.new(ten, L); sc.collection.objects.link(o); o.location = vi; o.rotation_euler = (Vector(vi) - Vector(nham)).to_track_quat('Z', 'Y').to_euler(); return o


def chup(sc, bo, O, canh=432):
    """Máy nhìn thẳng, hơi từ trên xuống, để món đứng vừa trên mặt ngăn."""
    sang(sc, bo); cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.type = 'ORTHO'; w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = (0.95, 0.9, 0.84, 1); bg.inputs[1].default_value = 0.62
    s = bpy.data.lights.new('nang', 'SUN'); s.energy = 2.7; s.angle = 0.25; s.color = (1, 0.94, 0.82); so = bpy.data.objects.new('nang', s); sc.collection.objects.link(so); so.rotation_euler = Vector((-0.55, -0.9, 0.95)).to_track_quat('Z', 'Y').to_euler()
    sc.render.film_transparent = True; sc.cycles.samples = 40; sc.cycles.use_denoising = True; sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'
    for ten in ''.join(H.A[2:]).split(','):
        for n, o in O.items(): o.hide_render = n != ten
        rong = {'ngan3': 3.46, 'keo': 3.46, 'cua': 3.3, 'ngan1': 1.26, 'keole': 1.26}.get(ten); p = 0.2 if rong else 0.3; g = H.GOC[ten]; d = Vector((0, -cos(p), sin(p))); q = d.to_track_quat('Z', 'Y'); u = q @ Vector((0, 1, 0)); P = [v.co for v in O[ten].data.vertices]; b = [v.dot(u) for v in P]; a = [v.x for v in P]
        # mọi món cùng một tỉ lệ và cùng một đường chân, nên to nhỏ so với nhau vẫn đúng
        if rong: cao = max(b) - min(b) + 0.04; sc.render.resolution_x = int(canh * 2.2 * rong / 3.4); sc.render.resolution_y = int(sc.render.resolution_x * cao / rong); cam.data.ortho_scale = max(rong, cao); giua = (max(b) + min(b)) / 2
        else: sc.render.resolution_x = sc.render.resolution_y = canh; cam.data.ortho_scale = max(1.24, max(a) - min(a) + 0.08, max(b) - min(b) + 0.08); giua = min(b) - 0.03 + cam.data.ortho_scale / 2
        cam.location = Vector((g if rong else (max(a) + min(a)) / 2, 0, 0)) + u * giua + d * 40; cam.rotation_euler = q.to_euler(); cam.data.clip_end = 120; sc.render.filepath = os.path.abspath(os.path.join(H.A[1], ten + '.png')); bpy.ops.render.render(write_still=True); print('PB chụp', ten)


# ---- gian bếp: tường vôi, xà gỗ treo nồi đồng và lá khô, cửa sổ nắng bên trái, đồng hồ chín kim bên phải, mặt bàn ở dưới
def bep():
    k = Nhom('bep'); k.T = np.eye(4)
    k.add(huong(grid(lambda u, v: (-9 + 18 * u, -1 + 9 * v, -1.0 + 0.02 * sin(u * 40) * sin(v * 23)), 60, 30), (0, 0, 1)), 'vua', '#e6c993', vary=0.02)
    for x in np.arange(-8.8, 8.9, 0.46): B(k, 1.55, 0.445, 0.07, (x + rr(0.01), 0.62, -0.93), (0, 0, pi / 2), pick(('#7f9a62', '#88a46a', '#768f5a')), 2, 0.008, 'son')
    B(k, 18, 0.13, 0.16, (0, 1.42, -0.9), (0, 0, 0), '#b07a45', 6, 0.012)
    for z in (-0.72, -0.3, 0.12): B(k, 18, 0.14, 0.43, (0, 0.0, z), (0, 0, 0), pick(('#b9804a', '#c48c55', '#ad7441')), 8, 0.01)
    for x in np.arange(-8.7, 8.8, 0.62): B(k, 1.4, 0.6, 0.06, (x, -0.78, 0.3), (0, 0, pi / 2), pick(('#8e5b35', '#99643b')), 2, 0.01)
    B(k, 18, 0.55, 0.5, (0, 6.35, -0.55), (0, 0, 0), '#8a5a34', 10, 0.03); [B(k, 5.4, 0.36, 0.34, (x, 4.0, -0.86), (0, 0, pi / 2), '#94633a', 6, 0.03) for x in (-3.05, 3.05)]; [B(k, 1.5, 0.24, 0.24, (x + s * 0.5, 5.6, -0.75), (0, 0, -s * 0.8 + (pi if s < 0 else 0)), '#a06c40', 3, 0.02) for x, s in ((-3.05, 1), (3.05, -1))]
    nen, k = k, Nhom('treo'); k.T = np.eye(4)
    chao = lambda x, y, r, c, a=0.0: (k.add(lathe([(0.0, 0.0), (r * 0.86, 0.0), (r, 0.12), (r * 1.04, 0.13), (r * 0.98, 0.05), (r * 0.84, -0.03), (0.0, -0.04)], 36), 'vang', c, at((x, y - r - 0.42, -0.42), (pi / 2, 0, a))), B(k, 0.52, 0.075, 0.03, (x, y - 0.24, -0.4), (0, 0, pi / 2), DONG, 2, 0.002, 'vang'), k.add(ong([(x, y + 0.02, -0.4), (x + 0.05, y + 0.06, -0.4), (x, y + 0.12, -0.42)], [0.018] * 3, 6), 'sat', '#4a3b30'))
    for x, r, c in ((-1.9, 0.4, '#cf7238'), (-0.95, 0.3, '#dd8648'), (1.75, 0.36, '#c96a34'), (4.6, 0.42, '#cf7238')): chao(x, 6.0, r, c)
    def bo(x, y, mau, la='#6f8f4a', n=16):
        for i in range(n): a, r = rr(0.9), 0.16 + rr(0.2); k.add(ong([(x, y, -0.4), (x + a * 0.25, y - 0.3, -0.4 + rr(0.12)), (x + a * 0.5, y - 0.62 - r, -0.38 + rr(0.2))], [0.012, 0.012, 0.008], 5), 'la', la); [k.add(ball((0.035, 0.05, 0.035), 1), 'hoa', mau, at((x + a * (0.36 + q * 0.05), y - 0.44 - r * 0.6 - q * 0.075, -0.38 + rr(0.12)))) for q in range(4)]
        k.add(lathe([(0.05, -0.05), (0.06, 0.0), (0.05, 0.05)], 10), 'bao', '#d9b070', at((x, y - 0.1, -0.4)))
    for x, m in ((-0.2, '#8d6cc0'), (0.85, '#e0b048'), (2.6, '#8d6cc0'), (-2.75, '#c96a5a'), (3.7, '#e0b048'), (-3.8, '#8d6cc0'), (5.6, '#c96a5a')): bo(x, 6.02, m)
    for i in range(7): k.add(ball((0.12, 0.13, 0.12), 2, 0.95, 0.06), 'men', pick(('#f5ead6', '#eadcc2')), at((0.32 + 0.1 * (i % 2), 5.75 - i * 0.16, -0.36))); k.add(ong([(0.37, 6.05, -0.4), (0.38, 5.4, -0.4), (0.36, 4.75, -0.4)], [0.03] * 3, 6), 'rom', '#d8b56a')
    treo, k = k, nen
    # cửa sổ bốn ô, rèm caro
    cx, cy, w, h = -5.3, 3.75, 1.9, 2.3; k.add(huong(grid(lambda u, v: (cx - w / 2 + w * u, cy - h / 2 + h * v, -0.95), 2, 2), (0, 0, 1)), 'den', '#fdeec0', vary=0); [B(k, h + 0.3, 0.17, 0.2, (cx + q * w / 2, cy, -0.88), (0, 0, pi / 2), '#a8703f', 4, 0.01) for q in (-1, 1)]; [B(k, w + 0.5, 0.18, 0.24, (cx, cy + q * h / 2, -0.86), (0, 0, 0), '#b67d49', 4, 0.01) for q in (-1, 1)]; B(k, h, 0.07, 0.08, (cx, cy, -0.86), (0, 0, pi / 2), '#a8703f', 3, 0.005); B(k, w, 0.07, 0.08, (cx, cy + 0.1, -0.86), (0, 0, 0), '#a8703f', 3, 0.005)
    for q in (-1, 1): k.add(huong(grid(lambda u, v, q=q: (cx + q * (w / 2 + 0.12 - u * (0.62 - 0.3 * abs(v - 0.35))), cy + h / 2 + 0.05 - v * (h - 0.05), -0.7 + 0.05 * sin(u * 16)), 18, 12), (0, 0, 1)), 'caro', '#d23a3a')
    B(k, w + 0.9, 0.06, 0.06, (cx, cy + h / 2 + 0.12, -0.68), (0, 0, 0), DONG, 3, 0.0, 'vang')
    # đồng hồ chín kim
    x0, y0 = 5.2, 3.8; k.add(lathe([(0.0, 0.0), (0.98, 0.0), (1.02, 0.08), (0.9, 0.15), (0.86, 0.09), (0.0, 0.09)], 48), 'go', '#8f5a32', at((x0, y0, -0.95), (pi / 2, 0, 0))); k.add(ball((0.86, 0.86, 0.05), 3), 'bao', '#fbeccb', at((x0, y0, -0.88)), vary=0.01)
    for i in range(9):
        a = i * 2 * pi / 9 + 0.35; L = 0.5 + 0.09 * (i % 3); k.add(beam(L, 0.035, 0.012, 0.0, 1), 'vang', DONG, at((x0, y0, -0.83 + i * 0.006), (0, 0, a)) @ at((L / 2, 0, 0))); k.add(ball((0.075, 0.075, 0.015), 2), 'men', ('#c8452c', '#e0a030', '#3f7db0', '#5a9a4a', '#8d5cb0', '#d9782c', '#c84f7a', '#3a8f86', '#8a5a34')[i], at((x0 + cos(a) * L, y0 + sin(a) * L, -0.82 + i * 0.006))); b = i * 2 * pi / 9; B(k, 0.09, 0.03, 0.01, (x0 + cos(b) * 0.76, y0 + sin(b) * 0.76, -0.83), (0, 0, b), '#7a4a26', 1, 0)
    k.add(ball((0.07, 0.07, 0.04), 2), 'vang', DONG, at((x0, y0, -0.76))); return k, treo


BAY = (('hop', -6.7, 0.9), ('mut', -5.6, 0.85), ('bapcai', -4.5, 0.95), ('trung', -3.35, 0.9), ('bot', -2.25, 1.0), ('mat', -1.25, 0.8), ('le', -0.45, 0.7), ('banhmi', 0.55, 0.85), ('am', 1.6, 0.85), ('ca', 2.5, 0.7), ('bi', 3.6, 1.1), ('sua', 4.6, 0.95), ('noi', 5.6, 1.0), ('nen', 6.7, 0.85))
TU = (('mut', 'mut', 'mat'), ('am', None, 'ca'), ('banhbi', 'sua', 'banhbi'), ('kem', 'kem', None), ('hop', 'giavi', 'hop'), ('bi', 'noi', 'cu'))


def chup_bep(thu_muc):
    """Ba ảnh: nền dọc, nền ngang, và cảnh mời có cái tủ bày đồ."""
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; chu = bpy.data.images.load(os.path.join(H.DAY, 'chu.png')); chu.colorspace_settings.name = 'Non-Color'; bo = {t: chatlieu.make(t, chu) for t in chatlieu.TEN}; mats = [bo[t][0] for t in chatlieu.TEN]
    sc.render.engine = 'CYCLES'; pr = bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type = 'METAL'; pr.get_devices(); [setattr(d, 'use', d.type == 'METAL') for d in pr.devices]; sc.cycles.device = 'GPU'; sc.view_settings.view_transform = 'Standard'; sang(sc, bo)
    can = {n for n, *_ in BAY} | {n for h in TU for n in h if n} | {'ngan3'}; O = {n: HAM[n]().mesh(mats, chatlieu.TEN) for n in TEN if n in can}; [setattr(o, 'hide_render', True) for o in O.values()]; tuong, treo = [q.mesh(mats, chatlieu.TEN) for q in bep()]
    def dat(n, x, y, z, s=1.0): o = O[n].copy(); sc.collection.objects.link(o); o.hide_render = False; o.scale = (s, s, s); o.location = (x - H.GOC[n] * s, -z, y); return o
    for n, x, s in BAY: dat(n, x, 0.07, 0.0 if n not in ('ca', 'le') else 0.12, s)
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = (1.0, 0.86, 0.68, 1); bg.inputs[1].default_value = 0.42; den_(sc, 'cuaso', (-6.5, -5.5, 6.5), (0, 0, 2.6), 760, (1, 0.86, 0.6), 2.6); den_(sc, 'lo', (5.5, -4.5, 1.0), (0, 0, 2), 210, (1, 0.62, 0.32), 1.6)
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.sensor_fit = 'VERTICAL'; sc.cycles.samples = 36; sc.cycles.use_denoising = True; sc.render.image_settings.file_format = 'PNG'
    def anh(ten, rx, ry, giua, cao, xa=16.0, nga=0.05): sc.render.resolution_x, sc.render.resolution_y = rx, ry; cam.data.angle = 2 * math.atan(cao / 2 / xa); d = Vector((0, -cos(nga), sin(nga))); cam.location = Vector((giua[0], 0, giua[1])) + d * xa; cam.rotation_euler = d.to_track_quat('Z', 'Y').to_euler(); sc.render.filepath = os.path.abspath(os.path.join(thu_muc, ten + '.png')); bpy.ops.render.render(write_still=True); print('PB chụp', ten)
    chi = H.A[2].split(',') if len(H.A) > 2 else ('bep-doc', 'bep-ngang', 'bep-canh')
    if 'bep-doc' in chi: anh('bep-doc', 720, 1080, (0.0, 3.0), 6.9)
    if 'bep-ngang' in chi: anh('bep-ngang', 1280, 800, (0.0, 3.0), 7.1)
    if 'bep-canh' in chi:
        treo.hide_render = True
        for i, h in enumerate(TU):
            x, y = (0.45 + (i % 2) * 3.36) , 1.02 + (i // 2) * 1.44; dat('ngan3', x, y, 0.05)
            for j, n in enumerate(h):
                if n: dat(n, x + (j - 1) * 1.02, y + 0.02, -0.12, 0.92)
        anh('bep-canh', 1280, 720, (0.35, 2.75), 5.6)


if __name__ == '__main__':
    H.main, H.A = H.main_, _A
    H.GOC = {n: 6.0 * (i + 1) for i, n in enumerate(TEN)}
    H.NHOM = tuple((n, HAM[n]) for n in TEN)
    H.chup_mau = chup
    if H.A[0] == 'mau': H.main()
    if H.A[0] == 'bep': chup_bep(H.A[1])
