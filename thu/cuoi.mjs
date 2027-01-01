// node cuoi.mjs : chương bốn trên màn hình: bong bóng thư, sổ trại, góp hàng, xem cảnh, món cưới bày ra sân; và luật
// máy chủ của chương này.
import { moTrinhDuyet, moGame, song, RA } from './trinhduyet.mjs';
import * as R from '../src/rules.js';
import * as K from '../src/cap.js';
import * as B from '../src/chuongbon.js';
import { kiem } from '../src/kiem.js';
import { lamTay } from './may.mjs';
let sai = 0;
const dung = (dk, ten) => {
  if (!dk) {
    sai++;
    console.log('SAI', ten);
  }
};
/* luật */
{
  const T0 = Date.UTC(2026, 11, 25, 3),
    D = 864e5,
    s = R.newGame(3);
  s.story = R.STORY.length;
  s.mo = true;
  for (const k in s.kim) s.kim[k] = 0;
  s.order = { need: { lua: 4 }, xu: 0, say: '' };
  R.vaoNhipThat(s, T0);
  s.cu = { cap: 50 };
  const ban = () => structuredClone(s),
    ma = (a, b, t) => kiem(a, b, T0, T0 + t).loi.join();
  dung(!B.chang(s) && B.moCuoi(s) && !B.moCuoi(s), 'mở một lần');
  for (const c of B.CUOI)
    for (const [g, n] of Object.entries(c.need)) {
      dung(R.GOODS[g] && R.coMon(s, g), `${c.id} cần ${g}`);
      dung(n > 0 && n <= 40, `${c.id} ${g} ${n}`);
    }
  let ngay = 0;
  for (const [i, c] of B.CUOI.entries()) {
    for (const [g, n] of Object.entries(c.need)) s.bag[g] = n + 2;
    const g0 = Object.keys(c.need)[0];
    dung(B.gopCuoi(s, g0, c.need[g0]) === 2, 'chừa phần cho đơn');
    for (const g in c.need) {
      s.bag[g] = 99;
      B.gopCuoi(s, g);
      dung(s.bag[g] === 99 - (c.need[g] - (g === g0 ? 2 : 0)), 'trừ đúng số thiếu');
    }
    dung(B.xongDuoc(s) === (!c.nghi && !c.viec), `${c.id} phải chờ hẹn`);
    R.denGio(s, T0 + (ngay += c.nghi) * D);
    if (c.viec) {
      dung(!B.xongDuoc(s) && !B.viecCuoi(s).co, `${c.id} chưa làm việc tay thì chưa xong`);
      s.phep.hoc = true;
      s.xu = 5000;
      s.vac.kind = 'keo';
      for (let q = 0; q < 9 && !B.viecCuoi(s).du; q++) {
        lamTay(s);
        if (c.viec[0] === 'mua') s.phep.ngay = 0;
      }
      dung(B.viecCuoi(s).du, `${c.id} làm được việc tay ${c.viec}`);
      s.vac = { kind: null, p: 0, ready: null };
    }
    const xu = s.xu;
    dung(B.xongChang(s)?.id === c.id && s.xu === xu && B.buocCuoi(s) === i + 1, `${c.id} xong, không cho Sickle`);
    if (c.qua) dung(R.stock(s, c.qua) === 1, `tặng ${c.qua}`);
  }
  /* mốc cấp: chưa xong ba chương thì thư chưa tới; đủ hàng đủ ngày mà thiếu cấp thì chưa xem được, máy chủ cũng giữ
     lại */
  {
    const c = structuredClone(s);
    delete c.cuoi;
    c.co = {};
    c.cu = { cap: 20 };
    c.dem = {};
    const s0 = c.story;
    c.story = 12;
    dung(!B.cuoiDuoc(c), 'chưa xong ba chương thì thư chưa tới');
    c.cu.cap = 38;
    dung(B.cuoiDuoc(c), 'bản lưu cũ cấp 38 vẫn hợp lệ');
    c.story = s0;
    c.cu.cap = 11;
    dung(!B.cuoiDuoc(c) && B.capThu(c) === B.CUOI_CAP, 'cấp 11 thì báo thư đang trên đường');
    c.cu.cap = 12;
    dung(B.cuoiDuoc(c) && !B.capThu(c), 'cấp 12 thư tới');
    c.cuoi = { b: 2, tu: K.ngayTrai(c) - 9, gop: { ...B.CUOI[2].need } };
    dung(B.choCap(c) === 16 && !B.xongDuoc(c), 'thiếu cấp thì chờ');
    const d = structuredClone(c);
    d.cuoi = { b: 3, tu: K.ngayTrai(c), gop: {} };
    dung(kiem(c, d, T0 + ngay * D, T0 + ngay * D + 36e5).loi.includes('cuoi'), 'máy chủ giữ chặng vượt cấp');
    c.cu.cap = 16;
    dung(B.xongDuoc(c), 'đủ cấp thì xem được');
  }
  dung(B.cuoiXong(s) && !B.xongChang(s) && Object.keys(B.kimDu(s)).length === 11, 'đủ mười một kim');
  dung(ngay === 22, `kéo dài ${ngay} ngày`);
  const a = ban();
  delete a.khuay;
  delete a.dem.khuay;
  a.cuoi = { b: 2, tu: K.ngayTrai(a), gop: {} };
  a.co = {};
  a.bag.sup = 200;
  a.bag.trung = 200;
  a.that.ngay = R.ngayThat(T0);
  delete a.sang;
  /* trại thử lùi ngày về T0: lời nhờ sáng của ngày thứ 22 không còn hợp, máy chủ sẽ coi là đơn của ngày chưa tới */
  a.cuoi.tu = a.that.ngay;
  a.luc = T0;
  const n1 = structuredClone(a);
  n1.cuoi = { b: 3, tu: a.that.ngay, gop: {} };
  n1.bag.sup -= 10;
  n1.bag.trung -= 16;
  dung(ma(a, n1, 36e5).includes('cuoi'), 'xong sớm hơn hẹn thì bị giữ');
  const n2 = structuredClone(a);
  n2.co.leucuoi = 1;
  dung(ma(a, n2, 36e5).includes('mon-cuoi'), 'có lều khi chưa tới chặng');
  const n3 = structuredClone(a);
  n3.cuoi.gop = { sup: 99 };
  dung(ma(a, n3, 36e5).includes('cuoi'), 'góp quá số');
  const n4 = structuredClone(a);
  n4.cuoi.b = 1;
  dung(ma(a, n4, 36e5).includes('di-lui'), 'không đi lùi');
  const n5 = structuredClone(a);
  n5.cuoi.tu -= 5;
  dung(ma(a, n5, 36e5).includes('cuoi'), 'không lùi ngày hẹn');
  const n6 = structuredClone(a);
  n6.cuoi.gop = { sup: 4 };
  n6.bag.sup -= 4;
  dung(ma(a, n6, 36e5) === '', `góp thật thì qua (${ma(a, n6, 36e5)})`);
}
/* màn hình */
const b = await moTrinhDuyet();
await song(
  [
    ['dt', 390, 844],
    ['pc', 1280, 720],
    ['ngang', 844, 390],
  ],
  3,
  async ([k, w, h]) => {
    const { page: p, loi, dong } = await moGame(b, { w, h, dpr: 1 }),
      chup = (n) => p.screenshot({ path: `${RA}cuoi-${k}-${n}.jpg`, type: 'jpeg', quality: 78 });
    await p.evaluate(async () => {
      const T = window.trai,
        S = T.S,
        R = T.R;
      S.t = 0.35;
      S.gap = true;
      for (let i = 0; i < R.STORY.length; i++) {
        S.story = i;
        S.order = R.STORY[i];
        for (const [g, m] of Object.entries(S.order.need ?? {})) S.bag[g] = m;
        if (S.order.viec) S.viec = S.order.viec[1];
        R.deliver(S);
      }
      for (const q in S.kim) S.kim[q] = 0;
      S.stage = 5;
      S.cu = { cap: 50 };
      S.capNhan = 50;
      S.day = 40;
      T.applyStage(false);
      T.bay();
      await T.dangDu;
      await T.chuan('cuoi');
      T.step(40);
    });
    dung(await p.locator('.pin[aria-label="Thư của Bill"]').isVisible(), `${k} thấy bong bóng thư`);
    await chup('1thu');
    await p.evaluate(() => {
      window.trai.S.cuoi = { b: 3, tu: 30, gop: { man: 9 } };
      Object.assign(window.trai.S.bag, { man: 40, banhtao: 30 });
      window.trai.folk.stage(5, false);
      window.trai.step(3);
      window.trai.soTrai.mo();
    });
    await p.waitForTimeout(350);
    await chup('2so');
    await p.locator('.theSo [data-the=nay]').click();
    await p.locator('details[data-ngan=duong]>summary').click();
    await p.locator('[data-di="cuoi:"]').click();
    await p.waitForTimeout(300);
    await chup('3chang');
    await p.locator('[data-gop="man"]').click();
    await p.locator('[data-gop="banhtao"]').click();
    dung(await p.locator('[data-xem]').isEnabled(), `${k} đủ hàng thì xem được`);
    await chup('4du');
    await p.locator('[data-xem]').click();
    for (
      let i = 0;
      i < 50 &&
      !(await p.evaluate(() => {
        window.trai.step(2);
        return window.trai.dang;
      }));
      i++
    )
      await p.waitForTimeout(40);
    dung((await p.evaluate(() => window.trai.dang)) === 'cuoi4', `${k} vào cảnh lều`);
    await p.evaluate(async () => {
      window.trai.chay = true;
      for (let i = 0; i < 400 && window.trai.dang; i++) {
        window.trai.step(4);
        await new Promise((r) => setTimeout(r, 4));
      }
    });
    dung(
      await p.evaluate(() => !window.trai.dang && window.trai.S.co.leucuoi === 1 && window.trai.S.cuoi.b === 4),
      `${k} bỏ qua cảnh vẫn nhận lều`,
    );
    /* bày cả bốn món ra sân, chụp ngày và đêm */
    const bay = await p.evaluate(async () => {
      const T = window.trai,
        S = T.S,
        R = T.R;
      S.do = S.do.filter((o) => R.ITEMS[o.k].nha || !['cay', 'rao'].includes(o.k));
      const ok = [];
      for (const k of ['leucuoi', 'sannhay', 'banhcuoi', 'dongho10']) {
        let xong = false;
        for (let r = 2; r < 14 && !xong; r++)
          for (let i = -r - 4; i <= r && !xong; i++)
            for (let j = 2 - r; j <= 4 + r && !xong; j++)
              if (R.canPut(S, k, { i, j, r: 0 })) {
                S.do.push({ k, i, j, r: 0 });
                xong = true;
              }
        ok.push(xong);
      }
      S.cuoi = { b: 10, tu: 40, gop: {} };
      await T.chuan();
      T.bay();
      T.applyStage(false);
      const q = S.do.filter((o) => R.ITEMS[o.k].ky === 'cuoi').map((o) => R.center(R.ITEMS[o.k], o));
      T.quay(
        q.reduce((a, c) => a + c[0], 0) / 4,
        0.6,
        q.reduce((a, c) => a + c[1], 0) / 4,
        innerHeight > innerWidth ? 34 : 19,
      );
      T.step(90);
      return ok;
    });
    dung(bay.every(Boolean), `${k} bày đủ bốn món ${bay}`);
    await chup('5san');
    await p.evaluate(() => {
      window.trai.S.t = 0.9;
      window.trai.step(60);
    });
    await chup('6dem');
    await p.evaluate(() => {
      window.trai.thaMay();
      window.trai.step(30);
    });
    await p
      .locator('#kimBtn')
      .click({ force: true })
      .catch(() => 0);
    await p.evaluate(() => window.trai.step(4));
    await p.waitForTimeout(500);
    await chup('7kim');
    dung(!loi.length, `${k} lỗi: ${loi.join(' ')}`);
    await dong();
  },
);
await b.close();
console.log(sai ? `${sai} chỗ sai` : 'sạch');
