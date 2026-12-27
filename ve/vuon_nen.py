#!/usr/bin/env python3
"""Dọn mép dưới nền Vườn Thủ: xoá ủng, giỏ, bay, chậu, bình tưới nằm đúng chỗ đặt khay cà rốt.

Vá bằng cách tìm mảng tường và đá lát giống nhất quanh chỗ trống (PatchMatch nhiều tầng).
Bản chưa dọn cất ở ve/out/vuon-thu-nen-goc.webp. Chạy: python3 ve/vuon_nen.py
"""
import shutil
from pathlib import Path
import cv2, numpy as np
from PIL import Image
G = Path(__file__).resolve().parent.parent; F = G / 'tro/hinh/vuon-thu-nen.webp'; GOC = G / 've/out/vuon-thu-nen-goc.webp'
if not GOC.exists(): shutil.copy2(F, GOC)
Y0 = 870; full = np.asarray(Image.open(GOC).convert('RGB')).copy(); a = full[Y0:].copy(); h, w = a.shape[:2]; m = np.zeros((h, w), np.uint8)
def da(*p): cv2.fillPoly(m, [np.array(p, np.int32) - [0, Y0]], 1)
da((98, 958), (116, 938), (146, 938), (170, 948), (176, 968), (172, 1000), (160, 1022), (112, 1020), (100, 992))  # giỏ rau
da((140, 1034), (152, 1006), (186, 1004), (188, 1016), (148, 1032)); da((90, 1014), (114, 1014), (114, 1038), (90, 1038)); da((40, 1010), (62, 1010), (62, 1032), (40, 1032))  # rau rơi, cà chua
da((178, 998), (184, 966), (196, 940), (198, 902), (212, 900), (218, 912), (206, 962), (214, 974), (204, 998), (190, 1014))  # cái bay
da((206, 1014), (216, 950), (238, 948), (266, 954), (266, 1022), (244, 1026), (208, 1022))  # ủng trái
da((476, 1020), (484, 952), (536, 952), (540, 1022), (516, 1026), (478, 1026))  # ủng phải
da((532, 966), (548, 936), (572, 938), (588, 956), (584, 1000), (576, 1022), (546, 1022)); da((576, 968), (606, 946), (650, 946), (652, 972), (640, 1018), (602, 1018), (580, 990))  # chậu cúc, bình tưới
da((540, 1050), (548, 1026), (600, 1006), (620, 1012), (612, 1036), (580, 1064), (552, 1064))  # bó lá
m = cv2.dilate(m, np.ones((3, 3), np.uint8))
src0 = a.astype(np.float32); hang = np.arange(h, dtype=np.float32)[:, None].repeat(w, 1)
cam = m.copy(); da_cam = cam; [cv2.rectangle(da_cam, (x0, y0 - Y0), (x1, y1 - Y0), 1, -1) for x0, y0, x1, y1 in ((0, 925, 98, 1026), (268, 896, 300, 990), (428, 896, 448, 990), (296, 905, 432, 962), (600, 870, 720, 1045), (590, 1025, 660, 1066))]  # chỗ không được lấy làm mẫu
R = 5; rng = np.random.default_rng(4)
def tang(a, m, cam, hang, nnf, vong):
    h, w = m.shape; r = R; ds = np.argwhere(cv2.dilate(m, np.ones((2 * r + 1, 2 * r + 1), np.uint8)) > 0); ds = ds[(ds[:, 0] >= r) & (ds[:, 0] < h - r) & (ds[:, 1] >= r) & (ds[:, 1] < w - r)]
    xau = cv2.dilate(cam, np.ones((2 * r + 1, 2 * r + 1), np.uint8)); xau[:r] = xau[-r:] = 1; xau[:, :r] = xau[:, -r:] = 1; tot = np.argwhere(xau == 0)
    P = np.arange(-r, r + 1); oy, ox = [q.reshape(-1) for q in np.meshgrid(P, P, indexing='ij')]; S = 720 / w
    def kc(D, Q): A = a[D[:, :1] + oy, D[:, 1:] + ox]; B = a[Q[:, :1] + oy, Q[:, 1:] + ox]; return ((A - B) ** 2).sum(2).mean(1) + 14 * ((D[:, 0] - Q[:, 0]) * S) ** 2 * .35
    N = np.zeros((h, w, 2), np.int64); N[ds[:, 0], ds[:, 1]] = tot[rng.integers(0, len(tot), len(ds))] if nnf is None else np.clip(cv2.resize(nnf.astype(np.float32), (w, h), interpolation=cv2.INTER_NEAREST)[ds[:, 0], ds[:, 1]] * 2, r, [h - r - 1, w - r - 1]).astype(np.int64)
    q = N[ds[:, 0], ds[:, 1]]; hong = xau[q[:, 0], q[:, 1]] > 0; q[hong] = tot[rng.integers(0, len(tot), hong.sum())]; vt = np.full((h, w), -1); vt[ds[:, 0], ds[:, 1]] = np.arange(len(ds))
    for v in range(vong):
        d = kc(ds, q)
        for _ in range(4):
            for dy, dx in ((0, 1), (1, 0), (0, -1), (-1, 0)):
                k = vt[ds[:, 0] - dy, ds[:, 1] - dx]; c = np.clip(np.where(k[:, None] >= 0, q[k] + [dy, dx], q), r, [h - r - 1, w - r - 1]); e = np.where(xau[c[:, 0], c[:, 1]] > 0, 1e12, kc(ds, c)); s = e < d; q[s] = c[s]; d[s] = e[s]
            b = max(h, w)
            while b >= 1: c = np.clip(q + rng.integers(-b, b + 1, q.shape), r, [h - r - 1, w - r - 1]); e = np.where(xau[c[:, 0], c[:, 1]] > 0, 1e12, kc(ds, c)); s = e < d; q[s] = c[s]; d[s] = e[s]; b //= 2
        T = np.zeros_like(a); W = np.zeros((h, w), np.float32); g = 1 / (1 + d / max(1, np.median(d))) ** 2
        for y, x in zip(oy, ox): np.add.at(T, (ds[:, 0] + y, ds[:, 1] + x), a[q[:, 0] + y, q[:, 1] + x] * g[:, None]); np.add.at(W, (ds[:, 0] + y, ds[:, 1] + x), g)
        o = m > 0; a[o] = (T / np.maximum(W, 1e-6)[..., None])[o]
    N[ds[:, 0], ds[:, 1]] = q; dien = np.zeros((h, w), bool); return a, N, q, ds
Z = [(src0, m, cam)]
for _ in range(3): p = Z[-1]; hh, ww = p[1].shape; Z.append((cv2.resize(p[0], (ww // 2, hh // 2), interpolation=cv2.INTER_AREA), (cv2.resize(p[1] * 255, (ww // 2, hh // 2), interpolation=cv2.INTER_AREA) > 0).astype(np.uint8), (cv2.resize(p[2] * 255, (ww // 2, hh // 2), interpolation=cv2.INTER_AREA) > 0).astype(np.uint8)))
nnf = None; truoc = None
for i in range(3, -1, -1):
    b, mm, cc = [q.copy() for q in Z[i]]; b = np.ascontiguousarray(b); o = mm > 0
    b[o] = cv2.inpaint(np.uint8(b), mm, 4, cv2.INPAINT_TELEA).astype(np.float32)[o] if truoc is None else cv2.resize(truoc, (b.shape[1], b.shape[0]), interpolation=cv2.INTER_LINEAR)[o]
    truoc, nnf, q, ds = tang(b, mm, cc, None, nnf, (12, 10, 6, 3)[3 - i])
nn = np.zeros((h, w, 2), int); nn[ds[:, 0], ds[:, 1]] = q; o = np.argwhere(m > 0); ra = truoc.copy(); net = src0[nn[o[:, 0], o[:, 1], 0], nn[o[:, 0], o[:, 1], 1]]; ra[o[:, 0], o[:, 1]] = .35 * ra[o[:, 0], o[:, 1]] + .65 * net
mm = cv2.dilate(m, np.ones((5, 5), np.uint8)); ghep = np.where(mm[..., None] > 0, np.where(m[..., None] > 0, ra, src0), src0); v = np.uint8(np.clip(ghep, 0, 255))
v = cv2.copyMakeBorder(v, 8, 8, 8, 8, cv2.BORDER_REFLECT); nen = cv2.copyMakeBorder(np.uint8(np.clip(np.where(m[..., None] > 0, ra, src0), 0, 255)), 8, 8, 8, 8, cv2.BORDER_REFLECT); k, lb = cv2.connectedComponents(mm)
for i in range(1, k):  # hoà sắc từng chỗ vá theo màu quanh nó
    z = cv2.copyMakeBorder(np.uint8(lb == i) * 255, 8, 8, 8, 8, cv2.BORDER_CONSTANT, value=0); ys, xs = np.where(z > 0); nen = cv2.seamlessClone(v, nen, z, (int((xs.min() + xs.max()) // 2), int((ys.min() + ys.max()) // 2)), cv2.NORMAL_CLONE)
o = nen[8:-8, 8:-8].astype(np.float32); em = cv2.bilateralFilter(cv2.medianBlur(np.uint8(o), 3), 7, 30, 4).astype(np.float32); yy = np.arange(h, dtype=np.float32) + Y0
bong = 1 - .3 * np.exp(-((yy - 984) / 15) ** 2)[:, None, None] * np.array([1.0, .94, .8], np.float32)  # bóng chân tường
mem = cv2.GaussianBlur(mm.astype(np.float32), (0, 0), 1.4)[..., None]; full[Y0:] = np.clip(src0 * (1 - mem) + em * bong * mem, 0, 255)
Image.fromarray(full).save(F, format='WEBP', quality=86, method=6); print(F.stat().st_size // 1024, 'KB')
