# Quả bí giải nhất của hội cân nông sản. Cùng khối, chất liệu và cách nướng với vuon.py.
#   xem thử:  blender -b --factory-startup -P blender/hoican.py -- xem anh.png bigiai [khoảng cách]
#   xuất:     blender -b --factory-startup -P blender/hoican.py -- xuat 1024   rồi   python3 blender/nen.py hoican
import math
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hangsoc as H  # noqa: E402
_A, H.main_, H.main = H.A, H.main, lambda: None
import vuon as V  # noqa: E402  (chỉ mượn các hàm dựng, không chạy)
from hangsoc import B, GO, GO2, GO3, VANG, pick, rr  # noqa: E402
from khoi import Nhom, at, ball, beam, lathe  # noqa: E402
from vuon import ong  # noqa: E402

pi, sin, cos = math.pi, math.sin, math.cos
XANH, XANH2, KEM = '#2f62a8', '#244c86', '#fff0cf'


def nhom(ten): k = Nhom(ten); k.O = at((H.GOC[ten], 0, 0)); k.T = k.O; return k


def bigiai():
    """Quả bí khổng lồ trên bàn cân gỗ, quấn ruy băng và gắn hoa giải."""
    k = nhom('bigiai')
    # bàn cân: khung đà, sáu tấm ván, bốn chân kê đá
    for x in (-0.62, 0.62): B(k, 0.15, 0.14, 1.5, (x, 0.13, 0), (0, 0, 0), GO3, 3, 0.02)
    for i in range(6): B(k, 1.62, 0.07, 0.22, (rr(0.015), 0.235 + rr(0.004), -0.62 + i * 0.248), (0, rr(0.012), 0), pick(GO if isinstance(GO, (list, tuple)) else [GO, GO2]), 3, 0.012)
    for x in (-0.7, 0.7):
        for z in (-0.62, 0.62): k.add(ball((0.13, 0.08, 0.12), 2, 0.8, 0.2), 'da', pick(('#b9aa92', '#c9bba0', '#94856f')), at((x, 0.05, z), (0, rr(1), 0)))
    # rơm lót
    for i in range(46): a = rr(pi) + i; r = 0.55 + rr(0.2); k.add(ong([(cos(a) * r, 0.28, sin(a) * r), (cos(a + 0.12) * (r + 0.13), 0.31 + rr(0.02), sin(a + 0.12) * (r + 0.13)), (cos(a + 0.2) * (r + 0.24), 0.275, sin(a + 0.2) * (r + 0.24))], [0.011] * 3, 4), 'bao', pick(('#e2bd62', '#d0a548', '#efd083')))
    # quả bí: mười hai múi, hơi bẹt, cuống to, dây leo và hai lá
    R = 0.74; k.add(lathe([(R * a, 0.27 + R * b) for a, b in ((0.1, 0.05), (0.6, 0.0), (0.92, 0.2), (1.02, 0.5), (0.97, 0.8), (0.76, 1.06), (0.44, 1.17), (0.2, 1.12), (0.08, 1.04))], 60, lambda a, i: R * 0.1 * (abs(sin(a * 6)) ** 0.5 - 0.72) * (0.3 if i in (0, 8) else 1)), 'men', '#e8782a', at((0, 0, 0), (0.03, 0.2, -0.05)))
    y = 0.27 + R * 1.05; k.add(ong([(0, y, 0), (0.02, y + 0.13, 0.02), (0.13, y + 0.25, 0.05), (0.24, y + 0.28, 0.06)], [0.105, 0.07, 0.065, 0.085], 9, 0.2), 'go', '#71803c')
    tren = lambda a, b: (cos(a) * R * b, 0.27 + R * (1.19 - 0.62 * max(0.0, b - 0.35) ** 1.7), sin(a) * R * b)
    k.add(ong([(0.03, y + 0.06, 0.04)] + [tren(1.15 - 0.1 * i + 0.16 * sin(i * 1.3), 0.3 + 0.085 * i) for i in range(8)], [0.024, 0.022, 0.02, 0.018, 0.016, 0.014, 0.012, 0.01, 0.007], 7), 'go', '#7a9a3c')
    for a, b, s, q in ((2.5, 0.52, 1.0, '#5f8a35'), (0.95, 0.62, 0.72, '#74a043'), (-1.0, 0.5, 0.86, '#6b9a3c')):
        x, h, z = tren(a, b); k.add(ball((0.25 * s, 0.02, 0.17 * s), 3, 0.75, 0.05), 'bao', q, at((x, h + 0.055, z), (0.1, -a, -0.32))); k.add(ong([(x - cos(a) * 0.2 * s, h + 0.13, z - sin(a) * 0.2 * s), (x, h + 0.082, z), (x + cos(a) * 0.2 * s, h - 0.005, z + sin(a) * 0.2 * s)], [0.012, 0.012, 0.006], 5), 'go', '#a9c46a')
    # ruy băng xanh ôm quả bí, hoa giải vàng phía trước, hai đuôi
    mui = lambda a, i: R * 0.1 * (abs(sin(a * 6)) ** 0.5 - 0.72)
    k.add(lathe([(R * 1.0, 0.27 + R * 0.4), (R * 1.045, 0.27 + R * 0.42), (R * 1.05, 0.27 + R * 0.5), (R * 1.04, 0.27 + R * 0.58), (R * 1.0, 0.27 + R * 0.6)], 60, mui), 'bao', XANH, at((0, 0, 0), (0.03, 0.2, -0.05)))
    c = (0.0, 0.27 + R * 0.5, R * 1.08)
    for s in (-1, 1): B(k, 0.13, 0.42, 0.02, (c[0] + s * 0.1, c[1] - 0.27, c[2] + 0.035), (0.05, 0, s * 0.24), XANH2, 3, 0.006)
    for i in range(16): a = i * pi / 8; k.add(ball((0.075, 0.055, 0.022), 2, 0.9, 0.05), 'bao', XANH if i % 2 else KEM, at((c[0] + cos(a) * 0.19, c[1] + sin(a) * 0.19, c[2] + 0.045), (0, 0, a)))
    k.add(lathe([(0.0, 0.0), (0.16, 0.0), (0.17, 0.02), (0.15, 0.045), (0.0, 0.05)], 30), 'vang', '#f2c14a', at((c[0], c[1], c[2] + 0.05), (pi / 2, 0, 0)))
    B(k, 0.035, 0.16, 0.02, (c[0] + 0.012, c[1], c[2] + 0.108), (0, 0, 0), '#8a4f16', 2, 0.004); B(k, 0.07, 0.03, 0.02, (c[0] - 0.018, c[1] + 0.06, c[2] + 0.108), (0, 0, 0.7), '#8a4f16', 2, 0.004); B(k, 0.11, 0.03, 0.02, (c[0] + 0.012, c[1] - 0.082, c[2] + 0.108), (0, 0, 0), '#8a4f16', 2, 0.004)
    # mấy quả bí nhỏ và quả tạ cân bên cạnh
    V.bi_do(k, (-0.6, 0.27, 0.52), 0.13, '#efa23c', 0.6, 8); V.bi_do(k, (0.62, 0.27, 0.5), 0.1, '#d9632a', 1.6, 8)
    for x, s in ((0.44, 1.0), (0.6, 0.72)): k.add(lathe([(0.0, 0.0), (0.075 * s, 0.0), (0.08 * s, 0.03 * s), (0.07 * s, 0.12 * s), (0.03 * s, 0.14 * s), (0.028 * s, 0.17 * s), (0.045 * s, 0.19 * s), (0.0, 0.205 * s)], 16), 'vang', '#c08a3a', at((x, 0.27, 0.69)))
    k.T = np.eye(4); return k


TEN = ('bigiai',)
H.main, H.A = H.main_, _A
H.GOC = {n: 6.0 * (i + 1) for i, n in enumerate(TEN)}
H.XOAY = {}
H.GIU = set(TEN)
H.NHOM = tuple((n, globals()[n]) for n in TEN)
H.CHE = H.AO = {n: [n] for n in TEN}
H.XEM = {n: [n] for n in TEN}
H.RA = 'nuong-hoican'
if H.A[0] == 'xem': H.GOC = {n: 0.2 for n in TEN}
H.main()
