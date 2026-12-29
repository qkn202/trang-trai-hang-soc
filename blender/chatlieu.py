# Chất liệu tô theo nét tranh bản cũ kết hợp Style A — Cozy Glossy PBR (Playrix Township × Nintendo Stylized 3D).
# Xuất thêm lớp `pbr`: R=roughness, G=metalness, B=sheen để Three.js WebGL2 (MeshStandardMaterial + PMREM) phản sáng đúng chất từng vật liệu.
# vang: vàng/đồng thau đánh bóng 24k. nuoc: mặt nước, tia nước, kính cong phản chiếu.
import bpy

TEN = ['go', 'son', 'ngoi', 'vua', 'da', 'vai', 'gach', 'banh', 'sat', 'den', 'phong', 'bang', 'bao', 'caro', 'ho', 'men', 'ton', 'rom', 'la', 'tartan', 'dasach', 'hoa', 'len', 'vang', 'nuoc', 'longcuu', 'phale']

# (roughness, metalness, sheen) mặc định cho từng chất liệu — sẽ biến thiên nhẹ theo vân/gồ ghề để không bị nhựa đồng đều
PBR = {
    'vang':   (0.20, 0.92, 0.95),
    'nuoc':   (0.07, 0.10, 1.00),
    'sat':    (0.32, 0.80, 0.75),
    'ton':    (0.40, 0.58, 0.62),
    'men':    (0.19, 0.08, 0.90),
    'den':    (0.13, 0.10, 0.95),
    'ngoi':   (0.38, 0.04, 0.55),
    'banh':   (0.42, 0.00, 0.45),
    'go':     (0.50, 0.00, 0.34),
    'son':    (0.46, 0.00, 0.38),
    'bang':   (0.48, 0.00, 0.34),
    'la':     (0.48, 0.00, 0.38),
    'hoa':    (0.46, 0.00, 0.40),
    'da':     (0.62, 0.00, 0.22),
    'dasach': (0.58, 0.00, 0.24),
    'gach':   (0.64, 0.00, 0.20),
    'vua':    (0.76, 0.00, 0.12),
    'ho':     (0.78, 0.00, 0.10),
    'vai':    (0.72, 0.00, 0.18),
    'bao':    (0.68, 0.00, 0.26),
    'caro':   (0.72, 0.00, 0.18),
    'tartan': (0.72, 0.00, 0.18),
    'rom':    (0.76, 0.00, 0.16),
    'len':    (0.82, 0.00, 0.12),
    'phong':  (0.42, 0.02, 0.50),
    'longcuu': (0.90, 0.00, 0.10),
    'phale':   (0.06, 0.14, 1.00),
}


class N:
    def __init__(s, m):
        m.use_nodes = True; s.t = m.node_tree; s.t.nodes.clear()

    def put(s, i, v):
        if isinstance(v, bpy.types.NodeSocket): s.t.links.new(v, i)
        elif i.type == 'RGBA' and not hasattr(v, '__len__'): i.default_value = (v, v, v, 1)
        elif i.type == 'RGBA' and len(v) == 3: i.default_value = (*v, 1)
        else: i.default_value = v

    def new(s, ty, out=0, ins=None, **kw):
        n = s.t.nodes.new(ty)
        for k, v in kw.items(): setattr(n, k, v)
        for k, v in (ins or {}).items(): s.put(n.inputs[k], v)
        return n if out is None else n.outputs[out]

    def m(s, op, a, b=0.0, clamp=False): return s.new('ShaderNodeMath', 0, {0: a, 1: b}, operation=op, use_clamp=clamp)
    def mul(s, a, b): return s.m('MULTIPLY', a, b)
    def add(s, a, b): return s.m('ADD', a, b)
    def sub(s, a, b): return s.m('SUBTRACT', a, b)
    def mix(s, f, a, b, mode='MIX'): return s.new('ShaderNodeMix', 2, {0: f, 6: a, 7: b}, data_type='RGBA', blend_type=mode)
    def map(s, x, a, b, c=0.0, d=1.0): return s.new('ShaderNodeMapRange', 0, {0: x, 1: a, 2: b, 3: c, 4: d}, interpolation_type='SMOOTHSTEP')
    def vs(s, v, k): return s.new('ShaderNodeVectorMath', 0, {0: v, 1: k}, operation='MULTIPLY')
    def va(s, v, k): return s.new('ShaderNodeVectorMath', 0, {0: v, 1: k}, operation='ADD')
    def noise(s, v, sc=1.0, det=4.0, ro=0.55, dis=0.0): return s.new('ShaderNodeTexNoise', 0, {'Vector': v, 'Scale': sc, 'Detail': det, 'Roughness': ro, 'Distortion': dis})
    def voro(s, v, sc=1.0, feat='F1'): return s.new('ShaderNodeTexVoronoi', 'Distance', {'Vector': v, 'Scale': sc}, feature=feat)
    def gain(s, c, k): return s.mix(1.0, c, s.new('ShaderNodeCombineColor', 0, {0: k, 1: k, 2: k}), 'MULTIPLY')
    def xyz(s, v): n = s.new('ShaderNodeSeparateXYZ', None, {0: v}); return n.outputs


def make(ten, chu=None):
    m = bpy.data.materials.new(ten); g = N(m)
    geo = g.new('ShaderNodeNewGeometry', None); W = geo.outputs['Position']
    A = lambda n, o: g.new('ShaderNodeAttribute', o, attribute_name=n)
    base, seed, loc = A('base', 'Color'), A('seed', 'Fac'), A('loc', 'Vector')
    P = g.va(loc, g.vs(g.new('ShaderNodeCombineXYZ', 0, {0: seed, 1: seed, 2: seed}), (37.0, 19.0, 53.0)))
    wx, wy, wz = g.xyz(W); lx, ly, lz = g.xyz(loc); nx, ny, nzz = g.xyz(geo.outputs['Normal'])
    glow, snow, dist, k, reu = 0.0, 1.0, 0.012, 1.0, 0.92
    r0, met0, sh0 = PBR[ten]
    pbr_var = g.map(g.noise(P, 5.5, 2.0, 0.5), 0.25, 0.75, -0.055, 0.055)

    def tone(c, v, sc, a, det=2.0): return g.gain(c, g.map(g.noise(v, sc, det, 0.5, 0.4), 0.3, 0.7, 1 - a, 1 + a))
    def dam(f, c, k): return g.mix(f, c, g.mix(1.0, c, k, 'MULTIPLY'))

    def wood(c, q=1.0):
        """Gỗ: thớ mảnh thưa chạy dọc, vài vệt sáng, mắt gỗ hiếm."""
        c = tone(c, g.vs(P, (0.7, 3.0, 3.0)), 1.0, 0.13); line = g.map(g.noise(g.vs(P, (0.5, 15.0, 15.0)), 1.0, 2.0, 0.55, 1.1), 0.555, 0.61); lite = g.map(g.noise(g.va(g.vs(P, (0.6, 10.0, 10.0)), (9, 3, 5)), 1.0, 1.0, 0.4, 0.7), 0.56, 0.68)
        kv = g.voro(g.vs(P, (0.85, 3.4, 3.4))); knot = g.map(kv, 0.05, 0.13, 1.0, 0.0); ring = g.mul(g.map(kv, 0.13, 0.17), g.map(kv, 0.2, 0.25, 1.0, 0.0))
        c = dam(g.mul(line, 0.8), c, (0.52, 0.4, 0.34)); c = g.mix(g.mul(lite, 0.32), c, g.gain(c, 1.5)); c = dam(g.mul(g.add(knot, g.mul(ring, 0.6)), 0.7), c, (0.45, 0.33, 0.27))
        return c, g.sub(0.5, g.mul(g.add(line, knot), 0.4))

    if ten == 'go': col, h = wood(base)
    elif ten == 'son':
        c, h = wood(base); wear = g.map(g.noise(g.vs(P, (1.6, 7.0, 7.0)), 1.0, 3.0, 0.6, 0.6), 0.66, 0.7); col = g.mix(0.45, base, c); col = g.mix(g.mul(wear, 0.55), col, (0.42, 0.27, 0.15))
    elif ten == 'ton':
        c = tone(base, g.vs(P, (3.0, 0.8, 3.0)), 1.0, 0.12); rust = g.map(g.add(g.noise(P, 2.6, 4.0, 0.62), g.mul(g.map(g.noise(g.vs(P, (9.0, 0.6, 9.0)), 1.0, 2.0), 0.4, 0.7), 0.12)), 0.63, 0.7); col = g.mix(g.mul(rust, 0.7), c, (0.36, 0.15, 0.06))
        lite = g.map(g.noise(g.vs(P, (12.0, 0.5, 12.0)), 1.0, 2.0), 0.55, 0.7); col = g.mix(g.mul(lite, 0.3), col, g.gain(col, 1.6)); h = g.mul(rust, -0.3)
        pbr_var = g.add(pbr_var, g.mul(rust, 0.32))
    elif ten == 'ngoi':
        c = tone(base, P, 4.0, 0.12, 3.0); st = g.map(g.noise(g.vs(P, (10.0, 1.6, 6.0)), 1.0, 2.0, 0.5, 0.5), 0.56, 0.66); c = dam(g.mul(st, 0.4), c, (0.66, 0.5, 0.45)); lite = g.map(g.noise(g.va(g.vs(P, (7.0, 1.4, 6.0)), (4, 8, 1)), 1.0, 2.0), 0.6, 0.72); c = g.mix(g.mul(lite, 0.35), c, g.gain(c, 1.5)); col = c; h = g.mul(st, -0.3)
    elif ten == 'vua':
        c = tone(base, W, 0.9, 0.09, 3.0); st = g.map(g.noise(g.vs(W, (2.4, 2.4, 6.0)), 1.0, 2.0, 0.5, 1.6), 0.58, 0.68); c = dam(g.mul(st, 0.4), c, (0.86, 0.74, 0.58)); lite = g.map(g.noise(g.va(g.vs(W, (3.0, 3.0, 5.0)), (7, 2, 4)), 1.0, 2.0, 0.5, 1.2), 0.6, 0.7); c = g.mix(g.mul(lite, 0.4), c, (1.0, 0.95, 0.82))
        col = c; h = g.mul(g.noise(W, 5.0, 3.0), 0.35); k = 0.6
    elif ten in ('da', 'dasach'):
        c = tone(base, P, 2.4, 0.14, 3.0); fac = g.new('ShaderNodeTexVoronoi', 'Color', {'Vector': P, 'Scale': 4.5}, feature='SMOOTH_F1'); c = g.gain(c, g.map(g.xyz(fac)[0], 0.2, 0.8, 0.9, 1.1)); pit = g.map(g.noise(P, 13.0, 2.0, 0.5), 0.66, 0.7); c = dam(g.mul(pit, 0.5), c, (0.62, 0.54, 0.47))
        fi = g.noise(W, 21.0, 2.0, 0.6); mo = g.map(g.add(g.noise(W, 3.4, 4.0, 0.66), g.mul(g.sub(nzz, 0.2), 0.05)), 0.565, 0.59); col = g.mix(g.mul(mo, reu * (ten == 'da')), c, g.mix(g.map(fi, 0.42, 0.6), (0.14, 0.17, 0.02), (0.3, 0.34, 0.045))); h = g.add(g.mul(g.noise(P, 5.0, 3.0), 0.5), g.mul(mo, 0.3)); dist = 0.02
        pbr_var = g.add(pbr_var, g.mul(mo, 0.22 * (ten == 'da')))
    elif ten == 'gach': col = tone(base, P, 6.0, 0.14, 3.0); h = g.noise(P, 9.0, 3.0); k = 0.6
    elif ten == 'ho': col = tone(base, W, 7.0, 0.12, 3.0); h = 0.5
    elif ten == 'rom':
        a = g.noise(g.vs(P, (3.0, 26.0, 26.0)), 1.0, 2.0, 0.5, 1.2); c = tone(base, P, 3.0, 0.1); c = dam(g.mul(g.map(a, 0.52, 0.62), 0.75), c, (0.62, 0.44, 0.26)); col = g.mix(g.mul(g.map(a, 0.46, 0.36), 0.5), c, (1.0, 0.82, 0.36)); h = a; dist = 0.02
    elif ten == 'la': c = tone(base, P, 5.0, 0.12); up = g.map(nzz, -0.5, 0.95); col = g.mix(up, dam(1.0, c, (0.5, 0.62, 0.55)), g.mix(0.35, c, (0.62, 0.72, 0.1))); h = 0.5
    elif ten in ('vai', 'bao', 'caro', 'tartan', 'hoa', 'len'):
        fold = g.noise(g.vs(P, (5.0, 1.2, 5.0)), 1.0, 2.0, 0.5, 0.8); weave = g.add(g.new('ShaderNodeTexWave', 0, {'Vector': loc, 'Scale': 34.0, 'Distortion': 0.6}, bands_direction='X'), g.new('ShaderNodeTexWave', 0, {'Vector': loc, 'Scale': 34.0, 'Distortion': 0.6}, bands_direction='Y'))
        if ten == 'vai': s = g.m('FRACT', g.add(g.mul(lx, 1 / 0.71), 50.0)); c = g.mix(g.map(g.m('ABSOLUTE', g.sub(s, 0.5)), 0.24, 0.258), (0.62, 0.05, 0.035), (0.95, 0.62, 0.13))
        elif ten == 'caro': q = lambda t: g.map(g.m('ABSOLUTE', g.sub(g.m('FRACT', g.add(g.mul(t, 6.5), 50.0)), 0.5)), 0.23, 0.27); c = g.mix(g.mul(g.add(q(lx), q(lz)), 0.5), (0.93, 0.85, 0.68), (0.62, 0.07, 0.05))
        elif ten == 'tartan':
            v = lambda t, a, w: g.map(g.m('ABSOLUTE', g.sub(g.m('FRACT', g.add(g.mul(t, 5.5), a)), 0.5)), w, w + 0.02, 1.0, 0.0); c = g.mix(g.mul(g.add(v(lx, 50.0, 0.2), v(ly, 50.0, 0.2)), 0.42), base, g.mix(1.0, base, (0.45, 0.4, 0.4), 'MULTIPLY')); c = g.mix(g.mul(g.m('MAXIMUM', v(lx, 50.5, 0.05), v(ly, 50.5, 0.05)), 0.9), c, (0.72, 0.26, 0.03))
        else: c = base
        col = g.gain(c, g.map(fold, 0.3, 0.7, 0.86, 1.13)); h = g.add(g.mul(fold, 0.9), g.mul(weave, 0.04)); dist = 0.02
    elif ten == 'banh':
        a = g.noise(P, 5.0, 3.0, 0.5); up = g.map(nzz, -0.3, 0.9); col = g.mix(up, (0.55, 0.24, 0.05), (0.8, 0.4, 0.09)); col = g.mix(g.map(a, 0.5, 0.62), col, (0.92, 0.55, 0.16)); h = g.mul(a, 0.5); k = 0.8
    elif ten == 'sat': c = tone(base, P, 5.0, 0.12, 3.0); col = g.mix(g.map(nzz, 0.2, 1.0, 0.0, 0.26), c, (0.52, 0.54, 0.58)); h = 0.5; k = 0.55
    elif ten == 'vang':
        # Vàng 24k & đồng thau đánh bóng: vân chải vi mô dọc, catchlight ấm rực nhẹ
        brush_v = g.noise(g.vs(P, (4.0, 18.0, 18.0)), 1.0, 2.0, 0.45)
        c = tone(base, g.vs(P, (3.0, 8.0, 3.0)), 1.0, 0.08, 2.0)
        L = g.new('ShaderNodeVectorMath', 'Value', {0: geo.outputs['Normal'], 1: (-0.3, -0.55, 0.78)}, operation='DOT_PRODUCT')
        c = g.mix(g.mul(g.map(L, 0.35, 0.92), 0.28), c, g.mix(0.45, g.gain(c, 1.45), (1.0, 0.94, 0.68)))
        col = g.mix(g.mul(g.map(L, 0.93, 0.99), 0.26), c, (1.0, 0.98, 0.86))
        h = g.add(0.5, g.mul(g.sub(brush_v, 0.5), 0.14)); k = 0.35; dist = 0.008; snow = 0.35
        pbr_var = g.mul(g.sub(brush_v, 0.5), 0.08)
    elif ten == 'nuoc':
        # Nước trong & kính quang học cong: phản chiếu Fresnel bầu trời + gợn caustic mềm
        caust = g.map(g.voro(g.vs(P, (7.0, 7.0, 7.0)), 1.0, 'F1'), 0.15, 0.72, 0.0, 1.0)
        L = g.new('ShaderNodeVectorMath', 'Value', {0: geo.outputs['Normal'], 1: (-0.3, -0.55, 0.78)}, operation='DOT_PRODUCT')
        c = g.mix(g.mul(caust, 0.24), base, g.mix(0.4, base, (0.82, 0.96, 1.0)))
        c = g.mix(g.mul(g.map(L, 0.45, 0.92), 0.30), c, (0.86, 0.97, 1.0))
        col = g.mix(g.mul(g.map(L, 0.94, 0.995), 0.42), c, (1.0, 1.0, 1.0))
        h = g.add(0.5, g.mul(g.sub(caust, 0.5), 0.12)); k = 0.22; dist = 0.006; snow = 0.0
        pbr_var = 0.0
    elif ten == 'men':
        c = tone(base, P, 2.4, 0.08); L = g.new('ShaderNodeVectorMath', 'Value', {0: geo.outputs['Normal'], 1: (-0.3, -0.55, 0.78)}, operation='DOT_PRODUCT'); c = g.mix(g.mul(g.map(L, 0.45, 0.95), 0.30), c, g.gain(c, 1.7)); col = g.mix(g.mul(g.map(L, 0.95, 0.99), 0.32), c, (1.0, 0.96, 0.86)); h = 0.5; k = 0.45
    elif ten == 'den': col = tone(base, P, 5.0, 0.12); h = 0.5; glow = 1.0; snow = 0.0
    elif ten == 'phong':
        w, h = wood((0.62, 0.34, 0.13)); col = g.mix(g.map(wz, 0.3, 1.9), w, (0.98, 0.62, 0.2)); glow = g.map(wz, 0.1, 1.7, 0.3, 0.75); snow = 0.0
    elif ten == 'bang':
        w, h = wood(base); im = g.new('ShaderNodeTexImage', None, {0: g.new('ShaderNodeCombineXYZ', 0, {0: g.add(g.mul(lx, 1 / 3.5), 0.5), 1: g.add(g.mul(ly, 1 / 1.17), 0.5), 2: 0.0})}, image=chu, extension='CLIP', interpolation='Cubic').outputs[0]
        im = g.mul(im, g.map(lz, 0.0, 0.01)); t = g.map(im, 0.35, 0.65); col = g.mix(t, w, (0.1, 0.045, 0.02)); h = g.sub(h, g.mul(im, 0.8)); dist = 0.012
    elif ten == 'longcuu':
        # Lông cừu (seed >= 0): hai lớp Voronoi SMOOTH_F1 tỉ lệ 13 và 24; phần da/mặt/chân cừu (seed < 0) giữ phẳng mịn, cùng snow = 0
        la_len = g.map(seed, -0.2, 0.0)
        v1 = g.map(g.new('ShaderNodeTexVoronoi', 'Distance', {'Vector': P, 'Scale': 13.0, 'Smoothness': 0.35}, feature='SMOOTH_F1'), 0.15, 0.56, 1.0, 0.0)
        v2 = g.map(g.new('ShaderNodeTexVoronoi', 'Distance', {'Vector': g.va(P, (5.3, 8.1, 2.7)), 'Scale': 24.0, 'Smoothness': 0.35}, feature='SMOOTH_F1'), 0.15, 0.56, 1.0, 0.0)
        lon = g.add(0.5, g.mul(g.sub(g.add(g.mul(v1, 0.62), g.mul(v2, 0.38)), 0.5), la_len))
        c = dam(g.map(lon, 0.5, 0.0), base, (0.925, 0.892, 0.805))
        col = g.mix(g.map(lon, 0.5, 1.0), c, g.gain(base, 1.055))
        h = g.add(0.5, g.mul(g.sub(lon, 0.5), 0.48)); k = 0.36; dist = 0.012; snow = 0.0
        pbr_var = g.mul(g.sub(lon, 0.5), -0.04)
    elif ten == 'phale':
        # Pha lê cầu vồng đa diện: giữ nguyên sắc rực rỡ, ánh Fresnel trắng-vàng sắc nét, không ám vàng ban đêm (glow=0)
        L = g.new('ShaderNodeVectorMath', 'Value', {0: geo.outputs['Normal'], 1: (-0.28, -0.52, 0.81)}, operation='DOT_PRODUCT')
        c = g.mix(g.mul(g.map(L, 0.42, 0.92), 0.18), base, g.gain(base, 1.38))
        col = g.mix(g.mul(g.map(L, 0.90, 0.995), 0.28), c, (1.0, 0.99, 0.94))
        h = 0.5; k = 0.18; dist = 0.005; glow = 0.0; snow = 0.0; pbr_var = 0.0

    ao = lambda d: g.new('ShaderNodeAmbientOcclusion', 'AO', {'Distance': d}, samples=12)
    a0, a1, a2 = ao(0.035), ao(0.16), ao(0.9)
    bev = g.new('ShaderNodeBevel', 0, {'Radius': 0.022}, samples=6); cosb = g.new('ShaderNodeVectorMath', 'Value', {0: bev, 1: geo.outputs['Normal']}, operation='DOT_PRODUCT')
    edge = g.mul(g.map(cosb, 0.80, 0.985, 1.0, 0.0), g.map(a1, 0.48, 0.85))
    if ten not in ('den', 'phong', 'phale'):
        col = g.mix(g.mul(edge, {'la': 0.22, 'men': 0.24, 'vang': 0.48, 'nuoc': 0.28, 'bao': 0.22, 'rom': 0.26, 'hoa': 0.32, 'len': 0.14, 'longcuu': 0.10}.get(ten, 0.62)), col, g.mix(0.32, g.gain(col, 1.75), (1.0, 0.85, 0.58)))
        col = g.gain(col, g.mul(g.map(nzz, -0.5, 0.9, 0.84, 1.12), g.sub(0.88, g.mul(g.map(nx, 0.2, 0.9), 0.10))))
        low = g.map(wz, 0.0, 0.35, 1.0, 0.0); col = dam(g.mul(low, 0.10 if ten == 'longcuu' else 0.26), col, (0.90, 0.82, 0.66) if ten == 'longcuu' else (0.66, 0.56, 0.54))
        col = g.mix(1.0, col, g.mix(g.map(a1, 0.1, 0.85), (0.90, 0.82, 0.72) if ten in ('vang', 'nuoc') else (0.92, 0.85, 0.68) if ten == 'longcuu' else (0.86, 0.74, 0.66) if ten == 'len' else (0.76, 0.62, 0.56) if ten == 'hoa' else (0.50, 0.34, 0.30), (1.0, 1.0, 1.0)), 'MULTIPLY')
        # Style A: viền khe ấm mảnh gọn, bỏ mảng đen gắt trên cánh vàng/nước/men
        ink = g.map(a0, 0.28, 0.62, 1.0, 0.0)
        ink_w = {'vang': 0.18, 'nuoc': 0.08, 'men': 0.28, 'hoa': 0.28, 'len': 0.28, 'longcuu': 0.10, 'la': 0.38, 'rom': 0.38, 'sat': 0.40}.get(ten, 0.56)
        col = dam(g.mul(ink, ink_w), col, (0.88, 0.78, 0.58) if ten == 'longcuu' else (0.78, 0.60, 0.44) if ten in ('vang', 'len') else (0.64, 0.42, 0.36) if ten in ('hoa', 'men', 'nuoc') else (0.28, 0.16, 0.12))
    elif ten == 'phale':
        col = g.mix(g.mul(edge, 0.42), col, (1.0, 0.98, 0.92))
    col = g.mix(1.0, col, g.mix(g.map(a2, 0.05, 0.8), (0.90, 0.83, 0.68) if ten == 'longcuu' else (0.72, 0.60, 0.60), (1.0, 1.0, 1.0)), 'MULTIPLY')
    bump = g.new('ShaderNodeBump', 0, {'Strength': min(1.0, 0.65 * k), 'Distance': dist, 'Height': h, 'Normal': bev})
    hold = g.mul(g.mul(g.map(a1, 0.3, 0.8), g.map(g.add(nzz, g.mul(g.sub(h, 0.5), 0.35)), 0.25, 0.62)), snow)
    rough_out = g.m('ADD', r0, pbr_var, clamp=True)
    # Khe kẽ ẩm/tối hơn một chút nên giảm sheen trong hốc sâu
    sheen_out = g.mul(sh0, g.map(a1, 0.15, 0.85, 0.35, 1.0))
    out = g.new('ShaderNodeOutputMaterial', None)
    pas = {
        'mau': g.new('ShaderNodeEmission', 0, {0: col}),
        'mat': g.new('ShaderNodeEmission', 0, {0: g.new('ShaderNodeCombineColor', 0, {0: g.map(g.mul(a1, a2), 0.0, 1.0, 0.52, 1.0) if ten == 'longcuu' else g.mul(a1, a2), 1: glow, 2: hold})}),
        'pbr': g.new('ShaderNodeEmission', 0, {0: g.new('ShaderNodeCombineColor', 0, {0: rough_out, 1: met0, 2: sheen_out})}),
        'noi': g.new('ShaderNodeBsdfDiffuse', 0, {'Color': col, 'Normal': bump}),
    }
    img = g.new('ShaderNodeTexImage', None); m['img'] = img.name
    return m, (g, out, pas, img)


def chuyen(bo, lop, anh=None):
    """Nối lớp cần nướng ra đầu ra, và chọn ảnh đích."""
    for m, (g, out, pas, img) in bo.values():
        g.put(out.inputs[0], pas[lop])
        if anh: img.image = anh; g.t.nodes.active = img; img.select = True
