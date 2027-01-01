// node sualat4.mjs luat | dt | pc | hep | ngang : các lỗi nhỏ đợt 2027-01 (Góp hết hỏi lại, đầu bảng, chòm sao, thẻ giờ
// gộp, chữ nổi gộp, câu giờ chờ, thế kẹt Chiếm Thành).
import { DIA, RA, moTrinhDuyet, moGame, dungMay } from './trinhduyet.mjs';
import * as R from '../src/rules.js';
import { gomCum } from '../src/demgio.js';
let hong = 0;
const la = (ten, ok, them = '') => {
    if (!ok) hong++;
    console.log(ok ? 'được ' : 'HỎNG ', ten, ok ? '' : them);
  },
  may = process.argv[2] ?? 'luat';
if (may === 'luat') {
  const E = (await import('./maytro.mjs')).chiemThanh().E,
    ket = [];
  let pha = 0;
  for (let m = 1; m <= 20; m++) {
    const s = E.createGameState(m, { variant: 0 });
    for (let t = 0; t < 30 * 420 && s.status === 'playing'; t++) {
      E.stepGame(s, 1 / 30);
      s.events.length = 0;
    }
    if (s.status === 'playing') ket.push(`${m}(${s.towers.map((x) => `${x.owner[0]}${x.troops}`).join(' ')})`);
    pha += s.giaiKet ?? 0;
  }
  la(
    `Chiếm Thành: đứng yên 20 màn đầu, không màn nào kẹt mãi (luật phá kẹt nổ ${pha} lần)`,
    !ket.length && pha > 0,
    ket.join('; '),
  );
  la('lời nhờ đèn không còn gắn với giờ trong ngày', !/sắp tối/.test(R.STORY.find((q) => q.id === 'den').say));
  const o2 = (i) => [(i % 4) * 2.92, Math.floor(i / 4) * 2.92],
    L = [0, 1, 2, 3, 4, 5]
      .map((i) => ({ k: `luong${i}`, noi: 'luong', i, mon: 'lua', con: 200 - i * 2 }))
      .concat({ k: 'bo', noi: 'bo', con: 10 }, { k: 'luong11', noi: 'luong', i: 11, mon: 'dau', con: 50 }),
    G = gomCum(L, (i) => (i === 11 ? [30, 30] : o2(i)));
  la(
    'thẻ giờ: sáu luống liền nhau thành một thẻ, lấy giờ sớm nhất; luống lẻ và con bò giữ nguyên',
    G.length === 3 &&
      G.find((q) => q.so)?.so === 6 &&
      G.find((q) => q.so).con === 190 &&
      !G.find((q) => q.k === 'luong11').so,
    JSON.stringify(G),
  );
  process.exit(hong ? 1 : 0);
}
const CO = { dt: [390, 844], pc: [1280, 800], hep: [320, 568], ngang: [844, 390] }[may],
  b = await moTrinhDuyet();
const { page: p, loi, dong } = await moGame(b, { w: CO[0], h: CO[1], q: '?cap=30&canh=0' }),
  chup = (n) => p.screenshot({ path: `${RA}sualat4-${may}-${n}.png` });
await p.evaluate(() => {
  const { S, R } = trai;
  S.gap = true;
  S.mo = true;
  S.phep.hoc = true;
  S.story = R.STORY.length;
  S.stage = 5;
  for (const x in S.kim) S.kim[x] = 0;
  S.order = { ...R.EXTRA[0], need: { banh: 99 } };
  S.weather = S.next = 'nang';
  S.t = 0.3;
  S.plots.forEach((q) => Object.assign(q, { crop: 'bi', g: 0.3, wet: 1, soil: 3, last: null }));
  trai.applyStage(false);
  trai.bay();
});
/* số trên nút hạt */
await p.waitForSelector('[data-seed=bi] i svg');
la(
  'nút hạt có hình giỏ và nhãn đọc',
  await p.evaluate(() => /trong kho có \d+/.test(document.querySelector('[data-seed=bi]').textContent)),
);
/* thẻ giờ gộp khi thu nhỏ hết cỡ */
await p.evaluate(() => {
  trai.view.zoom = 0.72;
});
await p.waitForTimeout(1500);
await chup('the');
{
  const t = await p.evaluate(() => [...document.querySelectorAll('.gioNho:not([hidden])')].map((e) => e.textContent));
  la(
    'thu nhỏ hết cỡ: các luống liền nhau chung thẻ',
    t.some((q) => /^\d+ luống, sớm nhất /.test(q)) && t.length <= 4,
    t.join(' | '),
  );
}
await p.evaluate(() => {
  trai.view.zoom = 1;
});
await p.waitForTimeout(800);
la(
  'phóng lại thì mỗi luống một thẻ như cũ',
  await p.evaluate(
    () => ![...document.querySelectorAll('.gioNho:not([hidden])')].some((e) => /sớm nhất/.test(e.textContent)),
  ),
);
/* câu giờ chờ */
await p.evaluate(() => {
  trai.S.cuoi = undefined;
});
await p.click('#dangCho');
await p.waitForSelector('#bangCho .phu');
await p.waitForTimeout(400);
await chup('cho');
{
  const t = await p.textContent('#bangCho .phu');
  la(
    'lời giờ chờ nói cả nhà đỡ một tay, không doạ mất',
    !/còn một nửa, tới khi mở đủ/.test(t) && (!(await p.evaluate(() => trai.R.choNhanh(trai.S))) || /rảnh tay/.test(t)),
    t,
  );
}
await p.click('#sheetBody .x');
/* góp sạp: Góp hết hỏi lại, Thôi thì không mất gì */
await p.evaluate(() => {
  const { S, R } = trai;
  for (const k in S.bag) S.bag[k] = 0;
  S.bag.bi = 120;
  trai.lamViec('hoi');
});
await p.waitForSelector('[data-sap="bi,het"]', { timeout: 8000 });
await p.click('[data-sap="bi,het"]');
await p.waitForTimeout(300);
await p.evaluate(() => document.querySelector('.hoiGop').scrollIntoView({ block: 'center' }));
await p.waitForTimeout(200);
await chup('gop');
{
  const t = await p.textContent('.hoiGop'),
    s = await p.evaluate(() => [
      trai.S.bag.bi,
      [...document.querySelectorAll('.hoiGop button')].map((e) => e.getBoundingClientRect().height),
    ]);
  la(
    'Góp hết hỏi lại, nói rõ số món và tên món, chưa lấy gì',
    /Góp 1[12]\d bí đỏ vào sạp\?/.test(t) && s[0] === 120 && s[1].every((h) => h >= 44),
    `${t} ${s}`,
  );
}
await p.click('.hoiGop [data-thoi]');
la(
  'Thôi thì dòng trở lại, kho còn nguyên',
  await p.evaluate(
    () =>
      !document.querySelector('.hoiGop') && trai.S.bag.bi === 120 && !!document.querySelector('[data-sap="bi,het"]'),
  ),
);
await p.click('[data-sap="bi,10"]');
la('còn quà thì Góp 10 góp ngay', await p.evaluate(() => trai.S.bag.bi === 110));
await p.evaluate(() => {
  const { S } = trai;
  S.hoi.moc = 5;
  S.hoi.sap = 200;
  S.bag.bi = 30;
  document.querySelector('#sheetBody .x').click();
  trai.lamViec('hoi');
});
await p.waitForSelector('[data-sap="bi,10"]');
await p.click('[data-sap="bi,10"]');
await p.waitForTimeout(300);
{
  const t = await p.textContent('.hoiGop');
  la(
    'hết quà thì phải xác nhận mới nhận',
    /Sạp hết quà rồi\. Vẫn góp 10 bí đỏ chứ\?/.test(t) && (await p.evaluate(() => trai.S.bag.bi === 30)),
    t,
  );
}
await p.click('.hoiGop [data-co]');
la('xác nhận thì mới góp', await p.evaluate(() => trai.S.bag.bi === 20));
await p.click('#sheetBody .x');
/* đầu bảng: kéo xuống thì nút đóng nằm trên dải giấy liền */
await p.evaluate(() => trai.xemCup());
await p.waitForSelector('#sheetBody .cup .row');
await p.waitForTimeout(900);
await p.evaluate(() => {
  document.querySelector('#sheet').scrollTop += 300;
});
await p.waitForTimeout(300);
await chup('cup');
la(
  'kéo bảng Cúp Nhà thì có đầu bảng che kín dưới nút đóng',
  await p.evaluate(() => {
    const s = document.querySelector('#sheet'),
      d = getComputedStyle(s, '::before');
    return s.classList.contains('cuon') && d.position === 'sticky' && parseFloat(d.height) >= 56;
  }),
);
await p.click('#sheetBody .x');
/* chữ nổi: hai luống cùng được giúp chỉ một dòng */
await p.evaluate(() => {
  const { S, R } = trai;
  S.story = R.CHUONG1;
  S.order = { ...R.STORY[R.CHUONG1] };
  S.that = { ngay: Math.floor(Date.now() / 864e5), lech: 0 };
  S.plots.forEach((q, i) =>
    Object.assign(q, { crop: i < 2 ? 'bi' : null, g: i < 2 ? 0.3 : 0, giup: i < 2 ? 1 : undefined }),
  );
  document.querySelector('#hint').classList.remove('on');
  trai.bay();
});
await p.waitForTimeout(700);
await p.evaluate(() => trai.baoGiupThu(['luong0', 'luong1'], ['bí đỏ']));
await p.waitForTimeout(700);
await chup('noi');
{
  const t = await p.evaluate(() =>
    [...document.querySelectorAll('.num')]
      .map((e) => {
        const r = e.getBoundingClientRect();
        return [e.textContent, r.left, r.right];
      })
      .filter((q) => /cả nhà giúp/.test(q[0])),
  );
  la(
    'hai luống chung một dòng "2 luống bí đỏ, giờ, cả nhà giúp", không tràn',
    t.length === 1 && /^2 luống bí đỏ, [\d:g]+cả nhà giúp$/.test(t[0][0]) && t[0][1] >= 0 && t[0][2] <= CO[0] + 1,
    JSON.stringify(t),
  );
}
/* chòm sao: chưa đặt kính thì Sổ trại đưa tới khay Xây */
await p.evaluate(() => {
  const { S, R } = trai;
  S.story = R.STORY.length;
  S.that = undefined;
  S.order = { ...R.EXTRA[0], need: { banh: 99 } };
  S.do = S.do.filter((o) => o.k !== 'kinhthienvan');
  S.co.kinhthienvan = 1;
  document.querySelector('#trai').hidden = false;
});
await p.waitForTimeout(3000);
await p.evaluate(() => {
  trai.soTrai.mo('duong');
});
await p.waitForTimeout(500);
if (!(await p.$('[data-di="chom:"]')))
  for (const t of await p.$$('#sheetBody [role=tab]')) {
    await t.click();
    await p.waitForTimeout(300);
    if (await p.$('[data-di="chom:"]')) break;
  }
{
  const t = await p.textContent('[data-di="chom:"]');
  la('hàng chòm sao nói kính còn trong khay', /chưa đặt ra sân/.test(t) && /Đặt/.test(t), t);
}
await p.click('[data-di="chom:"]');
await p.waitForTimeout(1200);
await chup('kinh');
la(
  'bấm là vào Xây, cầm sẵn kính thiên văn',
  await p.evaluate(
    () => document.body.classList.contains('xay') && /chòm sao/.test(document.querySelector('#tay').textContent),
  ),
);
if (loi.length) {
  hong++;
  console.log(loi);
}
await dong();
await b.close();
console.log(hong ? `${hong} chỗ sai` : 'sạch');
process.exit(hong ? 1 : 0);
