// Đèn trời: đèn giấy buộc chùm mận bay, thả lên trời đêm. Đặt theo khung nhìn nên luôn nằm trong hình ở mọi cỡ màn.
import * as THREE from '../vendor/three.min.js';

function veDen() {
  const c = document.createElement('canvas');
  c.width = 192;
  c.height = 320;
  const g = c.getContext('2d'),
    x = 96;
  let q = g.createRadialGradient(x, 206, 10, x, 206, 96);
  q.addColorStop(0, 'rgba(255,176,72,.62)');
  q.addColorStop(0.55, 'rgba(255,140,48,.2)');
  q.addColorStop(1, 'rgba(255,120,40,0)');
  g.fillStyle = q;
  g.fillRect(0, 100, 192, 220);
  /* thân đèn giấy, sáng nhất ở gần lửa */
  g.beginPath();
  g.moveTo(x - 26, 252);
  g.bezierCurveTo(x - 58, 226, x - 56, 168, x - 24, 152);
  g.lineTo(x + 24, 152);
  g.bezierCurveTo(x + 56, 168, x + 58, 226, x + 26, 252);
  g.closePath();
  q = g.createRadialGradient(x, 236, 6, x, 206, 66);
  q.addColorStop(0, '#fff6c8');
  q.addColorStop(0.35, '#ffd27a');
  q.addColorStop(0.8, '#ff9f45');
  q.addColorStop(1, '#e2742c');
  g.fillStyle = q;
  g.fill();
  g.strokeStyle = 'rgba(150,72,24,.5)';
  g.lineWidth = 2.4;
  for (const k of [-0.9, -0.42, 0.42, 0.9]) {
    g.beginPath();
    g.moveTo(x + k * 25, 252);
    g.quadraticCurveTo(x + k * 58, 202, x + k * 23, 152);
    g.stroke();
  }
  g.beginPath();
  g.moveTo(x, 252);
  g.lineTo(x, 152);
  g.stroke();
  g.fillStyle = '#8a4f24';
  g.beginPath();
  g.ellipse(x, 253, 27, 5, 0, 0, 7);
  g.fill();
  g.beginPath();
  g.ellipse(x, 151, 24, 4, 0, 0, 7);
  g.fill();
  /* chùm mận kéo lên */
  const M = [
    [-34, 82],
    [34, 78],
    [-14, 54],
    [16, 50],
    [0, 92],
  ];
  g.strokeStyle = '#7f9a4a';
  g.lineWidth = 2.5;
  for (const [a, b] of M) {
    g.beginPath();
    g.moveTo(x, 150);
    g.quadraticCurveTo(x + a * 0.3, b + 50, x + a, b + 14);
    g.stroke();
  }
  for (const [a, b] of M) {
    q = g.createRadialGradient(x + a - 5, b - 4, 2, x + a, b, 19);
    q.addColorStop(0, '#ffd08a');
    q.addColorStop(0.5, '#f58f2e');
    q.addColorStop(1, '#b8501c');
    g.fillStyle = q;
    g.beginPath();
    g.moveTo(x + a, b - 28);
    g.bezierCurveTo(x + a + 5, b - 17, x + a + 18, b - 12, x + a + 17, b + 2);
    g.bezierCurveTo(x + a + 15, b + 14, x + a + 5, b + 17, x + a, b + 17);
    g.bezierCurveTo(x + a - 5, b + 17, x + a - 15, b + 14, x + a - 17, b + 2);
    g.bezierCurveTo(x + a - 18, b - 12, x + a - 5, b - 17, x + a, b - 28);
    g.fill();
    g.fillStyle = '#5d8a3a';
    for (const s of [-1, 1]) {
      g.beginPath();
      g.ellipse(x + a + s * 8, b + 18, 9, 3.4, s * 0.5, 0, 7);
      g.fill();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
const N = 64;
export class DenTroi {
  constructor(scene) {
    this.scene = scene;
    this.i = 0;
    this.L = Array.from({ length: N }, () => ({ t: 99, dai: 1 }));
  }
  dung() {
    const g = new THREE.InstancedBufferGeometry(),
      p = new THREE.PlaneGeometry(1, 1);
    g.index = p.index;
    g.setAttribute('position', p.attributes.position);
    g.setAttribute('uv', p.attributes.uv);
    g.instanceCount = N;
    this.a = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4);
    this.b = new THREE.InstancedBufferAttribute(new Float32Array(N * 2), 2);
    g.setAttribute('aDat', this.a);
    g.setAttribute('aSang', this.b);
    this.m = new THREE.Mesh(
      g,
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { map: { value: veDen() } },
        vertexShader:
          'attribute vec4 aDat; attribute vec2 aSang; varying vec2 vUv; varying vec2 vS; void main() { vUv = uv; vS = aSang; float k = 1. / projectionMatrix[1][1], d = aDat.z, r = sin(aSang.y) * .1; vec2 p = position.xy * vec2(.6, 1.) * aDat.w; p = vec2(p.x * cos(r) - p.y * sin(r), p.x * sin(r) + p.y * cos(r)); gl_Position = projectionMatrix * vec4(aDat.x * d / projectionMatrix[0][0] + p.x, aDat.y * d * k + p.y, -d, 1.); }',
        fragmentShader:
          'uniform sampler2D map; varying vec2 vUv; varying vec2 vS; void main() { vec4 c = texture2D(map, vUv); gl_FragColor = vec4(c.rgb * (.86 + .14 * sin(vS.y * 5.)), c.a * vS.x); if (gl_FragColor.a < .01) discard;\n#include <colorspace_fragment>\n}',
      }),
    );
    this.m.frustumCulled = false;
    this.m.renderOrder = 7;
    this.scene.add(this.m);
  }
  /** Thả một đèn: u, w vị trí trên màn (-1 tới 1), xa là khoảng cách tới máy quay, co cỡ đèn. */
  tha(u, w, { xa = 46, co = 2.3, len = 0.17, dai = 11 } = {}) {
    if (!this.m) this.dung();
    this.i = (this.i + 1) % N;
    this.L[this.i] = { t: 0, u, w, xa, co, len, dai, pha: Math.random() * 6.3 };
  }
  /** Cả bầu trời đèn, thả dần trong vài giây; đèn gần to và nhanh, đèn xa nhỏ và chậm. */
  tatCa(n = 44) {
    const dung = innerHeight > innerWidth,
      L = Array.from({ length: n }, (_, i) => i).sort(() => Math.random() - 0.5);
    L.forEach((i, s) => {
      const u = (i * 0.7549 + 0.13) % 1,
        g = (i * 0.5698 + 0.37) % 1,
        xa = 30 + g * g * 62;
      this.tha((u * 2 - 1) * 1.02, -0.3 - g * 0.12 - Math.random() * 0.08, {
        xa,
        co: (2.35 - g * 0.35) * (dung ? 1 : 1.35),
        len: 0.21 - g * 0.115 + Math.random() * 0.02,
        dai: 15,
      });
      this.L[this.i].t = -(s / n) * 5.2 - Math.random() * 0.3;
    });
  }
  update(dt) {
    if (!this.m) return;
    let co = false;
    this.L.forEach((q, i) => {
      if (q.t >= q.dai) {
        this.b.setXY(i, 0, 0);
        this.a.setXYZW(i, 0, 0, 30, 0);
        return;
      }
      co = true;
      q.t += dt;
      const t = Math.max(0, q.t),
        r = Math.min(1, t / 0.9),
        v = q.w + q.len * (t - 0.9 * (1 - Math.exp(-t / 0.9)));
      this.a.setXYZW(i, q.u + Math.sin(t * 0.55 + q.pha) * 0.035, v, q.xa, q.t < 0 ? 0 : q.co * (0.5 + r * 0.5));
      this.b.setXY(i, q.t < 0 ? 0 : r * Math.min(1, (q.dai - q.t) / 1.6), t * 1.3 + q.pha);
    });
    this.m.visible = co;
    this.a.needsUpdate = this.b.needsUpdate = true;
  }
}
