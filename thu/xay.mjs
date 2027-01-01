// node xay.mjs : xây tự do và nét đũa bằng thao tác thật, ở khung điện thoại và máy tính.
import { moTrinhDuyet, moGame, song, RA } from './trinhduyet.mjs';
import { mkdirSync } from 'node:fs';
const b = await moTrinhDuyet();
mkdirSync(RA + 'xay', { recursive: true });
await song(
  [
    ['dt', 390, 844],
    ['pc', 1280, 720],
  ],
  2,
  async ([ten, w, h]) => {
    const { page: p, loi, dong } = await moGame(b, { w, h, q: '?canh=0' }),
      log = [];
    let n = 0;
    const chup = (t) =>
        p.screenshot({ path: `${RA}xay/${ten}-${String(n++).padStart(2, '0')}-${t}.jpg`, type: 'jpeg', quality: 80 }),
      st = (e) => p.evaluate(e);
    await st(() => {
      const S = trai.S;
      for (const i of [0, 1, 2]) {
        S.story = i;
        S.order = trai.R.STORY[i];
        for (const [g, q] of Object.entries(S.order.need ?? {})) S.bag[g] = q;
        if (S.order.viec) S.viec = S.order.viec[1];
        trai.R.deliver(S);
      }
      S.gap = true;
      S.kim.molly = 0;
      S.xu = 300;
      S.t = 0.3;
      trai.applyStage(false);
      trai.bay();
    });
    await p.waitForTimeout(700);
    const xu = () => st('trai.S.xu'),
      mon = () => st('trai.S.do.length');
    await p.click('#xay');
    await p.waitForTimeout(500);
    await chup('mo');
    // hàng rào: bấm món, kéo bóng mờ, xoay, đặt ba đoạn liền
    const xu0 = await xu(),
      m0 = await mon();
    await p.click('[data-mon=rao]');
    await p.waitForTimeout(450);
    await chup('rao');
    const bong = () => st(() => trai.toScreen(trai.xay.cam.x, 0.3, trai.xay.cam.z));
    let a = await bong();
    await p.mouse.move(...a);
    await p.mouse.down();
    await p.mouse.move(a[0] + 70, a[1] + 40, { steps: 8 });
    await p.mouse.up();
    await p.waitForTimeout(350);
    const c = await bong();
    log.push(`kéo bóng mờ: dời ${Math.round(c[0] - a[0])},${Math.round(c[1] - a[1])} px (tay kéo 70,40)`);
    await chup('keo');
    for (let i = 0; i < 3; i++) {
      if (await st('trai.xay.cam?.ok')) await p.click('[data-v=dat]');
      await p.waitForTimeout(200);
    }
    log.push(`rào: thêm ${(await mon()) - m0} món, tốn ${xu0 - (await xu())} Sickle`);
    await p.waitForTimeout(500);
    await chup('rao3');
    if (await st('!!trai.xay.cam')) await p.click('[data-v=huy]');
    // vướng: kéo giếng lên nhà
    await p.click('[data-mon=gieng]');
    await p.waitForTimeout(400);
    a = await bong();
    const nha = await st(() => trai.toScreen(-3.1, 0.3, -2.7));
    await p.mouse.move(...a);
    await p.mouse.down();
    await p.mouse.move(...nha, { steps: 8 });
    await p.mouse.up();
    await p.waitForTimeout(350);
    log.push(`đè lên lò: ${(await st('trai.xay.cam.ok')) ? 'CHO ĐẶT (sai)' : 'bị chặn (đúng)'}`);
    await chup('vuong');
    await p.click('[data-v=huy]');
    // dời lò bánh
    const lo0 = await st(() => {
        const o = trai.S.do.find((q) => q.k === 'lo');
        return [o.i, o.j];
      }),
      L = await st(() => trai.toScreen(-3.1, 0.5, -2.7));
    await p.mouse.click(...L);
    await p.waitForTimeout(350);
    const cam = await st('trai.xay.cam?.k');
    a = await bong().catch(() => null);
    if (a) {
      await p.mouse.move(...a);
      await p.mouse.down();
      const T = await st(() => {
        const c = trai.xay.cam,
          R = trai.R;
        let best = null,
          bd = 1e9;
        for (let i = -10; i < 10; i++)
          for (let j = -10; j < 10; j++) {
            const o = { i, j, r: 0 },
              d = Math.hypot(i - c.o.i, j - c.o.j);
            if (d > 3 && d < bd && R.canPut(trai.S, 'lo', o, c.ref)) {
              bd = d;
              best = o;
            }
          }
        const [x, z] = R.center(R.ITEMS.lo, best);
        return trai.toScreen(x, 0.3, z);
      });
      await p.mouse.move((a[0] + T[0]) / 2, (a[1] + T[1]) / 2, { steps: 5 });
      await chup('dang-keo');
      await p.mouse.move(...T, { steps: 6 });
      await p.mouse.up();
      await p.waitForTimeout(400);
      await chup('doi-lo');
      if (await st('trai.xay.cam.ok')) await p.click('[data-v=dat]');
      else await p.click('[data-v=huy]');
      await p.waitForTimeout(600);
    }
    log.push(
      `chạm lò: nhấc ${cam}; ô ${lo0} -> ${await st(() => {
        const o = trai.S.do.find((q) => q.k === 'lo');
        return [o.i, o.j];
      })}`,
    );
    await chup('lo-moi');
    await p.click('#xongXay');
    await p.waitForTimeout(500);
    log.push(`thoát xây: ${(await st('document.body.className')) || 'xong'}`);
    await chup('xong');
    // nét đũa
    await st(() => {
      trai.S.phep.hoc = true;
      trai.S.phep.ngay = 0;
    });
    await p.waitForTimeout(150);
    await p.click('#dua');
    await p.waitForTimeout(700);
    await chup('phep');
    const ve = async (r, d) => {
      const x = w / 2,
        y = h * 0.42;
      await p.mouse.move(x, y - r);
      await p.mouse.down();
      for (let i = 1; i <= 26; i++) {
        const t = (i / 26) * Math.PI * 2;
        await p.mouse.move(x + Math.sin(t) * r, y - Math.cos(t) * r);
      }
      for (let i = 1; i <= 12; i++) await p.mouse.move(x, y - r + (i / 12) * d);
      if (r > 60) await chup('net');
      await p.mouse.up();
      await p.waitForTimeout(500);
    };
    await p.mouse.move(w * 0.3, h * 0.5);
    await p.mouse.down();
    await p.mouse.move(w * 0.7, h * 0.52, { steps: 10 });
    await p.mouse.up();
    await p.waitForTimeout(500);
    log.push(
      `gạch ngang: ${(await st('trai.mua.on')) ? 'RA MƯA (sai)' : 'không ăn (đúng)'}, "${await st("document.querySelector('#phepLoi').textContent")}"`,
    );
    await ve(85, 300);
    await p.waitForTimeout(1300);
    await chup('mua');
    await p.waitForTimeout(2600);
    await chup('cau-vong');
    log.push(
      `vẽ đúng: mưa=${await st('trai.mua.on')}, luống ướt ${await st('trai.S.plots.filter((q) => q.wet > 0.5).length')}/${await st('trai.S.plots.length')}`,
    );
    console.log(`== ${ten}\n${log.join('\n')}\n${loi.length ? 'LỖI ' + loi.join('\n') : 'sạch lỗi'}`);
    await dong();
  },
);
await b.close();
