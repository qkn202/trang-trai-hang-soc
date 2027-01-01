// node hoi.mjs [luat] : hội mùa. Luật đủ mười hai tuần ở nhịp thật, nhịp nhanh, trại cũ đang dở hội và luật máy chủ;
// rồi giao đủ năm giỏ trong trang, chụp bảng và món mùa ngày lẫn đêm.
import * as R from '../src/rules.js';
import { GIO_MOI, QUA_HOI, SO_BO, boHoi } from '../src/giohoi.js';
import { XE } from '../src/cap.js';
import { kiem } from '../src/kiem.js';
import { lamTay } from './may.mjs';
/** Giỏ nhờ việc tay thì làm cho đủ rồi mới giao. Thần lùn có cho vài Sickle, bài này chỉ soi phần của hội. */
const lamHet = (s) => {
  const x = s.xu,
    v = R.hoiNay(s)?.viec;
  if (!v) return;
  if (v[0] === 'gat') {
    R.dem(s, 'lua', v[1]);
    s.stats.harvests += v[1];
  } else for (let i = 0; i < 6; i++) lamTay(s);
  s.xu = x;
};
const loi = [],
  la = (t, ok, them = '') => {
    if (!ok) loi.push(`${t} ${them}`);
  },
  D = 864e5,
  T0 = Date.UTC(2026, 11, 25, 18),
  sao = (s) => structuredClone(s);
/* lượng hàng của bộ mới ngang bộ đầu, chữ gọn, mỗi bộ đúng năm giỏ một việc tay */
const gia = (b) => b.gio.reduce((n, [o]) => n + Object.entries(o).reduce((t, [k, v]) => t + v * R.GIA[k], 0), 0);
for (let m = 0; m < 4; m++)
  for (const b of GIO_MOI[m]) {
    const lech = gia(b) / gia(R.HOI[m]) - 1;
    la(`${b.ten} lệch giá`, Math.abs(lech) <= 0.15, `${(lech * 100).toFixed(1)}%`);
    la(`${b.ten} năm giỏ`, b.gio.length === 5);
    la(`${b.ten} món có trong xe hàng`, !!XE[b.mon]);
    for (const [o, say] of [...b.gio, [{}, b.ket]]) {
      la(`câu dài ${say.length}: ${say}`, say.length <= 84);
      la(`quá hai câu: ${say}`, (say.match(/[.!?](\s|$)/g) ?? []).length <= 2);
      la(`có gạch dài: ${say}`, !/[–—]/.test(say));
      for (const n of Object.values(o)) la(`câu thiếu số: ${say}`, say.includes(String(n)));
    }
  }
la('tám món tặng khác nhau', new Set(QUA_HOI).size === 8);
{
  const L = Array.from({ length: 24 }, (_, i) => `${(2973 + i + 3) % 4}.${boHoi(2973 + i)}`);
  la(
    'mười hai tuần mới lặp',
    new Set(L.slice(0, 12)).size === 12 && L.slice(12).join() === L.slice(0, 12).join(),
    L.join(' '),
  );
}
{
  /* nhịp thật: mười hai tuần liền, mỗi tuần năm ngày năm giỏ, máy chủ soi từng ngày */
  const s = R.newGame(3);
  la('chưa xong chương một thì chưa có hội', R.hoiNay(s) === null);
  s.story = R.MO_DAN.hoi;
  s.phep.hoc = true;
  s.order = R.EXTRA[0];
  R.vaoNhipThat(s, T0);
  const mon = new Set();
  for (let w = 0; w < 12; w++) {
    R.denGio(s, T0 + w * 7 * D);
    s.luc = T0 + w * 7 * D;
    const h = R.hoiNay(s),
      ma = `tuần ${w} ${h.ten ?? h.vi}`;
    la(`${ma} đúng bộ`, h.bo === boHoi(s.hoi.tuan) && h.buoc === 0 && h.vi === R.HOI[R.vuCua(s)].vi);
    mon.add(h.mon);
    if (!w) {
      for (const k in s.bag) s.bag[k] = 0;
      la('giao khi thiếu hàng', R.giaoGio(s) === null);
    }
    for (let n = 0; n < 5; n++) {
      const t = T0 + (w * 7 + n) * D;
      R.denGio(s, t);
      s.luc = t;
      s.cow.milk = 0;
      s.coop = s.coop;
      for (const k in s.bag) if (R.coMon(s, k)) s.bag[k] = 99;
      R.hoiNay(s);
      const a = sao(s),
        xu = s.xu;
      if (R.hoiNay(s).viec) la(`${ma} giỏ ${n} chưa làm mà đã giao được`, R.giaoGio(s) === null);
      lamHet(s);
      const r = R.giaoGio(s);
      la(`${ma} giỏ ${n}`, !!r && !!r.mon === (n === 4), JSON.stringify(r));
      la(`${ma} hai giỏ một ngày`, R.giaoGio(s) === null);
      la(`${ma} không cho Sickle`, s.xu === xu);
      const k = kiem(a, s, t, t + 36e5);
      la(`${ma} giỏ ${n} máy chủ cho qua`, k.ok, k.loi.join());
      if (n === 4) {
        la(`${ma} hết hội`, R.hoiNay(s).het);
        const g = sao(s);
        g.co[h.mon] += 1;
        la(`${ma} tự thêm món mùa thì bị giữ`, !kiem(a, g, t, t + 36e5).ok);
        if (h.bo) {
          const q = sao(s);
          q.quaHoi[h.mon] += 1;
          q.co[h.mon] += 1;
          la(`${ma} sửa sổ quà thì bị giữ`, kiem(a, q, t, t + 36e5).loi.includes('hoi'));
        }
        const o = R.datGan(s, h.mon, [3, 10]);
        la(`${ma} đặt được món mùa`, !!o);
        if (o) {
          s.co[h.mon] -= 1;
          const x = s.xu;
          R.removeItem(s, { do: s.do.indexOf(o) });
          la(`${ma} cất món được tặng không ra Sickle`, s.xu === x);
        }
      }
    }
    la('mở lại được', !!R.moTrai(JSON.parse(JSON.stringify(s))));
  }
  la('mười hai tuần mười hai món', mon.size === 12, [...mon].join());
  s.co.duhe = 0;
  s.xu = 9999;
  la('không mua được món mùa', R.buyItem(s, 'duhe', { i: -12, j: 5, r: 0 }) === null);
  const g = sao(s);
  R.denGio(g, T0 + 84 * D);
  const k0 = sao(g);
  R.hoiNay(g);
  g.hoi.bo = (g.hoi.bo + 1) % SO_BO || 1;
  if (g.hoi.bo !== boHoi(g.hoi.tuan))
    la('chọn bộ giỏ khác tuần thì bị giữ', kiem(k0, g, T0 + 84 * D, T0 + 84 * D + 6e4).loi.includes('hoi'));
}
{
  /* trại cũ đang dở hội của tuần này, chưa có ô bo: giữ bộ một tới hết tuần, sang tuần mới đổi */
  const s = R.newGame(3);
  s.story = R.MO_DAN.hoi;
  s.phep.hoc = true;
  s.order = R.EXTRA[0];
  R.vaoNhipThat(s, T0);
  const tuan = Math.floor((s.that.ngay - 2) / 7);
  s.hoi = { tuan, buoc: 2, ngay: s.that.ngay, hom: 1, xong: 3 };
  const h = R.hoiNay(s);
  la(
    'đang dở hội thì không nhảy giỏ',
    h.bo === 0 && h.buoc === 2 && h.say === R.HOI[R.vuCua(s)].gio[2][1] && h.mon === R.HOI[R.vuCua(s)].mon,
  );
  const a = sao(s);
  la('bản cũ máy chủ cho qua', kiem(a, sao(s), T0, T0 + 6e4).ok);
  R.denGio(s, T0 + 7 * D);
  la('tuần sau sang bộ mới', R.hoiNay(s).bo === boHoi(tuan + 1) && s.hoi.xong === 3);
}
{
  const s = R.newGame(3);
  s.story = R.MO_DAN.hoi;
  s.phep.hoc = true;
  for (const k in s.bag) s.bag[k] = 99;
  let n = 0;
  for (let d = 0; d < 4; d++) {
    lamHet(s);
    while (R.giaoGio(s)) {
      n++;
      lamHet(s);
    }
    s.day += 1;
  }
  la('nhịp nhanh đủ năm giỏ trong bốn ngày', n >= 5, n);
  const B = new Set();
  for (let d = 1; d <= 48; d += 4) {
    s.day = d;
    const h = R.hoiNay(s);
    B.add(h.ten ?? h.vi);
  }
  la('nhịp nhanh ba năm trại đủ mười hai bộ', B.size === 12, B.size);
}
if (process.argv[2] === 'luat') {
  console.log(loi.length ? loi.join('\n') : 'sạch');
  process.exit(loi.length ? 1 : 0);
}
const { DIA, RA, moTrinhDuyet, song } = await import('./trinhduyet.mjs');
const b = await moTrinhDuyet();
await song(
  [
    [0, 'dt', 390, 844, 1],
    [1, 'pc', 1280, 720, 2],
    [2, 'ngang', 844, 390, 1],
    [3, 'dt', 390, 844, 0],
    [0, 'hep', 320, 568, 2],
  ],
  2,
  async ([m, ten, w, h, bo]) => {
    const p = await b.newPage({ viewport: { width: w, height: h }, hasTouch: w < 900 }),
      k = `${m}-${ten}`;
    p.on('pageerror', (e) => loi.push(k + String(e.stack).slice(0, 300)));
    p.on('console', (q) => {
      if (q.type() === 'error' || /chưa tải/.test(q.text())) loi.push(k + q.text().slice(0, 200));
    });
    await p.goto(DIA + '?cap=5');
    await p.waitForFunction('window.trai?.S && document.querySelector("#boot").classList.contains("gone")', null, {
      timeout: 30000,
    });
    await p.evaluate(
      ([q, bo]) => {
        const { S, R } = trai;
        S.gap = true;
        S.mo = true;
        S.story = R.STORY.length;
        S.stage = 5;
        for (const x in S.kim) S.kim[x] = 0;
        S.order = { ...R.EXTRA[0], need: { banhbi: 60 } };
        S.stats.harvests = 9;
        S.cho = null;
        R.doCho(S);
        for (const x in S.bag) S.bag[x] = 30;
        R.jumpToSeason(S, q);
        R.hoiNay(S);
        S.hoi.bo = bo;
        S.hoi.buoc = 2;
        S.dem ??= {};
        const v = R.hoiNay(S).viec;
        if (v) S.dem[v[0]] = (S.dem[v[0]] ?? 0) + v[1];
      },
      [m, bo],
    );
    await p.evaluate('trai.dayDu');
    await p.waitForTimeout(900);
    la(`${k} chấm đỏ ở lịch`, await p.locator('#date.coHoi').count());
    await p.click('#date');
    await p.waitForTimeout(500);
    await p.screenshot({ path: `${RA}hoi-${k}.png` });
    await p.locator('[data-hoi]').scrollIntoViewIfNeeded();
    await p.click('[data-hoi]');
    await p.waitForTimeout(300);
    await p.evaluate(() => {
      trai.S.hoi.buoc = 4;
      trai.S.hoi.hom = 0;
      const b = document.querySelector('#sheet');
      if (b.open) b.close(); /* giao xong bảng ở lại */
    });
    await p.click('#date');
    await p.waitForTimeout(400);
    await p.locator('[data-hoi]').scrollIntoViewIfNeeded();
    await p.screenshot({ path: `${RA}hoi-cuoi-${k}.png` });
    await p.click('[data-hoi]');
    await p.waitForTimeout(3000);
    await p.screenshot({ path: `${RA}hoi-mon-${k}.png` });
    la(
      `${k} món mùa chưa dựng`,
      await p.evaluate(
        ([q, bo]) => {
          const { S, R } = trai,
            k = R.gioNay(S).mon;
          return S.hoi.bo === bo && R.vuCua(S) === q && S.do.some((o) => o.k === k && o.cu);
        },
        [m, bo],
      ),
    );
    await p.evaluate(() => {
      trai.S.t = 0.86;
    });
    await p.waitForTimeout(700);
    await p.screenshot({ path: `${RA}hoi-dem-${k}.png` });
    await p.close();
  },
);
await b.close();
console.log(loi.length ? loi.join('\n') : 'sạch');
process.exit(loi.length ? 1 : 0);
