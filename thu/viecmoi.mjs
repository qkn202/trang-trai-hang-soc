// node viecmoi.mjs : luật của Đợt 11. Lò xếp nhiều mẻ, vun gốc, gặt sạch, lời nhờ mỗi sáng, sạp làng, tuyết, bảng Hôm
// nay, hầm bác Hagrid, tiền mua luống.
import * as R from '../src/rules.js';
import * as K from '../src/cap.js';
import * as T from '../src/luattro.js';
import * as X from '../src/kiem.js';
import { VIEC, homNay, mucTieu, nhanHomNay, soXong } from '../src/homnay.js';
const D = 864e5,
  G = 36e5,
  T0 = Date.UTC(2026, 11, 26, 3),
  hong = [],
  la = (t, ok, them = '') => {
    console.log(ok ? 'ok  ' : 'SAI ', t, ok ? '' : typeof them === 'string' ? them : JSON.stringify(them));
    if (!ok) hong.push(t);
  },
  sao = (s) => structuredClone(s);
let hat = 11;
const ngau = () => (hat = (hat * 16807) % 2147483647) / 2147483647,
  tron = (o) => JSON.stringify(o, (k, v) => (typeof v === 'number' ? Math.round(v * 1e6) / 1e6 : v));
/** Trại vừa xong chương một, chạy giờ thật. het: đã xong hết truyện. */
function trai(het = true, h = 7) {
  const s = R.newGame(h);
  s.gap = true;
  while (s.story < R.CHUONG1) {
    const o = s.order;
    for (const [k, n] of Object.entries(o.need ?? {})) s.bag[k] += n;
    if (o.viec) s.viec = o.viec[1];
    R.deliver(s);
  }
  R.vaoNhipThat(s, T0);
  if (het)
    while (s.story < R.STORY.length) {
      const o = s.order;
      for (const [k, n] of Object.entries(o.need ?? {})) s.bag[k] += n;
      if (o.viec) s.viec = o.viec[1];
      R.deliver(s);
    }
  for (const k in s.bag) if (k === 'phan' || R.coMon(s, k)) s.bag[k] = 30;
  return s;
}
const toiMua = (s, v) => {
  let n = s.that.ngay;
  while (R.vuThat(n) !== v) n++;
  R.denGio(s, s.luc + (n - s.that.ngay) * D);
  return s;
};

{
  /* lò: tính một lần hay nhiều lần, xếp mẻ nào trước mẻ nào sau, đều ra cùng kết quả */
  let sai = 0;
  for (let v = 0; v < 120; v++) {
    const a = trai(true, v + 1);
    a.mill = ngau() < 0.5;
    for (const o of ['oven', 'vac']) {
      const M = Object.keys(R.RECIPES).filter((k) => (R.RECIPES[k].o ?? 'oven') === o);
      while (ngau() < 0.8 && R.bake(a, M[Math.floor(ngau() * M.length)]));
    }
    const b = sao(a),
      het = T0 + ngau() * 9 * G;
    let t = T0;
    R.denGio(a, het);
    while (t < het) {
      t = Math.min(het, t + ngau() * 40 * 6e4);
      R.denGio(b, t);
    }
    if (tron([a.oven, a.vac]) !== tron([b.oven, b.vac])) sai++;
  }
  la('120 trại xếp mẻ ngẫu nhiên: tính một lần bằng tính nhiều lần', sai === 0, `${sai} khác`);
  const s = trai();
  let n = 0;
  while (R.bake(s, 'banh')) n++;
  la('lò giữ đúng số mẻ', n === R.choLo(s, 'oven') && n >= 3, String(n));
  const lau = R.conHet(s, 'oven'),
    b0 = s.bag.banh;
  const x = sao(s);
  R.denGio(x, T0 + lau * 1000 - 3000);
  la('chưa tới giờ thì mẻ cuối chưa chín', R.daXong(x).length === n - 1);
  R.denGio(s, T0 + lau * 1000 + 1000);
  la('đúng giờ báo thì chín đủ', R.daXong(s).length === n && !s.oven.kind);
  R.takeBread(s);
  la('lấy một lượt được hết', s.bag.banh === b0 + n * (1 + R.bac(s, 'lo')) && !R.daXong(s).length);
  const c = R.newGame(3);
  c.bag.lua = 20;
  R.bake(c, 'banh');
  la('chương một chỉ một mẻ', !R.bake(c, 'banh'));
}
{
  /* vun gốc */
  const s = toiMua(trai(), 1),
    p = s.plots[0];
  Object.assign(p, { crop: 'lua', g: 0.1, wet: 1, vun: 0, soil: 2 });
  la('vun được lúc cây non', R.vunGoc(s, 0) && Math.abs(p.g - 0.2) < 1e-9);
  la('không vun liền hai lần', !R.vunGoc(s, 0));
  p.g = 0.6;
  la('cây lớn nửa chừng vun thêm được một lần', R.vunGoc(s, 0) && !R.vunGoc(s, 0));
  Object.assign(p, { g: 0.1, vun: 0, wet: 0 });
  la('đất khô thì không vun', !R.vunGoc(s, 0));
  Object.assign(p, { g: 0.95, vun: 0, wet: 1 });
  R.vunGoc(s, 0);
  la('vun không vượt quá chín', p.g === 1);
  R.harvest(s, 0);
  R.sow(s, 0, 'lua');
  p.wet = 1;
  la('vụ sau vun lại được', R.vunGoc(s, 0));
  const c = R.newGame(4);
  Object.assign(c.plots[0], { crop: 'lua', g: 0.2, wet: 1 });
  la('chương một không có vun gốc', !R.canVun(c, 0));
}
{
  /* gặt sạch: nặng cân hơn, không ra thêm bó nào */
  const gat = (kheo) => {
    let can = 0,
      n = 0;
    for (let h = 1; h <= 60; h++) {
      const s = trai(true, h);
      Object.assign(s.plots[0], { crop: 'lua', g: 1, wet: 1, soil: 2, nuoc: 1 });
      const r = R.harvest(s, 0, kheo);
      n += r.n;
      can += r.can?.g ?? r.can?.nang ?? Object.values(r.can ?? {}).find((v) => typeof v === 'number' && v > 50) ?? 0;
    }
    return [n, can];
  };
  const [a, b] = [gat(0), gat(1)];
  la('gặt sạch không ra thêm hàng', a[0] === b[0], [a, b]);
  la('gặt sạch thì nặng cân hơn', b[1] > a[1], [a, b]);
}
{
  /* lời nhờ mỗi sáng */
  const s = trai();
  R.sangNay(s);
  const g = s.sang;
  la('sáng nào cũng có đơn lớn và đơn đổi đồ', !!g.lon && !!g.qua);
  la('đơn đổi đồ không có Sickle', g.qua.xu === 0 && (g.qua.tra.phan > 0 || g.qua.tra.mon[1] > 0));
  const don = R.soNgay(s).don;
  for (const [k, n] of Object.entries(g.lon.need)) s.bag[k] = n;
  const co = s.co[g.lon.tang[0]] ?? 0,
    x0 = s.xu,
    r = R.giaoSang(s, 'lon');
  la(
    'giao đơn lớn: có tiền, có quà, không chiếm chỗ đơn gấp đôi',
    r && s.xu === x0 + r.xu && s.co[r.o.tang[0]] === co + r.o.tang[1] && R.soNgay(s).don === don && !s.sang.lon,
  );
  la('không giao được lần hai', !R.giaoSang(s, 'lon'));
  const t = trai(true, 21);
  R.sangNay(t);
  const say = t.sang.lon.say;
  R.denGio(t, T0 + D);
  la('hôm sau đơn lớn còn đó', t.sang.lon.say === say);
  R.denGio(t, T0 + 2 * D);
  la('hết hẹn thì có đơn khác', t.sang.lon.say !== say && t.sang.lon.den > t.that.ngay);
  const u = trai(true, 5);
  let nho = 0;
  for (let i = 0; i < 40; i++)
    for (let k = 0; k < u.cho.length; k++) {
      for (const [a, n] of Object.entries(u.cho[k].need)) u.bag[a] = Math.max(u.bag[a], n);
      if (u.cho[k].nho) nho++;
      R.giaoCho(u, k);
    }
  la('đơn nhỏ có hạn mỗi ngày', nho <= R.NHO_NGAY + 1, String(nho));
  let xa = trai(true, 9),
    ds = new Set();
  for (let i = 0; i < 9 && R.doiDon(xa, -1); i++) ds.add(xa.order.say);
  la('đơn chính đổi được, có giới hạn', ds.size >= 1 && ds.size < 9, String(ds.size));
  la('còn truyện thì không đổi được việc chính', !R.doiDuoc(trai(false), -1));
}
{
  /* sạp làng */
  const s = toiMua(trai(), 2);
  s.bag.lua = 500;
  const q = [];
  let n = 0;
  while (s.bag.lua > 0 && n++ < 60) q.push(...R.gopSap(s, 'lua', 10).qua);
  la('sạp trả đủ mốc, mỗi mốc một lần', q.length === R.SAP.length && s.hoi.moc === R.SAP.length, q);
  const x = s.xu;
  s.bag.lua = 50;
  R.gopSap(s, 'lua', 50);
  la('sạp không trả Sickle', s.xu === x);
  R.denGio(s, s.luc + 7 * D);
  la('mùa sau sạp mở lại từ đầu', R.sapNay(s).n === 0);
  s.bag.lua = 100;
  la(
    'hàng dư chừa phần đơn, giỏ hội và vật nuôi',
    Object.fromEntries(R.thua(s)).lua <= 94 - (R.hoiNay(s).need.lua ?? 0) - (s.order.need?.lua ?? 0),
  );
}
{
  /* tuyết */
  const s = toiMua(trai(), 3);
  let mon = null;
  for (let d = 0; d < 4; d++) {
    const Q = R.tuyetNay(s);
    if (Q.cho.length !== R.DONG_TUYET) hong.push('thiếu đống tuyết');
    const L = Q.cho.map((_, q) => R.quetTuyet(s, q));
    mon ??= L.at(-1).mon;
    la(
      `ngày ${d + 1}: người tuyết cao ${Math.min(3, d + 1)} phần`,
      s.tuyet.cao === Math.min(3, d + 1) && !R.quetTuyet(s, 0),
    );
    R.denGio(s, s.luc + D);
  }
  la('xong người tuyết thì có quà, đổi được khăn', mon === 'den' && R.doiKhan(s) && s.tuyet.khan === 1);
  toiMua(s, 0);
  la('hết Đông thì tuyết tan', R.tuyetNay(s) === null && !s.tuyet);
  la('mùa khác không có tuyết', R.conTuyet(toiMua(trai(), 1)) === 0);
}
{
  /* Hôm nay: đủ mọi mùa đều có ba việc làm được, danh sách không nhảy trong ngày, quà nhận một lần */
  const it = new Set();
  let thieu = 0;
  for (let d = 0; d < 60; d++) {
    const s = trai(true, d + 1);
    R.denGio(s, T0 + d * D);
    const h = homNay(s);
    h.L.forEach((k) => it.add(k));
    if (
      h.L.length !== 3 ||
      h.L.some((k) => !VIEC[k] || !VIEC[k].ten(s) || /undefined|NaN/.test(VIEC[k].ten(s) + VIEC[k].nho(s)))
    )
      thieu++;
    const m = mucTieu(s);
    if (!m || /undefined|NaN/.test(JSON.stringify(m))) thieu++;
  }
  la('60 ngày đều đủ ba việc và một mục tiêu', thieu === 0, `${thieu} ngày thiếu`);
  la('việc thay đổi theo ngày', it.size >= 6, [...it]);
  const s = trai();
  const L = homNay(s).L.join();
  for (const k in VIEC) VIEC[k].xong(s);
  s.sang.lon = null;
  s.sang.qua = null;
  la('danh sách giữ nguyên trong ngày', homNay(s).L.join() === L);
  const p = s.bag.phan,
    h = homNay(s);
  la('chưa đủ thì chưa có quà', soXong(s) === h.L.length || !nhanHomNay(s));
  h.L = ['lon', 'qua', 'lon'];
  la('đủ thì nhận đúng một lần', s.bag.phan >= R.DU_PHAN && nhanHomNay(s) && !nhanHomNay(s) && s.bag.phan === p);
  la('chương một chưa có bảng này', homNay(R.newGame(2)) === null);
}
{
  /* lỗi đã sửa: mùa đông chương một, đơn truyện đòi thứ không trồng được */
  const s = R.newGame(6);
  s.gap = true;
  while (s.order.id !== 'ron') {
    const o = s.order;
    for (const [k, n] of Object.entries(o.need ?? {})) s.bag[k] += n;
    if (o.viec) s.viec = o.viec[1];
    R.deliver(s);
  }
  R.jumpToSeason(s, 3);
  for (const k in s.bag) s.bag[k] = 0;
  s.plots.forEach((p) => {
    p.crop = null;
  });
  s.order = { ...s.order, need: { bi: 3, dau: 2 } };
  const h = R.xinHam(s);
  la('hầm bác Hagrid cho vừa đủ hàng', h && s.bag.bi === 3 && s.bag.dau === 2, h);
  la('mỗi việc chỉ xin một lần', !R.xinHam(s));
}
{
  /* lỗi đã sửa: bán luống mua với giá nào thì không bị nghi gian lận; ván dở được giữ lại */
  const s = trai();
  s.xu = 90_000;
  s.luc = T0;
  const a = sao(s);
  let i = 0;
  for (let j = 0; j < 14 && i < 3; j++)
    for (let x = -12; x < 12 && i < 3; x++)
      if (R.canPut(s, 'luong', { i: x, j, r: 0 }) && R.buyItem(s, 'luong', { i: x, j, r: 0 })) i++;
  R.denGio(s, T0 + 6e4);
  la('mua ba luống: máy chủ không nghi', X.kiem(a, s, T0, T0 + 6e4).ok, X.kiem(a, s, T0, T0 + 6e4).loi);
  const id = T.DS[0];
  la('giữ được ván dở', T.giuVan(s, id, { man: 1, d: 'a1.b2', ms: 4000 }) && T.recCua(s, id).do.d === 'a1.b2');
  la('ván dở sai khuôn thì bỏ', !T.giuVan(s, id, { man: 1, d: '<b>', ms: 1 }));
  la('cấp trại tính cả việc mới', K.capTrai(s) >= 1);
}
console.log(hong.length ? `HỎNG ${hong.length}: ${hong.join('; ')}` : 'đạt cả');
process.exit(hong.length ? 1 : 0);
