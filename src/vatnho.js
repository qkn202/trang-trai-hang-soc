// Vật nhỏ cho trại sống động: bướm quanh bụi hoa, chim cổ đỏ xuống nhặt thóc rồi bay khi có người lại gần, cá quẫy dưới
// suối.
// Mỗi loài vẽ chung một lượt, chỉ đổi vị trí; máy yếu vẫn chạy được. Không đụng luật chơi.
import * as THREE from '../vendor/three.min.js';
import { Kit, mat, clamp } from './kit.js';
import { streamZ, groundY } from './world.js';
import { ITEMS, center } from './rules.js';
import { HINH } from './hinh.js';
import { Sprite, tex, SANG } from './painted.js';

const M = new THREE.Matrix4(),
  Q = new THREE.Quaternion(),
  E = new THREE.Euler(),
  P = new THREE.Vector3(),
  K = new THREE.Vector3(),
  W = new THREE.Matrix4(),
  ngau = (a, b) => a + Math.random() * (b - a),
  chon = (a) => a[Math.floor(Math.random() * a.length)];
const dat = (m, i, x, y, z, ry, rz, s) => {
  m.setMatrixAt(i, M.compose(P.set(x, y, z), Q.setFromEuler(E.set(0, ry, rz, 'YXZ')), K.setScalar(s)));
};
const MAU_BUOM = ['#ffc21f', '#ff7a2e', '#55a8ff', '#ff86bd'],
  SO_BUOM = 4;

/**
 * Một bên cánh bướm, mép trong ở x = 0: viền nâu sẫm, mảng màu, gân, chấm trắng ở rìa, và nửa thân có râu. Mặt trên mặt
 * dưới giống nhau.
 */
function canhBuom() {
  const P = [],
    C = [],
    them = (g, mau, y) => {
      const p = g.attributes.position,
        ix = g.index,
        n = ix ? ix.count : p.count,
        c = new THREE.Color(mau);
      for (let i = 0; i < n; i++) {
        const j = ix ? ix.getX(i) : i;
        P.push(p.getX(j), y === null ? p.getZ(j) : y, y === null ? p.getY(j) : -p.getY(j));
        C.push(c.r, c.g, c.b);
      }
    };
  const canh = (k, dx, dy) => {
    const s = new THREE.Shape(),
      q = (x, y) => [x * k + dx, y * k + dy];
    s.moveTo(...q(0, 0));
    s.bezierCurveTo(...q(0.04, 0.16), ...q(0.2, 0.27), ...q(0.27, 0.2));
    s.bezierCurveTo(...q(0.3, 0.13), ...q(0.2, 0.0), ...q(0, 0));
    return new THREE.ShapeGeometry(s, 7);
  };
  const duoi = (k, dx, dy) => {
    const s = new THREE.Shape(),
      q = (x, y) => [x * k + dx, y * k + dy];
    s.moveTo(...q(0, 0));
    s.bezierCurveTo(...q(0.12, 0.03), ...q(0.22, -0.02), ...q(0.2, -0.11));
    s.bezierCurveTo(...q(0.17, -0.2), ...q(0.06, -0.17), ...q(0, 0));
    return new THREE.ShapeGeometry(s, 7);
  };
  const cham = (x, y, r) => new THREE.CircleGeometry(r, 6).translate(x, y, 0),
    gan = (x0, y0, x1, y1) => {
      const s = new THREE.Shape(),
        a = Math.atan2(y1 - y0, x1 - x0),
        u = -Math.sin(a) * 0.0035,
        w = Math.cos(a) * 0.0035;
      s.moveTo(x0 + u, y0 + w);
      s.lineTo(x1, y1);
      s.lineTo(x0 - u, y0 - w);
      return new THREE.ShapeGeometry(s);
    };
  for (const m of [1, -1]) {
    them(duoi(1, 0, 0), '#3a2114', m * 0.001);
    them(duoi(0.76, 0.014, -0.004), '#e0d6cc', m * 0.0035);
    them(canh(1, 0, 0), '#3a2114', m * 0.005);
    them(canh(0.79, 0.014, 0.008), '#ffffff', m * 0.0075);
    them(canh(0.42, 0.014, 0.008), '#fff2c8', m * 0.0095);
    for (const [a, b, c, d] of [
      [0.02, 0.02, 0.2, 0.165],
      [0.02, 0.018, 0.215, 0.11],
      [0.02, 0.022, 0.13, 0.17],
      [0.02, -0.008, 0.15, -0.09],
    ])
      them(gan(a, b, c, d), '#6a4526', m * 0.0115);
    for (const [x, y] of [
      [0.262, 0.185],
      [0.267, 0.14],
      [0.235, 0.215],
      [0.185, -0.12],
      [0.14, -0.155],
    ])
      them(cham(x, y, 0.0105), '#ffffff', m * 0.0125);
  }
  const than = new THREE.IcosahedronGeometry(1, 1);
  than.scale(0.02, 0.02, 0.105);
  for (let i = 0; i < than.attributes.position.count; i++) {
    const q = than.attributes.position;
    P.push(q.getX(i), q.getY(i) + 0.012, q.getZ(i));
    const c = new THREE.Color(q.getZ(i) < -0.06 ? '#2c1a10' : '#4c3120');
    C.push(c.r, c.g, c.b);
  }
  for (const [x, z] of [[0.05, -0.2]]) {
    P.push(0.004, 0.02, -0.095, 0.01, 0.02, -0.095, x, 0.05, z);
    C.push(...Array(3).fill([0.04, 0.02, 0.012]).flat());
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
  g.rotateY(Math.PI);
  g.scale(-1, 1, 1);
  return g;
}
function thanChim() {
  const k = new Kit();
  k.ball(0.13, '#8a5c38', {
    d: 2,
    p: [0, 0.15, 0],
    s: [0.85, 0.9, 1.25],
    cf: (x, y, z) => (z > 0.02 && y < 0.35 ? '#e8743a' : '#8a5c38'),
  });
  k.ball(0.092, '#8a5c38', { d: 2, p: [0, 0.29, 0.1], cf: (x, y, z) => (z > 0.02 ? '#e8743a' : '#7d5232') });
  k.cone(0.024, 0.075, 5, '#4b3a30', { p: [0, 0.285, 0.215], r: [Math.PI / 2, 0, 0], ao: 0 });
  k.box(0.075, 0.018, 0.19, '#6c4529', { p: [0, 0.16, -0.21], r: [0.25, 0, 0], ao: 0 });
  for (const s of [-1, 1]) {
    k.ball(0.017, '#20140e', { d: 1, p: [s * 0.062, 0.315, 0.155], ao: 0 });
    k.cyl(0.008, 0.008, 0.08, 4, '#6b4a34', { p: [s * 0.045, 0.03, 0.02], ao: 0 });
  }
  return k.geometry();
}
const canhChim = () => {
  const k = new Kit();
  k.box(0.2, 0.02, 0.15, '#7a4f30', { p: [0.1, 0, 0], ao: 0 });
  k.box(0.12, 0.016, 0.1, '#5f3c24', { p: [0.24, 0, -0.03], r: [0, -0.35, 0], ao: 0 });
  return k.geometry();
};

export class VatNho {
  constructor(scene, { bits, folk, S, cat }) {
    Object.assign(this, { bits, folk, S, cat });
    const nb = SO_BUOM,
      bm = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, vertexColors: true });
    this.bm = bm;
    /* màu cánh nhân với màu nắng, không tính theo mặt cánh, nên vỗ cánh không bị xỉn */
    this.canh = new THREE.InstancedMesh(canhBuom(), bm, nb * 2);
    this.canh.frustumCulled = false;
    scene.add(this.canh);
    this.buom = Array.from({ length: nb }, (_, i) => {
      const c = new THREE.Color(MAU_BUOM[i % MAU_BUOM.length]);
      this.canh.setColorAt(i * 2, c);
      this.canh.setColorAt(i * 2 + 1, c);
      return { x: ngau(-7, 8), z: ngau(-6, 6), y: 1, dich: null, dau: 0, ry: 0, pha: i * 1.7, s: ngau(0.85, 1.25) };
    });
    const nc = 5;
    this.than = new THREE.InstancedMesh(thanChim(), mat(), nc);
    this.than.castShadow = true;
    this.than.frustumCulled = false;
    this.canh2 = new THREE.InstancedMesh(canhChim(), mat({ double: true }), nc * 2);
    this.canh2.frustumCulled = false;
    scene.add(this.than, this.canh2);
    this.chim = Array.from({ length: nc }, (_, i) => ({
      k: 'di',
      t: 2 + i * 4 + Math.random() * 5,
      x: 0,
      y: -9,
      z: 0,
      ry: 0,
      u: 0,
    }));
    this.scene = scene;
    const c = new Kit();
    c.ball(0.13, '#8fa9b8', {
      d: 2,
      p: [0, 0, 0],
      s: [0.55, 0.8, 1.7],
      cf: (x, y) => (y < -0.02 ? '#e6eef0' : '#7f9cae'),
    });
    c.box(0.02, 0.17, 0.12, '#6f8c9e', { p: [0, 0, -0.25], ao: 0 });
    this.ca = new THREE.Mesh(c.geometry(), mat());
    this.ca.visible = false;
    scene.add(this.ca);
    this.caT = 6;
  }
  cho() {
    // nơi chim thích đáp: luống trống, luống chín, nền cỏ thoáng
    const S = this.S(),
      L = S.plots.filter((p) => !p.crop).map((p) => center(ITEMS.luong, p));
    const [x, z] = L.length && Math.random() < 0.6 ? chon(L) : [ngau(-8, 8), ngau(1.5, 7.5)];
    return [x + ngau(-0.9, 0.9), z + ngau(-0.9, 0.9)];
  }
  gan(x, z, r) {
    return this.folk.all.some((p) => p.on && Math.hypot(p.x - x, p.z - z) < r);
  }
  /** Tay người chơi chạm gần (x, z) thì chim giật mình bay. */
  duoi(x, z) {
    for (const c of this.chim) if (c.k === 'dau' && Math.hypot(c.x - x, c.z - z) < 1.7) this.bay(c);
  }
  bay(c) {
    c.k = 'len';
    c.u = 0;
    c.x0 = c.x;
    c.z0 = c.z;
    c.h = c.x > 0 ? 1 : -1;
    c.v = ngau(0.8, 1.2);
  }
  /** Chim vẽ tay, thay khối chim dựng tạm khi hình đã tải xong. */
  veChim(sun, now) {
    if (!this.ve) {
      if (!['chim-dung', 'chim-bay'].every((n) => HINH[n] && tex[n])) return;
      this.ve = this.chim.map(() => new Sprite(this.scene, 'chim-dung'));
      this.than.visible = this.canh2.visible = false;
    }
    this.ve.forEach((s, i) => {
      const c = this.chim[i],
        bay = c.k === 'len' || c.k === 'xuong';
      s.visible = c.k !== 'di';
      if (!s.visible) return;
      s.use(bay ? 'chim-bay' : 'chim-dung');
      s.flip = bay ? (c.k === 'len' ? c.h : -c.h) : Math.sin(c.ry) >= 0 ? 1 : -1;
      if (bay) s.u.uFlip.value = s.flip;
      const mo = c.k === 'dau' && c.cup > 0.05;
      s.u.uSquash.value = bay ? 0.82 + Math.sin(now * 24 + i) * 0.24 : 1;
      s.u.uSpin.value = mo ? -s.flip * c.cup * 0.8 : 0;
      s.place(c.x, c.y + 0.01, c.z, sun);
      s.dot.visible = !bay && s.bong;
    });
  }
  update(dt, now, night, mua, mst, sun) {
    const S = this.S(),
      ngay = !this.dienCanh && night < 0.45 && S.weather !== 'mua' && S.weather !== 'tuyet',
      hoa = S.do
        .filter((o) => ['hoa', 'bon', 'conghoa', 'xebi', 'cay'].includes(o.k))
        .map((o) => [...center(ITEMS[o.k], o), o.k === 'cay' ? 1.5 : 0.75]);
    /* bướm: bay lượn giữa các khóm hoa, đậu một lát, mùa đông và lúc mưa thì trốn */
    this.bm.color.copy(SANG.value);
    this.buom.forEach((b, i) => {
      const co = ngay && mua !== 3 && hoa.length && i < (mst ? 3 : SO_BUOM);
      b.co = clamp((b.co ?? 0) + (co ? dt : -dt) * 0.9, 0, 1);
      if (!b.co) {
        dat(this.canh, i * 2, 0, -9, 0, 0, 0, 0.001);
        dat(this.canh, i * 2 + 1, 0, -9, 0, 0, 0, 0.001);
        return;
      }
      if (b.dau > 0) b.dau -= dt;
      else {
        if (!b.dich) {
          const xa = hoa.filter(
              (h) => !this.buom.some((o) => o !== b && o.dich && Math.hypot(o.dich[0] - h[0], o.dich[1] - h[1]) < 2.5),
            ),
            h = chon(xa.length ? xa : hoa.length ? hoa : [[b.x, b.z, 0.8]]);
          /* mỗi con một khóm hoa */
          b.dich = [h[0] + ngau(-0.35, 0.35), h[1] + ngau(-0.1, 0.45), h[2]];
        }
        const [x, z, y] = b.dich,
          dx = x - b.x,
          dz = z - b.z,
          d = Math.hypot(dx, dz),
          g = Math.atan2(dx, dz) + Math.sin(now * 2.3 + b.pha) * 0.9,
          v = Math.min(1.15, 0.35 + d);
        b.ry += Math.atan2(Math.sin(g - b.ry), Math.cos(g - b.ry)) * Math.min(1, dt * 4);
        b.x += Math.sin(b.ry) * v * dt;
        b.z += Math.cos(b.ry) * v * dt;
        b.y += (y + (d > 0.5 ? 0.7 : 0) + Math.sin(now * 3.1 + b.pha) * 0.22 - b.y) * Math.min(1, dt * 2.4);
        if (d < 0.22) {
          b.dich = null;
          b.dau = Math.random() < 0.6 ? ngau(1.2, 4) : 0;
        }
      }
      const vo =
          b.dau > 0 ? 0.55 + Math.sin(now * 2.2 + b.pha) * 0.45 : 0.25 + Math.abs(Math.sin(now * 15 + b.pha)) * 1.05,
        s = b.s * b.co * 0.82;
      dat(this.canh, i * 2, b.x, b.y, b.z, b.ry, vo, s);
      this.canh.setMatrixAt(
        i * 2 + 1,
        M.compose(P.set(b.x, b.y, b.z), Q.setFromEuler(E.set(0, b.ry, -vo, 'YXZ')), K.set(-s, s, s)),
      );
    });
    this.canh.instanceMatrix.needsUpdate = true;
    /* chim cổ đỏ */
    if (this.dienCanh)
      for (const c of this.chim)
        if (c.k !== 'di') {
          c.k = 'di';
          c.t = ngau(4, 14);
        } // đang diễn cảnh thì chim nhường khung hình
    this.chim.forEach((c, i) => {
      let mo = 0,
        nghieng = 0,
        cup = 0;
      c.t -= dt;
      if (c.k === 'di') {
        if (c.t < 0 && ngay && i < (mst ? 3 : 5)) {
          const [x, z] = this.cho();
          if (this.gan(x, z, 1.6)) c.t = 2;
          else {
            c.k = 'xuong';
            c.u = 0;
            c.x1 = x;
            c.z1 = z;
            c.h = Math.random() < 0.5 ? 1 : -1;
          }
        } else {
          dat(this.than, i, 0, -9, 0, 0, 0, 0.001);
          this.an(i);
          return;
        }
      }
      if (c.k === 'xuong' || c.k === 'len') {
        const len = c.k === 'len';
        c.u = Math.min(1, c.u + dt * (len ? 0.62 * c.v : 0.5));
        const u = len ? c.u : 1 - c.u,
          X = len ? c.x0 : c.x1,
          Z = len ? c.z0 : c.z1;
        c.x = X + c.h * u * u * 13;
        c.z = Z - u * 6;
        c.y = groundY(X, Z) * (1 - u) + Math.pow(u, 0.8) * 8.5;
        c.ry = (len ? 1 : -1) * c.h * 1.15;
        mo = Math.sin(now * 26 + i) * 0.95;
        nghieng = len ? -0.4 : 0.1;
        if (c.u >= 1) {
          if (len) {
            c.k = 'di';
            c.t = ngau(9, 26);
          } else {
            c.k = 'dau';
            c.t = ngau(7, 18);
            c.nhay = 0;
          }
        }
      } else if (c.k === 'dau') {
        if (c.nhay > 0) {
          c.nhay -= dt * 3.4;
          const v = Math.min(dt, 0.05) * 1.5;
          c.x += Math.sin(c.ry) * v;
          c.z += Math.cos(c.ry) * v;
          c.y = groundY(c.x, c.z) + Math.max(0, Math.sin(clamp(c.nhay) * Math.PI)) * 0.13;
        } else {
          c.y = groundY(c.x, c.z);
          cup = Math.max(0, Math.sin(now * 5.2 + i * 2)) ** 3 * 0.75;
          if (Math.random() < dt * 0.9) {
            c.nhay = 1;
            c.ry += ngau(-1.3, 1.3);
          }
        }
        if (c.t < 0 || !ngay || (Math.random() < dt * 4 && this.gan(c.x, c.z, 1.05))) this.bay(c);
      }
      c.cup = cup;
      const s = 1.12;
      this.than.setMatrixAt(
        i,
        W.compose(P.set(c.x, c.y, c.z), Q.setFromEuler(E.set(cup + nghieng, c.ry, 0, 'YXZ')), K.setScalar(s)),
      );
      const gap = c.k === 'dau' ? -1.35 : mo;
      for (const b of [0, 1]) {
        const g = b ? -1 : 1;
        M.compose(
          P.set(g * 0.085, 0.2, 0),
          Q.setFromEuler(E.set(0, c.k === 'dau' ? g * 0.9 : 0, g * gap, 'YXZ')),
          K.set(g * (c.k === 'dau' ? 0.55 : 1.15), 1, 1.1),
        );
        this.canh2.setMatrixAt(i * 2 + b, M.premultiply(W));
      }
    });
    this.than.instanceMatrix.needsUpdate = this.canh2.instanceMatrix.needsUpdate = true;
    if (sun) this.veChim(sun, now);
    /* cá quẫy: nhảy một vòng cung rồi tõm xuống */
    if ((this.caT -= dt) < 0 && !this.ca.visible) {
      const x = chon([-6.5, -4.2, 3.6, 5.4, 7.4, 9.2]) + ngau(-0.4, 0.4);
      Object.assign(this, { cx: x, ch: Math.random() < 0.5 ? 1 : -1, cu: 0 });
      this.ca.visible = true;
      this.toe(x);
    }
    if (this.ca.visible) {
      this.cu += dt / 0.95;
      const u = this.cu,
        x = this.cx + this.ch * u * 1.15;
      this.ca.position.set(x, -0.12 + Math.sin(u * Math.PI) * 0.92, streamZ(x));
      this.ca.rotation.set((u - 0.5) * 2.2, (this.ch * Math.PI) / 2, 0, 'YXZ');
      if (u >= 1) {
        this.ca.visible = false;
        this.caT = ngau(9, 24);
        this.toe(x);
        this.cat?.();
      }
    }
  }
  an(i) {
    for (const b of [0, 1]) dat(this.canh2, i * 2 + b, 0, -9, 0, 0, 0, 0.001);
  }
  toe(x) {
    for (let i = 0; i < 9; i++)
      this.bits.add(
        x,
        0.05,
        streamZ(x),
        ngau(-1.2, 1.2),
        ngau(0.9, 2.1),
        ngau(-0.6, 0.6),
        0.035,
        0.045,
        0.035,
        i % 3 ? '#d8f4ff' : '#8fd8f0',
        0.7,
        7,
      );
  }
}
