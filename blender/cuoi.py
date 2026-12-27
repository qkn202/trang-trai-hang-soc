# Bốn món của chương bốn, đám cưới Bill và Fleur: lều cưới, sàn nhảy, bánh cưới, đồng hồ mười một kim.
#   xem thử:  blender -b --factory-startup -P blender/cuoi.py -- xem anh.png <tên> [khoảng cách]
#   xuất:     blender -b --factory-startup -P blender/cuoi.py -- xuat 2048   rồi   python3 blender/nen.py cuoi
import math
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hangsoc as H  # noqa: E402
_A, H.main_, H.main = H.A, H.main, lambda: None
import vuon as V  # noqa: E402,F401  (chỉ mượn các hàm dựng, không chạy)
from hangsoc import B, DA, GO, GO2, GO3, pick, rr  # noqa: E402
from khoi import grid, Nhom, at, ball, beam, lathe  # noqa: E402
from vuon import long_den, ong  # noqa: E402
import bocu as X  # noqa: E402

pi, sin, cos = math.pi, math.sin, math.cos
KEM, KEM2, VANG, VANG2, HONG, LY = '#fff4e2', '#f4d796', '#e0a93e', '#b9822a', '#eeb3b0', '#fffaf0'
XANH = ('#6f9b45', '#5d8a3a', '#86b156')


def nhom(ten): k = Nhom(ten); k.O = at((H.GOC[ten], 0, 0)); k.T = k.O; return k
def xong(k): k.T = np.eye(4); return k
def cot(k, x, z, h, d=0.07, c=GO2, y=0.0): B(k, h, d, d, (x, y + h / 2, z), (0, 0, pi / 2), c)


def hoa_ly(k, p, s=1.0, ng=(0, 0.5, 0.9)):
    """Bông ly trắng sáu cánh, nhụy vàng, nhìn ra phía ng."""
    n = np.array(ng, float); n /= np.linalg.norm(n); a = np.cross(n, (0.13, 1, 0.21)); a /= np.linalg.norm(a); b = np.cross(n, a); p = np.array(p, float)
    for i in range(6):
        t = i * pi / 3 + 0.2; d = a * cos(t) + b * sin(t); M = np.eye(4); u = d * 0.9 + n * 0.5; u /= np.linalg.norm(u); w = np.cross(n, d); m = np.cross(w, u); M[:3, 0], M[:3, 1], M[:3, 2], M[:3, 3] = u, m, w, p + u * 0.062 * s
        k.add(ball((0.075 * s, 0.012 * s, 0.032 * s), 2, 0.95, 0.04), 'bao', LY if i % 2 else '#fff1ea', M)
    k.add(ball((0.02 * s,) * 3, 1), 'men', '#f0b93a', at(tuple(p + n * 0.045 * s)))


def chum_ly(k, p, n=3, s=1.0, ng=(0, 0.4, 0.95), xoe=0.1):
    for i in range(n * 4 + 2): g = i * 2.4; q = (p[0] + cos(g) * xoe * 1.35, p[1] + sin(g) * xoe * 1.15 - 0.01, p[2] + 0.0 + rr(0.015)); X.la_xuan(k, X.truc(q, (rr(1), -0.7 + rr(0.6), rr(0.6)), (ng[0] + rr(0.6), ng[1] + rr(0.4), ng[2])), 0.115 * s + rr(0.02), pick(XANH), 'bao')
    for i in range(n): a = i * 2 * pi / n + 0.6; r = xoe * (0.55 if n > 1 else 0); hoa_ly(k, (p[0] + cos(a) * r, p[1] + sin(a) * r * 0.8, p[2] + 0.03), s, (ng[0] + cos(a) * 0.3, ng[1] + sin(a) * 0.25, ng[2]))


def day_hoa(k, a, b, vong=0.16, n=9, ly=2):
    """Dây lá võng từ a tới b, cách quãng có hoa ly."""
    a, b = np.array(a, float), np.array(b, float); P = [tuple(a + (b - a) * t - np.array([0, vong * 4 * t * (1 - t), 0])) for t in np.linspace(0, 1, 12)]; k.add(ong(P, [0.014] * 12, 5), 'go', '#6a7f3a')
    for i in range(n * 2): t = (i + 0.5) / (n * 2); q = a + (b - a) * t - np.array([0, vong * 4 * t * (1 - t), 0]); X.la_xuan(k, X.truc(tuple(q), (rr(1), -0.6, rr(0.6)), (rr(0.5), 0.4, 0.9)), 0.06 + rr(0.012), pick(XANH), 'bao')
    for i in range(ly): t = (i + 1) / (ly + 1); q = a + (b - a) * t - np.array([0, vong * 4 * t * (1 - t), 0]); hoa_ly(k, (q[0], q[1], q[2] + 0.03), 0.8)


def leucuoi():
    """Lều vải kem hai chóp, diềm vàng hình vảy, tám cột gỗ quấn hoa ly, trong có bàn dài và ghế."""
    k = nhom('leucuoi'); W, D, Y, HM = 1.62, 1.2, 1.32, 1.12
    # sàn ván và thảm
    for i in range(9): B(k, W * 2 - 0.08, 0.05, 0.255, (rr(0.01), 0.045 + rr(0.004), -D + 0.14 + i * 0.268), (0, 0, 0), pick(('#c99a62', '#bd8d56', '#d3a66e')), 3, 0.008)
    k.add(grid(lambda u, v: ((u - 0.5) * 0.74, 0.082 + 0.004 * sin(v * 9), (v - 0.5) * (2 * D + 0.5) + 0.12), 6, 14), 'bao', '#b8433c'); [B(k, 0.05, 0.02, 2 * D + 0.5, (s * 0.35, 0.09, 0.12), (0, 0, 0), VANG, 6, 0.004) for s in (-1, 1)]
    # mái: từ mép chữ nhật thu về sống có hai chóp, vải võng
    def vien(u):
        L = [(-W, D), (W, D), (W, -D), (-W, -D), (-W, D)]; t = (u % 1) * 4; i = min(int(t), 3); f = t - i; return L[i][0] + (L[i + 1][0] - L[i][0]) * f, L[i][1] + (L[i + 1][1] - L[i][1]) * f
    def mai(u, v):
        x, z = vien(u); sx = max(-0.72, min(0.72, x)); q = v ** 0.9; h = Y + HM * (0.42 * v + 0.58 * v ** 2.6) - (0.2 * v ** 2 * (1 - abs(sx) / 0.72) ** 1.2); return x + (sx * 0.99 - x) * q, h, z * (1 - q)
    N = 64
    for i in range(N):
        c = KEM if (i // 4) % 2 else HONG if (i // 4) % 4 == 0 else KEM2; k.add(grid(lambda a, b, i=i: mai((i + a) / N, b), 1, 12), 'bao', c); k.add(grid(lambda a, b, i=i: tuple(np.array(mai((i + 1 - a) / N, b)) - [0, 0.02, 0]), 1, 12), 'bao', '#e4cfa9')
    # diềm vảy, viền vàng
    for i in range(N):
        x0, z0 = vien((i + 0.5) / N); x1, z1 = vien((i + 0.02) / N); x2, z2 = vien((i + 0.98) / N); n = np.array([z2 - z1, 0, -(x2 - x1)]); n = -n / max(1e-6, np.linalg.norm(n)); g = math.atan2(-(z2 - z1), x2 - x1); w = math.hypot(x2 - x1, z2 - z1)
        k.add(ball((w * 0.53, 0.125, 0.016), 2, 0.9, 0.02), 'bao', VANG if i % 2 else KEM, at((x0 + n[0] * 0.015, Y - 0.045, z0 + n[2] * 0.015), (0, g, 0)))
    for a, b in (((-W, D), (W, D)), ((W, D), (W, -D)), ((W, -D), (-W, -D)), ((-W, -D), (-W, D))): k.add(ong([(a[0], Y + 0.02, a[1]), ((a[0] + b[0]) / 2, Y + 0.02, (a[1] + b[1]) / 2), (b[0], Y + 0.02, b[1])], [0.028] * 3, 7), 'vang', VANG)
    # cột, dây hoa, chùm ly ở đầu cột trước
    C_ = [(-W, D), (-0.55, D), (0.55, D), (W, D), (W, 0), (-W, 0), (-W, -D), (W, -D)]
    for x, z in C_:
        k.add(lathe([(0.075, 0.0), (0.08, 0.06), (0.05, 0.1), (0.046, 0.7), (0.046, Y - 0.05), (0.065, Y)], 12), 'son', KEM, at((x, 0.04, z)))
        k.add(ong([(x + cos(t * 5) * 0.058, 0.16 + t * 0.21, z + sin(t * 5) * 0.058) for t in np.linspace(0, 5.1, 26)], [0.012] * 26, 5), 'go', '#6a7f3a')
        for i in range(12): t = i * 0.42 + 0.2; X.la_xuan(k, X.truc((x + cos(t * 5) * 0.07, 0.16 + t * 0.21, z + sin(t * 5) * 0.07), (rr(1), -0.6, rr(1)), (cos(t * 5), 0.4, sin(t * 5) + 0.5)), 0.055, pick(XANH), 'bao')
    for i in range(3): day_hoa(k, (C_[i][0], Y - 0.13, D + 0.05), (C_[i + 1][0], Y - 0.13, D + 0.05), 0.12, 7, 2)
    for x, z in C_[:4]: chum_ly(k, (x, Y - 0.08, z + 0.07), 3, 1.0)
    # hai lá cờ trên chóp
    for s in (-1, 1):
        top = Y + HM; k.add(ong([(s * 0.72, top - 0.05, 0), (s * 0.72, top + 0.2, 0), (s * 0.72, top + 0.42, 0)], [0.026, 0.02, 0.016], 7), 'vang', VANG); k.add(ball((0.04, 0.04, 0.04), 2), 'vang', VANG, at((s * 0.72, top + 0.44, 0)))
        k.add(grid(lambda u, v, s=s: (s * 0.72 + 0.02 + u * 0.36, top + 0.38 - 0.16 * v * (1 - u) - 0.07 * u + 0.02 * sin(u * 7), 0.03 * sin(u * 6)), 8, 3), 'bao', '#b8433c' if s < 0 else '#4f7a57'); k.add(grid(lambda u, v, s=s: (s * 0.72 + 0.38 - u * 0.36, top + 0.38 - 0.16 * v * u - 0.07 * (1 - u) + 0.02 * sin((1 - u) * 7), 0.03 * sin((1 - u) * 6) - 0.004), 8, 3), 'bao', '#a03a34' if s < 0 else '#456c4c')
    # rèm vén hai bên cửa trước
    for s in (-1, 1): k.add(grid(lambda u, v, s=s: (s * (W - 0.04 - u * (0.34 * (0.35 + abs(v - 0.62) * 1.5))), Y - 0.02 - v * (Y - 0.12), D - 0.03 + 0.028 * sin(u * 15)), 14, 12), 'bao', KEM); k.add(ball((0.1, 0.035, 0.05), 2), 'men', VANG, at((s * (W - 0.1), Y - 0.02 - 0.62 * (Y - 0.12), D + 0.0)))
    # bàn dài phủ khăn, đĩa, nến; ghế trắng
    for s in (-1, 1):
        x = s * 0.98; B(k, 0.52, 0.05, 1.5, (x, 0.5, -0.22), (0, 0, 0), KEM, 4, 0.006, 'bao'); k.add(grid(lambda u, v, x=x: (x - 0.27 + u * 0.54, 0.51 - v * 0.24, 0.535 + 0.014 * sin(u * 22) * v), 20, 4), 'bao', KEM)
        for z in (-0.75, -0.3, 0.15): k.add(lathe([(0.0, 0.0), (0.09, 0.0), (0.105, 0.02), (0.0, 0.018)], 16), 'men', '#f6efe0', at((x + s * 0.12, 0.53, z))); k.add(lathe([(0.022, 0), (0.022, 0.13), (0.0, 0.135)], 8), 'bao', '#fff8e6', at((x - s * 0.08, 0.53, z + 0.18))); k.add(ball((0.013, 0.028, 0.013), 1), 'den', '#ffc861', at((x - s * 0.08, 0.69, z + 0.18)))
        chum_ly(k, (x, 0.6, 0.42), 3, 0.8, (0, 0.7, 0.7), 0.08)
    return xong(k)


def sannhay():
    """Sàn nhảy lát đá tròn theo vòng, viền gạch, bốn cột đèn lồng nối dây cờ và dây bóng nhỏ."""
    k = nhom('sannhay'); R = 1.32; k.add(lathe([(R + 0.1, 0.0), (R + 0.12, 0.05), (R + 0.02, 0.075), (0.0, 0.075)], 48), 'da', '#a8977c')
    for j, (r0, r1, n) in enumerate(((0.0, 0.24, 1), (0.26, 0.54, 7), (0.56, 0.86, 12), (0.88, 1.18, 17))):
        for i in range(n):
            a = (i + 0.5 * (j % 2)) / n * 2 * pi; w = 2 * pi * (r0 + r1) / 2 / n * 0.47; r = (r0 + r1) / 2; c = pick(('#cbb796', '#bda784', '#d8c6a6', '#b39c7a')) if j else '#e5b85c'
            k.add(ball((w if j else 0.23, 0.035, (r1 - r0) * 0.49 if j else 0.23), 2, 0.55, 0.05), 'da', c, at((cos(a) * r if j else 0, 0.082 + rr(0.005), sin(a) * r if j else 0), (0, -a + pi / 2, 0)))
    for i in range(26): a = i / 26 * 2 * pi; k.add(ball((0.155, 0.055, 0.075), 2, 0.5, 0.05), 'gach', pick(('#b9654a', '#a9573e', '#c6735a')), at((cos(a) * (R - 0.02), 0.085, sin(a) * (R - 0.02)), (0, -a + pi / 2, 0)))
    for i in range(8): a = i * pi / 4 + pi / 8; k.add(ball((0.1, 0.012, 0.03), 2), 'vang', '#e8b04a', at((cos(a) * 0.12, 0.118, sin(a) * 0.12), (0, -a, 0)))
    P = [(-1.16, -1.16), (1.16, -1.16), (1.16, 1.16), (-1.16, 1.16)]
    for i, (x, z) in enumerate(P):
        k.add(ball((0.15, 0.09, 0.14), 2, 0.7, 0.12), 'da', pick(DA), at((x, 0.05, z))); X.van(k, (x, 0.05, z), (x, 1.62, z), 0.085, 0.085, GO3, (1, 0, 0)); X.van(k, (x, 1.5, z), (x * 0.82, 1.58, z * 0.82), 0.05, 0.05, GO2, (0, 1, 0)); long_den(k, at((x * 0.82, 1.32, z * 0.82)), 0.9, True); chum_ly(k, (x, 1.42, z + 0.06), 2, 0.85)
    for i in range(4):
        a, b = P[i], P[(i + 1) % 4]; L = [(a[0] + (b[0] - a[0]) * t, 1.56 - 0.24 * 4 * t * (1 - t), a[1] + (b[1] - a[1]) * t) for t in np.linspace(0, 1, 14)]; k.add(ong(L, [0.011] * 14, 5), 'bao', '#7a5a34')
        for j in range(1, 13): x, y, z = L[j]; k.add(ball((0.03, 0.04, 0.03), 1), 'den', '#ffd36a' if j % 3 else '#fff0c0', at((x, y - 0.045, z)))
    return xong(k)


def banhcuoi():
    """Bánh cưới bốn tầng trên bàn tròn phủ khăn ren, hoa ly tràn xuống, hai chiếc nhẫn vàng ở đỉnh."""
    k = nhom('banhcuoi'); k.add(lathe([(0.5, 0.0), (0.52, 0.03), (0.47, 0.3), (0.45, 0.48), (0.46, 0.5), (0.0, 0.505)], 40, lambda a, i: 0.03 * sin(a * 11) * (1 - i / 4 if i < 4 else 0)), 'bao', KEM)
    for i in range(22): a = i / 22 * 2 * pi; k.add(ball((0.066, 0.055, 0.014), 1), 'bao', '#fffaf0' if i % 2 else HONG, at((cos(a) * 0.475, 0.455, sin(a) * 0.475), (0, -a + pi / 2, 0)))
    k.add(lathe([(0.0, 0), (0.4, 0.0), (0.42, 0.02), (0.41, 0.035), (0.0, 0.035)], 36), 'vang', VANG, at((0, 0.505, 0))); y = 0.54
    for j, (r, h) in enumerate(((0.34, 0.24), (0.255, 0.21), (0.175, 0.18), (0.105, 0.14))):
        k.add(lathe([(r, 0.0), (r + 0.008, 0.02), (r, 0.05), (r, h - 0.04), (r - 0.012, h - 0.008), (r - 0.05, h), (0.0, h)], 40), 'men', '#fff6e6', at((0, y, 0)))
        n = int(r * 52)
        for i in range(n): a = i / n * 2 * pi; k.add(ball((0.02, 0.018, 0.02), 1), 'men', '#ffffff' if i % 2 else '#f3c76a', at((cos(a) * (r + 0.008), y + 0.012, sin(a) * (r + 0.008)))); k.add(ball((0.024, 0.036, 0.012), 1), 'men', HONG if j % 2 else '#fbe9c8', at((cos(a) * (r + 0.004), y + h - 0.055, sin(a) * (r + 0.004)), (0, -a + pi / 2, 0)))
        a = 0.6 + j * 0.75; chum_ly(k, (cos(a) * (r - 0.0), y + h * 0.5 + 0.06, sin(a) * r + 0.02), 3 if j < 2 else 2, 0.85 - j * 0.12, (cos(a) * 0.7, 0.4, sin(a) + 0.2), 0.08 - j * 0.012); y += h
    for s in (-1, 1): k.add(ong([(s * 0.035 + cos(t) * 0.06, y + 0.066 + sin(t) * 0.06, s * 0.012 + cos(t) * 0.02 * s) for t in np.linspace(0, 2 * pi, 25)], [0.0125] * 25, 8), 'vang', '#f0bd4c')
    for i in range(3): a = 1.0 + i * 0.5; k.add(lathe([(0.0, 0), (0.05, 0.0), (0.055, 0.01), (0.0, 0.01)], 14), 'men', '#fff4e0', at((cos(a) * 0.44, 0.51, sin(a) * 0.44)))
    return xong(k)


def dongho10():
    """Bản đồng hồ nhà Weasley dựng ngoài sân: cột gỗ, mặt men kem, mười một kim, vòm mái ngói nhỏ và hoa ly dưới chân."""
    k = nhom('dongho10'); k.add(ball((0.34, 0.11, 0.26), 3, 0.7, 0.1), 'da', '#a89a80', at((0, 0.05, 0))); [X.van(k, (s * 0.2, 0.06, 0), (s * 0.24, 1.93, 0), 0.105, 0.105, GO2, (0, 0, 1)) for s in (-1, 1)]; B(k, 0.62, 0.09, 0.12, (0, 0.62, 0), (0, 0, 0), GO3)
    c, R = (0, 1.28, 0.07), 0.44; k.add(lathe([(0.0, 0.0), (R + 0.05, 0.0), (R + 0.07, 0.03), (R + 0.06, 0.08), (R + 0.01, 0.1), (R - 0.01, 0.075), (0.0, 0.075)], 48), 'vang', VANG2, at(c, (pi / 2, 0, 0))); k.add(lathe([(0.0, 0.0), (R - 0.015, 0.0), (R - 0.02, 0.012), (0.0, 0.014)], 48), 'men', '#fff4da', at((c[0], c[1], c[2] + 0.075), (pi / 2, 0, 0)))
    for i in range(9): a = i / 9 * 2 * pi + pi / 2; k.add(ball((0.02, 0.02, 0.01), 1), 'vang', '#b87638', at((cos(a) * (R - 0.065), c[1] + sin(a) * (R - 0.065), c[2] + 0.095))); X.van(k, (cos(a) * (R - 0.03), c[1] + sin(a) * (R - 0.03), c[2] + 0.09), (cos(a) * (R - 0.005), c[1] + sin(a) * (R - 0.005), c[2] + 0.09), 0.016, 0.01, '#8a4f16', (0, 0, 1), n=1)
    MAU = ('#a8322e', '#6b7a2e', '#c9742c', '#3f7a52', '#c23b52', '#8a5a2a', '#d18a2a', '#5a6b3a', '#94402a', '#e3c25a', '#4f8f8a')
    for i, m in enumerate(MAU):
        a = pi / 2 + (i - 5) * 0.08; L = 0.375 - 0.014 * abs(i - 5); z = c[2] + 0.1 + i * 0.0045; k.add(ong([(0, c[1], z), (cos(a) * L * 0.6, c[1] + sin(a) * L * 0.6, z), (cos(a) * L, c[1] + sin(a) * L, z)], [0.015, 0.014, 0.007], 6), 'men', m); k.add(ball((0.034, 0.04, 0.011), 1), 'men', m, at((cos(a) * L * 0.86, c[1] + sin(a) * L * 0.86, z), (0, 0, a)))
    k.add(ball((0.045, 0.045, 0.03), 2), 'vang', VANG, at((0, c[1], c[2] + 0.14)))
    for s in (-1, 1):
        k.add(beam(0.62, 0.05, 0.42, 0.014, 3, 0.01, 0.01), 'go', GO3, at((s * 0.24, 1.98, 0.05), (0, 0, -s * 0.62)))
        for r in range(4):
            for j in range(5): t = 0.03 + r * 0.155; k.add(ball((0.095, 0.022, 0.052), 2, 0.6, 0.06), 'ngoi', pick(('#c0563a', '#ad4a30', '#cf6a48')), at((s * (0.02 + t * 0.81), 2.2 - t * 0.58, -0.13 + j * 0.09), (0, 0, -s * 0.62)))
    k.add(ball((0.05, 0.05, 0.26), 2, 0.8), 'ngoi', '#a4452c', at((0, 2.21, 0.05))); chum_ly(k, (0.02, 0.8, 0.09), 3, 0.95); chum_ly(k, (-0.24, 0.2, 0.2), 3, 0.95, (0, 0.6, 0.8)); chum_ly(k, (0.26, 0.17, 0.2), 2, 0.9, (0.2, 0.6, 0.8)); return xong(k)


TEN = ('leucuoi', 'sannhay', 'banhcuoi', 'dongho10')
H.main, H.A = H.main_, _A
H.GOC = {n: 7.0 * (i + 1) for i, n in enumerate(TEN)}
H.XOAY = {}
H.GIU = {'banhcuoi', 'dongho10'}
H.NHOM = tuple((n, globals()[n]) for n in TEN)
H.CHE = H.AO = {n: [n] for n in TEN}
H.XEM = {n: [n] for n in TEN}
H.RA = 'nuong-cuoi'
H.main()
