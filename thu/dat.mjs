// node dat.mjs [tên,tên] : chụp phần chơi dài hạn (khu đất, cừu, món lớn, xe hàng, sổ trại). Tên: xem bảng L.
import { moTrinhDuyet, moGame, song, RA } from './trinhduyet.mjs';
const PC = [1440, 900, 1],
  DT = [390, 844, 2];
const L = {
  // màn hình, trạng thái, máy quay [x, z, phóng], việc làm thêm trước khi chụp
  hoang: [PC, { khu: [], cap: 30 }, [0, 0, 0.8]],
  hoangtrai: [PC, { khu: [], cap: 30 }, [-9, 0, 1.3]],
  hoangphai: [PC, { khu: [], cap: 30 }, [10, 0, 1.3]],
  mo: [PC, { khu: ['ao', 'doi', 'sau', 'rung'], cap: 40, lon: 3 }, [0, 0, 0.75]],
  doi: [PC, { khu: ['doi', 'sau'], cap: 40, lon: 3 }, [-11, 3, 1.7]],
  len: [PC, { khu: ['doi'], cap: 40, len: 1, dan: 1 }, [-11, 3, 1.9]],
  phai: [PC, { khu: ['ao', 'rung'], cap: 40, lon: 3 }, [10, 1, 1.6]],
  ruong: [PC, { khu: ['ao', 'rung'], cap: 40, cay: ['dautay', 'sam'] }, [0, 5, 2.2]],
  xay1: [PC, { khu: ['ao', 'doi', 'sau', 'rung'], cap: 40, tho: ['coixay', 0, 0.5] }, [-7, 4, 2]],
  xay2: [PC, { khu: ['ao'], cap: 40, tho: ['guong', 0, 0.5] }, [7, -2, 2.2]],
  xay3: [PC, { khu: ['ao'], cap: 40, tho: ['nhakinh', 0, 0.6] }, [10, 3, 2.2]],
  dem: [PC, { khu: ['ao', 'doi', 'sau', 'rung'], cap: 40, lon: 3, gio: 0.86 }, [0, 0, 0.8]],
  tuyet: [PC, { khu: ['ao', 'doi', 'sau', 'rung'], cap: 40, lon: 3, ngay: 9, troi: 'tuyet' }, [6, 1, 1.1]],
  gruong: [PC, { khu: ['ao', 'rung'], cap: 40, cay: ['dautay', 'sam'] }, [0, 4, 4.2]],
  gcuu: [PC, { khu: ['doi'], cap: 40, len: 2 }, [-12.4, 5, 3.6]],
  gcoi: [PC, { khu: ['ao', 'doi', 'sau', 'rung'], cap: 40, lon: 3 }, [-7.6, 8.4, 3]],
  gxay: [PC, { khu: ['ao', 'doi', 'sau', 'rung'], cap: 40, tho: ['coixay', 1, 0.5] }, [-7.6, 8.4, 3.2]],
  gkinh: [PC, { khu: ['ao'], cap: 40, lon: 3 }, [11.6, 6.4, 3]],
  gguong: [PC, { khu: ['ao'], cap: 40, lon: 3 }, [11, -4.4, 3.4]],
  gxe: [PC, { khu: ['ao'], cap: 40, ngay: 8 }, [6, 7, 2.2]],
  gdem: [PC, { khu: ['ao'], cap: 40, lon: 3, gio: 0.86 }, [11.4, -1, 2.2]],
  so: [DT, { khu: ['ao'], cap: 16, xu: 48000 }, [0, 0, 1], (t) => t.soTrai.mo()],
  dat: [DT, { khu: [], cap: 12, xu: 48000 }, [0, 0, 1], (t) => t.soTrai.dat('ao')],
  lon: [DT, { khu: ['ao'], cap: 16, xu: 48000 }, [0, 0, 1], (t) => t.soTrai.lon('guong')],
  len2: [
    DT,
    { khu: [], cap: 12 },
    [0, 0, 1],
    (t) => {
      t.S.khu = ['ao'];
      t.S.capNhan = t.K.capTrai(t.S) - 1;
      t.soTrai.len(t.K.nhanCap(t.S));
    },
  ],
  xe: [DT, { khu: [], cap: 12, xu: 9000, ngay: 15 }, [0, 0, 1], (t) => t.soTrai.xe()],
  tubo: [PC, { khu: ['ao', 'doi', 'sau', 'rung'], cap: 40, lon: 3, tu: 4 }, [0, 0, 0.8]],
  gtubo: [PC, { khu: ['ao', 'doi', 'sau', 'rung'], cap: 40, lon: 3, tu: 2 }, [-7.6, 8.4, 3]],
  gtukinh: [PC, { khu: ['ao'], cap: 40, lon: 3, tu: 6 }, [11.4, 0.5, 2.2]],
  gtudem: [PC, { khu: ['ao'], cap: 40, lon: 3, tu: 8, gio: 0.86 }, [11.4, -1, 2.2]],
  xaytu: [PC, { khu: ['ao'], cap: 40, tho: ['coixay', 3, 0.5] }, [-7, 4, 2.4]],
  sotu: [DT, { khu: ['ao'], cap: 40, lon: 3, tu: 2, xu: 480000 }, [0, 0, 1], (t) => t.soTrai.lon('coixay')],
  sotu0: [DT, { khu: ['ao'], cap: 40, lon: 3, xu: 48000 }, [0, 0, 1], (t) => t.soTrai.mo()],
  hud: [DT, { khu: ['ao'], cap: 16 }, [0, 0, 1]],
  hudn: [[844, 390, 2], { khu: ['ao'], cap: 16 }, [0, 0, 1]],
  hudpc: [PC, { khu: ['ao'], cap: 16 }, [0, 0, 1]],
};
const b = await moTrinhDuyet();
await song(process.argv[2]?.split(',') ?? Object.keys(L), 4, async (ten) => {
  const [[w, h, dpr], o, [x, z, zoom], viec] = L[ten],
    { page: p, loi, dong } = await moGame(b, { w, h, dpr });
  const kq = await p.evaluate(
    async ([o, x, z, zoom, viec]) => {
      const t = window.trai,
        S = t.S,
        { R, K } = t;
      S.gap = true;
      S.story = 12;
      S.stage = 5;
      S.mill = true;
      S.mo = true;
      S.order = R.STORY[12];
      S.can = {};
      S.xu = o.xu ?? 500000;
      S.cu = { ten: 'Trại Thử', cap: o.cap };
      S.capNhan = 999;
      if (o.ngay === 8) for (S.day = 8; K.thu(S) !== 6; ) S.day++;
      else S.day = o.ngay ?? 6;
      for (const k in S.kim) S.kim[k] = R.O_NHA;
      for (const k in S.bag) S.bag[k] = 40;
      S.khu = o.khu;
      if (o.khu.includes('doi')) R.dungCuu(S);
      R.dungCup(S);
      S.t = o.gio ?? 0.3;
      S.weather = o.troi ?? 'nang';
      if (o.len) {
        S.cuu = o.len === 2 ? { an: 0, len: 2 } : { an: 0.5, len: 0 };
      }
      if (o.dan) S.que = { kind: 'aolen', p: 0.3, ready: null };
      if (o.lon) {
        S.lon = {};
        for (const k of ['guong', 'coixay', 'nhakinh', 'sanbong']) {
          S.lon[k] = o.tu ? { bac: 3, tu: o.tu } : { bac: o.lon };
          if (K.LON[k].canh && !R.datGan(S, k, K.LON[k].canh)) {
            delete S.lon[k];
            console.log('không đủ chỗ', k);
          }
        }
      }
      if (o.tho) {
        const [k, b, q] = o.tho,
          g = K.gioTrai(S, Date.now());
        S.lon = { [k]: { bac: b } };
        if (K.LON[k].canh) R.datGan(S, k, K.LON[k].canh);
        S.tho = { k, tu: g - q * 1e8, den: g + (1 - q) * 1e8, an: 0 };
      }
      if (o.cay)
        S.plots.forEach((q, i) =>
          Object.assign(q, { crop: o.cay[i % 2], g: [1, 1, 0.55, 0.6, 0.35, 0.8][i], wet: 1, hai: 0 }),
        );
      await t.dayDu;
      for (const k of ['coixay', 'nhakinh']) await t.chuan(o.lon || o.tho ? k : undefined);
      t.applyStage(false);
      t.bay();
      t.view.pan.set(x, 0, z);
      t.view.zoom = zoom;
      if (viec) (0, eval)(`(${viec})`)(t);
      t.step(o.lon || o.tho || o.khu.length ? 90 : 20);
      return JSON.stringify(t.info());
    },
    [o, x, z, zoom, viec?.toString()],
  );
  await p.waitForTimeout(700);
  await p.evaluate(() => window.trai.step(1));
  await p.screenshot({ path: `${RA}d-${ten}.jpg`, quality: 88, type: 'jpeg' });
  console.log(ten, kq, loi.length ? loi.join(' | ').slice(0, 600) : 'sạch lỗi');
  await dong();
});
await b.close();
