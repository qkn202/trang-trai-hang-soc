// node xoay.mjs [dt|pc|ngang] : xoay góc nhìn. Hai ngón vặn, chụm không làm xoay, chuột phải kéo, phím Q và E, la bàn
// trả về, kéo bản đồ và gặt vẫn đúng chỗ ngón tay.
import { moGame, moTrinhDuyet, RA, song } from './trinhduyet.mjs';
let sai = 0;
const dung = (dk, ten, them = '') => {
  if (!dk) {
    sai++;
    console.log('SAI', ten, typeof them === 'string' ? them : JSON.stringify(them));
  }
};
const b = await moTrinhDuyet();
await song(
  [
    ['dt', 390, 844],
    ['pc', 1280, 760],
    ['ngang', 844, 390],
    ['nho', 320, 568],
  ].filter(([k]) => !process.argv[2] || process.argv[2] === k),
  3,
  async ([k, w, h]) => {
    const { page: p, loi, dong } = await moGame(b, { w, h, dpr: 1, cham: true, q: '?cap=5&canh=0&dung=1' }),
      chup = (n) => p.screenshot({ path: `${RA}xoay-${k}-${n}.jpg`, type: 'jpeg', quality: 84 }),
      goc = () =>
        p.evaluate(() => {
          trai.step(90);
          return +trai.view.goc.toFixed(3);
        }),
      ve = () => p.evaluate(() => trai.step(1));
    await p.evaluate(async () => {
      const { S, R } = trai;
      await trai.dayDu;
      await trai.dangDu;
      S.gap = true;
      S.mo = true;
      S.story = R.STORY.length;
      S.stage = 5;
      for (const x in S.kim) S.kim[x] = 0;
      S.khu = ['ao', 'doi', 'vuon'].filter((q) => R.coKhu);
      S.order = { ...R.EXTRA[2] };
      S.can = { lua: 1, dau: 1, bi: 1 };
      S.vat = { ngay: S.day, nghe: [], vong: [] };
      S.weather = 'nang';
      S.t = 0.4;
      S.plots.forEach((q, i) => Object.assign(q, { crop: ['lua', 'dau', 'bi'][i % 3], g: 1, wet: 0.8, nuoc: 1 }));
      trai.applyStage(false);
      trai.bay();
      trai.step(20);
    });
    await chup('0');
    await p.evaluate(() => {
      trai.view.gocDich = -0.62;
    });
    dung((await goc()) === -0.62, `${k} xoay trái`);
    await chup('1trai');
    await p.evaluate(() => {
      trai.view.gocDich = 0.62;
    });
    await goc();
    await ve();
    await chup('2phai');
    dung(await p.evaluate(() => !document.querySelector('#laBan').hidden), `${k} la bàn hiện`);
    dung(
      await p.evaluate(() => {
        const r = [...document.querySelectorAll('header > *')]
          .map((e) => e.getBoundingClientRect())
          .filter((r) => r.width);
        return r.every(
          (a, i) =>
            a.right <= innerWidth + 1 && r.every((c, j) => j <= i || a.right <= c.left + 1 || a.bottom <= c.top + 1),
        );
      }),
      `${k} hàng nút trên cùng`,
    );
    /* gặt trong lúc đang xoay */
    const D = await p.evaluate(() => {
      trai.view.film = null;
      const diem = (f) =>
          [-0.9, -0.3, 0.3, 0.9].flatMap((dz, n) =>
            (n % 2 ? [1.2, -1.2] : [-1.2, 1.2]).map((dx) => trai.toScreen(f.x + dx, 0.3, f.z + dz).slice(0, 2)),
          ),
        i = trai.S.plots.findIndex((q, j) => {
          const [x, y] = diem(trai.field.plots[j])[0],
            e = document.elementFromPoint(x, y);
          return e?.id === 'view' || e?.closest('#pins');
        });
      window.oGat = i;
      return diem(trai.field.plots[i]);
    });
    await p.mouse.move(...D[0]);
    await p.mouse.down();
    for (const d of D.slice(1)) await p.mouse.move(...d, { steps: 6 });
    await p.mouse.up();
    dung(
      await p.evaluate(() => !trai.S.plots[window.oGat].crop),
      `${k} gặt lúc đang xoay`,
      await p.evaluate(() =>
        JSON.stringify([
          window.oGat,
          trai.S.plots.map((q) => `${q.crop} ${q.g}`),
          trai.view.film,
          trai.view.zoom,
          document.querySelector('#hint').innerText,
        ]),
      ),
    );
    /* kéo bản đồ: điểm dưới tay đi theo tay */
    const keo = await p.evaluate(() => {
      trai.step(1);
      const c = document.querySelector('#view'),
        P = (t, x, y) =>
          c.dispatchEvent(
            new PointerEvent(t, { pointerId: 9, clientX: x, clientY: y, isPrimary: true, bubbles: true }),
          ),
        a = trai.ground(innerWidth * 0.8, innerHeight * 0.5);
      P('pointerdown', innerWidth * 0.8, innerHeight * 0.5);
      P('pointermove', innerWidth * 0.8 - 40, innerHeight * 0.5 + 24);
      trai.step(1);
      const q = trai.ground(innerWidth * 0.8 - 40, innerHeight * 0.5 + 24);
      P('pointerup', innerWidth * 0.8 - 40, innerHeight * 0.5 + 24);
      trai.view.pan.set(0, 0, 0);
      trai.step(1);
      return Math.hypot(a[0] - q[0], a[1] - q[1]);
    });
    dung(keo < 0.5, `${k} kéo bản đồ lệch`, keo.toFixed(2));
    await p.click('#laBan');
    dung(
      (await goc()) === 0 && (await p.evaluate(() => document.querySelector('#laBan').hidden)),
      `${k} la bàn trả về`,
    );
    if (k !== 'nho') {
      await p.keyboard.press('q');
      dung((await goc()) === -0.2, `${k} phím Q`);
      await p.keyboard.press('e');
      await p.keyboard.press('e');
      dung((await goc()) === 0.2, `${k} phím E`);
      await p.evaluate(() => {
        trai.view.gocDich = 0;
      });
      await goc();
    }
    await p.mouse.move(w * 0.7, h * 0.35);
    await p.mouse.down({ button: 'right' });
    await p.mouse.move(w * 0.7 - 80, h * 0.35, { steps: 5 });
    await p.mouse.up({ button: 'right' });
    dung(
      Math.abs((await goc()) - 0.36) < 0.02,
      `${k} chuột phải`,
      await p.evaluate(
        ([x, y]) => JSON.stringify([trai.view.goc, document.elementFromPoint(x, y)?.outerHTML.slice(0, 90)]),
        [w * 0.7, h * 0.35],
      ),
    );
    await p.evaluate(() => {
      trai.view.gocDich = 0;
    });
    await goc();
    /* hai ngón thật */
    const c = await p.context().newCDPSession(p),
      cx = w * 0.5,
      cy = h * 0.42,
      cham = (t, a, r) =>
        c.send('Input.dispatchTouchEvent', {
          type: t,
          touchPoints:
            t === 'touchEnd'
              ? []
              : [0, Math.PI].map((q, id) => ({ x: cx + Math.cos(a + q) * r, y: cy + Math.sin(a + q) * r, id })),
        });
    await cham('touchStart', 0.2, 60);
    for (let i = 1; i <= 10; i++) await cham('touchMove', 0.2 + i * 0.006, 60 + i * 5);
    await cham('touchEnd');
    const z = await p.evaluate(() => trai.view.zoom);
    dung((await goc()) === 0 && z > 1.4, `${k} chụm để phóng không được xoay`, String(z));
    await p.evaluate(() => {
      trai.view.zoom = 1;
    });
    await cham('touchStart', 0.2, 80);
    for (let i = 1; i <= 12; i++) await cham('touchMove', 0.2 + i * 0.045, 80);
    await cham('touchEnd');
    const g = await goc();
    dung(
      Math.abs(g) > 0.3 && Math.abs((await p.evaluate(() => trai.view.zoom)) - 1) < 0.05,
      `${k} vặn hai ngón`,
      String(g),
    );
    /* thu nhỏ hết cỡ, kéo tới bốn góc, ba hướng nhìn: hàng điểm sát đáy khung vẫn nằm trên đất (đất rộng x ±42, z
       tới 24) */
    const ho = await p.evaluate(() => {
      const c = document.querySelector('#view'),
        R = [],
        P = (t, x, y) =>
          c.dispatchEvent(
            new PointerEvent(t, { pointerId: 9, clientX: x, clientY: y, isPrimary: true, bubbles: true }),
          );
      for (const g of [0, 0.62, -0.62])
        for (const [dx, dy] of [
          [1, -1],
          [-1, -1],
          [1, 1],
          [-1, 1],
        ]) {
          trai.view.pan.set(0, 0, 0);
          trai.view.zoom = 1;
          trai.view.gocDich = trai.view.goc = g;
          for (let i = 0; i < 12; i++) c.dispatchEvent(new WheelEvent('wheel', { deltaY: 200, cancelable: true }));
          const X = innerWidth / 2,
            Y = innerHeight * 0.4;
          P('pointerdown', X, Y);
          for (let i = 1; i < 30; i++) P('pointermove', X + dx * i * 30, Y + dy * i * 30);
          P('pointerup', X, Y);
          trai.step(60);
          for (let i = 0; i <= 10; i++) {
            const [x, z] = trai.ground((innerWidth * i) / 10, innerHeight - 1);
            if (Math.abs(x) > 42 || z > 24) R.push([g, dx, dy, i, x.toFixed(1), z.toFixed(1)].join(' '));
          }
        }
      trai.view.pan.set(0, 0, 0);
      trai.view.zoom = 1;
      trai.view.gocDich = trai.view.goc = 0;
      trai.step(2);
      return R;
    });
    dung(!ho.length, `${k} lộ mép đất`, `${ho.length} điểm: ${ho.slice(0, 4).join(' ; ')}`);
    /* cảnh kể chuyện luôn nhìn thẳng */
    dung(
      await p.evaluate(() => {
        trai.quay(0, 1, 0, 14);
        trai.step(80);
        return trai.view.goc === 0;
      }),
      `${k} cảnh phim nhìn thẳng`,
    );
    dung(!loi.length, `${k} lỗi`, loi.slice(0, 3));
    await dong();
  },
);
await b.close();
console.log(sai ? `${sai} chỗ sai` : 'sạch');
process.exit(sai ? 1 : 0);
