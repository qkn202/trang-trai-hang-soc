"""Đồ mùa đông (đợt 9): cắt nền ve/out/w-*, căn khớp với hình mùa hè cùng dáng, ghi assets/dong/*.webp và src/hinhdong.js.
Hình mùa đông vẽ đè trên hình mùa hè nên mặt gần như trùng khít. Dò lại đúng chỗ khuôn mặt (dời, to nhỏ) rồi suy ra khớp cổ, mắt, chỗ chạm đất từ số liệu mùa hè, không phải ghi tay.
Chạy lại được bất cứ lúc nào, hình chưa vẽ thì bỏ qua: python3 ve/tach9.py [tờ-xem.jpg]"""
import ast, json, os, re, sys
import numpy as np, cv2
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tach import matte, box
import importlib.util as iu
G = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); sp = iu.spec_from_file_location('l9', G + '/ve/loi-ve9.py'); L9 = iu.module_from_spec(sp); sp.loader.exec_module(L9)
def bang(f, ten):
    t = open(G + '/src/' + f).read(); t = t[t.index(f'const {ten} = ') + len(f'const {ten} = '):]; return ast.literal_eval(t[:t.index('};') + 1])
HE = {**bang('hinh.js', 'HINH'), **bang('hinhsau.js', 'HINH_SAU')}; KH = bang('khop.js', 'KHOP'); BU = bang('khop.js', 'BUOC')
def ve(d): return Image.open(f'{G}/ve/out/{d}/generated.png').convert('RGB')
def le(n, d):
    """Khung cắt của hình mùa hè trong bản vẽ gốc: nhóm cắt bằng tach.py có chừa mép 3%, nhóm tach6.py thì không."""
    im = matte(ve(d), 'b'); x0, y0, x1, y1 = box(im)
    if n.split('-')[0] in ('molly', 'ron', 'arthur'):
        q = int((y1 - y0) * .03); return (x0 - q, y0 - q, x1 + q, y1 + q) if min(x0, y0) >= q else (max(0, x0 - q), max(0, y0 - q), min(im.width, x1 + q), min(im.height, y1 + q))
    return x0, y0, x1, y1
def do_khuon(a, b, cx, cy, r):
    """Tìm khuôn mặt của a (tâm cx, cy, nửa cạnh r) trong b: trả về [tỉ lệ, tâm x, tâm y, độ giống]."""
    A, B = (cv2.cvtColor(np.asarray(i), cv2.COLOR_RGB2GRAY).astype(np.float32) for i in (a, b)); x, y, r = int(cx), int(cy), int(r); m = A[max(0, y - r):y + r, max(0, x - r):x + r]; lech = (cx - max(0, x - r), cy - max(0, y - r)); hay = None
    for k in np.arange(.88, 1.125, .01):
        t = cv2.resize(m, None, fx=k, fy=k, interpolation=cv2.INTER_AREA if k < 1 else cv2.INTER_LINEAR); X0, Y0 = max(0, x - r - 110), max(0, y - r - 110); v = B[Y0:y + r + 110, X0:x + r + 110]
        if v.shape[0] <= t.shape[0] or v.shape[1] <= t.shape[1]: continue
        _, d, _, p = cv2.minMaxLoc(cv2.matchTemplate(v, t, cv2.TM_CCOEFF_NORMED))
        if hay is None or d > hay[3]: hay = (float(k), X0 + p[0] + lech[0] * k, Y0 + p[1] + lech[1] * k, float(d))
    return hay
def lam(nd):
    n, d = nd; p = f'{G}/ve/out/w-{n}/generated.png'
    if not os.path.exists(p): return
    a, b = ve(d), ve('w-' + n); x0, y0, x1, y1 = le(n, d); w, h = x1 - x0, y1 - y0; k = KH.get(n) or KH[{'viec-hagrid': 'n-hagrid'}.get(n, n)]; px = lambda u, v: (x0 + u * w, y0 + (1 - v) * h)
    with Image.open(f'{G}/assets/{n}.webp') as i: asH, lx = i.height, abs(i.width / i.height - w / h)
    if len(k) > 5: e1, e2 = px(*k[5:7]), px(*k[7:9]); cx, cy, r = (e1[0] + e2[0]) / 2, (e1[1] + e2[1]) / 2 + abs(e2[0] - e1[0]) * .22, abs(e2[0] - e1[0]) * .95
    else: cx, cy = px(k[2], k[1] + .1); r = h * .075
    s, X, Y, giong = do_khuon(a, b, cx, cy, r); sang = lambda q: (X + (q[0] - cx) * s, Y + (q[1] - cy) * s)
    im = matte(b, 'b'); A = np.asarray(im.getchannel('A')); _, nh, st, _ = cv2.connectedComponentsWithStats((A > 40).astype(np.uint8)); to = st[1:, 4].max(); giu = np.isin(nh, [i for i in range(1, len(st)) if st[i, 4] > max(12, to * .0004)]); im.putalpha(Image.fromarray(np.where(giu | (A <= 40), A, 0).astype(np.uint8)))
    X0, Y0, X1, Y1 = box(im); W, H = X1 - X0, Y1 - Y0; im = im.crop((X0, Y0, X1, Y1)); uv = lambda q: ((q[0] - X0) / W, 1 - (q[1] - Y0) / H)
    cao, fx, fy = HE[n]; ra = [round(cao * H / (s * h), 3), round(float(uv(sang(px(fx, fy)))[0]), 3), round((fy * h if fy * h < h * .02 else .004 * h) * s / H, 3)]
    c, g = uv(sang(px(k[0], k[1]))), uv(sang(px(k[2], k[1]))); q = [c[0], c[1], g[0], k[3] * w * s / W, k[4]]
    if len(k) > 5: q += [*uv(sang(px(*k[5:7]))), *uv(sang(px(*k[7:9]))), k[9] * w * s / W, k[10] * h * s / H, *k[11:14]]
    Ha = round(asH * H / (s * h)); im.resize((max(1, round(W * Ha / H)), Ha), Image.LANCZOS).save(f'{G}/assets/dong/{n}.webp', quality=84, method=6, alpha_quality=88)
    return n, ra, [round(float(v), 4) for v in q], [round(s, 3), round(X - cx, 1), round(Y - cy, 1), round(giong, 3), round(lx, 3)], os.path.getsize(f'{G}/assets/dong/{n}.webp')
def chan(n):
    """Chỗ hai chân tách nhau và nửa sải bước, đo như ve/khop.py nhưng dò từ gót lên vì vạt áo che đùi."""
    a = np.array(Image.open(f'{G}/assets/dong/{n}.webp').convert('RGBA'))[..., 3] > 110; h, w = a.shape; tren = None; hut = 0
    for y in range(round(.05 * h), round(.46 * h)):
        xs = np.where(a[h - 1 - y])[0]; khe = None
        if len(xs):
            q = np.where(np.diff(xs) > max(2, .012 * w))[0]; q = [(xs[i], xs[i + 1]) for i in q if abs((xs[i] + xs[i + 1]) / 2 / w - (tren[0] if tren else .5)) < .16]
            if q: khe = max(q, key=lambda z: z[1] - z[0])
        if khe: tren = ((khe[0] + khe[1]) / 2 / w, y / h); hut = 0
        elif tren:
            hut += 1
            if hut > .02 * h: break
    if not tren: return None
    xs = np.where(a[round(.9 * h):round(.975 * h)])[1] / w; T, P = xs[xs < tren[0]], xs[xs > tren[0]]; return [round(float(q), 4) for q in (tren[0], tren[1] + .012, (P.mean() - T.mean()) / 2)] if len(T) and len(P) else None
if __name__ == '__main__':
    os.makedirs(G + '/assets/dong', exist_ok=True); ds = [(n, d) for k in L9.D.values() for n, d in k.items()]
    with ThreadPoolExecutor(6) as e: R = [r for r in e.map(lam, ds) if r]
    B = {n: chan(n) or BU[n] for n, *_ in R if n in BU}
    js = lambda d: '{\n' + ''.join(f"  '{n}': [{', '.join(f'{q:g}' for q in v)}],\n" for n, v in d.items()) + '}'
    open(G + '/src/hinhdong.js', 'w').write('// Tự sinh bởi ve/tach9.py: hình mặc đồ mùa đông trong assets/dong/. Số liệu cùng kiểu với hinh.js và khop.js.\nexport const HINH_DONG = ' + js({r[0]: r[1] for r in R}) + ';\nexport const KHOP_DONG = ' + js({r[0]: r[2] for r in R}) + ';\nexport const BUOC_DONG = ' + js(B) + ';\n')
    for r in R: print(r[0].ljust(14), 'tỉ lệ %.2f dời %+.1f %+.1f giống %.2f lệch khung %.3f' % tuple(r[3]), r[1], '' if r[3][3] > .8 and abs(r[3][0] - 1) < .05 and r[3][4] < .01 else '  <- XEM LẠI')
    print(len(R), 'trên', len(ds), 'hình,', sum(r[4] for r in R) // 1024, 'KB')
    if len(sys.argv) > 1:  # tờ xem: hè, đông cạnh nhau đúng cỡ trong cảnh, vẽ khớp cổ và hai mắt lên hình đông
        C, HH, N = 200, 390, 8; to = Image.new('RGB', (2 * N * C, -(-len(R) // N) * HH), (112, 160, 74))
        for i, (n, v, k, *_) in enumerate(R):
            for j, (f, cao) in enumerate(((f'assets/{n}.webp', HE[n][0]), (f'assets/dong/{n}.webp', v[0]))):
                q = Image.open(f'{G}/{f}').convert('RGBA'); hh = round(cao * 122); q = q.resize((round(q.width * hh / q.height), hh), Image.LANCZOS)
                if j:
                    m = np.array(q); [cv2.circle(m, (int(k[e] * q.width), int((1 - k[e + 1]) * q.height)), 2, (255, 0, 255, 255), -1) for e in ((0, 5, 7) if len(k) > 5 else (0,))]; q = Image.fromarray(m)
                fx = (v if j else HE[n])[1]; to.paste(q, (round((i % N * 2 + j + .5) * C - fx * q.width), (i // N + 1) * HH - 8 - hh), q)
        to.save(sys.argv[1], quality=88)
