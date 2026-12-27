# Bốn món lớn của trại, mỗi món ba chặng. Tên có đuôi 1 chỉ hiện ở chặng một, 2 và 3 là phần cộng thêm; đuôi c, b là phần quay được, dựng quanh gốc tọa độ.
#   xem thử:  BO=lon1 blender -b --factory-startup -P blender/monlon.py -- xem anh.png coixay 8      (lon1: cối xay, guồng nước; lon2: nhà kính, sân bóng)
#   xuất:     BO=lon1 blender -b --factory-startup -P blender/monlon.py -- xuat 2048   rồi   python3 blender/nen.py lon1
import math
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hangsoc as H  # noqa: E402
_A, H.main_, H.main = H.A, H.main, lambda: None
import vuon as V  # noqa: E402  (chỉ mượn các hàm dựng, không chạy)
from hangsoc import B, DA, GO, GO2, GO3, GO4, NGOI, chop_cua, cua_so, huong, khung_nha, mai_hoi, pick, rr, tuong  # noqa: E402
from khoi import Nhom, at, ball, beam, grid, lathe  # noqa: E402
import bocu as X  # noqa: E402
from vuon import long_den, ong  # noqa: E402

pi, sin, cos = math.pi, math.sin, math.cos
LA, KEM, TRANG = ('#5f9a38', '#74ad3f', '#4b8431', '#86bb4c'), '#f6ead0', '#eef0e2'
DO, VANG, XANH, LUC = '#a3312b', '#e6b23c', '#2f5fa8', '#2f7d4d'


def nhom(ten): k = Nhom(ten); k.O = at((H.GOC[ten], 0, 0)); k.T = k.O; return k
def xong(k): k.T = np.eye(4); return k
def tron(a, r, y): return (cos(a) * r, y, sin(a) * r)
def quay(a, r, y, nga=0.0): return at(tron(a, r, y), (0, math.atan2(cos(a), sin(a)), 0)) @ at((0, 0, 0), (nga, 0, 0))
def cot(k, x, z, h, d=0.07, c=GO2, y=0.0, mat='go'): B(k, h, d, d, (x, y + h / 2, z), (0, 0, pi / 2), c, mat=mat)
def noi(k, a, b, d=0.05, c=GO2, mat='go', n=7): k.add(ong([a, b], [d / 2, d / 2], n), mat, c)
def la(k, p, s=1.0, c=None): k.add(ball((0.075 * s, 0.022 * s, 0.05 * s), 1, 1, 0.2), 'bao', c or pick(LA), at(p, (rr(0.9), rr(6), 0.3 + rr(0.6))))
def bui(k, p, r, n, cs=LA, hoa=None):
    for i in range(n):
        a, e, q = rr(6.28), abs(rr(2.4)), 0.72 + abs(rr(0.6)); x = (p[0] + cos(a) * cos(e) * r * q, p[1] + sin(e) * r * q, p[2] + sin(a) * cos(e) * r * q); la(k, x, 1.25 * (r / 0.22) ** 0.5, pick(cs))
        if hoa and i % 5 == 0: k.add(ball((0.028, 0.028, 0.028), 1), 'men', hoa, at((x[0], x[1] + 0.02, x[2] + 0.02)))
def chau(k, p, r=0.09, c='#c8693f'): k.add(lathe([(r * 0.62, 0), (r * 0.86, r * 1.35), (r * 1.06, r * 1.38), (r * 1.06, r * 1.62), (r * 0.8, r * 1.6), (0.0, r * 1.45)], 14), 'ngoi', c, at(p))


def non_ngoi(k, P, day=0.2, cols=NGOI, he=1.0):
    """Lợp ngói lên mặt tròn xoay có đường viền P (bán kính, cao) đi từ mép dưới lên đỉnh."""
    for (r0, y0), (r1, y1) in zip(P, P[1:]):
        L = math.hypot(r0 - r1, y1 - y0); nga = math.atan2(y1 - y0, r0 - r1); n = max(6, round(2 * pi * r0 / day)); r, y = (r0 + r1) / 2, (y0 + y1) / 2; o = rr(1)
        for i in range(n): a = (i + o) / n * 2 * pi; k.add(beam(2 * pi * r / n * 1.02, 0.035, L * 1.34, 0.012, 2, 0.004, 0.008), 'ngoi', pick(cols), quay(a, r + 0.02 + rr(0.012), y + rr(0.012), nga) @ at((0, 0, 0.02), (0, rr(0.05), 0)))
    k.add(lathe([(p[0] - 0.04, p[1] - 0.02) for p in P], 28), 'go', '#5a331d')


# ---- cối xay gió
RD = lambda y: 1.15 - 0.125 * y
HC = -0.25  # hướng mặt cối: cửa, đầu hồi và cánh cùng quay sang trái một chút
TC = at((sin(HC) * 1.42, 3.12, cos(HC) * 1.42), (0, HC, 0)) @ at((0, 0, 0), (-0.06, 0, 0))


def coixay():
    """Thân cối trát vữa kem lộ đá, khung gỗ, cửa vòm đá, chân đá mộc."""
    k = nhom('coixay'); k.add(lathe([(RD(0), 0.0), (RD(1.4), 1.4), (RD(2.72), 2.72), (0.0, 2.72)], 48), 'vua', '#ead7ad', vary=0); g = pi / 2 - HC
    for i in range(22): a = i / 22 * 2 * pi; abs(math.remainder(a - g, 2 * pi)) > 0.36 and k.add(ball((0.16, 0.14 + rr(0.06), 0.09), 2, 0.55, 0.06), 'dasach', pick(H.DAX), quay(a, RD(0.12) + 0.02, 0.12))
    for i in range(18): a = (i + 0.5) / 18 * 2 * pi; abs(math.remainder(a - g, 2 * pi)) > 0.4 and i % 3 and k.add(ball((0.14, 0.1 + rr(0.04), 0.07), 2, 0.6, 0.06), 'dasach', pick(H.DAX), quay(a, RD(0.34) + 0.015, 0.34 + rr(0.05)))
    for a, y in ((g - 0.62, 0.95), (g - 0.5, 1.12), (g - 0.72, 1.18), (g + 0.55, 1.05), (g + 0.62, 0.88), (g - 0.42, 1.85), (g - 0.55, 2.05), (g + 0.3, 1.75), (g + 0.18, 1.95), (g + 0.5, 2.1), (g - 1.15, 0.7), (g - 1.3, 0.85), (g - 1.0, 1.9), (g - 1.2, 2.2), (g - 1.5, 1.8), (g - 1.6, 0.75), (g - 1.35, 0.6), (g + 1.2, 0.8), (g + 1.35, 2.0)): k.add(ball((0.1 + rr(0.05), 0.065 + rr(0.02), 0.05), 2, 0.7, 0.08), 'dasach', pick(H.DAX), quay(a, RD(y) - 0.005, y))
    for q in range(4): a = g - pi / 4 - 0.12 + q * pi / 2; _cot_go(k, (a, 0.0), (a, 2.7), 0.16, 0.13)
    for y, w in ((1.36, 0.14), (2.58, 0.17)): r = RD(y); k.add(X.vanh([(r - 0.02, y - w / 2), (r + 0.055, y - w / 2), (r + 0.055, y + w / 2), (r - 0.02, y + w / 2)], 48), 'go', '#a4662c')
    for a0, a1 in ((g - pi / 4 - 0.2, g - pi / 2 - 0.45), (g + pi / 4 + 0.95, g + pi / 4 + 0.05)): _cot_go(k, (a0, 1.42), (a1, 2.5), 0.12, 0.08, '#94592a')
    # cửa vòm viền đá
    T = quay(g, RD(0) + 0.015, 0) @ at((0, 0, 0), (-0.124, 0, 0))
    n = 12; W = [(-0.25, 0.0, 0.03)] + [(cos(pi - i / n * pi) * 0.25, 0.62 + sin(i / n * pi) * 0.26, 0.03) for i in range(n + 1)] + [(0.25, 0.0, 0.03)]; k.add(huong((W, [list(range(len(W)))]), (0, 0, 1)), 'go', '#4a3328', T, vary=0); [k.add(beam(0.84 - abs(x) * 0.7, 0.012, 0.012, 0, 1), 'go', '#2c1c14', T @ at((x, 0.42 - abs(x) * 0.35, 0.04), (0, 0, pi / 2)), vary=0) for x in (-0.15, -0.05, 0.05, 0.15)]; k.add(ball((0.025, 0.025, 0.02), 1), 'sat', '#8b8f96', T @ at((0.15, 0.45, 0.05)))
    for i in range(7): t = (i + 0.5) / 7 * pi; k.add(ball((0.09, 0.08, 0.1), 2, 0.5, 0.05), 'dasach', pick(H.DAX), T @ at((cos(t) * 0.34, 0.62 + sin(t) * 0.35, 0.02), (0, 0, t)))
    for s in (-1, 1): [k.add(ball((0.09, 0.105, 0.1), 2, 0.5, 0.05), 'dasach', pick(H.DAX), T @ at((s * 0.34, 0.1 + i * 0.2, 0.02))) for i in range(3)]
    k.add(ball((0.42, 0.05, 0.2), 3, 0.45, 0.05), 'dasach', '#b9b2a2', quay(g, RD(0) + 0.22, 0.04)); H.cua_xanh(k, quay(g + 0.9, RD(1.95) + 0.03, 1.95) @ at((0, 0, 0), (-0.115, 0, 0)), 0.26, 0.34, 2, 2, day=0.07, vw=0.06); return xong(k)


def coixay1():
    """Đang dở: sàn tạm trên đỉnh, cần trục kéo đá."""
    k = nhom('coixay1')
    for i in range(7): B(k, 1.5 - abs(i - 3) * 0.12, 0.05, 0.2, (rr(0.04), 2.83, -0.6 + i * 0.2), (0, rr(0.03), 0), pick((GO3, GO)), 3)
    noi(k, (-0.3, 2.8, -0.1), (-0.24, 4.05, -0.05), 0.1); noi(k, (-0.28, 3.9, -0.06), (0.95, 4.1, 0.5), 0.085); noi(k, (-0.27, 3.3, -0.08), (0.35, 3.98, 0.2), 0.06)
    noi(k, (0.93, 4.08, 0.49), (0.93, 3.32, 0.49), 0.022, '#c9a468', 'bao'); k.add(beam(0.34, 0.24, 0.26, 0.05, 2, 0, 0.04), 'da', '#c4b191', at((0.93, 3.2, 0.49), (0, 0.4, 0.08))); [noi(k, (0.93, 3.36, 0.49), (0.93 + d * 0.15, 3.31, 0.49 + d * 0.06), 0.02, '#c9a468', 'bao') for d in (-1, 1)]
    k.add(lathe([(0.05, -0.03), (0.08, 0), (0.05, 0.03)], 12), 'sat', '#3a3230', at((0.93, 4.1, 0.49), (pi / 2, 0, 0)))
    for x, z in ((0.3, -0.3), (0.52, 0.05)): k.add(beam(0.28, 0.17, 0.2, 0.04, 2, 0, 0.04), 'da', pick(DA), at((x, 2.94, z), (0, rr(1), 0)))
    return xong(k)


def coixay2():
    """Chóp nón ngói đá xanh, đầu hồi gỗ nhô ra đỡ trục cánh."""
    k = nhom('coixay2'); R0, Y0, YD = 1.2, 2.62, 4.0; f = lambda u, s: (cos(-u * 2 * pi) * (R0 * s ** 1.02 + 0.02), YD - (YD - Y0) * s - 0.05 * sin(s * pi), sin(-u * 2 * pi) * (R0 * s ** 1.02 + 0.02))
    for i in range(9):
        s0, s1 = max(0, (i - 0.35) / 9), (i + 1) / 9; n = max(6, round(2 * pi * R0 * s1 / 0.27))
        for j in range(n):
            u0, u1 = (j + 0.5 * (i % 2) + 0.03) / n, (j + 0.5 * (i % 2) + 0.97) / n; a, b, c, d = (np.array(f(*q)) for q in ((u0, s0), (u1, s0), (u1, s1 + rr(0.012)), (u0, s1 + rr(0.012)))); m = (a + b + c + d) / 4; g = np.array([m[0], 0.8 * math.hypot(m[0], m[2]) + 0.05, m[2]]); g /= np.linalg.norm(g); X.vien(k, a, b, c + g * 0.045, d + g * 0.045, 0.05, pick(X.NGOI_XANH), gd=g)
    k.add(lathe([(R0 - 0.03, Y0 - 0.02), (0.0, YD - 0.03)], 32), 'go', '#4c3a30'); k.add(lathe([(R0 - 0.02, Y0 - 0.05), (R0 + 0.02, Y0 - 0.02), (0.86, Y0 + 0.02)], 40), 'go', '#7c4c22'); k.add(lathe([(0.1, YD - 0.12), (0.05, YD + 0.03), (0.0, YD + 0.06)], 12), 'ngoi', '#54708a')
    # đầu hồi: hướng theo trục cánh
    k.T = k.O @ at((0, 0, 0), (0, HC, 0)); zf, yn = 1.04, 3.72
    k.add(huong(([(-0.52, 2.62, zf), (0.52, 2.62, zf), (0.0, yn - 0.12, zf)], [[0, 1, 2]]), (0, 0, 1)), 'vua', '#ead7ad', vary=0); [k.add(ball((0.075, 0.05, 0.03), 2, 0.7, 0.08), 'dasach', pick(H.DAX), at((x, y, zf))) for x, y in ((-0.26, 2.78), (0.3, 2.82), (0.2, 3.2), (-0.12, 3.35))]
    H.mai2(k, (0, yn, zf + 0.16), (0, yn, 0.1), 0.56, 0.98, 0.1, 6, 0.24, X.NGOI_XANH, vien=False, dau=False); H.noc(k, [(0, yn + 0.05, zf + 0.26), (0, yn + 0.05, 0.15)], 0.15, 0.11)
    for s in (-1, 1): X.van(k, (0, yn - 0.03, zf + 0.16), (s * 0.68, yn - 1.2, zf + 0.16), 0.12, 0.13, '#a4662c', (0, 0, 1), n=3)
    X.van(k, (-0.4, 3.02, zf + 0.06), (0.4, 3.02, zf + 0.06), 0.1, 0.1, '#94592a'); X.van(k, (0, 2.98, zf + 0.04), (0, yn - 0.1, zf + 0.04), 0.1, 0.08, '#94592a', (0, 0, 1)); [X.van(k, (s * 0.06, 3.0, zf + 0.04), (s * 0.33, 3.3, zf + 0.04), 0.07, 0.06, '#94592a', (0, 0, 1)) for s in (-1, 1)]
    k.T = k.O; k.add(lathe([(0.17, -0.42), (0.19, -0.4), (0.19, -0.28), (0.1, -0.26), (0.1, 0.03)], 18), 'go', '#a4662c', TC @ at((0, 0, 0), (pi / 2, 0, 0))); k.add(lathe([(0.105, -0.12), (0.125, -0.1), (0.125, -0.05), (0.105, -0.03)], 18), 'sat', '#6b6c72', TC @ at((0, 0, 0), (pi / 2, 0, 0))); return xong(k)


def coixayc():
    """Bốn cánh nan gỗ, sau lưng căng vải kem, mâm giữa bọc sắt."""
    k = nhom('coixayc'); Q = at((0, 0, 0), (pi / 2, 0, 0)); k.add(lathe([(0.0, -0.1), (0.2, -0.1), (0.21, 0.0), (0.19, 0.05), (0.0, 0.06)], 22), 'go', '#8a5226', Q); k.add(X.vanh([(0.18, 0.03), (0.25, 0.03), (0.25, 0.09), (0.18, 0.09)], 26), 'sat', '#6b6c72', Q); k.add(X.vanh([(0.07, 0.04), (0.12, 0.04), (0.12, 0.1), (0.07, 0.1)], 20), 'sat', '#7c7d84', Q); k.add(ball((0.07, 0.07, 0.05), 2), 'sat', '#5b5c62', at((0, 0, 0.1)))
    for q in range(4):
        k.T = k.O @ at((0, 0, 0), (0, 0, q * pi / 2 + 0.05)); x0, x1 = 0.46, 1.7; w = lambda x: 0.19 + 0.1 * (x - x0) / (x1 - x0)
        X.van(k, (0.1, 0, 0.0), (x1 + 0.04, 0, 0.0), 0.075, 0.07, '#a4662c', (0, 0, 1), n=5)
        for s in (-1, 1): X.van(k, (x0, s * w(x0), 0), (x1, s * w(x1), 0), 0.055, 0.05, '#b06f32', (0, 0, 1), n=4)
        for i in range(7): x = x0 + (x1 - x0) * i / 6; X.van(k, (x, -w(x) - 0.03, 0.005), (x, w(x) + 0.03, 0.005), 0.045, 0.045, pick(['#b06f32', '#a4662c', '#ba7a3a']), (0, 0, 1), n=1)
        for s in (1, -1): k.add(huong(grid(lambda u, v: (x0 + u * (x1 - x0), (v - 0.5) * 2 * w(x0 + u * (x1 - x0)), -0.028 + 0.004 * s), 8, 2), (0, 0, s)), 'bao', '#fff0cf', vary=0.02)
    return xong(k)


def coixay3():
    """Phòng xay bột: bao bột chồng, bao mở miệng, đèn bên cửa, bồn hoa, cờ đuôi nheo."""
    k = nhom('coixay3'); g = pi / 2 - HC; BA = ('#c69a62', '#ba8d56', '#cfa570')
    def bao(x, y, z, r, dung=False, s=1.0):
        if dung: M = at((x, y, z), (0, r, 0), s); k.add(ball((0.2, 0.27, 0.15), 3, 0.7, 0.05), 'bao', pick(BA), M @ at((0, 0.26, 0))); k.add(lathe([(0.07, 0.5), (0.05, 0.54), (0.1, 0.62), (0.06, 0.63), (0.0, 0.56)], 14, lambda a, i: 0.012 * sin(a * 6) * (i > 1)), 'bao', pick(BA), M); X.dai(k, 0.052, 0.54, 0.025, '#8a5a2c', M, 0.012, 12, 'rom')
        else: M = at((x, y, z), (0, r, 0), s); k.add(ball((0.33, 0.1, 0.21), 3, 0.42, 0.03), 'bao', pick(BA), M @ at((0, 0.1, 0))); [k.add(X.ong([(q * 0.3, 0.1, -0.15), (q * 0.36, 0.1, 0), (q * 0.3, 0.1, 0.15)], [0.02, 0.035, 0.02], 6), 'bao', '#a87c48', M) for q in (-1, 1)]
        k.add(huong(grid(lambda u, v: ((u - 0.5) * 0.17, 0.2 + v * 0.14, 0.153) if dung else ((u - 0.5) * 0.2, 0.2, (v - 0.5) * -0.13), 1, 1), (0, 0, 1) if dung else (0, 1, 0)), 'bao', '#ead2a4', M, vary=0)
    for x, y, z, r in ((1.22, 0, 0.72, 0.55), (1.46, 0, 0.3, 0.8), (1.3, 0.2, 0.52, 0.62), (1.32, 0.4, 0.5, 0.5)): bao(x, y, z, r)
    bao(0.86, 0, 1.12, -0.15, True); bao(0.55, 0, 1.24, 0.2, True, 0.82)
    T = quay(g + 0.62, RD(1.1) + 0.02, 1.1); X.van(k, (0, 0.1, 0), (0, 0.1, 0.3), 0.06, 0.06, X.SAM, (0, 1, 0), T=T); X.van(k, (0, -0.1, 0.02), (0, 0.08, 0.2), 0.045, 0.045, X.SAM, (1, 0, 0), T=T); X.den_long(k, T @ at((0, -0.2, 0.27)), 1.05)
    for a in (g - 0.35, g + 0.35):
        k.T = k.O @ quay(a, RD(1.5) + 0.12, 1.42); X.van(k, (-0.2, 0.05, 0), (0.2, 0.05, 0), 0.12, 0.14, '#a05e2b'); X.cum_hoa(k, (-0.1, 0.1, 0.02), pick(['#e0574a', '#fbf6ea']), 4, 0.045, 0.1); X.cum_hoa(k, (0.1, 0.1, 0.02), pick(['#f0b030', '#e0574a']), 4, 0.045, 0.1)
    k.T = k.O; noi(k, (0, 4.05, 0), (0, 4.75, 0), 0.035, '#d9a23c', 'vang'); k.add(ball((0.035, 0.05, 0.035), 1), 'vang', '#e0ac3c', at((0, 4.78, 0)))
    for s in (1, -1): k.add(huong(grid(lambda u, v: (0.02 + u * 0.55, 4.72 - v * 0.24 * (1 - u * 0.55) - 0.05 * u, 0.05 * sin(u * 5) + 0.004 * s), 9, 3), (0, 0, s)), 'bao', '#b03a2c', vary=0.02)
    return xong(k)


def guong():
    k = nhom('guong')
    for z in (-0.44, 0.44):
        for s in (-1, 1): noi(k, (s * 0.52, -0.75, z), (s * 0.05, 0.72, z), 0.11, GO2)
        noi(k, (-0.34, 0.0, z), (0.34, 0.0, z), 0.07, GO); k.add(beam(0.3, 0.16, 0.13, 0.02, 2), 'go', GO4, at((0, 0.62, z)))
        k.add(lathe([(0.1, -0.05), (0.12, 0), (0.1, 0.05)], 16), 'sat', '#3a3230', at((0, 0.62, z + (0.08 if z > 0 else -0.08)), (pi / 2, 0, 0)))
    for i in range(9): a = rr(6.28); k.add(ball((0.17, 0.12, 0.15), 2, 0.8, 0.2), 'da', pick(DA), at((pick((-0.62, 0.62)) + rr(0.2), -0.42, rr(1.2)), (0, a, 0)))
    for i in range(16): B(k, 0.13, 0.035, 0.34, (-0.95 + i * 0.13, 0.06, 0.74), (0, rr(0.04), 0), pick((GO3, GO, '#b17d4d')), 1)
    for x in (-0.88, -0.1, 0.7): noi(k, (x, -0.7, 0.86), (x, 0.42, 0.86), 0.06); noi(k, (x, -0.7, 0.64), (x, 0.04, 0.64), 0.06)
    k.add(ong([(-1.0, 0.4, 0.86), (-0.1, 0.36, 0.87), (0.82, 0.4, 0.86)], [0.022] * 3, 6), 'bao', '#c9a468'); return xong(k)


def guongb():
    """Bánh guồng như tranh cũ: vành gỗ liền, tám nan, chốt gỗ chìa ra ngoài, moay ơ sắt."""
    k = nhom('guongb'); R_ = 0.88; Q = at((0, 0, 0), (pi / 2, 0, 0)); k.add(X.ong([(0, 0, -0.52), (0, 0, 0.52)], 0.075, 12), 'go', X.SAM); k.add(lathe([(0.0, -0.3), (0.16, -0.3), (0.17, 0.29), (0.0, 0.3)], 18), 'go', '#8a5226', Q)
    for z in (-0.25, 0.25):
        M = at((0, 0, z), (pi / 2, 0, 0)); k.add(X.vanh([(R_ - 0.09, -0.035), (R_ + 0.05, -0.035), (R_ + 0.05, 0.035), (R_ - 0.09, 0.035)], 40), 'go', '#a4662c', M); k.add(X.vanh([(0.13, -0.05), (0.24, -0.05), (0.24, 0.05), (0.13, 0.05)], 22), 'go', '#94592a', M); s = 1 if z > 0 else -1; k.add(lathe([(0.0, 0.07 * s), (0.1, 0.07 * s), (0.12, 0.045 * s)], 18), 'sat', '#77787e', M)
        for i in range(8): a = i / 8 * 2 * pi + 0.2; X.van(k, (cos(a) * 0.16, sin(a) * 0.16, z), (cos(a) * (R_ - 0.05), sin(a) * (R_ - 0.05), z), 0.085, 0.06, pick(['#b06f32', '#a4662c']), (0, 0, 1)); k.add(ball((0.02, 0.02, 0.012), 1), 'sat', '#8b8c92', at((cos(a) * (R_ - 0.02), sin(a) * (R_ - 0.02), z + 0.04)))
    for i in range(16): a = i / 16 * 2 * pi; d = np.array([cos(a + 0.35), sin(a + 0.35), 0]); p = np.array([cos(a) * (R_ - 0.03), sin(a) * (R_ - 0.03), 0]); X.van(k, p, p + d * 0.21, 0.52, 0.04, pick(X.VAN), (-d[1], d[0], 0), n=1)
    return xong(k)


def guong2():
    """Máng gỗ dẫn nước lên bờ, đổ vào bể đá."""
    k = nhom('guong2'); a, b = np.array((0.5, 1.34, -0.1)), np.array((0.95, 0.86, 2.15)); d = b - a; L = np.linalg.norm(d); T = at((a + b) / 2, (0, math.atan2(d[0], d[2]), 0)) @ at((0, 0, 0), (math.atan2(-d[1], math.hypot(d[0], d[2])), 0, 0)) @ at((0, 0, 0), (0, pi / 2, 0))
    k.add(beam(L, 0.035, 0.24, 0.008, 6, 0.004), 'go', GO3, T); [k.add(beam(L, 0.15, 0.035, 0.008, 6, 0.004), 'go', GO, T @ at((0, 0.06, s * 0.13))) for s in (-1, 1)]; k.add(beam(L - 0.02, 0.012, 0.21, 0.002, 6), 'men', '#8ccfe0', T @ at((0, 0.075, 0)))
    for i in range(7): k.add(beam(0.05, 0.045, 0.33, 0.008, 1), 'go', GO2, T @ at((-L / 2 + 0.12 + i * (L - 0.24) / 6, 0.14, 0)))
    for t in (0.3, 0.62, 0.92): p = a + d * t; [noi(k, (p[0] + s * 0.24, -0.6 if t < 0.6 else 0, p[2]), (p[0] + s * 0.08, p[1] - 0.03, p[2]), 0.065) for s in (-1, 1)]; noi(k, (p[0] - 0.16, p[1] * 0.45, p[2]), (p[0] + 0.16, p[1] * 0.45, p[2]), 0.045, GO)
    c = (1.0, 0, 2.42); V.vong_da(k, 0.42, 0, 2, 11, 0.2, 0.15) if False else None
    k.T = k.O @ at(c); V.vong_da(k, 0.42, 0, 2, 11, 0.2, 0.15); k.add(lathe([(0.0, 0.3), (0.38, 0.31), (0.38, 0.02)], 24), 'nuoc', '#6abfd8'); k.T = k.O
    k.add(ong([(b[0], b[1] + 0.05, b[2] - 0.02), (b[0] + 0.02, b[1] - 0.05, b[2] + 0.13), (b[0] + 0.03, 0.34, b[2] + 0.2)], [0.055, 0.05, 0.065], 9), 'nuoc', '#a2dceb')
    for i in range(12): q = rr(6.28); k.add(ball((0.03, 0.02, 0.03), 1), 'men', '#e4f6f8', at((b[0] + 0.03 + cos(q) * 0.1, 0.335, b[2] + 0.2 + sin(q) * 0.1)))
    bui(k, (1.42, 0.02, 2.2), 0.17, 26, hoa='#ffd35a'); bui(k, (0.55, 0.02, 2.62), 0.14, 20, hoa='#f29ab4'); return xong(k)


def guong3():
    """Nhà guồng: chòi gỗ mái ngói trên cọc đá, cạnh bánh guồng."""
    k = nhom('guong3'); O = k.O @ at((-1.72, 0, -0.1)); k.T = O; w, h, d = 1.36, 1.02, 1.2
    for x in (-0.5, 0.5):
        for z in (-0.42, 0.42): k.T = O @ at((x, 0, z)); V.vong_da(k, 0.13, -0.8, 6, 5, 0.17, 0.14); k.add(lathe([(0.11, -0.8), (0.11, 0.2)], 8), 'ho', '#a08a68')
    k.T = O; k.add(beam(w + 0.24, 0.1, d + 0.24, 0.02, 4), 'go', GO2, at((0, 0.24, 0))); k.T = O @ at((0, 0.28, 0)); tuong(k, w, h, d, '#f3dfb4'); khung_nha(k, w, h, d, ((1, 0.6),)); 
    k.add(huong(grid(lambda u, v: ((u - 0.5) * w, h + v * 0.72 * (1 - abs(2 * u - 1)), d / 2 + 0.01), 8, 2), (0, 0, 1)), 'vua', '#f3dfb4', vary=0)
    T = at((-0.28, 0.42, d / 2 + 0.05)); k.add(beam(0.46, 0.84, 0.03, 0.006, 1), 'go', '#3a2415', T); chop_cua(k, T @ at((0, 0, 0.02)), 0.42, 0.8, LUC); cua_so(k, at((0.32, 0.55, d / 2 + 0.03)), 0.34, 0.36)
    k.add(lathe([(0.0, 0.0), (0.13, 0.0), (0.14, 0.025), (0.0, 0.03)], 20), 'den', '#ffd58a', at((0, h + 0.3, d / 2 + 0.01), (pi / 2, 0, 0))); mai_hoi(k, w, d, 0.72, 0.18, h, 5, 6, ('#5f7f96', '#54728a', '#6d8ea6', '#4b667c', '#7b9bb0'))
    long_den(k, at((-0.62, 0.62, d / 2 + 0.16)), 0.7); B(k, 0.2, 0.03, 0.03, (-0.62, 0.86, d / 2 + 0.08), (0, pi / 2, 0), GO4)
    k.T = O; B(k, 0.8, 0.05, 0.3, (-0.28, 0.24, 0.8), c=GO3); noi(k, (0.68, 0.62, 0.1), (1.4, 0.62, 0.1), 0.12, GO4); bui(k, (0.5, 0.32, 0.72), 0.13, 20, hoa='#ef6f7e'); return xong(k)


# ---- nhà kính số Ba
KW, KD, KC, KE, KN = 3.72, 2.2, 0.42, 1.5, 2.34  # rộng, sâu, chân gạch, mép mái, nóc


def thanh(k, a, b, d=0.05, c=TRANG): noi(k, a, b, d, c, 'son', 6)


def nhakinh():
    """Nhà kính sắt sơn xanh ngọc, mái cong, cửa sổ vòm, sảnh cửa nhô ra giữa."""
    k = nhom('nhakinh'); x_, Z = KW / 2, KD / 2; K1, K2 = '#2f7a66', '#3c8d76'; N = 8; HX = 0.62; t_ = lambda a, b, d=0.05, c=K1: k.add(X.ong([a, b], d / 2, 6), 'son', c); hop = lambda a, b, w, d, c=K1, up=(0, 1, 0): X.van(k, a, b, w, d, c, up, 'son', 0.01, 1, 0.0)
    k.add(beam(KW, 0.05, KD, 0.01, 6), 'ho', '#8a6a4a', at((0, 0.025, 0)))
    for i in range(60): k.add(ball((0.13, 0.025, 0.09), 1, 0.5, 0.1), 'dasach', pick(H.DAX), at((rr(KW - 0.3), 0.05, rr(0.5) + 0.05), (0, rr(1), 0)))
    # chân tường sắt, cột, vòm cửa sổ, hoa sắt
    for s in (-1, 1): hop((s * x_, 0.2, -Z), (s * x_, 0.2, Z), 0.4, 0.08, K1, (s, 0, 0))
    hop((-x_, 0.2, -Z), (x_, 0.2, -Z), 0.4, 0.08, K1, (0, 0, -1)); [hop((s * 0.52, 0.2, Z), (s * x_, 0.2, Z), 0.4, 0.08, K1, (0, 0, 1)) for s in (-1, 1)]
    def nhip(a, b, ra):
        """Một nhịp vách giữa hai cột: chân gờ, song mảnh, vòm và vòng hoa sắt."""
        a, b, ra = np.array(a, float), np.array(b, float), np.array(ra, float) * 0.03; d = b - a; up = np.array([0, 1, 0]); w = np.linalg.norm(d); hop(a + up * 0.44 + ra, b + up * 0.44 + ra, 0.06, 0.1, K2); r = w / 2; yv = KE - 0.16 - r
        k.add(X.ong([a + d * (0.5 - cos(t) * 0.5) + up * (yv + sin(t) * r) + ra for t in np.linspace(0, pi, 9)], 0.017, 5), 'son', K2); [t_(a + d * q + up * 0.44 + ra, a + d * q + up * (yv + math.sqrt(max(0, r * r - (abs(q - 0.5) * w) ** 2)) - 0.02) + ra, 0.022, K2) for q in (0.33, 0.67)]; t_(a + up * yv + ra, b + up * yv + ra, 0.025, K2)
        c = a + d * 0.5 + up * (yv + r * 0.45) + ra; e = d / w; k.add(X.ong([c + e * cos(t) * r * 0.34 + up * sin(t) * r * 0.34 for t in np.linspace(0, 2 * pi, 11)], 0.012, 4), 'son', K2)
        for t in (0.25, 0.5, 0.75): k.add(X.ong([c + e * cos(t * pi) * r * 0.36 + up * sin(t * pi) * r * 0.36, c + e * cos(t * pi) * r * 0.95 + up * (sin(t * pi) * r * 0.95 - r * 0.05)], 0.01, 4), 'son', K2)
    P = [-x_ + i * KW / N for i in range(N + 1)]
    for a, b in zip(P[:-1], P[1:]):
        if abs((a + b) / 2) > 0.5: nhip((a, 0, Z), (b, 0, Z), (0, 0, 1))
    for s in (-1, 1): [nhip((s * x_, 0, -Z + i * KD / 4), (s * x_, 0, -Z + (i + 1) * KD / 4), (s, 0, 0)) for i in range(4)]
    for x in P:
        if abs(x) > 0.3: hop((x, 0, Z), (x, KE, Z), 0.1 if abs(x) > x_ - 0.1 else 0.07, 0.1, K1, (0, 0, 1))
        hop((x, 0, -Z), (x, KE, -Z), 0.07, 0.07, K1, (0, 0, 1))
    for s in (-1, 1):
        for i in range(1, 4): hop((s * x_, 0, -Z + i * KD / 4), (s * x_, KE, -Z + i * KD / 4), 0.07, 0.1, K1, (s, 0, 0))
        hop((s * x_, KE, -Z - 0.05), (s * x_, KE, Z + 0.05), 0.13, 0.15, K2); hop((-x_ - 0.05, KE, s * Z), (x_ + 0.05, KE, s * Z), 0.13, 0.15, K2)
    # sườn mái cong hai bên và hai đầu hồi khum về ngọn
    for i, x in enumerate(P):
        if abs(x) > HX * 2.2: continue
        for s in (-1, 1): k.add(X.ong([(x, _kinh_vom(t, Z)[1], s * _kinh_vom(t, Z)[0]) for t in np.linspace(0, 1, 9)], 0.022, 6), 'son', K1)
    xn = x_ - 0.78
    for e in (-1, 1):
        for q in range(9):
            a = -pi / 2 + q / 8 * pi; bx, bz = 0.78, Z; m = max(abs(cos(a)), abs(sin(a))); ux, uz = cos(a) / m, sin(a) / m; k.add(X.ong([(e * (xn + bx * ux * _kinh_vom(t, 1.0)[0]), _kinh_vom(t, 1.0)[1], bz * uz * _kinh_vom(t, 1.0)[0]) for t in np.linspace(0, 1, 9)], 0.02 if q in (0, 8) or q % 2 else 0.026, 6), 'son', K1)
        k.add(lathe([(0.0, 0), (0.06, 0.01), (0.075, 0.05), (0.035, 0.1), (0.06, 0.16), (0.03, 0.2), (0.045, 0.25), (0.0, 0.5)], 12), 'son', K2, at((e * xn, KN - 0.02, 0)))
        for t in (0.4,): r_, y_ = _kinh_vom(t, 1.0); k.add(X.ong([(e * xn, y_, Z * r_), (e * (xn + 0.78 * r_), y_, Z * r_), (e * (xn + 0.78 * r_), y_, -Z * r_), (e * xn, y_, -Z * r_)], 0.016, 5), 'son', K2)
    for t in (0.4,): r_, y_ = _kinh_vom(t, Z); [t_((-xn, y_, s * r_), (xn, y_, s * r_), 0.032, K2) for s in (-1, 1)]
    hop((-xn, KN, 0), (xn, KN, 0), 0.09, 0.08, K2)
    for i in range(18): x = -xn + 0.1 + i * (2 * xn - 0.2) / 17; k.add(X.ong([(x + cos(t) * 0.055, KN + 0.09 + sin(t) * 0.045, 0) for t in np.linspace(0, 2 * pi, 8)], 0.011, 4), 'son', K2)
    # sảnh cửa giữa: cột đôi, cửa kính, mái vòm cao, bậc đá, chậu hoa
    zs = Z + 0.3
    for s in (-1, 1): hop((s * 0.46, 0, zs), (s * 0.46, KE + 0.08, zs), 0.1, 0.1, K1, (0, 0, 1)); hop((s * 0.46, 0.2, Z), (s * 0.46, 0.2, zs), 0.4, 0.06, K1, (s, 0, 0)); hop((s * 0.46, KE + 0.06, Z - 0.05), (s * 0.46, KE + 0.06, zs + 0.05), 0.11, 0.12, K2); hop((s * 0.34, 0.0, zs), (s * 0.34, KE, zs), 0.05, 0.06, K2, (0, 0, 1))
    hop((-0.52, KE + 0.06, zs), (0.52, KE + 0.06, zs), 0.11, 0.13, K2); vom = lambda q, z: [(cos(t) * 0.46 * q, KE + 0.1 + sin(t) ** 0.85 * 0.66 * q, z) for t in np.linspace(0.02, pi - 0.02, 13)]
    for z, d in ((zs, 0.036), (zs - 0.2, 0.02), (Z - 0.1, 0.026)): k.add(X.ong(vom(1, z), d, 6), 'son', K1)
    for t in (0.25, 0.5, 0.75): a = t * pi; k.add(X.ong([(cos(a) * 0.46, KE + 0.1 + sin(a) ** 0.85 * 0.66, zs), (cos(a) * 0.46, KE + 0.1 + sin(a) ** 0.85 * 0.66, Z - 0.35)], 0.018, 5), 'son', K2); k.add(X.ong([(cos(a) * 0.14, KE + 0.1 + sin(a) * 0.14, zs), (cos(a) * 0.45, KE + 0.1 + sin(a) * 0.62, zs)], 0.012, 4), 'son', K2)
    k.add(X.ong(vom(0.32, zs), 0.014, 5), 'son', K2); k.add(lathe([(0.0, 0), (0.05, 0.01), (0.03, 0.08), (0.05, 0.13), (0.0, 0.34)], 10), 'son', K2, at((0, KE + 0.78, zs))); [k.add(X.ong([(x + cos(t) * 0.04, KE + 0.8 - abs(x) ** 2 * 1.6 + sin(t) * 0.035, zs) for t in np.linspace(0, 2 * pi, 7)], 0.009, 4), 'son', K2) for x in (-0.28, -0.19, -0.1, 0.1, 0.19, 0.28)]
    for s in (-1, 1):
        for x in (s * 0.03, s * 0.29): hop((x, 0.1, zs - 0.02), (x, KE - 0.05, zs - 0.02), 0.05, 0.045, K2, (0, 0, 1))
        for y in (0.13, 0.5, KE - 0.08): hop((s * 0.02, y, zs - 0.02), (s * 0.3, y, zs - 0.02), 0.05, 0.045, K2)
        k.add(beam(0.24, 0.32, 0.025, 0.006, 1), 'son', K1, at((s * 0.16, 0.31, zs - 0.02))); k.add(ball((0.022, 0.03, 0.022), 1), 'vang', '#e6b23c', at((s * 0.06, 0.66, zs + 0.02)))
    for q, (r_, y_) in enumerate(((0.66, 0.035), (0.54, 0.1))): k.add(lathe([(0.0, y_ + 0.05), (r_ - 0.03, y_ + 0.05), (r_, y_ + 0.03), (r_, y_ - 0.05)], 30), 'dasach', '#b3ac9c', at((0, 0, zs - 0.12)) @ np.diag([1, 1, 0.72, 1]))
    for x in (-0.82, 0.82): X.gio(k, (x, 0, zs + 0.08), 0.14, 0.2, quai=False, c='#b0703a'); k.add(ball((0.12, 0.05, 0.12), 2), 'ho', '#4f3018', at((x, 0.17, zs + 0.08))); [X.canh(k, at((x + rr(0.12), 0.18, zs + 0.08 + rr(0.12)), (rr(0.5), rr(6), 0.8 + rr(0.6))), 0.2, 0.09, pick(X.LA)) for _ in range(14)]; [X.hoa(k, (x + rr(0.24), 0.32 + rr(0.14), zs + 0.1 + rr(0.2)), '#fbf6ea', 0.042, 5) for _ in range(9)]
    # bàn cây hai bên, hoa diên vĩ tím và lá lớn chen kín lòng nhà
    for sx in (-1, 1):
        for z in (0.62, -0.55): B(k, 1.32, 0.05, 0.42, (sx * 1.04, 0.62, z), c=GO3); [cot(k, sx * 1.04 + x, z, 0.6, 0.05) for x in (-0.58, 0.58)]
        for i in range(6):
            x = sx * 1.04 - 0.55 + i * 0.22; chau(k, (x, 0.645, 0.62), 0.075, '#b4622e'); [X.canh(k, at((x, 0.76, 0.62), (0, rr(6.28), 1.0 + rr(0.5))), 0.26 + rr(0.08), 0.07, pick(X.LA)) for _ in range(6)]
            c = pick(('#8a5cc0', '#a06ad0', '#7a4db4', '#f0a0b8')); [X.canh(k, at((x + rr(0.05), 0.98, 0.62), (0, j * 1.26 + i, 0.5)), 0.12, 0.08, c, 'bao', -0.2) for j in range(5)]
        for i in range(5): x = sx * 1.04 - 0.5 + i * 0.26; chau(k, (x, 0.645, -0.55), 0.085, '#b4622e'); [X.canh(k, at((x, 0.76, -0.55), (0, j * 0.9, 1.15 + rr(0.4))), 0.5 + rr(0.15), 0.11, pick(X.LA)) for j in range(7)]
        chau(k, (sx * 1.45, 0.05, 0.02), 0.2, '#a4552a'); [X.canh(k, at((sx * 1.45, 0.34, 0.02), (0, j * 0.7, 1.2 + rr(0.35))), 0.95 + rr(0.35), 0.17, pick(X.LA)) for j in range(9)]
        for j in range(3): k.add(X.ong([(sx * 1.45, 0.4, 0.02), (sx * 1.45 + cos(j * 2.1) * 0.2, 1.35 + j * 0.1, 0.02 + sin(j * 2.1) * 0.2)], 0.014, 5), 'la', '#4f8a2e'); [X.canh(k, at((sx * 1.45 + cos(j * 2.1) * 0.2, 1.35 + j * 0.1, 0.02 + sin(j * 2.1) * 0.2), (0, q * 1.05, (0.75 if q % 2 else -0.5))), 0.26, 0.15, pick(('#8a5cc0', '#a06ad0', '#7a4db4')), 'bao', -0.25) for q in range(6)]
    return xong(k)


def nhakinh2():
    """Lò sưởi sắt có ống khói xuyên mái, giá ươm tầng hai, dây đèn."""
    k = nhom('nhakinh2'); x, z = -0.1, -0.72
    k.add(lathe([(0.0, 0.1), (0.2, 0.1), (0.23, 0.16), (0.23, 0.6), (0.17, 0.68), (0.07, 0.7), (0.07, 0.74)], 20), 'sat', '#4a4442', at((x, 0, z))); k.add(beam(0.2, 0.15, 0.03, 0.01, 1), 'den', '#ff9a3c', at((x, 0.36, z + 0.225))); [cot(k, x + s * 0.13, z + 0.1, 0.12, 0.04, '#3a3230', mat='sat') for s in (-1, 1)]
    k.add(ong([(x, 0.7, z), (x, 1.5, z), (x, 2.62, z)], [0.055, 0.055, 0.055], 10), 'sat', '#3f3a39'); k.add(lathe([(0.055, 2.5), (0.075, 2.52), (0.075, 2.58), (0.055, 2.6)], 14), 'vang', '#c08a3a', at((x, 0, z))); k.add(lathe([(0.12, 2.68), (0.0, 2.82)], 14), 'sat', '#3f3a39', at((x, 0, z))); [noi(k, (x + cos(a) * 0.05, 2.58, z + sin(a) * 0.05), (x + cos(a) * 0.09, 2.69, z + sin(a) * 0.09), 0.012, '#3f3a39', 'sat', 4) for a in (0.5, 2.6, 4.7)]
    k.add(ong([(-0.32, 0.18, -0.9), (-1.7, 0.18, -0.9), (-1.72, 0.18, 0.9), (-0.55, 0.18, 0.93)], [0.03] * 4, 8), 'vang', '#c08a3a'); k.add(ong([(0.12, 0.18, -0.9), (1.7, 0.18, -0.9), (1.72, 0.18, 0.9), (0.55, 0.18, 0.93)], [0.03] * 4, 8), 'vang', '#c08a3a')
    for sx in (-1, 1):
        B(k, 1.36, 0.035, 0.24, (sx * 1.04, 1.34, 0.86), c=GO3); [noi(k, (sx * 1.04 + q, 1.34, 0.86), (sx * 1.04 + q, 1.72, 0.72), 0.018, '#4a4442', 'sat', 4) for q in (-0.6, 0.6)]
        for i in range(8): p = (sx * 1.04 - 0.58 + i * 0.165, 1.36, 0.88); chau(k, p, 0.05); [k.add(ball((0.045, 0.014, 0.026), 1), 'bao', pick(LA), at((p[0] + s * 0.035, 1.49, p[2]), (0, 0, s * 0.5))) for s in (-1, 1)]; k.add(ball((0.02, 0.02, 0.02), 1), 'men', pick(('#ff8f6b', '#ffd35a', '#c98be0')), at((p[0], 1.51, p[2])))
    for i in range(11): t = i / 10; q = -1.7 + t * 3.4; k.add(ball((0.034, 0.045, 0.034), 2), 'den', '#ffd27a', at((q, 1.42 - 0.13 * sin(t * pi * 4) ** 2, 1.19)))
    k.add(ong([(-1.7 + i / 40 * 3.4, 1.47 - 0.13 * sin(i / 40 * pi * 4) ** 2, 1.18) for i in range(41)], [0.007] * 41, 4), 'sat', '#3a3230'); return xong(k)


def nhakinh3():
    """Chòi vòm trên nóc, hồng leo hai góc, biển số Ba."""
    k = nhom('nhakinh3'); K1, K2 = '#2f7a66', '#3c8d76'; a, y0, y1 = 0.44, KN - 0.1, KN + 0.36
    for q in range(8): t = (q + 0.5) / 8 * 2 * pi; p = lambda r, y: (cos(t) * r, y, sin(t) * r * 0.85); k.add(X.ong([p(a, y0 - 0.1), p(a, y1)], 0.026, 6), 'son', K1); k.add(X.ong([p(a * cos(s * pi / 2) ** 0.8, y1 + 0.5 * sin(s * pi / 2)) for s in np.linspace(0, 0.98, 8)], 0.02, 6), 'son', K1); b = (q + 1.5) / 8 * 2 * pi; m = [((cos(t) * (1 - s) + cos(b) * s) * a, y1 - 0.13 + 0.1 * sin(s * pi), (sin(t) * (1 - s) + sin(b) * s) * a * 0.85) for s in np.linspace(0, 1, 6)]; k.add(X.ong(m, 0.012, 4), 'son', K2)
    for y, r_ in ((y1, 0.05), (y0 + 0.02, 0.045)): k.add(X.ong([(cos(i / 16 * 2 * pi + pi / 8) * a * 1.02, y, sin(i / 16 * 2 * pi + pi / 8) * a * 0.87) for i in range(17)], r_, 6), 'son', K2)
    k.add(lathe([(0.0, 0.46), (0.07, 0.47), (0.085, 0.52), (0.035, 0.58), (0.06, 0.66), (0.03, 0.72), (0.0, 1.0)], 14), 'son', K2, at((0, y1, 0)))
    for sx in (-1, 1): X.day_leo(k, [(sx * (KW / 2 - 0.1), 0.1, KD / 2 + 0.1), (sx * (KW / 2 - 0.2), 0.7, KD / 2 + 0.1), (sx * (KW / 2 - 0.08), 1.2, KD / 2 + 0.1), (sx * (KW / 2 - 0.45), 1.42, KD / 2 + 0.14), (sx * (KW / 2 - 1.05), 1.4, KD / 2 + 0.14)], 90, None, 0.1, None, None, (0, 0.2, 1), 0.13); [X.hong(k, (sx * (KW / 2 - 0.15 - (i > 6) * 0.13 * (i - 6)) + rr(0.16), 0.25 + min(i, 7) * 0.165, KD / 2 + 0.17), pick(('#d23a3a', '#f3e6cc', '#e0574a')), 0.062) for i in range(12)]
    k.add(lathe([(0.0, 0.0), (0.16, 0.0), (0.17, 0.03), (0.14, 0.045), (0.0, 0.05)], 26), 'vang', '#e0a52c', at((0, KE + 0.05, KD / 2 + 0.36), (pi / 2, 0, 0)))
    z = KD / 2 + 0.42; k.add(ong([(-0.05, KE + 0.13, z), (0.03, KE + 0.14, z), (0.055, KE + 0.095, z), (0.0, KE + 0.055, z), (0.06, KE + 0.01, z), (0.03, KE - 0.04, z), (-0.055, KE - 0.03, z)], [0.015] * 7, 6), 'son', '#2a4a3e'); return xong(k)


SA, SB, SZ = 2.38, 1.62, 0.32


def sanbong():
    k = nhom('sanbong'); n = 11
    for i in range(n):
        x0, x1 = -SA + i * 2 * SA / n, -SA + (i + 1) * 2 * SA / n; k.add(huong(grid(lambda u, v: (lambda x: (x, 0.045, SZ + (v - 0.5) * 2 * SB * math.sqrt(max(0, 1 - (x / SA) ** 2))))(x0 + u * (x1 - x0)), 4, 8), (0, 1, 0)), 'bao', '#86b84c' if i % 2 else '#74a73f', vary=0.02)
    for i in range(64): a = i / 64 * 2 * pi; b = (i + 0.5) / 64 * 2 * pi; p = (cos(b) * (SA + 0.03), 0.06, SZ + sin(b) * (SB + 0.03)); k.add(beam(0.215, 0.12, 0.07, 0.02, 1, 0, 0.01), 'son', KEM if i % 2 else '#e3d2ac', at(p, (0, math.atan2(cos(b) / SA, sin(b) / SB), 0)))
    k.add(ong([(cos(i / 36 * 2 * pi) * 0.42, 0.05, SZ + sin(i / 36 * 2 * pi) * 0.42) for i in range(37)], [0.014] * 37, 5), 'son', '#f7f2e4'); noi(k, (0, 0.048, SZ - SB + 0.05), (0, 0.048, SZ + SB - 0.05), 0.026, '#f7f2e4', 'son', 5)
    for s in (-1, 1):
        k.add(ong([(s * (SA - 0.92 + 0.3 * sin(i / 14 * pi)) * 1.0 + s * 0.02, 0.05, SZ - 0.86 + i / 14 * 1.72) for i in range(15)], [0.013] * 15, 5), 'son', '#f7f2e4')
        for z, h in ((-0.56, 1.3), (0.0, 1.8), (0.56, 1.48)):
            x = s * (SA - 0.52); k.add(lathe([(0.09, 0.0), (0.09, 0.05), (0.045, 0.09), (0.03, 0.12), (0.026, h - 0.2)], 18), 'vang', '#d9a23c', at((x, 0.04, SZ + z))); k.add(ong([(x + s * 0.0, h + 0.02 + cos(t) * 0.235, SZ + z + sin(t) * 0.235) for t in np.linspace(0, 2 * pi, 25)], [0.036] * 25, 8), 'vang', '#d9962c')
    # hòm bóng mở nắp giữa sân
    k.add(beam(0.4, 0.18, 0.26, 0.02, 2), 'go', GO2, at((0.0, 0.14, SZ + SB + 0.32), (0, 0.2, 0))); k.add(beam(0.4, 0.05, 0.26, 0.02, 2), 'go', GO, at((-0.02, 0.32, SZ + SB + 0.2), (-1.1, 0.2, 0))); k.add(ball((0.085, 0.085, 0.085), 3), 'men', '#b5452f', at((-0.06, 0.25, SZ + SB + 0.33))); [k.add(ball((0.055, 0.055, 0.055), 2), 'men', '#4a4442', at((0.1, 0.24, SZ + SB + 0.27 + i * 0.1))) for i in (0, 1)]; k.add(ball((0.026, 0.026, 0.026), 2), 'men', '#ffd35a', at((0.02, 0.27, SZ + SB + 0.41)))
    return xong(k)


NHA4 = ((DO, VANG), ('#e8b732', '#3a3230'), (XANH, '#c9d3dc'), (LUC, '#d5dcd8'))


def sanbong2():
    """Khán đài gỗ bậc thang như tranh cũ: bậc ván dày, vách ván, lối đi giữa."""
    k = nhom('sanbong2'); w, n = 3.9, 5; z0, zb = -1.32, -2.3; h0, h1 = 0.3, 1.42; c_ = ['#a5622b', '#b06c30', '#98592a', '#ba7736']
    for q in range(n):
        z, y = z0 - (q + 0.5) * (z0 - zb) / n, h0 + (h1 - h0) * q / (n - 1); d = (z0 - zb) / n
        for s in (-1, 1): X.van(k, (s * 0.32, y, z), (s * w / 2, y, z), d * 1.05, 0.07, pick(c_), n=6); X.van(k, (s * 0.32, y - 0.13, z + d / 2), (s * w / 2, y - 0.13, z + d / 2), 0.2, 0.05, '#8a5226', (0, 0, 1), n=5)
        for e in (0, 0.5): X.van(k, (-0.31, y - 0.13 * (1 - e * 2) - 0.02, z + d / 2 - e * d / 1.0), (0.31, y - 0.13 * (1 - e * 2) - 0.02, z + d / 2 - e * d), d * 0.62, 0.06, '#c08240', n=2)
    H.op_doc(k, at((-(w / 2 + 0.32) / 2, 0.02, z0 + 0.02)), w / 2 - 0.32, 0.27, 9, X.VAN); H.op_doc(k, at(((w / 2 + 0.32) / 2, 0.02, z0 + 0.02)), w / 2 - 0.32, 0.27, 9, X.VAN)
    for s in (-1, 1):
        for i in range(8): z = z0 - (i + 0.5) * (z0 - zb) / 8; t = h0 + (h1 - h0) * (i + 0.5) / 8 + 0.1; X.van(k, (s * w / 2, 0.0, z), (s * w / 2, t, z), (z0 - zb) / 8 - 0.006, 0.05, pick(X.VAN), (s, 0, 0))
        X.van(k, (s * w / 2, h0 + 0.22, z0 + 0.05), (s * w / 2, h1 + 0.36, zb), 0.1, 0.12, '#a4662c', n=3); [X.van(k, (s * w / 2, h0 - 0.1 + (h1 - h0) * t, z0 + (zb - z0) * t), (s * w / 2, h0 + 0.24 + (h1 - h0 + 0.12) * t, z0 + (zb - z0) * t), 0.09, 0.09, X.CT, (1, 0, 0)) for t in (0.0, 0.5, 1.0)]
    H.op_doc(k, at((0, 0.0, zb)), w, h1 + 0.38, 17, X.VAN); X.van(k, (-w / 2, h1 + 0.42, zb), (w / 2, h1 + 0.42, zb), 0.1, 0.14, '#a4662c', n=5)
    for i in range(14): x, q = pick((-1, 1)) * (0.5 + abs(rr(2.6))), int(abs(rr(9.9))) % n; k.add(ball((0.13, 0.05, 0.085), 2, 0.7), 'bao', pick(NHA4)[0], at((x, h0 + (h1 - h0) * q / (n - 1) + 0.07, z0 - (q + 0.5) * (z0 - zb) / n)))
    return xong(k)


def sanbong3():
    """Bốn tháp gỗ mái ngói bốn màu nhà, dây cờ và bảng điểm."""
    k = nhom('sanbong3'); MAU = (('#b03a2c', '#e6b23c'), ('#d99a1c', '#3a3230'), ('#3a62a8', '#c98a4a'), ('#3d8a42', '#e8ead8'))
    for (x, z, h), (c, d) in zip(((-2.36, -1.42, 1.75), (-1.12, -2.2, 2.35), (1.12, -2.2, 2.35), (2.36, -1.42, 1.75)), MAU): k.T = k.O @ at((x, 0, z)); thap_go(k, h, c, d)
    k.T = k.O; X.van(k, (-0.52, 1.7, -2.36), (-0.52, 2.5, -2.36), 0.1, 0.1, X.CT, (0, 0, 1)); X.van(k, (0.52, 1.7, -2.36), (0.52, 2.5, -2.36), 0.1, 0.1, X.CT, (0, 0, 1)); X.van(k, (-0.58, 2.12, -2.32), (0.58, 2.12, -2.32), 0.6, 0.07, '#8a5226', (0, 0, 1)); k.add(beam(1.04, 0.48, 0.02, 0.006, 1), 'son', '#26352f', at((0, 2.12, -2.27))); X.van(k, (-0.66, 2.46, -2.3), (0.66, 2.46, -2.3), 0.1, 0.18, X.CT)
    for x, c in ((-0.28, VANG), (0.28, '#cfe0f5')):
        for j, dx in enumerate((-0.15, 0.0, 0.15)): o = [(cos(t) * 0.05 + x + dx, 2.08 + sin(t) * 0.085, -2.255) for t in np.linspace(0, 2 * pi, 13)] if j else [(x + dx - 0.03, 2.13, -2.255), (x + dx, 2.165, -2.255), (x + dx, 1.995, -2.255)]; k.add(ong(o, [0.013] * len(o), 5), 'son', c)
    [k.add(ball((0.035, 0.035, 0.012), 2), 'men', c, at((x, 2.28, -2.255))) for x, c in ((-0.28, DO), (0.28, XANH))]
    for a, b in (((-2.3, 1.85, -1.45), (-1.35, 2.3, -2.05)), ((1.35, 2.3, -2.05), (2.3, 1.85, -1.45))):
        a, b = np.array(a), np.array(b); f = lambda t: a + (b - a) * t - np.array([0, 0.18 * sin(pi * t), 0]); k.add(X.ong([f(t) for t in np.linspace(0, 1, 9)], 0.008, 4), 'bao', '#e8dcc0')
        for i in range(7): p, e = f((i + 0.5) / 7), (b - a) / np.linalg.norm(b - a) * 0.06; c = MAU[i % 4][0]; [k.add(([tuple(p - e), tuple(p + e), tuple(p - np.array([0, 0.15, 0]))], [[0, 1, 2]] if s > 0 else [[2, 1, 0]]), 'bao', c, vary=0) for s in (1, -1)]
    return xong(k)


def _cot_go(k, a, b, w=0.13, d=0.1, c='#a4662c', n=4):
    """Thanh khung gỗ ốp ngoài thân cối: a, b là (góc, cao)."""
    P = [np.array(tron(a[0] + (b[0] - a[0]) * i / n, RD(a[1] + (b[1] - a[1]) * i / n) + 0.02, a[1] + (b[1] - a[1]) * i / n)) for i in range(n + 1)]
    for p, q in zip(P[:-1], P[1:]): m = (p + q) / 2; X.van(k, p, q, w, d, c, (m[0], 0.1, m[2]), n=1, wob=0.004)


def _kinh_vom(t, Z): return Z * cos(t * pi / 2) ** 0.8, KE + (KN - KE) * sin(t * pi / 2) ** 0.92


def thap_go(k, h, c, co, s=0.27):
    """Tháp gỗ mái chóp ngói màu, cờ đuôi nheo trên ngọn."""
    for sx in (-1, 1):
        for sz in (-1, 1): X.van(k, (sx * s, 0, sz * s), (sx * s, h, sz * s), 0.11, 0.11, X.CT, (0, 0, 1), n=3)
    for y in (h * 0.3, h - 0.52, h - 0.04): X.van(k, (-s - 0.04, y, s), (s + 0.04, y, s), 0.09, 0.09, '#a4662c'); [X.van(k, (e * s, y, -s), (e * s, y, s), 0.09, 0.09, '#a4662c') for e in (-1, 1)]; X.van(k, (-s, y, -s), (s, y, -s), 0.09, 0.09, '#a4662c')
    T = at((0, h - 1.02, s)); H.op_doc(k, T, 2 * s - 0.08, 0.5, 5, X.VAN); [H.op_doc(k, at((e * s, h - 1.02, 0), (0, e * pi / 2, 0)), 2 * s - 0.08, 0.5, 5, X.VAN) for e in (-1, 1)]
    X.van(k, (-s, 0.1, s), (s, h * 0.3, s), 0.07, 0.05, '#94592a', (0, 0, 1)); X.van(k, (s, 0.1, s), (s, h * 0.3, -s), 0.07, 0.05, '#94592a', (1, 0, 0)); [k.add(X.ong([(e * s * 0.92, h - 0.3, s), (0, h - 0.1, s)], 0.02, 5), 'go', X.CT) for e in (-1, 1)]
    e = s + 0.13; H.mai4(k, [(-e, h, e), (e, h, e), (e, h, -e), (-e, h, -e)], [(-0.02, h + 0.92, 0.02), (0.02, h + 0.92, 0.02), (0.02, h + 0.92, -0.02), (-0.02, h + 0.92, -0.02)], 6, 0.16, [c] * 3, (1, 1, 1, 1), 0.035, False, 0.07); k.add(beam(2 * e - 0.02, 0.04, 2 * e - 0.02, 0.01, 1), 'go', X.SAM, at((0, h + 0.01, 0)))
    k.add(lathe([(0.05, 0.86), (0.055, 0.94), (0.02, 0.97), (0.018, 1.5), (0.0, 1.52)], 14), 'vang', '#c98a3a', at((0, h, 0)))
    for q in (1, -1): k.add(huong(grid(lambda u, v: (0.015 + u * 0.46, h + 1.48 - v * 0.19 * (1 - u * 0.15) - 0.04 * u + 0.03 * sin(u * 6) - (0.0 if u < 0.99 else (0.5 - abs(v - 0.5)) * 0.0), 0.05 * sin(u * 6) + 0.003 * q), 10, 3), (0, 0, q)), 'bao', c, vary=0.02); k.add(huong(grid(lambda u, v: (0.015 + u * 0.46, h + 1.42 - v * 0.05 - 0.04 * u + 0.03 * sin(u * 6), 0.05 * sin(u * 6) + 0.009 * q), 10, 1), (0, 0, q)), 'bao', co, vary=0.02)


BO = {'lon1': ('coixay', 'coixay1', 'coixay2', 'coixayc', 'coixay3', 'guong', 'guongb', 'guong2', 'guong3'), 'lon2': ('nhakinh', 'nhakinh2', 'nhakinh3', 'sanbong', 'sanbong2', 'sanbong3')}
TEN = BO[os.environ.get('BO', 'lon1')]
H.main, H.A = H.main_, _A
H.GOC = {n: 9.0 * (i + 1) for i, n in enumerate(TEN)}
H.XOAY = {}
H.GIU = {'coixayc', 'guongb'}
H.NHOM = tuple((n, globals()[n]) for n in TEN)
H.CHE = H.AO = {n: [n] for n in TEN}
H.GOC_MAU = {'nhakinh': pi / 4, 'coixay': pi / 4 + HC, 'coixayc': 0.0, 'guongb': 0.0}
H.XEM = {**{n: [n] for n in TEN}, 'coixayt': ['coixay', 'coixay2', 'coixayc', 'coixay3'], 'coixayd': ['coixay', 'coixay1'], 'guongt': ['guong', 'guongb', 'guong2', 'guong3'], 'nhakinht': ['nhakinh', 'nhakinh2', 'nhakinh3'], 'sanbongt': ['sanbong', 'sanbong2', 'sanbong3']}
H.RA = 'nuong-' + os.environ.get('BO', 'lon1')
if H.A[0] == 'xem': H.GOC = {n: 0.2 for n in list(TEN) + list(H.XEM)}
H.main()
