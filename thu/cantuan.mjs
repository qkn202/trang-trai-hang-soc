// node cantuan.mjs luat : hội cân hằng tuần (cantuan.js): mở từ tuần sau, giống không lặp, chấm ba mốc, quà mỗi mốc một
// lần, máy chủ soi được.
// node cantuan.mjs dt|pc|ngang|nho : bấm thật: bảng cây, gặt, chạm bác Hagrid, chọn quà Bạc, sổ cân hai trang, hàng ở
// Hôm nay. Ảnh: thu/out/cantuan-*.jpg
import * as R from '../src/rules.js';
import * as K from '../src/cap.js';
import {
  MUA_TUAN,
  TUAN_MAX,
  Y_TUAN,
  cayTuan,
  chonBac,
  diemTuan,
  ghiTuan,
  haiBac,
  khuonCan,
  nenTuan,
  tangCan,
  tuanNay,
  yTuan,
} from '../src/cantuan.js';
import { MAU, coAo, dungAo, macAo } from '../src/ao.js';
import { dungKhuon, kiem } from '../src/kiem.js';
const kieu = process.argv[2] ?? 'luat';
let sai = 0;
const ok = (ten, d, them = '') => {
  if (!d) sai++;
  console.log(`${d ? 'ok  ' : 'SAI '} ${ten} ${them}`);
};
const NGAY = 86_400_000,
  T0 = 2980,
  MS = (T0 * 7 + 2) * NGAY,
  VN = 7 * 3_600_000,
  sang = (s, t) => {
    s.that.ngay = t * 7 + 2;
    return s;
  };
const trai = (story = 20) => {
    const s = R.newGame(5);
    s.gia4 = 1;
    s.story = story;
    s.stage = 5;
    s.order = { ...(R.STORY[story] ?? s.order) };
    s.that = { ngay: T0 * 7 + 2, lech: 0 };
    s.xu = 1000;
    s.co ??= {};
    s.khu = ['ao', 'doi', 'sau', 'rung'];
    s.cu = { ten: 'T', cap: 40 };
    return s;
  },
  chep = (s) => structuredClone(s);
/** Trồng và gặt một luống giống của tuần. o: nước, đất, giống cũ, tay gặt. */
const vu = (s, o = {}) => {
  const c = tuanNay(s),
    p = s.plots[0];
  Object.assign(p, {
    crop: c.cay,
    g: 1,
    nuoc: o.nuoc ?? 1,
    soil: o.dat ?? 1,
    last: o.lap ? c.cay : 'x',
    bua: o.mua ? 1 : 0,
    hurt: !!o.suong,
    hai: 0,
    vun: 0,
  });
  return ghiTuan(s, R.harvest(s, 0, o.kheo ?? 0));
};
if (kieu === 'luat') {
  {
    const s = trai(10);
    ok('chưa tới hội cân thì chưa có gì', tuanNay(s) === null && s.canTuan === undefined);
    const q = trai();
    ok('có sổ cân thì tuần này chưa mở', tuanNay(q) === null && q.canTuan.mo === T0 && !khuonCan(q).length);
    sang(q, T0 + 1);
    const c = tuanNay(q);
    ok('tuần kế tiếp thì mở', !!c?.cay && R.coMon(q, c.cay) && Object.hasOwn(Y_TUAN, c.y), `${c?.cay} ${c?.y}`);
    const cay = c.cay;
    q.that.ngay += 6;
    ok('trong tuần giống không đổi', tuanNay(q).cay === cay);
    q.that.ngay += 1;
    ok('thứ Bảy sau đổi giống', tuanNay(q).cay !== cay);
  }
  for (const st of [16, 18, 30]) {
    const s = trai(st);
    if (st === 16) s.khu = [];
    let truoc = null,
      lap = 0;
    const D = {},
      M = {};
    for (let t = T0; t < T0 + 104; t++) {
      sang(s, t);
      const k = cayTuan(s, t, truoc);
      if (k === truoc) lap++;
      D[k] = (D[k] ?? 0) + 1;
      (M[k] ??= new Set()).add(R.vuCua(s));
      truoc = k;
    }
    const mo = Object.keys(R.CAN).filter((k) => R.coMon(s, k));
    ok(
      `104 tuần ở việc ${st}: không lặp hai tuần liền, giống nào cũng tới lượt`,
      !lap && mo.every((k) => D[k] >= 104 / mo.length / 2),
      JSON.stringify(D),
    );
    ok(
      'cùng một giống gặp nhiều mùa khác nhau',
      Object.values(M).every((m) => m.size >= 2),
    );
  }
  {
    let lap = 0;
    const A = new Set();
    for (let t = 0; t < 60; t++) {
      A.add(yTuan(t));
      if (yTuan(t) === yTuan(t + 1)) lap++;
    }
    ok('điều bác để ý đổi mỗi tuần, đủ sáu kiểu', !lap && A.size === 6);
  }
  {
    const s = R.newGame(3);
    s.story = 20;
    s.can = {};
    s.day = 30;
    tuanNay(s);
    s.day = 40;
    const c = tuanNay(s);
    ok(
      'nhịp nhanh cũng chạy, chọn giống kịp lớn',
      !!c && R.nhip(s).cay[c.cay] / R.seasonFactor(R.seasonOf(s), c.cay) <= (7 * 60) / 4,
      c?.cay,
    );
  }
  /* độ khó: trung bình trên nhiều tuần, mỗi tuần mỗi kiểu chăm */
  {
    const ti = (o, moc) => {
      let n = 0;
      const N = 240;
      for (let i = 0; i < N; i++) {
        const s = trai();
        s.seed = i * 7 + 1;
        sang(s, T0 + (i % 48) - 60);
        tuanNay(s);
        sang(s, s.canTuan.mo + 1);
        if (o.gan) {
          const c = tuanNay(s),
            k = { lua: 'bunhin', nhay: 'gieng' }[c.cay] ?? 'tong';
          for (let j = -6; j < 7 && !R.near(s, s.plots[0], k); j++)
            for (let x = -6; x < 7; x++) {
              s.do.push({ k, i: s.plots[0].i + x, j: s.plots[0].j + j, r: 0 });
              if (R.near(s, s.plots[0], k)) break;
              s.do.pop();
            }
        }
        if (vu(s, o).huy >= moc) n++;
      }
      return n / N;
    };
    const dong = ti({}, 1),
      lap = ti({ lap: 1, dat: 0 }, 1),
      bac = ti({ dat: 3 }, 2),
      v0 = ti({ dat: 3 }, 3),
      v1 = ti({ dat: 3, gan: 1, kheo: 0.4 }, 3),
      v2 = ti({ dat: 1, gan: 1, kheo: 1 }, 3),
      v3 = ti({ dat: 3, gan: 1, kheo: 0.4, nuoc: 0.5 }, 3),
      kho = ti({ nuoc: 0.2 }, 1);
    ok('chỉ cần tưới là gần như chắc có Đồng', dong > 0.95, dong.toFixed(2));
    ok('trồng lặp trên đất xấu thì Đồng khó hơn', lap < dong, lap.toFixed(2));
    ok('tưới đủ và đất tốt là có Bạc', bac > 0.9, bac.toFixed(2));
    ok('chỉ đất và nước thì chưa tới Vàng', v0 < 0.1, v0.toFixed(2));
    ok('đủ bốn thứ, một lần khéo tay thì được Vàng', v1 > 0.75, v1.toFixed(2));
    ok('đất xấu thì khó có Vàng', v2 < 0.3, v2.toFixed(2));
    ok('tưới nửa vời thì khó có Vàng', v3 < 0.35, v3.toFixed(2));
    ok('bỏ khát thì hụt Đồng', kho < 0.5, kho.toFixed(2));
  }
  {
    const s = trai();
    tuanNay(s);
    sang(s, T0 + 1);
    const c = tuanNay(s),
      p = s.plots[0];
    Object.assign(p, { crop: c.cay, g: 0.5, nuoc: 0.5, soil: 1, last: 'x', bua: 0, hurt: false });
    const w = diemTuan(s, p),
      L = nenTuan(s, p);
    ok(
      'bảng cây đoán điểm và mách hai cách',
      w >= 1000 + MUA_TUAN + 250 && L.length === 2 && L.some((t) => /phân/.test(t)),
      `${w} ${L.join(' / ')}`,
    );
    p.crop = Object.keys(R.CAN).find((k) => k !== c.cay);
    ok('giống khác thì không chấm', diemTuan(s, p) === null && !nenTuan(s, p).length);
    p.g = 1;
    ok('gặt giống khác không tính', ghiTuan(s, R.harvest(s, 0)) === null && s.canTuan.d === 0);
  }
  {
    const s = trai();
    tuanNay(s);
    sang(s, T0 + 1);
    const xu = s.xu,
      phan = s.bag.phan,
      a = vu(s),
      n1 = s.canTuan.nhan;
    ok(
      'lần cân đầu có quà theo mốc',
      a.cao && a.qua.length === n1 && a.qua[0]?.mon && R.stock(s, a.qua[0].mon) >= a.qua[0].n,
      JSON.stringify(a.qua),
    );
    const b = vu(s, { nuoc: 0.1, dat: 0 });
    ok('cân lại thấp hơn thì giữ điểm cũ, không quà thêm', !b.cao && !b.qua.length && s.canTuan.d === a.w);
    let g;
    for (let i = 0; i < 12 && s.canTuan.nhan < 3; i++) g = vu(s, { dat: 3, kheo: 1, mua: 1 });
    ok(
      'lên Vàng thì có màu sơn',
      s.canTuan.nhan === 3 &&
        s.canTuan.mau === 1 &&
        g.qua.some((q) => q.mau === MAU.m.c1[0]) &&
        s.canTuan.so.join() === '1,1,1',
    );
    ok('không Sickle, không phân', s.xu === xu && s.bag.phan === phan);
    ok(
      'màu c1 mặc được, c2 thì chưa',
      coAo(s, 't', 'c1') && !coAo(s, 't', 'c2') && macAo(s, 'nha', 't', 'c1') && !macAo(s, 'nha', 't', 'c2'),
    );
    dungAo(s);
    ok('mở lại trại vẫn còn màu', s.ao?.nha?.t === 'c1' && !dungKhuon(s).includes('ao'));
    const t = s.canTuan.bac[0],
      L = haiBac(t),
      k0 = R.stock(s, L[1].mon);
    ok('Bạc có hai món khác nhau', L.length === 2 && L[0].mon !== L[1].mon);
    ok(
      'chọn một lần',
      chonBac(s, t, 1)?.mon === L[1].mon &&
        R.stock(s, L[1].mon) === k0 + L[1].n &&
        chonBac(s, t, 0) === null &&
        tangCan(s, L[1].mon) >= L[1].n,
    );
    sang(s, T0 + 2);
    tuanNay(s);
    ok('sang tuần: cất vào dải huy chương', s.canTuan.su.length === 1 && s.canTuan.su[0][2] === 3 && s.canTuan.d === 0);
  }
  {
    const s = trai();
    tuanNay(s);
    let truoc = chep(s),
      loi = '';
    for (let t = 1; t < 16; t++) {
      sang(s, T0 + t);
      if (t === 5) {
        tuanNay(s);
        continue;
      }
      for (let i = 0; i < 8; i++) vu(s, { dat: 3, kheo: 1, mua: 1 });
      const r = kiem(truoc, s, MS - VN + (t - 1) * 7 * NGAY, MS - VN + t * 7 * NGAY + 3600e3);
      if (!r.ok) loi ||= `${t}: ${r.loi.join()}`;
      truoc = chep(s);
    }
    const c = s.canTuan;
    ok('mười lăm tuần đều hợp lệ với máy chủ', !loi, loi);
    ok('đủ tám màu rồi thì Vàng cho món bày', c.mau === 8 && c.so[2] === 14, JSON.stringify(c.mon));
    ok('dải giữ mười tuần, tuần không cân thì không ghi', c.su.length === 10 && !c.su.some((q) => q[0] === T0 + 5));
    ok('quà Bạc chờ nhiều nhất bốn phần', c.bac.length === 4);
    ok(
      'điểm không quá trần',
      c.su.every((q) => q[3] <= TUAN_MAX),
    );
  }
  /* gian lận */
  {
    const s0 = trai();
    tuanNay(s0);
    sang(s0, T0 + 1);
    tuanNay(s0);
    vu(s0);
    const nen = MS - VN + 7 * NGAY,
      thu = (f, ma) => {
        const s = chep(s0);
        f(s, s.canTuan);
        const r = kiem(s0, s, nen, nen + 6e5);
        ok(`bắt được: ${ma}`, !r.ok, r.loi.join());
      };
    ok('không sửa gì thì sạch', kiem(s0, chep(s0), nen, nen + 6e5).ok, kiem(s0, chep(s0), nen, nen + 6e5).loi.join());
    thu((s, c) => {
      c.d = 2000;
      c.nhan = 3;
      c.so = [1, 1, 1];
      c.mau = 1;
      c.bac = [c.tuan];
    }, 'khai điểm mà không gặt');
    thu((s, c) => {
      c.mau = 8;
    }, 'khai màu khống');
    thu((s, c) => {
      c.so = [9, 9, 9];
      c.mau = 8;
    }, 'khai nhiều tuần');
    thu((s, c) => {
      c.mon.hoa = 30;
      s.co.hoa = 30;
    }, 'khai món khống');
    thu((s, c) => {
      c.d = 9000;
    }, 'điểm quá trần');
    thu((s, c) => {
      c.tuan += 3;
    }, 'nhảy tuần');
    thu((s) => {
      delete s.canTuan;
    }, 'xóa sổ tuần');
    thu((s, c) => {
      c.cay = Object.keys(R.CAN).find((k) => k !== c.cay);
    }, 'đổi giống giữa tuần');
    thu((s) => {
      s.ao = { nha: { t: 'c4' } };
    }, 'mặc màu chưa có');
  }
  {
    const a = trai(),
      b = chep(a);
    tuanNay(b);
    ok(
      'trại cũ mở lần đầu: hợp lệ',
      kiem(a, b, MS - VN, MS - VN + 6e5).ok,
      kiem(a, b, MS - VN, MS - VN + 6e5).loi.join(),
    );
  }
  {
    const { readFileSync } = await import('node:fs'),
      ma = readFileSync(new URL('../src/cantuanve.js', import.meta.url), 'utf8'),
      khoi = ma.match(/export const LOI = \[([\s\S]*?)\n\];/)[1],
      L = [...khoi.matchAll(/'([^']+)'/g)].map((m) => m[1]);
    ok(
      '24 câu của bác, khác nhau, mỗi câu không quá 84 chữ và hai câu',
      L.length === 24 &&
        new Set(L).size === 24 &&
        L.every((t) => t.length <= 84 && t.split(/[.!?]+(?:\s|$)/).filter(Boolean).length <= 2),
      L.filter((t) => t.length > 84 || t.split(/[.!?]+(?:\s|$)/).filter(Boolean).length > 2).join(' | '),
    );
    const A = new Set(),
      s = trai();
    tuanNay(s);
    for (const k of ['bunhin', 'gieng', 'tong'])
      for (let j = -6; j < 7 && !R.near(s, s.plots[0], k); j++)
        for (let x = -6; x < 7; x++) {
          s.do.push({ k, i: s.plots[0].i + x, j: s.plots[0].j + j, r: 0 });
          if (R.near(s, s.plots[0], k)) break;
          s.do.pop();
        }
    const gan = s.do,
      xa = s.do.filter((o) => !['bunhin', 'gieng', 'tong'].includes(o.k));
    for (let t = 1; t < 40; t++) {
      sang(s, T0 + t);
      for (const o of [
        {},
        { nuoc: 0.1, dat: 3 },
        { dat: 3, kheo: 1, mua: 1 },
        { dat: 3, kheo: 0 },
        { suong: 1, nuoc: 0 },
        { dat: 3, kheo: 1, lap: 1 },
        { dat: 3, kheo: 1 },
      ])
        for (let q = 0; q < 6; q++) {
          s.do = q % 2 ? xa : gan;
          A.add(vu(s, o).loi);
        }
    }
    ok(
      'chơi lâu thì nghe gần đủ các câu',
      A.size === 24,
      `${A.size}/24, thiếu ${[...Array(24).keys()].filter((q) => !A.has(q)).join()}`,
    );
  }
  console.log(sai ? `${sai} chỗ sai` : 'đạt cả');
  process.exit(sai ? 1 : 0);
}
const { moTrinhDuyet, moGame, RA } = await import('./trinhduyet.mjs'),
  CO = {
    dt: { w: 390, h: 844, dpr: 2, cham: true },
    pc: { w: 1280, h: 800, dpr: 1 },
    ngang: { w: 844, h: 390, dpr: 2, cham: true },
    nho: { w: 320, h: 568, dpr: 2, cham: true },
  }[kieu];
const b = await moTrinhDuyet(),
  { page: p, loi, dong } = await moGame(b, { ...CO, q: '?cap=5&canh=0' }),
  chup = async (t) => {
    await p.waitForTimeout(450);
    await p.screenshot({ path: `${RA}cantuan-${kieu}-${t}.jpg`, type: 'jpeg', quality: 86 });
  };
const bam = async (q) => {
    const e = p.locator(q).first();
    await e.scrollIntoViewIfNeeded();
    await (CO.cham ? e.tap() : e.click());
    await p.waitForTimeout(250);
  },
  chamDiem = ([x, y]) => p.mouse.click(x, y),
  gat = async () => {
    const o = await p.evaluate(() => {
      const t = window.trai,
        q = t.field.plots[0];
      return [
        [-0.8, -0.8],
        [1, -0.9],
        [-1, -0.4],
        [1, -0.1],
        [-1, 0.2],
        [1, 0.5],
        [-1, 0.8],
        [1, 1],
      ].map(([x, z]) => t.toScreen(q.x + x, 0.5, q.z + z));
    });
    await p.mouse.move(...o[0]);
    await p.mouse.down();
    for (const q of o) await p.mouse.move(q[0], q[1], { steps: 7 });
    await p.mouse.up();
  };
const soi = async (ten) => {
  const r = await p.evaluate(() => {
    const S = document.querySelector('#sheet'),
      L = [];
    if (!S.open) return ['bảng chưa mở'];
    if (S.scrollWidth > S.clientWidth + 1) L.push(`bảng tràn ngang ${S.scrollWidth}/${S.clientWidth}`);
    for (const e of S.querySelectorAll('button,summary')) {
      const q = e.getBoundingClientRect();
      if (q.width && (q.width < 43.5 || q.height < 43.5) && !e.matches('.x'))
        L.push(`nút nhỏ ${e.textContent.trim().slice(0, 20)} ${q.width | 0}x${q.height | 0}`);
    }
    for (const e of S.querySelectorAll('b,small,p,h2,em,li'))
      if (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline')
        L.push(`chữ tràn ${e.textContent.slice(0, 24)}`);
    return L;
  });
  ok(`${ten}: nút đủ to, không tràn`, !r.length, r.slice(0, 4).join('; '));
};
const mo = await p.evaluate(async () => {
  const t = window.trai,
    S = t.S,
    { R, K } = t;
  S.gap = true;
  S.story = R.STORY.length;
  S.stage = 5;
  S.mill = S.mo = true;
  S.order = { ...R.EXTRA[2] };
  S.vat = { ngay: S.day, nghe: [], vong: [] };
  S.weather = 'nang';
  S.t = 0.4;
  t.BB.dungFloo(S);
  S.can = { lua: 1500, bi: 1700, dau: 1900, man: 1420 };
  S.xu = 5e4;
  S.cu = { ten: 'Trại Thử', cap: 40 };
  S.capNhan = 999;
  for (const k in S.kim) S.kim[k] = R.O_NHA;
  S.khu = ['ao', 'doi', 'sau', 'rung'];
  R.dungCuu(S);
  R.dungCup(S);
  await t.dayDu;
  const n = K.tuanTrai(S);
  delete S.canTuan;
  t.moCan();
  const cho =
    /Từ thứ Bảy tới/.test(document.querySelector('#sheet').innerText) && !document.querySelector('#sheet .theSo');
  document.querySelector('#sheet').close();
  Object.assign(S.canTuan, {
    mo: n - 12,
    tuan: n - 1,
    cay: 'lua',
    y: 'dat',
    d: 1500,
    nhan: 1,
    so: [10, 8, 4],
    mau: 4,
    su: [
      ['bi', 1, 1450],
      ['dau', 3, 1900],
      ['man', 0, 1310],
      ['ken', 2, 1700],
      ['nhay', 3, 1875],
      ['sam', 1, 1500],
      ['dautay', 2, 1720],
      ['lua', 3, 1990],
      ['dau', 2, 1660],
    ].map(([k, h, d], i) => [n - 11 + i, k, h, d]),
  });
  const c = t.tuanNay(S);
  t.applyStage(false);
  t.bay();
  t.step(20);
  return { cho, cay: c.cay };
});
ok('tuần đầu: sổ cân hẹn thứ Bảy, chưa có trang tuần', mo.cho);
await p
  .waitForFunction(() => /mở hội cân/.test(document.querySelector('#hint').textContent), null, { timeout: 25000 })
  .catch(() => 0);
ok(
  'tuần đầu mở có một câu giới thiệu',
  await p.evaluate(() => window.trai.S.canTuan.gioi === 1),
  await p.locator('#hint').innerText(),
);
await chup('gioi');
/* chạm cây đang lớn */
const cho = (g, k) =>
  p.evaluate(
    ([g, k]) => {
      const t = window.trai,
        S = t.S,
        q = S.plots[0];
      Object.assign(q, {
        crop: k ?? S.canTuan.cay,
        g,
        wet: 1,
        nuoc: g,
        soil: 2,
        last: 'x',
        hurt: false,
        bua: 0,
        vun: 2,
      });
      t.applyStage(false);
      return t.toScreen(t.field.plots[0].x, 0.35, t.field.plots[0].z);
    },
    [g, k],
  );
await chamDiem(await cho(0.6));
await p.waitForTimeout(300);
let h = await p.locator('#hint').innerText();
ok('bảng cây nói còn thiếu gì', /Hội cân tuần: chừng [\d.]+ điểm, thêm \d+ là tới (Bạc|Vàng|Đồng)\. Nên /.test(h), h);
await chup('cay');
/* gặt */
await p.evaluate(() => {
  const S = window.trai.S;
  S.can[S.canTuan.cay] = 1990;
});
await cho(1);
await gat();
await p.waitForTimeout(2400);
await p.evaluate(() => window.trai.step(5));
h = await p.locator('#hint').innerText();
const sau = await p.evaluate(() => ({ d: window.trai.S.canTuan.d, n: window.trai.S.canTuan.nhan }));
ok(
  'gặt xong có dòng cân so với mốc',
  sau.d > 1400 && /Hội cân tuần: [\d.]+ điểm/.test(h),
  `${h} ${JSON.stringify(sau)}`,
);
await chup('gat');
const pin = p.locator('.pin[aria-label="Bác Hagrid vừa cân"]:not([hidden])');
ok('bác Hagrid có bong bóng mời xem quà', (await pin.count()) === 1);
if (await pin.count()) await pin.evaluate((e) => e.click());
await p.waitForSelector('#sheet .mocCan');
await chup('tuan');
await soi('trang tuần này');
await p.evaluate(() => {
  const s = document.querySelector('#sheet');
  s.scrollTop = s.scrollHeight;
});
await chup('tuan2');
/* quà Bạc */
await p.evaluate(() => {
  const c = window.trai.S.canTuan;
  if (!c.bac.length) {
    c.bac.push(c.tuan);
    c.d = Math.max(c.d, 1700);
    c.nhan = 2;
    c.so[1]++;
    c.so[0] = Math.max(...c.so);
  }
  window.trai.moTuan();
});
await p.waitForSelector('[data-bac]');
await chup('bac');
await soi('quà Bạc');
ok('hai thẻ để chọn', (await p.locator('[data-bac]').count()) === 2);
await bam('[data-bac="1"]');
ok(
  'chọn xong thì thẻ mất, bác đáp lời, bảng vẫn mở',
  await p.evaluate(
    () =>
      !document.querySelector('[data-bac]') &&
      /bác gói sẵn rồi/.test(document.querySelector('#sheet').innerText) &&
      !window.trai.S.canTuan.bac.length,
  ),
);
await bam('[data-kyluc]');
ok(
  'sang trang Kỷ lục',
  await p.evaluate(() => /Sổ cân của bác Hagrid/.test(document.querySelector('#sheet h2').innerText)),
);
await chup('kyluc');
await soi('trang kỷ lục');
await bam('[data-tuan]');
await p.waitForSelector('#sheet .mocCan');
ok('dải huy chương mười tuần', (await p.locator('.daiHuy li').count()) === 10);
await p.keyboard.press('Escape');
await p.waitForTimeout(200);
ok('Esc đóng được', await p.evaluate(() => !document.querySelector('#sheet').open));
await p.evaluate(() => ((trai.soTrai.moNgan = { tuan: true, duong: true }), trai.soTrai.mo('nay')));
const hang = p.locator('[data-di="cantuan:"]');
ok('Hôm nay có hàng hội cân tuần', (await hang.count()) === 1, await hang.innerText());
await hang.scrollIntoViewIfNeeded();
await chup('homnay');
await soi('sổ trại');
await bam('[data-di="cantuan:"]');
await p.waitForSelector('#sheet .mocCan');
ok('chạm vào thì mở trang tuần này', true);
console.log(loi.length ? `SAI lỗi trang: ${loi.join(' | ').slice(0, 600)}` : 'sạch lỗi');
if (loi.length) sai++;
await dong();
await b.close();
console.log(sai ? `${sai} chỗ sai` : 'đạt cả');
process.exit(sai ? 1 : 0);
