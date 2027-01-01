// node quaba.mjs luat : quà chọn một trong ba (quaba.js): ba thẻ không đổi khi mở lại, chọn một lần, giữ nhiều nhất
// mười phần, máy chủ soi được.
// node quaba.mjs dt|pc|ngang|nho : bấm thật: hàng ở Hôm nay, ba thẻ, chọn tiếp phần sau, bảng trao cúp, bảng sau trận.
// Ảnh: thu/out/quaba-*.jpg
import * as R from '../src/rules.js';
import * as K from '../src/cap.js';
import * as BB from '../src/banbe.js';
import { GIU_BA, NGUON, chonBa, choBa, kiemBa, khuonBa, quaBa, soMonBa, tangBa, theBa } from '../src/quaba.js';
import { chuKy, traoCup } from '../src/cup.js';
import { CHUYEN, nghe, chuyenNay } from '../src/chuyenngay.js';
import { dungKhuon, kiem } from '../src/kiem.js';
const kieu = process.argv[2] ?? 'luat';
let sai = 0;
const ok = (ten, d, them = '') => {
  if (!d) sai++;
  console.log(`${d ? 'ok  ' : 'SAI '} ${ten} ${them}`);
};
const trai = (story = 20) => {
    const s = R.newGame(5);
    s.gia4 = 1;
    s.story = story;
    s.stage = 5;
    s.order = R.STORY[story] ? { ...R.STORY[story] } : s.order;
    s.that = { ngay: 20820, lech: 0 };
    s.xu = 1000;
    s.co ??= {};
    return s;
  },
  chep = (s) => structuredClone(s),
  NGAY = 86_400_000,
  MS = 20820 * NGAY;
if (kieu === 'luat') {
  {
    const s = trai(),
      q = quaBa(s, 'tran', 5),
      a = JSON.stringify(theBa(s, q));
    ok('mở lại vẫn đúng ba thẻ', JSON.stringify(theBa(chep(s), choBa(s)[0])) === a && theBa(s, q).length === 3);
    ok(
      'có phấn, món, phân',
      theBa(s, q)
        .map((t) => t.k)
        .join() === 'giong,mon,phan' && theBa(s, q)[2].phan === 5,
      a.slice(0, 120),
    );
    ok('xu không đổi', s.xu === 1000);
  }
  {
    const s = trai(8),
      q = quaBa(s, 'tran', 5),
      L = theBa(s, q);
    ok('chưa lai được thì hai món khác nhau', L.map((t) => t.k).join() === 'mon,mon,phan' && L[0].mon !== L[1].mon);
  }
  {
    const s = trai(),
      A = new Set();
    for (let i = 0; i < 300; i++) {
      s.that.ngay++;
      const q = quaBa(s, 'giup', 2),
        L = theBa(s, q);
      A.add(L[1].mon);
      if (new Set(L.map((t) => t.mon ?? t.k)).size !== 3) ok('ba thẻ khác nhau', false);
      chonBa(s, q[0], 2);
    }
    ok('món của quà nhỏ đổi nhiều kiểu', A.size === 4, [...A].join());
  }
  {
    const s = trai(),
      q = quaBa(s, 'giup', 2),
      p = s.bag.phan,
      t = chonBa(s, q[0], 2);
    ok('chọn phân được đúng số cũ', s.bag.phan === p + 2 && t.phan === 2);
    ok('mỗi phần chọn một lần', chonBa(s, q[0], 1) === null && chonBa(s, 99, 0) === null && s.bag.phan === p + 2);
    const r = quaBa(s, 'nha', 3),
      m = theBa(s, r)[1],
      c0 = R.stock(s, m.mon);
    chonBa(s, r[0], 1);
    ok('chọn món thì nằm trong khay Xây', R.stock(s, m.mon) === c0 + m.n && tangBa(s, m.mon) === m.n);
    const u = quaBa(s, 'nha', 3),
      id = theBa(s, u)[0].giong,
      f0 = s.lai?.phan?.[id] ?? 0;
    chonBa(s, u[0], 0);
    ok('chọn phấn thì thêm đúng một', s.lai.phan[id] === f0 + 1);
  }
  {
    const s = trai();
    s.co.hoa = 0;
    for (let i = 0; i < 14; i++) quaBa(s, 'giup', 2);
    ok(
      'giữ nhiều nhất mười phần',
      choBa(s).length === GIU_BA && s.quaba.nhan[1] === 4 && choBa(s)[0][0] === 5,
      `cũ nhất thành món: ${JSON.stringify(s.quaba.mon)}`,
    );
    const s2 = JSON.parse(JSON.stringify(s));
    ok('tắt game mở lại vẫn còn', choBa(s2).length === GIU_BA && dungKhuon(s2).length === 0, dungKhuon(s2).join());
  }
  ok(
    'nguồn lạ hay số không thì không có quà',
    quaBa(trai(), 'la', 5) === null && quaBa(trai(), 'tran', 0) === null && quaBa(trai(), 'tran', 99)[2] === NGUON.tran,
  );
  ok(
    'cỡ món ngang số phân',
    soMonBa('hoa', 2) === 1 && soMonBa('hoa', 8) === 5 && soMonBa('den', 8) === 3 && soMonBa('goc', 8) === 0,
  );
  /* các chỗ phát quà */
  {
    const s = trai();
    BB.dungFloo(s);
    const a = chep(s),
      p = s.bag.phan;
    for (const u of ['a', 'b', 'c', 'd']) BB.ghiGiup(s, u);
    ok('giúp bạn: ba trại đầu có quà chọn, phân không tự cộng', choBa(s).length === 3 && s.bag.phan === p);
    ok('máy chủ nhận bản lưu đúng luật', kiem(a, s, MS, MS + 9e5).ok, kiem(a, s, MS, MS + 9e5).loi.join());
    for (const q of [...choBa(s)]) chonBa(s, q[0], q[0] - 1);
    ok('chọn đủ ba kiểu rồi vẫn hợp lệ', kiem(a, s, MS, MS + 9e5).ok, kiem(a, s, MS, MS + 9e5).loi.join());
    for (let i = 0; i < 15; i++) BB.ghiGiup(s, `x${i}`);
    ok('mười lăm lần giúp bạn: một phần lớn', choBa(s).some((q) => q[1] === 'ban' && q[2] === 8) && s.ban.moc === 3);
  }
  {
    const s = trai();
    s.cu = { ten: 'T', cap: 40 };
    s.capNhan = 40;
    s.khu = ['ao', 'doi', 'sau', 'rung'];
    s.lon = { sanbong: { bac: 2 } };
    while (K.thu(s) !== 6) s.that.ngay++;
    const a = chep(s),
      r = K.xemTran(s);
    ok(
      'xem trận: quà ngang năm bao phân',
      r.ba[2] === 5 && choBa(s).length === 1 && !kiemBa(a, s, (k) => (s.dem[k] ?? 0) - (a.dem?.[k] ?? 0), 2).length,
    );
  }
  {
    const s = trai(),
      ms = Date.UTC(2027, 0, 6),
      p = s.bag.phan;
    s.cup = { khoa: chuKy(ms).khoa, mon: {}, tuan: 1, xem: 'cu', truoc: { khoa: 'vua-xong', mon: 4 } };
    const a = chep(s),
      le = traoCup(s, { khoa: 'vua-xong' }, ms);
    ok(
      'trao cúp: quà theo số môn, phân không tự cộng',
      le?.qua?.ba[2] === 4 && le.qua.mon === 4 && s.bag.phan === p && !kiemBa(a, s, () => 0, 2).length,
      JSON.stringify(le),
    );
  }
  {
    const c = CHUYEN.find((q) => q.qua.phan && !q.khi && !q.sau) ?? CHUYEN.find((q) => q.qua.phan),
      thuNghe = (story, phan) => {
        const s = trai(story);
        s.cu = { cap: 30 };
        s.khu = ['ao', 'doi', 'sau', 'rung'];
        for (const k in s.kim) s.kim[k] = R.O_NHA;
        s.bag.phan = phan;
        (s.tro ??= { rec: {} }).rec.minesweeper = { xong: 1 };
        for (let i = 0; i < 80; i++) {
          s.that.ngay++;
          const m = chuyenNay(s);
          if (!m) return null;
          const p = s.bag.phan,
            r = nghe(s, m);
          if (m.qua.phan) return { them: s.bag.phan - p, ba: r.ba, n: m.qua.phan };
        }
        return null;
      };
    const a = thuNghe(20, 0),
      b = thuNghe(12, 0),
      d = thuNghe(12, 9);
    ok('chuyện nhà tặng phân: về sau thì được chọn', !!a?.ba && a.them === 0, c.id);
    ok('chương hai kho còn ít thì vẫn cho phân ngay', !!b && !b.ba && b.them === b.n, JSON.stringify(b));
    ok('chương hai kho đầy thì được chọn', !!d?.ba && d.them === 0);
  }
  /* gian lận */
  {
    const a = trai();
    BB.dungFloo(a);
    BB.ghiGiup(a, 'a');
    const thu = (f, ma) => {
      const s = chep(a);
      f(s);
      const r = kiem(a, s, MS, MS + 6e5);
      ok(`bắt được: ${ma}`, !r.ok, r.loi.join());
    };
    thu((s) => {
      quaBa(s, 'giup', 2);
    }, 'tự phát thêm quà giúp bạn');
    thu((s) => {
      quaBa(s, 'tran', 8);
    }, 'quà trận không có trận');
    thu((s) => {
      quaBa(s, 'cup', 9);
    }, 'quà cúp không có lễ');
    thu((s) => {
      quaBa(s, 'nha', 3);
    }, 'quà chuyện nhà không có chuyện');
    thu((s) => {
      quaBa(s, 'ban', 8);
    }, 'quà mốc bạn bè khống');
    thu((s) => {
      s.co.hoa = (s.co.hoa ?? 0) + 40;
      s.quaba.mon.hoa = 40;
    }, 'khai món nhiều hơn phần quà');
    thu((s) => {
      s.quaba.cho[0][2] = 50;
    }, 'phần quà to quá');
    thu((s) => {
      s.quaba.so = 5;
    }, 'số phần không khớp');
    thu((s) => {
      delete s.quaba;
    }, 'xóa sổ quà');
    thu((s) => {
      chonBa(s, 1, 2);
      s.quaba.nhan = [5, 0, 0];
      s.quaba.so = 5;
      s.quaba.theo.giup = 5;
    }, 'khai phấn khống');
    const s = chep(a);
    ok('không sửa gì thì sạch', kiem(a, s, MS, MS + 6e5).ok, kiem(a, s, MS, MS + 6e5).loi.join());
    ok('trại cũ chưa có sổ quà', khuonBa(trai()).length === 0 && kiem(trai(), trai(), MS, MS + 6e5).ok);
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
  { page: p, loi, dong } = await moGame(b, CO),
  chup = async (t) => {
    await p.waitForTimeout(450);
    await p.screenshot({ path: `${RA}quaba-${kieu}-${t}.jpg`, type: 'jpeg', quality: 86 });
  };
const bam = async (q) => {
  const e = p.locator(q).first();
  await e.scrollIntoViewIfNeeded();
  await (CO.cham ? e.tap() : e.click());
  await p.waitForTimeout(250);
};
/** Bảng đang mở: nút nào nhỏ hơn 44 điểm, chữ nào tràn ngang. */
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
await p.evaluate(async () => {
  const t = window.trai,
    S = t.S,
    { R } = t;
  S.gap = true;
  S.story = 20;
  S.stage = 5;
  S.mill = S.mo = true;
  S.order = R.STORY[20] ?? S.order;
  S.can = {};
  S.xu = 5e4;
  S.cu = { ten: 'Trại Thử', cap: 40 };
  S.capNhan = 999;
  for (const k in S.kim) S.kim[k] = R.O_NHA;
  S.khu = ['ao', 'doi', 'sau', 'rung'];
  S.bag.phan = 9;
  R.dungCuu(S);
  R.dungCup(S);
  await t.dayDu;
  t.applyStage(false);
  t.bay();
  const Q = await import('./src/quaba.js');
  window.Q = Q;
  Q.quaBa(S, 'giup', 2);
  Q.quaBa(S, 'tran', 8);
  t.step(20);
});
await p.evaluate(() => ((trai.soTrai.moNgan = { tuan: true, duong: true }), trai.soTrai.mo('nay')));
const hang = p.locator('[data-di="quaba:"]');
ok('Hôm nay có hàng quà chờ', (await hang.count()) === 1 && /2 phần quà/.test(await hang.innerText()));
await hang.scrollIntoViewIfNeeded();
await chup('homnay');
await bam('[data-di="quaba:"]');
await p.waitForSelector('.theQua');
await chup('chon');
await soi('ba thẻ');
ok(
  'đúng ba thẻ, có nhãn',
  (await p.locator('#sheet .theQua').count()) === 3 &&
    (await p.locator('.baQua').getAttribute('aria-label')) === 'Chọn một trong ba',
);
await p.keyboard.press('Escape');
await p.waitForTimeout(200);
ok(
  'Esc đóng, quà vẫn chờ',
  await p.evaluate(() => !document.querySelector('#sheet').open && window.Q.choBa(window.trai.S).length === 2),
);
await p.evaluate(() => ((trai.soTrai.moNgan = { tuan: true, duong: true }), trai.soTrai.mo('nay')));
await bam('[data-di="quaba:"]');
await p.waitForSelector('.theQua');
const phan0 = await p.evaluate(() => window.trai.S.bag.phan);
await bam('.theQua[data-ba="2"]');
await p.waitForTimeout(1100);
ok(
  'chọn phân: cộng đúng 2, hiện phần kế',
  await p.evaluate(
    (a) =>
      window.trai.S.bag.phan === a + 2 &&
      document.querySelector('#sheet').open &&
      document.querySelectorAll('#sheet .theQua').length === 3,
    phan0,
  ),
);
await bam('.theQua[data-ba="1"]');
await p.waitForTimeout(500);
ok(
  'hết quà thì bảng đóng, món vào khay',
  await p.evaluate(
    () =>
      !document.querySelector('#sheet').open &&
      window.trai.S.quaba.nhan[1] === 1 &&
      !window.Q.choBa(window.trai.S).length,
  ),
);
await chup('xong');
/* lễ trao cúp */
await p
  .evaluate(async () => {
    const t = window.trai,
      S = t.S,
      m = await import('./src/quabave.js'),
      q = window.Q.quaBa(S, 'cup', 4);
    S.cup ??= { khoa: '2026-W11', mon: {}, tuan: 2, xem: '' };
    S.cup.tuan = 2;
    t.bangCup.le(
      { nha: 'Gryffindor', nhat: { khoa: '2026-W10', ten: 'Liên Minh Song Hùng', nha: ['Gryffindor', 'Slytherin'] } },
      { mon: 4, ba: q },
      [m.theHtml(t.soTrai.g, q), (e) => m.noiThe(e, t.soTrai.g, q)],
    );
  })
  .catch((e) => ok('mở lễ trao cúp', false, e.message));
await chup('cup');
await soi('lễ trao cúp');
await bam('.theQua[data-ba="1"]');
ok(
  'chọn ngay trong bảng trao cúp, bảng vẫn mở',
  await p.evaluate(
    () =>
      document.querySelector('#sheet').open &&
      !document.querySelector('.theQua') &&
      /Đã nhận/.test(document.querySelector('#sheet').innerText),
  ),
);
await chup('cup2');
await bam('.go.wide');
/* sau trận, và người bận tay */
await p.evaluate(() => {
  const t = window.trai;
  t.moQuaBa(window.Q.quaBa(t.S, 'tran', 8), [
    'Hết trận, 200 : 150',
    'Bác Hagrid có quà cho khán giả ngoan, thứ Bảy tuần sau lại đấu.',
  ]);
});
await p.waitForSelector('.theQua');
await chup('tran');
await soi('bảng sau trận');
await bam('[data-sau]');
ok(
  'để sau thì quà nằm chờ',
  await p.evaluate(() => window.Q.choBa(window.trai.S).length === 1 && !document.querySelector('#sheet').open),
);
/* chuyện nhà tặng phân: cảnh xong thì được chọn */
await p.evaluate(async () => {
  const t = window.trai,
    S = t.S,
    { CHUYEN } = await import('./src/chuyenngay.js');
  window.Q.chonBa(S, window.Q.choBa(S)[0][0], 2);
  S.story = t.R.STORY.length;
  (S.tro ??= { rec: {} }).rec.minesweeper = { xong: 1 };
  S.vat = { ngay: -1, nghe: CHUYEN.map((c) => c.id).filter((id) => id !== 'bom1'), vong: [] };
  void t.dien('ngay');
});
await p.waitForFunction("document.body.classList.contains('canh')", null, {
  timeout: 20000,
}); /* trang mở với ?dung=1 nên đồng hồ đứng: phải tự quay từng khung */
let noi = false;
for (let i = 0; i < 400 && !(await p.evaluate(() => !!document.querySelector('#sheet[open] .theQua'))); i++) {
  noi ||= await p.evaluate(() => !document.querySelector('#loi').hidden);
  if (noi && i % 8 === 0) await p.evaluate(() => document.querySelector('#qua').click());
  await p.evaluate(() => window.trai.step(20));
  await p.waitForTimeout(25);
}
ok('cảnh chuyện nhà có người nói', noi);
ok(
  'nghe chuyện nhà xong thì được chọn quà',
  await p.evaluate(
    () =>
      /Quà của người nhà/.test(document.querySelector('#sheet h2')?.textContent ?? '') &&
      window.Q.choBa(window.trai.S)[0]?.[1] === 'nha',
  ),
);
await chup('nha');
await bam('.theQua[data-ba="1"]');
await p.waitForTimeout(400);
console.log(loi.length ? `SAI lỗi trang: ${loi.join(' | ').slice(0, 600)}` : 'sạch lỗi');
if (loi.length) sai++;
await dong();
await b.close();
console.log(sai ? `${sai} chỗ sai` : 'đạt cả');
process.exit(sai ? 1 : 0);
