// [DEM=1] [CHI=que,conghoa,conghoa:1 [ZOOM=5] [DAN=1]] node bay.mjs : bày mọi món đặt được ra bãi cỏ thành hàng để soi
// mô hình ngay trong game, ban ngày (DEM=1: cả ban đêm); ghi out/bay-<phần>-<giờ>.jpg. CHI: chỉ bày mấy món này, ten:1
// là xoay một nấc, chụp gần, ghi out/bay-gan-<giờ>.jpg; DAN=1: que đang đan. GOC=0.6: xoay góc nhìn.
import { moTrinhDuyet, moGame, song, RA } from './trinhduyet.mjs';
import * as R from '../src/rules.js';
const bo = new Set(['luong', 'lo', 'ga', 'kho', 'da', 'guong', 'chuong', 'hangsoc', 'xebay', ...process.argv.slice(2)]),
  L = Object.keys(R.ITEMS).filter((k) => !bo.has(k)),
  hang = [];
{
  let i = -8,
    j = 5,
    cao = 0,
    trang = [];
  const xong = () => {
    if (trang.length) hang.push(trang);
    trang = [];
    j = 5;
    i = -8;
    cao = 0;
  };
  for (const k of L.sort((a, b) => R.ITEMS[a].d - R.ITEMS[b].d)) {
    const { w, d } = R.ITEMS[k];
    if (w * d > 12) {
      xong();
      trang.push({ k, i: -Math.round(w / 2), j: 7, r: 0 });
      xong();
      continue;
    }
    if (i + w > 8) {
      i = -8;
      j += cao + 2;
      cao = 0;
    }
    if (j + d > 14) xong();
    trang.push({ k, i, j, r: 0 });
    i += w + 1;
    cao = Math.max(cao, d);
  }
  xong();
}
const CHI = process.env.CHI?.split(',');
if (CHI) {
  let i = -Math.floor(CHI.length * 2);
  hang.splice(
    0,
    99,
    CHI.map((m) => {
      const [k, r = 0] = m.split(':'),
        o = { k, i, j: 5, r: +r };
      i += Math.max(R.ITEMS[k].w, R.ITEMS[k].d) + 2;
      return o;
    }),
  );
}
const b = await moTrinhDuyet();
await song(
  hang.flatMap((t, n) => (process.env.DEM ? [0.3, 0.86] : [0.3]).map((g) => [t, CHI ? 'gan' : n, g])),
  3,
  async ([t, n, gio]) => {
    const { page: p, loi, dong } = await moGame(b, { w: 1700, h: 1050 });
    const kq = await p.evaluate(
      async ([t, gio, zoom, dan, goc]) => {
        const q = window.trai,
          S = q.S;
        if (dan) S.que = { kind: 'aolen', p: 0.3, ready: null };
        S.gap = true;
        S.story = 12;
        S.stage = 5;
        S.mill = S.mo = true;
        S.order = q.R.STORY[12];
        S.can = {};
        S.t = gio;
        S.weather = 'nang';
        S.khu = ['ao', 'doi', 'sau', 'rung'];
        S.cap = 40;
        S.lon = Object.fromEntries(
          t.filter((o) => ['coixay', 'nhakinh', 'sanbong'].includes(o.k)).map((o) => [o.k, { bac: 3 }]),
        );
        S.plots = [];
        S.do = [...S.do.filter((o) => ['lo', 'ga', 'kho', 'chuong'].includes(o.k)), ...t];
        for (const k of ['gieng', 'chuongcu', 'lo', 'bomnuoc', 'tuhat', 'kebanh', 'khomco', 'uphan'])
          (S.bac ??= {})[k] = 3;
        await q.dayDu;
        for (const k of ['coixay', 'nhakinh', 'khudat', 'trangtri']) await q.chuan(k);
        q.applyStage(false);
        q.bay();
        q.view.pan.set(0, zoom ? 0.6 : 0, zoom ? 6 : 4.4);
        q.view.zoom = zoom || 2.3;
        q.view.gocDich = goc;
        q.step(90);
        return JSON.stringify(q.info());
      },
      [t, gio, CHI ? +(process.env.ZOOM ?? 3.6) : 0, !!process.env.DAN, +(process.env.GOC ?? 0)],
    );
    await p.waitForTimeout(700);
    await p.evaluate(() => {
      window.trai.step(1);
      document.querySelectorAll('body > *:not(canvas)').forEach((e) => {
        if (!e.querySelector('canvas') && e.tagName !== 'CANVAS') e.style.visibility = 'hidden';
      });
    });
    await p.screenshot({
      path: `${RA}bay-${n}${process.env.GOC ? `-goc${process.env.GOC}` : ''}-${gio > 0.5 ? 'dem' : 'ngay'}.jpg`,
      type: 'jpeg',
      quality: 88,
    });
    console.log(n, gio, t.map((o) => o.k).join(' '), kq, loi.join('|').slice(0, 300) || 'sạch lỗi');
    await dong();
  },
);
await b.close();
