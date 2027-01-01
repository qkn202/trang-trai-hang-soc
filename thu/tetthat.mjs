// node tetthat.mjs : hội Tết ở nhịp giờ thật, qua trang HPVN giả và đúng mã máy chủ trong may-chu/. Dời đồng hồ từ 29/1
// tới 13/2/2027:
// hội mở đúng ngày, làm bù mỗi ngày ba việc, nồi bánh nấu qua đêm, xông đất bạn, góp đủ mười bốn việc, hết hội thì
// đóng, máy chủ không nghi ngờ gì.
import { DIA, RA, moTrinhDuyet } from './trinhduyet.mjs';
const b = await moTrinhDuyet(),
  GIA = DIA.replace('index.html', 'thu/hpvn.html') + '?mo=0',
  loi = [];
let sai = 0;
const ok = (ten, dk, them = '') => {
  if (!dk) {
    sai++;
    console.log('SAI', ten, JSON.stringify(them));
  }
};
const c = await b.newContext({ viewport: { width: 390, height: 934 }, hasTouch: true }),
  p = await c.newPage();
await c.addInitScript(() => {
  const D = Date.now.bind(Date),
    o = +(localStorage.getItem('__lech') || 0);
  Date.now = () => D() + o;
});
p.on('pageerror', (e) => loi.push(String(e.stack).slice(0, 300)));
p.on('console', (m) => {
  if (m.type() === 'error') loi.push(m.text().slice(0, 200));
});
const luc = (thang, ngay, gio) => Date.UTC(2027, thang - 1, ngay, gio - 7);
/** Mở game vào đúng lúc ms, giờ Việt Nam. */
async function toi(ms, dau) {
  await p.goto(GIA);
  await p.evaluate((l) => localStorage.setItem('__lech', String(l)), ms - Date.now());
  await p.goto(GIA);
  await p.waitForFunction('window.hpvn');
  if (dau)
    await p.evaluate(() => {
      const t = hpvn.coLo();
      for (const k in t.bag) if (hpvn.R.coMon(t, k)) t.bag[k] = 40;
      hpvn.chep(t);
    });
  await p.evaluate('void hpvn.mo()');
  const el = p.locator('iframe').first();
  await el.waitFor();
  const f = await (await el.elementHandle()).contentFrame();
  await f.waitForFunction('window.trai?.S && document.querySelector("#boot").classList.contains("gone")', null, {
    timeout: 25000,
  });
  await p.waitForTimeout(1300);
  if (ms >= luc(1, 30, 0) && ms < luc(2, 13, 0))
    await f.waitForFunction('window.trai.hoiTet?.h', null, { timeout: 15000 });
  return f;
}
/** Lưu lên máy chủ rồi đọc lại bản máy chủ đang giữ. */
const luu = async (f) => {
  await f.evaluate(() => {
    trai.mang.ghi(trai.S);
    return trai.mang.ngay();
  });
  await p.waitForTimeout(700);
  return p.evaluate(() => {
    const o = hpvn.doc();
    return { ...JSON.parse(o.save).trai.tet, nghi: o.nghi?.loi ?? null };
  });
};
/** Làm n việc bằng luật thật: gieo rồi gặt, xua dê, hái phong bao, gói và vớt bánh. */
const lam = (f, n) =>
  f.evaluate(async (n) => {
    const T = await import('./src/tet.js'),
      { S: s, R } = trai,
      ra = [],
      nay = () => Date.now();
    for (let i = 0; i < n; i++) {
      const h = T.tetNay(s),
        v = h?.viec;
      if (!v) break;
      for (const [k, q] of Object.entries(v.need ?? {})) if ((s.bag[k] ?? 0) < q) return [...ra, `thiếu ${k}`];
      const [t, m] = v.tay ?? [];
      if (t === 'gat') {
        for (let q = 0; q < m; q++) {
          const o = s.plots.findIndex((x) => x.crop && x.g >= 1);
          if (o >= 0) R.harvest(s, o);
        }
      } else if (t === 'de') {
        for (let q = 0; q < m; q++) T.luaDe(s);
      } else if (t === 'loc') {
        for (let q = 0; q < 3; q++) T.haiLoc(s, q);
      } else if (t === 'goi') T.goiBanh(s, 3, nay());
      else if (t === 'noi') {
        T.gheNoi(s, nay());
        T.votBanh(s, nay());
      } else if (t && t !== 'xong') for (let q = 0; q < m; q++) R.dem(s, t);
      if (!T.xongViecTet(s)) return [...ra, `kẹt ${v.id}`];
      ra.push(v.id);
    }
    return ra;
  }, n);
/** Cho lúa đang trồng chín sẵn từ bản lưu trước, để lần gặt hợp lệ với máy chủ. */
const trong = (f) =>
  f.evaluate(() => {
    for (const o of trai.S.plots)
      if (!o.crop || o.crop === 'bi') Object.assign(o, { crop: 'lua', g: 0.05, wet: 1, hurt: false });
  });
try {
  let f = await toi(luc(1, 29, 22), true);
  ok('29/1 chưa mở', await f.evaluate('document.querySelector("#tet").hidden && !trai.S.tet'));
  await trong(f);
  await luu(f);
  f = await toi(luc(1, 30, 10));
  ok('30/1 mở', await f.evaluate('!document.querySelector("#tet").hidden && trai.hoiTet.h.n === 0'));
  await p.screenshot({ path: `${RA}tetthat-mo.jpg`, type: 'jpeg', quality: 84 });
  let r = await lam(f, 3);
  ok('ngày đầu chỉ một việc', r.join() === 'ca', r);
  await trong(f);
  let s = await luu(f);
  ok('máy chủ nhận ngày đầu', s.b === 1 && !s.nghi, s);
  f = await toi(luc(2, 3, 9));
  r = await lam(f, 5);
  ok('bù ba việc một ngày', r.join() === 'ma,bui,rom', r);
  s = await luu(f);
  ok('máy chủ nhận ngày bù', s.b === 4 && !s.nghi, s);
  f = await toi(luc(2, 4, 21));
  r = await lam(f, 5);
  ok('dê và gói bánh', r.join().startsWith('de,goi'), r);
  s = await luu(f);
  ok('nồi đang nấu', !!s.noi && !s.nghi, s);
  f = await toi(luc(2, 5, 20));
  r = await lam(f, 5);
  ok('vớt bánh giao thừa', r.join() === 'noi', r);
  s = await luu(f);
  ok('có ba cái bánh', s.banh === 3 && !s.nghi, s);
  f = await toi(luc(2, 6, 8));
  await f.evaluate(() => {
    document.querySelector('#sheet').close();
    trai.thamBan.mo();
  });
  await f.getByText('Sang', { exact: true }).first().click({ timeout: 12000 });
  await f.waitForFunction('trai.khach', null, { timeout: 15000 });
  await p.waitForTimeout(1200);
  await p.screenshot({ path: `${RA}tetthat-xong.jpg`, type: 'jpeg', quality: 84 });
  await f.evaluate(() => trai.thamBan.ve());
  await f.waitForFunction('!trai.khach');
  r = await lam(f, 5);
  ok('xông đất mùng 1', r[0] === 'xong', r);
  s = await luu(f);
  ok('máy chủ nhận xông đất', s.tham === 1 && !s.nghi, s);
  f = await toi(luc(2, 9, 12));
  r = await lam(f, 5);
  s = await luu(f);
  ok('mâm, câu đối, lộc', r.join() === 'qua,cau,loc' && !s.nghi, [r, s]);
  f = await toi(luc(2, 12, 21));
  r = await lam(f, 5);
  s = await luu(f);
  ok('xong mười bốn việc', s.b === 14 && !s.nghi, [r, s]);
  ok('có cành đào', await f.evaluate('trai.R.soMon(trai.S, "canhdao") === 1'));
  f = await toi(luc(2, 13, 9));
  ok('13/2 đóng', await f.evaluate('document.querySelector("#tet").hidden'));
  s = await luu(f);
  ok('sổ đã khép', s.het === 1 && s.banh === 0 && !s.nghi, s);
  ok('nêu ở lại', await f.evaluate('trai.R.soMon(trai.S, "neu") === 1'));
  await p.screenshot({ path: `${RA}tetthat-het.jpg`, type: 'jpeg', quality: 84 });
} catch (e) {
  ok('chạy trọn', false, String(e.message).slice(0, 300));
}
ok('trang không báo lỗi', !loi.length, loi.slice(0, 4));
await b.close();
console.log(sai ? `${sai} chỗ sai` : 'Tết giờ thật: đạt');
process.exit(sai ? 1 : 0);
