#!/usr/bin/env python3
"""Ghép hình của trò Bắn Cá từ hai bức tranh của bản cũ: tám ô sinh vật Hồ Đen và cảnh đáy hồ
(git show "8ade527^:public/sprites/..." black_lake_creatures.webp, black_lake_underwater_bg.webp).
Chạy: python3 ve/banca.py <thư mục hình cũ>. Ra: tro/hinh/ban-ca.webp, hai ảnh nền, cảnh mời và hình thẻ.
Bệ đá đặt súng: ảnh ngang (640, 618) trên 1280 x 720, ảnh dọc (320, 1010) trên 640 x 1280. Trang canh súng theo đúng hai điểm này."""
import os, sys
from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFilter
G = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'; C = sys.argv[1].rstrip('/') + '/'
def ep(a, ten, kb, q=90, **k):
    while True:
        a.save(G + ten, 'WEBP', quality=q, method=6, **k); n = os.path.getsize(G + ten) / 1024
        if n <= kb or q < 50: break
        q -= 4
    print(ten, a.size, round(n), 'KB q', q)
ca = Image.open(C + 'black_lake_creatures.webp').convert('RGBA'); n = Image.open(C + 'black_lake_underwater_bg.webp').convert('RGB')
ep(ca, 'tro/hinh/ban-ca.webp', 125, 90, alpha_quality=90); ep(n, 'tro/hinh/ban-ca-nen-ngang.webp', 130, 88)
def doc_(w, h, x0, x1, y0, y1):
    """Mặt nạ mềm: đậm trong khoảng [x0, x1] x [y0, y1], tan dần ra mép."""
    L = lambda v, a: 0 if a <= 0 else max(0, min(255, int(255 * v / a))); mx = Image.new('L', (w, 1)); mx.putdata([min(L(x, x0) if x < x0 else 255, L(w - 1 - x, w - x1) if x > x1 else 255) for x in range(w)]); my = Image.new('L', (1, h)); my.putdata([min(L(y, y0) if y < y0 else 255, L(h - 1 - y, h - y1) if y > y1 else 255) for y in range(h)]); return ImageChops.multiply(mx.resize((w, h)), my.resize((w, h)))
W, H = 640, 1280; d = Image.new('RGB', (W, H))
d.paste(n.crop((452, 0, 828, 588)).resize((640, 1000), Image.LANCZOS), (0, 0))
day = n.crop((320, 500, 960, 720)); d.paste(day, (0, 892), doc_(640, 220, 0, 640, 90, 220))
cat = n.crop((320, 690, 960, 720)).resize((640, 250), Image.BICUBIC).filter(ImageFilter.GaussianBlur(14)); toi = Image.new('RGB', cat.size, (3, 44, 58)); dam = Image.linear_gradient('L').resize(cat.size).point(lambda v: min(255, int(70 + v * 1.1))); cat = Image.composite(toi, cat, dam); d.paste(cat, (0, H - 250), doc_(640, 250, 0, 640, 85, 250))
for x0, x1, trai in ((0, 330, True), (940, 1280, False)):
    p = n.crop((x0, 90, x1, 720)); k = 0.72; p = p.resize((int(p.width * k), int(p.height * k)), Image.LANCZOS); m = doc_(p.width, p.height, 0 if trai else int(p.width * 0.3), int(p.width * 0.7) if trai else p.width, 70, p.height - 46); d.paste(p, (-52 if trai else W - p.width + 52, 1130 - p.height), m)
ep(d, 'tro/hinh/ban-ca-nen.webp', 110, 88)
o = lambda i, s, lat=False: (lambda a: a.transpose(Image.FLIP_LEFT_RIGHT) if lat else a)(ca.crop((i % 4 * 256, i // 4 * 256, i % 4 * 256 + 256, i // 4 * 256 + 256))).resize((s, s), Image.LANCZOS)
def canh(cat_, kt, ds, sang=1.08):
    """Dựng một cảnh nhỏ: cắt nền rồi thả các con vào; con nằm trong lưới bong bóng thì có vòng sáng."""
    S = 2; c = n.crop(cat_).resize((kt[0] * S, kt[1] * S), Image.LANCZOS).convert('RGBA')
    for i, x, y, s, lat, luoi, xoay in ds:
        a = o(i, s * S, lat).rotate(xoay, Image.BICUBIC, True); b = Image.new('RGBA', a.size, (2, 18, 28, 0)); b.putalpha(a.getchannel('A').point(lambda v: v // 2)); q = (x * S - a.width // 2, y * S - a.height // 2)
        if luoi:
            r = int(s * S * 0.56); v = Image.new('RGBA', (r * 2 + 8, r * 2 + 8), (0, 0, 0, 0)); g = ImageDraw.Draw(v); g.ellipse((4, 4, r * 2 + 4, r * 2 + 4), fill=(150, 240, 255, 46), outline=(214, 252, 255, 235), width=5)
            for t in (0.36, 0.68): z = int(r * t); g.ellipse((4 + r - z, 4 + r - z, 4 + r + z, 4 + r + z), outline=(214, 252, 255, 120), width=2)
            import math
            for t in range(12): g.line((4 + r, 4 + r, 4 + r + r * math.cos(t * math.pi / 6), 4 + r + r * math.sin(t * math.pi / 6)), fill=(214, 252, 255, 105), width=2)
            g.ellipse((4 + r - r * 0.62, 4 + r - r * 0.72, 4 + r - r * 0.26, 4 + r - r * 0.46), fill=(255, 255, 255, 170)); c.alpha_composite(a, q); c.alpha_composite(v, (x * S - r - 4, y * S - r - 4)); continue
        lop = Image.new('RGBA', c.size, (0, 0, 0, 0)); lop.alpha_composite(b, (max(0, q[0] + 6), max(0, q[1] + 10))); c.alpha_composite(lop.filter(ImageFilter.GaussianBlur(7))); c.alpha_composite(a, (max(0, q[0]), max(0, q[1])), (max(0, -q[0]), max(0, -q[1])))
    return ImageEnhance.Brightness(c.convert('RGB').resize(kt, Image.LANCZOS)).enhance(sang)
ep(canh((0, 0, 1280, 720), (640, 360), [(6, 456, 92, 190, True, False, 0), (0, 150, 104, 84, False, False, 0), (0, 214, 146, 72, False, False, 6), (3, 292, 98, 104, False, False, 0), (1, 372, 190, 104, True, True, 0), (5, 210, 214, 112, False, False, -8), (7, 320, 268, 126, False, False, -16)]), 'assets/ban-ca.webp', 52, 86)
ep(canh((330, 60, 950, 525), (288, 216), [(4, 196, 74, 104, True, True, 0), (0, 78, 66, 92, False, False, 0), (1, 92, 150, 98, False, False, 0), (3, 226, 162, 92, True, False, 0)], 1.12), 'assets/the-ban-ca.webp', 20, 88)
