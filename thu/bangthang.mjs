// node bangthang.mjs : cả mười một trò, thắng ngay lúc ngón tay còn đang đặt trên màn hình thì cú nhấc tay không được
// bấm trúng nút trên bảng thắng. Bảng đứng nguyên, nửa giây sau thì nút nào cũng bấm được.
import { DIA, RA, moTrinhDuyet, song } from './trinhduyet.mjs';
const TRO = [
    'go-an',
    'chiem-thanh',
    'kham-ngoc',
    'vuon-thu',
    'soi-tranh',
    'so-hoc',
    'sinh-vat',
    'kinh-mau',
    'xep-ke',
    'do-min',
    'ban-ca',
  ],
  b = await moTrinhDuyet(),
  hong = [];
await song(TRO, 4, async (tep) => {
  const la = (chu, dung, them = '') => {
    console.log(tep, dung ? 'được ' : 'HỎNG', chu, them);
    if (!dung) hong.push(`${tep}: ${chu}`);
  };
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }),
    p = await c.newPage(),
    loi = [];
  p.on('pageerror', (e) => loi.push(String(e)));
  await p.addInitScript(() => {
    let api;
    Object.defineProperty(window, 'HSKit', {
      configurable: true,
      get: () => api,
      set: (v) => {
        api = v;
        const cu = v.create;
        v.create = (...a) => (window.__kit = cu.apply(v, a));
      },
    });
  });
  const mo = async () => {
    await p.goto(`${DIA.replace('index.html', `tro/${tep}.html`)}?stage=3`);
    await p.waitForFunction('window.__kit?.stage === 3', null, { timeout: 20000 });
    await p.waitForTimeout(700);
  };
  const thang = () => p.evaluate(() => __kit.win({ score: 120, combo: 2, sao: [true, true], stats: [['Thử', 1]] })),
    bang = () => p.evaluate(() => !!document.querySelector('.hsk-card.is-win[open]')),
    cho = () =>
      p.evaluate(() => {
        const r = document.querySelector('.hsk-card .hsk-btn').getBoundingClientRect();
        return [r.x + r.width / 2, r.y + r.height / 2];
      });
  await mo();
  await thang();
  await p.waitForTimeout(700);
  const q = await cho(),
    cdp = await c.newCDPSession(p),
    cham = (type, x) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: x ? [{ x: x[0], y: x[1] }] : [] });
  for (const giu of [0, 90, 250, 700]) {
    await mo();
    await cham('touchStart', q);
    await thang();
    if (giu) await p.waitForTimeout(giu);
    await cham('touchEnd');
    await p.waitForTimeout(250);
    la(`nhấc tay sau ${giu} mili giây: bảng còn nguyên`, (await bang()) && (await p.evaluate('__kit.stage')) === 3);
  }
  await p.waitForTimeout(400);
  if (tep === 'go-an') await p.screenshot({ path: `${RA}bangthang.png` });
  await p.touchscreen.tap(...q);
  await p.waitForFunction('__kit.stage === 4', null, { timeout: 4000 }).catch(() => 0);
  la('sau đó chạm nút thì sang màn 4', (await p.evaluate('__kit.stage')) === 4);
  /* máy bận thì phím tới trang muộn hơn nửa giây, lúc đó bấm được là đúng: chỉ xét lượt phím tới kịp trong 0,4 giây */
  let som = 9999;
  for (let i = 0; i < 8 && som > 400; i++) {
    await mo();
    await p.evaluate(() => {
      window.__phim = 0;
      addEventListener(
        'keydown',
        () => {
          window.__phim = performance.now();
        },
        true,
      );
      window.__luc = performance.now();
    });
    await thang();
    await p.keyboard.press('Enter');
    await p.keyboard.press('Escape');
    som = await p.evaluate(() => (window.__phim ? window.__phim - window.__luc : 9999));
  }
  await p.waitForTimeout(150);
  la('phím bấm sớm cũng không làm mất bảng', som <= 400 && (await bang()), `phím tới sau ${Math.round(som)} mili giây`);
  await p.waitForTimeout(600);
  await p.keyboard.press('Enter');
  await p.waitForTimeout(500);
  la('sau đó phím Enter sang màn 4', (await p.evaluate('__kit.stage')) === 4);
  la('không có lỗi trang', !loi.length, loi[0] ?? '');
  await c.close();
});
await b.close();
console.log(hong.length ? `HỎNG ${hong.length} chỗ: ${hong.join('; ')}` : `đạt cả ${TRO.length} trò`);
process.exit(hong.length ? 1 : 0);
