// Gắn hết các ô kính đã có hình; mỗi bức chụp lúc mới mở, giữa chừng và lúc xong. node giaikinh.mjs [màn,...]
import { DIA, RA, moTrinhDuyet, song } from './trinhduyet.mjs';
const b = await moTrinhDuyet();
await song((process.argv[2] ?? '1,2,33').split(','), 4, async (m) => {
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1.5 }),
    loi = [];
  p.on('pageerror', (e) => loi.push(String(e)));
  await p.goto(`${DIA.replace('index.html', '')}tro/kinh-mau.html?stage=${m}`);
  await p.waitForFunction('window.kinhMau?.s');
  await p.waitForTimeout(400);
  await p.screenshot({ path: `${RA}t-kinh-${m}-a.png` });
  const di = (den) =>
    p.evaluate(async (den) => {
      const k = kinhMau;
      while (k.s.con > k.s.n * den) {
        const c = k.conMau().find((v) => v[1] && k.moDuoc(v[0]).length);
        if (!c) return 'kẹt';
        if (k.s.chon !== c[0]) document.querySelector(`[data-i="${c[0]}"]`).click();
        const i = k.moDuoc(k.s.chon)[0];
        k.gan(i, k.s.tim[i][0], k.s.tim[i][1]);
        await new Promise((r) => setTimeout(r, 24));
      }
      return 'ổn';
    }, den);
  const r1 = await di(0.5);
  await p.waitForTimeout(500);
  await p.screenshot({ path: `${RA}t-kinh-${m}-b.png` });
  const r2 = await di(0);
  await p.waitForTimeout(1300);
  await p.screenshot({ path: `${RA}t-kinh-${m}-c.png` });
  await p.waitForTimeout(1700);
  console.log(
    'màn',
    m,
    r1,
    r2,
    await p.evaluate(
      '[kinhMau.s.k, kinhMau.s.n, kinhMau.s.lan, kinhMau.s.guong, document.querySelector(".hsk-card.is-win") ? "thắng" : "chưa"].join(" ")',
    ),
    loi.join('|') || 'sạch lỗi',
  );
  await p.close();
});
await b.close();
