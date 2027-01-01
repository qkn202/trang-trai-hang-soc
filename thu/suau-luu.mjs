// node suau-luu.mjs : bản lưu trên máy ở bản công khai. Bản lưu hỏng thì cất riêng và mở bản trước, hai thẻ không ghi
// đè nhau, hết chỗ lưu thì báo một lần rồi tự hết báo.
import { moTrinhDuyet, DIA } from './trinhduyet.mjs';
const K = 'hang-soc-ve-tay-v2',
  b = await moTrinhDuyet();
let hong = 0;
const la = (t, d, x = '') => {
  hong += !d;
  console.log(`${d ? 'đạt ' : 'SAI '} ${t} ${x}`);
};
const vao = async (c, q = '?dung=1') => {
    const p = await c.newPage();
    p.loi = [];
    p.on('pageerror', (e) => p.loi.push(String(e).slice(0, 200)));
    await p.goto(DIA + q);
    await cho(p);
    return p;
  },
  cho = (p) =>
    p.waitForFunction("window.trai?.S && document.querySelector('#boot').classList.contains('gone')", null, {
      timeout: 60000,
    });
const moi = () => b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true }),
  bang = (p) =>
    p.evaluate(() => (document.querySelector('#chan').hidden ? '' : document.querySelector('#chan').innerText));
const luu = (p) => p.evaluate(() => trai.step(1, 6)),
  doc = (p, k = K) => p.evaluate((k) => localStorage.getItem(k), k);

{
  /* bản lưu hỏng, còn bản trước */
  const c = await moi(),
    p = await vao(c);
  await p.evaluate(() => {
    trai.S.xu = 43210;
    trai.S.gap = true;
  });
  await luu(p);
  const cu = await doc(p, `${K}-truoc`);
  la('lưu xong có bản trước kèm giờ', /^\d{13}\|\{/.test(cu ?? ''));
  await p.evaluate(() => {
    trai.S.xu = 50000;
  });
  await luu(p);
  la('chưa đủ năm phút thì chưa chép lại bản trước', (await doc(p, `${K}-truoc`)) === cu);
  await p.evaluate((K) => {
    const t = localStorage.getItem(K);
    localStorage.setItem(K, t.slice(0, t.length * 0.6));
  }, K);
  const h = await doc(p);
  await p.reload();
  await cho(p);
  la('mở lại từ bản trước', (await p.evaluate(() => trai.S.xu)) === 43210);
  la(
    'nói rõ giờ của bản lưu',
    /Bản lưu mới nhất bị hỏng, trại mở lại từ bản lưu lúc \d\d:\d\d/.test(await bang(p)),
    (await bang(p)).replace(/\s+/g, ' '),
  );
  la('bản hỏng được cất nguyên', (await doc(p, `${K}-hong`))?.replace(/^\d{13}\|/, '') === h);
  await p.click('#chan .go');
  await luu(p);
  la('lưu tiếp được', JSON.parse(await doc(p)).xu === 43210);
  la('không lỗi', !p.loi.length, p.loi.join());
  await c.close();
}
{
  /* hỏng mà không có bản trước; bản đọc được nhưng không phải trại */
  for (const [t, v] of [
    ['chuỗi cụt', '{"v":2,"plots":[{'],
    ['không phải trại', '{"a":1}'],
  ]) {
    const c = await moi();
    await c.addInitScript(
      ([K, v]) => {
        if (!sessionStorage.x) {
          sessionStorage.x = 1;
          localStorage.setItem(K, v);
        }
      },
      [K, v],
    );
    const p = await vao(c);
    la(`${t}: trại mới, có báo`, (await p.evaluate(() => trai.S.day)) === 1 && /trại mới/.test(await bang(p)));
    la(`${t}: bản hỏng còn nguyên`, (await doc(p, `${K}-hong`))?.endsWith(`|${v}`));
    await c.close();
  }
  const c = await moi(),
    p = await vao(c);
  la('người mới thì không báo gì', !(await bang(p)));
  await c.close();
}
{
  /* hai thẻ, chạy thật */
  const c = await moi(),
    A = await vao(c, '?canh=0');
  await A.evaluate(() => {
    trai.S.xu = 1000;
  });
  await A.waitForFunction((K) => JSON.parse(localStorage.getItem(K) ?? '{}').xu === 1000, K, { timeout: 20000 });
  const B = await vao(c, '?canh=0');
  la('thẻ mới thấy trại của thẻ cũ', (await B.evaluate(() => trai.S.xu)) === 1000);
  await A.waitForTimeout(600);
  la('thẻ cũ hiện bảng', /Trại đang mở ở thẻ khác[\s\S]*Chơi ở thẻ này/.test(await bang(A)));
  await B.evaluate(() => {
    trai.S.xu = 9000;
  });
  await B.bringToFront();
  await B.waitForFunction((K) => JSON.parse(localStorage.getItem(K)).xu === 9000, K, { timeout: 20000 });
  await A.evaluate(() => {
    trai.S.xu = 7;
    trai.step(3, 6);
  });
  la('thẻ cũ không ghi đè', JSON.parse(await doc(B)).xu === 9000);
  la('thẻ mới vẫn chơi, không có bảng', !(await bang(B)));
  await A.bringToFront();
  await Promise.all([A.waitForNavigation(), A.click('#chan .go')]);
  await cho(A);
  la('bấm Chơi ở thẻ này thì có bản mới nhất', (await A.evaluate(() => trai.S.xu)) === 9000 && !(await bang(A)));
  await B.waitForTimeout(600);
  la('tới lượt thẻ kia dừng', /thẻ khác/.test(await bang(B)));
  la('không lỗi', !A.loi.length && !B.loi.length, [...A.loi, ...B.loi].join());
  await c.close();
}
{
  /* hết chỗ */
  const c = await moi();
  await c.addInitScript((K) => {
    window.__day = true;
    window.__nem = 0;
    const g = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) {
      if (window.__day && k.startsWith(K) && !k.endsWith('-phien')) {
        window.__nem++;
        throw new DOMException('đầy', 'QuotaExceededError');
      }
      return g.call(this, k, v);
    };
  }, K);
  const p = await vao(c),
    chu = () =>
      p.evaluate(() => [
        document.querySelector('#hint').textContent,
        document.querySelector('#nextText').textContent,
        document.querySelector('#date').classList.contains('mat'),
      ]);
  await p.evaluate(() => {
    trai.S.gap = true;
  });
  await luu(p);
  await p.evaluate(() => trai.step(1));
  let x = await chu();
  la(
    'hết chỗ thì báo',
    /Máy hết chỗ lưu, trại chưa lưu được/.test(x[0]) && /chưa lưu/.test(x[1]) && x[2],
    x.slice(0, 2).join(' / '),
  );
  la(
    'chữ ở thẻ ngày không tràn',
    await p.evaluate(() => {
      const e = document.querySelector('#nextText');
      return e.scrollWidth <= e.clientWidth + 1 || getComputedStyle(e).display === 'inline';
    }),
  );
  await p.evaluate(() => {
    document.querySelector('#hint').textContent = '';
  });
  await luu(p);
  la('chỉ nhắc một lần', !/hết chỗ/.test((await chu())[0]) && (await p.evaluate(() => window.__nem)) > 1);
  await p.evaluate(() => {
    window.__day = false;
  });
  await luu(p);
  await p.evaluate(() => trai.step(1));
  x = await chu();
  la('lưu lại được thì tự hết báo', /^Mai:/.test(x[1]) && !x[2] && !!(await doc(p)), x[1]);
  /* chỉ đủ chỗ cho bản chính */
  await p.evaluate((K) => {
    localStorage.setItem(`${K}-truoc`, '1|{}');
    const g = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) {
      if (k === K && localStorage.getItem(`${K}-truoc`)) throw new DOMException('đầy', 'QuotaExceededError');
      return g.call(this, k, v);
    };
    trai.S.xu = 777;
  }, K);
  await luu(p);
  la('thiếu chỗ thì bỏ bản trước, giữ bản chính', JSON.parse(await doc(p)).xu === 777 && !(await doc(p, `${K}-truoc`)));
  la('không lỗi', !p.loi.length, p.loi.join());
  await c.close();
}
await b.close();
console.log(hong ? `HỎNG ${hong} chỗ` : 'đạt hết');
process.exit(hong ? 1 : 0);
