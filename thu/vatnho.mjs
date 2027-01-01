// node vatnho.mjs : bướm, chim, cá và ruộng ban đêm. Đếm số con thấy được, kiểm chim bay khi có tay chạm, chụp cận.
import { moTrinhDuyet, moGame, RA } from './trinhduyet.mjs';
const b = await moTrinhDuyet(),
  { page: p, loi, dong } = await moGame(b, { w: 1366, h: 768 }),
  hong = [];
await p.evaluate(async () => {
  const q = window.trai;
  await q.dangDu;
  const S = q.S,
    R = q.R;
  S.gap = true;
  S.story = 9;
  S.stage = 4;
  S.mill = S.mo = true;
  S.weather = 'nang';
  S.order = R.EXTRA[7];
  q.applyStage(false);
  q.bay();
  q.vatNho.caT = 1e9;
  for (let i = 0; i < 30; i++) {
    S.t = 0.35;
    S.weather = 'nang';
    q.step(30);
  }
});
const dem = () =>
  p.evaluate(() => {
    const v = window.trai.vatNho;
    return {
      buom: v.buom.filter((b) => b.co > 0.5).length,
      dau: v.chim.filter((c) => c.k === 'dau').length,
      nut: window.trai.info().calls,
      tg: window.trai.info().triangles,
    };
  });
let n = 0;
while ((await dem()).dau < 2 && n++ < 150)
  await p.evaluate(() => {
    window.trai.S.t = 0.35;
    window.trai.step(20);
  });
const d = await dem();
console.log(JSON.stringify(d));
if (d.buom < 4) hong.push('ít bướm');
if (d.dau < 2) hong.push('chim không xuống');
const [cx, cz] = await p.evaluate(() => {
  const q = window.trai,
    c = q.vatNho.chim.find((o) => o.k === 'dau');
  if (!c) return [0, 0];
  document.querySelector('#hud').style.opacity = 0;
  q.quay(c.x, 0.6, c.z, 9);
  for (let i = 0; i < 40; i++) {
    c.t = 9;
    q.step(1);
  }
  return [c.x, c.z];
});
await p.screenshot({ path: `${RA}vn-chim.jpg`, type: 'jpeg', quality: 86 });
await p.evaluate(() => {
  const q = window.trai,
    b = q.vatNho.buom[0];
  q.quay(b.x, 1, b.z, 8);
  q.step(40);
});
await p.screenshot({ path: `${RA}vn-buom.jpg`, type: 'jpeg', quality: 86 });
await p.evaluate(() => {
  const q = window.trai;
  q.quay(3.6, 0.4, -5.2, 11);
  q.step(40);
  q.vatNho.caT = 0;
  q.step(16);
});
await p.screenshot({ path: `${RA}vn-ca.jpg`, type: 'jpeg', quality: 86 });
const bay = await p.evaluate(
  ([x, z]) => {
    const v = window.trai.vatNho;
    v.duoi(x, z);
    return v.chim.filter((c) => c.k === 'len').length;
  },
  [cx, cz],
);
console.log('chim bay lên', bay);
await p.evaluate(() => {
  const q = window.trai;
  q.thaMay();
  document.querySelector('#hud').style.opacity = 1;
  for (const o of q.S.plots) if (o.crop) o.g = 1;
  for (let i = 0; i < 30; i++) {
    q.S.t = 0.88;
    q.step(15);
  }
});
await p.screenshot({ path: `${RA}vn-dem.jpg`, type: 'jpeg', quality: 86 });
await dong();
await b.close();
hong.push(...loi);
console.log(hong.length ? 'HỎNG\n' + hong.join('\n') : 'sạch');
process.exit(hong.length ? 1 : 0);
