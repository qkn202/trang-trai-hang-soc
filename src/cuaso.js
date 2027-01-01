// Ô kính chín cánh Bill lắp trên đầu hồi, và bóng rồng lướt qua sân lúc Charlie về.
import * as THREE from '../vendor/three.min.js';

/** Mỗi người nhà một cánh, xếp theo kim đồng hồ. */
const CANH9 = ['#e8463a', '#f0862e', '#f6c234', '#8cc63e', '#2fae74', '#2bb3c0', '#3a7fe0', '#7a55d6', '#d3479b'];
function veKinh() {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const g = c.getContext('2d'),
    P = Math.PI * 2;
  g.translate(256, 256);
  g.fillStyle = '#1b1310';
  g.fillRect(-256, -256, 512, 512);
  g.lineJoin = 'round';
  const to = (mau, tam) => {
    const r = g.createRadialGradient(...tam, 6, ...tam, 120);
    r.addColorStop(0, '#ffe9b8');
    r.addColorStop(0.16, mau);
    r.addColorStop(1, mau);
    g.fillStyle = r;
    g.fill();
    g.lineWidth = 9;
    g.strokeStyle = '#1b1310';
    g.stroke();
  };
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * P - P / 4,
      b = a + P / 18;
    g.beginPath();
    g.arc(0, 0, 236, a, b);
    g.arc(0, 0, 190, b, a, true);
    g.closePath();
    to(i % 2 ? '#f3dfae' : '#c9e6df', [Math.cos(a + P / 36) * 214, Math.sin(a + P / 36) * 214]);
  }
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * P - P / 4;
    g.save();
    g.rotate(a + P / 4);
    g.beginPath();
    g.moveTo(0, -58);
    g.bezierCurveTo(-74, -100, -62, -178, 0, -192);
    g.bezierCurveTo(62, -178, 74, -100, 0, -58);
    g.closePath();
    to(CANH9[i], [0, -132]);
    g.beginPath();
    g.moveTo(0, -66);
    g.lineTo(0, -150);
    g.lineWidth = 4;
    g.stroke();
    g.restore();
  }
  g.beginPath();
  g.arc(0, 0, 56, 0, P);
  to('#ffcf4a', [-8, -10]);
  g.beginPath();
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * P - P / 4;
    g.moveTo(Math.cos(a) * 20, Math.sin(a) * 20);
    g.lineTo(Math.cos(a) * 54, Math.sin(a) * 54);
  }
  g.arc(0, 0, 20, 0, P);
  g.lineWidth = 5;
  g.stroke();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
export class CuaKinh {
  /** nha: nhóm của ngôi nhà; ô kính nằm trong hệ tọa độ của nhà nên lớn nhỏ theo nhà. */
  constructor(nha) {
    this.g = new THREE.Group();
    this.g.position.set(-0.19, 6.86, 1.27);
    this.g.rotation.y = 0.06;
    this.g.visible = false;
    nha.add(this.g);
    const R = 0.5;
    this.u = { map: { value: veKinh() }, uDem: { value: 0 }, uT: { value: 0 } };
    const k = new THREE.Mesh(
      new THREE.CircleGeometry(R, 40),
      new THREE.ShaderMaterial({
        uniforms: this.u,
        vertexShader:
          'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
        fragmentShader:
          'uniform sampler2D map; uniform float uDem, uT; varying vec2 vUv; void main() { vec3 c = texture2D(map, vUv).rgb; float s = smoothstep(.06, .0, abs(fract((vUv.x + vUv.y) * .5 - uT * .07) - .5)) * .35; gl_FragColor = vec4(c * (.98 + uDem * .3) + s * c * (1. - uDem * .6), 1.); \n#include <colorspace_fragment>\n }',
      }),
    );
    k.position.z = 0.03;
    const v = new THREE.Mesh(
      new THREE.TorusGeometry(R + 0.02, 0.045, 12, 48),
      new THREE.MeshStandardMaterial({ color: '#8a5230', roughness: 0.65 }),
    );
    v.position.z = 0.03;
    v.castShadow = true;
    const w = new THREE.Mesh(
      new THREE.TorusGeometry(R - 0.012, 0.014, 10, 48),
      new THREE.MeshStandardMaterial({ color: '#e6b856', roughness: 0.22, metalness: 0.9 }),
    );
    w.position.z = 0.055;
    this.g.add(k, v, w);
    /* chín dải sáng màu tỏa xuống sân lúc trời tối */
    const n = 36,
      L = 7.5,
      p = [],
      c = [],
      a = [],
      ix = [],
      m = new THREE.Color();
    for (let i = 0; i <= n; i++) {
      const t = (i / n) * Math.PI * 2,
        q = m.set(CANH9[Math.floor(((i % n) / n) * 9)]);
      for (const [r, z, o] of [
        [R * 0.92, 0.05, 1],
        [R * 5.2, L, 0],
      ]) {
        p.push(Math.sin(t) * r, Math.cos(t) * r, z);
        c.push(q.r, q.g, q.b);
        a.push(o);
      }
      if (i < n) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    }
    const b = new THREE.BufferGeometry();
    b.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    b.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
    b.setAttribute('aO', new THREE.Float32BufferAttribute(a, 1));
    b.setIndex(ix);
    b.computeVertexNormals();
    this.tia = new THREE.Mesh(
      b,
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        uniforms: this.u,
        vertexShader:
          'attribute vec3 color; attribute float aO; varying vec3 vC; varying float vO, vM; void main() { vC = color; vO = aO; vec4 q = modelViewMatrix * vec4(position, 1.); vM = abs(dot(normalize(normalMatrix * normal), normalize(-q.xyz))); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
        fragmentShader:
          'uniform float uDem; varying vec3 vC; varying float vO, vM; void main() { gl_FragColor = vec4(vC * vO * vO * uDem * smoothstep(.02, .75, vM) * .46, 1.); }',
      }),
    );
    this.tia.rotation.x = 0.72;
    this.tia.renderOrder = 4;
    this.tia.frustumCulled = false;
    this.g.add(this.tia);
    this.hien = 1;
  }
  bat(on, dien) {
    this.g.visible = on;
    this.hien = on && dien ? 0 : 1;
  }
  update(dt, now, night) {
    if (!this.g.visible) return;
    this.hien = Math.min(1, this.hien + dt / 0.9);
    const k = this.hien;
    this.g.scale.setScalar(Math.max(0.01, 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2));
    this.g.rotation.z = (1 - k) * -2.6;
    this.u.uT.value = now;
    this.u.uDem.value = night;
    this.tia.visible = night > 0.03;
  }
}

/** Bóng một con rồng lớn lướt chéo qua sân. */
export class BongRong {
  constructor(scene) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const g = c.getContext('2d');
    g.filter = 'none';
    g.fillStyle = '#000';
    g.translate(256, 256);
    g.beginPath();
    g.ellipse(0, 6, 26, 92, 0, 0, 7);
    g.fill();
    g.beginPath();
    g.moveTo(-15, -70);
    g.quadraticCurveTo(-10, -130, -20, -160);
    g.lineTo(-30, -186);
    g.lineTo(-13, -176);
    g.lineTo(0, -206);
    g.lineTo(13, -176);
    g.lineTo(30, -186);
    g.lineTo(20, -160);
    g.quadraticCurveTo(10, -130, 15, -70);
    g.fill();
    g.beginPath();
    g.moveTo(-18, 80);
    g.quadraticCurveTo(-6, 160, 26, 200);
    g.quadraticCurveTo(40, 216, 60, 210);
    g.lineTo(46, 238);
    g.lineTo(20, 224);
    g.quadraticCurveTo(0, 190, 18, 80);
    g.fill();
    for (const s of [-1, 1]) {
      g.beginPath();
      g.moveTo(s * 14, -52);
      g.quadraticCurveTo(s * 90, -140, s * 170, -112);
      g.lineTo(s * 248, -20);
      g.quadraticCurveTo(s * 200, -26, s * 190, 30);
      g.quadraticCurveTo(s * 150, 0, s * 128, 54);
      g.quadraticCurveTo(s * 96, 14, s * 70, 62);
      g.quadraticCurveTo(s * 44, 30, s * 16, 40);
      g.fill();
    }
    const t = new THREE.CanvasTexture(c);
    this.u = { map: { value: t }, uK: { value: 0 } };
    this.m = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
      new THREE.ShaderMaterial({
        transparent: true,
        depthTest: false,
        depthWrite: false,
        uniforms: this.u,
        vertexShader:
          'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
        fragmentShader:
          'uniform sampler2D map; uniform float uK; varying vec2 vUv; void main() { float a = 0.; for (int i = -2; i < 3; i++) for (int j = -2; j < 3; j++) a += texture2D(map, vUv + vec2(float(i), float(j)) * .006).a; gl_FragColor = vec4(.05, .07, .16, a / 25. * uK); }',
      }),
    );
    this.m.renderOrder = 50;
    this.m.visible = false;
    scene.add(this.m);
    this.t = 9;
  }
  bay(x0, z0, x1, z1, sec = 2.6) {
    Object.assign(this, { x0, z0, x1, z1, sec, t: 0 });
    this.m.rotation.y = Math.atan2(-(x1 - x0), -(z1 - z0));
  }
  update(dt) {
    this.t += dt;
    const k = this.t / (this.sec ?? 1);
    this.m.visible = k < 1;
    if (!this.m.visible) return;
    this.m.position.set(this.x0 + (this.x1 - this.x0) * k, 0.4, this.z0 + (this.z1 - this.z0) * k);
    const v = 1 + Math.sin(this.t * 7) * 0.13;
    this.m.scale.set(11 * v, 1, 11);
    this.u.uK.value = 0.44 * Math.min(1, k * 6, (1 - k) * 6);
  }
}
