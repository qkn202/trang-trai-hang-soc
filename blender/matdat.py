# Bốn tấm mặt đất lặp kín bốn cạnh, dựng từng ngọn cỏ, viên sỏi rồi chụp thẳng từ trên xuống: cỏ ngắn, cỏ cao, đất nện, lòng suối.
# Mọi vật bị xô về phía sau theo góc máy quay của game, nên cỏ trong tấm trông như đang đứng chứ không nằm rạp.
#   blender -b --factory-startup -P blender/matdat.py -- <thư mục ra>     rồi  python3 blender/matdat.py nen <thư mục ra>
# Game nhuộm màu theo mùa nên chỉ giữ sáng tối. Kết quả: assets/dat/dat.webp, bốn tấm xám xếp dọc.
import math, os, sys
CANH, NET = 4.0, 640            # cạnh một tấm theo đơn vị cảnh; điểm ảnh mỗi cạnh
XO = 1 / math.tan(0.77)         # góc chúc của máy quay trong game
D = os.path.dirname(os.path.abspath(__file__)); TAM = ['co', 'cao', 'dat', 'suoi']

if 'nen' in sys.argv:
    import numpy as np
    from PIL import Image
    R = sys.argv[-1]; L = []
    for t in TAM:
        a = np.asarray(Image.open(f'{R}/{t}.png').convert('L').resize((NET, NET), Image.BOX), float)
        m, s = a.mean(), a.std(); a = 128 + (a - m) / s * {'co': 40, 'cao': 47, 'dat': 34, 'suoi': 46}[t]; L.append(np.clip(a, 4, 251))
    O = os.path.join(D, '..', 'assets', 'dat'); os.makedirs(O, exist_ok=True); f = f'{O}/dat.webp'
    Image.fromarray(np.concatenate(L).astype(np.uint8)).save(f, quality=50, method=6); print(round(os.path.getsize(f) / 1024), 'KB'); sys.exit()

import bpy
import numpy as np
RA = sys.argv[-1]; os.makedirs(RA, exist_ok=True); rng = np.random.default_rng(20)
NANG = np.array([-0.62, 0.30, 0.72]); NANG /= np.linalg.norm(NANG)  # nắng từ bên trái, hơi phía trước; trục y của tấm là phía xa máy quay


def canh():
    bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'; s.cycles.samples = 24; s.cycles.use_denoising = False; s.render.resolution_x = s.render.resolution_y = NET * 2
    s.view_settings.view_transform = 'Standard'; s.world = bpy.data.worlds.new('w'); s.world.use_nodes = True; s.world.node_tree.nodes['Background'].inputs[0].default_value = (0, 0, 0, 1)
    c = bpy.data.objects.new('may', bpy.data.cameras.new('may')); c.data.type = 'ORTHO'; c.data.ortho_scale = CANH; c.location = (CANH / 2, CANH / 2, 20); s.collection.objects.link(c); s.camera = c


def khoi(V, F, C):
    """V: đỉnh [n,3], F: mặt [m,3], C: độ sáng từng đỉnh. Lặp sang tám ô quanh, chỉ giữ phần còn dính vào khung."""
    V = V.copy(); V[:, 1] += V[:, 2] * XO; Vs, Fs, Cs, n = [], [], [], 0
    for a in (-1, 0, 1):
        for b in (-1, 0, 1):
            W = V + (a * CANH, b * CANH, 0); T = W[F]; ok = (T[:, :, 0].max(1) > 0) & (T[:, :, 0].min(1) < CANH) & (T[:, :, 1].max(1) > 0) & (T[:, :, 1].min(1) < CANH)
            if ok.any(): Vs.append(W); Fs.append(F[ok] + n); Cs.append(C); n += len(W)
    V, F, C = np.concatenate(Vs), np.concatenate(Fs), np.concatenate(Cs); m = bpy.data.meshes.new('k'); m.vertices.add(len(V)); m.vertices.foreach_set('co', V.ravel()); m.loops.add(F.size); m.loops.foreach_set('vertex_index', F.ravel().astype(np.int32)); m.polygons.add(len(F)); m.polygons.foreach_set('loop_start', np.arange(0, F.size, 3, dtype=np.int32)); m.update(calc_edges=True)
    at = m.color_attributes.new('c', 'FLOAT_COLOR', 'POINT'); at.data.foreach_set('color', np.column_stack([C, C, C, np.ones(len(C))]).ravel()); o = bpy.data.objects.new('k', m); bpy.context.scene.collection.objects.link(o)
    vl = bpy.data.materials.new('v'); vl.use_nodes = True; t = vl.node_tree; t.nodes.clear(); ra = t.nodes.new('ShaderNodeOutputMaterial'); e = t.nodes.new('ShaderNodeEmission'); q = t.nodes.new('ShaderNodeVertexColor'); q.layer_name = 'c'; t.links.new(q.outputs[0], e.inputs[0]); t.links.new(e.outputs[0], ra.inputs[0]); m.materials.append(vl)


def chup(ten): bpy.context.scene.render.filepath = f'{RA}/{ten}.png'; bpy.ops.render.render(write_still=True)


def ngon(P, dai, rong, huong, nga, sang, cong=0.6, dot=4, goc=0.32):
    """Nhiều ngọn cỏ cong: gốc sẫm, ngọn sáng, sống lá chia nửa sáng nửa tối."""
    n = len(P); t = np.linspace(0, 1, dot + 1); hx, hy = np.cos(huong), np.sin(huong); V, C = [], []
    for k in t:
        ra = nga * dai * (k ** (1 + cong)); z = dai * k * np.sqrt(np.maximum(0.15, 1 - (nga * k) ** 2 * 0.7)); w = rong * (0.62 + 1.5 * k - 2.1 * k * k if k < 0.62 else (1 - k) / 0.38 * 0.74) * 0.5
        T = np.column_stack([P[:, 0] + hx * ra, P[:, 1] + hy * ra, z]); M = np.column_stack([-hy, hx, np.zeros(n)]); doi = np.where(M[:, 0] > 0, -1, 1)[:, None]; M = M * doi  # mép trái luôn quay về nắng
        for s, g in ((1, 1.12), (0, 1.0), (-1, 0.80)): V.append(T + M * (w * s)[:, None] if s else T + (0, 0, 0.004)); C.append(sang * (goc + (1 - goc) * k ** 0.8) * g)
    V, C = np.stack(V, 1), np.stack(C, 1); F = []
    for i in range(dot):
        for j in (0, 1): a = i * 3 + j; F += [[a, a + 1, a + 4], [a, a + 4, a + 3]]
    m = V.shape[1]; return V.reshape(-1, 3), (np.array(F)[None] + (np.arange(n) * m)[:, None, None]).reshape(-1, 3), C.ravel()


def gop(L):
    V, F, C, n = [], [], [], 0
    for v, f, c in L: V.append(v); F.append(f + n); C.append(c); n += len(v)
    return np.concatenate(V), np.concatenate(F), np.concatenate(C)


def nhieu(P, k, hat):
    """Nhiễu mềm lặp theo cạnh tấm."""
    r = np.random.default_rng(hat); s = np.zeros(len(P))
    for i in range(26): g = i * 2.39996; d = k * (0.6 + 0.6 * r.random()); s += np.sin((round(d * math.cos(g)) * P[:, 0] + round(d * math.sin(g)) * P[:, 1]) * 2 * math.pi / CANH + r.random() * 6.3)
    return s / 3.6


def nen(sang): return np.array([[0, 0, -0.05], [CANH, 0, -0.05], [CANH, CANH, -0.05], [0, CANH, -0.05]], float), np.array([[0, 1, 2], [0, 2, 3]]), np.full(4, sang)


def la(P, R, huong, sang, z, canh=7):
    """Lá tròn nằm ngửa (cỏ ba lá, mã đề)."""
    n = len(P); g = np.linspace(0, 2 * math.pi, canh, endpoint=False); V = [np.column_stack([P[:, 0], P[:, 1], z])]; C = [sang * 0.72]
    for a in g: x = np.cos(a) * R * 0.92 + R * 0.55; y = np.sin(a) * R * 0.74; V.append(np.column_stack([P[:, 0] + x * np.cos(huong) - y * np.sin(huong), P[:, 1] + x * np.sin(huong) + y * np.cos(huong), z + 0.012])); C.append(sang * (1.0 + 0.16 * np.sin(a + huong + 0.8)))
    F = [[0, 1 + i, 1 + (i + 1) % canh] for i in range(canh)]; V, C = np.stack(V, 1), np.stack(C, 1); return V.reshape(-1, 3), (np.array(F)[None] + (np.arange(n) * (canh + 1))[:, None, None]).reshape(-1, 3), C.ravel()


def soi(P, R, det, sang, z, muc=2):
    """Viên sỏi méo, tô sáng tối theo nắng."""
    import bmesh
    b = bmesh.new(); bmesh.ops.create_icosphere(b, subdivisions=muc, radius=1); b.verts.ensure_lookup_table(); S = np.array([v.co[:] for v in b.verts]); T = np.array([[v.index for v in f.verts] for f in b.faces]); b.free(); L = []
    for i, p in enumerate(P):
        q = rng.normal(size=(5, 3)); q /= np.linalg.norm(q, axis=1, keepdims=True); W = S * (1 + 0.16 * np.sin((S @ q.T) * 2.6 + i).mean(1, keepdims=True) * 2); a = rng.random() * 6.3; c, s = math.cos(a), math.sin(a); W = W * (R[i] * (0.86 + rng.random() * 0.4), R[i] * (0.72 + rng.random() * 0.2), R[i] * det); W = np.column_stack([W[:, 0] * c - W[:, 1] * s, W[:, 0] * s + W[:, 1] * c, W[:, 2]])
        N = S / (0.95, 0.8, det); N = np.column_stack([N[:, 0] * c - N[:, 1] * s, N[:, 0] * s + N[:, 1] * c, N[:, 2]]); N /= np.linalg.norm(N, axis=1, keepdims=True); l = np.clip(N @ NANG, 0, 1); L.append((W + (p[0], p[1], z), T, sang[i] * (0.34 + 0.78 * l + 0.16 * np.clip(N[:, 2], 0, 1) ** 6)))
        bong = np.linspace(0, 2 * math.pi, 14, endpoint=False); B = np.column_stack([np.cos(bong) * R[i] * 1.12 + p[0] + R[i] * det * 0.75, np.sin(bong) * R[i] * 0.94 + p[1] - R[i] * det * 0.1, np.full(14, z - 0.028 + 0.0004 * (i % 40))]); B = np.vstack([[p[0], p[1], z - 0.028 + 0.0004 * (i % 40)], B]); L.append((B, np.array([[0, 1 + j, 1 + (j + 1) % 14] for j in range(14)]), np.full(15, 0.115)))
    return gop(L)


def rai(n, cach):
    """Rải điểm không chồng nhau, tính cả phần lặp qua mép."""
    P = []; o = 0
    while len(P) < n and o < n * 60:
        o += 1; p = rng.random(2) * CANH
        if P: d = np.abs(np.array(P) - p); d = np.minimum(d, CANH - d); k = np.hypot(d[:, 0], d[:, 1])
        if not P or k.min() > cach: P.append(p)
    return np.array(P)


def co():
    canh(); n = 8200; P = rng.random((n, 2)) * CANH; s = nhieu(P, 4, 1); h = 1.57 + rng.normal(0, 0.75, n) + s * 0.7  # ngọn to bản như nét cọ, từng mảng ngả cùng một phía
    L = [nen(0.13), ngon(P, 0.11 + rng.random(n) * 0.075 + 0.008 * s, 0.034 + rng.random(n) * 0.02, h, 0.45 + rng.random(n) * 0.4, 0.34 + rng.random(n) * 0.14 + 0.045 * s, goc=0.5)]
    n = 620; P = rng.random((n, 2)) * CANH; s = nhieu(P, 3, 4); P = P[s > -0.2]; n = len(P); L.append(ngon(P, 0.15 + rng.random(n) * 0.08, 0.036 + rng.random(n) * 0.018, 1.57 + rng.normal(0, 0.6, n), 0.35 + rng.random(n) * 0.5, 0.56 + rng.random(n) * 0.2, goc=0.42))
    Q = rai(12, 0.6)  # đám cỏ ba lá
    for q in Q:
        m = rng.integers(7, 15); c = q + rng.normal(0, 0.17, (m, 2)); g = rng.random(m) * 6.3; R = 0.032 + rng.random(m) * 0.016
        for k in range(3): L.append(la(c, R, g + k * 2.094, 0.42 + rng.random(m) * 0.16, 0.10 + rng.random(m) * 0.03))
    khoi(*gop(L)); chup('co')


def cao():
    canh(); n = 5200; P = rng.random((n, 2)) * CANH; L = [nen(0.055), ngon(P, 0.13 + rng.random(n) * 0.09, 0.024 + rng.random(n) * 0.014, 1.57 + rng.normal(0, 0.9, n), 0.4 + rng.random(n) * 0.5, 0.24 + rng.random(n) * 0.12, goc=0.3)]
    for q in rai(105, 0.25):  # từng khóm to nhỏ khác nhau, ngả theo gió: ngoài thấp trong cao
        m = rng.integers(10, 26); g = rng.random(m) * 6.283; b = rng.random(m) ** 0.7; to = 0.75 + rng.random() * 0.55; c = q + np.column_stack([np.cos(g), np.sin(g)]) * (0.11 * b * to)[:, None]; v = 0.36 + rng.random() * 0.16; g = 1.2 + np.angle(np.exp(1j * (g - 1.2))) * 0.72 + rng.normal(0, 0.2, m)
        L.append(ngon(c, (0.30 - 0.09 * b) * (0.75 + rng.random(m) * 0.5) * to, 0.036 + rng.random(m) * 0.022, g, 0.15 + 0.6 * b * rng.random(m), v + rng.random(m) * 0.17, cong=0.9, dot=5, goc=0.24))
    P = rai(46, 0.34); n = len(P); g = 1.57 + rng.normal(0, 0.5, n); L.append(ngon(P, 0.36 + rng.random(n) * 0.1, np.full(n, 0.012), g, 0.25 + rng.random(n) * 0.2, np.full(n, 0.55), goc=0.4))  # cọng có bông
    khoi(*gop(L)); chup('cao')


def dat():
    canh(); N = 128; u = np.linspace(0, CANH, N + 1); X, Y = np.meshgrid(u, u); P = np.column_stack([X.ravel(), Y.ravel()]); h = nhieu(P, 3, 5) * 0.55 + nhieu(P, 8, 6) * 0.30 + nhieu(P, 17, 7) * 0.13 + nhieu(P, 31, 8) * 0.07; H = h.reshape(N + 1, N + 1); gy, gx = np.gradient(H, CANH / N); l = np.clip(0.5 - gx * NANG[0] * 0.10 - gy * NANG[1] * 0.10, 0.2, 0.9)
    i, j = np.meshgrid(np.arange(N), np.arange(N)); a = (j * (N + 1) + i).ravel(); F = np.vstack([np.column_stack([a, a + 1, a + N + 2]), np.column_stack([a, a + N + 2, a + N + 1])]); L = [(np.column_stack([P, np.full(len(P), -0.05)]), F, 0.12 + 0.28 * l.ravel() + 0.05 * h)]
    for n, r0, r1 in ((420, 0.010, 0.02), (150, 0.02, 0.036), (34, 0.036, 0.062)): p = rng.random((n, 2)) * CANH if r1 < 0.03 else rai(n, r1 * 2.4); m = len(p); L.append(soi(p, r0 + rng.random(m) * (r1 - r0), 0.6, 0.40 + rng.random(m) * 0.30, 0.0, 1 if r1 < 0.03 else 2))
    n = 90; p = rng.random((n, 2)) * CANH; L.append(ngon(p, 0.05 + rng.random(n) * 0.05, np.full(n, 0.014), rng.random(n) * 6.3, np.full(n, 0.9), 0.14 + rng.random(n) * 0.1, goc=0.6))
    khoi(*gop(L)); chup('dat')


def suoi():
    canh(); L = [nen(0.13)]
    for n, r0, r1, z in ((2600, 0.012, 0.03, -0.022), (900, 0.03, 0.055, -0.01), (300, 0.055, 0.09, 0.0), (64, 0.10, 0.17, 0.02)): p = rai(n, (r0 + r1) * 0.78); m = len(p); L.append(soi(p, r0 + rng.random(m) * (r1 - r0), 0.55, 0.20 + rng.random(m) ** 1.5 * 0.42, z, 2))
    khoi(*gop(L)); chup('suoi')


if __name__ == '__main__':
    for f in (co, cao, dat, suoi): f()
