// node hogluat.mjs : (chương sáu trở đi xem namluat.mjs) luật chương năm "Con cú lạc", bưu cục làng Hogsmeade và mười
// lá thư đầu, kèm luật máy chủ. Không cần trình duyệt.
import * as R from '../src/rules.js';
import * as H from '../src/hogluat.js';
import { CUOI } from '../src/chuongbon.js';
import { kiem, dungKhuon } from '../src/kiem.js';
let sai = 0,
  nhomSai = 0;
const ok = (ten, dk, them = '') => {
  if (!dk) {
    sai++;
    console.log('SAI', ten, them);
  }
};
const nhom = (ten, f) => {
  const truoc = sai;
  f();
  if (sai > truoc) nhomSai++;
  console.log(`${sai > truoc ? 'SAI ' : 'đạt '} ${ten}`);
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
  VN = 7 * GIO,
  NGAY0 = 20800,
  luc = (ngay, gio) => ngay * 864e5 - VN + gio * GIO;
/** Trại nhịp thật đã xong ba chương đầu và năm chặng cưới, kho đầy. */
const MAU = (() => {
  const s = traiSau(R.STORY.length);
  R.vaoNhipThat(s, luc(NGAY0, 9));
  s.that.ngay = NGAY0;
  s.cu = { cap: 40 };
  s.cuoi = { b: 5, tu: NGAY0, gop: {}, ...(CUOI[5].viec ? { dau: R.soTay(s, CUOI[5].viec[0]) } : {}) };
  for (const k in s.bag) if (R.coMon(s, k)) s.bag[k] = 200;
  s.ban ??= { ngay: -1, giup: [], n: 0, moc: 0, ai: {}, so: [] };
  s.luc = luc(NGAY0, 9);
  return s;
})();
const traiThat = () => structuredClone(MAU),
  sang = (s, ngay) => {
    s.that.ngay = ngay;
  },
  nay = (s) => s.that.ngay;
/** Góp đủ hàng và làm việc tay của chặng đang làm. */
const lamChang = (s) => {
  for (const g in H.thieu5(s)) H.gop5(s, g);
  const v = H.viec5(s);
  if (!v) return;
  if (v.k === 'xep') while (H.xepThu(s));
  else for (let i = v.co; i < v.n; i++) R.dem(s, v.k);
};
/** Món của riêng chương năm và hai người viết thư đầu. */
const MON5 = ['hopthu', 'thungbia', 'denbuucuc', 'ghemuriel', 'dengiay'],
  THU5 = H.THU.slice(0, 10);
const guiHet = (s) => {
  let n = 0;
  for (const id of H.thuCho(s)) if (H.guiThu(s, id)) n++;
  return n;
};
/** Đi thẳng tới đầu chặng b như người chơi thật (không trả lời thư trừ khi chặng đòi). */
const toiChang = (b) => {
  const s = traiThat();
  H.moHog(s);
  while (H.buoc5(s) < b) {
    lamChang(s);
    while (H.thuCan5(s) && !H.thuCan5(s).du) {
      if (!guiHet(s)) sang(s, nay(s) + 1);
    }
    sang(s, nay(s) + H.conNgay5(s));
    if (!H.xongChang5(s)) throw new Error(`kẹt ở chặng ${H.buoc5(s)}`);
  }
  return s;
};

nhom('mở chương', () => {
  const s = traiThat();
  ok('mẫu sạch', !dungKhuon(s).length, dungKhuon(s));
  s.cuoi.b = 4;
  ok('chặng cưới thứ tư thì chưa có thư', !H.hogDuoc(s) && !H.moHog(s) && !s.hog);
  s.cuoi.b = 5;
  ok('xong năm chặng thì mở', H.hogDuoc(s) && !H.hogMo(s) && H.moHog(s) && !H.moHog(s) && H.buoc5(s) === 0);
  const q = traiThat();
  q.story = R.STORY.length - 1;
  ok('chưa xong ba chương thì không', !H.hogDuoc(q));
  const x = traiThat();
  delete x.cuoi;
  ok('chưa có chương bốn thì không', !H.hogDuoc(x));
  const y = traiThat();
  y.cuoi.b = CUOI.length;
  ok('xong chương bốn vẫn mở', H.hogDuoc(y));
  ok(
    'bản lưu cũ không có gì mới vẫn qua',
    !dungKhuon(traiThat()).length && H.thuToi(traiThat()).length === 0 && H.ngayThuKe(traiThat()) === null,
  );
});

nhom('bảy chặng, ngày hẹn và quà', () => {
  const s = traiThat();
  H.moHog(s);
  const cho = [];
  for (let i = 0; i < 7; i++) {
    const c = H.chang5(s);
    ok(`chặng ${i}`, c.id === H.CHANG5[i].id);
    const bag = { ...s.bag },
      vao = nay(s);
    ok(`chặng ${i} chưa đủ thì chưa xong`, !H.xongChang5(s));
    lamChang(s);
    for (const [g, n] of Object.entries(c.need))
      ok(`chặng ${i} trừ đúng ${g}`, s.bag[g] === bag[g] - n && H.daGop5(s, g) === n && H.gop5(s, g) === 0);
    while (H.thuCan5(s) && !H.thuCan5(s).du) if (!guiHet(s)) sang(s, nay(s) + 1);
    const con = H.conNgay5(s);
    if (c.nghi && con) {
      sang(s, vao + c.nghi - 1);
      ok(`chặng ${i} còn một ngày thì chưa`, H.conNgay5(s) === 1 && !H.xongDuoc5(s) && !H.xongChang5(s));
      sang(s, vao + c.nghi);
    }
    ok(`chặng ${i} xong`, H.xongChang5(s)?.id === c.id, `${H.conNgay5(s)} ${JSON.stringify(H.thieu5(s))}`);
    if (c.qua) ok(`quà ${c.qua}`, s.co[c.qua] === 1);
    ok(`chặng ${i} khuôn`, !dungKhuon(s).length, dungKhuon(s));
    cho.push(nay(s) - vao);
    ok(`sang làng ${i}`, H.sangLangDuoc(s) && H.buuCucMo(s) === i >= 1);
    if (i === 1) ok('bưu cục mở hôm xong chặng hai', s.hogthu.tu === nay(s) && H.thuToi(s).join() === 'm1');
  }
  ok(
    'xong chương',
    H.xongChuong(s, 5) &&
      !H.xongChuong(s, 6) &&
      H.chuong5(s) === 6 &&
      H.chang5(s).id === 'so' &&
      !H.xongChang5(s) &&
      H.viec5(s) === null &&
      H.thuCan5(s) === null &&
      s.dem.hog === 7,
  );
  ok(
    'mỗi chặng ít nhất đủ ngày',
    cho.every((n, i) => n >= H.CHANG5[i].nghi),
    cho.join(),
  );
  ok('xong chặng cuối không có Sickle', s.xu === MAU.xu);
});

nhom('xếp thư kẹt chỉ ở chặng bưu cục', () => {
  const s = traiThat();
  ok('chưa mở chương', !H.xepThu(s));
  H.moHog(s);
  ok('chặng đầu', !H.xepThu(s) && !s.dem.xep);
  const q = toiChang(1);
  ok('việc tay đếm từ 0', H.viec5(q).k === 'xep' && H.viec5(q).co === 0);
  for (let i = 0; i < 12; i++) ok(`lá ${i}`, H.xepThu(q));
  ok('đủ 12 thì thôi', !H.xepThu(q) && q.dem.xep === 12 && H.viec5(q).du);
  const t = toiChang(2);
  ok('chặng sau không xếp được', !H.xepThu(t) && t.dem.xep === 12);
});

nhom('ngưỡng số thư là tổng từ trước tới giờ', () => {
  const s = toiChang(2);
  ok('đòi 2 lá', H.thuCan5(s).n === 2 && H.thuCan5(s).co === 0);
  lamChang(s);
  sang(s, nay(s) + 7);
  ok('đủ hàng đủ ngày mà thiếu thư thì chưa', !H.xongChang5(s));
  while (H.soThuGui(s) < 8) if (!guiHet(s)) sang(s, nay(s) + 1);
  ok('gửi 8 lá', H.soThuGui(s) === 8);
  for (const i of [2, 3, 4, 5, 6]) {
    if (H.thuCan5(s)) ok(`chặng ${i} đã đủ thư sẵn`, H.thuCan5(s).du);
    lamChang(s);
    sang(s, nay(s) + H.conNgay5(s));
    ok(`qua chặng ${i}`, !!H.xongChang5(s));
  }
  ok('không phải gửi thêm', H.soThuGui(s) === 8 && H.xongChuong(s, 5) && !dungKhuon(s).length, dungKhuon(s));
});

nhom('lịch thư tới suốt 40 ngày', () => {
  const s = toiChang(2),
    tu = s.hogthu.tu,
    q = structuredClone(s);
  ok('thứ tự', THU5.map((t) => t.id).join() === 'm1,g1,m2,g2,m3,g3,m4,g4,m5,g5');
  for (let d = 0; d < 40; d++) {
    sang(s, tu + d);
    sang(q, tu + d);
    const lich = Math.min(10, 1 + Math.floor((4 * d) / 7));
    ok(`ngày ${d} không trả lời`, H.thuToi(s).length === Math.min(lich, 3), H.thuToi(s).join());
    ok(`ngày ${d} chờ`, H.ngayThuKe(s) === 0);
    const truoc = H.thuToi(q);
    ok(
      `ngày ${d} trả lời hết`,
      truoc.length === Math.min(lich, H.soThuGui(q) + 3) && truoc.length === lich,
      truoc.join(),
    );
    guiHet(q);
    const ke = H.ngayThuKe(q);
    if (lich >= 10) ok(`ngày ${d} hết thư`, ke === null);
    else {
      const x = structuredClone(q);
      sang(x, tu + d + ke - 1);
      ok(`ngày ${d} còn ${ke}`, ke > 0 && H.thuToi(x).length === lich);
      sang(x, tu + d + ke);
      ok(`ngày ${d} tới lá sau`, H.thuToi(x).length === lich + 1);
    }
  }
  ok('gửi đủ mười', H.soThuGui(q) === 10 && !H.thuCho(q).length);
  sang(s, tu + 39);
  ok(
    'dồn thư: mỗi lá gửi mở thêm một',
    H.guiThu(s, 'm1') &&
      H.thuToi(s).length === 4 &&
      H.guiThu(s, 'm3') === false &&
      H.guiThu(s, 'g1') &&
      H.thuToi(s).length === 5,
  );
  ok('khuôn', !dungKhuon(s).length && !dungKhuon(q).length, [dungKhuon(s), dungKhuon(q)]);
});

nhom('gói quà, thư cảm ơn, tem và món của người viết', () => {
  const s = toiChang(2),
    tu = s.hogthu.tu;
  const bag = { ...s.bag };
  ok('lá chưa tới không gửi được', !H.guiThu(s, 'g5') && !H.guiThu(s, 'zz'));
  s.bag.tao = 1;
  ok('thiếu hàng', H.thieuThu(s, 'm1').tao === 3 && !H.guiThu(s, 'm1') && s.bag.banh === bag.banh);
  s.bag.tao = bag.tao;
  ok('gửi', H.guiThu(s, 'm1') && !H.guiThu(s, 'm1'));
  ok(
    'trừ đúng',
    Object.keys(s.bag).every((k) => s.bag[k] === bag[k] - ({ banh: 3, tao: 4 }[k] ?? 0)),
  );
  ok('ghi ngày và sổ đếm', s.hogthu.gui.m1 === tu && s.dem.thu === 1);
  ok('cùng ngày chưa có thư cảm ơn', !H.camOnCho(s).length && !H.docCamOn(s, 'm1'));
  sang(s, tu + 1);
  ok('hôm sau đọc được', H.camOnCho(s).join() === 'm1');
  const r = H.docCamOn(s, 'm1');
  ok('được tem', r.tem === 'm1' && r.qua === null && H.soTem(s) === 1 && !H.docCamOn(s, 'm1') && !H.camOnCho(s).length);
  const q = toiChang(2);
  const qua = [];
  for (let d = 1; d < 45; d++) {
    guiHet(q);
    sang(q, nay(q) + 1);
    for (const id of H.camOnCho(q)) {
      const x = H.docCamOn(q, id);
      if (x.qua) qua.push(`${id}:${x.qua}`);
    }
  }
  ok(
    'mỗi người một món, đúng lúc đọc lá cuối',
    qua.join() === 'm5:ghemuriel,g5:dengiay' && q.co.ghemuriel === 1 && q.co.dengiay === 1 && H.soTem(q) === 10,
    qua.join(),
  );
  ok('khuôn', !dungKhuon(q).length, dungKhuon(q));
});

nhom('món bày sân', () => {
  ok('năm món', MON5.every((k) => H.MON_HOG.includes(k)) && H.MON_HOG.length === 19);
  for (const k of H.MON_HOG) ok(`${k} chỉ tặng`, R.ITEMS[k]?.ky === 'hog' && !R.ITEMS[k].gia);
  ok(
    'cỡ',
    R.ITEMS.ghemuriel.w === 2 &&
      R.ITEMS.ghemuriel.d === 2 &&
      ['hopthu', 'thungbia', 'denbuucuc', 'dengiay'].every((k) => R.ITEMS[k].w === 1 && R.ITEMS[k].d === 1),
  );
  const s = toiChang(2),
    xu = s.xu;
  const cho = () => {
    for (let j = 9; j > -8; j--)
      for (let i = 3; i < 12; i++) if (R.canPut(s, 'hopthu', { i, j, r: 0 })) return { i, j, r: 0 };
  };
  const o = R.buyItem(s, 'hopthu', cho());
  ok('bày được', !!o && s.do.some((q) => q.k === 'hopthu' && q.cu === 1) && !dungKhuon(s).length, dungKhuon(s));
  ok(
    'cất lại không ra tiền',
    R.removeItem(s, { do: s.do.findIndex((q) => q.k === 'hopthu') }) === 0 && s.xu === xu && s.co.hopthu === 1,
  );
  s.co.hopthu = 0;
  s.xu = 1e6;
  ok('không mua được', !R.buyItem(s, 'hopthu', cho()));
});

nhom('chơi thật 70 ngày, lần lưu nào máy chủ cũng nhận', () => {
  const s = traiThat();
  let truoc = structuredClone(s),
    truocMs = luc(NGAY0, 9);
  const loi = new Set(),
    moc = [];
  const luu = (n, gio) => {
    const ms = luc(nay(s), gio);
    s.luc = ms;
    const k = kiem(truoc, s, truocMs, ms);
    for (const x of k.loi) loi.add(`${n}:${x}`);
    truoc = structuredClone(s);
    truocMs = ms;
  };
  for (let n = 0; n < 70; n++) {
    sang(s, NGAY0 + n);
    H.moHog(s);
    for (const id of H.camOnCho(s)) H.docCamOn(s, id);
    luu(n, 9);
    guiHet(s);
    lamChang(s);
    luu(n, 12);
    if (!H.xongChuong(s, 5) && H.xongChang5(s)) moc.push(n);
    luu(n, 13);
    if (n % 3 === 0 && !H.xongChuong(s, 5)) {
      lamChang(s);
      if (H.xongChang5(s)) moc.push(n);
    }
    luu(n, 22);
  }
  ok('không bị bắt lỗi nào', !loi.size, [...loi].join(' '));
  ok('xong cả chương đúng nhịp', H.xongChuong(s, 5) && moc.join() === '0,3,7,10,14,17,21', moc.join());
  ok(
    'đủ thư, tem và quà',
    H.soThuGui(s) === 10 &&
      H.soTem(s) === 10 &&
      s.co.ghemuriel === 1 &&
      s.co.dengiay === 1 &&
      s.co.hopthu === 1 &&
      s.co.thungbia === 1 &&
      s.co.denbuucuc === 1,
  );
  ok('không thêm Sickle', s.xu === MAU.xu, s.xu - MAU.xu);
});

nhom('một lần lưu gồm nhiều chặng', () => {
  /* Máy chủ giữ bản t (đã đủ việc, đủ ngày cho chặng a). Mất mạng, trang mở tiếp: xong chặng a, chờ đủ ngày, xong
     luôn các chặng sau rồi mới gửi được. */
  const chuanBi = (s) => {
    lamChang(s);
    guiHet(s);
    sang(s, nay(s) + H.conNgay5(s));
    guiHet(s);
    while (H.thuCan5(s) && !H.thuCan5(s).du) if (!guiHet(s)) sang(s, nay(s) + 1);
  };
  const doi = (a, n, mo = true) => {
    const s = a ? toiChang(a) : traiThat();
    if (mo) H.moHog(s);
    if (mo) chuanBi(s);
    const t = structuredClone(s);
    t.luc = luc(nay(t), 12);
    if (!mo) {
      H.moHog(s);
      chuanBi(s);
    }
    ok(`xong chặng ${a}`, !!H.xongChang5(s));
    for (let i = 1; i < n; i++) {
      chuanBi(s);
      ok(`xong chặng ${a + i}`, !!H.xongChang5(s), `${H.conNgay5(s)} ${JSON.stringify(H.thieu5(s))}`);
    }
    s.luc = luc(nay(s), 13);
    return { t, s };
  };
  const loi = ({ t, s }) => kiem(t, structuredClone(s), t.luc, s.luc).loi;
  for (let a = 0; a < 6; a++)
    for (const n of [2, 3])
      if (a + n <= 7) ok(`chặng ${a} qua ${a + n} được nhận`, !loi(doi(a, n)).length, loi(doi(a, n)).join(' '));
  ok('mở chương rồi qua hai chặng trong một lần lưu', !loi(doi(0, 2, false)).length, loi(doi(0, 2, false)).join(' '));
  const chan = (ten, a, n, sua, ma) => {
    const q = doi(a, n);
    sua(q.s, q.t);
    const l = loi(q);
    ok(`chặn: ${ten}`, l.includes(ma), l.join(' ') || 'lọt');
  };
  chan(
    'thiếu một ngày chờ',
    2,
    3,
    (s, t) => {
      s.hog.tu = t.hog.tu + H.CHANG5.slice(2, 5).reduce((n, c) => n + c.nghi, 0) - 1;
    },
    'hog-som',
  );
  chan(
    'bỏ việc tay của chặng ở giữa',
    2,
    3,
    (s, t) => {
      s.dem.khuay = t.dem.khuay ?? 0;
      if (!s.dem.khuay) delete s.dem.khuay;
    },
    'hog',
  );
  chan(
    'bỏ việc tay của chặng sau cùng',
    4,
    2,
    (s, t) => {
      s.dem.chup = t.dem.chup ?? 0;
      if (!s.dem.chup) delete s.dem.chup;
    },
    'hog',
  );
  chan(
    'hàng của cả hai chặng đều phải có',
    4,
    2,
    (s, t) => {
      for (const k in t.bag) t.bag[k] = 0;
      t.luc = s.luc - 60_000; /* bản trước vừa nhận một phút: chưa kịp làm ra hàng */
    },
    'gop',
  );
  chan(
    'qua ngưỡng thư mà chưa gửi',
    1,
    2,
    (s, t) => {
      s.hogthu.gui = {};
      delete s.dem.thu;
      if (t.dem.thu) s.dem.thu = t.dem.thu;
    },
    'hog-thu',
  );
  chan(
    'bưu cục ghi ngày mở quá sớm',
    0,
    3,
    (s, t) => {
      s.hogthu.tu = nay(t) - 1;
    },
    'hog-thu',
  );
  chan(
    'bưu cục ghi ngày mở quá muộn',
    0,
    3,
    (s) => {
      s.hogthu.tu = s.hog.tu;
    },
    'hog-thu',
  );
  {
    const { t, s } = doi(2, 2),
      l = kiem(s, structuredClone(t), s.luc, s.luc + 60_000).loi;
    ok('chặn: gửi lại bản cũ sau khi đã qua hai chặng', l.includes('di-lui'), l.join(' ') || 'lọt');
  }
});

nhom('bỏ giờ thật để tự đẩy ngày', () => {
  const t = toiChang(1);
  lamChang(t);
  t.luc = luc(nay(t), 9);
  for (const [ten, f] of [
    [
      'xoá that',
      (s) => {
        delete s.that;
      },
    ],
    [
      'that rỗng',
      (s) => {
        s.that = {};
      },
    ],
  ]) {
    const s = structuredClone(t);
    f(s);
    s.day = nay(t) + 7;
    s.luc = luc(nay(t), 11);
    ok(`xong được trên máy: ${ten}`, !!H.xongChang5(s));
    const k = kiem(t, s, t.luc, s.luc);
    ok(`chặn: ${ten}`, k.loi.includes(s.that ? 'khuon' : 'di-lui'), k.loi.join(' ') || 'lọt');
  }
});

nhom('quà của làng bị bản cũ gỡ mất thì trả lại', () => {
  const s = toiChang(7);
  for (let d = 0; d < 45; d++) {
    guiHet(s);
    sang(s, nay(s) + 1);
    for (const id of H.camOnCho(s)) H.docCamOn(s, id);
  }
  ok(
    'đủ năm món',
    MON5.every((k) => R.soMon(s, k) === 1),
    MON5.map((k) => R.soMon(s, k)).join(),
  );
  let o;
  for (let j = 9; j > -8 && !o; j--)
    for (let i = 3; i < 12 && !o; i++)
      if (R.canPut(s, 'hopthu', { i, j, r: 0 })) o = R.buyItem(s, 'hopthu', { i, j, r: 0 });
  ok('bày một món', !!o);
  const hong = structuredClone(s);
  for (const k of ['thungbia', 'ghemuriel', 'dengiay']) delete hong.co[k];
  hong.luc = luc(nay(s), 12);
  const q = R.moTrai(structuredClone(hong));
  ok(
    'trả đúng số thiếu',
    MON5.every((k) => R.soMon(q, k) === 1),
    MON5.map((k) => R.soMon(q, k)).join(),
  );
  ok('món đang bày để yên', q.do.filter((x) => x.k === 'hopthu').length === 1 && !q.co.hopthu);
  const lai = R.moTrai(structuredClone(q));
  ok(
    'mở lại không nhân thêm',
    MON5.every((k) => R.soMon(lai, k) === 1),
  );
  q.luc = luc(nay(q), 13);
  const k = kiem(hong, q, hong.luc, q.luc);
  ok('máy chủ nhận bản đã trả', k.ok, k.loi.join(' '));
  const c = R.moTrai(structuredClone(toiChang(1)));
  ok(
    'chưa được tặng thì không có',
    H.MON_HOG.every((k) => !R.soMon(c, k)),
  );
});

nhom('gian lận bị chặn', () => {
  let so = 0;
  /* goc: trại đã được máy chủ nhận. sua: kẻ gian sửa rồi gửi lên sau hai giờ. */
  const chan = (ten, goc, sua, ma) => {
    so++;
    const t = structuredClone(goc),
      s = structuredClone(goc),
      g = luc(nay(goc), 12);
    ok(`trại gốc sạch: ${ten}`, !dungKhuon(t).length, dungKhuon(t));
    s.luc = g;
    sua(s);
    const k = kiem(t, s, luc(nay(goc), 10), g);
    ok(
      `chặn: ${ten}`,
      k.loi.some((x) => ma.includes(x)),
      k.loi.join(' ') || 'lọt',
    );
  };
  const xep = (s) => {
      while (H.xepThu(s));
    },
    gop = (s) => {
      for (const g in H.thieu5(s)) H.gop5(s, g);
    };
  const c1 = toiChang(1);
  gop(c1);
  xep(c1);
  chan(
    'xong chặng khi chưa đủ bảy ngày',
    c1,
    (s) => {
      s.hog = { b: 2, tu: nay(s), gop: {} };
      s.hogthu = { tu: nay(s), gui: {}, doc: [] };
      s.co.hopthu = 1;
    },
    ['hog-som'],
  );
  chan(
    'lùi ngày vào chặng để khỏi chờ',
    c1,
    (s) => {
      s.hog.tu -= 7;
    },
    ['hog'],
  );
  const c0 = traiThat();
  H.moHog(c0);
  chan(
    'nhảy hai chặng một lần lưu',
    c0,
    (s) => {
      s.hog = { b: 2, tu: nay(s), gop: {} };
      s.hogthu = { tu: nay(s), gui: {}, doc: [] };
      s.co.hopthu = 1;
      s.dem.xep = 12;
    },
    ['hog-som'],
  );
  chan(
    'góp quá số cần',
    c0,
    (s) => {
      s.hog.gop = { lua: 31 };
    },
    ['hog'],
  );
  chan(
    'mở chương khi chưa tới lượt',
    Object.assign(traiThat(), { cuoi: { ...MAU.cuoi, b: 4 } }),
    (s) => {
      s.hog = { b: 0, tu: nay(s), gop: {} };
    },
    ['hog'],
  );
  const c6 = toiChang(2);
  while (H.soThuGui(c6) < 1) guiHet(c6);
  chan(
    'bỏ qua ngưỡng số thư',
    Object.assign(structuredClone(c6), { that: { ...c6.that, ngay: nay(c6) + 7 } }),
    (s) => {
      gop(s);
      s.hog = { b: 3, tu: nay(s), gop: {}, dau: s.dem.khuay ?? 0 };
    },
    ['hog-thu'],
  );
  const c3 = toiChang(3);
  gop(c3);
  sang(c3, nay(c3) + 7);
  chan(
    'bỏ qua việc tay',
    c3,
    (s) => {
      s.hog = { b: 4, tu: nay(s), gop: {} };
      s.co.thungbia = 1;
    },
    ['hog'],
  );
  chan(
    'rút lại hàng đã góp',
    c3,
    (s) => {
      s.hog.gop = {};
    },
    ['di-lui'],
  );
  const p = toiChang(2),
    rong = structuredClone(p);
  sang(rong, nay(p) + 40);
  for (const k in rong.bag) rong.bag[k] = 0;
  chan(
    'hàng từ hư không',
    rong,
    (s) => {
      for (const t of THU5) {
        s.hogthu.gui[t.id] = nay(s);
      }
      s.dem.thu = 10;
    },
    ['gop'],
  );
  chan(
    'gói quà ghi ngày tương lai',
    p,
    (s) => {
      H.guiThu(s, 'm1');
      s.hogthu.gui.m1 = nay(s) + 3;
    },
    ['hog-thu'],
  );
  chan(
    'đẩy ngày trại sang tương lai để gửi thư',
    p,
    (s) => {
      sang(s, nay(s) + 3);
      H.guiThu(s, 'm1');
    },
    ['ngay-tuong-lai', 'hog-thu'],
  );
  chan(
    'đọc thư cảm ơn ngay hôm gửi',
    p,
    (s) => {
      H.guiThu(s, 'm1');
      s.hogthu.doc.push('m1');
    },
    ['hog-thu'],
  );
  chan(
    'đọc thư cảm ơn của lá chưa gửi',
    p,
    (s) => {
      s.hogthu.doc.push('m1');
    },
    ['hog-thu'],
  );
  const p9 = structuredClone(p);
  sang(p9, nay(p) + 1);
  chan(
    'trả lời lá chưa tới',
    p9,
    (s) => {
      s.hogthu.gui.m2 = nay(s);
      s.dem.thu = 1;
      for (const [k, n] of Object.entries(H.THU[2].xin)) s.bag[k] -= n;
    },
    ['hog-thu'],
  );
  chan(
    'vượt mức dồn ba lá',
    rong,
    (s) => {
      s.hogthu.gui.g2 = nay(s);
      s.dem.thu = 1;
    },
    ['hog-thu'],
  );
  chan(
    'gói quà mà sổ đếm không tăng',
    p,
    (s) => {
      H.guiThu(s, 'm1');
      s.dem.thu = 0;
      delete s.dem.thu;
    },
    ['hog-thu'],
  );
  const p1 = structuredClone(p);
  H.guiThu(p1, 'm1');
  sang(p1, nay(p1) + 1);
  chan(
    'lấy lại gói đã gửi',
    p1,
    (s) => {
      delete s.hogthu.gui.m1;
    },
    ['di-lui'],
  );
  chan(
    'sửa ngày đã gửi',
    p1,
    (s) => {
      s.hogthu.gui.m1 = nay(s);
    },
    ['di-lui'],
  );
  chan(
    'xoá bưu cục',
    p1,
    (s) => {
      delete s.hogthu;
    },
    ['di-lui', 'hog-thu'],
  );
  chan(
    'thư khi bưu cục chưa mở',
    c1,
    (s) => {
      s.hogthu = { tu: nay(s), gui: {}, doc: [] };
    },
    ['hog-thu'],
  );
  chan(
    'đếm xếp thư ngoài chặng bưu cục',
    c0,
    (s) => {
      s.dem.xep = 3;
    },
    ['hog-xep'],
  );
  chan(
    'đếm xếp thư quá 12',
    c1,
    (s) => {
      s.dem.xep = 13;
    },
    ['hog-xep'],
  );
  chan(
    'tự lấy hộp thư cú',
    c0,
    (s) => {
      s.co.hopthu = 1;
    },
    ['mon-hog'],
  );
  chan(
    'thêm cái đèn thứ hai',
    p,
    (s) => {
      s.co.hopthu = 2;
    },
    ['mon-hog'],
  );
  chan(
    'ghế Muriel chưa đọc đủ thư',
    p,
    (s) => {
      s.co.ghemuriel = 1;
    },
    ['mon-hog'],
  );
  chan(
    'bày món không phải quà tặng',
    p,
    (s) => {
      s.co.hopthu = 0;
      s.do.push({ k: 'hopthu', i: 5, j: 5, r: 0 });
    },
    ['mon-hog'],
  );
  ok('đủ mười kiểu', so >= 10, so);
  console.log(`     ${so} kiểu gian lận`);
});

console.log(sai ? `${sai} chỗ sai` : 'luật Hogsmeade: đạt');
process.exit(sai ? 1 : 0);
