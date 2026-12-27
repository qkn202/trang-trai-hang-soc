# Bốn món của Vườn Thủ: bù nhìn đội nồi (mặt trước, mặt sau), thùng cà rốt, giọt nắng, ụ đất. Xuất thẳng hình 2D nền trong.
#   blender -b --factory-startup -P blender/vatvuon.py -- <thư mục ra> [tên]
import math
import os
import random
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy  # noqa: E402
import hangsoc as H  # noqa: E402
_A, H.main_, H.main = H.A, H.main, lambda: None
import vuon as V  # noqa: E402,F401
import chatlieu  # noqa: E402
from hangsoc import B, DA, GO, GO2, GO3, GO4, pick, rr  # noqa: E402
from khoi import Nhom, at, ball, beam, lathe  # noqa: E402
from vuon import ROM, ong  # noqa: E402
from mathutils import Vector  # noqa: E402

pi, sin, cos = math.pi, math.sin, math.cos
NN = random.Random(5)
LA = ('#5f9a38', '#74ad3f', '#4b8431', '#86bd4c')
DAT = ('#6b4327', '#5a3720', '#7a4e2f', '#4f2f1b')
def moi(ten): k = Nhom(ten); k.O = k.T = at(); return k
def dat(k, n, rx, rz, y, s=1.0, lo=0.0):
    """Cục đất vụn rải thành ụ."""
    for _ in range(n): a = NN.random() * 2 * pi; u = math.sqrt(NN.random()) * (1 - lo) + lo; r = (0.03 + NN.random() * 0.045) * s; k.add(ball((r * 1.2, r * 0.85, r), 1, 0.8, 0.35), 'bao', pick(DAT), at((cos(a) * rx * u, y(u), sin(a) * rz * u), (rr(1), rr(3), rr(1))))


def bunhin():
    """Bù nhìn đội nồi thủng, áo tuýt xanh vá, cầm cào như cầm thương."""
    k = moi('bunhin'); AO, QU, VA = '#5d7d3f', '#7a5232', '#c9803a'
    k.add(ong([(0, -0.02, 0), (0.01, 0.5, 0)], [0.05, 0.05], 8, 0.12), 'go', GO)
    for s in (-1, 1):
        k.add(ong([(s * 0.11, 0.62, 0), (s * 0.15, 0.4, 0.03), (s * 0.17, 0.17, 0.05)], [0.13, 0.125, 0.105], 12, 0.14), 'bao', QU)
        for i in range(14): a = i * 0.45; k.add(ong([(s * 0.17 + cos(a) * 0.05, 0.2, 0.05 + sin(a) * 0.05), (s * 0.17 + cos(a) * (0.12 + abs(rr(0.05))), 0.03 + abs(rr(0.05)), 0.05 + sin(a) * 0.13)], [0.014, 0.009], 4), 'bao', pick(ROM))
    gap = lambda a, i: 0.018 * sin(a * 6 + i) * (1 - i / 7)
    k.add(lathe([(0.3, 0.5), (0.315, 0.54), (0.31, 0.72), (0.27, 0.92), (0.25, 1.06), (0.17, 1.16), (0.08, 1.19)], 30, gap), 'bao', AO); k.add(lathe([(0.3, 0.68), (0.322, 0.71), (0.312, 0.75)], 26), 'go', '#6f4327'); k.add(beam(0.11, 0.1, 0.03, 0.01, 1), 'men', '#e0a83a', at((0.0, 0.715, 0.315)))
    for p, c, r in (((0.15, 0.9, 0.225), VA, (0.0, 0.6, 0.12)), ((-0.17, 0.6, 0.255), '#4f7fa8', (0, -0.6, -0.1)), ((0.02, 0.92, -0.262), '#c9803a', (0, 0, 0.14)), ((-0.16, 0.62, -0.26), '#a8483a', (0, 0.5, -0.1))): k.add(beam(0.13, 0.13, 0.02, 0.012, 1), 'bao', c, at(p, r))
    for i in range(3): k.add(ball((0.03, 0.03, 0.016), 1), 'men', '#e0a83a', at((0, 0.84 + i * 0.09, 0.272 - i * 0.012)))
    for s in (-1, 1):
        k.add(beam(0.16, 0.09, 0.03, 0.012, 1), 'bao', '#486633', at((s * 0.085, 1.1, 0.2), (-0.5, s * 0.3, s * 0.75)))
        k.add(ong([(s * 0.17, 1.06, 0.0), (s * 0.34, 0.94, 0.08), (s * 0.3, 0.8, 0.27), (s * 0.17, 0.8 + s * 0.09, 0.37)], [0.1, 0.105, 0.1, 0.085], 13, 0.14), 'bao', AO)
        k.add(beam(0.12, 0.1, 0.03, 0.012, 1), 'bao', VA if s > 0 else '#4f7fa8', at((s * 0.375, 0.92, 0.1), (0, s * 1.2, 0)))
        for i in range(13): a = i * 0.483; k.add(ong([(s * 0.17 + cos(a) * 0.03, 0.8 + s * 0.09 + sin(a) * 0.04, 0.38), (s * 0.1 + cos(a) * 0.09, 0.8 + s * 0.1 + sin(a) * 0.09, 0.47 + rr(0.03))], [0.013, 0.008], 4), 'bao', pick(ROM))
    # cào gỗ
    k.T = k.O @ at((0.02, 0.8, 0.42), (0.12, 0, -1.02)); k.add(ong([(0, -0.62, 0), (0.01, 0, 0), (0, 0.78, 0)], [0.028, 0.031, 0.027], 8, 0.08), 'go', GO3); k.add(beam(0.44, 0.06, 0.06, 0.012, 2), 'go', GO2, at((0, 0.8, 0))); [k.add(ong([(x, 0.8, 0), (x, 0.8, 0.13), (x, 0.79, 0.16)], [0.018, 0.015, 0.008], 6), 'go', GO4 if i % 2 else GO) for i, x in enumerate((-0.19, -0.095, 0, 0.095, 0.19))]; k.T = k.O
    # khăn, đầu
    for i in range(11): a = i / 11 * 2 * pi; k.add(ball((0.075, 0.055, 0.06), 1, 1, 0.1), 'bao', '#b8432f' if i % 2 else '#e0a83a', at((cos(a) * 0.15, 1.2 + 0.015 * sin(a * 2), sin(a) * 0.14), (0, -a, 0)))
    k.add(ball((0.235, 0.24, 0.22), 3, 0.92, 0.05), 'bao', '#e5c48d', at((0, 1.42, 0))); [k.add(ball((0.034, 0.042, 0.02), 3), 'men', '#3a2418', at((s * 0.085, 1.425, 0.2), (0, s * 0.35, 0))) for s in (-1, 1)]; k.add(ball((0.036, 0.028, 0.05), 2), 'bao', '#d98a3d', at((0, 1.375, 0.225))); [k.add(ball((0.05, 0.036, 0.016), 2), 'bao', '#e8906a', at((s * 0.145, 1.355, 0.165), (0, s * 0.7, 0))) for s in (-1, 1)]
    k.add(ong([(-0.1, 1.33, 0.186), (-0.075, 1.3, 0.198), (-0.035, 1.28, 0.207), (0.0, 1.274, 0.21), (0.035, 1.28, 0.207), (0.075, 1.3, 0.198), (0.1, 1.33, 0.186)], [0.011] * 7, 6), 'bao', '#5a2a1c'); [k.add(ong([(x, 1.262 + abs(x) * 0.34, 0.214 - abs(x) * 0.12), (x, 1.3 + abs(x) * 0.34, 0.214 - abs(x) * 0.12)], [0.007] * 2, 4), 'bao', '#5a2a1c') for x in (-0.05, 0.0, 0.05)]
    for i in range(22): a = i / 22 * 2 * pi; k.add(ong([(cos(a) * 0.19, 1.55, sin(a) * 0.18), (cos(a) * 0.29, 1.44 + rr(0.05), sin(a) * 0.27)], [0.014, 0.008], 4), 'bao', pick(ROM)) if abs(a - pi / 2) > 0.62 else None
    # nồi úp ngược, hai quai, một vết lõm
    k.T = k.O @ at((0, 1.545, -0.01), (-0.08, 0.3, -0.13)); k.add(lathe([(0.285, 0.0), (0.305, 0.012), (0.3, 0.04), (0.272, 0.05), (0.27, 0.16), (0.245, 0.245), (0.15, 0.285), (0.0, 0.295)], 30, lambda a, i: -0.035 * max(0, cos(a - 0.7)) ** 6 * (2 < i < 7)), 'sat', '#b3c0ca')
    for s in (-1, 1): k.add(ong([(s * 0.265, 0.1, -0.07), (s * 0.35, 0.1, -0.05), (s * 0.35, 0.1, 0.05), (s * 0.265, 0.1, 0.07)], [0.018] * 4, 7), 'sat', '#6d7880')
    k.add(ong([(0, 0.28, 0), (0, 0.33, 0)], [0.03, 0.036], 9), 'sat', '#6d7880'); k.T = k.O; return k


def carot():
    """Thùng gỗ thấp đầy đất, năm củ cà rốt mập nhô vai."""
    k = moi('carot')
    for z, r in ((0.3, 0.0), (-0.3, 0.0)): [B(k, 1.34, 0.13, 0.05, (0, 0.08 + i * 0.145, z * (1 + i * 0.03)), (rr(0.02), 0, rr(0.012)), pick((GO, GO2, GO3))) for i in range(2)]
    for x in (-0.66, 0.66): [B(k, 0.6, 0.13, 0.05, (x, 0.08 + i * 0.145, 0), (0, pi / 2, rr(0.012)), pick((GO, GO2, GO3))) for i in range(2)]; [B(k, 0.36, 0.075, 0.075, (x * 0.99, 0.17, z), (0, 0, pi / 2), GO4) for z in (-0.32, 0.32)]
    k.add(ball((0.64, 0.1, 0.29), 3, 0.6, 0.1), 'bao', DAT[1], at((0, 0.25, 0))); dat(k, 150, 0.6, 0.26, lambda u: 0.335 - u * u * 0.07, 0.8)
    for i, (x, z, s) in enumerate(((-0.47, 0.03, 0.92), (-0.23, 0.1, 1.08), (0.03, 0.02, 1.2), (0.28, 0.11, 1.05), (0.5, 0.02, 0.9))):
        q = at((x, 0.3, z), (rr(0.12) + 0.1, rr(3), rr(0.16)), s); k.add(lathe([(0.0, -0.12), (0.075, -0.1), (0.1, 0.0), (0.112, 0.06), (0.1, 0.12), (0.06, 0.152), (0.025, 0.15), (0.0, 0.145)], 18, lambda a, j: 0.004 * sin(a * 5 + j * 2)), 'bao', ('#f0801f', '#f59331')[i % 2], q)
        for j in range(9):
            a = j * 0.698 + rr(0.2); L = 0.26 + abs(rr(0.09)); P = [(0, 0.14, 0), (cos(a) * 0.05, 0.14 + L * 0.55, sin(a) * 0.05), (cos(a) * (0.1 + 0.04 * (j % 3)), 0.14 + L, sin(a) * 0.12)]; k.add(ong(P, [0.014, 0.011, 0.007], 5), 'bao', '#5f9a38', q)
            for m in range(5): u = 0.45 + m * 0.14; y = 0.14 + L * u; e = 0.02 + 0.085 * u; [k.add(ball((0.05, 0.012, 0.024), 1, 1, 0.25), 'bao', pick(LA), q @ at((cos(a) * e + s_ * sin(a) * 0.035, y, sin(a) * e - s_ * cos(a) * 0.035), (rr(0.6), -a + s_ * 0.9, 0.5 + rr(0.3)))) for s_ in (-1, 1)]
    q = at((0.62, 0.05, 0.42), (0.4, 0.5, 1.1), 0.9); k.add(lathe([(0.0, -0.13), (0.015, -0.09), (0.07, -0.02), (0.085, 0.045), (0.06, 0.1), (0.0, 0.115)], 16), 'men', '#d6426e', q); [k.add(ball((0.11, 0.012, 0.045), 2, 1, 0.12), 'bao', pick(LA), q @ at((cos(a) * 0.07, 0.17, sin(a) * 0.07), (0, -a, 1.0))) for a in (0.2, 2.2, 4.2)]
    return k


def hang():
    """Ụ đất chuột chũi: đất tơi, đá con, cỏ đứt, một cái lỗ ở giữa."""
    k = moi('hang'); vai = lambda u: 0.02 + 0.3 * math.exp(-((u - 0.46) / 0.27) ** 2)
    k.add(lathe([(0.2, -0.05), (0.21, 0.05), (0.25, 0.2), (0.33, 0.27), (0.45, 0.24), (0.6, 0.12), (0.76, 0.02), (0.8, -0.04)], 34, lambda a, i: 0.03 * sin(a * 4 + i) + 0.02 * sin(a * 9 + i * 2)), 'bao', DAT[0], at((0, 0, 0), (0, 0, 0))); k.add(ball((0.27, 0.03, 0.27), 2), 'bao', '#1d1009', at((0, 0.06, 0)))
    dat(k, 330, 0.78, 0.78, vai, 1.15, 0.33); [k.add(ball((0.06, 0.045, 0.05), 2, 0.8, 0.22), 'da', pick(DA), at((cos(a) * r, vai(r / 0.78) + 0.02, sin(a) * r), (rr(0.5), a, 0))) for a, r in ((0.9, 0.6), (1.4, 0.72), (2.3, 0.62), (0.2, 0.7), (3.0, 0.7), (4.4, 0.6), (1.9, 0.5))]
    for i in range(34): a = i * 0.77; r = 0.74 + rr(0.1); h = 0.12 + abs(rr(0.1)); k.add(ong([(cos(a) * r, -0.01, sin(a) * r), (cos(a) * (r + 0.02), h * 0.6, sin(a) * (r + 0.02)), (cos(a) * (r + 0.08), h, sin(a) * (r + 0.08))], [0.016, 0.012, 0.003], 4), 'bao', pick(LA))
    return k


def nang():
    """Giọt nắng: bi mật ong có mặt cười khắc nổi, tám cánh nắng."""
    k = moi('nang'); k.O = k.T = at((0, 0.7, 0), (-0.55, 0, 0))
    for i in range(8):
        for j, (r, w, c, z) in enumerate(((0.5, 0.15, '#ffb21e', -0.05), (0.44, 0.1, '#ffd34a', 0.0))): a = i * pi / 4 + pi / 8 * 0; k.add(ball((w, 0.21, 0.06), 4), 'men', c, at((cos(a) * r, sin(a) * r, z), (0, 0, a - pi / 2)))
    k.add(ball((0.4, 0.4, 0.27), 4), 'men', '#ffc42e'); k.add(ong([(cos(t) * 0.34, sin(t) * 0.34, 0.135) for t in (i * pi / 16 for i in range(33))], [0.02] * 33, 6), 'men', '#ffe27a')
    for s in (-1, 1): k.add(ong([(s * (0.135 + 0.055 * cos(q)), 0.06 + 0.05 * sin(q), 0.245 + 0.012 * (1 - cos(q) * 0.5 * 1)) for q in (i * pi / 8 for i in range(9))], [0.021] * 9, 8), 'men', '#8a4608'); k.add(ball((0.055, 0.036, 0.02), 3), 'men', '#ff8f3a', at((s * 0.225, -0.04, 0.215)))
    k.add(ong([(-cos(q) * 0.125, -0.04 - 0.1 * sin(q), 0.262) for q in (i * pi / 10 for i in range(11))], [0.021] * 11, 8), 'men', '#8a4608'); return k


BO = {'bunhin': (bunhin, (0.0, 0.92, 0.1), 0.42, 0.34, 5.2, (760, 860)), 'bunhinsau': (bunhin, (0.0, 0.92, 0.0), pi + 0.45, 0.4, 5.2, (760, 860)), 'carot': (carot, (0, 0.3, 0), 0.12, 0.5, 4.6, (1000, 640)), 'hang': (hang, (0, 0.1, 0), 0.0, 0.62, 5.2, (1000, 600)), 'nang': (nang, (0, 0.7, 0), 0.0, 0.55, 4.3, (760, 760))}
def main():
    ra = _A[0]; os.makedirs(ra, exist_ok=True)
    for n in (_A[1:] or BO):
        f, t, yaw, do, xa, kt = BO[n]; bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; chu = bpy.data.images.load(os.path.join(H.DAY, 'chu.png')); chu.colorspace_settings.name = 'Non-Color'; bo = {q: chatlieu.make(q, chu) for q in chatlieu.TEN}; f().mesh([bo[q][0] for q in chatlieu.TEN], chatlieu.TEN); chatlieu.chuyen(bo, 'noi')
        sc.render.engine = 'CYCLES'; c = sc.cycles; pr = bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type = 'METAL'; pr.get_devices()
        for d in pr.devices: d.use = d.type == 'METAL'
        c.device = 'GPU'; sc.view_settings.view_transform = 'Standard'; cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.sensor_fit = 'HORIZONTAL'; cam.data.angle = math.radians(24 * kt[0] / 860)
        t = Vector((t[0], -t[2], t[1])); d = Vector((sin(yaw) * cos(do), -cos(yaw) * cos(do), sin(do))); cam.location = t + d * xa; cam.rotation_euler = d.to_track_quat('Z', 'Y').to_euler(); R = cam.rotation_euler.to_matrix()
        for e, g, mau, v in ((4.6, 0.05, (1, 0.93, 0.8), (-0.55, 0.75, 0.6)), (1.5, 0.6, (0.7, 0.85, 1.0), (0.9, 0.1, 0.35)), (3.0, 0.2, (1, 0.95, 0.75), (0.5, 0.75, -0.7))): s = bpy.data.lights.new('s', 'SUN'); s.energy = e; s.angle = g; s.color = mau; so = bpy.data.objects.new('s', s); sc.collection.objects.link(so); so.rotation_euler = (R @ Vector(v)).to_track_quat('Z', 'Y').to_euler()
        w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = next(q for q in w.node_tree.nodes if q.type == 'BACKGROUND'); bg.inputs[0].default_value = (0.75, 0.78, 0.86, 1); bg.inputs[1].default_value = 0.8
        sc.render.film_transparent = True; sc.render.resolution_x, sc.render.resolution_y = kt; c.samples = 48; c.use_denoising = True; sc.render.image_settings.color_mode = 'RGBA'; sc.render.filepath = os.path.join(os.path.abspath(ra), n + '.png'); bpy.ops.render.render(write_still=True)
main()
