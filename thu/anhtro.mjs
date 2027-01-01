// node anhtro.mjs <tệp trò> [màn,...] : mở thẳng một trò ở cỡ điện thoại và máy tính, chụp và in lỗi.
import { DIA, RA, moTrinhDuyet, song } from './trinhduyet.mjs';
const [tep, man = '1,24,90'] = process.argv.slice(2),
  b = await moTrinhDuyet(),
  V = man
    .split(',')
    .map((m) => [m, 390, 844])
    .concat([[man.split(',').at(-1), 1280, 720]]);
await song(V, 4, async ([m, w, h]) => {
  const c = await b.newContext({
      viewport: { width: w, height: h },
      deviceScaleFactor: w < 500 ? 1.5 : 1,
      hasTouch: w < 500,
    }),
    p = await c.newPage(),
    loi = [];
  p.on('pageerror', (e) => loi.push(String(e.stack).slice(0, 300)));
  p.on('response', (r) => {
    if (r.status() >= 400) loi.push(`${r.status()} ${r.url().split('/').slice(-2).join('/')}`);
  });
  await p.goto(`${DIA.replace('index.html', '')}tro/${tep}.html?stage=${m}`);
  await p.waitForTimeout(2200);
  await p.screenshot({ path: `${RA}t-${tep}-${w < 500 ? m : 'pc'}.png` });
  console.log(m, w, loi.length ? loi.join(' | ') : 'sạch lỗi');
  await c.close();
});
await b.close();
