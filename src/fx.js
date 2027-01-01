// Hạt bay, khói, mưa tuyết lá, đồ nghề theo ngón tay.
import * as THREE from '../vendor/three.min.js';
import { Kit, U, mat, clamp } from './kit.js';

const M = new THREE.Matrix4(),
  P = new THREE.Vector3(),
  Q = new THREE.Quaternion(),
  S = new THREE.Vector3(),
  E = new THREE.Euler(),
  C = new THREE.Color();
const plain = (o = {}) => new THREE.MeshLambertMaterial({ flatShading: true, ...o });

/** Mảnh vụn văng ra rồi rơi xuống đất: hạt lúa, giọt nước, hoa giấy. */
export class Bits {
  constructor(scene, cap = 520, chat = plain()) {
    this.m = new THREE.InstancedMesh(new THREE.OctahedronGeometry(1, 0), chat, cap);
    this.m.frustumCulled = false;
    this.m.count = 0;
    this.m.setColorAt(0, C.set('#fff'));
    this.cap = cap;
    this.i = 0;
    this.trong = 0;
    this.p = Array.from({ length: cap }, () => ({ life: 0 }));
    scene.add(this.m);
    M.makeScale(0, 0, 0);
    for (let i = 0; i < cap; i++) this.m.setMatrixAt(i, M);
  }
  add(x, y, z, vx, vy, vz, sx, sy, sz, color, life = 1, g = 9) {
    let i = this.trong;
    while (i < this.cap && this.p[i].life > 0) i++;
    if (i < this.cap) this.trong = i + 1;
    else i = this.i = (this.i + 1) % this.cap; // lấy chỗ trống thấp nhất để số hạt phải vẽ luôn ít nhất
    Object.assign(this.p[i], {
      x,
      y,
      z,
      vx,
      vy,
      vz,
      sx,
      sy,
      sz,
      life,
      max: life,
      g,
      r: Math.random() * 6,
      w: (Math.random() - 0.5) * 16,
    });
    this.m.setColorAt(i, C.set(color));
    this.m.instanceColor.needsUpdate = true;
  }
  burst(x, y, z, n, colors, { up = 2.6, out = 1.4, size = 0.045, life = 0.9, g = 9, long = 1 } = {}) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.3,
        o = Math.random() * out;
      this.add(
        x,
        y,
        z,
        Math.cos(a) * o,
        up * (0.5 + Math.random() * 0.8),
        Math.sin(a) * o,
        size,
        size * long,
        size,
        colors[i % colors.length],
        life * (0.6 + Math.random() * 0.7),
        g,
      );
    }
  }
  update(dt) {
    let het = 0;
    this.p.forEach((q, i) => {
      if (q.life <= 0) {
        if (q.on) {
          this.trong = Math.min(this.trong, i);
          q.on = false;
          M.makeScale(0, 0, 0);
          this.m.setMatrixAt(i, M);
        }
        return;
      }
      het = i + 1;
      q.on = true;
      q.life -= dt;
      q.vy -= q.g * dt;
      q.x += q.vx * dt;
      q.y += q.vy * dt;
      q.z += q.vz * dt;
      q.r += q.w * dt;
      if (q.y < 0.12 && q.vy < 0) {
        q.y = 0.12;
        q.vy *= -0.3;
        q.vx *= 0.5;
        q.vz *= 0.5;
        q.w *= 0.4;
      }
      const k = Math.max(0, Math.min(1, (q.life / q.max) * 3));
      M.compose(
        P.set(q.x, q.y, q.z),
        Q.setFromEuler(E.set(q.r, q.r * 0.7, q.r * 1.3)),
        S.set(q.sx * k, q.sy * k, q.sz * k),
      );
      this.m.setMatrixAt(i, M);
    });
    this.m.count = het;
    this.m.visible = het > 0;
    if (het) this.m.instanceMatrix.needsUpdate = true;
  }
}

/** Cả bó lúa hay quả bí bị cắt nhảy khỏi đất. */
export class Fling {
  constructor(scene, geos, material) {
    this.pool = {};
    for (const [k, g] of Object.entries(geos)) {
      const cap = 90,
        geo = g.clone();
      geo.setAttribute('aGrow', new THREE.InstancedBufferAttribute(new Float32Array(cap * 2).fill(1), 2));
      geo.setAttribute('aTint', new THREE.InstancedBufferAttribute(new Float32Array(cap * 4).fill(1), 4));
      const m = new THREE.InstancedMesh(geo, material, cap);
      m.frustumCulled = false;
      m.castShadow = true;
      M.makeScale(0, 0, 0);
      for (let i = 0; i < cap; i++) m.setMatrixAt(i, M);
      scene.add(m);
      this.pool[k] = { m, i: 0, p: Array.from({ length: cap }, () => ({ t: 9 })) };
    }
  }
  add(k, x, z, dx, dz, mau = null) {
    const q = this.pool[k];
    q.i = (q.i + 1) % q.p.length;
    {
      const t = q.m.geometry.attributes.aTint;
      if (mau || t.getW(q.i) !== 1) {
        t.setXYZW(q.i, ...(mau ?? [1, 1, 1]), mau ? 0 : 1);
        t.needsUpdate = true;
      }
    }
    if (k === 'man') {
      q.p[q.i] = {
        t: -1.1 - Math.random() * 0.5,
        bay: 1,
        x,
        y: 0.2,
        z,
        vx: (Math.random() - 0.5) * 0.7,
        vy: 1.6 + Math.random(),
        vz: (Math.random() - 0.5) * 0.5,
        r: Math.random() * 6,
        w: (Math.random() - 0.5) * 2,
      };
      return;
    } // mận hái rồi thì bay lên
    q.p[q.i] = {
      t: k === 'nhay' ? -0.55 : 0,
      nay: k === 'nhay',
      x,
      y: 0.12,
      z,
      vx: dx * 0.9 + (Math.random() - 0.5) * 1.2,
      vy: 2.7 + Math.random() * 1.3,
      vz: dz * 0.9 + (Math.random() - 0.5) * 1.2,
      r: Math.random() * 6,
      w: (Math.random() - 0.5) * 9,
    };
  }
  update(dt) {
    for (const q of Object.values(this.pool)) {
      let any = false;
      q.p.forEach((a, i) => {
        if (a.t > 0.85) return;
        any = true;
        a.t += dt;
        a.vy += (a.bay ? 1.2 : -8.5) * dt;
        a.x += a.vx * dt;
        a.y = Math.max(0.1, a.y + a.vy * dt);
        if (a.nay && a.y <= 0.1 && a.vy < 0) a.vy *= -0.72;
        a.z += a.vz * dt;
        a.r += a.w * dt;
        const s = a.t > 0.85 ? 0 : clamp((0.85 - a.t) * 3.4) * 0.95;
        M.compose(P.set(a.x, a.y, a.z), Q.setFromEuler(E.set(a.r * 0.6, a.r, a.r * 0.4)), S.setScalar(s));
        q.m.setMatrixAt(i, M);
      });
      q.m.visible = any;
      if (any) q.m.instanceMatrix.needsUpdate = true;
    }
  }
}

/** Khói bếp: từng cụm mềm có mép xốp, luôn quay mặt về máy quay, loãng dần khi bay lên. */
export class Smoke {
  constructor(scene) {
    const g = new THREE.PlaneGeometry(2, 2);
    this.a = new THREE.InstancedBufferAttribute(new Float32Array(96), 2);
    g.setAttribute('aKhoi', this.a);
    this.m = new THREE.InstancedMesh(
      g,
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { uNight: U.uNight },
        vertexShader:
          'attribute vec2 aKhoi; varying vec2 vUv, vK; void main() { vUv = uv*2. - 1.; vK = aKhoi; vec4 c = modelViewMatrix * instanceMatrix * vec4(0., 0., 0., 1.); float s = length(instanceMatrix[0].xyz), a = aKhoi.y + aKhoi.x*.7; gl_Position = projectionMatrix * (c + vec4(mat2(cos(a), sin(a), -sin(a), cos(a)) * position.xy * s * 1.5, 0., 0.)); vUv = mat2(cos(a), sin(a), -sin(a), cos(a)) * vUv; }',
        fragmentShader: `varying vec2 vUv, vK; uniform float uNight;
        float cum(vec2 p, vec2 c, float r) { return 1. - smoothstep(r*.35, r, length(p - c)); }
        void main() { float s = vK.y; vec2 p = vUv; /* bốn cụm tròn chồng nhau thành một búp khói */
          float a = max(max(cum(p, vec2(.0,-.08), .74), cum(p, vec2(cos(s), sin(s))*.36, .56)), max(cum(p, vec2(cos(s+2.3), sin(s+2.3))*.42, .5), cum(p, vec2(cos(s+4.2), sin(s+4.2))*.38, .54)));
          vec3 c = mix(vec3(.80,.74,.70), vec3(1.,.97,.92), smoothstep(-.7,.6, p.y + a*.3)) * mix(vec3(1.), vec3(.42,.44,.58), uNight);
          gl_FragColor = vec4(c, a*a*(3. - 2.*a)*.62*smoothstep(0.,.12, vK.x)*(1. - smoothstep(.35,1., vK.x)));
          #include <colorspace_fragment>
        }`,
      }),
      48,
    );
    this.m.frustumCulled = false;
    this.m.renderOrder = 3;
    scene.add(this.m);
    this.p = Array.from({ length: 48 }, () => ({ t: 9 }));
    this.i = 0;
    this.src = [];
    M.makeScale(0, 0, 0);
    for (let i = 0; i < 48; i++) this.m.setMatrixAt(i, M);
  }
  update(dt) {
    for (const s of this.src)
      if (s.on() && (s.acc = (s.acc ?? 0) + dt) > s.every) {
        s.acc = 0;
        this.p[(this.i = (this.i + 1) % 48)] = {
          t: 0,
          x: s.x,
          y: s.y,
          z: s.z,
          r: Math.random() * 6,
          s: s.size * (0.8 + Math.random() * 0.4),
        };
      }
    let n = 0;
    this.p.forEach((a) => {
      if (a.t > 1) return;
      a.t += dt / 3.4;
      a.x += dt * 0.38;
      a.y += dt * 0.75;
      a.z += dt * 0.12;
      const s = a.t >= 1 ? 0 : a.s * (0.55 + a.t * 1.25);
      M.compose(P.set(a.x, a.y, a.z), Q.identity(), S.setScalar(s));
      this.a.setXY(n, a.t, a.r);
      this.m.setMatrixAt(n++, M);
    });
    this.m.count = n;
    this.m.visible = n > 0;
    if (n) {
      this.m.instanceMatrix.needsUpdate = true;
      this.a.needsUpdate = true;
    }
  }
}

/** Một chiếc lá có cuống, gân sậm và hơi khum; cánh hoa cũng dùng khuôn này. Dài theo trục x, chừng 2 đơn vị. */
function khuonLa() {
  const p = [],
    c = [],
    ix = [],
    N = 7,
    doc = (t) => Math.sin(Math.PI * t ** 0.8) * 0.62 * (1 - 0.18 * (Math.round(t * N) % 2)); // mép lá lượn răng cưa
  for (let i = 0; i <= N; i++) {
    const t = i / N,
      x = t * 2 - 1,
      w = doc(t),
      cong = (t - 0.5) ** 2 * 0.7;
    for (const [q, m] of [
      [-1, 1],
      [0, 0.66],
      [1, 0.86],
    ]) {
      p.push(x, Math.abs(q) * w * 0.42 + cong, q * w);
      c.push(m, m, m);
    }
    if (i < N)
      for (const s of [0, 1]) {
        const a = i * 3 + s;
        ix.push(a, a + 1, a + 3, a + 1, a + 4, a + 3);
      }
  }
  const n = p.length / 3;
  for (const [x, z] of [
    [-1, 0.035],
    [-1, -0.035],
    [-1.5, 0.02],
  ]) {
    p.push(x, 0.175 + (x < -1 ? 0.12 : 0), z);
    c.push(0.5, 0.42, 0.36);
  }
  ix.push(n, n + 1, n + 2);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  g.setIndex(ix);
  return g;
}

/** Trời rơi: mưa hai lớp kèm vòng gợn chạm đất và mặt nước, tuyết, lá thu, cánh hoa, đom đóm. */
export class Sky {
  constructor(scene, n = 260) {
    this.n = n;
    const pha = {
      transparent: true,
      depthWrite: false,
      blending: THREE.CustomBlending,
      blendSrc: THREE.SrcAlphaFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      blendSrcAlpha: THREE.ZeroFactor,
      blendDstAlpha: THREE.OneFactor,
    };
    this.m = new THREE.InstancedMesh(
      new THREE.OctahedronGeometry(1, 0),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.85 }),
      n,
    );
    this.m.frustumCulled = false;
    scene.add(this.m);
    this.hat = this.m;
    this.la = new THREE.InstancedMesh(
      khuonLa(),
      new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }),
      Math.ceil(n * 0.2),
    );
    this.la.frustumCulled = false;
    this.la.visible = false;
    this.la.setColorAt(0, C.set('#fff'));
    scene.add(this.la);
    const vach = new THREE.BufferGeometry();
    vach.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(
        [0, 0.5, 0, -0.45, 0.32, 0, 0.45, 0.32, 0, -0.5, -0.36, 0, 0.5, -0.36, 0, 0, -0.5, 0],
        3,
      ),
    );
    vach.setAttribute(
      'color',
      new THREE.Float32BufferAttribute(
        [0.8, 0.91, 0.98, 0.88, 0.95, 1, 0.88, 0.95, 1, 0.97, 0.99, 1, 0.97, 0.99, 1, 1, 1, 1],
        3,
      ),
    );
    vach.setIndex([0, 1, 2, 1, 3, 4, 1, 4, 2, 3, 5, 4]);
    const mkMua = (so, op, ord) => {
      const o = new THREE.InstancedMesh(
        vach,
        new THREE.MeshBasicMaterial({
          ...pha,
          vertexColors: true,
          opacity: op,
          side: THREE.DoubleSide,
          fog: false,
          toneMapped: false,
        }),
        so,
      );
      o.frustumCulled = false;
      o.visible = false;
      o.renderOrder = ord;
      o.setColorAt(0, C.set('#fff'));
      scene.add(o);
      return o;
    };
    this.gan = mkMua(130, 0.78, 5);
    this.xa = mkMua(260, 0.42, 4);
    this.qMua = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0.23, 0.16, 'YXZ'));
    this.pGan = Array.from({ length: 130 }, () => ({
      x: (Math.random() - 0.5) * 27,
      y: Math.random() * 10.5,
      z: (Math.random() - 0.5) * 25 + 2.5,
      s: Math.random(),
    }));
    this.pXa = Array.from({ length: 260 }, () => ({
      x: (Math.random() - 0.5) * 34,
      y: Math.random() * 12,
      z: (Math.random() - 0.5) * 32 - 1.5,
      s: Math.random(),
    }));
    const gV = new THREE.PlaneGeometry(2, 2);
    gV.rotateX(-Math.PI / 2);
    this.aV = new THREE.InstancedBufferAttribute(new Float32Array(120), 2);
    gV.setAttribute('aVong', this.aV);
    this.vong = new THREE.InstancedMesh(
      gV,
      new THREE.ShaderMaterial({
        ...pha,
        fog: false,
        toneMapped: false,
        vertexShader:
          'attribute vec2 aVong; varying vec2 vUv, vV; void main() { vUv = uv * 2. - 1.; vV = aVong; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }',
        fragmentShader: `varying vec2 vUv, vV; void main() {
        float r = length(vUv), t = vV.x, nc = vV.y, R = .26 + .72 * t;
        float v1 = (1. - smoothstep(.045, .13 + .03 * nc, abs(r - R))) * (1. - t);
        float v2 = nc * (1. - smoothstep(.035, .10, abs(r - R * .56))) * (1. - t) * .72;
        float hat = (1. - smoothstep(.0, .20 + .08 * nc, r)) * (1. - smoothstep(.0, .38, t)) * (.55 + .45 * nc);
        float a = min(1., v1 + v2 + hat) * mix(.48, .88, nc); if (a < .01) discard;
        gl_FragColor = vec4(mix(vec3(.84, .93, .98), vec3(.95, .99, 1.), nc), a); }`,
      }),
      60,
    );
    this.vong.frustumCulled = false;
    this.vong.visible = false;
    this.vong.renderOrder = 2;
    this.vong.setColorAt(0, C.set('#fff'));
    scene.add(this.vong);
    this.pV = Array.from({ length: 60 }, () => ({ t: 9, x: 0, y: 0, z: 0, n: 0 }));
    this.iV = 0;
    this.p = Array.from({ length: n }, () => ({
      x: (Math.random() - 0.5) * 24,
      y: Math.random() * 12,
      z: Math.random() * 27 - 15,
      s: Math.random(),
    }));
    this.kind = '';
    this.m.setColorAt(0, C.set('#fff'));
  }
  set(kind) {
    if (kind === this.kind) return;
    this.kind = kind;
    this.m.visible = this.gan.visible = this.xa.visible = this.vong.visible = false;
    if (kind === 'mua') {
      this.on = 1;
      return;
    }
    const pal = {
      tuyet: ['#ffffff'],
      la: ['#e8792c', '#f2a93b', '#c94f2a'],
      hoa: ['#ffb9c8', '#ffdbe3'],
      dom: ['#fff27a', '#d8ff7a'],
    }[kind] ?? ['#fff'];
    this.m = kind === 'la' || kind === 'hoa' ? this.la : this.hat;
    const toi = this.m.instanceMatrix.count;
    for (let i = 0; i < toi; i++) this.m.setColorAt(i, C.set(pal[i % pal.length]));
    this.m.instanceColor.needsUpdate = true;
    this.on = { tuyet: 1, la: 0.16, hoa: 0.16, dom: 0.14 }[kind] ?? 0;
    this.so = Math.min(toi, Math.floor(this.n * this.on) + 1);
    this.m.count = this.so;
  }
  update(dt, now, cx, cz) {
    const k = this.kind,
      nhe =
        this.n < 200 ||
        globalThis.trai?.nhip?.bac?.net < 1.3 ||
        globalThis.document?.documentElement?.classList?.contains('itDong');
    if (k === 'mua') {
      this.m.visible = false;
      const nG = nhe ? 60 : 130,
        nX = nhe ? 130 : 260,
        capV = nhe ? 30 : 60,
        sm = (a, b, x) => {
          const t = clamp((x - a) / (b - a));
          return t * t * (3 - 2 * t);
        };
      const beMat = (x, z) => {
        const sz = -6.5 + Math.sin(x * 0.32) * 0.75 + x * 0.1,
          ds = Math.abs(z - sz),
          da = Math.hypot(x - 8.1, (z + 0.9) * 1.3) - 1.75;
        if ((ds < 0.92 && (x < -1.75 || x > -0.25)) || da < -0.08) return [-0.26, 1];
        if (Math.abs(x) < 3.1 && z > 0.1 && z < 9.3) return [0.18, 0];
        return [(sm(11, 25, Math.abs(x)) * 3.4 + sm(-14, -30, z) * 4.6) * sm(1.2, 8, ds) + 0.03, 0];
      };
      const ban = (x, z, y, nc) => {
        if (!nc && x > -2.3 && x < 5.2 && z > -14.4 && z < -9.8) return;
        const o = this.pV[(this.iV = (this.iV + 1) % capV)];
        o.t = 0;
        o.x = x;
        o.y = y;
        o.z = z;
        o.n = nc;
      };
      const roi = (ds, so, mesh, w, d, zOff, h, v0, dv, l0, dl, r0, gan) => {
        for (let i = 0; i < so; i++) {
          const q = ds[i],
            v = v0 + q.s * dv,
            dh = v * 0.161 * dt;
          q.y -= v * dt;
          q.x += dh * 0.974;
          q.z -= dh * 0.228;
          if (q.x > w) q.x -= w * 2;
          if (q.z < -d + zOff) q.z += d * 2;
          const wx = q.x + cx,
            wz = q.z + cz,
            [ym, nc] = beMat(wx, wz);
          if (q.y <= ym) {
            if (gan || nc) ban(wx, wz, ym, nc);
            q.y = ym + h * (0.72 + Math.random() * 0.28);
            q.x = (Math.random() - 0.5) * w * 2;
            q.z = (Math.random() - 0.5) * d * 2 + zOff;
          }
          S.set(r0, l0 + q.s * dl, r0);
          M.compose(P.set(q.x + cx, q.y, q.z + cz), this.qMua, S);
          mesh.setMatrixAt(i, M);
        }
        mesh.count = so;
        mesh.visible = true;
        mesh.instanceMatrix.needsUpdate = true;
      };
      roi(this.pGan, nG, this.gan, 13.5, 12.5, 2.5, 10.5, 19, 5, 0.72, 0.34, 0.05, true);
      roi(this.pXa, nX, this.xa, 17, 16, -1.5, 12, 15, 4, 0.32, 0.14, 0.024, false);
      let nV = 0;
      for (let i = 0; i < capV; i++) {
        const a = this.pV[i];
        if (a.t >= 0.25) continue;
        a.t += dt;
        if (a.t >= 0.25) continue;
        const kV = a.t / 0.25;
        M.compose(P.set(a.x, a.y, a.z), Q.identity(), S.setScalar(a.n ? 0.34 : 0.23));
        this.aV.setXY(nV, kV, a.n);
        this.vong.setMatrixAt(nV++, M);
      }
      this.vong.count = nV;
      this.vong.visible = nV > 0;
      if (nV) {
        this.vong.instanceMatrix.needsUpdate = true;
        this.aV.needsUpdate = true;
      }
      return;
    }
    this.gan.visible = this.xa.visible = this.vong.visible = false;
    this.m.visible = this.on > 0;
    if (!this.on) return;
    this.m.count = nhe ? Math.max(1, Math.ceil(this.so * 0.5)) : this.so;
    this.p.forEach((q, i) => {
      if (i >= this.m.count) return;
      const f = k === 'tuyet' ? 1.5 : k === 'dom' ? 0 : 0.95;
      q.y -= f * (0.75 + q.s * 0.5) * dt;
      q.x += (0.5 + Math.sin(now + i) * 0.5) * dt * (k === 'dom' ? 0.2 : 1);
      if (q.y < 0) q.y += 12;
      if (q.x > 12) q.x -= 24;
      const y = k === 'dom' ? 0.5 + (Math.sin(now * 0.7 + i * 2) + 1) * 0.7 : q.y;
      if (k === 'dom') {
        S.setScalar(0.045 * Math.max(0, Math.sin(now * 2 + i * 1.7)));
        E.set(0, 0, 0);
      } else if (k === 'tuyet') {
        S.setScalar(0.035 + q.s * 0.04);
        E.set(now + i, i, 0);
      } else {
        const lac = Math.sin(now * 1.7 + i * 2.3),
          co = (k === 'hoa' ? 0.055 : 0.098) * (0.8 + q.s * 0.45);
        S.set(co, co, co * (k === 'hoa' ? 1.25 : 1));
        E.set(lac * 0.85 + 0.35, i * 2.4 + now * (0.5 + q.s * 0.5), Math.cos(now * 1.7 + i * 2.3) * 0.55);
      } /* lá đung đưa rồi rơi, không quay tít như mảnh vụn */
      M.compose(P.set(q.x + cx + (k === 'dom' ? Math.sin(now * 0.4 + i) : 0), y, q.z + cz), Q.setFromEuler(E), S);
      this.m.setMatrixAt(i, M);
    });
    this.m.instanceMatrix.needsUpdate = true;
  }
}

/** Liềm, bình tưới, túi hạt bám theo ngón tay. */
export class Tools {
  constructor(scene) {
    const m = mat();
    this.t = {};
    const mk = (name, fn) => {
      const k = new Kit();
      fn(k);
      const o = k.mesh(m, { receive: false }),
        g = new THREE.Group();
      g.add(o);
      g.visible = false;
      scene.add(g);
      this.t[name] = g;
    };
    mk('liem', (k) => {
      k.cyl(0.05, 0.055, 0.5, 7, '#8a4e2b', { p: [0, 0, 0.42], r: [Math.PI / 2, 0, 0] });
      k.cyl(0.062, 0.062, 0.07, 7, '#ffcf4a', { p: [0, 0, 0.17], r: [Math.PI / 2, 0, 0] });
      for (let i = 0; i < 9; i++) {
        const a = -0.3 + i * 0.31,
          w = 0.13 * Math.sin(((i + 1.2) / 10.4) * Math.PI) + 0.02;
        k.box(0.17, 0.028, w, '#f2f7f8', {
          p: [Math.sin(a) * 0.44 - 0.03, 0, 0.12 - (1 - Math.cos(a)) * 0.44 - 0.02],
          r: [0, a, 0],
          ao: 0,
        });
      }
    });
    mk('binh', (k) => {
      k.cyl(0.21, 0.25, 0.34, 10, '#3f8a9c', { p: [0, 0, 0] });
      k.cyl(0.215, 0.215, 0.05, 10, '#ffcf4a', { p: [0, 0.16, 0] });
      k.cyl(0.035, 0.055, 0.5, 6, '#3f8a9c', { p: [-0.38, 0.08, 0], r: [0, 0, 1.05] });
      k.cyl(0.11, 0.05, 0.09, 8, '#ffcf4a', { p: [-0.62, 0.22, 0], r: [0, 0, 1.05] });
      k.add(new THREE.TorusGeometry(0.19, 0.028, 5, 10, Math.PI), '#ffcf4a', { p: [0.06, 0.16, 0], ao: 0 });
    });
    mk('tui', (k) => {
      k.ball(0.25, '#d9b27a', { d: 2, s: [1, 0.95, 0.9], jit: 0.08 });
      k.cyl(0.2, 0.13, 0.13, 9, '#e8c896', { p: [0, 0.27, 0] });
      k.cyl(0.145, 0.145, 0.045, 9, '#d9532c', { p: [0, 0.21, 0] });
    });
    this.now = null;
    this.a = 0;
  }
  show(name, x, z, dt, move) {
    for (const [k, g] of Object.entries(this.t)) if (k !== name) g.visible = false;
    const g = this.t[name];
    if (!g) {
      this.now = null;
      return;
    }
    if (this.now !== name) {
      this.now = name;
      g.position.set(x, 1, z);
      g.scale.setScalar(0.4);
    }
    g.visible = true;
    this.a += dt * (6 + move * 22);
    const k = Math.min(1, dt * 24);
    if (name === 'liem') {
      g.position.lerp(P.set(x + 0.25, 0.42, z + 0.25), k);
      g.rotation.set(0.1, 0.5 + Math.sin(this.a) * 0.75, 0.25);
    }
    if (name === 'binh') {
      g.position.lerp(P.set(x + 0.62, 1.15, z), k);
      g.rotation.set(0, 0, 0.42 + Math.sin(this.a * 0.5) * 0.06);
    }
    if (name === 'tui') {
      g.position.lerp(P.set(x + 0.1, 0.95, z), k);
      g.rotation.set(0, 0, 1.9 + Math.sin(this.a) * 0.18);
    }
    g.scale.lerp(S.setScalar(1.25), k);
  }
}

/**
 * Thẻ báo tròn nền kem có đuôi nhọn phía dưới, luôn quay về máy quay và giữ cỡ cố định trên màn hình, không làm thủng
 * độ đục khung hình.
 */
function theBao(ve) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d'),
    khung = (dy = 0) => {
      g.beginPath();
      g.arc(64, 56 + dy, 45, Math.PI / 2 + 0.24, Math.PI * 2.5 - 0.24);
      g.lineTo(64, 115 + dy);
      g.closePath();
    };
  g.save();
  g.shadowColor = 'rgba(58,34,20,0.22)';
  g.shadowBlur = 7;
  g.shadowOffsetY = 4;
  g.fillStyle = '#fff6e2';
  khung();
  g.fill();
  g.restore();
  khung(3.5);
  g.fillStyle = 'rgba(90,52,28,0.22)';
  g.fill();
  khung();
  g.fillStyle = '#fff6e2';
  g.fill();
  g.lineWidth = 3.8;
  g.lineJoin = 'round';
  g.strokeStyle = '#8a5a34';
  g.stroke();
  ve(g);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return new THREE.SpriteMaterial({
    map: t,
    sizeAttenuation: false,
    depthTest: false,
    depthWrite: false,
    fog: false,
    toneMapped: false,
    transparent: true,
    blending: THREE.CustomBlending,
    blendSrc: THREE.SrcAlphaFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
    blendSrcAlpha: THREE.ZeroFactor,
    blendDstAlpha: THREE.OneFactor,
  });
}
const coThe = () => (47.3 / Math.max(240, innerHeight)) * 0.4252;

/** Thẻ báo vun gốc nổi ngay giữa luống: gò đất nâu, cái cuốc nhỏ và mầm hai lá. */
export class Mam {
  constructor(scene, cap) {
    const m = theBao((g) => {
      /* mầm hai lá vươn lên từ gò đất */
      g.strokeStyle = '#4e8a2c';
      g.lineWidth = 5.5;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(56, 70);
      g.quadraticCurveTo(55, 55, 56, 44);
      g.stroke();
      for (const [cx, cy, rx, ry, rot, fill] of [
        [44, 43, 13, 7.5, -0.45, '#72be44'],
        [66, 40, 12.5, 7.2, 0.48, '#8ad252'],
      ]) {
        g.save();
        g.translate(cx, cy);
        g.rotate(rot);
        g.beginPath();
        g.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        g.fillStyle = fill;
        g.fill();
        g.lineWidth = 2.6;
        g.strokeStyle = '#487f28';
        g.stroke();
        g.restore();
      }
      /* cái cuốc nhỏ bên phải nghiêng lưỡi vào gò đất */
      g.strokeStyle = '#6b4220';
      g.lineWidth = 7.2;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(93, 66);
      g.lineTo(78, 34);
      g.stroke();
      g.strokeStyle = '#c4884c';
      g.lineWidth = 3.8;
      g.beginPath();
      g.moveTo(93, 66);
      g.lineTo(78, 34);
      g.stroke();
      g.beginPath();
      g.moveTo(81, 34);
      g.lineTo(66, 46);
      g.lineTo(72, 52);
      g.lineTo(84, 39);
      g.closePath();
      g.fillStyle = '#bccad4';
      g.fill();
      g.lineWidth = 2.6;
      g.lineJoin = 'round';
      g.strokeStyle = '#53616b';
      g.stroke();
      /* gò đất nâu phía dưới */
      g.beginPath();
      g.moveTo(33, 80);
      g.quadraticCurveTo(44, 62, 58, 63);
      g.quadraticCurveTo(73, 63, 83, 80);
      g.quadraticCurveTo(58, 85, 33, 80);
      g.closePath();
      g.fillStyle = '#8a5a34';
      g.fill();
      g.beginPath();
      g.moveTo(41, 74);
      g.quadraticCurveTo(56, 65, 72, 74);
      g.strokeStyle = '#a97448';
      g.lineWidth = 3.5;
      g.stroke();
      g.beginPath();
      g.moveTo(33, 80);
      g.quadraticCurveTo(44, 62, 58, 63);
      g.quadraticCurveTo(73, 63, 83, 80);
      g.quadraticCurveTo(58, 85, 33, 80);
      g.closePath();
      g.lineWidth = 2.8;
      g.strokeStyle = '#633d20';
      g.stroke();
    });
    this.k = new Float32Array(cap);
    this.d = Array.from({ length: cap }, () => {
      const o = new THREE.Sprite(m);
      o.renderOrder = 10;
      o.scale.setScalar(0);
      o.visible = false;
      scene.add(o);
      return o;
    });
  }
  /**
   * Mỗi mảng ruộng liền nhau chỉ một thẻ, đứng ở luống giữa: quét một đường qua cả mảng là xong. Luống đang giữ thẻ thì
   * giữ tiếp cho khỏi nhảy.
   */
  giua(n, on, at, ro) {
    const con = new Set(),
      ra = new Set();
    for (let i = 0; i < n; i++) if (at[i] && on(i)) con.add(i);
    while (con.size) {
      const L = [con.values().next().value];
      con.delete(L[0]);
      for (let q = 0; q < L.length; q++)
        for (const j of [...con])
          if (Math.hypot(at[j].x - at[L[q]].x, at[j].z - at[L[q]].z) < 4.4) {
            con.delete(j);
            L.push(j);
          }
      const x = L.reduce((s, i) => s + at[i].x, 0) / L.length,
        z = L.reduce((s, i) => s + at[i].z, 0) / L.length,
        xa = (i) => Math.hypot(at[i].x - x, at[i].z - z);
      const T = L.filter(ro),
        D = T.length ? T : L;
      ra.add(D.find((i) => this.giu?.has(i)) ?? D.sort((p, q) => xa(p) - xa(q))[0]);
    }
    return (this.giu = ra);
  }
  /** on(i): luống i có vun được không. ro(i): dấu đứng ở luống i có bị che không. */
  update(n, on, now, dt, at, ro = () => true) {
    const co = coThe(),
      G = this.giua(n, on, at, ro);
    this.d.forEach((o, i) => {
      if (i >= n || !at[i]) {
        o.visible = false;
        return;
      }
      const k = (this.k[i] += ((G.has(i) ? 1 : 0) - this.k[i]) * Math.min(1, dt * 7));
      o.scale.setScalar(k * co);
      o.visible = k > 0.02;
      if (!o.visible) return;
      o.position.set(at[i].x, 1.15 + Math.sin(now * 2.2 + i) * 0.04, at[i].z - 0.15);
    });
  }
}

const veLap = (g) => {
  g.lineCap = 'round';
  g.lineJoin = 'round';
  for (const [mau, day] of [
    ['#8f3a1a', 11],
    ['#e8703a', 6.5],
  ]) {
    g.strokeStyle = mau;
    g.lineWidth = day;
    for (const q of [0, Math.PI]) {
      g.beginPath();
      g.arc(64, 57, 21, q + 0.35, q + 2.55);
      g.stroke();
      const a = q + 2.75,
        x = 64 + Math.cos(a) * 21,
        y = 57 + Math.sin(a) * 21;
      g.beginPath();
      g.moveTo(x + Math.cos(a) * 9 + Math.sin(a) * 7, y + Math.sin(a) * 9 - Math.cos(a) * 7);
      g.lineTo(x, y);
      g.lineTo(x - Math.cos(a) * 9 + Math.sin(a) * 7, y - Math.sin(a) * 9 - Math.cos(a) * 7);
      g.stroke();
    }
  }
};
/** Đất nghèo: ô đất nhạt màu nứt nẻ, một cây con héo gục. */
const veNgheo = (g) => {
  g.lineCap = 'round';
  g.lineJoin = 'round';
  g.beginPath();
  g.moveTo(30, 80);
  g.quadraticCurveTo(42, 62, 64, 62);
  g.quadraticCurveTo(87, 62, 98, 80);
  g.quadraticCurveTo(64, 88, 30, 80);
  g.closePath();
  g.fillStyle = '#d6b184';
  g.fill();
  g.lineWidth = 3.2;
  g.strokeStyle = '#8a5a34';
  g.stroke();
  g.lineWidth = 2.6;
  g.beginPath();
  g.moveTo(48, 66);
  g.lineTo(53, 73);
  g.lineTo(47, 81);
  g.moveTo(78, 66);
  g.lineTo(73, 72);
  g.lineTo(80, 82);
  g.moveTo(53, 73);
  g.lineTo(63, 76);
  g.stroke();
  for (const [mau, day] of [
    ['#6b5a22', 8],
    ['#a8953c', 4.6],
  ]) {
    g.strokeStyle = mau;
    g.lineWidth = day;
    g.beginPath();
    g.moveTo(64, 64);
    g.bezierCurveTo(64, 48, 64, 34, 76, 34);
    g.quadraticCurveTo(86, 34, 87, 45);
    g.stroke();
  }
  for (const [x, y, r] of [
    [88, 50, 1.2],
    [58, 47, 2.6],
  ]) {
    g.save();
    g.translate(x, y);
    g.rotate(r);
    g.beginPath();
    g.ellipse(0, 0, 11, 5.6, 0, 0, Math.PI * 2);
    g.fillStyle = '#c0a844';
    g.fill();
    g.lineWidth = 2.6;
    g.strokeStyle = '#6b5a22';
    g.stroke();
    g.restore();
  }
};
/** Thẻ hai mũi tên xoay vòng: luống trống này vụ trước đã trồng đúng giống đang cầm, gieo nữa là lặp. */
export class Lap {
  constructor(scene, cap, ve = veLap) {
    const m = theBao(ve);
    this.k = new Float32Array(cap);
    this.d = Array.from({ length: cap }, () => {
      const o = new THREE.Sprite(m);
      o.renderOrder = 10;
      o.scale.setScalar(0);
      o.visible = false;
      scene.add(o);
      return o;
    });
  }
  /** on(i): luống trống i vụ trước trồng đúng giống đang cầm. */
  update(n, on, now, dt, at) {
    const co = coThe() * 0.88;
    this.d.forEach((o, i) => {
      if (i >= n || !at[i]) {
        o.visible = false;
        return;
      }
      const k = (this.k[i] += ((on(i) ? 1 : 0) - this.k[i]) * Math.min(1, dt * 7));
      o.scale.setScalar(k * co);
      o.visible = k > 0.02;
      if (o.visible) o.position.set(at[i].x, 1.05 + Math.sin(now * 2 + i) * 0.03, at[i].z - 0.15);
    });
  }
}

/** Thẻ cây con héo: luống trống này nghèo đất, gieo giống đang cầm thì được ít. */
export class Ngheo extends Lap {
  constructor(scene, cap) {
    super(scene, cap, veNgheo);
  }
}

/** Thẻ báo giọt nước nổi ngay giữa luống đang khát. */
export class Thirst {
  constructor(scene, cap) {
    const m = theBao((g) => {
      const giot = () => {
        g.beginPath();
        g.moveTo(64, 25);
        g.bezierCurveTo(76, 42, 85, 53, 85, 65);
        g.arc(64, 65, 21, 0, Math.PI);
        g.bezierCurveTo(43, 53, 52, 42, 64, 25);
        g.closePath();
      };
      giot();
      g.fillStyle = '#3fa9dc';
      g.fill();
      g.save();
      giot();
      g.clip();
      g.beginPath();
      g.arc(58, 59, 23, -0.3, 2.1);
      g.lineWidth = 8;
      g.strokeStyle = '#2989bc';
      g.stroke();
      g.restore();
      giot();
      g.lineWidth = 2.8;
      g.lineJoin = 'round';
      g.strokeStyle = '#236e98';
      g.stroke();
      g.strokeStyle = '#eefaff';
      g.lineWidth = 5.2;
      g.lineCap = 'round';
      g.beginPath();
      g.arc(64, 64, 13, Math.PI * 0.86, Math.PI * 1.26);
      g.stroke();
      g.fillStyle = '#eefaff';
      g.beginPath();
      g.arc(56, 47, 2.6, 0, Math.PI * 2);
      g.fill();
    });
    this.k = new Float32Array(cap);
    this.d = Array.from({ length: cap }, () => {
      const o = new THREE.Sprite(m);
      o.renderOrder = 10;
      o.scale.setScalar(0);
      o.visible = false;
      scene.add(o);
      return o;
    });
  }
  /**
   * nguong: đất còn chừng này nước trở xuống thì tính là khát. Ở trại bạn dấu hiện sớm hơn, vì ai cũng chỉ ghé một lúc.
   */
  update(state, now, dt, busy, at, nguong = 0) {
    const co = coThe();
    this.d.forEach((o, i) => {
      const p = state.plots[i];
      if (!p || !at[i]) {
        o.visible = false;
        return;
      }
      const on = p.crop && p.g < 1 && p.wet <= nguong && !busy ? 1 : 0,
        k = (this.k[i] += (on - this.k[i]) * Math.min(1, dt * 7));
      o.scale.setScalar(k * co);
      o.visible = k > 0.02;
      if (!o.visible) return;
      o.position.set(at[i].x, 1.15 + Math.sin(now * 2.6 + i) * 0.04, at[i].z - 0.15);
    });
  }
}
