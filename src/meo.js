// Mèo Crookshanks của Hermione: đi loanh quanh sân, ngồi nhìn chim, rình chim rồi vồ hụt, trưa và tối ngủ cạnh lò. Chạm
// vào thì được vuốt.
// Chỉ là phần nhìn, không đụng luật chơi. Hình tải sau khi vào trại; chưa có hình thì chưa có mèo.
import { HINH } from './hinh.js';
import { Sprite, tex } from './painted.js';
import { SPOT, groundY } from './world.js';

const ngau = (a, b) => a + Math.random() * (b - a),
  chon = (a) => a[Math.floor(Math.random() * a.length)];
/** Chỗ mèo thích: cạnh lò cho ấm, trước cửa nhà, bên chuồng gà, đầu cầu, cạnh chuồng bò, mép ruộng. */
const cho = () => [
  [SPOT.oven.x + 1.15, SPOT.oven.z + 0.95],
  [SPOT.nha.x + 1.7, SPOT.nha.z + 2.6],
  [SPOT.ga.x - 1.5, SPOT.ga.z + 1.7],
  [SPOT.molly.x - 1.1, SPOT.molly.z + 0.7],
  [-3.4, -0.6],
  [2.6, -1.4],
];
export class Meo {
  constructor(scene, { nav, S, chim, bits, tieng, lua }) {
    Object.assign(this, { scene, nav, S, chim, bits, tieng, lua });
    this.co = false;
    this.k = 'ngoi';
    this.t = 6;
    [this.x, this.z] = cho()[1];
    this.way = null;
    this.vuot = 0;
    this.mat = 1;
  }
  /** Có mặt từ khi Hermione về ở. */
  duoc() {
    return this.S().stage >= 4 && ['meo-di', 'meo-ngoi', 'meo-ngu'].every((n) => HINH[n] && tex[n]);
  }
  toi(x, z, v = 0.95) {
    const L = this.nav.path(this.x, this.z, ...this.nav.near(x, z));
    if (!L?.length) {
      this.k = 'ngoi';
      this.t = 4;
      return;
    }
    this.way = L.map((p) => [...p]);
    this.v = v;
    this.k = 'di';
  }
  /** Người chơi chạm vào mèo. */
  chao() {
    if (this.k === 'ngu') {
      this.t = Math.max(this.t, 6);
    } else {
      this.k = 'ngoi';
      this.way = null;
      this.con = null;
      this.t = Math.max(this.t, 5);
    }
    this.vuot = 2.2;
    this.tieng?.();
    for (let i = 0; i < 5; i++)
      this.bits.add(
        this.x + ngau(-0.25, 0.25),
        0.75,
        this.z,
        ngau(-0.35, 0.35),
        ngau(0.7, 1.25),
        0.1,
        0.05,
        0.05,
        0.05,
        chon(['#ff9db0', '#ffd3a0', '#fff1d0']),
        1.1,
        0.6,
      );
  }
  update(dt, now, night, sun, mua) {
    if (!this.s) {
      if (!this.duoc()) return;
      this.s = new Sprite(this.scene, 'meo-ngoi');
      [this.x, this.z] = this.nav.near(this.x, this.z);
    }
    this.co = this.s.visible = this.S().stage >= 4;
    if (!this.co) return;
    this.t -= dt;
    this.vuot = Math.max(0, this.vuot - dt);
    let nhay = 0;
    if (this.k === 'di') {
      const [gx, gz] = this.way[0],
        dx = gx - this.x,
        dz = gz - this.z,
        d = Math.hypot(dx, dz),
        v = this.con ? (this.gan() < 1.6 ? 0.38 : 0.85) : this.v;
      if (Math.abs(dx) > 0.04) this.mat = dx > 0 ? 1 : -1;
      if (d < 0.07) {
        this.way.shift();
        if (!this.way.length) {
          this.way = null;
          this.k = this.dich === 'ngu' ? 'ngu' : 'ngoi';
          this.t = this.k === 'ngu' ? ngau(24, 50) : ngau(7, 16);
          this.dich = null;
        }
      } else {
        const b = Math.min(d, dt * v);
        this.x += (dx / d) * b;
        this.z += (dz / d) * b;
      }
      if (this.con) {
        if (this.con.k !== 'dau') {
          this.con = null;
          this.way = null;
          this.k = 'ngoi';
          this.t = 5;
        } else if (this.gan() < 1.05) {
          this.k = 'vo';
          this.u = 0;
          this.vx = this.con.x;
          this.vz = this.con.z;
          this.way = null;
        }
      }
    } else if (this.k === 'vo') {
      const u = (this.u += dt / 0.42);
      nhay = Math.sin(Math.min(1, u) * Math.PI) * 0.42;
      const a = Math.min(1, dt * 7);
      this.x += (this.vx - this.x) * a * 0.6;
      this.z += (this.vz - this.z) * a * 0.6;
      if (this.con?.k === 'dau' && u > 0.35) this.chim.bay(this.con);
      if (u >= 1) {
        this.con = null;
        this.k = 'ngoi';
        this.t = ngau(4, 8);
      }
    } else if (this.t < 0) {
      const toi = night > 0.4 || mua;
      this.con = null;
      if (this.k === 'ngu' && toi) this.t = 20;
      else {
        const con =
          !toi && Math.random() < 0.55
            ? this.chim.chim.find((c) => c.k === 'dau' && Math.hypot(c.x - this.x, c.z - this.z) < 7 && c.t > 4)
            : null;
        if (con) {
          this.toi(con.x, con.z, 0.85);
          this.con = this.k === 'di' ? con : null;
        } else if (toi || Math.random() < 0.3) {
          this.dich = 'ngu';
          const o = this.lua?.();
          if (o) this.toi(o[0] + 0.95, o[1] + 0.95);
          else this.toi(...cho()[0]);
          if (this.k !== 'di') this.dich = null;
        } else {
          const [x, z] = chon(cho().slice(1));
          this.toi(x + ngau(-0.5, 0.5), z + ngau(-0.4, 0.4));
        }
      }
    }
    const di = this.k === 'di' || this.k === 'vo',
      img = di ? 'meo-di' : this.k === 'ngu' ? 'meo-ngu' : 'meo-ngoi',
      u = this.s.u;
    this.s.use(img);
    this.s.flip = this.mat;
    const ram = this.vuot > 0;
    u.uSquash.value =
      this.k === 'ngu'
        ? 1 + Math.sin(now * 1.5) * 0.028
        : 1 + Math.sin(now * 2.1) * 0.012 + (ram ? Math.sin(now * 34) * 0.012 : 0);
    u.uBend.value =
      ram && this.k !== 'ngu' ? Math.sin(now * 3) * 0.06 : di ? Math.sin(now * 9) * 0.03 : Math.sin(now * 0.7) * 0.015;
    u.uStep.value = this.k === 'di' ? 0.045 : 0;
    u.uPhase.value = now * (this.con && this.gan() < 1.6 ? 5 : 10);
    this.s.place(
      this.x,
      groundY(this.x, this.z),
      this.z,
      sun,
      nhay + (this.k === 'di' ? Math.abs(Math.sin(now * 10)) * 0.03 : 0),
    );
  }
  gan() {
    return this.con ? Math.hypot(this.con.x - this.x, this.con.z - this.z) : 99;
  }
}
