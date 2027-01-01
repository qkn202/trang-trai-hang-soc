// node tet.mjs [luat|dt|ngang|pc] : Tết Hang Sóc. luat: lịch, mười bốn việc, Lộc, nồi bánh, mốc quà và luật máy chủ
// (không cần trình duyệt). dt, ngang, pc: chơi thật trong Chrome, ghép được bằng dấu phẩy; NGAY=0,4 thì chỉ chơi mấy
// ngày đó.
import * as R from '../src/rules.js';
import * as T from '../src/tet.js';
import * as K from '../src/cap.js';
import * as NL from '../src/nhomlang.js';
import { kiem, dungKhuon } from '../src/kiem.js';
import { coAo, demNhuom, macAo } from '../src/ao.js';
import { CHUYEN_NOI, THIEP_TET, TRUYEN_TET } from '../src/truyentet.js';
import * as BB from '../src/banbe.js';
import { khoNho, taoTrangTrai } from '../may-chu/trangtrai.js';
const kieu = process.argv[2] ?? 'luat';
let sai = 0;
const ok = (ten, dk, them = '') => {
  if (!dk) {
    sai++;
    console.log('SAI', ten, them);
  }
};
const traiSau = (story) => {
  const q = R.newGame(9);
  q.gap = true;
  q.kim.molly = 0;
  /* cảnh mở màn đưa kim bác Molly về nhà */
  while (q.story < story) {
    const o = q.order;
    for (const [k, n] of Object.entries(o.need ?? {})) q.bag[k] += n;
    if (o.viec) q.viec = o.viec[1];
    R.deliver(q);
  }
  return q;
};
const GIO = 3.6e6,
  VN = 7 * GIO,
  luc = (ngay, gio) => ngay * 864e5 - VN + gio * GIO,
  M1 = T.NAM[2027].mung1,
  BAT = M1 - T.TRUOC;
const traiThat = (ngay = BAT, gio = 9, story = R.STORY.length) => {
  const s = traiSau(story);
  R.vaoNhipThat(s, luc(ngay, gio));
  s.that.ngay = ngay;
  s.tet = undefined;
  delete s.tet;
  for (const k in s.bag) if (R.coMon(s, k)) s.bag[k] = 60;
  s.ban ??= { ngay: -1, giup: [], n: 0, moc: 0, ai: {}, so: [] };
  return s;
};
const sang = (s, ngay) => {
  s.that.ngay = ngay;
};
/** Làm việc của ngày hôm nay như người chơi thật. ghe: ghé nồi mấy lần. Trả về đã xong việc nào. */
function lamViec(s, ngay, gio) {
  const h = T.tetNay(s),
    v = h?.viec;
  if (!v) return null;
  const now = luc(ngay, gio),
    can = v.tay?.[1] ?? 0;
  if (v.need) for (const [k, n] of Object.entries(v.need)) s.bag[k] = Math.max(s.bag[k] ?? 0, n);
  if (v.tay) {
    const k = v.tay[0];
    if (k === 'bui') {
      const B = T.buiNay(s);
      for (let q = 0; q < B.cho.length; q++) T.quetBui(s, q);
      while (T.quetTam(s));
    } else if (k === 'de') for (let i = 0; i < can; i++) T.luaDe(s);
    else if (k === 'loc') for (let i = 0; i < 3; i++) T.haiLoc(s, i);
    else if (k === 'goi') {
      if (!s.tet.goi) T.goiBanh(s, 3, now);
    } else if (k === 'noi') {
      if (!s.tet.noi && !s.tet.vot) T.goiBanh(s, 2, now);
      T.votBanh(s, now);
    } else if (k === 'xong') T.xongDat(s, 'ban-a');
    else if (k === 'gat') {
      s.stats.harvests += can;
      R.dem(s, 'lua', can);
    } else R.dem(s, k, can);
  }
  if (v.banh && s.tet.banh < v.banh) {
    if (!s.tet.noi) T.goiBanh(s, 3, now);
    else T.votBanh(s, now);
  }
  return T.xongViecTet(s);
}

if (kieu === 'luat') {
  /* lịch */
  ok(
    'mùng 1 là 6/2/2027',
    new Date(M1 * 864e5).toISOString().startsWith('2027-02-06') &&
      R.ngayThat(luc(M1, 0.1)) === M1 &&
      R.ngayThat(luc(M1, -0.1)) === M1 - 1,
  );
  ok('đúng 14 ngày', !T.tetCua(BAT - 1) && T.tetCua(BAT).n === 0 && T.tetCua(BAT + 13).n === 13 && !T.tetCua(BAT + 14));
  ok('giao thừa', T.TEN_NGAY[T.tetCua(M1 - 1).n] === 'Giao thừa');
  {
    const s = traiThat(BAT, 9, R.MO_DAN.tet - 1);
    ok('chưa tới chương hai thì chưa có Tết', !T.tetNay(s) && !s.tet);
    const q = traiThat(BAT, 9, R.MO_DAN.tet);
    ok('tới việc thứ hai của chương hai thì có', T.tetNay(q)?.viec?.id === 'ca');
    const x = traiThat(BAT - 1);
    ok('trước hội thì không có gì', !T.tetNay(x) && !x.tet && !T.haiLoc(x, 0) && !T.goiBanh(x, 0, 0));
  }
  {
    const s = traiSau(R.STORY.length);
    ok('bản thử không tự có hội', !T.tetNay(s));
    ok('mở hội ở bản thử', T.moThu(s, 2027) && T.tetNay(s)?.n === 0 && !T.moThu(s, 2027));
  }
  /* chơi đủ 14 ngày, mỗi ngày soi bằng luật máy chủ */
  const choi = (ngayChoi, { goi = 1, xong = 3, ghe = 2, de = 3, bao = 3, khach = true } = {}) => {
    const s = traiThat();
    let truoc = structuredClone(s),
      truocMs = luc(BAT, 9);
    const L = [],
      loi = new Set(),
      xu0 = s.xu;
    T.dungNeu(s);
    for (let n = 0; n < T.DAI; n++) {
      if (!ngayChoi.includes(n)) continue;
      const d = BAT + n;
      sang(s, d);
      let h = T.tetNay(s);
      if (s.tet.noi) T.votBanh(s, luc(d, 9));
      for (let q = 0; q < bao; q++) T.haiLoc(s, q);
      for (let q = 0; q < de; q++) T.luaDe(s);
      for (let q = 0; q < xong; q++) T.xongDat(s, `ban-${q}`);
      if (khach) T.khachXong(s);
      for (let v = 0; v < 3; v++) lamViec(s, d, 9 + v * 0.1);
      if (goi && !s.tet.noi && T.goiDuoc(s)) {
        s.bag.lua = s.bag.dau = 20;
        T.goiBanh(s, 2, luc(d, 9.5));
      }
      for (let q = 0; q < ghe; q++) T.gheNoi(s, luc(d, 12 + q * 4));
      if (s.tet.noi && T.noiNay(s, luc(d, 21))?.chin) {
        T.votBanh(s, luc(d, 21));
        lamViec(s, d, 21);
      }
      const ms = luc(d, 22);
      s.luc = ms;
      const k = kiem(truoc, s, truocMs, ms);
      for (const x of k.loi) loi.add(`${n}:${x}`);
      truoc = structuredClone(s);
      truocMs = ms;
      h = T.tetNay(s);
      L.push(`${h.b}/${s.tet.loc}/${s.tet.moc}`);
    }
    return { s, L, loi: [...loi], xu: s.xu - xu0 };
  };
  const het = Array.from({ length: 14 }, (_, i) => i),
    a = choi(het),
    b = choi([0, 1, 3, 4, 6, 7, 8, 10, 12, 13], { ghe: 1, xong: 2, de: 3 }),
    c = choi([5, 6, 7, 9, 11, 13], { ghe: 1, xong: 1, de: 0, khach: false }),
    d = choi([0, 13], { ghe: 0, xong: 0, de: 0, bao: 0, khach: false });
  console.log('đủ 14 ngày ', a.L.join(' '));
  console.log('10 ngày    ', b.L.join(' '));
  console.log('6 ngày     ', c.L.join(' '));
  console.log('2 ngày     ', d.L.join(' '));
  for (const [t, x] of [
    ['14 ngày', a],
    ['10 ngày', b],
    ['6 ngày', c],
    ['2 ngày', d],
  ]) {
    ok(`${t}: máy chủ nhận`, !x.loi.length, x.loi.join(' '));
    ok(`${t}: không thêm Sickle`, x.xu === 0, x.xu);
  }
  ok('đủ ngày thì xong 14 việc và đủ 8 mốc', a.s.tet.b === 14 && a.s.tet.moc === 8);
  ok('10 trên 14 ngày vẫn xong hết', b.s.tet.b === 14 && b.s.tet.moc === 8, `${b.s.tet.b} ${b.s.tet.loc}`);
  ok('vào giữa hội vẫn được hơn nửa số mốc', c.s.tet.moc >= 5, c.s.tet.loc);
  ok('mỗi ngày nhiều nhất ba việc', d.s.tet.b === 4, d.s.tet.b);
  {
    const s = a.s;
    ok(
      'quà đủ',
      s.co.dentet === 2 &&
        s.co.quat === 1 &&
        s.co.caudoi === 1 &&
        s.co.nguqua === 1 &&
        s.co.noibanh === 1 &&
        s.co.tuongde === 1 &&
        s.co.canhdao === 1,
    );
    ok(
      'màu sơn và áo',
      T.coMauTet(s) && T.coAoTet(s) && macAo(s, 'nha', 'm', 'y1') && !dungKhuon(s).length,
      dungKhuon(s),
    );
    ok('mặc áo Tết', T.doiAoTet(s) && s.tet.mac === 1);
    ok('nêu đủ bậc', T.bacNeu(s) === 4);
    const banh = s.tet.banh;
    sang(s, BAT + 14);
    ok('hết hội thì đóng', !T.tetNay(s) && s.tet.het === 1 && !s.tet.noi && s.tet.banh === 0);
    ok('bánh thừa thành đĩa bánh', s.co.banhchung === 1 || !banh);
    ok(
      'hết hội vẫn giữ màu và áo',
      T.coMauTet(s) && T.coAoTet(s) && coAo(s, 'm', 'y2') && !dungKhuon(s).length,
      dungKhuon(s),
    );
    T.tetNay(s);
    ok('không cho bánh hai lần', (s.co.banhchung ?? 0) <= 1);
  }
  {
    const s = traiThat();
    const [x, y] = demNhuom(s);
    s.tet = { ...a.s.tet };
    const [p, q] = demNhuom(s);
    ok('màu Tết chỉ đếm khi có', p === x + 2 && q === y + 2);
  }
  /* nồi bánh: để yên thì lâu, ghé tiếp củi thì đúng tám giờ */
  {
    const s = traiThat(BAT + 6);
    T.tetNay(s);
    s.tet.b = 5;
    const t0 = luc(BAT + 6, 8),
      at = (g) => T.noiNay(s, t0 + g * GIO);
    ok(
      'đủ hàng mới gói',
      T.goiBanh(s, 9, t0) && s.bag.lua === 54 && s.bag.dau === 56 && s.tet.noi.dep === 3 && !T.goiBanh(s, 1, t0),
    );
    ok('lửa to ba giờ', Math.abs(at(3).p - 3 / 8) < 1e-9 && at(2.9).to && !at(3.1).to);
    ok('để yên thì 13 giờ', !at(12.9).chin && at(13).chin && Math.abs(at(0).con - 13 * GIO) < 1);
    ok('chưa cần củi thì chưa cho ghé', !at(0.5).ghe && at(1.5).ghe);
    for (const g of [3, 6]) ok(`ghé giờ ${g}`, T.gheNoi(s, t0 + g * GIO)?.n === 1);
    ok('ghé đều thì tám giờ', !at(7.9).chin && at(8).chin && !at(8).ghe);
    ok(
      'chưa chín không vớt được',
      T.votBanh(s, t0 + 7.5 * GIO) === 0 && T.votBanh(s, t0 + 8 * GIO) === 3 && s.tet.banh === 3 && s.tet.ke === 2,
    );
  }
  {
    const s = traiThat(M1);
    T.tetNay(s);
    ok(
      'mỗi trại xông đất một lần một ngày',
      T.xongDat(s, 'x')?.n === 3 && !T.xongDat(s, 'x') && T.xongDat(s, 'y') && T.xongDat(s, 'z') && !T.xongDat(s, 't'),
    );
    ok('khách tới tính một lần', T.khachXong(s)?.n === 3 && !T.khachXong(s));
    const q = traiThat(M1 - 1);
    T.tetNay(q);
    ok('trước mùng 1 chưa xông đất', !T.xongDat(q, 'x') && !T.khachXong(q));
  }
  {
    const s = traiThat(BAT + 7);
    delete s.ban;
    s.story = 9;
    T.tetNay(s);
    s.tet.b = 7;
    ok(
      'chưa có lò sưởi thì đổi việc',
      T.viecCua(s, 7).thay && T.viecCua(s, 7).need.banh === 2 && T.viecCua(s, 11).tay[0] === 'bay',
    );
    {
      const { loiCanh, coMat } = await import('../src/canhtet.js'),
        L = (q) =>
          loiCanh(q, 11)
            .map((l) => l[1])
            .join(' '),
        d = traiThat(BAT + 11);
      d.anh = { n: 1 };
      d.story = R.STORY.length;
      ok(
        'chưa có máy ảnh thì bác Arthur vẽ, tên việc đổi theo',
        /vẽ/.test(L(s)) && !/chụp/.test(L(s)) && /vẽ/.test(T.viecCua(s, 11).ten),
        L(s),
      );
      ok(
        'đủ người trong cảnh',
        loiCanh(s, 11).every(([ai]) => coMat(s, ai)),
        JSON.stringify(s.kim),
      );
      ok('có máy ảnh thì chụp', !/vẽ/.test(L(d)) && !T.viecCua(d, 11).thay, L(d));
    }
    ok(
      'mâm ngũ quả chỉ xin món đã mở',
      Object.keys(T.nguQua(s)).length === 5 && Object.keys(T.nguQua(s)).every((k) => R.coMon(s, k)),
      Object.keys(T.nguQua(s)),
    );
    const m = traiThat(BAT, 9, R.MO_DAN.tet);
    ok(
      'trại vừa đủ tuổi vẫn bày được mâm',
      Object.keys(T.nguQua(m)).length === 5 && Object.keys(T.nguQua(m)).every((k) => R.coMon(m, k)),
      Object.keys(T.nguQua(m)),
    );
  }
  /* nồi bánh của nhóm */
  {
    const G = NL.nhomMoi(1, true, BAT);
    for (const u of ['toi', 'b', 'c', 'd']) G.nguoi[u] = { ten: u, nha: null, cap: 5, mon: [], vao: BAT, luc: BAT };
    const s = traiThat(BAT + 8);
    T.tetNay(s);
    s.tet.vot = s.tet.goi = 3;
    s.tet.banh = 9;
    ok('cần 12 cái cho bốn người', NL.noiNhom(G, 2027).can === 12);
    ok('ngoài Tết không có nồi', NL.noiNhom(G, null) === null && !NL.xemNhom(G, 'g', 'toi', BAT).tet);
    const c0 = T.deBanh(s, 9, 'gop-abc123'),
      n = NL.gopBanhNhom(G, 'toi', c0.n, 2027),
      r = T.chotBanh(s, n);
    ok('một người nhiều nhất sáu cái', n === 6 && r.n === 30 && s.tet.banh === 3 && s.tet.gop === 6 && !s.tet.cho);
    for (let i = 0; i < 9; i++) NL.mayBanh(G, ['b', 'c', 'd'], 2027, BAT + 8 + i);
    ok('bạn học chừa phần', NL.tongBanh(G.tet) === 10 && !G.tet.xong, NL.tongBanh(G.tet));
    NL.gopBanhNhom(G, 'b', 9, 2027);
    ok('đủ thì xong', G.tet.xong === 1);
    const q = NL.traNhom(G, 'toi');
    ok('ai góp cũng được cổng đèn, một lần', q.length === 1 && q[0].qua.congden === 1 && !NL.traNhom(G, 'toi').length);
    const L = NL.nhanQuaNhom(s, [{ kind: 'nhom', ...q[0] }]);
    ok('quà vào khay', L[0].viec === 'tet' && s.co.congden === 1 && !dungKhuon(s).length, dungKhuon(s));
  }
  /* gian lận */
  {
    const lua = (sua, ten, ma) => {
      const s = traiThat(BAT + 3);
      T.dungNeu(s);
      T.tetNay(s);
      const t = structuredClone(s),
        g = luc(BAT + 3, 12);
      s.luc = g;
      sua(s);
      const k = kiem(t, s, luc(BAT + 3, 10), g);
      ok(
        `chặn: ${ten}`,
        k.loi.some((x) => ma.includes(x)),
        k.loi.join(' ') || 'lọt',
      );
    };
    lua(
      (s) => {
        s.co.tuongde = 1;
      },
      'tự lấy tượng dê',
      ['mon-tet'],
    );
    lua(
      (s) => {
        s.tet.loc = 200;
        s.tet.moc = 8;
      },
      'tự cộng Lộc',
      ['tet-loc'],
    );
    lua(
      (s) => {
        s.tet.b = 4;
        s.tet.hom = 3;
      },
      'xong bốn việc một ngày',
      ['tet-viec'],
    );
    lua(
      (s) => {
        s.tet.b = 3;
        s.tet.hom = 3;
      },
      'bỏ qua việc tay',
      ['tet-viec'],
    );
    lua(
      (s) => {
        s.tet.vot = s.tet.goi = 9;
        s.tet.banh = 27;
      },
      'bánh từ hư không',
      ['tet-banh'],
    );
    lua(
      (s) => {
        s.tet.nam = 2030;
      },
      'Tết năm khác',
      ['tet'],
    );
    lua(
      (s) => {
        s.co.congden = 1;
      },
      'cổng đèn của nhóm',
      ['mon-tet', 'nhom'],
    );
    lua(
      (s) => {
        s.ao = { nha: { m: 'y1' } };
      },
      'sơn đỏ Tết khi chưa có',
      ['ao'],
    );
    lua(
      (s) => {
        s.do.push({ k: 'quat', i: 5, j: 5, r: 0, cu: 1 });
      },
      'chậu quất',
      ['mon-tet'],
    );
  }
  {
    const s = traiThat(BAT - 30),
      t = structuredClone(s);
    s.tet = structuredClone(a.s.tet);
    s.tet.ngay = BAT;
    s.luc = luc(BAT - 30, 12);
    ok('chặn: Tết sớm một tháng', kiem(t, s, luc(BAT - 30, 10), luc(BAT - 30, 12)).loi.includes('tet'));
  }
  /* máy chủ: thiệp chúc Tết, trại bạn có cây nêu, nồi bánh của nhóm */
  {
    let gio = luc(BAT + 8, 9);
    const HO = {
        an: { ten: 'An', nha: 'Gryffindor', ban: ['binh'] },
        binh: { ten: 'Bình', nha: 'Ravenclaw', ban: ['an'] },
      },
      bao = [],
      kho = khoNho(),
      M = taoTrangTrai({
        kho,
        gio: () => gio,
        nguoi: async (u) => HO[u] ?? null,
        bao: async (u, l) => bao.push(`${u}:${l}`),
      });
    const nguoi = (uid, banh) => {
      const s = traiThat(BAT + 8);
      T.dungNeu(s);
      T.tetNay(s);
      Object.assign(s.tet, { b: 7, loc: 100, moc: 5, goi: banh / 3, vot: banh / 3, banh });
      for (const [k, n] of [
        ['dentet', 2],
        ['quat', 1],
        ['caudoi', 1],
        ['nguqua', 1],
      ])
        s.co[k] = n;
      s.luc = gio;
      const o = {
        s,
        goi: () =>
          JSON.stringify({
            game: 'hang-soc-2',
            v: 1,
            lastSavedAt: gio,
            level: 1,
            galleons: s.xu,
            hpvnInboxSeq: s.thu ?? 0,
            trai: s,
          }),
        hoi: (op, d = {}) => M.xuLy(uid, `p-${uid}`, { op, ...d }),
        nhan(L) {
          const m = (L ?? []).filter((e) => e.seq > (s.thu ?? 0)),
            g = BB.nhanGiup(s, m, gio),
            q = NL.nhanQuaNhom(s, m);
          R.nhanThu(s, m);
          return { g: g.ra, q };
        },
        async luu() {
          gio += 6e4;
          s.luc = gio;
          return o.nhan((await o.hoi('save', { save: o.goi() })).result?.inbox);
        },
        async lang(viec, d = {}) {
          const r = await o.hoi('village', { viec, ...d });
          r.thu = o.nhan(r.result?.inbox);
          return r;
        },
      };
      kho.D.set(uid, { save: o.goi(), nhan: gio });
      return o;
    };
    const an = nguoi('an', 6),
      binh = nguoi('binh', 6);
    for (const p of [an, binh]) p.nhan((await p.hoi('load')).result.inbox);
    let r = await binh.hoi('visit', { hostUid: 'an' });
    const x = BB.moXem(r.result.trai);
    ok(
      'khách thấy cây nêu của chủ trại',
      x.do.some((o) => o.k === 'neu') &&
        T.bacNeu(x) === 3 &&
        !T.tetNay(x) &&
        !/"loc"|"banh":|"xd"/.test(JSON.stringify(r.result.trai)),
      JSON.stringify(x.tet),
    );
    ok(
      'mở dữ liệu Tết lạ không hỏng',
      !BB.moXem({ tet: { nam: 1999, moc: 9 } }).tet && BB.moXem({ tet: { nam: 2027, moc: 1e9 } }).tet.moc === 8,
    );
    await binh.hoi('help', { hostUid: 'an', viec: 'thiep', thiep: 'tet2' });
    let t = await an.luu();
    ok('thiệp Tết tới tay', t.g[0]?.thiep === 'tet2' && /xông đất/.test(BB.loiGiup(t.g[0])), JSON.stringify(t.g));
    r = await an.lang('lap', { ten: 1 });
    await binh.lang('vao', { nhom: r.result.nhom.id });
    r = await an.lang('xem');
    ok(
      'nồi của nhóm cần ba cái mỗi người',
      r.result.nhom.tet?.can === 6 && r.result.nhom.tet.con === 6,
      JSON.stringify(r.result.nhom.tet),
    );
    const gop = async (p, n, ma) => {
      T.deBanh(p.s, n, ma);
      await p.luu();
      const q = await p.lang('gopbanh', { ma });
      if (q.result) T.chotBanh(p.s, q.result.nhan);
      await p.luu();
      return q;
    };
    T.deBanh(an.s, 4, 'banh-an-0001');
    ok('chưa lưu thì chưa nhận bánh', (await an.lang('gopbanh', { ma: 'banh-an-0001' })).code === 'NOT_SAVED');
    await an.luu();
    r = await an.lang('gopbanh', { ma: 'banh-an-0001' });
    const r2 = await an.lang('gopbanh', { ma: 'banh-an-0001' });
    ok(
      'gửi lại không cộng hai lần',
      r.result?.nhan === 4 && r2.result?.nhan === 4 && r2.result.nhom.tet.gop === 4,
      JSON.stringify(r2),
    );
    T.chotBanh(an.s, 4);
    await an.luu();
    r = await gop(binh, 5, 'banh-bi-0001');
    ok(
      'nồi đầy, bánh thừa mang về',
      r.result?.nhan === 2 &&
        binh.s.tet.banh === 4 &&
        binh.s.tet.gop === 2 &&
        r.thu.q[0]?.viec === 'tet' &&
        binh.s.co.congden === 1,
      JSON.stringify(r),
    );
    t = await an.lang('xem');
    ok(
      'ai góp cũng có cổng đèn lồng, một lần',
      t.thu.q[0]?.qua.congden === 1 && an.s.co.congden === 1 && !(await an.lang('xem')).thu.q.length,
    );
    await an.luu();
    await binh.luu();
    ok('máy chủ không nghi ai', !bao.length, bao.join(' '));
    await an.lang('roi');
    r = await an.lang('lap', { ten: 2 });
    r = await gop(an, 2, 'banh-an-0002');
    ok('nhóm khác vẫn góp được', r.result?.nhan === 2, r.code);
    await binh.lang('roi');
    await binh.lang('vao', { nhom: r.result.nhom.id });
    r = await gop(binh, 4, 'banh-bi-0002');
    await an.lang('xem');
    ok(
      'đổi nhóm không có thêm cổng',
      r.result?.nhom.tet.xong === 1 && an.s.co.congden === 1 && binh.s.co.congden === 1,
      JSON.stringify([an.s.co.congden, binh.s.co.congden, r.result?.nhom.tet]),
    );
    ok('vẫn sạch', !bao.length, bao.join(' '));
    gio = luc(BAT + 15, 9);
    T.tetNay(an.s);
    ok('hết Tết thì nồi đóng', !(await an.lang('xem')).result.nhom.tet);
  }
  /* chữ */
  ok('đủ truyện', TRUYEN_TET.length === 14 && CHUYEN_NOI.length === 12 && Object.keys(THIEP_TET).length === 8);
  for (const q of T.MON_TET) ok(`có món ${q}`, R.ITEMS[q]?.ky === 'tet' && !R.ITEMS[q].gia);
  ok('không món Tết nào giúp ruộng', !Object.values(R.GIUP ?? {}).some((x) => T.MON_TET.includes(x)));
  console.log(sai ? `${sai} chỗ sai` : 'luật Tết: đạt');
  process.exit(sai ? 1 : 0);
}

/* ---- chơi đủ mười bốn ngày trong trình duyệt, bấm thật ---- */
const { moTrinhDuyet, moGame, song, boQua, dungMay, RA } = await import('./trinhduyet.mjs');
const CO = { dt: [390, 844], ngang: [844, 390], pc: [1280, 720] },
  b = await moTrinhDuyet();
await song(kieu.split(','), 3, async (ten) => {
  const [w, h] = CO[ten],
    { page: p, loi, dong } = await moGame(b, { w, h, cham: ten !== 'pc', q: '?cap=30&canh=0&tet=1' }),
    la = (t, d, x) => ok(`${ten}: ${t}`, d, x === undefined ? '' : JSON.stringify(x)),
    chup = (n) => p.screenshot({ path: `${RA}tet-${ten}-${n}.jpg`, type: 'jpeg', quality: 84 }),
    E = (f, x) => p.evaluate(f, x),
    cho = (f, x, ms = 9000) => p.waitForFunction(f, x, { timeout: ms });
  const cham = async (x, y, z) => {
      const q = await E((v) => trai.toScreen(...v), [x, y, z]);
      await p.mouse.click(...q);
    },
    dongBang = () => E(() => document.querySelector('#sheet').open && document.querySelector('#sheet').close());
  const gon = async (t) => {
    const r = await E(() => {
      const B = document.querySelector('#sheet'),
        k = B.getBoundingClientRect(),
        L = [...B.querySelectorAll('button,p,b,small,span,li')].filter((e) => {
          const q = e.getBoundingClientRect();
          return q.width && (q.right > k.right + 1 || q.left < k.left - 1);
        });
      return [B.open, B.scrollWidth - B.clientWidth, L.slice(0, 3).map((e) => e.textContent.slice(0, 40))];
    });
    la(`${t} vừa khung`, r[0] && r[1] <= 1 && !r[2].length, r);
  };
  /* bảng quà mốc mở ra sau chừng một giây; đóng hết rồi mới làm tiếp */
  const dongQua = async (i, m) => {
    await p.waitForTimeout(1300);
    for (
      let q = 0;
      q < 4 && (await p.locator('#sheet .le').count()) && (await E(() => document.querySelector('#sheet').open));
      q++
    ) {
      await gon(`quà ${i}`);
      await chup(`${i}${m}-qua${q}`);
      const de = p.locator('#sheet .plain');
      if (await de.count()) await de.click();
      else await p.locator('#sheet .go.wide').click();
      await p.waitForTimeout(900);
    }
  };
  p.setDefaultTimeout(9000);
  try {
    await E(async () => {
      const t = trai,
        { S, R } = t;
      await t.dayDu;
      S.gap = true;
      S.story = R.STORY.length;
      S.stage = 5;
      for (const k in S.kim) S.kim[k] = 0;
      S.t = 0.35;
      S.weather = 'nang';
      t.applyStage(false);
      t.dungFloo();
      t.bay();
      for (const k in S.bag) if (R.coMon(S, k)) S.bag[k] = Math.max(40, S.bag[k]);
    });
    await cho('window.trai.hoiTet?.h && trai.S.tet?.neu', null, 15000);
    const xu = await E('trai.S.xu');
    la('cây nêu tự dựng', await E(() => trai.S.do.some((o) => o.k === 'neu') || trai.S.co.neu === 1));
    la('nút Tết hiện', await p.locator('#tet').isVisible());
    const NGAY =
      (process.argv[3] ?? process.env.NGAY)
        ? (process.argv[3] ?? process.env.NGAY).split(',').map(Number)
        : [...Array(14).keys()];
    for (let i = 0; i < 14; i++) {
      if (!NGAY.includes(i)) {
        await E((i) => {
          const T = trai.S.tet;
          T.b = i + 1;
          T.loc += 10;
          T.moc = [10, 25, 45, 70, 95, 125, 155, 190].filter((n) => T.loc >= n).length;
          delete T.vb;
          if (i === 5) ((T.noi = { luc: 0, p: 0.3, lua: 1e15, ghe: 0, dep: 3 }), (T.goi = 1));
          if (i === 6) ((T.noi = null), (T.vot = 1), (T.banh = 3));
          if (i === 13) T.cuoi = trai.S.day;
          trai.S.day += 1;
        }, i);
        continue;
      }
      await E(() => {
        trai.S.t = 0.35;
        trai.S.weather = 'nang';
        trai.hoiTet.t = 0;
      });
      await cho((i) => trai.hoiTet.h?.b === i && trai.hoiTet.h.viec, i);
      await p.waitForTimeout(250);
      await dongBang();
      await E(() => trai.hoiTet.mo());
      await p.waitForTimeout(260);
      if (await p.locator('.thuTet').count()) {
        await gon(`thư ${i}`);
        await chup(`${i}a-thu`);
        await p.click('#sheet .go.wide');
        await p.waitForTimeout(220);
      }
      await gon(`bảng ${i}`);
      if ([0, 4, 7, 8, 13].includes(i)) await chup(`${i}b-bang`);
      const id = await E(() => trai.hoiTet.h.viec.id),
        nut = () => p.locator('.viecTet .go.wide').click();
      if (['ma', 'qua', 'che'].includes(id)) await nut();
      else if (id === 'ca') {
        await nut();
        await dungMay(p);
        await chup('0c-ca');
        for (let q = 0; q < 3; q++) {
          const o = await E((q) => trai.hoiTet.d3.oCa[q], q);
          await cham(o[0], 0.15, o[1]);
          await p.waitForTimeout(380);
        }
        la('chạm ba con cá', (await E(() => trai.S.dem.ca)) === 3, await E(() => trai.S.dem.ca ?? 0));
      } else if (id === 'bui') {
        await nut();
        await dungMay(p);
        await chup('2c-bui');
        const n0 = await E(() => trai.S.dem?.bui ?? 0),
          o = await E(() => trai.hoiTet.d3.bui.find((m) => m.visible && !m.quet)?.o);
        if (o) {
          await cham(o[0], 0.1, o[1]);
          await p.waitForTimeout(300);
          la('chạm quét được bụi', (await E(() => trai.S.dem?.bui ?? 0)) === n0 + 1);
        }
        await E(() => {
          for (let q = 0; q < 5; q++) trai.hoiTet.quet(q);
        });
      } else if (id === 'rom') {
        await nut();
        await E(() => trai.R.dem(trai.S, 'lua', 5));
      } else if (id === 'de') {
        await nut();
        await dungMay(p);
        await chup('4c-de');
        for (let q = 0; q < 3; q++) {
          await cho(() => !trai.hoiTet.d3.de.chay && !trai.hoiTet.d3.de.nghi, null, 12000).catch(() => 0);
          const o = await E(() => {
              const d = trai.hoiTet.d3.de;
              return [d.x, d.z];
            }),
            n0 = await E(() => trai.S.dem?.de ?? 0);
          await E(([x, z]) => trai.hoiTet.g.nhin(x, z, 1.35), o);
          await dungMay(p);
          const o2 = await E(() => {
            const d = trai.hoiTet.d3.de;
            return [d.x, d.z];
          });
          await cham(o2[0], 0.6, o2[1]);
          await p.waitForTimeout(250);
          la(`chạm dê lần ${q + 1}`, (await E(() => trai.S.dem?.de ?? 0)) === n0 + 1);
          if (!q) await chup('4d-chay');
        }
      } else if (id === 'goi') {
        await nut();
        await p.waitForTimeout(300);
        await gon('màn gói');
        for (let c = 0; c < 3; c++) {
          if (!c) await chup('5c-goi1');
          await E(
            () =>
              new Promise((r) => {
                const f = () =>
                  Math.abs(trai.hoiTet.goiNay.lech) < 6
                    ? (document.querySelector('.lam').click(), r())
                    : requestAnimationFrame(f);
                f();
              }),
          );
          for (const m of [0.62, 0.55]) {
            await p.locator('.lam').dispatchEvent('pointerdown');
            await E(
              (m) =>
                new Promise((r) => {
                  const f = () =>
                    trai.hoiTet.goiNay.day >= m - 0.01
                      ? (dispatchEvent(new PointerEvent('pointerup')), r())
                      : requestAnimationFrame(f);
                  f();
                }),
              m,
            );
            await p.waitForTimeout(60);
          }
          if (!c) await chup('5d-lat');
          for (let q = 0; q < 4; q++) {
            const s = await E(() => trai.hoiTet.goiNay.sang);
            await p.locator(`[data-lat="${s}"]`).click();
            await p.waitForTimeout(40);
          }
          if (!c) await chup('5e-xong1');
          await p.locator('.lam').click();
          await p.waitForTimeout(80);
        }
        la('ba cái đều vuông', (await E(() => trai.S.tet.noi?.dep)) === 3, await E(() => trai.S.tet.noi));
      } else if (id === 'noi') {
        await dongBang();
        await E(() => {
          const o = trai.hoiTet.d3.oNoi;
          trai.hoiTet.g.nhin(o[0], o[1], 1.35);
        });
        await dungMay(p);
        await chup('6c-noi');
        await E(() => trai.hoiTet.bangNoi());
        await p.waitForTimeout(250);
        await gon('bảng nồi');
        await chup('6d-bangnoi');
        await E(() => {
          const N = trai.S.tet.noi;
          N.luc = trai.K.gioTrai(trai.S, trai.hoiTet.g.gio());
          N.lua = 0;
          N.p = 0.5;
          trai.hoiTet.bangNoi();
        });
        await p.locator('#sheet .go.wide').click();
        await p.waitForTimeout(350);
        await chup('6e-chuyen');
        await E(() => {
          trai.S.tet.noi.p = 1;
          trai.hoiTet.bangNoi();
        });
        await p.locator('#sheet .go.wide').click();
        la('vớt ba cái', (await E(() => trai.S.tet.banh)) === 3);
      } else if (id === 'xong') {
        await nut();
        await p.waitForTimeout(500);
        await chup('7c-lo');
        await dongBang();
        const m0 = await E(() => trai.S.tet.loc);
        await E(() => trai.thamBan.sang(trai.BB.BAN_THU[1]));
        await cho('trai.khach');
        await p.waitForTimeout(2600);
        await chup('7d-ban');
        la('xông đất được Lộc', (await E(() => trai.hoiTet.S.tet.loc)) === m0 + 3);
        la('trại bạn có cây nêu', await E(() => trai.S.do.some((o) => o.k === 'neu')));
        await E(() => trai.thamBan.bangThiep());
        await p.waitForTimeout(250);
        await gon('thiệp');
        la('có tám thiệp Tết', (await p.locator('.thiepTet').count()) === 8);
        await chup('7e-thiep');
        await dongBang();
        await E(() => trai.thamBan.ve());
        await cho('!trai.khach');
      } else if (id === 'cau')
        for (let q = 0; q < 2; q++) {
          if (!q) await nut();
          await cho('trai.dua.on');
          await p.waitForTimeout(300);
          if (!q) await chup('9c-net');
          const L = await E(() => trai.dua.net.map((v) => trai.dua.mau(v)));
          await p.mouse.move(...L[0]);
          await p.mouse.down();
          for (const v of L) await p.mouse.move(v[0] + 3, v[1] - 2);
          await p.mouse.up();
          await cho((q) => (trai.S.dem?.cau ?? 0) >= q + 1, q);
        }
      else if (id === 'loc') {
        await dongBang();
        if (await E(() => !!trai.hoiTet.d3.neu)) {
          await E(() => trai.hoiTet.g.nhin(...trai.hoiTet.d3.neu, 1.2));
          await dungMay(p);
          await chup('10c-neu');
        }
        for (let q = 0; q < 3; q++) {
          await E(() => trai.hoiTet.hai());
          await p.waitForTimeout(200);
          await dongBang();
        }
      } else if (id === 'anh') {
        await nut();
        await cho('trai.mayAnh.on');
        await p.waitForTimeout(2600);
        la('cây nêu tự vào khung ngắm', await E(() => trai.mayAnh.coDich()));
        await chup('11c-may');
        await E(() => trai.mayAnh.chup());
        await p.waitForTimeout(700);
        await chup('11d-anh');
        la('ảnh bên cây nêu được tính', (await E(() => trai.S.dem?.chup ?? 0)) > 0);
        await E(() => {
          document.querySelector('.tamAnh .go')?.click();
          trai.mayAnh.dong();
          if (!trai.S.dem.chup) trai.R.dem(trai.S, 'chup');
        });
      } else if (id === 'ha') {
        await E(() => {
          trai.S.tet.banh = Math.max(2, trai.S.tet.banh);
          trai.hoiTet.bang();
        });
        await nut();
      }
      await dongQua(i, 'y');
      await cho((i) => trai.S.tet.b === i + 1, i, 12000);
      await cho('document.body.classList.contains("canh")', null, 6000).catch(() => la(`cảnh ${i} có diễn`, false));
      await boQua(p);
      await dongQua(i, 'z');
      await E(() => {
        trai.S.day += 1;
      });
    }
    const T = await E(() => ({ ...trai.S.tet }));
    la('đủ mười bốn việc', T.b === 14, T.b);
    la('không thêm Sickle', (await E('trai.S.xu')) === xu);
    await E(() => {
      trai.S.tet.loc = 200;
      trai.S.tet.moc = 8;
      for (const k of ['dentet', 'quat', 'caudoi', 'nguqua', 'noibanh', 'tuongde', 'congden', 'canhdao']) {
        trai.R.datGan(trai.S, k, [0, 4]);
      }
      trai.hoiTet.lam('ao');
      trai.bay();
    });
    await dongBang();
    await p.waitForTimeout(2200);
    await chup('y-du');
    await E(() => {
      trai.S.t = 0.86;
    });
    await p.waitForTimeout(1500);
    await chup('y-dem');
    await E(() => {
      trai.S.day += 2;
      trai.hoiTet.t = 0;
    });
    await p.waitForTimeout(900);
    la('hết hội thì nút Tết biến mất', !(await p.locator('#tet').isVisible()) && (await E('trai.S.tet.het')) === 1);
  } catch (e) {
    la('chạy trọn', false, String(e.message).slice(0, 300));
    await chup('hong').catch(() => 0);
  }
  la('không báo lỗi', !loi.length, loi.slice(0, 3));
  await dong();
});
await b.close();
console.log(sai ? `${sai} chỗ sai` : `Tết ${kieu}: đạt`);
process.exit(sai ? 1 : 0);
