# Góc phố đầu tiên của làng Hogsmeade. BO=hog1: sáu căn nhà, lớp ván đóng cửa, lò Floo, đồ phố, mặt đường, đồi nền. BO=hogqua: năm món quà bày ở trại.
#   xem thử:  BO=hog1 blender -b --factory-startup -P blender/hog.py -- mau <thư mục> bacaychoi,buucuc+buucuc_van
#   xuất:     SAI=.003 bash blender/nuong.sh hog1        rồi        bash blender/nuong.sh hogqua
# Mỗi khối có gốc ở giữa chân nhà, mặt trước quay về +z, nên game tự đặt. Lớp _van và _mo đặt trùng chỗ với nhà cùng tên.
# Chỗ đặt gợi ý (x, z, góc xoay quanh trục y):
#   tiem1       -19.9   -6.9   0.04      | lo     -20.5    5.2   0.55
#   bacaychoi   -10.8   -7.2   0.00      | bien   -15.8    4.7   0.20
#   buucuc       -1.5   -6.6  -0.03      | den    -16.1   -2.8 | -5.3 -3.0 | 1.8 -3.2 | 15.1 -3.2 | -9.0 4.0 | 9.0 4.0
#   tiem2         5.2   -6.8   0.03      | ghe     4.2   -3.0   0.0  | 11.2 4.4 3.14
#   tiem3        11.9   -6.6  -0.04      | thung  -16.2   -4.2   0.3  | 8.6 -4.0 -0.4
#   tiem4        19.6   -7.0   0.02      | tuong    0.5    5.4 | 4.6 5.4 | 16.0 5.3 | 20.1 5.4
#   matduong      0      0     0         | cay     13.5    7.0 | -25.5 -5.5
#   nui           0    -21     0         | lau_dai -12.6 -23.4 | quan_ban -13.5 -1.75 | pho_hoi 0 0
# lo_cui, buucuc_bien, buucuc_den đặt trùng chỗ với lo và buucuc. Đất, rừng, tán lá, lửa Floo: src/hogduong.js.
import math
import os
import sys
import bmesh
import bpy
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

DAY = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, DAY)
import hangsoc as H  # noqa: E402
_A, _M, _BO = H.A, H.main, os.environ.get('BO', 'hog1'); os.environ['BO'] = 'xom1'
import xom as M  # noqa: E402  (mượn các hàm dựng nhà của xóm, không chạy)
os.environ['BO'] = _BO
import chatlieu  # noqa: E402
from hangsoc import huong, op_doc, op_ngang, pick, rr  # noqa: E402
from khoi import Nhom, R, at, ball, beam, grid, hexa, lathe, nz  # noqa: E402
from xom import cua_vom, mai_hoi2  # noqa: E402
import bocu as X  # noqa: E402

pi, sin, cos = math.pi, math.sin, math.cos
DEN_XAM = ['#5b6572', '#525b68', '#667180', '#4b5460', '#6d7886']   # đá đen lợp mái
AM, LANH = ('#ffbf55', '#ffe0a0'), ('#54759f', '#8fb2d8')            # kính sáng ấm; kính nhà tắt đèn: ngày xanh, đêm game thắp vàng
SAT = '#3b3a40'; VANG = '#dca63a'; SAM = '#6a4226'
nga = lambda T, a: T @ at((0, 0, 0), (0, 0, a))


def nhom(ten): k = Nhom(ten); k.O = at((H.GOC[ten], 0, 0)); k.T = k.O; return k


def cong(ten, x, y, z):
    """Độ vẹo của từng căn: thân cong dần theo chiều cao. Nhà và lớp ván dùng chung nên luôn khớp nhau."""
    a, b, c = VEO.get(ten.split('_')[0], (0, 0, 0)); return x + a * y * y + c * np.sin(y * 0.9), z + b * y


VEO = {'bacaychoi': (0.0016, 0.012, 0.03), 'buucuc': (-0.0028, 0.01, 0.04), 'tiem1': (0.002, 0.012, 0.03), 'tiem2': (0.0, 0.012, 0.09), 'tiem3': (-0.0045, 0.012, 0.03), 'tiem4': (0.0015, 0.012, 0.03)}


def xong(k):
    x0 = H.GOC[k.ten]
    for V in k.V: V[:, 0], V[:, 2] = (lambda q: (q[0] + x0, q[1]))(cong(k.ten, V[:, 0] - x0, V[:, 1], V[:, 2]))
    k.T = np.eye(4); k.v = 0; return k


# ---- bộ đồ dựng phố
def go_(k, a, b, w=0.17, t=0.12, c=SAM, up=(0, 0, 1), mat='go', T=None, n=2): X.van(k, a, b, w, t, c, up, mat, 0.022, n, 0.016, T)


def da(k, T, w, h, hang, cot, cols=H.DAX, day=0.16, bo=None, lot=True):
    """Tường đá xây sạch rêu, có lớp vữa phía sau."""
    if lot: k.add(huong(grid(lambda u, v: ((u - 0.5) * w, v * h, -0.02), 1, 1), (0, 0, 1)), 'dasach', '#857d6d', T, vary=0)
    n = len(k.mat); X.da_xay(k, T, w, h, hang, cot, cols, day, bo); k.mat[n:] = ['dasach' if m == 'da' else m for m in k.mat[n:]]


mat_truoc = lambda hd, y=0.0, x=0.0: at((x, y, hd))
mat_phai = lambda hw, y=0.0, z=0.0: at((hw, y, z), (0, pi / 2, 0))
mat_trai = lambda hw, y=0.0, z=0.0: at((-hw, y, z), (0, -pi / 2, 0))


def tuong3(k, hw, hd, y0, y1, col, mat='vua', cx=0.0):
    for T, w in ((mat_truoc(hd, y0, cx), 2 * hw), (at((cx + hw, y0, 0), (0, pi / 2, 0)), 2 * hd), (at((cx - hw, y0, 0), (0, -pi / 2, 0)), 2 * hd)): k.add(huong(grid(lambda u, v: ((u - 0.5) * w, v * (y1 - y0), 0.012 * nz((u * 6, v * 4, 2))), 5, 3), (0, 0, 1)), mat, col, T, vary=0)
    k.add(huong(grid(lambda u, v: (cx + (u - 0.5) * 2 * hw, y0 + v * (y1 - y0), -hd), 1, 1), (0, 0, -1)), mat, col, vary=0)


def khung3(k, hw, hd, y0, y1, c, cot=(), xien=(), hong=(), w=0.2, cx=0.0, mat='go', tren=True, duoi=True):
    """Khung gỗ lộ: cột góc, đai trên dưới, cột giữa ở các x trong cot, thanh xiên (x0, y0, x1, y1), cột hông ở các z trong hong."""
    G = lambda a, b, ww=w, t=0.13, up=(0, 0, 1): go_(k, a, b, ww, t, c, up, mat)
    for x in (-hw, hw): G((cx + x, y0, hd), (cx + x, y1, hd), w * 1.15, w * 1.15); G((cx + x, y0, -hd), (cx + x, y1, -hd), w, w)
    for y, on in ((y0 + w * 0.4, duoi), (y1 - w * 0.4, tren)):
        if on: G((cx - hw - 0.1, y, hd + 0.02), (cx + hw + 0.1, y, hd + 0.02), w, 0.17); [G((cx + s * (hw + 0.02), y, -hd), (cx + s * (hw + 0.02), y, hd), w, 0.17, (1, 0, 0)) for s in (-1, 1)]
    for x in cot: G((cx + x, y0, hd + 0.01), (cx + x, y1, hd + 0.01), w * 0.75, 0.09)
    for xa, ya, xb, yb in xien: G((cx + xa, ya, hd + 0.005), (cx + xb, yb, hd + 0.005), w * 0.68, 0.07)
    for z in hong: [G((cx + s * (hw + 0.01), y0, z), (cx + s * (hw + 0.01), y1, z), w * 0.75, 0.09, (1, 0, 0)) for s in (-1, 1)]


def cuaso(k, T, w, h, c=2, r=3, kinh=LANH, vien=SAM, vw=0.11, mat='go', be=True, vom=0.0):
    """Cửa sổ nhiều ô: kính phát sáng ban đêm, khung dày, bậu cửa. vom lớn hơn 0: đỉnh cong."""
    f = lambda x: vom * (1 - (2 * x / w) ** 2); n = 8 if vom else 1; b = lambda p, q, ww, t: X.van(k, p, q, ww, t, vien, (0, 0, 1), mat, 0.012, 1, 0.004, T)
    k.add(huong(grid(lambda u, v: ((u - 0.5) * w, -h / 2 + v * (h + f((u - 0.5) * w)), 0.02), n, 1), (0, 0, 1)), 'den', kinh[0], T, vary=0)
    for i in range(c):
        for j in range(r):
            a, e = w / c, h / r; x0, y0 = -w / 2 + i * a, -h / 2 + j * e; q = 0.18 + 0.4 * R.random()
            if (i + j) % 2 == 0 or R.random() < 0.3: k.add(huong(([(x0 + a * 0.12, y0 + e * q, 0.024), (x0 + a * 0.12, y0 + e * min(0.92, q + 0.38), 0.024), (x0 + a * 0.6, y0 + e * 0.93, 0.024), (x0 + a * 0.9, y0 + e * 0.93, 0.024)], [[0, 1, 2, 3]]), (0, 0, 1)), 'den', kinh[1], T, vary=0.05)
    for i in range(1, c): x = -w / 2 + i * w / c; b((x, -h / 2, 0.035), (x, h / 2 + f(x), 0.035), 0.042, 0.04)
    for j in range(1, r): y = -h / 2 + j * h / r; b((-w / 2, y, 0.035), (w / 2, y, 0.035), 0.038, 0.04)
    for s in (-1, 1): b((s * (w / 2 + vw * 0.4), -h / 2 - vw * 0.6, 0.05), (s * (w / 2 + vw * 0.4), h / 2 + vw * 0.7, 0.05), vw, 0.13)
    if vom: X.uon(k, [(x, h / 2 + vw * 0.5 + f(x), 0.06) for x in np.linspace(-w / 2 - vw * 0.6, w / 2 + vw * 0.6, 9)], vw * 1.1, 0.15, vien, (0, 0, 1), mat, 0.012, T)
    else: b((-w / 2 - vw, h / 2 + vw * 0.5, 0.06), (w / 2 + vw, h / 2 + vw * 0.5, 0.06), vw * 1.15, 0.16)
    if be: b((-w / 2 - vw * 1.4, -h / 2 - vw * 0.5, 0.1), (w / 2 + vw * 1.4, -h / 2 - vw * 0.5, 0.1), vw, 0.24)


def cuadi(k, T, w, h, col, vien=SAM, kinh=None, tam=5, mat='go'):
    """Cửa ra vào ván đứng, bản lề sắt; kinh: ô kính nhỏ phía trên."""
    k.add(huong(grid(lambda u, v: ((u - 0.5) * w, v * h, -0.01), 1, 1), (0, 0, 1)), 'go', '#2b1a10', T, vary=0)
    for i in range(tam): k.add(beam(h - 0.02, w / tam - 0.012, 0.05, 0.012, 2, 0.003, 0.004), 'son', col, T @ at((-w / 2 + (i + 0.5) * w / tam, h / 2, 0.02), (0, 0, pi / 2)), vary=0.08)
    for y in (0.2, 0.82) if kinh else (0.22, 0.75): k.add(beam(w * 0.86, 0.07, 0.03, 0.008, 1), 'sat', SAT, T @ at((-w * 0.04, y * h, 0.055)))
    if kinh: cuaso(k, T @ at((0, h * 0.62, 0.045)), w * 0.56, h * 0.26, 2, 2, kinh, col, 0.05, 'son', False)
    k.add(ball((0.045, 0.045, 0.045), 2), 'vang', VANG, T @ at((w * 0.36, h * 0.45, 0.09)))
    for s in (-1, 1): X.van(k, (s * (w / 2 + 0.07), 0, 0.05), (s * (w / 2 + 0.07), h + 0.12, 0.05), 0.15, 0.17, vien, (0, 0, 1), mat, 0.02, 2, 0.008, T)
    X.van(k, (-w / 2 - 0.2, h + 0.08, 0.07), (w / 2 + 0.2, h + 0.08, 0.07), 0.18, 0.22, vien, (0, 0, 1), mat, 0.02, 2, 0.008, T)


def bac(k, x, z, w, n=2, c='#b9b2a2'):
    for i in range(n): k.add(ball((w / 2 + (n - 1 - i) * 0.12, 0.1, 0.27), 3, 0.42, 0.04), 'dasach', c, at((x + rr(0.05), 0.05 + i * 0.12, z + (n - 1 - i) * 0.28 + 0.12)))


FONT = {}


def chu(k, T, s, cao, c='#ffe2a0', mat='son', day=0.012, rong=None):
    """Chữ nổi Be Vietnam Pro, căn giữa quanh gốc T. rong: bề ngang tối đa."""
    if not FONT: FONT.update({n: bpy.data.fonts.load(os.path.join(DAY, '..', 'fonts', f'be-vietnam-pro-800-{n}.woff2')) for n in ('latin', 'vietnamese')})
    x, V, F = 0.0, [], []
    for q in s:
        if q == ' ': x += 0.3; continue
        cu = bpy.data.curves.new('c', 'FONT'); cu.font = FONT['latin' if ord(q) < 256 else 'vietnamese']; cu.body = q; cu.resolution_u = 2; o = bpy.data.objects.new('c', cu); bpy.context.scene.collection.objects.link(o); bpy.context.view_layer.update(); me = o.to_mesh(); n = len(V)
        P = [(v.co.x, v.co.y) for v in me.vertices]; lo, hi = min(p[0] for p in P), max(p[0] for p in P); V += [(p[0] - lo + x, p[1], day) for p in P]; F += [[n + i for i in f.vertices] for f in me.polygons]; x += hi - lo + 0.07; bpy.data.objects.remove(o)
    x -= 0.07; g = cao / 0.7 if not rong else min(cao / 0.7, rong / x); k.add(huong(([((a - x / 2) * g, (b - 0.35) * g, z) for a, b, z in V], F), (0, 0, 1)), mat, c, T, vary=0)


def bang(k, T, w, h, s, nen='#5a3a24', c='#ffdf9a', vien='#a8742f', cao=None):
    """Bảng tên: ván sơn, nẹp viền, chữ nổi."""
    BANG.append((k.ten, np.array(T), w + 0.1, h + 0.02)); k.add(beam(w, h, 0.07, 0.02, 3), 'son', nen, T, vary=0); chu(k, T @ at((0, 0, 0.036)), s, cao or h * 0.56, c, 'son', 0.008, w * 0.88)
    for y in (-h / 2, h / 2): X.van(k, (-w / 2 - 0.05, y, 0.015), (w / 2 + 0.05, y, 0.015), 0.08, 0.13, vien, (0, 0, 1), T=T)
    for x in (-w / 2, w / 2): X.van(k, (x, -h / 2 - 0.05, 0.015), (x, h / 2 + 0.05, 0.015), 0.08, 0.13, vien, (0, 0, 1), T=T)


def bien_treo(k, p, L, w, h, nen, vien='#a8742f', tron=False, goc=0.6):
    """Biển treo: tay sắt chìa chéo ra phố, tấm biển nằm dọc tay sắt nên từ máy quay nhìn thẳng mặt. Trả về khung đặt hình nổi trên mặt biển."""
    T = at(p, (0, goc, 0)); d = -1; X.van(k, (0, 0, 0), (d * L, 0, 0), 0.07, 0.07, SAT, (0, 0, 1), 'sat', 0.01, 1, 0, T); k.add(X.ong(X.muot([(0, -0.62, 0), (d * L * 0.3, -0.5, 0), (d * L * 0.42, -0.02, 0)], 4), 0.028, 6), 'sat', SAT, T); k.add(ball((0.06, 0.06, 0.06), 2), 'vang', VANG, T @ at((d * L, 0, 0)))
    c = d * (L - w / 2 - 0.12); B = T @ at((c, -0.2 - h / 2, 0), (-0.1, 0, 0))
    for s in (-1, 1): k.add(X.ong([(c + s * w * 0.34, -0.02, 0), (c + s * w * 0.34, -0.26, 0)], 0.018, 5), 'sat', '#6a6870', T)
    if tron:
        k.add(lathe([(w / 2, -0.05), (w / 2, 0.05), (w * 0.4, 0.05), (w * 0.3, 0.05), (w * 0.2, 0.05), (0, 0.052)], 28), 'son', nen, B @ at((0, 0, 0), (pi / 2, 0, 0)), vary=0); k.add(X.vanh([(w / 2 - 0.05, -0.06), (w / 2 + 0.05, -0.06), (w / 2 + 0.05, 0.075), (w / 2 - 0.05, 0.075)], 28), 'go', vien, B @ at((0, 0, 0), (pi / 2, 0, 0)))
    else:
        k.add(beam(w, h, 0.08, 0.02, 2), 'son', nen, B, vary=0)
        for y in (-h / 2, h / 2): X.van(k, (-w / 2 - 0.05, y, 0), (w / 2 + 0.05, y, 0), 0.09, 0.15, vien, (0, 0, 1), T=B)
        for x in (-w / 2, w / 2): X.van(k, (x, -h / 2, 0), (x, h / 2, 0), 0.09, 0.15, vien, (0, 0, 1), T=B)
    return B @ at((0, 0, 0.05))


def huong_mat_tron(P, n=16):
    """Chổi rơm: vật tròn xoay từ trên xuống, có khía dọc."""
    V, F = lathe(P[::-1], n, lambda a, i: 0.012 * (1 if round(a / (2 * pi) * n) % 2 else -1) * (0 < i < len(P) - 1)); return V, F


def tam_giac(k, w, y0, y1, z, col, mat='vua', huong_=(0, 0, 1), T=None):
    k.add(huong(([(-w, y0, z), (w, y0, z), (0, y1, z)], [[0, 1, 2]]), huong_), mat, col, T, vary=0)


def cua_mai(k, x, z, y0, w, h, hr, sau, cols, tuong, khung, kinh, nr=4, pv=0.36, cs=None):
    """Cửa mái: hộp nhỏ có đầu hồi quay ra trước. y0 chân, h cao tường, hr cao mái."""
    k.add(huong(grid(lambda u, v: (x + (u - 0.5) * 2 * w, y0 + v * h, z), 1, 1), (0, 0, 1)), 'vua', tuong, vary=0); tam_giac(k, w, y0 + h, y0 + h + hr - 0.05, z, tuong, T=at((x, 0, 0)))
    for s in (-1, 1): k.add(huong(grid(lambda u, v: (x + s * w, y0 + v * h, z - u * sau), 1, 1), (s, 0, 0)), 'vua', tuong, vary=0); go_(k, (x + s * w, y0, z), (x + s * w, y0 + h, z), 0.14, 0.14, khung)
    go_(k, (x - w, y0 + h, z + 0.02), (x + w, y0 + h, z + 0.02), 0.12, 0.12, khung); mai_hoi2(k, (x, y0 + h + hr, z + 0.22), (x, y0 + h + hr, z - sau), w, hr, 0.2, nr, pv, cols, khung, 0.05, False, 0.14)
    a, b = cs or (w * 1.1, h * 0.72); cuaso(k, at((x, y0 + h * 0.52, z + 0.02)), a, b, 2, 2, kinh, khung, 0.08, 'go', False)


def ong_da(k, p, w, h, cols=H.DAX, chup=2):
    """Ống khói đá to, mũ đá, chụp đất nung."""
    n, m = max(2, round(w / 0.36)), max(2, round(h / 0.3)); T = at(p)
    for q in (0, 1, 3): da(k, T @ at((0, 0, 0), (0, q * pi / 2, 0)) @ at((0, 0, w / 2 - 0.06)), w, h, m, n, cols, 0.14)
    k.add(ball((w * 0.62, 0.1, w * 0.62), 3, 0.25, 0.03), 'dasach', '#b9b09c', T @ at((0, h + 0.06, 0)))
    for i in range(chup): r = 0.15; k.add(lathe([(r, 0), (r * 0.9, 0.4), (r * 1.2, 0.44), (r * 1.2, 0.54), (r * 0.9, 0.56), (r * 0.8, 0.4), (0, 0.4)], 12), 'gach', pick(('#b8603c', '#a85535')), T @ at(((i - (chup - 1) / 2) * w * 0.48, h + 0.12, rr(0.1)), (rr(0.1), 0, rr(0.12))))


def leo(k, x0, y1, z, n, ra=(0, 0.1, 1), doc=(1, 0, 0), r=0.13):
    """Thường xuân bò từ chân tường lên."""
    d = np.array(doc, float); X.day_leo(k, [np.array([x0 if doc[0] else x0, 0.05 + y1 * t / 6, z]) + d * 0.22 * sin(t * 1.5) for t in range(7)], n, None, r, ra=ra, xoe=0.2)


def van_chan(k, T, w, h, n=3, cols=('#a98d68', '#96794f', '#b59a74', '#87704f'), z=0.2):
    """Ván đóng chặn trên một ô cửa: hai thanh chéo và mấy thanh ngang lệch nhau, đầu đinh sắt."""
    ds = [(rr(0.06), h * (i + 0.5) / n - h / 2 + rr(0.05), (0.2 if i % 2 else -0.16) + rr(0.12), w + 0.42 + rr(0.2), z + 0.045 * (i % 2)) for i in range(n)]
    if h > 1.6: ds.append((0, 0, 1.05, h * 0.98, z + 0.1))
    for x, y, a, L, zz in ds:
        B = T @ at((x, y, zz), (0, 0, a)); k.add(beam(L, 0.23 + rr(0.04), 0.05, 0.014, 3, 0.02, 0.02), 'go', pick(cols), B, vary=0.08)
        for s in (-1, 1): k.add(ball((0.026, 0.026, 0.014), 1), 'sat', '#4a4648', B @ at((s * (L / 2 - 0.1), rr(0.08), 0.03)))


def dong_cua(k, T, w=1.35):
    """Tấm biển ĐÓNG CỬA bạc màu treo lệch."""
    B = nga(T, -0.13); k.add(beam(w, 0.46, 0.045, 0.014, 2, 0.01, 0.01), 'go', '#e2d4b0', B, vary=0); chu(k, B @ at((0, 0, 0.023)), 'ĐÓNG CỬA', 0.25, '#8c2a20', 'son', 0.008, w * 0.9); k.add(X.ong([(-w * 0.36, 0.22, 0.01), (0.04, 0.47, 0), (w * 0.36, 0.22, 0.01)], 0.014, 5), 'rom', '#8a6a3c', B); k.add(ball((0.035, 0.035, 0.03), 1), 'sat', '#4a4648', B @ at((0.04, 0.47, 0.01)))


def thu(k, T, s=1.0, c=None):
    """Lá thư gọn: phong bì mỏng, hai nếp gấp, dấu sáp."""
    a, b = 0.085 * s, 0.056 * s; k.add(beam(2 * a, 2 * b, 0.012 * s, 0, 1), 'bao', c or pick(('#f3e4c0', '#ead6aa', '#f8eed8', '#e6d2a6')), T, vary=0.05); z = 0.0075 * s
    for q in (-1, 1): k.add(huong(([(q * a * 0.96, b * 0.94, z), (q * a * 0.8, b * 0.94, z), (0, -b * 0.18, z), (0, -b * 0.02, z)], [[0, 1, 2, 3]]), (0, 0, 1)), 'bao', '#a27d45', T, vary=0)
    k.add(huong(([(cos(t) * 0.017 * s, sin(t) * 0.017 * s - b * 0.12, z * 1.25) for t in np.linspace(0, 2 * pi, 7)[:-1]], [list(range(6))]), (0, 0, 1)), 'men', '#b8301e', T, vary=0)


def la_kho(k, x0, x1, z0, z1, n):
    for _ in range(n): X.la_bau(k, at((x0 + R.random() * (x1 - x0), 0.03 + R.random() * 0.03, z0 + R.random() * (z1 - z0)), (rr(0.5), rr(6), rr(0.5))), 0.17, 0.1, pick(('#a8652a', '#8f5224', '#bd7f33', '#7d5a2c')))


# ---- quán Ba Cây Chổi
IW, ID = 4.15, 2.95
I_CUA = ((-2.75, 1.5, 2.15, 1.3), (2.35, 1.5, 2.55, 1.3))


def bacaychoi():
    k = nhom('bacaychoi'); hw, hd = IW, ID; w2, d2 = hw + 0.32, hd + 0.38; TUONG, KH = '#edd8a8', '#6b4023'; Y1, Y2, YN = 2.85, 5.25, 9.55
    bo = lambda x, y: any(abs(x - a) < w / 2 + 0.12 and abs(y - b) < h / 2 + 0.1 for a, b, w, h in I_CUA) or (abs(x + 0.35) < 0.72 and y < 2.25)
    da(k, mat_truoc(hd), 2 * hw, Y1, 9, 17, bo=bo); da(k, mat_phai(hw), 2 * hd, Y1, 9, 12, bo=lambda x, y: abs(x) < 0.7 and abs(y - 1.5) < 0.7); da(k, mat_trai(hw), 2 * hd, Y1, 9, 12)
    k.add(huong(grid(lambda u, v: ((u - 0.5) * 2 * hw, v * YN * 0.55, -hd), 1, 1), (0, 0, -1)), 'vua', TUONG, vary=0)
    for x, y, w, h in I_CUA: cuaso(k, mat_truoc(hd + 0.03, y, x), w, h, 5, 3, AM, KH, 0.14)
    cuaso(k, mat_phai(hw + 0.03, 1.5), 1.15, 1.15, 3, 3, AM, KH, 0.13); cuadi(k, mat_truoc(hd + 0.03, 0.2, -0.35), 1.15, 2.0, '#8c3f28', KH, AM); bac(k, -0.35, hd + 0.35, 1.9, 2)
    # tầng hai chìa ra trên dãy đầu dầm
    for i in range(12): x = -hw + 0.1 + i * (2 * hw - 0.2) / 11; go_(k, (x, Y1 - 0.12, hd - 0.1), (x, Y1 - 0.12, d2 + 0.14), 0.18, 0.18, '#7d4f2c', (0, 1, 0))
    tuong3(k, w2, d2, Y1, Y2, TUONG); X4 = (-3.45, -1.55, 1.55, 3.45)
    khung3(k, w2, d2, Y1, Y2, KH, (-2.5, -0.62, 0.62, 2.5), ((-0.5, Y1 + 0.2, 0.5, Y2 - 0.2), (0.5, Y1 + 0.2, -0.5, Y2 - 0.2)), (-1.1, 1.1), 0.22)
    for x in X4: cuaso(k, mat_truoc(d2 + 0.03, 4.12, x), 0.98, 1.2, 2, 3, AM, '#7d4a28', 0.1)
    for z in (-2.2, 0.0, 2.2): cuaso(k, mat_phai(w2 + 0.03, 4.1, z), 0.85, 1.15, 2, 3, AM, '#7d4a28', 0.1)
    # mái chính nóc ngang, đầu hồi hông
    mai_hoi2(k, (w2 + 0.4, YN, 0), (-w2 - 0.4, YN, 0), d2, YN - Y2, 0.42, 11, 0.47, DEN_XAM, '#7a4826', 0.07, True, 0.24)
    for s in (-1, 1): T = at((s * w2, 0, 0), (0, s * pi / 2, 0)); tam_giac(k, d2, Y2, YN - 0.12, 0.0, TUONG, T=T); go_(k, (0, Y2, 0.03), (0, YN - 0.3, 0.03), 0.2, 0.1, KH, T=T); go_(k, (-1.7, 7.2, 0.03), (1.7, 7.2, 0.03), 0.18, 0.1, KH, T=T); [go_(k, (q * 2.5, Y2, 0.02), (q * 0.9, 7.15, 0.02), 0.15, 0.08, KH, T=T) for q in (-1, 1)]; cuaso(k, T @ at((0, 6.35, 0.05)), 0.9, 1.0, 2, 2, AM, '#7d4a28', 0.1)
    for s in (-1, 1): k.add(huong(([(s * (w2 - 0.05), YN - 0.16, -0.05), (s * (w2 + 0.42), YN - 0.16, -0.05), (s * (w2 + 0.42), Y2 - 0.16, -d2), (s * (w2 - 0.05), Y2 - 0.16, -d2)], [[0, 1, 2, 3]]), (0, -1, 0.9)), 'go', '#5a3820', vary=0)  # gầm mái sau, nhìn thấy từ phía trước
    # đầu hồi lớn bên trái, hai cửa mái bên phải
    gx, gw, gy = -2.45, 1.78, 8.75; T = at((gx, 0, d2 + 0.16)); tam_giac(k, gw, Y2 - 0.05, gy - 0.1, 0.0, TUONG, T=T); [k.add(huong(([(s * gw, Y2 - 0.05, 0), (0, gy - 0.1, 0), (0, gy - 0.1, -2.5), (s * gw, Y2 - 0.05, -0.4)], [[0, 1, 2, 3]]), (s, 1, 0)), 'go', '#4a2d18', T, vary=0) for s in (-1, 1)]
    go_(k, (-gw, Y2 + 0.05, 0.04), (gw, Y2 + 0.05, 0.04), 0.24, 0.16, KH, T=T); go_(k, (-0.95, 7.05, 0.03), (0.95, 7.05, 0.03), 0.17, 0.1, KH, T=T); go_(k, (0, 7.05, 0.03), (0, gy - 0.25, 0.03), 0.17, 0.1, KH, T=T); [go_(k, (s * 1.12, Y2 + 0.1, 0.03), (s * 0.72, 7.0, 0.03), 0.15, 0.09, KH, T=T) for s in (-1, 1)]; cuaso(k, T @ at((0, 6.18, 0.04)), 1.05, 1.15, 3, 3, AM, '#7d4a28', 0.1)
    mai_hoi2(k, (gx, gy, d2 + 0.55), (gx, gy, 0.35), gw, gy - Y2 + 0.05, 0.34, 9, 0.45, DEN_XAM, '#8a5429', 0.07, False, 0.24)
    for x in (0.95, 3.05): cua_mai(k, x, 2.62, 6.0, 0.62, 0.85, 0.75, 1.6, DEN_XAM, TUONG, '#7a4826', AM)
    # hiên cửa, bảng tên nghiêng trên cửa sổ lớn, biển treo ba cây chổi
    for s in (-1, 1): go_(k, (-0.35 + s * 0.95, 0.0, hd + 1.15), (-0.35 + s * 0.95, 2.45, hd + 1.15), 0.18, 0.18, '#7d4f2c'); go_(k, (-0.35 + s * 0.95, 2.42, hd), (-0.35 + s * 0.95, 2.42, hd + 1.3), 0.15, 0.15, '#7d4f2c', (0, 1, 0))
    tam_giac(k, 0.95, 2.5, 3.3, hd + 1.15, '#d8b676', 'go', T=at((-0.35, 0, 0))); mai_hoi2(k, (-0.35, 3.38, hd + 1.42), (-0.35, 3.38, hd + 0.2), 0.95, 0.86, 0.22, 4, 0.34, DEN_XAM, '#8a5429', 0.055, False, 0.17)
    X.den_long(k, at((-0.35 + 1.2, 1.95, hd + 1.32)), 1.9); go_(k, (0.6, 2.36, hd + 1.2), (0.95, 2.36, hd + 1.34), 0.05, 0.05, SAT, mat='sat')
    bang(k, at((2.55, 2.83, d2 + 0.42), (-0.5, 0, 0)), 3.3, 0.72, 'BA CÂY CHỔI', '#3f2a1c', '#ffd98a'); [go_(k, (2.55 + s * 1.3, 2.5, hd + 0.2), (2.55 + s * 1.3, 2.62, d2 + 0.5), 0.07, 0.07, SAT, mat='sat') for s in (-1, 1)]
    B = bien_treo(k, (-0.62, 5.05, d2 + 0.1), 2.0, 1.55, 1.5, '#2f5a4c')
    for a, x, z in ((0.0, 0.0, 0.1), (0.5, 0.17, 0.03), (-0.5, -0.17, 0.05)):
        C = B @ at((x, 0.02, z), (0, 0, a)); k.add(X.ong([(0, 0.66, 0), (0, -0.12, 0)], [0.034, 0.04], 7), 'go', '#c08a52', C); k.add(huong_mat_tron([(0.05, 0.0), (0.1, -0.08), (0.17, -0.3), (0.19, -0.54), (0.12, -0.6), (0, -0.58)]), 'rom', '#efb23c', C @ np.diag([1, 1, 0.55, 1.0])); [k.add(X.vanh([(q, y - 0.018), (q + 0.02, y - 0.012), (q + 0.02, y + 0.012), (q, y + 0.018)], 12), 'sat', '#8c2f26', C @ np.diag([1, 1, 0.6, 1.0])) for y, q in ((-0.06, 0.085), (-0.14, 0.115))]
    # ống khói đá lớn và ống khói nhỏ
    ong_da(k, (3.0, 7.4, -0.55), 1.15, 3.35, chup=2); ong_da(k, (-3.75, 7.9, -0.7), 0.7, 2.0, chup=1)
    # thùng bia bơ và bồn cây trước nhà
    for x, z, a in ((-4.05, hd + 0.55, 0), (-4.55, hd + 0.05, 1)): thung_go(k, at((x, 0, z)), 0.34, 0.85)
    for x in (1.35, 3.35): X.gio(k, (x, 0.0, hd + 0.5), 0.27, 0.3, None, False, '#a8683a'); M.bui(k, (x, 0.42, hd + 0.5), 0.27, 22, ('#4f8a2a', '#5f9c30', '#447a26'), ('#c8402e', '#f0c04a'))
    return xong(k)


def mat_van(k, T, r, n=6, cs=('#c08a4e', '#b57e44', '#ca955a')):
    """Mặt tròn ghép ván, ngửa theo trục y của T."""
    k.add(lathe([(r, -0.012), (0, -0.01)], 20), 'go', '#5a3820', T, vary=0)
    for i in range(n): a, b = (-1 + 2 * i / n) * r + 0.003, (-1 + 2 * (i + 1) / n) * r - 0.003; P = [(math.sqrt(max(0, r * r - a * a)), a), (math.sqrt(max(0, r * r - ((a + b) / 2) ** 2)), (a + b) / 2), (math.sqrt(max(0, r * r - b * b)), b)]; V = [(x, 0, z) for x, z in P] + [(-x, 0, z) for x, z in P[::-1]]; k.add((*huong((V, [list(range(6))]), (0, 1, 0)), V), 'go', pick(cs), T)


def thung_go(k, T, r=0.3, h=0.75, c='#a5622b'):
    """Thùng gỗ đứng, ba đai sắt."""
    f = lambda y: r * (0.84 + 0.16 * sin(pi * y / h)); n = 14; k.add(lathe([(f(y) * 0.97, y) for y in np.linspace(0, h, 6)] + [(r * 0.75, h), (r * 0.75, h - 0.04), (0, h - 0.045)], n * 2, lambda a, i: -0.008 * (abs(cos(a * n / 2)) > 0.97)), 'go', c, T, grain=1)
    mat_van(k, T @ at((0, h - 0.03, 0), (0, 0.5, 0)), r * 0.76)
    for y in (0.09, 0.5, 0.91): X.dai(k, f(y * h) * 0.99, y * h, 0.055, '#5f5d62', T, 0.018, 20)


# ---- bưu cục cú
PW, PD = 2.12, 2.1
P_CUA = ((-1.0, 0.2, 1.0, 1.95), (0.82, 1.5, 1.5, 1.2))


def lo_cu(k, T, r=0.2, c='#8f6236'):
    """Ô cú: lòng tối, vòm gỗ, bậu và que đậu."""
    k.add(huong(([(-r, 0, 0.012)] + [(cos(pi - q / 6 * pi) * r, r * 0.95 + sin(q / 6 * pi) * r, 0.012) for q in range(7)] + [(r, 0, 0.012)], [list(range(9))]), (0, 0, 1)), 'go', '#24160e', T, vary=0)
    X.uon(k, [(-r - 0.03, 0, 0.05)] + [(cos(pi - q / 6 * pi) * (r + 0.03), r * 0.95 + sin(q / 6 * pi) * (r + 0.03), 0.05) for q in range(7)] + [(r + 0.03, 0, 0.05)], 0.075, 0.1, c, (0, 0, 1), 'go', 0.012, T)
    k.add(beam(2 * r + 0.24, 0.06, 0.28, 0.014, 1), 'go', '#a8763f', T @ at((0, -0.03, 0.13))); k.add(X.ong([(0, -0.12, 0.02), (0, -0.1, 0.3), (0, -0.08, 0.36)], 0.02, 5), 'go', '#7a4d28', T); X.van(k, (-r * 0.9, -0.08, 0.38), (r * 0.9, -0.08, 0.38), 0.045, 0.045, '#7a4d28', T=T, n=1)


P_LO = [(x, y) for y in (5.35, 6.2) for x in (-1.72, -0.86, 0, 0.86, 1.72)] + [(-1.0, 7.4), (0, 7.4), (1.0, 7.4), (-0.52, 8.35), (0.52, 8.35)]


def buucuc():
    k = nhom('buucuc'); hw, hd = PW, PD; w2, d2 = hw + 0.26, hd + 0.3; TUONG, KH = '#d9c69c', '#5d4630'; Y1, Y2, YN = 2.85, 6.8, 10.1; NG = ['#47706e', '#3f6564', '#527d79', '#3a5c5c', '#5d8a83']
    da(k, mat_truoc(hd), 2 * hw, Y1, 9, 9, bo=lambda x, y: (abs(x + 1.0) < 0.66 and y < 2.25) or (abs(x - 0.82) < 0.87 and abs(y - 1.5) < 0.7)); da(k, mat_phai(hw), 2 * hd, Y1, 9, 9, bo=lambda x, y: abs(x) < 0.55 and abs(y - 1.6) < 0.6); da(k, mat_trai(hw), 2 * hd, Y1, 9, 9)
    cuadi(k, mat_truoc(hd + 0.03, 0.2, -1.0), 1.0, 1.95, '#2f6b6a', KH, LANH); bac(k, -1.0, hd + 0.33, 1.5); cuaso(k, mat_truoc(hd + 0.03, 1.5, 0.82), 1.5, 1.2, 4, 3, LANH, KH, 0.13); cuaso(k, mat_phai(hw + 0.03, 1.6), 0.8, 0.95, 2, 3, LANH, KH, 0.12)
    # quầy gửi thư dưới cửa sổ
    k.add(beam(1.95, 0.09, 0.42, 0.02, 2), 'go', '#a8763f', at((0.82, 0.8, hd + 0.24))); [go_(k, (0.82 + s * 0.8, 0.45, hd + 0.05), (0.82 + s * 0.8, 0.76, hd + 0.38), 0.1, 0.1, KH, (1, 0, 0)) for s in (-1, 1)]
    for i in range(7): x = -hw + 0.1 + i * (2 * hw - 0.2) / 6; go_(k, (x, Y1 - 0.1, hd - 0.1), (x, Y1 - 0.1, d2 + 0.12), 0.17, 0.17, '#6f5236', (0, 1, 0))
    tuong3(k, w2, d2, Y1, Y2, TUONG); khung3(k, w2, d2, Y1, Y2, KH, (0,), ((-2.2, Y1 + 0.2, -1.7, 4.85), (2.2, Y1 + 0.2, 1.7, 4.85)), (0,), 0.2)
    go_(k, (-w2, 5.0, d2 + 0.03), (w2, 5.0, d2 + 0.03), 0.17, 0.14, KH); go_(k, (w2 + 0.03, 5.0, -d2), (w2 + 0.03, 5.0, d2), 0.17, 0.14, KH, (1, 0, 0))
    for x in (-0.95, 0.95): cuaso(k, mat_truoc(d2 + 0.03, 4.1, x), 0.86, 1.0, 2, 3, LANH, KH, 0.1)
    for z in (-1.1, 1.1): cuaso(k, mat_phai(w2 + 0.03, 4.1, z), 0.8, 1.0, 2, 3, LANH, KH, 0.1)
    tam_giac(k, w2, Y2 - 0.05, YN - 0.1, d2 + 0.02, TUONG); go_(k, (-1.45, 8.02, d2 + 0.05), (1.45, 8.02, d2 + 0.05), 0.15, 0.1, KH); go_(k, (0, 9.0, d2 + 0.05), (0, YN - 0.2, d2 + 0.05), 0.16, 0.1, KH); go_(k, (-0.72, 9.0, d2 + 0.05), (0.72, 9.0, d2 + 0.05), 0.14, 0.1, KH)
    for x, y in P_LO: lo_cu(k, mat_truoc(d2 + 0.04, y, x))
    for y in (5.35, 6.2): [lo_cu(k, mat_phai(w2 + 0.02, y, z)) for z in (-1.5, -0.5, 0.5, 1.5)]
    mai_hoi2(k, (0, YN, d2 + 0.45), (0, YN, -d2 - 0.2), w2, YN - Y2, 0.36, 10, 0.44, NG, '#7a5a36', 0.065, False, 0.24)
    # chòi cú trên nóc, chóp vàng
    Tc = k.T; k.T = Tc @ at((0, YN - 0.3, -0.35), (0, 0, 0), 0.82); c = (0, 0, 0); k.add(beam(1.1, 0.5, 1.1, 0.02, 1), 'go', '#7a5a36', at((c[0], c[1] + 0.1, c[2]))); k.add(beam(0.8, 0.95, 0.8, 0.0, 1), 'go', '#2b1c12', at((c[0], c[1] + 0.75, c[2])), vary=0)
    for sx in (-1, 1):
        for sz in (-1, 1): go_(k, (sx * 0.47, c[1] + 0.3, c[2] + sz * 0.47), (sx * 0.47, c[1] + 1.25, c[2] + sz * 0.47), 0.14, 0.14, '#8f6a3e')
    [go_(k, a, b, 0.1, 0.1, '#8f6a3e', (0, 1, 0)) for a, b in (((-0.5, c[1] + 0.62, c[2] + 0.5), (0.5, c[1] + 0.62, c[2] + 0.5)), ((0.5, c[1] + 0.62, c[2] - 0.5), (0.5, c[1] + 0.62, c[2] + 0.5)))]
    y = c[1] + 1.25; E = [(-0.75, y, c[2] + 0.75), (0.75, y, c[2] + 0.75), (0.75, y, c[2] - 0.75), (-0.75, y, c[2] - 0.75)]; Tt = [(sx * 0.05, y + 1.15, c[2] + sz * 0.05) for sx, sz in ((-1, 1), (1, 1), (1, -1), (-1, -1))]; H.mai4(k, E, Tt, 4, 0.34, NG, (1, 1, 1, 1), 0.055, True, 0.08)
    k.add(lathe([(0.06, 0), (0.05, 0.12), (0.12, 0.2), (0.12, 0.3), (0.03, 0.4), (0.02, 0.85), (0, 0.9)], 12), 'vang', VANG, at((0, y + 1.1, c[2]))); k.T = Tc
    ong_da(k, (1.35, 7.7, -1.35), 0.66, 2.1, chup=1)
    bang(k, at((0.35, 2.98, d2 + 0.36), (-0.5, 0, 0)), 3.3, 0.66, 'BƯU CỤC CÚ', '#24504f', '#ffe6ab')
    B = bien_treo(k, (-1.9, 5.05, d2 + 0.1), 1.65, 1.25, 0.95, '#24504f'); la_thu(k, B, 0.92, 0.62); return xong(k)


def la_thu(k, B, w, h):
    """Phong thư nổi có dấu sáp đỏ."""
    k.add(beam(w, h, 0.05, 0.012, 1), 'bao', '#f6e8c4', B, vary=0); [k.add(X.ong([(s * w * 0.48, h * 0.46, 0.03), (0, -h * 0.1, 0.045)], h * 0.028, 5), 'bao', '#a8763f', B, vary=0) for s in (-1, 1)]; [k.add(X.ong([(s * w * 0.48, -h * 0.46, 0.028), (s * w * 0.14, -h * 0.02, 0.034)], h * 0.018, 5), 'bao', '#b98f56', B, vary=0) for s in (-1, 1)]; k.add(ball((h * 0.15, h * 0.15, 0.04), 2, 1, 0.12), 'men', '#c02e22', B @ at((0, -h * 0.1, 0.045)), vary=0)


def buucuc_van():
    k = nhom('buucuc_van'); d2 = PD + 0.3; van_chan(k, mat_truoc(PD + 0.05, 1.2, -1.0), 1.0, 1.95, 4); van_chan(k, mat_truoc(PD + 0.05, 1.5, 0.82), 1.5, 1.2, 3); van_chan(k, mat_phai(PW + 0.05, 1.6), 0.8, 0.95, 2)
    for x in (-0.95, 0.95): van_chan(k, mat_truoc(d2 + 0.03, 4.1, x), 0.86, 1.0, 2)
    van_chan(k, mat_phai(PW + 0.29, 4.1, 1.1), 0.8, 1.0, 2); dong_cua(k, mat_truoc(PD + 0.42, 1.5, -1.0))
    # đống thư tràn ra từ khe cửa, thư kẹt ở ô cú
    k.add(ball((0.95, 0.4, 0.62), 3, 1, 0.14), 'bao', '#c2aa76', at((-0.95, 0.06, PD + 0.62)), vary=0)
    for i in range(150):
        a, q = R.random() * 2 * pi, math.sqrt(R.random()); x, z = cos(a) * q * 1.35, sin(a) * q * 0.95; y = max(0.03, 0.5 * (1 - (x / 1.05) ** 2 - (z / 0.72) ** 2)); f = 1 if y > 0.04 else 0
        thu(k, at((-0.95 + x, y + 0.03 + 0.05 * R.random() * f, PD + 0.62 + z), (-pi / 2 + rr(1.1) * (0.25 + f), rr(0.7) * f, rr(6.2))), 1.9)
    for i, (x, y) in enumerate(P_LO):
        for j in range(1 + i % 2): thu(k, mat_truoc(d2 + 0.2, y + 0.07 + j * 0.03, x) @ at((rr(0.16), 0, 0), (-0.9 + rr(0.5), 0, rr(0.9))), 1.7)
    leo(k, PW - 0.1, 5.6, d2 + 0.12, 46); leo(k, -PW + 0.05, 2.5, PD + 0.12, 18); X.day_leo(k, [(PW + 0.36, 0.2 + t * 0.9, 1.6 + 0.3 * sin(t * 1.4)) for t in range(7)], 40, None, 0.14, ra=(1, 0.1, 0.1), xoe=0.24); la_kho(k, -0.2, 2.2, PD + 0.3, PD + 1.1, 16); return xong(k)


def buucuc_mo():
    """Lúc bưu cục mở lại: cú đậu trên sào, giỏ thư."""
    k = nhom('buucuc_mo'); d2 = PD + 0.3; L = (('#f4f1ea', '#ffffff'), ('#c89458', '#f6e6c6'), ('#b4aea6', '#f2ede2'))
    for i, (x, y) in enumerate(P_LO):
        if i in (1, 5, 8, 12, 13): c, b = L[i % 3]; H.cu_meo(k, mat_truoc(d2 + 0.24, y + 0.0, x) @ at((0, 0, 0), (0, rr(0.5), 0)), c, b, 1.25, c != '#f4f1ea')
    X.gio(k, (0.35, 0, PD + 0.75), 0.3, 0.34)
    for _ in range(9): thu(k, at((0.35 + rr(0.3), 0.36 + rr(0.08), PD + 0.75 + rr(0.25)), (-0.8 + rr(0.7), rr(1.2), rr(1.4))), 1.6)
    return xong(k)


# ---- bốn tiệm chờ sáng đèn
AW, AD = 2.6, 2.25  # tiệm kẹo
HONG = ['#876f84', '#7a6478', '#94798f', '#6d596b', '#9f8699']


def tiem1():
    """Tiệm kẹo cũ: mái gập màu tím hoa cà, cửa sổ vòm lồi, mái hiên sọc hồng đã phai."""
    k = nhom('tiem1'); hw, hd = AW, AD; w2, d2 = hw + 0.18, hd + 0.2; TUONG, KH = '#e3bfae', '#8c5a52'; Y1, Y2 = 2.8, 4.55; KE = '#eadcc4'
    da(k, mat_truoc(hd), 2 * hw, 0.5, 2, 9, bo=lambda x, y: abs(x - 1.6) < 0.62); da(k, mat_phai(hw), 2 * hd, 0.5, 2, 8); da(k, mat_trai(hw), 2 * hd, 0.5, 2, 8); tuong3(k, hw, hd, 0.4, Y1, '#d8a79c', 'son'); khung3(k, hw, hd, 0.4, Y1, KH, (0.85,), (), (0,), 0.18, duoi=False)
    cx, r, dz = -0.95, 1.32, 0.95; E = lambda a, q=1.0: (cx + cos(a) * r * q, sin(a) * dz * q + hd)  # cửa sổ lồi năm mặt
    A = np.linspace(pi, 0, 6)
    for a, b in zip(A, A[1:]):
        (xa, za), (xb, zb) = E(a), E(b); T = X.truc(((xa + xb) / 2, 0, (za + zb) / 2), (xb - xa, 0, zb - za), (0, 1, 0)); w = math.hypot(xb - xa, zb - za)
        k.add(beam(w, 0.72, 0.1, 0.015, 1), 'son', '#c98f88', T @ at((0, 0.36, 0)), vary=0.04); k.add(beam(w * 0.62, 0.36, 0.04, 0.012, 1), 'son', KE, T @ at((0, 0.38, 0.055)), vary=0.03); cuaso(k, T @ at((0, 1.45, -0.02)), w - 0.1, 1.15, 2, 3, LANH, KE, 0.07, 'son', False); X.van(k, (-w / 2 - 0.02, 0.76, 0.06), (w / 2 + 0.02, 0.76, 0.06), 0.11, 0.2, KE, (0, 0, 1), 'son', T=T); X.van(k, (-w / 2 - 0.02, 2.14, 0.04), (w / 2 + 0.02, 2.14, 0.04), 0.13, 0.18, KE, (0, 0, 1), 'son', T=T)
    k.add(lathe([(1.0, 0), (0, 0.45)], 20), 'son', '#c98f88', at((cx, 2.18, hd)) @ np.diag([r, 1, dz, 1.0]), vary=0)
    cuadi(k, mat_truoc(hd + 0.03, 0.2, 1.6), 0.98, 1.95, '#a8574f', KE, LANH, mat='son'); bac(k, 1.6, hd + 0.33, 1.4)
    for s in (-1, 1):  # cột kẹo xoắn
        p = np.array([1.6 + s * 0.74, 0.12, hd + 0.18]); k.add(lathe([(0.09, 0), (0.09, 2.2), (0, 2.2)], 10), 'men', '#efe2cf', at(p), vary=0); [k.add(X.ong([(cos(t + q) * 0.092, 0.05 + (t / 15) * 2.1, sin(t + q) * 0.092) for t in np.linspace(0, 15, 34)], 0.028, 4), 'men', '#c4776f', at(p), vary=0) for q in (0, pi)]
    # mái hiên vải sọc
    n = 15; ya, yb, za, zb = 3.04, 2.7, hd + 0.12, hd + 0.84; f = lambda x, v: (x * (1 + 0.03 * v), ya + (yb - ya) * v - 0.05 * sin(pi * v) + 0.015 * sin(x * 7) * v, za + (zb - za) * v)
    for i in range(n):
        x0, x1 = -hw - 0.1 + i * (2 * hw + 0.2) / n, -hw - 0.1 + (i + 1) * (2 * hw + 0.2) / n; c = '#c98a86' if i % 2 else '#ecdfca'; k.add(huong(grid(lambda u, v: f(x0 + (x1 - x0) * u, v), 1, 3), (0, 1, 0.5)), 'bao', c, vary=0.03); k.add(huong(grid(lambda u, v: (lambda p: (p[0], p[1] - v * (0.11 + 0.09 * sin(pi * u)), p[2] + 0.012))(f(x0 + (x1 - x0) * u, 1)), 3, 1), (0, 0, 1)), 'bao', c, vary=0.03)
    for s in (-1, 1): k.add(X.ong([(s * (hw + 0.1), 2.66, zb), (s * (hw + 0.1), 2.3, hd)], 0.03, 5), 'sat', SAT); k.add(huong(([(s * (hw + 0.1), ya, za), (s * (hw + 0.13), yb, zb), (s * (hw + 0.1), yb - 0.1, za)], [[0, 1, 2]]), (s, 0, 0)), 'bao', '#d9b3a6', vary=0)
    tuong3(k, w2, d2, Y1, Y2, TUONG); khung3(k, w2, d2, Y1, Y2, KH, (-0.9, 0.9), (), (0,), 0.18)
    for x in (-1.75, 0, 1.75): cuaso(k, mat_truoc(d2 + 0.03, 3.72, x), 0.86, 0.95, 2, 2, LANH, KE, 0.09, 'son', True, 0.16)
    cuaso(k, mat_phai(w2 + 0.03, 3.7, 1.1), 0.8, 0.95, 2, 2, LANH, KE, 0.09, 'son'); cuaso(k, mat_phai(hw + 0.03, 1.6, 0.0), 0.9, 1.0, 2, 2, LANH, KE, 0.09, 'son')
    # mái gập: dốc đứng rồi thoải
    P = [(d2 + 0.4, Y2 - 0.1), (d2 + 0.05, Y2 + 0.55), (d2 - 0.75, 6.75), (0.0, 7.85)]; Lx = w2 + 0.34
    for sg in (1, -1):
        X.lop_mat(k, lambda u, s: np.array([(u - 0.5) * 2 * Lx, 7.85 - (7.85 - 6.72) * s, sg * (d2 - 0.72) * s]), 3, 0.42, HONG, 0.06, gd=(0, 1, 0.5 * sg), chong=0.35)
        X.lop_mat(k, lambda u, s: np.array([(u - 0.5) * 2 * Lx, 6.78 + (Y2 - 0.12 - 6.78) * s, sg * (d2 - 0.75 + 1.15 * (0.5 * s + 0.5 * s ** 3))]), 6, 0.42, HONG, 0.06, gd=(0, 0.6, sg), chong=0.35)
    for s in (-1, 1): k.add(huong(([(s * w2, Y2 - 0.1, d2)] + [(s * w2, y, z * g) for g, L in ((1, P[1:]), (-1, P[2:0:-1])) for z, y in L] + [(s * w2, Y2 - 0.1, -d2)], [list(range(7))]), (s, 0, 0)), 'vua', TUONG, vary=0); [go_(k, (s * (Lx + 0.02), a[1], g * a[0]), (s * (Lx + 0.02), b[1], g * b[0]), 0.2, 0.08, KE, (1, 0, 0), 'son') for g in (-1, 1) for a, b in zip(P, P[1:])]
    cuaso(k, mat_phai(w2 + 0.03, 5.6), 0.9, 1.0, 2, 2, LANH, KE, 0.09, 'son'); go_(k, (-Lx - 0.05, 7.93, 0), (Lx + 0.05, 7.93, 0), 0.2, 0.13, KE, (0, 1, 0), 'son')
    T = at((0.0, 5.75, d2 + 0.12)); k.add(lathe([(0.5, -1.2), (0.5, 0.0)], 20), 'son', TUONG, T @ at((0, 0, 0), (pi / 2, 0, 0)), vary=0); k.add(lathe([(0.36, 0), (0, 0.002)], 20), 'den', LANH[0], T @ at((0, 0, 0.02), (pi / 2, 0, 0)), vary=0); k.add(X.vanh([(0.34, 0), (0.54, 0), (0.54, 0.12), (0.34, 0.12)], 22), 'son', KE, T @ at((0, 0, 0), (pi / 2, 0, 0))); [go_(k, a, b, 0.05, 0.05, KE, T=T, mat='son') for a, b in (((-0.36, 0, 0.04), (0.36, 0, 0.04)), ((0, -0.36, 0.04), (0, 0.36, 0.04)))]
    X.lop_mat(k, lambda u, s: np.array([-sin((u - 0.5) * 3.3) * 0.66, 5.75 + cos((u - 0.5) * 3.3) * 0.66, d2 + 0.32 - 1.2 * (1 - s)]), 3, 0.3, HONG, 0.05, gd=(0, 1, 0.3), chong=0.35)
    ong_da(k, (-1.7, 6.6, -0.6), 0.62, 1.95, ['#b98a72', '#a87a64', '#c49a80'], 1)
    B = bien_treo(k, (-2.35, 4.35, d2 + 0.1), 1.5, 1.05, 1.05, '#efe2cf', '#c4776f', True)  # viên kẹo xoắn
    k.add(ball((0.27, 0.22, 0.09), 3), 'men', '#cc6f7c', B, vary=0); [k.add(X.ong([(cos(t) * 0.05 * t * 0.6, sin(t) * 0.04 * t * 0.6, 0.09) for t in np.linspace(0.4, 6.5, 20)], 0.018, 4), 'men', '#fff3e2', B, vary=0)]
    for s in (-1, 1): k.add(([(s * 0.24, 0, 0.03), (s * 0.44, 0.16, 0.05), (s * 0.4, 0, 0.02), (s * 0.44, -0.16, 0.05)], [[0, 1, 2], [0, 2, 3], [2, 1, 0], [3, 2, 0]]), 'men', '#e39aa2', B, vary=0)
    return xong(k)


def tiem1_van():
    k = nhom('tiem1_van'); hd = AD; van_chan(k, mat_truoc(hd + 0.95, 1.45, -0.95), 1.7, 1.15, 3, z=0.12)
    for s in (-1, 1): van_chan(k, at((-0.95 + s * 1.08, 1.45, hd + 0.62), (0, s * 0.78, 0)), 0.7, 1.1, 2, z=0.12)
    van_chan(k, mat_truoc(hd + 0.05, 1.2, 1.6), 0.95, 1.95, 4); dong_cua(k, mat_truoc(hd + 0.42, 1.3, 1.6)); [van_chan(k, mat_truoc(hd + 0.23, 3.78, x), 0.85, 0.95, 2) for x in (-1.75, 0, 1.75)]; van_chan(k, mat_phai(AW + 0.05, 1.6, 0.0), 0.9, 1.0, 2); van_chan(k, mat_phai(AW + 0.22, 3.7, 1.1), 0.8, 0.95, 2); la_kho(k, -2.4, 2.4, hd + 0.9, hd + 1.7, 14); return xong(k)


BW, BD = 2.25, 2.1  # tiệm giỡn
TIM = ['#6d6086', '#62567a', '#7b6d93', '#574c6c', '#87799c']; CAM = '#c99468'


def tiem2():
    """Tiệm giỡn cũ: ba tầng xếp lệch, mái nhọn cong như mũ phù thủy, tím và cam bạc màu."""
    k = nhom('tiem2'); hw, hd = BW, BD; KH = '#67537f'
    da(k, mat_truoc(hd), 2 * hw, 0.45, 2, 8, bo=lambda x, y: abs(x - 0.95) < 0.6); da(k, mat_phai(hw), 2 * hd, 0.45, 2, 7); da(k, mat_trai(hw), 2 * hd, 0.45, 2, 7)
    tuong3(k, hw, hd, 0.3, 2.75, CAM); khung3(k, hw, hd, 0.35, 2.75, KH, (0.15,), (), (0,), 0.2, mat='son', duoi=False)
    cuadi(k, mat_truoc(hd + 0.03, 0.2, 0.98), 1.0, 1.95, '#5f8f86', KH, LANH, mat='son'); bac(k, 0.98, hd + 0.33, 1.4); cuaso(k, mat_truoc(hd + 0.03, 1.45, -1.05), 1.75, 1.35, 4, 3, LANH, KH, 0.13, 'son', True, 0.25); cuaso(k, mat_phai(hw + 0.03, 1.5, 0.1), 0.95, 1.1, 2, 3, LANH, KH, 0.1, 'son')
    # diềm mái giữa các tầng
    def diem(w, d, cx, y, ra=0.42, h=0.42, cols=TIM):
        X.lop_mat(k, lambda u, s: np.array([cx + (u - 0.5) * 2 * (w - 0.25 + (ra + 0.25) * s), y + h * (1 - s), d - 0.25 + (ra + 0.25) * s]), 2, 0.36, cols, 0.05, gd=(0, 1, 0.8), chong=0.35); X.lop_mat(k, lambda u, s: np.array([cx + w - 0.25 + (ra + 0.25) * s, y + h * (1 - s), (0.5 - u) * 2 * (d - 0.25 + (ra + 0.25) * s)]), 2, 0.36, cols, 0.05, gd=(0.8, 1, 0), chong=0.35); X.lop_mat(k, lambda u, s: np.array([cx - w + 0.25 - (ra + 0.25) * s, y + h * (1 - s), (u - 0.5) * 2 * (d - 0.25 + (ra + 0.25) * s)]), 2, 0.36, cols, 0.05, gd=(-0.8, 1, 0), chong=0.35)
    diem(hw, hd, 0, 2.62); c2 = 0.28; w2, d2 = 1.98, 1.85; tuong3(k, w2, d2, 2.7, 5.05, '#9587a6', cx=c2); khung3(k, w2, d2, 2.95, 5.05, '#b8733f', (), ((-1.85, 3.15, -1.15, 4.95), (1.85, 3.15, 1.15, 4.95)), (0,), 0.18, c2, 'son')
    T = at((c2, 4.05, d2 + 0.03)); k.add(lathe([(0.66, 0), (0, 0.002)], 26), 'den', LANH[0], T @ at((0, 0, 0.02), (pi / 2, 0, 0)), vary=0); k.add(X.vanh([(0.63, 0), (0.84, 0), (0.84, 0.14), (0.63, 0.14)], 26), 'son', '#c98a4e', T @ at((0, 0, 0), (pi / 2, 0, 0))); [go_(k, (cos(a) * 0.66, sin(a) * 0.66, 0.05), (-cos(a) * 0.66, -sin(a) * 0.66, 0.05), 0.06, 0.05, '#c98a4e', T=T, mat='son') for a in (0.5, 0.5 + pi / 3, 0.5 + 2 * pi / 3)]
    cuaso(k, mat_phai(c2 + w2 + 0.03, 4.0), 0.8, 1.0, 2, 2, LANH, '#b8733f', 0.1, 'son')
    diem(w2, d2, c2, 4.95); c3 = -0.12; w3, d3 = 1.5, 1.45; tuong3(k, w3, d3, 5.0, 6.75, CAM, cx=c3); khung3(k, w3, d3, 5.2, 6.75, KH, (), (), (), 0.17, c3, 'son'); [cuaso(k, mat_truoc(d3 + 0.03, 6.02, c3 + x), 0.72, 0.85, 2, 2, LANH, KH, 0.09, 'son') for x in (-0.68, 0.68)]; cuaso(k, mat_phai(c3 + w3 + 0.03, 6.0), 0.75, 0.85, 2, 2, LANH, KH, 0.09, 'son')
    for y, w, d, c in ((2.98, hw, hd, 0), (5.3, w2, d2, c2)): k.add(huong(grid(lambda u, v: (c + (u - 0.5) * 2 * (w - 0.2), y, (v - 0.5) * 2 * (d - 0.2)), 1, 1), (0, 1, 0)), 'son', '#54466c', vary=0)
    # mũ phù thủy: tiết diện vuông tròn, ngọn cong ngả sang phải
    def mu(u, s):
        a = -u * 2 * pi + pi / 4; g = (abs(cos(a)) ** 3.2 + abs(sin(a)) ** 3.2) ** (-1 / 3.2); r = 0.05 + (1.36 * s ** 1.5 + 0.55 * max(0, s - 0.72) ** 1.2 * 3.4) * (g if s > 0.3 else 1 + (g - 1) * s / 0.3); q = (1 - s) ** 2.6; return np.array([c3 + cos(a) * r + 1.15 * q, 6.55 + 3.95 * (1 - s) ** 0.95 - 0.75 * (1 - s) ** 6, sin(a) * r + 0.15 * q])
    n = 12; k.add(huong(grid(lambda u, v: mu(u, 0.02 + v * 0.98) - np.array([0, 0.05, 0]), 24, 9), (0, 0, 0.0001)), 'go', '#3c2f4a', vary=0)
    for i in range(n):
        s0, s1 = max(0.0, (i - 0.35) / n), (i + 1) / n; m = max(6, round(8 * (0.1 + 1.6 * s1) / 0.44)); tam = np.array([mu(0, s1), mu(0.5, s1)]).mean(0)
        for j in range(m):
            u0, u1 = (j + 0.5 * (i % 2) + 0.03) / m, (j + 0.5 * (i % 2) + 0.97) / m; a, b, c, d = mu(u0, s0), mu(u1, s0), mu(u1, s1 + rr(0.012)), mu(u0, s1 + rr(0.012)); g = (a + b + c + d) / 4; q = (g - tam) * [1, 0, 1]; q = q / max(1e-6, np.linalg.norm(q)) + np.array([0, 0.45, 0]); X.vien(k, a, b, c + q * 0.045, d + q * 0.045, 0.055, pick(TIM) if (i + 1) % 4 else pick(('#c07f4e', '#b37446')), gd=q)
    p = mu(0, 0.0); k.add(X.ong([tuple(mu(0, 0.0) - [0.05, 0.1, 0]), (p[0] + 0.12, p[1] - 0.02, p[2]), (p[0] + 0.25, p[1] - 0.2, p[2])], [0.09, 0.07, 0.03], 8), 'son', TIM[0]); k.add(ball((0.13, 0.13, 0.13), 2), 'vang', VANG, at((p[0] + 0.26, p[1] - 0.32, p[2])))
    B = bien_treo(k, (-1.55, 4.85, d2 + 0.1), 1.75, 1.2, 1.15, '#e6c88e', '#67537f')  # mũ hề ba chỏm gắn chuông
    k.add(beam(0.72, 0.14, 0.07, 0.03, 2), 'men', '#e3b23c', B @ at((0, -0.32, 0.02)), vary=0)
    for P_, c in (([(-0.18, -0.26), (-0.34, 0.12), (-0.5, 0.12), (-0.52, -0.06)], '#7a5fa0'), ([(0.18, -0.26), (0.34, 0.12), (0.5, 0.12), (0.52, -0.06)], '#4f9a86'), ([(0, -0.26), (0.0, 0.1), (0.04, 0.3), (0.16, 0.4)], '#d5713a')): q = X.muot([(x, y, 0.05) for x, y in P_], 4); k.add(X.ong(q, np.linspace(0.19, 0.035, len(q)), 9), 'men', c, B, vary=0); k.add(ball((0.075, 0.075, 0.06), 2), 'vang', '#f2c04a', B @ at((*P_[-1], 0.05)))
    ong_da(k, (-1.5, 4.7, -0.9), 0.55, 2.6, ['#a8735a', '#96634c', '#b5826a'], 1); return xong(k)


def tiem2_van():
    k = nhom('tiem2_van'); hd = BD; van_chan(k, mat_truoc(hd + 0.05, 1.5, -1.05), 1.75, 1.4, 4); van_chan(k, mat_truoc(hd + 0.05, 1.2, 0.98), 1.0, 1.95, 4); dong_cua(k, mat_truoc(hd + 0.42, 1.45, 0.98)); van_chan(k, mat_phai(BW + 0.05, 1.5, 0.1), 0.95, 1.1, 2); van_chan(k, mat_truoc(1.9, 4.05, 0.28), 1.3, 1.3, 3); van_chan(k, mat_phai(2.3, 4.0), 0.8, 1.0, 2); [van_chan(k, mat_truoc(1.5, 6.02, -0.12 + x), 0.7, 0.85, 2) for x in (-0.68, 0.68)]; leo(k, -BW + 0.1, 2.4, hd + 0.12, 20); la_kho(k, -2, 2, hd + 0.4, hd + 1.1, 12); return xong(k)


CW, CD = 2.2, 2.35  # tiệm sách
REU = ['#4c5a4e', '#435046', '#58675a', '#3c4840', '#66745f']


def tiem3():
    """Tiệm sách cũ: hẹp, xanh lá sẫm, ô cửa lồi hai tầng, đầu hồi dốc đứng nghiêng hẳn về một bên."""
    k = nhom('tiem3'); hw, hd = CW, CD; XA, KE, TUONG = '#3f6349', '#c9a55c', '#d3c5a0'; Y1, Y2, YN = 2.75, 5.0, 8.85; S = lambda a, b, w=0.12, t=0.1, c=XA, T=None: go_(k, a, b, w, t, c, mat='son', T=T)
    da(k, mat_truoc(hd), 2 * hw, 0.4, 2, 8, bo=lambda x, y: abs(x + 1.25) < 0.6); da(k, mat_phai(hw), 2 * hd, 0.4, 2, 8); da(k, mat_trai(hw), 2 * hd, 0.4, 2, 8); tuong3(k, hw, hd, 0.3, Y1, '#4a6e53', 'son'); tuong3(k, hw + 0.1, hd + 0.1, Y1, Y2, TUONG); khung3(k, hw + 0.1, hd + 0.1, Y1, Y2, '#54432e', (-0.45,), ((-2.1, Y1 + 0.2, -1.8, Y2 - 0.2),), (0,), 0.19)
    for s in (-1, 1): S((s * hw, 0.35, hd + 0.04), (s * hw, Y1, hd + 0.04), 0.24, 0.16)
    S((-hw - 0.1, Y1 - 0.12, hd + 0.08), (hw + 0.1, Y1 - 0.12, hd + 0.08), 0.26, 0.2); S((-hw, Y1 - 0.12, hd + 0.19), (hw, Y1 - 0.12, hd + 0.19), 0.05, 0.03, KE)
    cuadi(k, mat_truoc(hd + 0.03, 0.2, -1.25), 0.95, 1.95, '#7a3b2c', XA, LANH, mat='son'); bac(k, -1.25, hd + 0.33, 1.35); cuaso(k, mat_truoc(hd + 0.13, 3.9, -1.28), 0.85, 1.15, 2, 3, LANH, XA, 0.1, 'son')
    # ô cửa lồi ba mặt chạy suốt hai tầng
    x0, x1, dz = -0.25, 2.05, 0.75; za, zb = hd, hd + dz; F = (((x0, za), (x0 + 0.5, zb)), ((x0 + 0.5, zb), (x1 - 0.5, zb)), ((x1 - 0.5, zb), (x1, za)))
    for (ax, az), (bx, bz) in F:
        T = X.truc(((ax + bx) / 2, 0, (az + bz) / 2), (bx - ax, 0, bz - az), (0, 1, 0)); w = math.hypot(bx - ax, bz - az); m = 3 if w > 1 else 2
        for y0, y1 in ((0.0, 0.7), (2.3, 3.2)): k.add(beam(w, y1 - y0, 0.1, 0.012, 1), 'son', XA, T @ at((0, (y0 + y1) / 2, 0)), vary=0.03); k.add(beam(w * 0.74, (y1 - y0) * 0.55, 0.03, 0.01, 1), 'son', '#54805f', T @ at((0, (y0 + y1) / 2, 0.055)), vary=0.03)
        cuaso(k, T @ at((0, 1.5, -0.02)), w - 0.1, 1.4, m, 4, LANH, XA, 0.07, 'son', False); cuaso(k, T @ at((0, 3.95, -0.02)), w - 0.1, 1.3, m, 4, LANH, XA, 0.07, 'son', False)
        for y, h in ((0.74, 0.1), (2.26, 0.12), (3.24, 0.1), (4.66, 0.14)): S((-w / 2 - 0.03, y, 0.04), (w / 2 + 0.03, y, 0.04), h, 0.18, KE if h == 0.1 else XA, T)
    cx = (x0 + x1) / 2; G = [(x0 - 0.12, za), (x0 + 0.42, zb + 0.16), (x1 - 0.42, zb + 0.16), (x1 + 0.12, za)]
    for a, b in zip(G, G[1:]): a_, b_ = np.array([a[0], 4.72, a[1]]), np.array([b[0], 4.72, b[1]]); t0, t1 = (np.array([cx + (0.28 if q[0] > cx else -0.28), 5.5, za + (0.3 if q[1] > za + 0.1 else 0.0)]) for q in (a, b)); m = (a_ + b_) / 2 - [cx, 4.72, za]; X.lop_mat(k, lambda u, s: (t0 + (t1 - t0) * u) * (1 - s) + (a_ + (b_ - a_) * u) * s, 3, 0.32, ['#8a6a3c', '#7c5e34', '#987846'], 0.05, gd=(m[0], 0.9, m[2]), chong=0.35)
    # đầu hồi trước
    w2, d2 = hw + 0.1, hd + 0.1; tam_giac(k, w2, Y2, YN - 0.1, d2 + 0.01, TUONG); KG = '#54432e'; go_(k, (-1.32, 6.75, d2 + 0.04), (1.32, 6.75, d2 + 0.04), 0.17, 0.1, KG); go_(k, (0, 6.75, d2 + 0.04), (0, YN - 0.2, d2 + 0.04), 0.17, 0.1, KG); [go_(k, (s * 1.5, Y2 + 0.1, d2 + 0.03), (s * 0.8, 6.7, d2 + 0.03), 0.14, 0.08, KG) for s in (-1, 1)]; cuaso(k, mat_truoc(d2 + 0.04, 6.05), 0.75, 0.9, 2, 2, LANH, XA, 0.09, 'son')
    mai_hoi2(k, (0, YN, d2 + 0.45), (0, YN, -d2 - 0.15), w2, YN - Y2, 0.36, 9, 0.44, REU, '#5f4a30', 0.065, False, 0.22)
    cuaso(k, mat_phai(hw + 0.03, 1.55, 0.2), 0.9, 1.15, 2, 3, LANH, XA, 0.1, 'son'); [cuaso(k, mat_phai(w2 + 0.03, 3.9, z), 0.8, 1.1, 2, 3, LANH, XA, 0.1, 'son') for z in (-1.2, 1.2)]; ong_da(k, (1.15, 7.1, -0.9), 0.72, 2.25, ['#a08d78', '#8f7d69', '#b09c86'], 2)
    B = bien_treo(k, (-1.55, 5.0, d2 + 0.1), 1.6, 1.2, 0.95, '#33503c', '#c9a55c')  # cuốn sách mở
    for s in (-1, 1):
        k.add(beam(0.48, 0.62, 0.03, 0.01, 1), 'bao', '#7a2f26', B @ at((s * 0.25, 0, 0.0), (0, -s * 0.12, 0)), vary=0); k.add(huong(grid(lambda u, v: (s * u * 0.44, (v - 0.5) * 0.54, 0.05 + 0.07 * sin(u * 2.4)), 5, 1), (0, 0, 1)), 'bao', '#f7ecd0', B, vary=0); [k.add(beam(0.27 - 0.06 * (i == 3), 0.025, 0.01, 0, 1), 'bao', '#8a6a48', B @ at((s * 0.24, 0.16 - i * 0.1, 0.118)), vary=0) for i in range(4)]
    return xong(k)


def tiem3_van():
    k = nhom('tiem3_van'); hd = CD; van_chan(k, mat_truoc(hd + 0.75, 1.5, 0.9), 1.4, 1.4, 4, z=0.12); van_chan(k, mat_truoc(hd + 0.75, 3.95, 0.9), 1.4, 1.3, 3, z=0.12); van_chan(k, mat_truoc(hd + 0.05, 1.2, -1.25), 0.95, 1.95, 4); dong_cua(k, mat_truoc(hd + 0.42, 1.45, -1.25)); van_chan(k, mat_truoc(hd + 0.13, 3.9, -1.28), 0.85, 1.15, 2); van_chan(k, mat_truoc(hd + 0.13, 6.05), 0.75, 0.9, 2); van_chan(k, mat_phai(CW + 0.05, 1.55, 0.2), 0.9, 1.15, 2); [van_chan(k, mat_phai(CW + 0.14, 3.9, z), 0.8, 1.1, 2) for z in (-1.2, 1.2)]
    for y, s in ((0.02, 0), (0.14, 0.4), (0.25, -0.3)): k.add(beam(0.52, 0.11, 0.38, 0.015, 1), 'bao', pick(('#7a3b2c', '#3f5f7a', '#8a6a3c')), at((1.5, y + 0.05, hd + 1.15), (0, s, 0))); k.add(beam(0.49, 0.075, 0.385, 0.0, 1), 'bao', '#efe2c4', at((1.515, y + 0.05, hd + 1.155), (0, s, 0)), vary=0)
    leo(k, CW - 0.05, 4.6, hd + 0.2, 30); la_kho(k, -1.8, 2, hd + 0.9, hd + 1.4, 10); return xong(k)


DW, DD = 3.35, 2.5  # tiệm áo
XAM = ['#6b7f93', '#60748a', '#788da1', '#566a7e', '#8599ab']


def tiem4():
    """Tiệm áo cũ: rộng và thấp, ván xanh dương bạc màu, mái bốn dốc, ba cửa mái, hai tủ kính lớn."""
    k = nhom('tiem4'); hw, hd = DW, DD; VAN = ['#7f9db4', '#7593ab', '#8aa8be', '#6e8ba2']; KE = '#e9e0cc'; Y1 = 4.15
    for T, w, m, bo in ((mat_truoc(hd), 2 * hw, 12, lambda x, y: abs(x) < 0.7), (mat_phai(hw), 2 * hd, 9, None), (mat_trai(hw), 2 * hd, 9, None)): da(k, T, w, 0.45, 2, m, bo=bo); op_ngang(k, T @ at((0, 0.42, 0.0)), w, Y1 - 0.42, 12, VAN, 0.04); k.add(huong(grid(lambda u, v: ((u - 0.5) * w, 0.4 + v * (Y1 - 0.4), -0.03), 1, 1), (0, 0, 1)), 'son', '#6e8ba2', T, vary=0)
    khung3(k, hw, hd, 0.4, Y1, KE, (), (), (), 0.22, mat='son', duoi=False)
    for x in (-2.0, 2.0): cuaso(k, mat_truoc(hd + 0.1, 1.55, x), 1.75, 1.5, 3, 2, LANH, KE, 0.15, 'son', True, 0.32); go_(k, (x - 0.82, 0.32, hd + 0.12), (x + 0.82, 0.32, hd + 0.12), 0.2, 0.06, '#5b7890', mat='son')
    for q in (-1, 1): go_(k, (q * 0.86, 0.3, hd + 0.12), (q * 0.86, 2.85, hd + 0.12), 0.26, 0.2, KE, mat='son')
    cuadi(k, mat_truoc(hd + 0.05, 0.2, 0), 1.1, 2.0, '#3f5f80', KE, LANH, mat='son'); bac(k, 0, hd + 0.36, 1.7); k.add(huong(([(cos(a) * 1.05, 2.62 + sin(a) * 0.62, hd + 0.2) for a in np.linspace(0, pi, 13)], [list(range(13))]), (0, 0, 1)), 'son', '#5b7890', vary=0); X.uon(k, [(cos(a) * 1.05, 2.62 + sin(a) * 0.62, hd + 0.24) for a in np.linspace(0, pi, 11)], 0.16, 0.24, KE, (0, 0, 1), 'son'); go_(k, (-1.15, 2.6, hd + 0.2), (1.15, 2.6, hd + 0.2), 0.16, 0.28, KE, mat='son'); [go_(k, (cos(a) * 0.12, 2.68 + sin(a) * 0.1, hd + 0.22), (cos(a) * 0.95, 2.62 + sin(a) * 0.55, hd + 0.22), 0.06, 0.05, KE, mat='son') for a in (0.5, 1.05, pi / 2, pi - 1.05, pi - 0.5)]
    for x in (-2.55, -1.45, 1.45, 2.55): cuaso(k, mat_truoc(hd + 0.06, 3.35, x), 0.66, 0.8, 2, 2, LANH, KE, 0.09, 'son')
    cuaso(k, mat_phai(hw + 0.06, 1.6, 0.3), 1.1, 1.2, 2, 2, LANH, KE, 0.12, 'son'); [cuaso(k, mat_phai(hw + 0.06, 3.3, z), 0.66, 0.8, 2, 2, LANH, KE, 0.09, 'son') for z in (-1.0, 1.2)]
    ra = 0.5; y = Y1 - 0.1; yn = 7.35; tx = 1.55; E = [(-hw - ra, y, hd + ra), (hw + ra, y, hd + ra), (hw + ra, y, -hd - ra), (-hw - ra, y, -hd - ra)]; Tt = [(-tx, yn, 0.06), (tx, yn, 0.06), (tx, yn, -0.06), (-tx, yn, -0.06)]; H.mai4(k, E, Tt, 9, 0.46, XAM, (1, 1, 1, 1), 0.065, True, 0.14); go_(k, (-tx - 0.15, yn + 0.08, 0), (tx + 0.15, yn + 0.08, 0), 0.24, 0.14, KE, (0, 1, 0), 'son')
    for s in (-1, 1): k.add(lathe([(0.1, 0), (0.07, 0.12), (0.13, 0.22), (0.1, 0.34), (0.02, 0.6), (0, 0.62)], 12), 'vang', VANG, at((s * tx, yn + 0.1, 0)))
    go_(k, (-hw - ra, y - 0.06, hd + ra - 0.05), (hw + ra, y - 0.06, hd + ra - 0.05), 0.13, 0.12, KE, mat='son'); go_(k, (hw + ra - 0.05, y - 0.06, -hd - ra), (hw + ra - 0.05, y - 0.06, hd + ra), 0.13, 0.12, KE, (1, 0, 0), 'son')
    for x, z, y0 in ((-1.95, 2.05, 4.78), (0, 2.0, 4.85), (1.95, 2.05, 4.78)): cua_mai(k, x, z, y0, 0.56, 0.8, 0.62, 1.35, XAM, '#8aa8be', KE, LANH, 3, 0.34)
    ong_da(k, (2.1, 5.4, -1.0), 0.72, 2.35, ['#a39a8c', '#94897b', '#b3a99a'], 2)
    B = bien_treo(k, (-2.75, 3.95, hd + 0.35), 1.65, 1.2, 1.25, '#e9dfc6', '#4f6f92')  # áo chùng xanh
    V = [(-0.13, 0.42), (0.13, 0.42), (0.24, 0.36), (0.5, 0.0), (0.33, -0.12), (0.2, 0.05), (0.34, -0.46), (-0.34, -0.46), (-0.2, 0.05), (-0.33, -0.12), (-0.5, 0.0), (-0.24, 0.36)]; k.add(huong(([(x, y_, 0.03) for x, y_ in V], [[0, 1, 2, 5, 8, 11], [2, 3, 4, 5], [11, 8, 9, 10], [5, 6, 7, 8]]), (0, 0, 1)), 'bao', '#3f5f9a', B, vary=0); [k.add(X.ong([(x, y_, 0.035) for x, y_ in q], 0.022, 5), 'bao', '#28406e', B, vary=0) for q in ([(0, 0.4), (0, -0.46)], [(-0.36, -0.44), (0.36, -0.44)], [(-0.2, 0.05), (0.2, 0.05)])]; M.sao(k, B @ at((0.16, 0.2, 0.05)), 0.09, '#f0c04a')
    return xong(k)


def tiem4_van():
    k = nhom('tiem4_van'); hd = DD; [van_chan(k, mat_truoc(hd + 0.12, 1.65, x), 1.75, 1.7, 4) for x in (-2.0, 2.0)]; van_chan(k, mat_truoc(hd + 0.07, 1.2, 0), 1.1, 1.95, 4); dong_cua(k, mat_truoc(hd + 0.45, 1.45, 0)); [van_chan(k, mat_truoc(hd + 0.08, 3.35, x), 0.66, 0.8, 2) for x in (-2.55, -1.45, 1.45, 2.55)]; van_chan(k, mat_phai(DW + 0.08, 1.6, 0.3), 1.1, 1.2, 3); [van_chan(k, mat_phai(DW + 0.08, 3.3, z), 0.66, 0.8, 2) for z in (-1.0, 1.2)]
    [van_chan(k, mat_truoc(z + 0.03, y, x), 0.6, 0.6, 1) for x, z, y in ((-1.95, 2.05, 5.2), (1.95, 2.05, 5.2))]; leo(k, DW - 0.1, 3.2, hd + 0.16, 24); la_kho(k, -3, 3, hd + 0.5, hd + 1.2, 16); return xong(k)


# ---- đồ phố
def lo():
    """Lò Floo của làng: vòm đá đứng riêng, lòng lò trống và tối, ống khói thấp lợp đá đen."""
    k = nhom('lo'); hw, hd = 1.5, 0.62; bo = lambda x, y: abs(x) < 0.82 and y < 1.45 + math.sqrt(max(0, 0.82 ** 2 - x * x)) * 0.8
    k.add(ball((1.95, 0.16, 1.15), 3, 0.32, 0.03), 'dasach', '#a29a8a', at((0, 0.05, 0.25))); da(k, at((0, 0.15, hd)), 2 * hw, 2.55, 8, 7, bo=bo, day=0.2, lot=False)
    for s in (-1, 1): da(k, at((s * hw, 0.15, 0), (0, s * pi / 2, 0)), 2 * hd, 2.55, 8, 3, day=0.2)
    for x0, x1 in zip(np.linspace(-hw, hw, 21), np.linspace(-hw, hw, 21)[1:]): y0, y1 = (1.6 + math.sqrt(max(0, 1 - (x / 0.8) ** 2)) * 0.72 if abs(x) <= 0.8 and abs((x0 + x1) / 2) < 0.8 else 0.15 for x in (x0, x1)); k.add(huong(([(x0, y0, hd - 0.02), (x1, y1, hd - 0.02), (x1, 2.7, hd - 0.02), (x0, 2.7, hd - 0.02)], [[0, 1, 2, 3]]), (0, 0, 1)), 'dasach', '#857d6d', vary=0)
    W = [(-0.8, 0.0)] + [(cos(pi - i / 8 * pi) * 0.8, 1.45 + sin(i / 8 * pi) * 0.72) for i in range(9)] + [(0.8, 0.0)]  # lòng lò: vách bên, đáy sau, sàn
    for a, b in zip(W, W[1:]): m = np.array([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.9]); k.add(huong(([(a[0], a[1] + 0.15, hd + 0.02), (b[0], b[1] + 0.15, hd + 0.02), (b[0] * 0.92, b[1] * 0.97 + 0.15, -hd + 0.1), (a[0] * 0.92, a[1] * 0.97 + 0.15, -hd + 0.1)], [[0, 1, 2, 3]]), (-m[0], -m[1], 0)), 'ho', '#33291f', vary=0)
    k.add(huong(([(x * 0.94, y * 0.98 + 0.15, -hd + 0.1) for x, y in W], [list(range(len(W)))]), (0, 0, 1)), 'ho', '#2a211a', vary=0); k.add(huong(grid(lambda u, v: ((u - 0.5) * 1.6, 0.225, -hd + v * 2 * hd), 2, 2), (0, 1, 0)), 'ho', '#4a4038', vary=0)
    for i in range(9): a = (i + 0.5) / 9 * pi; k.add(ball((0.19, 0.17, 0.2), 2, 0.5, 0.05), 'dasach', '#cfc7b4' if i == 4 else pick(('#c2baa8', '#b5ad9b')), at((cos(a) * 0.95, 1.6 + sin(a) * 0.87, hd + 0.06), (0, 0, a + pi / 2)) @ at((0, 0, 0), (0, 0, 0), 1.25 if i == 4 else 1))
    for s in (-1, 1): [k.add(ball((0.18, 0.2, 0.2), 2, 0.48, 0.05), 'dasach', pick(('#c2baa8', '#b5ad9b')), at((s * 0.98, 0.35 + j * 0.4, hd + 0.06))) for j in range(4)]
    k.add(ball((1.8, 0.12, 0.86), 3, 0.3, 0.03), 'dasach', '#c4bcaa', at((0, 2.78, 0.06))); da(k, at((0, 2.86, 0.42)), 1.9, 1.35, 4, 5, day=0.16); [da(k, at((s * 0.95, 2.86, 0), (0, s * pi / 2, 0)), 0.84, 1.35, 4, 2, day=0.16) for s in (-1, 1)]
    mai_hoi2(k, (1.15, 4.95, 0), (-1.15, 4.95, 0), 0.5, 0.8, 0.16, 3, 0.34, DEN_XAM, '#7a4826', 0.055, True, 0.13); [k.add(huong(([(s * 0.95, 4.15, -0.5), (s * 0.95, 4.15, 0.5), (s * 0.95, 4.87, 0)], [[0, 1, 2]]), (s, 0, 0)), 'vua', '#cdbf9e', vary=0) for s in (-1, 1)]
    # hũ bột Floo trên bệ, biển FLOO, đèn
    k.add(lathe([(0.1, 0), (0.17, 0.08), (0.18, 0.2), (0.11, 0.3), (0.14, 0.34), (0.1, 0.34), (0.08, 0.3), (0, 0.29)], 16), 'men', '#3f8f6a', at((1.25, 2.88, 0.55))); k.add(ball((0.09, 0.05, 0.09), 2), 'bao', '#6fd08a', at((1.25, 3.19, 0.55)))
    bang(k, at((-0.05, 3.3, 0.66), (-0.24, 0, 0)), 1.4, 0.58, 'FLOO', '#2f5a48', '#ffe2a0'); X.den_long(k, at((-1.36, 3.12, 0.55)), 1.3); return xong(k)


def den():
    k = nhom('den'); k.add(lathe([(0.24, 0), (0.24, 0.1), (0.17, 0.16), (0.15, 0.5), (0.1, 0.58), (0.075, 0.7), (0.06, 1.6), (0.055, 2.6), (0.09, 2.64), (0.09, 2.72), (0.05, 2.78)], 12), 'sat', SAT); k.add(ball((0.3, 0.07, 0.3), 2, 0.6, 0.05), 'dasach', '#aaa392', at((0, 0.03, 0)))
    for s in (-1, 1): k.add(X.ong(X.muot([(0, 2.35, 0), (s * 0.24, 2.42, 0), (s * 0.3, 2.62, 0), (s * 0.18, 2.7, 0)], 4), 0.022, 6), 'sat', SAT)
    X.den_long(k, at((0, 3.17, 0)), 2.35, '#4a474c', '#ffc75a'); k.add(ball((0.05, 0.08, 0.05), 2), 'vang', VANG, at((0, 3.83, 0))); return xong(k)


def ghe():
    k = nhom('ghe')
    for i in range(4): go_(k, (-0.95, 0.5, 0.26 - i * 0.16), (0.95, 0.5, 0.26 - i * 0.16), 0.145, 0.06, pick(X.VAN), (0, 1, 0))
    for i in range(3): go_(k, (-0.95, 0.72 + i * 0.19, -0.33 - i * 0.045), (0.95, 0.72 + i * 0.19, -0.33 - i * 0.045), 0.155, 0.055, pick(X.VAN), (0, 0.2, 1))
    for s in (-1, 1): x = s * 0.78; k.add(X.ong(X.muot([(x, 0, 0.32), (x, 0.44, 0.26), (x, 0.45, -0.2), (x, 0.7, -0.38), (x, 1.2, -0.5)], 4), 0.034, 7), 'sat', SAT); k.add(X.ong([(x, 0, -0.42), (x, 0.45, -0.22)], 0.034, 7), 'sat', SAT); k.add(X.ong(X.muot([(x, 0.46, 0.26), (x, 0.74, 0.3), (x, 0.78, 0.1), (x, 0.76, -0.38)], 4), 0.028, 7), 'sat', SAT)
    return xong(k)


def bien():
    """Cột tên làng: bảng HOGSMEADE có mái nhỏ, hai mũi tên bên dưới."""
    k = nhom('bien')
    for s in (-1, 1): X.tru(k, (s * 1.62, 0, 0), 0.2, 3.3, '#8a5a30', None, 0.1); k.add(ball((0.3, 0.13, 0.28), 2, 0.6, 0.08), 'dasach', '#a9a294', at((s * 1.62, 0.03, 0)))
    bang(k, at((0, 2.14, 0.1), (-0.3, 0, 0.015)), 3.1, 0.82, 'HOGSMEADE', '#3a2a20', '#ffdf9a', '#b4762f', 0.46); go_(k, (-1.75, 3.22, -0.05), (1.75, 3.22, -0.05), 0.14, 0.14, '#8a5a30', (0, 1, 0))
    mai_hoi2(k, (1.95, 3.62, -0.08), (-1.95, 3.62, -0.08), 0.3, 0.34, 0.08, 2, 0.36, DEN_XAM, '#8a5a30', 0.05, True, 0.11)
    for x, y, a, s in ((-0.74, 1.19, 0.05, -1), (0.76, 1.13, -0.04, 1)): T = at((x, y, 0.16), (-0.3, 0, a)); k.add(huong(([(s * u, v, 0.03) for u, v in ((-0.64, -0.2), (0.46, -0.2), (0.74, 0), (0.46, 0.2), (-0.64, 0.2))], [[0, 1, 2, 3, 4]]), (0, 0, 1)), 'go', '#c99a5c', T, vary=0); chu(k, T @ at((-s * 0.08, 0, 0.03)), 'BƯU CỤC' if s > 0 else 'QUÁN', 0.2, '#4a2a18', 'son', 0.008, 0.88)
    go_(k, (-1.62, 1.18, 0.04), (1.62, 1.18, 0.04), 0.09, 0.07, '#8a5a30'); return xong(k)


def thung():
    k = nhom('thung')
    def hom(p, a, s, c):
        T = at(p, (0, a, 0)); k.add(beam(s * 0.94, s * 0.94, s * 0.94, 0.0, 1), 'go', '#6d4526', T @ at((0, s / 2, 0)), vary=0)
        for q in range(3):
            for i in range(4): k.add(beam(s, s / 4 - 0.012, 0.05, 0.012, 1), 'go', pick(c), T @ at((0, 0, 0), (0, (q - 1) * pi / 2, 0)) @ at((0, (i + 0.5) * s / 4, s / 2 - 0.02)))
            [go_(k, (x * (s / 2 - 0.05), 0, s / 2 + 0.02), (x * (s / 2 - 0.05), s, s / 2 + 0.02), 0.1, 0.04, SAM, T=T @ at((0, 0, 0), (0, (q - 1) * pi / 2, 0))) for x in (-1, 1)]
        for i in range(4): k.add(beam(s + 0.04, s / 4 - 0.01, 0.05, 0.012, 1), 'go', pick(c), T @ at((0, s + 0.01, -s / 2 + (i + 0.5) * s / 4), (pi / 2, 0, 0)))
    hom((-0.45, 0, -0.1), 0.15, 0.78, X.VAN); hom((-0.4, 0.8, -0.12), -0.25, 0.56, ('#c99a5c', '#bd8c4e', '#d0a468')); hom((0.25, 0, 0.5), -0.35, 0.5, ('#c99a5c', '#bd8c4e')); thung_go(k, at((0.5, 0, -0.2)), 0.38, 0.95); return xong(k)


def tuong():
    k = nhom('tuong'); L, h = 4.05, 0.78; da(k, at((0, 0, 0.2)), L, h, 3, 9, H.DAX, 0.22); da(k, at((0, 0, -0.2), (0, pi, 0)), L, h, 3, 9, H.DAX, 0.22); [da(k, at((s * L / 2, 0, 0), (0, s * pi / 2, 0)), 0.4, h, 3, 1, H.DAX, 0.2) for s in (-1, 1)]
    for i in range(8): k.add(ball((0.275, 0.085, 0.36), 2, 0.45, 0.06), 'dasach', pick(('#c0b8a6', '#b5ac9a', '#a9a08f')), at((-L / 2 + (i + 0.5) * L / 8, h + 0.05 + rr(0.03), 0), (rr(0.06), rr(0.1), rr(0.06))))
    for x in (-1.7, -0.4, 1.2): X.khom(k, (x, 0, 0.42), 9, 0.26); X.khom(k, (x + 0.25, 0, 0.45), 6, 0.18)
    return xong(k)


def cay():
    """Cây sồi trụi lá mùa đông."""
    k = nhom('cay'); VO = '#75604c'; k.add(X.ong(X.muot([(0, -0.05, 0), (0.05, 0.8, 0.02), (-0.06, 1.7, 0), (0.08, 2.5, 0.04)], 4), np.linspace(0.34, 0.2, 13), 10, 0.16, 1.4), 'go', VO, vary=0.02)
    for i in range(6): a = i * 1.05; k.add(X.ong([(cos(a) * 0.16, 0.42, sin(a) * 0.16), (cos(a) * 0.38, 0.1, sin(a) * 0.38), (cos(a + 0.2) * 0.62, -0.03, sin(a + 0.2) * 0.62)], [0.15, 0.11, 0.04], 7), 'go', VO, vary=0.04)
    def nhanh(p, d, L, r, t):
        d = d / np.linalg.norm(d); q = p + d * L * 0.5 + np.array([rr(0.2), 0.06, rr(0.2)]) * L; e = p + d * L + np.array([rr(0.25), 0.16, rr(0.25)]) * L; k.add(X.ong([p, q, e], [r, r * 0.72, r * 0.42], 6 if t else 5), 'go', pick((VO, '#6b5744', '#806a55')), vary=0.04)
        if t: [nhanh(o, d + np.array([cos(a), 0.35 + rr(0.5), sin(a)]) * 0.8, L * (0.62 + rr(0.15)), r * 0.5, t - 1) for o, a in ((q, rr(6)), (e, rr(6)), (e, rr(6)))]
    for a, y, L in ((0.3, 2.2, 1.5), (1.6, 2.45, 1.6), (2.8, 1.95, 1.5), (4.0, 2.4, 1.45), (5.2, 2.1, 1.6)): nhanh(np.array([0.03, y, 0.02]), np.array([cos(a), 0.95, sin(a)]), L, 0.13, 2)
    return xong(k)


def cao_doi(x, z):
    """Cao độ đồi theo tọa độ phố; khớp với caoDoi trong src/hogduong.js."""
    m = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(min(1, max(0, (v - a) / (b - a)))); s, t = m(-14.5, -25, z), m(-25, -44, z)
    return s * (1.2 + 0.8 * sin(x * 0.085 + 0.8) + 0.55 * sin(x * 0.19 + z * 0.2)) + t * (1.8 + 1.5 * sin(x * 0.07 + 2.2) + 0.9 * sin(x * 0.16 - z * 0.1))


def nui():
    """Sườn đồi sau phố, chỉ có khối; cỏ, lối mòn, khoảnh đất do chất liệu mặt đất tô (src/hogduong.js), rừng do code trồng."""
    k = nhom('nui'); k.add(huong(grid(lambda u, v: (lambda x, z: (x, cao_doi(x, z) - 0.04 - 0.3 * max(0, z + 14.8), z + 21))((u - 0.5) * 120, -14.4 - 46 * v ** 1.15), 46, 20), (0, 1, 0)), 'ho', '#7f8a55', vary=0); return xong(k)


LAU = (-12.6, -23.4)  # chỗ lâu đài trên phố


def lau_dai():
    """Bóng lâu đài Hogwarts trên mỏm đá, nhỏ và nhạt để trông như ở rất xa; cửa sổ thắp đèn ban đêm."""
    k = nhom('lau_dai'); CO = 0.8; y0 = -0.1; T0 = k.T; k.T = T0 @ at((0, cao_doi(*LAU), 0), (0, 0, 0), CO); DA_, DA2, MAI_ = ('#c6b89f', '#b7a990', '#d0c3ab'), '#a89c88', ('#46618f', '#3d5683', '#52709c')
    for x, z, rx, h, rz in ((0, 0, 4.3, 2.3, 2.6), (-2.6, 0.7, 2.6, 1.5, 1.9), (2.8, 0.9, 2.4, 1.3, 1.8), (0.4, 1.9, 2.6, 0.9, 1.4)):  # mỏm đá: vách dựng, mặt trên phẳng
        n = 11; o = R.random() * 6; V = [(cos(i / n * 2 * pi) * rx * q * (1 + 0.16 * nz((cos(i / n * 6.283) * 2 + o, sin(i / n * 6.283) * 2, q * 3))), h * y, sin(i / n * 2 * pi) * rz * q * (1 + 0.16 * nz((cos(i / n * 6.283) * 2 + o, sin(i / n * 6.283) * 2, q * 3 + 5)))) for q, y in ((1.0, -0.35), (0.86, 0.4), (0.74, 0.86), (0.6, 1.0)) for i in range(n)]; F = [[a * n + (i + 1) % n, a * n + i, (a + 1) * n + i, (a + 1) * n + (i + 1) % n] for a in range(3) for i in range(n)] + [[3 * n + i for i in range(n)][::-1]]; k.add((V, F), 'da', pick(('#8b8676', '#969080')), at((x, y0, z)))
    S_ = lambda x, y, z, a=0.0: k.add(huong(([(-0.055, -0.13, 0), (0.055, -0.13, 0), (0.055, 0.07, 0), (0, 0.14, 0), (-0.055, 0.07, 0)], [[0, 1, 2, 3, 4]]), (0, 0, 1)), 'den', LANH[0], at((x + sin(a) * 0, y, z), (0, a, 0)), vary=0)
    def thap(x, z, r, y1, h, mai=1.5, cs=2):
        """Tháp tròn, vành nhô, mái nhọn, cửa sổ quay về phố."""
        k.add(lathe([(r * 1.06, 0), (r, 0.5), (r, h - 0.26), (r * 1.22, h - 0.1), (r * 1.22, h + 0.06)], 10), 'da', pick(DA_), at((x, y0 + y1, z))); k.add(lathe([(r * 1.36, 0), (r * 0.75, r * mai * 0.95), (0.02, r * mai * 2.5), (0, r * mai * 2.6)], 10), 'ngoi', pick(MAI_), at((x, y0 + y1 + h, z)))
        for i in range(cs): a = (-0.35, 0.45, 0.05)[i % 3]; S_(x + sin(a) * (r + 0.02), y0 + y1 + h * (0.82 - i * 0.24), z + cos(a) * (r + 0.02), a)
    def nha(x, z, w, d, y1, h, m, n=4):
        """Dãy nhà dài mái dốc, hàng cửa sổ cao."""
        k.add(beam(w, h, d, 0, 1), 'da', pick(DA_), at((x, y0 + y1 + h / 2, z))); k.add(([(-w / 2 - 0.06, 0, d / 2 + 0.08), (w / 2 + 0.06, 0, d / 2 + 0.08), (w / 2 + 0.06, 0, -d / 2 - 0.08), (-w / 2 - 0.06, 0, -d / 2 - 0.08), (-w / 2, m, 0), (w / 2, m, 0)], [[0, 1, 5, 4], [2, 3, 4, 5], [1, 2, 5], [3, 0, 4]]), 'ngoi', pick(MAI_), at((x, y0 + y1 + h, z)))
        for i in range(n): S_(x + (i - (n - 1) / 2) * w / n, y0 + y1 + h * 0.55, z + d / 2 + 0.015)
    nha(-1.0, 0.5, 2.5, 0.95, 2.05, 1.05, 0.75, 6); nha(1.5, 0.1, 2.2, 0.9, 2.05, 1.3, 0.7, 4); nha(0.3, -0.6, 2.4, 1.0, 2.1, 1.7, 0.7, 4)
    for x, z, r, y1, h, m, cs in ((0.35, -0.2, 0.5, 2.1, 3.3, 1.6, 3), (-2.45, 0.55, 0.36, 1.7, 2.1, 1.5, 2), (-0.55, -0.9, 0.34, 2.1, 3.0, 1.7, 1), (1.35, 0.75, 0.27, 1.9, 1.75, 1.7, 2), (2.75, 0.2, 0.42, 1.8, 2.45, 1.45, 3), (1.95, -0.75, 0.28, 2.1, 3.1, 1.8, 1), (-3.3, 0.9, 0.24, 1.0, 1.7, 1.7, 1), (3.55, 0.95, 0.24, 0.9, 1.6, 1.6, 1), (0.15, 1.05, 0.2, 1.8, 1.4, 1.8, 1)): thap(x, z, r, y1, h, m, cs)
    go_(k, (2.9, y0 + 2.0, 0.75), (3.6, y0 + 1.7, 0.95), 0.2, 0.3, DA2, mat='da'); go_(k, (-2.5, y0 + 2.1, 0.75), (-3.3, y0 + 1.8, 0.9), 0.2, 0.3, DA2, mat='da')
    k.T = T0
    for x, z, s in ((-33, -23.4, 0.5), (-24.8, -17.6, 0.75), (9.6, -18.2, 0.65), (22.8, -23.4, 0.5), (36.8, -18.6, 0.7), (-1.6, -24.6, 0.4), (13.4, -27.5, 0.4), (-8.6, -17.6, 0.45), (-3.4, -14.9, 0.5), (3.5, -16.4, 0.55), (-19.6, -20.6, 0.45)):  # đá tảng rải trên sườn đồi
        for q, dx, dz in ((1.0, 0, 0), (0.55, 0.95, 0.3), (0.38, -0.8, 0.5)): e = s * q; a, c = x + dx * s, z + dz * s; k.add(ball((e * 0.8, e * 0.52, e * 0.62), 2, 0.8, 0.14), 'da', pick(('#9a9c98', '#8b8f90', '#a7a59c')), at((a - LAU[0], cao_doi(a, c) + e * 0.12, c - LAU[1]), (0, rr(1.5), rr(0.15))))
    return xong(k)


# ---- đồ kể chuyện: hiện dần theo chương
def lo_cui():
    """Củi và than trong lòng lò Floo."""
    k = nhom('lo_cui')
    for x, y, z, a, b, r in ((-0.05, 0.33, 0.34, 0.12, 0.0, 0.085), (0.08, 0.33, -0.02, -0.18, 0.0, 0.09), (-0.16, 0.47, 0.16, 0.95, 0.16, 0.075), (0.2, 0.46, 0.18, -0.85, -0.12, 0.075)):
        L = 0.46; T = at((x, y, z), (0, a, b)); k.add(lathe([(r, -L), (r * 1.06, -L * 0.3), (r * 0.96, L * 0.4), (r, L)], 8), 'go', pick(('#5a3a26', '#6b4630', '#4c3122')), T @ at((0, 0, 0), (0, 0, pi / 2)), grain=1)
        for s in (-1, 1): k.add(huong(([(s * L, cos(t) * r, sin(t) * r) for t in np.linspace(0, 2 * pi, 9)[:-1]], [list(range(8))]), (s, 0, 0)), 'go', '#c99a62', T, vary=0.05)
    for i in range(16): a = R.random() * 6.28; q = R.random() ** 0.5; s = 0.05 + R.random() * 0.05; nong = i % 2; k.add(ball((s, s * 0.7, s), 1, 0.9, 0.1), 'da', pick(('#86efb8', '#3fcf86')) if nong else pick(('#2b2724', '#3a332e')), at((cos(a) * 0.58 * q, 0.25, 0.14 + sin(a) * 0.34 * q)))
    return xong(k)


def buucuc_bien():
    """Tấm bảng sơn tay Ron và anh Percy đóng trước bưu cục, treo hơi xệ."""
    k = nhom('buucuc_bien'); d2 = PD + 0.3; w, h = 2.72, 1.06; T = at((0.86, 1.80, d2 + 0.42), (-0.34, 0, -0.045)); BANG.append((k.ten, np.array(T), w + 0.1, h + 0.05)); KEM, DO, MUC_ = '#f3e6c4', '#a8301f', '#4a2c1c'
    for i, (y, dx) in enumerate(((0.345, 0.03), (0.0, -0.03), (-0.345, 0.02))): k.add(beam(w + rr(0.03), 0.336, 0.055, 0.014, 3, 0.008), 'son', (KEM, '#eedfba', '#f1e3c0')[i], T @ at((dx, y, 0), (0, 0, rr(0.006))), vary=0.02)
    for s in (-1, 1): X.van(k, (s * 1.12, -0.56, -0.045), (s * 1.12, 0.56, -0.045), 0.12, 0.05, '#8a5a32', (0, 0, 1), T=T); [k.add(ball((0.022, 0.022, 0.014), 1), 'sat', '#4b4a50', T @ at((s * 1.12, y, 0.032))) for y in (-0.345, 0, 0.345)]
    chu(k, T @ at((-0.22, 0.325, 0.03), (0, 0, 0.004)), 'THƯ PHẢI TỚI', 0.22, DO, 'son', 0.006, 2.0); chu(k, T @ at((-0.30, -0.02, 0.03), (0, 0, -0.012)), 'ĐÚNG GIỜ', 0.225, DO, 'son', 0.006, 1.5); chu(k, T @ at((-0.02, -0.345, 0.03), (0, 0, 0.006)), 'không thì Percy buồn', 0.2, MUC_, 'son', 0.006, 2.5)
    for x, y, L in ((-1.10, 0.235, 0.17), (0.36, -0.10, 0.13)): k.add(huong(([(-0.017, 0, 0), (0.017, 0, 0), (0.012, -L * 0.7, 0), (0.024, -L * 0.9, 0), (0.012, -L - 0.02, 0), (-0.012, -L - 0.02, 0), (-0.024, -L * 0.9, 0), (-0.012, -L * 0.7, 0)], [list(range(8))[::-1]]), (0, 0, 1)), 'son', DO, T @ at((x, y, 0.034)), vary=0)  # sơn chảy
    C = T @ at((1.04, 0.14, 0.0), (0, 0, -0.06), 1.2); tron = lambda x, y, a, b, c, z, n=14: k.add(huong(([(x + cos(t) * a, y + sin(t) * b, z) for t in np.linspace(0, 2 * pi, n + 1)[:-1]], [list(range(n))]), (0, 0, 1)), 'son', c, C, vary=0)  # con cú vẽ góc bảng
    tron(0, 0, 0.17, 0.23, '#a8713a', 0.032); tron(0, -0.06, 0.105, 0.14, '#ecd7a8', 0.035); [k.add(huong(([(s * 0.05, 0.19, 0.033), (s * 0.15, 0.28, 0.033), (s * 0.155, 0.12, 0.033)], [[0, 1, 2]]), (0, 0, 1)), 'son', '#a8713a', C, vary=0) for s in (-1, 1)]
    for s in (-1, 1): tron(s * 0.068, 0.085, 0.066, 0.066, '#fdf6e2', 0.037, 12); tron(s * 0.06, 0.08, 0.03, 0.03, '#2c1a10', 0.040, 8); tron(s * 0.165, -0.03, 0.045, 0.13, '#7d4f26', 0.036, 10)
    k.add(huong(([(-0.028, 0.045, 0.041), (0.028, 0.045, 0.041), (0, -0.02, 0.041)], [[0, 1, 2]]), (0, 0, 1)), 'son', '#e0952a', C, vary=0)
    for s in (-1, 1): k.add(X.ong([(0.86 + s * 1.12, 2.24, d2 + 0.32), (0.86 + s * 1.12, 2.72, d2 + 0.32)], 0.022, 5), 'sat', '#5a585f')
    return xong(k)


def buucuc_den():
    """Đèn đồng lớn trước cửa bưu cục; code thắp bằng uGlow."""
    k = nhom('buucuc_den'); d2 = PD + 0.3; x, z = -1.72, d2 + 0.78; k.add(X.ong(X.muot([(x, 3.22, d2), (x, 3.42, d2 + 0.42), (x, 3.34, z)], 5), 0.04, 7), 'sat', SAT); k.add(X.ong(X.muot([(x, 2.95, d2 - 0.02), (x, 3.0, d2 + 0.25), (x, 3.36, d2 + 0.42)], 4), 0.028, 6), 'sat', SAT); k.add(ball((0.13, 0.17, 0.05), 2), 'vang', VANG, at((x, 3.2, d2 + 0.03)))
    k.add(X.ong([(x, 3.34, z), (x, 3.18, z)], 0.022, 5), 'vang', VANG); X.den_long(k, at((x, 2.62, z)), 2.7, '#d9a137', '#ffc04a', 6); k.add(ball((0.06, 0.08, 0.06), 2), 'vang', VANG, at((x, 2.10, z))); return xong(k)


def quan_ban():
    """Góc ngoài hiên quán: hai bàn tròn, ghế đẩu, cốc bia bơ, đèn bàn và bảng thực đơn."""
    k = nhom('quan_ban')
    for x, z, a in ((-0.95, -0.05, 0.2), (0.85, 0.55, 0.9)):
        T = at((x, 0.02, z), (0, a, 0)); k.add(lathe([(0.52, 0.86), (0.53, 0.89), (0.5, 0.925), (0, 0.925)], 18), 'go', '#a5622b', T); mat_van(k, T @ at((0, 0.932, 0)), 0.5, 6); k.add(lathe([(0.24, 0), (0.22, 0.06), (0.075, 0.14), (0.06, 0.5), (0.1, 0.84)], 9), 'go', '#7a4826', T, grain=1)
        for i in range(3): b = i * 2 * pi / 3 + a * 1.3 + 0.5; G = T @ at((cos(b) * 0.86, 0, sin(b) * 0.86), (0, b, 0)); k.add(lathe([(0.2, 0.5), (0.21, 0.53), (0.19, 0.565), (0, 0.57)], 12), 'go', pick(('#c08a4e', '#b57e44')), G); [k.add(X.ong([(cos(q) * 0.13, 0.5, sin(q) * 0.13), (cos(q) * 0.2, 0, sin(q) * 0.2)], 0.03, 5), 'go', '#7a4826', G) for q in (0.5, 2.6, 4.7)]
        for q, r, s in ((0.6, 0.3, 1.45), (3.4, 0.28, 1.45)): coc_bia(k, T @ at((cos(q) * r, 0.93, sin(q) * r), (0, q * 2, 0)), s)
    X.den_long(k, at((-0.95, 1.20, -0.05)), 1.35, '#c99438', '#ffbe3c'); k.add(lathe([(0.17, 0), (0.18, 0.02), (0.13, 0.03), (0, 0.03)], 12), 'men', '#e8dcc0', at((0.88, 0.95, 0.6))); [k.add(ball((0.055, 0.03, 0.05), 1), 'banh', '#d99a4a', at((0.88 + dx, 1.0 + dy, 0.6 + dz))) for dx, dy, dz in ((-0.04, 0, 0.02), (0.05, 0, 0), (0, 0.03, -0.01))]
    # bảng thực đơn chữ A, viết phấn
    B = at((2.02, 0.02, -0.66), (0, -0.05, 0)); T = B @ at((0, 0.97, 0.0), (-0.24, 0, 0)); k.add(beam(1.62, 1.64, 0.05, 0.01, 2), 'son', '#2c3a33', T, vary=0); BANG.append((k.ten, np.array(T), 1.74, 1.7))
    for y in (-0.85, 0.85): X.van(k, (-0.88, y, 0), (0.88, y, 0), 0.1, 0.09, '#a8683a', (0, 0, 1), T=T)
    for s in (-1, 1): X.van(k, (s * 0.84, -1.01, 0), (s * 0.84, 0.89, 0), 0.1, 0.09, '#a8683a', (0, 0, 1), T=T); go_(k, (s * 0.76, 1.72, -0.2), (s * 0.76, 0, -0.7), 0.07, 0.05, '#8a5429', (1, 0, 0), T=B)
    chu(k, T @ at((0, 0.58, 0.028)), 'HÔM NAY', 0.215, '#ffe2a0', 'son', 0.005, 1.3)
    for i, (t, c) in enumerate((('KHOAI LUỘC', '#f6f1e4'), ('SÚP CỦ NHẢY', '#f6f1e4'), ('NƯỚC MẬN BAY', '#f6f1e4'))): chu(k, T @ at((0, 0.24 - i * 0.275, 0.028), (0, 0, 0.01 * (i - 1))), t, 0.175, c, 'son', 0.005, 1.48)
    C = T @ at((0, -0.63, 0.03), (0, 0, 0), 1.1); k.add(huong(([(-0.09, 0.08, 0), (0.07, 0.08, 0), (0.06, -0.09, 0), (-0.08, -0.09, 0)], [[0, 1, 2, 3]]), (0, 0, 1)), 'son', '#e8a83c', C, vary=0); k.add(huong(([(0.07 + cos(t) * q, sin(t) * q, 0) for q in (0.075, 0.045) for t in np.linspace(-1.4, 1.4, 6)], [[i, i + 1, i + 7, i + 6] for i in range(5)]), (0, 0, 1)), 'son', '#e8a83c', C, vary=0); k.add(huong(([(cos(t) * 0.1 - 0.01, 0.1 + sin(t) * 0.045, 0.002) for t in np.linspace(0, 2 * pi, 11)[:-1]], [list(range(10))]), (0, 0, 1)), 'son', '#fff6e2', C, vary=0)
    return xong(k)


DAY_DEN = (((-16.1, -2.8), (-5.3, -3.0)), ((1.8, -3.2), (15.1, -3.2)))  # chừa mặt tiền bưu cục cho bảng và đèn


def pho_hoi():
    """Dây đèn lồng giấy và cờ đuôi nheo căng giữa các cột đèn phía tiệm. Gốc là gốc của phố."""
    k = nhom('pho_hoi'); MAU_ = ('#ffb63e', '#ff9a3a', '#ffd062', '#f7a02c'); CO_ = ('#b83a2a', '#e2b04a', '#2f6a5a', '#7a4a8c', '#e9dcc0')
    for (x0, z0), (x1, z1) in DAY_DEN:
        L = math.hypot(x1 - x0, z1 - z0); vong = 0.42; P = lambda t: np.array([x0 + (x1 - x0) * t, 2.72 - 4 * vong * t * (1 - t), z0 + (z1 - z0) * t + 0.10]); m = max(10, int(L * 1.7)); k.add(X.ong([P(i / m) for i in range(m + 1)], 0.02, 4), 'go', '#5a4632', vary=0)
        n = int(L / 0.42); i = 0
        for j in range(1, n):
            p = P(j / n)
            if j % 4 == 2:
                s = 0.17 + (j % 8 == 2) * 0.035; c = MAU_[(j // 4) % 4]; k.add(lathe([(0.055, 0), (s * 0.78, s * 0.35), (s, s * 0.95), (s * 0.8, s * 1.55), (0.055, s * 1.95)], 9), 'den', c, at((p[0], p[1] - 0.09 - s * 1.95, p[2])), vary=0); [k.add(lathe([(0.075, 0), (0.075, 0.045), (0, 0.045)], 7), 'go', '#7a3a22', at((p[0], p[1] - 0.115 - s * 1.95 * q, p[2]))) for q in (0, 1)]
            else: c = CO_[i % 5]; i += 1; e = P((j + 0.1) / n) - p; a = math.atan2(e[1], e[0]); T = at(tuple(p), (-0.16 + rr(0.14), 0, a)); k.add(huong(([(-0.155, 0, 0), (0.155, 0, 0), (0.012, -0.36, 0.02), (-0.012, -0.36, 0.02)], [[0, 1, 2, 3]]), (0, 0, 1)), 'bao', c, T, vary=0.06)
    return xong(k)


# ---- mặt đường
cao_dat = lambda x, z: 0.05 * sin(x * 0.45 + 1) * cos(z * 0.6) + 0.05 * sin(x * 0.21) * sin(z * 0.9 + 1) - 0.015 * min(abs(z), 3.5) + 0.05


def matduong():
    """Tấm đất thấp dưới cả phố, chỉ có khối. Đá lát, đất, cỏ, vũng nước do src/hogduong.js tô bằng gach.webp và matna.webp (blender/gach.py)."""
    k = nhom('matduong'); X_ = [-62, -52, -44, -37] + list(np.linspace(-31, 31, 29)) + [37, 44, 52, 62]; Z_ = [-15.2, -12, -9] + list(np.linspace(-6.5, 8.5, 12)) + [11, 14, 18, 24, 34]
    k.add(huong(([(x, cao_dat(x, z), z) for z in Z_ for x in X_], [[j * len(X_) + i, j * len(X_) + i + 1, (j + 1) * len(X_) + i + 1, (j + 1) * len(X_) + i] for j in range(len(Z_) - 1) for i in range(len(X_) - 1)]), (0, 1, 0)), 'ho', '#7f8a55', vary=0); k.T = np.eye(4); return k


# ---- năm món quà bày ở trại; một ô đất rộng 0,73
def hopthu():
    """Hộp thư cú: hòm thư hình nhà trên cột, mái nhỏ, lỗ tròn, sào cho cú đậu, thư thò ra khe."""
    k = nhom('hopthu'); k.T = k.O @ at((-0.045, 0, -0.02), (0, 0, 0), 0.9); XA, KE = '#3f7f7a', '#f0e2c2'; X.tru(k, (0, 0, 0), 0.1, 0.86, '#8a5a30', None, 0.05); k.add(ball((0.17, 0.06, 0.16), 2, 0.7, 0.1), 'dasach', '#b0a898', at((0, 0.02, 0))); X.cum_hoa(k, (0.14, 0.02, 0.12), '#f0c04a', 3, 0.03, 0.08); X.khom(k, (-0.14, 0.02, 0.1), 7, 0.11)
    for s in (-1, 1): X.van(k, (0, 0.62, 0), (s * 0.17, 0.83, 0), 0.05, 0.05, '#8a5a30', (0, 0, 1))
    y0, w, h, d = 0.85, 0.23, 0.32, 0.18; k.add(beam(2 * w + 0.08, 0.05, 2 * d + 0.12, 0.012, 1), 'go', '#a8763f', at((0, y0, 0.02))); k.add(beam(2 * w, h, 2 * d, 0.012, 2), 'son', XA, at((0, y0 + h / 2 + 0.02, 0)), vary=0); [k.add(huong(([(-w, y0 + h + 0.02, s * d), (w, y0 + h + 0.02, s * d), (0, y0 + h + 0.24, s * d)], [[0, 1, 2]]), (0, 0, s)), 'son', XA, vary=0) for s in (-1, 1)]
    for s in (-1, 1): go_(k, (s * w, y0 + 0.03, d + 0.005), (s * w, y0 + h + 0.02, d + 0.005), 0.045, 0.04, KE, mat='son')
    go_(k, (-w, y0 + 0.045, d + 0.005), (w, y0 + 0.045, d + 0.005), 0.04, 0.035, KE, mat='son'); p0, p1 = (0, y0 + h + 0.27, d + 0.09), (0, y0 + h + 0.27, -d - 0.07); H.mai2(k, p0, p1, w, 0.24, 0.09, 4, 0.13, X.NGOI_DO, day=0.028, dau=False, vien=False); X.van(k, (0, p0[1] + 0.03, p0[2] + 0.02), (0, p0[1] + 0.03, p1[2] - 0.02), 0.06, 0.045, KE, (0, 1, 0), 'son', 0.012); [X.van(k, (0, p0[1] - 0.005, p[2] + g), (s_ * (w + 0.09), p0[1] - 0.235 * (1 + 0.09 / w), p[2] + g), 0.055, 0.03, KE, (0, 0, 1), 'son', 0.008) for p, g in ((p0, 0.012), (p1, -0.012)) for s_ in (-1, 1)]
    T = at((0, y0 + 0.29, d + 0.012)); k.add(lathe([(0.075, 0), (0, 0.001)], 18), 'go', '#20140d', T @ at((0, 0, 0), (pi / 2, 0, 0)), vary=0); k.add(X.vanh([(0.07, 0), (0.1, 0), (0.1, 0.022), (0.07, 0.022)], 20), 'vang', VANG, T @ at((0, 0, 0), (pi / 2, 0, 0)))
    k.add(beam(0.26, 0.045, 0.012, 0.004, 1), 'go', '#20140d', at((0, y0 + 0.13, d + 0.008)), vary=0); [thu(k, at((x, y0 + 0.15, d + 0.035), (-0.5, 0, a)), 0.95) for x, a in ((-0.05, 0.14), (0.06, -0.2))]
    k.add(beam(0.02, 0.16, 0.03, 0.004, 1), 'sat', '#4a4648', at((-w - 0.02, y0 + 0.2, 0.02))); k.add(beam(0.012, 0.075, 0.12, 0.004, 1), 'men', '#c8372a', at((-w - 0.025, y0 + 0.28, 0.07)), vary=0)
    X.van(k, (w - 0.02, y0 - 0.02, 0.12), (w + 0.16, y0 - 0.02, 0.24), 0.045, 0.04, '#8a5a30'); X.van(k, (w - 0.02, y0 + 0.012, 0.3), (w + 0.22, y0 + 0.012, 0.18), 0.036, 0.034, '#a8763f'); H.cu_meo(k, at((w + 0.09, y0 + 0.03, 0.235), (0, 0.3, 0)), '#c89458', '#f8ead0', 0.62); return xong(k)


def coc_bia(k, T, s=1.0):
    k.add(lathe([(0.06, 0), (0.066, 0.02), (0.062, 0.15), (0.066, 0.165), (0.054, 0.165), (0.05, 0.13), (0, 0.13)], 14), 'men', '#c98a3c', T @ at((0, 0, 0), (0, 0, 0), s), vary=0.04); [k.add(X.vanh([(0.063, y), (0.071, y), (0.071, y + 0.018), (0.063, y + 0.018)], 14), 'vang', '#c9983c', T @ at((0, 0, 0), (0, 0, 0), s)) for y in (0.025, 0.125)]
    k.add(X.ong([(0.06 + sin(a) * 0.045, 0.085 + cos(a) * 0.045, 0) for a in np.linspace(0, pi, 8)], 0.011, 6), 'vang', '#c9983c', T @ at((0, 0, 0), (0, 0, 0), s))
    for x, y, z, r in ((0, 0.165, 0, 0.05), (0.03, 0.185, 0.015, 0.032), (-0.028, 0.183, 0.012, 0.034), (0.0, 0.18, 0.036, 0.03), (0.044, 0.15, 0.042, 0.016)): k.add(ball((r, r * 0.75, r), 2), 'bao', '#fff6e2', T @ at((x * s, y * s, z * s), (0, 0, 0), s), vary=0)


def thungbia():
    """Thùng bia bơ nằm trên giá gỗ, vòi đồng, hai cốc sủi bọt."""
    k = nhom('thungbia'); r, L, y = 0.25, 0.54, 0.52; T = at((0, y, -0.04), (pi / 2, 0, 0)); n = 16; f = lambda t: r * (0.84 + 0.16 * sin(pi * t)); k.add(lathe([(f(t), (t - 0.5) * L) for t in np.linspace(0, 1, 9)], n * 3, lambda a, i: -0.009 * (abs(cos(a * n / 2)) > 0.96)), 'go', '#b06c30', T, grain=1)
    mat_van(k, T @ at((0, L / 2 + 0.014, 0), (0, pi / 2, 0)), r * 0.8, 7); k.add(X.vanh([(r * 0.78, L / 2 - 0.035), (r * 0.86, L / 2 - 0.035), (r * 0.86, L / 2 + 0.028), (r * 0.78, L / 2 + 0.028)], 30), 'go', '#8a5230', T)
    for t in (0.1, 0.3, 0.7, 0.9): X.dai(k, f(t) - 0.002, (t - 0.5) * L, 0.036, '#c08f3c', T, 0.012, 30, 'vang')
    for z in (-0.2, 0.13):
        for s in (-1, 1): X.van(k, (s * 0.25, 0.0, z), (-s * 0.2, 0.37, z), 0.06, 0.055, '#8a5230', (0, 0, 1))
        X.van(k, (-0.21, 0.13, z), (0.21, 0.13, z), 0.05, 0.05, '#7a4627', (0, 0, 1))
    X.van(k, (0, 0.13, -0.22), (0, 0.13, 0.16), 0.05, 0.045, '#7a4627'); z = L / 2 - 0.06  # vòi đồng
    k.add(X.ong([(0, 0.4, z), (0, 0.4, z + 0.09), (0, 0.39, z + 0.125), (0, 0.345, z + 0.135)], [0.026, 0.024, 0.024, 0.02], 10), 'vang', '#e0ac3c'); k.add(lathe([(0.012, 0), (0.012, 0.055), (0, 0.055)], 8), 'vang', '#e0ac3c', at((0, 0.415, z + 0.075))); k.add(beam(0.095, 0.02, 0.022, 0.006, 1), 'vang', '#e0ac3c', at((0, 0.475, z + 0.075)))
    k.add(lathe([(0.13, 0), (0.14, 0.03), (0.12, 0.17), (0.135, 0.19), (0, 0.19)], 14), 'go', '#a5622b', at((0.0, 0, 0.27)), grain=1); mat_van(k, at((0, 0.198, 0.27), (0, 0.4, 0)), 0.128, 4); coc_bia(k, at((-0.045, 0.2, 0.27), (0, 2.6, 0)), 0.78); coc_bia(k, at((0.24, 0.0, 0.25), (0, -0.4, 0)), 0.9)
    B = at((0, y + 0.27, 0.06), (-0.45, 0, 0)); k.add(ball((0.03, 0.03, 0.03), 1), 'go', '#6a4226', at((0, y + r, -0.12))); X.cum_hoa(k, (-0.25, 0, 0.23), '#f0c04a', 3, 0.028, 0.07); return xong(k)


def denbuucuc():
    """Đèn bưu cục: cột sắt uốn, tay đèn, phong thư đồng treo dưới."""
    k = nhom('denbuucuc'); c = '#35424a'; k.add(ball((0.2, 0.05, 0.2), 2, 0.55, 0.04), 'dasach', '#b0a898', at((0, 0.03, 0))); k.add(lathe([(0.13, 0.05), (0.13, 0.1), (0.085, 0.14), (0.08, 0.3), (0.05, 0.36), (0.034, 0.44), (0.028, 1.3), (0.045, 1.33), (0.045, 1.38), (0.026, 1.41)], 14), 'sat', c); k.add(X.vanh([(0.034, 0.78), (0.055, 0.79), (0.055, 0.83), (0.034, 0.84)], 14), 'vang', VANG)
    for s in (-1, 1): k.add(X.ong(X.muot([(0, 1.12, 0), (s * 0.12, 1.14, 0), (s * 0.19, 1.24, 0), (s * 0.13, 1.33, 0), (s * 0.075, 1.27, 0), (s * 0.1, 1.23, 0)], 5), 0.013, 6), 'sat', c)
    X.den_long(k, at((0, 1.64, 0)), 1.42, c, '#ffc75a'); k.add(ball((0.03, 0.045, 0.03), 2), 'vang', VANG, at((0, 2.04, 0)))
    k.add(beam(0.52, 0.03, 0.03, 0.006, 1), 'sat', c, at((0, 1.04, 0.02))); B = at((0, 0.86, 0.075), (-0.1, 0, 0)); [k.add(X.ong([(s * 0.15, 1.04, 0.03), (s * 0.15, 0.96, 0.07)], 0.007, 5), 'vang', VANG) for s in (-1, 1)]; k.add(beam(0.44, 0.3, 0.02, 0.008, 1), 'vang', '#c9973a', B); la_thu(k, B @ at((0, 0, 0.018)), 0.38, 0.24)
    X.day_leo(k, [(0.1 * cos(t * 1.3), 0.08 + t * 0.09, 0.1 * sin(t * 1.3)) for t in range(6)], 9, None, 0.045, ('#f4e6ee', '#e8a0b4'), tile=0.35); return xong(k)


def ghemuriel():
    """Ghế bành cánh của dì Muriel: vải hoa hồng trên nền xanh ngọc nhạt, ghế gác chân, bàn trà tròn."""
    k = nhom('ghemuriel'); k.T = k.O @ at((0.04, 0, 0.04), (0, 0, 0), 0.92); VAI, VAI2, CH = '#8fb8a6', '#a5c9b6', '#7a4527'; G = at((-0.2, 0, -0.18), (0, 0.22, 0), 1.0); m = lambda VF, p, r=(0, 0, 0), c=VAI, mat='bao': k.add(VF, mat, c, G @ at(p, r), vary=0.02)
    for x in (-0.33, 0.33): [k.add(X.ong([(x, 0.2, z), (x * 1.04, 0.1, z * 1.03), (x * 1.08, 0.0, z * 1.1)], [0.045, 0.034, 0.024], 8), 'go', CH, G) for z in (-0.28, 0.3)]
    m(ball((0.44, 0.13, 0.4), 3, 0.42), (0, 0.27, 0)); m(ball((0.335, 0.105, 0.36), 4, 0.5), (0, 0.42, 0.05), c=VAI2); L = lambda x, y: (x, y)
    # lưng cao đỉnh cong, hai cánh, tay cuộn
    def lung(u, v, d): x = (u - 0.5) * 0.76 * (1 + 0.08 * sin(v * pi)); h = 0.98 + 0.12 * cos((u - 0.5) * pi) ** 1.5; return (x, 0.3 + v * h * 0.9, -0.3 - v * 0.14 + d * (0.075 + 0.05 * (1 - (2 * u - 1) ** 4) * sin(pi * min(1, v * 0.9 + 0.12))))
    for d in (1, -1): m(huong(grid(lambda u, v: lung(u, v, d), 14, 12), (0, 0, d)), (0, 0, 0))
    m(X.ong(X.muot([lung(u, v, 0) for u, v in ((0, 0), (0, 0.5), (0, 0.95), (0.2, 1.0), (0.5, 1.0), (0.8, 1.0), (1, 0.95), (1, 0.5), (1, 0))], 4), 0.088, 10), (0, 0, 0))
    for s in (-1, 1):
        m(ball((0.075, 0.33, 0.17), 3, 0.62), (s * 0.4, 0.95, -0.24), (0.12, -s * 0.24, 0)); m(ball((0.088, 0.2, 0.36), 3, 0.5), (s * 0.4, 0.42, 0.03)); m(X.ong(X.muot([(s * 0.41, 0.63, -0.28), (s * 0.415, 0.625, 0.05), (s * 0.42, 0.6, 0.36)], 4), 0.098, 12), (0, 0, 0), c=VAI2); k.add(lathe([(0.075, 0), (0.055, 0.02), (0, 0.026)], 14), 'go', CH, G @ at((s * 0.42, 0.6, 0.372), (pi / 2, 0, 0)))
    for x in (-0.2, 0, 0.2):
        for y, z in ((0.78, -0.215), (1.02, -0.25)): k.add(ball((0.02, 0.02, 0.014), 1), 'vang', VANG, G @ at((x + (0.1 if y > 1 else 0) - (0.1 if x > 0.15 and y > 1 else 0), y, z)))
    P = at((-0.12, 0, 0.5), (0, 0.22, 0)); [k.add(X.ong([(x, 0.14, z), (x * 1.1, 0, z * 1.1)], [0.03, 0.02], 7), 'go', CH, P) for x in (-0.16, 0.16) for z in (-0.1, 0.1)]; k.add(ball((0.235, 0.09, 0.17), 4, 0.5), 'bao', '#e3a3a8', P @ at((0, 0.2, 0)), vary=0)
    for i in range(26): a = i / 26 * 2 * pi; g = (abs(cos(a)) ** 4 + abs(sin(a)) ** 4) ** -0.25; x, z = cos(a) * g * 0.222, sin(a) * g * 0.158; k.add(X.ong([(x, 0.15, z), (x * 1.03, 0.095, z * 1.04)], [0.016, 0.011], 4), 'bao', '#e8c25a', P)
    # hoa hồng in vải: dán theo mặt gần nhất
    V = np.concatenate(k.V); F = k.F; bm = bmesh.new(); vs = [bm.verts.new(v) for v in V]; [bm.faces.new([vs[i] for i in f]) for f, q in zip(F, k.mat) if q == 'bao' and len(set(f)) == len(f)]; bm.normal_update(); cay_ = BVHTree.FromBMesh(bm); bm.free(); O_ = (k.T @ G); dat = []
    def dan(p0, h, r):
        a = O_ @ np.array([*p0, 1]); b = O_[:3, :3] @ np.array(h, float); q, n_, _, _ = cay_.ray_cast(Vector(a[:3]), Vector(b).normalized())
        if q is None: return
        q, n_ = np.array(q), np.array(n_); n_ = n_ if n_ @ b < 0 else -n_
        if any(np.linalg.norm(q - z) < r * 2.1 for z in dat): return
        dat.append(q); I = np.linalg.inv(k.T); q = (I @ np.array([*q, 1]))[:3]; Mx = X.truc(q + n_ * 0.004, np.cross(n_, (0.3, 0.8, 0.2)), n_); c = pick((('#d9607a', '#b8405c'), ('#e88fa0', '#c95c74'), ('#f2dfc0', '#d9a860')))
        for i in range(2): a_ = rr(6); X.canh(k, Mx @ at((cos(a_) * r * 0.6, 0.0, sin(a_) * r * 0.6), (0, -a_, 0)), r * 1.05, r * 0.6, '#4f7f4a', 'bao', 0.06)
        k.add(lathe([(r, 0.0), (r * 0.8, 0.007), (0, 0.008)], 9, lambda a, i: r * 0.13 * sin(a * 5) * (i == 0)), 'bao', c[0], Mx, vary=0); k.add(lathe([(r * 0.5, 0.008), (0, 0.013)], 7, lambda a, i: r * 0.1 * sin(a * 3) * (i == 0)), 'bao', c[1], Mx, vary=0)
    for _ in range(420): dan((rr(0.9), 0.35 + R.random() * 1.0, 1.2), (rr(0.2), -0.05 - R.random() * 0.2, -1), 0.034 + R.random() * 0.012)
    for _ in range(260): s = pick((-1, 1)); dan((s * 1.2, 0.25 + R.random() * 1.0, rr(0.7)), (-s, -0.05, rr(0.3)), 0.034 + R.random() * 0.012)
    for _ in range(160): dan((rr(0.95), 1.6, rr(0.8)), (rr(0.2), -1, rr(0.2)), 0.034)
    for _ in range(160): dan((rr(0.8), 0.3 + R.random() * 1.1, -1.3), (0, 0, 1), 0.036)
    for _ in range(120): dan((-0.18 + rr(0.55), 0.5, 0.78 + rr(0.45)), (0, -1, 0), 0.032)
    # khăn ren vắt lưng ghế, gối tua
    k.add(huong(grid(lambda u, v: (lambda p: (p[0], p[1] + 0.02 + 0.055 * (v < 0.3), p[2] + 0.025))(lung(0.5 + (u - 0.5) * 0.52, 1.03 - v * 0.24 - 0.02 * abs(sin(u * 12)) * (v > 0.9), 1)), 18, 6), (0, 0.3, 1)), 'bao', '#fbf3e2', G, vary=0)
    # bàn trà
    B = at((0.47, 0, 0.22)); k.add(lathe([(0.03, 0.05), (0.025, 0.1), (0.04, 0.2), (0.022, 0.3), (0.03, 0.44), (0, 0.44)], 12), 'go', CH, B); [k.add(X.ong(X.muot([(0, 0.12, 0), (cos(a) * 0.1, 0.09, sin(a) * 0.1), (cos(a) * 0.17, 0.012, sin(a) * 0.17)], 3), 0.02, 7), 'go', CH, B) for a in (0.5, 0.5 + 2 * pi / 3, 0.5 + 4 * pi / 3)]; k.add(lathe([(0.21, 0.44), (0.225, 0.455), (0.21, 0.475), (0, 0.475)], 28), 'go', '#9a5f36', B); k.add(lathe([(0.17, 0.476), (0.16, 0.483), (0, 0.483)], 28, lambda a, i: 0.012 * sin(a * 12) * (i == 0)), 'bao', '#fbf3e2', B, vary=0)
    M.am_tra(k, B @ at((-0.055, 0.483, -0.03), (0, 0.5, 0)), 0.36, '#e6b7c0'); M.chen(k, B @ at((0.09, 0.483, 0.07), (0, 0.4, 0), 1.0), v='#8fb8a6'); k.add(lathe([(0.0, 0), (0.05, 0.003), (0.056, 0.01), (0, 0.008)], 14), 'men', '#fbf6ea', B @ at((0.1, 0.483, -0.09)), vary=0); [k.add(ball((0.02, 0.014, 0.02), 1), 'banh', '#d98a3d', B @ at((0.1 + x, 0.5, -0.09 + z))) for x, z in ((0.015, 0.01), (-0.02, 0), (0.005, -0.022))]
    return xong(k)


def dengiay():
    """Đèn giấy kiểu Pháp: chao giấy xếp nếp ba màu treo ở móc sắt mảnh."""
    k = nhom('dengiay'); k.T = k.O @ at((-0.13, 0, 0)); c = '#4a4a52'; k.add(lathe([(0.17, 0), (0.17, 0.025), (0.05, 0.05), (0.025, 0.09)], 20), 'sat', c); k.add(X.ong(X.muot([(0, 0.05, 0), (0, 0.6, 0), (0, 1.2, 0), (0.02, 1.5, 0), (0.12, 1.66, 0), (0.27, 1.62, 0), (0.29, 1.52, 0)], 5), 0.017, 7), 'sat', c); k.add(X.ong(X.muot([(0, 1.22, 0), (0.1, 1.26, 0), (0.12, 1.36, 0), (0.05, 1.36, 0), (0.06, 1.3, 0)], 5), 0.01, 5), 'sat', c)
    T = at((0.27, 0, 0)); T = T @ at((0.02, 0, 0)); n = 13; y0, y1 = 0.94, 1.4; f = lambda t: 0.155 * (0.7 + 0.42 * sin(pi * t) ** 0.8)
    for i in range(n):
        t0, t1 = i / n, (i + 1) / n; m = (t0 + t1) / 2; q = '#4f78c0' if i < 4 else ('#d6483c' if i > 8 else '#fff0cc'); k.add(X.vanh([(f(t0) * 0.93, y0 + (y1 - y0) * t0), (f(m) * 1.04, y0 + (y1 - y0) * m), (f(t1) * 0.93, y0 + (y1 - y0) * t1), (f(m) * 0.8, y0 + (y1 - y0) * m)], 26), 'den', q, T, vary=0.02)
    for y, r in ((y1 - 0.004, 0.115), (y0 - 0.026, 0.115)): k.add(lathe([(r, 0), (r * 1.06, 0.012), (r, 0.03), (0, 0.031)], 22), 'vang', VANG, T @ at((0, y, 0)))
    k.add(X.ong([(-0.09, y1 + 0.02, 0), (0, 1.53, 0), (0.09, y1 + 0.02, 0)], 0.006, 5), 'sat', c, T); [k.add(X.ong([(cos(a) * 0.02, 0.92, sin(a) * 0.02), (cos(a) * 0.03, 0.85, sin(a) * 0.03), (cos(a) * 0.035, 0.77, sin(a) * 0.035)], [0.008, 0.009, 0.005], 4), 'bao', '#e8b84a', T) for a in np.linspace(0, 2 * pi, 8, False)]; k.add(ball((0.026, 0.022, 0.026), 2), 'vang', VANG, T @ at((0, 0.905, 0)))
    for i in range(5): a = i / 5 * 2 * pi + 0.4; M.sao(k, T @ at((cos(a) * 0.172, 1.17, sin(a) * 0.172), (0, pi / 2 - a, 0)), 0.045, '#e9b640')
    for s in (-1, 1): k.add(ball((0.06, 0.035, 0.02), 2, 0.8), 'bao', '#c8372a', at((s * 0.05, 1.12, 0.03), (0, 0, s * 0.35)), vary=0); k.add(X.ong([(0, 1.11, 0.03), (s * 0.03, 1.02, 0.04), (s * 0.055, 0.93, 0.03)], [0.01, 0.017, 0.012], 5), 'bao', '#c8372a', vary=0)
    X.cum_hoa(k, (0.13, 0, 0.12), '#5f7fc8', 3, 0.03, 0.08); X.cum_hoa(k, (-0.14, 0, 0.1), '#f4ead8', 3, 0.03, 0.08); return xong(k)


# ---- lọc mặt khuất: phố chỉ nhìn từ phía trước, chừa rộng cho máy quay xoay chừng 50 độ mỗi bên
def loc_mat(o, che, xoay):
    ys = np.linspace(-0.95, 1.15, 8) if o.name == 'lo' or o.name == 'bien' else np.linspace(-0.62, 0.98, 7); dirs = [Vector((sin(y) * cos(p), -cos(y) * cos(p), sin(p))) for y in ys for p in (0.3, 0.6, 0.85, 1.1)]; trees = []
    for c in che: bm = bmesh.new(); bm.from_mesh(c.data); trees.append(BVHTree.FromBMesh(bm)); bm.free()
    bm = bmesh.new(); bm.from_mesh(o.data); bm.normal_update(); bo = []
    for f in bm.faces:
        n = f.normal; ds = [d for d in dirs if n.dot(d) > 0.02]; c = f.calc_center_median(); vs = [v.co for v in f.verts]; lon = f.calc_area() > 0.12; pts = [c + n * 0.004] + [c + (v - c) * q + n * 0.004 for v in vs for q in ((0.95, 0.5) if lon else (0.85,))]
        if lon and ds: pts += [vs[0].lerp(vs[1], (a + 0.5) / 10).lerp(vs[-1].lerp(vs[-2], (a + 0.5) / 10), (b + 0.5) / 10) + n * 0.004 for a in range(10) for b in range(10)]
        if not any(all(t.ray_cast(p, d)[0] is None for t in trees) for p in pts for d in ds): bo.append(f)
    tong = len(bm.faces); bmesh.ops.delete(bm, geom=bo, context='FACES'); bm.to_mesh(o.data); bm.free(); print('PB', o.name, 'mặt', tong, '->', tong - len(bo), flush=True)


def manh(P, I):
    """Nhãn mảnh liền khối của từng tam giác."""
    _, q = np.unique(np.round(P, 4), axis=0, return_inverse=True); W = q.ravel()[I]; g = np.arange(q.max() + 1)
    while True:  # nhãn nhỏ nhất lan dần trong từng mảnh
        m = g[W].min(1); g2 = g.copy(); [np.minimum.at(g2, W[:, j], m) for j in range(3)]; g2 = g2[g2]
        if (g2 == g).all(): return g[W[:, 0]], len(g)
        g = g2


def tuyet(T, tep):
    """Chỉnh chỗ đọng tuyết sau khi nướng: bảng tên không bị phủ, dốc dưới của tiệm kẹo và ngọn thông thì có. Game đọc kênh lam của mat.png và hướng pháp tuyến."""
    im = bpy.data.images.load(tep, check_existing=False); im.colorspace_settings.name = 'Non-Color'; S = im.size[0]; px = np.empty(S * S * im.channels, np.float32); im.pixels.foreach_get(px); B_ = px.reshape(S, S, -1)[:, :, 2]

    def to(n, tam, v):
        for q in tam:  # tô từng tam giác, nới ra một điểm ảnh
            p = T[n + '_u'][q].astype(float) * S; lo, hi = np.maximum(np.floor(p.min(0) - 1), 0).astype(int), np.minimum(np.ceil(p.max(0) + 1), S).astype(int); y, x = np.mgrid[lo[1]:hi[1], lo[0]:hi[0]] + 0.5; trong = np.ones(x.shape, bool); chieu = np.sign(np.cross(np.append(p[1] - p[0], 0), np.append(p[2] - p[0], 0))[2]) or 1
            for j in range(3): a, e = p[j], p[(j + 1) % 3] - p[j]; trong &= chieu * (e[0] * (y - a[1]) - e[1] * (x - a[0])) >= -0.9 * math.hypot(*e)
            B_[lo[1]:hi[1], lo[0]:hi[0]][trong] = v

    def nga_len(n, vi, ny): N = T[n + '_n']; h = N[vi][:, [0, 2]]; h = h / (np.linalg.norm(h, axis=1, keepdims=True) + 1e-6); c = np.sqrt(1 - ny ** 2); N[vi] = np.column_stack([h[:, 0] * c, ny, h[:, 1] * c])
    P, I = T['tiem1_p'], T['tiem1_i'].reshape(-1, 3); c = P[I].mean(1); s = np.clip((6.78 - c[:, 1]) / 2.35, 0, 1.04); z = AD + 0.2 - 0.75 + 1.15 * (0.5 * s + 0.5 * s ** 3); t = (np.abs(c[:, 2] - z) < 0.2) & (c[:, 1] < 6.85) & (c[:, 1] > 4.36) & (T['tiem1_n'][I].mean(1)[:, 2] > 0.3); to('tiem1', I[t], 0.5); vi = np.unique(I[t]); nga_len('tiem1', vi, np.clip(T['tiem1_n'][vi, 1], 0.47, 0.9))
    for n, M_, w, h in BANG:
        P, I = T[n + '_p'], T[n + '_i'].reshape(-1, 3); c = (np.column_stack([P[I].mean(1), np.ones(len(I))]) @ np.linalg.inv(M_).T)[:, :3]; t = (np.abs(c[:, 0]) < w / 2) & (np.abs(c[:, 1]) < h / 2) & (np.abs(c[:, 2]) < 0.16); to(n, I[t], 0); vi = np.unique(I[t & (T[n + '_n'][I].mean(1)[:, 2] > 0.5)]); nga_len(n, vi, np.minimum(T[n + '_n'][vi, 1], 0.1))
    im.pixels.foreach_set(px); im.filepath_raw = tep; im.file_format = 'PNG'; im.save()


BANG = []


def gon_truoc(T, sai=0.025):
    """Thu gọn đá, ngói, gỗ trước khi nén; chữ nổi (mảnh phẳng liền khối, nhiều hơn bốn tam giác) giữ nguyên để dấu tiếng Việt không rụng. Tiệm kẹo gọn nhẹ tay hơn vì vải mái hiên mỏng dễ thủng."""
    from gon import gon
    for n in [k[:-2] for k in T if k.endswith('_p') and k[:-2] not in ('matduong', 'nui')]:
        P, N, U, I = T[n + '_p'], T[n + '_n'], T[n + '_u'], T[n + '_i'].reshape(-1, 3); v, m = manh(P, I); g = range(m); fn = np.cross(P[I[:, 1]] - P[I[:, 0]], P[I[:, 2]] - P[I[:, 0]]); fn /= np.linalg.norm(fn, axis=1, keepdims=True) + 1e-12; dem = np.bincount(v, minlength=len(g)); tb = np.column_stack([np.bincount(v, fn[:, j], len(g)) for j in range(3)]) / np.maximum(dem, 1)[:, None]
        lo, hi = np.full((len(g), 3), 1e9), np.full((len(g), 3), -1e9); [(np.minimum.at(lo, v, P[I[:, j]]), np.maximum.at(hi, v, P[I[:, j]])) for j in range(3)]
        chu_ = ((np.linalg.norm(tb, axis=1) > 0.999) & (dem > 4) & ((hi - lo).max(1) < 0.75))[v] | ((np.linalg.norm(tb, axis=1) > 0.999) & ((hi - lo).max(1) < 0.2))[v]; ra = gon(P, N, U, I[~chu_], 0.014 if n == 'tiem1' else sai, 0.006, 9.0, kieu=4 | 8 | 32).astype(np.int32)
        print('PB', n, 'gọn', len(I), '->', len(ra) // 3 + int(chu_.sum()), 'chữ', int(chu_.sum()), flush=True); T[n + '_i'] = np.concatenate([ra, I[chu_].ravel().astype(np.int32)])


# mật độ điểm ảnh so với nhà: hai căn chính nét nhất, đất và đồi thưa hơn
NET = {'bacaychoi': 1.0, 'buucuc': 1.0, 'tiem1': 0.86, 'tiem2': 0.86, 'tiem3': 0.86, 'tiem4': 0.84, 'lau_dai': 0.75, 'quan_ban': 1.15, 'pho_hoi': 1.0, 'buucuc_bien': 1.5, 'buucuc_den': 1.2, 'lo_cui': 1.0, 'bien': 1.2, 'den': 1.1, 'lo': 1.05, 'cay': 0.7, 'tuong': 0.8, 'thung': 0.95, 'buucuc_van': 0.9, 'buucuc_mo': 1.0, **{f'tiem{i}_van': 0.72 for i in (1, 2, 3, 4)}}
DAT = ('matduong', 'nui')  # hai khối đất không cần ảnh nướng


def xuat(sc, bo, O, hien_ra, S):
    """Như H.xuat, thêm: mỗi món một mật độ ảnh riêng, và mặt đường nướng từ bản dựng chi tiết."""
    goc = {n: [O[m] for m in ds] for n, ds in H.CHE.items()}
    for n, o in O.items():
        if n not in H.GIU and n not in DAT: loc_mat(o, goc[n], 0)
    bpy.ops.object.select_all(action='DESELECT')
    for o in O.values(): o.data.uv_layers.new(name='UV'); o.select_set(True)
    bpy.context.view_layer.objects.active = next(iter(O.values())); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(62), island_margin=0.0, scale_to_bounds=False); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.average_islands_scale(); bpy.ops.object.mode_set(mode='OBJECT')
    for n, o in O.items():
        me = o.data; uv = np.zeros(len(me.loops) * 2); me.uv_layers[0].data.foreach_get('uv', uv); uv = uv.reshape(-1, 2)
        if n in DAT: uv = uv * 1e-4
        else:
            if n == next(iter(O)): p = np.zeros(len(me.vertices) * 3); me.vertices.foreach_get('co', p); p = p.reshape(-1, 3); me.calc_loop_triangles(); t = np.array([q.loops for q in me.loop_triangles]); vi = np.zeros(len(me.loops), int); me.loops.foreach_get('vertex_index', vi); P = p[vi][t]; U = uv[t]; MAT_UV[0] = math.sqrt(np.abs(np.cross(U[:, 1] - U[:, 0], U[:, 2] - U[:, 0])).sum() / np.linalg.norm(np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0]), axis=1).sum())
            uv = uv * NET.get(n, 1.0)
            noi_nho(n, me, uv, MAT_UV[0] / 25 * 3.5)
        me.uv_layers[0].data.foreach_set('uv', uv.ravel()); o.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.pack_islands(rotate=True, scale=True, margin_method='FRACTION', margin=2.0 / S, shape_method='AABB'); bpy.ops.object.mode_set(mode='OBJECT')
    b = sc.render.bake; b.margin = 4; b.margin_type = 'EXTEND'; b.use_clear = False; ra = os.path.join(DAY, H.RA); os.makedirs(ra, exist_ok=True)
    for lop, kieu, mau in (('mau', 'EMIT', 48), ('noi', 'NORMAL', 24), ('mat', 'EMIT', 32), ('pbr', 'EMIT', 8)):
        im = bpy.data.images.new(lop, S, S, alpha=False, float_buffer=False); im.colorspace_settings.name = 'sRGB' if lop == 'mau' else 'Non-Color'
        if lop == 'noi': im.generated_color = (0.5, 0.5, 1, 1)
        chatlieu.chuyen(bo, lop, im); sc.cycles.samples = mau
        for n, o in O.items():
            if n in DAT: continue
            hien_ra(H.AO[n]); o.hide_render = False; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
            bpy.ops.object.bake(type=kieu, margin=4, use_clear=False)
        im.filepath_raw = os.path.join(ra, lop + '.png'); im.file_format = 'PNG'; im.save(); print('PB nướng', lop, flush=True)
    tep = os.path.join(ra, 'luoi.npz'); H.ghi_luoi(O, tep)
    if 'matduong' in O:
        T = dict(np.load(tep)); [T.__setitem__(n + '_u', T[n + '_u'] * 0 + 2e-4) for n in DAT]; tuyet(T, os.path.join(ra, 'mat.png')); gon_truoc(T); np.savez(tep, **T)


def noi_nho(n, me, uv, be):
    """Nét chữ và dấu nhỏ hơn một điểm ảnh thì lượt nướng có lúc bỏ sót và để đen. Chữ trên bảng tên được gấp đôi mật độ ảnh, mảng nào hẹp hơn be thì phóng lên cho đủ vài điểm ảnh."""
    me.calc_loop_triangles(); L = np.array([q.loops for q in me.loop_triangles]); vi = np.zeros(len(me.loops), int); me.loops.foreach_get('vertex_index', vi); v, m = manh(np.column_stack([vi, uv * 100]), L); g = np.full(len(uv), -1); g[L.ravel()] = np.repeat(v, 3); co = g >= 0
    p = np.zeros(len(me.vertices) * 3); me.vertices.foreach_get('co', p); p = p.reshape(-1, 3)[vi][:, [0, 2, 1]] * [1, 1, -1]; p[:, 0] -= H.GOC.get(n, 0); la_chu = np.zeros(m, bool)
    for t, M_, w, h in BANG:  # chữ: mảnh phẳng nhỏ, nằm nổi trên mặt bảng
        if t != n: continue
        q = (np.column_stack([p, np.ones(len(p))]) @ np.linalg.inv(M_).T)[:, :3]; lo, hi = np.full((m, 3), 1e9), np.full((m, 3), -1e9); np.minimum.at(lo, g[co], q[co]); np.maximum.at(hi, g[co], q[co]); la_chu |= (lo[:, 2] > 0.026) & (hi[:, 2] < 0.06) & (hi[:, 2] - lo[:, 2] < 0.012) & (np.abs(lo[:, 0]) < w / 2) & (np.abs(hi[:, 0]) < w / 2) & (np.abs(lo[:, 1]) < h / 2) & (np.abs(hi[:, 1]) < h / 2) & ((hi - lo).max(1) < 0.75)
    lo, hi = np.full((m, 2), 1e9), np.full((m, 2), -1e9); np.minimum.at(lo, g[co], uv[co]); np.maximum.at(hi, g[co], uv[co]); d = (hi - lo).max(1); f = np.where(la_chu, 2.3, 1.0); f = np.where((d > 0) & (d * f < be), be / np.maximum(d, 1e-12), f); f = np.minimum(f, 8); c = (lo + hi) / 2; uv[co] = c[g[co]] + (uv[co] - c[g[co]]) * f[g[co], None]; print('PB', n, 'nới', int((f > 1).sum()), 'mảng nhỏ, chữ', int(la_chu.sum()), flush=True)


MAT_UV = [1.0]
VAN = tuple(f'{n}_van' for n in ('buucuc', 'tiem1', 'tiem2', 'tiem3', 'tiem4')) + ('buucuc_mo', 'buucuc_bien', 'buucuc_den', 'lo_cui')
BO = {'hog1': ('bacaychoi', 'buucuc', 'tiem1', 'tiem2', 'tiem3', 'tiem4') + VAN + ('lo', 'den', 'ghe', 'bien', 'thung', 'tuong', 'cay', 'quan_ban', 'pho_hoi', 'lau_dai', 'matduong', 'nui'), 'hogqua': ('hopthu', 'thungbia', 'denbuucuc', 'ghemuriel', 'dengiay')}
TEN = BO[os.environ['BO']]
H.main, H.A, H.loc_mat, H.xuat = _M, _A, loc_mat, xuat
G_ = [n for n in TEN if n not in VAN]; H.GOC = {n: (14.0 if os.environ['BO'] == 'hog1' else 5.0) * (i + 1) for i, n in enumerate(G_)}
if 'matduong' in H.GOC: H.GOC['matduong'] = 400.0; H.GOC['nui'] = 600.0
H.GOC.update({n: H.GOC[n.split('_')[0]] for n in TEN if n in VAN})
if _A and _A[0] == 'mau': H.GOC = {n: 0.0 for n in TEN}  # chụp thử từng món tại gốc
H.XOAY, H.LECH_MAU, H.PHU = {}, {}, set()
H.GOC_MAU = {n: 0.38 for n in TEN}
H.GIU = set(TEN) if os.environ['BO'] == 'hogqua' else {'den', 'ghe', 'thung', 'tuong', 'cay', 'matduong'}
H.NHOM = tuple((n, globals()[n]) for n in TEN)
H.CHE = {n: [n.split('_')[0], n] if n in VAN else [n] for n in TEN}; H.AO = H.CHE
H.XEM = {n: [n] for n in TEN}
H.RA = 'nuong-' + os.environ['BO']
if __name__ == '__main__': H.main()
