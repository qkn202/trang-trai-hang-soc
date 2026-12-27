# Năm căn nhà mua ở cửa hàng Hẻm Xéo, dựng theo tranh bản cũ (yule_puddifoot_tea_pavilion, owlery_elf_hut, house_treehouse_oak, hagrid_pumpkin_hut, hp_weasleys_wizard_wheezes).
# BO=xom1: chòi trà, tháp cú, nhà trên cây (nhacayt: gốc cây, đứng yên khi xoay nhà). BO=xom2: nhà gỗ của bác Hagrid, tiệm của Fred và George.
#   xem thử:  BO=xom1 blender -b --factory-startup -P blender/xom.py -- xem anh.png choitra 9
#   xuất:     BO=xom1 blender -b --factory-startup -P blender/xom.py -- xuat 2048   rồi   python3 blender/nen.py xom1
# Mỗi căn chia vùng đổi màu: 1 mái, 2 tường (chòi trà: vách gác và nệm ghế), 3 khung gỗ, 4 cửa.
import math
import os
import sys
import bmesh
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hangsoc as H  # noqa: E402
_A, H.main_, H.main = H.A, H.main, lambda: None
import vuon as V  # noqa: E402,F401  (chỉ mượn các hàm dựng, không chạy)
from hangsoc import B, GO, GO2, GO3, GO4, huong, mai2, op_doc, op_ngang, pick, rr, vung  # noqa: E402
from khoi import Nhom, R, at, ball, beam, grid, lathe  # noqa: E402
import bocu as X  # noqa: E402

pi, sin, cos = math.pi, math.sin, math.cos
LA = ('#5f9a38', '#74ad3f', '#4b8431', '#86bb4c')


def nhom(ten): k = Nhom(ten); k.O = at((H.GOC[ten], 0, 0), (0, 0 if ten == 'nhacayt' else int(os.environ.get('QUAY', 0)) * pi / 2, 0)); k.T = k.O; return k  # QUAY=1..3: xem thử mặt sau
def xong(k): k.T = np.eye(4); k.v = 0; return k
def tron(a, r, y): return (cos(a) * r, y, sin(a) * r)
def quay(a, r, y, nga=0.0): return at(tron(a, r, y), (0, math.atan2(cos(a), sin(a)), 0)) @ at((0, 0, 0), (nga, 0, 0))
def noi(k, a, b, d=0.05, c=GO2, mat='go', n=7): k.add(X.ong([a, b], [d / 2, d / 2], n), mat, c)
def la(k, p, s=1.0, c=None): k.add(ball((0.075 * s, 0.022 * s, 0.05 * s), 1, 1, 0.2), 'bao', c or pick(LA), at(p, (rr(0.9), rr(6), 0.3 + rr(0.6))))
def bui(k, p, r, n, cs=LA, hoa=None):
    for i in range(n):
        a, e, q = rr(6.28), abs(rr(2.4)), 0.72 + abs(rr(0.6)); x = (p[0] + cos(a) * cos(e) * r * q, p[1] + sin(e) * r * q, p[2] + sin(a) * cos(e) * r * q); la(k, x, 1.25 * (r / 0.22) ** 0.5, pick(cs))
        if hoa and i % 4 == 0: X.hoa(k, (x[0], x[1] + 0.03, x[2] + 0.02), pick(hoa), 0.045, 5, '#f0c84a', (cos(a) * 0.5, 0.8, 0.5))


def mai_hoi2(k, p0, p1, w, h, ra, nr, pv, cols, mau, day=0.045, hai_dau=False, rong=0.13, mat='go'):
    """Mái hai dốc với diềm đầu hồi và đòn nóc thuộc vùng khung gỗ, để đổi màu cùng khung."""
    mai2(k, p0, p1, w, h, ra, nr, pv, cols, day=day, dau=False, vien=False); p0, p1 = np.array(p0, float), np.array(p1, float); z = (p1 - p0) / np.linalg.norm(p1 - p0); x = np.cross((0, 1, 0), z)
    with vung(k, 3):
        X.van(k, p0 - z * 0.06 + [0, 0.045, 0], p1 + z * 0.06 + [0, 0.045, 0], 0.15, 0.09, mau, (0, 1, 0), mat, 0.03, 4, 0.01)
        for p, n in ((p0, -z), (p1, z))[:2 if hai_dau else 1]:
            for s in (-1, 1): f = lambda v: p + n * 0.025 + x * s * (w + ra) * v + np.array([0, -h * (1 + ra / w) * v + 0.07 * v ** 3 - 0.03 * sin(pi * v) - 0.045, 0]); [X.van(k, f(v0), f(v0 + 0.52), rong, 0.06, mau, tuple(n), mat, 0.014, 2) for v0 in (0.0, 0.49)]


def mai_n(k, n, prof, nr, pv, cols, g0=0.0, t=0.045, song='#8d5a3c', r_song=0.05, mat='son'):
    """Mái n cạnh: prof(s) cho (bán kính, cao) từ đỉnh (0) xuống mép (1). Góc nào cũng có sống nổi."""
    A = lambda i, s: (lambda q: np.array([cos(g0 + i / n * 2 * pi) * q[0], q[1], sin(g0 + i / n * 2 * pi) * q[0]]))(prof(s))
    for i in range(n):
        g = g0 + (i + 0.5) / n * 2 * pi; r0, y0, r1, y1 = *prof(0), *prof(1); X.lop_mat(k, lambda u, s: A(i, s) * (1 - u) + A(i + 1, s) * u, nr, pv, cols, t, gd=(cos(g) * (y0 - y1), r1 - r0, sin(g) * (y0 - y1)), chong=0.35)
        with vung(k, 1): k.add(X.ong([tuple(A(i, s) + [0, t * 0.9, 0]) for s in np.linspace(0.0, 1.02, 7)], [r_song * (0.7 + 0.4 * s) for s in np.linspace(0, 1, 7)], 7), mat, song, vary=0.04)


def cua_vom(k, T, w, h, col, vien=None, tam=5, tay=1, sat='#4a4542'):
    """Cửa ván đầu vòm, hai bản lề sắt, tay nắm vòng. vien: màu đá viền quanh, bỏ trống thì không có."""
    r = w / 2; day = h - r; n = 12
    k.add(huong(([(-r, 0, -0.01)] + [(cos(pi - i / n * pi) * r, day + sin(i / n * pi) * r, -0.01) for i in range(n + 1)] + [(r, 0, -0.01)], [list(range(n + 3))]), (0, 0, 1)), 'go', '#3a2418', T, vary=0)
    with vung(k, 4):
        for i in range(tam): x = -r + (i + 0.5) * w / tam; c = day + math.sqrt(max(0, r * r - x * x)) - 0.015; k.add(beam(c, w / tam - 0.007, 0.045, 0.008, 2, 0.003, 0.004), 'son', col, T @ at((x, c / 2, 0.015), (0, 0, pi / 2)), vary=0.09)
    for y in (h * 0.24, h * 0.66): k.add(beam(w * 0.8, 0.045, 0.02, 0.006, 1), 'sat', sat, T @ at((-w * 0.08, y, 0.048))); [k.add(ball((0.013, 0.013, 0.01), 1), 'sat', '#7a7470', T @ at((-w * 0.08 + q * w * 0.3, y, 0.06))) for q in (-1, 0, 1)]
    k.add(X.ong([(cos(a) * 0.035 + tay * w * 0.33, h * 0.45 + sin(a) * 0.04, 0.062) for a in np.linspace(0, 2 * pi, 11)], 0.009, 5), 'vang', '#c9983c', T)
    if vien:
        for i in range(7): a = (i + 0.5) / 7 * pi; k.add(ball((w * 0.17, 0.085, 0.1), 2, 0.5, 0.05), 'dasach', pick(vien), T @ at((cos(a) * (r + 0.07), day + sin(a) * (r + 0.07), 0.01), (0, 0, a + pi / 2)))
        m = max(2, round(day / 0.2))
        for s in (-1, 1): [k.add(ball((0.09, day / m * 0.55, 0.1), 2, 0.5, 0.05), 'dasach', pick(vien), T @ at((s * (r + 0.07), (i + 0.5) * day / m, 0.01))) for i in range(m)]


def am_tra(k, T, s=1.0, c='#a98bcf', v='#e9c35a'):
    """Ấm trà bụng tròn, vòi cong, quai cong, nắp có núm vàng."""
    T = T @ at((0, 0, 0), (0, 0, 0), s); k.add(lathe([(0.12, 0.0), (0.2, 0.04), (0.255, 0.15), (0.24, 0.27), (0.16, 0.36), (0.1, 0.385)], 24), 'men', c, T, vary=0); k.add(lathe([(0.115, 0.375), (0.125, 0.395), (0.09, 0.44), (0.03, 0.465)], 20), 'men', c, T, vary=0); k.add(ball((0.032, 0.035, 0.032), 2), 'vang', v, T @ at((0, 0.49, 0)))
    k.add(X.vanh([(0.112, 0.37), (0.135, 0.37), (0.135, 0.39), (0.112, 0.395)], 22), 'vang', v, T); k.add(X.vanh([(0.115, -0.01), (0.15, -0.01), (0.16, 0.015), (0.12, 0.02)], 22), 'vang', v, T)
    k.add(X.ong(X.muot([(0.2, 0.12, 0), (0.31, 0.16, 0), (0.35, 0.28, 0), (0.43, 0.36, 0)], 4), np.linspace(0.062, 0.03, 13), 9), 'men', c, T, vary=0); k.add(X.ong(X.muot([(-0.2, 0.3, 0), (-0.34, 0.33, 0), (-0.38, 0.2, 0), (-0.23, 0.09, 0)], 5), 0.026, 8), 'vang', v, T)
    for i in range(7): a = i / 7 * 2 * pi + 0.35; q = quay(a, 0.252, 0.165); X.hoa(k, tuple((T @ q @ np.array([0, 0, 0.0, 1]))[:3] - k.T[:3, 3] * 0), '#fff3dc', 0.045 * s, 5, '#e8b23c', tuple(T[:3, :3] @ np.array([cos(a), 0.1, sin(a)]) / s))


def chen(k, T, c='#f6ecd8', v='#d9859a'):
    k.add(lathe([(0.055, 0.0), (0.075, 0.006), (0.078, 0.014), (0.0, 0.012)], 16), 'men', c, T, vary=0); k.add(lathe([(0.022, 0.012), (0.042, 0.03), (0.05, 0.07), (0.043, 0.068), (0.0, 0.06)], 16), 'men', v, T, vary=0); k.add(X.ong([(0.045 + sin(a) * 0.022, 0.044 + cos(a) * 0.018, 0) for a in np.linspace(0.1, 3.0, 7)], 0.006, 5), 'men', v, T, vary=0); k.add(lathe([(0.04, 0.062), (0.0, 0.0625)], 14), 'men', '#a8622c', T, vary=0)


# ---- chòi trà: tám cạnh, hai tầng mái hồng, ấm trà to làm chóp
def choitra():
    k = nhom('choitra'); n = 8; g = lambda i: (i + 0.5) / n * 2 * pi + pi / 2; P = lambda i, r, y: np.array([cos(g(i)) * r, y, sin(g(i)) * r]); f = 7; g8 = pi / 2 + pi / 8  # f: mặt trước để trống làm lối vào
    KE, HO, NG = '#f2e5cc', ('#d07f8b', '#c67482', '#d98f9b', '#bd6877', '#df9ea9'), '#e6bd58'
    # nền: vành đá, sàn ván cắt theo tám cạnh, hai bậc đá
    k.add(lathe([(1.2, 0.0), (1.2, 0.13), (0.0, 0.13)], 8), 'dasach', '#a59d8c', at((0, 0, 0), (0, pi / 8, 0)), vary=0)
    for i in range(n):
        a, b = P(i, 1.2, 0), P(i + 1, 1.2, 0); m = np.linalg.norm(b - a); T = X.truc((a + b) / 2 + [0, 0.075, 0], b - a, (0, 1, 0))
        for j in range(4): k.add(ball((m / 4 * 0.53, 0.085, 0.09), 2, 0.5, 0.05), 'dasach', pick(H.DAX), T @ at((-m / 2 + (j + 0.5) * m / 4, 0, 0), (rr(0.05), rr(0.05), 0)))
    for j in range(12): z = -1.02 + j * 0.186; w = min(1.09, 1.545 - abs(z)); X.van(k, (-w, 0.165, z), (w, 0.165, z), 0.178, 0.045, pick(('#c39055', '#b98449', '#cc9a5f', '#af7a42')), n=4)
    k.add(ball((0.44, 0.06, 0.17), 3, 0.45, 0.05), 'dasach', '#b9b2a2', at((0, 0.1, 1.24))); k.add(ball((0.5, 0.045, 0.17), 3, 0.45, 0.05), 'dasach', '#aaa392', at((0.02, 0.035, 1.38)))
    # cột tiện, lan can, vành đỡ mái, nan vòm
    for i in range(n): X.van(k, P(i, 1.16, 0.185), P(i + 1, 1.16, 0.185), 0.13, 0.04, '#a4672f')
    k.v = 3; YM = 1.78
    for i in range(n):
        p = P(i, 1.08, 0.17); k.add(lathe([(0.075, 0), (0.075, 0.1), (0.05, 0.13), (0.045, 0.3), (0.062, 0.52), (0.042, 0.56), (0.04, 1.18), (0.062, 1.22), (0.07, 1.27), (0.046, 1.31), (0.05, 1.62)], 12), 'son', KE, at(p), vary=0.03); a, b = P(i, 1.08, 0), P(i + 1, 1.08, 0); ra = (a + b) / 2; ra = ra / np.linalg.norm(ra)
        X.van(k, a + [0, YM, 0], b + [0, YM, 0], 0.11, 0.13, KE, tuple(ra), 'son'); d = b - a; L = np.linalg.norm(d); d = d / L
        for s, c0 in ((1, a), (-1, b)): X.uon(k, [c0 + d * s * (0.05 + 0.24 * sin(t)) + np.array([0, YM - 0.06 - 0.3 * cos(t), 0]) for t in np.linspace(0, pi / 2, 7)], 0.045, 0.045, KE, tuple(ra), 'son', 0.012); k.add(ball((0.03, 0.03, 0.03), 1), 'son', KE, at(c0 + d * s * 0.17 + np.array([0, YM - 0.13, 0])))
        if i != f:
            for y in (0.27, 0.66): X.van(k, a + [0, y, 0], b + [0, y, 0], 0.075 if y > 0.5 else 0.05, 0.06, KE, (0, 1, 0), 'son')
            for j in range(5): q = a + d * L * (j + 1) / 6; k.add(lathe([(0.018, 0.0), (0.03, 0.1), (0.016, 0.19), (0.03, 0.28), (0.018, 0.37)], 8), 'son', KE, at(q + [0, 0.28, 0]), vary=0.03)
    k.v = 0
    # mái dưới, trống giữa hai tầng, mái trên
    pr1 = lambda s: (0.56 + 0.82 * s ** 1.12, 2.42 - 0.6 * s ** 0.72); mai_n(k, n, pr1, 6, 0.2, HO, g8, 0.04, KE, 0.04); k.add(lathe([(1.32, 1.81), (0.5, 2.36)], 8), 'son', '#b98a6a', at((0, 0, 0), (0, pi / 8, 0)), vary=0)
    k.v = 2; k.add(lathe([(0.55, 2.36), (0.55, 2.7), (0.0, 2.7)], 8), 'son', '#f6d9d2', at((0, 0, 0), (0, pi / 8, 0)), vary=0); k.v = 0
    for i in range(n):
        a, b = P(i, 0.56, 0), P(i + 1, 0.56, 0); m = (a + b) / 2; ra = m / np.linalg.norm(m); T = X.truc(m + ra * 0.012 + [0, 2.56, 0], (b - a), (0, 1, 0)); T = T if T[:3, 2] @ ra > 0 else X.truc(m + ra * 0.012 + [0, 2.56, 0], (a - b), (0, 1, 0))
        k.add(lathe([(0.075, 0), (0.0, 0.004)], 18), 'den', '#ffcf7a', T @ at((0, 0, 0), (pi / 2, 0, 0)), vary=0); k.v = 3; k.add(X.vanh([(0.07, -0.01), (0.1, -0.01), (0.1, 0.02), (0.07, 0.025)], 18), 'son', KE, T @ at((0, 0, 0), (pi / 2, 0, 0))); X.van(k, a + [0, 2.68, 0], b + [0, 2.68, 0], 0.07, 0.08, KE, tuple(ra), 'son'); X.van(k, a + [0, 2.4, 0], a + [0, 2.68, 0], 0.06, 0.06, KE, tuple(ra), 'son'); k.v = 0
    pr2 = lambda s: (0.07 + 0.78 * s ** 1.35, 3.32 - 0.63 * s ** 0.8); mai_n(k, n, pr2, 5, 0.19, HO, g8, 0.038, KE, 0.034); k.add(lathe([(0.8, 2.7), (0.1, 3.22)], 8), 'son', '#b98a6a', at((0, 0, 0), (0, pi / 8, 0)), vary=0)
    # diềm vỏ sò quanh hai mép mái
    k.v = 3
    for r, y, m, s in ((1.37, 1.805, 6, 0.085), (0.84, 2.675, 4, 0.07)):
        for i in range(n):
            a, b = P(i, r, y), P(i + 1, r, y); ra = (a + b) / 2 * [1, 0, 1]; ra = ra / np.linalg.norm(ra); X.van(k, a, b, 0.05, 0.03, KE, tuple(ra), 'son', 0.008)
            for j in range(m): q = a + (b - a) * (j + 0.5) / m; k.add(ball((np.linalg.norm(b - a) / m * 0.5, s, 0.014), 2, 0.8), 'son', KE, X.truc(q - [0, 0.03, 0], b - a, (0, 1, 0)), vary=0.02)
    k.v = 0; k.add(lathe([(0.13, 3.25), (0.17, 3.29), (0.15, 3.34), (0.1, 3.36)], 20), 'vang', NG); am_tra(k, at((0, 3.34, 0), (0, -0.35, 0)), 0.98)
    # bàn trà trải khăn, ấm, hai chén, khay bánh ba tầng, hai ghế tròn, nệm ghế dài phía sau
    BT = at((0.04, 0.19, 0.46), (0, 0, 0), 0.94); k.add(lathe([(0.16, 0), (0.05, 0.05), (0.05, 0.4), (0.0, 0.4)], 14), 'go', GO2, BT); k.add(lathe([(0.4, 0.27), (0.385, 0.42), (0.36, 0.45), (0.0, 0.455)], 40, lambda a, i: 0.03 * sin(a * 9) * (i == 0) + 0.012 * sin(a * 9) * (i == 1)), 'bao', '#fbf3e4', BT, vary=0); k.add(X.vanh([(0.39, 0.265), (0.41, 0.265), (0.405, 0.3), (0.387, 0.3)], 40), 'bao', '#e29aa8', BT, vary=0)
    am_tra(k, BT @ at((-0.13, 0.455, 0.06), (0, 0.5, 0)), 0.36, '#6fb0a6'); chen(k, BT @ at((0.05, 0.455, 0.22), (0, 0.4, 0))); chen(k, BT @ at((-0.24, 0.455, -0.12), (0, 2.6, 0)), v='#8fb5d9')
    for y, r in ((0.455, 0.0), (0.53, 0.14), (0.66, 0.1)): r and k.add(lathe([(0.0, 0), (r * 0.9, 0.005), (r, 0.018), (0.0, 0.012)], 20), 'men', '#fbf6ea', BT @ at((0.17, y, -0.02)), vary=0)
    k.add(lathe([(0.05, 0), (0.012, 0.03), (0.012, 0.3), (0.025, 0.32), (0.0, 0.35)], 10), 'vang', NG, BT @ at((0.17, 0.455, -0.02)))
    for i in range(6): a = i / 6 * 2 * pi; k.add(ball((0.032, 0.026, 0.032), 2), 'men', ('#d9546a', '#f3c457', '#fbe9ef')[i % 3], BT @ at((0.17 + cos(a) * 0.09, 0.565, -0.02 + sin(a) * 0.09)), vary=0)
    for i in range(4): a = i / 4 * 2 * pi + 0.4; k.add(ball((0.026, 0.022, 0.026), 2), 'men', ('#a9cf9f', '#f0a9b8')[i % 2], BT @ at((0.17 + cos(a) * 0.055, 0.69, -0.02 + sin(a) * 0.055)), vary=0)
    for x, z, c in ((-0.5, 0.52, '#d9859a'), (0.62, 0.4, '#8fb5d9')): k.add(lathe([(0.13, 0), (0.05, 0.06), (0.045, 0.22), (0.14, 0.27)], 16), 'go', GO3, at((x, 0.19, z))); k.v = 2; k.add(ball((0.17, 0.055, 0.17), 3, 0.8), 'bao', c, at((x, 0.48, z))); k.v = 0
    for i, c in ((1, '#d9859a'), (2, '#f2dfb8'), (3, '#8fb5d9'), (4, '#d9859a')): m = (P(i, 1, 0) + P(i + 1, 1, 0)) / 2; ra = m / np.linalg.norm(m); T = X.truc(ra * 0.8 + [0, 0.42, 0], np.cross((0, 1, 0), ra), (0, 1, 0)); k.add(beam(0.7, 0.2, 0.3, 0.02, 2), 'go', GO2, T @ at((0, -0.12, 0))); k.v = 2; k.add(ball((0.33, 0.07, 0.16), 3, 0.5), 'bao', c, T @ at((0, 0.02, 0))); k.v = 0
    # đèn lồng ở lối vào, hoa leo hai cột trước, bồn hoa hai bên bậc
    p = P(0, 1.08, 0); X.van(k, p + [0, 1.42, 0], p + [-0.16, 1.42, 0.2], 0.04, 0.04, '#5b4a30', mat='sat'); X.den_long(k, at(p + [-0.15, 1.19, 0.19]), 0.78)
    for i in (0, 7, 6): p = P(i, 1.12, 0); X.day_leo(k, [p + [cos(t * 2.1 + i) * 0.055, 0.15 + t * 0.24, sin(t * 2.1 + i) * 0.055] for t in range(7)], 15, None, 0.055, ('#f7e9ee', '#e88fa2', '#f2b7c3'), ra=(cos(g(i)), 0.1, sin(g(i))), xoe=0.04, tile=0.4)
    for s in (-1, 1): bui(k, (s * 0.74, 0.02, 1.24), 0.17, 26, hoa=('#e88fa2', '#fff3dc', '#f2b7c3'))
    return xong(k)


# ---- tháp cú: thân đá tròn, sáu ô cửa vòm cho cú, chòi canh mái nhọn trên đỉnh
def thapcu():
    k = nhom('thapcu'); Q = pi / 2 - 0.23; RT = lambda y: 0.86 - 0.055 * y; CUA = Q + 0.52; O6 = [Q + 0.1 + i * pi / 3 for i in range(6)]; O2 = Q - 0.5
    gan = lambda a, b: abs(math.remainder(a - b, 2 * pi))
    bo = lambda a, y: (gan(a, CUA) < 0.33 and y < 0.98) or (gan(a, O2) < 0.2 and 0.62 < y < 1.0) or (1.38 < y < 1.95 and any(gan(a, q) < 0.21 for q in O6))
    k.v = 2; k.add(lathe([(RT(0) - 0.05, 0.0), (RT(2.2) - 0.05, 2.2), (0.0, 2.2)], 32), 'dasach', '#8f8776', vary=0); X.da_vong(k, RT(0), 0.0, 9, 13, 0.245, 0.15, H.DAX, bo, thu=0.0135); k.mat[:] = ['dasach' if m == 'da' else m for m in k.mat]
    # vành đỡ, sàn trên, răng tường
    for i in range(14): a = i / 14 * 2 * pi; k.add(ball((0.075, 0.1, 0.11), 2, 0.55, 0.05), 'dasach', pick(H.DAX), quay(a, 0.8, 2.2, 0.3))
    k.add(lathe([(0.78, 2.22), (0.93, 2.32), (0.95, 2.36), (0.95, 2.47), (0.8, 2.48), (0.8, 2.4), (0.0, 2.4)], 36), 'dasach', '#b3ac9c', vary=0)
    for i in range(18): a = i / 18 * 2 * pi; k.add(ball((0.165, 0.07, 0.105), 2, 0.5, 0.05), 'dasach', pick(H.DAX), quay(a, 0.88, 2.42))
    for i in range(9): a = Q + (i + 0.5) / 9 * 2 * pi; k.add(ball((0.17, 0.13, 0.1), 2, 0.45, 0.05), 'dasach', pick(H.DAX), quay(a, 0.88, 2.58)); k.add(ball((0.185, 0.035, 0.12), 2, 0.45, 0.04), 'dasach', '#c6bfae', quay(a, 0.88, 2.72))
    k.v = 0; k.add(lathe([(0.8, 2.43), (0.0, 2.435)], 24), 'go', '#a87848', vary=0); [k.add(beam(2 * math.sqrt(0.62 - x * x), 0.02, 0.012, 0, 1), 'go', '#5f3a20', at((x, 2.437, 0), (0, pi / 2, 0)), vary=0) for x in np.linspace(-0.66, 0.66, 8)]
    # chòi canh: sáu cột gỗ, xà ngang cho cú đậu, mái nhọn ngói xanh
    k.v = 3
    for i in range(6): a = Q + (i + 0.5) / 6 * 2 * pi; p, q = np.array(tron(a, 0.56, 2.42)), np.array(tron(a, 0.54, 3.26)); X.van(k, p, q, 0.09, 0.09, '#94592a', (cos(a), 0, sin(a))); b = Q + (i + 1.5) / 6 * 2 * pi; X.van(k, tron(a, 0.56, 3.24), tron(b, 0.56, 3.24), 0.1, 0.09, '#a4662c'); X.van(k, tron(a, 0.55, 2.78), tron(b, 0.55, 2.78), 0.055, 0.055, '#a4662c')
    k.v = 0; f = lambda u, s: (cos(-u * 2 * pi) * (0.86 * s ** 1.2 + 0.03), 4.3 - 1.12 * s ** 0.85, sin(-u * 2 * pi) * (0.86 * s ** 1.2 + 0.03))
    for i in range(7):
        s0, s1 = max(0, (i - 0.35) / 7), (i + 1) / 7; n = max(6, round(2 * pi * f(0, s1)[0] / 0.23))
        for j in range(n):
            u0, u1 = (j + 0.5 * (i % 2) + 0.03) / n, (j + 0.5 * (i % 2) + 0.97) / n; a, b, c, d = (np.array(f(*q)) for q in ((u0, s0), (u1, s0), (u1, s1 + rr(0.012)), (u0, s1 + rr(0.012)))); m = (a + b + c + d) / 4; q = np.array([m[0], 0.62 * math.hypot(m[0], m[2]) + 0.05, m[2]]); q /= np.linalg.norm(q); X.vien(k, a, b, c + q * 0.03, d + q * 0.03, 0.04, pick(X.NGOI_XANH), gd=q)
    k.add(lathe([(0.84, 3.2), (0.0, 4.25)], 28), 'go', '#4c3a30', vary=0); k.add(lathe([(0.075, 4.22), (0.05, 4.32), (0.075, 4.37), (0.03, 4.44), (0.045, 4.48), (0.012, 4.55), (0.01, 4.72), (0.0, 4.73)], 14), 'vang', '#d9a23c')
    # sáu ô cửa vòm: lòng tối, vòm đá, bậu có rơm; cú ngồi ở các ô nhìn ra trước
    for i, a in enumerate(O6):
        y0 = 1.36; T = quay(a, RT(1.6) - 0.02, y0, -0.05); W = [(-0.13, 0.0, 0.0)] + [(cos(pi - q / 8 * pi) * 0.13, 0.32 + sin(q / 8 * pi) * 0.13, 0.0) for q in range(9)] + [(0.13, 0.0, 0.0)]; k.add(huong((W, [list(range(len(W)))]), (0, 0, 1)), 'go', '#2b1c14', T, vary=0)
        k.v = 2
        for q in range(5): t = (q + 0.5) / 5 * pi; k.add(ball((0.062, 0.05, 0.085), 2, 0.5, 0.05), 'dasach', '#c6bfae', T @ at((cos(t) * 0.18, 0.32 + sin(t) * 0.18, 0.05), (0, 0, t + pi / 2)))
        for s in (-1, 1): k.add(ball((0.045, 0.17, 0.08), 2, 0.5, 0.05), 'dasach', '#bdb6a5', T @ at((s * 0.18, 0.16, 0.05)))
        k.add(ball((0.25, 0.045, 0.14), 2, 0.45, 0.04), 'dasach', '#c6bfae', T @ at((0, -0.02, 0.1))); k.v = 0
        for _ in range(9): X.ria_rom(k, (rr(0.2), 0.03, 0.12 + rr(0.08)), (rr(1), 0.1, 0.6 + rr(0.8)), 0.1, 0.011, None, T)
    LONG = (('#f4f1ea', '#ffffff'), ('#a87a50', '#ecd9b8'), ('#8f8b86', '#e6e0d4'))
    for a, (c, b), s, g in ((O6[0], LONG[0], 0.72, 0), (O6[5], LONG[1], 0.68, 0.2), (O6[3], LONG[2], 0.68, 0)): H.cu_meo(k, quay(a, RT(1.6) + 0.07, 1.385) @ at((0, 0, 0), (0, g, 0)), c, b, s, c != '#f4f1ea')
    H.cu_meo(k, quay(Q + 0.35, 0.87, 2.755), '#f4f1ea', '#ffffff', 0.74, False); H.cu_meo(k, quay(Q - 0.72, 0.55, 2.81), '#a87a50', '#ecd9b8', 0.66)
    # sào đậu bên trái
    T = quay(O6[1] + 0.02, 0.0, 0.0); k.v = 3; X.van(k, (0, 1.12, 0.74), (0, 1.12, 1.06), 0.05, 0.05, '#94592a', T=T); X.van(k, (-0.16, 1.14, 1.0), (0.16, 1.14, 1.0), 0.045, 0.045, '#a4662c', T=T); X.van(k, (0, 0.95, 0.76), (0, 1.1, 0.96), 0.04, 0.04, '#94592a', T=T); k.v = 0; H.cu_meo(k, T @ at((0, 1.16, 1.0)), '#8f8b86', '#e6e0d4', 0.62)
    # cửa, ô cửa nhỏ sáng đèn, bậc đá, đèn lồng
    cua_vom(k, quay(CUA, RT(0.4) - 0.0, 0.0, -0.055), 0.44, 0.86, '#8a5230', H.DAX); k.add(ball((0.34, 0.05, 0.17), 3, 0.45, 0.05), 'dasach', '#b9b2a2', quay(CUA, RT(0) + 0.15, 0.03))
    T = quay(O2, RT(0.8) + 0.01, 0.8, -0.055); k.add(beam(0.2, 0.3, 0.03, 0.01, 1), 'den', '#ffcf7a', T, vary=0); k.v = 3; [X.van(k, a, b, 0.05, 0.06, '#94592a', (0, 0, 1), T=T) for a, b in (((-0.12, -0.18, 0.02), (-0.12, 0.18, 0.02)), ((0.12, -0.18, 0.02), (0.12, 0.18, 0.02)), ((-0.15, 0.17, 0.02), (0.15, 0.17, 0.02)), ((-0.16, -0.17, 0.03), (0.16, -0.17, 0.03)), ((0, -0.15, 0.02), (0, 0.15, 0.02)), ((-0.1, 0, 0.02), (0.1, 0, 0.02)))]; k.v = 0
    T = quay(CUA - 0.46, RT(0.95) + 0.03, 0.98); X.van(k, (0, 0.1, 0), (0, 0.1, 0.17), 0.035, 0.035, X.SAM, T=T); X.den_long(k, T @ at((0, -0.12, 0.17)), 0.66)
    # bưu kiện, giỏ thư, thư rơi, dây leo
    def goi_hang(p, a, w, h, d, c='#c99a5f', no='#8e3a2c'):
        T = at((p[0], p[1] + h / 2, p[2]), (0, a, 0)); k.add(beam(w, h, d, 0.014, 1, 0, 0.004), 'bao', c, T); k.add(beam(w + 0.008, h + 0.008, 0.03, 0.002, 1), 'bao', no, T, vary=0); k.add(beam(0.03, h + 0.01, d + 0.01, 0.002, 1), 'bao', no, T, vary=0); [k.add(ball((0.04, 0.018, 0.022), 1), 'bao', no, T @ at((q * 0.03, h / 2 + 0.018, 0), (0, 0.5, q * 0.4))) for q in (-1, 1)]
    goi_hang((0.72, 0, 0.66), 0.4, 0.28, 0.18, 0.22); goi_hang((0.86, 0, 0.42), 0.9, 0.24, 0.24, 0.22, '#b98549', '#2f5fa8'); goi_hang((0.74, 0.18, 0.62), 0.1, 0.18, 0.12, 0.15, '#d9b27a', '#2f7d4d')
    X.gio(k, (0.36, 0, 0.94), 0.15, 0.17); [H.thu_tay(k, at((0.36 + rr(0.14), 0.2 + abs(rr(0.05)), 0.94 + rr(0.12)), (-0.75 + rr(0.5), rr(1.2), rr(1.4))), 0.95, pick(('#f0dfb8', '#ead6aa', '#f6ead0'))) for _ in range(6)]
    for x, z, a in ((0.08, 1.02, 0.4), (-0.72, 0.8, 1.9)): H.thu_tay(k, at((x, 0.02, z), (-pi / 2 + 0.06, 0, a)), 0.85)
    for a0, y1, m in ((Q - 0.95, 2.0, 30), (Q + 1.15, 1.7, 22)): X.day_leo(k, [tuple(np.array(tron(a0 + 0.12 * sin(t * 1.7), RT(y1 * t / 6) + 0.08, 0.02 + y1 * t / 6))) for t in range(7)], m, None, 0.075, ra=(cos(a0), 0.15, sin(a0)), xoe=0.09)
    return xong(k)


# ---- nhà trên cây: gốc sồi đứng yên, sàn và nhà xoay được
VO = ('#8a5f3a', '#7d5433', '#966a42')


def nhacayt():
    """Gốc sồi già: rễ bạnh, thân xoắn, năm cành to đỡ sàn và vươn ra sau cho tán lá."""
    k = nhom('nhacayt'); k.add(X.ong(X.muot([(0.0, -0.05, -0.05), (0.03, 0.4, -0.06), (-0.02, 0.9, -0.12), (0.0, 1.45, -0.16)], 4), [0.6, 0.53, 0.48, 0.44, 0.41, 0.39, 0.375, 0.365, 0.36, 0.365, 0.38, 0.4, 0.42], 20, 0.16, 1.2), 'go', VO[0], vary=0.02)
    for i in range(9): a = i / 9 * 2 * pi + 0.2 + rr(0.25); L = 0.92 + R.random() * 0.3; k.add(X.ong(X.muot([(cos(a) * 0.3, 0.62, sin(a) * 0.3 - 0.05), (cos(a) * 0.52, 0.22, sin(a) * 0.52 - 0.04), (cos(a + 0.12) * L * 0.8, 0.07, sin(a + 0.12) * L * 0.8), (cos(a + 0.25) * L, -0.04, sin(a + 0.25) * L)], 3), np.linspace(0.2, 0.05, 10), 9, 0.14, 1.6), 'go', pick(VO), vary=0.03)
    for P_, r0 in (([(0, 1.3, -0.2), (-0.5, 1.95, -0.72), (-1.0, 2.5, -0.92), (-1.25, 2.95, -0.8)], 0.23), ([(0, 1.3, -0.2), (0.45, 2.0, -0.8), (0.9, 2.55, -0.98), (1.2, 3.0, -0.85)], 0.23), ([(0, 1.35, -0.25), (0.02, 2.2, -0.95), (-0.08, 2.95, -1.12), (0.05, 3.5, -1.08)], 0.27), ([(-0.05, 1.05, -0.05), (-0.45, 1.28, 0.2), (-0.8, 1.56, 0.34)], 0.18), ([(0.05, 1.0, -0.02), (0.42, 1.25, 0.28), (0.72, 1.56, 0.5)], 0.18)): Q_ = X.muot(P_, 4); k.add(X.ong(Q_, np.linspace(r0, r0 * 0.36, len(Q_)), 11, 0.13, 1.5), 'go', pick(VO), vary=0.03)
    for a, y, r in ((1.35, 0.72, 0.09), (2.3, 1.02, 0.07)): T = quay(a, 0.45, y); k.add(X.vanh([(r * 0.5, 0), (r, 0.0), (r * 0.95, 0.05), (r * 0.6, 0.05)], 14), 'go', '#6d4829', T @ at((0, 0, -0.04), (pi / 2, 0, 0))); k.add(lathe([(r * 0.6, 0), (0, 0)], 12), 'go', '#3a2416', T @ at((0, 0, -0.01), (pi / 2, 0, 0)), vary=0)
    for i in range(7): a = 0.3 + i * 0.95; r = 0.86 + rr(0.3); [k.add(lathe([(0.018, 0), (0.014, 0.07 * s)], 7), 'men', '#f0e4cc', at((cos(a) * r + q, 0.01, sin(a) * r)), vary=0) or k.add(ball((0.05 * s, 0.032 * s, 0.05 * s), 2, 0.9), 'men', '#c8452f', at((cos(a) * r + q, 0.075 * s, sin(a) * r)), vary=0.05) for q, s in ((0, 1.0), (0.075, 0.7))] if i in (0, 1, 4) else X.khom(k, (cos(a) * r, 0.02, sin(a) * r), 7, 0.14)
    return xong(k)


def nhacay():
    k = nhom('nhacay'); k.T = k.O @ at((0, 0, 0), (0, -0.45, 0)); YS, sx, sz = 1.66, 1.02, 0.98; VA = ('#b07a45', '#a56f3c', '#bd874f', '#9a6535')
    # sàn: xà đỡ, ván, lan can chừa lối thang
    k.v = 3
    for z in (-0.62, 0.0, 0.62): X.van(k, (-sx, YS - 0.1, z), (sx, YS - 0.1, z), 0.1, 0.12, '#7d4f2a', n=4)
    for s in (-1, 1): X.van(k, (-sx - 0.03, YS - 0.02, s * sz), (sx + 0.03, YS - 0.02, s * sz), 0.09, 0.14, '#8a5628', n=4); X.van(k, (s * sx, YS - 0.02, -sz), (s * sx, YS - 0.02, sz), 0.09, 0.14, '#8a5628', n=4)
    k.v = 0
    for i in range(12): x = -sx + 0.04 + (i + 0.5) * (2 * sx - 0.08) / 12; X.van(k, (x, YS + 0.045, -sz - 0.02), (x, YS + 0.045, sz + 0.02), 0.158, 0.04, pick(VA), n=4)
    k.v = 3; tr = [(-sx, sz), (-0.34, sz), (0.3, sz), (0.72, sz), (sx, sz), (sx, 0.32), (sx, -0.34), (sx, -sz), (0.34, -sz), (-0.34, -sz), (-sx, -sz), (-sx, -0.34), (-sx, 0.32), (-sx, sz)]
    for i, (a, b) in enumerate(zip(tr, tr[1:])):
        X.van(k, (a[0], YS, a[1]), (a[0], YS + 0.52, a[1]), 0.075, 0.075, '#94592a', (0, 0, 1)); k.add(ball((0.05, 0.03, 0.05), 1, 0.7), 'go', '#a4662c', at((a[0], YS + 0.53, a[1])))
        if i == 2: continue  # lối thang
        for y in (0.44, 0.26): X.van(k, (a[0], YS + y, a[1]), (b[0], YS + y, b[1]), 0.05 if y < 0.4 else 0.07, 0.045, pick(('#a4662c', '#b0723a')), n=2)
        d = np.subtract(b, a); [X.van(k, (a[0] + d[0] * t, YS + 0.05, a[1] + d[1] * t), (a[0] + d[0] * t, YS + 0.42, a[1] + d[1] * t), 0.032, 0.032, '#b0723a', (0, 0, 1), n=1) for t in (0.25, 0.5, 0.75)]
    k.v = 0
    # nhà gỗ: vách ván, khung góc, đầu hồi, mái ván rêu
    hx, hz, cz, y0, hw = 0.62, 0.55, -0.22, YS + 0.06, 0.92; VM = ('#c08a50', '#b57e46', '#ca965c', '#aa733c')
    for T, w in ((at((0, y0, cz + hz)), 2 * hx), (at((0, y0, cz - hz), (0, pi, 0)), 2 * hx), (at((hx, y0, cz), (0, pi / 2, 0)), 2 * hz), (at((-hx, y0, cz), (0, -pi / 2, 0)), 2 * hz)): op_ngang(k, T, w, hw, 6, VM, 0.035)
    k.v = 2
    for s, z in ((1, cz + hz + 0.012), (-1, cz - hz - 0.012)):
        for i in range(4): y = y0 + hw + i * 0.13; w = hx * (1 - (i + 0.5) * 0.13 / 0.56); w > 0.05 and k.add(beam(2 * w + 0.1, 0.14, 0.035, 0.006, 2, 0.004, 0.004), 'go', pick(VM), at((0, y + 0.06, z), (-0.1 * s, 0, 0)))
    k.v = 3
    for x in (-hx, hx):
        for z in (cz - hz, cz + hz): X.van(k, (x, y0, z), (x, y0 + hw + 0.04, z), 0.11, 0.11, '#8a5628', (0, 0, 1))
    X.van(k, (-hx - 0.04, y0 + hw + 0.02, cz + hz + 0.03), (hx + 0.04, y0 + hw + 0.02, cz + hz + 0.03), 0.09, 0.07, '#94592a', (0, 0, 1))
    k.v = 0; NR = ('#7f8a42', '#8c7f45', '#74803c', '#957448', '#6a7a3a', '#8a9a4c'); yn = y0 + hw + 0.62; mai_hoi2(k, (0, yn, cz + hz + 0.2), (0, yn, cz - hz - 0.2), hx, 0.6, 0.24, 5, 0.2, NR, '#94592a', hai_dau=True)
    k.add(huong(grid(lambda u, v: ((u - 0.5) * 2 * (hx + 0.2), yn - 0.05 - abs(u - 0.5) * 2 * 0.76, cz - hz - 0.18 + v * (2 * hz + 0.38)), 8, 2), (0, -1, 0)), 'go', '#6d4526', vary=0)
    for _ in range(26): u, s, d = R.random(), pick((-1, 1)), R.random(); X.khom(k, (s * (0.1 + d * 0.72), yn + 0.03 - d * 0.68, cz - hz + u * 2 * hz), 4, 0.075, pick(('#6f9a35', '#86ab42', '#5b8430')))
    # cửa, ô tròn trên cửa, cửa sổ hai bên, bồn hoa, đèn
    cua_vom(k, at((-0.18, y0 + 0.01, cz + hz + 0.035)), 0.4, 0.76, '#7d4a26', None, 4); k.add(lathe([(0.1, 0), (0.0, 0.0)], 20), 'den', '#ffcf7a', at((0, y0 + hw + 0.24, cz + hz + 0.045), (pi / 2, 0, 0)), vary=0); k.v = 3; k.add(X.vanh([(0.095, 0), (0.135, 0), (0.135, 0.035), (0.095, 0.035)], 20), 'go', '#8a5628', at((0, y0 + hw + 0.24, cz + hz + 0.035), (pi / 2, 0, 0))); [X.van(k, a, b, 0.022, 0.022, '#8a5628', (0, 0, 1), T=at((0, y0 + hw + 0.24, cz + hz + 0.06))) for a, b in (((-0.1, 0, 0), (0.1, 0, 0)), ((0, -0.1, 0), (0, 0.1, 0)))]; k.v = 0
    for T in (at((hx + 0.03, y0 + 0.5, cz), (0, pi / 2, 0)), at((-hx - 0.03, y0 + 0.5, cz), (0, -pi / 2, 0)), at((0.33, y0 + 0.5, cz + hz + 0.03), (0, 0, 0), 0.72)): H.cua_xanh(k, T, 0.4, 0.38, 2, 2, '#8a5628', 0.07, 0.06, kinh='#ffcf7a')
    T = at((hx + 0.1, y0 + 0.2, cz), (0, pi / 2, 0)); k.v = 3; X.van(k, (-0.28, 0, 0), (0.28, 0, 0), 0.12, 0.12, '#94592a', T=T); k.v = 0; [X.hoa(k, tuple((T @ np.array([x, 0.12 + rr(0.04), 0.03 + rr(0.05), 1]))[:3]), pick(('#e0574a', '#fbf6ea', '#f0b030')), 0.05) or X.khom(k, tuple((T @ np.array([x, 0.05, 0.02, 1]))[:3]), 5, 0.09) for x in np.linspace(-0.22, 0.22, 7)]
    X.van(k, (-0.52, y0 + 0.86, cz + hz + 0.04), (-0.52, y0 + 0.86, cz + hz + 0.24), 0.035, 0.035, X.SAM); X.den_long(k, at((-0.52, y0 + 0.64, cz + hz + 0.24)), 0.7)
    for i in range(15): t = i / 14; a = np.array([hx + 0.25, yn - 0.72, cz + hz + 0.2]); b = np.array([hx + 0.25, yn - 0.72, cz - hz - 0.16]); p = a + (b - a) * t - [0, 0.07 * sin(t * pi * 3) ** 2, 0]; k.add(ball((0.024, 0.03, 0.024), 1), 'den', pick(('#ffd98a', '#ffc65a', '#ffe9b0')), at(p), vary=0)
    # thang dây, ròng rọc thả xô, ống nhòm, gối ngồi
    ax, az = 0.51, sz + 0.06
    for s in (-1, 1): k.add(X.ong(X.muot([(ax + s * 0.17, YS + 0.08, az), (ax + s * 0.165, 1.1, az + 0.05), (ax + s * 0.17, 0.5, az + 0.03), (ax + s * 0.175, 0.02, az + 0.1)], 4), 0.016, 6), 'rom', '#c9a468')
    for i in range(8): y = 0.16 + i * 0.2; k.add(X.ong([(ax - 0.21, y + rr(0.015), az + 0.05), (ax + 0.21, y + rr(0.015), az + 0.05)], 0.022, 7), 'go', pick(VA))
    k.v = 3; X.van(k, (-sx + 0.02, YS + 0.5, sz - 0.02), (-sx - 0.02, YS + 0.98, sz + 0.02), 0.07, 0.07, '#8a5628', (0, 0, 1)); X.van(k, (-sx - 0.02, YS + 0.96, sz - 0.05), (-sx - 0.02, YS + 0.96, sz + 0.36), 0.055, 0.055, '#94592a'); k.v = 0
    k.add(X.vanh([(0.03, -0.015), (0.055, -0.02), (0.055, 0.02), (0.03, 0.015)], 14), 'sat', '#5a585c', at((-sx - 0.02, YS + 0.88, sz + 0.3), (0, 0, pi / 2))); noi(k, (-sx - 0.02, YS + 0.86, sz + 0.35), (-sx - 0.02, 0.86, sz + 0.35), 0.016, '#c9a468', 'rom'); T = at((-sx - 0.02, 0.56, sz + 0.35)); k.add(lathe([(0.085, 0), (0.115, 0.2), (0.1, 0.2), (0.075, 0.03), (0.0, 0.03)], 16), 'go', '#a4662c', T); X.dai(k, 0.094, 0.05, 0.024, '#6f6d68', T, n=16); X.dai(k, 0.108, 0.16, 0.024, '#6f6d68', T, n=16); k.add(X.ong([(cos(a) * 0.105, 0.2 + sin(a) * 0.11, 0) for a in np.linspace(0, pi, 9)], 0.009, 5), 'sat', '#5f666c', T); [X.tao(k, (cos(a) * 0.045, 0.2, sin(a) * 0.045), 0.045, None, T) for a in (0, 2.1, 4.2)]
    k.add(ball((0.17, 0.055, 0.17), 3, 0.7), 'bao', '#c8505a', at((0.72, YS + 0.1, 0.62))); k.add(ball((0.15, 0.05, 0.15), 3, 0.7), 'bao', '#e6b23c', at((0.8, YS + 0.1, 0.24)))
    # thang dây cờ đuôi nheo dọc lan can trước
    for i in range(6): t = (i + 0.5) / 6; x = -sx + t * (sx + 0.3); [k.add(([(x - 0.055, YS + 0.4, sz + 0.05), (x + 0.055, YS + 0.4, sz + 0.05), (x, YS + 0.25, sz + 0.06)], [[2, 1, 0]] if s > 0 else [[0, 1, 2]]), 'bao', ('#b5232c', '#e6a824', '#2d5aa6', '#1f7a4d')[i % 4], vary=0) for s in (1, -1)]
    return xong(k)


# ---- nhà gỗ của bác Hagrid: hai gian đá tám cạnh, mái đá phiến dốc cong, ống khói xiêu, bí to
def gian_da(k, c, r, h, hang, cot, bo=lambda i, x, y: False, g8=pi / 8):
    """Một gian tám cạnh tâm c: tường đá xếp hàng từng mặt, xà gỗ quanh đỉnh tường."""
    P = lambda i, q, y: np.array([c[0] + cos(g8 + i / 8 * 2 * pi) * q, y, c[1] + sin(g8 + i / 8 * 2 * pi) * q])
    for i in range(8):
        a, b = P(i, r, 0), P(i + 1, r, 0); w = np.linalg.norm(b - a); m = (a + b) / 2; T = X.truc(m, a - b, (0, 1, 0)); k.v = 2; k.add(huong(grid(lambda u, v: ((u - 0.5) * w, v * h, -0.04), 2, 2), (0, 0, 1)), 'dasach', '#9a9282', T, vary=0); n0 = len(k.mat); X.da_xay(k, T, w + 0.03, h, hang, cot, H.DAX, 0.13, lambda x, y: bo(i, x, y)); k.mat[n0:] = ['dasach' if q == 'da' else q for q in k.mat[n0:]]; k.v = 3; X.van(k, P(i, r + 0.03, h - 0.02), P(i + 1, r + 0.03, h - 0.02), 0.14, 0.15, '#7d4f2a', tuple((m - [c[0], 0, c[1]]) / np.linalg.norm(m - [c[0], 0, c[1]]))); k.v = 0
    return P


def nhahagrid():
    k = nhom('nhahagrid'); DP = ('#5f6e78', '#566470', '#6b7b85', '#4e5b66', '#74858e'); g8 = 0.0
    c1, r1, h1, c2, r2, h2 = (-0.42, -0.14), 1.14, 1.2, (1.02, -0.5), 0.7, 0.96
    CUA, SO1, SO2 = 2, 1, 0  # mặt i nằm giữa góc i và i + 1: 1 nhìn ra trước, 2 chếch trái, 0 chếch phải
    P1 = gian_da(k, c1, r1, h1, 5, 4, lambda i, x, y: (i == CUA and abs(x) < 0.36 and y < 1.04) or (i in (SO1,) and abs(x) < 0.24 and 0.42 < y < 0.92), g8); P2 = gian_da(k, c2, r2, h2, 4, 3, lambda i, x, y: i == 1 and abs(x) < 0.2 and 0.34 < y < 0.76, g8)
    # hai mái cong dốc, sống chì, chóp chì
    for (cx, cz), rm, y0, yd, nr, sr in ((c1, r1 + 0.3, h1 - 0.02, 3.1, 9, 0.042), (c2, r2 + 0.22, h2 - 0.02, 2.2, 6, 0.034)):
        T0 = k.T; k.T = T0 @ at((cx, 0, cz)); pr = lambda s: (0.07 + (rm - 0.07) * s ** 1.42, yd - (yd - y0) * s ** 0.86); mai_n(k, 8, pr, nr, 0.2, DP, g8, 0.04, '#46525c', sr, 'sat'); k.add(lathe([(rm - 0.05, y0 - 0.0), (0.3, y0 + (yd - y0) * 0.45), (0.05, yd - 0.08)], 8), 'go', '#4c3a30', at((0, 0, 0), (0, g8, 0)), vary=0)
        q = rm / 1.44; k.v = 1; k.add(lathe([(0.17 * q, yd - 0.12), (0.12 * q, yd + 0.02), (0.05 * q, yd + 0.2), (0.022 * q, yd + 0.34), (0.03 * q, yd + 0.37), (0.008, yd + 0.62 * q), (0.0, yd + 0.63 * q)], 12), 'sat', '#5b6972'); k.v = 0; k.T = T0
    # cửa gỗ to có mái hiên, bậc đá, đèn
    a, b = P1(CUA, r1, 0), P1(CUA + 1, r1, 0); T = X.truc((a + b) / 2, a - b, (0, 1, 0)); k.v = 3
    for s in (-1, 1): X.van(k, (s * 0.35, 0, 0.09), (s * 0.35, 1.1, 0.09), 0.13, 0.16, '#a4662c', (0, 0, 1), T=T, n=4)
    X.van(k, (-0.47, 1.12, 0.11), (0.47, 1.12, 0.11), 0.15, 0.2, '#b0723a', (0, 0, 1), T=T, n=4); k.v = 0; k.add(beam(0.6, 1.06, 0.02, 0.0, 1), 'go', '#2b1a10', T @ at((0, 0.53, 0.0)), vary=0); k.v = 4
    for i in range(4): k.add(beam(1.02, 0.142, 0.05, 0.01, 3, 0.005, 0.005), 'go', pick(('#94592a', '#8a5226', '#9f6433')), T @ at((-0.222 + i * 0.148, 0.53, 0.045), (0, 0, pi / 2)), vary=0.06)
    k.v = 0
    for y in (0.24, 0.8): k.add(beam(0.5, 0.06, 0.025, 0.008, 1), 'sat', '#3f3c3b', T @ at((-0.03, y, 0.08))); [k.add(ball((0.016, 0.016, 0.012), 1), 'sat', '#77716d', T @ at((x, y, 0.096))) for x in (-0.22, -0.02, 0.17)]
    k.add(X.ong([(0.2 + cos(q) * 0.05, 0.52 + sin(q) * 0.055, 0.1) for q in np.linspace(0, 2 * pi, 12)], 0.013, 6), 'sat', '#2f2c2b', T)
    k.add(ball((0.46, 0.07, 0.2), 3, 0.42, 0.05), 'dasach', '#b3ac9c', T @ at((0, 0.09, 0.27))); k.add(ball((0.56, 0.05, 0.2), 3, 0.42, 0.05), 'dasach', '#a69e8d', T @ at((0, 0.03, 0.46)))
    X.van(k, (0.52, 1.0, 0.08), (0.52, 1.0, 0.32), 0.05, 0.05, X.SAM, T=T); X.den_long(k, T @ at((0.52, 0.74, 0.31)), 0.86)
    # cửa sổ sáng đèn
    def so(T, w, h):
        k.add(beam(w, h, 0.03, 0.004, 1), 'den', '#ffc870', T, vary=0); k.v = 3
        for p, q, ww in (((-w / 2 - 0.03, -h / 2 - 0.03, 0.04), (-w / 2 - 0.03, h / 2 + 0.03, 0.04), 0.075), ((w / 2 + 0.03, -h / 2 - 0.03, 0.04), (w / 2 + 0.03, h / 2 + 0.03, 0.04), 0.075), ((-w / 2 - 0.1, h / 2 + 0.05, 0.05), (w / 2 + 0.1, h / 2 + 0.05, 0.05), 0.1), ((-w / 2 - 0.09, -h / 2 - 0.05, 0.07), (w / 2 + 0.09, -h / 2 - 0.05, 0.07), 0.09), ((0, -h / 2, 0.025), (0, h / 2, 0.025), 0.035), ((-w / 2, 0, 0.025), (w / 2, 0, 0.025), 0.035)): X.van(k, p, q, ww, 0.05, '#a4662c', (0, 0, 1), T=T)
        k.v = 0
    a, b = P1(SO1, r1, 0), P1(SO1 + 1, r1, 0); so(X.truc((a + b) / 2 + [0, 0.67, 0], a - b, (0, 1, 0)) @ at((0, 0, 0.03)), 0.34, 0.36)
    a, b = P2(1, r2, 0), P2(2, r2, 0); so(X.truc((a + b) / 2 + [0, 0.55, 0], a - b, (0, 1, 0)) @ at((0, 0, 0.03)), 0.28, 0.3)
    # ống khói đá xiêu vẹo
    y, x = 1.1, 0.62
    for i in range(12): q = 0.2 - 0.03 * min(1, i / 5); x += (0.035 if i < 4 else -0.012 if i < 8 else 0.02); [k.add(ball((q * 0.56, 0.095, q * 0.56), 2, 0.5, 0.06), 'dasach', pick(H.DAX), at((x + dx * q * 0.5, y + i * 0.158, -0.02 + dz * q * 0.5), (0, rr(0.2), rr(0.08)))) for dx, dz in ((-1, -1), (1, -1), (-1, 1), (1, 1))]
    yc = y + 12 * 0.158 - 0.05; k.add(ball((0.27, 0.055, 0.27), 3, 0.42, 0.04), 'dasach', '#c0b9a8', at((x, yc, -0.02))); k.add(lathe([(0.1, 0), (0.11, 0.13), (0.09, 0.13), (0.07, 0.03), (0.0, 0.03)], 12), 'ho', '#3a2a22', at((x, yc + 0.04, -0.02)))
    # bí to, dây bí, thùng gỗ, ô hồng, giày ủng, bát của Fang
    for p, r, ry, c in (((0.5, 0.0, 1.12), 0.3, 0.3, '#e8791f'), ((1.1, 0.0, 0.92), 0.35, 1.2, '#ee8a28'), ((0.98, 0.0, 1.42), 0.17, 2.0, '#f09a34'), ((-1.52, 0.0, 0.72), 0.24, 0.8, '#e67a22')): X.bi(k, p, r, c, ry)
    for a0, L in ((0.5, 5), (2.4, 4), (4.0, 4)): k.add(X.ong(X.muot([(0.8 + cos(a0 + t * 0.7) * (0.1 + t * 0.09), 0.03 + 0.03 * sin(t * 2), 1.18 + sin(a0 + t * 0.7) * (0.08 + t * 0.06)) for t in range(L)], 3), 0.014, 5), 'go', '#5f8a2e')
    for x_, z_ in ((0.76, 1.42), (0.28, 1.38), (1.38, 1.24), (0.86, 0.74), (-1.3, 0.98)): X.la_xuan(k, at((x_, 0.07, z_), (rr(0.4), rr(6), 0.35)), 0.17, pick(LA)); X.la_xuan(k, at((x_ + 0.08, 0.05, z_ - 0.07), (rr(0.4), rr(6), 0.3)), 0.13, pick(LA))
    T = at((-1.7, 0, 0.18)); k.add(lathe([(0.17, 0), (0.21, 0.16), (0.22, 0.28), (0.21, 0.4), (0.18, 0.56), (0.155, 0.56), (0.155, 0.5), (0.0, 0.5)], 24, lambda a, i: 0.005 * (1 if int(a * 11 / 2 / pi + 0.01) % 2 else -1)), 'go', '#a4672f', T, grain=1); [X.dai(k, r_, y_, 0.04, '#6f6d68', T, n=24) for r_, y_ in ((0.192, 0.08), (0.22, 0.22), (0.219, 0.35), (0.192, 0.5))]; k.add(lathe([(0.15, 0.51), (0.0, 0.512)], 18), 'nuoc', '#7fb8cc', T, vary=0)
    M = X.truc((-0.2, 0.0, 1.24), (1, 0, 0.1), (0.12, 1, -0.3)); k.add(X.ong([(0, 0.02, 0), (0, 0.62, 0)], 0.014, 6), 'sat', '#8a7a6a', M); k.add(lathe([(0.012, 0.08), (0.055, 0.2), (0.075, 0.46), (0.03, 0.54)], 14, lambda a, i: 0.014 * abs(sin(a * 4)) * (i in (1, 2))), 'bao', '#e58aa8', M); k.add(X.ong(X.muot([(0, 0.6, 0), (0, 0.7, 0), (0.05, 0.74, 0), (0.08, 0.69, 0)], 3), 0.017, 6), 'go', '#7d4a26', M)  # ô hồng của bác Hagrid dựa bên bậc cửa
    for s in (-1, 1): Z = at((0.04 + s * 0.085, 0, 1.24 + s * 0.02), (0, 0.15 + s * 0.12, 0)); k.add(lathe([(0.07, 0.03), (0.062, 0.14), (0.078, 0.28), (0.062, 0.28), (0.0, 0.2)], 14), 'men', '#6a4630', Z, vary=0.03); k.add(ball((0.066, 0.055, 0.12), 2, 0.85), 'men', '#6a4630', Z @ at((0, 0.055, 0.055)), vary=0.03); k.add(ball((0.07, 0.016, 0.13), 2, 0.7), 'men', '#3a2820', Z @ at((0, 0.014, 0.055)), vary=0)
    for a0, y1, m, (cx, cz), rr_ in ((0.95, 1.05, 18, c1, r1), (2.75, 1.05, 20, c1, r1), (0.35, 0.85, 16, c2, r2)): X.day_leo(k, [(cx + cos(a0 + 0.1 * sin(t * 1.7)) * (rr_ * 0.95 + 0.09), 0.03 + y1 * t / 5, cz + sin(a0 + 0.1 * sin(t * 1.7)) * (rr_ * 0.95 + 0.09)) for t in range(6)], m, None, 0.075, ra=(cos(a0), 0.15, sin(a0)), xoe=0.09)
    return xong(k)


# ---- tiệm của Fred và George: mặt tiền cam, khung xanh cổ vịt, hai ô kính tròn, chiếc mũ biết cười trên nóc
def tiemweasley():
    k = nhom('tiemweasley'); k.T = k.O @ at((0.0, 0, -0.12), (0, -0.3, 0)); CAM, XA, MA = '#e8843a', '#2f8c84', ('#a12f45', '#93283d', '#b03a50', '#862237', '#b9475b'); W, D, h1, h2 = 1.2, 0.88, 1.24, 2.3  # nửa rộng, nửa sâu, hai tầng
    K = lambda a, b, w=0.11, t=0.08, up=(0, 0, 1), c=XA: X.van(k, a, b, w, t, c, up, 'son', 0.014, 3, 0.006)
    # chân đá, hai tầng tường cam
    for T, w in ((at((0, 0, D + 0.02)), 2 * W), (at((0, 0, -D - 0.02), (0, pi, 0)), 2 * W), (at((W + 0.02, 0, 0), (0, pi / 2, 0)), 2 * D), (at((-W - 0.02, 0, 0), (0, -pi / 2, 0)), 2 * D)): n0 = len(k.mat); X.da_xay(k, T, w + 0.06, 0.24, 1, round(w / 0.3), H.DAX, 0.15); k.mat[n0:] = ['dasach' if q == 'da' else q for q in k.mat[n0:]]
    k.v = 2; lo = 0.09
    for y0, y1, e in ((0.05, h1, 0.0), (h1, h2, lo)):
        for T, w in ((at((0, y0, D + e)), 2 * (W + e)), (at((0, y0, -D - e), (0, pi, 0)), 2 * (W + e)), (at((W + e, y0, 0), (0, pi / 2, 0)), 2 * (D + e)), (at((-W - e, y0, 0), (0, -pi / 2, 0)), 2 * (D + e))): k.add(huong(grid(lambda u, v: ((u - 0.5) * w, v * (y1 - y0), 0.012 * H.nz((u * 5, v * 3, 2))), 6, 3), (0, 0, 1)), 'vua', CAM, T, vary=0)
    k.v = 3
    for e, y0, y1 in ((0.03, 0.2, h1), (lo + 0.03, h1, h2)):
        for sx in (-1, 1):
            for sz in (-1, 1): K((sx * (W + e), y0, sz * (D + e)), (sx * (W + e), y1, sz * (D + e)), 0.14, 0.14)
        for y in ((h1 - 0.02,) if e < 0.05 else (h1 + 0.06, h2 - 0.03)):
            for s in (-1, 1): K((-W - e - 0.05, y, s * (D + e)), (W + e + 0.05, y, s * (D + e)), 0.13, 0.13); K((s * (W + e), y, -D - e), (s * (W + e), y, D + e), 0.13, 0.13, (1, 0, 0))
    for s in (-1, 1): z = D + lo + 0.02; K((s * 0.98, h1 + 0.1, z), (s * 0.98, h2, z), 0.08, 0.05); [K((s * (W + lo + 0.02), h1 + 0.12, q * 0.28), (s * (W + lo + 0.02), h2 - 0.08, q * 0.8), 0.08, 0.05, (1, 0, 0)) for q in (-1, 1)]
    for s in (-1, 1): [K((s * (W + 0.03), 0.3, q * 0.45), (s * (W + 0.03), h1 - 0.08, q * 0.45), 0.08, 0.05, (1, 0, 0)) for q in (-1, 1)]
    for i in range(6): t = (i + 0.5) / 6; K((-W + 0.05 + t * 2 * (W - 0.05), h1 - 0.1, D + 0.02), (-W + 0.05 + t * 2 * (W - 0.05), h1 + 0.02, D + lo + 0.05), 0.07, 0.07, (1, 0, 0))
    k.v = 0
    # cửa sổ tầng trên và hai bên hông
    def so(T, w, h):
        k.add(beam(w, h, 0.03, 0.004, 1), 'den', '#ffc65a', T, vary=0); k.v = 3
        for p, q, ww in (((-w / 2 - 0.02, -h / 2 - 0.03, 0.03), (-w / 2 - 0.02, h / 2 + 0.03, 0.03), 0.06), ((w / 2 + 0.02, -h / 2 - 0.03, 0.03), (w / 2 + 0.02, h / 2 + 0.03, 0.03), 0.06), ((-w / 2 - 0.07, h / 2 + 0.03, 0.04), (w / 2 + 0.07, h / 2 + 0.03, 0.04), 0.07), ((-w / 2 - 0.08, -h / 2 - 0.04, 0.06), (w / 2 + 0.08, -h / 2 - 0.04, 0.06), 0.07), ((0, -h / 2, 0.022), (0, h / 2, 0.022), 0.028), ((-w / 2, h * 0.12, 0.022), (w / 2, h * 0.12, 0.022), 0.028)): X.van(k, p, q, ww, 0.045, XA, (0, 0, 1), 'son', T=T)
        k.v = 0
    zt = D + lo + 0.015; so(at((-0.52, 1.8, zt)), 0.42, 0.5); so(at((0.52, 1.8, zt)), 0.34, 0.46)
    for s in (-1, 1): so(at((s * (W + lo + 0.015), 1.8, 0), (0, s * pi / 2, 0)), 0.34, 0.46); so(at((s * (W + 0.015), 0.78, 0), (0, s * pi / 2, 0)), 0.4, 0.46)
    for x in (-0.5, 0.5): so(at((x, 1.8, -D - lo - 0.015), (0, pi, 0)), 0.36, 0.46)
    cua_vom(k, at((0.0, 0.05, -D - 0.03), (0, pi, 0)), 0.42, 0.9, XA)
    # mái chính nóc ngang, hai đầu hồi hông, hai đầu hồi trước to nhỏ
    yn = 3.36; Q = (0, yn, 0); mai_hoi2(k, (W + 0.3, yn, 0), (-W - 0.3, yn, 0), D + lo, yn - h2, 0.2, 7, 0.21, MA, XA, hai_dau=True, mat='son'); k.v = 2
    for s in (-1, 1): k.add(huong(([(s * (W + lo), h2, -D - lo), (s * (W + lo), h2, D + lo), (s * (W + lo), yn - 0.08, 0)], [[0, 1, 2]]), (s, 0, 0)), 'vua', CAM, vary=0)
    k.v = 3
    for s in (-1, 1): e = s * (W + lo + 0.03); K((e, h2, 0), (e, yn - 0.12, 0), 0.09, 0.05, (1, 0, 0)); K((e, h2 + 0.42, -0.5), (e, h2 + 0.42, 0.5), 0.09, 0.05, (1, 0, 0)); [K((e, h2 + 0.02, q * 0.42), (e, h2 + 0.42, q * 0.12), 0.07, 0.045, (1, 0, 0)) for q in (-1, 1)]
    k.v = 0
    for x, w, h, y in ((-0.54, 0.6, 0.98, h2 + 1.0), (0.58, 0.46, 0.74, h2 + 0.78)):
        z = D + lo; mai_hoi2(k, (x, y, z + 0.13), (x, y, 0.05), w, h, 0.13, 5 if w > 0.5 else 4, 0.19, MA, XA, 0.042, False, 0.1, 'son'); k.v = 2; k.add(huong(([(x - w, h2 - 0.02, z + 0.02), (x + w, h2 - 0.02, z + 0.02), (x, y - 0.06, z + 0.02)], [[0, 1, 2]]), (0, 0, 1)), 'vua', CAM, vary=0); k.v = 3; K((x - w * 0.52, h2 + h * 0.46, z + 0.05), (x + w * 0.52, h2 + h * 0.46, z + 0.05), 0.07, 0.05); K((x, h2 + h * 0.46, z + 0.05), (x, y - 0.1, z + 0.05), 0.07, 0.05); [K((x + s * w * 0.62, h2 + 0.0, z + 0.05), (x + s * w * 0.3, h2 + h * 0.44, z + 0.05), 0.06, 0.045) for s in (-1, 1)]; k.v = 0
        k.add(lathe([(0.095 if w > 0.5 else 0.07, 0), (0.0, 0.0)], 18), 'den', '#ffc65a', at((x, h2 + h * 0.22, z + 0.045), (pi / 2, 0, 0)), vary=0); k.v = 3; k.add(X.vanh([(0.09 if w > 0.5 else 0.066, 0), (0.13 if w > 0.5 else 0.1, 0), (0.13 if w > 0.5 else 0.1, 0.03), (0.09 if w > 0.5 else 0.066, 0.03)], 18), 'son', XA, at((x, h2 + h * 0.22, z + 0.035), (pi / 2, 0, 0))); k.v = 0
    # hai ô kính tròn bày hàng, mái vòm
    for sx, do_ in ((-1, 0), (1, 1)):
        c = np.array([sx * 0.74, 0, D + 0.06]); r = 0.42; T0 = k.T; k.T = T0 @ at(c); ban = lambda q0, q1, y0, y1, m=14: grid(lambda u, v: (cos(pi * (1 - u)) * (q0 + (q1 - q0) * v), y0 + (y1 - y0) * v, sin(pi * (1 - u)) * (q0 + (q1 - q0) * v)), m, 1)
        for i in range(6): a = (i + 0.5) / 6 * pi; k.add(ball((0.13, 0.13, 0.085), 2, 0.5, 0.05), 'dasach', pick(H.DAX), quay(a, r + 0.02, 0.12))
        for q0, q1, y0, y1, v, m, c_ in ((r, r, 0.0, 0.42, 2, 'son', CAM), (r - 0.09, r - 0.09, 0.42, 1.06, 0, 'den', '#ffd27a'), (r, r, 1.02, 1.12, 3, 'son', XA)): k.v = v; k.add(huong_ra(ban(q0, q1, y0, y1)), m, c_, vary=0)
        k.v = 3
        for y, w in ((0.42, 0.075), (1.04, 0.09), (0.27, 0.05)): k.add(X.ong([(cos(a) * (r + 0.015), y, sin(a) * (r + 0.015)) for a in np.linspace(0, pi, 15)], w / 2, 7), 'son', XA, vary=0.03)
        for a in np.linspace(0.02, pi - 0.02, 6): X.van(k, (cos(a) * r, 0.42, sin(a) * r), (cos(a) * r, 1.04, sin(a) * r), 0.045, 0.045, XA, (cos(a), 0, sin(a)), 'son', n=1)
        k.v = 0; k.add(huong(grid(lambda u, v: (cos(pi * u) * r * v, 0.44, sin(pi * u) * r * v), 14, 1), (0, 1, 0)), 'go', GO2, vary=0)
        f = lambda u, s: (cos(pi * (1 - u)) * (0.02 + (r + 0.06) * sin(s * pi / 2)), 1.08 + 0.36 * cos(s * pi / 2), sin(pi * (1 - u)) * (0.02 + (r + 0.06) * sin(s * pi / 2))); X.lop_mat(k, f, 5, 0.15, MA, 0.03, gd=(0, 1, 0.6), chong=0.35); k.add(ball((0.045, 0.06, 0.045), 2), 'vang', '#e0ac3c', at((0, 1.47, 0.04)))
        # hàng bày: chai thuốc nhuộm, hộp pháo, kẹo que, ngôi sao treo
        for i, a in enumerate(np.linspace(0.5, pi - 0.5, 5)):
            p = (cos(a) * 0.27, 0.44, sin(a) * 0.3); c_ = (('#e0457a', '#7b4fc0', '#38a86a', '#e8b52c', '#3a8fd0'), ('#38a86a', '#e8642c', '#3a8fd0', '#e0457a', '#e8b52c'))[do_][i]
            if (i + do_) % 2: k.add(lathe([(0.05, 0), (0.062, 0.05), (0.055, 0.11), (0.02, 0.14), (0.02, 0.19), (0.028, 0.2), (0.0, 0.21)], 14), 'men', c_, at(p), vary=0); k.add(lathe([(0.018, 0.2), (0.022, 0.24), (0.0, 0.245)], 8), 'go', '#c08a52', at(p))
            else: k.add(lathe([(0.05, 0), (0.05, 0.22), (0.075, 0.22), (0.0, 0.36)], 14), 'men', c_, at(p), vary=0); [k.add(X.vanh([(0.049, y), (0.054, y), (0.054, y + 0.03), (0.049, y + 0.03)], 14), 'vang', '#ffe08a', at(p)) for y in (0.05, 0.14)]
        for a, y in ((0.8, 0.88), (1.4, 0.93), (2.2, 0.86)): p = np.array([cos(a) * 0.33, y, sin(a) * 0.33]); k.add(X.ong([tuple(p), (p[0], 1.04, p[2])], 0.004, 3), 'sat', '#8a6a2c'); sao(k, quay(a, 0.35, y), 0.055, '#ffd23c')
        k.T = T0
    # cửa giữa, bậc, bảng ba chữ W vàng, đèn hai bên
    T = at((0, 0.1, D + 0.02)); k.add(beam(0.46, 0.96, 0.02, 0.0, 1), 'go', '#2b1a10', T @ at((0, 0.48, 0.0)), vary=0); k.v = 4; op_cua = [k.add(beam(0.93, 0.1, 0.045, 0.008, 2, 0.003, 0.003), 'son', XA, T @ at((x, 0.465, 0.03), (0, 0, pi / 2)), vary=0.05) for x in (-0.15, -0.05, 0.05, 0.15)]; k.v = 0
    k.add(beam(0.25, 0.34, 0.02, 0.004, 1), 'den', '#ffd27a', T @ at((0, 0.66, 0.055)), vary=0); k.v = 4; [X.van(k, a, b, 0.03, 0.03, XA, (0, 0, 1), 'son', T=T) for a, b in (((-0.14, 0.48, 0.065), (0.14, 0.48, 0.065)), ((-0.14, 0.84, 0.065), (0.14, 0.84, 0.065)), ((-0.13, 0.48, 0.065), (-0.13, 0.84, 0.065)), ((0.13, 0.48, 0.065), (0.13, 0.84, 0.065)), ((0, 0.48, 0.065), (0, 0.84, 0.065)), ((-0.13, 0.66, 0.065), (0.13, 0.66, 0.065)))]; k.v = 3; [K((s * 0.26, 0.05, D + 0.06), (s * 0.26, 1.12, D + 0.06), 0.09, 0.1) for s in (-1, 1)]; k.v = 0; k.add(ball((0.022, 0.022, 0.022), 2), 'vang', '#e0ac3c', T @ at((0.15, 0.36, 0.08)))
    k.add(ball((0.34, 0.06, 0.17), 3, 0.42, 0.05), 'dasach', '#b9b2a2', at((0, 0.07, D + 0.2))); k.add(ball((0.4, 0.045, 0.17), 3, 0.42, 0.05), 'dasach', '#aaa392', at((0, 0.02, D + 0.36)))
    Z = at((0, 1.52, D + 0.44), (-0.42, 0, 0)); [X.van(k, (s * 0.4, 1.4, D + 0.08), (s * 0.4, 1.5, D + 0.42), 0.05, 0.05, '#3c3a3a', mat='sat') for s in (-1, 1)]; k.add(beam(0.98, 0.3, 0.05, 0.02, 3), 'son', '#7a2338', Z, vary=0); [X.van(k, (-0.5, y, 0.01), (0.5, y, 0.01), 0.04, 0.07, '#e6b23c', (0, 0, 1), 'vang', T=Z) for y in (-0.15, 0.15)]; [X.van(k, (x, -0.16, 0.01), (x, 0.16, 0.01), 0.04, 0.07, '#e6b23c', (0, 0, 1), 'vang', T=Z) for x in (-0.49, 0.49)]
    for x in (-0.29, 0, 0.29): [X.van(k, (x + a[0], a[1], 0.035), (x + b[0], b[1], 0.035), 0.036, 0.02, '#ffd23c', (0, 0, 1), 'vang', T=Z, n=1) for a, b in (((-0.1, 0.09), (-0.05, -0.09)), ((-0.05, -0.09), (0, 0.05)), ((0, 0.05), (0.05, -0.09)), ((0.05, -0.09), (0.1, 0.09)))]
    for s in (-1, 1): X.van(k, (s * 1.24, 1.5, D + 0.1), (s * 1.24, 1.5, D + 0.36), 0.04, 0.04, '#3c3a3a', mat='sat'); X.den_long(k, at((s * 1.24, 1.27, D + 0.35)), 0.74)
    # chiếc mũ biết cười
    M = at((0.12, yn - 0.02, 0.12), (0.16, -0.12, -0.2)); CM = '#f0932e'; k.add(lathe([(0.3, 0.02), (0.56, 0.0), (0.6, 0.03), (0.57, 0.07), (0.38, 0.08), (0.34, 0.14), (0.33, 0.5), (0.37, 0.78), (0.35, 0.8), (0.0, 0.8)], 40, lambda a, i: 0.0 if i not in (1, 2, 3) else 0.0), 'bao', CM, M, vary=0); k.add(X.vanh([(0.335, 0.1), (0.352, 0.1), (0.348, 0.24), (0.33, 0.24)], 40), 'bao', '#a12f45', M, vary=0); k.add(X.vanh([(0.345, 0.77), (0.38, 0.77), (0.38, 0.81), (0.345, 0.81)], 40), 'bao', '#f7a94a', M, vary=0); k.add(X.vanh([(0.565, 0.01), (0.612, 0.015), (0.612, 0.055), (0.565, 0.06)], 40), 'bao', '#f7a94a', M, vary=0)
    mat_ = lambda a, y: tron(pi / 2 + a, 0.347 + 0.0 * y, y)
    for s in (-1, 1): k.add(X.ong([mat_(s * 0.32 + t * 0.17, 0.53 + 0.05 * cos(t * pi / 2)) for t in np.linspace(-1, 1, 9)], 0.017, 6), 'men', '#4a2416', M, vary=0)
    k.add(X.ong([mat_(t * 0.46, 0.42 - 0.085 * cos(t * pi / 2)) for t in np.linspace(-1, 1, 13)], 0.018, 6), 'men', '#4a2416', M, vary=0); [k.add(ball((0.03, 0.022, 0.012), 1), 'men', '#e8642c', M @ quay(pi / 2 + s * 0.56, 0.342, 0.45), vary=0) for s in (-1, 1)]; sao(k, M @ quay(pi / 2 - 0.9, 0.36, 0.18), 0.06, '#ffd23c')
    # pháo thăng thiên và hộp hàng trước cửa
    for x, z, c in ((1.36, D + 0.3, '#7b4fc0'), (1.38, D + 0.04, '#38a86a')): k.add(beam(0.2, 0.18, 0.2, 0.014, 1), 'son', c, at((x, 0.09, z), (0, 0.3, 0))); k.add(beam(0.21, 0.19, 0.035, 0.004, 1), 'vang', '#ffe08a', at((x, 0.09, z), (0, 0.3, 0)))
    for i, (dx, c) in enumerate(((-0.05, '#e0457a'), (0.05, '#e8b52c'), (0.0, '#3a8fd0'))): k.add(lathe([(0.025, 0), (0.025, 0.16), (0.04, 0.16), (0.0, 0.25)], 10), 'men', c, at((1.36 + dx, 0.17, D + 0.3 + (i - 1) * 0.05), (rr(0.2), 0, rr(0.2))), vary=0)
    return xong(k)


def huong_ra(VF):
    """Lật mặt lưới cho quay ra xa trục y."""
    V_, F = VF[0], VF[1]; s = sum(np.dot(np.cross(np.subtract(V_[f[1]], V_[f[0]]), np.subtract(V_[f[2]], V_[f[0]])), [V_[f[0]][0], 0, V_[f[0]][2]]) for f in F); return V_, F if s > 0 else [f[::-1] for f in F]


def sao(k, T, r, c):
    """Ngôi sao năm cánh dày, mặt quay theo trục z của T."""
    P = [(cos(pi / 2 + i * pi / 5) * r * (1 if i % 2 == 0 else 0.45), sin(pi / 2 + i * pi / 5) * r * (1 if i % 2 == 0 else 0.45)) for i in range(10)]; V_ = [(x, y, 0) for x, y in P] + [(0, 0, r * 0.35), (0, 0, -r * 0.35)]; k.add((V_, [[i, (i + 1) % 10, 10] for i in range(10)] + [[(i + 1) % 10, i, 11] for i in range(10)]), 'vang', c, T, vary=0)


def loc_mat(o, che, xoay):
    """Như loc_mat của Hang Sóc nhưng cho nhà xoay được bốn hướng: bỏ mặt không góc nhìn nào thấy. Gốc cây đứng yên thì chỉ xét một hướng."""
    goc = (0,) if o.name == 'nhacayt' else (0, 1, 2, 3); dirs = [Vector((sin(y) * cos(p), -cos(y) * cos(p), sin(p))) for q in goc for dy in ((-0.5, -0.17, 0.17, 0.5) if len(goc) > 1 else (-0.6, -0.3, 0, 0.3, 0.6)) for p in (0.6, 0.92) for y in (0.23 + dy + q * pi / 2,)]
    bm = bmesh.new(); bm.from_mesh(o.data); bm.normal_update(); t = BVHTree.FromBMesh(bm); bo = []
    for f in bm.faces:
        n = f.normal; ds = [d for d in dirs if n.dot(d) > 0.02]; c = f.calc_center_median(); lon = f.calc_area() > 0.03; pts = [c + n * 0.003] + [c + (v.co - c) * q + n * 0.003 for v in f.verts for q in ((0.95, 0.6, 0.3) if lon else (0.86,))]
        if lon and ds: vs = [v.co for v in f.verts]; pts += [vs[0].lerp(vs[1], (a + 0.5) / 8).lerp(vs[-1].lerp(vs[-2], (a + 0.5) / 8), (b + 0.5) / 8) + n * 0.003 for a in range(8) for b in range(8)]
        if not any(t.ray_cast(p, d)[0] is None for p in pts for d in ds): bo.append(f)
    tong = len(bm.faces); bmesh.ops.delete(bm, geom=bo, context='FACES'); bm.to_mesh(o.data); bm.free(); print('PB', o.name, 'mặt', tong, '->', tong - len(bo))


BO = {'xom1': ('choitra', 'thapcu', 'nhacay', 'nhacayt'), 'xom2': ('nhahagrid', 'tiemweasley')}
TEN = BO[os.environ.get('BO', 'xom1')]
H.main, H.A, H.loc_mat = H.main_, _A, loc_mat
H.GOC = {n: 8.0 * (i + 1) for i, n in enumerate(TEN)}
H.XOAY, H.GIU, H.GOC_MAU = {}, set(), {}
H.NHOM = tuple((n, globals()[n]) for n in TEN)
H.CHE = H.AO = {n: [n] for n in TEN}
H.XEM = {**{n: [n] for n in TEN}, 'cay': ['nhacay', 'nhacayt']}
H.RA = 'nuong-' + os.environ.get('BO', 'xom1')
if H.A[0] == 'xem': H.GOC = {n: 0.0 for n in list(TEN) + list(H.XEM)}
if __name__ == '__main__': H.main()
