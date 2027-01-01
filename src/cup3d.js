// Bốn đồng hồ cát Cúp Nhà trong trại: ngọc rơi từ bầu trên xuống bầu dưới theo điểm của từng nhà, cờ của liên minh
// thắng tuần trước bay phía trên.
import * as THREE from '../vendor/three.min.js';
import { groundY } from './dat.js';
import { ITEMS, center } from './rules.js';
import { rng } from './num.js';
import { NHA, NHA4, laTuanTet } from './cup.js';

const SO = 54,
  CO = 0.75,
  X = (i) => -1.065 + i * 0.71,
  THU = ['Gryffindor', 'Hufflepuff', 'Ravenclaw', 'Slytherin'];
/** Bán kính lòng kính ở độ cao y, tính trong một đồng hồ cao từ 0,36 tới 1,37. */
const long = (y) => {
  const t = Math.abs(y - 0.865) / 0.505;
  return t < 0.05
    ? 0.032
    : 0.032 + 0.165 * Math.sin(Math.min(1, (t - 0.05) * 1.35) * Math.PI * 0.5) * (t > 0.86 ? 1 - (t - 0.86) * 1.6 : 1);
};
/** Chỗ nằm của từng viên, xếp từ đáy lên; day: đáy bầu. */
function xep(day, r) {
  const L = [];
  let y = day + 0.035;
  while (L.length < SO) {
    const R = Math.max(0.01, long(y) - 0.034),
      n = Math.max(1, Math.floor((R * R) / 0.0021));
    for (let i = 0; i < n && L.length < SO; i++) {
      const a = i * 2.4 + r() * 0.5,
        q = R * Math.sqrt((i + 0.4) / n);
      L.push([Math.cos(a) * q, y + r() * 0.022, Math.sin(a) * q]);
    }
    y += 0.052;
  }
  return L;
}

export class Cup3D {
  constructor(scene) {
    this.g = new THREE.Group();
    this.g.visible = false;
    scene.add(this.g);
    const r = rng(5);
    this.duoi = THU.map(() => xep(0.36, r));
    this.tren = THU.map(() => xep(0.9, r));
    this.n = [0, 0, 0, 0];
    this.den = [0, 0, 0, 0];
    this.roi = [];
    this.cho = 0;
    const g = new THREE.OctahedronGeometry(0.034);
    this.ngoc = new THREE.InstancedMesh(
      g,
      new THREE.MeshStandardMaterial({
        roughness: 0.18,
        metalness: 0.05,
        flatShading: true,
        emissive: '#ffffff',
        emissiveIntensity: 0,
      }),
      SO * 4,
    );
    this.ngoc.material.onBeforeCompile = (s) => {
      s.fragmentShader = s.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        'totalEmissiveRadiance *= vColor.rgb;',
      );
    };
    this.ngoc.frustumCulled = false;
    this.g.add(this.ngoc);
    const c = new THREE.Color();
    this.quay = [];
    THU.forEach((h, i) => {
      for (let k = 0; k < SO; k++) {
        this.ngoc.setColorAt(i * SO + k, c.set(NHA[h].ngoc).multiplyScalar(0.82 + r() * 0.4));
        this.quay.push([r() * 6.3, r() * 6.3, 0.85 + r() * 0.35]);
      }
    });
    const P = [];
    for (let i = 0; i <= 26; i++) {
      const y = 0.36 + (i / 26) * 1.01;
      P.push(new THREE.Vector2(long(y) + 0.008, y));
    }
    const kinh = new THREE.LatheGeometry(P, 22),
      m = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        vertexShader:
          'varying vec3 n, v; void main() { vec4 p = modelViewMatrix * vec4(position, 1.); n = normalize(normalMatrix * normal); v = normalize(-p.xyz); gl_Position = projectionMatrix * p; }',
        fragmentShader:
          'varying vec3 n, v; void main() { float f = 1. - abs(dot(normalize(n), normalize(v))), s = smoothstep(.93, .99, dot(normalize(n), normalize(vec3(-.45, .55, .7)))); gl_FragColor = vec4(mix(vec3(.72, .9, .93), vec3(1.), s), .1 + f * f * .55 + s * .75); }',
      });
    THU.forEach((h, i) => {
      const q = new THREE.Mesh(kinh, m);
      q.position.x = X(i);
      q.renderOrder = 2;
      this.g.add(q);
    });
    /* hai cờ đuôi nheo của liên minh thắng tuần trước */
    this.co = [-1, 1].map((s) => {
      const a = new THREE.PlaneGeometry(0.62, 0.36, 12, 3);
      a.translate(0.31, 0, 0);
      const o = a.attributes.position;
      for (let i = 0; i < o.count; i++) o.setY(i, o.getY(i) * (1 - o.getX(i) * 0.55));
      const u = {
        uT: { value: 0 },
        uMau: { value: new THREE.Color() },
        uS: { value: s },
        uSang: { value: 1 },
        uTet: { value: 0 },
      };
      const q = new THREE.Mesh(
        a,
        new THREE.ShaderMaterial({
          side: THREE.DoubleSide,
          uniforms: u,
          vertexShader:
            'uniform float uT, uS; varying vec2 vUv; varying float k; void main() { vUv = uv; vec3 p = position; k = sin(p.x * 9. - uT * 5. + uS) * p.x; p.z += k * .13; p.y -= p.x * p.x * .16; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }',
          fragmentShader:
            'uniform vec3 uMau; uniform float uSang, uTet; varying vec2 vUv; varying float k; void main() { float b = step(.42, abs(vUv.y - .5)) ; vec3 c = mix(uMau, vec3(.95, .78, .36), max(b, step(vUv.x, .06))); vec2 e = (vUv - vec2(.36, .5)) * vec2(1.72, 1.); float r = length(e), n = .15 + .12 * abs(cos(atan(e.y, e.x) * 2.5 + .8)); c = mix(c, mix(vec3(1., .8, .2), vec3(.78, .2, .12), step(r, .06)), uTet * step(r, n)); gl_FragColor = vec4(c * (.86 + k * .5) * uSang, 1.); }',
        }),
      );
      q.position.set(s * 1.42, 2.28, 0);
      q.scale.x = s;
      q.u = u;
      q.visible = false;
      this.g.add(q);
      return q;
    });
    const cot = new THREE.CylinderGeometry(0.022, 0.028, 0.95, 7),
      go = new THREE.MeshStandardMaterial({ color: '#7a4a28', roughness: 0.8 });
    this.cot = [-1, 1].map((s) => {
      const q = new THREE.Mesh(cot, go);
      q.position.set(s * 1.42, 2.05, 0);
      q.castShadow = true;
      q.visible = false;
      this.g.add(q);
      return q;
    });
    /* cờ Tết: tuần có mùng 1 thì cắm trên đồng hồ của nhà đang dẫn đầu */
    {
      const a = this.co[1],
        q = new THREE.Mesh(a.geometry, a.material.clone());
      q.u = q.material.uniforms;
      q.u.uMau.value.set('#c8321f');
      q.u.uTet.value = 1;
      q.u.uS.value = 2.4;
      q.position.set(0, 2.06, 0.02);
      q.scale.set(0.82, 0.95, 1);
      q.visible = false;
      this.tet = q;
      this.co.push(q);
      const c = new THREE.Mesh(cot, go);
      c.scale.set(0.8, 0.72, 0.8);
      c.position.set(0, 1.9, 0);
      c.visible = false;
      this.tetCot = c;
      this.g.add(q, c);
    }
    this.M = new THREE.Matrix4();
    this.Q = new THREE.Quaternion();
    this.E = new THREE.Euler();
    this.p = new THREE.Vector3();
    this.s = new THREE.Vector3();
    this.ve();
  }
  /** Đặt đúng chỗ giá gỗ đang đứng trong trại; chưa có giá thì ẩn. */
  dat(S, hien) {
    const o = S.do.find((q) => q.k === 'cupnha');
    this.g.visible = !!o && hien;
    if (!o) return;
    const [x, z] = center(ITEMS.cupnha, o);
    this.g.position.set(x, groundY(x, z), z);
    this.g.rotation.y = -(o.r * Math.PI) / 2;
    this.g.scale.setScalar(CO);
  }
  /** Điểm bốn nhà: nhà dẫn đầu đầy gần hết bầu dưới, các nhà khác theo tỉ lệ. ngay: đặt luôn, không cho rơi. */
  diem(tong, nhat, ngay, khoa, dau) {
    const max = Math.max(400, ...NHA4.map((h) => tong[h]));
    THU.forEach((h, i) => {
      const n = Math.round((SO - 4) * (tong[h] / max));
      this.den[i] = n;
      if (ngay || n < this.n[i]) this.n[i] = n;
    });
    const mai = laTuanTet(nhat?.khoa) ? 1 : 0;
    this.cot.forEach((cot, i) => {
      const q = this.co[i],
        h = nhat?.nha[i];
      q.visible = cot.visible = !!h;
      q.u.uTet.value = mai;
      if (h) q.u.uMau.value.set(NHA[h].mau);
    });
    const t = laTuanTet(khoa) ? THU.indexOf(dau) : -1;
    this.tet.visible = this.tetCot.visible = t >= 0;
    if (t >= 0) this.tet.position.x = this.tetCot.position.x = X(t);
    this.ve();
  }
  vien(i, k, p, xoay = 0) {
    const [a, b, s] = this.quay[i * SO + k];
    this.ngoc.setMatrixAt(
      i * SO + k,
      this.M.compose(
        this.p.set(X(i) + p[0], p[1], p[2]),
        this.Q.setFromEuler(this.E.set(a + xoay, b, 0)),
        this.s.setScalar(s),
      ),
    );
  }
  ve() {
    THU.forEach((h, i) => {
      for (let k = 0; k < SO; k++) this.vien(i, k, k < this.n[i] ? this.duoi[i][k] : this.tren[i][(SO - 1 - k) % SO]);
    });
    this.ngoc.instanceMatrix.needsUpdate = true;
    if (this.ngoc.instanceColor) this.ngoc.instanceColor.needsUpdate = true;
  }
  update(dt, now, night) {
    if (!this.g.visible) return;
    this.ngoc.material.emissiveIntensity = 0.06 + night * 0.62;
    this.co.forEach((q) => {
      q.u.uT.value = now;
      q.u.uSang.value = 1 - night * 0.45;
    });
    if ((this.cho -= dt) < 0) {
      this.cho = 0.11;
      const i = THU.findIndex((h, q) => this.n[q] < this.den[q]);
      if (i >= 0) {
        this.roi.push({ i, k: this.n[i], y: 0.93, v: 0 });
        this.n[i] += 1;
        this.keu?.();
      }
    }
    if (!this.roi.length) return;
    for (let q = this.roi.length - 1; q >= 0; q--) {
      const e = this.roi[q],
        p = this.duoi[e.i][e.k];
      e.v += dt * 2.6;
      e.y -= e.v * dt;
      const t = Math.min(1, Math.max(0, (0.86 - e.y) / Math.max(0.05, 0.86 - p[1])));
      if (e.y <= p[1]) {
        this.vien(e.i, e.k, p);
        this.roi.splice(q, 1);
      } else this.vien(e.i, e.k, [p[0] * t, e.y, p[2] * t], e.y * 12);
    }
    this.ngoc.instanceMatrix.needsUpdate = true;
  }
}
