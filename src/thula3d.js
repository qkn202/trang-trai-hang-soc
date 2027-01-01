// Bảy con vật lạ đi lại trong trại: mỗi con một dáng đi, một chỗ quen và một cách đáp lại khi được vuốt. Chỉ là phần
// nhìn, luật nằm ở thula.js.
// Tệp này chỉ tải khi trại đã có con vật đầu tiên hoặc có con đang muốn tới.
import { Sprite, tex } from './painted.js';
import { HINH_THU } from './thulahinh.js';
import { THU, coThu, rongO } from './thula.js';
import { taiDo } from './tudo.js';
import { PEN, SPOT, groundY, streamZ } from './world.js';

const ngau = (a, b) => a + Math.random() * (b - a),
  chon = (a) => a[Math.floor(Math.random() * a.length)],
  kep = (v, a, b) => Math.min(b, Math.max(a, v));
/**
 * v: tốc độ đi. nhip: mấy khung bước mỗi giây. nay: độ nhún khi đi. nghi: đứng yên mấy giây. to: con lớn, đứng cạnh
 * người chứ không đứng trước. mieng: [xa, cao] của miệng tính từ chân. cham: bán kính chạm.
 */
const CACH = {
  arnold: { v: 0.75, nhip: 7, nay: 0.13, nghi: [4, 11], mieng: [0.2, 0.25], cham: 25, cao: 0.6 },
  nauy: { v: 0.55, nhip: 0, nay: 0.05, nghi: [3, 8], mieng: [0.36, 0.62], cham: 27, cao: 0.95 },
  rong: { v: 0.7, nhip: 6, nay: 0.02, nghi: [8, 18], mieng: [0.62, 1.06], cham: 42, cao: 1.45, to: 1 },
  bangma: { v: 0.62, nhip: 5, nay: 0.02, nghi: [9, 20], mieng: [0.7, 1.5], cham: 44, cao: 2, to: 1 },
  niffler: { v: 1.15, nhip: 11, nay: 0.03, nghi: [6, 14], mieng: [0.3, 0.4], cham: 27, cao: 0.7 },
  vongma: { v: 0.6, nhip: 5, nay: 0.02, nghi: [9, 20], mieng: [0.6, 1.25], cham: 42, cao: 1.65, to: 1 },
  kylan: { v: 0.8, nhip: 6, nay: 0.03, nghi: [7, 15], mieng: [0.55, 1.05], cham: 40, cao: 1.45, to: 1 },
};
/** Chỗ quen của từng con, tính theo nhà cửa đang ở đâu. xe: chỗ xe hàng cuối tuần đang đỗ. */
const cho = (id, xe) =>
  ({
    arnold: [
      [SPOT.molly.x + 1.7, SPOT.molly.z + 1.5],
      [SPOT.tiec.x - 2, SPOT.tiec.z + 2],
      [SPOT.oven.x + 1.8, SPOT.oven.z + 1.6],
      [1.2, -5.6],
    ],
    nauy: [
      [SPOT.ga.x + 2.1, SPOT.ga.z + 1.2],
      [SPOT.ga.x + 0.8, SPOT.ga.z + 2.1],
      [SPOT.oven.x - 1.7, SPOT.oven.z + 0.8],
      [SPOT.ga.x + 1.6, SPOT.ga.z - 1.6],
    ],
    rong: [
      [PEN.x1 + 2.4, -2.4],
      [PEN.x1 + 1.9, -5.2],
      [6.6, 1.2],
      [-1, -5],
    ],
    bangma: [
      [-5.4, -4.6],
      [PEN.x1 + 2.2, -4.2],
      [6.8, 3],
      [-6.4, 2.8],
    ],
    niffler: [
      [SPOT.kho.x + 2, SPOT.kho.z + 2.4],
      [SPOT.xe.x + 1.8, SPOT.xe.z + 1.8],
      [SPOT.vac.x - 1.5, SPOT.vac.z + 1.2],
      [5.6, 0.4],
      [SPOT.tiec.x + 1.4, SPOT.tiec.z + 2.2],
    ],
    vongma: xe
      ? [[xe[0] + 2.2, xe[1] + 0.4]]
      : [
          [SPOT.molly.x - 3.6, SPOT.molly.z + 2.4],
          [-5.6, -4.2],
          [6.4, -1.2],
        ],
    kylan: [
      [7.2, -6.2],
      [6.6, -3.4],
      [5.8, 1.8],
      [-1.6, -5.2],
    ],
  })[id];

export class ThuLa {
  /** S: trại đang xem. xe: chỗ xe hàng. rung: rung nhẹ màn hình. */
  constructor(scene, { nav, S, bits, snd, xe, rung }) {
    Object.assign(this, { scene, nav, S, bits, snd, xe, rung });
    this.con = {};
    this.dang = {};
    this.tat = false;
    this.sao = null;
  }
  to(id) {
    return !!CACH[id].to;
  }
  /** Tải đủ hình của một con; hỏng thì lần sau thử lại. */
  tai(id) {
    const L = Object.keys(HINH_THU).filter((n) => n.startsWith(`thula/${id}-`));
    return (this.dang[id] ??= Promise.all(L.map((n) => taiDo(n, HINH_THU[n])))
      .then(() => {
        const s = new Sprite(this.scene, `thula/${id}-dung`, {
          joint: id === 'nauy' ? [0.6, 0.3, 1, 0.22] : [0.5, 0.5, 1, 0.1],
        });
        s.visible = false;
        this.con[id] = {
          id,
          s,
          x: 0,
          z: 0,
          k: 'dung',
          t: ngau(2, 6),
          mat: -1,
          way: null,
          bay: 0,
          lam: null,
          u: 0,
          moi: true,
        };
      })
      .catch((e) => {
        delete this.dang[id];
        throw e;
      }));
  }
  hinh(c, d) {
    return tex[`thula/${c.id}-${d}`] ? `thula/${c.id}-${d}` : `thula/${c.id}-dung`;
  }
  /** Giờ này nó có ở trại không: bé rồng tối về với mẹ, vong mã tối mới ra. */
  gio(id, night) {
    return id === 'rong' ? night < 0.5 : id === 'vongma' ? night > 0.42 : true;
  }
  mieng(c) {
    const [a, b] = CACH[c.id].mieng;
    return [c.x + a * c.mat, groundY(c.x, c.z) + b + (c.cao ?? 0), c.z + 0.05];
  }
  /**
   * Bắt con vật làm một động tác: nay (nhún vui), cui (cúi chào), khe (khè lửa), hathoi (hắt hơi), canh (xòe cánh),
   * chay (vụt đi).
   */
  lam(id, k) {
    const c = this.con[id];
    if (!c) return;
    c.lam = k;
    c.u = 0;
    if (k !== 'chay') {
      c.way = null;
      c.k = 'dung';
      c.t = Math.max(c.t, 4);
    }
    if (k === 'khe') {
      this.snd.hiss(this.snd.t, 0.3, 1800, 500, 0.12);
      this.phun(c, 9, 0.6);
    } else if (k === 'nay') this.snd.nay();
    else if (k === 'canh') this.snd.gio();
  }
  phun(c, n, xa) {
    const [x, y, z] = this.mieng(c);
    for (let i = 0; i < n; i++)
      this.bits.add(
        x,
        y + ngau(-0.05, 0.05),
        z,
        c.mat * ngau(0.8, 2.6) * xa,
        ngau(0.1, 0.9),
        ngau(-0.2, 0.3),
        0.06,
        0.06,
        0.06,
        chon(['#ffb03a', '#ff7a2e', '#ffe27a', '#8b8078']),
        ngau(0.4, 0.9),
        0.2,
      );
  }
  tim(id) {
    const c = this.con[id];
    if (!c) return;
    for (let i = 0; i < 6; i++)
      this.bits.add(
        c.x + ngau(-0.35, 0.35),
        groundY(c.x, c.z) + CACH[id].cao * 0.9,
        c.z + 0.1,
        ngau(-0.4, 0.4),
        ngau(0.8, 1.4),
        0.1,
        0.055,
        0.055,
        0.055,
        chon(['#ff9db0', '#ff6a7c', '#ffd3a0', '#fff1d0']),
        1.2,
        0.6,
      );
  }
  /** Người chơi vuốt con vật. */
  chao(id) {
    this.lam(
      id,
      { arnold: 'nay', nauy: 'khe', rong: 'hathoi', bangma: 'cui', niffler: 'chay', vongma: 'canh', kylan: 'hoa' }[id],
    );
    if (id === 'niffler') this.vut(this.con[id]);
    if (id !== 'arnold' && id !== 'niffler') setTimeout(() => this.tim(id), 650);
    else this.tim(id);
    if (id === 'niffler' || id === 'kylan') this.snd.chime(1);
  }
  /** Vừa được cho ăn. */
  an(id) {
    const c = this.con[id];
    if (!c) return;
    c.lam = 'an';
    c.u = 0;
    c.way = null;
    c.k = 'dung';
    c.t = Math.max(c.t, 5);
    const [x, y, z] = this.mieng(c);
    for (let i = 0; i < 10; i++)
      this.bits.add(
        x,
        y * 0.6,
        z + 0.1,
        ngau(-0.7, 0.7),
        ngau(0.4, 1.3),
        ngau(0, 0.4),
        0.04,
        0.04,
        0.04,
        chon(['#ffd35a', '#e08a3a', '#8cc05a']),
        0.8,
        3,
      );
    this.tim(id);
  }
  vut(c) {
    if (!c) return;
    for (let i = 0; i < 8; i++)
      this.bits.add(
        c.x,
        groundY(c.x, c.z) + 0.25,
        c.z,
        ngau(-1, 1),
        ngau(0.5, 1.6),
        ngau(-0.2, 0.4),
        0.035,
        0.035,
        0.035,
        chon(['#ffe27a', '#fff6cf', '#ffc23c']),
        1,
        1.5,
      );
    const L = cho('niffler').sort((a, b) => Math.hypot(b[0] - c.x, b[1] - c.z) - Math.hypot(a[0] - c.x, a[1] - c.z));
    this.di(c, ...L[Math.floor(Math.random() * 2)], 2.9);
  }
  xaCon(c, x, z) {
    return Object.values(this.con).every((o) => o === c || !o.s.visible || Math.hypot(o.x - x, o.z - z) > 1.7);
  }
  di(c, x, z, v) {
    const L = this.nav.path(c.x, c.z, ...this.nav.near(x, z));
    if (!L?.length) {
      c.k = 'dung';
      c.t = 4;
      return;
    }
    c.way = L.map((p) => [...p]);
    c.v = v ?? CACH[c.id].v;
    c.k = 'di';
  }
  datCho(c) {
    for (let i = 0; i < 6; i++) {
      const [x, z] = chon(cho(c.id, this.xe?.())),
        q = this.nav.thoang(x + ngau(-0.6, 0.6), z + ngau(-0.4, 0.4), this.to(c.id) ? 3 : 2.2);
      if (i === 5 || this.xaCon(c, ...q)) return q;
    }
    return [c.x, c.z];
  }
  /* ---- lúc diễn cảnh ---- */
  /** Đưa con vật vào cảnh, mọi con khác lánh đi. moi: lần đầu tới nên bước vào từ ngoài. */
  len(id, x, z, moi) {
    const c = this.con[id];
    if (!c) return;
    this.sao = id;
    c.lam = null;
    c.way = null;
    c.bay = 0;
    c.moi = false;
    c.z = z;
    c.mat = -1;
    c.x = x;
    c.k = 'dung';
    c.t = 99;
    if (moi) {
      c.x = x + 3.4;
      c.way = [[x, z]];
      c.v = this.to(id) ? 2.6 : 3;
      c.k = 'di';
    }
  }
  /** Chỗ đứng đầu tiên còn trống trong danh sách, chừa đủ bề ngang cho con to. */
  choDien(L, to) {
    const r = to ? 0.75 : 0.35,
      ok = ([x, z]) =>
        [
          [0, 0],
          [-r, 0],
          [r, 0],
          [0, 0.35],
          [0, -0.35],
        ].every(([a, b]) => this.nav.free(x + a, z + b)) && Math.abs(z - streamZ(x)) > (to ? 1.9 : 1.3);
    return L.find((p) => ok(p) && !this.nav.khuat(...p)) ?? L.find(ok) ?? this.nav.thoang(...L.at(-1), 3);
  }
  nhin(id, x) {
    const c = this.con[id];
    if (c && c.k !== 'di') c.mat = x > c.x ? 1 : -1;
  }
  het() {
    if (!this.sao) return;
    const c = this.con[this.sao];
    this.sao = null;
    if (c) c.t = 5;
  }
  /** Danh sách chỗ chạm cho tapThing. */
  cho() {
    return Object.values(this.con)
      .filter((c) => c.s.visible && !c.bay)
      .map((c) => [`thu:${c.id}`, c.x, CACH[c.id].cao * 0.45, c.z, CACH[c.id].cham]);
  }
  /** Đỉnh đầu con vật, null là đang vắng. */
  dau(id) {
    const c = this.con[id];
    return c?.s.visible && !c.bay ? [c.x, groundY(c.x, c.z) + CACH[id].cao + 0.35, c.z] : null;
  }
  update(dt, now, night, sun, { canh = false, an = false } = {}) {
    const s = this.S();
    for (const { id } of THU) {
      const c = this.con[id];
      if (!c) {
        if (coThu(s, id) && !this.dang[id])
          this.tai(id).catch(() => {
            /* lát nữa thử lại */
          });
        continue;
      }
      const dien = this.sao === id;
      if (
        !dien &&
        (canh || an || !coThu(s, id) || (id === 'rong' && rongO(s) !== 'trai')) /* đang ở Lều Hét hoặc Romania */
      ) {
        c.s.visible = false;
        if (!coThu(s, id)) c.moi = true;
        continue;
      }
      if (!dien) this.vang(c, night, dt);
      if (!c.s.visible && !dien) continue;
      c.s.visible = true;
      this.buoc(c, dt, now, night, sun, dien);
    }
  }
  /** Tới giờ về thì bay lên rồi khuất; tới giờ ra thì đáp xuống. */
  vang(c, night, dt) {
    const o = this.gio(c.id, night);
    if (c.moi) {
      c.moi = false;
      [c.x, c.z] = this.nav.thoang(...cho(c.id, this.xe?.())[0], 3);
      c.bay = o ? 0 : 1;
      c.s.visible = o;
    }
    if (o ? c.bay > 0 : c.bay < 1) {
      if (o && c.bay >= 1) [c.x, c.z] = this.datCho(c);
      c.bay = kep(c.bay + (o ? -dt : dt) / 2.6, 0, 1);
      c.way = null;
      c.k = 'dung';
      c.lam = null;
    }
    c.s.visible = c.bay < 1;
  }
  buoc(c, dt, now, night, sun, dien) {
    const K = CACH[c.id],
      u = c.s.u,
      ngu = night > 0.7 && c.id !== 'vongma' && !dien;
    let hop = 0,
      nen = 1,
      nghieng = 0,
      d = 'dung';
    c.t -= dt;
    if (c.lam) {
      c.u += dt;
    }
    if (c.k === 'di' && c.way?.length) {
      const [gx, gz] = c.way[0],
        dx = gx - c.x,
        dz = gz - c.z,
        xa = Math.hypot(dx, dz),
        v = c.v;
      if (Math.abs(dx) > 0.04) c.mat = dx > 0 ? 1 : -1;
      if (xa < 0.08) {
        c.way.shift();
        if (!c.way.length) {
          c.way = null;
          c.k = 'dung';
          c.t = ngau(...K.nghi);
          if (c.lam === 'chay') c.lam = null;
        }
      } else {
        const b = Math.min(xa, dt * v);
        c.x += (dx / xa) * b;
        c.z += (dz / xa) * b;
      }
      const n = K.nhip * Math.max(1, v / K.v);
      c.pha = (c.pha ?? 0) + dt * n;
      d = K.nhip ? `di${1 + (Math.floor(c.pha) % 4)}` : 'dung';
      hop = Math.abs(Math.sin((K.nhip ? c.pha * 0.5 : now * 5) * Math.PI)) * K.nay;
      if (!K.nhip) nghieng = Math.sin(now * 11) * 0.07;
      if (c.id === 'kylan' && Math.random() < dt * 5)
        this.bits.add(
          c.x,
          groundY(c.x, c.z) + 0.08,
          c.z,
          0,
          0.25,
          0,
          0.035,
          0.035,
          0.035,
          chon(['#ffd1e6', '#d9ecff', '#fff6cf']),
          1.3,
          0,
        );
    } else if (!dien && !c.lam && c.t < 0) {
      if (ngu) c.t = 15;
      else this.di(c, ...this.datCho(c));
    }
    /* động tác riêng, tính theo giây kể từ lúc bắt đầu */
    const q = c.u;
    if (c.lam === 'nay') {
      hop += Math.abs(Math.sin(q * 6.5)) * (K.to ? 0.16 : 0.34) * Math.max(0, 1 - q / 1.7);
      nen = 1 + Math.sin(q * 13) * 0.05 * Math.max(0, 1 - q / 1.7);
      d = 'vui';
      if (q > 1.7) c.lam = null;
    } else if (c.lam === 'cui') {
      const k = Math.sin(kep(q / 2, 0, 1) * Math.PI);
      nghieng = 0.34 * k;
      nen = 1 - 0.15 * k;
      if (q > 2) c.lam = null;
    } else if (c.lam === 'khe') {
      nghieng = 0.16 * Math.max(0, 1 - q / 0.6);
      if (q < 0.4 && Math.random() < dt * 30) this.phun(c, 1, 0.8);
      if (q > 0.9) c.lam = null;
    } else if (c.lam === 'hathoi') {
      if (q < 0.7) {
        nghieng = -0.12 * (q / 0.7);
        nen = 1 + 0.07 * (q / 0.7);
      } else {
        const k = Math.max(0, 1 - (q - 0.7) / 0.5);
        nghieng = 0.2 * k;
        nen = 1 - 0.08 * k;
        if (!c.phut) {
          c.phut = 1;
          this.snd.hiss(this.snd.t, 0.4, 900, 200, 0.22);
          this.snd.thump();
          this.phun(c, 22, 1.25);
          this.rung?.(0.25);
        }
      }
      if (q > 1.4) {
        c.lam = null;
        c.phut = 0;
      }
    } else if (c.lam === 'canh') {
      d = 'vui';
      hop += Math.sin(kep(q / 1.8, 0, 1) * Math.PI) * 0.2;
      nen = 1 + Math.sin(q * 9) * 0.02;
      if (Math.random() < dt * 14)
        this.bits.add(
          c.x + ngau(-0.8, 0.8),
          groundY(c.x, c.z) + ngau(0.1, 0.9),
          c.z,
          ngau(-0.2, 0.2),
          0.3,
          0,
          0.05,
          0.05,
          0.05,
          chon(['#8b86c8', '#c9c6f2', '#5b5794']),
          1.4,
          -0.1,
        );
      if (q > 1.8) c.lam = null;
    } else if (c.lam === 'hoa') {
      d = 'vui';
      hop += Math.abs(Math.sin(q * 5)) * 0.1 * Math.max(0, 1 - q / 1.6);
      if (Math.random() < dt * 16)
        this.bits.add(
          c.x + ngau(-0.8, 0.8),
          groundY(c.x, c.z) + 0.1,
          c.z + ngau(-0.2, 0.4),
          ngau(-0.2, 0.2),
          ngau(0.4, 0.9),
          0,
          0.05,
          0.05,
          0.05,
          chon(['#ffb3d1', '#d9ecff', '#fff1a8', '#ffffff']),
          1.5,
          0.5,
        );
      if (q > 1.6) c.lam = null;
    } else if (c.lam === 'an') {
      nghieng = 0.12 + Math.sin(q * 12) * 0.05;
      nen = 1 - 0.05 * Math.abs(Math.sin(q * 6));
      if (q > 1.8) c.lam = null;
    } else if (!dien && c.k === 'dung' && !ngu && Math.random() < dt / 26) {
      /* tự làm vài việc nhỏ khi đứng yên */
      if (c.id === 'rong') this.lam('rong', 'hathoi');
      else if (c.id === 'nauy') this.phun(c, 2, 0.5);
      else if (c.id === 'arnold') {
        c.lam = 'nay';
        c.u = 0.8;
      } else if (c.id === 'bangma' || c.id === 'vongma') c.mat *= -1;
      else if (c.id === 'niffler')
        this.bits.add(
          c.x + 0.2 * c.mat,
          groundY(c.x, c.z) + 0.5,
          c.z + 0.1,
          0,
          0.3,
          0,
          0.05,
          0.05,
          0.05,
          '#fff6cf',
          0.8,
          0,
        );
    }
    if (c.id === 'nauy' && c.k === 'dung' && !c.lam && !ngu) {
      const mo = (Math.max(0, Math.sin(now * 6) + 0.35) / 1.35) * (Math.sin(now * 0.7) > 0.2 ? 1 : 0);
      u.uNod.value += (-0.78 * mo - u.uNod.value) * Math.min(1, dt * 16);
    } else u.uNod.value *= 0.8;
    const b = c.bay,
      bay = b * b * (3 - 2 * b);
    if (b > 0) {
      hop += bay * 9;
      nghieng += Math.sin(now * 8) * 0.03;
    }
    c.s.use(this.hinh(c, d));
    c.s.flip = c.mat;
    u.uSquash.value = nen + Math.sin(now * (ngu ? 1.2 : 2) + c.id.length) * (ngu ? 0.02 : 0.011);
    u.uBend.value = nghieng;
    c.cao = hop;
    c.s.dot.visible = b < 0.12;
    c.s.place(c.x + bay * 5 * c.mat, groundY(c.x, c.z), c.z - bay * 3, sun, hop);
  }
}
