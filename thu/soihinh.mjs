// node soihinh.mjs [nhóm,nhóm] : chụp những chỗ hay bị chê về hình (bướm, tán cây, cây trồng, đêm, đông, đám đông, máy
// nhỏ) để so trước và sau khi sửa.
// Ảnh ở thu/out/soi/<TEN>-*.jpg, TEN lấy từ biến môi trường (mặc định "nay"). Nhóm: ruong, cay, dem, dong, nguoi, may.
import { moTrinhDuyet, moGame, song, RA } from './trinhduyet.mjs';
import { mkdirSync } from 'node:fs';
const D = `${RA}soi/`,
  T = process.env.TEN ?? 'nay',
  NHOM = (process.argv[2] ?? 'ruong,cay,dem,dong,nguoi,may').split(',');
mkdirSync(D, { recursive: true });
/** Trại đã xong truyện, đủ người, đủ cây ở mọi tuổi; đồng hồ và may rủi cố định để hai lần chụp giống nhau. */
const dung = async ({ t, ngay, troi, buoi }) => {
  const g = window.trai,
    S = g.S,
    R = g.R;
  await g.dangDu;
  S.gap = true;
  S.story = R.STORY.length;
  S.stage = 5;
  S.mill = S.mo = true;
  S.order = R.EXTRA[7];
  for (const k in S.kim) S.kim[k] = 0;
  S.t = t;
  S.day = ngay;
  S.weather = troi ?? 'nang';
  S.xu = 9000;
  const L = [
    ['lua', 1],
    ['lua', 1],
    ['bi', 0.35],
    ['dau', 0.5],
    ['bi', 1],
    ['dau', 1],
    ['ken', 1],
    ['dautay', 1],
    ['nhay', 1],
  ];
  S.plots.forEach((p, i) => {
    const [c, q] = L[i % L.length];
    Object.assign(p, { crop: c, g: q, wet: 1 });
  });
  g.applyStage(false);
  g.bay();
  g.view.film = null;
  for (let i = 0; i < 160; i++) g.step(1 / 20);
  S.t = t;
  S.day = ngay;
  if (buoi) S.weather = buoi;
  for (let i = 0; i < 30; i++) g.step(1 / 30);
};
const CANH = {
  ruong: [
    1440,
    900,
    { t: 0.3, ngay: 1 },
    [
      ['ruong', 0, 1.6, 12],
      ['luamach', -1.2, 3.4, 6.5],
      ['binon', 1.4, 0.4, 6.5],
    ],
  ],
  cay: [
    1440,
    900,
    { t: 0.3, ngay: 1 },
    [
      ['cayha', -9, 1, 15],
      ['cayhagan', -6.5, -4.2, 8],
    ],
    [
      { t: 0.3, ngay: 5 },
      [
        ['caythu', -9, 1, 15],
        ['caythugan', -6.5, -4.2, 8],
        ['thong', 9, -13, 14],
      ],
    ],
  ],
  dem: [
    1440,
    900,
    { t: 0.95, ngay: 1 },
    [
      ['dem', 0.5, -3.5, 30],
      ['tiec', 2.6, -8, 13],
      ['denruong', 0, 1.5, 13],
      ['nen', 3.2, -9.6, 5.5, 3.9],
    ],
  ],
  dong: [
    1440,
    900,
    { t: 0.35, ngay: 9, troi: 'tuyet', buoi: 'nang' },
    [
      ['dong', 0, -3, 28],
      ['dongruong', 2, 1.6, 12],
      ['dongcay', -8, 0, 13],
    ],
  ],
  nguoi: [
    1440,
    900,
    { t: 0.3, ngay: 1 },
    [
      ['nguoi', 0.4, -7.4, 15],
      ['nguoixa', 0, -3, 30],
    ],
  ],
};
const b = await moTrinhDuyet();
await song(
  NHOM.filter((n) => CANH[n]),
  3,
  async (n) => {
    const [w, h, o, V, ...them] = CANH[n],
      { page: p, loi, dong } = await moGame(b, { w, h, cham: false, q: '?dung=1' });
    for (const [cai, goc] of [[o, V], ...them]) {
      await p.evaluate(dung, cai);
      await p.evaluate(() => {
        document.querySelector('#hud').style.opacity = 0;
      });
      for (const [ten, x, z, d, y = 0.6] of goc) {
        await p.evaluate(
          ([x, z, d, y]) => {
            const g = window.trai;
            g.quay(x, y, z, d);
            for (let i = 0; i < 90; i++) g.step(1 / 30);
          },
          [x, z, d, y],
        );
        await p.screenshot({ path: `${D}${T}-${ten}.jpg`, type: 'jpeg', quality: 90 });
      }
    }
    console.log(n, loi.length ? loi : 'sạch');
    await dong();
  },
);
if (NHOM.includes('may'))
  await song(
    [
      [390, 844],
      [360, 640],
      [844, 390],
    ],
    3,
    async ([w, h]) => {
      const { page: p, loi, dong } = await moGame(b, { w, h, cham: true, dpr: 2 });
      await p.evaluate(dung, { t: 0.3, ngay: 5 });
      const do1 = () =>
        p.evaluate(() => {
          /* phần màn hình bị giao diện che: đếm trên lưới điểm, mỗi điểm hỏi xem có phần tử giao diện nào vẽ lên đó
             không */
          const W = innerWidth,
            H = innerHeight,
            o = new Uint8Array(W * H);
          let n = 0;
          for (const e of document.querySelectorAll('#hud *')) {
            const c = getComputedStyle(e);
            if (
              c.visibility === 'hidden' ||
              +c.opacity < 0.1 ||
              (c.backgroundColor === 'rgba(0, 0, 0, 0)' && c.backgroundImage === 'none')
            )
              continue;
            const q = e.getBoundingClientRect();
            for (let y = Math.max(0, q.top | 0); y < Math.min(H, q.bottom); y++)
              for (let x = Math.max(0, q.left | 0); x < Math.min(W, q.right); x++)
                if (!o[y * W + x]) {
                  o[y * W + x] = 1;
                  n++;
                }
          }
          return +((n / (W * H)) * 100).toFixed(1);
        });
      await p.screenshot({ path: `${D}${T}-may-${w}.jpg`, type: 'jpeg', quality: 88 });
      const co = await do1();
      await p.evaluate(() => {
        for (let i = 0; i < 700; i++) window.trai.step(1 / 60);
      });
      await p.screenshot({ path: `${D}${T}-may-${w}b.jpg`, type: 'jpeg', quality: 88 });
      console.log(
        `${w}×${h}: giao diện che ${co}% lúc có lời nhắc, ${await do1()}% sau 12 giây`,
        loi.length ? loi : 'sạch',
      );
      await dong();
    },
  );
await b.close();
