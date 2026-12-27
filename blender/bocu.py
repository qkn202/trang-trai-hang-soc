# Khối dùng chung khi dựng lại theo tranh bản cũ: ván mập, cột vát đầu, ngói gỗ phẳng, bánh xe, giỏ, bó rơm, đèn lồng, hoa lá.
import math
import numpy as np
from khoi import R, at, ball, beam, grid, lathe, nz

pi, sin, cos = math.pi, math.sin, math.cos
rr = lambda k=1.0: (R.random() - 0.5) * k
pick = lambda c: R.choice(c)
# bảng màu lấy từ tranh bản cũ
VAN = ['#b06c30', '#a5622b', '#ba7736', '#9b5a26']      # ván gỗ mật ong
CT = '#9c5a2a'; CT2 = '#824920'; SAM = '#67391c'         # cột, gỗ sẫm
NGOI_DO = ['#a63d26', '#983521', '#b2482c', '#9f3f28', '#b85233']
NGOI_CAM = ['#bf5a2a', '#b35126', '#ca6632', '#a84a24', '#c46a38', '#b85c30']
NGOI_XANH = ['#5a7083', '#516576', '#647b8e', '#4a5d6d', '#5f7688']
DA_K = ['#bfae80', '#b3a274', '#cabb8f', '#a8986d', '#bba97b']   # đá kem có rêu
DA_X = ['#a9a294', '#9c9587', '#b6ae9f', '#8f897d', '#aaa08f']   # đá xám
ROM = ['#e3ac3c', '#d89c2e', '#ecbb52', '#cf9128']
SATX = '#6b6c72'; DONG = '#b98a35'
LA = ['#4f8a2a', '#5f9c30', '#447a26', '#6faa38']


def truc(p, x, y):
    """Khung đặt khối: trục x và y cho trước, z tự suy."""
    x = np.asarray(x, float); x = x / np.linalg.norm(x); y = np.asarray(y, float); y = y - x * (x @ y); y /= np.linalg.norm(y); M = np.eye(4); M[:3, 0], M[:3, 1], M[:3, 2], M[:3, 3] = x, y, np.cross(x, y), p; return M


def van(k, a, b, w, t, c=None, up=(0, 1, 0), mat='go', bev=0.018, n=2, wob=0.012, T=None):
    """Tấm ván từ a tới b, rộng w, dày t theo hướng up."""
    a, b = np.asarray(a, float), np.asarray(b, float); M = truc((a + b) / 2, b - a, up); k.add(beam(np.linalg.norm(b - a), t, w, min(bev, t * 0.42), n, wob, 0.01), mat, c or pick(VAN), M if T is None else T @ M)


def tru(k, p, w, h, c=CT, T=None, vat=0.28, d=None, mat='go'):
    """Cột vuông vát cạnh, đầu cột vát chóp như cọc rào bản cũ."""
    d = d or w; e = min(w, d) * 0.16; V = []; o = R.random() * 9
    for y, q in ((0, 1), (h * 0.35, 1.0), (h * 0.7, 0.99), (h - w * vat, 1), (h, 0.62)):
        for x, z in ((-w / 2, -d / 2 + e), (-w / 2, d / 2 - e), (-w / 2 + e, d / 2), (w / 2 - e, d / 2), (w / 2, d / 2 - e), (w / 2, -d / 2 + e), (w / 2 - e, -d / 2), (-w / 2 + e, -d / 2)): V.append((x * q + nz((y * 2, o, x), 1) * w * 0.05, y, z * q))
    F = [[i * 8 + j, i * 8 + (j + 1) % 8, i * 8 + 8 + (j + 1) % 8, i * 8 + 8 + j] for i in range(4) for j in range(8)] + [[32 + j for j in range(8)], [7 - j for j in range(8)]]
    M = at(p); k.add((V, F, [(y, x, z) for x, y, z in V]), mat, c, M if T is None else T @ M)


def lop_van(k, O, U, V, lu, lv, nr, nc, cols=NGOI_DO, mat='ngoi', t=0.035, chong=1.35, T=None, lot=SAM, cat=None):
    """Lợp ngói gỗ phẳng lên mặt chữ nhật: O góc trên, U dọc nóc, V dọc dốc xuống. cat(u, v) trả True thì bỏ viên đó."""
    O, U, V = (np.asarray(q, float) for q in (O, U, V)); U, V = U / np.linalg.norm(U), V / np.linalg.norm(V); N = np.cross(V, U); N = N if N[1] > 0 else -N; ps, pv = lv / nr, lu / nc; K = np.eye(4) if T is None else T
    if lot: k.add(beam(lv, 0.03, lu, 0.004, 1), 'go', lot, K @ truc(O + U * lu / 2 + V * lv / 2 - N * 0.012, V, N))
    for i in range(nr):
        for j in range(nc + i % 2):
            a, b = max(0, (j - 0.5 * (i % 2)) * pv), min(lu, (j + 1 - 0.5 * (i % 2)) * pv); w = b - a
            if w < pv * 0.2 or (cat and cat((a + b) / 2, (i + 0.5) * ps)): continue
            L = ps * (chong if i else 1.05); cuoi = (i + 1) * ps + 0.02 + rr(ps * 0.16); m = O + U * (a + b) / 2 + V * (cuoi - L / 2) + N * (t * 0.75 + R.random() * 0.012); d = V - N * (-t * 0.9 / L); d = V + N * (t * 0.95 / L) + U * rr(0.05)
            k.add(beam(L, t, w * (0.965 + rr(0.03)), t * 0.36, 1, 0, 0.006), mat, pick(cols), K @ truc(m, d, N + U * rr(0.05)), grain=-1, vary=0.09)


def vanh(P, n=28):
    """Vòng tròn kín quanh trục y, tiết diện là đa giác P (bán kính, cao); không bịt hai đầu."""
    m = len(P); V = [(r * cos(j / n * 2 * pi), y, r * sin(j / n * 2 * pi)) for r, y in P for j in range(n)]; F = [[i * n + j, i * n + (j + 1) % n, (i + 1) % m * n + (j + 1) % n, (i + 1) % m * n + j] for i in range(m) for j in range(n)]
    s = sum(np.dot(V[f[0]], np.cross(V[f[1]], V[f[2]]) + np.cross(V[f[2]], V[f[3]])) for f in F); return V, F if s > 0 else [f[::-1] for f in F]


def dai(k, r, y, w=0.035, c=SATX, T=None, day=0.014, n=32, mat='sat'): k.add(vanh([(r, y - w / 2), (r + day, y - w / 2 + 0.006), (r + day, y + w / 2 - 0.006), (r, y + w / 2)], n), mat, c, T)


def ong(P, r, n=8, jit=0.0, f=3.0):
    P = [np.asarray(p, float) for p in P]; r = r if hasattr(r, '__len__') else [r] * len(P); V, L, s, o = [], [], 0.0, R.random() * 40; u = None
    for i, p in enumerate(P):
        t = P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]; t /= np.linalg.norm(t); u = np.cross(t, (0.13, 0.21, 0.97)) if u is None else u - t * (u @ t); u /= np.linalg.norm(u); w = np.cross(t, u); s += np.linalg.norm(p - P[i - 1]) if i else 0
        for j in range(n): a = j / n * 2 * pi; q = r[i] * (1 + jit * nz((cos(a) * 1.4, sin(a) * 1.4, s * f), 1.0, o)); V.append(p + u * cos(a) * q + w * sin(a) * q); L.append((s, cos(a) * r[i], sin(a) * r[i]))
    F = [[i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j] for i in range(len(P) - 1) for j in range(n)] + [list(range(n))[::-1], [(len(P) - 1) * n + j for j in range(n)]]
    v = sum(np.dot(V[q[0]], np.cross(V[q[i]], V[q[i + 1]])) for q in F for i in range(1, len(q) - 1)); return V, F if v > 0 else [q[::-1] for q in F], L


def banh_xe(k, T, Rb=0.4, nan=10, day=0.05, c=CT):
    """Bánh xe gỗ đai sắt; trục quay là trục y của T."""
    k.add(vanh([(Rb * 0.8, -day), (Rb * 0.95, -day), (Rb * 0.95, day), (Rb * 0.8, day)], 40), 'go', c, T, grain=0); k.add(vanh([(Rb * 0.945, -day * 1.1), (Rb, -day * 1.1), (Rb, day * 1.1), (Rb * 0.945, day * 1.1)], 40), 'sat', '#5a585c', T)
    for i in range(nan): a = (i + 0.5) / nan * 2 * pi; k.add(ong([(cos(a) * Rb * 0.12, 0, sin(a) * Rb * 0.12), (cos(a) * Rb * 0.84, 0, sin(a) * Rb * 0.84)], [Rb * 0.062, Rb * 0.052], 6), 'go', pick(VAN), T)
    k.add(lathe([(Rb * 0.2, -day * 1.2), (Rb * 0.21, 0), (Rb * 0.2, day * 1.25), (Rb * 0.13, day * 1.5)], 20), 'go', c, T); k.add(lathe([(Rb * 0.1, day * 1.4), (Rb * 0.1, day * 1.8), (Rb * 0.06, day * 2.0)], 16), 'sat', '#7a7a80', T)


def tao(k, p, r=0.07, c=None, T=None):
    k.add(lathe([(r * a, r * b) for a, b in ((0.1, -0.86), (0.55, -0.92), (0.95, -0.3), (1.0, 0.2), (0.78, 0.72), (0.4, 0.86), (0.1, 0.68))], 18), 'men', c or pick(['#c22a1e', '#b3241c', '#d0382a']), (np.eye(4) if T is None else T) @ at(p, (rr(0.5), rr(3), rr(0.5)))); k.add(ong([(0, r * 0.65, 0), (r * 0.15, r * 1.2, 0)], r * 0.09, 5), 'go', SAM, (np.eye(4) if T is None else T) @ at(p))


def bi(k, p, r, c='#e8791f', ry=0.0, mui=10, T=None, cuong=1.0, mat='men'):
    """Quả bí múi sâu, cuống cong."""
    M = (np.eye(4) if T is None else T) @ at(p, (rr(0.08), ry, rr(0.08)))
    k.add(lathe([(r * a, r * b) for a, b in ((0.1, 0.06), (0.6, 0.0), (0.92, 0.26), (1.0, 0.68), (0.93, 1.1), (0.64, 1.4), (0.3, 1.46), (0.12, 1.36))], mui * 5, lambda a, i: r * 0.11 * (abs(sin(a * mui / 2)) ** 0.6 - 0.72) * (0.35 if i in (0, 7) else 1)), mat, c, M)
    k.add(ong([(0, r * 1.3, 0), (0.02 * r, r * 1.58, 0), (0.16 * r, r * 1.84, 0.02 * r), (0.38 * r, r * (1.84 + 0.12 * cuong), 0.04 * r)], [r * 0.2, r * 0.11, r * 0.1, r * 0.12], 8, 0.15), 'go' if mat == 'men' else mat, '#8a6a34' if mat == 'men' else c, M)


def gio(k, p, r=0.2, h=0.2, T=None, quai=True, c='#c08a45', trong=None):
    """Giỏ đan: từng vòng nan so le, miệng bện thừng."""
    M = (np.eye(4) if T is None else T) @ at(p); n, hg = 18, 5; P = []
    for i in range(hg * 2 + 1): t = i / (hg * 2); P.append((r * (0.78 + 0.24 * t), h * t))
    k.add(lathe(P + [(r * 0.86, h), (r * 0.8, h * 0.72)], n, lambda a, i: r * 0.045 * (1 if (int(a / 2 / pi * n + 0.1) + i // 2) % 2 else -1) if i <= hg * 2 else 0), 'rom', c, M)
    k.add(vanh([(r * 0.98, h - 0.02), (r * 1.1, h - 0.012), (r * 1.1, h + 0.025), (r * 0.98, h + 0.03), (r * 0.9, h + 0.005)], n), 'rom', '#b47c3a', M)
    if quai: [k.add(ong([(s * r * 1.02, h + 0.0, cos(a) * r * 0.34) if False else (s * r * (1.02 + 0.08 * sin(a)), h + sin(a) * r * 0.55, cos(a) * r * 0.36) for a in np.linspace(0, pi, 8)], r * 0.07, 6), 'rom', '#b47c3a', M) for s in (-1, 1)]
    if trong == 'tao':
        for i in range(9): a = i * 2.4; q = r * 0.2 * math.sqrt(i); tao(k, (cos(a) * q, h * 0.96 + (0.055 if i < 4 else 0.01), sin(a) * q), r * 0.32, None, M)


def ria_rom(k, p, d, L, r=0.014, c=None, T=None):
    """Một cọng rơm nhọn mọc từ p theo hướng d."""
    p, d = np.asarray(p, float), np.asarray(d, float); d = d / np.linalg.norm(d); k.add(ong([p - d * 0.02, p + d * L * 0.55, p + d * L], [r, r * 0.8, r * 0.12], 3), 'rom', c or pick(ROM), T, vary=0.06)


def bo_rom(k, T, a, b, c, day=2):
    """Bó rơm vuông a x b x c (x, y, z), rìa tua tủa, buộc thừng."""
    k.add(ball((a * 0.56, b * 0.56, c * 0.56), 3, 0.42, 0.05, 3), 'rom', '#dda538', T, vary=0.03)
    for _ in range(int(130 * (a * b + b * c + a * c) / 0.36)):
        ax = R.choice([0, 1, 2]); s = R.choice([-1, 1]); q = [rr(1), rr(1), rr(1)]; q[ax] = s * 0.5; o = [0.0, 0.0, 0.0]; o[ax] = s * 0.55; o[0 if ax else 1] = (1 if q[0 if ax else 1] > 0 else -1) * 0.8; o[2 if ax != 2 else 1] += rr(1.0)
        if max(abs(q[i]) for i in range(3) if i != ax) < 0.3 and R.random() < 0.6: continue
        ria_rom(k, (q[0] * a * 0.94, q[1] * b * 0.94, q[2] * c * 0.94), o, 0.045 + R.random() * 0.035, 0.02, None, T)
    for i in range(day): x = (i + 0.5) / day * a - a / 2 + 0.0; k.add(ong([(x, sin(t) * b * 0.53 * min(1.0, 1 / max(abs(sin(t)), abs(cos(t)))) if True else 0, cos(t) * c * 0.53 * min(1.0, 1 / max(abs(sin(t)), abs(cos(t))))) for t in np.linspace(0, 2 * pi, 21)], 0.013, 5), 'rom', '#a8742e', T, vary=0.03)


def den_long(k, T, s=1.0, khung='#c99438', kinh='#ffbe3c', canh=4):
    """Đèn lồng đồng bốn mặt kính, trên to dưới nhỏ, mái chóp; T là tâm đèn."""
    q = T @ at((0, 0, 0), (0, pi / canh, 0), s); f = lambda P, n=canh: lathe(P, n)
    k.add(f([(0.085, -0.12), (0.135, 0.1), (0.02, 0.1)]), 'den', kinh, q, vary=0); k.add(f([(0.075, -0.17), (0.115, -0.16), (0.115, -0.125), (0.09, -0.115)]), 'vang', khung, q); k.add(f([(0.165, 0.09), (0.17, 0.115), (0.1, 0.165), (0.055, 0.175), (0.05, 0.205), (0.0, 0.225)]), 'vang', khung, q)
    for j in range(canh): a = j / canh * 2 * pi; van(k, (cos(a) * 0.09, -0.125, sin(a) * 0.09), (cos(a) * 0.142, 0.105, sin(a) * 0.142), 0.024, 0.024, khung, (cos(a), 0, sin(a)), 'vang', 0.003, 1, 0, q)
    k.add(ong([(cos(a) * 0.04, 0.255 + sin(a) * 0.04, 0) for a in np.linspace(0, 2 * pi, 12)], 0.011, 6), 'vang', khung, q)


def vien(k, a, b, c, d, t, col, mat='ngoi', vary=0.09, gd=(0, 1, 0)):
    """Một viên ngói bốn góc bất kỳ: a b là mép trên, c d mép dưới (cùng chiều), dày t, mép vát."""
    a, b, c, d = (np.asarray(q, float) for q in (a, b, c, d)); n = np.cross(b - a, d - a); n = n / np.linalg.norm(n); n = n if n @ np.asarray(gd, float) > 0 else -n; g = (a + b + c + d) / 4; e = t * 0.4; m = lambda q: g + (q - g) * (1 - e / max(1e-3, np.linalg.norm(q - g)) * 1.4)
    mid = (c + d) / 2 + ((c + d) - (a + b)) * 0.018; L = [a, b, c, mid, d]; V = [q for q in L] + [q + n * (t - e) for q in L] + [m(q) + n * t for q in L]; F = [[i, (i + 1) % 5, (i + 1) % 5 + 5, i + 5] for i in range(5)] + [[i + 5, (i + 1) % 5 + 5, (i + 1) % 5 + 10, i + 10] for i in range(5)] + [[10, 11, 12, 13, 14]]
    s = np.cross(V[11] - V[10], V[12] - V[10]) @ n; x = (b - a) / max(1e-6, np.linalg.norm(b - a)); y = np.cross(n, x); y = y if y @ (d - a) > 0 else -y; k.add((V, F if s > 0 else [f[::-1] for f in F], [((q - a) @ x, (q - a) @ y, (q - a) @ n) for q in V]), mat, col, vary=vary)


def lop_mat(k, f, nr, pv, cols=NGOI_CAM, t=0.05, mat='ngoi', chong=0.3, lot=SAM, gd=(0, 1, 0), nghich=0.16, vong_=False):
    """Lợp ngói lên mặt f(u, s): u chạy ngang 0..1, s chạy từ nóc xuống mép 0..1. pv là bề rộng một viên."""
    f_ = lambda u, s: np.asarray(f(u, s), float); gd = np.asarray(gd, float)
    if lot: G = grid(lambda u, v: f_(u, v) - gd / np.linalg.norm(gd) * 0.015, 8, 5); V, F = G; q = F[len(F) // 2]; s = np.cross(np.subtract(V[q[1]], V[q[0]]), np.subtract(V[q[2]], V[q[0]])) @ gd; k.add((V, F if s > 0 else [x[::-1] for x in F]), 'go', lot, vary=0)
    for i in range(nr):
        s0, s1 = max(0, (i - chong) / nr), (i + 1) / nr; rong = np.linalg.norm(np.diff([f_(u, s1) for u in np.linspace(0, 1, 9)], axis=0), axis=1).sum(); n = max(1, round(rong / pv)); le = 0.5 * (i % 2)
        for j in range(n + (1 if le and not vong_ else 0)):
            u0, u1 = (j - le) / n, (j + 1 - le) / n
            if not vong_: u0, u1 = max(0, u0), min(1, u1)
            if (u1 - u0) * n < 0.22: continue
            g = (u1 - u0) * 0.02; u0, u1 = u0 + g, u1 - g; s2 = s1 + rr(nghich / nr) + 0.012; a, b, c, d = f_(u0, s0), f_(u1, s0), f_(u1, min(s2, 1.04)), f_(u0, min(s2 + rr(0.04) / nr, 1.04)); m = np.cross(b - a, d - a); m /= np.linalg.norm(m); m = m if m @ gd > 0 else -m; vien(k, a + m * 0.004, b + m * 0.004, c + m * t * (0.75 + R.random() * 0.3), d + m * t * (0.75 + R.random() * 0.3), t, pick(cols), mat, gd=gd)


def canh(k, T, dai_, rong, c, mat='la', gap=0.25, vary=0.08):
    """Một chiếc lá hay cánh hoa hình thoi gập sống giữa, mặt trên quay theo trục y của T, mọc dọc trục x."""
    V = [(0, 0, 0), (dai_ * 0.45, 0.0, rong / 2), (dai_, 0.0, 0), (dai_ * 0.45, 0.0, -rong / 2), (dai_ * 0.5, -gap * rong, 0)]; k.add((V, [[0, 1, 4], [1, 2, 4], [2, 3, 4], [3, 0, 4]]), mat, c, T, vary=vary)


def hoa(k, p, c, r=0.05, n=5, tam='#e8a21c', huong=(0.1, 0.8, 0.5), T=None):
    """Bông hoa cánh tròn, ngửa theo hướng cho trước."""
    y = np.asarray(huong, float); M = truc(p, np.cross(y, (0.3, 0.2, 0.9)), y); M = M if T is None else T @ M; a0 = rr(2)
    for i in range(n):
        a = a0 + i / n * 2 * pi; w = r * (0.52 if n < 6 else 0.36); k.add(([(r * 0.1, 0, 0), (r * 0.5, r * 0.1, w), (r * 0.88, r * 0.16, w * 0.75), (r * 1.02, r * 0.12, 0), (r * 0.88, r * 0.16, -w * 0.75), (r * 0.5, r * 0.1, -w), (r * 0.55, r * 0.04, 0)], [[6, 0, 1], [6, 1, 2], [6, 2, 3], [6, 3, 4], [6, 4, 5], [6, 5, 0]]), 'bao', c, M @ at((0, 0, 0), (0, -a, 0)), vary=0.03)
    k.add(lathe([(r * 0.3, 0.0), (r * 0.28, r * 0.16), (r * 0.12, r * 0.24)], 7), 'bao', tam, M)


def khom(k, p, n=5, r=0.09, c=None, T=None, cao=0.7):
    """Khóm lá nhỏ sát đất."""
    for i in range(n): a = i / n * 2 * pi + rr(0.5); canh(k, (np.eye(4) if T is None else T) @ at((p[0] + cos(a) * r * 0.1, p[1], p[2] + sin(a) * r * 0.1), (0, -a, cao + rr(0.4))), r * (0.9 + rr(0.4)), r * 0.42, c or pick(LA))


def cum_hoa(k, p, c, n=3, r=0.045, h=0.1, T=None, canh_=6):
    khom(k, p, 6, r * 2.1, None, T); [hoa(k, (p[0] + cos(a) * r * 1.2, p[1] + h * (0.8 + R.random() * 0.5), p[2] + sin(a) * r * 1.2), c, r, canh_, T=T) for a in (i / n * 2 * pi + 0.6 for i in range(n))]


def la_xuan(k, T, r, c, mat='la'):
    """Lá thường xuân năm thùy, gập sống giữa; mọc dọc trục x."""
    N = [(0.0, 0.0), (-0.1, 0.36), (0.3, 0.5), (0.52, 0.3), (1.0, 0.0), (0.52, -0.3), (0.3, -0.5), (-0.1, -0.36)]; V = [(x * r, -0.12 * r * abs(z) * 2, z * r) for x, z in N] + [(0.36 * r, 0.05 * r, 0)]; k.add((V, [[i, (i + 1) % 8, 8] for i in range(8)]), mat, c, T, vary=0.1)


def day_leo(k, P, n, c=None, r=0.07, hoa_=None, T=None, ra=(0, 0, 1), xoe=0.05, tile=0.2):
    """Dây leo bám theo đường P: lá mọc hai bên, thỉnh thoảng có hoa. ra: hướng lá ngửa ra."""
    P = [np.asarray(q, float) for q in P]; k.add(ong(P, 0.012, 5), 'go', '#5d5a24', T); ra = np.asarray(ra, float)
    n = round(n * 1.5)
    for i in range(n):
        t = (i + R.random()) / n * (len(P) - 1); j = min(int(t), len(P) - 2); q = P[j] + (P[j + 1] - P[j]) * (t - j) + np.array([rr(xoe), rr(xoe), rr(xoe)]) * 2 + ra * 0.02; M = truc(q, (rr(2), rr(2) - 0.5, rr(2)), ra + np.array([rr(0.9), 0.4 + rr(0.6), rr(0.9)])); la_xuan(k, M if T is None else T @ M, r * (1.15 + rr(0.5)), c or pick(LA))
        if hoa_ and R.random() < tile: hoa(k, q + ra * 0.035, pick(hoa_), r * 0.62, 5, '#f0c84a', ra + np.array([0, 0.5, 0]), T)


def hong(k, p, c, r=0.06, huong=(0, 0.6, 0.8), T=None):
    """Bông hồng: các lớp cánh cuộn."""
    y = np.asarray(huong, float); M = truc(p, np.cross(y, (0.3, 0.2, 0.9)), y); M = M if T is None else T @ M
    for q, h, m in ((1.0, 0.0, 6), (0.7, 0.28, 5), (0.4, 0.5, 4)): k.add(lathe([(r * q * 0.45, r * h - r * 0.2), (r * q, r * (h + 0.1)), (r * q * 0.92, r * (h + 0.38)), (r * q * 0.55, r * (h + 0.22))], 10, lambda a, i, m=m, q=q: r * q * 0.1 * sin(a * m + q * 9)), 'bao', c, M, vary=0.07)


def da_xay(k, T, w, h, hang, cot, cols=DA_K, day=0.14, bo=None, vien=0.035):
    """Mảng tường đá xếp hàng, mỗi viên mập bo góc. bo(x, y) True thì chừa trống."""
    y = 0.0
    for i in range(hang):
        hh = h / hang * (1 + rr(0.12)) if i < hang - 1 else h - y; x = -w / 2 + (0 if i % 2 else -w / cot * 0.5)
        while x < w / 2 - 0.02:
            ww = w / cot * (0.8 + R.random() * 0.45); a, b = max(-w / 2, x), min(w / 2, x + ww); x += ww
            if b - a < 0.06 or (bo and bo((a + b) / 2, y + hh / 2)): continue
            k.add(ball(((b - a) * 0.53, hh * 0.53, day * 0.6), 2, 0.5, 0.06), 'da', pick(cols), T @ at(((a + b) / 2, y + hh / 2, rr(0.02)), (rr(0.05), rr(0.05), rr(0.04))), vary=0.07)
        y += hh


def da_vong(k, r, y0, hang, n, cao, day=0.17, cols=DA_K, bo=None, T=None, thu=0.0):
    """Tường đá quây tròn, viên mập bo góc."""
    for q in range(hang):
        for i in range(n):
            a = (i + 0.5 * (q % 2)) / n * 2 * pi; y = y0 + (q + 0.5) * cao; rq = r - thu * q
            if bo and bo(a, y): continue
            w = 2 * pi * rq / n * (1 + rr(0.14)); M = truc((cos(a) * rq, y, sin(a) * rq), (-sin(a), 0, cos(a)), (0, 1, 0)); k.add(ball((w * 0.53, cao * 0.54, day * 0.58), 2, 0.5, 0.06), 'da', pick(cols), M if T is None else T @ M, vary=0.07)


def uon(k, P, w, t, c, up=(0, 0, 1), mat='go', bev=0.02, T=None, wob=0.006):
    """Thanh gỗ uốn liền một dải theo đường P nằm trong mặt phẳng vuông góc với up: rộng w trong mặt phẳng, dày t theo up."""
    P = [np.asarray(p, float) for p in P]; up = np.asarray(up, float); h, d, e = w / 2, t / 2, min(bev, w * 0.4, t * 0.4); vg = [(-h, -d + e), (-h, d - e), (-h + e, d), (h - e, d), (h, d - e), (h, -d + e), (h - e, -d), (-h + e, -d)]; V, L, s, o = [], [], 0.0, R.random() * 40; m = len(vg)
    for i, p in enumerate(P):
        g = P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]; g /= np.linalg.norm(g); n = np.cross(up, g); s += np.linalg.norm(p - P[i - 1]) if i else 0; q = 0.86 if i in (0, len(P) - 1) else 1
        for a, b in vg: V.append(p + n * (a * q + nz((s * 1.3, o, a), 1) * wob) + up * (b * q + nz((s * 1.3, b, o), 1) * wob)); L.append((s, a, b))
    F = [[i * m + j, i * m + (j + 1) % m, (i + 1) * m + (j + 1) % m, (i + 1) * m + j] for i in range(len(P) - 1) for j in range(m)] + [list(range(m))[::-1], [(len(P) - 1) * m + j for j in range(m)]]
    v = sum(np.dot(V[q[0]], np.cross(V[q[i]], V[q[i + 1]])) for q in F for i in range(1, len(q) - 1)); k.add((V, F if v > 0 else [q[::-1] for q in F], L), mat, c, T)


def hong_canh(k, p, cs, r=0.08, huong=(0.3, 0.4, 0.85), T=None, nu=False):
    """Bông hồng: ba lớp cánh xếp mái ngói quanh lòng xoắn (cs: ba màu từ ngoài vào). nu: nụ còn khép."""
    y = np.asarray(huong, float); M = truc(p, np.cross(y, (0.3, 0.2, 0.9)), y); M = M if T is None else T @ M; a1 = rr(3)
    if nu: k.add(lathe([(r * 0.2, -r * 0.5), (r * 0.62, -r * 0.2), (r * 0.72, r * 0.2), (r * 0.5, r * 0.65), (r * 0.26, r * 0.95), (0.0, r * 0.98)], 12, lambda a, i: r * 0.06 * sin(a * 2 + i * 1.3)), 'hoa', cs[0], M, vary=0.02)
    for tang, (m, q0, q1, h0, h1) in enumerate(((3, 0.4, 0.86, 0.62, -0.1),) if nu else ((5, 0.42, 1.0, 0.3, 0.04), (4, 0.3, 0.74, 0.5, 0.26), (3, 0.14, 0.48, 0.64, 0.46))):
        for i in range(m):
            a0 = a1 + tang * 0.7 + i / m * 2 * pi; sp = 2 * pi / m * 1.32
            def f(u, v): g = a0 + (u - 0.5) * sp; b = r * (q0 + (q1 - q0) * v * (1 - 0.13 * (2 * u - 1) ** 4)) * (1 + 0.1 * (u - 0.5)); return (cos(g) * b, r * (h0 + (h1 - h0) * v + 0.1 * (u - 0.5) + 0.12 * max(0.0, v - 0.6)), sin(g) * b)
            k.add(huong_mat(grid(f, 5, 3), (cos(a0) * 0.4, 1, sin(a0) * 0.4)), 'hoa', cs[tang], M, vary=0.05)
    if not nu:
        k.add(lathe([(r * 0.3, -r * 0.3), (r * 0.5, 0.0), (r * 0.42, r * 0.3), (r * 0.2, r * 0.68), (0.0, r * 0.68)], 10), 'hoa', cs[2], M, vary=0.02)
        k.add(ong([(cos(g) * r * (0.03 + g * 0.026), r * (0.74 - g * 0.018), sin(g) * r * (0.03 + g * 0.026)) for g in np.linspace(0.3, 8.6, 18)], r * 0.06, 4), 'hoa', cs[0], M, vary=0.02)


def muot(P, n=6):
    """Làm mượt một đường gấp khúc (Catmull Rom)."""
    P = [np.asarray(p, float) for p in P]; Q = [2 * P[0] - P[1]] + P + [2 * P[-1] - P[-2]]; return [tuple(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3)) for a, b, c, d in zip(Q, Q[1:], Q[2:], Q[3:]) for t in np.arange(n) / n] + [tuple(P[-1])]


def huong_mat(M, d):
    """Lật mặt lưới cho pháp tuyến trung bình quay về phía d."""
    V, F = M[0], M[1]; s = sum(np.dot(np.cross(np.subtract(V[f[1]], V[f[0]]), np.subtract(V[f[2]], V[f[0]])), d) for f in F); return (V, F if s > 0 else [f[::-1] for f in F]) + tuple(M[2:])


def la_bau(k, T, L, w, c, mat='bao'):
    """Lá hồng bầu dục đầu nhọn, gân giữa lõm, mép hơi cong xuống."""
    B = ((0.22, 0.38), (0.5, 0.5), (0.78, 0.29)); V = [(0, 0, 0)] + [(x * L, -0.05 * w, h * w) for x, h in B] + [(L, -0.06 * L, 0)] + [(x * L, -0.05 * w, -h * w) for x, h in B[::-1]] + [(x * L, -0.13 * w * (1 if x < 0.7 else 0.7), 0) for x, _ in B]
    k.add((V, [[0, 1, 8], [1, 2, 9, 8], [2, 3, 10, 9], [3, 4, 10], [4, 5, 10], [5, 6, 9, 10], [6, 7, 8, 9], [7, 0, 8]]), mat, c, T, vary=0.08)


def cum_la(k, p, n, L, cs, huong=(0.3, 0.4, 0.85), r0=0.04, xoe=0.35, mat='bao'):
    """Mấy chiếc lá hồng xòe quanh một điểm."""
    y = np.asarray(huong, float); y /= np.linalg.norm(y); e1 = np.cross(y, (0.0, 1.0, 0.1)); e1 /= np.linalg.norm(e1); e2 = np.cross(y, e1); a0 = rr(3)
    for i in range(n): a = a0 + i / n * 2 * pi + rr(0.35); d = e1 * cos(a) + e2 * sin(a); la_bau(k, truc(np.asarray(p, float) - y * 0.025 + d * r0, d + y * rr(0.25), y + d * xoe * 0.5), L * (0.9 + rr(0.25)), L * 0.62, pick(cs), mat)
