"""Khớp cổ và mắt của từng dáng người vẽ tay -> src/khop.js, để đầu nghiêng riêng với thân và mắt biết chớp; chỗ tách hai chân của dáng đi, để hai chân đánh đổi trước sau.
ve/khop.json (ghi tay): [cổ x, cổ y, giữa đầu x, nửa bề rộng đầu, biên độ]. y tính từ đáy hình, mọi số là phần của hình.
MAT (ghi tay): hai con ngươi trong ô mặt 236 điểm (ô do khung() cắt); dáng nhắm mắt sẵn thì không có tên ở đây.
Chạy: python3 ve/khop.py [tờ-xem.jpg]"""
import json, os, sys
import numpy as np
from PIL import Image
G = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); K = json.load(open(G + '/ve/khop.json'))
MAT = {
 'di-arthur': (128,132,207,120), 'di-fred': (55,133,135,133), 'di-george': (107,131,192,132), 'di-percy': (116,90,195,90), 'di-charlie': (108,118,185,117), 'di-bill': (103,123,173,124), 'di-ginny': (130,125,212,119), 'di-harry': (115,152,193,147),
 'di-hermione': (130,131,213,126), 'di-luna': (125,130,222,120), 'di-hagrid': (121,83,191,80), 'viec-arthur': (120,108,215,120), 'viec-fred': (87,138,171,156), 'viec-george': (93,132,180,151), 'viec-percy': (60,87,140,88), 'viec-charlie': (110,138,185,145),
 'viec-bill': (57,122,127,122), 'viec-ginny': (120,131,200,125), 'viec-harry': (118,153,198,150), 'viec-hermione': (128,143,215,137), 'viec-luna': (110,130,210,121), 'viec-hagrid': (48,81,120,84), 'n-fleur': (72,116,150,116), 'cuoi-bill': (56,122,128,122),
 'cuoi-fleur': (80,126,158,124), 'vui-fred': (58,118,142,117), 'vui-percy': (50,90,132,90), 'vui-charlie': (72,129,152,131), 'vui-bill': (66,127,138,126), 'vui-ginny': (118,133,202,128), 'vui-harry': (102,146,183,144),
 'vui-hermione': (130,145,212,139), 'ngoi-arthur': (132,105,212,98), 'ngoi-ron': (108,136,187,146), 'ngoi-fred': (102,107,183,106), 'ngoi-percy': (116,95,192,101), 'ngoi-charlie': (98,140,168,150), 'ngoi-ginny': (122,137,200,130),
 'ngoi-harry': (120,147,198,145), 'ngoi-hermione': (118,163,202,162), 'ngoi-luna': (112,137,212,129), 'ngoi-hagrid': (108,122,177,126), 'ngoi-fleur': (83,126,166,129), 'molly-chao': (127,115,205,111), 'molly-dua': (118,115,193,108), 'molly-lo': (130,114,204,118),
 'molly-om': (130,120,208,114), 'ron-dung': (60,143,140,144), 'ron-vali': (55,136,133,137), 'ron-b1': (110,138,185,135), 'ron-b2': (105,139,178,134), 'ron-chay': (113,133,187,132), 'arthur-dung': (136,124,210,108),
 'n-ginny': (122,136,203,129), 'n-fred': (57,118,138,118), 'n-percy': (53,90,135,91), 'n-charlie': (65,132,145,132), 'n-bill': (54,122,128,121), 'n-harry': (110,132,190,130), 'n-hermione': (130,145,213,139), 'n-luna': (125,125,222,114), 'n-hagrid': (26,87,98,91),
}
CO = {'luna': (25, 23), 'hagrid': (17, 15), 'arthur': (19, 17), 'percy': (18, 16), 'bill': (17, 14), 'fleur': (20, 16), 'molly': (18, 15), 'hermione': (22, 19), 'ginny': (22, 19)}
def khung(n, w, h):
    s = round(h * (0.2 if n.split('-')[1] in ('percy', 'bill', 'fleur') else 0.26)); return round(K[n][2] * w - s / 2), round((1 - K[n][1]) * h - s * 1.02), s
def thang(c): c = c / 255; return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
ra = {}
for n, k in K.items():
    a = np.array(Image.open(f'{G}/assets/{n}.webp').convert('RGBA')).astype(float); h, w = a.shape[:2]; v = [k[0], k[1], k[2], k[3], k[4] if len(k) > 4 else 1]
    if n in MAT:
        x0, y0, s = khung(n, w, h); u = s / 236; rx, ry = (q * u for q in CO.get(n.split('-')[1], (20, 18))); mat = []
        L = a[..., :3].mean(-1)
        for i in (0, 2):
            X, Y = x0 + MAT[n][i] * u, y0 + MAT[n][i + 1] * u  # dời về đúng tâm phần tối của con ngươi
            r = 9 * u; ys, xs = np.mgrid[int(max(0, Y - r)):int(min(h, Y + r + 1)), int(max(0, X - r)):int(min(w, X + r + 1))]; t = np.clip(150 - L[ys, xs], 0, 150) ** 2; q = t.sum() or 1; X, Y = (X + (xs * t).sum() / q) / 2, (Y + (ys * t).sum() / q) / 2; mat += [X, Y]
        yy, xx = np.mgrid[int(y0 + 0.3 * s):int(y0 + s), int(max(0, x0)):int(min(w, x0 + s))]; p = a[yy, xx]; R, Gx, B, A = p[..., 0], p[..., 1], p[..., 2], p[..., 3]; da = p[(A > 250) & (R > 195) & (R - B > 38) & (R - B < 120) & (Gx > 125) & (R - Gx < 85)][:, :3]; da = np.median(da, 0)
        v += [mat[0] / w, 1 - mat[1] / h, mat[2] / w, 1 - mat[3] / h, rx / w, ry / h, *thang(da)]
    ra[n] = [round(float(q), 4) for q in v]
def chan(n):
    """Chỗ hai chân tách nhau [x, y] và nửa sải bước, đo từ nền trong suốt giữa hai chân."""
    a = np.array(Image.open(f'{G}/assets/{n}.webp').convert('RGBA'))[..., 3] > 110; h, w = a.shape; tren = None; hut = 0
    for y in range(round(0.05 * h), round(0.46 * h)):
        r = a[h - 1 - y]; xs = np.where(r)[0]; khe = None
        if len(xs):
            q = np.where(np.diff(xs) > max(2, 0.012 * w))[0]; q = [(xs[i], xs[i + 1]) for i in q if abs((xs[i] + xs[i + 1]) / 2 / w - (tren[0] if tren else 0.5)) < 0.16]
            if q: khe = max(q, key=lambda z: z[1] - z[0])
        if khe: tren = ((khe[0] + khe[1]) / 2 / w, y / h); hut = 0
        elif tren:
            hut += 1
            if hut > 0.02 * h: break
    xs = np.where(a[round(0.9 * h):round(0.975 * h)])[1] / w; T, P = xs[xs < tren[0]], xs[xs > tren[0]]; return [round(float(q), 4) for q in (tren[0], tren[1] + 0.012, (P.mean() - T.mean()) / 2)]
buoc = {n: chan(n) for n in K if n.startswith('di-') or n in ('ron-b1', 'viec-hagrid')}
for n, v in buoc.items(): print(n.ljust(13), v)
open(G + '/src/khop.js', 'w').write('// Tự sinh bởi ve/khop.py: khớp cổ [x, y, giữa đầu, nửa rộng đầu, biên độ] và mắt [x1, y1, x2, y2, rx, ry, màu da] của từng dáng người.\nexport const KHOP = {\n' + ''.join(f"  '{n}': [{', '.join(f'{q:g}' for q in v)}],\n" for n, v in ra.items()) + '};\n/** Dáng đi: [x, y chỗ hai chân tách nhau, nửa sải bước]. */\nexport const BUOC = {\n' + ''.join(f"  '{n}': [{', '.join(f'{q:g}' for q in v)}],\n" for n, v in buoc.items()) + '};\n')
print(len(ra), 'dáng,', sum(len(v) > 5 for v in ra.values()), 'có mắt')
if len(sys.argv) > 1:  # tờ xem: mí khép hoàn toàn, vẽ đúng như bộ tô màu trong game
    N = [n for n in ra if len(ra[n]) > 5]; C = 150; to = Image.new('RGB', (12 * C, -(-len(N) // 12) * C), (30, 30, 30)); nguoc = lambda c: np.where(c <= 0.0031308, c * 12.92, 1.055 * np.power(np.maximum(c, 1e-6), 1 / 2.4) - 0.055) * 255
    for j, n in enumerate(N):
        i = Image.open(f'{G}/assets/{n}.webp').convert('RGBA'); w, h = i.size; b = Image.new('RGBA', i.size, (150, 170, 130, 255)); b.paste(i, (0, 0), i); f = np.array(b)[..., :3].astype(float); v = ra[n]; da = nguoc(np.array(v[11:14])); yy, xx = np.mgrid[0:h, 0:w]; U, V = (xx + 0.5) / w, 1 - (yy + 0.5) / h
        for e in (5, 7):
            qx, qy = (U - v[e]) / v[9], (V - v[e + 1]) / v[10]; d = np.hypot(qx, qy); m = np.clip((1.12 - d) / 0.2, 0, 1); f = f * (1 - m[..., None]) + da * 0.95 * m[..., None]; mi = np.clip(1 - np.abs(qy + 0.42 - 0.3 * qx * qx) / 0.2, 0, 1) * np.clip((0.98 - np.abs(qx)) / 0.15, 0, 1); f = f * (1 - mi[..., None] * 0.85) + np.array([60, 30, 22]) * mi[..., None] * 0.85
        x0, y0, s = khung(n, w, h); to.paste(Image.fromarray(f.astype(np.uint8)).crop((x0, y0, x0 + s, y0 + s)).resize((C - 3, C - 3), Image.LANCZOS), (j % 12 * C, j // 12 * C))
    to.save(sys.argv[1], quality=88)
