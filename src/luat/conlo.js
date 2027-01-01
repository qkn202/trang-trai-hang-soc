// Bón phân, bò, lò, vạc, cừu, gà, táo
import { dung } from '../luattro.js';
import { coKhu, coMon, RECIPES } from './danhmuc.js';
import { nhip, conCan, anGiup, gioLam } from './nhip.js';
import { bac, datGan } from './suasang.js';
import { CHUONG1 } from './modan.js';
import { stock } from './datmon.js';
import { dem } from './phep.js';
import { has, take } from './ruong.js';
import { nhanhLo } from './congio.js';

export function fertilize(s, i) {
  const p = s.plots[i];
  if (s.bag.phan < 1 || p.soil >= 3) return false;
  s.bag.phan -= 1;
  p.soil = Math.min(3, p.soil + 2);
  return true;
}

export function feedCow(s) {
  if (s.bag.dau < 1 || s.cow.food > 0 || s.cow.milk > 0) return false;
  s.bag.dau -= 1;
  s.cow.food = Math.min(dung(s, 'nhai') ? 0.5 : 1, conCan(s, 'sua') > 0 ? anGiup(s, 'bo') : 1);
  return true;
}

export function milkCow(s) {
  if (s.cow.milk < 1) return false;
  s.cow.milk = 0;
  s.bag.sua += 1 + bac(s, 'bo');
  dem(s, 'sua');
  s.bag.phan += 1;
  return true;
}

/**
 * Lò, vạc, ghế đan. kind và p: mẻ đang làm. cho: các mẻ xếp sẵn phía sau, mỗi mẻ là [món, đã đi được mấy phần]. ready và xong: mẻ đã chín chờ lấy.
 * Từ chương hai xếp sẵn được vài mẻ, để người chơi rời trại vẫn có thứ tự nướng nối nhau.
 */
export const CHO_LO = { oven: 3, vac: 3, que: 2 };
export const choLo = (s, o = 'oven') => (s.story < CHUONG1 ? 1 : CHO_LO[o] + (o === 'oven' ? bac(s, 'lo') : 0));
/** Các mẻ đã chín và số mẻ đang giữ ở một nơi. */
export const daXong = (s, o = 'oven') => (s[o]?.ready ? [s[o].ready, ...(s[o].xong ?? [])] : []);
export const meLo = (s, o = 'oven') => daXong(s, o).length + (s[o]?.kind ? 1 : 0) + (s[o]?.cho?.length ?? 0);
/** Số mẻ món k đang làm, đang xếp hàng hoặc đã chín chưa lấy. */
export const trongLo = (s, k) => {
  const o = RECIPES[k].o ?? 'oven',
    m = s[o];
  return m ? [m.kind, ...(m.cho ?? []).map((q) => q[0]), ...daXong(s, o)].filter((q) => q === k).length : 0;
};
export function bake(s, kind) {
  const r = RECIPES[kind],
    o = r.o ?? 'oven',
    m = (s[o] ??= { kind: null, p: 0, ready: null });
  if (!coMon(s, kind) || meLo(s, o) >= choLo(s, o) || !has(s, r.need)) return false;
  const giup = conCan(s, kind) > 0 ? 1 - gioLam(s, kind) / (nhip(s).lo[kind] / nhanhLo(s, kind)) : 0;
  take(s, r.need);
  const p = giup || (o === 'oven' && dung(s, 'lo') ? 0.5 : 0);
  if (!m.kind) Object.assign(m, { kind, p });
  else {
    m.cho ??= [];
    const i = giup ? m.cho.findIndex((q) => !(s.order.need?.[q[0]] > 0)) : -1;
    if (i >= 0) m.cho.splice(i, 0, [kind, p]);
    else m.cho.push([kind, p]);
  } // mẻ của việc truyện chen lên trước các mẻ nấu thêm
  return true;
}

/** Lấy mọi mẻ đã xong ở lò (oven), vạc (vac) hoặc ghế đan (que). Trả về món của mẻ đầu. */
export function takeBread(s, o = 'oven') {
  const L = daXong(s, o);
  if (!L.length) return null;
  for (const k of L) {
    s.bag[k] += 1 + (o === 'oven' ? bac(s, 'lo') : 0);
    dem(s, k);
  }
  s[o].ready = null;
  s[o].xong = [];
  return L[0];
}

/* ---- đàn cừu trên đồi ---- */
export const LEN = 2,
  AN_CUU = 2; // mỗi lượt ăn hai bó lúa mì, cho hai cuộn len
/** Chạm bãi cừu: xén len nếu đã dày, không thì cho ăn. Trả về 'len', 'an' hoặc null. */
export function chamCuu(s) {
  if (!coKhu(s, 'doi')) return null;
  const c = (s.cuu ??= { an: 0, len: 0 });
  if (c.len) {
    const n = c.len;
    s.bag.len += n;
    c.len = 0;
    dem(s, 'len', n);
    return 'len';
  }
  if (c.an > 0 || s.bag.lua < AN_CUU) return null;
  s.bag.lua -= AN_CUU;
  c.an = 1;
  return 'an';
}

/**
 * Đặt món của truyện ở ô trống gần at. Sân kín thì để một cái trong khay Xây, có rồi thì thôi. Trả về true nếu vừa đặt
 * lên sân.
 */
function datHoacCat(s, k, at) {
  if (s.do.some((o) => o.k === k) || stock(s, k) > 0) return false;
  if (datGan(s, k, at)) return true;
  s.co[k] = 1;
  return false;
}
/** Mở đồi cừu xong thì có bãi cừu trên đồi và ghế đan cạnh nhà. */
export function dungCuu(s) {
  datHoacCat(s, 'chuongcuu', [-20, 1]);
  datHoacCat(s, 'que', [-15, 7]);
  s.cuu ??= { an: 0, len: LEN };
}

/* ---- gà và táo ---- */
/** Chạm chuồng gà: nhặt trứng nếu có, không thì rải một bó lúa mì. Trả về 'trung', 'an' hoặc null. */
export function chamGa(s) {
  if (!coMon(s, 'trung')) return null;
  const g = s.ga;
  if (g.trung) {
    const n = g.trung;
    s.bag.trung += n;
    g.trung = 0;
    dem(s, 'trung', n);
    return 'trung';
  }
  if (g.an > 0 || s.bag.lua < 1) return null;
  s.bag.lua -= 1;
  g.an = conCan(s, 'trung') > 0 ? anGiup(s, 'ga') : 1;
  return 'an';
}
export const TRUNG = 2,
  TAO_CAY = 2,
  CAY_CHIN = 4; // mỗi lượt gà đẻ hai trứng; tối đa bốn cây táo chín cùng lúc, mỗi cây hai quả
/** Số cây táo đang chín. Cây chín dần theo thời gian (troi), không cần chăm. */
export const conTao = (s) =>
  coMon(s, 'tao') ? Math.min(s.tao?.n ?? CAY_CHIN, s.do.filter((o) => o.k === 'cay').length) : 0;
/** Cây thứ mấy trong trại đang chín: các cây đầu danh sách, trừ cây vừa hái. */
export const cayChin = (s, o) => {
  let n = conTao(s);
  if (!n || o.k !== 'cay') return false;
  const L = s.do.filter((q) => q.k === 'cay');
  return L.indexOf(o) >= L.length - n;
};
export function haiTao(s, o) {
  const n = conTao(s);
  if (!n || o?.k !== 'cay') return 0;
  s.tao = { n: n - 1, p: s.tao?.p ?? 0 };
  const L = s.do.indexOf(o);
  s.do.splice(L, 1);
  s.do.splice(s.do.findIndex((q) => q.k === 'cay') < 0 ? L : s.do.findIndex((q) => q.k === 'cay'), 0, o);
  s.bag.tao += TAO_CAY;
  dem(s, 'tao', TAO_CAY);
  return TAO_CAY;
}
/** Dựng vạc của Hermione ở chỗ trống gần lò gạch nhất. */
export function dungVac(s) {
  const lo = s.do.find((o) => o.k === 'lo') ?? { i: -6, j: -6 };
  return datHoacCat(s, 'vac', [lo.i + 1, lo.j + 4]);
}
