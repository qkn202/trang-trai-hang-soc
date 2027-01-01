// node gatnhanh.mjs luat | dt | pc | hep | ngang : nút Gặt hết và Gieo lại. Luật: chỉ hiện ở trại rộng, sản lượng và sổ
// sách đúng như gặt tay không khéo tay. Trang: bấm thật.
import { DIA, RA, moTrinhDuyet, moGame } from './trinhduyet.mjs';
import * as R from '../src/rules.js';
import { GAT_LUONG, gatDuoc, gieoDuoc, luongChin } from '../src/gatnhanh.js';
let hong = 0;
const la = (ten, ok, them = '') => {
    if (!ok) hong++;
    console.log(ok ? 'được ' : 'HỎNG ', ten, ok ? '' : them);
  },
  may = process.argv[2] ?? 'luat';
const rong = (chin) => {
  const s = R.newGame(5);
  s.story = R.STORY.length;
  while (s.plots.length < 12) s.plots.push({ ...s.plots[0], i: 30 + s.plots.length, j: 0 });
  s.plots.forEach((p, i) =>
    Object.assign(p, { crop: i < chin ? 'lua' : null, g: i < chin ? 1 : 0, soil: 2, last: null }),
  );
  return s;
};
if (may === 'luat') {
  la('chín 4 luống thì chưa có nút', !gatDuoc(rong(4)));
  la('chín 5 trên 12 luống thì có nút', gatDuoc(rong(5)) && luongChin(rong(5)).length === 5);
  la(`trại dưới ${GAT_LUONG} luống thì không`, !gatDuoc({ ...rong(9), plots: rong(9).plots.slice(0, 9) }));
  la('chương một thì không', !gatDuoc({ ...rong(8), story: 2 }));
  const s = rong(8),
    ds = luongChin(s).map((i) => {
      R.harvest(s, i);
      return [i, 'lua'];
    });
  la('gặt xong gieo lại được đủ 8 luống', gieoDuoc(s, ds).length === 8);
  R.sow(s, 0, 'dau');
  la('luống đã gieo tay thì thôi', gieoDuoc(s, ds).length === 7);
  la('giống chưa mở thì không gieo', !gieoDuoc({ ...s, story: 0 }, [[1, 'man']]).length);
  {
    const s = R.newGame(3);
    s.story = R.STORY.length;
    for (const p of s.plots) p.crop = null;
    s.weather = 'nang';
    la('ruộng trống thì không có gì để héo', !R.deHong(s).length);
    Object.assign(s.plots[0], { crop: 'lua', g: 0.5 });
    la('chỉ có lúa thì cũng không', !R.deHong(s).length);
    Object.assign(s.plots[1], { crop: 'dau', g: 0.5 });
    la('có đậu thì nhắc đậu', R.deHong(s).join() === 'dau', R.deHong(s).join());
  }
  process.exit(hong ? 1 : 0);
}
const CO = { dt: [390, 844], pc: [1280, 800], hep: [320, 568], ngang: [844, 390] }[may],
  b = await moTrinhDuyet();
const { page: p, loi, dong } = await moGame(b, { w: CO[0], h: CO[1], q: '?cap=30&canh=0' }),
  chup = (n) => p.screenshot({ path: `${RA}gatnhanh-${may}-${n}.png` });
await p.evaluate(() => {
  const { S, R } = trai;
  S.gap = true;
  S.mo = true;
  S.story = R.STORY.length;
  S.stage = 5;
  for (const x in S.kim) S.kim[x] = 0;
  S.order = { ...R.EXTRA[0], need: { banh: 99 } };
  S.khu = ['ao', 'doi', 'rung'];
  S.weather = S.next = 'nang';
  for (let j = -2; j < 14 && S.plots.length < 12; j++)
    for (let i = -13; i < 11 && S.plots.length < 12; i++)
      if (R.canPut(S, 'luong', { i, j })) {
        S.co.luong = 1;
        R.buyItem(S, 'luong', { i, j });
      }
  S.plots.forEach((q, i) =>
    Object.assign(q, { crop: i < 8 ? (i % 2 ? 'lua' : 'dau') : null, g: i < 8 ? 1 : 0, wet: 1, soil: 2, last: null }),
  );
  trai.applyStage(false);
  trai.bay();
});
await p.waitForSelector('#gatNut:not([hidden])', { timeout: 15000 });
await p.waitForTimeout(1500);
await chup(1);
const nut = await p.evaluate(() => {
  const r = document.querySelector('#gatNut button').getBoundingClientRect();
  return {
    chu: document.querySelector('#gatNut button').textContent,
    w: r.width,
    h: r.height,
    x: r.left,
    p: r.right,
    de: ['#trai', '#xay', '#cuaHang', '#kimBtn', '#sleep', '#dangCho', '#dua', '#goods', '#tray .seed'].filter((s) => {
      const q = document.querySelector(s)?.getBoundingClientRect();
      return q?.width && q.left < r.right && q.right > r.left && q.top < r.bottom && q.bottom > r.top;
    }),
    hat: document.querySelector('[data-seed=lua] .an').textContent,
    cao: document.querySelector('[data-seed=lua] i').getBoundingClientRect().height,
  };
});
la(
  'nút ghi "Gặt 8 luống", đủ to, trong màn hình, không đè nút khác',
  /Gặt 8 luống/.test(nut.chu) && nut.h >= 44 && nut.x >= 0 && nut.p <= CO[0] && !nut.de.length,
  JSON.stringify(nut),
);
la('số trên nút hạt có nhãn "trong kho có"', /^trong kho có \d+$/.test(nut.hat), nut.hat);
const truoc = await p.evaluate(() => ({ lua: trai.S.bag.lua, dau: trai.S.bag.dau, n: trai.S.stats.harvests }));
const t0 = Date.now();
await p.click('#gatNut .gatChinh');
await p.waitForTimeout(500);
await chup(2);
await p.waitForFunction('trai.S.plots.every((q) => !q.crop)', null, { timeout: 15000 });
const mat = Date.now() - t0;
await p.waitForTimeout(1500);
const sau = await p.evaluate(() => ({
  lua: trai.S.bag.lua,
  dau: trai.S.bag.dau,
  n: trai.S.stats.harvests,
  hint: document.querySelector('#hint').textContent,
}));
la(
  `gặt đủ 8 luống (${(mat / 1000).toFixed(1)} giây), hàng vào kho`,
  sau.n - truoc.n === 8 && sau.lua > truoc.lua && sau.dau > truoc.dau,
  JSON.stringify([truoc, sau]),
);
la('lần đầu nói gặt nút không được điểm khéo tay', /khéo tay/.test(sau.hint), sau.hint);
await p.waitForSelector('#gatNut:not([hidden]) .gatThoi:not([hidden])');
await p.waitForTimeout(1200);
await chup(3);
{
  const r = await p.evaluate(() =>
    [...document.querySelectorAll('#gatNut button')]
      .map((e) => e.getBoundingClientRect())
      .map((q) => [q.left, q.right, q.width, q.height]),
  );
  la(
    'hai nút gieo lại và thôi nằm trọn trong màn hình, đủ 44 điểm',
    r.every(([a, b, w, h]) => a >= 0 && b <= CO[0] && w >= 44 && h >= 44),
    JSON.stringify(r),
  );
}
la('hỏi gieo lại đúng 8 luống', /Gieo lại 8 luống/.test(await p.textContent('#gatNut .gatChinh')));
await p.click('#gatNut .gatChinh');
await p.waitForTimeout(900);
await chup(4);
const g = await p.evaluate(() => trai.S.plots.map((q) => q.crop));
la(
  'gieo lại đúng giống từng luống',
  g.slice(0, 8).every((c, i) => c === (i % 2 ? 'lua' : 'dau')) && g.slice(8).every((c) => !c),
  g.join(),
);
la('gieo xong nút biến mất', await p.evaluate(() => document.querySelector('#gatNut').hidden));
/* Esc đóng lời hỏi gieo; rời trang giữa chừng không mất cây */
await p.evaluate(() =>
  trai.S.plots.forEach((q, i) => {
    if (i < 8) q.g = 1;
  }),
);
await p.waitForSelector('#gatNut:not([hidden])');
await p.click('#gatNut .gatChinh');
await p.waitForFunction('trai.S.plots.every((q) => !q.crop)');
await p.waitForSelector('#gatNut .gatThoi:not([hidden])');
await p.keyboard.press('Escape');
la('Esc đóng lời hỏi', await p.evaluate(() => document.querySelector('#gatNut').hidden));
await p.evaluate(() =>
  trai.S.plots.forEach((q, i) => {
    if (i < 8) Object.assign(q, { crop: 'lua', g: 1 });
  }),
);
await p.waitForSelector('#gatNut:not([hidden])');
await p.click('#gatNut .gatChinh');
await p.waitForTimeout(450);
const dang = await p.evaluate(() => ({ con: trai.S.plots.filter((q) => q.crop).length, kho: trai.S.bag.lua }));
await p.reload();
await p.waitForFunction('window.trai?.S', null, { timeout: 25000 });
const lai = await p.evaluate(() => ({ con: trai.S.plots.filter((q) => q.crop).length, kho: trai.S.bag.lua }));
la(
  'tải lại giữa chừng: luống chưa gặt còn nguyên, hàng đã gặt còn trong kho',
  lai.con <= dang.con && lai.con > 0 && lai.kho >= dang.kho,
  JSON.stringify([dang, lai]),
);
if (loi.length) {
  hong++;
  console.log(loi);
}
await dong();
await b.close();
console.log(hong ? `${hong} chỗ sai` : 'sạch');
process.exit(hong ? 1 : 0);
