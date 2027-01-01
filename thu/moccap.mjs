// node moccap.mjs [dt|pc] : sáu món quà ở mốc cấp 40, 50, 60, 80, 100, 120: nhận một lần, không mua được, đặt được,
// chạm vào có đáp, có tác dụng, máy chủ bắt được đồ giả. Ghi out/moccap-<màn>-<số>-<giờ>.jpg.
import { moTrinhDuyet, moGame, song, RA } from './trinhduyet.mjs';
import * as R from '../src/rules.js';
import * as K from '../src/cap.js';
import { kiem } from '../src/kiem.js';
const m = process.argv[2] ?? 'dt',
  hong = [],
  dung = (dk, ten, them = '') => {
    if (!dk) hong.push(`${ten} ${typeof them === 'string' ? them : JSON.stringify(them)}`);
  };
{
  // luật
  for (const [n, k] of K.QUA_MOC) {
    dung(K.quaCap(n).mon?.[k] === 1 && K.daTang(k, 200) === 1, `${k} tặng đúng một lần`);
    dung(!R.ITEMS[k].gia && R.ITEMS[k].ky, `${k} có giá bán`);
  }
  dung(K.mocKe(39)[0] === 40 && K.mocKe(40)[0] === 50 && K.mocKe(120) === null, 'mốc kế');
  const s = R.newGame(3);
  s.story = R.STORY.length;
  s.order = { need: { lua: 1 }, xu: 0, say: '' };
  s.co.cotco = 1;
  dung(kiem(R.newGame(3), s, 0, 9e9).loi.includes('mon-cap'), 'món mốc cấp giả');
  for (const [, k] of K.QUA_MOC) {
    const t = structuredClone(s);
    t.co = { ...t.co, [k]: 0 };
    dung(R.buyItem(t, k, { i: 0, j: 5, r: 0 }) === null, `${k} đặt được mà không có`);
  }
}
const W = { dt: [390, 844], pc: [1280, 760] }[m],
  b = await moTrinhDuyet(),
  { page: p, loi, dong } = await moGame(b, { w: W[0], h: W[1], cam: m === 'dt' });
await p.evaluate(async () => {
  const T = window.trai,
    S = T.S,
    R = T.R;
  await T.dangDu;
  S.gap = true;
  S.story = R.STORY.length;
  S.stage = 5;
  S.mill = S.mo = true;
  S.phep.hoc = true;
  for (const k in S.kim) S.kim[k] = 0;
  S.weather = 'nang';
  S.t = 0.4;
  S.order = R.EXTRA[7];
  T.applyStage(false);
  S.dem ??= {};
});
const nhan = await p.evaluate(() => {
  const T = window.trai,
    S = T.S,
    K = T.K;
  S.dem.don = 0;
  let n = 0;
  while (K.capTrai(S) < 121 && n++ < 60) S.dem.don = Math.max(50, Math.ceil((S.dem.don || 50) * 1.4));
  S.capNhan = 39;
  const r = K.nhanCap(S);
  return [r.mon, K.nhanCap(S), K.capTrai(S)];
});
for (const [, k] of K.QUA_MOC) dung(nhan[0][k] === 1, `lên cấp chưa được ${k}`, nhan);
dung(nhan[1] === null, 'nhận hai lần');
await p.evaluate(async () => {
  const T = window.trai,
    S = T.S,
    R = T.R;
  await T.taiHet();
  const dat = [];
  const cay = S.do
    .filter((o) => ['cay', 'hoa', 'xebi'].includes(o.k) || o.k === 'cotco')
    .map((o) => R.center(R.ITEMS[o.k], o));
  for (const [, k] of T.K.QUA_MOC) {
    let x = null;
    for (let j = 3; j < 13 && !x; j++)
      for (let i = -12; i < 12 && !x; i++)
        if (
          R.canPut(S, k, { i, j, r: 0 }) &&
          !cay.some(([a, c]) => {
            const [u, v] = R.center(R.ITEMS[k], { i, j, r: 0 });
            return Math.abs(a - u) < 2 && c - v > -0.6 && c - v < 3.4;
          })
        ) {
          x = R.buyItem(S, k, { i, j, r: 0 });
        }
    dat.push([k, !!x]);
  }
  T.bay();
  window.dat = dat;
  T.step(20, 1 / 30);
});
for (const [k, ok] of await p.evaluate('window.dat')) dung(ok, `${k} không có chỗ đặt`);
const hinh = await p.evaluate(() => window.trai.K.QUA_MOC.map(([, k]) => [k, !!window.trai.vuon.parts[k]]));
for (const [k, ok] of hinh) dung(ok, `${k} chưa có mô hình`);
for (const [n, [, k]] of K.QUA_MOC.entries())
  for (const [t, gio] of [
    [0.4, 'ngay'],
    [0.93, 'dem'],
  ]) {
    // chụp gần từng món, ngày và đêm
    await p.evaluate(
      ({ t: g, k_ }) => {
        const T = window.trai,
          S = T.S,
          o = S.do.find((q) => q.k === k_),
          [a, c] = T.R.center(T.R.ITEMS[k_], o);
        S.t = g;
        S.weather = 'nang';
        T.quay(a, 0.9, c, innerWidth > 700 ? 7 : 10);
        T.step(3, 0.5);
        S.t = g;
        T.step(4, 1 / 30);
      },
      { t, k_: k },
    );
    await p.screenshot({ path: `${RA}moccap-${m}-${n}-${gio}.jpg`, type: 'jpeg', quality: 84 });
  }
for (const [, k] of K.QUA_MOC) {
  // chạm vào từng món
  const [x, y] = await p.evaluate((k_) => {
    const T = window.trai,
      o = T.S.do.find((q) => q.k === k_),
      [a, c] = T.R.center(T.R.ITEMS[k_], o);
    T.S.t = 0.4;
    T.quay(a, 0.6, c, 13);
    T.step(3, 0.5);
    T.view.film = null;
    document.querySelector('#hint').textContent = '';
    return T.toScreen ? T.toScreen(a, 0.7, c) : [innerWidth / 2, innerHeight / 2];
  }, k);
  const tren = await p.evaluate(
    ([a, c]) => document.elementFromPoint(a, c)?.closest('button,.pin')?.className ?? '',
    [x, y],
  );
  await p.mouse.click(x, y);
  await p.evaluate(() => window.trai.step(2, 1 / 30));
  const chu = await p.evaluate("document.querySelector('#hint').textContent");
  dung(chu.length > 8, `chạm ${k} không thấy đáp`, `${chu}|${tren}|${x | 0},${y | 0}`);
  console.log(k, '→', chu.slice(0, 90));
}
await p.evaluate(() => {
  const T = window.trai;
  T.S.dem.don = 0;
  T.view.film = null;
});
dung(!loi.length, 'lỗi', loi.join('; '));
await dong();
await b.close();
console.log(hong.length ? `HỎNG\n${hong.join('\n')}` : 'sạch');
process.exit(hong.length ? 1 : 0);
