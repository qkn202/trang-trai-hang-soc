// node phothan.mjs [luat | dt | pc | ngang | hep | san] : việc ở phố hằng tuần và lời nhờ riêng của bạn thân. luat:
// chữ, số, chơi thử nhiều tháng kèm luật máy chủ, không cần trình duyệt. Còn lại: bấm thật trong Chrome, ảnh ghi vào
// out/phothan-*.
import * as R from '../src/rules.js';
import * as H from '../src/hogluat.js';
import * as P from '../src/bepluat.js';
import * as V from '../src/viecpho.js';
import * as N from '../src/than2.js';
import { AI_THAN } from '../src/than.js';
import { DAT_MAU, daNhuom, mauThan } from '../src/ao.js';
import { tuanTrai } from '../src/cap.js';
import { CUOI } from '../src/chuongbon.js';
import { dungKhuon, kiem } from '../src/kiem.js';
import { LOI_MON, PHO_CHU } from '../src/viecphochu.js';
import { LOI_MON2, NHO_CHU } from '../src/than2chu.js';
const KIEU = process.argv[2] ?? 'luat';
let sai = 0;
const ok = (ten, dk, them = '') => {
    if (!dk) {
      sai += 1;
      console.log('SAI', ten, typeof them === 'string' ? them : JSON.stringify(them));
    }
  },
  nhom = (ten, f) => {
    const t = sai;
    f();
    console.log(`${sai > t ? 'SAI ' : 'đạt '} ${ten}`);
  };
const GIO = 3.6e6,
  NGAY0 = 20800,
  luc = (ngay, gio) => ngay * 864e5 - 7 * GIO + gio * GIO,
  KHO = 9000,
  sao = (s) => structuredClone(s);
const nay = (s) => s.that.ngay,
  sang = (s, n) => {
    s.that.ngay = n;
  };
/* Đi đúng đường của truyện tới hết chương sáu, như namluat.mjs: bản lưu phải là bản máy chủ nhận. */
const nl = (s, k, n) => {
  while (P.coBep(s, k) < n) if (!P.lamNl(s, k)) throw new Error(`không làm được ${k} ở chặng ${H.buoc5(s)}`);
};
const nau = (s, m, n) => {
  if (!P.biet(s, m)) {
    for (;;) {
      const q = P.monMo(s);
      if (!q) throw new Error(`chưa tới trang ${m}`);
      for (const k of P.MON[q].nau) if (P.laNl(k)) nl(s, k, 1);
      if (!P.nauThu(s, P.MON[q].nau)?.xong) throw new Error('nấu thử hỏng');
      if (q === m) break;
    }
  }
  while (P.coBep(s, m) < n) {
    for (const k of P.MON[m].nau) if (P.laNl(k)) nl(s, k, 1);
    if (!P.nauMon(s, m)) throw new Error(`thiếu đồ nấu ${m}: ${P.thieuMon(s, m)}`);
  }
};
const coDu = (s, need) => {
  for (const [k, n] of Object.entries(need)) {
    if (P.laNl(k)) nl(s, k, n);
    else if (P.laMon(k)) nau(s, k, n);
  }
};
const tay = (s) => {
  const v = H.viec5(s);
  if (!v) return;
  for (let i = v.co; i < v.n; i++) {
    if (v.k === 'xep') H.xepThu(s);
    else if (v.k === 'nau') nau(s, 'banhmut', P.coBep(s, 'banhmut') + 1);
    else if (v.k === 'nhuom') P.lamNl(s, 'lennhuom');
    else if (v.k === 'dong') {
      if (!P.xuongCon(s)) return;
      P.dongDo(s, P.DS_XUONG[i]);
    } else R.dem(s, v.k);
  }
};
const thu = (s) => {
  for (const id of H.camOnCho(s)) H.docCamOn(s, id);
  for (const id of H.thuCho(s)) {
    const xin = H.THU.find((t) => t.id === id).xin;
    if (Object.keys(xin).every((k) => !P.laMon(k) || P.biet(s, k))) coDu(s, xin);
    H.guiThu(s, id);
  }
};
const ngayTruyen = (s) => {
  thu(s);
  if (P.monQuan(s) && !P.quanXong(s)) {
    nau(s, P.monQuan(s), P.SUAT);
    P.guiQuan(s);
  }
  P.moThung(s);
  const th = H.thieu5(s);
  coDu(s, th);
  for (const g in th) H.gop5(s, g);
  tay(s);
  return H.xongChang5(s);
};
let MAU = null;
/** Trại vừa xong chương sáu. tim: ai cũng đủ mười lăm tim. */
export function traiPho(tim = true) {
  MAU ??= (() => {
    const s = R.newGame(9);
    s.gap = true;
    s.kim.molly = 0;
    while (s.story < R.STORY.length) {
      const o = s.order;
      for (const [k, n] of Object.entries(o.need ?? {})) s.bag[k] += n;
      if (o.viec) s.viec = o.viec[1];
      R.deliver(s);
    }
    R.vaoNhipThat(s, luc(NGAY0, 9));
    s.that.ngay = NGAY0;
    s.cu = { cap: 40 };
    s.cuoi = { b: CUOI.length, tu: NGAY0, gop: {} };
    for (const k in s.bag) if (R.coMon(s, k)) s.bag[k] = KHO;
    s.ban ??= { ngay: -1, giup: [], n: 0, moc: 0, ai: {}, so: [] };
    s.mo = true;
    s.phep.hoc = true;
    s.anh = { 'p-molly': 1 };
    s.dem = { ...s.dem, chup: 1 };
    H.moHog(s);
    for (let i = 0; H.buoc5(s) < 14; i++) {
      if (i > 300) throw new Error('kẹt');
      if (!ngayTruyen(s)) sang(s, nay(s) + 1);
    }
    for (const k in s.bag) if (R.coMon(s, k)) s.bag[k] = KHO;
    for (const m of P.dsBiet(s)) nau(s, m, 40);
    s.luc = luc(nay(s), 9);
    return s;
  })();
  const s = sao(MAU);
  if (tim) s.than = Object.fromEntries(AI_THAN.map((w) => [w, [15, 20]]));
  return s;
}
const SO = ['', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười', 'mười một', 'mười hai'];

if (KIEU === 'luat') {
  nhom('chữ đúng khuôn', () => {
    const co = new Map(),
      soi = (o, l, dai = 84) => {
        const t = Array.isArray(l) ? l[1] : l;
        ok(`dài ${o}`, t.length <= dai, `${t.length} ${t}`);
        ok(`dấu ${o}`, !/[—–]|\.\.|  | ;/.test(t), t);
        ok(`từ ${o}`, !/Galleon|Knut|Sickle|hết hạn|nhanh lên|kẻo muộn/i.test(t), t);
        ok(`trùng ${o}`, !co.has(t), `${t} đã có ở ${co.get(t)}`);
        co.set(t, o);
      };
    for (const t of V.TIEM_PHO) {
      ok(`năm phần ${t}`, PHO_CHU[t]?.L.length === V.VONG && V.VIEC_PHO[t].length === V.VONG);
      PHO_CHU[t].L.forEach((e, i) => {
        const o = `${t} ${i + 1}`;
        ok(
          `số câu ${o}`,
          e.chao.length <= 2 &&
            e.chao2.length <= 2 &&
            e.ket.length >= 2 &&
            e.ket.length <= 4 &&
            e.ket2.length >= 2 &&
            e.ly.length === 3,
        );
        for (const k of ['chao', 'ket', 'chao2', 'ket2']) for (const l of e[k]) soi(o, l);
        for (const l of e.ly) soi(o, l, 46);
      });
    }
    for (const w of AI_THAN) {
      ok(`năm lời ${w}`, NHO_CHU[w]?.length === 5 && N.NHO[w].length === 5);
      NHO_CHU[w].forEach((c, i) => {
        ok(`hai câu ${w} ${i}`, c.length === 5 && c.slice(1).every((x) => x.length === 2));
        for (const x of c.slice(1)) for (const l of x) soi(`${w} ${i + 1}`, l);
        for (const v of [0, 1]) {
          const q = N.NHO[w][i][v],
            xin = c[v ? 3 : 1].join(' ').toLowerCase(),
            n = q.k === 'mua' ? q.can : ['dat', 'luong', 'gat', 'kho'].includes(q.k) ? q.n : 0;
          if (n) ok(`số trong lời ${w} ${i + 1}.${v}`, xin.includes(SO[n]), `${n}: ${xin}`);
        }
      });
    }
    for (const k of [...V.MON_PHO, ...N.MON_THAN2])
      ok(`câu chạm ${k}`, (LOI_MON[k] ?? LOI_MON2[k] ?? '').length > 10 && R.ITEMS[k] && R.ITEMS[R.ITEMS[k].goc]);
    ok('đủ 26 món', V.MON_PHO.length === 12 && N.MON_THAN2.length === 14);
    for (const w of AI_THAN) ok(`màu ${w}`, DAT_MAU.a[mauThan(w).slice(1)]);
  });
  nhom('hàng nhờ hợp với trại vừa xong chương sáu', () => {
    const s = traiPho();
    for (const t of V.TIEM_PHO)
      for (let n = 0; n < 40; n++) {
        const q = V.viecPho(t, n);
        for (const g in q.mang) ok(`món đã mở ${t} ${n}`, R.coMon(s, g), g);
        ok(`món bếp ${t} ${n}`, P.laMon(q.nau[0]) && q.nau[1] <= 3);
        ok(`quà ${t} ${n}`, R.ITEMS[q.qua[0]] && q.qua[1] > 0);
      }
    for (const w of AI_THAN)
      for (let n = 0; n < 10; n++) {
        const L = N.loiNho(w, n);
        ok(`nhờ được ${w} ${n}`, N.nhoDuoc(s, w, n) || L.can?.nhabanh || L.k === 'chup' || L.k === 'can', L);
        ok(`quà ${w} ${n}`, L.qua === 'mau' || R.ITEMS[L.qua[0]]);
      }
    ok(
      'chưa xong chương sáu thì chưa có',
      (() => {
        const q = traiPho();
        q.hog = { ...q.hog, b: 13 };
        return !V.moPho(q) && !V.phoNay(q) && !q.vp;
      })(),
    );
    ok('chưa đủ tim thì chưa nhờ', !N.moNho(traiPho(false)));
  });
  const lam = (s) => {
    coDu(s, V.thieuPho(s));
    for (const g in V.thieuPho(s)) V.gopPho(s, g);
    const t = V.tayPho(s);
    if (t && !t.du) R.dem(s, t.k === 'gat' ? 'lua' : t.k, t.n);
    return V.xongPho(s);
  };
  const lamNho = (s) => {
    const r = [];
    for (const w of N.dangNho(s)) {
      const v = N.viecNho(s, w);
      if (v.k === 'mang') coDu(s, v.thieu);
      if (v.k === 'mang') for (const g in v.thieu) N.duaNho(s, w, g);
      if (v.k === 'mua') N.baoMua(s, true, { [v.cay]: v.can });
      if (v.k === 'chup') N.baoChup(s, [{ id: `p-${w}`, sao: 3 }], [v.mon]);
      if (v.k === 'can') N.baoCan(s, v.cay, v.diem);
      if (v.k === 'gat') R.dem(s, v.cay, v.n);
      if (v.k === 'tay') R.dem(s, v.viec, v.n);
      if (v.k === 'dat' || v.k === 'luong') s.than2.dang[w].co = 1;
      N.soatNho(s);
      const x = N.xongNho(s, w);
      if (x) r.push([w, x]);
    }
    return r;
  };
  nhom('ba mươi lăm tuần ở phố, lần lưu nào máy chủ cũng nhận', () => {
    const s = traiPho(false),
      loi = new Set(),
      ds = [],
      xu = s.xu;
    let truoc = sao(s),
      ms = s.luc;
    const N0 = nay(s);
    for (let d = 0; d < 246; d++) {
      sang(s, N0 + d);
      ngayTruyen(s);
      V.moPho(s);
      const p = V.phoNay(s);
      if (p && d % 7 > 2) {
        const r = lam(s);
        if (r) ds.push({ tuan: tuanTrai(s), ...r });
      }
      s.luc = luc(nay(s), 20);
      for (const x of [...kiem(truoc, s, ms, s.luc).loi, ...dungKhuon(s)]) loi.add(`ngày ${d}: ${x}`);
      truoc = sao(s);
      ms = s.luc;
    }
    ok('máy chủ không bắt lỗi', !loi.size, [...loi].slice(0, 6).join(' | '));
    ok('mỗi tuần một tiệm', ds.length >= 34 && new Set(ds.map((x) => x.tuan)).size === ds.length, ds.length);
    ok(
      'ba mươi lần đầu không lần nào giống lần nào',
      new Set(ds.slice(0, 30).map((x) => `${x.t}${x.i}`)).size === 30,
      ds
        .slice(0, 30)
        .map((x) => x.t + x.i)
        .join(' '),
    );
    ok(
      'không tiệm nào nhờ hai tuần liền',
      ds.every((x, i, L) => !i || L[i - 1].t !== x.t),
    );
    ok('đủ sáu tiệm', new Set(ds.map((x) => x.t)).size === 6);
    const khoa = ds.map((x) => JSON.stringify([x.t, x.mang, x.tay, x.nau]));
    ok('quay vòng thì hàng khác', new Set(khoa).size === khoa.length);
    ok('không thêm Sickle', s.xu === xu);
    ok(
      'đủ mười hai món riêng',
      V.MON_PHO.every((k) => R.stock(s, k) === 1),
    );
    console.log(
      `     ${ds.length} lần trong 246 ngày, thứ tự tiệm: ${ds
        .slice(0, 7)
        .map((x) => x.t)
        .join(', ')}`,
    );
  });
  nhom('bỏ tuần, góp dở, mở sai lúc', () => {
    const s = traiPho(false);
    V.moPho(s);
    const t = s.vp.tiem,
      [g] = Object.keys(V.thieuPho(s)),
      kho = s.bag[g],
      n = V.gopPho(s, g);
    ok('góp thì trừ kho', n > 0 && s.bag[g] === kho - n);
    ok('chưa đủ thì chưa xong', !V.xongPho(s));
    ok(
      'chừa hàng của đơn',
      (() => {
        const q = sao(s),
          k = Object.keys(V.thieuPho(q)).find((x) => !P.laMon(x));
        q.bag[k] = 5;
        return V.gopPho(q, k, 5) === 0;
      })(),
    );
    sang(s, nay(s) + 7);
    ok('tuần sau tiệm khác', V.moPho(s) && s.vp.tiem !== t);
    for (let i = 1; i < 9 && s.vp.tiem !== t; i++) {
      sang(s, nay(s) + 7);
      V.moPho(s);
    }
    ok(
      'quay lại vẫn đúng phần đó, hàng đã góp còn nguyên',
      s.vp.tiem === t && V.phoNay(s).n === 0 && V.daGopPho(s, g) === n,
      s.vp,
    );
    ok('mở hai lần trong tuần không đổi gì', !V.moPho(s));
    ok('khuôn', !dungKhuon(s).length, dungKhuon(s));
    ok('mở lại trại giữ nguyên', JSON.stringify(R.moTrai(sao(s)).vp) === JSON.stringify(s.vp));
    const q = traiPho(false);
    delete q.that;
    q.day = 400;
    ok('nhịp nhanh cũng mở', V.moPho(q) && V.phoNay(q));
    q.day = 407;
    ok('nhịp nhanh sang tuần', V.moPho(q));
  });
  nhom('lời nhờ riêng trong tám tháng, lần lưu nào máy chủ cũng nhận', () => {
    const s = traiPho(),
      loi = new Set(),
      ra = {},
      luot = {},
      mo = [];
    let truoc = sao(s),
      ms = s.luc,
      nhieu = 0;
    const xu = s.xu;
    const N0 = nay(s);
    for (let d = 0; d < 250; d++) {
      sang(s, N0 + d);
      ngayTruyen(s);
      const w = N.moNho(s);
      if (w) {
        mo.push(d);
        ok(`cách ba mươi ngày ${w}`, luot[w] === undefined || d - luot[w] >= N.NGHI, [luot[w], d]);
        luot[w] = d;
      }
      nhieu = Math.max(nhieu, N.dangNho(s).length);
      if (d % 3 === 0) for (const [k, v] of lamNho(s)) (ra[k] ??= []).push(v);
      s.luc = luc(nay(s), 20);
      for (const x of [...kiem(truoc, s, ms, s.luc).loi, ...dungKhuon(s)]) loi.add(`ngày ${d}: ${x}`);
      truoc = sao(s);
      ms = s.luc;
    }
    ok('máy chủ không bắt lỗi', !loi.size, [...loi].slice(0, 6).join(' | '));
    ok('nhiều nhất ba người', nhieu <= N.CUNG && nhieu >= 1, nhieu);
    ok(
      'không dồn cùng ngày',
      mo.every((d, i) => !i || d - mo[i - 1] >= N.GIAN),
    );
    ok(
      'ai cũng nhờ đủ năm lời',
      AI_THAN.every((w) => ra[w]?.length >= 5),
      Object.entries(ra)
        .map(([w, L]) => w + L.length)
        .join(' '),
    );
    ok(
      'đủ mười bốn món riêng và màu',
      N.MON_THAN2.every((k) => R.stock(s, k) === 1) && AI_THAN.every((w) => daNhuom(s, mauThan(w))),
    );
    ok('tim vẫn mười lăm, không thêm Sickle', AI_THAN.every((w) => s.than[w][0] === 15) && s.xu === xu);
    const k = AI_THAN.map((w) =>
      ra[w]?.map((v) => JSON.stringify([w, v.k, v.can, v.mon, v.n, v.canh, v.cay, v.diem, v.viec, v.moi, v.sao])),
    ).flat();
    ok('quay vòng thì việc khác', new Set(k).size >= k.length - 1, `${new Set(k).size} trên ${k.length}`);
    console.log(`     ${N.tongLoi(s)} lời trong 250 ngày`);
  });
  nhom('từng loại việc', () => {
    const dat = (w, n) => {
      const s = traiPho();
      s.than2 = { ngay: nay(s), ai: { [w]: [n, nay(s)] }, dang: { [w]: {} } };
      return s;
    };
    {
      const s = dat('molly', 1);
      s.than2.dang.molly.dau = N.soGan(s, 'bon', 'hangsoc');
      const q = s.do.find((o) => o.k === 'hangsoc');
      ok(
        'bày xa không tính',
        (() => {
          s.do.push({ k: 'bon', i: q.i + 30, j: q.j, r: 0 });
          return N.viecNho(s, 'molly').co === 0;
        })(),
      );
      s.do.push({ k: 'bon', i: q.i + 14, j: q.j, r: 0 }, { k: 'bon', i: q.i + 14, j: q.j + 1, r: 0 });
      ok('bày gần thì đủ', N.viecNho(s, 'molly').du && N.soatNho(s).includes('molly'));
      s.do = s.do.filter((o) => o.k !== 'bon');
      ok('chốt rồi thì dời đi không mất', N.viecNho(s, 'molly').du);
    }
    {
      const s = dat('fred', 1),
        q = s.do.find((o) => o.k === 'hangsoc');
      s.do.push({ k: 'tuonglun', i: q.i + 13, j: q.j, r: 0 });
      s.than2.dang.fred.dau = 1;
      ok('món có sẵn chưa tính', !N.viecNho(s, 'fred').du);
      const t = s.do.pop();
      N.soatNho(s);
      s.do.push(t);
      ok('dời đi rồi bày lại thì tính', N.soatNho(s).includes('fred'));
    }
    {
      const s = dat('ron', 2);
      s.plots.forEach((p) => {
        p.crop = 'lua';
        p.g = 1;
      });
      const n = s.plots.length;
      ok('luống chín cùng lúc', n < 6 || N.soatNho(s).includes('ron'), n);
    }
    {
      const s = dat('hagrid', 0);
      ok('chưa đủ nặng', !N.baoCan(s, 'nhay', 1499).length && N.viecNho(s, 'hagrid').co === 1499);
      ok('đủ nặng', N.baoCan(s, 'nhay', 1520).includes('hagrid') && N.viecNho(s, 'hagrid').du);
    }
    {
      const s = dat('harry', 1);
      ok('mưa thiếu luống', !N.baoMua(s, true, { lua: 3 }).length);
      ok('mưa đủ luống', N.baoMua(s, false, { lua: 4 }).includes('harry'));
      const q = dat('luna', 2);
      ok('nét đẹp', !N.baoMua(q, false, {}).length && N.baoMua(q, true, {}).includes('luna'));
    }
    {
      const s = dat('molly', 3);
      ok('chụp nhầm người', !N.baoChup(s, [{ id: 'p-ron', sao: 3 }], ['bon']).length);
      ok('thiếu món', !N.baoChup(s, [{ id: 'p-molly', sao: 3 }], ['den']).length);
      ok('đúng cả hai', N.baoChup(s, [{ id: 'p-molly', sao: 2 }], ['bon']).includes('molly'));
    }
    {
      const s = dat('hermione', 0);
      ok('kho đủ thứ', N.soatNho(s).includes('hermione'));
    }
    ok(
      'Bill chờ Fleur',
      (() => {
        const s = traiPho();
        s.cuoi.b = 0;
        return !N.nhoDuoc(s, 'bill', 0);
      })(),
    );
  });
  nhom('gian lận bị chặn', () => {
    const goc = traiPho();
    V.moPho(goc);
    N.moNho(goc);
    ok('gốc sạch', !dungKhuon(goc).length, dungKhuon(goc));
    const t = goc.vp.tiem,
      [w] = N.dangNho(goc),
      chan = (ten, sua, ma) => {
        const s = sao(goc);
        s.luc = luc(nay(s), 12);
        sua(s);
        const k = [...kiem(goc, s, goc.luc, s.luc).loi, ...dungKhuon(s)];
        ok(`chặn: ${ten}`, k.includes(ma), k.join(' ') || 'lọt');
      };
    chan(
      'tự ghi đã giúp năm lần',
      (s) => {
        s.vp.so[t][0] = 5;
        s.dem.pho = 5;
      },
      'viec-pho',
    );
    chan(
      'xong mà không làm việc tay',
      (s) => {
        s.vp.so[t] = [1, s.vp.tuan, {}];
        s.vp.xong = 1;
        s.dem.pho = 1;
      },
      'viec-pho',
    );
    chan(
      'món của phố từ hư không',
      (s) => {
        s.co.vp_san = 1;
      },
      'viec-pho',
    );
    chan(
      'tuần tương lai',
      (s) => {
        s.vp.tuan += 3;
        s.vp.so[t][1] += 3;
      },
      'viec-pho',
    );
    chan(
      'góp quá',
      (s) => {
        s.vp.so[t][2] = { lua: 999 };
      },
      'viec-pho',
    );
    chan(
      'xoá sổ phố',
      (s) => {
        delete s.vp;
      },
      'di-lui',
    );
    chan(
      'tự ghi năm lời',
      (s) => {
        s.than2.ai[w][0] = 5;
        s.dem.than2 = 5;
      },
      'than2',
    );
    chan(
      'món bạn thân từ hư không',
      (s) => {
        s.co.th_ron = 1;
      },
      'than2',
    );
    chan(
      'bốn người cùng nhờ',
      (s) => {
        for (const q of AI_THAN.slice(0, 5)) {
          s.than2.ai[q] = [0, nay(s)];
          s.than2.dang[q] = {};
        }
      },
      'than2',
    );
    chan(
      'chưa đủ tim',
      (s) => {
        s.than[w] = [9, 20];
      },
      'than2',
    );
    chan(
      'xoá sổ lời nhờ',
      (s) => {
        delete s.than2;
      },
      'di-lui',
    );
    chan(
      'khoe thùng, chong chóng không có',
      (s) => {
        s.co.chongchong = 4;
      },
      'mon-xe',
    );
  });
  console.log(sai ? `${sai} chỗ sai` : 'đạt hết');
  process.exit(sai ? 1 : 0);
}

/* ---- bấm thật trong Chrome ---- */
const { moTrinhDuyet, moGame, RA, dungMay } = await import('./trinhduyet.mjs');
const CO = { dt: [390, 844], pc: [1280, 800], san: [1280, 800], ngang: [844, 390], hep: [320, 568] },
  [w, h] = CO[KIEU] ?? CO.dt,
  N0 = 60;
/** Trại chạy nhịp nhanh, vừa xong chương sáu, ai cũng đủ mười lăm tim. */
function mauTrang() {
  const s = traiPho();
  delete s.that;
  Object.assign(s, { day: N0, t: 0.35, weather: 'nang', next: 'nang', stage: 5, capNhan: 40 });
  for (const k in s.kim) s.kim[k] = 0;
  s.hog = { b: 14, tu: N0, gop: {} };
  s.cuoi.tu = N0;
  s.hogthu = { tu: N0 - 30, gui: {}, doc: [] };
  s.than = Object.fromEntries(AI_THAN.map((q) => [q, [15, 20]]));
  for (const k in s.bag) s.bag[k] = Math.min(s.bag[k], 300);
  return s;
}
if (process.env.GHI) {
  (await import('node:fs')).writeFileSync(process.env.GHI, JSON.stringify(mauTrang()));
  process.exit();
}
const br = await moTrinhDuyet(),
  g = await moGame(br, { w, h, cham: !['pc', 'san'].includes(KIEU), q: '?canh=0', nap: JSON.stringify(mauTrang()) }),
  p = g.page;
p.setDefaultTimeout(9000);
const E = (f, x) => p.evaluate(f, x),
  cho = (f, x, ms = 12000) => p.waitForFunction(f, x, { timeout: ms }),
  la = (t, d, x) => ok(`${KIEU}: ${t}`, d, x),
  chup = (n) => p.screenshot({ path: `${RA}phothan-${KIEU}-${n}.png` });
const bang = async (c) => {
    await cho((c) => document.querySelector('#sheet').open && !!document.querySelector(`#sheet ${c}`), c);
    await p.waitForTimeout(350);
  },
  dong = () =>
    E(() => {
      const d = document.querySelector('#sheet');
      if (d.open) d.close();
    });
/** Bảng không tràn ngang, nút đủ to, chữ không bị cắt. */
const gon = async (ten) => {
  const r = await E(() => {
    const B = document.querySelector('#sheet'),
      k = B.getBoundingClientRect(),
      hien = (e) => e.getBoundingClientRect().width > 0;
    return {
      ra: [...B.querySelectorAll('button,p,b,small,span,h2,h3')]
        .filter((e) => {
          const q = e.getBoundingClientRect();
          return q.width && (q.right > k.right + 1 || q.left < k.left - 1);
        })
        .slice(0, 3)
        .map((e) => e.textContent.slice(0, 40)),
      cuon: B.scrollWidth - B.clientWidth,
      nho: [...B.querySelectorAll('button')]
        .filter((e) => hien(e) && (e.getBoundingClientRect().height < 43.5 || e.getBoundingClientRect().width < 43.5))
        .map((e) => `${e.textContent.slice(0, 20)} ${e.getBoundingClientRect().height | 0}`),
      hinh: [...B.querySelectorAll('img')].filter((e) => e.complete && !e.naturalWidth).map((e) => e.src),
      rong: k.left >= -1 && k.right <= innerWidth + 1,
    };
  });
  la(`${ten}: gọn`, !r.ra.length && r.cuon <= 1 && !r.nho.length && !r.hinh.length && r.rong, r);
};
/* san: 26 món mới bày thật trên sân, và ba chỗ nối với tay người chơi: vẽ nét gọi mưa, quét luống, bấm máy ảnh */
if (KIEU === 'san') {
  try {
    await cho(() => trai.S.vp && trai.S.than2, null, 20000);
    const nho = (w, n, d = {}) =>
        E(
          ([w, n, d]) => {
            trai.S.than2 = { ngay: trai.S.day, ai: { [w]: [n, trai.S.day] }, dang: { [w]: d } };
          },
          [w, n, d],
        ),
      du = (w) => E((w) => trai.S.than2.dang[w].co, w),
      yen = () =>
        E(() => {
          document.querySelector('#hint').textContent = '';
        });
    await nho('harry', 1);
    await E(() => {
      trai.S.plots.forEach((q, i) => {
        q.crop = i < 5 ? 'lua' : 'dau';
        q.g = 0.3;
      });
    });
    await p.click('#dua');
    await p.waitForTimeout(400);
    {
      const x = w / 2,
        y = h * 0.42,
        r = 90;
      await p.mouse.move(x, y + r);
      await p.mouse.down();
      for (let i = 1; i <= 24; i++) {
        const t = (i / 24) * 6.2832;
        await p.mouse.move(x - Math.sin(t) * r, y + Math.cos(t) * r);
      }
      await p.mouse.move(x, y + r + 110, { steps: 10 });
      await p.mouse.up();
    }
    await cho(() => trai.S.than2.dang.harry.co === 1, null, 9000).catch(() => 0);
    la(
      'vẽ nét gọi mưa thì xong việc của Harry',
      (await du('harry')) === 1,
      await E(() => [trai.S.than2.dang, trai.S.plots.map((q) => q.crop + q.g.toFixed(2)).slice(0, 6)]),
    );
    await p.waitForTimeout(3500);
    await nho('bill', 0);
    await E(() => {
      trai.S.plots.forEach((q, i) => {
        Object.assign(q, { crop: 'lua', g: i ? 0.4 : 1 });
      });
    });
    await p.waitForTimeout(500);
    for (let k = 0; k < 3; k++) {
      const P = await E(() => {
        const f = trai.field.plots[0];
        return [-0.45, -0.15, 0.15, 0.45]
          .flatMap((z, i) => [
            [i % 2 ? 0.5 : -0.5, z],
            [i % 2 ? -0.5 : 0.5, z],
          ])
          .map(([a, b]) => trai.toScreen(f.x + a, 0.25, f.z + b));
      });
      await p.mouse.move(...P[0]);
      await p.mouse.down();
      for (const q of P.slice(1)) await p.mouse.move(...q, { steps: 6 });
      await p.mouse.up();
      await p.waitForTimeout(900);
      if (await E(() => !trai.S.plots[0].crop || trai.S.plots[0].g < 1)) break;
    }
    la(
      'gặt thì ghi số cân cho Bill',
      (await du('bill')) > 300,
      await E(() => [trai.S.than2.dang, trai.S.can, trai.S.plots[0]]),
    );
    await E(() => {
      const S = trai.S;
      S.day = 67;
      S.t = 0.35;
    });
    await p.waitForTimeout(2500);
    await E(() => {
      const S = trai.S,
        L = Object.keys(trai.R.ITEMS).filter((k) => /^(vp|th)_/.test(k));
      S.do = S.do.filter((o) => trai.R.ITEMS[o.k].nha || trai.R.ITEMS[o.k].ky === undefined);
      window.DAT = L.map((k, i) => {
        S.co[k] = 1;
        const o = trai.R.datGan(S, k, [4 + (i % 7) * 5, 12 + Math.floor(i / 7) * 5]);
        return [k, !!o];
      });
      trai.bay();
      return trai.taiHet();
    });
    la(
      '26 món đều có chỗ bày',
      await E(() => DAT.length === 26 && DAT.every((d) => d[1])),
      await E(() => DAT.filter((d) => !d[1])),
    );
    await p.waitForTimeout(3000);
    await yen();
    for (const [n, x, z, m] of [
      ['trai', 2, 8, 2.3],
      ['giua', 5, 8, 2.3],
      ['phai', 5, 4.5, 2.3],
    ]) {
      await E(
        ([x, z, m]) => {
          trai.S.t = 0.35;
          trai.view.pan.set(x, 0, z);
          trai.view.zoom = m;
        },
        [x, z, m],
      );
      await p.waitForTimeout(500);
      await dungMay(p);
      await chup(n);
    }
    const D = await E(() =>
      trai.S.do.filter((o) => /^(vp|th)_/.test(o.k)).map((o) => [o.k, ...trai.R.center(trai.R.ITEMS[o.k], o)]),
    );
    let cham = 0;
    for (const [k, x, z] of D.slice(0, 26)) {
      await yen();
      await E(
        ([x, z]) => {
          trai.view.zoom = 1.9;
          trai.view.pan.set(x - trai.view.t.x, 0, z - trai.view.t.z);
        },
        [x, z],
      );
      await p.waitForTimeout(250);
      await dungMay(p);
      const v = await E(([x, z]) => trai.toScreen(x, 0.8, z), [x, z]);
      await p.mouse.click(...v);
      await p.waitForTimeout(350);
      const c = await E(() => document.querySelector('#hint').textContent),
        muon = LOI_MON[k] ?? LOI_MON2[k];
      if (c === muon) cham++;
      else console.log('  ', k, JSON.stringify(c), v.map(Math.round));
      await dong();
    }
    console.log(`     chạm trúng ${cham} trên ${D.length} món`);
    la('chạm vào món thì nghe câu của món', cham >= 24, cham);
    await nho('molly', 3);
    await E(() => {
      const S = trai.S,
        m = trai.G.folk.by.molly;
      trai.R.datGan(S, 'bon', [Math.round(m.x * 2) + 14, Math.round(m.z * 2) + 14]);
      trai.bay();
    });
    la(
      'máy ảnh gọi đúng chỗ ghi',
      await E(() => {
        const o = trai.S.do.findLast((q) => q.k === 'bon'),
          [x, z] = trai.R.center(trai.R.ITEMS.bon, o),
          [a, b] = trai.toScreen(x, 0.5, z);
        trai.VM.chup([{ id: 'p-molly', sao: 2 }], { x: a, y: b, c: 300 });
        return trai.S.than2.dang.molly.co >= 1;
      }),
      await E(() => trai.S.than2.dang),
    );
    la('không báo lỗi', !g.loi.length, g.loi.slice(0, 4));
  } catch (e) {
    ok(`${KIEU}: chạy tới hết`, false, String(e.stack).slice(0, 500));
    await chup('hong');
  }
  await br.close();
  console.log(sai ? `${sai} chỗ sai` : 'đạt hết');
  process.exit(sai ? 1 : 0);
}
try {
  await cho(() => trai.S.vp && trai.S.than2, null, 20000);
  la('tuần đầu có tiệm nhờ', await E(() => trai.S.vp.tiem === 'bacaychoi'), await E(() => trai.S.vp));
  await p.waitForTimeout(400);
  la(
    'có câu giới thiệu',
    await E(() => /Phố Hogsmeade bắt đầu nhờ việc|muốn nhờ riêng/.test(document.querySelector('#hint').textContent)),
    await E(() => document.querySelector('#hint').textContent),
  );
  await chup('1-moi');
  /* dấu nhỏ trên đầu người đang nhờ */
  await E(() => {
    trai.S.than2 = {
      ngay: trai.S.day,
      ai: { ron: [0, trai.S.day - 4], luna: [0, trai.S.day - 2], molly: [0, trai.S.day] },
      dang: { ron: {}, luna: {}, molly: { dau: 0 } },
    };
    for (const q of ['ron', 'luna', 'molly']) {
      const a = trai.G.folk.by[q];
      a.on = true;
    }
    const r = trai.G.folk.by.ron;
    if (innerHeight < 500) trai.view.pan.set(r.x - trai.view.t.x, 0, r.z - trai.view.t.z);
  });
  await p.waitForTimeout(900);
  await dungMay(p);
  const dau = await E(() =>
    [...document.querySelectorAll('.dauNho')].map((e) => [
      e.getAttribute('aria-label'),
      e.hidden,
      e.getBoundingClientRect().width,
      e.getBoundingClientRect().x | 0,
      e.getBoundingClientRect().y | 0,
    ]),
  );
  la('ba người đều có dấu', dau.filter((d) => d[2] >= 43.9 || d[1]).length === 3 && dau.some((d) => !d[1]), dau);
  await chup('2-dau');
  const thay = dau.find((d) => !d[1]);
  if (thay) {
    await E(
      (t) => [...document.querySelectorAll('.dauNho')].find((e) => e.getAttribute('aria-label') === t).click(),
      thay[0],
    );
    await bang('.nhoDau');
    la('chạm dấu mở lời nhờ', await E(() => /nhờ riêng bạn/.test(document.querySelector('#sheet').textContent)));
    await dong();
  }
  /* Ron nhờ bánh bí: đưa hàng rồi nghe chuyện */
  await E(() => {
    trai.S.bag.banhbi = 9;
    trai.moThan();
  });
  await bang('[data-nho]');
  la(
    'người đang nhờ đứng đầu bảng Thân thiết',
    await E(() => {
      const L = [...document.querySelectorAll('#sheet [data-nho], #sheet details.than')];
      return L[0].dataset.nho === 'ron' && L[3].tagName === 'DETAILS';
    }),
  );
  await gon('thân thiết');
  await chup('3-than');
  await p.click('#sheet [data-nho=ron]');
  await bang('.nhoDau');
  await gon('lời nhờ');
  await chup('4-nho');
  await p.click('#sheet [data-dua=banhbi]');
  await p.waitForTimeout(200);
  la('đưa hàng thì trừ kho', await E(() => trai.S.bag.banhbi === 6));
  const xu = await E(() => trai.S.xu);
  await p.click('#sheet [data-xong]');
  await bang('[data-xay]');
  await gon('nghe chuyện');
  await chup('5-ke');
  la(
    'ghi sổ, không thêm Sickle',
    await E((x) => trai.S.than2.ai.ron[0] === 1 && !trai.S.than2.dang.ron && trai.S.xu === x, xu),
  );
  await p.keyboard.press('Escape');
  await cho(() => !document.querySelector('#sheet').open);
  await E(() => {
    trai.S.than2.ai.luna[0] = 3;
    trai.S.than2.dang.luna = {};
    trai.nhoBang('mo', 'luna');
  });
  await bang('.nhoDau');
  await gon('việc cân');
  await chup('6-can');
  await E(() => {
    trai.S.than2.ai.luna[0] = 2;
    trai.S.than2.dang.luna = { co: 1 };
    trai.nhoBang('mo', 'luna');
  });
  await p.waitForTimeout(400);
  await p.click('#sheet [data-xong]');
  await bang('.nhoMau');
  await chup('7-mau');
  la('được màu sơn', await E(() => trai.S.than2.ai.luna[0] === 3));
  await dong();
  await E(() => trai.nhoBang('lai', 'luna'));
  await bang('.nhoDau');
  await gon('đọc lại');
  await dong();
  /* sổ trại: một hàng ở Tuần này, một hàng ở Đường dài */
  await E(() => {
    trai.S.t = 0.35;
    trai.soTrai.moNgan = { tuan: true, duong: true };
    document.querySelector('#trai').click();
  });
  await cho(() => document.querySelector('#sheet').open);
  await p.waitForTimeout(700);
  if (!(await E(() => !!document.querySelector('#sheet [data-di="viecPho:"]')))) {
    await E(() => {
      document.querySelector('#sheet').close();
      document.querySelector('#trai').click();
    });
    await p.waitForTimeout(900);
  }
  la(
    'hàng trong thẻ Hôm nay',
    await E(
      () =>
        !!document.querySelector('#sheet [data-di="viecPho:"]') &&
        !!document.querySelector('#sheet [data-di="loiNho:"]'),
    ),
    await E(() => document.querySelector('#sheet').textContent.slice(0, 200)),
  );
  await E(() => document.querySelector('#sheet [data-di="viecPho:"]')?.scrollIntoView({ block: 'center' }));
  await chup('8-homnay');
  await p.click('#sheet [data-di="viecPho:"]');
  await bang('.phoGiay');
  await gon('việc ở phố');
  await chup('9-pho');
  /* làm đủ ba việc */
  for (let i = 0; i < 6; i++) {
    const n = await p.$('#sheet [data-gop]');
    if (!n) break;
    await n.click();
    await p.waitForTimeout(150);
  }
  la(
    'góp được hàng và món bếp',
    await E(() => Object.keys(trai.S.vp.so.bacaychoi[2]).length === 3),
    await E(() => trai.S.vp),
  );
  await E(() => {
    trai.S.dem.lua = (trai.S.dem.lua ?? 0) + 8;
    trai.hogBang?.moViecPho?.();
  });
  await p.waitForTimeout(500);
  await E(() => {
    document.querySelector('#sheet').scrollTop = 9999;
  });
  await p.waitForTimeout(150);
  await chup('10-du');
  await p.click('#sheet [data-xong]');
  await bang('[data-xay]');
  await gon('đoạn kết');
  await chup('11-ket');
  la('xong thì có quà', await E(() => trai.S.vp.xong === 1 && trai.S.vp.so.bacaychoi[0] === 1));
  await dong();
  /* sang phố: tiệm đang nhờ có dấu hiệu */
  await E(() => {
    trai.S.day += 7;
    trai.S.hog.tu = trai.S.day;
  });
  await cho(() => trai.S.vp.tiem !== 'bacaychoi', null, 15000);
  la('tuần sau tới tiệm khác', await E(() => trai.S.vp.tiem === 'keo'), await E(() => trai.S.vp));
  await E(() => {
    void trai.G.pho.vao();
  });
  await cho(() => trai.G.pho.o && document.querySelector('#luaFloo')?.hidden !== false, null, 30000);
  await p.waitForTimeout(1200);
  await dungMay(p);
  await E(() => {
    const P = trai.G.pho.ban;
    trai.view.pan.x = -14;
    P.khep?.();
  });
  await p.waitForTimeout(900);
  const pin = await E(() => {
    const e = [...document.querySelectorAll('.pin')].find(
      (q) => q.getAttribute('aria-label') === 'Tiệm đang nhờ ba việc',
    );
    const q = e?.getBoundingClientRect();
    return e && { an: e.hidden, x: q.x | 0, y: q.y | 0, w: q.width | 0, h: q.height | 0 };
  });
  la('tiệm đang nhờ có bong bóng', pin && !pin.an && pin.h >= 44, pin);
  await chup('12-phohoi');
  await E(() =>
    [...document.querySelectorAll('.pin')]
      .find((q) => q.getAttribute('aria-label') === 'Tiệm đang nhờ ba việc')
      .click(),
  );
  await bang('.phoGiay');
  la('bấm vào thì mở đúng tiệm', await E(() => /Công tước Mật/.test(document.querySelector('#sheet').textContent)));
  await chup('13-keo');
  await dong();
  await E(() => trai.G.pho.ve());
  await cho(() => !trai.G.pho.o, null, 20000);
  /* hai người nói, sổ ghé tiệm */
  await E(() => {
    const S = trai.S;
    S.vp = {
      tuan: S.vp.tuan,
      tiem: 'gion',
      dau: 0,
      xem: 1,
      so: { bacaychoi: [6, S.vp.tuan - 1, {}], keo: [2, S.vp.tuan - 2, {}], gion: [0, S.vp.tuan, {}] },
    };
    trai.hogBang.moViecPho();
  });
  await bang('.phoHai');
  await gon('tiệm giỡn');
  await chup('14-gion');
  await p.click('#sheet [data-so]');
  await bang('.phoSo');
  await p.click('#sheet .phoSo summary');
  await p.waitForTimeout(250);
  await gon('sổ ghé tiệm');
  await chup('15-so');
  await dong();
  la('không báo lỗi', !g.loi.length, g.loi.slice(0, 4));
} catch (e) {
  ok(`${KIEU}: chạy tới hết`, false, String(e.stack).slice(0, 500));
  await chup('hong');
}
await br.close();
console.log(sai ? `${sai} chỗ sai` : 'đạt hết');
process.exit(sai ? 1 : 0);
