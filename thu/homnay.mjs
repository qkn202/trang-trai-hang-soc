// node homnay.mjs [dt|pc] : thao tác thật của Đợt 11 ở nhịp giờ thật, qua trang HPVN giả. Quét tuyết, vun gốc, gặt
// sạch, bảng Hôm nay, lời nhờ sáng, xếp mẻ lò, sạp làng, số bong bóng.
import { DIA, RA, moTrinhDuyet, song } from './trinhduyet.mjs';
const hong = [],
  b = await moTrinhDuyet(),
  GIA = DIA.replace('index.html', 'thu/hpvn.html');
await song(
  [
    ['dt', 390, 844],
    ['pc', 1280, 720],
  ].filter(([k]) => !process.argv[2] || process.argv[2] === k),
  2,
  async ([k, w, h]) => {
    const la = (t, ok, them = '') => {
        if (!ok) hong.push(`${k} ${t} ${typeof them === 'string' ? them : JSON.stringify(them)}`);
      },
      c = await b.newContext({ viewport: { width: w, height: h + 90 }, hasTouch: w < 500 }),
      p = await c.newPage();
    p.setDefaultTimeout(20000);
    p.on('pageerror', (e) => hong.push(k + String(e.stack).slice(0, 300)));
    p.on('console', (q) => {
      if (q.type() === 'error') hong.push(k + q.text().slice(0, 200));
    });
    /* dời lịch của trang tới tuần có tuyết, để không phải đợi mùa Đông thật */
    await p.goto(`${GIA}?mo=0`);
    await p.waitForFunction('window.hpvn');
    const lech = await p.evaluate(() => {
      const R = hpvn.R;
      let n = 0;
      while (
        R.vuThat(R.ngayThat(Date.now() + n * 864e5)) !== 3 ||
        R.vuThat(R.ngayThat(Date.now() + (n + 1) * 864e5)) !== 3
      )
        n++;
      return n * 864e5;
    });
    await c.addInitScript((x) => {
      const D0 = Date,
        N = D0.now.bind(D0);
      window.Date = class extends D0 {
        constructor(...a) {
          if (a.length) super(...a);
          else super(N() + x);
        }
        static now() {
          return N() + x;
        }
      };
    }, lech);
    await p.goto(`${GIA}?mo=0`);
    await p.waitForFunction('window.hpvn');
    await p.evaluate(() => {
      const s = hpvn.sauChuong();
      s.gap = true;
      while (s.story < hpvn.R.MO_DAN.floo) {
        const o = s.order;
        for (const [k, n] of Object.entries(o.need ?? {})) s.bag[k] += n;
        if (o.viec) s.viec = o.viec[1];
        hpvn.R.deliver(s);
      }
      /* đủ các thứ mở dần ở chương hai */
      Object.assign(s.bag, { lua: 80, dau: 40 });
      s.tt = { nhan: {}, moc: 0, deo: '', bm: [], cao: 0 }; /* đã xem thẻ giới thiệu tủ huy chương */
      hpvn.chep(s);
      void hpvn.mo();
    });
    const el = p.locator('iframe').first();
    await el.waitFor();
    const f = await (await el.elementHandle()).contentFrame();
    await f.waitForFunction('window.trai?.S && document.querySelector("#boot").classList.contains("gone")', null, {
      timeout: 40000,
    });
    await p.waitForTimeout(900);
    if (await f.evaluate("document.querySelector('#sheet').open"))
      await f.evaluate("document.querySelector('#sheet').close()");
    let o = await el.boundingBox();
    const chuot = (x, y, t) => p.mouse.move(o.x + x, o.y + y, t),
      nhin = async (x, z) => {
        await f.evaluate(
          ([a, c]) => {
            const v = trai.view;
            v.film = null;
            v.pan.set(a - v.t.x, 0, c - v.t.z);
          },
          [x, z],
        );
        /* máy quay trôi êm tới nơi, đứng hẳn rồi mới đặt tay */
        await f.evaluate(
          () =>
            new Promise((ok) => {
              let c = trai.cam.position.clone(),
                n = 0;
              const xem = () => {
                n = trai.cam.position.distanceTo(c) < 0.0015 ? n + 1 : 0;
                c = trai.cam.position.clone();
                n > 5 ? ok() : requestAnimationFrame(xem);
              };
              xem();
              setTimeout(ok, 12000);
            }),
        );
      };
    const day = async (D) => {
      o = await el.boundingBox();
      /* thanh nút của trang giả đổi số dòng thì khung game xê dịch */
      await chuot(...D[0]);
      await p.mouse.down();
      for (const d of D) await chuot(...d, { steps: 6 });
      await p.mouse.up();
      await p.waitForTimeout(260);
    };
    /* bong bóng: không quá số cho phép */
    await f.evaluate(() => {
      const S = trai.S;
      S.cow.milk = 1;
      S.ga.trung = 2;
      S.oven.ready = 'banh';
      S.vac.ready = 'keo';
    });
    await p.waitForTimeout(500);
    const n = await f.evaluate(() =>
      [...document.querySelectorAll('.pin:not([hidden])')].map((e) => e.getAttribute('aria-label')),
    );
    la('bong bóng vừa phải', n.length <= (w < 760 ? 4 : 6) && n.includes('Lấy sữa'), n);
    /* quét tuyết */
    const luot = [];
    const T = await f.evaluate(() => trai.tuyet.o?.map(([x, , z]) => [x, z]));
    la('có đống tuyết', T?.length === 6, T);
    for (const [x, z] of T ?? []) {
      let a, q;
      const ngam = async () => {
        /* khung game đổi cao thì máy quay dời theo: lượt nào cũng ngắm lại */
        await nhin(x, z);
        [a, q] = await f.evaluate(([x0, z0]) => trai.toScreen(x0, 0.2, z0), [x, z]);
      };
      await ngam();
      for (
        let n = 0, con = await f.evaluate(() => trai.R.conTuyet(trai.S));
        n < 3 && (await f.evaluate(() => trai.R.conTuyet(trai.S))) === con;
        n++
      ) {
        if (n) {
          luot.push(
            `đống ${x | 0},${z | 0} lượt ${n + 1}: ${await f.evaluate(
              ([a, q]) => {
                const e = document.elementFromPoint(a, q);
                return `${e?.id || e?.className} ${e?.closest('button')?.getAttribute('aria-label')} ${trai.view.film ? 'phim' : ''}${trai.dang ?? ''}`;
              },
              [a, q],
            )}`,
          );
          await ngam();
        }
        await day([
          [a, q],
          [a + 16, q + 3],
          [a - 14, q - 3],
          [a + 16, q + 3],
          [a - 14, q - 3],
          [a + 16, q + 3],
          [a - 14, q],
        ]);
      }
    }
    if (luot.length) console.log(k, 'phải kéo lại', luot.join('; '));
    la(
      'quét hết tuyết, có thân người tuyết',
      await f.evaluate(() => trai.R.conTuyet(trai.S) === 0 && trai.S.tuyet.cao === 1),
      await f.evaluate(() => trai.S.tuyet),
    );
    await p.waitForTimeout(700);
    await p.screenshot({ path: `${RA}homnay-tuyet-${k}.png` });
    await p.waitForTimeout(3200);
    /* gặt sạch và vun gốc */
    await f.evaluate(() => {
      trai.S.plots.forEach((q, i) =>
        Object.assign(q, { crop: 'lua', g: i ? 0.3 : 1, wet: 0.9, soil: 2, vun: 0, nuoc: 1 }),
      );
      trai.bay();
    });
    const luong = async (i, dong) => {
      const [x, z] = await f.evaluate((q) => [trai.field.plots[q].x, trai.field.plots[q].z], i);
      await nhin(x, z);
      return f.evaluate(
        ([q, L]) => {
          const F = trai.field.plots[q];
          return L.flatMap(
            (dz, m) =>
              (m % 2 ? [1, -1] : [-1, 1]).map((dx) =>
                trai.toScreen(F.x + dx, 0.2, F.z + dz),
              ) /* chạm lùi vào trong mép: trang giả đổi chiều cao làm khung xê vài điểm */,
          );
        },
        [i, dong],
      );
    };
    let D = await luong(0, [0]);
    await day(D);
    la(
      'quét thiếu thì chưa mất cây và có lời báo',
      await f.evaluate(
        () =>
          trai.S.plots[0].crop === 'lua' &&
          [...document.querySelectorAll('.num')].some((e) => /Còn nữa/.test(e.innerText)),
      ),
    );
    D = await luong(0, [-0.9, -0.45, 0, 0.45, 0.9]);
    await day(D);
    la('quét nốt thì gặt được', await f.evaluate(() => !trai.S.plots[0].crop));
    D = await luong(1, [-0.6, 0, 0.6]);
    const g0 = await f.evaluate(() => trai.S.plots[1].g);
    await day(D);
    la(
      'vun gốc thì cây lớn thêm',
      await f.evaluate((g) => trai.S.plots[1].vun === 1 && trai.S.plots[1].g > g + 0.09, g0),
    );
    await p.screenshot({ path: `${RA}homnay-vun-${k}.png` });
    /* bảng Hôm nay dẫn tới đúng chỗ */
    await f.evaluate(() => {
      trai.thaMay?.();
      trai.R.sangNay(trai.S);
      trai.K.nhanCap(trai.S); /* quà lên cấp hiện trước sổ, nhận trước cho khỏi vướng */
    });
    {
      const t = await f.evaluate(
        () => document.querySelector('#sheet').open && document.querySelector('#sheetBody').innerText.slice(0, 120),
      );
      la('quét ruộng không được mở nhầm bảng', !t, t);
      if (t) await f.evaluate("document.querySelector('#sheet').close()");
    }
    await p.waitForTimeout(200);
    await f.click('#trai');
    await f.waitForSelector('.homNay', { timeout: 6000 }).catch(() => 0);
    la(
      'ba việc và một mục tiêu',
      (await f.locator('.homNay button').count()) === 3 && (await f.locator('.ngan .mua').count()) === 1,
      await f.evaluate(() => document.querySelector('.homNay')?.innerText),
    );
    await p.screenshot({ path: `${RA}homnay-so-${k}.png` });
    await f.click('details[data-ngan=tuan]>summary');
    await f.click('.ngan [data-viec=hoi].mua');
    await p.waitForTimeout(400);
    la('mục tiêu mùa mở bảng hội có sạp', (await f.locator('.sap').count()) === 1);
    await f.locator('[data-sap$=",10"]').first().scrollIntoViewIfNeeded();
    await p.screenshot({ path: `${RA}homnay-sap-${k}.png` });
    const x0 = await f.evaluate(() => trai.S.xu);
    await f.locator('[data-sap$=",10"]').first().click();
    await p.waitForTimeout(300);
    la('góp sạp không ra Sickle', await f.evaluate((x) => trai.S.hoi.sap > 0 && trai.S.xu === x, x0));
    await f.click('#sheetBody .x');
    /* lời nhờ sáng nay */
    await f.evaluate(() => {
      for (const g of ['lon', 'qua'])
        for (const [a, m] of Object.entries(trai.S.sang[g]?.need ?? {})) trai.S.bag[a] += m;
    });
    await p.waitForTimeout(200);
    await f.click('#order');
    await p.waitForTimeout(400);
    la('hai lời nhờ sáng nay', (await f.locator('[data-sang]').count()) === 2);
    await f.locator('[data-sang=qua]').scrollIntoViewIfNeeded();
    await p.waitForTimeout(150);
    await p.screenshot({ path: `${RA}homnay-don-${k}.png` });
    await f.click('[data-sang=qua]');
    await p.waitForTimeout(300);
    la('đổi đồ xong thì mất khỏi bảng', await f.evaluate(() => !trai.S.sang.qua));
    /* xếp mẻ */
    await f.evaluate(() => {
      Object.assign(trai.S.oven, { kind: null, p: 0, ready: null, cho: [], xong: [] });
      trai.S.bag.lua = 40;
      trai.S.vac.ready = null;
      /* bong bóng của vạc đứng sát lò, lấy trước cho khỏi che */
      trai.thaMay?.();
    });
    await p.waitForTimeout(500);
    {
      await nhin(...(await f.evaluate(() => [trai.SPOT.oven.x, trai.SPOT.oven.z])));
      const [x, y] = await f.evaluate(() => trai.toScreen(trai.SPOT.oven.x, 0.9, trai.SPOT.oven.z));
      o = await el.boundingBox();
      await p.screenshot({ path: `${RA}homnay-lo-${k}.png` });
      await p.mouse.click(o.x + x, o.y + y);
      await p.waitForTimeout(450);
      const mo = await f.locator('[data-k=banh]').count();
      la(
        'mở được bảng lò',
        mo === 1,
        await f.evaluate(() => document.querySelector('#sheetBody')?.innerText.slice(0, 80)),
      );
      if (mo) {
        for (let i = 0; i < 3; i++)
          if (
            await f.evaluate(
              () => document.querySelector('#sheet').open && !document.querySelector('[data-k=banh]').disabled,
            )
          ) {
            await f.click('[data-k=banh]');
            await p.waitForTimeout(220);
          }
        la(
          'xếp được ba mẻ',
          await f.evaluate(() => trai.R.meLo(trai.S, 'oven') >= 3),
          await f.evaluate(() => trai.S.oven),
        );
      }
    }
    await c.close();
  },
);
await b.close();
console.log(hong.length ? `HỎNG ${hong.length}\n${hong.join('\n')}` : 'đạt cả');
process.exit(hong.length ? 1 : 0);
