#!/usr/bin/env python3
"""Ghép tám hình thẻ của danh sách trò (assets/the-<trò>.webp, 288x216) từ hình có sẵn của chính trò đó.
Ảnh bàn chơi lấy ở ve/out/the/the-<trò>.png (chụp màn 9, 20, 12, 20 ở khung 390x844, dpr 3). Chạy: python3 ve/thetro.py"""
import os, numpy as np
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter
G = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'; H = G + 'tro/hinh/'; W, C = 288, 216; Z = 2532 / 900
mo = lambda f: Image.open(f).convert('RGBA')
def cat(im, x, y, w): return im.crop((int(x), int(y), int(x + w), int(y + w * C / W))).resize((W, C), Image.LANCZOS)
def dan(nen, vat, cx, day, w, bong=0.4):
    """Đặt một vật trong suốt đứng ở (cx, đáy) với bóng mềm dưới chân."""
    vat = vat.crop(vat.getbbox()); v = vat.resize((int(w), int(vat.height * w / vat.width)), Image.LANCZOS); b = Image.new('RGBA', nen.size, (0, 0, 0, 0)); ImageDraw.Draw(b).ellipse((cx - w * .44, day - w * .1, cx + w * .44, day + w * .1), fill=(30, 18, 8, int(255 * bong))); nen.alpha_composite(b.filter(ImageFilter.GaussianBlur(5))); nen.alpha_composite(v, (int(cx - w / 2), int(day - v.height)))
def luu(ten, im):
    im = im.convert('RGB'); a = np.asarray(im).astype(np.float32); y, x = np.mgrid[0:C, 0:W]; d = np.hypot((x - W / 2) / W, (y - C / 2) / C); a *= (1 - np.clip(d - .38, 0, 1) * .8)[..., None]; im = ImageEnhance.Color(Image.fromarray(a.astype(np.uint8))).enhance(1.08); im.save(f'{G}assets/the-{ten}.webp', quality=82, method=6); print(ten, os.path.getsize(f'{G}assets/the-{ten}.webp') // 1024, 'KB')
chup = lambda t: mo(f'{G}ve/out/the/the-{t}.png'); con = lambda c, h: mo(H + 'sinh-vat.webp').crop((c * 104, h * 104, c * 104 + 104, h * 104 + 104))
luu('go-an', cat(chup('go-an'), 176 * Z, 566 * Z, 164 * Z)); luu('kham-ngoc', cat(chup('kham-ngoc'), (538 - 422) * Z, 426 * Z, 186 * Z)); luu('so-hoc', cat(chup('so-hoc'), (866 - 844) * Z, 337 * Z, 164 * Z))
n = cat(mo(H + 'chiem-thanh/bg_valley.webp'), 60, 120, 420) if mo(H + 'chiem-thanh/bg_valley.webp').width > 480 else mo(H + 'chiem-thanh/bg_valley.webp').resize((W, C)); dan(n, mo(H + 'chiem-thanh/tower_phoenix_t3.webp'), 150, 208, 186); luu('chiem-thanh', n)
n = cat(chup('vuon-thu'), 70 * Z, 170 * Z, 250 * Z); dan(n, con(3, 5), 70, 196, 104); dan(n, con(5, 1), 196, 204, 122); luu('vuon-thu', n)
n = cat(mo(H + 'sinh-vat-nen.webp'), 180, 330, 480); dan(n, con(2, 0), 220, 150, 100); dan(n, con(1, 0), 66, 140, 96, 0.15); dan(n, con(0, 0), 140, 206, 132); luu('sinh-vat', n)
luu('kinh-mau', cat(mo(H + 'kinh/buom.webp'), *[v * mo(H + 'kinh/buom.webp').width / 300 for v in (52, 160, 150)]))
# Soi Tranh: tấm ảnh chiếc xe, trong kính lúp là bức kia với chiếc xe đổi màu
a = mo(H + 'soi/xebay.webp'); import json
s = open(G + 'tro/soi-ds.js').read(); d = json.loads(s[s.index('{"'):s.rindex('}') + 1])['xebay']['doi']; to = mo(H + 'soi/xebay-doi.webp'); b = a.copy()
for q in d:
    for x, y, w, h, X, Y in q['m']: b.alpha_composite(to.crop((X, Y, X + w, Y + h)), (x, y))
n = cat(a, 440, 300, 460); trong = cat(b, 440, 300, 460).resize((int(W * 1.25), int(C * 1.25)), Image.LANCZOS); cx, cy, r = 176, 100, 62; k = 4; m = Image.new('L', (W * k, C * k), 0); ImageDraw.Draw(m).ellipse([(cx - r) * k, (cy - r) * k, (cx + r) * k, (cy + r) * k], fill=255); m = m.resize((W, C), Image.LANCZOS); lop = Image.new('RGBA', (W, C)); lop.paste(trong, (int(cx - cx * 1.25), int(cy - cy * 1.25))); n = Image.composite(lop, n, m)
v = Image.new('RGBA', (W * k, C * k), (0, 0, 0, 0)); g = ImageDraw.Draw(v); e = r * .72; g.line([(cx + e) * k, (cy + e) * k, (cx + e + 52) * k, (cy + e + 52) * k], fill=(74, 40, 18, 255), width=22 * k); g.line([(cx + e + 3) * k, (cy + e + 3) * k, (cx + e + 52) * k, (cy + e + 52) * k], fill=(150, 88, 40, 255), width=14 * k)
for q, c in ((r + 9, (74, 40, 18, 255)), (r + 6, (236, 184, 82, 255)), (r + 2, (150, 98, 32, 255))): g.ellipse([(cx - q) * k, (cy - q) * k, (cx + q) * k, (cy + q) * k], outline=c, width=5 * k)
g.arc([(cx - r + 10) * k, (cy - r + 10) * k, (cx + r - 10) * k, (cy + r - 10) * k], 200, 250, fill=(255, 255, 255, 190), width=5 * k); n.alpha_composite(v.resize((W, C), Image.LANCZOS)); luu('soi-tranh', n)
