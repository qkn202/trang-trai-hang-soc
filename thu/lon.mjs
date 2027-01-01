// node lon.mjs [dt|pc] : chơi thật phần dài hạn bằng ngón tay: thiệp cấp, biển mở đất, xén len, đan áo, góp hàng, gọi
// và đãi thợ, xong chặng, xe hàng, trận thứ Bảy, đặt món cap. Chạy ở bản thử (ngày trong trại).
import { moTrinhDuyet, DIA, RA } from './trinhduyet.mjs';
const loi = [],
  la = (t, ok, them = '') => {
    if (!ok) loi.push(`${t} ${them}`);
  },
  dt = process.argv[2] !== 'pc',
  [w, h] = dt ? [390, 844] : [1280, 800],
  b = await moTrinhDuyet(),
  p = await b.newPage({ viewport: { width: w, height: h }, hasTouch: dt });
let so = 0;
p.on('pageerror', (e) => loi.push(String(e.stack).slice(0, 400)));
p.on('console', (q) => {
  if (q.type() === 'error' || /chưa tải/.test(q.text())) loi.push(q.text().slice(0, 200));
});
const T0 = Date.now(),
  lam = (f, a) => p.evaluate(f, a),
  chup = (t) => p.screenshot({ path: `${RA}lon-${dt ? 'dt' : 'pc'}-${++so}-${t}.jpg`, type: 'jpeg', quality: 85 }),
  cho = (dk, ten, ms = 9000) =>
    p.waitForFunction(dk, null, { timeout: ms }).then(
      () => true,
      () => {
        loi.push(`không thấy: ${ten}`);
        return false;
      },
    ),
  dong = async () => {
    await p.click('#sheetBody .x').catch(() => {});
    await p.waitForTimeout(250);
  };
const pin = async (ten) => {
  const e = p.locator(`.pin[aria-label="${ten}"]`);
  const co = await e.waitFor({ state: 'visible', timeout: 7000 }).then(
    () => true,
    () => false,
  );
  la('bong bóng', co, ten);
  if (co) await e.dispatchEvent('click');
  return co;
};
await p.goto(`${DIA}?cap=5`);
await p.waitForFunction('window.trai?.S && document.querySelector("#boot").classList.contains("gone")', null, {
  timeout: 30000,
});
await lam(() => {
  const { S, R } = trai;
  S.gap = S.mo = S.mill = true;
  S.story = 12;
  S.stage = 5;
  for (const x in S.kim) S.kim[x] = 0;
  S.order = { ...R.STORY[12], need: { banhbi: 90 } };
  S.stats.harvests = 9;
  S.cho = null;
  S.vat = { ngay: S.day, nghe: [], vong: [] };
  S.t = 0.3;
  S.weather = 'nang';
  S.xu = 200_000;
  for (const k in S.bag) S.bag[k] = 0;
  S.dem = { don: 170, lua: 60, dau: 20 };
  delete S.capNhan;
  R.dungCup(S);
  trai.applyStage(false);
});
await p.waitForTimeout(700);
if (await lam(() => document.body.classList.contains('canh'))) {
  await p.click('#qua');
  await p.waitForFunction('!document.body.classList.contains("canh")', null, { timeout: 15000 });
}
await cho(() => document.querySelector('#trai.qua'), 'huy hiệu mời nhận quà', 12000);
await p.waitForTimeout(1500);
await chup('huy-hieu');
la('không tự mở thiệp', !(await lam(() => document.querySelector('#sheet').open)));
await p.click('#trai');
await cho(
  () => document.querySelector('#sheet').open && document.querySelector('.quaCap'),
  'thiệp sổ trại lần đầu',
  12000,
);
await p.waitForTimeout(700);
await chup('thiep');
const cap = await lam(() => trai.K.capTrai(trai.S));
la('đủ cấp mở bãi ao', cap >= 10, cap);
la('đã nhận quà', await lam(() => trai.S.capNhan === trai.K.capTrai(trai.S) && trai.S.co.raotrang === 4));
await p.click('#sheetBody .go');
await p.waitForTimeout(400);
la('mở sang sổ trại', (await p.locator('.dt').count()) >= 8);
await dong();
/* mở bãi ven ao từ sổ trại, đồi cừu cũng vậy */
for (const [k, ten] of [
  ['ao', 'Bãi ven ao'],
  ['doi', 'Đồi cừu'],
]) {
  await p.click('#trai');
  await p.waitForTimeout(300);
  await p.locator('.theSo [data-the=dat]').click();
  await p.locator('.dt', { hasText: ten }).click();
  await p.waitForTimeout(500);
  if (k === 'ao') await chup('to-dat');
  const xu = await lam(() => trai.S.xu);
  await p.locator('.go.wide').click();
  await p.waitForTimeout(450);
  await p.click('#traCo');
  /* từ 1.000 Sickle trở lên game hỏi lại */
  await p.waitForTimeout(1900);
  await chup(`phat-quang-${k}`);
  await cho(() => !trai.view.film, 'máy quay trở về', 15000);
  la('trả đúng tiền', xu - (await lam(() => trai.S.xu)) === (await lam((k) => trai.K.DAT_MO[k].xu, k)), k);
  la('đã mở', await lam((k) => trai.S.khu.includes(k), k), k);
}
/* cừu: đang trọc hay đầy lông thì chạm vẫn đáp */
await lam(() => {
  trai.S.cuu = { an: 0, len: 2 };
  trai.bay();
});
if (await pin('Xén len')) {
  await p.waitForTimeout(500);
  la('được hai cuộn len', await lam(() => trai.S.bag.len === 2));
}
await lam(() => {
  trai.S.bag.lua = 5;
});
const c = await lam(() => {
  const q = trai.datMoi.tamCuu();
  trai.view.pan.set(q[0], 0, q[2]);
  return 1;
});
await p.waitForTimeout(700);
if (c) {
  const [x, y] = await lam(() => {
    const q = trai.datMoi.tamCuu();
    return trai.toScreen(q[0], 0.5, q[2]);
  });
  await p.mouse.click(x, y);
  await p.waitForTimeout(300);
  la(
    'cừu ăn lúa',
    await lam(() => trai.S.cuu.an > 0 && trai.S.bag.lua === 3),
    JSON.stringify(await lam(() => [trai.S.cuu, trai.S.bag.lua])),
  );
  await chup('cuu');
}
/* ghế đan */
await lam(() => {
  trai.S.bag.len = 3;
  const o = trai.S.do.find((q) => q.k === 'que'),
    [x, z] = trai.R.center(trai.R.ITEMS.que, o);
  trai.view.pan.set(x, 0, z);
});
await p.waitForTimeout(700);
{
  const [x, y] = await lam(() => {
    const o = trai.S.do.find((q) => q.k === 'que'),
      [a, c] = trai.R.center(trai.R.ITEMS.que, o);
    return trai.toScreen(a, 0.6, c);
  });
  await p.mouse.click(x, y);
  await p.waitForTimeout(450);
  la('mở ghế đan', await p.locator('h2', { hasText: 'Ghế đan' }).count());
  await chup('que');
  await p.click('.row.cong .go');
  await p.waitForTimeout(300);
  la('que đang đan', await lam(() => trai.S.que?.kind === 'aolen' && trai.S.bag.len === 0));
  await lam(() => {
    trai.S.que.p = 0.999;
  });
  if (await pin('Lấy áo len')) {
    await p.waitForTimeout(300);
    la('có áo len', await lam(() => trai.S.bag.aolen >= 1));
  }
}
/* món lớn: góp, gọi thợ, đãi ăn, xong chặng */
await lam(() => {
  trai.S.cu = { ten: 'Thử', cap: 30 };
  trai.S.capNhan = 999;
  trai.S.xu = 400_000;
  for (const k in trai.S.bag) trai.S.bag[k] = 70;
});
await p.click('#trai');
await p.waitForTimeout(300);
await p.locator('.theSo [data-the=dat]').click();
await p.locator('.dt', { hasText: 'Guồng nước' }).first().click();
await p.waitForTimeout(350);
while (await p.locator('[data-gop]:not([disabled])').count()) {
  await p.locator('[data-gop]:not([disabled])').first().click();
  await p.waitForTimeout(150);
}
await chup('gop-du');
la('đủ hàng', await lam(() => !Object.keys(trai.K.thieu(trai.S, 'guong')).length));
await p.locator('[data-tho]').click();
await p.waitForTimeout(450);
await p.click('#traCo');
await p.waitForTimeout(2300);
await chup('khoi-cong');
la('thợ nhận việc', await lam(() => trai.S.tho?.k === 'guong'));
await cho(() => !trai.view.film, 'máy quay trở về sau khởi công', 12000);
await p.click('#trai');
await p.waitForTimeout(300);
await p.locator('.theSo [data-the=dat]').click();
await p.locator('.dt', { hasText: 'Guồng nước' }).first().click();
await p.waitForTimeout(300);
const den = await lam(() => trai.S.tho.den);
await p.locator('[data-an]').click();
await p.waitForTimeout(200);
la('đãi ăn thì sớm bốn giờ', den - (await lam(() => trai.S.tho.den)) === 4 * 36e5);
la('mỗi ngày một bữa', await p.locator('[data-an]').isDisabled());
await dong();
await lam(() => {
  trai.S.tho.den = 0;
});
await cho(() => trai.R.bacLon(trai.S, 'guong') === 1, 'thợ xong chặng một', 12000);
await p.waitForTimeout(1600);
await chup('xong');
await cho(() => !trai.view.film, 'máy quay trở về sau khi xong', 12000);
/* cuối tuần: xe hàng và trận đấu */
await lam(() => {
  const { S, K, R } = trai;
  S.lon.sanbong = { bac: 3 };
  R.datGan(S, 'sanbong', [-6, 8]);
  while (K.thu(S) !== 6) S.day++;
  S.t = 0.3;
  S.weather = 'nang';
  S.vat.ngay = S.day;
  trai.bay();
});
if (await pin('Xe hàng Hẻm Xéo')) {
  await p.waitForTimeout(1000);
  await chup('xe-hang');
  la('ba món', (await p.locator('[data-mua]').count()) === 3);
  const xu = await lam(() => trai.S.xu);
  await p.locator('[data-mua]').first().click();
  await p.waitForTimeout(450);
  await p.click('#traCo');
  /* xe hàng từ 1.500 Sickle: hỏi lại */
  await p.waitForTimeout(250);
  la('mua được', await lam((x) => trai.S.xu < x && Object.keys(trai.S.hang).length === 1, xu));
  la('một tuần một cái', await p.locator('[data-mua]').first().isDisabled());
  await dong();
  await p.waitForTimeout(800);
}
if (await pin('Trận Quidditch')) {
  await cho(() => !document.querySelector('#tran').hidden, 'bảng điểm', 12000);
  await p.waitForTimeout(3500);
  await chup('tran');
  await p.click('#tran button');
  await cho(() => document.querySelector('#tran').hidden && !trai.view.film, 'trận kết thúc khi bỏ qua', 20000);
  la('mỗi tuần một trận', await lam(() => !trai.K.coTran(trai.S)));
  /* hết trận có bảng chọn một trong ba món quà */
  if (
    await cho(
      () =>
        document.querySelector('#sheet').open &&
        /Hết trận/.test(document.querySelector('#sheetBody h2')?.textContent ?? ''),
      'bảng quà hết trận',
      9000,
    )
  ) {
    await p.locator('#sheetBody .theQua').first().click();
    await p.waitForTimeout(600);
    if (await lam(() => document.querySelector('#sheet').open)) await dong();
  }
}
/* khay Xây: món theo cấp, món mua ở xe hàng */
await p.click('#xay').catch(() => loi.push('không thấy nút Xây'));
await p.waitForTimeout(500);
const mon = await p.locator('.mon').allInnerTexts();
la(
  'khay có rào trắng và món xe hàng',
  mon.some((t) => /Rào trắng/.test(t)),
  mon.length,
);
await chup('khay');
await p.evaluate(() => document.querySelector('#xongXay')?.click());
await p.waitForTimeout(400);
{
  const s = await lam(() => JSON.stringify(trai.S));
  const R = await import('../src/rules.js'),
    q = R.moTrai(JSON.parse(s));
  la('mở lại bản lưu', !!q && q.khu.length === 2 && q.lon.guong.bac === 1 && !!q.que && q.xu === JSON.parse(s).xu);
}
await b.close();
console.log(
  loi.length ? loi.join('\n').slice(0, 2500) : `sạch, ${so} ảnh, ${((Date.now() - T0) / 1000).toFixed(0)} giây`,
);
process.exit(loi.length ? 1 : 0);
