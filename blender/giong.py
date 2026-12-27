# Quà của sổ giống lạ: kệ hạt giống của giáo sư Sprout và bù nhìn cài hoa.
#   xem thử:  blender -b --factory-startup -P blender/giong.py -- xem giong.png kehat [khoảng cách]
#   xuất:     blender -b --factory-startup -P blender/giong.py -- xuat 2048   rồi   python3 blender/nen.py giong
import inspect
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
import bocu as X  # noqa: E402

pi, sin, cos = math.pi, math.sin, math.cos
LA = ('#a86ad0', '#f6efdd', '#35b9c4', '#3f9a58', '#dfe7ee', '#8fb6ff', '#ffc93a', '#ff8fb8', '#6a6fd8', '#ff7f9e', '#79dcb2', '#e0404f', '#ffc23c', '#d8583a')
HOA = ('#ff8fb8', '#ffd257', '#fff6e0', '#a86ad0', '#ff9a4a', '#8fb6ff')


def nhom(ten): k = Nhom(ten); k.O = at((H.GOC[ten], 0, 0)); k.T = k.O; return k
def xong(k): k.T = np.eye(4); return k


def hu(k, x, y, z, c, s=1.0):
    """Hũ hạt: thân nhìn thấy hạt màu, vai hẹp, nắp vải buộc dây."""
    T = at((x, y, z), (0, rr(0.5), 0), s); k.add(lathe([(0.0, 0.0), (0.078, 0.0), (0.09, 0.02), (0.092, 0.12), (0.07, 0.155), (0.062, 0.17)], 18), 'men', c, T, vary=0.03)
    k.add(lathe([(0.094, 0.05), (0.0955, 0.055), (0.0955, 0.1), (0.094, 0.105)], 18), 'bao', '#f7ecd0', T, vary=0.0); k.add(ball((0.083, 0.035, 0.083), 2, 0.8, 0.06), 'bao', pick(('#d9604a', '#e8b04a', '#6f9a4a', '#c98a5a')), T @ at((0, 0.178, 0)))
    k.add(lathe([(0.066, 0.158), (0.071, 0.162), (0.066, 0.168)], 14), 'bao', '#8a5a2c', T)


def kehat():
    """Kệ gỗ ba tầng có mái ngói: hũ hạt đủ màu, chậu cây con ở dưới, bó hoa khô treo dưới mái, bảng gỗ vẽ cây non."""
    k = nhom('kehat'); R = 0.82
    for s in (-1, 1):
        X.tru(k, (s * R, -0.05, -0.16), 0.11, 1.78, GO2, vat=0.04); X.tru(k, (s * R, -0.05, 0.24), 0.1, 1.62, GO2, vat=0.04)
        for y in (0.24, 0.68, 1.08): X.van(k, (s * R, y, -0.18), (s * R, y, 0.27), 0.07, 0.06, GO3)
    for i in range(5): X.van(k, (-0.76 + i * 0.38, 0.1, -0.2), (-0.76 + i * 0.38, 1.62, -0.2), 0.36, 0.035, pick(('#b57a3e', '#a86f36', '#c08848')), (0, 0, 1))
    for j, (y, d) in enumerate(((0.28, 0.52), (0.7, 0.44), (1.1, 0.36))):
        X.van(k, (-0.84, y, -0.18 + d / 2), (0.84, y, -0.18 + d / 2), d, 0.055, pick((GO, GO2)), (0, 1, 0)); X.van(k, (-0.84, y - 0.02, -0.18 + d), (0.84, y - 0.02, -0.18 + d), 0.03, 0.075, GO3)
    L = list(LA)
    for i in range(7): hu(k, -0.66 + i * 0.22, 0.73, 0.05 + (i % 2) * 0.06, L[i], 1.02)
    for i in range(7): hu(k, -0.66 + i * 0.22, 1.13, 0.0 + (i % 2) * 0.05, L[7 + i], 0.94)
    # tầng dưới: chậu đất nung có cây non, bao hạt
    for i, x in enumerate((-0.62, -0.3, 0.02)):
        k.add(lathe([(0.0, 0.0), (0.085, 0.0), (0.115, 0.15), (0.13, 0.15), (0.13, 0.185), (0.112, 0.185), (0.1, 0.15), (0.0, 0.15)], 18), 'men', '#c86a3c', at((x, 0.31, 0.14)), vary=0.05)
        [X.canh(k, at((x, 0.45, 0.14), (0.35 + rr(0.3), q * 1.05, 0)) @ at((0, 0.05, 0.02)), 0.15, 0.07, pick(('#6fae3f', '#8cc552', '#5a9a3a')), 'bao') for q in range(6)]; k.add(X.ong([(x, 0.44, 0.14), (x + 0.01, 0.55, 0.16)], 0.01, 6), 'bao', '#5a9a3a'); X.hoa(k, (x + 0.01, 0.57, 0.17), HOA[i], 0.062)
    k.add(ball((0.2, 0.15, 0.15), 3, 0.72, 0.06), 'bao', '#e6d3a4', at((0.48, 0.42, 0.12))); k.add(ball((0.13, 0.035, 0.095), 2, 0.9, 0.12), 'bao', '#c98a3a', at((0.48, 0.575, 0.12)))
    X.van(k, (0.7, 0.33, 0.2), (0.6, 0.65, 0.28), 0.03, 0.03, GO); k.add(ball((0.055, 0.09, 0.02), 2, 0.8), 'sat', '#8f9aa2', at((0.71, 0.32, 0.2), (0, 0, 0.3)))
    # mái ngói dốc ra trước
    X.van(k, (-0.95, 1.77, -0.17), (0.95, 1.77, -0.17), 0.1, 0.08, GO3); X.van(k, (-0.95, 1.58, 0.24), (0.95, 1.58, 0.24), 0.09, 0.08, GO3)
    X.lop_van(k, np.array([-1.02, 1.6, 0.36]), np.array([1.0, 0, 0]), np.array([0, 0.36, -0.9]) / math.hypot(0.36, 0.9), 2.04, 0.66, 4, 12, X.NGOI_DO)
    # bảng gỗ treo trước mái, vẽ một mầm cây
    X.van(k, (-0.3, 1.47, 0.32), (0.3, 1.47, 0.32), 0.16, 0.035, '#e6c98c', (0, 0, 1)); [X.la_xuan(k, at((x_, 1.47, 0.35), (0.1, 0, z_)), 0.055, c_, 'bao') for x_, z_, c_ in ((-0.045, 0.7, '#5a9a3a'), (0.045, -0.7, '#7ab648'), (0.0, 0.0, '#e0404f'))]
    for x in (-0.24, 0.24): k.add(X.ong([(x, 1.55, 0.32), (x, 1.6, 0.3)], 0.012, 6), 'sat', '#5a463a')
    # bó hoa khô treo hai bên và dây leo
    for s, c in ((-1, '#c98ad8'), (1, '#e8a24a')):
        for i in range(9): X.ria_rom(k, (s * 0.7 + rr(0.03), 1.53, 0.32), (rr(0.5), -1, rr(0.4)), 0.2, 0.012, '#8a9a4a')
        for i in range(8): k.add(ball((0.03, 0.036, 0.03), 1, 0.8, 0.2), 'bao', c, at((s * 0.7 + rr(0.06), 1.32 + rr(0.04), 0.33 + rr(0.045))))
    X.day_leo(k, [(-0.86, 0.02, 0.3), (-0.9, 0.5, 0.3), (-0.86, 1.0, 0.3), (-0.92, 1.42, 0.34)], 24, None, 0.062); X.cum_hoa(k, (0.98, 0.0, 0.3), '#ff9a4a', 4, 0.05, 0.16); X.cum_hoa(k, (-1.02, 0.0, 0.38), '#fff6e0', 4, 0.05, 0.14)
    return xong(k)


def bunhinhoa():
    """Cùng dáng bù nhìn trong vườn, nhưng đội mũ rơm cài hoa, đeo vòng hoa và có giỏ nông sản đủ màu."""
    nguon = inspect.getsource(V.bunhin).split('\n'); than = [d for d in nguon[2:] if not d.strip().startswith(('k.T = k.T @ at((0, 1.545', 'C = [(0, 0.0', 'k.add(beam(0.1, 0.012', 'k.T = k.O; X.bi('))]
    ma = 'def _than(k):\n' + '\n'.join(than).replace("k = nhom('bunhin'); ", '').replace("'#4f5a20'", "'#b0506a'"); g = dict(V.__dict__); exec(ma, g); k = nhom('bunhinhoa'); g['_than'](k)
    G = k.T; k.T = G @ at((0, 1.535, -0.05), (-0.46, 0, 0.1))
    k.add(lathe([(0.16, 0.03), (0.27, 0.008), (0.35, -0.012), (0.365, -0.004), (0.35, 0.01), (0.27, 0.032), (0.17, 0.055)], 34, lambda a, i: 0.02 * sin(a * 4 + 0.7) * (0 < i < 5)), 'rom', '#e8c063'); k.add(lathe([(0.2, 0.02), (0.195, 0.12), (0.17, 0.19), (0.1, 0.225), (0.0, 0.232)], 26), 'rom', '#dfb452')
    k.add(lathe([(0.2, 0.035), (0.213, 0.04), (0.208, 0.09), (0.194, 0.095)], 26), 'bao', '#c8445c')
    for i in range(13): a = i / 13 * 2 * pi; X.hoa(k, (cos(a) * 0.235, 0.075 + 0.02 * (i % 2), sin(a) * 0.235), HOA[i % 6], 0.062 + 0.012 * (i % 3), 5 + i % 2, '#e8a21c', (cos(a) * 0.8, 0.55, sin(a) * 0.8))
    for i in range(12): a = (i + 0.5) / 12 * 2 * pi; X.canh(k, at((cos(a) * 0.25, 0.05, sin(a) * 0.25), (0, -a, 0)), 0.1, 0.05, pick(('#5a9a3a', '#7ab648')), 'bao')
    k.T = G
    for i in range(16): a = i / 16 * 2 * pi; r = 0.2; y = 1.1 - 0.12 * max(0, sin(a)); X.hoa(k, (cos(a) * r * 1.05, y, sin(a) * r + 0.06), HOA[(i * 5) % 6], 0.05, 5, '#e8a21c', (cos(a), 0.35, sin(a) + 0.2))
    k.T = k.O; X.gio(k, (0.44, 0.0, 0.16), 0.25, 0.22, None, False)
    for x, y, z, r, c in ((0.35, 0.29, 0.1, 0.12, '#f6efdd'), (0.54, 0.3, 0.1, 0.12, '#3f9a58'), (0.44, 0.3, 0.27, 0.11, '#e8791f'), (0.45, 0.42, 0.15, 0.1, '#a86ad0')): X.bi(k, (x, y - r * 0.5, z), r, c, rr(1.0), 9)
    X.cum_hoa(k, (-0.38, 0.0, 0.2), '#ff8fb8', 4, 0.055, 0.17); X.cum_hoa(k, (0.05, 0.0, 0.3), '#ffd257', 3, 0.05, 0.13)
    return xong(k)


TEN = ('kehat', 'bunhinhoa')
H.main, H.A = H.main_, _A
H.GOC = {n: 5.0 * (i + 1) for i, n in enumerate(TEN)}
H.XOAY = {}
H.GIU = set(TEN)
H.NHOM = tuple((n, globals()[n]) for n in TEN)
H.CHE = H.AO = {n: [n] for n in TEN}
H.XEM = {n: [n] for n in TEN}
H.RA = 'nuong-giong'
H.main()
