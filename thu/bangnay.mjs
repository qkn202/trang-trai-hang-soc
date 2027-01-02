// node bangnay.mjs luat | dt | ngang | nho | pc | moi | xemlai : bảng Hôm nay ba ngăn, ghim mục tiêu, mỗi lần về trại
// chỉ một bảng tự mở, diễn lại chuyện đã qua.
import * as R from '../src/rules.js';
import * as G from '../src/ghim.js';
import { GIU_LAI, HangDoi, UU_TIEN, khuonBangCho } from '../src/hangdoi.js';
import { moDat } from '../src/cap.js';
import { NGAN, hangCua, themHang } from '../src/ngan.js';
const che = process.argv[2] ?? 'luat';
let hong = 0;
const la = (ten, ok, them = '') => {
  if (!ok) hong++;
  console.log(
    `${ok ? 'được' : 'HỎNG'}  ${che}: ${ten}${ok && !process.env.DAI ? '' : ` ${typeof them === 'string' ? them : JSON.stringify(them)}`}`,
  );
};
const het = () => {
  console.log(hong ? `${hong} chỗ sai` : 'đạt cả');
  process.exit(hong ? 1 : 0);
};
const trai = (story = R.STORY.length) => {
  const s = R.newGame(7);
  s.gap = true;
  while (s.story < story) {
    const o = s.order;
    for (const [k, n] of Object.entries(o.need ?? {})) s.bag[k] = Math.max(s.bag[k] ?? 0, n);
    if (o.viec) s.viec = o.viec[1];
    R.deliver(s);
  }
  return s;
};

if (che === 'luat') {
  const g = { gio: 0 },
    { soiTrai, dungKhuon } = await import('../src/kiem.js').then((m) => ({ soiTrai: m.soi, dungKhuon: m.dungKhuon }));
  /* ghim */
  const som = trai(3);
  la(
    'chương một chưa ghim được gì',
    !['lon:guong', 'dat:ao', 'cap:9', 'mon:choitra'].some((k) => G.ghimDuoc(som, k, g)) &&
      !G.ghim(som, 'lon:guong', g) &&
      som.ghim === undefined,
  );
  const s = trai();
  la('chưa ghim thì không có gì để vẽ', G.mucGhim(s, g) === null && !G.khuonGhim(s).length);
  la(
    'ghim món lớn',
    G.ghim(s, 'lon:guong', g) && G.mucGhim(s, g).ten === 'Guồng nước' && G.dangGhim(s, 'lon:guong'),
    s.ghim,
  );
  la(
    'ghim mục khác thì thay mục cũ',
    G.ghim(s, 'dat:ao', g) && !G.dangGhim(s, 'lon:guong') && G.mucGhim(s, g).loai === 'dat',
  );
  la('gỡ ghim', G.boGhim(s) === 'dat:ao' && s.ghim === null && G.mucGhim(s, g) === null && !G.khuonGhim(s).length);
  la(
    'mục lạ hay món rẻ thì không ghim',
    ['lon:khongco', 'mon:ghe', 'mon:__proto__', 'constructor:', 'dat:', 'cap:1', 'hog:', 'lang:', 'cuoi:'].every(
      (k) => !G.ghim(s, k, g),
    ),
  );
  {
    const q = trai();
    G.ghim(q, 'mon:tiemweasley', g);
    const a = G.mucGhim(q, g);
    G.ghim(q, 'mon:choitra', g);
    q.xu = 0;
    const b = G.mucGhim(q, g);
    q.xu = 1e6;
    const c = G.mucGhim(q, g);
    q.co.choitra = 1;
    const d = G.mucGhim(q, g);
    la(
      'món đắt tiền: chờ cấp, thiếu tiền, mua được, rồi xong',
      /cấp/.test(a.chu ?? '') &&
        b.xu === R.priceOf(q, 'choitra') &&
        c.du &&
        d.xong &&
        G.tenGhim(q, g) === R.ITEMS.choitra.vi,
      [a, b, c, d],
    );
  }
  {
    const q = trai();
    q.cu = { cap: 30 };
    G.ghim(q, 'dat:ao', g);
    la(
      'khu đất: mở rồi thì xong',
      !G.mucGhim(q, g).xong && ((q.xu = 1e6), moDat(q, 'ao')) && G.mucGhim(q, g).xong,
      q.ghim,
    );
  }
  {
    const q = trai(),
      h = R.hoiNay(q);
    la(
      'hội mùa: ghim được, sang mùa sau thì qua hẹn',
      h && G.ghim(q, 'hoi:', g) && !!G.mucGhim(q, g).ten && ((q.ghim.n -= 1), G.mucGhim(q, g).qua),
      q.hoi,
    );
  }
  themHang({
    ma: 'thu-mot',
    ngan: 'tuan',
    thu: 5,
    ve: (q) => (q.an ? null : { hinh: 'cu', ten: 'Hàng thử', nho: 'Một hai ba' }),
    du: (q) => !!q.nhan,
    mo() {},
  });
  themHang({
    ma: 'thu-hai',
    ngan: 'duong',
    thu: 6,
    ve: () => ({ hinh: 'cu', ten: 'Hàng chỉ xem', nho: 'Không nhận gì' }),
    mo() {},
  });
  {
    const q = trai();
    la(
      'hàng của phần khác: có thứ nhận được thì ghim được, chỉ để xem thì không',
      G.ghimDuoc(q, 'hang:thu-mot', g) && !G.ghimDuoc(q, 'hang:thu-hai', g) && hangCua('thu-mot').ngan in NGAN,
    );
    G.ghim(q, 'hang:thu-mot', g);
    const a = G.mucGhim(q, g);
    q.nhan = true;
    const b = G.mucGhim(q, g);
    q.nhan = false;
    const c = G.mucGhim(q, g);
    la('hàng đó nhận xong thì tính là tới nơi', !a.du && b.du && c.xong, [a, b, c]);
    delete q.nhan;
    q.ghim = { k: 'hang:thu-mot', n: 0 };
    q.an = true;
    la('hàng biến mất thì thẻ tự gỡ', G.mucGhim(q, g).qua);
  }
  la(
    'khuôn của s.ghim',
    [{ k: 'lon:guong', n: 0 }, null, undefined, { k: 'hoi:', n: 3, d: 1 }].every(
      (v) => !G.khuonGhim({ ghim: v }).length,
    ) &&
      [
        1,
        'a',
        [],
        { k: 'lon:guong' },
        { k: 'lon:xyz', n: 0 },
        { k: 'toString:', n: 0 },
        { k: 'lon:guong', n: 0, xu: 5 },
        { k: `hang:${'a'.repeat(60)}`, n: 0 },
        { k: 'hang:<b>', n: 0 },
      ].every((v) => G.khuonGhim({ ghim: v }).length),
  );
  /* hàng đợi bảng tự mở */
  const mo = [];
  let ranh = true;
  const q = trai(),
    H = () =>
      new HangDoi({
        S: q,
        ranh: () => ranh,
        mo: (k) => {
          mo.push(k);
          return k !== 'can';
        },
        luu() {},
      }),
    h = H();
  for (const k of ['floo', 'so', 'luong']) h.them(k);
  h.them('vang', () => {
    mo.push('vang');
  });
  h.them('so');
  la('chờ theo mức cần, không trùng', h.cho().join() === 'luong,vang,so,floo' && q.bangCho.length === 3, h.cho());
  la('mỗi lượt một bảng', h.nhip() && !h.nhip() && !h.nhip() && mo.join() === 'luong', mo);
  ranh = false;
  h.ve();
  la('đang bận thì đợi', !h.nhip());
  ranh = true;
  la('rảnh thì mở bảng kế', h.nhip() && mo.at(-1) === 'vang' && !h.nhip());
  h.ve();
  h.ve();
  la('về hai lần không được cộng lượt', h.nhip() && !h.nhip() && mo.at(-1) === 'so');
  {
    const k = H();
    la('tải lại trang: bảng chưa mở vẫn còn', k.cho().join() === 'floo');
    k.them('can');
    k.ve();
    la(
      'bảng hết chuyện để nói thì không tính lượt',
      k.nhip() && mo.slice(-2).join() === 'can,floo' && !k.cho().length && !('bangCho' in q),
      mo,
    );
    k.them('hoi');
    la('tự xem rồi thì thôi', k.bo('hoi') && !k.cho().length);
    k.ve();
    k.dung();
    k.them('hoi');
    la('vừa có bảng theo việc đang làm thì nhường lượt', !k.nhip() && k.cho().join() === 'hoi');
  }
  la(
    'khuôn của s.bangCho',
    [undefined, [], ['so'], [...GIU_LAI]].every((v) => !khuonBangCho({ bangCho: v }).length) &&
      [1, {}, ['la'], ['so', 'so'], ['vang']].every((v) => khuonBangCho({ bangCho: v }).length) &&
      GIU_LAI.every((k) => UU_TIEN.includes(k)),
  );
  la(
    'máy chủ soi cả hai trường',
    dungKhuon({ ...trai(), ghim: { k: 'x', n: 0 } }).includes('ghim') &&
      dungKhuon({ ...trai(), bangCho: ['la'] }).includes('bang-cho') &&
      !dungKhuon({ ...trai(), ghim: { k: 'lon:guong', n: 0 }, bangCho: ['so'] }).length,
    dungKhuon({ ...trai(), ghim: { k: 'lon:guong', n: 0 }, bangCho: ['so'] }),
  );
  /* sổ chuyện đã qua */
  const { TEN_CANH, sachTruyen } = await import('../src/xemlai.js'),
    moi = R.newGame(3);
  la('trại mới tinh: sổ trống', !(await sachTruyen(moi)).length);
  const nua = trai(8),
    B = await sachTruyen(nua),
    chu = JSON.stringify(B.map((b) => [b.ten, b.L.map((c) => c.ten)]));
  la(
    'mới xem tới đâu có tới đó, cảnh chưa tới không lộ tên',
    B.length === 2 && B[1].L.length === 2 && B[1].con && !chu.includes(TEN_CANH.percy[0]) && !chu.includes('Chương ba'),
    chu,
  );
  const du = trai();
  Object.assign(du, {
    giua: 3,
    cuoi: { b: 10, gop: {} },
    hog: { b: 42, gop: {} },
    lang: { n: 99 },
    noi: { n: 26 },
    tet: { b: 14 },
    vat: { nghe: ['vit1', 'gat'] },
  });
  const D = await sachTruyen(du),
    L = D.flatMap((b) => b.L);
  la(
    'đủ chương, không cảnh nào thiếu tên hay trùng mã',
    D.length >= 14 &&
      L.every((c) => c.ten && c.ai.length && c.canh && !/undefined/.test(c.ten)) &&
      new Set(L.map((c) => c.ma)).size === L.length &&
      new Set(L.map((c) => c.ten)).size > L.length - 3,
    [D.length, L.length],
  );
  const goc = JSON.stringify(du);
  for (const c of L) c.trai(structuredClone(du));
  la('dựng bản sao không đụng trại thật', JSON.stringify(du) === goc);
  {
    const c = L.find((x) => x.ma === 'tr:ron'),
      v = c.trai(structuredClone(du));
    la(
      'bản sao lùi đúng lúc',
      v.story === 5 &&
        v.stage === 3 &&
        v.kim.ron === R.O_NHA &&
        v.kim.percy !== R.O_NHA &&
        !v.cuoi &&
        v.order.id === 'tiec',
      [v.story, v.stage, v.order.id],
    );
  }
  het();
}

const { RA, boQua, moGame, moTrinhDuyet } = await import('./trinhduyet.mjs'),
  b = await moTrinhDuyet(),
  CO = { dt: [390, 844], ngang: [844, 390], nho: [320, 568], pc: [1280, 800] },
  doi = (ms) => new Promise((ok) => setTimeout(ok, ms));
const LON = async (q = {}) => {
  const { trai: T } = window,
    S = T.S;
  S.gap = true;
  S.stage = 5;
  S.story = T.R.STORY.length;
  S.cu = { cap: 30 };
  S.mo = true;
  S.mill = true;
  for (const k in S.kim) S.kim[k] = 0;
  for (const k in S.bag) S.bag[k] = 3;
  S.dem ??= {};
  S.dem.don = 40;
  S.tt = { nhan: {}, moc: 0, deo: '', bm: [], cao: 0 }; /* đã xem thẻ giới thiệu tủ huy chương */
  S.weather = 'nang';
  S.t = 0.36;
  S.giua = 3;
  S.phep.hoc = true;
  S.capNhan = 30;
  S.gioThuong = 1;
  S.xu = 500;
  S.order = { ...T.R.EXTRA[13] };
  Object.assign(S, q);
  /* đang giờ mở sổ thi Cúp Nhà thì hàng ghi tên chiếm một chỗ ở Làm ngay: trại này chọn không thi */
  (await import('./src/cup.js')).khongThi(S, Date.now());
  T.R.sangNay(S);
  T.applyStage(false);
  T.bay();
  await T.dayDu;
};

if (che === 'moi') {
  /* trại mới, máy chơi hết chương hai: mỗi lần về trại nhiều nhất một bảng tự mở, không bảng nào mất */
  const { page: p, loi, dong } = await moGame(b, { w: 390, h: 844, q: '' });
  p.setDefaultTimeout(30000);
  await p.evaluate(() => {
    window.soMo = [];
    const d = document.querySelector('#sheet');
    new MutationObserver(() => {
      if (d.open) window.soMo.push(document.querySelector('#sheetBody h2')?.innerText ?? '?');
    }).observe(d, { attributes: true, attributeFilter: ['open'] });
  });
  await p.waitForFunction(() => trai.dang === 'mo' || trai.S.gap);
  await boQua(p);
  const so = [];
  let nhieu = 0,
    choToiDa = 0;
  const dem = async (ten, giay = 6.5) => {
    /* đứng yên nhìn: bảng nào tự mở thì đóng lại bằng dấu x rồi chờ tiếp xem có bảng nữa không */
    const L = [];
    for (let t = 0; t < giay; t += 0.25) {
      const m = await p.evaluate(() => {
        const L = window.soMo.splice(0);
        return [L, document.querySelector('#sheet').open, trai.hangDoi.cho().length];
      });
      L.push(...m[0]);
      choToiDa = Math.max(choToiDa, m[2]);
      if (m[1]) {
        await p
          .click('#sheetBody .x', { timeout: 3000 })
          .catch(() => p.evaluate(() => document.querySelector('#sheet').close()));
        t = Math.min(t, giay - 4);
      }
      await doi(250);
    }
    so.push([ten, L]);
    if (L.length > 1) nhieu++;
    return L;
  };
  await dem('mo', 3);
  while ((await p.evaluate(() => trai.S.story)) < R.CHUONG2) {
    const ten = await p.evaluate(() => {
      const { S } = trai;
      for (const [k, q] of Object.entries(S.order.need ?? {})) S.bag[k] = Math.max(S.bag[k] ?? 0, q);
      if (S.order.viec) S.viec = S.order.viec[1];
      window.soMo.length = 0;
      const id = S.order.id;
      trai.give();
      return id;
    });
    await p.waitForFunction(() => !!trai.dang, null, { timeout: 15000 });
    await boQua(p);
    await dem(ten);
  }
  la('chơi hết chương hai', (await p.evaluate(() => trai.S.story)) === R.CHUONG2);
  la(
    'không lần nào hai bảng tự mở liền nhau',
    nhieu === 0,
    so.filter((q) => q[1].length > 1),
  );
  la(
    'hết chương thì bảng chương lên trước',
    so.find((q) => q[0] === 'tiec')[1][0] === 'Hết chương một' && so.at(-1)[1][0] === 'Hết chương hai',
    so,
  );
  const con = await p.evaluate(() => [
    trai.hangDoi.cho(),
    trai.S.bangCho ?? [],
    document.querySelector('#trai').classList.contains('coCho') ||
      document.querySelector('#xay').classList.contains('coCho'),
  ]);
  la('còn bảng chờ thì có chấm đỏ', !con[0].length || con[2], con);
  console.log(so.map((q) => `${q[0]}: ${q[1].join(' + ') || 'không'}`).join('\n'));
  console.log('đang chờ', con[0].join(), 'nhiều nhất cùng lúc', choToiDa);
  const ky = await p.evaluate(() => trai.hangDoi.nhatKy);
  la('nhật ký: mỗi lượt một bảng', new Set(ky.map((k) => k[0])).size === ky.length, ky);
  /* mấy bảng giới thiệu còn chờ: về trại thêm vài lần thì hiện dần cho hết */
  const daMo = new Set(ky.map((k) => k[1]));
  for (let i = 0; i < 8 && (await p.evaluate(() => trai.hangDoi.cho().length)); i++) {
    await p.evaluate(() => {
      window.soMo.length = 0;
      trai.hangDoi.ve();
    });
    const L = await dem(`ve${i}`, 4.5);
    if (L.length !== 1) la(`lần về thứ ${i + 1} đúng một bảng`, false, L);
  }
  la(
    'về thêm vài lần là hết bảng chờ',
    !(await p.evaluate(() => trai.hangDoi.cho().length)),
    await p.evaluate(() => trai.hangDoi.cho()),
  );
  for (const k of await p.evaluate(() => trai.hangDoi.nhatKy.map((q) => q[1]))) daMo.add(k);
  la(
    'không thứ nào mở trong truyện mà mất lời giới thiệu',
    ['so', 'nang', 'homnay', 'vun'].every((k) => daMo.has(k)),
    [...daMo],
  );
  la('không lỗi', !loi.length, loi);
  await dong();
  await b.close();
  het();
}

if (che === 'xemlai') {
  const { page: p, loi, dong } = await moGame(b, { w: 390, h: 844, q: '?canh=0' });
  p.setDefaultTimeout(30000);
  await p.evaluate(LON, {
    cuoi: { b: 10, tu: 0, gop: {} },
    hog: { b: 9, tu: 0, gop: {} },
    noi: { n: 3, don: 0, ngay: 0, so: 0 },
    lang: { n: 3, tuan: 1, khu: [] },
    sv: { ngay: 1, con: { arnold: [0, 0, 2] } },
    vat: { nghe: ['vit1'], ngay: 0, hom: 0 },
  });
  await p.evaluate(() => {
    trai.view.zoom = 1.2;
    trai.view.pan.set(1, 0, 1);
  });
  await doi(600);
  await p.evaluate(() => trai.soTrai.mo('suu'));
  await p.click('[data-di="sach:"]');
  await p.waitForSelector('[data-sach]');
  await doi(300);
  await p.screenshot({ path: `${RA}bangnay-sach-dt.png` });
  const chu = await p.evaluate(() => document.querySelector('#sheetBody').innerText);
  la('chương chưa tới không có mặt', !/Chương (bảy|tám|chín|mười)/.test(chu) && /Chương sáu/.test(chu), chu);
  const chup = () =>
    p.evaluate(() => {
      const S = structuredClone(trai.S);
      for (const k of ['t', 'plots', 'oven', 'mill', 'vac', 'cow', 'ga', 'do', 'luc', 'phep']) delete S[k];
      return JSON.stringify(S);
    });
  const truoc = await chup(),
    cho = await p.evaluate(() => [trai.view.zoom, trai.view.pan.x, trai.view.pan.z]);
  for (const ma of [
    'tr:mo',
    'tr:ron',
    'giua:giua2',
    'cuoi:9',
    'noi:1',
    'hog:cu',
    'lang:cho',
    'sv:arnold-1',
    'ngay:vit1',
  ]) {
    await p.evaluate((ma) => {
      const x = document.querySelector(`[data-lai="${ma}"]`);
      x.closest('[data-sach]').open = true;
      x.closest('.chuyen')?.setAttribute('open', '');
      x.scrollIntoView({ block: 'center' });
    }, ma);
    await doi(120);
    /* đo đúng lúc bấm: Playwright có khi tự cuộn bảng trước khi bấm */
    await p.evaluate(() => {
      const s = document.querySelector('#sheet');
      addEventListener(
        'click',
        () => {
          window.cuonBam = s.scrollTop;
        },
        { capture: true, once: true },
      );
    });
    await p.click(`[data-lai="${ma}"]`);
    const cuon = await p.evaluate(() => window.cuonBam);
    const chay = await p
      .waitForFunction(() => trai.dang && !document.querySelector('#loi').hidden, null, { timeout: 30000 })
      .then(
        () => true,
        () => false,
      );
    await doi(500);
    if (ma === 'tr:ron') await p.screenshot({ path: `${RA}bangnay-dienlai-dt.png` });
    /* đang diễn mà trang tự lưu thì vẫn phải lưu trại thật */
    const luu = await p.evaluate(() => {
      dispatchEvent(new Event('pagehide'));
      const t = JSON.parse(localStorage.getItem('hang-soc-ve-tay-v2') ?? '{}');
      return t.story ?? t.S?.story ?? null;
    });
    await p.click('#qua', { timeout: 5000 }).catch(() => 0);
    const ve = await p
      .waitForFunction(
        () => !trai.dang && document.querySelector('#sheet').open && document.querySelector('[data-sach]'),
        null,
        { timeout: 40000 },
      )
      .then(
        () => true,
        () => false,
      );
    await doi(150);
    const sau = await chup(),
      moi = await p.evaluate(() => [
        document.querySelector('#sheet').scrollTop,
        trai.view.zoom,
        trai.view.pan.x,
        trai.view.pan.z,
      ]);
    la(
      `${ma}: diễn được, bỏ qua được, về đúng chỗ, trại y nguyên`,
      chay &&
        ve &&
        sau === truoc &&
        Math.abs(moi[0] - cuon) < 60 &&
        moi.slice(1).join() === cho.join() &&
        (luu === null || luu === R.STORY.length),
      [chay, ve, sau === truoc, moi, cuon, cho, luu],
    );
  }
  await p.evaluate(() => document.querySelector('#sheet').close());
  await doi(1500);
  la(
    'đóng sổ thì ở lại trại, không bảng nào tự mở theo',
    await p.evaluate(() => !document.querySelector('#sheet').open && !trai.dang),
  );
  la('không lỗi', !loi.length, loi);
  await dong();
  await b.close();
  het();
}

{
  const [w, h] = CO[che],
    { page: p, loi, dong } = await moGame(b, { w, h, q: '?canh=0' });
  p.setDefaultTimeout(9000);
  await p.evaluate(() => {
    trai.S.gap = true;
    trai.S.story = 3;
    trai.S.stage = 2;
    trai.applyStage(false);
  });
  await p.waitForFunction(() => trai.theGhim);
  await doi(600);
  la(
    'chương một: không có thẻ ghim, không chấm',
    await p.evaluate(() => document.querySelector('#theGhim').hidden && !document.querySelector('.coCho')),
  );
  await p.evaluate(LON, { cuoi: { b: 6, tu: 0, gop: {} } });
  await p.evaluate(async () => {
    const { themHang } = await import('./src/ngan.js');
    themHang({
      ma: 'thu-mot',
      ngan: 'duong',
      thu: 5,
      ve: () => ({ hinh: 'cu', ten: 'Hàng của phần khác', nho: 'Đang chờ nhận' }),
      du: (s) => !!s.nhanThu,
      mo() {
        window.daMoHang = true;
      },
    });
    trai.hangDoi.dung();
    trai.hangDoi.them('can');
  });
  /* ba ngăn */
  await p.waitForTimeout(700);
  la(
    'bảng đang chờ thì nút Sổ trại có chấm',
    await p.evaluate(() => document.querySelector('#trai').classList.contains('coCho')),
  );
  await p.click('#trai');
  await p.waitForSelector('.ngan.lam');
  await doi(350);
  await p.screenshot({ path: `${RA}bangnay-so-${che}.png` });
  const o = await p.evaluate(() => {
    const q = (s) => document.querySelector(s),
      r = (e) => e.getBoundingClientRect(),
      d = q('#sheet');
    return {
      lam: [r(q('.ngan.lam')).top, r(q('.ngan.lam')).bottom],
      day: r(d).bottom,
      dong: [...document.querySelectorAll('details.ngan')].map((e) => e.open),
      dau: q('.ngan.lam .row')?.innerText,
      viec: document.querySelectorAll('.homNay button').length,
      cao: d.scrollHeight,
    };
  });
  la(
    'thứ giao được đứng trên, rồi ba việc hôm nay',
    o.viec === 3 &&
      /Hội cân/.test(o.dau) &&
      (await p.evaluate(
        () =>
          document.querySelector('.ngan.lam .row[data-di="don:"]').getBoundingClientRect().top <
          document.querySelector('.homNay').getBoundingClientRect().top,
      )),
    o,
  );
  la('hai ngăn kia gập sẵn', o.dong.length === 2 && !o.dong.some(Boolean), o.dong);
  if (che === 'dt') la('ngăn Làm ngay vừa một màn hình', o.lam[1] <= o.day && o.lam[1] <= h, o);
  for (const k of ['tuan', 'duong']) await p.click(`details[data-ngan=${k}]>summary`);
  await doi(250);
  const hang = await p.evaluate(() => ({
    tuan: [...document.querySelectorAll('[data-ngan=tuan] .row')].map((e) => e.dataset.di ?? e.dataset.viec ?? 'chu'),
    duong: [...document.querySelectorAll('[data-ngan=duong] .row')].map((e) => e.dataset.di ?? e.dataset.viec ?? 'chu'),
    tran: [...document.querySelectorAll('.thanSo .row')]
      .filter((e) => e.scrollWidth > e.clientWidth + 1)
      .map((e) => e.innerText),
    nho: [...document.querySelectorAll('.thanSo button, .thanSo summary')]
      .filter((e) => e.offsetParent && e.getBoundingClientRect().height < 43.5)
      .map((e) => e.innerText),
  }));
  la(
    'hàng cũ còn đủ',
    ['hoi', 'sao:'].every((k) => hang.tuan.includes(k)) &&
      hang.duong.includes('cuoi:') &&
      hang.duong.includes('chu') &&
      hang.duong.includes('thu-mot:'),
    hang,
  );
  la('chữ không tràn, nút đủ lớn', !hang.tran.length && !hang.nho.length, hang);
  await p.evaluate(() => {
    const d = document.querySelector('#sheet');
    d.scrollTop = document.querySelector('[data-ngan=tuan]').offsetTop - 70;
  });
  await doi(150);
  await p.screenshot({ path: `${RA}bangnay-ngan-${che}.png` });
  await p.evaluate(() => {
    trai.S.nhanThu = true;
    trai.soTrai.mo('nay');
  });
  await doi(150);
  la(
    'mở lại sổ: ngăn vẫn mở như cũ, hàng nhận được nhảy lên trên',
    await p.evaluate(
      () =>
        [...document.querySelectorAll('details.ngan')].every((e) => e.open) &&
        !!document.querySelector('.ngan.lam [data-di="thu-mot:"]'),
    ),
  );
  await p.click('.ngan.lam [data-di="thu-mot:"]');
  la('hàng của phần khác bấm được', await p.evaluate(() => window.daMoHang));
  await p.evaluate(() => {
    delete trai.S.nhanThu;
    trai.S.tin = null;
    trai.soTrai.mo('nay');
  });
  /* chấm đỏ của ngăn: nhiều thứ làm được cùng lúc thì hàng dư ở lại ngăn nhà */
  la(
    'nhiều thứ làm được cùng lúc: ngăn nhà có chấm đỏ',
    await p.evaluate(async () => {
      const { themHang } = await import('./src/ngan.js');
      for (let i = 0; i < 4; i++)
        themHang({
          ma: `du-${i}`,
          ngan: 'duong',
          thu: i,
          ve: (s) => (s.duThu ? { hinh: 'cu', ten: `Hàng dư ${i}`, nho: 'Nhận được' } : null),
          du: () => true,
          mo() {},
        });
      trai.S.duThu = true;
      trai.soTrai.mo('nay');
      const co =
          !!document.querySelector('[data-ngan=duong]>summary .chamDo') &&
          document.querySelectorAll('.ngan.lam .row').length <= 3,
        duoi = document.querySelector('.ngan.lam').getBoundingClientRect().bottom;
      delete trai.S.duThu;
      window.duoiLam = duoi;
      return co;
    }),
  );
  if (che === 'dt')
    la(
      'lúc đó Làm ngay vẫn vừa màn hình',
      (await p.evaluate(() => window.duoiLam)) <= h,
      await p.evaluate(() => window.duoiLam),
    );
  /* ghim */
  await p.evaluate(() => trai.soTrai.mo('nay'));
  await p.evaluate(() => document.querySelector('[data-ghim="cuoi:"]').scrollIntoView({ block: 'center' }));
  await p.click('[data-ghim="cuoi:"]');
  await doi(150);
  la(
    'bấm ghim: nút đổi trạng thái, bảng không đóng',
    await p.evaluate(
      () =>
        document.querySelector('#sheet').open &&
        document.querySelector('[data-ghim="cuoi:"]').getAttribute('aria-pressed') === 'true' &&
        trai.S.ghim?.k === 'cuoi:',
    ),
  );
  await p.click('#sheetBody .x');
  await doi(900);
  await p.evaluate(() => {
    document.querySelector('#hint').classList.remove('on');
  });
  await p.screenshot({ path: `${RA}bangnay-ghim-${che}.png` });
  const che2 = () =>
    p.evaluate(() => {
      const r = (e) => e.getBoundingClientRect(),
        t = document.querySelector('#theGhim'),
        A = [r(t.querySelector('.ghimMo'))],
        chong = [];
      for (const e of document.querySelectorAll('#hud button, #order, #date, #goods, #tray')) {
        if (t.contains(e) || e.contains(t) || !e.offsetParent || getComputedStyle(e).visibility === 'hidden') continue;
        const q = r(e);
        if (!q.width) continue;
        for (const a of A)
          if (
            Math.min(a.right, q.right) - Math.max(a.left, q.left) > 1 &&
            Math.min(a.bottom, q.bottom) - Math.max(a.top, q.top) > 1
          )
            chong.push(e.id || e.className);
      }
      const a = A[0],
        giua = document.elementFromPoint(a.left + a.width / 2, a.top + a.height / 2),
        g = r(t.querySelector('.ghimBo'));
      return {
        hien: !t.hidden && a.width > 0,
        chong,
        trong: a.left >= 0 && a.top >= 0 && a.right <= innerWidth && a.bottom <= innerHeight,
        bam: t.contains(giua),
        bo: [g.width, g.height],
        cao: a.height,
        chu: t.innerText,
      };
    });
  {
    const c = await che2();
    la(
      'thẻ ghim hiện, không đè nút nào',
      c.hien && !c.chong.length && c.trong && c.bam && c.bo.every((v) => v >= 44) && c.cao >= 43.5,
      c,
    );
  }
  await p.evaluate(() => {
    document.querySelector('#tet').hidden = false;
    window.giuTet = setInterval(() => {
      document.querySelector('#tet').hidden = false;
    }, 20);
  });
  await doi(150);
  {
    const c = await che2();
    la('có cả nút Tết: vẫn không đè', c.hien && !c.chong.length && c.trong && c.bam, c);
    await p.screenshot({ path: `${RA}bangnay-ghimtet-${che}.png` });
  }
  await p.evaluate(() => {
    clearInterval(window.giuTet);
    document.querySelector('#tet').hidden = true;
  });
  await p.click('#theGhim .ghimMo');
  await doi(250);
  la(
    'bấm thẻ thì tới bảng đám cưới',
    await p.evaluate(
      () =>
        document.querySelector('#sheet').open &&
        !!document.querySelector('.ghimTo[data-ghim="cuoi:"][aria-pressed=true]'),
    ),
  );
  await p.evaluate(() => document.querySelector('#sheet').close());
  const an = {};
  for (const [k, mo, dong2] of [
    ['xây', () => trai.xay.open(), () => trai.xay.close()],
    ['chụp ảnh', () => trai.mayAnh.mo?.() ?? trai.mayAnh.open?.(), () => trai.mayAnh.dong()],
    ['cảnh', () => void trai.dien('giua1'), null],
    ['thăm bạn', () => trai.thamBan.sang(trai.BB.BAN_THU[0]), () => trai.thamBan.ve()],
  ]) {
    await p.evaluate(mo).catch((e) => console.log(k, e.message.slice(0, 200)));
    await doi(k === 'thăm bạn' ? 2600 : 700);
    an[k] = await p.evaluate(() => {
      const t = document.querySelector('#theGhim'),
        r = t.getBoundingClientRect();
      return (
        r.width === 0 ||
        getComputedStyle(t).visibility === 'hidden' ||
        +getComputedStyle(t.parentElement).opacity === 0 ||
        +getComputedStyle(document.querySelector('#hud')).opacity === 0
      );
    });
    if (!an[k]) await p.screenshot({ path: `${RA}bangnay-loi-${k}.png` });
    if (dong2) await p.evaluate(dong2);
    else await boQua(p);
    await doi(k === 'thăm bạn' ? 2600 : 600);
    await p.evaluate(() => {
      if (document.querySelector('#sheet').open) document.querySelector('#sheet').close();
    });
  }
  la('tự ẩn khi xây, chụp ảnh, xem cảnh, thăm bạn', Object.values(an).every(Boolean), an);
  await p.waitForFunction(() => !trai.khach && !trai.dang && !document.querySelector('#theGhim').hidden);
  {
    const r = await p.evaluate(() => {
      const q = document.querySelector('#theGhim .ghimMo').getBoundingClientRect();
      return [q.left + q.width * 0.4, q.top + q.height * 0.6];
    });
    await p.mouse.move(...r);
    await p.mouse.down();
    await doi(900);
    await p.mouse.up();
    await doi(200);
    la(
      'giữ thẻ thì gỡ, không mở bảng',
      await p.evaluate(
        () =>
          trai.S.ghim === null && document.querySelector('#theGhim').hidden && !document.querySelector('#sheet').open,
      ),
    );
  }
  /* cửa hàng: ghim căn nhà, mua xong thì báo vui và tự gỡ */
  await p.evaluate(() => trai.cuaHang.mo('nha'));
  await doi(300);
  await p.evaluate(() => document.querySelector('[data-ghim="mon:choitra"]').scrollIntoView({ block: 'center' }));
  await doi(200);
  la(
    'nút ghim không đè nút mua',
    await p.evaluate(() =>
      [...document.querySelectorAll('#sheetBody [data-mon]')].every((m) => {
        const g = m.querySelector('[data-ghim]')?.getBoundingClientRect(),
          n = m.querySelector('button:not([data-ghim])')?.getBoundingClientRect();
        return (
          !g ||
          !n ||
          Math.min(g.right, n.right) - Math.max(g.left, n.left) <= 1 ||
          Math.min(g.bottom, n.bottom) - Math.max(g.top, n.top) <= 1
        );
      }),
    ),
  );
  await p.click('[data-ghim="mon:choitra"]');
  await p.screenshot({ path: `${RA}bangnay-tiem-${che}.png` });
  await p.click('#sheetBody .x');
  await doi(700);
  la(
    'ghim được món cửa hàng, thẻ ghi còn thiếu bao nhiêu',
    /\d/.test(await p.locator('#theGhim small').innerText()) &&
      /thiếu .*Sickle/.test(await p.getAttribute('#theGhim .ghimMo', 'aria-label')),
    await p.getAttribute('#theGhim .ghimMo', 'aria-label'),
  );
  await p.click('#theGhim .ghimMo');
  await doi(300);
  la(
    'bấm thẻ thì mở đúng gian, thấy món',
    await p.evaluate(() => {
      const r = document.querySelector('#sheetBody [data-mon=choitra]')?.getBoundingClientRect();
      return !!r && r.top < innerHeight && r.bottom > 0;
    }),
  );
  await p.evaluate(() => {
    document.querySelector('#sheet').close();
    document.querySelector('#hint').classList.remove('on');
    trai.S.co.choitra = 1;
    trai.hangDoi.dung();
  });
  const mung = await p
    .waitForFunction(
      () =>
        trai.S.ghim === null &&
        /xong/.test(document.querySelector('#hint').innerText) &&
        document.querySelector('#theGhim').hidden,
      null,
      { timeout: 12000 },
    )
    .then(
      () => true,
      () => false,
    );
  la(
    'xong mục tiêu: một câu vui, thẻ tự gỡ',
    mung,
    await p.evaluate(() => [trai.S.ghim, document.querySelector('#hint').innerText]),
  );
  /* thẻ Đất và món lớn */
  await p.evaluate(() => trai.soTrai.mo('dat'));
  await doi(200);
  la(
    'món lớn và khu đất có nút ghim',
    await p.evaluate(
      () =>
        document.querySelectorAll('[data-ghim^="lon:"]').length > 1 &&
        document.querySelectorAll('[data-ghim^="dat:"]').length > 1,
    ),
  );
  await p.screenshot({ path: `${RA}bangnay-dat-${che}.png` });
  await p.click('[data-ghim^="lon:"]');
  await p.click('#sheetBody .x');
  await doi(600);
  await p.click('#theGhim .ghimBo');
  await doi(150);
  la('bấm dấu thì gỡ', await p.evaluate(() => trai.S.ghim === null));
  await p.keyboard.press('Escape');
  /* chặng làng: nút ghim trong bảng của làng, thẻ dẫn về đúng bảng */
  await p.evaluate(() => {
    const S = trai.S;
    S.cuoi = { b: 10, tu: 0, gop: {} };
    S.hog = { b: 1, tu: 0, gop: {} };
    trai.hangDoi.dung();
    trai.soTrai.hog();
  });
  await p.waitForSelector('.ghimTo[data-ghim="hog:"]', { timeout: 15000 }).catch(() => 0);
  la(
    'chặng làng có nút ghim',
    await p.evaluate(() => !!document.querySelector('.ghimTo[data-ghim="hog:"]')),
    await p.evaluate(() => document.querySelector('#sheetBody').innerText.slice(0, 200)),
  );
  await p.evaluate(() => document.querySelector('.ghimTo[data-ghim="hog:"]')?.click());
  await p.evaluate(() => document.querySelector('#sheet').close());
  await doi(700);
  la(
    'thẻ ghim chặng làng có hình, có phần còn thiếu',
    await p.evaluate(() => {
      const i = document.querySelector('#theGhim .gHinh img');
      return i?.complete && i.naturalWidth > 0 && document.querySelector('#theGhim small').innerText.trim() !== '';
    }),
    await p.evaluate(() => document.querySelector('#theGhim').innerHTML.slice(0, 400)),
  );
  await p.evaluate(() => {
    trai.S.ghim = null;
    delete trai.S.hog;
  });
  await p.evaluate(() => {
    trai.hangDoi.dung();
    trai.hangDoi.them('can');
    trai.hangDoi.ve();
  });
  await p.waitForFunction(() => document.querySelector('#sheet').open, null, { timeout: 9000 }).catch(() => 0);
  la(
    'lần về sau: bảng chờ hiện lên',
    /cân/i.test(await p.evaluate(() => document.querySelector('#sheetBody').innerText)),
  );
  await p.keyboard.press('Escape');
  await doi(300);
  la(
    'Esc đóng được, chấm đỏ tắt',
    await p.evaluate(() => !document.querySelector('#sheet').open && !document.querySelector('.coCho')),
  );
  la('không lỗi', !loi.length, loi);
  await dong();
  /* trại đã lưu: thẻ ghim và bảng chờ còn nguyên, mỗi lần vào game chỉ một bảng tự mở */
  {
    const s = trai();
    s.ghim = { k: 'lon:guong', n: 0 };
    s.bangCho = ['vun', 'can'];
    const { page: q, loi: l2, dong: d2 } = await moGame(b, { w, h, q: '?canh=0', nap: JSON.stringify(s) }),
      xem = () =>
        q.evaluate(() => [
          trai.S.ghim?.k,
          trai.S.bangCho ?? [],
          document.querySelector('#theGhim').hidden,
          trai.hangDoi.nhatKy.map((k) => k[1]),
          document.querySelector('#trai').classList.contains('coCho'),
        ]),
      cho = async () => {
        await q
          .waitForFunction(() => window.trai?.theGhim && trai.hangDoi.nhatKy.length, null, { timeout: 40000 })
          .catch(() => 0);
        await q.evaluate(() => document.querySelector('#sheet').close());
        await doi(4500);
        await q.evaluate(() => {
          if (document.querySelector('#sheet').open) window.haiBang = true;
        });
        return xem();
      };
    const r = await cho();
    la(
      'vào game: thẻ ghim còn, đúng một bảng tự mở, bảng kia đợi với chấm đỏ',
      r[0] === 'lon:guong' && r[1].length === 1 && !r[2] && r[3].length === 1 && r[4],
      r,
    );
    await q.evaluate(() => dispatchEvent(new Event('pagehide')));
    await q.reload();
    const r2 = await cho();
    la(
      'tải lại: bảng còn lại mở nốt, hết chấm đỏ',
      r2[0] === 'lon:guong' && !r2[1].length && r2[3].length === 1 && r2[3][0] !== r[3][0] && !r2[4],
      r2,
    );
    la('không lỗi ở trại đã lưu', !l2.length, l2);
    await d2();
  }
}
await b.close();
het();
