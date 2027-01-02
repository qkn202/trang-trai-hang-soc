// node dangky.mjs luat : sổ đăng ký thi Cúp Nhà (cup.js): giờ mở, ai ghi được, điểm chỉ tính khi có tên, sang tuần,
// kiểu gian, mở lại bản cũ, máy chủ viết sẵn.
// node dangky.mjs dt|pc|ngang|nho : bấm thật tối thứ Sáu: bảng tự hiện lúc 16:40, ghi tên, chọn không thi rồi đổi ý,
// tắt bảng, chưa đủ trò, sổ đóng. Ảnh: thu/out/dangky-*.jpg
// node dangky.mjs mang : ghi tên qua trang HPVN giả, máy chủ có tên ngay.
// node dangky.mjs toi : 16:40 tới đúng lúc đang chơi trò, đang xây, đang thăm bạn, đang giờ chốt điểm; lời báo sau ván.
import * as R from '../src/rules.js';
import * as C from '../src/cup.js';
import { DS } from '../src/luattro.js';
import { capTrai } from '../src/cap.js';
import { hanGhi, loiChua, loiDk } from '../src/dangky.js';
import { kiem } from '../src/kiem.js';
import { duocCup, khoNho, taoTrangTrai } from '../may-chu/trangtrai.js';
import { soGop } from '../may-chu/cupnha.js';
const kieu = process.argv[2] ?? 'luat';
let sai = 0;
const ok = (ten, d, them = '') => {
    if (!d) sai++;
    console.log(`${d ? 'ok  ' : 'SAI '} ${ten} ${d ? '' : typeof them === 'string' ? them : JSON.stringify(them)}`);
  },
  vn = (t) => Date.parse(`${t}+07:00`),
  PHUT = 60_000,
  GIO = 60 * PHUT;
/** Trại đã xong ba chương. du: Fleur đã tới ở nên đủ mười một trò; không thì còn thiếu Xếp Kệ. */
const trai = (ms, du = true) => {
  const s = R.newGame(5);
  s.gia4 = 1;
  s.story = R.STORY.length;
  s.stage = 5;
  s.cu = { cap: 40 };
  s.giua = 3;
  s.dem = { don: 300, lua: 200 };
  s.mo = true;
  s.nha = 'Gryffindor';
  s.order = { ...R.EXTRA[0] };
  for (const k in s.kim) s.kim[k] = 0;
  s.co ??= {};
  s.tro = {
    ngay: 0,
    qua: 0,
    moi: false,
    ky: [],
    rec: Object.fromEntries(
      DS.filter((id) => du || id !== 'goods_sort').map((id, i) => [id, { xong: 4 + i, diem: 0, chuoi: 1 }]),
    ),
  };
  R.vaoNhipThat(s, ms);
  s.luc = ms;
  s.capNhan = capTrai(s);
  s.cuoi = { b: du ? 1 : 0, tu: s.that.ngay, gop: {} };
  return s;
};
const chep = (s) => structuredClone(s),
  THU6 = vn('2027-01-08T16:40:00'),
  TUAN = 7 * 24 * GIO;

if (kieu === 'luat') {
  /* giờ mở sổ */
  const dang = (t) => C.soDk(vn(t)).dang;
  ok('mở đúng 16:40, 16:39 thì chưa', dang('2027-01-08T16:40:00') && !dang('2027-01-08T16:39:59'));
  ok('tới 23:50 thì đóng', dang('2027-01-08T23:49:59') && !dang('2027-01-08T23:50:00'));
  ok(
    'mở cả lúc nghỉ chốt điểm 16:40 tới 17:00, cho tuần sắp tới',
    C.soDk(THU6).khoa === '2027-W02' && C.chuKy(THU6).khoa === '2027-W02' && C.chuKy(THU6).pha !== 'thi',
  );
  let lech = 0;
  for (let t = vn('2027-01-04T00:00:00'); t < vn('2028-01-10T00:00:00'); t += 10 * PHUT) {
    const d = new Date(t + 7 * GIO),
      p = d.getUTCHours() * 60 + d.getUTCMinutes(),
      q = C.soDk(t);
    if (q.dang !== (d.getUTCDay() === 5 && p >= 1000 && p < 1430)) lech++;
    if (q.dang && q.khoa !== C.chuKy(t).khoa) lech++;
    if (!q.dang && !(q.mo > t)) lech++;
  }
  ok('cả năm 2027 chỉ mở thứ Sáu 16:40 tới 23:50, mỗi tuần một lần', lech === 0, `${lech} chỗ lệch`);

  /* ai ghi được */
  const s = trai(THU6);
  ok('đủ mười một trò thì được mời', C.ttDk(s, THU6) === 'moi' && C.nenMoi(s, THU6));
  const it = trai(THU6, false);
  ok('thiếu một trò thì không ghi được', C.ttDk(it, THU6) === 'thieu' && C.thieuTro(it) >= 1 && !C.dangKy(it, THU6));
  ok('chưa ghi tên: thắng màn không có điểm', C.ghiCup(s, 'pvz', 8, true, THU6 + GIO) === 0 && !s.cup.mon.pvz);
  ok('không thi thì thôi hỏi, vẫn đổi ý được', C.khongThi(s, THU6) && !C.nenMoi(s, THU6) && C.ttDk(s, THU6) === 'moi');
  ok('đổi ý rồi ghi tên', C.dangKy(s, THU6 + 2 * GIO) && C.daDk(s, THU6 + 2 * GIO) && s.cup.thoi === undefined);
  ok('mỗi tuần ghi một lần', !C.dangKy(s, THU6 + 3 * GIO) && s.dem.thi === 1);
  ok('có tên thì có điểm', C.ghiCup(s, 'pvz', 8, true, THU6 + 3 * GIO) > 0 && C.gopSo(s).tong > 0);
  ok('mốc vụ mùa cũng cần tên', C.ghiCup(it, 'farm', 1, true, THU6 + GIO) === 0);
  const muon = trai(THU6);
  ok(
    '23:50 là hết ghi',
    !C.dangKy(muon, vn('2027-01-08T23:50:00')) && C.ttDk(muon, vn('2027-01-09T09:00:00')) === 'dong',
  );
  ok(
    'sang tuần mới thì phải ghi lại',
    C.ttDk(s, THU6 + TUAN) === 'moi' && !s.cup.dk && C.ghiCup(s, 'pvz', 9, true, THU6 + TUAN + GIO) === 0,
  );
  {
    /* 16:00 tới 16:40: tuần cũ vừa chốt, sổ tuần mới chưa mở */
    const a = trai(THU6),
      luc = THU6 + TUAN - 30 * PHUT;
    C.dangKy(a, THU6);
    ok('trước giờ chốt vẫn là đã có tên', C.ttDk(a, luc - 20 * PHUT) === 'co');
    const q = loiDk(a, luc);
    ok(
      'đang chốt điểm thì không nói là bạn không thi',
      q.tt === 'cho' && /16:40 hôm nay/.test(q.nho) && !/không thi/.test(q.ten) && !q.nut,
      q,
    );
    const b = trai(THU6);
    ok(
      'lời ở bảng trò đổi theo sổ',
      /23:50 tối nay/.test(loiChua(b, THU6 + GIO)) &&
        /mở lúc 16:40/.test(loiChua(b, luc)) &&
        /chơi cho vui/.test(loiChua(b, THU6 + 12 * GIO)),
    );
    /* máy chủ HPVN hiện đọc ô cũ: người không thi thì ô đó không có điểm tuần */
    b.cup = { khoa: '2027-W02', mon: { farm: { dau: 1, moi: 3, thi: '', van: 3 } }, tuan: 0, xem: '' };
    const khong = C.choMayChu(b, THU6 + GIO).farmScore;
    b.cup.dk = THU6 + PHUT;
    const co = C.choMayChu(b, THU6 + GIO).farmScore;
    ok(
      'ô điểm nông trại cũ chỉ có điểm khi có tên',
      !khong.weeklyWeightedScore && !khong.weeklyMilestonesCleared && co.weeklyWeightedScore > 0,
      [khong, co],
    );
  }
  {
    /* riêng tuần 2027-W01: sổ mở từ 2/1 tới 3/1, khi tuần đã chạy từ tối 1/1 */
    ok(
      'tuần này mở từ 0 giờ 2/1 tới 23:50 Chủ nhật 3/1',
      !dang('2027-01-01T23:59:59') &&
        dang('2027-01-02T00:00:00') &&
        dang('2027-01-03T23:49:59') &&
        !dang('2027-01-03T23:50:00') &&
        C.soDk(vn('2027-01-02T09:00:00')).khoa === '2027-W01' &&
        C.soDk(vn('2027-01-03T23:50:00')).mo === THU6,
    );
    ok(
      'hạn ghi đúng ngày',
      hanGhi(vn('2027-01-02T09:00:00')) === '23:50 Chủ nhật 3/1' &&
        hanGhi(vn('2027-01-03T09:00:00')) === '23:50 tối nay' &&
        hanGhi(THU6) === '23:50 tối nay',
      hanGhi(vn('2027-01-02T09:00:00')),
    );
    const t = vn('2027-01-02T09:00:00'),
      a = trai(t),
      dau = C.ghiCup(a, 'pvz', 8, true, t);
    ok('chưa ghi tên: điểm được giữ mà chưa cộng cho Nhà', dau > 0 && C.gopNha(a, t).tong === 0 && !C.daDk(a, t));
    const khong = chep(a);
    ok('ghi tên thì điểm từ đầu tuần được cộng', C.dangKy(a, t + GIO) && C.gopNha(a, t + GIO).tong === dau);
    ok('chơi tiếp thì cộng thêm', C.ghiCup(a, 'pvz', 9, true, t + 2 * GIO) > 0 && C.gopSo(a).tong > dau);
    const sau = vn('2027-01-04T09:00:00');
    ok(
      'hết ngày 3/1 mà chưa ghi thì thôi tính',
      C.ttDk(khong, sau) === 'dong' &&
        !C.dangKy(khong, sau) &&
        C.ghiCup(khong, 'pvz', 9, true, sau) === 0 &&
        C.gopNha(khong, sau).tong === 0 &&
        /8\/1/.test(loiDk(khong, sau).nho),
      loiDk(khong, sau),
    );
    khong.cup.mon.pvz.moi = 6;
    C.soCup(khong, THU6);
    ok('không ghi tên thì không có quà tham gia tuần đó', khong.cup.tuan === 0 && !khong.cup.truoc.mon, khong.cup);

    /* máy chủ: bản lưu từ trước khi có luật này có điểm mà chưa có tên, không bị báo */
    const t0 = vn('2027-01-02T08:00:00'),
      x = trai(t0);
    C.soCup(x, t0);
    x.cup.mon.pvz = { dau: 1, moi: 3, thi: '', van: 3 };
    const y = chep(x);
    R.denGio(y, t);
    ok('điểm có sẵn mà chưa có tên thì máy chủ không báo', kiem(x, y, t0, t).ok, kiem(x, y, t0, t).loi);
    C.dangKy(y, t);
    ok('ghi tên tuần này thì sạch', kiem(x, y, t0, t + PHUT).ok, kiem(x, y, t0, t + PHUT).loi);
    const z = chep(x);
    R.denGio(z, sau);
    z.cup.dk = t;
    ok('gian: sáng thứ Hai mới thêm tên', kiem(x, z, t0, sau).loi.includes('cup-dk'));
  }
  /* máy chủ soi */
  const t0 = THU6 - 10 * PHUT,
    goc = trai(t0);
  C.soCup(goc, t0);
  const thu = (ten, lam, mong, luc = THU6 + GIO) => {
    const b = chep(goc);
    R.denGio?.(b, luc);
    lam(b, luc);
    const r = kiem(chep(goc), b, t0, luc),
      co = r.loi.includes('cup-dk');
    ok(ten, mong ? co : r.ok, r.loi.join());
  };
  thu('ghi tên đúng giờ thì sạch', (b) => C.dangKy(b, THU6 + 5 * PHUT), false);
  thu('không ghi tên thì cũng sạch', () => C.soCup(goc, t0), false);
  thu('chọn không thi thì cũng sạch', (b) => C.khongThi(b, THU6 + PHUT), false);
  thu(
    'ghi lúc 23:49, mạng chậm một tiếng vẫn nhận',
    (b) => C.dangKy(b, vn('2027-01-08T23:49:00')),
    false,
    vn('2027-01-09T00:50:00'),
  );
  const ghi = (b, dk) => {
    C.soCup(b, THU6 + PHUT);
    b.cup.dk = dk;
  };
  thu(
    'gian: có điểm mà không có tên',
    (b) => ((C.soCup(b, THU6 + GIO).mon.pvz = { dau: 5, moi: 0, thi: '', van: 1 }), 0),
    true,
  );
  thu('gian: khai giờ ghi tên trước 16:40', (b) => ghi(b, THU6 - PHUT), true);
  thu('gian: khai giờ ghi tên của tuần sau', (b) => ghi(b, THU6 + TUAN + PHUT), true);
  thu('gian: sáng thứ Bảy mới thêm tên', (b) => ghi(b, THU6 + GIO), true, vn('2027-01-09T09:00:00'));
  thu('gian: giờ ghi tên là chữ', (b) => ghi(b, 'x'), true);
  thu('gian: ghi tên nhiều tuần một lúc', (b) => (C.dangKy(b, THU6 + PHUT), (b.dem.thi = 9)), true);
  {
    const a = chep(it);
    C.soCup(a, t0);
    const b = chep(a);
    ghi(b, THU6 + PHUT);
    ok('gian: chưa mở đủ trò mà có tên', kiem(a, b, t0, THU6 + GIO).loi.includes('cup-dk'));
    const c = chep(goc);
    C.dangKy(c, THU6 + PHUT);
    const d = chep(c);
    d.cup.dk = THU6 + 2 * PHUT;
    ok('gian: sửa giờ đã ghi', kiem(c, d, THU6 + 5 * PHUT, THU6 + GIO).loi.includes('cup-dk'));
    const e = chep(c);
    delete e.cup.dk;
    ok('gian: xoá tên đã ghi', kiem(c, e, THU6 + 5 * PHUT, THU6 + GIO).loi.includes('cup-dk'));
    /* mở lại bản cũ */
    const f = chep(goc);
    C.giuTen(c, f, THU6 + GIO);
    ok('mở lại bản cũ thì tên vẫn còn', f.cup.dk === c.cup.dk && f.dem.thi === 1 && C.daDk(f, THU6 + GIO));
    const g = chep(goc);
    C.giuTen(c, g, THU6 + TUAN + GIO);
    ok('tên của tuần trước thì không mang sang', !g.cup?.dk);
  }

  /* máy chủ viết sẵn */
  let gio = t0;
  const kho = khoNho(),
    M = taoTrangTrai({
      kho,
      gio: () => gio,
      nguoi: async () => ({ ten: 'An', nha: 'Gryffindor', ban: [] }),
      goiY: async () => [],
      ghiSo: async () => {},
      bao: async () => {},
    }),
    goi = (x) =>
      JSON.stringify({
        game: 'hang-soc-2',
        v: 1,
        lastSavedAt: gio,
        level: 7,
        galleons: x.xu,
        hpvnInboxSeq: 0,
        trai: x,
      }),
    hs = (u) => kho.D.get(u),
    cuaMay = (u) => JSON.parse(hs(u).save),
    nguoi = { uid: 'an', ten: 'An', nha: 'Gryffindor' },
    gop = (u) => soGop(cuaMay(u), { ...nguoi, nghi: !duocCup(hs(u), gio) });
  for (const u of ['an', 'bi']) {
    kho.D.set(u, { save: goi(goc), nhan: gio });
    await M.xuLy(u, 'm', { op: 'load' });
  }
  gio = THU6 + 5 * PHUT;
  const a = chep(goc);
  R.denGio(a, gio);
  C.dangKy(a, gio);
  let r = await M.xuLy('an', 'm', { op: 'save', save: goi(a) });
  ok('máy chủ nhận tên', r.result && !hs('an').nghi && cuaMay('an').cupTuan.thi === true && duocCup(hs('an'), gio), r);
  ok('có tên thì có sổ góp', !!gop('an'));
  const dau = hs('an').cu?.find((x) => x.savedAt)?.savedAt;
  if (dau) {
    r = await M.xuLy('an', 'm', { op: 'restore', savedAt: dau });
    ok('mở bản dự phòng vẫn còn tên', r.result && cuaMay('an').trai.cup.dk === a.cup.dk, r);
  } else ok('có bản dự phòng để thử', false);
  const b = chep(goc);
  R.denGio(b, gio);
  C.soCup(b, gio);
  r = await M.xuLy('bi', 'm', { op: 'save', save: goi(b) });
  ok(
    'không ghi tên thì không có sổ góp, trại vẫn lưu',
    r.result && cuaMay('bi').cupTuan.thi === false && !gop('bi'),
    r,
  );
  gio = vn('2027-01-09T09:00:00');
  const c = chep(b);
  R.denGio(c, gio);
  c.cup.dk = THU6 + GIO;
  c.dem = { ...c.dem, thi: 1 };
  r = await M.xuLy('bi', 'm', { op: 'save', save: goi(c) });
  ok(
    'tên thêm muộn: mất điểm Cúp tuần này, không khoá đổi tiền',
    r.result && !hs('bi').nghi && !duocCup(hs('bi'), gio) && !gop('bi'),
    hs('bi').nghi,
  );
  ok('tuần sau lại tính bình thường', duocCup(hs('bi'), THU6 + TUAN + GIO));
  /* bản lưu hỏng của tuần cũ kẹt mạng, tới nơi lúc 16:05 thứ Sáu sau */
  gio = THU6 + TUAN - 35 * PHUT;
  const d = chep(c);
  delete d.cup.dk;
  d.cup.mon = { pvz: { dau: 5, moi: 0, thi: '', van: 1 } };
  d.cup.khoa = '2027-W02';
  hs('bi').dkSai = '';
  await M.xuLy('bi', 'm', { op: 'save', save: goi(d) });
  const tuanSai = hs('bi').dkSai;
  gio = THU6 + TUAN + 5 * PHUT;
  const e = chep(d);
  R.denGio(e, gio);
  C.dangKy(e, gio);
  r = await M.xuLy('bi', 'm', { op: 'save', save: goi(e) });
  ok(
    'bản lưu cũ tới muộn không làm hỏng tuần mới',
    r.result && tuanSai === '2027-W02' && duocCup(hs('bi'), gio) && !!gop('bi'),
    [tuanSai, hs('bi').dkSai, hs('bi').nghi],
  );
  console.log(sai ? `${sai} SAI` : 'đạt cả');
  process.exit(sai ? 1 : 0);
}

if (kieu === 'mang') {
  /* qua trang HPVN giả: 17:10 thứ Sáu 8/1, ghi tên rồi thì máy chủ phải có tên ngay, không đợi lượt lưu sau */
  process.env.LECH_NGAY = String((THU6 + 30 * PHUT - Date.now()) / 86_400_000);
  const { moTrinhDuyet: moTD, DIA: D } = await import('./trinhduyet.mjs'),
    br = await moTD(),
    c = await br.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true }),
    p = await c.newPage(),
    hong = [];
  p.on('pageerror', (e) => hong.push(String(e.stack).slice(0, 300)));
  await p.goto(D.replace('index.html', 'thu/hpvn.html') + '?mo=0');
  await p.waitForFunction('window.hpvn');
  await p.evaluate(
    (s) => {
      hpvn.chep(s);
      void hpvn.mo();
    },
    { ...trai(THU6 + 20 * PHUT), tt: { nhan: {}, moc: 0, deo: '', bm: [], cao: 0 } },
  );
  const el = p.locator('iframe').first();
  await el.waitFor();
  const f = await (await el.elementHandle()).contentFrame(),
    may = () =>
      p.evaluate(() => {
        const d = hpvn.doc(),
          s = JSON.parse(d.save);
        return { dk: s.trai.cup?.dk, thi: s.cupTuan?.thi, nghi: d.nghi, sai: d.dkSai };
      });
  await f.waitForSelector('#sheet[open] .soThi', { timeout: 40000 });
  ok('nối máy chủ: bảng mời tự hiện tối thứ Sáu', true);
  ok('chưa bấm thì máy chủ chưa có tên', !(await may()).dk);
  await f.click('[data-thi]');
  const luc = Date.now();
  let m = await may();
  while (!m.dk && Date.now() - luc < 9000) {
    await p.waitForTimeout(200);
    m = await may();
  }
  ok('máy chủ có tên trong vài giây', m.dk > 0 && m.thi === true && Date.now() - luc < 6000, m);
  ok('không bị báo sai', !m.nghi && !m.sai, m);
  ok('không có lỗi nào trên trang', !hong.length, hong);
  await br.close();
  console.log(sai ? `${sai} SAI` : 'đạt cả');
  process.exit(sai ? 1 : 0);
}

const { moTrinhDuyet, DIA, RA } = await import('./trinhduyet.mjs'),
  CO = { dt: [390, 844], pc: [1280, 800], ngang: [844, 390], nho: [360, 640], toi: [390, 844] }[kieu],
  b = await moTrinhDuyet(),
  loi = [];
/** Mở trại với đồng hồ đặt ở lúc ms. */
async function mo(ms, sua = () => {}, du = true) {
  const s = trai(ms - 60_000, du);
  s.tt = { nhan: {}, moc: 0, deo: '', bm: [], cao: 0 };
  sua(s);
  const c = await b.newContext({ viewport: { width: CO[0], height: CO[1] }, hasTouch: CO[0] < 900 }),
    p = await c.newPage();
  p.setDefaultTimeout(9000);
  p.on('pageerror', (e) => loi.push(String(e.stack).slice(0, 300)));
  p.on('console', (m) => m.type() === 'error' && loi.push(m.text().slice(0, 200)));
  await p.addInitScript(
    ([t, ms]) => {
      const g = Date.now.bind(Date),
        d = ms - g();
      window.__lech = 0;
      Date.now = () => g() + d + window.__lech;
      if (!localStorage.getItem('hang-soc-ve-tay-v2')) localStorage.setItem('hang-soc-ve-tay-v2', t);
    },
    [JSON.stringify(s), ms],
  );
  await p.goto(DIA);
  await p.waitForFunction("window.trai?.S && document.querySelector('#boot').classList.contains('gone')", null, {
    timeout: 25000,
  });
  return { p, dong: () => c.close() };
}
const chu = (p) =>
    p.evaluate(() => (document.querySelector('#sheet').open ? document.querySelector('#sheetBody').innerText : '')),
  anh = (p, n) => p.screenshot({ path: `${RA}dangky-${kieu}-${n}.jpg`, quality: 80 }),
  tat = (p) => p.evaluate(() => document.querySelector('#sheet').close()),
  cup = (p) => p.evaluate(() => structuredClone(trai.S.cup)),
  trong = (p, sel) =>
    p.evaluate((q) => {
      const r = document.querySelector(q)?.getBoundingClientRect();
      return !!r && r.left >= -1 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1 && r.height >= 40;
    }, sel);
if (kieu === 'toi') {
  const { TRO } = await import('../src/luattro.js'),
    lech = (p, ms) => p.evaluate((d) => void (window.__lech = d), ms),
    yen = (p) => p.evaluate(() => document.querySelector('#sheet').open && document.querySelector('#sheet').close()),
    /** Đợi bảng mời, gặp bảng khác thì tắt. */
    doiMoi = async (p, n = 8) => {
      for (let i = 0; i < n; i++) {
        await p.waitForTimeout(2000);
        if (/Đăng ký thi/.test(await chu(p))) return true;
        await yen(p);
      }
      return false;
    },
    vaoTro = async (p, id) => {
      await yen(p);
      await p.evaluate((i) => trai.tro.moi(i), id);
      await p.click('#sheet .go');
      await p.waitForSelector('#tro.xong');
      await p.waitForTimeout(900);
      return p.frames().find((x) => x.url().includes(`tro/${TRO[id].tep}`));
    },
    thang = async (p, f) => {
      await f.evaluate(() => __kit.win({ score: 1240, combo: 7, sao: [1, 0], stats: [['Điểm', '1.240']] }));
      await p.waitForTimeout(3000);
      return (await f.evaluate(() => document.body.innerText)).replace(/\s+/g, ' ');
    },
    /** Trang có móc vào khung trò để thắng ngay. */
    moKit = async (ms, sua) => {
      const t = await mo(ms, sua);
      await t.p.context().addInitScript(() => {
        let v;
        Object.defineProperty(window, 'HSKit', {
          configurable: true,
          get: () => v,
          set: (x) => {
            const tao = x.create;
            v = { ...x, create: (g) => (window.__kit = tao(g)) };
          },
        });
      });
      return t;
    };
  const canh = [
    async () => {
      const { p, dong } = await moKit(THU6 - 20_000),
        f = await vaoTro(p, 'blocks');
      await lech(p, 2 * PHUT);
      await p.waitForTimeout(3500);
      ok('đang chơi trò thì không chen ngang', (await chu(p)) === '', await chu(p));
      let t = await thang(p, f);
      ok('thắng lúc chốt điểm: nói chưa tính và chỉ chỗ ghi tên', /Về trại ghi tên trước 23:50/.test(t), t);
      await anh(p, 'van-chua');
      await p.click('#tro [data-k=ve]');
      ok('về trại thì bảng mời hiện', await doiMoi(p));
      ok('ghi trước 17:00 thì nói rõ từ 17:00', /từ 17:00 được cộng/.test(await chu(p)), await chu(p));
      await p.click('[data-thi]');
      await p.click('.soThi .go');
      t = await thang(p, await vaoTro(p, 'blocks'));
      ok('có tên mà chưa tới 17:00: nói đang chốt điểm', /Từ 17:00 các ván mới được tính/.test(t), t);
      await p.click('#tro [data-k=ve]');
      await p.waitForFunction("document.querySelector('#tro').hidden");
      await lech(p, 30 * PHUT);
      await p.waitForTimeout(1500);
      t = await thang(p, await vaoTro(p, 'sudoku'));
      ok('sau 17:00 thì ván được cộng điểm', /Thêm \d+ điểm Cúp cho Gryffindor/.test(t), t);
      await dong();
    },
    async () => {
      const { p, dong } = await mo(THU6 - 15_000);
      await yen(p);
      await p.click('#xay');
      await p.waitForTimeout(500);
      await lech(p, PHUT);
      await p.waitForTimeout(5000);
      ok('đang xây thì không chen ngang', !/Đăng ký thi/.test(await chu(p)));
      await p.click('#xongXay');
      ok('xây xong thì bảng mời hiện', await doiMoi(p));
      await yen(p);
      await p.waitForTimeout(4000);
      ok('đóng bảng mà chưa chọn thì chưa hỏi lại ngay', !/Đăng ký thi/.test(await chu(p)));
      await lech(p, 63 * PHUT);
      ok('một giờ sau thì hỏi lại', await doiMoi(p));
      await dong();
    },
    async () => {
      const { p, dong } = await mo(THU6 - 60_000);
      await p.waitForFunction(() => trai.S.ban);
      await yen(p);
      await p.evaluate(() => void trai.thamBan.mo());
      await p.click('#sheet [data-sang]');
      await p.waitForFunction(() => trai.khach);
      await lech(p, 2 * PHUT);
      await p.waitForTimeout(5000);
      ok('đang thăm bạn thì không chen ngang', !/Đăng ký thi/.test(await chu(p)));
      await p.evaluate(() => document.querySelector('#tham [data-ve]').click());
      await p.waitForFunction(() => !trai.khach);
      ok('về nhà thì bảng mời hiện', await doiMoi(p));
      await dong();
    },
    async () => {
      /* tuần trước có chơi, mở trại lúc 15:54 rồi để qua giờ chốt điểm */
      const { p, dong } = await mo(THU6 - 46 * PHUT, (s) => {
        s.cup = {
          khoa: '2027-W01',
          mon: { blocks: { dau: 1, moi: 6, thi: '', van: 6 } },
          tuan: 0,
          xem: '',
          dk: vn('2027-01-02T10:00:00'),
        };
      });
      await p.waitForTimeout(2500);
      await yen(p);
      await lech(p, 48 * PHUT);
      ok('bảng mời hiện sau bảng trao cúp', await doiMoi(p));
      ok('quà tham gia tuần trước vẫn có', (await cup(p)).tuan > 0, await cup(p));
      await dong();
    },
    async () => {
      /* riêng tuần 2027-W01: sáng thứ Bảy 2/1, đã có điểm từ tối thứ Sáu */
      const { p, dong } = await moKit(vn('2027-01-02T10:00:00'), (s) => {
        s.cup = { khoa: '2027-W01', mon: { blocks: { dau: 1, moi: 4, thi: '', van: 4 } }, tuan: 0, xem: '2026-W53' };
      });
      ok('sáng thứ Bảy 2/1 bảng mời tự hiện', await doiMoi(p));
      const t = await chu(p);
      ok(
        'bảng nói đúng hạn Chủ nhật và giữ điểm từ đầu tuần',
        /23:50 Chủ nhật 3\/1/.test(t) && /từ đầu tuần được giữ/.test(t) && /17:00 1\/1 tới 16:00 8\/1/.test(t),
        t,
      );
      await p.waitForTimeout(500);
      await anh(p, 'rieng');
      await yen(p);
      const van = await thang(p, await vaoTro(p, 'sudoku'));
      ok('chưa ghi tên: ván được giữ điểm', /Ván này được giữ điểm/.test(van) && /Chủ nhật 3\/1/.test(van), van);
      await anh(p, 'rieng-van');
      await p.click('#tro [data-k=ve]');
      await p.waitForFunction("document.querySelector('#tro').hidden");
      await yen(p);
      await p.evaluate(() => trai.xemCup());
      await p.click('button.hangDk');
      await p.click('[data-thi]');
      await p.click('.soThi .go');
      await p.evaluate(() => trai.xemCup());
      await p.waitForSelector('.hangDk.dk-co');
      await p.waitForTimeout(400);
      await anh(p, 'rieng-cup');
      ok(
        'ghi tên xong thì điểm từ đầu tuần đã cộng',
        /Tuần này bạn góp (?!0 )[\d.]+ điểm/.test(await chu(p)),
        await chu(p),
      );
      await dong();
    },
  ];
  for (let i = 0; i < canh.length; i += 2)
    await Promise.all(
      canh.slice(i, i + 2).map((f) => f().catch((e) => ok('chạy hết kịch bản', false, String(e).slice(0, 400)))),
    );
  ok('không có lỗi nào trên trang', !loi.length, loi.slice(0, 3));
  await b.close();
  console.log(sai ? `${sai} SAI` : 'đạt cả');
  process.exit(sai ? 1 : 0);
}
/* bốn cảnh chạy song song, mỗi cảnh một trang riêng */
await Promise.all([
  (async () => {
    const { p, dong } = await mo(THU6 - 9000);
    await p.waitForTimeout(3500);
    ok('trước 16:40 thì chưa mời', !/Đăng ký thi/.test(await chu(p)));
    await p.waitForSelector('#sheet[open] .soThi', { timeout: 20000 });
    ok('tới 16:40 thì bảng tự hiện', /Nhà Gryffindor/.test(await chu(p)) && /23:50/.test(await chu(p)));
    await p.waitForTimeout(500);
    await anh(p, 'moi');
    ok('nút ghi tên nằm trong màn hình', await trong(p, '[data-thi]'));
    await p.click('[data-thi]');
    await p.waitForTimeout(500);
    await anh(p, 'xong');
    ok('bấm là có tên', !!(await cup(p)).dk && /Đã có tên trong sổ/.test(await chu(p)));
    await p.click('.soThi .go');
    await p.evaluate(() => trai.xemCup());
    await p.waitForSelector('.hangDk.dk-co');
    await p.waitForTimeout(300);
    await anh(p, 'bangcup');
    ok('bảng Cúp ghi đã có tên', /đã ghi tên/.test(await p.textContent('.hangDk')));
    await tat(p);
    await p.reload();
    await p.waitForFunction("window.trai?.S && document.querySelector('#boot').classList.contains('gone')");
    await p.waitForTimeout(6000);
    ok('tải lại trang vẫn có tên, không hỏi nữa', !!(await cup(p)).dk && !/Đăng ký thi/.test(await chu(p)));
    await dong();
  })(),
  (async () => {
    const { p, dong } = await mo(THU6 + 2 * GIO);
    await p.waitForSelector('#sheet[open] .soThi', { timeout: 20000 });
    await p.click('[data-thoi]');
    ok('chọn chơi thôi: không có tên', !(await cup(p)).dk && (await cup(p)).thoi === 1);
    await p.click('.soThi .go');
    await p.waitForTimeout(5000);
    ok('không hỏi lại', (await chu(p)) === '', await chu(p));
    await p.evaluate(() => trai.soTrai.mo('nay'));
    await p.waitForTimeout(400);
    ok('Hôm nay vẫn có hàng để đổi ý', /Đăng ký thi Cúp Nhà/.test(await chu(p)));
    await tat(p);
    await p.evaluate(() => trai.xemCup());
    await p.click('button.hangDk');
    await p.waitForSelector('[data-thi]');
    await p.click('[data-thi]');
    ok('đổi ý qua bảng Cúp thì có tên', !!(await cup(p)).dk);
    await dong();
  })(),
  (async () => {
    const { p, dong } = await mo(THU6 + GIO, () => {}, false);
    await p.waitForTimeout(7000);
    ok('chưa đủ trò thì không mời', !/Đăng ký thi/.test(await chu(p)));
    await tat(p).catch(() => {});
    await p.evaluate(() => trai.xemCup());
    await p.waitForSelector('.hangDk.dk-thieu');
    ok(
      'bảng Cúp nói còn thiếu trò',
      /Còn thiếu 1 trò/.test(await p.textContent('.hangDk')),
      await p.textContent('.hangDk'),
    );
    await dong();
  })(),
  (async () => {
    const { p, dong } = await mo(vn('2027-01-08T23:40:00'));
    await p.waitForSelector('#sheet[open] .soThi', { timeout: 20000 });
    await p.evaluate(() => (window.__lech = 15 * 60_000));
    await p.click('[data-thi]');
    ok('để bảng mở quá 23:50 thì báo sổ đóng', !(await cup(p)).dk && /vừa đóng/.test(await chu(p)), await chu(p));
    await p.click('.soThi .go');
    await p.evaluate(() => trai.xemCup());
    await p.waitForSelector('.hangDk.dk-dong');
    await p.waitForTimeout(300);
    await anh(p, 'dong');
    const d = await p.evaluate(() => {
      document.querySelector('#sheet').close();
      return document.querySelectorAll('button.hangDk').length;
    });
    ok('sổ đóng thì không còn nút ghi', d === 0);
    await dong();
  })(),
]);
ok('không có lỗi nào trên trang', !loi.length, loi.slice(0, 3));
await b.close();
console.log(sai ? `${sai} SAI` : 'đạt cả');
process.exit(sai ? 1 : 0);
