// node viecdat.mjs : bãi phù sa, vòng nấm hát và màu sơn từ giống lạ. Luật thuần và luật máy chủ trước, rồi chạm thật ở
// máy dọc và máy tính.
import { moTrinhDuyet, moGame, song, RA } from './trinhduyet.mjs';
import * as R from '../src/rules.js';
import * as V from '../src/viecdat.js';
import * as A from '../src/ao.js';
import * as L from '../src/laigiong.js';
import { kiem } from '../src/kiem.js';
let hong = 0;
const dung = (d, t, x = '') => {
  if (!d) hong++;
  console.log(d ? 'được' : 'HỎNG', t, d ? '' : JSON.stringify(x));
};
{
  const T0 = Date.UTC(2026, 11, 25, 3),
    D = 864e5,
    s = R.newGame(3);
  s.story = R.STORY.length;
  s.mo = true;
  for (const k in s.kim) s.kim[k] = 0;
  s.order = { need: { lua: 4 }, xu: 0, say: '' };
  R.vaoNhipThat(s, T0);
  s.cu = { cap: 40 };
  R.denGio(s, T0);
  s.luc = T0;
  dung(!V.boi(s) && !V.hatXong(s), 'chưa mở đất thì chưa có việc');
  s.khu = ['ao', 'doi', 'sau', 'rung'];
  const xu = s.xu,
    phan = s.bag.phan,
    ma = (a, b, t) => kiem(a, b, T0, T0 + t).loi;
  const a0 = structuredClone(s),
    a1 = structuredClone(s);
  V.boi(a1);
  V.hatXong(a1);
  dung(ma(a0, a1, 36e5).length === 0, 'làm thật thì máy chủ cho qua', ma(a0, a1, 36e5));
  dung(!V.boi(a1) && !V.hatXong(a1), 'mỗi ngày một lần');
  const g1 = structuredClone(a1);
  g1.phusa.co.push(V.PHU_SA.find(([id]) => !g1.phusa.co.includes(id))[0]);
  dung(ma(a0, g1, 36e5).includes('khu-dat'), 'hai món một ngày thì bị giữ');
  const g2 = structuredClone(a1);
  g2.nam.bai = 9;
  dung(ma(a0, g2, 36e5).includes('khu-dat'), 'nhảy bài thì bị giữ');
  const g3 = structuredClone(a1);
  g3.phusa.co = ['vang'];
  dung(ma(a0, g3, 36e5).includes('khu-dat'), 'món lạ thì bị giữ');
  const g4 = structuredClone(a1);
  g4.nam.bai = 0;
  dung(ma(a1, g4, 36e5).includes('di-lui'), 'không đi lùi');
  const g5 = structuredClone(a0);
  g5.ao = { nha: { m: 'p4' } };
  dung(ma(a0, g5, 36e5).includes('ao'), 'mặc màu chưa nhuộm thì bị giữ');
  g5.ao = { nha: {}, co: ['m.g-lua-tim'] };
  dung(ma(a0, g5, 36e5).includes('ao'), 'màu nhuộm không mua được');
  const mau = [];
  for (let n = 1; n <= 13; n++) {
    R.denGio(s, T0 + n * D);
    const x = V.boi(s),
      y = V.hatXong(s);
    if (x?.mau) mau.push(`p${x.mau}`);
    if (y?.mau) mau.push(`n${y.mau}`);
  }
  dung(
    V.daBoi(s).length === 12 && V.daHat(s) === 12 && new Set(V.daBoi(s)).size === 12,
    'mười hai ngày đủ hai bộ, không trùng món',
  );
  dung(mau.join() === 'p4,n4,p8,n8,p12,n12', 'màu sơn tới đúng mốc', mau);
  dung(
    A.coAo(s, 'm', 'p12') && A.coAo(s, 't', 'n8') && s.xu === xu && s.bag.phan === phan,
    'không sinh Sickle, không sinh phân bón',
  );
  const bai = [...Array(12)].map((_, b) => V.baiHat({ nam: { bai: b }, day: 1 }));
  dung(
    bai.every((l, b) => l.length >= 3 && l.length <= 7 && (!b || l.length >= bai[b - 1].length)) &&
      new Set(bai.map(String)).size === 12,
    'mười hai bài khác nhau, dài dần từ ba tới bảy nốt',
    bai,
  );
  s.lai = { phan: {}, co: ['lua-tim'], chon: { lua: 'lua-tim' }, moc: 0 };
  dung(
    !A.coAo(s, 'm', 'g-lua-tim') && !A.muaAo(s, 'nha', 'm', 'g-lua-tim'),
    'chưa đủ giỏ thì chưa có màu, cũng không mua được',
  );
  const k = [];
  for (let i = 0; i < 4; i++) k.push(L.ghiGiong(s, 0, 'lua-tim')?.nhuom ?? 0);
  dung(
    k.join() === '1,2,3,0' && A.macAo(s, 'nha', 'm', 'g-lua-tim') && s.ao.nha.m === 'g-lua-tim',
    'gặt ba giỏ thì sơn được',
    k,
  );
  const cu = structuredClone(s);
  R.dungLai?.(cu);
  A.dungAo(cu);
  dung(cu.ao?.nha?.m === 'g-lua-tim', 'mở lại trại vẫn giữ màu');
}
const b = await moTrinhDuyet();
await song(
  [
    ['dt', 390, 844],
    ['pc', 1280, 720],
  ],
  2,
  async ([ten, w, h]) => {
    const { page: p, loi, dong } = await moGame(b, { w, h, cham: w < 500, q: '?cap=30&canh=0' }),
      la = (d, t, x) => dung(d, `${ten} ${t}`, x),
      chup = (n) => p.screenshot({ path: `${RA}viecdat-${ten}-${n}.jpg`, type: 'jpeg', quality: 86 }),
      hint = () => p.evaluate(() => document.querySelector('#hint').textContent);
    const cham = async (x, y, z) => {
      const q = await p.evaluate((v) => trai.toScreen(...v), [x, y, z]);
      await p.mouse.click(...q);
    };
    /* máy chậm thì đồng hồ trong game chạy chậm theo: tự đẩy cho tới lượt người chơi */
    const theo = async () => {
      await p.waitForTimeout(1100);
      for (let i = 0; i < 40 && (await p.evaluate('trai.viecDat.k')) === 'mau'; i++)
        await p.evaluate('trai.S.t = 0.84; trai.step(6)');
      la(await p.evaluate(() => !document.querySelector('.pin:not([hidden])')), 'nấm hát thì không bong bóng nào che');
    };
    p.setDefaultTimeout(9000);
    await p.evaluate(async () => {
      const t = trai,
        { S, R } = t;
      await t.dayDu;
      S.gap = true;
      S.story = R.STORY.length;
      S.stage = 5;
      for (const k in S.kim) S.kim[k] = 0;
      S.khu = ['ao', 'doi', 'sau', 'rung'];
      S.t = 0.35;
      S.weather = 'nang';
      S.nhip = 0;
      t.applyStage(false);
      t.bay();
      await t.chuan('khudat');
    });
    await p.waitForTimeout(600);
    la(
      await p.evaluate(() => trai.viecDat.u.visible && trai.viecDat.nam.every((m) => m.visible)),
      'mở đất rồi thì thấy ụ phù sa và vòng nấm',
    );
    const bai = await p.evaluate(() => {
      trai.lamViec('phusa');
      return [trai.viecDat.u.position.x, trai.viecDat.u.position.z];
    });
    await p.waitForTimeout(1700);
    await chup('1u');
    const xu = await p.evaluate('trai.S.xu');
    for (let i = 0; i < 3; i++) {
      await cham(bai[0], 0.2, bai[1]);
      await p.waitForTimeout(330);
    }
    await p.waitForTimeout(900);
    la(
      await p.evaluate(
        () => trai.S.phusa?.co?.length === 1 && document.querySelector('#sheet').open && !trai.viecDat.u.visible,
      ),
      'chạm ba lần thì bới được một món, có người kể chuyện',
      await p.evaluate('trai.S.phusa ?? 0'),
    );
    await chup('2mon');
    await p.click('#sheet .go.wide');
    await p.waitForTimeout(300);
    /* ban đêm: nghe rồi chạm lại, có một lần cố ý sai */
    await p.evaluate(() => {
      trai.S.t = 0.84;
    });
    await p.waitForTimeout(900);
    const N = await p.evaluate(() => trai.viecDat.nam.map((m) => [m.position.x, m.position.z]));
    await p.evaluate((q) => {
      const v = trai.view;
      v.pan.set(q[0] - v.t.x, 0, q[1] - v.t.z);
    }, N[2]);
    await p.waitForTimeout(500);
    await cham(N[2][0], 0.4, N[2][1]);
    await p.waitForTimeout(400);
    la(/Bài 1/.test(await hint()), 'chạm một cây thì vòng nấm hát mẫu', await hint());
    await theo();
    await p.waitForTimeout(300);
    await chup('3nam');
    const day = await p.evaluate('trai.viecDat.day');
    await cham(N[(day[0] + 1) % 5][0], 0.4, N[(day[0] + 1) % 5][1]);
    await p.waitForTimeout(150);
    la(
      /Nghe lại/.test(await hint()) && (await p.evaluate('trai.viecDat.k')) === 'mau',
      'chạm sai thì nấm hát lại, không mất gì',
      await hint(),
    );
    await theo();
    for (const i of day) {
      await cham(N[i][0], 0.4, N[i][1]);
      await p.waitForTimeout(240);
    }
    await p.waitForTimeout(1300);
    la(
      (await p.evaluate('trai.S.nam?.bai')) === 1 && /Ru cây con/.test(await hint()),
      'chạm đúng cả bài thì thuộc bài',
      await hint(),
    );
    await chup('4xong');
    la((await p.evaluate('trai.S.xu')) === xu, 'không cho Sickle');
    /* sổ và khay màu */
    await p.evaluate(() => {
      trai.S.lai = { phan: {}, co: ['lua-tim', 'bi-xanh'], chon: {}, moc: 1, nhuom: { 'lua-tim': 3, 'bi-xanh': 1 } };
      trai.soTrai.mo();
    });
    await p.waitForTimeout(300);
    await p.locator('.theSo [data-the=suu]').click();
    await p.waitForTimeout(250);
    la(
      (await p.locator('[data-di="phusa:"]').count()) === 1 && (await p.locator('[data-di="nam:"]').count()) === 1,
      'sổ sưu tầm có hai mục mới',
    );
    await p.locator('[data-di="phusa:"]').scrollIntoViewIfNeeded();
    await chup('5so');
    await p.locator('[data-di="nam:"]').click();
    await p.waitForTimeout(250);
    await chup('6bai');
    await p.evaluate(() => {
      document.querySelector('#sheet').close();
      trai.S.t = 0.35;
      trai.xay.son('nha');
    });
    await p.waitForTimeout(400);
    await p.locator('[data-loai=m]').click();
    await p.waitForTimeout(300);
    la(
      (await p.locator('[data-ao="g-lua-tim"]').count()) === 1 &&
        (await p.locator('[data-ao="g-bi-xanh"]').count()) === 0,
      'khay màu chỉ hiện màu đã nhuộm',
    );
    await p.locator('[data-ao="g-lua-tim"]').click();
    await p.waitForTimeout(700);
    la((await p.evaluate('trai.S.ao?.nha?.m')) === 'g-lua-tim', 'chạm là sơn được ngay, không mất tiền');
    await chup('7son');
    la(!loi.length, 'không báo lỗi', loi.slice(0, 2));
    await dong();
  },
);
await b.close();
console.log(hong ? `HỎNG ${hong}` : 'sạch');
process.exit(hong ? 1 : 0);
