#!/usr/bin/env python3
"""Ghép hình của trò Xếp Kệ từ ảnh Blender chụp (blender/xepke.py, chế độ mau và bep).
Chạy: python3 ve/xepke.py <thư mục ảnh>. Ra: tro/hinh/xep-ke.webp (26 ô), xep-ke-tu.webp (ngăn, chỗ lẻ, cửa, ngăn kéo), xep-ke-keo.webp (ngăn kéo hẹp), hai ảnh nền, cảnh mời và hình thẻ."""
import os, sys, numpy as np
from PIL import Image, ImageChops, ImageEnhance, ImageFilter
G = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'; V = sys.argv[1].rstrip('/') + '/'; O = 144
MON = 'mut mat am ca sua banhbi banhmi noi bot giavi trung le bi bapcai phomat nen len hop dongho kem biabo nam cu tieu khan dinh'.split()
def vien(a, day=2.2, mau=(66, 34, 16)):
    """Viền nâu mảnh quanh món, cùng nét với hình vẽ tay của trại."""
    k = a.getchannel('A'); r = int(day * 2) | 1; to = k.filter(ImageFilter.MaxFilter(r + 2)).filter(ImageFilter.GaussianBlur(0.8)); n = Image.new('RGBA', a.size, mau + (0,)); n.putalpha(to); n.alpha_composite(a); return n
def ep(im, ten, toi_da, q=88, **k):
    """Lưu WebP, hạ chất lượng tới khi vừa cỡ cho phép."""
    p = G + ten
    while True:
        im.save(p, 'WEBP', quality=q, method=6, **k); n = os.path.getsize(p)
        if n <= toi_da * 1024 or q < 40: break
        q -= 4
    print(ten, im.size, f'{n / 1024:.0f} KB', 'q', q)
mo = lambda t: Image.open(V + t + '.png')
bo = Image.new('RGBA', (6 * O, 5 * O), (0, 0, 0, 0))
for i, t in enumerate(MON):
    a = mo(t).convert('RGBA'); a = ImageEnhance.Color(a).enhance(1.08); s = O - 8; b = Image.new('RGBA', (O * 3, O * 3), (0, 0, 0, 0)); b.alpha_composite(a.resize((s * 3, s * 3), Image.LANCZOS), (12, 18)); b = vien(b, 6.5 if t != 'dinh' else 4); bo.alpha_composite(b.resize((O, O), Image.LANCZOS), (i % 6 * O, i // 6 * O))
ep(bo, 'tro/hinh/xep-ke.webp', 148, 90, alpha_quality=92)
tu = Image.new('RGBA', (640, 930), (0, 0, 0, 0)); tu.alpha_composite(mo('ngan3').convert('RGBA').resize((640, 306), Image.LANCZOS), (0, 0)); tu.alpha_composite(mo('cua').convert('RGBA').resize((440, 306), Image.LANCZOS), (0, 312)); tu.alpha_composite(mo('ngan1').convert('RGBA').resize((190, 306), Image.LANCZOS), (446, 312)); tu.alpha_composite(mo('keo').convert('RGBA').resize((640, 306), Image.LANCZOS), (0, 624)); ep(tu, 'tro/hinh/xep-ke-tu.webp', 80, 86); ep(mo('keole').convert('RGBA').resize((190, 306), Image.LANCZOS), 'tro/hinh/xep-ke-keo.webp', 14, 86)
ep(mo('bep-doc').convert('RGB'), 'tro/hinh/xep-ke-nen.webp', 90, 90); ep(mo('bep-ngang').convert('RGB'), 'tro/hinh/xep-ke-nen-ngang.webp', 130, 90)
def ve(im):
    """Cảnh mời: thêm nét nâu ở mép khối cho gần với các cảnh vẽ tay khác."""
    g = np.asarray(im.convert('L').filter(ImageFilter.GaussianBlur(1.1))).astype(np.float32); y, x = np.gradient(g); e = np.clip((np.hypot(x, y) - 5) / 26, 0, 1)[..., None] * 0.62; a = np.asarray(im).astype(np.float32); return Image.fromarray((a * (1 - e) + np.array([62, 32, 14], np.float32) * e).astype(np.uint8))
c = ve(mo('bep-canh').convert('RGB')); ep(c.resize((640, 360), Image.LANCZOS), 'assets/xep-ke.webp', 44, 84)
w = 470; t = c.crop((470, 30, 470 + w, 30 + w * 3 // 4)).resize((288, 216), Image.LANCZOS); ep(ImageEnhance.Color(t).enhance(1.08), 'assets/the-xep-ke.webp', 20, 86)
