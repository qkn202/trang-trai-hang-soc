# Kệ gia vị trong bếp bác Molly, quà màn 10 của trò Xếp Kệ. Cùng khối, chất liệu và cách nướng với vuon.py.
#   xem thử:  blender -b --factory-startup -P blender/bepmolly.py -- xem anh.png kegiavi [khoảng cách]
#   xuất:     blender -b --factory-startup -P blender/bepmolly.py -- xuat 1024   rồi   python3 blender/nen.py bepmolly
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


def hu(k, x, y, z, r, h, c, nap='#c99a5e', nhan=True):
    """Hũ nhỏ đứng trên kệ: thân men, nắp gỗ, miếng nhãn."""
    k.add(lathe([(0.0, 0), (r * 0.86, 0), (r, h * 0.1), (r, h * 0.68), (r * 0.72, h * 0.82), (r * 0.72, h * 0.86)], 16), 'men', c, at((x, y, z))); k.add(lathe([(r * 0.8, h * 0.84), (r * 0.82, h * 0.98), (0.0, h)], 14), 'go', nap, at((x, y, z)))
    if nhan: k.add(beam(r * 1.05, h * 0.32, 0.012, 0.004, 1), 'bao', KEM, at((x, y + h * 0.38, z + r * 0.99)))


def kegiavi():
    """Kệ gia vị: ba tầng hũ lọ, lưng ván có trái tim đỏ, chảo đồng và bó lá khô treo bên."""
    k = nhom('kegiavi'); W = 1.14
    for s in (-1, 1): B(k, 1.46, 0.09, 0.09, (s * W / 2, 0.73, 0.17), (0, 0, pi / 2), GO2, 4, 0.015); B(k, 1.62, 0.09, 0.09, (s * W / 2, 0.81, -0.19), (0, 0, pi / 2), GO2, 4, 0.015)
    for i in range(5): B(k, 1.34, 0.222, 0.035, (-W / 2 + 0.114 + i * 0.228, 0.8, -0.2), (0, 0, pi / 2), pick(('#7f9a62', '#88a46a', '#768f5a')), 3, 0.008, 'son')
    for y in (0.2, 0.62, 1.03): B(k, W + 0.1, 0.055, 0.44, (0, y, 0), (0, 0, 0), pick(('#b9804a', '#c48c55')), 4, 0.012); B(k, W + 0.12, 0.075, 0.03, (0, y + 0.01, 0.225), (0, 0, 0), '#d09a5e', 4, 0.008)
    # diềm lưng uốn cong, trái tim khắc giữa, ba lá cờ vải mỗi bên
    for i in range(7): x = -0.48 + i * 0.16; B(k, 0.16 + 0.13 * cos(x * 2.4), 0.158, 0.05, (x, 1.46 + 0.065 * cos(x * 2.4), -0.2), (0, 0, pi / 2), pick(('#c48c55', '#b9804a')), 2, 0.01)
    B(k, W + 0.16, 0.06, 0.09, (0, 1.4, -0.18), (0, 0, 0), '#d09a5e', 4, 0.012); [k.add(ball((0.045, 0.045, 0.02), 2), 'men', '#c8452c', at((x, 1.55, -0.165))) for x in (-0.03, 0.03)]; k.add(ball((0.045, 0.06, 0.018), 2, 0.7), 'men', '#c8452c', at((0, 1.515, -0.163)))
    for s in (-1, 1): k.add(ball((0.07, 0.07, 0.07), 2), 'vang', '#d8a03c', at((s * W / 2, 1.66, -0.19))); k.add(ball((0.055, 0.045, 0.055), 2), 'vang', '#d8a03c', at((s * W / 2, 1.49, 0.17)))
    # tầng trên: lọ gia vị nhiều màu
    for i, (c, h) in enumerate((('#c8452c', 0.25), ('#dfa02c', 0.2), ('#7c3fae', 0.27), ('#4f8a34', 0.21), ('#8a4a22', 0.25), ('#e0701e', 0.2))): hu(k, -0.44 + i * 0.176, 1.055, 0.02 + 0.06 * (i % 2), 0.08, h * 1.12, c)
    # tầng giữa: mứt trùm vải, mật ong, ấm trà
    for x, c in ((-0.42, '#c21f38'), (-0.2, '#8e2a63')): hu(k, x, 0.645, 0.04, 0.1, 0.24, c, '#e6c27a'); k.add(lathe([(0.0, 0.275), (0.08, 0.265), (0.098, 0.225), (0.125, 0.18)][::-1], 18, lambda a, i: 0.012 * sin(a * 7) * (i == 0)), 'caro', '#d23a3a', at((x, 0.645, 0.04)))
    k.add(lathe([(0.0, 0), (0.09, 0), (0.14, 0.06), (0.14, 0.13), (0.1, 0.19), (0.1, 0.21), (0.115, 0.22), (0.11, 0.245), (0.0, 0.25)], 20), 'men', '#e79a1c', at((0.06, 0.645, 0.03))); k.add(ong([(0.07, 0.88, 0.03), (0.15, 1.0, 0.06)], [0.012, 0.016], 6), 'go', GO3)
    k.add(lathe([(0.0, 0), (0.08, 0), (0.13, 0.05), (0.14, 0.11), (0.11, 0.17), (0.0, 0.19)], 20), 'men', '#3f86c4', at((0.36, 0.645, 0.03))); k.add(ball((0.025, 0.025, 0.025), 1), 'men', KEM, at((0.36, 0.85, 0.03))); k.add(ong([(0.46, 0.7, 0.03), (0.53, 0.76, 0.03), (0.56, 0.82, 0.03)], [0.028, 0.02, 0.016], 7), 'men', '#3f86c4'); k.add(ong([(0.25, 0.8, 0.03), (0.19, 0.78, 0.03), (0.19, 0.71, 0.03), (0.25, 0.68, 0.03)], [0.014] * 4, 6), 'men', '#3f86c4')
    # tầng dưới: bao bột, rổ trứng, bí nhỏ
    k.add(lathe([(0.0, 0), (0.12, 0), (0.15, 0.06), (0.14, 0.18), (0.07, 0.25), (0.06, 0.27), (0.1, 0.33), (0.0, 0.3)], 20, lambda a, i: 0.008 * sin(a * 6 + i)), 'bao', '#e9d3a2', at((-0.38, 0.225, 0.02))); k.add(lathe([(0.062, 0.255), (0.078, 0.265), (0.062, 0.28)], 12), 'bao', '#b0702e', at((-0.38, 0.225, 0.02)))
    k.add(lathe([(0.0, 0.0), (0.13, 0.0), (0.18, 0.11), (0.15, 0.11), (0.12, 0.04)], 22, lambda a, i: 0.006 * sin(a * 11)), 'rom', '#c08a42', at((0.0, 0.225, 0.02)))
    for x, z, c in ((-0.06, 0.05, '#f7ead2'), (0.06, 0.05, '#e2b083'), (0.0, -0.05, '#fff6e6')): k.add(ball((0.06, 0.075, 0.06), 2), 'men', c, at((x, 0.34, z + 0.02), (0, 0, x * 3)))
    V.bi_do(k, (0.38, 0.225, 0.02), 0.13, '#e8782a', 0.4, 8)
    # chảo đồng và bó oải hương treo hai bên
    k.add(lathe([(0.0, 0.0), (0.13, 0.0), (0.155, 0.03), (0.15, 0.015), (0.125, -0.012), (0.0, -0.015)], 24), 'vang', '#cf7238', at((W / 2 + 0.06, 0.82, 0.02), (0, 0, -pi / 2))); k.add(ong([(W / 2 + 0.07, 0.94, 0.02), (W / 2 + 0.06, 1.2, 0.02)], [0.018, 0.014], 6), 'vang', '#d8a03c')
    for i in range(9): a = (i - 4) * 0.12; k.add(ong([(-W / 2 - 0.06, 1.2, 0.03), (-W / 2 - 0.07, 1.02, 0.03 + a * 0.3), (-W / 2 - 0.08, 0.9, 0.03 + a * 0.62)], [0.008] * 3, 4), 'la', '#6f8f4a'); k.add(ball((0.024, 0.055, 0.024), 1), 'hoa', pick(('#8d6cc0', '#a684d6')), at((-W / 2 - 0.08, 0.85, 0.03 + a * 0.68)))
    k.T = np.eye(4); return k


TEN = ('kegiavi',)
H.main, H.A = H.main_, _A
H.GOC = {n: 6.0 * (i + 1) for i, n in enumerate(TEN)}
H.XOAY = {}
H.GIU = set(TEN)
H.NHOM = tuple((n, globals()[n]) for n in TEN)
H.CHE = H.AO = {n: [n] for n in TEN}
H.XEM = {n: [n] for n in TEN}
H.RA = 'nuong-bepmolly'
if H.A[0] == 'xem': H.GOC = {n: 0.2 for n in TEN}
H.main()
