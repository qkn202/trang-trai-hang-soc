// Cho máy chơi Vườn Thủ ngay trong trang (dùng lại người máy của dauvuon). node giaivuon.mjs [màn hoặc màn+p (máy
// tính),...]
import { DIA, RA, moTrinhDuyet, song } from './trinhduyet.mjs';
import { readFileSync } from 'node:fs';
import { THUONG } from './dauvuon.mjs';
const src = readFileSync(new URL('./dauvuon.mjs', import.meta.url), 'utf8'),
  than = src.slice(src.indexOf('const hang = (c)'), src.indexOf('} return { thang'));
const b = await moTrinhDuyet();
await song((process.argv[2] ?? '1,4,20,27,45p').split(','), 3, async (mm) => {
  const m = parseInt(mm, 10),
    pc = mm.endsWith('p'),
    p = await b.newPage({
      viewport: pc ? { width: 1366, height: 768 } : { width: 390, height: 844 },
      deviceScaleFactor: 1.5,
    }),
    loi = [];
  p.on('pageerror', (e) => loi.push(String(e.stack).slice(0, 300)));
  await p.goto(`${DIA.replace('index.html', '')}tro/vuon-thu.html?stage=${m}`);
  await p.waitForFunction('window.vuonThu?.T');
  await p.waitForTimeout(700);
  await p.screenshot({ path: `${RA}t-vuon-${mm}-a.png` });
  await p.evaluate(() => document.querySelector('#vao')?.click());
  await p.waitForTimeout(400);
  await p.evaluate(
    ([than, m, P]) => {
      const V = window.VuonLuat,
        { HANG } = V,
        f = new Function(
          'T',
          'cfg',
          'm',
          'HANG',
          'P',
          'V',
          'bua',
          `const lan = [...cfg.lan]; for (;;) { ${than.replace(/continue;/g, 'return;')} return; }`,
        );
      let k = 0;
      const T = vuonThu.T,
        buoc0 = T.buoc.bind(T);
      T.buoc = (dt) => {
        buoc0(dt);
        if (!T.xong && (k -= dt) <= 0) {
          k = 0.7;
          const su = T.su;
          f(T, vuonThu.cfg, m, HANG, P, V, true);
          void su;
        }
      };
      vuonThu.nhanh = 10;
    },
    [than, m, THUONG],
  );
  let i = 0;
  const t0 = Date.now();
  while (Date.now() - t0 < 45000) {
    const s = await p.evaluate(
      '[vuonThu.T.dot, vuonThu.T.lun.length, vuonThu.T.xong, vuonThu.cfg.dot.length, vuonThu.T.moi && document.querySelector(".theBua button")?.click()]',
    );
    if (i === 0 && s[0] >= s[3] - 2 && s[1] >= 3) {
      i = 1;
      await p.screenshot({ path: `${RA}t-vuon-${mm}-b.png` });
    }
    if (i <= 1 && s[0] === s[3] - 1 && s[1] >= 3) {
      i = 2;
      await p.waitForTimeout(500);
      await p.screenshot({ path: `${RA}t-vuon-${mm}-c.png` });
    }
    if (s[2]) break;
    await p.waitForTimeout(60);
  }
  await p.waitForTimeout(2300);
  console.log(
    'màn',
    mm,
    await p.evaluate(
      '[vuonThu.T.xong, "bù", vuonThu.T.bu.filter(Boolean).length, "giây", Math.round(vuonThu.T.t), document.querySelector(".hsk-card.is-win") ? "thắng" : document.querySelector(".hsk-card") ? "thua" : "chưa xong"].join(" ")',
    ),
    loi[0] ?? 'sạch lỗi',
  );
  await p.close();
});
await b.close();
