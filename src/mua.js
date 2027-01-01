// Cơn mưa gọi bằng đũa: mấy đám mây vẽ tay bay tới, mưa rơi đúng trên ruộng, nét đẹp thì có cầu vồng.
import * as THREE from '../vendor/three.min.js';
import { Sprite } from './painted.js';
import { clamp, smooth } from './kit.js';

const M = new THREE.Matrix4(),
  P = new THREE.Vector3(),
  Q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0.23, 0.16, 'YXZ')),
  Q0 = new THREE.Quaternion(),
  S = new THREE.Vector3(),
  C = new THREE.Color();
export class Mua {
  constructor(scene) {
    this.t = 99;
    this.may = [0, 1, 2, 3, 4].map((i) => {
      const s = new Sprite(scene, 'may', { h: 1.5 + (i % 3) * 0.35, foot: [0.5, 0.5], bong: false });
      s.visible = false;
      s.cast.castShadow = false;
      return s;
    });
    const pha = {
      transparent: true,
      depthWrite: false,
      blending: THREE.CustomBlending,
      blendSrc: THREE.SrcAlphaFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      blendSrcAlpha: THREE.ZeroFactor,
      blendDstAlpha: THREE.OneFactor,
    };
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
    this.n = 110;
    this.m = new THREE.InstancedMesh(
      vach,
      new THREE.MeshBasicMaterial({
        ...pha,
        vertexColors: true,
        opacity: 0.55,
        side: THREE.DoubleSide,
        fog: false,
        toneMapped: false,
      }),
      this.n,
    );
    this.m.frustumCulled = false;
    this.m.visible = false;
    this.m.renderOrder = 5;
    this.m.setColorAt(0, C.set('#fff'));
    scene.add(this.m);
    this.p = Array.from({ length: this.n }, () => [Math.random(), Math.random(), Math.random()]);
    const gT = new THREE.PlaneGeometry(2, 2);
    gT.rotateX(-Math.PI / 2);
    this.aT = new THREE.InstancedBufferAttribute(new Float32Array(40), 1);
    gT.setAttribute('aTia', this.aT);
    this.tia = new THREE.InstancedMesh(
      gT,
      new THREE.ShaderMaterial({
        ...pha,
        fog: false,
        toneMapped: false,
        vertexShader:
          'attribute float aTia; varying vec2 vUv; varying float vT; void main() { vUv = uv * 2. - 1.; vT = aTia; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }',
        fragmentShader:
          'varying vec2 vUv; varying float vT; void main() { float r = length(vUv), R = .26 + .72 * vT, a = ((1. - smoothstep(.05, .14, abs(r - R))) * (1. - vT) + (1. - smoothstep(.0, .24, r)) * (1. - smoothstep(.0, .42, vT)) * .75) * .68; if (a < .01) discard; gl_FragColor = vec4(.9, .97, 1., min(1., a)); }',
      }),
      40,
    );
    this.tia.frustumCulled = false;
    this.tia.visible = false;
    this.tia.renderOrder = 3;
    this.tia.setColorAt(0, C.set('#fff'));
    scene.add(this.tia);
    this.pT = Array.from({ length: 40 }, () => ({ t: 9, x: 0, z: 0 }));
    this.iT = 0;
    this.vong = new THREE.Mesh(
      new THREE.RingGeometry(7.2, 9.4, 72, 1, 0, Math.PI),
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        uniforms: { k: { value: 0 } },
        vertexShader:
          'varying vec3 p; void main() { p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
        fragmentShader:
          'varying vec3 p; uniform float k; void main() { float t = (length(p.xy) - 7.2)/2.2; vec3 c = .5 + .5*cos(6.2832*(vec3(0., .33, .67) - (1. - t)*.82)); float a = smoothstep(0., .18, t)*smoothstep(1., .82, t)*smoothstep(0., 2.4, p.y); gl_FragColor = vec4(mix(c, vec3(1.), .25), a*k*.55); }',
      }),
    );
    this.vong.scale.setScalar(0.62);
    this.vong.rotation.y = 0.23;
    this.vong.visible = false;
    scene.add(this.vong);
  }
  /** tam: tâm và nửa bề rộng vùng ruộng. */
  start(tam, dep) {
    this.t = 0;
    this.tam = tam;
    this.dep = dep;
    this.vong.position.set(tam.x + 0.2, -0.3, tam.z - tam.d - 2.2);
    this.may.forEach((s, i) => {
      s.goal = [tam.x + (i / 4 - 0.5) * tam.w * 1.7, tam.z + (((i * 7) % 5) / 4 - 0.5) * tam.d * 1.3];
    });
  }
  get on() {
    return this.t < 11;
  }
  update(dt, now, sun) {
    if (!this.on) {
      if (this.m.visible || this.tia.visible) {
        this.m.visible = this.tia.visible = this.vong.visible = false;
        this.may.forEach((s) => {
          s.visible = false;
        });
      }
      return;
    }
    this.t += dt;
    const t = this.t,
      T = this.tam,
      den = smooth(0, 1.5, t),
      di = smooth(6.2, 8.2, t);
    this.may.forEach((s, i) => {
      const k = clamp(den * 1.4 - i * 0.08) * (1 - di);
      s.visible = k > 0.01;
      if (!s.visible) return;
      s.grow(0.35 + 0.65 * k);
      s.u.uSquash.value = 1 + Math.sin(now * 2.6 + i) * 0.025;
      s.place(
        s.goal[0] - (1 - den) * 6 + di * 5,
        4.4 + Math.sin(now * 1.1 + i * 2) * 0.12 + (i % 2) * 0.45,
        s.goal[1],
        sun,
      );
      s.cast.visible = false;
    });
    const nhe =
        globalThis.trai?.nhip?.bac?.net < 1.3 || globalThis.document?.documentElement?.classList?.contains('itDong'),
      so = nhe ? 55 : this.n,
      capT = nhe ? 20 : 40;
    const r = smooth(1.1, 1.8, t) * (1 - smooth(6, 6.9, t));
    this.m.visible = r > 0.02;
    if (this.m.visible) {
      for (let i = 0; i < so; i++) {
        const q = this.p[i],
          x0 = T.x + (q[0] - 0.5) * T.w * 2.1,
          z0 = T.z + (((i * 37) % 101) / 100 - 0.5) * T.d * 2.1,
          hien = i / so < r;
        q[1] -= dt * (5.2 + q[2] * 1.4);
        if (q[1] < 0) {
          if (hien) {
            const o = this.pT[(this.iT = (this.iT + 1) % capT)];
            o.t = 0;
            o.x = x0;
            o.z = z0;
          }
          q[1] += 1;
          q[0] = Math.random();
          q[2] = Math.random();
        }
        const h = q[1] * 3.55,
          dh = -h * 0.161;
        S.set(hien ? 0.044 : 0, hien ? 0.55 + q[2] * 0.25 : 0, hien ? 0.044 : 0);
        M.compose(P.set(x0 + dh * 0.974, 0.22 + h, z0 - dh * 0.228), Q, S);
        this.m.setMatrixAt(i, M);
      }
      this.m.count = so;
      this.m.instanceMatrix.needsUpdate = true;
    }
    let nT = 0;
    for (let i = 0; i < capT; i++) {
      const a = this.pT[i];
      if (a.t >= 0.25) continue;
      a.t += dt;
      if (a.t >= 0.25) continue;
      M.compose(P.set(a.x, 0.18, a.z), Q0, S.setScalar(0.24));
      this.aT.setX(nT, a.t / 0.25);
      this.tia.setMatrixAt(nT++, M);
    }
    this.tia.count = nT;
    this.tia.visible = nT > 0;
    if (nT) {
      this.tia.instanceMatrix.needsUpdate = true;
      this.aT.needsUpdate = true;
    }
    const v = this.dep ? smooth(4.6, 6.4, t) * (1 - smooth(9.4, 10.9, t)) : 0;
    this.vong.visible = v > 0.01;
    this.vong.material.uniforms.k.value = v;
  }
  get mua() {
    return this.t > 1.2 && this.t < 6.6;
  }
}
