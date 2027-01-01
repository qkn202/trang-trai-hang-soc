// Pháo bông của Fred và George: mỗi hạt kéo vệt cong tự bay trong bộ xử lý đồ họa, chỉ tốn một lệnh vẽ.
import * as THREE from '../vendor/three.min.js';
import { DIEM } from './chusau.js';

const N = 9000,
  HE = [
    ['#ff8a3c', '#ffd25a', '#fff3c4'],
    ['#5fe0d2', '#b9fff4', '#ffffff'],
    ['#ff5f9a', '#ffb3d1', '#ffe58a'],
    ['#a57bff', '#dcc8ff', '#ffd98a'],
  ].map((a) => a.map((h) => new THREE.Color(h)));
const TRANG = new THREE.Color('#fff'),
  TAM = new THREE.Color(),
  VANG = ['#ffd257', '#ffe9a0', '#ffb347'].map((h) => new THREE.Color(h)),
  HONG = ['#ff5f7a', '#ff9ab0', '#ffe0e6'].map((h) => new THREE.Color(h)),
  nho = {},
  PH = new THREE.Vector3(),
  LEN = new THREE.Vector3();
const HANG = [
    [0, 1],
    [0, 0],
    [0.2, 0],
    [0.45, 0],
    [0.72, 0],
    [1, 0],
    [1, -1],
  ],
  CO_BA = [1.26, 0.86, 0.52];
/** Lưới dải mảnh dùng chung cho mọi hạt: đầu bo tròn, thân năm đoạn uốn theo đường rơi, đuôi vuốt nhỏ. */
function luoiVet() {
  const g = new THREE.InstancedBufferGeometry(),
    P = [],
    ix = [];
  HANG.forEach(([u, dau], j) => {
    P.push(-1, u, dau, 1, u, dau);
    if (j) {
      const a = (j - 1) * 2;
      ix.push(a, a + 1, a + 3, a, a + 3, a + 2);
    }
  });
  g.setAttribute('aKhung', new THREE.Float32BufferAttribute(P, 3));
  g.setIndex(ix);
  g.instanceCount = 0;
  return g;
}
/** Pháo vẽ hình: danh sách [ngang, cao, màu], khung cỡ -1 tới 1. */
function hinhCua(ten) {
  if (nho[ten]) return nho[ten];
  let L = [];
  if (DIEM[ten]) {
    const b = Uint8Array.from(atob(DIEM[ten]), (c) => c.charCodeAt(0));
    for (let i = 0; i < b.length; i += 5)
      L.push([
        b[i] / 52 - 1,
        1 - b[i + 1] / 52,
        new THREE.Color(b[i + 2] / 255, b[i + 3] / 255, b[i + 4] / 255).convertSRGBToLinear(),
      ]);
  } else if (ten === 'tim')
    for (let i = 0; i < 150; i++) {
      const a = (i / 150) * 6.2832,
        s = i % 3 ? 1 : 0.62;
      L.push([
        (16 * Math.sin(a) ** 3 * s) / 17,
        ((13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * s) / 17 + 0.12,
        HONG[i % 3],
      ]);
    }
  else if (ten === 'chuw') {
    const P = [
      [-1, 0.62],
      [-0.5, -0.62],
      [0, 0.36],
      [0.5, -0.62],
      [1, 0.62],
    ];
    for (let q = 0; q < 4; q++)
      for (let i = 0; i < 46; i++) {
        const k = i / 46,
          l = ((i % 3) - 1) * 0.055;
        L.push([P[q][0] + (P[q + 1][0] - P[q][0]) * k + l, P[q][1] + (P[q + 1][1] - P[q][1]) * k, VANG[i % 3]]);
      }
  }
  return (nho[ten] = L);
}
export class Phao {
  constructor(scene) {
    const g = luoiVet(),
      at = (n, k) => {
        const a = new THREE.InstancedBufferAttribute(new Float32Array(N * k), k).setUsage(THREE.DynamicDrawUsage);
        g.setAttribute(n, a);
        return a;
      };
    this.g = g;
    this.p = at('aP', 3);
    this.v = at('aV', 3);
    this.c = at('color', 3);
    this.t = at('aT', 4);
    this.f = at('aPhu', 4);
    this.i = 0;
    this.so = 0;
    this.now = 0;
    this.het = -1;
    this.dem = 0;
    this.dang = [];
    this.chops = [];
    this.t.array.fill(-99);
    this.m = new THREE.ShaderMaterial({
      transparent: true,
      depthTest: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: { uT: { value: 0 }, uPx: { value: 1 }, uCo: { value: new THREE.Vector2(1280, 720) } },
      vertexShader: `attribute vec3 aKhung, aP, aV, color; attribute vec4 aT, aPhu; uniform float uT, uPx; uniform vec2 uCo;
        varying vec3 vC; varying vec4 vV;
        vec3 cho(float t) { float d = (1. - exp(-aT.w * t)) / aT.w, k = clamp(t / max(aT.y, .01), 0., 1.); return aP + aV * d - vec3(0., aPhu.y * t * t * (.26 + .94 * k), 0.); }
        void main() {
          float t = uT - aT.x, k = t / aT.y;
          if (t < 0. || k > 1.) { vV = vec4(0.); gl_Position = vec4(2., 2., 2., 1.); return; }
          float vet = aPhu.x, loai = aPhu.z, u = vet > .001 ? aKhung.y : 0., tau = max(0., t - u * vet);
          vec4 mv = modelViewMatrix * vec4(cho(tau), 1.), p = projectionMatrix * mv;
          vec2 T = vec2(1., 0.);
          if (vet > .001) {
            float t0 = max(.004, tau), t1 = max(0., t0 - min(.05, vet * .45)); if (t0 - t1 < .002) t0 = t1 + .012;
            vec4 q0 = projectionMatrix * (modelViewMatrix * vec4(cho(t0), 1.)), q1 = projectionMatrix * (modelViewMatrix * vec4(cho(t1), 1.));
            vec2 d = (q0.xy / q0.w - q1.xy / q1.w) * uCo * .5; float l = length(d); T = l > .04 ? d / l : vec2(0., 1.);
          }
          vec2 N2 = vec2(-T.y, T.x);
          float phong = loai > 1.2 && loai < 1.8 ? .72 + .52 * k : 1., thon = vet > .001 ? mix(1., .14, u) * (1. - .22 * k) : phong;
          float rPx = max(.65, aT.z * uPx * thon / max(.2, -mv.z));
          p.xy += ((N2 * aKhung.x + T * aKhung.z) * rPx / (uCo * .5)) * p.w;
          float nhay = loai > 1.9 ? pow(.5 + .5 * sin(uT * 36. + aPhu.w), 2.5) : (k > .5 ? .74 + .26 * sin(uT * 28. + aPhu.w) : 1.);
          float moDau = vet > .001 ? smoothstep(0., .13, t) : 1.;
          float phai = loai > .8 && loai < 1.2 ? sin(clamp(k, 0., 1.) * 3.14159) : loai > 1.2 && loai < 1.8 ? pow(1. - k, 1.75) : pow(1. - k, 1.08) * moDau;
          vC = (vet > .001 ? mix(color * 1.38 + .34, color * .92, smoothstep(0., .32, u + k * .18)) : color) * phai * nhay;
          vV = vec4(aKhung.x, aKhung.z, u, loai + 10.); gl_Position = p;
        }`,
      fragmentShader: `varying vec3 vC; varying vec4 vV;
        void main() {
          if (vV.w < 5.) discard;
          float r = length(vV.xy); if (r > 1.) discard;
          float loai = vV.w - 10., u = vV.z, a;
          if (loai > .8 && loai < 1.8) a = pow(1. - r, loai < 1.3 ? 2.2 : 2.0);
          else if (loai > 1.9) a = pow(1. - r, 2.8) + smoothstep(.38, .04, r) * .75;
          else a = pow(1. - u, 1.22) * pow(1. - r, 1.45) * .86 + exp(-u * 8.5) * (pow(1. - r, 2.1) + smoothstep(.44, .06, r) * .62);
          gl_FragColor = vec4(vC * a, 1.);
        }`,
    });
    this.o = new THREE.Mesh(g, this.m);
    this.o.frustumCulled = false;
    this.o.renderOrder = 60;
    this.o.visible = false;
    scene.add(this.o);
    this.den = new THREE.PointLight('#fff', 0, 105, 0.85);
    scene.add(this.den);
  }
  hat(x, y, z, vx, vy, vz, c, song, to, can = 2.2, tre = 0, vet = 0.34, roi = 1.9, loai = 0) {
    const i = this.i;
    this.i = (i + 1) % N;
    if (this.so < N) {
      this.so++;
      this.g.instanceCount = this.so;
    }
    this.p.setXYZ(i, x, y, z);
    this.v.setXYZ(i, vx, vy, vz);
    const sang = loai > 1.2 && loai < 1.8 ? 0.34 : loai > 0.8 && loai < 1.2 ? 1.02 : loai < 0 ? -loai : 0.72;
    this.c.setXYZ(i, c.r * sang, c.g * sang, c.b * sang);
    this.t.setXYZW(i, this.now + tre, song, to, can);
    this.f.setXYZW(i, vet, roi, Math.max(0, loai), (i * 1.73) % 6.283);
    this.het = Math.max(this.het, this.now + tre + song);
  }
  /** Một quả: vệt bay lên, chớp sáng 0,12s + quầng màu 0,6s, rồi nở theo kiểu: cau, vong, lieu hoặc tên một hình. */
  ban(x, y, z, kieu = 'cau', cam = null, co = 1, tre0 = 0, phu = false) {
    const hinh = !['cau', 'vong', 'lieu'].includes(kieu),
      tang = hinh || phu ? 1 : CO_BA[this.dem++ % 3];
    const cx = x,
      cy = y,
      cz = z;
    let s = 1;
    if (cam) {
      cam.updateMatrixWorld();
      PH.setFromMatrixColumn(cam.matrixWorld, 0);
      LEN.setFromMatrixColumn(cam.matrixWorld, 1);
      s = 2.55;
      x = cam.position.x + (x - cam.position.x) * s;
      y = cam.position.y + (y - cam.position.y) * s;
      z = cam.position.z + (z - cam.position.z) * s;
    }
    const kCo = co * tang * s,
      h =
        kieu === 'lieu' || kieu === 'chuw'
          ? VANG
          : kieu === 'tim'
            ? HONG
            : HE[(this.dem + Math.floor(Math.random() * 4)) % 4],
      bay = tre0 + 0.42;
    /* vệt pháo bay lên tới điểm nổ */
    this.hat(
      x,
      y - 5.4 * s,
      z,
      (Math.random() - 0.5) * 0.4 * s,
      16.5 * s,
      0,
      h[1],
      0.43,
      4.4 * s,
      0.9,
      tre0,
      0.18,
      0.6 * s,
      0,
    );
    /* chớp sáng tròn mềm 0,12 giây rồi quầng màu nhạt tan trong 0,6 giây */
    this.hat(x, y, z, 0, 0, 0, h[2], 0.12, (92 * kCo) / Math.max(0.7, co), 1, bay, 0, 0, 1);
    this.hat(x, y, z, 0, 0, 0, h[0], 0.6, (162 * kCo) / Math.max(0.7, co), 1, bay, 0, 0, 1.5);
    if (kieu === 'vong') {
      for (let w = 0; w < 2; w++) {
        const ng = 0.5 + w * 1.7 + Math.random(),
          nx = Math.cos(ng),
          nz = Math.sin(ng);
        for (let i = 0; i < 74; i++) {
          const a = (i / 74) * 6.2832 + Math.random() * 0.035,
            c = Math.cos(a),
            sn = Math.sin(a),
            v0 = (w ? 6.4 : 4.2) * kCo * (0.95 + Math.random() * 0.1),
            vx = c * v0 * nx,
            vy = (sn * 0.85 + c * 0.35) * v0,
            vz = c * v0 * nz * 0.6 + sn * v0 * 0.4,
            song = 1.75 + Math.random() * 0.35;
          this.hat(
            x,
            y,
            z,
            vx,
            vy,
            vz,
            h[w ? i % 2 : 1],
            song,
            4.1 * s * Math.sqrt(tang),
            1.22,
            bay,
            0.56,
            1.55 * s,
            0,
          );
          if (i % 4 === 0)
            this.hat(
              x,
              y,
              z,
              vx * 0.9,
              vy * 0.9,
              vz * 0.9,
              h[2],
              song * 0.68,
              4.5 * s,
              1.28,
              bay + 0.52 + Math.random() * 0.32,
              0,
              1.6 * s,
              2,
            );
        }
      }
    } else if (kieu === 'lieu') {
      for (let i = 0; i < 116; i++) {
        const a = i * 2.39996,
          q = 1 - (1.55 * (i + 0.5)) / 116,
          sn = Math.sqrt(Math.max(0, 1 - q * q)),
          v = (5.5 + Math.random() * 1.2) * kCo,
          vx = Math.cos(a) * sn * v,
          vy = q * v + 1.15 * kCo,
          vz = Math.sin(a) * sn * v,
          song = 2.45 + Math.random() * 0.75;
        this.hat(x, y, z, vx, vy, vz, VANG[i % 3], song, 3.6 * s * Math.sqrt(tang), 1.36, bay, 0.82, 2.05 * s, 0);
        if (i % 3 === 0)
          this.hat(
            x,
            y,
            z,
            vx * 0.88,
            vy * 0.88,
            vz * 0.88,
            VANG[1],
            song * 0.65,
            4.4 * s,
            1.42,
            bay + 0.65 + Math.random() * 0.42,
            0,
            2.1 * s,
            2,
          );
      }
    } else if (hinh) {
      if (!cam) {
        PH.set(1, 0, 0);
        LEN.set(0, 1, 0);
      }
      const L = hinhCua(kieu),
        day = !!DIEM[kieu],
        to = (day ? 3.25 : 2.35) * co * s,
        song = day ? 2.8 : 2.4;
      for (let j = 0; j < L.length; j++) {
        const [a, b, c] = L[j],
          v = 3.5 * to,
          r = (Math.random() - 0.5) * 0.012,
          vx = (PH.x * (a + r) + LEN.x * b) * v,
          vy = (PH.y * a + LEN.y * (b + r)) * v,
          vz = (PH.z * a + LEN.z * b) * v;
        this.hat(
          x,
          y,
          z,
          vx,
          vy,
          vz,
          c,
          song + Math.random() * 0.35,
          (day ? 4.6 : 6.4) * s,
          3.55,
          bay,
          0.12,
          0.42 * s,
          day ? -0.72 : -0.85,
        );
        if (j % 7 === 0)
          this.hat(
            x,
            y,
            z,
            vx * 0.95,
            vy * 0.95,
            vz * 0.95,
            TRANG,
            song * 0.55,
            3.6 * s,
            3.7,
            bay + 0.58 + Math.random() * 0.32,
            0,
            0.45 * s,
            2,
          );
      }
    } else {
      const n = Math.round(88 + 26 * tang);
      for (let i = 0; i < n; i++) {
        const a = i * 2.39996,
          q = 1 - (2 * (i + 0.5)) / n,
          sn = Math.sqrt(Math.max(0, 1 - q * q)),
          lop = (i % 4 === 0 ? 3.7 : 6.6) * kCo,
          v = lop * (0.92 + Math.random() * 0.16),
          vx = Math.cos(a) * sn * v,
          vy = q * v + 0.75 * kCo,
          vz = Math.sin(a) * sn * v,
          song = (1.65 + Math.random() * 0.65) * (0.84 + 0.2 * tang);
        this.hat(
          x,
          y,
          z,
          vx,
          vy,
          vz,
          h[i % 4 === 0 ? 2 : i % 2],
          song,
          (i % 4 === 0 ? 3.3 : 4.2) * s * Math.sqrt(tang),
          1.2,
          bay,
          0.6,
          1.6 * s,
          0,
        );
        if (i % 3 === 0)
          this.hat(
            x,
            y,
            z,
            vx * (0.84 + Math.random() * 0.14),
            vy * 0.88,
            vz * (0.84 + Math.random() * 0.14),
            h[2],
            song * 0.66,
            4.5 * s,
            1.26,
            bay + 0.52 + Math.random() * 0.38,
            0,
            1.65 * s,
            2,
          );
      }
    }
    this.dang = this.dang.filter((e) => e > this.now);
    this.dang.push(this.now + bay + 1.45);
    this.chops.push({ t: -bay, c: h[0], x: cx * 0.72, y: Math.min(cy, 13.5), z: Math.max(cz, -15.5) });
    if (this.chops.length > 5) this.chops.shift();
    /* giữ trên trời có 2 tới 3 quả to, vừa, nhỏ ở các giai đoạn khác nhau */
    if (!phu && cam && this.dang.length < (hinh ? 2 : 3)) {
      const them = !hinh && this.dang.length < 2 ? 2 : 1;
      for (let q = 0; q < them; q++) {
        const ben = ((this.dem + q) % 2 ? 1 : -1) * (hinh ? 8.8 : 5.2 + q * 2.3 + Math.random() * 2.1),
          cao = (q ? 1.1 : -0.8) + (Math.random() - 0.5) * 1.8,
          coPhu = hinh ? 0.52 : CO_BA[(this.dem + q) % 3];
        this.ban(
          cx + PH.x * ben + LEN.x * cao,
          cy + PH.y * ben + LEN.y * cao,
          cz + PH.z * ben + LEN.z * cao,
          ['cau', 'lieu', 'vong'][(this.dem + q) % 3],
          cam,
          co * coPhu,
          0.24 + q * 0.3 + Math.random() * 0.16,
          true,
        );
      }
      return;
    }
    for (const a of [this.p, this.v, this.c, this.t, this.f]) a.needsUpdate = true;
    this.o.visible = true;
  }
  /** ong: góc mở ống kính, để hạt giữ đúng cỡ khi máy quay mở rộng. */
  update(dt, cao, ong = 24) {
    this.now += dt;
    this.m.uniforms.uT.value = this.now;
    this.m.uniforms.uPx.value = cao * 0.085 * (ong > 25 ? (0.82 * 24) / ong : 1);
    const ty = typeof innerWidth === 'number' && innerHeight ? innerWidth / innerHeight : 1.77;
    this.m.uniforms.uCo.value.set(cao * ty, cao);
    if (this.now > this.het) this.o.visible = false;
    let sang = 0,
      r = 0,
      g = 0,
      b = 0,
      lx = 0,
      ly = 0,
      lz = 0;
    for (let i = this.chops.length - 1; i >= 0; i--) {
      const c = this.chops[i];
      c.t += dt;
      if (c.t > 1.25) {
        this.chops.splice(i, 1);
        continue;
      }
      if (c.t < 0) continue;
      const chop = c.t < 0.14 ? Math.sin((c.t / 0.14) * 3.14159) * 0.85 : 0,
        du = Math.max(0, 1 - c.t / 1.25) ** 1.8,
        w = chop + du;
      sang += w;
      r += c.c.r * w;
      g += c.c.g * w;
      b += c.c.b * w;
      lx += c.x * w;
      ly += c.y * w;
      lz += c.z * w;
    }
    if (sang > 0.001) {
      TAM.setRGB(r / sang, g / sang, b / sang).lerp(TRANG, 0.12);
      this.den.color.copy(TAM);
      this.den.position.set(lx / sang, ly / sang, lz / sang);
      this.den.intensity = Math.min(52, sang * 38);
    } else this.den.intensity = 0;
  }
}
