"""Dựng hình sinh vật huyền bí cho trại từ hình của bản cũ. Chỉ đọc public/sprites, không sửa; ghi ra assets/thula/ và src/thulahinh.js.
Arnold là con lùng nhùng đổi sang màu tím hồng. Na Uy là con gà của trại, đổi màu lục đồng rồi thêm vảy.
Chạy: python3 ve/thula.py [thư mục public/sprites]"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image

GOC = Path(__file__).resolve().parent.parent
CU = Path(sys.argv[1]) if len(sys.argv) > 1 else GOC.parents[2] / 'public' / 'sprites'
RA = GOC / 'assets' / 'thula'; RA.mkdir(parents=True, exist_ok=True)
# con: (hình cũ, chiều cao trong cảnh của dáng đứng, dáng riêng)
CON = {'rong': ('dragon', 1.42, None), 'bangma': ('hippogriff', 1.95, None), 'niffler': ('niffler', 0.66, None), 'arnold': ('puffskein', 0.56, 'bounce'), 'vongma': ('thestral', 1.62, 'wings'), 'kylan': ('unicorn', 1.4, 'prance')}


def hsv(a):
    r, g, b = a[..., 0], a[..., 1], a[..., 2]; mx, mn = a.max(-1), a.min(-1); d = np.maximum(mx - mn, 1e-6)
    h = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) / 6
    return h, np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0), mx


def rgb(h, s, v):
    i = np.floor(h * 6).astype(int) % 6; f = h * 6 - np.floor(h * 6); p, q, t = v * (1 - s), v * (1 - f * s), v * (1 - (1 - f) * s)
    return np.stack([np.choose(i, c) for c in ([v, q, p, p, t, v], [t, v, v, q, p, p], [p, p, t, v, v, q])], -1)


def tim_hong(a):
    """Lông vàng thành tím hồng, mắt và mũi giữ nguyên."""
    h, s, v = hsv(a[..., :3]); long_ = np.clip((v - 0.36) / 0.18, 0, 1) * np.clip((s - 0.18) / 0.14, 0, 1) * ((h > 0.05) & (h < 0.2))
    moi = rgb((h - 0.115 + 0.86) % 1, np.clip(s * 0.62, 0, 1), np.clip(v * 1.02 + 0.02, 0, 1)); a[..., :3] += (moi - a[..., :3]) * long_[..., None]; return a


def vay(a):
    """Lông nâu thành lục đồng có vảy xếp lớp; mào, mỏ, chân và mắt giữ nguyên."""
    H, W = a.shape[:2]; h, s, v = hsv(a[..., :3]); y, x = np.mgrid[0:H, 0:W].astype(float)
    X, Y = x / W, y / H; do = ((h < 0.052) | (h > 0.9)) & (s > 0.3) & (v > 0.42) & (((Y < 0.2) & (X > 0.5)) | ((Y > 0.22) & (Y < 0.42) & (X > 0.74)))
    vang = (h > 0.06) & (v > 0.6) & (s > 0.5) & (X > 0.84) & (Y > 0.17) & (Y < 0.36)
    than = np.clip((v - 0.1) / 0.14, 0, 1) * np.clip((s - 0.22) / 0.15, 0, 1) * ~do * ~vang; than[int(H * 0.83):] *= 0
    o = W / 15; hang = np.floor(y / (o * 0.62)); cx = (x + (hang % 2) * o / 2) % o - o / 2; cy = y - hang * o * 0.62
    r = np.hypot(cx, cy) / (o * 0.56); vien = np.exp(-((r - 1) / 0.13) ** 2) * (cy > 0); bong = np.exp(-(((cx + o * 0.12) / (o * 0.24)) ** 2 + ((cy - o * 0.16) / (o * 0.15)) ** 2))
    ro = than * np.clip((y / H - 0.2) / 0.1, 0, 1); V = np.clip(v * 1.05 * (1 - 0.34 * vien * ro) + 0.17 * bong * ro, 0, 1)
    moi = rgb(np.clip(0.41 + (h - 0.06) * 0.5 - 0.05 * bong * ro, 0, 1), np.clip(s * 0.78, 0, 1), V); a[..., :3] += (moi - a[..., :3]) * than[..., None]; return a


def ghi(ten, im, cao):
    b = im.getchannel('A').point(lambda q: 255 if q > 24 else 0).getbbox(); im = im.crop((max(0, b[0] - 3), max(0, b[1] - 3), min(im.width, b[2] + 3), min(im.height, b[3] + 3)))
    im.save(RA / f'{ten}.webp', quality=84, method=6, alpha_quality=90); al = np.asarray(im.getchannel('A')) > 60; H, W = al.shape; cot = al.sum(0)
    return [round(cao * H, 3), round(float((cot * (np.arange(W) + 0.5)).sum() / cot.sum() / W), 3), round(5 / H, 3)]  # neo theo trọng tâm thân để bốn khung bước không giật ngang


ra = {}
for con, (cu, cao, rieng) in CON.items():
    mau = tim_hong if con == 'arnold' else None; k = None
    for ten, nguon in [('dung', cu)] + ([('vui', f'{cu}_{rieng}')] if rieng else []) + [(f'di{i}', f'{cu}_walk{i}') for i in range(1, 5)]:
        im = Image.open(CU / f'beast_{nguon}.webp').convert('RGBA')
        if mau: im = Image.fromarray((np.clip(mau(np.asarray(im).astype(float) / 255), 0, 1) * 255).astype('uint8'), 'RGBA')
        k = k or cao / im.height; ra[f'thula/{con}-{ten}'] = ghi(f'{con}-{ten}', im, k)
ga = Image.open(GOC / 'assets' / 'ga-dung.webp').convert('RGBA'); ra['thula/nauy-dung'] = ghi('nauy-dung', Image.fromarray((np.clip(vay(np.asarray(ga).astype(float) / 255), 0, 1) * 255).astype('uint8'), 'RGBA'), 0.92 / ga.height)
(GOC / 'src' / 'thulahinh.js').write_text('// Tự sinh bằng ve/thula.py: [cao trong cảnh, điểm chạm đất x, y] của từng dáng sinh vật.\nexport const HINH_THU = {' + ', '.join(f"'{k}': {v}" for k, v in ra.items()) + '};\n')
print(len(ra), 'hình,', sum(f.stat().st_size for f in RA.glob('*.webp')) // 1024, 'KB')
