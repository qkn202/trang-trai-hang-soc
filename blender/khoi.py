# Khối dựng hình cho Blender. Mọi tọa độ viết theo trục của game (x phải, y lên, z ra trước), lúc tạo lưới mới đổi sang trục Blender.
import math
import random
import bmesh
import bpy
import numpy as np
from mathutils import Vector, noise

R = random.Random(7)


def hexa(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return np.array([x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c])


def at(p=(0, 0, 0), r=(0, 0, 0), s=1):
    cx, sx, cy, sy, cz, sz = math.cos(r[0]), math.sin(r[0]), math.cos(r[1]), math.sin(r[1]), math.cos(r[2]), math.sin(r[2])
    X = np.array([[1, 0, 0], [0, cx, -sx], [0, sx, cx]]); Y = np.array([[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]]); Z = np.array([[cz, -sz, 0], [sz, cz, 0], [0, 0, 1]])
    M = np.eye(4); M[:3, :3] = X @ Y @ Z * s; M[:3, 3] = p
    return M


def nz(p, f=1.0, o=0.0):
    return noise.noise(Vector((p[0] * f + o, p[1] * f + o * 1.7, p[2] * f - o)))


class Nhom:
    """Một nhóm món đồ cùng hiện cùng ẩn trong game."""

    def __init__(self, ten):
        self.ten, self.V, self.F, self.mat, self.loc, self.seed, self.base, self.n, self.T = ten, [], [], [], [], [], [], 0, np.eye(4)
        self.v, self.vung = 0, []  # vùng đổi được màu của từng mặt: 1 mái, 2 tường, 3 khung gỗ, 4 cửa

    def add(self, VF, mat, col, T=None, grain=0, flip=False, vary=0.12, seed=None):
        V, F = np.asarray(VF[0], float), VF[1]
        L = np.roll(V, -grain, axis=1) if len(VF) < 3 else np.asarray(VF[2], float)
        M = self.T if T is None else self.T @ T
        W = V @ M[:3, :3].T + M[:3, 3]
        s = R.random() if seed is None else seed
        c = hexa(col) * (1 + (R.random() - 0.5) * 2 * vary) * (1 + (np.array([R.random(), R.random(), R.random()]) - 0.5) * vary * 0.6)
        self.V.append(W); self.loc.append(L); self.seed.append(np.full(len(V), s)); self.base.append(np.tile(np.append(c, 1), (len(V), 1)))
        for f in F:
            f = [i + self.n for i in f]
            self.F.append(f[::-1] if flip else f); self.mat.append(mat); self.vung.append(self.v or int(mat == 'ngoi'))
        self.n += len(V)

    def mesh(self, mats, names):
        V = np.concatenate(self.V); me = bpy.data.meshes.new(self.ten)
        me.from_pydata(np.column_stack([V[:, 0], -V[:, 2], V[:, 1]]).tolist(), [], self.F)
        for ten, kieu, du in (('loc', 'FLOAT_VECTOR', np.concatenate(self.loc)), ('seed', 'FLOAT', np.concatenate(self.seed)), ('base', 'FLOAT_COLOR', np.concatenate(self.base))):
            a = me.attributes.new(ten, kieu, 'POINT'); a.data.foreach_set({'FLOAT_VECTOR': 'vector', 'FLOAT': 'value', 'FLOAT_COLOR': 'color'}[kieu], du.ravel())
        me.attributes.new('vung', 'INT', 'FACE').data.foreach_set('value', self.vung)
        for m in mats: me.materials.append(m)
        me.polygons.foreach_set('material_index', [names.index(m) for m in self.mat]); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
        me.update(); me.validate(); me.set_sharp_from_angle(angle=math.radians(38))
        o = bpy.data.objects.new(self.ten, me); bpy.context.scene.collection.objects.link(o)
        return o


# ---- khối cơ bản, trả về (đỉnh, mặt) hoặc (đỉnh, mặt, tọa độ vân)
def beam(L, a, b, bev=0.012, n=1, wob=0.0, jit=0.0):
    """Thanh gỗ dọc trục x, tiết diện a (y) x b (z), cạnh vát."""
    h, k, e = a / 2, b / 2, min(bev, a * 0.4, b * 0.4)
    ring = [(-h, -k + e), (-h, k - e), (-h + e, k), (h - e, k), (h, k - e), (h, -k + e), (h - e, -k), (-h + e, -k)] if e else [(-h, -k), (-h, k), (h, k), (h, -k)]
    m, o = len(ring), R.random() * 50
    xs = [(-L / 2, 1)] + [(-L / 2 + e + (L - 2 * e) * i / n, 0) for i in range(n + 1)] + [(L / 2, 1)] if e else [(-L / 2 + L * i / n, 0) for i in range(n + 1)]
    V = []
    for x, cap in xs:
        dy, dz = (nz((x * 0.9, o, 0)) * wob, nz((x * 0.9, 0, o)) * wob) if wob else (0, 0)
        for y, z in ring:
            q = 1 - (e / max(h, k)) * cap if e else 1
            j = (nz((x * 5, y * 9 + o, z * 9)) * jit) if jit else 0
            V.append((x, y * q + dy + j, z * q + dz + j))
    F = [[i * m + j, i * m + (j + 1) % m, (i + 1) * m + (j + 1) % m, (i + 1) * m + j] for i in range(len(xs) - 1) for j in range(m)]
    F += [list(range(m))[::-1], [(len(xs) - 1) * m + j for j in range(m)]]
    return V, [f[::-1] for f in F]


def lathe(P, n=16, wave=None):
    """Vật tròn xoay quanh trục y; P là danh sách (bán kính, cao) từ dưới lên."""
    V = [((r + (wave(j / n * 2 * math.pi, i) if wave else 0)) * math.cos(j / n * 2 * math.pi), y, (r + (wave(j / n * 2 * math.pi, i) if wave else 0)) * math.sin(j / n * 2 * math.pi)) for i, (r, y) in enumerate(P) for j in range(n)]
    F = [[i * n + j, (i + 1) * n + j, (i + 1) * n + (j + 1) % n, i * n + (j + 1) % n] for i in range(len(P) - 1) for j in range(n)]
    F += [[(len(P) - 1) * n + j for j in range(n)][::-1], list(range(n))]
    return V, F


def ball(s=(1, 1, 1), sub=2, power=1.0, jit=0.0, f=2.0):
    """Khối tròn; power nhỏ hơn 1 thì vuông dần, dùng làm đá và bao bột."""
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=1); o = R.random() * 60
    V = []
    for v in bm.verts:
        p = np.array([math.copysign(abs(c) ** power, c) for c in v.co]); p *= 1 + nz(v.co, f, o) * jit; V.append(tuple(p * np.array(s)))
    F = [[v.index for v in f.verts] for f in bm.faces]; bm.free()
    return V, F


def grid(fn, nu, nv, loc=None):
    V = [fn(i / nu, j / nv) for j in range(nv + 1) for i in range(nu + 1)]
    F = [[j * (nu + 1) + i, j * (nu + 1) + i + 1, (j + 1) * (nu + 1) + i + 1, (j + 1) * (nu + 1) + i] for j in range(nv) for i in range(nu)]
    return (V, F) if loc is None else (V, F, [loc(i / nu, j / nv) for j in range(nv + 1) for i in range(nu + 1)])
