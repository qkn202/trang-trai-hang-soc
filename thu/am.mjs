// node am.mjs : nhạc thật có phát không, đổi bài theo giờ, mưa, cảnh, trò; ba mức âm thanh. Đo bằng AnalyserNode.
import { DIA, moTrinhDuyet } from './trinhduyet.mjs';
const loi = [],
  b = await moTrinhDuyet(),
  p = await b.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });
p.on('pageerror', (e) => loi.push(String(e.stack).slice(0, 300)));
p.on('console', (q) => {
  if (q.type() === 'error' || /nhạc không/.test(q.text())) loi.push(q.text().slice(0, 200));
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
  for (const x in S.kim) S.kim[x] = 0;
  S.order = { ...R.EXTRA[0], need: { bi: 99 } };
  S.vat = { ngay: S.day, nghe: [], vong: [] };
  S.weather = 'nang';
  S.t = 0.4;
  trai.applyStage(false);
  trai.bay();
});
await p.waitForTimeout(300);
if (await p.evaluate(() => document.body.classList.contains('canh'))) await p.click('#qua');
await p.waitForTimeout(600);
const N = () =>
  p.evaluate(() => {
    const n = trai.snd.nhac;
    return { tt: trai.snd.c?.state, loai: n.loai, bai: n.dangPhat?.ten ?? null, nen: n.nen, phatN: !!n.phatN };
  });
/** Đo độ to trung bình trong 1,2 giây. */
const DO = () =>
  p.evaluate(async () => {
    const s = trai.snd,
      a = (s.doA ??= (() => {
        const x = s.c.createAnalyser();
        x.fftSize = 4096;
        s.out.connect(x);
        return x;
      })()),
      d = new Float32Array(4096);
    let t = 0,
      dinh = 0;
    for (let i = 0; i < 12; i++) {
      await new Promise((ok) => setTimeout(ok, 100));
      a.getFloatTimeDomainData(d);
      let q = 0;
      for (const v of d) {
        q += v * v;
        dinh = Math.max(dinh, Math.abs(v));
      }
      t += q / d.length;
    }
    return [+(10 * Math.log10(t / 12 + 1e-12)).toFixed(1), +dinh.toFixed(2)];
  });
const xem = async (ten, dung) => {
  const n = await N(),
    d = await DO();
  console.log(ten.padEnd(16), JSON.stringify(n), `độ to ${d[0]} dB, đỉnh ${d[1]}`);
  if (!dung(n)) loi.push(`${ten}: sai bài ${JSON.stringify(n)}`);
  return d;
};
await p.mouse.click(200, 400);
await p.waitForTimeout(3500);
const d1 = await xem('ban ngày', (n) => n.loai === 'ngay' && n.bai === 'sang' && n.nen === 'nngay' && n.phatN);
if (d1[0] < -45) loi.push('ban ngày không nghe thấy gì');
await p.evaluate(() => {
  trai.S.weather = 'mua';
});
await p.waitForTimeout(5000);
await xem('mưa', (n) => n.bai === 'mua' && n.nen === 'nmua');
await p.evaluate(() => {
  trai.S.weather = 'nang';
  trai.S.t = 0.86;
});
await p.waitForTimeout(5000);
await xem('đêm', (n) => n.loai === 'dem' && n.bai === 'toi' && n.nen === 'ndem');
await p.evaluate(() => {
  trai.S.t = 0.4;
  trai.S.story = trai.R.STORY.length - 1;
  trai.S.order = trai.R.STORY.at(-1);
  trai.dien('sinhnhat');
  trai.S.story = trai.R.STORY.length; /* giao xong việc cuối thì truyện đã sang mốc này, bảng hết chương mới mở */
});
await p
  .waitForFunction('trai.snd.nhac.dangPhat?.ten === "hoi"', null, { timeout: 40000 })
  .catch(() => loi.push('tiệc không có nhạc hội'));
await p.waitForTimeout(600);
await xem('tiệc', (n) => n.bai === 'hoi');
await p.click('#qua');
await p.waitForFunction('!document.body.classList.contains("canh")', null, { timeout: 20000 });
await p
  .locator('#sheet .go')
  .click({ timeout: 6000 })
  .catch(() => loi.push('không thấy bảng hết chương'));
await p.waitForTimeout(4500);
await xem('sau cảnh', (n) => ['ngay', 'dem'].includes(n.loai));
for (const [m, dk] of [
  [1, (a) => a[0] < -30],
  [0, (a) => a[0] < -70],
  [2, (a) => a[0] > -60],
]) {
  await p.keyboard.press('m');
  await p.waitForTimeout(900);
  const d = await DO();
  console.log(`mức ${m}:`, await p.evaluate('trai.snd.muc'), `${d[0]} dB`);
  if ((await p.evaluate('trai.snd.muc')) !== m || !dk(d)) loi.push(`mức ${m} sai: ${d}`);
}
await b.close();
console.log(loi.length ? loi.join('\n') : 'sạch');
process.exit(loi.length ? 1 : 0);
