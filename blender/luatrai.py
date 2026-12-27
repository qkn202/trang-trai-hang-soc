# Bếp lửa trại buổi tối: vòng đá, củi bắt chéo, kiềng ba chân treo ấm đồng, chồng củi dự trữ. Ngọn lửa do src/luatrai.js vẽ.
#   xem thử:  blender -b --factory-startup -P blender/luatrai.py -- xem ra.png luatrai [khoảng cách]
#   xuất:     bash blender/nuong.sh luatrai
import math
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hangsoc as H  # noqa: E402
_A, H.main_, H.main = H.A, H.main, lambda: None
from hangsoc import GO, GO2, GO3, pick, rr  # noqa: E402
from khoi import Nhom, at, ball, lathe  # noqa: E402
import bocu as X  # noqa: E402

pi, sin, cos = math.pi, math.sin, math.cos
DA, DA2 = ('#b3a694', '#a39684', '#c2b5a2', '#968978'), ('#7a6c5e', '#6a5d52', '#85766a')
CUI, DONG, DONG2 = ('#8a5a34', '#7a4c2a', '#94663c'), '#b05f2c', '#7e4420'


def cui(k, a, b, r, chay=0.0):
    """Khúc củi tròn có vỏ, hai đầu lộ thớ gỗ vàng; chay: phần đầu b đã cháy đen."""
    a, b = np.asarray(a, float), np.asarray(b, float); P = [a + (b - a) * t for t in (0, 0.3, 0.62, 1.0)]
    k.add(X.ong([tuple(p) for p in P], [r, r * 1.05, r * 0.98, r * 0.86], 10, 0.05), 'go', pick(CUI), vary=0.07)
    d = (b - a) / np.linalg.norm(b - a); k.add(ball((r * 0.86, r * 0.86, r * 0.86), 2), 'go', '#e0b878', at(tuple(a - d * r * 0.0)), vary=0.04)
    if chay: k.add(X.ong([tuple(a + (b - a) * t) for t in (1 - chay, 1 - chay / 2, 1.02)], [r * 1.02, r * 1.0, r * 0.9], 10, 0.06), 'go', '#2c211c', vary=0.05)


def luatrai():
    k = Nhom('luatrai'); k.O = at((H.GOC['luatrai'], 0, 0)); k.T = k.O
    k.add(lathe([(0.0, 0.035), (0.3, 0.05), (0.52, 0.02), (0.6, -0.03), (0.0, -0.03)], 26, lambda a, i: 0.03 * sin(a * 5 + i)), 'go', '#3a302b', vary=0.06)  # tro
    n = 11
    for i in range(n):  # vòng đá, viên to viên nhỏ, mặt trong ám khói
        a = i / n * 2 * pi + rr(0.05); s = 0.17 + rr(0.03); p = (cos(a) * 0.62, 0.06, sin(a) * 0.62)
        k.add(ball((s * 0.98, s * 0.78, s * 0.82), 2, 0.62, 0.07), 'da', pick(DA), at(p, (rr(0.2), -a, rr(0.2))), vary=0.06); k.add(ball((s * 0.6, s * 0.5, s * 0.66), 2, 0.6, 0.06), 'da', pick(DA2), at((cos(a) * 0.52, 0.05, sin(a) * 0.52), (0, -a, 0)), vary=0.05)
    for i in range(6):  # củi dựng hình lều, đầu chụm cháy đen
        a = i / 6 * 2 * pi + 0.3; cui(k, (cos(a) * 0.42, 0.06, sin(a) * 0.42), (cos(a + 2.9) * 0.07, 0.44 + 0.05 * (i % 3), sin(a + 2.9) * 0.07), 0.062 + 0.008 * (i % 3), 0.5)
    for a, r in ((0.7, 0.07), (2.4, 0.065)): cui(k, (cos(a) * 0.4, 0.09, sin(a) * 0.4), (-cos(a) * 0.36, 0.11, -sin(a) * 0.36), r, 0.7)
    for i in range(16): a = rr(3.1); q = 0.1 + 0.34 * abs(rr(1.0)); k.add(ball((0.045, 0.03, 0.04), 1, 0.7, 0.05), 'den', pick(('#ff8a2a', '#ff6a1c', '#ffb23e')), at((cos(a) * q, 0.06, sin(a) * q)), vary=0.1)  # than hồng
    # kiềng ba chân, xích và ấm đồng
    D = np.array((0.0, 1.72, 0.0))
    for i in range(3): a = i / 3 * 2 * pi - pi / 2 + 0.12; f = np.array((cos(a) * 0.98, 0.0, sin(a) * 0.98)); q = D + (D - f) * 0.1; k.add(X.ong([tuple(f), tuple((f + D) / 2 + np.array((rr(0.02), 0, rr(0.02)))), tuple(q)], [0.05, 0.043, 0.034], 8, 0.06), 'go', pick((GO2, GO3)), vary=0.06)
    for q in range(4): k.add(X.ong([(cos(t) * 0.085, 1.66 + q * 0.028, sin(t) * 0.085) for t in np.linspace(0, 2 * pi, 13)], 0.017, 6), 'rom', '#d8b06a')
    for q in range(4): y = 1.58 - q * 0.062; k.add(X.ong([(cos(t) * 0.022 * (1 if q % 2 else 0.25), y + sin(t) * 0.04, cos(t) * 0.022 * (0.25 if q % 2 else 1)) for t in np.linspace(0, 2 * pi, 9)], 0.0085, 5), 'sat', '#5a5148')
    T = at((0, 1.12, 0), (0, 0, 0), 0.82); k.add(X.ong([(sin(t) * 0.2, 0.12 + cos(t) * 0.17, 0) for t in np.linspace(-1.75, 1.75, 11)], 0.015, 7), 'vang', DONG2, T)
    k.add(lathe([(0.0, -0.2), (0.12, -0.195), (0.2, -0.13), (0.228, -0.02), (0.2, 0.07), (0.15, 0.1), (0.0, 0.1)], 26), 'vang', DONG, T, vary=0.03); k.add(X.vanh([(0.2, 0.055), (0.218, 0.075), (0.19, 0.092)], 26), 'vang', DONG2, T, vary=0.0)
    k.add(lathe([(0.0, 0.15), (0.07, 0.14), (0.15, 0.1), (0.152, 0.088), (0.0, 0.088)], 22), 'vang', '#c87e42', T); k.add(ball((0.028, 0.028, 0.028), 1), 'go', GO3, T @ at((0, 0.17, 0)))
    k.add(X.ong(X.muot([(0.19, -0.05, 0), (0.29, -0.01, 0), (0.33, 0.09, 0), (0.38, 0.13, 0)]), [0.05] * 6 + [0.035] * 40 if False else 0.036, 9), 'vang', DONG, T)  # vòi
    # chồng củi dự trữ và rìu nhỏ
    for r_, q in ((0, 3), (1, 2), (2, 1)):
        for i in range(q): x = 1.12 + (i - (q - 1) / 2) * 0.165; cui(k, (x + rr(0.01), 0.08 + r_ * 0.14, 0.62 + rr(0.03)), (x + rr(0.01), 0.08 + r_ * 0.14, 0.06 + rr(0.03)), 0.078)
    for i in range(5): a = i * 1.35 + 0.5; X.khom(k, (cos(a) * 0.9, 0.0, sin(a) * 0.9), 5, 0.08)
    k.T = np.eye(4); return k


TEN = ('luatrai',)
H.main, H.A = H.main_, _A
H.GOC = {n: 5.0 * (i + 1) for i, n in enumerate(TEN)}
H.XOAY = {}
H.GIU = set(TEN)
H.NHOM = tuple((n, globals()[n]) for n in TEN)
H.CHE = H.AO = {n: [n] for n in TEN}
H.XEM = {n: [n] for n in TEN}
H.RA = 'nuong-luatrai'
H.main()
