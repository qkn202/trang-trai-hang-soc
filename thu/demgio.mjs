// node demgio.mjs [luat|trang] : thời gian còn lại của các việc trong trại. luat: số đếm khớp với lúc xong thật ở cả
// hai nhịp (không cần trình duyệt). trang: thẻ giờ, nút đồng hồ cát, bảng Đang chờ ở bốn cỡ màn.
import * as R from '../src/rules.js';
import { dangChay, xongRoi, dangRanh, gomLuong, gon, lucXong } from '../src/demgio.js';
const viec = process.argv[2] ?? 'luat,trang';
let sai = 0;
const xem = (ten, dung, them = '') => {
  if (!dung) sai++;
  console.log(`${dung ? 'được' : 'HỎNG'}  ${ten}${them ? ` (${them})` : ''}`);
};
const T0 = Date.UTC(2026, 5, 10, 1, 0, 0); // 8 giờ sáng ở Việt Nam
function trai(that) {
  const s = R.newGame();
  s.story = R.CHUONG1;
  s.day = 4;
  s.t = 0.02;
  s.weather = 'nang';
  s.next = 'nang';
  for (const k in s.bag) s.bag[k] = 50;
  if (that) {
    R.vaoNhipThat(s, T0);
    s.weather = 'nang';
  }
  const C = ['lua', 'dau', 'bi', 'lua'];
  s.plots.forEach((p, i) => {
    p.crop = C[i % 4];
    p.g = [0.6, 0.9, 0.95, 0.2][i % 4];
    p.wet = i === 1 ? 0 : i === 3 ? 0.1 : 1;
    p.hurt = false;
  });
  s.cow.food = 0.4;
  s.cow.milk = 0;
  s.ga.an = 0.5;
  s.ga.trung = 0;
  s.oven.ready = null;
  R.bake(s, 'banh');
  return s;
}
if (viec.includes('luat')) {
  for (const that of [0, 1]) {
    const ten = that ? 'nhịp thật' : 'nhịp nhanh',
      s = trai(that),
      dau = JSON.stringify(s),
      L = dangChay(s, T0);
    xongRoi(s);
    dangRanh(s);
    gomLuong(L);
    xem(`${ten}: chỉ đọc, không đổi gì trong trại`, JSON.stringify(s) === dau);
    xem(
      `${ten}: đủ luống, bò, gà, lò`,
      ['luong0', 'bo', 'ga', 'oven'].every((k) => L.some((v) => v.k === k)),
      L.map((v) => `${v.k} ${gon(v.con)}`).join(', '),
    );
    xem(
      `${ten}: việc sớm đứng trước`,
      L.every((v, i) => !i || L[i - 1].con <= v.con),
    );
    const xong = { bo: (q) => q.cow.milk > 0, ga: (q) => q.ga.trung > 0, oven: (q) => !!q.oven.ready },
      chay = (q, sec) => {
        q.luc = T0;
        if (that) R.denGio(q, T0 + sec * 1000);
        else for (let c = sec; c > 1e-9; c -= 0.1) R.tick(q, Math.min(0.1, c));
      };
    const het = that ? 86_400 / 2 : R.DAY * 0.9;
    let lech = [];
    for (const v of L) {
      if (v.con > het) continue;
      const ok = xong[v.k] ?? ((q) => q.plots[v.i].g >= 1),
        sai1 = Math.max(0.3, v.con * 0.01),
        a = JSON.parse(dau),
        b = JSON.parse(dau);
      chay(a, v.con - sai1);
      chay(b, v.con + sai1);
      if (ok(a) || !ok(b)) lech.push(`${v.k} ${v.con.toFixed(1)}`);
    }
    xem(
      `${ten}: đếm về 0 đúng lúc xong thật, lệch dưới 1%`,
      !lech.length,
      lech.join(', ') || `${L.filter((v) => v.con <= het).length} việc`,
    );
  }
  const s = trai(0);
  s.plots.forEach((p) => {
    p.g = 1;
  });
  s.cow.food = 0;
  s.cow.milk = 1;
  xem(
    'chín hoặc có sữa thì chuyển sang phần đã xong',
    !dangChay(s, T0).some((v) => v.noi === 'luong' || v.noi === 'bo') &&
      xongRoi(s).some((v) => v.noi === 'luong') &&
      xongRoi(s).some((v) => v.k === 'x-bo'),
  );
  const d = trai(0);
  d.day = 10;
  d.plots[1].crop = 'bi';
  xem(
    'mùa đông vẫn ra số giờ thật',
    dangChay(d, T0)
      .filter((v) => v.mon === 'bi')
      .every((v) => v.con > 0 && v.con < Infinity),
  );
  {
    const k = dangChay(trai(0), T0).find((v) => v.k === 'luong1');
    xem('luống khô có thêm số giờ nếu tưới ngay', k.kho && k.tuoi > 0 && k.tuoi < k.con);
  }
  xem(
    'viết giờ gọn',
    gon(45) === '0:45' && gon(750) === '12:30' && gon(12_000) === '3g20' && gon(3 * 86_400) === '3 ngày',
    [45, 750, 12_000, 3 * 86_400].map(gon).join(' '),
  );
  xem(
    'giờ xong theo giờ Việt Nam',
    lucXong(T0, 600) === '8:10' && lucXong(T0, 80_000) === '6:13 mai',
    `${lucXong(T0, 600)}, ${lucXong(T0, 80_000)}`,
  );
}
if (viec.includes('trang')) {
  const { moTrinhDuyet, moGame, song } = await import('./trinhduyet.mjs'),
    b = await moTrinhDuyet();
  await song(
    [
      [390, 844, 'dt'],
      [320, 568, 'nhỏ'],
      [844, 390, 'ngang'],
      [1280, 760, 'pc'],
    ],
    2,
    async ([w, h, k]) => {
      const { page: p, loi, dong } = await moGame(b, { w, h, cham: w < 900, q: '?canh=0&dung=1' });
      await p.evaluate(async () => {
        const q = trai,
          s = q.S,
          R = q.R;
        s.gap = true;
        s.mo = true;
        s.stage = 4;
        s.story = R.STORY.length;
        for (const m in s.kim) s.kim[m] = 0;
        s.day = 4;
        s.t = 0.1;
        s.weather = 'nang';
        s.dem = { ...s.dem, harvests: 9 };
        if (s.stats) s.stats.harvests = 9;
        for (const g in s.bag) s.bag[g] = 60;
        q.applyStage(false);
        await q.dayDu;
        await q.dangDu;
        const C = ['lua', 'dau', 'bi'];
        s.plots.forEach((o, i) => {
          o.crop = C[i % 3];
          o.g = 0.1 + 0.12 * (i % 6);
          o.wet = 1;
          o.hurt = false;
        });
        s.cow.food = 0.9;
        s.cow.milk = 0;
        s.ga.an = 0.9;
        s.ga.trung = 0;
        s.oven.ready = null;
        R.bake(s, 'banh');
        q.step(20);
      });
      const de = await p.evaluate(() => {
        const q = trai,
          V = q.view,
          ra = { the: 0, nut: 0, bong: 0, rong: 0, it: 99 };
        const hop = (e) => e.getBoundingClientRect(),
          cham = (a, b, m = 3) =>
            a.left < b.right - m && b.left < a.right - m && a.top < b.bottom - m && b.top < a.bottom - m;
        for (const z of [0.8, 1, 1.5])
          for (const [x, y] of [
            [0, 0],
            [-4, 2],
            [4, 3],
            [0, 6],
          ]) {
            V.film = null;
            V.zoom = z;
            V.pan.set(x, 0, y);
            q.step(30);
            const T = [...document.querySelectorAll('.gioNho:not([hidden])')].map(hop);
            ra.the += T.length;
            if (z === 1 && !x) ra.it = Math.min(ra.it, T.length);
            {
              const o = z < 0.86 ? 'gom' : 'rong';
              ra[o] = Math.max(ra[o] ?? 0, ...T.map((r) => r.width));
            }
            /* thu nhỏ hết cỡ thì các luống cạnh nhau chung một thẻ dài hơn */
            const N = [...document.querySelectorAll('#date,#order,#xu,#hint.on,#goods,#tray,nav button')]
                .filter((e) => e.offsetParent)
                .map(hop),
              P = [...document.querySelectorAll('#pins .pin:not([hidden])')].map(hop);
            for (const t of T) {
              if (N.some((n) => cham(t, n))) ra.nut++;
              if (P.some((n) => cham(t, n, 6))) ra.bong++;
            }
          }
        V.zoom = 1;
        V.pan.set(0, 0, 0);
        q.step(20);
        return ra;
      });
      xem(
        `${k}: thẻ giờ hiện trên trại, gọn, không đè nút hay bong bóng`,
        de.the > 12 && !de.nut && !de.bong && de.rong < 90 && de.gom < 175,
        JSON.stringify(de),
      );
      await p.evaluate(() => {
        const s = trai.S;
        s.cow.food = 1;
        s.cow.milk = 0;
        s.ga.an = 1;
        s.ga.trung = 0;
        s.oven.ready = null;
        if (!s.oven.kind) trai.R.bake(s, 'banh');
        s.plots.forEach((o, i) => {
          if (i % 3 === 0) {
            o.crop = 'lua';
            o.g = 0.1;
          }
        });
        trai.step(20);
      });
      await p.click('#dangCho');
      await p.waitForTimeout(350);
      const doc = () =>
          p.evaluate(() =>
            [...document.querySelectorAll('#bangCho [data-cho]')].map((e) => [
              e.dataset.cho,
              e.querySelector('em').textContent,
            ]),
          ),
        A = await doc();
      const a2 = await p.evaluate(() => {
        for (let i = 0; i < 30; i++) trai.R.tick(trai.S, 0.1);
        trai.step(20);
        /* nhịp nhanh: mở bảng thì trại dừng, nên bài tự cho giờ chạy */
        return [...document.querySelectorAll('#bangCho [data-cho]')].map((e) => [
          e.dataset.cho,
          e.querySelector('em').textContent,
        ]);
      });
      const giay = (t) => {
          const [m, s] = t.split(':').map(Number);
          return m * 60 + s;
        },
        bo = (L) => giay(L.find(([q]) => q === 'bo')?.[1] ?? '0:0');
      xem(
        `${k}: bảng có đủ ruộng, bò, gà, lò và số giờ đang chạy lùi`,
        ['giong-lua', 'bo', 'ga', 'oven'].every((q) => A.some(([z]) => z === q)) && bo(a2) < bo(A) && bo(a2) > 0,
        `bò ${bo(A)} rồi ${bo(a2)} giây`,
      );
      const rong = await p.evaluate(() => {
        const d = document.querySelector('#sheet');
        return [...d.querySelectorAll('.row.cho')].every(
          (e) => e.scrollWidth <= e.clientWidth + 1 && e.getBoundingClientRect().height >= 44,
        );
      });
      xem(`${k}: dòng trong bảng không tràn, đủ to để bấm`, rong);
      await p.evaluate(() => {
        trai.view.pan.set(6, 0, 6);
      });
      await p.click('[data-cho="ga"]');
      await p.waitForTimeout(250);
      xem(
        `${k}: bấm một dòng thì bảng đóng và máy quay tới đó`,
        await p.evaluate(() => {
          const q = trai;
          q.step(90);
          const e = document.querySelector('#sheet');
          return !e.open && Math.hypot(q.view.pan.x - 6, q.view.pan.z - 6) > 2;
        }),
      );
      await p.waitForTimeout(900);
      /* máy quay thả ra thì thẻ giờ mới hiện lại */
      xem(
        `${k}: máy quay thả ra thì thẻ giờ hiện lại`,
        await p.evaluate(() => {
          trai.step(70);
          return !document.querySelector('#demGio').hidden;
        }),
      );
      {
        const chu = await p.evaluate(() => {
          const q = trai,
            s = q.S;
          q.step(30);
          const t = R2();
          function R2() {
            return q.R.choNhanh(s);
          }
          s.cuoi = { b: 1, tu: 1, gop: {} };
          let chu = '';
          for (let i = 0; i < 60 && !/nhịp thường/.test(chu); i++) {
            q.step(20);
            chu = document.querySelector('#hint').textContent;
          }
          return [t, q.R.choNhanh(s), chu];
        });
        xem(
          `${k}: mở đủ trò thì báo trại về nhịp thường`,
          chu[0] === true && chu[1] === false && /nhịp thường/.test(chu[2]),
          chu[2],
        );
      }
      await p.click('#caiDat');
      await p.locator('[data-bat="gio"]').evaluate((e) => e.click());
      await p.evaluate(() => document.querySelector('#sheet').close());
      xem(
        `${k}: tắt trong Cài đặt thì thẻ giờ ẩn, nút đồng hồ cát vẫn còn`,
        await p.evaluate(() => {
          trai.step(20);
          return document.querySelector('#demGio').hidden && !document.querySelector('#dangCho').hidden;
        }),
      );
      if (loi.length) sai++;
      if (loi.length) console.log(`HỎNG  ${k}: ${loi.slice(0, 3).join('|')}`);
      await dong();
    },
  );
  await b.close();
}
console.log(sai ? `${sai} chỗ sai` : 'được hết');
process.exit(sai ? 1 : 0);
