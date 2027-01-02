// node chamruong.mjs [nhanh | that] : chạm trên ruộng và quanh ruộng, bằng cú chạm thật, ở điện thoại và máy tính, ở cả
// hai nhịp (bản công khai, bản giờ thật trong trang HPVN giả).
// Thần lùn to, có vòng sáng, mũi tên chỉ và chạm lệch 40 điểm ảnh vẫn trúng; người đang đi và ghim của họ không cướp cú
// chạm trên luống; chạm biểu tượng đất bạc màu, trồng lặp thì chỉ nghe giải thích; nút Nhổ cây chỉ hiện sau chạm đơn;
// chạm đâu trên thân lò, bò, gà, vạc cũng ăn kể cả lúc mèo ngủ cạnh.
import { RA, DIA, moGame, moTrinhDuyet, song, dungMay } from './trinhduyet.mjs';
const hong = [],
  b = await moTrinhDuyet(),
  la = (chu, dung, them = '') => {
    if (!dung) hong.push(chu);
    console.log(dung ? 'được ' : 'HỎNG', chu, them);
  };
/** Bản giờ thật: trang HPVN giả, trại vừa hết chương một. Trả về khung có window.trai. */
async function moThat(w, h) {
  const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 500 }),
    page = await c.newPage(),
    loi = [];
  page.on('pageerror', (e) => loi.push(String(e.stack).slice(0, 300)));
  page.on('console', (m) => {
    if (m.type() === 'error' && !/404/.test(m.text())) loi.push(m.text().slice(0, 200));
  });
  await page.goto(`${DIA.replace('index.html', 'thu/hpvn.html')}?mo=0`);
  await page.waitForFunction('window.hpvn');
  await page.addStyleTag({
    content:
      '#dieuKhien,#may b{display:none!important}body{grid-template-rows:1fr!important}#may{gap:0!important}#may section{grid-template-rows:1fr!important}',
  });
  await page.evaluate(() => {
    const s = hpvn.sauChuong();
    s.gap = true;
    hpvn.chep(s);
    void hpvn.mo();
  });
  const el = page.locator('iframe').first();
  await el.waitFor();
  const f = await (await el.elementHandle()).contentFrame();
  await f.waitForFunction('window.trai?.S && document.querySelector("#boot").classList.contains("gone")', null, {
    timeout: 40000,
  });
  return { page, f, loi, dong: () => c.close() };
}
const CO = [
    ['dt', 390, 844],
    ['pc', 1366, 768],
  ],
  BAN = ['nhanh', 'that'].filter((k) => !process.argv[2] || k === process.argv[2]);
await song(
  BAN.flatMap((k) => CO.map((c) => [k, ...c])),
  2,
  async ([ban, may, w, h]) => {
    const ten = `${ban} ${may}`,
      { page: p, f = p, loi, dong } = ban === 'that' ? await moThat(w, h) : await moGame(b, { w, h, q: '?canh=0' }),
      E = (...a) => f.evaluate(...a),
      cho = (ms) => p.waitForTimeout(ms),
      dt = may === 'dt';
    const cham = async (x, y) => {
        await (dt ? p.touchscreen.tap(x, y) : p.mouse.click(x, y));
        await cho(140);
      },
      quet = async (L, giu = false) => {
        await p.mouse.move(...L[0]);
        await p.mouse.down();
        for (const q of L.slice(1)) await p.mouse.move(...q, { steps: 8 });
        if (!giu) await p.mouse.up();
        await cho(80);
      },
      chup = (n) => p.screenshot({ path: `${RA}chamruong-${ban}-${may}-${n}.png` }),
      nhac = () =>
        E(() =>
          document.querySelector('#hint').classList.contains('on') ? document.querySelector('#hint').textContent : '',
        );
    const bang = () =>
      E(() => {
        const s = document.querySelector('#sheet'),
          t = s.open ? (s.querySelector('.moi ~ h2')?.textContent ?? s.querySelector('h2')?.textContent ?? 'bảng') : '';
        if (s.open) s.close();
        return t;
      });
    await E(async () => {
      const q = trai,
        S = q.S;
      S.gap = true;
      while (S.story < 9) {
        for (const [k, n] of Object.entries(S.order.need ?? {})) S.bag[k] = n;
        if (S.order.viec) S.viec = S.order.viec[1];
        q.R.deliver(S);
      }
      S.mo = true;
      S.xu = 0;
      S.t = 0.35;
      q.applyStage(false);
      await q.dayDu;
      await q.dangDu;
    });
    /**
     * Đợi tới khi không còn cảnh truyện, thẻ giới thiệu nào bật lên trong n nhịp liền. Trại nhảy cóc qua chín việc nên
     * các thứ này còn xếp hàng.
     */
    const yen = async (n) => {
      for (let i = 0, k = 0; i < 60 && k < n; i++) {
        k = (await E(() => {
          let ban = false;
          document.querySelectorAll('dialog[open]').forEach((e) => {
            ban = true;
            e.close();
          });
          if (document.body.classList.contains('canh')) {
            ban = true;
            document.querySelector('#qua').click();
          }
          return ban;
        }))
          ? 0
          : k + 1;
        if (k < n) await cho(350);
      }
    };
    await yen(11);
    /* chuyện trong ngày do chính người mời chơi kể thì ghim chuyện hiện thay ghim trò: nghe trước cho khỏi trùng */
    await E(async () => {
      const { nghe, chuyenNay } = await import('./src/chuyenngay.js'),
        c = chuyenNay(trai.S);
      if (c) nghe(trai.S, c);
    });
    /** Dọn sân: mọi người đứng yên bên nhà, lùn ngủ, máy quay về chỗ thường, luống có đủ nước. */
    const don = async (o = {}) => {
      await yen(1);
      await E((o) => {
        const q = trai,
          S = q.S;
        document.querySelectorAll('dialog[open]').forEach((e) => e.close());
        if (!S.that) S.t = 0.35;
        /* nhịp nhanh một ngày chỉ một phút: đặt lại ban ngày cho từng cảnh, kẻo gặp lời báo sáng mới hay đêm người
           về nhà */
        S.weather = 'nang'; /* giờ thật có lúc mưa, người vào hiên thì ghim của họ ẩn */
        q.lun.k = 'an';
        q.lun.t = 900;
        q.lun.nhanh = false;
        q.view.film = null;
        q.view.zoom = o.zoom ?? 1;
        q.view.pan.set(...(o.pan ?? [0, 0, 0]));
        for (const g of q.folk.all) {
          g.way = null;
          g.duoi = false;
          g.sh = { k: 'nha', t: 999 };
          g.x = 6;
          g.z = -9;
        }
        q.vatNho.meo.x = 14;
        q.vatNho.meo.z = 14;
        q.vatNho.meo.k = 'ngoi';
        q.vatNho.meo.t = 900;
        q.vatNho.meo.way = null;
        S.plots.forEach((p) => {
          Object.assign(p, { crop: o.crop ?? null, g: o.g ?? 0, wet: 1, soil: 2, last: null, vun: 1 });
          delete p.giup;
        });
        S.oven = { kind: null, p: 0, ready: null };
        S.bag.phan = 0;
        q.field.acc = 9;
        document.querySelector('#hint').classList.remove('on');
      }, o);
      await cho(120);
      await dungMay(f);
    };
    /** Luống nằm giữa màn hình, không bị nút nào che: [số, x, y]. */
    const luong = (cao = 0.15, dz = 0, dx = 0) =>
      E(
        ([cao, dz, dx]) => {
          const q = trai;
          let t = null,
            d0 = 1e9;
          q.S.plots.forEach((_, i) => {
            const f = q.field.plots[i],
              [x, y] = q.toScreen(f.x + dx, cao, f.z + dz),
              e = document.elementFromPoint(x, y),
              d = Math.hypot(x - innerWidth / 2, y - innerHeight * 0.55);
            if (e?.tagName === 'CANVAS' && d < d0) {
              d0 = d;
              t = [i, x, y];
            }
          });
          return t;
        },
        [cao, dz, dx],
      );

    /* ---- A1. thần lùn ---- */
    await don();
    await E(() => {
      const q = trai,
        S = q.S;
      S.order = { ...q.R.STORY.find((o) => o.viec?.[0] === 'lun') };
      S.viec = 0;
      q.view.pan.set(8, 0, 9);
    });
    await cho(500);
    await cham(
      ...(await E(() => {
        const r = document.querySelector('#order').getBoundingClientRect();
        return [r.left + 24, r.top + 24];
      })),
    );
    await cho(300);
    la(
      `${ten}: nút ở việc ném lùn ghi Chỉ chỗ thần lùn`,
      (await E(() => document.querySelector('#sheetBody .go')?.textContent)) === 'Chỉ chỗ thần lùn',
    );
    await chup('nutlun');
    await cham(
      ...(await E(() => {
        const r = document.querySelector('#sheetBody .go').getBoundingClientRect();
        return [r.left + r.width / 2, r.top + r.height / 2];
      })),
    );
    await cho(2100);
    const L = () =>
      E(() => {
        const q = trai,
          l = q.lun,
          g = document.querySelector('#muiLun'),
          r = g?.firstChild.getBoundingClientRect(),
          cao = l.cao ?? l.s.h * l.s.k,
          [a, c] = q.toScreen(l.x, 0, l.z),
          [d, e] = q.toScreen(l.x, cao, l.z),
          n = q.folk.all.filter((o) => o.on).map((o) => o.s.h * o.s.k);
        return {
          k: l.k,
          chan: [a, c],
          dau: [d, e],
          cao,
          nguoi: Math.min(...n),
          mui: !!g && !g.hidden && [r.left + r.width / 2, r.bottom],
          vong: !!l.vong?.[0].visible,
          trong: a > 30 && a < innerWidth - 30 && e > 60 && c < innerHeight - 100,
        };
      });
    {
      const r = await L();
      la(
        `${ten}: lùn thò lên trong khung hình, có vòng sáng`,
        ['len', 'chay'].includes(r.k) && r.trong && r.vong,
        JSON.stringify(r),
      );
      la(
        `${ten}: lùn to gấp 1,6 tới 2 lần hình cũ, không cao hơn người`,
        r.cao >= 1.186 * 1.55 && r.cao <= 1.186 * 2 && r.cao <= r.nguoi,
        `${r.cao.toFixed(2)} so với ${r.nguoi.toFixed(2)}`,
      );
      la(
        `${ten}: mũi tên chỉ ngay trên đầu lùn`,
        r.mui && Math.abs(r.mui[0] - r.dau[0]) < 16 && r.dau[1] - r.mui[1] > -8 && r.dau[1] - r.mui[1] < 48,
        JSON.stringify([r.mui, r.dau]),
      );
      await chup('lun');
    }
    /* lùn đã thò lên sẵn ở sát mép: còn trong khung nhưng mũi tên không đứng được trên đầu, bấm nút thì máy quay
       phải tới */
    for (const [mep, tx, ty, pan] of [
      ['trên', 0.5, 100, [0, 0, 5]],
      ['trái', 45, 0.45, [6, 0, 0]],
    ]) {
      await don({ pan });
      await cho(400);
      await E(
        ([tx, ty]) => {
          const q = trai,
            l = q.lun;
          q.S.order = { ...q.R.STORY.find((o) => o.viec?.[0] === 'lun') };
          q.S.viec = 0;
          const [x, z] = q.ground(tx < 1 ? innerWidth * tx : tx, ty < 1 ? innerHeight * ty : ty);
          l.come();
          l.x = x;
          l.z = z;
          l.t = 0.4;
          l.left = 99;
          l.goal = [[x, z]];
        },
        [tx, ty],
      );
      await cho(300);
      await cham(
        ...(await E(() => {
          const r = document.querySelector('#order').getBoundingClientRect();
          return [r.left + 24, r.top + 24];
        })),
      );
      await cho(300);
      await E(() => {
        const l = trai.lun;
        l.k = 'len';
        l.t = 0.1;
        l.goal = null;
      });
      await cham(
        ...(await E(() => {
          const r = document.querySelector('#sheetBody .go').getBoundingClientRect();
          return [r.left + r.width / 2, r.top + r.height / 2];
        })),
      );
      await cho(1300);
      const r = await L();
      la(
        `${ten}: lùn ở mép ${mep}, bấm nút thì mũi tên vẫn ngay trên đầu`,
        r.mui && Math.abs(r.mui[0] - r.dau[0]) < 16 && r.dau[1] - r.mui[1] > -8 && r.dau[1] - r.mui[1] < 48,
        JSON.stringify([r.mui, r.dau]),
      );
    }
    await don();
    await cho(400);
    /* lệch 40 điểm ảnh quanh thân: đứng yên giữa sân, thử tám phía; trên máy tính cũng vậy */
    for (const [n, dx, dy] of [
      ['trái', -40, 0.5],
      ['phải', 40, 0.5],
      ['trên đầu', 0, -38],
      ['dưới chân', 0, 38],
      ['chéo', 28, -26],
      ['ngay đầu', 0, -1],
      ['ngay chân', 0, 1],
    ]) {
      await yen(1);
      await E(() => {
        const q = trai,
          l = q.lun;
        q.S.viec = 0;
        l.come();
        l.x = -0.6;
        l.z = -0.9;
        l.t = 0.4;
        l.left = 9;
        l.goal = [[-0.6, -0.9]];
        l.k = 'len';
      });
      const r = await L(),
        giua = (r.chan[1] + r.dau[1]) / 2,
        y = Math.abs(dy) < 1 ? giua : dy < 0 ? r.dau[1] + dy : r.chan[1] + dy,
        t0 = await E(() => trai.S.stats.lun ?? 0);
      await cham(r.chan[0] + dx, y);
      const t1 = await E(() => trai.S.stats.lun ?? 0);
      la(`${ten}: chạm lùn lệch ${n} vẫn trúng`, t1 === t0 + 1);
    }
    {
      const r = await L();
      la(`${ten}: ném xong thì mũi tên tắt`, !r.mui && !r.vong);
    }
    /* lùn chồng lên người và luống có việc */
    {
      await don();
      await E(() => {
        trai.S.viec = 0;
        const q = trai,
          f0 = q.field.plots[0],
          l = q.lun;
        l.come();
        l.x = f0.x;
        l.z = f0.z;
        l.k = 'len';
        l.t = 0.4;
        l.left = 9;
        l.goal = null;
        const g = q.folk.by.ginny;
        g.on = true;
        g.x = f0.x;
        g.z = f0.z + 0.2;
      });
      const r = await L(),
        t0 = await E(() => trai.S.stats.lun);
      await cham(r.chan[0], (r.chan[1] + r.dau[1]) / 2);
      la(
        `${ten}: lùn chồng lên người và luống thì lùn thắng`,
        await E(
          (t0) => trai.S.stats.lun === t0 + 1 && !trai.S.plots[0].crop && !document.querySelector('#sheet').open,
          t0,
        ),
        await bang(),
      );
    }
    {
      await don();
      await E(() => {
        const q = trai;
        q.S.order = { ...q.R.STORY.find((o) => o.viec?.[0] === 'lun') };
        q.S.viec = 0;
        q.lun.t = 0.01;
      });
      await cho(700);
      la(`${ten}: lùn tự thò lên lúc đang có việc ném lùn thì cũng có mũi tên`, !!(await L()).mui);
      await E(() => {
        trai.S.order = { say: 'Thử', need: { banhbi: 90 }, xu: 40 };
      });
      await cho(200);
      la(`${ten}: không có việc ném lùn thì không có mũi tên`, !(await L()).mui);
    }
    await E(() => {
      trai.S.order = { say: 'Thử', need: { banhbi: 90 }, xu: 40 };
    });

    /* ---- A2. người đi ngang ruộng, ghim trên luống ---- */
    {
      const xau = [];
      let n = 0;
      for (const ai of ['ron', 'ginny', 'percy'])
        for (const [dx, dz] of [
          [0, 1.2],
          [1.45, 0],
          [0, -1.5],
        ]) {
          await don({ crop: 'bi', g: 0.4 });
          const [i] = await luong();
          const q = await E(
            ([ai, i, dx, dz]) => {
              const q = trai,
                g = q.folk.by[ai],
                f0 = q.field.plots[i];
              g.on = true;
              g.x = f0.x + dx;
              g.z = f0.z + dz;
              g.way = [
                [g.x + 0.02, g.z],
                [g.x, g.z],
                [g.x + 0.02, g.z],
                [g.x, g.z],
                [g.x + 3, g.z],
              ];
              g.v = 0.01;
              q.step(1);
              const [a, c] = q.toScreen(...q.folk.dau(ai)),
                [d, e] = q.toScreen(g.x, 0, g.z);
              return [
                [a, c],
                [(a + d) / 2, (c + e) / 2],
                [d, e],
              ].filter(([x, y]) => {
                const [u, v] = q.ground(x, y, 0.15);
                return q.field.at(u, v, 0.3) >= 0 && document.elementFromPoint(x, y)?.tagName === 'CANVAS';
              });
            },
            [ai, i, dx, dz],
          );
          for (const [x, y] of q) {
            n++;
            await cham(x, y);
            const t = await bang();
            if (t && !/^Cúp Nhà/.test(t) /* tủ đồng hồ cát đứng sát mép sau ruộng, chạm vào tủ thì vẫn là tủ */)
              xau.push(`${ai}: ${t}`);
          }
        }
      la(
        `${ten}: chạm luống có người đang đi ngang không mở bảng nào`,
        n >= 8 && !xau.length,
        `${n} lần ${xau.join()}`,
      );
    }
    /* người đang có lời mời hôm nay: [mã trò, tên người, tên trò] */
    const ai = await E(async () => {
      const M = await import(new URL('src/luattro.js', location.href).href),
        id = M.conMoi(trai.S) ? M.loiMoi(trai.S) : null;
      return id && [id, trai.TRO[id].ai, trai.TRO[id].ten];
    });
    la(`${ten}: có một lời mời chơi để thử`, !!ai, ai?.join());
    /* người đó đi từ tây sang đông ngang qua ruộng, bong bóng mời đi theo */
    {
      await don({ crop: 'bi', g: 0.4 });
      const kq = await E(async (ai) => {
        const q = trai,
          S = q.S,
          g = q.folk.by[ai],
          P = q.field.plots.slice(0, S.plots.length),
          z = P[0].z + 0.9,
          x0 = Math.min(...P.map((o) => o.x)) - 4,
          x1 = Math.max(...P.map((o) => o.x)) + 4,
          ra = { thay: 0, de: 0 };
        g.on = true;
        const giua = () => {
          for (const e of document.querySelectorAll('#pins .pin:not([hidden])')) {
            if (!/^(Trò|Hội mùa|Chuyện nhà|Cày)/.test(e.getAttribute('aria-label'))) continue;
            ra.thay++;
            const r = e.getBoundingClientRect();
            for (const fx of [0.05, 0.5, 0.95])
              for (const fy of [0.05, 0.5, 0.95]) {
                const [u, v] = q.ground(r.left + r.width * fx, r.top + r.height * fy, 0.15);
                if (q.field.at(u, v, 0) >= 0) {
                  ra.de++;
                  return;
                }
              }
          }
        };
        g.x = x0;
        g.z = z;
        g.way = [[x1, z]];
        g.v = 1.6;
        for (let i = 0; i < 260 && g.way; i++) {
          q.step(2, 1 / 30);
          giua();
        }
        return ra;
      }, ai[1]);
      la(
        `${ten}: ${ai[1]} đi ngang ruộng, ghim không đè lên luống khung nào mà ngoài ruộng vẫn thấy`,
        kq.de === 0 && kq.thay > 5,
        JSON.stringify(kq),
      );
    }
    /* người đứng yên trên ruộng rồi bước ra: ghim dạt ra ngoài hoặc ẩn, ra khỏi ruộng thì bấm được */
    {
      await don({ crop: 'bi', g: 0.4 });
      const [i] = await luong(),
        tim = () =>
          E(() => {
            const q = trai;
            for (const e of document.querySelectorAll('#pins .pin:not([hidden])')) {
              if (!/^Trò/.test(e.getAttribute('aria-label'))) continue;
              const r = e.getBoundingClientRect(),
                x = r.left + r.width / 2,
                y = r.top + r.height / 2,
                [u, v] = q.ground(x, y, 0.15);
              return { ten: e.getAttribute('aria-label'), x, y, tren: q.field.at(u, v, 0) >= 0 };
            }
            return null;
          });
      {
        const dat = (dx, dz) =>
          E(
            ([ai, i, dx, dz]) => {
              const q = trai,
                g = q.folk.by[ai],
                f0 = q.field.plots[i];
              g.way = null;
              g.sh = { k: 'nha', t: 999 };
              g.x = f0.x + dx;
              g.z = f0.z + dz;
            },
            [ai[1], i, dx, dz],
          );
        await dat(0, 1.2);
        await cho(1300);
        const t = await tim();
        la(`${ten}: ${ai[1]} đứng giữa ruộng, ghim dạt ra ngoài hoặc ẩn`, !t || !t.tren, JSON.stringify(t));
        await chup('ghim');
        await E(
          ([ai]) => {
            const q = trai,
              g = q.folk.by[ai];
            g.x = -1;
            g.z = -1.2;
          },
          [ai[1]],
        );
        await cho(1300);
        const s = await tim();
        la(`${ten}: ${ai[1]} ra khỏi ruộng thì ghim hiện lại`, !!s, JSON.stringify(s));
        if (s) {
          await cham(s.x, s.y);
          await cho(200);
          la(`${ten}: và bấm được`, (await bang()) === ai[2]);
        }
      }
    }
    /* đang quét thì chỉ có luống nhận */
    {
      await don({ crop: 'lua', g: 1 });
      const [i, x, y] = await luong();
      await E((i) => {
        const q = trai,
          g = q.folk.by.ron,
          f0 = q.field.plots[i];
        g.on = true;
        g.x = f0.x;
        g.z = f0.z + 1.4;
      }, i);
      const n = await E(() => trai.S.stats.harvests),
        r = dt ? 30 : 44;
      await quet([
        [x - r, y - r / 2],
        [x + r, y - r / 2],
        [x + r, y],
        [x - r, y],
        [x - r, y + r / 2],
        [x + r, y + r / 2],
      ]);
      await cho(700);
      la(
        `${ten}: quét gặt ngang chỗ Ron đứng thì gặt được, không mở bảng, không hiện Nhổ cây`,
        await E(
          (n) =>
            trai.S.stats.harvests > n &&
            !document.querySelector('#sheet').open &&
            document.querySelector('#nhoBo').hidden,
          n,
        ),
      );
    }

    /* ---- A3. biểu tượng và nút Nhổ cây ---- */
    await E(() => {
      trai.S.stats.harvests = Math.max(9, trai.S.stats.harvests);
      trai.S.bag.lua = 30;
      trai.S.bag.dau = 30;
      document.querySelector('[data-seed=lua]').click();
    });
    for (const [k, them, chu] of [
      ['ngheo', { soil: 0, last: 'bi' }, /bạc màu.*(đậu|phân).*Chạm lần nữa nếu vẫn muốn gieo\.$/i],
      ['lap', { soil: 3, last: 'lua' }, /Trồng lúa mì nữa thì mất.*hạt khác.*Chạm lần nữa nếu vẫn muốn gieo\.$/i],
    ]) {
      await don();
      await E((t) => {
        for (const p of trai.S.plots) Object.assign(p, t);
      }, them);
      await cho(900);
      const [i] = await luong(1.05, -0.15),
        [x, y] = await E(
          ([k, i]) => {
            const o = trai[k].d[i].position;
            return [...trai.toScreen(o.x, o.y, o.z), trai[k].k[i]];
          },
          [k, i],
        );
      await chup(`${k}0`);
      /** Chỗ biểu tượng của luống m trên màn hình. */
      const o = (m) => E(([k, m]) => trai.toScreen(...trai[k].d[m].position.toArray()), [k, m]),
        L3 = await E(
          (k) =>
            trai[k].d
              .map((d, m) => [m, d])
              .filter(
                ([m, d]) =>
                  d.visible &&
                  trai.S.plots[m] &&
                  document.elementFromPoint(...trai.toScreen(...d.position.toArray()))?.tagName === 'CANVAS',
              )
              .map(([m]) => m),
          k,
        ),
        tat = () => E(() => document.querySelector('#hint').classList.remove('on')),
        trong = () => E(() => trai.S.plots.every((p) => !p.crop));
      for (const [n, [dx, dy]] of [
        [0, 0],
        [16, 10],
        [-20, -8],
      ].entries()) {
        await tat();
        const [u, v] = await o(L3[n % L3.length]);
        await cham(u + dx, v + dy);
        const c = await nhac();
        la(
          `${ten}: chạm biểu tượng ${k} lệch ${dx},${dy} chỉ giải thích, không gieo`,
          chu.test(c) && (await trong()),
          c,
        );
      }
      {
        const [m, m2] = L3,
          [u, v] = await o(m),
          [u2, v2] = await o(m2);
        await tat();
        await cham(u, v);
        la(
          `${ten}: ${k}, đã chạm sang luống khác thì chạm lại lại được giải thích`,
          chu.test(await nhac()) && (await trong()),
        );
        await tat();
        await cham(u, v);
        la(
          `${ten}: ${k}, chạm lần hai vào chính luống đó thì gieo`,
          (await E((m) => trai.S.plots.every((p, q) => (q === m ? p.crop === 'lua' : !p.crop)), m)) &&
            !/Chạm lần nữa/.test(await nhac()),
          await nhac(),
        );
        await tat();
        await cham(u2, v2);
        la(`${ten}: ${k}, luống thứ hai vẫn được giải thích trước`, chu.test(await nhac()));
        await cho(8200);
        await tat();
        await cham(u2, v2);
        la(
          `${ten}: ${k}, quá 8 giây thì lại giải thích, chưa gieo`,
          chu.test(await nhac()) && (await E((m) => !trai.S.plots[m].crop, m2)),
          await nhac(),
        );
        if (k === 'ngheo') {
          await don();
          await E((t) => {
            for (const p of trai.S.plots) Object.assign(p, t);
            trai.S.bag.phan = 5;
          }, them);
          await cho(900);
          const [u, v] = await o(m);
          /* chọn Phân bò rồi chạm ngay, lúc dấu còn chưa kịp tắt hẳn */
          await E(() => {
            document.querySelector('[data-seed=phan]').click();
            document.querySelector('#hint').classList.remove('on');
          });
          await cham(u, v);
          const c = await nhac(),
            r = await E(() => [Math.max(...trai.S.plots.map((p) => p.soil)), trai.S.bag.phan]);
          la(
            `${ten}: cầm Phân bò chạm dấu đất nghèo thì bón luôn, không chặn`,
            r[0] > 0 && r[1] === 4 && !/undefined|Dấu đất nghèo/.test(c),
            `${r} ${c}`,
          );
          await E(() => document.querySelector('[data-seed=lua]').click());
          await don();
          await E((t) => {
            for (const p of trai.S.plots) Object.assign(p, t);
          }, them);
          await cho(900);
          await cham(...(await o(m)));
        }
      }
      await chup(k);
      await don();
      await E((t) => {
        for (const p of trai.S.plots) Object.assign(p, t);
      }, them);
      await cho(900);
      const [m, a, c] = await luong(0.15, 0.5, 1);
      await cham(a, c);
      la(
        `${ten}: chạm phần đất ngoài biểu tượng ${k} thì vẫn gieo`,
        await E((i) => trai.S.plots[i].crop === 'lua', m),
        await nhac(),
      );
      await don();
      await E((t) => {
        for (const p of trai.S.plots) Object.assign(p, t);
      }, them);
      await cho(900);
      await quet([
        [x, y],
        [x + (dt ? 26 : 40), y + 12],
      ]);
      la(
        `${ten}: đường quét bắt đầu ngay trên biểu tượng ${k} vẫn gieo`,
        await E((i) => trai.S.plots[i].crop === 'lua', i),
      );
    }
    {
      await don({ crop: 'bi', g: 0.4 });
      await cho(600);
      const [i, x, y] = await luong(),
        NB = () => E(() => !document.querySelector('#nhoBo').hidden),
        r = dt ? 28 : 40;
      await cham(x, y);
      la(`${ten}: chạm đơn lên cây đang lớn thì hiện nút Nhổ cây`, await NB());
      await chup('nho');
      await quet([
        [x - r, y],
        [x + r, y],
      ]);
      la(`${ten}: quét qua cây đang lớn thì không hiện`, !(await NB()));
      await cho(600);
      await quet([
        [x, y],
        [x + r, y],
        [x, y],
      ]);
      la(`${ten}: quét đi rồi về đúng chỗ cũ cũng không hiện`, !(await NB()));
      await cham(x, y);
      la(`${ten}: chạm dính ngay sau đường quét thì không hiện`, !(await NB()));
      await cho(700);
      await cham(x, y);
      la(`${ten}: nghỉ tay rồi chạm lại thì hiện`, await NB());
      await E((i) => {
        Object.assign(trai.S.plots[i], { wet: 0 });
      }, i);
      await cho(600);
      await quet([
        [x - r, y],
        [x + r, y],
      ]);
      la(
        `${ten}: quét tưới xong không hiện, luống đủ nước`,
        !(await NB()) && (await E((i) => trai.S.plots[i].wet > 0.9, i)),
      );
      await cho(600);
      await E((i) => {
        Object.assign(trai.S.plots[i], { crop: null, g: 0 });
      }, i);
      await quet([
        [x - r, y],
        [x + r, y],
        [x, y],
      ]);
      la(`${ten}: quét gieo xong không hiện`, !(await NB()) && (await E((i) => trai.S.plots[i].crop === 'lua', i)));
    }

    /* ---- A4. thân lò, bò, chuồng gà, vạc ---- */
    await E(() => {
      const q = trai,
        S = q.S;
      S.bag.dau = 0;
      S.bag.lua = 0;
      if (!S.do.some((o) => o.k === 'vac')) S.do.push({ k: 'vac', i: 6, j: 16, r: 0 });
      q.bay();
    });
    await cho(1200);
    const THAN = {
      oven: [
        [-0.75, 0.15, 0.9],
        [0, 0.15, 0.9],
        [0.75, 0.15, 0.9],
        [-0.7, 0.6, 0.9],
        [0.7, 0.6, 0.9],
        [0, 0.7, 0.9],
        [0, 1.6, 0],
        [0.9, 0.3, 0.6],
      ],
      cow: [
        [-0.7, 1.1, 0],
        [0, 0.8, 0],
        [0.7, 0.5, 0],
        [0.4, 0.2, 0],
        [-0.4, 0.2, 0],
      ],
      ga: [
        [-1, 0.1, 0.6],
        [0, 0.1, 0.8],
        [0.8, 0.5, 0],
        [1, 0.1, 0.6],
        [-0.8, 0.1, -0.6],
      ],
      vac: [
        [0, 0.5, 0.3],
        [-0.3, 0.2, 0.3],
        [0.3, 0.2, 0.3],
        [0, 0.8, 0],
      ],
    };
    for (const [k, D] of Object.entries(THAN))
      for (const [canh, zoom] of [
        ['mèo ngủ cạnh', 1],
        ['mèo ngủ cạnh, nhìn xa', 0.78],
        ['có người đứng gần', 1],
        ['có dòng thông báo', 1],
      ]) {
        const xau = [];
        for (const [dx, y0, dz] of D) {
          const V = await E((k) => {
            const v = k === 'cow' ? trai.cow.pos : trai.SPOT[k];
            return [v.x, v.z];
          }, k);
          await don({
            zoom,
            pan: await E(([x, z]) => [Math.max(-8, Math.min(8, x - trai.view.t.x)), 0, z + 1 - trai.view.t.z], V),
          });
          const q = await E(
            ([k, canh, dx, y0, dz]) => {
              const q = trai,
                v = k === 'cow' ? q.cow.pos : q.SPOT[k];
              q.cow.food = 0;
              q.S.cow.food = 0;
              q.S.cow.milk = 0;
              q.S.ga.trung = 0;
              if (/mèo/.test(canh)) {
                const m = q.vatNho.meo;
                m.k = 'ngu';
                m.t = 900;
                m.co = true;
                m.x = v.x + 1.15;
                m.z = v.z + 0.95;
              } else if (/người/.test(canh)) {
                const g = q.folk.by.ginny;
                g.on = true;
                g.x = v.x + 1.5;
                g.z = v.z + 1.2;
              }
              q.step(1);
              document.querySelector('#hint').classList.remove('on');
              if (/thông báo/.test(canh))
                q.nhac('Một dòng thông báo khá dài để xem nó có che mất chỗ làm việc hay không nhé.', 5);
              const [x, y] = q.toScreen(v.x + dx, y0, v.z + dz),
                e = document.elementFromPoint(x, y);
              return [x, y, e?.tagName === 'CANVAS' ? '' : e?.getAttribute('aria-label') || e?.id || 'nút'];
            },
            [k, canh, dx, y0, dz],
          );
          if (q[2]) {
            xau.push(`${dx},${y0}: bị ${q[2]} che`);
            continue;
          }
          await cham(q[0], q[1]);
          const c = await nhac(),
            t = await bang(),
            dung = {
              oven: /Lò gạch/.test(t),
              vac: /Vạc/.test(t),
              cow: !t && /Cúc/.test(c),
              ga: !t && /gà|Dậu/i.test(c),
            }[k];
          if (!dung) xau.push(`${dx},${y0}: ${t || c || 'không gì cả'}`);
        }
        la(`${ten}: chạm khắp thân ${k}, ${canh}`, !xau.length, xau.join(' | '));
        if (k === 'oven' && zoom < 1) await chup('lo');
      }
    const that = loi.filter((l) => !/ERR_CONNECTION_RESET/.test(l));
    /* máy phục vụ tĩnh hay ngắt nối lúc hai trang cùng tải, không phải lỗi của trang */
    la(`${ten}: không có lỗi trang`, !that.length, that[0] ?? '');
    await dong();
  },
);
await b.close();
console.log(hong.length ? `HỎNG ${hong.length}:\n${hong.join('\n')}` : 'đạt hết');
process.exit(hong.length ? 1 : 0);
