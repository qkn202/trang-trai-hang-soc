// node suanot.mjs [luat] : đợt sửa nốt ngày 2026-12-31, sau lượt chơi của người chấm mới (các chỗ còn lại sau sáu việc
// ở sauviec.mjs).
// luat: nhổ cây trồng nhầm, mưa không quá một ngày liền, món từ 5.000 Sickle góp dần được, mẻ của việc truyện chen lên
// trước, táo và việc gặt được giúp.
// Không có luat: xem trong Chrome nút Nhổ cây, dòng đồng hồ ở bảng trò, chữ nổi không đè nhau, lời nhắc trồng lặp chỉ
// ba lần.
import * as R from '../src/rules.js';
import * as K from '../src/cap.js';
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
  /* 1. nhổ cây trồng nhầm */
  {
    const s = toi(R.STORY.length),
      p = s.plots[0];
    Object.assign(p, { crop: 'bi', g: 0.4, wet: 1, soil: 2, last: 'lua', nuoc: 0.3, vun: 1 });
    const truoc = sao(s),
      xu = s.xu,
      bi = s.bag.bi;
    la('nhổ được cây đang lớn', R.nhoBo(s, 0) === 'bi' && !p.crop && p.g === 0 && !p.vun);
    la('đất và dấu giống cũ giữ nguyên', p.soil === 2 && p.last === 'lua');
    la('không được gì, không mất Sickle', s.xu === xu && s.bag.bi === bi);
    la('máy chủ nhận', kiem(truoc, s, T0, T0 + PHUT).ok, kiem(truoc, s, T0, T0 + PHUT).loi.join());
    la('luống trống thì không có gì để nhổ', R.nhoBo(s, 0) === null);
    Object.assign(p, { crop: 'lua', g: 1 });
    la('cây chín thì gặt, không nhổ', R.nhoBo(s, 0) === null && p.crop === 'lua');
    la('số luống lạ không làm hỏng', R.nhoBo(s, 999) === null);
    Object.assign(s.plots[1], { crop: 'dautay', g: 0.5, hai: 1, wet: 1 });
    la(
      'dâu đang ra lứa sau cũng nhổ được, luống sạch hẳn',
      R.nhoBo(s, 1) === 'dautay' && !s.plots[1].crop && !s.plots[1].hai,
    );
  }
  {
    const s = toi(so('man'));
    s.bag.man = 0;
    for (const p of s.plots) {
      Object.assign(p, { crop: null, g: 0, wet: 1, soil: 2, last: null });
      delete p.giup;
    }
    for (let i = 0; i < 4; i++) R.sow(s, i, 'man');
    la(
      'nhổ luống đang được giúp thì luống trồng dư được giúp thay',
      s.plots[3].giup === undefined &&
        R.nhoBo(s, 0) === 'man' &&
        s.plots[0].giup === undefined &&
        s.plots[3].giup === 1,
      s.plots
        .slice(0, 4)
        .map((p) => p.giup ?? 0)
        .join(''),
    );
  }
  /* 2. trời ở nhịp thật: mưa không quá một ngày liền */
  {
    const d0 = R.ngayThat(T0);
    let lien = 0,
      dai = 0,
      mua = 0,
      N = 730;
    for (let d = d0; d < d0 + N; d++) {
      const w = R.troiThat(d);
      if (w === 'mua') {
        lien++;
        mua++;
      } else lien = 0;
      dai = Math.max(dai, lien);
    }
    la('hai năm không có hai ngày mưa liền nhau', dai === 1, `chuỗi dài nhất ${dai}`);
    la('vẫn có ngày mưa, chừng một phần năm số ngày', mua > N * 0.1 && mua < N * 0.3, `${mua}/${N}`);
    la(
      'ngày nào hỏi lại cũng ra trời đó',
      R.troiThat(d0) === R.troiThat(d0) && R.troiThat(d0 + 3) === R.troiThat(d0 + 3),
    );
  }
  /* 3. món từ 5.000 Sickle góp dần được */
  {
    const s = toi(R.STORY.length);
    s.capGiu = 9;
    s.xu = 2000;
    la('khu đất 6.000 góp từng phần 1.200', K.gopDuoc(s, 'ao') && K.phanXu(s, 'ao') === 1200, `${K.phanXu(s, 'ao')}`);
    const truoc = sao(s);
    la('góp một phần', K.gopXu(s, 'ao') === 1200 && s.xu === 800 && K.soPhan(s, 'ao') === 1);
    la('thiếu tiền thì không góp', K.gopXu(s, 'ao') === 0 && s.xu === 800);
    la('máy chủ nhận phần góp', kiem(truoc, s, T0, T0 + PHUT).ok, kiem(truoc, s, T0, T0 + PHUT).loi.join());
    s.xu = 4800;
    for (let i = 0; i < 4; i++) K.gopXu(s, 'ao');
    la(
      'góp đủ năm phần thì mở đất không tốn thêm',
      s.xu === 0 &&
        K.conXu(s, 'ao') === 0 &&
        K.moDuoc(s, 'ao') &&
        K.moDat(s, 'ao') &&
        R.coKhu(s, 'ao') &&
        s.xu === 0 &&
        !s.gopXu?.ao,
    );
  }
  /* 4. lò: mẻ của việc truyện chen lên trước mẻ nấu thêm, mẻ đang nướng dở cũng được đẩy nhanh */
  {
    const s = toi(so('george'));
    Object.assign(s.bag, { lua: 30, bi: 9, sua: 9, banh: 0, banhbi: 0 });
    s.oven = { kind: null, p: 0, ready: null };
    R.bake(s, 'banh');
    R.bake(s, 'banh');
    const coCho = R.choLo(s, 'oven') >= 3;
    if (coCho) {
      R.bake(s, 'banhbi');
      la(
        'bánh bí của việc George chen lên trước bánh mì nấu thêm',
        s.oven.cho[0][0] === 'banhbi' && s.oven.cho[1][0] === 'banh',
        s.oven.cho.map((q) => q[0]).join(),
      );
      la('mẻ chen lên được nướng nhanh', s.oven.cho[0][1] > 0.5, s.oven.cho[0][1].toFixed(2));
    } else la('lò đủ chỗ để thử chen hàng', false, `${R.choLo(s, 'oven')} chỗ`);
  }
  {
    const s = toi(so('george') - 1);
    Object.assign(s.bag, { lua: 30, bi: 9, sua: 9, banh: 0, banhbi: 0 });
    s.oven = { kind: null, p: 0, ready: null };
    R.bake(s, 'banhbi');
    const p0 = s.oven.p;
    for (const [k, q] of Object.entries(s.order.need ?? {})) s.bag[k] = q;
    if (s.order.viec) s.viec = s.order.viec[1];
    s.bag.banhbi = 0;
    R.deliver(s);
    la(
      'việc George tới thì mẻ bánh bí đang nướng dở cũng nhanh lên',
      s.order.id === 'george' && s.oven.kind === 'banhbi' && s.oven.p > p0 + 0.3,
      `${p0.toFixed(2)} lên ${s.oven.p.toFixed(2)}`,
    );
  }
  /* 5. táo của việc truyện chín nhanh */
  {
    const s = toi(so('tao'));
    s.bag.tao = 0;
    s.bag.banhtao = 0;
    s.tao = { n: 0, p: 0 };
    s.luc = T0;
    R.denGio(s, T0 + R.GIUP_THU * 1000 + 2000);
    la('việc cần táo thì cây chín trong chưa đầy một phút', s.tao.n >= 1, `${s.tao.n} cây chín`);
    const q = toi(R.STORY.length);
    q.tao = { n: 0, p: 0 };
    q.luc = T0;
    R.denGio(q, T0 + R.GIUP_THU * 1000 + 2000);
    la('hết truyện thì táo chín như thường', q.tao.n === 0);
  }
  /* 6. các mức giúp không đổi sang chương bốn */
  {
    const s = toi(R.STORY.length);
    Object.assign(s.bag, { lua: 30, bi: 9, sua: 9, dau: 9 });
    s.cow = { food: 0, milk: 0 };
    R.feedCow(s);
    la('chương bốn: bò ăn như thường', s.cow.food >= 0.5, `${s.cow.food}`);
    la('chương bốn: lò nướng như thường', R.gioLam(s, 'banh') > R.GIUP_LO);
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
        while (S.story < 9) {
          for (const [k, n] of Object.entries(S.order.need ?? {})) S.bag[k] = n;
          if (S.order.viec) S.viec = S.order.viec[1];
          q.R.deliver(S);
        }
        S.xu = 3000;
        q.applyStage(false);
        await q.dangDu;
        document.querySelector('#sheet').close();
        q.CD.meo = (q.CD.meo || '')
          .split(',')
          .filter((x) => x && !x.startsWith('lap'))
          .join(',');
      });
      await p.waitForTimeout(600);
      await p.evaluate(() => document.querySelector('#sheet').close());
      /** Một luống nằm trong khung hình, không bị nút nào che. */
      const tim = (bo = -1) =>
        p.evaluate((bo) => {
          const q = trai;
          for (let i = 0; i < q.S.plots.length; i++) {
            if (i === bo) continue;
            const f = q.field.plots[i],
              [x, y] = q.toScreen(f.x, 0.3, f.z),
              e = document.elementFromPoint(x, y);
            if (e && e.tagName === 'CANVAS' && y > 170 && y < innerHeight - 190 && x > 50 && x < innerWidth - 50)
              return [i, x, y];
          }
          return null;
        }, bo);
      /* nút Nhổ cây */
      {
        const o = await tim();
        la(`${ten}: có luống trong khung hình`, !!o);
        const [i, x, y] = o;
        await p.evaluate((i) => {
          Object.assign(trai.S.plots[i], { crop: 'bi', g: 0.3, wet: 1, soil: 2, last: null });
          trai.step(3);
        }, i);
        await p.mouse.click(x, y);
        await p.waitForTimeout(450);
        const nb = await p.evaluate(() => {
          const e = document.querySelector('#nhoBo'),
            r = e.getBoundingClientRect();
          return {
            an: e.hidden,
            l: r.left,
            t: r.top,
            r: r.right,
            b: r.bottom,
            w: innerWidth,
            h: innerHeight,
            cao: r.height,
          };
        });
        la(
          `${ten}: chạm cây đang lớn thì hiện nút Nhổ cây, nằm gọn trong màn hình`,
          !nb.an && nb.l >= 0 && nb.r <= nb.w && nb.t >= 60 && nb.cao >= 44,
          JSON.stringify(nb),
        );
        await p.screenshot({ path: `${RA}suanot-${ten}-nho.png` });
        await p.click('#nhoBo');
        await p.waitForTimeout(300);
        const hoi = await p.evaluate(() => [
          document.querySelector('#sheet').open,
          document.querySelector('#sheetBody h2')?.innerText ?? '',
        ]);
        la(`${ten}: bấm thì hỏi lại trước`, hoi[0] && /Nhổ bí/.test(hoi[1]), hoi.join(' '));
        await p.screenshot({ path: `${RA}suanot-${ten}-nhohoi.png` });
        await p.click('#nhoThoi');
        await p.waitForTimeout(250);
        la(
          `${ten}: chọn Thôi thì cây còn nguyên`,
          await p.evaluate((i) => trai.S.plots[i].crop === 'bi' && !document.querySelector('#sheet').open, i),
        );
        await p.mouse.click(x, y);
        await p.waitForTimeout(450);
        await p.click('#nhoBo');
        await p.waitForTimeout(300);
        await p.click('#nhoCo');
        await p.waitForTimeout(350);
        const sau = await p.evaluate(
          (i) => [
            trai.S.plots[i].crop,
            document.querySelector('#nhoBo').hidden,
            document.querySelector('#hint').textContent,
          ],
          i,
        );
        la(
          `${ten}: chọn Nhổ thì luống trống, nút biến mất, có lời báo`,
          sau[0] === null && sau[1] && /Đã nhổ/.test(sau[2]),
          sau.join(' | '),
        );
        await p.evaluate((i) => {
          Object.assign(trai.S.plots[i], { crop: 'lua', g: 1, wet: 1 });
          trai.step(3);
        }, i);
        la(`${ten}: cây chín thì không có nút nhổ`, await p.evaluate(() => document.querySelector('#nhoBo').hidden));
        await p.evaluate((i) => {
          Object.assign(trai.S.plots[i], { crop: null, g: 0 });
          trai.step(3);
        }, i);
      }
      /* lời nhắc trồng lặp: ba lần là thôi */
      {
        const o = await tim();
        const [i, x, y] = o,
          thay = [];
        for (let n = 0; n < 5; n++) {
          await p.evaluate((i) => {
            const h = document.querySelector('#hint');
            h.textContent = '';
            h.classList.remove('on');
            Object.assign(trai.S.plots[i], { crop: null, g: 0, wet: 1, soil: 2, last: 'lua' });
            trai.S.bag.lua = 9;
            trai.step(3);
          }, i);
          await p.mouse.click(x, y);
          await p.waitForTimeout(350);
          thay.push(
            await p.evaluate(
              (i) => [trai.S.plots[i].crop, /Trồng lặp/.test(document.querySelector('#hint').textContent)],
              i,
            ),
          );
        }
        la(
          `${ten}: năm lần gieo lặp đều gieo được`,
          thay.every((q) => q[0] === 'lua'),
          thay.map((q) => q[0]).join(),
        );
        la(
          `${ten}: lời nhắc trồng lặp chỉ hiện ba lần đầu`,
          thay.map((q) => (q[1] ? 1 : 0)).join('') === '11100',
          thay.map((q) => (q[1] ? 1 : 0)).join(''),
        );
        await p.evaluate((i) => {
          Object.assign(trai.S.plots[i], { crop: null, g: 0, last: null });
          trai.step(2);
        }, i);
      }
      /* nút đồng hồ: bảng trò nói rõ kim nào còn thiếu */
      {
        await p.evaluate(() => {
          document.querySelector('#hint').classList.remove('on');
        });
        await p.click('#kimBtn');
        await p.waitForTimeout(350);
        const c = await p.evaluate(() => {
          const e = document.querySelector('#sheetBody #xemKim');
          return [
            document.querySelector('#sheet').open,
            e?.innerText.replace(/\s+/g, ' ') ?? '',
            document.querySelector('#kimSo').textContent,
          ];
        });
        la(
          `${ten}: bảng mở từ đồng hồ có dòng nói về kim`,
          c[0] && c[1].includes(`${c[2]} kim ở nhà`) && /Chưa về: .*(Percy|Charlie|Bill) (đi|đang)/.test(c[1]),
          c.join(' | '),
        );
        await p.screenshot({ path: `${RA}suanot-${ten}-kim.png` });
        await p.click('#xemKim');
        await p.waitForTimeout(500);
        const d = await p.evaluate(() => [
          document.querySelector('#sheet').open,
          document.querySelector('#dongho').hidden,
        ]);
        la(`${ten}: bấm dòng đó thì xem được đồng hồ`, !d[0] && !d[1], d.join());
        await p.evaluate(() =>
          document.querySelector('#dongho').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })),
        );
        await p.waitForTimeout(500);
      }
      /* chữ nổi: chữ sau tới trễ vẫn xếp dưới chữ trước, không tràn mép trái */
      {
        const r = await p.evaluate(async () => {
          const doi = (ms) => new Promise((ok) => setTimeout(ok, ms)),
            hop = () =>
              [...document.querySelectorAll('.num')].map((e) => {
                const q = e.getBoundingClientRect();
                return [q.left, q.top, q.right, q.bottom];
              });
          document.querySelectorAll('.num').forEach((e) => e.remove());
          trai.num(40, 420, '+4', 'gặt sạch');
          await doi(1000);
          trai.num(40, 420, '3,3 kg', 'Huy chương Bạc!');
          await doi(420);
          const H = hop();
          await doi(1700);
          return { H, con: hop().length, w: innerWidth };
        });
        const [a, c] = r.H,
          de = a && c && !(a[2] <= c[0] || c[2] <= a[0] || a[3] <= c[1] || c[3] <= a[1]);
        la(
          `${ten}: hai chữ nổi cách nhau một giây không đè nhau`,
          r.H.length === 2 && !de,
          JSON.stringify(r.H.map((q) => q.map(Math.round))),
        );
        la(
          `${ten}: chữ nổi sát mép không tràn ra ngoài`,
          r.H.every((q) => q[0] >= 0 && q[2] <= r.w),
          JSON.stringify(r.H.map((q) => [Math.round(q[0]), Math.round(q[2])])),
        );
        la(`${ten}: chữ nổi tự biến mất`, r.con === 0, r.con);
      }
      /* câu Cúp Nhà dễ hiểu */
      {
        const src = await p.evaluate(async () => await (await fetch('./src/trai/trochoi.js')).text());
        la(
          `${ten}: câu về Cúp Nhà nói rõ luật`,
          src.includes('Cúp Nhà chỉ cộng') && !src.includes('chưa vào ${TOP} trò cao nhất của bạn'),
        );
      }
      la(`${ten}: không có lỗi trang`, !loi.length, loi[0] ?? '');
      await dong();
    },
  );
  await b.close();
}
console.log(hong.length ? `HỎNG ${hong.length}: ${hong.join('; ')}` : 'đạt hết');
process.exit(hong.length ? 1 : 0);
