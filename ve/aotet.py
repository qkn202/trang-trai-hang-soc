# Áo Tết: đổi màu bộ áo mùa đông (assets/dong) thành áo đỏ khăn vàng, ghi ra assets/aotet. Không vẽ gì mới nên khớp cổ, khớp mắt dùng lại số liệu của bộ đông.
# Chạy: python3 ve/aotet.py [tờ xem thử .png]
import glob, os, sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

DO, VANG, SAM = 0.992, 0.118, 0.985  # đỏ tươi, vàng nghệ, đỏ sẫm
# Mỗi người vài lượt: (hue từ, tới; độ no từ, tới; độ sáng từ, tới; y từ, tới; màu mới, độ no mới, nhân sáng). y tính theo phần chiều cao, 0 là đỉnh đầu. hue vượt 1 là vòng qua đỏ.
LUAT = {
    'arthur': [(0.082, 0.34, .24, 1, .0, .66, .25, .60, DO, .82, 1.42), (0.096, 0.34, .24, 1, .0, .66, .52, .80, DO, .82, 1.42)],
    'bill': [(0.93, 1.10, .22, .80, .0, .58, .235, .70, DO, .80, 1.34)],
    'charlie': [(0.96, 1.12, .34, .90, .06, .62, .27, .81, DO, .82, 1.28)],
    'fred': [(0.97, 1.09, .52, 1, .14, .80, .29, .60, DO, .84, 1.12)],
    'george': [(0.09, 0.40, .18, 1, .0, .62, .28, .58, DO, .82, 1.45), (0.098, 0.40, .22, 1, .0, .62, .50, .78, DO, .82, 1.45)],
    'ginny': [(0.17, 0.48, .16, 1, .0, 1, .28, .80, DO, .82, 1.36)],
    'harry': [(0, 2, 0, .34, .03, .46, .30, .72, DO, .74, 1.75)],
    'hermione': [(1.02, 1.105, .34, .80, .34, .86, .30, .76, DO, .80, 1.0)],
    'luna': [(0.145, 0.46, .24, 1, .0, .62, .32, .80, DO, .80, 1.3)],
    'fleur': [(0.90, 1.06, .10, .62, .30, 1, .26, .80, DO, .82, .92)],
    'percy': [(0, 2, 0, .34, .05, .44, .24, .74, DO, .74, 1.62)],
    'hagrid': [(1.02, 1.11, .40, .92, .22, .74, .30, .84, DO, .78, 1.02)],
    'molly': [(0.98, 1.07, .52, 1, .22, .84, .30, .86, DO, .84, 1.12), (0.18, .42, .16, 1, .1, .8, .6, .95, VANG, .70, 1.25)],
    'ron': [(0.95, 1.10, .22, .74, .05, .42, .29, .64, DO, .80, 1.62)],
}
# Chỗ giữ nguyên màu cũ (khúc gỗ, đàn, sách, chân tay...), tính theo phần rộng và phần cao của hình
GIU = {
    'ngoi-hagrid': [[(0, .72), (.15, .72), (.15, .75), (.33, .855), (.40, .86), (.40, 1), (0, 1)], [(.82, .655), (1, .655), (1, .9), (.80, .9), (.80, .82), (.87, .78)]],
    'ngoi-bill': [[(.42, .42), (.78, .35), (1, .32), (1, .42), (.76, .43), (.40, .47)], [(.30, .665), (.55, .665), (.5, .74), (.3, .74)], [(.08, .64), (.28, .575), (.54, .60), (.62, .70), (.62, 1), (0, 1), (0, .7)]],
    'viec-charlie': [[(.80, .36), (1, .32), (1, .42), (.87, .5), (.82, .46)], [(0, .69), (.23, .69), (.23, .9), (0, .9)]],
    'ngoi-fleur': [[(0, .62), (.28, .62), (.36, .72), (.34, .83), (.6, .87), (.6, 1), (0, 1)], [(0, .2), (.22, .2), (.22, .42), (.25, .52), (0, .55)]],
    'ngoi-hermione': [[(.08, .70), (.18, .745), (.34, .75), (.34, 1), (0, 1), (0, .7)], [(.36, .58), (.6, .53), (.68, .47), (1, .5), (1, .6), (.55, .68), (.36, .62)], [(.52, .66), (.9, .62), (.9, 1), (.52, 1)]],
}
def hsv(a):
    r, g, b = a[..., 0], a[..., 1], a[..., 2]; v = a.max(-1); c = v - a.min(-1); m = np.where(c == 0, 1, c)
    h = np.where(v == r, ((g - b) / m) % 6, np.where(v == g, (b - r) / m + 2, (r - g) / m + 4)) / 6; return np.where(c == 0, 0, h), np.where(v == 0, 0, c / np.where(v == 0, 1, v)), v
def rgb(h, s, v):
    k = lambda n: (n + h * 6) % 6; f = lambda n: v - v * s * np.clip(np.minimum(k(n), 4 - k(n)), 0, 1); return np.stack([f(5), f(3), f(1)], -1)
def mem(x, a, b, w): return np.clip((x - a) / w + .5, 0, 1) * np.clip((b - x) / w + .5, 0, 1)
def mo(m): return np.asarray(Image.fromarray((np.clip(m, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.1))).astype(np.float32) / 255
def nguoi(ten):
    for t in ('n-', 'di-', 'viec-', 'vui-', 'ngoi-'): ten = ten.removeprefix(t)
    return ten.split('-')[0]
def lam(f):
    im = Image.open(f).convert('RGBA'); a = np.asarray(im).astype(np.float32) / 255; o = a.copy(); H, W = a.shape[:2]; ten = os.path.basename(f)[:-5]
    co = np.where(a[..., 3].max(1) > .2)[0]; y = ((np.arange(H) - co[0]) / (co[-1] - co[0]))[:, None] * np.ones((1, W)); ngoi = ten.startswith('ngoi-') or ten == 'viec-arthur'
    giu = Image.new('L', (W, H), 255); [ImageDraw.Draw(giu).polygon([(x * W, q * H) for x, q in P], fill=0) for P in GIU.get(ten, [])]; giu = mo(np.asarray(giu) / 255.)
    for h0, h1, s0, s1, v0, v1, y0, y1, hm, sm, nv in LUAT[nguoi(ten)]:
        h, s, v = hsv(a[..., :3]); hh = np.where(h < h0 - .02, h + 1, h) if h1 > 1 else h; k = 1.12 if ngoi else 1  # ngồi thì đầu chiếm phần cao hơn
        m = (1 if h1 - h0 > 1 else mem(hh, h0, h1, .02)) * mem(s, s0, s1 + .1, .08) * mem(v, v0 - .05, v1, .08) * mem(y, y0 * k, y1, .02); m = np.clip(mo(m * np.ones((H, W))) * 1.35 - .12, 0, 1) * giu
        moi = rgb(np.full_like(v, hm), np.clip(sm * (0.82 + .36 * (1 - v)), 0, 1), np.clip(v * nv, 0, .93)); o[..., :3] = o[..., :3] * (1 - m[..., None]) + moi * m[..., None]
    Image.fromarray((np.clip(o, 0, 1) * 255 + .5).astype(np.uint8), 'RGBA').save(f'assets/aotet/{ten}.webp', quality=84, method=5, alpha_quality=90); return ten
if __name__ == '__main__':
    os.makedirs('assets/aotet', exist_ok=True); F = sorted(glob.glob('assets/dong/*.webp'))
    with ProcessPoolExecutor(6) as ex: T = list(ex.map(lam, F))
    print(len(T), 'hình', sum(os.path.getsize(f'assets/aotet/{t}.webp') for t in T) // 1024, 'KB')
    if len(sys.argv) > 1:
        W = Image.new('RGB', (12 * 150, 6 * 170), (150, 180, 120))
        for i, t in enumerate(T): q = Image.open(f'assets/aotet/{t}.webp'); q.thumbnail((146, 166)); W.paste(q, (i % 12 * 150, i // 12 * 170), q)
        W.save(sys.argv[1])
