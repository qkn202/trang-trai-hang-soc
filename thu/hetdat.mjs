// node hetdat.mjs [luat|dt|pc] : đồ bày không giới hạn số món, hết đất mới thôi; luống đất vẫn có hạn. luat: luật, bản
// lưu, máy chủ soi (không cần trình duyệt). dt, pc: bấm thật trong trang.
import * as R from '../src/rules.js';
import * as K from '../src/cap.js';
import { kiem, dungKhuon } from '../src/kiem.js';
const viec = process.argv[2] ?? 'luat,dt,pc';
let sai = 0;
const xem = (ten, dung, them = '') => {
    if (!dung) sai++;
    console.log(`${dung ? 'được' : 'HỎNG'}  ${ten}${them ? ` (${them})` : ''}`);
  },
  sao = (o) => JSON.parse(JSON.stringify(o));
/** Rải món k vào mọi ô còn trống, chừa lại con ô. */
const lapKin = (s, k = 'da', con = 0) => {
  const L = [],
    m = R.taken(s);
  for (let j = -20; j <= 13; j++)
    for (let i = -21; i <= 20; i++) if (R.canPut(s, k, { i, j, r: 0 }, undefined, m)) L.push({ i, j, r: 0 });
  let n = 0;
  for (const o of L.slice(0, L.length - con)) if (R.buyItem(s, k, o)) n++;
  return n;
};
if (viec.includes('luat')) {
  const T0 = Date.UTC(2026, 11, 31, 3),
    moi = (khu = Object.keys(K.DAT_MO)) => {
      const s = R.newGame();
      s.story = R.STORY.length;
      s.stage = 5;
      s.xu = 300_000;
      s.luc = T0;
      s.khu = khu;
      (s.dem ??= {}).don = 0;
      while (K.capTrai(s) < 30) s.dem.don += 5;
      s.capNhan = K.capTrai(s);
      return s;
    };
  const goc = moi(),
    s = sao(goc),
    n = lapKin(s);
  xem('rải đá tới khi hết đất', s.do.length > 600 && !R.choGan(s, 'da', [0, 0]), `${s.do.length} món, rải ${n}`);
  xem('hết đất thì không đặt chồng được', R.buyItem(s, 'da', { i: s.do.at(-1).i, j: s.do.at(-1).j, r: 0 }) === null);
  xem('trả đúng tiền từng món', goc.xu - s.xu === n * R.ITEMS.da.gia, `${goc.xu - s.xu}`);
  s.luc = T0 + 36e5;
  const k = kiem(goc, s, T0, T0 + 36e5);
  xem('máy chủ nhận bản lưu kín đất', k.ok, k.loi.join());
  xem('bản lưu còn nhẹ', JSON.stringify(s).length < 60_000, `${Math.round(JSON.stringify(s).length / 1024)} KB`);
  const bia = sao(s);
  while (bia.do.length <= R.SO_O) bia.do.push({ k: 'da', i: 0, j: 0, r: 0 });
  xem('nhiều món hơn số ô của bản đồ thì máy chủ chặn', dungKhuon(bia).includes('qua-nhieu-mon'), `${R.SO_O} ô`);
  const x0 = s.xu;
  for (let i = s.do.length - 1; i >= 0; i--) if (s.do[i].k === 'da' && !s.do[i].cu) R.removeItem(s, { do: i });
  xem('bán hết đá thì tiền về y như cũ, không lời', s.xu === goc.xu, `${x0} lên ${s.xu}`);
  for (const [khu, han] of [
    [[], 12],
    [['ao'], 14],
    [Object.keys(K.DAT_MO), 20],
  ]) {
    const q = moi(khu);
    q.xu = 9e6;
    lapKin(q, 'luong');
    xem(
      `${khu.length} khu đất: vẫn nhiều nhất ${han} luống`,
      q.plots.length <= han && R.maxLuong(q) === han,
      `${q.plots.length}`,
    );
  }
  {
    const q = sao(goc);
    lapKin(q, 'da', 1);
    xem('quá 222 món vẫn nhận được quà tự bày', !!R.datGan(q, 'boncham', [5, -1]));
    xem('hết đất thì quà không tự bày được, để vào khay', R.datGan(q, 'boncham', [5, -1]) === null);
  }
  {
    const q = sao(goc),
      r = sao(goc),
      chay = (o) => {
        R.vaoNhipThat(o, T0);
        const t = performance.now();
        R.denGio(o, T0 + 100 * 864e5);
        for (let i = 0; i < 600; i++) R.tick(o, 60);
        return performance.now() - t;
      };
    lapKin(q);
    chay(sao(r));
    const a = chay(r),
      c = chay(q);
    xem(
      'vắng 100 ngày rồi mở lại trại kín đất vẫn nhanh',
      c < 1500,
      `${a.toFixed(0)} ms trại thường, ${c.toFixed(0)} ms trại kín`,
    );
  }
}
const TRANG = [
  ['dt', 390, 844],
  ['pc', 1280, 720],
].filter(([t]) => viec.split(',').includes(t));
if (TRANG.length) {
  const { moTrinhDuyet, moGame, song, dungMay, RA } = await import('./trinhduyet.mjs'),
    { mkdirSync } = await import('node:fs'),
    b = await moTrinhDuyet();
  mkdirSync(RA + 'hetdat', { recursive: true });
  await song(TRANG, 2, async ([ten, w, h]) => {
    const { page: p, loi, dong } = await moGame(b, { w, h, q: '?canh=0' }),
      st = (f, a) => p.evaluate(f, a),
      co = (t, d, v = '') => xem(`${ten}: ${t}`, d, v),
      chup = (t) => p.screenshot({ path: `${RA}hetdat/${ten}-${t}.jpg`, type: 'jpeg', quality: 78 });
    /* trại mở đủ đất, bày kín, chừa đúng một ô ở xa giữa màn hình */
    const o = await st(async () => {
      const S = trai.S,
        R = trai.R;
      for (const i of [0, 1, 2]) {
        S.story = i;
        S.order = R.STORY[i];
        for (const [g, q] of Object.entries(S.order.need ?? {})) S.bag[g] = q;
        if (S.order.viec) S.viec = S.order.viec[1];
        R.deliver(S);
      }
      S.gap = true;
      for (const k in S.kim) S.kim[k] = 0;
      S.khu = ['ao', 'doi', 'sau', 'rung'];
      S.xu = 50000;
      S.t = 0.3;
      await trai.taiHet();
      const L = [],
        m = R.taken(S),
        K = ['da', 'hoa', 'da', 'den', 'bon'];
      for (let j = -20; j <= 13; j++)
        for (let i = -21; i <= 20; i++) if (R.canPut(S, 'da', { i, j, r: 0 }, undefined, m)) L.push({ i, j, r: 0 });
      const cuoi = L.at(-1);
      L.slice(0, -1).forEach((q, n) => R.buyItem(S, K[n % 5], q));
      trai.applyStage(false);
      trai.bay();
      return { ...cuoi, n: S.do.length };
    });
    co('bày kín quá 222 món', o.n > 600, `${o.n} món`);
    await p.waitForTimeout(900);
    await chup('kin');
    await p.click('#xay');
    await p.waitForTimeout(500);
    await p.click('[data-mon=da]');
    await p.waitForTimeout(900);
    const cam = await st(() => trai.xay.cam && { ...trai.xay.cam.o, ok: trai.xay.cam.ok });
    co('cầm đá: game tự tìm ra ô trống cuối cùng', !!cam?.ok && cam.i === o.i && cam.j === o.j, JSON.stringify(cam));
    await dungMay(p);
    await p.click('[data-v=dat]');
    await p.waitForTimeout(600);
    co('đặt được viên cuối', (await st('trai.S.do.length')) === o.n + 1);
    await chup('vien-cuoi');
    if (await st('!!trai.xay.cam')) await p.click('[data-v=huy]');
    await p.waitForTimeout(200);
    await p.click('[data-mon=da]');
    await p.waitForTimeout(600);
    const chu = await st(() => {
      const q = trai.xay.tay.querySelector('p'),
        r = q.getBoundingClientRect();
      q.style.pointerEvents = 'auto';
      /* lời báo nổi trên hàng nút để cú chạm xuyên qua được */
      const tren = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) === q;
      q.style.pointerEvents = '';
      return tren ? q.textContent : '';
    });
    co('hết đất thì nói rõ, chữ không bị che', /Hết chỗ trống 1 x 1 ô rồi/.test(chu), chu);
    co('hết đất thì nút đặt không ăn', !(await st('trai.xay.cam?.ok')));
    await chup('het-dat');
    if (await st('!!trai.xay.cam')) await p.click('[data-v=huy]');
    await p.click('#xongXay');
    await p.waitForTimeout(400);
    /* cả nhà vẫn đi lại, không kẹt lỗi; lưu rồi mở lại còn đủ */
    const ms = await st(() => {
      const t = performance.now();
      trai.step(900, 1 / 15);
      return (performance.now() - t) / 900;
    });
    co('chạy một phút với trại kín, không lỗi', loi.length === 0, `${ms.toFixed(1)} ms mỗi bước ${loi.slice(0, 1)}`);
    await p.waitForTimeout(2500);
    const luu = await st(() => {
      trai.luu?.();
      const v = Object.values(localStorage).find((q) => q.includes('"plots"'));
      return v ? JSON.parse(v).do.length : 0;
    });
    await p.reload();
    await p.waitForFunction('window.trai?.S', null, { timeout: 25000 });
    await p.waitForTimeout(1500);
    const lai = await st('trai.S.do.length');
    co('mở lại vẫn đủ món', lai === o.n + 1, `lưu ${luu}, mở lại ${lai}`);
    await chup('mo-lai');
    co('không lỗi', loi.length === 0, loi.slice(0, 2).join(' | '));
    await dong();
  });
  await b.close();
}
console.log(sai ? `${sai} chỗ sai` : 'đạt hết');
process.exit(sai ? 1 : 0);
