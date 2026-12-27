# Chất liệu cho các bảng: giấy da, khung gỗ bo góc bịt đồng (cắt chín mảnh), ván gỗ. Tính bằng công thức, không cần Blender, không vẽ tay.
#   python3 blender/giao.py      kết quả: assets/giao/giay.webp, khung.webp, go.webp
import os
import numpy as np
from PIL import Image
O = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'giao'); os.makedirs(O, exist_ok=True)
rng = np.random.default_rng(7); L = np.array([-0.5, -0.72, 0.62]); L /= np.linalg.norm(L)  # nắng từ góc trên bên trái, y hướng xuống


def nhieu(h, w, ky, kx, hat, mu=1.0):
    """Nhiễu lặp kín cạnh: phổ gauss quanh tần số ky, kx (số chu kỳ trong tấm)."""
    r = np.random.default_rng(hat); f = np.fft.fft2(r.normal(size=(h, w))); y, x = np.meshgrid(np.fft.fftfreq(h) * h, np.fft.fftfreq(w) * w, indexing='ij'); f *= np.exp(-((y / ky) ** 2 + (x / kx) ** 2) * mu); f[0, 0] = 0; a = np.fft.ifft2(f).real; return a / a.std()


def smooth(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)


def luu(ten, a, q, **k):
    f = f'{O}/{ten}.webp'; Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).save(f, quality=q, method=6, **k); print(ten, a.shape, round(os.path.getsize(f) / 1024, 1), 'KB')


def giay():
    """Giấy da: mảng ố loang, sớ sợi ngang dọc, vài chấm xơ. Dùng với background-blend-mode: multiply nên phải gần trắng."""
    n = 256; g = 0.955 + 0.017 * nhieu(n, n, 2.5, 2.5, 1) + 0.010 * nhieu(n, n, 9, 9, 2) + 0.007 * nhieu(n, n, 50, 7, 3) + 0.006 * nhieu(n, n, 6, 60, 4)
    y, x = np.mgrid[0:n, 0:n]
    for _ in range(46):  # sợi xơ cong
        cx, cy, a, l, k = rng.random() * n, rng.random() * n, rng.random() * 6.3, 7 + rng.random() * 13, (rng.random() - 0.5) * 0.05; dx, dy = (x - cx + n / 2) % n - n / 2, (y - cy + n / 2) % n - n / 2; u = dx * np.cos(a) + dy * np.sin(a); v = -dx * np.sin(a) + dy * np.cos(a) - k * u * u; g -= 0.055 * rng.random() * np.exp(-(v / 0.75) ** 2) * smooth(l, l * 0.6, np.abs(u))
    g = np.clip(g, 0.82, 1.0); luu('giay', np.stack([255 * g ** 0.55, 255 * g ** 1.0, 255 * g ** 1.75], -1), 88)


def van(s, v, W, V):
    """Sớ gỗ: s dọc thớ (chu kỳ W), v ngang thớ (chu kỳ V). Trả độ sáng quanh 0."""
    return a_go[(v % V).astype(int), (s % W).astype(int)]


W, V = 144, 72
a_go = 0.55 * nhieu(V, W, 13, 1.6, 11) + 0.35 * nhieu(V, W, 26, 3, 12) + 0.25 * nhieu(V, W, 3, 1.4, 13)
MAU = np.array([[70, 36, 16], [122, 70, 34], [172, 108, 56], [214, 150, 88], [246, 198, 132]], float)


def toGo(t): t = np.clip(t, 0, 1) * 4; i = np.minimum(t.astype(int), 3); f = (t - i)[..., None]; return MAU[i] * (1 - f) + MAU[i + 1] * f


def khung():
    """Khung chín mảnh: phần giữa mỗi cạnh dài 144 điểm lặp được, góc 84 điểm. Hiện ở cỡ một phần ba."""
    C, N, ss = 84, 84 * 2 + W, 3; n = N * ss; y, x = (np.mgrid[0:n, 0:n] + 0.5) / ss; R, B = 78.0, 34.0
    qx, qy = np.abs(x - N / 2) - (N / 2 - R - 1.5), np.abs(y - N / 2) - (N / 2 - R - 1.5); d = R - (np.hypot(np.maximum(qx, 0), np.maximum(qy, 0)) + np.minimum(np.maximum(qx, qy), 0))  # vào trong bao xa kể từ mép ngoài
    gx = np.where(np.maximum(qx, 0) + np.maximum(qy, 0) > 0, np.maximum(qx, 0) / np.maximum(np.hypot(np.maximum(qx, 0), np.maximum(qy, 0)), 1e-6), (qx > qy) * 1.0) * np.sign(x - N / 2); gy = np.where(np.maximum(qx, 0) + np.maximum(qy, 0) > 0, np.maximum(qy, 0) / np.maximum(np.hypot(np.maximum(qx, 0), np.maximum(qy, 0)), 1e-6), (qy >= qx) * 1.0) * np.sign(y - N / 2)
    ngang = np.abs(gy) > np.abs(gx); go = np.where(ngang, van(x - C, d * 1.6, W, V), van(y - C, d * 1.6 + 31, W, V))
    # mặt cắt: gờ tròn ngoài, rãnh, gờ nhỏ trong
    def cao(d): return 9 * np.sqrt(np.clip(1 - ((d - 13) / 13.5) ** 2, 0, 1)) * (d < 26.5) + 5 * np.sqrt(np.clip(1 - ((d - 30) / 4.4) ** 2, 0, 1)) * (d >= 25.6)
    doc = (cao(d + 0.5) - cao(d - 0.5)); doc = np.clip(doc, -1.6, 1.6); nx, ny, nz = gx * doc, gy * doc, np.ones_like(doc); m = np.sqrt(nx ** 2 + ny ** 2 + nz ** 2); l = np.clip((nx * L[0] + ny * L[1] + nz * L[2]) / m, 0, 1)
    c = toGo(0.10 + 0.62 * l + 0.055 * go - 0.30 * np.exp(-((d - 26.1) / 1.5) ** 2)); bong = np.clip(l, 0, 1) ** 22; c += bong[..., None] * np.array([70, 56, 34])
    # bịt đồng ở góc: tấm ôm cung tròn, mép vát, một đinh tán
    ax, ay = np.maximum(qx, 0), np.maximum(qy, 0); goc = np.minimum(ax, ay) > 0; a = np.degrees(np.arctan2(ay, ax)); mep = np.minimum(a - 9, 81 - a) * np.maximum(R - d, 30) * np.pi / 180; tam = goc & (mep > 0) & (d < 27.4) & (d > -0.2)
    vat = np.clip(1 - mep / 3.2, 0, 1); dong = 0.30 + 0.62 * l + 0.10 * nhieu(n, n, 60, 60, 21) * 0.35; dong = dong * (1 - 0.45 * vat) + 0.0; D = np.array([[84, 46, 12], [168, 108, 34], [232, 176, 74], [255, 232, 160]], float); t = np.clip(dong, 0, 1) * 3; i = np.minimum(t.astype(int), 2); f = (t - i)[..., None]; cd = D[i] * (1 - f) + D[i + 1] * f + (np.clip(l, 0, 1) ** 16)[..., None] * np.array([40, 46, 60]); c = np.where(tam[..., None], cd, c)
    for sx in (-1, 1):
        for sy in (-1, 1):
            k = R - 13; px, py = N / 2 + sx * (N / 2 - R - 1.5 + k * 0.7071), N / 2 + sy * (N / 2 - R - 1.5 + k * 0.7071); u, v = (x - px) / 5.4, (y - py) / 5.4; q = u * u + v * v; z = np.sqrt(np.clip(1 - q, 0, 1)); s = np.clip(u * L[0] + v * L[1] + z * L[2], 0, 1); cr = np.array([150, 92, 26]) * (0.35 + 0.9 * s[..., None]) + (s ** 20)[..., None] * 160; vien = (q > 0.78) & (q < 1.35); c = np.where((q < 1)[..., None], cr, c); c = np.where(vien[..., None], c * 0.45, c)
    net = np.clip(1 - np.abs(d - 0.8) / 1.7, 0, 1); c = c * (1 - net[..., None] * 0.80) + np.array([44, 22, 10]) * net[..., None] * 0.80; net = np.clip(1 - np.abs(d - B) / 1.4, 0, 1); c = c * (1 - net[..., None] * 0.72) + np.array([58, 30, 14]) * net[..., None] * 0.72
    A = np.where(d < B, smooth(-0.6, 0.6, d), 0.0); trong = (d >= B) * 0.40 * np.exp(-(d - B) / (6.4 + 2.8 * (gx * L[0] + gy * L[1]))); c = np.where((d >= B)[..., None], np.array([70, 36, 12]), c); A = np.where(d >= B, trong, A)
    p = np.dstack([c * A[..., None], A[..., None]]).reshape(N, ss, N, ss, 4).mean((1, 3)); al = p[..., 3:]; p[..., :3] = p[..., :3] / np.maximum(al, 1e-3); p[..., 3] *= 255; luu('khung', p, 90, alpha_quality=90)


def go():
    """Ván gỗ sẫm cho thanh trên của trò và chân các khay: hai tấm ván, có khe và đầu đinh."""
    h, w = 128, 384; y, x = np.mgrid[0:h, 0:w]; g = 0.5 * nhieu(h, w, 22, 2.2, 31) + 0.4 * nhieu(h, w, 46, 5, 32) + 0.35 * nhieu(h, w, 4, 1.5, 33); t = y % 64; khe = np.exp(-((t - 0.5) / 1.3) ** 2) + np.exp(-((t - 63.5) / 1.3) ** 2); sang = np.exp(-((t - 3.2) / 1.2) ** 2); b = 0.21 + 0.028 * g + 0.10 * sang * (1 - khe) + 0.015 * np.where(y < 64, 1, -1); c = toGo(b) * (1 - 0.62 * np.clip(khe, 0, 1))[..., None]; luu('go', c, 84)


giay(); khung(); go()
