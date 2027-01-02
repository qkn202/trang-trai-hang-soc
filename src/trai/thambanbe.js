// Sang thăm trại bạn, nhóm giúp làng, dấu khách
import * as R from '../rules.js';
import * as BEP from '../bepluat.js';
import { SPOT } from '../world.js';
import { nightAt } from '../light.js';
import { BAN_HINH, taiBanHinh } from '../hinhban.js';
import * as BB from '../banbe.js';
import { ThamBan } from '../thamban.js';
import { BangNhom, loiQuaNhom, nhomMay } from '../bangnhom.js';
import { DauKhach } from '../daukhach.js';
import { nhanQuaNhom } from '../nhomlang.js';
import { meoMoi } from '../caidat.js';
import { chung, goi } from './chung.js';
import { mang, S, datS, cuaMinh, save } from './trangthai.js';
import {
  scene,
  icon,
  vuon,
  nav,
  field,
  cow,
  folk,
  hens,
  lun,
  owl,
  bits,
  bienNha,
  gioNay,
  sinh,
  luaTrai,
  datMoi,
  snd,
  aoNha,
  bay,
} from './canh.js';
import { view, veTrai, fit, shake, thaMay, toScreen, ground } from './mayquay.js';
import { pic, hint, TEN } from './giaodien.js';
import { sheet } from './bongbong.js';
import { open } from './bang.js';
import { applyStage } from './nhasoc.js';
import { hen, G } from './diencanh.js';
import { xay } from './xay.js';
import { act, nhinToi } from './ruong.js';
import { noiNho } from './noinho.js';
import { taiBo, taiCan } from './chupanh.js';

/* ---------- sang thăm trại bạn ---------- */
function doiTraiXem() {
  bienNha.dat(chung.khach?.ban.ten);
  luaTrai.don();
  field.plots.forEach((p) => {
    p.cut = null;
  });
  field.acc = 9;
  hen.length = 0;
  act.kind = null;
  chung.mode = null;
  view.pan.set(0, 0, 0);
  view.zoom = 1;
  view.film = null;
  lun.k = 'an';
  lun.t = 24;
  bay();
  datMoi.veHoang();
  applyStage(false);
  sinh.ve();
  /* đang đi dở ở trại kia thì thôi, đứng lại chỗ của mình ở trại này */
  for (const p of folk.all)
    if (p.on && p.sh?.k !== 'mua') {
      p.way = null;
      p.den = null;
      p.sh = { k: 'nha', t: 2 + Math.random() * 6 };
    }
  sinh.raSan(nightAt(S.t));
  for (const p of folk.all)
    if (p.on && (field.at(p.x, p.z) >= 0 || !nav.free(p.x, p.z))) {
      [p.x, p.z] = nav.thoang(p.x, p.z, 4);
      p.o = [p.x, p.z];
    }
  sinh.noiT = 5;
  fit();
  chung.hintT = 0.01;
  chung.drawn = '';
}
/** Chạm lúc đang thăm: chào người, vuốt bò, chạm lò sưởi thì về. */
export function tapKhach(px, py) {
  if (chung.viecT?.cham(px, py)) return;
  const gan = (x, y, z, r) => {
      const [a, b] = toScreen(x, y, z);
      return Math.hypot(a - px, b - py) < r * Math.max(1, view.zoom);
    },
    n = folk.all.find((p) => p.on && gan(p.x, 1.0, p.z, 38));
  snd.start();
  if (n && n.ten !== 'molly') {
    snd.pop();
    sinh.chao(n.ten);
    return;
  }
  if (gan(cow.pos.x, 0.8, cow.pos.z, 50)) {
    snd.moo();
    bits.burst(cow.pos.x, 1.7, cow.pos.z, 10, ['#ff8fa3', '#ffd0da'], { up: 1.8, size: 0.06, g: 0.6, life: 1.2 });
    hint(`Bò nhà ${chung.khach.ban.ten} cũng thích được gãi cổ.`, 3);
    return;
  }
  const gx = S.do.find((o) => {
    if (R.ITEMS[o.k].ky !== 'xuong') return false;
    const [a, b] = R.center(R.ITEMS[o.k], o);
    return gan(a, 0.8, b, 34);
  });
  if (gx && chung.gion) {
    chung.gion.cham(gx);
    return;
  }
  const lo = S.do.find((o) => o.k === 'lofloo');
  if (lo && gan(R.center(R.ITEMS.lofloo, lo)[0], 0.9, R.center(R.ITEMS.lofloo, lo)[1], 50)) {
    void thamBan.ve();
    return;
  }
  const [x, z] = ground(px, py);
  bits.burst(x, 0.3, z, 6, ['#8cc05a', '#fff1d6'], { up: 1.4, size: 0.04, g: 3, life: 0.7 });
}
const tuoiRoi = new Set(),
  khoaTuoi = (uid) => `${uid}${cuaMinh().that?.ngay ?? cuaMinh().day}`;
/** Bản thử: bạn học do máy dựng. Nối HPVN thì hỏi máy chủ. */
const banMay = {
  ds: async () => ({
    thu: true,
    ban: BB.BAN_THU.map((b) => ({
      uid: b.uid,
      ten: b.ten,
      nha: b.nha,
      cap: b.cap,
      hieu: b.hieu,
      loi: b.loi,
      giay: b.giay,
      khat: BB.canTuoi(traiMay(b)).length,
    })),
  }),
  tham: async (uid) => ({ trai: BB.traiXem(traiMay(BB.BAN_THU.find((b) => b.uid === uid))) }),
  giup: async (uid, d) => {
    if (d.viec === 'tuoi') tuoiRoi.add(khoaTuoi(uid));
  },
  camOn: async () => ({}),
};
const traiMay = (b) => {
  const s = BB.traiThu(b, cuaMinh().that?.ngay ?? cuaMinh().day, cuaMinh());
  if (tuoiRoi.has(khoaTuoi(b.uid)))
    s.plots.forEach((p) => {
      p.wet = 1;
    });
  chung.viecT?.bayBan(
    s,
    BB.BAN_THU.findIndex((q) => q.uid === b.uid),
  );
  return chung.hoiTet?.h ? chung.hoiTet.trangTri(s, b) : s;
};
export const hinhBang = (k) => {
    const s = icon[k] ?? icon[`x-${k}`];
    return s
      ? `<img src="${s}" alt="">`
      : k === 'bo'
        ? BO_VANG
        : BEP.laNl(k) || BEP.laMon(k)
          ? `<img src="assets/bep/${k}.webp" alt="">`
          : '';
  },
  BO_VANG =
    '<svg class="bepBo" viewBox="0 0 64 64" aria-hidden="true"><path d="M4 45c0-4 13-7 28-7s28 3 28 7-13 9-28 9S4 49 4 45Z" fill="#f4ead2" stroke="#6b3f1c" stroke-width="2.600"/><path d="M13 27 36 17l17 6v14L30 47 13 40Z" fill="#f7c948" stroke="#6b3f1c" stroke-width="2.800" stroke-linejoin="round"/><path d="M13 27 36 17l17 6-23 10Z" fill="#ffe487"/><path d="M30 33v14M13 27l17 6 23-10" fill="none" stroke="#c98f1e" stroke-width="2.200" stroke-linejoin="round"/><path d="M20 26.500 34 20.500" stroke="#fff6cf" stroke-width="3" stroke-linecap="round"/></svg>',
  luuBang = () => {
    chung.drawn = '';
    save();
  };
/** Quà nhóm làng tới: cú mang vào, kể một câu, đồ nằm sẵn trong khay Xây. */
export function nhanNhom(L) {
  const T = cuaMinh(),
    r = nhanQuaNhom(T, L);
  if (!r.length) return;
  luuBang();
  veTrai(() => {
    owl.fly();
    snd.win();
    hint(loiQuaNhom(r.find((t) => t.viec === 'xong') ?? r[0]), 7);
  });
}
/** Nhóm giúp làng. Nối HPVN thì cần máy chủ khai báo `village`; bản thử thì bốn bạn học do máy dựng cùng góp. */
const noiNhom = mang
  ? mang.nhom
  : nhomMay({
      S: cuaMinh,
      luu: save,
      may: BB.BAN_THU.map(({ uid, ten, nha, cap }) => ({ uid, ten, nha, cap })),
      nhan: nhanNhom,
      tet: () => chung.hoiTet?.h?.nam ?? null,
    });
export const bangNhom = noiNhom
  ? new BangNhom({
      S: cuaMinh,
      noi: noiNhom,
      hinh: hinhBang,
      ten: (w) => TEN[w ?? 'molly'],
      gio: () => gioNay(),
      snd,
      hint,
      luu: luuBang,
      veLai: () => thamBan.lai(),
      sang: (p) => void thamBan.sang(p),
      tet: () => (chung.hoiTet?.h ? chung.hoiTet : null),
      xong: () => {
        snd.big();
        shake.v = 0.4;
      },
    })
  : null;
if (bangNhom) {
  setTimeout(() => {
    if (cuaMinh().nhom) void bangNhom.tai();
  }, 9000);
  setInterval(() => {
    if (bangNhom.v?.nhom && !document.hidden) void bangNhom.tai();
  }, 6e5);
}

/** Dấu khách trong sân: bình tưới cạnh luống, thiệp trên bệ lò. Chạm bình là gửi lời cảm ơn. */
export const dauKhach = new DauKhach({ scene }),
  dauO = (d) => dauKhach.o.find((o) => o.d === d);
function camOnXong(L) {
  for (const d of L) {
    const o = dauO(d);
    if (o)
      bits.burst(o.x, o.y + 0.5, o.z, 16, ['#ff6a7c', '#ff9aa8', '#ffd1d8', '#ffe27a'], {
        up: 2.6,
        out: 1.2,
        size: 0.055,
        life: 1.5,
        g: 2,
      });
  }
  bayDau();
}
export function bayDau() {
  dauKhach.dat(
    chung.khach || !S.ban ? [] : BB.dauKhach(S, gioNay()),
    field.plots,
    vuon.parts.lofloo && S.do.find((o) => o.k === 'lofloo'),
    (c) =>
      c === 'ga'
        ? [SPOT.ga.x - 0.5, SPOT.ga.z + 1.25]
        : c === 'cuu'
          ? ((q) => q && [q[0] - 0.6, q[2] + 1.5])(datMoi.tamCuu())
          : [SPOT.cow.x + 0.2, SPOT.cow.z + 1.35],
  );
}
export function tapDau(px, py) {
  if (!dauKhach.o.length) return false;
  const o = dauKhach.bam(px, py, toScreen, 30 * Math.max(1, view.zoom));
  if (!o) return false;
  snd.start();
  if (o.d.uid) void thamBan.camOn([o.d.uid]);
  else {
    o.d.on = 1;
    camOnXong([o.d]);
    save();
  }
  return true;
}
export const thamBan = new ThamBan({
  S: cuaMinh,
  tet: () => !!chung.hoiTet?.h,
  gio: () => gioNay(),
  nhom: bangNhom,
  camOnXong: (L) => camOnXong(L),
  dangXem: () => S,
  get viec() {
    return chung.viecT;
  },
  get sangLang() {
    return G.pho && (() => G.pho.vao());
  },
  open,
  sheet,
  snd,
  hint,
  luu: luuBang,
  hinh: hinhBang,
  mang: mang?.ban ?? banMay,
  thuong: (uid) => {
    const r = BB.ghiGiup(cuaMinh(), uid);
    save();
    return r;
  },
  sang: async (ban, trai) => {
    chung.pho?.veNgay();
    const xem = BB.moXem(trai),
      cu = chung.khach,
      nha = chung.khach?.nha ?? S,
      dang = S;
    await Promise.all([taiCan(xem), taiBanHinh(ban.uid), xem.ao?.nha?.k && aoNha.tai(xem.ao.nha.k).catch(() => 0)]);
    if (sheet.open) sheet.close();
    chung.khach = { ban, nha };
    datS(xem);
    try {
      doiTraiXem();
    } catch (e) {
      datS(dang);
      chung.khach = cu;
      doiTraiXem();
      throw e;
    }
    chung.hoiTet?.toiTrai(ban);
    const chu = BAN_HINH[ban.uid];
    if (!chu && ban.giay)
      setTimeout(() => {
        if (chung.khach?.ban.uid === ban.uid) hint(`Mẩu giấy ${ban.ten} cài trên cổng: “${ban.giay}”`, 6);
      }, 1500);
    if (chu)
      setTimeout(() => {
        if (chung.khach?.ban.uid !== ban.uid || !folk.by[chu.ten].on) return;
        folk.by[chu.ten].wave = 2.6;
        noiNho(chu.ten, chu.chao[Math.floor(Math.random() * chu.chao.length)]);
      }, 1500);
  },
  ve: async () => {
    datS(chung.khach.nha);
    chung.khach = null;
    doiTraiXem();
    save();
  },
});
/** Lò sưởi tự có sau chương một, khi sổ trại đã mở và chỗ bạn bè dùng được. */
export function dungFloo() {
  if (!R.daMo(S, 'floo', S.ban) || chung.khach || (mang && !mang.ban)) return;
  const moi = BB.dungFloo(S);
  if (moi) {
    save();
    void taiBo('floo');
    void taiViecT();
  }
  if (BB.flooKhay(S)) {
    if (!S.ban?.n && !S.ban?.xem)
      hint(
        'Lò sưởi Floo đã tới, nhưng sân kín chỗ nên đang nằm trong khay Xây. Dọn một khoảng trống rồi đặt ra nhé.',
        8,
      ); /* chưa mở lò lần nào thì mỗi sáng nhắc lại; tự cất đi thì thôi */
  } else if (moi) hint('Lò sưởi Floo vừa dựng trong sân. Chạm vào là sang được trại bạn bè.', 7);
}
/** Việc để làm lúc đi thăm: tải khi trại đã có lò sưởi và máy chủ khai báo `friends2`. */
export const taiViecT = () =>
  chung.viecT || !cuaMinh().ban || (mang && !mang.ban?.viec)
    ? null
    : import('../viectham.js')
        .then(({ ViecTham }) => {
          chung.viecT ??= new ViecTham({
            nhaMinh: cuaMinh,
            trai: () => S,
            khach: () => chung.khach,
            mang: mang?.ban?.viec ?? null,
            scene,
            bien: bienNha.m,
            toScreen,
            ground,
            zoom: () => view.zoom,
            cow,
            hens,
            datMoi,
            bits,
            snd,
            hint,
            open,
            sheet,
            icon: (k) => icon[k] ?? icon[`x-${k}`],
            pic,
            gio: gioNay,
            luu: luuBang,
            moXay: (k) => {
              xay.open();
              xay.lay(k);
            },
            nhin: (x, z) => nhinToi(x, z, 1.25),
            nhinNha: () => {
              xay.g.ao.nhin('nha');
              setTimeout(thaMay, 3200);
            },
            meoMoi,
            layGhe: () => {
              const t = chung.gheMay;
              chung.gheMay = null;
              return t;
            },
            xong: () => {
              chung.drawn = '';
            },
          });
          if (chung.khach) chung.viecT.vao();
        })
        .catch((e) => console.warn('chưa tải được việc đi thăm', e));
/* cho các phần nạp trước gọi tới */
Object.assign(goi, { hinhBang, luuBang, thamBan, dungFloo });
