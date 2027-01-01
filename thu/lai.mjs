// node lai.mjs : lai giống. Luật (sát nhau, tưới đều, đủ phấn, quà mốc, máy chủ soi), rồi lai thật trên màn hình bằng
// ngón tay, xem sổ, đổi giống, và mèo, chim vẽ tay, thư HPVN.
import * as R from '../src/rules.js';
import * as L from '../src/laigiong.js';
import { kiem } from '../src/kiem.js';
import { traiXem, moXem } from '../src/banbe.js';
import { nhanTin, tinCon } from '../src/tin.js';
import { moTrinhDuyet, moGame, song, RA } from './trinhduyet.mjs';
let sai = 0;
const dung = (dk, ten, them = '') => {
    if (!dk) {
      sai++;
      console.log('SAI', ten, typeof them === 'string' ? them : JSON.stringify(them));
    }
  },
  T0 = Date.UTC(2026, 11, 25, 3);
const trai = () => {
    const a = R.newGame(5);
    a.story = R.STORY.length;
    for (const k in a.kim) a.kim[k] = 0;
    a.order = { need: { lua: 4 }, xu: 0, say: '' };
    a.capNhan = 1;
    R.vaoNhipThat(a, T0);
    return a;
  },
  cay = (s, i, crop, nuoc = 1) => Object.assign(s.plots[i], { crop, g: 1, nuoc, wet: 1, hurt: false, hai: 0 }),
  gat = (s, i) => {
    const g = s.plots[i].giong,
      ph = L.thuPhan(s, i),
      r = R.harvest(s, i);
    return { ph, r, gm: L.ghiGiong(s, i, g) };
  };
{
  const G = Object.values(L.GIONG);
  dung(
    G.length === 16 &&
      new Set(G.map((g) => g[2])).size === 16 &&
      Object.keys(R.CROPS).every((c) => G.filter((g) => g[0] === c).length === 2),
    'mười sáu giống, mỗi cây hai',
  );
  dung(
    new Set(G.map((g) => [g[0], g[1]].join())).size === 16,
    'mỗi cặp một giống',
    G.map((g) => [g[0], g[1]].sort().join()),
  );
  const s = trai(),
    D = (a, b) => {
      const [x, z] = R.center(R.ITEMS.luong, s.plots[a]),
        [u, v] = R.center(R.ITEMS.luong, s.plots[b]);
      return Math.hypot(x - u, z - v);
    },
    ke = s.plots.map((_, i) => i).filter((i) => i && D(0, i) <= L.KE),
    xa = s.plots.map((_, i) => i).find((i) => D(0, i) > L.KE);
  dung(ke.length >= 2 && xa !== undefined, 'ruộng ban đầu có luống kề', ke);
  cay(s, 0, 'bi');
  cay(s, xa, 'lua');
  dung(!L.thuPhan(s, 0), 'luống xa vẫn lai');
  cay(s, ke[0], 'bi');
  dung(!L.thuPhan(s, 0), 'cùng giống vẫn lai');
  cay(s, ke[0], 'lua');
  cay(s, 0, 'bi', 0.3);
  dung(L.thuPhan(s, 0)?.kho, 'khô vẫn được phấn');
  const goc = structuredClone(s);
  let xu = s.xu;
  for (let n = 1; n <= 3; n++) {
    cay(s, 0, 'bi');
    const k = gat(s, 0);
    dung(k.ph?.id === 'bi-trang' && k.ph.n === n && !!k.ph.du === (n === 3) && !k.gm, `phấn lần ${n}`, k.ph);
  }
  dung(L.thuPhan(Object.assign(s, {}), 0) === null, 'luống trống');
  R.sow(s, 0, 'bi');
  dung(L.gieoGiong(s, 0) === 'bi-trang' && s.plots[0].giong === 'bi-trang', 'mầm lạ');
  R.sow(s, 1, 'bi');
  dung(L.gieoGiong(s, 1) === null || ke[0] === 1, 'chỉ một luống có mầm lạ');
  Object.assign(s.plots[0], { g: 1, nuoc: 1 });
  const k = gat(s, 0);
  dung(
    k.gm?.id === 'bi-trang' && k.r.n > 0 && L.daCo(s, 'bi-trang') && !s.plots[0].giong && s.xu === xu,
    'giống mới không cho Sickle',
    k,
  );
  R.sow(s, 0, 'bi');
  L.gieoGiong(s, 0);
  dung(s.plots[0].giong === 'bi-trang', 'gieo theo giống đã chọn');
  dung(
    L.chonGiong(s, 'bi', null) && !L.chonGiong(s, 'bi', 'bi-xanh') && !L.chonGiong(s, 'lua', 'bi-trang'),
    'chọn giống',
  );
  s.plots[0].crop = null;
  R.sow(s, 0, 'bi');
  L.gieoGiong(s, 0);
  dung(!s.plots[0].giong, 'trở về màu cũ');
  /* dâu tây hái nhiều lượt vẫn giữ màu tới lượt cuối */
  s.khu = ['ao'];
  s.lai.co.push('dautay-trang');
  L.chonGiong(s, 'dautay', 'dautay-trang');
  s.plots[2].crop = null;
  s.plots[2].crop = 'dautay';
  L.gieoGiong(s, 2);
  let mau = 0;
  for (let n = 0; n < 3; n++) {
    Object.assign(s.plots[2], { g: 1, nuoc: 1 });
    mau += s.plots[2].giong ? 1 : 0;
    gat(s, 2);
  }
  dung(mau === 3 && !s.plots[2].giong, 'dâu tuyết ba lượt', mau);
  const x = moXem(
    JSON.parse(
      JSON.stringify(
        traiXem(
          Object.assign(structuredClone(s), {
            plots: s.plots.map((p, i) => ({ ...p, crop: 'bi', giong: i ? undefined : 'bi-trang' })),
          }),
        ),
      ),
    ),
  );
  dung(x.plots[0].giong === 'bi-trang' && x.plots[1].giong === undefined, 'bạn sang thăm thấy đúng màu');
  /* máy chủ */
  const truoc = structuredClone(goc),
    sau = structuredClone(goc);
  sau.stats.harvests += 4;
  sau.lai = { phan: { 'bi-trang': 3 }, co: [], chon: {}, moc: 0 };
  const ma = (a, b) => kiem(a, b, T0 - 36e5, T0, null, 0).loi.filter((e) => /lai/.test(e));
  dung(!ma(truoc, sau).length, 'người thật bị báo', ma(truoc, sau));
  for (const [ten, f] of [
    [
      'phấn từ hư không',
      (q) => {
        q.lai.phan['bi-trang'] = 3;
        q.lai.phan['lua-tim'] = 3;
      },
    ],
    [
      'giống lạ mã',
      (q) => {
        q.lai.co = ['bi-vang'];
      },
    ],
    [
      'trùng giống',
      (q) => {
        q.lai.co = ['bi-trang', 'bi-trang'];
      },
    ],
    [
      'nhận quà sớm',
      (q) => {
        q.lai.moc = 2;
      },
    ],
    [
      'kệ hạt chưa đủ giống',
      (q) => {
        q.co.kehat = 1;
      },
    ],
    [
      'phấn quá mức',
      (q) => {
        q.lai.phan['bi-trang'] = 9;
      },
    ],
    [
      'chọn giống chưa có',
      (q) => {
        q.lai.chon.bi = 'bi-trang';
      },
    ],
    [
      'constructor',
      (q) => {
        q.lai.co = ['constructor'];
      },
    ],
  ]) {
    const q = structuredClone(sau);
    f(q);
    dung(ma(truoc, q).length > 0, `bắt được: ${ten}`);
  }
  const h = structuredClone(goc);
  h.lai = { phan: {}, co: Object.keys(L.GIONG).slice(0, 3), chon: {}, moc: 1 };
  h.lai.phan['lua-bac'] = 4;
  const pl = h.plots[3];
  pl.giong = 'lua-bac';
  const p0 = h.bag.phan,
    g = L.ghiGiong(h, 3, 'lua-bac');
  dung(g?.qua[0]?.[1].mon === 'kehat' && h.co.kehat === 1 && h.bag.phan === p0, 'mốc bốn giống được kệ hạt', g);
}
{
  const s = {},
    E = [
      { kind: 'tin', seq: 3, tieuDe: 'Hội', loi: 'Chào', mo: 'constructor' },
      { kind: 'tin', seq: 4, loi: '' },
      { kind: 'sickles', seq: 5 },
      { kind: 'tin', seq: 6, loi: 'cũ rồi', den: T0 - 1 },
    ];
  dung(nhanTin(s, E, T0) === 1 && !s.tin.ds[0].mo && s.tin.moi === 1, 'thư báo', s);
  for (let i = 0; i < 9; i++) nhanTin(s, [{ kind: 'tin', seq: 10 + i, loi: 'a', den: T0 + 9 }], T0);
  dung(s.tin.ds.length === 5 && !tinCon(s, T0 + 10).length, 'giữ năm thư');
}
const br = await moTrinhDuyet();
await song(
  [
    ['dt', 390, 844],
    ['pc', 1280, 720],
    ['ngang', 844, 390],
  ].filter(([k]) => !process.argv[2] || process.argv[2] === k),
  3,
  async ([k, w, h]) => {
    const { page: p, loi, dong } = await moGame(br, { w, h, dpr: 1 }),
      chup = (n) => p.screenshot({ path: `${RA}lai-${k}-${n}.jpg`, type: 'jpeg', quality: 84 });
    await p.evaluate(async () => {
      const T = window.trai,
        S = T.S,
        R = T.R;
      await T.dayDu;
      await T.dangDu;
      S.gap = true;
      S.mo = true;
      S.story = R.STORY.length;
      for (const x in S.kim) S.kim[x] = 0;
      S.stage = 5;
      S.order = { ...R.EXTRA[0], need: { sup: 9 } };
      S.cho = null;
      R.doCho(S);
      S.capNhan = 9;
      S.vat = { ngay: S.day, nghe: [], vong: [] };
      S.t = 0.4;
      S.weather = S.next = 'nang';
      S.dem = { ...S.dem };
      S.lai = { phan: { 'bi-trang': 2 }, co: ['lua-tim', 'dau-lam', 'ken-dem'], chon: { lua: 'lua-tim' }, moc: 1 };
      S.seed = 'bi';
      S.can = { bi: 1, lua: 1 };
      S.plots.forEach((q, i) =>
        Object.assign(q, {
          crop: i % 2 ? 'lua' : 'bi',
          g: 1,
          nuoc: 1,
          wet: 0.8,
          soil: 2,
          last: null,
          giong: i % 2 ? 'lua-tim' : undefined,
        }),
      );
      T.applyStage(false);
      T.bay();
      T.step(6);
    });
    if (process.argv[3])
      await p.evaluate(() => {
        window.nk = [];
        for (const k of ['pointerdown', 'pointermove', 'pointerup', 'gotpointercapture', 'lostpointercapture'])
          addEventListener(
            k,
            (e) => {
              if (nk.length < 200)
                nk.push(`${k.slice(7)}>${e.target.id || e.target.className} ${e.isTrusted ? '' : 'giả'}`);
            },
            true,
          );
      });
    const luong = async (i) => {
        await p.evaluate((q) => {
          const T = window.trai,
            f = T.field.plots[q];
          T.quay(f.x - (innerHeight < 500 ? 2 : 0), 0.3, f.z, 15);
          T.step(3, 0.5);
          T.view.film = null;
          T.step(1);
        }, i);
      },
      quet = async (i) => {
        const D = await p.evaluate((q) => {
          const T = window.trai,
            f = T.field.plots[q];
          return [-0.9, -0.3, 0.3, 0.9].flatMap((dz, n) =>
            (n % 2 ? [1.2, -1.2] : [-1.2, 1.2]).map((dx) => T.toScreen(f.x + dx, 0.3, f.z + dz).slice(0, 2)),
          );
        }, i);
        if (process.argv[3])
          console.log(
            i,
            JSON.stringify(D),
            await p.evaluate(([x, y]) => {
              const e = document.elementFromPoint(x, y),
                T = window.trai;
              return JSON.stringify([
                e.id,
                e.className,
                e.getAttribute('aria-label'),
                T.S.plots[0],
                T.view.film,
                document.querySelector('#sheet').open,
              ]);
            }, D[0]),
          );
        await p.mouse.move(...D[0]);
        await p.mouse.down();
        for (const d of D.slice(1)) await p.mouse.move(...d, { steps: 6 });
        if (process.argv[3])
          console.log(
            'sau',
            await p.evaluate(() =>
              JSON.stringify([window.nk, window.trai.S.plots[0].crop, window.trai.S.lai, window.trai.view.pan]),
            ),
          );
        await p.mouse.up();
      };
    await luong(0);
    await chup('1ruong');
    await quet(0);
    await p.waitForTimeout(900);
    await p.evaluate(() => window.trai.step(4));
    dung(
      await p.evaluate(() => window.trai.S.lai.phan['bi-trang'] === 3),
      `${k} gặt thật được phấn`,
      await p.evaluate(() => JSON.stringify([trai.S.lai, trai.S.plots[0]])),
    );
    await p.evaluate(() => {
      const T = window.trai;
      T.S.seed = 'bi';
    });
    await p.click('[data-seed=bi]');
    await luong(0);
    {
      const c = await p.evaluate(() => {
        const T = window.trai,
          f = T.field.plots[0];
        return T.toScreen(f.x, 0.2, f.z).slice(0, 2);
      });
      await p.mouse.click(...c);
    }
    await p.evaluate(() => window.trai.step(4));
    dung(
      await p.evaluate(() => window.trai.S.plots[0].giong === 'bi-trang'),
      `${k} gieo ra mầm lạ`,
      await p.evaluate(() => JSON.stringify(trai.S.plots[0])),
    );
    await p.evaluate(() => {
      const T = window.trai;
      Object.assign(T.S.plots[0], { g: 1, nuoc: 1 });
      T.step(30);
    });
    await luong(0);
    await chup('2trang');
    await quet(0);
    await p.waitForTimeout(2100);
    await p.evaluate(() => window.trai.step(4));
    dung(!(await p.evaluate(() => document.querySelector('#sheet').open)), `${k} không tự bật sổ`);
    await chup('2bong');
    await p
      .click('.pin[aria-label="Giống lạ mới"]', { timeout: 6000 })
      .catch(() => dung(false, `${k} bong bóng giống mới`));
    await p
      .waitForFunction(() => document.querySelector('#sheet').open, null, { timeout: 9000 })
      .catch(() => dung(false, `${k} không mở sổ khi có giống mới`));
    await p.waitForTimeout(700);
    await chup('3so');
    dung(
      await p.evaluate(() => {
        const b = document.querySelector('#sheet');
        return (
          b.scrollWidth <= b.clientWidth + 1 &&
          b.innerText.includes('Bí trắng sương') &&
          window.trai.S.lai.co.length === 4
        );
      }),
      `${k} sổ giống`,
    );
    await p.evaluate(() => document.querySelector('[data-chon="lua-tim"]').click());
    dung(await p.evaluate(() => !window.trai.S.lai.chon.lua), `${k} bỏ chọn giống`);
    await p.click('#sheetBody .x');
    await p.evaluate(() => window.trai.taiHet());
    await p.waitForFunction(
      () => (window.trai.S.co.kehat === 1 && window.trai.vuon.parts.kehat) || window.trai.S.co.kehat === 1,
      null,
      { timeout: 9000 },
    );
    /* bày kệ hạt và bù nhìn cài hoa, soi cả mèo và chim */
    await p.evaluate(() => {
      const T = window.trai,
        S = T.S,
        R = T.R;
      S.co.bunhinhoa = 1;
      const cho = (k) => {
        for (let j = -3; j < 9; j++)
          for (let i = -9; i < 9; i++) {
            const o = { i, j, r: 0 };
            if (R.canPut(S, k, o)) {
              S.do.push({ k, ...o });
              delete S.co[k];
              return R.center(R.ITEMS[k], o);
            }
          }
      };
      const a = cho('kehat');
      cho('bunhinhoa');
      T.applyStage(false);
      T.bay();
      T.step(8);
      T.quay(a[0] + 0.8, 0.8, a[1], 11);
      T.step(3, 0.5);
    });
    await p.waitForTimeout(250);
    await chup('4ke');
    dung(
      await p.evaluate(() => {
        const T = window.trai,
          m = T.vatNho.meo;
        T.step(60);
        return m.co && !!m.s;
      }),
      `${k} mèo có mặt`,
    );
    await p.evaluate(() => {
      const T = window.trai,
        m = T.vatNho.meo,
        c = T.vatNho.chim;
      m.k = 'ngoi';
      m.t = 9;
      m.way = null;
      T.quay(m.x + 0.5, 0.5, m.z, 9);
      T.step(3, 0.5);
      c.forEach((q, i) =>
        Object.assign(q, { k: 'dau', t: 9, x: m.x + 0.9 + i * 0.5, z: m.z + (i % 2) * 0.6, nhay: 0, ry: i - 2 }),
      );
      Object.assign(c[4], { k: 'len', u: 0.12, x0: m.x + 1.5, z0: m.z, h: 1, v: 1 });
      T.step(2);
    });
    await p.waitForTimeout(150);
    await chup('5meo');
    {
      const c = await p.evaluate(() => {
        const T = window.trai,
          m = T.vatNho.meo;
        T.view.film = null;
        m.way = null;
        for (const [x, z] of [
          [-5, 5],
          [5.5, 6],
          [-4.6, 2],
          [6, 2],
        ]) {
          m.k = 'ngoi';
          m.t = 9;
          m.x = x;
          m.z = z;
          T.step(1);
          const e = T.toScreen(x, 0.4, z);
          if (document.elementFromPoint(e[0], e[1])?.id === 'view') break;
        }
        return T.toScreen(m.x, 0.4, m.z).slice(0, 2);
      });
      await p.mouse.click(...c);
      dung(await p.evaluate(() => window.trai.vatNho.meo.vuot > 0), `${k} vuốt mèo`);
    }
    const kq = await p.evaluate(() => {
      const T = window.trai,
        m = T.vatNho.meo,
        K = {};
      T.S.t = 0.35;
      for (let i = 0; i < 900; i++) {
        T.step(6);
        K[m.k] = (K[m.k] ?? 0) + 1;
        if (!Number.isFinite(m.x)) return 'NaN';
      }
      return K;
    });
    dung(kq.di && kq.ngoi && (kq.ngu || kq.vo), `${k} mèo sống cả ngày`, kq);
    if (k === 'dt') console.log('mèo', JSON.stringify(kq));
    dung(!loi.length, `${k} lỗi`, loi.slice(0, 3));
    await dong();
  },
);
/* Việc 11: câu đố & Nói thẳng (chỉ lưu localStorage), ươm vào chậu (3 phân, tối đa 2), dựng 3D chậu khi cần, kệ hạt
   4x4 đúng số giống, Sổ trại ba thẻ */
if (!process.argv[2] || process.argv[2] === 'dt') {
  const { page: p, loi, dong } = await moGame(br, { w: 390, h: 844, dpr: 1 });
  await p.evaluate(async () => {
    localStorage.removeItem('hang-soc-giong-thang');
    const T = window.trai,
      S = T.S,
      R = T.R;
    await T.dayDu;
    await T.dangDu;
    S.gap = true;
    S.mo = true;
    S.story = R.STORY.length;
    for (const x in S.kim) S.kim[x] = 0;
    S.stage = 5;
    S.order = { ...R.EXTRA[0], need: { sup: 9 } };
    S.cho = null;
    R.doCho(S);
    S.capNhan = 12;
    S.bag.phan = 10;
    S.lai = { phan: { 'bi-trang': 1 }, co: ['lua-tim', 'dau-lam', 'ken-dem'], chon: {}, moc: 0 };
    T.applyStage(false);
    T.bay();
    T.step(4);
  });
  dung(
    (await p.evaluate(() => Object.keys(window.trai.vuon.parts).filter((k) => k.startsWith('chau_')).length)) === 0,
    'chưa cần thì chưa dựng 3D chậu nào',
  );
  await p.evaluate(() => window.trai.moSoGiong());
  await p.waitForTimeout(200);
  const doTruoc = await p.evaluate(() => {
    const b = document.querySelector('#sheetBody').innerText;
    return [
      b.includes('Bí mà ngủ cạnh thứ làm ra bánh mì'),
      b.includes('Bí đỏ trồng sát lúa mì'),
      !!document.querySelector('[data-thang="bi-trang"]'),
    ];
  });
  dung(doTruoc[0] && !doTruoc[1] && doTruoc[2], 'giống chưa có hiện câu đố thay công thức', doTruoc);
  await p.click('[data-thang="bi-trang"]');
  await p.waitForTimeout(120);
  const doSau = await p.evaluate(() => {
    const b = document.querySelector('#sheetBody').innerText;
    return [
      b.includes('Bí đỏ trồng sát lúa mì'),
      JSON.parse(localStorage.getItem('hang-soc-giong-thang') ?? '[]').includes('bi-trang'),
      !JSON.stringify(window.trai.S).includes('giong-thang') && !('thang' in (window.trai.S.lai ?? {})),
    ];
  });
  dung(
    doSau[0] && doSau[1] && doSau[2],
    'Nói thẳng hiện công thức và nhớ ở localStorage, không vào bản lưu trại',
    doSau,
  );
  await p.click('[data-uom="lua-tim"]');
  await p.click('[data-uom="lua-tim"]');
  await p.waitForTimeout(120);
  const uom = await p.evaluate(() => {
    const n = document.querySelector('[data-uom="lua-tim"]');
    return [window.trai.S.bag.phan, window.trai.S.co['chau_lua-tim'], n?.disabled, n?.textContent.trim()];
  });
  dung(
    uom[0] === 4 && uom[1] === 2 && uom[2] === true && uom[3] === 'Đã đủ 2 chậu',
    'ươm tối đa 2 chậu mỗi giống, tốn 3 phân mỗi chậu',
    uom,
  );
  await p.click('#sheetBody .x');
  const chau3d = await p.evaluate(async () => {
    const T = window.trai,
      S = T.S,
      R = T.R;
    let o = null;
    for (let j = -2; j < 9 && !o; j++)
      for (let i = -8; i < 8 && !o; i++) if (R.canPut(S, 'chau_lua-tim', { i, j, r: 0 })) o = { i, j, r: 0 };
    R.buyItem(S, 'chau_lua-tim', o);
    T.bay();
    T.step(3);
    const keys = Object.keys(T.vuon.parts)
      .filter((k) => k.startsWith('chau_'))
      .sort();
    const g = T.vuon.parts['chau_lua-tim'][0][0];
    g.computeBoundingBox();
    const h = g.boundingBox.max.y;
    await T.taiBo('giong');
    let ok = null;
    for (let j = -2; j < 9 && !ok; j++)
      for (let i = -8; i < 8 && !ok; i++) if (R.canPut(S, 'kehat', { i, j, r: 0 })) ok = { i, j, r: 0 };
    S.co.kehat = 1;
    R.buyItem(S, 'kehat', ok);
    T.bay();
    const v3 = T.vuon.parts.kehat_lo?.[0]?.[0]?.attributes.position.count ?? 0;
    S.lai.co = Object.keys(T.L5.GIONG);
    T.bay();
    const v16 = T.vuon.parts.kehat_lo?.[0]?.[0]?.attributes.position.count ?? 0;
    return { keys, h, ke3: T.vuon.keHatKy, v3, v16 };
  });
  dung(
    chau3d.keys.join() === 'chau_gom,chau_lua-tim' && chau3d.h > 0.82 && chau3d.h < 0.98,
    'chỉ dựng đúng giống cần dùng, cao khoảng 0,9',
    chau3d,
  );
  dung(
    chau3d.v3 > 0 && chau3d.v16 > chau3d.v3 * 5 && Math.round(chau3d.v16 / (chau3d.v3 / 3)) === 16,
    'kệ hạt dựng đúng số lọ bằng số giống đã có (3 rồi 16)',
    chau3d,
  );
  const the = await p.evaluate(() => {
    const T = window.trai,
      S = T.S;
    S.cuoi = { b: 2, tu: 1, gop: {} };
    S.cu = { cap: 40 };
    T.soTrai.mo();
    const dauCuoi =
      document.querySelector('[data-ngan=duong] .row') ===
      document.querySelector('.thanSo [data-di="cuoi:"]'); /* chưa đủ hàng thì đám cưới đứng đầu ngăn Đường dài */
    const cao = [];
    for (const k of ['nay', 'suu', 'dat']) {
      document.querySelector(`[data-the="${k}"]`).click();
      cao.push(Math.round(document.querySelector('#sheet').getBoundingClientRect().height));
    }
    T.soTrai.lai(() => T.soTrai.mo());
    return { dauCuoi, cao, giu: T.soTrai.the };
  });
  dung(
    the.dauCuoi && Math.max(...the.cao) - Math.min(...the.cao) <= 1 && the.giu === 'dat',
    'Sổ trại ba thẻ không nhảy chiều cao, giữ thẻ khi vẽ lại, chương bốn ở đầu ngăn Đường dài',
    the,
  );
  dung(!loi.length, 'việc 11 lỗi trang', loi.slice(0, 3));
  await dong();
}
await br.close();
console.log(sai ? `${sai} chỗ sai` : 'sạch');
process.exit(sai ? 1 : 0);
