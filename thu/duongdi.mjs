// node duongdi.mjs : người trong trại đi đứng năm phút, không ai được giẫm lên luống, không ai kẹt một chỗ.
import { moGame, moTrinhDuyet } from './trinhduyet.mjs';
const b = await moTrinhDuyet(),
  { page: p, loi } = await moGame(b, { w: 390, h: 844, dpr: 1, cham: true, q: '?cap=16&canh=0&dung=1' });
const K = await p.evaluate(async () => {
  const t = trai,
    { S, R } = t;
  await t.dayDu;
  S.gap = true;
  S.story = R.STORY.length;
  S.stage = 5;
  for (const k in S.kim) S.kim[k] = 0;
  S.t = 0.35;
  t.applyStage(false);
  t.bay();
  t.step(3);
  const nav = t.vuon?.nav ?? t.nav,
    L = S.plots.map((_, i) => t.field.plots[i]),
    trong = (x, z) => L.findIndex((q) => Math.abs(q.x - x) < 1.4 && Math.abs(q.z - z) < 1.4);
  const oLuong = L.map((q) => nav.free(q.x, q.z));
  const dem = {},
    viDu = [],
    dung = {},
    ket = [];
  let n = 0;
  for (let i = 0; i < 1500; i++) {
    t.step(0.2);
    for (const q of t.folk.all) {
      if (!q.on || !q.s.visible) continue;
      n++;
      const D = (dung[q.ten] ??= { x: 0, z: 0, n: 0 });
      if (q.way && Math.hypot(q.x - D.x, q.z - D.z) < 0.02) {
        if (++D.n === 40) ket.push([q.ten, q.x.toFixed(2), q.z.toFixed(2), q.sh?.k]);
      } else D.n = 0;
      D.x = q.x;
      D.z = q.z;
      const k = trong(q.x, q.z);
      if (k >= 0) {
        dem[q.ten] = (dem[q.ten] ?? 0) + 1;
        if (viDu.length < 6 && !viDu.some((v) => v[0] === q.ten))
          viDu.push([q.ten, q.x.toFixed(2), q.z.toFixed(2), k, q.sh?.k, JSON.stringify(q.way?.slice(0, 3))]);
      }
    }
  }
  return { oLuong, dem, n, viDu, ket };
});
let sai = 0;
const dung = (d, t, x) => {
  if (!d) sai++;
  console.log(d ? 'được' : 'HỎNG', t, d ? '' : JSON.stringify(x));
};
dung(!K.oLuong.some(Boolean), 'ô luống luôn chặn', K.oLuong);
dung(!K.viDu.length, `không ai giẫm lên luống trong 5 phút trại (${K.n} lần nhìn)`, K.viDu);
dung(!K.ket.length, 'không ai đi mãi một chỗ', K.ket);
dung(!loi.length, 'không báo lỗi', loi.slice(0, 2));
console.log(sai ? `${sai} chỗ sai` : 'sạch');
await b.close();
process.exit(sai ? 1 : 0);
