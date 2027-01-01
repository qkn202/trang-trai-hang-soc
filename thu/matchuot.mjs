// node matchuot.mjs [trò,...] : các trò có chịu được lúc Safari làm mất tín hiệu chuột không (khung.js phải phát bù),
// và lúc đủ tín hiệu hay chạm bằng ngón tay thì không được phát thừa.
import { DIA, moTrinhDuyet, song } from './trinhduyet.mjs';
const b = await moTrinhDuyet(),
  hong = [],
  DS = process.argv[2]?.split(',') ?? [
    'chiem-thanh',
    'go-an',
    'kham-ngoc',
    'kinh-mau',
    'sinh-vat',
    'so-hoc',
    'soi-tranh',
    'vuon-thu',
    'xep-ke',
    'do-min',
    'ban-ca',
  ];
await song(
  DS.flatMap((t) => [
    [t, 'mat'],
    [t, 'du'],
    [t, 'tay'],
  ]),
  4,
  async ([t, kieu]) => {
    const tay = kieu === 'tay',
      c = await b.newContext({
        viewport: tay ? { width: 390, height: 844 } : { width: 1000, height: 760 },
        hasTouch: tay,
      }),
      p = await c.newPage(),
      loi = [];
    p.on('pageerror', (e) => loi.push(String(e).slice(0, 200)));
    /* Giống WebKit: mất pointerup thì pointerdown kế tiếp cũng mất. Bộ chặn đăng ký trước khung.js nên khung không
       thấy tín hiệu đó. */
    await p.addInitScript(() => {
      window.__mat = false;
      window.__bu = 0;
      let ket = false;
      const nuot = (e) => {
        e.stopImmediatePropagation();
      };
      const N = (n, f) =>
        addEventListener(
          n,
          (e) => {
            if (e.isTrusted) f(e);
            else window.__bu += 1;
          },
          true,
        );
      N('pointerup', (e) => {
        if (window.__mat) {
          ket = true;
          nuot(e);
        } else ket = false;
      });
      N('lostpointercapture', (e) => {
        if (window.__mat) nuot(e);
      });
      N('pointerdown', (e) => {
        if (ket) nuot(e);
      });
    });
    await p.addInitScript({ path: new URL('./kichban.js', import.meta.url).pathname });
    try {
      await p.goto(`${DIA.replace('index.html', '')}tro/${t}.html?stage=5`);
      await p.waitForFunction(() => {
        try {
          return String(__thu.mo()) !== 'false';
        } catch {
          return false;
        }
      });
      await p.waitForTimeout(900);
      const cdp = tay ? await c.newCDPSession(p) : null;
      let luot = 0;
      for (let i = 0; i < 6; i++) {
        const V = await p.evaluate((i) => __thu.viec(i) ?? null, i);
        if (!V) break;
        const truoc = await p.evaluate(() => String(__thu.dem())),
          mat = kieu === 'mat' && i % 2 === 0,
          [x, y] = V[0],
          [u, v] = V.at(-1),
          keo = V.length > 1;
        await p.evaluate((m) => {
          window.__mat = m;
        }, mat);
        luot += 1;
        if (tay) {
          const g = (type, P) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: P });
          await g('touchStart', [{ x, y }]);
          if (keo)
            for (let k = 1; k <= 6; k++) await g('touchMove', [{ x: x + ((u - x) * k) / 6, y: y + ((v - y) * k) / 6 }]);
          await g('touchEnd', []);
        } else {
          await p.mouse.move(x, y);
          await p.mouse.down();
          if (keo) await p.mouse.move(u, v, { steps: 5 });
          await p.mouse.up();
        }
        const an = await p
          .waitForFunction((q) => String(__thu.dem()) !== q, truoc, { timeout: tay && t === 'kham-ngoc' ? 500 : 6000 })
          .then(
            () => true,
            () => false,
          );
        if (!an && !(tay && t === 'kham-ngoc') /* ngón tay che món nên trò nâng món lên, chỗ thả lệch đi */)
          hong.push(
            `${t} ${kieu}: lượt ${i}${mat ? ' (mất nhấc tay)' : ''} không ăn, trước ${truoc}, giờ ${await p.evaluate(() => String(__thu.dem()))}`,
          );
        await p.waitForTimeout(t === 'go-an' ? 900 : 350);
      }
      const bu = await p.evaluate(() => window.__bu);
      if (kieu === 'mat' ? !bu : bu) hong.push(`${t} ${kieu}: phát bù ${bu} lần`);
      if (luot < 3) hong.push(`${t} ${kieu}: chỉ chơi được ${luot} lượt`);
      if (loi.length) hong.push(`${t} ${kieu}: ${loi.join(' | ')}`);
      console.log(t, kieu, luot, 'lượt, bù', bu);
    } catch (e) {
      hong.push(`${t} ${kieu}: ${String(e).split('\n')[0]}`);
    }
    await c.close();
  },
);
await b.close();
console.log(hong.length ? hong.join('\n') : 'sạch');
process.exit(hong.length ? 1 : 0);
