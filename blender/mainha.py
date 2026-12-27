# Ba kiểu mái khác cho Hang Sóc, lợp trên đúng khung mái gốc của hangsoc.py: rơm, ngói vảy cá, cỏ nở hoa. Mỗi kiểu là một bộ riêng (BO=rom|vay|co), game chỉ tải kiểu đang dùng.
#   xem thử:  BO=rom blender -b --factory-startup -P blender/mainha.py -- xem anh.png nha [khoảng cách]
#   xuất:     bash blender/nuong.sh mairom maivay maico
import math
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hangsoc as H  # noqa: E402
_A, H.main_, H.main = H.A, H.main, lambda: None
from hangsoc import huong, pick, rr  # noqa: E402
from khoi import Nhom, R, ball, grid, hexa, nz  # noqa: E402
import bocu as X  # noqa: E402

pi, sin, cos = math.pi, math.sin, math.cos
BO = os.environ.get('BO', 'rom').replace('mai', '')
ROM = ['#d9b05a', '#d2a850', '#deb863', '#cda14a', '#d6ad57']; ROM_DAM = ['#b98838', '#a97a30']
VAY = ['#4f8293', '#457586', '#5b90a1', '#3e6a7c', '#679cab', '#528a94']
CO = ['#5f8f2b', '#6d9c33', '#547f26', '#7aa83c']; HOA = ['#f7f1e2', '#f7f1e2', '#f2c23e', '#e4574a', '#e78fb0', '#8f7fd8']


def khung(f, gd):
    """Điểm trên mặt mái, dời ra khỏi mặt một khoảng h."""
    gd = np.asarray(gd, float) / np.linalg.norm(gd); f_ = lambda u, s: np.asarray(f(u, s), float)
    def ra(u, s, h=0.0): a, b = f_(u + 0.01, s) - f_(u - 0.01, s), f_(u, s + 0.01) - f_(u, s - 0.01); m = np.cross(a, b); m /= np.linalg.norm(m); return f_(u, s) + (m if m @ gd > 0 else -m) * h
    return ra


def co_do(ra): return np.linalg.norm(ra(1, 0.9) - ra(0, 0.9)), np.linalg.norm(ra(0.5, 1) - ra(0.5, 0))


def tam(k, ra, u0, u1, s0, s1, cao, mat, c, nu, ns, gd, vary=0.06, mep=0.0):
    """Mảng dày trên mặt mái: cao(a, b) là bề dày ở phần a ngang, b dọc của mảng; mép dưới và hai bên khép xuống mặt mái."""
    P, L = {}, []; rong, dai = co_do(ra); lech = [rr(mep) for _ in range(nu + 1)]
    for j in range(ns + 2):
        for i in range(nu + 1):
            a, b = i / nu, min(1, j / ns); u, s = u0 + (u1 - u0) * a, s0 + (s1 - s0) * b + (lech[i] / dai if b == 1 else 0); h = cao(a, b) if j <= ns else 0.004; P[i, j] = ra(u, s - (0.03 / dai if j > ns else 0), h); L.append((s * dai, u * rong, h))
    V = [P[i, j] for j in range(ns + 2) for i in range(nu + 1)]; F = [[j * (nu + 1) + i, j * (nu + 1) + i + 1, (j + 1) * (nu + 1) + i + 1, (j + 1) * (nu + 1) + i] for j in range(ns + 1) for i in range(nu)]
    for i, d in ((0, 1), (nu, -1)):
        n = len(V); V += [ra(u0 + (u1 - u0) * i / nu, s0 + (s1 - s0) * min(1, j / ns), 0.004) for j in range(ns + 1)]; L += [(0, 0, 0)] * (ns + 1); F += [([j * (nu + 1) + i, (j + 1) * (nu + 1) + i, n + j + 1, n + j])[::d] for j in range(ns)]
    q = F[len(F) // 3]; m = np.cross(V[q[1]] - V[q[0]], V[q[2]] - V[q[0]]); k.add((V, F if m @ np.asarray(gd, float) > 0 else [x[::-1] for x in F], L), mat, c, vary=vary)


def lop_rom(k, f, nr, pv, cols=None, t=0.05, mat='', chong=0.3, lot='#6b4a1e', gd=(0, 1, 0), nghich=0.16, vong_=False):
    """Rơm bó thành từng lớp dày, mép dưới xén không đều."""
    ra = khung(f, gd); rong, dai = co_do(ra); n = max(2, round(dai / 0.5)); bo = max(1, round(rong / 0.6)); tam(k, ra, 0, 1, 0, 1, lambda a, b: 0.045, 'rom', ROM_DAM[0], max(3, round(rong / 0.26)), max(3, round(dai / 0.17)), gd, 0.02)  # tấm lót liền: khe giữa các bó rơm không nhìn xuyên xuống dưới. Chia ô nhỏ để loc_mat dò ra những khe hẹp; ô to thì tia dò lọt mất khe và cả tấm bị xoá
    for i in range(n):
        for j in range(bo + i % 2):
            u0, u1 = max(0, (j - 0.5 * (i % 2)) / bo), min(1, (j + 1 - 0.5 * (i % 2)) / bo)
            if (u1 - u0) * bo < 0.3: continue
            s0, s1 = max(0.0, i / n - 0.1), min(1.05, (i + 1) / n + 0.05 + rr(0.02)); g = 0.002 / rong; o = R.random() * 9; day = 0.12 + R.random() * 0.03
            tam(k, ra, u0 + g, u1 - g, s0, s1, lambda a, b, o=o, day=day: 0.03 + day * (0.3 + 0.7 * b) * (0.78 + 0.22 * sin(pi * min(1, max(0, a * 0.94 + 0.03))) ** 0.5) + 0.035 * nz((a * 7, b * 0.8, o)), 'rom', pick(ROM), 8, 2, gd, 0.04, 0.085)
            for _ in range(7):  # cọng rơm thò ra ở mép
                a = u0 + (u1 - u0) * (0.15 + 0.7 * R.random()); w = 0.02 / rong; e = 0.13 / dai * (0.5 + R.random()); h = 0.05 + 0.07 * R.random(); k.add(huong(([ra(a - w, s1 - 0.04, h), ra(a + w, s1 - 0.04, h), ra(a + rr(w * 2), s1 + e, h * 0.5)], [[0, 1, 2]]), gd), 'rom', pick(ROM_DAM + ROM), vary=0.05)
    for s in ((0.34,) if n > 2 else ()):  # nẹp hèo giữ rơm
        P = [ra(u, s, 0.13) for u in np.linspace(0.02, 0.98, 6)]; k.add(X.ong(P, 0.016, 5), 'go', '#8a6030')


def song_rom(k, a, b, col=None, r=0.1):
    a, b = np.array(a, float), np.array(b, float); L = np.linalg.norm(b - a); n = max(2, round(L / 0.42)); d = (b - a) / L
    for i in range(n): p = a + (b - a) * (i + 0.5) / n; k.add(ball((L / n * 0.6, 0.1, 0.17), 2, 0.7, 0.05), 'rom', pick(ROM), X.truc(p + np.array([0, 0.07, 0]), d, (0, 1, 0)))
    for i in range(1, n): p = a + (b - a) * i / n; k.add(ball((0.03, 0.12, 0.185), 1, 0.8), 'go', '#8a6030', X.truc(p + np.array([0, 0.065, 0]), d, (0, 1, 0)))


def lop_vay(k, f, nr, pv, cols=None, t=0.05, mat='', chong=0.3, lot='#2c3f47', gd=(0, 1, 0), nghich=0.16, vong_=False):
    """Ngói vảy cá: từng viên bo tròn đầu, xếp so le."""
    ra = khung(f, gd); rong, dai = co_do(ra); nr = max(3, round(dai / 0.235)); n = max(2, round(rong / 0.27))
    for i in range(nr):
        for j in range(n + i % 2):
            m = (j + 0.5 - 0.5 * (i % 2)) / n; w = 0.485 / n; u0, u1 = max(0, m - w), min(1, m + w)
            if u1 - u0 < 0.25 / n: continue
            s0, s1 = max(0, (i - 0.45) / nr), (i + 1) / nr + 0.02 + rr(0.006); cung, h0, h1 = 0.135 / dai, 0.012, 0.05 + R.random() * 0.014
            C = [(u0, s0, h0), (u1, s0, h0), (u1, s1 - cung, h1)] + [(m + (u1 - m if x > 0 else m - u0) * x, s1 - cung + cung * math.sqrt(max(0, 1 - x * x)), h1) for x in (0.75, 0.35, -0.35, -0.75)] + [(u0, s1 - cung, h1)]
            V = [ra(*c) for c in C]; q = len(V); V += [ra(u, s, h - 0.035) for u, s, h in C]; F = [list(range(q))]; nn = np.cross(V[1] - V[0], V[3] - V[0]); lat = nn @ np.asarray(gd, float) < 0
            F += [[a, a + q, (a + 1) % q + q, (a + 1) % q] for a in range(1, q)]; k.add((V, [x[::-1] for x in F] if lat else F, [(s * dai, u * rong, h) for u, s, h in C + C]), 'ngoi', pick(VAY), vary=0.08)


def song_vay(k, a, b, col=None, r=0.1): return SONG(k, a, b, VAY, r)


def lop_co(k, f, nr, pv, cols=None, t=0.05, mat='', chong=0.3, lot='#4a3219', gd=(0, 1, 0), nghich=0.16, vong_=False):
    """Thảm cỏ liền một tấm trên mái (không ghép mảnh nên không hở ô đen), gò cỏ nhấp nhô, mép rủ xuống thành hai lớp tua, lác đác hoa dại."""
    ra = khung(f, gd); rong, dai = co_do(ra); g = np.asarray(gd, float) / np.linalg.norm(gd); len_ = g + np.array([0, 0.9, 0]); len_ /= np.linalg.norm(len_)
    cao = lambda u, s: 0.11 + 0.08 * nz((u * rong * 2.4, s * dai * 2.4, 3.0)) + 0.04 * nz((u * rong * 6, s * dai * 6, 1.0))
    tam(k, ra, 0, 1, 0, 1.02, lambda a, b: max(0.05, cao(a, b)), 'la', CO[1], max(4, round(rong / 0.14)), max(3, round(dai / 0.14)), gd, 0.02)
    doc = ra(0.5, 0.9) - ra(0.5, 0.1); doc /= np.linalg.norm(doc)
    for _ in range(round(rong * dai * 5)):  # gò cỏ: khối dẹt khác sắc nằm chìm trong thảm
        u, s = R.random(), 0.06 + 0.86 * R.random(); p = ra(u, s, cao(u, s) * 0.62); k.add(ball((0.15 + R.random() * 0.1, 0.075, 0.13 + R.random() * 0.08), 2, 0.9, 0.16), 'la', pick(CO + ['#86b63f']), X.truc(p, np.cross(g, doc), g), vary=0.05)
    m = max(4, round(rong / 0.052))
    for lop, (dau, roi, h0, mau) in enumerate(((0.9, 0.2, 0.05, '#4c7522'), (0.86, 0.13, 0.1, '#74a338'))):  # tua cỏ rủ ở mép: lớp sau sẫm và dài, lớp trước sáng và ngắn
        V, L = [], []
        for i in range(m + 1):
            u = i / m; nhon = (1.0 if i % 2 else 0.35) * (0.75 + 0.5 * R.random()); q = 0.5 + 0.5 * nz((u * rong * 3, lop * 3.0, 7.0)); h = h0 + 0.04 * q
            for b, p in enumerate((ra(u, dau, cao(u, dau) * (0.8 if lop else 0.5)), ra(u, 0.99, h + 0.03), ra(u, 1.025 + 0.015 * lop, h * 0.7) - np.array([0, 0.03, 0]), ra(min(1, max(0, u + rr(0.2) / m)), 1.03 + 0.015 * lop, h * 0.45) - np.array([0, 0.05 + roi * nhon * (0.7 + 0.5 * q), 0]))): V.append(p); L.append((b * 0.12, u * rong, 0.1))
        F = [[i * 4 + b, i * 4 + b + 1, i * 4 + b + 5, i * 4 + b + 4] for i in range(m) for b in range(3)]; q = F[len(F) // 6 * 3]; nn = np.cross(V[q[1]] - V[q[0]], V[q[2]] - V[q[0]]); k.add((V, F if nn @ g > 0 else [x[::-1] for x in F], L), 'la', mau, vary=0.05)
    for _ in range(round(rong * dai * 15)):  # túm cỏ ngắn, ngả theo dốc
        u, s = R.random(), 0.03 + 0.9 * R.random(); p = ra(u, s, cao(u, s) * 0.9)
        for _ in range(3): a = R.random() * 2 * pi; d = len_ * 0.42 + doc * 0.62 + np.array([cos(a), 0.1, sin(a)]) * 0.5; X.canh(k, X.truc(p, d, np.cross(d, (cos(a + 1.3), 0.1, sin(a + 1.3)))), 0.11 + R.random() * 0.06, 0.06, pick(CO + ['#86b63f', '#98c24c']), 'la', 0.2)
    for _ in range(max(1, round(rong * dai * 2.2))):  # hoa, vùng 1 để đổi màu được
        u, s = 0.04 + 0.92 * R.random(), 0.06 + 0.84 * R.random(); k.v = 1; X.hoa(k, ra(u, s, cao(u, s) + 0.05), pick(HOA), 0.07 + R.random() * 0.025, 5, huong=len_ + np.array([rr(0.3), 0, rr(0.3) + 0.25])); k.v = 0


def song_co(k, a, b, col=None, r=0.1):
    """Sống mái: một dải cỏ vun liền mạch, to nhỏ nhấp nhô, không chia đốt."""
    a, b = np.array(a, float), np.array(b, float); L = np.linalg.norm(b - a); d = (b - a) / L; ng = np.cross(d, (0, 1, 0)); ng /= np.linalg.norm(ng); tr = np.cross(ng, d); n, c = max(4, round(L / 0.11)), 9; V, F, O = [], [], []; q0 = R.random() * 9
    for i in range(n + 1):
        t_ = i / n; p = a - d * 0.12 + (b - a + d * 0.24) * t_; dau_ = 0.12 if i in (0, n) else 0.78 if i in (1, n - 1) else 1; w = (0.19 + 0.09 * nz((t_ * L * 2.6, q0, 1.0)) + 0.05 * nz((t_ * L * 7, q0, 4.0))) * dau_; h = 0.12 + 0.09 * nz((t_ * L * 3.1, q0, 8.0))
        for j in range(c): v = pi * j / (c - 1); V.append(p + ng * cos(v) * w + tr * (sin(v) * h * dau_ + 0.03 * dau_ - (0.1 if dau_ < 0.5 else 0) + 0.02 * nz((t_ * L * 9, j * 0.8, q0)))); O.append((t_ * L, v * 0.2, 0.1))
    F = [[i * c + j, i * c + j + 1, (i + 1) * c + j + 1, (i + 1) * c + j] for i in range(n) for j in range(c - 1)]; q = F[len(F) // 2 // (c - 1) * (c - 1) + c // 2]; nn = np.cross(V[q[1]] - V[q[0]], V[q[2]] - V[q[0]]); F = F if nn @ tr > 0 else [x[::-1] for x in F]; k.add((V, F, O), 'la', CO[1], vary=0.03)
    for i in range(round(L * 5)): p = a + (b - a) * R.random(); k.add(ball((0.12 + R.random() * 0.06, 0.06, 0.1), 2, 0.9, 0.16), 'la', pick(CO + ['#86b63f']), X.truc(p + ng * rr(0.12) + np.array([0, 0.11, 0]), d, (0, 1, 0)), vary=0.05)
    for i in range(round(L * 26)): p = a + (b - a) * R.random() + ng * rr(0.13); w = R.random() * 2 * pi; e = np.array([cos(w) * 0.8, 0.6, sin(w) * 0.8]); X.canh(k, X.truc(p + np.array([0, 0.11, 0]), e, np.cross(e, (cos(w + 1.3), 0.1, sin(w + 1.3)))), 0.12 + R.random() * 0.05, 0.06, pick(CO + ['#86b63f', '#98c24c']), 'la', 0.2)


SONG = H.song_hoi
X.lop_mat, H.song_hoi = {'rom': (lop_rom, song_rom), 'vay': (lop_vay, song_vay), 'co': (lop_co, song_co)}[BO]


def tach(k):
    """Tách phần lợp mới ra khỏi thân: phần lợp thì xuất, thân chỉ để che khuất và đổ bóng lúc nướng."""
    m, t = Nhom(k.ten + '_'), Nhom(k.ten + '_khung'); dau = np.cumsum([0] + [len(v) for v in k.V]); V, L, S_, B = np.concatenate(k.V), np.concatenate(k.loc), np.concatenate(k.seed), np.concatenate(k.base)
    for g, chon in ((m, True), (t, False)):
        ds = [i for i in range(len(k.F)) if (k.lop[i]) is chon]; dung = np.unique(np.concatenate([k.F[i] for i in ds])); mp = np.full(len(V), -1); mp[dung] = np.arange(len(dung))
        g.V, g.loc, g.seed, g.base, g.n = [V[dung]], [L[dung]], [S_[dung]], [B[dung]], len(dung); g.F = [[int(mp[v]) for v in k.F[i]] for i in ds]; g.mat = [k.mat[i] for i in ds]; g.vung = [k.vung[i] if BO == 'co' else int(chon) for i in ds]
    return m, t


NHO = {}
def dung(ten, ham):
    if ten in NHO: return NHO[ten]
    moi = []; cu, sg = X.lop_mat, H.song_hoi
    def ghi(h):
        def w(k, *a, **b): n = len(k.F); h(k, *a, **b); moi.append((n, len(k.F)))
        return w
    X.lop_mat, H.song_hoi = ghi(cu), ghi(sg); k = ham(); X.lop_mat, H.song_hoi = cu, sg; k.lop = [False] * len(k.F)
    for a, b in moi: k.lop[a:b] = [True] * (b - a)
    k.ten = ten; NHO[ten] = tach(k); return NHO[ten]


T_ = H.tang; os.environ['SOI'] = '1'  # bỏ cọc cú đậu trước sân
than = lambda: dung('than', H.than)[0]; than_khung = lambda: dung('than', H.than)[1]; mai = lambda: dung('mai', H.mai)[0]; mai_khung = lambda: dung('mai', H.mai)[1]
H.main, H.A = H.main_, _A
H.NHOM = (('than', than), ('mai', mai), ('than_khung', than_khung), ('mai_khung', mai_khung), ('tang', T_))
H.PHU = {'than_khung', 'mai_khung', 'tang'}
H.CHE = {'than': ['than', 'than_khung'], 'mai': ['mai', 'mai_khung']}; H.AO = {n: ['than', 'mai', 'than_khung', 'mai_khung', 'tang'] for n in ('than', 'mai')}
H.GIU = set(); H.XOAY = {}; H.XEM = {'nha': ['than', 'mai', 'than_khung', 'mai_khung', 'tang']}
H.RA = 'nuong-mai' + BO; H.DO_DAY = 0.02 if BO == 'rom' else 0
H.main()
