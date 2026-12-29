# Hình cho trò Dò Mìn của Harry: phiến đá lát sàn lâu đài, vách tường, bom phân của Fred và George. Cùng khối và chất liệu với các món trong trại.
#   chụp:  blender -b --factory-startup -P blender/domin.py -- mau <thư mục> da1,da2,...
#   ghép:  python3 ve/domin.py <thư mục>
import math
import os
import sys
import bpy
import numpy as np
from mathutils import Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hangsoc as H  # noqa: E402
_A, CHINH, H.main = H.A, H.main, lambda: None
import vuon as V  # noqa: E402,F401  (chỉ mượn các hàm dựng, không chạy)
import xepke as K  # noqa: E402  (mượn cách chụp và nguồn sáng)
from hangsoc import B, pick, rr  # noqa: E402
from khoi import Nhom, at, ball, beam, lathe  # noqa: E402
from vuon import ong  # noqa: E402

pi, sin, cos = math.pi, math.sin, math.cos


def nhom(ten): k = Nhom(ten); k.O = at((H.GOC[ten], 0, 0)); k.T = k.O; return k
def xong(k): k.T = np.eye(4); return k


def phien(ten, mau, goc=0.0, nut=None, reu=()):
    """Một phiến đá vuông mép vát, mặt hơi gồ; nut: vết nứt chạy qua mặt; reu: túm rêu ở góc."""
    k = nhom(ten); k.add(beam(0.96, 0.96, 0.22, 0.1, 5), 'dasach', mau, at((0, 0.1, 0), (-pi / 2, 0, 0)), vary=0.03); k.add(beam(0.7, 0.7, 0.03, 0.06, 4), 'dasach', mau, at((0, 0.215, 0), (-pi / 2, goc, 0)), vary=0.04)
    for P in nut or []: k.add(ong([(x, 0.232, z) for x, z in P], [0.009] * len(P), 5), 'dasach', '#8a6440')
    for x, z, r in reu: [k.add(ball((r * (0.6 + rr(0.2)), 0.025, r * (0.5 + rr(0.2))), 2, 1, 0.25), 'la', pick(('#8fae52', '#7d9a4c')), at((x + rr(r), 0.2, z + rr(r)))) for _ in range(5)]
    return xong(k)


def da1(): return phien('da1', '#c99a62')
def da2(): return phien('da2', '#c0915a', 0.03, [[(-0.34, -0.2), (-0.12, -0.08), (-0.02, 0.1), (0.16, 0.16)]])
def da3(): return phien('da3', '#cfa16a', -0.03, None, ((-0.36, 0.36, 0.09),))
def da4(): return phien('da4', '#c4955e', 0.0, [[(0.34, -0.3), (0.2, -0.1), (0.24, 0.12)]], ((0.36, -0.36, 0.08),))


def vach():
    """Mảng tường lâu đài nhìn từ trên xuống: gạch đá xám cao hơn sàn, rêu ở kẽ."""
    k = nhom('vach'); k.add(beam(0.98, 0.98, 0.3, 0.03, 2), 'da', '#4d4740', at((0, 0.15, 0), (-pi / 2, 0, 0)))
    for z, L in ((-0.33, ((-0.26, 0.42), (0.23, 0.5))), (0.0, ((-0.34, 0.27), (0.04, 0.43), (0.38, 0.19))), (0.33, ((-0.2, 0.54), (0.28, 0.38)))):
        for x, w in L: k.add(beam(w, 0.29, 0.12 + rr(0.03), 0.05, 3), 'da', pick(('#8d857a', '#7f776c', '#999084')), at((x, 0.36 + rr(0.015), z), (-pi / 2, rr(0.02), 0)), vary=0.05)
    for x, z in ((-0.05, -0.17), (0.3, 0.17), (-0.42, 0.2)): k.add(ball((0.07, 0.03, 0.04), 1, 1, 0.3), 'la', '#7d9a4c', at((x, 0.42, z)))
    return xong(k)


def than_bom(k, mau='#7a5630'):
    k.add(ball((0.39, 0.37, 0.39), 4, 1.0, 0.035), 'men', mau, at((0, 0.38, 0))); [k.add(ball((0.075, 0.05, 0.075), 2, 1.0, 0.1), 'men', '#5f4224', at((cos(a) * 0.3, 0.38 + sin(a * 1.7) * 0.18, sin(a) * 0.3))) for a in (0.3, 1.3, 2.2, 3.4, 5.0)]
    k.add(lathe([(0.0, 0.79), (0.13, 0.78), (0.14, 0.73), (0.12, 0.69)][::-1], 20), 'vang', '#d8a03c'); k.add(lathe([(0.395, 0.34), (0.41, 0.38), (0.395, 0.42)], 34), 'bao', '#c8452c')


def bom():
    """Bom phân: viên tròn nâu có đai đỏ, ngòi đang xì tia lửa, khói xanh."""
    k = nhom('bom'); than_bom(k); k.add(ong([(0, 0.78, 0), (0.06, 0.92, 0.02), (0.18, 0.98, 0.04), (0.27, 0.93, 0.05)], [0.028, 0.026, 0.024, 0.022], 8), 'bao', '#efdcae')
    for i in range(9): a = i * 0.7; k.add(ong([(0.27, 0.93, 0.05), (0.27 + cos(a) * 0.12, 0.93 + sin(a) * 0.12, 0.08)], [0.02, 0.004], 5), 'den', '#ffce4a')
    k.add(ball((0.055, 0.055, 0.055), 2), 'den', '#fff2a8', at((0.27, 0.93, 0.06))); [k.add(ball((r, r, r * 0.8), 2, 1.0, 0.08), 'bao', '#9cc25e', at((x, y, 0.1))) for x, y, r in ((-0.36, 0.8, 0.1), (-0.24, 0.95, 0.075), (-0.44, 0.98, 0.06))]; return xong(k)


def bomgo():
    """Bom đã gỡ: ngòi cắt cụt, buộc dây ruy băng xanh."""
    k = nhom('bomgo'); than_bom(k, '#8a6a46'); k.add(ong([(0, 0.78, 0), (0.03, 0.86, 0.01)], [0.03, 0.03], 8), 'bao', '#efdcae'); k.add(lathe([(0.4, 0.32), (0.42, 0.38), (0.4, 0.44)], 34), 'bao', '#3f8f5a')
    for s in (-1, 1): k.add(ball((0.13, 0.085, 0.05), 3), 'bao', '#4fae6e', at((s * 0.14, 0.42, 0.43), (0, s * 0.25, s * 0.45))); k.add(ball((0.055, 0.12, 0.03), 2), 'bao', '#3f9a5c', at((s * 0.09, 0.26, 0.42), (0.2, 0, s * 0.5)))
    k.add(ball((0.055, 0.06, 0.05), 2), 'bao', '#2f7a48', at((0, 0.39, 0.46))); return xong(k)


TEN = ('da1', 'da2', 'da3', 'da4', 'vach', 'bom', 'bomgo')


def chup(sc, bo, O, canh=256):
    """Phiến đá và vách: nhìn thẳng từ trên xuống, khít một ô. Bom: nhìn hơi từ trên."""
    K.sang(sc, bo); cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.type = 'ORTHO'; w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = (0.95, 0.9, 0.84, 1); bg.inputs[1].default_value = 0.6
    s = bpy.data.lights.new('nang', 'SUN'); s.energy = 2.9; s.angle = 0.2; s.color = (1, 0.94, 0.82); so = bpy.data.objects.new('nang', s); sc.collection.objects.link(so)
    sc.render.film_transparent = True; sc.cycles.samples = 48; sc.cycles.use_denoising = True; sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'; sc.render.resolution_x = sc.render.resolution_y = canh
    for ten in ''.join(H.A[2:]).split(','):
        for n, o in O.items(): o.hide_render = n != ten
        phang = ten.startswith('da') or ten == 'vach'; p = pi / 2 if phang else 0.42; g = H.GOC[ten]; d = Vector((0, -cos(p), sin(p))); q = d.to_track_quat('Z', 'Y') if not phang else Vector((0, 0.0001, 1)).to_track_quat('Z', 'Y'); so.rotation_euler = Vector((-0.75, 0.75, 0.95) if phang else (-0.55, -0.9, 0.95)).to_track_quat('Z', 'Y').to_euler()
        if phang: cam.data.ortho_scale = 1.0; cam.location = (g, 0, 30); cam.rotation_euler = (0, 0, 0)
        else: u = q @ Vector((0, 1, 0)); P = [v.co for v in O[ten].data.vertices]; b = [v.dot(u) for v in P]; a = [v.x for v in P]; cam.data.ortho_scale = max(max(a) - min(a), max(b) - min(b)) + 0.1; cam.location = Vector(((max(a) + min(a)) / 2, 0, 0)) + u * ((max(b) + min(b)) / 2) + d * 40; cam.rotation_euler = q.to_euler()
        cam.data.clip_end = 120; sc.render.filepath = os.path.abspath(os.path.join(H.A[1], ten + '.png')); bpy.ops.render.render(write_still=True); print('PB chụp', ten)


if __name__ == '__main__':
    H.main, H.A = CHINH, _A
    H.GOC = {n: 6.0 * (i + 1) for i, n in enumerate(TEN)}
    H.NHOM = tuple((n, globals()[n]) for n in TEN)
    H.chup_mau = chup
    if H.A[0] == 'mau': H.main()
