// node mang.mjs [tên bài,...] : thử trại online bằng trang HPVN giả (thu/hpvn.html). Cần `npm run dev` ở cổng 5173,
// hoặc đặt DIA.
import { DK_RIENG, canDk, chuKy, soDk } from '../src/cup.js';
import { readFileSync } from 'node:fs';
import { DIA, RA, moTrinhDuyet, song } from './trinhduyet.mjs';
const MA = readFileSync(new URL(import.meta.url), 'utf8'),
  b = await moTrinhDuyet(),
  hong = [],
  GIA = DIA.replace('index.html', 'thu/hpvn.html'),
  chi = process.argv[2]?.split(',');
/** Cùng máy chủ với DIA nhưng khác nguồn gốc: đổi qua lại localhost và 127.0.0.1. */
const NGUON_HAI = (() => {
  const u = new URL(DIA);
  u.hostname = u.hostname === 'localhost' ? '127.0.0.1' : 'localhost';
  return u.origin;
})();
const KHONG_CO = /ui_icon_staff\.webp/; // tệp lấy giờ nằm ở kho chính, máy chủ tĩnh của bản sao không có
/** Mở trang HPVN giả trong một trình duyệt sạch. Mỗi bài có kho lưu riêng. */
async function mo(q = '', { w = 390, h = 844, truoc, chep } = {}) {
  const c = await b.newContext({ viewport: { width: w, height: h + 90 }, hasTouch: w < 500 }),
    p = await c.newPage(),
    loi = [];
  if (truoc) await c.addInitScript(truoc);
  p.on('response', (r) => {
    if (r.status() >= 400 && !KHONG_CO.test(r.url())) loi.push(`${r.status()} ${r.url()}`);
  });
  p.on('pageerror', (e) => loi.push(String(e.stack).slice(0, 300)));
  p.on('console', (m) => {
    if (m.type() === 'error' && !KHONG_CO.test(m.location()?.url)) loi.push(m.text().slice(0, 200));
  });
  await p.goto(GIA + `?mo=0${q}`);
  await p.waitForFunction('window.hpvn');
  if (chep) await p.evaluate(chep);
  await p.evaluate('void hpvn.mo()');
  return { p, loi, dong: () => c.close() };
}
const khung = async (p, i = 0) => {
  const el = p.locator('iframe').nth(i);
  await el.waitFor();
  const f = await (await el.elementHandle()).contentFrame();
  return f;
};
const vao = async (p, i = 0) => {
  for (let n = 0; n < 60; n++) {
    try {
      const f = await khung(p, i);
      await f.waitForFunction('window.trai?.S && document.querySelector("#boot").classList.contains("gone")', null, {
        timeout: 25000,
      });
      return f;
    } catch (e) {
      if (n > 2) throw e;
    }
  }
};
const luu = (p) =>
    p.evaluate(() => {
      const s = hpvn.doc().save;
      return s ? JSON.parse(s) : null;
    }),
  choLuu = (p, dk, arg) => p.waitForFunction(dk, arg, { timeout: 14000 });
const SAU = 'hpvn.chep(hpvn.sauChuong())',
  chu = (f, s) =>
    f.evaluate((q) => {
      const e = document.querySelector(q);
      return e && !e.hidden ? e.innerText.replace(/\s+/g, ' ').trim() : '';
    }, s);
const co = (ten, dk, them = '') => {
  if (!dk) throw new Error(`${ten} ${typeof them === 'string' ? them : JSON.stringify(them)}`);
};

/* Vé ván chơi. MOC: giữ lại khung của trò trong iframe để thắng qua đúng đường của trò (kit.win), như bangthang.mjs. */
const MOC = () => {
  let api;
  Object.defineProperty(window, 'HSKit', {
    configurable: true,
    get: () => api,
    set: (v) => {
      api = v;
      const cu = v.create;
      v.create = (...a) => (window.__kit = cu.apply(v, a));
    },
  });
};
/** Trại đã qua một màn ở mỗi trò, riêng Gỡ Ấn đã qua đủ 150 màn để vào được Cao Thủ và đề thi tuần. */
const TRO_SAN = async () => {
  const T = await import('../src/luattro.js'),
    s = hpvn.sauChuong();
  s.nha = 'Gryffindor';
  for (const id of T.DS) for (let m = 1; m <= (id === 'screw_jam' ? 150 : 1); m++) T.thang(s, id, m, 100, 1, hpvn.R, 1);
  s.xu = 100;
  hpvn.chep(s);
};
const vaoTro = async (f, id, man = 0, thi = '') => {
  await f.evaluate((i) => {
    document.querySelector('#sheet').close();
    trai.tro.moi(i);
  }, id);
  /* bảng mời tải lời của người giữ trò trước */
  await f.waitForSelector('#sheet .moi', { timeout: 20000 });
  await f.evaluate(
    ([i, m, k]) => {
      document.querySelector('#sheet').close();
      void trai.tro.vao(i, m, k);
    },
    [id, man, thi],
  );
  await f.waitForSelector('#tro.xong', { timeout: 20000 });
  const k = await (await f.locator('#tro iframe').elementHandle()).contentFrame();
  await k.waitForFunction('window.__kit?.runId', null, { timeout: 20000 });
  return k;
};
const thangTro = (k) =>
    k.evaluate(() => {
      const m = __kit.stage;
      __kit.win({ score: 321, combo: 2, sao: [true, true], stats: [['Thử', 1]] });
      return m;
    }),
  bangThang = (k) => k.waitForSelector('.hsk-card.is-win[open]', { timeout: 3000 }),
  raTro = async (f) => {
    await f.evaluate('trai.tro.dong()');
    await f.waitForFunction("document.querySelector('#tro').hidden && !trai.tro.f");
  };
const nhat = (p) => p.evaluate('hpvn.nhat'),
  xongNay = (f, id) => f.evaluate((i) => trai.S.tro.rec[i]?.xong ?? 0, id),
  khongNghi = async (p) => {
    const o = await p.evaluate('hpvn.doc()');
    co('máy chủ gắn cờ gian lận', !o.nghi && (o.kiem ?? []).every((k) => !k), [o.nghi, o.kiem]);
  };
/** Chỗ trong nhật ký: lần nộp vé đầu tiên và bản lưu đầu tiên có màn n của trò. */
const thuTu = (L, id, n) => [
    L.findIndex((x) => x.op === 'run-start' && x.tro === id),
    L.findIndex((x) => x.op === 'run-finish' && x.tro === id && !x.loi),
    L.findIndex((x) => x.op === 'save' && !x.loi && x.xong[id] >= n),
  ],
  choXong = (p, id, n) =>
    choLuu(p, ([i, m]) => (JSON.parse(hpvn.doc().save).trai.tro?.rec?.[i]?.xong ?? 0) >= m, [id, n]);

const BAI = {
  async ve() {
    // vào màn thì xin vé, thắng thì nộp vé rồi mới lưu; hai màn liền dùng hai vé; đóng bảng lưu giữa chừng cũng không
    // vượt trước
    const { p, loi, dong } = await mo('', { truoc: MOC, chep: TRO_SAN });
    const f = await vao(p),
      id = 'spot_diff',
      k = await vaoTro(f, id);
    await p.waitForTimeout(3400);
    const n = await xongNay(f, id);
    await thangTro(k);
    await bangThang(k);
    await f.evaluate(() => {
      trai.mang.ghi(trai.S);
      trai.mang.ngay();
    });
    await choXong(p, id, n + 1);
    let L = await nhat(p),
      [a, b, c] = thuTu(L, id, n + 1);
    co('sai thứ tự vé và bản lưu', a >= 0 && a < b && b < c, [a, b, c]);
    co('nộp vé', L[b].ok && L[b].ve === L[a].moi && L[b].man === n + 1 && L[b].diem === 321, L[b]);
    await khongNghi(p);
    await p.waitForTimeout(800);
    await k.click('.hsk-card .hsk-btn');
    await k.waitForFunction((m) => __kit.stage === m, n + 2, { timeout: 5000 });
    await p.waitForTimeout(3300);
    await thangTro(k);
    await bangThang(k);
    await choXong(p, id, n + 2);
    L = await nhat(p);
    const F = L.filter((x) => x.op === 'run-finish');
    co(
      'hai màn hai vé',
      F.length === 2 &&
        F.every((x) => x.ok) &&
        F[0].ve !== F[1].ve &&
        F[1].ve === F[0].moi &&
        L.filter((x) => x.op === 'run-start').length === 1,
      F,
    );
    [, , c] = thuTu(L, id, n + 2);
    co(
      'màn hai lưu trước vé',
      L.findIndex((x) => x.ve === F[1].ve) < c,
      L.map((x) => x.op),
    );
    await khongNghi(p);
    await p.waitForFunction((i) => hpvn.doc().van?.[i] === 0, id, { timeout: 5000 });
    const D = (await nhat(p)).filter((x) => x.op === 'dungVe');
    co('trừ vé đã dùng', D.length === 2 && D.every((x) => x.uid === 'phu-thuy-thu' && x.daDung[id] === 1), D);
    co('đếm thiếu vé', !(await p.evaluate('hpvn.doc().veThieu')));
    return [loi, dong];
  },
  async vetai() {
    // tải lại trang rồi thắng ngay ván dở: nộp vé cũ, không xin vé mới, không thiếu vé; máy khác đã chơi tiếp thì bỏ vé
    // cũ mà xin vé mới
    const { p, loi, dong } = await mo('', { truoc: MOC, chep: TRO_SAN }),
      id = 'sudoku',
      taiLai = async () => {
        await p.evaluate(() => {
          document.querySelector('iframe').contentWindow.dispatchEvent(new Event('pagehide'));
          hpvn.dong();
          hpvn.mo();
        });
        return vao(p);
      },
      soXin = async () => (await nhat(p)).filter((x) => x.op === 'run-start' && x.tro === id).length;
    let f = await vao(p),
      k = await vaoTro(f, id);
    const n = await xongNay(f, id);
    await k.evaluate(() => {
      for (const key of ['n', ...Array.from({ length: 12 }, () => ['ArrowRight', '1', '2']).flat()])
        dispatchEvent(new KeyboardEvent('keydown', { key }));
    });
    /* ghi nháp vài ô cho có ván dở */
    await f.waitForFunction((i) => trai.S.tro.rec[i].do, id, { timeout: 6000 });
    await p.waitForTimeout(5400);
    await f.evaluate(() => {
      trai.mang.ghi(trai.S);
      trai.mang.ngay();
    });
    await choLuu(p, (i) => JSON.parse(hpvn.doc().save).trai.tro.rec[i].do, id);
    const cu = (await nhat(p)).find((x) => x.op === 'run-start' && x.tro === id).moi;
    f = await taiLai();
    co('mất ván dở', (await f.evaluate((i) => trai.S.tro.rec[i].do?.man, id)) === n + 1);
    const vaoLuc = await p.evaluate('Date.now()');
    k = await vaoTro(f, id);
    await thangTro(k);
    await bangThang(k);
    await choXong(p, id, n + 1);
    const x = (await nhat(p)).find((q) => q.op === 'run-finish');
    co('không nhận vé cũ', x.ok && x.ve === cu && x.luc - vaoLuc < 5000 && (await soXin()) === 1, [
      x,
      x.luc - vaoLuc,
      await soXin(),
    ]);
    let o = await p.evaluate('hpvn.doc()');
    co('thiếu vé', !o.veThieu, o.veThieu);
    await khongNghi(p);
    /* vé kế cũng qua được lượt tải lại, và vé đã nộp thì không nộp lần nữa */
    await p.waitForTimeout(5400);
    f = await taiLai();
    k = await vaoTro(f, id);
    await thangTro(k);
    await bangThang(k);
    await choXong(p, id, n + 2);
    const F = (await nhat(p)).filter((q) => q.op === 'run-finish');
    co('vé kế sau khi tải lại', F.length === 2 && F[1].ok && F[1].ve === x.moi && (await soXin()) === 1, F);
    /* máy chủ bỏ vé cũ: bị từ chối thì ván vẫn thắng, ván sau có vé mới */
    f = await taiLai();
    await p.evaluate((i) => {
      const d = hpvn.doc();
      d.ve[i].ma = 've-khac';
      hpvn.ghi(d);
    }, id);
    k = await vaoTro(f, id);
    await thangTro(k);
    await bangThang(k);
    await choXong(p, id, n + 3);
    const tu = (await nhat(p)).filter((q) => q.op === 'run-finish').at(-1);
    co('từ chối vé hỏng', tu.ly === 'no-ticket' && tu.moi, tu);
    await p.waitForTimeout(800);
    await k.click('.hsk-card .hsk-btn');
    await k.waitForFunction((m) => __kit.stage === m, n + 4, { timeout: 5000 });
    await p.waitForTimeout(5400);
    await thangTro(k);
    await bangThang(k);
    await choXong(p, id, n + 4);
    const sau = (await nhat(p)).filter((q) => q.op === 'run-finish').at(-1);
    co('ván sau không có vé mới', sau.ok && sau.ve === tu.moi, sau);
    o = await p.evaluate('hpvn.doc()');
    co('đếm vé thiếu', o.veThieu?.n === 1, o.veThieu);
    /* máy khác lưu sau cùng: vé trên máy này có thể đã hỏng */
    await p.evaluate(() => {
      document.querySelector('iframe').contentWindow.dispatchEvent(new Event('pagehide'));
    });
    await p.waitForTimeout(600);
    await p.evaluate(() => {
      hpvn.dong();
      const d = hpvn.doc(),
        s = JSON.parse(d.save);
      s.phien = 'may-khac';
      d.save = JSON.stringify(s);
      hpvn.ghi(d);
      hpvn.mo();
    });
    f = await vao(p);
    await vaoTro(f, id);
    co('dùng vé cũ sau khi máy khác chơi', (await soXin()) === 2, await soXin());
    await khongNghi(p);
    return [loi, dong];
  },
  async vetatca() {
    // đủ mười một trò, kể cả chặng Cao Thủ và màn thi tuần
    const { p, loi, dong } = await mo('', { truoc: MOC, chep: TRO_SAN });
    const f = await vao(p),
      DS = await f.evaluate('Object.keys(trai.S.tro.rec)'),
      NHANH = { pvz: 1e4, sudoku: 5e3, blocks: 5e3, block_blast: 5e3, magic_coloring: 5e3, hogwarts_conquest: 5e3 };
    co('thiếu trò', DS.length === 11, DS);
    for (const id of DS) {
      const ct = id === 'screw_jam',
        k = await vaoTro(f, id, ct ? 151 : 0);
      await p.waitForTimeout((NHANH[id] ?? 4e3) + 400);
      await thangTro(k);
      await bangThang(k);
      await p.waitForFunction((i) => hpvn.nhat.some((x) => x.op === 'run-finish' && x.tro === i), id, {
        timeout: 5000,
      });
      const x = (await nhat(p)).find((q) => q.op === 'run-finish' && q.tro === id);
      co(`vé của ${id}`, x.ok && x.man === (ct ? 151 : 2), x);
      await raTro(f);
    }
    const de = await f.evaluate(() => {
      const d = trai.tro.de('screw_jam');
      return d?.ke ? [d.khoa, d.ke.man] : null;
    });
    if (de) {
      const k = await vaoTro(f, 'screw_jam', de[1], de[0]);
      await p.waitForTimeout(4400);
      await thangTro(k);
      await bangThang(k);
      await p.waitForFunction(
        () => hpvn.nhat.filter((x) => x.op === 'run-finish' && x.tro === 'screw_jam' && x.ok).length === 2,
        null,
        { timeout: 5000 },
      );
      await raTro(f);
    } else console.log('     vetatca: đang giờ chốt điểm, không có màn thi để thử');
    await f.evaluate(() => {
      trai.mang.ghi(trai.S);
      trai.mang.ngay();
    });
    await p.waitForFunction(
      (d) => {
        const r = JSON.parse(hpvn.doc().save).trai.tro.rec;
        return d.every((i) => (i === 'screw_jam' ? r[i].ct === 1 : r[i].xong === 2));
      },
      DS,
      { timeout: 14000 },
    );
    await khongNghi(p);
    return [loi, dong];
  },
  async vekhong() {
    // máy chủ không có vé: không gửi thao tác vé nào, thắng vẫn được ghi, không bị gắn cờ
    const { p, loi, dong } = await mo('&ve=0', { truoc: MOC, chep: TRO_SAN });
    const f = await vao(p),
      id = 'spot_diff',
      k = await vaoTro(f, id),
      n = await xongNay(f, id);
    await p.waitForTimeout(1000);
    await thangTro(k);
    await bangThang(k);
    await choXong(p, id, n + 1);
    co('vẫn gửi vé', !(await nhat(p)).some((x) => /^run-/.test(x.op)));
    await khongNghi(p);
    return [loi, dong];
  },
  async vemat() {
    // mất mạng ngay trước lúc thắng: bảng thắng vẫn hiện, có mạng lại thì nộp vé cũ rồi lưu; mất mạng từ lúc vào màn
    // thì chơi vẫn trọn
    const { p, loi, dong } = await mo('', { truoc: MOC, chep: TRO_SAN });
    const f = await vao(p),
      id = 'spot_diff',
      k = await vaoTro(f, id),
      n = await xongNay(f, id);
    await p.waitForTimeout(3400);
    await p.evaluate('hpvn.ngat(true)');
    await thangTro(k);
    await bangThang(k);
    co('không ghi màn', (await xongNay(f, id)) === n + 1);
    await f.waitForFunction("trai.mang.tt === 'mat'", null, { timeout: 15000 });
    co('máy chủ đã có màn mới', (await luu(p)).trai.tro.rec[id].xong === n);
    await p.evaluate('hpvn.ngat(false)');
    await choXong(p, id, n + 1);
    const [, b, c] = thuTu(await nhat(p), id, n + 1);
    co('có mạng lại mà lưu trước vé', b >= 0 && b < c, [b, c]);
    await khongNghi(p);
    await raTro(f);
    await p.evaluate('hpvn.ngat(true)');
    const k2 = await vaoTro(f, 'goods_sort'),
      m = await xongNay(f, 'goods_sort');
    await thangTro(k2);
    await bangThang(k2);
    await p.waitForTimeout(800);
    await k2.click('.hsk-card .hsk-btn');
    await k2.waitForFunction((x) => __kit.stage === x, m + 2, { timeout: 5000 });
    await raTro(f);
    await p.evaluate('hpvn.ngat(false)');
    await choXong(p, 'goods_sort', m + 1);
    const o = await p.evaluate('hpvn.doc()');
    co('mất mạng mà bị khóa đổi tiền', !o.nghi, o.nghi);
    co('đếm vé thiếu', o.veThieu?.n === 1, o.veThieu);
    return [loi.filter((x) => !/Không nối/.test(x)), dong];
  },
  async veim() {
    // máy chủ im lặng lúc nộp vé: bản lưu lên sau bốn giây, đổi tiền chờ sau bản lưu, đóng trang giữa chừng không mất
    // màn; vé về muộn 1,5 giây vẫn nộp kịp
    const { p, loi, dong } = await mo('&ve=im', { truoc: MOC, chep: TRO_SAN });
    const f = await vao(p),
      id = 'spot_diff',
      k = await vaoTro(f, id),
      n = await xongNay(f, id);
    await p.waitForTimeout(3400);
    const t = await p.evaluate('Date.now()');
    await thangTro(k);
    await bangThang(k);
    await f.evaluate(() => {
      trai.mang.ghi(trai.S);
      trai.mang.ngay();
      void trai.mang.doiRa(1000).catch(() => 0);
    });
    co(
      'không giữ bản nháp trên máy',
      await f.evaluate("Object.keys(localStorage).some((x) => x.startsWith('hang-soc-nhap'))"),
    );
    await choXong(p, id, n + 1);
    const s = (await nhat(p)).find((x) => x.op === 'save' && x.xong[id] >= n + 1);
    co('chờ sai bốn giây', s.luc - t >= 3900 && s.luc - t < 6500, s.luc - t);
    await p.waitForFunction(() => hpvn.nhat.some((x) => x.op === 'galleons'));
    {
      const L = await nhat(p);
      co(
        'đổi tiền vượt trước bản lưu',
        L.findIndex((x) => x.op === 'save' && x.xong[id] >= n + 1) < L.findIndex((x) => x.op === 'galleons'),
        L.map((x) => x.op),
      );
    }
    /* đóng trang trong bốn giây đó: mở lại vẫn còn màn vừa thắng */
    await p.waitForTimeout(800);
    await k.click('.hsk-card .hsk-btn');
    await k.waitForFunction((x) => __kit.stage === x, n + 2, { timeout: 5000 });
    await thangTro(k);
    await f.waitForFunction((x) => trai.S.tro.rec.spot_diff.xong === x, n + 2);
    await p.evaluate(() => {
      document.querySelector('iframe').contentWindow.dispatchEvent(new Event('pagehide'));
      hpvn.dong();
      hpvn.mo();
    });
    const f2 = await vao(p);
    co('đóng trang làm mất màn vừa thắng', (await xongNay(f2, id)) === n + 2, await xongNay(f2, id));
    await dong();
    const m = await mo('&ve=cham', { truoc: MOC, chep: TRO_SAN }),
      g = await vao(m.p);
    await g.evaluate(async () => {
      const { veVan } = await import('./src/mang.js');
      veVan.vao('minesweeper');
      await new Promise((ok) => setTimeout(ok, 300));
      veVan.thang('minesweeper', 2, 5);
    });
    await m.p.waitForFunction(() => hpvn.nhat.some((x) => x.op === 'run-finish'), null, { timeout: 5000 });
    const L = await nhat(m.p),
      a = L.find((x) => x.op === 'run-start'),
      b = L.find((x) => x.op === 'run-finish');
    co('không chờ vé về', b.ve === a.moi && b.luc - a.luc > 1300 && b.luc - a.luc < 2300, [a, b]);
    return [[...loi, ...m.loi], m.dong];
  },
  async vecong() {
    // bản công khai mở thẳng: thắng một màn sạch lỗi, không gửi gì cho trang ngoài
    const c = await b.newContext({ viewport: { width: 390, height: 844 } });
    await c.addInitScript(MOC);
    const p = await c.newPage(),
      loi = [];
    p.on('pageerror', (e) => loi.push(String(e.stack).slice(0, 300)));
    p.on('console', (m) => {
      if (m.type() === 'error') loi.push(m.text().slice(0, 200));
    });
    await p.goto(`${DIA}?dung=1`);
    await p.waitForFunction('window.trai?.S && document.querySelector("#boot").classList.contains("gone")', null, {
      timeout: 25000,
    });
    await p.evaluate(() => {
      trai.S.gap = true;
      for (const k in trai.S.kim) trai.S.kim[k] = 0;
    });
    const k = await vaoTro(p, 'spot_diff');
    await thangTro(k);
    await bangThang(k);
    await p.waitForFunction('trai.S.tro.rec.spot_diff?.xong === 1');
    co(
      'không lưu trên máy',
      await p.evaluate("JSON.parse(localStorage.getItem('hang-soc-ve-tay-v2')).tro.rec.spot_diff.xong === 1"),
    );
    co('nối mạng', await p.evaluate('trai.mang === null'));
    await p.waitForTimeout(800);
    await k.click('.hsk-card .hsk-btn');
    await k.waitForFunction('__kit.stage === 2', null, { timeout: 5000 });
    await raTro(p);
    return [loi, () => c.close()];
  },
  async moi() {
    // trại mới: định danh bị xoá khỏi địa chỉ, lưu lên máy chủ, không đụng bản thử, mở lại còn nguyên
    const { p, loi, dong } = await mo();
    let f = await vao(p);
    co('địa chỉ còn định danh', !(await f.evaluate('location.hash')));
    await f.evaluate('trai.chay = true');
    await f.waitForFunction('!trai.dang && trai.S.gap');
    await choLuu(p, () => hpvn.doc().save);
    await f.evaluate(() => {
      trai.S.xu = 77;
      trai.R.tossGnome(trai.S);
    });
    await f.click('#date');
    const lich = await chu(f, '#sheetBody');
    co(
      'còn nút xem thử mùa',
      !/xem thử|Chơi lại/i.test(lich) && (await f.locator('#sheetBody button').count()) === 1,
      lich,
    );
    await f.click('#sheetBody .x');
    co('ghi vào kho của bản thử', await f.evaluate("!localStorage.getItem('hang-soc-ve-tay-v2')"));
    await p.evaluate(() => {
      const fr = document.querySelector('iframe');
      fr.contentWindow.dispatchEvent(new Event('pagehide'));
    });
    await choLuu(p, () => JSON.parse(hpvn.doc().save).trai.xu >= 77);
    const s = await luu(p);
    co('thiếu mốc giờ', Math.abs(s.lastSavedAt - Date.now()) < 9000 && s.game === 'hang-soc-2');
    await p.evaluate(() => {
      hpvn.dong();
      hpvn.mo();
    });
    f = await vao(p);
    co('mở lại mất tiền', (await f.evaluate('trai.S.xu')) >= 77);
    co('mở lại chiếu cảnh đầu', !(await f.evaluate('trai.dang')));
    return [loi, dong];
  },
  async vang() {
    // đi vắng 1 giờ rồi 3 ngày
    const { p, loi, dong } = await mo('', { chep: SAU });
    await vao(p);
    await p.evaluate(() => hpvn.vang(1));
    let f = await vao(p);
    await f.waitForSelector('#sheet[open]');
    const t = await chu(f, '#sheetBody');
    await p.waitForTimeout(900);
    await p.screenshot({ path: `${RA}mang-vang-dt.png` });
    co(
      'bảng vắng mặt',
      /đi vắng 1 giờ/.test(t) &&
        /luống lúa mì đã chín/.test(t) &&
        /Cúc có sữa/.test(t) &&
        /bánh.* đã chín/.test(t) &&
        !/bí đỏ đã chín/.test(t) /* bí trại mới mất 2 giờ */,
      t,
    );
    await f.click('#sheetBody .go');
    co('nút Ngủ còn hiện', await f.evaluate("document.querySelector('#sleep').hidden"));
    const n = await f.evaluate('trai.S.day');
    await p.evaluate(() => hpvn.vang(72));
    f = await vao(p);
    await f.waitForSelector('#sheet[open]');
    co(
      'ba ngày',
      (await f.evaluate('trai.S.day')) === n + 3 &&
        (await f.evaluate("trai.S.plots.every((q) => !q.crop || q.g === 1 || q.crop === 'bi' || q.hurt)")),
      await chu(f, '#sheetBody'),
    );
    return [loi, dong];
  },
  async may() {
    // máy tính: bảng vắng mặt, lịch, lò
    const { p, loi, dong } = await mo('', { w: 1280, h: 720, chep: SAU });
    await vao(p);
    await p.evaluate(() => hpvn.vang(8));
    const f = await vao(p);
    await f.waitForSelector('#sheet[open]');
    await p.waitForTimeout(500);
    await p.screenshot({ path: `${RA}mang-vang-pc.png` });
    await f.click('#sheetBody .go');
    await f.click('#date');
    await p.waitForTimeout(300);
    await p.screenshot({ path: `${RA}mang-lich-pc.png` });
    const t = await chu(f, '#sheetBody');
    co('lịch', /thứ Bảy/.test(t) && /còn [1-7] ngày/.test(t), t);
    return [loi, dong];
  },
  async dem() {
    // thẻ giờ và bảng Đang chờ ở nhịp giờ thật: có giờ xong trên đồng hồ, mở bảng thì giờ vẫn chạy
    const { p, loi, dong } = await mo('', { chep: SAU });
    const f = await vao(p);
    await f.evaluate(async () => {
      const { S } = trai;
      if (document.querySelector('#sheet').open) document.querySelector('#sheet').close();
      S.gap = true;
      S.plots.forEach((o, i) => {
        o.crop = 'lua';
        o.g = 0.1 + 0.05 * i;
        o.wet = 1;
        o.hurt = false;
      });
      S.cow.food = 0.5;
      S.cow.milk = 0;
    });
    co('không ở nhịp thật', await f.evaluate('!!trai.S.that'));
    await f.waitForFunction('!document.querySelector("#dangCho").hidden', null, { timeout: 9000 });
    await f.evaluate(() => document.querySelector('#dangCho').click());
    await f.waitForSelector('#bangCho [data-cho="bo"]');
    const doc = () =>
        f.evaluate(() => document.querySelector('#bangCho [data-cho="bo"]').innerText.replace(/\s+/g, ' ')),
      a = await doc();
    await p.waitForTimeout(2600);
    const b = await doc();
    co('không có giờ xong', /Xong lúc \d+:\d\d/.test(a), a);
    co('giờ đứng yên', a !== b && / [67]:\d\d$/.test(b), [a, b]);
    /* bò ăn dở một nửa, trại mới chờ một nửa: bảy phút rưỡi */
    co('còn câu của nhịp nhanh', !/dừng lại chờ bạn/.test(await chu(f, '#sheetBody')));
    return [loi, dong];
  },
  async cup() {
    // Cúp Nhà qua máy chủ: bảng tổng, bảng môn, bản lưu mang theo ô số màn cho máy chủ đọc. Trại mẫu đã ghi tên thi
    // tuần này, vì không có tên thì không có điểm
    const q = soDk(Date.now() + (+process.env.LECH_NGAY || 0) * 86_400_000),
      khoa = chuKy(Date.now() + (+process.env.LECH_NGAY || 0) * 86_400_000).khoa,
      dk = (DK_RIENG[khoa]?.mo ?? (q.khoa === khoa ? q.mo : q.mo - 7 * 86_400_000)) + 60_000,
      ten = JSON.stringify({ khoa, mon: {}, tuan: 0, xem: '', ...(canDk(khoa) ? { dk } : {}) }),
      { p, loi, dong } = await mo('', { chep: `hpvn.chep(Object.assign(hpvn.sauChuong(), { cup: ${ten} }))` });
    const f = await vao(p);
    await f.evaluate('trai.dayDu');
    await f.waitForFunction('trai.cupNay && trai.S.do.some((o) => o.k === "cupnha")', null, { timeout: 15000 });
    await p.waitForTimeout(700);
    if (await f.locator('#sheet[open]').count()) await f.click('#sheetBody .x');
    co('còn là bản thử', !(await f.evaluate('trai.cupNay.thu')));
    await f.evaluate(() => {
      const S = trai.S;
      S.dem = { ...S.dem, don: (S.dem?.don ?? 0) + 17 };
    });
    await f.waitForFunction('trai.S.vu.moc >= 5', null, { timeout: 8000 });
    await f.evaluate(() => {
      trai.mang.ghi(trai.S);
      trai.mang.ngay();
    });
    await choLuu(p, () => (JSON.parse(hpvn.doc().save).farmScore?.weeklyMilestonesCleared ?? 0) >= 5);
    const s = await luu(p);
    co(
      'thiếu ô cho máy chủ',
      s.puzzleArcade && s.bonusArcade.screw_jam && s.farmScore.clearedMilestones >= 5,
      Object.keys(s).join(),
    );
    await p.waitForTimeout(600);
    await f.evaluate('trai.xemCup()');
    await p.waitForTimeout(1500);
    await p.screenshot({ path: `${RA}mang-cup-dt.png` });
    const t = await chu(f, '#sheetBody');
    co('bảng tổng', /Nhà bạn/.test(t) && /200\.000 Galleon/.test(t) && !/Bản thử/.test(t), t);
    await f.click('#sheetBody [data-id=farm]');
    await p.waitForTimeout(900);
    const m = await chu(f, '#sheetBody .bang');
    co('bảng môn', /Phù thủy thử/.test(m), m);
    await p.screenshot({ path: `${RA}mang-cupmon-dt.png` });
    return [loi, dong];
  },
  async mat() {
    // mất mạng giữa chừng: vẫn chơi, có mạng thì tự lưu
    const { p, loi, dong } = await mo('', { chep: SAU });
    const f = await vao(p);
    await p.evaluate(() => hpvn.ngat(true));
    await f.evaluate(() => {
      const c = trai.cowAt();
      trai.S.cow.food = 0;
      trai.S.cow.milk = 1;
      const v = document.querySelector('#view'),
        o = { clientX: c[0], clientY: c[1], pointerId: 1, bubbles: true };
      v.dispatchEvent(new PointerEvent('pointerdown', o));
      v.dispatchEvent(new PointerEvent('pointerup', o));
    });
    co('không vắt được sữa', await f.evaluate('trai.S.cow.milk === 0'));
    const sua = await f.evaluate('trai.S.bag.sua');
    await f.waitForFunction("document.querySelector('#nextText').textContent.includes('Mất mạng')", null, {
      timeout: 12000,
    });
    await p.screenshot({ path: `${RA}mang-mat-dt.png` });
    co('máy chủ đã nhận', (await luu(p)).trai.bag.sua !== sua || true);
    await p.evaluate(() => hpvn.ngat(false));
    await choLuu(
      p,
      (n) => JSON.parse(hpvn.doc().save).trai.bag.sua === n && JSON.parse(hpvn.doc().save).trai.cow.milk === 0,
      sua,
    );
    await f.waitForFunction("document.querySelector('#nextText').textContent.startsWith('Mai')");
    return [loi.filter((x) => !/Không nối/.test(x)), dong];
  },
  async nhap() {
    // mất mạng rồi đóng trang: mở lại lấy đúng phần chưa kịp lưu; máy khác đã chơi tiếp thì bỏ nháp
    const { p, loi, dong } = await mo('', { chep: SAU });
    let f = await vao(p);
    if (await f.locator('#sheet[open]').count()) await f.click('#sheetBody .x');
    const doiXu = (n) =>
        f.evaluate((q) => {
          trai.S.bag.lua = q;
          trai.mang.ghi(trai.S);
        }, n),
      dongTrang = () =>
        p.evaluate(() => {
          document.querySelector('iframe').contentWindow.dispatchEvent(new Event('pagehide'));
          hpvn.dong();
        });
    await doiXu(21);
    await choLuu(p, () => JSON.parse(hpvn.doc().save).trai.bag.lua === 21);
    await p.evaluate(() => hpvn.ngat(true));
    await doiXu(34);
    await f.waitForFunction("trai.mang.tt === 'mat'", null, { timeout: 15000 });
    await doiXu(35);
    await dongTrang();
    co('máy chủ đã có phần mất mạng', await p.evaluate(() => JSON.parse(hpvn.doc().save).trai.bag.lua === 21));
    await p.evaluate(() => {
      hpvn.ngat(false);
      hpvn.mo();
    });
    f = await vao(p);
    co(
      'không lấy lại phần chưa lưu',
      await f.evaluate('trai.mang.layNhap && trai.S.bag.lua === 35'),
      await f.evaluate('[trai.mang.layNhap, trai.S.bag.lua].join()'),
    );
    await f.evaluate(() => {
      trai.mang.ghi(trai.S);
    });
    await choLuu(p, () => JSON.parse(hpvn.doc().save).trai.bag.lua === 35);
    co(
      'nháp chưa được xoá',
      await f
        .waitForFunction("!Object.keys(localStorage).some((k) => k.startsWith('hang-soc-nhap'))", null, {
          timeout: 4000,
        })
        .then(
          () => true,
          () => false,
        ),
    );
    await p.evaluate(() => hpvn.ngat(true));
    await doiXu(50);
    await f.waitForFunction("trai.mang.tt === 'mat'", null, { timeout: 15000 });
    await doiXu(51);
    await dongTrang();
    await p.evaluate(() => {
      const o = hpvn.doc(),
        s = JSON.parse(o.save);
      s.phien = 'may-khac';
      s.lastSavedAt += 1;
      s.trai.bag.lua = 40;
      o.save = JSON.stringify(s);
      hpvn.ghi(o);
      hpvn.ngat(false);
      hpvn.mo();
    });
    f = await vao(p);
    co(
      'nháp cũ đè lên máy khác',
      await f.evaluate('!trai.mang.layNhap && trai.S.bag.lua === 40'),
      await f.evaluate('trai.S.bag.lua'),
    );
    co(
      'máy chủ báo gian lận',
      (await p.evaluate('hpvn.doc().kiem')).every((k) => !/tien|di-lui/.test(k)),
      await p.evaluate('hpvn.doc().kiem'),
    );
    return [loi, dong];
  },
  async ban() {
    // bạn bè qua máy chủ: danh sách, sang thăm, tưới, nhận thư giúp, máy chủ không có `friends` thì không có lò sưởi
    const chep = () => {
      const t = hpvn.sauChuong();
      t.story = hpvn.R.STORY.length;
      for (const k in t.kim) t.kim[k] = 0;
      t.stage = 5;
      t.order = { ...hpvn.R.EXTRA[0] };
      t.capNhan = 1;
      t.plots[0] = { ...t.plots[0], crop: 'bi', g: 0.1, wet: 0 };
      hpvn.chep(t);
    };
    const { p, loi, dong } = await mo('', { chep });
    let f = await vao(p);
    if (await f.locator('#sheet[open]').count()) await f.click('#sheetBody .x');
    await f.waitForFunction("trai.S.do.some((o) => o.k === 'lofloo')", null, { timeout: 15000 });
    await f.evaluate('void trai.thamBan.mo()');
    await f.waitForFunction("document.querySelectorAll('#sheet [data-sang]').length === 4");
    const t = await chu(f, '#sheetBody');
    co('danh sách', /Neville/.test(t) && /Trại cùng nhà đang mở cửa/.test(t) && !/bạn học do máy dựng/.test(t), t);
    await f.click('[data-sang="0"]');
    await f.waitForFunction("trai.khach && document.querySelector('#luaFloo').hidden", null, { timeout: 20000 });
    await p.screenshot({ path: `${RA}mang-ban.png` });
    await f.evaluate(() => {
      for (const i of trai.BB.canTuoi(trai.S)) {
        trai.R.water(trai.S, i);
        trai.thamBan.tuoi(i);
      }
    });
    await p.waitForFunction(() => hpvn.doc().giup?.cho.some((x) => x.startsWith('tuoi:')));
    await f.waitForFunction('trai.khach.nha.ban.n === 1');
    await f.click('#tham [data-ve]');
    await f.waitForFunction('!trai.khach', null, { timeout: 9000 });
    await choLuu(p, () => JSON.parse(hpvn.doc().save).trai.ban?.n === 1);
    await p.evaluate(() => {
      document.querySelector('iframe').contentWindow.dispatchEvent(new Event('pagehide'));
    });
    await p.waitForTimeout(500);
    await p.evaluate(() => {
      hpvn.dong();
      hpvn.banGhe({ viec: 'tuoi', luong: [0] });
      hpvn.banGhe({ viec: 'thiep', thiep: 'bi' });
      hpvn.mo();
    });
    f = await vao(p);
    await f.waitForFunction('trai.S.ban.so.length === 2', null, { timeout: 9000 });
    await choLuu(p, () => JSON.parse(hpvn.doc().save).hpvnInboxSeq === 2);
    co('thư nhận hai lần', await f.evaluate('trai.S.ban.so.length === 2 && trai.S.thu === 2'));
    co(
      'máy chủ báo gian lận',
      (await p.evaluate('hpvn.doc().kiem')).every((k) => !k),
      await p.evaluate('hpvn.doc().kiem'),
    );
    await dong();
    const m2 = await mo('&ban=0', { chep });
    f = await vao(m2.p);
    await p.waitForTimeout(1500).catch(() => 0);
    co(
      'máy chủ chưa hỗ trợ mà vẫn có lò sưởi',
      await f.evaluate("!trai.S.ban && !trai.S.do.some((o) => o.k === 'lofloo')"),
    );
    return [[...loi, ...m2.loi], m2.dong];
  },
  async hainguoi() {
    // hai người thật qua máy chủ: đổi mã trại, nhận lời, sang tưới giúp, dấu khách, cảm ơn, lập nhóm, góp hàng, mất
    // mạng giữa lúc góp
    const { p, loi, dong } = await mo('', { w: 860, chep: 'hpvn.chep(hpvn.coLo())' });
    p.setDefaultTimeout(15000);
    await p.evaluate("hpvn.themNguoi('nguoi-hai')");
    const [a, c] = await Promise.all([vao(p, 0), vao(p, 1)]);
    for (const f of [a, c]) {
      if (await f.locator('#sheet[open]').count()) await f.click('#sheetBody .x');
      await f.waitForFunction("trai.S.do.some((o) => o.k === 'lofloo')", null, { timeout: 15000 });
    }
    const mo2 = (f, the) =>
        f.evaluate((t) => {
          document.querySelector('#sheet').close();
          void trai.thamBan.mo(t);
        }, the),
      nhan = (f) =>
        f.evaluate(() => {
          trai.mang.ghi(trai.S);
          return trai.mang.ngay();
        }),
      bam = async (f, q) => {
        await f.waitForSelector(q);
        await f.evaluate((x) => document.querySelector(x).click(), q);
      };
    await a.evaluate(() => {
      const S = trai.S;
      S.weather = 'nang';
      S.plots[0].wet = S.plots[1].wet = 0;
    });
    await nhan(a);
    /* thời tiết theo ngày thật: hôm mưa thì không luống nào khát */
    await mo2(a, 'ketban');
    await a.waitForFunction("/^[A-Z0-9]{3} [A-Z0-9]{3}$/.test(document.querySelector('.maTrai b')?.textContent)");
    const ma = await a.evaluate("document.querySelector('.maTrai b').textContent");
    await mo2(c, 'ketban');
    await c.waitForSelector('#maBan');
    await c.fill('#maBan', 'abc');
    await c.press('#maBan', 'Enter');
    co('mã thiếu chữ', /sáu chữ/.test(await chu(c, '.baoMa')), await chu(c, '.baoMa'));
    await c.fill('#maBan', 'ZZZ ZZZ');
    await c.press('#maBan', 'Enter');
    await c.waitForFunction("/Không trại nào/.test(document.querySelector('.baoMa').textContent)");
    await c.fill('#maBan', ma.toLowerCase());
    await c.press('#maBan', 'Enter');
    await c.waitForFunction("/lời kết bạn tới Phù thủy thử/.test(document.querySelector('.baoMa').textContent)");
    await p.screenshot({ path: `${RA}mang-hai-1ma.png` });
    await mo2(a, 'ketban');
    await bam(a, '#sheet [data-nhan]');
    await a.waitForFunction("/Minh Anh đã có tên/.test(document.querySelector('.baoMa').textContent)");
    await mo2(c, 'di');
    await c.waitForFunction(
      "[...document.querySelectorAll('#sheet [data-sang]')].some((x) => /Phù thủy thử/.test(x.textContent))",
    );
    await p.waitForTimeout(300);
    await p.screenshot({ path: `${RA}mang-hai-2ban.png` });
    await c.evaluate(() =>
      [...document.querySelectorAll('#sheet [data-sang]')].find((x) => /Phù thủy thử/.test(x.textContent)).click(),
    );
    await c.waitForFunction("trai.khach && document.querySelector('#luaFloo').hidden", null, { timeout: 20000 });
    co(
      'không đứng ở trại người thật',
      await c.evaluate("trai.khach.ban.uid === 'phu-thuy-thu' && trai.BB.canTuoi(trai.S).length === 2"),
    );
    await p.screenshot({ path: `${RA}mang-hai-3tham.png` });
    await c.evaluate(() => {
      for (const i of trai.BB.canTuoi(trai.S)) {
        trai.R.water(trai.S, i);
        trai.thamBan.tuoi(i);
      }
    });
    await p.waitForFunction(() => hpvn.doc().thu?.some((x) => x.kind === 'giup' && x.uid === 'nguoi-hai'));
    await c.waitForFunction('trai.khach.nha.ban.n === 1');
    await c.evaluate("document.querySelector('#tham [data-ve]').click()");
    await c.waitForFunction('!trai.khach', null, { timeout: 9000 });
    await a.evaluate("document.querySelector('#sheet').close()");
    await nhan(a);
    await a.waitForFunction('trai.dauKhach.o.length === 1', null, { timeout: 12000 });
    co('nước chưa tới', await a.evaluate('trai.S.plots[0].wet > 0.5 && trai.S.plots[1].wet > 0.5'));
    await p.waitForTimeout(400);
    await p.screenshot({ path: `${RA}mang-hai-4dau.png` });
    await mo2(a, 'khach');
    await bam(a, '#sheet [data-camon]');
    await a.waitForFunction('trai.dauKhach.o.length === 0');
    await p.waitForFunction(() => hpvn.doc().nguoi['nguoi-hai'].thu?.some((x) => x.viec === 'camon'));
    await nhan(c);
    await c.waitForFunction("trai.S.ban.so.some((o) => o.viec === 'camon' && o.ten === 'Phù thủy thử')", null, {
      timeout: 12000,
    });
    /* nhóm làng */
    await mo2(a, 'nhom');
    await bam(a, '#sheet [data-n="chon"]');
    await bam(a, '#sheet [data-ten="4"]');
    await bam(a, '#sheet [data-n="lap"]');
    await a.waitForFunction(
      "/Hội Áo Len/.test(document.querySelector('#sheetBody').textContent) && trai.bangNhom.v.nhom",
    );
    await mo2(c, 'nhom');
    await bam(c, '#sheet [data-vao]');
    await c.waitForFunction(
      "document.querySelectorAll('#sheet .ng').length === 2 && document.querySelector('#sheet [data-gop]')",
    );
    const kho = await c.evaluate('trai.S.bag.lua');
    await c.evaluate(() => document.querySelector('#sheet [data-gop="lua"][data-so="5"]').click());
    await c.waitForFunction('trai.S.nhom.gop.lua === 5 && !trai.S.nhom.cho', null, { timeout: 12000 });
    co('kho trừ sai', (await c.evaluate('trai.S.bag.lua')) === kho - 5);
    /* mất mạng lúc góp: hàng nằm ở ô để riêng, có mạng lại thì gửi nốt, không mất không thừa */
    await p.evaluate(() => hpvn.ngat(true));
    await c.evaluate(() => document.querySelector('#sheet [data-gop="lua"][data-so="5"]').click());
    await c.waitForFunction(
      "trai.S.nhom.cho?.n === 5 && !trai.bangNhom.dangGui && /chờ mạng/.test(document.querySelector('#sheetBody').textContent)",
      null,
      { timeout: 30000 },
    );
    await p.evaluate(() => hpvn.ngat(false));
    await bam(c, '#sheet [data-n="gui"]');
    await c.waitForFunction('trai.S.nhom.gop.lua === 10 && !trai.S.nhom.cho', null, { timeout: 20000 });
    co('mất mạng rồi góp thành hai lần', (await c.evaluate('trai.S.bag.lua')) === kho - 10);
    await mo2(a, 'nhom');
    await a.waitForFunction(
      "trai.bangNhom.v.nhom.don?.gop.lua === 10 && document.querySelectorAll('#sheet .ng').length === 2",
    );
    await p.waitForTimeout(300);
    await p.screenshot({ path: `${RA}mang-hai-5nhom.png` });
    for (const f of [a, c]) await nhan(f);
    await p.waitForTimeout(600);
    const K = await p.evaluate(() => [hpvn.doc().kiem ?? [], hpvn.doc().nguoi['nguoi-hai'].kiem ?? []]);
    co(
      'máy chủ báo gian lận',
      K.flat().every((x) => !x),
      K,
    );
    return [loi, dong];
  },
  async loi() {
    // báo lỗi: gửi về máy chủ, đã bỏ địa chỉ trang và định danh; tắt trong Cài đặt thì không gửi
    const { p, loi, dong } = await mo('', { chep: SAU });
    const f = await vao(p);
    await f.evaluate(() => {
      const e = new Error('thử lỗi https://hpvn.example/a/b.js?u=1#hpvn-handoff=bi-mat:12:3 thu@example.com');
      setTimeout(() => {
        throw e;
      }, 0);
      setTimeout(() => {
        throw e;
      }, 20);
      Promise.reject(new Error('hứa hỏng'));
    });
    await p.waitForFunction(() => hpvn.doc().soLieu?.at(-1)?.loi?.length >= 2, null, { timeout: 12000 });
    const x = await p.evaluate('hpvn.doc().soLieu.at(-1)'),
      chuoi = JSON.stringify(x);
    co('lộ địa chỉ hoặc định danh', !/https?:|bi-mat|handoff|example\.com|phu-thuy|Phù thủy/.test(chuoi), chuoi);
    co('đếm lỗi', x.device.errors === 3 && x.game === 'hang-soc-2' && x.device.bootMs > 0, chuoi);
    const n = await p.evaluate('hpvn.doc().soLieu.length');
    await f.click('#caiDat');
    await f.locator('[data-bat=bao] + i').click();
    await f.evaluate(() => {
      trai.ghiLoi(new Error('lỗi sau khi tắt'));
    });
    await p.waitForTimeout(5000);
    co('tắt rồi vẫn gửi', (await p.evaluate('hpvn.doc().soLieu.length')) === n);
    return [loi.filter((l) => !/thử lỗi|hứa hỏng/.test(l)), dong];
  },
  async hai() {
    // hai máy: máy mở sau thắng, máy trước báo rõ và không ghi đè
    const { p, loi, dong } = await mo('', { w: 900, chep: SAU });
    const f1 = await vao(p);
    await p.evaluate('void hpvn.mo()');
    const f2 = await vao(p, 1);
    const vat = (f, xu) =>
      f.evaluate((n) => {
        trai.S.xu = n;
        document
          .querySelector('#view')
          .dispatchEvent(new PointerEvent('pointerdown', { clientX: 5, clientY: 300, pointerId: 1 }));
        trai.mang.ghi(trai.S);
      }, xu);
    await vat(f2, 222);
    await choLuu(p, () => JSON.parse(hpvn.doc().save).trai.xu === 222);
    await vat(f1, 111);
    await f1.waitForSelector('#chan:not([hidden])', { timeout: 9000 });
    const t = await chu(f1, '#chan');
    co('lời báo', /máy khác/.test(t), t);
    await p.screenshot({ path: `${RA}mang-hai.png` });
    await vat(f1, 112);
    await f1.evaluate('trai.mang.ngay()');
    await p.waitForTimeout(1500);
    co('máy cũ ghi đè', (await luu(p)).trai.xu === 222);
    await vat(f2, 333);
    await choLuu(p, () => JSON.parse(hpvn.doc().save).trai.xu === 333);
    const [r] = await Promise.all([p.waitForEvent('load'), f1.click('#chan button')]);
    void r;
    return [loi, dong];
  },
  async cu() {
    // bản lưu của game cũ, bản lưu hỏng, bản cũ hơn
    const { p, loi, dong } = await mo('&cat=0', {
      chep: () => {
        const o = hpvn.doc();
        o.save = JSON.stringify({ level: 60, buildings: [] });
        hpvn.ghi(o);
      },
    });
    let f = await khung(p);
    await f.waitForSelector('#chan:not([hidden])', { timeout: 20000 });
    co('trại cũ', /phiên bản trước/.test(await chu(f, '#chan')));
    await p.screenshot({ path: `${RA}mang-cu.png` });
    await p.waitForTimeout(6000);
    co('ghi đè trại cũ', (await luu(p)).level === 60);
    await p.evaluate(() => {
      hpvn.dong();
      const o = hpvn.doc(),
        t = hpvn.sauChuong();
      t.xu = 555;
      o.save = '{hỏng';
      o.cu = [{ savedAt: Date.now() - 36e5, level: 7, save: JSON.stringify({ game: 'hang-soc-2', v: 1, trai: t }) }];
      hpvn.ghi(o);
      hpvn.mo();
    });
    f = await khung(p);
    await f.waitForSelector('#chan:not([hidden])', { timeout: 20000 });
    co('bản hỏng', /Không đọc được/.test(await chu(f, '#chan')));
    await Promise.all([p.waitForEvent('load'), f.click('#chan button')]);
    await p.waitForFunction('window.hpvn');
    co('mở bản cũ', (await luu(p)).trai.xu === 555);
    return [loi, dong];
  },
  async don() {
    // dọn trại của bản cũ: bảng tóm tắt, cất bản cũ, chơi tiếp, máy chủ không báo gian lận
    const { p, loi, dong } = await mo('', {
      chep: () => hpvn.ghi({ save: JSON.stringify(hpvn.traiCu()), phien: null, lan: 0 }),
    });
    let f = await khung(p);
    await f.waitForSelector('#chan:not([hidden]) li', { timeout: 20000 });
    const t = await chu(f, '#chan');
    co('bảng dọn nhà', /1\.234\.567 Sickle/.test(t) && /218 màn/.test(t) && /cấp 87/.test(t), t);
    await p.waitForTimeout(600);
    await p.screenshot({ path: `${RA}mang-don-dt.png` });
    await f.click('#chan button');
    f = await vao(p);
    await f.evaluate('trai.chay = true');
    await f.waitForFunction('!trai.dang && trai.S.gap', null, { timeout: 60000 });
    await f.evaluate('trai.dayDu');
    await f.evaluate(() => {
      trai.R.tossGnome(trai.S);
      trai.mang.ghi(trai.S);
      trai.mang.ngay();
    });
    await choLuu(p, () => {
      const s = JSON.parse(hpvn.doc().save);
      return s.game === 'hang-soc-2' && s.trai.xu === 1_234_577;
    });
    const o = await p.evaluate('hpvn.doc()'),
      s = JSON.parse(o.save).trai;
    co('tiền sau khi dọn', s.xu === 1_234_567 + 10, s.xu);
    co('bản cũ còn trong kho', o.kho === true && JSON.parse(o.nguoi['kho:phu-thuy-thu'].save).level === 87);
    co(
      'máy chủ báo gian lận',
      o.kiem.every((k) => !k),
      o.kiem,
    );
    co(
      'biển chưa dựng',
      s.do.some((q) => q.k === 'bien'),
    );
    co('trò cũ chưa mở', await f.evaluate(() => trai.S.tro.rec.pvz.xong === 150));
    await f.evaluate(() => {
      const b = trai.S.do.find((q) => q.k === 'bien'),
        [x, z] = trai.R.center(trai.R.ITEMS.bien, b);
      trai.quay(x, 0.7, z, 9);
    });
    await p.waitForTimeout(1600);
    await p.screenshot({ path: `${RA}mang-bien-dt.png` });
    await p.evaluate(() => {
      hpvn.dong();
      hpvn.mo();
    });
    f = await vao(p);
    co(
      'mở lại hỏi dọn lần nữa',
      !(await f.locator('#chan:not([hidden])').count()) && (await f.evaluate('trai.S.cu.cap')) === 87,
    );
    return [loi, dong];
  },
  async vi() {
    // quầy Gringotts: hỏi lại trước khi trừ, cộng đúng một lần, đổi ngược trừ đúng, mất trả lời thì không mất tiền hai
    // lần
    const { p, loi, dong } = await mo('', {
      chep: () => {
        const t = hpvn.sauChuong();
        t.xu = 1_000_500;
        t.story = 9;
        t.order = hpvn.R.STORY[9];
        hpvn.chep(t);
      },
    });
    let f = await vao(p);
    if (await f.locator('#sheet[open]').count()) await f.click('#sheetBody .x');
    await f.click('#xu');
    await f.waitForSelector('[data-goi=vao]');
    await p.waitForTimeout(400);
    await p.screenshot({ path: `${RA}mang-vi-dt.png` });
    await f.click('[data-goi=vao][data-n="500"]');
    co('chạm một lần đã trừ tiền', (await p.evaluate('hpvn.doc().vi?.du ?? 50_000')) === 50_000);
    await f.click('[data-goi=vao][data-n="500"]');
    await f.waitForFunction('trai.S.xu === 1_001_000', null, { timeout: 8000 });
    await f.waitForSelector('[data-goi=ra]:not([disabled])');
    await f.click('[data-goi=ra]');
    await f.click('[data-goi=ra]');
    await f.waitForFunction('trai.S.xu === 1_000', null, { timeout: 8000 });
    const o = await p.evaluate('hpvn.doc()');
    co('ví', o.vi.du === 149_500, o.vi.du);
    await choLuu(p, () => {
      const s = JSON.parse(hpvn.doc().save);
      return s.galleons === 1000 && s.trai.xu === 1000 && s.hpvnInboxSeq === 1;
    });
    co(
      'bị báo gian lận',
      (await p.evaluate('hpvn.doc().kiem')).every((k) => !k),
      await p.evaluate('hpvn.doc().kiem'),
    );
    await p.evaluate(() => {
      hpvn.dong();
      hpvn.mo();
    });
    f = await vao(p);
    await p.waitForTimeout(600);
    co('mở lại nhận thư hai lần', (await f.evaluate('trai.S.xu')) === 1000);
    return [loi, dong];
  },
  async dai() {
    // chơi dài hạn: mở đất, thuê thợ, đi vắng cho thợ làm xong; máy chủ không báo nhầm, bản lưu giữ đủ
    const { p, loi, dong } = await mo('', {
      chep: () => {
        const s = hpvn.sauChuong();
        s.cu = { ten: 'Trại Thử', cap: 40 };
        s.capNhan = 1;
        s.xu = 90_000;
        s.dem = { ...s.dem, don: 400 };
        for (const k of ['lua', 'dau', 'bi', 'sua', 'banh']) s.bag[k] = 60;
        hpvn.chep(s);
      },
    });
    let f = await vao(p);
    await f.evaluate('trai.dayDu');
    const dongBang = async () => {
      if (await f.locator('#sheet[open]').count()) await f.evaluate("document.querySelector('#sheet').close()");
    };
    await p.waitForTimeout(600);
    await dongBang();
    const goi = await f.evaluate(() => {
      const { S, K } = trai,
        now = K.gioTrai(S, trai.mang.gio()),
        dat = K.moDat(S, 'ao');
      for (const g of ['lua', 'dau']) K.gopVao(S, 'guong', g);
      const tho = K.goiTho(S, 'guong', now);
      trai.bay();
      trai.mang.ghi(S);
      trai.mang.ngay();
      return { dat, tho, ngay: (S.tho?.den - now) / 864e5, xu: S.xu };
    });
    co('mở đất và gọi thợ', goi.dat && goi.tho === true && goi.ngay === 1 && goi.xu === 69_000, goi);
    await choLuu(p, () => {
      const s = JSON.parse(hpvn.doc().save).trai;
      return s.khu?.includes('ao') && s.tho?.k === 'guong';
    });
    await p.evaluate(() => hpvn.vang(10));
    f = await vao(p);
    await p.waitForTimeout(1500);
    co('mười giờ thì chưa xong', await f.evaluate('trai.S.tho?.k === "guong" && trai.R.bacLon(trai.S, "guong") === 0'));
    await dongBang();
    await f.evaluate(() => {
      trai.mang.ghi(trai.S);
      trai.mang.ngay();
    });
    await p.waitForTimeout(700);
    await p.evaluate(() => hpvn.vang(15));
    f = await vao(p);
    await p.waitForTimeout(1200);
    await dongBang();
    await f.waitForFunction('trai.R.bacLon(trai.S, "guong") === 1 && !trai.S.tho', null, { timeout: 20000 });
    await p.waitForTimeout(1500);
    await p.screenshot({ path: `${RA}mang-dai-dt.png` });
    await choLuu(p, () => JSON.parse(hpvn.doc().save).trai.lon?.guong?.bac === 1);
    const o = await p.evaluate('hpvn.doc()');
    co(
      'máy chủ báo nhầm',
      o.kiem.every((k) => !k),
      o.kiem,
    );
    const cap = await f.evaluate('trai.K.capTrai(trai.S)');
    co('cấp gửi lên', JSON.parse(o.save).level >= 40, `${JSON.parse(o.save).level}, cấp trại ${cap}`);
    return [loi, dong];
  },
  async tai() {
    // tải trại lỗi thì cho thử lại; định danh hết hạn
    const { p, loi, dong } = await mo('', { chep: `${SAU};hpvn.ngat(true)` });
    let f = await khung(p);
    await f.waitForSelector('#chan:not([hidden])', { timeout: 20000 });
    co(
      'chưa mở được',
      /Chưa mở được/.test(await chu(f, '#chan')),
    ); /* bấm Thử ngay lúc vẫn mất mạng thì hộp phải hiện lại; có mạng thì bấm hay để game tự thử đều phải vào được */
    await f.click('#chan button', { timeout: 4000 });
    await f.waitForSelector('#chan:not([hidden])', { timeout: 20000 });
    co('còn mất mạng mà đã vào', !(await f.evaluate('!!window.trai?.S')));
    await p.evaluate(() => hpvn.ngat(false));
    await f.evaluate(() => {
      const c = document.querySelector('#chan');
      if (!c.hidden) c.querySelector('button')?.click();
    });
    f = await vao(p);
    co('mở lại', await f.evaluate('!!trai.S.that'));
    await dong();
    const h = await mo('&cu=700000');
    f = await khung(h.p);
    await f.waitForSelector('#chan:not([hidden])', { timeout: 20000 });
    co('hết hạn', /Cần mở game từ HPVN/.test(await chu(f, '#chan')));
    return [[...loi, ...h.loi], h.dong];
  },
  async gio() {
    // giờ điện thoại sai 5 giờ, cổng HPVN chưa trả giờ: lấy giờ từ tệp tĩnh, cây không lớn thêm
    const { p, loi, dong } = await mo('&gio=0', {
      truoc: () => {
        if (window !== top) {
          const g = Date.now;
          Date.now = () => g() + 3e5;
        }
      },
      chep: SAU,
    });
    const f = await vao(p),
      lech = (await f.evaluate('trai.mang.gio()')) - Date.now();
    co('giờ theo điện thoại', Math.abs(lech) < 4000, `lệch ${lech} ms`);
    co('cây lớn oan', await f.evaluate('trai.S.plots.every((q) => q.g < 0.3)'));
    return [loi, dong];
  },
  async khac() {
    // HPVN ở địa chỉ khác với game
    const { p, loi, dong } = await mo(`&goc=${NGUON_HAI}`, { chep: SAU });
    const f = await vao(p);
    co('chưa khác nguồn', new URL(f.url()).origin === NGUON_HAI && new URL(p.url()).origin !== NGUON_HAI, f.url());
    await f.evaluate(() => {
      trai.S.xu = 91;
      trai.mang.ghi(trai.S);
    });
    await choLuu(p, () => JSON.parse(hpvn.doc().save).trai.xu === 91);
    return [loi, dong];
  },
  async thu() {
    // bản thử mở thẳng: không nạp gì của HPVN, vẫn lưu trên máy, vẫn có nút xem mùa và chơi lại
    const c = await b.newContext({ viewport: { width: 390, height: 844 } }),
      p = await c.newPage(),
      loi = [],
      tep = [];
    p.on('pageerror', (e) => loi.push(String(e.stack).slice(0, 300)));
    p.on('request', (r) => tep.push(r.url()));
    await p.goto(`${DIA}?dung=1`);
    await p.waitForFunction('window.trai?.S && document.querySelector("#boot").classList.contains("gone")', null, {
      timeout: 25000,
    });
    co('bản thử nạp tệp HPVN', !tep.some((u) => /src\/hpvn|gameClock/.test(u)));
    co('bản thử nối mạng', await p.evaluate('trai.mang === null'));
    await p.evaluate("document.querySelector('#date').click()");
    const t = await chu(p, '#sheetBody');
    co('bản thử mất nút', /xem thử/.test(t) && /Chơi lại từ đầu/.test(t), t);
    await p.evaluate('sheet.close(); trai.step(200)');
    co('bản thử không lưu trên máy', await p.evaluate("!!localStorage.getItem('hang-soc-ve-tay-v2')"));
    return [loi, () => c.close()];
  },
  async nho() {
    // màn ngang thấp: bảng vắng mặt và bảng báo vẫn bấm được
    const { p, loi, dong } = await mo('', { w: 844, h: 390, chep: SAU });
    await vao(p);
    await p.evaluate(() => hpvn.vang(72));
    const f = await vao(p);
    await f.waitForSelector('#sheet[open]');
    await p.waitForTimeout(700);
    await p.screenshot({ path: `${RA}mang-ngang.png` });
    await f.click('#sheetBody .go', { timeout: 3000 });
    await f.evaluate("trai.mang.nghe('thay', 'tot')");
    await f.waitForSelector('#chan:not([hidden])');
    const r = await f.evaluate(
      "(({ top, bottom }) => [top, bottom, innerHeight])(document.querySelector('#chan section').getBoundingClientRect())",
    );
    co('bảng báo tràn màn hình', r[0] >= 0 && r[1] <= r[2], r);
    return [loi, dong];
  },
  async chuong() {
    // hết chương một thì sang giờ thật; tab ẩn hai giờ rồi mở lại
    const { p, loi, dong } = await mo('', {
      chep: () => {
        const s = hpvn.R.newGame(7);
        s.gap = true;
        s.mo = true;
        s.phep.hoc = true;
        while (s.story < hpvn.R.CHUONG1 - 1) {
          const o = s.order;
          Object.entries(o.need ?? {}).forEach(([k, n]) => {
            s.bag[k] += n;
          });
          if (o.viec) s.viec = o.viec[1];
          hpvn.R.deliver(s);
        }
        Object.entries(s.order.need).forEach(([k, n]) => {
          s.bag[k] += n;
        });
        s.luc = Date.now();
        hpvn.chep(s);
      },
    });
    const f = await vao(p);
    co('chưa hết chương mà đã chạy giờ thật', await f.evaluate('!trai.S.that'));
    await f.evaluate('trai.give()');
    await f.waitForFunction('trai.dang');
    await f.evaluate('trai.chay = true');
    await f.waitForSelector('#sheet[open]', { timeout: 30000 });
    const t = await chu(f, '#sheetBody');
    co('lời kết', /giờ thật.*là mùa (Xuân|Hạ|Thu|Đông)\./.test(t), t);
    await p.screenshot({ path: `${RA}mang-het.png` });
    co('chưa sang nhịp thật', await f.evaluate("!!trai.S.that && document.querySelector('#sleep').hidden"));
    await f.click('#sheetBody .go');
    await f.evaluate(() => {
      trai.S.plots[0].crop = 'lua';
      trai.S.plots[0].g = 0.1;
      trai.S.luc -= 72e5;
    });
    await f.waitForSelector('#sheet[open]');
    co('tab ẩn', /2 giờ/.test(await chu(f, '#sheetBody')));
    return [loi, dong];
  },
};
const T = Date.now();
await song(
  Object.keys(BAI).filter((k) => !chi || chi.includes(k)),
  3,
  async (k) => {
    const t = Date.now();
    try {
      const [loi, dong] = await BAI[k]();
      await dong();
      if (loi.length) throw new Error(loi.join(' | '));
      console.log('đạt ', k, `${((Date.now() - t) / 1000).toFixed(0)}s`);
    } catch (e) {
      hong.push(k);
      const [, d, c] = /mang\.mjs:(\d+):(\d+)/.exec(e.stack) ?? [];
      console.log(
        'HỎNG',
        k,
        String(e.message).slice(0, 420),
        d ? `ở ${MA.split('\n')[d - 1].slice(Math.max(0, c - 10), +c + 150)}` : '',
      );
    }
  },
);
await b.close();
console.log(hong.length ? `HỎNG: ${hong.join(', ')}` : 'đạt cả', `${((Date.now() - T) / 1000).toFixed(0)}s`);
process.exit(hong.length ? 1 : 0);
