// Mùa đông: mỗi sáng sáu đống tuyết trong sân, quét hết thì người tuyết lớn thêm một phần. Hình dựng bằng mã nên không
// phải tải gì. Luật nằm ở rules.js.
import * as THREE from '../vendor/three.min.js';
import { Kit, clamp, mat } from './kit.js';
import * as R from './rules.js';
import { groundY } from './dat.js';

/** Khăn của bốn Nhà: màu nền, màu sọc. */
const KHAN = [
    ['#a8262a', '#f0b429'],
    ['#2f7a4d', '#d5dde2'],
    ['#2b4f94', '#c98f4e'],
    ['#e3b22c', '#3a2a22'],
  ],
  TAM = 1.35,
  TOC = 1.5; // TAM: đặt tay lệch chừng này vẫn trúng đống tuyết
const xoay = (g, x, y, z, k = 1) => {
  g.position.set(x, y, z);
  g.scale.setScalar(k);
};

export class Tuyet {
  constructor({ scene, bits }) {
    Object.assign(this, { scene, bits });
    this.dong = [];
    this.tien = [];
    this.phan = [];
    this.khan = null;
    this.khanSo = -1;
    this.cho = null;
    this.n = -1;
    this.nay = 0;
  }
  dungHinh() {
    if (this.mat) return;
    this.mat = mat();
    const them = (fn) => {
      const k = new Kit();
      fn(k);
      const o = k.mesh(this.mat);
      o.visible = false;
      this.scene.add(o);
      return o;
    };
    for (let q = 0; q < R.DONG_TUYET; q++)
      this.dong.push(
        them((k) => {
          k.ball(0.56, '#bcd6ef', { d: 3, p: [0, 0.06, 0], s: [1.24, 0.5, 1.05], jit: 0.05 });
          k.ball(0.44, '#dcebf9', { d: 3, p: [0, 0.2, 0], s: [1.1, 0.72, 0.95], jit: 0.05 });
          /* cái xẻng cắm nghiêng cho biết đống này quét được */
          k.cyl(0.034, 0.038, 0.86, 6, '#a5673f', {
            p: [0.2, 0.74, -0.02],
            r: [0.08, 0, -0.34],
          });
          k.box(0.24, 0.06, 0.06, '#7a4a28', { p: [0.345, 1.15, 0.015], r: [0, 0, -0.34] });
          k.box(0.3, 0.26, 0.05, '#c8452f', { p: [0.07, 0.36, -0.06], r: [0.08, 0, -0.34] });
          k.ball(0.3, '#ffffff', { d: 2, p: [0.32, 0.08, 0.2], s: [1.1, 0.6, 1], jit: 0.05 });
          k.ball(0.26, '#f6fbff', { d: 2, p: [-0.36, 0.06, 0.14], s: [1.1, 0.62, 1], jit: 0.05 });
          if (q % 2) k.cyl(0.02, 0.028, 0.5, 5, '#7a4a28', { p: [0.1, 0.5, 0], r: [0.2, 0, -0.5] });
        }),
      );
    this.phan = [
      them((k) => {
        k.ball(0.62, '#f4f9ff', { d: 3, p: [0, 0.48, 0], s: [1.06, 0.9, 1], jit: 0.02 });
      }),
      them((k) => {
        k.ball(0.45, '#fbfdff', { d: 3, p: [0, 1.27, 0], s: [1.03, 0.94, 1], jit: 0.02 });
        for (const y of [1.14, 1.34]) k.ball(0.05, '#3a2a22', { d: 1, p: [0, y, 0.44], s: [1, 1, 0.6], ink: false });
        for (const s of [-1, 1]) {
          k.cyl(0.025, 0.035, 0.62, 5, '#7a4a28', { p: [s * 0.66, 1.46, 0.02], r: [0, 0, -s * 1.02] });
          k.cyl(0.016, 0.02, 0.2, 4, '#7a4a28', { p: [s * 0.9, 1.72, 0.04], r: [0, 0, s * 0.2] });
        }
      }),
      them((k) => {
        k.ball(0.33, '#ffffff', { d: 3, p: [0, 1.88, 0], jit: 0.02 });
        for (const s of [-1, 1])
          k.ball(0.042, '#2c201a', { d: 1, p: [s * 0.12, 1.95, 0.3], s: [1, 1.15, 0.6], ink: false });
        k.cone(0.055, 0.32, 8, '#f0812a', { p: [0, 1.87, 0.45], r: [Math.PI / 2, 0, 0] });
        for (let i = -2; i < 3; i++)
          k.ball(0.024, '#2c201a', {
            d: 1,
            p: [i * 0.062, 1.755 + i * i * 0.012, 0.31 - Math.abs(i) * 0.012],
            s: [1, 1, 0.6],
            ink: false,
          });
        k.cyl(0.36, 0.38, 0.05, 14, '#6b4a86', { p: [0, 2.14, -0.02], r: [-0.08, 0, 0.06] });
        k.cyl(0.21, 0.25, 0.3, 14, '#7a5698', { p: [0.01, 2.3, -0.03], r: [-0.08, 0, 0.06] });
        k.cyl(0.252, 0.256, 0.07, 14, '#ffcf4a', { p: [0.005, 2.19, -0.025], r: [-0.08, 0, 0.06] });
      }),
    ];
  }
  /** Khăn theo Nhà đang chọn; mỗi màu chỉ dựng một lần. */
  quang(so) {
    if (this.khanSo === so) return;
    this.khanSo = so;
    const [a, b] = KHAN[so];
    this.kho ??= [];
    if (this.khan) this.khan.visible = false;
    this.khan = this.kho[so] ??= (() => {
      const k = new Kit();
      k.add(new THREE.TorusGeometry(0.3, 0.085, 8, 18), a, { p: [0, 1.63, 0], r: [Math.PI / 2, 0, 0] });
      for (let i = 0; i < 4; i++)
        k.box(0.17, 0.12, 0.06, i % 2 ? b : a, { p: [0.17, 1.54 - i * 0.115, 0.37 + i * 0.02], r: [-0.14, 0, 0.05] });
      const o = k.mesh(this.mat);
      this.scene.add(o);
      return o;
    })();
  }
  /** Khớp với trạng thái: đống nào còn, người tuyết cao tới đâu. s là null thì giấu hết. */
  dat(s) {
    const T = s && R.tuyetNay(s);
    this.T = T;
    if (!T) {
      if (!this.mat) return;
      for (const o of [...this.dong, ...this.phan, this.khan]) if (o) o.visible = false;
      this.n = -1;
      return;
    }
    this.dungHinh();
    if (this.nay !== T.ngay) {
      this.nay = T.ngay;
      this.tien = Array(R.DONG_TUYET).fill(0);
    }
    const ban = R.taken(s);
    this.o = T.cho.map(([i0, j0]) => {
      const { i, j } = (ban.has(`${i0},${j0}`) && R.choGan(s, 'hoa', [i0, j0])) || { i: i0, j: j0 },
        [x, z] = R.center({ w: 1, d: 1 }, { i, j });
      /* đống bị vật mới xây đè lên thì nhích ra ô trống bên cạnh */
      return [x, groundY(x, z), z];
    });
    const c = T.cao ? R.choGan(s, 'gieng', [6, 1]) : null;
    this.cho = c ? R.center(R.ITEMS.gieng, c) : null;
    if (T.cao === R.NAN) this.quang(T.khan ?? 0);
  }
  /** Đống tuyết ở gần (x, z), -1 là không có. */
  cham(x, z) {
    const T = this.T;
    if (!T) return -1;
    let q = -1,
      bd = TAM;
    this.o.forEach(([a, , c], i) => {
      const d = Math.hypot(a - x, c - z);
      if (!(T.quet & (1 << i)) && d < bd) {
        bd = d;
        q = i;
      }
    });
    return q;
  }
  /** Quét thêm một đoạn dài d trên đống q. Trả về true khi đống đó vừa sạch. */
  quet(q, d) {
    const [x, y, z] = this.o[q];
    this.tien[q] += d / TOC;
    this.bits.burst(x, y + 0.3, z, 5, ['#ffffff', '#dcebf8', '#f4faff'], {
      up: 1.8,
      out: 1.8,
      size: 0.05,
      life: 0.7,
      g: 5,
    });
    return this.tien[q] >= 1;
  }
  /** Chỗ chạm của người tuyết: [x, cao, z], null khi chưa có. */
  nguoi() {
    return this.T?.cao && this.cho ? [this.cho[0], 1.1, this.cho[1]] : null;
  }
  update(dt, now) {
    const T = this.T;
    if (!T) return;
    this.dong.forEach((o, q) => {
      const c = this.o[q],
        con = !!c && !(T.quet & (1 << q));
      o.visible = con;
      if (con) xoay(o, c[0], c[1], c[2], 1 - 0.55 * clamp(this.tien[q]));
    });
    if (this.n !== T.cao) {
      if (this.n >= 0 && T.cao > this.n) this.moc = 0;
      this.n = T.cao;
    }
    this.moc = Math.min(1, (this.moc ?? 1) + dt * 1.6);
    if (!this.cho) {
      this.phan.forEach((o) => {
        o.visible = false;
      });
      if (this.khan) this.khan.visible = false;
      return;
    }
    const [x, z] = this.cho,
      y = groundY(x, z),
      nay = this.moc < 1 ? 1 + Math.sin(this.moc * Math.PI) * 0.16 : 1,
      lac = Math.sin(now * 0.9) * 0.012;
    this.phan.forEach((o, i) => {
      o.visible = i < T.cao;
      xoay(o, x, y, z, i === T.cao - 1 ? nay : 1);
      o.rotation.z = lac;
    });
    if (this.khan) {
      this.khan.visible = T.cao === R.NAN;
      xoay(this.khan, x, y, z);
      this.khan.rotation.z = lac;
    }
  }
}
