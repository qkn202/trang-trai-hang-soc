// node kiem.mjs : luật máy chủ (src/kiem.js) và phép dọn trại cũ (src/doitrai.js). Người chơi thật không được bị báo
// nhầm, gian lận phải bị bắt.
import * as R from '../src/rules.js';
import * as T from '../src/luattro.js';
import { kiem, cuaCai, dungKhuon } from '../src/kiem.js';
import { laTraiCu, xemTrai, doiTrai } from '../src/doitrai.js';
import * as K from '../src/cap.js';
import { lamTay, lam as lamViec, lamLon } from './may.mjs';
import { chuyenNay, nghe } from '../src/chuyenngay.js';
import { choMayChu, tinhVu } from '../src/cup.js';
import * as T5 from '../src/than.js';
let sai = 0,
  dung = 0,
  giao = 0,
  dep = 0;
const la = (ten, ok, them = '') => {
    if (ok) dung++;
    else {
      sai++;
      console.log('SAI', ten, them);
    }
  },
  sao = (o) => JSON.parse(JSON.stringify(o));
const T0 = Date.UTC(2026, 11, 25, 2),
  PH = 60_000,
  rnd = (
    (h) => () =>
      (h = (h * 16807) % 2147483647) / 2147483647
  )(77);

/* 1. Người chơi máy giỏi nhất có thể: làm mọi việc ngay khi làm được, lưu cách nhau 5 giây tới vài giờ. */
let gop = {},
  nowL = 0;
const xong = {};
function lam(s) {
  lamViec(s, { gop });
  {
    const r = lamLon(s, nowL, { giu: 4000 });
    gop = r?.gop ?? {};
    if (r?.xong) xong[r.xong] = Math.max(xong[r.xong] ?? 0, K.doanLon(s, r.xong));
  }
  if (R.canRain(s)) R.castRain(s, 0.95);
  if (s.stage >= 3 && !s.mill) R.buildMill(s);
  const v = s.order.viec?.[0];
  if (v && v !== 'lun' && v !== 'gat' && v !== 'mua') {
    const k = v === 'xay' ? 'da' : v;
    for (let q = 0; q < 60; q++)
      if (R.buyItem(s, k, { i: -13 + (q % 26), j: 12 - Math.floor(q / 26) * 3, r: 0 })) break;
  }
  for (let q = 0; q < 3 && R.ready(s); q++) R.deliver(s);
  if (s.story >= R.STORY.length)
    s.cho?.forEach((o, i) => {
      const d = T5.duDep(s, o) && T5.kemDep(s, o);
      if (R.giaoCho(s, i) && d && T5.guiDep(s, o, d)) dep++;
    });
  lamTay(s, rnd() < 0.3);
  if (R.giaoGio(s)) giao++;
  {
    const c = chuyenNay(s);
    if (c) nghe(s, c);
  }
  if (s.stage >= 1) for (const k in R.NANG) if (s.xu > 4000) R.nangCap(s, k);
}
let bao = 0,
  lan = 0,
  chat = 0,
  lang = 0,
  gopTien = 0;
for (let ca = 0; ca < 6; ca++) {
  const s = R.newGame(ca + 3);
  let now = T0 + ca * 7 * PH,
    cu = sao(s),
    cuMs = now,
    xongMs = 0;
  s.luc = now;
  if (ca > 3) {
    s.mo = true;
  }
  if (ca === 5) {
    s.cu = { ten: 'Trại Giàu', cap: 60 };
    s.xu = 4_000_000;
    s.story = R.STORY.length;
    s.stage = 5;
    s.mill = true;
    s.phep.hoc = true;
    for (const k in s.kim) s.kim[k] = 0;
    R.dungVac(s);
    s.khu = ['ao', 'doi', 'sau', 'rung'];
    R.dungCuu(s);
    s.order = { ...R.EXTRA[0] };
    R.vaoNhipThat(s, now);
    R.doCho(s);
    for (const k in s.bag) s.bag[k] = 300;
    for (const k in K.LON) if (!K.LON[k].canh || R.datGan(s, k, K.LON[k].canh)) s.lon = { ...s.lon, [k]: { bac: 3 } };
    cu = sao(s);
  } // trại này đủ tiền và hàng để đi tới tận phần tu bổ
  for (let b = 0; b < 26_000; b++) {
    const buoc = rnd() < 0.002 ? 3600_000 * (1 + rnd() * 30) : 4000 + rnd() * 5000;
    now += buoc;
    if (s.that) R.denGio(s, now);
    else {
      R.tick(s, Math.min(buoc / 1000, 9));
      s.luc = now;
    }
    nowL = now;
    lam(s);
    if (rnd() < 0.35) R.tossGnome(s);
    if (R.xongChuong(s) && !s.that) R.vaoNhipThat(s, now);
    tinhVu(s, now);
    if (rnd() < 0.02) {
      const id = T.dangMo(s)[Math.floor(rnd() * 8)];
      if (id) {
        const m = T.recCua(s, id).xong + 1;
        if (now - xongMs > 11_000 && m <= 150) {
          T.thang(s, id, m, 1000, 3, R);
          xongMs = now;
        }
      }
    }
    if (now - cuMs > 5000 + rnd() * rnd() * 600_000) {
      const kq = kiem(cu, s, cuMs, now);
      lan++;
      if (!kq.ok) {
        if (bao++ < 5) console.log('  báo nhầm', ca, b, kq);
      }
      if (kq.toiDa) chat = Math.max(chat, kq.thuNhap / kq.toiDa);
      gopTien = Math.max(gopTien, ...Object.values(s.gopXu ?? { x: 0 }));
      cu = sao(s);
      cuMs = now;
    }
  }
  lang = Math.max(lang, s.lang?.n ?? 0);
  la(
    `trại máy ${ca} chơi hết truyện`,
    s.story >= R.STORY.length,
    JSON.stringify([s.story, s.order, s.viec, s.bag, s.xu, s.oven, s.cow, R.vuCua(s)]),
  );
}
la('người chơi máy có giao giỏ hội', giao > 0, giao);
la('người chơi máy có xây món lớn', Object.keys(xong).length >= 2, JSON.stringify(xong));
la(
  'người chơi máy có tu bổ',
  Object.values(xong).some((n) => n > 3),
  JSON.stringify(xong),
);
la('người chơi máy có giúp làng', lang > 1, lang);
la('người chơi máy có giao đẹp', dep > 5, dep);
la('người chơi máy có góp tiền từng phần', gopTien > 0, gopTien);
la(`không báo nhầm lần nào trong ${lan} lần lưu`, bao === 0, bao);
console.log(`   ${lan} lần lưu, thu nhập cao nhất bằng ${(chat * 100).toFixed(0)}% mức tối đa cho phép`);

/* 2. Gian lận: mỗi trò sửa một chỗ trong bản lưu rồi gửi sau 30 giây. */
const goc = R.newGame(5);
goc.story = R.STORY.length;
goc.stage = 5;
goc.mo = true;
for (const k in goc.kim) goc.kim[k] = 0;
goc.order = sao(R.EXTRA[0]);
goc.luc = T0;
R.vaoNhipThat(goc, T0);
R.doCho(goc);
goc.xu = 5000;
goc.dem = { lua: 50, dau: 40, bi: 20, sua: 20, banh: 30, banhbi: 10, don: 60, lun: 30 };
const GIAN = {
  'cộng Sickle': (s) => {
    s.xu += 100_000;
  },
  'cộng Sickle vừa phải': (s) => {
    s.xu += 900;
  },
  'giả số đơn': (s) => {
    s.dem.don += 40;
    s.xu += 12_000;
  },
  'giả số vụ gặt': (s) => {
    s.dem.bi += 200;
  },
  'giả thần lùn': (s) => {
    s.dem.lun += 500;
  },
  'giả mẻ bánh': (s) => {
    s.dem.banhbi += 30;
  },
  'sửa sang không trả tiền': (s) => {
    s.nang = { lo: 3, cu: 2 };
  },
  'thêm luống không mua': (s) => {
    s.plots.push({ ...sao(s.plots[0]), i: -12, j: -10 });
    s.plots.push({ ...sao(s.plots[0]), i: -12, j: 9 });
    s.plots.push({ ...sao(s.plots[0]), i: 8, j: -1 });
  },
  'nhảy 30 màn': (s) => {
    T.soTro(s).rec.sudoku = { xong: 30, diem: 1, chuoi: 1 };
  },
  'màn 151': (s) => {
    T.soTro(s).rec.sudoku = { xong: 151, diem: 1, chuoi: 1 };
  },
  'cân nặng bịa': (s) => {
    s.can = { bi: 9000 };
  },
  'cân cây lạ': (s) => {
    s.can = { vang: 1200 };
  },
  'quả bí giải nhất chưa có huy chương vàng': (s) => {
    s.can = { bi: 1400 };
    s.co.bigiai = 1;
  },
  'ván dở ở màn chưa mở': (s) => {
    T.soTro(s).rec.sudoku = { ...(s.tro.rec.sudoku ?? { xong: 0, diem: 0, chuoi: 1 }) };
    s.tro.rec.sudoku.do = { man: s.tro.rec.sudoku.xong + 5, d: '1.2', ms: 10 };
  },
  'ván dở nhét chữ lạ': (s) => {
    T.soTro(s).rec.sudoku = { ...(s.tro.rec.sudoku ?? { xong: 0, diem: 0, chuoi: 1 }) };
    s.tro.rec.sudoku.do = { man: 1, d: '<b>', ms: 10 };
  },
  'sao nhiều hơn màn': (s) => {
    T.soTro(s).rec.pvz = { ...(s.tro.rec.pvz ?? { xong: 0, diem: 0, chuoi: 1 }) };
    s.tro.rec.pvz.sao = '3'.repeat(s.tro.rec.pvz.xong + 9);
  },
  'pháo hoa chưa đủ sao': (s) => {
    T.soTro(s).rec = {};
    s.co.phaohoa = 1;
  },
  'trứng từ trên trời': (s) => {
    s.bag.trung += 90;
    s.dem.trung = 90;
  },
  'món chưa mở': (s) => {
    s.story = 12;
    s.order = R.STORY[12];
    s.bag.keo = 3;
  },
  'nấu vạc quá nhanh': (s) => {
    s.dem.keo = 40;
    s.bag.keo += 40;
  },
  'món hội không giao giỏ': (s) => {
    s.co.caythong = (s.co.caythong ?? 0) + 1;
  },
  'nhảy hết năm giỏ': (s) => {
    s.hoi = { ...(s.hoi ?? { tuan: 0, buoc: 0, ngay: 0, hom: 0, xong: 0 }) };
    s.hoi.xong += 1;
    s.co.conghoa = (s.co.conghoa ?? 0) + 1;
  },
  'mở đất không trả tiền': (s) => {
    s.khu = ['ao'];
  },
  'mở đất khi chưa đủ cấp': (s) => {
    s.khu = ['rung'];
    s.xu = 0;
  },
  'đất lạ': (s) => {
    s.khu = ['mattrang'];
  },
  'tu bổ khống': (s) => {
    s.lon = { guong: { bac: 3, tu: 4 } };
    s.cu = { ...(s.cu ?? {}), cap: 0 };
    s.xu = 0;
  },
  'tu bổ khi chưa xây xong': (s) => {
    s.lon = { guong: { bac: 1, tu: 2 } };
  },
  'tự khai cấp giữ': (s) => {
    s.capGiu = 90;
  },
  'món lớn mọc trong một đêm': (s) => {
    s.lon = { guong: { bac: 1 } };
    s.xu = 0;
  },
  'thợ làm xong tức thì': (s) => {
    s.xu += 0;
    s.tho = { k: 'guong', tu: T0, den: T0 + 1000, an: 0 };
    s.xu -= 5000;
  },
  'lều trại từ trên trời': (s) => {
    s.co.leutrai = 1;
  },
  'khai đã mua xe hàng': (s) => {
    s.hang = { leutrai: 2 };
    s.co.leutrai = 2;
  },
  'nâng cấp trại cũ': (s) => {
    s.cu = { ...(s.cu ?? {}), cap: 99 };
  },
  'nhận quà cấp chưa tới': (s) => {
    s.capNhan = 80;
  },
  'cuộn len khi chưa có cừu': (s) => {
    s.bag.len = 9;
  },
  'góp khống hàng xây': (s) => {
    s.gop = { guong: { lua: 900 } };
  },
  'sân bóng dựng sẵn': (s) => {
    s.co.sanbong = 1;
  },
  'chỉnh giờ tới tương lai': (s) => {
    s.luc += 9 * 3600_000;
  },
  'nhảy mùa': (s) => {
    s.that.ngay += 3;
  },
  'xóa sổ đếm': (s) => {
    s.dem.don = 0;
  },
  'bậc lạ': (s) => {
    s.nang = { lo: 9 };
  },
  'số âm': (s) => {
    s.bag.lua = -5;
  },
  'món lạ': (s) => {
    s.do.push({ k: 'vang', i: 0, j: 0 });
  },
  'hai món đè nhau': (s) => {
    s.do.push({ ...sao(s.do[0]) });
  },
};
{
  /* trại lưu trước khi đổi cách tính cấp: đất đã mở, quà đã nhận phải còn hợp lệ */
  const s = sao(goc);
  delete s.nhip2;
  s.dem = { ...s.dem, don: 420 };
  const { canCap, capTrai, capMo, giuCap, nhanCap } = await import('../src/cap.js');
  let n = 1,
    co = (await import('../src/cap.js')).knCua(s);
  while (n < 80 && co >= 60 + 32 * n) co -= 60 + 32 * n++;
  s.capNhan = n;
  giuCap(s);
  la('trại lưu trước đây giữ cấp cũ để mở đất', capMo(s) === n && capTrai(s) < n && canCap(1) === 96, [
    n,
    capTrai(s),
    capMo(s),
  ]);
  la('quà đã nhận không bị coi là gian', !dungKhuon(s).includes('cap'));
  la('không được tặng lại quà cũ', nhanCap(s) === null);
  const q = JSON.stringify(s);
  giuCap(s);
  la('chỉ đổi một lần', JSON.stringify(s) === q);
}
la('không đổi gì thì hợp lệ', kiem(goc, sao(goc), T0, T0 + 30_000).ok);
for (const [ten, f] of Object.entries(GIAN)) {
  const s = sao(goc);
  f(s);
  const k = kiem(goc, s, T0, T0 + 30_000);
  la(`bắt được: ${ten}`, !k.ok, JSON.stringify(k));
}
{
  const s = sao(goc);
  T.soTro(s).rec.sudoku = { xong: 1, diem: 1, chuoi: 1 };
  {
    const q = sao(goc);
    la(
      'giữ ván dở hợp lệ',
      T.giuVan(q, 'sudoku', { man: 1, d: '0.12-a', ms: 900 }) && kiem(goc, q, T0, T0 + 30_000).ok,
    );
    la(
      'ván dở sai khuôn bị từ chối',
      !T.giuVan(q, 'sudoku', { man: 99, d: '1', ms: 1 }) && q.tro.rec.sudoku.do.man === 1,
    );
  }
  la('một màn mới có vé thì được', kiem(goc, s, T0, T0 + 30_000, { sudoku: 1 }).ok);
  la('một màn mới không vé thì bị giữ lại', kiem(goc, s, T0, T0 + 30_000, {}).loi.join() === 've-sudoku');
}

{
  /* thợ đang làm dở: chờ đủ ngày thì được, tự rút ngắn hoặc tự cho xong thì bị bắt */
  const G = 36e5,
    xay = sao(goc);
  xay.cu = { ten: 'Thử', cap: 40 };
  xay.tho = { k: 'guong', tu: T0 - 6 * G, den: T0 + 18 * G, an: 0 };
  const sau = (f, giay) => {
      const s = sao(xay);
      f(s);
      return kiem(xay, s, T0, T0 + giay * 1000);
    },
    xong = (s) => {
      s.tho = null;
      s.lon = { guong: { bac: 1 } };
    };
  la('thợ đang làm thì hợp lệ', sau(() => {}, 30).ok, JSON.stringify(sau(() => {}, 30)));
  la(
    'đủ ngày thì thợ xong hợp lệ',
    sau((s) => {
      xong(s);
      s.luc = T0 + 19 * G;
      s.that = { ...s.that, ngay: R.ngayThat(T0 + 19 * G) };
    }, 19 * 3600).ok,
    JSON.stringify(
      sau((s) => {
        xong(s);
        s.luc = T0 + 19 * G;
        s.that = { ...s.that, ngay: R.ngayThat(T0 + 19 * G) };
      }, 19 * 3600),
    ),
  );
  la('bắt được: cho thợ xong trước giờ', sau(xong, 30).loi.includes('tho'));
  la(
    'bắt được: rút ngắn ngày công',
    sau((s) => {
      s.tho.den = T0 + 60_000;
    }, 30).loi.includes('tho'),
  );
}

/* 3. Dọn trại cũ: bản lưu dựng đúng dạng của game đang chạy. */
const o = {
  version: 9,
  parkName: '  Trại   của Thảo ',
  level: 87,
  xp: 12,
  galleons: 1_234_567,
  fameRank: 0,
  buildings: [],
  puzzleArcade: { sudokuStage: 61, sudokuCleared: 60, blockStage: 9 },
  bonusArcade: {
    pvz: { unlockedStage: 151, clearedStages: 150, highestVerifiedStage: 150, bestScore: 88_000, bestCombo: 9 },
    screw_jam: { clearedStages: 3, highestVerifiedStage: 3 },
  },
  legacyStageRecords: { pvz: 2345 },
};
for (let i = 0; i < 40; i++)
  o.buildings.push({ itemId: i % 3 ? 'farmland_plot' : 'farmland_plot_stone', gx: i, gy: 0 });
for (let i = 0; i < 300; i++)
  o.buildings.push({
    itemId: ['path_stone', 'rose_bush', 'pine_tree', 'garden_lamp', 'wooden_fence'][i % 5],
    gx: i,
    gy: 1,
  });
for (let i = 0; i < 25; i++) o.buildings.push({ itemId: 'bakery', gx: i, gy: 2 });
const truoc = JSON.stringify(o);
la('nhận ra trại cũ', laTraiCu(o));
la('trại mới không bị nhận nhầm', !laTraiCu({ game: 'hang-soc-2', trai: goc }));
const n = doiTrai(o, T0, R, T);
la('Sickle giữ nguyên', n.xu === 1_234_567);
la(
  'số màn giữ nguyên',
  n.tro.rec.sudoku.xong === 60 &&
    n.tro.rec.blocks.xong === 8 &&
    n.tro.rec.pvz.xong === 150 &&
    n.tro.rec.screw_jam.xong === 3,
  JSON.stringify(n.tro.rec),
);
la('kỷ lục tháp cũ còn', n.cu.kyLuc.pvz === 2345);
la('có biển tên trại', n.do.some((q) => q.k === 'bien') && n.cu.ten === 'Trại của Thảo');
la('món kỷ niệm của trò đã qua màn 10', n.co.bunhin2 === 1 && n.co.dongho === 1 && !n.co.coden);
la('luống cất kho không quá 6', n.co.luong === 6);
la('bậc sửa sang theo cấp', n.nang.lo === 2 && n.nang.cu === 2);
la('bản cũ không bị sửa', JSON.stringify(o) === truoc);
la('trại mới đúng khuôn', dungKhuon(n).length === 0, dungKhuon(n));
la('mở lại được', !!R.moTrai(sao(n)) && R.moTrai(sao(n)).xu === 1_234_567);
la('chơi được ngay trò đã qua màn', T.moDuoc(n, 'pvz') && !T.moDuoc(n, 'spot_diff'));
la('máy chủ Cúp thấy đủ màn cũ', choMayChu(n, T0).bonusArcade.pvz.clearedStages === 150);
la(
  'đồ tặng không tính là của cải',
  cuaCai(n) ===
    1_234_567 +
      [2, 2, 2, 2, 2, 2].reduce(
        (a, b, i) =>
          a +
          Object.values(R.NANG)
            [i].gia.slice(0, b)
            .reduce((x, y) => x + y, 0),
        0,
      ),
);
{
  const s = sao(n);
  s.luc = T0 + 9000;
  s.story = 1;
  s.order = R.STORY[1];
  s.xu += R.STORY[0].xu;
  s.dem = { lua: 2, don: 1 };
  la('lần lưu đầu sau khi dọn hợp lệ', kiem(n, s, T0, T0 + 60_000).ok, JSON.stringify(kiem(n, s, T0, T0 + 60_000)));
  s.xu += 50_000;
  la('độn tiền lúc dọn thì bị bắt', !kiem(n, s, T0, T0 + 60_000).ok);
}
for (const hong of [
  { level: 1, galleons: 0, buildings: [] },
  { level: 'x', galleons: NaN, buildings: [{}, null] },
  { level: 20, galleons: -5, buildings: [], parkName: 7, bonusArcade: null, puzzleArcade: null },
])
  la('trại cũ thiếu chỗ vẫn dọn được', laTraiCu(hong) ? dungKhuon(doiTrai(hong, T0, R, T)).length === 0 : true);
{
  const x = xemTrai(o, T.DS, T.MAN);
  la('tóm tắt đúng', x.cap === 87 && x.tongMan === 60 + 8 + 150 + 3 && x.nha === 25, JSON.stringify(x));
}

/* 4. Việc 10: quà chọn trong ngày, màu theo cấp, hội mùa mới, bác Molly ươm hoa, mốc giống lạ. */
{
  const { chonQuaNgay, homNay } = await import('../src/homnay.js');
  const { macAo } = await import('../src/ao.js');
  const { GIONG, ghiGiong } = await import('../src/laigiong.js');
  const chuan = () => {
    const s = sao(goc);
    for (const k in s.bag) if (k === 'phan' || R.coMon(s, k)) s.bag[k] = 40;
    s.capNhan = K.capTrai(s);
    return s;
  };
  /* gian lận phải bị bắt */
  {
    const t = chuan();
    const h = homNay(t);
    h.L = ['lon', 'qua', 'lon'];
    t.sang.lon = null;
    t.sang.qua = null;
    chonQuaNgay(t, 2);
    const gianHai = sao(t);
    gianHai.bag.phan += 2;
    gianHai.dem.homnay = (gianHai.dem.homnay ?? 0) + 1;
    la('bắt được: nhận quà ngày hai lần trong một ngày', kiem(t, gianHai, T0, T0 + 30_000).loi.includes('homnay'));
    const gianDo = sao(t);
    gianDo.co.raotrang = (gianDo.co.raotrang ?? 0) + 3;
    la('bắt được: tự cộng đồ trang trí ngày khi đã nhận quà', !kiem(t, gianDo, T0, T0 + 30_000).ok);
    const gianMau = chuan();
    gianMau.capNhan = 10;
    gianMau.ao = { nha: { m: 'lasen' } };
    la('bắt được: mặc màu chưa tới cấp 21', kiem(chuan(), gianMau, T0, T0 + 30_000).loi.includes('ao'));
    const gianCoMau = chuan();
    gianCoMau.ao = { co: ['m.lasen'] };
    la('bắt được: nhét màu theo cấp vào danh sách mua', kiem(chuan(), gianCoMau, T0, T0 + 30_000).loi.includes('ao'));
    const truocUom = chuan(),
      gianUom1 = sao(truocUom);
    R.uomHoa(gianUom1);
    R.uomHoa(gianUom1);
    R.uomHoa(gianUom1);
    gianUom1.hom.uom = 4;
    gianUom1.co.bon = (gianUom1.co.bon ?? 0) + 1;
    la(
      'bắt được: ươm hoa 4 lần trong một ngày (sổ đếm)',
      kiem(truocUom, gianUom1, T0, T0 + 30_000).loi.includes('uom'),
    );
    const gianUom2 = sao(truocUom);
    R.uomHoa(gianUom2);
    R.uomHoa(gianUom2);
    R.uomHoa(gianUom2);
    gianUom2.bag.phan -= 4;
    gianUom2.co.bon += 1;
    la(
      'bắt được: ươm hoa 4 lần trong một ngày (giấu sổ đếm)',
      kiem(truocUom, gianUom2, T0, T0 + 30_000).loi.includes('uom'),
    );
  }
  /* bản lưu thật thì sạch */
  {
    for (let chon = 0; chon < 3; chon++) {
      const a = chuan();
      a.lai = { phan: { 'lua-tim': 1 }, co: [], chon: {}, moc: 0 };
      const b = sao(a),
        h = homNay(b);
      h.L = ['lon', 'qua', 'lon'];
      b.sang.lon = null;
      b.sang.qua = null;
      const q = chonQuaNgay(b, chon),
        kq = kiem(a, b, T0, T0 + 30_000);
      la(`chọn quà ngày thật (thẻ ${chon + 1}) hợp lệ`, !!q && kq.ok, JSON.stringify(kq));
    }
    const a = chuan();
    while (K.capTrai(a) < 20) a.dem.don += 5;
    a.capNhan = 20;
    const b = sao(a);
    while (K.capTrai(b) < 21) {
      b.dem.lua += 8;
      b.dem.don += 4;
    }
    const dt = 3 * 86_400_000;
    R.denGio(b, T0 + dt);
    K.nhanCap(b);
    macAo(b, 'nha', 'm', 'lasen');
    macAo(b, 'kho', 'g', 'gohong');
    const kMau = kiem(a, b, T0, T0 + dt);
    la('lên cấp 21 và mặc màu theo cấp hợp lệ', kMau.ok && cuaCai(b) === cuaCai(a), JSON.stringify(kMau));
    const TH = Date.UTC(2026, 11, 25, 18),
      h0 = chuan();
    h0.phep.hoc = true;
    R.vaoNhipThat(h0, TH);
    h0.lai = { phan: { 'bi-trang': 1 }, co: [], chon: {}, moc: 0 };
    R.hoiNay(h0);
    const h1 = sao(h0);
    for (let d = 0; d < 4; d++) {
      if (d) R.denGio(h1, TH + d * 86_400_000);
      for (const k in h1.bag) if (k === 'phan' || R.coMon(h1, k)) h1.bag[k] = 40;
      lamTay(h1);
      lamTay(h1);
      lamTay(h1);
      R.giaoGio(h1);
    }
    const kHoi = kiem(h0, h1, TH, TH + 4 * 86_400_000);
    la(
      'giao 4 giỏ hội mùa mới (phấn và bồn hoa) hợp lệ',
      kHoi.ok && (h1.co.bon ?? 0) >= (h0.co.bon ?? 0) + 2,
      JSON.stringify(kHoi),
    );
    const u0 = chuan(),
      u1 = sao(u0);
    R.uomHoa(u1);
    R.uomHoa(u1);
    R.uomHoa(u1);
    const kUom = kiem(u0, u1, T0, T0 + 30_000);
    la('bác Molly ươm hoa 3 lần trong ngày hợp lệ', kUom.ok, JSON.stringify(kUom));
    const l0 = chuan();
    l0.xu = 300_000;
    for (const k of ['ao', 'doi', 'sau', 'rung']) {
      while (K.capTrai(l0) < K.DAT_MO[k].cap) l0.dem.don += 5;
      K.nhanCap(l0);
      K.moDat(l0, k);
    }
    l0.lai = { phan: {}, co: [], chon: {}, moc: 0 };
    const l1 = sao(l0);
    for (const id of Object.keys(GIONG)) {
      l1.stats.harvests += GIONG[id][4] + 1;
      l1.lai.phan[id] = GIONG[id][4];
      l1.plots[0].crop = null;
      ghiGiong(l1, 0, id);
    }
    const kLai = kiem(l0, l1, T0, T0 + 10 * 86_400_000);
    la('đủ 16 giống lạ với mốc quà mới (boncham, xichdu) hợp lệ', kLai.ok, JSON.stringify(kLai));
  }
}

/* 5. Việc 11: chậu giống lạ — chậu của giống chưa có hoặc quá 2 chậu là gian lận; 1–2 chậu của giống đã có thì hợp
   lệ. */
{
  const { uomChau } = await import('../src/laigiong.js');
  const chuan = () => {
    const s = sao(goc);
    s.bag.phan = 20;
    s.capNhan = K.capTrai(s);
    s.lai = { phan: {}, co: ['lua-tim'], chon: {}, moc: 0 };
    return s;
  };
  const a = chuan();
  const chuaCoKho = sao(a);
  chuaCoKho.co['chau_bi-trang'] = 1;
  la('bắt được: chậu trong kho của giống chưa có', kiem(a, chuaCoKho, T0, T0 + 30_000).loi.includes('mon-lai'));
  const timO = (q, k) => {
    for (let j = 9; j > -8; j--) for (let i = -9; i < 9; i++) if (R.canPut(q, k, { i, j, r: 0 })) return { i, j, r: 0 };
    return null;
  };
  const chuaCoSan = sao(a);
  chuaCoSan.do.push({ k: 'chau_bi-trang', ...timO(chuaCoSan, 'chau_bi-trang'), cu: 1 });
  la('bắt được: chậu ngoài sân của giống chưa có', kiem(a, chuaCoSan, T0, T0 + 30_000).loi.includes('mon-lai'));
  const qua2Kho = sao(a);
  qua2Kho.co['chau_lua-tim'] = 3;
  la('bắt được: 3 chậu trong kho của một giống', kiem(a, qua2Kho, T0, T0 + 30_000).loi.includes('mon-lai'));
  const qua2Gop = sao(a);
  qua2Gop.co['chau_lua-tim'] = 1;
  qua2Gop.do.push({ k: 'chau_lua-tim', ...timO(qua2Gop, 'chau_lua-tim'), cu: 1 });
  qua2Gop.do.push({ k: 'chau_lua-tim', ...timO(qua2Gop, 'chau_lua-tim'), cu: 1 });
  la('bắt được: 2 chậu ngoài sân + 1 chậu trong kho', kiem(a, qua2Gop, T0, T0 + 30_000).loi.includes('mon-lai'));
  const chauLa = sao(a);
  chauLa.co.chau_vang = 1;
  la('bắt được: khóa chậu lạ trong s.co', kiem(a, chauLa, T0, T0 + 30_000).loi.includes('mon-la'));
  const that = sao(a);
  uomChau(that, 'lua-tim');
  uomChau(that, 'lua-tim');
  R.buyItem(that, 'chau_lua-tim', timO(that, 'chau_lua-tim'));
  const kq = kiem(a, that, T0, T0 + 30_000);
  la(
    'ươm 2 chậu của giống đã có (1 bày sân, 1 trong kho) hợp lệ và không tăng của cải',
    kq.ok && cuaCai(that) === cuaCai(a),
    JSON.stringify(kq),
  );
}

/* 6. Việc 31: chặng Cao Thủ sau màn 150 — ct 0..99999 chỉ khi xong === 150 và thuộc CAO_THU, không lùi, tính chung
   hạn mức ván. */
{
  const a = sao(goc);
  T.soTro(a).rec.pvz = { xong: 150, diem: 100, chuoi: 1, sao: '2'.repeat(150) };
  a.tro.rec.spot_diff = { xong: 150, diem: 100, chuoi: 1, sao: '2'.repeat(150) };
  la('trại cũ xong 150 không có ct vẫn hợp lệ', kiem(a, sao(a), T0, T0 + 30_000).ok);
  const b = sao(a);
  T.thang(b, 'pvz', 151, 500, 2, R, 3);
  T.thang(b, 'pvz', 152, 500, 2, R, 3);
  T.giuVan(b, 'pvz', { man: 153, d: '1.2', ms: 300 });
  la(
    'chơi 2 màn Cao Thủ hợp lệ và có vé',
    kiem(a, b, T0, T0 + 60_000, { pvz: 2 }).ok,
    JSON.stringify(kiem(a, b, T0, T0 + 60_000, { pvz: 2 })),
  );
  la('bắt được: vượt vé ván Cao Thủ', kiem(a, b, T0, T0 + 60_000, { pvz: 1 }).loi.join() === 've-pvz');
  const nhay = sao(a);
  nhay.tro.rec.pvz.ct = 25;
  la('bắt được: nhảy cóc nhiều màn Cao Thủ', kiem(a, nhay, T0, T0 + 30_000).loi.includes('man-pvz'));
  const som = sao(a);
  som.tro.rec.pvz.xong = 149;
  som.tro.rec.pvz.sao = '2'.repeat(149);
  som.tro.rec.pvz.ct = 1;
  la('bắt được: có ct khi chưa xong 150', kiem(a, som, T0, T0 + 30_000).loi.includes('ct-la'));
  const soi = sao(a);
  soi.tro.rec.spot_diff.ct = 1;
  la('bắt được: ct ở Soi Tranh', kiem(a, soi, T0, T0 + 30_000).loi.includes('ct-la'));
  const le = sao(a);
  le.tro.rec.pvz.ct = 1.5;
  la('bắt được: ct số lẻ', kiem(a, le, T0, T0 + 30_000).loi.includes('ct-la'));
  const c0 = sao(a);
  c0.tro.rec.pvz.ct = 4;
  const lui = sao(c0);
  lui.tro.rec.pvz.ct = 3;
  la('bắt được: ct lùi', kiem(c0, lui, T0, T0 + 30_000).loi.includes('lui-pvz'));
}
{
  const s = sao(goc);
  delete s.that;
  s.day += 7;
  la('bắt được: bỏ giờ thật', kiem(goc, s, T0, T0 + 30_000).loi.includes('di-lui'));
}
{
  /* xong chương một mà không bao giờ ghi that thì giữ được nhịp nhanh mãi: giao thêm đơn là phải có that */
  const a = R.newGame(5);
  a.luc = T0;
  while (!R.xongChuong(a)) {
    for (const [k, n] of Object.entries(a.order.need ?? {})) a.bag[k] = n;
    if (a.order.viec) a.viec = a.order.viec[1];
    R.deliver(a);
  }
  const b = sao(a);
  b.dem.don += 1;
  const c = sao(b);
  R.vaoNhipThat(c, T0);
  const loi = (q) => kiem(a, q, T0, T0 + 30_000).loi;
  la('bắt được: xong chương một, giao thêm đơn mà vẫn nhịp nhanh', loi(b).includes('nhip'), loi(b));
  la('lưu giữa cảnh hết chương, chưa giao gì thêm, thì không sao', !loi(sao(a)).includes('nhip'), loi(sao(a)));
  la('đã sang giờ thật thì giao đơn bình thường', !loi(c).includes('nhip'), loi(c));
}
console.log(sai ? `${sai} SAI, ${dung} đúng` : `Đúng cả ${dung}`);
process.exit(sai ? 1 : 0);
