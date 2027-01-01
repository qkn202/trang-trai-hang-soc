// Cảnh Hang Sóc: đồi, suối, ao, vườn táo, lò gạch, chuồng bò, nhà Weasley, nhà kho và xe bay của bác Arthur.
import * as THREE from '../vendor/three.min.js';
import { K, Kit, U, mat, laOf, hash, rng, smooth, clamp } from './kit.js';
import { clump, the, tuft, flower, daReu } from './foliage.js';
import { streamZ, groundY, AO, aoD, DA_SUOI, LA_SUNG, CAY_DAI } from './dat.js';
import { Vuon } from './vuon.js';
import { hienMatDat } from './matdat.js';
import { loang } from './brush.js';
import { LOAI, TAM, loaiRung } from './caykhac.js';
export { streamZ, groundY, AO };

/** Chỗ đứng của người và công trình; lò, chuồng gà, chuồng bò đổi theo khi người chơi dời. */
export const SPOT = {
  oven: new THREE.Vector3(-3.15, 0, -2.75),
  cow: new THREE.Vector3(2.5, 0, -2.9),
  nha: new THREE.Vector3(0.7, 0, -11.5),
  molly: new THREE.Vector3(0.28, 0, -8.3),
  vac: new THREE.Vector3(-3, 0, -0.6),
  kho: new THREE.Vector3(-7.2, 0, -12.4),
  xe: new THREE.Vector3(-5.9, 0, -10.2),
  arthur: new THREE.Vector3(-4.35, 0, -9.7),
  ga: new THREE.Vector3(-7.6, 0, -1.3),
  tiec: new THREE.Vector3(3.75, 0, -8.55),
  cu: new THREE.Vector3(-2.75, 1.17, -9.17),
};
const GOC = Object.fromEntries(Object.entries(SPOT).map(([k, v]) => [k, v.clone()])),
  THEO = { nha: ['nha', 'molly', 'tiec', 'cu'], xe: ['xe', 'arthur'] };
/** Nhà và chỗ đậu xe đã dời bao xa so với lúc đầu: [x, z]. Mọi mốc viết theo sân cũ đều cộng thêm phần này. */
export const dich = { nha: [0, 0], xe: [0, 0] };
export const PEN = { x0: 0, x1: 4.38, z0: -4.09, z1: -1.17 };

/** Chỗ người đứng, để trống không đặt đá. */
/** Đá đã rải trên mặt đất [x, z, R], để không ai đứng khuất chân sau đá. */
export const DA = [];
const STAND = [
  [-0.95, -8.35],
  [-4.35, -9.7],
  [1.5, -8.25],
  [0.5, -7.75],
  [2.35, -7.1],
  [5.15, -7.0],
  [6.35, -8.35],
  [3.6, -7.0],
];
/** Màu đất và chỗ đường mòn. */
const PATH = [
  [-0.2, 9.5],
  [0, 0.2],
  [-0.6, -1.4],
  [-1.05, -4.9],
  [-1.0, -6.6],
  [-0.75, -8.3],
  [-0.25, -9.6],
];
const PATH3 = [
  [-0.75, -8.3],
  [-2.4, -8.35],
  [-4.6, -9.9],
];
const PATH2 = [
  [-0.6, -1.4],
  [-4.2, -1.4],
  [-6.6, 0.3],
];
export const LOI_CHINH = [PATH.slice(1, 6), PATH2];
const THAN = LOI_CHINH,
  CUA = [PATH.slice(5)];
/** loi: mọi khúc đường mòn. moi: những khúc nối lại sau khi nhà hoặc xe dời chỗ. */
const duong = { loi: [PATH.slice(1), PATH2, PATH3], moi: [] };
/** Đường từ a tới b vòng qua thân nhà nếu đi thẳng thì chui dưới nhà. */
function vongNha(a, b) {
  const x0 = SPOT.nha.x - 2.95,
    x1 = SPOT.nha.x + 4.5,
    z0 = SPOT.nha.z - 2.9,
    z1 = SPOT.nha.z + 1.6,
    cat = ([ax, az], [bx, bz]) => {
      for (let q = 1; q < 40; q++) {
        const t = q / 40,
          x = ax + (bx - ax) * t,
          z = az + (bz - az) * t;
        if (x > x0 && x < x1 && z > z0 && z < z1) return true;
      }
      return false;
    };
  if (!cat(a, b)) return [a, b];
  const L = [];
  for (const [x, s] of [
    [x0 - 0.45, 1],
    [x1 + 0.45, 1],
  ])
    for (const g of [
      [[x, z1 + 0.4]],
      [[x, z0 - 0.4]],
      [
        [x, z1 + 0.4],
        [x, z0 - 0.4],
      ],
      [
        [x, z0 - 0.4],
        [x, z1 + 0.4],
      ],
    ]) {
      const P = [a, ...g, b];
      if (P.slice(1).some((p, i) => cat(P[i], p))) continue;
      L.push([P.slice(1).reduce((n, p, i) => n + Math.hypot(p[0] - P[i][0], p[1] - P[i][1]), 0) * s, P]);
    }
  return L.sort((p, q) => p[0] - q[0])[0]?.[1] ?? [a, b];
}
const daiLoi = (P) => P.slice(1).reduce((n, p, i) => n + Math.hypot(p[0] - P[i][0], p[1] - P[i][1]), 0);
/** Lối đất từ một chỗ tới khúc đường chính gần nhất cùng bờ suối, né nhà và mép nước. dau: đoạn đầu cho sẵn. */
function noiLoi(dau) {
  const [x0, z0] = dau.at(-1),
    bac = z0 < streamZ(x0);
  let T = null,
    bd = 1e9;
  for (const P of THAN)
    for (let i = 1; i < P.length; i++)
      for (let q = 0; q <= 8; q++) {
        const x = P[i - 1][0] + ((P[i][0] - P[i - 1][0]) * q) / 8,
          z = P[i - 1][1] + ((P[i][1] - P[i - 1][1]) * q) / 8,
          d = Math.hypot(x - x0, z - z0);
        if (d >= bd || z < streamZ(x) !== bac || Math.abs(z - streamZ(x)) < 1.45) continue;
        const V = vongNha([x0, z0], [x, z]),
          dv = daiLoi(V);
        if (dv < bd) {
          bd = dv;
          T = V;
        }
      }
  const L = [...dau];
  if (T)
    for (let k = 1; k < T.length; k++) {
      const [ax, az] = T[k - 1],
        [bx, bz] = T[k],
        dai = Math.hypot(bx - ax, bz - az),
        n = Math.max(1, Math.round(dai / 0.8));
      for (let q = 1; q <= n; q++) {
        const t = q / n,
          x = ax + (bx - ax) * t,
          z = az + (bz - az) * t + Math.sin(t * Math.PI) * Math.sin(t * 9 + x0) * Math.min(0.35, dai * 0.05),
          bo = streamZ(x);
        let a = x,
          b = bac ? Math.min(z, bo - 1.5) : Math.max(z, bo + 1.5);
        const d = aoD(a, b);
        if (d < 0.9) {
          const u = a - AO.x,
            w = (b - AO.z) * AO.k,
            l = Math.hypot(u, w) || 1;
          a += (u / l) * (0.9 - d);
          b += ((w / l) * (0.9 - d)) / AO.k;
        }
        L.push([a, b]);
      }
    }
  return L;
}
let loiMon = []; // lối đất tới cửa các món lớn, do nhacua.js dò
function veLoi() {
  const [a, b] = dich.nha,
    [c, d] = dich.xe,
    moi = [];
  if (a || b)
    moi.push(
      noiLoi([
        [PATH[6][0] + a, PATH[6][1] + b],
        [PATH[5][0] + a, PATH[5][1] + b],
      ]),
    );
  if (c || d)
    moi.push(
      noiLoi([
        [PATH3[2][0] + c, PATH3[2][1] + d],
        [PATH3[2][0] + c + 0.35, PATH3[2][1] + d + 0.75],
      ]),
    );
  duong.loi = [...THAN, ...(a || b ? [] : CUA), ...(c || d ? [] : [PATH3]), ...moi];
  duong.loi.push(...loiMon);
  duong.moi = [...moi, ...loiMon];
}
export function pathDist(x, z, L = duong.loi) {
  let best = 99;
  for (const P of L)
    for (let i = 1; i < P.length; i++) {
      const [ax, az] = P[i - 1],
        [bx, bz] = P[i];
      const t = clamp(((x - ax) * (bx - ax) + (z - az) * (bz - az)) / ((bx - ax) ** 2 + (bz - az) ** 2));
      best = Math.min(best, Math.hypot(x - ax - (bx - ax) * t, z - az - (bz - az) * t));
    }
  return best;
}

/** Bản đồ 32 x 32 đơn vị quanh trại: gần đường mòn tới đâu. */
function siteMap() {
  const N = 256,
    px = new Uint8Array(N * N);
  for (let j = 0; j < N; j++)
    for (let i = 0; i < N; i++)
      px[j * N + i] =
        255 * clamp(0.5 + (0.56 - pathDist(((i + 0.5) / N - 0.5) * 32, ((j + 0.5) / N - 0.5) * 32)) * 0.75);
  return px;
}
/** Cỏ và đá cũ nằm trên lối mới thì ẩn đi. */
function loiMoi() {
  if (!duong.moi.length) return null;
  const N = 256,
    px = new Uint8Array(N * N);
  let x0 = 99,
    x1 = -99,
    z0 = 99,
    z1 = -99;
  for (const P of duong.moi)
    for (const [x, z] of P) {
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      z0 = Math.min(z0, z);
      z1 = Math.max(z1, z);
    }
  const o = (v) => clamp(Math.floor((v / 32 + 0.5) * N), 0, N - 1);
  for (let j = o(z0 - 1); j <= o(z1 + 1); j++)
    for (let i = o(x0 - 1); i <= o(x1 + 1); i++)
      if (pathDist(((i + 0.5) / N - 0.5) * 32, ((j + 0.5) / N - 0.5) * 32, duong.moi) < 0.55) px[j * N + i] = 255;
  return px;
}

/** Mặt đất: lưới dày quanh suối, ao và trong trại, thưa dần ra phía đồi vì ở đó đất chỉ uốn nhẹ. */
function terrain(material) {
  const vach = (dau, cuoi, a, b, nho, to) => {
    const L = [];
    for (
      let v = dau;
      v < cuoi - 0.01;
      v += v >= a - 0.01 && v < b - 0.01 ? nho : Math.min(to, Math.max(nho, v < a ? a - v : cuoi - v))
    )
      L.push(v);
    L.push(cuoi);
    return L;
  };
  const X = vach(-42, 42, -23, 23, 0.56, 1.45),
    Z = vach(-40, 24, -10.2, 1.5, 0.36, 1.45),
    n = X.length * Z.length,
    p = new Float32Array(n * 3),
    ix = [],
    w = X.length;
  /* các hàng lưới quanh suối uốn song song theo streamZ để sườn bờ không bị răng cưa chéo; gần ao giữ lưới phẳng rồi
     kéo nhẹ đỉnh sát mép ao */
  const datZ = (x, z0) => {
    const lech = (streamZ(x) + 6.5) * (1 - smooth(1.45, 13.5, Math.abs(z0 + 6.5)));
    return z0 + lech * smooth(0.2, 3.8, aoD(x, z0 + lech * 0.4));
  };
  const caoDat = (x, z) => {
    const g = groundY(x, z),
      ds = Math.abs(z - streamZ(x)),
      da = aoD(x, z),
      yS = -0.75 * (1 - smooth(0.55, 1.35, ds)),
      tS = da < 0.4 ? 1 : smooth(1.02, 1.45, ds);
    return yS + (g - yS) * tS - 0.03 * (1 - smooth(0.85, 1.22, ds)) - 0.03 * (1 - smooth(-0.14, 0.18, da));
  };
  Z.forEach((z0, j) =>
    X.forEach((x, i) => {
      const z = datZ(x, z0);
      p.set([x, caoDat(x, z), z], (j * w + i) * 3);
      if (i && j) {
        const d = j * w + i;
        ix.push(d - w - 1, d - 1, d - w, d - 1, d, d - w);
      }
    }),
  );
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  g.setIndex(ix);
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, material);
  m.receiveShadow = true;
  m.renderOrder = 1;
  return m; // vẽ sau nhà và cây: chỗ đã bị che thì khỏi tô
}

function water() {
  const pos = [],
    col = [],
    nor = [],
    n = 140,
    xTai = (i) => {
      const u = i / n - 0.5,
        a = Math.abs(u) * 2;
      return Math.sign(u) * (a < 0.8 ? (a / 0.8) * 24 : 24 + ((a - 0.8) / 0.2) * 18);
    };
  for (let i = 0; i < n; i++) {
    const x0 = xTai(i),
      x1 = xTai(i + 1);
    const row = (x) => [-1.15, 0, 1.15].map((d) => [x, -0.3, streamZ(x) + d, Math.abs(d) / 1.15]);
    const a = row(x0),
      b = row(x1);
    for (let k = 0; k < 2; k++)
      for (const q of [a[k], a[k + 1], b[k], b[k], a[k + 1], b[k + 1]]) {
        pos.push(q[0], q[1], q[2]);
        nor.push(0, 1, 0);
        col.push(q[3], q[3], q[3]);
      }
  }
  const N = 60,
    R = AO.r + 0.2,
    rim = (i, q) => [
      AO.x + Math.cos((i / N) * 6.2832) * R * q,
      -0.3,
      AO.z + (Math.sin((i / N) * 6.2832) * R * q) / AO.k,
      q > 0.9 ? 1 : 0.15,
    ];
  for (let i = 0; i < N; i++)
    for (const T of [
      [rim(i, 0), rim(i + 1, 0.72), rim(i, 0.72)],
      [rim(i, 0.72), rim(i + 1, 0.72), rim(i, 1)],
      [rim(i, 1), rim(i + 1, 0.72), rim(i + 1, 1)],
    ])
      for (const q of T) {
        pos.push(q[0], q[1], q[2]);
        nor.push(0, 1, 0);
        col.push(q[3], q[3], q[3]);
      }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const m = new THREE.Mesh(g, mat({ water: true }));
  m.receiveShadow = true;
  return m;
}

/* ---- cây ---- */
const THONG = []; // chỗ, cỡ và chiều cao từng cây thông, để đổ bóng lên cỏ (bongThong)
/** Thông đỏ: thân cao trơ màu gạch, trên ngọn mới có mấy tầng tán dẹt lệch nhau. */
function thongDo(k, lf, x, z, s, q) {
  const y0 = groundY(x, z) - 0.05,
    ng = (q() - 0.5) * 0.5,
    H = 3.3 + q() * 0.7,
    sway = (y) => clamp((y - 1) * 0.05, 0, 0.16),
    T = [
      [ng * 0.9, H * 0.98, 0, 0.5],
      [ng * 0.7 - 0.42, H * 0.84, 0.05, 0.44],
      [ng * 0.7 + 0.46, H * 0.76, 0, 0.46],
      [ng * 0.6 - 0.3, H * 0.66, 0.12, 0.3],
    ];
  THONG.push([x, z, 0.62 * s, (H + 0.2) * s]);
  k.at(
    x,
    y0,
    z,
    0,
    () => {
      k.cyl(0.1, 0.17, H * 0.42, 9, '#7a5440', { p: [ng * 0.1, H * 0.2, 0], r: [0, 0, -ng * 0.1], sway, ao: 0.2 });
      k.cyl(0.055, 0.1, H * 0.56, 8, '#b56a42', { p: [ng * 0.46, H * 0.66, 0], r: [0, 0, -ng * 0.2], sway, ao: 0.1 });
      for (const [a, b, c] of T.slice(1)) {
        const g = [ng * 0.5, b - 0.42, 0],
          d = [a - g[0], b - g[1], c],
          l = Math.hypot(...d);
        k.cyl(0.025, 0.045, l, 6, '#a5613e', {
          p: [g[0] + d[0] / 2, g[1] + d[1] / 2, d[2] / 2],
          r: [0, 0, -Math.atan2(d[0], d[1])],
          sway,
          ao: 0.1,
          ink: false,
        });
      }
    },
    s,
  );
  for (const [a, b, c, R] of T)
    clump(k, lf, q, [x + a * s, y0 + b * s, z + c * s], R * s, K.PINE, {
      sway: (y) => sway((y - y0) / s),
      L: 0.2 * s,
      squash: 0.52,
      dense: 1.3,
      day: y0 + H * 0.55 * s,
      dinh: y0 + H * 1.1 * s,
      o: 3,
    });
}
/**
 * Cây thông: lõi sẫm thon, ngoài phủ nhiều tầng cành rủ gối lên nhau. Mỗi cây một dáng: gầy cao, thường hoặc lùn xòe.
 */
function pine(k, lf, x, z, s, r, rung) {
  const near = z > -20 && Math.abs(x) < 18,
    q = rng(Math.floor(hash(x * 3.1, z * 5.7) * 1e6) + 3);
  for (let i = near ? 90 : 60; i > 0; i--) r(); // rút đủ số như kiểu cũ để đá, cỏ, hoa dựng sau vẫn nằm nguyên chỗ
  const loai = rung ? loaiRung(x, z, hash) : null;
  if (loai !== null) {
    const [R, H] = TAM[LOAI[loai]],
      c = s * 0.92;
    rung.push([x, z, c, 1000 + loai]);
    THONG.push([x, z, R * c, H * c, true]);
    return;
  } // vài đám cây lá rộng xen giữa rừng lá kim
  if (hash(x * 2.9, z * 1.3) < 0.2) {
    thongDo(k, lf, x, z, s, q);
    return;
  }
  if (hash(x * 5.3, z * 4.1) < 0.24) s *= 0.5; // thông đỏ và cây non
  const y0 = groundY(x, z) - 0.05,
    n = new THREE.Vector3(),
    dang = q(),
    rong = (dang < 0.36 ? 0.58 : dang < 0.72 ? 0.92 : 1.2) * (0.94 + q() * 0.12),
    H = (dang < 0.36 ? 3.7 : dang < 0.72 ? 2.9 : 2.35) * (0.93 + q() * 0.14),
    nga = (q() - 0.5) * 0.16,
    ngaX = (q() - 0.5) * 0.14,
    lam = (q() - 0.5) * 0.36,
    sang = 0.84 + q() * 0.28;
  THONG.push([x, z, rong * s, (H + 0.35) * s]);
  k.at(
    x,
    y0,
    z,
    q() * 6,
    () => {
      k.cyl(0.08, 0.15, 0.8, 7, '#6d4a34', { p: [0, 0.38, 0], ink: near });
      k.cone(rong * 0.56, H * 0.96, near ? 12 : 8, '#a2a2a2', {
        tho: true,
        p: [0, 0.5 + H * 0.46, 0],
        k: K.PINE,
        ao: 0.25,
        ink: false,
        sway: (y) => clamp(y * 0.02, 0, 0.12),
      });
    },
    s,
  );
  const T = near ? 8 : 6,
    sway = (h) => 0.02 + h * 0.09;
  for (let i = 0; i < T; i++) {
    // từ dưới lên, tầng trên trùm quá nửa tầng dưới
    const u = i / (T - 1),
      R = rong * (1 - u * 0.86) * (0.95 + q() * 0.1),
      y = 0.62 + H * 0.9 * u * (1.02 - u * 0.04),
      m = Math.max(near ? 5 : 4, Math.round((near ? 11 : 7) * (1 - u * 0.62))),
      a0 = q() * 0.5,
      day = 0.8 + 0.24 * u;
    for (let j = 0; j < m; j++) {
      const a = 1.34 - ((j + 0.5 + (q() - 0.5) * 0.5) / m - 0.5) * 4.1 + a0 * 0.4,
        doc = 0.95 + u * 1.7,
        dai = R * (0.96 + q() * 0.26) + H * 0.1,
        S = (0.42 + R * 0.4) * (0.92 + q() * 0.2),
        t = sang * day * (0.72 + 0.34 * smooth(-0.6, 0.9, -Math.cos(a) * 0.7 + Math.sin(a) * 0.4) + (q() - 0.5) * 0.14);
      n.set(Math.cos(a) * 0.85, 0.5, Math.sin(a) * 0.85).normalize();
      the(
        lf,
        new THREE.Vector3(
          x + (Math.cos(a) * R * 0.2 + ngaX * u) * s,
          y0 + (y + H * 0.13) * s,
          z + (Math.sin(a) * R * 0.2 + nga * u) * s,
        ),
        n.clone(),
        S * s,
        0,
        [t * (0.95 - lam), t, t * (0.95 + lam)],
        K.PINE,
        sway(u),
        3,
        {
          flat: 0.22,
          dir: new THREE.Vector3(Math.cos(a), -doc, Math.sin(a)),
          dai: dai * s * Math.sqrt(1 + doc * doc) * 0.74,
        },
      );
    }
  }
  /* ngọn nhọn: ba cành ôm sát thân */
  for (let j = 0; j < 3; j++) {
    const a = 1.34 + (j - 1) * 1.1;
    n.set(Math.cos(a) * 0.8, 0.6, Math.sin(a) * 0.8).normalize();
    const t = sang * (1.02 + (j === 0 ? 0.1 : 0));
    the(
      lf,
      new THREE.Vector3(x + ngaX * s, y0 + (0.62 + H * 1.06) * s, z + nga * s),
      n.clone(),
      0.2 * s,
      0,
      [t * (0.95 - lam), t, t * (0.95 + lam)],
      K.PINE,
      0.11,
      3,
      { flat: 0.15, dir: new THREE.Vector3(Math.cos(a) * 0.3, -1, Math.sin(a) * 0.3), dai: 0.5 * s },
    );
  }
}
const XA = { x: -42, z: -40, w: 84, d: 64, N: 512, M: 390 }; // khung bản đồ bóng thông, khớp với kit.js
/**
 * Bóng thông trên cỏ: rừng đứng ngoài tầm bóng đổ thật nên vẽ sẵn vào một tấm nhỏ, vẽ lại khi mặt trời đã đi một quãng.
 */
function bongThong() {
  const c = document.createElement('canvas');
  c.width = XA.N;
  c.height = XA.M;
  const g = c.getContext('2d', { willReadFrequently: true }),
    px = new Uint8Array(XA.N * XA.M),
    t = new THREE.DataTexture(px, XA.N, XA.M, THREE.RedFormat);
  t.magFilter = t.minFilter = THREE.LinearFilter;
  t.unpackAlignment = 1;
  U.uBongXa.value = t;
  let cu = [9, 9];
  return (huong) => {
    const dx = -huong.x / huong.y,
      dz = -huong.z / huong.y;
    if (Math.hypot(dx - cu[0], dz - cu[1]) < 0.045) return;
    cu = [dx, dz];
    const kx = XA.N / XA.w,
      kz = XA.M / XA.d;
    g.fillStyle = '#000';
    g.fillRect(0, 0, XA.N, XA.M);
    g.globalCompositeOperation = 'lighter';
    g.fillStyle = 'rgba(255,255,255,.27)';
    for (const [x, z, R, H] of THONG)
      for (let i = 0; i < 4; i++) {
        const f = 1.02 - i * 0.17,
          X = (x - XA.x) * kx,
          Z = (z - XA.z) * kz,
          l = Math.hypot(dx, dz) || 1,
          H2 = Math.min(H, 3.4 / l),
          nx = (-dz / l) * R * f,
          nz = (dx / l) * R * f;
        g.beginPath();
        g.moveTo(X + nx * kx, Z + nz * kz);
        g.lineTo(X + dx * H2 * f * kx, Z + dz * H2 * f * kz);
        g.lineTo(X - nx * kx, Z - nz * kz);
        g.fill();
        g.beginPath();
        g.ellipse(X + 0.12 * R * kx, Z + 0.12 * R * kz, R * f * 1.34 * kx, R * f * 1.12 * kz, 0, 0, 6.3);
        g.fill();
      } // vệt tối quanh gốc rộng hơn tán một chút, để giữa trưa cây vẫn bám đất
    g.globalCompositeOperation = 'source-over';
    const d = g.getImageData(0, 0, XA.N, XA.M).data;
    for (let i = 0; i < px.length; i++) px[i] = d[i * 4];
    t.needsUpdate = true;
  };
}
/** Bụi hoa tròn sát đất. */
function bush(k, lf, r, x, z, R, hoa, o = {}) {
  clump(k, lf, r, [x, groundY(x, z) + R * 0.62, z], R, K.LEAF, {
    L: 0.17,
    W: 0.062,
    dense: 1.7,
    hoa,
    core: 0.42,
    ...o,
  });
}
/** Sậy và hoa súng quanh ao. */
function reeds(k, lf, r, sung) {
  // sung: lá súng, sen và ếch để riêng, ao đóng băng thì cất đi
  /* viền đá cuội quanh ao như tranh cũ, chừa chỗ lau mọc dày phía sau */
  for (let i = 0; i < 30; i++) {
    const a = (i / 30) * 6.2832 + (r() - 0.5) * 0.08,
      R = AO.r + 0.2 + r() * 0.06,
      x = AO.x + Math.cos(a) * R,
      z = AO.z + (Math.sin(a) * R) / AO.k;
    daReu(k, r, x, groundY(x, z) + 0.06, z, 0.15 + r() * 0.1, r() < 0.25);
  }
  for (let i = 0; i < 34; i++) {
    const a = 2.2 + r() * 3.6,
      x = AO.x + Math.cos(a) * (AO.r + 0.1 + r() * 0.35),
      z = AO.z + (Math.sin(a) * (AO.r + 0.1 + r() * 0.35)) / AO.k,
      y = groundY(x, z);
    tuft(lf, r, x, y, z, { h: 0.95, blades: 7, w: 0.045, kind: K.LEAF });
    if (i % 3 === 0) {
      const h = 0.85 + r() * 0.35;
      k.cyl(0.016, 0.02, h, 5, '#7f9a3c', { p: [x, y + h / 2, z], sway: (v) => (v - y) * 0.06 });
      k.cyl(0.05, 0.05, 0.25, 8, '#9a5a2c', { p: [x, y + h, z], sway: (v) => (v - y) * 0.06 });
    }
  }
  /* lá súng, sen hồng và hai chú ếch ngồi trên lá */
  LA_SUNG.forEach(([dx, dz, s, loai], n) => {
    const x = AO.x + dx,
      z = AO.z + dz,
      k = sung;
    k.cyl(s, s * 0.96, 0.03, 16, '#7fbf45', { p: [x, -0.27, z] });
    k.cyl(s * 0.62, s * 0.62, 0.032, 14, '#94d056', { p: [x, -0.268, z], ink: false });
    if (loai === 1)
      for (const [m, q, h, c] of [
        [8, 0.14, 0.05, '#ef7fae'],
        [6, 0.09, 0.09, '#f9a9c8'],
        [4, 0.045, 0.12, '#ffd9e6'],
      ])
        for (let i = 0; i < m; i++) {
          const a = (i / m) * 6.283 + q * 9;
          k.ball(0.075, c, {
            d: 1,
            p: [x + Math.cos(a) * q, -0.235 + h, z + Math.sin(a) * q],
            s: [0.5, 1.15, 0.42],
            r: [Math.sin(a) * (0.35 + q * 5), -a, -Math.cos(a) * (0.35 + q * 5)],
            ao: 0.1,
            ink: m === 8,
          });
        }
    if (loai === 2) {
      const g = '#6fb23a';
      k.at(x, -0.25, z, n * 1.3 - 4.2, () => {
        k.ball(0.1, g, { d: 2, p: [0, 0.075, 0], s: [1, 0.78, 1.15] });
        k.ball(0.075, '#d8e6a0', { d: 1, p: [0, 0.06, 0.06], s: [0.9, 0.7, 0.8], ink: false });
        for (const e of [-1, 1]) {
          k.ball(0.036, g, { d: 1, p: [e * 0.05, 0.165, 0.055] });
          k.ball(0.02, '#1d1a12', { d: 1, p: [e * 0.053, 0.172, 0.083], ink: false });
          k.ball(0.055, g, { d: 1, p: [e * 0.1, 0.035, -0.02], s: [0.7, 0.7, 1.4] });
        }
      });
    }
  });
}
/** Ba vòng gôn Quidditch của lũ trẻ (kim loại vàng bóng + chân đá). */
function hoops(kGold, kBase, x, z, ry) {
  kGold.at(x, groundY(x, z) - 0.05, z, ry, () => {
    for (const [dx, h] of [
      [-1.35, 2.7],
      [0, 3.5],
      [1.35, 3.0],
    ]) {
      kGold.cyl(0.05, 0.075, h, 14, '#cfa042', { p: [dx, h / 2, 0] });
      kGold.add(new THREE.TorusGeometry(0.44, 0.055, 14, 36), '#ffd152', { p: [dx, h + 0.46, 0], ao: 0.04 });
    }
  });
  kBase.at(x, groundY(x, z) - 0.05, z, ry, () => {
    for (const [dx] of [[-1.35], [0], [1.35]]) kBase.cyl(0.2, 0.24, 0.16, 12, '#a39b8f', { p: [dx, 0.08, 0] });
  });
}

/** Quầng sáng mềm quanh các ngọn nến, luôn quay mặt về máy quay. */
function quangNen(Q) {
  const m = new THREE.InstancedMesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uNight: U.uNight, uTime: U.uTime },
      vertexShader:
        'uniform float uTime; varying vec2 vUv; varying float vK; void main() { vUv = uv - .5; vec4 c = modelViewMatrix * instanceMatrix * vec4(0., 0., 0., 1.); float n = instanceMatrix[3].x*7. + instanceMatrix[3].z*5.; vK = .9 + .1*sin(uTime*7. + n)*sin(uTime*3.1 + n*2.); gl_Position = projectionMatrix * (c + vec4(position.xy*.95*vK, .12, 0.)); }',
      fragmentShader:
        'varying vec2 vUv; varying float vK; uniform float uNight; void main() { float d = 1. - min(1., length(vUv)*2.); gl_FragColor = vec4(vec3(1., .56, .17)*(d*d*.3 + pow(d, 6.)*.55)*uNight*vK, 1.); }',
    }),
    Q.length,
  );
  m.frustumCulled = false;
  m.renderOrder = 3;
  const M = new THREE.Matrix4();
  Q.forEach((q, i) => m.setMatrixAt(i, M.makeTranslation(...q)));
  return m;
}

export function buildWorld(scene, moi, art) {
  const base = mat(),
    la = laOf(),
    r = rng(11),
    k = new Kit(),
    lf = new Kit(),
    ck = new Kit(),
    cl = new Kit(),
    H = GOC.nha.clone(),
    bk = new Kit(),
    bl = new Kit(),
    dn = new Kit(),
    dx = new Kit(); // ck, cl: đá nhỏ và cỏ, tự ẩn khi có đồ đè lên. bk, bl: bụi hoa quanh nhà. dn, dx: đá lót trước cửa và chỗ xe
  const vuon = new Vuon(scene, art, moi, base),
    shade = (vuon.nenBong = [
      [H.x, H.z, 2.1, 1.6],
      [H.x + 2.7, H.z + 0.1, 0.8, 1.2],
      [H.x - 2.5, H.z - 0.1, 0.5, 1.0],
    ]);
  /* quầng sáng quanh đèn: chỉ đẩy độ sâu sau phép chiếu, không lệch tâm phối cảnh */
  vuon.quang.material.vertexShader =
    'varying vec2 vUv; void main() { vUv = uv - .5; vec4 c = modelViewMatrix * instanceMatrix * vec4(0., 0., 0., 1.); float s = length(instanceMatrix[0].xyz); vec4 p = projectionMatrix * (c + vec4(position.xy * s, 0., 0.)), q = projectionMatrix * (c + vec4(0., 0., .35, 0.)); p.z = q.z / q.w * p.w; gl_Position = p; }';
  vuon.duong = siteMap();
  vuon.cayXa = [...CAY_DAI]; // chữ cuối: cây thuộc khu đất nào, mở khu thì dọn
  for (const [x, z, q, , khu] of vuon.cayXa)
    shade.push(Object.assign([x, z, 0.24 * q, 0.24 * q, 0, 0.85, 0.95 * q], { khu }));
  scene.add(terrain(mat({ ground: true })), water());
  const xk = new Kit(),
    xl = new Kit(),
    rungLa = [];
  /* rừng thông sau đồi: đứng ngoài tầm bóng đổ, để riêng nên phóng to vào ruộng là bỏ qua được */
  for (let i = 0; i < 46; i++) {
    const x = (r() - 0.5) * 50,
      z = -16.5 - r() * 19,
      sau = z < -19,
      s = 0.95 + r() * 0.9;
    if (Math.abs(z - streamZ(x)) < 2.4) {
      for (let j = z > -20 && Math.abs(x) < 18 ? 90 : 60; j > 0; j--) r();
      continue;
    }
    pine(sau ? xk : k, sau ? xl : lf, x, z, s, r, rungLa);
  }
  for (let i = 0; i < 26; i++) {
    const sd = r() < 0.5 ? -1 : 1,
      x0 = 14 + r() * 13,
      z = 13 - r() * 27,
      x = sd * (x0 < 16.6 ? x0 + 2.6 : x0),
      s = 0.95 + r() * 0.8;
    if (Math.abs(z - streamZ(x)) < 2.4) {
      for (let j = z > -20 && Math.abs(x) < 18 ? 90 : 60; j > 0; j--) r();
      continue;
    }
    pine(k, lf, x, z, s, r, rungLa);
  }
  vuon.cayXa.push(...rungLa); // chừa đất của bốn khu mở thêm
  const sungK = new Kit();
  reeds(k, lf, r, sungK);
  const sung = sungK.mesh(base);
  scene.add(sung);
  const doBong = bongThong();
  const gkGold = new Kit(),
    gkBase = new Kit();
  hoops(gkGold, gkBase, 0, 0, 0.55);
  const gon = new THREE.Group();
  gon.add(gkGold.mesh(mat({ metal: true })), gkBase.mesh(base));
  gon.position.set(-11.6, groundY(-11.6, -7.6) - groundY(0, 0), -7.6);
  scene.add(gon);
  for (const [x, z, R, c] of [
    [H.x - 3.4, H.z + 1.2, 0.42, '#ef6f7e'],
    [H.x + 5.2, H.z + 0.9, 0.45, '#ffd35a'],
    [H.x + 4.5, H.z - 0.1, 0.55, '#c58be6'],
  ]) {
    bush(bk, bl, r, x, z, R, c);
    shade.push([x, z, R * 0.5, R * 0.5, 0, 0.8, R]);
  }
  const bongNha = [0, 1, 2, ...[-3, -2, -1].map((i) => shade.length + i)].map((i) => [
    shade[i],
    shade[i][0],
    shade[i][1],
  ]);

  /* cỏ, hoa, đá */
  for (let i = 0; i < 860; i++) {
    const x = (r() - 0.5) * 30,
      z = 12.5 - r() * 27,
      q = r();
    if (
      pathDist(x, z) < 0.75 ||
      Math.abs(z - streamZ(x)) < 1.25 ||
      aoD(x, z) < 0.45 ||
      (Math.abs(x - H.x - 0.5) < 3.9 && Math.abs(z - H.z) < 1.9) ||
      Math.hypot(x - SPOT.xe.x, z - SPOT.xe.z) < 1.1 ||
      Math.hypot(x - SPOT.tiec.x, (z - SPOT.tiec.z) * 1.4) < 1.7
    )
      continue;
    const y = groundY(x, z);
    if (q < 0.76)
      cl.vat(x, z, 0.12, () => tuft(cl, r, x, y, z, { h: 0.22 + r() * 0.2, blades: 4 + Math.floor(r() * 3) }));
    else if (q < 0.95)
      cl.vat(x, z, 0.08, () =>
        flower(cl, r, x, y, z, ['#ffcf4a', '#ff8f6b', '#fff3e0', '#c98be0'][Math.floor(r() * 4)]),
      );
    else if (STAND.some(([a, b]) => Math.hypot(x - a, z - b) < 0.9)) continue;
    else if (x > PEN.x0 && x < PEN.x1 && z > PEN.z0 && z < PEN.z1) {
      r();
      r();
      r();
    } // trong chuồng bò không để đá
    else {
      const R = 0.18 + r() * 0.2;
      if (R > 0.24) DA.push([x, z, R]);
      ck.vat(x, z, R * 0.8, () => daReu(ck, r, x, y + 0.04, z, R));
    }
  }
  for (let i = 0; i < 64; i++) {
    // đá bờ suối
    /* đá tụ thành cụm to nhỏ rồi chừa quãng trống, không xếp đều như chuỗi hạt */
    const sd = i % 2 ? 1 : -1,
      n = i >> 1,
      cum = Math.floor(n / 4),
      o = n % 4,
      /* bờ trước sân nhà là chỗ cả nhà đứng: đá nhỏ, sát nước */
      truocSan = sd < 0 && cum > 3 && cum < 7,
      x =
        -15.6 +
        cum * 4 +
        (sd > 0 ? 1.7 : 0) +
        (hash(cum, sd + 5) - 0.5) * 1.5 +
        [0, 0.5, 0.92, 1.24][o] * (0.85 + hash(i, 3) * 0.3) +
        r() * 0.1,
      z = streamZ(x) + sd * ((truocSan ? 0.98 : 1.04) + [0, 0.16, -0.04, 0.2][o] * (truocSan ? 0.4 : 1) + r() * 0.12);
    if (Math.abs(x + 1) < 0.95 || STAND.some(([a, b]) => Math.hypot(x - a, z - b) < 0.75)) continue;
    {
      const R = [0.36, 0.22, 0.29, 0.15][(o + cum) % 4] * (0.86 + r() * 0.3) * (truocSan ? 0.6 : 1);
      DA.push([x, z, R]);
      daReu(k, r, x, groundY(x, z) + 0.05, z, R);
    }
    if (i % 3 === 0) tuft(lf, r, x + 0.25, groundY(x + 0.25, z + sd * 0.18), z + sd * 0.18, { h: 0.34, blades: 6 });
  }
  {
    const q = rng(77);
    for (const [x, z, R] of DA_SUOI) {
      daReu(k, q, x, -0.3 + R * 0.1, z, R, R > 0.24);
      if (R > 0.24) daReu(k, q, x - R * 1.05, -0.34, z + R * 0.5, R * 0.48, false);
    }
  } // đá giữa dòng, có vòng bọt do bộ tô nước vẽ
  /* cỏ cao mọc thành đám, trùng với mảng cỏ sẫm mà bộ tô vẽ trên đất (kit.js, biến ba) */
  {
    const q = rng(123);
    for (let i = 0; i < 640; i++) {
      const x = (q() - 0.5) * 34,
        z = 11.5 - q() * 29,
        c = q(),
        a = q(),
        b = q();
      if (
        loang(x * 0.071 + 0.53, z * 0.071 + 0.53) < 0.585 ||
        pathDist(x, z) < 1.1 ||
        Math.abs(z - streamZ(x)) < 1.35 ||
        aoD(x, z) < 0.5 ||
        (Math.abs(x - H.x - 0.5) < 3.9 && Math.abs(z - H.z) < 1.9) ||
        Math.hypot(x - SPOT.xe.x, z - SPOT.xe.z) < 1.3 ||
        (x > PEN.x0 && x < PEN.x1 && z > PEN.z0 && z < PEN.z1)
      )
        continue;
      cl.vat(x, z, 0.14, () =>
        tuft(cl, q, x, groundY(x, z), z, {
          h: 0.24 + a * 0.17,
          blades: 4 + Math.floor(b * 3),
          w: 0.026 + c * 0.012,
          mau: [0.7, 0.9, 0.56],
        }),
      );
    }
  }
  /* cỏ mọc lại trên nền nhà và chỗ xe: nằm khuất dưới thân nhà, chỉ hiện ra khi nhà dời đi */
  {
    const q = rng(77);
    for (let i = 0; i < 74; i++) {
      const nha = i < 62,
        x = nha ? -2.05 + q() * 7 : -7.1 + q() * 1.9,
        z = nha ? -14.1 + q() * 4.05 : -10.5 + q() * 1.2,
        y = groundY(x, z),
        l = q();
      cl.vat(x, z, 0.1, () => {
        if (l < 0.8) tuft(cl, q, x, y, z, { h: 0.22 + q() * 0.2, blades: 4 + Math.floor(q() * 3) });
        else flower(cl, q, x, y, z, ['#ffcf4a', '#ff8f6b', '#fff3e0', '#c98be0'][Math.floor(q() * 4)]);
      });
    }
  }
  /* đá lót đường */
  const lat = (k0, r0, x, z) =>
    k0.vat(x, z, 0.14, () =>
      k0.cyl(0.2 + r0() * 0.08, 0.24, 0.07, 7, r0() < 0.5 ? '#c9bca8' : '#b8ab98', {
        p: [x, 0.02, z],
        r: [0, r0() * 6, 0],
        jit: 0.25,
        s: [1.15, 1, 0.85],
      }),
    );
  for (const P of [PATH.slice(1, 5), PATH.slice(4), PATH2, PATH3])
    for (let i = 1; i < P.length; i++) {
      const [ax, az] = P[i - 1],
        [bx, bz] = P[i],
        n = Math.round(Math.hypot(bx - ax, bz - az) / 0.55);
      for (let j = 0; j < n; j++) {
        const t = (j + 0.5) / n,
          x = ax + (bx - ax) * t + (r() - 0.5) * 0.3,
          z = az + (bz - az) * t + (r() - 0.5) * 0.12;
        if (Math.abs(z - streamZ(x)) < 1.9) continue;
        lat(P === PATH3 ? dx : P[0] === PATH[4] ? dn : ck, r, x, z);
      }
    }
  const nap = mat({ che: true }),
    stat = k.mesh(base);
  scene.add(
    xk.mesh(base, { cast: false, ink: false }),
    xl.mesh(la, { cast: false, ink: false }),
    stat,
    lf.mesh(la, { cast: false, ink: false }),
    ck.mesh(nap, { cast: false, ink: false }),
    cl.mesh(nap, { cast: false, ink: false }),
  );

  const bui = new THREE.Group(),
    cuaNha = dn.mesh(nap, { cast: false, ink: false }),
    cuaXe = dx.mesh(nap, { cast: false, ink: false });
  bui.add(bk.mesh(base), bl.mesh(la, { cast: false, ink: false }));
  scene.add(bui, cuaNha, cuaXe);

  /* ---- Hang Sóc, đổi theo từng đơn ---- */
  const nha = new THREE.Group(),
    mo = new THREE.Group(),
    tiec = new THREE.Group(),
    dongG = new THREE.Group(),
    tang = new THREE.Group();
  nha.position.copy(H);
  nha.scale.setScalar(NHA);
  nha.add(moi.than, moi.mai, dongG, mo, tiec, tang);
  tang.position.set(0, 4.45, 0);
  moi.tang.position.set(0, -4.45, 0);
  tang.add(moi.tang);
  mo.add(moi.mo);
  tiec.add(moi.hien);
  dongG.add(moi.dong);
  /* thùng heo: gỡ khối heo nướng cũ trong máng (giữ thùng và gối), dựng heo mới hồng sáng ngẩng mặt nhìn máy quay */
  {
    const g = moi.mo.geometry,
      I =
        g.index
          .array; /* con heo cũ là đúng một đoạn liền trong lưới gò: tam giác 1566 tới 2242, viền mực đỉnh 5676 tới 7611. Nướng lại lưới gò thì phải dò lại hai đoạn này */
    if (I.length !== 10308) console.error('lưới gò đã đổi: dò lại đoạn heo cũ trong world.js');
    else {
      const L = new I.constructor(I.length - (2243 - 1566) * 3);
      L.set(I.subarray(0, 1566 * 3));
      L.set(I.subarray(2243 * 3), 1566 * 3);
      g.setIndex(new THREE.BufferAttribute(L, 1));
      moi.mo.traverse((m) => {
        if (!m.laVien) return;
        const { aN1, aN2 } = m.geometry.attributes;
        for (let i = 5676; i < 7612; i++) {
          aN1.setXYZ(i, 0, 0, 0);
          aN2.setXYZW(i, 0, 0, 0, 1);
        }
        aN1.needsUpdate = aN2.needsUpdate = true;
      });
    }
    const th = new Kit(),
      dh = new Kit(),
      hong = '#f0a79a',
      mom = '#e58a80';
    th.ball(0.35, hong, {
      d: 3,
      sm: true,
      p: [2.21, 0.59, 1.16],
      s: [0.78, 0.66, 1.08],
      r: [0.08, -0.14, 0],
      ao: 0.14,
    });
    for (const [x, z, ry] of [
      [1.96, 1.63, -0.15],
      [2.28, 1.74, 0.22],
    ]) {
      th.ball(0.082, hong, { d: 2, sm: true, p: [x, 0.61, z], s: [0.85, 0.72, 1.45], r: [0.18, ry, 0], ao: 0.1 });
      th.ball(0.048, '#d47c72', {
        d: 1,
        sm: true,
        p: [x + Math.sin(ry) * 0.08, 0.595, z + 0.09],
        s: [0.95, 0.78, 0.9],
        ao: 0.06,
        ink: false,
      });
    }
    dh.ball(0.256, hong, { d: 3, sm: true, p: [0, 0, 0], s: [1.02, 0.98, 0.98], ao: 0.13 });
    dh.ball(0.122, mom, { d: 2, sm: true, p: [0, -0.032, 0.215], s: [1.1, 0.88, 0.62], ao: 0.06 });
    for (const s of [-1, 1]) {
      dh.ball(0.025, '#4d1f1d', {
        d: 1,
        sm: true,
        p: [s * 0.045, -0.03, 0.282],
        s: [0.82, 1.18, 0.5],
        ao: 0,
        ink: false,
      });
      dh.ball(0.038, '#241312', {
        d: 1,
        sm: true,
        p: [s * 0.112, 0.096, 0.21],
        s: [0.95, 1.08, 0.65],
        ao: 0,
        ink: false,
      });
      dh.ball(0.014, '#ffffff', { d: 0, p: [s * 0.112 + 0.012, 0.11, 0.234], ao: 0, ink: false });
      dh.ball(0.082, hong, {
        d: 2,
        sm: true,
        p: [s * 0.185, 0.175, 0.02],
        s: [1.05, 0.65, 0.9],
        r: [0.25, s * 0.2, -s * 0.35],
        ao: 0.1,
      });
      dh.ball(0.125, hong, {
        d: 2,
        sm: true,
        p: [s * 0.248, 0.112, 0.115],
        s: [0.95, 0.34, 1.18],
        r: [0.62, s * 0.28, -s * 0.52],
        ao: 0.1,
      });
      dh.ball(0.078, mom, {
        d: 1,
        sm: true,
        p: [s * 0.252, 0.096, 0.126],
        s: [0.82, 0.22, 0.95],
        r: [0.62, s * 0.28, -s * 0.52],
        ao: 0,
        ink: false,
      });
    }
    const dauHeo = dh.mesh(base);
    dauHeo.position.set(2.14, 0.79, 1.52);
    dauHeo.rotation.set(-0.46, 0.2, 0, 'YXZ');
    mo.add(th.mesh(base), dauHeo);
  }
  /* lót ván tối bên trong tháp: mặt tường khuất dưới mái đã lược bớt cho nhẹ, cảnh truyện hạ máy quay xuống thấp thì
     nhìn xuyên qua đó. Số đo theo XA, XB, ZA, ZB, Y1..Y3 trong blender/hangsoc.py */
  const lot = (y0, y1) => {
    const q = new Kit();
    q.box(2.24, y1 - y0, 1.77, '#4a3220', { p: [-0.02, (y0 + y1) / 2, 0.505], ink: false, ao: 0 });
    const m = q.mesh(base, { cast: false, ink: false });
    m.position.z = -0.4;
    m.rotation.y = -0.5;
    m.scale.set(0.93, 1.023, 0.93);
    return m;
  };
  for (const [q, a, b] of [
    [moi.than, 2.2, 4.4],
    [moi.tang, 4.4, 5.86],
  ]) {
    const m = lot(a, b);
    m.laLot = true;
    q.add(m);
  }
  const truoc = (x, y, z = 2.2) => [0.93 * (0.878 * x - 0.479 * z), y, 0.93 * (0.479 * x + 0.878 * z) - 0.4]; // chỗ trước mặt nhà: nhà đặt chéo 0,5 rad trong khoảnh sân
  const vine = new Kit(),
    core = new Kit(); // dây leo và cỏ dại lúc nhà bỏ trống
  for (let i = 0; i < 12; i++)
    clump(
      core,
      vine,
      r,
      truoc(i < 6 ? -2.0 + r() * 0.4 : 1.65 + r() * 0.4, 0.3 + (i % 6) * 0.3),
      0.19 + r() * 0.1,
      K.LEAF,
      { L: 0.19, W: 0.07, dense: 3, core: 0.4 },
    );
  for (let i = 0; i < 12; i++) {
    const [x, , z] = truoc(-2.1 + i * 0.38, 0, 2.35 + r() * 0.5);
    tuft(vine, r, x, 0, z, { h: 0.6, blades: 6, w: 0.045 });
  }
  dongG.add(core.mesh(base), vine.mesh(la, { cast: false, ink: false }));
  const hk = new Kit(),
    hl = new Kit(); // hồng leo bên hiên và chậu hoa đêm tiệc
  for (let i = 0; i < 9; i++)
    clump(
      hk,
      hl,
      r,
      truoc(1.95 + Math.sin(i * 1.7) * 0.14 + (i > 6 ? -0.2 * (i - 6) : 0), 0.3 + i * 0.16, 2.16 + (i > 5 ? 0.12 : 0)),
      0.17 + r() * 0.07,
      K.LEAF,
      { L: 0.13, W: 0.05, dense: 3, core: 0.4, hoa: '#f0607a' },
    );
  mo.add(hk.mesh(base, { cast: false }), hl.mesh(la, { cast: false, ink: false }));
  const pk = new Kit(),
    pl = new Kit();
  for (const [x, z, c] of [
    [-2.1, 1.9, '#ef6f7e'],
    [1.75, 2.35, '#ffd35a'],
  ])
    clump(pk, pl, r, [x, 0.62, z], 0.38, K.LEAF, { L: 0.16, W: 0.06, dense: 2, hoa: c });
  tiec.add(pk.mesh(base, { cast: false }), pl.mesh(la, { cast: false, ink: false }));

  /* đêm tiệc: nến lơ lửng và dây cờ hai màu đỏ vàng */
  const hoi = new THREE.Group(),
    nen = [];
  for (let g = 0; g < 3; g++) {
    const c = new Kit(),
      Q = [];
    for (let i = 0; i < 6; i++) {
      const u = (i * 3 + g + 0.5) / 18,
        x = 1.15 + u * 4.2,
        y = 3.3 + r() * 1.15,
        z = 1.9 + r() * 1.7,
        h = 0.2 + r() * 0.12;
      r();
      /* thân nến sáp, phía trên hửng sáng vì gần lửa */
      c.cyl(0.042, 0.047, h, 8, '#c9b594', {
        p: [x, y, z],
        ao: 0.62,
      });
      c.cyl(0.043, 0.043, 0.05, 8, '#b98a4e', { p: [x, y + h / 2 - 0.02, z], ao: 0.3, k: K.GLOW, ink: false });
      c.cyl(0.006, 0.006, 0.04, 4, '#3a2414', { p: [x, y + h / 2 + 0.02, z], ink: false });
      /* ngọn lửa: vỏ cam, lõi trắng vàng */
      const f = y + h / 2 + 0.1;
      c.ball(0.05, '#f08a24', { d: 1, p: [x, f - 0.012, z], s: [0.85, 1, 0.85], k: K.GLOW, ao: 0, ink: false });
      c.cone(0.042, 0.13, 8, '#f08a24', { p: [x, f + 0.07, z], k: K.GLOW, ao: 0, ink: false });
      c.ball(0.03, '#fff0b8', { d: 1, p: [x, f - 0.004, z + 0.028], s: [0.8, 1.5, 0.8], k: K.GLOW, ao: 0, ink: false });
      Q.push([x, f + 0.01, z]);
    }
    const m = c.mesh(mat(), { cast: false });
    m.add(quangNen(Q));
    nen.push(m);
    hoi.add(m);
  }
  const co = new Kit(),
    day = (a, b, n, sag) => {
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5) / n,
          p = [0, 1, 2].map((j) => a[j] + (b[j] - a[j]) * t);
        p[1] -= Math.sin(t * Math.PI) * sag;
        co.cone(0.13, 0.27, 3, i % 2 ? '#f2b53a' : '#a8322e', {
          p: [p[0], p[1] - 0.14, p[2]],
          r: [Math.PI, 0, 0],
          s: [1, 1, 0.25],
          ink: false,
        });
        const q = (u) => {
            const w = [0, 1, 2].map((j) => a[j] + (b[j] - a[j]) * u);
            w[1] -= Math.sin(u * Math.PI) * sag;
            return new THREE.Vector3(...w);
          },
          A = q(i / n),
          B = q((i + 1) / n),
          d = B.clone().sub(A),
          L = d.length(),
          e = new THREE.Euler().setFromQuaternion(
            new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()),
          );
        co.cyl(0.014, 0.014, L * 1.02, 5, '#7a4a28', {
          p: A.add(B).multiplyScalar(0.5).toArray(),
          r: [e.x, e.y, e.z],
          ink: false,
        });
      }
    };
  co.cyl(0.045, 0.06, 2.9, 8, '#8a5b36', { p: [6.7, 1.42, 1.7] });
  day([2.72, 2.42, -0.3], [6.7, 2.85, 1.7], 16, 0.42);
  /* buộc từ góc mái sau bảng tên, không vắt ngang chữ */
  hoi.add(co.mesh(mat()));
  nha.add(hoi);
  const warm = new THREE.PointLight('#ffb35c', 0, 12, 1.6);
  warm.position.set(1.9, 2.3, 5.0);
  nha.add(warm);
  scene.add(nha);

  /* ---- nhà kho, xe bay của bác Arthur, chuồng gà ---- */
  const xe = new THREE.Group();
  xe.add(moi.xe);
  xe.position.copy(SPOT.xe);
  scene.add(moi.kho, moi.ga, xe);
  const ke = new Kit();
  for (let i = 0; i < 2; i++)
    ke.box(0.3, 0.16, 0.62, i ? '#a9774a' : '#8a5b36', { p: [0.52, 0.09 + i * 0.13, 0], r: [0, (i - 0.5) * 0.2, 0] });
  const ban = new THREE.Group();
  ban.add(ke.mesh(base));
  ban.position.copy(SPOT.xe);
  ban.rotation.y = XE0;
  scene.add(ban);
  /* ---- dời nhà và chỗ đậu xe ---- */
  const chanNha = (x, z) =>
    Math.min(
      ...[
        [-2, 1.6],
        [0.5, 1.9],
        [3, 1.6],
        [-2, -1.4],
        [3, -1.4],
      ].map(([a, b]) => groundY(x + a, z + b)),
    );
  /** Đặt khối nhà ở (x, z). Chỉ đổi hình; các mốc trong SPOT do doiCho lo. */
  const datNha = (x, z, cao = 0) => {
    const xa = Math.hypot(x - GOC.nha.x, z - GOC.nha.z) > 0.001,
      y = (xa ? chanNha(x, z) : 0) + cao;
    nha.position.set(x, y, z);
    bui.position.set(x - GOC.nha.x, y, z - GOC.nha.z);
  };
  /** Nhà hoặc xe tới chỗ mới: dời mốc, bóng nền, lối đất và đá lót. Trả về true nếu có gì đổi. */
  const doiCho = (k, x, z) => {
    const g = GOC[k],
      tron = (v) => (Math.abs(v) < 0.001 ? 0 : v),
      a = tron(x - g.x),
      b = tron(z - g.z);
    if (a === dich[k][0] && b === dich[k][1]) return false;
    dich[k][0] = a;
    dich[k][1] = b;
    const cao = a || b ? (k === 'nha' ? chanNha(x, z) : groundY(x, z)) : 0;
    for (const q of THEO[k]) SPOT[q].set(GOC[q].x + a, GOC[q].y + (q === 'cu' ? cao : 0), GOC[q].z + b);
    if (k === 'nha') {
      cuaNha.visible = !a && !b;
      for (const [o, u, w] of bongNha) {
        o[0] = u + a;
        o[1] = w + b;
      }
    } else {
      cuaXe.visible = !a && !b;
      ban.position.set(x, cao, z);
    }
    veLoi();
    vuon.duong = siteMap();
    vuon.loiMoi = loiMoi();
    return true;
  };
  /** Lối tới cửa cối xay, nhà kính, sân bóng, bãi cừu: đổi chỗ thì vẽ lại. */
  let khoaLoi = '';
  const loiToi = (L) => {
    const k = L.map((P) => P.map((p) => p.map((v) => v.toFixed(1)))).join('|');
    if (k === khoaLoi) return;
    khoaLoi = k;
    loiMon = L;
    veLoi();
    vuon.duong = siteMap();
    vuon.loiMoi = loiMoi();
  };
  /** Bóng nền của nhà: cất đi lúc nhà đang nhấc trên tay. */
  const bongDuoi = (co) => {
    for (const [o] of bongNha) o.an = !co;
  };
  /** Đá lót cho lối mới, chừa những ô đã có đồ. kin(x, z): chỗ đó có món nào không. */
  let daMoi = null;
  const latDa = (kin) => {
    if (daMoi) {
      scene.remove(daMoi);
      daMoi.geometry.dispose();
      daMoi = null;
    }
    if (!duong.moi.length) return;
    const q = rng(5),
      dk = new Kit();
    let n = 0;
    for (const P of duong.moi)
      for (let i = 1; i < P.length; i++) {
        const [ax, az] = P[i - 1],
          [bx, bz] = P[i],
          m = Math.max(1, Math.round(Math.hypot(bx - ax, bz - az) / 0.55));
        for (let j = 0; j < m; j++) {
          const t = (j + 0.5) / m,
            x = ax + (bx - ax) * t + (q() - 0.5) * 0.3,
            z = az + (bz - az) * t + (q() - 0.5) * 0.12;
          if (kin(x, z) || Math.abs(z - streamZ(x)) < 1.4) continue;
          const y = groundY(x, z);
          dk.at(0, y, 0, 0, () => lat(dk, q, x, z));
          n++;
        }
      }
    if (n) {
      daMoi = dk.mesh(base, { cast: false, ink: false });
      scene.add(daMoi);
    }
  };
  /**
   * Bàn tiệc, ghế, dây phơi, thùng heo, ủng trước hiên đang chiếm những ô nào: soi từ chính khối của chúng, để cả nhà
   * không đi xuyên qua.
   */
  let chanSan = null;
  const doSan = () => {
    if (!chanSan) {
      chanSan = [mo, tiec].map((g) => {
        const Q = new Map(),
          v = new THREE.Vector3(),
          M = new THREE.Matrix4();
        g.traverse((m) => {
          const p = m.geometry?.attributes?.position;
          if (!p) return;
          M.identity();
          for (let o = m; o && o !== nha; o = o.parent) {
            o.updateMatrix();
            if (o !== g) M.premultiply(o.matrix);
          }
          for (let i = 0; i < p.count; i++) {
            v.fromBufferAttribute(p, i).applyMatrix4(M).multiplyScalar(NHA);
            if (v.y > 0.12 && v.y < 1.5) {
              const c = `${Math.round(v.x * 5)},${Math.round(v.z * 5)}`;
              Q.set(c, [v.x, v.z, v.y > 0.95 || Q.get(c)?.[2]]);
            }
          }
        });
        return [g, [...Q.values()]];
      });
    }
    const O = new Map(),
      cao = new Set();
    for (const [g, L] of chanSan)
      if (g.visible)
        for (const [x, z, t] of L) {
          const c = vuon.nav.cell(x + nha.position.x, z + nha.position.z);
          O.set(`${c}`, c);
          if (t) cao.add(vuon.nav.ten(...c));
        }
    vuon.nav.caoSan = cao;
    return [...O.values()];
  };
  /** Mỗi khung: bóng rừng thông theo mặt trời; ao đóng băng thì cất lá súng và ếch. */
  const troi = (huong, dam, dt = 0) => {
    hienMatDat(dt);
    doBong(huong);
    U.uBongDam.value = dam;
    sung.visible = U.uSnow.value < 0.35;
  };
  vuon.nav.da =
    DA; /* Dây áo len R F G H của nhà Weasley: trại bạn do máy dựng thì cất đi. Hộp số đo theo dây phơi trong blender/hangsoc.py. */
  const aoLen = (v) =>
    moi.mo.traverse((m) => {
      const g = m.geometry,
        p = g?.attributes?.position;
      if (!p || !g.index || (v && !m.aoDu)) return;
      const trong = (i) => {
        const x = p.getX(i),
          y = p.getY(i),
          z = p.getZ(i);
        return x > 3.2 && x < 6 && z > 1.4 && z < 2.1 && y < 1.8;
      };
      if (m.laVien) {
        /* viền mực: nét nào thuộc dây phơi thì xóa hướng mặt, bộ tô tự bỏ qua */
        const { aN1, aN2 } = g.attributes;
        m.aoDu ??= [aN1.array.slice(), aN2.array.slice()];
        aN1.array.set(m.aoDu[0]);
        aN2.array.set(m.aoDu[1]);
        if (!v)
          for (let i = 0; i < p.count; i++)
            if (trong(i)) {
              aN1.setXYZ(i, 0, 0, 0);
              aN2.setXYZW(i, 0, 0, 0, 1);
            }
        aN1.needsUpdate = aN2.needsUpdate = true;
        return;
      }
      if (!m.aoDu) {
        m.aoDu = g.index;
        const I = g.index.array,
          L = [];
        for (let i = 0; i < I.length; i += 3)
          if (!(trong(I[i]) && trong(I[i + 1]) && trong(I[i + 2]))) L.push(I[i], I[i + 1], I[i + 2]);
        m.aoBot = new THREE.BufferAttribute(new I.constructor(L), 1);
      }
      g.setIndex(v ? m.aoDu : m.aoBot);
    });
  return {
    aoLen,
    doSan,
    troi,
    datNha,
    doiCho,
    loiToi,
    bongDuoi,
    latDa,
    bui,
    base,
    vuon,
    gon,
    nha,
    mo,
    tiec,
    hoi,
    nen,
    dongG,
    tang,
    moi,
    warm,
    xe,
    ban,
    stat,
  };
}
/** Góc đậu của xe và độ thấp của mái khi chưa có tầng ba. */
export const NHA = 0.9,
  XE0 = 0.75,
  HA = [0, -1.43, 0];
