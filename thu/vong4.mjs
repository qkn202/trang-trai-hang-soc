// node vong4.mjs [dt|pc] : lỗi từ lượt chơi thử thứ tư và phần mới của Đợt 16, làm bằng tay thật: đơn của làng, ba
// chuyện, góp tiền từng phần, liềm, dấu trồng lặp, thư của Bill, mưa ở trại bạn.
import { moTrinhDuyet, moGame, RA } from './trinhduyet.mjs';
const co = process.argv[2] === 'pc' ? { width: 1280, height: 800 } : { width: 390, height: 844 },
  ma = process.argv[2] ?? 'dt';
let sai = 0;
const dung = (dk, ten) => {
  console.log(dk ? 'đạt ' : 'SAI ', ten);
  if (!dk) sai++;
};
const br = await moTrinhDuyet(),
  { page: p, loi, dong } = await moGame(br, { q: '?dung=1&canh=0', w: co.width, h: co.height, cham: false });
const cho = (ms) => p.waitForTimeout(ms),
  anh = (t) => p.screenshot({ path: `${RA}/vong4-${ma}-${t}.jpg`, quality: 80, type: 'jpeg' }),
  E = (f, a) => p.evaluate(f, a),
  buoc = (n) => E((q) => window.trai.step(q), n),
  chu = () => E(() => document.querySelector('#hint').textContent);
const luong = (i, dx = 0, dz = 0, y = 0.15) =>
  E(
    ([q, a, b, h]) => {
      const f = window.trai.field.plots[q];
      return window.trai.toScreen(f.x + a, h, f.z + b);
    },
    [i, dx, dz, y],
  );
/** Diễn hết cảnh đang chạy, chụp một tấm ở giữa. */
const het = async (ten) => {
  let t = null;
  for (let i = 0; i < 500; i++) {
    const r = await E(() => {
      window.trai.step(6);
      return [window.trai.dang, document.querySelector('#loi').hidden ? '' : document.querySelector('#loi').innerText];
    });
    if (r[1] && !t) {
      t = r[1];
      await buoc(20);
      await anh(ten);
    }
    if (!r[0]) return t;
    if (t && i > 60)
      await E(() => {
        window.trai.chay = true;
      });
    await cho(12);
  }
  return t;
};
const trai = (cap) =>
  E((c) => {
    const T = window.trai,
      S = T.S,
      R = T.R;
    S.t = 0.4;
    S.gap = true;
    if (S.story < R.STORY.length) {
      for (let i = 0; i < R.STORY.length; i++) {
        S.story = i;
        S.order = R.STORY[i];
        for (const [g, m] of Object.entries(S.order.need)) S.bag[g] = m;
        R.deliver(S);
      }
      S.story = R.STORY.length;
      for (const k in S.kim) S.kim[k] = 0;
      S.stage = 5;
    }
    S.cu = { ten: 'Thử', cap: c };
    S.capNhan = c;
    S.weather = 'nang';
    T.applyStage(false);
    T.bay();
    T.step(60);
    T.thaMay();
  }, cap);
await trai(8);
await E(() => window.trai.taiHet());
await buoc(30);
/** Bong bóng ten: ở mép màn hình cũng tính, miễn là bấm được thật. */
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

/* 1. ba chuyện ở cấp 8, 10, 12 */
for (const [i, c] of [
  [1, 8],
  [2, 10],
  [3, 12],
]) {
  await trai(c);
  dung(await bam('Chuyện ở nhà'), `cấp ${c} có bong bóng Chuyện ở nhà`);
  await cho(400);
  const t = await het(`chuyen${i}`);
  dung(
    !!t && (await E((n) => window.trai.S.giua === n, i)),
    `xem xong chuyện ${i}: ${(t ?? '').replace(/\s+/g, ' ').slice(0, 60)}`,
  );
  dung(/khay Xây/.test(await chu()), 'báo quà nằm trong khay Xây');
}
/* 2. đơn của làng */
await trai(15);
await buoc(5);
dung(await bam('Làng Ottery nhờ'), 'cấp 15 có bong bóng Làng Ottery nhờ');
await cho(400);
dung(
  await E(() => document.querySelector('#sheet').open && /Phiên chợ/.test(document.querySelector('#sheet').innerText)),
  'bảng đơn của làng mở ra',
);
await anh('lang-1');
await E(() => {
  for (const k in window.trai.S.bag) window.trai.S.bag[k] = 60;
  window.trai.soTrai.lang();
});
{
  const n = await p.locator('#sheet [data-gop]').count();
  dung(n >= 3, `góp được ${n} món`);
  for (let i = 0; i < n; i++) await p.locator('#sheet [data-gop]').first().click();
  await anh('lang-2');
  dung(await p.locator('#sheet [data-giao]').isEnabled(), 'đủ hàng thì chở đi được');
  const xu = await E(() => window.trai.S.xu);
  await p.locator('#sheet [data-giao]').click();
  await cho(300);
  const t = await het('lang-canh');
  dung(
    !!t && (await E((x) => window.trai.S.lang.n === 1 && window.trai.S.xu === x, xu)),
    `giao xong có cảnh: ${(t ?? '').replace(/\s+/g, ' ').slice(0, 60)}`,
  );
  dung(/khay Xây/.test(await chu()), `báo quà: ${await chu()}`);
  await buoc(3);
  await anh('lang-3');
}
await E(() => window.trai.soTrai.mo('nay'));
await cho(300);
await p.locator('details[data-ngan=tuan]>summary').click();
await cho(200);
dung(await E(() => /Đã giúp làng 1 lần/.test(document.querySelector('#sheet').innerText)), 'Sổ trại nhớ đã giúp làng');
await E(() => document.querySelector('#sheet').close());
/* 3. góp tiền từng phần cho món đắt, vật liệu chất dần */
{
  await trai(70);
  await E(() => {
    const S = window.trai.S;
    S.xu = 900000;
    S.lon = { ...S.lon, guong: { bac: 2 } };
    S.lang.xem = 1;
    window.trai.applyStage(false);
    window.trai.soTrai.lon('guong');
  });
  await cho(500);
  const n = p.locator('#sheet [data-xu]');
  dung((await n.count()) === 1, 'có hàng góp tiền công');
  const gia = await E(() => window.trai.K.changKe(window.trai.S, 'guong').xu);
  for (let i = 0; i < 3; i++) {
    await p.locator('#sheet [data-xu]').click();
    await cho(450);
    await p.click('#traCo');
    await cho(450);
  }
  /* phần từ 1.000 Sickle trở lên game hỏi lại */
  dung(
    await E(
      (g) => window.trai.K.soPhan(window.trai.S, 'guong') === 3 && window.trai.S.xu === 900000 - 3 * Math.ceil(g / 5),
      gia,
    ),
    'góp ba phần trừ đúng ba phần',
  );
  await p.locator('#sheet [data-xu]').scrollIntoViewIfNeeded();
  await anh('gop-1');
  await E(() => {
    document.querySelector('#sheet').close();
  });
  await buoc(4);
  const v = await E(() => (window.trai.vatLieu.o.guong ?? []).filter((o) => o.visible).length);
  dung(v === 3, `ba món vật liệu nằm bên suối (${v})`);
  await E(() => {
    const o = window.trai.vatLieu.o.guong[0].position;
    window.trai.quay(o.x, 0.6, o.z, 9);
    window.trai.step(60);
  });
  await anh('gop-2');
  await E(() => {
    window.trai.S.gopXu = { ...window.trai.S.gopXu, coixay: window.trai.K.changKe(window.trai.S, 'coixay').xu };
    window.trai.thaMay();
    window.trai.applyStage(false);
    window.trai.step(40);
  });
}
await E(() => window.trai.soTrai.dat('rung'));
await cho(400);
await anh('dat');
dung(await E(() => /thêm 2 luống/.test(document.querySelector('#sheet').innerText)), 'khu đất nói rõ thêm 2 luống');
await E(() => document.querySelector('#sheet').close());
/* 4. liềm sắc dần: cùng một đường quét, bậc cao cắt được nhiều hơn */
{
  const cat = async (n) => {
    await E((q) => {
      const T = window.trai,
        S = T.S;
      for (const c in T.R.CROPS) if (S.dem[c]) S.dem[c] = 0;
      S.dem.lua = q;
      S.plots.forEach((l) => Object.assign(l, { crop: 'lua', g: 1, wet: 0.9, soil: 2, vun: 0, nuoc: 1, last: null }));
      T.field.plots.forEach((f) => {
        f.cut = null;
      });
      T.field.acc = 9;
      T.thaMay();
      T.step(120);
    }, n);
    const [a, b] = [await luong(0, -1.2, 0), await luong(0, 1.2, 0)];
    await p.mouse.move(...a);
    await p.mouse.down();
    await p.mouse.move(...b, { steps: 14 });
    const k = await E(() => [window.trai.S.plots[0].crop ? window.trai.field.cutShare(0) : 1, window.trai.field.liem]);
    await p.mouse.up();
    await buoc(4);
    return k;
  };
  const a = await cat(0),
    b = await cat(1300);
  dung(
    a[1] === 1 && b[1] > 1.8 && b[0] > a[0] + 0.1,
    `một đường quét: liềm mới ${(a[0] * 100).toFixed(0)}%, liềm bậc ba ${(b[0] * 100).toFixed(0)}%`,
  );
  await E(() => {
    const T = window.trai,
      S = T.S;
    S.dem.lua = 99;
    S.plots.forEach((l) => Object.assign(l, { crop: 'lua', g: 1, wet: 0.9, nuoc: 1 }));
    T.field.acc = 9;
    T.step(20);
    T.thaMay();
  });
  const D = [];
  for (const z of [-0.9, 0, 0.9]) D.push(await luong(0, -1.2, z), await luong(0, 1.2, z));
  await p.mouse.move(...D[0]);
  await p.mouse.down();
  for (const q of D.slice(1)) await p.mouse.move(...q, { steps: 12 });
  await p.mouse.up();
  await buoc(4);
  await cho(1100);
  dung(/quét rộng hơn/.test(await chu()), `lên bậc liềm thì báo: ${await chu()}`);
  await anh('liem');
}
/* 5. dấu trồng lặp trên luống trống */
{
  await E(() => {
    const T = window.trai,
      S = T.S;
    S.plots.forEach((l, i) => Object.assign(l, { crop: null, g: 0, wet: 0.9, soil: 3, last: i % 2 ? 'lua' : 'dau' }));
    document.querySelector('[data-seed=lua]').click();
    T.field.acc = 9;
    T.step(60);
    T.thaMay();
  });
  await cho(200);
  await buoc(40);
  const r = await E(() => [
    window.trai.lap.d.filter((o) => o.visible).length,
    window.trai.S.plots.filter((q) => q.last === 'lua').length,
  ]);
  dung(r[0] === r[1] && r[0] > 0, `dấu trồng lặp trên ${r[0]} luống vụ trước trồng lúa`);
  await anh('lap');
}
/* 6. thư của Bill và Kim thứ mười là hai bong bóng riêng, bấm vào được cả khi trời mưa */
{
  await trai(20);
  await E(() => {
    const T = window.trai,
      S = T.S;
    delete S.cuoi;
    S.weather = 'mua';
    T.step(20);
  });
  dung(await bam('Thư của Bill'), 'có bong bóng Thư của Bill lúc trời mưa');
  await cho(400);
  const t = await het('bill');
  dung(!!t && (await E(() => !!window.trai.S.cuoi)), 'bấm vào thì đọc được thư');
  await E(() => {
    window.trai.S.weather = 'nang';
    window.trai.step(4);
  });
}
/* 7. cửa hàng nói đúng số luống tối đa */
{
  const t = await E(() => {
    const { S, R } = window.trai;
    S.khu = ['ao'];
    const n = R.maxLuong(S);
    S.khu = [];
    return [n, R.maxLuong(S)];
  });
  dung(t[0] === 14 && t[1] === 12, `luống tối đa ${t}`);
}
/* 8. rải đường và hàng rào theo tay */
{
  await E(() => {
    const T = window.trai,
      S = T.S;
    S.xu = 5000;
    S.co.da = 0;
    S.co.rao = 0;
    S.weather = 'nang';
    S.do = S.do.filter(
      (o) => T.R.ITEMS[o.k].nha || ['lo', 'ga', 'chuong', 'kho', 'vac', 'hangsoc', 'xebay', 'cupnha'].includes(o.k),
    );
    T.bay();
    T.thaMay();
    T.step(60);
  });
  await p.click('#xay');
  await cho(500);
  /** Một dải sáu ô trống nằm ngang, không bị nút nào che: điểm chạm đầu và cuối. */
  const dai = () =>
    E(() => {
      const T = window.trai,
        S = T.S,
        R = T.R;
      for (let j = 12; j > -12; j--)
        for (let i = -12; i < 8; i++) {
          if (
            !Array.from({ length: 12 }, (_, q) =>
              R.canPut(S, 'da', { i: i + (q % 6), j: j - (q > 5 ? 1 : 0), r: 0 }),
            ).every(Boolean)
          )
            continue;
          const L = [0, 5].map((q) => {
            const [x, z] = T.tamO('da', { i: i + q, j, r: 0 });
            return T.toScreen(x, 0.1, z);
          });
          if (L.every(([x, y]) => document.elementFromPoint(x, y)?.id === 'view')) return L;
        }
      return null;
    });
  for (const [k, n, ten] of [
    ['da', 6, 'đường đá'],
    ['rao', 3, 'hàng rào'],
  ]) {
    await E((q) => window.trai.xay.lay(q), k);
    await cho(500);
    if (!(await E(() => window.trai.xay.raiTay))) await p.locator('#tay [data-v=rai]').click();
    const d = await dai();
    if (!d) {
      dung(false, 'không thấy dải trống');
      continue;
    }
    const t = await E(
      (q) => [window.trai.S.do.filter((o) => o.k === q).length, window.trai.S.xu, window.trai.view.pan.x],
      k,
    );
    await p.mouse.move(...d[0]);
    await p.mouse.down();
    await p.mouse.move(...d[1], { steps: 5 });
    await p.mouse.up();
    await buoc(4);
    const s = await E(
      (q) => [
        window.trai.S.do.filter((o) => o.k === q).length,
        window.trai.S.xu,
        window.trai.view.pan.x,
        document.querySelector('#tay p').textContent,
      ],
      k,
    );
    dung(
      s[0] - t[0] === n && t[1] - s[1] === n * (k === 'da' ? 8 : 16) && Math.abs(s[2] - t[2]) < 0.05,
      `kéo một đường rải ${s[0] - t[0]} ${ten}: ${s[3]}`,
    );
    await anh(`rai-${k}`);
  }
  await p.locator('#tay [data-v=rai]').click();
  dung(!(await E(() => window.trai.xay.raiTay)), 'thôi rải');
  await E(() => window.trai.xay.close());
}
/* 9. đặt làm thêm món đã có */
{
  await E(() => {
    const { S } = window.trai;
    S.co.quanco = 1;
    S.xu = 5000;
    window.trai.cuaHang.mo('trang');
  });
  await cho(400);
  const n = p.locator('#sheet [data-them=quanco]');
  dung((await n.count()) === 1, 'cửa hàng có hàng làm thêm');
  await n.scrollIntoViewIfNeeded();
  await anh('lamthem');
  await n.click();
  await cho(200);
  dung(await E(() => window.trai.S.co.quanco === 2 && window.trai.S.xu === 4300), 'làm thêm một quân mã, trừ 700');
  await E(() => document.querySelector('#sheet').close());
}
/* 10. phút đầu: đủ lúa thì chữ và bàn tay cùng chỉ nút Giao */
{
  const {
    page: q,
    loi: l2,
    dong: d2,
  } = await moGame(br, { q: '?dung=1&canh=0', w: co.width, h: co.height, cham: false });
  const r = await q.evaluate(async () => {
    const T = window.trai,
      S = T.S;
    S.gap = true;
    S.stats.harvests = 3;
    for (const [g, n] of Object.entries(S.order.need)) S.bag[g] = n;
    const ra = [];
    for (let i = 0; i < 40; i++) {
      T.step(10);
      ra.push(document.querySelector('#hint').textContent);
    }
    return [
      S.story,
      ra.at(-1),
      new Set(ra.slice(-20)).size,
      document.querySelector('#chiTay').className,
      T.lap.d.filter((o) => o.visible).length,
    ];
  });
  dung(
    r[0] === 0 && /Bấm Giao/.test(r[1]) && r[2] === 1 && r[3] === 'tren' && r[4] === 0 && !l2.length,
    `chữ khớp với bàn tay: ${r[1]}`,
  );
  await d2?.();
}
dung(!loi.length, `không lỗi trang ${loi[0] ?? ''}`);
await dong?.();
await br.close();
console.log(sai ? `HỎNG ${sai}` : 'sạch');
process.exit(sai ? 1 : 0);
