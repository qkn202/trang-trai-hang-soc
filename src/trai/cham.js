// Chạm vào người và vật: ai được nhận cú chạm
import * as THREE from '../../vendor/three.min.js';
import * as R from '../rules.js';
import * as BEP from '../bepluat.js';
import { SPOT } from '../world.js';
import { groundY } from '../dat.js';
import { moSoGiong } from '../sogiong.js';
import { TRO, moDuoc } from '../luattro.js';
import { NHA } from '../cup.js';
import { chung, goi } from './chung.js';
import { S } from './trangthai.js';
import { vuon, field, cow, folk, car, denTroi, bits, sinh, luaTrai, vatNho, tuyet, snd } from './canh.js';
import { view, toScreen, ray, hit, ground } from './mayquay.js';
import { hint } from './giaodien.js';
import { choCup, xemCup } from './cupnha.js';
import { openOrder } from './bangdon.js';
import { openMill } from './banglo.js';
import { openHoi } from './banghoi.js';
import { xemKim } from './diencanh.js';
import { CHO, tro } from './trochoi.js';
import { VM } from './giaodon.js';
import { moSua } from './suasang.js';
import { chamTuyet, SO5 } from './ruong.js';

/* chạm vào vật */
/** Trò do người đang đứng trong sân giữ: chạm vào người là được mời chơi. */
export const NGUOI = Object.entries(TRO).map(([id, t]) => [id, t.ai]),
  coTro = (ai) => NGUOI.some(([id, a]) => a === ai && moDuoc(S, id)),
  /* Harry và Luna chưa mở trò thì chạm vào chỉ chào */
  choTro = (k) => (folk.by[TRO[k].ai]?.on ? folk.dau(TRO[k].ai) : CHO[TRO[k].cho]());
/**
 * Chỗ đang có việc chờ tay người chơi được nhường trước người đứng chắn: thu hoạch nhường nhiều, cho ăn (tốn đồ) nhường
 * ít. Chỉ nhường trước người; giữa hai đồ vật thì vật nào gần ngón tay hơn vẫn được.
 */
const nhuong = (k, vat) =>
  k.startsWith('trai:le-') ||
  (k === 'ga' && S.ga.trung > 0) ||
  (k === 'cow' && S.cow.milk > 0) ||
  ((k === 'oven' || k === 'vac') && S[k]?.ready) ||
  (k === 'cay' && R.coMon(S, 'tao') && R.cayChin(S, vat))
    ? 0.6
    : (k === 'ga' && R.coMon(S, 'trung') && S.ga.an <= 0 && S.bag.lua > 0) ||
        (k === 'cow' && !(S.cow.food > 0) && S.bag.dau > 0)
      ? 0.3
      : 0;
/**
 * Chỗ làm việc: chạm trúng thân nó thì là việc của nó, kể cả lúc chưa có gì chờ, trừ khi chạm đúng vào mặt người đứng
 * chắn phía trước.
 */
const LAM_VIEC = new Set(['oven', 'vac', 'cow', 'ga', 'trai:que', 'trai:cuu']);
const aiO = (k, x) => {
  const p = /^(ng|ky)-/.test(k) && folk.by[k.startsWith('ng-') ? k.slice(3) : TRO[k.slice(3)]?.ai];
  return p && Math.abs(p.x - x) < 0.01 ? p : null;
};
/**
 * Thân của mấy chỗ làm việc, tính từ chân: [x0, x1, cao, z0, z1]. Chạm vào đâu trên thân cũng là chạm nó, kể cả khi mèo
 * nằm ngủ sát bên.
 */
const THAN = {
    oven: [-1, 1, 1.75, -0.8, 0.9],
    cow: [-0.95, 0.95, 1.5, -0.4, 0.4],
    ga: [-1.35, 1.35, 0.8, -1, 1.05],
    vac: [-0.5, 0.5, 1, -0.5, 0.5],
  },
  hopThan = new THREE.Box3();
const trungThan = (k, x, z) => {
  const h = THAN[k],
    y = groundY(x, z);
  if (!h) return false;
  hopThan.min.set(x + h[0], y, z + h[3]);
  hopThan.max.set(x + h[1], y + h[2], z + h[4]);
  return !!ray.ray.intersectBox(hopThan, hit);
};
/** Chạm vào mặt ruộng, khung gỗ hay ngọn cây ở mép trên luống: người đang đi ngang không được nhận cú chạm này. */
const trenRuong = (px, py) => {
  const [x, z] = ground(px, py, 0.15);
  return field.at(x, z, 0.6) >= 0;
};
export function tapThing(px, py) {
  const gia = vuon.parts.cupnha && choCup(),
    ruong = trenRuong(px, py);
  let coThan = false;
  const H = [
    ...(gia ? [['cup', gia[0], 0.8, gia[1], 44]] : []),
    ...S.do.flatMap((o) => {
      const it = R.ITEMS[o.k];
      if (!it.ky || !goi.coHinh(o.k)) return [];
      const [x, z] = R.center(it, o);
      return [[TRO[it.ky] ? `ky-${it.ky}` : `mon-${it.ky}`, x, o.k === 'otrung' ? 0.35 : 0.8, z, 34]];
    }),
    ...S.do
      .filter((o) => o.k === 'cay')
      .map((o) => {
        const [x, z] = R.center(R.ITEMS.cay, o);
        return ['cay', x, 1.35, z, R.coMon(S, 'tao') ? 44 : 1, o];
      }),
    ['ga', SPOT.ga.x, 0.8, SPOT.ga.z, 48],
    ...(S.do.some((o) => o.k === 'vac') ? [['vac', SPOT.vac.x, 0.7, SPOT.vac.z, 46]] : []),
    ...goi.choTrai(),
    ...(chung.hoiTet?.d3.cho() ?? []),
    ...goi.muaLe.cho(),
    ...(tuyet.nguoi() ? [['tuyet', ...tuyet.nguoi(), 40]] : []),
    ...(luaTrai.dang ? [['lua', luaTrai.dang[0], 0.6, luaTrai.dang[1], 40]] : []),
    ...(vatNho.meo.co ? [['meo', vatNho.meo.x, 0.3, vatNho.meo.z, 26]] : []),
    ['cow', cow.pos.x, 0.8, cow.pos.z, 50],
    ['oven', SPOT.oven.x, 0.9, SPOT.oven.z, 50],
    ...(chung.thuLa?.cho() ?? []),
    ['molly', SPOT.molly.x, 0.9, SPOT.molly.z, 44],
    ['nha', SPOT.nha.x, 2.4, SPOT.nha.z + 1.4, 84],
    ...(BEP.xuongMo(S) ? [['kho', SPOT.kho.x, 1.3, SPOT.kho.z + 0.8, 54]] : []),
    ...(S.stage >= 2 ? [['xe', SPOT.xe.x, 0.8, SPOT.xe.z, 54]] : []),
    ...['harry', 'hermione', 'luna', 'hagrid']
      .filter((t) => folk.by[t]?.on && folk.by[t].s.visible && !coTro(t))
      .map((t) => [`ng-${t}`, folk.by[t].x, 1.0, folk.by[t].z, t === 'hagrid' ? 46 : 34]),
    ...NGUOI.filter(([id, ai]) => folk.by[ai].on && folk.by[ai].s.visible && (!TRO[id].mo || moDuoc(S, id))).map(
      ([id, ai]) => [`ky-${id}`, folk.by[ai].x, 1.0, folk.by[ai].z, 38],
    ),
  ]
    .map(([k, x, y, z, r, vat]) => {
      const p = aiO(k, x),
        [a, b] = toScreen(x, y, z),
        [c, d] = p ? toScreen(...folk.dau(p.ten)) : [a, b],
        l = (c - a) ** 2 + (d - b) ** 2,
        t = l ? Math.min(1, Math.max(0, ((px - a) * (c - a) + (py - b) * (d - b)) / l)) : 0;
      /* người thì đo tới cả đoạn từ ngực lên đầu, để chạm vào mặt vẫn trúng người */
      const than = trungThan(k, x, z);
      coThan ||= than;
      return [
        k,
        Math.hypot(a + (c - a) * t - px, b + (d - b) * t - py) /
          (r * Math.max(1, view.zoom) * (innerWidth > 760 ? 1.25 : 1)),
        x,
        z,
        vat,
        p,
        t,
        than,
      ];
    })
    .filter((a) => (a[1] < 1 || a[7]) && !(ruong && (a[5]?.way || a[5]?.duoi)))
    .map(([k, xa, x, z, vat, p, t, than]) => [
      k,
      xa,
      x,
      z,
      vat,
      !!p,
      than
        ? xa * 0.5
        : xa +
          (p?.way
            ? 0.25
            : k === 'meo'
              ? coThan
                ? 0.35
                : -0.3
              : k === 'trai:tet-de' || k.startsWith('trai:le-')
                ? -0.6 /* dê đứng sau cây táo chín: chạm là xua dê, không phải hái táo */
                : 0),
      !!p && t > 0.55 && xa < 0.6 /* trúng mặt, không phải trúng ngực */,
      than,
    ])
    .sort((a, b) => a[6] - b[6]);
  /* vật gần nhất với người gần nhất: vật đang có việc chờ thì được cộng thêm phần nhường; chú mèo nhỏ cũng được
     nhường khi đứng sát người */
  const vat = H.find((a) => !a[5]),
    ng = H.find((a) => a[5]),
    T =
      !vat || !ng
        ? (vat ?? ng)
        : (vat[8] ? vat[1] : vat[6]) -
              Math.max(
                nhuong(vat[0], vat[4]),
                LAM_VIEC.has(vat[0]) && (vat[8] || vat[1] < 0.75) && !ng[7] ? (vat[8] ? 9 : 0.75) : 0,
              ) <=
            ng[6]
          ? vat
          : ng;
  if (T?.[0].startsWith('ng-')) {
    snd.start();
    snd.pop();
    if (!VM.cham(T[0].slice(3))) sinh.chao(T[0].slice(3));
    return;
  }
  if (T?.[0].startsWith('ky-')) {
    snd.start();
    snd.pop();
    bits.burst(T[2], 1, T[3], 10, ['#ffe27a', '#fff6cf', '#ffc23c'], { up: 2, size: 0.05, g: 1.5, life: 1 });
    tro.moi(T[0].slice(3));
    return;
  }
  if (T?.[0] === 'mon-floo') {
    snd.start();
    snd.pop();
    void goi.thamBan.mo();
    return;
  }
  if (T?.[0] === 'mon-xuong') {
    snd.start();
    const o = S.do.find((q) => {
      const [a, b] = R.center(R.ITEMS[q.k], q);
      return R.ITEMS[q.k].ky === 'xuong' && a === T[2] && b === T[3];
    });
    chung.gion?.cham(o);
    return;
  }
  if (T?.[0] === 'kho') {
    snd.start();
    snd.pop();
    void goi.hogBang.moXuong();
    return;
  }
  if (T?.[0].startsWith('mon-')) {
    snd.start();
    snd.pop();
    bits.burst(T[2], 1, T[3], 10, ['#ffe27a', '#fff6cf', '#ffc23c'], { up: 2, size: 0.05, g: 1.5, life: 1 });
    ({
      tet: () => goi.chamTet(T[2], T[3]),
      hog: () => goi.chamHog(T[2], T[3]),
      nang: () => moSua(),
      giong: () => moSoGiong(SO5),
      hoi: openHoi,
      anh: () => {
        const c = S.do.find((o) => o.k === 'mayanh'),
          [a, b] = c ? R.center(R.ITEMS.mayanh, c) : [99, 99];
        if (Math.hypot(a - T[2], b - T[3]) < 0.4) goi.mayAnh.mo();
        else goi.mayAnh.album();
      },
      cuoi: () => {
        const o = S.do
          .filter((q) => R.ITEMS[q.k].ky === 'cuoi')
          .sort(
            (a, b) =>
              Math.hypot(R.center(R.ITEMS[a.k], a)[0] - T[2], R.center(R.ITEMS[a.k], a)[1] - T[3]) -
              Math.hypot(R.center(R.ITEMS[b.k], b)[0] - T[2], R.center(R.ITEMS[b.k], b)[1] - T[3]),
          )[0];
        if (o?.k === 'dongho10') xemKim();
        else
          hint(
            {
              leucuoi: 'Vết vá hình con rồng nằm ở mặt sau.',
              sannhay: 'Percy vẫn lén tập bước nhảy ở đây lúc không ai nhìn.',
              banhcuoi: 'Ron thề là chỉ liếm một chút kem ở tầng dưới.',
            }[o?.k] ?? 'Đám cưới vui thật.',
            4,
          );
      },
      sao: goi.banPhao,
      truyen: () => {
        const [u, w] = toScreen(T[2], 1.7, T[3]);
        denTroi.tha((u / innerWidth) * 2 - 1, 1 - (w / innerHeight) * 2, {
          xa: 30,
          co: 1.5 / Math.sqrt(view.zoom),
          len: 0.2,
          dai: 9,
        });
        snd.phep();
        hint('Ngọn đèn bay lên, mang theo một điều ước.', 3.5);
      },
      cap: () => goi.vuiDo(T[2], T[3]),
      xe: () => goi.vuiDo(T[2], T[3]),
      cu: () => hint(`${S.nha ? `Nhà ${NHA[S.nha]?.vi ?? ''}. ` : ''}Hang Sóc, có người ở từ lâu lắm rồi.`, 3.5),
    })[T[0].slice(4)]?.();
    return;
  }
  if (T?.[0].startsWith('trai:')) {
    snd.start();
    snd.pop();
    goi.bamTrai(T[0].slice(5));
    return;
  }
  if (T?.[0] === 'tuyet') {
    chamTuyet();
    return;
  }
  if (T?.[0] === 'lua') {
    snd.start();
    const ai = luaTrai.chao();
    if (ai) sinh.chao(ai);
    return;
  }
  if (T?.[0].startsWith('thu:')) {
    goi.chamThu(T[0].slice(4));
    return;
  }
  if (T?.[0] === 'meo') {
    snd.start();
    vatNho.meo.chao();
    return;
  }
  if (T?.[0] === 'cup') {
    xemCup();
    return;
  }
  if (T?.[0] === 'cay') return goi.tapCay(T[4]);
  if (T?.[0] === 'ga') return goi.tapGa();
  if (T?.[0] === 'vac') return goi.tapOven('vac');
  if (T?.[0] === 'cow') goi.tapCow();
  else if (T?.[0] === 'oven') goi.tapOven();
  else if (T?.[0] === 'molly' || T?.[0] === 'nha') openOrder();
  else if (T?.[0] === 'xe') {
    if (!S.mill) openMill();
    else {
      car.fly();
      folk.by.arthur.wave = 2.5;
      snd.start();
      snd.big();
    }
  }
}
/* cho các phần nạp trước gọi tới */
Object.assign(goi, { choTro });
