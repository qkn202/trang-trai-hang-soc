// node cuahang.mjs [luat|dt|pc|nho|ngang] : cửa hàng Hẻm Xéo và năm căn nhà mua được. luat: giá, cấp, mua bán, bản lưu,
// luật máy chủ (không cần trình duyệt). Còn lại: bấm thật trong trang ở từng cỡ màn hình.
import * as R from '../src/rules.js';
import * as A from '../src/ao.js';
import * as K from '../src/cap.js';
import * as BB from '../src/banbe.js';
import { kiem, cuaCai } from '../src/kiem.js';
const viec = process.argv[2] ?? 'luat,dt,pc,nho,ngang';
let sai = 0;
const xem = (ten, dung, them = '') => {
    if (!dung) sai++;
    console.log(`${dung ? 'được' : 'HỎNG'}  ${ten}${them ? ` (${them})` : ''}`);
  },
  sao = (o) => JSON.parse(JSON.stringify(o));
/** Đưa trại lên đúng cấp n. */
const lenCap = (s, n) => {
    while (K.capTrai(s) < n) (s.dem ??= {}).don = (s.dem.don ?? 0) + 5;
    s.capNhan = K.capTrai(s);
    return s;
  },
  cho = (s, k) => {
    for (let j = 13; j >= -20; j--)
      for (let i = -21; i <= 20; i++) if (R.canPut(s, k, { i, j, r: 0 })) return { i, j, r: 0 };
    return null;
  };
if (viec.includes('luat')) {
  const T0 = Date.UTC(2026, 11, 26, 2),
    moi = (cap = 30, story = R.STORY.length) => {
      const s = R.newGame();
      s.story = story;
      s.stage = 5;
      s.xu = 300_000;
      s.luc = T0;
      s.khu = Object.keys(K.DAT_MO);
      return lenCap(s, cap);
    };
  xem(
    'có đủ năm căn, giá và cấp tăng dần',
    R.NHA_MUA.join() === 'choitra,thapcu,nhacay,nhahagrid,tiemweasley' &&
      R.NHA_MUA.every(
        (k, i, L) => !i || (R.ITEMS[k].gia > R.ITEMS[L[i - 1]].gia && R.ITEMS[k].cap > R.ITEMS[L[i - 1]].cap),
      ),
  );
  xem(
    'nhà chỉ để đẹp: không giúp luống, không thay được món nào',
    R.NHA_MUA.every((k) => !R.ITEMS[k].giup && !R.ITEMS[k].nhu && !R.ITEMS[k].ky && R.ITEMS[k].dan),
  );
  xem(
    'không căn nào được tặng qua cấp',
    R.NHA_MUA.every((k) => K.daTang(k, 200) === 0),
  );
  {
    const s = moi();
    s.xu = 300_000;
    for (const k of R.NHA_MUA) {
      const x0 = s.xu,
        ref = R.buyItem(s, k, cho(s, k));
      xem(`mua ${R.tenNho(k)}: trừ đúng giá`, !!ref && x0 - s.xu === R.ITEMS[k].gia && !R.boxOf(s, ref).cu);
      xem(`${R.ITEMS[k].vi}: không mua được căn thứ hai`, cho(s, k) === null || R.buyItem(s, k, cho(s, k)) === null);
    }
    const n = R.NHA_MUA.reduce((t, k) => t + R.ITEMS[k].gia, 0);
    xem('mua hết năm căn tốn 230.000', n === 230_000 && s.xu === 70_000);
    const c0 = cuaCai(s);
    for (const k of R.NHA_MUA) {
      const x0 = s.xu,
        xu = R.removeItem(s, { do: s.do.findIndex((o) => o.k === k) });
      xem(`bán ${R.tenNho(k)} không lời không lỗ`, xu === R.ITEMS[k].gia && s.xu - x0 === xu);
    }
    xem('mua rồi bán hết: về đúng số tiền đầu, của cải không đổi', s.xu === 300_000 && cuaCai(s) === c0);
  }
  for (const k of R.NHA_MUA) {
    const s = moi(2, 0);
    while (K.capTrai(s) < R.ITEMS[k].cap - 1) lenCap(s, K.capTrai(s) + 1);
    const o = cho(s, k);
    xem(
      `${R.ITEMS[k].vi}: chưa tới cấp ${R.ITEMS[k].cap} thì chưa bán`,
      K.capTrai(s) < R.ITEMS[k].cap && R.buyItem(s, k, o) === null && s.xu === 300_000,
    );
    lenCap(s, R.ITEMS[k].cap);
    xem(
      `${R.ITEMS[k].vi}: tới cấp thì mua được, thiệp lên cấp có báo`,
      !!R.buyItem(s, k, o) && K.moCap(R.ITEMS[k].cap).some((t) => t.includes(R.tenNho(k))),
    );
  }
  {
    const s = moi();
    s.xu = 14_999;
    xem('thiếu một Sickle thì không mua được', R.buyItem(s, 'choitra', cho(s, 'choitra')) === null && s.xu === 14_999);
    s.xu = 15_000;
    const ref = R.buyItem(s, 'choitra', cho(s, 'choitra'));
    s.do.splice(ref.do, 1);
    s.co.choitra = 1;
    const c = cuaCai(s);
    const r2 = R.buyItem(s, 'choitra', cho(s, 'choitra'));
    xem(
      'nhà bị dời vào khay thì bày lại không mất tiền, vẫn là đồ đã mua',
      !!r2 && s.xu === 0 && !R.boxOf(s, r2).cu && cuaCai(s) === c,
    );
    xem('đang có trong khay thì vẫn tính là đã có', R.soMon(s, 'choitra') === 1);
  }
  {
    const s = moi(),
      ref = R.buyItem(s, 'nhahagrid', cho(s, 'nhahagrid'));
    xem(
      'sơn nhà mới: màu cho không mặc được, màu đã mua dùng chung',
      A.macAo(s, 'nhahagrid', 'm', 'luc') &&
        A.muaAo(s, 'nha', 'm', 'tim') &&
        A.macAo(s, 'nhahagrid', 'm', 'tim') &&
        s.ao.nhahagrid.m === 'tim' &&
        s.ao.nha.m === 'tim',
    );
    xem('nhà mới không đổi được kiểu mái', !A.macAo(s, 'nhahagrid', 'k', 'rom') && !A.muaAo(s, 'choitra', 'k', 'rom'));
    xem(
      'khuôn áo hợp lệ, lưu rồi mở lại còn nguyên',
      A.aoHop(s) && JSON.stringify(R.moTrai(sao(s)).ao.nhahagrid) === '{"m":"tim"}',
    );
    xem(
      'khách ghé thấy đúng căn nhà và màu',
      (() => {
        const m = BB.moXem(sao(BB.traiXem(s)));
        return m.do.some((o) => o.k === 'nhahagrid') && m.ao.nhahagrid.m === 'tim';
      })(),
    );
    s.ao.choitra = { m: 'hong' };
    xem('mặc màu chưa mua bị bắt', !A.aoHop(s));
    void ref;
  }
  /* máy chủ */
  {
    const t0 = moi(),
      KI = (sau, truoc = t0) => {
        sau.luc = T0 + 60_000;
        return kiem(truoc, sau, T0, T0 + 60_000).loi;
      },
      mua = sao(t0);
    R.buyItem(mua, 'tiemweasley', cho(mua, 'tiemweasley'));
    A.macAo(mua, 'tiemweasley', 'm', 'do');
    xem('máy chủ: mua thật thì qua', !KI(mua).length, KI(mua).join());
    const ban = sao(mua);
    R.removeItem(ban, { do: ban.do.findIndex((o) => o.k === 'tiemweasley') });
    xem('máy chủ: bán lại thì qua', !KI(ban, mua).length, KI(ban, mua).join());
    const gian = (ten, f, ma) => {
        const s = sao(t0);
        f(s);
        const l = KI(s);
        xem(`máy chủ: ${ten}`, l.includes(ma), l.join());
      },
      o = cho(t0, 'nhacay');
    gian(
      'nhà từ trên trời rơi xuống bị bắt',
      (s) => {
        s.do.push({ k: 'nhacay', ...o });
      },
      'tien',
    );
    gian(
      'nhà trong khay mà không trả tiền bị bắt',
      (s) => {
        s.co.nhacay = 1;
      },
      'tien',
    );
    gian(
      'khai nhà là đồ được tặng bị bắt',
      (s) => {
        s.do.push({ k: 'nhacay', ...o, cu: 1 });
      },
      'mon-nha',
    );
    gian(
      'hai căn cùng loại bị bắt',
      (s) => {
        s.co.choitra = 2;
        s.xu -= 30_000;
      },
      'mon-nha',
    );
    const non = sao(t0);
    void non;
    const it = R.newGame();
    it.xu = 100_000;
    it.luc = T0;
    const itSau = sao(it);
    itSau.xu -= 90_000;
    itSau.co.tiemweasley = 1;
    xem('máy chủ: chưa tới cấp mà có nhà bị bắt', KI(itSau, it).includes('mon-nha'), KI(itSau, it).join());
  }
}
const CO = { dt: [390, 844], pc: [1440, 900], nho: [360, 640], ngang: [844, 390] },
  man = Object.keys(CO).filter((k) => viec.split(',').includes(k));
if (man.length) {
  const { moTrinhDuyet, moGame, song, RA } = await import('./trinhduyet.mjs');
  (await import('node:fs')).mkdirSync(`${RA}cuahang`, { recursive: true });
  const b = await moTrinhDuyet();
  await song(man, 2, async (ten) => {
    const [w, h] = CO[ten],
      { page: p, loi, dong } = await moGame(b, { w, h, cham: w < 900, q: '?canh=0' }),
      st = (e, a) => p.evaluate(e, a),
      log = [],
      X = (t, d, m = '') => {
        if (!d) sai++;
        log.push(`${d ? 'được' : 'HỎNG'}  ${ten}: ${t}${m !== '' ? ` (${m})` : ''}`);
      },
      nghi = (ms = 260) => p.waitForTimeout(ms);
    let n = 0;
    const chup = (t) => p.screenshot({ path: `${RA}cuahang/${ten}-${n++}-${t}.jpg`, type: 'jpeg', quality: 84 }),
      bam = async (s) => {
        await p.click(s);
        await nghi();
      };
    p.setDefaultTimeout(12000);
    try {
      await st(async () => {
        const q = window.trai,
          S = q.S;
        await q.dangDu;
        S.gap = true;
        S.story = q.R.STORY.length;
        S.stage = 5;
        S.mill = S.mo = true;
        S.order = q.R.EXTRA[7];
        S.t = 0.3;
        S.weather = 'nang';
        S.day = 20;
        S.xu = 47_000;
        S.dem ??= {};
        while (q.K.capTrai(S) < 14) S.dem.don = (S.dem.don ?? 0) + 5;
        S.capNhan = q.K.capTrai(S);
        for (const k in S.kim) S.kim[k] = 0;
        q.applyStage(false);
        q.bay();
        q.view.film = null;
      });
      await nghi(500);
      await chup('trai');
      const de = await st(() => {
        const r = (s) => {
            const e = document.querySelector(s);
            if (!e || e.hidden || !e.getClientRects().length) return null;
            const q = e.getBoundingClientRect();
            return [q.left, q.top, q.right, q.bottom];
          },
          a = r('#cuaHang'),
          hop = ['#xay', '#kimBtn', '#order', '#tray', '#sleep', '#trai', '#dua', '#xu', '#goods', '#date'].filter(
            (s) => {
              const q = r(s);
              return q && a[0] < q[2] - 1 && a[2] > q[0] + 1 && a[1] < q[3] - 1 && a[3] > q[1] + 1;
            },
          );
        return [
          a.map(Math.round),
          hop,
          a[0] >= 0 && a[1] >= 0 && a[2] <= innerWidth && a[3] <= innerHeight,
          document.querySelector('#cuaHang').scrollWidth <= document.querySelector('#cuaHang').clientWidth,
        ];
      });
      X('nút Cửa hàng nằm gọn, không đè nút nào', de[2] && de[3] && !de[1].length, JSON.stringify(de));
      await bam('#cuaHang');
      const gon = () =>
        st(() => {
          const d = document.querySelector('#sheet'),
            xau = [...d.querySelectorAll('button')]
              .filter((e) => {
                const r = e.getBoundingClientRect();
                return r.height < 42 || e.scrollWidth > e.clientWidth + 1 || r.right > innerWidth + 1;
              })
              .map((e) => e.textContent.slice(0, 24)),
            hinh = [...d.querySelectorAll('img')].filter(
              (e) => !e.getAttribute('src') || e.getAttribute('src') === 'undefined',
            ).length;
          return { xau, hinh, tran: d.scrollWidth > d.clientWidth + 1 };
        });
      for (const g of ['nha', 'trang', 'nong', 'suu']) {
        await bam(`[data-gian="${g}"]`);
        const q = await gon();
        X(`gian ${g}: chữ và nút gọn, hình đủ`, !q.xau.length && !q.hinh && !q.tran, JSON.stringify(q));
        await chup(`gian-${g}`);
        if (g !== 'nong') {
          await st("document.querySelector('#sheet').scrollTop = 700");
          await nghi(120);
          const dinh = await st(() => {
            const d = document.querySelector('#sheet').getBoundingClientRect(),
              t = document.querySelector('.gianHang').getBoundingClientRect();
            return Math.abs(t.top - d.top) < 24;
          });
          X(`gian ${g}: cuộn xuống vẫn thấy hàng thẻ`, dinh);
          await chup(`gian-${g}-duoi`);
          await st("document.querySelector('#sheet').scrollTop = 0");
        }
      }
      for (const c of ['chuTo', 'chuRatTo']) {
        await st((c) => document.documentElement.classList.add(c), c);
        await nghi(120);
        const x = await st(() => {
          const d = document.querySelector('#sheet');
          return [
            d.scrollWidth > d.clientWidth,
            [...d.querySelectorAll('.gianHang button')].filter((e) => e.scrollWidth > e.clientWidth + 1).length,
          ];
        });
        X(`${c}: bảng không tràn ngang, thẻ đủ chữ`, !x[0] && !x[1], x.join());
        await st((c) => document.documentElement.classList.remove(c), c);
      }
      const mon = await st(() => {
        const g = window.trai,
          c = g.cuaHang,
          het = new Set();
        for (const k of ['nha', 'trang', 'nong', 'suu']) {
          c.mo(k);
          document.querySelectorAll('#sheet [data-mon]').forEach((e) => het.add(e.dataset.mon));
        }
        return Object.keys(g.R.ITEMS).filter(
          (k) =>
            !g.R.ITEMS[k].nha &&
            k !== 'bien' &&
            !k.startsWith('chau_') &&
            g.R.ITEMS[k].ky !==
              'rieng' /* chậu giống lạ ươm trong Sổ giống lạ, món độc quyền chỉ hiện cho chủ sở hữu */ &&
            !het.has(k),
        );
      });
      X('món nào bày được cũng có mặt trong cửa hàng', !mon.length, mon.join());
      await st("trai.cuaHang.mo('nha')");
      await nghi();
      const nut = (k) =>
        st((k) => {
          const e = document.querySelector(`#sheet [data-mon="${k}"] button`);
          return e && [e.textContent, e.disabled];
        }, k);
      X(
        'căn chưa tới cấp thì nói cấp mấy',
        (await nut('tiemweasley')).join() === 'Cấp 24,true' && (await nut('nhahagrid')).join() === 'Cấp 18,true',
      );
      X('căn đủ cấp thì ghi giá', (await nut('choitra')).join() === '15.000,false', (await nut('choitra')).join());
      const cho = (e) => p.waitForFunction(e, null, { timeout: 14000 }),
        thay = () =>
          st(() => {
            const g = window.trai,
              c = g.xay.cam;
            return {
              xu: g.S.xu,
              on: g.xay.on,
              k: c?.k,
              ok: c?.ok,
              co: g.S.do.filter((o) => g.R.ITEMS[o.k].mot).map((o) => o.k),
            };
          }),
        noi = () => st("document.querySelector('#tay p')?.textContent");
      await bam('#sheet [data-lay="choitra"]');
      await cho("trai.xay.cam?.k === 'choitra'");
      await nghi(900);
      let t = await thay();
      X(
        'bấm mua: đóng bảng, cầm sẵn căn nhà, chưa trừ tiền',
        t.on && t.ok && t.xu === 47_000 && !(await st("document.querySelector('#sheet').open")),
        JSON.stringify(t),
      );
      X('nói rõ khi nào mới trả tiền', /Bấm Đặt mới trả 15\.000 Sickle/.test(await noi()), await noi());
      const thayNha = await st(() => {
        const g = window.trai,
          c = g.xay.cam,
          [a, b2] = g.toScreen(c.x, 1, c.z);
        return a > 0 && a < innerWidth && b2 > 40 && b2 < innerHeight - 60;
      });
      X('căn đang cầm nằm trong màn hình', thayNha);
      await chup('cam');
      await bam('#tay [data-v="huy"]');
      t = await thay();
      X('bấm Thôi: không mất đồng nào', t.xu === 47_000 && !t.k && !t.co.length);
      await bam('#khay [data-hang]');
      X(
        'nút trong khay mở lại cửa hàng',
        await st("document.querySelector('#sheet').open && !!document.querySelector('.gianHang')"),
      );
      await bam('#sheet [data-lay="choitra"]');
      await cho("trai.xay.cam?.k === 'choitra'");
      await nghi(300);
      await bam('#tay [data-v="xoay"]');
      await nghi(200);
      if (!(await thay()).ok)
        await st(() => {
          const x = window.trai.xay;
          x.xoay();
          x.xoay();
          x.xoay();
        });
      await bam('#tay [data-v="dat"]');
      X(
        'bấm Đặt món từ 1.000: hỏi lại, chưa trừ tiền',
        (await thay()).xu === 47_000 && !!(await st("document.querySelector('#traCo')")),
      );
      await nghi(200);
      await bam('#traCo');
      await nghi(500);
      t = await thay();
      X(
        'bấm Đặt: trừ đúng 15.000, nhà đứng trong trại',
        t.xu === 32_000 && t.co.join() === 'choitra',
        JSON.stringify(t),
      );
      await bam('#khay [data-hang]');
      X('đã có rồi thì nút thành Đổi màu', (await nut('choitra')).join() === 'Đổi màu,false');
      await bam('#sheet [data-son="choitra"]');
      await nghi(1300);
      X(
        'khung màu mở đúng căn',
        (await st("trai.xay.ao.on && trai.xay.ao.cho === 'choitra'")) &&
          (await st("document.querySelectorAll('.theAo button').length")) === 3,
      );
      await bam('[data-ao="lam"]');
      const vl = () =>
        st(() => {
          const m = window.trai.vuon.im.choitra.list[0].material;
          return [!!m.defines?.VUNG, m.u.uVung.value.map((v) => +v.w.toFixed(1)).join('')];
        });
      X(
        'màu có sẵn: đổi ngay, chỉ phần mái',
        JSON.stringify(await vl()) === '[true,"00.9000"]',
        JSON.stringify(await vl()),
      );
      await bam('[data-ao="tim"]');
      X('màu phải mua: có nút giá', /2\.000/.test(await st("document.querySelector('[data-mua]')?.textContent ?? ''")));
      await bam('[data-mua]');
      await nghi(200);
      await bam('#traCo');
      await nghi(200);
      t = await thay();
      X('mua màu: trừ 2.000', t.xu === 30_000 && (await st('trai.S.ao.choitra.m')) === 'tim');
      await bam('[data-loai="g"]');
      await bam('[data-ao="do"]');
      await bam('[data-loai="t"]');
      await bam('[data-ao="bo"]');
      await nghi(300);
      await chup('mau');
      await bam('#xongXay');
      X(
        'rời khung: màu chưa mua thì bỏ, màu đã mua còn',
        JSON.stringify(await st('trai.S.ao.choitra')) === '{"m":"tim","t":"bo"}',
        JSON.stringify(await st('trai.S.ao.choitra')),
      );
      await nghi(1200);
      /* vào sơn thẳng từ cửa hàng thì bấm Xong một lần là về trại, không kẹt lại ở Xây */
      X('sơn từ cửa hàng: Xong một lần là về trại', await st('!trai.xay.on && !trai.xay.ao.on'));
      await bam('#xay');
      await nghi(500);
      /* bấm vào mái cao: phải trúng căn nhà */
      const mai = await st(() => {
        const g = window.trai,
          o = g.S.do.find((q) => q.k === 'choitra'),
          [x, z] = g.R.center(g.R.ITEMS.choitra, o);
        const v = g.view;
        v.film = null;
        v.zoom = 1.5;
        v.pan.set(x - v.t.x, 0, z - v.t.z - 0.6);
        return [x, z];
      });
      await nghi(900);
      const cham = await st(([x, z]) => window.trai.toScreen(x, 2.75, z), mai);
      if (cham[1] > 90 && cham[1] < h - 170) {
        await p.mouse.click(...cham);
        await nghi(400);
        t = await thay();
        X('chạm mái cao là nhấc đúng căn nhà', t.k === 'choitra', `${t.k} ${cham.map(Math.round)}`);
        X(
          'nhà đang nhấc giữ màu đã sơn',
          await st(() => {
            let c = false;
            window.trai.xay.cam?.g.traverse((q) => {
              if (q.isMesh && q.material.defines?.VUNG && q.material.u.uVung.value[1].w > 0.5) c = true;
            });
            return c;
          }),
        );
        await chup('nhac');
        X('nút bán ghi đúng giá mua', /Bán \+15\.000/.test(await st("document.querySelector('#tay').textContent")));
        await bam('#tay [data-v="bo"]');
        t = await thay();
        X('bán: trả lại đủ tiền', t.xu === 45_000 && !t.co.length, JSON.stringify(t));
      } else log.push(`được  ${ten}: mái ra ngoài khung, bỏ qua phần chạm mái`);
      await st('trai.xay.close(); trai.thaMay()');
      await nghi(900);
      /* xe cuối tuần, món nhỏ */
      const xe = await st(() => {
        const g = window.trai,
          S = g.S,
          d0 = S.day;
        for (let d = d0; d < d0 + 9; d++) {
          S.day = d;
          if (g.K.coXe(S)) break;
        }
        g.cuaHang.mo('trang');
        return [g.K.coXe(S), document.querySelector('#sheet [data-xe]')?.dataset.xe];
      });
      X('có xe thì ba món của xe bán được', xe[0] && !!xe[1], xe.join());
      if (xe[1]) {
        const x0 = (await thay()).xu;
        await bam(`#sheet [data-xe="${xe[1]}"]`);
        if (await st("!!document.querySelector('#traCo')")) {
          await nghi(200);
          await bam('#traCo');
          await nghi(200);
        }
        X(
          'mua đồ trên xe: vào khay, nút thành Đặt',
          (await nut(xe[1])).join() === 'Đặt,false' &&
            (await st((k) => window.trai.S.co[k], xe[1])) === 1 &&
            (await thay()).xu < x0,
        );
      }
      await st("trai.cuaHang.mo('trang')");
      await bam('#sheet [data-lay="hoa"]');
      await cho("trai.xay.cam?.k === 'hoa'");
      await nghi(700);
      const x1 = (await thay()).xu;
      await bam('#tay [data-v="dat"]');
      X('mua bụi hoa: trừ 32', x1 - (await thay()).xu === 32);
      await st('trai.xay.close()');
      await nghi(300);
      /* đủ năm căn: bày, lưu, mở lại, bạn ghé */
      await st(async () => {
        const g = window.trai,
          S = g.S,
          R = g.R;
        S.dem.don = 9000;
        while (g.K.capTrai(S) < 24) S.dem.don += 50;
        S.capNhan = g.K.capTrai(S);
        S.khu = Object.keys(g.K.DAT_MO);
        S.xu = 260_000;
        for (const k of R.NHA_MUA) {
          let o = null;
          for (let j = 13; j >= -20 && !o; j--)
            for (let i = -21; i <= 20 && !o; i++) if (R.canPut(S, k, { i, j, r: 0 })) o = { i, j, r: 0 };
          if (o) R.buyItem(S, k, o);
        }
        S.ao = { ...S.ao, thapcu: { m: 'do' }, tiemweasley: { m: 'vang', g: 'den' } };
        await Promise.all([g.taiBo('xom1'), g.taiBo('xom2')]);
        g.bay();
      });
      await nghi(700);
      t = await thay();
      X('mua được cả năm căn', t.co.length === 5 && t.xu === 30_000, JSON.stringify(t));
      const ve = () =>
        st(() =>
          window.trai.R.NHA_MUA.map((k) => {
            const m = window.trai.vuon.im[k]?.list[0];
            return `${m?.count ?? 0}${m?.material.defines?.VUNG ? 's' : ''}`;
          }).join(),
        );
      X('năm căn đều hiện, căn nào sơn thì căn ấy đổi', (await ve()) === '1s,1s,1,1,1s', await ve());
      await chup('namcan');
      await st('trai.cuaHang.g.luu()');
      await nghi(500);
      await p.reload();
      await p.waitForFunction("window.trai?.S && document.querySelector('#boot').classList.contains('gone')", null, {
        timeout: 25000,
      });
      await cho('trai.R.NHA_MUA.every((k) => trai.vuon.im[k]?.list[0].count === 1)');
      X('mở lại trang: năm căn và màu còn nguyên', (await ve()) === '1s,1s,1,1,1s', await ve());
      const ban = await st(async () => {
        const g = window.trai,
          xa = (n) => new Promise((ok) => setTimeout(ok, n));
        await g.dangDu;
        const x = g.BB.traiXem({ ...g.S, ao: { nhahagrid: { m: 'luc' } } }),
          m = () => g.R.NHA_MUA.map((k) => (g.vuon.im[k]?.list[0].material.defines?.VUNG ? 's' : '-')).join('');
        await g.thamBan.g.sang({ ten: 'Thử', uid: 'thu', nha: 'Ravenclaw' }, x);
        await xa(400);
        const a = m(),
          an =
            !document.body.classList.contains('tham') ||
            getComputedStyle(document.querySelector('#cuaHang')).visibility === 'hidden';
        await g.thamBan.g.ve();
        await xa(400);
        return [a, m(), an];
      });
      X(
        'sang trại bạn thấy màu nhà của bạn, về thấy màu nhà mình',
        ban[0] === '---s-' && ban[1] === 'ss--s',
        ban.join(),
      );
      X('đang ở trại bạn thì không có nút Cửa hàng', ban[2]);
    } catch (e) {
      X(
        'chạy trọn bài',
        false,
        String(e.stack)
          .split('\n')
          .filter((l) => /Error|exceeded|cuahang/.test(l))
          .join(' ')
          .slice(0, 400),
      );
      await chup('hong');
    }
    X('không lỗi', !loi.length, loi.slice(0, 2).join(' | '));
    console.log(log.join('\n'));
    await dong();
  });
  await b.close();
}
console.log(sai ? `${sai} chỗ sai` : 'đạt hết');
process.exit(sai ? 1 : 0);
