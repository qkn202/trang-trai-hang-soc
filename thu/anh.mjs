// node anh.mjs [tên,tên] : chụp trại ở nhiều thời điểm. Tên: xem bảng L.
import { moTrinhDuyet, moGame, song, RA } from './trinhduyet.mjs';
const L = {
  // rộng, cao, dpr, mức nhà, giờ, thời tiết, ngày, pan, zoom
  pc0: [1440, 900, 1, 0, 0.3, 'nang', 1],
  pc4: [1440, 900, 1, 4, 0.3, 'nang', 1],
  chieu: [1440, 900, 1, 3, 0.7, 'nang', 1],
  dem: [1440, 900, 1, 4, 0.86, 'nang', 1],
  sang: [1440, 900, 1, 3, 0.03, 'nang', 2],
  thu: [1440, 900, 1, 4, 0.35, 'nang', 6],
  dong: [1440, 900, 1, 4, 0.3, 'tuyet', 9],
  xuan: [1440, 900, 1, 3, 0.3, 'nang', 13],
  mua: [1440, 900, 1, 3, 0.4, 'mua', 14],
  dt: [390, 844, 2, 3, 0.3, 'nang', 1],
  dtdem: [390, 844, 2, 4, 0.86, 'nang', 1],
  ruong: [1440, 900, 1, 3, 0.3, 'nang', 1, [0, 0, 5], 2.2],
  nha: [1440, 900, 1, 4, 0.35, 'nang', 1, [0.5, 0, -8], 2],
  tiecdem: [1440, 900, 1, 4, 0.86, 'nang', 1, [1.6, 0, -8.6], 2.2],
  trai: [1440, 900, 1, 4, 0.3, 'nang', 5, [-6.5, 0, 0], 2],
  phai: [1440, 900, 1, 4, 0.3, 'nang', 1, [6, 0, -1], 1.9],
};
const b = await moTrinhDuyet();
await song(process.argv[2]?.split(',') ?? Object.keys(L), 4, async (ten) => {
  const [w, h, dpr, st, t, wx, day, pan, zoom] = L[ten],
    { page: p, loi, dong } = await moGame(b, { w, h, dpr });
  const i = await p.evaluate(
    ([st, t, wx, day, pan, zoom]) => {
      const g = window.trai,
        S = g.S;
      S.gap = true;
      S.kim.molly = 0;
      for (let k = 0; k < [0, 1, 2, 5, 6][st]; k++) {
        S.story = k;
        S.order = g.R.STORY[k];
        for (const [a, n] of Object.entries(S.order.need ?? {})) S.bag[a] = n;
        if (S.order.viec) S.viec = S.order.viec[1];
        g.R.deliver(S);
      }
      if (st >= 3) S.do.push({ k: 'den', i: -6, j: 1, r: 0 }, { k: 'den', i: 4, j: 5, r: 0 });
      S.day = day;
      S.t = t;
      S.weather = wx;
      S.plots.forEach((q, n) => {
        if (!q.crop) {
          q.crop = n % 2 ? 'bi' : 'dau';
          q.g = 0.75;
        }
        q.wet = 0.8;
      });
      g.applyStage(false);
      g.bay();
      if (pan) g.view.pan.set(...pan);
      if (zoom) g.view.zoom = zoom;
      g.light.update(0, t, g.R.seasonIndex(day), wx, true);
      document.querySelector('#hint').classList.remove('on');
      g.step(60, 1 / 30);
      return [g.info().calls, g.info().triangles];
    },
    [st, t, wx, day, pan, zoom],
  );
  await p.waitForTimeout(900);
  await p.evaluate(() => window.trai.step(1));
  await p.screenshot({ path: `${RA}${ten}.jpg`, quality: 88, type: 'jpeg' });
  console.log(ten, JSON.stringify(i), loi.length ? loi.join(' | ') : 'sạch lỗi');
  await dong();
});
await b.close();
