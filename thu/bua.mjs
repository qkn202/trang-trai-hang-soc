// Bùa hỗ trợ của Vườn Thủ. node bua.mjs luat: Găng Tay, Búa Thần, Tinh Hoa, thẻ bùa và gói trận (không cần trình
// duyệt). node bua.mjs trang: bấm thật trên bốn cỡ màn.
import '../tro/muc.js';
import '../tro/vuon-luat.js';
const { Tran, man, BUA, THE_BUA, TINH_MAX, BO_QUA } = globalThis.VuonLuat;
const hong = [],
  dung = (x, t) => {
    if (!x) hong.push(t);
  };
const THE = ['buom', 'xuctu', 'bay', 'vac', 'soi', 'gai'],
  moi = (m = 24, the = THE) => {
    const T = new Tran(man(m), the);
    T.nang = 5000;
    return T;
  },
  trong = (T, k, c, h, sao = 1) => {
    T.hoi[k] = 0;
    T.trong(k, c, h);
    const p = T.cay(c, h);
    p.sao = sao;
    return p;
  },
  chay = (T, s) => {
    for (let i = 0; i < s * 30; i++) T.buoc(1 / 30);
  };
if (process.argv[2] !== 'trang') {
  {
    const T = new Tran(man(1), ['buom', 'xuctu']);
    T.nang = 500;
    trong(T, 'xuctu', 2, 5);
    dung(
      !man(1).bua && T.tinh === 0 && !T.nhac(2, 5, 3, 5) && !T.dap(2, 5) && !T.nap(2, 5),
      'màn 1 đang dạy chơi mà đã có bùa',
    );
  }
  /* Găng Tay */
  {
    const T = moi(),
      p = trong(T, 'xuctu', 1, 5, 2);
    p.mau = 40;
    dung(
      T.nhac(1, 5, 3, 4) === 'doi' && !T.cay(1, 5) && T.cay(3, 4) === p && p.c === 3 && p.h === 4 && p.mau === 40,
      'dời cây phải giữ nguyên bậc và máu',
    );
    trong(T, 'xuctu', 0, 5);
    dung(T.nhac(3, 4, 0, 5) === null, 'Găng Tay chưa hồi mà dời được tiếp');
    chay(T, BUA.gang.hoi + 0.1);
    const gia = p.gia + T.cay(0, 5).gia;
    dung(
      T.nhac(3, 4, 0, 5) === 'ghep' && T.cay(0, 5).sao === 3 && T.cay(0, 5).gia === gia && !T.cay(3, 4),
      'ghép bậc 2 với bậc 1 phải ra bậc 3, giữ đủ tiền',
    );
    trong(T, 'xuctu', 2, 5);
    T.hoiBua.gang = 0;
    dung(T.nhac(2, 5, 0, 5) === null && T.cay(2, 5), 'ghép quá bậc 3 phải bị chặn, cây còn nguyên');
    trong(T, 'soi', 4, 5);
    dung(T.nhac(4, 5, 2, 5) === 'nhuom' && T.cay(2, 5).he === 'soi', 'thả Hoa Sói lên Xúc Tu phải nhuộm phép lạnh');
    T.hoiBua.gang = 0;
    trong(T, 'vac', 4, 4);
    dung(!T.nhac(4, 4, 4, 5), 'vạc đang sôi thì không nhấc được');
    dung(!T.nhac(2, 5, 2, 8) && !T.nhac(2, 5, -1, 3), 'không dời được ra ngoài vườn');
  }
  /* Búa Thần */
  {
    const T = moi(),
      a = T.them('noi', 2),
      b = T.them('noi', 2),
      xa = T.them('noi', 4);
    a.y = 2;
    b.y = 2.6;
    xa.y = 2;
    const v = T.dap(2, 2);
    dung(
      v === 'dap' && a.mau < a.day && b.mau < b.day && xa.mau === xa.day && a.choang > 0,
      'búa phải trúng cả cụm và chừa kẻ ở xa',
    );
    dung(T.dap(2, 2) === null, 'búa chưa hồi mà đập được tiếp');
    const d = T.them('dao', 0);
    d.y = 3;
    d.ngam = true;
    T.hoiBua.bua = 0;
    T.dap(0, 3);
    dung(!d.ngam && d.mau < d.day, 'búa phải lôi kẻ đào hầm lên');
    T.hoiBua.bua = 0;
    dung(T.dap(1, 7) === null && T.hoiBua.bua === 0, 'đập vào ô trống không được tốn lượt');
  }
  {
    const m = [20, 33].find((m) => man(m).da.length),
      T = moi(m),
      [c, h] = T.cfg.da[0];
    dung(T.dap(c, h) === 'lap' && !T.o[c][h], 'búa phải lấp được ổ chuột chũi');
    T.t = 9;
    const U = Tran.mo(man(m), T.goi());
    dung(U && !U.o[c][h] && U.o[T.cfg.da[1][0]][T.cfg.da[1][1]]?.da, 'ổ đã lấp phải còn lấp sau khi mở lại trận');
  }
  /* Tinh Hoa */
  {
    const T = moi(),
      p = trong(T, 'xuctu', 2, 6),
      e = T.them('noi', 2);
    e.y = 0.5;
    p.mau = 10;
    dung(T.tinh === 1 && T.nap(2, 6) && T.tinh === 0 && p.mau === p.day, 'Tinh Hoa phải hồi đầy máu');
    const dem = (f) => {
      let n = 0;
      for (let i = 0; i < 60; i++) {
        T.buoc(1 / 30);
        n += T.su.splice(0).filter((s) => s.k === 'phun').length;
      }
      return n;
    };
    const nhanh = dem(),
      thuong = (chay(T, 2), (T.su.length = 0), dem());
    dung(nhanh >= thuong * 3, `siêu nạp phải bắn dồn dập (${nhanh} so với ${thuong})`);
    dung(!T.nap(2, 6), 'hết Tinh Hoa thì không nạp được');
    const s = T.them('thuong', 1);
    s.tinh = 1;
    s.y = 1;
    T.danh(s, 9999);
    dung(T.tinh === 1, 'lùn phát sáng gục phải rơi Tinh Hoa');
    T.tinh = TINH_MAX;
    const s2 = T.them('thuong', 1);
    s2.tinh = 1;
    T.danh(s2, 9999);
    dung(T.tinh === TINH_MAX, 'Tinh Hoa không được quá trần');
  }
  for (let m = 2; m <= 150; m++) {
    const n = man(m)
      .dot.flat()
      .filter((q) => q.tinh).length;
    if (n !== 1) hong.push(`màn ${m} có ${n} lùn phát sáng`);
  }
  /* thẻ bùa: đợt 2 và đợt 4, cùng trận thì cùng ba thẻ, không trùng, không mời thẻ vô ích */
  {
    const T = moi();
    let lan = 0;
    const dot = [];
    for (let i = 0; i < 30 * 400 && !T.xong; i++) {
      T.buoc(1 / 30);
      for (const e of T.lun) if (e.y > 1) T.danh(e, 9999);
      if (T.moi) {
        lan++;
        dot.push(T.dot);
        const ds = T.moi,
          U = Tran.mo(man(24), ((T.t = Math.max(T.t, 3)), T.goi()));
        dung(ds.length === 3 && new Set(ds).size === 3, 'phải mời ba thẻ khác nhau');
        dung(U?.moi?.join() === ds.join(), 'mở lại trận phải thấy đúng ba thẻ cũ');
        dung(!ds.includes('bunhin'), 'bù nhìn còn đủ mà vẫn mời dựng lại');
        if (lan === 1) {
          dung(T.doiThe() && !T.doiThe(), 'mỗi màn chỉ đổi thẻ một lần');
          dung(!T.chonThe('khong-co'), 'không chọn được thẻ không mời');
          T.chonThe(T.moi[0]);
          dung(T.phu.length === 1 && !T.moi, 'chọn xong thì thẻ phải có tác dụng');
        } else {
          const n = T.nang;
          T.chonThe(null);
          dung(T.nang === n + BO_QUA, 'bỏ qua phải được nắng');
        }
      }
    }
    dung(dot.join() === '1,3', `thẻ phải mời ở đợt 2 và đợt 4, đang là ${dot.map((d) => d + 1)}`);
  }
  {
    const T = moi(24, ['buom', 'xuctu']);
    T.dot = 1;
    for (let i = 0; i < 60; i++) {
      T.doi = i;
      for (const k of T.rut())
        if (THE_BUA[k].can && !THE_BUA[k].can.some((q) => T.the.includes(q)))
          hong.push(`mời thẻ ${k} mà không mang cây hợp`);
    }
    T.bu[1] = 0;
    T.moi = ['bunhin'];
    T.chonThe('bunhin');
    dung(T.bu[1] === 1, 'thẻ dựng lại bù nhìn không dựng');
  }
  /* gói trận: mở lại y nguyên; trận gói trước khi có bùa vẫn mở được; trận to nhất vẫn dưới trần 2.400 ký tự */
  {
    const T = moi(150);
    for (let c = 0; c < 5; c++) for (let h = 0; h < 8; h++) if (!T.o[c][h]) trong(T, h > 5 ? 'buom' : 'xuctu', c, h, 3);
    T.dot = 3;
    for (let i = 0; i < 60; i++) {
      const e = T.them('noi', i % 5);
      e.y = i / 10;
      if (i === 7) e.tinh = 1;
    }
    T.t = 200;
    T.phu = Object.keys(THE_BUA);
    T.tinh = 2;
    T.hoiBua = { gang: 3, bua: 11.4 };
    const d = T.goi(),
      U = Tran.mo(man(150), d);
    dung(d.length < 2330 && /^[\w.,:-]*$/.test(d), `gói trận dài ${d.length}`);
    dung(
      U &&
        U.tinh === 2 &&
        U.phu.join() === T.phu.join() &&
        Math.abs(U.hoiBua.bua - 11.4) < 0.06 &&
        U.lun[7].tinh === 1 &&
        U.goi()
          .split('.')
          .every((x, i) => i === 6 || x === d.split('.')[i]),
      'mở lại trận phải còn nguyên bùa',
    );
    const cu = d.split('.').slice(0, 14).join('.'),
      C = Tran.mo(man(150), cu);
    dung(C && C.phu.length === 0 && C.tinh === 1, 'trận gói từ trước khi có bùa phải mở được');
    for (const x of ['zzzzzzzzzzzz', '0', '----', '9999999zzzzzzzz']) {
      let ok = true;
      try {
        const Z = Tran.mo(man(150), `${cu}.${x}`);
        if (Z) {
          chay(Z, 1);
          ok = Z.tinh <= TINH_MAX && Number.isFinite(Z.t);
        }
      } catch {
        ok = false;
      }
      dung(ok, `chuỗi bùa hỏng "${x}" làm lỗi trận`);
    }
  }
} else {
  const { DIA, RA, moTrinhDuyet } = await import('./trinhduyet.mjs'),
    b = await moTrinhDuyet();
  await Promise.all(
    [
      [320, 568, 1],
      [390, 844, 1],
      [844, 390, 1],
      [1366, 768, 0],
    ].map(async ([w, h, cham]) => {
      const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: !!cham }),
        p = await c.newPage(),
        loi = [],
        K = (x, t) => dung(x, `${w}x${h}: ${t}`),
        chup = (k) => p.screenshot({ path: `${RA}bua-${w}-${k}.png` }),
        tt = (s) => p.evaluate(s);
      p.setDefaultTimeout(12000);
      p.on('pageerror', (e) => loi.push(String(e.stack).slice(0, 300)));
      await p.goto(`${DIA.replace('index.html', '')}tro/vuon-thu.html?stage=24`);
      await p.waitForFunction('window.vuonThu?.T');
      await p.waitForTimeout(500);
      await chup('a');
      K(await tt("document.querySelector('.baBua') !== null"), 'lần đầu phải giới thiệu ba bùa');
      K(
        await tt(
          "(() => { const b = document.querySelector('#vao').getBoundingClientRect(); return b.top >= 0 && b.bottom <= innerHeight; })()",
        ),
        'nút Ra vườn nằm ngoài màn hình',
      );
      await p.click('#vao');
      await p.waitForTimeout(300);
      const bam = async (x, y) => (cham ? p.touchscreen.tap(x, y) : p.mouse.click(x, y)),
        nut = async (k) => {
          const r = await p.locator(`#day [data-b='${k}']`).boundingBox();
          await bam(r.x + r.width / 2, r.y + r.height / 2);
        },
        o = async (c1, h1) => bam(...(await p.evaluate(([c1, h1]) => vuonThu.cho(c1, h1), [c1, h1])));
      await tt(
        "(() => { const { T } = vuonThu; T.nang = 3000; T.roi = []; for (const [k, c, h] of [['buom', 0, 7], ['xuctu', 1, 5], ['bay', 1, 3], ['xuctu', 2, 6]]) { T.hoi[k] = 0; T.trong(k, c, h); } })()",
      );
      const nho = await tt(
        "[...document.querySelectorAll('#day button')].filter((b) => { const r = b.getBoundingClientRect(); return r.width < 40 || r.height < 40 || b.scrollWidth > b.clientWidth + 1 || r.bottom > innerHeight || r.right > innerWidth; }).map((b) => b.title)",
      );
      K(!nho.length, `nút nhỏ, tràn chữ hoặc ra ngoài: ${nho}`);
      await nut('gang');
      await o(1, 5);
      await p.waitForTimeout(60);
      await o(0, 5);
      await p.waitForTimeout(60);
      K(
        await tt("!vuonThu.T.cay(1, 5) && vuonThu.T.cay(0, 5)?.k === 'xuctu' && vuonThu.cam === null"),
        'Găng Tay không dời được cây',
      );
      await nut('tinh');
      await o(0, 5);
      await p.waitForTimeout(80);
      K(await tt('vuonThu.T.tinh === 0 && vuonThu.T.cay(0, 5).sieu > 0'), 'Tinh Hoa không nạp được cây');
      await tt(
        "(() => { const { T } = vuonThu; for (let i = 0; i < 3; i++) T.them('noi', 1).y = 1.2 + i * 0.3; const e = T.them('noi', 2); e.y = 2; e.tinh = 1; })()",
      );
      await nut('bua');
      await o(1, 1);
      await p.waitForTimeout(150);
      await chup('b');
      K(
        await tt('vuonThu.T.hoiBua.bua > 0 && vuonThu.T.lun.filter((e) => e.mau < e.day).length >= 3'),
        'Búa Thần không trúng cụm lùn',
      );
      await tt('(() => { const { T } = vuonThu; T.dot = 1; T.lun = []; T.hang = []; T.moi = T.rut(); })()');
      await p.waitForSelector('.theBua');
      await p.waitForTimeout(350);
      await chup('c');
      const t0 = await tt('vuonThu.T.t'),
        cu = await tt('vuonThu.T.moi.join()');
      await p.waitForTimeout(250);
      K((await tt('vuonThu.T.t')) === t0, 'trận phải đứng yên khi đang chọn thẻ');
      K(
        await tt(
          "[...document.querySelectorAll('.giay button')].every((b) => { b.scrollIntoView({ block: 'nearest' }); const r = b.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight + 1; })",
        ),
        'có nút thẻ không kéo tới được',
      );
      await p.click('[data-t="doi"]');
      await p.waitForTimeout(350);
      K((await tt('vuonThu.T.moi.join()')) !== cu, 'đổi thẻ không ra ba thẻ khác');
      await p.locator('.theBua button').first().click();
      await p.waitForTimeout(400);
      await chup('d');
      K(
        await tt(
          "vuonThu.T.phu.length === 1 && document.querySelector('#chuanbi').hidden && document.querySelectorAll('#phu span').length === 1 && vuonThu.T.t > 0",
        ),
        'chọn thẻ xong phải chơi tiếp',
      );
      K(!loi.length, loi[0]);
      if (!cham) {
        await tt('vuonThu.T.hoiBua.gang = 0');
        await p.keyboard.press('g');
        K((await tt('vuonThu.cam')) === 'gang', 'phím G phải cầm Găng Tay');
        await p.keyboard.press('h');
        K((await tt('vuonThu.cam')) === 'bua', 'phím H phải cầm Búa Thần');
      }
      await c.close();
    }),
  );
  await b.close();
}
console.log(hong.length ? `HỎNG ${hong.length}\n${[...new Set(hong)].join('\n')}` : 'Bùa Vườn Thủ đạt.');
process.exit(hong.length ? 1 : 0);
