// 42 cảnh của truyện một năm ở làng Hogsmeade (hogcanh.js, hogpho.js, hogthem.js). Chạy lại được:
// node thu/hogcanh2.mjs canh <chương 5..10> [dt|ngang|pc|hep] (CHI=candem,hlv: chỉ mấy cảnh ấy) diễn từng cảnh của một
// chương, đếm giờ, soi từng câu, chụp mỗi cảnh một hình (thu/out/canh2-*.jpg)
// node thu/hogcanh2.mjs boqua [dau|cuoi] bỏ qua đủ 42 cảnh ở những lúc khác nhau, không sót hiệu ứng, không ai còn lơ
// lửng
// node thu/hogcanh2.mjs sosanh cảnh làm phố đổi: bỏ qua phải để lại đúng cảnh phố như lúc diễn hết
// node thu/hogcanh2.mjs pho tiệm mở đúng lúc, người thay phiên, chạm vào từng nơi, bong bóng ở ga
// node thu/hogcanh2.mjs it máy bật giảm chuyển động vẫn diễn được các cảnh có hiệu ứng
// Mỗi câu soi: bong bóng không che mặt người nói lẫn người cùng nhóm, không món gì trên phố (dây cờ, đèn, biển, bàn)
// đứng chắn mặt ai, không ai đứng trong nhà, người nói nằm trong khung hình.
import { RA, moGame, moTrinhDuyet } from './trinhduyet.mjs';
const [, , viec = 'canh', a1 = '6', co = 'dt'] = process.argv,
  CO = { dt: [390, 844], hep: [320, 640], ngang: [844, 390], pc: [1366, 768] };
let hong = 0;
const dat = (ok, ten, them = '') => {
  if (!ok) hong++;
  if (!ok || them !== null) console.log(ok ? 'ĐẠT ' : 'HỎNG', ten, them ?? '');
};

/** Trại đã đi hết ba chương và chương bốn, truyện làng ở chặng b. */
const dung = (p, b = 1) =>
  p.evaluate(async (b) => {
    const q = trai,
      S = q.S;
    S.gap = true;
    S.stage = 5;
    S.story = q.R.STORY.length;
    S.cu = { cap: 40 };
    S.mo = true;
    for (const k in S.kim) S.kim[k] = 0;
    for (const k in S.bag) S.bag[k] = 60;
    S.dem = { ...S.dem, don: 60 };
    S.weather = 'nang';
    S.t = 0.4;
    S.cuoi = { b: 10, tu: S.day, gop: {} };
    S.hogthu = { tu: S.day, gui: {}, doc: [] };
    const tep = new URL('src/', location.href).href;
    window.H = await import(tep + 'hogluat.js');
    window.T3 = await import(new URL('vendor/three.min.js', location.href).href);
    window.L42 = await (await import(tep + 'hogcanh.js')).napLoi();
    window.dat = (b) => {
      S.hog = { b, tu: H.CHANG5.length ? q.S.day : 0, gop: {} };
    };
    dat(b);
    await q.dayDu;
    q.applyStage(false);
    q.bay();
  }, b);
const mo = async (br, [w, h], them = {}) => {
  const g = await moGame(br, { w, h, cham: w < 900, q: '?canh=0', ...them }),
    W = [];
  g.page.on('console', (m) => {
    if (m.type() === 'warning' && /hiệu ứng|lời truyện|chưa diễn|chưa tải/.test(m.text()))
      W.push(m.text().slice(0, 160));
  });
  return { ...g, W };
};
/** Soi khung hình của câu đang nói. Trả về danh sách lỗi. */
const SOI = () => {
  const L = [],
    e = document.querySelector('#loi'),
    P = trai.G.pho.ban,
    f = trai.G.folk,
    ten = e.querySelector('b').textContent,
    ai = f.all.find((p) => p.on && document.querySelector('#loi:not(.vong)') && window.TEN_DANG === p.ten),
    sc = trai.toScreen ?? P?.g.toScreen,
    q = e.getBoundingClientRect();
  if (ai && sc) {
    const [x, y, z] = f.dau(ai.ten),
      [a, b] = sc(x, y, z),
      chan = sc(ai.p?.x ?? ai.x, (ai.p?.y ?? 0) + 0.05, ai.z)[1],
      cao = Math.max(20, f.mat(ai.ten) * (chan - b)),
      M = [a - cao * 0.42, b + cao * 0.12, a + cao * 0.42, b + cao * 0.9],
      de =
        Math.max(0, Math.min(q.right, M[2]) - Math.max(q.left, M[0])) *
        Math.max(0, Math.min(q.bottom, M[3]) - Math.max(q.top, M[1]));
    if (de > 6) L.push(`bong bóng che mặt ${ten} (${de.toFixed(0)} điểm)`);
    if (a < 4 || a > innerWidth - 4 || b < 20 || b > innerHeight - 20)
      L.push(`${ten} ra ngoài khung (${a.toFixed(0)}, ${b.toFixed(0)})`);
  }
  const mat = (o) => {
    const [x, y, z] = f.dau(o.ten),
      [a, b] = sc(x, y, z),
      cao = Math.max(20, f.mat(o.ten) * (sc(o.x, (o.nang ?? 0) + 0.05, o.z)[1] - b));
    return [a - cao * 0.4, b + cao * 0.15, a + cao * 0.4, b + cao * 0.88];
  };
  for (const t of AI) {
    const o = f.by[t];
    if (!o?.on || t === window.TEN_DANG) continue;
    const M = mat(o),
      de =
        (Math.max(0, Math.min(q.right, M[2]) - Math.max(q.left, M[0])) *
          Math.max(0, Math.min(q.bottom, M[3]) - Math.max(q.top, M[1]))) /
        ((M[2] - M[0]) * (M[3] - M[1]));
    if (de > 0.25) L.push(`bong bóng của ${ten} che ${(de * 100).toFixed(0)}% mặt ${t}`);
  }
  if (P?.o)
    for (const t of AI) {
      const o = f.by[t];
      if (!o?.on || o.x < 320) continue;
      const M = mat(o),
        T = window.T3,
        r = new T.Raycaster(),
        _ = r.layers.enableAll(),
        D =
          new T.Vector3(...f.dau(t)).distanceTo(trai.cam.position) -
          1.4; /* tấm hình người được vẽ kéo về phía máy quay chừng ấy: đo bằng cách để Ron lần lượt trước, trong và sau dây cờ rồi so với ảnh */
      let k = 0;
      const boi = new Set();
      for (const u of [0.15, 0.5, 0.85])
        for (const w of [0.15, 0.5, 0.85]) {
          const px = M[0] + (M[2] - M[0]) * u,
            py = M[1] + (M[3] - M[1]) * w;
          r.setFromCamera(new T.Vector2((px / innerWidth) * 2 - 1, 1 - (py / innerHeight) * 2), trai.cam);
          r.far = D;
          const c = r.intersectObject(P.nhom, true).find((c) => {
            for (let n = c.object; n; n = n.parent) if (!n.visible) return false;
            return c.object.isMesh && !c.object.material.transparent;
          });
          if (c) {
            k++;
            boi.add(
              c.object.name ||
                Object.entries(P.khoi).find((e) => e[1].geometry === c.object.geometry)?.[0] ||
                c.object.geometry.type,
            );
          }
        }
      if (k > 2) L.push(`mặt ${t} bị ${[...boi].join(', ')} chắn ${k}/9`);
    }
  if (q.left < -1 || q.right > innerWidth + 1 || q.top < 0 || q.bottom > innerHeight + 1)
    L.push('bong bóng tràn màn hình');
  if (P?.o)
    for (const p of f.all) {
      if (!p.on || p.x < 320) continue;
      const x = p.x - 400,
        z = p.z;
      for (const [k, h] of [...Object.entries(P.hop3), ...P.them.hop()]) {
        const le = k === 'lo' ? 0.4 : ['leu', 'ga', 'dauheo'].includes(k) ? 99 : 0.55;
        if (le < 90 && x > h.min.x + le && x < h.max.x - le && z > h.min.z + le && z < h.max.z - le)
          L.push(`${p.ten} đứng trong ${k}`);
      }
    }
  return L;
};
/** Diễn một cảnh, chạm để qua câu, soi từng câu. chup: chụp ở câu thứ mấy. */
async function dien(p, id, { chup = null, ten = '' } = {}) {
  const b = await p.evaluate((id) => {
    const i = H.CHANG5.findIndex((c) => c.id === id);
    dat(i + 1);
    window.xongCanh = 0;
    const c = L42.loi[id];
    window.CAU = [...c.canh, ...(c.canh2 ?? [])];
    window.SO1 = c.canh.length;
    trai.dien('hog' + id).then(() => {
      window.xongCanh = 1;
    });
    return CAU.length;
  }, id);
  const t0 = Date.now();
  let i = -1,
    cu = '',
    loi = [];
  while (Date.now() - t0 < 55000) {
    const r = await p.evaluate(() => {
      const e = document.querySelector('#loi');
      return {
        xong: window.xongCanh,
        chu: e.hidden ? '' : e.querySelector('p').textContent,
        ai: e.querySelector('b').textContent,
      };
    });
    if (r.xong) break;
    if (r.chu && r.ai + r.chu !== cu) {
      cu = r.ai + r.chu;
      /* có cảnh hai người nói cùng một câu liền nhau */
      i++;
      await p.waitForTimeout(260);
      loi.push(
        ...(
          await p.evaluate(
            `(() => { const c = CAU[${i}]; window.TEN_DANG = c[0]; window.AI = ${i} < SO1 ? L42.loi[${JSON.stringify(id)}].ai : L42.loi[${JSON.stringify(id)}].ai2 ?? []; const L = (${SOI})(); if (c[1] !== ${JSON.stringify(r.chu)}) L.push('sai thứ tự câu ${i}'); return L; })()`,
          )
        ).map((q) => `câu ${i}: ${q}`),
      );
      if (i === chup) {
        await p.waitForTimeout(350);
        await p.screenshot({ path: `${RA}/canh2-${id}-${ten}.jpg`, type: 'jpeg', quality: 80 });
      }
      await p.locator('#canh').dispatchEvent('pointerdown');
    } else await p.waitForTimeout(50);
  }
  const het = await p.evaluate(() => window.xongCanh);
  return { cau: i + 1, tong: b, giay: (Date.now() - t0) / 1000, loi, het };
}
/** Trạng thái phố lúc này, để so diễn hết với bỏ qua. */
const chup = (p) =>
  p.evaluate(() => {
    const P = trai.G.pho.ban,
      T = P.them,
      K = P.khoi;
    return JSON.stringify({
      van: ['tiem1', 'tiem2', 'tiem3', 'tiem4'].map((k) => K[k + '_van'].visible),
      bc: K.buucuc_van.visible,
      tam: Object.fromEntries(Object.entries(T.tam).map(([k, m]) => [k, m.visible])),
      do: ['cotDen', 'cau', 'tiec', 'day'].map((k) => !!T[k]?.visible),
      kDen: T.kDen,
      kGa: T.kGa,
      luCo: P.luCo,
      rong: !!T.con?.s.visible,
      choi: !!T.choi?.visible,
      sach: (T.sachs ?? []).some((s) => s.visible),
      mua: !!T.mua?.visible,
      quen: P.quen,
      on: trai.G.folk.all
        .filter((q) => q.on && q.x > 320)
        .map((q) => q.ten)
        .sort(),
      cao: trai.G.folk.all.filter((q) => (q.nang ?? 0) > 0.3).map((q) => q.ten),
    });
  });

const br = await moTrinhDuyet();
if (viec === 'canh') {
  const [w, h] = CO[co],
    { page: p, loi, W, dong } = await mo(br, [w, h]);
  await dung(p);
  const ds = process.env.CHI
    ? process.env.CHI.split(',')
    : await p.evaluate((ch) => H.CHANG5.filter((c) => c.ch === ch).map((c) => c.id), +a1);
  dat(!!process.env.CHI || ds.length === 7, `chương ${a1} có bảy chặng`, null);
  let tong = 0;
  for (const id of ds) {
    const cau = await p.evaluate((id) => {
        const L = [...L42.loi[id].canh, ...(L42.loi[id].canh2 ?? [])],
          i = L.findLastIndex((c) => c[2] && !['phaohoa', 'tau'].includes(c[2]));
        return i >= 0 ? Math.min(i + 1, L.length - 1) : Math.floor(L.length / 2);
      }, id),
      r = await dien(p, id, { chup: cau, ten: co });
    tong += r.giay;
    dat(
      r.het && r.cau === r.tong && !r.loi.length,
      `${id.padEnd(11)} ${r.cau}/${r.tong} câu, ${r.giay.toFixed(1)} giây khi chạm nhanh`,
      r.loi.join('; '),
    );
    await p.waitForTimeout(400);
  }
  dat(!loi.length, 'không có lỗi trong trang', loi.join('\n'));
  dat(!W.length, 'không có cảnh báo của cảnh', W.join('\n'));
  console.log(`cả chương ${tong.toFixed(0)} giây`);
  await dong();
}
if (viec === 'boqua') {
  const { page: p, loi, W, dong } = await mo(br, CO.dt);
  await dung(p, 1);
  const ids = await p.evaluate(() => H.CHANG5.map((c) => c.id)),
    lau = [];
  let cham = 0;
  for (const [i, id] of ids.entries()) {
    if (a1 !== '6' && !((a1 === 'dau') === i < 21)) continue;
    await p.evaluate((id) => {
      dat(H.CHANG5.findIndex((c) => c.id === id) + 1);
      window.xongCanh = 0;
      trai.dien('hog' + id).then(() => {
        window.xongCanh = 1;
      });
    }, id);
    await p.waitForTimeout([150, 900, 2300][i % 3]);
    const t = Date.now();
    await p.click('#qua', { timeout: 3000 }).catch(() => {});
    await p
      .waitForFunction('window.xongCanh', null, { timeout: 12000 })
      .catch(() => dat(false, `${id}: bỏ qua mà không hết`));
    lau.push(Date.now() - t);
    cham = Math.max(cham, Date.now() - t);
    const r = await p.evaluate((id) => {
      const P = trai.G.pho.ban;
      return {
        canh: document.body.classList.contains('canh'),
        loi: !document.querySelector('#loi').hidden,
        o: P?.o,
        rong: P?.them.con?.s.visible,
        viec: P?.them.viec.length,
        cao: trai.G.folk.all.some((q) => (q.nang ?? 0) > 0.6),
      };
    }, id);
    dat(!r.canh && !r.loi && !r.rong && !r.viec && !r.cao, `bỏ qua ${id}`, JSON.stringify(r) === '{}' ? '' : null);
  }
  dat(cham < 9000, `bỏ qua lâu nhất ${cham} ms, giữa ${lau.sort((a, b) => a - b)[lau.length >> 1]} ms`);
  dat(!loi.length, 'không có lỗi trong trang', loi.join('\n'));
  dat(!W.length, 'không có cảnh báo của cảnh', W.join('\n'));
  await dong();
}
if (viec === 'sosanh') {
  const { page: p, loi, W, dong } = await mo(br, CO.dt);
  await dung(p, 1);
  const vePho = async () => {
    await p.evaluate(() => trai.G.pho.vao());
    await p.waitForFunction('trai.G.pho.o', null, { timeout: 20000 });
    await p.waitForTimeout(1300);
    const r = await chup(p);
    await p.evaluate(() => trai.G.pho.ve());
    await p.waitForTimeout(500);
    return r;
  };
  for (const id of ['den', 'sachngay', 'khaitruong', 'thapden']) {
    await dien(p, id);
    const a = await vePho();
    await p.evaluate((id) => {
      window.xongCanh = 0;
      trai.dien('hog' + id).then(() => {
        window.xongCanh = 1;
      });
    }, id);
    await p.waitForTimeout(1200);
    await p.click('#qua', { timeout: 3000 }).catch(() => {});
    await p.waitForFunction('window.xongCanh', null, { timeout: 12000 });
    const b = await vePho();
    dat(a === b, `${id}: bỏ qua giống diễn hết`, a === b ? '' : `\n${a}\n${b}`);
  }
  dat(!loi.length, 'không có lỗi trong trang', loi.join('\n'));
  dat(!W.length, 'không có cảnh báo', W.join('\n'));
  await dong();
}
if (viec === 'pho') {
  const { page: p, loi, W, dong } = await mo(br, CO.dt);
  await dung(p, 13);
  await p.evaluate(() => trai.G.pho.vao());
  await p.waitForFunction('trai.G.pho.o', null, { timeout: 30000 });
  const xem = async (b) => {
    await p.evaluate((b) => dat(b), b);
    await p.waitForTimeout(700);
    return JSON.parse(await chup(p));
  };
  {
    const V = {};
    for (const b of [12, 13, 14, 20, 21, 29, 30, 35, 36, 37, 41, 42]) V[b] = await xem(b);
    const van = (b) => V[b].van.map((v) => (v ? 0 : 1)).join('');
    dat(
      van(12) === '0000' &&
        van(13) === '0010' &&
        van(14) === '1010' &&
        van(20) === '1010' &&
        van(21) === '1110' &&
        van(29) === '1110' &&
        van(30) === '1111',
      'bốn tiệm bỏ ván đúng chặng',
      [12, 13, 14, 21, 30].map(van).join(' '),
    );
  }
  await p.waitForTimeout(1500);
  const tam = {};
  for (const b of [20, 21, 34, 35]) tam[b] = (await xem(b)).tam;
  dat(
    !tam[20].leu && tam[21].leu && !tam[34].ga && tam[35].ga && tam[35].dauheo,
    'Lều Hét từ chặng 21, ga và quán Đầu Heo từ chặng 35',
    JSON.stringify(tam),
  );
  {
    const v41 = await xem(41),
      v42 = await xem(42);
    dat(
      v41.do[2] && v41.do[3] && v41.kDen === 0 && v42.kDen === 1 && v42.kGa === 1,
      'bàn tiệc với dây đèn sau chặng bày tiệc, thắp sáng sau đêm cuối',
    );
    const xa = await p.evaluate(async () => {
      const c = trai.S.hog.tu;
      trai.S.hog.tu = c - 1;
      await new Promise((ok) => setTimeout(ok, 400));
      const T = trai.G.pho.ban.them,
        r = [T.tiec.visible, T.day.visible, T.kDen];
      trai.S.hog.tu = c;
      return r;
    });
    dat(!xa[0] && xa[1] && xa[2] === 1, 'hôm sau dọn bàn, dây đèn ở lại', xa.join());
  }
  {
    const L = await p.evaluate(async () => {
      const r = [],
        d = trai.S.day;
      for (let i = 0; i < 6; i++) {
        trai.S.day = d + i;
        r.push(trai.G.pho.ban.quen.join('+'));
      }
      trai.S.day = d;
      return r;
    });
    dat(
      new Set(L).size >= 3 && L.every((q) => q.split('+').length === 3 && q.startsWith('percy')),
      'mỗi ngày ba người, thay phiên',
      L.join(' | '),
    );
  }
  /* chạm vào từng nơi: bảng nào mở, hay câu nào hiện */
  await p.evaluate(() => {
    const B = trai.G.pho.ban.g.bang;
    window.goi = [];
    for (const k of ['moQuan', 'moBuuCuc', 'moBep', 'moXuong', 'moTau', 'moNam', 'moRong'])
      if (B[k])
        B[k] = () => {
          goi.push(k);
        };
  });
  const cham = (k) =>
      p.evaluate(async (k) => {
        goi.length = 0;
        document.querySelector('#hint').textContent = '';
        trai.G.pho.ban.toi(k);
        await new Promise((ok) => setTimeout(ok, 60));
        return goi[0] ?? document.querySelector('#hint').textContent;
      }, k),
    R = {};
  await xem(5);
  R.keoDong = await cham('tiem1');
  await xem(25);
  for (const k of ['tiem1', 'tiem2', 'tiem3', 'tiem4', 'leu', 'bacaychoi', 'buucuc']) R[k] = await cham(k);
  await xem(40);
  for (const k of ['leu', 'ga', 'dauheo', 'tiem4']) R[k + '40'] = await cham(k);
  console.log(JSON.stringify(R, null, 1));
  dat(
    R.tiem1 === 'moBep' &&
      R.tiem2 === 'moXuong' &&
      R.tiem3 === 'moNam' &&
      R.leu === 'moRong' &&
      R.ga40 === 'moTau' &&
      R.bacaychoi === 'moQuan' &&
      R.buucuc === 'moBuuCuc',
    'nơi có bảng thì mở bảng',
  );
  dat(
    /Mật\. Ván đóng/.test(R.keoDong) &&
      /Lều Hét\./.test(R.leu40) &&
      /Đầu Heo\./.test(R.dauheo40) &&
      /Giẻ Vui\./.test(R.tiem440),
    'nơi không có bảng thì đọc một câu',
  );
  const pin = await p.evaluate(async () => {
    trai.S.tau = undefined;
    await new Promise((ok) => setTimeout(ok, 500));
    const co = !!document.querySelector('[aria-label*="thùng quà"]:not([hidden])');
    return [co, trai.G.pho.ban.them.tam.tau?.visible];
  });
  dat(pin[0] && pin[1], 'có thùng quà thì tàu đỗ ở ga và có bong bóng', pin.join());
  for (const [ten, x] of [
    ['trai', -30],
    ['phai', 30],
  ]) {
    await p.evaluate((x) => {
      trai.view.pan.x = x;
      trai.G.pho.ban.khep();
    }, x);
    await p.waitForTimeout(600);
    const k = ten === 'trai' ? 'dauheo' : 'ga',
      q = await p.evaluate((k) => {
        const b = [...trai.G.pho.ban.them.hop()].find((o) => o[0] === k)[1];
        return trai.G.pho.ban.g.toScreen(400 + (b.min.x + b.max.x) / 2, 2.2, (b.min.z + b.max.z) / 2);
      }, k);
    await p.evaluate(() => {
      goi.length = 0;
      document.querySelector('#hint').textContent = '';
    });
    await p.touchscreen.tap(q[0], q[1]);
    await p.waitForTimeout(300);
    const r = await p.evaluate(() => goi[0] ?? document.querySelector('#hint').textContent);
    dat(k === 'ga' ? r === 'moTau' : /Đầu Heo/.test(r), `chạm ngón tay vào ${k}`, r);
  }
  dat(!loi.length, 'không có lỗi trong trang', loi.join('\n'));
  dat(!W.length, 'không có cảnh báo', W.join('\n'));
  await dong();
}
if (viec === 'it') {
  const { page: p, loi, W, dong } = await mo(br, CO.dt);
  await p.emulateMedia({ reducedMotion: 'reduce' });
  await p.reload();
  await p.waitForFunction("window.trai?.S && document.querySelector('#boot').classList.contains('gone')", null, {
    timeout: 25000,
  });
  await p.waitForTimeout(800);
  await dung(p);
  for (const id of ['tienghu', 'thaday', 'trancau', 'thapden']) {
    const r = await dien(p, id, { chup: 4, ten: 'it' });
    dat(
      r.het && r.cau === r.tong && !r.loi.length,
      `${id} khi giảm chuyển động, ${r.giay.toFixed(1)} giây`,
      r.loi.join('; '),
    );
  }
  dat(!loi.length, 'không có lỗi trong trang', loi.join('\n'));
  dat(!W.length, 'không có cảnh báo', W.join('\n'));
  await dong();
}
await br.close();
console.log(hong ? `HỎNG ${hong}` : 'ĐẠT HẾT');
process.exit(hong ? 1 : 0);
