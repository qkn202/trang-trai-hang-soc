#!/usr/bin/env python3
"""Hai mảng vườn nối liền hai bên sân Vườn Thủ, cho màn hình ngang. Ghép từ chính tranh sân (hàng rào lá,
cỏ, tường đá, sân lát) rồi đặt cây và đồ vườn của bản cũ, mỗi bên một bộ khác nhau nên không thấy lặp.
Chạy: python3 ve/vuon_ben.py  → tro/hinh/vuon-thu-trai.webp, vuon-thu-phai.webp"""
from pathlib import Path
import cv2, numpy as np
from PIL import Image, ImageFilter

G = Path(__file__).resolve().parent.parent; CU = G.parents[2] / 'public/sprites'  # hình bản cũ, chỉ đọc
N = np.asarray(Image.open(G / 'tro/hinh/vuon-thu-nen.webp').convert('RGB')).astype(np.float32); H, W = N.shape[:2]; R = 900
smooth = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))

def noi(doan, rng, dai, mep):
    """Dải ngang dài: nối nhiều khúc của tranh, mỗi khúc lấy chỗ khác, mép hoà vào nhau. doan: các khoảng x không vướng đồ vật."""
    h = doan[0].shape[0]; ra = np.zeros((h, dai, 3), np.float32); x = 0; truoc = -1
    while x < dai:
        i = rng.integers(len(doan)); i = (i + 1) % len(doan) if i == truoc and len(doan) > 1 else i; truoc = i; k = doan[i]; k = k[:, ::-1] if rng.random() < .5 else k
        w = min(k.shape[1], dai - x + mep); k = k[:, :w]; a = np.ones(w, np.float32) if x == 0 else smooth(0, mep, np.arange(w)); x0 = max(0, x - mep) if x else 0; k = k[:, :dai - x0]; a = a[:k.shape[1]][None, :, None]
        ra[:, x0:x0 + k.shape[1]] = ra[:, x0:x0 + k.shape[1]] * (1 - a) + k * a; x = x0 + k.shape[1]
        if k.shape[1] <= mep: break
    return ra

def co(rng):
    """Bãi cỏ không sọc: lấy nét cỏ (bỏ mảng sáng tối lớn) rải ngẫu nhiên lên một nền màu êm."""
    m = N[300:740, 190:450]; net = m - cv2.GaussianBlur(m, (0, 0), 16); ph, pw = 200, 200; to = np.zeros((H, R, 3), np.float32); can = np.full((H, R), 1e-6, np.float32)
    yy, xx = np.mgrid[0:ph, 0:pw]; d = np.minimum(np.minimum(xx, pw - 1 - xx), np.minimum(yy, ph - 1 - yy)) / (pw / 2); a = smooth(0, .6, d) ** 9 + 1e-7
    for y in range(-60, H, 74):
        for x in range(-60, R, 74):
            X, Y = x + rng.integers(-22, 22), y + rng.integers(-22, 22); sx, sy = rng.integers(0, net.shape[1] - pw), rng.integers(0, net.shape[0] - ph); k = net[sy:sy + ph, sx:sx + pw]; k = k[:, ::-1] if rng.random() < .5 else k
            x0, y0, x1, y1 = max(0, X), max(0, Y), min(R, X + pw), min(H, Y + ph)
            if x1 <= x0 or y1 <= y0: continue
            b = a[y0 - Y:y1 - Y, x0 - X:x1 - X] * rng.uniform(.4, 1.6); to[y0:y1, x0:x1] += k[y0 - Y:y1 - Y, x0 - X:x1 - X] * b[..., None]; can[y0:y1, x0:x1] += b
    mau = np.stack([np.interp(np.arange(H), [220, 420, 640, 860], [np.median(N[max(230, y - 40):y + 40, 200:430, c]) for y in (270, 420, 640, 790)]) for c in range(3)], 1)[:, None]
    loang = cv2.resize(rng.normal(0, 1, (7, 6)).astype(np.float32), (R, H), interpolation=cv2.INTER_CUBIC)[..., None]
    return mau + to / can[..., None] * 1.9 + loang * np.array([5, 5, 2])

def ben(phai, do_vat, hat):
    """Mảng bên phải tính từ mép sân ra ngoài; bên trái dựng y như vậy rồi lật lại."""
    rng = np.random.default_rng(hat); g = N[:, ::-1] if phai else N  # g[:, 0] là mép tranh giáp mảng này, đi vào trong sân
    A = co(rng); yy = np.arange(H, dtype=np.float32)[:, None, None]
    rao = noi([N[:260, 245:470], N[:260, 330:476], N[:260, 240:380], N[:260, 128:194]], rng, R, 46); vien = 214 + 7 * np.sin(np.arange(R) / 23.) + 5 * np.sin(np.arange(R) / 9.1 + 1); m = 1 - smooth(-9, 9, yy[..., 0] - vien[None]); rao = np.pad(rao, ((0, H - 260), (0, 0), (0, 0)), mode='edge'); A = A * (1 - m[..., None]) + rao * m[..., None]
    bong = np.exp(-np.clip(yy - 222, 0, None) / 16) * (yy > 200); A = A * (1 - .3 * bong * (1 - m[..., None]))  # bóng chân rào
    da = noi([N[884:, 92:268], N[884:, 455:585], N[884:, 100:230]], rng, R, 26); A[890:] = da[6:]; A[884:890] = A[884:890] * .5 + da[:6] * .5; ch = np.exp(-np.clip(890 - yy[:890], 0, None) / 9); A[:890] *= 1 - .28 * ch
    # sát sân: nối vòng tranh, mép trái của tranh đặt cạnh mép phải và ngược lại, nên bồn hoa, khóm lá khép trọn mà không soi gương.
    # Vài điểm ảnh đầu lấy ảnh gương để mép liền nét. rong: mỗi hàng lấy bao nhiêu, né chậu chim tắm, ghế, chổi
    v = N if phai else N[:, ::-1]; x = np.arange(R, dtype=np.float32)[None]; moc = [0, 215, 235, 325, 350, 505, 535, 560, 775, 800, 890, 915, 1040, 1080]
    rong = np.interp(np.arange(H), moc, [60, 70, 100, 100, 100, 100, 60, 104, 112, 118, 112, 104, 104, 60] if phai else [60, 64, 62, 62, 96, 96, 60, 92, 80, 34, 24, 22, 22, 16])[:, None]
    khop = cv2.GaussianBlur(g[:, 1:16].mean(1, keepdims=True) - v[:, 1:16].mean(1, keepdims=True), (1, 0), 0, sigmaY=22); v = v + khop * np.exp(-x[:, :W] / 75)[..., None]  # hai mép tranh sáng tối khác nhau
    q = np.maximum(1 - smooth(1, 14, x[:, :W]), 1 - smooth(185, 228, yy[..., 0])); canh = g * q[..., None] + v * (1 - q[..., None])
    lech = cv2.GaussianBlur(canh[:, 4:26].mean(1, keepdims=True) - np.take_along_axis(A, np.repeat((rong.astype(int) + np.arange(12, 60)[None])[..., None], 3, 2), 1).mean(1, keepdims=True), (1, 0), 0, sigmaY=26)
    A = A + lech * np.exp(-x / 120)[..., None] * .8; a = 1 - smooth(-14, 14, x - rong); g2 = np.zeros((H, R, 3), np.float32); g2[:, :W] = canh; A = A * (1 - a[..., None]) + g2 * a[..., None]
    o = Image.fromarray(np.clip(A, 0, 255).astype(np.uint8)).convert('RGBA')
    for ten, cx, day, cao, lat in sorted(do_vat, key=lambda v: v[2]):
        s = Image.open(CU / f'{ten}.webp').convert('RGBA'); s = s.crop(s.getchannel('A').point(lambda v: 255 if v > 20 else 0).getbbox()); s = s.resize((round(s.width * cao / s.height), cao), Image.LANCZOS)
        if lat != (not phai): s = s.transpose(Image.FLIP_LEFT_RIGHT)
        v = np.asarray(s).astype(np.float32); v[..., :3] = v[..., :3] * np.array([.97, .97, .86]) * .94 + np.array([6, 8, 0]); xam = v[..., :3].mean(2, keepdims=True); v[..., :3] = xam + (v[..., :3] - xam) * .86; s = Image.fromarray(np.clip(v, 0, 255).astype(np.uint8), 'RGBA')
        b = Image.new('L', o.size, 0); e = Image.new('L', (int(s.width * .92), max(10, int(s.width * .26))), 0); ex = np.mgrid[0:e.height, 0:e.width]; ev = 1 - ((ex[1] / e.width * 2 - 1) ** 2 + (ex[0] / e.height * 2 - 1) ** 2); e = Image.fromarray((np.clip(ev * 1.6, 0, 1) * 130).astype(np.uint8)); b.paste(e, (cx - e.width // 2 + 8, day - e.height * 5 // 9)); o.paste(Image.new('RGBA', o.size, (38, 58, 16, 255)), (0, 0), b.filter(ImageFilter.GaussianBlur(5))); o.alpha_composite(s, (max(0, cx - s.width // 2), day - s.height))
    A = np.asarray(o.convert('RGB')).astype(np.float32); toi = .4 * smooth(40, 780, x); A = A * (1 - toi[..., None]) + np.array([20, 34, 12]) * toi[..., None]  # càng xa sân càng khuất, mắt dồn về giữa
    if not phai: A = A[:, ::-1]
    f = G / f'tro/hinh/vuon-thu-{"phai" if phai else "trai"}.webp'
    for q in (80, 74, 68, 62, 56, 50):
        Image.fromarray(np.clip(A, 0, 255).astype(np.uint8)).save(f, quality=q, method=6)
        if f.stat().st_size < 150 * 1024: break
    print(f.name, q, f.stat().st_size // 1024, 'KB')

if __name__ == '__main__':
    # tên, giữa (tính từ mép sân ra), chân, chiều cao, lật
    ben(False, [('env_tree_oak', 300, 420, 310, False), ('prop_hay_cart_decor', 250, 690, 190, False), ('env_bush_lavender_stone', 480, 560, 130, False), ('env_bush_flowers', 92, 878, 126, False), ('env_flower_patch', 400, 860, 90, False), ('env_tree_lemon_citrus', 640, 480, 300, False), ('burrow_flower_garden', 610, 800, 190, False), ('env_bush_flowers', 775, 650, 140, True)], 5)
    ben(True, [('env_tree_cherry_fruit', 330, 450, 310, False), ('prop_wooden_well', 220, 720, 230, False), ('env_flower_patch', 120, 860, 84, True), ('fence_sunflower_wattle', 430, 850, 230, True), ('env_tree_wisteria', 660, 560, 310, False), ('env_bush_lavender_stone', 600, 872, 120, True), ('env_tree_oak', 742, 850, 290, True)], 11)
