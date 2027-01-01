// node buoc.mjs : chụp 8 khung liên tiếp của một nhịp đi, để soi dáng bước của Ron và bác Arthur.
import { moTrinhDuyet, moGame, RA } from './trinhduyet.mjs';
import { mkdirSync, rmSync } from 'node:fs';
rmSync(RA + 'buoc', { recursive: true, force: true });
mkdirSync(RA + 'buoc', { recursive: true });
const b = await moTrinhDuyet(),
  { page: p, loi } = await moGame(b, { w: 900, h: 700, dpr: 2 });
await p.evaluate(() => {
  const T = trai,
    S = T.S;
  S.stage = 3;
  S.t = 0.3;
  S.gap = true;
  T.applyStage(false);
  T.view.zoom = 2.3;
  T.view.pan.set(-4, 0, -4.4);
  T.lun.k = 'an';
  T.lun.t = 99;
  document.querySelector('#hud').style.opacity = 0;
  T.folk.hien('ron', -5, -5.4);
  T.folk.hien('arthur', -6, -4.8);
  T.step(30);
  T.folk.di('ron', -2.4, -5.2, 1.5);
  T.folk.di('arthur', -3.4, -4.6, 1.5);
  T.step(6);
});
for (let i = 0; i < 8; i++) {
  await p.evaluate(() => trai.step(3));
  const [x, y] = await p.evaluate(() => {
    const r = trai.folk.by.ron;
    return trai.toScreen(r.x - 0.7, 1, r.z + 0.5);
  });
  await p.screenshot({
    path: `${RA}buoc/${i}.jpg`,
    type: 'jpeg',
    quality: 85,
    clip: { x: Math.max(0, x - 130), y: Math.max(0, y - 100), width: 260, height: 200 },
  });
}
console.log(loi.length ? loi : 'sạch lỗi');
await b.close();
