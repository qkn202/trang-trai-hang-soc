// node bonnho.mjs [luat] : bốn việc nhỏ. Tên riêng Hang Sóc và Bản Đồ Đạo Tặc không bị viết thường; một đường rải theo
// tay không tiêu tới mức phải hỏi lại (1.000 Sickle);
// mũi tên chỉ thần lùn không đè lên nút hai bên màn hình điện thoại; chạm đơn vào luống có giọt nước lần đầu thì có lời
// giải thích. 'luat': chỉ phần không cần trình duyệt.
const hong = [],
  la = (chu, dung, them = '') => {
    if (!dung) hong.push(chu);
    console.log(dung ? 'được ' : 'HỎNG', chu, them);
  };
const xong = () => {
  console.log(hong.length ? `HỎNG ${hong.length}: ${hong.join(' | ')}` : 'đạt hết');
  process.exit(hong.length ? 1 : 0);
};
{
  const goc = process.env.SRC ?? new URL('../src/', import.meta.url).href,
    R = await import(new URL('rules.js', goc)),
    { TRO } = await import(new URL('luattro.js', goc));
  for (const [k, ten] of [
    ['hangsoc', 'Hang Sóc'],
    ['bando', 'Bản Đồ Đạo Tặc'],
    ['lofloo', 'lò sưởi Floo'],
    ['sanbong', 'sân Quidditch'],
  ])
    la(`tên giữa câu: ${k} là "${ten}"`, R.tenNho(k) === ten, R.tenNho(k));
  la(
    'quà màn 10 của mỗi trò đều là một món có tên',
    Object.values(TRO).every((t) => R.ITEMS[t.ky[0]]?.vi === t.ky[1]),
    Object.values(TRO)
      .filter((t) => R.ITEMS[t.ky[0]]?.vi !== t.ky[1])
      .map((t) => `${t.ky}/${R.ITEMS[t.ky[0]]?.vi}`)
      .join(),
  );
  const s = R.newGame(1);
  s.do.push({ k: 'bando', i: 0, j: 14, r: 0 });
  const v = R.vuong(s, 'hoa', { i: 0, j: 14, r: 0 });
  la('báo vướng giữ tên Bản Đồ Đạo Tặc', v === 'Vướng Bản Đồ Đạo Tặc', v);
}
if (process.argv[2] === 'luat') xong();

const { RA, moGame, moTrinhDuyet, dungMay } = await import('./trinhduyet.mjs'),
  b = await moTrinhDuyet();
/** Mở trại, giao việc truyện tới chương `toi`, dọn cảnh và thẻ giới thiệu. */
async function mo(w, h, toi) {
  const g = await moGame(b, { w, h, q: '?canh=0' }),
    p = g.page,
    E = (...a) => p.evaluate(...a),
    cho = (ms) => p.waitForTimeout(ms);
  p.setDefaultTimeout(9000);
  await E(async (toi) => {
    const q = trai,
      S = q.S;
    await q.dangDu;
    S.gap = true;
    while (S.story < Math.min(toi, q.R.STORY.length)) {
      for (const [k, n] of Object.entries(S.order.need ?? {})) S.bag[k] = n;
      if (S.order.viec) S.viec = S.order.viec[1];
      q.R.deliver(S);
    }
    S.mill = S.mo = true;
    S.stats.harvests = 9;
    S.t = 0.3;
    S.weather = 'nang';
    S.order = { say: 'Thử', need: { banhbi: 90 }, xu: 40 };
    q.applyStage(false);
    q.bay();
  }, toi);
  /** Đợi tới khi không còn cảnh, bảng, thẻ giới thiệu nào bật lên trong n nhịp liền. */
  const yen = async (n) => {
    for (let i = 0, k = 0; i < 60 && k < n; i++) {
      k = (await E(() => {
        let ban = false;
        document.querySelectorAll('dialog[open]').forEach((e) => {
          ban = true;
          e.close();
        });
        if (document.body.classList.contains('canh')) {
          ban = true;
          document.querySelector('#qua').click();
        }
        trai.lun.k = 'an';
        trai.lun.t = 900;
        return ban;
      }))
        ? 0
        : k + 1;
      if (k < n) await cho(350);
    }
  };
  await yen(9);
  await E(() => {
    trai.view.film = null;
  });
  await dungMay(p);
  return { ...g, p, E, cho, yen };
}

/* ---- việc 2: rải theo tay ---- */
for (const [may, w, h] of [
  ['dt', 390, 844],
  ['pc', 1366, 768],
]) {
  const { p, E, cho, yen, loi, dong } = await mo(w, h, 99);
  await E(() => {
    const S = trai.S;
    S.xu = 47_000;
    S.khu = ['ao', 'sau'];
    S.co.hoa = 0;
    trai.bay();
    trai.xay.open();
    trai.xay.lay('hoa');
  });
  await cho(900);
  await yen(2);
  await p.click('#tay [data-v="rai"]');
  await E(() => {
    trai.view.zoom = 0.72;
    trai.view.pan.set(0, 0, 0);
    trai.view.film = null;
  });
  await cho(300);
  await dungMay(p);
  /** Đường ngoằn ngoèo qua các ô cỏ còn trống đang thấy trên màn hình, đi từng hàng. */
  const duong = (n) =>
    E((n) => {
      const q = trai,
        L = [];
      for (let j = -10; j < 40; j++) {
        const hang = [];
        for (let i = -24; i < 24; i++) {
          const o = { i, j, r: 0 };
          if (!q.R.canPut(q.S, 'hoa', o)) continue;
          const [x, z] = q.R.center(q.R.ITEMS.hoa, o),
            [a, c] = q.toScreen(x, 0.1, z);
          if (
            a > 75 &&
            a < innerWidth - 75 &&
            c > 140 &&
            c < innerHeight * 0.69 &&
            /* sát mép màn hình thì trại tự trôi theo ngón tay, đường kéo lệch khỏi các ô đã tính */
            document.elementFromPoint(a, c)?.tagName === 'CANVAS'
          )
            hang.push([x, z]);
        }
        if (j % 2) hang.reverse();
        L.push(...hang);
      }
      return L.slice(0, n);
    }, n);
  /* đang kéo thì máy quay có thể chỉnh khung: tính chỗ từng ô trên màn hình ngay trước khi kéo tới */
  const diem = ([x, z]) => E(([x, z]) => trai.toScreen(x, 0.1, z), [x, z]),
    keo = async (L) => {
      await p.mouse.move(...(await diem(L[0])));
      await p.mouse.down();
      for (const q of L.slice(1)) await p.mouse.move(...(await diem(q)), { steps: 3 });
      await p.mouse.up();
      await cho(300);
      await dungMay(p);
    };
  const so = () =>
    E(() => ({
      xu: trai.S.xu,
      n: trai.S.do.filter((o) => o.k === 'hoa').length,
      kho: trai.S.co.hoa ?? 0,
      chu: document.querySelector('#tay p')?.textContent ?? '',
    }));
  const a = await so(),
    L1 = await duong(70);
  la(`${may}: có đường dài để kéo`, L1.length >= 50, L1.length);
  await keo(L1);
  const c = await so(),
    tieu = a.xu - c.xu;
  la(
    `${may}: một đường kéo tiêu dưới 1.000, dừng sát ngưỡng`,
    tieu < 1000 && tieu >= 1000 - 32,
    `${tieu}, ${c.n - a.n} ô`,
  );
  la(
    `${may}: câu báo`,
    c.chu ===
      `Đã rải ${c.n - a.n} bụi hoa, hết ${tieu.toLocaleString('vi-VN')} Sickle. Kéo thêm một đường nữa nếu muốn rải tiếp.`,
    c.chu,
  );
  await p.screenshot({ path: `${RA}bonnho-rai-${may}.png` });
  const L2 = await duong(12);
  await keo(L2);
  const d = await so();
  la(
    `${may}: đường thứ hai rải tiếp được`,
    d.n > c.n && d.xu < c.xu && c.xu - d.xu < 1000 && !/Kéo thêm/.test(d.chu),
    `${d.n - c.n} ô, ${d.chu}`,
  );
  await E(() => {
    trai.S.co.hoa = 200;
  });
  const L3 = await duong(45);
  await keo(L3);
  const e = await so();
  la(
    `${may}: món trong kho thì không bị dừng`,
    e.n - d.n > 31 && e.xu === d.xu && !/Kéo thêm/.test(e.chu),
    `${e.n - d.n} ô, ${e.chu}`,
  );
  la(`${may}: không lỗi (rải)`, !loi.length, loi.join());
  await dong();
}

/* ---- việc 3: mũi tên chỉ thần lùn ---- */
{
  const { p, E, cho, loi, dong } = await mo(390, 844, 99);
  await E(() => {
    trai.lun.update = () => {};
  });
  for (const [ten, nut] of [
    ['mép phải, chỗ nút Sổ trại', '#trai'],
    ['mép trái, chỗ nút Xây', '#xay'],
  ]) {
    const r = await E((nut) => {
      const q = trai,
        l = q.lun,
        e = document.querySelector(nut).getBoundingClientRect();
      q.S.order = { ...q.R.STORY.find((o) => o.viec?.[0] === 'lun') };
      q.S.viec = 0;
      l.come();
      l.k = 'len';
      const cao = l.cao ?? l.s.h * l.s.k,
        px = e.left + e.width / 2 < innerWidth / 2 ? 32 : innerWidth - 32,
        py = e.top + e.height / 2 + 28;
      let y = cao + 0.25;
      for (let i = 0; i < 4; i++) {
        [l.x, l.z] = q.ground(px, py, y);
        y = cao + 0.25 + (q.groundY?.(l.x, l.z) ?? 0);
      }
      return { px, py, dau: q.toScreen(l.x, y, l.z), nut: [e.left, e.top, e.right, e.bottom] };
    }, nut);
    await cho(900);
    const L = [];
    for (let i = 0; i < 12; i++) {
      L.push(
        await E(() => {
          const g = document.querySelector('#muiLun'),
            m = g.firstChild.getBoundingClientRect(),
            de = [...document.querySelectorAll('#hud nav button:not([hidden])')]
              .filter((e) => {
                const r = e.getBoundingClientRect();
                return r.width && m.left < r.right && m.right > r.left && m.top < r.bottom && m.bottom > r.top;
              })
              .map((e) => e.id);
          return {
            hien: !g.hidden && m.width > 0 && m.left >= 0 && m.right <= innerWidth,
            de,
            xoay: g.style.rotate,
            neo: g.style.translate,
            o: [m.left, m.top, m.right, m.bottom].map(Math.round),
          };
        }),
      );
      await cho(95);
    }
    la(
      `${ten}: đầu lùn nằm ngay chỗ nút (bài thử đặt đúng)`,
      r.dau[0] > r.nut[0] - 19 && r.dau[0] < r.nut[2] + 19 && r.dau[1] - 40 < r.nut[3] && r.dau[1] - 4 > r.nut[1],
      JSON.stringify(r),
    );
    la(
      `${ten}: mũi tên vẫn hiện`,
      L.every((q) => q.hien),
      JSON.stringify(L[0]),
    );
    la(
      `${ten}: không chạm nút nào`,
      L.every((q) => !q.de.length),
      JSON.stringify(L.find((q) => q.de.length) ?? ''),
    );
    const [x, y] = L[0].neo.split(' ').map(parseFloat);
    la(
      `${ten}: đẩy xa đầu lùn hơn 24 thì nghiêng về phía lùn`,
      Math.hypot(x - r.dau[0], y - r.dau[1]) <= 24 || L[0].xoay !== '0deg',
      `${L[0].neo} ${L[0].xoay}`,
    );
    await p.screenshot({ path: `${RA}bonnho-mui-${nut.slice(1)}.png` });
  }
  la('không lỗi (mũi tên)', !loi.length, loi.join());
  await dong();
}

/* ---- việc 4: giọt nước ---- */
const CAU = 'Giọt nước là luống đang khát, cây lớn chậm. Bạn vừa tưới xong rồi.';
for (const toi of [6, 99]) {
  const { p, E, cho, yen, loi, dong } = await mo(390, 844, toi),
    moi = toi === 6,
    ten = moi ? 'người mới' : 'đã qua chương hai';
  const chu = () =>
    E(() =>
      document.querySelector('#hint').classList.contains('on') ? document.querySelector('#hint').textContent : '',
    );
  const kho = async (wet = 0) => {
    await yen(1);
    await E((wet) => {
      const q = trai;
      q.view.film = null;
      q.view.zoom = 1;
      q.view.pan.set(0, 0, 0);
      for (const g of q.folk.all) {
        g.way = null;
        g.sh = { k: 'nha', t: 999 };
        g.x = 6;
        g.z = -9;
      }
      q.vatNho.meo.x = 14;
      q.vatNho.meo.z = 14;
      q.S.weather = 'nang';
      q.S.plots.forEach((p) => {
        Object.assign(p, { crop: 'bi', g: 0.4, wet, soil: 2, last: null, vun: 1 });
        delete p.giup;
      });
      q.nhac(' ', 0.01);
    }, wet);
    await cho(400);
    await dungMay(p);
  };
  const luong = () =>
    E(() => {
      const q = trai;
      let t = null,
        d0 = 1e9;
      q.S.plots.forEach((_, i) => {
        const f = q.field.plots[i],
          [x, y] = q.toScreen(f.x, 0.15, f.z),
          e = document.elementFromPoint(x, y),
          d = Math.hypot(x - innerWidth / 2, y - innerHeight * 0.55);
        if (e?.tagName === 'CANVAS' && d < d0) {
          d0 = d;
          t = [i, x, y];
        }
      });
      return t;
    });
  const uot = (i) => E((i) => trai.S.plots[i].wet > 0.9, i),
    cham = async (x, y) => {
      await p.touchscreen.tap(x, y);
      await cho(250);
    };
  if (moi) {
    la('người mới còn trước chương hai', await E(() => trai.S.story < trai.R.CHUONG2));
    await kho();
    let [i, x, y] = await luong();
    await E(() => trai.nhac('Lời báo khác.', 4));
    await cham(x, y);
    la('đang có lời báo khác: tưới mà không đè', (await uot(i)) && (await chu()) === 'Lời báo khác.', await chu());
    await kho();
    [i, x, y] = await luong();
    await p.mouse.move(x - 34, y);
    await p.mouse.down();
    await p.mouse.move(x + 34, y, { steps: 8 });
    await p.mouse.up();
    await cho(250);
    la('quét thì tưới, không có lời giải thích', (await uot(i)) && (await chu()) !== CAU, await chu());
    await kho(0.2);
    [i, x, y] = await luong();
    await cham(x, y);
    la('luống hơi khô chưa có giọt nước thì không giải thích', (await uot(i)) && (await chu()) !== CAU, await chu());
  }
  await kho();
  let [i, x, y] = await luong();
  await cham(x, y);
  la(
    `${ten}: chạm đơn tưới được${moi ? ' và có lời giải thích' : ', không giải thích'}`,
    (await uot(i)) && ((await chu()) === CAU) === moi,
    await chu(),
  );
  if (moi) await p.screenshot({ path: `${RA}bonnho-nuoc.png` });
  if (moi) {
    await cho(3800);
    la('lời giải thích còn đó sau 4 giây', (await chu()) === CAU);
    await cho(1800);
    la('rồi tự tắt', (await chu()) !== CAU);
    await kho();
    [i, x, y] = await luong();
    await cham(x, y);
    la('lần chạm sau không nhắc nữa', (await uot(i)) && (await chu()) !== CAU, await chu());
  }
  la(`${ten}: không lỗi`, !loi.length, loi.join());
  await dong();
}
await b.close();
xong();
