// node sohinh.mjs chup <thư mục> | so <thư mục cũ> <thư mục mới> : chụp trại ở nhiều góc với số ngẫu nhiên cố định, rồi
// so từng điểm ảnh. Người, con vật và hạt bay được giấu đi vì chỗ đứng của chúng là ngẫu nhiên. Dùng khi đổi lưới, chất
// liệu, hay cách vẽ mà hình phải giữ nguyên.
import { mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { moTrinhDuyet, song, DIA } from './trinhduyet.mjs';
const [viec, A, B] = process.argv.slice(2);
const GOC = [
    ['dt', 390, 844, 2],
    ['pc', 1366, 768, 1],
  ],
  CANH = [
    ['ngay', 0.35, 1, 'nang', 1, 0, 0],
    ['nha', 0.35, 1, 'nang', 2.6, 0.5, -11],
    ['ruong', 0.4, 1, 'nang', 2.2, 0.5, 4],
    ['dem', 0.88, 2, 'nang', 1, 0, 0],
    ['dong', 0.35, 3, 'nang', 1.2, 0, -3],
    ['mua', 0.5, 0, 'mua', 1, 3, 0],
  ];
if (viec === 'chup') {
  mkdirSync(A, { recursive: true });
  const b = await moTrinhDuyet();
  await song(GOC, 2, async ([ten, w, h, dpr]) => {
    const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, hasTouch: w < 500 }),
      p = await c.newPage();
    p.on('pageerror', (e) => console.log('LỖI', String(e).slice(0, 200)));
    await p.addInitScript(() => {
      let s = 7;
      Math.random = () => {
        s = (s * 16807) % 2147483647;
        return s / 2147483647;
      };
    });
    await p.goto(`${DIA}?dung=1`);
    await p.waitForFunction('window.trai?.S && document.querySelector("#boot").classList.contains("gone")', null, {
      timeout: 40000,
    });
    await p.evaluate(async () => {
      const q = window.trai,
        S = q.S,
        R = q.R;
      await q.dangDu;
      S.gap = true;
      S.story = R.STORY.length;
      S.stage = 5;
      S.mill = S.mo = true;
      S.phep.hoc = true;
      S.cap = 12;
      for (const k in S.kim) S.kim[k] = 0;
      S.order = R.EXTRA[7];
      S.day = 20;
      for (const [k, a] of [
        ['den', [-5, 4]],
        ['hoa', [-8, 6]],
        ['cay', [8, 6]],
        ['ghe', [4, 9]],
        ['conghoa', [-9, 9]],
        ['kebanh', [6, 9]],
      ])
        R.datGan(S, k, a);
      S.plots.forEach((o, i) => {
        o.crop = ['lua', 'dau', 'bi', 'man', 'ken', 'nhay'][i % 6];
        o.g = [1, 1, 1, 0.9, 1, 0.7][i % 6];
      });
      q.applyStage(false);
      q.bay();
      q.step(30, 1 / 30);
      q.view.film = null;
    });
    for (const [k, t, mua, troi, zoom, x, z] of CANH) {
      const u = await p.evaluate(
        ([t, mua, troi, zoom, x, z]) => {
          const q = window.trai,
            S = q.S,
            R = q.R;
          let s = 11;
          Math.random = () => {
            s = (s * 16807) % 2147483647;
            return s / 2147483647;
          };
          if (R.vuCua(S) !== mua) R.jumpToSeason(S, mua);
          S.plots.forEach((o, i) => {
            o.g = [1, 1, 1, 0.9, 1, 0.7][i % 6];
            o.wet = 0.4;
          });
          q.view.zoom = zoom;
          q.view.pan.set(x, 0, z);
          for (let i = 0; i < 200; i++) {
            S.t = t;
            S.weather = troi;
            q.step(1, 1 / 30);
          }
          q.scene.traverse((o) => {
            if (
              o.isMesh &&
              (o.material.uniforms?.uFlip ||
                o.instanceColor ||
                [q.vatNho.canh, q.vatNho.than, q.vatNho.canh2, q.vatNho.ca].includes(o))
            ) {
              const c = o.layers;
              c.disableAll();
            }
          });
          q.gl.shadowMap.needsUpdate = true;
          q.gl.render(q.scene, q.cam);
          return q.gl.domElement.toDataURL('image/png');
        },
        [t, mua, troi, zoom, x, z],
      );
      const { writeFileSync } = await import('node:fs');
      writeFileSync(`${A}/${ten}-${k}.png`, Buffer.from(u.split(',')[1], 'base64'));
    }
    await c.close();
  });
  await b.close();
  console.log('đã chụp', GOC.length * CANH.length, 'hình vào', A);
} else
  console.log(
    execFileSync(
      'python3',
      [
        '-c',
        `
import sys, os, numpy as np
from PIL import Image
A, B = sys.argv[1:3]; xau = 0
for f in sorted(os.listdir(A)):
    if not f.endswith('.png'): continue
    a, b = (np.asarray(Image.open(os.path.join(d, f)).convert('RGB')).astype(int) for d in (A, B)); d = np.abs(a - b).max(-1); n = (d > 24).mean() * 100; p = 10 * np.log10(255 ** 2 / max(1e-9, ((a - b) ** 2).mean())); xau = max(xau, n)
    print(f.ljust(16), 'khác rõ %5.2f%%' % n, ' lệch trung bình %.2f' % d.mean(), ' PSNR %.1f' % p); Image.fromarray(np.clip(d * 4, 0, 255).astype(np.uint8)).save(os.path.join(B, 'lech-' + f.replace('.png', '.jpg')))
print('nhiều nhất %.2f%%' % xau)`,
        A,
        B,
      ],
      { encoding: 'utf8' },
    ).trim(),
  );
