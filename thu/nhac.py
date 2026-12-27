# python3 thu/nhac.py : đo khách quan các bản nhạc và nền trong assets/nhac: độ to (LUFS), đỉnh, chỗ nối vòng lặp, cân bằng trầm giữa cao.
# Đo được độ to, vỡ tiếng, tiếng "bụp" khi lặp. Hay hay không thì phải có người nghe.
import base64, concurrent.futures as cf, glob, os, re, subprocess, sys, tempfile
import numpy as np
D = os.path.join(os.path.dirname(__file__), '..', 'assets', 'nhac'); T = tempfile.mkdtemp()
def mot(f):
    t = open(f).read(); n = os.path.basename(f)[:-3]; m = re.search(r'mp3: "([A-Za-z0-9+/=]+)"', t); dai = re.search(r'dai: ([\d.]+)', t)
    if not m: return None
    p = f'{T}/{n}.mp3'; open(p, 'wb').write(base64.b64decode(m.group(1))); e = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', p, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    so = lambda k: float((re.findall(k, e) or ['nan'])[-1]); I, L, P = so(r'I:\s+(-?[\d.]+) LUFS'), so(r'LRA:\s+([\d.]+)'), so(r'Peak:\s+(-?[\d.]+)'); w = f'{T}/{n}.f32'; subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', p, '-ac', '1', '-ar', '44100', '-f', 'f32le', w])
    x = np.fromfile(w, '<f4'); d = int(float(dai.group(1)) * 44100) if dai else len(x); vong = x[:d]; noi = np.concatenate([vong[-2205:], vong[:2205]]); buoc = np.abs(np.diff(noi)); bup = float(buoc[2195:2215].max() / (np.percentile(np.abs(np.diff(vong)), 99.9) + 1e-9)) if d <= len(x) else -1
    r = lambda a: 20 * np.log10(float(np.sqrt((a ** 2).mean())) + 1e-9); F = np.abs(np.fft.rfft(vong)) ** 2; q = np.fft.rfftfreq(len(vong), 1 / 44100); b = lambda a, c: 100 * F[(q >= a) & (q < c)].sum() / F.sum()
    return n, d / 44100, I, L, P, bup, r(vong[:4410]) - r(vong[-4410:]), b(0, 200), b(200, 2000), b(2000, 16000)
with cf.ThreadPoolExecutor(4) as ex: R = [r for r in ex.map(mot, sorted(glob.glob(D + '/*.js'))) if r]
loi = []; print('bản        giây   LUFS  LRA   đỉnh  nối   đầu-cuối  trầm giữa cao %')
for n, d, I, L, P, bup, dc, a, b, c in R:
    print(f'{n:9} {d:6.1f} {I:6.1f} {L:4.1f} {P:6.1f} {bup:5.2f} {dc:8.1f}   {a:4.0f} {b:4.0f} {c:4.0f}')
    if P > -0.3: loi.append(f'{n}: đỉnh {P} dBTP, dễ vỡ tiếng')
    if bup > 1.6: loi.append(f'{n}: chỗ nối vòng lặp nghe bụp')
N = [r[2] for r in R if not r[0].startswith('n')]
if N and max(N) - min(N) > 5: loi.append(f'nhạc to nhỏ lệch nhau {max(N) - min(N):.1f} LUFS')
print('\n'.join(loi) if loi else 'sạch'); sys.exit(1 if loi else 0)
