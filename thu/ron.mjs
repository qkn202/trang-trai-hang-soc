// node ron.mjs : lời Ron trong trận Chiếm Thành.
import { DIA, moTrinhDuyet, RA } from './trinhduyet.mjs';
const b = await moTrinhDuyet(),
  p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1.5 });
p.on('pageerror', (e) => console.log(String(e.stack).slice(0, 400)));
await p.goto(`${DIA.replace('index.html', '')}tro/chiem-thanh.html?stage=24`);
await p.waitForTimeout(1700);
await p.screenshot({ path: RA + 'ron-1.png' });
const cau = new Set();
for (let i = 0; i < 60; i++) {
  await p.evaluate(() => {
    for (let q = 0; q < 40; q++) __HC_DEBUG__.step(1 / 30);
  });
  await p.waitForTimeout(120);
  const c = await p.evaluate("document.querySelector('#ronNoi.on span')?.textContent");
  if (c && !cau.has(c)) {
    cau.add(c);
    if (cau.size === 2) await p.screenshot({ path: RA + 'ron-2.png' });
  }
}
console.log([...cau]);
await b.close();
