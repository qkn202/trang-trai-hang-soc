// node giua.mjs : ba trò Gỡ Ấn, Chiếm Thành, Khảm Ngọc giữa trận ở điện thoại và máy tính, chụp liền ba khung lúc có
// hiệu ứng.
import { DIA, RA, moTrinhDuyet, song } from './trinhduyet.mjs';
const b = await moTrinhDuyet(),
  V = ['go-an', 'chiem-thanh', 'kham-ngoc'].flatMap((g) => [
    [g, 390, 844, 'dt'],
    [g, 1280, 720, 'pc'],
  ]);
await song(V, 3, async ([g, w, h, k]) => {
  const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: k === 'dt' ? 1.5 : 1 }),
    p = await c.newPage(),
    loi = [];
  p.on('pageerror', (e) => loi.push(String(e.stack).slice(0, 300)));
  await p.goto(DIA.replace('index.html', `tro/${g}.html?stage=${g === 'chiem-thanh' ? 30 : 18}`));
  await p.waitForTimeout(1500);
  await p.keyboard.press('Escape');
  const chup = (n) => p.screenshot({ path: `${RA}giua-${g}-${k}-${n}.png` });
  const B = await p.locator('canvas').evaluateAll(
    (L) =>
      L.map((e) => {
        const r = e.getBoundingClientRect();
        return [r.left, r.top, r.width, r.height];
      }).sort((a, z) => z[2] * z[3] - a[2] * a[3])[0],
  );
  if (g === 'chiem-thanh')
    for (let q = 0; q < 14; q++) {
      await p.evaluate(() => {
        const D = window.__HC_DEBUG__,
          s = D.getState(),
          m = s.towers.filter((t) => t.owner === s.playerFaction),
          o = s.towers.filter((t) => t.owner !== s.playerFaction);
        for (const a of m)
          for (const z of o
            .sort((x, y) => Math.hypot(x.x - a.x, x.y - a.y) - Math.hypot(y.x - a.x, y.y - a.y))
            .slice(0, 2))
            D.addLane(a.id, z.id);
      });
      await p.waitForTimeout(650);
      if (q === 5 || q === 9 || q === 13) await chup(q);
      if (q === 8)
        await p.evaluate(() => {
          const D = window.__HC_DEBUG__,
            s = D.getState(),
            z = s.towers.find((t) => t.owner !== s.playerFaction);
          D.castSpell('incendio', z?.id);
          D.castSpell('meteor', z?.id);
        });
    }
  if (g === 'go-an') {
    let n = 0;
    for (let y = 0.12; y < 0.95; y += 0.055)
      for (let x = 0.1; x < 0.95; x += 0.08) {
        await p.mouse.click(B[0] + B[2] * x, B[1] + B[3] * y);
        if (++n % 9 === 0) await p.waitForTimeout(90);
        if (n === 60 || n === 90 || n === 130) await chup(n);
      }
  }
  if (g === 'kham-ngoc') {
    const S = p.locator('.hs-bb-slot');
    let n = 0;
    for (let q = 0; q < 6; q++)
      for (let y = 7; y >= 0; y--)
        for (let x = 0; x < 8; x++) {
          if ((x + y + q) % 2) continue;
          if (x < 2)
            await S.nth((y + q) % 3)
              .click({ force: true })
              .catch(() => 0);
          await p.mouse.click(B[0] + (B[2] * (x + 0.5)) / 8, B[1] + (B[3] * (y + 0.5)) / 8);
          if (++n === 40 || n === 90 || n === 150) {
            await p.waitForTimeout(120);
            await chup(n);
          }
        }
  }
  await p.waitForTimeout(800);
  await chup('cuoi');
  console.log(g, k, loi.length ? loi : 'sạch lỗi');
  await c.close();
});
await b.close();
