// Chơi Soi Tranh: chạm đúng hết các chỗ, rồi thử chạm nhầm và hết giờ. node giaisoi.mjs [màn,...]
import { DIA, RA, moTrinhDuyet, song } from './trinhduyet.mjs';
const b = await moTrinhDuyet();
await song((process.argv[2] ?? '1,5,8,13,10,150').split(','), 3, async (mm) => {
  const [m, pc] = mm.split('p'),
    p = await b.newPage({
      viewport: pc === undefined ? { width: 390, height: 844 } : { width: 1366, height: 768 },
      deviceScaleFactor: 1.5,
    }),
    loi = [];
  p.on('pageerror', (e) => loi.push(String(e)));
  await p.goto(`${DIA.replace('index.html', '')}tro/soi-tranh.html?stage=${m}`);
  await p.waitForFunction('window.soiTranh?.s');
  await p.waitForTimeout(500);
  await p.screenshot({ path: `${RA}t-soi-${mm}-a.png` });
  const r = await p.evaluate(async () => {
    const g = soiTranh,
      s = g.s;
    g.cham(0, 3, 3);
    const sai = s.sai;
    for (let i = 0; i < 40 && !s.xong; i++) {
      const c = g.con()[0];
      if (!c) return 'hết chỗ';
      const o = c.o[0];
      g.cham(0, (o[0] + o[2]) / 2, (o[1] + o[3]) / 2);
      if (i === 2) {
        document.querySelector('#mach').click();
        await new Promise((r) => setTimeout(r, 700));
        window.giua?.();
      }
    }
    return [s.kieu, 'sai', sai, 'tìm', s.tim, '/', s.can, 'giờ', Math.round(s.gio)].join(' ');
  });
  await p.waitForTimeout(900);
  await p.screenshot({ path: `${RA}t-soi-${mm}-b.png` });
  await p.waitForTimeout(2300);
  console.log(
    'màn',
    mm,
    r,
    await p.evaluate('document.querySelector(".hsk-card.is-win") ? "thắng" : "chưa thắng"'),
    loi.join('|') || 'sạch lỗi',
  );
  await p.close();
});
const p = await b.newPage({ viewport: { width: 390, height: 844 } });
await p.goto(`${DIA.replace('index.html', '')}tro/soi-tranh.html?stage=2`);
await p.waitForFunction('window.soiTranh?.s');
await p.evaluate('soiTranh.cham(0, 3, 3); soiTranh.s.gio = 0.4;');
await p.waitForTimeout(1600);
await p.screenshot({ path: `${RA}t-soi-thua.png` });
await p.waitForTimeout(2000);
console.log(
  'hết giờ:',
  await p.evaluate('document.querySelector(".hsk-card")?.innerText.replace(/\\n+/g, " | ").slice(0, 160)'),
);
await b.close();
