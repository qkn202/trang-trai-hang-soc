# Đồ của các khu đất mở thêm (BO=khudat) và đồ trang trí của xe hàng Hẻm Xéo, quà lên cấp (BO=trangtri).
#   xem thử:  BO=khudat blender -b --factory-startup -P blender/dodung.py -- xem anh.png cuu 4
#   xuất:     BO=khudat blender -b --factory-startup -P blender/dodung.py -- xuat 2048   rồi   python3 blender/nen.py khudat
import math
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hangsoc as H  # noqa: E402
_A, H.main_, H.main = H.A, H.main, lambda: None
import vuon as V  # noqa: E402  (chỉ mượn các hàm dựng, không chạy)
from hangsoc import B, DA, GO, GO2, GO3, GO4, choi, huong, pick, rr  # noqa: E402
from khoi import Nhom, at, ball, beam, grid, lathe  # noqa: E402
from vuon import ROM, long_den, ong  # noqa: E402
import bocu as X  # noqa: E402

pi, sin, cos = math.pi, math.sin, math.cos
LA, KEM, TRANG = ('#5f9a38', '#74ad3f', '#4b8431', '#86bb4c'), '#f6ead0', '#f3efe0'
DO, VANG, XANH, LUC, TIM = '#a3312b', '#e6b23c', '#2f5fa8', '#2f7d4d', '#5b3a86'


def nhom(ten): k = Nhom(ten); k.O = at((H.GOC[ten], 0, 0)); k.T = k.O; return k
def xong(k): k.T = np.eye(4); return k
def cot(k, x, z, h, d=0.07, c=GO2, y=0.0, mat='go'): B(k, h, d, d, (x, y + h / 2, z), (0, 0, pi / 2), c, mat=mat)
def noi(k, a, b, d=0.05, c=GO2, mat='go', n=7): k.add(ong([a, b], [d / 2, d / 2], n), mat, c)
def cau(k, p, s, c, mat='bao', q=2, r=(0, 0, 0), jit=0.0, power=1.0): k.add(ball(s if isinstance(s, tuple) else (s, s, s), q, power, jit), mat, c, at(p, r))
def la(k, p, s=1.0, c=None): k.add(ball((0.075 * s, 0.022 * s, 0.05 * s), 1, 1, 0.2), 'bao', c or pick(LA), at(p, (rr(0.9), rr(6), 0.3 + rr(0.6))))
def bui(k, p, r, n, cs=LA, hoa=None):
    for i in range(n):
        a, e, q = rr(6.28), abs(rr(2.4)), 0.72 + abs(rr(0.6)); x = (p[0] + cos(a) * cos(e) * r * q, p[1] + sin(e) * r * q, p[2] + sin(a) * cos(e) * r * q); la(k, x, 1.25 * (r / 0.22) ** 0.5, pick(cs))
        if hoa and i % 5 == 0: cau(k, (x[0], x[1] + 0.02, x[2] + 0.02), 0.028, hoa, 'men', 1)
def vong(R, y, n=24, x=0.0, z=0.0): return [(x + cos(i / n * 2 * pi) * R, y, z + sin(i / n * 2 * pi) * R) for i in range(n + 1)]
def banh_xe(k, T, R=0.34, c=GO2, nan=8):
    k.add(lathe([(R - 0.07, -0.035), (R, -0.035), (R + 0.005, 0), (R, 0.035), (R - 0.07, 0.035), (R - 0.075, 0)], 28), 'go', c, T); k.add(lathe([(R + 0.004, -0.03), (R + 0.018, 0), (R + 0.004, 0.03)], 28), 'sat', '#4a4a4a', T); k.add(lathe([(0.0, -0.07), (0.06, -0.06), (0.075, 0), (0.06, 0.06), (0.0, 0.07)], 14), 'men', '#c08a3a', T)
    for i in range(nan): a = i / nan * 2 * pi; k.add(ong([(cos(a) * 0.05, 0, sin(a) * 0.05), (cos(a) * (R - 0.05), 0, sin(a) * (R - 0.05))], [0.024, 0.02], 6), 'go', GO3, T)


# ---- cừu: quay mặt về phía x, đầu ngoảnh ra trước cho dễ thấy
def _cuu(ten, day):
    st = X.R.getstate(); k = nhom(ten); den, da = '#4b3b36', '#6b5650'; t = 0.45 if day else 0.42
    da_cuu = lambda VF, c, T=None, vary=0.06: k.add(VF, 'longcuu', c, T, vary=vary, seed=-1.0)
    def gop_bui(tam, truc, sub, n_to, r_to, bien_to, n_nho=0, r_nho=0.07, bien_nho=0.0, thu_nguc=0.0, bung_y=None, om_day=0.0, hat=19):
        U0, F0 = ball((1, 1, 1), sub); U = np.asarray(U0, float); F = np.asarray(F0, int); ax, ay, az = truc; rng = np.random.default_rng(hat)
        def trung(u):
            tap = 1.0 - thu_nguc * u[:, 0]; x = ax * u[:, 0]; y = ay * u[:, 1] * tap; z = az * u[:, 2] * tap
            if bung_y is not None: y = y + 0.34 * (np.logaddexp(0.0, (-0.10 - y) / 0.065) * 0.065)
            if om_day: y = y + om_day * (np.logaddexp(0.0, (-0.008 - y) / 0.022) * 0.022) - 0.010 * (u[:, 2] ** 2) + 0.008 * np.maximum(u[:, 0], 0.0)
            return np.column_stack([x, y, z])
        def tam_fib(m, r0, r1, nua_tren=False):
            i = np.arange(m, dtype=float)
            if nua_tren:
                uy = 0.14 + 0.80 * (1.0 - (i + 0.35) / m); rr_ = np.sqrt(np.maximum(0.0, 1.0 - uy * uy)); th = i * (pi * (3.0 - math.sqrt(5.0))) + 0.55
                u = np.column_stack([rr_ * np.cos(th), uy, rr_ * np.sin(th)])
            else:
                ux = 1.0 - 2.0 * (i + 0.5) / m; rr_ = np.sqrt(np.maximum(0.0, 1.0 - ux * ux)); th = i * (pi * (3.0 - math.sqrt(5.0)))
                u = np.column_stack([ux, rr_ * np.cos(th), rr_ * np.sin(th)])
            du = 0.12 * math.sqrt((2.0 if nua_tren else 4.0) * pi / m); e = rng.uniform(-1.0, 1.0, (m, 3))
            e -= u * (e * u).sum(1, keepdims=True); u += e / np.maximum(np.linalg.norm(e, axis=1, keepdims=True), 1e-9) * (du * rng.uniform(0.4, 1.0, (m, 1)))
            u /= np.linalg.norm(u, axis=1, keepdims=True); return trung(u), rng.uniform(r0, r1, m)
        def truong(P0, C, rad):
            A = 6.0 * (1.0 - ((P0[:, None, :] - C[None, :, :]) ** 2).sum(2) / (rad[None, :] ** 2)); am = A.max(1, keepdims=True)
            return np.maximum((am[:, 0] + np.log(np.exp(A - am).sum(1))) / 6.0, 0.0)
        P0 = trung(U); fn = np.cross(P0[F[:, 1]] - P0[F[:, 0]], P0[F[:, 2]] - P0[F[:, 0]])
        if (fn * P0[F].mean(1)).sum() < 0: fn = -fn
        N = np.zeros_like(P0); [np.add.at(N, F[:, j], fn) for j in range(3)]; N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-12)
        C1, R1 = tam_fib(n_to, r_to[0], r_to[1], om_day > 0); H1 = truong(P0, C1, R1)
        H2 = truong(P0, *tam_fib(n_nho, r_nho, r_nho)) if n_nho else 0.0
        if bung_y is not None:
            tb = np.clip((P0[:, 1] - bung_y) / 0.13, 0.0, 1.0); wb = 0.40 + 0.60 * (tb * tb * (3.0 - 2.0 * tb))
        elif om_day:
            tb = np.clip((U[:, 1] + 0.25) / 0.55, 0.0, 1.0); wb = 0.20 + 0.80 * (tb * tb * (3.0 - 2.0 * tb))
        else: wb = 1.0
        d = wb * (bien_to * H1 + bien_nho * H2); nb = np.zeros_like(d); deg = np.zeros_like(d)
        for a, b in ((0, 1), (1, 2), (2, 0)): np.add.at(nb, F[:, a], d[F[:, b]]); np.add.at(nb, F[:, b], d[F[:, a]]); np.add.at(deg, F[:, a], 1); np.add.at(deg, F[:, b], 1)
        d = 0.74 * d + 0.26 * (nb / np.maximum(deg, 1)); P = P0 + N * d[:, None]
        k.add((P, F0, P), 'longcuu', '#fff3dc', at(tam), vary=0.0, seed=0.25 + hat * 0.01)
        W = k.V[-1]; k.loc[-1][:] = W - k.O[:3, 3]
        if bung_y is not None:
            k.base[-1][:, :3] = ((0.815, 0.674, 0.466) + np.clip((W[:, 1:2] - 0.27) / 0.36, 0.0, 1.0) * (0.143, 0.180, 0.210)) * (0.984 + 0.020 * H1[:, None])
        else: k.base[-1][:, :3] = np.array((0.956, 0.858, 0.684)) * (0.984 + 0.020 * H1[:, None])
    for x, z in ((0.2, 0.12), (0.2, -0.12), (-0.2, 0.12), (-0.2, -0.12)): da_cuu(ong([(x, 0.0, z), (x + rr(0.01), 0.14, z), (x, 0.32, z)], [0.04, 0.037, 0.05], 9), den); da_cuu(ball((0.052, 0.035, 0.045), 2), '#2c2321', at((x + 0.012, 0.025, z)), 0.02)
    if day:
        gop_bui((-0.03, t + 0.01, 0.0), (0.40, 0.275, 0.295), 4, 20, (0.152, 0.178), 0.055, 70, 0.07, 0.012, 0.09, -0.14, 0.0, 23)
        gop_bui((-0.448, t + 0.062, 0.0), (0.066, 0.055, 0.062), 3, 3, (0.040, 0.047), 0.025, 12, 0.026, 0.004, 0.0, None, 0.0, 31)
    else:
        da_cuu(ball((0.29, 0.165, 0.165), 3, 0.92, 0.05), '#f0dcc4', at((-0.01, t, 0))); [da_cuu(ong([(-0.24 + i * 0.075, t + 0.05 + cos(b) * 0.115, sin(b) * 0.168) for b in np.linspace(-1.9, 1.9, 11)], [0.008] * 11, 4), '#dcc3a6') for i in range(7)]; da_cuu(ball((0.05, 0.04, 0.04), 2, 1.0, 0.15), '#f7ecd8', at((-0.31, t + 0.05, 0)))
        # áo ghi-lê len đỏ bác Molly đan tạm cho khỏi lạnh
        da_cuu(ong([(0.03 + s * 0.1, t, 0) for s in (-1, -0.5, 0, 0.5, 1)], [0.176, 0.184, 0.186, 0.184, 0.176], 26), DO); [da_cuu(ong([(0.03 + s * 0.1, t + cos(b) * 0.183, sin(b) * 0.183) for b in np.linspace(0, 2 * pi, 25)], [0.013] * 25, 5), VANG) for s in (-1, 1)]
    # cổ và đầu
    k.T = k.O @ at((0.36 if day else 0.34, t + 0.15, 0.05), (0, -0.62, -0.12))
    if not day: da_cuu(ball((0.12, 0.13, 0.11), 3, 1.0, 0.1), '#f0dcc4', at((-0.05, -0.05, 0)))
    da_cuu(ball((0.135, 0.095, 0.088), 3, 0.95), da, at((0.09, 0.0, 0))); da_cuu(ball((0.065, 0.06, 0.066), 3), '#87706a', at((0.18, -0.025, 0)))
    for s in (-1, 1):
        da_cuu(ball((0.035, 0.028, 0.085), 2), da, at((0.0, 0.035, s * 0.125), (s * 0.45, 0.2 * s, 0))); da_cuu(ball((0.022, 0.016, 0.06), 2), '#c99a8c', at((0.008, 0.03, s * 0.13), (s * 0.45, 0.2 * s, 0)))
        da_cuu(ball((0.0432, 0.048, 0.0336), 2), '#fffdf6', at((0.122, 0.045, s * 0.062)), 0.0); da_cuu(ball((0.027, 0.031, 0.022), 2), '#1d1614', at((0.147, 0.054, s * 0.074)), 0.0); da_cuu(ball((0.0085, 0.0085, 0.0085), 1), '#ffffff', at((0.165, 0.063, s * 0.084)), 0.0); da_cuu(ball((0.008, 0.007, 0.01), 1), '#3a2a28', at((0.238, -0.012, s * 0.022)), 0.0)
    da_cuu(ong([(0.236, -0.045, -0.03), (0.243, -0.058, 0.0), (0.236, -0.045, 0.03)], [0.006] * 3, 5), '#3a2a28', vary=0.0)
    if day:
        gop_bui((0.030, 0.088, 0.0), (0.082, 0.044, 0.092), 3, 5, (0.042, 0.050), 0.025, 16, 0.026, 0.004, 0.0, None, 0.42, 47)
    else:
        for x, y, z, s in ((-0.02, 0.105, -0.058, 0.066), (-0.02, 0.105, 0.058, 0.066), (0.045, 0.11, 0.0, 0.062), (-0.035, 0.145, 0.0, 0.068)): cau(k, (x, y, z), (s, s * 0.92, s), '#fff8ea', 'longcuu', q=3)
    X.R.setstate(st); [X.R.random() for _ in range(160 if day else 244)]
    return xong(k)


def cuu(): return _cuu('cuu', True)
def cuu0(): return _cuu('cuu0', False)


def leucuu():
    """Chái rơm cho cừu trú, máng cỏ và cuộn len to."""
    k = nhom('leucuu'); w, d = 2.1, 1.15
    for x in (-w / 2, 0, w / 2): cot(k, x, d / 2, 0.92, 0.1); cot(k, x, -d / 2, 1.42, 0.1)
    for i in range(12): B(k, 1.26, w / 12, 0.035, (-w / 2 + (i + 0.5) * w / 12, 0.63, -d / 2), (0, 0, pi / 2), pick((GO3, GO, '#b17d4d', '#c79a63')), 2, 0.01)
    B(k, w + 0.24, 0.09, 0.09, (0, 0.94, d / 2), c=GO2); B(k, w + 0.24, 0.09, 0.09, (0, 1.44, -d / 2), c=GO2)
    nga = math.atan2(0.5, d); L = math.hypot(0.5, d) + 0.34
    k.T = k.O @ at((0, 1.27, 0.03), (nga, 0, 0)); k.add(beam(w + 0.34, 0.09, L, 0.03, 6, 0, 0.02), 'bao', '#b98a3c')
    for q in range(5):
        for i in range(58): x = -w / 2 - 0.17 + (i + 0.5) * (w + 0.34) / 58; z = -L / 2 + 0.16 + q * L / 5; k.add(ong([(x + rr(0.02), 0.075 + (5 - q) * 0.004, z - 0.13), (x + rr(0.03), 0.085 + rr(0.012), z + 0.05), (x + rr(0.04), 0.045 + rr(0.012), z + 0.2 + rr(0.05))], [0.024, 0.024, 0.012], 5), 'bao', pick(('#e0b352', '#d2a042', '#ecc56a', '#c08f38')))
    for z in (-L / 2 + 0.2, 0.05, L / 2 - 0.22): noi(k, (-w / 2 - 0.2, 0.12, z), (w / 2 + 0.2, 0.12, z), 0.035, GO3)
    k.T = k.O
    for i in range(70): B(k, 0.24 + rr(0.1), 0.011, 0.011, (rr(1.9), 0.03 + abs(rr(0.07)), rr(1.2)), (rr(0.4), rr(3), rr(0.3)), pick(ROM), 1, 0, 'bao', 0)
    for x, z, s in ((-0.72, -0.2, 0.2), (-0.38, -0.3, 0.17)):
        cau(k, (x, s, z), s, '#fbf4e2', q=3); [k.add(ong([tuple(np.array((x, s, z)) + (at((0, 0, 0), (j * 1.1, j * 0.7, 0))[:3, :3] @ np.array((cos(t) * s * 1.02, sin(t) * s * 1.02, 0.0)))) for t in np.linspace(0, 2 * pi, 19)], [0.016] * 19, 5), 'bao', pick(('#fffaf0', '#efe2c6'))) for j in range(7)]
    B(k, 0.86, 0.2, 0.05, (0.6, 0.3, 0.12), (0.25, 0, 0), GO3); B(k, 0.86, 0.2, 0.05, (0.6, 0.3, -0.2), (-0.25, 0, 0), GO); [B(k, 0.4, 0.24, 0.05, (0.6 + s * 0.43, 0.28, -0.04), (0, pi / 2, 0), GO2) for s in (-1, 1)]; [cot(k, 0.6 + s * 0.36, z, 0.24, 0.06) for s in (-1, 1) for z in (0.07, -0.16)]
    k.add(ball((0.38, 0.13, 0.14), 3, 0.9, 0.35, 5), 'bao', '#a8bf52', at((0.6, 0.38, -0.04))); [B(k, 0.2, 0.012, 0.012, (0.6 + rr(0.7), 0.47 + rr(0.06), -0.04 + rr(0.24)), (rr(0.8), rr(3), rr(0.7)), pick(('#8fae44', '#b5c765', '#cdbb58')), 1, 0, 'bao', 0) for _ in range(36)]
    return xong(k)


def que():
    """Góc đan của bác Molly theo tranh cũ: giàn gỗ vuông năm thanh, sàn ván, ghế bập bênh, hai giỏ len đặt ngoài sàn."""
    k = nhom('que'); k.O = k.O @ at((0, 0, 0), (0, -0.42, 0)); k.T = k.O; a, e, Y, H_ = 0.53, 0.63, 0.1, 1.16; G = '#a96f38'; GS = '#98602e'; S_ = ('#b2783c', '#ab7138', '#b87f42', '#ae743a')
    # sàn: tám tấm ván chạy dọc, nẹp quanh mép
    for i in range(8): x = -e + (i + 0.5) * 2 * e / 8; X.van(k, (x, Y - 0.025, -e), (x, Y - 0.025, e), 2 * e / 8 * 0.975, 0.05, S_[i * 3 % 4], bev=0.008)
    for s in (-1, 1): X.van(k, (-e - 0.02, 0.035, s * e), (e + 0.02, 0.035, s * e), 0.045, 0.085, G, n=3); X.van(k, (s * e, 0.035, -e), (s * e, 0.035, e), 0.045, 0.085, GS, n=3)
    # bốn cột, thanh chống cong, hai đà, năm thanh mái
    for x in (-a, a):
        for z in (-a, a): X.van(k, (x, Y - 0.02, z), (x, Y + H_, z), 0.108, 0.108, G, (0, 0, 1), n=4, wob=0.006, bev=0.012)
    cong = lambda p, d: [np.array(p) + np.array(d) * (0.3 * (1 - cos(t))) + np.array([0, 0.36 * sin(t), 0]) for t in np.linspace(0, pi / 2 * 0.94, 9)]
    for z in (-a, a):
        for s in (-1, 1): X.uon(k, cong((s * (a - 0.04), Y + H_ - 0.37, z), (-s, 0, 0)), 0.055, 0.06, GS)
    for z in (-a, a): X.van(k, (-0.78, Y + H_ + 0.06, z), (0.78, Y + H_ + 0.06, z), 0.095, 0.13, G, n=5, wob=0.005, bev=0.012)
    for i in range(5): x = -a - 0.02 + i * (2 * a + 0.04) / 4; X.van(k, (x, Y + H_ + 0.165, -0.7), (x, Y + H_ + 0.165, 0.7), 0.095, 0.085, S_[i % 4], n=5, wob=0.005, bev=0.01)
    # ghế bập bênh nhỏ, quay mặt sang phải
    k.T = k.O @ at((-0.24, Y, 0.2), (0, pi / 2 - 0.25, 0), 0.6); g, g2 = '#b07536', '#c48848'
    for s in (-1, 1):
        X.uon(k, [(s * 0.29, 0.035 + 0.42 * t * t, t) for t in np.linspace(-0.56, 0.5, 15)], 0.05, 0.055, g, (1, 0, 0), bev=0.016)
        for z0, z1 in ((-0.2, -0.17), (0.24, 0.2)): k.add(X.ong([(s * 0.29, 0.06, z0), (s * 0.27, 0.22, (z0 + z1) / 2), (s * 0.25, 0.4, z1)], [0.026, 0.036, 0.026], 8), 'go', g2)
        X.uon(k, [(s * 0.31, 0.655, -0.31), (s * 0.31, 0.665, -0.1), (s * 0.31, 0.66, 0.12), (s * 0.31, 0.645, 0.25), (s * 0.31, 0.6, 0.31)], 0.045, 0.085, g2, (1, 0, 0), bev=0.018); k.add(X.ong([(s * 0.29, 0.42, 0.2), (s * 0.3, 0.52, 0.21), (s * 0.3, 0.65, 0.2)], [0.024, 0.034, 0.024], 8), 'go', g)
        X.uon(k, [(s * 0.27, 0.36, -0.21), (s * 0.28, 0.7, -0.285), (s * 0.29, 1.02, -0.38), (s * 0.29, 1.2, -0.44)], 0.055, 0.055, g, (1, 0, 0), bev=0.016)
    k.add(X.ong([(-0.29, 0.13, 0.2), (0.29, 0.13, 0.2)], 0.018, 6), 'go', g); X.van(k, (-0.3, 0.41, 0.01), (0.3, 0.41, 0.01), 0.5, 0.055, g2, n=3, bev=0.02)
    for i in range(5): x = -0.17 + i * 0.085; X.van(k, (x, 0.43, -0.225), (x * 1.06, 1.06, -0.39), 0.036, 0.024, '#ba7e40', (0, 0.25, 1), n=2, bev=0.008)
    ray = lambda u, d: ((u - 0.5) * 0.58, 1.0, -0.36 + d); W, F = grid(lambda u, v: ((u - 0.5) * 0.57, 1.0 + v * (0.15 + 0.09 * sin(pi * u)), -0.335 - v * 0.06), 12, 1); n = 13
    k.add(huong((W, F), (0, 0, 1)), 'go', g2); k.add(huong(([(x, y, z - 0.055) for x, y, z in W], F), (0, 0, -1)), 'go', g); k.add(huong(([W[n + i] for i in range(n)] + [(W[n + i][0], W[n + i][1], W[n + i][2] - 0.055) for i in range(n)], [[i, i + 1, n + 1 + i, n + i] for i in range(n - 1)]), (0, 1, 0)), 'go', '#c68d4e')
    # hai giỏ len to và ba cuộn lăn ra cỏ
    k.T = k.O
    for (x, z, r_, h_, q), L in (((-0.22, 0.87, 0.225, 0.22, 0.6), (('#7c1f3f', -0.08, 0.08, 0.115), ('#7c1f3f', 0.09, 0.08, 0.108), ('#e9aa2e', 0.07, -0.09, 0.108), ('#7c1f3f', -0.1, -0.1, 0.1))), ((0.8, 0.3, 0.235, 0.23, 0.6), (('#cf3532', -0.12, 0.07, 0.115), ('#3f8fc0', -0.07, -0.1, 0.108), ('#2c9c58', 0.05, 0.1, 0.112), ('#2c9c58', 0.12, -0.04, 0.105)))):
        X.gio(k, (0, 0, 0), r_, h_, at((x, 0, z), (0, q, 0)), False, '#cf9248'); [k.add(X.ong([(s * r_ * (1.03 + 0.1 * sin(t)), h_ - 0.01 + sin(t) * r_ * 0.62, cos(t) * r_ * 0.46) for t in np.linspace(0, pi, 10)], 0.021, 7), 'rom', '#b9803c', at((x, 0, z), (0, q, 0))) for s in (-1, 1)]; [cuon_len(k, (x + dx, h_ + 0.03, z + dz), r2, c) for c, dx, dz, r2 in L]
    for x, z, c, r_ in ((1.05, 0.2, '#2c9c58', 0.118), (0.17, 0.755, '#e9aa2e', 0.11), (0.09, 0.95, '#7c1f3f', 0.108)): cuon_len(k, (x, r_ * 0.95, z), r_, c)
    k.add(X.ong(X.muot([(0.0, 0.03, 0.96), (-0.07, 0.018, 0.98), (-0.14, 0.016, 1.01), (-0.13, 0.016, 1.07), (-0.05, 0.016, 1.09), (0.0, 0.016, 1.13)], 4), 0.014, 6), 'bao', '#7c1f3f'); return xong(k)


def quek():
    """Áo len chữ W đang tự đan theo tranh cũ: hai que bắt chéo trên cổ áo, sợi len chạy về giỏ."""
    k = nhom('quek'); T = at((0, 0, 0), (0, 0, 0), 1.04) @ np.diag([1, 1.14, 1, 1.0]); c, c2, V_ = '#7d1f3e', '#67172f', '#e2a534'
    def vong(L, col, M=T, n=36, gan=0.0, kin=True):
        V, F = [], []
        for y, rx, rz, cx in L:
            for j in range(n): t = j / n * 2 * pi; q = 1 + (gan if j % 2 else -gan); V.append((cx + cos(t) * rx * q, y, sin(t) * rz * q))
        F = [[i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j] for i in range(len(L) - 1) for j in range(n)] + ([list(range(n))[::-1], [(len(L) - 1) * n + j for j in range(n)]] if kin else []); v = sum(np.dot(V[f[0]], np.cross(V[f[i]], V[f[i + 1]])) for f in F for i in range(1, len(f) - 1)); k.add((V, F if v > 0 else [f[::-1] for f in F]), 'bao', col, M, vary=0.03)
    vong([(-0.2, 0.172, 0.1, 0), (-0.16, 0.184, 0.108, 0), (-0.08, 0.182, 0.106, 0), (0.02, 0.172, 0.1, 0), (0.1, 0.17, 0.094, 0), (0.145, 0.155, 0.086, 0), (0.18, 0.118, 0.075, 0), (0.202, 0.078, 0.06, 0)], c)
    vong([(-0.265, 0.168, 0.096, 0), (-0.255, 0.174, 0.1, 0), (-0.205, 0.172, 0.1, 0), (-0.195, 0.164, 0.094, 0)], c2, gan=0.03)
    vong([(0.185, 0.088, 0.07, 0), (0.198, 0.093, 0.075, 0), (0.226, 0.086, 0.068, 0), (0.23, 0.064, 0.048, 0), (0.205, 0.06, 0.044, 0)], c2, T @ at((0, 0, 0.012), (0.16, 0, 0)), gan=0.03, kin=False); k.add(ball((0.064, 0.006, 0.048), 2), 'bao', '#3c0c1c', T @ at((0, 0.212, 0.012), (0.16, 0, 0)), vary=0)
    for P, q in (([(-0.125, 0.135, 0.0), (-0.19, 0.08, 0.012), (-0.25, -0.01, 0.025), (-0.3, -0.1, 0.04), (-0.335, -0.155, 0.05)], 0.4), ([(0.125, 0.135, 0.0), (0.185, 0.07, 0.012), (0.235, -0.03, 0.025), (0.27, -0.13, 0.04), (0.295, -0.215, 0.05)], 0.25)):
        k.add(X.ong(P, [0.058, 0.066, 0.07, 0.068, 0.054], 14), 'bao', c, T, vary=0.03); d = np.array(P[4]) - np.array(P[3]); d /= np.linalg.norm(d); vong([(0, 0.05, 0.05, 0), (0.012, 0.055, 0.055, 0), (0.05, 0.053, 0.053, 0), (0.058, 0.044, 0.044, 0)], c2, T @ X.truc(np.array(P[4]) - d * 0.012, np.cross(d, (0, 0, 1)), d), 20, 0.04)
    # chữ W có chân
    M = T @ at((-0.005, 0.03, 0), (0, 0, -0.12)); zz = lambda x: 0.1 * math.sqrt(1 - (x / 0.19) ** 2) + 0.007; D = [(-0.095, 0.085), (-0.05, -0.075), (0.0, 0.05), (0.05, -0.075), (0.095, 0.085)]
    for i, (p, q) in enumerate(zip(D[:-1], D[1:])): X.van(k, (*p, zz(p[0])), (*q, zz(q[0])), 0.03 if i % 2 == 0 else 0.02, 0.016, V_, (0, 0, 1), 'bao', 0.004, 1, 0, T=M)
    for x in (-0.095, 0.0, 0.095): y = 0.088 if x else 0.052; X.van(k, (x - 0.034, y, zz(x)), (x + 0.034, y, zz(x)), 0.017, 0.016, V_, (0, 0, 1), 'bao', 0.004, 1, 0, T=M)
    # hai que bắt chéo, mũi len móc trên que
    for kn, mu, t0, t1 in (((-0.37, 0.13, 0.075), (0.21, 0.335, 0.03), 0.4, 0.62), ((0.37, 0.02, 0.085), (-0.06, 0.365, 0.05), 0.42, 0.62)):
        kn, mu = np.array(kn), np.array(mu); k.add(X.ong([tuple(kn), tuple(kn + (mu - kn) * 0.93), tuple(mu)], [0.0125, 0.0125, 0.003], 8), 'men', '#cdd2da', T); k.add(ball((0.03, 0.03, 0.026), 2), 'men', '#dde2ea', T @ at(tuple(kn)))
        for j in range(6): k.add(X.vanh([(0.013, -0.009), (0.024, 0.0), (0.013, 0.009)], 10), 'bao', c, T @ X.truc(kn + (mu - kn) * (t0 + (t1 - t0) * j / 5), np.cross(mu - kn, (0, 0, 1)), mu - kn))
    k.add(X.ong(X.muot([(0.1, -0.24, 0.03), (0.09, -0.32, 0.05), (0.02, -0.355, 0.07), (-0.08, -0.33, 0.09), (-0.18, -0.29, 0.1), (-0.29, -0.28, 0.12), (-0.37, -0.34, 0.14), (-0.38, -0.43, 0.15)], 4), 0.016, 7), 'bao', c, T); return xong(k)


def biendat():
    """Biển gỗ báo khu đất chờ dọn, dây leo quấn cột, ổ khóa đồng."""
    k = nhom('biendat'); k.add(ong([(0, -0.1, 0), (0.02, 0.6, 0), (-0.01, 1.3, 0)], [0.07, 0.062, 0.055], 10, 0.1), 'go', GO2); cau(k, (-0.01, 1.32, 0), 0.075, GO3, 'go')
    for i, (y, w, r) in enumerate(((1.05, 1.02, 0.03), (0.74, 0.86, -0.05))): L, h = w / 2, 0.135; P = [(-L, -h), (L - 0.12, -h), (L + 0.06, 0), (L - 0.12, h), (-L, h), (-L + 0.05, 0)]; VV = [(a, b, z) for z in (0.045, 0.1) for a, b in P]; k.add((VV, [[0, 5, 4, 3, 2, 1], [6, 7, 8, 9, 10, 11]] + [[j, (j + 1) % 6, (j + 1) % 6 + 6, j + 6] for j in range(6)], VV), 'go', (GO3, '#b98a55')[i], at((0, y, 0), (0, 0, r)))
    for x, w in ((-0.3, 0.2), (0.0, 0.26), (0.26, 0.12)): k.add(ong([(x - w / 2, 1.055, 0.106), (x + w / 2, 1.065, 0.106)], [0.012] * 2, 5), 'bao', '#5a331d')
    k.add(beam(0.17, 0.15, 0.05, 0.02, 2), 'vang', '#d9a23c', at((-0.12, 0.7, 0.135))); k.add(ong([(-0.12 + cos(t) * 0.055, 0.78 + sin(t) * 0.075, 0.135) for t in np.linspace(0, pi, 9)], [0.014] * 9, 6), 'sat', '#4a4442'); cau(k, (-0.12, 0.7, 0.163), (0.018, 0.026, 0.006), '#3a2415', 'men', 1)
    for i in range(34): t = i / 34; a = t * 13; la(k, (cos(a) * 0.09, 0.03 + t * 0.92, sin(a) * 0.09), 0.72)
    bui(k, (0.16, 0.0, 0.1), 0.15, 24, hoa='#ffd35a'); [cau(k, (cos(a) * 0.17, 0.04, sin(a) * 0.14), (0.09, 0.07, 0.08), pick(DA), 'da', 2, (0, a, 0), 0.2, 0.8) for a in (0.4, 1.6, 2.9, 4.2, 5.4)]; return xong(k)


def xehang():
    """Xe hàng Hẻm Xéo: mui cong tím đính sao, quầy gỗ, đèn, đồ lạ treo lủng lẳng."""
    k = nhom('xehang'); w, d = 2.1, 1.05
    for i in range(6): B(k, w, 0.06, d / 6, (0, 0.52, -d / 2 + (i + 0.5) * d / 6), c=pick((GO3, GO, '#b17d4d')))
    B(k, w + 0.1, 0.12, 0.1, (0, 0.46, d / 2 - 0.05), c=GO2); [banh_xe(k, at((x, 0.36, s * (d / 2 + 0.05)), (pi / 2, 0, 0)), 0.34, '#8f2f2b') for x in (-0.68, 0.68) for s in (1, -1)]
    for i in range(12): B(k, 0.46, w / 12, 0.04, (-w / 2 + (i + 0.5) * w / 12, 0.76, d / 2), (0, 0, pi / 2), TIM if i % 2 else '#6d4a9c', 2, 0.006, 'son')
    B(k, w + 0.2, 0.05, 0.3, (0, 1.01, d / 2 + 0.05), c=GO3); [k.add(beam(0.46, 0.05, d, 0.01, 2), 'son', TIM, at((s * w / 2, 0.76, 0), (0, 0, pi / 2))) for s in (-1, 1)]
    for sx in (-1, 1): cot(k, sx * (w / 2 - 0.04), d / 2 - 0.06, 1.24, 0.07, GO2, 0.55); cot(k, sx * (w / 2 - 0.04), -d / 2 + 0.06, 1.24, 0.07, GO2, 0.55)
    n = 11
    for i in range(n):
        x = -w / 2 - 0.12 + (i + 0.5) * (w + 0.24) / n; c = TIM if i % 2 else '#f0c95a'
        k.add((lambda G: huong(G, (0, 1, 0)))(grid(lambda u, v: (x + (u - 0.5) * (w + 0.24) / n, 1.78 + 0.42 * sin(v * pi), (v - 0.5) * (d + 0.34)), 2, 12)), 'bao', c, vary=0.03); k.add(ball((0.105, 0.085, 0.016), 2), 'bao', c, at((x, 1.765, d / 2 + 0.17)))
    for i in range(9): a = rr(2.0); v = 0.55 + abs(rr(0.7)) * 0.9; y, z = 1.79 + 0.42 * sin(v * pi), (v - 0.5) * (d + 0.34); [k.add(beam(0.09, 0.02, 0.014, 0.003, 1), 'men', '#fff0b8', at((a, y, z), (0.9 * (v - 0.5) * 2, q, 0))) for q in (0, pi / 3, 2 * pi / 3)]
    for i in range(5): B(k, w - 0.2, 0.03, 0.22, (0, 1.02 + 0.32, -d / 2 + 0.16), c=GO3) if i == 0 else None
    # hàng trên quầy: vạc con, cầu tiên tri, lồng cú, sách, chổi, lọ thuốc
    q = d / 2 + 0.04; k.add(lathe([(0.03, 0.0), (0.12, 0.02), (0.15, 0.09), (0.12, 0.16), (0.14, 0.18), (0.11, 0.18), (0.1, 0.15), (0.0, 0.14)], 20), 'sat', '#3a3230', at((-0.82, 1.035, q))); k.add(lathe([(0.1, 0.152), (0.0, 0.155)], 18), 'den', '#8fe07a', at((-0.82, 1.035, q)))
    k.add(lathe([(0.08, 0.0), (0.09, 0.03), (0.05, 0.05)], 16), 'vang', '#c08a3a', at((-0.5, 1.035, q))); cau(k, (-0.5, 1.16, q), 0.09, '#a9d8ee', 'nuoc', 3)
    for i, c in enumerate((DO, LUC, '#c98a3a')): k.add(beam(0.24 - i * 0.02, 0.05, 0.17, 0.01, 1), 'son', c, at((-0.2, 1.065 + i * 0.052, q), (0, rr(0.5), 0)))
    for i, c in enumerate(('#e0559a', '#5bb8d8', '#8fcf5a', '#f0a93c')): x = 0.06 + i * 0.13; k.add(lathe([(0.0, 0.0), (0.045, 0.0), (0.05, 0.05), (0.02, 0.1), (0.018, 0.14), (0.024, 0.15), (0.0, 0.15)], 14), 'men', c, at((x, 1.035, q + rr(0.05)))); cau(k, (x, 1.195, q), 0.018, '#8a5a34', 'go', 1)
    x = 0.8; k.add(lathe([(0.0, 0.0), (0.14, 0.0), (0.14, 0.03), (0.0, 0.03)], 20), 'vang', '#c08a3a', at((x, 1.035, q))); [k.add(ong([(x + cos(a) * 0.13, 1.06, q + sin(a) * 0.13), (x + cos(a) * 0.13, 1.26, q + sin(a) * 0.13), (x + cos(a) * 0.07, 1.37, q + sin(a) * 0.07), (x, 1.4, q)], [0.007] * 4, 4), 'vang', '#d9a23c') for a in (j / 10 * 2 * pi for j in range(10))]; cau(k, (x, 1.16, q), (0.07, 0.1, 0.065), '#f3ead8', q=3); [cau(k, (x + s * 0.026, 1.2, q + 0.056), 0.02, '#e8a532', 'men', 1) for s in (-1, 1)]
    [choi(k, at((-0.55 + i * 0.3, 1.2, -d / 2 + 0.12), (0.12, 0, 0.12 * (i - 1))), 0.56) for i in range(3)]; [k.add(ong([(x, 1.72, 0.44), (x, 1.5, 0.44)], [0.006] * 2, 4), 'bao', '#5a4a3a') for x in (-0.2, 0.5)]; long_den(k, at((-0.98, 1.36, d / 2 + 0.12)), 0.8); long_den(k, at((0.98, 1.36, d / 2 + 0.12)), 0.8)
    k.add(lathe([(0.0, 0.0), (0.05, 0.0), (0.09, 0.09), (0.07, 0.14), (0.0, 0.15)], 14), 'vang', '#d9a23c', at((-0.2, 1.36, 0.44))); cau(k, (0.5, 1.44, 0.44), (0.07, 0.07, 0.07), '#c23a78', 'men', 2)
    for s in (-1, 1): noi(k, (w / 2 + 0.02, 0.5, s * 0.28), (w / 2 + 0.72, 0.3, s * 0.24), 0.06, GO2)
    noi(k, (w / 2 + 0.68, 0.31, -0.27), (w / 2 + 0.68, 0.31, 0.27), 0.05, GO3); [k.add(beam(0.34 - i * 0.06, 0.24, 0.26, 0.02, 2), 'go', pick((GO, GO2, GO3)), at((-w / 2 - 0.34 + i * 0.05, 0.12 + i * 0.24, 0.36), (0, 0.3 * i, 0))) for i in range(2)]; return xong(k)


def dangiao():
    """Giàn giáo thợ: khung tre, ván, thang, đá, gỗ, xô vữa."""
    k = nhom('dangiao'); w, d, h = 1.5, 0.7, 1.75
    for x in (-w / 2, 0, w / 2):
        for z in (-d / 2, d / 2): noi(k, (x, 0, z), (x + rr(0.05), h + rr(0.2), z), 0.065, pick((GO3, '#c79a63')))
        noi(k, (x, 0.82, -d / 2 - 0.08), (x, 0.82, d / 2 + 0.08), 0.05, GO3); noi(k, (x, 1.48, -d / 2 - 0.08), (x, 1.48, d / 2 + 0.08), 0.05, GO3)
    for z in (-d / 2, d / 2): noi(k, (-w / 2 - 0.12, 0.8, z), (w / 2 + 0.12, 0.8, z), 0.05, GO); noi(k, (-w / 2 - 0.12, 1.46, z), (w / 2 + 0.12, 1.46, z), 0.05, GO)
    noi(k, (-w / 2, 0.08, d / 2 + 0.03), (0, 0.8, d / 2 + 0.03), 0.042, GO3); noi(k, (w / 2, 0.82, d / 2 + 0.03), (0, 1.46, d / 2 + 0.03), 0.042, GO3)
    for i in range(4): B(k, w + 0.2, 0.035, 0.15, (rr(0.05), 0.865, -0.26 + i * 0.17), (0, rr(0.03), 0), pick((GO3, GO, '#c79a63'))); i < 3 and B(k, 1.0, 0.035, 0.15, (-0.25, 1.525, -0.2 + i * 0.17), (0, rr(0.03), 0), pick((GO3, GO)))
    for x in (-w / 2, 0, w / 2):
        for y in (0.81, 1.47): k.add(lathe([(0.04, -0.03), (0.05, 0), (0.04, 0.03)], 10), 'bao', '#d9b878', at((x, y, d / 2)))
    k.T = k.O @ at((0.42, 0, d / 2 + 0.28), (-0.3, 0, 0)); [noi(k, (s * 0.13, 0, 0), (s * 0.12, 1.15, 0), 0.045, GO2) for s in (-1, 1)]; [noi(k, (-0.13, 0.16 + i * 0.19, 0), (0.13, 0.16 + i * 0.19, 0), 0.034, GO3) for i in range(5)]; k.T = k.O
    for i in range(7): k.add(beam(0.25, 0.15, 0.17, 0.035, 2, 0, 0.04), 'da', pick(DA), at((-0.95 + (i % 3) * 0.24 + 0.1 * (i // 3), 0.08 + 0.15 * (i // 3), 0.62), (0, rr(0.4), 0)))
    for i in range(5): B(k, 0.95, 0.05, 0.13, (-0.3 + rr(0.05), 0.03 + (i // 3) * 0.055, 0.98 + (i % 3) * 0.14), (0, 0.1 + rr(0.05), 0), pick((GO3, '#c79a63', GO)))
    for x, z, c in ((0.86, 0.5, '#d8cbb0'), (-0.2, 0.05, '#c4a27a')): y = 0 if z > 0.2 else 0.885; k.add(lathe([(0.0, 0.0), (0.09, 0.0), (0.115, 0.17), (0.12, 0.18), (0.1, 0.18), (0.095, 0.13), (0.0, 0.14)], 16), 'sat', '#6a5a4c', at((x, y, z))); k.add(lathe([(0.097, 0.15), (0.0, 0.165)], 14), 'vua', c, at((x, y, z)))
    B(k, 0.32, 0.035, 0.035, (0.45, 0.9, 0.12), (0, 0.6, 0), GO3); k.add(beam(0.15, 0.08, 0.075, 0.012, 1), 'sat', '#4a4a4a', at((0.57, 0.92, 0.04), (0, 0.6 + pi / 2, 0))); return xong(k)


# ---- đồ trang trí
def raotrang():
    """Tấm rào trắng cọc nhọn như tranh cũ, trụ vuông mũ vát, hoa lưu ly xanh dưới chân; dài 1,5, ghép nối đuôi được."""
    k = nhom('raotrang'); T1, T2_ = '#efe0cc', '#e4d3bd'
    X.tru(k, (-0.75, -0.05, 0), 0.17, 0.72, T1, vat=0.1, mat='son'); k.add(ball((0.115, 0.03, 0.115), 2, 0.3), 'son', T1, at((-0.75, 0.655, 0)))
    for y in (0.22, 0.47): X.van(k, (-0.72, y, -0.03), (0.72, y, -0.03), 0.085, 0.045, T2_, (0, 0, 1), 'son', n=3)
    for i in range(6): V.coc(k, -0.52 + i * 0.216, 0.125, 0.63 + rr(0.02), pick((T1, '#f3e6d4', '#eadbc6')), 'son')
    for x, n in ((-0.62, 4), (0.55, 3)): X.cum_hoa(k, (x, 0, 0.14), '#6f9ad8', n, 0.042, 0.1)
    return xong(k)


def dagach():
    """Ô gạch lát so le, ghép ô nào cũng khớp."""
    k = nhom('dagach'); k.add(beam(1.0, 0.03, 1.0, 0.004, 1), 'ho', '#b79f78', at((0, 0.012, 0))); mau = ('#b9593c', '#a84c32', '#c9714c', '#c26846', '#9c4a34')
    for q in range(4):
        for x, L in (((-0.25, 0.47), (0.25, 0.47)) if q % 2 else ((-0.38, 0.215), (0.0, 0.47), (0.38, 0.215))): k.add(beam(L, 0.05, 0.215, 0.018, 2, 0, 0.012), 'gach', pick(mau), at((x, 0.034 + rr(0.008), -0.375 + q * 0.25), (0, rr(0.02), rr(0.02))))
    return xong(k)


def thungthu():
    """Hộp thư cú: trụ bưu điện sắt đỏ có mũ, cú nâu quàng khăn ngậm thư đậu trên nóc."""
    k = nhom('thungthu'); c, c2 = '#b8242a', '#8f1a22'; k.T = k.O @ np.diag([1.18, 1.0, 1.18, 1]); k.add(lathe([(0.215, 0.0), (0.22, 0.03), (0.215, 0.13), (0.19, 0.14)], 26), 'men', '#2c2426', vary=0); k.add(lathe([(0.19, 0.13), (0.185, 0.2), (0.185, 0.9), (0.2, 0.92), (0.2, 0.95), (0.185, 0.96)], 28), 'men', c, vary=0.02)
    k.add(lathe([(0.185, 0.95), (0.23, 0.98), (0.235, 1.01), (0.215, 1.05), (0.12, 1.11), (0.0, 1.13)], 28), 'men', c, vary=0.02); [k.add(ball((0.014, 0.02, 0.01), 1), 'men', c2, at((cos(a) * 0.202, 0.925, sin(a) * 0.202), (0, -a, 0)), vary=0) for a in np.linspace(0, 6.03, 24)]
    M = at((0, 0, 0.0)); k.add(beam(0.22, 0.07, 0.05, 0.02, 1), 'men', c, at((0, 0.82, 0.185)), vary=0); k.add(beam(0.16, 0.026, 0.02, 0.006, 1), 'men', '#1d1214', at((0, 0.812, 0.208)), vary=0); k.add(beam(0.13, 0.15, 0.012, 0.004, 1), 'son', '#f0e8d8', at((0.02, 0.62, 0.186)), vary=0); k.add(X.ong([(-0.1, 0.3, 0.158), (-0.1, 0.72, 0.158), (0.1, 0.72, 0.158), (0.1, 0.3, 0.158), (-0.1, 0.3, 0.158)], 0.006, 4), 'men', c2, vary=0)
    H.cu_meo(k, at((0, 1.1, 0.01), (0, 0.12, 0)), '#8a5a34', '#e8d4b0', 1.0); k.add(X.vanh([(0.1, 1.34), (0.15, 1.355), (0.15, 1.4), (0.1, 1.415)], 20), 'bao', '#a8242c'); k.add(X.ong([(0.06, 1.37, 0.12), (0.09, 1.28, 0.15), (0.08, 1.19, 0.16)], [0.03, 0.034, 0.036], 7), 'bao', '#a8242c'); H.thu_tay(k, at((0.02, 1.4, 0.16), (0.1, 0, 0.12)), 0.95, '#f0e4c4')
    k.add(X.ong([(cos(a) * 0.215, 0.4 + 0.03 * sin(a * 2), sin(a) * 0.215) for a in np.linspace(0, 2 * pi, 25)], 0.02, 6), 'la', '#3a6a34'); [X.canh(k, at((cos(a) * 0.22, 0.4 + 0.03 * sin(a * 2), sin(a) * 0.22), (rr(1.5), -a + rr(1.2), rr(1.2))), 0.09, 0.04, pick(X.LA)) for a in np.linspace(0, 6.25, 74)]; [k.add(ball((0.02, 0.02, 0.02), 1), 'men', '#d0242c', at((cos(a) * 0.255, 0.41 + 0.03 * sin(a * 2), sin(a) * 0.255))) for a in np.linspace(0.2, 6, 13)]
    X.cum_hoa(k, (0.2, 0, 0.14), '#6f9ad8', 3, 0.036, 0.07); return xong(k)


def chongchong():
    """Cột chong chóng gió, thân cột quấn dây hai màu. Phần quay là chongchongc."""
    k = nhom('chongchong'); noi(k, (0, -0.05, 0), (0, 1.42, 0), 0.06, TRANG, 'son', 12); k.add(ong([(cos(t * 9) * 0.037, 0.05 + t * 0.21, sin(t * 9) * 0.037) for t in np.linspace(0, 6.2, 90)], [0.012] * 90, 5), 'bao', DO)
    cau(k, (0, 1.43, 0), 0.05, '#d9a23c', 'vang'); noi(k, (0, 1.36, -0.05), (0, 1.36, 0.1), 0.035, '#3a3230', 'sat'); bui(k, (0, 0, 0.02), 0.2, 40, hoa='#ffd35a')
    for s, c in ((-1, VANG), (1, XANH)): k.add(ong([(0, 1.22, 0), (s * 0.12, 1.12, 0.03), (s * 0.13, 0.95, 0.05), (s * 0.19, 0.8, 0.04)], [0.012, 0.018, 0.018, 0.004], 5), 'bao', c)
    return xong(k)


def chongchongc():
    """Tám cánh gấp nhiều màu, quay quanh trục z."""
    k = nhom('chongchongc'); mau = (DO, VANG, XANH, LUC, DO, VANG, XANH, LUC)
    for i in range(8):
        T = at((0, 0, 0), (0, 0, i * pi / 4)); f = lambda u, v: (0.03 + u * 0.36, (v - 0.12) * 0.2 * (0.35 + u * 0.75), 0.02 + 0.09 * v * (0.3 + u))
        for s in (1, -1): k.add(huong(grid(lambda u, v: tuple(np.array(f(u, v)) + (0, 0, 0.004 * s)), 6, 5), (0, 0, s)), 'son', mau[i], T, vary=0.03)
        k.add(ong([f(u, 1.0) for u in np.linspace(0, 1, 6)], [0.008] * 6, 5), 'son', KEM, T)
    cau(k, (0, 0, 0.05), (0.055, 0.055, 0.04), '#f0c95a', 'men'); return xong(k)


def boncham():
    """Bồn tắm chim bằng đá, hai con chim, nước trong."""
    k = nhom('boncham'); k.add(lathe([(0.0, 0.0), (0.24, 0.0), (0.25, 0.05), (0.17, 0.09), (0.09, 0.17), (0.075, 0.36), (0.1, 0.46), (0.21, 0.53), (0.33, 0.6), (0.36, 0.65), (0.345, 0.69), (0.31, 0.68), (0.27, 0.63), (0.0, 0.6)], 34, lambda a, i: 0.012 * sin(a * 8) if 7 < i < 11 else 0.0), 'da', '#d3c6ab'); k.add(lathe([(0.3, 0.655), (0.0, 0.66)], 28), 'nuoc', '#7ecbe3')
    for i in range(3): k.add(ong(vong(0.06 + i * 0.05, 0.664, 20, 0.08, 0.04), [0.004] * 21, 4), 'men', '#d8f2f6')
    for x, z, a, c, b in ((-0.3, 0.12, 0.5, '#4f86c6', '#f2a35a'), (0.13, -0.02, -0.7, '#e08a3c', '#fbf0dc')):
        k.T = k.O @ at((x, 0.7 if x < 0 else 0.67, z), (0, a, 0)); cau(k, (0, 0.045, 0), (0.05, 0.05, 0.068), c, q=3); cau(k, (0, 0.04, 0.03), (0.038, 0.04, 0.045), b, q=2); cau(k, (0, 0.105, 0.04), 0.036, c, q=3); [cau(k, (s * 0.02, 0.112, 0.067), 0.008, '#1d1614', 'men', 1) for s in (-1, 1)]; cau(k, (0, 0.102, 0.08), (0.008, 0.007, 0.018), '#e6b23c', 'men', 1); k.add(beam(0.035, 0.012, 0.1, 0.004, 1), 'bao', c, at((0, 0.06, -0.09), (0.35, 0, 0))); [cau(k, (s * 0.047, 0.055, -0.01), (0.014, 0.034, 0.05), c, r=(0.3, 0, 0)) for s in (-1, 1)]
    k.T = k.O; bui(k, (-0.14, 0, 0.14), 0.13, 24, hoa='#ffffff'); bui(k, (0.2, 0, 0.06), 0.11, 18, hoa='#c58be6'); return xong(k)


def tuonglun():
    """Tượng thần lùn bằng đất nung ôm biển gỗ, mũ đỏ."""
    k = nhom('tuonglun'); k.add(lathe([(0.0, 0.0), (0.22, 0.0), (0.23, 0.05), (0.2, 0.08), (0.0, 0.08)], 24), 'da', '#c4b191'); [cau(k, (s * 0.075, 0.12, 0.055), (0.062, 0.045, 0.095), '#6a4a30', 'men') for s in (-1, 1)]
    k.add(lathe([(0.09, 0.12), (0.155, 0.19), (0.165, 0.29), (0.135, 0.4), (0.07, 0.46)], 24), 'son', '#3f7d8a'); k.add(lathe([(0.163, 0.245), (0.176, 0.255), (0.176, 0.285), (0.165, 0.295)], 24), 'son', '#5a331d'); k.add(beam(0.06, 0.055, 0.02, 0.006, 1), 'vang', '#e6b23c', at((0, 0.27, 0.172)))
    cau(k, (0, 0.52, 0.01), (0.115, 0.105, 0.105), '#e8b48c', 'son', 3); cau(k, (0, 0.505, 0.115), (0.036, 0.032, 0.035), '#e09070', 'son', 2); [cau(k, (s * 0.045, 0.545, 0.098), (0.017, 0.021, 0.01), '#231a17', 'men', 1) for s in (-1, 1)]; [cau(k, (s * 0.052, 0.575, 0.092), (0.03, 0.011, 0.014), '#fbf4e2', 'son', 1, (0, 0, -s * 0.3)) for s in (-1, 1)]
    for i in range(44): a = rr(2.3); y = 0.47 - abs(rr(0.34)); cau(k, (sin(a) * 0.12 * (1 - (0.47 - y) * 1.3), y, 0.075 + cos(a) * 0.055), (0.03, 0.042, 0.026), pick(('#fbf4e2', '#efe4cc', '#ffffff')), 'son', 1)
    k.add(lathe([(0.12, 0.57), (0.135, 0.585), (0.125, 0.61), (0.095, 0.7), (0.06, 0.81), (0.025, 0.92), (0.0, 0.95)], 22, lambda a, i: 0.006 * sin(a * 5 + i)), 'son', '#b8352c'); [cau(k, (s * 0.155, 0.35, 0.05), (0.05, 0.09, 0.055), '#3f7d8a', 'son', 2, (0.5, 0, s * 0.3)) for s in (-1, 1)]
    k.add(beam(0.34, 0.17, 0.03, 0.01, 2), 'go', GO3, at((0, 0.23, 0.215), (-0.12, 0, 0.05))); [k.add(ong([(-0.1, 0.255 - i * 0.045, 0.236), (0.1 - i * 0.05, 0.262 - i * 0.045, 0.236)], [0.008] * 2, 4), 'bao', '#5a331d') for i in range(2)]; [cau(k, (s * 0.15, 0.27, 0.205), 0.033, '#e8b48c', 'son', 2) for s in (-1, 1)]; bui(k, (0.17, 0.0, 0.1), 0.1, 16, hoa='#ef6f7e'); return xong(k)


def giachoi():
    """Giá treo bốn cây chổi bay, bảng tên đồng, mũ phù thủy móc bên cạnh."""
    k = nhom('giachoi'); [cot(k, s * 0.66, -0.05, 1.42, 0.085, GO2) for s in (-1, 1)]; [k.add(beam(0.42, 0.07, 0.09, 0.02, 1), 'go', GO4, at((s * 0.66, 0.035, 0.0), (0, pi / 2, 0))) for s in (-1, 1)]; B(k, 1.5, 0.11, 0.07, (0, 1.36, -0.05), c=GO); B(k, 1.42, 0.09, 0.06, (0, 0.42, -0.05), c=GO3); B(k, 1.6, 0.05, 0.3, (0, 1.45, -0.03), (0.16, 0, 0), GO2)
    for i in range(4): x = -0.46 + i * 0.3; choi(k, at((x, 0.98, 0.06), (-0.05, rr(1), rr(0.06))), 0.6); [noi(k, (x + s * 0.05, 1.33, -0.02), (x + s * 0.05, 1.31, 0.11), 0.022, '#c08a3a', 'vang', 6) for s in (-1, 1)]; k.add(beam(0.13, 0.045, 0.012, 0.004, 1), 'vang', '#d9a23c', at((x, 0.42, -0.012)))
    x = 0.7; k.add(lathe([(0.0, 0.0), (0.17, 0.0), (0.175, 0.012), (0.09, 0.02), (0.075, 0.09), (0.045, 0.19), (0.02, 0.27), (0.0, 0.29)], 22, lambda a, i: 0.006 * sin(a * 3 + i)), 'bao', '#3c3350', at((x, 1.49, 0.0), (0.12, 0, -0.16))); k.add(lathe([(0.092, 0.02), (0.1, 0.03), (0.092, 0.05)], 20), 'bao', VANG, at((x, 1.49, 0.0), (0.12, 0, -0.16)))
    long_den(k, at((-0.72, 1.12, 0.12)), 0.72); return xong(k)


def banan():
    """Bàn ăn ngoài vườn: khăn đỏ chạy giữa, gà quay, bánh pudding, cốc bơ bia, hai băng ghế."""
    k = nhom('banan'); k.add(beam(1.8, 0.03, 0.7, 0.0, 1), 'go', X.SAM, at((0, 0.6, 0)))
    for i in range(5): X.van(k, (-0.96, 0.64, -0.32 + i * 0.16), (0.96, 0.64, -0.32 + i * 0.16), 0.158, 0.06, pick(X.VAN), n=5)
    for s in (-1, 1):
        for z in (-1, 1): X.van(k, (s * 0.76, 0, z * 0.3), (s * 0.74, 0.6, z * 0.24), 0.13, 0.12, X.CT, (1, 0, 0)); X.van(k, (s * 0.78, 0, z * 0.62), (s * 0.78, 0.33, z * 0.62), 0.1, 0.16, X.CT, (1, 0, 0))
        X.van(k, (s * 0.75, 0.52, -0.32), (s * 0.75, 0.52, 0.32), 0.09, 0.1, X.CT); X.van(k, (-0.92, 0.37, s * 0.62), (0.92, 0.37, s * 0.62), 0.22, 0.06, pick(X.VAN), n=5)
    X.van(k, (-0.74, 0.2, 0), (0.74, 0.2, 0), 0.09, 0.08, X.CT2)
    for z in (-0.41, 0.41): k.add(huong(grid(lambda u, v: ((u - 0.5) * 0.44 - 0.52, 0.675 - v * 0.24, z + (0.01 + 0.012 * sin(u * 12)) * (1 if z > 0 else -1)), 10, 3), (0, 0, z)), 'bao', '#a8242c', vary=0.02)
    k.add(beam(0.44, 0.01, 0.82, 0.002, 6), 'bao', '#a8242c', at((-0.52, 0.677, 0))); [k.add(beam(0.02, 0.012, 0.82, 0.002, 6), 'bao', '#e0a52c', at((-0.52 + s * 0.19, 0.678, 0))) for s in (-1, 1)]
    y = 0.68; M = at((-0.05, y, 0.0), (0, 0, 0), 1.2); k.add(lathe([(0.0, 0.0), (0.24, 0.0), (0.3, 0.035), (0.0, 0.025)], 26), 'men', '#d8c49a', M @ np.diag([1, 1, 0.72, 1])); k.add(ball((0.2, 0.13, 0.14), 3, 0.95, 0.03), 'banh', '#b5601a', M @ at((0, 0.14, 0))); [k.add(X.ong([(0.08, 0.13, s * 0.1), (0.18, 0.12, s * 0.12), (0.26, 0.17, s * 0.09)], [0.06, 0.045, 0.018], 9), 'banh', '#a65416', M) for s in (-1, 1)]; [k.add(ball((0.05, 0.03, 0.09), 2), 'banh', '#a65416', M @ at((-0.06, 0.16, s * 0.13), (0, 0, 0.3))) for s in (-1, 1)]; [X.la_xuan(k, M @ at((cos(a) * 0.24, 0.03, sin(a) * 0.17), (0, -a, 0.3)), 0.1, pick(X.LA)) for a in np.linspace(0, 6, 16)]
    M = at((0.5, y, -0.08), (0, 0, 0), 1.25); k.add(lathe([(0.0, 0.0), (0.15, 0.0), (0.18, 0.025), (0.0, 0.02)], 22), 'men', '#e8dcc0', M); k.add(ball((0.125, 0.115, 0.125), 3, 0.9), 'banh', '#5a2e1a', M @ at((0, 0.11, 0))); k.add(lathe([(0.115, 0.15), (0.13, 0.14), (0.1, 0.2), (0.0, 0.232)], 20, lambda a, i: 0.02 * sin(a * 5) * (i == 1)), 'men', '#f3ead6', M); [X.canh(k, M @ at((0, 0.225, 0), (0, a, 0.3)), 0.07, 0.04, '#3f8a34') for a in (0.3, 2.4, 4.5)]; k.add(ball((0.02, 0.02, 0.02), 1), 'men', '#d0242c', M @ at((0, 0.245, 0)))
    for x, z in ((-0.72, 0.12), (0.2, 0.26), (0.78, 0.18), (-0.4, -0.26)): M = at((x, y, z), (0, rr(3), 0), 1.25); k.add(lathe([(0.055, 0), (0.06, 0.02), (0.052, 0.13), (0.058, 0.14), (0.045, 0.14), (0.0, 0.12)], 14), 'vang', '#c08a3a', M); k.add(ball((0.055, 0.035, 0.055), 2, 0.9, 0.08), 'men', '#fbf3dc', M @ at((0, 0.145, 0))); k.add(X.ong([(0.055, 0.11, 0), (0.105, 0.1, 0), (0.1, 0.04, 0), (0.055, 0.03, 0)], 0.012, 5), 'vang', '#b88234', M)
    k.add(lathe([(0.0, 0.0), (0.12, 0.0), (0.14, 0.02), (0.0, 0.015)], 18), 'men', '#e8dcc0', at((-0.42, y, 0.22))); [k.add(ball((0.05, 0.03, 0.028), 2), 'banh', '#d8923e', at((-0.42 + cos(a) * 0.055, y + 0.04, 0.22 + sin(a) * 0.05), (0, a, 0))) for a in (0, 1.6, 3.1, 4.7)]; return xong(k)


def xichdu():
    """Xích đu gỗ dưới giàn hoa tím."""
    k = nhom('xichdu'); w = 1.75
    for s in (-1, 1): [noi(k, (s * w / 2, 0, z), (s * w / 2, 1.72, z * 0.55), 0.09) for z in (-0.42, 0.42)]; noi(k, (s * w / 2, 0.55, -0.36), (s * w / 2, 0.55, 0.36), 0.05, GO); noi(k, (s * w / 2, 1.7, -0.42), (s * w / 2, 1.7, 0.42), 0.075, GO)
    for z in (-0.24, 0.24): B(k, w + 0.44, 0.09, 0.07, (0, 1.74, z), c=GO2)
    for i in range(9): B(k, 0.94, 0.055, 0.05, (-w / 2 - 0.1 + i * (w + 0.2) / 8, 1.81, 0), (0, pi / 2, 0), pick((GO3, GO)))
    for i in range(4): B(k, 1.16, 0.035, 0.1, (0, 0.46, -0.13 + i * 0.105), c=pick((GO3, '#b98a55')))
    for i in range(3): B(k, 1.16, 0.09, 0.03, (0, 0.62 + i * 0.125, -0.2 - i * 0.03), (-0.2, 0, 0), pick((GO3, GO)))
    for s in (-1, 1): noi(k, (s * 0.53, 1.72, 0.0), (s * 0.55, 0.47, 0.2), 0.022, '#c9a468', 'bao'); noi(k, (s * 0.53, 1.72, 0.0), (s * 0.55, 0.88, -0.27), 0.022, '#c9a468', 'bao'); noi(k, (s * 0.55, 0.66, 0.16), (s * 0.55, 0.7, -0.22), 0.045, GO2); cau(k, (s * 0.33, 0.62, -0.08), (0.15, 0.13, 0.055), DO if s < 0 else VANG, 'caro', 3, (-0.25, 0, s * 0.1), 0.05, 0.75)
    for i in range(210): x = rr(w + 0.4); la(k, (x, 1.84 + abs(rr(0.2)) - 0.05 * abs(x), rr(0.95)), 1.1)
    for i in range(16):
        x, z = -w / 2 - 0.08 + i * (w + 0.16) / 15, 0.4 + rr(0.1); n = 7 + int(abs(rr(5)))
        for j in range(n): q = 0.05 * (1 - j / n) + 0.012; [cau(k, (x + cos(a) * q, 1.76 - j * 0.045, z + sin(a) * q), 0.022, pick(('#a77fd6', '#8f63c4', '#c7a8ea')), 'men', 1) for a in (rr(6), rr(6))]
    for s in (-1, 1): [la(k, (s * w / 2 + rr(0.13), 0.05 + abs(rr(3.2)), 0.34 - 0.1 * rr(1)), 0.95) for _ in range(38)]
    return xong(k)


def leutrai():
    """Lều dạ hội vải kem viền vàng tám cạnh, rèm vén, đèn lồng bên trong, dây cờ và cọc neo."""
    k = nhom('leutrai'); n, R1, h1, h2 = 8, 0.78, 0.98, 1.92; V_, K_ = '#e0a52c', '#f4e8cf'; g = lambda i: (i + 0.5) / n * 2 * pi + pi / 2; P = lambda i, r, y: np.array([cos(g(i)) * r, y, sin(g(i)) * r]); f = 7  # mặt trước nằm giữa đỉnh 7 và 0
    k.add(lathe([(R1 * 1.14, 0.015), (0.0, 0.02)], 8), 'bao', '#c9a05a', at((0, 0, 0), (0, pi / 8, 0)))
    for i in range(n):
        a, b = P(i, 1, 0), P(i + 1, 1, 0); m = (a + b) / 2; ms = m / np.linalg.norm(m)
        def vach(u, v): r = R1 * (1.17 - 0.2 * v); q = a * (1 - u) + b * u; return q * r + np.array([0, v * h1, 0]) + ms * 0.02 * sin(u * 4 * pi) * (1 - v * 0.6)
        def mai_(u, v): r = R1 * (1.03 * (1 - v) ** 1.35 + 0.03); q = a * (1 - u) + b * u; return q * r + np.array([0, h1 + (h2 - h1) * v ** 0.92, 0]) - np.array([0, 0.05 * sin(pi * u) * (1 - v), 0])
        if i != f:
            for s in (1, -1): k.add(huong(grid(lambda u, v: tuple(vach(u, v) + ms * 0.004 * s), 12, 5), ms * s), 'bao', K_ if s > 0 else '#c9b08a', vary=0.02)
            k.add(X.ong([tuple(vach(u, 0.02) + ms * 0.01) for u in np.linspace(0, 1, 9)], 0.022, 6), 'bao', V_)
        k.add(huong(grid(lambda u, v: tuple(mai_(u, v)), 6, 8), ms + np.array([0, 1, 0])), 'bao', '#ead9b8' if i % 2 else '#e2cfa8', vary=0.015); k.add(X.ong([tuple(mai_(0, v) + np.array([0, 0.008, 0])) for v in np.linspace(0, 1, 8)], 0.014, 5), 'bao', V_)
        for s in (1, -1): k.add(huong(grid(lambda u, v: tuple(mai_(u, 0) + ms * 0.012 * s - np.array([0, v * (0.1 + 0.05 * abs(sin(u * 3 * pi))), 0])), 14, 2), ms * s), 'bao', V_ if s > 0 else '#a87c2c', vary=0.02)
        k.add(X.ong([tuple(mai_(u, 0) + ms * 0.02) for u in np.linspace(0, 1, 7)], 0.018, 5), 'bao', '#f0bc48'); [k.add(ball((0.016, 0.02, 0.016), 1), 'den', '#ffe49a', at(mai_(u, 0) + ms * 0.04 - np.array([0, 0.03, 0]))) for u in (0.2, 0.5, 0.8)]
        if i in (0, 1, 2, 5, 6, 7):
            p, q = mai_(0, 0.1), P(i, 1.2 if i in (0, 7) else 1.5, 0.0); k.add(X.ong([tuple(p), tuple(q + np.array([0, 0.1, 0]))], 0.01, 4), 'rom', '#d9b878'); k.add(lathe([(0.024, 0.0), (0.03, 0.12), (0.036, 0.13), (0.0, 0.15)], 8), 'go', X.CT2, at(q)); d = q - p
            for j in range(6): t = 0.17 + j * 0.13; w = p + d * t; e = d / np.linalg.norm(d) * 0.05; [k.add(([tuple(w - e), tuple(w + e), tuple(w - np.array([0, 0.15, 0]))], [[0, 1, 2]] if s > 0 else [[2, 1, 0]]), 'bao', pick(('#e0a52c', '#cfc4e0', '#f4e8cf')), vary=0) for s in (1, -1)]
    # rèm vén hai bên cửa, đèn lồng, thảm
    a, b = P(f, R1 * 1.1, 0), P(f + 1, R1 * 1.1, 0)
    for s, p, q in ((1, a, b), (-1, b, a)):
        rem = lambda u, v: p + (q - p) * (u * (0.5 * abs(2 * v - 0.85) ** 1.3 + 0.08) if v < 0.98 else u * 0.5) + np.array([0, v * h1, 0]) + np.array([0, 0, 0.05 + 0.02 * sin(u * 16)])
        for w in (1, -1): k.add(huong(grid(lambda u, v: tuple(rem(u, v) + np.array([0, 0, 0.004 * w])), 12, 12), (0, 0, w)), 'bao', '#fbf3e2' if w > 0 else '#d8c4a0', vary=0.02)
        k.add(X.ong([tuple(rem(u, 0.43) + np.array([0, 0, 0.015])) for u in np.linspace(0, 1, 5)], 0.024, 6), 'bao', V_); k.add(X.ong([tuple(rem(1, v) + np.array([0, 0, 0.008])) for v in np.linspace(0.02, 0.97, 13)], 0.012, 5), 'bao', V_)
    X.den_long(k, at((0, 0.62, 0.42)), 1.0); k.add(X.ong([(0, 0.88, 0.42), (0, 1.3, 0.2)], 0.007, 4), 'sat', '#5b4a30'); k.add(lathe([(0.5, 0.03), (0.0, 0.035)], 24), 'caro', '#8a5ca0', at((0, 0, 0.1))); k.add(ball((0.26, 0.1, 0.18), 3, 0.7), 'bao', '#8a5ca0', at((-0.3, 0.1, -0.05))); k.add(ball((0.2, 0.09, 0.15), 3, 0.7), 'bao', '#c8505a', at((0.3, 0.1, -0.12)))
    # chóp vàng và cờ
    k.add(lathe([(0.26, h2 - 0.17), (0.17, h2 - 0.06), (0.09, h2 + 0.04), (0.05, h2 + 0.12), (0.08, h2 + 0.17), (0.035, h2 + 0.24), (0.05, h2 + 0.29), (0.02, h2 + 0.36), (0.018, h2 + 0.74), (0.0, h2 + 0.86)], 16), 'men', V_)
    for s in (1, -1): k.add(huong(grid(lambda u, v: (0.02 + u * 0.46, h2 + 0.66 - v * 0.17 * (1 - 0.2 * u) - 0.08 * u + 0.03 * sin(u * 6), 0.04 * sin(u * 6) + 0.003 * s), 10, 3), (0, 0, s)), 'bao', '#f0c860', vary=0.02)
    return xong(k)


def cuon_len(k, p, r, c):
    """Cuộn len: một lớp sợi song song quấn quanh, một dải vắt chéo lên trên."""
    k.add(ball((r, r, r), 3, 1, 0.01), 'bao', c, at(p), vary=0.02); g = X.R.random() * 3
    M = at(p, (0.5 + rr(0.5), g, 0.9 + rr(0.4)))
    for j in range(7): d = -0.78 + j * 0.26; q = math.sqrt(1 - d * d) * 1.0; k.add(X.ong([(cos(t) * r * q, d * r, sin(t) * r * q) for t in np.linspace(0, 2 * pi, 17)], r * 0.07, 4), 'bao', c, M, vary=0.1)
    M = at(p, (-0.7 + rr(0.4), g + 0.8, -0.5 + rr(0.4)))
    for j in range(4): d = -0.3 + j * 0.2; q = math.sqrt(1 - d * d) * 1.045; k.add(X.ong([(cos(t) * r * q, d * r, sin(t) * r * q) for t in np.linspace(0.2, 2.9, 10)], r * 0.075, 4), 'bao', c, M, vary=0.1)


BO = {'khudat': ('cuu', 'cuu0', 'leucuu', 'que', 'quek', 'biendat', 'xehang', 'dangiao'), 'trangtri': ('raotrang', 'dagach', 'thungthu', 'chongchong', 'chongchongc', 'boncham', 'tuonglun', 'giachoi', 'banan', 'xichdu', 'leutrai')}
TEN = BO[os.environ.get('BO', 'khudat')]
H.main, H.A = H.main_, _A
H.GOC = {n: 6.0 * (i + 1) for i, n in enumerate(TEN)}
H.XOAY = {}
H.GOC_MAU = {'raotrang': -pi / 4, 'banan': -pi / 4, 'leutrai': 0.35, 'thungthu': 0.0, 'quek': 0.0, 'que': pi / 4 - 0.42}
H.LECH_MAU = {'quek': (0.62, 0.79, -0.04, 0.24)}  # chỗ đặt áo len so với tâm góc đan, khớp với `kim` trong src/datmoi.js
H.GIU = {'cuu', 'cuu0', 'quek', 'raotrang', 'dagach', 'thungthu', 'chongchongc', 'tuonglun', 'giachoi', 'banan', 'xichdu', 'leutrai'}
H.NHOM = tuple((n, globals()[n]) for n in TEN)
H.CHE = H.AO = {n: [n] for n in TEN}
H.XEM = {n: [n] for n in TEN}
H.RA = 'nuong-' + os.environ.get('BO', 'khudat')
if H.A[0] == 'xem': H.GOC = {n: 0.2 for n in TEN}
H.main()
