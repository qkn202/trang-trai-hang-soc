// node doinha.mjs [luat|tay|canh] : dời Hang Sóc và chỗ đậu xe bay. luat: luật đặt, bản lưu cũ (không cần trình duyệt).
// tay: chạm, kéo, thả thật ở khung điện thoại và máy tính. canh: đặt nhà ở nhiều chỗ, xem ai cũng tới được sân và
// chuyện vẫn diễn hết.
import { moTrinhDuyet, moGame, song, RA } from './trinhduyet.mjs';
import * as R from '../src/rules.js';
import { mkdirSync } from 'node:fs';
const viec = process.argv[2] ?? 'luat,tay,canh';
let sai = 0;
const xem = (ten, dung, them = '') => {
  if (!dung) sai++;
  console.log(`${dung ? 'được' : 'HỎNG'}  ${ten}${them ? ` (${them})` : ''}`);
};
if (viec.includes('luat')) {
  const s = R.newGame(),
    at = (k) => s.do.findIndex((o) => o.k === k),
    N = { do: at('hangsoc') },
    X = { do: at('xebay') };
  xem(
    'trại mới có đúng một nhà, một chỗ đậu xe',
    s.do.filter((o) => o.k === 'hangsoc').length === 1 && s.do.filter((o) => o.k === 'xebay').length === 1,
  );
  xem(
    'chỗ ban đầu của nhà và xe hợp lệ',
    !R.vuong(s, 'hangsoc', s.do[N.do], N) && !R.vuong(s, 'xebay', s.do[X.do], X),
    [R.vuong(s, 'hangsoc', s.do[N.do], N), R.vuong(s, 'xebay', s.do[X.do], X)].join(' / '),
  );
  xem(
    'không xây được trong sân trước nhà',
    !R.canPut(s, 'den', { i: 1, j: -12, r: 0 }),
    R.vuong(s, 'den', { i: 1, j: -12, r: 0 }),
  );
  xem(
    'không xây được đè lên nhà',
    !R.canPut(s, 'den', { i: 1, j: -16, r: 0 }),
    R.vuong(s, 'den', { i: 1, j: -16, r: 0 }),
  );
  xem(
    'nhà không đặt được lên suối',
    !R.canPut(s, 'hangsoc', { i: -4, j: -12, r: 0 }, N),
    R.vuong(s, 'hangsoc', { i: -4, j: -12, r: 0 }, N),
  );
  xem(
    'nhà không đặt được lên ruộng, báo tên món vướng',
    /luống/.test(R.vuong(s, 'hangsoc', { i: -4, j: 0, r: 0 }, N) ?? ''),
    R.vuong(s, 'hangsoc', { i: -4, j: 0, r: 0 }, N),
  );
  xem(
    'nhà không ra khỏi đất đang có',
    !R.canPut(s, 'hangsoc', { i: 12, j: 6, r: 0 }, N),
    R.vuong(s, 'hangsoc', { i: 12, j: 6, r: 0 }, N),
  );
  let cho = 0;
  for (let i = -21; i <= 20; i++) for (let j = -20; j <= 13; j++) if (R.canPut(s, 'hangsoc', { i, j, r: 0 }, N)) cho++;
  const g = R.newGame();
  g.do = g.do.filter((o) => ['hangsoc', 'xebay'].includes(o.k));
  g.plots = [];
  g.khu = ['ao', 'doi', 'sau', 'rung'];
  let cho2 = 0;
  for (let i = -21; i <= 20; i++)
    for (let j = -20; j <= 13; j++) if (R.canPut(g, 'hangsoc', { i, j, r: 0 }, { do: 0 })) cho2++;
  xem('trại mới có chỗ khác để dời nhà', cho > 1, `${cho} chỗ`);
  xem('dọn trống và mở hết đất thì nhiều chỗ', cho2 > 100, `${cho2} chỗ`);
  xem(
    'dời nhà xong thì chỗ cũ xây được',
    (() => {
      const o = [];
      for (let i = -21; i <= 20; i++)
        for (let j = -20; j <= 13; j++) if (R.canPut(g, 'hangsoc', { i, j, r: 0 }, { do: 0 }) && j > -6) o.push([i, j]);
      R.moveItem(g, { do: 0 }, { i: o[0][0], j: o[0][1], r: 0 });
      return R.canPut(g, 'den', { i: 1, j: -16, r: 0 }) && R.canPut(g, 'den', { i: 1, j: -12, r: 0 });
    })(),
  );
  xem(
    'không bán hay cất nhà được',
    R.removeItem(s, N) === null && R.removeItem(s, X) === null && at('hangsoc') === N.do,
  );
  const c = JSON.parse(JSON.stringify(R.newGame()));
  c.do = c.do.filter((o) => o.k !== 'hangsoc' && o.k !== 'xebay');
  const m = R.moTrai(c);
  xem(
    'bản lưu cũ: nhà và xe đứng đúng chỗ ban đầu',
    ['hangsoc', 'xebay'].every((k) => {
      const o = m.do.find((q) => q.k === k);
      return o && o.i === R.CHO_DAU[k][0] && o.j === R.CHO_DAU[k][1];
    }),
    `${m.do.length} món`,
  );
}
const DUNG = async (p, tuy) =>
  p.evaluate(async (tuy) => {
    const q = window.trai,
      S = q.S;
    await q.dangDu;
    S.gap = true;
    S.story = q.R.STORY.length;
    S.stage = 5;
    S.mill = S.mo = true;
    S.order = q.R.EXTRA[7];
    S.t = 0.3;
    S.weather = 'nang';
    S.day = 20;
    S.xu = 300;
    for (const k in S.kim) S.kim[k] = 0;
    if (tuy.trong) {
      S.do = S.do.filter((d) => ['lo', 'ga', 'chuong', 'kho', 'hangsoc', 'xebay'].includes(d.k));
      S.plots = S.plots.slice(0, tuy.luong ?? 6);
    }
    q.applyStage(false);
    q.bay();
    q.view.film = null;
    q.step?.(5);
  }, tuy);
if (/tay|canh/.test(viec)) {
  const b = await moTrinhDuyet();
  mkdirSync(RA + 'doinha', { recursive: true });
  if (viec.includes('tay'))
    await song(
      [
        ['dt', 390, 844],
        ['pc', 1280, 720],
      ],
      2,
      async ([ten, w, h]) => {
        const { page: p, loi, dong } = await moGame(b, { w, h, q: '?canh=0' }),
          st = (e, a) => p.evaluate(e, a),
          log = [],
          X = (t, d, m = '') => {
            if (!d) sai++;
            log.push(`${d ? 'được' : 'HỎNG'}  ${ten}: ${t}${m ? ` (${m})` : ''}`);
          };
        let n = 0;
        const chup = (t) => p.screenshot({ path: `${RA}doinha/${ten}-${n++}-${t}.jpg`, type: 'jpeg', quality: 82 });
        await DUNG(p, { trong: 1, luong: 2 });
        await p.waitForTimeout(500);
        await p.click('#xay');
        await p.waitForTimeout(500);
        const nha = () => st(() => trai.toScreen(trai.SPOT.nha.x, 2.2, trai.SPOT.nha.z)),
          o = (k) =>
            st((k) => {
              const d = trai.S.do.find((q) => q.k === k);
              return [d.i, d.j];
            }, k);
        const keo = async (tu, den) => {
          await p.mouse.move(...tu);
          await p.mouse.down();
          await p.mouse.move((tu[0] + den[0]) / 2, (tu[1] + den[1]) / 2, { steps: 6 });
          await p.mouse.move(...den, { steps: 6 });
          await p.mouse.up();
          await p.waitForTimeout(450);
        };
        await p.mouse.click(...(await nha()));
        await p.waitForTimeout(450);
        X(
          'chạm vào nhà thì nhấc nhà lên',
          (await st('trai.xay.cam?.k')) === 'hangsoc',
          await st("document.querySelector('#tay').textContent"),
        );
        await chup('nhac');
        const dich = (i, j) =>
            st(
              ([i, j]) => {
                const c = trai.xay.cam,
                  [x, z] = trai.R.center(trai.R.ITEMS[c.k], { ...c.o, i, j });
                return trai.toScreen(x, 0.3, z);
              },
              [i, j],
            ),
          tam = () => st(() => trai.toScreen(trai.xay.cam.x, 0.3, trai.xay.cam.z));
        const c0 = await o('hangsoc');
        await st(() => {
          trai.view.pan.z += 4;
        });
        await p.waitForTimeout(400);
        await keo(await tam(), await dich(-4, -13));
        X(
          'kéo nhà lên suối thì bị chặn',
          !(await st('trai.xay.cam.ok')) && (await st("document.querySelector('#tay .go').disabled")),
          await st("document.querySelector('#tay p').textContent"),
        );
        await chup('vuong');
        const T = await st(() => {
          const c = trai.xay.cam,
            L = [];
          for (let i = -21; i <= 20; i++)
            for (let j = -7; j <= 13; j++)
              if (trai.R.canPut(trai.S, 'hangsoc', { i, j, r: 0 }, c.ref)) L.push([Math.hypot(i + 13, j - 1), i, j]);
          L.sort((a, b) => a[0] - b[0]);
          return L[0];
        });
        if (!T) {
          X('có chỗ trống bên bờ nam', false);
          console.log(log.join('\n'));
          return dong();
        }
        for (let q = 0; q < 4 && String(await st('[trai.xay.cam.o.i, trai.xay.cam.o.j]')) !== String(T.slice(1)); q++) {
          const D = await dich(T[1], T[2]);
          await keo(await tam(), [Math.max(40, Math.min(w - 40, D[0])), Math.max(150, Math.min(h * 0.68, D[1]))]);
        }
        const den = await st('[trai.xay.cam.o.i, trai.xay.cam.o.j]');
        X(
          'kéo nhà sang bờ nam',
          await st('trai.xay.cam.ok'),
          `${c0} -> ${den}, ${await st("document.querySelector('#tay p').textContent")}`,
        );
        await chup('keo');
        await p.click('[data-v=dat]');
        await p.waitForTimeout(900);
        X('đặt xong nhà ở chỗ mới', String(await o('hangsoc')) === String(den));
        await chup('dat');
        X(
          'người nhà dời theo sân mới',
          await st(() => {
            const [a, z] = [trai.SPOT.nha.x, trai.SPOT.nha.z];
            return ['molly', 'hermione'].every((k) => {
              const f = trai.folk.all.find((q) => q.ten === k);
              return Math.hypot(f.home[0] - a, f.home[1] - z) < 7;
            });
          }),
        );
        X('đặt xong nhà không tự mờ đi', (await st('trai.nhaCua.k')) === 1);
        if (await st('trai.nhaCua.khuat(trai.S).mon + trai.nhaCua.khuat(trai.S).luong > 0')) {
          await p.mouse.click(...(await nha()));
          await p.waitForTimeout(400);
          const co = await st("!!document.querySelector('[data-v=nhin]')");
          if (co) {
            await p.click('[data-v=nhin]');
            await p.waitForFunction('trai.nhaCua.k < 0.5', null, { timeout: 4000 }).catch(() => {});
          }
          X('bấm Nhìn xuyên thì nhà mờ đi', co && (await st('trai.nhaCua.k')) < 0.5);
          await chup('xuyen');
          await p.mouse.click(...(await nha()));
          await p.waitForTimeout(300);
          if (await st('!!trai.xay.cam')) await p.click('[data-v=huy]');
        }
        await p.mouse.click(...(await st(() => trai.toScreen(trai.SPOT.xe.x, 0.5, trai.SPOT.xe.z))));
        await p.waitForTimeout(450);
        X(
          'chạm vào xe thì nhấc xe',
          (await st('trai.xay.cam?.k')) === 'xebay',
          await st("document.querySelector('#tay p').textContent"),
        );
        if (await st("trai.xay.cam?.k === 'xebay'")) {
          const t0 = await tam(),
            x0 = await o('xebay');
          await keo(t0, [t0[0] + 60, t0[1] + 4]);
          await chup('xe');
          const duoc = await st('trai.xay.cam.ok');
          if (duoc) {
            await p.click('[data-v=dat]');
            await p.waitForTimeout(700);
            X('dời xe', String(await o('xebay')) !== String(x0), `${x0} -> ${await o('xebay')}`);
          } else {
            log.push(`        ${await st("document.querySelector('#tay p').textContent")}`);
            await p.click('[data-v=huy]');
            await p.waitForTimeout(400);
            X(
              'trả xe về chỗ cũ',
              await st(() => {
                const g = trai.car.g.position;
                return Math.hypot(g.x - trai.SPOT.xe.x, g.z - trai.SPOT.xe.z) < 0.3;
              }),
            );
          }
        }
        await p.click('#xongXay');
        await p.waitForTimeout(700);
        await chup('xong');
        await p.evaluate(() => trai.save?.());
        X('không có lỗi', !loi.length, loi.join(' | ').slice(0, 400));
        console.log(log.join('\n'));
        await dong();
      },
    );
  if (viec.includes('canh')) {
    const CHO = [
      ['bac-dong', 1, -20],
      ['nam-tay', -14, -3],
      ['nam', -6, 3],
      ['doi', 9, 4],
    ];
    await song(CHO, 3, async ([ten, i, j]) => {
      const { page: p, loi, dong } = await moGame(b, { w: 900, h: 640 }),
        log = [],
        X = (t, d, m = '') => {
          if (!d) sai++;
          log.push(`${d ? 'được' : 'HỎNG'}  ${ten}: ${t}${m ? ` (${m})` : ''}`);
        };
      await DUNG(p, { trong: 1, luong: 1 });
      const kq = await p.evaluate(
        async ([i, j]) => {
          const q = trai,
            S = q.S,
            R = q.R;
          S.khu = ['ao', 'doi', 'sau', 'rung'];
          S.plots.length = 1;
          S.do = S.do.filter((d) => !['lo', 'ga', 'chuong'].includes(d.k) || true);
          const n = S.do.findIndex((d) => d.k === 'hangsoc');
          let b = null;
          for (let a = -21; a <= 20; a++)
            for (let c = -20; c <= 13; c++)
              if (R.canPut(S, 'hangsoc', { i: a, j: c, r: 0 }, { do: n })) {
                const d = Math.hypot(a - i, c - j);
                if (!b || d < b[0]) b = [d, a, c];
              }
          Object.assign(S.do[n], { i: b[1], j: b[2] });
          q.bay();
          q.step(20);
          const lac = [];
          for (const f of q.folk.all) {
            if (!f.on) continue;
            const L = q.folk.nav.path(f.x, f.z, ...f.home);
            if (!L.length && Math.hypot(f.x - f.home[0], f.z - f.home[1]) > 0.6) lac.push(f.ten);
          }
          const cu = q.folk.nav.path(2, 3, q.SPOT.molly.x, q.SPOT.molly.z),
            k = cu.at(-1) ?? [99, 99];
          return { o: b.slice(1), lac, cua: Math.hypot(k[0] - q.SPOT.molly.x, k[1] - q.SPOT.molly.z) };
        },
        [i, j],
      );
      X('ai cũng có đường về chỗ của mình', !kq.lac.length, `nhà ở ${kq.o}; ${kq.lac.join(', ')}`);
      X('từ ruộng đi tới được cửa nhà', kq.cua < 1, kq.cua.toFixed(2));
      await p.waitForTimeout(200);
      await p.screenshot({ path: `${RA}doinha/canh-${ten}.jpg`, type: 'jpeg', quality: 82 });
      X('không có lỗi', !loi.length, loi.join(' | ').slice(0, 400));
      console.log(log.join('\n'));
      await dong();
    });
  }
  await b.close();
}
console.log(sai ? `HỎNG ${sai} mục` : 'đều được');
process.exitCode = sai ? 1 : 0;
