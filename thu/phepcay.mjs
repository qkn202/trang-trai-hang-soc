// node phepcay.mjs : cây phép, trứng, táo, vạc. Bày mọi giai đoạn của ba cây, gặt thật bằng chuột, chạm chuồng gà, cây
// táo, vạc, mở bảng.
import { boQua, DIA, dungMay, RA, moTrinhDuyet, song } from './trinhduyet.mjs';
const loi = [],
  la = (t, ok, them = '') => {
    if (!ok) loi.push(`${t} ${them}`);
  },
  b = await moTrinhDuyet();
await song(
  [
    ['dt', 390, 844],
    ['pc', 1280, 720],
    ['nho', 320, 568],
    ['ngang', 844, 390],
  ].filter(([k]) => !process.argv[2] || process.argv[2] === k),
  2,
  async ([k, w, h]) => {
    const p = await b.newPage({ viewport: { width: w, height: h }, hasTouch: w < 900 });
    p.on('pageerror', (e) => loi.push(k + String(e.stack).slice(0, 400)));
    p.on('console', (q) => {
      if (q.type() === 'error' || /chưa tải/.test(q.text())) loi.push(k + q.text().slice(0, 300));
    });
    await p.goto(DIA + '?cap=5');
    await p.waitForFunction('window.trai?.S && document.querySelector("#boot").classList.contains("gone")', null, {
      timeout: 30000,
    });
    await p.evaluate(() => {
      const { S, R } = trai;
      S.gap = true;
      S.mo = true;
      S.can = {};
      S.story = R.STORY.length;
      S.stage = 5;
      for (const x in S.kim) S.kim[x] = 0;
      S.order = { ...R.EXTRA[0], need: { sup: 9, keo: 3 } };
      S.stats.harvests = 9;
      S.tt = { nhan: {}, moc: 0, deo: '', bm: [], cao: 0 }; /* đã xem thẻ giới thiệu tủ huy chương */
      S.cho = null;
      R.doCho(S);
      R.dungVac(S);
      S.vat = { ngay: S.day, nghe: [], vong: [] };
      for (const x in S.bag) S.bag[x] = 7;
      S.dem = { ...S.dem, keo: 22, nuoc: 4 };
      const C = ['man', 'ken', 'nhay', 'man', 'ken', 'nhay'],
        G = [1, 1, 1, 0.35, 0.6, 0.7];
      S.plots.forEach((q, i) => Object.assign(q, { crop: C[i], g: G[i], wet: 0.8, soil: 2 }));
      trai.applyStage(false);
      trai.bay();
      S.t = 0.4;
    });
    await p.evaluate('trai.dayDu');
    await p.waitForTimeout(400);
    await boQua(p);
    await p.waitForTimeout(1200);
    await p.screenshot({ path: `${RA}phepcay-${k}-0.png` });
    await p.evaluate(() => {
      const f = trai.field.plots;
      trai.quay(f[1].x - 1.2, 0.4, f[1].z + 1.2, 15);
    });
    await p.waitForTimeout(1500);
    await p.screenshot({ path: `${RA}phepcay-${k}-1.png` });
    /* gặt thật: quét chuột qua ba luống chín */
    for (const i of [0, 1, 2]) {
      await p.evaluate((q) => {
        const f = trai.field.plots[q];
        trai.quay(f.x, 0.3, f.z, 15);
      }, i);
      await p.waitForTimeout(900);
      await p.evaluate(() => {
        trai.view.film = null;
      });
      await p.waitForTimeout(250);
      const D = await p.evaluate((q) => {
        const f = trai.field.plots[q],
          L = [];
        for (const dz of [-0.9, -0.3, 0.3, 0.9])
          for (const dx of Math.round(dz * 10) % 2 ? [-1.2, 1.2] : [1.2, -1.2])
            L.push(trai.toScreen(f.x + dx, 0.2, f.z + dz));
        return L;
      }, i);
      await p.mouse.move(...D[0]);
      await p.mouse.down();
      for (const [n, d] of D.entries()) {
        await p.mouse.move(...d, { steps: 6 });
        if (n === 3) {
          await p.waitForTimeout(120);
          await p.screenshot({ path: `${RA}phepcay-${k}-gat${i}.png` });
        }
      }
      await p.mouse.up();
      await p.waitForTimeout(500);
    }
    la(
      `${k} gặt được cả ba`,
      await p.evaluate(() => ['man', 'ken', 'nhay'].every((c) => trai.S.dem[c] >= 1)),
      await p.evaluate(() => JSON.stringify(trai.S.dem)),
    );
    await p.evaluate(() => {
      trai.thaMay();
      trai.S.ga.trung = 2;
    });
    await p.waitForTimeout(900);
    const bam = async (ten) => {
      const q = p.locator(`.pin[aria-label="${ten}"]`);
      await q.waitFor({ state: 'visible', timeout: 5000 }).catch(() => loi.push(`${k} không thấy ${ten}`));
      if (await q.isVisible().catch(() => false)) await q.dispatchEvent('click');
      await p.waitForTimeout(500);
    };
    await p.screenshot({ path: `${RA}phepcay-${k}-2.png` });
    const tr = await p.evaluate(() => [trai.S.bag.trung, trai.S.bag.tao]);
    await bam('Nhặt trứng');
    await bam('Hái táo');
    const sau = await p.evaluate(() => [trai.S.bag.trung, trai.S.bag.tao]);
    la(`${k} nhặt trứng, hái táo`, sau[0] === tr[0] + 2 && sau[1] === tr[1] + 2, `${tr} ${sau}`);
    await p.evaluate(() => {
      trai.quay(trai.SPOT.vac.x + 0.4, 0.8, trai.SPOT.vac.z, 13);
    });
    await p.waitForTimeout(1300);
    await p.screenshot({ path: `${RA}phepcay-${k}-vac.png` });
    await p.evaluate(() => trai.thaMay());
    await p.waitForTimeout(400);
    await dungMay(p);
    /* bong bóng có thể đang đứng trên vạc: chạm vào chỗ vạc còn hở, như người chơi */
    const [vx, vy] = await p.evaluate(() => {
      for (const q of trai.folk.all)
        if (Math.hypot(q.x - trai.SPOT.vac.x, q.z - trai.SPOT.vac.z) < 2.6) {
          q.way = null;
          q.x += 5;
        }
      /* người đi ngang đứng trúng chỗ bấm thì bấm trúng người, đúng luật */
      const [x, y] = trai.toScreen(trai.SPOT.vac.x, 0.7, trai.SPOT.vac.z);
      return (
        [
          [0, 0],
          [0, 16],
          [16, 8],
          [-16, 8],
          [0, 28],
          [28, 10],
          [-28, 10],
          [34, 0],
          [-34, 0],
        ]
          .map(([a, b]) => [x + a, y + b])
          .find(([a, b]) => document.elementFromPoint(a, b)?.id === 'view') ?? [x, y]
      );
    });
    const duoi = await p.evaluate(
      ([x, y]) => {
        const e = document.elementFromPoint(x, y);
        return `${e?.id} ${e?.closest('button')?.getAttribute('aria-label')} ${Math.round(x)},${Math.round(y)} phim ${!!window.trai.view.film}`;
      },
      [vx, vy],
    );
    await p.mouse.click(vx, vy);
    await p.waitForTimeout(700);
    la(`${k} mở bảng vạc`, await p.locator('[data-k=keo]').count(), duoi);
    await p.screenshot({ path: `${RA}phepcay-${k}-bang.png` });
    if (!(await p.locator('[data-k=keo]').count())) return void (await p.close());
    await p.locator('[data-k=keo]').click();
    await p.waitForTimeout(400);
    la(`${k} đang nấu`, await p.evaluate(() => trai.S.vac.kind === 'keo'));
    await p.evaluate(() => {
      document.querySelector('#sheet').close();
      /* bảng mở lại để xếp thêm mẻ, đóng đi mới thấy bong bóng */
      trai.S.vac.p = 0.999;
    });
    await p.waitForTimeout(500);
    await bam('Lấy món trong vạc');
    la(`${k} lấy kẹo`, await p.evaluate(() => trai.S.dem.keo === 23));
    await p.close();
  },
);
await b.close();
console.log(loi.length ? loi.join('\n') : 'sạch');
process.exit(loi.length ? 1 : 0);
