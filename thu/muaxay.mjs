// node muaxay.mjs [dt|pc] : đợt 3, mua và xây. Trả từ 1.000 Sickle trở lên thì hỏi lại, chống bấm đúp; đang cầm món thì
// còn một hàng nút mỏng, có "Chỗ trống gần nhất";
// dòng quà ở bảng thắng giữ tên người viết hoa; chữ khóa album ảnh đúng điều kiện. Chơi trong trang bằng cú chạm thật.
import { RA, moGame, moTrinhDuyet, song, dungMay } from './trinhduyet.mjs';
const chon = (process.argv[2] ?? 'dt,pc').split(','),
  hong = [],
  la = (chu, dung, them = '') => {
    if (!dung) hong.push(chu);
    console.log(dung ? 'được ' : 'HỎNG', chu, them);
  };
const CO = { dt: [390, 844], pc: [1366, 768] },
  b = await moTrinhDuyet();
await song(chon, 2, async (ten) => {
  const [w, h] = CO[ten],
    { page: p, loi, dong } = await moGame(b, { w, h, q: '?canh=0' });
  p.setDefaultTimeout(9000);
  const st = (e, a) => p.evaluate(e, a),
    doi = (ms) => p.waitForTimeout(ms),
    chup = (t) => p.screenshot({ path: `${RA}muaxay-${ten}-${t}.png` });
  /** Chạm thật vào giữa nút. */
  const cham = async (s, sau = 550) => {
    const e = p.locator(s).first();
    await e.scrollIntoViewIfNeeded();
    const r = await e.boundingBox();
    await p.mouse.click(r.x + r.width / 2, r.y + r.height / 2);
    await doi(sau);
    return [r.x + r.width / 2, r.y + r.height / 2];
  };
  const xu = () => st('trai.S.xu'),
    bang = () =>
      st(() => [
        document.querySelector('#sheet').open,
        document.querySelector('#sheetBody h2')?.innerText ?? '',
        document.querySelector('#sheetBody').innerText.replace(/\s+/g, ' '),
      ]),
    dongBang = async () => {
      await st(() => document.querySelector('#sheet').close());
      await doi(250);
    };
  const hoiDung = async (chu, gia, con) => {
    const [mo, h2, than] = await bang();
    la(
      `${ten}: ${chu}: hỏi lại, có tên, giá, còn lại, hai nút`,
      mo &&
        h2.endsWith('?') &&
        than.includes(`Giá ${gia} Sickle`) &&
        than.includes(`còn ${con} Sickle`) &&
        (await p.locator('#traCo').innerText()) === 'Mua' &&
        (await p.locator('#traThoi').innerText()) === 'Thôi',
      than,
    );
  };
  try {
    await st(async () => {
      const q = trai,
        S = q.S;
      await q.dangDu;
      S.gap = true;
      while (S.story < q.R.STORY.length) {
        for (const [k, n] of Object.entries(S.order.need ?? {})) S.bag[k] = n;
        if (S.order.viec) S.viec = S.order.viec[1];
        q.R.deliver(S);
      }
      S.mill = S.mo = true;
      S.stage = 5;
      S.order = q.R.EXTRA[7];
      S.t = 0.3;
      S.weather = 'nang';
      S.xu = 47_000;
      S.nang = {};
      S.dem ??= {};
      while (q.K.capTrai(S) < 14) S.dem.don = (S.dem.don ?? 0) + 5;
      S.capNhan = q.K.capTrai(S);
      for (const k in S.kim) S.kim[k] = 0;
      q.applyStage(false);
      q.bay();
      q.view.film = null;
      document.querySelector('#sheet').close();
    });
    await doi(900);
    await dongBang();
    /* C1. sửa sang: hỏi lại, Thôi thì không mất gì, bấm đúp không mua tiếp bậc kế */
    await st(() => {
      trai.S.xu = 12_000;
      trai.cuaHang.g.sua();
    });
    await doi(400);
    await cham('[data-nang="bo"]');
    await hoiDung('sửa máng cỏ', '2.000', '10.000');
    await chup('hoi-sua');
    la(`${ten}: chưa bấm Mua thì chưa trừ`, (await xu()) === 12_000);
    await cham('#traThoi');
    let t = await bang();
    la(
      `${ten}: Thôi thì về lại bảng sửa, không mất Sickle`,
      t[0] && t[1].startsWith('Sửa sang') && (await xu()) === 12_000,
      t[1],
    );
    const gia = await cham('[data-nang="bo"]'),
      tra = await p
        .locator('#traCo')
        .boundingBox(); /* gia: chỗ ngón tay bấm giá, bảng vẽ lại thì nút giá mới nằm đúng đó */
    await Promise.all([
      p.mouse.click(tra.x + tra.width / 2, tra.y + tra.height / 2),
      p.mouse.click(...gia),
      p.mouse.click(...gia),
    ]);
    await doi(100);
    t = await bang();
    la(
      `${ten}: bấm Mua thì trừ đúng 2.000, lên một bậc, bảng sửa vẽ lại`,
      (await xu()) === 10_000 && (await st('trai.S.nang.bo')) === 1 && t[1].startsWith('Sửa sang'),
      `${await xu()} ${t[1]}`,
    );
    la(
      `${ten}: cú bấm liền sau đó vào nút giá mới không ăn`,
      t[1].startsWith('Sửa sang') && !(await p.locator('#traCo').count()),
    );
    await chup('sua-xong');
    await doi(500);
    await cham('[data-nang="bo"]');
    await hoiDung('bậc kế 8.000 (sau 0,4 giây bấm được)', '8.000', '2.000');
    await dongBang();
    la(`${ten}: đóng bảng hỏi thì không mua`, (await xu()) === 10_000);
    /* dưới 1.000 vẫn một chạm */
    await st(() => {
      const S = trai.S;
      S.xu = 5_000;
      S.co.quanco = 1;
      trai.cuaHang.mo('trang');
    });
    await doi(400);
    await cham('[data-them="quanco"]');
    la(`${ten}: món 700 mua một chạm như cũ`, (await xu()) === 4_300 && !(await p.locator('#traCo').count()));
    /* cửa hàng: làm thêm và xe hàng */
    await st(() => {
      trai.S.co.boncham = 1;
      trai.cuaHang.mo('trang');
    });
    await doi(300);
    await cham('[data-them="boncham"]');
    await hoiDung('làm thêm bồn chim', '1.200', '3.100');
    await cham('#traCo');
    t = await bang();
    la(
      `${ten}: làm thêm xong vẫn ở cửa hàng`,
      (await xu()) === 3_100 && t[1].startsWith('Cửa hàng') && (await st('trai.S.co.boncham')) === 2,
      t[1],
    );
    const xe = await st(() => {
      const S = trai.S;
      S.xu = 20_000;
      for (let i = 0; i < 9 && !trai.K.coXe(S); i++) {
        S.day++;
        if (S.that) S.that.ngay++;
      }
      trai.cuaHang.mo('trang');
      const e = document.querySelector('#sheet [data-xe]');
      return e && [e.dataset.xe, e.textContent];
    });
    la(`${ten}: có xe hàng để thử`, !!xe);
    if (xe) {
      const gia = +xe[1].replace(/\D/g, '');
      await doi(300);
      await cham(`[data-xe="${xe[0]}"]`);
      await hoiDung('xe hàng ở cửa hàng', gia.toLocaleString('vi-VN'), (20_000 - gia).toLocaleString('vi-VN'));
      await cham('#traCo');
      la(`${ten}: mua ở xe: trừ đúng giá`, (await xu()) === 20_000 - gia);
      await dongBang();
      await st(() => {
        trai.S.xe = null;
        trai.S.xu = 20_000;
        trai.soTrai.xe();
      });
      await doi(900);
      await cham(`#sheet [data-mua="${xe[0]}"]`);
      await hoiDung('bảng xe hàng', gia.toLocaleString('vi-VN'), (20_000 - gia).toLocaleString('vi-VN'));
      await cham('#traThoi');
      la(`${ten}: Thôi ở bảng xe: còn nguyên`, (await xu()) === 20_000 && /Xe hàng/.test((await bang())[1]));
      await dongBang();
    }
    /* góp tiền công, mở đất, gọi thợ */
    await st(() => {
      const S = trai.S;
      S.khu = [];
      S.gopXu = {};
      S.xu = 30_000;
      trai.soTrai.dat('ao');
    });
    await doi(900);
    await cham('#sheet [data-xu]');
    await hoiDung('góp tiền công', '1.200', '28.800');
    await cham('#traCo');
    la(`${ten}: góp một phần xong vẫn ở bảng khu đất`, (await xu()) === 28_800 && /Bãi ven ao/.test((await bang())[1]));
    await doi(400);
    await cham('#sheet .go.wide');
    await hoiDung('mở đất', '4.800', '24.000');
    await chup('hoi-dat');
    await cham('#traCo', 900);
    la(`${ten}: mở đất: trừ phần còn lại`, (await xu()) === 24_000 && (await st("trai.S.khu.includes('ao')")));
    await st(() => {
      const q = trai,
        S = q.S;
      q.view.film = null;
      S.tho = null;
      S.lon = {};
      S.cu = { ten: 'Thử', cap: 30 };
      for (const k in S.bag) S.bag[k] = 90;
      S.gop = { guong: { lua: 30, dau: 20 } };
      S.xu = 30_000;
      S.order = q.R.EXTRA[7];
      document.querySelector('#sheet').close();
      q.soTrai.lon('guong');
    });
    await doi(900);
    await cham('#sheet [data-tho]');
    await hoiDung('gọi thợ', '15.000', '15.000');
    await cham('#traCo', 900);
    la(`${ten}: gọi thợ: trừ đúng, thợ bắt tay`, (await xu()) === 15_000 && (await st('trai.S.tho?.k')) === 'guong');
    /* màu 2.000 */
    await st(() => {
      trai.view.film = null;
      document.querySelector('#sheet').close();
      trai.S.xu = 9_000;
      trai.xay.son('nha');
    });
    await doi(900);
    await cham('.theAo [data-loai="m"]');
    await cham('#khay [data-ao="tim"]');
    await cham('#tay [data-mua]');
    await hoiDung('mua màu mái', '2.000', '7.000');
    await cham('#traCo');
    la(`${ten}: mua màu: trừ 2.000, mái đổi màu`, (await xu()) === 7_000 && (await st('trai.S.ao.nha.m')) === 'tim');
    await st('trai.xay.close(); trai.thaMay(); trai.view.film = null');
    await doi(1200);
    /* C2. đang cầm món: một hàng mỏng, khay ẩn */
    await st(() => {
      trai.S.xu = 40_000;
      trai.S.co.bon = 0;
      trai.view.film = null;
    });
    await cham('#xay', 800);
    await cham('#khay [data-mon="bon"]', 900);
    const do_ = () =>
      st(() => {
        const r = (e) => e.getBoundingClientRect(),
          tay = document.querySelector('#tay'),
          T = r(tay),
          nut = [...tay.querySelectorAll('button')],
          khay = getComputedStyle(document.querySelector('#khay')).visibility,
          c = trai.xay.cam,
          [a, y] = trai.toScreen(c.x, 0.3, c.z),
          P = tay.querySelector('p'),
          Q = r(P),
          H = document.elementFromPoint(a, y);
        return {
          cao: T.height,
          day: innerHeight - T.bottom,
          mot: new Set(nut.map((e) => Math.round(r(e).top))).size === 1,
          nut: nut.map((e) => e.textContent),
          tran: nut.some((e) => e.scrollWidth > e.clientWidth + 1 || r(e).right > innerWidth || r(e).height < 43),
          khay,
          chu: P.textContent,
          thay: Q.left >= 0 && Q.right <= innerWidth && Q.height > 14 && Q.bottom <= T.top,
          ok: c.ok,
          vat: [Math.round(a), Math.round(y)],
          lo: a > 30 && a < innerWidth - 30 && y > 70 && y < T.top - 30 && H?.tagName === 'CANVAS',
        };
      });
    let d = await do_();
    la(
      `${ten}: chọn món là có sẵn chỗ đặt được, nằm trong khung hình`,
      d.ok && d.lo,
      JSON.stringify([d.ok, d.vat, d.chu]),
    );
    la(
      `${ten}: thanh nút một hàng, cao không quá 72, sát đáy, khay ẩn`,
      d.mot && d.cao <= 72 && d.day <= 24 && d.khay === 'hidden' && !d.tran,
      JSON.stringify([d.cao, d.day, d.khay, d.nut]),
    );
    la(`${ten}: đặt được thì không có nút chỗ trống`, !d.nut.includes('Chỗ trống gần nhất'));
    await chup('cam');
    /* kéo lên chỗ vướng */
    const keo = async (den) => {
      const a = await st(() => trai.toScreen(trai.xay.cam.x, 0.3, trai.xay.cam.z)),
        z = await st(den);
      await p.mouse.move(...a);
      await p.mouse.down();
      await p.mouse.move(...z, { steps: 8 });
      await p.mouse.up();
      await doi(500);
    };
    await keo(() => {
      const o = trai.S.do.find((q) => q.k === 'lo'),
        [a, c] = trai.R.center(trai.R.ITEMS.lo, o);
      return trai.toScreen(a, 0.3, c);
    });
    d = await do_();
    la(
      `${ten}: chỗ vướng: có lời vì sao và nút Chỗ trống gần nhất, vẫn một hàng`,
      !d.ok &&
        d.nut.includes('Chỗ trống gần nhất') &&
        /Vướng|Sát|chưa mở|lối|Sân|cửa/.test(d.chu) &&
        d.thay &&
        d.mot &&
        d.cao <= 72 &&
        !d.tran,
      JSON.stringify(d),
    );
    await chup('vuong');
    await cham('#tay [data-v="gan"]', 1500);
    await dungMay(p);
    d = await do_();
    la(
      `${ten}: bấm thì món tới ô đặt được, nhìn thấy, không còn nút`,
      d.ok && d.lo && !d.nut.includes('Chỗ trống gần nhất'),
      JSON.stringify([d.ok, d.vat, d.chu]),
    );
    await chup('gan');
    /* chỗ trống ở xa khung hình thì máy quay đi theo */
    await st(() => {
      const x = trai.xay;
      trai.view.pan.set(12, 0, 8);
      x.cam.o = { i: 60, j: 60, r: 0 };
      x.xem(true);
    });
    await doi(400);
    await cham('#tay [data-v="gan"]', 1500);
    await dungMay(p);
    d = await do_();
    la(`${ten}: máy quay ở xa vẫn được đưa tới món`, d.ok && d.lo, JSON.stringify([d.ok, d.vat]));
    {
      const n = await st('trai.S.do.length'),
        x0 = await xu();
      await cham('#tay [data-v="dat"]');
      la(
        `${ten}: món rẻ đặt một chạm`,
        (await st('trai.S.do.length')) === n + 1 && (await xu()) < x0 && !(await bang())[0],
      );
      if (await st('!!trai.xay.cam')) await cham('#tay [data-v="huy"]');
      la(
        `${ten}: thôi cầm thì khay hiện lại`,
        await st(
          () =>
            getComputedStyle(document.querySelector('#khay')).visibility === 'visible' &&
            !document.body.classList.contains('dangdat'),
        ),
      );
    }
    /* kéo thẳng từ khay lên bãi cỏ vẫn được (hàng thu gọn chỉ còn món vừa dùng và món có sẵn, bồn hoa vừa đặt đứng
       đầu) */
    {
      const r = await p.locator('#khay [data-mon="bon"]').evaluate((e) => {
        e.scrollIntoView({ inline: 'center' });
        const q = e.getBoundingClientRect();
        return [q.left + q.width / 2, q.top + q.height / 2];
      });
      await p.mouse.move(...r);
      await p.mouse.down();
      await p.mouse.move(r[0], r[1] - 40, { steps: 4 });
      await p.mouse.move(w / 2 + 40, h * 0.45, { steps: 8 });
      await p.mouse.up();
      await doi(500);
      la(`${ten}: kéo từ khay ra vẫn cầm được món`, (await st('trai.xay.cam?.k')) === 'bon');
      await cham('#tay [data-v="huy"]');
    }
    /* nhà 15.000: bấm Đặt thì hỏi */
    {
      await st(async () => {
        await trai.taiBo('xom1');
        trai.S.xu = 40_000;
        trai.xay.lay('choitra');
      });
      await p.waitForFunction("trai.xay.cam?.k === 'choitra'");
      await doi(1500);
      await dungMay(p);
      if (!(await st('trai.xay.cam.ok'))) await cham('#tay [data-v="gan"]', 1500);
      await cham('#tay [data-v="dat"]');
      await hoiDung('dựng nhà', '15.000', '25.000');
      await chup('hoi-nha');
      await cham('#traThoi');
      la(
        `${ten}: Thôi thì nhà còn trên tay, không mất Sickle`,
        (await xu()) === 40_000 && (await st('trai.xay.cam?.k')) === 'choitra' && !(await bang())[0],
      );
      await cham('#tay [data-v="dat"]');
      await cham('#traCo', 900);
      la(
        `${ten}: Mua thì nhà đứng trong trại, trừ 15.000`,
        (await xu()) === 25_000 &&
          (await st("trai.S.do.some((o) => o.k === 'choitra')")) &&
          !(await st('!!trai.xay.cam')),
      );
    }
    await st('trai.xay.close(); trai.thaMay(); trai.view.film = null');
    await doi(900);
    /* C3. chữ khóa album và dòng quà ở bảng thắng */
    await st(() => {
      const S = trai.S;
      trai.__s = S.story;
      trai.__a = S.anh;
      S.story = 9;
      delete S.anh;
      trai.soTrai.mo('suu');
    });
    await doi(400);
    t = await bang();
    la(
      `${ten}: chữ khóa album đúng điều kiện`,
      t[2].includes('Mở khi xong 17 việc trong truyện, bạn đã xong 9') && !t[2].includes('hoàn thành chương một'),
      t[2].match(/Album ảnh.{0,90}/)?.[0] ?? '',
    );
    await chup('album');
    await st(() => {
      const S = trai.S;
      S.story = trai.__s;
      S.anh = trai.__a;
      document.querySelector('#sheet').close();
    });
    await doi(200);
    {
      const ds = await st(async () => {
        const q = trai,
          { DS, TRO, MAN } = await import('./src/luattro.js'),
          ra = [],
          gui = q.tro.gui.bind(q.tro),
          KENH = 'hs-bonus-arcade';
        for (const id of DS) {
          delete q.S.tro?.rec?.[id];
          let thay = null;
          q.tro.gui = (loai, d) => {
            if (loai === 'victory-result') thay = d.quaVi;
          };
          q.tro.id = id;
          q.tro.ma = 'thu';
          q.tro.f = { contentWindow: window };
          q.tro.van = null;
          q.tro.thi = null;
          q.tro.nghe({
            source: window,
            data: {
              channel: KENH,
              token: 'thu',
              gameId: id,
              type: 'victory',
              runId: `thu-${id}`,
              stage: 1,
              score: 1,
              combo: 1,
              sao: 1,
            },
          });
          ra.push([id, thay, TRO[id].qua[1]]);
        }
        q.tro.gui = gui;
        q.tro.f = null;
        q.tro.id = null;
        return ra;
      });
      la(
        `${ten}: đủ 11 trò, dòng quà ván đầu giữ nguyên chữ hoa`,
        ds.length === 11 && ds.every(([, v]) => v && /^Quà ván đầu tiên: \p{Lu}/u.test(v)),
        JSON.stringify(ds.filter(([, v]) => !v || !/^Quà ván đầu tiên: \p{Lu}/u.test(v))),
      );
      la(
        `${ten}: tên người không bị viết thường`,
        ds.every(([, v]) => !/\b(ron|ginny|percy|charlie|luna|harry|fleur|george|fred)\b/.test(v ?? '')),
      );
    }
  } catch (e) {
    la(`${ten}: chạy trọn bài`, false, String(e.stack).split('\n').slice(0, 4).join(' ').slice(0, 500));
    await chup('hong');
  }
  la(`${ten}: không có lỗi trang`, !loi.length, loi[0] ?? '');
  await dong();
});
await b.close();
console.log(hong.length ? `HỎNG ${hong.length}: ${hong.join('; ')}` : 'đạt hết');
process.exit(hong.length ? 1 : 0);
