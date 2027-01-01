// node suau-khung.mjs [chỉ đo] : đứng yên thì không tìm chỗ trống và gần như không đụng vào trang ở mỗi khung hình; dời
// hay đặt món lớn thì đống vật liệu vẫn nằm đúng chỗ trống.
import { moTrinhDuyet, DIA } from './trinhduyet.mjs';
const b = await moTrinhDuyet();
let hong = 0;
const la = (t, d, x = '') => {
  hong += !d;
  console.log(`${d ? 'đạt ' : 'SAI '} ${t} ${x}`);
};
const san = "window.trai?.S && document.querySelector('#boot').classList.contains('gone')",
  loi = [];
{
  /* đo lúc đứng yên, vòng lặp thật */
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true }),
    p = await c.newPage(),
    cdp = await c.newCDPSession(p);
  p.on('pageerror', (e) => loi.push(String(e).slice(0, 200)));
  await p.goto(`${DIA}?canh=0`);
  await p.waitForFunction(san, null, { timeout: 60000 });
  await p.waitForTimeout(8000);
  const D = await p.evaluate(
    () =>
      new Promise((ok) => {
        let dom = 0,
          n = 0;
        const M = {},
          mo = new MutationObserver((L) => {
            dom += L.length;
            for (const m of L) {
              const e = m.target.nodeType === 1 ? m.target : m.target.parentElement,
                k = `${m.type}:${m.attributeName ?? ''}@${e?.id || String(e?.className?.baseVal ?? e?.className ?? '').split(' ')[0] || e?.tagName}`;
              M[k] = (M[k] ?? 0) + 1;
            }
          }),
          t0 = performance.now();
        mo.observe(document.documentElement, { subtree: true, childList: true, attributes: true, characterData: true });
        const f = (t) => {
          n++;
          if (t - t0 < 6000) requestAnimationFrame(f);
          else {
            mo.disconnect();
            ok({
              khung: Math.round(n / 6),
              dom: Math.round(dom / 6),
              M: Object.entries(M)
                .sort((a, z) => z[1] - a[1])
                .slice(0, 5)
                .map(([k, v]) => `${k} ${v}`),
            });
          }
        };
        requestAnimationFrame(f);
      }),
  );
  await cdp.send('HeapProfiler.enable');
  await cdp.send('HeapProfiler.collectGarbage');
  await cdp.send('HeapProfiler.startSampling', {
    samplingInterval: 8192,
    includeObjectsCollectedByMajorGC: true,
    includeObjectsCollectedByMinorGC: true,
  });
  await p.waitForTimeout(5000);
  const { profile: H } = await cdp.send('HeapProfiler.stopSampling');
  let byte = 0;
  const di = (n) => {
    byte += n.selfSize;
    n.children?.forEach(di);
  };
  di(H.head);
  await cdp.send('Profiler.enable');
  await cdp.send('Profiler.startPreciseCoverage', { callCount: true, detailed: false });
  await cdp.send('Profiler.takePreciseCoverage');
  await p.waitForTimeout(5000);
  const { result } = await cdp.send('Profiler.takePreciseCoverage'),
    f = result.find((r) => /src\/rules\.js/.test(r.url))?.functions.find((q) => q.functionName === 'choGan'),
    goi = (f?.ranges[0].count ?? 0) / 5;
  await cdp.send('Profiler.stopPreciseCoverage');
  await cdp.send('Profiler.start');
  await p.waitForTimeout(5000);
  const { profile: P } = await cdp.send('Profiler.stop'),
    ten = new Map(P.nodes.map((n) => [n.id, n.callFrame.functionName]));
  let cho = 0,
    nghi = 0;
  P.samples.forEach((id, i) => {
    if (ten.get(id) === 'choGan') cho += P.timeDeltas[i];
    if (ten.get(id) === '(idle)') nghi += P.timeDeltas[i];
  });
  console.log(
    `đo đứng yên: ${D.khung} khung/giây, choGan ${goi} lần/giây (${(cho / 5000).toFixed(1)} ms/giây), đổi trang ${D.dom} lần/giây, cấp phát ${(byte / 1048576 / 5).toFixed(1)} MB/giây, máy nghỉ ${(nghi / 50000).toFixed(0)}% | ${D.M.join(', ')}`,
  );
  la('đứng yên không tìm chỗ trống', goi < 1, `${goi}/giây`);
  la('đứng yên ít đụng vào trang', D.dom < 270, `${D.dom}/giây, bản cũ 2.709`);
  await c.close();
}
{
  /* đúng chỗ: so với cách tính lại từ đầu mỗi lần, qua đặt, dời, cất, đổi trại */
  const c = await b.newContext({ viewport: { width: 1366, height: 768 } }),
    p = await c.newPage();
  p.on('pageerror', (e) => loi.push(String(e).slice(0, 200)));
  await p.goto(`${DIA}?dung=1`);
  await p.waitForFunction(san, null, { timeout: 60000 });
  const R = await p.evaluate(() => {
    const T = trai,
      { R, K } = T,
      ra = {},
      nho = {};
    let L = [];
    const g = T.vatLieu.dat;
    T.vatLieu.dat = function (x) {
      L = x;
      return g.call(this, x);
    };
    const s = T.S;
    s.gap = s.mo = true;
    s.phep.hoc = true;
    s.stage = 5;
    s.story = R.STORY.length;
    s.do = s.do.filter((o) => R.ITEMS[o.k].nha);
    for (const k in s.kim) s.kim[k] = 0;
    s.dem ??= {};
    s.stats.harvests = 5000;
    s.stats.orders = 900;
    s.capGiu = 60;
    s.cu = { ...(s.cu ?? {}), cap: 60 };
    T.bay();
    /* bản lưu có góp dở cho mọi công trình */
    s.gopXu = {};
    for (const k of [...Object.keys(K.LON), 'rung']) s.gopXu[k] = 30_000;
    const dung = (ten) => {
      T.step(2);
      const ds = L.map(([k, , c]) => [k, c.map((v) => +v.toFixed(3))]);
      ra[ten] = {
        n: ds.length,
        lech: ds
          .filter(([k, c]) => {
            if (k === 'rung' || k === 'guong' || s.do.some((o) => o.k === k)) return false;
            const q = R.choGan(s, k, K.LON[k].canh),
              m = R.center(R.ITEMS[k], q ?? { i: K.LON[k].canh[0], j: K.LON[k].canh[1], r: 0 });
            return Math.hypot(m[0] - c[0], m[1] - c[1]) > 0.01;
          })
          .map(([k]) => k),
        ds: JSON.stringify(ds),
      };
    };
    dung('đầu');
    const k0 = L.map(([k]) => k).find((k) => K.LON[k]?.canh && !s.do.some((o) => o.k === k)),
      q = k0 && R.choGan(s, k0, K.LON[k0].canh);
    ra.k0 = k0;
    /* chắn đúng chỗ đó bằng một món đặt qua khay */
    s.co.cay = (s.co.cay ?? 0) + 1;
    s.xu = 9e5;
    T.xay.open();
    {
      let at = null;
      for (let a = -1; a < 3 && !at; a++)
        for (let b = -1; b < 3 && !at; b++)
          if (R.canPut(s, 'cay', { i: q.i + a, j: q.j + b, r: 0 })) at = { i: q.i + a, j: q.j + b, r: 0 };
      T.xay.lay('cay', at);
      T.xay.dat();
    }
    dung('đặt chắn');
    const o = s.do.find((x) => x.k === 'cay');
    ra.coCay = !!o;
    if (o) {
      const cu = [o.i, o.j];
      o.i += 9;
      o.j += 3;
      T.bay();
      dung('dời đi');
      [o.i, o.j] = cu;
      T.bay();
      dung('dời về');
      s.do.splice(s.do.indexOf(o), 1);
      T.bay();
      dung('cất đi');
    }
    return ra;
  });
  for (const t of ['đầu', 'đặt chắn', 'dời đi', 'dời về', 'cất đi'])
    la(`${t}: đống vật liệu đúng chỗ`, R[t]?.n > 0 && !R[t].lech.length, `${R[t]?.n} đống ${R[t]?.lech ?? ''}`);
  la(
    'món chắn làm đống vật liệu đổi chỗ, cất đi thì về chỗ cũ',
    R['đặt chắn']?.ds !== R['đầu'].ds && R['cất đi']?.ds === R['đầu'].ds,
    R.k0,
  );
  /* ghim vẫn hiện, ẩn đúng */
  const G = await p.evaluate(() => {
    const T = trai;
    T.xay.on && T.xay.xong();
    T.S.oven.ready = 'banh';
    T.S.cow.milk = 1;
    T.step(60);
    const e = () =>
      [...document.querySelectorAll('.pin')].filter((x) => !x.hidden).map((x) => x.getAttribute('aria-label'));
    const a = e();
    T.S.oven.ready = null;
    T.S.cow.milk = 0;
    T.step(5);
    return [a, e(), document.querySelector('#arc').getAttribute('stroke-dasharray')];
  });
  la('ghim hiện và ẩn đúng', G[0].includes('Lấy sữa') && !G[1].includes('Lấy sữa'), JSON.stringify(G));
  await c.close();
}
la('không lỗi', !loi.length, loi.join());
await b.close();
console.log(hong ? `HỎNG ${hong} chỗ` : 'đạt hết');
process.exit(hong ? 1 : 0);
