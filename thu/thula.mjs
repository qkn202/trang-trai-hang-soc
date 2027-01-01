// node thula.mjs [luat] : bảy con vật lạ. luat: lúc nào con nào tới, cho ăn, cảnh, quà, máy chủ chặn gian lận, câu chữ
// ngắn.
// Không có luat: chạy hết hai mươi mốt cảnh trong Chrome, chạm, cho ăn, xem trang sưu tầm, trên điện thoại, máy tính và
// màn nhỏ.
import * as R from '../src/rules.js';
import * as TL from '../src/thula.js';
import { TRUYEN } from '../src/thulachu.js';
import { dungKhuon, kiem } from '../src/kiem.js';
const hong = [],
  la = (chu, dung, them = '') => {
    if (!dung) hong.push(chu);
    console.log(dung ? 'được ' : 'HỎNG', chu, dung ? '' : them);
  };
const trai = (cap = 6) => {
  const s = R.newGame(7);
  s.story = R.STORY.length;
  s.stage = 5;
  s.mo = true;
  for (const k in s.kim) s.kim[k] = 0;
  for (const k in s.bag) s.bag[k] = R.coMon(s, k) || k === 'phan' ? 90 : 0;
  s.cu = { cap };
  s.giua = 3;
  s.order = { ...R.EXTRA[0] };
  R.vaoNhipThat(s, Date.UTC(2026, 11, 31, 3));
  s.dem ??= {};
  s.dem.don = 60;
  return s;
};
if (process.argv[2] === 'luat') {
  const s = trai();
  s.dem.don = 10;
  la('chưa tới cấp thì chưa con nào tới', !TL.thuDen(s));
  s.cu.cap = 7;
  la('cấp 7 thì Arnold tới', TL.thuDen(s)?.id === 'arnold');
  la('chưa tới lượt thì không nhận được', !TL.nhanThu(s, 'rong'));
  la('nhận Arnold', !!TL.nhanThu(s, 'arnold') && TL.coThu(s, 'arnold') && TL.canhThu(s, 'arnold') === 1);
  s.cu.cap = 40;
  la('mỗi ngày nhiều nhất một con', !TL.thuDen(s));
  s.that.ngay += 1;
  la('hôm sau tới con kế', TL.thuDen(s)?.id === 'rong');
  const b0 = s.bag.banh,
    xu = s.xu;
  la('cho ăn trừ đúng món', TL.choAn(s, 'arnold') && s.bag.banh === b0 - 1 && s.xu === xu);
  la('một ngày chỉ một bữa', !TL.choAn(s, 'arnold') && TL.noThu(s, 'arnold'));
  la('chưa đủ bữa thì chưa có chuyện', !TL.chuyenThu(s) && TL.canhKe(s, 'arnold').bua === 1);
  const cu = structuredClone(s);
  s.that.ngay += 1;
  TL.choAn(s, 'arnold');
  la('hai bữa thì có cảnh hai', TL.chuyenThu(s)?.i === 1);
  const h0 = R.stock(s, 'hoa'),
    r = TL.xemThu(s, 'arnold');
  la('xem xong được đồ bày, không có Sickle', r?.qua.join() === 'hoa,2' && R.stock(s, 'hoa') === h0 + 2 && s.xu === xu);
  la('quà đếm lại được', TL.tangThu(s, 'hoa') === 2);
  la('trại hợp lệ', !dungKhuon(s).length, dungKhuon(s).join());
  const kq = kiem(cu, s, Date.UTC(2027, 0, 1, 3), Date.UTC(2027, 0, 2, 3));
  la('máy chủ nhận', kq.ok, kq.loi.join());
  la('máy chủ chặn lùi', TL.kiemThu(s, cu, 9).join() === 'di-lui');
  {
    const q = structuredClone(s);
    q.sv.con.arnold[0] = 40;
    la('máy chủ chặn cho ăn khống', TL.kiemThu(cu, q, 3).join() === 'sinh-vat');
  }
  {
    const q = structuredClone(s);
    q.sv.con.kylan = [0, 0, 1];
    la('máy chủ chặn con chưa mở được', TL.kiemThu(cu, q, 3).join() === 'sinh-vat');
  }
  {
    const q = structuredClone(s);
    q.sv.con.arnold[2] = 3;
    la('máy chủ chặn nhảy cảnh', TL.kiemThu(cu, q, 3).join() === 'sinh-vat');
  }
  {
    const q = structuredClone(s);
    q.co.hoa += 9;
    const k = kiem(cu, q, Date.UTC(2027, 0, 1, 3), Date.UTC(2027, 0, 2, 3));
    la('máy chủ chặn quà khống', !k.ok);
  }
  /* chơi một mạch: con nào rồi cũng tới, cảnh nào rồi cũng xem được */
  {
    const q = trai(40);
    q.khu = ['ao', 'doi', 'sau', 'rung'];
    q.cuoi = { b: 10, tu: 1, gop: {} };
    q.vat = { ngay: 0, nghe: ['trung4'], vong: [] };
    const toi = [];
    let canh = 0,
      n = 0;
    for (; n < 60 && canh < 14; n++) {
      q.that.ngay += 1;
      for (const k in q.bag) q.bag[k] = 90;
      const c = TL.thuDen(q);
      if (c) {
        TL.nhanThu(q, c.id);
        toi.push(c.id);
      }
      for (const { id } of TL.THU) TL.choAn(q, id);
      for (let k; (k = TL.chuyenThu(q)); ) {
        TL.xemThu(q, k.con.id);
        canh++;
      }
    }
    la('đủ bảy con, đủ mười bốn cảnh sau', toi.length === 7 && canh === 14 && n < 20, `${toi} ${canh} ${n}`);
    la('hết chuyện thì vẫn cho ăn được', !TL.chuyenThu(q) && ((q.that.ngay += 1), TL.choAn(q, 'niffler')));
  }
  {
    const q = trai(16);
    q.cuoi = { b: 3, tu: 1, gop: {} };
    q.sv = { ngay: 0, con: { niffler: [6, 0, 2] } };
    la('cảnh cuối của Niffler đợi đám cưới xong', !TL.chuyenThu(q) && /đám cưới/.test(TL.canhKe(q, 'niffler').doi));
    q.cuoi.b = 9;
    la('cưới xong thì có cảnh cuối', TL.chuyenThu(q)?.i === 2);
  }
  const cau = Object.values(TRUYEN).flatMap((t) => [
      ...t.canh.flatMap((c) => c.loi.map(([, l]) => l)),
      ...t.an,
      ...t.vuot,
    ]),
    dai = cau.filter((l) => l.length > 84 || (l.match(/[.!?…]+(\s|$)/g) ?? []).length > 3 || /[–—]/.test(l));
  la('câu nào cũng ngắn', !dai.length, dai.join(' | '));
  la(
    'con nào cũng đủ ba cảnh, tên cảnh không trùng',
    TL.THU.every((c) => TRUYEN[c.id]?.canh.length === 3) &&
      new Set(Object.values(TRUYEN).flatMap((t) => t.canh.map((c) => c.ten))).size === 21,
  );
  la('không chữ nào nhắc tiền', !/Galleon|Sickle|vàng thỏi/i.test(JSON.stringify(TRUYEN)));
} else {
  const { RA, boQua, moGame, moTrinhDuyet, song } = await import('./trinhduyet.mjs'),
    b = await moTrinhDuyet(),
    chi = process.argv[2];
  await song(
    [
      ['dt', 390, 844],
      ['pc', 1366, 768],
      ['nho', 320, 568],
    ].filter(([t]) => !chi || t === chi),
    3,
    async ([ten, w, h]) => {
      const { page: p, loi, dong } = await moGame(b, { w, h, q: '?canh=0' });
      p.setDefaultTimeout(12000);
      await p.evaluate(async () => {
        const q = trai,
          S = q.S;
        S.gap = true;
        S.stage = 5;
        S.story = q.R.STORY.length;
        S.cu = { cap: 40 };
        S.mo = true;
        for (const k in S.kim) S.kim[k] = 0;
        for (const k in S.bag) S.bag[k] = 40;
        S.dem ??= {};
        S.dem.don = 40;
        S.weather = 'nang';
        S.giua = 3;
        S.khu = ['ao', 'doi', 'sau', 'rung'];
        S.cuoi = { b: 10, tu: S.day, gop: {} };
        S.noi = { n: 28, don: 0, ngay: 0, so: 0 };
        S.vat = { ngay: S.day, nghe: ['trung4'], vong: [] };
        S.t = 0.4;
        S.order = { ...q.R.EXTRA[0] };
        await q.dayDu;
        await q.dangDu;
        await q.taiThuLa();
        q.applyStage(false);
        q.bay();
      });
      await p.waitForTimeout(1500);
      await p.screenshot({ path: `${RA}thula-${ten}-0.png` });
      const canh = async (i) => {
        const id = await p.evaluate(() => {
          trai.S.t = 0.4;
          const c = trai.TL.thuDen(trai.S) ?? trai.TL.chuyenThu(trai.S)?.con;
          if (!c) return null;
          void trai.xemThuLa();
          return c.id;
        });
        if (!id) return null;
        await p.waitForFunction("trai.dang === 'sv'", null, { timeout: 8000 });
        if ((ten === 'dt' && process.env.ANH) || i % 5 === 2) {
          await p.waitForTimeout(3300);
          await p.screenshot({
            path: `${RA}thula-${ten}-${id}-${await p.evaluate((k) => trai.TL.canhThu(trai.S, k), id)}.png`,
          });
        }
        await boQua(p);
        await p.waitForFunction('!trai.dang', null, { timeout: 9000 });
        await p.waitForTimeout(250);
        await p.evaluate(() => document.querySelector('#sheet').close());
        return id;
      };
      const thay = [];
      for (let n = 0; n < 7; n++) {
        thay.push(await canh(n));
        await p.evaluate(() => {
          trai.S.day += 1;
          if (trai.S.that) trai.S.that.ngay += 1;
        });
      }
      la(`${ten}: đủ bảy con tới`, new Set(thay).size === 7 && !thay.includes(null), thay.join());
      /* con nào cũng đi lại, chạm được, cho ăn được */
      await p.evaluate(() => {
        trai.S.t = 0.4;
      });
      await p.waitForTimeout(3500);
      await p.screenshot({ path: `${RA}thula-${ten}-san.png` });
      const an = await p.evaluate(async () => {
        const q = trai,
          ra = [];
        for (const { id } of q.TL.THU) {
          const c = q.thuLa.con[id];
          const truoc = c.lam;
          q.chamThu(id);
          const mo = document.querySelector('#sheet').open,
            nut = document.querySelector('#sheet .go');
          ra.push([id, mo && !!nut && !nut.disabled, c.lam !== truoc || !!c.way]);
          nut?.click();
          await new Promise((ok) => setTimeout(ok, 120));
          ra.at(-1).push(q.TL.noThu(q.S, id));
        }
        return ra;
      });
      la(
        `${ten}: chạm thì mở thẻ, bấm là cho ăn, con vật có đáp lại`,
        an.every((a) => a.slice(1).every(Boolean)),
        JSON.stringify(an),
      );
      await p.evaluate(() => trai.chamThu('arnold'));
      await p.waitForTimeout(200);
      la(
        `${ten}: no rồi thì chỉ vuốt`,
        await p.evaluate(
          () => !document.querySelector('#sheet').open && document.querySelector('#hint').classList.contains('on'),
        ),
      );
      await p.evaluate(() => {
        for (const [, c] of Object.entries(trai.S.sv.con)) {
          c[0] = 5;
        }
        trai.soTrai.mo('suu');
      });
      await p.waitForTimeout(500);
      await p.evaluate(() => document.querySelector('[data-di="sinhvat:"]').scrollIntoView({ block: 'center' }));
      await p.screenshot({ path: `${RA}thula-${ten}-so.png` });
      await p.click('[data-di="sinhvat:"]');
      await p.waitForSelector('[data-thu]');
      await p.waitForTimeout(400);
      await p.screenshot({ path: `${RA}thula-${ten}-trang.png` });
      const tr = await p.evaluate(() => {
        const e = document.querySelector('#sheetBody') ?? document.querySelector('#sheet');
        /* nút đóng của mọi bảng đều nhô ra 4 điểm ảnh, không tính */
        return e.scrollWidth <= e.clientWidth + 5 && document.querySelectorAll('[data-thu]').length === 7
          ? ''
          : `${e.scrollWidth} ${e.clientWidth} ${document.querySelectorAll('[data-thu]').length} ${[
              ...e.querySelectorAll('*'),
            ]
              .filter((q) => q.getBoundingClientRect().right > e.getBoundingClientRect().right + 1)
              .map((q) => q.className || q.tagName)
              .slice(0, 4)}`;
      });
      la(`${ten}: trang sưu tầm không tràn`, !tr, tr);
      await p.click('[data-thu="bangma"]');
      await p.waitForTimeout(400);
      await p.screenshot({ path: `${RA}thula-${ten}-the.png` });
      await p.evaluate(() => document.querySelector('#sheet').close());
      let c = 0;
      for (; c < (ten === 'dt' ? 14 : 2); c++) if (!(await canh(c + (ten === 'dt' ? 0 : 6)))) break;
      la(`${ten}: xem hết các cảnh sau`, c === (ten === 'dt' ? 14 : 2), `${c}`);
      /* tối: vong mã ra, bé rồng về */
      await p.evaluate(() => {
        trai.S.t = 0.82;
      });
      await p.waitForTimeout(4500);
      const dem = await p.evaluate(() => [trai.thuLa.con.vongma.s.visible, trai.thuLa.con.rong.s.visible]);
      la(`${ten}: tối thì vong mã ra, bé rồng về`, dem[0] && !dem[1], dem.join());
      await p.screenshot({ path: `${RA}thula-${ten}-dem.png` });
      la(`${ten}: không có lỗi trang`, !loi.length, loi[0] ?? '');
      await dong();
    },
  );
  await b.close();
}
console.log(hong.length ? `HỎNG ${hong.length}: ${hong.join('; ')}` : 'đạt hết');
process.exit(hong.length ? 1 : 0);
