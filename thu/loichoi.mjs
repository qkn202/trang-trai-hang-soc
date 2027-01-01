// node loichoi.mjs : các lỗi lối chơi từ lượt chấm vòng hai, thử bằng chạm thật. Chạm mặt người nhờ không được giao mất
// hàng; ai cũng cảm ơn bằng giọng mình; Cúc đói thì không khuyên sai; cầm phân vẫn xoa được mầm; rải rào không tự
// buông; ảnh không ghi tên người đang trú mưa.
import { moTrinhDuyet, moGame, RA } from './trinhduyet.mjs';
import { LOI_CAM_ON } from '../src/loicamon.js';
const b = await moTrinhDuyet();
let hong = 0;
const dung = (d, t, x = '') => {
  if (!d) hong++;
  console.log(d ? 'được' : 'HỎNG', t, d ? '' : JSON.stringify(x));
};
const NGUOI = [
  'molly',
  'arthur',
  'ron',
  'ginny',
  'fred',
  'george',
  'percy',
  'charlie',
  'bill',
  'harry',
  'hermione',
  'luna',
  'hagrid',
];
{
  const c = Object.values(LOI_CAM_ON).flat();
  dung(
    NGUOI.every((n) => LOI_CAM_ON[n]?.length >= 4) && new Set(c).size === c.length,
    'mỗi người từ bốn câu cảm ơn, không câu nào trùng',
  );
  dung(
    !['ron', 'ginny', 'hermione', 'harry', 'luna', 'fred', 'george', 'neville', 'percy', 'charlie', 'bill'].some((n) =>
      LOI_CAM_ON[n].some((l) => /\bcháu\b/.test(l)),
    ),
    'chỉ người lớn mới gọi là cháu',
  );
}
const { page: p, loi, dong } = await moGame(b, { w: 390, h: 844, cham: true, q: '?cap=16&canh=0' });
await p.evaluate(async () => {
  const t = trai,
    { S, R } = t;
  await t.dayDu;
  S.gap = true;
  S.story = R.STORY.length;
  S.stage = 5;
  for (const k in S.kim) S.kim[k] = 0;
  S.t = 0.35;
  S.weather = 'nang';
  S.order = { ...R.EXTRA.find((o) => o.who === 'ron') };
  for (const g in S.order.need) S.bag[g] = 20;
  t.applyStage(false);
  t.bay();
});
await p.waitForTimeout(500);
const xu = () => p.evaluate('trai.S.xu'),
  dongBang = () => p.evaluate(() => document.querySelector('#sheet').close());
let x0 = await xu();
await p.click('#face');
await p.waitForTimeout(350);
dung((await p.locator('#sheet[open]').count()) && (await xu()) === x0, 'chạm mặt người nhờ: mở tờ đơn, chưa giao', [
  x0,
  await xu(),
]);
await p.click('#sheet .go.wide');
await p.waitForTimeout(700);
dung((await xu()) > x0, 'bấm Giao hàng trong tờ đơn thì giao');
const cau = await p.evaluate(() => document.querySelector('#sheet .camOn')?.textContent ?? '');
dung(
  LOI_CAM_ON.ron.some((l) => cau.includes(l)),
  'giao trong bảng: Ron cảm ơn bằng giọng của Ron ngay đầu bảng',
  cau,
);
await p.screenshot({ path: `${RA}loichoi-camon.jpg`, type: 'jpeg', quality: 88 });
await p.evaluate(() => {
  const { S, R } = trai;
  if (document.querySelector('#sheet').open) document.querySelector('#sheet').close();
  S.order = { ...R.EXTRA.find((o) => o.who === 'hermione') };
  for (const g in S.order.need) S.bag[g] = 20;
});
await p.waitForTimeout(400);
x0 = await xu();
await p.click('#give');
await p.waitForTimeout(700);
dung((await xu()) > x0, 'chạm đúng nút Giao trên thanh đơn thì giao luôn');
{
  const c = await p.evaluate(
    () =>
      `${document.querySelector('#thoai').hidden ? '' : document.querySelector('#thoai').textContent}|${document.querySelector('#hint').textContent}`,
  );
  dung(
    LOI_CAM_ON.hermione.some((l) => c.includes(l)),
    'giao từ thanh đơn: Hermione nói ngay trên đầu hoặc ở dòng nhắc',
    c,
  );
  await p.screenshot({ path: `${RA}loichoi-noi.jpg`, type: 'jpeg', quality: 88 });
}
// Cúc
const cuc = async (sua) => {
  await p.evaluate((sua) => {
    const { S } = trai,
      Q = document.querySelector('#chan');
    if (Q?.open) Q.close?.();
    S.order = { who: 'molly', need: sua ? { sua: 3 } : { banh: 3 }, say: '' };
    S.cho = [{ who: 'fred', need: { dau: 5 }, say: '' }];
    S.sang = null;
    S.bag.sua = 0;
    S.bag.dau = 3;
    S.cow.food = 0;
    S.cow.milk = 0;
    trai.view.film = null;
  }, sua);
  await p.waitForTimeout(250);
  const [x, y] = await p.evaluate(() => trai.cowAt());
  await p.mouse.click(x, y);
  await p.waitForTimeout(500);
  return p.evaluate(() => [trai.S.cow.food > 0, /Cho Cúc ăn\?/.test(document.body.innerText)]);
};
{
  const a = await cuc(true);
  dung(a[0], 'đơn chính thiếu sữa: Cúc được ăn ngay, không khuyên để dành', a);
  const c = await cuc(false);
  dung(!c[0] && c[1], 'đơn chính không cần sữa: vẫn nhắc để dành đậu', c);
  await p.keyboard.press('Escape');
  await p.waitForTimeout(300);
}
// cầm phân mà đất đã màu mỡ: xoa vẫn lớn
{
  const i = await p.evaluate(() => {
    const { S } = trai;
    S.order = { who: 'molly', need: { banh: 99 }, say: '' };
    S.bag.phan = 3;
    S.plots.forEach((q) => Object.assign(q, { crop: 'lua', g: 0.3, wet: 1, soil: 3, vun: 0 }));
    trai.field.acc = 9;
    return 1;
  });
  await p.waitForTimeout(300);
  await p.locator('[data-seed=phan]').click();
  await p.waitForTimeout(200);
  const g0 = await p.evaluate((i) => trai.S.plots[i].vun ?? 0, i),
    P = await p.evaluate((i) => {
      const q = trai.field.plots[i];
      return [-0.9, -0.45, 0, 0.45, 0.9]
        .map((d, k) => [-1, 1].map((s) => trai.toScreen(q.x + (k % 2 ? s : -s) * 0.95, 0.2, q.z + d)))
        .flat();
    }, i);
  await p.mouse.move(...P[0]);
  await p.mouse.down();
  for (const q of P) await p.mouse.move(...q, { steps: 5 });
  await p.mouse.up();
  await p.waitForTimeout(200);
  dung(
    (await p.evaluate((i) => trai.S.plots[i].vun ?? 0, i)) > g0,
    'cầm phân, đất đủ màu mỡ: xoa tay vẫn vun được mầm',
    await p.evaluate(() => document.querySelector('#hint').textContent),
  );
}
// rải rào: bốn phía bị chặn dần vẫn còn cầm rào
{
  const r = await p.evaluate(async () => {
    const { xay, S, R } = trai;
    S.xu = 99999;
    xay.open();
    xay.lay('rao');
    await new Promise((o) => setTimeout(o, 700));
    let dat = 0,
      roi = 0;
    for (let n = 0; n < 60 && dat < 40; n++) {
      if (!xay.cam) {
        roi++;
        break;
      }
      if (!xay.cam.ok) break;
      xay.dat();
      dat++;
    }
    const con = !!xay.cam,
      k = xay.cam?.k;
    const L = trai.field.plots[0],
      [x, y] = trai.toScreen(L.x, 0.1, L.z);
    xay.bam(x, y);
    const nhac = xay.cam?.k;
    xay.close();
    return { dat, roi, con, k, nhac };
  });
  dung(
    r.dat > 5 && !r.roi && r.con && r.k === 'rao' && r.nhac === 'rao',
    `rải ${r.dat} đoạn rào liền tay, bí lối vẫn còn cầm, chạm luống không nhấc nhầm luống`,
    r,
  );
}
// máy ảnh lúc mưa
{
  const r = await p.evaluate(() => {
    const { S, folk } = trai;
    for (const q of folk.all) q.s.visible = true;
    const ds = folk.all.filter((q) => q.on).slice(0, 3);
    for (const q of ds) {
      q.shCu = q.sh;
      q.sh = { k: 'mua', an: true, t: 9 };
    }
    const L = trai
      .vatChup()
      .filter((v) => v.id.startsWith('p-'))
      .map((v) => v.id.slice(2));
    for (const q of ds) q.sh = q.shCu;
    void S;
    return [ds.map((q) => q.ten), L];
  });
  dung(r[0].length === 3 && !r[0].some((t) => r[1].includes(t)), 'người đang trú trong nhà không có tên trong ảnh', r);
}
dung(!loi.length, 'không báo lỗi', loi.slice(0, 2));
await dong();
await b.close();
console.log(hong ? `HỎNG ${hong}` : 'sạch');
process.exit(hong ? 1 : 0);
