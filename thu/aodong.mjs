// node aodong.mjs : đồ mùa đông. Đủ hình cho mọi dáng; mùa khác không tải; tới đông cả nhà thay cùng một khung hình,
// hết đông thay lại; thiếu một hình thì người đó mặc đồ cũ; mở game giữa đông thì mặc áo ấm ngay từ đầu.
import { existsSync } from 'node:fs';
import { moTrinhDuyet, moGame, song } from './trinhduyet.mjs';
import { HINH } from '../src/hinh.js';
import { HINH_SAU } from '../src/hinhsau.js';
import { KHOP, BUOC } from '../src/khop.js';
import { HINH_DONG, KHOP_DONG, BUOC_DONG } from '../src/hinhdong.js';
let sai = 0;
const dung = (dk, ten) => {
  if (!dk) {
    sai++;
    console.log('SAI', ten);
  }
};
/* bảng số liệu: ai cũng đủ dáng, tầm vóc và mắt sát bộ thường */
const HE = { ...HINH, ...HINH_SAU },
  NGUOI = Object.keys(HE).filter((n) => KHOP[n] && !n.startsWith('cuoi-'));
for (const n of NGUOI) {
  if (!HINH_DONG[n]) {
    dung(false, `${n} chưa có đồ mùa đông`);
    continue;
  }
  dung(existsSync(new URL(`../assets/dong/${n}.webp`, import.meta.url)), `${n} thiếu tệp hình`);
  const c = HINH_DONG[n][0] / HE[n][0],
    k = KHOP_DONG[n],
    h = KHOP[n];
  dung(c > 0.93 && c < 1.16, `${n} cao lệch ${c.toFixed(2)}`);
  dung(k.length === h.length, `${n} thiếu số liệu mắt`);
  dung(!BUOC[n] === !BUOC_DONG[n], `${n} thiếu số liệu bước chân`);
  if (BUOC[n]) dung(Math.abs(BUOC_DONG[n][0] - 0.5) < 0.2 && BUOC_DONG[n][2] > 0.05, `${n} khe chân ${BUOC_DONG[n]}`);
  if (h.length > 5) {
    const cm = (q, b) => (q[6] - q[1]) * b[n][0];
    dung(Math.abs(cm(k, HINH_DONG) - cm(h, HE)) < 0.05, `${n} mắt lệch khớp cổ`);
  }
}
console.log(`${NGUOI.length} dáng trong bảng`);
const b = await moTrinhDuyet(),
  T = (p, f, a) => p.evaluate(f, a);
/* ai đang mặc bộ nào: đọc thẳng chiều cao hình đang hiện */
const doi = (p) =>
  T(p, async () => {
    const m = await import('./src/hinhdong.js'),
      g = window.trai;
    return g.folk.all
      .filter((q) => q.on && m.HINH_DONG[q.s.ten])
      .map((q) => [q.ten, q.s.h === m.HINH_DONG[q.s.ten][0]]);
  });
const dungTrai = (p, day) =>
  T(
    p,
    async (day) => {
      const g = window.trai,
        S = g.S;
      await g.dangDu;
      S.gap = true;
      S.story = g.R.STORY.length;
      S.stage = 5;
      S.mill = S.mo = true;
      S.order = g.R.EXTRA[7];
      for (const k in S.kim) S.kim[k] = 0;
      S.day = day;
      S.t = 0.35;
      S.weather = 'nang';
      g.applyStage(false);
      g.bay();
      g.view.film = null;
      g.step(2);
    },
    day,
  );
await song(
  [
    ['mua', 390, 844],
    ['mo', 1280, 800],
  ],
  2,
  async ([k, w, h]) => {
    if (k === 'mua') {
      const { page: p, loi, dong } = await moGame(b, { w, h, q: '?dung=1' }),
        L = [];
      p.on('request', (r) => /assets\/dong\//.test(r.url()) && L.push(r.url()));
      let chan = true;
      await p.route(/dong\/n-percy\.webp/, (r) => (chan ? r.abort() : r.continue()));
      await dungTrai(p, 4);
      await p.waitForTimeout(1500);
      await T(p, () => window.trai.step(2));
      dung(!L.length, `mùa hạ đã tải ${L.length} hình mùa đông`);
      /* sang đông: đếm số khung hình có cảnh nửa nhà thay đồ, nửa chưa */
      const lan = await T(p, async () => {
        const m = await import('./src/hinhdong.js'),
          g = window.trai;
        g.S.day = 10;
        let nua = 0,
          n = 0;
        for (; n < 500; n++) {
          g.S.t = 0.35;
          g.step(1);
          const A = g.folk.all
            .filter((q) => q.on && m.HINH_DONG[q.s.ten] && q.ten !== 'percy')
            .map((q) => q.s.h === m.HINH_DONG[q.s.ten][0]);
          const d = A.filter(Boolean).length;
          if (d && d < A.length) nua++;
          if (d === A.length) break;
          await new Promise((ok) => setTimeout(ok, 30));
        }
        return [n, nua, g.folk.all.filter((q) => q.on).length];
      });
      dung(lan[0] < 500, 'cả nhà không thay sang đồ mùa đông');
      dung(lan[1] === 0, `${lan[1]} khung hình nửa nhà áo ấm nửa nhà áo mỏng`);
      dung(lan[2] >= 12, `chỉ có ${lan[2]} người`);
      await p.screenshot({ path: new URL('./out/aodong.jpg', import.meta.url).pathname, type: 'jpeg', quality: 85 });
      dung((await doi(p)).filter(([t, d]) => !d && t !== 'percy').length === 0, 'có người còn mặc đồ mỏng');
      chan = false;
      /* chiều cuối đông tải sẵn đồ thường, sang xuân thay lại */
      await T(p, async () => {
        const g = window.trai;
        let d = g.S.day;
        while (g.R.seasonIndex(d + 1) === 3) d++;
        g.S.day = d + 1;
      });
      for (let i = 0; i < 60; i++) {
        await T(p, () => {
          window.trai.S.t = 0.35;
          window.trai.step(1);
        });
        if ((await doi(p)).every(([, d]) => !d)) break;
        await p.waitForTimeout(100);
      }
      dung(
        (await doi(p)).every(([, d]) => !d),
        'sang xuân còn người mặc áo ấm',
      );
      const la = loi.filter((x) => !/ERR_FAILED/.test(x));
      dung(!la.length, `lỗi: ${la.join(' ')}`);
      await dong();
    } else {
      /* mở game giữa mùa đông: hình đầu tiên của bác Molly đã là áo ấm, không tải thừa bộ thường */
      const c = await b.newContext({ viewport: { width: w, height: h } }),
        p = await c.newPage(),
        L = [],
        loi = [];
      p.on('pageerror', (e) => loi.push(String(e).slice(0, 200)));
      p.on('request', (r) => L.push(r.url()));
      const { DIA } = await import('./trinhduyet.mjs');
      await p.goto(new URL('thu/webkit/ao.html', DIA).href + '?ngay=10');
      await p.waitForFunction("window.trai?.S && document.querySelector('#boot').classList.contains('gone')", null, {
        timeout: 25000,
      });
      dung(await T(p, () => window.trai.S.day === 10), 'không mở được trại mùa đông');
      dung(
        (await doi(p)).every(([, d]) => d),
        'mở giữa đông mà có người mặc đồ mỏng',
      );
      await p.waitForTimeout(3500);
      const thua = L.filter((u) => {
        const n = u.match(/assets\/([\w-]+)\.webp/)?.[1];
        return n && HINH_DONG[n] && n !== 'molly-nau' /* hình ở màn chờ */ && !/import/.test(u);
      });
      dung(!thua.length, `tải thừa ${thua.length} hình đồ thường: ${thua.slice(0, 3)}`);
      dung(
        L.some((u) => /dong\/di-harry/.test(u)),
        'chưa tải dáng đi mùa đông',
      );
      dung(!loi.length, `lỗi: ${loi.join(' ')}`);
      await c.close();
    }
  },
);
await b.close();
console.log(sai ? `${sai} chỗ sai` : 'sạch');
process.exit(sai ? 1 : 0);
