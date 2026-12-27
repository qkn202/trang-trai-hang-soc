# Quà các mốc cấp 40, 50, 60, 80, 100, 120: cột cờ trại, võng, đài phun Snitch, kính thiên văn, phượng hoàng, cúp vàng.
#   xem thử:  blender -b --factory-startup -P blender/moccap.py -- xem ra.png cotco [khoảng cách]
#   xuất:     bash blender/nuong.sh moccap
import math
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hangsoc as H  # noqa: E402
_A, H.main_, H.main = H.A, H.main, lambda: None
from hangsoc import GO, GO2, GO3, pick, rr  # noqa: E402
from khoi import grid, Nhom, at, ball, beam, lathe  # noqa: E402
import bocu as X  # noqa: E402

pi, sin, cos = math.pi, math.sin, math.cos
VANG, VANG2, VANG3, DO, DO2 = '#ffc83e', '#e8a024', '#fff0a8', '#b8283a', '#8c1a2c'
DA = ('#b9ab98', '#a99b88', '#c6b9a6', '#9c8f7e')


def nhom(ten): k = Nhom(ten); k.O = at((H.GOC[ten], 0, 0)); k.T = k.O; return k
def xong(k): k.T = np.eye(4); return k
def v(k, VF, c, T=None, mat='vang', vary=0.02): k.add(VF, mat, c, T if T is not None else np.eye(4), vary=vary)


def be_da(k, r, bac=2, n=9, cao=0.13):
    """Bệ đá tròn nhiều bậc, viên xếp vòng, mặt lát phẳng."""
    for b in range(bac):
        q = r - b * 0.13; X.da_vong(k, q - 0.07, b * cao, 1, n - b, cao, 0.17, DA); k.add(lathe([(0.0, b * cao), (q - 0.06, b * cao), (q - 0.05, (b + 1) * cao - 0.005), (0.0, (b + 1) * cao)], 24), 'da', DA[b % 4], vary=0.06)
    return bac * cao


def la_co(k, x, y, w, h, c, c2, z=0.0):
    """Cờ dọc đuôi én, viền vàng, vải gợn theo gió."""
    f = lambda u, t: ((u - 0.5) * w, -h * (t - 0.2 * max(0.0, (t - 0.72) / 0.28) * (1 - abs(u - 0.5) * 2)), 0.05 * sin(u * 5 + t * 3.4) + 0.025 * sin(t * 9 + u * 3))
    g = lambda u, t: (lambda p: (p[0] * 1.09, p[1] * 1.045 + 0.012, p[2] - 0.014))(f(u, t)); T = at((x, y, z))
    k.add(H.huong(grid(g, 10, 14), (0, 0, 1)), 'bao', c2, T, vary=0.03); k.add(H.huong(grid(f, 10, 14), (0, 0, 1)), 'bao', c, T, vary=0.04)
    k.add(H.huong(grid(lambda u, t: (lambda p: (p[0], p[1], p[2] - 0.03))(g(u, t)), 10, 14), (0, 0, -1)), 'bao', c, T, vary=0.04)


def cotco():
    """Cột cờ gỗ trên bệ đá, cờ đỏ thêu quả bí và hai nhánh lúa, chóp cột là quả sồi vàng."""
    k = nhom('cotco'); h = be_da(k, 0.52, 2, 10)
    X.tru(k, (0, h - 0.03, 0), 0.13, 2.95, GO2, vat=0.05); [X.dai(k, 0.093, y, 0.05, VANG2, mat='vang') for y in (h + 0.18, h + 1.3, h + 2.5)]
    Y = h + 2.74; X.van(k, (-0.58, Y, 0.05), (0.58, Y, 0.05), 0.075, 0.075, GO); [v(k, ball((0.062, 0.062, 0.062), 2), VANG, at((s * 0.6, Y, 0.05))) for s in (-1, 1)]
    v(k, lathe([(0.0, 0.0), (0.085, 0.0), (0.1, 0.05), (0.08, 0.1), (0.0, 0.12)], 18), VANG2, at((0, h + 2.9, 0))); v(k, lathe([(0.075, 0.0), (0.09, 0.06), (0.07, 0.15), (0.025, 0.21), (0.0, 0.25)], 18), VANG, at((0, h + 2.99, 0)))
    for x in (-0.42, -0.14, 0.14, 0.42): X.dai(k, 0.052, 0, 0.05, VANG2, at((x, Y, 0.05), (0, 0, pi / 2)), mat='vang')
    la_co(k, 0, Y - 0.05, 0.92, 1.5, DO, VANG, 0.12); T = at((0, Y - 0.66, 0.225))
    for i in range(7): a = (i - 3) * 0.075; k.add(ball((0.075, 0.17 - abs(i - 3) * 0.012, 0.035), 2), 'bao', pick(('#f08a2a', '#e87c1e')), T @ at((a, 0, 0.012 - abs(i - 3) * 0.006)), vary=0.05)
    v(k, X.ong([(0, 0.15, 0.02), (0.015, 0.22, 0.02), (0.05, 0.25, 0.02)], [0.03, 0.022, 0.018], 7), '#5f8a3a', T, 'bao'); [X.la_xuan(k, T @ at((s * 0.03, 0.19, 0.03), (pi / 2, 0, 0.5 if s > 0 else 2.6)), 0.1, '#79a83e', 'bao') for s in (-1, 1)]
    for s in (-1, 1):  # nhánh lúa thêu vàng ôm hai bên
        for i in range(9): t = i / 8; a = -2.35 + t * 1.75; p = (s * 0.34 * cos(a + pi / 2) * -1.0, -0.02 + 0.33 * sin(a + pi / 2) * -1.0, 0.012); k.add(ball((0.045, 0.02, 0.014), 1), 'bao', pick((VANG, '#ffd968')), T @ at(p, (0, 0, (a + 0.5) * s + (0 if s > 0 else pi))), vary=0.03)
    for i in range(7): x = (i - 3) * 0.15; v(k, lathe([(0.0, -0.12), (0.036, -0.105), (0.024, -0.03), (0.02, -0.02), (0.026, -0.005), (0.012, 0.015)], 9), VANG, at((x, Y - 0.05 - 1.55 * (1 - 0.2 * (1 - abs(x) / 0.46)), 0.12 + 0.05 * sin((x / 0.92 + 0.5) * 5 + 3.4) + 0.025 * sin(9 + (x / 0.92 + 0.5) * 3))), 'bao')
    X.cum_hoa(k, (0.42, 0.13, 0.36), '#ffd257', 4, 0.05, 0.13); X.cum_hoa(k, (-0.46, 0.0, 0.34), '#e0506a', 4, 0.05, 0.13); X.day_leo(k, [(0.08, h, 0.1), (-0.09, h + 0.4, 0.09), (0.09, h + 0.85, 0.09)], 15, None, 0.055)
    return xong(k)


def vong():
    """Võng vải sọc mắc giữa hai cọc, gối, chăn vá, cuốn sách úp và mũ rơm treo đầu cọc."""
    k = nhom('vong'); W = 0.68; f = lambda u, t: (-1.0 + 2.0 * u, 0.47 + 0.62 * (2 * u - 1) ** 2 - 0.11 * (1 - (2 * t - 1) ** 2) * (1 - (2 * u - 1) ** 4), (t - 0.5) * W * (1 - 0.72 * (2 * u - 1) ** 4))
    for s in (-1, 1):
        X.van(k, (s * 1.12, -0.05, 0), (s * 1.36, 1.42, 0), 0.15, 0.15, GO2, (0, 0, 1)); X.van(k, (s * 1.62, -0.02, 0), (s * 1.27, 0.86, 0), 0.09, 0.09, GO3, (0, 0, 1)); X.dai(k, 0.105, 0, 0.09, '#d9b26a', at((s * 1.3, 1.1, 0), (0, 0, -s * 0.16)), 0.03, mat='rom')
        for i in range(7): a = i / 7 * 2 * pi; k.add(ball((0.1, 0.07, 0.09), 2, 0.6, 0.08), 'da', pick(DA), at((s * 1.13 + cos(a) * 0.18, 0.03, sin(a) * 0.18), (0, a, 0)))
        for q in range(5): k.add(X.ong(X.muot([(s * 1.27, 1.09, 0), (s * 1.14, 1.07, (q - 2) * 0.02), f(0.5 + s * 0.5, q / 4)]), 0.012, 5), 'rom', '#e2c07c')
    C = ('#c8404a', '#fff1d2', '#e8a13a', '#fff1d2', '#3f8a86', '#fff1d2', '#c8404a')
    for j, c in enumerate(C):
        for d, o in ((1, 0.0), (-1, -0.02)): k.add(H.huong(grid(lambda u, t: (lambda p: (p[0], p[1] + o, p[2]))(f(u, (j + t) / len(C))), 26, 2), (0, d, 0)), 'bao', c, vary=0.04)
    for e in (0.0, 1.0):  # tua rua hai mép
        for i in range(24): p = f((i + 0.5) / 24, e); k.add(lathe([(0.0, -0.1), (0.016, -0.09), (0.01, -0.02), (0.012, 0.0)], 6), 'bao', C[i % 6], at((p[0], p[1] - 0.005, p[2] + (0.012 if e else -0.012))), vary=0.04)
    P = f(0.17, 0.5); k.add(ball((0.2, 0.085, 0.24), 3, 0.62, 0.03), 'bao', '#fff3dc', at((P[0], P[1] + 0.075, 0), (0, 0, -0.62))); [k.add(ball((0.024, 0.024, 0.024), 1), 'bao', '#e8a13a', at((P[0] + a * 0.15, P[1] + 0.075 - a * 0.11, b * 0.21))) for a in (-1, 1) for b in (-1, 1)]
    for a in range(6):  # chăn vá nhiều ô vắt ngang võng
        for b in range(5): k.add(H.huong(grid(lambda u, t: (lambda p: (p[0], p[1] + 0.022 + 0.012 * sin((a + u) * 2.1 + b), p[2] * 1.05))(f(0.56 + (a + u) * 0.05, min(1.08, (b + t) * 0.216))), 2, 2), (0, 1, 0)), 'bao', pick(('#7a5fb0', '#e8864a', '#5a9a5a', '#f2d06a', '#d95f78', '#4f7fb8')), vary=0.06)
    Q = f(0.4, 0.55); [k.add(beam(0.15, 0.012, 0.2, 0.003, 1), 'bao', '#8a3a2a', at((Q[0] + q * 0.066, Q[1] + 0.055, Q[2]), (0, 0.25, -q * 0.42))) for q in (-1, 1)]; [k.add(beam(0.135, 0.016, 0.185, 0.003, 1), 'bao', '#f6ead0', at((Q[0] + q * 0.066, Q[1] + 0.04, Q[2]), (0, 0.25, -q * 0.42))) for q in (-1, 1)]
    M = at((1.38, 1.46, 0.02), (0.25, 0, -0.35)); k.add(lathe([(0.0, 0.0), (0.24, -0.01), (0.25, 0.0), (0.13, 0.03), (0.125, 0.11), (0.09, 0.15), (0.0, 0.16)], 24, lambda a, i: 0.012 * sin(a * 5) * (0 < i < 3)), 'rom', '#e8c063', M); k.add(lathe([(0.128, 0.03), (0.134, 0.035), (0.131, 0.065), (0.125, 0.07)], 24), 'bao', '#3f8a86', M)
    X.cum_hoa(k, (-1.0, 0.0, 0.34), '#ffd257', 4, 0.05, 0.13); X.cum_hoa(k, (0.95, 0.0, 0.36), '#8fb6ff', 4, 0.05, 0.13); X.cum_hoa(k, (1.5, 0.0, 0.3), '#fff6e0', 3, 0.05, 0.12)
    k.add(lathe([(0.0, 0.0), (0.05, 0.0), (0.062, 0.1), (0.054, 0.1), (0.0, 0.095)], 14), 'men', '#5f9ad0', at((-0.28, 0.0, 0.42))); X.ria_rom(k, (-0.28, 0.08, 0.42), (0.4, 1, 0), 0.12, 0.008, '#ffffff')
    return xong(k)


def daiphun():
    """Đài phun hai tầng, trái Snitch vàng xòe cánh trên chóp, nước rót xuống bốn phía."""
    k = nhom('daiphun'); X.da_vong(k, 0.86, 0.0, 2, 22, 0.19, 0.2, DA); k.add(lathe([(0.76, 0.0), (0.98, 0.36), (1.0, 0.4), (0.98, 0.45), (0.76, 0.46), (0.74, 0.4), (0.74, 0.0)], 56), 'da', '#c9bca8', vary=0.04)
    k.add(lathe([(0.0, 0.1), (0.76, 0.1), (0.76, 0.33), (0.0, 0.335)], 56, lambda a, i: 0.0), 'nuoc', '#48bfe8', vary=0.02)
    for i in range(3): r = 0.3 + i * 0.16; k.add(X.vanh([(r, 0.336), (r + 0.03, 0.345), (r + 0.045, 0.337)], 44), 'nuoc', '#ccf3ff', vary=0.01)
    k.add(lathe([(0.0, 0.1), (0.2, 0.1), (0.2, 0.38), (0.12, 0.48), (0.1, 0.72), (0.14, 0.86), (0.4, 1.0), (0.46, 1.06), (0.46, 1.12), (0.4, 1.12), (0.36, 1.06), (0.0, 1.04)], 44), 'da', '#c3b5a0', vary=0.04); k.add(lathe([(0.0, 1.07), (0.385, 1.07), (0.385, 1.095), (0.0, 1.1)], 44), 'nuoc', '#6ad4f4', vary=0.02)
    k.add(lathe([(0.0, 1.05), (0.09, 1.08), (0.065, 1.2), (0.055, 1.36), (0.1, 1.42), (0.0, 1.45)], 24), 'da', '#cfc2ae')
    for i in range(8):
        a = (i + 0.5) / 8 * 2 * pi; P = [(cos(a) * r, y, sin(a) * r) for r, y in ((0.42, 1.118), (0.47, 1.13), (0.52, 1.09), (0.555, 0.98), (0.58, 0.82), (0.6, 0.62), (0.613, 0.46), (0.62, 0.34))]; k.add(X.ong(P, [0.014, 0.026, 0.028, 0.025, 0.023, 0.024, 0.03, 0.042], 12, 0.06), 'nuoc', pick(('#c4f0ff', '#b2eafc')), vary=0.02)
        for q in range(4): b = rr(0.5) * pi * 2; k.add(ball((0.022, 0.022, 0.022), 1), 'nuoc', '#e8fbff', at((cos(a) * 0.625 + cos(b) * 0.06, 0.36 + abs(rr(0.05)), sin(a) * 0.625 + sin(b) * 0.06)))
    S = at((0, 1.6, 0)); v(k, ball((0.15, 0.15, 0.15), 4), VANG, S); v(k, X.vanh([(0.146, -0.012), (0.158, 0.0), (0.146, 0.012)], 36), VANG2, S @ at((0, 0, 0), (0.4, 0, 0.3)), vary=0.0)
    for s in (-1, 1):
        for i in range(8): X.la_bau(k, S @ at((s * 0.12, 0.03, -0.03 + i * 0.007), (-0.25, 0 if s > 0 else pi, 1.0 - i * 0.16)) @ at((0, 0, 0), (1.25 * s, 0, 0)), 0.55 - i * 0.04, 0.13, pick((VANG3, '#fff6d0', '#ffe078')), 'vang' if i < 2 else 'hoa')
    for a, c in ((0.6, '#ff9ec4'), (2.5, '#fff6e0'), (4.0, '#ff9ec4')):  # súng nổi trên mặt nước
        x, z = cos(a) * 0.36, sin(a) * 0.4; k.add(lathe([(0.0, 0.34), (0.1, 0.342), (0.11, 0.35), (0.0, 0.352)], 14), 'bao', '#5fae4e', at((x, 0, z))); X.hoa(k, (x, 0.355, z), c, 0.07, 8, '#ffd257', (0, 1, 0.2))
    for i in range(9): a = i / 9 * 2 * pi + 0.2; X.cum_hoa(k, (cos(a) * 1.02, 0.0, sin(a) * 1.02), pick(('#ff8fb8', '#ffd257', '#fff6e0', '#8fb6ff')), 3, 0.045, 0.12)
    return xong(k)


def kinhthienvan():
    """Kính thiên văn bằng đồng trên giá ba chân, hòm bản đồ sao, đèn dầu nhỏ."""
    k = nhom('kinhthienvan'); C = (0.0, 1.12, 0.0)
    for a in (0.5, 2.6, 4.7):
        x, z = cos(a) * 0.52, sin(a) * 0.46; X.van(k, (x, 0.0, z), (x * 0.1, 1.06, z * 0.1), 0.075, 0.06, pick((GO, GO2)), (0, 0, 1)); v(k, lathe([(0.0, 0.0), (0.05, 0.0), (0.045, 0.06), (0.0, 0.06)], 10), VANG2, at((x, 0, z)))
    for y in (0.42,): X.van(k, (cos(0.5) * 0.33, y, sin(0.5) * 0.29), (cos(2.6) * 0.33, y, sin(2.6) * 0.29), 0.05, 0.035, GO3); X.van(k, (cos(4.7) * 0.33, y, sin(4.7) * 0.29), (cos(2.6) * 0.33, y, sin(2.6) * 0.29), 0.05, 0.035, GO3)
    v(k, lathe([(0.0, 0.98), (0.12, 0.98), (0.135, 1.03), (0.1, 1.09), (0.05, 1.12), (0.0, 1.13)], 18), VANG2); v(k, ball((0.075, 0.075, 0.075), 2), VANG, at(C))
    M = at((0, 1.2, 0), (-0.35, 0, -0.95)); d = lambda P, c, n=40, mt='vang': v(k, lathe(P, n), c, M, mat=mt)  # ống kính chĩa chếch lên trời, bên phải người xem
    d([(0.0, -0.78), (0.055, -0.78), (0.06, -0.74), (0.05, -0.7), (0.05, -0.52)], VANG2); d([(0.0, -0.54), (0.085, -0.54), (0.09, -0.5), (0.085, -0.1), (0.0, -0.1)], '#7a2a34', mt='men'); d([(0.09, -0.52), (0.103, -0.51), (0.103, -0.46), (0.09, -0.45)], VANG)
    d([(0.0, -0.12), (0.118, -0.12), (0.125, -0.08), (0.118, 0.6), (0.0, 0.6)], '#8c3340', mt='men'); d([(0.12, -0.14), (0.14, -0.13), (0.14, -0.06), (0.12, -0.05)], VANG); d([(0.12, 0.24), (0.133, 0.25), (0.133, 0.3), (0.12, 0.31)], VANG); d([(0.12, 0.56), (0.155, 0.6), (0.165, 0.74), (0.15, 0.76), (0.135, 0.74), (0.12, 0.64), (0.0, 0.64)], VANG); k.add(lathe([(0.0, 0.69), (0.137, 0.69), (0.1, 0.725), (0.0, 0.74)], 36), 'nuoc', '#8ad2f4', M)
    v(k, X.ong([(0.1, -0.4, 0.12), (0.1, -0.05, 0.12)], 0.025, 12), VANG2, M); [k.add(ball((0.035, 0.035, 0.008), 2), 'vang', VANG3, M @ at((0.0, 0.05 + i * 0.09, 0.121), (0, 0, 0)), vary=0.0) for i in range(2)]
    # hòm bản đồ sao và cuộn giấy da
    B_ = at((-0.42, 0.0, 0.42), (0, 0.35, 0)); k.add(beam(0.46, 0.24, 0.3, 0.02, 3), 'go', GO, B_ @ at((0, 0.12, 0))); k.add(beam(0.49, 0.05, 0.33, 0.015, 3), 'go', GO3, B_ @ at((0, 0.255, 0))); [k.add(beam(0.035, 0.25, 0.32, 0.008, 1), 'vang', VANG2, B_ @ at((s * 0.15, 0.13, 0))) for s in (-1, 1)]
    k.add(beam(0.4, 0.012, 0.25, 0.003, 4), 'bao', '#2c3f78', B_ @ at((0.02, 0.29, 0.01), (0, 0.12, 0))); [k.add(ball((0.013, 0.006, 0.013), 1), 'den', '#fff3b0', B_ @ at((x, 0.3, z))) for x, z in ((-0.1, 0.05), (-0.03, -0.02), (0.05, 0.03), (0.1, -0.05), (0.15, 0.04), (-0.13, -0.06))]
    for s in (-1, 1): k.add(X.ong([(s * 0.2, 0.3, -0.12), (s * 0.2, 0.3, 0.13)], 0.022, 9), 'bao', '#e9d8a8', B_)
    X.den_long(k, at((0.1, 0.2, 0.5)), 0.62); X.cum_hoa(k, (0.64, 0.0, 0.12), '#8fb6ff', 4, 0.045, 0.12); X.cum_hoa(k, (-0.66, 0.0, 0.2), '#fff2d8', 4, 0.045, 0.12)
    return xong(k)


def phuonghoang():
    """Phượng hoàng đậu trên cọc đá, cánh giương, đuôi dài rủ tới đất."""
    k = nhom('phuonghoang'); h = be_da(k, 0.48, 1, 9, 0.12)
    k.add(lathe([(0.0, h), (0.24, h), (0.25, h + 0.06), (0.17, h + 0.12), (0.15, h + 0.62), (0.21, h + 0.7), (0.23, h + 0.76), (0.0, h + 0.77)], 24), 'da', '#b7a995', vary=0.05); X.day_leo(k, [(-0.2, h, 0.14), (-0.13, h + 0.3, 0.12), (-0.17, h + 0.6, 0.12)], 14, None, 0.06)
    Y = h + 0.77; T = at((0, Y + 0.36, 0.0), (0.0, -0.3, 0)); LUA = ('#d8322a', '#e8502a', '#c42434'); CAM = ('#ff8a2a', '#ffa436', '#ff7422')
    for s in (-1, 1): v(k, X.ong([(s * 0.06, -0.36, 0.05), (s * 0.06, -0.18, 0.02)], 0.02, 7), VANG2, T); [v(k, X.ong([(s * 0.06, -0.35, 0.05), (s * 0.06 + q * 0.04, -0.36, 0.12)], [0.018, 0.008], 6), VANG2, T) for q in (-1, 0, 1)]
    k.add(ball((0.165, 0.24, 0.175), 3, 1.0, 0.02), 'hoa', '#d63a2a', T @ at((0, 0, 0), (0.35, 0, 0))); k.add(X.ong([(0, 0.12, 0.05), (0, 0.27, 0.13), (0, 0.39, 0.14), (0, 0.47, 0.17)], [0.12, 0.09, 0.075, 0.07], 16), 'hoa', '#e2442a', T); k.add(ball((0.088, 0.085, 0.1), 3), 'hoa', '#ea5a2c', T @ at((0, 0.5, 0.18)))
    v(k, X.ong([(0, 0.5, 0.25), (0, 0.49, 0.32), (0, 0.455, 0.355)], [0.034, 0.024, 0.006], 10), VANG, T); [v(k, ball((0.017, 0.02, 0.017), 2), '#1d1410', T @ at((s * 0.068, 0.525, 0.235)), mat='men') or v(k, ball((0.006, 0.006, 0.006), 1), '#ffffff', T @ at((s * 0.08, 0.533, 0.245)), mat='den') for s in (-1, 1)]
    for i in range(5): X.la_bau(k, T @ at((0, 0.56, 0.15), (0, pi / 2, 1.0 + i * 0.24)), 0.21 - i * 0.012, 0.05, pick((VANG, '#ffd968')), 'vang')  # mào
    for j in range(6):  # lông ngực xếp lớp, đỏ xuống vàng
        for i in range(7): a = (i - 3 + 0.5 * (j % 2)) * 0.36; y = 0.27 - j * 0.075; r = (0.1, 0.13, 0.158, 0.17, 0.165, 0.14)[j]; X.la_bau(k, T @ at((sin(a) * r, y, cos(a) * r + (0.05, 0.045, 0.04, 0.03, 0.01, -0.01)[j]), (0, a - pi / 2, -1.3)), 0.12, 0.085, pick(CAM if j < 3 else ('#ffc23c', '#ffb02e')), 'hoa')
    for s in (-1, 1):  # cánh ba lớp lông, xòe lên
        for lop, (n, L, w, cs, dz) in enumerate(((9, 0.74, 0.125, LUA, -0.05), (8, 0.52, 0.115, CAM, -0.025), (6, 0.32, 0.1, ('#ffc23c', '#ffd257'), 0.0))):
            for i in range(n): t = i / (n - 1); g = 1.42 - t * 1.5; X.la_bau(k, T @ at((s * (0.13 + 0.17 * t * (1 - lop * 0.2)), 0.12 + 0.05 * sin(t * pi), dz - 0.02), (0.12, 0 if s > 0 else pi, g)) @ at((0, 0, 0), (1.35 * s, 0, 0)), L * (0.8 + 0.28 * sin(t * pi * 0.8)), w, pick(cs), 'hoa')
    for i in range(9):  # đuôi: lông dài cong xuống sát đất, mắt lông vàng
        a = (i - 4) * 0.17; L = 1.05 - abs(i - 4) * 0.07; P = [np.array((sin(a) * q * 0.62, -0.1 - (q ** 1.7) * 0.86 * L, -0.12 - 0.36 * sin(min(1, q) * 1.5))) for q in np.linspace(0, 1, 9)]; c = pick(LUA + CAM)
        V, F = [], []
        for j, p in enumerate(P): w = (0.035, 0.05, 0.055, 0.055, 0.055, 0.06, 0.075, 0.07, 0.01)[j]; V += [tuple(p + (-w, 0, 0)), tuple(p + (0, 0.012, 0.018)), tuple(p + (w, 0, 0))]
        for j in range(8): b = j * 3; F += [[b, b + 1, b + 4, b + 3], [b + 1, b + 2, b + 5, b + 4]]
        k.add(X.huong_mat((V, F), (0, 0.4, 1)), 'hoa', c, T, vary=0.05); k.add(X.huong_mat(([tuple(np.array(q) + (0, 0, -0.012)) for q in V], F), (0, -0.4, -1)), 'hoa', c, T, vary=0.05); k.add(ball((0.04, 0.055, 0.012), 2), 'vang', VANG, T @ at(tuple(P[6] + (0, 0, 0.026)), (-0.3, 0, 0)))
    for x, z, c in ((0.42, 0.34, '#ff9a4a'), (-0.44, 0.32, '#ffd257'), (0.0, 0.5, '#ff6a5a')): X.cum_hoa(k, (x, 0.0, z), c, 4, 0.045, 0.13)
    return xong(k)


def cupvang():
    """Cúp vàng Hang Sóc: bệ đá ba bậc, cúp hai quai, bí vàng trên nắp, dải lụa bốn màu nhà."""
    k = nhom('cupvang'); h = be_da(k, 0.66, 3, 14, 0.14); T = at((0, h, 0))
    k.add(lathe([(0.0, 0.0), (0.27, 0.0), (0.27, 0.16), (0.24, 0.2), (0.0, 0.2)], 20), 'go', '#6a3a1c', T @ at((0, 0, 0), (0, pi / 8, 0))); k.add(beam(0.2, 0.09, 0.02, 0.006, 1), 'vang', VANG3, T @ at((0, 0.09, 0.255)), vary=0.0)
    P = [(0.0, 0.2), (0.2, 0.2), (0.2, 0.235), (0.12, 0.28), (0.055, 0.36), (0.075, 0.41), (0.05, 0.46), (0.06, 0.52), (0.2, 0.6), (0.3, 0.76), (0.335, 0.96), (0.33, 1.1), (0.36, 1.14), (0.36, 1.18), (0.0, 1.18)]; v(k, lathe(P, 56, lambda a, i: 0.012 * cos(a * 12) * (7 < i < 11)), VANG, T); [v(k, X.vanh([(r, y - 0.016), (r + 0.02, y), (r, y + 0.016)], 48), VANG2, T, vary=0.0) for r, y in ((0.334, 0.99), (0.19, 0.25), (0.072, 0.41))]
    for s in (-1, 1): v(k, X.ong(X.muot([(s * 0.31, 1.06, 0), (s * 0.45, 1.1, 0), (s * 0.53, 1.0, 0), (s * 0.5, 0.84, 0), (s * 0.38, 0.72, 0), (s * 0.27, 0.7, 0)]), 0.032, 16), VANG2, T); v(k, ball((0.045, 0.045, 0.045), 3), VANG, T @ at((s * 0.53, 1.06, 0)))
    v(k, lathe([(0.34, 1.18), (0.33, 1.23), (0.2, 1.3), (0.07, 1.33), (0.0, 1.34)], 48), VANG, T); X.bi(k, (0, h + 1.31, 0), 0.17, VANG, mui=9, mat='vang')
    # huy hiệu bầu dục đỏ viền vàng, giữa là một bông lúa
    M = T @ at((0, 0.88, 0.318), (-0.16, 0, 0)); v(k, lathe([(0.0, 0.0), (0.125, 0.0), (0.135, 0.012), (0.12, 0.03), (0.0, 0.03)], 36), VANG2, M @ at((0, 0, 0), (pi / 2, 0, 0))); v(k, lathe([(0.0, 0.03), (0.105, 0.03), (0.1, 0.04), (0.0, 0.044)], 36), '#a3202f', M @ at((0, 0, 0), (pi / 2, 0, 0)), mat='men')
    v(k, X.ong([(0, -0.075, 0.046), (0, 0.03, 0.05)], 0.007, 6), VANG3, M); [v(k, ball((0.03, 0.013, 0.01), 1), VANG3, M @ at((s_ * 0.022, -0.02 + q * 0.024, 0.05), (0, 0, s_ * 0.95 + (0 if s_ > 0 else pi)))) for q in range(4) for s_ in (-1, 1)]; v(k, ball((0.012, 0.03, 0.01), 1), VANG3, M @ at((0, 0.082, 0.05)))
    for i, c in enumerate(('#b8283a', '#f2b632', '#2f56a8', '#2f7a4a')):  # dải lụa
        a = 0.35 + i * 0.82; D = np.array((cos(a), 0, sin(a))); Q = [D * r + np.array((0, y, 0)) for r, y in ((0.29, h + 0.17), (0.38, h + 0.12), (0.45, h - 0.02), (0.58, h - 0.13), (0.62, h - 0.27), (0.75, h - 0.4))]; E = np.array((-sin(a), 0, cos(a))) * 0.06
        V = [tuple(q + e) for q in Q for e in (-E, E)]; F = [[2 * j, 2 * j + 1, 2 * j + 3, 2 * j + 2] for j in range(5)]; k.add(X.huong_mat((V, F), tuple(D + (0, 0.8, 0))), 'bao', c, vary=0.03)
    for i in range(7): a = i / 7 * 2 * pi + 0.1; X.cum_hoa(k, (cos(a) * 0.72, 0.0, sin(a) * 0.72), pick(('#ffd257', '#ff8fb8', '#fff6e0')), 3, 0.045, 0.12)
    return xong(k)


TEN = ('cotco', 'vong', 'daiphun', 'kinhthienvan', 'phuonghoang', 'cupvang')
H.main, H.A = H.main_, _A
H.GOC = {n: 5.0 * (i + 1) for i, n in enumerate(TEN)}
H.XOAY = {}
H.GIU = set(TEN)
H.NHOM = tuple((n, globals()[n]) for n in TEN)
H.CHE = H.AO = {n: [n] for n in TEN}
H.XEM = {n: [n] for n in TEN}
H.RA = 'nuong-moccap'
H.main()
