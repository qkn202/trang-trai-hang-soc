// Trời đêm phía sau đồi: chỉ hiện khi máy quay ngẩng lên xem pháo hoa. Một tấm nền tô chuyển màu có trăng, dải ngân hà
// và sao nhấp nháy.
import * as THREE from '../vendor/three.min.js';

export class TroiDem {
  constructor(scene) {
    this.m = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      fog: false,
      uniforms: { uT: { value: 0 }, uK: { value: 0 }, uTi: { value: 1 } },
      vertexShader:
        'varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `varying vec2 vU; uniform float uT, uK, uTi;
        float bam(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float on(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(bam(i), bam(i + vec2(1, 0)), f.x), mix(bam(i + vec2(0, 1)), bam(i + 1.), f.x), f.y); }
        float may(vec2 p) { return on(p) * .5 + on(p * 2.1 + 3.) * .3 + on(p * 4.3 + 7.) * .2; }
        float sao(vec2 p, float day, float lon) { vec2 i = floor(p), f = fract(p) - .5; float r = bam(i); if (r < day) return 0.; vec2 o = vec2(bam(i + 5.), bam(i + 9.)) * .6 - .3; float d = length(f - o), nh = .72 + .28 * sin(uT * (1.4 + r * 3.) + r * 60.); return smoothstep(lon * (.5 + r * .5), 0., d) * nh; }
        void main() { vec2 p = vec2(vU.x * uTi, vU.y); float y = vU.y;
          vec3 c = mix(vec3(.115, .185, .36), vec3(.035, .055, .165), smoothstep(.0, .5, y)); c = mix(c, vec3(.012, .018, .075), smoothstep(.45, 1., y)); c += vec3(.16, .09, .10) * smoothstep(.24, .0, y);
          float day = smoothstep(.32, .0, abs(y - .52 - (vU.x - .5) * .55 + (may(p * 3.) - .5) * .22)); c += vec3(.10, .085, .17) * day * (.45 + may(p * 9.) * .9);
          c += vec3(.95, .95, 1.) * (sao(p * 26., .80, .055) * .9 + sao(p * 52. + 11., .80 - day * .16, .06) * .5 + sao(p * 11. + 4., .90, .05) * 1.1);
          vec2 t = p - vec2(uTi * .5 + (uTi < 1.2 ? .098 : .38), uTi < 1.2 ? .545 : .50); float d = length(t); float tr = smoothstep(.0365, .0345, d), khuyet = smoothstep(.034, .031, length(t - vec2(.0145, .009))); c += vec3(1., .93, .74) * (tr * (1. - khuyet) * 1.05 + exp(-d * 13.) * .24);
          float mm = smoothstep(.5, .82, may(vec2(p.x * 2.2 + uT * .006, y * 7.))) * smoothstep(.62, .12, y); c = mix(c, vec3(.13, .17, .31), mm * .5); gl_FragColor = vec4(c, uK); }`,
    });
    this.o = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.m);
    this.o.renderOrder = -50;
    this.o.visible = false;
    this.o.frustumCulled = false;
    scene.add(this.o);
  }
  /** k: 0 là đang nhìn xuống trại, 1 là đã ngẩng lên. Tấm nền luôn đứng thẳng sau lưng đồi, vừa kín khung nhìn. */
  update(dt, k, cam, chan = -3) {
    this.m.uniforms.uT.value += dt;
    this.m.uniforms.uK.value = k;
    this.o.visible = k > 0.01;
    if (!this.o.visible) return;
    const xa = 105,
      cao = 2 * Math.tan((cam.fov * Math.PI) / 360) * (xa + 30) * 1.15,
      rong = cao * Math.max(1, cam.aspect) * 1.1;
    this.o.scale.set(rong, cao, 1);
    this.m.uniforms.uTi.value = rong / cao;
    this.o.position.set(cam.position.x, chan + cao / 2, cam.position.z - xa);
  }
}
