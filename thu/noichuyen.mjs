// node noichuyen.mjs [luat] : chuyện nối của chương bốn. luat: cứ ba đơn một cảnh, ba cảnh một ngày, mỗi quãng đám cưới
// có cảnh riêng, mục tiêu trên thanh đơn, máy chủ nhận đúng.
// Không có luat: chạy cả hai mươi tám cảnh trong Chrome, xem dòng mục tiêu trên điện thoại và máy tính.
import * as R from '../src/rules.js';
import * as NC from '../src/noichuyen.js';
import * as B4 from '../src/chuongbon.js';
import { dungKhuon } from '../src/kiem.js';
const hong = [],
  la = (chu, dung, them = '') => {
    if (!dung) hong.push(chu);
    console.log(dung ? 'được ' : 'HỎNG', chu, them);
  };
const trai = (cap = 7) => {
  const s = R.newGame(7);
  s.story = R.STORY.length;
  s.stage = 5;
  s.mo = true;
  for (const k in s.kim) s.kim[k] = 0;
  for (const k in s.bag) s.bag[k] = R.coMon(s, k) || k === 'phan' ? 40 : 0;
  s.cu = { cap };
  s.giua = 3;
  s.order = { ...R.EXTRA[0] };
  R.vaoNhipThat(s, Date.UTC(2026, 11, 31, 3));
  s.dem ??= {};
  s.dem.don = 60;
  return s;
};
if (process.argv[2] === 'luat') {
  const s = trai(),
    giao = (n) => {
      s.dem.don += n;
    };
  la('chưa đếm thì chưa có cảnh', !NC.noiCho(s) && NC.moNoi(s) && !NC.moNoi(s));
  la('cảnh đầu chỉ cần hai đơn', NC.conDon(s) === 2 && /còn 2 đơn/.test(NC.mucTieu(s).phu));
  giao(2);
  la(
    'đủ đơn thì có cảnh, mục tiêu sáng lên',
    NC.noiCho(s)?.i === 0 && NC.mucTieu(s).goi === 1 && NC.mucTieu(s).di === 'noi',
  );
  la('xem xong thì đếm lại từ đầu', NC.xemNoi(s) && s.noi.n === 1 && NC.conDon(s) === 3 && !NC.noiCho(s));
  giao(3);
  NC.xemNoi(s);
  giao(3);
  NC.xemNoi(s);
  giao(9);
  la(
    'mỗi ngày nhiều nhất ba cảnh',
    s.noi.n === 3 && !NC.noiCho(s) && NC.mucTieu(s).chu === 'Thư của Bill đang bay tới',
    JSON.stringify(NC.mucTieu(s)),
  );
  s.that.ngay += 1;
  la('hôm sau có cảnh tiếp ngay', NC.noiCho(s)?.i === 3);
  la('trại hợp lệ', !dungKhuon(s).length, dungKhuon(s).join());
  const cu = structuredClone(s);
  NC.xemNoi(s);
  la('máy chủ nhận', !NC.kiemNoi(cu, s).length);
  la('máy chủ chặn lùi', NC.kiemNoi(s, cu).join() === 'di-lui');
  s.noi.don = 9e9;
  la('máy chủ chặn số lạ', NC.kiemNoi(cu, s).join() === 'noi');
  {
    const q = trai(12);
    NC.moNoi(q);
    la('đủ cấp 12 thì mục tiêu là lá thư', NC.mucTieu(q).di === 'thu');
    B4.moCuoi(q);
    q.dem.don += 9;
    la(
      'đang làm chặng đầu: không có cảnh nối, mục tiêu là hàng đang góp',
      !NC.noiCho(q) && /^0\/60$/.test(NC.mucTieu(q).phu),
      JSON.stringify(NC.mucTieu(q)),
    );
    const thay = [];
    q.cu.cap = 60;
    for (let b = 1; b <= 10; b++) {
      q.cuoi = { b, tu: q.that.ngay, gop: {} };
      for (let i = 0; i < 4; i++) {
        q.that.ngay += 1;
        q.dem.don += 3;
        const c = NC.xemNoi(q);
        if (c) thay.push([b, c.q]);
      }
    }
    la(
      'mỗi quãng sau từng chặng cưới có đúng hai cảnh',
      thay.length === 20 && thay.every(([b, c]) => b === c),
      `${thay.length}`,
    );
    la('hết chuyện thì dòng mục tiêu ẩn đi', NC.mucTieu(q) === null);
  }
  {
    const q = trai(30);
    q.cuoi = { b: 5, tu: q.that.ngay, gop: {} };
    NC.moNoi(q);
    q.dem.don += 3;
    la('trại đã đi xa: bỏ cảnh của quãng cũ, kể từ quãng đang ở', NC.noiCho(q)?.q === 5);
  }
  la(
    'hai mươi tám cảnh, câu nào cũng ngắn',
    NC.NOI.length === 28 &&
      NC.NOI.every((c) => c.loi.length >= 3 && c.loi.every(([, l]) => l.length <= 84)) &&
      new Set(NC.NOI.map((c) => c.ten)).size === 28,
  );
} else {
  const { RA, boQua, moGame, moTrinhDuyet, song } = await import('./trinhduyet.mjs'),
    b = await moTrinhDuyet();
  await song(
    [
      ['dt', 390, 844],
      ['pc', 1366, 768],
      ['nho', 320, 568],
    ],
    3,
    async ([ten, w, h]) => {
      const { page: p, loi, dong } = await moGame(b, { w, h, q: '?canh=0' });
      p.setDefaultTimeout(9000);
      await p.evaluate(async () => {
        const q = trai,
          S = q.S;
        S.gap = true;
        S.stage = 5;
        S.story = q.R.STORY.length;
        S.cu = { cap: 7 };
        S.mo = true;
        for (const k in S.kim) S.kim[k] = 0;
        for (const k in S.bag) S.bag[k] = 20;
        S.dem ??= {};
        S.dem.don = 40;
        S.weather = 'nang';
        S.order = { ...q.R.EXTRA[13] };
        q.applyStage(false);
        await q.dangDu;
      });
      const chu = () =>
        p.evaluate(() => {
          const e = document.querySelector('#truyen');
          return e.hidden
            ? null
            : [
                e.innerText.replace(/\s+/g, ' '),
                e.classList.contains('goi'),
                e.scrollWidth <= e.clientWidth + 1 &&
                  document.querySelector('#order').getBoundingClientRect().right <= innerWidth,
              ];
        });
      await p.waitForTimeout(1200);
      const c1 = await chu();
      la(`${ten}: thanh đơn có mục tiêu`, /Bill giấu.*còn 2 đơn/.test(c1?.[0] ?? '') && c1[2], JSON.stringify(c1));
      await p.screenshot({ path: `${RA}noi-${ten}-1.png` });
      await p.evaluate(() => {
        trai.S.dem.don += 2;
      });
      await p.waitForTimeout(1200);
      const c2 = await chu();
      la(`${ten}: đủ đơn thì sáng lên`, /Con cú lúc nửa đêm.*Xem/.test(c2?.[0] ?? '') && c2[1], JSON.stringify(c2));
      await p.screenshot({ path: `${RA}noi-${ten}-2.png` });
      await p.click('#truyen');
      await p.waitForFunction("trai.dang === 'noi'", null, { timeout: 5000 });
      await p.waitForTimeout(3600);
      await p.screenshot({ path: `${RA}noi-${ten}-3.png` });
      await boQua(p);
      await p.waitForFunction('trai.S.noi.n === 1', null, { timeout: 8000 });
      la(`${ten}: chạm là xem được cảnh`, true);
      if (ten !== 'nho') {
        const n = await p.evaluate(async () => {
          const { S, NC } = trai,
            ra = [];
          for (let i = 1; i < NC.NOI.length; i++) {
            S.dem.don += 3;
            S.day += 1;
            if (S.that) S.that.ngay += 1;
            if (NC.NOI[i].q) S.cuoi = { b: NC.NOI[i].q, tu: S.day, gop: {} };
            const x = trai.xemNoi();
            setTimeout(() => document.querySelector('#qua').click(), 60);
            await x;
            ra.push(S.noi.n);
          }
          return ra;
        });
        la(`${ten}: chạy hết mọi cảnh`, n.at(-1) === 28 && n.length === 27, n.join());
      }
      if (ten === 'dt') {
        await p.evaluate(() => {
          trai.S.cuoi = { b: 5, tu: trai.S.day, gop: {} };
          trai.S.noi = { n: 16, don: trai.S.dem.don - 3, ngay: 0, so: 0 };
          void trai.xemNoi();
        });
        await p.waitForTimeout(4200);
        await p.screenshot({ path: `${RA}noi-canh2.png` });
        await boQua(p);
      }
      la(`${ten}: không có lỗi trang`, !loi.length, loi[0] ?? '');
      await dong();
    },
  );
  await b.close();
}
console.log(hong.length ? `HỎNG ${hong.length}: ${hong.join('; ')}` : 'đạt hết');
process.exit(hong.length ? 1 : 0);
