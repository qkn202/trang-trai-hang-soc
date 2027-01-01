// Trận Quidditch chiều thứ Bảy trên sân tập: hai đội ba người, năm bàn thắng rồi đuổi trái Snitch.
// Người bay dùng lại hình vẽ sẵn, cắt ngang hông, ngồi lên chổi và khoác áo choàng dựng bằng khối.
import * as THREE from '../vendor/three.min.js';
import { Kit, clamp, mat } from './kit.js';
import { Sprite, SANG } from './painted.js';
import { groundY } from './dat.js';

const DOI = [
  // mau: áo choàng, viền. Người đầu là tầm thủ.
  {
    ten: 'Đội Ginny',
    mau: ['#b8322a', '#ffd35a'],
    ai: [
      ['ginny', 'n-ginny'],
      ['fred', 'n-fred'],
      ['charlie', 'n-charlie'],
    ],
  },
  {
    ten: 'Đội Harry',
    mau: ['#2f5f9e', '#e8edf2'],
    ai: [
      ['harry', 'n-harry'],
      ['george', 'n-george'],
      ['ron', 'ron-dung'],
    ],
  },
];
const HONG = 0.4,
  CO = 0.6,
  LOI = [
    [
      'Fred chuyền cho Charlie, vèo qua vòng giữa!',
      'Charlie giả vờ ngó con rồng, rồi ném vào!',
      'Fred ném bằng cái nồi. Trọng tài bảo hợp lệ!',
    ],
    ['George lượn sau khán đài, vào!', 'Ron nhắm mắt ném. Vào thật!', 'George bảo đó là cú tủ. Lần đầu dùng.'],
  ];

/** Áo choàng: tấm vải hẹp ở vai, xòe về phía sau, gió làm gợn sóng ngay trên card hình. */
const aoChoang = () => {
  const g = new THREE.PlaneGeometry(1, 1, 18, 8);
  g.translate(0.5, 0, 0);
  return g;
};
const vai = (m, v) =>
  new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: {
      t: { value: 0 },
      nhanh: { value: 0 },
      mau: { value: new THREE.Color(m) },
      vien: { value: new THREE.Color(v) },
      sang: SANG,
    },
    vertexShader: `uniform float t, nhanh; varying vec2 vUv; varying float vN; void main() { vUv = uv; float u = uv.x, w = (uv.y - .5) * mix(.3, .74, u), s = sin(u * 9. - t * 11. + w * 3.) * .055 * u * (1. + nhanh), r = cos(w * 5.) * .1; vN = cos(u * 9. - t * 11. + w * 3.) * u;
    vec3 p = vec3(-.06 - u * (.62 + nhanh * .16), .34 - u * (.36 - nhanh * .2) + s + r - .1, w); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }`,
    fragmentShader: `uniform vec3 mau, vien, sang; varying vec2 vUv; varying float vN; void main() { float e = max(smoothstep(.9, .93, vUv.x), smoothstep(.415, .44, abs(vUv.y - .5))), n = sin(vUv.y * 60. + sin(vUv.x * 12.) * 2.) * .03; vec3 c = mix(mau, vien, e) * (.86 + vN * .24 + n - (1. - vUv.x) * .12); gl_FragColor = vec4(c * sang, 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,
  });
const NGOI = [
  ['molly', 'molly-mung', -1.5, 0],
  ['arthur', 'arthur-mung', -0.92, 0],
  ['hermione', 'n-hermione', -0.3, 0],
  ['percy', 'n-percy', 0.28, 0],
  ['bill', 'n-bill', 0.86, 0],
  ['luna', 'n-luna', 1.42, 0],
  ['hagrid', 'n-hagrid', 3.0, -1.26],
];

export class TranDau {
  constructor(g) {
    this.g = g;
    this.on = false;
    this.t = 0;
  }
  dung() {
    const { scene } = this.g,
      kho = mat();
    kho.u.uSnow = { value: 0 }; // người đang bay thì tuyết không kịp bám
    this.nguoi = DOI.flatMap((d, i) =>
      d.ai.map(([ten, hinh], j) => {
        const s = new Sprite(scene, hinh, { bong: true });
        s.u.uCat.value = HONG;
        s.cast.castShadow = false;
        s.grow(CO);
        const c = new Kit(),
          [m, v] = d.mau;
        c.cyl(0.02, 0.024, 1.25, 8, '#7a4a26', { p: [0.12, 0, 0], r: [0, 0, Math.PI / 2 + 0.05] });
        c.cyl(0.045, 0.045, 0.07, 10, '#d9a23c', { p: [-0.5, -0.03, 0], r: [0, 0, Math.PI / 2] });
        c.cone(0.13, 0.42, 10, '#c9985a', { p: [-0.66, -0.035, 0], r: [0, 0, -Math.PI / 2], jit: 0.12, ao: 0.3 });
        for (const q of [-1, 1]) {
          c.cyl(0.062, 0.05, 0.3, 8, '#5a4632', { p: [0.13, -0.03, q * 0.085], r: [0, 0, 1.36] });
          c.cyl(0.05, 0.042, 0.26, 8, '#5a4632', { p: [0.2, -0.16, q * 0.1], r: [0, 0, -0.5] });
          c.box(0.17, 0.08, 0.085, '#4a2c1c', { p: [0.16, -0.29, q * 0.1], r: [0, 0, -0.35] });
        }
        const G = new THREE.Group(),
          choi = c.mesh(kho),
          khoac = new THREE.Mesh(aoChoang(), vai(m, v));
        G.add(choi, khoac);
        G.visible = false;
        scene.add(G);
        s.visible = false;
        return {
          ten,
          doi: i,
          j,
          s,
          G,
          khoac,
          p: new THREE.Vector3(),
          v: new THREE.Vector3(),
          d: new THREE.Vector3(),
          f: i ? -1 : 1,
          seed: i * 2.1 + j * 1.3,
        };
      }),
    );
    this.khan = NGOI.map(([ten, hinh, x, q], i) => {
      const s = new Sprite(scene, hinh, { bong: false });
      s.cast.castShadow = false;
      s.grow(0.5);
      s.visible = false;
      return { ten, s, x, y: 0.34 + q * 0.27, z: q < 0 ? -0.5 : -1.46 - q * 0.22, i };
    });
    const b = new Kit();
    b.ball(0.11, '#b5452f', { d: 2, ao: 0.2 });
    this.bong = b.mesh(kho);
    this.bong.visible = false;
    const n = new Kit();
    n.ball(0.055, '#ffcf3a', { d: 2, ao: 0 });
    for (const q of [-1, 1]) n.box(0.2, 0.012, 0.07, '#fff6dd', { p: [0, 0.03, q * 0.09], r: [q * 0.7, 0, 0], ao: 0 });
    this.snitch = n.mesh(kho);
    this.snitch.visible = false;
    scene.add(this.bong, this.snitch);
    this.up = new THREE.Vector3();
    this.q = new THREE.Vector3();
  }
  /** x, z: giữa sân. kq: { doi: [điểm, điểm], bat }. coMat: ai đang ở nhà. Trả lời khi trận xong. */
  async chieu({ x, z, kq, coMat, doi, noi, bang, bo }) {
    if (!this.nguoi) this.dung();
    for (const n of [...this.nguoi, ...this.khan]) n.s.use(n.s.ten);
    /* mùa vừa đổi thì thay đồ */
    const { snd, bits, folk } = this.g,
      H = (ten) => coMat(ten);
    this.on = true;
    this.bo = false;
    this.o = [x, groundY(x, z), z];
    this.nhip = 'len';
    this.t = 0;
    const san = this.nguoi.filter((n) => H(n.ten) || n.j === 0),
      san3 = (i) => san.filter((n) => n.doi === i);
    for (const n of this.nguoi) {
      n.on = san.includes(n);
      n.p.set(x + (n.doi ? 1 : -1) * (0.75 + n.j * 0.55), this.o[1] + 0.5, z + 0.55 + n.j * 0.24);
      n.v.set(0, 0, 0);
      n.d.copy(n.p);
      n.k = 0;
      const p = folk.by[n.ten];
      n.cu = n.on && p?.on;
      if (n.cu) p.on = false;
    }
    for (const k of this.khan) {
      const p = folk.by[k.ten];
      k.on = !!p?.on;
      if (k.on) p.on = false;
    }
    this.reo = 0;
    const diem = [0, 0],
      cuoi = kq.doi.map((d, i) => d - ((kq.bat === 'Harry') === !!i ? 150 : 0)),
      ve = () => bang(`<b>${DOI[0].ten}</b><span>${diem[0]}</span><i></i><span>${diem[1]}</span><b>${DOI[1].ten}</b>`),
      nghi = async (s) => {
        if (!this.bo) await doi(s);
      };
    ve();
    await nghi(0.9);
    snd.tone(snd.t, 2100, 0.5, 0.06, { to: 2350 });
    this.nhip = 'bay';
    snd.gio();
    noi('Thả bóng! Sáu cây chổi vọt lên.');
    await nghi(1.7);
    /* năm lượt ném, chia theo tỉ số thật của tuần này */
    const luot = [0, 1, 2, 3, 4].map((i) => (i % 2 ? 1 : 0));
    if (cuoi[1] > cuoi[0]) (luot.reverse(), (luot[0] = 1));
    const con = [luot.filter((d) => !d).length, luot.filter((d) => d).length];
    for (const [i, d] of luot.entries()) {
      if (this.bo) break;
      const L = san3(d),
        nem = L.length > 1 ? L[1 + (i % (L.length - 1))] : L[0],
        ph = d ? -1 : 1;
      this.giu = nem;
      nem.dich = [x + ph * 0.55, 1.55 + (i % 3) * 0.24, z + 0.35];
      await nghi(1.15);
      if (this.bo) break;
      const tu = this.bong.position.clone(),
        vz = [0, -0.56, 0.56][i % 3],
        vy = [1.8, 1.3, 1.48][i % 3];
      this.nemBong = { t: 0, tu, den: new THREE.Vector3(x + ph * 1.93, this.o[1] + vy + 0.02, z + vz) };
      this.giu = null;
      snd.la();
      await nghi(0.42);
      diem[d] += Math.round((cuoi[d] - diem[d]) / con[d]-- / 10) * 10;
      ve();
      this.reo = 1;
      snd.win();
      bits.burst(this.nemBong.den.x, this.nemBong.den.y, this.nemBong.den.z, 26, [...DOI[d].mau, '#fff1d6'], {
        up: 2.6,
        out: 2,
        size: 0.045,
        life: 1,
        g: 3,
      });
      noi(LOI[d][i % 3]);
      nem.dich = null;
      await nghi(0.9);
    }
    diem[0] = cuoi[0];
    diem[1] = cuoi[1];
    ve();
    const thu = this.nguoi.find((n) => n.j === 0 && (n.doi === 1) === (kq.bat === 'Harry')),
      kia = this.nguoi.find((n) => n.j === 0 && n !== thu);
    if (!this.bo) {
      this.duoi = 0;
      this.snitch.visible = true;
      this.snitch.position.set(x, this.o[1] + 2.6, z + 0.4);
      snd.phep();
      noi('Trái Snitch kìa! Harry và Ginny cùng lao tới.');
      await nghi(3.6);
    }
    this.bat = thu;
    this.snitch.visible = false;
    diem[thu.doi] += 150;
    ve();
    this.reo = 3;
    snd.big();
    for (let i = 0; i < 3; i++)
      bits.burst(thu.p.x, thu.p.y + 0.4, thu.p.z, 40, ['#ffd35a', '#fff1d6', ...DOI[thu.doi].mau], {
        up: 3.6,
        out: 2.6,
        size: 0.05,
        life: 1.6,
        g: 3,
      });
    this.duoi = null;
    noi(
      `${kq.bat} bắt được Snitch! ${diem[0] === diem[1] ? 'Hòa!' : `${DOI[diem[0] > diem[1] ? 0 : 1].ten} thắng`} ${Math.max(...diem)} : ${Math.min(...diem)}.`,
    );
    if (kia) kia.v.y -= 1;
    this.bo = false;
    await doi(2.4);
    this.nhip = 'xuong';
    await doi(1.1);
    for (const n of this.nguoi) {
      n.s.visible = false;
      n.G.visible = false;
      if (n.cu) {
        folk.by[n.ten].on = true;
        folk.by[n.ten].wave = 3;
      }
      n.dich = null;
    }
    for (const k of this.khan) {
      k.s.visible = false;
      if (k.on) {
        folk.by[k.ten].on = true;
        folk.by[k.ten].wave = 3;
      }
    }
    this.bong.visible = false;
    this.bat = this.giu = this.nemBong = null;
    this.on = false;
    bang(null);
    return diem;
  }
  update(dt, now, sun, cam) {
    if (!this.on) return;
    this.t += dt;
    const [x, y0, z] = this.o,
      len = this.nhip === 'len',
      xuong = this.nhip === 'xuong';
    this.up.setFromMatrixColumn(cam.matrixWorld, 1);
    if (this.duoi !== null && this.duoi !== undefined) {
      this.duoi += dt;
      const a = this.duoi * 2.5,
        S = this.snitch;
      S.position.set(x + Math.sin(a) * 1.95, y0 + 2.3 + Math.sin(a * 1.7) * 0.75, z + 0.35 + Math.cos(a * 1.3) * 0.5);
      S.rotation.set(Math.sin(now * 38) * 0.4, a, 0);
      if (Math.random() < dt * 40)
        this.g.bits.add(S.position.x, S.position.y, S.position.z, 0, 0.2, 0, 0.04, 0.02, 0.04, '#ffe27a', 0.7, 0.2);
    }
    for (const n of this.nguoi) {
      if (!n.on) {
        n.s.visible = n.G.visible = false;
        continue;
      }
      const ph = n.doi ? 1 : -1,
        t = this.t + n.seed;
      n.k = clamp(n.k + dt * 2.6); // đích bay: mỗi người một vòng lượn riêng
      if (len) n.d.set(x + ph * (0.75 + n.j * 0.55), y0 + 0.46, z + 0.55 + n.j * 0.24);
      else if (xuong) n.d.set(x + ph * (0.6 + n.j * 0.6), y0 + 0.5, z + 0.7 + n.j * 0.2);
      else if (n.dich) n.d.set(n.dich[0], y0 + n.dich[1], n.dich[2]);
      else if (this.duoi != null && n.j === 0) {
        const s = this.snitch.position,
          tre = n === this.bat ? 0.25 : 0.5;
        n.d.set(s.x - Math.cos(this.duoi * 2.5) * tre * 1.5, s.y - 0.55 - n.doi * 0.16, s.z + (n.doi ? 0.28 : -0.12));
      } else if (this.bat === n) n.d.set(x + Math.sin(this.t * 1.6) * 0.9, y0 + 2.3, z + 0.6);
      else
        n.d.set(
          x + Math.sin(t * (0.82 + n.j * 0.13)) * 2.15,
          y0 + 1.35 + n.j * 0.36 + Math.sin(t * 1.9) * 0.3,
          z + 0.3 + Math.cos(t * (0.7 + n.j * 0.1)) * 0.85,
        );
      const nhanh = this.duoi != null && n.j === 0 ? 26 : 11;
      n.v.x += ((n.d.x - n.p.x) * nhanh - n.v.x * 5.2) * dt;
      n.v.y += ((n.d.y - n.p.y) * nhanh - n.v.y * 5.2) * dt;
      n.v.z += ((n.d.z - n.p.z) * nhanh - n.v.z * 5.2) * dt;
      n.p.addScaledVector(n.v, dt);
      if (Math.abs(n.v.x) > 0.25) n.f = Math.sign(n.v.x);
      else if (len) n.f = -ph;
      const s = n.s,
        G = n.G,
        y = n.p.y + Math.sin(now * 3 + n.seed) * 0.03,
        nghieng = clamp(Math.abs(n.v.x) * 0.1, 0, 0.32);
      s.visible = G.visible = true;
      s.grow(CO * (0.3 + 0.7 * n.k));
      s.flip = n.f;
      s.u.uSpin.value = nghieng * n.f;
      s.u.uBend.value = -nghieng * 0.2 * n.f;
      /* hông của hình nằm đúng trên cán chổi, tính theo chiều lên của máy quay */
      const h = s.h * s.k * (HONG - s.foot[1]);
      this.q.set(n.p.x, y, n.p.z).addScaledVector(this.up, -h);
      s.place(this.q.x, y0, this.q.z, sun, this.q.y - y0);
      s.dot.position.set(n.p.x, groundY(n.p.x, n.p.z) + 0.06, n.p.z);
      s.cast.visible = false;
      G.position.set(n.p.x, y, n.p.z);
      G.scale.set(n.f * n.k, n.k, n.k);
      G.rotation.set(0, clamp(-n.v.z * 0.35, -0.6, 0.6) * n.f, (clamp(n.v.y * 0.16, -0.4, 0.4) - nghieng * 0.25) * n.f);
      n.khoac.material.uniforms.t.value = now + n.seed;
      n.khoac.material.uniforms.nhanh.value = nghieng * 3;
    }
    this.reo = Math.max(0, this.reo - dt);
    for (const k of this.khan) {
      k.s.visible = k.on;
      if (k.on) {
        k.s.flip = this.giu ? Math.sign(this.giu.p.x - x - k.x) || 1 : k.s.flip;
        k.s.place(x + k.x, y0 + k.y, z - 0.32 + k.z, sun, this.reo > 0 ? Math.abs(Math.sin(now * 8 + k.i)) * 0.16 : 0);
        k.s.cast.visible = false;
        k.s.u.uSquash.value = 1 + Math.sin(now * 2.2 + k.i) * 0.014;
      }
    }
    const B = this.bong;
    if (this.giu) {
      B.visible = true;
      B.position.lerp(
        this.q.set(this.giu.p.x + this.giu.f * 0.34, this.giu.p.y + 0.24, this.giu.p.z + 0.12),
        Math.min(1, dt * 14),
      );
    } else if (this.nemBong) {
      const m = this.nemBong;
      m.t += dt;
      const k = Math.min(1, m.t / 0.4),
        r = clamp((m.t - 0.4) / 0.5);
      B.position.lerpVectors(m.tu, m.den, k);
      B.position.y += Math.sin(k * Math.PI) * 0.3 - r * r * 1.4;
      B.position.x += (m.den.x > x ? 1 : -1) * r * 0.6;
      B.visible = r < 1;
    } else if (!len) B.visible = false;
  }
}
export { DOI };
