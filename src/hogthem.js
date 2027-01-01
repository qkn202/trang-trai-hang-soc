// Những thứ phố Hogsmeade có thêm từ chương sáu tới chương mười: ba căn nhà ở rìa phố và đoàn tàu (tấm hình gập theo
// chân tường), đường ray, đèn hiệu, vòng cầu môn, dây đèn, bàn tiệc, và các hiệu ứng gắn vào câu thoại.
// hogpho.js giữ một bản ở pho.them. Hình ở assets/phothem do ve/phothem.py làm ra, chỉ tải khi truyện đã tới chỗ cần.
// Thiếu hình hay thiếu phố thì hiệu ứng tự bỏ qua, chuyện vẫn chạy.
import * as THREE from '../vendor/three.min.js';
import { Kit, U, clamp, lerp, mat, smooth } from './kit.js';
import { SANG } from './painted.js';
import { groundY } from './dat.js';
import { RAY, RAY_O, XA, caoDoi } from './hogduong.js';

/** Khớp với hogpho.js: phố ở xa trại X0, máy quay xoay GOC, cúi NGANG, chỉ nhìn lớp LOP. */
const X0 = 400,
  LOP = 5,
  GOC = 0.23,
  NGANG = 0.77,
  CAO = Math.cos(NGANG),
  SAU = Math.sin(NGANG);
const PHAI = [Math.cos(GOC), -Math.sin(GOC)],
  XAR = [-Math.sin(GOC), -Math.cos(GOC)]; // hướng sang phải và hướng lùi xa của màn hình, tính trên mặt đất
/**
 * Bốn tấm hình. p: chỗ đặt điểm góc trước nhất, rong: bề ngang tính bằng mét, chan: đường chân [u, v] từ trái sang phải
 * trong nửa trên của hình, goc: điểm nào là góc trước nhất, nha: khối đổ bóng [cao tới mái, cao tới nóc].
 */
const TAM = {
  leu: {
    p: [-31.7, -17],
    rong: 8.3,
    chan: [
      [0, 0.228],
      [0.308, 0.087],
      [0.633, 0.029],
      [1, 0.18],
    ],
    goc: 2,
    nha: [4.4, 7.6],
    den: 0,
  },
  dauheo: {
    p: [-27.9, -2.6],
    rong: 8,
    chan: [
      [0, 0.289],
      [0.161, 0.216],
      [0.226, 0.136],
      [0.387, 0.064],
      [0.605, 0.029],
      [0.903, 0.091],
      [1, 0.202],
    ],
    goc: 4,
    nha: [4.2, 7.4],
    den: 1,
  },
  ga: {
    p: [29.6, -2.6],
    rong: 8.1,
    chan: [
      [0, 0.36],
      [0.038, 0.342],
      [0.187, 0.235],
      [0.194, 0.157],
      [0.449, 0.032],
      [0.81, 0.183],
      [0.87, 0.167],
      [1, 0.235],
    ],
    goc: 4,
    nha: [3.8, 7.2],
    den: 1,
  },
  tau: {
    p: RAY_O,
    rong: 10.4,
    chan: [
      [0, 0.033],
      [0.165, 0.033],
      [1, 0.603],
    ],
    goc: 1,
    nha: null,
    den: 1,
  },
};
const NGANG_RAY = [-RAY[1], RAY[0]]; // vuông góc với ray, hướng ra máy quay
/** Đèn đêm của các chỗ mới: [x, cao, z, cỡ, 1 quầng hay 0 vũng sáng, độ mạnh]. hogpho.js gộp chung vào một khối vẽ. */
export const DEN_THEM = {
  dauheo: [
    [-27.6, 0.13, -1.6, 7.5, 0, 0.8],
    [-27.3, 3.2, -2.4, 2.4, 1, 0.75],
  ],
  ga: [
    [29.2, 0.13, -1.2, 8, 0, 0.85],
    [30.4, 3.1, -2.8, 2.3, 1, 0.7],
  ],
  leu: [[-33.4, 0.13, -15.8, 6, 0, 0.7]],
  denga: [
    [25.55, 0.13, -1.5, 5.2, 0, 0.8],
    [25.95, 3.72, -1.9, 2.6, 1, 0.9],
  ],
  tiec: [
    [-9.2, 0.13, 2.3, 6.4, 0, 0.7],
    [-4.6, 0.13, 2.4, 6.4, 0, 0.7],
    [0, 0.13, 2.3, 6.4, 0, 0.7],
  ],
};
/** Bé rồng lớn dần theo từng cảnh. */
const RONG_TO = { lonqua: 1, leuhet: 1.25, tienghu: 1.4, luna: 1.5, thaday: 1.7 };
const ngau = (a, b) => a + Math.random() * (b - a),
  chon = (L) => L[Math.floor(Math.random() * L.length)],
  io = (t) => t * t * (3 - 2 * t),
  M = new THREE.Matrix4(),
  Q = new THREE.Quaternion(),
  V = new THREE.Vector3(),
  S1 = new THREE.Vector3(),
  E = new THREE.Euler();
let CHAT;
const chat = () => (CHAT ??= mat());
/** Ai ở trại hay ở phố cũng nhìn thấy: bật cả hai lớp. */
const haiLop = (o) => {
  o.traverse((q) => {
    q.layers.enable(0);
    q.layers.enable(LOP);
  });
  return o;
};

/* ---- tấm hình gập ---- */
/**
 * Dựng tấm hình thành vài mảng tường đứng nối nhau theo đường chân, nên người đứng cạnh che và bị che đúng chỗ, không
 * như một tấm bìa phẳng.
 */
function tamGap(ten, tex) {
  const T = TAM[ten],
    W = T.rong,
    H = (W * tex.image.height) / 2 / tex.image.width,
    [uc, vc] = T.chan[T.goc],
    P = [],
    UV = [],
    I = [],
    chan = T.chan.map(([u, v]) => {
      const r = (u - uc) * W,
        l = ((v - vc) * H) / SAU;
      return [PHAI[0] * r + XAR[0] * l, PHAI[1] * r + XAR[1] * l];
    });
  T.chan.forEach(([u, v], i) => {
    const [x, z] = chan[i];
    P.push(x, -0.02, z, x, ((1 - v) * H) / CAO, z);
    UV.push(u, v, u, 1);
    if (i) {
      const a = i * 2 - 2;
      I.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2));
  g.setIndex(I);
  g.computeBoundingSphere();
  const u = {
    map: { value: tex },
    uLight: SANG,
    uNight: U.uNight,
    uSnow: U.uSnow,
    uMua: U.uMua,
    uChieu: U.uChieu,
    uDen: { value: T.den },
    uMo: { value: 1 },
  };
  const m = new THREE.Mesh(
    g,
    new THREE.ShaderMaterial({
      uniforms: u,
      transparent: true,
      side: THREE.DoubleSide,
      vertexShader:
        'varying vec2 vUv; varying float vZ, vY; void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vZ = w.z; vY = position.y; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: `uniform sampler2D map; uniform vec3 uLight; uniform float uNight, uSnow, uMua, uChieu, uDen, uMo; varying vec2 vUv; varying float vZ, vY; ${XA}
      void main() {
        vec4 c = texture2D(map, vec2(vUv.x, .5 + vUv.y*.5)); if (c.a < .06) discard; vec3 k = texture2D(map, vec2(vUv.x, vUv.y*.5)).rgb; c.rgb = pow(c.rgb, vec3(2.2));
        c.rgb = mix(c.rgb, vec3(.86,.91,1.)*(.34 + .66*k.b*k.b), smoothstep(.15,.75, k.g*uSnow)); c.rgb *= 1. - uMua*.22;
        vec3 o = c.rgb*uLight*mix(.74, 1., smoothstep(-.1, 1.7, vY)); /* chân tường sẫm lại cho bám đất */
        o = mix(o, mauXa(), smoothstep(-14., -36., vZ)*.8);
        o += k.r*uDen*mix(c.rgb*1.1, vec3(1.,.60,.24), .42)*(.10 + 1.15*uNight);
        gl_FragColor = vec4(o, c.a*uMo);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    }),
  );
  m.renderOrder = 1;
  m.u = u;
  const nhom = new THREE.Group();
  nhom.add(m);
  nhom.tam = m;
  /* khối vô hình chỉ để đổ bóng, và vệt tối dưới chân */
  const [L] = chan,
    C = [0, 0],
    R = chan.at(-1),
    B = [L[0] + R[0], L[1] + R[1]],
    an = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
  let khoi;
  if (T.nha) {
    const [h, n] = T.nha,
      co = (p) => [p[0] * 0.8 + B[0] * 0.1, p[1] * 0.8 + B[1] * 0.1],
      q = [L, C, R, B].map(co),
      giua = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
      n1 = giua(q[0], q[1]),
      n2 = giua(q[2], q[3]),
      D = [...q.map(([x, z]) => [x, 0, z]), ...q.map(([x, z]) => [x, h, z]), [n1[0], n, n1[1]], [n2[0], n, n2[1]]];
    khoi = new THREE.BufferGeometry();
    khoi.setAttribute('position', new THREE.Float32BufferAttribute(D.flat(), 3));
    khoi.setIndex([
      0, 1, 5, 0, 5, 4, 1, 2, 6, 1, 6, 5, 2, 3, 7, 2, 7, 6, 3, 0, 4, 3, 4, 7, 4, 5, 8, 6, 7, 9, 5, 6, 9, 5, 9, 8, 7, 4,
      8, 7, 8, 9,
    ]);
  } else {
    khoi = new THREE.BoxGeometry(W * 1.02, 3.1, 1.9)
      .rotateY(Math.atan2(-RAY[1], RAY[0]))
      .translate(RAY[0] * W * 0.5 - NGANG_RAY[0] * 0.9, 1.8, RAY[1] * W * 0.5 - NGANG_RAY[1] * 0.9);
  }
  an.side = THREE.DoubleSide;
  const b = new THREE.Mesh(khoi, an);
  b.castShadow = true;
  nhom.add(b);
  {
    const e = T.nha ? 1.35 : 1,
      G4 = T.nha
        ? [L, C, R, B]
        : [
            [-NGANG_RAY[0] * 2.1, -NGANG_RAY[1] * 2.1],
            [0, 0],
            [RAY[0] * W, RAY[1] * W],
            [RAY[0] * W - NGANG_RAY[0] * 2.1, RAY[1] * W - NGANG_RAY[1] * 2.1],
          ],
      cx = (G4[0][0] + G4[2][0]) / 2,
      cz = (G4[0][1] + G4[2][1]) / 2,
      xa = G4.map(([x, z]) => {
        const d = Math.hypot(x - cx, z - cz);
        return [x + ((x - cx) / d) * e, 0.04, z + ((z - cz) / d) * e];
      }),
      d = new THREE.BufferGeometry();
    d.setAttribute('position', new THREE.Float32BufferAttribute(xa.flat(), 3));
    d.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2));
    d.setIndex([0, 1, 2, 0, 2, 3]);
    const v = new THREE.Mesh(
      d,
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        polygonOffset: true,
        polygonOffsetFactor: -3,
        polygonOffsetUnits: -3,
        uniforms: { uMo: u.uMo, uR: { value: T.nha ? 0.2 : 0.3 } },
        vertexShader:
          'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
        fragmentShader:
          'uniform float uMo, uR; varying vec2 vUv; void main() { vec2 d = min(vUv, 1. - vUv)/uR; float a = smoothstep(0., 1., min(d.x, 1.))*smoothstep(0., 1., min(d.y, 1.)); gl_FragColor = vec4(.045, .06, .05, a*.55*uMo); }',
      }),
    );
    v.renderOrder = 0;
    nhom.add(v);
  }
  /* hộp để chạm */
  const h = T.nha?.[1] ?? 4,
    xs = [L, C, R, B].map((p) => p[0]),
    zs = [L, C, R, B].map((p) => p[1]);
  nhom.hop = new THREE.Box3(
    new THREE.Vector3(Math.min(...xs), 0, Math.min(...zs)),
    new THREE.Vector3(Math.max(...xs), h, Math.max(...zs)),
  ).translate(V.set(T.p[0], 0, T.p[1]));
  nhom.position.set(T.p[0], T.p[1] < -14.5 ? caoDoi(...T.p) : 0, T.p[1]);
  return nhom;
}

/* ---- đồ dựng bằng khối ---- */
const gop = (k) => {
  const m = k.mesh(chat());
  m.traverse((q) => {
    q.frustumCulled = true;
  });
  return m;
};
/** Ray, tà vẹt, đá dăm và cái chắn cuối đường. */
function duongRay() {
  const k = new Kit(),
    [x, z] = TAM.tau.p,
    a = Math.atan2(-RAY[1], RAY[0]);
  k.at(x - NGANG_RAY[0] * 0.05, 0, z - NGANG_RAY[1] * 0.05, a, () => {
    for (let t = -2.2; t < 25; t += 0.72)
      k.box(0.3, 0.1, 2.1, ['#6d4c33', '#7a5538', '#624430'][Math.abs(Math.round(t * 7)) % 3], {
        p: [t, 0.05, -0.72],
        r: [0, Math.sin(t * 9) * 0.04, 0],
        ink: t < 12,
      });
    for (const s of [-0.1, -1.36]) k.box(27.4, 0.1, 0.1, '#8d939b', { p: [11.4, 0.15, s], ink: false });
    for (let i = 0; i < 70; i++) {
      const t = -2.4 + ((i * 0.618) % 1) * 20,
        s = 0.42 + ((i * 0.37) % 1) * 0.5,
        q = i % 2 ? 1 : -1;
      k.ball(0.07 + ((i * 0.71) % 1) * 0.07, i % 3 ? '#8f8a80' : '#77736c', {
        p: [t, 0.04, -0.72 + q * (0.75 + s)],
        jit: 0.4,
        d: 0,
        ink: false,
      });
    }
    for (const s of [-0.1, -1.36]) {
      k.box(0.24, 1.0, 0.24, '#5c4030', { p: [-2.35, 0.5, s] });
      k.box(0.95, 0.16, 0.16, '#5c4030', { p: [-2.75, 0.34, s], r: [0, 0, 0.62] });
    }
    k.box(0.26, 0.4, 2.0, '#b33a2c', { p: [-2.2, 0.9, -0.73] });
    k.box(0.28, 0.4, 0.42, '#f3ead6', { p: [-2.2, 0.9, -0.73], ink: false });
  });
  return gop(k);
}
/** Cây đèn hiệu: cột, hộp đèn, và cánh tay gỗ sơn đỏ giơ lên khi đèn sáng. */
function denHieu() {
  const nhom = new THREE.Group(),
    k = new Kit(),
    t = new Kit();
  nhom.position.set(25.6, 0, -1.9);
  k.cyl(0.3, 0.36, 0.3, 10, '#5b5f66', { p: [0, 0.15, 0] });
  k.cyl(0.085, 0.12, 4.5, 8, '#3b4048', { p: [0, 2.4, 0] });
  k.ball(0.15, '#c8923a', { p: [0, 4.75, 0] });
  k.box(0.5, 0.09, 0.12, '#3b4048', { p: [0.2, 3.72, 0.02] });
  k.box(0.36, 0.52, 0.3, '#2f343b', { p: [0.42, 3.72, 0.08] });
  k.cone(0.27, 0.2, 4, '#3b4048', { p: [0.42, 4.06, 0.08], r: [0, 0.785, 0] });
  for (let i = 0; i < 5; i++) k.box(0.42, 0.05, 0.06, '#4a4f58', { p: [0, 0.75 + i * 0.5, 0.1], ink: false });
  t.box(1.25, 0.24, 0.06, '#c23b2c', { p: [-0.72, 0, 0] });
  t.box(0.2, 0.25, 0.07, '#fff4df', { p: [-1.0, 0, 0], ink: false });
  t.cyl(0.1, 0.1, 0.12, 8, '#c8923a', { r: [Math.PI / 2, 0, 0] });
  nhom.add(gop(k));
  const tay = gop(t);
  tay.position.set(0, 4.3, 0.14);
  nhom.add(tay);
  nhom.tay = tay;
  const kinh = new THREE.Mesh(
    new THREE.CircleGeometry(0.14, 18),
    new THREE.MeshBasicMaterial({ color: '#3a4a40', toneMapped: false }),
  );
  kinh.position.set(0.42, 3.72, 0.245);
  nhom.add(kinh);
  nhom.kinh = kinh;
  return nhom;
}
/** Ba vòng cầu môn cắm bên bờ tường, kèm hai lá cờ nhỏ của hai đội. */
function cauMon() {
  const k = new Kit();
  for (const [x, z, h] of [
    [-4.6, 6.7, 3.0],
    [-3.1, 6.45, 3.7],
    [-1.6, 6.7, 3.0],
  ]) {
    k.cyl(0.07, 0.1, h, 8, '#d9a441', { p: [x, h / 2, z] });
    k.add(new THREE.TorusGeometry(0.52, 0.065, 8, 26), '#e8b94e', { p: [x, h + 0.5, z] });
    k.cyl(0.22, 0.28, 0.16, 10, '#8a6a4a', { p: [x, 0.08, z] });
  }
  for (const [x, mau] of [
    [-7.4, '#c8442f'],
    [1.2, '#3f7a52'],
  ]) {
    k.cyl(0.05, 0.06, 2.6, 6, '#7a5538', { p: [x, 1.3, 6.9] });
    k.box(0.95, 0.6, 0.03, mau, { p: [x + 0.5, 2.25, 6.9] });
    k.box(0.95, 0.12, 0.04, '#f6d98a', { p: [x + 0.5, 2.25, 6.9], ink: false });
  }
  return gop(k);
}
/** Ba bàn dài phủ khăn, ghế băng hai bên và món mỗi người mang tới. Trả về cả ngọn nến để sáng về đêm. */
const BAN = [
  [-9.2, 2.35, 0.03],
  [-4.6, 2.5, -0.02],
  [0, 2.35, 0.03],
];
function banTiec() {
  const k = new Kit(),
    nen = [],
    g = new THREE.Group(),
    mon = [
      (x) => {
        k.cyl(0.24, 0.19, 0.1, 14, '#c98a45', { p: [x, 1.0, 0] });
        k.cyl(0.21, 0.21, 0.05, 14, '#8a2f4a', { p: [x, 1.06, 0] });
        for (const q of [-0.09, 0.09]) k.box(0.4, 0.03, 0.045, '#e8bd74', { p: [x, 1.095, q], ink: false });
      },
      (x) => {
        k.ball(0.2, '#e0812c', { p: [x, 1.1, 0], s: [1.15, 0.85, 1.15] });
        k.cyl(0.025, 0.035, 0.12, 6, '#5d7a35', { p: [x, 1.3, 0] });
      },
      (x) => {
        k.cyl(0.25, 0.25, 0.03, 16, '#f7efdd', { p: [x, 0.96, 0] });
        for (const [a, b, c] of [
          [-0.1, 1.02, 0.05],
          [0.1, 1.02, 0.04],
          [0, 1.02, -0.09],
          [0, 1.12, 0.01],
        ])
          k.ball(0.085, '#5a3320', { p: [x + a, b, c], s: [1.15, 0.8, 1] });
      },
      (x) => {
        k.cyl(0.13, 0.11, 0.3, 12, '#b9793a', { p: [x, 1.09, 0] });
        k.cyl(0.125, 0.125, 0.06, 12, '#fff6df', { p: [x, 1.26, 0], ink: false });
        k.add(new THREE.TorusGeometry(0.09, 0.025, 6, 12), '#8a5a2a', { p: [x + 0.15, 1.1, 0] });
      },
      (x) => {
        k.box(0.5, 0.17, 0.22, '#c8894a', { p: [x, 1.03, 0], r: [0, 0.4, 0], jit: 0.05 });
        for (const q of [-0.12, 0, 0.12])
          k.box(0.03, 0.03, 0.2, '#f0cf96', { p: [x + q, 1.12, -q * 0.4], r: [0, 0.4, 0], ink: false });
      },
      (x) => {
        k.cyl(0.2, 0.14, 0.18, 14, '#6d8fa8', { p: [x, 1.03, 0] });
        k.cyl(0.18, 0.18, 0.03, 14, '#e7b04a', { p: [x, 1.12, 0], ink: false });
      },
    ];
  BAN.forEach(([x, z, r], b) =>
    k.at(x, 0, z, r, () => {
      k.box(4.0, 0.08, 1.06, '#fff3dc', { p: [0, 0.9, 0] });
      k.box(4.04, 0.34, 0.03, '#f4e3c3', { p: [0, 0.74, 0.53] });
      k.box(4.06, 0.05, 0.035, ['#c8442f', '#3f7a52', '#c8442f'][b], { p: [0, 0.6, 0.54], ink: false });
      k.box(4.02, 0.02, 0.3, ['#c8442f', '#3f7a52', '#c8442f'][b], { p: [0, 0.95, 0], ink: false });
      for (const q of [-1.7, 1.7]) for (const w of [-0.38, 0.38]) k.box(0.1, 0.88, 0.1, '#7a5538', { p: [q, 0.44, w] });
      for (const w of [-0.98, 0.98]) {
        k.box(3.7, 0.08, 0.32, '#9a6a3e', { p: [0, 0.46, w] });
        for (const q of [-1.5, 1.5]) k.box(0.1, 0.44, 0.26, '#7a5538', { p: [q, 0.22, w] });
      }
      [-1.55, -0.78, 0.02, 0.8, 1.55].forEach((q, i) =>
        k.at(q, 0, i % 2 ? 0.14 : -0.12, 0, () => mon[(i * 2 + b * 3 + (i > 2 ? 1 : 0)) % mon.length](0)),
      );
      for (const q of [-1.15, 0.42, 1.2]) {
        k.cyl(0.04, 0.045, 0.24, 8, '#fff6df', { p: [q, 1.06, 0.02] });
        k.cyl(0.09, 0.09, 0.03, 10, '#c8923a', { p: [q, 0.965, 0.02] });
        const c = Math.cos(r),
          s = Math.sin(r);
        nen.push([x + q * c + 0.02 * s, 1.26, z - q * s + 0.02 * c]);
      }
    }),
  );
  g.add(gop(k));
  g.add((g.lua = bongDen(nen, 0.055, 0.8, '#ffcf6a')));
  return g;
}
/**
 * Dây đèn giăng chữ chi trên phố: cột, dây võng và bóng. Bóng nào cũng nhớ mình cách giữa phố bao xa để sáng lan dần ra
 * hai đầu.
 */
const COT = [
  [-16.6, -3.7, 6.1],
  [-12.2, 4.6, 5.2],
  [-5.4, -4.0, 6.3],
  [2.1, 4.7, 5.2],
  [8.7, -3.9, 6.2],
  [13.1, 4.5, 5.2],
  [23.4, -3.4, 5.9],
];
function dayDen() {
  const k = new Kit(),
    g = new THREE.Group(),
    P = [];
  for (const [x, z, h] of COT) {
    k.cyl(0.055, 0.085, h, 7, '#6d4c33', { p: [x, h / 2, z] });
    k.ball(0.12, '#c8923a', { p: [x, h + 0.08, z] });
    k.cyl(0.17, 0.21, 0.18, 9, '#5b5f66', { p: [x, 0.09, z] });
  }
  const day = [];
  COT.slice(1).forEach((b, i) => {
    const a = COT[i],
      L = Math.hypot(a[0] - b[0], a[1] - b[1]),
      n = Math.round(L / 0.62),
      vong = L * 0.055,
      cho = (t) => [lerp(a[0], b[0], t), lerp(a[2], b[2], t) - 0.06 - vong * 4 * t * (1 - t), lerp(a[1], b[1], t)];
    for (let j = 0; j < 24; j++) day.push(...cho(j / 24), ...cho((j + 1) / 24));
    for (let j = 1; j < n; j++) {
      const [x, y, z] = cho(j / n);
      P.push([x, y - 0.13, z]);
    }
  });
  const d = new THREE.BufferGeometry();
  d.setAttribute('position', new THREE.Float32BufferAttribute(day, 3));
  g.add(
    gop(k),
    new THREE.LineSegments(d, new THREE.LineBasicMaterial({ color: '#4a3524' })),
    (g.lua = bongDen(P, 0.1, 1.15, '#ffc65a')),
  );
  return g;
}
/** Chùm bóng đèn nhỏ: ruột bóng và quầng sáng, chung một độ sáng u.uK (0 tắt, 1 sáng hết), lan từ giữa phố ra. */
function bongDen(P, r, quang, mau) {
  const g = new THREE.Group(),
    u = { uK: { value: 0 }, uNight: U.uNight, uTime: U.uTime, uLight: SANG, uMau: { value: new THREE.Color(mau) } },
    xa = new Float32Array(P.map(([x, , z]) => clamp(Math.hypot(x + 5, z) / 30)));
  for (const vong of [0, 1]) {
    const G3 = vong ? new THREE.PlaneGeometry(1, 1) : new THREE.IcosahedronGeometry(r, 1);
    G3.setAttribute('aXa', new THREE.InstancedBufferAttribute(xa, 1));
    const m = new THREE.InstancedMesh(
      G3,
      new THREE.ShaderMaterial({
        uniforms: u,
        ...(vong && { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
        vertexShader: `attribute float aXa; varying float vS; varying vec2 vUv; varying float vN; uniform float uK, uTime; void main() { vUv = uv - .5; vS = smoothstep(aXa*.8, aXa*.8 + .2, uK)*(.93 + .07*sin(uTime*2.3 + aXa*190.)); vN = normal.y; vec4 c = modelViewMatrix*instanceMatrix*vec4(${vong ? 'vec3(0.)' : 'position'}, 1.); ${vong ? `c.xy += position.xy*${quang.toFixed(2)}; c.z += .3;` : ''} gl_Position = projectionMatrix*c; }`,
        fragmentShader: vong
          ? 'varying float vS; varying vec2 vUv; uniform vec3 uMau; uniform float uNight; void main() { float d = 1. - min(1., length(vUv)*2.); gl_FragColor = vec4(uMau*d*d*vS*(.10 + .62*uNight), 1.); }'
          : 'varying float vS, vN; uniform vec3 uMau, uLight; void main() { gl_FragColor = vec4(mix(vec3(.62,.50,.34)*(.75 + .25*vN)*uLight, uMau*1.25 + .1, vS), 1.);\n#include <colorspace_fragment>\n}',
      }),
      P.length,
    );
    P.forEach((p, i) => m.setMatrixAt(i, M.makeTranslation(...p)));
    m.computeBoundingSphere();
    m.boundingSphere.radius += 1;
    if (vong) m.renderOrder = 3;
    g.add(m);
  }
  g.u = u;
  return g;
}
/** Chổi cho người bay: cán gỗ, bó cành, vòng đai. Đầu chổi chỉ sang trục x. */
function choi() {
  const k = new Kit();
  k.cyl(0.035, 0.045, 1.5, 7, '#8a5a30', { p: [0.15, 0, 0], r: [0, 0, Math.PI / 2] });
  k.cone(0.2, 0.75, 10, '#c79a4a', { p: [-0.9, 0, 0], r: [0, 0, -Math.PI / 2], jit: 0.12 });
  k.cyl(0.075, 0.09, 0.09, 9, '#7a3b2a', { p: [-0.6, 0, 0], r: [0, 0, Math.PI / 2] });
  return gop(k);
}
/** Cuốn sách biết bay: hai bìa gập quanh gáy. */
function sach(bia) {
  const g = new THREE.Group();
  g.canh = [1, -1].map((s) => {
    const k = new Kit();
    k.box(0.34, 0.03, 0.46, bia, { p: [0.17 * s, 0, 0] });
    k.box(0.3, 0.05, 0.42, '#fff3d4', { p: [0.16 * s, 0.035, 0], ink: false });
    const m = gop(k);
    g.add(m);
    return m;
  });
  return g;
}
/** Trái Snitch: hạt vàng với hai cánh vỗ, vẽ bằng công thức trên một ô vuông. */
function snitch() {
  return new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 1.5),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { uTime: U.uTime },
      vertexShader:
        'varying vec2 p; void main() { p = uv*2. - 1.; vec4 c = modelViewMatrix*vec4(0., 0., 0., 1.); c.xy += position.xy; gl_Position = projectionMatrix*c; }',
      fragmentShader:
        'varying vec2 p; uniform float uTime; void main() { float r = length(p), v = sin(uTime*46.)*.5 + .5, a = 0.; vec2 q = vec2(abs(p.x) - .14, p.y - .04 - abs(p.x)*mix(-.25,.75,v)); float w = (1. - smoothstep(.0,.05, abs(q.y) - .10*sqrt(max(0., 1. - pow(q.x/.5 - .5, 2.)*2.4))))*step(0., q.x)*step(q.x, .62); float b = 1. - smoothstep(.15,.18, r), h = pow(max(0., 1. - r), 3.)*.75; vec3 c = mix(vec3(1.,.86,.40), vec3(1.,.97,.86), w); c = mix(c, mix(vec3(.93,.62,.08), vec3(1.,.93,.55), smoothstep(.16,-.02, length(p - vec2(-.05,.06)))), b); a = max(max(b, w*.85), h); gl_FragColor = vec4(c, a);\n#include <colorspace_fragment>\n}',
    }),
  );
}
/**
 * Một chùm pháo hoa nhỏ: hạt bay theo công thức, chỉ một lượt vẽ. Ban ngày hạt có màu đặc để vẫn thấy trên nền sáng.
 */
const HAT = 84;
function phaoNho() {
  const g = new THREE.InstancedBufferGeometry(),
    q = new THREE.PlaneGeometry(1, 1);
  g.index = q.index;
  g.attributes.position = q.attributes.position;
  g.attributes.uv = q.attributes.uv;
  const H = new Float32Array(HAT * 4);
  for (let i = 0; i < HAT; i++) {
    const a = i * 2.39996,
      y = 1 - (2 * (i + 0.5)) / HAT,
      s = Math.sqrt(1 - y * y),
      v = i % 4 ? 1 : 0.55;
    H.set([Math.cos(a) * s * v, y * v, Math.sin(a) * s * v, (i * 0.618) % 1], i * 4);
  }
  g.setAttribute('aH', new THREE.InstancedBufferAttribute(H, 4));
  g.instanceCount = HAT;
  const u = {
      uK: { value: 2 },
      uMau: { value: new THREE.Color() },
      uMau2: { value: new THREE.Color() },
      uNight: U.uNight,
    },
    m = new THREE.Mesh(
      g,
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: u,
        blending: THREE.CustomBlending,
        blendSrc: THREE.OneFactor,
        blendDst: THREE.OneMinusSrcAlphaFactor,
        vertexShader:
          'attribute vec4 aH; uniform float uK; varying vec2 vUv; varying float vA, vI; void main() { vUv = uv*2. - 1.; float t = uK, d = 1. - exp(-3.2*t); vec3 p = aH.xyz*d*2.5 - vec3(0., t*t*1.35, 0.); vI = aH.w; vA = smoothstep(1., .45, t)*(.75 + .25*sin(t*60. + aH.w*40.)); vec4 c = modelViewMatrix*vec4(p, 1.); c.xy += position.xy*.34*(1. - t*.5)*step(t, 1.); gl_Position = projectionMatrix*c; }',
        fragmentShader:
          'varying vec2 vUv; varying float vA, vI; uniform vec3 uMau, uMau2; uniform float uNight; void main() { float r = length(vUv), a = (1. - smoothstep(.12,.42, r)) + pow(max(0., 1. - r), 2.4)*.7; a = min(1., a)*vA; vec3 c = mix(vI < .5 ? uMau : uMau2, vec3(1.,.98,.9), (1. - smoothstep(.0,.26, r))*.75); gl_FragColor = vec4(c*a, a*(1. - uNight*.75)); }',
      }),
    );
  m.frustumCulled = false;
  m.renderOrder = 61;
  m.visible = false;
  m.u = u;
  return m;
}
/** Mưa lất phất quanh chỗ đang diễn. */
const GIOT = 90;
function muaNhe() {
  const m = new THREE.InstancedMesh(
    new THREE.PlaneGeometry(0.022, 0.62),
    new THREE.MeshBasicMaterial({
      color: '#cfe4f2',
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
      toneMapped: false,
    }),
    GIOT,
  );
  m.frustumCulled = false;
  m.renderOrder = 4;
  m.hat = Array.from({ length: GIOT }, () => [ngau(-9, 9), ngau(0, 10), ngau(-9, 8), ngau(9, 13)]);
  return m;
}

export class PhoThem {
  constructor(pho) {
    this.pho = pho;
    this.g = pho.g;
    this.viec = [];
    this.tam = {};
    this.nap = {};
    this.da = new Set();
    this.nhom = new THREE.Group();
    this.kDen = this.kGa = 0;
    this.leuDen = 0;
  }
  /* ---- đồ đứng lâu dài ---- */
  /** Tải một tấm hình rồi dựng. Hỏng thì lần sau thử lại. */
  layTam(ten) {
    return (this.nap[ten] ??= new THREE.TextureLoader()
      .loadAsync(`assets/phothem/${ten}.webp`)
      .then((t) => {
        t.anisotropy = 4;
        t.colorSpace = THREE.NoColorSpace;
        this.g.gl.initTexture(t);
        const m = (this.tam[ten] = tamGap(ten, t));
        m.visible = false;
        this.them(m);
        if (ten === 'tau') this.dungTau(m);
        this.ky = '';
        return m;
      })
      .catch((e) => {
        delete this.nap[ten];
        console.warn('chưa tải được', ten, e);
        return null;
      }));
  }
  /** Vật tạm của cảnh: đứng thẳng trong cảnh chung, ở trại hay ở phố đều thấy. */
  vao(o) {
    this.g.scene.add(haiLop(o));
    return o;
  }
  them(m) {
    m.traverse((q) => q.layers.set(LOP));
    this.nhom.add(m);
    return m;
  }
  mot(k, dung) {
    return (this[k] ??= this.them(dung()));
  }
  /**
   * Món nào phải có mặt. Gọi mỗi khung hình lúc ở phố, chỉ làm việc khi có gì đổi. T: { leu, xa, dauheo, ga, cau, tiec,
   * day, rongLeu, tauCho }
   */
  trang(T) {
    const ky = JSON.stringify(T);
    if (ky === this.ky) return;
    const cu = this.T ?? {};
    this.ky = ky;
    this.T = T;
    for (const [k, on] of [
      ['leu', T.leu],
      ['dauheo', T.xa],
      ['ga', T.xa],
    ])
      if (on && !this.tam[k]) void this.layTam(k);
      else if (this.tam[k]) this.tam[k].visible = on;
    if (T.tauCho)
      void this.layTam('tau').then((m) => {
        if (m && this.T?.tauCho && !this.tauChay) {
          this.tauO = 0;
          m.visible = true;
        }
      });
    else if (this.tam.tau && !this.tauChay && !this.tauGiu) this.tam.tau.visible = false;
    for (const [k, on, dung] of [
      ['ray', T.xa, duongRay],
      ['cotDen', T.xa, denHieu],
      ['cau', T.cau, cauMon],
      ['tiec', T.tiec, banTiec],
      ['day', T.day, dayDen],
    ])
      if (on) this.mot(k, dung).visible = true;
      else if (this[k]) this[k].visible = false;
    if (T.denga !== cu.denga) this.kGa = T.denga ? 1 : 0;
    if (T.sang !== cu.sang) this.kDen = T.sang ? 1 : 0;
    if (!T.canh) this.leuDen = T.rongLeu ? 1 : 0;
    this.veDen();
  }
  /** Độ sáng của đèn hiệu, dây đèn, nến và các vũng đèn đi kèm. */
  veDen() {
    const { pho, T = {} } = this,
      k = this.kGa,
      h = this.cotDen;
    if (h) {
      h.tay.rotation.z = -0.62 * io(k);
      h.kinh.material.color.set('#33433a').lerp(C1.set('#8dffb0'), k);
    }
    if (this.day) this.day.lua.u.uK.value = this.kDen;
    if (this.tiec) this.tiec.lua.u.uK.value = T.tiec ? 1 : 0;
    pho.quangSang('ga', T.xa ? 1 : 0);
    pho.quangSang('dauheo', T.xa ? 1 : 0);
    pho.quangSang('denga', T.xa ? k : 0);
    pho.quangSang('tiec', T.tiec ? 1 : 0);
    pho.quangSang('leu', T.leu ? this.leuDen : 0);
    if (this.tam.leu) this.tam.leu.tam.u.uDen.value = this.leuDen * 0.6;
  }
  /** Hộp chạm của những căn đang có mặt. */
  *hop() {
    for (const k of ['leu', 'dauheo', 'ga']) if (this.tam[k]?.visible) yield [k, this.tam[k].hop];
    if (this.tam.tau?.visible) yield ['ga', this.tam.tau.hop];
  }
  /** Khói ống khói đầu tàu: một nguồn khói chạy theo tàu. */
  dungTau() {
    this.khoi = { x: 0, y: 0, z: 0, every: 0.4, size: 0.5, on: () => !!this.pho.o && !!this.tam.tau?.visible };
    this.g.smoke.src.push(this.khoi);
    this.datTau(0);
  }
  datTau(s) {
    this.tauO = s;
    const m = this.tam.tau,
      [x, z] = TAM.tau.p,
      px = x + RAY[0] * s,
      pz = z + RAY[1] * s;
    m.position.set(px, pz < -14.5 ? caoDoi(px, pz) * 0.5 : 0, pz);
    m.tam.u.uMo.value = 1 - smooth(16, 23, s);
    Object.assign(this.khoi, {
      x: X0 + px + 0.55,
      y: 5.0,
      z: pz - 1.5,
      every: s > 0.1 ? 0.16 : 0.55,
      size: s > 0.1 ? 0.75 : 0.45,
    });
  }

  /* ---- mỗi khung ---- */
  buoc(dt, now) {
    try {
      this.buocHet(dt, now);
    } catch (e) {
      console.warn('hiệu ứng hỏng giữa chừng', e);
      this.viec.length = 0;
      this.choiBay = null;
      this.rongTan();
    }
  } // hỏng một hiệu ứng thì bỏ nó, không được làm đứng cả trò chơi
  buocHet(dt, now) {
    for (const v of this.viec.splice(0)) {
      v.t += dt;
      const k = Math.min(1, v.t / v.giay);
      v.lam(k, v.t, dt, now);
      if (k < 1) this.viec.push(v);
      else v.xong?.();
    } // việc này xong có thể đẻ ra việc khác, nên nhặt ra rồi xếp lại
    if (this.con) this.buocRong(dt, now);
    if (this.choiBay) this.buocChoi(dt, now);
    if (this.mua?.visible) this.buocMua(dt);
  }
  /** Chạy lam(k, t, dt) trong từng ấy giây rồi gọi xong. Máy đang tắt hình vẫn chạy tới cuối ở don(). */
  chay(giay, lam, xong) {
    this.viec.push({ t: 0, giay, lam, xong });
  }
  /** Hết cảnh hoặc bỏ qua: việc dở dang nhảy tới trạng thái cuối, người và vật tạm thì cất. */
  don() {
    for (let i = 0; i < 4 && this.viec.length; i++)
      for (const v of this.viec.splice(0)) {
        v.lam(1, v.giay, 0, 0);
        v.xong?.();
      }
    this.viec.length = 0;
    this.rongTan();
    this.haChoi();
    if (this.mua) this.mua.visible = false;
    for (const s of this.sachs ?? []) s.visible = false;
    if (this.vang) this.vang.visible = false;
    this.tauGiu = false;
    this.ky = '';
    for (const q of this.phao ?? []) q.visible = false;
  }

  /* ---- hiệu ứng theo câu thoại ---- */
  /**
   * Chạy hiệu ứng ten ngay trước một câu. c: { id, ai (người trong cảnh), noi, pho, x, z (chỗ nhóm đứng, tọa độ thật),
   * con (những hiệu ứng còn lại của cảnh) }. Trả về { sau, xong }: xong chạy khi đã nói hết ngần ấy câu nữa.
   */
  async hieu(G, ten, c) {
    this.G = G;
    this.da.add(ten);
    const f = this[`h_${ten}`];
    if (!f) {
      console.warn('hiệu ứng lạ:', ten);
      return null;
    }
    return (await f.call(this, G, c)) ?? null;
  }
  nhe() {
    return (
      matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('itDong')
    );
  }
  bui(x, y, z, n, mau, o) {
    this.g.bits.burst(X0 + x, y, z, n, mau, o);
  }

  async h_mocua(G) {
    const { snd } = this.g,
      t = snd.t;
    snd.tone(t, 180, 0.7, 0.07, { type: 'sawtooth', to: 260 });
    snd.tone(t + 0.15, 320, 0.5, 0.035, { type: 'square', to: 230 });
    this.pho.heCua();
    this.bui(-18.6, 1.6, -3, 14, ['#ffe2a0', '#fff6cf', '#e8c78a'], {
      up: 1.2,
      out: 1,
      size: 0.035,
      life: 1.3,
      g: 0.6,
    });
    await G.doi(0.9);
  }
  /** Bốn tiệm mở cửa: ván bật ra, bụi bay, đèn trong nhà sáng dần. */
  async moTiem(G, k) {
    const { snd } = this.g,
      [x, z] = this.pho.cuaTiem(k);
    snd.go();
    this.pho.moTiem(k);
    for (let i = 0; i < 3; i++)
      setTimeout(() => {
        if (i) snd.go();
        this.bui(x + ngau(-1.6, 1.6), ngau(1.4, 2.8), z + 0.6, 9, ['#a9794a', '#8a5f38', '#c79a63'], {
          up: 2.4,
          out: 2.2,
          size: 0.075,
          long: 3.2,
          life: 1.1,
          g: 7,
        });
      }, i * 170);
    this.bui(x, 1.2, z + 0.7, 26, ['#ffe27a', '#fff6cf', '#ffc23c'], {
      up: 3,
      out: 2.4,
      size: 0.045,
      life: 1.5,
      g: 2.2,
    });
    await G.doi(0.45);
    snd.phep();
    await G.doi(0.75);
  }
  h_sangsach(G) {
    return this.moTiem(G, 'tiem3');
  }
  h_sangkeo(G) {
    return this.moTiem(G, 'tiem1');
  }
  h_sanggion(G) {
    return this.moTiem(G, 'tiem2');
  }
  h_sanggie(G) {
    return this.moTiem(G, 'tiem4');
  }

  /** Vài cuốn sách vỗ bìa bay lên khỏi bậu cửa, lượn trên đầu mọi người rồi đậu về. */
  async h_sachbay(G, c) {
    const S = (this.sachs ??= ['#8c3b32', '#2f5d50', '#3d4f7a', '#b07a2a', '#6a3d6b'].map((m) => {
        return this.vao(sach(m));
      })),
      doc = innerHeight > innerWidth,
      rx = doc ? 1.55 : 3.1;
    this.g.snd.la();
    S.forEach((s) => {
      s.visible = true;
    });
    this.chay(
      9,
      (k, t) =>
        S.forEach((s, i) => {
          const vao = io(clamp((t - i * 0.18) / 1.3)),
            ra = io(clamp((k - 0.84) / 0.16)),
            a = t * (0.85 + i * 0.05) + i * 1.257,
            x = lerp(c.x + (i - 2) * 0.28, c.x + Math.cos(a) * rx, vao),
            z = lerp(c.z - 2.3, c.z - 1.1 + Math.sin(a) * 0.8, vao),
            y = lerp(0.9, 3.95 + Math.sin(t * 2.1 + i * 2) * 0.28 + (i % 2) * 0.45, vao);
          s.position.set(x + ra * (i - 2) * 1.6, y + ra * 4, z - ra * 2);
          s.rotation.set(0.55, -Math.sin(a) * 0.6, Math.cos(a) * 0.18);
          const v = Math.sin(t * 9 + i) * 0.62 * (1 - ra * 0.3);
          s.canh[0].rotation.z = v;
          s.canh[1].rotation.z = -v;
          s.scale.setScalar(1.15 * (1 - ra));
        }),
      () =>
        S.forEach((s) => {
          s.visible = false;
        }),
    );
    await G.doi(1.3);
  }

  /** Vài quả pháo nhỏ sau lưng mọi người. */
  async h_phaohoa(G, c) {
    this.dap();
    const P = (this.phao ??= Array.from({ length: 4 }, () => this.vao(phaoNho()))),
      doc = innerHeight > innerWidth,
      n = this.nhe() ? 2 : 4,
      MAU = [
        ['#ff8a3c', '#ffe27a'],
        ['#6fd6ff', '#c9b3ff'],
        ['#ff6f91', '#ffd1a0'],
        ['#8df07a', '#fff29a'],
      ];
    for (let i = 0; i < n; i++) {
      const p = P[i],
        x = c.x + [-0.55, 0.6, 0.05, -0.2][i] * (doc ? 2.6 : 7.5),
        y = [4.6, 5.2, 5.9, 4.4][i],
        z = c.z - 2.2 - i * 0.5;
      let no = false;
      const tre = i * 0.38;
      p.u.uMau.value.set(MAU[i][0]);
      p.u.uMau2.value.set(MAU[i][1]);
      this.chay(
        tre + 2.1,
        (k, t) => {
          const q = t - tre;
          if (q < 0) return;
          if (q < 0.45) {
            if (Math.random() < 0.7)
              this.g.bits.add(
                x,
                lerp(1, y, q / 0.45),
                z,
                ngau(-0.2, 0.2),
                -0.6,
                0,
                0.035,
                0.035,
                0.035,
                '#ffe9a8',
                0.4,
                1,
              );
            return;
          }
          if (!no) {
            no = true;
            p.visible = true;
            p.position.set(x, y, z);
            this.g.snd.no2();
          }
          p.u.uK.value = (q - 0.45) / 1.65;
        },
        () => {
          p.visible = false;
        },
      );
    }
    await G.doi(0.95);
  }

  /** Tiếng hú: đèn cả làng chớp, mặt đất rung nhẹ. */
  async h_hu(G) {
    const { snd } = this.g,
      t = snd.t;
    for (const [f, v] of [
      [1, 0.13],
      [1.5, 0.05],
      [2.02, 0.03],
    ]) {
      snd.tone(t, 170 * f, 0.7, v, { type: 'triangle', to: 420 * f, wet: 0.8 });
      snd.tone(t + 0.62, 420 * f, 1.0, v, { type: 'triangle', to: 360 * f, wet: 0.8 });
      snd.tone(t + 1.5, 360 * f, 0.8, v * 0.8, { type: 'triangle', to: 150 * f, wet: 0.8 });
    }
    G.rung(this.nhe() ? 0 : 0.7);
    this.chay(2.3, (k, q) => {
      const nhay = k < 1 && Math.sin(q * 23) + Math.sin(q * 13.7) > 0.1 ? 0.12 : 1;
      this.pho.chop(k < 1 ? nhay : 1);
    });
    await G.doi(1.9);
  }

  /* ---- bé rồng ---- */
  /** Một bản ThuLa riêng chỉ để diễn: ở phố không có trại nên phải tự lo chỗ đứng và lớp hình. */
  async layRong() {
    if (this.con) return this.con;
    const { ThuLa } = await import('./thula3d.js'),
      { g } = this,
      T = (this.thu ??= new ThuLa(g.scene, {
        nav: null,
        S: () => g.S,
        bits: g.bits,
        snd: g.snd,
        xe: null,
        rung: (v) => this.G?.rung(this.nhe() ? 0 : v),
      }));
    await T.tai('rong');
    const c = T.con.rong,
      s = c.s;
    if (!c.phoOk) {
      c.phoOk = true;
      const cu = s.place.bind(s),
        me = this;
      s.place = (x, y, z, sun, hop) => {
        const b = c.len ?? 0;
        cu(x, me.dat(x, z), z, sun, hop + b);
        s.dot.visible = b < 0.5;
      };
      T.mieng = (o) => [o.x + 0.62 * o.mat * s.k, me.dat(o.x, o.z) + 1.06 * s.k + (c.len ?? 0), o.z + 0.05];
      for (const q of [s.mesh, s.cast, s.dot]) {
        q.layers.enable(0);
        q.layers.enable(LOP);
      }
    }
    return (this.con = c);
  }
  dat(x, z) {
    return x > X0 - 80 ? 0.05 + (z < -14.5 ? caoDoi(x - X0, z) : 0) : groundY(x, z);
  }
  async h_rong(G, c) {
    const r = await this.layRong(),
      to = RONG_TO[c.id] ?? 1.2,
      P = c.ai.map((t) => G.folk.by[t]),
      x1 = Math.max(...P.map((p) => p.x)),
      doc = innerHeight > innerWidth,
      L = doc
        ? [
            [c.x + 0.25, c.z + 1.5 + to * 0.35],
            [c.x - 0.3, c.z + 2.4],
          ]
        : [
            [x1 + 0.9 + to * 0.95, c.z + 0.7],
            [c.x + 0.4, c.z + 2.2],
          ],
      cho = c.pho || !G.thuLa ? L[0] : G.thuLa.choDien(L, true);
    r.s.grow(to);
    r.s.visible = true;
    r.lam = null;
    r.u = 0;
    r.len = 0;
    r.luon = null;
    r.k = 'di';
    r.v = 2.4;
    r.z = cho[1];
    r.x = cho[0] + (doc ? 3.4 : 5);
    r.mat = -1;
    r.way = [[...cho]];
    r.t = 99;
    r.cho = cho;
    if (c.noi === 'leu') {
      this.leuDen = 1;
      this.veDen();
    }
    for (let i = 0; i < 4; i++) setTimeout(() => this.g.snd.thump(), 180 + i * 330);
    await G.doi(1.7);
  }
  /** Người đang bay vừa nói xong: ngần ấy giây để họ lên cao lại, nhường chỗ cho bong bóng của người kế tiếp. */
  nghi(ten) {
    const b = this.choiBay;
    if (b?.ten !== ten) return 0;
    b.noi = false;
    return 0.6;
  }
  nhin(ten) {
    if (this.choiBay) this.choiBay.noi = ten === this.choiBay.ten;
    const r = this.con,
      p = this.g.folk.by[ten];
    if (r?.s.visible && p && r.k !== 'di' && !r.luon) r.mat = p.x > r.x ? 1 : -1;
  }
  async h_hathoi(G) {
    if (!this.con?.s.visible) return;
    this.con.way = null;
    this.con.k = 'dung';
    this.thu.lam('rong', 'hathoi');
    await G.doi(1.35);
  }
  /**
   * Rồng tập bay: nhún, vỗ cánh lên khỏi nóc nhà, lượn vòng chậm trong khung cho tới khi mọi người nói xong câu chào,
   * rồi bay về phía núi.
   */
  async h_rongbay(G, c) {
    const r = this.con;
    if (!r?.s.visible) return;
    const doc = innerHeight > innerWidth;
    r.way = null;
    r.k = 'dung';
    r.lam = null;
    this.g.snd.gio();
    this.g.snd.canh();
    G.quay(c.x, doc ? 4.0 : 4.0, c.z - 0.4, doc ? 26 : 27);
    for (let i = 0; i < 14; i++)
      this.g.bits.add(
        r.x + ngau(-1.2, 1.2),
        0.2,
        r.z + ngau(-0.3, 0.5),
        ngau(-1.6, 1.6),
        ngau(0.4, 1.2),
        ngau(-0.2, 0.6),
        0.06,
        0.06,
        0.06,
        chon(['#d9c9a8', '#cdbb95', '#a9b77a']),
        1.1,
        1.2,
      );
    r.luon = { t: 0, x: c.x, z: c.z - 1.5, rx: doc ? 1.35 : 3.6, x0: r.x, z0: r.z, di: 0 };
    await G.doi(1.9);
    return {
      sau: 4,
      xong: () => {
        if (r.luon && !r.luon.di) {
          r.luon.di = 0.001;
          this.g.snd.gio();
        }
      },
    };
  }
  buocRong(dt, now) {
    const r = this.con,
      { light } = this.g;
    if (!r.s.visible) return;
    const n = light.sun,
      sun = (this.nang ??= new THREE.Vector3()).copy(n.position).sub(n.target.position),
      L = r.luon;
    if (L) {
      L.t += dt;
      const k = io(clamp(L.t / 2.6)),
        a = Math.max(0, L.t - 0.9) * 0.62 + 0.5,
        x = L.x + Math.cos(a) * L.rx,
        z = L.z + Math.sin(a) * 1.3;
      let nx = lerp(L.x0, x, k),
        nz = lerp(L.z0, z, k);
      r.len = k * (4.95 + Math.sin(L.t * 1.5) * 0.3);
      if (L.di) {
        L.di += dt;
        const q = clamp(L.di / 4.6),
          e = q * q;
        nx = lerp(nx, L.x + 7, e);
        nz -= e * 24;
        r.len += e * 9;
        r.s.grow(RONG_TO.thaday * (1 - 0.62 * e));
        if (q >= 1) {
          this.rongTan();
          return;
        }
      }
      const vx = nx - r.x;
      if (Math.abs(vx) > dt * 0.35) r.mat = vx > 0 ? 1 : -1;
      r.x = nx;
      r.z = nz;
    }
    this.thu.buoc(r, dt, now, U.uNight.value, sun, true);
    if (L) {
      r.s.u.uBend.value = 0.04 + Math.sin(L.t * 5.2) * 0.05;
      r.s.u.uSquash.value = 1 + Math.sin(L.t * 7.4) * 0.045;
    }
  }
  rongTan() {
    const r = this.con;
    if (!r) return;
    r.s.visible = false;
    r.luon = null;
    r.len = 0;
    r.way = null;
    r.lam = null;
  }

  /* ---- chổi và Snitch ---- */
  /**
   * Người thứ hai trong cảnh cưỡi chổi lượn vòng. Cảnh còn Snitch phía sau thì bay tiếp tới lúc bắt được, không thì một
   * vòng rồi đáp.
   */
  async h_bay(G, c) {
    const ten = c.ai[1],
      p = G.folk.by[ten];
    if (!p) return;
    const m = (this.choi ??= this.vao(choi()));
    m.visible = true;
    const doc = innerHeight > innerWidth,
      lun = clamp((780 - innerHeight) / 130) /* máy thấp: bong bóng vẫn to bằng ấy, nên phải bay cao thêm */,
      f = this.g.view.film;
    /* màn dọc: người bay lên hẳn phía trên, giữa đó với đầu nhóm dưới đất là chỗ của bong bóng lời. Tới câu của mình
       thì hạ xuống một chút cho bong bóng nằm trên đầu. Màn ngang thấp, không đủ chỗ trên đầu, thì lượn ở khoảng
       trống bên trái nhóm */
    this.choiBay = {
      ten,
      p,
      m,
      t: 0,
      x: p.x,
      z: p.z,
      cx: doc ? c.x : c.x - 6.3,
      cz: c.z,
      rx: doc ? 1.45 : 1.5,
      rz: doc ? 0.4 : 0.9,
      tren: doc ? 6.5 + 1.6 * lun : 2.6,
      duoi: doc ? 5.7 + 0.9 * lun : 2.05,
      cao: doc ? 5 : 2.05,
      noi: false,
      lau: 1e9,
      ha: 0,
      ve: f && [f.at.x, f.at.y, f.at.z, f.d],
    };
    this.g.snd.gio();
    G.quay(
      doc ? c.x : c.x - 2.2,
      doc ? 5.5 + 1.2 * lun : c.pho ? 2.9 : 3.3,
      c.z - (doc || c.pho ? 0.2 : 0.9),
      doc ? 21.5 : c.pho ? 25 : 28,
    );
    /* bay lên mà máy đứng yên thì màn ngang cắt mất đầu */
    await G.doi(1.7);
    return {
      sau: c.nguoi.length,
      xong: () => this.dap(),
    }; /* ở trên cao tới hết chuyện: đáp giữa chừng thì phải bay ngang qua bong bóng của người đang nói */
  }
  buocChoi(dt, now) {
    const b = this.choiBay,
      { p, m } = b;
    b.t += dt;
    if (b.t > b.lau && !b.ha) b.ha = 0.001;
    if (b.ha) b.ha += dt;
    const len = io(clamp(b.t / 1.1)) * (1 - io(clamp((b.ha - 0.5) / 0.9))),
      k = io(clamp((b.t - 0.5) / 1.2)) * (1 - io(clamp(b.ha / 1.1))),
      a = (b.t - 0.5) * 1.15 + Math.PI / 2,
      x = b.cx + Math.cos(a) * b.rx,
      z = b.cz - 0.9 + Math.sin(a) * b.rz,
      cu = p.x;
    p.x = lerp(b.x, x, k);
    p.z = lerp(b.z, z, k);
    b.cao += ((b.noi ? b.duoi : b.tren) - b.cao) * (1 - Math.exp(-dt * 3.2));
    const h = len * (0.55 + b.cao * k) + Math.sin(now * 2.4) * 0.05 * len;
    p.cao = p.nang = h;
    const vx = (p.x - cu) / Math.max(dt, 1e-3);
    if (Math.abs(vx) > 0.25) {
      p.s.flip = vx > 0 ? 1 : -1;
      b.mat = p.s.flip;
    }
    m.position.set(p.x, this.dat(p.x, p.z) + h + 0.42, p.z + 0.12);
    m.rotation.set(0, (b.mat ?? 1) > 0 ? 0 : Math.PI, clamp(vx * 0.04, -0.2, 0.2));
    m.scale.setScalar(clamp(len * 3) || 0.001);
    if (k > 0.2 && Math.random() < dt * 26)
      this.g.bits.add(
        p.x - (b.mat ?? 1) * 0.9,
        m.position.y,
        p.z + ngau(-0.1, 0.2),
        -(b.mat ?? 1) * 0.4,
        ngau(-0.1, 0.3),
        0,
        0.035,
        0.035,
        0.035,
        chon(['#ffe27a', '#fff6cf', '#ffc23c']),
        0.9,
        0.4,
      );
    if (b.ha > 1.5) {
      this.haChoi();
      if (b.ve) this.G.quay(...b.ve);
    }
  }
  /** Bắt đầu đáp xuống. Cảnh kết bằng pháo hoa thì đáp ngay lúc pháo nổ. */
  dap() {
    const b = this.choiBay;
    if (b && b.lau > b.t) b.lau = b.t;
  }
  haChoi() {
    const b = this.choiBay;
    if (!b) return;
    this.choiBay = null;
    b.m.visible = false;
    b.p.x = b.x;
    b.p.z = b.z;
    b.p.cao = b.p.nang = 0;
  }
  /** Đốm vàng vụt qua khung hình rồi nằm gọn trong tay người đang bay. */
  async h_snitch(G, c) {
    const m = (this.vang ??= (() => {
        const q = this.vao(snitch());
        q.renderOrder = 6;
        return q;
      })()),
      p = this.choiBay?.p ?? G.folk.by[c.ai[1]],
      rx = innerHeight > innerWidth ? 1.9 : 4.6;
    m.visible = true;
    if (this.choiBay) this.choiBay.noi = true;
    this.g.snd.phep();
    this.g.snd.canh();
    this.chay(
      2.1,
      (k, t) => {
        const e = io(clamp((k - 0.62) / 0.38)),
          a = t * 5.2,
          tay = [p.x + 0.42 * (p.s.flip || 1), this.dat(p.x, p.z) + (p.nang ?? 0) + 1.25, p.z + 0.25];
        m.position.set(
          lerp(c.x + Math.sin(a) * rx * (1 - k * 0.4), tay[0], e),
          lerp((innerHeight > innerWidth ? 4 : 2.9) + Math.sin(a * 1.7) * 0.9, tay[1], e),
          lerp(c.z - 0.2 + Math.cos(a) * 0.9, tay[2], e),
        );
        if (Math.random() < 0.8)
          this.g.bits.add(m.position.x, m.position.y, m.position.z, 0, -0.1, 0, 0.03, 0.03, 0.03, '#ffd95a', 0.6, 0.3);
      },
      () => {
        this.g.bits.burst(m.position.x, m.position.y, m.position.z, 30, ['#ffe27a', '#fff6cf', '#ffc23c'], {
          up: 2.6,
          out: 2.4,
          size: 0.045,
          life: 1.3,
          g: 2,
        });
        this.g.snd.chime(2);
        this.viec.push({
          t: 0,
          giay: 2.4,
          lam: () => {
            m.position.set(p.x + 0.42 * (p.s.flip || 1), this.dat(p.x, p.z) + (p.nang ?? 0) + 1.25, p.z + 0.25);
          },
          xong: () => {
            m.visible = false;
          },
        });
      },
    );
    await G.doi(2.15);
  }

  /* ---- ga, tiệc, đêm hội ---- */
  /** Đoàn tàu từ khúc cua vào ga: máy quay lia sang đón rồi trả về chỗ mọi người đứng. */
  async h_tau(G, c) {
    const m = this.tam.tau ?? (await Promise.race([this.layTam('tau'), G.doi(6)]));
    if (!m) return;
    const { snd } = this.g,
      t = snd.t,
      giay = 4.2;
    for (const d of [0, 0.95])
      for (const f of [587, 740, 880])
        snd.tone(t + d, f, d ? 0.9 : 0.55, 0.05, { type: 'triangle', to: f * 0.985, wet: 0.7 });
    for (let i = 0, q = 0.5; q < giay - 0.4; i++, q += 0.2 + (q / giay) * 0.28)
      snd.hiss(t + q, 0.16, 900, 320, 0.09 * (1 - (q / giay) * 0.4));
    snd.hiss(t + giay - 0.2, 1.1, 2600, 500, 0.12);
    this.tauChay = this.tauGiu = true;
    m.visible = true;
    this.datTau(23);
    this.chay(
      giay,
      (k) => this.datTau(23 * (1 - k) ** 2.2),
      () => {
        this.tauChay = false;
        this.datTau(0);
      },
    );
    const cu = this.pho.mayQuay,
      doc = innerHeight > innerWidth,
      w = doc ? 30 : 27;
    G.quay(X0 + (c.noi === 'ga' && !doc ? 31.5 : 32.4), doc ? 3.2 : 2.8, doc ? -3.4 : -3.2, w);
    await G.doi(giay - 0.5);
    if (cu) {
      G.quay(...cu);
      await G.doi(1.2);
    }
  }
  async h_denga(G) {
    const { snd } = this.g;
    snd.go();
    await G.doi(0.3);
    this.chay(1.3, (k) => {
      this.kGa = k < 1 ? clamp(k * 1.3 - 0.1) * (k < 0.45 && Math.sin(k * 60) > 0.4 ? 0.35 : 1) : 1;
      this.veDen();
    });
    snd.chime(2);
    this.bui(26, 3.8, -1.7, 22, ['#a8ffc0', '#e9fff0', '#ffe27a'], {
      up: 1.6,
      out: 1.8,
      size: 0.045,
      life: 1.4,
      g: 1.2,
    });
    await G.doi(1.2);
  }
  /** Bàn tiệc mọc lên từng chiếc, dây đèn căng ra nhưng chưa thắp. */
  async h_bayban(G) {
    const { snd } = this.g;
    this.pho.trang();
    const o = [this.mot('tiec', banTiec), this.mot('day', dayDen)];
    o.forEach((q) => {
      q.visible = true;
    });
    this.veDen();
    snd.go();
    this.chay(0.9, (k) => {
      const e = k < 1 ? 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2 : 1;
      for (const q of o) q.scale.set(1, Math.max(0.01, e), 1);
    });
    BAN.forEach(([x, z], i) =>
      setTimeout(
        () => {
          snd.pop();
          this.bui(x, 1.1, z, 16, ['#fff6cf', '#ff9a4a', '#7fcf8a', '#ffd257'], {
            up: 2.6,
            out: 2.2,
            size: 0.05,
            life: 1.2,
            g: 3,
          });
        },
        150 + i * 220,
      ),
    );
    await G.doi(1.3);
  }
  /** Bác Arthur châm một ngọn, đèn sáng lan từ giữa phố ra tới ga. */
  async h_thapden(G, c) {
    this.pho.trang();
    this.kDen = 0;
    this.veDen();
    const d = this.mot('day', dayDen);
    d.visible = true;
    const cu = this.pho.mayQuay,
      doc = innerHeight > innerWidth;
    this.g.snd.phep();
    this.chay(3, (k) => {
      this.kDen = k;
      this.veDen();
      this.pho.chop(lerp(0.12, 1, k));
    });
    G.quay(X0 - 2, 2.2, 0, doc ? 46 : 40);
    await G.doi(2.6);
    this.g.snd.chime(3);
    if (cu) {
      G.quay(...cu);
      await G.doi(1.1);
    }
  }

  /* ---- mưa lất phất ---- */
  datMua(x, z) {
    this.mua ??= this.vao(muaNhe());
    this.mua.visible = true;
    this.muaO = [x, z];
  }
  buocMua(dt) {
    const m = this.mua,
      [x, z] = this.muaO;
    Q.setFromEuler(E.set(0, GOC, 0.1));
    m.hat.forEach((h, i) => {
      h[1] -= h[3] * dt;
      if (h[1] < 0.1) {
        h[1] = 9 + Math.random() * 2;
        h[0] = ngau(-9, 9);
        h[2] = ngau(-9, 8);
        if (i % 6 === 0)
          this.g.bits.add(x + h[0], 0.14, z + h[2], ngau(-0.3, 0.3), 0.9, 0, 0.02, 0.02, 0.02, '#dcecf6', 0.35, 5);
      }
      m.setMatrixAt(i, M.compose(V.set(x + h[0] + h[1] * 0.1, h[1], z + h[2]), Q, S1.setScalar(1)));
    });
    m.instanceMatrix.needsUpdate = true;
  }
}
const C1 = new THREE.Color();
