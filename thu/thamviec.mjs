// Việc lúc đi thăm trại bạn: cho thú ăn vặt, tìm món giấu, đóng dấu, đề bày trại, khen góc. node thu/thamviec.mjs luat
// | dt | ngang | hep | pc
import * as R from '../src/rules.js';
import * as V from '../src/thamviec.js';
import { BAN_THU, choCamOn, daCamOn, dauKhach, loiGiup, moXem, traiThu, traiXem } from '../src/banbe.js';
import { coAo } from '../src/ao.js';
import { tuanTrai } from '../src/cap.js';
import { dungKhuon, kiem } from '../src/kiem.js';
const CHE = process.argv[2] ?? 'luat';
let sai = 0;
const ok = (t, dk, them = '') => {
  if (!dk) sai++;
  console.log(dk ? 'được ' : 'SAI  ', t, them);
};
/** Một trại đã xong chương một. */
const trai = (ngay = 20_000) => {
  const s = R.newGame(3);
  for (let i = 0; i < R.STORY.length; i++) {
    s.story = i;
    s.order = R.STORY[i];
    for (const [g, m] of Object.entries(s.order.need ?? {})) s.bag[g] = m;
    if (s.order.viec) s.viec = s.order.viec[1];
    R.deliver(s);
  }
  s.stage = 5;
  s.ban = { ngay: -1, giup: [], n: 0, moc: 0, ai: {}, so: [], moi: 0 };
  s.that = { ngay, lech: 0 };
  return s;
};
if (CHE === 'luat') {
  const chu = { day: 9, t: 0.3, weather: 'nang', next: 'nang' };
  {
    const s = trai();
    ok(
      'ghi việc: mỗi trại mỗi ngày một lần',
      V.ghiLam(s, 'anvat', 'a') && !V.ghiLam(s, 'anvat', 'a') && V.ghiLam(s, 'anvat', 'b') && V.ghiLam(s, 'dau', 'a'),
    );
    s.that.ngay += 1;
    ok('sang ngày thì làm lại được', !V.daLam(s, 'anvat', 'a') && V.ghiLam(s, 'anvat', 'a'));
  }
  {
    const L = Array.from({ length: 12 }, (_, i) => V.vatCua('ban-x', 20_000 + i));
    ok('một người bạn giấu đủ mười hai loại trong mười hai ngày', new Set(L).size === 12);
  }
  let chap = 0,
    kin = 0;
  for (const b of BAN_THU)
    for (let n = 0; n < 40; n++) {
      const x = traiThu(b, 20_000 + n, chu),
        v = V.vatGiau(x, b.uid, 20_000 + n);
      if (!v) {
        kin++;
        continue;
      }
      if (!R.canPut(x, 'da', { i: v.i, j: v.j, r: 0 })) chap++;
      if (JSON.stringify(v) !== JSON.stringify(V.vatGiau(x, b.uid, 20_000 + n))) chap++;
    }
  ok('món giấu luôn nằm ở ô trống, hỏi lại vẫn chỗ cũ', !chap && !kin, `${chap} ${kin}`);
  {
    const s = trai(),
      q = [];
    for (let i = 0; i < 12; i++) {
      const r = V.ghiTim(s, 'ban-x', V.vatCua('ban-x', s.that.ngay));
      q.push(...r.qua);
      s.that.ngay += 1;
    }
    ok(
      'đủ 4, 8, 12 món thì có quà, không có Sickle',
      q.length === 3 && s.co.chongchong === 1 && s.co.giachoi === 1 && coAo(s, 'm', 'v8') && !coAo(trai(), 'm', 'v8'),
    );
    ok('bản lưu sau khi đủ bộ vẫn đạt kiểm', !dungKhuon(s).length, dungKhuon(s).join());
    const t = structuredClone(s);
    t.co.giachoi = 2;
    ok('tự thêm một giá chổi thì bị bắt', dungKhuon(t).includes('mon-xe'));
    t.co.giachoi = 1;
    t.tham.vat = t.tham.vat.slice(0, 11);
    ok('bớt món đã tìm thì bị bắt', dungKhuon(t).includes('mon-xe') && V.kiemTham(s, t, 1).includes('di-lui'));
    ok('máy chủ biết món nào thật', V.saiVat(s, ['phao']) && !V.saiVat(s, V.VAT));
  }
  ok(
    'mười sáu đề, mỗi tuần một đề, mười sáu tuần đủ cả',
    V.DE.length === 16 && new Set(Array.from({ length: 16 }, (_, i) => V.deTuan(2800 + i).id)).size === 16,
  );
  ok(
    'đề nào cũng có món đứng đầu mua được bằng Sickle',
    V.DE.every((d) =>
      d.can.every(
        ([k]) => R.ITEMS[V.LOAI[k][0]].gia > 0 && !R.ITEMS[V.LOAI[k][0]].ky && V.LOAI[k].every((m) => R.ITEMS[m]),
      ),
    ),
  );
  {
    const gia = V.DE.map((d) => d.can.reduce((n, [k, m]) => n + R.ITEMS[V.LOAI[k][0]].gia * m, 0));
    ok('đề đắt nhất cũng dưới 450 Sickle', Math.max(...gia) < 450, `${Math.min(...gia)} tới ${Math.max(...gia)}`);
  }
  {
    let du = 0;
    for (const de of V.DE) {
      const s = { do: [] };
      de.can.forEach(([k, n], l) => {
        for (let i = 0; i < n; i++) s.do.push({ k: V.LOAI[k][0], i: l * 2 - 2, j: i - 1, r: 0 });
      });
      const q = V.gocDe(s, de);
      s.do.forEach((o, i) => {
        o.i += i * 9;
      });
      const x = V.gocDe(s, de);
      if (q.dat && !q.thieu.length && !x.dat && x.co < x.can) du++;
    }
    ok('đặt gần nhau thì đạt, rải xa thì không', du === 16, du);
  }
  {
    const s = trai();
    while (V.deTuan(tuanTrai(s)).id !== 'xomong') s.that.ngay += 7;
    const de = V.deTuan(tuanTrai(s));
    ok('chưa bày thì chưa treo được', V.nhanDe(s) === null);
    ok('bày được góc trong trại mới', V.bayDe(s, de));
    const xu = s.xu,
      cu = { ...s.co },
      q = V.nhanDe(s);
    ok(
      'treo huy hiệu được một món, không có Sickle',
      q && s.co[q[0]] === (cu[q[0]] ?? 0) + q[1] && s.xu === xu && V.huyHieu(s),
    );
    ok('một tuần một lần', V.nhanDe(s) === null);
    const a = structuredClone(s);
    s.that.ngay += 7;
    ok('sang tuần thì huy hiệu hết hạn', !V.huyHieu(s) && a.tham.de.n === 1);
    const b = structuredClone(a);
    b.tham.de.n = 3;
    ok('tự tăng số huy hiệu thì bị bắt', V.kiemTham(a, b, 1).includes('de-bay'));
    b.tham.de = { tuan: tuanTrai(b) + 1, n: 1 };
    ok('huy hiệu của tuần chưa tới thì sai khuôn', V.khuonTham(b).length === 1);
    const x = traiXem(a),
      m = moXem(JSON.parse(JSON.stringify(x)));
    ok(
      'bạn bè thấy huy hiệu, không thấy sổ',
      V.huyHieu(m) && x.huyDe === tuanTrai(a) && !x.tham && !JSON.stringify(x).includes('"cho"'),
    );
    ok(
      'bày đủ rồi thì qua được mọi cổng',
      ((t) => {
        const r = kiem(a, structuredClone(a), t, t + 60_000);
        return r.ok;
      })(Date.UTC(2026, 9, 1)),
    );
  }
  {
    const s = trai();
    for (const u of ['a', 'b', 'c']) V.ghiKhen(s, u);
    ok('mỗi tuần ba lời khen', V.conKhen(s) === 0 && !V.ghiKhen(s, 'd'));
    s.that.ngay += 7;
    ok('sang tuần khen tiếp được', V.conKhen(s) === 3);
  }
  {
    const s = trai(),
      nay = 1.8e12,
      L = [
        V.thuGhe('a', 'An', 'gryffindor', 'anvat', { con: 'ga' }, nay - 9e5),
        V.thuGhe('b', 'Bình', 'ravenclaw', 'dau', { dau: 'phuong' }, nay - 8e5),
        V.thuGhe('b', 'Bình', 'ravenclaw', 'dau', { dau: 'hoa' }, nay - 7e5),
        V.thuGhe('c', 'Chi', null, 'khen', {}, nay - 6e5),
        { kind: 'ghe', uid: 'x', viec: 'lạ' },
        { kind: 'ghe', viec: 'dau' },
      ],
      r = V.nhanGhe(s, L, nay);
    ok('thư ghé chơi vào sổ, thư lạ thì bỏ', r.length === 4 && s.ban.so.length === 4 && s.ban.moi === 4);
    ok('mỗi người một ô dấu, dấu mới đè dấu cũ', s.tham.dau.length === 1 && s.tham.dau[0].d === 'hoa');
    ok('đếm lời khen của tuần', s.tham.duoc.n === 1);
    ok(
      'lượt cho ăn vặt cảm ơn được, không tính vào số lần giúp',
      choCamOn(s.ban.so[3], nay) && dauKhach(s, nay).filter((o) => o.viec === 'anvat').length === 1 && s.ban.n === 0,
    );
    daCamOn(s, 'a');
    ok('cảm ơn rồi thì giỏ biến mất', !dauKhach(s, nay).length);
    ok(
      'lời kể đủ cho cả ba việc',
      s.ban.so.every((o) => loiGiup(o)?.length > 8),
      s.ban.so.map(loiGiup).join(' | '),
    );
    ok(
      'mã lạ bị thay bằng mã đầu',
      V.thuGhe('a', 'x'.repeat(90), null, 'dau', { dau: '<b>' }, 1).dau === V.DAU[0] &&
        V.thuGhe('a', 'x'.repeat(90), null, 'dau', {}, 1).ten.length === 40,
    );
    ok('bản lưu có sổ khách vẫn đạt kiểm', !dungKhuon(s).length, dungKhuon(s).join());
  }
  {
    const s = trai();
    ok(
      'trại cũ chưa có ô này vẫn mở được',
      !V.khuonTham(s).length && !V.huyHieu(s) && V.soVat(s) === 0 && V.tangTham(s, 'giachoi') === 0,
    );
    const m = R.newGame(3);
    m.tham = { vat: [] };
    ok('trại chưa xong chương một mà có ô này là bịa', V.khuonTham(m).length === 1);
    for (const x of [
      [],
      5,
      { vat: ['phao', 'phao'] },
      { vat: ['la'] },
      { cho: [3] },
      { dau: [{ uid: 'a', d: 'la', ten: 'a', luc: 1 }] },
      { khen: { tuan: 1, cho: ['a', 'b', 'c', 'd'] } },
      { de: { tuan: 1, n: -4 } },
    ]) {
      s.tham = x;
      if (!V.khuonTham(s).length) ok('khuôn lạ phải bị chặn', false, JSON.stringify(x));
    }
  }
  {
    const t0 = performance.now(),
      x = traiThu(BAN_THU[0], 20_000, chu);
    for (let i = 0; i < 260; i++)
      x.do.push({ k: ['hoa', 'den', 'ghe', 'bi'][i % 4], i: (i % 24) - 12, j: (i % 29) - 15, r: 0 });
    for (const d of V.DE) V.gocDe(x, d);
    V.vatGiau(x, 'a', 1);
    ok('trại đông đồ vẫn tính nhanh', performance.now() - t0 < 400, `${Math.round(performance.now() - t0)}ms`);
  }
  console.log(sai ? `${sai} SAI` : 'đạt hết');
  process.exit(sai ? 1 : 0);
}
if (CHE === 'mang') {
  // qua trang HPVN giả: mỗi việc là một yêu cầu thật tới máy chủ, mất mạng thì không tính là đã làm, thư ghé của người
  // khác vào sổ
  const { moTrinhDuyet, DIA } = await import('./trinhduyet.mjs'),
    br = await moTrinhDuyet(),
    c = await br.newContext({ viewport: { width: 390, height: 934 }, hasTouch: true }),
    g = await c.newPage(),
    loi = [];
  g.on('pageerror', (e) => loi.push(String(e).slice(0, 300)));
  g.setDefaultTimeout(20000);
  const vao = async () => {
    for (let n = 0; ; n++)
      try {
        const el = g.locator('iframe').first();
        await el.waitFor();
        const x = await (await el.elementHandle()).contentFrame();
        await x.waitForFunction(
          'window.trai?.viecT && document.querySelector("#boot").classList.contains("gone")',
          null,
          { timeout: 25000 },
        );
        return x;
      } catch (e) {
        if (n > 2) throw e;
      }
  };
  await g.goto(`${DIA.replace('index.html', 'thu/hpvn.html')}?mo=0&q=canh%3D0`);
  await g.waitForFunction('window.hpvn');
  await g.evaluate('hpvn.chep(hpvn.coLo()); void hpvn.mo()');
  let x = await vao();
  const S0 = () =>
      x.evaluate(() => {
        const s = trai.thamBan.g.S();
        return { cho: s.tham?.cho ?? [], vat: s.tham?.vat ?? [], xu: s.xu };
      }),
    may = () =>
      g.evaluate(() => {
        const o = hpvn.doc();
        return { ghe: o.ghe?.cho ?? [], vat: o.vat ?? [], op: hpvn.nhat.map((d) => d.op), kiem: o.kiem ?? [] };
      });
  await x.evaluate(() => {
    document.querySelector('#sheet').close();
    void trai.thamBan.mo('di');
  });
  await x.locator('#sheet [data-sang="0"]').tap();
  await x.waitForFunction(() => trai.khach && !document.querySelector('#tham').hidden && !trai.thamBan.ban);
  await x.waitForTimeout(900);
  const xu = (await S0()).xu;
  await g.evaluate(() => hpvn.ngat(true));
  await x.evaluate(() => trai.viecT.choAn('bo'));
  await x.waitForTimeout(600);
  ok(
    'mất mạng thì chưa tính là đã cho ăn',
    !(await S0()).cho.length && !(await may()).ghe.length,
    JSON.stringify(await S0()),
  );
  await g.evaluate(() => hpvn.ngat(false));
  await x.evaluate(() => trai.viecT.choAn('bo'));
  await x.waitForFunction(() => trai.thamBan.g.S().tham?.cho.some((q) => q.startsWith('anvat:')));
  ok(
    'cho ăn là một yêu cầu treat',
    (await may()).op.includes('treat') && (await may()).ghe.some((q) => q.startsWith('anvat:')),
  );
  await x.evaluate(() => trai.viecT.layVat());
  await x.waitForFunction(() => trai.thamBan.g.S().tham?.vat.length === 1);
  const m = await may();
  ok(
    'món tìm được đúng món máy chủ trao',
    m.vat.length === 1 && (await S0()).vat[0] === m.vat[0],
    JSON.stringify(m.vat),
  );
  await x.locator('#sheet .x').first().tap();
  await x.locator('[data-viec=dau]').tap();
  await x.locator('#sheet [data-d=cu]').tap();
  await x.waitForFunction(() => trai.thamBan.g.S().tham?.cho.some((q) => q.startsWith('dau:')));
  ok('đóng dấu là một yêu cầu stamp', (await may()).op.includes('stamp'));
  ok('không thêm Sickle nào', (await S0()).xu === xu);
  await x.evaluate(() => void trai.thamBan.ve());
  await x.waitForFunction(() => !trai.khach && !trai.thamBan.ban);
  await g.waitForFunction(() => JSON.parse(hpvn.doc().save).trai.tham?.vat.length === 1);
  ok(
    'bản lưu có phần đi thăm, máy chủ không báo nhầm',
    (await may()).kiem.every((k) => !k),
    JSON.stringify((await may()).kiem),
  );
  await g.evaluate(async () => {
    const V = await import('../src/thamviec.js');
    hpvn.dong();
    await new Promise((r) => setTimeout(r, 300));
    const o = hpvn.doc();
    for (const q of [
      V.thuGhe('thu-hannah', 'Hannah', 'Hufflepuff', 'dau', { dau: 'bi' }, Date.now()),
      V.thuGhe('thu-hannah', 'Hannah', 'Hufflepuff', 'anvat', { con: 'ga' }, Date.now()),
    ]) {
      o.seq = (o.seq ?? 0) + 1;
      (o.thu ??= []).push({ seq: o.seq, ...q });
    }
    hpvn.ghi(o);
    void hpvn.mo();
  });
  x = await vao();
  await x.waitForFunction(() => trai.S.tham?.dau?.length === 1 && trai.S.ban.so.some((q) => q.viec === 'anvat'));
  ok('thư ghé vào sổ khách', await x.evaluate(() => trai.S.tham.dau[0].ten === 'Hannah'));
  await g.waitForFunction(() => JSON.parse(hpvn.doc().save).trai.tham?.dau?.length === 1);
  ok(
    'nhận thư xong lưu lại, không bị báo nhầm',
    (await may()).kiem.every((k) => !k),
    JSON.stringify((await may()).kiem),
  );
  ok('không lỗi trang', !loi.length, loi.join(' | '));
  await br.close();
  console.log(sai ? `${sai} SAI` : 'đạt hết');
  process.exit(sai ? 1 : 0);
}
const { moTrinhDuyet, moGame, dungMay, RA } = await import('./trinhduyet.mjs'),
  [w, h] = { dt: [390, 844], ngang: [844, 390], hep: [320, 568], pc: [1280, 800] }[CHE],
  cam = CHE !== 'pc';
const nap = () => {
  const s = R.newGame(7);
  Object.assign(s, {
    gap: true,
    mo: true,
    story: R.STORY.length,
    stage: 5,
    mill: true,
    t: 0.3,
    weather: 'nang',
    day: 30,
    xu: 5000,
    capNhan: 1,
    order: { need: { lua: 4 }, xu: 0, say: '' },
  });
  for (const x in s.kim) s.kim[x] = 0;
  return s;
};
const br = await moTrinhDuyet(),
  { page: p, loi } = await moGame(br, {
    w,
    h,
    dpr: +(process.env.DPR ?? 1),
    cham: cam,
    q: '?canh=0',
    nap: JSON.stringify(nap()),
  }),
  chup = (t) => p.screenshot({ path: `${RA}thamviec-${CHE}-${t}.jpg`, type: 'jpeg', quality: 78 }),
  cho = (f, a) => p.waitForFunction(f, a, { timeout: 20000 }),
  bam = (q) => (cam ? p.locator(q).first().tap() : p.locator(q).first().click()),
  cham = ([x, y]) => (cam ? p.touchscreen.tap(x, y) : p.mouse.click(x, y)),
  loiNhac = () => p.evaluate(() => document.querySelector('#hint').textContent),
  boHint = () =>
    p.evaluate(() => {
      document.querySelector('#hint').textContent = '';
    });
await cho(() => trai.S.ban);
await p.evaluate(async () => {
  await trai.dayDu;
  await trai.chuan();
  await trai.taiViecT();
  window.VT = await import('./src/thamviec.js');
});
await cho(() => trai.viecT);
/** Các khung không được đè lên nhau, không tràn màn hình. */
const soat = (ten) =>
  p
    .evaluate(() => {
      const H = (q) =>
          [...document.querySelectorAll(q)].filter(
            (e) => e.offsetWidth && getComputedStyle(e).visibility !== 'hidden' && getComputedStyle(e).opacity > 0.05,
          ),
        L = [
          ...H('#tham header'),
          ...H('#tham > p'),
          ...H('.viecT button'),
          ...H('#tham nav button'),
          ...H('#hint.on'),
        ].map((e) => [e.id || e.dataset.viec || e.textContent.slice(0, 12), e.getBoundingClientRect()]),
        r = [];
      L.forEach(([a, x], i) => {
        if (x.left < -0.5 || x.right > innerWidth + 0.5 || x.bottom > innerHeight + 0.5 || x.top < -0.5)
          r.push(`${a} tràn`);
        for (const [b, y] of L.slice(i + 1))
          if (x.left < y.right - 1 && y.left < x.right - 1 && x.top < y.bottom - 1 && y.top < x.bottom - 1)
            r.push(`${a} đè ${b}`);
      });
      for (const e of H('.viecT button')) {
        const x = e.getBoundingClientRect();
        if (x.width < 44 || x.height < 44) r.push(`${e.dataset.viec} nhỏ`);
        if (e.querySelector('span').scrollWidth > e.clientWidth) r.push(`${e.dataset.viec} chữ tràn`);
      }
      return r;
    })
    .then((r) => ok(ten, !r.length, r.join('; ')));
const soatBang = (ten) =>
  p
    .evaluate(() => {
      const b = document.querySelector('#sheet'),
        r = [];
      if (b.scrollWidth > b.clientWidth + 1) r.push('bảng tràn ngang');
      for (const e of b.querySelectorAll('button')) {
        const x = e.getBoundingClientRect();
        if (x.width < 43.5 || x.height < 43.5)
          r.push(`${e.textContent.slice(0, 14)} ${Math.round(x.width)}×${Math.round(x.height)}`);
      }
      return r;
    })
    .then((r) => ok(ten, !r.length, r.join('; ')));
const mo = async (i) => {
  await p.evaluate(() => {
    void trai.thamBan.mo('di');
  });
  await cho(() => document.querySelectorAll('#sheet [data-sang]').length === 4);
  if (i === 0) {
    await soatBang('bảng lò sưởi gọn');
    await chup('lo');
  }
  await bam(`[data-sang="${i}"]`);
  await cho(() => trai.khach && !document.querySelector('#tham').hidden && !trai.thamBan.ban);
  await p.waitForTimeout(900);
};
const coHuy = await p.evaluate(() => trai.BB.BAN_THU.map((_, i) => window.VT.banCoDe(i, trai.K.tuanTrai(trai.S))));
ok('hai trong bốn bạn học có huy hiệu tuần này', coHuy.filter(Boolean).length === 2);
const dau = coHuy.indexOf(false),
  khac = coHuy.indexOf(true);
await mo(0);
await soat('hàng nút không đè gì');
await chup('1-sang');
const o = await p.evaluate(() => {
  const n = trai.toScreen(trai.cow.pos.x, 0.8, trai.cow.pos.z);
  return n;
});
await boHint();
await bam('[data-viec=anvat]');
await dungMay(p);
await soat('lời nhắc không đè nút');
const bo = await p.evaluate(() => trai.toScreen(trai.cow.pos.x, 0.8, trai.cow.pos.z));
await cham(bo);
await p.waitForTimeout(350);
await chup('2-anvat');
ok(
  'bò ăn vặt xong, có ghi',
  await p.evaluate(() => window.VT.daLam(trai.thamBan.g.S(), 'anvat', trai.khach.ban.uid) && trai.cow.joy > 0),
  await loiNhac(),
);
ok('không tính vào số lần giúp, không thêm hàng', await p.evaluate(() => trai.thamBan.g.S().ban.n === 0));
await boHint();
await bam('[data-viec=anvat]');
ok('chạm lần nữa thì nói là no rồi', /No thì/.test(await loiNhac()));
const coVat = await p.evaluate(() => !!trai.viecT.cho);
ok('trại bạn có món giấu', coVat);
await p.evaluate(() => {
  trai.view.zoom = 1;
  trai.view.pan.set(0, 0, 0);
});
await dungMay(p);
{
  const v = await p.evaluate(() => {
    const c = trai.viecT.cho,
      a = trai.toScreen(c.x, 0, c.z),
      b = trai.toScreen(c.x, trai.viecT.vat.scale.y, c.z);
    return { a, cao: a[1] - b[1] };
  });
  ok('món giấu đủ to để thấy', v.cao > 14, v.cao.toFixed(1));
}
await bam('[data-viec=tim]');
ok(
  'bật kính lúp',
  await p.evaluate(() => document.querySelector('[data-viec=tim]').getAttribute('aria-pressed') === 'true'),
);
{
  const q = await p.evaluate(() => {
    const c = trai.viecT.cho,
      L = [];
    for (let y = 200; y < innerHeight - 190; y += 30)
      for (let x = 30; x < innerWidth - 30; x += 30) {
        const [a, b] = trai.ground(x, y);
        L.push([Math.hypot(a - c.x, b - c.z), x, y]);
      }
    L.sort((a, b) => b[0] - a[0]);
    const gan = L.filter((l) => l[0] > 1.1 && l[0] < 1.8).find((l) => {
      const [u, v] = trai.toScreen(c.x, 0.28, c.z);
      return Math.hypot(u - l[1], v - l[2]) > 34;
    });
    return { xa: L[0], gan };
  });
  await boHint();
  if (q.xa) {
    await cham(q.xa.slice(1));
    ok('chạm xa thì lạnh', /lạnh|Ấm/i.test(await loiNhac()), await loiNhac());
  }
  if (q.gan) {
    await boHint();
    await cham(q.gan.slice(1));
    ok('chạm gần thì nóng', /Nóng/.test(await loiNhac()), await loiNhac());
  }
  await p.waitForTimeout(250);
  await soat('đang tìm đồ, không đè gì');
  await chup('3-tim');
}
await p.evaluate(() => {
  const c = trai.viecT.cho;
  trai.thamBan.g.hint('', 0.01);
  trai.viecT.g.nhin(c.x, c.z);
});
await dungMay(p);
await chup('4-thay');
await cham(
  await p.evaluate(() => {
    const c = trai.viecT.cho;
    return trai.toScreen(c.x, 0.28, c.z);
  }),
);
await cho(() => document.querySelector('#sheet[open] .vatMoi'));
await p.waitForTimeout(500);
await soatBang('bảng món giấu gọn');
await chup('5-vat');
ok('món vào sổ', await p.evaluate(() => window.VT.soVat(trai.thamBan.g.S()) === 1 && !trai.viecT.cho));
await bam('#sheet [data-dong]');
await cho(() => !document.querySelector('#sheet').open);
await bam('[data-viec=dau]');
await cho(() => document.querySelectorAll('#sheet [data-d]').length === 8);
await p.waitForTimeout(400);
await soatBang('bảng con dấu gọn');
await chup('6-dau');
await bam('#sheet [data-d=phuong]');
await cho(() => window.VT.daLam(trai.thamBan.g.S(), 'dau', trai.khach.ban.uid));
ok('đóng dấu xong', /Cộp/.test(await loiNhac()), await loiNhac());
await p.waitForTimeout(300);
await soat('xong ba việc, nút có dấu xong');
await chup('7-xong');
if (khac !== 0) {
  await p.evaluate(() => void trai.thamBan.ve());
  await cho(() => !trai.khach && !trai.thamBan.ban);
  await p.waitForTimeout(300);
  ok(
    'về nhà thì hàng nút biến mất',
    await p.evaluate(() => !document.body.classList.contains('coViec') && !trai.viecT.vat.visible),
  );
  await mo(khac);
}
ok(
  'trại có huy hiệu thì khen được',
  await p.evaluate(
    () =>
      !document.querySelector('[data-viec=khen]').hidden &&
      !!document.querySelector('.huyT') &&
      trai.viecT.huyM.visible,
  ),
);
await soat('bốn nút không đè gì');
await p.evaluate(() => trai.viecT.g.nhinNha());
await p.waitForTimeout(1700);
await chup('8-huyhieu');
await bam('[data-viec=khen]');
await cho(() => window.VT.conKhen(trai.thamBan.g.S()) === 2);
await p.waitForTimeout(300);
await chup('9-khen');
await p.evaluate(() => void trai.thamBan.ve());
await cho(() => !trai.khach && !trai.thamBan.ban);
await p.waitForTimeout(500);
await p.evaluate(() => ((trai.soTrai.moNgan = { tuan: true, duong: true }), trai.soTrai.mo('nay')));
await cho(() => document.querySelector('#sheet [data-di="debay:"]'));
await p.locator('#sheet [data-di="debay:"]').scrollIntoViewIfNeeded();
await p.waitForTimeout(300);
await chup('a-homnay');
await bam('#sheet [data-di="debay:"]');
await cho(() => document.querySelector('#sheet [data-xay]'));
await p.waitForTimeout(400);
await soatBang('bảng đề tuần gọn');
await chup('b-de');
await bam('#sheet [data-xay]');
await cho(() => document.body.classList.contains('xay'));
await p.waitForTimeout(400);
await chup('c-xay');
ok('mở khay Xây thì cầm sẵn món còn thiếu', await p.evaluate(() => !!trai.xay.cam));
await p.evaluate(() => {
  trai.xay.huy();
  trai.xay.close();
});
await p.waitForTimeout(400);
ok(
  'bày đủ góc',
  await p.evaluate(() => {
    const r = window.VT.bayDe(trai.S, window.VT.deTuan(trai.K.tuanTrai(trai.S)));
    trai.bay();
    return r;
  }),
);
const xu = await p.evaluate(() => trai.S.xu);
await p.evaluate(() => trai.viecT.bangDe());
await cho(() => document.querySelector('#sheet [data-treo]'));
await p.waitForTimeout(400);
await chup('d-du');
await bam('#sheet [data-treo]');
await cho(() => window.VT.huyHieu(trai.S));
await p.waitForTimeout(1900);
ok(
  'huy hiệu hiện trên biển trại mình, không thêm Sickle',
  await p.evaluate((x) => trai.viecT.huyM.visible && trai.S.xu === x, xu),
  await loiNhac(),
);
await chup('e-treo');
await p.evaluate(() => {
  const S = trai.S,
    L = trai.BB.BAN_THU.map((b, i) =>
      window.VT.thuGhe(
        b.uid,
        b.ten,
        b.nha,
        i < 3 ? 'dau' : 'anvat',
        { dau: window.VT.DAU[i * 2], con: 'bo' },
        Date.now() - i * 4e6,
      ),
    );
  window.VT.nhanGhe(S, L, Date.now());
  trai.bayDau();
  trai.thaMay();
  void trai.thamBan.mo('khach');
});
await cho(() => document.querySelector('#sheet [data-vt=so]'));
await p.waitForTimeout(400);
await soatBang('thẻ khách gọn');
await chup('f-khach');
await bam('#sheet [data-vt=so]');
await cho(() => document.querySelector('#sheet .soT'));
await p.waitForTimeout(400);
await chup('g-so');
await p.keyboard.press('Escape');
await cho(() => !document.querySelector('#sheet').open);
ok('Esc đóng sổ', true);
await p.evaluate(() => {
  const o = trai.dauKhach.o.find((x) => x.d.viec === 'anvat');
  trai.viecT.g.nhin(o.x, o.z);
});
await dungMay(p);
await chup('h-gio');
{
  const q = await p.evaluate(() => {
    const o = trai.dauKhach.o.find((x) => x.d.viec === 'anvat'),
      [x0, y0] = trai.toScreen(o.x + 0.08, o.y + 0.25, o.z),
      P = [...document.querySelectorAll('.pin,#pins>*,#demGio>*')]
        .map((n) => n.getBoundingClientRect())
        .filter((r) => r.width),
      /* máy nhỏ: có bong bóng vừa hiện sát giỏ thì chạm lệch sang chỗ trống, như người chơi sẽ làm */
      [x, y] = [
        [0, 0],
        [-16, 0],
        [0, 16],
        [-20, 14],
        [16, 0],
        [0, -16],
      ]
        .map(([a, b]) => [x0 + a, y0 + b])
        .find(([a, b]) => !P.some((r) => a > r.left - 9 && a < r.right + 9 && b > r.top - 9 && b < r.bottom + 9)) ?? [
        x0,
        y0,
      ],
      e = document.elementFromPoint(x, y);
    return [x, y, e?.tagName + '#' + e?.id + '.' + e?.className];
  });
  console.log('      giỏ ở', JSON.stringify(q));
  await cham(q);
}
await cho(() => !trai.dauKhach.o.some((x) => x.d.viec === 'anvat'));
ok('chạm giỏ là cảm ơn', true);
ok('không lỗi trang', !loi.length, loi.join(' | '));
await br.close();
console.log(sai ? `${sai} SAI` : 'đạt hết');
process.exit(sai ? 1 : 0);
