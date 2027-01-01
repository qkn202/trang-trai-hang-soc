// Lời nhắc khi có việc, câu yên tâm, tên thẻ trình duyệt và bảng đo máy. node thu/nhacviec.mjs luat | dt | do
import * as R from '../src/rules.js';
import { HAN_NHAC, LOI_NHAC, GuiNhac, locMoc, mocKe, soXong, xepXong } from '../src/nhacviec.js';
const CHE = process.argv[2] ?? 'luat',
  PH = 60_000,
  H = 60 * PH,
  D = 24 * H;
let sai = 0;
const ok = (t, dk, them = '') => {
  if (!dk) sai++;
  console.log(dk ? 'được ' : 'SAI  ', t, them);
};
/** 9 giờ sáng giờ Việt Nam. */
const T0 = Date.UTC(2026, 11, 25, 2),
  gioVn = (ms) => new Date(ms + 7 * H).getUTCHours();
const trai = (tu = T0) => {
  const s = R.newGame(7);
  s.mo = s.gap = true;
  s.phep.hoc = true;
  while (s.story < R.CHUONG1) {
    const o = s.order;
    for (const [k, n] of Object.entries(o.need ?? {})) s.bag[k] = (s.bag[k] ?? 0) + n;
    if (o.viec) s.viec = o.viec[1];
    R.deliver(s);
  }
  R.vaoNhipThat(s, tu);
  return s;
};
if (CHE === 'luat') {
  {
    const now = T0,
      L = locMoc(
        [
          { luc: now + 5 * PH, ma: 'cay' },
          { luc: now + 30 * PH, ma: 'cay' },
          { luc: now + 36 * PH, ma: 'sua' },
          { luc: now + 90 * PH, ma: 'trung' },
          { luc: now + 99 * PH, ma: 'trung' },
          { luc: now + 5 * H, ma: 'lo' },
          { luc: now + 8 * H, ma: 'tho' },
        ],
        now,
      );
    ok(
      'mốc dưới hai mươi phút thì bỏ',
      L.every((m) => m.luc >= now + 20 * PH),
    );
    ok(
      'hai mốc cách nhau dưới mười phút thì gộp',
      L[0].ma === 'nhieu' && L[0].luc === now + 36 * PH && L[1].ma === 'trung',
      JSON.stringify(L),
    );
    ok('mỗi ngày nhiều nhất ba lời', L.length === 3);
  }
  {
    const now = T0,
      ds = Array.from({ length: 300 }, (_, i) => ({
        luc: now + 21 * PH + i * 9.7 * PH,
        ma: Object.keys(LOI_NHAC)[i % 8],
      })),
      L = locMoc(ds, now),
      dem = {};
    for (const m of L) {
      const k = Math.floor((m.luc + 7 * H) / D);
      dem[k] = (dem[k] ?? 0) + 1;
    }
    ok(
      'không lời nào rơi vào 22 giờ tới 7 giờ',
      L.every((m) => gioVn(m.luc) >= 7 && gioVn(m.luc) < 22),
      L.map((m) => gioVn(m.luc)).join(),
    );
    ok('đông mốc tới đâu cũng chỉ ba lời một ngày', Math.max(...Object.values(dem)) <= 3, JSON.stringify(dem));
  }
  {
    const khuya = Date.UTC(2026, 11, 25, 14, 30),
      L = locMoc(
        [
          { luc: khuya + 2 * H, ma: 'sua' },
          { luc: khuya + 5 * H, ma: 'cay' },
          { luc: khuya + 9 * H + 36 * PH, ma: 'lo' },
        ],
        khuya,
      );
    ok(
      'việc nửa đêm dồn về bảy giờ sáng, thành một lời',
      L.length === 1 && gioVn(L[0].luc) === 7 && L[0].ma === 'nhieu',
      JSON.stringify(L),
    );
  }
  {
    const s = trai();
    R.denGio(s, T0 + PH);
    s.plots.forEach((p) => Object.assign(p, { crop: 'bi', g: 0.05, wet: 0.9, hurt: false }));
    const L = mocKe(s, T0 + PH);
    ok(
      'ruộng đang lớn thì có mốc cây chín',
      L.some((m) => m.ma === 'cay' || m.ma === 'nhieu'),
      JSON.stringify(L),
    );
    ok(
      'mốc nào cũng có lời viết sẵn',
      L.every((m) => LOI_NHAC[m.ma]),
    );
    s.that = undefined;
    ok('nhịp nhanh của bản thử thì không có mốc', mocKe(s, T0).length === 0);
  }
  {
    const s = trai();
    s.plots.forEach((p) => Object.assign(p, { crop: null, g: 0 }));
    const L = mocKe(s, T0 + PH);
    ok(
      'trại nằm không, thú đói thì nhắc một câu nhẹ',
      L.length <= 1 && L.every((m) => m.ma === 'doi'),
      JSON.stringify(L),
    );
  }
  ok(
    'lời nhắc ngắn, không dọa, không gạch dài',
    Object.values(LOI_NHAC).every((t) => t.length <= 84 && !/—|–|sắp mất|nhanh lên|héo|hết hạn/.test(t)),
    Math.max(...Object.values(LOI_NHAC).map((t) => t.length)),
  );
  for (const x of [
    null,
    5,
    'a',
    {},
    [null],
    [{ ma: 'cay' }],
    [{ luc: Infinity, ma: 'cay' }],
    [{ luc: T0 + H, ma: 'toString' }],
  ])
    if (locMoc(x, T0).length) ok('danh sách hỏng phải ra rỗng', false, JSON.stringify(x));
  {
    const s = trai();
    R.denGio(s, T0 + PH);
    s.plots.forEach((p) => Object.assign(p, { crop: 'bi', g: 0.3, wet: 1, hurt: false }));
    ok('còn việc làm được thì không nói câu yên tâm', xepXong(s, T0 + PH) === null);
    s.cow = { ...s.cow, food: 1, milk: 0 };
    for (const k of ['oven', 'vac']) if (s[k]) Object.assign(s[k], { kind: 'banh', t: 60, ready: null });
    const c = xepXong(s, T0 + PH);
    ok(
      'mọi thứ đang chạy thì nói một câu',
      c === null || /^Trại xếp đâu vào đấy rồi\. .+ nữa .+\.$/.test(c),
      c ?? '(vẫn còn chỗ trống, xem bài trang)',
    );
    ok(
      'đếm việc đã xong sau một lúc',
      soXong(s, T0 + PH, 1e6) >= 1 && soXong(s, T0 + PH, 0) <= soXong(s, T0 + PH, 1e6),
    );
  }
  {
    const gui = [];
    let bat = true,
      t = T0 + PH;
    const s = trai();
    s.plots.forEach((p) => Object.assign(p, { crop: 'bi', g: 0.05, wet: 0.9 }));
    const G = new GuiNhac({
      S: () => s,
      gio: () => t,
      bat: () => bat,
      gui: async (L) => {
        gui.push(L);
      },
    });
    G.gui();
    G.gui();
    G.gui(true);
    ok('danh sách không đổi thì không gửi lại', gui.length === 1 && gui[0].length > 0);
    bat = false;
    G.doi();
    ok('tắt đi thì gửi danh sách rỗng', gui.length === 2 && gui[1].length === 0);
    G.gui(true);
    ok('đang tắt thì không gửi gì nữa', gui.length === 2);
    let hong = 0;
    const X = new GuiNhac({
      S: () => s,
      gio: () => t,
      bat: () => true,
      gui: async () => {
        hong++;
        throw new Error('mất mạng');
      },
    });
    X.gui();
    await new Promise((r) => setTimeout(r, 5));
    t += 2 * PH;
    X.gui();
    ok('gửi hỏng thì lần sau gửi lại', hong === 2);
  }
  console.log(sai ? `${sai} SAI` : 'đạt hết');
  process.exit(sai ? 1 : 0);
}
const { moTrinhDuyet, moGame, DIA, RA } = await import('./trinhduyet.mjs'),
  br = await moTrinhDuyet(),
  chup = (p, t) => p.screenshot({ path: `${RA}nhacviec-${t}.jpg`, type: 'jpeg', quality: 80 });
if (CHE === 'do') {
  for (const [k, w, h] of [
    ['dt', 390, 844],
    ['ngang', 844, 390],
    ['hep', 320, 568],
  ]) {
    const { page: p, loi, dong } = await moGame(br, { w, h, cham: true, q: '?canh=0&do=1&giay=6' });
    await p.waitForFunction(() => document.querySelector('#doMay [data-do]'), null, { timeout: 20000 });
    if (k !== 'dt') {
      await chup(p, `do-${k}`);
      ok(
        `${k}: bảng đo nằm gọn`,
        await p.evaluate(() => {
          const r = document.querySelector('#doMay').getBoundingClientRect();
          return r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight && r.top >= 0;
        }),
      );
      await dong();
      continue;
    }
    const gui = [];
    p.on('request', (r) => {
      if (r.method() !== 'GET') gui.push(r.url());
    });
    await chup(p, 'do-1');
    await p.tap('#doMay [data-do]');
    await p.waitForTimeout(3000);
    await chup(p, 'do-2');
    ok(
      'đang đi quanh trại thì có nút dừng và đếm giây',
      await p.evaluate(
        () =>
          !!document.querySelector('#doMay [data-dung]') &&
          /còn \d+ giây/.test(document.querySelector('#doMay p').textContent),
      ),
    );
    await p.waitForFunction(() => document.querySelector('#doMay [data-chep]'), null, { timeout: 20000 });
    await p.context().grantPermissions(['clipboard-read', 'clipboard-write']);
    await p.tap('#doMay [data-chep]');
    await p.waitForTimeout(300);
    const c = await p.evaluate(() => navigator.clipboard.readText());
    await chup(p, 'do-3');
    ok(
      'chép được kết quả',
      /Máy: .+\n/.test(c) &&
        /Khung hình: \d+ mỗi giây/.test(c) &&
        /Vào được trại: [\d,]+ giây/.test(c) &&
        /Bộ nhớ: /.test(c),
      `\n${c}`,
    );
    ok('không gửi gì đi đâu', !gui.length, gui.join());
    await p.waitForTimeout(1500);
    ok('đo xong thì máy quay trả lại tay người chơi', await p.evaluate(() => !trai.view.film));
    await p.tap('#doMay [data-dong]');
    ok('đóng được', await p.evaluate(() => !document.querySelector('#doMay')));
    ok('không lỗi trang', !loi.length, loi.join(' | '));
    await dong();
  }
} else {
  {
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
      order: { need: { lua: 99 }, xu: 0, say: '' },
    });
    for (const x in s.kim) s.kim[x] = 0;
    const { page: p, loi, dong } = await moGame(br, { q: '?canh=0', nap: JSON.stringify(s) });
    await p.waitForFunction(() => trai.nhacV, null, { timeout: 20000 });
    await p.evaluate(() => trai.caiDat());
    ok(
      'bản thử không có máy chủ thì không hiện nút nhắc',
      await p.evaluate(() => !document.querySelector('[data-bat=nhac]') && !!document.querySelector('[data-bat=rung]')),
    );
    await p.evaluate(() => document.querySelector('#sheet').close());
    await p.evaluate(() => {
      const S = trai.S;
      S.plots.slice(0, 2).forEach((q) => Object.assign(q, { crop: 'lua', g: 1 }));
      S.cow.milk = 1;
      const d = Object.getOwnPropertyDescriptor(Document.prototype, 'hidden');
      window.an = true;
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => window.an });
      window.tra = () => Object.defineProperty(document, 'hidden', d);
      document.dispatchEvent(new Event('visibilitychange'));
    });
    const t = await p.title();
    ok('thẻ đang ẩn thì tên thẻ đếm việc đã xong', /^\(\d+\) Hang Sóc$/.test(t), t);
    await p.evaluate(() => {
      window.an = false;
      document.dispatchEvent(new Event('visibilitychange'));
      window.tra();
    });
    ok('nhìn lại thì tên cũ về', (await p.title()) === 'Trang Trại Hang Sóc', await p.title());
    /* mọi chỗ đang chạy: sau 24 giây không đụng tới thì có một câu yên tâm, nhiều nhất hai lần một phiên */
    const cau = await p.evaluate(async () => {
      const S = trai.S,
        m = await import('./src/nhacviec.js'),
        d = await import('./src/demgio.js'),
        R = trai.R;
      S.plots.forEach((q) => Object.assign(q, { crop: 'bi', g: 0.3, wet: 1, hurt: false }));
      S.cow.milk = 0;
      S.cow.food = 1;
      S.ga.trung = 0;
      S.ga.an = 1;
      if (S.cuu) {
        S.cuu.len = 0;
        S.cuu.an = 1;
      }
      S.cho = [];
      S.bag.lua = 0;
      for (const [k, mon] of [
        ['oven', 'banh'],
        ['vac', 'keo'],
      ])
        Object.assign(S[k], { kind: mon, ready: null, t: 0, left: 500 });
      const g = trai.nhacV,
        h = document.querySelector('#hint'),
        hien = [];
      for (let i = 0; i < 2; i++) {
        h.textContent = '';
        g.yen();
        hien.push(h.textContent);
      }
      g.yen();
      return {
        ranh: d.dangRanh(S),
        xong: d.xongRoi(S).map((v) => v.k),
        giao: R.ready(S),
        cau: m.xepXong(S, Date.now()),
        hien,
      };
    });
    ok(
      'mọi chỗ đang chạy thì nói một câu yên tâm',
      /^Trại xếp đâu vào đấy rồi/.test(cau.cau ?? '') && /đâu vào đấy/.test(cau.hien[0]) && !cau.hien[1],
      JSON.stringify(cau),
    );
    await p.waitForTimeout(300);
    await chup(p, 'yen');
    ok('không lỗi trang', !loi.length, loi.join(' | '));
    await dong();
  }
  /* nối HPVN giả: nút nhắc hiện ra, bật thì gửi mốc, tắt thì gửi danh sách rỗng; máy chủ không khai báo thì không có
     nút */
  for (const co of [true, false]) {
    const c = await br.newContext({ viewport: { width: 390, height: 934 }, hasTouch: true }),
      g = await c.newPage(),
      loi = [];
    g.on('pageerror', (e) => loi.push(String(e).slice(0, 300)));
    await g.goto(`${DIA.replace('index.html', 'thu/hpvn.html')}?mo=0${co ? '' : '&nhac=0&ban2=0'}`);
    await g.waitForFunction('window.hpvn');
    await g.evaluate('hpvn.chep(hpvn.sauChuong()); void hpvn.mo()');
    const el = g.locator('iframe').first();
    await el.waitFor();
    const x = await (await el.elementHandle()).contentFrame();
    await x.waitForFunction('window.trai?.nhacV && document.querySelector("#boot").classList.contains("gone")', null, {
      timeout: 60000,
    });
    const ten = co ? 'máy chủ có khai báo' : 'máy chủ cũ';
    ok(
      `${ten}: đúng phần được dùng`,
      (await x.evaluate(() => !!trai.mang.nhac)) === co && (await x.evaluate(() => !!trai.mang.ban?.viec)) === co,
    );
    await x.evaluate(async () => {
      await trai.dayDu;
      trai.S.plots.forEach((q) => Object.assign(q, { crop: 'bi', g: 0.05, wet: 1, hurt: false }));
      trai.caiDat();
    });
    await x.waitForTimeout(400);
    ok(
      `${ten}: nút nhắc ${co ? 'hiện' : 'ẩn'}`,
      (await x.evaluate(() => !!document.querySelector('[data-bat=nhac]'))) === co,
    );
    if (co) {
      const nut = x.locator('label:has([data-bat=nhac])');
      ok(
        'mặc định tắt, chưa gửi gì',
        !(await x.evaluate(() => trai.CD.nhac)) && !(await g.evaluate(() => hpvn.nhat.some((d) => d.op === 'remind'))),
      );
      await nut.scrollIntoViewIfNeeded();
      await g.screenshot({ path: `${RA}nhacviec-caidat.jpg`, type: 'jpeg', quality: 80 });
      await nut.tap();
      await g.waitForFunction(() => hpvn.doc().nhac?.length, null, { timeout: 10000 });
      const m = await g.evaluate(() => hpvn.doc().nhac);
      ok(
        'bật thì máy chủ cất mốc, chỉ có giờ và mã',
        m.every((o) => Object.keys(o).sort().join() === 'luc,ma'),
        JSON.stringify(m),
      );
      await nut.tap();
      await g.waitForFunction(() => hpvn.nhat.some((d) => d.op === 'remind') && !hpvn.doc().nhac, null, {
        timeout: 10000,
      });
      ok('tắt thì máy chủ xoá mốc', true);
    } else {
      await x.evaluate(() => document.querySelector('#sheet').close());
      ok(
        'máy chủ cũ: không tải việc đi thăm, phần thăm trại cũ vẫn có',
        await x.evaluate(() => !trai.viecT && !!trai.mang.ban),
      );
    }
    ok(`${ten}: không lỗi trang`, !loi.length, loi.join(' | '));
    await c.close();
  }
}
await br.close();
console.log(sai ? `${sai} SAI` : 'đạt hết');
process.exit(sai ? 1 : 0);
