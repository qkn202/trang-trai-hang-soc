// node chungay.mjs : ô ngày và ô tiền không tràn ở điện thoại hẹp khi trại đã qua ngày 100, có triệu Sickle.
import { moTrinhDuyet, moGame, RA } from './trinhduyet.mjs';
const b = await moTrinhDuyet(),
  loi = [];
await Promise.all(
  [320, 360, 390, 430].map(async (w) => {
    const { page: p, dong } = await moGame(b, { w, h: 780, dpr: 1.5, q: '?cap=5&canh=0' });
    await p.evaluate(() => {
      const { S } = trai;
      S.day = 128;
      S.xu = 1_234_567;
      S.capNhan = 999;
      trai.bay();
    });
    await p.waitForTimeout(500);
    const o = await p.evaluate(() => {
      document.querySelector('#dayText').textContent = 'Ngày 128, mùa Đông';
      document.querySelector('#date').classList.add('coHoi');
      const r = (q) => document.querySelector(q).getBoundingClientRect(),
        t = document.createRange();
      t.selectNodeContents(document.querySelector('#dayText'));
      const c = t.getBoundingClientRect();
      return {
        chu: c.right,
        o: r('#date').right,
        tien: r('#xu').left,
        het: [...document.querySelectorAll('#date,#xu,.round')]
          .filter((e) => e.offsetParent)
          .map((e) => e.getBoundingClientRect().right)
          .reduce((a, q) => Math.max(a, q), 0),
      };
    });
    await p.screenshot({ path: `${RA}chungay-${w}.png`, clip: { x: 0, y: 0, width: w, height: 90 } });
    console.log(w, JSON.stringify(o));
    if (o.chu > o.o - 4 || o.o > o.tien || o.het > w) loi.push(w);
    await dong();
  }),
);
await b.close();
console.log(loi.length ? `TRÀN ở ${loi}` : 'sạch');
process.exit(loi.length ? 1 : 0);
