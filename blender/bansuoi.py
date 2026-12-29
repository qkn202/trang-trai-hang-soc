# Hai món quà màn 10: Bản Đồ Đạo Tặc trên giá vẽ (trò Dò Mìn của Harry) và bồn cá Plimpy (trò Bắn Cá của Luna). Cùng khối, chất liệu và cách nướng với bepmolly.py.
#   xem thử:  blender -b --factory-startup -P blender/bansuoi.py -- xem anh.png bando [khoảng cách]
#   xuất:     blender -b --factory-startup -P blender/bansuoi.py -- xuat 1024   rồi   python3 blender/nen.py bansuoi
import math
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hangsoc as H  # noqa: E402
_A, H.main_, H.main = H.A, H.main, lambda: None
import vuon as V  # noqa: E402,F401  (chỉ mượn các hàm dựng, không chạy)
from hangsoc import B, GO, GO2, GO3, pick, rr  # noqa: E402
from khoi import Nhom, at, ball, beam, lathe  # noqa: E402
from vuon import ong  # noqa: E402

pi, sin, cos = math.pi, math.sin, math.cos


def nhom(ten): k = Nhom(ten); k.O = at((H.GOC[ten], 0, 0)); k.T = k.O; return k


def bando():
    """Giá vẽ gỗ, tấm bản đồ da dê cuộn hai đầu: nét mực vẽ lâu đài, dấu chân, ba lá cờ đỏ. Đèn bão treo một bên, quả bom phân đã gỡ nằm dưới chân."""
    k = nhom('bando'); ng = -0.2  # giá ngả ra sau
    for s in (-1, 1): B(k, 1.75, 0.075, 0.07, (s * 0.42, 0.84, 0.02), (ng, 0, pi / 2 + s * 0.06), GO2, 4, 0.014)
    B(k, 1.55, 0.07, 0.065, (0, 0.74, -0.36), (0.3, 0, pi / 2), GO3, 4, 0.014); B(k, 1.06, 0.07, 0.06, (0, 1.6, -0.12), (ng, 0, 0), GO2, 4, 0.012); B(k, 1.14, 0.06, 0.16, (0, 0.46, 0.17), (ng, 0, 0), GO, 4, 0.012)
    T = at((0, 1.03, 0.09), (ng, 0, 0)); d = lambda x, y, z=0.02, r=(0, 0, 0): T @ at((x, y, z), r)
    k.add(beam(0.98, 0.98, 0.024, 0.012, 9), 'bao', '#ecd49a', T); k.add(beam(0.9, 0.9, 0.012, 0.006, 7), 'bao', '#f4e2b2', d(0, 0, 0.012))
    for s in (-1, 1): k.add(beam(1.04, 0.075, 0.075, 0.034, 9), 'bao', '#dcbd7c', d(0, s * 0.5, 0.026)); [k.add(ball((0.034, 0.046, 0.046), 2), 'go', GO3, d(q * 0.55, s * 0.5, 0.026)) for q in (-1, 1)]
    muc = '#6b3f1f'; net = lambda P, r=0.0075: k.add(ong([tuple((T @ at((x, y, 0.024)))[:3, 3]) for x, y in P], [r] * len(P), 5), 'dasach', muc)
    # lâu đài: tường, bốn tháp nhọn, cổng
    net([(-0.34, -0.12), (-0.34, 0.12), (-0.18, 0.12), (-0.18, 0.02), (0.18, 0.02), (0.18, 0.16), (0.34, 0.16), (0.34, -0.12), (-0.34, -0.12)]); net([(-0.36, 0.12), (-0.26, 0.29), (-0.16, 0.12)]); net([(0.16, 0.16), (0.26, 0.34), (0.36, 0.16)]); net([(-0.08, 0.02), (-0.08, 0.2), (0.0, 0.36), (0.08, 0.2), (0.08, 0.02)]); net([(-0.06, -0.12), (-0.06, -0.02), (0.0, 0.02), (0.06, -0.02), (0.06, -0.12)], 0.006)
    for x, y in ((-0.26, 0.02), (0.26, 0.06), (0.0, 0.16)): net([(x - 0.03, y - 0.035), (x - 0.03, y + 0.035), (x + 0.03, y + 0.035), (x + 0.03, y - 0.035), (x - 0.03, y - 0.035)], 0.005)
    # dấu chân đi vòng quanh lâu đài
    for i in range(9): a = -2.75 + i * 0.29; x, y = 0.37 * cos(a), -0.2 + 0.2 * sin(a); [k.add(ball((0.016, 0.026, 0.006), 1), 'dasach', '#8a5228', d(x + s * 0.017, y + s * 0.012, 0.02, (0, 0, a))) for s in (-1, 1)]
    # ba lá cờ đỏ ghim trên bản đồ
    for x, y in ((-0.3, -0.27), (0.08, -0.34), (0.33, 0.28)): k.add(ong([tuple((T @ at((x, y, 0.02)))[:3, 3]), tuple((T @ at((x, y + 0.13, 0.05)))[:3, 3])], [0.009, 0.007], 6), 'vang', '#d8a03c'); k.add(beam(0.1, 0.066, 0.012, 0.005, 2), 'bao', '#d6352f', d(x + 0.055, y + 0.1, 0.045, (0, 0.25, 0.05))); k.add(ball((0.013, 0.013, 0.013), 1), 'vang', '#e8b84a', d(x, y + 0.14, 0.052))
    k.add(ball((0.06, 0.06, 0.018), 3), 'men', '#a3231f', d(0.36, -0.36, 0.02)); k.add(ball((0.03, 0.03, 0.02), 2), 'men', '#c43a32', d(0.36, -0.36, 0.03))
    # đèn bão treo ở đầu thanh ngang
    k.add(ong([(0.52, 1.58, -0.12), (0.6, 1.6, -0.1), (0.62, 1.5, -0.08)], [0.012] * 3, 6), 'sat', '#4a4038'); k.add(lathe([(0.0, 0.0), (0.07, 0.0), (0.075, 0.03), (0.06, 0.035)], 14), 'sat', '#54483c', at((0.62, 1.24, -0.08))); k.add(lathe([(0.052, 0.035), (0.066, 0.09), (0.05, 0.17)], 14), 'den', '#ffd36a', at((0.62, 1.24, -0.08))); k.add(lathe([(0.075, 0.165), (0.05, 0.21), (0.02, 0.235), (0.0, 0.24)], 14), 'sat', '#54483c', at((0.62, 1.24, -0.08)))
    # quả bom phân đã gỡ, thắt nơ xanh
    q = (-0.36, 0.13, 0.3); k.add(ball((0.13, 0.13, 0.13), 4), 'men', '#8a5a34', at(q)); k.add(lathe([(0.0, 0.14), (0.045, 0.135), (0.05, 0.105)][::-1], 14), 'vang', '#d8a03c', at((q[0], q[1], q[2]))); k.add(lathe([(0.128, -0.022), (0.136, 0.0), (0.128, 0.022)], 26), 'bao', '#4fae6e', at(q)); [k.add(ball((0.05, 0.03, 0.022), 2), 'bao', '#4fae6e', at((q[0] + s * 0.045, q[1] + 0.012, q[2] + 0.135), (0, 0, s * 0.4))) for s in (-1, 1)]; k.add(ball((0.018, 0.018, 0.018), 1), 'bao', '#3f9a5c', at((q[0], q[1], q[2] + 0.145)))
    k.T = np.eye(4); return k


def beca():
    """Bồn cá Plimpy: vỏ sò lớn đựng nước đặt trên đá suối, hai chú Plimpy ló lên, san hô, cỏ nước và viên ngọc."""
    k = nhom('beca')
    for i in range(11): a = i * 0.571 + rr(0.1); r = 0.36 + rr(0.03); k.add(ball((0.15 + rr(0.03), 0.1 + rr(0.02), 0.13 + rr(0.02)), 2, 1, 0.16), 'dasach', pick(('#a9a293', '#97907f', '#b7ae9b')), at((r * cos(a), 0.075, r * sin(a)), (0, a, 0)))
    for i in range(6): a = i * 1.047 + 0.3; k.add(ball((0.14, 0.1, 0.13), 2, 1, 0.16), 'dasach', pick(('#a9a293', '#8f8878')), at((0.2 * cos(a), 0.18, 0.2 * sin(a)), (0, a, 0)))
    # vỏ sò: lòng chảo có gân, mép lượn, tấm vỏ sau dựng lên như lưng ghế
    gan = lambda a, i: 0.02 * cos(a * 14) * (i / 5); k.add(lathe([(0.0, 0.0), (0.2, 0.01), (0.38, 0.07), (0.52, 0.17), (0.6, 0.29), (0.63, 0.35)], 84, gan), 'men', '#f2cdb4', at((0, 0.22, 0))); k.add(lathe([(0.63, 0.35), (0.62, 0.375), (0.57, 0.35), (0.53, 0.3)], 84, lambda a, i: 0.02 * cos(a * 14)), 'men', '#fff0e2', at((0, 0.22, 0)))
    for i in range(9):
        t = (i - 4) / 4; a = pi / 2 + t * 0.95; L = 0.62 - 0.1 * t * t; P = [(0.1 * t, 0.5, -0.42), (cos(a) * L * 0.55, 0.5 + sin(a) * L * 0.55, -0.52), (cos(a) * L, 0.5 + sin(a) * L, -0.46)]; k.add(ong(P, [0.03, 0.075, 0.062], 9), 'men', pick(('#f2cdb4', '#f7d8c4')))
        k.add(ball((0.068, 0.06, 0.066), 2), 'men', '#fff0e2', at((cos(a) * (L + 0.015), 0.5 + sin(a) * (L + 0.015), -0.452)))
    k.add(lathe([(0.57, -0.02), (0.575, 0.0), (0.3, 0.005), (0.02, 0.006)], 48), 'nuoc', '#2f9fb8', at((0, 0.578, 0)))
    for r, x, z in ((0.27, -0.17, 0.12), (0.36, -0.15, 0.1), (0.19, 0.27, 0.2)): k.add(ong([(x + r * cos(i * 0.2618), 0.587, z + r * sin(i * 0.2618)) for i in range(25)], [0.007] * 25, 4), 'nuoc', '#d6f7f8')
    # cá Plimpy: thân tròn xanh, vây cam, cần câu đèn trước trán
    def plimpy(x, y, z, c, quay, ngua):
        M = at((x, y, z), (0, quay, 0)) @ at((0, 0, 0), (0, 0, ngua)); g = lambda p, r=(0, 0, 0): M @ at(p, r); k.add(ball((0.2 * c, 0.17 * c, 0.16 * c), 4), 'men', '#2f6fd0', g((0, 0, 0))); k.add(ball((0.13 * c, 0.1 * c, 0.13 * c), 3), 'men', '#7db4f0', g((0.05 * c, -0.07 * c, 0)))
        for s in (-1, 1): k.add(ball((0.05 * c, 0.055 * c, 0.03 * c), 3), 'men', '#fff6e0', g((0.11 * c, 0.055 * c, s * 0.115 * c), (0, -s * 0.5, 0))); k.add(ball((0.026 * c, 0.034 * c, 0.016 * c), 2), 'men', '#2a1a12', g((0.135 * c, 0.055 * c, s * 0.135 * c), (0, -s * 0.5, 0))); k.add(ball((0.075 * c, 0.03 * c, 0.05 * c), 2), 'men', '#f08a2c', g((-0.04 * c, -0.03 * c, s * 0.17 * c), (s * 0.5, s * 0.6, 0)))
        for q, e in ((0.5, 1), (-0.5, 1), (0, 0.8)): k.add(ball((0.1 * c * e, 0.036 * c, 0.03 * c), 2), 'men', '#f08a2c', g((-0.25 * c, 0.055 * c * (q * 2), 0), (0, 0, -q)))
        k.add(ball((0.07 * c, 0.05 * c, 0.02 * c), 2), 'men', '#f08a2c', g((-0.03 * c, 0.175 * c, 0), (0, 0, 0.4))); k.add(ong([tuple((M @ at(p))[:3, 3]) for p in ((0.06 * c, 0.15 * c, 0), (0.1 * c, 0.28 * c, 0), (0.2 * c, 0.31 * c, 0), (0.25 * c, 0.24 * c, 0))], [0.012 * c, 0.01 * c, 0.009 * c, 0.008 * c], 6), 'men', '#2f6fd0'); k.add(ball((0.04 * c, 0.04 * c, 0.04 * c), 3), 'den', '#ffd36a', g((0.255 * c, 0.21 * c, 0)))
        k.add(ong([tuple((M @ at(p))[:3, 3]) for p in ((0.18 * c, -0.045 * c, 0.055 * c), (0.2 * c, -0.03 * c, 0), (0.18 * c, -0.045 * c, -0.055 * c))], [0.008 * c] * 3, 5), 'men', '#1d3f7a')
    plimpy(-0.17, 0.7, 0.12, 1.25, -0.75, 0.42); plimpy(0.27, 0.62, 0.2, 0.82, -2.3, 0.12)
    # san hô, cỏ nước, viên ngọc trên mép
    def sanho(x, y, z, c, n, mau):
        for i in range(n): a = i * 6.283 / n + 0.4; P = [(x, y, z), (x + cos(a) * 0.05 * c, y + 0.13 * c, z + sin(a) * 0.05 * c), (x + cos(a) * 0.12 * c, y + (0.26 + rr(0.05)) * c, z + sin(a) * 0.1 * c)]; k.add(ong(P, [0.03 * c, 0.024 * c, 0.018 * c], 7), 'men', mau); k.add(ball((0.026 * c,) * 3, 2), 'men', '#ffd2a8', at(P[2])); k.add(ong([P[1], (P[1][0] - sin(a) * 0.08 * c, P[1][1] + 0.1 * c, P[1][2] + cos(a) * 0.08 * c)], [0.02 * c, 0.014 * c], 6), 'men', mau)
    sanho(0.36, 0.5, -0.2, 1.15, 5, '#ee7a4e'); sanho(-0.46, 0.18, 0.36, 0.8, 4, '#f0a04a')
    for i in range(5): x = -0.4 + i * 0.045; k.add(ong([(x, 0.5, -0.2 + 0.02 * i), (x - 0.03, 0.68, -0.21), (x + 0.03, 0.84 + 0.04 * (i % 3), -0.2), (x - 0.01, 0.98 + 0.05 * (i % 2), -0.22)], [0.02, 0.024, 0.018, 0.005], 5), 'la', pick(('#5f9a48', '#74ac52')))
    k.add(ball((0.085, 0.085, 0.085), 4), 'men', '#fff8ee', at((0.5, 0.21, 0.34))); k.add(lathe([(0.0, 0.0), (0.09, 0.01), (0.14, 0.05), (0.15, 0.075)], 40, lambda a, i: 0.008 * cos(a * 11) * (i / 3)), 'men', '#e7b7c4', at((0.5, 0.1, 0.34)))
    k.T = np.eye(4); return k


TEN = ('bando', 'beca')
H.main, H.A = H.main_, _A
H.GOC = {n: 6.0 * (i + 1) for i, n in enumerate(TEN)}
H.XOAY = {}
H.GIU = set(TEN)
H.NHOM = tuple((n, globals()[n]) for n in TEN)
H.CHE = H.AO = {n: [n] for n in TEN}
H.XEM = {n: [n] for n in TEN}
H.RA = 'nuong-bansuoi'
if H.A[0] == 'xem': H.GOC = {n: 0.2 for n in TEN}
H.main()
