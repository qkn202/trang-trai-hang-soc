# Nén kết quả nướng thành tệp cho game: lấp chỗ trống trong ảnh rồi lưu WebP, xếp lưới lại cho dễ nén.
import base64, json, os, sys, zlib
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image, ImageDraw
from gon import gon
D = os.path.dirname(os.path.abspath(__file__)); TEN = sys.argv[1] if len(sys.argv) > 1 else 'nha'; R, O = os.path.join(D, 'nuong' if TEN == 'nha' else 'nuong-' + TEN), os.path.join(D, '..', 'assets', TEN)
BP, BU = 14, 12  # số bit vị trí và uv
SAI = float(os.environ.get('SAI', 0.007))  # Style A: bám sát đường cong mịn hơn trên cúp, đài phun, kính thiên văn, xe bay
DU = 122  # chừng này điểm ảnh cho một đơn vị cảnh là đủ nét khi phóng to; bộ ít món thì ảnh nhỏ lại cho nhẹ bộ nhớ máy cầm tay

zz = lambda a: ((a << 1) ^ (a >> 31)).astype(np.int64) & 0xffff
hai = lambda a: (lambda b: (b & 255).astype(np.uint8).tobytes() + (b >> 8).astype(np.uint8).tobytes())(np.asarray(a).astype(np.int64) & 0xffff)
hieu = lambda a: zz(np.diff(a.astype(np.int32), prepend=0))


def dem(ix):
    """Chỉ số ghi theo khoảng cách tới số lớn nhất đã gặp: đỉnh mới luôn là 0."""
    ra, m = np.empty(len(ix), int), 0
    for i, v in enumerate(ix):
        ra[i] = m - v
        if v == m: m += 1
    return ra


def thu_tu(K, ix):
    _, f = np.unique(ix, return_index=True); od = ix[np.sort(f)]; mp = np.empty(len(K), int); mp[od] = np.arange(len(od)); return K[od], mp[ix]


# món không xoay được trong game: chỉ giữ cạnh có thể thành viền trong góc quay của máy
XOAY_DUOC = {'xe', 'rao', 'song', 'den', 'ghe', 'da', 'bi', 'tong', 'bon', 'goc', 'cay', 'coixayc', 'guongb', 'cuu', 'cuu0', 'quek', 'raotrang', 'dagach', 'thungthu', 'chongchongc', 'tuonglun', 'giachoi', 'banan', 'xichdu', 'leutrai', 'cotco', 'vong', 'daiphun', 'kinhthienvan', 'phuonghoang', 'cupvang', 'luatrai', 'choitra', 'thapcu', 'nhacay', 'nhahagrid', 'tiemweasley', 'minphale'}
CO_DINH = {'nha', 'vuon', 'lon1', 'lon2', 'khudat', 'trangtri', 'mairom', 'maivay', 'maico', 'xom1', 'xom2'}
DOI_MAU = {'nha': {'than', 'mai', 'tang', 'mo', 'kho'}, **{t: {'than', 'mai'} for t in ('mairom', 'maivay', 'maico')}, 'xom1': {'choitra', 'thapcu', 'nhacay'}, 'xom2': {'nhahagrid', 'tiemweasley'}}.get(TEN, set())  # khối ghi thêm vùng đổi màu của từng đỉnh: 1 mái, 2 tường, 3 khung gỗ, 4 cửa


def vien(n, P, W):
    """Đánh dấu cạnh được phép vẽ mực: gập lồi rõ hoặc là mép, thuộc mảng đủ lớn, và có lúc nằm đúng đường viền khi nhìn từ máy quay."""
    X = P.astype(float); N = np.cross(X[W[:, 1]] - X[W[:, 0]], X[W[:, 2]] - X[W[:, 0]]); N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-12); nt = len(W)
    cha = np.arange(len(P))  # mảng liền nhau: lan nhãn nhỏ nhất cho tới khi đứng yên
    while True:
        m = cha[W].min(1); moi = cha.copy(); [np.minimum.at(moi, W[:, j], m) for j in range(3)]; moi = moi[moi]
        if (moi == cha).all(): break
        cha = moi
    lo, hi = np.full((len(P), 3), 1e9), np.full((len(P), 3), -1e9); np.minimum.at(lo, cha, X); np.maximum.at(hi, cha, X); lon = np.linalg.norm(hi - lo, axis=1)[cha[W[:, 0]]] > 0.13
    a, b = W[:, [0, 1, 2]].ravel(), W[:, [1, 2, 0]].ravel(); f = np.repeat(np.arange(nt), 3); k = np.minimum(a, b).astype(np.int64) << 32 | np.maximum(a, b); od = np.argsort(k, kind='stable'); u, dau, dem_ = np.unique(k[od], return_index=True, return_counts=True); ra = np.zeros(nt * 3, bool)
    yaws = 0.23 + np.array([-0.66, -0.42, -0.2, 0, 0.2, 0.42, 0.66]) if TEN in CO_DINH and n not in XOAY_DUOC else np.arange(20) / 20 * 2 * np.pi; D_ = np.array([(np.sin(y) * np.cos(p), np.sin(p), np.cos(y) * np.cos(p)) for y in yaws for p in (0.57, 0.77, 0.97)])
    m1 = od[dau[dem_ == 1]]; ok = lon[f[m1]] & ((N[f[m1]] @ D_.T) > 0).any(1); ra[m1[ok]] = True
    i = dau[dem_ == 2]; p, q = od[i], od[i + 1]; n1, n2 = N[f[p]], N[f[q]]; ngoai = X[W[f[q]]].mean(1) - X[a[p]]; loi = (n1 * ngoai).sum(1) < 0; s1, s2 = n1 @ D_.T, n2 @ D_.T
    ok = lon[f[p]] & loi & ((n1 * n2).sum(1) < 0.985) & (s1 * s2 <= 0).any(1); ra[p[ok]] = ra[q[ok]] = True; return ra


def luoi(T):
    dau, than = {}, b''
    for n in [k[:-2] for k in T.files if k.endswith('_p')]:
        P, N, U, I = (T[n + h] for h in ('_p', '_n', '_u', '_i')); lo = P.min(0); s = float((P.max(0) - lo).max())
        q = np.round((P - lo) / s * (2 ** BP - 1)).astype(int); uv = np.round(np.clip(U, 0, 1) * 2 ** BU).astype(int)
        nn = N / np.linalg.norm(N, axis=1, keepdims=True); l = np.abs(nn).sum(1, keepdims=True); e = nn[:, :2] / l; g = np.where(e >= 0, 1, -1); e = np.where(nn[:, 2:] < 0, (1 - np.abs(e[:, ::-1])) * g, e); oc = np.round(e * 127).astype(int)
        mv = T[n + '_v'].astype(int) if n in DOI_MAU else np.zeros(len(P), int)
        K, inv = np.unique(np.column_stack([q, oc, uv, mv]), axis=0, return_inverse=True); f = np.zeros(len(K), int); f[inv.ravel()] = np.arange(len(P)); W = inv.ravel()[I].ravel().reshape(-1, 3)
        # từng vùng gọn riêng để màu không lẫn sang nhau; mái xếp cuối để game cất được khi thay kiểu mái
        gv = K[W[:, 0], 7]; t = np.concatenate([gon(P[f], nn[f], U[f], W[gv == v].ravel(), SAI, 0.006, 9.0, kieu=4 | 8 | 32).astype(np.int64).reshape(-1, 3) for v in (0, 2, 3, 4, 1) if (gv == v).any()]); p = K[:, :3][t]
        t = t[~((p[:, 0] == p[:, 1]).all(1) | (p[:, 1] == p[:, 2]).all(1) | (p[:, 0] == p[:, 2]).all(1))]; K, ix = thu_tu(K, t.ravel())
        PU, pi = np.unique(K[:, :3], axis=0, return_inverse=True); PU, pi = thu_tu(PU, pi.ravel()); assert len(K) < 65536, (n, len(K)); V = vien(n, PU * (s / (2 ** BP - 1)), pi[ix].reshape(-1, 3))
        kh = b''.join([*(hai(hieu(PU[:, j])) for j in range(3)), hai(dem(pi)), *((np.diff(K[:, 3 + j], prepend=0) & 255).astype(np.uint8).tobytes() for j in range(2)), *(hai(hieu(K[:, 5 + j])) for j in range(2)), hai(dem(ix)), np.packbits(V).tobytes(), *([(np.diff(K[:, 7], prepend=0) & 255).astype(np.uint8).tobytes()] if n in DOI_MAU else [])])
        dau[n] = {'lo': [round(float(x), 5) for x in lo], 's': s / (2 ** BP - 1), 'v': len(PU), 'd': len(K), 'c': len(ix), 'o': len(than), **({'m': int((K[ix, 7] == 1).sum())} if n in DOI_MAU else {})}; than += kh; print(n, 'tam giác', len(ix) // 3, 'đỉnh', len(K), 'cạnh viền', int(V.sum()))
    return {'uv': 2 ** BU, 'nhom': dau, **({'sang': sang(T)} if DOI_MAU else {}), 'b64': base64.b64encode(zlib.compress(than, 9)).decode()}


def sang(T):
    """Độ sáng trung bình của từng vùng trên ảnh màu, để lúc đổi màu vẫn giữ chỗ đậm chỗ nhạt. Xưởng và từng căn nhà mua ở cửa hàng tính riêng."""
    a = (np.asarray(Image.open(os.path.join(R, 'mau.png')).convert('RGB')) / 255.0) ** 2.2 @ [0.3, 0.55, 0.15]; h, ra = a.shape[0], {}
    for ten, L in [(n, [n]) for n in sorted(DOI_MAU)] if TEN.startswith('xom') else (('nha', [n for n in DOI_MAU if n != 'kho']), ('kho', [n for n in DOI_MAU if n == 'kho'])):
        s, w = np.zeros(5), np.zeros(5)
        for n in L:
            I = T[n + '_i'].reshape(-1, 3); P, U, v = T[n + '_p'][I], T[n + '_u'][I], T[n + '_v'][I[:, 0]]; dt = np.linalg.norm(np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0]), axis=1); c = U.mean(1); x = a[np.clip(((1 - c[:, 1]) * h).astype(int), 0, h - 1), np.clip((c[:, 0] * h).astype(int), 0, h - 1)]
            np.add.at(s, v, x * dt); np.add.at(w, v, dt)
        if L: ra[ten] = [round(float(x), 4) for x in s / np.maximum(w, 1e-9)][1:]
    return ra


def phu(T):
    im = Image.new('L', (2048, 2048)); d = ImageDraw.Draw(im); dt = []
    for n in [k[:-2] for k in T.files if k.endswith('_p')]:
        q, P = T[n + '_u'][T[n + '_i'].reshape(-1, 3)] * 2048, T[n + '_p'][T[n + '_i'].reshape(-1, 3)]; a3 = np.linalg.norm(np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0]), axis=1).sum()
        dt.append(round(float(np.sqrt(np.abs(np.cross(q[:, 1] - q[:, 0], q[:, 2] - q[:, 0])).sum() / a3)))); q[..., 1] = 2048 - q[..., 1]
        for t in q: d.polygon([tuple(x) for x in t], fill=255, outline=255)
    print('điểm ảnh mỗi đơn vị', dt, 'phủ', round(np.asarray(im).mean() / 255, 3)); return np.asarray(im) > 0, min(dt)


def lap(a, m):
    """Kéo màu của mảnh ra khoảng trống, càng xa càng mờ, để ảnh nén nhẹ hơn."""
    f = lambda x: x[::2, ::2] + x[1::2, ::2] + x[::2, 1::2] + x[1::2, 1::2]; L = [(a.astype(np.float32) * m[..., None], m.astype(np.float32))]
    while L[-1][0].shape[0] > 1: c, w = f(L[-1][0]), f(L[-1][1]); L.append((c * np.where(w > 0, 1 / np.maximum(w, 1e-6), 0)[..., None], (w > 0).astype(np.float32)))
    c = L[-1][0]
    for b, w in L[-2::-1]: u = np.stack([np.asarray(Image.fromarray(c[..., i]).resize((w.shape[1], w.shape[0]), Image.BILINEAR)) for i in range(3)], -1); c = np.where(w[..., None] > 0, b, u)
    return Image.fromarray(np.clip(np.round(c), 0, 255).astype(np.uint8))


def anh(x):
    ten, canh, q = x; im = lap(np.asarray(Image.open(os.path.join(R, ten + '.png')).convert('RGB')), M); im = im if im.width == canh else im.resize((canh, canh), Image.LANCZOS)
    p = os.path.join(O, ten + '.webp'); im.save(p, quality=q, method=6, use_sharp_yuv=ten == 'mau'); print(ten, os.path.getsize(p) // 1024, 'KB')


os.makedirs(O, exist_ok=True); T = np.load(os.path.join(R, 'luoi.npz')); M, day = phu(T); CANH = next(c for c in (1024, 1536, 2048) if day * c / 2048 >= DU or c == 2048); ANH = (('mau', CANH, 74), ('noi', CANH // 2, 66), ('mat', CANH // 2, 62), ('pbr', CANH // 2, 62)); print('ảnh', CANH)
if not os.environ.get('CHILUOI'):  # CHILUOI=1: chỉ ghi lại lưới, giữ bốn ảnh đang có
    with ThreadPoolExecutor(4) as e: list(e.map(anh, ANH))
# ghi thành mô-đun JS: khung cách ly trên Safari chặn fetch tới tệp cùng trang, còn import thì không
p = os.path.join(O, 'luoi.js'); open(p, 'w').write('export default ' + json.dumps(luoi(T)) + ';\n'); print('luoi.js', os.path.getsize(p) // 1024, 'KB')
