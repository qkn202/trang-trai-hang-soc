# Hai món của album ảnh: giá ảnh ngoài sân (tấm ảnh của người chơi treo giữa khung) và máy ảnh Muggle trên chân gỗ của bác Arthur.
#   xem thử:  blender -b --factory-startup -P blender/anh.py -- xem anh.png <tên> [khoảng cách]
#   xuất:     blender -b --factory-startup -P blender/anh.py -- xuat 2048   rồi   python3 blender/nen.py anh
import math
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hangsoc as H  # noqa: E402
_A, H.main_, H.main = H.A, H.main, lambda: None
import vuon as V  # noqa: E402,F401  (chỉ mượn các hàm dựng, không chạy)
from hangsoc import B, GO, GO2, GO3, pick, rr  # noqa: E402
from khoi import grid, Nhom, at, ball, beam, lathe  # noqa: E402
from vuon import ong  # noqa: E402
import bocu as X  # noqa: E402

pi, sin, cos = math.pi, math.sin, math.cos
DONG, DONG2, KEM = '#d9a03a', '#a87326', '#fff4dc'
XANH = ('#6f9b45', '#5d8a3a', '#86b156')


def nhom(ten): k = Nhom(ten); k.O = at((H.GOC[ten], 0, 0)); k.T = k.O; return k
def xong(k): k.T = np.eye(4); return k


def hoa_nho(k, p, c, s=1.0):
    for i in range(5): a = i * 2 * pi / 5 + rr(0.3); k.add(ball((0.034 * s, 0.026 * s, 0.014 * s), 1), 'bao', c, at((p[0] + cos(a) * 0.034 * s, p[1] + sin(a) * 0.034 * s, p[2]), (0, 0, a)))
    k.add(ball((0.018 * s,) * 3, 1), 'men', '#f3bd3f', at((p[0], p[1], p[2] + 0.012 * s)))


def giaanh():
    """Giá vẽ ba chân, khung gỗ sơn viền đồng, lòng khung màu kem để dán ảnh, dây hoa vắt góc, mái che nhỏ."""
    k = nhom('giaanh'); Z = 0.02
    for s in (-1, 1): X.van(k, (s * 0.4, 0.0, 0.1), (s * 0.13, 1.5, -0.02), 0.062, 0.05, GO2, (0, 0, 1)); k.add(ball((0.05, 0.03, 0.05), 2), 'sat', '#6b5a46', at((s * 0.4, 0.015, 0.1)))
    X.van(k, (0, 0.0, -0.46), (0, 1.42, -0.06), 0.06, 0.05, GO3, (1, 0, 0)); B(k, 0.72, 0.055, 0.1, (0, 0.44, 0.1), (0, 0, 0), GO3); B(k, 0.5, 0.045, 0.04, (0, 0.3, 0.06), (0, 0, 0), GO2)
    y, w = 0.86, 0.37; k.add(grid(lambda u, v: ((u - 0.5) * 2 * w, y + (v - 0.5) * 2 * w, Z + 0.07), 2, 2), 'bao', KEM); B(k, 2 * w + 0.04, 2 * w + 0.04, 0.03, (0, y, Z + 0.045), (0, 0, 0), GO3, 1, 0.006)
    for s in (-1, 1): B(k, 0.075, 2 * w + 0.15, 0.065, (s * (w + 0.03), y, Z + 0.075), (0, 0, 0), '#b8512f', 4, 0.014, 'son'); B(k, 2 * w + 0.15, 0.075, 0.065, (0, y + s * (w + 0.03), Z + 0.076), (0, 0, 0), '#b8512f', 4, 0.014, 'son')
    for s in (-1, 1): k.add(ong([(s * (w - 0.012), y - w + 0.012, Z + 0.112), (s * (w - 0.012), y, Z + 0.112), (s * (w - 0.012), y + w - 0.012, Z + 0.112)], [0.011] * 3, 6), 'vang', DONG); k.add(ong([(-w + 0.012, y + s * (w - 0.012), Z + 0.112), (0, y + s * (w - 0.012), Z + 0.112), (w - 0.012, y + s * (w - 0.012), Z + 0.112)], [0.011] * 3, 6), 'vang', DONG)
    for a in (-1, 1):
        for b in (-1, 1): k.add(ball((0.045, 0.045, 0.024), 2), 'vang', DONG, at((a * (w + 0.03), y + b * (w + 0.03), Z + 0.11)))
    for s in (-1, 1):
        k.add(beam(0.56, 0.035, 0.26, 0.01, 2, 0.006, 0.006), 'go', GO3, at((s * 0.24, 1.41, 0.05), (0, 0, -s * 0.42)))
        for r in range(3):
            for j in range(4): t = 0.03 + r * 0.17; k.add(ball((0.1, 0.018, 0.042), 2, 0.6, 0.06), 'ngoi', pick(('#c0563a', '#ad4a30', '#cf6a48')), at((s * (0.04 + t * 0.91), 1.525 - t * 0.41, -0.06 + j * 0.075), (0, 0, -s * 0.42)))
    k.add(ball((0.045, 0.04, 0.16), 2, 0.8), 'ngoi', '#a4452c', at((0, 1.54, 0.05)))
    for i in range(16): t = i / 15; q = (-w - 0.08 + 0.42 * t, y + w + 0.09 - 0.05 * sin(t * pi), Z + 0.12); X.la_xuan(k, X.truc(q, (rr(1), -0.7, rr(0.5)), (rr(0.5), 0.4, 0.9)), 0.075 + rr(0.012), pick(XANH), 'bao')
    for p, c, s in (((-w - 0.04, y + w + 0.07, 0.17), '#f2c9d6', 1.5), ((-w + 0.1, y + w + 0.08, 0.17), '#fff6e4', 1.2), ((-w + 0.22, y + w + 0.05, 0.17), '#f0a24a', 1.1), ((w + 0.05, y - w - 0.02, 0.15), '#f2c9d6', 1.2)): hoa_nho(k, p, c, s)
    B(k, 0.2, 0.09, 0.1, (0.2, 0.51, 0.13), (0, 0.2, 0), GO, 3, 0.012); return xong(k)


def mayanh():
    """Máy ảnh hộp gỗ viền đồng, ống bễ da, chân ba khúc, vải đen phủ sau; bên cạnh là chồng phim kính."""
    k = nhom('mayanh'); c = (0, 1.08, 0)
    for i in range(3): a = i * 2 * pi / 3 + pi / 2 + 0.35; X.van(k, (cos(a) * 0.36, 0.0, sin(a) * 0.32), (cos(a) * 0.05, 0.92, sin(a) * 0.05), 0.045, 0.04, GO2, (sin(a), 0, -cos(a))); k.add(ball((0.032, 0.05, 0.032), 2), 'vang', DONG, at((cos(a) * 0.36, 0.03, sin(a) * 0.32))); k.add(ball((0.036, 0.03, 0.036), 2), 'vang', DONG2, at((cos(a) * 0.2, 0.48, sin(a) * 0.18)))
    k.add(lathe([(0.0, 0), (0.09, 0.0), (0.09, 0.03), (0.13, 0.04), (0.13, 0.06), (0.0, 0.06)], 20), 'vang', DONG, at((0, 0.9, 0)))
    B(k, 0.36, 0.33, 0.15, (0, c[1] + 0.06, -0.09), (0, 0, 0), '#8a4b27', 4, 0.016, 'son'); B(k, 0.28, 0.26, 0.05, (0, c[1] + 0.05, 0.2), (0, 0, 0), '#8a4b27', 4, 0.012, 'son'); B(k, 0.3, 0.035, 0.42, (0, c[1] - 0.105, 0.05), (0, 0, 0), GO3, 2)
    for i in range(8): z = -0.005 + i * 0.024; w = (0.27 - 0.007 * i) * (1.0 if i % 2 else 0.88); B(k, w, w * 0.94, 0.016, (0, c[1] + 0.055, z), (0, 0, 0), '#4b2f2a' if i % 2 else '#7d3b30', 1, 0.004, 'bao')
    for s in (-1, 1):
        for t in (-1, 1): k.add(ball((0.022, 0.022, 0.016), 1), 'vang', DONG, at((s * 0.16, c[1] + 0.06 + t * 0.145, -0.01)))
    k.add(lathe([(0.0, 0), (0.085, 0.0), (0.09, 0.02), (0.075, 0.035), (0.07, 0.1), (0.082, 0.11), (0.08, 0.135), (0.058, 0.138), (0.055, 0.1), (0.0, 0.098)], 24), 'vang', DONG, at((0, c[1] + 0.055, 0.22), (pi / 2, 0, 0))); k.add(ball((0.056, 0.056, 0.03), 3), 'nuoc', '#5fa0b8', at((0, c[1] + 0.055, 0.32)))
    k.add(ball((0.03, 0.03, 0.03), 2), 'vang', DONG, at((0.13, c[1] + 0.25, -0.05))); k.add(lathe([(0.0, 0), (0.07, 0.02), (0.1, 0.07), (0.0, 0.03)], 18), 'vang', '#e8cf8e', at((-0.12, c[1] + 0.25, 0.0), (1.1, 0, 0)))
    k.add(grid(lambda u, v: ((u - 0.5) * (0.42 + v * 0.12), c[1] + 0.245 - v * v * 0.52 - 0.03 * abs(u - 0.5), -0.05 - 0.17 * min(1, v * 2.2) - 0.03 * sin(u * 15) * v), 16, 10), 'bao', '#3d3432'); k.add(grid(lambda u, v: ((0.5 - u) * (0.42 + v * 0.12), c[1] + 0.24 - v * v * 0.52 - 0.03 * abs(u - 0.5), -0.045 - 0.17 * min(1, v * 2.2) + 0.03 * sin(u * 15) * v), 16, 10), 'bao', '#342c2b')
    for i in range(4): B(k, 0.2 - i * 0.01, 0.03, 0.17, (0.3, 0.02 + i * 0.033, 0.16), (0, 0.3 + rr(0.25), 0), pick(('#9a6a3c', '#7e5430', '#b98a52')), 2, 0.005)
    return xong(k)


TEN = ('giaanh', 'mayanh')
H.main, H.A = H.main_, _A
H.GOC = {n: 5.0 * (i + 1) for i, n in enumerate(TEN)}
H.XOAY = {}
H.GIU = set(TEN)
H.NHOM = tuple((n, globals()[n]) for n in TEN)
H.CHE = H.AO = {n: [n] for n in TEN}
H.XEM = {n: [n] for n in TEN}
H.RA = 'nuong-anh'
H.main()
