"""Hình nhỏ của chạn bếp: bảy món và ba nguyên liệu, lấy từ hình của bản cũ. Chỉ đọc public/sprites, không sửa; ghi ra assets/bep/<id>.webp cỡ 96 điểm.
Mứt là hũ mật ong đổi sang màu mận. Len nhuộm là cuộn len cắt ra khỏi hình bình sữa, nhuộm đỏ, dây nơ đổi sang vàng kem cho khỏi chìm. Bơ không có hình sẵn, vẽ bằng nét trong src/bepbang.js.
Chạy: python3 ve/bep.py [thư mục public/sprites]"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

GOC = Path(__file__).resolve().parent.parent
CU = Path(sys.argv[1]) if len(sys.argv) > 1 else GOC.parents[2] / 'public' / 'sprites'
RA = GOC / 'assets' / 'bep'; CO = 96
HINH = {'banhmut': 'pie_ready', 'ech': 'frog_choc', 'taoam': 'cider', 'biabo': 'butterbeer', 'pudding': 'yule_flaming_pudding', 'khucui': 'yule_log_cake', 'nhabanh': 'yule_gingerbread_burrow', 'botmi': 'flour_sack', 'mut': 'honey_jar', 'lennhuom': 'milk_wool'}
# giữa quai cốc và quai bình còn mảng trắng kín, chấm một điểm trong đó (khung 160) rồi xóa loang ra
QUAI = {'biabo': (115, 74), 'taoam': (96, 57)}
# đường viền tính theo khung 640, sát mép ngoài nét mực
CUON = [(300, 338), (322, 288), (380, 268), (440, 272), (502, 286), (552, 340), (576, 405), (566, 470), (530, 518), (455, 545), (420, 582), (352, 598), (284, 582), (232, 542), (206, 480), (210, 414), (236, 362)]
THAN_HU = [(60, 232), (100, 228), (150, 262), (240, 296), (330, 282), (420, 238), (440, 300), (420, 420), (380, 452), (300, 470), (270, 540), (180, 540), (110, 500), (60, 400)]


def hsv(a):
    r, g, b = a[..., 0], a[..., 1], a[..., 2]; mx, mn = a.max(-1), a.min(-1); d = np.maximum(mx - mn, 1e-6)
    h = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) / 6
    return h, np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0), mx


def rgb(h, s, v):
    i = np.floor(h * 6).astype(int) % 6; f = h * 6 - np.floor(h * 6); p, q, t = v * (1 - s), v * (1 - f * s), v * (1 - (1 - f) * s)
    return np.stack([np.choose(i, c) for c in ([v, q, p, p, t, v], [t, v, v, q, p, p], [p, p, t, v, v, q])], -1)


def mat_na(im, L, mo=1.0):
    k = im.width / 640; m = Image.new('L', im.size, 0); ImageDraw.Draw(m).polygon([(x * k, y * k) for x, y in L], fill=255); return np.asarray(m.filter(ImageFilter.GaussianBlur(mo)), float) / 255


def mut(im):
    a = np.asarray(im, float) / 255; h, s, v = hsv(a[..., :3]); m = mat_na(im, THAN_HU) * np.clip((s - 0.12) / 0.2, 0, 1) * np.clip((v - 0.3) / 0.15, 0, 1) * ((h > 0.03) & (h < 0.2))
    a[..., :3] += (rgb(np.full_like(h, 0.94), np.clip(s * 0.9, 0, 0.86), v * (0.26 + 0.46 * v)) - a[..., :3]) * m[..., None]; return a


def len_do(im):
    a = np.asarray(im, float) / 255; a[..., 3] *= mat_na(im, CUON, 0.6); h, s, v = hsv(a[..., :3])
    no = ((h < 0.06) | (h > 0.94)) & (s > 0.55) & (v > 0.35); vien = (h > 0.06) & (h < 0.17) & (s > 0.55); soi = ~no & ~vien
    do = rgb(np.full_like(h, 0.985), np.clip(0.62 + s * 0.5, 0, 0.86), np.clip(v * 0.86, 0, 1)); kem = rgb(np.full_like(h, 0.115), np.full_like(h, 0.38), np.clip(v * 1.16 + 0.06, 0, 1))
    a[..., :3] += (do - a[..., :3]) * (soi * np.clip((v - 0.38) / 0.16, 0, 1))[..., None]; a[..., :3] = np.where(no[..., None], kem, a[..., :3]); return a


def xoa_quai(im, p):
    a = np.asarray(im).copy(); trang = (a[..., :3].min(-1) > 205) & (a[..., 3] > 40); di = np.zeros_like(trang); L = [p]
    while L:
        x, y = L.pop()
        if 0 <= x < im.width and 0 <= y < im.height and trang[y, x] and not di[y, x]: di[y, x] = True; L += [(x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)]
    a[di, 3] = 0; print('  xóa', int(di.sum()), 'điểm'); return Image.fromarray(a, 'RGBA')


if __name__ == '__main__':
    RA.mkdir(parents=True, exist_ok=True)
    for ten, cu in HINH.items():
        im = Image.open(CU / f'ui_icon_{cu}.webp').convert('RGBA')
        if ten in ('mut', 'lennhuom'): im = Image.fromarray((np.clip({'mut': mut, 'lennhuom': len_do}[ten](im), 0, 1) * 255).round().astype('uint8'), 'RGBA')
        if ten in QUAI: im = xoa_quai(im, QUAI[ten])
        b = im.getchannel('A').point(lambda q: 255 if q > 12 else 0).getbbox(); im = im.crop(b); k = (CO - 4) / max(im.size); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
        o = Image.new('RGBA', (CO, CO)); o.paste(im, ((CO - im.width) // 2, (CO - im.height) // 2)); o.save(RA / f'{ten}.webp', quality=86, method=6); print(ten, (RA / f'{ten}.webp').stat().st_size)
