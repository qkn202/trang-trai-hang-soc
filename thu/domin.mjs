// node domin.mjs : trò Dò Mìn chơi bằng tay thật (chạm, nhấn giữ, chuột phải, bàn phím) ở bốn cỡ màn: cắm cờ, chạm vào
// số, khiên đỡ, thua rồi nhờ Harry gỡ, lưu ván giữa chừng, thắng.
import { DIA, RA, moTrinhDuyet, song } from './trinhduyet.mjs';
const b = await moTrinhDuyet(),
  goc = DIA.replace('index.html', 'tro/do-min.html'),
  hong = [];
const o = (p, i) => p.locator(`.o[data-i="${i}"]`);
/** Nước kế tiếp máy suy ra được từ những gì đang hiện trên bàn: { an, bom } chỉ gồm ô chưa đụng tới. */
const nuoc = (p) =>
  p.evaluate(() => {
    const { D, s } = doMin,
      biet = s.go.map((v, i) => (v || (s.co[i] && s.bom[i]) ? 1 : 0)),
      k = D.suy(s, biet);
    return k ?? { an: [], bom: [] };
  });
await song(
  [
    ['nho', 360, 640, 26],
    ['dt', 390, 844, 12],
    ['pc', 1280, 760, 60],
    ['ngang', 844, 390, 45],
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
      p.evaluate(() => {
        const { D, s } = doMin;
        return {
          con: D.con(s),
          khien: s.khien,
          goi: s.goi,
          co: s.co.reduce((a, v) => a + v, 0),
          go: s.go.reduce((a, v) => a + v, 0),
          xong: s.xong,
          dau: !!s.bom,
          doan: s.doan,
          van: doMin.goiVan(),
        };
      });
    try {
      await p.goto(`${goc}?stage=${man}`);
      await p.waitForFunction('window.doMin?.s');
      await p.waitForTimeout(500);
      const to = await p.evaluate(() =>
        [...document.querySelectorAll('.o, #viec button')].map((e) => {
          const r = e.getBoundingClientRect();
          return [
            r.width,
            r.height,
            r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight,
            e.className,
          ];
        }),
      );
      sai(
        to.every((r) => r[2]),
        'có ô nằm ngoài màn hình',
      );
      const be = Math.min(...to.map((r) => Math.min(r[0], r[1])));
      sai(be >= (h < 700 ? 26 : 34), 'ô quá nhỏ', be);
      console.log(k, 'ô nhỏ nhất', be);
      /* ô đầu luôn an toàn và mở ra một khoảng */
      const dau = await p.evaluate(() => {
        const { s } = doMin;
        return s.tuong
          .map((v, i) => i)
          .filter((i) => !s.tuong[i])
          .sort((a, b) => s.ke[b].length - s.ke[a].length || a - b)[3];
      });
      await o(p, dau).click();
      await p.waitForTimeout(400);
      const t0 = await xem();
      sai(t0.dau && !t0.xong && t0.doan === 0, 'ô đầu phải an toàn, bàn phải giải được', t0);
      sai((await p.locator('.o.mo').count()) >= 4, 'ô đầu phải mở ra một khoảng');
      /* cắm cờ: nút, nhấn giữ, chuột phải; ô có cờ thì không mở được */
      let n = await nuoc(p);
      for (let v = 0; v < 12 && !n.bom.length && n.an.length; v++) {
        await o(p, n.an[0]).click();
        await p.waitForTimeout(60);
        n = await nuoc(p);
      }
      sai(n.bom.length, 'phải suy ra được một quả bom');
      const q = n.bom[0],
        lt = (await xem()).co;
      await p.click('[data-che=co]');
      await o(p, q).click();
      sai((await xem()).co === lt + 1, 'nút Cắm cờ');
      await p.click('[data-che=mo]');
      await o(p, q).click();
      await p.waitForTimeout(80);
      sai(!(await xem()).xong && (await xem()).co === lt + 1, 'ô có cờ không được mở');
      {
        const r = await o(p, q).boundingBox();
        await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2);
        await p.mouse.down();
        await p.waitForTimeout(480);
        await p.mouse.up();
        await p.waitForTimeout(60);
        sai((await xem()).co === lt, 'nhấn giữ phải nhổ cờ');
        await o(p, q).click({ button: 'right' });
        await p.waitForTimeout(60);
        sai((await xem()).co === lt + 1, 'chuột phải phải cắm cờ');
      }
      /* mất một lần nhấc tay giữa chừng thì lần chạm sau vẫn ăn */
      n = await nuoc(p);
      if (n.an.length) {
        const i = n.an[0],
          r = await o(p, i).boundingBox(),
          con = (await xem()).con;
        await p.evaluate(
          ([i, x, y]) =>
            document.querySelector(`.o[data-i="${i}"]`).dispatchEvent(
              new PointerEvent('pointerdown', {
                bubbles: true,
                isPrimary: true,
                pointerId: 77,
                pointerType: 'touch',
                clientX: x,
                clientY: y,
              }),
            ),
          [i, r.x + 5, r.y + 5],
        );
        await p.waitForTimeout(60);
        await o(p, i).click();
        await p.waitForTimeout(80);
        sai((await xem()).con < con, 'sau khi mất một lần nhấc tay vẫn phải mở được ô');
      }
      /* chạm vào số đủ cờ thì mở nốt các ô quanh */
      {
        const so = await p.evaluate(() => {
          const { D, s } = doMin;
          for (let i = 0; i < s.mo.length; i++) {
            if (!s.mo[i] || s.lem[i] || !D.quanh(s, i) || s.ke[i].some((j) => s.go[j])) continue;
            if (s.ke[i].some((j) => !s.mo[j] && !s.bom[j])) return [i, s.ke[i].filter((j) => s.bom[j] && !s.co[j])];
          }
          return null;
        });
        sai(so, 'phải có một số để thử');
        if (so) {
          for (const j of so[1]) await o(p, j).click({ button: 'right' });
          const con = (await xem()).con;
          await o(p, so[0]).click();
          await p.waitForTimeout(120);
          sai((await xem()).con < con, 'chạm vào số phải mở nốt các ô quanh');
        }
      }
      /* nhờ Harry: mất một lượt, mở đúng một chỗ an toàn */
      {
        const a = await xem();
        if (!a.xong) {
          await p.click('#goi');
          await p.waitForTimeout(200);
          const z = await xem();
          sai(z.goi === a.goi - 1 && z.con < a.con && z.khien === a.khien, 'nhờ Harry', [a.goi, z.goi, a.con, z.con]);
        }
      }
      /* đóng mở lại giữa ván */
      {
        const a = await p.evaluate(() => {
          const g = doMin.goiVan(),
            k = doMin.moGoi(g),
            s = doMin.s;
          return [
            g.length,
            !!k &&
              ['tuong', 'lem', 'bom', 'mo', 'co', 'go'].every((t) => k[t].join('') === s[t].join('')) &&
              k.goi === s.goi &&
              k.khien === s.khien,
            /^[\w.,:-]*$/.test(g),
            doMin.moGoi(g.slice(0, -1)) === null,
            doMin.moGoi('rac') === null,
          ];
        });
        sai(a[0] > 40 && a[0] < 2400 && a.slice(1).every(Boolean), 'gói ván giữa chừng', a);
      }
      /* trúng bom khi còn khiên: khiên đỡ. Hết khiên: thua, nhờ Harry gỡ thì chơi tiếp */
      const bom = () =>
        p.evaluate(() => {
          const { s } = doMin;
          return s.bom.findIndex((v, i) => v && !s.co[i] && !s.go[i]);
        });
      if ((await xem()).xong || (await bom()) < 0) throw new Error('hết ô để thử khiên');
      await p.evaluate(() => {
        doMin.s.khien = 1;
      });
      await o(p, await bom()).click();
      await p.waitForTimeout(150);
      let t = await xem();
      sai(t.khien === 0 && t.go >= 1 && !t.xong, 'khiên phải đỡ được một quả', [t.khien, t.go]);
      if (!im(k)) await p.screenshot({ path: `${RA}domin-khien-${k}.png` });
      const b2 = await bom();
      if (b2 >= 0) {
        await o(p, b2).click();
        await p.waitForSelector('.hsk-card');
        await p.waitForTimeout(500);
        await p.screenshot({ path: `${RA}domin-thua-${k}.png` });
        await p.locator('.hsk-card button', { hasText: 'Nhờ Harry' }).click();
        await p.waitForTimeout(400);
        t = await xem();
        sai(!t.xong && t.go >= 2, 'nhờ Harry gỡ bom thì phải chơi tiếp', [t.xong, t.go]);
      }
      if (k === 'pc') {
        n = await nuoc(p);
        if (n.an.length) {
          const con = (await xem()).con;
          await o(p, n.an[0]).focus();
          await p.keyboard.press('Enter');
          await p.waitForTimeout(80);
          sai((await xem()).con < con, 'phím Enter phải mở ô');
          await p.keyboard.press('ArrowRight');
          sai(await p.evaluate(() => document.activeElement?.classList.contains('o')), 'mũi tên phải chuyển ô');
        }
      }
      /* chơi nốt theo suy luận; kẹt thì chỉ mở ô an toàn vì đã gỡ bom sai chỗ */
      let di = 0;
      for (let v = 0; v < 160 && !(await xem()).xong; v++) {
        n = await nuoc(p);
        const L = n.an.filter((x) => x >= 0);
        if (n.bom.length) {
          await p.evaluate(
            (B) =>
              B.forEach((j) => {
                if (!doMin.s.co[j]) doMin.cam(j);
              }),
            n.bom,
          );
        }
        const i =
          L[0] ??
          (n.bom.length
            ? null
            : await p.evaluate(() => {
                const { s } = doMin;
                return s.mo.findIndex((v, i) => !v && !s.tuong[i] && !s.bom[i]);
              }));
        if (i === null) continue;
        if (await p.evaluate((i) => !!doMin.s.co[i], i)) await p.evaluate((i) => doMin.cam(i), i);
        await o(p, i).click();
        di++;
        if (di === 8) {
          await p.waitForTimeout(500);
          await p.screenshot({ path: `${RA}domin-choi-${k}.png` });
        }
      }
      await p.waitForSelector('.hsk-card');
      await p.waitForTimeout(700);
      await p.screenshot({ path: `${RA}domin-thang-${k}.png` });
      t = await xem();
      const chu = (await p.locator('.hsk-card').innerText()).replace(/\n+/g, ' / ');
      sai(t.con === 0 && t.xong, 'mở hết ô an toàn phải thắng', t.con);
      console.log(k, `màn ${man}, thêm ${di} nước,`, chu.slice(0, 170));
    } catch (e) {
      hong.push(`${k}: ${String(e).split('\n')[0]}`);
      await p.screenshot({ path: `${RA}domin-hong-${k}.png` }).catch(() => 0);
    }
    if (loi.length) hong.push(`${k}: lỗi trang ${loi.slice(0, 3).join(' | ')}`);
    await c.close();
  },
);
function im(k) {
  return k === 'ngang';
}
await b.close();
console.log(hong.length ? `HỎNG ${hong.length}\n${hong.join('\n')}` : 'sạch');
process.exit(hong.length ? 1 : 0);
