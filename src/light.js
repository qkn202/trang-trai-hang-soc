// Một mặt trời duy nhất cho cả cảnh: giờ trong ngày, mùa và thời tiết chỉ đổi màu và góc chiếu.
import * as THREE from '../vendor/three.min.js';
import { U, lerp, clamp, smooth } from './kit.js';

const c = (h) => new THREE.Color(h);
const PH = {
  dawn: { sun: c('#ffbf8c'), i: 2.3, up: c('#ffd9c2'), down: c('#7d6c52'), h: 1.5, fog: c('#f4cfb0'), n: 0.12 },
  day: { sun: c('#fff0cf'), i: 3.5, up: c('#cfe6ff'), down: c('#8f9a5c'), h: 1.85, fog: c('#d9e8d4'), n: 0 },
  dusk: { sun: c('#ffb552'), i: 5.15, up: c('#b2c3dd'), down: c('#79869d'), h: 2.28, fog: c('#f39c96'), n: 0.36 },
  night: { sun: c('#a9c4ff'), i: 1.9, up: c('#7090d2'), down: c('#3f4d6c'), h: 2.4, fog: c('#24365f'), n: 1 },
};
const KEYS = [
  [0, 'dawn'],
  [0.1, 'day'],
  [0.58, 'day'],
  [0.71, 'dusk'],
  [0.8, 'night'],
  [0.95, 'night'],
  [1.001, 'dawn'],
];
/* lá, cỏ, thông, hoa theo mùa: xuân, hạ, thu, đông */
const TINT = [
  ['#9cc65c', '#a0c262', '#5a9a4c', '#ffc6d8'],
  ['#6aa544', '#9dba58', '#4f9142', '#86b148'],
  ['#dd8a3a', '#adae68', '#4c7852', '#efb648'],
  ['#7d9468', '#a9aa86', '#3f6a55', '#b89a86'], // mùa đông cây rụng lá chỉ còn cành (vuon.js canhTro), lá còn lại là bụi thường xanh
].map((a) => a.map(c));
const CHIEU = ['#a3b048', '#b8bd52', '#6a9048', '#ecaa62'].map(c);
const DONG = { nang: c('#ffe2b4'), troi: c('#a6c6ff'), dat: c('#8c98b8'), suong: c('#d3e0f2') };
const MUA = { nang: c('#c2d3df'), troi: c('#b4c7d6'), dat: c('#6f7f8c'), suong: c('#9cb0be') },
  xm = c('#fff');
export const nightAt = (t) => {
  let a = KEYS[0],
    b = KEYS[1];
  for (let i = 1; i < KEYS.length; i++)
    if (t < KEYS[i][0]) {
      a = KEYS[i - 1];
      b = KEYS[i];
      break;
    }
  return lerp(PH[a[1]].n, PH[b[1]].n, smooth(a[0], b[0], t));
};

export class Light {
  constructor(scene, quality) {
    this.scene = scene;
    const f = (scene.fog = new THREE.Fog('#cfe4dc', 50, 125));
    let fn = 50,
      ff = 125;
    Object.defineProperties(f, {
      near: {
        get: () => fn - U.uMua.value * 5.5 - clamp(U.uChieu.value / 0.42) * 4.5,
        set: (v) => {
          fn = v;
        },
      },
      far: {
        get: () => lerp(lerp(ff, fn + 11.5, clamp(U.uChieu.value / 0.42)), fn + 25.5, U.uMua.value),
        set: (v) => {
          ff = v;
        },
      },
    });
    scene.background = c('#cfe4dc');
    this.hemi = new THREE.HemisphereLight('#fff', '#888', 1.8);
    scene.add(this.hemi);
    const s = (this.sun = new THREE.DirectionalLight('#fff', 3));
    s.castShadow = true;
    s.shadow.mapSize.setScalar(quality);
    Object.assign(s.shadow.camera, { left: -14.5, right: 14.5, top: 15, bottom: -15, near: 4, far: 62 });
    s.shadow.bias = -0.0006;
    s.shadow.normalBias = 0.035;
    s.shadow.radius = 1.7; /* nhoè hơn nữa thì bóng người, vốn mảnh, tan mất */
    s.target.position.set(0, 0, -1.6);
    scene.add(s, s.target);
    this.tint = TINT[1].map((x) => x.clone());
    this.grey = 0;
    this.envScale = 1;
    this.a = { sun: c('#fff'), up: c('#fff'), down: c('#fff'), fog: c('#fff') };
  }
  /** Tạo bản đồ phản chiếu trời-đồng cỏ-nắng nhẹ bằng thủ tục (không tải HDR rời, mở tức thì). */
  initEnv(gl) {
    if (this.envRT) return;
    const pmrem = new THREE.PMREMGenerator(gl);
    pmrem.compileEquirectangularShader();
    const es = new THREE.Scene();
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(20, 32, 16),
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        vertexShader:
          'varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
        fragmentShader: `varying vec3 vDir; void main(){
          vec3 d = normalize(vDir); float y = d.y;
          vec3 sky = mix(vec3(0.92, 0.78, 0.56), vec3(0.22, 0.50, 0.92), smoothstep(0.0, 0.65, max(y, 0.0)));
          vec3 gnd = mix(vec3(0.18, 0.22, 0.12), vec3(0.08, 0.10, 0.06), smoothstep(0.0, 0.65, max(-y, 0.0)));
          vec3 col = mix(gnd, sky, smoothstep(-0.08, 0.08, y));
          vec3 sunD = normalize(vec3(0.55, 0.62, 0.56));
          float sd = max(dot(d, sunD), 0.0);
          col += vec3(1.0, 0.90, 0.64) * (pow(sd, 48.0) * 3.0 + pow(sd, 10.0) * 0.42);
          vec3 bounceD = normalize(vec3(-0.6, -0.15, 0.7));
          col += vec3(0.96, 0.72, 0.36) * pow(max(dot(d, bounceD), 0.0), 5.0) * 0.35;
          vec3 fillD = normalize(vec3(-0.7, 0.45, -0.5));
          col += vec3(0.45, 0.68, 1.0) * pow(max(dot(d, fillD), 0.0), 4.0) * 0.24;
          gl_FragColor = vec4(col, 1.0);
        }`,
      }),
    );
    es.add(dome);
    this.envRT = pmrem.fromScene(es, 0.035);
    this.scene.environment = this.envRT.texture;
    dome.geometry.dispose();
    dome.material.dispose();
    pmrem.dispose();
    this.scene.environmentIntensity = 0.72 * this.envScale;
  }
  update(dt, t, season, weather, instant) {
    let a = KEYS[0],
      b = KEYS[1];
    for (let i = 1; i < KEYS.length; i++)
      if (t < KEYS[i][0]) {
        a = KEYS[i - 1];
        b = KEYS[i];
        break;
      }
    const A = PH[a[1]],
      B = PH[b[1]],
      k = smooth(a[0], b[0], t),
      o = this.a;
    for (const n of ['sun', 'up', 'down', 'fog']) o[n].copy(A[n]).lerp(B[n], k);
    const night = (this.night = lerp(A.n, B.n, k)),
      rate = instant ? 1 : 1 - Math.exp(-dt * 1.3);
    this.grey += ((weather === 'mua' ? 1 : weather === 'tuyet' ? 0.55 : 0) - this.grey) * rate;
    U.uMua.value += ((weather === 'mua' ? 1 : 0) - U.uMua.value) * rate;
    const g = this.grey,
      m = U.uMua.value,
      lD = lerp(1, 0.25, night),
      dull = c('#93a7b0').multiplyScalar(lD);
    o.fog.lerp(dull, g * 0.6).lerp(xm.copy(MUA.suong).multiplyScalar(lD), m * 0.75);
    o.up.lerp(dull, g * 0.35).lerp(xm.copy(MUA.troi).multiplyScalar(lD), m * 0.78);
    o.down.lerp(xm.copy(MUA.dat).multiplyScalar(lD), m * 0.65);
    o.sun.lerp(c('#cfdbe2'), g * 0.5 * (1 - night)).lerp(MUA.nang, m * 0.6 * (1 - night));
    const swap = 1 - 0.8 * Math.max(1 - Math.abs(t - 0.79) / 0.035, 1 - Math.abs(t - 0.975) / 0.022, 0);
    const hasEnv = this.scene.environment ? 1 : 0;
    this.sun.color.copy(o.sun);
    this.sun.intensity = lerp(A.i, B.i, k) * (1 - g * 0.55 - m * 0.18) * clamp(swap);
    this.hemi.color.copy(o.up);
    this.hemi.groundColor.copy(o.down);
    this.hemi.intensity = lerp(A.h, B.h, k) * (1 + g * 0.12 + m * 1.17);
    if (hasEnv) this.scene.environmentIntensity = lerp(0.92, 0.3, night) * (1 - g * 0.25 + m * 0.1) * this.envScale;
    /* tuyết nhận đủ nắng gắt giữa trưa thì cháy sáng, mất khối: hạ nắng, cho bóng ngả xanh. Ngày tuyết rơi, bình
       minh và hoàng hôn nắng đã dịu nên giữ nguyên */
    const sn = U.uSnow.value * clamp((this.sun.intensity - 2.5) / 0.9);
    this.sun.intensity *= 1 - 0.24 * sn;
    this.sun.color.lerp(DONG.nang, 0.4 * sn);
    this.hemi.intensity *= 1 - 0.2 * sn;
    this.hemi.color.lerp(DONG.troi, 0.7 * sn);
    this.hemi.groundColor.lerp(DONG.dat, 0.5 * sn);
    o.fog.lerp(DONG.suong, 0.6 * sn);
    if (hasEnv) this.scene.environmentIntensity *= 1 - 0.15 * sn;
    this.scene.fog.color.copy(o.fog);
    this.scene.background.copy(o.fog);
    const isMoon = t > 0.79 && t < 0.975,
      w = isMoon ? -0.55 : t >= 0.975 ? -0.95 : lerp(-0.95, 1.05, t / 0.79),
      xe = isMoon ? 0.2 : (w / 1.05) ** 2;
    /* nắng luôn tới từ bên trái, cùng phía với nắng vẽ sẵn trên người và tán lá; trong ngày chỉ cao thấp và chếch
       nhiều ít. Nắng đi ngang trước mặt thì bóng người nấp hết sau lưng */
    this.sun.position
      .set(-(13.5 + 7.5 * xe), 11 + Math.cos(w) * 15 - (isMoon ? 0 : 4.5 * smooth(0.6, 0.76, t)), 8.5 - 1.5 * xe)
      .add(this.sun.target.position);
    U.uNight.value = Math.max(night, Math.min(0.34, g * 0.22 + m * 0.12));
    const chieu = clamp(1 - Math.abs(t - 0.7) / 0.1) * (1 - g) * (1 - U.uSnow.value) * 0.42;
    U.uChieu.value = chieu; // nắng vàng mật nhân với cỏ xanh giữ sắc xanh ô liu ấm lúc chiều tà
    const r2 = instant ? 1 : 1 - Math.exp(-dt * 0.9);
    TINT[season].forEach((x, i) => {
      this.tint[i].lerp(x, r2);
      const u = U.uTint.value[i + 1].copy(this.tint[i]).lerp(CHIEU[i], chieu);
      if (m > 0.001) {
        const l = u.r * 0.3 + u.g * 0.56 + u.b * 0.14;
        u.lerp(xm.setRGB(l * 0.86, l * 0.96, l * 1.09), m * 0.14);
      }
    });
    U.uSnow.value += ((season === 3 ? 1 : 0) - U.uSnow.value) * (instant ? 1 : 1 - Math.exp(-dt * 0.55));
    U.uThu.value += ((season === 2 ? 1 : 0) - U.uThu.value) * r2;
    U.uWind.value += ((weather === 'mua' ? 1.7 : 1) - U.uWind.value) * rate;
  }
}
