// node lofloo.mjs [thư mục ảnh]: bảng lò sưởi ở bản thử. Bốn bạn học máy dựng: cảm ơn khách, dấu khách trong sân, nhóm
// làng, đi thẳng từ trại này sang trại kia.
import { moTrinhDuyet, moGame, song, RA } from './trinhduyet.mjs';
let sai = 0;
const dung = (dk, ten) => {
  if (!dk) {
    sai++;
    console.log('SAI', ten);
  }
};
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
    const { page: p, loi, dong } = await moGame(br, { w, h, dpr: k === 'dt' ? 2 : 1 }),
      chup = (n) => p.screenshot({ path: `${RA}lo-${k}-${n}.jpg`, type: 'jpeg', quality: 82 }),
      cho = (f, a) => p.waitForFunction(f, a, { timeout: 20000 }),
      buoc = (n = 6) => p.evaluate((q) => window.trai.step(q), n),
      chu = () => p.evaluate(() => document.querySelector('#sheetBody').innerText);
    await p.evaluate(async () => {
      const T = window.trai,
        S = T.S,
        R = T.R;
      S.t = 0.4;
      S.gap = true;
      for (let i = 0; i < R.STORY.length; i++) {
        S.story = i;
        S.order = R.STORY[i];
        for (const [g, m] of Object.entries(S.order.need ?? {})) S.bag[g] = m;
        if (S.order.viec) S.viec = S.order.viec[1];
        R.deliver(S);
      }
      S.stage = 5;
      S.capNhan = 1;
      S.weather = 'nang';
      for (const g in S.bag) if (R.coMon(S, g)) S.bag[g] = 60;
      S.plots.forEach((q) => Object.assign(q, { crop: 'bi', g: 0.2, wet: 0 }));
      await T.dayDu;
      T.applyStage(false);
      T.bay();
      T.dungFloo();
      await T.chuan();
      T.step(30);
    });
    /* ba khách ghé: hai người tưới, một người gửi thiệp */
    await p.evaluate(() => {
      const T = window.trai,
        n = Date.now();
      T.BB.nhanGiup(
        T.S,
        [
          {
            kind: 'giup',
            uid: 'thu-hannah',
            ten: 'Hannah',
            nha: 'Hufflepuff',
            viec: 'tuoi',
            luong: [0, 1],
            luc: n - 3 * 36e5,
          },
          { kind: 'giup', uid: 'thu-cho', ten: 'Cho', nha: 'Ravenclaw', viec: 'tuoi', luong: [2], luc: n - 36e5 },
          {
            kind: 'giup',
            uid: 'thu-theodore',
            ten: 'Theodore',
            nha: 'Slytherin',
            viec: 'thiep',
            thiep: 'hoa',
            luc: n - 6e5,
          },
        ],
        n,
      );
      T.step(4);
      T.bayDau();
      T.step(4);
    });
    dung(await p.evaluate(() => trai.dauKhach.o.length === 3), `${k} ba dấu khách`);
    await buoc(10);
    await chup('1san');
    await p.evaluate(() => {
      const T = window.trai,
        o = T.dauKhach.o[0];
      T.quay(o.x, 0.4, o.z, T.view.d * 0.4);
      T.step(60);
    });
    await chup('2binh');
    await p.evaluate(() => {
      const T = window.trai,
        q = T.S.do.find((x) => x.k === 'lofloo'),
        c = T.R.center(T.R.ITEMS.lofloo, q);
      T.quay(c[0], 0.9, c[1], T.view.d * 0.4);
      T.step(60);
    });
    await chup('3thiep');
    await p.evaluate(() => {
      window.trai.thaMay();
      window.trai.step(60);
    });
    /* chạm bình tưới là cảm ơn */
    const [x, y] = await p.evaluate(() => {
      const T = window.trai,
        o = T.dauKhach.o[0];
      return T.toScreen(o.x + 0.08, o.y + 1.05, o.z);
    });
    await p.mouse.click(x, y);
    await p.waitForTimeout(150);
    await buoc(2);
    await chup('4camon');
    dung(
      await p.evaluate(() => trai.dauKhach.o.length === 2 && trai.S.ban.so.filter((o) => o.on).length === 1),
      `${k} chạm bình tưới thì cảm ơn và cất dấu`,
    );
    /* thẻ khách ghé */
    await p.evaluate(() => void window.trai.thamBan.mo());
    await cho(() => document.querySelector('#sheet .theFloo') && document.querySelectorAll('#sheet .ghe').length === 3);
    await p.waitForTimeout(350);
    await chup('5khach');
    dung(/Cảm ơn cả 2 người/.test(await chu()) && /đã cảm ơn/.test(await chu()), `${k} thẻ khách ${await chu()}`);
    await p.click('#sheet [data-camon=""]');
    await cho(() => trai.S.ban.so.every((o) => o.on));
    dung(await p.evaluate(() => trai.dauKhach.o.length === 0), `${k} cảm ơn cả rồi thì sân sạch`);
    dung(
      await p.evaluate(() => document.querySelector('#sheet .ghe').offsetHeight < 130),
      `${k} hàng khách cao vừa phải`,
    );
    /* nhóm làng */
    await p.click('#sheet [data-the="nhom"]');
    await cho(() => document.querySelector('#sheet [data-vao]'));
    await chup('6nhom');
    await p.click('#sheet [data-vao]');
    await cho(() => document.querySelectorAll('#sheet .ng').length === 5);
    await p.evaluate(() => {
      document.querySelector('#sheet').scrollTop = 0;
    });
    await chup('7don');
    const t0 = await p.evaluate(() => ({
      lua: trai.S.bag.lua,
      xu: trai.S.xu,
      n: document.querySelector('#sheet [data-gop="lua"]:last-of-type')?.dataset.so,
    }));
    const nut = await p.evaluate(() => {
      const L = [...document.querySelectorAll('#sheet [data-gop="lua"]')];
      L.at(-1).click();
      return +L.at(-1).dataset.so;
    });
    await cho(() => !trai.S.nhom.cho);
    dung(
      await p.evaluate(([a, n]) => trai.S.bag.lua === a - n && trai.S.nhom.gop.lua === n, [t0.lua, nut]),
      `${k} góp ${nut} bó lúa`,
    );
    await chup('8gop');
    for (
      let i = 0;
      i < 12 && (await p.evaluate(() => !!document.querySelector('#sheet [data-gop]:not([disabled])')));
      i++
    ) {
      await p.evaluate(() => [...document.querySelectorAll('#sheet [data-gop]:not([disabled])')].at(-1).click());
      await cho(() => !trai.S.nhom.cho);
    }
    /* bạn học làm nốt trong tuần */
    await p.evaluate(async () => {
      const T = window.trai;
      for (let i = 0; i < 5; i++) {
        T.S.day += 1;
        await T.bangNhom.tai();
      }
    });
    const kq = await p.evaluate(() => ({
      nhom: trai.S.nhom,
      xong: trai.bangNhom.v.nhom.xong,
      xu: trai.S.xu,
      hint: document.querySelector('#hint').textContent,
    }));
    dung(kq.xong === 1 && kq.nhom.n === 1 && kq.xu === t0.xu, `${k} nhóm xong đơn ${JSON.stringify(kq)}`);
    await p.evaluate(() => {
      document.querySelector('#sheet').scrollTop = 0;
    });
    await chup('9xong');
    await p.evaluate(() => {
      document.querySelector('#sheet').scrollTop = 1e4;
    });
    await chup('10duoi');
    dung(
      await p.evaluate(
        () => document.querySelector('#sheet').scrollWidth <= document.querySelector('#sheet').clientWidth + 1,
      ),
      `${k} bảng không tràn ngang`,
    );
    /* đi thẳng từ trại này sang trại kia rồi về */
    await p.click('#sheet [data-the="di"]');
    await cho(() => document.querySelectorAll('#sheet [data-sang]').length === 4);
    await chup('11di');
    await p.click('#sheet [data-sang]');
    await cho(() => trai.khach && document.querySelector('#luaFloo').hidden);
    const a = await p.evaluate(() => trai.khach.ban.uid);
    await p.evaluate(() => {
      const T = window.trai;
      for (const i of T.BB.canTuoi(T.S)) {
        T.R.water(T.S, i);
        T.thamBan.tuoi(i);
      }
    });
    await cho(() => !document.querySelector('#tham [data-ke]').hidden);
    await p.waitForTimeout(300);
    await buoc(8);
    await chup('12tham');
    dung(
      await p.evaluate(() => {
        const r = (s) => document.querySelector(s).getBoundingClientRect(),
          de = (a, b) =>
            a.width &&
            b.width &&
            a.left < b.right - 1 &&
            b.left < a.right - 1 &&
            a.top < b.bottom - 1 &&
            b.top < a.bottom - 1,
          L = [r('#tham header'), r('#tham > p'), r('#tham nav'), r('#hint')];
        return L.every((a, i) => L.every((b, j) => i >= j || !de(a, b)) && a.left >= 0 && a.right <= innerWidth + 1);
      }),
      `${k} thanh thăm bạn không đè nhau`,
    );
    await p.click('#tham [data-ke]');
    await cho((u) => trai.khach && trai.khach.ban.uid !== u && document.querySelector('#luaFloo').hidden, a);
    await p.click('#tham [data-ve]');
    await cho(() => !trai.khach && document.querySelector('#luaFloo').hidden);
    dung(
      await p.evaluate(() => trai.S.ban.n === 1 && trai.S.nhom.n === 1 && trai.S.xu > 0),
      `${k} đi hai trại rồi về đúng nhà mình`,
    );
    /* dòng trong Sổ trại */
    await p.evaluate(() => window.trai.soTrai.mo('nay'));
    await p.waitForTimeout(200);
    dung(
      await p.evaluate(() => !!document.querySelector('#sheet [data-di="nhom:"]')),
      `${k} Sổ trại có dòng nhóm làng`,
    );
    await p.evaluate(() => document.querySelector('#sheet [data-di="nhom:"]')?.scrollIntoView({ block: 'center' }));
    await chup('13so');
    dung(!loi.length, `${k} lỗi: ${loi.join(' ')}`);
    await dong();
  },
);
await br.close();
console.log(sai ? `${sai} chỗ sai` : 'sạch');
process.exit(sai ? 1 : 0);
