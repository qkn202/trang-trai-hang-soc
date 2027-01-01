// node gio.mjs : luật thời gian. Tính một lần hay tính nhiều lần phải ra cùng một trại; vắng mặt, đổi mùa, giờ lùi,
// sương giá.
import * as R from '../src/rules.js';
const G = 36e5,
  D = 24 * G,
  T0 = Date.UTC(2026, 11, 24, 3),
  loi = [];
const xem = (ten, dung, them = '') => {
  console.log(dung ? 'ok  ' : 'SAI ', ten, them);
  if (!dung) loi.push(ten);
};
const lam = (o = {}) => {
  const s = R.newGame(7);
  s.story = R.STORY.length;
  s.order = { need: { lua: 4 }, xu: 1, say: '' };
  R.vaoNhipThat(s, T0);
  s.plots.forEach((p) => Object.assign(p, { crop: null, g: 0, wet: 0 }));
  return Object.assign(s, o);
};
const sao = (s) => structuredClone(s),
  gan = (a, b, e = 1e-6) =>
    JSON.stringify(a, (k, v) => (typeof v === 'number' ? Math.round(v / e) * e : v)) ===
    JSON.stringify(b, (k, v) => (typeof v === 'number' ? Math.round(v / e) * e : v));
const trong = (s, i, c, w = 1) => Object.assign(s.plots[i], { crop: c, g: 0.001, wet: w });
{
  // chia nhỏ tuỳ ý vẫn ra cùng kết quả
  let sai = 0,
    r = 5;
  const ngau = () => (r = (r * 16807) % 2147483647) / 2147483647;
  for (let v = 0; v < 200; v++) {
    const a = lam();
    ['lua', 'dau', 'bi', 'bi', 'dau', 'lua'].forEach((c, i) => {
      if (ngau() < 0.8) trong(a, i, c, ngau());
    });
    a.cow.food = ngau();
    a.oven = { kind: 'banhbi', p: ngau(), ready: null };
    a.mill = ngau() < 0.5;
    const b = sao(a),
      het = T0 + ngau() * 6 * D;
    const ea = R.denGio(a, het);
    let t = T0,
      eb = [];
    while (t < het) {
      t = Math.min(het, t + ngau() * ngau() * 9 * G);
      eb.push(...R.denGio(b, t));
    }
    const kho = (e) =>
      e
        .map((x) => JSON.stringify(x))
        .sort()
        .join();
    if (!gan(a, b) || kho(ea) !== kho(eb)) sai++;
  }
  xem('200 trại ngẫu nhiên: tính một lần bằng tính nhiều lần', sai === 0, `${sai} khác`);
}
{
  const s = lam(),
    P = (c, w) => {
      trong(s, 0, c, w);
      return R.doDai(R.conLai(s, 0));
    };
  for (const vu of [0, 1, 2, 3]) {
    let n = s.that.ngay;
    while (R.vuThat(n) !== vu) n++;
    s.that.ngay = n;
    s.weather = 'nang';
    console.log(
      '     ',
      R.SEASONS[vu].vi.padEnd(5),
      ['lua', 'dau', 'bi'].map((c) => `${R.CROPS[c].vi}: tưới một lần ${P(c, 1)}, không tưới ${P(c, 0)}`).join(' | '),
    );
  }
}
{
  const s = lam();
  trong(s, 0, 'bi');
  s.weather = 'nang';
  const du = R.conLai(s, 0),
    a = sao(s);
  R.denGio(a, T0 + du * 1000 - 2000);
  const b = sao(s);
  R.denGio(b, T0 + du * 1000 + 2000);
  xem('số giờ còn lại báo đúng lúc chín', a.plots[0].g < 1 && b.plots[0].g === 1);
}
{
  const s = lam();
  trong(s, 0, 'lua');
  const e = R.denGio(s, T0 - 3 * D);
  xem('giờ lùi: không lớn, không âm', s.plots[0].g === 0.001 && !e.length && s.luc === T0 - 3 * D);
}
{
  const a = lam(),
    b = lam();
  b.seed = 999;
  const ea = R.denGio(a, T0 + 30 * D);
  R.denGio(b, T0 + 30 * D);
  xem(
    'hai người chơi khác nhau: cùng mùa, cùng trời',
    a.weather === b.weather && a.next === b.next && R.vuCua(a) === R.vuCua(b),
  );
  xem(
    '30 ngày qua đủ 30 lần sang ngày',
    ea.filter((x) => x.k === 'day').length === 30 && a.day === 31,
    `ngày ${a.day}`,
  );
  xem('mỗi tuần đổi mùa một lần', [4, 5].includes(ea.filter((x) => x.newSeason).length));
}
{
  const mua = new Set(),
    trd = {};
  for (let d = R.ngayThat(T0); d < R.ngayThat(T0) + 2800; d++) {
    const v = R.vuThat(d),
      w = R.troiThat(d);
    (trd[v] ??= {})[w] = (trd[v][w] ?? 0) + 1;
    mua.add(v);
  }
  console.log('      trời trong 100 vòng mùa:', JSON.stringify(trd));
  xem('sương giá chỉ có ở mùa thu', !trd[0].suong && !trd[1].suong && !trd[3].suong && trd[2].suong > 100);
}
{
  const T = (h, m) => Date.UTC(2026, 11, 24, h - 7, m);
  xem('0 giờ Việt Nam mới sang ngày', R.ngayThat(T(23, 59)) + 1 === R.ngayThat(T(24, 0)));
  xem(
    'thứ Bảy đổi mùa',
    R.vuThat(R.ngayThat(Date.UTC(2026, 11, 25, 16))) !== R.vuThat(R.ngayThat(Date.UTC(2026, 11, 25, 18))),
  );
}
{
  const s = lam();
  let n = s.that.ngay;
  while (R.troiThat(n + 1) !== 'suong') n++;
  s.that.ngay = n;
  s.weather = R.troiThat(n);
  s.next = 'suong';
  s.luc = (n + 1) * D - 7 * G - 6e4;
  s.do = s.do.filter((o) => o.k !== 'den');
  trong(s, 0, 'dau');
  trong(s, 1, 'lua');
  const e = R.denGio(s, s.luc + 12e4);
  xem(
    'sương giá lúc nửa đêm: đậu héo, lúa không',
    s.plots[0].hurt && !s.plots[1].hurt && e.some((x) => x.k === 'frost' && x.hit === 1),
  );
}
{
  const s = lam();
  trong(s, 0, 'bi');
  const t = performance.now();
  R.denGio(s, T0 + 2000 * D);
  xem(
    'vắng hơn 5 năm vẫn mở nhanh',
    performance.now() - t < 60 && s.plots[0].g === 1 && s.that.ngay === R.ngayThat(T0 + 2000 * D),
    `${(performance.now() - t).toFixed(1)} ms, ngày ${s.day}`,
  );
}
{
  const s = R.newGame(7);
  s.luc = T0;
  const d = s.day,
    t = s.t;
  trong(s, 2, 'dau');
  s.oven = { kind: 'banh', p: 0, ready: null };
  R.denGio(s, T0 + 8 * G);
  xem(
    'chương một: vắng 8 giờ thì cây chín, bánh chín, ngày đứng yên',
    s.plots[2].g === 1 && s.oven.ready === 'banh' && s.day === d && s.t === t,
  );
}
{
  const s = R.newGame(7);
  let gio = 0;
  Object.assign(s.plots[2], { crop: 'lua', g: 0.001, wet: 1 });
  s.weather = s.next = 'mua';
  while (s.plots[2].g < 1) {
    R.tick(s, 1 / 30);
    gio += 1 / 30;
  }
  xem(
    'nhịp nhanh, trại mới chờ một nửa: lúa mùa Hạ đủ nước chín sau 90/1,35/2 giây',
    Math.abs(gio - ((90 * 0.999) / 1.35) * R.CHO_MOI) < 0.1,
    gio.toFixed(2),
  );
}
{
  /* trại mới chờ một nửa, mở đủ mười một trò thì về giờ gốc (chủ game quyết 2026-12-29, trả về như cũ 2027-01-01) */
  const s = R.newGame(7),
    N = R.nhip(s),
    G = R.NHIP.nhanh;
  xem(
    'trại mới: cây, bò, gà, cừu, táo, lò đều còn một nửa',
    R.choNhanh(s) &&
      ['bo', 'ga', 'cuu', 'tao'].every((k) => N[k] === G[k] / 2) &&
      Object.keys(G.cay).every((k) => N.cay[k] === G.cay[k] / 2) &&
      Object.keys(G.lo).every((k) => N.lo[k] === G.lo[k] / 2),
  );
  xem('độ khô của đất trống giữ nguyên', N.kho === G.kho && N.khoHa === G.khoHa);
  s.story = R.STORY.length;
  for (const k in s.kim) s.kim[k] = 0;
  s.that = { ngay: 1, lech: 0 };
  const T = R.NHIP.that,
    truoc = R.nhip(s);
  s.cuoi = { b: 1, tu: 1, gop: {} };
  const sau = R.nhip(s);
  xem(
    'còn thiếu một trò thì vẫn một nửa, mở đủ thì về giờ gốc',
    truoc.cay.bi === T.cay.bi / 2 && sau === T && !R.choNhanh(s),
  );
  const P = (o) =>
    Object.values(o)
      .map((v) => v / 60)
      .join();
  xem(
    'giờ gốc: lúa 3, đậu 30 phút, bí 4 giờ, mận 90, kèn 10, củ nhảy 180, dâu 30 phút, sâm 8 giờ; bò 30, gà 15, cừu 120, táo 45; lò 5 15 12 8 12 20 30 phút',
    P(T.cay) === '3,30,240,90,10,180,30,480' &&
      P({ b: T.bo, g: T.ga, c: T.cuu, t: T.tao }) === '30,15,120,45' &&
      P(T.lo) === '5,15,12,8,12,20,30' &&
      T.kho === 3600 &&
      T.khoHa === 2820 &&
      T.uong === 0.85,
    `${P(T.cay)} | ${P(T.lo)}`,
  );
  xem(
    'mức được cả nhà giúp: cây 4 phút, mẻ và thú 75 giây, đơn nhiều mẻ 5 phút',
    R.GIUP_CAY === 240 && R.GIUP_LO === 75 && R.GIUP_THU === 75 && R.GIUP_ME === 300,
  );
  const d = R.newGame(7),
    dau = JSON.stringify(d);
  R.nhip(d);
  xem('xem nhịp không đổi gì trong trại', JSON.stringify(d) === dau);
}
{
  /* mùa đông cây vẫn lớn, ở cả hai nhịp */
  const s = R.newGame(7);
  R.jumpToSeason(s, 3);
  s.plots.forEach((p) => Object.assign(p, { crop: null, g: 0, wet: 1 }));
  xem(
    'mùa đông gieo được mọi giống, lớn bằng 70% lúc thường',
    ['lua', 'dau', 'bi'].every((c, i) => R.sow(s, i, c) && R.tocMua(s, s.plots[i]) === 0.7),
  );
  for (let i = 0; i < 100; i++) R.tick(s, 0.1);
  xem('đậu, bí lớn lên trong tuyết', s.plots[1].g > 0.05 && s.plots[2].g > 0.03);
  const h = R.newGame(7);
  h.story = 10;
  h.order = R.STORY[10];
  R.jumpToSeason(h, 3);
  h.plots.forEach((p) => {
    p.crop = null;
  });
  xem(
    'bác Hagrid vẫn mở hầm cho mượn bí, đậu khi đơn truyện cần',
    R.hangHam(h)?.bi === 3 && !R.hangHam(h).lua,
    JSON.stringify(R.hangHam(h)),
  );
}
{
  /* ngủ chỉ từ chập tối; ở trong một trò thì cây lớn mà ngày đứng yên */
  const s = R.newGame(7);
  xem(
    'buổi sáng chưa ngủ được, chập tối thì được',
    !R.nguDuoc(s) &&
      R.conNgu(s) > 25 &&
      R.nguDuoc({ ...s, t: R.NGU_TU }) &&
      !R.nguDuoc({ ...s, t: 0.9, that: { ngay: 1, lech: 0 } }),
  );
  const a = R.newGame(7),
    g0 = a.plots[2].g;
  a.plots[2].wet = 1;
  const ev = [];
  for (let i = 0; i < 1200; i++) ev.push(...R.troiTiep(a, 0.1));
  xem(
    'chơi trò hai phút: đậu chín, vẫn ngày cũ',
    a.plots[2].g === 1 && g0 < 1 && a.day === 1 && a.t === s.t && ev.some((e) => e.k === 'ripe'),
  );
}
{
  /* đồng hồ của cây không nhảy ngược */
  const s = R.newGame(7);
  s.weather = s.next = 'nang';
  s.plots[2].wet = 1;
  const du = R.conTuoi(s, 2);
  s.plots[2].wet = 0;
  xem(
    'đất vừa khô: số giờ nếu tưới ngay giữ nguyên, để vậy thì gấp đôi',
    R.conTuoi(s, 2) === du && Math.abs(R.conLai(s, 2) - 2 * du) < 1e-6,
  );
  let sai = 0;
  for (const that of [0, 1])
    for (const c of ['lua', 'dau', 'bi']) {
      const q = lam();
      if (!that) {
        delete q.that;
        q.t = 0.1;
      }
      trong(q, 0, c);
      q.weather = 'mua';
      q.next = 'nang';
      if (that) q.luc = (q.that.ngay + 1) * D - 7 * G - 20 * 60e3;
      const con = R.conLai(q, 0),
        m = sao(q);
      if (con > (that ? (5 * G) / 1000 : 170)) continue;
      if (that) {
        m.next = 'nang';
        R.denGio(m, m.luc + con * 1000 - 3000);
        if (m.plots[0].g >= 1) sai++;
        R.denGio(m, m.luc + 6000);
      } else {
        for (let i = 0; i < (con - 0.5) * 20; i++) R.tick(m, 0.05);
        if (m.plots[0].g >= 1) sai++;
        for (let i = 0; i < 20; i++) R.tick(m, 0.05);
      }
      if (m.plots[0].g < 1 && R.vuCua(m) === R.vuCua(q)) sai++;
    }
  xem('đang mưa mà mai nắng: số giờ còn lại vẫn đúng', sai === 0, `${sai} sai`);
}
{
  const s = R.newGame(7);
  xem(
    'trại mới có 2 bao phân, đơn thứ hai tặng thêm 2',
    s.bag.phan === 2 &&
      (() => {
        s.bag.lua = 9;
        R.deliver(s);
        s.bag.banh = s.bag.dau = 9;
        const p = s.bag.phan,
          r = R.deliver(s);
        return r.phan === 2 && s.bag.phan === p + 2;
      })(),
  );
  xem(
    'đất nghèo thì báo trước, trừ đậu và củ nhảy',
    R.datYeu({ soil: 1 }, 'lua') &&
      R.datYeu({ soil: 0 }, 'bi') &&
      !R.datYeu({ soil: 1 }, 'dau') &&
      !R.datYeu({ soil: 1 }, 'nhay') &&
      !R.datYeu({ soil: 2 }, 'lua'),
  );
}
{
  /* cú mệt: từ đơn 100, 150 trong ngày, giống nhau cho mọi trại */
  const L = [2, 3, 30, 60, 99, 100, 149, 150].map((n) => R.phanDon(n)).join();
  xem('mức trả theo số đơn trong ngày', L === '2,1,1,1,1,0.3,0.3,0.2', L);
  const moi = R.newGame(7),
    cu = lam();
  for (const q of [moi, cu]) q.hom = { ...R.soNgay(q), don: 99 };
  const a = [R.phanNay(moi), R.phanNay(cu)];
  for (const q of [moi, cu]) q.hom.don = 100;
  xem(
    'trại mới và trại cũ mệt cùng một mốc',
    a.join() === '1,1' && [R.phanNay(moi), R.phanNay(cu)].join() === '0.3,0.3',
  );
}
{
  /* cú nghỉ: từ đơn thứ CU_NGHI trong ngày không còn Sickle, mọi thứ khác vẫn chạy; sang ngày thì trả lại như thường
     (chủ game duyệt 2027-01-01) */
  const e = R.EXTRA.find((q) => q.need.bi === 3 && Object.keys(q.need).length === 1),
    L = [R.CU_NGHI - 1, R.CU_NGHI, 5000].map((n) => R.phanDon(n)).join();
  xem('đơn thứ 300 còn hai phần mười, từ đơn 301 thì hết', R.CU_NGHI === 300 && L === '0.2,0,0', L);
  const s = lam();
  s.stage = 5;
  R.doCho(s);
  R.soNgay(s).don = R.CU_NGHI - 1;
  const ra = [];
  for (let i = 0; i < 3; i++) {
    s.order = { ...e };
    s.bag.bi = 9;
    const x = s.xu,
      d = s.dem?.don ?? 0,
      n = R.soNgay(s).don,
      r = R.deliver(s);
    ra.push([s.xu - x, r?.xu, R.soNgay(s).don - n, (s.dem?.don ?? 0) - d, s.bag.bi]);
  }
  xem(
    'đơn thứ 300 còn trả hai phần mười, hai đơn sau trả 0 mà vẫn giao, vẫn đếm, vẫn trừ hàng',
    JSON.stringify(ra) === '[[25,25,1,1,6],[0,0,1,1,6],[0,0,1,1,6]]',
    JSON.stringify(ra),
  );
  xem('cú đang nghỉ', R.cuNghi(s) && R.phanNay(s) === 0 && Number.isInteger(s.xu));
  s.cho[0] = { ...e };
  s.bag.bi = 9;
  const x = s.xu,
    n = R.soNgay(s).don,
    c = R.giaoCho(s, 0);
  xem('đơn chờ cũng không còn Sickle và cũng đếm', c?.xu === 0 && s.xu === x && R.soNgay(s).don === n + 1, c?.xu);
  xem(
    'đơn sáng lớn cũng hết Sickle, việc của truyện thì giữ nguyên giá',
    R.tienLon(s, { xu: 300 }) === 0 && R.tien(s, { id: 'vac', xu: 400 }) === 400,
  );
  R.denGio(s, T0 + D + 60e3);
  s.order = { ...e };
  s.bag.bi = 9;
  const y = s.xu;
  R.deliver(s);
  xem(
    'sang ngày mới cú khoẻ lại, đơn đầu trả gấp đôi',
    !R.cuNghi(s) && R.soNgay(s).don === 1 && s.xu - y === e.xu * 2,
    s.xu - y,
  );
}
{
  /* trại cũ mở lên: đơn đang treo theo bảng giá hiện hành, kể cả đơn nhỏ; số ghi tay trong bản lưu không được giữ */
  const e1 = R.EXTRA.find((q) => q.need.banh === 3 && Object.keys(q.need).length === 1),
    e2 = R.EXTRA.find((q) => q.need.bi === 3 && Object.keys(q.need).length === 1),
    n1 = R.NHO[0],
    s = lam();
  s.stage = 5;
  s.order = { ...e1, xu: 210 };
  s.cho = [
    { ...e2, xu: 220 },
    { ...n1, xu: 999 },
  ];
  const m = R.moTrai(sao(s));
  {
    const b = R.LON_DON[0],
      q = sao(s);
    q.sang = { ngay: R.ngayThat(T0), lon: { ...b, xu: 900, den: R.ngayThat(T0) + 1 }, qua: null };
    const o = R.moTrai(q).sang?.lon;
    xem('đơn lớn đang hẹn của trại cũ cũng theo giá mới', o?.xu === b.xu, o?.xu);
  }
  xem(
    'đơn treo của trại cũ theo bảng giá mới',
    m.order.xu === R.giaDon(e1.need) && m.cho[0].xu === R.giaDon(e2.need) && m.cho[1].xu === R.giaNho(n1.need),
    [m.order.xu, m.cho[0].xu, m.cho[1].xu].join(),
  );
  const P = { lua: 3, ken: 10, dau: 30, man: 90, nhay: 180, bi: 240, sam: 480 },
    lech = Object.entries(P).filter(
      ([k, p]) => R.NHIP.that.cay[k] !== p * 60 || R.GIA[k] !== Math.round(1.15 * p ** 0.6),
    );
  xem('giá cây theo đúng công thức 1,15 × phút^0,6 của giờ chín hiện hành', !lech.length, lech.join());
  xem(
    'món nấu đắt hơn đồ đem nấu',
    Object.entries(R.RECIPES).every(
      ([k, r]) => R.GIA[k] > Object.entries(r.need).reduce((t, [g, q]) => t + R.GIA[g] * q, 0),
    ),
  );
}
xem(
  'đọc bản lưu lạ thì từ chối',
  !R.moTrai({ level: 60, buildings: [] }) && !R.moTrai(null) && !!R.moTrai(JSON.parse(JSON.stringify(R.newGame(1)))),
);
console.log(loi.length ? `HỎNG ${loi.length}` : 'đạt cả');
process.exit(loi.length ? 1 : 0);
