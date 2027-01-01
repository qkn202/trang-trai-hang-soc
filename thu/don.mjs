// node don.mjs : đơn cú chờ thêm và bảng sửa sang, ảnh điện thoại và máy tính.
import { DIA, RA, moTrinhDuyet } from './trinhduyet.mjs';
const b = await moTrinhDuyet(),
  loi = [];
await Promise.all(
  [
    ['dt', 390, 844],
    ['pc', 1280, 720],
    ['ngang', 844, 390],
  ].map(async ([ten, w, h]) => {
    const p = await b.newPage({ viewport: { width: w, height: h }, hasTouch: w < 900 });
    p.on('pageerror', (e) => loi.push(String(e.stack).slice(0, 300)));
    p.on('console', (m) => {
      if (m.type() === 'error' || /chưa tải/.test(m.text())) loi.push(m.text().slice(0, 200));
    });
    await p.goto(DIA + '?cap=5');
    await p.waitForFunction('window.trai?.S && document.querySelector("#boot").classList.contains("gone")', null, {
      timeout: 30000,
    });
    await p.evaluate(() => {
      const { S, R } = trai;
      S.gap = true;
      S.mo = true;
      S.story = R.STORY.length;
      S.stage = 5;
      for (const k in S.kim) S.kim[k] = 0;
      S.order = { ...R.EXTRA[0], need: { banhbi: 19 } };
      S.cho = null;
      R.doCho(S);
      S.cho[0].need = { banhbi: 19 };
      /* đơn đầu chắc chắn chưa đủ hàng thì mới có nút đổi */
      Object.assign(S.bag, {
        lua: 9,
        dau: 9,
        bi: 6,
        sua: 6,
        banh: 6,
        banhbi: 5,
      });
      S.xu = 7340;
      S.nang = { lo: 1, giong: 2 };
    });
    await p.evaluate('trai.dayDu');
    await p.waitForTimeout(700);
    await p.click('#order');
    await p.waitForTimeout(500);
    if (!(await p.locator('#sheet[open]').count())) {
      await p.click('#order');
      await p.waitForTimeout(500);
    }
    await p.screenshot({ path: `${RA}don-${ten}.png` });
    if (await p.locator('[data-doi]').count()) {
      const a = await p.evaluate('JSON.stringify(trai.S.cho)');
      await p.locator('[data-doi="0"]').click();
      /* đơn chính cũng đổi được, ở đây chỉ thử đơn chờ đầu tiên */
      await p.waitForTimeout(400);
      if (a === (await p.evaluate('JSON.stringify(trai.S.cho)')) || (await p.evaluate('trai.R.conDoi(trai.S)')) !== 2)
        loi.push(`${ten}: đổi đơn không ăn`);
      await p.evaluate(() => {
        for (const o of trai.S.cho) for (const k in o.need) trai.S.bag[k] = Math.max(trai.S.bag[k], o.need[k]);
      });
      await p.click('#sheetBody .x');
      await p.waitForTimeout(300);
      await p.click('#order');
      await p.waitForTimeout(400);
    }
    const du = p.locator('[data-cho]:not([disabled])'),
      x0 = await p.evaluate('trai.S.xu');
    if (await du.count()) {
      await du.first().click();
      await p.waitForTimeout(500);
      const x1 = await p.evaluate('trai.S.xu');
      if (x1 <= x0) loi.push(`${ten}: giao đơn chờ không được tiền`);
      await p.screenshot({ path: `${RA}giao-${ten}.png` });
    } else loi.push(`${ten}: không đơn chờ nào đủ hàng`);
    await p.waitForTimeout(200);
    if (await p.locator('#sheet[open]').count()) await p.evaluate(() => document.querySelector('#sheet').close());
    /* giao xong bảng ở lại */
    await p.click('#order');
    await p.waitForTimeout(400);
    await p.locator('#suaSang').scrollIntoViewIfNeeded();
    await p.click('#suaSang');
    await p.waitForTimeout(400);
    await p.screenshot({ path: `${RA}sua-${ten}.png` });
    const n0 = await p.evaluate('JSON.stringify(trai.S.nang)');
    await p.locator('[data-nang]:not([disabled])').first().click();
    await p.waitForTimeout(450);
    await p.click('#traCo');
    /* từ 1.000 Sickle trở lên game hỏi lại */
    await p.waitForTimeout(400);
    if ((await p.evaluate('JSON.stringify(trai.S.nang)')) === n0) loi.push(`${ten}: sửa sang không ăn`);
    await p.click('#sheetBody .x');
    await p.waitForTimeout(900);
    await p.screenshot({ path: `${RA}nang1-${ten}.png` });
    await p.evaluate(() => {
      const { S, R } = trai;
      S.xu = 1e6;
      for (const k in R.NANG) while (R.nangCap(S, k));
      trai.bay();
    });
    if (
      (await p.evaluate(
        () => Object.values(trai.R.NANG).filter((n) => trai.S.do.some((o) => o.k === n.mon)).length,
      )) !== 6
    )
      loi.push(`${ten}: thiếu món sửa sang`);
    await p.waitForTimeout(1200);
    await p.screenshot({ path: `${RA}nang3-${ten}.png` });
    await p.close();
  }),
);
await b.close();
console.log(loi.length ? loi.join('\n') : 'sạch');
process.exit(loi.length ? 1 : 0);
