// node chamtranh.mjs [trò,...] : mạng chậm, tranh của trò về muộn và lệch nhau 1 tới 3 giây (tranh nền về sau cùng).
// Trò phải chờ được: không báo lỗi, đồng hồ không chạy khi người chơi chưa thấy gì, tranh về là chơi tiếp.
import { DIA, moTrinhDuyet, song } from './trinhduyet.mjs';
import { TRO } from '../src/luattro.js';
const banCu = process.argv[3]; // tệp html khác để so
const b = await moTrinhDuyet(),
  hong = [],
  chi = process.argv[2]?.split(','),
  L = Object.values(TRO)
    .map((t) => t.tep)
    .filter((t) => !chi || chi.includes(t));
await song(L, 3, async (t) => {
  const p = await b.newPage({ viewport: { width: 390, height: 844 } }),
    loi = new Set();
  p.on('pageerror', (e) => loi.add(String(e).slice(0, 160)));
  let ve = 0;
  await p.route(/\.(webp|png|jpg)(\?|$)/, async (r) => {
    await new Promise((ok) => setTimeout(ok, /nen/.test(r.request().url()) ? 3000 : 1000 + (++ve % 3) * 500));
    await r.continue().catch(() => 0);
  });
  if (banCu)
    await p.route(`**/tro/${t}.html*`, async (r) =>
      r.fulfill({ contentType: 'text/html', body: (await import('node:fs')).readFileSync(banCu, 'utf8') }),
    );
  await p.goto(DIA.replace('index.html', `tro/${t}.html?stage=5`), { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(700);
  const g0 =
    t === 'ban-ca'
      ? await p.evaluate(async () => {
          banCa.batDau();
          banCa.ngam(200, 200, true);
          const g = banCa.s.gio;
          await new Promise((ok) => setTimeout(ok, 200));
          return g - banCa.s.gio;
        })
      : 0;
  if (g0 > 0.02) hong.push(`${t}: đồng hồ chạy lúc chưa có tranh`);
  for (let i = 0; i < 6; i++) {
    await p.mouse.click(195, 300 + i * 40);
    await p.waitForTimeout(250);
  }
  const g1 = t === 'ban-ca' ? await p.evaluate('banCa.s.gio') : 0;
  await p.waitForTimeout(3600);
  if (t === 'ban-ca') {
    const g2 = await p.evaluate('banCa.s.gio');
    if (g1 - g2 < 0.5) hong.push(`${t}: tranh về rồi mà chưa chạy tiếp`);
  }
  if (loi.size) hong.push(`${t}: ${[...loi].join(' | ')}`);
  console.log(`${loi.size ? 'HỎNG' : 'được'}  ${t}, ${ve} tranh về muộn`);
  await p.close();
});
await b.close();
console.log(hong.length ? `HỎNG ${hong.length}\n${hong.join('\n')}` : 'sạch');
process.exit(hong.length ? 1 : 0);
