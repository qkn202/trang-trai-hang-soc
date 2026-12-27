# Dựng Hang Sóc nhà Weasley bằng Blender, nướng bề mặt rồi xuất cho game.
#   xem thử:  blender -b --factory-startup -P blender/hangsoc.py -- xem anh.png [0..2 | kho | ga] [khoảng cách]
#   xuất:     blender -b --factory-startup -P blender/hangsoc.py -- xuat [cạnh ảnh, mặc định 2048]
import contextlib
import json
import math
import os
import struct
import sys
import bmesh
import bpy
import numpy as np
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree

DAY = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, DAY)
import chatlieu  # noqa: E402
from khoi import Nhom, R, at, ball, beam, grid, lathe, nz  # noqa: E402
import bocu as X  # noqa: E402

A = sys.argv[sys.argv.index('--') + 1:]
pi, sin, cos = math.pi, math.sin, math.cos
GO, GO2, GO3, GO4 = '#a8683a', '#8a5230', '#c08a52', '#6f4327'
NGOI = ['#cc5f33'] * 4 + ['#b54c2c', '#d6763f', '#a33f28', '#dc8a50', '#8f5a45']
DA = ['#c4b191', '#b09b7c', '#d0bf9f', '#a3937c', '#bba684', '#9d8f80']
XANH, DO, VANG = '#3f7d5a', '#8f2f2b', '#e2a637'
pick = lambda c: R.choice(c)
rr = lambda k=1.0: (R.random() - 0.5) * k


def huong(VF, d):
    """Lật mặt nếu lưới đang quay lưng lại hướng d."""
    V, F = VF[0], VF[1]; s = 0
    for f in F: a, b, c = (np.asarray(V[i], float) for i in f[:3]); s += np.dot(np.cross(b - a, c - a), d)
    return (V, F if s > 0 else [f[::-1] for f in F], *VF[2:])


# ---- mái ngói
def lop(k, f, ln, wd, nr, nc, cols=NGOI, day=0.034, lot=True):
    """Lợp ngói lên mặt f(s, v): s dọc dốc từ trên xuống, v ngang mái."""
    def khung(s, v):
        p = f(s, v); t = f(s + 0.02, v) - f(s - 0.02, v); a = f(s, v + 0.02) - f(s, v - 0.02); t /= np.linalg.norm(t); a /= np.linalg.norm(a)
        if np.cross(a, t)[1] < 0: a = -a
        return p, a, t, np.cross(a, t)
    if lot: k.add(huong(grid(lambda u, v: (lambda q: q[0] - q[3] * 0.016)(khung(0.02 + u * (ln - 0.04), (v - 0.5) * (wd - 0.05))), max(3, nr // 2), 4), (0, 1, 0)), 'go', '#5a331d')
    ps, pv = ln / nr, wd / nc; w = pv * 1.03
    for i in range(nr):
        for j in range(nc + (i % 2)):
            v0 = -wd / 2 + (j + (0.5 if i % 2 == 0 else 0)) * pv; half = i % 2 and j in (0, nc); lo = (i + 1) * ps + 0.03 + rr(0.03); tl = ps * (1.5 if i else 1.1)
            v0 += pv * 0.25 * (1 if j == 0 else -1) if half else 0
            q0, _, _, m0 = khung(lo - tl, v0); q1, a, _, m1 = khung(lo, v0); q0 = q0 + m0 * 0.012; q1 = q1 + m1 * (0.058 + R.random() * 0.02)
            t = q1 - q0; t /= np.linalg.norm(t); th = rr(0.1); a, t = a * cos(th) + t * sin(th), t * cos(th) - a * sin(th); a -= t * (a @ t); a /= np.linalg.norm(a); n = np.cross(a, t)
            c, s = cos(rr(0.1)), rr(0.1); a = a * c + n * s; a /= np.linalg.norm(a); n = np.cross(a, t); n /= np.linalg.norm(n)
            ww = w * (0.5 if half else 1) * (0.97 + R.random() * 0.03); vo = R.random() < 0.06; nu, ns, V, F = 4, 2, [], []
            for b in range(ns + 1):
                for c in range(nu + 1):
                    u = c / nu - 0.5; e = 1 - (2 * u) ** 2; y = b / ns * tl + (0.13 * pv * e if b == ns else 0)
                    if vo and b == ns: y -= 0.16 * pv * max(0, u + 0.2) * 2.4 + 0.02 * (c % 2)
                    V.append(q0 + a * (u * ww) + t * y + n * (day * e))
            F += [[b * 5 + c, b * 5 + c + 1, b * 5 + c + 6, b * 5 + c + 5] for b in range(ns) for c in range(nu)]
            rim = [0, 5, 10, 11, 12, 13, 14, 9, 4]; m = len(V); V += [V[r] - n * day for r in rim]; F += [[rim[q], rim[q + 1], m + q + 1, m + q] for q in range(len(rim) - 1)]
            k.add((V, F, [((p - q0) @ a, (p - q0) @ t, (p - q0) @ n) for p in V]), 'ngoi', pick(cols), vary=0.13)


def op_noc(k, f, dai, n, cols=NGOI, r0=0.115):
    """Úp ngói bò dọc nóc; f(v) là điểm trên nóc, dọc trục z."""
    k.add(huong(grid(lambda u, v: (lambda c: (c[0] + sin((u - 0.5) * 2.6) * (r0 + 0.03 + 0.015 * nz((u * 4, v * 14, 1))), c[1] + 0.01 + cos((u - 0.5) * 2.6) * 0.08, c[2]))(f((v - 0.5) * (dai - 0.02))), 6, 14), (0, 1, 0)), 'ho', '#8d5a3c')
    for i in range(n):
        v = -dai / 2 + (i + 0.5) * dai / n; c = f(v); ln = dai / n + 0.06
        G, F = grid(lambda u, w: (sin((u - 0.5) * 2.9) * (r0 + 0.02 * w), cos((u - 0.5) * 2.9) * (r0 + 0.02 * w) * 0.95, (w - 0.5) * ln), 8, 2); m = len(G)
        G += [(x * 0.8, y * 0.8, z) for x, y, z in G[18:27]]; F += [[18 + q, 19 + q, m + q + 1, m + q] for q in range(8)]
        k.add((G, F), 'ngoi', pick(cols), at((c[0], c[1] + 0.045 + R.random() * 0.014, v), (0.05 + rr(0.04), rr(0.08), 0)), flip=True)


def mai_hoi(k, W, D, RH, OV, y0, nr, nc, cols=NGOI, chop=True):
    """Mái hai dốc, nóc chạy dọc z, đầu hồi quay ra trước. Trả về hàm điểm trên mái."""
    ang, DD, L, top = math.atan2(RH, W / 2), D + OV * 2, math.hypot(W / 2, RH) + OV, y0 + RH; o = R.random() * 9
    def roof(sd, s, v): q = max(s, 0) / L; return np.array([sd * cos(ang) * s, top + 0.05 - sin(ang) * s + 0.17 * q ** 3 - 0.1 * cos(pi * min(abs(v) / DD, 0.5)) * (1 - 0.4 * q) + 0.035 * nz((s * 0.8, v * 0.8, sd * 3 + o)), v])
    for sd in (-1, 1): lop(k, lambda s, v, sd=sd: roof(sd, s, v), L, DD, nr, nc, cols)
    op_noc(k, lambda v: roof(1, 0, v), DD, max(4, round(DD / 0.27)), cols)
    if chop: c = roof(1, 0, DD / 2); k.add(lathe([(0.0, -0.05), (0.11, 0), (0.13, 0.05), (0.07, 0.11), (0.09, 0.15), (0.05, 0.25), (0.0, 0.32)], 10), 'ngoi', '#a8452c', at((0, c[1] + 0.1, DD / 2 - 0.02), (0.35, 0, 0)))
    for z, h, col in ((DD / 2 - 0.05, 0.18, GO2), (DD / 2 - 0.012, 0.07, GO3)):
        for sd in (-1, 1):
            V, F = beam(L + 0.04, h, 0.055, 0.012, 10, 0.0, 0.006); P = []
            for x, y, w in V: q = roof(sd, x + L / 2, z); t = roof(sd, x + L / 2 + 0.02, z) - roof(sd, x + L / 2 - 0.02, z); t /= np.linalg.norm(t); n = np.cross((0, 0, sd), t); P.append(q + n * (y - (0.09 if h > 0.1 else 0.03)) + np.array([0, 0, w]))
            k.add((P, F, V), 'go', col, flip=sd < 0)
    return roof


@contextlib.contextmanager
def vung(k, v):
    """Mặt dựng trong khối này thuộc vùng v: người chơi đổi màu được cả vùng."""
    cu, k.v = k.v, v
    try: yield
    finally: k.v = cu


# ---- tường, cửa
def B(k, ln, a, b, p, r=(0, 0, 0), c=GO, n=3, wob=0.02, mat='go', bev=0.016): k.add(beam(ln, a, b, bev, n, wob, 0.012), mat, c, at(p, r))


def tuong(k, w, h, d, col, mat='vua'):
    """Ba mặt tường nhìn thấy: trước, phải, trái."""
    k.add(huong(grid(lambda u, v: ((u - 0.5) * w, v * h, d / 2 + 0.02 * nz((u * 4, v * 3, 2))), 7, 3), (0, 0, 1)), mat, col, vary=0)
    for sd in (-1, 1): k.add(huong(grid(lambda u, v: (sd * w / 2, v * h, (u - 0.5) * d), 4, 3), (sd, 0, 0)), mat, col, vary=0)


def tuong_da(k, T, w, h, bo=lambda x, y: False):
    k.add(huong(grid(lambda u, v: ((u - 0.5) * w, v * h, -0.03), 6, 3), (0, 0, 1)), 'ho', '#a08a68', T, vary=0); y = 0.0
    while y < h - 0.05:
        hh = min(0.17 + R.random() * 0.1, h - y); x = -w / 2 - R.random() * 0.1
        while x < w / 2 - 0.03:
            ww = min(0.22 + R.random() * 0.3, w / 2 + 0.03 - x)
            if ww > 0.08 and not bo(x + ww / 2, y + hh / 2): k.add(beam(ww * 0.97, hh * 0.95, 0.15, 0.045, 2, 0, 0.04), 'da', pick(DA), T @ at((x + ww / 2, y + hh / 2, -0.015 + rr(0.03)), (rr(0.06), rr(0.06), rr(0.05))))
            x += ww
        y += hh


def khung_nha(k, w, h, d, cheo=((-1, 0.7), (1, -0.7)), c1=GO2, c2=GO):
    """Khung gỗ lộ ra ngoài tường."""
    z = d / 2 + 0.03
    for x in (-w / 2 + 0.05, w / 2 - 0.05): B(k, h + 0.04, 0.17, 0.15, (x, h / 2, z), (0, rr(0.05), pi / 2 + rr(0.02)), c1, 4)
    B(k, w + 0.24, 0.17, 0.19, (0, 0.05, z + 0.02), (0, 0, rr(0.015)), c1, 6); B(k, w + 0.14, 0.14, 0.15, (0, h - 0.07, z), (0, 0, rr(0.015)), c2, 6)
    for x, a in cheo: B(k, h * 0.92, 0.1, 0.08, (x * w * 0.4, h / 2, z - 0.01), (0, 0, pi / 2 + a * 0.45), c2)
    for sd in (-1, 1): B(k, d + 0.2, 0.17, 0.17, (sd * (w / 2 + 0.02), 0.05, 0), (0, pi / 2, 0), c1, 4); B(k, h, 0.15, 0.13, (sd * (w / 2 + 0.02), h / 2, -d / 2 + 0.12), (0, pi / 2, pi / 2), c1); B(k, h * 1.1, 0.1, 0.08, (sd * (w / 2 + 0.015), h / 2, -0.1), (0, pi / 2, pi / 2 + 0.5), c2)


def cua_so(k, T, w, h, cols=2, rows=2, kinh='#ffd58a', vien=GO3, bau=True):
    k.add(beam(w, h, 0.05, 0.004, 1), 'den', kinh, T @ at((0, 0, 0.02)), vary=0.06)
    b = lambda ln, a, d, p, r=0.0, c=vien: k.add(beam(ln, a, d, 0.011, 2, 0.008, 0.008), 'go', c, T @ at(p, (0, 0, r)))
    for s in (-1, 1): b(h + 0.1, 0.085, 0.12, (s * (w / 2 + 0.02), 0, 0.04), pi / 2)
    b(w + 0.24, 0.1, 0.15, (0, h / 2 + 0.03, 0.05), rr(0.03)); b(w + 0.26, 0.075, 0.2 if bau else 0.14, (0, -h / 2 - 0.03, 0.07 if bau else 0.05), rr(0.02))
    for i in range(1, cols): b(h, 0.035, 0.05, (-w / 2 + w * i / cols, 0, 0.055), pi / 2, GO)
    for i in range(1, rows): b(w, 0.035, 0.05, (0, -h / 2 + h * i / rows, 0.055), 0, GO)


def chop_cua(k, T, w, h, col):
    n = 3
    for i in range(n): k.add(beam(h, w / n - 0.008, 0.035, 0.008, 2, 0.006, 0.006), 'son', col, T @ at((-w / 2 + (i + 0.5) * w / n, 0, 0), (0, 0, pi / 2)))
    for y in (-0.3, 0.3): k.add(beam(w * 0.94, 0.06, 0.03, 0.006, 1), 'son', col, T @ at((0, y * h, 0.03)))


def ong_khoi(k, T, hw, h, chum=1, col=('#b9593c', '#a84c32', '#c9714c', '#93422e', '#c26846'), dm=0.135):
    """Ống khói gạch; hw nửa cạnh, h cao."""
    y, row, n = 0.0, 0, max(1, round(hw * 2 / 0.27))
    while y < h:
        for q in range(4):
            for i in range(n + 1):
                bw = 2 * hw / n; x = -hw + (i + (0 if row % 2 else 0.5)) * bw; a0, a1 = max(-hw, x - bw / 2), min(hw, x + bw / 2)
                if a1 - a0 > 0.05: k.add(beam(a1 - a0 - 0.012, dm - 0.014, 0.1, 0.013, 1, 0, 0.012), 'gach', pick(col), T @ at((0, y + dm / 2, 0), (0, q * pi / 2, 0)) @ at(((a0 + a1) / 2, 0, hw - 0.045 + R.random() * 0.014), (rr(0.05), rr(0.06), rr(0.04))))
        y += dm; row += 1
    k.add(beam(h, 2 * hw - 0.05, 2 * hw - 0.05, 0), 'ho', '#b9a07c', T @ at((0, h / 2, 0), (0, 0, pi / 2)))
    for yy, w, m, c in ((y + 0.03, hw * 2 + 0.12, 'gach', '#a84c32'), (y + 0.11, hw * 2 + 0.2, 'da', '#a79683')): k.add(beam(w, 0.09, w, 0.02, 2, 0, 0.02), m, c, T @ at((0, yy, 0), (0, rr(0.08), 0)))
    for i in range(chum):
        a = i * 2 * pi / chum + 0.6; rad = hw * 0.55 if chum > 1 else 0; s = 0.9 + R.random() * 0.3
        k.add(lathe([(0.1, 0), (0.11, 0.03), (0.085, 0.07), (0.08, 0.2), (0.105, 0.24), (0.1, 0.28), (0.07, 0.27), (0.06, 0.1)], 11), 'ngoi', pick(['#c8693f', '#b5583a', '#d08050']), T @ at((cos(a) * rad, y + 0.14, sin(a) * rad), (rr(0.12), 0, rr(0.12)), s))


def bang_ten(k, S):
    """Bảng gỗ sáng có chữ (mặt nạ chu.png), khung gỗ bo tròn quanh."""
    k.add(beam(3.6, 1.2, 0.09, 0.02, 6, 0.0, 0.005), 'bang', '#cfa469', S, vary=0.0)
    for y in (-0.6, 0.6): X.van(k, (-1.86, y, 0.02), (1.86, y, 0.02), 0.13, 0.17, '#b4762f', (0, 0, 1), T=S, n=4)
    for x in (-1.83, 1.83): X.van(k, (x, -0.66, 0.02), (x, 0.66, 0.02), 0.15, 0.18, '#b4762f', (0, 0, 1), T=S)


def hien_mai(k, w, z, y, ra, ha, nr, nc, cols=NGOI):
    """Diềm mái ngói chạy ngang mặt trước."""
    ln = math.hypot(ra, ha); o = R.random() * 9
    lop(k, lambda s, v: np.array([v, y - ha * s / ln + 0.05 * (max(0, s) / ln) ** 2 + 0.03 * nz((v * 0.9, o, 0)), z + ra * s / ln]), ln, w, nr, nc, cols)
    B(k, w, 0.09, 0.07, (0, y - ha - 0.01, z + ra - 0.04), (0, 0, 0), GO2, 6)


def ben_mai(k, sd, x, dz, y, ra, ha, z0, nr, nc, cols=NGOI):
    """Mái dốc về một bên (sd = 1 là bên phải)."""
    ln = math.hypot(ra, ha); o = R.random() * 9
    lop(k, lambda s, v: np.array([x + sd * ra * s / ln, y - ha * s / ln + 0.05 * (max(0, s) / ln) ** 2 + 0.035 * nz((v * 0.9, o, 0)), z0 + v]), ln, dz, nr, nc, cols)
    B(k, dz, 0.09, 0.07, (x + sd * (ra - 0.04), y - ha - 0.01, z0), (0, pi / 2, 0), GO2, 5)


def diem(k, w, h, d, w2, d2, lech=0.0, ra=0.22, ha=0.12):
    """Vòng diềm mái quanh đỉnh một tầng, chạy từ chân tường tầng trên ra ngoài mép tường tầng dưới."""
    k.add(beam(w + 0.1, 0.12, d + 0.1, 0.02, 4), 'go', GO2, at((0, h + 0.02, 0)))
    zt = d2 / 2 - 0.12; n = d / 2 + ra - zt; hien_mai(k, w + 0.34, zt, h + 0.34, n, ha + 0.24, 3, max(5, round(w / 0.4)))
    for sd in (-1, 1): xt = w2 / 2 - 0.12 + sd * lech; n = w / 2 + ra - xt; ben_mai(k, sd, sd * xt, d + 0.2, h + 0.34, n, ha + 0.24, 0, 3, 7)


def than():
    k = Nhom('than'); k.T = S0; ho = lambda x, y: (abs(x + 0.27) < 0.5) or (abs(x + 1.33) < 0.33 and 0.42 < y < 1.2) or (abs(x - 1.35) < 0.33 and 0.42 < y < 1.2)
    sach = lambda *a: (lambda n: (X.da_xay(k, *a), k.mat.__setitem__(slice(n, None), ['dasach' if m == 'da' else m for m in k.mat[n:]])))(len(k.mat))
    sach(mt(0, 0, ND), NW * 2, NH, 4, 8, DAX, 0.13, ho); sach(mp(NW, 0, 0), ND * 2, NH, 4, 7, DAX, 0.13)
    for T, w in ((mt(0, 0, ND), NW * 2), (mp(NW, 0, 0), ND * 2)): k.add(huong(grid(lambda u, v: ((u - 0.5) * w, v * NH, -0.03), 4, 2), (0, 0, 1)), 'dasach', '#a59d8c', T, vary=0)
    for x in (-1.33, 1.35): cua_xanh(k, mt(x, 0.82, ND + 0.03), 0.46, 0.56, 2, 3, '#8d8064')
    # mái trệt ngói cam bốn dốc
    ex, ez, ey, tx, tz, ty = NW + 0.3, ND + 0.3, 1.36, 1.0, 0.95, 2.72
    mai4(k, [(-ex, ey, ez), (ex, ey, ez), (ex, ey, -ez), (-ex, ey, -ez)], [(-tx, ty, tz), (tx, ty, tz), (tx, ty, -tz), (-tx, ty, -tz)], 8, 0.32); k.add(huong(grid(lambda u, v: ((u - 0.5) * tx * 2, ty - 0.02, (v - 0.5) * tz * 2), 2, 2), (0, 1, 0)), 'ngoi', '#a34a26')
    with vung(k, 3): pv(k, (-ex, ey - 0.04, ez - 0.04), (ex, ey - 0.04, ez - 0.04), 0.09, 0.08, '#8a5524', n=5); pv(k, (ex - 0.04, ey - 0.04, ez), (ex - 0.04, ey - 0.04, -ez), 0.09, 0.08, '#8a5524', n=5)
    # hiên cửa: hai cột, mái con có đầu hồi
    cx, cz = -0.27, ND + 0.5; k.v = 3
    for s in (-1, 1): pv(k, (cx + s * 0.53, 0, cz - 0.05), (cx + s * 0.53, 1.5, cz - 0.05), 0.15, 0.15, DAM, (0, 0, 1))
    pv(k, (cx - 0.72, 1.5, cz), (cx + 0.72, 1.5, cz), 0.14, 0.15, '#a87030'); k.v = 2
    k.add(([(cx - 0.62, 1.54, cz - 0.03), (cx + 0.62, 1.54, cz - 0.03), (cx, 2.14, cz - 0.03)], [[0, 1, 2]]), 'go', '#dcb873', vary=0); k.v = 3; pv(k, (cx, 1.55, cz), (cx, 2.1, cz), 0.09, 0.05, DAM, (0, 0, 1)); [pv(k, (cx + s * 0.3, 1.55, cz - 0.005), (cx + s * 0.3, 1.84, cz - 0.005), 0.05, 0.04, DAM, (0, 0, 1)) for s in (-1, 1)]; k.v = 0
    mai2(k, (cx, 2.3, cz + 0.12), (cx, 2.3, 0.85), 0.62, 0.7, 0.24, 5, 0.27)
    k.add(huong(grid(lambda u, v: (cx + (u - 0.5) * 0.92, v * 1.45, ND + 0.05), 2, 2), (0, 0, 1)), 'go', '#4a2d18', vary=0); pv(k, (cx - 0.48, 1.4, ND + 0.1), (cx + 0.48, 1.4, ND + 0.1), 0.12, 0.12, DAM)
    for y, w, z in ((0.05, 1.12, cz + 0.32), (0.13, 0.95, cz + 0.08)): k.add(ball((w / 2, 0.085, 0.24), 3, 0.4, 0.05), 'dasach', '#c4bba6', at((cx - 0.05, y, z)))
    # cột chống xiên đỡ tháp
    for x, z, dx, dz in ((XA + 0.22, ZB - 0.15, 0.02, 0.05), (XB - 0.12, ZB - 0.12, 0.22, 0.12), (XB - 0.12, ZA + 0.5, 0.2, 0.0)):
     with vung(k, 3): pv(k, (x + dx, 2.0, z + dz), (x, Y1, z), 0.2, 0.2, DAM, (0, 0, 1))
    # tầng dưới của tháp: ván ngang màu kem
    k.add(beam(XB - XA + 0.1, 0.1, ZB - ZA + 0.1, 0.02, 3), 'go', '#7c4c22', at(((XA + XB) / 2, Y1 - 0.02, (ZA + ZB) / 2))); w, d, h = XB - XA, ZB - ZA, Y2 - Y1
    op_ngang(k, mt((XA + XB) / 2, Y1, ZB), w, h, 8, KEM); op_ngang(k, mp(XB, Y1, (ZA + ZB) / 2), d, h, 8, KEM); khung_goc(k, XA, XB, ZA, ZB, Y1, Y2)
    T = mt(-0.2, Y1 + 0.68, ZB + 0.12); k.add(beam(0.72, 0.98, 0.24, 0.02, 1), 'vua', '#b9b6a4', T @ at((0, 0, -0.03))); cua_xanh(k, T @ at((0, -0.02, 0.09)), 0.5, 0.7, 2, 2, '#c4c0ac', 0.06, 0.09); ton_mai(k, T @ at((0, 0.5, -0.1)), 0.92, 0.5, 0.3)
    cua_xanh(k, mp(XB + 0.03, Y1 + 0.66, 0.45), 0.42, 0.6, 2, 3)
    # khối phụ phía sau bên phải: hai tầng ván, chân đá, mái riêng, cửa mái tôn
    ax, z0, z1, y0, y1, ym = 1.02, -2.15, ZA - 0.05, 2.12, 4.6, 3.42; T = mp(ax, 0, (z0 + z1) / 2); w = z1 - z0
    k.add(huong(grid(lambda u, v: ((u - 0.5) * w, 1.9 + v * 0.4, 0.0), 3, 1), (0, 0, 1)), 'dasach', '#a59d8c', T); op_ngang(k, T @ at((0, y0 + 0.05, 0)), w, ym - y0, 7, ['#cfb385', '#c5a97a', '#d6bb8f']); op_ngang(k, T @ at((0, ym, 0)), w, y1 - ym, 6, ['#d6b880', '#ccae76', '#dcc08c'])
    with vung(k, 3): [pv(k, (ax + 0.03, y, z1), (ax + 0.03, y, z0 - 0.1), 0.16, 0.14, '#a06a2c') for y in (y0, ym)]; pv(k, (ax, y0, z0), (ax, y1, z0), 0.14, 0.14, DAM, (0, 0, 1))
    cua_xanh(k, T @ at((-0.35, 2.86, 0.03)), 0.4, 0.5); cua_xanh(k, T @ at((-0.35, 4.08, 0.03)), 0.4, 0.52); k.add(X.ong([(ax + 0.12, 2.2, z1 - 0.18), (ax + 0.12, 3.3, z1 - 0.18), (ax + 0.02, 3.42, z1 - 0.18)], 0.07, 10), 'sat', '#8d95a0'); k.add(lathe([(0.1, 0), (0.12, 0.05), (0.08, 0.12)], 10), 'sat', '#8d95a0', at((ax + 0.12, 2.12, z1 - 0.18)))
    X.lop_mat(k, lambda u, s: np.array([0.35 + 1.0 * s, 5.35 - 0.92 * s + 0.05 * s ** 3, z1 + 0.05 + (z0 - 0.3 - z1) * u]), 5, 0.3, X.NGOI_CAM, 0.055, gd=(0.9, 1, 0), chong=0.35); X.lop_mat(k, lambda u, s: np.array([-1.0 * s + 0.35, 5.35 - 0.92 * s, z1 + 0.05 + (z0 - 0.3 - z1) * u]), 5, 0.3, X.NGOI_CAM, 0.055, gd=(-0.9, 1, 0), chong=0.35); noc(k, [(0.35, 5.42, z1 + 0.05), (0.35, 5.4, (z0 + z1) / 2), (0.35, 5.45, z0 - 0.35)])
    T = mp(0.98, 4.98, -1.25); k.add(beam(0.62, 0.72, 0.5, 0.02, 1), 'vua', '#a8a698', T @ at((0, 0.05, -0.28))); cua_xanh(k, T @ at((0, 0.06, -0.02)), 0.36, 0.46, 2, 2, '#8f8d80', 0.05, 0.07); ton_mai(k, T @ at((0, 0.43, -0.3)), 0.78, 0.5, 0.14)
    # ống khói thấp trên mái trệt, ống tôn cong bên hông trái
    ong_gach(k, (1.62, 1.75, 0.38), 0.42, 0.95, 0.14, [(0.02, 0, 0.1, 0.3, '#5d6168', 'sat')]); ong_gach(k, (-1.85, 1.6, 1.25), 0.42, 0.95, 0.13, [(0, 0, 0.095, 0.42, '#7d7c74', 'sat')])
    # bảng tên trên mái bên phải, thùng ván bên trái, cọc cú đậu trước sân
    bang_ten(k, at((2.4, 1.98, 0.02), (0, pi / 2, 0.0), 0.62) @ at((0, 0, 0), (-0.16, 0, 0.0))); [pv(k, (2.0, 1.6, z), (2.36, 1.95, z), 0.07, 0.07, DAM, (0, 0, 1)) for z in (-0.8, 0.85)]
    thung(k, (-2.95, 0, 1.6), 0.95, 1.05, 0.5); [X.van(k, (-3.3, 0.42 + (i > 3) * 0.12, 1.2 + (i % 4) * 0.25), (-2.6, 0.42 + (i > 3) * 0.12, 1.2 + (i % 4) * 0.25), 0.2, 0.13, pick(X.VAN)) for i in range(7)]
    k.T = np.eye(4)
    if os.environ.get('SOI'): return k
    X.tru(k, (-3.83, -0.05, 2.59), 0.13, 1.25, DAM, vat=0.1); pv(k, (-4.2, 1.2, 2.59), (-3.46, 1.2, 2.59), 0.1, 0.1, X.CT); [pv(k, (-3.83 + s * 0.26, 1.17, 2.59), (-3.83 + s * 0.04, 0.86, 2.59), 0.06, 0.06, X.CT, (0, 0, 1)) for s in (-1, 1)]; k.add(beam(0.3, 0.2, 0.05, 0.01, 1), 'bao', '#f2e6c8', at((-3.83, 0.66, 2.68), (0, 0, 0.06))); k.add(lathe([(0.0, 0.02), (0.035, 0.015), (0.04, 0.0)], 10), 'men', '#b03028', at((-3.83, 0.66, 2.71), (pi / 2, 0, 0)))
    return k


def mai():
    k = Nhom('mai'); k.T = S0; o = 0.27; y = Y3 - 0.06
    mai4(k, [(XA - o, y, ZB + o), (XB + o, y, ZB + o), (XB + o, y, ZA - o), (XA - o, y, ZA - o)], [(-0.75, 7.0, 0.62), (0.28, 7.0, 0.62), (0.28, 7.0, 0.36), (-0.75, 7.0, 0.36)], 7, 0.3, NGOI_NAU)
    for a, b in (((XA - o, y - 0.03, ZB + o - 0.03), (XB + o, y - 0.03, ZB + o - 0.03)), ((XB + o - 0.03, y - 0.03, ZB + o), (XB + o - 0.03, y - 0.03, ZA - o))):
     with vung(k, 3): pv(k, a, b, 0.09, 0.08, '#8a5524', n=4)
    noc(k, [(-0.85, 7.05, 0.49), (0.3, 7.05, 0.49)])
    # cửa mái lớn phía trước
    x, z = -0.1, ZB + 0.02; k.v = 2; k.add(beam(0.8, 1.0, 0.9, 0.01, 2), 'go', '#e0c078', at((x, 6.05, z - 0.45)), vary=0); k.add(([(x - 0.5, 6.5, z), (x + 0.5, 6.5, z), (x, 7.02, z)], [[0, 1, 2]]), 'go', '#ecd08e', vary=0); op_doc(k, mt(x, 5.62, z), 0.78, 0.92, 6, VANGK); k.v = 3; pv(k, (x, 6.56, z + 0.02), (x, 6.98, z + 0.02), 0.05, 0.03, DAM, (0, 0, 1))
    for s in (-1, 1): pv(k, (x + s * 0.4, 5.6, z), (x + s * 0.4, 6.56, z), 0.09, 0.09, '#c9984e', (0, 0, 1))
    pv(k, (x - 0.46, 6.52, z + 0.02), (x + 0.46, 6.52, z + 0.02), 0.07, 0.07, DAM); k.v = 0; cua_xanh(k, mt(x, 6.1, z + 0.03), 0.4, 0.52, 2, 3); mai2(k, (x, 7.2, z + 0.16), (x, 7.2, 0.4), 0.5, 0.62, 0.2, 5, 0.25)
    # đầu hồi nhỏ phía trái
    mai2(k, (-1.42, 6.75, 0.5), (-0.5, 6.95, 0.5), 0.45, 0.55, 0.16, 4, 0.25, ben=(1, 1)); k.v = 2; k.add(huong(([(-1.3, 6.1, 0.1), (-1.3, 6.1, 0.9), (-1.3, 6.66, 0.5)], [[0, 1, 2]]), (-1, 0, 0)), 'go', '#e0c078', vary=0); k.v = 0
    # cụm ống khói chính bốn chụp đất nung và ống khói sau
    n = '#b8603c'; ong_gach(k, (0.12, 5.9, -0.22), 0.72, 1.62, 0.2, [(sx * 0.18, sz * 0.18, 0.125, 0.42 + (sx > 0) * 0.05, pick([n, '#ad5535', '#c26a45']), 'gach') for sx in (-1, 1) for sz in (-1, 1)]); ong_gach(k, (0.62, 4.9, -1.05), 0.46, 2.0, 0.17, [(0, 0, 0.13, 0.55, '#b98a6c', 'men')])
    k.T = np.eye(4); return k


def tang():
    """Tầng trên của tháp, bác Arthur dựng thêm bằng phép: ván đứng vàng kem."""
    k = Nhom('tang'); k.T = S0; w, d, h = XB - XA, ZB - ZA, Y3 - Y2
    op_doc(k, mt((XA + XB) / 2, Y2, ZB), w, h, 11, VANGK); op_doc(k, mp(XB, Y2, (ZA + ZB) / 2), d, h, 9, VANGK); khung_goc(k, XA, XB, ZA, ZB, Y2, Y3)
    for x in (-0.62, 0.55): pv(k, (x, Y2, ZB + 0.03), (x, Y3, ZB + 0.03), 0.045, 0.04, '#b98a45', (0, 0, 1))
    cua_xanh(k, mt(-0.16, Y2 + 0.72, ZB + 0.03), 0.46, 0.66); T = mp(XB + 0.03, Y2 + 0.72, 0.45); k.add(beam(0.72, 0.92, 0.16, 0.02, 1), 'vua', '#b9b6a4', T); cua_xanh(k, T @ at((0, 0, 0.08)), 0.48, 0.68, 2, 3, '#a9a798', 0.07, 0.08)
    k.add(X.ong([(XA, Y2 + 0.55, 1.3), (XA - 0.24, Y2 + 0.58, 1.3), (XA - 0.36, Y2 + 0.72, 1.3), (XA - 0.42, Y2 + 1.02, 1.3)], [0.08, 0.085, 0.085, 0.08], 10), 'sat', '#7d7c74'); k.add(lathe([(0.08, 0), (0.12, 0.03), (0.12, 0.09), (0.09, 0.1), (0.0, 0.05)], 12), 'sat', '#8d8c84', at((XA - 0.43, Y2 + 1.0, 1.3), (0, 0, 0.1)))
    k.T = np.eye(4); return k


def dong():
    """Nhà bỏ trống: cửa đóng, ván chặn."""
    k = Nhom('dong'); k.T = S0; z = ND + 0.12; go_ = ['#a58662', '#947454', '#b0906a']
    for i in range(4): pv(k, (-0.6 + i * 0.22, 0.12, z), (-0.6 + i * 0.22, 1.36, z), 0.21, 0.05, '#8a6a4c', (0, 0, 1))
    for x, y, a, w, zz in ((-0.27, 0.98, 0.3, 1.15, z + 0.06), (-0.27, 0.55, -0.24, 1.15, z + 0.08), (-1.33, 0.9, 0.2, 0.85, ND + 0.12), (-1.33, 0.68, -0.15, 0.85, ND + 0.14), (1.35, 0.92, -0.25, 0.85, ND + 0.12), (1.35, 0.68, 0.1, 0.85, ND + 0.14), (-0.2, Y1 + 0.8, 0.25, 0.95, ZB + 0.34), (-0.2, Y1 + 0.5, -0.2, 0.95, ZB + 0.36)): k.add(beam(w, 0.16, 0.045, 0.012, 4, 0.03, 0.015), 'go', pick(go_), at((x, y, zz), (0, 0, a)))
    k.add(beam(0.7, 0.14, 0.04, 0.012, 3, 0.03, 0.015), 'go', pick(go_), mp(XB + 0.16, Y1 + 0.66, 0.45) @ at((0, 0, 0), (0, 0, 0.3)))
    for i in range(6): k.add(beam(0.5 + R.random() * 0.5, 0.13, 0.035, 0.008, 3, 0.03, 0.015), 'go', '#9a7a58', at((0.5 + R.random() * 0.9, 0.05 + i * 0.022, 2.6 + R.random() * 0.3), (pi / 2, 0, R.random() * 3)))
    k.T = np.eye(4); return k


def ao_len(k, T, col, chu, s=1.0):
    """Áo len bác Molly đan, có chữ cái, phơi trên dây."""
    T = T @ at((0, 0, 0), (0, 0, 0), s)
    V, F = grid(lambda u, v: ((u - 0.5) * (0.42 + 0.03 * v), -v * 0.5, 0.045 * sin(u * pi) + 0.012 * sin(u * 14 + v * 5)), 6, 5); k.add(huong((V, F), (0, 0, 1)), 'bao', col, T, vary=0.05)
    for sd in (-1, 1): k.add(beam(0.4, 0.13, 0.06, 0.025, 2, 0.02), 'bao', col, T @ at((sd * 0.29, -0.2, 0.01), (0, 0, sd * -1.15 if sd > 0 else 1.15)), vary=0.05)
    k.add(beam(0.42, 0.05, 0.075, 0.014, 2), 'bao', VANG, T @ at((0, -0.49, 0.02)), vary=0.05); k.add(beam(0.17, 0.05, 0.06, 0.014, 1), 'bao', VANG, T @ at((0, -0.01, 0.03)), vary=0.05)
    for x, y, w, a in {'H': [(-0.07, 0, 0.22, 1), (0.07, 0, 0.22, 1), (0, 0, 0.13, 0)], 'F': [(-0.06, 0, 0.22, 1), (0.01, 0.09, 0.15, 0), (0, 0, 0.12, 0)], 'G': [(-0.07, 0, 0.2, 1), (0, 0.09, 0.14, 0), (0, -0.09, 0.14, 0), (0.07, -0.05, 0.1, 1), (0.04, -0.01, 0.07, 0)], 'R': [(-0.06, 0, 0.22, 1), (0.01, 0.09, 0.13, 0), (0.01, 0, 0.13, 0), (0.07, 0.045, 0.1, 1), (0.05, -0.06, 0.13, -0.6)]}[chu]:
        k.add(beam(w, 0.038, 0.02, 0.006, 1), 'bao', VANG, T @ at((x, -0.25 + y, 0.06), (0, 0, pi / 2 if a == 1 else a)), vary=0.02)


def choi(k, T, s=1.0):
    k.add(lathe([(0.022, -0.75), (0.026, 0.0), (0.02, 0.75)], 7, lambda a, i: 0.0), 'go', '#8a4f2a', T @ at((0, 0, 0), (0, 0, 0), s), grain=1)
    k.add(lathe([(0.025, -0.72), (0.075, -0.82), (0.1, -1.0), (0.075, -1.25), (0.03, -1.36)], 12, lambda a, i: 0.012 * (1 if int(a * 1.92) % 2 else -1)), 'go', '#d2a04c', T @ at((0, 0, 0), (0, 0, 0), s), grain=1)
    for y in (-0.76, -0.86): k.add(lathe([(0.05 + (y < -0.8) * 0.04, y - 0.015), (0.06 + (y < -0.8) * 0.04, y), (0.05 + (y < -0.8) * 0.04, y + 0.015)], 10), 'sat', '#444444', T @ at((0, 0, 0), (0, 0, 0), s))


def ung(k, p, col, a, s=1.0):
    """Ủng cao su cổ cao, đế dày, mũi tròn."""
    T = at(p, (0, a, 0), s); k.add(X.ong([(0, 0.07, 0), (0, 0.16, -0.005), (0, 0.27, 0), (0, 0.33, 0)], [0.066, 0.06, 0.07, 0.077], 14), 'men', col, T, vary=0.03); k.add(X.vanh([(0.07, 0.31), (0.088, 0.315), (0.088, 0.35), (0.066, 0.35)], 16), 'men', col, T, vary=0.0); k.add(lathe([(0.066, 0.335), (0.0, 0.335)], 12), 'ho', '#2a1c14', T, vary=0); k.add(ball((0.07, 0.062, 0.135), 3, 0.85), 'men', col, T @ at((0, 0.062, 0.075)), vary=0.03); k.add(ball((0.078, 0.022, 0.145), 2, 0.6), 'men', col, T @ at((0, 0.018, 0.07)), vary=0.0)


def o_banh(k, p, s=1.0, dai=1.45, ry=0.0): k.add(ball((0.1 * dai * s, 0.075 * s, 0.085 * s), 2, 0.92, 0.06), 'banh', '#d98a3d', at(p, (0, ry, rr(0.08))))


def ro(k, p, r=0.17, h=0.14):
    k.add(lathe([(r * 0.8, 0), (r * 0.95, h * 0.5), (r * 1.05, h), (r * 0.95, h * 1.02), (r * 0.8, h * 0.55)], 18, lambda a, i: 0.007 * (1 if (int(round(a / (2 * pi) * 18)) + i) % 2 else -1)), 'go', '#c79a5b', at(p))


def mo():
    """Có người ở: cửa xanh, đèn, hai cụm ủng, heo ngủ trong máng, chổi bay, dây phơi áo len."""
    k = Nhom('mo'); k.T = S0; z = ND + 0.1; k.v = 4
    for i in range(4): pv(k, (-0.57 + i * 0.2, 0.14, z), (-0.57 + i * 0.2, 1.34, z), 0.2, 0.05, pick(['#4a8f2f', '#438529', '#529a36']), (0, 0, 1), 'son')
    for y in (0.36, 1.18): pv(k, (-0.66, y, z + 0.035), (0.12, y, z + 0.035), 0.07, 0.025, '#3a7524', (0, 0, 1), 'son')
    k.v = 0
    cua_xanh(k, at((-0.27, 0.98, z + 0.035)), 0.2, 0.2, 2, 2, '#c9b88c', 0.03, 0.04, False); k.add(ball((0.035, 0.035, 0.035), 2), 'den', '#d99a34', at((0.03, 0.68, z + 0.06)))
    X.den_long(k, at((0.4, 1.02, ND + 0.62)), 0.85)
    for x, zz, c, a in ((-1.62, ND + 0.42, '#d98a1c', 0.5), (-1.36, ND + 0.5, '#d2601c', 0.4), (0.78, ND + 0.62, '#7a3fa8', -0.35), (1.06, ND + 0.6, '#3f7fc0', -0.4), (1.36, ND + 0.56, '#4a9a2c', -0.45)): ung(k, (x, 0.0, zz), c, a, 1.5)
    # máng heo bên phải nhà
    thung(k, (3.0, 0.12, 0.45), 1.1, 1.5, 0.5); [X.van(k, (3.0 + a * 0.5, 0, 0.45 + b * 0.7), (3.0 + a * 0.5, 0.16, 0.45 + b * 0.7), 0.11, 0.11, X.CT, (1, 0, 0)) for a in (-1, 1) for b in (-1, 1)]; k.add(ball((0.38, 0.13, 0.26), 2, 0.7, 0.04), 'bao', '#e6e2da', at((2.82, 0.62, 0.0), (0, 0.5, 0.2))); heo(k, at((2.95, 0.38, 0.5), (0, -1.15, 0.05)), 1.12)
    choi(k, at((2.42, 0.98, 1.6), (0.0, 0, 0.2)), 0.82); k.T = np.eye(4)
    if os.environ.get('SOI'): return k  # lúc so với tranh cũ thì bỏ phần tranh không có
    # dây phơi áo len bên phải sân
    x0, x1, y0, zz = 3.35, 5.8, 1.5, 1.75; [X.tru(k, (x, -0.05, zz), 0.11, 1.65, DAM, vat=0.1) for x in (x0, x1)]
    V, F = beam(x1 - x0, 0.02, 0.02, 0, 10); k.add(([(x + (x0 + x1) / 2, y + y0 - 0.14 * (1 - (2 * x / (x1 - x0)) ** 2), z + zz) for x, y, z in V], F), 'rom', '#d9c08a')
    for x, c, ch in ((x0 + 0.4, '#a83a30', 'R'), (x0 + 0.95, '#2f6fa8', 'F'), (x0 + 1.5, '#2f6fa8', 'G'), (x0 + 2.05, '#3f8a4a', 'H')): ao_len(k, at((x, y0 - 0.14 * (1 - ((x - (x0 + x1) / 2) / 1.225) ** 2) + 0.02, zz), (-0.1, rr(0.2), rr(0.08))), c, ch, 1.0)
    return k


def hien():
    """Bàn tiệc ngoài vườn và chậu hoa."""
    k = Nhom('hien'); dai = 2.5; T = at((3.25, 0, 3.35), (0, 0.1, 0))
    k.add(beam(dai, 0.07, 0.86, 0.015, 5, 0.01), 'go', GO3, T @ at((0, 0.62, 0)))
    for x in (-1.0, 1.0):
        for z in (-0.3, 0.3): k.add(beam(0.6, 0.09, 0.09, 0.012, 2), 'go', GO2, T @ at((x, 0.3, z), (0, 0, pi / 2 + rr(0.08))))
    def khan(u, v): a, b = (u - 0.5) * (dai + 0.12), (v - 0.5) * 1.5; q = max(0, abs(b) - 0.45); return (a, 0.668 - q * 1.02 + 0.004 * nz((a * 3, b * 3, 0)), math.copysign(min(abs(b), 0.45) + 0.02 * (q > 0) + 0.03 * sin(a * 9) * q * 3, b))
    k.add(huong(grid(khan, 30, 12, lambda u, v: ((u - 0.5) * (dai + 0.12), 0, (v - 0.5) * 1.5)), (0, 1, 0)), 'caro', '#ffffff', T, vary=0)
    p = lambda x, z, y=0.675: tuple((T @ np.array([x, y, z, 1]))[:3])
    for x, z in ((-0.85, 0.1), (0.6, -0.1)): ro(k, p(x, z), 0.17, 0.1); [o_banh(k, p(x + cos(a * 1.6) * 0.07, z + sin(a * 1.6) * 0.07, 0.8 + (a == 3) * 0.04), 0.75, 1.3, a) for a in range(4)]
    for x, z in ((-0.35, -0.12), (0.15, 0.14)): k.add(lathe([(0.13, 0), (0.18, 0.05), (0.185, 0.065), (0.12, 0.11), (0.0, 0.13)], 16, lambda a, i: 0.006 * sin(a * 8)), 'banh', '#d98a3d', at(p(x, z)))
    k.add(ball((0.17, 0.13, 0.17), 3, 1.0, 0.0), 'men', '#e07a26', at(p(1.02, 0.12, 0.78))); k.add(lathe([(0.025, 0), (0.018, 0.1), (0.0, 0.11)], 6), 'go', '#5f7a3a', at(p(1.02, 0.12, 0.9)))
    for x, z in ((-0.6, 0.3), (-0.1, -0.32), (0.4, 0.3), (0.95, -0.28)): k.add(lathe([(0.045, 0), (0.05, 0.12), (0.056, 0.13), (0.044, 0.13), (0.04, 0.05)], 11), 'men', VANG, at(p(x, z)))
    for z in (-0.8, 0.8):
        k.add(beam(2.2, 0.06, 0.26, 0.014, 4, 0.012), 'go', GO, T @ at((0, 0.36, z)))
        for x in (-0.85, 0.85): k.add(beam(0.34, 0.08, 0.2, 0.012, 1), 'go', GO2, T @ at((x, 0.17, z), (0, 0, pi / 2)))
    for x, z in ((-2.1, 1.9), (1.75, 2.35)): k.add(lathe([(0.2, 0), (0.23, 0.05), (0.27, 0.3), (0.3, 0.33), (0.31, 0.39), (0.28, 0.4), (0.25, 0.34), (0.02, 0.34)], 16), 'ngoi', '#c06a40', at((x, 0, z)))
    return k


# ---- nhà kho bác Arthur, xe Ford Anglia, chuồng gà: dựng cách xa nhà chính, lúc xuất trả về gốc
GOC = {'kho': 14.0, 'xe': 21.0, 'ga': 28.0}


def loft(S, n=14):
    """Nối các tiết diện bo tròn dọc trục x: (x, y dưới, y trên, nửa rộng, độ vuông)."""
    V = []
    for x, y0, y1, w, p in S:
        for i in range(n): a = i / n * 2 * pi; c, s = cos(a), sin(a); V.append((x, (y0 + y1) / 2 + math.copysign(abs(s) ** p, s) * (y1 - y0) / 2, math.copysign(abs(c) ** p, c) * w))
    F = [[i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j] for i in range(len(S) - 1) for j in range(n)]; F += [list(range(n))[::-1], [(len(S) - 1) * n + j for j in range(n)]]
    s = sum(np.dot(V[f[0]], np.cross(V[f[i]], V[f[i + 1]])) for f in F for i in range(1, len(f) - 1))
    return V, F if s > 0 else [f[::-1] for f in F]


def kho():
    """Xưởng của bác Arthur theo tranh cũ: mái tôn vá nhiều màu, chái bên phải, bánh răng, gà trống gió."""
    k = Nhom('kho'); k.T = at((GOC['kho'] - 0.1, 0, -0.05), (0, -0.45, 0), 0.97); w, d, h, H_ = 1.08, 1.4, 1.16, 1.95; go_ = ['#9a6433', '#8c5829', '#a66e3a', '#81502a']; den_ = '#2a1c14'
    k.add(huong(grid(lambda u, v: ((u - 0.5) * 2 * w, 0.015, (v - 0.5) * 2 * d), 2, 2), (0, 1, 0)), 'go', '#4a3524', vary=0); k.add(huong(grid(lambda u, v: ((u - 0.5) * 2 * w, v * min(1.6, H_ - (H_ - h) * abs(u - 0.5) * 2 - 0.08), -d + 0.5), 12, 2), (0, 0, 1)), 'go', den_, vary=0); [k.add(huong(grid(lambda u, v: (s * (w - 0.04), v * h, (u - 0.5) * 2 * d), 2, 2), (-s, 0, 0)), 'go', '#3a261a', vary=0) for s in (-1, 1)]
    thung(k, (-0.5, 0, 0.35), 0.62, 0.5, 0.55, '#7a4c28')
    # khung trước, đầu hồi ván đứng, cửa cuốn kéo lên
    k.v = 3
    for x in (-w, w): pv(k, (x, 0, d), (x, h + 0.1, d), 0.2, 0.2, DAM, (0, 0, 1))
    pv(k, (w, 0, -d), (w, h, -d), 0.18, 0.18, DAM, (0, 0, 1)); pv(k, (-w - 0.1, h, d + 0.02), (w + 0.1, h, d + 0.02), 0.16, 0.18, '#a87030'); k.v = 2
    for i in range(8): x = -w + (i + 0.5) * w / 4; t = H_ - 0.12 - abs(x) / w * (H_ - h - 0.04); k.add(beam(t - h, w / 4 - 0.01, 0.05, 0.008, 2), 'go', pick(['#b5803f', '#a97436', '#bf8b49']), at((x, (t + h) / 2, d), (0, 0, pi / 2)))
    k.v = 0; k.add(beam(0.34, 0.3, 0.02, 0.004, 1), 'go', '#1f140d', at((0.02, 1.52, d + 0.03)), vary=0); [pv(k, a, b, 0.06, 0.05, DAM, (0, 0, 1)) for a, b in (((-0.17, 1.36, d + 0.05), (0.21, 1.36, d + 0.05)), ((-0.17, 1.68, d + 0.05), (0.21, 1.68, d + 0.05)), ((-0.16, 1.36, d + 0.05), (-0.16, 1.68, d + 0.05)), ((0.2, 1.36, d + 0.05), (0.2, 1.68, d + 0.05)))]
    for i in range(3): k.add(beam(2 * w - 0.2, 0.075, 0.05, 0.015, 3, 0.01), 'go', '#b9ab90', at((0, h - 0.12 - i * 0.07, d - 0.06 - i * 0.03), (0.3, 0, 0)))
    # vách phải: ván ngang, treo bánh răng
    op_ngang(k, mp(w, 0, 0.75), 1.3, h, 8, go_); rang(k, mp(w + 0.05, 0.98, 0.92), 0.17, 0.05, 11, '#7d7f86'); rang(k, mp(w + 0.05, 0.72, 0.68), 0.2, 0.05, 12, '#b0692c'); rang(k, mp(w + 0.05, 0.66, 1.05), 0.14, 0.05, 9, '#b5722f')
    k.add(beam(0.42, 0.3, 0.1, 0.02, 2), 'son', '#8f3a34', mp(w + 0.12, 0.32, 0.98)); k.add(X.ong([(cos(a) * 0.14, 0.3 + sin(a) * 0.14, 0) for a in np.linspace(-0.4, 3.6, 10)], 0.05, 8), 'son', '#4f7f92', mp(w + 0.14, 0, 0.55))
    # mái: khung ván nâu, tôn vá
    ra, hz = 0.26, d + 0.14; doc = (H_ - h) / w
    phai = lambda u, s: np.array([(w + ra) * s, H_ - doc * (w + ra) * s, hz - 2 * hz * u]); trai = lambda u, s: np.array([-(w + ra) * s, H_ - doc * (w + ra) * s, hz - 2 * hz * u])
    for f, g in ((phai, (doc, 1, 0)), (trai, (-doc, 1, 0))):
        k.v = 2
        for i in range(6): u0 = i / 6; k.add(huong(grid(lambda u, v: f(u0 + u / 6 * 0.96, v) + np.array([0, 0.012 * (i % 2), 0]), 2, 4), g), 'go', pick(['#7a4a30', '#8a5636', '#6d4029']), vary=0.05)
        k.v = 3
        for z in (0, 1): a, b = f(z, 0), f(z, 1.02); X.van(k, a + [0, -0.03, 0], b + [0, -0.03, 0], 0.08, 0.14, '#a06a2e', (0, 0, 1 - 2 * z), n=3)
        k.v = 0
    for u0, u1, s0, s1, c in ((0.0, 0.23, 0.02, 0.48, '#66759c'), (0.02, 0.25, 0.46, 1.04, '#61808c'), (0.29, 0.56, -0.02, 0.52, '#64906a'), (0.6, 0.86, -0.02, 0.6, '#87706a'), (0.6, 0.9, 0.56, 0.76, '#4d7890'), (0.36, 0.6, 0.62, 1.0, '#6fa08c')):
     with vung(k, 1): tam_ton(k, phai, u0, u1, s0, s1, c, 4, gd=(doc, 1, 0), nang=0.03 + 0.02 * (s0 < 0.1))
    for u0, u1, s0, s1, c in ((0, 0.4, 0, 1.03, '#6f9c98'), (0.38, 0.75, 0.0, 0.6, '#5f8a94'), (0.4, 1.0, 0.5, 1.03, '#7aa39c')):
     with vung(k, 1): tam_ton(k, trai, u0, u1, s0, s1, c, 5, gd=(-doc, 1, 0))
    with vung(k, 3): noc(k, [(0, H_ + 0.05, hz + 0.08), (0, H_ + 0.04, 0), (0, H_ + 0.05, -hz - 0.06)], 0.2, 0.13, '#b4762f')
    # chái bên phải
    xa, za, zb = w + 0.72, 0.1, -1.18; ml = lambda u, s: np.array([w * 0.85 + (xa + 0.12 - w * 0.85) * s, 1.44 - 0.56 * s, za + 0.12 + (zb - 0.1 - za - 0.12) * u]); k.v = 2; [k.add(huong(grid(lambda u, v: ml((i + u * 0.96) / 4, v), 2, 3), (0.4, 1, 0)), 'go', pick(['#96602f', '#8a5428', '#a26a36'])) for i in range(4)]; k.v = 0
    with vung(k, 1): tam_ton(k, ml, 0.0, 0.42, 0.05, 1.04, '#5b8c94', 4, gd=(0.5, 1, 0))
    rang(k, at((1.42, 1.19, -0.18), (0, 0.4, 0)) @ at((0, 0, 0), (-pi / 2, 0, 0)) @ at((0, 0, 0), (0, 0.5, 0)), 0.23, 0.07, 9, '#b9772c')
    k.v = 3
    for x, z in ((xa, za), (xa, zb), (w + 0.04, za)): pv(k, (x, 0, z), (x, 0.86 if x == xa else 1.15, z), 0.15, 0.15, DAM, (0, 0, 1))
    pv(k, (w, 1.16, za), (xa + 0.06, 0.88, za), 0.12, 0.12, '#a06a2e', (0, 0, 1)); k.v = 0; k.add(huong(grid(lambda u, v: (w + u * (xa - w), v * (1.1 - 0.25 * u), za - 0.06), 2, 2), (0, 0, 1)), 'go', den_, vary=0)
    tam_ton(k, lambda u, s: np.array([xa - 0.02, 0.86 * (1 - s), za - 0.05 + (zb - za) * u]), 0, 1, 0, 1, '#4f7480', 7, 0.018, 0.01, (1, 0, 0)); T = mp(xa + 0.03, 0.55, (za + zb) / 2 + 0.1); k.add(beam(0.4, 0.34, 0.02, 0.004, 1), 'go', '#20160f', T, vary=0); [X.van(k, a, b, 0.065, 0.05, DAM, (0, 0, 1), T=T) for a, b in (((-0.24, -0.19, 0.03), (0.24, -0.19, 0.03)), ((-0.24, 0.19, 0.03), (0.24, 0.19, 0.03)), ((-0.22, -0.2, 0.03), (-0.22, 0.2, 0.03)), ((0.22, -0.2, 0.03), (0.22, 0.2, 0.03)))]
    M = at((w + 0.16, 0, za + 0.03), (0, 0.45, 0)); V, F = grid(lambda u, v: (u * 0.44, v * 0.95, 0.016 * sin(u * 26)), 24, 3); k.add(huong((V, F), (0, 0, 1)), 'ton', '#7d8f86', M)
    rang(k, mp(xa + 0.09, 0.3, -0.22) @ at((0, 0, 0), (-0.12, 0, 0.1)), 0.31, 0.11, 13, '#6f6d6a', 0.2); rang(k, mp(xa + 0.06, 0.29, -0.86) @ at((0, 0, 0), (-0.12, 0, 0.0)), 0.3, 0.11, 13, '#6a625a', 0.36)
    for i in range(4): k.add(lathe([(0.12, 0), (0.21, 0.02), (0.235, 0.065), (0.21, 0.11), (0.12, 0.13), (0.11, 0.07)], 18), 'sat', '#4d5157', at((1.42 + rr(0.04), 0.0 + i * 0.125, -1.5 + rr(0.03))))
    ga_gio(k, (1.0, 1.32, -1.22), 0.98)
    # ống khói tôn, thùng gỗ, xô, xẻng, bánh răng rơi
    k.add(X.ong([(-0.75, 1.4, -0.4), (-0.75, 1.75, -0.4), (-0.88, 1.86, -0.4), (-0.88, 2.1, -0.4)], 0.075, 10), 'sat', '#8b979a'); k.add(lathe([(0.13, 0), (0.135, 0.02), (0.0, 0.2)], 12), 'sat', '#8b979a', at((-0.88, 2.12, -0.4)))
    B0 = at((-1.4, 0, 1.3)); k.add(lathe([(0.2, 0), (0.245, 0.18), (0.255, 0.32), (0.245, 0.46), (0.21, 0.64), (0.18, 0.64), (0.18, 0.6), (0.0, 0.6)], 28, lambda a, i: 0.005 * (1 if int(a * 12 / 2 / pi + 0.01) % 2 else -1)), 'go', '#a4672f', B0, grain=1); [X.dai(k, r_, y, 0.045, '#6f6d68', B0) for r_, y in ((0.225, 0.09), (0.255, 0.24), (0.254, 0.4), (0.222, 0.57))]
    k.add(lathe([(0.12, 0), (0.17, 0.26), (0.185, 0.27), (0.165, 0.28), (0.14, 0.12), (0.0, 0.12)], 18), 'sat', '#7f8890', at((-1.5, 0, 1.78))); k.add(X.ong([(cos(a) * 0.17, 0.26 + sin(a) * 0.14, 0) for a in np.linspace(0, pi, 9)], 0.01, 5), 'sat', '#5f666c', at((-1.5, 0, 1.78), (0, 0.5, 0)))
    M = at((-1.16, 0.0, 1.66), (-0.32, 0, -0.18)); k.add(X.ong([(0, 0.2, 0), (0, 0.72, 0)], 0.024, 7), 'go', '#b4712f', M); k.add(beam(0.13, 0.03, 0.03, 0.008, 1), 'go', '#b4712f', M @ at((0, 0.73, 0))); k.add(ball((0.075, 0.13, 0.02), 2, 0.7), 'sat', '#7f8890', M @ at((0, 0.12, 0)))
    rang(k, at((1.04, 0.0, 1.62), (-pi / 2, 0, 0)), 0.2, 0.07, 9, '#7b7c80'); rang(k, at((1.34, 0.21, 1.34), (-0.25, 0.7, 0)), 0.2, 0.08, 11, '#83848a', 0.24); rang(k, at((1.75, 0.0, 1.62), (-pi / 2, 0, 0)), 0.19, 0.06, 10, '#8a8378')
    k.add(X.ong([(1.5, 0.04, 1.2), (1.9, 0.05, 1.05)], 0.028, 7), 'go', '#a4632e'); k.add(X.ong([(1.72, 0.04, 1.0), (1.92, 0.04, 1.28)], [0.02, 0.04], 7), 'go', '#b9702c')
    k.T = np.eye(4); return k


def xe():
    """Ford Anglia xanh bạc hà, nóc kem, đèn pha tròn; đầu xe quay sang trái."""
    k = Nhom('xe'); k.T = at((GOC['xe'], 0, 0)); M_, KM = '#4fbf9f', '#eee2c4'; m = lambda VF, c=M_, T=None, mat='men': k.add(VF, mat, c, T, vary=0.02)
    m(loft([(-1.0, 0.32, 0.5, 0.3, 0.6), (-0.97, 0.24, 0.6, 0.4, 0.45), (-0.8, 0.2, 0.66, 0.44, 0.4), (-0.35, 0.18, 0.72, 0.455, 0.36), (0.3, 0.18, 0.72, 0.46, 0.36), (0.8, 0.2, 0.7, 0.44, 0.38), (0.98, 0.26, 0.66, 0.4, 0.45), (1.02, 0.34, 0.56, 0.32, 0.6)], 22))
    m(loft([(-0.95, 0.56, 0.62, 0.2, 0.7), (-0.6, 0.6, 0.735, 0.27, 0.7), (-0.32, 0.62, 0.77, 0.3, 0.7)], 14))
    k.add(loft([(-0.46, 0.64, 0.72, 0.41, 0.4), (-0.22, 0.64, 1.02, 0.375, 0.42), (0.0, 0.64, 1.09, 0.375, 0.42), (0.4, 0.64, 1.08, 0.375, 0.42), (0.52, 0.64, 1.02, 0.37, 0.42), (0.36, 0.64, 0.72, 0.4, 0.4)], 28), 'nuoc', '#5f98a0', vary=0)
    m(loft([(-0.3, 1.03, 1.06, 0.34, 0.5), (-0.2, 1.02, 1.12, 0.395, 0.45), (0.1, 1.03, 1.15, 0.405, 0.45), (0.45, 1.02, 1.13, 0.4, 0.45), (0.62, 1.0, 1.07, 0.36, 0.5)], 26), KM)
    for sd in (-1, 1):
        for x, a, ln, w_ in ((-0.35, 0.92, 0.5, 0.05), (0.1, pi / 2, 0.42, 0.045), (0.5, 1.95, 0.44, 0.07)): m(beam(ln, w_, 0.035, 0.008, 1), M_, at((x, 0.86, sd * 0.39), (sd * -0.06, 0, a)))
        m(beam(1.75, 0.03, 0.02, 0.006, 3), KM, at((0.02, 0.56, sd * 0.465))); m(beam(0.1, 0.022, 0.025, 0.006, 1), '#d6dada', at((0.2, 0.64, sd * 0.47)), mat='sat'); m(beam(0.012, 0.42, 0.012, 0, 1), '#2f7f6c', at((-0.24, 0.45, sd * 0.468)))
        m(loft([(0.5, 0.68, 0.72, 0.04, 0.6), (0.9, 0.66, 0.8, 0.05, 0.6), (1.05, 0.62, 0.8, 0.03, 0.6)], 12), M_, at((0, 0, sd * 0.37))); m(loft([(-1.06, 0.44, 0.62, 0.09, 0.9), (-0.98, 0.42, 0.66, 0.115, 0.9), (-0.7, 0.5, 0.68, 0.08, 0.9)], 18), M_, at((0, 0, sd * 0.31)))
        k.add(lathe([(0.0, 0.035), (0.06, 0.028), (0.08, 0.0)], 20), 'den', '#f4ecd0', at((-1.065, 0.53, sd * 0.31), (0, 0, pi / 2)), vary=0); k.add(X.vanh([(0.078, -0.01), (0.098, -0.01), (0.098, 0.025), (0.078, 0.03)], 24), 'sat', '#d4d8d6', at((-1.06, 0.53, sd * 0.31), (0, 0, pi / 2)), vary=0); k.add(ball((0.02, 0.055, 0.045), 1), 'den', '#e0452e', at((1.04, 0.56, sd * 0.32)), vary=0); k.add(ball((0.025, 0.03, 0.035), 1), 'den', '#f0982e', at((-1.0, 0.36, sd * 0.36)), vary=0)
        k.add(ball((0.04, 0.035, 0.03), 2), 'sat', '#d6dada', at((-0.62, 0.79, sd * 0.38)), vary=0); k.add(X.ong([(-0.6, 0.68, sd * 0.37), (-0.61, 0.78, sd * 0.38)], 0.01, 6), 'sat', '#b4b8b8')
        for x in (-0.63, 0.62):
            W_ = at((x, 0.205, sd * 0.46), (sd * pi / 2, 0, 0)); k.add(lathe([(0.0, -0.14), (0.19, -0.14), (0.205, -0.07), (0.195, 0.0), (0.14, 0.02), (0.13, 0.0), (0.0, 0.0)], 32), 'len', '#362e29', W_, vary=0); k.add(lathe([(0.0, 0.035), (0.045, 0.03), (0.06, 0.01), (0.115, 0.02), (0.13, 0.0)], 24), 'sat', '#d4d6ce', W_, vary=0)
            m(X.ong([(x + cos(a) * 0.235, 0.21 + sin(a) * 0.235, sd * 0.45) for a in np.linspace(0.15, pi - 0.15, 14)], 0.024, 8))
    for x in (-1.06, 1.06): m(loft([(-0.46, 0.27, 0.33, 0.025, 0.7), (-0.42, 0.25, 0.35, 0.04, 0.7), (0.42, 0.25, 0.35, 0.04, 0.7), (0.46, 0.27, 0.33, 0.025, 0.7)], 14), '#d2d8d6', at((x, 0, 0), (0, pi / 2, 0)), mat='sat')
    k.add(ball((0.03, 0.062, 0.21), 2, 0.6), 'sat', '#8d9898', at((-1.02, 0.45, 0))); k.add(ball((0.02, 0.075, 0.23), 2, 0.6), 'sat', '#d4d8d6', at((-1.005, 0.45, 0))); [k.add(beam(0.38, 0.012, 0.015, 0, 1), 'sat', '#dce0dc', at((-1.05, 0.42 + i * 0.03, 0), (0, pi / 2, 0)), vary=0) for i in range(3)]; m(beam(0.3, 0.09, 0.015, 0.004, 1), '#d9d6c8', at((-1.1, 0.24, 0), (0, pi / 2, 0)))
    k.T = np.eye(4); return k


def ga():
    """Sân gà theo tranh cũ: hàng rào thấp trụ vuông, nền rơm vàng, ổ trứng, bát nước; góc sau có chuồng ngủ nhỏ."""
    k = Nhom('ga'); O = at((GOC['ga'], 0, 0), (0, -0.3, 0)); k.T = O; a, b = 1.25, 1.02; g0 = '#a5612c'
    k.add(beam(2 * a + 0.26, 0.07, 2 * b + 0.26, 0.02, 6), 'go', '#d9a45c', at((0, 0.01, 0)), vary=0); k.add(huong(grid(lambda u, v: ((u - 0.5) * 2 * a, 0.055 + 0.012 * nz((u * 6, v * 5, 1)), (v - 0.5) * 2 * b), 14, 12), (0, 1, 0)), 'ho', '#ecc479', vary=0)
    for x in (-a, a):
        for z in (-b, b): X.tru(k, (x, -0.04, z), 0.19, 0.5, '#a8652e', vat=0.12)
    for y in (0.17, 0.27, 0.36):
        for s in (-1, 1): X.van(k, (-a, y, s * b), (a, y, s * b), 0.06, 0.05, pick([g0, '#b06a30', '#9b5a28']), (0, 0, 1), n=5); X.van(k, (s * a, y, -b), (s * a, y, b), 0.06, 0.05, pick([g0, '#b06a30', '#9b5a28']), (1, 0, 0), n=4)
    # ổ trứng rơm và bát nước
    o = at((-0.86, 0.05, 0.45)); k.add(X.vanh([(0.14, 0.02), (0.28, 0.0), (0.31, 0.08), (0.24, 0.16), (0.17, 0.12)], 24), 'rom', '#dca638', o); k.add(lathe([(0.17, 0.06), (0.0, 0.05)], 18), 'rom', '#b98426', o); [X.ria_rom(k, (-0.86 + cos(t) * 0.24, 0.05 + 0.1 + rr(0.06), 0.45 + sin(t) * 0.24), (-sin(t) + rr(0.9), 0.25 + rr(0.5), cos(t) + rr(0.9)), 0.14, 0.018) for t in np.linspace(0, 6.2, 44)]
    for x, z, c in ((-0.06, 0.03, '#f0dcc0'), (0.05, 0.06, '#d9a878'), (0.0, -0.05, '#e6c49c'), (0.08, -0.03, '#f2e2ca')): k.add(ball((0.062, 0.075, 0.062), 2), 'men', c, o @ at((x, 0.15, z), (rr(0.6), 0, rr(0.6))), vary=0.02)
    k.add(lathe([(0.12, 0), (0.2, 0.05), (0.21, 0.13), (0.17, 0.13), (0.15, 0.07), (0.0, 0.07)], 20), 'go', '#8a5a34', at((-0.25, 0.05, 0.62))); k.add(lathe([(0.162, 0.1), (0.0, 0.1)], 18), 'men', '#8fa9b4', at((-0.25, 0.05, 0.62)), vary=0)
    for x, z in ((0.1, -0.75), (0.95, 0.6), (0.7, -0.1), (0.2, 0.75), (-0.1, 0.2)): [X.canh(k, at((x, 0.07, z), (0.1, t, 0)), 0.05, 0.05, pick(X.LA)) for t in (0, 2.1, 4.2)]
    for i in range(26): k.add(ball((0.016, 0.012, 0.012), 1), 'men', '#eec25a', at((0.35 + rr(0.9), 0.065, 0.25 + rr(0.7))), vary=0.05)
    for i in range(22): X.ria_rom(k, (rr(2.0), 0.065, rr(1.6)), (rr(1), 0.02, rr(1)), 0.16, 0.012, '#d9a244')
    # chuồng ngủ nhỏ ở góc sau
    k.T = O @ at((0.62, 0, -0.52), (0, 0, 0)); [X.van(k, (sx * 0.3, 0.03, sz * 0.22), (sx * 0.3, 0.24, sz * 0.22), 0.07, 0.07, X.CT, (0, 0, 1)) for sx in (-1, 1) for sz in (-1, 1)]; op_doc(k, at((0, 0.22, 0.26)), 0.72, 0.4, 6, X.VAN); op_doc(k, at((0.36, 0.22, 0), (0, pi / 2, 0)), 0.52, 0.4, 4, X.VAN); k.add(beam(0.8, 0.06, 0.6, 0.015, 2), 'go', X.CT, at((0, 0.21, 0)))
    k.add(huong(([(-0.36, 0.62, 0.265), (0.36, 0.62, 0.265), (0, 0.92, 0.265)], [[0, 1, 2]]), (0, 0, 1)), 'go', '#b5803f', vary=0); k.add(lathe([(0.115, 0), (0.0, 0.0)], 16), 'go', '#22150d', at((-0.02, 0.43, 0.285), (pi / 2, 0, 0)), vary=0); k.add(X.vanh([(0.11, 0), (0.15, 0), (0.15, 0.03), (0.11, 0.03)], 18), 'go', X.CT, at((-0.02, 0.43, 0.28), (pi / 2, 0, 0)))
    mai2(k, (0, 1.0, 0.36), (0, 1.0, -0.36), 0.36, 0.36, 0.12, 3, 0.2, X.NGOI_CAM); X.van(k, (-0.02, 0.26, 0.3), (-0.02, 0.06, 0.72), 0.2, 0.035, X.CT2, (0, 1, 0.4)); [X.van(k, (-0.11, 0.25 - t * 0.19, 0.33 + t * 0.4), (0.07, 0.25 - t * 0.19, 0.33 + t * 0.4), 0.03, 0.03, X.CT) for t in (0.2, 0.5, 0.8)]
    k.T = np.eye(4); return k


def pv(k, a, b, w, t, c=None, up=(0, 1, 0), mat='go', n=3): X.van(k, a, b, w, t, c, up, mat, n=n)


def noc(k, P, w=0.17, h=0.09, c='#b4712f', mat='go', nam=None):
    """Đòn nóc: nối các đoạn gỗ tròn cạnh theo đường P."""
    P = [np.array(p, float) for p in P]
    for a, b in zip(P[:-1], P[1:]): d = (b - a) / np.linalg.norm(b - a) * 0.03; X.van(k, a - d, b + d, w, h, c, (0, 1, 0), mat, 0.035, 3, 0.012)


def song_hoi(k, a, b, col=None, r=0.1):
    """Sống mái ở góc: từng viên ngói úp gối lên nhau từ a (trên) xuống b (mép)."""
    a, b = np.array(a, float), np.array(b, float); L = np.linalg.norm(b - a); n = max(3, round(L / 0.3)); d = (b - a) / L
    for i in range(n): p = a + (b - a) * (i + 0.5) / n; k.add(ball((L / n * 0.62, 0.05, r), 2, 0.55, 0.03), 'ngoi', pick(col or X.NGOI_CAM), X.truc(p + np.array([0, 0.03, 0]), d + np.array([0, 0.05, 0]), (0, 1, 0)))


def mai4(k, E, T_, nr, pv_=0.3, cols=None, mat_=(1, 1, 1, 0), day=0.055, song=True, vong=0.05):
    """Mái bốn dốc: E, T_ là bốn góc mép dưới và bốn góc trên theo thứ tự trước-trái, trước-phải, sau-phải, sau-trái."""
    E, T_ = [np.array(p, float) for p in E], [np.array(p, float) for p in T_]
    for i in range(4):
        if not mat_[i]: continue
        a, b, c, d = T_[i], T_[(i + 1) % 4], E[(i + 1) % 4], E[i]; g = np.cross(c - d, (a + b) / 2 - (c + d) / 2); g = g if g[1] > 0 else -g; o = R.random() * 9
        X.lop_mat(k, lambda u, s: (a + (b - a) * u) * (1 - s) + (d + (c - d) * u) * s + np.array([0, -vong * sin(pi * min(1, max(0, s))) + 0.02 * nz((u * 4, s * 3, o)), 0]), nr, pv_, cols or X.NGOI_CAM, day, gd=g, chong=0.35)
    if song: [song_hoi(k, T_[i], E[i], cols) for i in (0, 1, 2) if mat_[i] or mat_[i - 1]]


def mai2(k, p0, p1, w, h, ra, nr, pv_=0.26, cols=None, ben=(1, 1), day=0.05, dau=True, vien=True, nc='#b4712f'):
    """Mái hai dốc: nóc đi từ p0 (đầu hồi trước) tới p1; w nửa bề rộng, h độ cao từ nóc xuống mép."""
    p0, p1 = np.array(p0, float), np.array(p1, float); z = (p1 - p0) / np.linalg.norm(p1 - p0); x = np.cross((0, 1, 0), z)
    for s in (-1, 1):
        if not ben[(s + 1) // 2]: continue
        f = lambda u, v, s=s: p0 + (p1 - p0) * u + x * s * (w + ra) * v + np.array([0, -h * (1 + ra / w) * v + 0.07 * v ** 3 - 0.03 * sin(pi * min(1, v)), 0]); X.lop_mat(k, f, nr, pv_, cols or X.NGOI_CAM, day, gd=x * s * h + np.array([0, w, 0]), chong=0.35)
        if vien: a, b = f(0, 0.02) - z * 0.02, f(0, 1.0) - z * 0.02; X.van(k, a + [0, -0.05, 0], b + [0, -0.05, 0], 0.07, 0.15, '#a8682c', z, 'go', 0.016, 3)
    if dau: noc(k, [p0 - z * 0.07 + [0, 0.045, 0], (p0 + p1) / 2 + [0, 0.03, 0], p1 + [0, 0.045, 0]], 0.17, 0.1, nc)


def cua_xanh(k, T, w, h, c=2, r=3, vien='#8a5a28', day=0.09, vw=0.08, be=True, kinh='#5f86b8'):
    """Cửa sổ ô kính xanh như tranh cũ: khung gỗ dày, chấn song sáng, vệt sáng chéo."""
    def b(p, q, ww, t, col):
        with vung(k, 3): X.van(k, p, q, ww, t, col, (0, 0, 1), T=T, bev=0.012, n=1, wob=0.004)
    k.add(huong(grid(lambda u, v: ((u - 0.5) * w, (v - 0.5) * h, 0.015), 1, 1), (0, 0, 1)), 'den', kinh, T, vary=0)
    for i in range(c):
        for j in range(r): x0, y0, a, e = -w / 2 + i * w / c, -h / 2 + j * h / r, w / c, h / r; q = 0.3 + 0.3 * R.random(); k.add(huong(([(x0 + a * 0.1, y0 + e * q, 0.018), (x0 + a * 0.1, y0 + e * (q + 0.34), 0.018), (x0 + a * 0.62, y0 + e * 0.95, 0.018), (x0 + a * 0.95, y0 + e * 0.95, 0.018)], [[0, 1, 2, 3]]), (0, 0, 1)), 'den', '#9fc0e4', T, vary=0.08)
    for i in range(1, c): x = -w / 2 + i * w / c; b((x, -h / 2, 0.03), (x, h / 2, 0.03), 0.03, 0.03, vien)
    for j in range(1, r): y = -h / 2 + j * h / r; b((-w / 2, y, 0.03), (w / 2, y, 0.03), 0.028, 0.03, vien)
    for s in (-1, 1): b((s * (w / 2 + vw * 0.4), -h / 2 - vw * 0.6, day * 0.4), (s * (w / 2 + vw * 0.4), h / 2 + vw * 0.7, day * 0.4), vw, day, vien)
    b((-w / 2 - vw, h / 2 + vw * 0.5, day * 0.5), (w / 2 + vw, h / 2 + vw * 0.5, day * 0.5), vw * 1.1, day * 1.15, vien)
    if be: b((-w / 2 - vw * 1.3, -h / 2 - vw * 0.5, day * 0.6), (w / 2 + vw * 1.3, -h / 2 - vw * 0.5, day * 0.6), vw, day * 1.6, vien)


def op_ngang(k, T, w, h, n, cols, day=0.03):
    """Vách ván ngang chồng mí."""
    for i in range(n):
        y = (i + 0.5) * h / n; m = 1 if w < 1.2 else 2; c = [-w / 2] + sorted(rr(w * 0.5) for _ in range(m - 1)) + [w / 2]
        for a, b in zip(c[:-1], c[1:]):
            with vung(k, 2): k.add(beam(b - a - 0.006, h / n * 1.05, day, 0.007, 2, 0.006, 0.004), 'go', pick(cols), T @ at(((a + b) / 2, y, 0.012), (-0.12, 0, 0)), vary=0.05)


def op_doc(k, T, w, h, n, cols, day=0.03):
    """Vách ván đứng có nẹp."""
    with vung(k, 2):
     for i in range(n): x = -w / 2 + (i + 0.5) * w / n; k.add(beam(h, w / n - 0.008, day, 0.007, 2, 0.004, 0.004), 'go', pick(cols), T @ at((x, h / 2, 0.01 + rr(0.006)), (0, 0, pi / 2)), vary=0.05)


def ong_gach(k, p, w, h, da_=0.13, ong=(), T=None):
    """Ống khói gạch đỏ, mũ đá xám, chụp đất nung hoặc ống tôn: ong = [(x, z, r, cao, màu, vật liệu)]."""
    M = (np.eye(4) if T is None else T) @ at(p); dm = 0.105; n = max(2, round(w / 0.17)); m = max(1, round(h / dm)); dm = h / m; k.add(beam(h, w - 0.05, w - 0.05, 0, 1), 'gach', '#7d4433', M @ at((0, h / 2, 0), (0, 0, pi / 2)), vary=0)
    for r in range(m):
        for q in range(4):
            for i in range(n + r % 2):
                a0, a1 = max(-w / 2, -w / 2 + (i - 0.5 * (r % 2)) * w / n), min(w / 2, -w / 2 + (i + 1 - 0.5 * (r % 2)) * w / n)
                if a1 - a0 > 0.04: k.add(beam(a1 - a0 - 0.008, dm - 0.009, 0.05, 0.012, 1, 0, 0.004), 'gach', pick(['#a64a30', '#9a4230', '#b2543a', '#8d3d2c', '#ad5136']), M @ at((0, (r + 0.5) * dm, 0), (0, q * pi / 2, 0)) @ at(((a0 + a1) / 2, 0, w / 2 - 0.022 + R.random() * 0.01), (0, 0, rr(0.02))), vary=0.06)
    k.add(ball((w * 0.61, da_ * 0.55, w * 0.61), 3, 0.22, 0.02), 'dasach', '#b9b09c', M @ at((0, h + da_ * 0.45, 0)))
    for x, z, r, c, col, mt in ong: k.add(lathe([(r * 0.92, 0), (r * 0.92, c * 0.78), (r * 1.16, c * 0.82), (r * 1.2, c * 0.94), (r * 1.08, c), (r * 0.8, c), (r * 0.7, c * 0.6)], 14), mt, col, M @ at((x, h + da_ * 0.9, z), (rr(0.05), 0, rr(0.05)))); k.add(lathe([(r * 0.78, c * 0.72), (0.0, c * 0.72)], 12), 'ho', '#1d1410', M @ at((x, h + da_ * 0.9, z)), vary=0)


# Ngôi nhà dựng theo tranh cũ: mặt cửa nhìn sang trái, mặt bảng tên nhìn sang phải, nên cả nhà xoay một góc trong sân


# Ngôi nhà dựng theo tranh cũ: mặt cửa nhìn sang trái, mặt bảng tên nhìn sang phải, nên cả nhà xoay một góc trong sân
S0 = at((0.0, 0.0, -0.4), (0, -0.5, 0), 0.93) @ np.diag([1.0, 1.1, 1.0, 1.0])
NGOI_NAU = ['#ad5a2a', '#a05226', '#b96530', '#944a24', '#b06234']
NW, ND, NH = 2.25, 2.07, 1.42  # nửa rộng, nửa sâu và chiều cao tầng đá
XA, XB, ZA, ZB, Y1, Y2, Y3 = -1.22, 1.18, -0.46, 1.47, 3.05, 4.35, 5.75  # tháp gỗ trên cột chống
DAX = ['#b3ac9c', '#a69e8d', '#c0b9a8', '#999182', '#ada493']
KEM = ['#dcbb80', '#d3b176', '#e4c68e', '#cca86c']; VANGK = ['#e6c680', '#dfbd74', '#ecd08e', '#d8b56c']; DAM = '#a06a2c'
mt = lambda x, y, z: at((x, y, z)); mp = lambda x, y, z: at((x, y, z), (0, pi / 2, 0))


def no_do_(k, T, s=1.0, c='#b01e2c'):
    """Nơ ruy băng đỏ."""
    T = T @ at((0, 0, 0), (0, 0, 0), s)
    for q in (-1, 1): k.add(ball((0.075, 0.05, 0.028), 2, 0.8), 'bao', c, T @ at((q * 0.07, 0.01, 0.02), (0, 0, q * 0.35)), vary=0.03); k.add(X.ong([(0, 0, 0.02), (q * 0.04, -0.09, 0.03), (q * 0.075, -0.17, 0.02)], [0.012, 0.022, 0.024], 6), 'bao', c, T, vary=0.03)
    k.add(ball((0.027, 0.03, 0.028), 1), 'bao', '#8f1824', T @ at((0, 0, 0.035)), vary=0)


def cu_meo(k, T, than='#b3a596', bung='#efe6d6', s=1.0, tai=True):
    """Cú theo tranh cũ: thân bầu, mặt tim, mắt to viền sáng, cánh lông xếp, hai túm tai."""
    T = T @ at((0, 0, 0), (0, 0, 0), s); m = lambda VF, c, M, mat='bao': k.add(VF, mat, c, T @ M, vary=0.03)
    m(ball((0.13, 0.17, 0.12), 3, 0.95), than, at((0, 0.17, 0))); m(ball((0.1, 0.13, 0.07), 3, 0.95), bung, at((0, 0.15, 0.06))); m(ball((0.125, 0.105, 0.11), 3, 0.95), than, at((0, 0.36, 0.01)))
    for q in (-1, 1):
        m(ball((0.055, 0.058, 0.025), 2), bung, at((q * 0.05, 0.365, 0.1))); m(ball((0.034, 0.036, 0.016), 2), '#f0b62c', at((q * 0.05, 0.368, 0.118)), 'men'); m(ball((0.019, 0.021, 0.01), 1), '#1d1410', at((q * 0.048, 0.368, 0.131)), 'men'); m(ball((0.007, 0.007, 0.004), 1), '#ffffff', at((q * 0.048 - 0.007, 0.377, 0.14)), 'men')
        m(ball((0.035, 0.12, 0.09), 2, 0.9), pick((than, '#8f8274')) if tai else than, at((q * 0.125, 0.17, -0.01), (0.1, 0, q * 0.12))); m(ball((0.022, 0.014, 0.04), 1), '#d08a2c', at((q * 0.045, 0.012, 0.08)), 'men')
        if tai: k.add(lathe([(0.032, 0), (0.0, 0.085)], 7), 'bao', than, T @ at((q * 0.08, 0.435, 0.01), (0, 0, -q * 0.45)))
    k.add(lathe([(0.014, 0), (0.0, 0.035)], 7), 'men', '#c8802c', T @ at((0, 0.345, 0.128), (pi - 0.5, 0, 0)))
    for i in range(7): m(ball((0.012, 0.008, 0.005), 1), '#8f8274' if tai else '#b9b4ae', at((rr(0.12), 0.13 + rr(0.13), 0.125)))


def thu_tay(k, T, s=1.0, c='#ead6aa'):
    k.add(beam(0.17 * s, 0.11 * s, 0.01, 0.002, 1), 'bao', c, T, vary=0.05); [k.add(X.ong([(q * 0.08 * s, 0.052 * s, 0.007), (0, -0.01 * s, 0.009)], 0.0035, 4), 'bao', '#a8844c', T, vary=0) for q in (-1, 1)]; k.add(ball((0.016 * s, 0.016 * s, 0.006), 1), 'men', '#b8301e', T @ at((0, -0.008 * s, 0.01)), vary=0)


def khung_goc(k, x0, x1, z0, z1, y0, y1, w=0.17, c=DAM):
    """Cột góc và đai ngang quanh một tầng tháp (mặt trước và mặt phải)."""
    with vung(k, 3):
     for x, z in ((x0, z1), (x1, z1), (x1, z0)): pv(k, (x, y0, z), (x, y1, z), w, w, c, (0, 0, 1))
     pv(k, (x0 - 0.12, y0, z1 + 0.02), (x1 + 0.12, y0, z1 + 0.02), 0.19, 0.17, '#a87030', n=4); pv(k, (x1 + 0.02, y0, z1 + 0.12), (x1 + 0.02, y0, z0 - 0.1), 0.19, 0.17, '#a87030', n=4)


def ton_mai(k, T, w, d, h, c='#a9b0ac'):
    """Mái tôn con trên cửa sổ, dốc ra trước."""
    V, F = grid(lambda u, v: ((u - 0.5) * w * (1 + 0.06 * v), h * (1 - v) + 0.014 * abs(sin(u * 14)), d * (v - 0.25)), 28, 2); n = len(V); k.add(huong((V, F), (0, 1, 0.4)), 'ton', c, T); k.add(huong(grid(lambda u, v: ((u - 0.5) * w * 1.06, -0.035 * v + 0.014 * abs(sin(u * 14)) * (1 - v), d * 0.75), 28, 1), (0, 0, 1)), 'ton', '#8d958f', T)
    for s in (-1, 1): k.add(huong(([(s * w / 2, 0, -d * 0.25), (s * w / 2, 0, d * 0.7), (s * w / 2, h, -d * 0.25)], [[0, 1, 2]]), (s, 0, 0)), 'vua', '#8d958f', T, vary=0)


def thung(k, p, w, d, h, c=None, n=3):
    """Thùng ván gỗ hở nắp, có viền."""
    k.add(beam(w - 0.06, 0.03, d - 0.06, 0.0, 1), 'go', '#4a2d18', at((p[0], p[1] + h * 0.55, p[2])))
    for i in range(n):
        y = p[1] + (i + 0.5) * h / n
        for s in (-1, 1): X.van(k, (p[0] - w / 2, y, p[2] + s * d / 2), (p[0] + w / 2, y, p[2] + s * d / 2), h / n, 0.05, c or pick(X.VAN), (0, 0, s)); X.van(k, (p[0] + s * w / 2, y, p[2] - d / 2), (p[0] + s * w / 2, y, p[2] + d / 2), h / n, 0.05, c or pick(X.VAN), (s, 0, 0))
    for sx in (-1, 1):
        for sz in (-1, 1): X.van(k, (p[0] + sx * w / 2, p[1], p[2] + sz * d / 2), (p[0] + sx * w / 2, p[1] + h + 0.04, p[2] + sz * d / 2), 0.09, 0.09, X.CT, (1, 0, 0))


def heo(k, T, s=1.0):
    """Chú heo hồng nằm ngủ, gối đầu lên gối trắng."""
    T = T @ at((0, 0, 0), (0, 0, 0), s); H_ = '#dc9a86'; k.add(ball((0.36, 0.22, 0.25), 3, 1, 0.02), 'men', H_, T @ at((-0.14, 0.2, 0)), vary=0.02); k.add(ball((0.2, 0.18, 0.19), 3, 1, 0.015), 'men', '#e3a592', T @ at((0.26, 0.27, 0.03)), vary=0.02); k.add(ball((0.06, 0.075, 0.085), 2), 'men', '#d08773', T @ at((0.44, 0.24, 0.05)), vary=0)
    for s_ in (-1, 1): k.add(ball((0.012, 0.018, 0.014), 1), 'men', '#6a3a34', T @ at((0.5, 0.245, 0.05 + s_ * 0.03)), vary=0); k.add(ball((0.03, 0.085, 0.055), 2), 'men', '#d08773', T @ at((0.17, 0.43, 0.03 + s_ * 0.13), (s_ * 0.5, 0, 0.5)), vary=0); k.add(X.ong([(0.39, 0.33, 0.04 + s_ * 0.09), (0.42, 0.318, 0.04 + s_ * 0.115), (0.395, 0.33, 0.04 + s_ * 0.14)], 0.007, 4), 'men', '#5a2f2a', T, vary=0); k.add(ball((0.13, 0.062, 0.07), 2), 'men', H_, T @ at((0.27, 0.1, s_ * 0.17), (0, -s_ * 0.22, -0.1)), vary=0); k.add(ball((0.036, 0.04, 0.046), 2), 'men', '#a8665a', T @ at((0.385, 0.088, s_ * 0.197), (0, -s_ * 0.22, 0)), vary=0)


def rang(k, T, r, day=0.06, n=10, c='#8b8a86', lo=0.38, mat='sat'):
    """Bánh răng: vành răng khối, lỗ giữa, moay ơ nổi. Mặt quay theo +z."""
    P = []
    for i in range(n):
        for q, rq in ((0.08, 0.8), (0.24, 1.0), (0.52, 1.0), (0.68, 0.8)): a = (i + q) / n * 2 * pi; P.append((cos(a) * r * rq, sin(a) * r * rq))
    m = len(P); I = [(cos(math.atan2(y, x)) * r * lo, sin(math.atan2(y, x)) * r * lo) for x, y in P]; e = day * 0.22
    V = [(x * 0.97, y * 0.97, day) for x, y in P] + [(x, y, day - e) for x, y in P] + [(x, y, 0) for x, y in P] + [(x, y, day) for x, y in I] + [(x, y, 0) for x, y in I]
    F = [[i, (i + 1) % m, 3 * m + (i + 1) % m, 3 * m + i][::-1] for i in range(m)] + [[m + i, m + (i + 1) % m, (i + 1) % m, i] for i in range(m)] + [[2 * m + i, 2 * m + (i + 1) % m, m + (i + 1) % m, m + i] for i in range(m)] + [[3 * m + i, 3 * m + (i + 1) % m, 4 * m + (i + 1) % m, 4 * m + i] for i in range(m)] + [[2 * m + i, 4 * m + i, 4 * m + (i + 1) % m, 2 * m + (i + 1) % m][::-1] for i in range(m)]
    k.add((V, F), mat, c, T, vary=0.05); k.add(X.vanh([(r * lo, day * 0.6), (r * (lo + 0.16), day * 0.9), (r * (lo + 0.14), day * 1.35), (r * lo, day * 1.35)], 18), mat, c, T @ at((0, 0, 0), (pi / 2, 0, 0)), vary=0.03)


def tam_ton(k, f, u0, u1, s0, s1, c, song=5, cao=0.022, nang=0.03, gd=(0, 1, 0)):
    """Một tấm tôn lượn sóng dán lên mặt mái f(u, s), sóng chạy dọc dốc, mép dưới cong vênh."""
    g = np.array(gd, float); g /= np.linalg.norm(g); q = rr(0.03); L = lambda u, v: np.array(f(u0 + (u1 - u0) * u, s0 + (s1 - s0) * v + q * u), float) + g * (nang + cao * sin(u * song * 2 * pi) + 0.02 * v)
    k.add(huong(grid(L, song * 6, 3), gd), 'ton', c, vary=0.05)
    V, F = grid(lambda u, v: L(u, 1.0) - g * 0.03 * v, song * 6, 1); k.add(huong((V, F), np.cross(np.subtract(f(1, 1), f(0, 1)), g) * (1 if np.dot(np.cross(np.subtract(f(1, 1), f(0, 1)), g), np.subtract(f(0.5, 1), f(0.5, 0))) > 0 else -1)), 'ton', c, vary=0.05)


def ga_gio(k, p, s=1.0, c='#d8a846'):
    """Chong chóng gió hình gà trống bằng đồng thau bóng, mũi tên và bốn chữ hướng."""
    V = at(p, (0, 0.0, 0), s); k.add(beam(0.3, 0.05, 0.24, 0.012, 1), 'sat', '#6f7a7d', V); k.add(lathe([(0.05, 0), (0.045, 0.16), (0.026, 0.18), (0.022, 0.75), (0.035, 0.78), (0.022, 0.82), (0.02, 1.0)], 12), 'vang', c, V)
    for a in (0, pi / 2): k.add(beam(0.52, 0.03, 0.03, 0.006, 1), 'vang', c, V @ at((0, 0.6, 0), (0, a + 0.4, 0)))
    for i in range(4): a = i * pi / 2 + 0.4; k.add(beam(0.09, 0.09, 0.025, 0.006, 1), 'vang', c, V @ at((cos(a) * 0.3, 0.6, -sin(a) * 0.3), (0, pi / 4, 0.4)))
    M = V @ at((0, 0.8, 0), (0, pi / 4 - 0.15, 0)); k.add(beam(0.84, 0.032, 0.03, 0.006, 1), 'vang', c, M)
    phang = lambda P, d=0.018: (k.add(huong(([(x, y, d) for x, y in P], [list(range(len(P)))]), (0, 0, 1)), 'vang', c, M), k.add(([(x, y, z) for z in (d, -d) for x, y in P], [[i, (i + 1) % len(P), len(P) + (i + 1) % len(P), len(P) + i] for i in range(len(P))]), 'vang', '#b8862c', M))
    phang([(-0.42, 0.1), (-0.6, 0.0), (-0.42, -0.1)]); phang([(0.36, 0.0), (0.42, 0.11), (0.6, 0.11), (0.52, 0.0), (0.6, -0.11), (0.42, -0.11)])
    phang([(-0.17, 0.62), (-0.27, 0.55), (-0.17, 0.52), (-0.17, 0.4), (-0.1, 0.26), (-0.03, 0.2), (-0.03, 0.04), (0.06, 0.04), (0.06, 0.2), (0.16, 0.26), (0.22, 0.38), (0.3, 0.34), (0.36, 0.24), (0.42, 0.34), (0.38, 0.5), (0.28, 0.58), (0.16, 0.52), (0.08, 0.42), (-0.02, 0.44), (-0.05, 0.58), (-0.06, 0.7), (-0.12, 0.76), (-0.19, 0.72)][::-1])


NHOM = (('than', than), ('mai', mai), ('tang', tang), ('dong', dong), ('mo', mo), ('hien', hien), ('kho', kho), ('xe', xe), ('ga', ga))
CHE = {'than': ['than'], 'mai': ['mai'], 'tang': ['than', 'tang', 'mai'], 'dong': ['than', 'dong'], 'mo': ['than', 'mo'], 'hien': ['hien'], 'kho': ['kho'], 'xe': ['xe'], 'ga': ['ga']}
AO = {'than': ['than', 'tang', 'mai'], 'mai': ['mai', 'tang'], 'tang': ['than', 'tang', 'mai'], 'dong': ['than', 'dong'], 'mo': ['than', 'mo'], 'hien': ['than', 'hien'], 'kho': ['kho'], 'xe': ['xe'], 'ga': ['ga']}


# ---- lọc mặt không bao giờ thấy: máy quay chỉ nhìn từ một phía. XOAY là góc đặt món đồ trong game
XOAY = {}
GIU = {'xe'}  # món xoay được trong game nên giữ đủ mặt
XEM = {'0': ['than', 'mai', 'dong'], '1': ['than', 'mai', 'mo'], '2': ['than', 'tang', 'mai', 'mo'], '3': ['than', 'tang', 'mai', 'mo', 'hien'], 'kho': ['kho'], 'xe': ['xe'], 'ga': ['ga']}
RA = 'nuong'  # thư mục kết quả nướng
PHU = set()  # khối chỉ để che khuất và đổ bóng lúc nướng, không xuất
HA = (0.0, -1.43, 0.0)  # mái thấp xuống khi chưa có tầng ba


DO_DAY = 0  # khác 0: mặt nhỏ cũng dò theo lưới, mỗi điểm cách nhau chừng này. Mái rơm cần, vì mép bó rơm lởm chởm chỉ hé ra một góc của bó nằm dưới


def loc_mat(o, che, xoay):
    dirs = []
    for dy in (-0.42, -0.2, 0, 0.2, 0.42):
        for dp in (-0.2, 0, 0.2): y, p = 0.23 + dy - xoay, 0.77 + dp; dirs.append(Vector((sin(y) * cos(p), -cos(y) * cos(p), sin(p))))
    trees = []
    for c in che: bm = bmesh.new(); bm.from_mesh(c.data); trees.append(BVHTree.FromBMesh(bm)); bm.free()
    bm = bmesh.new(); bm.from_mesh(o.data); bm.normal_update(); bo = []
    for f in bm.faces:
        n = f.normal; ds = [d for d in dirs if n.dot(d) > 0.02]
        if not ds: bo.append(f); continue
        c = f.calc_center_median(); lon = f.calc_area() > 0.03; o_ = 14 if lon else min(14, math.ceil(math.sqrt(f.calc_area()) / DO_DAY)) if DO_DAY and f.calc_area() > 0.002 else 0; pts = [c + n * 0.003] + [c + (v.co - c) * q + n * 0.003 for v in f.verts for q in ((0.97, 0.8, 0.6, 0.4, 0.2) if lon else (0.86,))]
        if o_: vs = [v.co for v in f.verts]; pts += [vs[0].lerp(vs[1], (a + 0.5) / o_).lerp(vs[-1].lerp(vs[-2], (a + 0.5) / o_), (b + 0.5) / o_) + n * 0.003 for a in range(o_) for b in range(o_)]
        if not any(all(t.ray_cast(p, d)[0] is None for t in trees) for p in pts for d in ds): bo.append(f)
    tong = len(bm.faces); bmesh.ops.delete(bm, geom=bo, context='FACES'); bm.to_mesh(o.data); bm.free(); print('PB', o.name, 'mặt', tong, '->', tong - len(bo))


def main():
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
    chu = bpy.data.images.load(os.path.join(DAY, 'chu.png')); chu.colorspace_settings.name = 'Non-Color'
    bo = {t: chatlieu.make(t, chu) for t in chatlieu.TEN}; mats = [bo[t][0] for t in chatlieu.TEN]
    can = [n for n, _ in NHOM if A[0] == 'xuat' or (n in ''.join(A[2:]).replace(',', '+').split('+') if A[0] == 'mau' else n in XEM[A[2] if len(A) > 2 else '3'])]
    O = {n: f().mesh(mats, chatlieu.TEN) for n, f in NHOM if n in can}
    sc.render.engine = 'CYCLES'; c = sc.cycles; pr = bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type = 'METAL'; pr.get_devices()
    for d in pr.devices: d.use = d.type == 'METAL'
    c.device = 'GPU'; sc.view_settings.view_transform = 'Standard'
    hien_ra = lambda ds: [setattr(o, 'hide_render', n not in ds) for n, o in O.items()]
    if A[0] == 'mau': return chup_mau(sc, bo, O)
    if A[0] == 'xem':
        g = A[2] if len(A) > 2 else '3'; chatlieu.chuyen(bo, 'noi')
        if g in '01': O['mai'].location = (HA[0], -HA[2], HA[1])
        print('PB tam giác', {n: sum(len(p.vertices) - 2 for p in o.data.polygons) for n, o in O.items()})
        cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.sensor_fit = 'VERTICAL'; cam.data.angle = math.radians(24)
        t = Vector((GOC[g], 0, 0.8)) if g in GOC else Vector((0.4, -0.6, 2.9)); yaw = 0.23 - XOAY.get(g, 0); d = Vector((sin(yaw) * cos(0.77), -cos(yaw) * cos(0.77), sin(0.77))); cam.location = t + d * float(A[3] if len(A) > 3 else 9 if g in GOC else 23); cam.rotation_euler = d.to_track_quat('Z', 'Y').to_euler()
        s = bpy.data.lights.new('nang', 'SUN'); s.energy = 4.2; s.angle = 0.03; s.color = (1, 0.93, 0.8); so = bpy.data.objects.new('nang', s); sc.collection.objects.link(so); so.rotation_euler = Vector((-0.55, -0.42, 0.9)).to_track_quat('Z', 'Y').to_euler()
        w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = (0.62, 0.74, 0.95, 1); bg.inputs[1].default_value = 0.75
        bpy.ops.mesh.primitive_plane_add(size=120); pl = bpy.context.object; mm = bpy.data.materials.new('co'); mm.use_nodes = True; next(n for n in mm.node_tree.nodes if n.type == 'BSDF_PRINCIPLED').inputs[0].default_value = (0.3, 0.42, 0.09, 1); pl.data.materials.append(mm)
        sc.render.resolution_x, sc.render.resolution_y = (900, 700) if g in GOC else (1000, 1000); c.samples = 14; c.use_denoising = True; sc.render.filepath = os.path.abspath(A[1]); bpy.ops.render.render(write_still=True); return
    xuat(sc, bo, O, hien_ra, int(A[1]) if len(A) > 1 else 2048)


def chup_mau(sc, bo, O, canh=760):
    """mau <thư mục> <a,b+c,...>: chụp từng cụm món từ góc của tranh bản cũ. Dấu + gộp nhiều phần vào một ảnh."""
    chatlieu.chuyen(bo, 'noi'); cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.type = 'ORTHO'
    s = bpy.data.lights.new('nang', 'SUN'); s.energy = 3.3; s.angle = 0.2; s.color = (1, 0.95, 0.85); so = bpy.data.objects.new('nang', s); sc.collection.objects.link(so); so.rotation_euler = Vector((-0.45, -0.8, 1.0)).to_track_quat('Z', 'Y').to_euler()
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = (0.86, 0.88, 0.95, 1); bg.inputs[1].default_value = 0.95
    sc.render.film_transparent = True; sc.cycles.samples = 12; sc.cycles.use_denoising = True; sc.render.resolution_x = sc.render.resolution_y = canh; sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'
    for cum in ''.join(A[2:]).split(','):
        ds = cum.split('+'); [setattr(o, 'hide_render', n not in ds) for n, o in O.items()]; yaw = GOC_MAU.get(ds[0], pi / 4); d = Vector((sin(yaw) * cos(pi / 6), -cos(yaw) * cos(pi / 6), sin(pi / 6)))
        for n in ds[1:]:
            O[n].location.x = GOC[ds[0]] - GOC[n] if n in GOC and ds[0] in GOC else 0
            if n in LECH_MAU: x, y, z, g = LECH_MAU[n]; O[n].matrix_world = Matrix.Translation((GOC[ds[0]] + x, -z, y)) @ Matrix.Rotation(g, 4, 'Z') @ Matrix.Translation((-GOC[n], 0, 0))
        q = d.to_track_quat('Z', 'Y'); r, u = q @ Vector((1, 0, 0)), q @ Vector((0, 1, 0)); bpy.context.view_layer.update(); P = [O[n].matrix_world @ v.co for n in ds for v in O[n].data.vertices]; a, b = [p.dot(r) for p in P], [p.dot(u) for p in P]
        cam.data.ortho_scale = max(max(a) - min(a), max(b) - min(b)) * 1.04; cam.location = r * (max(a) + min(a)) / 2 + u * (max(b) + min(b)) / 2 + d * 60; cam.rotation_euler = q.to_euler(); cam.data.clip_end = 200
        sc.render.filepath = os.path.abspath(os.path.join(A[1], ds[0] + '.png')); bpy.ops.render.render(write_still=True); print('PB chụp', cum)


LECH_MAU = {}
GOC_MAU = {'than': pi / 4 - 0.5, 'kho': pi / 4 - 0.45, 'xe': -pi / 4, 'ga': pi / 4 - 0.3}


def xuat(sc, bo, O, hien_ra, S):
    goc = {n: [O[m] for m in ds] for n, ds in CHE.items()}; O = {n: o for n, o in O.items() if n not in PHU}
    for n, o in O.items():
        if n not in GIU: loc_mat(o, goc[n], XOAY.get(n, 0))
    bpy.ops.object.select_all(action='DESELECT')
    for o in O.values(): o.data.uv_layers.new(name='UV'); o.select_set(True)
    bpy.context.view_layer.objects.active = next(iter(O.values())); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(62), island_margin=0.0, scale_to_bounds=False); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.average_islands_scale()
    bpy.ops.uv.pack_islands(rotate=True, scale=True, margin_method='FRACTION', margin=2.2 / S, shape_method='AABB'); bpy.ops.object.mode_set(mode='OBJECT')
    if os.environ.get('LUOI'): return ghi_luoi(O, os.environ['LUOI'])  # chỉ xuất lưới, giữ nguyên ảnh đã nướng
    sc.render.bake.margin = 4; sc.render.bake.margin_type = 'EXTEND'; sc.render.bake.use_clear = False; ra = os.path.join(DAY, RA); os.makedirs(ra, exist_ok=True)
    for lop, kieu, mau in (('mau', 'EMIT', 48), ('noi', 'NORMAL', 24), ('mat', 'EMIT', 32), ('pbr', 'EMIT', 8)):
        im = bpy.data.images.new(lop, S, S, alpha=False, float_buffer=False); im.colorspace_settings.name = 'sRGB' if lop == 'mau' else 'Non-Color'
        if lop == 'noi': im.generated_color = (0.5, 0.5, 1, 1)
        chatlieu.chuyen(bo, lop, im); sc.cycles.samples = mau
        for n, o in O.items(): hien_ra(AO[n]); bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.object.bake(type=kieu, margin=4, use_clear=False)
        im.filepath_raw = os.path.join(ra, lop + '.png'); im.file_format = 'PNG'; im.save(); print('PB nướng', lop)
    ghi_luoi(O, os.path.join(ra, 'luoi.npz'))


def ghi_luoi(O, tep):
    """Lưới thô, nen.py nén lại cho game. _v: vùng đổi màu của từng góc mặt."""
    T = {}
    for n, o in O.items():
        me = o.data; me.calc_loop_triangles(); nl = len(me.loops); co = np.zeros(len(me.vertices) * 3); me.vertices.foreach_get('co', co); vi = np.zeros(nl, int); me.loops.foreach_get('vertex_index', vi); no = np.zeros(nl * 3); me.corner_normals.foreach_get('vector', no); uv = np.zeros(nl * 2); me.uv_layers[0].data.foreach_get('uv', uv)
        tri = np.zeros(len(me.loop_triangles) * 3, int); me.loop_triangles.foreach_get('loops', tri); p = co.reshape(-1, 3)[vi][:, [0, 2, 1]] * [1, 1, -1]; p[:, 0] -= GOC.get(n, 0)
        T[n + '_p'], T[n + '_n'], T[n + '_u'], T[n + '_i'] = p.astype(np.float32), (no.reshape(-1, 3)[:, [0, 2, 1]] * [1, 1, -1]).astype(np.float32), uv.reshape(-1, 2).astype(np.float32), tri.astype(np.int32)
        fv, dai = np.zeros(len(me.polygons), int), np.zeros(len(me.polygons), int); me.attributes['vung'].data.foreach_get('value', fv); me.polygons.foreach_get('loop_total', dai); T[n + '_v'] = np.repeat(fv, dai).astype(np.uint8)
        print('PB', n, 'tam giác', len(tri) // 3)
    np.savez(tep, **T)


if __name__ == '__main__': main()
