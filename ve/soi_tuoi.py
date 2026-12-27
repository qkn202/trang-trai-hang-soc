#!/usr/bin/env python3
"""Đưa 24 cảnh Soi Tranh về gần nét vẽ của trại: sáng hơn, màu tươi hơn, gộp nét cọ li ti thành mảng, viền nâu mảnh.

Cảnh gốc và các mảnh khác biệt đi qua cùng một phép nhuộm (mảnh được ghép lên cảnh rồi mới nhuộm và cắt lại),
nên chỗ khác vẫn khớp từng điểm ảnh, không lộ viền. Chạy: python3 ve/soi_tuoi.py [tên…]
Lần đầu chạy, bản chưa nhuộm được cất ở ve/out/soi-goc để chạy lại không nhuộm chồng.
"""
import json, re, shutil, sys
from pathlib import Path
import cv2, numpy as np
from PIL import Image

G = Path(__file__).resolve().parent.parent; D = G / 'tro/hinh/soi'; GOC = G / 've/out/soi-goc'; GOC.mkdir(parents=True, exist_ok=True)
SOI = json.loads(re.search(r'window\.SOI = (.*?);\s*$', (G / 'tro/soi-ds.js').read_text(), re.S | re.M).group(1))

def sac(a):  # hệ số riêng từng cảnh, đo một lần trên cảnh gốc
    l = cv2.cvtColor(a, cv2.COLOR_RGB2LAB)[..., 0] / 255; lo, hi = np.percentile(l, (.5, 99.5)); tb = np.median(np.clip((l - lo) / (hi - lo), 0, 1))
    return lo, hi, float(np.clip(np.log(.52) / np.log(max(.05, tb)), .6, .94))

def nhuom(a, q):
    lo, hi, g = q; b = a
    for _ in range(3): b = cv2.bilateralFilter(b, 7, 26, 5)  # gộp nét cọ li ti thành mảng
    lab = cv2.cvtColor(b.astype(np.float32) / 255, cv2.COLOR_RGB2LAB); l = np.clip((lab[..., 0] / 100 - lo) / (hi - lo), 0, 1); l = l ** g; l = l + .10 * np.sin(2 * np.pi * (l - .5)) / 2
    c = np.hypot(lab[..., 1], lab[..., 2]); t = 1 + 1.25 * np.exp(-c / 40)  # màu nhạt được kéo mạnh, màu đã tươi thì gần như giữ
    A = lab[..., 1] * t + 5 * (1 - l) - 1; B = lab[..., 2] * t - 12 * (1 - l) ** 2 + 1.5 * l  # bóng ngả tím, chỗ sáng ngả mật ong
    o = cv2.cvtColor(np.dstack([(6 + 92 * l), A, B]).astype(np.float32), cv2.COLOR_LAB2RGB)
    x = cv2.cvtColor(b, cv2.COLOR_RGB2GRAY).astype(np.float32); d = cv2.GaussianBlur(x, (0, 0), 1.0) - .985 * cv2.GaussianBlur(x, (0, 0), 2.2); v = np.clip((-d - 1.6) / 9, 0, 1)[..., None] * .62
    return np.clip((o * (1 - v) + np.array([.27, .14, .09]) * v) * 255, 0, 255).astype(np.uint8)

def luu(im, p, q, tran=150 * 1024):
    while True:
        im.save(p, format='WEBP', quality=q, method=6)
        if p.stat().st_size <= tran or q < 40: return p.stat().st_size
        q -= 5

def one(k):
    for d in ('', '-doi'):
        if not (GOC / f'{k}{d}.webp').exists(): shutil.copy2(D / f'{k}{d}.webp', GOC / f'{k}{d}.webp')
    a = np.asarray(Image.open(GOC / f'{k}.webp').convert('RGB')); q = sac(a); s = np.asarray(Image.open(GOC / f'{k}-doi.webp').convert('RGBA')); ra = s.copy()
    for d in SOI[k]['doi']:
        c = a.astype(np.float32).copy()
        for x, y, w, h, X, Y in d['m']: p = s[Y:Y + h, X:X + w].astype(np.float32); m = p[..., 3:] / 255; c[y:y + h, x:x + w] = c[y:y + h, x:x + w] * (1 - m) + p[..., :3] * m
        c = nhuom(c.astype(np.uint8), q)
        for x, y, w, h, X, Y in d['m']: ra[Y:Y + h, X:X + w, :3] = c[y:y + h, x:x + w]
    return luu(Image.fromarray(nhuom(a, q)), D / f'{k}.webp', 84) // 1024, luu(Image.fromarray(ra), D / f'{k}-doi.webp', 82) // 1024, round(q[2], 2)

if __name__ == '__main__':
    for k in sys.argv[1:] or SOI: print(k, *one(k))
