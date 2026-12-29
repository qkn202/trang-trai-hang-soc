#!/usr/bin/env python3
"""Ghép hình của trò Dò Mìn. Phiến đá, vách, bom chụp từ blender/domin.py; lá cờ và phòng học ban đêm lấy lại từ bản cũ của game
(git show "8ade527^:public/sprites/mines_flag.webp", "8ade527^:public/paintings/hogwarts_mines_bg.webp").
Chạy: python3 ve/domin.py <thư mục ảnh Blender> <thư mục hình cũ>. Ra: tro/hinh/do-min.webp (8 ô), hai ảnh nền, cảnh mời và hình thẻ."""
import os, sys
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont
G = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'; V, C = (a.rstrip('/') + '/' for a in sys.argv[1:3]); O = 160
sys.argv = ['x', V]; exec(open(G + 've/xepke.py').read().split('mo = lambda')[0])  # mượn vien() và ep()
O = 160; mo = lambda t: Image.open(V + t + '.png').convert('RGBA')
def nho(a, s, vien_=0):
    b = Image.new('RGBA', (O * 3, O * 3), (0, 0, 0, 0)); a = a.copy(); a = a.resize((s * 3, s * 3), Image.LANCZOS); b.alpha_composite(a, ((O * 3 - s * 3) // 2,) * 2); return (vien(b, vien_) if vien_ else b).resize((O, O), Image.LANCZOS)
co = Image.open(C + 'mines_flag.webp').convert('RGBA')
BO = [nho(mo(t), O) for t in ('da1', 'da2', 'da3', 'da4', 'vach')] + [nho(mo(t), 146, 6.5) for t in ('bom', 'bomgo')] + [nho(co, 146)]
at_ = Image.new('RGBA', (4 * O, 2 * O), (0, 0, 0, 0)); [at_.alpha_composite(a, (i % 4 * O, i // 4 * O)) for i, a in enumerate(BO)]; ep(at_, 'tro/hinh/do-min.webp', 90, 90, alpha_quality=92)
n = Image.open(C + 'hogwarts_mines_bg.webp').convert('RGB')
doc = n.crop((160, 0, 640, 720)).resize((720, 1080), Image.LANCZOS); ep(doc, 'tro/hinh/do-min-nen.webp', 80, 88); ep(n, 'tro/hinh/do-min-nen-ngang.webp', 110, 90)
F = lambda c: ImageFont.truetype(sorted(p for p in (os.path.join(d, f) for d, _, L in os.walk(G + '../../../public/fonts') for f in L) if '800' in p)[0], c) if False else ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Rounded Bold.ttf', c)
MAU = {1: '#1d4ed8', 2: '#047857', 3: '#b91c1c', 4: '#6d28d9'}
def ban(luoi, s):
    """Vẽ một góc bàn chơi: chữ số là ô đã mở, a b c d là phiến đá, v vách, B bom, F cờ cắm trên đá."""
    h, w = len(luoi), len(luoi[0]); im = Image.new('RGBA', (w * s, h * s), (246, 230, 190, 255)); d = ImageDraw.Draw(im)
    for y, L in enumerate(luoi):
        for x, k in enumerate(L):
            p = (x * s, y * s)
            if k in 'abcdF': im.alpha_composite(BO['abcd'.find(k) if k != 'F' else 0].resize((s, s), Image.LANCZOS), p)
            elif k == 'v': im.alpha_composite(BO[4].resize((s, s), Image.LANCZOS), p)
            else: d.rectangle((*p, p[0] + s, p[1] + s), outline='#d9bf85', width=max(1, s // 40))
            if k in 'BF': im.alpha_composite(BO[5 if k == 'B' else 7].resize((s, s), Image.LANCZOS), p)
            if k in '1234': d.text((p[0] + s / 2, p[1] + s / 2), k, fill=MAU[int(k)], font=F(int(s * 0.66)), anchor='mm')
    return im
ep(ban(['abB2', 'cF31', '221.'], 288).crop((0, 0, 1152, 864)).resize((288, 216), Image.LANCZOS).convert('RGB'), 'assets/the-do-min.webp', 20, 88)
# cảnh mời: phòng học ban đêm, tấm bản đồ trải trên bàn
S = 2; c = n.resize((640 * S, 360 * S), Image.LANCZOS).convert('RGBA'); t = ban(['ab1.1cd', 'c21.2Fa', 'F1..12b', '221.v1c', 'ab1.112'], 74)
to = Image.new('RGBA', (t.width + 60, t.height + 60), (0, 0, 0, 0)); ImageDraw.Draw(to).rounded_rectangle((0, 0, to.width - 1, to.height - 1), 16, fill='#e9d3a0', outline='#8a5a2c', width=5); to.alpha_composite(t, (30, 30)); w2, h2 = to.size
q = to.transform((w2, int(h2 * 0.92)), Image.QUAD, (-46, 0, 0, h2, w2, h2, w2 + 46, 0), Image.BICUBIC); bong = Image.new('RGBA', q.size, (20, 8, 2, 0)); bong.putalpha(q.getchannel('A').point(lambda v: int(v * 0.6)))
lop = Image.new('RGBA', c.size, (0, 0, 0, 0)); x, y = 640 * S // 2 - q.width // 2 + 40, 268; lop.alpha_composite(bong, (x + 6, y + 14)); lop = lop.filter(ImageFilter.GaussianBlur(9)); c.alpha_composite(lop); c.alpha_composite(q, (x, y)); ep(ImageEnhance.Brightness(c.convert('RGB').resize((640, 360), Image.LANCZOS)).enhance(1.06), 'assets/do-min.webp', 44, 86)
