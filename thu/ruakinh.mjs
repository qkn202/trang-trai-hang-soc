// node ruakinh.mjs : chụp gần ô kính chín cánh ban ngày và ban đêm.
import { moTrinhDuyet, moGame, RA } from './trinhduyet.mjs';
const b = await moTrinhDuyet();
const { page: p, loi, dong } = await moGame(b, { w: 900, h: 800, q: '?canh=0' });
await p.evaluate(async () => {
  const { S } = trai;
  await trai.dayDu;
  S.story = 12;
  S.stage = 5;
  for (const k in S.kim) S.kim[k] = 0;
  trai.applyStage(false);
  S.t = 0.35;
  document.querySelector('#hud').style.opacity = 0;
  trai.quay(0.6, 4.6, -9.6, 14);
});
await p.waitForTimeout(2300);
await p.screenshot({ path: RA + 'rua-ngay.jpg', type: 'jpeg', quality: 86 });
await p.evaluate(() => {
  trai.S.t = 0.86;
});
await p.waitForTimeout(1300);
await p.screenshot({ path: RA + 'rua-dem.jpg', type: 'jpeg', quality: 86 });
console.log(loi.join('\n') || 'sạch lỗi');
await dong();
await b.close();
