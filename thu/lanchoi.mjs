// node lanchoi.mjs : chín chỗ vướng của lượt chơi lần đầu (2026-12-30): ô giờ còn đủ chữ, mùa đông đổi giống được, nút
// Làm luôn gọi thần lùn lên, bong bóng đơn mở đúng dòng, nút đóng luôn ở góc, mỗi việc của truyện mở một thứ có thẻ
// giới thiệu, chạm lò và chuồng không ra lời mời của người đứng trước.
import { moTrinhDuyet, moGame, RA, song } from './trinhduyet.mjs';
const b = await moTrinhDuyet(),
  hong = [];
await song(
  [
    ['dt', 390, 844],
    ['pc', 1366, 768],
  ],
  2,
  async ([ten, w, h]) => {
    const { page: p, loi, dong } = await moGame(b, { w, h });
    p.setDefaultTimeout(9000);
    const la = (chu, dung, them = '') => {
      console.log(ten, dung ? 'được ' : 'HỎNG', chu, them);
      if (!dung) hong.push(`${ten}: ${chu} ${them}`);
    };
    const E = (f, a) => p.evaluate(f, a),
      chup = (t) => p.screenshot({ path: `${RA}lanchoi-${ten}-${t}.png` });
    await E(async () => {
      const q = window.trai,
        S = q.S;
      S.gap = true;
      S.mo = true;
      for (const k in S.kim) S.kim[k] = 0;
      S.stage = 4;
      S.t = 0.4;
      S.weather = 'nang';
      S.story = 9;
      S.order = { say: 'Thử', need: { banhbi: 90 }, xu: 40 };
      q.applyStage(false);
      await q.dayDu;
      await q.dangDu;
      S.cho = null;
      q.R.doCho(S);
      q.step(3);
    });
    /* 1. ô giờ lúc còn vài giây vẫn là một ô gọn, chữ nằm trong ô */
    {
      await E(() => {
        const q = window.trai,
          S = q.S;
        S.plots.forEach((l, i) => {
          Object.assign(l, { crop: 'lua', g: 0.5, wet: 1 });
          const c = q.R.conLai(S, i);
          l.g = 1 - 0.5 * (9 / c);
        });
        q.step(12);
      });
      const r = await E(() =>
        [...document.querySelectorAll('.gioNho')]
          .filter((e) => !e.hidden && e.offsetWidth)
          .map((e) => {
            const a = e.getBoundingClientRect();
            return {
              chu: e.textContent,
              lop: e.className,
              w: a.width,
              h: a.height,
              tran: e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1,
            };
          }),
      );
      la(
        'ô giờ sắp xong không rớt chữ',
        r.length > 0 && r.some((x) => x.lop.includes('ganXong')) && r.every((x) => x.h < 40 && !x.tran),
        JSON.stringify(r),
      );
      await chup('gio');
    }
    /* 6. bong bóng đơn đủ hàng mở đúng dòng, nút đóng luôn ở góc trên */
    {
      await E(() => {
        const q = window.trai,
          S = q.S;
        S.cho = [
          { ...q.R.EXTRA[0], need: { banhbi: 50 } },
          { ...q.R.EXTRA[2], need: { banhbi: 60 } },
          { ...q.R.EXTRA[4], need: { lua: 2 } },
        ];
        S.bag.lua = 9;
        q.step(2);
      });
      const o = await E(() => {
        const n = [...document.querySelectorAll('#pins .pin:not([hidden])')].find((e) =>
          /Đơn chờ/.test(e.getAttribute('aria-label') ?? e.title ?? ''),
        );
        n?.click();
        return !!n;
      });
      await p.waitForTimeout(420);
      const r = await E(() => {
        const s = document.querySelector('#sheet'),
          d = s.querySelector('.don.du[data-dong^="cho-"]'),
          a = d?.getBoundingClientRect(),
          v = s.getBoundingClientRect();
        return { mo: s.open, thay: !!a && a.top >= v.top && a.bottom <= v.bottom + 1, cuon: s.scrollTop };
      });
      la('bong bóng đơn mở đúng dòng đủ hàng', o && r.mo && r.thay, JSON.stringify(r));
      await chup('don');
      const x = [];
      for (const k of [0, 0.5, 1])
        x.push(
          await E((k) => {
            const s = document.querySelector('#sheet');
            s.scrollTop = (s.scrollHeight - s.clientHeight) * k;
            const a = s.querySelector('.x').getBoundingClientRect(),
              v = s.getBoundingClientRect(),
              t = document.elementFromPoint(a.left + a.width / 2, a.top + a.height / 2);
            return [Math.round(a.top - v.top), Math.round(v.right - a.right), t?.className];
          }, k),
        );
      la(
        'nút đóng ở yên một chỗ khi cuộn',
        x.every((q) => q[0] === x[0][0] && q[1] === x[0][1] && q[2] === 'x'),
        JSON.stringify(x),
      );
      await chup('don-cuoi');
      await p.click('#sheetBody .x');
      la('bấm nút đóng lúc đã cuộn thì bảng đóng', !(await E(() => document.querySelector('#sheet').open)));
    }
    /* 8. Làm luôn ở việc ném lùn */
    {
      await E(() => {
        const q = window.trai,
          S = q.S;
        S.order = { ...q.R.STORY.find((o) => o.viec?.[0] === 'lun') };
        S.viec = 0;
        q.lun.k = 'an';
        q.lun.t = 20;
        q.view.pan.set(8, 0, 9);
        q.step(1);
        document.querySelector('#order').click();
      });
      await p.waitForTimeout(500);
      if (!(await E(() => document.querySelector('#sheet').open))) {
        await p.click('#order');
        await p.waitForTimeout(400);
      }
      await p.click('#sheetBody .go');
      await p.waitForTimeout(900);
      await E(() => {
        for (let i = 0; i < 5; i++) window.trai.step(0.16);
      });
      const r = await E(() => {
        const q = window.trai,
          [x, y] = q.toScreen(q.lun.x, 0.45, q.lun.z);
        return { k: q.lun.k, x: Math.round(x), y: Math.round(y), nhac: document.querySelector('#hint').textContent };
      });
      la(
        'Làm luôn thì lùn thò lên trong màn hình',
        ['len', 'chay'].includes(r.k) && r.x > 20 && r.x < w - 20 && r.y > 60 && r.y < h - 60,
        JSON.stringify(r),
      );
      await chup('lun');
    }
    /* 7. chạm lò, chuồng bò, chuồng gà lúc có người đứng chắn */
    {
      const ds = { oven: 'Lò', cow: 'bò', ga: 'gà' };
      for (const v of Object.keys(ds)) {
        const kq = await E((v) => {
          const q = window.trai,
            S = q.S;
          S.oven.kind = null;
          S.oven.ready = null;
          S.oven.xong = [];
          S.cow.milk = 0;
          S.cow.food = 0;
          S.bag.dau = 0;
          S.bag.lua = 0;
          S.ga.trung = 0;
          S.ga.an = 0;
          S.order = { say: 'Thử', need: { banhbi: 90 }, xu: 40 };
          q.lun.k = 'an';
          q.lun.t = 60;
          const P = v === 'cow' ? { x: q.cow.pos.x, z: q.cow.pos.z } : q.SPOT[v],
            g = q.folk.by.ginny;
          for (const f of q.folk.all)
            if (f !== g && f.ten !== 'molly') {
              f.way = null;
              f.sh = { k: 'nha', t: 99 };
              f.x = 14;
              f.z = 14;
            }
          g.on = true;
          g.way = null;
          g.sh = { k: 'nha', t: 99 };
          g.x = P.x + 0.2;
          g.z = P.z + 1.35;
          q.view.film = null;
          q.view.zoom = 1;
          q.view.pan.set(P.x - q.view.t.x, 0, P.z - q.view.t.z);
          q.step(0.05);
          g.x = P.x + 0.2;
          g.z = P.z + 1.35;
          const [x, y] = q.toScreen(P.x, 0.3, P.z);
          /* ngang thân người đứng chắn; chạm đúng vào mặt thì vẫn là chọn người */
          return [x, y, document.elementFromPoint(x, y)?.id];
        }, v);
        await p.mouse.click(kq[0], kq[1]);
        await p.waitForTimeout(300);
        const r = await E(() => {
          const s = document.querySelector('#sheet'),
            t = s.open ? s.querySelector('h2')?.textContent : '';
          const m = !!s.querySelector('.moi') && s.open;
          if (s.open) s.close();
          return { t, m, nhac: document.querySelector('#hint').textContent };
        });
        la(`chạm ${ds[v]} lúc Ginny đứng chắn thì không ra lời mời chơi`, !r.m, JSON.stringify([kq, r]));
        if (v === 'oven') await chup('lo');
      }
      const dung = await E(() => {
        const q = window.trai,
          F = q.folk,
          L = [];
        for (const f of F.all) {
          f.on = f.on || false;
          f.sh = { k: 'nha', t: 1 };
        }
        q.applyStage(false);
        q.bay();
        let che = 0,
          n = 0;
        for (let i = 0; i < 180; i++) {
          q.step(1);
          for (const f of F.all) {
            if (!f.on || f.way || !f.s.visible) continue;
            n++;
            for (const [k, a, b] of [
              ['oven', q.SPOT.oven.x, q.SPOT.oven.z],
              ['ga', q.SPOT.ga.x, q.SPOT.ga.z],
            ]) {
              const dx = f.x - a,
                dz = f.z - b;
              if (dz > 0.1 && dz < 1.6 && Math.abs(dx + dz * -0.23) < 0.7) {
                che++;
                L.push(`${f.ten} ${k}`);
              }
            }
          }
        }
        return { che, n, L: [...new Set(L)] };
      });
      la('ba phút không ai đứng chắn trước lò, chuồng gà', dung.che <= dung.n * 0.003, JSON.stringify(dung));
    }
    /* 5. mùa đông giống nào cũng sống nên đổi giống được: trồng lặp bị trừ, đổi giống thì không */
    {
      const r = await E(() => {
        const q = window.trai,
          S = q.S,
          R = q.R;
        R.jumpToSeason(S, 3);
        const p = S.plots[0],
          trong = (c) => {
            Object.assign(p, { crop: null, g: 0, last: 'lua', soil: 2 });
            return R.sow(S, 0, c) && R.yieldOf(S, p).why;
          };
        const r = { lua: trong('lua'), dau: trong('dau') };
        R.jumpToSeason(S, 0);
        Object.assign(p, { crop: null, g: 0 });
        return r;
      });
      la(
        'mùa đông gieo đậu thay lúa được, trồng lặp thì vẫn trừ',
        Array.isArray(r.dau) && !r.dau.some((x) => x.includes('lặp')) && r.lua.some((x) => x.includes('lặp')),
        JSON.stringify(r),
      );
    }
    /* 3. chương hai mở dần: xong mỗi việc của truyện thì báo đúng một thứ vừa mở, thứ chưa tới lượt thì chưa có */
    {
      await E(() => {
        const S = window.trai.S;
        for (const k of ['sang', 'homnay', 'hoi', 'tuyet', 'can', 'ban', 'anh']) delete S[k];
        S.do = S.do.filter((o) => o.k !== 'lofloo');
        window.trai.K.nhanCap(S);
        /* lò Floo đợi người chơi mở sổ trại lần đầu */
        if (S.dem) S.dem.vun = 0;
        document.querySelector('#sheet').close();
      });
      const CHU = {
          7: 'Cày thêm luống|',
          8: 'Sổ trại',
          9: 'Sửa sang Hang Sóc',
          10: 'Ba việc nhỏ',
          11: 'Vun gốc',
          14: 'Hội mùa',
          16: 'Hội cân',
          17: 'Máy ảnh Muggle',
          18: 'Lò sưởi Floo',
        },
        ra = [];
      for (const n of [6, 7, 8, 9, 10, 13, 15, 16, 17]) {
        await E((n) => {
          const q = window.trai,
            S = q.S,
            h = document.querySelector('#hint');
          S.story = n;
          S.order = q.R.STORY[n];
          for (const [k, m] of Object.entries(S.order.need ?? {})) S.bag[k] = (S.bag[k] ?? 0) + m;
          if (S.order.viec) S.viec = S.order.viec[1];
          h.classList.remove('on');
          h.textContent = '';
          window.nho = [];
          window.theMoi = [];
          window.canhNho ??= new MutationObserver(() => {
            const c = document.querySelector('#hint').textContent;
            if (c && window.nho.at(-1) !== c) window.nho.push(c);
          });
          window.canhNho.observe(h, { childList: true, characterData: true, subtree: true });
          const tay = !!S.order.viec;
          q.step(3);
          if (!tay) document.querySelector('#order').click(); /* việc làm tay thì xong là tự giao */
        }, n);
        await p.waitForTimeout(120);
        await E(() => document.querySelector('#sheet[open] .go')?.click());
        for (let i = 0; i < 60; i++) {
          const x = await E((n) => {
            window.trai.step(30);
            document.querySelector('#qua')?.click();
            return window.trai.S.story > n && !window.trai.dang;
          }, n);
          await p.waitForTimeout(10);
          if (x && i > 8) break;
        }
        for (let i = 0; i < 40; i++) {
          if (
            await E(() => {
              window.trai.step(0.5);
              return document.querySelector('#sheet').open;
            })
          )
            break;
          await p.waitForTimeout(50);
        }
        await E(() => {
          const t = document.querySelector('#sheet').open
            ? document
                .querySelector('#sheetBody h2')
                ?.innerText.replace(/\s*Mới mở/, '')
                .trim()
            : '';
          if (t) window.theMoi.push(t);
          window.trai.step(20);
          document.querySelector('#sheet').close();
        });
        ra.push(
          await E(
            ([n]) => {
              const q = window.trai,
                S = q.S,
                R = q.R;
              return {
                n: S.story,
                the: window.theMoi,
                nho: window.nho,
                mo: [!!R.hoiNay(S), R.coCan(S), !!R.sangNay(S), S.do.some((o) => o.k === 'lofloo')]
                  .map(Number)
                  .join(''),
              };
            },
            [n],
          ),
        );
      }
      const MO = {
        7: '0000',
        8: '0000',
        9: '0000',
        10: '0010',
        11: '0010',
        14: '1010',
        16: '1110',
        17: '1110',
        18: '1111',
      };
      const sai = ra.filter(
        (r) => !(r.the.length <= 1 && CHU[r.n].split('|').includes(r.the[0] ?? '') && r.mo === MO[r.n]),
      );
      la('mỗi việc mở đúng một thứ, có thẻ giới thiệu', ra.length === 9 && !sai.length, JSON.stringify(sai));
    }
    hong.push(...loi.map((l) => `${ten} ${l}`));
    await dong();
  },
);
await b.close();
console.log(hong.length ? `HỎNG\n${hong.join('\n')}` : 'sạch');
process.exit(hong.length ? 1 : 0);
