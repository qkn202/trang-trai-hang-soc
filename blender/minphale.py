# Tượng Mìn Pha Lê (4x4 ô, ~4.3m cao): bệ đá bậc thang, cửa vòm Gothic vàng sáng,
# hai cờ tím sao vàng 8 cánh, hai đèn lồng đồng, bụi cẩm tú cầu tím và quả cầu mìn pha lê cầu vồng khổng lồ.
#   xem thử:  blender -b --factory-startup -P blender/minphale.py -- xem ra.png minphale 7.2
#   xuất:     blender -b --factory-startup -P blender/minphale.py -- xuat 2048
import math
import os
import sys
import bmesh
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hangsoc as H  # noqa: E402
_A, H.main_, H.main = H.A, H.main, lambda: None
from hangsoc import pick, rr  # noqa: E402
from khoi import R, Nhom, at, ball, beam, grid, lathe  # noqa: E402
import bocu as X  # noqa: E402

pi, sin, cos = math.pi, math.sin, math.cos

DA_NEN = ('#d9aa82', '#cc9b72', '#e2b68e', '#c29168')
DA_TRUM = ('#d6a882', '#c89872', '#e0b48d', '#be8e68')
DA_VIEN = ('#e3b892', '#d4a67e', '#c89870')
VANG, VANG2, VANG3 = '#ffc830', '#e89c1c', '#ffe87a'
TIM_CO, TIM_CO2 = '#6e32ad', '#582491'
HOA_TIM = ('#c270f2', '#da90ff', '#a052d8', '#ebb4ff')
LA_TUOI = ('#5eb22f', '#76c83a', '#4c9624', '#86d646')


def nhom(ten):
    k = Nhom(ten)
    k.O = at((H.GOC[ten], 0, 0))
    k.T = k.O
    return k


def xong(k):
    k.T = np.eye(4)
    return k


def hexa_rgb(h):
    return np.array([int(h[i:i + 2], 16) / 255.0 for i in (1, 3, 5)])


def rgb_hex(c):
    c = np.clip(np.round(c * 255.0), 0, 255).astype(int)
    return f'#{c[0]:02x}{c[1]:02x}{c[2]:02x}'


def mix_hex(c1, c2, t):
    return rgb_hex(hexa_rgb(c1) * (1.0 - t) + hexa_rgb(c2) * t)


def rainbow_color(d):
    """Bảng màu cầu vồng pha lê khớp tranh vẽ (góc nhìn trước +Z):
    phía trên phải hồng san hô/cam vàng, giữa phải vàng rực, dưới phải xanh ngọc lục,
    chính giữa trước xanh ngọc cyan, trái xanh dương cobalt/tím, trên trái hồng tím neon."""
    dx, dy, dz = float(d[0]), float(d[1]), float(d[2])
    # Key anchors on unit sphere (direction, hex) — extra saturated jewel tones!
    anchors = [
        ((0.00,  0.00,  1.00), '#00e6ff'),  # Front center: electric aqua/cyan
        ((0.38, -0.46,  0.80), '#14f05c'),  # Front bottom-right: vivid emerald lime
        ((0.76,  0.06,  0.65), '#ffd800'),  # Right mid: saturated sunny gold-yellow
        ((0.62,  0.56,  0.55), '#ff7b00'),  # Upper right: glowing orange
        ((0.18,  0.86,  0.48), '#ff1e6d'),  # Top front: hot coral pink
        ((-0.52, 0.62,  0.59), '#e000ff'),  # Upper left: neon magenta
        ((-0.78, 0.05,  0.62), '#1a5cff'),  # Left mid: deep cobalt sky blue
        ((-0.58,-0.52,  0.63), '#841eff'),  # Lower left: vivid electric violet
        ((0.00, -0.82,  0.57), '#00b8ff'),  # Bottom front: bright sapphire cyan
        # Back side mirrors lushly so rotating 360° stays equally dazzling
        ((0.00,  0.15, -1.00), '#ff1fa8'),
        ((0.70,  0.40, -0.58), '#ffc400'),
        ((-0.70, 0.35, -0.62), '#3355ff'),
        ((0.40, -0.65, -0.64), '#18e090'),
        ((-0.40,-0.65, -0.64), '#961eff'),
        ((0.00,  1.00,  0.00), '#ff3890'),
        ((0.00, -1.00,  0.00), '#1eaaff'),
    ]
    wsum = 0.0
    acc = np.zeros(3, dtype=float)
    p = np.array([dx, dy, dz])
    for ad, hx in anchors:
        a = np.asarray(ad, dtype=float)
        a /= np.linalg.norm(a)
        dot = max(-1.0, min(1.0, float(np.dot(p, a))))
        w = max(0.0, (dot + 1.0) * 0.5) ** 5.0
        acc += hexa_rgb(hx) * w
        wsum += w
    c = acc / max(wsum, 1e-6)
    # Boost saturation aggressively so facets pop like radiant rainbow stained-glass gem!
    lum = float(np.dot(c, [0.299, 0.587, 0.114]))
    c = lum + (c - lum) * 1.48
    # Per-facet crystalline value contrast
    jit = 1.0 + rr(0.22)
    return rgb_hex(np.clip(c * jit, 0.0, 1.0))


def slab_ring(k, r_in, r_out, y0, h, n, cols, bev=0.022, gap=0.018):
    """Vòng phiến đá xẻ hình rẻ quạt có vát cạnh trên."""
    for i in range(n):
        a0 = (i / n) * 2.0 * pi + gap * 0.5
        a1 = ((i + 1) / n) * 2.0 * pi - gap * 0.5
        am = 0.5 * (a0 + a1)
        ri, ro = r_in + gap * 0.15, r_out - gap * 0.15 + rr(0.015)
        y1 = y0 + h + rr(0.008)
        b = min(bev, h * 0.35, (ro - ri) * 0.18)
        # 4 bottom corners, 4 mid corners, 4 bevel-top inset corners
        c_pts = [(cos(a0), sin(a0)), (cos(a1), sin(a1))]
        V = [
            (c_pts[0][0] * ri, y0, c_pts[0][1] * ri),
            (c_pts[1][0] * ri, y0, c_pts[1][1] * ri),
            (c_pts[1][0] * ro, y0, c_pts[1][1] * ro),
            (c_pts[0][0] * ro, y0, c_pts[0][1] * ro),
            (c_pts[0][0] * ri, y1 - b, c_pts[0][1] * ri),
            (c_pts[1][0] * ri, y1 - b, c_pts[1][1] * ri),
            (c_pts[1][0] * ro, y1 - b, c_pts[1][1] * ro),
            (c_pts[0][0] * ro, y1 - b, c_pts[0][1] * ro),
        ]
        # Inset top cap toward centroid
        a0i, a1i = a0 + (a1 - a0) * 0.06, a1 - (a1 - a0) * 0.06
        rii, roi = ri + b, ro - b
        V += [
            (cos(a0i) * rii, y1, sin(a0i) * rii),
            (cos(a1i) * rii, y1, sin(a1i) * rii),
            (cos(a1i) * roi, y1, sin(a1i) * roi),
            (cos(a0i) * roi, y1, sin(a0i) * roi),
        ]
        F = [
            [0, 3, 2, 1],
            [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7],
            [4, 5, 9, 8], [5, 6, 10, 9], [6, 7, 11, 10], [7, 4, 8, 11],
            [8, 9, 10, 11],
        ]
        k.add((V, F), 'dasach', pick(cols), vary=0.07)


def star_8_point(k, T, r_long=0.145, r_mid=0.088, r_in=0.036, thick=0.022, col=VANG3):
    """Ngôi sao 8 cánh 3D nổi (4 cánh dài chính + 4 cánh phụ chéo)."""
    V = [(0.0, 0.0, thick)]
    ring = []
    for i in range(16):
        a = i * pi / 8.0 + pi / 2.0
        r = r_long if i % 4 == 0 else (r_mid if i % 4 == 2 else r_in)
        ring.append((cos(a) * r, sin(a) * r))
    for x, y in ring:
        V.append((x, y, 0.0))
    for x, y in ring:
        V.append((x, y, -0.008))
    V.append((0.0, 0.0, -0.008))
    F = []
    for i in range(16):
        ni = (i + 1) % 16
        F.append([0, 1 + i, 1 + ni])
        F.append([1 + i, 17 + i, 17 + ni, 1 + ni])
        F.append([33, 17 + ni, 17 + i])
    k.add((V, F), 'vang', col, T, vary=0.02)


def banner_purple(k, angle_rad, r_drum=0.895):
    """Cờ tím viền vàng hình khiên đuôi nhọn gắn mặt trước bệ đá kèm sao vàng 8 cánh."""
    # Local coords: X tangent, Y up, Z outward from drum center
    T = at((sin(angle_rad) * r_drum, 0.96, cos(angle_rad) * r_drum), (0.0, angle_rad, 0.0))
    w, h_top, h_mid, h_bot = 0.23, 0.34, -0.14, -0.36
    # Outer gold trim plate
    def shield(hw, ht, hm, hb, z0, z1):
        pts = [(-hw, ht), (hw, ht), (hw, hm), (0.0, hb), (-hw, hm)]
        V = [(x, y, z0) for x, y in pts] + [(x, y, z1) for x, y in pts]
        F = [[4, 3, 2, 1, 0], [5, 6, 7, 8, 9]] + [[i, (i + 1) % 5, 5 + (i + 1) % 5, 5 + i] for i in range(5)]
        return V, F
    k.add(shield(w, h_top, h_mid, h_bot, -0.015, 0.028), 'vang', VANG, T, vary=0.02)
    # Inner vivid purple cloth shield slightly raised
    k.add(shield(w - 0.032, h_top - 0.03, h_mid + 0.018, h_bot + 0.048, 0.022, 0.042), 'bao', TIM_CO, T, vary=0.03)
    # Subtle top gold rod holding banner under cornice
    k.add(beam(w * 2.25, 0.052, 0.055, 0.015, 1), 'vang', VANG2, T @ at((0.0, h_top - 0.01, 0.03)), vary=0.02)
    # Raised 8-point gold compass star centered on purple banner
    star_8_point(k, T @ at((0.0, 0.02, 0.046)), r_long=0.14, r_mid=0.088, r_in=0.034, thick=0.024, col=VANG3)
    # Inner star bevel ring highlight
    star_8_point(k, T @ at((0.0, 0.02, 0.056)), r_long=0.09, r_mid=0.056, r_in=0.022, thick=0.016, col=VANG)


def gothic_window(k, r_drum=0.87):
    """Cửa sổ vòm nhọn Gothic phát sáng vàng rực ở chính giữa mặt trước bệ đá."""
    T = at((0.0, 0.44, r_drum))
    # Pointed Gothic arch curve helper (taller, sharper lancet arch)
    hw, y_spring, y_top = 0.20, 0.30, 0.66
    def arch_pts(scale=1.0, inset=0.0):
        w = hw * scale - inset
        ys = y_spring
        yt = y_top * scale - inset * 0.6
        pts = [(-w, 0.0)]
        for i in range(7):
            t = i / 6.0
            a = t * pi * 0.5
            pts.append((-w * (cos(a) ** 0.85), ys + (yt - ys) * (sin(a) ** 0.92)))
        for i in range(1, 7):
            t = i / 6.0
            a = pi * 0.5 * (1.0 - t)
            pts.append((w * (cos(a) ** 0.85), ys + (yt - ys) * (sin(a) ** 0.92)))
        pts.append((w, 0.0))
        return pts

    # Thick warm-stone Gothic frame protruding forward
    outer = arch_pts(1.28, 0.0)
    inner = arch_pts(1.00, 0.0)
    n = len(outer)
    V = [(x, y, -0.06) for x, y in outer] + [(x, y, 0.11) for x, y in outer] + \
        [(x, y, -0.06) for x, y in inner] + [(x, y, 0.11) for x, y in inner]
    F = []
    for i in range(n - 1):
        F.append([i, i + 1, n + i + 1, n + i])  # outer rim
        F.append([2 * n + i + 1, 2 * n + i, 3 * n + i, 3 * n + i + 1])  # inner rim
        F.append([n + i, n + i + 1, 3 * n + i + 1, 3 * n + i])  # front face
        F.append([i + 1, i, 2 * n + i, 2 * n + i + 1])  # back face
    k.add((V, F), 'dasach', '#e0b38a', T, vary=0.05)

    # Keystone cap at apex
    k.add(beam(0.10, 0.11, 0.15, 0.02, 1), 'dasach', '#ebc29a', T @ at((0.0, y_top * 1.21, 0.055)), vary=0.03)
    # Stone sill ledge
    k.add(beam(0.62, 0.08, 0.21, 0.022, 1), 'dasach', '#ddb085', T @ at((0.0, 0.02, 0.06)), vary=0.03)

    # Recessed glowing golden glass pane (mat='den')
    gp = arch_pts(0.98, 0.0)
    cx, cy = 0.0, 0.26
    Vg = [(cx, cy, 0.015)] + [(x, y, 0.015) for x, y in gp]
    Fg = [[0, 1 + i, 1 + i + 1] for i in range(len(gp) - 1)]
    k.add((Vg, Fg), 'den', '#ffe244', T, vary=0.0)
    # Bright inner diamond heart glow
    k.add(beam(0.14, 0.26, 0.018, 0.004, 1), 'den', '#fff8ba', T @ at((0.0, 0.30, 0.024)), vary=0.0)

    # Carved golden mullions & clean Y-tracery flush on glass plane
    k.add(beam(0.028, 0.60, 0.036, 0.006, 1), 'vang', '#d89a2c', T @ at((0.0, 0.31, 0.034)), vary=0.02)
    for s in (-1, 1):
        X.uon(k, [(0.0, 0.28, 0.034), (s * 0.095, 0.39, 0.034), (s * 0.165, 0.44, 0.034)], 0.024, 0.030, '#d89a2c', up=(0, 0, 1), mat='vang', bev=0.005, T=T)
        # Inner sub-arch diamond framing
        X.uon(k, [(s * 0.19, 0.18, 0.034), (s * 0.09, 0.34, 0.034), (0.0, 0.50, 0.034)], 0.018, 0.024, '#e6ad34', up=(0, 0, 1), mat='vang', bev=0.004, T=T)
    # Pointed gold inner rim tracery
    k.add(X.ong([(x, y, 0.036) for x, y in arch_pts(0.96, 0.0)], 0.016, 6), 'vang', '#e6ad34', T, vary=0.02)


def hydrangea_cluster(k, pos, r_main=0.23, florets=20, seed_off=0):
    """Bụi hoa cẩm tú cầu tím tròn mập gồm nhiều bông 4 cánh nhỏ xếp đều trên vòm cầu."""
    px, py, pz = pos
    # Solid soft lavender inner core so zero gaps show through
    k.add(ball((r_main * 0.86, r_main * 0.82, r_main * 0.86), 2, 1.0, 0.04), 'hoa', '#a85be0', at(pos), vary=0.06)
    # Golden-angle spherical Fibonacci placement for lush rounded pom-pom
    golden = pi * (3.0 - math.sqrt(5.0))
    for i in range(florets):
        y = 1.0 - (i / max(1, florets - 1)) * 1.45  # cover top & sides down to equator-
        if y < -0.35:
            continue
        rad = math.sqrt(max(0.0, 1.0 - y * y))
        th = golden * i + seed_off
        nx, ny, nz = cos(th) * rad, y, sin(th) * rad
        fp = (px + nx * r_main * 0.90, py + ny * r_main * 0.86, pz + nz * r_main * 0.90)
        X.hoa(k, fp, pick(HOA_TIM), r=0.064 + rr(0.012), n=4, tam='#f2d2ff', huong=(nx, ny + 0.15, nz))


def foliage_bed(k, side):
    """Lá xanh tươi rậm rạp + 2 chùm hoa cẩm tú cầu tím mập tròn mỗi bên bệ đá."""
    base_positions = [
        (side * 1.05, 0.24, 0.58, 0.27, 28, 0.3),   # big foreground purple hydrangea
        (side * 1.15, 0.46, 0.18, 0.19, 22, 1.7),   # smaller upper-side hydrangea
    ]
    # Solid dark-green bush mound cradling both hydrangeas so zero gaps appear underneath
    k.add(ball((0.36, 0.24, 0.34), 2, 0.9, 0.08), 'la', '#3e7f1d', at((side * 1.04, 0.26, 0.52)), vary=0.06)
    k.add(ball((0.26, 0.22, 0.26), 2, 0.9, 0.08), 'la', '#468a22', at((side * 1.12, 0.42, 0.20)), vary=0.06)
    for lx, ly, lz, rm, fl, sd in base_positions:
        hydrangea_cluster(k, (lx, ly + rm * 0.54, lz), r_main=rm, florets=fl, seed_off=sd)
    # Lush bright-green sculpted leaf fans hugging around the hydrangeas
    for i in range(28):
        ang = (0.34 + i * 0.029) * pi * side
        r = 0.96 + rr(0.32)
        y = 0.19 + (i % 4) * 0.10 + rr(0.04)
        fx, fz = sin(ang) * r, cos(ang) * r
        X.la_bau(
            k,
            at((fx, y, fz), (0.28 + rr(0.32), -ang + side * 0.55 + rr(0.45), 0.32 + rr(0.40))),
            L=0.38 + rr(0.09),
            w=0.24 + rr(0.05),
            c=pick(LA_TUOI),
            mat='la',
        )
    # Extra leafy collar directly beneath foreground big hydrangea
    for i in range(12):
        a = (i / 12.0) * 2.0 * pi
        tx, tz = side * 1.05 + cos(a) * 0.22, 0.58 + sin(a) * 0.22
        X.la_bau(k, at((tx, 0.22, tz), (0.18, -a, 0.22 + rr(0.18))), L=0.32, w=0.20, c=pick(LA_TUOI), mat='la')


def crystal_orb(k, center_y=2.66, R_orb=1.06):
    """Quả cầu pha lê cầu vồng khổng lồ đa diện (sub=2 icosphere = 320 mặt tam giác),
    mỗi mặt tách rời pháp tuyến phẳng, viền trắng-vàng sáng và lõi tam giác màu rực rỡ."""
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=2, radius=R_orb)
    bm.faces.ensure_lookup_table()
    T = at((0.0, center_y, 0.0))

    for f in bm.faces:
        pts = [np.array(v.co, dtype=float) for v in f.verts]
        ctr = (pts[0] + pts[1] + pts[2]) / 3.0
        n = ctr / np.linalg.norm(ctr)
        # Ensure outward winding
        if np.dot(np.cross(pts[1] - pts[0], pts[2] - pts[0]), n) < 0:
            pts = [pts[0], pts[2], pts[1]]

        # Slightly inset bright white-cream iridescent facet frame (like stained-prism bevel edges!)
        inset = 0.085
        inner = [ctr + (p - ctr) * (1.0 - inset) + n * 0.012 for p in pts]
        col = rainbow_color(n)
        # Frame strip = slightly lighter glowing pastel-white tint of facet color so edges sparkle cleanly
        edge_col = mix_hex(col, '#fffef6', 0.58)

        # Build 3 border quads (outer -> inner)
        Vq = [tuple(p) for p in pts] + [tuple(p) for p in inner]
        Fq = [[0, 1, 4, 3], [1, 2, 5, 4], [2, 0, 3, 5]]
        k.add((Vq, Fq), 'phale', edge_col, T, vary=0.02)

        # Raised sharp inner rainbow crystal facet
        k.add(([tuple(p) for p in inner], [[0, 1, 2]]), 'phale', col, T, vary=0.03)

    bm.free()


def crystal_spike(k, direction, center_y=2.66, R_orb=1.03):
    """Mũi gai mìn pha lê: hai đai vàng đồng thau chạm nổi + tinh thể lục giác cầu vồng phát ánh kim."""
    d = np.asarray(direction, dtype=float)
    d /= np.linalg.norm(d)
    # Build RIGHT-HANDED orthonormal basis (det(M) = +1) where +Y aligns with spike direction d
    ref = np.array([0.0, 0.0, 1.0]) if abs(d[1]) > 0.9 else np.array([0.0, 1.0, 0.0])
    x_ax = np.cross(ref, d)
    x_ax /= np.linalg.norm(x_ax)
    z_ax = np.cross(x_ax, d)
    M = np.eye(4)
    M[:3, 0] = x_ax
    M[:3, 1] = d
    M[:3, 2] = z_ax
    M[:3, 3] = d * (R_orb - 0.10) + np.array([0.0, center_y, 0.0])

    # Double stepped ornate 24k gold collar socket
    collar_prof = [
        (0.285, -0.02),
        (0.295,  0.05),
        (0.275,  0.085),
        (0.235,  0.105),
        (0.258,  0.135),
        (0.252,  0.185),
        (0.228,  0.215),
        (0.185,  0.225),
    ]
    k.add(lathe(collar_prof, 18), 'vang', VANG, M, vary=0.02)
    # Bright decorative gold bead ring along lower collar flange
    k.add(X.vanh([(0.290, 0.02), (0.312, 0.045), (0.290, 0.07)], 18), 'vang', VANG3, M, vary=0.01)
    k.add(X.vanh([(0.250, 0.14), (0.268, 0.16), (0.250, 0.18)], 18), 'vang', VANG2, M, vary=0.01)

    # Faceted hexagonal crystal prism spike (flat-shaded per face for razor glint)
    n_sides = 6
    r0, r1 = 0.175, 0.145
    y0, y1, y_tip = 0.19, 0.44, 0.65
    ring0 = [(cos(i / n_sides * 2 * pi) * r0, y0, sin(i / n_sides * 2 * pi) * r0) for i in range(n_sides)]
    ring1 = [(cos(i / n_sides * 2 * pi) * r1, y1, sin(i / n_sides * 2 * pi) * r1) for i in range(n_sides)]
    tip = (0.0, y_tip, 0.0)

    # Pick radiant violet->pink->gold prism palette aligned with concept art
    base_hues = ('#b24dff', '#d84dff', '#ff52b8', '#ff7878', '#ff4cb0', '#8f5aff')
    tip_hues = ('#fff47a', '#ffd268', '#ffea80', '#fff79e', '#ffc966', '#ffe878')
    for i in range(n_sides):
        ni = (i + 1) % n_sides
        # Shaft quad (split vertices for crisp flat crystal facet!)
        p0, p1, p2, p3 = ring0[i], ring0[ni], ring1[ni], ring1[i]
        # Flip winding so outward normals face out
        k.add(([p0, p3, p2, p1], [[0, 1, 2, 3]]), 'phale', base_hues[i], M, vary=0.04)
        # Crown pyramid triangle leading to radiant golden-pink apex
        k.add(([ring1[i], tip, ring1[ni]], [[0, 1, 2]]), 'phale', tip_hues[i], M, vary=0.03)


def minphale():
    """Tượng mìn pha lê khổng lồ (4x4 ô = 2.92m, cao ~4.28m): bệ đá bậc thang, cửa vòm Gothic vàng rực,
    hai cờ tím sao vàng, hai đèn lồng, cẩm tú cầu tím và quả cầu pha lê cầu vồng 12 gai."""
    k = nhom('minphale')

    # 1. Circular radial flagstone base platform (y=0.0..0.14, r=1.40)
    k.add(lathe([(0.0, 0.0), (1.36, 0.0), (1.36, 0.11), (0.0, 0.11)], 28), 'ho', '#9a7152', vary=0.03)
    slab_ring(k, 0.96, 1.40, 0.0, 0.14, 20, DA_NEN, bev=0.025, gap=0.022)

    # 2. Two circular stepped stone rings (y=0.14..0.30, y=0.30..0.45)
    k.add(lathe([(0.0, 0.11), (1.09, 0.11), (1.09, 0.27), (0.0, 0.27)], 24), 'ho', '#9e7454', vary=0.03)
    slab_ring(k, 0.84, 1.13, 0.14, 0.16, 16, DA_NEN, bev=0.022, gap=0.02)
    k.add(lathe([(0.0, 0.27), (0.95, 0.27), (0.95, 0.43), (0.0, 0.43)], 24), 'ho', '#9e7454', vary=0.03)
    slab_ring(k, 0.68, 0.99, 0.30, 0.15, 14, DA_NEN, bev=0.02, gap=0.018)

    # 3. Cylindrical stone pedestal drum (y=0.45..1.36, r=0.88)
    k.add(lathe([(0.0, 0.42), (0.835, 0.42), (0.835, 1.36), (0.0, 1.36)], 28), 'ho', '#a37858', vary=0.03)
    # 4 staggered courses of warm stone blocks leaving front opening at +Z (angle near pi/2)
    def skip_arch(a, y):
        # bocu.da_vong uses cos(a), sin(a) -> +Z is a = pi/2
        da = abs(((a - pi / 2.0 + pi) % (2.0 * pi)) - pi)
        return da < 0.27 and y < 1.12
    X.da_vong(k, 0.85, 0.45, 4, 14, 0.225, 0.13, DA_TRUM, bo=skip_arch)

    # Thick overhanging segmented cornice ring (y=1.32..1.54, r=0.98) + recessed basin top
    slab_ring(k, 0.68, 1.00, 1.33, 0.19, 14, DA_VIEN, bev=0.028, gap=0.02)
    k.add(lathe([(0.0, 1.34), (0.74, 1.34), (0.74, 1.40), (0.0, 1.40)], 24), 'dasach', '#c79a74', vary=0.04)
    # Decorative gold trim collar right under cornice
    k.add(X.vanh([(0.86, 1.29), (0.90, 1.31), (0.90, 1.34), (0.86, 1.35)], 28), 'vang', VANG2, vary=0.01)

    # 4. Front Gothic pointed-arch glowing golden window (+Z)
    gothic_window(k, r_drum=0.86)

    # 5. Two hanging purple banners with gold trim & 8-point stars flanking the arch
    banner_purple(k, 0.64, r_drum=0.90)
    banner_purple(k, -0.64, r_drum=0.90)

    # 6. Two hanging glowing golden lanterns on curved brackets at left & right sides
    for side in (-1, 1):
        ang = side * 1.18
        T_lan = at((sin(ang) * 1.06, 1.06, cos(ang) * 1.06), (0.0, ang, 0.0))
        # Curved gold scroll bracket anchored to drum under cornice
        X.uon(k, [(0.0, 0.26, -0.22), (0.0, 0.30, -0.06), (0.0, 0.24, 0.02)], 0.045, 0.048, VANG2, up=(1, 0, 0), mat='vang', bev=0.008, T=T_lan)
        X.den_long(k, T_lan @ at((0.0, 0.0, 0.0)), s=1.22, khung='#e6a628', kinh='#ffe048', canh=4)

    # 7. Lush purple hydrangea bushes & bright-green foliage + front stone sprout
    foliage_bed(k, -1)
    foliage_bed(k, 1)
    for dx, dz, yaw in ((0.0, 1.16, 0.3), (-0.09, 1.19, 2.2), (0.08, 1.20, -1.6)):
        X.la_bau(k, at((dx, 0.16, dz), (0.18, yaw, 0.3)), L=0.17, w=0.11, c=pick(LA_TUOI), mat='la')

    # 8. Ornate turned 24k gold pedestal neck cradling the giant orb (y=1.36..1.84)
    neck_prof = [
        (0.0,  1.36),
        (0.42, 1.36),
        (0.44, 1.42),
        (0.39, 1.47),
        (0.28, 1.56),
        (0.26, 1.65),
        (0.33, 1.74),
        (0.39, 1.84),
        (0.0,  1.84),
    ]
    k.add(lathe(neck_prof, 28), 'vang', VANG, vary=0.02)
    k.add(X.vanh([(0.37, 1.42), (0.45, 1.45), (0.37, 1.48)], 28), 'vang', VANG3, vary=0.01)

    # 9. Giant faceted rainbow crystal mine orb (y_c=2.76, R=1.06)
    crystal_orb(k, center_y=2.76, R_orb=1.06)

    # 10. 12 Naval-Mine crystal spikes with double gold collars (iconic 7-spike front silhouette + 360° back)
    spike_dirs = [
        (0.0, 1.0, 0.0),  # top crown spike
    ]
    for az_deg in (-52, 52, -132, 132):
        el, az = math.radians(40), math.radians(az_deg)
        spike_dirs.append((cos(el) * sin(az), sin(el), cos(el) * cos(az)))
    for az_deg in (-88, 88, -162, 162):
        el, az = math.radians(-6), math.radians(az_deg)
        spike_dirs.append((cos(el) * sin(az), sin(el), cos(el) * cos(az)))
    for az_deg in (-36, 36, 180):
        el, az = math.radians(-35), math.radians(az_deg)
        spike_dirs.append((cos(el) * sin(az), sin(el), cos(el) * cos(az)))

    for sd in spike_dirs:
        crystal_spike(k, sd, center_y=2.76, R_orb=1.03)

    return xong(k)


TEN = ('minphale',)
H.main, H.A = H.main_, _A
H.GOC = {'minphale': 5.0}
H.XOAY = {}
H.GIU = set(TEN)
H.NHOM = tuple((n, globals()[n]) for n in TEN)
H.CHE = H.AO = {n: [n] for n in TEN}
H.XEM = {n: [n] for n in TEN}
H.RA = 'nuong-minphale'
H.main()
