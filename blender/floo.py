# Lò sưởi Floo ngoài sân: cửa để sang trại bạn bè. Lửa xanh lá, hũ bột Floo trên bệ, giỏ củi và chổi dựng bên.
#   xem thử:  blender -b --factory-startup -P blender/floo.py -- xem floo.png lofloo [khoảng cách]
#   xuất:     blender -b --factory-startup -P blender/floo.py -- xuat 2048   rồi   python3 blender/nen.py floo
import math
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hangsoc as H  # noqa: E402
_A, H.main_, H.main = H.A, H.main, lambda: None
import vuon as V  # noqa: E402  (chỉ mượn các hàm dựng, không chạy)
from hangsoc import B, GO, GO2, GO3, pick, rr  # noqa: E402
from khoi import grid, Nhom, at, ball, beam, lathe  # noqa: E402
from vuon import cui, ong  # noqa: E402
import bocu as X  # noqa: E402

pi, sin, cos = math.pi, math.sin, math.cos
DONG, DAM = '#d9a03a', '#1c110a'
DA_ = ('#c9b692', '#b9a47e', '#d6c6a2', '#a8946f', '#bfae8c')


def nhom(ten): k = Nhom(ten); k.O = at((H.GOC[ten], 0, 0)); k.T = k.O; return k
def xong(k): k.T = np.eye(4); return k


def luoi_lua(k, x, z, h, w, c, ng=0.0):
    """Một lưỡi lửa dẹt, chân tròn, ngọn cong sang một bên."""
    f = lambda u, v: (x + (u - 0.5) * 2 * w * (sin(min(1, v * 1.25 + 0.16) * pi) ** 0.75) * (1 - v * 0.35) + ng * v * v, 0.2 + v * h, z + 0.05 * sin(u * pi) * (1 - v))
    k.add(H.huong(grid(f, 8, 9), (0, 0, 1)), 'bao', c, vary=0)


def lofloo():
    """Lò sưởi đá: bệ đá phẳng, hai trụ đá xếp, cung đá trên miệng lò, bệ gỗ dày, thân thu dần lên ống khói gạch có mái nhỏ."""
    k = nhom('lofloo'); d = 0.62; mieng = lambda x, y: abs(x) < 0.4 and y < 0.62 - 0.5 * x * x
    for i in range(5): a = -0.9 + i * 0.36; k.add(ball((0.19, 0.055, 0.2), 2, 0.42, 0.04), 'dasach', pick(DA_), at((a + 0.18, 0.05, 0.42 + rr(0.02)), (0, rr(0.05), 0)))
    k.add(ball((0.88, 0.06, 0.42), 2, 0.3, 0.02), 'dasach', '#a8946f', at((0, 0.05, 0.0)))
    for q, ww, zz in ((0, 1.5, 0), (1, d, pi / 2), (-1, d, -pi / 2)):
        T = at((q * 0.75, 0.08, 0 if q else d / 2), (0, zz, 0)); V.da_sach(k, T, ww, 0.86, 5, 7 if q == 0 else 3, DA_, 0.15, mieng if q == 0 else None); k.add(H.huong(grid(lambda u, v: ((u - 0.5) * ww, v * 0.86, -0.05), 2, 2), (0, 0, 1)), 'ho', '#7a6c4e') if q else None
    # lòng lò: vách tối, ánh xanh hắt lên hai bên
    k.add(H.huong(grid(lambda u, v: ((u - 0.5) * 0.9, 0.08 + v * 0.64, 0.02), 2, 2), (0, 0, 1)), 'go', DAM, vary=0)
    for s in (-1, 1): k.add(H.huong(grid(lambda u, v: (s * 0.42, 0.08 + v * 0.6, 0.02 + u * 0.3), 2, 2), (-s, 0, 0)), 'ho', '#2f5b41', vary=0)
    k.add(H.huong(grid(lambda u, v: ((u - 0.5) * 0.84, 0.115, 0.02 + v * 0.36), 2, 2), (0, 1, 0)), 'ho', '#3a2a1c', vary=0)
    for i in range(9): a = (i + 0.5) / 9 * pi; k.add(ball((0.075, 0.088, 0.11), 2, 0.45, 0.04), 'dasach', pick(('#e0d1ac', '#cdbb93')), V.truc_(cos(a) * 0.45, 0.42 + sin(a) * 0.36, d / 2 + 0.055, a))
    for s in (-1, 1):
        for j in range(3): k.add(ball((0.075, 0.062, 0.11), 2, 0.45, 0.04), 'dasach', pick(('#e0d1ac', '#cdbb93')), at((s * 0.46, 0.13 + j * 0.115, d / 2 + 0.055)))
    # củi và lửa xanh
    for x, r in ((-0.14, 0.35), (0.12, -0.3), (0.0, 0.05)): cui(k, (x, 0.18 + 0.05 * (r == 0.05), 0.2), 0.46, 0.055, (pi / 2, 0, pi / 2 + r))
    for x, h, w, c, ng, z in ((-0.18, 0.34, 0.14, '#27b366', -0.05, 0.27), (0.18, 0.37, 0.14, '#2dbb6c', 0.06, 0.27), (0.0, 0.46, 0.18, '#3fd07c', 0.03, 0.29), (-0.08, 0.3, 0.1, '#8bf5ae', -0.03, 0.34), (0.1, 0.27, 0.09, '#8bf5ae', 0.04, 0.34), (0.01, 0.21, 0.07, '#f2fff5', 0.0, 0.38)): luoi_lua(k, x, z, h, w, c, ng)
    # bệ gỗ
    X.van(k, (-0.86, 1.0, 0.14), (0.86, 1.0, 0.14), 0.62, 0.11, GO2, (0, 1, 0)); X.van(k, (-0.8, 0.915, 0.13), (0.8, 0.915, 0.13), 0.54, 0.07, GO3, (0, 1, 0))
    for s in (-1, 1): X.van(k, (s * 0.62, 0.66, 0.4), (s * 0.62, 0.9, 0.46), 0.12, 0.1, GO3, (1, 0, 0))
    # thân trên thu dần, gạch cũ
    for j in range(4):
        w = 1.02 - j * 0.15; y = 1.14 + j * 0.155; n = 5 - j // 2
        for i in range(n): a = (i + 0.5 + (j % 2) * 0.25) / n - 0.5; k.add(ball((w / n * 0.53, 0.078, 0.23 - j * 0.02), 2, 0.4, 0.05), 'dasach', pick(DA_), at((max(-0.42, min(0.42, a)) * w, y, -0.05), (rr(0.02), 0, rr(0.03))))
    for y in range(4):
        for q in range(4): k.add(beam(0.3, 0.11, 0.11, 0.016, 2, 0.008, 0.006), 'gach', pick(('#b5573a', '#a44a30', '#c46a48')), at((0, 1.79 + y * 0.118, -0.06), (0, q * pi / 2 + rr(0.02), 0)) @ at(((-1) ** y * 0.05, 0, 0.115)))
    for q in range(4): k.add(ball((0.235, 0.045, 0.085), 2, 0.4, 0.03), 'dasach', '#cdbb93', at((0, 2.27, -0.06), (0, q * pi / 2, 0)) @ at((0, 0, 0.145)))
    k.add(beam(0.24, 0.02, 0.24, 0.0, 1), 'go', DAM, at((0, 2.29, -0.06)))
    for a, b in ((-1, -1), (-1, 1), (1, -1), (1, 1)): X.van(k, (a * 0.16, 2.28, -0.06 + b * 0.14), (a * 0.16, 2.46, -0.06 + b * 0.14), 0.04, 0.04, GO3)
    for s in (-1, 1):
        for r in range(2):
            for j in range(4): t = 0.05 + r * 0.14; k.add(ball((0.1, 0.018, 0.055), 2, 0.6, 0.06), 'ngoi', pick(('#c0563a', '#ad4a30', '#cf6a48')), at((s * (0.03 + t * 0.85), 2.6 - t * 0.55, -0.24 + j * 0.12), (0, 0, -s * 0.55)))
    k.add(ball((0.05, 0.045, 0.25), 2, 0.8), 'ngoi', '#a4452c', at((0, 2.615, -0.06)))
    # trên bệ: hũ bột Floo, nến, đồng hồ cát nhỏ, dây thường xuân
    k.add(lathe([(0.0, 0), (0.085, 0.0), (0.11, 0.05), (0.115, 0.13), (0.09, 0.18), (0.1, 0.2), (0.1, 0.22), (0.078, 0.22), (0.0, 0.19)], 22), 'men', '#c8622f', at((0.56, 1.055, 0.27)))
    k.add(ball((0.08, 0.05, 0.08), 2, 0.8, 0.12), 'bao', '#4fd486', at((0.56, 1.265, 0.27))); k.add(lathe([(0.108, 0.075), (0.121, 0.08), (0.121, 0.1), (0.112, 0.105)], 22), 'men', DONG, at((0.56, 1.055, 0.27)))
    for x, h in ((-0.6, 0.2), (-0.44, 0.13)): k.add(lathe([(0.0, 0), (0.075, 0.0), (0.08, 0.02), (0.04, 0.03), (0.036, 0.03 + h), (0.0, 0.035 + h)], 16), 'vua', '#f3e6c8', at((x, 1.055, 0.26))); k.add(ball((0.02, 0.045, 0.02), 2, 0.8), 'phong', '#ffd27a', at((x, 1.055 + h + 0.085, 0.26)))
    X.day_leo(k, [(-0.86, 1.08, 0.42), (-0.62, 1.03, 0.47), (-0.34, 1.06, 0.47), (-0.1, 1.02, 0.47)], 22, None, 0.062)
    X.day_leo(k, [(0.8, 0.12, 0.4), (0.84, 0.5, 0.37), (0.8, 0.82, 0.38), (0.84, 1.04, 0.46)], 20, None, 0.062)
    # giỏ củi bên trái, chổi bên phải, bậc đá trước lò
    for i in range(3): cui(k, (-0.98, 0.09 + (i == 2) * 0.13, 0.3 + (i % 2) * 0.17 + (i == 2) * 0.08), 0.42, 0.075, (0, 0, pi / 2 + rr(0.1)))
    X.van(k, (1.02, 0.1, 0.34), (0.93, 1.2, 0.16), 0.04, 0.04, GO); k.add(lathe([(0.0, 0.0), (0.095, 0.0), (0.085, 0.12), (0.03, 0.27), (0.0, 0.27)], 14), 'rom', '#d9a648', at((1.025, 0.03, 0.345), (0.12, 0, 0.1)))
    return xong(k)


TEN = ('lofloo',)
H.main, H.A = H.main_, _A
H.GOC = {n: 5.0 * (i + 1) for i, n in enumerate(TEN)}
H.XOAY = {}
H.GIU = set(TEN)
H.NHOM = tuple((n, globals()[n]) for n in TEN)
H.CHE = H.AO = {n: [n] for n in TEN}
H.XEM = {n: [n] for n in TEN}
H.RA = 'nuong-floo'
H.main()
