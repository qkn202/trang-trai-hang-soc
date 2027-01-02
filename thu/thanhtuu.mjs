// node thanhtuu.mjs luat : thành tựu (thanhtuu.js): bậc, nhận, mốc quà, danh hiệu, bí mật, không món nào là Sickle,
// trại cũ được tính phần đã làm, máy chủ soi được.
// node thanhtuu.mjs dt|pc|ngang|nho : bấm thật: thẻ giới thiệu, nhận huy chương, nhận quà, đeo danh hiệu, thẻ báo.
// Ảnh: thu/out/thanhtuu-*.jpg
import { existsSync } from 'node:fs';
import * as R from '../src/rules.js';
import * as T from '../src/thanhtuu.js';
import { DS } from '../src/luattro.js';
import { capTrai } from '../src/cap.js';
import { MOC_MAU_TT, daNhuom, macAo } from '../src/ao.js';
import { dungKhuon, kiem } from '../src/kiem.js';
const kieu = process.argv[2] ?? 'luat';
let sai = 0;
const ok = (ten, d, them = '') => {
    if (!d) sai++;
    console.log(`${d ? 'ok  ' : 'SAI '} ${ten} ${d ? '' : typeof them === 'string' ? them : JSON.stringify(them)}`);
  },
  PHUT = 60_000;
/** Trại chơi chừng một tháng, chưa từng mở tủ huy chương. */
const trai = (ms = Date.UTC(2027, 0, 5, 3)) => {
  const s = R.newGame(5);
  s.gia4 = 1;
  s.story = R.STORY.length;
  s.stage = 5;
  s.mo = true;
  s.giua = 3;
  s.xu = 4321;
  s.nha = 'Gryffindor';
  s.cu = { cap: 40 };
  s.order = { ...R.EXTRA[0] };
  for (const k in s.kim) s.kim[k] = 0;
  s.co ??= {};
  s.dem = { don: 420, lua: 310, bi: 80, sua: 90, banh: 160, vun: 580, trung: 190, lun: 400, aolen: 12 };
  s.tro = {
    ngay: 0,
    qua: 0,
    moi: false,
    ky: [],
    rec: Object.fromEntries(DS.map((id, i) => [id, { xong: 4 + (i % 6), diem: 0, chuoi: 1 }])),
  };
  R.vaoNhipThat(s, ms);
  s.luc = ms;
  s.cuoi = { b: 1, tu: s.that.ngay, gop: {} };
  s.capNhan = capTrai(s);
  return s;
};
const chep = (s) => structuredClone(s);

if (kieu === 'luat') {
  /* bảng thành tựu viết đúng khuôn */
  const TEN = [...Object.values(T.TT), ...Object.values(T.BM)];
  ok(
    'mỗi thành tựu có ba mốc tăng dần, có nhóm, có lời',
    Object.entries(T.TT).every(
      ([id, t]) =>
        t.moc.length === 3 &&
        t.moc[0] > 0 &&
        t.moc[0] < t.moc[1] &&
        t.moc[1] < t.moc[2] &&
        T.NHOM_TT[t.nhom] &&
        [0, 1, 2].every((b) => T.loiTt(id, b).length <= 60),
    ),
  );
  ok(
    'tên và danh hiệu không trùng nhau',
    new Set(TEN.map((t) => t.danh)).size === TEN.length && new Set(TEN.map((t) => t.ten)).size === TEN.length,
  );
  ok(
    'chữ ngắn, không gạch dài',
    TEN.every(
      (t) =>
        t.ten.length <= 32 && t.danh.length <= 24 && !/[—–]/.test(`${t.ten}${t.danh}${t.goi ?? ''}${t.xong ?? ''}`),
    ),
  );
  ok(
    'quà mốc chỉ là món bày, màu sơn hoặc khung, không có Sickle hay phân bón',
    T.MOC_TT.every(
      ([, q]) => Object.keys(q).every((k) => ['co', 'mau', 'khung'].includes(k)) && !q.co?.phan && !q.co?.xu,
    ),
  );
  ok(
    'mốc quà tăng dần và nhận hết được',
    T.MOC_TT.every(([n], i) => !i || n > T.MOC_TT[i - 1][0]) && T.MOC_TT.at(-1)[0] <= T.TONG_HUY,
  );
  ok(
    'màu sơn trong ao.js mở đúng mốc',
    T.MOC_TT.flatMap(([, q], i) => (q.mau ? [[q.mau, i + 1]] : [])).every(([m, i]) => MOC_MAU_TT[m - 1] === i),
  );
  ok('trại mới toanh không có bậc nào', T.choTt(R.newGame(3)).length === 0, T.choTt(R.newGame(3)));

  /* trại cũ mở tủ */
  const s = trai(),
    xu = s.xu,
    phan = s.bag.phan;
  ok('trại mẫu hợp lệ', !dungKhuon(s).length, dungKhuon(s).join());
  ok('chưa mở tủ thì không ghi gì', T.nhinTt(s, s.luc).length === 0 && s.tt === undefined);
  ok('mở tủ một lần', T.moTt(s) && !T.moTt(s) && T.soHuy(s) === 0);
  const cho = T.choTt(s).length,
    n = T.nhanHet(s);
  ok('phần đã làm trước đó được tính', cho >= 12 && n >= 15 && T.soHuy(s) === n && !T.choTt(s).length, [cho, n]);
  ok('nhận rồi thì thôi', T.nhanHet(s) === 0 && T.nhanBac(s, 'lua') === 0 && T.nhanBac(s, 'lạ') === 0);
  const hoa = R.stock(s, 'hoa');
  ok('mốc đầu tặng bốn bụi hoa', T.nhanMocTt(s)?.co?.hoa === 4 && R.stock(s, 'hoa') === hoa + 4);
  while (T.nhanMocTt(s));
  ok('chưa đủ huy chương thì không nhận tiếp được', !T.mocTt(s).du && T.soHuy(s) < T.mocTt(s).can);
  ok('không thêm Sickle hay phân bón', s.xu === xu && s.bag.phan === phan);
  ok('màu sơn mở theo mốc', daNhuom(s, 'u1') === s.tt.moc >= MOC_MAU_TT[0] && !daNhuom(s, 'u5'));
  ok('bản lưu sau khi nhận vẫn đúng khuôn', !dungKhuon(s).length, dungKhuon(s).join());

  /* mở lại trại thì màu thưởng vẫn còn trên mái */
  {
    const a = chep(s);
    ok('sơn được màu thưởng', macAo(a, 'nha', 'm', 'u1') !== false && a.ao?.nha?.m === 'u1', a.ao);
    R.moTrai(a);
    ok('tải lại trang vẫn còn màu thưởng', a.ao?.nha?.m === 'u1', a.ao);
    const c = chep(a);
    c.tt.moc = 0;
    R.moTrai(c);
    ok('chưa tới mốc thì cởi ra', !c.ao?.nha?.m, c.ao);
  }
  /* việc lễ đếm theo việc xong, không theo số món nhặt */
  {
    const a = trai();
    a.dem.le = 40;
    a.dem.tet = 2;
    a.le = { so: { halloween: { 2026: 7 }, giangsinh: { 2026: 5 } } };
    ok('việc lễ đếm theo việc làm xong', T.TT.hoi.dem(a) === 14, T.TT.hoi.dem(a));
  }

  /* danh hiệu và bí mật */
  ok('chưa có Vàng thì chưa đeo được', !T.deoDanh(s, 'don') && T.danhHieu(s) === '');
  ok('xong truyện thì có danh hiệu', T.deoDanh(s, 'truyen') && T.danhHieu(s) === T.TT.truyen.danh);
  ok('bỏ đeo được', T.deoDanh(s, '') && T.danhHieu(s) === '');
  s.xu = 777;
  const truoc = T.soHuy(s);
  ok(
    'túi có 777 Sickle thì gặp bí mật, chỉ một lần',
    T.nhinTt(s, s.luc).includes('bay7') && !T.nhinTt(s, s.luc).includes('bay7'),
  );
  ok('bí mật tính luôn một huy chương', T.soHuy(s) === truoc + 1 && T.coDanh(s, 'bay7'));
  const g = trai();
  T.moTt(g);
  ok(
    'dậy trước gà: chỉ lúc năm giờ sáng',
    T.nhinTt(g, Date.parse('2027-01-05T05:20:00+07:00')).includes('gadau') &&
      !T.nhinTt(
        Object.assign(trai(), { tt: { nhan: {}, moc: 0, deo: '', bm: [], cao: 0 } }),
        Date.parse('2027-01-05T06:00:00+07:00'),
      ).length,
  );

  /* máy chủ soi */
  const t0 = Date.UTC(2027, 0, 5, 3),
    goc = trai(t0);
  T.moTt(goc);
  T.nhanHet(goc);
  const thu = (ten, lam, mong) => {
    const a = chep(goc),
      b = chep(goc);
    R.denGio(b, t0 + 10 * PHUT);
    lam(b, a);
    const r = kiem(a, b, t0, t0 + 10 * PHUT);
    ok(ten, mong ? r.loi.includes(mong) : r.ok, r.loi.join());
  };
  thu('nhận quà mốc thật thì sạch', (b) => T.nhanMocTt(b), false);
  thu('đeo danh hiệu thật thì sạch', (b) => T.deoDanh(b, 'truyen'), false);
  thu('mở tủ lần đầu rồi nhận hết trong một lần lưu thì sạch', (b, a) => delete a.tt, false);
  thu('gian: nhận bậc chưa đạt', (b) => (b.tt.nhan.sam = 3), 'thanh-tuu');
  thu('gian: nhận mốc chưa tới', (b) => (b.tt.moc = 12), 'thanh-tuu');
  thu('gian: thêm đồ tặng mà không qua mốc', (b) => (b.co.bon = 4), 'uom');
  thu('gian: đeo danh hiệu chưa có', (b) => (b.tt.deo = 'don'), 'thanh-tuu');
  thu('gian: mã thành tựu lạ', (b) => (b.tt.nhan.__la = 1), 'thanh-tuu');
  thu('gian: bí mật lạ hoặc trùng', (b) => (b.tt.bm = ['bay7', 'bay7']), 'thanh-tuu');
  thu('gian: khai điểm Cúp cao nhất', (b) => (b.tt.cao = 900), 'thanh-tuu');
  thu('gian: bớt huy chương để nhận lại mốc', (b, a) => ((a.tt.moc = 1), (b.tt.moc = 0)), 'thanh-tuu');
  thu('gian: bỏ cả tủ', (b) => delete b.tt, 'thanh-tuu');
  thu('gian: sơn màu chưa mở', (b) => (b.ao = { ...(b.ao ?? {}), nha: { m: 'u5' } }), 'ao');

  /* chơi ngẫu nhiên: bậc không bao giờ tụt, máy chủ không báo nhầm */
  let tut = 0,
    nham = '';
  for (let hat = 1; hat <= 12; hat++) {
    let x = hat * 7919;
    const rnd = () => (x = (x * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff,
      p = trai(t0);
    T.moTt(p);
    let luc = t0;
    for (let i = 0; i < 60; i++) {
      const a = chep(p),
        bac = T.DS_TT.map((id) => T.bacTt(p, id));
      luc += 5 * PHUT;
      R.denGio(p, luc);
      if (rnd() < 0.5) T.nhanHet(p);
      if (rnd() < 0.3) T.nhanMocTt(p);
      if (rnd() < 0.3) T.deoDanh(p, T.dsDanh(p)[Math.floor(rnd() * T.dsDanh(p).length)] ?? '');
      T.nhinTt(p, luc);
      if (T.DS_TT.some((id, j) => T.bacTt(p, id) < bac[j])) tut++;
      const r = kiem(a, p, luc - 5 * PHUT, luc);
      if (!r.ok) nham ||= r.loi.join();
    }
  }
  ok('720 lần lưu ngẫu nhiên: bậc không tụt, không bị báo nhầm', !tut && !nham, [tut, nham]);

  /* hình nào cũng có tệp */
  const { icon } = await import('../src/trai/icon.js').catch(() => ({ icon: null }));
  if (icon)
    ok(
      'hình nào cũng có',
      TEN.every((t) => icon[t.hinh]),
      TEN.filter((t) => !icon[t.hinh]).map((t) => t.hinh),
    );
  else
    ok(
      'hình người quen có tệp',
      TEN.filter((t) => existsSync(new URL(`../assets/mat-${t.hinh}.webp`, import.meta.url))).length >= 5,
    );
  console.log(sai ? `${sai} SAI` : 'đạt cả');
  process.exit(sai ? 1 : 0);
}

const { moTrinhDuyet, moGame, RA } = await import('./trinhduyet.mjs'),
  CO = { dt: [390, 844], pc: [1280, 800], ngang: [844, 390], nho: [360, 640] }[kieu],
  b = await moTrinhDuyet(),
  s = trai(Date.now() - PHUT);
s.gap = {};
const { page: p, loi, dong } = await moGame(b, { w: CO[0], h: CO[1], q: '', nap: JSON.stringify(s) });
p.setDefaultTimeout(9000);
const anh = (n) => p.screenshot({ path: `${RA}thanhtuu-${kieu}-${n}.jpg`, quality: 80 }),
  chu = () =>
    p.evaluate(() => (document.querySelector('#sheet').open ? document.querySelector('#sheetBody').innerText : '')),
  tat = () => p.evaluate(() => document.querySelector('#sheet').open && document.querySelector('#sheet').close()),
  tt = () => p.evaluate(() => structuredClone(trai.S.tt ?? null));
await tat();
/* thẻ giới thiệu nằm trong hàng đợi chung, mỗi lần về trại một bảng: gọi thẳng để khỏi chờ các bảng khác */
await p.waitForFunction(() => trai.S.bangCho?.includes('tt') || trai.S.tt, null, { timeout: 12000 });
ok('tủ huy chương vào hàng chờ giới thiệu', true);
await p.evaluate(() => trai.hangDoi.mo('tt'));
await p.waitForTimeout(500);
ok('thẻ giới thiệu nói về tủ', /Tủ huy chương/.test(await chu()), await chu());
await anh('gioithieu');
await p.click('#sheet .plain');
await p.waitForTimeout(4500);
ok(
  'bấm Để sau thì không kể lại nữa',
  await p.evaluate(() => !!trai.S.tt && !trai.hangDoi.co('tt')),
  await p.evaluate(() => [trai.S.tt, trai.S.bangCho]),
);
await tat();
await p.evaluate(() => trai.soTrai.mo('nay'));
await p.waitForSelector('[data-the="tt"]');
await p.click('[data-the="tt"]');
await p.waitForSelector('[data-het]');
await p.waitForTimeout(400);
await anh('tu');
const ho = await p.evaluate(() => {
  const g = document.querySelector('#sheet'),
    L = [...g.querySelectorAll('[data-the]')].map((x) => x.getBoundingClientRect()),
    r = g.getBoundingClientRect();
  return {
    the: L.length,
    trong: L.every((x) => x.left >= r.left - 1 && x.right <= r.right + 1 && x.height >= 36),
    ngang: [...g.querySelectorAll('*')].filter(
      (x) => x.getBoundingClientRect().right > r.right + 2 && x.getBoundingClientRect().width > 0,
    ).length,
  };
});
ok('bốn thẻ nằm gọn, không có gì tràn ngang', ho.the === 4 && ho.trong && !ho.ngang, ho);
const xu = await p.evaluate(() => trai.S.xu);
await p.click('[data-het]');
await p.waitForTimeout(700);
const n = T.soHuy({ tt: await tt() });
ok('nhận hết một lần', n >= 15 && !(await p.$('[data-het]')), n);
let moc = 0;
while (await p.$('[data-moc]')) {
  await p.click('[data-moc]');
  await p.waitForTimeout(250);
  if (++moc > 12) break;
}
ok(
  'nhận quà mốc, không thêm Sickle',
  moc >= 2 && (await tt()).moc === moc && (await p.evaluate(() => trai.S.xu)) === xu,
  moc,
);
await anh('nhan');
await p.click('[data-danh]');
await p.waitForSelector('.dsDanh');
await anh('danhhieu');
await p.click('.dsDanh button:nth-child(2)');
ok('đeo danh hiệu', !!(await tt()).deo);
await p.click('[data-ve]');
await p.waitForTimeout(400);
await p.evaluate(() => {
  const L = [...document.querySelectorAll('#sheet details.ngan')];
  for (const d of L) d.open = true;
});
await p.waitForTimeout(400);
const so = await p.evaluate(() => ({
  hinh: [...document.querySelectorAll('#sheet .huy img')].filter((i) => i.complete && !i.naturalWidth).length,
  dong: document.querySelectorAll('#sheet .huy').length,
  tran: [...document.querySelectorAll('#sheet b, #sheet small')].filter(
    (x) =>
      x.scrollWidth > x.clientWidth + 2 &&
      getComputedStyle(x).overflow !== 'hidden' &&
      getComputedStyle(x).display !== 'inline',
  ).length,
}));
ok('mở hết các ngăn: hình nào cũng hiện, chữ không tràn', so.dong >= 60 && !so.hinh && !so.tran, so);
await p.evaluate(() => [...document.querySelectorAll('#sheet details.ngan')].at(-1).scrollIntoView());
await p.waitForTimeout(200);
await anh('ngan');
/* chữ trong bảng không được để lộ cách mở bí mật */
ok('bí mật chưa gặp chỉ có gợi ý', /Chưa ai kể/.test(await chu()) && !/777/.test(await chu()));
await tat();
/* vừa đạt thì có thẻ báo, chạm vào mở tủ */
await p.waitForTimeout(2600);
await tat();
await p.evaluate(() => {
  trai.hangDoi.dung(); /* lượt này không tự mở bảng nào khác đè lên thẻ báo */
  trai.S.dem.sua = 101;
});
await p.waitForSelector('#huyMoi.on', { timeout: 14000 }).catch(() => {});
await p.waitForTimeout(400);
const the = await p.evaluate(() => {
  const r = document.querySelector('#huyMoi').getBoundingClientRect();
  return {
    chu: document.querySelector('#huyMoi').innerText,
    trong: r.left >= 0 && r.right <= innerWidth && r.top >= 0,
    cao: r.height,
  };
});
ok(
  'vắt sữa lần thứ 100 thì báo huy chương Bạc',
  /Cúc rất tự hào/.test(the.chu) && /Bạc/.test(the.chu) && the.trong,
  the,
);
await anh('bao');
await p.click('#huyMoi');
await p.waitForTimeout(500);
const dangChon = async () =>
  p.evaluate(
    () =>
      document.activeElement?.matches?.('#sheetBody [data-tt], #sheetBody [data-moc], #sheetBody [data-danh]') === true,
  );
ok('chạm thẻ thì mở tủ', /huy chương/.test(await chu()) && !!(await p.$('.choTt, [data-tt]')));
/* tự vào tủ nhận trước khi thẻ kịp hiện thì thôi không báo "đang chờ trong tủ" */
await p.evaluate(() => {
  trai.S.dem.sua = 1e6;
  trai.soTrai.mo('tt');
});
await p.click('#sheet .lam button[data-tt="sua"]');
await p.waitForTimeout(200);
ok('nhận xong thì bàn phím còn đứng trong tủ', await dangChon());
await tat();
await p.waitForTimeout(6000);
ok(
  'đã nhận rồi thì không báo nữa',
  await p.evaluate(() => !/Cúc rất tự hào/.test(document.querySelector('#huyMoi.on')?.innerText ?? '')),
  await p.evaluate(() => document.querySelector('#huyMoi').innerText),
);
ok('không có lỗi nào trên trang', !loi.length, loi.slice(0, 3));
await dong();
await b.close();
console.log(sai ? `${sai} SAI` : 'đạt cả');
process.exit(sai ? 1 : 0);
