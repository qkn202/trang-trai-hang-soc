// node sinhhoat.mjs [chỉ-chụp] : cho cả nhà sống một ngày. Ai cũng phải rời chỗ, tới nơi, làm việc; không đứng dưới
// suối hay trong nhà; vào cảnh truyện thì về chỗ.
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
  S.story = R.STORY.length;
  S.stage = 5;
  S.mill = S.mo = true;
  S.phep.hoc = true;
  S.cap = 12;
  for (const k in S.kim) S.kim[k] = 0;
  S.weather = 'nang';
  S.t = 0.3;
  S.order = R.EXTRA[7];
  q.applyStage(false);
  q.bay();
});
const lam = {},
  xa = {},
  sai = {};
let anh = 0;
for (let n = 0; n < 60; n++) {
  const L = await p.evaluate(() => {
    const q = window.trai;
    q.S.t = 0.34;
    q.S.weather = 'nang';
    q.step(75, 1 / 30);
    return q.folk.all
      .filter((x) => x.on)
      .map((x) => ({
        ten: x.ten,
        k: x.sh.k,
        h: x.s.ten,
        duoi: !!x.duoi,
        kho: q.vuon.nav.free(x.x, x.z),
        x: +x.x.toFixed(1),
        z: +x.z.toFixed(1),
        di: !!x.way,
        noi: document.querySelector('#thoai').textContent,
      }));
  });
  for (const o of L) {
    if (o.k === 'lam') (lam[o.ten] ??= new Set()).add(`${o.h}@${o.x},${o.z}`);
    if (o.duoi) (lam[o.ten] ??= new Set()).add('đuổi thần lùn');
    if (o.k !== 'nha' || o.duoi) xa[o.ten] = (xa[o.ten] ?? 0) + 1;
    if (!o.di && o.k === 'lam' && !o.kho) sai[`${o.ten} ${o.x},${o.z}`] = 1;
  }
  if ([6, 16, 28, 44].includes(n)) await p.screenshot({ path: `${RA}sh-${++anh}.jpg`, type: 'jpeg', quality: 84 });
}
for (const [t, v] of Object.entries(lam)) console.log(t.padEnd(9), `rời sân ${xa[t]}/60`, [...v].join('  '));
const du = await p.evaluate(() => window.trai.folk.all.filter((x) => x.on && x.ten !== 'molly').map((x) => x.ten));
for (const t of du) if (!lam[t]) hong.push(`${t} cả ngày không làm gì`);
if (Object.keys(sai).length) hong.push('đứng chỗ bị chặn: ' + Object.keys(sai).join('; '));
/* George đứng chắn trước chuồng gà: có trứng thì cú chạm phải nhặt trứng, hết trứng thì chạm vào mặt George mới ra
   lời mời */
const chan = await p.evaluate(() => {
  const q = window.trai,
    S = q.S,
    g = q.folk.by.george,
    k = q.SPOT.ga;
  S.ga.trung = 2;
  S.ga.an = 0;
  S.bag.lua = 0;
  g.way = null;
  g.sh = { k: 'nha', t: 99 };
  q.view.film = null;
  q.view.zoom = 1;
  q.view.pan.set(k.x - q.view.t.x, 0, k.z - q.view.t.z);
  q.step(1);
  g.x = k.x;
  g.z = k.z + 0.12;
  q.step(1);
  return q.toScreen(k.x, 0.95, k.z);
});
await p.mouse.click(...chan);
const nhat = await p.evaluate(() => [window.trai.S.ga.trung, document.querySelector('#sheet').open]);
if (nhat[0] !== 0 || nhat[1]) hong.push('George đứng trước chuồng gà thì không nhặt được trứng: ' + nhat);
const mat = await p.evaluate(() => {
  const q = window.trai;
  q.step(1);
  return q.toScreen(...q.folk.dau('george'));
});
await p.mouse.click(...chan);
const ga = await p.evaluate(() => document.querySelector('#sheet').open);
if (ga) hong.push('chạm chuồng gà lúc George đứng chắn mà ra bảng mời');
await p.mouse.click(...mat);
const moiG = await p.evaluate(() => {
  const o = document.querySelector('#sheet').open,
    t = document.querySelector('#sheet').textContent.slice(0, 60);
  document.querySelector('#sheet').close();
  return [o, t];
});
if (!moiG[0]) hong.push('chạm đúng mặt George mà không thấy mời');
console.log('chạm qua George:', nhat.join(' '), '|', moiG.join(' '));
/* bong bóng mời trên đầu người đứng cạnh chuồng gà, bò, lò: phải né tâm của chỗ làm việc */
const che = await p.evaluate(() => {
  const q = window.trai,
    S = q.S,
    R = q.R,
    hong = [];
  const gg = ['fred', 'george', 'ginny', 'percy', 'charlie', 'ron', 'bill', 'arthur']
    .map((t) => q.folk.by[t])
    .filter((g) => g.on);
  S.order = { ...S.order, need: { banhbi: 90 } };
  S.tro.qua = 0;
  S.ga.trung = 0;
  q.view.film = null;
  for (const [ten, k, y] of [
    ['chuồng gà', q.SPOT.ga, 0.8],
    ['lò', q.SPOT.oven, 0.9],
  ]) {
    for (const g of gg) {
      g.way = null;
      g.sh = { k: 'nha', t: 99 };
      g.x = k.x;
      g.z = k.z + 0.5;
    }
    q.view.pan.set(k.x - q.view.t.x, 0, k.z - q.view.t.z);
    q.step(3);
    const [x, y2] = q.toScreen(k.x, y, k.z),
      e = document.elementFromPoint(x, y2),
      co = [...document.querySelectorAll('.pin')].filter((b) => !b.hidden).map((b) => b.ariaLabel);
    if (e?.id !== 'view') hong.push(`${ten} bị "${e?.closest('button')?.ariaLabel ?? e?.id}" che`);
    hong.bong = [...(hong.bong ?? []), ...co];
  }
  return { hong, bong: hong.bong };
});
hong.push(...che.hong);
console.log('bong bóng đang hiện:', che.bong.join(', '));
/* chạm vào người thì đáp lời; vào cảnh thì về chỗ; tối thì về sân */
const loiNoi = await p.evaluate(() => {
  const q = window.trai;
  q.sinh.chao('luna');
  q.step(3);
  return [document.querySelector('#thoai').textContent, q.folk.by.luna.s.ten];
});
if (!loiNoi[0]) hong.push('chạm vào Luna không thấy nói');
console.log('Luna:', ...loiNoi);
await p.screenshot({ path: `${RA}sh-chao.jpg`, type: 'jpeg', quality: 84 });
const toi = await p.evaluate(() => {
  const q = window.trai;
  for (let i = 0; i < 40; i++) {
    q.S.t = 0.9;
    q.step(45, 1 / 30);
  }
  return q.folk.all.filter((x) => x.on && x.sh.k !== 'nha').map((x) => x.ten);
});
if (toi.length) hong.push('khuya mà chưa về: ' + toi);
await p.screenshot({ path: `${RA}sh-toi.jpg`, type: 'jpeg', quality: 84 });
await dong();
await b.close();
hong.push(...loi);
console.log(hong.length ? 'HỎNG\n' + hong.join('\n') : 'sạch');
process.exit(hong.length ? 1 : 0);
