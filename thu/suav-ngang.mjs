// node suav-ngang.mjs [do|thang|do,thang] [trò,...] : cả mười một trò khi điện thoại nằm ngang, vào từ trại đúng đường
// người chơi đi.
// do: bàn chơi nằm trọn trong khung, không bị nút nào che, nút không bị cắt và cao ít nhất 40, vật phải chạm đủ to,
// không có gì tràn ra ngoài. thang: chạm bằng ngón tay, chơi thật màn 1 tới bảng thắng ở ba trò Vườn Thủ, Số Học, Gỡ
// Ấn.
// CHUP=1 thì chụp thêm mỗi trò một tấm vào thư mục RA (cả màn dọc 390×844).
import { moGame, moTrinhDuyet, RA, song } from './trinhduyet.mjs';
import { DS, TRO } from '../src/luattro.js';
const phan = (process.argv[2] ?? 'do,thang').split(','),
  loc = process.argv[3]?.split(','),
  CHUP = !!process.env.CHUP,
  b = await moTrinhDuyet(),
  hong = [];
const NUT = 40; // chiều cao nhỏ nhất của nút, điểm ảnh; bề ngang thì ít nhất 30 (tám ô màu của Kính Màu rộng 32, cao 54, vốn đã dùng tốt)
/* Vật phải chạm: [bề ngang, bề cao] nhỏ nhất. Ô số và ô sân không nhỏ hơn mức điện thoại nhỏ màn dọc 320×568 đang
   có. */
const NGUONG = { 'so-hoc': [32, 32], 'vuon-thu': [60, 30], 'go-an': [24, 24] };
const BAN = {
  'go-an': '#screwCanvas',
  'chiem-thanh': '#hcCanvas',
  'kham-ngoc': '#boardFrame',
  'vuon-thu': '#ve',
  'soi-tranh': '#san canvas',
  'so-hoc': '#so',
  'sinh-vat': '#paBoardCanvas',
  'kinh-mau': '#ve',
  'xep-ke': '#ban',
  'do-min': '#ban',
  'ban-ca': '#ho',
};
/** Từ trại bấm đồng hồ, chọn trò, bấm Vào chơi. */
async function vao(tep, w, h, man = 1) {
  const id = DS.find((k) => TRO[k].tep === tep),
    g = await moGame(b, { w, h, cham: true, q: '?canh=0' }),
    p = g.page;
  p.setDefaultTimeout(20000);
  await p.evaluate(
    ({ id, man }) => {
      const s = trai.S;
      s.gap = true;
      s.mo = true;
      for (const k in s.kim) s.kim[k] = 0;
      s.cuoi = { b: 1, tu: 1, gop: {} };
      s.story = 16;
      s.stats.harvests = 9;
      trai.applyStage?.(false);
      if (man > 1) (s.tro.rec[id] ??= { xong: 0, diem: 0, chuoi: 1 }).xong = man - 1;
    },
    { id, man },
  );
  await p.click('#kimBtn');
  await p.click(`#sheet [data-id="${id}"]`);
  await p.click('#sheet .go');
  await p.waitForSelector('#tro.xong');
  await p.waitForTimeout(1600);
  const f = p.frames().find((x) => x.url().includes(`tro/${tep}`)),
    khung = await (await f.frameElement()).boundingBox();
  return { ...g, p, f, khung, cham: async (x, y) => p.touchscreen.tap(khung.x + x, khung.y + y) };
}
/** Đo trong khung trò. Trả về danh sách chỗ hỏng và các số đo. */
const doTro = (f, tep) =>
  f.evaluate(
    ({ tep, ban, NUT, NG }) => {
      const W = innerWidth,
        H = innerHeight,
        loi = [],
        so = {},
        lam = (v) => Math.round(v * 10) / 10,
        trong = (r) => r.left >= -0.6 && r.top >= -0.6 && r.right <= W + 0.6 && r.bottom <= H + 0.6,
        ta = (r) => `${lam(r.left)},${lam(r.top)} tới ${lam(r.right)},${lam(r.bottom)} trong ${W}×${H}`;
      const B = [...document.querySelectorAll(ban)];
      if (!B.length) loi.push('không thấy bàn chơi');
      for (const e of B) {
        const r = e.getBoundingClientRect();
        if (!trong(r)) loi.push(`bàn bị cắt: ${ta(r)}`);
        so.ban = `${lam(r.width)}×${lam(r.height)}`;
        if (e.tagName === 'CANVAS') {
          const k = e.width / r.width / (e.height / r.height);
          if (Math.abs(k - 1) > 0.03) loi.push(`hình trên bàn bị ép, lệch ${lam((k - 1) * 100)}%`);
        }
      }
      const nut = [...document.querySelectorAll('button')].filter(
        (e) =>
          !e.closest('.hsk-card, .hsk-bar, #ban') &&
          e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) &&
          e.getBoundingClientRect().width > 0,
      );
      so.nut = nut.length;
      so.thap = 999;
      for (const e of nut) {
        const r = e.getBoundingClientRect(),
          ten = (e.getAttribute('aria-label') || e.textContent).trim().slice(0, 24),
          g = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        so.thap = Math.min(so.thap, lam(r.height));
        if (!trong(r)) loi.push(`nút "${ten}" bị cắt: ${ta(r)}`);
        else if (g && !e.contains(g) && !g.contains(e)) loi.push(`nút "${ten}" bị che`);
        if (r.height < NUT - 0.1 || r.width < 30) loi.push(`nút "${ten}" nhỏ: ${lam(r.width)}×${lam(r.height)}`);
        if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflow !== 'visible' && !e.querySelector('img'))
          loi.push(`chữ trên nút "${ten}" bị cắt`);
      }
      /* tràn: không phần tử nào có thanh cuộn, và trang không cao hơn khung */
      for (const e of [document.scrollingElement, document.body, ...document.querySelectorAll('body *')])
        if (
          /auto|scroll/.test(getComputedStyle(e).overflowY) &&
          e.scrollHeight > e.clientHeight + 1 &&
          e.checkVisibility() &&
          !e.closest('.hsk-card')
        )
          loi.push(`có thanh cuộn ở ${e.tagName}#${e.id}`);
      /* chữ không tràn khỏi thanh tiến độ của Gỡ Ấn, tính cả lúc có đủ băng, khóa và điểm lớn */
      if (tep === 'go-an') {
        for (const q of ['Ice', 'Lock']) document.querySelector(`#ui${q}Chip`).hidden = false;
        document.querySelector('#uiScore').textContent = '12.345';
        const a = document.querySelector('.diem').getBoundingClientRect(),
          k = document.querySelector('.hs-sj-goalbar').getBoundingClientRect();
        if (a.right > k.right) loi.push(`chữ tràn khỏi thanh tiến độ ${lam(a.right - k.right)}`);
      }
      const cham = (ten, x, y) => {
        const e = document.elementFromPoint(x, y);
        if (x < 0 || y < 0 || x > W || y > H) {
          loi.push(`${ten} ra ngoài khung (${lam(x)},${lam(y)})`);
          return;
        }
        if (!e?.closest(ban)) loi.push(`${ten} bị ${e?.id || e?.className || e?.tagName} che`);
      };
      let vat = null;
      if (tep === 'so-hoc') {
        const r = [...document.querySelectorAll('.o')].map((e) => e.getBoundingClientRect());
        vat = [Math.min(...r.map((q) => q.width)), Math.min(...r.map((q) => q.height))];
        r.forEach((q, i) => {
          if (i % 10 === 0 || i === 8 || i === 72) cham(`ô số ${i + 1}`, q.left + q.width / 2, q.top + q.height / 2);
        });
      }
      if (tep === 'vuon-thu') {
        const [x0, y0] = vuonThu.cho(0, 0),
          [x1, y1] = vuonThu.cho(4, 7);
        vat = [(x1 - x0) / 4, (y1 - y0) / 7];
        for (let c = 0; c < 5; c++)
          for (let h = 0; h < 8; h++) cham(`ô sân cột ${c + 1} hàng ${h + 1}`, ...vuonThu.cho(c, h));
      }
      if (tep === 'go-an') {
        /* ốc: bề ngang vẽ ra thật trên màn, tính cả khi hình bị ép */
        const S = goAn.state.screws.filter((s) => !s.removed),
          r = document.querySelector(ban).getBoundingClientRect(),
          c = document.querySelector(ban),
          ep = Math.min(1, r.height / (c.height / Math.min(2, devicePixelRatio || 1))),
          P = S.map((s) => goAn.cho(s)),
          X = P.map((q) => q[0]),
          Y = P.map((q) => q[1]);
        const o = goAn.oc?.() ?? 12;
        vat = [o * 2 * ep, o * 2 * ep];
        let gan = 999;
        P.forEach((a, i) =>
          P.forEach((d, j) => {
            if (j > i) gan = Math.min(gan, Math.hypot(a[0] - d[0], (a[1] - d[1]) * ep));
          }),
        );
        so.cum = `${lam(Math.max(...X) - Math.min(...X))}×${lam((Math.max(...Y) - Math.min(...Y)) * ep)}`;
        so.gan = lam(gan);
        P.forEach((q, i) => cham(`ốc ${i + 1}`, ...q));
      }
      if (vat) {
        so.vat = vat.map(lam).join('×');
        if (vat[0] < NG[0] || vat[1] < NG[1]) loi.push(`vật phải chạm nhỏ quá: ${so.vat}, cần ${NG.join('×')}`);
      }
      return { loi, so };
    },
    { tep, ban: BAN[tep], NUT, NG: NGUONG[tep] },
  );
const ds = DS.map((k) => TRO[k].tep).filter((t) => !loc || loc.includes(t)),
  bao = (ten, loi, them) => {
    console.log(
      `${loi.length ? 'HỎNG' : 'đạt '} ${ten.padEnd(24)} ${them}${loi.length ? `\n       ${loi.slice(0, 6).join('\n       ')}${loi.length > 6 ? `\n       và ${loi.length - 6} chỗ nữa` : ''}` : ''}`,
    );
    if (loi.length) hong.push(ten);
  };
if (phan.includes('do'))
  await song(
    ds.flatMap((t) => [
      [t, 844, 390],
      [t, 932, 430],
      ...(NGUONG[t]
        ? [
            [t, 844, 390, 90],
            [t, 844, 390, 1, 'xoay'],
          ]
        : []),
      ...(CHUP ? [[t, 390, 844]] : []),
    ]),
    2,
    async ([tep, w, h, man = 1, xoay = '']) => {
      const ten = `${tep} ${w}×${h}${man > 1 ? ` màn ${man}` : ''}${xoay && ' xoay'}`,
        tam = `${RA}ngang-${tep}-${w}${man > 1 ? `-man${man}` : ''}${xoay && '-xoay'}.png`;
      try {
        const g = await (xoay ? vao(tep, h, w, man) : vao(tep, w, h, man));
        if (xoay) {
          /* đang chơi dọc thì xoay ngang */
          await g.p.setViewportSize({ width: w, height: h });
          await g.p.waitForTimeout(700);
        }
        if (CHUP) await g.p.screenshot({ path: tam });
        if (w > h) {
          await g.f.evaluate(() => document.querySelector('#vao')?.click());
          /* Vườn Thủ: tờ chuẩn bị */
          await g.p.waitForTimeout(500);
          const { loi, so } = await doTro(g.f, tep);
          if (CHUP) await g.p.screenshot({ path: tam });
          bao(
            ten,
            [...loi, ...g.loi.filter((x) => !/404/.test(x)).map((x) => `lỗi trang: ${x}`)],
            JSON.stringify(so).replace(/["{}]/g, ''),
          );
        }
        await g.dong();
      } catch (e) {
        bao(ten, [String(e).split('\n')[0]], '');
      }
    },
  );
/* ---- chơi thật tới thắng, chỉ dùng ngón tay ---- */
const THANG = {
  async 'so-hoc'({ f, cham }) {
    for (let i = 0; i < 81; i++) {
      const q = await f.evaluate((i) => {
        if (soHoc.s.o[i]) return null;
        const t = (e) => {
          const r = e.getBoundingClientRect();
          return [r.left + r.width / 2, r.top + r.height / 2];
        };
        return [t(document.querySelectorAll('.o')[i]), t(document.querySelector(`#so9 [data-d="${soHoc.s.G[i]}"]`))];
      }, i);
      if (q) {
        await cham(...q[0]);
        await cham(...q[1]);
      }
    }
  },
  async 'go-an'({ f, p, cham }) {
    for (let n = 0; n < 80; n++) {
      const q = await f.evaluate(() => {
        const S = goAn.state;
        if (S.status !== 'playing') return 0;
        const m = new Set(S.activeBoxes.filter(Boolean).map((x) => x.colorIdx)),
          D = S.screws.filter((s) => !s.removed && !s.inBuffer && goAn.duoc(s));
        if (!D.length) return 1;
        const s = D.find((x) => m.has(x.colorIdx)) ?? D[0];
        return goAn.cho(s);
      });
      if (q === 0) return;
      if (q !== 1) await cham(...q);
      await p.waitForTimeout(650);
    }
  },
  async 'vuon-thu'({ f, p, cham }) {
    const hop = (q) =>
        f.evaluate((q) => {
          const e = document.querySelector(q);
          if (!e || !e.checkVisibility()) return null;
          const r = e.getBoundingClientRect();
          return [r.left + r.width / 2, r.top + r.height / 2];
        }, q),
      vao = await hop('#vao');
    if (vao) await cham(...vao);
    await f.evaluate(() => {
      vuonThu.nhanh = 3;
    });
    for (let n = 0; n < 900; n++) {
      const v = await f.evaluate(() => {
        const T = vuonThu.T,
          L = vuonThu.cfg.lan;
        if (!T || T.xong) return 0;
        if (T.roi.length && Math.random() < 0.5) return null;
        const dem = (k) => T.o.flat().filter((q) => q?.k === k).length,
          tr = (k, c, h) => (T.duoc(k) && T.kieu(k, c, h) === 'moi' ? [k, c, h] : null);
        const lun = [...T.lun].filter((e) => !e.ha).sort((x, y) => y.y - x.y);
        if (dem('buom') < 3)
          for (const c of L) {
            const r = tr('buom', c, 7);
            if (r) return r;
          }
        for (const c of [...new Set(lun.map((e) => e.c)), ...L]) {
          if (T.o[c].filter((q) => q?.k === 'xuctu').length < 2)
            for (const h of [5, 4, 6]) {
              const r = tr('xuctu', c, h);
              if (r) return r;
            }
        }
        return null;
      });
      if (v === 0) return;
      if (v) {
        await cham(...(await hop(`#day [data-k="${v[0]}"]`)));
        await cham(...(await f.evaluate(([c, h]) => vuonThu.cho(c, h), v.slice(1))));
      }
      await p.waitForTimeout(160);
    }
  },
};
if (phan.includes('thang'))
  await song(
    Object.keys(THANG)
      .filter((t) => !loc || loc.includes(t))
      .flatMap((t) => [
        [t, 844, 390],
        [t, 932, 430],
      ]),
    2,
    async ([tep, w, h]) => {
      const ten = `thắng ${tep} ${w}×${h}`,
        t0 = Date.now();
      try {
        const g = await vao(tep, w, h);
        await THANG[tep](g);
        const thang = await g.f.waitForSelector('.hsk-card.is-win[open]', { timeout: 12000 }).then(
          () => true,
          () => false,
        );
        await g.p.waitForTimeout(1500);
        if (CHUP) await g.p.screenshot({ path: `${RA}ngang-${tep}-${w}-thang.png` });
        bao(ten, thang ? [] : ['chơi hết mà không thấy bảng thắng'], `${Math.round((Date.now() - t0) / 1000)} giây`);
        await g.dong();
      } catch (e) {
        bao(ten, [String(e).split('\n')[0]], '');
      }
    },
  );
await b.close();
console.log(hong.length ? `HỎNG ${hong.length} chỗ: ${hong.join('; ')}` : 'đạt hết');
process.exit(hong.length ? 1 : 0);
