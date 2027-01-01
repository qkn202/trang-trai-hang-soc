// node sauviec.mjs [luat] : sáu chỗ sửa ngày 2026-12-31 sau lượt chơi của người chấm mới. (Bảng thắng có bài riêng:
// bangthang. Chuyện nối của chương bốn: noichuyen.)
// luat: chương ba được cả nhà giúp, quà trò nhỏ chỉ cho màn mới hay sao mới, việc gọi mưa luôn đúng trời nắng, mỗi việc
// chỉ mở một thứ. Không có luat: xem thẻ giới thiệu và bảng đơn trong Chrome.
import * as R from '../src/rules.js';
import * as T from '../src/luattro.js';
import { kiem } from '../src/kiem.js';
const hong = [],
  la = (chu, dung, them = '') => {
    if (!dung) hong.push(chu);
    console.log(dung ? 'được ' : 'HỎNG', chu, them);
  },
  sao = (s) => JSON.parse(JSON.stringify(s)),
  PHUT = 60_000,
  T0 = Date.UTC(2026, 11, 31, 3);
/** Trại đã tới việc thứ n, giờ thật nếu qua chương một. */
const toi = (n, hat = 7) => {
    const s = R.newGame(hat);
    s.gap = true;
    while (s.story < n) {
      for (const [k, q] of Object.entries(s.order.need ?? {})) s.bag[k] = q;
      if (s.order.viec) s.viec = s.order.viec[1];
      R.deliver(s);
      if (R.xongChuong(s) && !s.that) R.vaoNhipThat(s, T0);
    }
    return s;
  },
  so = (id) => R.STORY.findIndex((o) => o.id === id);
if (process.argv[2] === 'luat') {
  /* 1. chương ba: không cây, không mẻ, không lượt trứng nào của việc truyện chờ quá tám phút */
  {
    const s = toi(so('man'));
    s.bag.man = 0;
    for (const p of s.plots) Object.assign(p, { crop: null, g: 0, wet: 1, soil: 2, last: null });
    delete s.plots[0].giup;
    for (let i = 0; i < 5; i++) R.sow(s, i, 'man');
    la(
      'mận: ba luống đủ dùng được giúp, luống trồng dư thì không',
      s.plots
        .slice(0, 5)
        .map((p) => p.giup ?? 0)
        .join('') === '11100',
      s.plots
        .slice(0, 5)
        .map((p) => p.giup ?? 0)
        .join(''),
    );
    la(
      'giờ báo đúng',
      R.conTuoi(s, 0) <= R.GIUP_CAY && R.conTuoi(s, 4) > 8 * 60,
      `${Math.round(R.conTuoi(s, 0))} và ${Math.round(R.conTuoi(s, 4))} giây`,
    );
    const truoc = sao(s);
    s.luc = T0;
    R.denGio(s, T0 + 4 * PHUT + 1000);
    la('bốn phút là chín', s.plots.slice(0, 3).every((p) => p.g === 1) && s.plots[4].g < 0.5);
    for (let i = 0; i < 3; i++) R.harvest(s, i);
    la('gặt đủ ba chùm trong một lượt', s.bag.man >= 3 && R.ready(s), s.bag.man);
    const cu = s.story;
    R.deliver(s);
    la(
      'máy chủ nhận',
      s.story === cu + 1 && kiem(truoc, s, T0, T0 + 5 * PHUT).ok,
      kiem(truoc, s, T0, T0 + 5 * PHUT).loi.join(),
    );
  }
  {
    const s = toi(so('trung'));
    s.bag.trung = 0;
    s.bag.lua = 9;
    s.ga = { an: 0, trung: 0 };
    let g = 0;
    s.luc = T0;
    let t = T0;
    while (s.bag.trung < 4) {
      R.chamGa(s);
      if (s.ga.trung) continue;
      g += R.conGa(s);
      t += R.conGa(s) * 1000 + 50;
      R.denGio(s, t);
    }
    la('bốn quả trứng trong tám phút', g <= 8 * 60 + 1, `${Math.round(g)} giây`);
    R.chamGa(s);
    la('đủ trứng rồi thì gà đẻ như thường', s.ga.an === 1);
  }
  {
    const s = toi(so('vac'));
    Object.assign(s.bag, { ken: 9, sua: 9, man: 9, tao: 9, keo: 0, nuoc: 0 });
    la(
      'mẻ của việc truyện nấu nhanh',
      R.gioLam(s, 'keo') <= R.GIUP_LO &&
        R.bake(s, 'keo') &&
        R.bake(s, 'nuoc') &&
        R.conHet(s, 'vac') <= 2 * R.GIUP_LO + 1,
      `${Math.round(R.conHet(s, 'vac'))} giây`,
    );
    la('mẻ nấu dư thì như thường', R.gioLam(s, 'keo') > R.GIUP_LO);
  }
  {
    const s = toi(so('nhay'));
    s.bag.nhay = 0;
    s.bag.sup = 0;
    for (const p of s.plots) Object.assign(p, { crop: null, g: 0, wet: 1 });
    for (let i = 0; i < 6; i++) R.sow(s, i, 'nhay');
    la(
      'củ nhảy tính cả phần nấu súp',
      s.plots.filter((p) => p.giup).length === 4,
      s.plots.filter((p) => p.giup).length,
    );
  }
  {
    for (const [ten, n] of [
      ['chương một', 3],
      ['chương bốn', R.STORY.length],
    ]) {
      const s = toi(n);
      for (const p of s.plots) {
        Object.assign(p, { crop: null, g: 0, wet: 1 });
        delete p.giup;
      }
      for (let i = 0; i < 4; i++) R.sow(s, i, 'lua');
      la(`${ten} không được giúp`, !R.dangGiup(s) && !s.plots.some((p) => p.giup));
    }
  }
  {
    const s = toi(so('ken') - 1);
    for (const p of s.plots) Object.assign(p, { crop: 'ken', g: 0.2, wet: 1 });
    for (const [k, q] of Object.entries(s.order.need)) s.bag[k] = q;
    s.bag.ken = 0;
    R.deliver(s);
    la(
      'luống đã trồng sẵn cũng được giúp khi việc tới',
      s.plots.filter((p) => p.giup).length === 4,
      s.plots.filter((p) => p.giup).length,
    );
  }
  /* 1b. chương hai cũng được giúp (2026-12-31, đợt sửa nốt): bí, sữa, mẻ bánh của việc truyện chỉ vài phút */
  {
    const s = toi(so('george'));
    Object.assign(s.bag, { bi: 0, sua: 0, banhbi: 0, lua: 9, dau: 9 });
    s.cow = { food: 0, milk: 0 };
    for (const p of s.plots) {
      Object.assign(p, { crop: null, g: 0, wet: 1, soil: 2, last: null });
      delete p.giup;
    }
    for (let i = 0; i < 4; i++) R.sow(s, i, 'bi');
    la(
      'George: hai luống bí được giúp, luống dư thì không',
      R.dangGiup(s) &&
        s.plots
          .slice(0, 4)
          .map((p) => p.giup ?? 0)
          .join('') === '1100',
      s.plots
        .slice(0, 4)
        .map((p) => p.giup ?? 0)
        .join(''),
    );
    const truoc = sao(s);
    s.luc = T0;
    let t = T0,
      g = 0;
    while (s.bag.sua < 3) {
      if (s.cow.milk > 0) {
        R.milkCow(s);
        continue;
      }
      if (!(s.cow.food > 0)) R.feedCow(s);
      g += R.conBo(s);
      t += R.conBo(s) * 1000 + 50;
      R.denGio(s, t);
    }
    la('ba bình sữa trong bốn phút', g <= 4 * 60 + 1, `${Math.round(g)} giây`);
    R.denGio(s, (t = Math.max(t, T0 + 4 * PHUT + 1000)));
    la('bí chín sau bốn phút', s.plots[0].g === 1 && s.plots[1].g === 1 && s.plots[3].g < 0.5);
    R.harvest(s, 0);
    R.harvest(s, 1);
    la(
      'mẻ bánh bí của việc truyện nướng nhanh',
      R.gioLam(s, 'banhbi') <= R.GIUP_LO,
      `${Math.round(R.gioLam(s, 'banhbi'))} giây`,
    );
    let lo = 0;
    while (s.bag.banhbi < 2) {
      if (s.oven.ready) {
        R.takeBread(s, 'oven');
        continue;
      }
      if (!s.oven.kind) {
        if (!R.bake(s, 'banhbi')) break;
      }
      lo += R.conLo(s, 'oven');
      t += R.conLo(s, 'oven') * 1000 + 50;
      R.denGio(s, t);
    }
    la(
      'cả việc George xong trong tám phút',
      s.bag.banhbi >= 2 && (t - T0) / 1000 <= 8 * 60,
      `${Math.round((t - T0) / 1000)} giây, ${s.bag.banhbi} bánh bí`,
    );
    const cu = s.story;
    if (R.ready(s)) R.deliver(s);
    la('máy chủ nhận việc George', s.story === cu + 1 && kiem(truoc, s, T0, t).ok, kiem(truoc, s, T0, t).loi.join());
  }
  {
    const s = toi(so('percy'));
    for (const p of s.plots) {
      Object.assign(p, { crop: null, g: 0, wet: 1, soil: 2, last: null });
      delete p.giup;
    }
    s.viec = 0;
    const n = Math.min(s.plots.length, 8);
    for (let i = 0; i < n; i++) R.sow(s, i, 'bi');
    la(
      'việc gặt sáu luống: sáu luống đầu được giúp dù là giống dài ngày',
      s.plots.filter((p) => p.giup).length === Math.min(n, 6),
      s.plots.filter((p) => p.giup).length,
    );
    s.luc = T0;
    R.denGio(s, T0 + 4 * PHUT + 1000);
    la(
      'bốn phút là gặt được',
      s.plots.slice(0, Math.min(n, 6)).every((p) => p.g === 1),
    );
  }
  {
    const s = toi(so('canha'));
    Object.assign(s.bag, { banh: 0, banhbi: 0, lua: 30, bi: 9, sua: 9, dau: 9 });
    const g = R.gioLam(s, 'banh');
    la(
      'đơn cả nhà sáu mẻ: cả loạt chỉ mất GIUP_ME, mỗi mẻ không dưới 30 giây',
      g >= 30 && g < R.GIUP_LO && Math.abs(4 * g + 2 * R.gioLam(s, 'banhbi') - R.GIUP_ME) < 1e-6,
      `${Math.round(g)} giây một mẻ`,
    );
    s.bag.banh = 4;
    s.bag.banhbi = 2;
    la('đủ bánh rồi thì nướng như thường', R.gioLam(s, 'banh') > R.GIUP_LO);
  }
  /* 2. quà trò nhỏ */
  {
    const s = toi(R.CHUONG2);
    s.tro = undefined;
    const an = (id, m, q) => {
      const k = T.thang(s, id, m, 100, 1, R, q);
      return k?.qua ? (k.dau ? 'riêng' : 'quà') : k?.lai ? 'lại' : 'hết';
    };
    const L = T.DS.filter((id) => T.moDuoc(s, id)).slice(0, 5);
    la(
      'ván đầu của trò nào cũng có quà riêng',
      L.every((id) => an(id, 1, 1) === 'riêng') && T.conQua(s) === T.QUA_NGAY,
      T.conQua(s),
    );
    const id = L[0];
    la('chơi lại màn cũ thì không có quà', an(id, 1, 1) === 'lại' && T.conQua(s) === 3);
    la('lấy thêm sao thì có', an(id, 1, 3) === 'quà' && T.conQua(s) === 2);
    la('màn mới thì có', an(id, 2, 3) === 'quà' && an(id, 3, 3) === 'quà');
    la('đủ ba phần thì hết', an(id, 4, 3) === 'hết' && T.conQua(s) === 0);
    s.that.ngay += 1;
    la('hôm sau có lại', T.conQua(s) === 3 && an(id, 5, 1) === 'quà');
    la('màn thi tuần chưa qua vẫn có quà', !!T.thang(s, id, 1, 100, 1, R, 1, true).qua);
    la('Sickle không đổi', s.xu === toi(R.CHUONG2).xu);
    {
      const q = toi(R.CHUONG2);
      q.tro = {
        rec: Object.fromEntries(T.DS.map((k) => [k, { xong: 150, diem: 1, chuoi: 1, sao: '3'.repeat(150) }])),
        ngay: 0,
        qua: 0,
        moi: false,
        ky: [],
      };
      const moi = new Set();
      for (let i = 0; i < 40; i++) {
        q.that.ngay += 1;
        moi.add(T.loiMoi(q));
      }
      la(
        'trò đã hết màn cho quà thì không được mời',
        !moi.has('spot_diff') && !moi.has('magic_coloring') && moi.size === 9,
        [...moi].length,
      );
    }
  }
  /* 3. việc gọi mưa */
  {
    let xau = 0,
      n = 0;
    for (let h = 1; h <= 300; h++) {
      const s = toi(so('mua'), h);
      if (s.weather !== 'nang' || s.next === 'mua') xau++;
      for (let i = 0; i < 8 * R.DAY; i += R.DAY / 3) {
        R.tick(s, R.DAY / 3);
        n++;
        if (s.weather !== 'nang') xau++;
      }
    }
    la('nán lại tám ngày, trại nào cũng nắng', xau === 0, `${xau} trên ${n}`);
    const s = toi(so('mua'));
    s.day += 1;
    la('gọi mưa được, rồi trời lại đổi như thường', R.canRain(s) && !!R.castRain(s, 0.9) && R.ready(s));
    let mua = 0;
    for (let h = 1; h <= 60; h++) {
      const q = toi(so('mua') + 1, h);
      for (let i = 0; i < 6; i++) {
        R.tick(q, R.DAY);
        if (q.weather === 'mua') mua++;
      }
    }
    la('sau đó vẫn có ngày mưa', mua > 0, mua);
  }
  /* 4. mỗi việc mở một thứ */
  {
    const L = Object.entries(R.MO_DAN)
      .filter(([k]) => k !== 'tet')
      .map(([, v]) => v);
    la(
      'không việc nào mở hai thứ',
      new Set(L).size === L.length && L.every((v) => v > R.CHUONG1 && v < R.STORY.length),
      L.join(),
    );
    la('chương hai chỉ mở năm thứ', L.filter((v) => v <= R.CHUONG2).length === 5);
    const s = toi(9);
    s.hoi = { tuan: 1 };
    s.can = { lua: 1000 };
    la('trại đã có thứ đó thì giữ', R.daMo(s, 'hoi', s.hoi) && R.coCan(s));
    s.nang = { bo: 1 };
    s.story = 3;
    la('đã sửa nhà rồi thì nút vẫn còn', R.nangMo(s) && !R.nangMo(toi(3)));
  }
} else {
  const { RA, moGame, moTrinhDuyet, song } = await import('./trinhduyet.mjs'),
    b = await moTrinhDuyet();
  await song(
    [
      ['dt', 390, 844],
      ['pc', 1366, 768],
    ],
    2,
    async ([ten, w, h]) => {
      const { page: p, loi, dong } = await moGame(b, { w, h, q: '?canh=0' });
      p.setDefaultTimeout(9000);
      await p.evaluate(async () => {
        const q = trai,
          S = q.S;
        S.gap = true;
        while (S.story < 13) {
          for (const [k, n] of Object.entries(S.order.need ?? {})) S.bag[k] = n;
          if (S.order.viec) S.viec = S.order.viec[1];
          q.R.deliver(S);
        }
        S.xu = 3000;
        q.applyStage(false);
        await q.dangDu;
      });
      for (const k of ['luong', 'so', 'nang', 'homnay', 'vun', 'hoi', 'can', 'anh', 'floo']) {
        await p.evaluate(async (k) => {
          document.querySelector('#sheet').close();
          trai.S.story = trai.R.MO_DAN[k];
          if (k === 'floo') (await import('./src/banbe.js')).dungFloo(trai.S);
          trai.gioiThieu(k);
        }, k);
        await p.waitForTimeout(350);
        const c = await p.evaluate(() => [
          document.querySelector('#sheet').open,
          document.querySelector('#sheetBody').innerText.replace(/\s+/g, ' ').slice(0, 200),
          document.querySelectorAll('#sheetBody .go').length,
        ]);
        la(`${ten}: thẻ ${k}`, c[0] && c[2] === 1, c[1]);
        if (['so', 'hoi'].includes(k)) await p.screenshot({ path: `${RA}sauviec-${ten}-${k}.png` });
        await p.click('#sheetBody .go');
        await p.waitForTimeout(250);
        const sau = await p.evaluate(() => [
          document.querySelector('#sheet').open,
          document.querySelector('#sheetBody h2')?.innerText ?? '',
        ]);
        la(
          `${ten}: nút của thẻ ${k} chạy`,
          k === 'vun' ? !sau[0] : k === 'luong' ? true : sau[0] || k === 'anh',
          sau.join(' '),
        );
        await p.evaluate(() => {
          document.querySelector('#sheet').close();
          for (const e of document.querySelectorAll('#theXay .dong, #theXay [data-dong]')) e.click?.();
          document.body.classList.contains('xay') && trai.xay?.close?.();
          trai.mayAnh?.dong?.();
        });
      }
      {
        await p.evaluate(() => {
          trai.S.story = 11;
          trai.moDon();
          trai.gioiThieu('vun');
        });
        await p.waitForTimeout(300);
        const a = await p.evaluate(() => document.querySelector('#sheetBody h2')?.innerText);
        await p.evaluate(() => document.querySelector('#sheet').close());
        const c = await p
          .waitForFunction(
            () =>
              document.querySelector('#sheet').open &&
              document.querySelector('#sheetBody h2').innerText.includes('Vun gốc'),
            null,
            { timeout: 6000 },
          )
          .then(
            () => true,
            () => false,
          );
        la(`${ten}: bảng khác đang mở thì thẻ đợi`, !a.includes('Vun gốc') && c, a);
        await p.evaluate(() => document.querySelector('#sheet').close());
        await p.click('#xay');
        await p.waitForTimeout(300);
        const k = await p.evaluate(async () => {
          trai.gioiThieu('vun');
          await new Promise((ok) => setTimeout(ok, 2600));
          return document.querySelector('#sheet').open;
        });
        la(`${ten}: đang mở khay Xây thì thẻ không đè lên`, !k);
        await p.evaluate(() => trai.xay.close());
        await p.waitForTimeout(3500);
        /* lượt này đã có thẻ Vun gốc ở trên rồi (hangdoi.js) */
        const e = await p.evaluate(() => [
          document.querySelector('#sheet').open,
          document.querySelector('#trai').classList.contains('coCho'),
        ]);
        la(`${ten}: mỗi lần về trại một thẻ, thẻ sau đợi với chấm đỏ`, !e[0] && e[1], e.join());
        await p.evaluate(() => trai.hangDoi.ve());
        const d = await p
          .waitForFunction(() => document.querySelector('#sheet').open, null, { timeout: 6000 })
          .then(
            () => true,
            () => false,
          );
        la(`${ten}: lần về sau thì thẻ mới lên`, d);
        await p.evaluate(() => document.querySelector('#sheet').close());
      }
      const an = await p.evaluate(async () => {
        const S = trai.S,
          ra = [];
        for (const [st, kh] of [
          [7, true],
          [8, false],
        ]) {
          S.story = st;
          delete S.capNhan;
          S.order = { ...trai.R.STORY[st] };
          await new Promise((ok) => setTimeout(ok, 500));
          ra.push(document.querySelector('#trai').hidden === kh);
        }
        return ra;
      });
      la(`${ten}: huy hiệu Sổ trại hiện đúng lúc`, an.every(Boolean), an.join());
      la(`${ten}: không có lỗi trang`, !loi.length, loi[0] ?? '');
      await dong();
    },
  );
  await b.close();
}
console.log(hong.length ? `HỎNG ${hong.length}: ${hong.join('; ')}` : 'đạt hết');
process.exit(hong.length ? 1 : 0);
