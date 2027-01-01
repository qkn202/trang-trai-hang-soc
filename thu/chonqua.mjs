// node chonqua.mjs luat : xong việc thì được đổi Sickle lấy nguyên liệu (laynl.js): số lượng, kho, chạn bếp, khai khống.
// node chonqua.mjs dt|ngang|nho|pc : bấm thật trong tờ đơn, ảnh ở thu/out.
import * as R from '../src/rules.js';
import * as L from '../src/laynl.js';
import * as P from '../src/bepluat.js';
import * as K from '../src/cap.js';
import { kiem } from '../src/kiem.js';
const ma = process.argv[2] ?? 'luat',
  hong = [],
  la = (ten, dk, them = '') => {
    if (!dk) hong.push(ten);
    console.log(dk ? 'đạt ' : 'SAI ', ten, dk ? '' : typeof them === 'string' ? them : JSON.stringify(them));
  },
  sao = (s) => JSON.parse(JSON.stringify(s)),
  T0 = Date.UTC(2027, 0, 4, 3);
function trai(story = R.STORY.length, khu = []) {
  const s = R.newGame(7);
  s.gap = true;
  s.mo = true;
  s.phep.hoc = true;
  while (s.story < story) {
    const o = s.order;
    for (const [k, n] of Object.entries(o.need ?? {})) s.bag[k] += n;
    if (o.viec) s.viec = o.viec[1];
    R.deliver(s);
  }
  if (story >= R.CHUONG1) R.vaoNhipThat(s, T0);
  s.cu = { ten: 'x', cap: 30 };
  s.capNhan = K.capTrai(s);
  if (khu.length) s.khu = khu;
  R.doCho(s);
  R.sangNay(s);
  return s;
}
const day = (s, o) => {
  for (const g in o.need) s.bag[g] = Math.max(s.bag[g] ?? 0, 30);
};
if (ma === 'luat') {
  la(
    'đủ mọi nguyên liệu: phân, tám giống cây, trứng, táo, sữa, len và bốn nguyên liệu bếp',
    ['phan', 'trung', 'tao', 'sua', 'len', ...Object.keys(R.CROPS), ...P.DS_NL].every((k) => L.DS_LAY.includes(k)),
    L.DS_LAY,
  );
  /* mỗi việc bày ba món ngẫu nhiên, không bao giờ đáng hơn số Sickle đã nhường */
  {
    const s = trai(R.STORY.length, ['ao', 'doi', 'rung']),
      gap = {},
      sai = [];
    for (let n = 0; n < 2000; n++) {
      s.order = R.donCu(s, s.order);
      const L1 = L.dsLay(s, -1),
        xu = L.xuO(s, -1);
      if (L1.length !== 3 || new Set(L1.map(([k]) => k)).size !== 3) sai.push(['số món', s.order.need, L1]);
      for (const [k, m] of L1) {
        gap[k] = (gap[k] ?? 0) + 1;
        if (!(m >= 1) || (!P.laNl(k) && k !== 'phan' && m * R.GIA[k] > xu)) sai.push([xu, k, m]);
      }
    }
    la('đơn nào cũng bày đúng ba món khác nhau, không đáng hơn số Sickle đã nhường', !sai.length, sai.slice(0, 3));
    const mo = L.DS_LAY.filter((k) => L.moLay(s, k));
    la(
      'món nào đã mở cũng có lúc hiện ra',
      mo.every((k) => gap[k] > 20),
      gap,
    );
    /* ba món đứng yên tới lúc giao: đợi, giao việc khác, lưu rồi mở lại, hết lượt trả gấp đôi */
    const ten = (q, i) =>
      L.dsLay(q, i)
        .map(([k]) => k)
        .join();
    let dung = true;
    for (let n = 0; n < 200 && dung; n++) {
      s.order = R.donCu(s, s.order);
      R.doiDon({ ...s, hom: undefined }, 0);
      const a = [-1, 1, 'lon'].map((i) => ten(s, i)),
        b = sao(s);
      day(b, b.cho[0]);
      R.giaoCho(b, 0);
      R.soNgay(b).don = 3 + (n % 90);
      const c = R.moTrai(sao(b));
      dung = [-1, 1, 'lon'].every((i, j) => ten(b, i) === a[j] && ten(c, i) === a[j]);
    }
    la('ba món đứng yên tới lúc giao, mở lại trại cũng không đổi', dung);
    const cu = sao(s);
    delete cu.order.so;
    la(
      'đơn của bản lưu cũ chưa có số riêng vẫn bày được ba món',
      L.dsLay(cu, -1).length === 3 && ten(cu, -1) === ten(sao(cu), -1),
    );
  }
  /* món chưa mở thì không bày ra */
  {
    const a = trai(R.CHUONG1 - 1),
      b = trai(R.CHUONG1),
      c = trai();
    la('chương một chỉ có Sickle', L.dsLay(a, -1).length === 0);
    const hien = (s, xu) => {
      const r = new Set();
      for (let n = 0; n < 600; n++) {
        s.order = { id: `thu${n}`, need: {}, xu };
        for (const [k] of L.dsLay(s, -1)) r.add(k);
      }
      return r;
    };
    const B = hien(b, 1400);
    la(
      'sau chương một: có phân, lúa, đậu; chưa có trứng, mận, len, bột mì',
      ['phan', 'lua', 'dau'].every((k) => B.has(k)) && !['trung', 'man', 'len', 'botmi'].some((k) => B.has(k)),
      [...B],
    );
    const C = hien(c, 1400);
    la('chưa mở đồi cừu thì chưa có len', C.has('sua') && !C.has('len'), [...C]);
  }
  /* giao thật ở cả ba chỗ */
  for (const i of [-1, 0, 'lon']) {
    const a = trai(R.STORY.length, ['ao', 'doi', 'rung']),
      o = L.viecO(a, i);
    day(a, o);
    for (const [k, n] of L.dsLay(a, i)) {
      const b = sao(a),
        r = L.layNl(b, i, k),
        tra = i === 'lon' ? o.tang : null,
        kq = kiem(a, b, T0, T0 + 60_000);
      la(
        `chỗ ${i}, lấy ${n} ${k}: Sickle đứng yên, trừ hàng, thêm đúng số, đếm một việc`,
        !!r &&
          b.xu === a.xu &&
          Object.entries(o.need).every(([g, q]) => g === k || b.bag[g] === a.bag[g] - q) &&
          (P.laNl(k)
            ? P.coBep(b, k) === P.coBep(a, k) + n
            : b.bag[k] - a.bag[k] + (o.need[k] ?? 0) === n + (k === 'phan' && i !== 'lon' ? R.kem(a, o) : 0)) &&
          b.dem.don === a.dem.don + 1 &&
          b.dem.laynl === 1 &&
          b.laynl[k] === n &&
          (!tra || (b.co[tra[0]] ?? 0) === (a.co[tra[0]] ?? 0) + tra[1]),
      );
      la('  máy chủ nhận', kq.ok, kq.loi);
      const m = R.moTrai(sao(b));
      la(
        '  mở lại trại còn nguyên',
        JSON.stringify(m.laynl) === JSON.stringify(b.laynl) && JSON.stringify(m.bag) === JSON.stringify(b.bag),
      );
    }
  }
  {
    const a = trai(R.CHUONG1),
      o = a.order;
    la(
      'việc truyện cũng đổi được, truyện đi tiếp',
      !!o.id &&
        (day(a, o), (a.viec = o.viec?.[1] ?? 0), L.layNl(a, -1, L.dsLay(a, -1)[0][0])) &&
        a.story === R.CHUONG1 + 1 &&
        a.order.id !== o.id,
    );
  }
  {
    const a = trai();
    for (const g in a.bag) a.bag[g] = 0;
    la('chưa đủ hàng thì không đổi được', L.layNl(a, 0, 'phan') === null && a.dem.laynl === undefined);
    day(a, a.cho[0]);
    la(
      'món không có trong danh sách thì không đổi được',
      L.layNl(a, 0, 'banhbi') === null && L.layNl(a, 0, '__proto__') === null,
    );
  }
  /* kho đang thiếu: tính cả đồ đem nấu, không tính việc sắp giao */
  {
    const a = trai();
    for (const g in a.bag) a.bag[g] = 0;
    a.order = { need: { banhbi: 2 }, xu: 300, say: 'x' };
    a.cho = [{ need: { len: 0, dau: 3 }, xu: 90, say: 'y' }];
    a.sang = { ngay: 1, lon: null, qua: null };
    a.cuoi = undefined;
    const t = L.dangThieu(a, 0);
    la(
      'thiếu bánh bí thì báo thiếu bí, lúa, sữa; không kể đậu của đơn sắp giao',
      t.bi === 2 && t.sua === 2 && t.lua >= 2 && !(t.dau > 0),
      t,
    );
    a.bag.sua = 9;
    la('đủ sữa rồi thì thôi báo sữa', L.dangThieu(a, 0).sua === undefined);
  }
  /* khai khống */
  {
    const a = trai(R.STORY.length, ['ao', 'doi', 'rung']),
      o = a.cho[0];
    day(a, o);
    const [mon] = L.dsLay(a, 0)[0];
    const khong = (ten, sua) => {
      const b = sao(a);
      b.luc = T0;
      sua(b);
      const k = kiem(a, b, T0, T0 + 3_600_000);
      la(`khai khống: ${ten}`, !k.ok, k.loi);
    };
    khong('lấy hàng mà không giao việc nào', (b) => {
      b.dem.laynl = 1;
      b.laynl = { len: 2 };
      b.bag.len += 2;
    });
    khong('có hàng mà không có lần lấy nào', (b) => {
      b.laynl = { len: 2 };
    });
    khong('lấy nhiều hơn đơn trả', (b) => {
      L.layNl(b, 0, mon);
      b.laynl = { len: 400 };
      b.bag.len += 400;
    });
    khong('vừa lấy Sickle vừa lấy hàng', (b) => {
      L.layNl(b, 0, mon);
      b.xu += 5000;
    });
    khong('món không có trong danh sách', (b) => {
      L.layNl(b, 0, mon);
      b.laynl.vang = 1;
    });
    khong('số lẻ', (b) => {
      L.layNl(b, 0, mon);
      b.laynl[mon] = 1.5;
    });
    khong('lấy bột mì khi bếp chưa mở', (b) => {
      b.dem.don += 1;
      b.dem.laynl = 1;
      b.laynl = { botmi: 1 };
    });
    const c = sao(a);
    L.layNl(c, 0, mon);
    const d = sao(c);
    d.laynl = {};
    la('xóa sổ đã lấy', !kiem(c, d, T0, T0 + 3_600_000).ok);
  }
  /* nguyên liệu bếp: dùng được để nấu, và bếp chưa có gì cũng không hỏng */
  {
    const a = trai();
    a.hog = { ...(a.hog ?? {}) };
    a.laynl = { botmi: 2 };
    la('bột mì đổi được nằm trong chạn', P.coBep(a, 'botmi') === 2 && P.coHang(a, 'botmi') === 2);
  }
} else {
  const { RA, moGame, moTrinhDuyet } = await import('./trinhduyet.mjs'),
    [w, h] = { dt: [390, 844], ngang: [844, 390], nho: [320, 568], pc: [1280, 800] }[ma],
    br = await moTrinhDuyet(),
    { page: p, loi, dong } = await moGame(br, { q: '?dung=1&canh=0', w, h });
  p.setDefaultTimeout(9000);
  const E = (f, a) => p.evaluate(f, a),
    nghi = (ms) => p.waitForTimeout(ms),
    anh = (t) => p.screenshot({ path: `${RA}/chonqua-${ma}-${t}.png` }),
    toi = async (n) =>
      E((n) => {
        const G = window.trai,
          { S, R } = G;
        S.gap = true;
        S.mo = true;
        S.phep.hoc = true;
        for (let i = S.story; i < n; i++) {
          S.story = i;
          S.order = R.STORY[i];
          for (const [g, m] of Object.entries(S.order.need ?? {})) S.bag[g] = m;
          if (S.order.viec) S.viec = S.order.viec[1];
          R.deliver(S);
        }
        G.applyStage(false);
      }, n);
  /* việc tay của truyện (ném thần lùn cho Fred): xong thì mở bảng cho chọn, không tự lấy Sickle */
  await toi(R.CHUONG1);
  await nghi(200);
  const truyen = await E(() => {
    const G = window.trai,
      { S, R } = G;
    const i = R.STORY.findIndex((o) => o.id === 'fred');
    S.story = i;
    S.order = R.STORY[i];
    S.viec = S.order.viec[1];
    G.bay();
    G.step(3);
    return {
      i,
      xu: S.xu,
      mo: document.querySelector('#sheet').open,
      chu: document.querySelector('#sheet .go.wide')?.textContent,
    };
  });
  la(
    'xong việc ném thần lùn thì bảng tự mở, chưa lấy Sickle',
    truyen.mo && /^Xong việc, nhận \d+ Sickle/.test(truyen.chu),
    truyen,
  );
  la('lần đầu có câu giải thích', (await p.locator('#gioiLay').count()) === 1);
  await p.locator('[data-chon="-1"]').click();
  await nghi(350);
  await anh('1-truyen');
  const mon1 = await p.locator('.khayNl .theNl').evaluateAll((L) => L.map((e) => e.dataset.nl));
  la('việc truyện cũng bày ba món', mon1.length === 3, mon1);
  await p.locator('.khayNl .theNl').first().click();
  await nghi(500);
  la(
    'chọn một món: truyện đi tiếp, Sickle đứng yên, sổ ghi món đó',
    await E((t) => window.trai.S.story === t.i + 1 && window.trai.S.xu === t.xu && window.trai.S.laynl[t.mon] >= 1, {
      ...truyen,
      mon: mon1[0],
    }),
  );
  await E(() => {
    const G = window.trai;
    G.boCanh?.();
    document.querySelector('#sheet').close();
  });
  await toi(R.STORY.length);
  /* tìm số riêng của đơn cho ra đúng ba món cần thử */
  const tim = (xu, can) => {
      const s = trai(R.STORY.length, ['ao', 'doi', 'rung']);
      for (let so = 1; ; so++) {
        s.order = { need: {}, xu, so };
        const co = L.dsLay(s, -1).map(([k]) => k);
        if (can.every((k) => co.includes(k))) return so;
      }
    },
    so = [tim(400, ['sua', 'len', 'phan']), tim(90, ['lua'])];
  await E((so) => {
    const G = window.trai,
      { S, R } = G;
    for (const k in S.kim) S.kim[k] = 0;
    S.stage = 5;
    S.cu = { ten: 'Thử', cap: 30 };
    S.capNhan = 30;
    S.khu = ['ao', 'doi', 'rung'];
    S.xu = 500;
    for (const k in S.bag) S.bag[k] = 0;
    S.order = { who: 'molly', need: { bi: 2 }, xu: 400, say: R.EXTRA[0].say, so: so[0] };
    S.cho = [
      { who: 'ron', need: { lua: 2 }, xu: 90, say: R.EXTRA[5].say, so: so[1] },
      { who: 'ginny', need: { banhbi: 3, len: 2 }, xu: 480, say: R.EXTRA[7].say },
    ];
    S.bag.bi = 2;
    S.bag.lua = 2;
    G.applyStage(false);
    G.bay();
    G.step(30);
    G.moDon();
  }, so);
  await nghi(400);
  la('nút chính vẫn là Sickle', /nhận \d+ Sickle/.test(await p.locator('#sheet .go.wide').first().innerText()));
  la('đơn chưa đủ hàng thì không có nút chọn', (await p.locator('[data-chon="1"]').count()) === 0);
  await p.locator('[data-chon="-1"]').click();
  await nghi(400);
  await anh('2-khay');
  const d = await E(() => {
    const s = document.querySelector('#sheet'),
      T = [...s.querySelectorAll('.theNl')].map((e) => {
        const r = e.getBoundingClientRect();
        return [
          e.dataset.nl,
          Math.round(r.width),
          Math.round(r.height),
          e.scrollWidth <= e.clientWidth + 1,
          r.left >= 0 && r.right <= innerWidth + 1,
          e.getAttribute('aria-label'),
          !!e.querySelector('img,svg,i'),
        ];
      });
    const k = s.querySelector('.khayNl').getBoundingClientRect(),
      v = s.getBoundingClientRect();
    return {
      trang: document.scrollingElement.scrollTop + document.body.scrollTop,
      thay: k.top < v.bottom - 90,
      T,
      can: [...s.querySelectorAll('.theNl.can')].map((e) => e.dataset.nl),
      tran: s.scrollWidth > s.clientWidth + 1,
    };
  });
  la(
    'đúng ba thẻ, thẻ nào cũng đủ to, chữ không tràn, có hình và nhãn đọc',
    d.T.length === 3 &&
      d.T.every((q) => q[1] >= 80 && q[2] >= 44 && q[3] && q[4] && /thay Sickle$/.test(q[5]) && q[6]) &&
      !d.tran,
    d.T.filter((q) => !(q[3] && q[4] && q[6])).slice(0, 4),
  );
  la(
    'món kho đang thiếu đứng đầu: sữa, len',
    d.can.includes('sua') && d.can.includes('len') && d.T.slice(0, d.can.length).every((q) => d.can.includes(q[0])),
    d.can,
  );
  const ba = d.T.map((q) => q[0]).join();
  await p.keyboard.press('Escape');
  await nghi(250);
  await E(() => window.trai.moDon());
  await nghi(300);
  await p.locator('[data-chon="-1"]').click();
  await nghi(350);
  la(
    'đóng bảng mở lại vẫn đúng ba món đó',
    (await p.locator('.khayNl .theNl').evaluateAll((L) => L.map((e) => e.dataset.nl).join())) === ba,
    ba,
  );
  la('mở khay thì thấy khay ngay, trang game không bị kéo lên', d.trang === 0 && d.thay, [d.trang, d.thay]);
  const truoc = await E(() => ({ xu: window.trai.S.xu, sua: window.trai.S.bag.sua }));
  await p.locator('.khayNl [data-nl="sua"]').click();
  await nghi(450);
  la(
    'chọn sữa: Sickle đứng yên, kho có sữa, có lời báo, khay đóng lại',
    await E(
      (t) =>
        window.trai.S.xu === t.xu &&
        window.trai.S.bag.sua > t.sua &&
        /sữa/.test(document.querySelector('#sheet .camOn')?.textContent ?? '') &&
        !document.querySelector('.khayNl'),
      truoc,
    ),
  );
  await E(() => document.querySelector('#sheet').scrollTo(0, 0));
  await anh('3-sau');
  await p.locator('[data-chon="0"]').click();
  await nghi(300);
  await p.locator('[data-chon="0"]').click();
  await nghi(200);
  la('bấm lại nút thì khay cất đi', (await p.locator('.khayNl').count()) === 0);
  await p.locator('[data-chon="0"]').click();
  await nghi(300);
  await anh('4-don');
  await p.locator('.khayNl [data-nl="lua"]').click();
  await nghi(400);
  la('đơn cú cũng chọn được', await E((t) => window.trai.S.xu === t.xu && window.trai.S.dem.laynl === 3, truoc));
  await p.keyboard.press('Escape');
  await nghi(200);
  la('Esc đóng được', await E(() => !document.querySelector('#sheet').open));
  la('không có lỗi trang', !loi.length, loi.slice(0, 2));
  await dong();
  await br.close();
}
console.log(hong.length ? `HỎNG ${hong.length}: ${hong.join('; ')}` : 'đạt cả');
process.exit(hong.length ? 1 : 0);
