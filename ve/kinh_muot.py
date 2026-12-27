#!/usr/bin/env python3
"""Làm mượt đường chì của Kính Màu. Bản đồ mảnh tách từ tranh bám theo từng điểm ảnh nên mép răng cưa;
ở đây mỗi mảnh được làm nhoè rồi chia lại ranh giới, đường nào cũng thành nét cong. Số mảnh, số màu và
màn chơi giữ nguyên, chỉ đổi mép mảnh, chỗ đặt số và hình kính mờ. Bản đồ gốc cất ở ve/out/kinh-ban,
chạy lại luôn bắt đầu từ đó. Chạy: python3 ve/kinh_muot.py [tên…]"""
import base64, json, re, sys
from pathlib import Path
import cv2, numpy as np
from PIL import Image

G = Path(__file__).resolve().parent.parent; sys.path.insert(0, str(G / 've'))
from kinh_sondau import save_webp_under_cap
D = G / 'tro/hinh/kinh'; GOC = G / 've/out/kinh-ban'; GOC.mkdir(parents=True, exist_ok=True)
w, h, Z = 300, 400, 4  # làm ở khung gấp bốn để nét chì mịn, rồi thu lại
doc = lambda p: json.loads(re.search(r'\] = (.*);', p.read_text(), re.S).group(1))

def mo(b64):
    b = base64.b64decode(b64); return np.concatenate([np.full(b[i + 1], b[i], np.int32) for i in range(0, len(b), 2)]).reshape(h, w)
def goi(M):
    f = M.reshape(-1); c = np.flatnonzero(np.diff(f)) + 1; s = np.concatenate([[0], c]); e = np.concatenate([c, [len(f)]]); B = bytearray()
    for x, y in zip(s, e):
        l = int(y - x)
        while l > 255: B += bytes([f[x], 255]); l -= 255
        B += bytes([f[x], l])
    return base64.b64encode(bytes(B)).decode()

def chia(M, N, k, sig):
    """Mỗi mảnh nhoè ra theo sig (điểm bản đồ); chỗ nào mảnh nào đậm nhất thì thuộc mảnh ấy. Mảnh nhỏ được cộng chút sức để không teo mất."""
    H, W = h * k, w * k; hon = np.full((H, W), -1, np.float32); ra = np.zeros((H, W), np.int32); p = int(sig * 3) + 2
    for i in range(N):
        ys, xs = np.nonzero(M == i); y0, y1, x0, x1 = max(0, ys.min() - p), min(h, ys.max() + p + 1), max(0, xs.min() - p), min(w, xs.max() + p + 1)
        z = (M[y0:y1, x0:x1] == i).astype(np.float32); r = cv2.distanceTransform(np.pad(z.astype(np.uint8), 1), cv2.DIST_L2, 3).max(); z = np.pad(z, p, mode='edge')
        z = cv2.GaussianBlur(z, (0, 0), sig)[p:-p, p:-p] * (1 + .34 * np.clip(1 - r / 9, 0, 1)); z = cv2.resize(z, None, fx=k, fy=k, interpolation=cv2.INTER_CUBIC)
        o = hon[y0 * k:y1 * k, x0 * k:x1 * k]; q = ra[y0 * k:y1 * k, x0 * k:x1 * k]; g = z > o; o[g] = z[g]; q[g] = i
    return ra

def lien(M, N):
    """Mỗi mảnh một khối liền: vụn rời ra thì nhập vào mảnh sát bên."""
    ra = M.copy()
    for i in range(N):
        n, lb, st, _ = cv2.connectedComponentsWithStats((M == i).astype(np.uint8), connectivity=4)
        if n > 2: to = 1 + st[1:, 4].argmax(); ra[(lb > 0) & (lb != to)] = -1
    if (ra < 0).any():
        _, near = cv2.distanceTransformWithLabels((ra < 0).astype(np.uint8), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); ys, xs = np.nonzero(ra >= 0); t = np.zeros(near.max() + 1, np.int32); t[near[ys, xs]] = ra[ys, xs]; ra = np.where(ra < 0, t[near], ra)
    return ra

def one(k):
    goc = GOC / f'{k}.json'; K = doc(D / f'{k}.js')
    if not goc.exists(): goc.write_text(json.dumps({'ban': K['ban'], 'tim': K['tim']}))
    M0 = mo(json.loads(goc.read_text())['ban']); N = len(K['tim']); M = M0
    for sig in (2.6, 2.2): M = lien(chia(M, N, 1, sig), N)
    F = lien(chia(M, N, Z, 1.6), N); nho = F[Z // 2::Z, Z // 2::Z]; mat = [i for i in range(N) if (nho == i).sum() < 40]
    if mat: raise SystemExit(f'{k}: mảnh {mat} teo mất')
    tim = []
    for i in range(N): d = cv2.distanceTransform(np.pad((F[::2, ::2] == i).astype(np.uint8), 1), cv2.DIST_L2, 5)[1:-1, 1:-1]; y, x = np.unravel_index(d.argmax(), d.shape); tim.append([int(x), int(y), round(float(d.max()), 1)])
    # vải lót nhuốm nhẹ sáng tối của bức tranh, đường chì vẽ ở khung lớn rồi thu lại nên mịn
    a = np.asarray(Image.open(D / f'{k}.webp').convert('RGB')).astype(np.float32); H, W = a.shape[:2]; yy, xx = np.mgrid[0:H, 0:W]; van = (np.sin(xx * 1.45) + np.sin(yy * 1.45)) * 1.5; g = cv2.GaussianBlur(a @ np.array([.299, .587, .114], np.float32), (0, 0), 1.8); sang = .88 + .11 * ((g - 128) / 128)
    nen = np.stack([c * sang + van for c in (242, 233, 213)], 2); e = np.zeros(F.shape, np.uint8); e[1:] |= F[1:] != F[:-1]; e[:, 1:] |= F[:, 1:] != F[:, :-1]; e = cv2.dilate(e, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3))).astype(np.float32)
    al = np.clip(cv2.resize(e, (W, H), interpolation=cv2.INTER_AREA) * 1.12, 0, .9)[..., None]; anh = np.clip(nen * (1 - al) + np.array([106, 82, 62]) * al, 0, 255).astype(np.uint8)
    save_webp_under_cap(Image.fromarray(anh), D / f'{k}-mo.webp', start_q=72); K['ban'] = goi(nho); K['tim'] = tim
    (D / f'{k}.js').write_text(f'(window.KINH ??= {{}})[{json.dumps(k)}] = {json.dumps(K, separators=(",", ":"))};\n', encoding='utf-8')
    r0 = [t[2] for t in json.loads(goc.read_text())['tim']]; r1 = [t[2] for t in tim]; print(f'{k:12s} {N:3d} mảnh, chỗ đặt số hẹp hơn 12: {sum(v < 12 for v in r0):2d} → {sum(v < 12 for v in r1):2d}, hẹp nhất {min(r0)} → {min(r1)}')

if __name__ == '__main__':
    for k in sys.argv[1:] or sorted(p.stem for p in D.glob('*.js')): one(k)
