# Đặt ảnh dựng cạnh tranh bản cũ rồi chấm: độ khớp hình bóng (phần chung chia phần gộp) và độ lệch màu.
#   python3 blender/doichieu.py <thư mục ảnh dựng> <ảnh ra.jpg> ten=tranh [ten=tranh ...]
import os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
S = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', '..', 'public', 'sprites'); O = int(os.environ.get('CO', 430))


def khit(im):
    """Cắt sát hình, bỏ chấm lạc (cụm rời nhỏ hơn 0,3% hình) còn sót trong tranh. Dò cụm trên bản thu nhỏ cho nhanh."""
    m = im.getchannel('A').point(lambda a: 255 * (a > 60)); k = max(1, max(im.size) // 180); q = np.asarray(m.filter(ImageFilter.MaxFilter(3)).resize((im.width // k + 1, im.height // k + 1), Image.BOX)) > 8; con = {(int(y), int(x)) for y, x in np.argwhere(q)}; tong = len(con); giu = np.zeros(q.shape, 'uint8')
    while con:
        cum, cho = [], [con.pop()]
        while cho:
            y, x = cho.pop(); cum.append((y, x))
            for o in ((y + a, x + b) for a in (-1, 0, 1) for b in (-1, 0, 1)):
                if o in con: con.discard(o); cho.append(o)
        if len(cum) > tong * 0.003:
            for y, x in cum: giu[y, x] = 255
    g = np.asarray(Image.fromarray(giu).resize(im.size, Image.BILINEAR)) > 20; return im.crop(Image.fromarray(((np.asarray(m) > 0) & g).astype('uint8') * 255).getbbox())


def vien(im, r=1.6):
    """Thêm nét viền nâu quanh hình như viền trong game."""
    a = im.getchannel('A').point(lambda v: 255 * (v > 110)); q = a.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(0.6)); n = Image.new('RGBA', im.size, (52, 28, 18, 0)); n.putalpha(q); n.alpha_composite(im); return n


def lab(rgb):
    c = rgb / 255.0; c = np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4); x = c @ np.array([[0.4124, 0.2126, 0.0193], [0.3576, 0.7152, 0.1192], [0.1805, 0.0722, 0.9505]]) / np.array([0.9505, 1.0, 1.089])
    f = np.where(x > 0.008856, np.cbrt(x), 7.787 * x + 16 / 116); return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)


def cham(a, b, n=160):
    k = [np.asarray(x.resize((n, n), Image.LANCZOS)).astype(float) for x in (a, b)]; m = [x[..., 3] > 110 for x in k]; g = m[0] & m[1]
    mo = [np.asarray(x.resize((n, n), Image.LANCZOS).convert('RGB').filter(ImageFilter.GaussianBlur(4))).astype(float) for x in (a, b)]
    return g.sum() / (m[0] | m[1]).sum(), np.linalg.norm(lab(mo[0]) - lab(mo[1]), axis=-1)[g].mean(), abs(a.width / a.height / (b.width / b.height) - 1)


D, ra, cap = sys.argv[1], sys.argv[2], [x.split('=') for x in sys.argv[3:]]; cot = min(3, len(cap)); hang = (len(cap) + cot - 1) // cot
W = Image.new('RGB', (cot * O * 2, hang * (O + 22)), (122, 160, 84)); ve = ImageDraw.Draw(W)
for i, (ten, tranh) in enumerate(cap):
    a, b = khit(Image.open(f'{S}/{tranh}.webp').convert('RGBA')), khit(Image.open(f'{D}/{ten}.png').convert('RGBA')); iou, de, tl = cham(a, b); x, y = (i % cot) * O * 2, (i // cot) * (O + 22)
    for j, im in enumerate((a, b)):
        k = min((O - 14) / im.width, (O - 14) / im.height); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS); f = Image.new('RGBA', (im.width + 6, im.height + 6)); f.paste(im, (3, 3)); im = vien(f) if j else f; W.paste(im, (x + j * O + (O - im.width) // 2, y + 20 + O - im.height), im)
    t = f'{ten}: hinh bong {iou * 100:.0f}%, lech mau {de:.0f}, lech ti le {tl * 100:.0f}%'; ve.text((x + 6, y + 4), t, fill=(255, 255, 255)); print(t)
W.save(ra, quality=88)
