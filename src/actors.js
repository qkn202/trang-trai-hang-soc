// Bò Cúc, nhà Weasley và bạn bè, đàn gà, thần lùn vườn, cú đưa thư, xe bay.
import * as THREE from '../vendor/three.min.js';
import { Kit, mat, lerp, clamp, smooth, ease } from './kit.js';
import { PEN, SPOT, XE0, dich, groundY, streamZ } from './world.js';
import { Sprite, HINH, tex } from './painted.js';
import { pumpkinBody } from './crops.js';

const part = (fn, m) => {
  const k = new Kit();
  fn(k);
  return k.mesh(m);
};
const eyes = (k, x, y, z, r) => {
  for (const s of [-1, 1]) {
    k.ball(r, '#2b1a12', { d: 1, p: [s * x, y, z], ao: 0 });
    k.ball(r * 0.36, '#ffffff', { d: 0, p: [s * x + r * 0.35, y + r * 0.4, z + r * 0.8], ao: 0 });
  }
};

export class Cow {
  constructor(scene) {
    const m = (this.mat = mat());
    this.g = new THREE.Group();
    const patch = (x, y, z) => {
      const n = Math.sin(x * 5 + 1.2) * Math.cos(z * 4.2 + 0.4) + Math.sin(y * 6 + z * 2) * 0.45;
      return n > 0.42 ? '#a5673f' : '#fff3df';
    };
    this.body = part((k) => {
      k.ball(0.5, '#fff', { d: 3, p: [0, 0.72, 0], s: [0.86, 0.82, 1.28], cf: patch, ao: 0.28 });
      k.ball(0.17, '#f4a9a0', { p: [0, 0.4, -0.28], s: [1, 0.7, 1] });
    }, m);
    this.head = part((k) => {
      k.ball(0.3, '#fff3df', {
        d: 2,
        p: [0, 0.03, 0.05],
        s: [0.95, 1, 0.95],
        cf: (x) => (x > 0.08 ? '#a5673f' : '#fff3df'),
      });
      k.ball(0.21, '#f6b7ab', { d: 2, p: [0, -0.11, 0.27], s: [1.1, 0.76, 0.8] });
      for (const s of [-1, 1]) {
        k.ball(0.028, '#8f4a45', { d: 0, p: [s * 0.08, -0.06, 0.43] });
        k.ball(0.12, s > 0 ? '#a5673f' : '#fff3df', {
          d: 1,
          p: [s * 0.35, 0.09, 0],
          s: [1.25, 0.55, 0.5],
          r: [0, 0, -s * 0.3],
        });
        k.cone(0.055, 0.19, 5, '#f3dfb4', { p: [s * 0.16, 0.34, 0.0], r: [0, 0, -s * 0.35] });
      }
      eyes(k, 0.14, 0.09, 0.27, 0.052);
      k.ball(0.12, '#a5673f', { d: 1, p: [0, 0.3, 0.1], s: [1, 0.7, 1], jit: 0.3 });
    }, m);
    this.head.position.set(0, 0.98, 0.68);
    this.bell = part((k) => {
      k.cyl(0.17, 0.17, 0.05, 10, '#d9532c', { p: [0, 0, 0], r: [0.5, 0, 0] });
      k.ball(0.07, '#ffcf4a', { p: [0, -0.17, 0.08] });
    }, m);
    this.bell.position.set(0, 0.8, 0.58);
    this.legs = [
      [-0.24, 0.36],
      [0.24, 0.36],
      [-0.24, -0.36],
      [0.24, -0.36],
    ].map(([x, z]) => {
      const l = part((k) => {
        k.cyl(0.1, 0.085, 0.42, 7, '#fff3df', { p: [0, -0.2, 0] });
        k.cyl(0.09, 0.1, 0.1, 7, '#5b3a2a', { p: [0, -0.4, 0] });
      }, m);
      l.position.set(x, 0.45, z);
      this.g.add(l);
      return l;
    });
    this.tail = part((k) => {
      k.cyl(0.022, 0.03, 0.5, 5, '#fff3df', { p: [0, -0.24, 0] });
      k.ball(0.075, '#a5673f', { p: [0, -0.5, 0], s: [1, 1.4, 1] });
    }, m);
    this.tail.position.set(0, 0.92, -0.62);
    this.g.add(this.body, this.head, this.bell, this.tail);
    this.g.scale.setScalar(1.12);
    this.pos = new THREE.Vector3(2.4, 0, -2.6);
    this.dir = 0.4;
    this.goal = null;
    this.wait = 1;
    this.joy = 0;
    this.lie = 0;
    this.gam = 0;
    this.gamT = 6 + Math.random() * 8;
    this.buoc = false;
    this.anCo = false;
    scene.add(this.g);
    this.pail = part((k) => {
      k.cyl(0.21, 0.16, 0.32, 9, '#c9d3d6', { p: [0, 0.16, 0] });
      k.cyl(0.18, 0.18, 0.03, 9, '#ffffff', { p: [0, 0.31, 0] });
    }, m);
    this.pail.visible = false;
    scene.add(this.pail);
  }
  pet() {
    this.joy = 1.4;
  }
  update(dt, now, s, night) {
    const eat = s.cow.food > 0,
      milk = s.cow.milk > 0,
      sleep = night > 0.7 && !eat,
      ranh = !eat && !milk && !sleep;
    if (!ranh) {
      this.gam = 0;
      this.buoc = false;
    }
    if (eat) this.goal = { x: PEN.x1 - 1.1, z: PEN.z0 + 1.35, face: Math.PI };
    else if (milk)
      this.goal = null; // có sữa rồi thì Cúc đứng yên chờ vắt
    else if (ranh) {
      if (this.gam > 0) {
        if (!this.goal?.face) this.goal = null;
        if ((this.gam -= dt) <= 0) {
          this.gam = 0;
          this.gamT = 6 + Math.random() * 8;
          this.buoc = false;
          this.wait = 0.8 + Math.random() * 1.4;
        }
      } else {
        this.gamT -= dt;
        if (!this.goal && this.gamT > 1 && (this.wait -= dt) < 0) {
          for (let q = 0; q < 8; q++) {
            const a = Math.random() * 6.283,
              r = 0.7 + Math.random() * 0.9,
              x = clamp(this.pos.x + Math.cos(a) * r, PEN.x0 + 0.9, PEN.x1 - 1.2),
              z = clamp(this.pos.z + Math.sin(a) * r, PEN.z0 + 1.2, PEN.z1 - 0.7);
            if (Math.hypot(x - this.pos.x, z - this.pos.z) > 0.45 || q === 7) {
              this.goal = { x, z };
              break;
            }
          }
          this.buoc = true;
          this.wait = 2.6 + Math.random() * 3.2;
        }
        if (this.gamT <= 0 && !this.goal?.face) {
          this.goal = null;
          this.gam = 3 + Math.random() * 2;
        }
      }
    }
    let speed = 0;
    if (this.goal && !(sleep && !eat)) {
      const dx = this.goal.x - this.pos.x,
        dz = this.goal.z - this.pos.z,
        d = Math.hypot(dx, dz);
      if (d > 0.08) {
        speed = 0.62;
        this.pos.x += (dx / d) * speed * dt;
        this.pos.z += (dz / d) * speed * dt;
        this.turn(Math.atan2(dx, dz), dt);
      } else {
        if (this.goal.face !== undefined) this.turn(this.goal.face, dt);
        if (!eat) this.goal = null;
      }
    }
    this.lie += ((sleep ? 1 : 0) - this.lie) * Math.min(1, dt * 2);
    this.joy = Math.max(0, this.joy - dt);
    const w = now * 7,
      hop = this.joy > 0 ? Math.abs(Math.sin(this.joy * 9)) * 0.16 : 0;
    this.g.position.set(this.pos.x, hop - this.lie * 0.3, this.pos.z);
    this.g.rotation.y = this.dir;
    this.legs.forEach((l, i) => {
      l.rotation.x = speed ? Math.sin(w + (i % 3 ? Math.PI : 0)) * 0.45 : this.lie * (i < 2 ? -1.3 : 1.3);
    });
    this.anCo = (eat || this.gam > 0) && !speed && !this.joy;
    const graze = this.anCo ? 0.75 + Math.sin(now * 8) * 0.07 : 0;
    this.head.rotation.x +=
      (graze + this.lie * 0.25 - (this.joy ? 0.3 : 0) - this.head.rotation.x) * Math.min(1, dt * 5);
    this.head.position.y = 0.98 - this.head.rotation.x * 0.32;
    this.head.rotation.z = Math.sin(now * 0.9) * 0.05 + (this.joy ? Math.sin(now * 12) * 0.14 : 0);
    this.tail.rotation.z = Math.sin(now * 2.3) * 0.3;
    this.body.scale.y = 1 + Math.sin(now * 1.8) * 0.012;
    this.pail.visible = s.cow.milk > 0;
    if (this.pail.visible)
      this.pail.position.set(this.pos.x + Math.cos(this.dir) * 0.85, 0.02, this.pos.z - Math.sin(this.dir) * 0.85);
  }
  turn(a, dt) {
    let d = a - this.dir;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    this.dir += d * Math.min(1, dt * 4);
  }
}

const face = (s, dx) => {
  if (Math.abs(dx) > 0.02) s.flip = dx > 0 ? 1 : -1;
};
/** Độ cao chỗ đứng, tính cả mặt cầu gỗ. */
const footY = (x, z) => {
  const t = (z - streamZ(-1)) / 3;
  return Math.abs(x + 1) < 0.75 && Math.abs(t) < 0.55 ? 0.4 - t * t * 1.15 : groundY(x, z);
};

/**
 * ngay: chỗ quen ban ngày, rải khắp trại cho sân nhà thoáng; chiều tối và lúc diễn cảnh thì về at hoặc tiec trong sân.
 * stage: nhà tới mức nào thì có mặt. dung: dáng đứng thường ngày. san: chỗ đứng dời theo nhà hay theo chỗ đậu xe; at và
 * tiec viết theo sân lúc đầu.
 */
const PEOPLE = [
  { ten: 'molly', dung: 'molly-nau', at: [SPOT.molly.x, SPOT.molly.z], stage: 0, san: 'nha' },
  { ten: 'arthur', dung: 'arthur-dung', at: [SPOT.arthur.x, SPOT.arthur.z], stage: 2, san: 'xe' },
  { ten: 'ron', dung: 'ron-dung', at: [-2.6, -4.55], tiec: [1.4, -7.2], stage: 3 },
  { ten: 'ginny', dung: 'n-ginny', at: [-0.85, -7.75], ngay: [SPOT.ga.x + 2.5, SPOT.ga.z + 1.6], stage: 4, san: 'nha' },
  { ten: 'harry', dung: 'n-harry', at: [3.75, -9.7], ngay: [4.7, 2.3], stage: 4, san: 'nha' },
  { ten: 'hermione', dung: 'n-hermione', at: [2.35, -9.35], stage: 4, san: 'nha' },
  { ten: 'luna', dung: 'n-luna', at: [5.35, -6.95], ngay: [5.9, -0.9], stage: 4, flip: -1, san: 'nha' },
  { ten: 'hagrid', dung: 'n-hagrid', at: [6.95, -8.35], ngay: [-4.9, 4.2], stage: 4, flip: -1, san: 'nha' },
  /* chương hai: có mặt khi kim của mình trỏ Ở nhà */
  { ten: 'fred', dung: 'n-fred', at: [-8.35, -8.75], kim: 1, san: 'xe' },
  { ten: 'george', dung: 'n-george', at: [-7.25, -7.95], kim: 1, san: 'xe' },
  { ten: 'percy', dung: 'n-percy', at: [8.7, -9.8], kim: 1, flip: -1, san: 'nha' },
  { ten: 'charlie', dung: 'n-charlie', at: [5.35, -3.3], kim: 1, flip: -1 },
  { ten: 'bill', dung: 'n-bill', at: [5.35, -10.0], kim: 1, san: 'nha' },
  /* chủ các trại bạn do máy dựng: chỉ có mặt khi mình sang thăm trại đó (hinhban.js) */
  { ten: 'neville', dung: 'n-neville', at: [5.1, -6.7], khach: 'thu-neville', stage: 0, san: 'nha' },
  /* chương bốn: hình tải sau, về ở hẳn từ chặng hai */
  { ten: 'fleur', dung: 'n-fleur', at: [6.75, -10.6], kim: 1, flip: -1, san: 'nha' },
];

/**
 * Bảng cỡ người của Bill, Fleur và cô dâu chú rể: hạ chiều cao theo bác Arthur mà đầu không nhỏ hơn đầu bác Molly quá
 * 12%.
 */
const CO_NGUOI = { bill: 0.955, fleur: 0.95, 'cuoi-bill': 0.954, 'cuoi-fleur': 0.944 },
  coNguoi = (p) => CO_NGUOI[p.s.ten] ?? CO_NGUOI[p.ten] ?? 1;

/** Dáng thường của những ai có mặt khi nhà ở mức n. */
export const coMatLuc = (n, kim) =>
  PEOPLE.filter((p) => !p.khach && (p.kim ? kim?.[p.ten] === 0 : n >= p.stage)).map((p) => p.dung);
export class Folk {
  constructor(scene, nav) {
    this.nav = nav;
    this.n = 0;
    this.all = PEOPLE.map((o, i) => {
      const s = new Sprite(scene, HINH[o.dung] ? o.dung : 'molly-nau');
      s.grow(CO_NGUOI[s.ten] ?? CO_NGUOI[o.ten] ?? 1);
      s.flip = o.flip ?? 1;
      s.u.uFlip.value = s.flip;
      return {
        ...o,
        s,
        x: o.at[0],
        z: o.at[1],
        o: [...o.at],
        home: o.at,
        wave: 0,
        seed: i * 2.4,
        pop: 0,
        dance: false,
        on: false,
        dang: null,
        way: null,
      };
    });
    this.by = Object.fromEntries(this.all.map((p) => [p.ten, p]));
    this.vui = 'nau';
    this.kim = {};
    this.sanNha = true; // đúng: ai cũng lấy chỗ trong sân làm chỗ quen
    /* quả bí bác Hagrid đặt xuống đất lúc đi làm, cỡ bằng quả đang ôm trong hình vẽ */
    this.bi = part((k) => {
      pumpkinBody(k, 0.26, { p: [0, 0.19, 0], c: '#f27a14' });
      k.cyl(0.024, 0.04, 0.11, 5, '#5e7a35', { p: [0.01, 0.41, 0], r: [0.2, 0, -0.25] });
    }, mat());
    this.bi.visible = false;
    scene.add(this.bi);
    this.biO = null;
  }
  /**
   * Đầu, mắt và hơi thở của một người: nghiêng ngó thong thả, lâu lâu liếc sang bên, chớp mắt, gật theo lời khi đang
   * nói.
   */
  songDong(p, dt, now, go, busy) {
    const u = p.s.u,
      t = now + p.seed * 3.1;
    p.noi = Math.max(0, (p.noi ?? 0) - dt);
    if ((p.liecT = (p.liecT ?? 1 + (p.seed % 3)) - dt) < 0) {
      p.liec = Math.random() < 0.45 ? 0 : (Math.random() - 0.5) * 0.15;
      p.liecT = 1.6 + Math.random() * 3.6;
    }
    const dich = go
      ? Math.sin((p.pha || now * 5.4) * 2 + 0.6) * 0.028
      : busy
        ? Math.sin(now * 7 + p.seed) * 0.07
        : p.noi > 0
          ? Math.sin(now * 6.2) * 0.045 + Math.sin(now * 2.7 + p.seed) * 0.05
          : (p.liec ?? 0) + Math.sin(t * 0.8) * 0.018;
    p.gat =
      (p.gat ?? 0) +
      (dich * p.s.bien * (this.nhe?.() ? 0.3 : 1) - (p.gat ?? 0)) *
        Math.min(1, dt * (go || busy || p.noi > 0 ? 14 : 5));
    u.uGat.value = p.gat;
    u.uTho.value = Math.sin(now * 1.9 + p.seed) * 0.022;
    if ((p.chopT = (p.chopT ?? 1 + (p.seed % 4)) - dt) < 0) {
      p.chop = 0.2;
      p.chopT = Math.random() < 0.18 ? 0.32 : 2 + Math.random() * 3.8;
    }
    p.chop = Math.max(0, (p.chop ?? 0) - dt);
    u.uNham.value = p.s.coMat ? Math.min(1, Math.sin((p.chop / 0.2) * Math.PI) * 1.35) : 0;
  }
  /** Ai đang nói, và nói trong bao lâu. */
  noi(ten, t) {
    const p = this.by[ten];
    if (p) p.noi = t;
  }
  /** Chỗ đứng thường ngày của một người, tính theo chỗ nhà và xe đang đứng. */
  cho(p, n = this.n) {
    const idx = this.all.indexOf(p),
      cu = this.nav.ganNguoi;
    this.nav.ganNguoi = (u, w) =>
      this.all.some((q, j) => j < idx && q.on && q.home && Math.hypot(q.home[0] - u, q.home[1] - w) < 1.08);
    try {
      if (!this.sanNha && p.ngay && n >= 4) return this.nav.thoang(...p.ngay, 3.2);
      const tiec = n >= 4 && p.tiec,
        [x, z] = tiec || p.at,
        [a, b] = dich[tiec ? 'nha' : p.san] ?? [0, 0];
      return this.nav.thoang(x + a, z + b, 3.6);
    } finally {
      this.nav.ganNguoi = cu;
    }
  }
  /** Nhà hoặc xe vừa dời: ai đang ở chỗ mình thì đi bộ sang chỗ mới, xa quá thì hiện ra ở đoạn cuối đường. */
  doiSan() {
    for (const p of this.all) {
      const cu = p.home,
        moi = this.cho(p);
      p.home = moi;
      if (Math.hypot(moi[0] - cu[0], moi[1] - cu[1]) < 0.05 || (p.sh && !['nha', 've'].includes(p.sh.k))) continue;
      if (!p.on) {
        [p.x, p.z] = moi;
        p.o = [...moi];
        continue;
      }
      this.di(p.ten, ...moi, 1.7);
      this.cat(p, 9);
    }
  }
  /** Bỏ bớt đoạn đầu của đường đi, chừa lại chừng xa mét cuối. */
  cat(p, xa) {
    if (!p.way?.length) return;
    const L = [[p.x, p.z], ...p.way];
    let d = 0,
      i = L.length - 1;
    for (; i > 0; i--) {
      const q = Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]);
      if (d + q > xa) break;
      d += q;
    }
    if (!i) return;
    const t = (xa - d) / Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]);
    p.x = L[i][0] + (L[i - 1][0] - L[i][0]) * t;
    p.z = L[i][1] + (L[i - 1][1] - L[i][1]) * t;
    p.o = [p.x, p.z];
    p.way = L.slice(i);
    p.pop = 0.35;
  }
  /** Trại đang thăm có chủ ra đón không: có thì Luna khỏi sang chơi cùng. */
  chuTrai() {
    return this.all.some((p) => p.khach === this.khach && HINH[p.dung]);
  }
  /** Ai có mặt ở mức nhà n. */
  stage(n, anim) {
    this.all.forEach((p) => {
      const on =
        !!HINH[p.dung] &&
        (this.khach ? p.khach === this.khach || (p.ten === 'luna' && !this.chuTrai?.()) : !p.khach) &&
        (p.kim ? this.kim[p.ten] === 0 : n >= p.stage);
      if (on && !p.on) p.pop = anim ? 0.001 : 1;
      p.on = on;
      p.dance = n >= 4 && !['molly', 'arthur'].includes(p.ten);
      p.home = this.cho(p, n);
      if (!anim) {
        [p.x, p.z] = p.home;
        p.o = [p.x, p.z];
        p.giu = 0;
        p.way = null;
        p.dang = null;
      } else if (on && !p.way) this.ve(p.ten);
    });
    if (!this.by.hagrid.on) this.bi.visible = false;
    this.n = n;
  }
  hien(ten, x, z) {
    const p = this.by[ten];
    p.on = true;
    p.pop = 0.001;
    p.x = x;
    p.z = z;
    p.o = [x, z];
    p.way = null;
  }
  /**
   * Đặt cả nhóm vào chỗ cho cảnh kể chuyện: chỗ định sẵn bị chắn thì lấy chỗ trống gần nhất, hai người không chung một
   * chỗ.
   */
  datNhom(L) {
    const da = [];
    for (const [t, x, z, mat] of L) {
      const p = this.by[t],
        xa = (a, b, d) => da.every(([m, n]) => Math.hypot(m - a, n - b) >= d);
      let [X, Z] = this.nav.near(x, z);
      if (!xa(X, Z, 0.42)) {
        let bd = 1e9;
        for (let r = 0.2; r <= 2.6; r += 0.2)
          for (let q = 0; q < 14; q++) {
            const a = x + Math.cos(q * 0.4488) * r,
              b = z + Math.sin(q * 0.4488) * r,
              d = Math.hypot(a - x, b - z);
            if (d < bd && this.nav.free(a, b) && xa(a, b, 0.58)) {
              bd = d;
              X = a;
              Z = b;
            }
          }
      }
      p.x = X;
      p.z = Z;
      p.o = [X, Z];
      p.way = null;
      p.on = true;
      p.pop = 1;
      if (mat) p.s.flip = mat;
      da.push([X, Z]);
    }
  }
  /** Đặt dáng; null là trở về dáng thường. */
  dang(ten, d) {
    this.by[ten].dang = d;
  }
  nhin(ten, d) {
    this.by[ten].s.flip = d;
  }
  /** Đi tới (x, z), tránh đồ đạc và qua cầu; xong thì trả lời hứa. */
  di(ten, x, z, v = 1.5) {
    const p = this.by[ten];
    p.xong?.();
    p.way = this.nav.path(p.x, p.z, x, z);
    p.v = v;
    if (this.canh?.()) this.cat(p, 7.5);
    return new Promise((ok) => {
      p.xong = ok;
    });
  }
  ve(ten) {
    const p = this.by[ten];
    if (Math.hypot(p.x - p.home[0], p.z - p.home[1]) > 0.1) return this.di(ten, ...p.home, 1.7);
  }
  /** Bỏ qua cảnh: ai đang đi thì tới nơi ngay. */
  tron() {
    for (const p of this.all)
      if (p.way) {
        [p.x, p.z] = p.way.at(-1);
        p.o = [p.x, p.z];
        p.way = null;
        p.xong?.();
        p.xong = null;
      }
  }
  /** Đỉnh đầu đúng như mắt thấy: hình người luôn dựng theo chiều lên của máy quay, không theo chiều đứng của đất. */
  dau(ten) {
    const p = this.by[ten],
      k = coNguoi(p),
      h = HINH[p.s.ten][0] * (1 - HINH[p.s.ten][2] + p.s.dauThem) * 0.99 * k,
      u = this.may ? this.may.matrixWorld.elements : null,
      c = p.s.u.uCo.value,
      l = c.y < 1 ? (c.z - p.s.foot[0]) * p.s.w * k * p.s.flip : 0;
    /* người quỳ hay cúi thì đầu lệch khỏi chân */
    return u
      ? [p.x + u[4] * h + u[0] * l, footY(p.x, p.z) + (p.nang ?? 0) + u[5] * h + u[1] * l, p.z + u[6] * h + u[2] * l]
      : [p.x, footY(p.x, p.z) + h, p.z];
  }
  /** Khuôn mặt chiếm bao nhiêu của cả người: từ đỉnh đầu xuống tới cằm, tính theo chiều cao của hình. */
  mat(ten) {
    const s = this.by[ten].s,
      c = s.u.uCo.value;
    return c.y < 1 ? Math.max(0.14, 1 + s.dauThem - c.y) : 0.34;
  }
  /**
   * Chỗ thoáng cho mấy người đứng nói chuyện gần (x, z), thường là hai: không vướng đồ, không lẫn vào đám đông, không
   * đứng trên cầu.
   */
  choThoang(A, x, z) {
    const rong = A.includes('hagrid') ? 1.0 : 0.78,
      khac = this.all.filter((p) => p.on && !A.includes(p.ten));
    let best = null,
      bd = 1e9;
    for (let r = 0; r <= 4; r += 0.4)
      for (let q = 0; q < (r ? 14 : 1); q++) {
        const a = (q / 14) * 6.283,
          X = x + Math.cos(a) * r,
          Z = z + Math.sin(a) * r,
          P = A.map((_, i) => [X + (i * 2 - A.length + 1) * rong, Z]);
        if (!P.every(([m, n]) => this.nav.free(m, n) && Math.abs(n - streamZ(m)) > 1.2)) continue;
        let d = r * 0.5;
        for (const [m, n] of P) {
          for (const p of khac) d += Math.max(0, 1.9 - Math.hypot(p.x - m, (p.z - n) * 0.75)) * 3;
          for (const k of [0.5, 1.1]) if (!this.nav.free(m, n + k)) d += 0.7;
        }
        if (d < bd) {
          bd = d;
          best = P;
        }
      }
    return best ?? A.map((_, i) => this.nav.near(x + (i * 2 - A.length + 1) * rong, z));
  }
  step(p, dt) {
    if (!p.way) return false;
    const [gx, gz] = p.way[0],
      dx = gx - p.x,
      dz = gz - p.z,
      d = Math.hypot(dx, dz),
      k = p.v * dt;
    if (d <= k) {
      p.x = gx;
      p.z = gz;
      p.way.shift();
      if (!p.way.length) {
        p.way = null;
        const f = p.xong;
        p.xong = null;
        f?.();
      }
    } else {
      p.x += (dx / d) * k;
      p.z += (dz / d) * k;
    }
    face(p.s, dx);
    return true;
  }
  /** Bác Hagrid rời dáng ôm bí để bước đi thì đặt quả bí xuống ngay dưới chân. */
  roiBi(p, truoc, go) {
    if (p.ten !== 'hagrid' || truoc !== 'n-hagrid' || p.s.ten === 'n-hagrid' || !go || this.bi.visible) return;
    let bx = p.x + p.s.flip * 0.24,
      bz = p.z + 0.05;
    if (!this.nav.free(bx, bz) || this.nav.vuong?.(bx, bz)) {
      bx = p.x;
      bz = p.z;
    }
    this.bi.position.set(bx, footY(bx, bz), bz);
    this.bi.visible = true;
    this.biO = {
      x: bx,
      z: bz,
      gx: p.x,
      gz: p.z,
      theoNha: this.sanNha || Math.hypot(bx - SPOT.nha.x, bz - SPOT.nha.z) < 9,
      nha: [...dich.nha],
    };
  }
  update(dt, now, night, sun, lun, canh) {
    const r = this.by.ron; // Ron thấy thần lùn là đuổi, xong thì về chỗ
    if (!canh && r.on && r.pop >= 1) {
      if (lun.running) {
        if (!r.way || (r.nghi = (r.nghi ?? 0) - dt) < 0) {
          r.nghi = 0.6;
          const [a, b] = this.nav.near(lun.x - Math.sign(lun.dx || 1) * 1.1, lun.z + 0.1);
          r.way = this.nav.path(r.x, r.z, a, b);
          r.v = 2.1;
        }
        r.duoi = true;
      } else if (r.duoi) {
        r.duoi = false;
        this.ve('ron');
      }
    }
    for (const p of this.all) {
      const an = p.sh?.k === 'mua' && !!p.sh.an && !canh && !p.duoi,
        hien = p.on && !an,
        dangHien = !!p.dangHien;
      p.dangHien = hien;
      p.s.visible = hien;
      if (!hien) {
        p.nhun = p.choDang = null;
        p.doiDang = 0;
        continue;
      }
      if (p.o && (Math.abs(p.x - p.o[0]) > 0.01 || Math.abs(p.z - p.o[1]) > 0.01)) {
        p.giu = 5;
        p.o[0] = p.x;
        p.o[1] = p.z;
      }
      p.giu = Math.max(0, (p.giu ?? 0) - dt);
      p.pop = Math.min(1, p.pop + dt / 0.5);
      p.wave = Math.max(0, p.wave - dt);
      const go = this.step(p, dt),
        fast = go && p.v > 1.95,
        t = now * 2 + p.seed,
        u = p.s.u,
        ngoi = !go && !p.dang && !!p.lam?.startsWith('ngoi-') && !!HINH[p.lam];
      p.o = [p.x, p.z];
      let img = p.dang ?? p.dung;
      if (p.ten === 'molly') {
        if (go) img = fast || p.dang === 'molly-om' ? 'molly-om' : 'molly-chao';
        else if (!p.dang)
          img =
            p.wave > 0
              ? 'molly-mung'
              : this.vui === 'ngu'
                ? 'molly-lo'
                : this.vui === 'xong'
                  ? 'molly-chao'
                  : 'molly-nau';
      }
      if (p.ten === 'arthur' && !p.dang && p.wave > 0) img = 'arthur-mung';
      /* dáng mới tải sau khi vào trại; chưa có trong bảng HINH thì giữ dáng cũ */
      if (p.ten !== 'molly' && p.ten !== 'ron') {
        if (go) {
          const di = p.vac ?? `di-${p.ten}`;
          /* đồ cưới thì không thay ra để bước đi */
          if (HINH[di] && !p.dang?.startsWith('cuoi-')) img = di;
        } else if (!p.dang) {
          if (p.wave > 0.5 && !ngoi && HINH[`vui-${p.ten}`]) img = `vui-${p.ten}`;
          else if (p.lam && HINH[p.lam]) img = p.lam;
        }
      } else if (p.ten === 'ron' && !go && !p.dang && p.lam) img = p.lam;
      const nhay = p.dance && night > 0.3 && p.sh?.k !== 'lua';
      if (p.ten === 'ron') {
        if (go) img = fast ? 'ron-chay' : 'ron-b1';
        else if (!p.dang && !ngoi && (p.wave > 0 || (this.n >= 4 && night > 0.4))) img = 'ron-an';
      }
      if (!HINH[img] || !tex[img]) img = HINH[p.dung] && tex[p.dung] ? p.dung : 'molly-nau';
      if (tex[p.s.ten] && tex[p.s.ten] !== u.map.value) p.s.use(p.s.ten);
      if (!dangHien || canh || p.duoi || p.pop < 0.25) {
        p.nhun = p.choDang = null;
        p.doiDang = 0;
        const truoc = p.s.ten;
        p.s.use(img);
        if (truoc !== p.s.ten) this.roiBi(p, truoc, go);
      } else {
        p.doiDang = Math.max(0, (p.doiDang ?? 0) - dt);
        const dichDang = p.nhun && !p.nhun.doi ? p.nhun.hinh : p.s.ten;
        p.choDang = img !== dichDang ? img : null;
        if (!p.nhun && p.choDang && p.doiDang <= 0) {
          p.nhun = { t: 0, hinh: p.choDang, doi: false };
          p.choDang = null;
          p.doiDang = 0.35;
        }
        if (p.nhun) {
          p.nhun.t += dt;
          if (!p.nhun.doi && p.nhun.t >= 0.09) {
            p.nhun.doi = true;
            const truoc = p.s.ten;
            p.s.use(p.nhun.hinh);
            this.roiBi(p, truoc, go);
          }
          if (p.nhun.t >= 0.22) p.nhun = null;
        }
      }
      const busy = p.wave > 0 || nhay,
        buocNgay = go && !(p.nhun && !p.nhun.doi);
      p.s.grow((p.pop < 1 ? Math.max(0.02, ease.back(p.pop)) : 1) * coNguoi(p));
      u.uHong.value = 0.5;
      const s2 = p.s.sai * p.s.k,
        chan = buocNgay && s2 > 0,
        buoc = fast ? 8 : p.v < 1.1 ? 4.4 : 5.4;
      /* quãng đường mỗi bước bằng đúng sải chân, để bàn chân không trượt trên cỏ */
      p.pha = chan ? ((p.pha ?? 0) + dt * Math.min(13, (p.v * Math.PI) / (2 * s2))) % (Math.PI * 2) : 0;
      u.uBuoc.value.w = p.pha;
      u.uChan.value =
        !buocNgay || chan
          ? 0
          : p.ten === 'ron'
            ? fast
              ? 0.5 * Math.abs(Math.sin(now * 8))
              : 0.5 * Math.abs(Math.sin(now * 5.4))
            : p.ten === 'arthur'
              ? -0.34 * Math.abs(Math.sin(now * 5.4))
              : 0;
      const cur = p.s.ten,
        stir = cur === 'molly-nau' ? 1 : 0;
      if (p.nhun) {
        const nt = p.nhun.t;
        u.uSquash.value =
          nt < 0.09
            ? lerp(1, 0.88, smooth(0, 0.09, nt))
            : ((q) => (q < 0.55 ? lerp(0.88, 1.05, smooth(0, 0.55, q)) : lerp(1.05, 1, smooth(0.55, 1, q))))(
                (nt - 0.09) / 0.13,
              );
      } else
        u.uSquash.value =
          1 +
          Math.sin(t) * 0.012 +
          (busy ? Math.sin(now * 10 + p.seed) * 0.022 : 0) +
          (cur === 'molly-om' && !go ? Math.sin(now * 5) * 0.012 : 0);
      u.uBend.value =
        Math.sin(t * 0.5) * 0.016 +
        stir * Math.sin(now * 3.4) * 0.012 +
        (nhay ? Math.sin(now * 5 + p.seed) * 0.05 : 0) +
        (buocNgay && !fast ? Math.sin(now * 8) * 0.02 : 0);
      this.songDong(p, dt, now, buocNgay, busy);
      p.nang = (p.nang ?? 0) + ((p.cao ?? 0) - (p.nang ?? 0)) * Math.min(1, dt * (p.cao ? 1.8 : 4.5));
      p.s.place(
        p.x,
        footY(p.x, p.z),
        p.z,
        sun,
        p.nang * (1 + Math.sin(now * 2.6) * 0.07) +
          (buocNgay
            ? chan
              ? Math.abs(Math.sin(p.pha)) * 0.05
              : Math.abs(Math.sin(now * buoc)) * (fast ? 0.16 : 0.06)
            : busy
              ? Math.abs(Math.sin(now * (nhay ? 5 : 7) + p.seed)) * 0.09
              : 0),
      );
    }
    const hg = this.by.hagrid;
    if (!hg.on || !hg.s.visible || canh) this.bi.visible = false;
    else if (this.bi.visible && this.biO) {
      if (dich.nha[0] !== this.biO.nha[0] || dich.nha[1] !== this.biO.nha[1]) {
        const dx = dich.nha[0] - this.biO.nha[0],
          dz = dich.nha[1] - this.biO.nha[1];
        this.biO.nha = [...dich.nha];
        if (this.biO.theoNha) {
          this.biO.x += dx;
          this.biO.z += dz;
          this.biO.gx += dx;
          this.biO.gz += dz;
        }
        if (this.nav.free(this.biO.x, this.biO.z))
          this.bi.position.set(this.biO.x, footY(this.biO.x, this.biO.z), this.biO.z);
        else this.bi.visible = false;
      }
      if (
        !hg.way &&
        hg.s.ten === 'n-hagrid' &&
        (Math.hypot(hg.x - this.biO.gx, hg.z - this.biO.gz) < 1.6 ||
          (hg.sh?.k === 'nha' && Math.hypot(hg.x - hg.home[0], hg.z - hg.home[1]) < 1.2))
      )
        this.bi.visible = false;
    }
  }
}

/** Điểm trong sân chuồng gà (sân quay chéo -0,3 rad) ra toạ độ trại. */
export const sanGa = (x, z) => [SPOT.ga.x + 0.955 * x - 0.296 * z, SPOT.ga.z + 0.296 * x + 0.955 * z];
export class Hens {
  constructor(scene) {
    this.mua = false;
    this.all = [
      [-0.7, -0.35],
      [0.45, 0.5],
      [-0.3, 0.2],
    ].map(([x, z], i) => {
      const s = new Sprite(scene, 'ga-dung', { joint: [0.6, 0.3, 1, 0.22] });
      s.s0 = 0.84 - i * 0.07;
      return { s, x, z, goal: null, wait: i, peck: 0, an: false, vao: false };
    });
  }
  /** Đàn gà quanh quẩn trong sân có rào, né căn chuồng nhỏ ở góc sau bên phải; mưa hay đêm xuống thì vào chuồng. */
  update(dt, now, night, sun) {
    this.all.forEach((h, i) => {
      if (night >= 0.85) {
        h.s.visible = false;
        return;
      }
      if (this.mua) {
        if (h.an) {
          h.s.visible = false;
          return;
        }
        h.peck = 0;
        if (!h.vao) {
          h.vao = true;
          h.goal =
            h.x < 0.05 && h.z < 0.15
              ? [
                  [-0.05, 0.25],
                  [0.6, 0.16],
                  [0.6, -0.08],
                ]
              : [
                  [0.6, 0.16],
                  [0.6, -0.08],
                ];
        }
      } else if (h.an || h.vao) {
        h.vao = false;
        if (h.an) {
          if ((h.ra = (h.ra ?? 0.6 + i * 0.7) - dt) > 0) {
            h.s.visible = false;
            return;
          }
          h.an = false;
          h.ra = null;
          h.x = 0.6;
          h.z = 0.16;
        }
        h.goal = null;
        h.wait = 0.3 + i * 0.4;
      }
      h.s.visible = true;
      let step = false;
      if (h.peck > 0) h.peck -= dt;
      else if (!h.goal) {
        if ((h.wait -= dt) < 0) {
          const x = Math.random() * 1.9 - 0.95,
            z = Math.random() * 1.3 - 0.6;
          if (!(x > 0 && z < 0.1))
            h.goal =
              x > 0 !== h.x > 0 && Math.min(z, h.z) < 0.1
                ? [
                    [-0.05, 0.25],
                    [x, z],
                  ]
                : [[x, z]];
          h.wait = 1 + Math.random() * 2.5;
        }
      } else {
        const [gx, gz] = h.goal[0],
          dx = gx - h.x,
          dz = gz - h.z,
          d = Math.hypot(dx, dz),
          toc = h.vao ? 0.85 : 0.55;
        if (d < 0.05) {
          h.goal.shift();
          if (!h.goal.length) {
            h.goal = null;
            if (h.vao) {
              h.an = true;
              h.s.visible = false;
              return;
            }
            h.peck = 1 + Math.random() * 1.6;
          }
        } else {
          step = true;
          h.x += (dx / d) * Math.min(d, dt * toc);
          h.z += (dz / d) * Math.min(d, dt * toc);
          face(h.s, dx);
        }
      }
      const mo = !step && h.peck > 0 ? Math.max(0, Math.sin(now * 7 + i) + 0.35) / 1.35 : 0,
        [x, z] = sanGa(h.x, h.z);
      h.s.u.uNod.value += (-0.78 * mo - h.s.u.uNod.value) * Math.min(1, dt * 16);
      h.s.grow(h.s.s0);
      h.s.u.uBend.value = step ? Math.sin(now * 11 + i) * 0.07 : 0;
      h.s.place(x, groundY(x, z) + 0.03, z, sun, step ? Math.abs(Math.sin(now * 11 + i)) * 0.05 : 0);
    });
  }
}

/** Thần lùn vẽ to gấp chừng này so với hình gốc, cho dễ thấy: vẫn thấp hơn mọi người trong nhà. */
const CO_LUN = 1.6;
/** Thần lùn vườn: chui lên, chạy quanh ruộng vài chặng rồi chui xuống. Bấm trúng thì bị ném qua hàng rào. */
export class Gnome {
  constructor(scene, nav) {
    this.nav = nav;
    this.s = new Sprite(scene, 'lun-chay');
    this.s.visible = false;
    this.k = 'an';
    this.t = 24;
    this.x = this.z = this.dx = 0;
    this.s.dot.scale.multiplyScalar(CO_LUN);
    /* vòng sáng dưới chân: hai vòng vàng nằm sát đất, vòng ngoài nở ra rồi tan */
    this.vong = [0, 1].map((i) => {
      const m = new THREE.Mesh(
        new THREE.RingGeometry(i ? 0.6 : 0.5, i ? 0.7 : 0.72, 40).rotateX(-Math.PI / 2),
        new THREE.MeshBasicMaterial({
          color: i ? '#fff6cf' : '#ffc23c',
          transparent: true,
          depthWrite: false,
          fog: false,
          toneMapped: false,
          polygonOffset: true,
          polygonOffsetFactor: -3,
          polygonOffsetUnits: -3,
        }),
      );
      m.renderOrder = 1;
      m.visible = false;
      scene.add(m);
      return m;
    });
  }
  /** Cao bao nhiêu, tính từ chân. */
  get cao() {
    return this.s.h * this.s.k;
  }
  get running() {
    return this.k === 'chay' || this.k === 'len';
  }
  /** Một chỗ trống ngẫu nhiên quanh (x, z). */
  cho(x, z, R) {
    for (let i = 0; i < 30; i++) {
      const a = Math.random() * 6.3,
        d = 1.4 + Math.random() * R,
        p = [clamp(x + Math.cos(a) * d, -7, 7), clamp(z + Math.sin(a) * d, -3.4, 9.6)];
      if (this.nav.free(...p)) return p;
    }
    return this.nav.near(x, z);
  }
  come() {
    [this.x, this.z] = this.cho(0, 4, 7);
    this.s.use('lun-chay');
    this.left = 3 + Math.floor(Math.random() * 3) + (this.nhanh ? 4 : 0);
    /* đang có việc ném lùn thì nó nán lại lâu hơn */
    this.k = 'len';
    this.t = 0;
    this.goal = null;
    this.s.u.uSpin.value = 0;
  }
  toss() {
    if (!this.running) return false;
    this.k = 'bay';
    this.t = 0;
    this.s.use('lun-nem');
    this.dir = this.x > 0 ? 1 : -1;
    return true;
  }
  update(dt, now, sun, poof) {
    const s = this.s;
    let y = groundY(this.x, this.z),
      hop = 0;
    s.visible = this.k !== 'an';
    this.vong.forEach((m, i) => {
      m.visible = this.running;
      if (!m.visible) return;
      const q = i ? (now * 0.9) % 1 : 0.5 + Math.sin(now * 5) * 0.5;
      m.position.set(this.x, y + 0.05, this.z);
      m.scale.setScalar(i ? 1 + q * 0.75 : 1 + q * 0.12);
      m.material.opacity = i ? 0.85 * (1 - q) : 0.7 + q * 0.3;
    });
    s.u.uBend.value = this.running ? Math.sin(now * 9) * 0.13 : 0; // vừa đứng vừa lắc lư
    if (this.k === 'an') {
      if ((this.t -= dt * (this.nhanh ? 3.4 : 1)) < 0) {
        this.come();
        poof(this.x, y, this.z, 1);
      }
      return;
    }
    this.t += dt;
    if (this.k === 'len') {
      s.grow(CO_LUN * Math.max(0.02, ease.back(clamp(this.t / 0.35))));
      hop = Math.abs(Math.sin(now * 9)) * 0.3;
      if (this.t > 0.7) this.k = 'chay';
    } else if (this.k === 'chay') {
      if (!this.goal) {
        if (!this.left--) {
          this.k = 'xuong';
          this.t = 0;
        } else this.goal = this.nav.path(this.x, this.z, ...this.cho(this.x, this.z, 3.4));
      } else {
        const dx = this.goal[0][0] - this.x,
          dz = this.goal[0][1] - this.z,
          d = Math.hypot(dx, dz);
        this.dx = dx;
        if (d < 0.08) {
          this.goal.shift();
          if (!this.goal.length) this.goal = null;
        } else {
          this.x += (dx / d) * dt * 1.5;
          this.z += (dz / d) * dt * 1.5;
          face(s, dx);
          hop = Math.abs(Math.sin(now * 11)) * 0.26;
        }
      }
    } else if (this.k === 'xuong') {
      s.grow(CO_LUN * Math.max(0.02, 1 - this.t / 0.35));
      if (this.t > 0.35) {
        poof(this.x, y, this.z, 1);
        this.k = 'an';
        this.t = 18 + Math.random() * 16;
      }
    } else if (this.k === 'bay') {
      this.x += this.dir * dt * 7.5;
      this.z -= dt * 2.2;
      hop = this.t * 9 - this.t * this.t * 7.2;
      s.u.uSpin.value -= dt * 13 * this.dir;
      if (this.t > 1.25) {
        poof(this.x, y, this.z, 2);
        this.k = 'an';
        this.t = 22 + Math.random() * 16;
      }
    }
    s.place(this.x, y, this.z, sun, Math.max(0, hop));
  }
}

/** Cú tuyết đậu trên bảng tên, mỗi đơn mới lại bay một vòng mang thư về. */
export class Owl {
  constructor(scene) {
    this.s = new Sprite(scene, 'cu-dau', { bong: false });
    this.t = 9;
  }
  fly() {
    this.t = 0;
  }
  update(dt, now, sun) {
    this.t += dt;
    const P = SPOT.cu,
      k = clamp(this.t / 3.4),
      a = k * 6.2832,
      up = Math.sin(k * Math.PI),
      out = up * 3.4,
      u = this.s.u; // đi một vòng rồi về
    const x = P.x + Math.sin(a) * out,
      z = P.z + (1 - Math.cos(a)) * out * 0.42;
    if (k < 1) face(this.s, Math.cos(a) * out + Math.sin(a) * 0.1);
    else this.s.flip = 1;
    this.s.use(k < 1 ? 'cu-bay' : 'cu-dau');
    u.uSquash.value = k < 1 ? 1 + Math.sin(now * 19) * 0.13 : 1 + Math.sin(now * 1.7) * 0.015;
    u.uBend.value = k < 1 ? Math.sin(now * 9) * 0.05 : Math.sin(now * 0.9) * 0.03;
    this.s.place(x, P.y + up * 2.1, z, sun);
  }
}

/** Ford Anglia: hỏng thì nằm kê gạch, sửa xong thì lơ lửng, nướng bánh hay bấm vào thì bay một vòng. */
export class Car {
  constructor(g, ban) {
    this.g = g;
    this.ban = ban;
    this.tam = null;
    const P = SPOT.xe;
    this.t = 1;
    this.star = 0;
    g.rotation.order = 'YXZ';
    this.path = new THREE.CatmullRomCurve3(
      [
        [P.x, 0.42, P.z],
        [-9.4, 2.6, -7.2],
        [-8.6, 4.6, 0.6],
        [-1.0, 5.6, 4.2],
        [6.8, 5.0, -0.8],
        [8.2, 6.2, -10],
        [1.5, 9.6, -16],
        [-6.8, 5.4, -16.4],
        [-9.6, 2.4, -12.4],
      ].map((p) => new THREE.Vector3(...p)),
      true,
      'centripetal',
    );
  }
  /** Xe đổi chỗ đậu: vòng bay bắt đầu từ chỗ mới. tam: chỗ tạm lúc người chơi đang nhấc xe trên tay. */
  doi() {
    const P = SPOT.xe;
    this.path.points[0].set(P.x, 0.42, P.z);
    this.path.updateArcLengths();
  }
  fly() {
    if (this.t >= 1) this.t = 0;
  }
  /** Chuyến về nhà: xe loạng choạng từ trời rơi xuống chỗ đậu. */
  ve() {
    this.roi = 0;
  }
  update(dt, now, fixed, trail) {
    const g = this.g,
      P = this.tam ?? SPOT.xe,
      y0 = groundY(P.x, P.z) + (P.cao ?? 0),
      m = g.children[0].material.u;
    this.ban.visible = !fixed;
    m.uGray.value += ((fixed ? 0 : 0.42) - m.uGray.value) * Math.min(1, dt * 3);
    if (this.mau) m.uMul.value.setRGB(...this.mau);
    else m.uMul.value.setScalar(fixed ? 1 : 0.86);
    if (this.tam) this.ban.position.set(P.x, y0, P.z);
    m.uGlow.value = fixed ? 1 : 0;
    g.visible = !this.vang || this.roi !== undefined;
    this.ban.visible &&= !this.vang;
    if (this.roi !== undefined) {
      const t = (this.roi += dt / 3.3);
      if (t < 1) {
        const w = 1 - t;
        g.position.set(
          P.x - 9 * w + Math.sin(t * 9) * 0.5 * w,
          y0 + 0.1 + 6.4 * w ** 1.25 + Math.abs(Math.sin(t * 17)) * 0.35 * w,
          P.z - 4.5 * w,
        );
        g.rotation.set(Math.sin(t * 21) * 0.24 * w, XE0 + 2.4 * w * w, Math.sin(t * 13) * 0.3 * w - 0.12);
        m.uGray.value = 0.3;
        this.khoi?.(g.position);
        return;
      }
      this.roi = undefined;
      this.vang = false;
    }
    if (!fixed) {
      g.position.set(P.x, y0 + 0.12, P.z);
      g.rotation.set(0, XE0, -0.17);
      return;
    }
    if (this.t >= 1) {
      g.position.set(P.x, y0 + 0.42 + Math.sin(now * 1.6) * 0.07, P.z);
      g.rotation.set(Math.sin(now * 1.1) * 0.03, XE0, Math.sin(now * 1.3) * 0.03);
      return;
    }
    this.t = Math.min(1, this.t + dt / 13);
    const k = smooth(0, 1, this.t) * 0.35 + this.t * 0.65,
      p = this.path.getPointAt(k % 1),
      q = this.path.getTangentAt(k % 1),
      h = Math.atan2(q.z, -q.x),
      w = Math.min(smooth(0, 0.07, this.t), 1 - smooth(0.93, 1, this.t));
    let d = h - XE0;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    g.position.copy(p);
    g.position.y += (1 - w) * y0;
    const e = this.path.getTangentAt((k + 0.03) % 1),
      turn = q.x * e.z - q.z * e.x;
    g.rotation.set(clamp(turn * 1.6, -0.45, 0.45) * w, XE0 + d * w, -q.y * 0.5 * w);
    if ((this.star += dt) > 0.05) {
      this.star = 0;
      trail(p.x - q.x, p.y + 0.4, p.z - q.z);
    }
  }
}
