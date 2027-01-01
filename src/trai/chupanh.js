// Tải thêm bộ mô hình, máy ảnh của bác Arthur
import * as R from '../rules.js';
import { SPOT } from '../world.js';
import { groundY, streamZ, GUONG } from '../dat.js';
import { boCua, canBo } from '../bo.js';
import { nightAt } from '../light.js';
import { loadBaked } from '../baked.js';
import { MayAnh } from '../mayanh.js';
import { chung, goi } from './chung.js';
import { $, KEY, S, save } from './trangthai.js';
import {
  canvas,
  gl,
  scene,
  cam,
  icon,
  vuon,
  field,
  cow,
  folk,
  hens,
  lun,
  owl,
  vatNho,
  datMoi,
  snd,
  bay,
  treoAnh,
} from './canh.js';
import { view, khepNhin, fit, thaMay, toScreen, ground } from './mayquay.js';
import { hint } from './giaodien.js';
import { sheet } from './bongbong.js';
import { open } from './bang.js';
import { VM } from './giaodon.js';
import { xay } from './xay.js';

/* ---------- sổ trại: cấp, khu đất, món lớn, xe hàng ---------- */
/** Tải thêm bộ mô hình khi trại tới lúc cần, xong thì bày lại. */
export const daTai = {},
  daCo = new Set();
export function taiBo(bo) {
  return (daTai[bo] ??= goi.hinhDu
    .then(() => loadBaked(bo))
    .then(async (a) => {
      for (const t of Object.values(a.anh))
        if (t.isTexture) {
          gl.initTexture(t);
          await new Promise((ok) => setTimeout(ok, 30));
        }
      /* mỗi nhịp chỉ đưa một tấm lên card đồ hoạ */
      vuon.them(a);
      daCo.add(bo);
      fit();
      bay(xay.cam?.ref);
      if (xay.on) xay.ve();
      chung.drawn = '';
    })
    .catch((e) => {
      console.warn('chưa tải được', bo, e);
      delete daTai[bo];
    }));
}
export const taiCan = (s = S) => Promise.all(canBo(s).map(taiBo)),
  coHinh = (k) => !boCua(k) || daCo.has(boCua(k));
/* ---------- máy ảnh Muggle của bác Arthur ---------- */
/**
 * Mọi thứ chụp được đang có trên màn hình: { id, o: tâm trên màn hình, cao: cỡ trên màn hình, dep: đúng khoảnh khắc ba
 * sao }.
 */
export function vatChup() {
  const L = [],
    night = nightAt(S.t),
    xien = (S.t > 0.2 && S.t < 0.34) || (S.t > 0.62 && S.t < 0.76),
    nguoi = folk.all.filter((p) => p.on && p.s.visible && !(p.sh?.k === 'mua' && p.sh.an)); // ai đang trú trong nhà thì không có trong ảnh
  const them = (id, x, y, z, h, dep) => {
      const [a, b] = toScreen(x, y, z),
        [c, d] = toScreen(x, y + h, z),
        cao = Math.hypot(c - a, d - b);
      if (a < -80 || a > innerWidth + 80 || b < -80 || d > innerHeight + 80) return;
      L.push({ id, o: [(a + c) / 2, (b + d) / 2], cao, dep: !!dep });
    },
    gan = (x, z, r) => nguoi.some((p) => Math.hypot(p.x - x, p.z - z) < r);
  for (const p of nguoi) {
    const [a, b] = toScreen(p.x, groundY(p.x, p.z), p.z),
      [c, d] = toScreen(...folk.dau(p.ten)),
      cao = Math.hypot(c - a, d - b);
    L.push({
      id: `p-${p.ten}`,
      o: [(a + c) / 2, (b + d) / 2],
      cao,
      dep:
        p.ten === 'molly'
          ? ['molly-mung', 'molly-om', 'molly-chao'].includes(p.s.ten)
          : /^(viec|vui)-|-mung$|-an$/.test(p.s.ten),
    });
  }
  L.forEach((v, i) => {
    v.che = L.some(
      (w, j) =>
        j !== i &&
        nguoi[j].z > nguoi[i].z + 0.05 &&
        Math.abs(w.o[0] - v.o[0]) < v.cao * 0.24 &&
        w.o[1] - v.o[1] < v.cao * 0.62,
    );
  });
  them('bo', cow.pos.x, 0.1, cow.pos.z, 1.5, cow.lie > 0.7 || S.cow.food > 0);
  for (const h of hens.all)
    if (h.s.visible) {
      const q = h.s.mesh.position;
      them('ga', q.x, q.y, q.z, 0.8, h.peck > 0);
    }
  if (lun.k !== 'an') {
    const q = lun.s.mesh.position;
    them('lun', q.x, q.y, q.z, 0.9, lun.k === 'bay');
  }
  {
    const q = owl.s.mesh.position;
    them('cu', q.x, q.y, q.z, 0.85, owl.t < 3.4);
  }
  for (const b of vatNho.buom) if (b.co > 0.6) them('buom', b.x, b.y - 0.15, b.z, 0.3, b.dau > 0);
  for (const c of vatNho.chim) if (c.k !== 'di') them('chim', c.x, c.y, c.z, 0.42, c.k === 'len');
  if (vatNho.ca.visible) {
    const q = vatNho.ca.position;
    them('ca', q.x, q.y - 0.2, q.z, 0.5, true);
  }
  if (S.do.some((o) => o.k === 'chuongcuu'))
    for (const c of datMoi.cuu) them('cuu', c.x, 0.1, c.z, 1.0, (S.cuu?.len ?? 0) > 0);
  if (vatNho.meo?.co) {
    const q = vatNho.meo;
    them('meo', q.x, 0, q.z, 0.75, q.k === 'ngu');
  }
  S.plots.forEach((p, i) => {
    if (p.crop && p.g >= 1) {
      const f = field.plots[i];
      them(`r-${p.crop}`, f.x, 0.1, f.z, 1.5, xien);
    }
  });
  for (const o of S.do)
    if (R.cayChin(S, o)) {
      const [x, z] = R.center(R.ITEMS.cay, o);
      them('r-tao', x, 0.2, z, 2.6, xien);
    }
  {
    const x = SPOT.nha.x,
      z = SPOT.nha.z,
      k = L.length;
    them('nha', x, 0.2, z, S.stage >= 3 ? 7.4 : 4.6, false);
    const n = L[k];
    if (n) {
      L.length = k;
      n.dep =
        nguoi.filter((p) => {
          const [a, b] = toScreen(...folk.dau(p.ten)),
            g = mayAnh.khung();
          return Math.max(Math.abs(a - g.x), Math.abs(b - g.y)) < g.c / 2;
        }).length >= 3;
      const B = [['xuan', 'ha', 'thu', 'dong'][R.vuCua(S)]];
      if (S.weather === 'mua') B.push('mua');
      if (S.weather === 'tuyet') B.push('tuyet');
      if (night > 0.6) B.push('dem');
      else if (S.t > 0.18 && S.t < 0.3) B.push('sang');
      else if (S.t > 0.64 && S.t < 0.78) B.push('chieu');
      for (const q of B.reverse()) L.push({ ...n, id: `t-${q}` });
    }
  }
  them('n-cau', -1, 0.2, streamZ(-1), 2.4, gan(-1, streamZ(-1), 2.2));
  for (const [k, h] of [
    ['coixay', 4.4],
    ['nhakinh', 2.6],
    ['sanbong', 3.4],
    ['leucuoi', 2.5],
    ['sannhay', 2.4],
    ['dongho10', 2.1],
  ]) {
    const o = S.do.find((q) => q.k === k);
    if (o && (k !== 'sannhay' || night > 0.45)) {
      const [x, z] = R.center(R.ITEMS[k], o);
      them(`n-${k}`, x, 0.1, z, h, gan(x, z, 2.6));
    }
  }
  if (R.bacLon(S, 'guong')) them('n-guong', GUONG.x, 0, streamZ(GUONG.x), 2.8, gan(GUONG.x, streamZ(GUONG.x), 3));
  if (datMoi.xeO) them('n-xehang', datMoi.xeO[0], 0.1, datMoi.xeO[1], 2.4, gan(datMoi.xeO[0], datMoi.xeO[1], 2.6));
  return L;
}
let mayCu = null;
export const mayAnh = new MayAnh({
  get S() {
    return S;
  },
  chup: (ds, k) => VM.chup(ds, k),
  canvas,
  snd,
  hint,
  open,
  sheet,
  khoa: `${KEY}-anh`,
  treo: () => treoAnh(),
  vat: vatChup,
  diem: (o) => toScreen(...o),
  nham: ([x, y, z], px, py) => {
    const a = ground(innerWidth / 2, innerHeight / 2, view.t.y),
      b = ground(px, py, y);
    view.pan.set(x + a[0] - b[0] - view.t.x, 0, z + a[1] - b[1] - view.t.z);
    khepNhin();
  },
  icon: (k) => icon[k],
  luu: () => {
    chung.drawn = '';
    save();
  },
  ve: () => gl.render(scene, cam),
  tenMon: (k) => R.ITEMS[k].vi,
  hinhMay: () => icon['x-mayanh'] ?? icon.arthur,
  ngay: () => `Hang Sóc, ngày ${S.day}, mùa ${R.seasonOf(S).vi}`,
  mo: () => {
    thaMay();
    view.film = null;
    mayCu = { zoom: view.zoom, pan: view.pan.clone() };
    view.zoom = Math.max(view.zoom, innerHeight > innerWidth ? 1.9 : 2.1);
    $('#hint').classList.remove('on');
    chung.hintT = 0;
    taiBo('anh');
  },
  dong: () => {
    if (mayCu) {
      view.zoom = mayCu.zoom;
      view.pan.copy(mayCu.pan);
      mayCu = null;
    }
    goi.chuan();
    treoAnh();
  },
});
/* cho các phần nạp trước gọi tới */
Object.assign(goi, { taiBo, taiCan, coHinh, mayAnh });
