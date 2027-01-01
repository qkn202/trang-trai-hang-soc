// node toan.mjs [story] [tên ảnh] : chụp toàn sân nhà ở một mốc truyện, ngày và đêm, để xem chỗ đứng của từng người.
import { moTrinhDuyet, moGame, RA } from './trinhduyet.mjs';
const b = await moTrinhDuyet(),
  n = +(process.argv[2] ?? 6),
  ten = process.argv[3] ?? 'toan';
const { page: p, loi, dong } = await moGame(b, { w: 1400, h: 900, q: '?canh=0' });
await p.evaluate(async (n) => {
  const { S, R } = trai;
  await trai.dayDu;
  for (let i = 0; i < n; i++) {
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
  S.t = 0.35;
  document.querySelector('#hud').style.opacity = 0;
  trai.quay(trai.SPOT.nha.x + 1.2, 2, trai.SPOT.nha.z + 3.4, 17);
}, n);
await p.waitForTimeout(2600);
await p.screenshot({ path: `${RA}${ten}-ngay.jpg`, type: 'jpeg', quality: 86 });
await p.evaluate(() => {
  trai.S.t = 0.84;
});
await p.waitForTimeout(1300);
await p.screenshot({ path: `${RA}${ten}-dem.jpg`, type: 'jpeg', quality: 86 });
console.log(
  JSON.stringify(
    await p.evaluate(() => trai.folk.all.map((q) => [q.ten, q.on, ...trai.toScreen(q.x, 0, q.z).map(Math.round)])),
  ),
  loi.join('\n') || 'sạch lỗi',
);
await dong();
await b.close();
