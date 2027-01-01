// Chơi hết một màn Số Học thật bằng phím: thử hỏi, sai, lùi, soát rồi thắng.
import { DIA, RA, moTrinhDuyet } from './trinhduyet.mjs';
const b = await moTrinhDuyet(),
  p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1.5 }),
  loi = [];
p.on('pageerror', (e) => loi.push(String(e)));
await p.goto(`${DIA.replace('index.html', '')}tro/so-hoc.html?stage=5`);
await p.waitForTimeout(900);
await p.click('[data-v=san]');
await p.click('[data-v=hoi]');
await p.waitForTimeout(300);
await p.screenshot({ path: `${RA}t-so-hoc-hoi.png` });
const di = async (sai) => {
  for (let i = 0; i < 81; i++) {
    const d = await p.evaluate((i) => (soHoc.s.o[i] ? 0 : soHoc.s.G[i]), i);
    if (!d) continue;
    await p.evaluate((i) => {
      soHoc.s.chon = i;
    }, i);
    await p.keyboard.press(String(sai ? (d % 9) + 1 : d));
    sai = false;
  }
};
await di(true);
await p.waitForTimeout(300);
console.log('sau khi sai:', await p.evaluate('[soHoc.s.soat, soHoc.s.sai.size]'));
await p.screenshot({ path: `${RA}t-so-hoc-sai.png` });
const i = await p.evaluate('[...soHoc.s.sai][0]');
await p.evaluate((i) => {
  soHoc.s.chon = i;
}, i);
await p.keyboard.press(String(await p.evaluate((i) => soHoc.s.G[i], i)));
await p.waitForTimeout(700);
await p.screenshot({ path: `${RA}t-so-hoc-dau.png` });
await p.waitForTimeout(1500);
await p.screenshot({ path: `${RA}t-so-hoc-thang.png` });
console.log('xong', await p.evaluate('soHoc.s.xong'), await p.evaluate('soHoc.s.diem'), loi.join('|') || 'sạch lỗi');
await b.close();
