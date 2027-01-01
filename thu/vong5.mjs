// node vong5.mjs [dt|pc] : đợt sau vòng năm, làm bằng tay thật: Kính Màu không lệch chỗ chạm, khung mái không mua nhầm,
// đơn cả mâm và Giao đẹp, lời nhờ cày luống, hạt mới đứng đầu, ba bong bóng.
import { moTrinhDuyet, moGame, RA, DIA } from './trinhduyet.mjs';
const co = process.argv[2] === 'pc' ? { width: 1280, height: 800 } : { width: 390, height: 844 },
  ma = process.argv[2] ?? 'dt';
let sai = 0;
const dung = (dk, ten) => {
  console.log(dk ? 'đạt ' : 'SAI ', ten);
  if (!dk) sai++;
};
const br = await moTrinhDuyet();
/* 1. Kính Màu: khung lời cao thấp đổi thì tranh vẽ lại, chạm đúng giữa số nào thì gắn được số đó */
await Promise.all(
  [[co.width, co.height], ma === 'pc' ? [1024, 600] : [360, 640]].flatMap(([w, h]) =>
    [1, 40].map(async (m) => {
      const c = await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, hasTouch: w < 500 }),
        q = await c.newPage(),
        loi = [];
      q.on('pageerror', (e) => loi.push(String(e)));
      await q.goto(`${DIA.replace('index.html', '')}tro/kinh-mau.html?stage=${m}`);
      await q.waitForFunction('window.kinhMau?.s?.tim', null, { timeout: 20000 });
      await q.waitForTimeout(700);
      /* đợi trình duyệt vẽ xong hai khung hình, máy bận thì lâu hơn */
      const yen = () =>
        q.evaluate(
          () => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(ok, 200)))),
        );
      const doLech = () =>
          q.evaluate(() => {
            const v = document.querySelector('#ve'),
              r = v.getBoundingClientRect();
            return Math.abs(v.height / Math.min(2, devicePixelRatio) - r.height);
          }),
        a = await doLech();
      await q.evaluate(() => {
        document.querySelector('#cau').textContent =
          'Bill nói một câu rất dài, dài tới mức khung lời phải cao thêm mấy dòng nữa mới đủ chỗ cho cả câu, rồi lại dài thêm chút nữa.';
      });
      await yen();
      const b = await doLech();
      await q.evaluate(() => {
        document.querySelector('#cau').textContent = 'Ngắn.';
      });
      await yen();
      const d = await doLech();
      const cham = await q.evaluate(() => {
        const s = window.kinhMau.s,
          v = document.querySelector('#ve').getBoundingClientRect(),
          ds = window.kinhMau.moDuoc(s.chon);
        const i = ds.reduce((x, y) => (s.tim[y][2] > s.tim[x][2] ? y : x));
        return {
          i,
          tim: s.tim[i],
          n: s.bo.so.filter((_, j) => !s.to[j]).length,
          v: [v.left, v.top, v.width, v.height],
          c: [
            document.querySelector('#ve').width / Math.min(2, devicePixelRatio),
            document.querySelector('#ve').height / Math.min(2, devicePixelRatio),
          ],
          guong: !!s.guong,
        };
      });
      /* tự tính lại chỗ số đó hiện trên màn hình từ khung tranh, không dùng hàm của trò */
      const [cw, ch] = cham.c,
        k = Math.min((cw - 52) / 600, (ch - 52) / 800),
        tx = cham.guong ? 600 - cham.tim[0] : cham.tim[0],
        diem = [
          cham.v[0] + ((cw / 2 - 300 * k + tx * k) * cham.v[2]) / cw,
          cham.v[1] + ((ch / 2 - 400 * k + cham.tim[1] * k) * cham.v[3]) / ch,
        ];
      await q.mouse.click(...diem);
      await q.waitForTimeout(250);
      const con = await q.evaluate(() => window.kinhMau.s.bo.so.filter((_, j) => !window.kinhMau.s.to[j]).length);
      dung(
        a < 1 && b < 1 && d < 1 && !loi.length,
        `Kính Màu ${w}×${h} màn ${m}: tranh không bị bóp (lệch ${[a, b, d].map((x) => x.toFixed(1)).join(', ')})`,
      );
      dung(con === cham.n - 1, `Kính Màu ${w}×${h} màn ${m}: chạm giữa số thì gắn được, còn ${con}/${cham.n}`);
      await c.close();
    }),
  ),
);
const { page: p, loi, dong } = await moGame(br, { q: '?dung=1&canh=0', w: co.width, h: co.height, cham: false });
const cho = (ms) => p.waitForTimeout(ms),
  anh = (t) => p.screenshot({ path: `${RA}/vong5-${ma}-${t}.jpg`, quality: 82, type: 'jpeg' }),
  E = (f, a) => p.evaluate(f, a),
  buoc = (n) => E((q) => window.trai.step(q), n);
const toi = (story, cap, xu) =>
  E(
    ([m, c, x]) => {
      const T = window.trai,
        S = T.S,
        R = T.R,
        n = Math.min(m, R.STORY.length);
      S.t = 0.4;
      S.gap = true;
      S.mo = true;
      S.phep.hoc = true;
      for (let i = S.story; i < n; i++) {
        S.story = i;
        S.order = R.STORY[i];
        for (const [g, m] of Object.entries(S.order.need ?? {})) S.bag[g] = m;
        if (S.order.viec) S.viec = S.order.viec[1];
        R.deliver(S);
      }
      if (n >= R.STORY.length) {
        for (const k in S.kim) S.kim[k] = 0;
        S.stage = 5;
      }
      if (c) {
        S.cu = { ten: 'Thử', cap: c };
        S.capNhan = c;
      }
      S.xu = x;
      S.weather = 'nang';
      T.applyStage(false);
      T.bay();
      T.step(60);
      T.thaMay();
    },
    [story, cap, xu],
  );
const bam = async (ten) => {
  await E(() => {
    const T = window.trai;
    T.thaMay();
    T.step(30);
    document.querySelector('#hint').classList.remove('on');
  });
  const e = p.locator(`[aria-label^="${ten}"]`).first();
  if (!(await e.count()) || !(await e.isVisible())) return false;
  await e.click({ timeout: 3000 }).catch(() => null);
  return true;
};
const dem = () =>
  E(() => [...document.querySelectorAll('.pin')].filter((e) => !e.hidden).map((e) => e.getAttribute('aria-label')));
/* 2. bác Arthur nhờ cày thêm luống, thẻ Luống đất đứng đầu khay */
await toi(7, 0, 900);
/* mở ở việc thứ hai của chương hai, xem MO_DAN */
await E(async () => {
  const M = await import('./src/chuyenngay.js'),
    S = window.trai.S,
    c = M.chuyenNay(S);
  if (c) M.nghe(S, c);
});
/* mẩu chuyện nhà đứng trước trong hàng bong bóng, nghe xong mới tới lượt bác Arthur */
await E(() => window.trai.taiHet());
await buoc(40);
await anh('cay-0');
dung(await bam('Cày thêm luống'), 'đầu chương hai có bong bóng Cày thêm luống');
await cho(350);
await anh('cay-1');
dung(
  await E(() => /tới 12 luống/.test(document.querySelector('#sheet').innerText)),
  'bảng nói trại cày được tới bao nhiêu',
);
await p.click('#sheet .go');
await cho(300);
await buoc(20);
dung(await E(() => window.trai.xay.on && window.trai.xay.cam?.k === 'luong'), 'bấm là cầm sẵn luống mới');
dung(await E(() => document.querySelector('#khay [data-mon]')?.dataset.mon === 'luong'), 'thẻ Luống đất đứng đầu khay');
await anh('cay-2');
{
  const x = await E(() => window.trai.S.xu);
  await p.click('#tay [data-v=dat]');
  await buoc(6);
  dung(
    await E((v) => window.trai.S.plots.length === 7 && window.trai.S.xu === v - 160, x),
    'đặt xong có 7 luống, trừ 160',
  );
}
await E(() => {
  window.trai.xay.close();
  window.trai.S.day++;
});
await buoc(30);
dung((await dem()).includes('Cày thêm luống'), 'chưa đủ tám luống thì hôm sau nhắc lại');
await E(() => {
  const { S, R } = window.trai;
  for (let j = 13, x = 0; j > -20 && !x; j--)
    for (let i = -14; i < 14 && !x; i++)
      if (R.canPut(S, 'luong', { i, j, r: 0 })) x = !!R.buyItem(S, 'luong', { i, j, r: 0 });
  window.trai.bay();
});
await buoc(30);
dung(!(await dem()).includes('Cày thêm luống'), 'đủ tám luống thì thôi');
/* 3. hạt vừa mở nằm cuối thanh, thanh tự cuộn tới đó; các hạt cũ không đổi chỗ */
{
  const h = async () =>
    E(() => {
      window.trai.step(3);
      return [...document.querySelectorAll('#tray [data-seed]')].map(
        (e) => e.dataset.seed + (e.querySelector('.hatMoi') ? '*' : ''),
      );
    });
  await toi(16, 6, 3000);
  await E(() => {
    const S = window.trai.S;
    S.dem.man = 2;
    delete S.dem.ken;
    S.bag.lua += 1; /* gặt xong thì kho cũng đổi, thanh hạt vẽ lại theo kho */
  });
  const a = await h();
  dung(a.includes('ken*') && !a.includes('man*'), `hoa kèn vừa mở có chữ Mới: ${a.join(' ')}`);
  const r = await E(() => {
    const e = document.querySelector('#tray [data-seed=ken]').getBoundingClientRect();
    return e.left >= 0 && e.right <= innerWidth;
  });
  dung(r, 'nhìn thấy ngay, không phải kéo');
  await anh('hat');
  await E(() => {
    window.trai.S.dem.ken = 1;
    window.trai.S.bag.ken = 4;
  });
  const b = await h();
  dung(
    !b.some((x) => x.includes('*')) && b.join() === a.join().replace('*', ''),
    'gặt lần đầu rồi thì hết chữ Mới, thứ tự giữ nguyên',
  );
}
/* 4. mỗi lúc ba bong bóng, phần còn lại nằm trong Sổ trại */
await toi(99, 12, 9000);
await E(() => {
  const { S, R } = window.trai;
  S.plots.forEach((q) => {
    q.crop = null;
  });
  S.cow.milk = 1;
  S.oven.ready = 'banh';
  S.vac.ready = 'keo';
  S.ga.trung = 2;
  S.giua = 0;
  S.cho.forEach((o) => {
    for (const g in o.need) S.bag[g] = 30;
  });
  window.trai.step(50);
});
{
  const d = await dem(),
    c = await E(() => window.trai.pinCho.map((q) => q[0]));
  dung(d.length <= 3 && c.length > 0, `đang hiện ${d.join(', ')}; chờ ${c.join(', ')}`);
  await anh('bong');
  await E(() => window.trai.soTrai.mo('nay'));
  await cho(300);
  const n = await p.locator('.choNgoai button').count();
  dung(n > 0, `Sổ trại có ${n} việc đang chờ ngoài trại`);
  await p.locator('.choNgoai').scrollIntoViewIfNeeded();
  await anh('so-cho');
  const tr = await E(() => window.trai.S.bag.trung);
  await p.locator('.choNgoai button', { hasText: 'Nhặt trứng' }).click();
  await cho(200);
  await buoc(5);
  dung(
    await E((t) => window.trai.S.bag.trung > t && !window.trai.S.ga.trung, tr),
    'bấm Nhặt trứng trong Sổ là nhặt luôn',
  );
  dung((await dem()).includes('Chuyện ở nhà'), 'chuyện của truyện chính không bị bong bóng khác giành chỗ');
  {
    const c = (...L) => E((x) => window.trai.chonPin(x), L),
      a = await c('Cày thêm luống', 'Giống lạ mới', 'Bác Hagrid mở hầm', 'Bác Hagrid vừa cân', 'Lấy bánh', 'Lấy sữa'),
      b = await c('Giống lạ mới', 'Bác Hagrid mở hầm', 'Bác Hagrid vừa cân'),
      d2 = await c('Cày thêm luống', 'Trò Khảm Ngọc', 'Xe hàng Hẻm Xéo', 'Trận Quidditch');
    dung(a.length === 3 && a[2] === 'Lấy bánh', `nhiều lời mời vẫn chừa một chỗ để lấy hàng: ${a.join(', ')}`);
    dung(
      b.length === 3 && !d2.includes('Trò Khảm Ngọc'),
      `hết việc thì lời mời dùng cả ba chỗ; việc có hẹn đứng trước lời nhờ cày luống: ${d2.join(', ')}`,
    );
  }
  await E(() => document.querySelector('#sheet').close());
}
/* 5. đơn cả mâm và Giao đẹp */
await E(() => {
  const { S, R } = window.trai;
  delete S.than;
  S.order = { ...R.EXTRA.find((q) => q.who === 'percy' && q.need.lua) };
  window.trai.moDon();
});
await cho(300);
dung((await p.locator('#sheet .nhoDep').count()) === 1, 'lần đầu gặp thì có câu giải thích trái tim');
await anh('don-0');
await E(() => {
  document.querySelector('#sheet').close();
  const { S, R, T5 } = window.trai;
  for (const k in S.bag) S.bag[k] = 40;
  const e = R.EXTRA.find((q) => q.who === 'ron' && q.need.banh),
    f = R.EXTRA.find((q) => q.who === 'hagrid' && q.need.bi);
  S.than = { ron: [1, 0], luna: [8, 0] };
  S.cho = [{ ...e, need: { ...e.need, sup: 1 }, them: ['sup', 1], xu: R.giaMam(e.need, ['sup', 1]) }, { ...f }];
  S.bag[T5.kemDep(S, S.cho[1])[0]] = 0;
  S.order = { ...R.EXTRA.find((q) => q.who === 'percy' && q.need.lua) };
});
await E(() => window.trai.moDon());
await cho(400);
await anh('don-1');
dung(
  (await p.locator('#sheet [data-dep="-1"]').count()) === 1 && (await p.locator('#sheet [data-dep="0"]').count()) === 1,
  'đơn đủ hàng và có món kèm thì có nút Giao đẹp',
);
dung(
  (await p.locator('#sheet [data-dep="1"]').count()) === 0 &&
    (await p.locator('#sheet [data-dong="cho-1"] .need.dep').count()) === 1,
  'thiếu món kèm thì chỉ thấy món cần, chưa có nút',
);
dung(await E(() => /Cả mâm/.test(document.querySelector('[data-dong="cho-0"]').innerText)), 'đơn cả mâm có nhãn');
await p.locator('[data-dong="cho-0"]').scrollIntoViewIfNeeded();
await anh('don-2');
dung(
  await E(() => [...document.querySelectorAll('.don .nut')].every((e) => e.scrollWidth <= e.clientWidth + 1)),
  'hàng nút không tràn',
);
{
  const x = await E(() => [window.trai.S.xu, window.trai.R.tien(window.trai.S, window.trai.S.cho[0])]);
  await p.locator('#sheet [data-dep="0"]').click();
  await cho(350);
  const r = await E(() => [window.trai.S.xu, window.trai.S.than.ron[0], document.querySelector('#sheet').innerText]);
  dung(r[0] === x[0] + x[1], 'Giao đẹp không thêm Sickle');
  dung(r[1] === 3 && /Nửa cái bánh/.test(r[2]), 'cả mâm được hai tim, đủ ba tim thì Ron kể chuyện');
  await anh('chuyen');
  await p.click('#sheet .go');
  await cho(300);
  dung(await E(() => !!document.querySelector('[data-dong="chinh"]')), 'nghe xong về lại bảng đơn');
}
{
  await p.locator('#sheet [data-dep="-1"]').click();
  await cho(300);
  dung(
    await E(
      () =>
        window.trai.S.than.percy?.[0] === 1 &&
        /rất cảm động/.test(document.querySelector('#sheet .camOn')?.textContent ?? ''),
    ),
    'đơn chính cũng giao đẹp được, có lời cảm ơn riêng',
  );
  await anh('don-3');
}
await E(() => {
  document.querySelector('#sheet').close();
  window.trai.soTrai.mo('suu');
});
await cho(300);
await p.locator('[data-di="than:"]').click();
await cho(300);
await p.locator('.than summary').nth(2).click();
await cho(200);
await anh('than');
dung(
  await E(
    () =>
      document.querySelectorAll('.than').length === 13 &&
      /Nửa cái bánh/.test(document.querySelectorAll('.than')[2].innerText),
  ),
  'Sổ thân thiết đủ 13 người, đọc lại được chuyện',
);
await E(() => document.querySelector('#sheet').close());
/* 6. khung mái: hàng thẻ đứng yên, món đắt hỏi lại */
{
  p.setDefaultTimeout(6000);
  await E(() => {
    window.trai.S.xu = 60000;
    window.trai.xay.muc = 'tat';
  });
  await p.click('#xay');
  await cho(200);
  await p.click('#khay [data-son]');
  await cho(500);
  await buoc(30);
  const y = () =>
      E(() => {
        const e = document.querySelector('.theAo [data-loai=m]').getBoundingClientRect();
        return [
          Math.round(e.left),
          Math.round(e.top),
          Math.round(e.left + e.width / 2),
          Math.round(e.top + e.height / 2),
        ];
      }),
    a = await y();
  await anh('mai-0');
  await p.click('#khay [data-ao="vay"]');
  await cho(200);
  const b = await y();
  dung(a[0] === b[0] && a[1] === b[1], `ướm mái thì hàng thẻ đứng yên: ${a.slice(0, 2)} và ${b.slice(0, 2)}`);
  await anh('mai-1');
  await p.mouse.click(a[2], a[3]);
  await cho(200);
  dung(
    await E(() => window.trai.S.xu === 60000 && window.trai.xay.ao.loai === 'm'),
    'chạm lại chỗ cũ của thẻ thì sang thẻ, không mua nhầm',
  );
  await p.click('.theAo [data-loai=k]');
  await cho(150);
  await p.click('#khay [data-ao="vay"]');
  await cho(150);
  await p.click('#tay [data-mua]');
  await cho(150);
  dung(
    await E(() => window.trai.S.xu === 60000 && /lần nữa/.test(document.querySelector('[data-mua]').textContent)),
    'từ 5.000 trở lên phải bấm lần nữa',
  );
  await anh('mai-2');
  await p.click('#tay [data-mua]');
  await cho(200);
  dung(await E(() => window.trai.S.xu === 42000 && window.trai.S.ao.nha.k === 'vay'), 'bấm lần hai mới trả 18.000');
}
dung(!loi.length, `không lỗi trang ${loi[0] ?? ''}`);
await dong();
await br.close();
console.log(sai ? `HỎNG ${sai}` : 'sạch');
process.exit(sai ? 1 : 0);
