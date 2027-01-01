// node luatrai.mjs [dt|pc] : lửa trại buổi tối. Trời tối thì nhóm ở chỗ trống, người ra ngồi đúng dáng, không đè đồ đã
// đặt; mưa hoặc sáng thì tắt, ai về chỗ nấy.
import { DIA, RA, moTrinhDuyet } from './trinhduyet.mjs';
import { HINH_SAU } from '../src/hinhsau.js';
const DU = Math.min(6, Object.keys(HINH_SAU).filter((k) => k.startsWith('ngoi-')).length);
const may = process.argv[2] === 'pc' ? 'pc' : 'dt',
  loi = [],
  dung = (dk, ten, them = '') => {
    if (!dk) loi.push(`${ten} ${them}`);
  },
  b = await moTrinhDuyet(),
  p = await b.newPage({
    viewport: may === 'pc' ? { width: 1366, height: 768 } : { width: 390, height: 844 },
    hasTouch: may === 'dt',
  });
p.on('pageerror', (e) => loi.push(String(e.stack).slice(0, 300)));
p.on('console', (q) => {
  if (q.type() === 'error' || /chưa tải/.test(q.text())) loi.push(q.text().slice(0, 200));
});
await p.goto(`${DIA}?dung=1&cap=5`);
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
  S.order = { ...R.EXTRA[0] };
  S.stats.harvests = 9;
  S.vat = { ngay: 1e9, nghe: [], vong: [] };
  S.weather = 'nang';
  S.t = 0.5;
  trai.applyStage(false);
});
await p.evaluate('trai.dayDu');
await p
  .waitForFunction(
    (n) => {
      const L = trai.luaTrai.chon();
      return L.length >= n;
    },
    DU,
    { timeout: 40000 },
  )
  .catch(() => loi.push('chưa đủ hình ngồi'));
await p.evaluate(() => {
  trai.step(2, 0.1);
  trai.S.t = 0.86;
  trai.gioThu = 0.86;
});
const chay = async (n) => {
  for (let i = 0; i < n; i++) {
    await p.evaluate(() => {
      for (let j = 0; j < 10; j++) {
        trai.S.t = trai.gioThu ?? 0.86;
        trai.step(1, 0.1);
      }
    });
    await p.waitForTimeout(30);
  }
};
await chay(6);
await p.waitForFunction('trai.luaTrai.bep', null, { timeout: 15000 }).catch(() => loi.push('chưa tải được bếp'));
await chay(40);
const v = await p.evaluate(() => {
  const { luaTrai: L, R, S } = trai,
    m = R.taken(S),
    o = L.o;
  return {
    o,
    k: L.k,
    ngoi: L.ngoi.map((q) => [q.p.ten, q.den, q.p.s.ten]),
    kin: o
      ? [
          [0, 0],
          [0.7, 0],
          [-0.7, 0],
        ].some(([a, b]) => m.has(`${Math.floor((o[0] + a) / 0.73)},${Math.floor((o[1] + b - 0.29) / 0.73)}`))
      : null,
    may: o ? trai.toScreen?.(o[0], 0.6, o[1]) : null,
  };
});
dung(v.o, 'không nhóm lửa');
dung(v.k > 0.9, 'lửa yếu', v.k);
dung(
  v.ngoi.filter((q) => q[1] && q[2] === `ngoi-${q[0]}`).length >= Math.min(4, DU),
  'ít người ngồi',
  JSON.stringify(v.ngoi),
);
dung(v.kin === false, 'bếp đè đồ');
await p.screenshot({ path: `${RA}lua-${may}-1.png` });
await p.evaluate(() => {
  const [x, z] = trai.luaTrai.o;
  trai.quay(x, 0.9, z, 11);
  trai.step(3, 0.5);
});
await p.screenshot({ path: `${RA}lua-${may}-2.png` });
await p.evaluate(() => {
  trai.view.film = null;
  trai.step(3, 0.5);
});
/* đặt món vào giữa bếp thì bếp dời đi */
const doi = await p.evaluate(() => {
  const { S, R, luaTrai: L } = trai,
    [x, z] = L.o,
    o = { i: Math.floor(x / 0.73), j: Math.floor((z - 0.29) / 0.73), r: 0 };
  if (!R.canPut(S, 'hoa', o)) return null;
  S.co.hoa = 1;
  R.buyItem(S, 'hoa', o);
  trai.bay?.();
  trai.applyStage(false);
  return [x, z];
});
await chay(40);
if (doi)
  dung(
    await p.evaluate(([x, z]) => {
      const o = trai.luaTrai.o;
      return o && Math.hypot(o[0] - x, o[1] - z) > 0.7;
    }, doi),
    'đặt đồ vào bếp mà bếp không dời',
  );
await p.evaluate(() => {
  trai.S.weather = 'mua';
});
await chay(14);
dung(
  await p.evaluate(() => !trai.luaTrai.o && trai.folk.all.every((q) => !q.lam?.startsWith('ngoi'))),
  'mưa mà lửa còn cháy',
);
await p.evaluate(() => {
  trai.S.weather = 'nang';
});
await chay(20);
dung(await p.evaluate(() => !!trai.luaTrai.o), 'tạnh mưa không nhóm lại');
await p.evaluate(() => {
  trai.gioThu = 0.4;
});
await chay(30);
dung(
  await p.evaluate(() => !trai.luaTrai.o && trai.folk.all.every((q) => !q.lam?.startsWith('ngoi'))),
  'sáng ra vẫn còn lửa',
);
await b.close();
console.log(v.o ? `bếp ở ${v.o.map((q) => q.toFixed(1))}, ngồi: ${v.ngoi.map((q) => q[0]).join(', ')}` : '');
console.log(loi.length ? `HỎNG\n${loi.join('\n')}` : 'sạch');
process.exit(loi.length ? 1 : 0);
