// node suau-lo.mjs : bảng lò, vạc, ghế đan đang mở thì dòng giờ tự chạy, mẻ xong thì bảng tự đổi, không mất chỗ đang
// cuộn. Lời báo ngoài bảng có tên người nói.
import { moTrinhDuyet, moGame } from './trinhduyet.mjs';
let hong = 0;
const la = (t, d, x = '') => {
    hong += !d;
    console.log(`${d ? 'đạt ' : 'SAI '} ${t} ${x}`);
  },
  b = await moTrinhDuyet();
for (const [w, h] of [
  [390, 844],
  [844, 390],
]) {
  const { page: p, loi, dong } = await moGame(b, { w, h }),
    chu = () => p.evaluate(() => document.querySelector('#sheetBody [data-lo], #sheetBody p')?.textContent ?? '');
  await p.evaluate(() => {
    const { S, R } = trai;
    S.gap = S.mo = true;
    S.phep.hoc = true;
    S.stage = 5;
    S.story = R.STORY.length;
    for (const k in S.kim) S.kim[k] = 0;
    for (const k in S.bag) S.bag[k] = 40;
    S.khu = ['doi'];
    R.dungVac(S);
    R.dungCuu(S);
    S.order = { who: 'molly', need: { sua: 99 }, say: 'thử' };
    trai.bay();
    trai.step(3);
  });
  for (const [o, mon] of [
    ['oven', 'banh'],
    ['vac', 'keo'],
    ['que', 'aolen'],
  ]) {
    await p.evaluate(
      ([o, mon]) => {
        trai.R.bake(trai.S, mon);
        trai.moLo(o);
        trai.step(5);
      },
      [o, mon],
    );
    const a = await chu();
    await p.evaluate(() => {
      document.querySelector('#sheet').scrollTop = 60;
      const e = document.querySelector('#sheetBody [data-k]:not([disabled])');
      e?.focus({ preventScroll: true });
      window.__cuon = document.querySelector('#sheet').scrollTop;
      window.__dau = document.querySelector('#sheetBody h2');
    });
    await p.evaluate(() => {
      /* nhịp giờ thật: bảng mở mà trại vẫn chạy (bản công khai thì đứng giờ khi mở bảng) */
      for (let i = 0; i < 25; i++) {
        trai.R.tick(trai.S, 0.1);
        trai.step(3);
      }
    });
    const c = await chu(),
      y = await p.evaluate(() => [
        document.querySelector('#sheet').scrollTop === window.__cuon,
        document.querySelector('#sheetBody h2') === window.__dau,
      ]);
    la(`${w} ${o}: giờ tự chạy`, /còn .*\d/.test(a) && a !== c, `"${a.slice(0, 40)}" rồi "${c.slice(0, 40)}"`);
    la(`${w} ${o}: chỉ đổi dòng giờ, không vẽ lại cả bảng`, y[0] && y[1]);
    const k = await p.evaluate(() => document.activeElement?.dataset?.k ?? '');
    await p.evaluate((o) => {
      for (let i = 0; i < 4000 && trai.S[o].kind; i++) {
        trai.R.tick(trai.S, 0.5);
        trai.step(1);
      }
      trai.step(20);
    }, o);
    const d = await p.evaluate(() => ({
      chu:
        document.querySelector('#sheetBody [data-lo]')?.textContent ??
        document.querySelector('#sheetBody p').textContent,
      lay: !!document.querySelector('#sheetBody [data-lay]'),
      cuon: ((q) => Math.abs(q.scrollTop - Math.min(window.__cuon, q.scrollHeight - q.clientHeight)) < 2)(
        document.querySelector('#sheet'),
      ),
      so: [document.querySelector('#sheet').scrollTop, window.__cuon],
      k: document.activeElement?.dataset?.k ?? '',
      mo: document.querySelector('#sheet').open,
    }));
    la(`${w} ${o}: mẻ xong thì bảng tự đổi`, d.mo && /^Xong rồi: /.test(d.chu) && d.lay, d.chu.slice(0, 50));
    la(`${w} ${o}: giữ chỗ cuộn và nút đang chọn`, d.cuon && d.k === k, `${d.so} ${k} ${d.k}`);
    if (!d.lay) {
      await p.evaluate(() => document.querySelector('#sheet').close());
      continue;
    }
    const n = await p.evaluate((m) => trai.S.bag[m], mon);
    await p.click('#sheetBody [data-lay]');
    la(
      `${w} ${o}: bấm Lấy ra là lấy được`,
      (await p.evaluate(([m, o]) => [trai.S.bag[m], trai.S[o].ready], [mon, o])).join() === `${n + 1},` ||
        (await p.evaluate((m) => trai.S.bag[m], mon)) > n,
    );
    await p.evaluate(() => {
      document.querySelector('#sheet').open && document.querySelector('#sheet').close();
    });
  }
  la(`${w}: không lỗi`, !loi.filter((x) => !/404/.test(x)).length, loi.join());
  await dong();
}
{
  /* bác Molly cho phân bón */
  const { page: p, dong } = await moGame(b, { q: '?dung=1' });
  await p.evaluate(() => {
    const { S, R } = trai;
    S.gap = true;
    while (S.story < 1) {
      for (const [k, q] of Object.entries(S.order.need)) S.bag[k] += q;
      R.deliver(S);
    }
    window.__loi = [];
    const h = document.querySelector('#hint');
    new MutationObserver(() => window.__loi.push(h.textContent)).observe(h, {
      childList: true,
      characterData: true,
      subtree: true,
    });
  });
  let t = '';
  for (let i = 0; i < 12 && !t; i++) {
    await p.evaluate(() => {
      const { S } = trai;
      if (trai.dang) return;
      for (const [k, q] of Object.entries(S.order.need ?? {})) S.bag[k] = Math.max(S.bag[k] ?? 0, q);
      if (S.order.viec) S.viec = S.order.viec[1];
      trai.give();
    });
    for (let j = 0; j < 6; j++) {
      await p.evaluate(() => {
        trai.step(20, 0.05);
        if (document.body.classList.contains('canh')) document.querySelector('#qua').click();
        if (document.querySelector('#dongho').open) document.querySelector('#dongho').close();
      });
      await p.waitForTimeout(120);
    }
    t = (await p.evaluate(() => window.__loi)).find((x) => /bao phân bón/.test(x)) ?? '';
  }
  la('lời cho phân bón là câu trọn', /^Bác Molly cho cháu \d+ bao phân bón\. /.test(t), t);
  await dong();
}
await b.close();
console.log(hong ? `HỎNG ${hong} chỗ` : 'đạt hết');
process.exit(hong ? 1 : 0);
