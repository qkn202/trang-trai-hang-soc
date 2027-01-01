// node tran.mjs [dt] : xem trận Quidditch thứ Bảy, chụp sáu lúc, hết trận thì chọn một trong ba món quà ngay trong bảng
// tỉ số.
import { moTrinhDuyet, moGame, RA } from './trinhduyet.mjs';
const b = await moTrinhDuyet(),
  dt = process.argv[2] === 'dt',
  { page: p, loi, dong } = await moGame(b, dt ? { w: 390, h: 844, dpr: 2 } : { w: 1280, h: 800, dpr: 1 });
await p.evaluate(async () => {
  const t = window.trai,
    S = t.S,
    { R, K } = t;
  S.gap = true;
  S.story = 12;
  S.stage = 5;
  S.mill = S.mo = true;
  S.order = R.STORY[12];
  S.can = {};
  S.xu = 5e5;
  S.cu = { ten: 'Trại Thử', cap: 40 };
  S.capNhan = 999;
  for (const k in S.kim) S.kim[k] = R.O_NHA;
  S.khu = ['ao', 'doi', 'sau', 'rung'];
  R.dungCuu(S);
  R.dungCup(S);
  S.lon = { sanbong: { bac: 3 } };
  R.datGan(S, 'sanbong', K.LON.sanbong.canh);
  for (let i = 6; i < 14; i++) {
    S.day = i;
    if (K.thu(S) === 6) break;
  }
  S.t = 0.35;
  S.xeGhe = K.tuanTrai(S);
  await t.dayDu;
  await t.chuan('sanbong');
  t.applyStage(false);
  t.bay();
  t.step(30);
  window.__xong = null;
});
const quay = (n) => p.evaluate((n) => window.trai.step(n), n),
  chup = async (i) => {
    await p.waitForTimeout(150);
    await p.screenshot({ path: `${RA}tran-${dt ? 'dt' : 'pc'}${i}.jpg`, type: 'jpeg', quality: 88 });
  };
/* bong bóng của trận có khi phải nhường chỗ cho việc khác, khi đó nó nằm trong sổ trại */
const coPin = await p.evaluate(() => {
  const e = [...document.querySelectorAll('.pin:not([hidden])')].find(
    (q) => q.getAttribute('aria-label') === 'Trận Quidditch',
  );
  if (e) {
    e.click();
    return 'Trận Quidditch ở ngoài sân';
  }
  window.trai.soTrai.mo('nay');
  const h = [...document.querySelectorAll('#sheet button')].find((q) => /Trận Quidditch/.test(q.textContent));
  h?.click();
  return h ? 'Trận Quidditch trong sổ trại' : 'không thấy';
});
const L = [90, 120, 70, 60, 330, 160];
for (let i = 0; i < 6; i++) {
  for (let k = 0; k < L[i]; k += 10) {
    await quay(10);
    await p.waitForTimeout(5);
  }
  await chup(i + 1);
}
for (let i = 0; i < 60; i++) {
  await quay(20);
  await p.waitForTimeout(5);
}
const kq = await p.evaluate(() => ({
  on: document.querySelector('#tran').hidden,
  tran: window.trai.S.tran,
  xem: document.body.className,
  ginny: window.trai.folk.by.ginny.on,
}));
await p.waitForSelector('#sheet .theQua', { timeout: 20000 }).catch(() => 0);
await p.waitForTimeout(500);
await chup(7);
const qua = await p.evaluate(() => ({
    the: document.querySelectorAll('#sheet .theQua').length,
    ten: document.querySelector('#sheet h2')?.textContent ?? '',
    cho: window.trai.S.quaba?.cho.length ?? 0,
  })),
  dat =
    /Trận Quidditch/.test(coPin) &&
    qua.the === 3 &&
    /^Hết trận, \d+ : \d+$/.test(qua.ten) &&
    qua.cho === 1 &&
    kq.tran !== undefined;
console.log(dat ? 'ok xem hết trận, được chọn quà' : 'SAI trận hoặc quà sau trận', JSON.stringify(qua));
console.log('bong bóng:', coPin, '|', JSON.stringify(kq), loi.length ? loi.join(' | ').slice(0, 700) : 'sạch lỗi');
await dong();
await b.close();
process.exit(dat && !loi.length ? 0 : 1);
