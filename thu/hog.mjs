// node hog.mjs [nen|truyen|lang|thu|boqua|mang] [dt,ngang,pc] : làng Hogsmeade trên màn hình, bấm thật. Cần `npm run
// dev` ở cổng 5173.
// nen: tải lười, bảng hình của phố, thư mở chương. truyen: bảy chặng, cảnh nào cũng xem hết. lang: đi, về, chạm, kéo,
// phóng. thu: bưu cục, tem, sổ trại, đồ bày sân.
// boqua: nút "Bỏ qua" ở một cảnh trên phố. mang: chặng đầu và chặng bưu cục qua máy chủ giả (thu/hpvn.html), nhịp giờ
// thật. Bỏ trống: chạy hết.
// Mỗi bước đổi trại được chụp lại trước và sau rồi đưa cho luật máy chủ (src/kiem.js). XEM=<thư mục> thì ảnh cho người
// chấm ra đó.
import { mkdirSync } from 'node:fs';
import * as R from '../src/rules.js';
import * as K from '../src/cap.js';
import * as H from '../src/hogluat.js';
import { CUOI } from '../src/chuongbon.js';
import { BO } from '../src/bo.js';
import { kiem } from '../src/kiem.js';
import { LOI5, LOI_THU, TIEM } from '../src/hogtruyen.js';
import { moTrinhDuyet, moGame, DIA, RA, song } from './trinhduyet.mjs';

const PHAN = process.argv[2] ? [process.argv[2]] : ['nen', 'truyen', 'lang', 'thu', 'boqua', 'mang'],
  CO = { dt: [390, 844], ngang: [844, 390], pc: [1280, 800] },
  KHUNG = (process.argv[3] ?? 'dt,ngang,pc').split(',');
const ANH = process.env.XEM ?? `${RA}hog/`,
  KHOA = 'hang-soc-ve-tay-v2';
mkdirSync(ANH, { recursive: true });
const cheMat = [];
let sai = 0,
  soCap = 0,
  capDat = 0;
const canhBao = new Set(),
  t0 = Date.now();
const ok = (ten, dk, them = '') => {
  if (!dk) {
    sai++;
    console.log('SAI', ten, typeof them === 'string' ? them : JSON.stringify(them));
  }
  return !!dk;
};

/* ---- trại mẫu ---- */
const NGAY0 = 40;
/**
 * Đã xong ba chương đầu và `cuoi` chặng cưới, kho đầy, chưa mở chương năm. Không chạy nhịp giờ thật (bản thử), nên qua
 * ngày bằng S.day.
 */
function mau(cuoi = 5) {
  const s = R.newGame(9);
  s.gap = true;
  s.kim.molly = 0;
  while (s.story < R.STORY.length) {
    const o = s.order;
    for (const [k, n] of Object.entries(o.need ?? {})) s.bag[k] += n;
    if (o.viec) s.viec = o.viec[1];
    R.deliver(s);
  }
  for (const k in s.kim) s.kim[k] = 0;
  Object.assign(s, { stage: 5, day: NGAY0, t: 0.3, weather: 'nang', next: 'nang', mo: true, cu: { cap: 40 } });
  s.cuoi = { b: cuoi, tu: NGAY0, gop: {}, ...(CUOI[cuoi]?.viec ? { dau: R.soTay(s, CUOI[cuoi].viec[0]) } : {}) };
  for (const k in s.bag) if (R.coMon(s, k)) s.bag[k] = 200;
  for (let q = 0; q < 200 && K.nhanCap(s); q++);
  return s;
}
/** Trại đang ở đầu chặng b của chương năm (0..7), đi tới đó bằng đúng luật. */
function toiChang(b) {
  const s = mau();
  H.moHog(s);
  while (H.buoc5(s) < b) {
    for (const g in H.thieu5(s)) H.gop5(s, g);
    const v = H.viec5(s);
    if (v) {
      if (v.k === 'xep') while (H.xepThu(s));
      else for (let i = v.co; i < v.n; i++) R.dem(s, v.k);
    }
    while (H.thuCan5(s) && !H.thuCan5(s).du) {
      let gui = 0;
      for (const id of H.thuCho(s)) if (H.guiThu(s, id)) gui++;
      if (!gui) s.day++;
    }
    s.day += H.conNgay5(s);
    if (!H.xongChang5(s)) throw new Error(`kẹt ở chặng ${H.buoc5(s)}`);
  }
  for (const k in s.bag) if (R.coMon(s, k)) s.bag[k] = 200;
  for (let q = 0; q < 200 && K.nhanCap(s); q++);
  return s;
}

/* ---- luật máy chủ ---- */
const VN = 7 * 3.6e6,
  luc = (ngay, gio) => ngay * 864e5 - VN + gio * 3.6e6;
/**
 * Ngày NGAY0 của trại mẫu ứng với hôm nay của lịch thật: Cúp Nhà trong bản lưu ghi tuần theo đồng hồ máy, giả giờ máy
 * chủ về 1970 thì bị chặn oan.
 */
const LECH = R.ngayThat(Date.now()) - NGAY0;
/**
 * Bản chụp của bản thử đổi sang dạng máy chủ nhận: thêm nhịp giờ thật và dời các mốc ngày của chương bốn, chương năm,
 * thư theo cùng một khoảng.
 */
const chuyen = (json, gio) => {
  const s = JSON.parse(json),
    ngay = s.day + LECH;
  s.that = { ngay, lech: 0 };
  s.luc = luc(ngay, gio);
  for (const q of [s.cuoi, s.hog, s.hogthu]) if (q) q.tu += LECH;
  for (const k in s.hogthu?.gui) s.hogthu.gui[k] += LECH;
  return s;
};
function soiCap(vp, ten, a, b) {
  soCap++;
  /* chiều thứ Sáu sang tuần Cúp mới: giờ máy chủ giả phải đi theo giờ thật, không đứng ở trưa */
  const g = Math.max(12, ((Date.now() + VN) % 864e5) / 3.6e6),
    t = chuyen(a, g - 2),
    s = chuyen(b, g),
    k = kiem(t, s, t.luc, s.luc);
  if (k.ok) capDat++;
  else ok(`${vp}: máy chủ nhận bước "${ten}"`, false, k.loi.join(' '));
}

/* ---- trang ---- */
let br;
async function mo(vp, s, q = '?canh=0') {
  const [w, h] = CO[vp],
    g = await moGame(br, { w, h, cham: vp !== 'pc', q, nap: s ? JSON.stringify(s) : null }),
    p = g.page,
    loi = g.loi;
  p.on('requestfailed', (r) => loi.push(`hỏng tải ${r.url()} ${r.failure()?.errorText}`));
  p.on('response', (r) => {
    if (r.status() >= 400) loi.push(`${r.status()} ${r.url()}`);
  });
  p.on('console', (m) => {
    if (m.type() === 'warning' && /hog|làng|phố/i.test(m.text())) canhBao.add(m.text().slice(0, 200));
  });
  p.setDefaultTimeout(9000);
  const E = (f, x) => p.evaluate(f, x),
    cho = (f, x, ms = 9000) => p.waitForFunction(f, x, { timeout: ms }),
    la = (t, d, x) => ok(`${vp}: ${t}`, d, x);
  const o = { p, loi, vp, w, h, E, cho, la, dong: g.dong };
  o.chup = (n) => p.screenshot({ path: `${ANH}k-${vp}-${n}.jpg`, type: 'jpeg', quality: 82 });
  o.chupTrai = () => E(() => JSON.stringify(trai.S));
  /** Một bước đổi trại: chụp trước, làm, chụp sau, soi bằng luật máy chủ, không được đổi Sickle và phải lưu rồi. */
  o.buoc = async (ten, lam) => {
    await E(() => {
      trai.S.t = 0.3;
    });
    const a = await o.chupTrai();
    await lam();
    const b = await o.chupTrai();
    soiCap(vp, ten, a, b);
    const A = JSON.parse(a),
      B = JSON.parse(b);
    la(`"${ten}" không đổi Sickle`, A.xu === B.xu, [A.xu, B.xu]);
    const l = await E((k) => JSON.parse(localStorage.getItem(k)), KHOA),
      bo = (s) => JSON.stringify([s?.hog, s?.hogthu, s?.bag, s?.co]);
    la(`"${ten}" đã lưu`, bo(l) === bo(B), [bo(l).slice(0, 200), bo(B).slice(0, 200)]);
  };
  o.dongBang = () =>
    E(() => {
      const d = document.querySelector('#sheet');
      if (d.open) d.close();
    });
  o.ngay = (n) =>
    E((n) => {
      trai.S.day += n;
      trai.S.t = 0.3;
    }, n);
  o.ketThuc = async () => {
    la('không báo lỗi', !loi.length, loi.slice(0, 4));
    await g.dong();
  };
  o.gon = async (t) => {
    const r = await E(() => {
      const B = document.querySelector('#sheet'),
        k = B.getBoundingClientRect(),
        L = [...B.querySelectorAll('button,p,b,small,span,li,h2')].filter((e) => {
          const q = e.getBoundingClientRect();
          return (
            q.width &&
            !e.closest('summary small, .choNgoai') /* dòng tóm tắt cắt bằng dấu ba chấm, dải kéo ngang */ &&
            (q.right > k.right + 1 || q.left < k.left - 1)
          );
        });
      return [B.open, B.scrollWidth - B.clientWidth, L.slice(0, 3).map((e) => e.textContent.slice(0, 40))];
    });
    la(`${t} vừa khung`, r[0] && r[1] <= 1 && !r[2].length, r);
  };
  o.moQuan = async () => {
    await E(() => trai.hogBang.moQuan());
    await cho(() => document.querySelector('#sheet').open && !!document.querySelector('#sheet .hogQuan'));
    await p.waitForTimeout(250);
  };
  return o;
}
/** Đợi máy quay đứng yên. */
const dungMay = (p) =>
  p.evaluate(
    () =>
      new Promise((ok) => {
        let c = trai.cam.position.clone(),
          n = 0,
          m = 0;
        const xem = () => {
          n = !trai.view.film && trai.cam.position.distanceTo(c) < 0.002 ? n + 1 : 0;
          c = trai.cam.position.clone();
          n > 4 || ++m > 400 ? ok() : requestAnimationFrame(xem);
        };
        xem();
      }),
  );
const choPho = async (o, trong) => {
  await o.cho(
    (v) =>
      trai.G.pho.o === v &&
      document.body.classList.contains('oLang') === v &&
      document.querySelector('#luaFloo')?.hidden !== false,
    trong,
    25000,
  );
  await o.p.waitForTimeout(400);
};
/** Giao diện đúng với nơi đang đứng. */
async function soiNoi(o, t, trong) {
  const r = await o.E(() => {
    const hien = (s) => {
      const e = document.querySelector(s);
      if (!e || e.hidden) return false;
      const q = e.getBoundingClientRect(),
        c = getComputedStyle(e);
      return q.width > 0 && c.visibility !== 'hidden' && c.display !== 'none';
    };
    return {
      canh: document.body.classList.contains('canh'),
      oLang: document.body.classList.contains('oLang'),
      pho: trai.G.pho.o,
      khay: hien('footer'),
      so: hien('#trai'),
      thanh: hien('#phoLang'),
      ve: hien('#phoLang [data-ve]'),
      lac: trai.folk.all.filter((q) => q.x > 320).map((q) => q.ten),
    };
  });
  o.la(`${t}: hết lớp canh`, !r.canh, r);
  o.la(`${t}: đúng nơi (${trong ? 'phố' : 'trại'})`, r.pho === trong && r.oLang === trong, r);
  if (trong) o.la(`${t}: thanh của phố dùng được, khay trại ẩn`, r.thanh && r.ve && !r.khay && !r.so, r);
  else {
    o.la(`${t}: khay và Sổ trại hiện`, r.khay && r.so && !r.thanh, r);
    o.la(`${t}: không ai còn đứng ở phố`, !r.lac.length, r.lac);
  }
}
/** Xem một cảnh tới hết bằng cách chạm qua từng câu. Trả về các câu đã nghe. */
async function xemCanh(o, ten, anh = {}) {
  const { p, E, w, h, la } = o,
    cau = [];
  await o.cho((t) => trai.dang === t, `hog${ten}`, 30000);
  let cu = '',
    lua = false,
    dem = 0;
  const t = Date.now();
  for (;;) {
    const r = await E(() => {
      const l = document.querySelector('#loi'),
        f = document.querySelector('#luaFloo');
      return {
        dang: trai.dang,
        chay: trai.chay,
        loi: l.hidden ? '' : `${l.querySelector('b').textContent}|${l.querySelector('p').textContent}`,
        vong: !l.hidden && l.classList.contains('vong'),
        pho: trai.G.pho.o,
        lua: !!f && !f.hidden,
      };
    });
    if (!r.dang) break;
    if (r.chay) {
      la(`cảnh ${ten}: không bị bỏ qua`, false);
      break;
    }
    if (r.lua && !lua && anh.lua) {
      lua = true;
      await p.waitForTimeout(150);
      await o.chup(anh.lua);
    }
    if (r.loi && r.loi !== cu) {
      cu = r.loi;
      const [ai, loi] = r.loi.split('|');
      cau.push({ ai, loi, vong: r.vong, pho: r.pho });
      await p.waitForTimeout(r.pho && dem++ === 0 ? 500 : 260);
      /* mặt người đang nói phải ló ra khỏi bong bóng của chính mình (người không có mặt thì bỏ qua) */
      if (!r.vong) {
        const key = [...LOI5[ten].canh, ...(LOI5[ten].canh2 ?? [])].find((q) => q[1] === loi)?.[0];
        const che = await E((k) => {
          const l = document.querySelector('#loi');
          if (l.hidden || !trai.folk.by[k]) return null;
          const [x, y, z] = trai.folk.dau(k),
            [u, v] = trai.toScreen(x, y - 0.45, z),
            b = l.getBoundingClientRect();
          return u > b.left && u < b.right && v > b.top && v < b.bottom
            ? [Math.round(u), Math.round(v), Math.round(b.bottom)]
            : false;
        }, key);
        if (che) {
          cheMat.push(`${o.vp} ${ten} ${key} "${loi.slice(0, 30)}"`);
          la(`LỖI GAME cảnh ${ten}: bong bóng che mặt ${key} đang nói`, false, [loi.slice(0, 30), ...che]);
        }
      }
      if (anh.trai && !r.pho) {
        await o.chup(anh.trai);
        delete anh.trai;
      }
      if (anh.pho && r.pho && !r.vong) {
        await o.chup(anh.pho);
        delete anh.pho;
      }
      if (anh.vong && r.vong) {
        await o.chup(anh.vong);
        delete anh.vong;
      }
      if (r.vong) {
        const q = await E(() => {
          const e = document.querySelector('#loi');
          if (e.hidden) return null;
          const b = e.getBoundingClientRect();
          return b.width > 0 && b.left >= -1 && b.right <= innerWidth + 1 && b.top >= 0 && b.bottom <= innerHeight + 1;
        });
        if (q === false) la(`cảnh ${ten}: bong bóng tiếng nói nằm trong màn`, false);
      }
      await p.mouse.click(w * 0.5, h * 0.93);
    } else await p.waitForTimeout(120);
    if (Date.now() - t > 100000) {
      la(`cảnh ${ten}: hết trong 100 giây`, false, cau.length);
      break;
    }
  }
  const c = LOI5[ten],
    tat = [...c.canh, ...(c.canh2 ?? [])],
    co = cau.map((q) => q.loi),
    thieu = tat.map((q) => q[1]).filter((l) => !co.includes(l));
  la(`cảnh ${ten}: đủ ${tat.length} câu`, !thieu.length, thieu.slice(0, 2));
  return cau;
}
/** Ghi lại mọi lời nhắc hiện ra, kèm lúc đó đang ở làng hay ở trại. */
const ghiNhac = (f) =>
  f.evaluate(() => {
    const L = (window.LN = []),
      h = document.querySelector('#hint');
    new MutationObserver(() => {
      const t = h.classList.contains('on') ? h.textContent : '';
      if (t && L.at(-1)?.[0] !== t) L.push([t, trai.G.pho.o]);
    }).observe(h, { attributes: true, childList: true, characterData: true, subtree: true });
  });
const nhac = (f, re) => f.evaluate((re) => window.LN.filter(([t]) => new RegExp(re).test(t)).map(([, o]) => o), re);
/** Tên hiện trên bong bóng, chép từ TEN trong main.js. */
const TEN_NGUOI = {
  molly: 'Bác Molly',
  arthur: 'Bác Arthur',
  ron: 'Ron',
  ginny: 'Ginny',
  fred: 'Fred',
  george: 'George',
  percy: 'Percy',
  charlie: 'Charlie',
  bill: 'Bill',
  harry: 'Harry',
  hermione: 'Hermione',
  luna: 'Luna',
  hagrid: 'Bác Hagrid',
  fleur: 'Fleur',
  neville: 'Neville',
};
/** Bong bóng lời lúc này: nó che mặt người đang nói bao nhiêu (0..1), có đè nút Bỏ qua không. */
const doBong = (E) =>
  E((TEN) => {
    const l = document.querySelector('#loi');
    if (l.hidden || l.classList.contains('vong') || !trai.dang) return null;
    const ten = l.querySelector('b').textContent,
      b = l.getBoundingClientRect(),
      nut = document.querySelector('#qua').getBoundingClientRect(),
      de = ([a, t, c, d]) =>
        (Math.max(0, Math.min(b.right, c) - Math.max(b.left, a)) *
          Math.max(0, Math.min(b.bottom, d) - Math.max(b.top, t))) /
        ((c - a) * (d - t));
    const p = trai.folk.all.find((q) => q.on && TEN[q.ten] === ten);
    if (!p) return null;
    const [x, y, z] = trai.folk.dau(p.ten),
      [a, t] = trai.toScreen(x, y, z),
      cao = Math.max(24, trai.folk.mat(p.ten) * (trai.toScreen(p.x, p.x > 320 ? 0.05 : 0, p.z)[1] - t));
    return {
      ten,
      mat: de([a - cao * 0.3, t + cao * 0.2, a + cao * 0.3, t + cao * 0.85]),
      qua: de([nut.left, nut.top, nut.right, nut.bottom]) > 0,
      k: ['trai', 'phai', 'duoi'].find((k) => l.classList.contains(k)) ?? 'tren',
    };
  }, TEN_NGUOI);

/** Chuyện của trại không xảy ra khi đang ở làng; về trại thì có đủ. */
async function choVe(vp) {
  const vaoLang = async (o) => {
      await o.E(() => trai.G.pho.vao());
      await choPho(o, true);
    },
    veTraiHan = async (o) => {
      await o.E(() => trai.G.pho.ve());
      await choPho(o, false);
    };
  {
    const o = await mo(vp, toiChang(2), '?canh=0&tet=1'),
      { p, E, la } = o;
    try {
      await o.cho(() => !!trai.hoiTet?.h && !!trai.S.tet?.neu, null, 30000);
      await p.waitForTimeout(2500);
      await o.dongBang();
      await o.ngay(8);
      /* từ mùng 1 mới có xông đất */
      await p.waitForTimeout(2500);
      await o.dongBang();
      await o.cho(() => !trai.dang && !trai.view.film, null, 30000);
      await ghiNhac(p);
      /* C3: gọi về lúc còn đang sang */
      await vaoLang(o);
      await veTraiHan(o); /* phố đã tải, lần sang sau mới thử */
      {
        await E(() => {
          void trai.G.pho.vao();
        });
        await o.cho(() => trai.G.pho.o);
        await E(() => trai.G.pho.ve());
        await p.waitForTimeout(2500);
        la('gọi về lúc lửa sang chưa tắt thì vẫn về tới trại', !(await E(() => trai.G.pho.o)));
      }
      await vaoLang(o);
      /* B3: tiếng của sân trại */
      await E(() => {
        window.TIENG = 0;
        const s = trai.G.snd;
        for (const k of ['coin', 'moo', 'ga', 'be']) {
          const f = s[k].bind(s);
          s[k] = (...a) => {
            window.TIENG++;
            return f(...a);
          };
        }
        for (const q of trai.S.plots) Object.assign(q, { crop: 'lua', g: 0.999, wet: 1 });
      });
      await p.waitForTimeout(2500);
      la(
        'ở làng: lúa chín không kêu tiếng của sân trại',
        await E(() => trai.S.plots.every((q) => q.g >= 1) && window.TIENG === 0),
        await E(() => [window.TIENG, trai.S.plots.map((q) => q.g)]),
      );
      /* B5: quà Tết và khách xông đất */
      const mon = await E(() => {
        const k = Object.keys(trai.R.ITEMS).find((k) => trai.R.ITEMS[k].ky === 'tet' && k !== 'neu');
        trai.S.co[k] = 1;
        trai.hoiTet.quaVe([], k);
        trai.hoiTet.khachToi('Bạn Thử');
        return k;
      });
      await p.waitForTimeout(6500);
      la('ở làng: quà Tết chưa bật bảng', !(await E(() => document.querySelector('#sheet').open)), mon);
      la('ở làng: chưa báo khách xông đất', !(await nhac(p, 'xông đất')).length);
      /* B7: việc tay xong ở làng, lời nhắc đợi về */
      await veTraiHan(o);
      await p.waitForTimeout(3000);
      la('về trại: quà Tết hiện ra', await E(() => document.querySelector('#sheet').open), mon);
      la(
        'về trại: nghe khách xông đất, đúng một lần ở trại',
        JSON.stringify(await nhac(p, 'xông đất')) === '[false]',
        await nhac(p, 'xông đất'),
      );
      await o.dongBang();
      /* B6: cảnh của trại nổ ra lúc đang ở làng */
      await vaoLang(o);
      await E(() => {
        void trai.dien('mua');
      });
      await o.cho(() => trai.dang === 'mua' && !document.querySelector('#loi').hidden, null, 20000);
      la(
        'cảnh của trại đưa người chơi về trại trước',
        await E(() => !trai.G.pho.o && !document.body.classList.contains('oLang')),
      );
      /* C2 + Bỏ qua: hết trong chừng một giây */
      {
        const t = Date.now();
        await p.click('#qua');
        await o.cho(() => !trai.dang, null, 20000);
        la('Bỏ qua hết cảnh trong chừng một giây', Date.now() - t < 2000, Date.now() - t);
      }
      la(
        'không diễn cảnh thì nút Bỏ qua không bấm được',
        await E(() => {
          const b = document.querySelector('#qua');
          b.click();
          return getComputedStyle(b).visibility === 'hidden' && !trai.chay && !trai.snd.im;
        }),
      );
    } catch (e) {
      la('chuyện đợi về trại chạy trọn', false, String(e.message).slice(0, 400));
      await o.chup('zz-hong-cho').catch(() => 0);
    }
    await o.ketThuc();
  }
  /* B4 lễ trao cúp và B7 việc tay */
  {
    const s = toiChang(3);
    s.day += 7;
    const o = await mo(vp, s),
      { p, E, la } = o;
    try {
      await p.waitForTimeout(1500);
      await ghiNhac(p);
      await vaoLang(o);
      await E(() => {
        const v = trai.H5.viec5(trai.S);
        for (let i = v.co; i < v.n; i++) trai.R.dem(trai.S, v.k);
      });
      await p.waitForTimeout(3500);
      la('ở làng: chưa nhắc xong việc tay', !(await nhac(p, 'Xong việc tay cho làng')).length);
      await veTraiHan(o);
      await p.waitForTimeout(2500);
      la(
        'về trại: nhắc xong việc tay',
        JSON.stringify(await nhac(p, 'Xong việc tay cho làng')) === '[false]',
        await nhac(p, 'Xong việc tay cho làng'),
      );
      await vaoLang(o);
      await E(async () => {
        if (!trai.S.do.some((q) => q.k === 'cupnha')) trai.S.do.push({ k: 'cupnha', i: 8, j: 8, r: 0, cu: 1 });
        await trai.layCup(true);
        trai.S.cup.xem = '2000-01-01';
      });
      await p.waitForTimeout(3500);
      la(
        'ở làng: lễ trao cúp chưa bật',
        await E(() => !document.querySelector('#sheet').open && trai.S.cup.xem === '2000-01-01'),
      );
      await veTraiHan(o);
      const co = await o
        .cho(() => document.querySelector('#sheet').open && trai.S.cup.xem !== '2000-01-01', null, 15000)
        .then(
          () => true,
          () => false,
        );
      la('về trại: lễ trao cúp hiện ra', co);
    } catch (e) {
      la('cúp và việc tay đợi về chạy trọn', false, String(e.message).slice(0, 400));
    }
    await o.ketThuc();
  }
}
/** Một cảnh cũ của trại: bong bóng không che mặt người đang nói, không đè nút Bỏ qua, không nhảy chỗ giữa câu. */
async function soiCanhCu(vp, ten) {
  const o = await mo(vp, mau(5)),
    { p, E, la, w, h } = o;
  try {
    await p.waitForTimeout(1200);
    await E((t) => {
      void trai.dien(t);
    }, ten);
    await o.cho((t) => trai.dang === t, ten);
    const t0 = Date.now(),
      xau = [];
    let cu = '',
      cho = null,
      nhay = 0,
      cau = 0;
    while (Date.now() - t0 < 90000 && (await E(() => !!trai.dang))) {
      const t = await E(() =>
        document.querySelector('#loi').hidden ? '' : document.querySelector('#loi p').textContent,
      );
      if (t && t !== cu) {
        cu = t;
        cau++;
        await p.waitForTimeout(800);
        const a = await doBong(E);
        await p.waitForTimeout(400);
        const b = await doBong(E);
        if (a && b && a.ten === b.ten && a.k !== b.k) nhay++;
        if (a && (a.mat > 0.15 || a.qua)) xau.push([t.slice(0, 24), a]);
        if (cau === 2) await o.chup(`60-canh-${ten}`);
        await p.mouse.click(w * 0.5, h * 0.95);
      } else await p.waitForTimeout(150);
    }
    la(`cảnh ${ten}: có lời`, cau > 1, cau);
    la(`cảnh ${ten}: bong bóng không che mặt người nói, không đè Bỏ qua`, !xau.length, xau.slice(0, 3));
    la(`cảnh ${ten}: bong bóng không nhảy giữa câu`, !nhay, nhay);
  } catch (e) {
    la(`cảnh ${ten} chạy trọn`, false, String(e.message).slice(0, 300));
  }
  await o.ketThuc();
}
/** Món trên phố đổi theo chặng: đèn đồng bưu cục, dây đèn phố, bàn trước quán, tấm biển. */
const monPho = (E) =>
  E(() => {
    const K = trai.G.pho.ban.khoi;
    return {
      den: +K.buucuc_den.material.u.uGlow.value.toFixed(2),
      day: K.pho_hoi.visible,
      ban: K.quan_ban.visible,
      bien: K.buucuc_bien.visible,
      cao: +K.buucuc_bien.position.y.toFixed(2),
    };
  });
/** Phố ở từng chặng, biển và đèn đổi đúng câu trong cảnh, bỏ qua cảnh hay diễn ở trại thì vẫn ra trạng thái đúng. */
async function soiPhoDoi(vp) {
  for (const [b, dung] of [
    [2, { den: 0, day: false, ban: false, bien: false, cao: 0 }],
    [4, { den: 0, day: false, ban: true, bien: false, cao: 0 }],
    [5, { den: 0, day: false, ban: true, bien: true, cao: 0 }],
    [7, { den: 1, day: true, ban: true, bien: true, cao: 0 }],
  ]) {
    const o = await mo(vp, toiChang(b)),
      { p, E, la } = o;
    try {
      await E(() => trai.G.pho.vao());
      await choPho(o, true);
      await dungMay(p);
      const r = await monPho(E);
      la(`phố ở b = ${b}`, JSON.stringify(r) === JSON.stringify(dung), r);
      await o.chup(`70-pho-b${b}`);
      if (b === 5) {
        const q = await E(() => {
          const t = trai.folk.by.percy;
          return trai.toScreen(t.x, 1.1, t.z);
        });
        await p.mouse.click(...q);
        await p.waitForTimeout(600);
        la(
          'chạm Percy vẫn mở bưu cục',
          await E(() => document.querySelector('#sheet').open && !!document.querySelector('#sheet [data-buuthe]')),
        );
      }
    } catch (e) {
      la(`phố ở b = ${b} chạy trọn`, false, String(e.message).slice(0, 300));
    }
    await o.ketThuc();
  }
  for (const [id, b, khoa, cau] of [
    ['tapsu', 5, 'bien', 'Vậy là nhờ bọn em nhé'],
    ['den', 7, 'den', 'Sổ đã ghi, cú đã ăn'],
  ]) {
    for (const bo of [false, true]) {
      const o = await mo(vp, toiChang(b)),
        { p, E, la, w, h } = o;
      try {
        await E(() => trai.G.pho.vao());
        await choPho(o, true);
        await E((t) => {
          void trai.dien(t);
        }, `hog${id}`);
        await o.cho(() => !document.querySelector('#loi').hidden, null, 20000);
        la(`cảnh ${id}: đầu cảnh chưa đổi`, !(await monPho(E))[khoa], await monPho(E));
        if (bo) {
          await p.click('#qua');
          await o.cho(() => !trai.dang, null, 20000);
        } else {
          let cu = '',
            truoc = '',
            sau = null;
          const t = Date.now();
          while (Date.now() - t < 90000 && (await E(() => !!trai.dang))) {
            const loi = await E(() =>
              document.querySelector('#loi').hidden ? '' : document.querySelector('#loi p').textContent,
            );
            if (loi && loi !== cu) {
              truoc = cu;
              cu = loi;
              const m = await monPho(E);
              if (loi.startsWith(cau) && id === 'tapsu') {
                await p.waitForTimeout(900);
                const n = await monPho(E);
                la('biển treo đúng câu của Fred', n.bien && n.cao === 0, n);
                await o.chup('71-treo-bien');
              } else if (truoc.startsWith(cau) && id === 'den') {
                sau = m;
                await o.chup('72-den-sang');
              } else if (!truoc.startsWith(cau) && sau === null && !loi.startsWith(cau))
                la(`cảnh ${id}: trước câu đó chưa đổi`, !m[khoa], [loi.slice(0, 20), m]);
              else if (id === 'den' && loi.startsWith(cau)) la('cảnh den: lúc Percy xin phép đèn còn tắt', !m.den, m);
              if (id === 'tapsu' && loi.startsWith(cau)) sau = await monPho(E);
              await p.waitForTimeout(300);
              await p.mouse.click(w * 0.5, h * 0.95);
            } else await p.waitForTimeout(100);
          }
          if (id === 'den') la('cảnh den: câu sau đợi đèn sáng hẳn', sau?.den >= 0.9, sau);
        }
        await p.waitForTimeout(1500);
        const r = await monPho(E);
        la(
          `cảnh ${id}${bo ? ' bỏ qua' : ''}: xong thì đúng trạng thái`,
          r.bien && r.cao === 0 && (id !== 'den' || (r.den === 1 && r.day)),
          r,
        );
      } catch (e) {
        la(`cảnh ${id} đổi phố chạy trọn`, false, String(e.message).slice(0, 300));
      }
      await o.ketThuc();
    }
  }
  /* hình phố tải hỏng: cảnh diễn ở trại, lần sang sau phố đã đúng */
  {
    const o = await mo(vp, toiChang(7)),
      { p, E, la } = o;
    await p.route(/assets\/hog1\//, (r) => r.abort());
    try {
      await E(() => {
        void trai.dien('hogden');
      });
      await o.cho(() => !document.querySelector('#loi').hidden, null, 30000);
      la('phố hỏng: cảnh den diễn ở trại', await E(() => !trai.G.pho.o));
      await p.click('#qua');
      await o.cho(() => !trai.dang, null, 20000);
      await p.unroute(/assets\/hog1\//);
      await E(() => trai.G.pho.vao());
      await choPho(o, true);
      const r = await monPho(E);
      la('phố hỏng rồi tải lại: đèn sáng, biển treo', r.den === 1 && r.day && r.bien && r.cao === 0, r);
    } catch (e) {
      la('diễn ở trại rồi sang phố chạy trọn', false, String(e.message).slice(0, 300));
    }
    await o.dong();
  }
}
/** Chạm thật vào một nơi trên phố: đưa máy quay tới rồi bấm vào chỗ khối đó đang hiện. */
async function chamPho(o, k) {
  const { p, E, la } = o;
  await E((k) => {
    const P = trai.G.pho.ban,
      b = P.hop3[k];
    trai.view.pan.x = (b.min.x + b.max.x) / 2;
    P.khep();
  }, k);
  await dungMay(p);
  const q = await E((k) => {
    const b = trai.G.pho.ban.hop3[k],
      con = document.querySelector('#view');
    for (const fy of [0.4, 0.55, 0.25, 0.7, 0.12])
      for (const fx of [0.5, 0.35, 0.65, 0.2, 0.8, 0.92, 0.08]) {
        const [x, y] = trai.toScreen(
          400 + b.min.x + fx * (b.max.x - b.min.x),
          b.min.y + fy * (b.max.y - b.min.y),
          b.max.z,
        );
        if (x > 4 && x < innerWidth - 4 && y > 4 && y < innerHeight - 4 && document.elementFromPoint(x, y) === con)
          return [x, y];
      }
    return null;
  }, k);
  if (!la(`thấy được ${k} để chạm`, !!q)) return false;
  await p.mouse.click(...q);
  await p.waitForTimeout(350);
  return true;
}
const moSoTrai = async (o) => {
  await o.dongBang();
  await o.p.click('#trai');
  await o.cho(() => document.querySelector('#sheet').open);
  await o.p.waitForTimeout(250);
  const t = o.p.locator('#sheet .theSo [data-the=nay]');
  if (await t.count()) await t.click();
  await o.p.waitForTimeout(200);
  for (const s of await o.p.$$('#sheet details.ngan:not([open])>summary'))
    await s.click(); /* ngăn Tuần này, Đường dài gập sẵn */
};

/** Bày các món đã được tặng ra sân bằng khay Xây thật. */
async function bayQuaKhay(o, ds) {
  const { p, E, la } = o;
  for (const k of ds) {
    await o.dongBang();
    await p.click('#xay');
    await p.waitForTimeout(700);
    const m = p.locator(`#khay [data-mon="${k}"]`);
    if (!la(`khay Xây có ${k}`, (await m.count()) === 1)) {
      await E(() => trai.xay.close());
      continue;
    }
    await m.scrollIntoViewIfNeeded();
    await o.buoc(`bày ${k}`, async () => {
      await m.click();
      await o.cho(() => !!trai.xay.cam);
      await p.waitForTimeout(500);
      await p.locator('[data-v=dat]').click();
      await p.waitForTimeout(400);
      if (await E(() => !!trai.xay.cam)) await p.locator('[data-v=huy]').click();
    });
    la(`${k} đã nằm trong sân`, await E((k) => trai.S.do.some((q) => q.k === k), k));
    await p.click('#xongXay');
    await p.waitForTimeout(300);
  }
}

/* ---- làm một chặng ---- */
/** Gửi mọi gói đang gửi được qua bưu cục, tối đa n gói. */
async function guiQuaBang(o, n = 99) {
  const { p, E } = o;
  let gui = 0;
  while (gui < n) {
    const id = await E(() => trai.H5.thuCho(trai.S).find((i) => !Object.keys(trai.H5.thieuThu(trai.S, i)).length));
    if (!id) break;
    await E(() => trai.hogBang.moBuuCuc('toi'));
    await p.locator(`#sheet [data-la="${id}"]`).click();
    await p.locator('#sheet [data-gui]').waitFor();
    await o.buoc(`gửi gói ${id}`, async () => {
      await p.locator('#sheet [data-gui]').click();
      await o.cho(() => !!document.querySelector('#sheet [data-buuthe]'));
    });
    gui++;
  }
  return gui;
}
/** Làm việc tay của chặng đang làm bằng đúng nút trên màn hình. */
async function viecTay(o, k, anh) {
  const { p, E, la } = o;
  await o.moQuan();
  const nut = p.locator(`#sheet [data-tay="${k}"]`);
  if (!la(`có nút làm việc ${k}`, (await nut.count()) === 1)) return;
  await nut.click();
  if (k === 'xep') {
    await choPho(o, true);
    await p.locator('#sheet .dongThu').waitFor();
    await p.waitForTimeout(300);
    await o.gon('bảng xếp thư');
    await o.buoc('xếp mười hai lá', async () => {
      for (let i = 0; i < 12; i++) {
        await p.locator('#sheet .dongThu').dispatchEvent('pointerdown', { button: 0 });
        await p.waitForTimeout(i === 5 ? 520 : 90);
        if (i === 5 && anh) await o.chup(anh);
      }
    });
    await p.locator('#sheet [data-quan]').waitFor();
    la('đếm đủ 12 lá', (await p.locator('#sheet .hogDem b').textContent()) === '12');
    await p.locator('#sheet [data-quan]').click();
    await p.waitForTimeout(300);
  } else if (k === 'khuay') {
    await E(() => {
      const { S, R } = trai;
      R.takeBread(S, 'vac');
      S.vac.kind = null;
      S.vac.cho = [];
      S.vac.ready = null;
    });
    await E(() => trai.moLo('vac'));
    await p.waitForTimeout(300);
    await p.locator('#sheet [data-k="keo"]').click();
    await p.waitForTimeout(300);
    const e = p.locator('#sheet [data-khuay] svg');
    if (!la('mặt vạc hiện ra', (await e.count()) === 1)) return;
    await e.scrollIntoViewIfNeeded();
    const b = await e.boundingBox(),
      x = b.x + b.width / 2,
      y = b.y + b.height / 2,
      r = b.width * 0.28;
    await o.buoc('khuấy vạc', async () => {
      await p.mouse.move(x + r, y);
      await p.mouse.down();
      for (let q = 0; q <= 96; q++) {
        const a = -(q / 24) * Math.PI * 2;
        await p.mouse.move(x + Math.cos(a) * r, y + Math.sin(a) * r);
      }
      await p.mouse.up();
      await p.waitForTimeout(600);
    });
  } else {
    await o.cho(() => trai.mayAnh.on);
    await p.waitForTimeout(1500);
    for (let i = 0; i < 2; i++)
      await o.buoc(`chụp ảnh ${i + 1}`, async () => {
        await o.cho(() => !trai.mayAnh.dangIn, null, 12000);
        await p.locator('.bam').click();
        await p.waitForTimeout(900);
        await E(() => document.querySelector('.tamAnh .go')?.click());
        await p.waitForTimeout(400);
      });
    await E(() => trai.mayAnh.dong());
  }
  await o.dongBang();
  await p.waitForTimeout(200);
  la(`việc ${k} tính đủ`, await E(() => trai.H5.viec5(trai.S)?.du === true), await E(() => trai.H5.viec5(trai.S)));
}
/** Làm trọn chặng i qua giao diện. that: việc tay làm bằng điều khiển thật; không thì ghi sổ đếm. */
async function lamChang(o, i, that, anh = {}) {
  const { p, E, la } = o,
    c = H.CHANG5[i];
  await o.moQuan();
  await o.gon(`bảng chặng ${c.id}`);
  const dau = await p.locator('#sheet .hogQuan small').first().textContent();
  la(`bảng nói chặng ${i + 1}`, dau.includes(`chặng ${i + 1} trên 7`), dau);
  if (anh.bang) await o.chup(anh.bang);
  for (const [g, n] of Object.entries(c.need)) {
    const b = p.locator(`#sheet [data-gop="${g}"]`);
    if (!la(`${c.id}: có nút góp ${g}`, (await b.count()) === 1)) continue;
    await o.buoc(`${c.id}: góp ${g}`, async () => {
      await b.click();
      await p.waitForTimeout(80);
    });
    la(`${c.id}: góp đủ ${g}`, await E(([g, n]) => trai.H5.daGop5(trai.S, g) === n, [g, n]));
  }
  if (c.viec) {
    if (that) await viecTay(o, c.viec[0], anh.viec);
    else
      await E(
        ([k, key]) => {
          const v = trai.H5.viec5(trai.S);
          if (k === 'xep') while (trai.H5.xepThu(trai.S));
          else for (let q = v.co; q < v.n; q++) trai.R.dem(trai.S, k);
          localStorage.setItem(key, JSON.stringify(trai.S));
        },
        [c.viec[0], KHOA],
      );
  }
  if (c.thu) {
    for (let q = 0; q < 60 && (await E(() => trai.H5.thuCan5(trai.S)?.du === false)); q++)
      if (!(await guiQuaBang(o, c.thu - (await E(() => trai.H5.soThuGui(trai.S)))))) await o.ngay(1);
    la(`${c.id}: đủ ${c.thu} thư`, await E(() => trai.H5.thuCan5(trai.S)?.du === true));
  }
  const con = await E(() => trai.H5.conNgay5(trai.S));
  await o.dongBang();
  if (con) {
    await o.moQuan();
    la(`${c.id}: chưa tới hẹn thì nút Xong khoá`, await p.locator('#sheet [data-xong]').isDisabled(), con);
    await o.dongBang();
    await o.ngay(con);
  }
  await o.moQuan();
  la(
    `${c.id}: nút Xong mở`,
    await p.locator('#sheet [data-xong]').isEnabled(),
    await p.locator('#sheet [data-xong]').textContent(),
  );
  const quaTruoc = c.qua ? await E((k) => trai.R.stock(trai.S, k), c.qua) : 0;
  let cau = [];
  await o.buoc(`${c.id}: xong chặng và xem cảnh`, async () => {
    await p.locator('#sheet [data-xong]').click();
    await p.waitForTimeout(150);
    const l = await E((k) => JSON.parse(localStorage.getItem(k)).hog.b, KHOA);
    la(`${c.id}: lưu ngay khi xong chặng`, l === i + 1, l);
    cau = await xemCanh(o, c.id, { ...anh.canh });
  });
  await p.waitForTimeout(700);
  la(`${c.id}: sang chặng sau`, (await E(() => trai.H5.buoc5(trai.S))) === i + 1);
  if (c.qua) la(`${c.id}: nhận quà ${c.qua}`, (await E((k) => trai.R.stock(trai.S, k), c.qua)) === quaTruoc + 1);
  return cau;
}

/* ================= các phần ================= */
const PHAN_LAM = {
  async nen() {
    /* bảng hình của phố khớp với tệp đã nướng */
    const A = new URL('../assets/', import.meta.url),
      co = Object.keys((await import(new URL('hog1/luoi.js', A))).default.nhom),
      L = BO.hog1;
    ok(
      'mọi tên trong BO.hog1 có lưới',
      L.every((k) => co.includes(k)),
      L.filter((k) => !co.includes(k)),
    );
    ok(
      'lưới nào của hog1 cũng có trong BO.hog1',
      co.every((k) => L.includes(k)),
      co.filter((k) => !L.includes(k)),
    );
    ok('BO.hog1 không nằm trong vòng lặp của bảng', !Object.keys(BO).includes('hog1'));
    console.log(`     hog1: ${L.length} tên trong bảng, ${co.length} lưới`);
    for (const vp of KHUNG) {
      /* tải lười: trại mới, và trại đã đủ lượt mà chưa mở chương */
      for (const [ten, s] of [
        ['trại mới', null],
        ['trại chưa tới lượt', mau(4)],
      ]) {
        const o = await mo(vp, s);
        await o.p.waitForTimeout(4500);
        const r = await o.E(() => performance.getEntriesByType('resource').map((e) => e.name)),
          xau = r.filter((n) => /hogpho|hogbang|hogcanh|hogtruyen|\/hog\.css|assets\/hog1\/|assets\/hogqua\//.test(n));
        o.la(`${ten}: không tải gì của làng`, !xau.length, xau);
        o.la(
          `${ten}: luật hogluat.js tải sẵn (đối chứng)`,
          r.some((n) => /hogluat/.test(n)),
          r.length,
        );
        o.la(
          `${ten}: không có bong bóng thư`,
          !(await o.p.locator('.pin[aria-label="Thư của bà Rosmerta"]').isVisible()),
        );
        await o.ketThuc();
      }
      /* thư mở chương */
      const o = await mo(vp, mau(5)),
        { p, E, la } = o,
        pin = p.locator('.pin[aria-label="Thư của bà Rosmerta"]');
      la('đủ lượt, chưa mở', await E(() => trai.H5.hogDuoc(trai.S) && !trai.H5.hogMo(trai.S)));
      try {
        await pin.waitFor({ state: 'visible', timeout: 12000 });
      } catch {
        la('có bong bóng thư của bà Rosmerta', false, await E(() => trai.pinCho?.map((q) => q[0])));
        await o.ketThuc();
        continue;
      }
      await pin.click({ force: true });
      await p.locator('#sheet .thuHog').waitFor();
      await p.waitForTimeout(500);
      await o.gon('thư bà Rosmerta');
      await o.chup('01-thu-rosmerta');
      await o.buoc('mở chương', async () => {
        await p.locator('#sheet [data-xong]').click();
        await p.waitForTimeout(400);
      });
      la('chương đã mở', await E(() => trai.H5.hogMo(trai.S) && trai.H5.buoc5(trai.S) === 0));
      la('bong bóng thư biến mất', !(await pin.isVisible()));
      /* bong bóng làng: vừa nhận chương thì hiện, mở bảng rồi thì lui, sang ngày mới lại nhắc */
      {
        const lang = p.locator('.pin[aria-label="Làng Hogsmeade"]'),
          hien = () =>
            lang.waitFor({ state: 'visible', timeout: 6000 }).then(
              () => true,
              () => false,
            );
        la('vừa nhận chương: có bong bóng làng', await hien());
        const kho = await E(() => {
          const b = {};
          for (const g in trai.H5.thieu5(trai.S)) {
            b[g] = trai.S.bag[g];
            trai.S.bag[g] = 0;
          }
          return b;
        });
        /* kho mẫu đầy thì bong bóng ở lại là đúng, vì góp được ngay: cất hàng đi rồi mới soi */
        await o.moQuan();
        await o.dongBang();
        await p.waitForTimeout(1200);
        la('mở bảng rồi: bong bóng làng lui', !(await lang.isVisible()));
        await E((b) => Object.assign(trai.S.bag, b), kho);
        la('đủ hàng góp: bong bóng làng hiện lại', await hien());
        await o.ngay(1);
        la('sang ngày mới: bong bóng làng nhắc lại', await hien());
        await o.ngay(-1);
      }
      /* đối chứng: phép soi phải bắt được bản lưu bị sửa, không thì "được nhận" chẳng nói lên gì */
      {
        const a = await o.chupTrai(),
          x = JSON.parse(a);
        x.hog.gop = { lua: 31 };
        const t = chuyen(a, 10),
          s = chuyen(JSON.stringify(x), 12),
          k = kiem(t, s, t.luc, s.luc);
        la('đối chứng: máy chủ chặn bản lưu bị sửa', k.loi.includes('hog'), k.loi);
      }
      await o.ketThuc();
    }
  },

  async truyen() {
    for (const vp of KHUNG) {
      const dai = vp === 'dt',
        t = Date.now(),
        o = await mo(vp, mau(5)),
        { p, E, la } = o;
      try {
        await E(() => trai.hogBang.moThu());
        await p.locator('#sheet [data-xong]').waitFor();
        await o.buoc('mở chương', async () => {
          await p.locator('#sheet [data-xong]').click();
          await p.waitForTimeout(500);
        });
        await o
          .cho(() => trai.folk.by.fleur?.on, null, 15000)
          .catch(() => 0); /* hình của Fleur tải sau, chưa hiện thì danh sách thiếu người */
        const nha = await E(() =>
          trai.folk.all
            .filter((q) => q.on)
            .map((q) => q.ten)
            .sort()
            .join(),
        );
        for (let i = 0; i < 7; i++) {
          const c = H.CHANG5[i],
            A = {};
          if (dai && (i === 0 || i === 3)) A.bang = `${i === 0 ? '02' : '09'}-bang-chang${i + 1}`;
          if (i === 0)
            A.canh = dai
              ? { trai: '03-canh-cu-trai', lua: '04-canh-cu-lua', vong: '05-canh-cu-vong' }
              : { vong: '05-canh-cu-vong' };
          else A.canh = LOI5[c.id].o === 'pho' ? { pho: `1${i}-canh-${c.id}` } : { trai: `1${i}-canh-${c.id}` };
          if (i === 1 && dai) A.viec = '06-xep-thu-nua';
          const cau = await lamChang(o, i, dai, A);
          if (i === 6) {
            const nhacQua = () =>
              E(() => [
                document.querySelector('#sheet').open,
                /nằm trong khay Xây/.test(document.querySelector('#hint.on')?.textContent ?? ''),
              ]);
            const a = await nhacQua();
            la('chặng cuối của chương năm: lời nhắc quà hiện ngay, không bảng nào che', !a[0] && a[1], a);
          }
          const trong = (LOI5[c.id].canh2 ? LOI5[c.id].o2 : LOI5[c.id].o) === 'pho';
          await soiNoi(o, `sau cảnh ${c.id}`, trong);
          if (i === 0) {
            la(
              'cảnh cu: phần một ở trại, phần hai ở phố',
              cau[0]?.pho === false && cau.at(-1)?.pho === true,
              cau.map((q) => +q.pho).join(''),
            );
            la(
              'cảnh cu: nghe tiếng bà Rosmerta',
              cau.some((q) => q.vong && q.ai === 'Bà Rosmerta'),
            );
          } else
            la(
              `cảnh ${c.id}: diễn đúng nơi`,
              cau.every((q) => q.pho === trong),
              cau.map((q) => +q.pho).join(''),
            );
          if (trong) {
            await o.dongBang();
            await p.locator('#phoLang [data-ve]').click();
            await choPho(o, false);
            await soiNoi(o, `về trại sau cảnh ${c.id}`, false);
          }
          const nay = await E(() =>
            trai.folk.all
              .filter((q) => q.on)
              .map((q) => q.ten)
              .sort()
              .join(),
          );
          la(`sau cảnh ${c.id}: người nhà ở trại như cũ`, nay === nha, [nha, nay]);
          await o.dongBang();
        }
        /* chương xong */
        la(
          'chương năm xong, chương sáu nối ngay',
          await E(
            () =>
              trai.H5.xongChuong(trai.S, 5) &&
              !trai.H5.xongChuong(trai.S, 6) &&
              trai.H5.chang5(trai.S).id === 'so' &&
              trai.S.dem.hog === 7,
          ),
        );
        await o.moQuan();
        la('bảng quán mở chặng của chương sáu', /Công thức thất lạc/.test(await p.locator('#sheet').textContent()));
        await o.gon('bảng khi xong chương');
        await o.chup('20-xong-chuong');
        await o.dongBang();
        await moSoTrai(o);
        la('Sổ trại có dòng của chương sáu', (await p.locator('#sheet [data-di="hog:"]').count()) === 1);
        await o.dongBang();
        await p.waitForTimeout(400);
        {
          const r = await E(() => {
            const e = document.querySelector('.pin[aria-label="Làng Hogsmeade"]');
            return [!e || e.hidden, trai.H5.thuCho(trai.S).length + trai.H5.camOnCho(trai.S).length];
          });
          la(
            'bong bóng Làng chỉ hiện khi có việc hoặc có thư',
            r[0] || r[1] > 0 || (await E(() => trai.H5.buoc5(trai.S) === 7)),
            r,
          );
        }
        await E(() => trai.G.pho.vao());
        await choPho(o, true);
        await dungMay(p);
        await o.chup('21-pho-xong');
        await E(() => trai.G.pho.ve());
        await choPho(o, false);
        la('thư vẫn chạy khi sang chương sáu', await E(() => trai.H5.thuToi(trai.S).length > 0));
        const truoc = await E(() => trai.H5.soThuGui(trai.S));
        if (truoc < 10) {
          for (let q = 0; q < 10 && (await E((n) => trai.H5.soThuGui(trai.S) === n, truoc)); q++)
            if (!(await guiQuaBang(o, 1))) await o.ngay(1);
          la('gửi được thư khi sang chương sáu', await E((n) => trai.H5.soThuGui(trai.S) === n + 1, truoc));
        }
        /* ba món của ba chặng, vừa được tặng ở trên, bày qua khay Xây thật */
        await bayQuaKhay(o, ['hopthu', 'thungbia', 'denbuucuc']);
      } catch (e) {
        la('truyện chạy trọn', false, String(e.message).slice(0, 400));
        await o.chup('zz-hong-truyen').catch(() => 0);
      }
      await o.ketThuc();
      console.log(`     truyện ${vp}: ${Math.round((Date.now() - t) / 1000)} giây`);
    }
  },

  async lang() {
    for (const vp of KHUNG) {
      /* bưu cục còn đóng (xong chặng đầu), đủ hàng và đủ ngày để bong bóng ở trại hiện */
      /* 12 lá đã xếp: bong bóng ở trại chỉ hiện khi đã có việc làm được (hogCho trong main.js) */
      const s = toiChang(1);
      s.day += 7;
      while (H.xepThu(s));
      const o = await mo(vp, s),
        { p, E, la, w, h } = o;
      try {
        await p.waitForTimeout(800);
        const pin = p.locator('.pin[aria-label="Làng Hogsmeade"]');
        try {
          await pin.waitFor({ state: 'visible', timeout: 12000 });
        } catch {
          la('bong bóng Làng Hogsmeade ở trại', false, await E(() => trai.pinCho?.map((q) => q[0])));
        }
        if (await pin.isVisible()) {
          await pin.click({ force: true });
          await p.locator('#sheet [data-sang]').waitFor();
          await p.locator('#sheet [data-sang]').click();
        } else await E(() => trai.G.pho.vao());
        await choPho(o, true);
        await dungMay(p);
        await soiNoi(o, 'tới bằng bong bóng', true);
        await o.chup('30-pho-buu-cuc-dong');
        /* nút Về trại */
        await p.locator('#phoLang [data-ve]').click();
        await choPho(o, false);
        await soiNoi(o, 'về bằng nút', false);
        /* hàng Làng Hogsmeade trong bảng lò sưởi Floo */
        await E(() => void trai.thamBan.mo('di'));
        try {
          await p.locator('#sheet [data-lang]').waitFor({ timeout: 12000 });
          await p.waitForTimeout(300);
          await p.locator('#sheet [data-lang]').click();
          await choPho(o, true);
          await soiNoi(o, 'tới bằng lò Floo', true);
        } catch (e) {
          la('tới bằng hàng trong bảng Floo', false, String(e.message).slice(0, 200));
          await o.dongBang();
          await E(() => trai.G.pho.vao());
          await choPho(o, true);
        }
        /* Esc */
        await p.keyboard.press('Escape');
        await choPho(o, false);
        await soiNoi(o, 'về bằng Esc', false);
        await E(() => trai.G.pho.vao());
        await choPho(o, true);
        await dungMay(p);
        /* quán và bưu cục đóng */
        if (await chamPho(o, 'bacaychoi')) {
          await p
            .locator('#sheet[open] .hogQuan')
            .waitFor()
            .catch(() => 0);
          la(
            'chạm quán mở bảng quán',
            (await p.locator('#sheet[open] [data-xong]').count()) === 1 &&
              (await p.locator('#sheet .hogQuan').textContent()).includes('chặng 2 trên 7'),
          );
          await o.dongBang();
        }
        if (await chamPho(o, 'buucuc')) {
          await p
            .locator('#sheet[open] .hogQuan')
            .waitFor()
            .catch(() => 0);
          la('bưu cục đóng: thấy cảnh bỏ hoang', (await p.locator('#sheet').textContent()).includes(TIEM.buucuc.dong));
          la(
            'bưu cục đóng: không trả lời thư được',
            !(await p.locator('#sheet[open] [data-la], #sheet[open] [data-buuthe], #sheet[open] [data-gui]').count()),
          );
          await o.gon('bưu cục đóng');
          await o.chup('31-buu-cuc-dong');
          await o.dongBang();
        }
        /* bốn tiệm đóng ván */
        for (const k of ['tiem1', 'tiem2', 'tiem3', 'tiem4']) {
          await E(() => {
            const h = document.querySelector('#hint');
            h.textContent = '';
            h.classList.remove('on');
          });
          if (!(await chamPho(o, k))) continue;
          const t = await E(() => [
            document.querySelector('#hint').textContent,
            document.querySelector('#hint').classList.contains('on'),
            document.querySelector('#sheet').open,
          ]);
          la(
            `${k}: lời nhắc đúng của tiệm`,
            t[1] && t[0].startsWith(TIEM[k].ten) && TIEM[k].loi.some((l) => t[0].endsWith(l)) && !t[2],
            t,
          );
          if (k === 'tiem1') await o.chup('32-tiem-dong-van');
        }
        /* kéo là kéo, không phải chạm */
        await E(() => {
          const P = trai.G.pho.ban;
          P.nhinDau();
          document.querySelector('#hint').classList.remove('on');
          document.querySelector('#hint').textContent = '';
        });
        await dungMay(p);
        {
          const x0 = await E(() => trai.view.pan.x);
          await p.mouse.move(w * 0.6, h * 0.45);
          await p.mouse.down();
          await p.mouse.move(w * 0.25, h * 0.45, { steps: 8 });
          await p.mouse.up();
          await p.waitForTimeout(500);
          const r = await E(() => [
            trai.view.pan.x,
            document.querySelector('#sheet').open,
            document.querySelector('#hint').textContent,
            trai.G.pho.o,
          ]);
          la('kéo thì trôi phố', Math.abs(r[0] - x0) > 0.5, [x0, r[0]]);
          la('kéo không tính là chạm', !r[1] && !r[2] && r[3], r);
        }
        /* phóng và trôi tới mép */
        const gioiHan = () =>
          E(() => {
            const P = trai.G.pho.ban,
              v = trai.view,
              d = v.d / v.zoom,
              rong = d * Math.tan((12 * Math.PI) / 180) * (innerWidth / innerHeight);
            return {
              x: v.pan.x,
              z: v.pan.z,
              zoom: v.zoom,
              d,
              xa: P.xaNhat,
              gan: P.ganNhat,
              rx: Math.max(1.5, 24 - rong * 0.9),
            };
          });
        const keo = async (dx, n = 16) => {
          for (let i = 0; i < n; i++) {
            await p.mouse.move(w * 0.5 - dx / 2, h * 0.45);
            await p.mouse.down();
            await p.mouse.move(w * 0.5 + dx / 2, h * 0.45, { steps: 5 });
            await p.mouse.up();
            await p.waitForTimeout(50);
          }
          await dungMay(p);
        };
        const lan = async (dy, n = 14) => {
          await p.mouse.move(w * 0.5, h * 0.45);
          for (let i = 0; i < n; i++) {
            await p.mouse.wheel(0, dy);
            await p.waitForTimeout(30);
          }
          await dungMay(p);
        };
        const so = {};
        for (const [ten, dy] of [
          ['xa', 400],
          ['gan', -400],
        ]) {
          await lan(dy);
          const a = await gioiHan();
          await lan(dy, 5);
          const b = await gioiHan();
          la(
            `phóng ${ten} nhất: đứng ở giới hạn`,
            Math.abs(a.d - b.d) < 0.01 &&
              Math.abs(b.d - (ten === 'xa' ? b.xa : b.gan)) < 0.2 &&
              b.d <= b.xa + 0.01 &&
              b.d >= b.gan - 0.01,
            b,
          );
          so[ten] = +b.d.toFixed(2);
          for (const [huong, dx] of [
            ['trai', w * 0.8],
            ['phai', -w * 0.8],
          ]) {
            await keo(dx);
            const c = await gioiHan();
            await keo(dx, 2);
            const d = await gioiHan();
            la(
              `trôi ${huong} hết cỡ (${ten}): đứng ở mép`,
              Math.abs(c.x - d.x) < 0.02 && Math.abs(Math.abs(d.x) - d.rx) < 0.05,
              d,
            );
            so[`${ten}-${huong}`] = +d.x.toFixed(2);
            await o.chup(`33-${ten}-${huong}`);
          }
        }
        console.log(`     ${vp} máy quay ở phố (d: khoảng cách, còn lại: pan.x): ${JSON.stringify(so)}`);
        await E(() => {
          trai.view.zoom = 1;
          trai.G.pho.ban.nhinDau();
        });
        await dungMay(p);
        /* phím của trại không làm gì */
        {
          const doc = () =>
              E(() =>
                JSON.stringify([trai.view.pan.x, trai.view.pan.z, trai.view.zoom, trai.view.goc, trai.view.gocDich]),
              ),
            a = await doc();
          for (const k of ['b', 'n', 'q', 'e', '1', 'x', 'r'])
            await /* mũi tên thì kéo khung phố, kiểm ở phần thư */ p.keyboard.press(k);
          await p.waitForTimeout(500);
          const cam = await doc(),
            r = await E(() => ({
              bang: document.querySelector('#sheet').open,
              xay: trai.xay.on,
              anh: trai.mayAnh.on,
              pho: trai.G.pho.o,
              khay: getComputedStyle(document.querySelector('footer')).display,
              don: getComputedStyle(document.querySelector('#order')).display,
            }));
          la('phím của trại không làm gì ở phố', cam === a && !r.bang && !r.xay && !r.anh && r.pho, [a, cam, r]);
          la('khay và đơn của trại ẩn ở phố', r.khay === 'none' && r.don === 'none', r);
        }
        /* về bằng lò sưởi của làng */
        await E(() => {
          const P = trai.G.pho.ban;
          trai.view.zoom = 0.5;
          P.khep();
          trai.view.pan.z = 9;
          trai.view.pan.x = -40;
          P.khep();
        });
        await dungMay(p);
        if (await chamPho(o, 'lo')) {
          await choPho(o, false);
          await soiNoi(o, 'về bằng lò sưởi của làng', false);
        }
        /* đêm và tuyết */
        await E(() => trai.G.pho.vao());
        await choPho(o, true);
        await dungMay(p);
        await E(() => {
          trai.S.t = 0.9;
        });
        await p.waitForTimeout(1500);
        await o.chup('34-pho-dem');
        await E(() => {
          trai.R.jumpToSeason(trai.S, 3);
          trai.S.t = 0.35;
          trai.S.weather = 'tuyet';
        });
        await p.waitForTimeout(3500);
        await o.chup('35-pho-tuyet');
        await E(() => trai.G.pho.ve());
        await choPho(o, false);
        /* mũi tên chỉ thần lùn (#muiLun) là của sân trại, không được hiện ở làng */
        {
          const mui = () =>
            E(() => {
              const e = document.querySelector('#muiLun');
              return (
                !!e &&
                !e.hidden &&
                getComputedStyle(e).display !== 'none' &&
                getComputedStyle(e).visibility !== 'hidden'
              );
            });
          await E(() => {
            const l = trai.lun;
            trai.S.order = { ...trai.R.STORY.find((o) => o.viec?.[0] === 'lun') };
            trai.S.viec = 0;
            l.come();
            l.x = -0.6;
            l.z = -0.9;
            l.k = 'len';
            l.t = 0.4;
            l.left = 99;
            l.goal = [[-0.6, -0.9]];
          });
          await p.waitForTimeout(700);
          la('đối chứng: ở trại có việc ném lùn thì mũi tên hiện', await mui());
          await E(() => trai.G.pho.vao());
          await choPho(o, true);
          await dungMay(p);
          /* sang làng thì lùn lặn (t = 14, đang có việc ném lùn thì đếm nhanh gấp 3,4), nên chờ cho nó thò lên lại */
          let o2 = false;
          for (let i = 0; i < 40 && !o2; i++) {
            await p.waitForTimeout(500);
            o2 = await mui();
          }
          o2 = o2 || false;
          if (o2) await o.chup('37-pho-mui-ten-lun');
          la(
            'LỖI GAME: ở làng không còn mũi tên chỉ thần lùn (#muiLun)',
            !o2,
            await E(() => [trai.lun.running, document.querySelector('#muiLun').style.translate]),
          );
          await E(() => trai.G.pho.ve());
          await choPho(o, false);
          await E(() => {
            trai.lun.k = 'an';
            trai.lun.t = 900;
            trai.S.order = { say: 'Thử', need: { banhbi: 90 }, xu: 40 };
          });
        }
        /* đang sang thăm trại bạn thì không sang làng */
        await E(() => trai.thamBan.sang(trai.BB.BAN_THU[1]));
        await p.waitForTimeout(1500);
        await o.dongBang();
        await E(() => trai.G.pho.vao());
        await p.waitForTimeout(900);
        {
          const r = await E(() => [
            trai.G.pho.o,
            document.body.classList.contains('oLang'),
            document.querySelector('#hint').textContent,
          ]);
          la('ở trại bạn thì không sang làng, có lời nhắc', !r[0] && !r[1] && /Về lại sân trại mình đã/.test(r[2]), r);
        }
      } catch (e) {
        la('phố chạy trọn', false, String(e.message).slice(0, 400));
        await o.chup('zz-hong-lang').catch(() => 0);
      }
      await o.ketThuc();
      /* bưu cục đã mở lại */
      const q = await mo(vp, toiChang(2));
      try {
        await q.E(() => trai.G.pho.vao());
        await choPho(q, true);
        await dungMay(q.p);
        await q.chup('36-pho-buu-cuc-mo');
        if (await chamPho(q, 'buucuc'))
          (await q.p
            .locator('#sheet[open] [data-buuthe]')
            .first()
            .waitFor()
            .catch(() => 0),
            q.la('bưu cục mở: vào được ba thẻ', (await q.p.locator('#sheet[open] [data-buuthe]').count()) === 3));
        await q.dongBang();
        await q.p.locator('#phoLang [data-ve]').click();
        await choPho(q, false);
        await soiNoi(q, 'về từ phố có bưu cục mở', false);
      } catch (e) {
        q.la('phố có bưu cục mở', false, String(e.message).slice(0, 300));
      }
      await q.ketThuc();
      await choVe(vp);
      await soiCanhCu(vp, 'bill');
      await soiPhoDoi(vp);
    }
  },

  async thu() {
    for (const vp of KHUNG) {
      const o = await mo(vp, toiChang(2)),
        { p, E, la } = o,
        dai = vp === 'dt';
      try {
        const tu = await E(() => trai.S.hogthu.tu);
        await E(() => trai.hogBang.moBuuCuc());
        await p.locator('#sheet [data-la]').first().waitFor();
        await p.waitForTimeout(300);
        la('ngày đầu có một lá', (await p.locator('#sheet [data-la]').count()) === 1);
        await o.gon('thư tới');
        await o.chup('40-thu-toi');
        await p.locator('#sheet [data-buuthe=camon]').click();
        la('chưa gửi thì thẻ cảm ơn trống', (await p.locator('#sheet .hogTrong').count()) === 1);
        await o.gon('thẻ cảm ơn trống');
        await p.locator('#sheet [data-buuthe=tem]').click();
        la('sổ tem trống', (await p.locator('#sheet .soTem li.trong').count()) === 10);
        await o.gon('sổ tem');
        await o.chup('42-so-tem-trong');
        /* thiếu hàng thì không gửi được */
        const giu = await E(() => {
          const b = trai.S.bag.tao;
          trai.S.bag.tao = 1;
          return b;
        });
        await p.locator('#sheet [data-buuthe=toi]').click();
        await p.locator('#sheet [data-la="m1"]').click();
        await p.waitForTimeout(250);
        la(
          'thiếu hàng: nút khoá và nói thiếu gì',
          (await p.locator('#sheet [data-gui]').isDisabled()) &&
            /Còn thiếu 3 /.test(await p.locator('#sheet [data-gui]').textContent()),
          await p.locator('#sheet [data-gui]').textContent(),
        );
        await o.gon('lá thư thiếu hàng');
        await o.chup('43-la-thu-thieu');
        await E((v) => {
          trai.S.bag.tao = v;
        }, giu);
        await p.locator('#sheet [data-ve]').click();
        await p.locator('#sheet [data-la="m1"]').click();
        await p.waitForTimeout(200);
        la('đủ hàng: nút gửi mở', await p.locator('#sheet [data-gui]').isEnabled());
        const truocBag = await E(() => ({ ...trai.S.bag }));
        await o.buoc('gửi gói m1', async () => {
          await p.locator('#sheet [data-gui]').click();
          await o.cho(() => !!document.querySelector('#sheet [data-buuthe]'));
        });
        la('trừ đúng hàng', await E((b) => trai.S.bag.banh === b.banh - 3 && trai.S.bag.tao === b.tao - 4, truocBag));
        la('có lời báo đã gửi', /Mai có thư cảm ơn/.test(await p.locator('#sheet .hogBao').textContent()));
        await p.locator('#sheet [data-buuthe=camon]').click();
        la('cùng ngày chưa đọc được thư cảm ơn', (await p.locator('#sheet [data-doc]').count()) === 0);
        await o.dongBang();
        /* nhịp thư tới: từng ngày một, trả lời hết qua màn hình, đọc hết thư cảm ơn */
        let tem = 0,
          anhNua = false;
        for (let d = 0; d < 45 && tem < 10; d++) {
          await E((v) => {
            trai.S.day = v;
            trai.S.t = 0.3;
          }, tu + d);
          const lich = Math.min(10, 1 + Math.floor((4 * d) / 7)),
            r = await E(() => [trai.H5.thuToi(trai.S).length, trai.H5.soThuGui(trai.S), trai.H5.thuCho(trai.S).length]);
          la(`ngày ${d}: thư tới đúng lịch`, r[0] === Math.min(lich, r[1] + 3), [lich, ...r]);
          const cam = await E(() => trai.H5.camOnCho(trai.S));
          for (const [q, id] of cam.entries()) {
            await E(() => trai.hogBang.moBuuCuc('camon'));
            await p.locator(`#sheet [data-doc="${id}"]`).waitFor();
            if (!q) {
              la(
                `ngày ${d}: số thư cảm ơn chờ đọc`,
                (await p.locator('#sheet [data-doc].du').count()) === cam.length,
                cam,
              );
              if (tem === 0) {
                await p.waitForTimeout(300);
                await o.gon('danh sách cảm ơn');
                await o.chup('45-the-cam-on');
              }
            }
            await p.locator(`#sheet [data-doc="${id}"]`).click();
            await p.locator('#sheet [data-tem]').waitFor();
            la(
              `thư cảm ơn ${id} đúng chữ`,
              (await p.locator('#sheet .thuHog').textContent()).includes(LOI_THU[id].camon[0]),
            );
            if (tem === 0) {
              await p.waitForTimeout(300);
              await o.gon('thư cảm ơn');
              await o.chup('46-thu-cam-on');
            }
            await o.buoc(`đọc thư cảm ơn ${id}`, async () => {
              await p.locator('#sheet [data-tem]').click();
              await p.locator('#sheet [data-so]').waitFor();
            });
            tem++;
            if (id === 'm5') {
              await p.waitForTimeout(700);
              await o.gon('tem kèm ghế');
              await o.chup('47-duoc-mon');
            }
            await p.locator('#sheet [data-so]').click();
            await p.locator('#sheet .soTem').waitFor();
            la(
              `sổ tem đếm ${tem}`,
              (await p.locator('#sheet .soTem li:not(.trong)').count()) === tem,
              await p.locator('#sheet .soTem li:not(.trong)').count(),
            );
            if (tem >= 5 && !anhNua) {
              anhNua = true;
              await p.waitForTimeout(300);
              await o.chup('48-so-tem-nua');
            }
            await o.dongBang();
          }
          /* sau lá đầu thì để yên tới ngày 24, cho thư dồn đủ mức */
          if (d < 24) {
            if (d === 23) {
              await E(() => trai.hogBang.moBuuCuc('toi'));
              await p.locator('#sheet [data-la]').first().waitFor();
              la('để yên thì chỉ dồn ba lá (đếm trên màn hình)', (await p.locator('#sheet [data-la]').count()) === 3, [
                await p.locator('#sheet [data-la]').count(),
                await E(() => trai.H5.thuToi(trai.S)),
              ]);
              await o.dongBang();
            }
            continue;
          }
          const moi = await E(() => trai.H5.thuCho(trai.S));
          if (moi.length) {
            await E(() => trai.hogBang.moBuuCuc('toi'));
            await p.locator('#sheet [data-la]').first().waitFor();
            la(`ngày ${d}: thẻ Thư tới liệt kê đủ`, (await p.locator('#sheet [data-la]').count()) === moi.length, moi);
            await guiQuaBang(o);
            await o.dongBang();
          }
        }
        la('đủ mười tem', tem === 10 && (await E(() => trai.H5.soTem(trai.S) === 10)), tem);
        la(
          'có ghế Muriel và đèn giấy',
          await E(() => trai.R.stock(trai.S, 'ghemuriel') === 1 && trai.R.stock(trai.S, 'dengiay') === 1),
        );
        await E(() => trai.hogBang.moBuuCuc('tem'));
        await p.locator('#sheet .soTem').waitFor();
        await p.waitForTimeout(400);
        await o.gon('sổ tem đầy');
        await o.chup('49-so-tem-day');
        await p.locator('#sheet [data-buuthe=toi]').click();
        la('hết thư thì nói đã trả lời cả mười', /Cả mười lá/.test(await p.locator('#sheet .hogTrong').textContent()));
        await o.dongBang();
        /* sổ trại khi chương còn dở */
        await moSoTrai(o);
        const hang = p.locator('#sheet [data-di="hog:"]');
        if (la('Sổ trại có dòng Làng Hogsmeade', (await hang.count()) === 1)) {
          await hang.scrollIntoViewIfNeeded();
          await p.waitForTimeout(300);
          const t = await hang.textContent();
          la('dòng ghi chặng và còn thiếu gì', /chặng 3 trên 7/.test(t) && /Còn thiếu|hẹn|Xong được/.test(t), t);
          await o.gon('sổ trại');
          await o.chup('50-so-trai');
          await hang.click();
          await p.locator('#sheet .hogQuan').waitFor();
          la('dòng đó mở bảng quán', (await p.locator('#sheet [data-xong]').count()) === 1);
          await o.dongBang();
        }
        /* bàn phím: tiêu điểm không rơi về trang khi mở và xong phần xếp thư; ở làng Tab tới được quán và bưu cục */
        {
          const k = await mo(
              vp,
              (() => {
                const s = toiChang(1);
                s.day += 7;
                return s;
              })(),
            ),
            dung = () =>
              k.E(() => {
                const e = document.activeElement;
                return e.matches('[data-quan]') ? 'quan' : e.matches('.dongThu') ? 'dong' : e.tagName;
              });
          try {
            await k.moQuan();
            await k.p.locator('#sheet [data-tay="xep"]').focus();
            await k.p.keyboard.press('Enter');
            await choPho(k, true);
            await k.p.locator('#sheet .dongThu').waitFor();
            await k.p.waitForTimeout(400);
            k.la('vào xếp thư: tiêu điểm ở chồng thư', (await dung()) === 'dong', await dung());
            for (let i = 0; i < 12; i++) {
              await k.p.keyboard.press('Enter');
              await k.p.waitForTimeout(120);
            }
            await k.p.locator('#sheet [data-quan]').waitFor();
            await k.p.waitForTimeout(300);
            k.la('xếp xong: tiêu điểm ở nút đi tiếp', (await dung()) === 'quan', await dung());
            await k.dongBang();
            await k.E(() => document.activeElement.blur());
            const co = new Set();
            for (let i = 0; i < 6; i++) {
              await k.p.keyboard.press('Tab');
              co.add(
                await k.E(() =>
                  document.activeElement.matches('#phoLang .loiTat') ? document.activeElement.dataset.noi : '',
                ),
              );
            }
            k.la('Tab ở làng tới được quán và bưu cục', co.has('bacaychoi') && co.has('buucuc'), [...co]);
            const x = await k.E(() => trai.view.pan.x);
            await k.p.keyboard.press('ArrowRight');
            await k.p.waitForTimeout(300);
            k.la('phím mũi tên kéo khung phố', await k.E((x) => trai.view.pan.x !== x, x));
          } catch (e) {
            k.la('bàn phím chạy trọn', false, String(e.message).slice(0, 300));
          }
          await k.ketThuc();
        }
        /* bày đồ đã được tặng thật (hộp thư cú từ chặng bưu cục, ghế và đèn giấy từ tem) qua khay Xây; hai món của
           các chặng sau đặt bằng luật chỉ để chụp chung */
        await E(() => {
          trai.S.weather = 'nang';
          trai.S.t = 0.3;
        });
        await bayQuaKhay(o, ['hopthu', 'ghemuriel', 'dengiay']);
        await E(async () => {
          await trai.taiBo('hogqua');
          const S = trai.S,
            R = trai.R;
          for (const k of ['thungbia', 'denbuucuc']) {
            S.co[k] = 1;
            R.datGan(S, k, [0, 4]);
          }
          trai.bay();
          trai.applyStage(false);
        });
        la(
          'đủ năm món trong sân',
          await E(() =>
            ['hopthu', 'thungbia', 'denbuucuc', 'ghemuriel', 'dengiay'].every((k) => trai.S.do.some((q) => q.k === k)),
          ),
          await E(() => trai.S.do.filter((q) => trai.R.ITEMS[q.k].ky === 'hog').map((q) => q.k)),
        );
        await E(() => {
          const R = trai.R,
            q = trai.S.do.filter((x) => R.ITEMS[x.k].ky === 'hog').map((x) => R.center(R.ITEMS[x.k], x)),
            tb = (i) => q.reduce((a, c) => a + c[i], 0) / q.length;
          trai.view.zoom = 1.9;
          trai.view.pan.set(tb(0) - trai.view.t.x, 0, tb(1) - trai.view.t.z);
        });
        await p.waitForTimeout(1500);
        await o.chup('52-do-ban-ngay');
        await E(() => {
          trai.S.t = 0.9;
        });
        await p.waitForTimeout(1500);
        await o.chup('53-do-ban-dem');
      } catch (e) {
        la('thư chạy trọn', false, String(e.message).slice(0, 400));
        await o.chup('zz-hong-thu').catch(() => 0);
      }
      await o.ketThuc();
    }
  },

  async boqua() {
    await song(KHUNG, 2, async (vp) => {
      const s = toiChang(3);
      for (const g in H.thieu5(s)) H.gop5(s, g);
      R.dem(s, 'khuay');
      s.day += 7;
      for (const k in s.bag) if (R.coMon(s, k)) s.bag[k] = 200;
      const o = await mo(vp, s),
        { p, E, la } = o;
      try {
        await E(() => trai.G.pho.vao());
        await choPho(o, true);
        await o.moQuan();
        await o.buoc('quan: xong chặng rồi Bỏ qua', async () => {
          await p.locator('#sheet [data-xong]').click();
          await o.cho(() => trai.dang === 'hogquan' && !document.querySelector('#loi').hidden, null, 30000);
          await p.locator('#qua').click();
          await o.cho(() => !trai.dang, null, 30000);
        });
        await p.waitForTimeout(1500);
        await soiNoi(o, 'bỏ qua cảnh quan', true);
        la('bỏ qua vẫn nhận thùng bia', await E(() => trai.S.co.thungbia === 1 && trai.H5.buoc5(trai.S) === 4));
        la(
          'không còn bong bóng lời',
          await E(
            () => document.querySelector('#loi').hidden && !document.querySelector('#loi').classList.contains('vong'),
          ),
        );
        await p.locator('#phoLang [data-ve]').click();
        await choPho(o, false);
        await soiNoi(o, 'về sau khi bỏ qua', false);
      } catch (e) {
        la('bỏ qua chạy trọn', false, String(e.message).slice(0, 400));
      }
      await o.ketThuc();
      /* hình phố tải mãi không xong: bỏ qua được ngay, không bấm gì thì diễn ở trại */
      for (const bo of [true, false]) {
        const q = await mo(vp, toiChang(1));
        await q.p.route(/assets\/hog1\//, () => {});
        try {
          await q.E(() => {
            for (const g in trai.H5.thieu5(trai.S)) trai.H5.gop5(trai.S, g);
            while (trai.H5.xepThu(trai.S));
            trai.S.day += 7;
          });
          await q.moQuan();
          await q.p.locator('#sheet [data-xong]').click();
          await q.cho(() => !!trai.dang, null, 20000);
          if (bo) {
            await q.p.waitForTimeout(1200);
            const t = Date.now();
            await q.p.click('#qua');
            await q.cho(() => !trai.dang, null, 30000);
            q.la('phố treo: Bỏ qua hết cảnh trong chừng một giây', Date.now() - t < 2000, Date.now() - t);
          } else
            q.la(
              'phố treo: chờ chừng tám giây rồi diễn ở trại',
              await q
                .cho(() => !document.querySelector('#loi').hidden && !trai.G.pho.o, null, 14000)
                .then(
                  () => true,
                  () => false,
                ),
            );
        } catch (e) {
          q.la('phố treo chạy trọn', false, String(e.message).slice(0, 300));
        }
        await q.dong();
      }
    });
  },

  /* qua máy chủ giả: nhịp giờ thật, mọi lần lưu do chính game gửi đều qua may-chu/trangtrai.js */
  async mang() {
    const c = await br.newContext({ viewport: { width: 390, height: 934 }, hasTouch: true }),
      p = await c.newPage(),
      loi = [];
    p.setDefaultTimeout(9000);
    p.on('response', (r) => {
      if (r.status() >= 400) loi.push(`${r.status()} ${r.url()}`);
    });
    p.on('pageerror', (e) => loi.push(String(e.stack).slice(0, 300)));
    p.on('console', (m) => {
      if (m.type() === 'error') loi.push(m.text().slice(0, 200));
    });
    const la = (t, d, x) => ok(`mang: ${t}`, d, x);
    try {
      await p.goto(`${DIA.replace('index.html', 'thu/hpvn.html')}?mo=0&q=canh%3D0`);
      await p.waitForFunction('window.hpvn');
      const s = mau(5);
      R.vaoNhipThat(s, Date.now());
      s.cuoi.tu = s.that.ngay;
      delete s.ban;
      await p.evaluate((t) => {
        hpvn.chep(JSON.parse(t));
        hpvn.mo();
      }, JSON.stringify(s));
      const khung = async () => {
        const el = p.locator('iframe').first();
        await el.waitFor();
        const f = await (await el.elementHandle()).contentFrame();
        await f.waitForFunction('window.trai?.S && document.querySelector("#boot").classList.contains("gone")', null, {
          timeout: 25000,
        });
        return f;
      };
      let f = await khung();
      const tren = () =>
        p.evaluate(() => {
          const d = hpvn.doc();
          return { s: d.save ? JSON.parse(d.save).trai : null, kiem: d.kiem ?? [] };
        });
      const nghi = [];
      const choTren = async (ten, dk) => {
        const t = Date.now();
        for (;;) {
          const r = await tren();
          if (r.s && dk(r.s)) {
            la(`${ten}: máy chủ đã nhận`, true);
            nghi.push(...r.kiem.filter(Boolean));
            return r;
          }
          if (Date.now() - t > 20000) {
            la(`${ten}: máy chủ đã nhận`, false, r.kiem.slice(-4));
            return r;
          }
          await p.waitForTimeout(400);
        }
      };
      const dongBang = () =>
        f.evaluate(() => {
          const d = document.querySelector('#sheet');
          if (d.open) d.close();
        });
      await dongBang();
      await f.evaluate(() => trai.hogBang.moThu());
      await f.locator('#sheetBody [data-xong]').click();
      await choTren('mở chương', (s) => s.hog?.b === 0);
      await f.evaluate(() => trai.hogBang.moQuan());
      for (const g of ['lua', 'banh']) await f.locator(`#sheetBody [data-gop="${g}"]`).click();
      await choTren('góp chặng một', (s) => s.hog?.gop?.lua === 30 && s.hog.gop.banh === 8);
      await f.locator('#sheetBody [data-xong]').click();
      await choTren('xong chặng một', (s) => s.hog?.b === 1);
      await f.waitForFunction(() => trai.dang === 'hogcu', null, { timeout: 30000 });
      await f.locator('#qua').click();
      await f.waitForFunction(() => !trai.dang, null, { timeout: 30000 });
      await p.waitForTimeout(2000);
      /* cho n ngày trôi qua: lùi các mốc ngày của làng trong bản lưu trên máy chủ rồi mở lại */
      const lui = async (n) => {
        await p.evaluate(() => hpvn.dong());
        await p.evaluate((n) => {
          const d = hpvn.doc(),
            v = JSON.parse(d.save);
          if (v.trai.hog) v.trai.hog.tu -= n;
          const T = v.trai.hogthu;
          if (T) {
            T.tu -= n;
            for (const k in T.gui) T.gui[k] -= n;
          }
          d.save = JSON.stringify(v);
          hpvn.ghi(d);
          hpvn.mo();
        }, n);
        const g = await khung();
        await p.waitForTimeout(1500);
        await g.evaluate(() => {
          const d = document.querySelector('#sheet');
          if (d.open) d.close();
        });
        return g;
      };
      f = await lui(7);
      await f.evaluate(() => trai.hogBang.moQuan());
      for (const k of ['lua', 'trung']) await f.locator(`#sheetBody [data-gop="${k}"]`).click();
      await f.locator('#sheetBody [data-tay=xep]').click();
      await f.locator('#sheetBody .dongThu').waitFor();
      for (let i = 0; i < 12; i++) {
        await f.locator('#sheetBody .dongThu').dispatchEvent('pointerdown', { button: 0 });
        await p.waitForTimeout(150);
      }
      await choTren('xếp mười hai lá', (s) => s.dem?.xep === 12);
      await f.locator('#sheetBody [data-quan]').click();
      await f.locator('#sheetBody [data-xong]').click();
      await choTren('xong chặng bưu cục', (s) => s.hog?.b === 2 && !!s.hogthu);
      await f.waitForFunction(() => trai.dang === 'hogbuucuc', null, { timeout: 30000 });
      await f.locator('#qua').click();
      await f.waitForFunction(() => !trai.dang, null, { timeout: 30000 });
      await p.waitForTimeout(1000);
      await dongBang();
      await f.evaluate(() => trai.hogBang.moBuuCuc('toi'));
      await f.locator('#sheetBody [data-la="m1"]').click();
      await f.locator('#sheetBody [data-gui]').click();
      await choTren('gửi gói m1', (s) => s.hogthu?.gui?.m1 !== undefined);
      f = await lui(1);
      await f.evaluate(() => trai.hogBang.moBuuCuc('camon'));
      await f.locator('#sheetBody [data-doc="m1"]').click();
      await f.locator('#sheetBody [data-tem]').click();
      const r = await choTren('đọc thư cảm ơn', (s) => s.hogthu?.doc?.includes('m1'));
      la('máy chủ không nghi lần lưu nào', !nghi.length, [...new Set(nghi)]);
      la('không báo lỗi', !loi.length, loi.slice(0, 4));
      /* bảng "Ai về việc nấy" không được tự bật lúc đang ở làng */
      {
        await dongBang();
        await f.evaluate(() => trai.G.pho.vao());
        await f.waitForFunction(() => trai.G.pho.o, null, { timeout: 25000 });
        await p.waitForTimeout(800);
        await dongBang();
        await f.evaluate(() => {
          trai.S.gioThuong = 0;
          document.querySelector('#hint').classList.remove('on');
        });
        await p.waitForTimeout(7000);
        const q = await f.evaluate(() => [
          document.querySelector('#sheet').open,
          trai.S.gioThuong,
          document.querySelector('#sheet').textContent.slice(0, 80),
        ]);
        la('ở làng không bảng nào tự bật (Ai về việc nấy)', !q[0] && !q[1], q);
        await f.evaluate(() => trai.G.pho.ve());
        await f.waitForFunction(() => !trai.G.pho.o && !document.body.classList.contains('oLang'), null, {
          timeout: 25000,
        });
        const hien = await f
          .waitForFunction(
            () =>
              document.querySelector('#sheet').open &&
              /Ai về việc nấy/.test(document.querySelector('#sheet').textContent),
            null,
            { timeout: 20000 },
          )
          .then(
            () => true,
            () => false,
          );
        la('đối chứng: về trại thì bảng đó mới bật', hien);
        await dongBang();
      }
      /* đi vắng và có bạn ghé lúc đang đứng ở làng: về trại mới thấy */
      {
        await dongBang();
        await f.evaluate(() => trai.G.pho.vao());
        await f.waitForFunction(() => trai.G.pho.o, null, { timeout: 25000 });
        await p.waitForTimeout(1500);
        await dongBang();
        await ghiNhac(f);
        await p.evaluate(() => hpvn.banGhe({ viec: 'tuoi' }));
        await f.evaluate(() => {
          trai.S.luc -= 5 * 3600000;
          /* giờ gốc: bí bốn tiếng, vắng ngắn hơn thì có khi chưa gì xong */
          trai.mang.ngay();
          trai.mang.ghi(trai.S);
        });
        await p.waitForTimeout(5000);
        la('ở làng: chưa bật bảng đi vắng', !(await f.evaluate(() => document.querySelector('#sheet').open)));
        la('ở làng: chưa báo bạn ghé', !(await nhac(f, 'tưới|ghé')).some((o) => o), await nhac(f, 'tưới|ghé'));
        await f.evaluate(() => trai.G.pho.ve());
        const the = await f
          .waitForFunction(
            () =>
              document.querySelector('#sheet').open &&
              /Cháu về rồi à/.test(document.querySelector('#sheet').textContent),
            null,
            { timeout: 15000 },
          )
          .then(
            () => true,
            () => false,
          );
        la('về trại: thấy bảng “Cháu về rồi à!”', the);
        await p.waitForTimeout(1500);
        la('về trại: nghe bạn ghé', (await nhac(f, 'tưới|ghé')).includes(false), await nhac(f, '.'));
        await dongBang();
      }
      /* đối chứng: bản lưu sửa bậy thì máy chủ giả phải báo, không thì "0 nghi ngờ" chẳng nói lên gì */
      await f.evaluate(() => {
        trai.S.co.hopthu = 5;
        trai.mang.ghi(trai.S);
        trai.mang.ngay();
      });
      {
        const t = Date.now();
        let k = [];
        while (Date.now() - t < 15000 && !k.some((x) => /mon-hog/.test(x))) {
          await p.waitForTimeout(400);
          k = (await tren()).kiem;
        }
        la(
          'đối chứng: máy chủ giả chặn bản lưu sửa bậy',
          k.some((x) => /mon-hog/.test(x)),
          k.slice(-3),
        );
      }
      console.log(`     máy chủ giả giữ ${r.kiem.length} lần lưu gần nhất, ${new Set(nghi).size} loại nghi ngờ`);
    } catch (e) {
      la('chạy trọn', false, String(e.message).slice(0, 400));
      la('lỗi trang', !loi.length, loi.slice(0, 4));
    }
    await c.close();
  },
};

br = await moTrinhDuyet();
for (const phan of PHAN) {
  const t = Date.now();
  await PHAN_LAM[phan]();
  console.log(`     phần ${phan}: ${Math.round((Date.now() - t) / 1000)} giây`);
}
await br.close();
if (canhBao.size) console.log('cảnh báo nhắc tới làng:', [...canhBao].join(' | '));
console.log(`     ${soCap} cặp bản lưu qua luật máy chủ, ${capDat} cặp được nhận`);
console.log(
  sai
    ? `${sai} chỗ sai`
    : `làng Hogsmeade ${PHAN.join()} ${KHUNG.join()}: đạt, ${Math.round((Date.now() - t0) / 1000)} giây`,
);
process.exit(sai ? 1 : 0);
