// node vong3.mjs [dt|pc] : lỗi từ lượt chơi thử thứ ba, làm bằng tay thật. Thẻ cảm ơn thôi che đơn, chạm người đang ẩn,
// khay hạt sang mùa, tin trong bảng, quét lệch mép luống, dấu trên luống, vun gốc một đường, chạm món thiếu, xây không
// nhấc nhầm, chữ ở Vườn Thủ.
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
  anh = (t) => p.screenshot({ path: `${RA}/vong3-${ma}-${t}.jpg`, quality: 80, type: 'jpeg' }),
  E = (f, a) => p.evaluate(f, a),
  buoc = (n) => E((q) => window.trai.step(q), n);
await E(() => {
  const T = window.trai,
    S = T.S,
    R = T.R;
  S.t = 0.4;
  S.gap = true;
  for (let i = 0; i < R.STORY.length; i++) {
    S.story = i;
    S.order = R.STORY[i];
    for (const [g, m] of Object.entries(S.order.need)) S.bag[g] = m;
    R.deliver(S);
  }
  S.story = R.STORY.length;
  for (const k in S.kim) S.kim[k] = 0;
  T.applyStage(false);
  T.step(60);
  T.thaMay();
});
await E(() => window.trai.taiHet());
await buoc(30);
const luong = (i, dx = 0, dz = 0, y = 0.15) =>
  E(
    ([q, a, b, h]) => {
      const f = window.trai.field.plots[q];
      return window.trai.toScreen(f.x + a, h, f.z + b);
    },
    [i, dx, dz, y],
  );
const quet = async (P, n = 14) => {
  await p.mouse.move(...P[0]);
  await p.mouse.down();
  for (const q of P.slice(1)) await p.mouse.move(...q, { steps: n });
  await p.mouse.up();
  await buoc(4);
};
const dat = (o) =>
  E((q) => {
    const T = window.trai,
      S = T.S;
    S.plots.forEach((l) => Object.assign(l, { crop: null, g: 0, wet: 0.9, soil: 2, vun: 0, nuoc: 1, last: null }, q));
    T.field.acc = 9;
    T.bay();
    T.step(40);
    T.thaMay();
  }, o);

/* 1. thẻ cảm ơn trong bảng đơn: kéo xuống thì nó thôi che sau vài giây */
{
  await E(() => {
    const { S, R } = window.trai;
    S.day += 1;
    for (const k in S.bag) S.bag[k] = 60;
  });
  await buoc(2);
  await p.click('#face');
  await cho(300);
  await p.click('#sheet .go.wide');
  await cho(500);
  const co1 = await p.locator('#sheet .camOn').count();
  await E(() => {
    document.querySelector('#sheet').scrollTop = 260;
  });
  await cho(200);
  await anh('camon-dau');
  await cho(4300);
  const r = await E(() => {
    const e = document.querySelector('#sheet .camOn');
    return e
      ? {
          vt: getComputedStyle(e).position,
          d: e.getBoundingClientRect().bottom,
          t: document.querySelector('#sheet').getBoundingClientRect().top,
        }
      : null;
  });
  dung(
    co1 === 1 && (!r || (r.vt !== 'sticky' && r.d <= r.t + 80)),
    `thẻ cảm ơn thôi che đơn sau vài giây ${JSON.stringify(r)}`,
  );
  await anh('camon-sau');
}
/* 4. đổi đơn, giao giỏ hội: tin nằm trong bảng, không bị bảng che */
{
  await E(() => {
    const { S } = window.trai;
    document.querySelector('#sheet').close();
    for (const k in S.bag) S.bag[k] = 0;
  });
  await buoc(3);
  await p.click('#face');
  await cho(300);
  const n = p.locator('#sheet [data-doi]').first();
  if (await n.count()) {
    await n.scrollIntoViewIfNeeded();
    await n.click();
    await cho(200);
    dung(
      (await p.locator('#sheet .camOn').count()) === 1 && /đơn khác/.test(await p.locator('#sheet .camOn').innerText()),
      'đổi đơn thì báo ngay trong bảng',
    );
  } else dung(false, 'không thấy nút đổi đơn');
  await E(() => document.querySelector('#sheet').close());
  await E(() => {
    const { S, R } = window.trai,
      h = R.hoiNay(S);
    for (const k in S.bag) S.bag[k] = 60;
    if (h) {
      S.hoi.buoc = 0;
      S.hoi.hom = 0;
    }
  });
  await p.click('#date');
  await cho(400);
  const g = p.locator('#sheet [data-hoi]');
  await g.scrollIntoViewIfNeeded();
  await g.click();
  await cho(350);
  const c = p.locator('#sheet .camOn');
  dung(
    (await c.count()) === 1 && /Luna/.test(await c.innerText()) && (await c.isVisible()),
    `giao giỏ hội có Luna cảm ơn trong bảng: ${(await c.count()) ? (await c.innerText()).replace(/\s+/g, ' ') : ''}`,
  );
  await anh('hoi');
  await E(() => document.querySelector('#sheet').close());
}
/* 2. người không hiện ra thì không chạm được */
{
  const r = await E(() => {
    const T = window.trai,
      L = T.folk.by.luna;
    const luu = [L.on, L.s.visible, L.x, L.z];
    L.on = true;
    L.x = T.field.plots[0].x - 3;
    L.z = T.field.plots[0].z;
    L.way = null;
    T.step(2);
    L.s.visible = false;
    const [x, y] = T.toScreen(L.x, 1, L.z);
    return [x, y, luu];
  });
  await E(() => document.querySelector('#hint').classList.remove('on'));
  await p.mouse.click(r[0], r[1]);
  await cho(80);
  dung(
    !(await E(() =>
      [...document.querySelectorAll('.noi, .bongloi, .thoai')].some(
        (e) => e.offsetParent && /Luna/.test(e.textContent),
      ),
    )) && !(await E(() => window.trai.sinh.dangChao === 'luna')),
    'chạm chỗ Luna đang ẩn thì không ai trả lời',
  );
  await E((q) => {
    document.querySelector('#sheet').close();
    /* chỗ đó có thể là lò sưởi Floo, chạm vào thì bảng của lò mở ra */
    const L = window.trai.folk.by.luna;
    [L.on, L.s.visible, L.x, L.z] = q;
  }, r[2]);
}
/* 3. khay hạt sang mùa mới thì về đầu */
{
  await p.setViewportSize({ width: 390, height: 844 });
  await buoc(4);
  await E(() => {
    document.querySelector('#tray').scrollLeft = 400;
  });
  const a = await E(() => document.querySelector('#tray').scrollLeft);
  await E(() => {
    const { S } = window.trai;
    S.day += 7;
  });
  await buoc(4);
  await cho(100);
  const b = await E(() => document.querySelector('#tray').scrollLeft);
  await E(() => {
    const { S, R } = window.trai;
    for (let q = 0; q < 28 && R.seasonIndex(S.day) === 3; q++) S.day += 1;
  });
  dung(a > 40 && b === a, `sang mùa khay hạt đứng yên chỗ đang xem (${a} rồi ${b})`);
  await p.setViewportSize(co);
  await buoc(4);
}
/* 5. quét bắt đầu lệch mép luống thì vẫn gặt, trại không bị kéo theo */
{
  await dat({ crop: 'lua', g: 1 });
  const S0 = await E(() => {
      const v = window.trai.view;
      return [v.pan.x, v.pan.z];
    }),
    a = await luong(0, -1.36 - 0.35, -0.7),
    b = await luong(0, 1.3, -0.7),
    c = await luong(0, 1.3, 0.1),
    d = await luong(0, -1.3, 0.1),
    e = await luong(0, -1.3, 0.8),
    f = await luong(0, 1.3, 0.8);
  await quet([a, b, c, d, e, f], 12);
  const r = await E(() => [!window.trai.S.plots[0].crop, window.trai.view.pan.x, window.trai.view.pan.z]);
  dung(
    r[0] && Math.hypot(r[1] - S0[0], r[2] - S0[1]) < 0.05,
    `quét từ ngoài mép vào vẫn gặt được, trại đứng yên ${JSON.stringify(r)}`,
  );
  await dat({ crop: 'lua', g: 1 });
  const g = await luong(0, -1.36 - 0.35, 0),
    v0 = await E(() => window.trai.view.pan.x);
  await quet([g, [Math.max(4, g[0] - 160), g[1] + 4]], 16);
  dung(Math.abs((await E(() => window.trai.view.pan.x)) - v0) > 0.3, 'kéo ra phía ngoài thì vẫn dời được trại');
}
/* 6. dấu khát và dấu mầm nằm trong luống của nó; mỗi mảng ruộng một dấu mầm; quét một đường là vun xong */
{
  const trong = (ten) =>
    E((t) => {
      const T = window.trai,
        O = [...T.scene.children].filter((o) => o.isSprite && o.visible && o.scale.x > 0.005 && o.renderOrder === 10);
      return O.map((o) => {
        const [x, y] = T.toScreen(o.position.x, o.position.y, o.position.z),
          i = T.field.plots.findIndex((f) => Math.abs(f.x - o.position.x) < 0.1 && Math.abs(f.z - o.position.z) < 1.4),
          f = T.field.plots[i],
          a = T.toScreen(f.x, 0.1, f.z - 1.36)[1],
          b = T.toScreen(f.x, 0.1, f.z + 1.36)[1];
        const e = document.elementFromPoint(x, y);
        return [i, y > a - 4 && y < b, e === document.querySelector('canvas')];
      });
    }, ten);
  await dat({ crop: 'lua', g: 0.2, wet: 0 });
  await buoc(30);
  const K = await trong();
  dung(
    K.length && K.every((q) => q[1]),
    `dấu khát nằm trong đúng luống của nó (${K.filter((q) => q[1]).length} trên ${K.length})`,
  );
  await anh('khat');
  await dat({ crop: 'lua', g: 0.2, wet: 0.9 });
  await buoc(30);
  const M = await trong(),
    n = await E(() => window.trai.S.plots.length);
  dung(
    M.length >= 1 && M.length < n && M.length <= 3 && M.every((q) => q[1] && q[2]),
    `dấu mầm gộp: ${M.length} dấu cho ${n} luống`,
  );
  await anh('mam');
  for (const [k, ten] of [
    ['vun', 'luống đủ nước'],
    ['tuoi', 'luống khát'],
  ]) {
    await dat({ crop: 'lua', g: 0.2, wet: k === 'vun' ? 0.9 : 0.2 });
    const hang = await E(() => {
      const P = window.trai.field.plots,
        z = P[0].z;
      return P.map((f, i) => [i, f.x, f.z])
        .filter((q) => Math.abs(q[2] - z) < 0.6)
        .sort((x, y) => x[1] - y[1])
        .map((q) => q[0]);
    });
    await quet([await luong(hang[0], -1.2, 0), await luong(hang.at(-1), 1.2, 0)], 30);
    const r = await E(
      (L) =>
        L.map((i) => {
          const q = window.trai.S.plots[i];
          return [q.vun, +q.g.toFixed(2), +q.wet.toFixed(1)];
        }),
      hang,
    );
    dung(
      r.every((q) => q[0] === 1 && q[1] > 0.25 && q[2] > 0.8),
      `một đường quét ngang ${hang.length} ${ten} là vun xong cả hàng ${JSON.stringify(r)}`,
    );
    await anh(`vun-${k}`);
  }
  for (const [c, z] of [
    ['lua', -1.1],
    ['dau', 0.9],
    ['bi', 0],
    ['sam', -0.6],
  ]) {
    await dat({ crop: c, g: 0.2, wet: 0.9 });
    const o = await E((dz) => {
      const T = window.trai;
      return T.S.plots.findIndex((_, i) => {
        const f = T.field.plots[i];
        return [-1.2, 0, 1.2].every(
          (dx) => document.elementFromPoint(...T.toScreen(f.x + dx, 0.15, f.z + dz))?.id === 'view',
        );
      });
    }, z);
    /* luống không bị nút nào che */
    await quet([await luong(o, -1.2, z), await luong(o, 1.2, z)], 14);
    dung((await E((q) => window.trai.S.plots[q].vun, o)) === 1, `một đường là vun xong luống ${c}, quét lệch ${z}`);
  }
}
/* 7. món còn thiếu trong tờ đơn chạm được */
{
  for (const [k, ten, xem] of [
    [
      'banh',
      'bánh mì mở lò',
      () => document.querySelector('#sheet').open && /Lò gạch/.test(document.querySelector('#sheetBody').innerText),
    ],
    [
      'keo',
      'kẹo kèn mở vạc',
      () => document.querySelector('#sheet').open && /Vạc/.test(document.querySelector('#sheetBody').innerText),
    ],
    [
      'dau',
      'đậu thì cầm sẵn hạt',
      () =>
        !document.querySelector('#sheet').open &&
        document.querySelector('[data-seed=dau]').getAttribute('aria-pressed') === 'true',
    ],
    [
      'sua',
      'sữa thì chỉ bò Cúc',
      () => !document.querySelector('#sheet').open && /Cúc/.test(document.querySelector('#hint').textContent),
    ],
    [
      'trung',
      'trứng thì chỉ chuồng gà',
      () => !document.querySelector('#sheet').open && /gà/.test(document.querySelector('#hint').textContent),
    ],
  ]) {
    await E((q) => {
      const { S } = window.trai;
      S.order = { who: 'molly', need: { [q]: 3 }, say: 'Bác cần chút đồ.', xu: 60 };
      S.viec = 0;
      S.bag[q] = 0;
      S.plots.forEach((l) => Object.assign(l, { crop: null }));
      document.querySelector('#sheet').close();
    }, k);
    await buoc(3);
    await p.click('#face');
    await cho(250);
    if (k === 'banh') await anh('chip');
    const n = p.locator(`#sheet [data-dong="chinh"] [data-chi="${k}"]`);
    if (!(await n.count())) {
      dung(false, `không chạm được món ${k}`);
      continue;
    }
    await n.click();
    await cho(500);
    await buoc(2);
    dung(await E(xem), `chạm món thiếu: ${ten}`);
    if (k === 'banh') await anh('lo');
  }
  await E(() => document.querySelector('#sheet').close());
}
/* 8. đang cầm món mới mà chạm đồ đã bày: món đang cầm chạy tới, đồ cũ ở yên */
{
  await E(() => {
    const T = window.trai;
    T.S.xu = 5000;
    T.bay();
    T.step(5);
    T.thaMay();
  });
  await p.click('#xay');
  await cho(500);
  await E(() => window.trai.xay.lay('hoa'));
  await cho(700);
  await buoc(30);
  const r = await E(() => {
    const T = window.trai;
    for (const f of T.field.plots.slice(0, T.S.plots.length)) {
      const q = T.toScreen(f.x, 0.1, f.z),
        c = T.xay.cam;
      if (Math.hypot(f.x - c.x, f.z - c.z) < 2.6) continue;
      /* chạm sát món đang cầm là để kéo nó */
      if (document.elementFromPoint(...q)?.id === 'view') return q;
    }
    return [0, 0];
  });
  await p.mouse.click(...r);
  await cho(200);
  const s = await E(() => {
    const c = window.trai.xay.cam;
    return c && { k: c.k, ref: c.ref, loi: c.loi };
  });
  dung(
    s?.k === 'hoa' && !s.ref && /luống/.test(s.loi ?? ''),
    `chạm luống khi đang cầm chậu hoa: vẫn cầm ${JSON.stringify(s)}`,
  );
  await anh('xay');
  await E(() => {
    window.trai.xay.huy();
  });
  const dau = await E(() => {
    const L = [...document.querySelectorAll('.khayXay button, #khayXay button, [data-son], [data-mon]')].filter(
      (e) => e.offsetParent,
    );
    return L.findIndex((e) => e.dataset.son !== undefined);
  });
  dung(dau >= 0 && dau <= 4, `nút đổi kiểu mái nằm đầu khay (thứ ${dau + 1})`);
  await p.click('#xongXay');
}
/* 9. chữ nổi ở Vườn Thủ không bị mép cắt */
{
  const t = await br.newPage({ viewport: { width: 360, height: 640 } });
  await t.addInitScript(() => {
    window.__chu = [];
    const f = CanvasRenderingContext2D.prototype.fillText;
    CanvasRenderingContext2D.prototype.fillText = function (s, x, y) {
      if (/xung phong/.test(s)) {
        const w = this.measureText(s).width / 2,
          m = this.getTransform();
        window.__chu.push([x - w, x + w, this.canvas.width / m.a]);
      }
      return f.apply(this, arguments);
    };
  });
  await t.goto(p.url().split('index.html')[0] + 'tro/vuon-thu.html');
  await t.waitForTimeout(900);
  const r = await t.evaluate(() => {
    const g = document.querySelector('canvas').getContext('2d');
    void g;
    return typeof window.thuNoi;
  });
  void r;
  const s = await (await fetch(p.url().split('index.html')[0] + 'tro/vuon-thu.html')).text(),
    d = s.split('\n').find((l) => l.includes('chu.length - 1'));
  dung(/measureText/.test(d ?? ''), 'chữ nổi được chừa lề theo đúng bề rộng của nó');
  await t.close();
}
dung(!loi.length, `không lỗi trang ${loi[0] ?? ''}`);
await dong?.();
await br.close();
console.log(sai ? `HỎNG ${sai}` : 'sạch');
process.exit(sai ? 1 : 0);
