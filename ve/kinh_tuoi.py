#!/usr/bin/env python3
"""Tươi màu sáu bức Kính Màu bị xám (bướm, hươu, chổi, đại bàng, kỳ lân, xe bay).

Giữ nguyên nét cọ, đường mảnh và chỗ đặt số; chỉ đổi màu từng vùng (trời, đất, nhân vật)
theo dải màu, rồi tính lại bảng màu. Chạy: python3 ve/kinh_tuoi.py [tên…]
"""
import base64, json, re, sys
from pathlib import Path
import cv2, numpy as np
from PIL import Image

G = Path(__file__).resolve().parent.parent; sys.path.insert(0, str(G / 've'))
from kinh_sondau import W, H, find_source, kmeans_weighted, rgb_to_lab, save_webp_under_cap
D = G / 'tro/hinh/kinh'; NGUON = G / 've/out/kinh-tuoi'; NGUON.mkdir(parents=True, exist_ok=True)
hexs = lambda s: np.array([[int(c[i:i + 2], 16) for i in (0, 2, 4)] for c in s.split()], np.float32)

def dai(l, stops):  # tra dải màu theo độ sáng 0..1
    c = hexs(stops); x = np.linspace(0, 1, len(c)); return np.stack([np.interp(l, x, c[:, k]) for k in range(3)], -1)

def cat(a, hop, elip=None, vong=6):  # tách nhân vật khỏi nền từ một khung chữ nhật (toạ độ 300×400)
    m = np.zeros((H, W), np.uint8); r = [int(v * 2) for v in hop]
    cv2.grabCut(cv2.cvtColor(a, cv2.COLOR_RGB2BGR), m, (r[0], r[1], r[2] - r[0], r[3] - r[1]), np.zeros((1, 65)), np.zeros((1, 65)), vong, cv2.GC_INIT_WITH_RECT)
    z = np.isin(m, (1, 3)).astype(np.uint8); z = cv2.morphologyEx(z, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    n, lb, st, _ = cv2.connectedComponentsWithStats(z); 
    if n > 1: z = np.isin(lb, [i for i in range(1, n) if st[i, 4] > 0.04 * st[1:, 4].max()]).astype(np.uint8)
    return cv2.GaussianBlur(z.astype(np.float32), (0, 0), 1.6)

def doc(y, mem=8):  # 1 ở dưới đường chân trời y (300×400)
    return np.repeat(np.clip((np.arange(H, dtype=np.float32) - y * 2 + mem) / (2 * mem), 0, 1)[:, None], W, 1)

def khung(x0, y0, x1, y1, mem=6): yy, xx = np.mgrid[0:H, 0:W]; return np.clip(np.minimum(np.minimum(xx - x0 * 2, x1 * 2 - xx), np.minimum(yy - y0 * 2, y1 * 2 - yy)) / mem + .5, 0, 1).astype(np.float32)

def sang(l, m, d=.12): return np.clip((l - m) / d + .5, 0, 1)

def tron(x, y, r): yy, xx = np.mgrid[0:H, 0:W]; return np.clip((r * 2 - np.hypot(xx - x * 2, yy - y * 2)) / 5 + .5, 0, 1).astype(np.float32)

# mỗi bức: [(mặt nạ, dải màu từ tối tới sáng, độ phủ)], vẽ chồng từ dưới lên
def buom(a, l):
    lab = cv2.cvtColor(a, cv2.COLOR_RGB2LAB).astype(np.float32); tim = np.clip((lab[..., 1] - 131) / 8, 0, 1) * np.clip((134 - lab[..., 2]) / 8, 0, 1); tim = cv2.GaussianBlur(tim, (0, 0), 1.2) * doc(150)
    return [(1, '4f7fc4 7fb2e8 c5b2ea ffc3c0 ffe6b0', .82), (1 - doc(48, 50), '2c62b8 4c90dc 86bff0 bcdcf6 fff0dc', .85), (doc(120), '1f5a34 3f9140 8cc244 e6d455 fff0a0', .8), (doc(150), '16472c 2f7d3a 6fb03c c9cf4c ffe98a', .74), (tim, '3d1c78 6a35b4 9a5ae0 c994ff f3dcff', .9), (cat(a, (62, 176, 188, 300)), '3a1420 a8341c f0801e ffc02e fff0a8', .84)]
def huoutrang(a, l):
    return [(1, '14204e 254a94 3f86c8 86c8ea ffeec0', .86), (doc(118), '0e3040 126272 1f9a98 6ed6c4 eafff0', .8), (np.clip(doc(318) + cat(a, (0, 45, 112, 225)) * (1 - doc(230)), 0, 1), '12301c 2a6a34 5d9c38 b4c44a f4e492', .8), (np.clip(cat(a, (232, 90, 299, 190)), 0, 1), '102c1c 24602f 4c9038 98b848 e4e08a', .8), (tron(199, 69, 13), 'ffc24a ffd566 ffe48a fff0b8 fffbe2', .92), (cat(a, (84, 128, 256, 346)) * np.clip(sang(l, .36, .2) + (1 - doc(300)), 0, 1), '4a3a78 8a78c0 c4b8ea eee6ff ffffff', .78)]
def choi(a, l):
    return [(1, '161c52 2c3f9c 5a5fd0 a07ce0 f0b0dc', .86), (doc(262), '1c1a4a 3a3a86 7a4a9c d8688c ffb06a', .78), (doc(292), '1e2c1e 3a6030 8a7a2e d6922e ffd062', .8), (tron(157, 138, 66), 'c8842a f0ac3a ffcc54 ffe48c fff8d4', .86), (cat(a, (42, 124, 256, 224)) * (1 - sang(l, .62)), '4a1420 8c2c1c c8551e f08c2c ffd27a', .86)]
def daibang(a, l):
    return [(1, '1a2a6c 2f5cb4 5a94dc b0a4ea ffd8b8', .86), (doc(262), '2c2468 5a479c 8a72c4 d49ac8 ffd2b0', .8), (doc(312), '1a3c34 23705a 58a058 b8b84c ffe08c', .78), (doc(352), '3a2418 7a4a1e b8782a e0ac42 ffe690', .74), (cat(a, (30, 66, 272, 246)) * (1 - khung(141, 40, 300, 152)), '4a1814 98381a dc6a1e f8a632 ffe48e', .88)]
def kylan(a, l):
    return [(1, '1c5230 368a3c 86bc3e e4d44e fff4b4', .8), (doc(238), '164a34 2a8a48 62b84a b8d850 fdf4a0', .78), (tron(150, 120, 74) * .9, '3a8a5a 7ac070 e0d860 ffdf7a fff6cc', .7), (1 - doc(150, 60), '144a5c 2a8a8c 6cc0a4 ffd890 fff0c8', .62), (np.clip(khung(40, 0, 80, 285) + khung(246, 0, 280, 240) + khung(268, 0, 300, 240), 0, 1) * sang(l, .6), '6a3c84 9a64b4 c88ed0 eabce6 fff0ff', .74), (np.clip(doc(332, 20), 0, 1) * sang(l, .55, .2), 'c0487c e0709c f49ab4 ffc4cc fff0ec', .6), (cat(a, (82, 172, 254, 348)) * sang(l, .43, .16), '7a5ab0 b69ae4 f0c4e8 ffeef6 ffffff', .74)]
def xebay(a, l):
    return [(1, '27408c 4a72cc 9a86dc f4a4b8 ffe6b4', .86), (doc(284), '2a2a5c 5a4a92 a8609a f08a6e ffcc7a', .78), (doc(304), '1c3a24 3c7434 8a9a34 dca03a ffdc7c', .8), (tron(190, 61, 15) * np.clip((l - .55) * 6, 0, 1), 'ffe27a fff0a8 fff6cc fffbe6 ffffff', .9), (cat(a, (68, 158, 178, 216)), '0c3a4a 0e7c88 18b4b4 7ae8dc f4fffa', .9)]
MUC = {'buom': .86, 'huoutrang': .6, 'choi': .6, 'daibang': .62, 'kylan': .9, 'xebay': .72}  # nâng độ sáng: nhỏ hơn thì sáng hơn

def nhuom(k):
    im = Image.open(find_source(k)).convert('RGB'); r = W / H
    if im.width / im.height > r: q = round(im.height * r); x = (im.width - q) // 2; im = im.crop((x, 0, x + q, im.height))
    else: q = round(im.width / r); y = (im.height - q) // 2; im = im.crop((0, y, im.width, y + q))
    return im.resize((W, H), Image.LANCZOS)

def one(k):
    cu = np.asarray(Image.open(D / f'{k}.webp').convert('RGB')) if not (NGUON / f'{k}.png').exists() else np.asarray(Image.open(NGUON / f'{k}.png'))
    if not (NGUON / f'{k}.png').exists(): Image.fromarray(cu).save(NGUON / f'{k}.png')  # giữ bản màu gốc để chạy lại không nhuộm chồng
    a = np.ascontiguousarray(cu); l = cv2.cvtColor(a, cv2.COLOR_RGB2GRAY).astype(np.float32); lo, hi = np.percentile(l, (1, 99.5)); l = np.clip((l - lo) / (hi - lo), 0, 1) ** MUC[k]
    o = a.astype(np.float32)
    for m, d, p in globals()[k](a, l): m = (np.zeros((H, W), np.float32) + m)[..., None] * p; o = o * (1 - m) + dai(l, d) * m
    net = l * 255 - cv2.GaussianBlur(l * 255, (0, 0), 3); o = np.clip(o + net[..., None] * .35, 0, 255).astype(np.uint8)  # trả lại nét cọ
    t = (D / f'{k}.js').read_text(); K = json.loads(re.search(r'\] = (.*);', t, re.S).group(1)); b = base64.b64decode(K['ban']); f = np.concatenate([np.full(b[i + 1], b[i], np.int32) for i in range(0, len(b), 2)]).reshape(400, 300)
    N = len(K['tim']); s = cv2.resize(o, (300, 400), interpolation=cv2.INTER_AREA); mau = np.array([np.median(s[f == i], 0) for i in range(N)], np.float32); dt = np.array([(f == i).sum() for i in range(N)], np.float32); L = rgb_to_lab(mau); L[:, 0] *= .62
    for ten in ('de', 'kho'):
        n = len(K[ten]['mau']); g = kmeans_weighted(L, dt ** .7, n); so = [q for q in range(n) if (g == q).any()]; c = {q: np.average(mau[g == q], 0, dt[g == q]) for q in so}
        def dep(v): h = cv2.cvtColor(np.uint8([[v]]), cv2.COLOR_RGB2HSV).astype(np.float32)[0, 0]; h[1] = min(255, h[1] * 1.12); return cv2.cvtColor(np.uint8([[h]]), cv2.COLOR_HSV2RGB)[0, 0]
        c = {q: dep(v) for q, v in c.items()}; so.sort(key=lambda q: tuple(cv2.cvtColor(np.uint8([[c[q]]]), cv2.COLOR_RGB2HSV)[0, 0].tolist())); vt = {q: i for i, q in enumerate(so)}
        K[ten] = {**K[ten], 'mau': ['#%02x%02x%02x' % tuple(int(x) for x in c[q]) for q in so], 'so': [vt[q] for q in g]}
    save_webp_under_cap(Image.fromarray(o), D / f'{k}.webp', start_q=84); (D / f'{k}.js').write_text(f'(window.KINH ??= {{}})[{json.dumps(k)}] = {json.dumps(K, separators=(",", ":"))};\n')
    return o, K

if __name__ == '__main__':
    X = sys.argv[1:] or list(MUC); O = Image.new('RGB', (len(X) * 404, 640))
    for i, k in enumerate(X):
        o, K = one(k); O.paste(Image.fromarray(o).resize((400, 533)), (i * 404, 0))
        for j, t in enumerate(('de', 'kho')):
            m = K[t]['mau']
            for q, c in enumerate(m): O.paste(Image.new('RGB', (400 // len(m), 46), c), (i * 404 + q * (400 // len(m)), 538 + j * 50))
        print(k, len(K['tim']), K['de']['mau'])
    O.save(G / 'thu/out/kinh-tuoi.jpg', quality=86)
