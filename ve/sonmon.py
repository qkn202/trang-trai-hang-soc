"""Hình nhỏ của món sơn lại: đổi màu từ assets/mon/x-<goc>.webp, cùng công thức với shader sonMat() trong src/vuon.js.
Chạy từ thư mục game: python3 ve/sonmon.py. Chạy lại khi đổi màu, đổi bảng SON hoặc vẽ lại hình mẫu gốc."""
import json, re, subprocess
import numpy as np
from PIL import Image

mon = json.loads(subprocess.check_output(['node', '--input-type=module', '-e',
    "import { ITEMS } from './src/rules.js'; console.log(JSON.stringify(Object.entries(ITEMS).filter(([, v]) => v.goc).map(([k, v]) => [k, v.goc, v.mau])))"]))
bang = re.search(r'const SON = \{(.*?)\n\};', open('src/vuon.js').read(), re.S).group(1)
SON = {k: [float(x) for x in v.split(',')] for k, v in re.findall(r'(\w+): \[([^\]]+)\]', bang)}
W = np.array([0.3, 0.55, 0.15])

def hsv(c):
    mx, mn = c.max(-1), c.min(-1); d = mx - mn; r, g, b = c[..., 0], c[..., 1], c[..., 2]; e = np.where(d > 1e-5, d, 1)
    h = np.where(mx == r, ((g - b) / e) % 6, np.where(mx == g, (b - r) / e + 2, (r - g) / e + 4)) / 6
    return np.where(d > 1e-5, h, 0), np.where(mx > 1e-5, d / np.maximum(mx, 1e-5), 0), mx

def rgb(h, s, v):
    k = np.clip(np.abs((h[..., None] * 6 + np.array([0, 4, 2])) % 6 - 3) - 1, 0, 1)
    return v[..., None] * (1 + (k - 1) * s[..., None])

def muot(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)

for k, goc, mau in mon:
    hb, nhat, giu, *xanh = SON[goc]
    c = np.array([int(mau[i:i + 2], 16) / 255 for i in (1, 3, 5)]); lum = c @ W; sat = (c.max() - c.min()) / c.max()
    hm = float(hsv(c[None])[0][0]); ks = min(1.2, max(0.6, sat / 0.6))
    im = np.asarray(Image.open(f'assets/mon/x-{goc}.webp').convert('RGBA'), np.float64) / 255
    g = im[..., :3]; h, s, v = hsv(g)
    la = muot(0.19, 0.23, h) * (1 - muot(0.43, 0.48, h)) * muot(0.2, 0.35, s) * (xanh[0] if xanh else 1)
    lech = (h - hb + 0.5) % 1 - 0.5
    q = rgb((hm + lech * giu) % 1, np.minimum(1, s * ks), v)
    t = ((1 - muot(0.2, 0.55, s)) * nhat)[..., None]
    q = q * (1 - t) + np.minimum(c / lum * (g @ W)[..., None], 1) * t
    # hình nhỏ có sẵn nét mực trong tranh (trong trại nét mực là khối riêng): chỗ thật tối giữ nguyên
    giulai = np.maximum(la, 1 - muot(0.16, 0.34, v))[..., None]
    q = q * (1 - giulai) + g * giulai
    ra = np.dstack([np.clip(q, 0, 1), im[..., 3]])
    Image.fromarray((ra * 255 + 0.5).astype(np.uint8), 'RGBA').save(f'assets/mon/x-{k}.webp', quality=84, alpha_quality=80, method=6)
print(len(mon), 'hình')
