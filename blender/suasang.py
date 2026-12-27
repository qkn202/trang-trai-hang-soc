# Sáu món sửa sang của Hang Sóc, mỗi món lớn dần theo bậc: tên không số là bậc một, thêm 2 và 3 là phần cộng vào ở bậc sau.
#   xem thử:  blender -b --factory-startup -P blender/suasang.py -- xem anh.png <tên | tat> [khoảng cách]
#   xuất:     blender -b --factory-startup -P blender/suasang.py -- xuat 2048   rồi   python3 blender/nen.py suasang
import math
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.argv_goc = list(sys.argv)
import hangsoc as H  # noqa: E402
_A, H.main_, H.main = H.A, H.main, lambda: None
import vuon as V  # noqa: E402,F401  (chỉ mượn các hàm dựng, không chạy)
from hangsoc import huong, B, DA, GO, GO2, GO3, GO4, pick, rr  # noqa: E402
from khoi import grid, Nhom, at, ball, beam, lathe  # noqa: E402
from vuon import ROM, long_den, ong  # noqa: E402
import bocu as X  # noqa: E402

pi, sin, cos = math.pi, math.sin, math.cos
DONG, DONG2, SAT, LA = '#c08a3a', '#8f6428', '#2f3a38', ('#5f9a38', '#74ad3f', '#4b8431')


def nhom(ten): k = Nhom(ten); k.O = at((H.GOC[ten], 0, 0)); k.T = k.O; return k


def xong(k): k.T = np.eye(4); return k


def cot(k, x, z, h, d=0.07, c=GO2, y=0.0): B(k, h, d, d, (x, y + h / 2, z), (0, 0, pi / 2), c)
def la(k, p, s=1.0, c=None, r=None): k.add(ball((0.062 * s, 0.018 * s, 0.045 * s), 1, 1, 0.2), 'bao', c or pick(LA), at(p, r or (rr(0.7), rr(3), 0.4 + rr(0.4))))
def hoa(k, p, c, s=1.0): [k.add(ball((0.02 * s, 0.012 * s, 0.02 * s), 1), 'men', c, at((p[0] + cos(a) * 0.022 * s, p[1], p[2] + sin(a) * 0.022 * s))) for a in (i * 2 * pi / 5 for i in range(5))]; k.add(ball((0.014 * s, 0.014 * s, 0.014 * s), 1), 'men', '#ffc93a', at((p[0], p[1] + 0.008, p[2])))


def o_banh(k, p, s=1.0, r=0.0, dai=False):
    k.add(ball((0.145 * s if dai else 0.1 * s, 0.07 * s, 0.075 * s if dai else 0.1 * s), 3, 0.9, 0.06), 'bao', pick(('#c97f38', '#d18d42', '#b96f2c')), at(p, (0, r, 0)))
    c, d = cos(r), sin(r)
    for i in (-1, 0, 1): t = i * 0.062 * s; k.add(ong([(p[0] + t * c - 0.03 * s * d, p[1] + 0.062 * s, p[2] - t * d - 0.03 * s * c), (p[0] + (t + 0.02) * c, p[1] + 0.071 * s, p[2] - (t + 0.02) * d), (p[0] + (t + 0.03) * c + 0.03 * s * d, p[1] + 0.062 * s, p[2] - (t + 0.03) * d + 0.03 * s * c)], [0.009 * s] * 3, 5), 'bao', '#f0c98a')


def kebanh():
    """Kệ phơi bánh hai tầng."""
    k = nhom('kebanh')
    for x in (-0.88, 0.88):
        for z in (-0.2, 0.2): cot(k, x, z, 1.0 if z > 0 else 1.16)
        B(k, 0.44, 0.05, 0.05, (x, 0.3, 0), (0, pi / 2, 0), GO2); B(k, 0.44, 0.05, 0.05, (x, 0.74, 0), (0, pi / 2, 0), GO2)
    for y, t in ((0.34, 0.16), (0.78, 0.2)):
        for i in range(4): B(k, 1.86, 0.035, 0.105, (0, y, -0.17 + i * 0.113), (t, 0, 0), pick((GO, GO3)))
        B(k, 1.8, 0.05, 0.03, (0, y - 0.02 + (0.0 if y < 0.5 else -0.02), 0.22), c=GO2)
    for i in range(6): o_banh(k, (-0.7 + i * 0.28, 0.44, 0.06 + rr(0.02)), 1.0, 0.3 + rr(0.3), i % 2 == 0)
    for i in range(5): o_banh(k, (-0.6 + i * 0.3, 0.88, 0.04 + rr(0.02)), 1.02, -0.3 + rr(0.4), i % 2 == 1)
    B(k, 1.9, 0.05, 0.05, (0, 1.14, -0.2), c=GO2); return xong(k)


def kebanh2():
    """Mái vải sọc đỏ và hai cái bánh nướng."""
    k = nhom('kebanh2'); n = 10
    for x in (-0.92, 0.92): cot(k, x, 0.36, 1.28, 0.045, GO2); cot(k, x, -0.24, 1.6, 0.045, GO2)
    for i in range(n):
        x = -0.99 + (i + 0.5) * 1.98 / n; c = '#c8432e' if i % 2 else '#fff0d2'
        k.add(beam(0.7, 0.022, 1.98 / n, 0.004, 2, 0.01, 0.004), 'bao', c, at((x, 1.47, 0.08), (0, pi / 2, 0)) @ at((0, 0, 0), (0, 0, 0.42)))
        k.add(ball((0.098, 0.075, 0.016), 2), 'bao', c, at((x, 1.3, 0.405), (0.1, 0, 0)))
    for x in (-0.52, 0.45): k.add(lathe([(0.02, 0.0), (0.12, 0.005), (0.15, 0.05), (0.16, 0.055)], 18), 'vang', '#b57234', at((x, 1.0 - 0.02, -0.12))); k.add(ball((0.14, 0.05, 0.14), 2, 1, 0.05), 'bao', '#e0a24a', at((x, 1.035, -0.12)))
    B(k, 1.7, 0.03, 0.2, (0, 0.965, -0.13), c=GO3); return xong(k)


def kebanh3():
    """Dãy chảo đồng, đèn bão và biển phấn."""
    k = nhom('kebanh3')
    for i, (x, r) in enumerate(((-0.62, 0.1), (-0.36, 0.085), (-0.13, 0.07))):
        y = 1.1 - r; k.add(lathe([(0.01, 0.0), (r * 0.9, 0.004), (r, 0.03), (r * 1.04, 0.032)], 16), 'vang', '#d0793a', at((x, y - 0.03, 0.4), (pi / 2, 0, 0))); k.add(ong([(x, y + r * 0.7, 0.42), (x, y + r + 0.12, 0.42)], [0.011, 0.009], 6), 'vang', DONG2)
    B(k, 1.8, 0.03, 0.03, (0, 1.24, 0.41), c=GO2); long_den(k, at((0.66, 0.84, 0.42)), 0.72)
    k.T = k.O @ at((0.98, 0.27, 0.52), (-0.18, -0.35, 0)); B(k, 0.4, 0.54, 0.03, (0, 0, 0), c=GO2); k.add(beam(0.33, 0.46, 0.012, 0.003, 1), 'son', '#2c3b36', at((0, 0, 0.018)))
    for y, w in ((0.13, 0.18), (0.04, 0.24), (-0.05, 0.2)): k.add(ong([(-w / 2, y, 0.028), (0, y + 0.01, 0.028), (w / 2, y, 0.028)], [0.007] * 3, 4), 'bao', '#fff4da')
    k.add(ball((0.05, 0.03, 0.006), 1), 'bao', '#f0c98a', at((0, -0.15, 0.028))); k.T = k.O; return xong(k)


def bomnuoc():
    """Bơm tay và chum nước."""
    k = nhom('bomnuoc'); [k.add(ball((0.13 + rr(0.03), 0.055, 0.12), 2, 0.8, 0.2), 'da', pick(DA), at((cos(a) * 0.34 - 0.12, 0.02, sin(a) * 0.3 - 0.18), (rr(0.2), a, 0))) for a in (i * 2 * pi / 8 for i in range(8))]
    k.add(lathe([(0.13, 0.03), (0.14, 0.07), (0.08, 0.1), (0.075, 0.62), (0.1, 0.64), (0.115, 0.8), (0.12, 0.98), (0.09, 1.0), (0.05, 1.04), (0.02, 1.06)], 16), 'son', '#3f7a5a', at((-0.14, 0, -0.2)))
    for y in (0.62, 0.98): k.add(lathe([(0.1, y - 0.02), (0.128, y - 0.008), (0.128, y + 0.012), (0.1, y + 0.024)], 16), 'vang', DONG, at((-0.14, 0, -0.2)))
    k.add(ong([(-0.14, 0.76, -0.12), (-0.12, 0.78, 0.04), (-0.1, 0.74, 0.12), (-0.1, 0.64, 0.14)], [0.05, 0.045, 0.045, 0.05], 10), 'son', '#3f7a5a'); k.add(ong([(-0.14, 1.06, -0.2), (-0.16, 1.2, -0.24), (-0.3, 1.24, -0.34), (-0.52, 1.02, -0.46), (-0.58, 0.9, -0.5)], [0.022, 0.024, 0.024, 0.022, 0.03], 8), 'son', SAT); k.add(ball((0.045, 0.045, 0.045), 2), 'son', '#c8432e', at((-0.585, 0.88, -0.505)))
    for a in range(16): t = a * pi / 8; k.add(beam(0.4, 0.108, 0.035, 0.008, 2, 0.01, 0.02), 'go', pick((GO, GO3, GO)), at((cos(t) * 0.265 - 0.08, 0.22, sin(t) * 0.265 + 0.24), (0, -t + pi / 2, 0)) @ at((0, 0, 0), (0, 0, pi / 2)))
    for y in (0.1, 0.34): k.add(ong([(cos(a) * 0.292 - 0.08, y, sin(a) * 0.292 + 0.24) for a in np.linspace(0, 2 * pi, 27)], [0.016] * 27, 6), 'son', SAT)
    k.add(lathe([(0.0, 0.352), (0.12, 0.354), (0.25, 0.352)], 22), 'nuoc', '#5fb9d6', at((-0.08, 0, 0.24))); k.add(ong([(-0.1, 0.62, 0.14), (-0.1, 0.36, 0.16)], [0.026, 0.034], 8), 'nuoc', '#bfe8f2'); return xong(k)


def bomnuoc2():
    """Máng tre và chum thứ hai."""
    k = nhom('bomnuoc2')
    for a in range(5): k.add(beam(0.98, 0.022, 0.05, 0.006, 3, 0.0, 0.006), 'go', pick(('#c9a45a', '#b8934a', '#d4b36a')), at((0.3, 0.44 + (a - 2) ** 2 * 0.013, 0.24 + (a - 2) * 0.042), (0, 0, -0.1)))
    for x, h in ((-0.02, 0.4), (0.62, 0.34)): cot(k, x + 0.12, 0.34, h, 0.035, GO2); cot(k, x + 0.12, 0.14, h, 0.035, GO2)
    k.add(lathe([(0.13, 0.0), (0.19, 0.06), (0.21, 0.18), (0.17, 0.3), (0.13, 0.33), (0.15, 0.36), (0.12, 0.35), (0.0, 0.3)], 20), 'son', '#b5663a', at((0.5, 0, -0.32))); [k.add(ong([(0.5 + cos(a) * 0.212, y, -0.32 + sin(a) * 0.212) for a in np.linspace(0, 2 * pi, 21)], [0.009] * 21, 5), 'son', '#efd9a8') for y in (0.17, 0.21)]
    k.add(lathe([(0.1, 0.0), (0.145, 0.03), (0.15, 0.2), (0.16, 0.21), (0.13, 0.2), (0.0, 0.17)], 16), 'men', '#8fa6a0', at((0.66, 0, 0.3))); k.add(lathe([(0.0, 0.18), (0.13, 0.18)], 16), 'nuoc', '#5fb9d6', at((0.66, 0, 0.3))); return xong(k)


def bomnuoc3():
    """Cối xay gió nhỏ kéo bơm."""
    k = nhom('bomnuoc3'); P = [(-0.3, -0.36), (0.02, -0.36), (0.02, -0.06), (-0.3, -0.06)]; T = (-0.14, -0.2)
    for x, z in P: k.add(ong([(x + (x - T[0]) * 0.5, 0, z + (z - T[1]) * 0.5), (T[0] + (x - T[0]) * 0.3, 2.0, T[1] + (z - T[1]) * 0.3)], [0.03, 0.024], 7), 'go', GO2)
    for y, f in ((0.55, 1.18), (1.2, 0.79)):
        for i in range(4): (x0, z0), (x1, z1) = P[i], P[(i + 1) % 4]; k.add(ong([(T[0] + (x0 - T[0]) * f, y, T[1] + (z0 - T[1]) * f), (T[0] + (x1 - T[0]) * f, y, T[1] + (z1 - T[1]) * f)], [0.018, 0.018], 6), 'go', GO3)
    k.add(ball((0.1, 0.09, 0.12), 2, 0.8), 'son', '#c8432e', at((T[0], 2.06, T[1]))); k.add(ong([(T[0], 2.06, T[1]), (T[0], 2.06, T[1] + 0.2)], [0.024, 0.024], 7), 'son', SAT)
    for i in range(8): a = i * pi / 4 + 0.2; k.add(beam(0.44, 0.13, 0.014, 0.004, 1), 'go', '#fff0d2' if i % 2 else '#c8432e', at((T[0], 2.06, T[1] + 0.19), (0, 0, a)) @ at((0.32, 0, 0), (0.42, 0, 0)))
    k.add(ball((0.05, 0.05, 0.04), 2), 'vang', DONG, at((T[0], 2.06, T[1] + 0.23))); k.add(beam(0.34, 0.2, 0.014, 0.004, 1), 'go', '#e0a24a', at((T[0], 2.08, T[1] - 0.32), (0, pi / 2, 0))); return xong(k)


def khomco():
    """Máng cỏ khô có mái nhỏ."""
    k = nhom('khomco')
    for s in (-1, 1): B(k, 0.78, 0.055, 0.055, (s * 0.8, 0.32, 0.1), (0, 0, pi / 2), GO2); B(k, 0.92, 0.055, 0.055, (s * 0.8, 0.44, -0.18), (0, 0, pi / 2), GO2); B(k, 0.5, 0.05, 0.05, (s * 0.8, 0.26, -0.04), (0, pi / 2, 0), GO2)
    for s in (-1, 1):
        for i in range(9): x = -0.72 + i * 0.18; k.add(ong([(x, 0.26, s * 0.05), (x, 0.7, s * 0.25)], [0.02, 0.018], 6), 'go', GO3)
        B(k, 1.66, 0.05, 0.045, (0, 0.7, s * 0.25), c=GO2)
    B(k, 1.66, 0.05, 0.12, (0, 0.24, 0), c=GO2); k.add(ball((0.76, 0.2, 0.2), 3, 0.8, 0.25, 5), 'bao', '#d9b04e', at((0, 0.62, 0)))
    for i in range(170): B(k, 0.24 + rr(0.08), 0.015, 0.015, (rr(0.76), 0.74 + rr(0.09), rr(0.23)), (rr(0.9), rr(3), rr(0.7)), pick(ROM), 1, 0, 'bao', 0)
    for i in range(16): B(k, 0.2, 0.011, 0.011, (rr(0.8), 0.02, 0.3 + rr(0.08)), (0, rr(3), 0), pick(ROM), 1, 0, 'bao', 0)
    return xong(k)


def khomco2():
    """Vòng hoa, chuông và hai thùng sữa."""
    k = nhom('khomco2')
    for i in range(34): t = i / 33; x = -0.8 + t * 1.6; y = 0.72 - 0.13 * sin((t * 3 % 1) * pi); la(k, (x, y, 0.29), 0.9)
    for i in range(10): t = (i + 0.5) / 10; hoa(k, (-0.8 + t * 1.6, 0.74 - 0.13 * sin((t * 3 % 1) * pi), 0.32), ('#fff1d6', '#f29ab4', '#ffd35a', '#c58be6')[i % 4], 1.7)
    for x, z, s in ((0.98, 0.18, 1.0), (1.02, -0.18, 0.86)): k.add(lathe([(0.1, 0.0), (0.125, 0.03), (0.125, 0.25), (0.07, 0.34), (0.066, 0.4), (0.09, 0.43), (0.09, 0.46), (0.02, 0.48)], 18), 'men', '#b9c4c2', at((x, 0, z), (0, 0, 0), s)); [k.add(ong([(x + a * 0.12 * s, 0.24 * s, z), (x + a * 0.18 * s, 0.3 * s, z), (x + a * 0.09 * s, 0.35 * s, z)], [0.012] * 3, 5), 'men', '#8fa0a0') for a in (-1, 1)]
    k.add(lathe([(0.012, 0.09), (0.03, 0.08), (0.045, 0.03), (0.062, 0.0)], 14), 'vang', DONG, at((-0.8, 0.8, 0.12))); return xong(k)


def _thung(k, s=1.0):
    for x in (-0.42, 0.42):
        for z in (-0.3, 0.3): cot(k, x, z, 0.52, 0.06, GO2)
    for y in (0.1, 0.24, 0.38):
        for z in (-0.3, 0.3): B(k, 0.86, 0.1, 0.03, (0, y, z), (0, 0, rr(0.02)), pick((GO, GO3)))
        for x in (-0.42, 0.42): B(k, 0.6, 0.1, 0.03, (x, y, 0), (0, pi / 2, rr(0.02)), pick((GO, GO3)))


def uphan():
    """Thùng ủ lá, đất ấm nảy mầm."""
    k = nhom('uphan'); k.T = k.O @ at((-0.12, 0, -0.1)); _thung(k); k.add(ball((0.38, 0.17, 0.26), 3, 0.9, 0.2, 5), 'bao', '#5a3a22', at((0, 0.42, 0)))
    for i in range(16): la(k, (rr(0.3), 0.55 + rr(0.03), rr(0.18)), 1.0, pick(('#8a6a2c', '#a5803a', '#6f8a34', '#c08a3a')))
    for x, z in ((-0.2, 0.06), (0.05, -0.05), (0.22, 0.08)): k.add(ong([(x, 0.55, z), (x + 0.01, 0.68, z)], [0.012, 0.009], 5), 'bao', '#8fbf4a'); [k.add(ball((0.055, 0.012, 0.03), 1), 'bao', '#8fbf4a', at((x + s * 0.045, 0.69, z), (0, 0, s * 0.4))) for s in (-1, 1)]
    k.T = k.O; k.add(ong([(0.5, 0.02, 0.36), (0.36, 0.5, 0.18), (0.3, 0.72, 0.1)], [0.018, 0.018, 0.016], 7), 'go', GO3)
    for i in (-1, 0, 1): k.add(ong([(0.5 + i * 0.045, 0.14, 0.33), (0.52 + i * 0.05, 0.0, 0.4)], [0.01, 0.006], 5), 'son', SAT)
    return xong(k)


def uphan2():
    """Dây bí bò quanh thùng, quả bí to và nấm."""
    k = nhom('uphan2'); P = [(-0.62, 0.05, 0.4), (-0.4, 0.09, 0.45), (-0.15, 0.05, 0.42), (0.1, 0.12, 0.36), (0.3, 0.32, 0.26), (0.36, 0.55, 0.12), (0.2, 0.62, -0.05), (-0.1, 0.63, -0.16), (-0.4, 0.6, -0.24)]; k.add(ong(P, [0.02, 0.02, 0.018, 0.018, 0.017, 0.016, 0.014, 0.012, 0.008], 7), 'bao', '#5c8a34')
    for i, p in enumerate(P): k.add(ball((0.12, 0.02, 0.1), 2, 1, 0.22), 'bao', LA[i % 3], at((p[0] + rr(0.05), p[1] + 0.07, p[2] + rr(0.04)), (rr(0.4), i * 1.3, rr(0.4))))
    for x, z, s in ((-0.46, 0.5, 1.0), (0.14, 0.53, 0.62)):
        for i in range(9): a = i * 2 * pi / 9; k.add(ball((0.085 * s, 0.135 * s, 0.085 * s), 2), 'bao', pick(('#e8842a', '#dd7420')), at((x + cos(a) * 0.09 * s, 0.13 * s, z + sin(a) * 0.09 * s)))
        k.add(ong([(x, 0.25 * s, z), (x + 0.02, 0.33 * s, z + 0.02)], [0.022 * s, 0.014 * s], 6), 'bao', '#6d7d34')
    for x, z, s in ((0.6, 0.02, 1.0), (0.66, 0.14, 0.7), (0.58, -0.14, 0.6)): k.add(lathe([(0.03 * s, 0.0), (0.024 * s, 0.09 * s)], 9), 'bao', '#fff0d2', at((x, 0, z))); k.add(ball((0.07 * s, 0.045 * s, 0.07 * s), 2), 'men', '#c8432e', at((x, 0.1 * s, z))); [k.add(ball((0.011 * s, 0.007 * s, 0.011 * s), 1), 'men', '#fff4da', at((x + cos(a) * 0.042 * s, 0.13 * s, z + sin(a) * 0.042 * s))) for a in (0.4, 2.0, 3.6, 5.2)]
    return xong(k)


def tuhat():
    """Tủ nhiều ngăn đựng hạt."""
    k = nhom('tuhat')
    for x in (-0.58, 0.58):
        for z in (-0.17, 0.17): k.add(lathe([(0.02, 0.0), (0.035, 0.05), (0.03, 0.12)], 8), 'go', GO4, at((x, 0, z)))
    B(k, 1.26, 0.06, 0.44, (0, 0.14, 0), c=GO2); B(k, 1.3, 0.06, 0.48, (0, 0.8, 0), c=GO2); [B(k, 0.62, 0.05, 0.42, (s * 0.6, 0.47, 0), (0, 0, pi / 2), GO2) for s in (-1, 1)]; B(k, 1.16, 0.6, 0.03, (0, 0.47, -0.19), c=GO4)
    C = ('#d8b04e', '#6f9a42', '#d9762a', '#c8432e', '#8a6ab0', '#e8c96a')
    for j in range(3):
        for i in range(4): x, y = -0.42 + i * 0.28, 0.26 + j * 0.2; B(k, 0.255, 0.175, 0.04, (x, y, 0.19 + (0.05 if (i * 3 + j) % 7 == 0 else 0)), c=pick((GO3, '#cf9a5c', GO3))); k.add(beam(0.1, 0.055, 0.008, 0.002, 1), 'bao', '#fff0d2', at((x, y + 0.035, 0.216 + (0.05 if (i * 3 + j) % 7 == 0 else 0)))); k.add(ball((0.02, 0.014, 0.006), 1), 'bao', C[(i + j * 2) % 6], at((x, y + 0.035, 0.222 + (0.05 if (i * 3 + j) % 7 == 0 else 0)))); k.add(ball((0.02, 0.02, 0.018), 1), 'men', DONG, at((x, y - 0.035, 0.222 + (0.05 if (i * 3 + j) % 7 == 0 else 0))))
    k.add(ball((0.15, 0.1, 0.12), 2, 0.85, 0.12), 'bao', '#c9a45a', at((0.42, 0.9, 0.0))); [k.add(ball((0.016, 0.012, 0.016), 1), 'bao', '#e8c050', at((0.42 + rr(0.09), 0.985, rr(0.07)))) for _ in range(12)]; return xong(k)


def tuhat2():
    """Mấy chậu mầm và lọ hạt."""
    k = nhom('tuhat2')
    for x, h in ((-0.48, 0.2), (-0.26, 0.15), (-0.05, 0.24)):
        k.add(lathe([(0.055, 0.0), (0.075, 0.1), (0.088, 0.105), (0.088, 0.13), (0.07, 0.13), (0.0, 0.115)], 14), 'son', '#c0683a', at((x, 0.83, 0.02))); k.add(ong([(x, 0.94, 0.02), (x + 0.02, 0.94 + h, 0.03)], [0.012, 0.007], 5), 'bao', '#6f9a42')
        for i in range(6): a, t = i * 2.2, 0.35 + i * 0.12; k.add(ball((0.055, 0.012, 0.032), 1, 1, 0.15), 'bao', pick(LA), at((x + cos(a) * 0.05, 0.94 + h * t, 0.02 + sin(a) * 0.05), (0, -a, 0.4)))
    for x, c in ((0.17, '#e8c050'), (0.29, '#8a6ab0')): k.add(lathe([(0.045, 0.0), (0.05, 0.02), (0.05, 0.11), (0.03, 0.13), (0.034, 0.15)], 14), 'men', c, at((x, 0.83, 0.12))); k.add(lathe([(0.0, 0.175), (0.036, 0.17), (0.036, 0.145)], 12), 'go', GO4, at((x, 0.83, 0.12)))
    return xong(k)


def tuhat3():
    """Quyển Sổ Hạt Giống mở sẵn trên giá, chuông kính úp cây lạ."""
    k = nhom('tuhat3'); B(k, 1.3, 0.05, 0.05, (0, 1.42, -0.2), c=GO2); [cot(k, s * 0.6, -0.2, 0.66, 0.05, GO2, 0.8) for s in (-1, 1)]; B(k, 1.24, 0.04, 0.2, (0, 1.25, -0.14), c=GO3)
    for i, c in enumerate(('#7a2f2a', '#2f5a4a', '#8a6428', '#34466e', '#7a2f2a')): k.add(beam(0.2 - (i % 3) * 0.02, 0.05, 0.13, 0.006, 1), 'bao', c, at((-0.5 + i * 0.062, 1.36, -0.14), (0, 0, pi / 2 + (0.16 if i == 4 else 0))))
    k.T = k.O @ at((0.24, 1.33, -0.12), (0.55, -0.12, 0))
    for s in (-1, 1): k.add(ball((0.13, 0.024, 0.1), 3, 0.7), 'bao', '#fff0cf', at((s * 0.12, 0.0, 0), (0, 0, s * 0.18))); [k.add(ong([(s * 0.06, 0.028 + j * 0.002, -0.05 + j * 0.035), (s * 0.19, 0.036, -0.05 + j * 0.035)], [0.004, 0.004], 4), 'bao', '#8a5a34') for j in range(4)]
    k.add(beam(0.54, 0.014, 0.24, 0.006, 1), 'bao', '#7a2f2a', at((0, -0.026, 0))); k.T = k.O
    k.add(long := lathe([(0.09, 0.0), (0.092, 0.12), (0.07, 0.19), (0.02, 0.22), (0.015, 0.25)], 16), 'den', '#ffe2a0', at((0.52, 1.27, -0.12), (0, 0, 0), 0.8)); k.add(ball((0.02, 0.02, 0.02), 1), 'men', DONG, at((0.52, 1.48, -0.12))); return xong(k)


def _cu(k, T, than, bung, s=1.0):
    k.T = k.O @ T @ at((0, 0, 0), (0, 0, 0), s); k.add(lathe([(0.03, 0.0), (0.1, 0.02), (0.125, 0.1), (0.11, 0.2), (0.1, 0.25), (0.115, 0.31), (0.09, 0.38), (0.03, 0.41)], 18), 'bao', than); k.add(ball((0.085, 0.1, 0.04), 2), 'bao', bung, at((0, 0.12, 0.085)))
    for q in (-1, 1): k.add(ball((0.05, 0.052, 0.02), 2), 'bao', bung, at((q * 0.046, 0.31, 0.092))); k.add(ball((0.028, 0.028, 0.014), 1), 'men', '#ffc93a', at((q * 0.045, 0.31, 0.11))); k.add(ball((0.015, 0.016, 0.01), 1), 'men', '#2c1c12', at((q * 0.045, 0.31, 0.123))); k.add(ball((0.035, 0.1, 0.065), 2), 'bao', than, at((q * 0.115, 0.15, 0.0), (0, 0, q * 0.12))); k.add(ong([(q * 0.05, 0.37, 0.03), (q * 0.09, 0.44, 0.01)], [0.024, 0.006], 6), 'bao', than)
    k.add(ball((0.015, 0.026, 0.02), 1), 'men', '#e8a03a', at((0, 0.285, 0.115))); k.T = k.O


def _hom(k, y, a, c):
    k.T = k.O @ at((0, y, 0), (0, a, 0)); B(k, 0.56, 0.04, 0.5, (0, 0, 0), c=GO2)
    for s in (-1, 1): B(k, 0.46, 0.4, 0.035, (s * 0.24, 0.22, 0), (0, pi / 2, 0), c)
    B(k, 0.48, 0.4, 0.035, (0, 0.22, -0.21), c=c); k.add(lathe([(0.13, 0.0), (0.215, 0.0), (0.215, 0.03), (0.13, 0.03), (0.13, 0.0)], 20), 'go', GO3, at((0, 0.23, 0.2), (pi / 2, 0, 0))); k.add(ball((0.2, 0.17, 0.02), 2), 'son', '#2c1c12', at((0, 0.22, 0.17)))
    for s in (-1, 1): [B(k, 0.6, 0.03, 0.15, (s * (0.09 + i * 0.115), 0.53 - i * 0.1, 0.02), (0, pi / 2, 0), pick(('#c8432e', '#b93b28', '#d4553a'))) for i in range(3)]
    k.add(ong([(0, 0.1, 0.2), (0, 0.1, 0.36)], [0.018, 0.016], 6), 'go', GO2); k.T = k.O


def chuongcu():
    """Bưu cục cú nhỏ: quầy ván xám mái ngói gỗ, bảng CÚ, cú tuyết ngồi trong ô cửa."""
    k = nhom('chuongcu'); w, d, h = 1.0, 0.72, 1.0; G = ['#8f7050', '#846648', '#9a7a58', '#7a5d41']; F_ = '#6f5136'; z0 = -0.12; k.T = k.O @ at((0.1, 0, z0)) @ np.diag([1.08, 0.86, 1.05, 1]); O = k.T
    H.op_doc(k, at((0, 0.0, d / 2)), w, 0.46, 8, G); H.op_doc(k, at((w / 2, 0.0, 0), (0, pi / 2, 0)), d, h + 0.05, 6, G); H.op_doc(k, at((-w / 2, 0.0, 0), (0, -pi / 2, 0)), d, h + 0.05, 6, G); H.op_doc(k, at((0, 0, -d / 2), (0, pi, 0)), w, h, 8, G); k.add(huong(H.grid(lambda u, v: ((u - 0.5) * w, 0.44 + v * 0.6, -d / 2 + 0.06), 1, 1), (0, 0, 1)), 'go', '#3a2a1e', vary=0); [k.add(huong(H.grid(lambda u, v: (s * (w / 2 - 0.05), 0.4 + v * (0.62 + 0.0), (u - 0.5) * d), 1, 1), (-s, 0, 0)), 'go', '#4a3626', vary=0) for s in (-1, 1)]; k.add(huong(H.grid(lambda u, v: ((u - 0.5) * w, 0.42, (v - 0.5) * d), 1, 1), (0, 1, 0)), 'go', '#3a2a1e', vary=0)
    for x in (-w / 2, w / 2): X.van(k, (x, 0, d / 2 + 0.02), (x, h + 0.02, d / 2 + 0.02), 0.1, 0.1, F_, (0, 0, 1))
    X.van(k, (-w / 2 - 0.1, 0.48, d / 2 + 0.1), (w / 2 + 0.1, 0.48, d / 2 + 0.1), 0.3, 0.06, '#a5825c', n=4); X.van(k, (-w / 2 - 0.02, h, d / 2 + 0.04), (w / 2 + 0.02, h, d / 2 + 0.04), 0.09, 0.09, F_)
    NG = ['#7d6a58', '#6f5d4d', '#8a7663', '#665546']; k.T = O @ at((0, 0, 0), (0, pi / 2, 0)); H.mai2(k, (0, h + 0.4, w / 2 + 0.12), (0, h + 0.4, -w / 2 - 0.12), d / 2, 0.38, 0.16, 3, 0.2, NG, nc='#8a6a48'); k.T = O
    for s in (-1, 1): k.add(huong(([(s * w / 2, h, d / 2), (s * w / 2, h, -d / 2), (s * w / 2, h + 0.36, 0)], [[0, 1, 2]]), (s, 0, 0)), 'go', '#846648', vary=0)
    T = at((0, h + 0.2, d / 2 + 0.08), (-0.5, 0, 0)); k.add(beam(0.78, 0.26, 0.04, 0.01, 3), 'go', '#c08a48', T, vary=0); [X.van(k, a, b, 0.045, 0.06, '#8a5c2c', (0, 0, 1), T=T) for a, b in (((-0.41, 0.13, 0.01), (0.41, 0.13, 0.01)), ((-0.41, -0.13, 0.01), (0.41, -0.13, 0.01)), ((-0.4, -0.13, 0.01), (-0.4, 0.13, 0.01)), ((0.4, -0.13, 0.01), (0.4, 0.13, 0.01)))]
    n_ = lambda P, dx: k.add(X.ong([(x * 0.09 + dx, y * 0.075, 0.03) for x, y in P], 0.013, 5), 'son', '#4a2a16', T, vary=0)
    n_([(0.6, 0.7), (0, 1), (-0.6, 0.6), (-0.7, 0), (-0.6, -0.6), (0, -1), (0.6, -0.7)], -0.09); n_([(-0.6, 0.9), (-0.6, -0.4), (0, -0.9), (0.6, -0.4), (0.6, 0.9)], 0.09); n_([(0.0, 1.35), (0.45, 1.75)], 0.09); [H.thu_tay(k, T @ at((q * 0.27, 0, 0.025)), 0.75) for q in (-1, 1)]
    H.cu_meo(k, at((-0.14, 0.51, d / 2 + 0.02), (0, 0.1, 0)), '#dfe5ea', '#ffffff', 0.92, False); [H.thu_tay(k, at((0.2 + q * 0.13, 0.52 + q * 0.012, d / 2 + 0.12), (-pi / 2, 0, 0.4 - q * 0.9)), 0.9) for q in (0, 1)]; H.thu_tay(k, at((0.36, 0.78, d / 2 + 0.05), (0, 0, 0.08)), 0.8, '#f0e0b8')
    k.T = k.O; X.gio(k, (-0.52, 0.0, 0.46), 0.16, 0.2, quai=False, c='#b98a4a'); [H.thu_tay(k, at((-0.52 + rr(0.12), 0.24 + rr(0.03), 0.46 + rr(0.1)), (rr(0.7), rr(1), rr(1))), 0.95) for _ in range(5)]; H.thu_tay(k, at((-0.25, 0.02, 0.62), (-pi / 2, 0, 0.5))); H.thu_tay(k, at((0.3, 0.02, 0.6), (-pi / 2, 0, -0.3)), 0.9); return xong(k)


def chuongcu2():
    """Thêm hai cú, thùng bưu kiện và giỏ thư trên thùng gỗ."""
    k = nhom('chuongcu2'); H.cu_meo(k, at((0.42, 1.19, -0.12), (0, -0.3, 0)), '#9a8c7c', '#e0d4c0', 0.8); H.cu_meo(k, at((-0.08, 0.0, 0.56), (0, -0.35, 0)), '#a8937a', '#ecdcc0', 0.82); H.cu_meo(k, at((0.5, 0.0, 0.58), (0, 0.3, 0)), '#b09aa6', '#d9c8d0', 0.6)
    H.thung(k, (-0.56, 0, 0.12), 0.32, 0.3, 0.3, '#a07c52', 2); k.add(beam(0.34, 0.03, 0.32, 0.008, 1), 'go', '#a07c52', at((-0.56, 0.32, 0.12))); X.gio(k, (-0.56, 0.34, 0.12), 0.15, 0.18, quai=False, c='#b98a4a'); [H.thu_tay(k, at((-0.56 + rr(0.12), 0.56 + rr(0.03), 0.12 + rr(0.1)), (rr(0.7), rr(1), rr(1))), 0.95) for _ in range(5)]
    for x, y, z, s in ((0.68, 0.0, 0.32, 1.0), (0.68, 0.0, 0.05, 1.2), (0.7, 0.2, 0.08, 0.8)): M = at((x, y + 0.08 * s, z), (0, rr(0.6), 0)); k.add(beam(0.2 * s, 0.15 * s, 0.18 * s, 0.01, 1), 'vua', '#b98a55', M, vary=0.05); k.add(beam(0.205 * s, 0.155 * s, 0.018, 0, 1), 'bao', '#e8d4a4', M, vary=0); k.add(beam(0.018, 0.155 * s, 0.185 * s, 0, 1), 'bao', '#e8d4a4', M, vary=0)
    return xong(k)


TEN = ('kebanh', 'kebanh2', 'kebanh3', 'bomnuoc', 'bomnuoc2', 'bomnuoc3', 'khomco', 'khomco2', 'uphan', 'uphan2', 'tuhat', 'tuhat2', 'tuhat3', 'chuongcu', 'chuongcu2')
H.main, H.A = H.main_, _A
H.GOC = {n: 6.0 * (i + 1) for i, n in enumerate(TEN)}
H.XOAY = {}
H.GIU = set(TEN)
H.NHOM = tuple((n, globals()[n]) for n in TEN)
H.CHE = H.AO = {n: [n] for n in TEN}
H.XEM = {n: [n] for n in TEN}
H.RA = 'nuong-suasang'
if H.A[0] == 'xem':
    LOAI = ('kebanh', 'bomnuoc', 'khomco', 'uphan', 'tuhat', 'chuongcu'); goc = lambda n: LOAI.index(n.rstrip('23'))
    if H.A[2] == 'tat': H.XEM = {'tat': list(TEN)}; H.GOC = {n: (goc(n) % 3) * 2.5 - 2.3 for n in TEN}; Z = {n: (goc(n) // 3) * 2.4 - 3.0 for n in TEN}
    else: H.XEM = {H.A[2]: [n for n in TEN if n.rstrip('23') == H.A[2]]}; H.GOC = {n: 0.2 for n in TEN}; Z = {n: 0.0 for n in TEN}
    def nhom(ten): k = Nhom(ten); k.O = at((H.GOC[ten], 0, Z[ten])); k.T = k.O; return k
H.main()
