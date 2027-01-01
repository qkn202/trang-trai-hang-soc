// node thethua.mjs : bảng thua của Khảm Ngọc (hết khối) và Kính Màu (hết giờ), thua ba ván liền thì có câu báo ván sau
// nhẹ hơn.
import { DIA, RA, moTrinhDuyet, song } from './trinhduyet.mjs';
const b = await moTrinhDuyet(),
  goc = DIA.replace('index.html', 'tro/');
await song(['kham-ngoc', 'kinh-mau'], 2, async (tep) => {
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1.5 }),
    loi = [],
    chu = [];
  p.on('pageerror', (e) => loi.push(String(e).slice(0, 200)));
  await p.route('**/muc.js*', async (r) => {
    const q = await r.fetch(),
      t = await q.text();
    await r.fulfill({ response: q, body: `${t}\nwindow.MUC['kham-ngoc'].fill(1); window.MUC['kinh-mau'].fill(6);` });
  });
  await p.goto(`${goc}${tep}.html?stage=8`);
  await p.waitForTimeout(1800);
  for (let van = 1; van <= 3; van++) {
    if (tep === 'kham-ngoc') {
      const s = await p.locator('.hs-bb-slot').first().boundingBox(),
        o = await p.locator('.hs-bb-board-frame').boundingBox();
      for (const [x, y] of [
        [0.2, 0.95],
        [0.5, 1.0],
        [0.8, 0.95],
        [0.2, 0.3],
        [0.85, 0.35],
        [0.5, 0.5],
        ...[1.05, 0.9, 0.78, 0.66].flatMap((y) => [0.15, 0.3, 0.45, 0.6, 0.75, 0.9].map((x) => [x, y])),
      ]) {
        if (await p.locator('.hsk-card').count()) break;
        await p.mouse.move(s.x + s.width / 2, s.y + s.height / 2);
        await p.mouse.down();
        await p.mouse.move(o.x + o.width * x, o.y + o.height * y, { steps: 6 });
        await p.mouse.up();
        await p.waitForTimeout(500);
      }
    }
    await p.waitForSelector('.hsk-card', { timeout: 15000 });
    await p.waitForTimeout(700);
    chu.push((await p.locator('.hsk-card').innerText()).replace(/\n+/g, ' / '));
    if (van === 1 || van === 3) await p.screenshot({ path: `${RA}thua-${tep}-${van}.png` });
    if (van < 3) {
      await p
        .locator('.hsk-card button', { hasText: /lại|Thử|Chơi/ })
        .first()
        .click();
      await p.waitForTimeout(900);
    }
  }
  console.log(
    tep,
    chu.every((c) => !/thắng/i.test(c)) && /nhẹ hơn/.test(chu[2]) && !/nhẹ hơn/.test(chu[0]) ? 'đạt' : 'SAI',
    '|',
    chu[0],
    '|',
    chu[2],
    '|',
    loi[0] ?? 'sạch lỗi',
  );
  await p.close();
});
await b.close();
