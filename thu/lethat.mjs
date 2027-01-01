// node lethat.mjs : mùa lễ ở nhịp giờ thật, qua trang HPVN giả và đúng mã máy chủ trong may-chu/. Dời đồng hồ từ 21/10
// tới 2/11/2027:
// ba ngày trước có câu báo, lễ mở đúng ngày, làm bù nhiều việc một ngày, nhận đủ quà, treo đèn lên nhà, hết lễ thì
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
const luc = (thang, ngay, gio) => Date.UTC(2027, thang - 1, ngay, gio - 7),
  chup = (n) => p.screenshot({ path: `${RA}lethat-${n}.jpg`, type: 'jpeg', quality: 84 });
async function toi(ms, dau, co) {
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
  await f.waitForFunction((n) => trai.S.that?.ngay === n, Math.floor((ms + 252e5) / 864e5), { timeout: 15000 });
  await p.waitForTimeout(1300);
  if (co) await f.waitForFunction('window.trai.muaLe?.h', null, { timeout: 15000 });
  return f;
}
const luu = async (f) => {
  await f.evaluate(() => {
    trai.mang.ghi(trai.S);
    return trai.mang.ngay();
  });
  await p.waitForTimeout(700);
  return p.evaluate(() => {
    const o = hpvn.doc(),
      t = JSON.parse(o.save).trai;
    return { le: t.le ?? null, co: t.co, nghi: o.nghi?.loi ?? null };
  });
};
/** Làm n việc bằng luật thật. Lúa đã trồng từ bản lưu trước nên lần gặt hợp lệ với máy chủ. */
const lam = (f, n) =>
  f.evaluate(async (n) => {
    const L = await import('./src/le.js'),
      { S: s, R } = trai,
      ra = [];
    for (let i = 0; i < n; i++) {
      const v = L.leNay(s)?.viec;
      if (!v) break;
      for (const [k, q] of Object.entries(v.need ?? {})) if ((s.bag[k] ?? 0) < q) return [...ra, `thiếu ${k}`];
      const [t, m] = v.tay ?? [];
      if (t === 'le') {
        L.doNay(s);
        for (let q = 0; q < m; q++) L.chamDo(s, q);
      } else if (t === 'gat') {
        for (let q = 0; q < m; q++) {
          const o = s.plots.findIndex((x) => x.crop && x.g >= 1);
          if (o >= 0) R.harvest(s, o);
        }
      } else if (t === 'lun') {
        for (let q = 0; q < m; q++) R.tossGnome(s);
      } else if (t) R.dem(s, t, m);
      if (!L.xongViecLe(s)) return [...ra, `kẹt ${v.id} ${L.leNay(s).lam}`];
      ra.push(v.id);
    }
    return ra;
  }, n);
const trong = (f) =>
  f.evaluate(() => {
    for (const o of trai.S.plots) Object.assign(o, { crop: 'lua', g: 0.05, wet: 1, hurt: false });
  });
const hang = async (f, ma) => {
    await f.evaluate(() => ((trai.soTrai.moNgan = { tuan: true, duong: true }), trai.soTrai.mo('nay')));
    await p.waitForTimeout(400);
    const r = await f.evaluate((ma) => document.querySelector(`[data-di="${ma}:"]`)?.innerText ?? null, ma);
    return r;
  },
  dong = (f) =>
    f.evaluate(() => {
      const q = document.querySelector('#sheet');
      if (q.open) q.close();
    });
try {
  let f = await toi(luc(10, 21, 20), true);
  ok(
    '21/10 chưa có gì',
    (await f.evaluate('document.querySelector("#le").hidden && !trai.S.le')) &&
      !(await hang(f, 'leSap')) &&
      !(await f.evaluate(() =>
        performance.getEntriesByType('resource').some((r) => /hoile|le3d|trangnha|truyenle/.test(r.name)),
      )),
  );
  await dong(f);
  await trong(f);
  await luu(f);
  f = await toi(luc(10, 22, 9));
  let h = await hang(f, 'leSap');
  ok('22/10 báo trước ba ngày', /Còn 3 ngày nữa tới Halloween/.test(h ?? ''), h);
  await f.locator('[data-di="leSap:"]').scrollIntoViewIfNeeded();
  await chup('bao');
  await dong(f);
  f = await toi(luc(10, 24, 9));
  h = await hang(f, 'leSap');
  ok('24/10 mai là lễ', /Mai là Halloween/.test(h ?? ''), h);
  await f.click('[data-di="leSap:"]');
  await p.waitForTimeout(400);
  ok(
    'chạm thì nghe một câu',
    /tám ngày/.test(await f.evaluate(() => document.querySelector('#hint').innerText)) &&
      !(await f.evaluate(() => document.querySelector('#sheet').open)),
  );
  f = await toi(luc(10, 25, 0.2), false, true);
  ok(
    '25/10 mở từ 0 giờ',
    await f.evaluate(
      '!document.querySelector("#le").hidden && trai.muaLe.h.n === 0 && trai.muaLe.h.id === "halloween"',
    ),
  );
  ok('hết câu báo, có hàng làm ngay', !(await hang(f, 'leSap')) && /Khắc mặt cho bí/.test((await hang(f, 'le')) ?? ''));
  await chup('hang');
  await dong(f);
  await f.evaluate('void trai.muaLe.mo()');
  await f.waitForFunction('document.body.classList.contains("canh")', null, { timeout: 9000 });
  await p.waitForTimeout(1500);
  await f.click('#qua');
  await f.waitForFunction('document.querySelector("#sheet").open', null, { timeout: 20000 });
  await p.waitForTimeout(400);
  ok(
    'bảng ghi ngày hết lễ',
    /hết ngày 1 tháng 11/.test(await f.evaluate(() => document.querySelector('#sheetBody').innerText)),
  );
  await chup('bang');
  await dong(f);
  let r = await lam(f, 3);
  ok('ngày đầu chỉ một việc', r.join() === 'khac', r);
  let s = await luu(f);
  ok('máy chủ nhận ngày đầu', s.le.so.halloween[2027] === 1 && !s.nghi, s);
  f = await toi(luc(10, 28, 9), false, true);
  ok('cảnh mở không diễn lại', (await f.evaluate('trai.S.le.mo')) === 1);
  r = await lam(f, 7);
  ok('28/10 bù ba việc', r.join() === 'keo,roi,rom', r);
  await f.evaluate(async () => {
    const L = await import('./src/le.js');
    L.treoTrang(trai.S, 'halloween');
  });
  s = await luu(f);
  ok('máy chủ nhận ngày bù và đèn treo', s.le.so.halloween[2027] === 4 && s.le.mac === 'halloween' && !s.nghi, s);
  await f.waitForFunction('trai.muaLe.trang?.G', null, { timeout: 9000 });
  f = await toi(luc(10, 31, 21), false, true);
  r = await lam(f, 7);
  ok('31/10 xong cả bảy', r.join() === 'khan,bua,den', r);
  s = await luu(f);
  ok(
    'đủ quà, máy chủ không nghi',
    s.le.so.halloween[2027] === 7 && s.co.thapbi >= 1 && s.co.tuonglun >= 1 && !s.nghi,
    s,
  );
  f = await toi(luc(11, 1, 20), false, true);
  ok('ngày cuối vẫn mở, hết việc', await f.evaluate('trai.muaLe.h.viec === null && trai.muaLe.h.b === 7'));
  f = await toi(luc(11, 2, 9));
  await p.waitForTimeout(2500);
  ok('2/11 đóng', await f.evaluate('document.querySelector("#le").hidden && !trai.muaLe.h'));
  ok(
    'nhà vẫn treo đèn, đổi được từ Hôm nay',
    (await f.evaluate('!!trai.muaLe.trang?.G')) && /Bí khắc và đèn cam/.test((await hang(f, 'leTrang')) ?? ''),
  );
  await dong(f);
  s = await luu(f);
  ok('máy chủ vẫn không nghi', !s.nghi && s.le.so.halloween[2027] === 7, s);
  const xem = await p.evaluate(() =>
    hpvn.doc() && hpvn.BB?.traiXem ? hpvn.BB.traiXem(JSON.parse(hpvn.doc().save).trai).le : 0,
  );
  if (xem) ok('bạn sang chơi thấy đèn', xem.mac === 'halloween', xem);
} catch (e) {
  ok('chạy trọn', false, String(e.message).slice(0, 400));
  await chup('hong').catch(() => 0);
}
ok('trang không báo lỗi', !loi.length, loi.slice(0, 4));
await b.close();
console.log(sai ? `${sai} chỗ sai` : 'mùa lễ giờ thật: đạt');
process.exit(sai ? 1 : 0);
