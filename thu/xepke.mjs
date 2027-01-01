// node xepke.mjs : trò Xếp Kệ chơi bằng tay thật (chạm, kéo, bàn phím) ở bốn cỡ màn: thắng, thua rồi nhờ Fleur, thêm
// khay, đặt lại, cửa khoá, món dính, giảm chuyển động.
import { DIA, RA, moTrinhDuyet, song } from './trinhduyet.mjs';
const b = await moTrinhDuyet(),
  goc = DIA.replace('index.html', 'tro/xep-ke.html'),
  hong = [];
/** Một lời giải của tủ đang mở, tính ngay trong trang. */
const loiGiai = (p) =>
  p.evaluate(() => {
    const { X, s } = xepKe;
    for (let n = 0; n < 300; n++) {
      const b = X.sao(s),
        L = [];
      while (b.con && L.length < 120) {
        const d = X.nghi(b, Math.random, n ? 1.2 : 0);
        if (!d || !X.dat(b, ...d)) break;
        L.push(d);
      }
      if (!b.con && L.length <= s.luot) return L;
    }
    return [];
  });
const o = (p, i, j) => p.locator(`.o[data-o="${i}.${j}"]`);
await song(
  [
    ['nho', 360, 640, 26],
    ['dt', 390, 844, 33],
    ['pc', 1280, 760, 18],
    ['ngang', 844, 390, 12],
  ],
  4,
  async ([k, w, h, man]) => {
    const c = await b.newContext({
        viewport: { width: w, height: h },
        deviceScaleFactor: w < 500 ? 1.5 : 1,
        hasTouch: w < 500,
        reducedMotion: k === 'ngang' ? 'reduce' : 'no-preference',
      }),
      p = await c.newPage(),
      loi = [],
      sai = (dk, t, x = '') => {
        if (!dk) hong.push(`${k}: ${t} ${JSON.stringify(x)}`);
      };
    p.setDefaultTimeout(8000);
    p.on('pageerror', (e) => loi.push(String(e).slice(0, 200)));
    p.on('console', (m) => {
      if (m.type() === 'error') loi.push(m.text().slice(0, 200));
    });
    const xem = () =>
      p.evaluate(() => ({
        luot: xepKe.s.luot,
        con: xepKe.s.con,
        khay: xepKe.s.khay,
        lui: xepKe.s.lui,
        ke: xepKe.s.ke.length,
        goi: xepKe.goiVan(),
        xong: xepKe.s.xong,
      }));
    try {
      await p.goto(`${goc}?stage=${man}`);
      await p.waitForFunction('window.xepKe?.s');
      await p.waitForTimeout(700);
      /* mọi chỗ chạm nằm trong màn hình và đủ to cho ngón tay */
      const to = await p.evaluate(() =>
        [...document.querySelectorAll('.o')].map((e) => {
          const r = e.getBoundingClientRect();
          return [r.width, r.height, r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight];
        }),
      );
      sai(
        to.every((r) => r[2]),
        'có chỗ nằm ngoài màn hình',
      );
      sai(
        Math.min(...to.map((r) => r[0])) >= 30 && Math.min(...to.map((r) => r[1])) >= 40,
        'chỗ chạm quá nhỏ',
        to
          .map((r) => Math.round(Math.min(r[0], r[1])))
          .sort((a, b) => a - b)
          .slice(0, 2),
      );
      /* một lượt chạm, rồi đặt lại: tủ và số lượt về như cũ */
      const t0 = await xem();
      let L = await loiGiai(p);
      sai(L.length, 'tủ không giải được');
      await o(p, L[0][0], L[0][1]).click();
      await o(p, L[0][2], L[0][3]).click();
      await p.waitForTimeout(350);
      const t1 = await xem();
      sai(t1.luot === t0.luot - 1, 'chạm hai lần phải đi được một lượt', [t0.luot, t1.luot]);
      await p.click('#lui');
      await p.waitForTimeout(200);
      const t2 = await xem();
      sai(
        t2.luot === t0.luot &&
          t2.lui === t0.lui - 1 &&
          t2.goi.split('.').slice(1).join() === t0.goi.split('.').slice(1).join(),
        'đặt lại phải trả tủ như cũ',
        [t2.luot, t2.lui],
      );
      /* mất một lần nhấc tay giữa chừng: lần chạm sau vẫn phải ăn, món đang kéo trở về chỗ */
      {
        const [i, j, c, d] = L[0],
          A = await o(p, i, j).boundingBox(),
          lt = (await xem()).luot;
        await p.evaluate(
          ([i, j, x, y]) => {
            const e = document.querySelector(`.o[data-o="${i}.${j}"]`),
              t = (n, x) =>
                e.dispatchEvent(
                  new PointerEvent(n, {
                    bubbles: true,
                    isPrimary: true,
                    pointerId: 77,
                    pointerType: 'touch',
                    clientX: x,
                    clientY: y,
                  }),
                );
            t('pointerdown', x);
            t('pointermove', x + 30);
          },
          [i, j, A.x + A.width / 2, A.y + A.height * 0.6],
        );
        await p.waitForTimeout(100);
        sai((await p.locator('.m.keo').count()) === 1, 'phép thử phải làm món bị kẹt');
        await o(p, i, j).click();
        sai((await p.locator('.m.keo').count()) === 0, 'món kẹt phải về chỗ');
        await o(p, c, d).click();
        await p.waitForTimeout(350);
        sai((await xem()).luot === lt - 1, 'sau khi mất một lần nhấc tay vẫn phải chơi được');
        await p.click('#lui');
        await p.waitForTimeout(200);
      }
      /* thêm khay */
      await p.click('#khay');
      await p.waitForTimeout(300);
      const t3 = await xem();
      sai(t3.ke === t0.ke + 1 && t3.khay === 0, 'thêm khay');
      await p.click('#khay', { force: true }).catch(() => 0);
      sai((await xem()).ke === t3.ke, 'khay thứ hai phải bị chặn');
      /* mách nước chỉ đúng một chỗ */
      await p.click('#goi');
      await p.waitForTimeout(150);
      sai((await p.locator('.o.chi').count()) >= 1, 'mách nước không chỉ gì');
      /* hết lượt thì thua, nhờ Fleur thì được sáu lượt và chơi tiếp tới thắng */
      await p.evaluate(() => {
        xepKe.s.luot = 1;
      });
      L = await p.evaluate(() => {
        const { X, s } = xepKe;
        return [X.nghi(s)];
      });
      await p.evaluate((d) => xepKe.di(...d), L[0]);
      await p.waitForSelector('.hsk-card');
      await p.waitForTimeout(500);
      await p.screenshot({ path: `${RA}xepke-thua-${k}.png` });
      await p.locator('.hsk-card button', { hasText: 'Nhờ Fleur' }).click();
      await p.waitForTimeout(500);
      const t4 = await xem();
      sai(t4.luot === 6 && !t4.xong, 'nhờ Fleur phải thêm sáu lượt', t4.luot);
      /* chơi nốt: máy cầm tay thì chạm rồi kéo xen kẽ, máy tính thì bàn phím vài lượt rồi chuột */
      await p.evaluate(() => {
        xepKe.s.luot = 90;
      });
      L = await loiGiai(p);
      sai(L.length, 'sau khi cứu phải giải được');
      let n = 0;
      if (k === 'pc') {
        const d = L.shift();
        await o(p, d[0], d[1]).focus();
        await p.keyboard.press('Enter');
        await o(p, d[2], d[3]).focus();
        await p.keyboard.press('Enter');
        await p.waitForTimeout(320);
        sai((await xem()).luot === 89, 'bàn phím phải đi được một lượt');
        await p.keyboard.press('ArrowRight');
        sai(await p.evaluate(() => !!document.activeElement?.dataset?.o), 'mũi tên phải chuyển sang chỗ khác');
      }
      for (const [i, j, bb, cc] of L) {
        const A = await o(p, i, j).boundingBox(),
          B = await o(p, bb, cc).boundingBox(),
          a = [A.x + A.width / 2, A.y + A.height * 0.6],
          z = [B.x + B.width / 2, B.y + B.height * 0.6];
        if (n++ % 2) {
          await p.mouse.move(...a);
          await p.mouse.down();
          await p.mouse.move((a[0] + z[0]) / 2, (a[1] + z[1]) / 2, { steps: 3 });
          await p.mouse.move(...z, { steps: 3 });
          await p.mouse.up();
        } else {
          await p.mouse.click(...a);
          await p.mouse.click(...z);
        }
        await p.waitForTimeout(290);
        if (n === 6) await p.screenshot({ path: `${RA}xepke-choi-${k}.png` });
      }
      await p.waitForSelector('.hsk-card');
      await p.waitForTimeout(900);
      await p.screenshot({ path: `${RA}xepke-thang-${k}.png` });
      const kq = await xem(),
        chu = (await p.locator('.hsk-card').innerText()).replace(/\n+/g, ' / ');
      sai(kq.con === 0 && kq.xong, 'chơi hết lời giải phải thắng', [kq.con, kq.luot]);
      console.log(k, `màn ${man}, ${n} lượt,`, chu.slice(0, 160));
    } catch (e) {
      hong.push(`${k}: ${String(e).split('\n')[0]}`);
      await p.screenshot({ path: `${RA}xepke-hong-${k}.png` }).catch(() => 0);
    }
    if (loi.length) hong.push(`${k}: lỗi trang ${loi.slice(0, 3).join(' | ')}`);
    await c.close();
  },
);
await b.close();
console.log(hong.length ? `HỎNG ${hong.length}\n${hong.join('\n')}` : 'sạch');
process.exit(hong.length ? 1 : 0);
