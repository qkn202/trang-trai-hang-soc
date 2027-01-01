// node album.mjs : máy ảnh và album: luật chấm sao, quà mốc, ảnh bác Arthur nhờ; rồi chụp thật trên ba khổ màn hình.
import { moTrinhDuyet, moGame, song, RA } from './trinhduyet.mjs';
import * as R from '../src/rules.js';
import * as A from '../src/albumanh.js';
import { kiem } from '../src/kiem.js';
let sai = 0;
const dung = (dk, ten) => {
  if (!dk) {
    sai++;
    console.log('SAI', ten);
  }
};
{
  const s = R.newGame(5);
  dung(!A.anhDuoc(s) && !A.anhNho(s), 'chưa xong chương một thì chưa có máy ảnh');
  s.story = R.STORY.length;
  for (const k in s.kim) s.kim[k] = 0;
  const n = A.anhNho(s);
  dung(n && A.ANH[n.id] && !n.xong && A.anhNho(s).id === n.id, 'mỗi ngày nhờ đúng một tấm');
  const ph = s.bag.phan,
    xu = s.xu;
  dung(A.catAnh(s, [{ id: n.id, sao: 1 }]).nho === false, 'một sao chưa đủ');
  dung(A.catAnh(s, [{ id: n.id, sao: 2 }]).nho && s.bag.phan === ph + A.PHAN_NHO, 'hai sao thì bác nhận');
  dung(!A.catAnh(s, [{ id: n.id, sao: 3 }]).nho && s.bag.phan === ph + A.PHAN_NHO, 'chỉ nhận một lần');
  s.day += 1;
  const m = A.anhNho(s);
  dung(m.id !== n.id && !m.xong, 'hôm sau nhờ tấm khác');
  const dem = [];
  for (const id of Object.keys(A.ANH)) {
    const q = A.catAnh(s, [{ id, sao: 2 }]);
    for (const [k] of q.qua) dem.push(k);
  }
  dung(dem.join() === A.MOC_ANH.map(([k]) => k).join(), `đủ mốc quà ${dem}`);
  dung(
    R.stock(s, 'giaanh') === 1 && R.stock(s, 'mayanh') === 1 && s.xu === xu,
    'tặng giá ảnh, máy ảnh, không tặng Sickle',
  );
  dung(A.catAnh(s, [{ id: 'bo', sao: 1 }]).hon.length === 0 && s.anh.bo === 2, 'không tụt sao');
  dung(!A.catAnh(s, [{ id: 'la', sao: 3 }]).moi.length, 'bỏ tên lạ');
  dung(
    A.chamAnh('p-ron', { to: 0.1, lech: 0, dep: true }) === 0 &&
      A.chamAnh('p-ron', { to: 0.24, lech: 0.7, dep: true }) === 1 &&
      A.chamAnh('p-ron', { to: 0.4, lech: 0.1, dep: false }) === 2 &&
      A.chamAnh('p-ron', { to: 0.4, lech: 0.1, dep: true }) === 3,
    'chấm sao',
  );
  dung(A.chamAnh('p-ron', { to: 0.4, lech: 0.1, dep: true, che: true }) === 1, 'bị che thì một sao');
  const T0 = Date.UTC(2026, 11, 25, 3),
    a = R.newGame(5);
  a.story = R.STORY.length;
  for (const k in a.kim) a.kim[k] = 0;
  a.order = { need: { lua: 4 }, xu: 0, say: '' };
  R.vaoNhipThat(a, T0);
  const b = structuredClone(a);
  b.anh = { bo: 2, ga: 1 };
  dung(kiem(a, b, T0, T0 + 6e4).ok, `chụp thật thì qua ${kiem(a, b, T0, T0 + 6e4).loi}`);
  const c = structuredClone(b);
  c.anh = { bo: 4 };
  dung(kiem(b, c, T0, T0 + 6e4).loi.includes('anh'), 'bốn sao thì giữ');
  const d = structuredClone(b);
  d.co.giaanh = 1;
  dung(kiem(b, d, T0, T0 + 6e4).loi.includes('mon-anh'), 'giá ảnh khi chưa đủ mốc');
  const e = structuredClone(b);
  e.anh = {};
  dung(kiem(b, e, T0, T0 + 6e4).loi.includes('di-lui'), 'album không mất ảnh');
}
const br = await moTrinhDuyet();
await song(
  [
    ['dt', 390, 844],
    ['nho', 360, 640],
    ['pc', 1280, 720],
    ['ngang', 844, 390],
  ],
  4,
  async ([k, w, h]) => {
    const { page: p, loi, dong } = await moGame(br, { w, h, dpr: 1 }),
      chup = (n) => p.screenshot({ path: `${RA}album-${k}-${n}.jpg`, type: 'jpeg', quality: 80 });
    await p.evaluate(async () => {
      localStorage.removeItem('hang-soc-ve-tay-v2-anh');
      const T = window.trai,
        S = T.S,
        R = T.R;
      S.t = 0.5;
      S.gap = true;
      for (let i = 0; i < R.STORY.length; i++) {
        S.story = i;
        S.order = R.STORY[i];
        for (const [g, m] of Object.entries(S.order.need ?? {})) S.bag[g] = m;
        if (S.order.viec) S.viec = S.order.viec[1];
        R.deliver(S);
      }
      for (const q in S.kim) S.kim[q] = 0;
      S.stage = 5;
      S.capNhan = 9;
      S.day = 12;
      T.applyStage(false);
      T.bay();
      await T.dangDu;
      await T.taiHet();
      /* bộ hình tải xong muộn thì khớp lại máy quay, kéo lệch khung đang ngắm */
      T.step(30);
      T.soTrai.mo();
    });
    await p.waitForTimeout(250);
    await p.locator('.theSo [data-the=suu]').click();
    await p.locator('[data-di="album:"]').click();
    await p.waitForTimeout(250);
    await chup('1album');
    await p.locator('[data-chup]').click();
    await p.evaluate(() => window.trai.step(10));
    await p.waitForTimeout(250);
    const ngam = (x, y, z, zoom) =>
      p.evaluate(
        ([x, y, z, zoom]) => {
          const T = window.trai,
            g = T.mayAnh.khung();
          T.view.zoom = zoom;
          for (let i = 0; i < 14; i++) {
            T.step(1);
            const [a, b] = T.toScreen(x, y, z),
              u = (((2 * T.view.d) / T.view.zoom) * Math.tan((T.cam.fov * Math.PI) / 360)) / innerHeight,
              yaw = 0.23;
            const dx = a - g.x,
              dy = b - g.y;
            T.view.pan.x += Math.cos(yaw) * dx * u + -Math.sin(yaw) * -dy * u * 1.4;
            T.view.pan.z += -Math.sin(yaw) * dx * u + -Math.cos(yaw) * -dy * u * 1.4;
          }
          T.mayAnh.cho = 0;
          T.step(12);
          return T.mayAnh.thay();
        },
        [x, y, z, zoom],
      );
    const M = await p.evaluate(() => {
      const T = window.trai,
        m = T.folk.by.molly,
        c = T.cow.pos;
      m.dang = 'molly-mung';
      m.wave = 60;
      T.sinh.ve();
      T.folk.stage(5, false);
      for (const q of T.folk.all)
        if (q !== m && Math.hypot(q.x - m.x, q.z - m.z) < 3) {
          q.way = null;
          q.x += 6;
          q.home = [q.x, q.z];
        }
      return [
        [m.x, 1.1, m.z],
        [c.x, 0.8, c.z],
      ];
    });
    const t1 = await ngam(...M[0], 3.4);
    dung(
      t1.some((v) => v.id === 'p-molly' && v.sao === 3),
      `${k} ngắm bác Molly ${JSON.stringify(t1)}`,
    );
    await p.waitForTimeout(150);
    await chup('2ngam');
    dung(
      await p.evaluate(() => {
        const q = document.querySelector('#mayAnh .bam').getBoundingClientRect(),
          g = document.querySelector('#mayAnh .ngam').getBoundingClientRect(),
          c = document.querySelector('#mayAnh > p').getBoundingClientRect();
        const de = (a, b) =>
          a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1;
        return !de(q, g) && !de(q, c) && !de(c, g) && q.bottom <= innerHeight && c.right <= innerWidth + 1;
      }),
      `${k} khung ngắm, chữ và nút không đè nhau`,
    );
    await p.locator('#mayAnh .bam').click();
    await p.waitForTimeout(700);
    await chup('3anh');
    dung(
      await p.evaluate(() => {
        const K = JSON.parse(localStorage.getItem('hang-soc-ve-tay-v2-anh') ?? '{}');
        return window.trai.S.anh?.['p-molly'] === 3 && K['p-molly']?.length > 3000;
      }),
      `${k} cất được ảnh`,
    );
    dung(
      await p.evaluate(async () => {
        const K = JSON.parse(localStorage.getItem('hang-soc-ve-tay-v2-anh')),
          im = new Image();
        im.src = K['p-molly'];
        await im.decode();
        const c = document.createElement('canvas');
        c.width = c.height = 40;
        const g = c.getContext('2d');
        g.drawImage(im, 0, 0, 40, 40);
        const d = g.getImageData(0, 0, 40, 40).data,
          S = new Set();
        for (let i = 0; i < d.length; i += 4) S.add(`${d[i] >> 5},${d[i + 1] >> 5},${d[i + 2] >> 5}`);
        return S.size > 12;
      }),
      `${k} ảnh có nội dung`,
    );
    await p.locator('.tamAnh .go').click();
    const cuc = await p.evaluate(() => {
        const c = window.trai.cow;
        c.goal = null;
        c.wait = 99;
        window.trai.S.cow.food = 0;
        return [c.pos.x, 0.8, c.pos.z];
      }),
      t2 = await ngam(...cuc, 3);
    dung(
      t2.some((v) => v.id === 'bo'),
      `${k} ngắm Cúc ${JSON.stringify(t2)}`,
    );
    await p.locator('#mayAnh .bam').click();
    await p.waitForTimeout(100);
    await p.locator('.tamAnh .go').click();
    await p.evaluate(() => {
      const S = window.trai.S;
      Object.assign(S.anh, { ga: 1, cu: 1, 'r-lua': 1, 't-thu': 1 });
      S.co.giaanh = 1;
    });
    await p.locator('#mayAnh .xemAlbum').click();
    await p.waitForTimeout(250);
    await chup('4album');
    await p.evaluate(async () => {
      const T = window.trai,
        S = T.S;
      document.querySelector('#sheet').close();
      let ok = false;
      for (let r = 1; r < 12 && !ok; r++)
        for (let i = -r; i <= r && !ok; i++)
          for (let j = -r + 6; j <= r + 6 && !ok; j++)
            if (T.R.canPut(S, 'giaanh', { i, j, r: 0 })) {
              S.do.push({ k: 'giaanh', i, j, r: 0 });
              S.co.giaanh = 0;
              ok = true;
            }
      await T.chuan('anh');
      T.bay();
      T.step(3);
      await new Promise((q) => setTimeout(q, 300));
      const [x, z] = T.R.center(T.R.ITEMS.giaanh, S.do.at(-1));
      T.quay(x, 0.8, z, 9);
      T.step(70);
    });
    await chup('5gia');
    dung(
      await p.evaluate(() => !document.body.classList.contains('chupAnh') && window.trai.view.zoom === 1),
      `${k} trả lại máy quay`,
    );
    dung(!loi.length, `${k} lỗi: ${loi.join(' ')}`);
    await dong();
  },
);
await br.close();
console.log(sai ? `${sai} chỗ sai` : 'sạch');
