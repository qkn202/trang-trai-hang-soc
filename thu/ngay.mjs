// node ngay.mjs : chuyện nhà mỗi ngày. Luật 87 mẩu (24 mẩu nền, 4 mẩu trứng rồng từ cấp 7, 12 mẩu kể khi hết mẩu nền,
// 14 mẩu theo khu đất và món lớn, 15 mẩu theo việc đã làm, 6 mẩu về sinh vật lạ, 12 mẩu của Harry, Luna và Fleur), rồi
// diễn từng góc trại trong trang và mở Sổ chuyện nhà.
import * as R from '../src/rules.js';
import { ANH } from '../src/albumanh.js';
import { GIONG } from '../src/laigiong.js';
import { THU } from '../src/thula.js';
import { CHUYEN, chuyenNay, nghe, daNghe, nguoiKe, soMau } from '../src/chuyenngay.js';
import { boQua, DIA, RA, moTrinhDuyet, song } from './trinhduyet.mjs';
const NEN = CHUYEN.filter((c) => !c.khi),
  loi = [],
  la = (t, ok, them = '') => {
    if (!ok) loi.push(`${t} ${them}`);
  };
{
  const s = R.newGame(3);
  la('chưa xong chương một thì chưa có chuyện', chuyenNay(s) === null);
  s.story = 12;
  /* chưa mở Dò Mìn, để đo riêng các mẩu nền */
  s.stage = 5;
  for (const k in s.kim) s.kim[k] = 0;
  const thu = [];
  for (let d = 0; d < 34; d++) {
    const c = chuyenNay(s);
    la(`ngày ${d} có chuyện`, !!c);
    if (!c) break;
    const cu = { ...s.bag, ...Object.fromEntries(Object.keys(R.ITEMS).map((k) => [k, R.stock(s, k)])) },
      q = nghe(s, c);
    la('có quà', !!q && Object.keys(q).every((k) => (k in s.bag ? s.bag[k] : R.stock(s, k)) === cu[k] + q[k]), c.id);
    la('một ngày một mẩu', chuyenNay(s) === null && nghe(s, c) === null);
    la('mở lại được', !!R.moTrai(JSON.parse(JSON.stringify(s))));
    thu.push(c.id);
    s.day++;
  }
  const sau24 = thu.slice(24);
  la(
    'hết 24 mẩu nền vẫn còn chuyện mới',
    new Set(sau24).size === 10 && sau24.every((id) => !NEN.some((c) => c.id === id)),
    sau24.join(),
  );
  la('ung5 sau ung4', thu.indexOf('ung5') > thu.indexOf('ung4'));
  la(
    '24 ngày đầu không mẩu nào lặp',
    new Set(thu.slice(0, 24)).size === 24 && NEN.length === 24 && CHUYEN.length === 87,
    new Set(thu.slice(0, 24)).size,
  );
  for (const c of NEN) if (c.sau) la('phần sau tới sau phần trước', thu.indexOf(c.id) > thu.indexOf(c.sau), c.id);
  la('sổ đủ', daNghe(s).length === 34);
  s.khu = ['ao', 'doi', 'sau', 'rung'];
  s.lon = Object.fromEntries(['guong', 'coixay', 'nhakinh', 'sanbong'].map((k) => [k, { bac: 3 }]));
  s.cu = { cap: 40 };
  const them = [];
  for (let d = 0; d < 14; d++) {
    const c = chuyenNay(s);
    la('mẩu mới được kể trước', !!c?.khi, c?.id);
    if (!c) break;
    nghe(s, c);
    them.push(c.id);
    s.day++;
  }
  la(
    'đủ mười bốn mẩu mới',
    new Set(them).size === 14 &&
      them.indexOf('cuu2') > them.indexOf('cuu1') &&
      them.indexOf('hop2') > them.indexOf('hop1') &&
      daNghe(s).length === 48 &&
      soMau(s) === 50 /* hai mẩu Na Uy đã mở nhưng còn chờ bốn mẩu trứng */,
    them.join(),
  );
  s.cuoi = { b: 11 };
  s.lai = { co: Array.from({ length: 12 }, (_, i) => 'g' + i) };
  s.anh = Object.fromEntries(
    Object.keys(ANH)
      .slice(0, 6)
      .map((k) => [k, 1]),
  );
  for (const k of ['cotco', 'vong', 'daiphun', 'kinhthienvan', 'phuonghoang', 'cupvang'])
    s.do.push({ k, i: 0, j: 0, r: 0 });
  s.story = R.STORY.length;
  s.sv = { ngay: 0, con: Object.fromEntries(THU.map((c) => [c.id, [0, 0, 1]])) };
  const cuoi = [];
  for (let d = 0; d < 39; d++) {
    const c = chuyenNay(s);
    la('mẩu theo việc đã làm', !!c?.khi && !cuoi.includes(c.id), c?.id);
    if (!c) break;
    nghe(s, c);
    cuoi.push(c.id);
    s.day++;
  }
  la('đủ 87 mẩu', daNghe(s).length === 87 && soMau(s) === 87, daNghe(s).length);
  for (const [m, ten] of [
    ['bom', 'harry'],
    ['muc', 'luna'],
    ['ke', 'fleur'],
  ]) {
    const vi = [1, 2, 3, 4].map((n) => cuoi.indexOf(m + n));
    la(
      `bốn mẩu của ${ten} đủ và đúng thứ tự`,
      vi.every((v, i) => v >= 0 && (!i || v > vi[i - 1])),
      vi.join(),
    );
    la(
      `${ten} có mặt trong mạch chuyện của mình`,
      CHUYEN.filter((c) => new RegExp(`^${m}\\d$`).test(c.id) && nguoiKe(c).includes(ten)).length === 4,
    );
  }
  for (let d = 0; d < 160; d++) {
    const c = chuyenNay(s);
    la('kể lại vòng sau không nghẹn', !!c, d);
    if (!c) break;
    nghe(s, c);
    s.day++;
  }
}
{
  const s = R.newGame(3);
  s.story = R.CHUONG1;
  s.stage = 4;
  const c = chuyenNay(s);
  la(
    'chỉ người đã về nhà mới kể',
    c && nguoiKe(c).every((t) => !['fred', 'george', 'percy', 'charlie', 'bill'].includes(t)),
    c?.id,
  );
  let n = 0;
  while (chuyenNay(s) && n < 30) {
    nghe(s, chuyenNay(s));
    s.day++;
    n++;
    if (daNghe(s).length < n) break;
  }
  la('chương hai chưa ai về vẫn đủ chuyện một tuần', daNghe(s).length >= 7, daNghe(s).length);
}
for (const c of CHUYEN)
  for (const [t, l] of c.loi) {
    la('câu quá dài', l.length <= 80, `${c.id} ${l.length}`);
    la('dấu gạch', !/[—–]/.test(l), c.id);
  }
const b = await moTrinhDuyet(),
  GOC = ['ruong', 'bo', 'song', 'nha', 'lo'];
await song(
  GOC.flatMap((o) => [
    [o, 'dt', 390, 844],
    [o, 'pc', 1280, 720],
  ]),
  3,
  async ([o, ten, w, h]) => {
    const p = await b.newPage({ viewport: { width: w, height: h }, hasTouch: w < 900 }),
      k = `${o}-${ten}`;
    p.on('pageerror', (e) => loi.push(k + String(e.stack).slice(0, 300)));
    p.on('console', (q) => {
      if (q.type() === 'error' || /chưa tải/.test(q.text())) loi.push(k + q.text().slice(0, 200));
    });
    await p.goto(DIA + '?cap=5');
    await p.waitForFunction('window.trai?.S && document.querySelector("#boot").classList.contains("gone")', null, {
      timeout: 30000,
    });
    const c = CHUYEN.filter((q) => q.o === o).at(-1),
      nghi = CHUYEN.filter((q) => q !== c).map((q) => q.id);
    await p.evaluate(
      ([q, giong]) => {
        const { S, R, H5 } = trai;
        S.gap = true;
        S.mo = true;
        S.story = R.STORY.length;
        S.stage = 5;
        for (const x in S.kim) S.kim[x] = 0;
        S.order = { ...R.EXTRA[0], need: { banhbi: 60 } };
        S.stats.harvests = 9;
        S.cho = null;
        S.khu = ['ao', 'doi', 'sau', 'rung'];
        R.dungCuu(S);
        S.cu = { ten: 'Thử', cap: 40 };
        S.giua = 3;
        S.lang = { n: 0, tuan: null, khu: [], gop: {}, xem: 0 };
        /* ba chuyện cấp 8 tới 12 đã xem, lời nhờ của làng đã đọc: nhường chỗ cho bong bóng chuyện nhà */
        S.capNhan = 999;
        S.lon = { guong: { bac: 3 }, coixay: { bac: 3 }, nhakinh: { bac: 3 }, sanbong: { bac: 3 } };
        for (const [x, c] of [
          ['coixay', [-10, 6]],
          ['nhakinh', [15, 4]],
          ['sanbong', [-19, -16]],
        ])
          R.datGan(S, x, c);
        S.cuoi = { b: 11, tu: 0, gop: {} };
        S.lai = { ...(S.lai ?? {}), co: giong };
        for (const [x, c] of [
          ['vong', [12, 12]],
          ['kinhthienvan', [-12, 12]],
          ['cupvang', [6, 12]],
        ])
          R.datGan(S, x, c);
        S.tran = 1e9;
        S.xeGhe = 1e9;
        /* truyện làng xong hẳn, thư trả lời và đọc hết, tuần này đã gửi quán và mở thùng quà: làng không còn bong
           bóng nào tranh chỗ */
        {
          if (S.that) S.that.ngay += 40;
          else S.day += 40;
          const n = H5.CHANG5.length,
            d = S.that ? S.that.ngay : S.day,
            B = trai.BEP;
          S.hog = { b: n, tu: d, gop: {} };
          S.hogthu = {
            tu: d,
            m: [d, d, d],
            gui: Object.fromEntries(H5.THU.map((t) => [t.id, d])),
            doc: H5.THU.map((t) => t.id),
          };
          S.quan = { tuan: B.tuanTrai(S), mon: {} };
          S.tau = { tuan: B.tuanTrai(S), n: 1 };
          S.sv = { ngay: d, con: Object.fromEntries(trai.TL.THU.map((c) => [c.id, [30, d, 3]])) };
          /* chuyện con vật lạ cũng đã xem hết */
          if (!H5.xong5(S)) throw new Error('truyện làng chưa xong');
        }
        S.vat = { ngay: 0, nghe: q, vong: [] };
        trai.applyStage(false);
        S.t = 0.4;
      },
      [nghi, Object.keys(GIONG).slice(0, 12)],
    );
    await p.evaluate('trai.dayDu');
    await p.waitForTimeout(500);
    if (await p.evaluate(() => document.body.classList.contains('canh'))) {
      await boQua(p);
      await p.evaluate(
        ([q]) => {
          const S = trai.S;
          S.vat = { ngay: 0, nghe: q, vong: [] };
        },
        [nghi],
      );
    }
    const pin = p.locator('.pin:has(.noi)');
    await pin
      .first()
      .waitFor({ state: 'visible', timeout: 6000 })
      .catch(() => loi.push(`${k} không có bong bóng`));
    await p.screenshot({ path: `${RA}ngay-${k}-0.png` });
    const cu = await p.evaluate(() => JSON.stringify(trai.S.bag));
    await pin.first().dispatchEvent('click');
    await p
      .waitForFunction('!document.querySelector("#loi").hidden', null, { timeout: 8000 })
      .catch(() => loi.push(`${k} không ai nói`));
    await p.waitForTimeout(300);
    await p.screenshot({ path: `${RA}ngay-${k}-1.png` });
    for (let i = 0; i < 8 && (await p.evaluate(() => document.body.classList.contains('canh'))); i++) {
      await p.waitForTimeout(500);
      await p.mouse.click(w / 2, h * 0.8);
    }
    await p
      .waitForFunction('!document.body.classList.contains("canh")', null, { timeout: 25000 })
      .catch(() => loi.push(`${k} cảnh không hết`));
    await p.waitForTimeout(500);
    la(`${k} nhận quà`, cu !== (await p.evaluate(() => JSON.stringify(trai.S.bag))));
    la(
      `${k} bong bóng đã tắt`,
      !(await pin
        .first()
        .isVisible()
        .catch(() => false)),
    );
    await p.screenshot({ path: `${RA}ngay-${k}-2.png` });
    if (o === 'nha') {
      await p.click('#kimBtn');
      await p.waitForTimeout(500);
      const n = p.locator('#soChuyen');
      la(`${k} có nút sổ`, await n.count());
      if (await n.count()) {
        await n.scrollIntoViewIfNeeded();
        await n.click();
        await p.waitForTimeout(400);
        {
          const sach = p.locator('details[data-sach="Mẩu chuyện mỗi ngày"]');
          await sach.waitFor();
          if (!(await sach.evaluate((x) => x.open))) await sach.locator('summary').first().click();
        }
        await p.locator('.chuyen').nth(3).locator('summary').click();
        await p.waitForTimeout(200);
        await p.screenshot({ path: `${RA}ngay-so-${ten}.png` });
        la(`${k} đủ mẩu`, (await p.locator('.chuyen').count()) >= 60);
      }
    }
    await p.close();
  },
);
await b.close();
console.log(loi.length ? loi.join('\n') : 'sạch');
process.exit(loi.length ? 1 : 0);
