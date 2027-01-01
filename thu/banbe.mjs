// node banbe.mjs : lò sưởi Floo: luật giúp bạn, phần trại cho người khác xem, hộp thư, kiểm máy chủ; rồi sang thăm thật
// trên bốn khổ màn hình.
import { chonBa, choBa, theBa } from '../src/quaba.js';
import { moTrinhDuyet, moGame, song, RA } from './trinhduyet.mjs';
import * as R from '../src/rules.js';
import * as K from '../src/cap.js';
import * as B from '../src/banbe.js';
import { kiem } from '../src/kiem.js';
import { cells } from '../src/dat.js';
let sai = 0;
const dung = (dk, ten) => {
  if (!dk) {
    sai++;
    console.log('SAI', ten);
  }
};
const T0 = Date.UTC(2026, 11, 25, 3),
  trai = () => {
    const a = R.newGame(5);
    a.story = R.STORY.length;
    for (const k in a.kim) a.kim[k] = 0;
    a.order = { need: { lua: 4 }, xu: 0, say: '' };
    a.capNhan = 1;
    R.vaoNhipThat(a, T0);
    return a;
  };
{
  const s = R.newGame(5);
  dung(!B.dungFloo(s), 'chưa xong chương một thì chưa có lò sưởi');
  {
    const x = trai();
    delete x.capNhan;
    x.story = R.MO_DAN.floo;
    dung(
      R.daMo(x, 'floo') && B.dungFloo(x) && x.do.some((o) => o.k === 'lofloo') && !B.flooKhay(x),
      'qua Bill mà chưa nhận quà cấp lần nào vẫn có lò',
    );
    const y = trai();
    y.story = R.MO_DAN.floo;
    for (let j = -9; j < 13; j++)
      for (let i = -13; i < 11; i++) if (R.canPut(y, 'hoa', { i, j, r: 0 })) y.do.push({ k: 'hoa', i, j, r: 0 });
    dung(
      B.dungFloo(y) && y.co.lofloo === 1 && B.flooKhay(y) && !B.dungFloo(y),
      'sân kín thì lò vào khay, một cái thôi',
    );
    const z = trai();
    delete z.capNhan;
    z.story = R.MO_DAN.floo - 1;
    B.nhanGiup(z, [{ kind: 'giup', uid: 'a', ten: 'An', viec: 'thiep', thiep: 'hoa', luc: T0 }], T0);
    dung(!z.ban && !R.daMo(z, 'floo', z.ban), 'khách ghé sớm không làm lò mở trước Bill');
  }
  const a = trai(),
    truoc = structuredClone(a);
  dung(B.dungFloo(a) && a.do.some((o) => o.k === 'lofloo') && !B.dungFloo(a), 'lò sưởi tự có đúng một lần');
  dung(kiem(truoc, a, T0, T0 + 6e4).ok, `lò sưởi thật thì qua ${kiem(truoc, a, T0, T0 + 6e4).loi}`);
  const xu = a.xu,
    phan = a.bag.phan,
    c = structuredClone(a),
    q = ['a', 'b', 'c', 'd'].map((u) => B.ghiGiup(a, u));
  dung(
    q[0].ba[0][2] === B.QUA_GIUP &&
      q[0].qua.length === 1 &&
      q[3].qua.length + q[3].ba.length === 0 &&
      !B.ghiGiup(a, 'a') &&
      a.xu === xu &&
      a.bag.phan === phan &&
      a.co.hoa === 3 &&
      choBa(a).length === 3,
    'ba trại đầu có quà tự chọn, trại đầu thêm ba khóm hoa, trại thứ tư thì không, không cho Sickle',
  );
  {
    const g = structuredClone(a),
      id = choBa(g)[0][0];
    dung(
      chonBa(g, id, theBa(g, choBa(g)[0]).length - 1)?.phan === 2 && g.bag.phan === phan + 2,
      'vẫn lấy được hai phân như cũ',
    );
  }
  dung(kiem(c, a, T0, T0 + 6e4).ok, `giúp thật thì qua ${kiem(c, a, T0, T0 + 6e4).loi}`);
  for (let d = 1; d < 60; d++) {
    a.that.ngay += 1;
    for (const u of ['a', 'b', 'c']) B.ghiGiup(a, u);
  }
  dung(
    a.ban.moc === B.MOC_BAN.length && a.co.chongchong === 1 && a.co.leutrai === 1 && B.timBan(a, 'a') === 5,
    'đủ mốc tình bạn',
  );
  a.that.ngay -= 59;
  for (const [ten, f] of [
    [
      'mon-xe',
      (x) => {
        x.co.xichdu = 1;
      },
    ],
    [
      'ban',
      (x) => {
        x.ban.n = 9;
        x.ban.moc = 3;
      },
    ],
    [
      'mon-ban',
      (x) => {
        x.do.push({ k: 'lofloo', i: -13, j: 9, r: 0, cu: 1 });
      },
    ],
    [
      'di-lui',
      (x) => {
        delete x.ban;
        x.do = x.do.filter((o) => o.k !== 'lofloo');
      },
    ],
  ]) {
    const x = structuredClone(c);
    x.co ??= {};
    f(x);
    dung(kiem(c, x, T0, T0 + 6e4).loi.includes(ten), `bắt được ${ten}: ${kiem(c, x, T0, T0 + 6e4).loi}`);
  }
}
{
  const s = trai();
  s.xu = 98765;
  s.thu = 4;
  s.cu = { ten: 'Trại bí mật', cap: 50 };
  B.dungFloo(s);
  B.ghiGiup(s, 'nguoi-la');
  s.anh = { bo: 3 };
  const x = JSON.stringify(B.traiXem(s));
  dung(
    !/98765|bí mật|nguoi-la|"bag"|"order"|"luc"|"anh"/.test(x),
    'người lạ không thấy tiền, túi đồ, tên trại, bạn bè',
  );
  const m = B.moXem(JSON.parse(x));
  dung(m.plots.length === s.plots.length && m.do.length === s.do.length && m.xu === 0, 'dựng lại đủ ruộng và đồ');
  for (const x2 of [
    null,
    {},
    { do: 'x', plots: [{ i: 0, j: 0, crop: 'constructor', g: 'NaN' }] },
    { do: [{ k: 'constructor', i: 1, j: 1 }, { k: '__proto__' }], plots: null },
  ]) {
    let ok = true;
    try {
      const y = B.moXem(x2);
      ok =
        y.plots.length > 0 &&
        y.do.some((o) => o.k === 'lo') &&
        !y.do.some((o) => !R.ITEMS[o.k]?.vi) &&
        y.plots.every((p) => p.crop === null || R.CROPS[p.crop].vi);
    } catch (e) {
      ok = String(e);
    }
    dung(ok === true, `trại hỏng vẫn mở được ${JSON.stringify(x2)} ${ok}`);
  }
}
{
  const s = trai(),
    i = 0;
  s.bag.lua += 1;
  Object.assign(s.plots[i], { crop: 'bi', g: 0.1, wet: 0, soil: 3 });
  const t = structuredClone(s),
    T1 = T0 + 12e5,
    T2 = T0 + 24e5;
  /* bí đất khô chín sau 100 phút: tưới ở phút 20, xem ở phút 40 */
  const thu = B.thuGiup('Hannah <b>', 'Hufflepuff', {
    viec: 'tuoi',
    luong: [0, 0, 99, -1, 'x'],
    luc: T1,
  });
  dung(thu.luong.join() === '0', 'thư chỉ giữ số luống hợp lệ');
  const r = B.nhanGiup(
    s,
    [
      { seq: 1, ...thu },
      { seq: 2, kind: 'sickles', sickle: 5 },
    ],
    T2,
  );
  R.denGio(s, T2);
  R.denGio(t, T2);
  dung(r.ra.length === 1 && r.ra[0].n === 1 && s.plots[i].g > t.plots[i].g, 'nước bạn tưới được tính từ lúc tưới');
  dung(kiem(t, s, T0, T2).ok || !kiem(trai(), s, T0, T2).loi.includes('lon'), 'cây được tưới giúp không bị nghi');
  dung(
    /thiệp/.test(B.loiGiup(B.nhanGiup(s, [{ kind: 'giup', ten: 'A', viec: 'thiep', thiep: 'lạ' }], T2).ra[0])),
    'thiệp lạ đổi thành lời chào',
  );
}
{
  const c = { day: 9, t: 0.3, weather: 'nang', next: 'nang' };
  for (const b of B.BAN_THU) {
    const x = B.traiThu(b, 20000, c),
      y = B.traiThu(b, 20000, c),
      z = B.traiThu(b, 20001, c);
    dung(
      JSON.stringify(x) === JSON.stringify(y) &&
        JSON.stringify(x.do) === JSON.stringify(z.do) &&
        JSON.stringify(x.plots) !== JSON.stringify(z.plots) &&
        B.canTuoi(x).length > 0 &&
        x.do.length > 22,
      `trại của ${b.ten} ${x.do.length} món`,
    );
  }
  /* mỗi trại một bản vẽ, nhà và ruộng không trại nào trùng trại nào, cây cao không che ruộng, không món nào chồng
     món nào */
  {
    let ghe = 0,
      sat = 0;
    for (const b of B.BAN_THU)
      for (let d = 20000; d < 20008; d++) {
        const x = B.traiThu(b, d, c);
        for (const g of x.do.filter((o) => o.k === 'ghe' || o.k === 'xichdu')) {
          ghe++;
          const G = cells(R.ITEMS[g.k], g),
            to = [
              ...x.plots.map((p) => cells(R.ITEMS.luong, p)),
              ...x.do.filter((q) => q !== g && R.ITEMS[q.k].w >= 3).map((q) => cells(R.ITEMS[q.k], q)),
            ].flat();
          if (G.some(([i, j]) => to.some(([m, n]) => Math.abs(m - i) < 2 && Math.abs(n - j) < 2))) sat++;
        }
      }
    dung(ghe > 0 && !sat, `ghế ở trại bạn: ${ghe} cái, ${sat} cái áp sát luống hay nhà`);
  }
  const T = B.BAN_THU.map((b) => B.traiThu(b, 20000, c)),
    ve = T.map((x) => JSON.stringify([x.do.find((o) => o.k === 'hangsoc'), x.plots.map((p) => [p.i, p.j])]));
  dung(new Set(ve).size === 4, 'bốn trại bốn kiểu');
  T.forEach((x, n) => {
    const O = new Set();
    let de = 0;
    for (const [k, o] of [...x.do.map((q) => [q.k, q]), ...x.plots.map((q) => ['luong', q])])
      for (const [i, j] of cells(R.ITEMS[k], o)) {
        const q = `${i},${j}`;
        if (O.has(q)) de++;
        O.add(q);
      }
    dung(!de && x.plots.length >= 4, `trại của ${B.BAN_THU[n].ten} chồng ${de} ô, ${x.plots.length} luống`);
    dung(
      !x.do.some(
        (o) => o.k === 'cay' && x.plots.some((p) => o.i + 2 > p.i && o.i < p.i + 4 && o.j >= p.j && o.j < p.j + 7),
      ),
      `trại của ${B.BAN_THU[n].ten} có cây che ruộng`,
    );
  });
}
const br = await moTrinhDuyet();
/* lò tự dựng sau Bill dù chưa nhận quà cấp; sân kín thì báo lò trong khay, Sổ trại có dòng để đặt */
await song(
  [
    ['dt', 390, 844, 0],
    ['nho', 360, 640, 1],
    ['pc', 1280, 720, 1],
  ],
  3,
  async ([k, w, h, kin]) => {
    const s = R.newGame(7);
    Object.assign(s, {
      gap: true,
      mo: true,
      story: R.MO_DAN.floo,
      stage: 5,
      mill: true,
      t: 0.3,
      weather: 'nang',
      day: 30,
      order: R.STORY[R.MO_DAN.floo],
    });
    for (const x in s.kim) s.kim[x] = 0;
    if (kin)
      for (let j = -9; j < 13; j++)
        for (let i = -13; i < 11; i++) if (R.canPut(s, 'hoa', { i, j, r: 0 })) s.do.push({ k: 'hoa', i, j, r: 0 });
    const { page: p, loi, dong } = await moGame(br, { w, h, q: '?canh=0', nap: JSON.stringify(s) }),
      t = `${k} ${kin ? 'sân kín' : 'sân trống'}`,
      chup = (n) => p.screenshot({ path: `${RA}ban-${k}-moc${n}.jpg`, type: 'jpeg', quality: 82 }),
      cho = (f) => p.waitForFunction(f, null, { timeout: 20000 });
    await cho(() => trai.S.do.some((o) => o.k === 'lofloo') || trai.S.co?.lofloo);
    await cho(() => /Lò sưởi Floo/.test(document.querySelector('#hint').textContent));
    await chup(1);
    const r = await p.evaluate(() => ({
      cap: trai.S.capNhan ?? null,
      san: trai.S.do.some((o) => o.k === 'lofloo'),
      khay: trai.S.co?.lofloo ?? 0,
      bao: document.querySelector('#hint').textContent,
    }));
    dung(
      r.cap === null && r.san === !kin && r.khay === +!!kin && /khay Xây/.test(r.bao) === !!kin,
      `${t}: ${JSON.stringify(r)}`,
    );
    await p.evaluate(() => trai.dayDu);
    await p.evaluate(() => trai.soTrai.mo('nay'));
    await p.waitForTimeout(300);
    const nut = await p.$('#sheet [data-di="floo:"]');
    dung(!!nut === !!kin, `${t}: dòng Lò sưởi trong Sổ trại`);
    if (nut) {
      await nut.scrollIntoViewIfNeeded();
      await chup(2);
      await nut.click();
      await cho(() => trai.xay.on && trai.xay.cam?.k === 'lofloo');
      await p.waitForTimeout(400);
      await chup(3);
    }
    dung(!loi.length, `${t} lỗi: ${loi.join(' ')}`);
    await dong();
  },
);
await song(
  [
    ['dt', 390, 844],
    ['nho', 360, 640],
    ['pc', 1280, 720],
    ['ngang', 844, 390],
  ],
  4,
  async ([k, w, h]) => {
    const { page: p, loi, dong } = await moGame(br, { w, h, dpr: 1 }),
      chup = (n) => p.screenshot({ path: `${RA}ban-${k}-${n}.jpg`, type: 'jpeg', quality: 80 }),
      cho = (f, t = 20000) => p.waitForFunction(f, null, { timeout: t }),
      buoc = (n = 6) => p.evaluate((q) => window.trai.step(q), n);
    await p.evaluate(async () => {
      const T = window.trai,
        S = T.S,
        R = T.R;
      S.t = 0.4;
      S.gap = true;
      for (let i = 0; i < R.STORY.length; i++) {
        S.story = i;
        S.order = R.STORY[i];
        for (const [g, m] of Object.entries(S.order.need ?? {})) S.bag[g] = m;
        if (S.order.viec) S.viec = S.order.viec[1];
        R.deliver(S);
      }
      S.stage = 5;
      S.capNhan = 1;
      S.weather = 'nang';
      await T.dayDu;
      T.applyStage(false);
      T.bay();
      T.dungFloo();
      await T.chuan();
      T.step(30);
    });
    await cho(() => window.trai.vuon.parts.lofloo);
    await buoc();
    const o = await p.evaluate(() => {
      const T = window.trai,
        q = T.S.do.find((x) => x.k === 'lofloo'),
        c = T.R.center(T.R.ITEMS.lofloo, q);
      T.quay(c[0], 0.8, c[1], T.view.d * 0.5);
      T.step(60);
      return !!q;
    });
    dung(o, `${k} có lò sưởi trong sân`);
    await chup('1lo');
    await p.evaluate(() => {
      window.trai.thaMay();
      window.trai.step(40);
      void window.trai.thamBan.mo();
    });
    await cho(() => document.querySelectorAll('#sheet [data-sang]').length === 4);
    dung(await p.evaluate(() => trai.S.ban.xem === 1), `${k} mở lò rồi thì nhớ là đã xem`);
    await p.waitForTimeout(350);
    await chup('2ds');
    const truoc = await p.evaluate(() => ({
      s: JSON.stringify(window.trai.S.do),
      phan: window.trai.S.bag.phan,
      xu: window.trai.S.xu,
    }));
    await p.locator('[data-sang="0"]').click();
    await p.waitForTimeout(500);
    await chup('3lua');
    await cho(() => window.trai.khach && !document.querySelector('#tham').hidden);
    await p.waitForTimeout(900);
    await buoc(20);
    await chup('4tham');
    dung(
      await p.evaluate(() => {
        const L = window.trai.folk.all.filter((q) => q.on).map((q) => q.ten);
        return L.join() === 'neville';
      }),
      `${k} Neville ra đón, không ai khác`,
    );
    const khat = await p.evaluate(() => window.trai.BB.canTuoi(window.trai.S));
    dung(khat.length > 0, `${k} trại bạn có luống khát`);
    for (const i of khat) {
      const [x, y] = await p.evaluate((q) => {
        const T = window.trai,
          f = T.field.plots[q];
        const a = T.toScreen(f.x - 0.4, 0.2, f.z),
          b = T.toScreen(f.x + 0.4, 0.2, f.z);
        return [a, b];
      }, i);
      await p.mouse.move(...x);
      await p.mouse.down();
      await p.mouse.move(...y, { steps: 3 });
      await p.mouse.up();
      await buoc(2);
    }
    await p.waitForTimeout(200);
    await buoc(10);
    const sau = await p.evaluate(() => ({
      khat: window.trai.BB.canTuoi(window.trai.S).length,
      ban: window.trai.khach.nha.ban,
      phan: window.trai.khach.nha.bag.phan,
      cho: window.trai.khach.nha.quaba?.cho.length,
      chu: document.querySelector('#hint').textContent,
    }));
    dung(
      sau.khat === 0 &&
        sau.ban.n === 1 &&
        sau.cho === 1 &&
        sau.phan === truoc.phan &&
        /3 bụi hoa, một phần quà tự chọn/.test(sau.chu),
      `${k} tưới giúp được quà ${JSON.stringify([sau.khat, sau.ban?.n, sau.phan - truoc.phan, sau.chu])}`,
    );
    await chup('5tuoi');
    dung(
      await p.evaluate(() => {
        const r = (s) => document.querySelector(s).getBoundingClientRect(),
          de = (a, b) =>
            a.width &&
            b.width &&
            a.left < b.right - 1 &&
            b.left < a.right - 1 &&
            a.top < b.bottom - 1 &&
            b.top < a.bottom - 1,
          L = [r('#tham header'), r('#tham > p'), r('#tham nav'), r('#hint')];
        return L.every((a, i) => L.every((b, j) => i >= j || !de(a, b)) && a.left >= 0 && a.right <= innerWidth + 1);
      }),
      `${k} thanh thăm bạn không đè nhau`,
    );
    await p.locator('#tham [data-thiep]').click();
    await p.waitForTimeout(300);
    await chup('6thiep');
    await p.locator('[data-t="hoa"]').click();
    await p.waitForTimeout(200);
    await p.locator('#tham [data-ve]').click();
    await cho(() => !window.trai.khach);
    await p.waitForTimeout(900);
    await buoc(10);
    await chup('7ve');
    const nha = await p.evaluate(() => ({
      s: JSON.stringify(window.trai.S.do),
      xu: window.trai.S.xu,
      tham: document.body.classList.contains('tham'),
      hud: getComputedStyle(document.querySelector('#hud')).visibility,
      n: window.trai.S.plots.length,
    }));
    dung(nha.s === truoc.s && nha.xu === truoc.xu && !nha.tham && nha.hud === 'visible', `${k} về nhà nguyên vẹn`);
    dung(
      await p.evaluate(() => {
        const s = JSON.parse(localStorage.getItem('hang-soc-ve-tay-v2'));
        return s.ban?.n === 1 && s.do.length === window.trai.S.do.length;
      }),
      `${k} lưu đúng trại mình`,
    );
    dung(
      await p.evaluate(() => {
        const F = window.trai.folk;
        return !F.by.neville.on && F.by.molly.on;
      }),
      `${k} về nhà thì gặp lại nhà mình`,
    );
    dung(!loi.length, `${k} lỗi: ${loi.join(' ')}`);
    await dong();
  },
);
await br.close();
console.log(sai ? `${sai} chỗ sai` : 'sạch');
