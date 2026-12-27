# Món kỷ niệm của tám trò và giá đồng hồ cát Cúp Nhà. Cùng khối, chất liệu và cách nướng với vuon.py.
#   xem thử:  blender -b --factory-startup -P blender/kyniem.py -- xem anh.png <tên | tat> [khoảng cách]
#   xuất:     blender -b --factory-startup -P blender/kyniem.py -- xuat 2048   rồi   python3 blender/nen.py kyniem
import math
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.argv_goc = list(sys.argv)
import hangsoc as H  # noqa: E402
_A, H.main_, H.main = H.A, H.main, lambda: None
import vuon as V  # noqa: E402  (chỉ mượn các hàm dựng, không chạy)
from hangsoc import huong, B, DA, DO, GO, GO2, GO3, VANG, pick, rr  # noqa: E402
from khoi import Nhom, R, at, ball, beam, grid, lathe, nz  # noqa: E402
from vuon import ROM, long_den, ong  # noqa: E402
import bocu as X  # noqa: E402

pi, sin, cos = math.pi, math.sin, math.cos
DONG, DONG2, SAT = '#c08a3a', '#8f6428', '#2f3a38'
NHA = ('#b3261e', '#e3a72b', '#2a5db0', '#1f7a4d')


def nhom(ten): k = Nhom(ten); k.O = at((H.GOC[ten], 0, 0)); k.T = k.O; return k


def xong(k): k.T = np.eye(4); return k


def vong(r, d, y=0.0, n=26, a0=0.0, a1=2 * pi, dung=False): return ong([(cos(a) * r, y + (sin(a) * r if dung else 0), 0 if dung else sin(a) * r) for a in np.linspace(a0, a1, n)], [d] * n, 7)


def hon_da(k, n=5, r=0.2): [k.add(ball((0.1 + rr(0.03), 0.07, 0.09), 2, 0.8, 0.22), 'da', pick(DA), at((cos(a) * r, 0.03, sin(a) * r), (rr(0.4), a, 0))) for a in (0.4 + i * 2 * pi / n + rr(0.2) for i in range(n))]


def coden():
    """Cột đèn gang hai nhánh, hai lồng kính vàng, nơ đỏ giữa cột như phố Hogsmeade."""
    k = nhom('coden'); c = '#3f4448'; k.add(lathe([(0.2, -0.04), (0.2, 0.06), (0.15, 0.1), (0.13, 0.3), (0.15, 0.33), (0.1, 0.38), (0.07, 0.44)], 10), 'sat', c); k.add(lathe([(0.05, 0.42), (0.045, 1.0), (0.04, 1.62)], 12, lambda a, i: 0.006 * cos(a * 6)), 'sat', c)
    for y in (0.5, 1.2, 1.6): k.add(lathe([(0.05, y - 0.03), (0.075, y - 0.01), (0.075, y + 0.012), (0.05, y + 0.03)], 14), 'sat', '#5b6166')
    k.add(lathe([(0.04, 1.62), (0.07, 1.66), (0.075, 1.74), (0.04, 1.78), (0.05, 1.84), (0.0, 1.95)], 12), 'sat', c)
    for s in (-1, 1):
        k.add(X.ong([(0, 1.46, 0), (s * 0.14, 1.5, 0), (s * 0.27, 1.5, 0), (s * 0.31, 1.56, 0), (s * 0.31, 1.62, 0)], [0.026, 0.024, 0.022, 0.022, 0.03], 8), 'sat', c); k.add(X.ong([(s * 0.04, 1.3, 0)] + [(s * (0.16 + cos(a) * 0.06), 1.4 + sin(a) * 0.06, 0) for a in np.linspace(-2.4, 2.2, 9)], 0.013, 6), 'sat', c); k.add(lathe([(0.03, 1.61), (0.085, 1.64), (0.085, 1.66), (0.03, 1.67)], 12), 'sat', c, at((s * 0.31, 0, 0)))
        X.den_long(k, at((s * 0.31, 1.85, 0)), 1.25, c); k.add(X.ong([(s * 0.31, 1.46, 0), (s * 0.31, 1.36, 0)], 0.007, 4), 'sat', c)
        k.add(X.ong([(s * 0.31 + cos(a) * 0.1, 1.24 + sin(a) * 0.1, 0) for a in np.linspace(0, 2 * pi, 17)], 0.016, 6), 'la', '#3a6a34'); [X.canh(k, at((s * 0.31 + cos(a) * 0.1, 1.24 + sin(a) * 0.1, 0.0), (rr(2), 0, a + rr(1.4))), 0.075, 0.035, pick(X.LA)) for a in np.linspace(0, 6.2, 34)]; [X.hong(k, (s * 0.31 + cos(a) * 0.1, 1.24 + sin(a) * 0.1, 0.03), pick(('#d23a3a', '#f3e6cc')), 0.03) for a in (0.6, 2.2, 3.7, 5.2)]
    H.no_do_(k, at((0, 1.62, 0.07)), 1.25); X.day_leo(k, [(cos(t * 9) * 0.075, 0.45 + t * 0.95, sin(t * 9) * 0.075) for t in np.linspace(0, 1, 22)], 80, None, 0.06, None, None, (0, 0.3, 0.6), 0.04, 0.1); hon_da(k, 6, 0.24); return xong(k)


def quanco():
    """Quân mã đá trong bàn cờ phù thủy."""
    k = nhom('quanco'); D = '#cfc3a8'; k.add(lathe([(0.44, -0.04), (0.45, 0.1), (0.4, 0.15), (0.4, 0.2), (0.33, 0.25), (0.27, 0.34), (0.25, 0.42)], 26), 'da', D, vary=0.03); k.add(lathe([(0.37, 0.2), (0.38, 0.225), (0.36, 0.25)], 26), 'men', DONG)
    k.add(ong([(0.02, 0.36, 0), (0.04, 0.6, 0), (-0.02, 0.86, 0), (-0.05, 1.08, 0), (0.03, 1.27, 0), (0.12, 1.32, 0)], [0.25, 0.24, 0.225, 0.2, 0.165, 0.1], 16, 0.05), 'da', D, vary=0.03)
    k.add(ong([(0.02, 1.25, 0), (0.18, 1.2, 0), (0.36, 1.07, 0), (0.47, 0.98, 0)], [0.165, 0.15, 0.105, 0.09], 14, 0.04), 'da', D, vary=0.03); k.add(ong([(0.08, 1.12, 0), (0.24, 1.0, 0), (0.36, 0.92, 0)], [0.12, 0.09, 0.05], 12), 'da', '#c4b799', vary=0.03)
    for s in (-1, 1): k.add(ong([(-0.02, 1.33, s * 0.075), (-0.05, 1.48, s * 0.1), (-0.02, 1.56, s * 0.09)], [0.05, 0.038, 0.008], 7), 'da', D); k.add(ball((0.032, 0.034, 0.018), 1), 'men', '#2a1a12', at((0.16, 1.27, s * 0.128))); k.add(ball((0.016, 0.014, 0.012), 1), 'ho', '#5d5340', at((0.5, 1.01, s * 0.05)))
    for i in range(8): t = i / 7; k.add(beam(0.17, 0.12, 0.11, 0.03, 1, 0, 0.05), 'da', pick(['#b9ab8a', '#ad9e7c']), at((-0.13 - 0.12 * sin(t * pi * 0.9) + t * 0.05, 1.4 - t * 0.86, 0), (0, 0, 2.5 - t * 0.9)))
    k.add(vong(0.262, 0.024, 0.0, 22), 'vang', DONG, at((0.0, 0.74, 0), (0, 0, 0.12))); k.add(ball((0.045, 0.05, 0.03), 1), 'men', '#b3261e', at((0.25, 0.76, 0))); [k.add(ball((0.09, 0.03, 0.07), 1, 1, 0.3), 'bao', '#7f9a4a', at((cos(a) * 0.4, 0.17, sin(a) * 0.4))) for a in (0.7, 2.6, 4.4)]; return xong(k)


def tunho():
    """Tủ trang sức của Ginny: hộp nhung, đá quý, vương miện."""
    k = nhom('tunho'); [k.add(ong([(s * 0.44, 0, z), (s * 0.41, 0.22, z * 0.96), (s * 0.43, 0.42, z)], [0.03, 0.045, 0.04], 8), 'go', GO2) for s in (-1, 1) for z in (-0.17, 0.17)]
    B(k, 1.0, 0.26, 0.44, (0, 0.52, 0), c=GO3, mat='go', bev=0.03); B(k, 1.08, 0.05, 0.5, (0, 0.67, 0), c=GO2, mat='go'); [k.add(beam(0.4, 0.15, 0.02, 0.01, 1), 'go', '#a86f3f', at((s * 0.23, 0.52, 0.225))) for s in (-1, 1)]; [k.add(ball((0.026, 0.026, 0.02), 1), 'men', DONG, at((s * 0.23, 0.52, 0.245))) for s in (-1, 1)]
    k.add(beam(0.92, 0.07, 0.36, 0.025, 2), 'bao', '#7c2440', at((0, 0.72, 0.02), (0.1, 0, 0))); [k.add(ong([(s * 0.5, 0.68, -0.2), (s * 0.5, 1.22, -0.23)], [0.028, 0.024], 7), 'go', GO2) for s in (-1, 1)]; B(k, 1.06, 0.62, 0.04, (0, 0.98, -0.24), c=GO3, mat='go'); k.add(beam(0.9, 0.48, 0.02, 0.01, 1), 'bao', '#5d1c33', at((0, 0.98, -0.212)))
    k.add(ong([(cos(a) * 0.56, 1.2 + sin(a) * 0.24, -0.23) for a in np.linspace(0, pi, 11)], [0.04] * 11, 7), 'go', GO2); k.add(ball((0.05, 0.05, 0.03), 1), 'men', '#e14b8a', at((0, 1.44, -0.2)))
    for i, c in enumerate(('#d6303a', '#2f7fd0', '#36a35c', '#f0b52c', '#8d4bc0')): x = -0.36 + i * 0.18; k.add(ball((0.055, 0.045, 0.055), 1, 1.0), 'men', c, at((x, 0.79, 0.1 + 0.03 * (i % 2)), (rr(0.4), rr(1), 0)))
    k.T = k.O @ at((0, 0.93, -0.08), (0.25, 0, 0)); k.add(vong(0.15, 0.018, 0.0, 20), 'vang', '#e8b53a'); [k.add(ong([(cos(a) * 0.15, 0, sin(a) * 0.15), (cos(a) * 0.17, 0.12 + 0.05 * (i % 2 == 0), sin(a) * 0.17)], [0.018, 0.006], 5), 'vang', '#e8b53a') for i, a in enumerate(np.linspace(0, 2 * pi, 11)[:-1])]; k.add(ball((0.035, 0.04, 0.02), 1), 'men', '#2f7fd0', at((0, 0.05, 0.16))); k.T = k.O
    for s, c in ((-1, '#e8b53a'), (1, '#dfe6ee')): [k.add(ball((0.02, 0.02, 0.014), 1), 'men', c, at((s * 0.32 + cos(a) * 0.1, 1.0 + sin(a) * 0.15, -0.19))) for a in np.linspace(pi, 2 * pi, 9)]
    return xong(k)


def bunhin2():
    """Bù nhìn lính của Fred: đội nồi, cầm cào."""
    k = nhom('bunhin2'); X = '#55693f'; k.add(ong([(0, -0.1, 0), (0.01, 0.6, 0), (0, 1.5, 0)], [0.055, 0.05, 0.045], 8, 0.12), 'go', GO)
    for s in (-1, 1): k.add(ong([(s * 0.1, 0.74, 0), (s * 0.13, 0.42, 0.03), (s * 0.15, 0.17, 0.02)], [0.12, 0.105, 0.115], 12, 0.12), 'bao', '#6b5136'); [k.add(ong([(s * 0.15 + cos(a) * 0.05, 0.2, 0.02 + sin(a) * 0.05), (s * 0.15 + cos(a) * 0.11, 0.05 + rr(0.03), 0.02 + sin(a) * 0.1)], [0.012, 0.007], 4), 'bao', pick(ROM)) for a in (i * 0.7 for i in range(9))]
    k.add(lathe([(0.25, 0.62), (0.275, 0.68), (0.25, 0.9), (0.26, 1.1), (0.19, 1.26), (0.1, 1.3)], 28, lambda a, i: 0.014 * sin(a * 7)), 'bao', X); k.add(lathe([(0.268, 0.8), (0.285, 0.835), (0.268, 0.87)], 24), 'go', '#6f4327'); k.add(beam(0.09, 0.085, 0.03, 0.01, 1), 'men', VANG, at((0, 0.835, 0.275)))
    for x, y, c, a in ((0.12, 1.02, '#b8623a', 0.2), (-0.14, 0.72, '#c9a14a', -0.25)): k.add(beam(0.15, 0.14, 0.02, 0.008, 1), 'bao', c, at((x, y, 0.245), (0, x * 1.4, a)))
    k.add(ong([(-0.14, 1.18, 0), (-0.33, 1.06, 0.06), (-0.42, 0.9, 0.2)], [0.1, 0.095, 0.1], 12, 0.14), 'bao', X); k.add(ong([(0.14, 1.18, 0), (0.34, 1.12, 0.05), (0.46, 1.24, 0.12)], [0.1, 0.095, 0.1], 12, 0.14), 'bao', X)
    for p in ((-0.44, 0.87, 0.23), (0.49, 1.28, 0.14)): [k.add(ong([p, (p[0] + cos(a) * 0.1, p[1] + sin(a) * 0.1, p[2] + 0.05)], [0.013, 0.007], 4), 'bao', pick(ROM)) for a in (i * 0.62 for i in range(10))]
    k.add(ball((0.2, 0.215, 0.19), 3, 0.92, 0.05), 'bao', '#e5c48d', at((0, 1.5, 0))); [k.add(ball((0.034, 0.038, 0.018), 1), 'men', '#2a1a12', at((s * 0.078, 1.51, 0.178))) for s in (-1, 1)]; k.add(ong([(-0.1, 1.43, 0.165), (-0.04, 1.395, 0.187), (0.05, 1.395, 0.187), (0.105, 1.45, 0.163)], [0.01] * 4, 5), 'bao', '#5a2a1c'); [k.add(ong([(x, 1.375, 0.186), (x, 1.43, 0.188)], [0.007] * 2, 4), 'bao', '#5a2a1c') for x in (-0.05, 0, 0.05)]
    k.add(vong(0.17, 0.05, 1.31, 20), 'bao', DO); k.add(beam(0.22, 0.1, 0.04, 0.014, 1), 'bao', DO, at((0.12, 1.2, 0.2), (0, 0, 1.35)))
    k.T = k.O @ at((0, 1.6, -0.01), (0.12, 0, -0.1)); k.add(lathe([(0.235, 0.0), (0.262, 0.0), (0.262, 0.02), (0.24, 0.03), (0.235, 0.16), (0.2, 0.225), (0.01, 0.235)], 26), 'sat', '#8d949c'); [k.add(ong([(s * 0.235, 0.09, -0.05), (s * 0.31, 0.1, -0.04), (s * 0.31, 0.1, 0.04), (s * 0.235, 0.09, 0.05)], [0.016] * 4, 6), 'sat', '#5b6168') for s in (-1, 1)]; k.T = k.O
    k.T = k.O @ at((0.52, 0.0, 0.16), (0.03, 0, -0.06)); k.add(ong([(0, 0.0, 0), (0.01, 0.9, 0), (0, 1.86, 0)], [0.025, 0.023, 0.026], 8), 'go', GO3); k.add(beam(0.44, 0.045, 0.045, 0.012, 1), 'go', GO2, at((0, 1.86, 0))); [k.add(ong([(-0.19 + i * 0.076, 1.87, 0), (-0.19 + i * 0.076, 2.02, 0.02)], [0.012, 0.008], 5), 'sat', '#7b838b') for i in range(6)]; k.T = k.O; hon_da(k, 4, 0.2); return xong(k)


def kinhlup():
    """Kính lúp khổng lồ của George cắm nghiêng xuống cỏ."""
    k = nhom('kinhlup'); k.T = k.O @ at((-0.12, 0.0, 0), (-0.1, 0, -0.16)); k.add(lathe([(0.05, -0.1), (0.075, 0.0), (0.06, 0.2), (0.085, 0.42), (0.065, 0.58)], 14), 'go', '#8a3a24'); [k.add(lathe([(0.06, y - 0.03), (0.092, y), (0.06, y + 0.03)], 14), 'vang', DONG) for y in (0.14, 0.58)]; k.add(lathe([(0.04, 0.58), (0.035, 0.78)], 10), 'vang', DONG)
    k.add(ong([(cos(a) * 0.46, 1.22 + sin(a) * 0.46, 0) for a in np.linspace(0, 2 * pi, 34)], [0.052] * 34, 9), 'vang', DONG); k.add(lathe([(0.44, -0.012), (0.44, 0.0), (0.3, 0.035), (0.01, 0.05)], 30), 'nuoc', '#bfe4ee', at((0, 1.22, 0), (pi / 2, 0, 0))); k.add(lathe([(0.44, 0.012), (0.44, 0.0), (0.3, -0.035), (0.01, -0.05)][::-1], 30), 'nuoc', '#a9d4e2', at((0, 1.22, 0), (pi / 2, 0, 0)))
    k.add(ong([(cos(a) * 0.34, 1.22 + sin(a) * 0.34, 0.04) for a in np.linspace(1.9, 2.8, 8)], [0.008, 0.02, 0.026, 0.028, 0.028, 0.026, 0.02, 0.008], 6), 'nuoc', '#f6fdff'); [k.add(ball((0.03, 0.03, 0.03), 1), 'vang', DONG2, at((cos(a) * 0.52, 1.22 + sin(a) * 0.52, 0))) for a in (0.3, 1.57, 2.84)]; k.T = k.O; hon_da(k, 5, 0.2); [k.add(ball((0.1, 0.05, 0.08), 1, 1, 0.3), 'ho', '#6b4a30', at((cos(a) * 0.12 - 0.12, 0.02, sin(a) * 0.12))) for a in (0, 2, 4)]; return xong(k)


def dongho():
    """Đồng hồ mặt trời đúng giờ của Percy."""
    k = nhom('dongho'); C = '#d8cdb4'; k.add(lathe([(0.42, -0.05), (0.43, 0.08), (0.36, 0.1), (0.35, 0.17), (0.22, 0.24), (0.16, 0.36), (0.15, 0.58), (0.2, 0.7), (0.32, 0.76), (0.34, 0.82), (0.32, 0.85)], 8), 'da', C, vary=0.03); k.add(lathe([(0.17, 0.42), (0.185, 0.45), (0.17, 0.48)], 20), 'men', DONG)
    k.T = k.O @ at((0, 0.86, 0), (0.1, 0, 0)); k.add(lathe([(0.41, 0.0), (0.43, 0.025), (0.41, 0.05), (0.01, 0.055)], 34), 'vang', DONG); k.add(lathe([(0.35, 0.055), (0.35, 0.063), (0.01, 0.066)], 34), 'men', '#e6d3a0')
    for i in range(12): a = i / 12 * 2 * pi; k.add(beam(0.075 if i % 3 else 0.12, 0.012, 0.022 if i % 3 else 0.034, 0.004, 1), 'men', '#6a3a1c', at((cos(a) * 0.285, 0.068, sin(a) * 0.285), (0, -a, 0)))
    k.add(([(-0.02, 0.06, 0.2), (0.02, 0.06, 0.2), (0.02, 0.06, -0.2), (-0.02, 0.06, -0.2), (0.012, 0.34, -0.2), (-0.012, 0.34, -0.2)], [[0, 1, 4, 5], [1, 2, 4], [2, 3, 5, 4], [3, 0, 5]]), 'men', DONG2); k.add(ball((0.045, 0.045, 0.045), 1), 'men', '#e8b53a', at((0, 0.36, -0.2))); [k.add(ong([(0, 0.36, -0.2), (cos(a) * 0.1, 0.36 + sin(a) * 0.1, -0.2)], [0.012, 0.004], 5), 'men', '#e8b53a') for a in (i * pi / 4 for i in range(8))]; k.T = k.O
    [k.add(ball((0.12, 0.04, 0.09), 1, 1, 0.3), 'bao', '#7f9a4a', at((cos(a) * 0.38, 0.1, sin(a) * 0.38))) for a in (0.9, 3.0)]; return xong(k)


def otrung():
    """Ổ trứng rồng của Charlie, ủ bằng khăn len của mẹ."""
    k = nhom('otrung')
    for i in range(34): a, y = i * 2.4, 0.05 + (i % 5) * 0.05; r = 0.46 - (i % 5) * 0.012; k.add(ong([(cos(a - 0.45) * r, y + rr(0.02), sin(a - 0.45) * r), (cos(a) * (r + 0.05), y + 0.02, sin(a) * (r + 0.05)), (cos(a + 0.45) * r, y + rr(0.03), sin(a + 0.45) * r)], [0.024, 0.034, 0.02], 6, 0.15), 'go', pick(['#7a5232', '#8f6540', '#6a4428', '#a3764a']))
    k.add(ball((0.42, 0.13, 0.42), 2, 1, 0.12), 'bao', '#c9a45a', at((0, 0.14, 0)))
    for i in range(18): a0 = i / 18 * 4.6 + 0.3; k.add(ong([(cos(a) * 0.37, 0.27 + 0.025 * sin(a * 3), sin(a) * 0.37) for a in (a0, a0 + 0.13, a0 + 0.27)], [0.062] * 3, 8, 0.14), 'bao', DO if i % 2 else VANG)
    for (x, z, s, c, c2, q) in ((-0.13, -0.05, 1.12, '#3f8f5a', '#2c6a42', 0.12), (0.16, -0.08, 1.0, '#b8392c', '#8a2620', -0.16), (0.03, 0.16, 0.92, '#d6a12e', '#a87718', 0.05)):
        k.T = k.O @ at((x, 0.22, z), (0.08, 0.4, q), s); k.add(lathe([(0.03, 0.0), (0.11, 0.04), (0.155, 0.13), (0.155, 0.22), (0.115, 0.33), (0.05, 0.4), (0.008, 0.415)], 20), 'men', c)
        for h in range(5):
            n, y, r = (9, 9, 9, 7, 5)[h], 0.09 + h * 0.065, (0.147, 0.16, 0.152, 0.128, 0.09)[h]
            for j in range(n): a = (j + 0.5 * (h % 2)) / n * 2 * pi; k.add(ball((0.045, 0.045, 0.014), 1), 'men', c2 if (j + h) % 3 else c, at((cos(a) * r, y, sin(a) * r), (0, pi / 2 - a, 0)))
    k.T = k.O; hon_da(k, 5, 0.56); return xong(k)


def odenmau():
    """Lồng đèn kính màu Bill ghép từ mảnh vỡ."""
    k = nhom('odenmau'); k.add(ong([(0, -0.1, 0), (0.0, 0.7, 0), (0.02, 1.5, 0), (0.12, 1.86, 0), (0.34, 1.92, 0), (0.44, 1.8, 0)], [0.05, 0.036, 0.032, 0.028, 0.024, 0.018], 9), 'sat', '#4a3b30'); k.add(ong([(0.02, 1.35, 0), (0.12, 1.5, 0), (0.2, 1.72, 0), (0.28, 1.88, 0)], [0.016] * 4, 6), 'sat', '#4a3b30'); hon_da(k, 5, 0.17); [k.add(vong(0.07 + 0.01 * i, 0.012, 0.0, 14, 0, 5.2, True), 'men', DONG, at((0.09 + i * 0.05, 1.62 + i * 0.09, 0))) for i in range(2)]
    k.T = k.O @ at((0.44, 1.06, 0), (0, 0.2, 0)); k.add(ong([(0, 0.62, 0), (0, 0.76, 0)], [0.008, 0.008], 5), 'sat', '#333333'); k.add(lathe([(0.02, 0.62), (0.07, 0.58), (0.2, 0.5), (0.215, 0.47), (0.18, 0.46)], 6), 'vang', DONG2); k.add(lathe([(0.03, -0.06), (0.09, -0.03), (0.2, 0.01), (0.2, 0.035), (0.17, 0.05)], 6), 'vang', DONG2); k.add(ball((0.03, 0.045, 0.03), 1), 'vang', DONG, at((0, -0.09, 0)))
    M = ['#ff5a4a', '#ffb52e', '#59c46a', '#4aa3f0', '#b06be8', '#ff8ac0']
    for i in range(6):
        a0, a1 = i * pi / 3, (i + 1) * pi / 3
        for j in range(3):
            y0, y1, r0, r1 = 0.05 + j * 0.137, 0.05 + (j + 1) * 0.137, (0.172, 0.195, 0.2)[j], (0.195, 0.2, 0.188)[j]; k.add(([(cos(a0) * r0, y0, sin(a0) * r0), (cos(a1) * r0, y0, sin(a1) * r0), (cos(a1) * r1, y1, sin(a1) * r1), (cos(a0) * r1, y1, sin(a0) * r1)], [[3, 2, 1, 0]]), 'den', M[(i * 2 + j) % 6], vary=0.05)
            k.add(ong([(cos(a0) * r1, y1, sin(a0) * r1), (cos(a1) * r1, y1, sin(a1) * r1)], [0.011] * 2, 5), 'sat', '#2c2624')
        k.add(ong([(cos(a0) * 0.174, 0.04, sin(a0) * 0.174), (cos(a0) * 0.2, 0.28, sin(a0) * 0.2), (cos(a0) * 0.19, 0.47, sin(a0) * 0.19)], [0.013] * 3, 5), 'sat', '#2c2624')
    k.T = k.O; return xong(k)


def cupnha():
    """Nhà đá vòm nhọn che bốn đồng hồ cát Cúp Nhà, khiên bốn màu giữa nóc; cát, ống kính và cờ do game vẽ."""
    k = nhom('cupnha'); D_ = ['#b5aa96', '#a89d89', '#c2b8a4', '#9c917e']
    for i in range(7): k.add(ball((0.26, 0.09, 0.36), 2, 0.4, 0.03), 'dasach', pick(D_), at((-1.35 + i * 0.45, 0.05, 0)))
    k.add(ball((1.5, 0.07, 0.3), 3, 0.25, 0.01), 'dasach', '#beb39e', at((0, 0.2, 0)))
    for i in range(5):
        x = -1.42 + i * 0.71; k.add(lathe([(0.085, 0.25), (0.095, 0.3), (0.055, 0.36), (0.05, 1.3), (0.06, 1.33), (0.09, 1.42), (0.1, 1.47)], 14), 'dasach', pick(D_), at((x, 0, 0.0))); k.add(ball((0.11, 0.04, 0.16), 2, 0.4), 'dasach', '#c2b8a4', at((x, 1.5, 0)))
        k.add(lathe([(0.08, 1.98), (0.085, 2.04), (0.04, 2.08), (0.05, 2.14), (0.0, 2.32)], 8), 'dasach', '#b5aa96', at((x, -0.02 if i % 4 else -0.32, 0))) if i != 2 else None
    # tường mái có vòm nhọn khoét dưới
    P = []
    for i in range(4):
        x0 = -1.42 + i * 0.71
        for t in np.linspace(0, 1, 13): u = abs(2 * t - 1); P.append((x0 + 0.06 + 0.59 * t, 1.5 + 0.34 * (1 - u ** 1.7) ** 0.75))
    top = lambda x: 1.72 + 0.44 * (1 - (abs(x) / 1.55) ** 1.2)
    for z, s in ((0.13, 1), (-0.13, -1)): V = [(x, y, z) for x, y in P] + [(x, max(y + 0.05, top(x)), z) for x, y in P]; n = len(P); k.add(huong((V, [[i, i + 1, n + i + 1, n + i] for i in range(n - 1)]), (0, 0, s)), 'dasach', '#aca18d', vary=0)
    n = len(P); k.add((sum([[(x, y, z) for x, y in P] for z in (0.13, -0.13)], []), [[i, i + 1, n + i + 1, n + i][::-1] for i in range(n - 1)]), 'dasach', '#8f8471', vary=0)
    for i in range(4): k.add(X.ong([(x, y, 0.14) for x, y in P[i * 13:(i + 1) * 13]], 0.03, 6), 'dasach', '#c6bca8'); c = -1.065 + i * 0.71; k.add(X.ong([(c + cos(a) * 0.085, 1.68 + sin(a) * 0.07, 0.145) for a in np.linspace(0, 2 * pi, 13)], 0.014, 5), 'dasach', '#c6bca8')
    for i in range(14):
        a, b = -1.56 + i * 3.12 / 14, -1.56 + (i + 1) * 3.12 / 14; p, q = np.array([a, top(a) + 0.04, 0]), np.array([b, top(b) + 0.04, 0]); k.add(ball((np.linalg.norm(q - p) * 0.54, 0.065, 0.2), 2, 0.4, 0.03), 'dasach', pick(D_), X.truc((p + q) / 2, q - p, (0, 1, 0)))
    # khiên bốn màu
    S = [(-0.24, 0.26), (0, 0.3), (0.24, 0.26), (0.24, 0.0), (0.16, -0.19), (0, -0.32), (-0.16, -0.19), (-0.24, 0.0)]; M = at((0, 1.98, 0.17)); m = len(S); V = [(a * q, b * q, z) for q, z in ((1.0, 0.0), (1.0, 0.05), (0.84, 0.065)) for a, b in S]; k.add((V, [[i, (i + 1) % m, m + (i + 1) % m, m + i][::-1] for i in range(m)] + [[m + i, m + (i + 1) % m, 2 * m + (i + 1) % m, 2 * m + i][::-1] for i in range(m)]), 'sat', '#a7a9ae', M, vary=0)
    s8 = [(a * 0.84, b * 0.84, 0.062) for a, b in S]; ct = (0, 0.02, 0.066); mid = {'t': s8[1], 'd': s8[5], 'l': s8[7], 'r': s8[3]}
    for F_, c in (([s8[0], s8[1], ct, s8[7]], '#c02a2a'), ([s8[1], s8[2], s8[3], ct], '#3f9a3a'), ([s8[7], ct, s8[5], s8[6]], '#e8b52c'), ([ct, s8[3], s8[4], s8[5]], '#3a6ab8')): k.add(huong((F_, [[0, 1, 2, 3]]), (0, 0, 1)), 'men', c, M, vary=0)
    for i in range(4):
        x = -1.065 + i * 0.71
        for y in (0.31, 1.41): k.add(lathe([(0.0, y - 0.04), (0.23, y - 0.04), (0.25, y - 0.02), (0.25, y + 0.02), (0.23, y + 0.04), (0.0, y + 0.04)], 22), 'go', '#8a5226', at((x, 0, 0)))
        [k.add(X.ong([(x + cos(a) * 0.215, 0.33, sin(a) * 0.215), (x + cos(a) * 0.215, 1.4, sin(a) * 0.215)], 0.015, 6), 'go', '#a4662c') for a in (0.75, 2.4, 3.9, 5.5)]; k.add(lathe([(0.05, 0.845), (0.066, 0.865), (0.05, 0.885)], 14), 'men', DONG, at((x, 0, 0)))
    for i in range(4): x = -1.42 + i * 0.71; X.day_leo(k, [(x + t * 0.71, 0.3 - 0.1 * sin(pi * t), 0.31) for t in np.linspace(0, 1, 7)], 26, None, 0.055, None, None, (0, 0.2, 1), 0.05); [k.add(ball((0.016, 0.02, 0.016), 1), 'den', '#ffe08a', at((x + t * 0.71, 0.29 - 0.1 * sin(pi * t), 0.36))) for t in (0.15, 0.4, 0.65, 0.9)]
    return xong(k)


def bien():
    """Biển gỗ khắc tên trại cũ, treo dưới xà ngang; chữ do game viết lên mặt ván."""
    k = nhom('bien')
    for s in (-1, 1):
        k.add(ong([(s * 0.72, -0.12, 0), (s * 0.715, 0.7, 0.01), (s * 0.73, 1.42, -0.01), (s * 0.72, 1.62, 0)], [0.075, 0.062, 0.058, 0.05], 11, 0.1), 'go', GO2); k.add(ball((0.07, 0.05, 0.07), 2, 1, 0.1), 'go', GO3 if isinstance(GO3, str) else pick(GO3), at((s * 0.72, 1.64, 0)))
        k.add(ong([(s * 0.71, 1.12, 0), (s * 0.6, 1.3, 0), (s * 0.44, 1.41, 0)], [0.03, 0.032, 0.03], 8, 0.08), 'go', GO2)
        for y in (1.2, 1.265, 1.33): k.add(ong([(s * 0.44 + cos(a) * 0.018, y + sin(a) * 0.038, 0.0) for a in np.linspace(0, 2 * pi, 9)], [0.0085] * 9, 5), 'vang', DONG2, at((0, 0, 0.0)))
        k.add(ball((0.03, 0.03, 0.03), 1), 'vang', DONG, at((s * 0.44, 1.14, 0.055)))
    B(k, 1.74, 0.12, 0.13, (0, 1.45, 0), c=GO2); [B(k, 1.86 - i * 0.02, 0.035, 0.2, (0, 1.55 + i * 0.035, (0.075 if i % 2 else -0.075)), c=pick(DO) if not isinstance(DO, str) else DO) for i in range(2)]
    for i, h in enumerate((0.2, 0.19, 0.19)): B(k, 1.16 - (i % 2) * 0.03, h, 0.07, (rr(0.008), 0.72 + i * 0.193, 0), c='#c98f4e' if i != 1 else '#d39a58')
    for y in (0.6, 1.225): k.add(beam(1.24, 0.05, 0.1, 0.016, 2, 0, 0.03), 'go', GO2 if isinstance(GO2, str) else pick(GO2), at((0, y, 0)))
    for s in (-1, 1): k.add(beam(0.05, 0.62, 0.1, 0.016, 2, 0, 0.03), 'go', GO2 if isinstance(GO2, str) else pick(GO2), at((s * 0.6, 0.91, 0)))
    k.T = k.O @ at((-0.38, 1.6, 0.0), (0, 0.25, 0), 0.92)
    k.add(lathe([(0.03, 0.0), (0.1, 0.02), (0.125, 0.1), (0.11, 0.2), (0.1, 0.25), (0.112, 0.31), (0.09, 0.38), (0.03, 0.41)], 18), 'go', '#a9713a')
    for s in (-1, 1): k.add(ball((0.043, 0.043, 0.02), 2), 'men', '#ffe9b8', at((s * 0.045, 0.31, 0.092))); k.add(ball((0.02, 0.022, 0.014), 1), 'men', '#2c1c12', at((s * 0.045, 0.31, 0.112))); k.add(ong([(s * 0.05, 0.37, 0.03), (s * 0.085, 0.43, 0.02), (s * 0.1, 0.47, 0.01)], [0.026, 0.018, 0.004], 7), 'go', '#8a5a2c'); k.add(ball((0.035, 0.095, 0.06), 2), 'go', '#8a5a2c', at((s * 0.115, 0.15, 0.0), (0, 0, s * 0.12)))
    k.add(ball((0.016, 0.026, 0.02), 1), 'men', '#e8a03a', at((0, 0.285, 0.115))); k.T = k.O
    k.add(ong([(0.72 + cos(a * 2.1) * 0.085, 0.02 + a * 0.24, sin(a * 2.1) * 0.085) for a in np.linspace(0, 6.4, 40)], [0.013] * 40, 5), 'go', '#5c7a34')
    for i in range(30): a = i * 0.215; k.add(ball((0.062, 0.018, 0.05), 1, 1, 0.2), 'bao', pick(('#5f9a38', '#74ad3f', '#4b8431')), at((0.72 + cos(a * 2.1) * 0.13 + rr(0.03), 0.05 + a * 0.24, sin(a * 2.1) * 0.13 + rr(0.02)), (rr(0.7), a * 2.1, 0.5 + rr(0.4))))
    for i, c in enumerate(('#fff1d6', '#ffd35a', '#f29ab4', '#fff1d6')): a = 0.9 + i * 1.45; k.add(ball((0.036, 0.03, 0.036), 1), 'men', c, at((0.72 + cos(a * 2.1) * 0.17, 0.09 + a * 0.24, sin(a * 2.1) * 0.17)))
    k.T = k.O @ at((-0.72, 0, 0)); hon_da(k, 5, 0.17); k.T = k.O @ at((0.72, 0, 0)); hon_da(k, 5, 0.17); return xong(k)


TEN = ('coden', 'quanco', 'tunho', 'bunhin2', 'kinhlup', 'dongho', 'otrung', 'odenmau', 'cupnha', 'bien')
H.main, H.A = H.main_, _A
H.GOC = {n: 6.0 * (i + 1) for i, n in enumerate(TEN)}
H.XOAY = {}
H.GOC_MAU = {'coden': 0.0, 'cupnha': 0.35}
H.GIU = set(TEN)
H.NHOM = tuple((n, globals()[n]) for n in TEN)
H.CHE = H.AO = {n: [n] for n in TEN}
H.XEM = {n: [n] for n in TEN}
H.RA = 'nuong-kyniem'
if H.A[0] == 'xem' and H.A[2] == 'tat':
    H.XEM = {'tat': list(TEN)}; H.GOC = {n: (i % 4) * 2.1 - 3.2 if i < 8 else 0.2 for i, n in enumerate(TEN)}; Z = {n: (i // 4) * 2.6 for i, n in enumerate(TEN)}
    def nhom(ten): k = Nhom(ten); k.O = at((H.GOC[ten], 0, Z[ten] - 4.4)); k.T = k.O; return k
H.main()
