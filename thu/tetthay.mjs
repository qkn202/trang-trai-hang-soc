// node tetthay.mjs : trại mới tới chương hai, chưa có lò sưởi Floo và máy ảnh, vẫn làm được hai việc Tết cần hai thứ đó
// bằng việc thay: đãi bánh Luna, bày một món cho bác Arthur vẽ.
import { RA, moGame, moTrinhDuyet } from './trinhduyet.mjs';
const b = await moTrinhDuyet();
let sai = 0;
const ok = (ten, dk, them = '') => {
  if (!dk) {
    sai++;
    console.log('SAI', ten, JSON.stringify(them));
  }
};
const { page: p, loi } = await moGame(b, { w: 390, h: 844, cham: true, q: '?cap=30&canh=0&tet=1' }),
  E = (f, x) => p.evaluate(f, x),
  chup = (n) => p.screenshot({ path: `${RA}tetthay-${n}.jpg`, type: 'jpeg', quality: 84 });
p.setDefaultTimeout(12000);
try {
  await E(async () => {
    const t = trai,
      { S, R } = t;
    await t.dayDu;
    S.gap = true;
    S.story = 9;
    S.stage = 5;
    for (const k in S.kim) S.kim[k] = 0;
    S.t = 0.35;
    S.weather = 'nang';
    t.applyStage(false);
    t.bay();
    delete S.ban;
    delete S.anh;
    S.do = S.do.filter((o) => o.k !== 'floo');
    for (const k in S.bag) if (R.coMon(S, k)) S.bag[k] = 40;
  });
  await p.waitForFunction('window.trai.hoiTet?.h && trai.S.tet?.neu', null, { timeout: 20000 });
  for (const [i, ngay, ten] of [
    [7, 8, 'Đón Luna xông đất'],
    [11, 5, 'Bày sân cho bác Arthur vẽ'],
  ]) {
    await E(
      ([i, ngay]) => {
        const T = trai.S.tet;
        Object.assign(T, { b: i, loc: 75, moc: 4, goi: 1, vot: 1, banh: 3, noi: null, hom: 0 });
        delete T.vb;
        trai.S.co.dentet = 2;
        trai.S.day += ngay;
        trai.S.t = 0.35;
        trai.hoiTet.t = 0;
      },
      [i, ngay],
    );
    await p.waitForFunction((i) => trai.hoiTet.h?.b === i && trai.hoiTet.h.viec?.thay, i);
    await E(() => {
      const q = document.querySelector('#sheet');
      if (q.open) q.close();
      trai.hoiTet.mo();
    });
    await p.waitForTimeout(500);
    await chup(`${i}-bang`);
    ok(`việc ${i} đổi tên`, (await p.locator('.viecTet h3').innerText()) === ten);
    await p.locator('.viecTet .go.wide').click();
    await p.waitForTimeout(600);
    if (i === 11) {
      await p.click('[data-mon=dentet]');
      await p.waitForTimeout(500);
      const n = await E(() => trai.S.do.length);
      await p.click('[data-v=dat]');
      await p.waitForTimeout(400);
      ok('bày được đèn lồng', (await E(() => trai.S.do.length)) === n + 1);
      await p.click('#xongXay');
    }
    await p.waitForFunction((i) => trai.S.tet.b === i + 1 && document.body.classList.contains('canh'), i, {
      timeout: 15000,
    });
    await p.waitForTimeout(3500);
    await chup(`${i}-canh`);
    const loiNoi = await E(() => document.querySelector('#loi').innerText);
    if (i === 11) ok('lời cảnh nói chuyện vẽ', /vẽ|tranh|miệng|yên/.test(loiNoi), loiNoi);
    await p.click('#qua');
    await p.waitForFunction(() => !document.body.classList.contains('canh'), null, { timeout: 15000 });
  }
} catch (e) {
  ok('chạy trọn', false, String(e.message).slice(0, 400));
  await chup('hong').catch(() => 0);
}
ok('trang không báo lỗi', !loi.length, loi.slice(0, 3));
await b.close();
console.log(sai ? `${sai} chỗ sai` : 'việc thay ngày Tết: đạt');
process.exit(sai ? 1 : 0);
