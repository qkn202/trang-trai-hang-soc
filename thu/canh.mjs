// node canh.mjs [cảnh,cảnh] : diễn từng cảnh kể chuyện (tự bước thời gian), chụp mỗi câu thoại và mỗi 2 giây trong
// game. PC=1: khung máy tính. NHA=i,j: dời Hang Sóc tới gần ô đó trước khi diễn (XE=i,j: dời cả chỗ xe), dọn đồ trang
// trí vướng chỗ.
import { moTrinhDuyet, moGame, song, RA } from './trinhduyet.mjs';
import { rmSync, mkdirSync } from 'node:fs';
const L = [
    'mo',
    'bep',
    'arthur',
    'mua',
    'den',
    'ron',
    'tiec',
    'fred',
    'george',
    'thu',
    'percy',
    'charlie',
    'bill',
    'canha',
    'trung',
    'man',
    'tao',
    'ken',
    'vac',
    'nhay',
    'sinhnhat',
  ],
  CUOI = Array.from({ length: 11 }, (_, i) => `cuoi${i}`),
  C = process.argv[2] === 'cuoi' ? CUOI : (process.argv[2]?.split(',') ?? L),
  pc = !!process.env.PC,
  dau = `${pc ? 'pc-' : ''}${process.env.NHA ? 'doi-' : ''}`,
  b = await moTrinhDuyet(),
  T0 = Date.now();
mkdirSync(RA + 'canh', { recursive: true });
/** Đưa trại tới ngay trước khi cảnh thứ k diễn ra rồi bấm giao. */
const toi = ([k, id]) => {
  const T = window.trai,
    S = T.S,
    R = T.R;
  S.t = 0.35;
  S.gap = true;
  if (k) S.kim.molly = 0;
  const giao = (i) => {
    S.story = i;
    S.order = R.STORY[i];
    for (const [g, n] of Object.entries(S.order.need ?? {})) S.bag[g] = n;
    if (S.order.viec) S.viec = S.order.viec[1];
  };
  for (let i = 0; i < k - 1; i++) {
    giao(i);
    R.deliver(S);
  }
  T.applyStage(false);
  T.bay();
  T.step(2);
  if (k === 0) return void T.dien('mo');
  S.story = k - 1;
  S.order = R.STORY[k - 1];
  for (const [g, n] of Object.entries(S.order.need ?? {})) S.bag[g] = n;
  if (id === 'mua') return void T.goiMua(0.95);
  if (id === 'den') {
    S.do.push({ k: 'den', i: -5, j: 4, r: 0 }, { k: 'den', i: 3, j: 4, r: 0 });
    S.viec = 2;
    T.bay();
    return;
  }
  if (S.order.viec) S.viec = S.order.viec[1];
  T.give();
};
/** Chương bốn: trại đã xong ba chương, đủ hàng cho chặng n. */
const toiCuoi = async (n) => {
  const T = window.trai,
    S = T.S,
    R = T.R,
    B = T.B4;
  S.t = 0.35;
  S.gap = true;
  for (let i = 0; i < R.STORY.length; i++) {
    S.story = i;
    S.order = R.STORY[i];
    for (const [g, m] of Object.entries(S.order.need ?? {})) S.bag[g] = m;
    if (S.order.viec) S.viec = S.order.viec[1];
    R.deliver(S);
  }
  for (const k in S.kim) S.kim[k] = 0;
  S.stage = 5;
  S.cu = { cap: 40 };
  S.day = 40;
  for (const k in S.kim) S.kim[k] = 0;
  if (n) {
    S.cuoi = { b: n - 1, tu: T.K.ngayTrai(S) - 9, gop: { ...B.CUOI[n - 1].need } };
    for (const c of B.CUOI.slice(0, n - 1)) if (c.qua) S.co[c.qua] = 1;
  }
  T.applyStage(false);
  T.bay();
  await T.dangDu;
  T.step(2);
  (n ? T.xongCuoi : T.moCuoi)();
  for (let i = 0; i < 400 && T.dang !== `cuoi${n}`; i++) {
    await new Promise((r) => setTimeout(r, 30));
    T.step(1);
  }
  return T.dang;
};
const buoc = async () => {
  const T = window.trai,
    l = document.querySelector('#loi'),
    d = document.querySelector('#dongho'),
    doc = () => (l.hidden ? (d.hidden ? '' : d.querySelector('.dhloi').innerText) : l.innerText).replace(/\n+/g, ' | ');
  const cu = window.cu ?? '';
  let i = 0;
  for (; i < 60; i++) {
    T.step(1);
    await 0;
    await 0;
    await 0;
    window.giay = (window.giay ?? 0) + 1 / 30;
    const s = doc();
    if (s && s !== cu) {
      window.cu = s;
      for (let q = 0; q < 8; q++) {
        T.step(1);
        await 0;
      }
      return { s, t: window.giay, dang: T.dang };
    }
    if (!T.dang && window.giay > 3) break;
  }
  return { t: window.giay, dang: T.dang };
};
const DOI = Object.entries({ hangsoc: process.env.NHA, xebay: process.env.XE })
  .filter((q) => q[1])
  .map(([k, v]) => [k, ...v.split(',').map(Number)]);
const doi = (L) => {
  const { S, R, bay } = window.trai;
  S.do = S.do.filter((o) => R.ITEMS[o.k].nha);
  S.plots.length = 2;
  for (const [k, i, j] of L) {
    const n = S.do.findIndex((o) => o.k === k);
    let b = null;
    for (let a = -21; a <= 20; a++)
      for (let c = -20; c <= 13; c++)
        if (R.canPut(S, k, { i: a, j: c, r: 0 }, { do: n })) {
          const d = Math.hypot(a - i, c - j);
          if (!b || d < b[0]) b = [d, a, c];
        }
    R.moveItem(S, { do: n }, { i: b[1], j: b[2], r: 0 });
  }
  bay();
  return S.do
    .filter((o) => o.k === 'hangsoc' || o.k === 'xebay')
    .map((o) => `${o.k} ${o.i},${o.j}`)
    .join('; ');
};
await song(C, 4, async (id) => {
  const { page, loi, dong } = await moGame(b, pc ? { w: 1280, h: 720 } : {});
  if (DOI.length) {
    const c = await page.evaluate(doi, DOI);
    if (id === C[0]) console.log('dời', c);
  }
  if (id.startsWith('cuoi')) {
    const d = await page.evaluate(toiCuoi, +id.slice(4));
    if (d !== id) loi.push(`không vào được cảnh, đang ở ${d}`);
  } else await page.evaluate(toi, [L.indexOf(id), id]);
  const log = [];
  let n = 0;
  rmSync(`${RA}canh/${dau}${id}`, { recursive: true, force: true });
  for (;;) {
    const q = await page.evaluate(buoc);
    if (q.s) log.push(`${q.t.toFixed(1)}s ${q.s}`);
    await page.waitForTimeout(q.s?.includes('Đồng') || q.s?.includes('Kim') || q.s?.includes('kim') ? 1300 : 260);
    await page.screenshot({
      path: `${RA}canh/${dau}${id}/${String(n++).padStart(2, '0')}.jpg`,
      type: 'jpeg',
      quality: 74,
    });
    if ((!q.dang && q.t > 3) || q.t > 90) {
      log.push(`hết ở ${q.t.toFixed(1)}s`);
      break;
    }
  }
  console.log(`== ${id}: ${n} ảnh\n${log.join('\n')}\n${loi.length ? 'LỖI ' + loi.join('\n') : 'sạch lỗi'}`);
  await dong();
});
console.log('tổng', ((Date.now() - T0) / 1000).toFixed(0), 'giây');
await b.close();
