// node banca.mjs : trò Bắn Cá chơi bằng tay thật (chạm, giữ, nút, bàn phím) ở bốn cỡ màn: đồng hồ chờ phát đầu, đổi
// lưới, sương giá, bong bóng phép, cá nóc nổ, mực phun, lưu ván, hết giờ rồi nhờ Luna, thắng.
import { DIA, RA, moTrinhDuyet, song } from './trinhduyet.mjs';
const b = await moTrinhDuyet(),
  goc = DIA.replace('index.html', 'tro/ban-ca.html'),
  hong = [];
await song(
  [
    ['nho', 360, 640, 9],
    ['dt', 390, 844, 5],
    ['pc', 1280, 760, 20],
    ['ngang', 844, 390, 32],
  ],
  4,
  async ([k, w, h, man]) => {
    const c = await b.newContext({
        viewport: { width: w, height: h },
        deviceScaleFactor: w < 500 ? 1.5 : 1,
        hasTouch: w < 500,
        reducedMotion: k === 'ngang' ? 'reduce' : 'no-preference',
      }),
      p = await c.newPage(),
      loi = [],
      sai = (dk, t, x = '') => {
        if (!dk) hong.push(`${k}: ${t} ${JSON.stringify(x)}`);
      };
    p.setDefaultTimeout(8000);
    p.on('pageerror', (e) => loi.push(String(e).slice(0, 200)));
    p.on('console', (m) => {
      if (m.type() === 'error') loi.push(m.text().slice(0, 200));
    });
    const xem = () =>
      p.evaluate(() => {
        const s = banCa.s;
        return {
          gio: s.gio,
          ban: s.ban,
          trung: s.trung,
          luoi: s.luoi,
          goi: s.goi,
          suong: s.suong,
          xong: s.xong,
          cho: banCa.cho,
          so: Object.values(s.bat).reduce((a, n) => a + n, 0),
          phep: s.phep,
          goc: s.goc,
          ca: s.ca.length,
        };
      });
    /** Chỗ trên màn hình của một con đang ở giữa hồ, đón đầu một chút; chi: chỉ lấy con còn cần. */
    const cho = () =>
      p.evaluate(() => {
        const s = banCa.s,
          B = banCa.B,
          L = s.ca.filter((c) => c.x > 30 && c.x < s.w - 30 && c.y > 10),
          D = L.filter((c) => B.con(s, c.k) > 0),
          c = (D.length ? D : L).sort((a, z) => a.mau - z.mau)[0];
        if (!c) return null;
        const q = Math.hypot(c.x - B.sungX(s), c.y - B.sungY(s)) / B.LUOI[s.luoi].v;
        return banCa.cho_(
          Math.max(4, Math.min(s.w - 4, c.x + c.d * c.v * q * (s.suong > 0 ? 0.1 : 1) - s.p.dong * 1.2 * q * q)),
          c.y,
        );
      });
    try {
      await p.goto(`${goc}?stage=${man}`);
      await p.waitForFunction('window.banCa?.s');
      await p.waitForTimeout(900);
      const to = await p.evaluate(() =>
        [...document.querySelectorAll('#viec button')].map((e) => {
          const r = e.getBoundingClientRect(),
            c = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
          return [
            Math.round(Math.min(r.width, r.height)),
            r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight && e.contains(c),
            e.scrollWidth <= e.clientWidth + 1,
          ];
        }),
      );
      sai(
        to.every((r) => r[0] >= 42 && r[1] && r[2]),
        'nút phải đủ to, nằm trong màn hình, chữ không tràn',
        to,
      );
      sai(
        await p.evaluate(() => {
          const r = document.querySelector('#dau').getBoundingClientRect(),
            v = [...document.querySelectorAll('.v')].every((e) => {
              const q = e.getBoundingClientRect();
              return q.left >= r.left && q.right <= r.right && q.bottom <= r.bottom;
            });
          return v && r.right <= innerWidth;
        }),
        'ô việc tràn khỏi thanh trên',
      );
      /* chưa bắn thì đồng hồ đứng mà cá vẫn bơi */
      const t0 = await xem();
      await p.waitForTimeout(500);
      const t1 = await xem();
      sai(t0.cho && t1.cho && t0.gio === t1.gio && t1.ca > 0, 'đồng hồ phải chờ phát đầu', [t0.gio, t1.gio, t1.ca]);
      /* chạm một cái là một phát; giữ thì bắn liên tục; nhả thì thôi */
      let q = null;
      for (let i = 0; i < 30 && !(q = await cho()); i++) await p.waitForTimeout(100);
      await p.mouse.move(...q);
      const g0 = Date.now();
      await p.mouse.down();
      await p.waitForTimeout(60);
      await p.mouse.up();
      const giu = (Date.now() - g0) / 1000;
      /* máy bận thì ngón tay thử bị giữ lâu hơn dự tính */
      await p.waitForTimeout(120);
      const t2 = await xem();
      sai(
        t2.ban >= 1 && t2.ban <= 1 + Math.floor((giu + 0.03) / 0.15) && !t2.cho && t2.gio < t1.gio,
        'chạm một cái phải bắn một phát',
        [t2.ban, t2.cho, giu],
      );
      q = (await cho()) ?? q;
      await p.mouse.move(...q);
      await p.mouse.down();
      await p.waitForTimeout(700);
      await p.mouse.up();
      await p.waitForTimeout(60);
      const t3 = await xem();
      sai(t3.ban >= 4 && t3.ban <= 8, 'giữ tay phải bắn liên tục', t3.ban);
      await p.waitForTimeout(400);
      sai((await xem()).ban === t3.ban, 'nhả tay phải ngừng bắn');
      /* chạm nhanh hơn một khung hình vẫn ra đủ một phát; bấm liên hồi thì lưới to vẫn phải chờ nạp */
      {
        await p.click('[data-l="2"]');
        await p.waitForTimeout(600);
        q = (await cho()) ?? q;
        await p.mouse.move(...q);
        const a = (await xem()).ban;
        await p.mouse.down();
        await p.mouse.up();
        await p.waitForTimeout(250);
        const z = (await xem()).ban;
        sai(z === a + 1, 'chạm thật nhanh phải ra đúng một phát', [a, z]);
        const t = Date.now();
        for (let i = 0; i < 24; i++) {
          await p.mouse.down();
          await p.mouse.up();
          await p.waitForTimeout(25);
        }
        const giay = (Date.now() - t) / 1000,
          hoi = await p.evaluate(() => banCa.B.LUOI[2].hoi * (banCa.s.phep === 'bang' ? 0.78 : 1)),
          y = (await xem()).ban;
        sai(y - z <= Math.ceil(giay / hoi) + 1, 'bấm liên hồi không được bắn nhanh hơn lưới nạp', [y - z, giay, hoi]);
        await p.click('[data-l="0"]');
        await p.waitForTimeout(500);
      }
      /* khóa mục tiêu: chạm đúng con cá rồi giữ yên ngón tay, súng phải tự bám theo và trúng, dù cá bơi khỏi chỗ
         chạm */
      {
        let ban = 0,
          trung = 0,
          khoa = 0;
        let co = 0;
        for (let i = 0; i < 16 && co < 6; i++) {
          const c = await p.evaluate(() => {
            const { s, cho_ } = banCa,
              c = s.ca.filter((q) => !q.het && q.x > s.w * 0.25 && q.x < s.w * 0.75).sort((a, b) => b.mau - a.mau)[0];
            if (c) {
              c.mau = c.day = 40;
            }
            return c && [...cho_(c.x, c.y), s.ban, s.trung];
          });
          if (!c) {
            await p.waitForTimeout(300);
            continue;
          }
          co++;
          await p.mouse.move(c[0], c[1]);
          await p.mouse.down();
          await p.waitForTimeout(500);
          khoa += await p.evaluate(() => +!!banCa.khoa);
          await p.mouse.up();
          await p.waitForTimeout(750);
          const z = await p.evaluate(() => [banCa.s.ban, banCa.s.trung]);
          ban += z[0] - c[2];
          trung += z[1] - c[3];
        }
        await p.evaluate(() => {
          for (const c of banCa.s.ca) c.mau = Math.min(c.mau, 3);
        });
        sai(co >= 4 && khoa >= co * 0.6 && trung >= ban * 0.75, 'chạm vào cá phải khóa và trúng', [
          khoa,
          co,
          ban,
          trung,
        ]);
      }
      const t3b = await xem();
      /* đổi lưới, tự bắn */
      await p.click('[data-l="2"]');
      sai((await xem()).luoi === 2, 'đổi lưới to');
      await p.click('#tu');
      await p.waitForTimeout(900);
      const t4 = await xem();
      sai(t4.ban > t3b.ban, 'tự bắn');
      await p.click('#tu');
      await p.waitForTimeout(100);
      await p.click('[data-l="0"]');
      /* bàn phím */
      if (k === 'pc') {
        await p.locator('#ho').focus();
        const a = await xem();
        await p.keyboard.down('ArrowLeft');
        await p.waitForTimeout(350);
        await p.keyboard.up('ArrowLeft');
        const z = await xem();
        sai(z.goc < a.goc - 0.2, 'phím trái phải xoay súng', [a.goc, z.goc]);
        await p.keyboard.down(' ');
        await p.waitForTimeout(400);
        await p.keyboard.up(' ');
        await p.waitForTimeout(50);
        const y = await xem();
        sai(y.ban > z.ban, 'phím cách phải bắn');
        await p.keyboard.press('2');
        sai((await xem()).luoi === 1, 'phím 2 đổi lưới vừa');
        await p.waitForTimeout(300);
        sai((await xem()).ban === y.ban, 'nhả phím cách phải ngừng bắn');
      }
      /* bong bóng phép */
      await p.evaluate(() => {
        const s = banCa.s;
        s.bong.length = 0;
        /* dọn cá đi, kẻo con nào bơi ngang đỡ hết lưới */
        s.ca.length = 0;
        window.cuCa = [s.choCa, s.choDan, s.choBong];
        s.choCa = s.choDan = s.choBong = 99;
        /* trò tự thả bóng khác thì phép nhận được không phải tia sét */
        s.dan.length = 0;
        s.phep = '';
        banCa.B.thaBong(s, s.w / 2, s.h * 0.5);
        s.bong[0].k = 'set';
      });
      {
        /* ngắm theo quả bóng đang trôi, tính cả dòng nước cuốn lưới */
        const o = () =>
          p.evaluate(() => {
            const { s, B } = banCa,
              o = s.bong[0];
            if (!o) return null;
            const q = Math.hypot(o.x - B.sungX(s), o.y - B.sungY(s)) / B.LUOI[s.luoi].v;
            return banCa.cho_(o.x - s.p.dong * 1.2 * q * q, o.y);
          });
        await p.mouse.move(...(await o()));
        await p.mouse.down();
        for (const het = Date.now() + 6000; Date.now() < het && !(await xem()).phep; ) {
          const r = await o();
          if (r) await p.mouse.move(...r);
          else
            await p.evaluate(() => {
              const s = banCa.s;
              banCa.B.thaBong(s, s.w / 2, s.h * 0.5);
              s.bong.at(-1).k = 'set';
            });
          await p.waitForTimeout(50);
        }
        await p.mouse.up();
        sai((await xem()).phep === 'set', 'bắn vỡ bong bóng phải có phép');
        await p.evaluate(() => {
          [banCa.s.choCa, banCa.s.choDan, banCa.s.choBong] = window.cuCa;
        });
        await p.waitForTimeout(150);
      }
      /* sương giá */
      {
        const a = await xem();
        await p.click('#suong');
        await p.waitForTimeout(120);
        const z = await xem();
        sai(z.suong > 4 && z.goi === a.goi - 1, 'sương giá', [a.goi, z.goi, z.suong]);
        await p.waitForTimeout(250);
        await p.screenshot({ path: `${RA}banca-suong-${k}.png` });
      }
      /* cá nóc nổ kéo theo con bên cạnh; mực mất ba phần mười sức thì phun mực */
      {
        const r = await p.evaluate(() => {
          const B = banCa.B,
            t = B.moi(30, 60, 5, 1);
          t.ca = [];
          t.choCa = 1e9;
          t.choDan = 1e9;
          t.choTrum = 1e9;
          const con = (k, x, y) => ({
            id: Math.random(),
            k,
            d: 1,
            v: 0,
            r: B.CA[k].r,
            mau: k === 'noc' ? 0.5 : k === 'muc' ? 36.8 : 2,
            day: k === 'muc' ? 52 : 2,
            x,
            y,
            y0: y,
            pha: 0,
            bien: 0,
            nhip: 0,
            lanh: 0,
            chop: 0,
            voi: 0,
            t: 0,
          });
          t.ca.push(
            con('noc', t.w / 2, t.h * 0.5),
            con('plimpy', t.w / 2 + 90, t.h * 0.5),
            con('muc', t.w / 2, t.h * 0.15),
          );
          for (let i = 0; i < 40; i++) B.buoc(t, 1 / 60, { x: t.w / 2, y: 0, ban: i < 2 });
          const bat = { ...t.bat };
          for (let i = 0; i < 60; i++) B.buoc(t, 1 / 60, { x: t.w / 2, y: 0, ban: i < 30 });
          return [bat, t.muc.length];
        });
        sai(r[0].noc === 1 && r[0].plimpy === 1, 'cá nóc nổ phải kéo theo con bên cạnh', r[0]);
        sai(r[1] === 1, 'mực phải phun một lần', r[1]);
      }
      /* đóng mở lại giữa ván */
      {
        const a = await p.evaluate((m) => {
          const g = banCa.goiVan(),
            z = banCa.moGoi(g, m),
            s = banCa.s;
          return [
            g,
            !!z &&
              JSON.stringify(z.bat) === JSON.stringify(s.bat) &&
              z.goi === s.goi &&
              Math.abs(z.gio - s.gio) < 0.1 &&
              z.diem === s.diem,
            /^[\w.,:-]*$/.test(g),
            banCa.moGoi('1:2:3', m) === null,
            banCa.moGoi(g.replace(/^2:/, '9:'), m) === null,
          ];
        }, man);
        sai(a[0].length > 20 && a.slice(1).every(Boolean), 'gói ván giữa chừng', a);
      }
      /* hết giờ thì thua, nhờ Luna thì thêm 20 giây và chơi tiếp */
      await p.evaluate(() => {
        banCa.s.gio = 0.2;
      });
      await p.waitForSelector('.hsk-card');
      await p.waitForTimeout(500);
      await p.screenshot({ path: `${RA}banca-thua-${k}.png` });
      await p.locator('.hsk-card button', { hasText: 'Nhờ Luna' }).click();
      await p.waitForTimeout(300);
      const t5 = await xem();
      sai(!t5.xong && t5.gio === 20 && t5.cho, 'nhờ Luna phải thêm 20 giây', [t5.xong, t5.gio]);
      /* chơi nốt bằng tay thật tới thắng (cho dư giờ, vì đây không đo độ khó) */
      await p.evaluate(() => {
        const s = banCa.s;
        s.gio = 240;
        for (const [q, n] of s.p.can)
          s.bat[q] = Math.max(s.bat[q] ?? 0, n - (q === 'plimpy' ? 5 : q === 'muc' ? 1 : 2));
        for (const c of s.ca) c.mau *= 0.5;
      });
      let dang = false,
        n = 0;
      for (const het = Date.now() + 45000; Date.now() < het && !(await xem()).xong; ) {
        const r = await cho();
        if (r) {
          await p.mouse.move(...r);
          if (!dang) {
            await p.mouse.down();
            dang = true;
          }
        } else if (dang) {
          await p.mouse.up();
          dang = false;
        }
        await p.waitForTimeout(70);
        if (++n === 14) await p.screenshot({ path: `${RA}banca-choi-${k}.png` });
        if (n % 40 === 0)
          await p.evaluate(() => {
            for (const c of banCa.s.ca) c.mau = Math.min(c.mau, 3);
            const s = banCa.s;
            if (s.gom < s.p.gom) s.gom = s.p.gom;
            if (s.vo < s.p.phep) s.vo = s.p.phep;
          });
      }
      if (dang) await p.mouse.up();
      await p.waitForSelector('.hsk-card');
      await p.waitForTimeout(800);
      await p.screenshot({ path: `${RA}banca-thang-${k}.png` });
      const kq = await xem(),
        chu = (await p.locator('.hsk-card').innerText()).replace(/\n+/g, ' / ');
      sai(kq.xong === 'thang', 'đủ việc phải thắng', kq.xong);
      console.log(k, `màn ${man}, ${kq.ban} phát, trúng ${kq.trung},`, chu.slice(0, 170));
    } catch (e) {
      hong.push(`${k}: ${String(e).split('\n')[0]}`);
      await p.screenshot({ path: `${RA}banca-hong-${k}.png` }).catch(() => 0);
    }
    if (loi.length) hong.push(`${k}: lỗi trang ${loi.slice(0, 3).join(' | ')}`);
    await c.close();
  },
);
await b.close();
console.log(hong.length ? `HỎNG ${hong.length}\n${hong.join('\n')}` : 'sạch');
process.exit(hong.length ? 1 : 0);
