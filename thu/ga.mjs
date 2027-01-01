// node ga.mjs : chụp gần đàn gà lúc mổ thóc và lúc đi, cú đậu và cú bay, thần lùn chạy và bị ném.
import { moTrinhDuyet, moGame, RA } from './trinhduyet.mjs';
import { mkdirSync, rmSync } from 'node:fs';
const K = RA + 'ga';
rmSync(K, { recursive: true, force: true });
mkdirSync(K, { recursive: true });
const b = await moTrinhDuyet(),
  { page: p, loi } = await moGame(b, { w: 900, h: 700, dpr: 2 });
await p.evaluate(() => {
  const T = trai,
    S = T.S;
  S.stage = 2;
  S.t = 0.3;
  S.gap = true;
  T.applyStage(false);
  T.view.zoom = 2.3;
  T.view.pan.set(-5, 0, -1.5);
  document.querySelector('#hud').style.opacity = 0;
  T.step(120);
});
for (let i = 0; i < 8; i++) {
  await p.evaluate(() => trai.step(9));
  await p.screenshot({
    path: `${K}/${i}.jpg`,
    type: 'jpeg',
    quality: 82,
    clip: { x: 200, y: 120, width: 500, height: 400 },
  });
}
console.log(loi.length ? loi : 'sạch lỗi');
await b.close();
