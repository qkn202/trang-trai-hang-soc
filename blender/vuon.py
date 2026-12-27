# Đồ vật sân vườn Hang Sóc: lò, cầu, giếng, hàng rào, đèn, ghế, xe bí, bù nhìn, thân cây... Dùng chung khối, chất liệu và cách nướng với hangsoc.py.
#   xem thử:  blender -b --factory-startup -P blender/vuon.py -- xem anh.png <tên | tat> [khoảng cách]
#   xuất:     blender -b --factory-startup -P blender/vuon.py -- xuat 2048   rồi   python3 blender/nen.py vuon
import math
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hangsoc as H  # noqa: E402
from hangsoc import B, DA, DO, GO, GO2, GO3, GO4, VANG, mai_hoi, o_banh, ong_khoi, pick, ro, rr  # noqa: E402
from khoi import Nhom, R, at, ball, beam, grid, lathe, nz  # noqa: E402
import bocu as X  # noqa: E402

pi, sin, cos = math.pi, math.sin, math.cos
ROM = ['#e0b04e', '#d19a3c', '#ecc566', '#c58f38']


def nhom(ten): k = Nhom(ten); k.O = at((H.GOC[ten], 0, 0)); k.T = k.O; return k


def xong(k): k.T = np.eye(4); return k


ong = X.ong


def vong_da(k, r, h0, hang, n, cao, sau=0.2, bo=lambda a, y: False, cols=DA):
    """Tường đá quây tròn: mỗi viên một khối lệch nhau."""
    for q in range(hang):
        for i in range(n):
            a = (i + 0.5 * (q % 2) + rr(0.12)) / n * 2 * pi; y = h0 + (q + 0.5) * cao
            if not bo(a, y): k.add(beam(2 * pi * r / n * (0.95 + rr(0.06)), cao * 0.98, sau, 0.045, 2, 0, 0.05), 'da', pick(cols), at((cos(a) * (r + rr(0.03)), y, sin(a) * (r + rr(0.03))), (rr(0.06), math.atan2(-cos(a), -sin(a)), rr(0.06))))


def bi_do(k, p, r, col='#e07a26', ry=0.0, mui=10):
    k.add(lathe([(r * a, r * b) for a, b in ((0.12, 0.05), (0.62, 0.0), (0.93, 0.28), (1.0, 0.62), (0.9, 1.0), (0.6, 1.26), (0.26, 1.27), (0.1, 1.17))], mui * 4, lambda a, i: r * 0.085 * (abs(sin(a * mui / 2)) ** 0.55 - 0.7) * (0.3 if i in (0, 7) else 1)), 'men', col, at(p, (rr(0.12), ry, rr(0.12))))
    k.add(ong([(0, r * 1.12, 0), (0.02 * r, r * 1.32, 0.02 * r), (0.16 * r, r * 1.52, 0.05 * r)], [r * 0.13, r * 0.085, r * 0.1], 7, 0.2), 'go', '#6f7f3a', at(p, (0, ry, 0)))


def cui(k, p, L=0.62, r=0.08, rot=(pi / 2, 0, 0), col=None): k.add(ong([(0, -L / 2, 0), (0, 0, 0), (0, L / 2, 0)], [r, r * 1.04, r * 0.97], 9, 0.12), 'go', col or pick(['#8a5a36', '#7a4d2e', '#9c6a40']), at(p, rot)); k.add(ong([(0, -L / 2 - 0.004, 0), (0, L / 2 + 0.004, 0)], [r * 0.84, r * 0.82], 9), 'go', '#dcae74', at(p, rot))


def da_sach(k, *a): n = len(k.mat); X.da_xay(k, *a); k.mat[n:] = ['dasach' if m == 'da' else m for m in k.mat[n:]]


def lo():
    """Lò đá vòm của bác Molly: hốc củi, vòm lửa, ống khói vuông, bánh nướng trên bệ, bàn con phủ khăn."""
    k = nhom('lo'); k.T = k.O @ at((-0.28, 0, -0.05)); w, d = 1.72, 1.2
    hoc = lambda x, y: abs(x) < 0.36 and y < 0.42 - 0.55 * x * x
    for q, ww, zz in ((0, w, 0), (1, d, pi / 2), (-1, d, -pi / 2)):
        T = at((q * w / 2, 0, 0 if q else d / 2), (0, zz, 0)); da_sach(k, T, ww, 0.6, 3, 6 if q == 0 else 4, X.DA_K, 0.16, hoc if q == 0 else None); k.add(H.huong(grid(lambda u, v: ((u - 0.5) * ww, v * 0.6, -0.05), 2, 2), (0, 0, 1)), 'ho', '#7a6c4e', T, vary=0)
    k.add(H.huong(grid(lambda u, v: ((u - 0.5) * 0.7, v * 0.44, d / 2 - 0.03), 2, 2), (0, 0, 1)), 'go', '#1c110a', vary=0); [cui(k, (-0.2 + (i % 3) * 0.2 + (i > 2) * 0.1, 0.09 + (i > 2) * 0.15, d / 2 - 0.02), 0.34, 0.085) for i in range(5)]
    for i in range(6): a, b = -w / 2 - 0.06 + i * (w + 0.12) / 6, -w / 2 - 0.06 + (i + 1) * (w + 0.12) / 6; k.add(ball(((b - a) * 0.53, 0.075, (d + 0.3) * 0.53), 2, 0.4, 0.04), 'dasach', pick(X.DA_K), at(((a + b) / 2, 0.64, 0.08)))
    # vòm: các hàng đá uốn theo vòm, mặt trước là cung đá quanh miệng lò
    Rv, zv = 0.72, 0.46
    for i in range(11):
        a = (i + 0.5) / 11 * pi
        for j in range(3): X_ = truc_(cos(a) * Rv, 0.7 + sin(a) * Rv * 1.02, zv - 0.14 - j * 0.32, a); k.add(ball((0.11, 0.115, 0.175), 2, 0.45, 0.05), 'dasach', pick(X.DA_K), X_)
    k.add(lathe([(0.0, -1.0), (0.68, -1.0), (0.7, 0.0), (0.0, 0.0)], 24), 'ho', '#7a6c4e', at((0, 0.7, zv - 0.02), (pi / 2, 0, 0)))
    for i in range(9): a = (i + 0.5) / 9 * pi; k.add(ball((0.1, 0.085, 0.09), 2, 0.5, 0.04), 'dasach', pick(['#cbbb90', '#c0af82']), truc_(cos(a) * 0.5, 0.72 + sin(a) * 0.5, zv + 0.03, a))
    k.add(H.huong(grid(lambda u, v: (cos(pi * u) * 0.43 * v, 0.7 + sin(pi * u) * 0.43 * v, zv + 0.015), 14, 3), (0, 0, 1)), 'phong', '#ff9a3c'); k.add(H.huong(grid(lambda u, v: (cos(pi * u) * 0.27 * v, 0.7 + sin(pi * u) * 0.27 * v * (1 + 0.25 * sin(u * 19)), zv + 0.025), 18, 2), (0, 0, 1)), 'den', '#ffb030', vary=0); [k.add(ball((0.075, 0.045, 0.05), 1, 0.8, 0.15), 'go', '#4a2a18', at((-0.22 + i * 0.11, 0.73, zv + 0.05), (0, rr(1), 0))) for i in range(5)]
    # ống khói vuông
    for y in range(3):
        for q in range(4): k.add(ball((0.215, 0.1, 0.1), 2, 0.42, 0.04), 'dasach', pick(X.DA_K), at((0, 1.42 + y * 0.17, -0.12), (0, q * pi / 2 + (y % 2) * 0.0, 0)) @ at((rr(0.02), 0, 0.15)))
    for q in range(4): k.add(ball((0.29, 0.075, 0.085), 2, 0.42, 0.03), 'dasach', '#c8b98e', at((0, 1.96, -0.12), (0, q * pi / 2, 0)) @ at((0, 0, 0.2)))
    k.add(beam(0.36, 0.02, 0.36, 0.0, 1), 'go', '#1c110a', at((0, 1.97, -0.12)))
    for x, z, s in ((-0.58, 0.6, 0.9), (-0.12, 0.66, 1.05), (0.34, 0.68, 0.85), (0.68, 0.56, 0.75)): banh_nuong(k, (x, 0.715, z), 0.17 * s, dan=s > 1)
    # bàn con phủ khăn, một chiếc bánh lớn
    k.T = k.O @ at((1.06, 0, 0.28)); [X.van(k, (-0.3, 0.52, -0.24 + i * 0.16), (0.3, 0.52, -0.24 + i * 0.16), 0.155, 0.06, pick(X.VAN)) for i in range(4)]
    for sx in (-1, 1):
        for sz in (-1, 1): X.van(k, (sx * 0.24, 0, sz * 0.24), (sx * 0.24, 0.5, sz * 0.24), 0.085, 0.085, X.CT, (1, 0, 0))
        X.van(k, (sx * 0.24, 0.16, -0.24), (sx * 0.24, 0.16, 0.24), 0.07, 0.05, X.CT2)
    k.add(H.huong(grid(lambda u, v: ((u - 0.5) * 0.5 - 0.06, 0.56 - max(0, v - 0.62) * 0.55, -0.2 + min(v, 0.62) * 0.83 + 0.012 * sin(u * 14) * (v > 0.62)), 12, 8), (0, 0.6, 1)), 'bao', '#c9d4dc', vary=0); banh_nuong(k, (0.0, 0.56, 0.0), 0.24, dan=True); return xong(k)


def cau():
    """Cầu đá cong: hai lan can con tiện, bốn trụ đèn, vòm đá bên dưới, dây thường xuân."""
    k = nhom('cau'); y = lambda t: 0.34 - t * t * 1.15; n = 9
    for i in range(13):
        for j in range(5): t = (i + 0.5) / 13 - 0.5; x = -0.56 + (j + 0.5 + (0.25 if i % 2 else -0.25)) * 0.225; k.add(ball((0.125, 0.05, 0.135), 2, 0.5, 0.05), 'dasach', pick(['#b0a377', '#a4976b', '#bcae82', '#988c63']), at((min(0.56, max(-0.56, x)), y(t) + 0.0, t * 3), (t * 0.75, rr(0.12), 0)), vary=0.08)
    k.add(H.huong(grid(lambda u, v: ((u - 0.5) * 1.24, y(v - 0.5) - 0.03, (v - 0.5) * 3), 2, 14), (0, 1, 0)), 'ho', '#6e6644', vary=0)
    for s in (-1, 1):
        # vòm đá và tường hông
        for i in range(11): a = (i + 0.5) / 11 * pi; k.add(ball((0.1, 0.135, 0.12), 2, 0.45, 0.05), 'dasach', pick(X.DA_K), at((s * 0.62, -0.62 + sin(a) * 0.72, cos(a) * 1.0), (pi / 2 - a if False else -(a - pi / 2) * 1.0, 0, 0)))
        G = grid(lambda u, v: (s * 0.6, (-0.62 + 0.72 * sin(pi * min(1, max(0, (u - 0.17) / 0.66))) if 0.17 < u < 0.83 else -0.62) * (1 - v) + (y(u - 0.5) + 0.02) * v, (u - 0.5) * 3), 26, 3); k.add(H.huong(G, (s, 0, 0)), 'dasach', '#9f9268', vary=0)
        # lan can
        Z = np.linspace(-0.47, 0.47, n + 1)
        for a, b in zip(Z[:-1], Z[1:]):
            for hh, w, h_ in ((0.09, 0.2, 0.1), (0.5, 0.23, 0.11)): p, q = np.array([s * 0.66, y(a) + hh, a * 3]), np.array([s * 0.66, y(b) + hh, b * 3]); k.add(ball((np.linalg.norm(q - p) * 0.525, h_ * 0.56, w * 0.54), 2, 0.4, 0.03), 'dasach', pick(X.DA_K), X.truc((p + q) / 2, q - p, (0, 1, 0)), vary=0.05)
        for i in range(11): t = (i + 0.5) / 11 * 0.92 - 0.46; k.add(lathe([(0.055, 0.12), (0.055, 0.16), (0.034, 0.2), (0.058, 0.29), (0.04, 0.38), (0.036, 0.41), (0.055, 0.46)], 9), 'dasach', '#b5a67a', at((s * 0.66, y(t), t * 3)))
        for e in (-1, 1):
            X.tru(k, (s * 0.7, -0.2, e * 1.5), 0.32, 1.02, '#b0a176', vat=0.02, mat='dasach'); k.add(ball((0.215, 0.06, 0.215), 2, 0.35, 0.02), 'dasach', '#c0b185', at((s * 0.7, 0.83, e * 1.5)))
            if not (s == -1 and e == -1): X.den_long(k, at((s * 0.7, 1.12, e * 1.5)), 1.28); k.add(lathe([(0.07, 0.87), (0.05, 0.9), (0.05, 0.93)], 8), 'vang', X.DONG, at((s * 0.7, 0, e * 1.5)))
        X.day_leo(k, [(s * 0.78, 0.78, 1.3 * s), (s * 0.79, 0.5, 1.15 * s), (s * 0.79, 0.2, 1.3 * s), (s * 0.79, -0.1, 1.1 * s)], 34, None, 0.08, None, None, (s, 0.2, 0.25), 0.11); X.day_leo(k, [(s * 0.76, 0.66, -0.4), (s * 0.78, 0.4, -0.7), (s * 0.78, 0.1, -0.9)], 24, None, 0.075, None, None, (s, 0.2, 0.1), 0.09)
    X.day_leo(k, [(-0.55, 0.72, 1.66), (-0.72, 0.4, 1.7), (-0.8, 0.05, 1.68)], 20, None, 0.08, None, None, (0, 0.2, 1), 0.1); return xong(k)


def long_den(k, T, s=1.0, treo=False):
    """Đèn bão khung sắt, kính vàng. T là đỉnh cột; treo thì có tay đòn."""
    if treo: k.add(ong([(0, -0.1, 0), (-0.02, 0.16, 0), (-0.12, 0.26, 0), (-0.26, 0.24, 0)], [0.02, 0.018, 0.016, 0.014], 6), 'sat', '#333333', T); T = T @ at((-0.26, -0.06, 0))
    q = T @ at((0, 0, 0), (0, 0.3, 0), s)
    k.add(lathe([(0.02, 0.3), (0.035, 0.27), (0.05, 0.25), (0.13, 0.2), (0.14, 0.185), (0.1, 0.18)], 12), 'sat', '#3a3230', q); k.add(lathe([(0.085, -0.03), (0.12, -0.02), (0.12, 0.0), (0.08, 0.01)], 12), 'sat', '#3a3230', q)
    k.add(lathe([(0.075, 0.0), (0.09, 0.05), (0.09, 0.14), (0.07, 0.19)], 12), 'den', '#ffd27a', q); [k.add(ong([(cos(a) * 0.098, -0.01, sin(a) * 0.098), (cos(a) * 0.104, 0.1, sin(a) * 0.104), (cos(a) * 0.09, 0.2, sin(a) * 0.09)], [0.009] * 3, 5), 'sat', '#2c2624', q) for a in (0.3, 1.87, 3.44, 5.0)]
    k.add(ong([(cos(a) * 0.04, 0.32 + sin(a) * 0.045, 0) for a in np.linspace(-0.6, pi + 0.6, 8)], [0.008] * 8, 5), 'sat', '#2c2624', q)


def gieng():
    """Giếng đá rêu, mái ngói gỗ đỏ, tay quay, xô gỗ."""
    k = nhom('gieng'); X.da_vong(k, 0.5, 0, 4, 11, 0.15, 0.2); X.da_vong(k, 0.52, 0.6, 1, 9, 0.17, 0.27); k.add(lathe([(0.43, 0.0), (0.43, 0.3), (0.0, 0.31)], 22), 'ho', '#4a4032'); k.add(vanh_trong(0.42, 0.3, 0.72), 'dasach', '#8d8468')
    for s in (-1, 1): X.tru(k, (s * 0.5, 0.6, 0), 0.155, 1.04, vat=0.05); X.van(k, (s * 0.5, 1.28, 0.05), (s * 0.5, 1.6, 0.36), 0.07, 0.07, X.CT, (1, 0, 0)); X.van(k, (s * 0.5, 1.28, -0.05), (s * 0.5, 1.6, -0.36), 0.07, 0.07, X.CT, (1, 0, 0))
    k.T = k.O @ at((0, 0, 0), (0, -pi / 2, 0)); return _mai_gieng(k)


def rao():
    """Hàng rào cọc nhọn gỗ sồi, trụ vuông hai đầu, cúc trắng dưới chân."""
    k = nhom('rao'); [X.tru(k, (x, -0.05, 0), 0.15, 0.73, '#a8642c') for x in (-0.7, 0.7)]
    for y in (0.2, 0.47): X.van(k, (-0.66, y, -0.045), (0.66, y, -0.045), 0.1, 0.055, '#a86028', (0, 0, 1), n=3)
    for i in range(5): coc(k, -0.46 + i * 0.23, 0.14, 0.64 + rr(0.03), pick(X.VAN))
    X.cum_hoa(k, (-0.6, 0, 0.14), '#fbf6ea', 3, 0.05, 0.12); X.cum_hoa(k, (0.62, 0, 0.13), '#fbf6ea', 3, 0.05, 0.12); return xong(k)


def song():
    """Rào chuồng ba thanh ngang xuyên cột vuông."""
    k = nhom('song'); X.tru(k, (-0.75, -0.05, 0), 0.2, 1.06, '#9c5c2c', vat=0.2)
    for y in (0.24, 0.52, 0.8): X.van(k, (-0.93, y + rr(0.02), 0.0), (0.72, y + rr(0.02), 0.0), 0.12, 0.085, pick(['#b26c32', '#a8622c', '#bb7638']), (0, 0, 1), n=4, wob=0.03)
    return xong(k)


def mang():
    """Máng gỗ đựng nước như trong bãi chăn bản cũ."""
    k = nhom('mang'); [X.van(k, (-0.62, 0.36, s * 0.2), (0.62, 0.36, s * 0.2), 0.3, 0.06, None, (0, 0.25, s), n=3) for s in (-1, 1)]; [X.van(k, (s * 0.6, 0.36, -0.2), (s * 0.6, 0.36, 0.2), 0.32, 0.07, X.CT, (1, 0, 0)) for s in (-1, 1)]
    for sx in (-1, 1):
        for sz in (-1, 1): X.van(k, (sx * 0.5, 0, sz * 0.2), (sx * 0.5, 0.36, sz * 0.24), 0.09, 0.09, X.CT2, (1, 0, 0))
    k.add(beam(1.16, 0.03, 0.36, 0.0, 6), 'nuoc', '#63a9c8', at((0, 0.43, 0))); return xong(k)


def den():
    """Cột đèn sắt uốn cổ thiên nga, đèn lồng vàng."""
    k = nhom('den'); cot_den(k, (0, 0, 0), 1.62, 0.2, 1.25); X.da_vong(k, 0.13, 0, 1, 6, 0.09, 0.14); return xong(k)


def ghe():
    """Ghế băng gỗ lưng lượn, hai đầu đá chạm có rêu, cột đèn phía sau."""
    k = nhom('ghe')
    for s in (-1, 1):
        # mặt bên đá: đường bao nhìn từ hông (z, y)
        P = [(0.29, 0.0), (0.31, 0.1), (0.27, 0.22), (0.31, 0.36), (0.28, 0.44), (0.16, 0.44), (0.02, 0.45), (-0.1, 0.54), (-0.15, 0.7), (-0.22, 0.75), (-0.29, 0.71), (-0.26, 0.5), (-0.24, 0.3), (-0.29, 0.12), (-0.27, 0.0), (-0.14, 0.0), (-0.08, 0.13), (0.06, 0.15), (0.14, 0.08), (0.16, 0.0)]; m = len(P); d = 0.065; cz, cy = 0.02, 0.35
        V = [(x, cy + (y - cy) * q, cz + (z - cz) * q) for x, q in ((-d, 0.93), (-d * 0.7, 1.0), (d * 0.7, 1.0), (d, 0.93)) for z, y in P]; F = [[i * m + j, i * m + (j + 1) % m, (i + 1) * m + (j + 1) % m, (i + 1) * m + j] for i in range(3) for j in range(m)] + [list(range(m))[::-1], [3 * m + j for j in range(m)]]
        VF = (V, F); v = sum(np.dot(V[f[0]], np.cross(V[f[i]], V[f[i + 1]])) for f in F[:60] for i in range(1, len(f) - 1)); k.add((V, F if v > 0 else [f[::-1] for f in F]), 'dasach', '#8f8660', at((s * 0.68, 0, 0)), vary=0.03)
        k.add(ong([(cos(a) * (0.03 + a * 0.009) + 0, 0.33 + sin(a) * (0.03 + a * 0.009), -cos(a) * 0 + 0.0) for a in np.linspace(0, 8.5, 14)], 0.012, 5), 'dasach', '#a09769', at((s * 0.68 + 0.07, -0.08, 0.12), (0, pi / 2, 0)))
    for i in range(4): X.van(k, (-0.66, 0.34, 0.24 - i * 0.125), (0.66, 0.34, 0.24 - i * 0.125), 0.115, 0.05, pick(['#c07a34', '#b56f2c', '#c9853e']), n=4)
    for j, (y, w) in enumerate(((0.45, 0.085), (0.56, 0.1))): X.van(k, (-0.66, y, -0.2 - j * 0.025), (0.66, y, -0.2 - j * 0.025), w, 0.05, '#bf7832', (0, 0.2, 1), n=4)
    V, F = grid(lambda u, v: ((u - 0.5) * 1.34, 0.63 + v * (0.07 + 0.12 * sin(pi * u) ** 1.5), -0.235 - v * 0.03), 12, 1); W = V + [(x, y, z - 0.05) for x, y, z in V]; n = len(V); G = [f for f in F] + [[i + n for i in f][::-1] for f in F] + [[13 + i, 14 + i, n + 14 + i, n + 13 + i][::1] for i in range(12)] + [[i + 1, i, n + i, n + i + 1] for i in range(12)]; k.add((W, G), 'go', '#c17a34')
    k.T = k.O @ at((0.72, 0, -0.3), (0, 0.1, 0)); cot_den(k, (0, 0, 0), 1.42, 0.17, 1.15); return xong(k)


def xebi():
    """Xe kéo chở rơm, giỏ táo và bí; càng xe quay sang trái."""
    k = nhom('xebi'); k.T = k.O; L, w, h, y0 = 1.36, 0.8, 0.42, 0.42
    for i in range(5): X.van(k, (-L / 2, y0, -w / 2 + (i + 0.5) * w / 5), (L / 2, y0, -w / 2 + (i + 0.5) * w / 5), w / 5, 0.05)
    for s in (-1, 1):
        for q in range(3): X.van(k, (-L / 2 - 0.03, y0 + 0.07 + q * 0.14, s * w / 2), (L / 2 + 0.03, y0 + 0.07 + q * 0.14, s * w / 2), 0.14, 0.05, pick(['#a2602a', '#ab672e', '#985826']), (0, 0, s), n=4); X.van(k, (s * L / 2, y0 + 0.07 + q * 0.14, -w / 2), (s * L / 2, y0 + 0.07 + q * 0.14, w / 2), 0.14, 0.05, pick(['#a2602a', '#ab672e', '#985826']), (s, 0, 0), n=2)
        X.van(k, (-L / 2 - 0.03, y0 + 0.48, s * w / 2), (L / 2 + 0.03, y0 + 0.48, s * w / 2), 0.08, 0.05, '#b06c30', n=4); X.van(k, (s * L / 2, y0 + 0.48, -w / 2), (s * L / 2, y0 + 0.48, w / 2), 0.08, 0.05, '#b06c30')
        X.van(k, (-L / 2 - 0.62, y0 - 0.16, s * 0.3), (0.3, y0 - 0.04, s * 0.3), 0.085, 0.085, '#a8642c'); X.dai(k, 0.052, 0, 0.05, '#7f7d7c', at((-L / 2 - 0.52, y0 - 0.15, s * 0.3), (0, 0, pi / 2)), 0.012, 8); k.add(ong([(-L / 2 - 0.52, y0 - 0.2 - 0.04 * (1 - cos(a)), s * 0.3 + 0.035 * sin(a)) for a in np.linspace(0, 2 * pi, 9)], 0.009, 5), 'sat', '#7f7d7c')
        X.banh_xe(k, at((0.26, 0.4, s * (w / 2 + 0.12)), (s * pi / 2, 0, 0)), 0.4, 10)
    X.van(k, (-L / 2 - 0.34, y0 - 0.1, -0.42), (-L / 2 - 0.34, y0 - 0.1, 0.42), 0.09, 0.05, '#b06c30'); X.van(k, (0.26, 0.4, -w / 2 - 0.1), (0.26, 0.4, w / 2 + 0.1), 0.08, 0.08, X.SAM)
    X.bo_rom(k, at((0.16, y0 + 0.3, -0.12), (0, 0.12, 0)), 0.66, 0.42, 0.46); X.bo_rom(k, at((0.12, y0 + 0.7, -0.12), (0, -0.06, 0.05)), 0.66, 0.4, 0.44); X.bo_rom(k, at((0.0, y0 + 0.4, 0.24), (0, 0.05, 0)), 0.52, 0.26, 0.24, 1)
    X.gio(k, (-0.45, y0 + 0.34, -0.06), 0.22, 0.28, trong='tao'); X.bi(k, (0.5, y0 + 0.4, 0.16), 0.18, '#e2701e', 0.5); return xong(k)


def _keo(x, y, z): M = np.eye(4); M[0, 0], M[1, 1], M[2, 2] = x, y, z; return M


def bunhin():
    """Bù nhìn mặt bao tải, mũ phù thủy nâu vá, áo ghi lê kẻ ô, quả bí to bên chân."""
    k = nhom('bunhin'); X.tru(k, (-0.16, -0.05, 0), 0.13, 0.95, X.CT2, vat=0.05); k.T = k.O @ at((-0.16, 0.06, 0), (0, 0, 0.03)) @ _keo(1.22, 0.98, 1.15)
    k.add(lathe([(0.24, 0.62), (0.245, 0.66), (0.22, 0.8), (0.225, 1.0), (0.2, 1.14), (0.1, 1.2)], 20, lambda a, i: 0.016 * sin(a * 6) * (i < 2)), 'bao', '#ead9b4', vary=0.02); k.add(lathe([(0.215, 0.72), (0.245, 0.74), (0.232, 0.86), (0.236, 1.0), (0.215, 1.12), (0.14, 1.185)], 22), 'tartan', '#4f5a20', vary=0.0)
    X.van(k, (0, 0.73, 0.235), (0, 1.12, 0.2), 0.05, 0.014, '#ead9b4', (0, 0, 1), 'bao'); [k.add(ball((0.02, 0.02, 0.012), 1), 'vang', '#e2a637', at((0.0, y, 0.25))) for y in (0.8, 0.9, 1.0)]
    for i in range(30): a = i / 30 * 2 * pi; X.ria_rom(k, (cos(a) * 0.2, 0.64, sin(a) * 0.2), (cos(a) * 0.35, -1, sin(a) * 0.35), 0.17 + R.random() * 0.07, 0.022)
    for s, dx, dy in ((-1, -0.52, -0.16), (1, 0.48, 0.2)):
        a, b = np.array([s * 0.17, 1.08, 0.0]), np.array([dx, 1.08 + dy, 0.05]); k.add(ong([a, a * 0.5 + b * 0.5 + [0, -0.01, 0], b * 0.86 + a * 0.14, b], [0.085, 0.092, 0.1, 0.075], 12, 0.12), 'bao', '#ead9b4', vary=0.02); X.dai(k, 0.07, 0, 0.05, '#8a5a2c', X.truc(b, (0, 0.3, 1), b - a), 0.012, 12, 'bao'); d = (b - a) / np.linalg.norm(b - a)
        for i in range(20): X.ria_rom(k, b + np.array([rr(0.05), rr(0.05), rr(0.05)]), d + np.array([rr(0.3), rr(1.4), rr(1.4)]), 0.15 + R.random() * 0.09, 0.02)
    for i in range(18): a = i / 18 * 2 * pi; X.ria_rom(k, (cos(a) * 0.09, 1.2, sin(a) * 0.09), (cos(a), -0.35 + rr(0.3), sin(a)), 0.13, 0.024, '#c89a52')
    k.add(ball((0.215, 0.205, 0.19), 3, 0.9, 0.03), 'bao', '#d9a55c', at((0, 1.36, 0))); [k.add(lathe([(0.0, 0.012), (0.04, 0.012), (0.048, 0.0), (0.04, -0.01)], 12), 'men', '#5a3420', at((s * 0.075, 1.385, 0.178 - abs(s) * 0.004), (pi / 2, 0, s * -0.3))) for s in (-1, 1)]; k.add(ball((0.024, 0.02, 0.02), 1), 'bao', '#b8792e', at((0, 1.335, 0.19)))
    k.add(ong([(-0.1, 1.285, 0.15), (-0.045, 1.255, 0.172), (0.03, 1.255, 0.174), (0.1, 1.3, 0.148)], 0.008, 5), 'bao', '#4a2618'); [k.add(ong([(x, 1.238 + abs(x) * 0.25, 0.178 - abs(x) * 0.22), (x, 1.282 + abs(x) * 0.25, 0.176 - abs(x) * 0.22)], 0.006, 4), 'bao', '#4a2618') for x in (-0.07, -0.02, 0.03, 0.075)]
    for i in range(26): a = i / 26 * 2 * pi; X.ria_rom(k, (cos(a) * 0.17, 1.48, sin(a) * 0.16), (cos(a) * 0.7, -1, sin(a) * 0.6), 0.14 + R.random() * 0.08, 0.02) if sin(a) < 0.75 else None
    k.T = k.T @ at((0, 1.545, -0.02), (-0.16, 0, 0.1)); C6 = '#6b3d26'; k.add(lathe([(0.17, 0.02), (0.31, -0.01), (0.335, 0.0), (0.31, 0.022), (0.17, 0.045)], 30, lambda a, i: 0.018 * sin(a * 3 + 1) * (0 < i < 4)), 'bao', C6)
    C = [(0, 0.0, 0, 0.2), (0, 0.12, 0, 0.17), (-0.01, 0.24, 0, 0.13), (-0.05, 0.35, 0, 0.1), (-0.14, 0.42, 0.01, 0.075), (-0.24, 0.41, 0.02, 0.05), (-0.31, 0.35, 0.03, 0.02)]; k.add(ong([c[:3] for c in C], [c[3] for c in C], 18, 0.08, 6), 'bao', C6); k.add(lathe([(0.193, 0.03), (0.21, 0.035), (0.2, 0.09), (0.18, 0.095)], 24), 'bao', '#4a2a1c'); k.add(X.vanh([(0.026, -0.008), (0.045, -0.008), (0.045, 0.008), (0.026, 0.008)], 4), 'sat', X.DONG, at((0.03, 0.062, 0.2), (pi / 2, 0.78, 0)))
    k.add(beam(0.1, 0.012, 0.09, 0.004, 2), 'bao', '#a8743a', at((0.05, 0.24, 0.115), (pi / 2 - 0.3, 0, 0.2))); [X.ria_rom(k, (-0.3, 0.35, 0.03), (-1 + rr(0.8), -0.5 + rr(1.2), rr(0.8)), 0.12, 0.018) for _ in range(9)]
    k.T = k.O; X.bi(k, (0.42, -0.01, 0.1), 0.35, '#dc6c18', 0.4, 11); return xong(k)


def da():
    """Ô đường lát đá cuội phẳng."""
    k = nhom('da')
    for x, z, a, b in ((-0.3, -0.29, 0.22, 0.2), (0.2, -0.31, 0.24, 0.18), (0.0, 0.03, 0.2, 0.15), (-0.36, 0.06, 0.14, 0.14), (0.37, 0.02, 0.15, 0.15), (-0.27, 0.34, 0.23, 0.15), (0.24, 0.31, 0.24, 0.17)): k.add(ball((a, 0.055, b), 2, 0.5, 0.08, 1.6), 'dasach', pick(['#b3a67c', '#a79a70', '#beb087', '#9b8f66']), at((x, 0.012, z), (0, rr(0.3), 0)), vary=0.06)
    return xong(k)


def bi():
    """Ba quả bí khắc mặt cười rực lửa như cổng Halloween bản cũ."""
    k = nhom('bi'); mat_bi(k, (-0.06, 0, 0.1), 0.33, 0.1); mat_bi(k, (0.42, 0, -0.04), 0.25, 0.35, 9); X.bi(k, (-0.46, 0, -0.14), 0.22, '#d8671a', 2.0, 9); return xong(k)


def tong():
    """Máy ép táo và hai thùng ong mái xanh, mái vàng, mật chảy, hoa táo."""
    k = nhom('tong')
    for s in (-1, 1): X.tru(k, (-0.4 + s * 0.27, 0, -0.06), 0.11, 1.08, '#a05e2b', vat=0.2); X.van(k, (-0.4 + s * 0.27, 0.04, -0.24), (-0.4 + s * 0.27, 0.04, 0.14), 0.12, 0.08, X.CT2)
    X.van(k, (-0.67, 0.92, -0.06), (-0.13, 0.92, -0.06), 0.12, 0.13, '#b06c30'); k.add(ong([(-0.4, 0.8, -0.06), (-0.4, 1.2, -0.06)], 0.028, 9), 'sat', '#77787e'); X.dai(k, 0.03, 1.16, 0.06, '#6a6b70', at((-0.4, 0, -0.06)), 0.02, 8); k.add(ong([(-0.4, 1.19, -0.06), (-0.2, 1.22, -0.02), (-0.18, 1.3, -0.02), (-0.17, 1.33, -0.02)], 0.018, 6), 'sat', '#6a6b70'); k.add(ong([(-0.17, 1.33, -0.02), (-0.03, 1.36, 0.0)], [0.028, 0.034], 8), 'go', X.CT)
    k.T = k.O @ at((-0.4, 0.26, -0.05)); k.add(lathe([(0.2, 0), (0.215, 0.2), (0.205, 0.46), (0.175, 0.46), (0.17, 0.38), (0.0, 0.38)], 28, lambda a, i: 0.005 * (1 if int(a * 14 / 2 / pi + 0.01) % 2 else -1)), 'go', '#a9662e', None, grain=1); [X.dai(k, r_, y, 0.04, '#7a7b80') for r_, y in ((0.206, 0.06), (0.214, 0.22), (0.211, 0.38))]; [X.tao(k, (cos(i * 2.4) * 0.036 * math.sqrt(i) * 1.6, 0.45 + (i < 3) * 0.03, sin(i * 2.4) * 0.036 * math.sqrt(i) * 1.6), 0.052) for i in range(10)]
    k.T = k.O; k.add(lathe([(0.24, 0.24), (0.26, 0.26), (0.26, 0.3), (0.2, 0.3)], 24), 'sat', '#6a6b70', at((-0.4, 0, -0.05))); k.add(lathe([(0.22, 0.0), (0.2, 0.24)], 12), 'go', X.CT2, at((-0.4, 0, -0.05)))
    for x, z, h, c, cs in ((0.2, -0.26, 0.0, '#4f9ac4', ['#4a93bf', '#549dc9', '#428ab4']), (0.6, -0.04, -0.02, '#eab02c', ['#e09c18', '#e8a826', '#d49014'])):
        k.T = k.O @ at((x, h, z)); [X.van(k, (sx * 0.12, 0, sz * 0.1), (sx * 0.12, 0.2, sz * 0.1), 0.055, 0.055, X.CT, (1, 0, 0)) for sx in (-1, 1) for sz in (-1, 1)]
        for q in range(3): k.add(beam(0.34 - (q == 2) * 0.02, 0.145, 0.3, 0.014, 2, 0.004, 0.006), 'go', pick(['#d08a44', '#c98040', '#d69450']), at((0, 0.26 + q * 0.15, 0)))
        k.add(([(-0.16, 0.62, 0.145), (0.16, 0.62, 0.145), (0, 0.79, 0.145), (-0.16, 0.62, -0.145), (0.16, 0.62, -0.145), (0, 0.79, -0.145)], [[0, 1, 2], [4, 3, 5]]), 'go', '#c98040'); L = math.hypot(0.24, 0.24)
        for sd in (-1, 1): X.vien(k, (0, 0.86, -0.22), (0, 0.86, 0.22), (sd * 0.26, 0.63, 0.23), (sd * 0.26, 0.63, -0.23), 0.045, cs[0], 'son', gd=(sd, 1, 0))
        X.van(k, (-0.12, 0.235, 0.2), (0.12, 0.235, 0.2), 0.1, 0.03, X.CT); k.add(ball((0.035, 0.03, 0.01), 1), 'go', '#2a160c', at((0, 0.56, 0.15))); k.add(ball((0.045, 0.02, 0.018), 1), 'men', '#f0a818', at((0.02, 0.53, 0.155))); k.add(ong([(0.03, 0.53, 0.157), (0.032, 0.42, 0.16)], [0.02, 0.012], 6), 'men', '#f0a818'); k.add(ong([(-0.02, 0.53, 0.157), (-0.02, 0.47, 0.16)], [0.014, 0.01], 6), 'men', '#f0a818'); k.add(ong([(-0.03, 0.245, 0.24), (-0.03, 0.17, 0.255)], [0.026, 0.014], 6), 'men', '#f0a818')
    k.T = k.O; k.add(lathe([(0.06, 0), (0.1, 0.05), (0.112, 0.13), (0.09, 0.2), (0.06, 0.235), (0.07, 0.275), (0.05, 0.27)], 18), 'vang', '#c27c44', at((-0.52, 0, 0.27))); k.add(ong([(-0.58, 0.25, 0.27), (-0.68, 0.24, 0.28), (-0.67, 0.13, 0.28), (-0.61, 0.09, 0.27)], 0.014, 6), 'vang', '#c27c44')
    [X.tao(k, p, 0.065) for p in ((-0.68, 0.06, 0.12), (-0.62, 0.06, 0.4), (-0.3, 0.06, 0.36))]
    for x, z in ((-0.12, 0.33), (0.08, 0.36), (-0.74, 0.02)):
        for i in range(9): X.canh(k, at((x + rr(0.2), 0.02 + R.random() * 0.12, z + rr(0.1)), (rr(1), rr(6), 0.5)), 0.09, 0.05, pick(X.LA)); X.hoa(k, (x + rr(0.24), 0.09 + R.random() * 0.12, z + 0.04 + rr(0.1)), '#fbe6e4', 0.042, 5, '#d98a3a', (rr(0.5), 0.7, 0.7)) if i < 6 else None
    return xong(k)


def bon():
    """Chậu gốm đan như chậu trước nhà kính bản cũ; hoa lá do game vẽ."""
    k = nhom('bon'); k.add(lathe([(0.24, 0), (0.27, 0.06), (0.33, 0.3), (0.355, 0.32), (0.36, 0.39), (0.33, 0.4), (0.31, 0.33), (0.0, 0.33)], 28), 'men', '#b4622e'); X.dai(k, 0.29, 0.13, 0.045, '#8f4a20', None, 0.018, 28, 'men'); k.add(ball((0.31, 0.06, 0.31), 2, 1, 0.2, 4), 'ho', '#4f3018', at((0, 0.34, 0))); return xong(k)


def goc():
    """Gốc cây chẻ củi, rìu cán gỗ cắm nghiêng, củi bổ sẵn."""
    k = nhom('goc'); k.add(ong([(0, -0.05, 0), (0, 0.08, 0), (0.01, 0.25, 0), (0.01, 0.4, 0)], [0.42, 0.33, 0.3, 0.31], 18, 0.14, 2), 'go', '#7c4c28', grain=0); k.add(lathe([(0.285, 0.39), (0.28, 0.412), (0.0, 0.415)], 22), 'go', '#d9a55e', at((0.01, 0, 0))); [k.add(X.vanh([(r_, 0.41), (r_ + 0.014, 0.41), (r_ + 0.012, 0.419), (r_, 0.419)], 22), 'go', '#b67c3e', at((0.01, 0, 0))) for r_ in (0.08, 0.15, 0.22)]
    for a in (0.5, 2.3, 4.1, 5.4): k.add(ong([(cos(a) * 0.22, 0.12, sin(a) * 0.22), (cos(a) * 0.42, 0.03, sin(a) * 0.42), (cos(a) * 0.58, -0.04, sin(a) * 0.58)], [0.1, 0.07, 0.03], 8, 0.15), 'go', '#7c4c28')
    k.T = k.O @ at((0.02, 0.43, 0.03), (0.1, 0.5, -0.8)); k.add(ong([(0, 0, 0), (0.03, 0.3, 0), (0.0, 0.62, 0), (-0.03, 0.72, 0)], [0.03, 0.028, 0.03, 0.038], 8), 'go', '#c07c3a'); k.add(([(-0.05, 0.08, 0.035), (0.07, 0.08, 0.035), (0.19, 0.14, 0.004), (0.19, -0.12, 0.004), (0.07, -0.05, 0.035), (-0.05, -0.05, 0.035), (-0.05, 0.08, -0.035), (0.07, 0.08, -0.035), (0.19, 0.14, -0.004), (0.19, -0.12, -0.004), (0.07, -0.05, -0.035), (-0.05, -0.05, -0.035)], [[5, 4, 3, 2, 1, 0], [6, 7, 8, 9, 10, 11]] + [[i, (i + 1) % 6, (i + 1) % 6 + 6, i + 6] for i in range(6)]), 'sat', '#8b9098'); k.T = k.O
    cui(k, (-0.5, 0.09, 0.36), 0.5, 0.09, (pi / 2, 0, 0.6)); cui(k, (-0.32, 0.09, 0.52), 0.46, 0.08, (pi / 2, 0, -0.4)); cui(k, (0.5, 0.08, 0.38), 0.44, 0.08, (pi / 2, 0, 1.1)); return xong(k)


def cay():
    """Thân cây táo: rễ, hốc cây, cành vươn tới các chùm lá."""
    k = nhom('cay'); v = '#8a6142'; k.add(ong([(0, -0.08, 0), (0, 0.12, 0), (0.03, 0.45, 0), (-0.02, 0.85, 0.02), (0.02, 1.25, 0.03), (0, 1.7, 0.03)], [0.27, 0.19, 0.145, 0.125, 0.12, 0.07], 16, 0.24, 2.2), 'go', v)
    for a, L in ((0.4, 0.5), (1.7, 0.46), (2.9, 0.52), (4.2, 0.42), (5.4, 0.48)): k.add(ong([(cos(a) * 0.1, 0.17, sin(a) * 0.1), (cos(a) * 0.27, 0.05, sin(a) * 0.27), (cos(a) * L, -0.05, sin(a) * L)], [0.1, 0.066, 0.025], 9, 0.2), 'go', v)
    for P, r0 in (([(0.02, 1.0, 0.02), (0.24, 1.2, 0.08), (0.44, 1.42, 0.16), (0.56, 1.62, 0.2)], 0.075), ([(0, 1.1, 0), (-0.22, 1.28, -0.06), (-0.42, 1.52, -0.15), (-0.5, 1.72, -0.2)], 0.07), ([(0.0, 1.45, 0.03), (-0.05, 1.8, 0.06), (-0.12, 2.2, 0.1)], 0.066), ([(0.03, 0.95, 0.05), (0.07, 1.15, 0.26), (0.1, 1.4, 0.45)], 0.06)): k.add(ong(P, [r0 * (1 - 0.62 * i / (len(P) - 1)) for i in range(len(P))], 9, 0.16), 'go', v)
    k.add(ball((0.06, 0.085, 0.03), 2), 'go', '#2a180e', at((0.03, 0.62, 0.135), (0.05, 0.2, 0)))
    return xong(k)


def vanh_trong(r, y0, y1, n=22):
    V = [(r * cos(j / n * 2 * pi), y, r * sin(j / n * 2 * pi)) for y in (y0, y1) for j in range(n)]; return V, [[j, (j + 1) % n, n + (j + 1) % n, n + j] for j in range(n)]


def _mai_gieng(k):
    # trong khung này trục x là nóc mái
    k.T = k.O; dai, rong, cao = 1.42, 0.56, 0.44; y0 = 1.56; L = math.hypot(rong, cao)
    for sd in (-1, 1): X.lop_van(k, (-dai / 2, y0 + cao, 0), (1, 0, 0), (0, -cao, sd * rong), dai, L, 4, 6, X.NGOI_DO, t=0.045)
    vong = lambda x: 0.1 * (2 * x / dai) ** 2; [X.van(k, (a, y0 + cao + 0.06 + vong(a), 0), (b, y0 + cao + 0.06 + vong(b), 0), 0.17, 0.1, '#b9682c', n=1) for a, b in ((-0.8, -0.27), (-0.29, 0.29), (0.27, 0.8))]
    for x in (-0.62, 0.62):
        for sd in (-1, 1): X.van(k, (x, y0 + cao - 0.03, 0), (x, y0 + 0.02, sd * (rong - 0.04)), 0.09, 0.09, X.CT, (1, 0, 0))
        X.van(k, (x, y0 + 0.08, -0.46), (x, y0 + 0.08, 0.46), 0.08, 0.09, X.CT); X.van(k, (x, y0 + 0.08, 0), (x, y0 + cao - 0.05, 0), 0.08, 0.08, X.CT, (1, 0, 0))
    k.add(ong([(-0.62, 1.3, 0), (0, 1.3, 0), (0.7, 1.3, 0)], [0.05, 0.055, 0.05], 10, 0.05), 'go', X.CT); [k.add(X.vanh([(0.05, -0.018), (0.075, -0.012), (0.075, 0.012), (0.05, 0.018)], 14), 'rom', '#c99a52', at((-0.15 + i * 0.034, 1.3, 0), (0, 0, pi / 2 + rr(0.1)))) for i in range(9)]
    k.add(ong([(0.7, 1.3, 0), (0.8, 1.3, 0), (0.8, 1.3, 0.02), (0.82, 1.1, 0.1), (0.82, 1.1, 0.12)], 0.026, 7), 'sat', '#6a625c'); k.add(ong([(0.8, 1.1, 0.1), (1.0, 1.1, 0.1)], 0.035, 8), 'go', X.CT2)
    k.add(ong([(0.0, 1.26, 0.05), (0.0, 0.96, 0.06)], 0.016, 6), 'rom', '#c99a52'); k.T = k.O @ at((0, 0.66, 0.06), (0, 0.4, 0.05)); xo(k); k.T = k.O; return xong(k)


def xo(k, s=1.0):
    """Xô gỗ ghép thanh, hai đai sắt."""
    k.add(lathe([(0.115 * s, 0), (0.15 * s, 0.24 * s), (0.125 * s, 0.24 * s), (0.105 * s, 0.1 * s), (0.0, 0.1 * s)], 24, lambda a, i: 0.004 * (1 if int(a * 12 / 2 / pi + 0.01) % 2 else -1)), 'go', '#a4632e', None, grain=1); [X.dai(k, r_ * s, y * s, 0.03 * s, '#7c7a78') for r_, y in ((0.126, 0.05), (0.147, 0.2))]
    k.add(ong([(cos(a) * 0.145 * s, (0.22 + sin(a) * 0.15) * s, 0) for a in np.linspace(0, pi, 9)], 0.01 * s, 5), 'sat', '#4d4b4e')


def coc(k, x, w, h, c, mat='go', z=0.02, y0=0.05):
    """Một thanh rào đầu nhọn, vát cạnh."""
    t, e = 0.055, 0.016; L = lambda q, zz: [(-w / 2 + q, y0 + q, zz), (w / 2 - q, y0 + q, zz), (w / 2 - q, h - w * 0.55, zz), (0, h - q * 1.2, zz), (-w / 2 + q, h - w * 0.55, zz)]; V = L(e, z + t) + L(0, z + t - e) + L(0, z); F = [[0, 1, 2, 3, 4], [14, 13, 12, 11, 10]] + [[q * 5 + (j + 1) % 5, q * 5 + j, q * 5 + 5 + j, q * 5 + 5 + (j + 1) % 5] for q in (0, 1) for j in range(5)]
    k.add((V, F, [(b, a, c_) for a, b, c_ in V]), mat, c, at((x, 0, 0), (0, 0, rr(0.03))))


def cot_den(k, p, h, R_, s=1.0, sat='#4a3a34'):
    P = [(p[0], p[1], p[2]), (p[0], p[1] + h * 0.5, p[2]), (p[0], p[1] + h - R_, p[2])] + [(p[0] + R_ * (1 - cos(a)), p[1] + h - R_ + sin(a) * R_, p[2]) for a in np.linspace(0.3, pi + 0.5, 9)]
    k.add(ong(P, [0.034] * 3 + [0.03] * 6 + [0.026, 0.022, 0.016], 9), 'sat', sat); k.add(lathe([(0.075, 0), (0.08, 0.05), (0.05, 0.12), (0.045, 0.3), (0.06, 0.33), (0.045, 0.37), (0.034, 0.4)], 12), 'sat', sat, at(p)); q = P[-2]; k.add(ong([(q[0], q[1], q[2]), (q[0], q[1] - 0.05, q[2])], 0.01, 5), 'sat', sat); X.den_long(k, at((q[0], q[1] - 0.05 - 0.29 * s, q[2])), s)


def truc_(x, y, z, a): return at((x, y, z), (0, 0, a - pi / 2))


def banh_nuong(k, p, r, dan=False, T=None):
    """Bánh nướng viền gợn, mặt đan lưới."""
    M = at(p) if T is None else T @ at(p); k.add(lathe([(r * 0.72, 0), (r * 0.95, r * 0.28), (r * 1.06, r * 0.34), (r * 1.04, r * 0.46), (r * 0.84, r * 0.48), (r * 0.5, r * 0.62), (0.0, r * 0.66)], 28, lambda a, i: r * 0.05 * sin(a * 14) * (1 < i < 4)), 'banh', '#d98a3d', M)
    if dan: [k.add(ong([(s * r * 0.8 * t if q else o * r, r * (0.68 - 0.16 * t * t - 0.1 * o * o) + 0.004, o * r if q else r * 0.8 * t) for t in np.linspace(-0.95, 0.95, 5) for s in (1,)], r * 0.055, 5), 'banh', '#e0a04a', M @ at((0, 0, 0), (0, 0.78, 0))) for q in (0, 1) for o in (-0.45, 0, 0.45)]


def mat_bi(k, p, r, ry=0.0, mui=11, T=None):
    X.bi(k, p, r, '#e27018', ry, mui, T); M = (np.eye(4) if T is None else T) @ at(p, (0, ry, 0))
    def manh(P):
        # P là đa giác (x, y) theo bán kính, dán lên mặt cong
        q = lambda x, y, e: (x * r, y * r, math.sqrt(max(0.02, 1 - x * x)) * r * (0.985 + e) * (1 - 0.32 * max(0, abs(y - 0.72) - 0.3))); n = len(P); c = (sum(x for x, _ in P) / n, sum(y for _, y in P) / n); L = []
        for i in range(n): a, b = P[i], P[(i + 1) % n]; L += [a, ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)]
        n = len(L); V = [q(x, y, 0.03) for x, y in L] + [q(*c, 0.03)]; k.add(H.huong((V, [[i, (i + 1) % n, n] for i in range(n)]), (0, 0, 1)), 'den', '#ffc23a', M, vary=0)
        W = [q(c[0] + (x - c[0]) * 1.22, c[1] + (y - c[1]) * 1.22, 0.012) for x, y in L] + [q(*c, 0.012)]; k.add(H.huong((W, [[i, (i + 1) % n, n] for i in range(n)]), (0, 0, 1)), 'men', '#8a3208', M, vary=0)
    for s in (-1, 1): manh([(s * 0.14, 0.82), (s * 0.5, 0.88), (s * 0.42, 1.12), (s * 0.2, 0.98)])
    manh([(-0.07, 0.68), (0.07, 0.68), (0, 0.82)]); manh([(-0.58, 0.6), (-0.4, 0.46), (-0.3, 0.54), (-0.2, 0.4), (-0.06, 0.48), (0.06, 0.36), (0.2, 0.4), (0.3, 0.54), (0.4, 0.46), (0.58, 0.6), (0.34, 0.32), (0, 0.22), (-0.34, 0.32)][::1])


TEN = ('lo', 'cau', 'gieng', 'rao', 'song', 'mang', 'den', 'ghe', 'xebi', 'bunhin', 'da', 'bi', 'tong', 'bon', 'goc', 'cay')
H.GOC = {n: 6.0 * (i + 1) for i, n in enumerate(TEN)}
H.XOAY = {'cau': 0.06, 'xebi': 0.75, 'bunhin': 0.12, 'lo': -0.3}
H.GIU = {'rao', 'song', 'den', 'ghe', 'da', 'bi', 'tong', 'bon', 'goc', 'cay'}
H.NHOM = tuple((n, globals()[n]) for n in TEN)
H.CHE = H.AO = {n: [n] for n in TEN}
H.XEM = {**{n: [n] for n in TEN}}
H.RA = 'nuong-vuon'
H.GOC_MAU = {**{n: -pi / 4 for n in ('rao', 'ghe', 'xebi', 'song', 'mang', 'gieng', 'cau')}, 'bunhin': 0.0, 'den': 0.0}
if H.A[0] == 'xem' and H.A[2] == 'tat':  # bày hết ra hai hàng để duyệt một lần
    H.XEM = {'tat': list(TEN)}; H.GOC = {n: 6.0 * (i % 4) + 6 for i, n in enumerate(TEN)}; Z = {n: (i // 4) * 3.4 for i, n in enumerate(TEN)}; H.GOC = {n: (i % 4) * 2.9 - 4.35 for i, n in enumerate(TEN)}
    _nhom = nhom
    def nhom(ten): k = Nhom(ten); k.O = at((H.GOC[ten], 0, Z[ten] - 5.4), (0, H.XOAY.get(ten, 0), 0)); k.T = k.O; return k
H.main()
