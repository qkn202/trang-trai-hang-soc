// node suau-nho.mjs [luat] : kim bác Molly, lời nói theo thời tiết, bấm đúp nút Giao và Đặt, chữ ở cửa hàng, thứ tự
// khay hạt, vùng chạm đủ 44.
import * as R from '../src/rules.js';
import * as K from '../src/cap.js';
import { LOI } from '../src/loinguoi.js';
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
{
  /* kim bác Molly */
  const s = R.newGame(7);
  toi(s, 3);
  s.kim.molly = 4;
  la('trại đã qua việc đầu: kim bác Molly về nhà', R.moTrai(structuredClone(s)).kim.molly === R.O_NHA);
  const t = R.newGame(7),
    k0 = t.kim.molly;
  la('trại mới tinh thì kim giữ như cũ', R.moTrai(structuredClone(t)).kim.molly === k0, `${k0}`);
}
{
  /* lời theo mùa hay lúc nào cũng nói được thì không tả nắng, mưa, nóng của đúng lúc này */
  const xau = [];
  for (const [ai, L] of Object.entries(LOI))
    for (const o of L)
      if (
        ['', 'xuan', 'ha', 'thu', 'dong', 'chin', 'sua', 'trung', 'bodoi', 'dondu', undefined].includes(o.k) &&
        /^(Nắng thế|Nóng quá|Trời nóng|Mưa thế)|Nắng làm|cả sáng nhé|ra thử đi\.$(?<!Hôm nào nắng.*)/.test(o.l)
      )
        xau.push(`${ai}: ${o.l}`);
  la('lời theo mùa không nói sai trời', !xau.length, xau.join(' | '));
  la(
    'mưa, tuyết, đêm chỉ nhắc khi đúng lúc',
    Object.values(LOI)
      .flat()
      .filter((o) => /mưa thế này|Mưa này|Khuya rồi|người tuyết ngoài kia/i.test(o.l))
      .every((o) => ['mua', 'tuyet', 'dem'].includes(o.k)),
  );
}
{
  /* bác Arthur than nắng */
  let mua = 0,
    ngay = 0;
  for (let g = 1; g <= 60; g++)
    for (const viec of [0, 1]) {
      const s = R.newGame(g);
      toi(s, 2);
      s.viec = viec;
      for (let d = 0; d < 6; d++) {
        const cu = s.day;
        for (let i = 0; i < 4000 && s.day === cu; i++) R.tick(s, 1);
        ngay++;
        if (s.order.id === 'mua' && s.weather === 'mua') mua++;
      }
    }
  la('còn việc gọi mưa thì trời không mưa, kể cả gọi xong mà chưa trả việc', mua === 0, `${mua} ngày mưa trên ${ngay}`);
  const s = R.newGame(3);
  toi(s, 2);
  la('câu nói của việc này là câu nắng', /Nắng gắt/.test(s.order.say));
}
la(
  'hai rổ đậu thì hái, không phải nấu',
  !/nấu 2 rổ đậu/.test(R.STORY[1].say) && /hái 2 rổ đậu/.test(R.STORY[1].say) && R.STORY[1].need.dau === 2,
);
if (!process.argv.includes('luat')) {
  const { moTrinhDuyet, moGame } = await import('./trinhduyet.mjs'),
    b = await moTrinhDuyet(),
    hat = [];
  for (const [w, h] of [
    [390, 844],
    [320, 568],
    [1366, 768],
  ]) {
    const { page: p, loi, dong } = await moGame(b, { w, h });
    await p.evaluate(async () => {
      const { S, R } = trai;
      S.gap = S.mo = true;
      S.phep.hoc = true;
      S.stage = 5;
      S.story = R.STORY.length;
      for (const k in S.kim) S.kim[k] = 0;
      for (const k in S.bag) S.bag[k] = 30;
      S.xu = 9e4;
      S.order = { who: 'ginny', need: { lua: 1 }, say: 'thử', xu: 50 };
      S.do = S.do.filter((o) => R.ITEMS[o.k].nha);
      trai.bay();
      await trai.taiHet();
      trai.step(6);
    });
    hat.push(
      await p.evaluate(() => [...document.querySelectorAll('#tray [data-seed]')].map((e) => e.dataset.seed).join()),
    );
    /* giao rồi bấm đúp */
    const g = await p.evaluate(() => {
        const r = document.querySelector('#give').getBoundingClientRect();
        return [r.left + r.width / 2, r.top + r.height / 2];
      }),
      don = () => p.evaluate(() => trai.S.dem?.don ?? 0);
    const d0 = await don();
    await p.mouse.click(...g);
    await p.evaluate(() => trai.step(2));
    await p.waitForTimeout(90);
    await p.mouse.click(...g);
    await p.waitForTimeout(60);
    la(
      `${w}: bấm đúp nút Giao chỉ giao một đơn, không bật bảng`,
      (await don()) === d0 + 1 && !(await p.evaluate(() => document.querySelector('#sheet').open)),
      `${d0} rồi ${await don()}`,
    );
    await p.waitForTimeout(450);
    await p.evaluate(() => {
      trai.S.order = { who: 'ginny', need: { lua: 99 }, say: 'thử', xu: 50 };
      trai.step(3);
    });
    await p.mouse.click(...g);
    await p.waitForTimeout(80);
    la(`${w}: sau đó bấm Xem vẫn mở đơn`, await p.evaluate(() => document.querySelector('#sheet').open));
    await p.evaluate(() => document.querySelector('#sheet').close());
    /* đặt rồi bấm đúp */
    await p.waitForTimeout(450);
    await p.click('#xay');
    await p.waitForTimeout(400);
    la(
      `${w}: nút lọc Xây và thẻ ngày cao đủ 44`,
      (await p.evaluate(
        () =>
          [...document.querySelectorAll('#theXay button')].length > 0 &&
          [...document.querySelectorAll('#theXay button')].every((e) => e.getBoundingClientRect().height >= 44),
      )) &&
        (await p.evaluate(() => {
          const e = document.querySelector('#date');
          return parseFloat(getComputedStyle(e).minHeight) >= 44;
        })),
    );
    await p.evaluate(() => {
      trai.S.co.cay = 3;
      trai.xay.ve();
      trai.xay.lay('cay');
      trai.step(20);
    });
    await p.waitForTimeout(250);
    const q = await p.evaluate(() => {
        const r = document.querySelector('#tay [data-v=dat]').getBoundingClientRect();
        return [r.left + r.width / 2, r.top + r.height / 2];
      }),
      n0 = await p.evaluate(() => trai.S.do.length);
    await p.mouse.click(...q);
    await p.evaluate(() => {
      /* đưa một thẻ tới đúng dưới ngón tay */
      trai.step(2);
    });
    const mon = await p.evaluate(() => {
      const r = document.querySelector('#khay .mon[data-mon]').getBoundingClientRect();
      return [Math.min(innerWidth - 4, Math.max(4, r.left + r.width / 2)), r.top + r.height / 2];
    });
    await p.waitForTimeout(60);
    await p.mouse.click(...mon);
    await p.waitForTimeout(60);
    const sd = await p.evaluate(() => [trai.S.do.length, trai.xay.cam?.k ?? '']);
    la(`${w}: vừa đặt xong thì khay chưa nhận cú chạm`, !sd[1] && sd[0] === n0 + 1, `${n0} rồi ${sd}`);
    await p.waitForTimeout(400);
    await p.mouse.click(...mon);
    await p.waitForTimeout(120);
    la(`${w}: lát sau bấm khay lại cầm được món`, await p.evaluate(() => !!trai.xay.cam));
    await p.evaluate(() => {
      trai.xay.huy();
      trai.xay.xong();
    });
    /* cửa hàng */
    await p.waitForTimeout(500);
    const chu = await p.evaluate(() => {
      const C = trai.cuaHang,
        S = trai.S,
        ra = {};
      const xem = (g) => {
        C.mo(g);
        return document.querySelector('#sheetBody');
      };
      for (const g of ['nha', 'trang', 'nong', 'suu']) {
        const B = xem(g);
        if (!B) continue;
        for (const e of B.querySelectorAll('.khoa[data-mon]')) {
          const c = trai.R.ITEMS[e.dataset.mon].cap;
          if (!/^Cấp \d+$/.test(e.querySelector('button')?.textContent ?? '')) continue;
          /* gian Sưu tầm khoá theo cách riêng */
          (ra.khoa ??= []).push(e.innerText.includes(`Mở ở cấp ${c}, trại đang cấp ${trai.K.capTrai(S)}`));
        }
        const t = B.querySelector('[data-mon=cay]');
        if (t) ra.cay = t.innerText.replace(/\s+/g, ' ');
        ra.tran =
          (ra.tran ?? false) ||
          [...B.querySelectorAll('.theHang,.canNha')].some((e) => e.scrollWidth > e.clientWidth + 1);
      }
      document.querySelector('#sheet').close();
      return ra;
    });
    la(
      `${w}: món khoá ghi cả cấp của trại`,
      chu.khoa?.length > 0 && chu.khoa.every(Boolean),
      `${chu.khoa?.length} món`,
    );
    la(
      `${w}: thẻ cây táo nói mỗi lúc bốn cây ra quả`,
      new RegExp(`Mỗi lúc chỉ ${R.CAY_CHIN} cây ra quả`).test(chu.cay ?? ''),
      chu.cay,
    );
    la(`${w}: chữ trong thẻ không tràn`, chu.tran === false);
    la(`${w}: không lỗi`, !loi.filter((x) => !/404/.test(x)).length, loi.join());
    await dong();
  }
  la(
    'khay hạt cùng thứ tự trên điện thoại và máy tính',
    new Set(hat).size === 1 && hat[0].split(',')[1] === 'phan',
    hat.join(' / '),
  );
  await b.close();
}
console.log(hong ? `HỎNG ${hong} chỗ` : 'đạt hết');
process.exit(hong ? 1 : 0);
