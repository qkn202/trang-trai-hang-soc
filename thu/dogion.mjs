// node thu/dogion.mjs [dt,pc] : đặt đủ 27 món sơn lại ra sân, chụp ngày, đêm, tuyết và lúc đang cầm; chạm từng món giỡn
// xem có chuyển động rồi về lại chỗ cũ.
// Tự dựng DoGion trong trang nên không cần main.js đã nối xong. Cần máy chủ thử đang chạy (DIA). Ảnh ở thu/out/dogion.
import { mkdirSync } from 'node:fs';
import { moTrinhDuyet, moGame, dungMay, RA, song } from './trinhduyet.mjs';
const b = await moTrinhDuyet(),
  ANH = `${RA}dogion/`,
  KHUNG = (process.argv[2] ?? 'dt,pc').split(','),
  CO = { dt: [390, 844], pc: [1366, 768] };
mkdirSync(ANH, { recursive: true });
let sai = 0;
const ok = (ten, dk, them = '') => {
  if (!dk) {
    sai++;
    console.log('SAI', ten, them);
  }
};
await song(KHUNG, 2, async (may) => {
  const [w, h] = CO[may],
    { page: p, loi, dong } = await moGame(b, { w, h, q: '?canh=0' }),
    E = (...a) => p.evaluate(...a),
    cho = (ms) => p.waitForTimeout(ms);
  p.setDefaultTimeout(30000);
  const dat = await E(async () => {
    const q = trai,
      S = q.S;
    await q.dayDu;
    await q.taiHet();
    const { DoGion } = await import(new URL('src/dogion.js', location.href).href),
      { ITEMS } = q.R;
    S.gap = true;
    S.mill = S.mo = true;
    S.t = 0.3;
    S.weather = S.next = 'nang';
    S.xu = 0;
    S.khu = ['ao', 'sau', 'rung', 'doi'];
    q.applyStage(false);
    const DS = Object.keys(ITEMS).filter((k) => ITEMS[k].goc && !/^(vp|th)_/.test(k)),
      them = [...DS, 'gx_rao', 'gx_rao', 'gx_gach', 'gx_gach'],
      hong = [];
    /* xếp từ sân trước ra, giữa hai món chừa một ô */
    const O = [];
    for (let j = -8; j < 34; j++) for (let i = -20; i < 20; i++) O.push([i, j]);
    O.sort((a, b) => Math.hypot(a[0], (a[1] - 11) * 1.3) - Math.hypot(b[0], (b[1] - 11) * 1.3));
    const chiem = new Set(),
      trong = (o, it) => {
        for (let u = -1; u <= it.w; u++)
          for (let v = -1; v <= it.d; v++) if (chiem.has(`${o.i + u},${o.j + v}`)) return false;
        return true;
      };
    let truoc = null;
    for (const k of them) {
      const it = ITEMS[k];
      let o = null;
      if (truoc && truoc.k === k) {
        const n = { k, i: truoc.i + it.w, j: truoc.j, r: 0 };
        if (q.R.canPut(S, k, n)) o = n;
      } // thêm vào cuối dãy cho rào và gạch gợn sóng
      if (!o)
        for (const [i, j] of O) {
          const n = { i, j, r: 0 };
          if (trong(n, it) && q.R.canPut(S, k, n)) {
            o = { k, ...n };
            break;
          }
        }
      if (!o) {
        hong.push(k);
        continue;
      }
      S.do.push(o);
      for (let u = 0; u < it.w; u++) for (let v = 0; v < it.d; v++) chiem.add(`${o.i + u},${o.j + v}`);
      truoc = k === 'gx_rao' || k === 'gx_gach' ? o : null;
      if (k === 'gx_rao' || k === 'gx_gach')
        for (let n = 0; n < 2; n++) {
          const m = { k, i: o.i + (n + 1) * it.w, j: o.j, r: 0 };
          if (q.R.canPut(S, k, m)) {
            S.do.push(m);
            for (let u = 0; u < it.w; u++) for (let v = 0; v < it.d; v++) chiem.add(`${m.i + u},${m.j + v}`);
            truoc = m;
          }
        }
    }
    q.bay();
    const { Bits } = await import(new URL('src/fx.js', location.href).href),
      bits = new Bits(q.scene, 700);
    const g = new DoGion({ S, vuon: q.vuon, bits, snd: q.snd, hint: q.hint ?? (() => {}), toScreen: q.toScreen });
    window.thuGion = g;
    let t0 = performance.now();
    (function chay() {
      const t = performance.now();
      const dt = Math.min(0.05, (t - t0) / 1000);
      g.update(dt);
      bits.update(dt);
      t0 = t;
      requestAnimationFrame(chay);
    })();
    const thieu = DS.filter(
      (k) =>
        S.do.some((o) => o.k === k) &&
        !Object.keys(q.vuon.im).some((n) => n.startsWith(`${k}:`) && q.vuon.im[n].list[0].count),
    );
    return { so: DS.length, hong, thieu };
  });
  ok(`${may}: đủ 27 món`, dat.so === 27, dat.so);
  ok(`${may}: món nào cũng có chỗ`, !dat.hong.length, dat.hong.join());
  ok(`${may}: món nào cũng hiện hình`, !dat.thieu.length, dat.thieu.join());
  const yen = () =>
    E(() => {
      document.querySelectorAll('dialog[open]').forEach((e) => e.close());
      if (document.body.classList.contains('canh')) document.querySelector('#qua').click();
      trai.view.film = null;
    });
  for (let i = 0; i < 4; i++) {
    await yen();
    await cho(600);
  }
  const khung = (zoom, x = 0, z = 0) =>
    E(
      ([zoom, x, z]) => {
        trai.view.zoom = zoom;
        trai.view.pan.set(x, 0, z);
      },
      [zoom, x, z],
    );
  /** Đưa máy quay tới một món. */
  const toi = async (k, zoom = 3) => {
    await E(
      ([k, zoom]) => {
        const o = trai.S.do.find((q) => q.k === k),
          [x, z] = trai.R.center(trai.R.ITEMS[k], o),
          v = trai.view;
        v.film = null;
        v.zoom = zoom;
        v.pan.set(x - v.t.x, 0, z - v.t.z);
      },
      [k, zoom],
    );
    await cho(250);
    await dungMay(p);
  };
  const chup = (ten) => p.screenshot({ path: `${ANH}${may}-${ten}.jpg`, type: 'jpeg', quality: 85 });
  const gio = async (t, thoi = 'nang') => {
    await E(
      ([t, thoi]) => {
        trai.S.t = t;
        trai.S.weather = trai.S.next = thoi;
        trai.bay();
      },
      [t, thoi],
    );
    await cho(900);
  };
  await khung(1.15, 0, 2);
  await dungMay(p);
  await chup('ngay');
  const nhom = await E(() => {
    const L = trai.S.do.filter((o) => trai.R.ITEMS[o.k].goc);
    return ['densach', 'leurong', 'bepkeo', 'gx_bunhin', 'gx_den', 'gx_gach'].filter((k) => L.some((o) => o.k === k));
  });
  for (const k of nhom) {
    await toi(k, 2.4);
    await chup(`gan-${k}`);
  }
  await gio(0.8);
  await khung(1.15, 0, 2);
  await dungMay(p);
  await chup('dem');
  for (const k of ['densach', 'gx_den', 'leurong']) {
    await toi(k, 2.6);
    await chup(`dem-${k}`);
  }
  const ngay = await E(() => trai.S.day);
  await E(() => {
    let d = 1;
    while (trai.R.vuCua({ ...trai.S, day: d }) !== 3) d++;
    trai.S.day = d;
    trai.applyStage(false);
    trai.bay();
  });
  await gio(0.3, 'tuyet');
  await cho(6000);
  await toi('gx_bunhin', 1.8);
  await chup('tuyet');
  await E((d) => {
    trai.S.day = d;
    trai.applyStage(false);
    trai.bay();
  }, ngay);
  await gio(0.3);
  await cho(5000);
  /* bóng mờ lúc đặt: chỗ được và chỗ vướng */
  await E(() => {
    const v = trai.vuon;
    v.v = 0;
    const g = [v.ghost('gx_rao', trai.field), v.ghost('gx_rao', trai.field), v.ghost('chongbay', trai.field)],
      [x, z] = [0, 9.5];
    g.forEach((q, i) => q.position.set(x + i * 1.6 - 1.6, 0.05, z));
    g[0].tint(true);
    g[1].tint(false);
    g[2].tint(true);
    window.thuMa = g;
  });
  await E(() => {
    const v = trai.view;
    v.zoom = 2.4;
    v.pan.set(-v.t.x, 0, 9.5 - v.t.z);
  });
  await cho(300);
  await dungMay(p);
  await chup('bongma');
  ok(`${may}: bóng mờ có hình`, await E(() => window.thuMa.every((g) => g.children.length > 0)));
  await E(() => window.thuMa.forEach((g) => trai.scene.remove(g)));
  /* chạm từng món giỡn */
  const DOC = () =>
    E(() =>
      Object.entries(trai.vuon.im)
        .filter(([n]) => n.startsWith('gx_') && !n.endsWith(':chongchongc'))
        .map(
          ([n, q]) =>
            `${n}:${Array.from(q.list[0].instanceMatrix.array.slice(0, q.list[0].count * 16), (v) => v.toFixed(3)).join()}`,
        )
        .join(';'),
    );
  for (const k of await E(() => [...new Set(trai.S.do.filter((o) => o.k.startsWith('gx_')).map((o) => o.k))])) {
    await toi(k, 3);
    const truoc = await DOC(),
      mau = await E(() => [...trai.vuon.denMau.values()][0] ?? 0);
    const r = await E((k) => window.thuGion.cham(trai.S.do.find((o) => o.k === k)), k);
    ok(`${may}: ${k} có trò`, r === true);
    await cho(260);
    const giua = await DOC();
    await chup(`cham-${k}`);
    if (k === 'gx_chim' || k === 'gx_phao') {
      await cho(700);
      await chup(`cham-${k}-2`);
    }
    if (k !== 'gx_chong') ok(`${may}: ${k} có nhúc nhích`, giua !== truoc);
    await cho(2400);
    if (k !== 'gx_chong') ok(`${may}: ${k} về chỗ cũ`, (await DOC()) === truoc);
    if (k === 'gx_chong') {
      const goc = () => E(() => trai.vuon.im['gx_chong:chongchongc'].list[0].instanceMatrix.array.slice(0, 16).join()),
        a = await goc();
      await cho(120);
      ok(`${may}: cánh chong chóng quay`, a !== (await goc()));
    }
    if (k === 'gx_den')
      ok(`${may}: đèn đổi màu và giữ màu`, (await E(() => [...trai.vuon.denMau.values()][0])) !== mau);
    if (k === 'gx_den')
      ok(`${may}: màu đèn tới được hình`, await E(() => trai.vuon.im['gx_den:den'].list[0].instanceColor.array[0] > 0));
  }
  await gio(0.8);
  await toi('gx_den', 3);
  await chup('dem-gx_den-doimau');
  await E(() => window.thuGion.cham(trai.S.do.find((o) => o.k === 'gx_den')));
  await cho(1200);
  await chup('dem-gx_den-doimau2');
  ok(
    `${may}: món không có trò thì trả false`,
    await E(() => window.thuGion.cham(trai.S.do.find((o) => o.k === 'densach')) === false),
  );
  /* cất hết đi thì không còn bản nào vẽ */
  ok(
    `${may}: cất đi thì biến mất`,
    await E(() => {
      trai.S.do = trai.S.do.filter((o) => !trai.R.ITEMS[o.k].goc);
      trai.bay();
      return Object.entries(trai.vuon.im)
        .filter(([n]) => n.includes(':'))
        .every(([, q]) => q.list[0].count === 0);
    }),
  );
  ok(`${may}: không lỗi`, !loi.length, loi.join(' | '));
  await dong();
});
await b.close();
console.log(sai ? `HỎNG ${sai}` : 'đạt hết');
process.exit(sai ? 1 : 0);
