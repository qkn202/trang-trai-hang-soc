// Đồ của lễ bày ngoài sân: đồ học để quên, lá thư, cây đèn, quả bí, viên kẹo, cuộn len, cây thông. Dựng bằng khối nhỏ,
// chỉ tải khi đang có lễ. Luật ở le.js, bảng ở hoile.js.
import * as THREE from '../vendor/three.min.js';
import { K, Kit, mat } from './kit.js';
import { C, Z0, groundY } from './dat.js';

const chat = () => (chat.m ??= mat()),
  NHO = {},
  MAU5 = ['#d4402c', '#f0b429', '#3a78c8', '#3f9a58', '#b565c9'];
/** Mỗi dáng chỉ dựng một lần, các lần sau dùng lại khối. */
const dung = (ten, ve) => {
  if (!NHO[ten]) {
    const k = new Kit();
    ve(k);
    NHO[ten] = k;
  }
  return NHO[ten].mesh(chat());
};
const DOHOC = [
  (k) => {
    k.box(0.46, 0.1, 0.34, '#b5232c', { p: [0, 0.07, 0] });
    k.box(0.43, 0.07, 0.31, '#fff3d6', { p: [0.025, 0.07, 0.01], ink: false });
    k.box(0.42, 0.09, 0.3, '#2d5aa6', { p: [0.03, 0.17, 0], r: [0, 0.35, 0] });
    k.box(0.12, 0.015, 0.1, '#f2c84b', { p: [0.03, 0.222, 0], r: [0, 0.35, 0], ink: false });
  },
  (k) => {
    for (let i = 0; i < 7; i++)
      k.cyl(0.085, 0.085, 0.13, 9, i % 2 ? '#f0b429' : '#b5232c', {
        p: [Math.cos(i * 0.75) * 0.24, 0.09, Math.sin(i * 0.75) * 0.2],
        r: [Math.PI / 2, 0, -i * 0.75],
        sm: true,
      });
    k.box(0.16, 0.05, 0.3, '#b5232c', { p: [0.36, 0.05, 0.2], r: [0, 0.5, 0] });
    k.box(0.165, 0.055, 0.07, '#f0b429', { p: [0.4, 0.05, 0.27], r: [0, 0.5, 0], ink: false });
  },
  (k) => {
    k.cyl(0.34, 0.34, 0.045, 18, '#3b3350', { p: [0, 0.05, 0] });
    k.cone(0.2, 0.34, 14, '#453b60', { p: [0, 0.23, 0], s: [1, 1, 1] });
    k.cone(0.1, 0.26, 10, '#453b60', { p: [0.07, 0.46, 0], r: [0, 0, -0.65] });
    k.cyl(0.205, 0.215, 0.06, 16, '#f0b429', { p: [0, 0.1, 0], ink: false });
  },
  (k) => {
    k.cyl(0.13, 0.17, 0.2, 12, '#3a78c8', { p: [0, 0.1, 0] });
    k.cyl(0.075, 0.085, 0.08, 10, '#2b2b38', { p: [0, 0.24, 0] });
    k.box(0.05, 0.5, 0.13, '#fff6e2', { p: [0.1, 0.46, 0], r: [0, 0, -0.42] });
    k.box(0.055, 0.2, 0.05, '#c9b48a', { p: [0.02, 0.3, 0], r: [0, 0, -0.42], ink: false });
  },
  (k) => {
    k.box(0.52, 0.26, 0.34, '#8a5230', { p: [0, 0.15, 0] });
    k.cyl(0.17, 0.17, 0.52, 14, '#9c6238', { p: [0, 0.28, 0], r: [0, 0, Math.PI / 2], s: [0.55, 1, 1] });
    for (const x of [-0.17, 0.17]) k.box(0.05, 0.3, 0.365, '#e0a83c', { p: [x, 0.17, 0], ink: false });
    k.box(0.09, 0.09, 0.04, '#f0c04a', { p: [0, 0.24, 0.18] });
  },
];
const HINH = {
  dohoc: (i) => dung(`dohoc${i % 5}`, DOHOC[i % 5]),
  thu: (i) =>
    dung(`thu${i % 3}`, (k) => {
      const c = ['#b5232c', '#2d5aa6', '#1f7a4d'][i % 3];
      k.box(0.5, 0.045, 0.34, '#fff4dc', { p: [0, 0.12, 0], r: [0.42, 0, 0] });
      k.box(0.34, 0.012, 0.03, '#d9c08a', { p: [-0.1, 0.178, -0.055], r: [0.42, 0.5, 0], ink: false });
      k.box(0.34, 0.012, 0.03, '#d9c08a', { p: [0.1, 0.178, -0.055], r: [0.42, -0.5, 0], ink: false });
      k.cyl(0.055, 0.06, 0.03, 12, c, { p: [0, 0.15, 0.02], r: [0.42, 0, 0], ink: false });
    }),
  keo: (i) =>
    dung(`keo${i % 5}`, (k) => {
      const c = MAU5[i % 5],
        d = MAU5[(i + 1) % 5];
      k.ball(0.15, c, { p: [0, 0.16, 0], s: [1.15, 0.95, 0.95] });
      k.cyl(0.152, 0.152, 0.05, 16, '#fff4dc', {
        p: [0, 0.16, 0],
        r: [0, 0, Math.PI / 2],
        ink: false,
        s: [0.95, 1, 0.95],
      });
      for (const s of [-1, 1])
        k.cone(0.12, 0.17, 8, d, { p: [s * 0.25, 0.16, 0], r: [0, 0, s * 1.571], s: [1, 1, 0.6] });
    }),
  len: (i) =>
    dung(`len${i % 5}`, (k) => {
      const c = MAU5[i % 5];
      k.ball(0.21, c, { p: [0, 0.21, 0], sm: true });
      for (let q = 0; q < 5; q++)
        k.cyl(0.214, 0.214, 0.018, 20, '#fff4dc', {
          p: [0, 0.21, 0],
          r: [q * 0.62, 0, 0.5 + q * 0.7],
          ink: false,
          ao: 0,
        });
      for (let q = 0; q < 6; q++)
        k.ball(0.03, c, { p: [0.2 + q * 0.055, 0.03, 0.08 + Math.sin(q * 1.4) * 0.07], ink: false });
    }),
  chau: (i) =>
    dung(`chau${i % 5}`, (k) => {
      k.ball(0.13, MAU5[i % 5], { p: [0, 0.13, 0], k: K.GLOW, sm: true });
      k.cyl(0.04, 0.05, 0.05, 8, '#f2c84b', { p: [0, 0.275, 0], ink: false });
      k.ball(0.03, '#fff6e2', { p: [-0.045, 0.19, 0.1], ink: false });
    }),
  cay: () =>
    dung('cay', (k) => {
      k.cyl(0.1, 0.13, 0.5, 9, '#7a4a28', { p: [0, 0.25, 0] });
      [
        [0.74, 0.86, 0.74],
        [0.6, 0.78, 1.18],
        [0.46, 0.7, 1.58],
        [0.3, 0.6, 1.95],
      ].forEach(([r, h, y], i) =>
        k.cone(r, h, 14, ['#2c6a46', '#327550', '#39805a', '#428b64'][i], {
          p: [0, y, 0],
          r: [0, i * 0.5, 0],
          jit: 0.1,
          ao: 0.4,
        }),
      );
      for (const s of [0, 0.628, 1.257, 1.885, 2.513])
        k.box(0.05, 0.3, 0.05, '#ffd24a', { p: [0, 2.32, 0], r: [0, 0, s], k: K.GLOW, ink: false });
    }),
  den: (i, sang) =>
    dung(`den${sang ? 1 : 0}`, (k) => {
      k.cyl(0.035, 0.045, 0.72, 7, '#7a4a28', { p: [0, 0.36, 0] });
      k.box(0.3, 0.05, 0.05, '#7a4a28', { p: [0.1, 0.72, 0] });
      k.box(0.2, 0.04, 0.2, '#4b3a2c', { p: [0.2, 0.38, 0] });
      k.box(0.16, 0.2, 0.16, sang ? '#ffc04a' : '#8f9aa0', { p: [0.2, 0.5, 0], k: sang ? K.GLOW : 0 });
      k.cone(0.16, 0.12, 4, '#4b3a2c', { p: [0.2, 0.66, 0], r: [0, 0.785, 0] });
      for (const [x, z] of [
        [0.11, 0.09],
        [0.29, 0.09],
        [0.29, -0.09],
        [0.11, -0.09],
      ])
        k.box(0.025, 0.22, 0.025, '#4b3a2c', { p: [x, 0.5, z], ink: false });
    }),
  bi: (i, sang) =>
    dung(`bi${i % 3}${sang ? 1 : 0}`, (k) => {
      const s = [1, 0.86, 1.12][i % 3];
      k.at(
        0,
        0,
        0,
        0,
        () => {
          for (let q = 0; q < 8; q++) {
            const a = (q / 8) * 6.2832;
            k.ball(0.2, q % 2 ? '#e8791f' : '#f08a24', {
              p: [Math.sin(a) * 0.14, 0.22, Math.cos(a) * 0.14],
              s: [0.85, 1.05, 0.85],
              sm: true,
              ao: 0.35,
            });
          }
          k.cyl(0.035, 0.06, 0.14, 7, '#5d7a34', { p: [0.01, 0.47, 0], r: [0, 0, -0.25] });
          if (!sang) return;
          const v = '#ffe27a',
            f = { k: K.GLOW, ink: false, ao: 0 },
            kieu = i % 3;
          for (const x of [-0.1, 0.1])
            k.cyl(0.055, 0.055, 0.03, 3, v, {
              ...f,
              p: [x, 0.28, 0.315],
              r: [1.571, kieu === 1 ? 1.047 : 0, 0],
              s: [1, 1, kieu === 2 ? 1.5 : 1],
            });
          for (let q = -2; q <= 2; q++)
            k.box(0.075, kieu === 2 && q % 2 ? 0.035 : 0.06, 0.03, v, {
              ...f,
              p: [q * 0.062, 0.145 + Math.abs(q) * (kieu === 1 ? -0.012 : 0.022), 0.33 - Math.abs(q) * 0.018],
            });
        },
        s,
      );
    }),
};
/** Năm chỗ treo quả châu quanh cây: [góc, cao, bán kính]; và chỗ nằm chờ dưới gốc. */
const TREO = [
    [-0.75, 0.62, 0.64],
    [0.6, 0.7, 0.6],
    [-0.1, 1.06, 0.5],
    [0.85, 1.38, 0.36],
    [-0.6, 1.5, 0.33],
  ],
  GOC = [
    [-0.86, 0.5],
    [-0.44, 0.82],
    [0.02, 0.95],
    [0.48, 0.8],
    [0.88, 0.46],
  ];
let quangM = null;
const quang = () => {
  if (!quangM) {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const q = c.getContext('2d'),
      r = q.createRadialGradient(32, 32, 1, 32, 32, 32);
    r.addColorStop(0, 'rgba(255,206,120,.8)');
    r.addColorStop(0.35, 'rgba(255,164,70,.3)');
    r.addColorStop(1, 'rgba(255,140,40,0)');
    q.fillStyle = r;
    q.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    quangM = new THREE.SpriteMaterial({
      map: t,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      transparent: true,
    });
  }
  return new THREE.Sprite(quangM);
};
const tam = ([i, j], to) => [(i + (to ? 1 : 0.5)) * C, Z0 + (j + (to ? 1 : 0.5)) * C];

export class Le3D {
  /** g: { scene, bits, nav, snd, calm() } */
  constructor(g) {
    this.g = g;
    this.L = [];
    this.cay = null;
    this.khoa = '';
    this.an = false;
  }
  them(m, x, z, y = 0) {
    m.position.set(x, groundY(x, z) + y, z);
    m.y0 = m.position.y;
    this.g.scene.add(m);
    return m;
  }
  /** Khớp đồ trên sân với tình hình. h: leNay(s). D: doNay(s). giu: đồ của việc trước còn để lại. */
  dat(h, D, giu) {
    const v = h?.viec,
      khoa = JSON.stringify([h?.id, h?.nam, D ? h.b : '', D?.cho, giu]);
    if (khoa === this.khoa) {
      this.hien();
      return;
    }
    this.khoa = khoa;
    this.don();
    const o = [];
    for (const q of giu ?? []) this.bay(q.kieu, q.vat, q.cho, q.can, (1 << q.can) - 1, o, false);
    if (D && v) this.bay(v.kieu, v.vat, D.cho, D.can, D.nhat, o, true);
    this.o = o;
    this.hien();
  }
  bay(kieu, vat, cho, can, nhat, o, nay) {
    if (kieu === 'treo') {
      if (!cho.length) return;
      const [x, z] = tam(cho[0], true),
        cay = this.them(HINH.cay(), x, z);
      this.L.push({ m: cay, kieu: 'cay' });
      o.push([x, z]);
      for (let i = 0; i < can; i++) {
        const m = HINH.chau(i),
          da = !!(nhat & (1 << i)),
          [a, y, r] = TREO[i],
          den = [x + Math.sin(a) * r, groundY(x, z) + y, z + Math.cos(a) * r];
        this.them(m, x + GOC[i][0], z + GOC[i][1]);
        const q = { m, kieu, i, da, nay, den, tu: m.position.toArray() };
        if (da) m.position.set(...den);
        this.L.push(q);
      }
      return;
    }
    cho.forEach((c, i) => {
      const da = !!(nhat & (1 << i));
      if (da && (kieu === 'nhat' || kieu === 'tha')) return;
      const [x, z] = tam(c),
        m = new THREE.Group(),
        a = HINH[vat](i, false);
      m.add(a);
      this.them(m, x, z);
      const q = { m, kieu, i, da, nay, o: [x, z], a };
      if (kieu === 'sang' || kieu === 'khac') {
        q.b = HINH[vat](i, true);
        m.add(q.b);
        q.q = quang();
        q.q.scale.setScalar(kieu === 'sang' ? 1.5 : 1.3);
        q.q.position.set(kieu === 'sang' ? 0.2 : 0, kieu === 'sang' ? 0.5 : 0.24, 0.25);
        m.add(q.q);
        q.a.visible = !da;
        q.b.visible = q.q.visible = da;
        if (kieu === 'sang') o.push([x, z]);
      } else m.rotation.y = i * 1.3 - 0.6;
      this.L.push(q);
    });
  }
  hien() {
    for (const q of this.L) q.m.visible = !this.an && !q.het;
    this.g.nav.chanThem('le', this.an ? [] : (this.o ?? []).map(([x, z]) => this.g.nav.cell(x, z)));
  }
  don() {
    for (const q of this.L) this.g.scene.remove(q.m);
    this.L = [];
  }
  giau(v) {
    this.an = v;
    this.hien();
  }
  het() {
    this.don();
    this.o = [];
    this.khoa = '';
    this.g.nav.chanThem('le', []);
  }
  /** Món chưa chạm, để chỉ chỗ và để bấm. */
  get con() {
    return this.L.filter((q) => q.nay && !q.da && q.m.visible);
  }
  /**
   * Chỗ bấm được: [tên, x, cao, z, bán kính]. Quả châu nhỏ và nằm sát nhau nên chạm vào đâu quanh cây thông cũng là
   * treo quả kế tiếp.
   */
  cho() {
    const L = this.an ? [] : this.con,
      t = L[0]?.kieu === 'treo' && this.L.find((q) => q.kieu === 'cay')?.m.position;
    return t
      ? [
          [1.1, 0, 50],
          [0.2, 0.7, 46],
        ].map(([y, z, r]) => [`trai:le-do:${L[0].i}`, t.x, y, t.z + z, r])
      : L.map((q) => [`trai:le-do:${q.i}`, q.m.position.x, q.kieu === 'sang' ? 0.5 : 0.22, q.m.position.z, 38]);
  }
  /** Vừa chạm vào món thứ i. Trả về chỗ của nó. */
  cham(i) {
    const q = this.L.find((e) => e.nay && e.i === i && !e.da);
    if (!q) return null;
    const { bits, snd } = this.g,
      p = q.m.position;
    q.da = true;
    q.t = 0.0001;
    q.goc = p.toArray();
    if (q.kieu === 'sang') {
      q.a.visible = false;
      q.b.visible = q.q.visible = true;
      snd.chime?.(1);
      bits.burst(p.x + 0.2, p.y + 0.55, p.z + 0.1, 24, ['#ffe27a', '#ffb13a', '#fff6cf'], {
        up: 2,
        out: 1.2,
        size: 0.04,
        life: 1.1,
        g: 1.5,
      });
    } else if (q.kieu === 'khac') {
      q.a.visible = false;
      q.b.visible = q.q.visible = true;
      snd.phep();
      bits.burst(p.x, p.y + 0.25, p.z + 0.3, 30, ['#f08a24', '#ffb35a', '#e8791f', '#ffe27a'], {
        up: 2.6,
        out: 1.6,
        size: 0.05,
        life: 0.9,
        g: 5,
      });
    } else if (q.kieu === 'tha') {
      snd.giay();
      bits.burst(p.x, p.y + 0.2, p.z, 14, ['#fff6cf', '#ffe27a'], { up: 1.6, out: 1, size: 0.04, life: 0.9, g: 1 });
    } else {
      snd.pop();
      bits.burst(p.x, p.y + 0.25, p.z, 18, ['#ffe27a', '#fff6cf', '#8fd3ea'], {
        up: 2.2,
        out: 1.2,
        size: 0.04,
        life: 0.9,
        g: 3,
      });
    }
    return [p.x, p.y + 0.5, p.z];
  }
  update(dt, clock, night) {
    if (this.an || !this.L.length) return;
    const yen = this.g.calm();
    if (quangM) quangM.opacity = 0.3 + 0.55 * night + (yen ? 0 : Math.sin(clock * 7) * 0.03);
    for (const q of this.L) {
      const { m } = q;
      if (!q.t) {
        if (!yen && q.nay && !q.da && (q.kieu === 'nhat' || q.kieu === 'tha'))
          m.position.y = m.y0 + Math.max(0, Math.sin(clock * 2.6 + q.i * 1.3)) * 0.07;
        continue;
      }
      q.t += dt;
      const [x, y, z] = q.goc;
      if (q.kieu === 'nhat') {
        const k = Math.min(1, q.t / 0.55);
        m.position.y = y + Math.sin(k * Math.PI * 0.6) * 0.9;
        m.rotation.y += dt * 9;
        m.scale.setScalar(Math.max(0.01, 1 - k * k));
        if (k >= 1) {
          q.t = 0;
          q.het = true;
          m.visible = false;
        }
      } else if (q.kieu === 'tha') {
        const k = q.t / 2.4;
        m.position.set(x + Math.sin(q.t * 2.6) * 0.5 * k + k * 2.2, y + k * k * 7 + k * 1.6, z - k * 2.4);
        m.rotation.set(0, q.t * 2.2, Math.sin(q.t * 7) * 0.5);
        if (Math.random() < dt * 30)
          this.g.bits.add(m.position.x, m.position.y, m.position.z, 0, -0.2, 0, 0.03, 0.03, 0.03, '#ffe27a', 0.8, 0.3);
        if (k >= 1) {
          q.t = 0;
          q.het = true;
          m.visible = false;
        }
      } else if (q.kieu === 'treo') {
        const k = Math.min(1, q.t / 0.6),
          e = k * k * (3 - 2 * k);
        m.position.set(
          x + (q.den[0] - x) * e,
          y + (q.den[1] - y) * e + Math.sin(k * Math.PI) * 0.5,
          z + (q.den[2] - z) * e,
        );
        if (k >= 1) {
          q.t = 0;
          this.g.snd.chime?.(1);
          this.g.bits.burst(...q.den, 12, ['#ffe27a', '#fff6cf'], { up: 1, out: 1, size: 0.035, life: 0.8, g: 1.5 });
        }
      } else {
        const k = Math.min(1, q.t / 0.4);
        m.scale.setScalar(1 + Math.sin(k * Math.PI) * 0.16);
        if (k >= 1) {
          q.t = 0;
          m.scale.setScalar(1);
        }
      }
    }
  }
}
