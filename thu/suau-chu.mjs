// node suau-chu.mjs : chạm nhẹ vào lúa chín thì dạy quét, quét dở mới nói còn nữa, chữ nổi không đè nút đồng hồ. Bảng
// mời trò luôn thấy nút Vào chơi.
import { moTrinhDuyet, moGame, RA } from './trinhduyet.mjs';
let hong = 0;
const la = (t, d, x = '') => {
    hong += !d;
    console.log(`${d ? 'đạt ' : 'SAI '} ${t} ${x}`);
  },
  b = await moTrinhDuyet();
const sua = (p) =>
  p.evaluate(() => {
    const { S, R } = trai;
    S.gap = true;
    S.plots.forEach((q) => Object.assign(q, { crop: 'lua', g: 1, wet: 1, hurt: false }));
    trai.field.plots.forEach((f) => {
      f.cut = null;
    });
    trai.step(6);
  });
for (const [w, h] of [
  [390, 844],
  [320, 568],
  [844, 390],
  [1366, 768],
]) {
  const { page: p, loi, dong } = await moGame(b, { w, h }),
    chu = () =>
      p.evaluate(() => {
        const k = document.querySelector('#kimBtn').getBoundingClientRect();
        return [...document.querySelectorAll('.num')].map((e) => {
          const r = e.getBoundingClientRect();
          return {
            t: e.innerText.replace(/\s+/g, ' ').trim(),
            de: r.left < k.right - 1 && r.right > k.left + 1 && r.top < k.bottom - 1 && r.bottom > k.top + 1,
            trong: r.left >= -10 && r.right <= innerWidth + 10 /* lúc nảy to 1,15 lần được phép lấn mép vài điểm */,
          };
        });
      }),
    xoa = () => p.evaluate(() => document.querySelectorAll('.num').forEach((e) => e.remove()));
  await sua(p);
  const o = await p.evaluate(() => {
    const f = trai.field.plots[0],
      q = (a, c) => trai.toScreen(f.x + a, 0.3, f.z + c);
    return { giua: q(0, 0), a: q(-0.9, 0), c: q(0.9, 0) };
  });
  await p.mouse.move(...o.giua);
  await p.mouse.down();
  await p.waitForTimeout(60);
  await p.mouse.up();
  await p.waitForTimeout(120);
  let L = await chu();
  la(
    `${w}: chạm nhẹ thì dạy quét`,
    L.some((x) => x.t === 'Quét ngón tay qua luống để gặt') && !L.some((x) => /Còn nữa/.test(x.t)),
    JSON.stringify(L.map((x) => x.t)),
  );
  la(`${w}: luống chưa bị gặt`, await p.evaluate(() => trai.S.plots[0].crop === 'lua'));
  await p.waitForTimeout(700);
  await sua(p);
  await xoa();
  await p.mouse.move(...o.a);
  await p.mouse.down();
  await p.mouse.move(...o.c, { steps: 8 });
  await p.mouse.up();
  await p.waitForTimeout(120);
  L = await chu();
  la(
    `${w}: quét dở mới nói còn nữa`,
    L.some((x) => /^Còn nữa/.test(x.t)) && !L.some((x) => /Quét ngón tay/.test(x.t)),
    JSON.stringify(L.map((x) => x.t)),
  );
  /* chữ nổi quanh nút đồng hồ */
  let de = 0,
    ra = 0;
  for (const [dx, dy] of [
    [30, 20],
    [60, 60],
    [90, 40],
    [0, 90],
    [-20, 30],
    [120, 70],
  ]) {
    await xoa();
    await p.waitForTimeout(60);
    await p.evaluate(
      ([dx, dy]) => {
        const k = document.querySelector('#kimBtn').getBoundingClientRect(),
          s = k.left < innerWidth / 2 ? 1 : -1;
        trai.num(k.left + k.width / 2 + dx * s, k.top + dy, 'Quét ngón tay', 'qua luống để gặt');
      },
      [dx, dy],
    );
    for (let i = 0; i < 6; i++) {
      await p.waitForTimeout(110);
      for (const x of await chu()) {
        de += x.de;
        ra += !x.trong;
      }
    }
    await p.waitForTimeout(900);
  }
  la(`${w}: chữ nổi không đè nút đồng hồ, không ra ngoài`, !de && !ra, `đè ${de}, ra ngoài ${ra}`);
  /* bảng mời trò */
  const id = await p.evaluate(async () => {
    const { S, R } = trai;
    S.stage = 5;
    S.story = R.STORY.length;
    for (const k in S.kim) S.kim[k] = 0;
    await trai.dayDu;
    return Object.keys(trai.TRO);
  });
  let xau = [];
  for (const k of id) {
    await p.evaluate((k) => trai.tro.moi(k), k);
    await p.waitForFunction(() => !!document.querySelector('#sheet[open] .moi'), null, { timeout: 8000 });
    await p.evaluate(() =>
      Promise.all(
        document
          .querySelector('#sheet')
          .getAnimations()
          .map((a) => a.finished.catch(() => 0)),
      ),
    );
    await p.waitForTimeout(k === id[0] ? 400 : 60);
    const q = await p.evaluate(async () => {
      const s = document.querySelector('#sheet'),
        g = [...s.querySelectorAll('.go.wide')].at(-1),
        xem = () => {
          const r = g.getBoundingClientRect(),
            v = s.getBoundingClientRect(),
            tr = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
          return r.top >= v.top && r.bottom <= Math.min(v.bottom, innerHeight) + 1 && (tr === g || g.contains(tr));
        };
      const a = xem();
      s.scrollTop = 1e5;
      await new Promise(requestAnimationFrame);
      const c = xem(),
        r = g.getBoundingClientRect(),
        che = [...s.querySelectorAll('#sheetBody .row,#sheetBody p,#sheetBody .plain')].some((e) => {
          const x = e.getBoundingClientRect();
          return x.height && x.top < r.bottom - 2 && x.bottom > r.top + 2;
        });
      s.scrollTop = 0;
      return { a, c, che, cao: s.scrollHeight > s.clientHeight + 2 };
    });
    if (!q.a || !q.c || q.che) xau.push(`${k}${JSON.stringify(q)}`);
    if (k === id[0]) await p.screenshot({ path: `${RA}suau-moi-${w}.png` });
    await p.evaluate(() => document.querySelector('#sheet').close());
  }
  la(`${w}: ${id.length} bảng mời đều thấy nút chính, cuộn hết thì không che chữ`, !xau.length, xau.join());
  la(`${w}: không lỗi`, !loi.filter((x) => !/404/.test(x)).length, loi.join());
  await dong();
}
await b.close();
console.log(hong ? `HỎNG ${hong} chỗ` : 'đạt hết');
process.exit(hong ? 1 : 0);
