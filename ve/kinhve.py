#!/usr/bin/env python3
"""Vẽ cửa kính bằng mã, dùng khi không có lượt vẽ tranh. Mỗi mẫu là các mảnh màu viền chì, Chrome thổi vân kính.
Chạy: python3 kinhve.py [tên ...]  → out/kv/<tên>.png (kinh.py tự lấy khi chưa có bức vẽ tay)."""
import math, os, random, subprocess, sys
S = os.path.dirname(os.path.abspath(__file__)); RA = os.path.join(S, 'out', 'kv'); CHI = 8.5

def cong(P, kin=True):
    """Đường cong mềm qua các điểm; điểm có phần tử thứ ba là góc nhọn."""
    n = len(P); g = lambda i: P[i % n] if kin else P[max(0, min(n - 1, i))]; d = f'M{P[0][0]:.1f} {P[0][1]:.1f}'
    for i in range(n if kin else n - 1):
        a, b, c, e = g(i - 1), g(i), g(i + 1), g(i + 2); k = 1 / 6
        x1, y1 = (b[0], b[1]) if len(b) > 2 else (b[0] + (c[0] - a[0]) * k, b[1] + (c[1] - a[1]) * k); x2, y2 = (c[0], c[1]) if len(c) > 2 else (c[0] - (e[0] - b[0]) * k, c[1] - (e[1] - b[1]) * k)
        d += f'C{x1:.1f} {y1:.1f} {x2:.1f} {y2:.1f} {c[0]:.1f} {c[1]:.1f}'
    return d + ('Z' if kin else '')
da = lambda *P: 'M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in P) + 'Z'
hcn = lambda x, y, w, h: da((x, y), (x + w, y), (x + w, y + h), (x, y + h))
tron = lambda x, y, r, r2=None: f'M{x - r:.1f} {y:.1f}a{r:.1f} {(r2 or r):.1f} 0 1 0 {2 * r:.1f} 0a{r:.1f} {(r2 or r):.1f} 0 1 0 {-2 * r:.1f} 0Z'
cuc = lambda x, y, r, g: (x + r * math.cos(math.radians(g)), y + r * math.sin(math.radians(g)))
def mui(x, y, a, b, r0, r1):
    """Một ô của vòng tròn: từ góc a tới b (độ), bán kính r0 tới r1."""
    n = max(2, int((b - a) / 6)); G = [a + (b - a) * i / n for i in range(n + 1)]
    return da(*[cuc(x, y, r1, g) for g in G], *([cuc(x, y, r0, g) for g in reversed(G)] if r0 > 0 else [(x, y)]))
def sao(x, y, r, n=5, k=0.46, q=-90): return da(*[cuc(x, y, r if i % 2 == 0 else r * k, q + 180 / n * i) for i in range(2 * n)])
def la(x, y, dai, rong, goc, cong_=0.0):
    """Lá: gốc (x, y), hướng goc. Trả về (viền, nửa trên) để chia hai sắc."""
    c, s = math.cos(math.radians(goc)), math.sin(math.radians(goc)); t = lambda u, v: (x + u * c - v * s, y + u * s + v * c); L = [(0, 0), (dai * .3, -rong * .5), (dai * .65, -rong * .42 + cong_ * .6), (dai, cong_), (dai * .65, rong * .42 + cong_ * .6), (dai * .3, rong * .5)]
    P = [t(*p) for p in L]; vien = cong([(*P[0], 1), P[1], P[2], (*P[3], 1), P[4], P[5]]); giua = [t(dai * u, cong_ * u * u) for u in (0, .33, .66, 1)]
    return vien, cong([(*P[0], 1), P[1], P[2], (*P[3], 1), (*giua[2], 1), (*giua[1], 1)])

class Kinh:
    def __init__(self, k, seed=1): self.k, self.r, self.o, self.g, self.n = k, random.Random(seed), [], {}, 0
    def to(self, m):
        """Mỗi mảnh một dải sáng riêng: tâm sáng lệch, rìa sẫm hơn chút, như kính thổi tay."""
        self.n += 1; i = f'g{self.n}'; v = [int(m[j:j + 2], 16) for j in (1, 3, 5)]; s = self.r.uniform(.95, 1.05); t = lambda k, w=0: '#%02x%02x%02x' % tuple(max(0, min(255, round(q * k * s + w))) for q in v)
        self.g[i] = f'<radialGradient id="{i}" cx="{self.r.uniform(.3, .7):.2f}" cy="{self.r.uniform(.25, .65):.2f}" r=".85"><stop offset="0" stop-color="{t(1.06, 26)}"/><stop offset=".55" stop-color="{t(1)}"/><stop offset="1" stop-color="{t(.84)}"/></radialGradient>'; return f'url(#{i})'
    def m(self, mau, d, chi=CHI): self.o.append(f'<path d="{d}" fill="{self.to(mau)}" class="c" stroke-width="{chi}"/>')
    def v(self, vien, nen, O, chi=CHI):
        """Một vật: viền ngoài và các mảnh bên trong, mảnh nào lòi ra ngoài viền thì bị cắt."""
        self.n += 1; i = f'k{self.n}'; self.g[i] = f'<clipPath id="{i}"><path d="{vien}"/></clipPath>'; self.o.append(f'<g clip-path="url(#{i})"><path d="{vien}" fill="{self.to(nen)}"/>'); [self.m(a, d, chi) for a, d in O]; self.o.append(f'</g><path d="{vien}" class="c" fill="none" stroke-width="{chi}"/>')
    def doi(self, f):
        """Vẽ f rồi vẽ ảnh gương qua trục giữa."""
        f(); self.o.append('<g transform="translate(600 0) scale(-1 1)">'); f(); self.o.append('</g>')
    def day(self, d, w=CHI): self.o.append(f'<path d="{d}" class="c" fill="none" stroke-width="{w}"/>')
    def tia(self, x, y, goc, vong, mau, lech=0):
        """Nền tỏa tia: goc là danh sách góc chia, vong là các bán kính, mau[i] là các sắc của vòng i."""
        for i in range(len(vong) - 1):
            G = [q + (lech if i % 2 else 0) for q in goc]
            for j in range(len(G)): a, b = G[j], G[(j + 1) % len(G)]; b += 360 if b <= a else 0; self.m(mau[i][j % len(mau[i])], mui(x, y, a, b, vong[i], vong[i + 1]))
    def than(self, P, W, mau, n, chi=CHI):
        """Thân dài uốn lượn (rắn, vòi, đuôi) chia n khúc. P: các điểm giữa thân, W: bề rộng dọc thân, mau: các sắc xen nhau."""
        T = []; g = lambda i: P[max(0, min(len(P) - 1, i))]
        for i in range(len(P) - 1):
            a, b, c, d = g(i - 1), g(i), g(i + 1), g(i + 2)
            for s in range(24): u = s / 24; T.append(tuple(.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u * u + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u ** 3) for q in (0, 1)))
        T.append(P[-1][:2]); L = [0]; [L.append(L[-1] + math.dist(x, y)) for x, y in zip(T, T[1:])]; w = lambda u: W[min(len(W) - 2, int(u * (len(W) - 1)))] + (W[min(len(W) - 1, int(u * (len(W) - 1)) + 1)] - W[min(len(W) - 2, int(u * (len(W) - 1)))]) * (u * (len(W) - 1) - min(len(W) - 2, int(u * (len(W) - 1)))); R = []
        for i, (x, y) in enumerate(T): a, b = T[max(0, i - 1)], T[min(len(T) - 1, i + 1)]; l = math.dist(a, b) or 1; nx, ny = -(b[1] - a[1]) / l, (b[0] - a[0]) / l; h = w(L[i] / L[-1]) / 2; R.append(((x + nx * h, y + ny * h), (x - nx * h, y - ny * h)))
        cat = [min(range(len(L)), key=lambda i: abs(L[i] - L[-1] * j / n)) for j in range(n + 1)]
        for j in range(n): q = R[cat[j]:cat[j + 1] + 1]; self.m(mau[j % len(mau)], da(*[x for x, _ in q], *[y for _, y in reversed(q)]), chi)
    def cham(self, x, y, r): self.o.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#0b0908"/>')
    def mat(self, x, y, r, mau='#ffd45e'): self.m(mau, tron(x, y, r), 6); self.cham(x, y, r * .45)
    def dai_(self, D, mau, dung):
        """Các dải ngang uốn lượn. D: danh sách đường (điểm trái qua phải), dung: chỗ cắt dọc của từng dải."""
        for i, P in enumerate(D):
            duoi = D[i + 1] if i + 1 < len(D) else [(-20, 830), (620, 830)]; X = [-20, *dung[i], 620]
            y = lambda Q, x: next((a[1] + (b[1] - a[1]) * (1 - math.cos(math.pi * (x - a[0]) / (b[0] - a[0]))) / 2 for a, b in zip(Q, Q[1:]) if a[0] <= x <= b[0]), Q[-1][1])
            for j in range(len(X) - 1): xs = [X[j] + (X[j + 1] - X[j]) * t / 8 for t in range(9)]; lech = (dung[i][j] % 7 - 3) * 6 if j < len(dung[i]) else 0; self.m(mau[i][j % len(mau[i])], da(*[(x, y(P, x)) for x in xs], *[(x, y(duoi, x) + 3) for x in reversed(xs)]))
    def xong(self):
        s = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" width="600" height="800"><style>.c{{stroke:#0b0908;stroke-linejoin:round;stroke-linecap:round}}</style><defs>{''.join(self.g.values())}
<filter id="van" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".006 .021" numOctaves="4" seed="{len(self.k) * 7 + 3}"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 1" result="xam"/><feTurbulence type="fractalNoise" baseFrequency=".006 .021" numOctaves="4" seed="{len(self.k) * 7 + 3}"/><feColorMatrix values="1.9 0 0 0 -.45  1.9 0 0 0 -.45  1.9 0 0 0 -.45  0 0 0 0 1"/></filter>
<filter id="hat" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="2" seed="9"/><feColorMatrix values="0 1.3 0 0 -.15  0 1.3 0 0 -.15  0 1.3 0 0 -.15  0 0 0 0 1"/></filter></defs>
<rect width="600" height="800" fill="#0b0908"/>{''.join(self.o)}<g style="mix-blend-mode:soft-light"><rect width="600" height="800" filter="url(#van)" opacity=".8"/></g><g style="mix-blend-mode:soft-light"><rect width="600" height="800" filter="url(#hat)" opacity=".22"/></g></svg>'''
        os.makedirs(RA, exist_ok=True); open(os.path.join(RA, self.k + '.svg'), 'w').write(s)

GOC = lambda n, q=0: [q + 360 / n * i for i in range(n)]
from kinhmau import MAU
if __name__ == '__main__':
    ds = sys.argv[1:] or list(MAU)
    for i, k in enumerate(ds): z = Kinh(k, 11 + i); MAU[k](z); z.xong()
    subprocess.run(['node', os.path.join(S, 'chupkinh.mjs'), *ds], check=True)
