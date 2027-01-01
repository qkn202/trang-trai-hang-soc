// node choi.mjs [dt|pc] [2] : người chơi máy đi trọn chương một (thêm 2: cả chương hai, 3: cả ba chương; thêm số việc
// đã xong, ví dụ `3 13`, để chỉ chơi chương ba, và số việc thì dừng, ví dụ `3 13 17`) bằng chuột thật, chỉ tua nhanh
// lúc chờ cây lớn. In thời lượng tính theo giờ trong game.
import { moTrinhDuyet, moGame, RA } from './trinhduyet.mjs';
import { mkdirSync } from 'node:fs';
import * as R from '../src/rules.js';
/** Trại đã xong `n` việc đầu của cốt truyện, để chơi riêng một chương cho nhanh: node choi.mjs dt 3 13 */
function denViec(n) {
  const s = R.newGame(7);
  s.gap = true;
  s.mo = true;
  s.phep.hoc = true;
  s.day = n * 2 + 2;
  s.stats.harvests = n * 4;
  while (s.story < n) {
    const o = s.order;
    Object.entries(o.need ?? {}).forEach(([k, m]) => {
      s.bag[k] += m;
    });
    if (o.viec) s.viec = o.viec[1];
    if (!R.deliver(s)) throw new Error(`kẹt ở đơn ${s.story}`);
  }
  return s;
}
const ten = process.argv[2] ?? 'dt',
  het = { 2: 13, 3: 20 }[process.argv[3]] ?? 6,
  [w, h] = ten === 'pc' ? [1280, 720] : [390, 844],
  b = await moTrinhDuyet(),
  tu = +(process.argv[4] ?? 0),
  dung = +(process.argv[5] ?? 99),
  nap = tu ? JSON.stringify(denViec(tu)) : null,
  { page: p, loi } = await moGame(b, { w, h, q: '', nap }),
  T0 = Date.now(),
  log = [],
  seen = new Set();
mkdirSync(`${RA}choi-${ten}`, { recursive: true });
await p.addLocatorHandler(
  p.locator('#sheet[open] h2 .the', { hasText: 'Mới mở' }),
  async () => {
    await p.evaluate(() => document.querySelector('#sheet').close());
  },
  { noWaitAfter: true },
); /* thẻ giới thiệu thứ mới lên đúng lúc sắp bấm: đóng rồi bấm tiếp, như người chơi */
let n = 0;
const chup = (t) =>
    p.screenshot({ path: `${RA}choi-${ten}/${String(n++).padStart(2, '0')}-${t}.jpg`, type: 'jpeg', quality: 78 }),
  mot = async (t, tre = 0) => {
    if (!seen.has(t)) {
      seen.add(t);
      if (tre) await p.waitForTimeout(tre);
      await chup(t);
    }
  };
const st = () =>
  p.evaluate(() => {
    const T = window.trai,
      S = T.S,
      R = T.R,
      lo = R.center(
        R.ITEMS.lo,
        S.do.find((o) => o.k === 'lo'),
      ),
      Q = [
        [-0.95, -0.75],
        [0.95, -0.4],
        [-0.95, 0.1],
        [0.95, 0.5],
        [-0.95, 0.95],
      ];
    return {
      S: JSON.parse(JSON.stringify(S)),
      ct: R.RECIPES,
      vac: T.toScreen(T.SPOT.vac.x, 0.7, T.SPOT.vac.z),
      ga: T.toScreen(T.SPOT.ga.x, 0.8, T.SPOT.ga.z),
      dang: T.dang,
      gio: T.gio,
      film: !!T.view.film,
      sheet: document.querySelector('#sheet').open,
      xay: T.xay.on,
      phep: !document.querySelector('#phep').hidden,
      san: R.ready(S),
      mua: R.canRain(S),
      hs: Object.fromEntries(Object.keys(R.CROPS).map((c) => [c, R.seasonFactor(R.seasonOf(S), c)])),
      pts: S.plots.map((_, i) => {
        const f = T.field.plots[i];
        return Q.map(([a, c]) => T.toScreen(f.x + a, 0.3, f.z + c));
      }),
      lo: T.toScreen(lo[0], 0.9, lo[1]),
      bo: T.cowAt(),
    };
  });
const quet = async (P) => {
    await p.mouse.move(...P[0]);
    await p.mouse.down();
    for (const q of P.slice(1)) await p.mouse.move(...q, { steps: 5 });
    await p.mouse.up();
  },
  tua = (s) => p.evaluate((k) => window.trai.step(k, 1 / 30), Math.round(s * 30));
let truoc = -1,
  moc = 0,
  canh = '',
  tay = 0,
  ket = false;
setTimeout(
  async () => {
    console.log(
      'QUÁ GIỜ',
      log.join('\n'),
      loi.join('\n'),
      JSON.stringify(
        await p
          .evaluate(() => {
            const q = window.trai,
              S = q.S;
            return {
              dang: q.dang,
              gio: q.gio,
              story: S.story,
              order: S.order,
              bag: S.bag,
              viec: S.viec,
              day: S.day,
              t: S.t,
              xu: S.xu,
              mill: S.mill,
              plots: S.plots.map((o) => [o.crop, +(o.g ?? 0).toFixed(2), o.wet]),
              lo: S.lo ?? S.bake,
              vac: S.vac,
              sheet: document.querySelector('#sheet').open,
              film: !!q.view.film,
              xay: q.xay.on,
              hint: document.querySelector('#hint')?.textContent,
            };
          })
          .catch((e) => String(e)),
      ),
    );
    await p.screenshot({ path: `${RA}qua-gio-${ten}-${process.pid}.jpg`, type: 'jpeg', quality: 80 });
    process.exit(1);
  },
  Math.min(+(process.env.HAN ?? 1e9), het > 13 ? 560000 : het > 6 ? 280000 : 100000),
);
for (;;) {
  const q = await st(),
    { S } = q;
  if (q.dang) {
    if (canh !== q.dang) {
      canh = q.dang;
      log.push(`  cảnh "${canh}" bắt đầu ở ${(q.gio / 60).toFixed(1)} phút`);
      await mot('canh-' + canh, 2600);
    }
    await tua(0.6);
    await p.waitForTimeout(25);
    continue;
  }
  canh = '';
  if (S.story !== truoc) {
    truoc = S.story;
    log.push(
      `đơn ${S.story} (${S.order.id ?? 'thường'}): phút ${(q.gio / 60).toFixed(1)}, ngày ${S.day}, ${S.xu} Sickle`,
    );
  }
  if ((S.story === 6 || S.story === 13) && het > S.story && q.sheet && !seen.has('ket' + S.story)) {
    await mot('ket' + S.story, 500);
    await p.click('#sheet .go');
    continue;
  }
  if (S.story >= dung) {
    ket = true;
    break;
  }
  if (S.story >= het) {
    if (!q.sheet) {
      await tua(0.5);
      await p.waitForTimeout(120);
      if (moc++ > 40) {
        log.push('KHÔNG THẤY BẢNG KẾT');
        break;
      }
      continue;
    }
    await p.waitForTimeout(500);
    await chup('ket');
    ket = true;
    await p.click('#sheet .go');
    break;
  }
  if (q.film) {
    await tua(0.4);
    continue;
  }
  if (q.sheet) {
    await p.click('#sheet .x', { timeout: 1500 }).catch(() => 0);
    await p.waitForTimeout(60);
    continue;
  }
  /* việc tay xong thì từ chương hai bảng đơn tự mở cho chọn quà; bot đóng bảng rồi bấm Giao để lấy Sickle */
  if (S.order.viec && q.san) {
    await p.click('#give', { timeout: 1500 }).catch(() => 0);
    await p.waitForTimeout(120);
    continue;
  }
  const N = S.order.viec?.[0] === 'gat' ? { lua: 99 } : (S.order.need ?? {}),
    can = (k) => N[k] ?? 0;
  tay++;
  if (S.order.viec?.[0] === 'mua') {
    if (!q.mua) {
      await p.click('#sleep').catch(() => 0);
      await tua(3);
      continue;
    }
    await mot('mua-goi');
    await p.click('#dua');
    await p.waitForTimeout(250);
    const x = w / 2,
      y = h * 0.42,
      r = 80;
    await p.mouse.move(x, y + r);
    await p.mouse.down();
    for (let i = 1; i <= 24; i++) {
      const t = (i / 24) * 6.2832;
      await p.mouse.move(x - Math.sin(t) * r, y + Math.cos(t) * r);
    }
    await p.mouse.move(x, y + r + 110, { steps: 10 });
    await mot('net-dua');
    await p.mouse.up();
    await p.waitForTimeout(1100);
    continue;
  }
  if (S.order.viec?.[0] === 'den') {
    if (!q.xay) {
      await p.click('#xay');
      await p.waitForTimeout(200);
    }
    await p.click('[data-mon=den]');
    await p.waitForTimeout(450);
    await mot('den-cam');
    for (let i = 0; i < 2; i++) {
      if (await p.evaluate(() => !!window.trai.xay.cam)) await p.click('[data-v=dat]').catch(() => 0);
      await p.waitForTimeout(250);
    }
    await tua(0.3);
    continue;
  }
  if (S.order.viec?.[0] === 'lun') {
    const g = await p.evaluate(() => (trai.lun.running ? trai.toScreen(trai.lun.x, 0.45, trai.lun.z) : null));
    if (!g) {
      await tua(0.7);
      continue;
    }
    if (!(await p.evaluate(([a, c]) => document.elementFromPoint(a, c)?.id === 'view', g))) {
      await tua(0.6);
      continue;
    }
    await mot('lun', 60);
    await p.mouse.click(...g);
    await tua(0.3);
    continue;
  }
  if (S.order.viec?.[0] === 'xay') {
    if (!q.xay) {
      await p.click('#xay');
      await p.waitForTimeout(250);
    }
    await mot('xay-khay', 200);
    const k = ['bon', 'ghe', 'bi'][S.viec];
    await p.click(`[data-mon=${k}]`);
    await p.waitForTimeout(450);
    if (await p.evaluate(() => !!window.trai.xay.cam)) await p.click('[data-v=dat]').catch(() => 0);
    await p.waitForTimeout(250);
    await tua(0.3);
    continue;
  }
  if (q.san) {
    await p.click('#give');
    /* chỉ nút Giao mới giao, chạm mặt người nhờ là mở tờ đơn */
    await p.waitForTimeout(120);
    continue;
  }
  /* game hỏi lại trước khi cho Cúc ăn phần đậu của đơn: bot đang cần sữa nên chọn cho ăn */
  if (
    await p.evaluate(() => {
      const c = document.querySelector('#chan'),
        n = c && !c.hidden && c.querySelectorAll('button');
      if (!n || n.length < 2 || !/Cúc/.test(c.innerText)) return false;
      n[1].click();
      return true;
    })
  ) {
    await p.waitForTimeout(80);
    continue;
  }
  if (S.oven.ready) {
    await p.click('[aria-label="Lấy bánh"]', { timeout: 1200 }).catch(async (e) =>
      log.push(
        'không lấy được bánh: ' +
          String(e)
            .split('\n')
            .filter((x) => /intercept|stable|visible|detached|Timeout/.test(x))
            .slice(0, 3)
            .join(' / ')
            .slice(0, 260) +
          (await p.evaluate(
            () =>
              ' | ' +
              [...document.querySelectorAll('.pin')]
                .map((q) => {
                  const r = q.getBoundingClientRect(),
                    t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
                  return `${q.ariaLabel} ${q.hidden ? 'ẩn' : Math.round(r.x) + ',' + Math.round(r.y)} trên: ${t?.id || t?.className || t?.tagName}`;
                })
                .join('; '),
          )),
      ),
    );
    await p.waitForTimeout(60);
    continue;
  }
  if (S.cow.milk) {
    await p.click('[aria-label="Lấy sữa"]', { timeout: 1200 }).catch(async (e) =>
      log.push(
        'không lấy được sữa: ' +
          String(e)
            .split('\n')
            .filter((x) => /intercept|stable|visible|detached|Timeout/.test(x))
            .slice(0, 3)
            .join(' / ')
            .slice(0, 260) +
          (await p.evaluate(
            () =>
              ' | ' +
              [...document.querySelectorAll('.pin')]
                .map((q) => {
                  const r = q.getBoundingClientRect(),
                    t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
                  return `${q.ariaLabel} ${q.hidden ? 'ẩn' : Math.round(r.x) + ',' + Math.round(r.y)} trên: ${t?.id || t?.className || t?.tagName}`;
                })
                .join('; '),
          )),
      ),
    );
    await p.waitForTimeout(60);
    continue;
  }
  const chin = S.plots.findIndex((c) => c.crop && c.g >= 1);
  if (chin >= 0) {
    const a = S.stats.harvests;
    await quet(q.pts[chin]);
    await p.waitForTimeout(140);
    await mot('gat', 100);
    if ((await st()).S.stats.harvests === a) log.push(`luống ${chin} chưa gặt hết sau 1 lần quét`);
    continue;
  }
  /* tính ngược từ đơn ra món cần nấu và nguyên liệu còn thiếu */
  const CT = q.ct,
    W = {},
    nau = [],
    tru = { ...S.bag };
  for (const o of [S.oven, S.vac]) if (o.kind) tru[o.kind]++;
  const themMon = (k, m) => {
    const co = Math.min(tru[k] ?? 0, m);
    tru[k] -= co;
    m -= co;
    if (!m) return;
    if (CT[k]) {
      nau.push(k);
      for (const [a, c] of Object.entries(CT[k].need)) themMon(a, c * m);
    } else W[k] = (W[k] ?? 0) + m;
  };
  for (const [k, m] of Object.entries(N)) themMon(k, m);
  if (S.vac.ready) {
    await p
      .click('[aria-label="Lấy món trong vạc"]', { timeout: 1200 })
      .catch(() => log.push('không lấy được món trong vạc'));
    await p.waitForTimeout(60);
    continue;
  }
  {
    const d = nau.find(
      (k) =>
        !S[CT[k].o ?? 'oven'].kind &&
        !S[CT[k].o ?? 'oven'].ready &&
        Object.entries(CT[k].need).every(([a, c]) => S.bag[a] >= c),
    );
    if (d) {
      await p.mouse.click(...(CT[d].o ? q.vac : q.lo));
      await p.waitForTimeout(280);
      await mot(CT[d].o ?? 'lo');
      await p.click(`[data-k=${d}]`, { timeout: 1200 }).catch(
        async (e) =>
          (await chup('hong-lo')) &&
          log.push(
            `không bấm được ${d}: ` +
              String(e)
                .split('\n')
                .filter((x) => /intercept|stable|visible|detached|Timeout/.test(x))
                .slice(0, 3)
                .join(' / ')
                .slice(0, 260),
          ),
      );
      await p.waitForTimeout(60);
      continue;
    }
  }
  if (W.trung && (S.ga.trung || (S.ga.an <= 0 && S.bag.lua > 0))) {
    const c = JSON.stringify([S.ga.trung, S.bag.lua]);
    await p.mouse.click(...q.ga);
    await p.waitForTimeout(150);
    await mot('ga');
    if (JSON.stringify(await p.evaluate(() => [trai.S.ga.trung, trai.S.bag.lua])) === c)
      log.push('chạm chuồng gà không ăn');
    continue;
  }
  if (W.tao && (await p.locator('.pin[aria-label="Hái táo"]:visible').count())) {
    await p.click('[aria-label="Hái táo"]', { timeout: 1200 }).catch(() => log.push('không hái được táo'));
    await mot('tao');
    await p.waitForTimeout(60);
    continue;
  }
  if (W.sua > 0 && !S.cow.milk && !S.cow.food && S.bag.dau > can('dau')) {
    await p.mouse.click(...q.bo);
    await p.waitForTimeout(150);
    continue;
  }
  const kho = S.plots.findIndex((c) => c.crop && c.g < 1 && c.wet <= 0.05);
  if (kho >= 0) {
    await quet(q.pts[kho].slice(0, 3));
    await mot('tuoi', 100);
    continue;
  }
  const e = S.plots.findIndex((c) => !c.crop);
  if (e >= 0) {
    const muon = {
      lua: 0,
      dau: 2 - tru.dau,
      ...Object.fromEntries(
        Object.keys(q.hs)
          .filter((c) => W[c])
          .map((c) => [c, W[c]]),
      ),
    };
    if (N.lua) muon.lua = N.lua;
    if (W.trung) muon.lua += 1;
    const _ = 0,
      dem = (k) => muon[k] - S.plots.filter((c) => c.crop === k).length * 3;
    await p.click(
      `[data-seed=${
        Object.keys(muon)
          .filter((k) => q.hs[k] > 0)
          .sort((a, c) => dem(c) - dem(a))[0]
      }]`,
    );
    await quet(q.pts[e].slice(0, 2));
    await mot('gieo', 150);
    continue;
  }
  await tua(2);
}
const f = await st();
await p.waitForTimeout(400);
await chup('sau');
console.log(
  `== ${ten}: ${ket ? (dung < 99 ? `xong tới việc ${dung}, ` : 'xong ') + 'chương ' + (het > 13 ? 'ba' : het > 6 ? 'hai' : 'một') : 'KHÔNG XONG'}, ${(f.gio / 60).toFixed(1)} phút trong game, ${tay} thao tác, chạy thật ${((Date.now() - T0) / 1000).toFixed(0)} giây\n${log.join('\n')}\n${loi.length ? 'LỖI ' + loi.join('\n') : 'sạch lỗi'}`,
);
process.exit(ket && !loi.length ? 0 : 1);
