// node gan.mjs : chụp gần giá đồng hồ cát, ban ngày và ban đêm.
import { moTrinhDuyet, moGame, RA } from './trinhduyet.mjs';
import { mkdirSync } from 'node:fs';
const b = await moTrinhDuyet();
mkdirSync(RA + 'cup', { recursive: true });
const { page: p, loi, dong } = await moGame(b, { w: 900, h: 700, q: '?canh=0' });
await p.evaluate(async () => {
  const { S, R } = trai;
  await trai.dayDu;
  for (let i = 0; i < R.STORY.length; i++) {
    S.story = i;
    S.order = R.STORY[i];
    for (const [g, q] of Object.entries(S.order.need ?? {})) S.bag[g] = q;
    if (S.order.viec) S.viec = S.order.viec[1];
    R.deliver(S);
  }
  trai.applyStage(false);
  S.mo = true;
  R.dungCup(S);
  trai.bay();
  await trai.layCup(true);
  S.t = 0.3;
  const o = S.do.find((q) => q.k === 'cupnha'),
    [x, z] = R.center(R.ITEMS.cupnha, o);
  trai.quay?.(x, 0.95, z + 0.1, 5.4);
});
await p.waitForTimeout(2200);
await p.screenshot({ path: RA + 'cup/gan-ngay.jpg', type: 'jpeg', quality: 88 });
await p.evaluate(() => {
  trai.S.t = 0.86;
});
await p.waitForTimeout(1200);
await p.screenshot({ path: RA + 'cup/gan-dem.jpg', type: 'jpeg', quality: 88 });
console.log(loi.join('\n') || 'sạch lỗi');
await dong();
await b.close();
