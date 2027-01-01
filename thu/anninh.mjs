// node anninh.mjs : mười lỗ hổng của máy chủ viết sẵn và bộ chống gian lận, tìm ra ngày 2027-01-01. Kiểu gian nào cũng
// phải bị chặn, người chơi thật thì không bao giờ bị báo nhầm.
import * as MC from '../may-chu/trangtrai.js';
import * as R from '../src/rules.js';
import * as T from '../src/luattro.js';
import { kiem, kiemDoi, dungKhuon } from '../src/kiem.js';
import { doiTrai } from '../src/doitrai.js';
import { chuKy } from '../src/cup.js';
import { soGop } from '../may-chu/cupnha.js';
import { lam, lamTay } from './may.mjs';
import * as VT from '../src/thamviec.js';
import { tuanTrai as VT_TUAN } from '../src/cap.js';
const { taoTrangTrai, khoNho, GIOI } = MC,
  PH = 60_000,
  H = 36e5,
  D = 24 * H,
  T0 = Date.UTC(2026, 11, 25, 17),
  sao = (o) => structuredClone(o); // T0: 0 giờ thứ Bảy, giờ Việt Nam
let sai = 0,
  dem = 0;
const dung = (dk, ten, them = '') => {
  dem++;
  if (!dk) {
    sai++;
    console.log('SAI', ten, typeof them === 'string' ? them : JSON.stringify(them));
  }
};
/** Một phần hỏng giữa chừng thì tính là sai, các phần sau vẫn chạy. */
const phan = async (ten, f) => {
  try {
    await f();
  } catch (e) {
    dung(false, `${ten} ném lỗi`, String(e.message).slice(0, 160));
  }
};
const giao = (s) => {
  const o = s.order;
  for (const [k, n] of Object.entries(o.need ?? {})) s.bag[k] = (s.bag[k] ?? 0) + n;
  if (o.viec) s.viec = o.viec[1];
  return R.deliver(s);
};
/** Trại chơi đúng luật tới việc thứ `toi`, chạy giờ thật từ lúc ms. */
const trai = (ms, toi = R.CHUONG1) => {
  const s = R.newGame(7);
  s.mo = s.gap = true;
  s.phep.hoc = true;
  while (s.story < R.CHUONG1) giao(s);
  R.vaoNhipThat(s, ms);
  for (let i = 0; s.story < toi && i < 400; i++) giao(s);
  s.dem ??= {};
  return s;
};
const HO = { an: { ten: 'An', nha: 'Slytherin' }, gian: { ten: 'Gian', nha: 'Slytherin' } };
function may(them = {}) {
  const o = { gio: T0 + 10 * H, bao: [] },
    kho = khoNho(),
    M = taoTrangTrai({
      kho,
      gio: () => o.gio,
      nguoi: async (u) => HO[u] ?? { ten: u, nha: 'Slytherin' },
      bao: async (u, l) => o.bao.push([u, l]),
      ...them,
    });
  const goi = (t, q = {}) =>
    JSON.stringify({
      game: 'hang-soc-2',
      v: 1,
      lastSavedAt: o.gio,
      level: 1,
      galleons: t.xu,
      hpvnInboxSeq: t.thu ?? 0,
      trai: t,
      ...q,
    });
  return Object.assign(o, {
    kho,
    M,
    goi,
    h: (u) => kho.D.get(u) ?? {},
    trai: (u) => JSON.parse(kho.D.get(u).save).trai,
    tai: (u) => M.xuLy(u, u, { op: 'load' }),
    luu: (u, t, q) => M.xuLy(u, u, { op: 'save', save: goi(t, q) }),
    dat: (u, t) => kho.D.set(u, { save: goi(t), nhan: o.gio }),
  });
}

/* ---- S1. lần lưu đầu có mốc giờ ---- */
/** Chơi thật từ trại mới tinh, làm mọi việc nhanh nhất có thể trong bấy nhiêu phút. */
function choiThat(hat, tu, phut) {
  const s = R.newGame(hat);
  let now = tu;
  s.luc = now;
  for (const het = tu + phut * PH; now < het; ) {
    now += 4000;
    if (s.that) R.denGio(s, now);
    else {
      R.tick(s, 4);
      s.luc = now;
    }
    lam(s);
    if (R.canRain(s)) R.castRain(s, 0.95);
    if (s.stage >= 3 && !s.mill) R.buildMill(s);
    const v = s.order.viec?.[0];
    if (v && v !== 'lun' && v !== 'gat' && v !== 'mua') {
      const k = v === 'xay' ? 'da' : v;
      for (let q = 0; q < 60; q++)
        if (R.buyItem(s, k, { i: -13 + (q % 26), j: 12 - Math.floor(q / 26) * 3, r: 0 })) break;
    }
    for (let q = 0; q < 3 && R.ready(s); q++) R.deliver(s);
    s.cho?.forEach((_, i) => R.giaoCho(s, i));
    if (now % 12_000 < 4000) R.tossGnome(s);
    if (R.xongChuong(s) && !s.that) R.vaoNhipThat(s, now);
  }
  return s;
}
await phan('S1', async () => {
  const m = may(),
    g = trai(m.gio, 9);
  g.dem.don += 5000;
  g.xu += 1_000_000;
  g.luc = m.gio;
  await m.tai('gian');
  await m.luu('gian', g);
  dung(
    m.h('gian').nghi?.loi.includes('tien') && m.h('gian').nghi.loi.includes('don'),
    'S1 lần lưu đầu mang một triệu Sickle không bị giữ',
    m.h('gian').nghi,
  );
  dung((await m.M.rutSickle('gian', 1_000_000)).code === 'LOCKED', 'S1 vẫn đổi được tiền');
  for (const phut of [1, 10, 45, 180])
    for (const hat of [3, 8, 21]) {
      const q = may();
      await q.tai('an');
      const s = choiThat(hat, q.gio, phut);
      q.gio += phut * PH;
      const r = await q.luu('an', s);
      dung(r.result && !q.h('an').nghi, `S1 chơi thật ${phut} phút rồi lưu lần đầu bị báo nhầm`, [
        r.code,
        q.h('an').nghi,
        s.story,
      ]);
    }
  {
    const q = may();
    await q.tai('gian');
    const s = trai(q.gio);
    q.gio += 30 * D;
    R.denGio(s, q.gio);
    s.dem.lua = 600_000;
    s.dem.don += 2_000_000;
    s.xu += 100_000_000;
    await q.luu('gian', s);
    dung(q.h('gian').nghi, 'S1 chờ ba mươi ngày rồi lưu lần đầu với trăm triệu Sickle');
  }
});

/* ---- S2. mỗi thư Sickle chỉ được tính tiền một lần ---- */
await phan('S2', async () => {
  const m = may(),
    s = trai(m.gio);
  m.dat('gian', s);
  await m.M.chuyenSickle('gian', 5000);
  const thu = (await m.tai('gian')).result.inbox,
    t = m.trai('gian'),
    nghi = [];
  let sach = 0;
  for (let i = 0; i < 5; i++) {
    m.gio += PH;
    R.denGio(t, m.gio);
    R.nhanThu(t, thu);
    await m.luu('gian', t);
    if (!m.h('gian').nghi) sach = m.trai('gian').xu - s.xu;
    nghi.push(m.h('gian').nghi?.loi.includes('tien') ?? false);
    m.gio += PH;
    R.denGio(t, m.gio);
    t.thu = 0;
    await m.luu('gian', t);
  }
  dung(sach === 5000, 'S2 đọc lại một thư nhiều lần mà vẫn sạch', sach);
  dung(!nghi[0] && nghi.slice(1).every(Boolean), 'S2 vòng đầu là thật, từ vòng hai phải bị giữ', nghi);
  const q = may(),
    a = trai(q.gio);
  q.dat('an', a);
  await q.tai('an');
  q.gio += PH;
  await q.luu('an', a);
  await q.M.chuyenSickle('an', 700);
  q.gio += 2 * H;
  R.denGio(a, q.gio);
  R.nhanThu(a, (await q.tai('an')).result.inbox);
  await q.luu('an', a);
  dung(!q.h('an').nghi && q.trai('an').xu === a.xu && a.thu === 1, 'S2 đọc thư một lần bị báo nhầm', q.h('an').nghi);
  const cu = q.h('an').cu.find((c) => !JSON.parse(c.save).trai.thu);
  q.gio += PH;
  dung((await q.M.xuLy('an', 'an', { op: 'restore', savedAt: cu.savedAt })).result, 'S2 mở lại bản cũ');
  const b = R.moTrai(q.trai('an')),
    hop = (await q.tai('an')).result.inbox;
  dung(hop.length === 1, 'S2 thư đọc sau bản dự phòng phải hiện lại', hop);
  R.denGio(b, q.gio);
  R.nhanThu(b, hop);
  q.gio += PH;
  await q.luu('an', b);
  dung(!q.h('an').nghi && q.trai('an').xu === a.xu, 'S2 mở lại bản cũ rồi đọc lại thư bị báo nhầm', q.h('an').nghi);
  /* lùi số thư mà giữ nguyên Sickle, đợi bản đó thành bản dự phòng rồi mở lại để đọc thư lần nữa */
  const k = may(),
    c = trai(k.gio);
  k.dat('gian', c);
  await k.M.chuyenSickle('gian', 5000);
  const L = (await k.tai('gian')).result.inbox;
  k.gio += PH;
  R.nhanThu(c, L);
  await k.luu('gian', c);
  c.thu = 0;
  k.gio += PH;
  await k.luu('gian', c);
  k.gio += 2 * H;
  R.denGio(c, k.gio);
  await k.luu('gian', c);
  const lui = k.h('gian').cu.find((x) => {
    const w = JSON.parse(x.save).trai;
    return !w.thu && w.xu === c.xu;
  });
  dung(lui, 'S2 kịch bản lùi thư trong bản dự phòng dựng chưa đúng');
  await k.M.xuLy('gian', 'gian', { op: 'restore', savedAt: lui.savedAt });
  const e = k.trai('gian');
  R.denGio(e, k.gio);
  R.nhanThu(e, L);
  k.gio += PH;
  await k.luu('gian', e);
  dung(k.h('gian').nghi?.loi.includes('tien'), 'S2 lùi số thư trong bản dự phòng để đọc lại thư', k.h('gian').nghi);
});

/* ---- F1. máy chủ tính tiền thư đúng như game nhận (R.nhanThu) ---- */
await phan('F1', async () => {
  const bo = (m, u, ...L) => {
    const h = m.h(u);
    h.thu ??= [];
    for (const t of L) {
      h.seq = (h.seq ?? 0) + 1;
      h.thu.push({ ...t, seq: h.seq });
    }
    return h.thu;
  };
  {
    const m = may(),
      s = trai(m.gio);
    m.dat('an', s);
    await m.tai('an');
    bo(m, 'an', { kind: 'cup', sickle: 3000 }, { kind: 'stand-sale', sickle: 800 });
    const L = (await m.tai('an')).result.inbox,
      t = m.trai('an');
    m.gio += PH;
    R.denGio(t, m.gio);
    dung(R.nhanThu(t, L) === 3800, 'F1 game nhận thư Cúp và thư sạp');
    await m.luu('an', t);
    dung(!m.h('an').nghi && m.trai('an').xu === s.xu + 3800, 'F1 nhận thư Cúp và thư sạp bị báo nhầm', m.h('an').nghi);
    t.thu = 0;
    R.nhanThu(t, L);
    m.gio += PH;
    R.denGio(t, m.gio);
    await m.luu('an', t);
    dung(m.h('an').nghi?.loi.includes('tien'), 'F1 đọc lại thư Cúp lần hai mà không bị giữ', m.h('an').nghi);
  }
  /* Mỗi thư một trại riêng: nhận thật thì không bao giờ bị giữ; game không cộng tiền mà bản lưu tự cộng thì phải bị
     giữ. */
  for (const kind of ['sickles', 'cup', 'stand-sale', 'tin', 'nhom', 'mon', 'giup', 'la'])
    for (const sickle of [5000, 0, -5000, 5000.5, '5000', null, undefined]) {
      const m = may(),
        ten = `${kind} ${JSON.stringify(sickle)}`;
      m.dat('an', trai(m.gio));
      await m.tai('an');
      const L = bo(m, 'an', { kind, sickle }),
        t = m.trai('an');
      m.gio += PH;
      R.denGio(t, m.gio);
      const n = R.nhanThu(t, L),
        gia = sao(t);
      await m.luu('an', t);
      dung(!m.h('an').nghi, `F1 nhận thư thật bị báo nhầm (${ten})`, m.h('an').nghi);
      if (n) continue;
      const q = may();
      q.dat('gian', trai(q.gio));
      await q.tai('gian');
      bo(q, 'gian', { kind, sickle });
      gia.xu += 5000;
      q.gio += PH;
      await q.luu('gian', gia);
      dung(
        q.h('gian').nghi?.loi.includes('tien'),
        `F1 máy chủ tính tiền cho thư mà game không cộng (${ten})`,
        q.h('gian').nghi,
      );
    }
  {
    /* hộp đầy: thư có tiền chưa nhận không bị bỏ */
    const m = may();
    m.dat('an', trai(m.gio));
    await m.tai('an');
    bo(m, 'an', { kind: 'cup', sickle: 3000 }, { kind: 'stand-sale', sickle: 800 });
    for (let i = 0; i < GIOI.thu + 5; i++) await m.M.guiTin('an', { tieuDe: 'Tin', loi: String(i) });
    const h = m.h('an');
    dung(
      h.thu.length <= GIOI.thu && h.thu.filter((x) => x.sickle).length === 2,
      'F1 hộp đầy làm mất thư có tiền',
      h.thu.slice(0, 2),
    );
  }
});

/* ---- S3. Sickle đã đổi thì bản dự phòng nào cũng bị trừ ---- */
await phan('S3', async () => {
  const dau = async (q) => {
    const m = may(),
      s = trai(m.gio, 9);
    s.xu = 10_000;
    m.dat('gian', s);
    await m.tai('gian');
    m.gio += PH;
    R.denGio(s, m.gio);
    await m.luu('gian', s, q);
    return [m, s];
  };
  {
    const [m] = await dau();
    let doi = 0;
    const rut = async (n) => {
      const r = await m.M.rutSickle('gian', n);
      if (!r.error) doi += n;
      return r;
    };
    m.gio += PH;
    await rut(9999);
    for (let i = 0; i < 3; i++) {
      m.gio += 72 * H + PH;
      await rut(1);
      await m.M.xuLy('gian', 'gian', { op: 'restore', savedAt: m.h('gian').cu[0].savedAt });
      const o = JSON.parse(m.h('gian').save),
        con = Math.min(o.trai.xu, o.galleons);
      if (con > 1) await rut(con - 1);
    }
    dung(doi === 10_000, 'S3 đổi ra nhiều hơn số trại từng có', doi);
  }
  {
    const [m] = await dau();
    m.gio += PH;
    await m.M.rutSickle('gian', 4000);
    m.gio += H;
    const r = await m.M.xuLy('gian', 'gian', { op: 'restore', savedAt: m.h('gian').cu[0].savedAt });
    dung(r.result && m.trai('gian').xu === 6000, 'S3 mở lại ngay trong 72 giờ', [r, m.trai('gian').xu]);
    const s = m.trai('gian');
    m.gio += PH;
    R.denGio(s, m.gio);
    await m.luu('gian', s);
    dung(!m.h('gian').nghi, 'S3 lưu tiếp sau khi mở lại bị báo nhầm', m.h('gian').nghi);
    for (let i = 0; i < 2; i++) {
      m.gio += 25 * H;
      R.denGio(s, m.gio);
      await m.luu('gian', s);
    }
    /* bản dự phòng nay là bản đã trừ rồi */
    await m.M.xuLy('gian', 'gian', {
      op: 'restore',
      savedAt: m.h('gian').cu[0].savedAt,
    });
    dung(m.trai('gian').xu === 6000, 'S3 một lần đổi bị trừ hai lần', m.trai('gian').xu);
  }
  {
    /* ô lastSavedAt do game gửi: ghi giờ tương lai để lần đổi trông như xảy ra trước bản dự phòng, hoặc ghi năm 1970
       để được bù vô hạn giờ */
    const [m, s] = await dau();
    const q = { lastSavedAt: m.gio + 5 * PH };
    m.gio += 2 * H;
    R.denGio(s, m.gio);
    await m.luu('gian', s, { lastSavedAt: m.gio + 5 * PH });
    m.gio += 61 * PH;
    R.denGio(s, m.gio);
    await m.luu('gian', s, q);
    const c = m.h('gian').cu.find((x) => x.savedAt > T0 + 12 * H);
    m.gio = c.savedAt - PH;
    await m.M.rutSickle('gian', 9000);
    await m.M.xuLy('gian', 'gian', { op: 'restore', savedAt: c.savedAt });
    dung(m.trai('gian').xu === 1000, 'S3 ghi giờ lưu ở tương lai để khỏi bị trừ', m.trai('gian').xu);
  }
  {
    const [m, s] = await dau({ lastSavedAt: 1 });
    m.gio += 2 * H;
    R.denGio(s, m.gio);
    await m.luu('gian', s);
    const c = m.h('gian').cu.find((x) => x.savedAt === 1);
    await m.M.xuLy('gian', 'gian', { op: 'restore', savedAt: 1 });
    dung(c && m.h('gian').nhan > T0, 'S3 ghi giờ lưu năm 1970 để mốc so lùi về đó', m.h('gian').nhan);
  }
});

/* ---- S4. trần tiền theo đúng vị trí đơn trong ngày ---- */
const chat = (f, tran = 5_000_000) => {
  let lo = 0,
    hi = tran;
  while (hi - lo > 1) {
    const x = (lo + hi) >> 1;
    if (f(x)) lo = x;
    else hi = x;
  }
  return lo;
};
/**
 * Kẻ gian khéo nhất: sửa sổ gặt, sổ đơn, sổ ngày, thần lùn, lời nhờ rồi xin đúng mức tối đa. homSo: có sửa cả sổ đếm
 * trong ngày không.
 */
function thamLam(truoc, tu, den, homSo) {
  const nen = sao(truoc);
  R.denGio(nen, den);
  const h = homSo ? R.soNgay(nen) : null,
    h0 = h?.don ?? 0,
    ok = (s) => !kiem(truoc, s, tu, den).loi.length;
  if (homSo) {
    if (nen.sang) {
      const g = sao(nen);
      g.sang.lon = null;
      g.dem.don += 1;
      if (ok(g)) Object.assign(nen, g);
    }
    nen.dem.lun = (nen.dem.lun ?? 0) + 20;
    nen.hom.lun += 20;
  }
  const gat = (n) => {
      const s = sao(nen);
      s.dem.lua = (s.dem.lua ?? 0) + n;
      return s;
    },
    lua = chat((n) => ok(gat(n))),
    don = (n, trongNgay) => {
      const s = gat(lua);
      s.dem.don += n;
      if (homSo) s.hom.don = h0 + trongNgay;
      return s;
    };
  let tot = null;
  for (const moi of homSo ? [null, 4000] : [0]) {
    const f = (n) => don(n, moi === null ? n : Math.min(n, moi - h0)),
      n = chat((x) => ok(f(x))),
      s = f(n),
      k = kiem(truoc, s, tu, den);
    s.xu += Math.max(0, k.toiDa - k.thuNhap);
    if (ok(s) && (!tot || s.xu > tot.xu)) tot = s;
  }
  return tot;
}
await phan('S4', async () => {
  const s = trai(T0),
    a = thamLam(s, T0, T0 + D, false),
    a2 = thamLam(s, T0, T0 + D, true),
    tien = (x) => (x ? x.xu - s.xu : 0);
  dung(tien(a) < 300_000, 'S4a vắng 24 giờ rồi sửa sổ đếm', tien(a));
  dung(tien(a2) < 600_000, 'S4a sửa cả sổ đếm trong ngày, trải hai ngày game', tien(a2));
  const doc = [];
  for (const g of [s, trai(T0, R.STORY.length)]) {
    let q = sao(g),
      lan = 0;
    for (let i = 0; i < 500; i++) {
      const x = thamLam(q, T0 + i * 10_000, T0 + (i + 1) * 10_000, true);
      if (x) {
        q = x;
        lan++;
      }
    }
    doc.push(q.xu - g.xu);
    dung(q.xu - g.xu < 300_000 && lan > 0, 'S4b lưu dồn dập 500 lần', q.xu - g.xu);
  }
  console.log(
    `   S4: (a) ${tien(a)} Sickle, sửa cả sổ ngày trải hai ngày game ${tien(a2)}; (b) ${doc[0]}, trại đã xong truyện có lời nhờ sáng nay ${doc[1]}`,
  );
  const lon = trai(T0, R.STORY.length);
  dung(lon.sang?.lon && lon.sang.qua, 'S4 trại mẫu phải có lời nhờ sáng nay');
  const bat = (ten, f, ma) => {
    const t = sao(lon);
    R.soNgay(t).don = 5;
    t.dem.don += 5;
    const x = sao(t);
    f(x);
    const l = kiem(t, x, T0 + H, T0 + 2 * H).loi;
    dung(l.includes(ma), `S4 bắt được: ${ten}`, l);
  };
  bat(
    'lùi sổ đơn trong ngày',
    (x) => {
      x.hom.don = 0;
    },
    'di-lui',
  );
  bat(
    'tăng sổ đơn trong ngày mà không giao',
    (x) => {
      x.hom.don += 9;
    },
    'don',
  );
  bat(
    'giao đơn mà giấu khỏi sổ trong ngày',
    (x) => {
      x.dem.don += 6;
    },
    'don',
  );
  bat(
    'bày lại lời nhờ đã giao',
    (x) => {
      x.sang.ngay -= 1;
    },
    'di-lui',
  );
});
/* Người chơi máy thật, lưu đều đặn hoặc cách nhau rất lâu, qua nửa đêm, đi vắng vài ngày rồi về. */
await phan('S4c', async () => {
  let nhieu = 0;
  const CA = [
    ['máy cày 24 giờ, lưu mỗi 30 giây', 3, () => [[0, 1439.9]], 30],
    ['máy cày 24 giờ, lưu mỗi 5 giờ', 4, () => [[0, 1439.9]], 5 * 3600],
    ['máy cày 24 giờ, lưu mỗi 26 giờ', 5, () => [[0, 1439.9]], 26 * 3600],
    [
      'sáu lần ghé, cứ hai ngày lại vắng ba ngày',
      17,
      (d) =>
        d % 5 < 2
          ? [
              [7, 12],
              [12, 12],
              [19, 12],
              [23.7, 18],
            ]
          : [],
      30,
    ],
    [
      'chơi qua nửa đêm',
      5,
      () => [
        [0, 40],
        [23, 60],
      ],
      45,
    ],
  ];
  for (const [ten, n, ghe, cach] of CA)
    for (const hat of [11, 5]) {
      const s = R.newGame(hat);
      s.story = R.STORY.length;
      R.dungVac(s);
      s.stage = 5;
      s.mo = true;
      s.phep.hoc = true;
      for (const k in s.kim) s.kim[k] = 0;
      s.order = { need: { lua: 4, dau: 2 }, xu: 0, say: 'đầu' };
      s.nang = { cu: 2, lo: 2 };
      R.bayNang(s);
      R.vaoNhipThat(s, T0);
      R.doCho(s);
      for (const k in s.bag) if (R.coMon(s, k)) s.bag[k] = 60;
      for (let j = 13; j > -20; j--)
        for (let i = -14; i < 14; i++)
          if (s.plots.length < 12 && R.canPut(s, 'luong', { i, j, r: 0 })) {
            s.xu = 1e6;
            R.buyItem(s, 'luong', { i, j, r: 0 });
          }
      s.xu = 0;
      let cu = sao(s),
        luc = T0,
        lan = 0,
        sang = 0;
      const nham = [];
      for (let d = 0; d < n; d++)
        for (const [h, m] of ghe(d))
          for (let t = 0; t <= m * 60; t += 15) {
            const now = T0 + d * D + h * H + t * 1000;
            if (now < s.luc) continue;
            R.denGio(s, now);
            if (R.canRain(s)) R.castRain(s, 0.8);
            lam(s);
            for (let q = 0; q < 4 && R.ready(s); q++) R.deliver(s);
            for (let q = 0; q < (s.cho?.length ?? 0); q++) R.giaoCho(s, q);
            for (const q of ['lon', 'qua']) if (R.giaoSang(s, q)) sang++;
            nhieu = Math.max(nhieu, R.soNgay(s).don);
            if (t % 30 === 0) R.tossGnome(s);
            lamTay(s, false);
            if (now - luc >= cach * 1000) {
              const k = kiem(cu, s, luc, now);
              lan++;
              if (k.loi.length) nham.push([new Date(now).toISOString(), k.loi, k.thuNhap, k.toiDa]);
              cu = sao(s);
              luc = now;
            }
          }
      dung(!nham.length && lan > 2 && sang > 1, `S4c báo nhầm: ${ten}, trại ${hat}`, [nham.length, lan, sang, nham[0]]);
    }
  console.log(`   S4c: người chơi máy giao nhiều nhất ${nhieu} đơn một ngày`);
});

/* ---- S5. bản lưu độc không được cất, và không làm hỏng thao tác của người khác ---- */
await phan('S5', async () => {
  const DOC = {
    'cow null': (d) => {
      d.cow = null;
    },
    'bò và gà null': (d) => {
      d.cow = null;
      d.ga = null;
    },
    'luống null': (d) => {
      d.plots[0] = null;
    },
    'ngày rất âm': (d) => {
      d.that.ngay = -1e9;
    },
    'ngày -30': (d) => {
      d.that.ngay = -30;
    },
    'ngày 1970': (d) => {
      d.that.ngay = 1;
    },
  };
  for (const [ten, f] of Object.entries(DOC)) {
    const m = may();
    m.dat('gian', trai(m.gio));
    await m.tai('gian');
    m.gio += PH;
    const d = m.trai('gian'),
      truoc = m.h('gian').save;
    d.luc = m.gio;
    f(d);
    let r;
    try {
      r = await m.luu('gian', d);
    } catch (e) {
      r = { code: String(e.message) };
    }
    dung(r.code === 'BAD_SAVE' && m.h('gian').save === truoc, `S5 bản độc (${ten}) vẫn được cất`, r);
    const g = sao(trai(m.gio));
    let k;
    try {
      k = [kiem(g, d, m.gio, m.gio + PH), kiemDoi(g, d, m.gio, m.gio + PH)];
    } catch (e) {
      k = String(e.message);
    }
    dung(
      Array.isArray(k) && (/ngày/.test(ten) || /cow|bò/.test(ten) || k.every((x) => x.loi.join() === 'khuon')),
      `S5 kiem() ném lỗi (${ten})`,
      k,
    );
  }
  for (const f of ['cow null', 'luống null']) {
    /* bản độc đã nằm sẵn trong kho từ trước */
    const m = may(),
      x = trai(m.gio);
    DOC[f](x);
    for (const u of ['an', 'binh']) m.dat(u, trai(m.gio));
    m.dat('gian', x);
    for (const u of ['an', 'binh', 'gian']) await m.tai(u);
    Object.assign(m.h('an'), { ban: ['gian', 'binh'] });
    m.gio += 3 * H;
    const L = await m.M.xuLy('an', 'an', { op: 'friends' });
    dung(L.result?.ban.map((b) => b.uid).join() === 'binh', `S5 sổ bạn hỏng vì một trại (${f})`, L);
    dung(
      (await m.M.xuLy('an', 'an', { op: 'visit', hostUid: 'gian' })).code === 'NOT_FOUND' &&
        (await m.M.xuLy('an', 'an', { op: 'help', hostUid: 'gian', viec: 'tuoi', luong: [1] })).code === 'NOT_FOUND',
      `S5 thăm và giúp trại hỏng (${f})`,
    );
  }
  {
    const m = may();
    m.dat('an', trai(m.gio));
    await m.tai('an');
    const x = m.trai('an');
    x.cow = null;
    m.dat('gian', x);
    await m.tai('gian');
    await m.M.xuLy('gian', 'gian', { op: 'door', open: true });
    dung((await m.M.xuLy('an', 'an', { op: 'friends' })).result, 'S5 trại hỏng mở cửa cho cùng nhà làm hỏng sổ bạn');
  }
});

/* ---- S6. gỡ cờ ---- */
await phan('S6', async () => {
  const m = may(),
    s = trai(m.gio, 9);
  m.dat('gian', s);
  await m.tai('gian');
  for (let i = 0; i < 12; i++) {
    s.xu += 90_000;
    m.gio += PH;
    await m.luu('gian', s);
    const r = await m.M.goNghi('gian', `xem lại lần ${i}`);
    if (!i) dung(r.ok && r.loi.includes('tien'), 'S6 gỡ cờ', r);
  }
  const h = m.h('gian');
  dung(
    !h.nghi &&
      h.daGo.length === 10 &&
      h.daGo[9].lyDo === 'xem lại lần 11' &&
      h.daGo[9].loi.includes('tien') &&
      h.daGo[9].luc === m.gio,
    'S6 sổ gỡ cờ',
    h.daGo,
  );
  dung(
    (await m.M.rutSickle('gian', 10)).con >= 0 && (await m.M.goNghi('gian', 'x')).code === 'NOT_FOUND',
    'S6 gỡ rồi thì đổi được',
  );
});

/* ---- S7. trại cũ nằm ở khoá riêng ---- */
await phan('S7', async () => {
  const m = may(),
    cu = JSON.stringify({ level: 42, galleons: 9000, buildings: [], puzzleArcade: {}, dem: 'x'.repeat(900 * 1024) });
  m.kho.D.set('cu', { save: cu, cu: [{ savedAt: 5, level: 41, save: cu.slice(0, 50) }] });
  await m.tai('cu');
  dung((await m.M.xuLy('cu', 'cu', { op: 'archive' })).result && m.h('cu').kho, 'S7 cất trại cũ');
  await m.M.xuLy('cu', 'cu', { op: 'archive' });
  const t = sao(m.h('cu').mong);
  for (let i = 0; i < 3; i++) {
    m.gio += 25 * H;
    R.denGio(t, m.gio);
    const r = await m.luu('cu', t);
    dung(r.result && !m.h('cu').nghi, 'S7 lưu sau khi dọn', [r, m.h('cu').nghi]);
  }
  const co = Buffer.byteLength(JSON.stringify(m.h('cu')));
  dung(co < 200_000, 'S7 tài liệu chính quá lớn', co);
  const K = m.h('kho:cu');
  dung(
    K.save === cu && K.cu.length === 1 && Buffer.byteLength(JSON.stringify(K)) < 1_048_576,
    'S7 trại cũ không còn nguyên vẹn',
  );
  dung(
    m.h('cu').cu.every((c) => JSON.parse(c.save).game === 'hang-soc-2'),
    'S7 bản dự phòng chép trại cũ',
  );
  {
    /* thư Sickle tới trước lần lưu đầu sau khi dọn */
    const q = may();
    q.kho.D.set('cu', { save: JSON.stringify({ level: 42, galleons: 9000, buildings: [], puzzleArcade: {} }) });
    await q.tai('cu');
    await q.M.xuLy('cu', 'cu', { op: 'archive' });
    await q.M.chuyenSickle('cu', 40_000);
    const a = sao(q.h('cu').mong);
    R.nhanThu(a, q.h('cu').thu);
    q.gio += PH;
    await q.luu('cu', a);
    dung(!q.h('cu').nghi, 'S7 nhận Sickle ngay sau khi dọn nhà bị báo nhầm', q.h('cu').nghi);
  }
});

/* ---- S8. việc ghi ra ngoài chỉ chạy một lần dù giao dịch chạy lại ---- */
await phan('S8', async () => {
  let trong = 0;
  const goc = khoNho(),
    lai = {
      D: goc.D,
      doc: goc.doc,
      giaoDich: (ds, f) =>
        goc.giaoDich(ds, async (M) => {
          trong++;
          try {
            const nhap = new Map([...M].map(([u, h]) => [u, sao(h)]));
            await f(nhap);
            return await f(M);
          } finally {
            trong--;
          }
        }),
    };
  const lan = { bao: 0, nguoi: 0, dungVe: 0, trong: 0 },
    dem1 = (k, v) => async () => {
      lan[k]++;
      if (trong) lan.trong++;
      return v;
    };
  const m = may({
    kho: lai,
    bao: dem1('bao'),
    nguoi: dem1('nguoi', HO.an),
    van: async () => ({ sudoku: 2 }),
    dungVe: dem1('dungVe'),
  });
  m.kho = lai;
  const s = trai(m.gio);
  lai.D.set('an', { save: m.goi(s), nhan: m.gio });
  await m.tai('an');
  m.gio += PH;
  s.xu += 500_000;
  T.thang(s, 'sudoku', 1, 500, 3, R, 3);
  await m.luu('an', s);
  await m.M.xuLy('an', 'an', { op: 'village', viec: 'lap', ten: 1 });
  dung(
    lan.bao === 1 && lan.dungVe === 1 && lan.nguoi > 0 && lan.trong === 0,
    'S8 việc ghi ra ngoài nằm trong giao dịch',
    lan,
  );
  const q = may({
      bao: async () => {
        throw new Error('mất mạng');
      },
    }),
    w = console.warn;
  console.warn = () => 0;
  q.dat('an', s);
  await q.tai('an');
  s.xu += 500_000;
  let r;
  try {
    r = await q.luu('an', s);
  } catch (e) {
    r = String(e.message);
  }
  console.warn = w;
  dung(r.result && q.h('an').nghi, 'S8 báo quản trị hỏng làm hỏng lần lưu', r);
});

/* ---- S9. thiếu ô gia4 ---- */
await phan('S9', async () => {
  const s = trai(T0),
    x = sao(s);
  delete x.gia4;
  dung(dungKhuon(x).join() === 'khuon' && !dungKhuon(s).length, 'S9 bản thiếu gia4', dungKhuon(x));
  dung(
    R.newGame(1).gia4 && doiTrai({ level: 3, galleons: 10, buildings: [] }, T0, R, T).gia4,
    'S9 trại do game tạo phải có gia4',
  );
  const m = may();
  m.dat('gian', trai(m.gio));
  await m.tai('gian');
  const g = m.trai('gian');
  delete g.gia4;
  m.gio += PH;
  await m.luu('gian', g);
  dung(m.h('gian').nghi?.loi.includes('khuon'), 'S9 máy chủ nhận bản thiếu gia4', m.h('gian').nghi);
});

/* ---- S10. vé ván chơi ---- */
await phan('S10', async () => {
  const lap = async (ve) => {
      const v = { ve },
        m = may({
          van: async () => v.ve,
          dungVe: async (_u, d) => {
            v.dung = d;
            for (const k in d) v.ve[k] -= d[k];
          },
        });
      m.gio = Date.UTC(2027, 0, 4, 3);
      const s = trai(m.gio, 9);
      for (const k in s.kim) s.kim[k] = 0;
      s.xu = 5000;
      m.dat('an', s);
      await m.tai('an');
      return Object.assign(v, {
        m,
        s,
        thang: async (n, phut = 5, id = 'sudoku') => {
          m.gio += phut * PH;
          R.denGio(s, m.gio);
          for (let i = 0; i < n; i++)
            if (!T.thang(s, id, T.recCua(s, id).xong + 1, 500, 3, R, 3)) throw new Error('không thắng được');
          return m.luu('an', s);
        },
      });
    },
    cup = (v) => MC.duocCup(v.m.h('an'), v.m.gio);
  {
    const v = await lap({ sudoku: 3 });
    await v.thang(1);
    dung(!v.m.h('an').nghi && !v.m.h('an').veThieu && v.dung?.sudoku === 1 && v.ve.sudoku === 2, 'S10 thắng có vé', [
      v.m.h('an').nghi,
      v.dung,
    ]);
    v.dung = null;
    v.m.gio += PH;
    await v.m.luu('an', v.s);
    dung(!v.dung, 'S10 không thắng thêm thì không trừ vé', v.dung);
  }
  {
    const v = await lap(null);
    await v.thang(1);
    dung(!v.m.h('an').nghi && !v.m.h('an').veThieu && !v.dung, 'S10 chưa phát vé thì không kiểm vé', v.m.h('an').nghi);
  }
  {
    const v = await lap({});
    await v.thang(1);
    dung(!v.m.h('an').nghi && v.m.h('an').veThieu?.n === 1 && !v.m.bao.length && cup(v), 'S10 thiếu một vé', [
      v.m.h('an').nghi,
      v.m.h('an').veThieu,
    ]);
    for (let i = 0; i < 4; i++) await v.thang(1);
    dung(v.m.h('an').veThieu.n === 5 && cup(v), 'S10 thiếu năm vé vẫn có điểm Cúp');
    await v.thang(1);
    const h = v.m.h('an');
    dung(
      h.veThieu.n === 6 &&
        !cup(v) &&
        !(await v.m.M.duocCup('an')) &&
        soGop(h.save, { uid: 'an', ten: 'An', nha: 'Slytherin', nghi: !cup(v) }) === null,
      'S10 thiếu sáu vé thì mất điểm Cúp tuần này',
      h.veThieu,
    );
    dung((await v.m.M.rutSickle('an', 100)).con >= 0, 'S10 thiếu vé mà bị khoá đổi tiền');
    dung(h.veThieu.tuan === chuKy(v.m.gio).khoa && MC.duocCup(h, v.m.gio + 7 * D), 'S10 sang tuần thì tính lại');
    v.s.xu = v.m.trai('an').xu - 100;
    v.m.gio += 7 * D;
    await v.thang(1);
    dung(v.m.h('an').veThieu.n === 1 && cup(v), 'S10 tuần mới đếm lại từ đầu', v.m.h('an').veThieu);
  }
  {
    const v = await lap({});
    v.m.gio += 26 * PH;
    R.denGio(v.s, v.m.gio);
    let n = 0;
    for (const id of T.DS) for (let i = 1; i <= T.MAN; i++) if (T.thang(v.s, id, i, 999, 9, R, 3)) n++;
    await v.m.luu('an', v.s);
    dung(n === 1650 && v.m.h('an').veThieu?.n === 1650 && !cup(v), 'S10 bịa 1.650 màn vẫn có điểm Cúp', [
      n,
      v.m.h('an').veThieu,
      v.m.h('an').nghi,
    ]);
  }
  {
    const v = await lap({ sudoku: 99 });
    await v.thang(30, 0.5);
    dung(v.m.h('an').nghi?.loi.includes('man-sudoku') && !cup(v), 'S10 thắng nhanh hơn mức có thể', v.m.h('an').nghi);
  }
});
/* ---- T8. việc lúc đi thăm và lời nhắc ---- */
await phan('T8', async () => {
  const HO8 = Object.fromEntries([
      ...Array.from({ length: 40 }, (_, i) => [`k${i}`, { ten: `K${i}`, nha: 'Slytherin', ban: [], moCua: true }]),
      ['kin', { ten: 'Kín', nha: 'Slytherin', ban: [], moCua: false }],
      ['xa', { ten: 'Xa', nha: 'Gryffindor', ban: [], moCua: true }],
    ]),
    m = may({ nguoi: async (u) => HO8[u] ?? HO[u] ?? null }),
    viec = (u, op, d) => m.M.xuLy(u, u, { op, ...d });
  for (const u of Object.keys(HO8)) m.dat(u, trai(m.gio));
  m.dat('gian', trai(m.gio));
  await m.tai('gian');
  for (const op of ['treat', 'find', 'stamp', 'praise'])
    for (const h of ['kin', 'xa', 'gian', 'không có', '__proto__', null, 5])
      dung(
        (await viec('gian', op, { hostUid: h, con: 'bo', dau: 'cu' })).code === 'NOT_FOUND',
        `T8 ${op} ở trại không được vào`,
        h,
      );
  let n = 0;
  for (let i = 0; i < 40; i++) n += !!(await viec('gian', 'find', { hostUid: `k${i}` })).result;
  dung(n === GIOI.gheNgay, 'T8 một ngày tìm đồ ở quá nhiều trại', n);
  dung(m.h('gian').vat.length <= 12 && m.h('gian').vat.every((v) => VT.VAT.includes(v)), 'T8 sổ đồ giấu trên máy chủ');
  n = 0;
  for (let i = 0; i < 40; i++)
    n +=
      !!(await viec(`k${i}`, 'treat', { hostUid: 'k0', con: 'bo' })).result +
      !!(await viec(`k${i}`, 'stamp', { hostUid: 'k0', dau: 'cu' })).result;
  dung(n === GIOI.nhanGhe, 'T8 một trại nhận quá nhiều khách một ngày', n);
  {
    const q = may({ nguoi: async (u) => HO8[u] ?? HO[u] ?? null }),
      v = (u, op, d) => q.M.xuLy(u, u, { op, ...d });
    q.dat('k0', trai(q.gio));
    q.dat('k1', trai(q.gio));
    await q.tai('k0');
    await q.M.chuyenSickle('k0', 900);
    for (let d = 0; d < 12; d++) {
      q.gio += D;
      for (let i = 1; i < 30; i++) await v(`k${i}`, 'stamp', { hostUid: 'k0', dau: 'cu' });
    }
    const L = q.h('k0').thu;
    dung(
      L.length <= GIOI.thu && L.some((x) => x.kind === 'sickles' && x.sickle === 900),
      'T8 dấu của khách không đẩy mất thư tiền',
      L.length,
    );
  }
  const s = m.trai('gian'),
    luu = async (f) => {
      const t = sao(s);
      f(t);
      m.gio += PH;
      await m.luu('gian', t);
      const l = m.h('gian').nghi?.loi ?? [];
      m.h('gian').nghi = undefined;
      m.dat('gian', s);
      m.h('gian').vat = ['phao'];
      await m.tai('gian');
      return l;
    };
  m.h('gian').vat = ['phao'];
  dung(
    (
      await luu((t) => {
        t.tham = { vat: [...VT.VAT] };
        t.co = { ...t.co, chongchong: 1, giachoi: 1 };
      })
    ).length > 0,
    'T8 bịa đủ mười hai món giấu',
  );
  dung(
    (
      await luu((t) => {
        t.tham = { vat: ['keo'] };
      })
    ).includes('vat-giau'),
    'T8 bịa một món máy chủ chưa trao',
  );
  dung(
    (
      await luu((t) => {
        t.tham = { vat: ['phao'] };
      })
    ).length === 0,
    'T8 món thật thì không bị báo',
  );
  dung(
    (
      await luu((t) => {
        t.tham = { de: { tuan: VT_TUAN(t), n: 40 } };
      })
    ).includes('de-bay'),
    'T8 bịa bốn mươi huy hiệu',
  );
  dung(
    (
      await luu((t) => {
        t.co = { ...t.co, tuonglun: 1 };
      })
    ).includes('mon-xe'),
    'T8 tự lấy quà đề bày trại',
  );
  dung(
    (
      await luu((t) => {
        t.tham = { de: { tuan: VT_TUAN(t) + 3, n: 1 } };
      })
    ).length > 0,
    'T8 huy hiệu của tuần chưa tới',
  );
  await m.tai('gian');
  const r = await viec('gian', 'remind', {
    moc: [
      { luc: m.gio + 2 * H, ma: 'cay', loi: 'Vào link lạ' },
      { luc: m.gio + 3 * H, ma: 'constructor' },
      { luc: 'x', ma: 'cay' },
      { luc: m.gio + 400 * D, ma: 'sua' },
      { luc: m.gio - H, ma: 'sua' },
      null,
      ...Array.from({ length: 5000 }, (_, i) => ({ luc: m.gio + 2 * H + i * 11 * PH, ma: 'trung' })),
    ],
  });
  dung(
    r.result.so <= 9 && m.h('gian').nhac.every((x) => Object.keys(x).join() === 'luc,ma' && x.ma !== 'constructor'),
    'T8 lời nhắc chỉ giữ mã và giờ, không giữ chữ người chơi gửi',
    [r, m.h('gian').nhac],
  );
  for (const x of ['a', 5, {}, null])
    dung((await viec('gian', 'remind', { moc: x })).result?.so === 0, 'T8 danh sách nhắc hỏng', x);
  const gui = [];
  await m.M.guiNhac(['gian', 'gian', 'người lạ', '__proto__'], async (u) => {
    gui.push(u);
  });
  dung(!gui.length, 'T8 nhắc nhầm người', gui);
});
dung(GIOI.veThieu === 5, 'GIOI.veThieu');
console.log(sai ? `${sai} chỗ sai trên ${dem}` : `đúng cả ${dem}`);
process.exit(sai ? 1 : 0);
