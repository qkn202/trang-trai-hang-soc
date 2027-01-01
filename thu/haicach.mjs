// node haicach.mjs luat : đơn có hai cách trả, hai nhóm món có hạn. node haicach.mjs dt|ngang|nho|pc : bấm thật trong
// tờ đơn, ảnh ở thu/out.
import * as R from '../src/rules.js';
import * as H from '../src/haicach.js';
import * as T from '../src/than.js';
import * as K from '../src/cap.js';
import { GIONG, giongGan } from '../src/laigiong.js';
import { QUAY_TRANG } from '../src/homnay.js';
import { kiem } from '../src/kiem.js';
import { CONG } from '../src/nhomlang.js';
const ma = process.argv[2] ?? 'luat',
  hong = [],
  la = (ten, dk, them = '') => {
    if (!dk) hong.push(ten);
    console.log(dk ? 'đạt ' : 'SAI ', ten, dk ? '' : typeof them === 'string' ? them : JSON.stringify(them));
  },
  sao = (s) => JSON.parse(JSON.stringify(s)),
  T0 = Date.UTC(2027, 0, 4, 3);
function trai(story = R.STORY.length, cap = 20, h = 7) {
  const s = R.newGame(h);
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
  s.cu = { ten: 'x', cap };
  s.capNhan = K.capTrai(s);
  R.doCho(s);
  return s;
}
const day = (s, o) => {
    for (const g in o.need) s.bag[g] = Math.max(s.bag[g] ?? 0, 30);
  },
  donCo = (s, loai) => {
    for (const e of R.EXTRA)
      for (let l = 0; l < 4; l++) {
        const o = { ...e, l };
        if (Object.keys(e.need).every((k) => R.coMon(s, k)) && H.quaDon(s, o)?.loai === loai) return o;
      }
    return null;
  };
if (ma === 'luat') {
  /* hai nhóm có hạn */
  {
    const s = trai();
    let sai = 0,
      hai = 0;
    for (let q = 0; q < 1500; q++) {
      const i = (q % (s.cho.length + 1)) - 1;
      if (q % 40 === 0) s.hom = null;
      const o = i < 0 ? s.order : s.cho[i];
      day(s, o);
      i < 0 ? R.deliver(s) : R.giaoCho(s, i);
      const L = [s.order, ...s.cho].flatMap(R.nhomHan);
      /* đơn lớn và lời đổi đồ sáng nay hẹn riêng, không tính */
      if (new Set(L).size !== L.length) sai++;
      if (new Set(L).size === 2) hai++;
    }
    la('mỗi lúc mỗi nhóm có hạn nhiều nhất một đơn, kể cả đơn chính', sai === 0, `${sai} lần`);
    la('hai nhóm được xin cùng lúc', hai > 50, `${hai} lần`);
  }
  la(
    'độ nặng công của nhóm giúp làng không đổi theo giá',
    CONG.sup === 15 && CONG.bi === 8 && CONG.sua === 4 && CONG.lua === 1,
    CONG,
  );
  /* quà định sẵn */
  const s = trai();
  let sai = [];
  for (const e of R.EXTRA)
    for (let l = 0; l < 4; l++) {
      const o = { ...e, l },
        q = H.quaDon(s, o);
      if (!q) {
        sai.push(['không có quà', e.say]);
        continue;
      }
      if (JSON.stringify(q) !== JSON.stringify(H.quaDon(sao(s), sao(o)))) sai.push(['đổi quà', e.say]);
      if (
        q.loai === 'mon' &&
        !(QUAY_TRANG.some(([k]) => k === q.k) && q.n >= 1 && q.n <= H.MON_TOI_DA && q.n * R.ITEMS[q.k].gia <= o.xu)
      )
        sai.push([q, o.xu]);
    }
  la('đơn nào cũng có một món quà, mở lại vẫn đúng món, đồ bày không quá giá đơn', !sai.length, sai.slice(0, 3));
  const c = {};
  for (const e of R.EXTRA)
    for (let l = 0; l < 4; l++) {
      const q = H.quaDon(s, { ...e, l });
      c[q.loai] = (c[q.loai] ?? 0) + 1;
    }
  la(
    'ba loại quà đều hay gặp',
    ['tim', 'phan', 'mon'].every((k) => c[k] > 30),
    c,
  );
  const thuong = { ...R.EXTRA[5], l: 1 };
  la(
    'đơn truyện, đơn nhỏ, đơn lớn, đơn đổi đồ không có quà',
    [
      { ...thuong, id: 'x' },
      { ...thuong, nho: 1 },
      { ...thuong, lon: 1 },
      { ...thuong, tra: {} },
      { ...thuong, viec: ['mua', 1] },
      null,
    ].every((o) => H.quaDon(s, o) === null),
  );
  {
    const a = trai(R.CHUONG2 - 1);
    la(
      'trước khi xong chương hai thì chưa có',
      a.cho.every((o) => H.quaDon(a, o) === null),
    );
    const b = trai(R.CHUONG2);
    la(
      'xong chương hai là có',
      R.EXTRA.some((o) => H.quaDon(b, o)),
    );
  }
  {
    const a = sao(s);
    R.soNgay(a).don = R.CU_MET.at(-1)[0];
    la('cú mệt thì không chở quà', H.quaDon(a, thuong) === null);
  }
  /* lấy từng loại */
  for (const loai of ['tim', 'phan', 'mon'])
    for (const cho of [true, false]) {
      const a = trai(),
        o = donCo(a, loai);
      if (cho) a.cho[0] = o;
      else a.order = o;
      day(a, o);
      const b = sao(a),
        q = H.quaDon(a, o),
        id = giongGan(a),
        r = H.layQua(a, cho ? 0 : -1);
      la(
        `lấy ${loai} (${cho ? 'đơn chờ' : 'đơn chính'}): không có Sickle, trừ hàng, vẫn đếm một đơn`,
        !!r &&
          a.xu === b.xu &&
          Object.entries(o.need).every(([k, n]) => a.bag[k] === b.bag[k] - n) &&
          R.soNgay(a).don === R.soNgay(b).don + 1 &&
          a.dem.don === b.dem.don + 1 &&
          a.dem.layqua === 1 &&
          (cho ? a.cho[0] : a.order).say !== o.say,
      );
      if (loai === 'tim')
        la('  được đúng hai tim, hôm nay chỉ một lần', T.timCua(a, q.w) === 2 && H.quaDon(a, o).loai === 'mon');
      if (loai === 'phan')
        la(
          '  được đúng một phấn của giống gần đủ nhất',
          a.lai.phan[id] === (b.lai?.phan?.[id] ?? 0) + 1 && a.dem.layphan === 1,
        );
      if (loai === 'mon') la('  đồ nằm trong khay', a.co[q.k] === (b.co[q.k] ?? 0) + q.n);
      const k = kiem(b, a, T0, T0 + 60_000);
      la('  máy chủ nhận', k.ok, k.loi);
      const m = R.moTrai(sao(a));
      la(
        '  mở lại trại thì còn nguyên',
        m.dem.layqua === 1 &&
          JSON.stringify(m.co) === JSON.stringify(a.co) &&
          JSON.stringify(m.than) === JSON.stringify(a.than),
      );
      if (loai === 'mon') {
        let n = 0,
          xu = a.xu;
        for (let i = 0; i < 40 && !n; i++)
          for (let j = 0; j < 40 && !n; j++) {
            const w = R.buyItem(a, q.k, { i: i - 20, j: j - 20, r: 0 });
            if (w) {
              n = 1;
              la(
                '  bày ra rồi cất đi không ra Sickle',
                a.xu === xu && R.removeItem(a, w) === 0 && a.xu === xu && a.co[q.k] === (b.co[q.k] ?? 0) + q.n,
              );
            }
          }
        la('  bày được ra sân', n === 1);
      }
    }
  {
    const a = trai(),
      o = donCo(a, 'mon');
    a.cho[0] = o;
    for (const g in a.bag) a.bag[g] = 0;
    la('chưa đủ hàng thì không lấy được', H.layQua(a, 0) === null && a.dem.layqua === undefined);
  }
  {
    const a = trai(),
      o = donCo(a, 'tim');
    a.than = { [o.who ?? 'molly']: [15, 1] };
    la('đủ mười lăm tim thì đổi sang đồ bày', H.quaDon(a, o).loai === 'mon');
    a.than = { [o.who ?? 'molly']: [1, 1] };
    a.cho[0] = o;
    day(a, o);
    const r = H.layQua(a, 0);
    la('chạm mốc ba tim thì có chuyện và quà của mốc', r.moc === 0 && a.co[r.qua[0]] >= r.qua[1]);
  }
  {
    const a = trai(R.CHUONG2),
      b = sao(a);
    b.lai = { phan: {}, co: Object.keys(GIONG), chon: {}, moc: 0 };
    la(
      'hết giống để lai thì không tặng phấn',
      R.EXTRA.every((e) => [0, 1, 2, 3].every((l) => H.quaDon(b, { ...e, l })?.loai !== 'phan')),
    );
  }
  /* khai khống */
  {
    const a = trai(),
      id = giongGan(a),
      khong = (ten, sua) => {
        const b = sao(a);
        b.luc = T0;
        sua(b);
        const k = kiem(a, b, T0, T0 + 3_600_000);
        la(`khai khống: ${ten}`, !k.ok, k.loi);
      };
    khong('lấy quà mà không giao đơn', (b) => {
      b.dem.layqua = 1;
    });
    khong('phấn nhiều hơn số lần lấy quà', (b) => {
      b.dem.layphan = 1;
    });
    khong('thêm phấn mà không có lần lấy nào', (b) => {
      b.lai = { phan: { [id]: 2 }, co: [], chon: {}, moc: 0 };
    });
    khong('thêm tim mà không giao đơn', (b) => {
      b.than = { ron: [2, R.ngayThat(T0)] };
    });
    khong('thêm đồ bày mà không giao đơn', (b) => {
      b.co.ghe = (b.co.ghe ?? 0) + 12;
    });
    khong('dấu lạ', (b) => {
      b.haiCach = 7;
    });
  }
  {
    const a = trai(R.CHUONG2 - 1);
    const b = sao(a);
    b.dem.layqua = 1;
    la('chưa xong chương hai mà đã có sổ lấy quà', H.khuonHaiCach(b).length === 1 && H.khuonHaiCach(a).length === 0);
  }
  /* đơn giá cũ trong bản lưu */
  {
    const a = trai(),
      m = R.EXTRA[7];
    a.cho[0] = { ...m, need: { ...m.need, sup: 1 }, them: ['sup', 1], xu: 500 };
    a.cho[1] = { ...R.EXTRA[1], xu: 360 };
    const b = R.moTrai(sao(a));
    la(
      'đơn treo giá cũ được tính lại lúc mở trại',
      b.cho[0].xu === R.giaMam(m.need, ['sup', 1]) && b.cho[1].xu === R.EXTRA[1].xu,
    );
    day(a, a.cho[1]);
    const c = sao(a);
    R.giaoCho(c, 1);
    const k = kiem(a, c, T0, T0 + 60_000);
    la('trang cũ chưa nạp lại mà giao đơn giá cũ thì không bị coi là gian lận', k.ok, k.loi);
  }
} else {
  const { RA, moGame, moTrinhDuyet } = await import('./trinhduyet.mjs'),
    [w, h] = { dt: [390, 844], ngang: [844, 390], nho: [320, 568], pc: [1280, 800] }[ma],
    br = await moTrinhDuyet(),
    { page: p, loi, dong } = await moGame(br, { q: '?dung=1&canh=0', w, h });
  p.setDefaultTimeout(9000);
  const E = (f, a) => p.evaluate(f, a),
    nghi = (ms) => p.waitForTimeout(ms),
    anh = (t) => p.screenshot({ path: `${RA}/haicach-${ma}-${t}.png` });
  await E(() => {
    const G = window.trai,
      { S, R } = G;
    S.gap = true;
    S.mo = true;
    S.phep.hoc = true;
    for (let i = S.story; i < R.STORY.length; i++) {
      S.story = i;
      S.order = R.STORY[i];
      for (const [g, m] of Object.entries(S.order.need ?? {})) S.bag[g] = m;
      if (S.order.viec) S.viec = S.order.viec[1];
      R.deliver(S);
    }
    for (const k in S.kim) S.kim[k] = 0;
    S.stage = 5;
    S.cu = { ten: 'Thử', cap: 20 };
    S.capNhan = 20;
    S.xu = 500;
    S.than = { luna: [1, 0] };
    G.applyStage(false);
    G.bay();
    G.step(60);
  });
  /* ba đơn: quà là tim, phấn, đồ bày; đơn chính có tim */
  const q0 = await E(async () => {
    const H = await import('./src/haicach.js'),
      { S, R } = window.trai,
      tim = (loai, bo) => {
        for (const e of R.EXTRA)
          for (let l = 0; l < 4; l++) {
            const o = { ...e, l };
            if (
              !bo.includes(e.who ?? 'molly') &&
              e.who !== 'fleur' &&
              Object.keys(e.need).every((k) => R.coMon(S, k)) &&
              H.quaDon(S, o)?.loai === loai
            )
              return o;
          }
        return null;
      };
    const a = tim('tim', []),
      b = tim('phan', [a.who ?? 'molly']),
      c = tim('mon', [a.who ?? 'molly', b.who ?? 'molly']),
      d = { ...tim('tim', [a.who ?? 'molly', b.who ?? 'molly', c.who ?? 'molly']), need: { lua: 99 } };
    S.order = a;
    S.cho = [b, c, d];
    for (const k in S.bag) S.bag[k] = 0;
    for (const o of [a, b, c]) for (const g in o.need) S.bag[g] = 30;
    window.trai.moDon();
    return [a, b, c, d].map((o) => H.quaDon(S, o).loai);
  });
  la('dựng được bốn đơn', q0.join() === 'tim,phan,mon,tim', q0);
  await nghi(500);
  await anh('1-don');
  la('có câu giải thích lần đầu', (await p.locator('#gioiLay').count()) === 1);
  la('nút chính vẫn là Sickle', /nhận \d+ Sickle/.test(await p.locator('#sheet .go.wide').first().innerText()));
  /** Mở khay chọn của đơn i rồi lấy món quà riêng của đơn. */
  const lay = async (i) => {
    await p.locator(`[data-chon="${i}"]`).click();
    await nghi(300);
    await p.locator('.khayNl [data-nl="qua"]').click();
  };
  const do_ = () =>
    E(() => {
      const s = document.querySelector('#sheet'),
        L = [...s.querySelectorAll('.layQua')].map((e) => {
          const r = e.getBoundingClientRect();
          return [
            e.textContent,
            Math.round(r.width),
            Math.round(r.height),
            e.scrollWidth <= e.clientWidth + 1,
            r.left >= 0 && r.right <= innerWidth + 1,
            e.getAttribute('aria-label'),
          ];
        });
      return { L, tran: s.scrollWidth > s.clientWidth + 1, noi: s.querySelectorAll('.hoacLay').length };
    });
  const d = await do_();
  la(
    'nút lấy quà đủ cao, chữ không tràn, có nhãn đọc',
    d.L.length >= 2 && d.L.every((q) => q[2] >= 44 && q[3] && q[4] && /thay Sickle$/.test(q[5])) && !d.tran,
    d,
  );
  la('đơn chưa đủ hàng chỉ nói trước quà, không có nút', d.noi >= 1, d.noi);
  await nghi(200);
  await anh('2-cho');
  const xu = await E(() => window.trai.S.xu);
  await lay('0');
  await nghi(400);
  la(
    'bấm lấy phấn: Sickle đứng yên, có phấn, có lời báo',
    await E(
      (x) =>
        window.trai.S.xu === x &&
        window.trai.S.dem.layphan === 1 &&
        /phấn .* trên \d/.test(document.querySelector('#sheet .camOn')?.textContent ?? ''),
      xu,
    ),
  );
  await E(() => document.querySelector('#sheet').scrollTo(0, 0));
  await anh('3-phan');
  await lay('1');
  await nghi(400);
  la(
    'bấm lấy đồ bày: có lời báo đồ nằm trong khay Xây',
    await E(
      (x) =>
        window.trai.S.xu === x &&
        window.trai.S.dem.layqua === 2 &&
        /khay Xây/.test(document.querySelector('#sheet .camOn')?.textContent ?? ''),
      xu,
    ),
  );
  await E(() => document.querySelector('#sheet').scrollTo(0, 0));
  await nghi(200);
  await anh('4-do');
  await lay('-1');
  await nghi(400);
  la(
    'đơn chính cũng lấy tim được',
    await E(
      (x) =>
        window.trai.S.xu === x &&
        window.trai.S.dem.layqua === 3 &&
        /thêm 2 tim/.test(document.querySelector('#sheet .camOn')?.textContent ?? ''),
      xu,
    ),
  );
  await E(() => document.querySelector('#sheet').scrollTo(0, 0));
  await nghi(200);
  await anh('5-tim');
  await p.keyboard.press('Escape');
  await nghi(200);
  la('Esc đóng được', await E(() => !document.querySelector('#sheet').open));
  await E(() => {
    const { S } = window.trai;
    for (const g in S.bag) S.bag[g] = 30;
    window.trai.moDon();
  });
  await nghi(300);
  la('lần sau không giải thích nữa', (await p.locator('#gioiLay').count()) === 0);
  await p.locator('#sheet .go.wide').first().click();
  await nghi(300);
  la(
    'bấm nút chính vẫn nhận Sickle ngay, không thêm bước',
    await E((x) => window.trai.S.xu > x && window.trai.S.dem.layqua === 3, xu),
  );
  await anh('6-sau');
  la('không có lỗi trang', !loi.length, loi.slice(0, 2));
  await dong();
  await br.close();
}
console.log(hong.length ? `HỎNG ${hong.length}: ${hong.join('; ')}` : 'đạt cả');
process.exit(hong.length ? 1 : 0);
