// node namluat.mjs : luật chương sáu tới chương mười, chạn bếp, món của quán, xưởng, thùng quà theo tàu, hai chuyến thư
// sau, kèm luật máy chủ. Không cần trình duyệt.
import * as R from '../src/rules.js';
import * as H from '../src/hogluat.js';
import * as P from '../src/bepluat.js';
import * as TL from '../src/thula.js';
import { CUOI } from '../src/chuongbon.js';
import { dungKhuon, kiem } from '../src/kiem.js';
let sai = 0;
const ok = (ten, dk, them = '') => {
    if (!dk) {
      sai += 1;
      console.log('SAI', ten, them);
    }
  },
  nhom = (ten, f) => {
    const t = sai;
    f();
    console.log(`${sai > t ? 'SAI ' : 'đạt '} ${ten}`);
  };
const traiSau = (story) => {
  const q = R.newGame(9);
  q.gap = true;
  q.kim.molly = 0;
  while (q.story < story) {
    const o = q.order;
    for (const [k, n] of Object.entries(o.need ?? {})) q.bag[k] += n;
    if (o.viec) q.viec = o.viec[1];
    R.deliver(q);
  }
  return q;
};
const GIO = 3.6e6,
  NGAY0 = 20800,
  luc = (ngay, gio) => ngay * 864e5 - 7 * GIO + gio * GIO,
  KHO = 6000;
const MAU = (() => {
  const s = traiSau(R.STORY.length);
  R.vaoNhipThat(s, luc(NGAY0, 9));
  s.that.ngay = NGAY0;
  s.cu = { cap: 40 };
  s.cuoi = { b: 5, tu: NGAY0, gop: {}, ...(CUOI[5].viec ? { dau: R.soTay(s, CUOI[5].viec[0]) } : {}) };
  for (const k in s.bag) if (R.coMon(s, k)) s.bag[k] = KHO;
  s.ban ??= { ngay: -1, giup: [], n: 0, moc: 0, ai: {}, so: [] };
  s.luc = luc(NGAY0, 9);
  return s;
})();
const moi = () => structuredClone(MAU),
  nay = (s) => s.that.ngay,
  sang = (s, n) => {
    s.that.ngay = n;
  };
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
/** Một ngày của người chơi chăm: thư, góp hàng, việc tay, quán, tàu. Trả về chặng vừa xong. */
const ngay = (s) => {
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
const toi = (b) => {
  const s = moi();
  H.moHog(s);
  for (let i = 0; H.buoc5(s) < b; i++) {
    if (i > 400) throw new Error(`kẹt ở chặng ${H.buoc5(s)}`);
    if (!ngay(s)) sang(s, nay(s) + 1);
  }
  return s;
};

nhom('đi trọn 42 chặng, lần lưu nào máy chủ cũng nhận', () => {
  const s = moi(),
    moc = {};
  let truoc = structuredClone(s),
    ms = luc(NGAY0, 9);
  const loi = new Set();
  H.moHog(s);
  for (let n = 0; n < 260; n++) {
    sang(s, NGAY0 + n);
    const c = ngay(s);
    if (c) moc[H.buoc5(s)] = n;
    s.luc = luc(nay(s), 20);
    const k = kiem(truoc, s, ms, s.luc);
    for (const x of k.loi) loi.add(`ngày ${n} chặng ${H.buoc5(s)}: ${x}`);
    for (const x of dungKhuon(s)) loi.add(`khuôn ngày ${n}: ${x}`);
    truoc = structuredClone(s);
    ms = s.luc;
    if (loi.size > 5) break;
  }
  ok('máy chủ không bắt lỗi nào', !loi.size, [...loi].slice(0, 6).join(' | '));
  ok('hết truyện', H.xong5(s), `chặng ${H.buoc5(s)}`);
  console.log(
    `     xong chương theo ngày: ${[7, 14, 21, 28, 35, 42].map((b, i) => `${i + 5}:${moc[b]}`).join('  ')}, thư ${H.soThuGui(s)}, quán ${P.soQuan(s)}, tàu ${s.tau?.n}`,
  );
  ok('đủ 30 thư, 30 tem', H.soThuGui(s) === 30 && H.soTem(s) === 30);
  ok(
    'đủ quà',
    H.MON_HOG.every((k) => R.soMon(s, k) === 1),
    H.MON_HOG.filter((k) => R.soMon(s, k) !== 1).join(),
  );
  ok('không thêm Sickle', s.xu === MAU.xu);
  ok('biết đủ bảy món', P.dsBiet(s).length === 7);
});
nhom('chạn bếp', () => {
  const s = toi(7);
  ok('chưa mở', !P.bepMo(s) && !P.lamNl(s, 'botmi') && !P.monMo(s));
  const q = toi(8);
  ok('mở sau chặng đầu', P.bepMo(q) && P.monMo(q) === 'banhmut' && !P.nlMo(q, 'bo'));
  const lua = q.bag.lua;
  ok(
    'một mẻ ra hai phần, trừ đúng lúa',
    P.lamNl(q, 'botmi') === 2 && P.coBep(q, 'botmi') === 2 && q.bag.lua === lua - 6,
  );
  P.lamNl(q, 'mut');
  const tr = q.bag.trung,
    r = P.nauThu(q, ['botmi', 'trung']);
  ok(
    'sai thì trả đồ, báo đúng một trên hai',
    r && !r.xong && r.dung === 1 && r.can === 2 && q.bag.trung === tr && P.coBep(q, 'botmi') === 2,
  );
  ok(
    'đúng thì biết và có phần đầu',
    P.nauThu(q, ['mut', 'botmi']).xong &&
      P.biet(q, 'banhmut') &&
      P.coBep(q, 'banhmut') === 1 &&
      P.coBep(q, 'botmi') === 1,
  );
  ok('trang sau chờ chặng sau', P.monMo(q) === null);
  ok('góp món trừ chạn', H.gop5(q, 'banhmut') === 1 && P.coBep(q, 'banhmut') === 0 && H.daGop5(q, 'banhmut') === 1);
  ok('khuôn', !dungKhuon(q).length, dungKhuon(q));
  q.bag.lua = 5;
  ok('thiếu lúa', !P.lamNl(q, 'botmi'));
  ok('chừa cho đơn', P.meDuoc({ ...q, bag: { ...q.bag, lua: 12 } }, 'botmi', { lua: 7 }) === 0);
});
nhom('quán, xưởng, tàu', () => {
  const s = toi(14);
  const m = P.monQuan(s);
  sang(s, nay(s) + 7);
  const t = P.monQuan(s);
  nau(s, t, 3);
  const g = P.guiQuan(s);
  ok('gửi quán', g && g.m === t && P.quanXong(s) && !P.guiQuan(s), JSON.stringify([m, t, g]));
  ok('chưa mở xưởng', !P.xuongMo(s) && !P.dongDo(s, 'gx_rao'));
  const q = toi(15);
  q.xuong = undefined;
  delete q.xuong;
  const dau = q.bag.dau;
  ok(
    'ba món mỗi ngày',
    P.dongDo(q, 'gx_rao') &&
      P.dongDo(q, 'gx_rao') &&
      P.dongDo(q, 'gx_den') &&
      !P.dongDo(q, 'gx_lun') &&
      q.bag.dau === dau - 48 &&
      q.co.gx_rao === 2,
  );
  sang(q, nay(q) + 1);
  ok('hôm sau lại đóng được', P.xuongCon(q) === 3);
  const u = toi(38);
  const n = u.tau?.n ?? 0;
  sang(u, nay(u) + 7);
  ok('mỗi tuần một thùng', P.thungCho(u) && P.moThung(u) && !P.moThung(u) && u.tau.n === n + 1);
  ok('khuôn', !dungKhuon(u).length && !dungKhuon(q).length, [dungKhuon(u), dungKhuon(q)]);
});
nhom('thư ba chuyến', () => {
  const s = toi(9);
  ok('chuyến hai mở', s.hogthu.m?.length === 1);
  const t = toi(8);
  while (H.soThuGui(t) < 10) {
    sang(t, nay(t) + 1);
    for (const id of H.thuCho(t)) H.guiThu(t, id);
  }
  sang(t, nay(t) + 30);
  ok('chưa tới chặng thì hết thư', !H.thuCho(t).length && H.ngayThuKe(t) === null);
  ok('chuyến hai một lá đầu', H.thuToi(s).includes('l1') || H.soThuGui(s) < 10);
});
nhom('bé rồng', () => {
  const s = toi(20);
  ok('ở trại', TL.rongO(s) === 'trai');
  const q = toi(24);
  ok('ở lều', TL.rongO(q) === 'leu');
  q.sv = { ngay: nay(q), con: { rong: [1, 0, 1] } };
  ok('ở lều vẫn cho ăn', TL.choAn(q, 'rong') && q.dem.rong >= 1);
  const r = toi(28);
  r.sv = { ngay: 1, con: { rong: [1, 0, 1] } };
  const L = [0, 1, 2]
    .map((i) => {
      sang(r, nay(r) + (i ? 1 : 0));
      return `${TL.rongO(r)}${TL.duAn(r, 'rong') ? 1 : 0}`;
    })
    .sort();
  ok('ba hôm ghé một', L.join() === 'trai1,xa0,xa0', L.join());
});
nhom('bản lưu đã xong chương năm từ bản cũ', () => {
  /* Bản cũ chỉ có bảy chặng: b = 7, không có dau, bep, quan, xuong, tau, hogthu.m. */
  const cu = toi(7);
  while (H.soThuGui(cu) < 10) {
    sang(cu, nay(cu) + 1);
    for (const id of H.thuCho(cu)) H.guiThu(cu, id);
    for (const id of H.camOnCho(cu)) H.docCamOn(cu, id);
  }
  sang(cu, nay(cu) + 20);
  cu.hog = { b: 7, tu: nay(cu) - 20, gop: {} };
  for (const k of ['bep', 'quan', 'xuong', 'tau']) delete cu[k];
  delete cu.hogthu.m;
  cu.luc = luc(nay(cu), 9);
  ok('khuôn bản cũ vẫn đúng', !dungKhuon(cu).length, dungKhuon(cu));
  const s = R.moTrai(structuredClone(cu));
  s.luc = luc(nay(cu), 10);
  let k = kiem(cu, s, cu.luc, s.luc);
  ok('mở bằng bản mới, máy chủ nhận', k.ok, k.loi.join(' '));
  ok('vào thẳng chương sáu', H.chang5(s)?.id === 'so' && !H.xong5(s));
  let truoc = structuredClone(s);
  const loi = new Set();
  for (let i = 0; i < 30; i++) {
    sang(s, nay(s) + 1);
    ngay(s);
    s.luc = luc(nay(s), 10);
    k = kiem(truoc, s, truoc.luc, s.luc);
    for (const x of k.loi) loi.add(`${H.buoc5(s)}:${x}`);
    truoc = structuredClone(s);
  }
  ok('chơi tiếp 30 ngày không bị từ chối', !loi.size && H.buoc5(s) > 12, `${[...loi].join(' ')} chặng ${H.buoc5(s)}`);
});
nhom('gian lận bị chặn', () => {
  const chan = (ten, b, sua, ma, sua0) => {
    const t = toi(b);
    sua0?.(t);
    t.luc = luc(nay(t), 10);
    ok(`gốc sạch: ${ten}`, !dungKhuon(t).length, dungKhuon(t));
    const s = structuredClone(t);
    s.luc = luc(nay(t), 12);
    sua(s);
    const k = kiem(t, s, t.luc, s.luc);
    ok(
      `chặn: ${ten}`,
      k.loi.some((x) => ma.includes(x)),
      k.loi.join(' ') || 'lọt',
    );
  };
  chan(
    'bột từ hư không',
    9,
    (s) => {
      s.bep.lam.botmi += 40;
    },
    ['bep'],
  );
  chan(
    'món nấu không nguyên liệu',
    9,
    (s) => {
      s.bep.nau.banhmut = (s.bep.nau.banhmut ?? 0) + 40;
      s.dem.nau = (s.dem.nau ?? 0) + 40;
    },
    ['bep'],
  );
  chan(
    'biết trước công thức',
    9,
    (s) => {
      s.bep.biet = P.DS_MON.slice();
    },
    ['bep'],
  );
  chan(
    'đóng quá ba món',
    15,
    (s) => {
      s.co.gx_rao = 9;
      s.xuong = { ngay: nay(s), n: 3, lam: { ...s.xuong?.lam, gx_rao: 9 } };
      s.dem.dong = (s.dem.dong ?? 0) + 9;
    },
    ['xuong'],
  );
  chan(
    'có đồ giỡn mà không đóng',
    15,
    (s) => {
      s.co.gx_den = 3;
    },
    ['xuong'],
  );
  chan(
    'mười thùng quà một lúc',
    38,
    (s) => {
      s.tau = { tuan: P.tuanTrai(s), n: 30 };
    },
    ['tau'],
  );
  chan(
    'quán nhận hai mươi tuần',
    14,
    (s) => {
      s.quan = { tuan: P.tuanTrai(s), mon: { banhmut: 60 } };
      s.dem.quan = 20;
    },
    ['quan', 'bep'],
  );
  chan(
    'nhảy chặng',
    20,
    (s) => {
      s.hog = { b: 24, tu: nay(s), gop: {} };
    },
    ['hog-som', 'hog', 'hog-thu', 'bep'],
  );
  chan(
    'chuyến thư ba mở sớm',
    12,
    (s) => {
      s.hogthu.m = [s.hogthu.m[0], nay(s)];
    },
    ['hog-thu'],
  );
  chan(
    'nhận quà cuối truyện',
    20,
    (s) => {
      s.co.dongholang = 1;
    },
    ['mon-hog'],
  );
  chan(
    'công thức mất đi',
    12,
    (s) => {
      s.bep.biet = [];
      s.bep.nau = {};
    },
    ['di-lui', 'bep'],
  );
});
console.log(sai ? `${sai} chỗ sai` : 'đạt hết');
process.exitCode = sai ? 1 : 0;
