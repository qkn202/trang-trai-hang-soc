// node nhipmoi.mjs : mười chỗ sửa ngày 2026-12-31 mà người chơi thấy được: nút hạt đứng yên khi đổi mùa, nút Ngủ chỉ từ
// chập tối, quét từ luống xanh vẫn gặt, đồng hồ cây không nhảy ngược khi đất khô, báo đất nghèo trước lúc gieo, nhắc
// máng cỏ, quà phân, trại chạy trong lúc chơi trò, Bắn Cá để súng tự bắn thì không đủ ba sao.
import { DIA, RA, dungMay, moGame, moTrinhDuyet, song } from './trinhduyet.mjs';
const b = await moTrinhDuyet(),
  hong = [];
await song(
  [
    ['dt', 390, 844],
    ['pc', 1366, 768],
    ['ca', 390, 844],
    ['tro', 390, 844],
    ['xong', 390, 844],
  ],
  5,
  async ([ten, w, h]) => {
    const la = (chu, dung, them = '') => {
      console.log(ten, dung ? 'được ' : 'HỎNG', chu, them);
      if (!dung) hong.push(`${ten}: ${chu}`);
    };
    if (ten === 'ca') {
      /* Bắn Cá: cùng một ván thắng, tự tay bắn và để súng tự bắn */
      const c = await b.newContext({ viewport: { width: w, height: h } }),
        p = await c.newPage();
      await p.goto(`${DIA.replace('index.html', 'tro/ban-ca.html')}?stage=5`);
      await p.waitForFunction('window.banCa?.s');
      await p.waitForTimeout(900);
      await p.click('#tu');
      await p.waitForTimeout(300);
      const loi = await p.evaluate(() => document.querySelector('#cau').textContent);
      la('bật Tự bắn thì nói rõ chỉ đủ qua màn', /thêm sao thì tự tay/.test(loi), loi);
      for (const het = Date.now() + 70000; Date.now() < het && !(await p.evaluate('banCa.s.xong')); )
        await p.waitForTimeout(400);
      const r = await p.evaluate(() => {
        const s = banCa.s;
        return { xong: s.xong, ban: s.ban, tu: s.tu, gom: s.gom, gomTay: s.gomTay, gio: s.gio, sao: banCa.B.saoVan(s) };
      });
      la(
        'bỏ tay để súng tự bắn: qua màn thì chỉ một sao',
        r.xong !== 'thang' || r.sao.every((v) => !v),
        JSON.stringify(r),
      );
      await p.waitForTimeout(1900);
      await p.screenshot({ path: `${RA}nhipmoi-ca.png` });
      la(
        'tự tay bắn đủ thì vẫn ba sao',
        await p.evaluate(() => banCa.B.saoVan({ gomTay: 1, gio: 12, cuu: false, tu: 3, ban: 20 }).every(Boolean)),
      );
      await c.close();
      return;
    }
    if (ten === 'xong') {
      /* đóng game đúng lúc việc của đơn vừa đủ, mở lại thì cảnh truyện vẫn diễn */
      const m = await moGame(b, { w, h, q: '?canh=0&dung=1' }),
        luu = await m.page.evaluate(() => {
          const S = trai.S,
            R = trai.R;
          S.gap = true;
          while (S.story < 6) {
            for (const [k, n] of Object.entries(S.order.need ?? {})) S.bag[k] = n;
            if (S.order.viec) S.viec = S.order.viec[1];
            R.deliver(S);
          }
          S.viec = S.order.viec[1];
          return [S.order.id, JSON.stringify(S)];
        });
      await m.dong();
      const { page: p, loi, dong } = await moGame(b, { w, h, q: '', nap: luu[1] });
      /* từ chương hai bảng tự mở cho chọn Sickle hay nguyên liệu, chọn xong mới tới cảnh */
      await p
        .waitForFunction(
          () => /^Xong việc, nhận/.test(document.querySelector('#sheet[open] .go.wide')?.textContent ?? ''),
          null,
          { timeout: 9000 },
        )
        .then(() => p.click('#sheet .go.wide'))
        .catch(() => 0);
      const r = await p
        .waitForFunction(() => trai.dang === 'fred', null, { timeout: 9000 })
        .then(() => true)
        .catch(() => false);
      la(
        'mở lại game lúc đơn đã đủ: cảnh truyện vẫn diễn',
        luu[0] === 'fred' && r && !loi.length,
        `${luu[0]} ${loi[0] ?? ''}`,
      );
      hong.push(...loi.map((l) => `${ten} ${l}`));
      await dong();
      return;
    }
    if (ten === 'tro') {
      /* trại chạy trong lúc chơi trò: vòng lặp chạy thật, nên một trang riêng */
      const { page: p, loi, dong } = await moGame(b, { w, h, q: '?canh=0' });
      await p.evaluate(async () => {
        const q = trai,
          S = q.S;
        S.gap = true;
        S.stage = 4;
        S.story = 9;
        S.day = 2;
        S.t = 0.3;
        S.weather = S.next = 'nang';
        for (const k in S.kim) S.kim[k] = 0;
        for (const k in S.bag) S.bag[k] = 20;
        S.stats.harvests = 9;
        S.order = { say: 'Thử', need: { banhbi: 90 }, xu: 40 };
        S.cho = [];
        q.applyStage(false);
        await q.dangDu;
        S.plots.forEach((l) => Object.assign(l, { crop: 'dau', g: 0.9, wet: 1 }));
        S.cow.food = 0.2;
        S.cow.milk = 0;
        void q.tro.vao('blocks');
      });
      await p.waitForFunction("!document.querySelector('#tro').hidden && document.body.classList.contains('troi')");
      const t0 = await p.evaluate(() => [trai.S.day, trai.S.t]);
      await p.waitForTimeout(6000);
      const r = await p.evaluate(() => {
        const S = trai.S;
        return { ngay: S.day, t: S.t, chin: S.plots.filter((l) => l.g >= 1).length, sua: S.cow.milk };
      });
      la(
        'đang chơi trò: đậu chín, Cúc có sữa, ngày đứng yên',
        r.ngay === t0[0] && Math.abs(r.t - t0[1]) < 1e-9 && r.chin === 6 && r.sua === 1,
        JSON.stringify(r),
      );
      await p.evaluate(() => trai.tro.dong());
      await p
        .waitForFunction("/trại vẫn chạy/.test(document.querySelector('#hint').textContent)", null, { timeout: 5000 })
        .catch(() => 0);
      const n = await p.evaluate(() => document.querySelector('#hint').textContent);
      la('về trại thì nói những gì đã xong', /6 luống chín, Cúc có sữa/.test(n), n);
      hong.push(...loi.map((l) => `${ten} ${l}`));
      await dong();
      return;
    }
    const { page: p, loi, dong } = await moGame(b, { w, h, q: '?canh=0&dung=1' });
    p.setDefaultTimeout(9000);
    const E = (f, a) => p.evaluate(f, a),
      chup = (t) => p.screenshot({ path: `${RA}nhipmoi-${ten}-${t}.png` }),
      nhac = () => E(() => document.querySelector('#hint').textContent);
    await E(async () => {
      const q = trai,
        S = q.S;
      S.gap = true;
      S.mo = true;
      S.stage = 4;
      S.story = 9;
      S.day = 2;
      S.t = 0.2;
      S.weather = S.next = 'nang';
      S.stats.harvests = 9;
      S.dem = { ...S.dem, harvests: 9 };
      for (const k in S.kim) S.kim[k] = 0;
      for (const k in S.bag) S.bag[k] = 20;
      S.order = { say: 'Thử', need: { banhbi: 90 }, xu: 40 };
      q.applyStage(false);
      await q.dayDu;
      await q.dangDu;
      S.cho = [];
      q.step(20);
    });
    /* 1. nút hạt */
    {
      const L = [];
      for (const m of [0, 1, 2, 3])
        L.push(
          await E((m) => {
            trai.R.jumpToSeason(trai.S, m);
            trai.step(4);
            return [...document.querySelectorAll('#tray [data-seed]')].map((e) => e.dataset.seed).join();
          }, m),
        );
      la('đổi bốn mùa, nút hạt vẫn đúng chỗ cũ', new Set(L).size === 1, L[0]);
      const n = await E(() => {
        const c = document.querySelector('#tray [data-seed="bi"] small');
        return c.textContent;
      });
      la('mùa đông bí ghi Lớn chậm', n === 'Lớn chậm', n);
      await E(() => {
        trai.R.jumpToSeason(trai.S, 0);
        trai.step(4);
      });
    }
    /* 2. nút Ngủ */
    {
      await E(() => {
        trai.S.t = 0.2;
        trai.step(3);
      });
      const d0 = await E('trai.S.day');
      await p.click('#sleep');
      await E(() => trai.step(12));
      const a = await E(() => [trai.S.day, trai.S.t, document.querySelector('#sleep').className]),
        c1 = await nhac();
      la(
        'ban ngày bấm Ngủ thì được nhắc, trời không tua',
        a[0] === d0 && a[1] < 0.3 && /het/.test(a[2]) && /Trời còn sáng/.test(c1),
        c1,
      );
      await chup('ngu');
      await E(() => {
        trai.S.t = 0.7;
        trai.step(3);
      });
      await p.click('#sleep');
      await E(() => trai.step(80));
      la('chập tối bấm Ngủ thì sang ngày mới', (await E('trai.S.day')) === d0 + 1);
    }
    /* 3. quét từ luống xanh sang luống chín */
    {
      await E(() => {
        const q = trai,
          S = q.S;
        S.weather = 'nang';
        S.t = 0.3;
        S.plots.forEach((l, i) => Object.assign(l, { crop: 'lua', g: i % 2 ? 1 : 0.6, wet: 1, vun: 2, hurt: false }));
        q.view.film = null;
        q.view.zoom = 1;
        q.view.pan.set(0, 0, 0);
        q.field.acc = 9;
        for (let i = 0; i < 40; i++) q.step(4);
      });
      const O = await E(() => {
        const q = trai,
          S = q.S,
          L = S.plots.map((l, i) => i),
          hang = L.filter((i) => S.plots[i].g < 1).map((i) => {
            const a = q.field.plots[i],
              j = L.filter((k) => S.plots[k].g >= 1).sort(
                (x, y) =>
                  Math.hypot(q.field.plots[x].x - a.x, q.field.plots[x].z - a.z) -
                  Math.hypot(q.field.plots[y].x - a.x, q.field.plots[y].z - a.z),
              )[0];
            return [i, j];
          }),
          [i, j] = hang[0],
          P = (k, dx, dz) => q.toScreen(q.field.plots[k].x + dx, 0.15, q.field.plots[k].z + dz);
        return {
          i,
          j,
          tu: P(i, 0, 0),
          den: Array.from({ length: 9 }, (_, n) => P(j, n % 2 ? 1 : -1, -0.95 + n * 0.24)),
        };
      });
      const l0 = await E('trai.S.bag.lua');
      await p.mouse.move(...O.tu);
      await p.mouse.down();
      for (const d of O.den) await p.mouse.move(...d, { steps: 8 });
      await p.mouse.up();
      await E(() => trai.step(30));
      const r = await E(([i, j]) => [trai.S.plots[i].crop, trai.S.plots[j].crop, trai.S.bag.lua], [O.i, O.j]);
      la(
        'đặt tay ở luống xanh rồi quét sang luống chín thì gặt được',
        r[0] === 'lua' && r[1] === null && r[2] > l0,
        JSON.stringify([r, l0]),
      );
    }
    /* 4. đồng hồ cây lúc đất vừa khô */
    {
      const g = await E(() => {
        const q = trai,
          S = q.S,
          giay = (t) => {
            const [m, s] = t.split(':').map(Number);
            return m * 60 + s;
          },
          doc = () =>
            [...document.querySelectorAll('.gioNho:not([hidden]):not(.coHinh)')].map((e) => [
              giay(e.textContent),
              e.classList.contains('khat'),
            ]);
        S.weather = S.next = 'nang';
        S.t = 0.2;
        S.plots.forEach((l) => Object.assign(l, { crop: 'dau', g: 0.4, wet: 1 }));
        q.step(12);
        const a = doc();
        S.plots.forEach((l) => {
          l.wet = 0;
        });
        q.step(12);
        return { a, b: doc() };
      });
      la(
        'đất khô thì đồng hồ có giọt nước và không nhảy lên',
        g.a.length > 0 &&
          g.b.length > 0 &&
          g.a.every((x) => !x[1]) &&
          g.b.every((x) => x[1]) &&
          Math.max(...g.b.map((x) => x[0])) <= Math.max(...g.a.map((x) => x[0])),
        JSON.stringify([g.a[0], g.b[0]]),
      );
      await chup('khat');
      const n = await E(() => {
        const e = document.querySelector('#dangCho');
        return [e.textContent.trim(), e.hidden];
      });
      la('nút đồng hồ cát ghi Khát khi luống nào cũng khô', /Khát/.test(n[0]) && !n[1], n[0]);
    }
    /* 5. đất nghèo */
    {
      await E(() => {
        const q = trai,
          S = q.S;
        S.plots.forEach((l, i) =>
          Object.assign(l, { crop: null, g: 0, soil: i < 2 ? 1 : 2, last: i === 2 ? 'lua' : 'dau', wet: 1 }),
        );
        q.step(5);
      });
      const t = await E(() => {
        document.querySelector('#tray [data-seed="lua"]').click();
        return document.querySelector('#hint').textContent;
      });
      await E(() => trai.step(30));
      const v = await E(() => [
        trai.ngheo.d.filter((o) => o.visible).length,
        trai.lap.d.filter((o) => o.visible).length,
      ]);
      la(
        'cầm hạt lúa thì báo đất nghèo trước khi gieo',
        /2 luống trống đang nghèo đất/.test(t) && v[0] === 2 && v[1] === 1,
        `${t} ${v}`,
      );
      await chup('ngheo');
      await p.click('#tray [data-seed="dau"]');
      await E(() => trai.step(40));
      la(
        'cầm hạt đậu thì không báo',
        (await E(() => trai.ngheo.d.filter((o) => o.visible).length)) === 0,
        await nhac(),
      );
    }
    /* 6. máng cỏ */
    {
      await E(() => {
        const S = trai.S;
        S.order = { say: 'Thử', need: { sua: 4 }, xu: 40, who: 'molly' };
        S.bag.sua = 0;
        S.cow.milk = 0;
        S.xu = 2500;
        S.nang = {};
        trai.moDon();
      });
      await p.waitForTimeout(350);
      const co = await p.locator('#sheetBody [data-mang]').count();
      await chup('mang');
      la('thiếu sữa, đủ tiền thì bảng đơn mách sửa máng cỏ', co === 1);
      if (co) {
        await p.click('#sheetBody [data-mang]');
        await p.waitForTimeout(200);
        await p.click('#sheetBody [data-nang="bo"]');
        await p.waitForTimeout(450);
        await p.click('#traCo');
        /* từ 1.000 Sickle trở lên game hỏi lại */
        la('bấm vào là tới đúng chỗ sửa, mua được', (await E('trai.S.nang.bo')) === 1);
      }
      await E(() => {
        document.querySelector('#sheet').close();
        trai.S.xu = 100;
        trai.moDon();
      });
      {
        const r = await E(() => {
          const S = trai.S,
            L = [];
          S.xu = 9000;
          S.nang = {};
          for (const need of [{ lua: 3 }, { trung: 2, tao: 1 }, { banh: 2 }, { banhtao: 1, sua: 1 }]) {
            S.order = { say: 'Thử', need, xu: 40, who: 'molly' };
            document.querySelector('#sheet').close();
            try {
              trai.moDon();
              L.push(document.querySelector('#sheet').open);
            } catch (e) {
              L.push(String(e).slice(0, 80));
            }
          }
          document.querySelector('#sheet').close();
          S.xu = 100;
          S.order = { say: 'Thử', need: { sua: 4 }, xu: 40, who: 'molly' };
          trai.moDon();
          return L;
        });
        la(
          'đơn đòi món thô hay món nấu đều mở được bảng',
          r.every((v) => v === true),
          JSON.stringify(r),
        );
      }
      la('chưa đủ tiền thì không nhắc', (await p.locator('#sheetBody [data-mang]').count()) === 0);
      await E(() => document.querySelector('#sheet').close());
    }
    hong.push(...loi.map((l) => `${ten} ${l}`));
    await dong();
  },
);
await b.close();
console.log(hong.length ? `HỎNG ${hong.length}: ${hong.join(' | ')}` : 'đạt cả');
process.exit(hong.length ? 1 : 0);
