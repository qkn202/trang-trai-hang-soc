// node modau.mjs : người mới mở game thì sau bao lâu được chạm vào ruộng (mục tiêu dưới 10 giây), bàn tay mẫu có chỉ
// đúng luống không, gặt xong có sang bước kế không.
import { moTrinhDuyet, DIA, RA, song } from './trinhduyet.mjs';
const b = await moTrinhDuyet();
let hong = 0;
await song(
  [
    [390, 844],
    [1366, 768],
  ],
  2,
  async ([w, h]) => {
    const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 500 }),
      p = await c.newPage(),
      loi = [],
      T = Date.now();
    p.on('pageerror', (e) => loi.push(String(e).slice(0, 200)));
    const giay = () => ((Date.now() - T) / 1000).toFixed(1);
    await p.goto(DIA);
    await p.waitForFunction("window.trai?.S && document.querySelector('#boot').classList.contains('gone')");
    const vao = giay();
    await p.waitForTimeout(1600);
    await p.screenshot({ path: `${RA}modau-${w}-0.jpg`, type: 'jpeg', quality: 82 });
    await p.waitForFunction(
      "!window.trai.dang && document.querySelector('#chiTay') && !document.querySelector('#chiTay').hidden && !document.body.classList.contains('canh')",
      null,
      { timeout: 25000 },
    );
    const cham = giay();
    await p.waitForTimeout(900);
    await p.screenshot({ path: `${RA}modau-${w}-1.jpg`, type: 'jpeg', quality: 82 });
    const P = await p.evaluate(() => {
      const T = window.trai,
        i = T.S.plots.findIndex((q) => q.crop && q.g >= 1),
        f = T.field.plots[i],
        r = document.querySelector('#chiTay').getBoundingClientRect(),
        [x, y] = T.toScreen(f.x, 0.3, f.z);
      return {
        q: [
          [-0.95, 0.75],
          [0.95, 0.75],
          [0.95, 0],
          [-0.95, 0],
          [-0.95, -0.75],
          [0.95, -0.75],
        ].map(([a, c]) => T.toScreen(f.x + a, 0.3, f.z + c)),
        xa: Math.hypot(r.x + 14 - x, r.y - y),
      };
    });
    await p.mouse.move(...P.q[0]);
    await p.mouse.down();
    for (const q of P.q.slice(1)) await p.mouse.move(...q, { steps: 6 });
    await p.mouse.up();
    await p.waitForTimeout(700);
    const gat = await p.evaluate(() => window.trai.S.stats.harvests);
    await p.waitForTimeout(1500);
    await p.screenshot({ path: `${RA}modau-${w}-2.jpg`, type: 'jpeg', quality: 82 });
    /* gặt nốt luống thứ hai rồi giao đơn đầu, theo đúng chỗ bàn tay chỉ */
    for (let n = 0; n < 3; n++) {
      const Q = await p.evaluate(() => {
        const T = window.trai,
          i = T.S.plots.findIndex((q) => q.crop && q.g >= 1),
          f = T.field.plots[i];
        return f
          ? [
              [-0.95, 0.75],
              [0.95, 0.75],
              [0.95, 0],
              [-0.95, 0],
              [-0.95, -0.75],
              [0.95, -0.75],
            ].map(([a, c]) => T.toScreen(f.x + a, 0.3, f.z + c))
          : null;
      });
      if (!Q) break;
      await p.mouse.move(...Q[0]);
      await p.mouse.down();
      for (const q of Q.slice(1)) await p.mouse.move(...q, { steps: 6 });
      await p.mouse.up();
      await p.waitForTimeout(1500);
    }
    const chi = await p.evaluate(() => {
      /* đầu ngón trỏ, tính theo góc tay đang xoay, rồi nhích thêm một chút theo hướng nó chỉ */
      const e = document.querySelector('#chiTay'),
        c = getComputedStyle(e),
        M = new DOMMatrix(c.transform),
        [gx, gy] = c.transformOrigin.split(' ').map(parseFloat),
        d = (x, y) => {
          const q = M.transformPoint({ x: x - gx, y: y - gy });
          return [q.x + gx, q.y + gy];
        },
        o = e.offsetParent.getBoundingClientRect(),
        [x, y] = d(19.5, -9);
      return document.elementFromPoint(x + o.x, y + o.y)?.closest('#give,button')?.id;
    });
    await p.click('#give');
    await p.waitForTimeout(500);
    const canh = await p.evaluate(() => window.trai.dang);
    await p.waitForTimeout(9000);
    await p.screenshot({ path: `${RA}modau-${w}-3.jpg`, type: 'jpeg', quality: 82 });
    const ok = chi === 'give' && canh === 'bep' && cham < 10 && P.xa < 130 && gat >= 1 && !loi.length;
    hong += !ok;
    console.log(
      `${w}×${h}: thấy trại ${vao} giây, chạm được ruộng ${cham} giây, tay chỉ cách luống ${Math.round(P.xa)} điểm, gặt ${gat} luống, tay chỉ nút ${chi}, giao xong diễn cảnh ${canh} ${loi.join('|') || 'sạch lỗi'} ${ok ? 'ĐẠT' : 'HỎNG'}`,
    );
    await c.close();
  },
);
await b.close();
process.exit(hong ? 1 : 0);
