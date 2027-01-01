# Mặt phố Hogsmeade: gach.webp là tấm đá lát 5 x 5 m lặp kín bốn cạnh, matna.webp là bản đồ cả khoảng đất của phố và đồi sau. Không cần Blender.
#   python3 blender/gach.py            (cần blender/nuong-hog1/luoi.npz để biết chân nhà ở đâu)
# Mỗi tệp là bốn tấm xám xếp dọc, game gộp lại thành một hình bốn kênh (src/hogduong.js):
#   gach:  sáng tối đã tô (dưới 0,3 là khe) | nghiêng theo x | nghiêng theo z | thứ hạng của từng viên (để đá thưa dần theo cả viên)
#   matna: đá lát | cỏ | vũng nước | sáng tối chân nhà
import math, os, sys
import numpy as np
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__)); O = os.path.join(D, '..', 'assets', 'hog1'); os.makedirs(O, exist_ok=True)
CANH, N, SS = 5.0, 1024, 2
smooth = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))


def nhieu(n, f0, f1, hat, kx=1.0, ky=1.0):
    """Nhiễu lặp kín cạnh: lọc dải tần của nhiễu trắng. Trả về khoảng -1..1, lệch chuẩn 1/3."""
    r = np.random.default_rng(hat); F = np.fft.rfft2(r.standard_normal((n, n))); fy, fx = np.fft.fftfreq(n)[:, None] * n / ky, np.fft.rfftfreq(n)[None] * n / kx; f = np.hypot(fx, fy); F *= np.exp(-(f / f1) ** 2) * (1 - np.exp(-(f / f0) ** 2)); a = np.fft.irfft2(F, (n, n)); return np.clip(a / a.std() / 3, -1, 1)


def ghi(ten, L, q):
    f = os.path.join(O, ten); Image.fromarray(np.concatenate([np.clip(np.round(a * 255), 0, 255) for a in L]).astype(np.uint8)).save(f, quality=q, method=6); print(ten, os.path.getsize(f) // 1024, 'KB', L[0].shape)


def gach():
    n = N * SS; k = n / CANH; r = np.random.default_rng(11); sd, hang = np.full((n, n), 9.0), np.zeros((n, n)); cao, sang = np.zeros((n, n)), np.full((n, n), 0.0)
    wx, wy, w2 = nhieu(n, 2, 7, 1), nhieu(n, 2, 7, 2), nhieu(n, 9, 26, 3); co = nhieu(n, 14, 60, 4, 0.35, 1.5); co2 = nhieu(n, 14, 60, 5, 1.6, 0.4); lum_ = nhieu(n, 3, 10, 6); hat = nhieu(n, 90, 300, 7); ro = nhieu(n, 30, 90, 8)
    H = 0.415 + r.uniform(-0.055, 0.055, 12); H *= CANH / H.sum(); y0 = 0.0; V = []
    for j, h in enumerate(H):
        W = []
        while sum(W) < CANH - 0.3: W.append(r.choice([0.34, 0.42, 0.5, 0.58, 0.68], p=[0.16, 0.26, 0.28, 0.2, 0.1]) + r.uniform(-0.04, 0.04))
        W = np.array(W) * CANH / sum(W); x = r.uniform(0, 1)
        for w in W:
            if r.random() < 0.08 and w > 0.4: q = r.uniform(0.42, 0.58); V += [(x + w / 2, y0 + h * q / 2, w, h * q), (x + w / 2, y0 + h * (q + 1) / 2, w, h * (1 - q))]  # hai viên nhỏ chồng nhau
            elif r.random() < 0.1 and w > 0.55: V += [(x + w * 0.27, y0 + h / 2, w * 0.54, h), (x + w * 0.77, y0 + h / 2, w * 0.46, h)]
            else: V.append((x + w / 2, y0 + h / 2, w, h))
            x += w
        y0 += h
    hangs = r.permutation(len(V)) / (len(V) - 1)
    for (cx, cy, w, h), hg in zip(V, hangs):
        cx += r.uniform(-0.012, 0.012); cy += r.uniform(-0.018, 0.018); m = 0.14; iy, ix = np.arange(int((cy - h / 2 - m) * k), int((cy + h / 2 + m) * k)), np.arange(int((cx - w / 2 - m) * k), int((cx + w / 2 + m) * k)); Y, X = np.meshgrid(iy, ix, indexing='ij'); o = np.ix_(iy % n, ix % n)
        g = r.normal(0, 0.03); px, py = X / k - cx, Y / k - cy; px, py = px * math.cos(g) - py * math.sin(g), px * math.sin(g) + py * math.cos(g); px = px + wx[o] * 0.05 + w2[o] * 0.016; py = py + wy[o] * 0.045 + w2[o].T.mean() * 0 + ro[o] * 0.006
        le = 0.012 if h < 0.28 else 0.019; a, b = w / 2 - le, h / 2 - le; px = px * (1 + r.uniform(-0.12, 0.12) * py / b); py = py * (1 + r.uniform(-0.1, 0.1) * min(1, b / a * 1.2) * px / a); bo = min(a, b) * r.uniform(0.42, 0.72); qx, qy = np.abs(px) - a + bo, np.abs(py) - b + bo; s = np.hypot(np.maximum(qx, 0), np.maximum(qy, 0)) + np.minimum(np.maximum(qx, qy), 0) - bo
        gan = s < sd[o]; t = np.clip(-s / 0.085, 0, 1); vom = np.sqrt(np.clip(1 - (1 - t) ** 2, 0, 1)); ng = r.uniform(-0.09, 0.09, 2); z = vom * 0.034 + (px * ng[0] + py * ng[1]) * vom * 0.6 + lum_[o] * 0.012 * vom + ro[o] * 0.0022 * vom - hg * 0
        # màu tô: mỗi viên một độ sáng, mặt loang bằng nét cọ theo một chiều, mép phía nắng có vệt sáng, mép khuất sậm lại
        gy, gx = np.gradient(s); gl = np.hypot(gx, gy) + 1e-9; nang = (gx * -0.62 + gy * -0.72) / gl; vien = np.exp(-((s + 0.030) / 0.017) ** 2); trong = np.exp(-((s + 0.012) / 0.02) ** 2)
        c = r.choice([0.60, 0.68, 0.76, 0.85], p=[0.2, 0.36, 0.3, 0.14]) + r.uniform(-0.03, 0.03); net = (co if r.random() < 0.7 else co2)[o]
        l = c * (1 + net * 0.17 + lum_[o] * 0.16 + hat[o] * 0.05 + ro[o] * 0.05) + vien * np.clip(nang, 0, 1) * 0.17 - (trong + vien * 0.6) * np.clip(-nang, 0, 1) * 0.16 - py / b * 0.035 - trong * 0.05
        lom = smooth(0.52, 0.74, ro[o] + net * 0.35); l -= lom * 0.10; z -= lom * 0.0022; l = np.clip(l, 0.40, 1.0)
        A = smooth(0.004, -0.007, s); kh = np.clip(0.17 + hat[o] * 0.10 + ro[o] * 0.07 - smooth(0.03, 0.0, s) * 0.05, 0.04, 0.27)
        for a_, v in ((sang, kh * (1 - A) + l * A), (cao, z * A), (hang, np.full(s.shape, hg)), (sd, s)): u = a_[o]; u[gan] = v[gan]; a_[o] = u
    sang[sd > 5] = 0.12
    be = lambda a: a.reshape(N, SS, N, SS).mean((1, 3)); f = lambda a, ax: (np.roll(a, -1, ax) - np.roll(a, 1, ax)) * k / 2
    nx, nz = be(f(cao, 1)), be(f(cao, 0)); tl = np.sqrt(nx ** 2 + nz ** 2 + 1); return [be(sang), 0.5 - nx / tl * 0.5, 0.5 - nz / tl * 0.5, hang[::SS, ::SS] * 0.94 + 0.03]


NHA = {'tiem1': (-19.9, -6.9, 0.04), 'bacaychoi': (-10.8, -7.2, 0), 'buucuc': (-1.5, -6.6, -0.03), 'tiem2': (5.2, -6.8, 0.03), 'tiem3': (11.9, -6.6, -0.04), 'tiem4': (19.6, -7.0, 0.02), 'lo': (-20.5, 5.2, 0.55)}
BE = [(-15.8 + s * 1.15, 4.7 - s * 0.23, 0.2, 0.3, 0.3, 0.6) for s in (-1, 1)] + [(x, z, 0, 0.24, 0.24, 0.7) for x, z in ((-16.1, -2.8), (-5.3, -3.0), (1.8, -3.2), (15.1, -3.2), (-9, 4), (9, 4))] + [(x, z, 0, 2.05, 0.3, 0.7) for x, z in ((0.5, 5.4), (4.6, 5.4), (16, 5.3), (20.1, 5.4))] + [(-16.2, -4.2, 0.3, 0.75, 0.6, 0.6), (8.6, -4.0, -0.4, 0.75, 0.6, 0.6), (4.2, -3.0, 0, 0.9, 0.35, 0.4), (11.2, 4.4, 0, 0.9, 0.35, 0.4)] + [(x, z, 0, 0.4, 0.4, 0.6) for x, z in ((13.5, 7), (-25.5, -5.5), (-11.5, 13.5))]
X0, X1, Z0, Z1, PX = -52.0, 52.0, -62.0, 15.0, 10
VUNG = [(-12.6, 1.5, 1.35, 0.62, 0.2), (-2.3, 2.6, 1.0, 0.5, -0.3), (7.3, 0.4, 1.5, 0.66, 0.12), (17.6, 1.9, 1.1, 0.6, -0.15), (-23.3, -0.4, 1.0, 0.55, 0.3), (12.2, -2.6, 0.62, 0.36, 0.1)]
LOI = [(-6.35, -9.0), (-6.5, -12.2), (-4.9, -14.8), (-7.0, -17.2), (-10.6, -18.4), (-10.2, -20.2), (-12.2, -21.6), (-12.4, -23.0)]  # lối mòn sau quán lên phía lâu đài


def matna():
    W, H = int((X1 - X0) * PX), int((Z1 - Z0) * PX); X, Z = np.meshgrid(X0 + (np.arange(W) + 0.5) / PX, Z0 + (np.arange(H) + 0.5) / PX); n = 1280; b = lambda f0, f1, h: nhieu(n, f0, f1, h)[:H, :W]; a1, a2, a3 = b(6, 22, 21), b(22, 70, 22), b(70, 200, 23)
    san = 2.0 * np.sin(np.pi / 2 * np.clip((-X - 12.4) / 3.2, 0, 1)) ** 2 * np.sin(np.pi / 2 * np.clip((24.6 + X) / 2.6, 0, 1)) ** 2
    tam = 0.25 + 0.5 * np.sin(X * 0.11 + 0.6) * smooth(24, 34, np.abs(X)); mo = smooth(23.5, 30.0, np.abs(X) + a2 * 1.2); rong = (4.9 + np.where(Z > 0, san, 0)) * (1 - mo) + 1.45 * mo; q = np.abs(Z - tam * mo) - rong  # âm là trong đường
    da = smooth(0.35, -1.5, q + a1 * 0.55 + a2 * 0.5) * (1 - smooth(23.0, 27.5, np.abs(X) + a1 * 2.0 + a2 * 1.2)); da *= 1 - 0.75 * smooth(0.62, 0.95, a1 + a2 * 0.45)
    co = smooth(-0.35, 0.95, q + a1 * 0.7 + a2 * 0.5 + a3 * 0.2)
    P = np.array(LOI); d = np.full(X.shape, 99.0)
    for p0, p1 in zip(P, P[1:]): v = p1 - p0; t = np.clip(((X - p0[0]) * v[0] + (Z - p0[1]) * v[1]) / (v @ v), 0, 1); d = np.minimum(d, np.hypot(X - p0[0] - v[0] * t, Z - p0[1] - v[1] * t))
    he = 0.35 + 0.65 * smooth(-22.0, -12.0, Z); co = np.minimum(co, smooth(0.25, 1.05, d / he + a2 * 0.35 + a1 * 0.25)); da = np.maximum(da, smooth(0.75, 0.2, d + a2 * 0.3) * smooth(-13.0, -9.5, Z) * 0.7)
    for x, z in ((-33, -23.2), (-24.6, -17.6), (9.8, -18.2), (22.8, -23.4), (36.8, -18.6), (13.4, -27.5)): co = np.minimum(co, 0.12 + smooth(0.5, 2.0, np.hypot((X - x) / 1.5, Z - z) * 1.5 + a1 * 0.9 + a2 * 0.5))  # khoảnh đất đá lộ trên đồi
    nuoc = np.zeros(X.shape)
    for x, z, rx, rz, g in VUNG: u, v = (X - x) * math.cos(g) + (Z - z) * math.sin(g), (Z - z) * math.cos(g) - (X - x) * math.sin(g); nuoc = np.maximum(nuoc, 1 - np.hypot(u / rx, v / rz) * 0.5 + a2 * 0.16 + a1 * 0.10)
    toi = np.ones(X.shape); T = np.load(os.path.join(D, 'nuong-hog1', 'luoi.npz')); goc = {k: i for i, k in enumerate(('bacaychoi', 'buucuc', 'tiem1', 'tiem2', 'tiem3', 'tiem4', 'lo'))}; L = list(BE)
    for k, (x, z, g) in NHA.items(): p = T[k + '_p']; p = p[p[:, 1] < 0.55]; (x0, z0), (x1, z1) = np.percentile(p[:, [0, 2]], 3, 0), np.percentile(p[:, [0, 2]], 97, 0); z0 = -abs(z1) if k != 'lo' else z0; mx, mz = (x0 + x1) / 2, (z0 + z1) / 2; L.append((x + mx * math.cos(g) + mz * math.sin(g), z - mx * math.sin(g) + mz * math.cos(g), g, (x1 - x0) / 2 - 0.05, (z1 - z0) / 2 - 0.05, 1.0)); print(k, 'chân', np.round(L[-1], 2))
    for x, z, g, hx, hz, m in L: u, v = (X - x) * math.cos(g) - (Z - z) * math.sin(g), (X - x) * math.sin(g) + (Z - z) * math.cos(g); s = np.hypot(np.maximum(np.abs(u) - hx, 0), np.maximum(np.abs(v) - hz, 0)); toi *= 1 - 0.46 * m * np.exp(-s / (0.42 if m == 1 else 0.2)); co = np.minimum(co, 1 - 0.45 * m * smooth(0.6, 0.0, s)) if m == 1 else co
    toi *= 1 + a1 * 0.07 * smooth(14.5, 11.0, Z); return [da, co, nuoc, np.clip(toi * 0.85, 0, 1)]


if __name__ == '__main__': ghi('gach.webp', gach(), 74); ghi('matna.webp', matna(), 84)
