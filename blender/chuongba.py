# Ba món của chương ba "Sinh nhật bác Molly": vạc của Hermione, bánh kem chín nến, cây đèn trời buộc mận bay.
#   xem thử:  blender -b --factory-startup -P blender/chuongba.py -- xem anh.png <tên | tat> [khoảng cách]
#   xuất:     blender -b --factory-startup -P blender/chuongba.py -- xuat 2048   rồi   python3 blender/nen.py chuongba
import math
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.argv_goc = list(sys.argv)
import hangsoc as H  # noqa: E402
_A, H.main_, H.main = H.A, H.main, lambda: None
import vuon as V  # noqa: E402,F401  (chỉ mượn các hàm dựng, không chạy)
from hangsoc import B, DA, GO, GO2, GO3, GO4, pick, rr  # noqa: E402
from khoi import Nhom, at, ball, beam, lathe  # noqa: E402
from vuon import ROM, long_den, ong  # noqa: E402

pi, sin, cos = math.pi, math.sin, math.cos
DONG, DONG2, SAT, LA = '#c08a3a', '#8f6428', '#2f3a38', ('#5f9a38', '#74ad3f', '#4b8431')


def nhom(ten): k = Nhom(ten); k.O = at((H.GOC[ten], 0, 0)); k.T = k.O; return k


def xong(k): k.T = np.eye(4); return k


def cot(k, x, z, h, d=0.07, c=GO2, y=0.0): B(k, h, d, d, (x, y + h / 2, z), (0, 0, pi / 2), c)
def la(k, p, s=1.0, c=None, r=None): k.add(ball((0.062 * s, 0.018 * s, 0.045 * s), 1, 1, 0.2), 'bao', c or pick(LA), at(p, r or (rr(0.7), rr(3), 0.4 + rr(0.4))))
def hoa(k, p, c, s=1.0): [k.add(ball((0.02 * s, 0.012 * s, 0.02 * s), 1), 'men', c, at((p[0] + cos(a) * 0.022 * s, p[1], p[2] + sin(a) * 0.022 * s))) for a in (i * 2 * pi / 5 for i in range(5))]; k.add(ball((0.014 * s, 0.014 * s, 0.014 * s), 1), 'men', '#ffc93a', at((p[0], p[1] + 0.008, p[2])))


def _man(k, p, s=1.0, c='#f08a2c'):
    """Quả mận bay: bầu như củ cải, cuống ở dưới, ngọn chổng lên trời."""
    q = at(p, (rr(0.12), rr(2), rr(0.12)), s); k.add(lathe([(0.0, 0.0), (0.03, 0.008), (0.075, 0.05), (0.092, 0.1), (0.08, 0.15), (0.042, 0.19), (0.012, 0.225), (0.0, 0.25)], 14), 'men', c, q)
    for a in (i * 2 * pi / 5 for i in range(5)): k.add(ball((0.045, 0.006, 0.016), 1), 'bao', pick(LA), q @ at((cos(a) * 0.035, 0.0, sin(a) * 0.035), (0, -a, -0.35)))


def vac():
    """Vạc của Hermione: vạc đồng trên bếp than, sách phép, giá lọ thuốc, muôi khuấy."""
    k = nhom('vac'); x0 = -0.12
    for i in range(11): a = i / 11 * 2 * pi; k.add(ball((0.13, 0.09, 0.1), 2, 0.7, 0.18), 'da', pick(('#b9aa92', '#a8987f', '#c9bba0', '#94856f')), at((x0 + cos(a) * 0.52, 0.06, sin(a) * 0.52), (rr(0.2), -a, rr(0.2))))
    for i in range(6): a = i * 1.05 + 0.2; B(k, 0.5, 0.075, 0.07, (x0 + cos(a) * 0.17, 0.1 + 0.03 * (i % 2), sin(a) * 0.17), (0, -a, 0.16), pick(('#5a3a22', '#6e4528', '#4a2f1e')))
    for i in range(9): a = i * 2.4; r = 0.05 + 0.028 * i; k.add(lathe([(0.0, 0.0), (0.045, 0.03), (0.05, 0.07), (0.02, 0.15), (0.0, 0.2 + 0.05 * (i % 3))], 8), 'den', ('#ffb52e', '#ff8a2a', '#ffd257')[i % 3], at((x0 + cos(a) * r, 0.12, sin(a) * r), (rr(0.2), 0, rr(0.2))))
    for i in range(3): a = i * 2 * pi / 3 + 0.5; k.add(ong([(x0 + cos(a) * 0.6, 0.02, sin(a) * 0.6), (x0 + cos(a) * 0.5, 0.34, sin(a) * 0.5), (x0 + cos(a) * 0.38, 0.5, sin(a) * 0.38)], [0.035, 0.03, 0.028], 8), 'sat', SAT)
    # thân vạc: đồng đỏ gõ tay, miệng loe có gờ
    k.add(lathe([(0.0, 0.3), (0.2, 0.31), (0.36, 0.38), (0.455, 0.52), (0.47, 0.66), (0.42, 0.8), (0.385, 0.86), (0.4, 0.9), (0.45, 0.935), (0.465, 0.96), (0.44, 0.975), (0.4, 0.95), (0.37, 0.9), (0.38, 0.84)], 30, lambda a, i: 0.006 * sin(a * 11 + i * 1.7)), 'vang', '#c97b42', at((x0, 0, 0)))
    k.add(lathe([(0.452, 0.57), (0.482, 0.585), (0.484, 0.615), (0.455, 0.63)], 30), 'vang', '#9a5a30', at((x0, 0, 0)))
    for i in range(14): a = i / 14 * 2 * pi; k.add(ball((0.017, 0.017, 0.017), 1), 'vang', '#e8ad6a', at((x0 + cos(a) * 0.482, 0.6, sin(a) * 0.482)))
    for s in (-1, 1): k.add(ong([(x0 + s * 0.43 + s * sin(t) * 0.11, 0.8 - cos(t) * 0.1, 0) for t in np.linspace(0.1, pi - 0.1, 8)], [0.022] * 8, 8), 'sat', SAT)
    # nước thuốc tím phát sáng, bọt
    k.add(lathe([(0.375, 0.875), (0.37, 0.885), (0.0, 0.89)], 26), 'den', '#c56bff', at((x0, 0, 0)))
    for i in range(9): a = i * 2.2; r = 0.06 + 0.032 * i; s = 0.03 + 0.012 * (i % 3); k.add(ball((s, s * 0.7, s), 2), 'den', ('#e9b8ff', '#ffd0f2', '#b98bff')[i % 3], at((x0 + cos(a) * r, 0.895, sin(a) * r)))
    k.add(ong([(x0 + 0.12, 0.84, 0.05), (x0 + 0.3, 1.1, 0.12), (x0 + 0.46, 1.34, 0.18)], [0.022, 0.02, 0.026], 8), 'go', GO3)
    # chồng sách phép và lọ thuốc trên bệ gỗ bên phải
    B(k, 0.52, 0.05, 0.42, (0.66, 0.36, 0.06), c=GO3); [cot(k, 0.66 + sx * 0.2, 0.06 + sz * 0.15, 0.34, 0.055, GO2) for sx in (-1, 1) for sz in (-1, 1)]; B(k, 0.42, 0.035, 0.3, (0.66, 0.13, 0.06), c=GO2)
    for i, (c, w) in enumerate((('#8c3b2e', 0.34), ('#2f5f7a', 0.31), ('#4f7a45', 0.28))):
        y = 0.385 + i * 0.065; r_ = (0, 0.25 * (i - 1), 0); k.add(beam(w, 0.052, 0.24, 0.008), 'son', c, at((0.6, y + 0.028, 0.02), r_)); k.add(beam(w - 0.02, 0.036, 0.235, 0.004), 'bao', '#fff0d2', at((0.605, y + 0.028, 0.03), r_))
    # sách mở dựng trên chồng
    for s in (-1, 1): k.add(beam(0.17, 0.018, 0.23, 0.006), 'bao', '#fff4dc', at((0.6 + s * 0.083, 0.635, 0.06), (0.45, 0, s * 0.16))); k.add(beam(0.18, 0.012, 0.25, 0.005), 'son', '#6a3b6e', at((0.6 + s * 0.085, 0.618, 0.055), (0.45, 0, s * 0.16)))
    for i, (x, z, c, h) in enumerate(((0.86, 0.14, '#58c9a5', 0.17), (0.84, -0.06, '#ff8fb0', 0.13), (0.77, 0.22, '#ffd257', 0.11))):
        k.add(lathe([(0.02, 0.0), (0.05, 0.015), (0.055, h * 0.45), (0.024, h * 0.72), (0.022, h), (0.0, h)], 14), 'den', c, at((x, 0.388, z))); k.add(lathe([(0.02, h - 0.005), (0.024, h + 0.03), (0.0, h + 0.032)], 10), 'go', '#a9784a', at((x, 0.388, z)))
    for i in range(3): _man(k, (0.58 + 0.1 * i, 0.15, 0.04 + 0.06 * (i % 2)), 0.62)
    return xong(k)


def banhkem():
    """Bánh kem ba tầng của bác Molly trên bàn gỗ: chín cây nến, chín màu len."""
    k = nhom('banhkem'); n = 18
    k.add(lathe([(0.0, 0.5), (0.6, 0.5), (0.62, 0.52), (0.6, 0.55), (0.0, 0.552)], 26), 'go', GO3); k.add(lathe([(0.26, 0.0), (0.2, 0.05), (0.09, 0.12), (0.08, 0.4), (0.16, 0.5)], 16), 'go', GO2)
    V = [(cos(a) * r, y, sin(a) * r) for r, y in ((0.0, 0.56), (0.5, 0.56), (0.63, 0.555), (0.655, 0.42)) for a in np.linspace(0, 2 * pi, 37)[:-1]]
    V = [(x * (1 + (0.035 * sin(math.atan2(z, x) * 12) if y < 0.5 else 0)), y, z * (1 + (0.035 * sin(math.atan2(z, x) * 12) if y < 0.5 else 0))) for x, y, z in V]
    k.add((V, [[i * 36 + j, (i + 1) * 36 + j, (i + 1) * 36 + (j + 1) % 36, i * 36 + (j + 1) % 36] for i in range(3) for j in range(36)]), 'bao', '#fff6e2')
    k.add(lathe([(0.0, 0.565), (0.46, 0.565), (0.48, 0.58), (0.0, 0.585)], 26), 'men', '#e8dcc8')
    y = 0.585; T = ((0.4, 0.25, '#ffe9cf', '#e8604a'), (0.29, 0.22, '#fff3e0', '#f0a83a'), (0.18, 0.19, '#ffe9cf', '#5f9a4a'))
    for i, (r, h, c, c2) in enumerate(T):
        k.add(lathe([(0.0, y), (r * 0.98, y), (r, y + 0.02), (r, y + h - 0.03), (r * 0.95, y + h), (0.0, y + h)], 26), 'vua', c)
        # kem chảy viền trên, hạt kem viền dưới
        k.add(lathe([(0.0, y + h - 0.004), (r * 0.97, y + h), (r * 1.03, y + h - 0.025), (r * 1.02, y + h - 0.065), (r * 0.99, y + h - 0.07)], 40, lambda a, q, r=r: 0.012 * sin(a * 9) * (q > 2)), 'men', '#fffaf0')
        for j in range(int(n * r / 0.28)): a = j / int(n * r / 0.28) * 2 * pi; k.add(ball((0.036, 0.03, 0.036), 1), 'men', '#fffaf0', at((cos(a) * (r + 0.012), y + 0.024, sin(a) * (r + 0.012)))); k.add(ball((0.021, 0.021, 0.021), 1), 'men', c2, at((cos(a) * (r * 1.01), y + h - 0.085 - 0.02 * (j % 2), sin(a) * (r * 1.01)))) if j % 2 == 0 else None
        y += h
    # chữ M bằng kem đỏ ở tầng dưới
    P = [(-0.11, 0.63), (-0.075, 0.76), (0.0, 0.67), (0.075, 0.76), (0.11, 0.63)]
    for a, b in zip(P, P[1:]): k.add(ong([(a[0], a[1], math.sqrt(0.4 ** 2 - a[0] ** 2) + 0.012), (b[0], b[1], math.sqrt(0.4 ** 2 - b[0] ** 2) + 0.012)], [0.017, 0.017], 8), 'men', '#c8432e')
    L = ('#c8432e', '#f0a83a', '#4f9bc4', '#5f9a4a', '#8a5aa8', '#e87a9a', '#e8772a', '#3fa89a', '#d9b23a')
    for i in range(9):
        a = i / 8 * 2 * pi if i < 8 else 0; r, yy = (0.235, 1.055) if i < 8 else (0.0, 1.245); p = (cos(a) * r, yy, sin(a) * r)
        k.add(lathe([(0.013, 0.0), (0.013, 0.12), (0.0, 0.122)], 8), 'men', L[i], at(p)); [k.add(ong([(p[0] + cos(t + q) * 0.0145, yy + 0.02 + 0.03 * q, p[2] + sin(t + q) * 0.0145) for t in np.linspace(0, pi, 4)], [0.004] * 4, 4), 'men', '#fff6e2') for q in range(3)]
        k.add(lathe([(0.0, 0.0), (0.014, 0.018), (0.011, 0.04), (0.0, 0.07)], 8), 'den', '#ffd257', at((p[0], yy + 0.128, p[2])))
    for i in range(7): a = i * 0.9 + 0.3; k.add(ball((0.045, 0.045, 0.045), 2), 'men', ('#d9402e', '#e8604a')[i % 2], at((cos(a) * 0.345, 0.865, sin(a) * 0.345))); k.add(ball((0.03, 0.006, 0.014), 1), 'bao', '#5f9a38', at((cos(a) * 0.345 + 0.02, 0.912, sin(a) * 0.345), (0, a, 0.3)))
    return xong(k)


def dentroi():
    """Cây đèn trời: ba đèn giấy buộc vào mận bay, neo bằng dây vào cọc gỗ."""
    k = nhom('dentroi')
    for i in range(8): a = i / 8 * 2 * pi; k.add(ball((0.1, 0.07, 0.08), 2, 0.7, 0.18), 'da', pick(('#b9aa92', '#c9bba0', '#94856f')), at((cos(a) * 0.24, 0.045, sin(a) * 0.24), (0, -a, 0)))
    cot(k, 0, 0, 0.95, 0.085, GO3); k.add(ball((0.075, 0.06, 0.075), 2), 'go', GO4, at((0, 0.97, 0))); B(k, 0.42, 0.045, 0.045, (0, 0.8, 0), (0, 0.4, 0), GO2); B(k, 0.42, 0.045, 0.045, (0, 0.62, 0), (0, 0.4 + pi / 2, 0), GO2)
    for i in range(5): k.add(ong([(cos(t) * 0.055, 0.44 + i * 0.022, sin(t) * 0.055) for t in np.linspace(0, 2 * pi, 9)], [0.011] * 9, 5), 'bao', '#c9a26a')
    for i in range(12): a = i * 0.9; la(k, (cos(a) * 0.17, 0.05 + 0.03 * (i % 3), sin(a) * 0.17), 1.5)
    for i, (x, z, y, g, c) in enumerate(((-0.38, 0.1, 1.18, (-0.19, 0.8, 0.08), '#ffb347'), (0.36, 0.14, 1.36, (0.19, 0.8, -0.08), '#ff9a4a'), (0.02, -0.12, 1.68, (0.0, 0.98, 0.0), '#ffc861'))):
        k.add(ong([g, ((g[0] + x) / 2 + 0.03, (g[1] + y) / 2 - 0.02, (g[2] + z) / 2), (x, y, z)], [0.007] * 3, 5), 'bao', '#e8d6b0')
        k.add(lathe([(0.06, 0.0), (0.11, 0.03), (0.15, 0.13), (0.145, 0.24), (0.09, 0.32), (0.05, 0.335), (0.0, 0.335)], 8), 'den', c, at((x, y, z), (0, i, 0)))
        for a in (j * pi / 4 for j in range(8)): k.add(ong([(x + cos(a + i) * r, y + h, z - sin(a + i) * r) for r, h in ((0.062, 0.0), (0.113, 0.03), (0.153, 0.13), (0.148, 0.24), (0.092, 0.32))], [0.006] * 5, 4), 'go', '#a9683a')
        k.add(lathe([(0.064, -0.012), (0.07, 0.0), (0.062, 0.012)], 12), 'go', GO4, at((x, y, z)))
        for j in range(5): a = j * 2 * pi / 5 + i; r = 0.075 + 0.015 * (j % 2); h = 0.46 + 0.05 * (j % 3); k.add(ong([(x, y + 0.33, z), (x + cos(a) * r, y + h, z + sin(a) * r)], [0.005, 0.005], 4), 'bao', '#7fa04a'); _man(k, (x + cos(a) * r, y + h, z + sin(a) * r), 0.72, ('#f08a2c', '#f5a23a', '#e8702a')[j % 3])
    return xong(k)


TEN = ('vac', 'banhkem', 'dentroi')
H.main, H.A = H.main_, _A
H.GOC = {n: 6.0 * (i + 1) for i, n in enumerate(TEN)}
H.XOAY = {}
H.GIU = set(TEN)
H.NHOM = tuple((n, globals()[n]) for n in TEN)
H.CHE = H.AO = {n: [n] for n in TEN}
H.XEM = {n: [n] for n in TEN}
H.RA = 'nuong-chuongba'
if H.A[0] == 'xem':
    if H.A[2] == 'tat': H.XEM = {'tat': list(TEN)}; H.GOC = {n: (i % 2) * 2.6 - 1.2 for i, n in enumerate(TEN)}; Z = {n: (i // 2) * 2.6 - 3.0 for i, n in enumerate(TEN)}
    else: H.GOC = {n: 0.2 for n in TEN}; Z = {n: 0.0 for n in TEN}
    def nhom(ten): k = Nhom(ten); k.O = at((H.GOC[ten], 0, Z[ten])); k.T = k.O; return k
H.main()
