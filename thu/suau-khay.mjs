// node suau-khay.mjs [luat] : sân kín thì vạc, bãi cừu, ghế đan nằm trong khay Xây chứ không mất; dọn chỗ rồi đặt ra và
// nấu được. Không có chữ "luat" thì thử thêm trên trang thật.
import * as R from '../src/rules.js';
import * as K from '../src/cap.js';
import { I0, I1, J0, J1 } from '../src/dat.js';
let hong = 0;
const la = (t, d, x = '') => {
  hong += !d;
  console.log(`${d ? 'đạt ' : 'SAI '} ${t} ${x}`);
};
const toi = (s, n) => {
  while (s.story < n) {
    for (const [k, q] of Object.entries(s.order.need ?? {})) s.bag[k] = Math.max(s.bag[k], q);
    if (s.order.viec) s.viec = s.order.viec[1];
    R.deliver(s);
  }
};
const kin = (s) => {
    s.xu = 1e7;
    let n = 0;
    for (let j = J0; j <= J1; j++)
      for (let i = I0; i <= I1; i++) if (R.canPut(s, 'da', { i, j, r: 0 }) && R.buyItem(s, 'da', { i, j, r: 0 })) n++;
    return n;
  },
  co = (s, k) => [s.do.filter((o) => o.k === k).length, R.stock(s, k)].join();
const don = (s, k, at) => {
    const { w, d } = R.ITEMS[k];
    for (let i = at.i; i < at.i + w; i++)
      for (let j = at.j; j < at.j + d; j++) {
        const q = s.do.findIndex((o) => o.k === 'da' && o.i === i && o.j === j);
        if (q >= 0) R.removeItem(s, { do: q });
      }
  },
  oDa = (s, k) => {
    const { w, d } = R.ITEMS[k],
      D = new Set(s.do.filter((o) => o.k === 'da').map((o) => `${o.i},${o.j}`));
    return s.do.find(
      (o) =>
        o.k === 'da' &&
        Array.from({ length: w * d }, (_, q) => `${o.i + (q % w)},${o.j + Math.floor(q / w)}`).every((x) => D.has(x)),
    );
  };
const denVac = R.STORY.findIndex((o) => o.vac) - 1; // giao xong việc trước đó thì vạc tới
{
  const s = R.newGame(7);
  toi(s, denVac);
  kin(s);
  toi(s, denVac + 1);
  la('sân kín: vạc nằm trong khay', co(s, 'vac') === '0,1', co(s, 'vac'));
  toi(s, denVac + 2);
  const m = R.moTrai(structuredClone(s));
  la('mở lại trại không đẻ thêm vạc', co(m, 'vac') === '0,1', co(m, 'vac'));
  const o = oDa(s, 'vac');
  don(s, 'vac', o);
  const n = R.moTrai(structuredClone(s));
  la('vẫn một cái sau khi có chỗ', n.do.filter((q) => q.k === 'vac').length + R.stock(n, 'vac') === 1);
  const xu = s.xu;
  la(
    'đặt từ khay không mất tiền',
    !!R.buyItem(s, 'vac', { i: o.i, j: o.j, r: 0 }) && s.xu === xu && co(s, 'vac') === '1,0',
    co(s, 'vac'),
  );
  s.story = Math.max(s.story, R.MO.keo);
  for (const k in s.bag) s.bag[k] = 40;
  la('nấu được', R.bake(s, 'keo') !== false && s.vac.kind === 'keo');
  la(
    'còn chỗ thì vạc lên sân như cũ',
    (() => {
      const t = R.newGame(7);
      toi(t, denVac + 1);
      return co(t, 'vac') === '1,0';
    })(),
  );
}
{
  const s = R.newGame(9);
  toi(s, R.STORY.length);
  s.capGiu = 40;
  s.cu = { ...(s.cu ?? {}), cap: 40 };
  kin(s);
  s.khu = [...(s.khu ?? []), 'doi'];
  /* đất mới còn trống thì cũng lát kín */
  kin(s);
  s.khu = s.khu.filter((k) => k !== 'doi');
  s.xu = 1e7;
  const mo = K.moDat(s, 'doi');
  la(
    'mở đồi cừu lúc kín sân: bãi cừu và ghế đan trong khay',
    mo && co(s, 'chuongcuu') === '0,1' && co(s, 'que') === '0,1',
    `${mo} ${co(s, 'chuongcuu')} ${co(s, 'que')}`,
  );
  const m = R.moTrai(structuredClone(s));
  la('mở lại không đẻ thêm', co(m, 'chuongcuu') === '0,1' && co(m, 'que') === '0,1');
  for (const k of ['chuongcuu', 'que']) {
    const o = oDa(s, k);
    if (o) don(s, k, o);
    la(`đặt ${k} từ khay`, !!o && !!R.buyItem(s, k, { i: o.i, j: o.j, r: 0 }) && co(s, k) === '1,0');
  }
}
if (!process.argv.includes('luat')) {
  const { moTrinhDuyet, moGame } = await import('./trinhduyet.mjs');
  const s = R.newGame(7);
  s.gap = true;
  toi(s, denVac);
  kin(s);
  toi(s, denVac + 1);
  s.xu = 900;
  const o = oDa(s, 'vac');
  const b = await moTrinhDuyet();
  for (const [w, h] of [
    [390, 844],
    [1366, 768],
  ]) {
    const { page: p, loi, dong } = await moGame(b, { w, h, nap: JSON.stringify(s) });
    const chu = await p.evaluate(() => {
      const L = [];
      for (let i = 0; i < 60; i++) {
        trai.step(10);
        const t = document.querySelector('#hint').textContent;
        if (/cái vạc/.test(t)) return t;
        L.push(t);
      }
      return [...new Set(L)].join('|');
    });
    la(`${w}: có lời nhắc`, chu.startsWith('Sân hết chỗ, cái vạc nằm trong khay Xây'), chu);
    la(`${w}: nút Xây nhấp nháy`, await p.evaluate(() => document.querySelector('#xay').classList.contains('goi')));
    await p.evaluate(() => trai.dayDu);
    await p.click('#xay');
    await p.waitForTimeout(500);
    la(
      `${w}: thẻ vạc đứng đầu khay`,
      await p.evaluate(
        () =>
          document.querySelector('#khay .mon')?.dataset.mon === 'vac' &&
          document.querySelector('#khay .mon img').naturalWidth > 0,
      ),
    );
    await p.evaluate(({ i, j }) => {
      const S = trai.S,
        { R } = trai;
      for (let a = 0; a < 2; a++)
        for (let b = 0; b < 2; b++) {
          const q = S.do.findIndex((x) => x.k === 'da' && x.i === i + a && x.j === j + b);
          if (q >= 0) R.removeItem(S, { do: q });
        }
      trai.bay();
    }, o);
    await p.click('#khay [data-mon=vac]');
    await p.waitForTimeout(700);
    await p.evaluate(() => trai.step(30));
    await p.click('#tay [data-v=dat]');
    await p.evaluate(() => trai.step(5));
    la(
      `${w}: đặt xong vạc đứng trên sân, khay hết thẻ`,
      await p.evaluate(
        () =>
          trai.S.do.filter((x) => x.k === 'vac').length === 1 &&
          !trai.S.co.vac &&
          !document.querySelector('#khay [data-mon=vac]'),
      ),
    );
    la(
      `${w}: mở được bảng vạc`,
      await p.evaluate(() => {
        trai.xay.on && trai.xay.xong();
        trai.moLo('vac');
        return /Vạc của Hermione/.test(document.querySelector('#sheetBody').innerText);
      }),
    );
    la(`${w}: không lỗi`, !loi.filter((x) => !/404/.test(x)).length, loi.join());
    await dong();
  }
  await b.close();
}
console.log(hong ? `HỎNG ${hong} chỗ` : 'đạt hết');
process.exit(hong ? 1 : 0);
