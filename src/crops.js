// Các luống đất: mỗi cây là một thể hiện riêng nên cắt tới đâu cây rụng tới đó.
import * as THREE from '../vendor/three.min.js';
import { K, Kit, U, mat, rng, hash, lerp, clamp, smooth, ease, inkOf } from './kit.js';
import { fan, leaf, spindle } from './foliage.js';
import { CROPS, ITEMS, MAX_PLOTS, center } from './rules.js';
import { GIONG } from './laigiong.js';

const UP = new THREE.Vector3(0, 1, 0),
  MAU = Object.fromEntries(
    Object.entries(GIONG).map(([id, g]) => {
      const c = new THREE.Color(g[3]);
      return [id, [c.r, c.g, c.b]];
    }),
  );
export const mauGiong = (id) => MAU[id] ?? null;
export const SIZE = 2.72;
const GRID = { lua: 5, dau: 5, bi: 3, man: 4, ken: 6, nhay: 4, dautay: 5, sam: 3 };
const HANG_Z = { lua: 9 };
const REACH = { lua: 0.62, dau: 0.6, bi: 0.72, man: 0.62, ken: 0.55, nhay: 0.62, dautay: 0.6, sam: 0.74 };
const LE = { lua: 0.52, dau: 0.52, bi: 0.95, man: 0.72, ken: 0.55, nhay: 0.75, dautay: 0.6, sam: 0.92 }; // khoảng chừa quanh mép luống

/** Lá mềm có sống giữa, hai nửa hai sắc xanh, mép bầu tròn và cong rủ tự nhiên. */
function laMem(
  k,
  x,
  y,
  z,
  a,
  {
    L = 0.17,
    W = 0.08,
    cong = 0.045,
    ru = 0.055,
    khum = 0.016,
    nghieng = 0.22,
    c1 = '#529a42',
    c2 = '#39782f',
    r1 = c1,
    r2 = c2,
    gan = null,
    ganR = gan,
    gon = false,
    sway = () => 0,
  } = {},
) {
  const hx = Math.cos(a),
    hz = Math.sin(a),
    nx = -hz,
    nz = hx,
    sw = typeof sway === 'function' ? sway(y + cong) : sway;
  const T = [0, 0.24, 0.36, 0.54, 0.72, 0.84, 1],
    R = T.map((t) => L * t * (1 - 0.13 * t * t)),
    Y = T.map((t) => Math.sin(t * Math.PI * 0.82) * cong - t * t * ru);
  const aP = k.a,
    kd = (6 + hash(k.dem, 5) * 0.9) / 4,
    cl1 = new THREE.Color(),
    cl2 = new THREE.Color(),
    cr1 = new THREE.Color(),
    cr2 = new THREE.Color(),
    cg = new THREE.Color(),
    cgr = new THREE.Color();
  const dat = (px, py, pz, ux, uy, uz, m, mr, u, w) => {
    const l = Math.hypot(ux, uy, uz) || 1;
    aP.position.push(px, py, pz);
    aP.normal.push(ux / l, uy / l, uz / l, 0);
    aP.mau.push(m.r, m.g, m.b, sw / 2);
    aP.aRipe.push(mr.r, mr.g, mr.b);
    aP.aFruit.push(0, 0, 0, 0);
    aP.aT.push(u, 9, w, 9);
    aP.vien.push(0, 0, 0, kd);
  };
  for (const s of [1, -1]) {
    const d = k.dinh;
    cl1.set(s > 0 ? c1 : c2);
    cr1.set(s > 0 ? r1 : r2);
    if (gon) {
      /* bản gọn cho bụi nhiều lá: xa 3 tam giác mỗi nửa vẫn bầu tròn, gần thêm 2 tam giác bo mịn mép */
      for (const idx of [0, 3, 6]) {
        const t = T[idx],
          doc =
            idx < 6
              ? (Y[idx + 1] - Y[Math.max(0, idx - 1)]) / Math.max(0.03, R[idx + 1] - R[Math.max(0, idx - 1)])
              : -0.4,
          sang = 0.84 + 0.17 * Math.sin(t * Math.PI * 0.85);
        cl2.copy(cl1).multiplyScalar(sang);
        cr2.copy(cr1).multiplyScalar(sang);
        dat(
          x + hx * R[idx],
          y + Y[idx],
          z + hz * R[idx],
          nx * s * nghieng - hx * doc * 0.45,
          1,
          nz * s * nghieng - hz * doc * 0.45,
          cl2,
          cr2,
          t * L,
          0,
        );
      }
      for (const [idx, w] of [
        [1, 0.84],
        [3, 1],
        [5, 0.7],
      ]) {
        const t = T[idx],
          doc = (Y[idx + 1] - Y[idx - 1]) / Math.max(0.03, R[idx + 1] - R[idx - 1]),
          ha = khum * w * (0.35 + 0.65 * Math.sin(t * Math.PI)),
          sang = 0.78 + 0.21 * t;
        cl2.copy(cl1).multiplyScalar(sang);
        cr2.copy(cr1).multiplyScalar(sang);
        dat(
          x + hx * R[idx] + nx * s * W * w,
          y + Y[idx] - ha,
          z + hz * R[idx] + nz * s * W * w,
          nx * s * (nghieng + 0.16) - hx * doc * 0.45,
          0.96,
          nz * s * (nghieng + 0.16) - hz * doc * 0.45,
          cl2,
          cr2,
          t * L,
          s * W * w,
        );
      }
      if (s > 0) {
        k.ix[1].push(d, d + 4, d + 1, d + 1, d + 4, d + 2);
        k.ix[0].push(d, d + 3, d + 4);
        k.ix[2].push(d, d + 3, d + 4, d + 4, d + 5, d + 2);
      } else {
        k.ix[1].push(d, d + 1, d + 4, d + 1, d + 2, d + 4);
        k.ix[0].push(d, d + 4, d + 3);
        k.ix[2].push(d, d + 4, d + 3, d + 4, d + 2, d + 5);
      }
      k.dem += 6;
      continue;
    }
    const SONG = [0, 2, 4, 6],
      MEP = [
        [1, 0.84],
        [3, 1],
        [5, 0.68],
      ];
    for (const idx of SONG) {
      const t = T[idx],
        doc =
          idx < 6
            ? (Y[idx + 1] - Y[Math.max(0, idx - 1)]) / Math.max(0.03, R[idx + 1] - R[Math.max(0, idx - 1)])
            : -0.4;
      const sang = 0.84 + 0.18 * Math.sin(t * Math.PI * 0.85);
      cl2.copy(cl1).multiplyScalar(sang);
      cr2.copy(cr1).multiplyScalar(sang);
      if (gan) {
        cl2.lerp(cg.set(gan), 0.38 * (1 - t * 0.45));
        cr2.lerp(cgr.set(ganR), 0.38 * (1 - t * 0.45));
      }
      dat(
        x + hx * R[idx],
        y + Y[idx],
        z + hz * R[idx],
        nx * s * nghieng - hx * doc * 0.45,
        1,
        nz * s * nghieng - hz * doc * 0.45,
        cl2,
        cr2,
        t * L,
        0,
      );
    }
    for (const [idx, w] of MEP) {
      const t = T[idx],
        doc = (Y[idx + 1] - Y[idx - 1]) / Math.max(0.03, R[idx + 1] - R[idx - 1]),
        ha = khum * w * (0.35 + 0.65 * Math.sin(t * Math.PI));
      const sang = 0.78 + 0.22 * t;
      cl2.copy(cl1).multiplyScalar(sang);
      cr2.copy(cr1).multiplyScalar(sang);
      dat(
        x + hx * R[idx] + nx * s * W * w,
        y + Y[idx] - ha,
        z + hz * R[idx] + nz * s * W * w,
        nx * s * (nghieng + 0.16) - hx * doc * 0.45,
        0.96,
        nz * s * (nghieng + 0.16) - hz * doc * 0.45,
        cl2,
        cr2,
        t * L,
        s * W * w,
      );
    }
    if (s > 0)
      k.ix[1].push(d, d + 4, d + 1, d + 4, d + 5, d + 1, d + 1, d + 5, d + 2, d + 5, d + 6, d + 2, d + 2, d + 6, d + 3);
    else
      k.ix[1].push(d, d + 1, d + 4, d + 1, d + 5, d + 4, d + 1, d + 2, d + 5, d + 2, d + 6, d + 5, d + 2, d + 3, d + 6);
    k.dem += 7;
  }
  if (gan) {
    const d = k.dinh;
    cg.set(gan);
    cgr.set(ganR);
    for (let q = 0; q < 3; q++) {
      const idx = q * 2,
        t = T[idx],
        wg = W * (0.14 - q * 0.04),
        nang = 0.008 * (1 - q * 0.25),
        sang = 0.94 + q * 0.04;
      for (const s of [-1, 1]) {
        cl2.copy(cg).multiplyScalar(sang);
        cr2.copy(cgr).multiplyScalar(sang);
        dat(
          x + hx * R[idx] + nx * s * wg,
          y + Y[idx] + nang,
          z + hz * R[idx] + nz * s * wg,
          0,
          1,
          0,
          cl2,
          cr2,
          t * L,
          s * wg,
        );
      }
    }
    cl2.copy(cg).multiplyScalar(0.98);
    cr2.copy(cgr).multiplyScalar(0.98);
    dat(x + hx * R[6], y + Y[6] + 0.003, z + hz * R[6], 0, 1, 0, cl2, cr2, L, 0);
    k.ix[1].push(d, d + 1, d + 2, d + 1, d + 3, d + 2, d + 2, d + 3, d + 4, d + 3, d + 5, d + 4, d + 4, d + 5, d + 6);
    k.dem += 5;
  }
}

const CO_LUA = 'C',
  CO_BONG = { A: [0.055, 0.2], B: [0.066, 0.23], C: [0.09, 0.288] };
/** Bông lúa hoạt hình đầy đặn: năm cặp hạt phồng to so le rõ răng cưa hai bên, đầu bông có chùm râu gọn. */
function bongLua(gan, [W, L] = CO_BONG[CO_LUA]) {
  const p = [],
    nr = [],
    cl = [],
    ix = [],
    day = (x, y, z, a, b, c, loai) => {
      const l = Math.hypot(a, b, c) || 1;
      p.push(x, y, z);
      nr.push(a / l, b / l, c / l);
      cl.push(loai);
    };
  for (let k = 0; k < 10; k++) {
    const s = k % 2 ? 1 : -1,
      cap = k >> 1,
      t = k / 9,
      y0 = -L + (cap * 0.365 + (k % 2) * 0.14) * L,
      gh = 0.52 * L,
      w = 0.88 + 0.15 * Math.sin(Math.PI * (0.15 + 0.72 * t)),
      d = p.length / 3;
    if (gan) {
      day(s * 0.04 * W, y0, -0.04 * W, -s * 0.15, -0.55, 0.35, 0);
      day(s * 0.08 * W * w, y0 + gh * 0.54, 0.26 * W * w, -s * 0.1, 0.15, 0.85, 0);
      day(s * 0.52 * W * w, y0 + gh * 0.48, 0.92 * W * w, s * 0.28, 0.32, 0.9, 2);
      day(s * 0.98 * W * w, y0 + gh * 0.38, 0.2 * W * w, s * 0.82, -0.1, 0.55, 1);
      day(s * 1.02 * W * w, y0 + gh * 0.76, 0.16 * W * w, s * 0.72, 0.48, 0.5, 2);
      day(s * 0.46 * W * w, y0 + gh * 0.48, -0.66 * W * w, s * 0.35, 0.1, -0.9, 0);
      for (const [a, b, c] of [
        [0, 3, 2],
        [3, 4, 2],
        [4, 1, 2],
        [0, 2, 1],
        [0, 5, 3],
        [3, 5, 4],
        [4, 5, 1],
        [0, 1, 5],
      ])
        ix.push(d + a, d + (s > 0 ? b : c), d + (s > 0 ? c : b));
    } else {
      day(s * 0.08 * W, y0, 0, -s * 0.15, -0.5, 0.4, 0);
      day(s * 1.04 * W * w, y0 + gh * 0.66, 0.12 * W, s * 0.78, 0.35, 0.5, 1);
      day(s * 0.5 * W * w, y0 + gh * 0.48, 0.9 * W * w, s * 0.25, 0.32, 0.91, 2);
      day(s * 0.46 * W * w, y0 + gh * 0.48, -0.65 * W * w, s * 0.35, 0.1, -0.9, 0);
      for (const [a, b, c] of [
        [0, 1, 2],
        [2, 1, 3],
        [3, 1, 0],
        [0, 2, 3],
      ])
        ix.push(d + a, d + (s > 0 ? b : c), d + (s > 0 ? c : b));
    }
  }
  const RAU = gan
      ? [
          [-0.52, 0.38, -0.78, 0.38],
          [0.52, 0.52, 0.78, 0.4],
          [-0.36, 0.72, -0.54, 0.42],
          [0.36, 0.84, 0.54, 0.42],
          [-0.04, 0.96, -0.08, 0.44],
        ]
      : [
          [-0.45, 0.55, -0.68, 0.4],
          [0.45, 0.72, 0.68, 0.4],
          [0, 0.95, -0.05, 0.43],
        ],
    q = (gan ? 0.1 : 0.14) * W;
  for (const [x0, ty, x1, dy] of RAU) {
    const d = p.length / 3,
      y0 = ty * L;
    day(x0 * W - q * 0.5, y0, 0.14 * W + q, 0, 0.45, 0.89, 1);
    day(x0 * W + q * 0.5, y0, 0.14 * W - q, 0, 0.45, 0.89, 1);
    day(x1 * W, y0 + dy * L, 0.2 * W, 0, 0.5, 0.86, 2);
    ix.push(d, d + 2, d + 1, d, d + 1, d + 2);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nr, 3));
  g.setIndex(ix);
  g.loai = cl;
  return g;
}
/* mỗi bông ngả một hướng và một độ riêng: ngả cùng chiều thì cả luống trông như tấm đan */
const LUA_HUONG = [0.76, 2.38, 1.56, -1.02, -2.14],
  LUA_NGA = [0.36, 0.43, 0.45, 0.33, 0.41];
function wheat(co = CO_LUA) {
  const [W, L] = CO_BONG[co],
    k = new Kit(),
    r = rng(5),
    gan = bongLua(1, [W, L]),
    xa = bongLua(0, [W, L]),
    CAO = [0.68, 0.78, 0.61, 0.86, 0.81];
  const E = new THREE.Vector3(),
    T = new THREE.Vector3(-0.08, 0.86, 0.5).normalize(),
    Uv = new THREE.Vector3(),
    Wv = new THREE.Vector3(),
    M4 = new THREE.Matrix4(),
    Eu = new THREE.Euler(),
    laMat = new THREE.ConeGeometry(0.078, 0.48, 3, 1, true),
    c1 = new THREE.Color(),
    c2 = new THREE.Color(),
    c3 = new THREE.Color();
  const TREN = new THREE.Color('#ffe36e'),
    SUON = new THREE.Color('#f5be3e'),
    KHE = new THREE.Color('#c68624');
  const mauBong = (g, he) => {
    let vi = 0;
    return () => {
      const loai = g.loai[vi++] ?? 1;
      c2.copy(loai === 2 ? TREN : loai === 1 ? SUON : KHE).multiplyScalar(
        (loai === 2 ? 1.26 : loai === 1 ? 1.08 : 0.88) * he,
      );
      c2.b *= 0.84;
      return c2;
    };
  };
  const mauNon = (g, goc) => {
    let vi = 0;
    return () => c2.set(goc).multiplyScalar([0.76, 0.98, 1.14][g.loai[vi++] ?? 1]);
  };
  const GOC_CAY = [
    [-0.072, -0.015],
    [0.075, 0.015],
    [0, 0.11],
    [-0.055, -0.085],
    [0.058, -0.065],
  ];
  for (let i = 0; i < 5; i++) {
    if (i) r(); // giữ một lượt số ngẫu nhiên để dáng cây không đổi
    const h = CAO[i] + (r() - 0.5) * 0.024;
    const sw = (y) => clamp(y * y * 0.9, 0, 1.15),
      ng = LUA_NGA[i],
      la = LUA_HUONG[i],
      hx = Math.cos(la),
      hz = Math.sin(la),
      x = GOC_CAY[i][0] - hx * 0.025,
      z = GOC_CAY[i][1];
    /* ba tầng màu rõ rệt: nửa dưới xanh ô liu sẫm #6b7a2e, thân trên chuyển dần sang vàng ở cổ bông, trên cùng là
       bông vàng sáng */
    const h1 = h * 0.54,
      h2 = h * 0.46,
      g1 = 0.11,
      g2 = 0.26 + (ng - 0.4) * 0.34,
      x1 = x + hx * Math.sin(g1) * h1,
      y1 = Math.cos(g1) * h1,
      z1 = z + hz * Math.sin(g1) * h1,
      x2 = x1 + hx * Math.sin(g2) * h2,
      y2 = y1 + Math.cos(g2) * h2,
      z2 = z1 + hz * Math.sin(g2) * h2;
    k.cyl(0.014, 0.0195, h1, 3, '#558e30', {
      p: [(x + x1) / 2, y1 / 2, (z + z1) / 2],
      r: [g1 * hz, 0, -g1 * hx],
      rf: (_, ly) => c3.copy(c1.set('#6b7a2e')).lerp(c2.set('#969d36'), clamp(ly / h1 + 0.5, 0, 1)),
      sway: sw,
      ao: 0.16,
    });
    k.cyl(0.011, 0.014, h2, 3, '#6aa63c', {
      p: [(x1 + x2) / 2, (y1 + y2) / 2, (z1 + z2) / 2],
      r: [g2 * hz, 0, -g2 * hx],
      rf: (_, ly) => c3.copy(c1.set('#969d36')).lerp(c2.set('#e8c246'), clamp(ly / h2 + 0.5, 0, 1)),
      sway: sw,
      ao: 0.12,
    });
    E.set(hx * Math.sin(ng), Math.cos(ng), hz * Math.sin(ng)).normalize();
    Uv.crossVectors(E, T).normalize();
    Wv.crossVectors(Uv, E).normalize();
    Eu.setFromRotationMatrix(M4.makeBasis(Uv, E, Wv));
    const he = 0.96 + (i % 3) * 0.04,
      b = {
        p: [x2 + E.x * L, y2 + E.y * L, z2 + E.z * L],
        r: [Eu.x, Eu.y, Eu.z],
        fruit: [x2, y2, z2],
        sway: sw,
        ao: 0.04,
      };
    k.add(xa, '#8fb648', { ...b, cf: mauNon(xa, '#8fb648'), rf: mauBong(xa, he), muc: 0 });
    k.add(gan, '#8fb648', { ...b, cf: mauNon(gan, i % 2 ? '#8fb648' : '#a4c456'), rf: mauBong(gan, he), muc: 2 });
    if (i < 4) {
      const al = [0.42, 2.72, 1.32, 1.82][i];
      k.add(laMat, '#588f32', {
        p: [x + Math.cos(al) * 0.055, 0.18, z + Math.sin(al) * 0.055],
        r: [Math.sin(al) * 0.58, al, -Math.cos(al) * 0.58],
        s: [1, 1, 0.44],
        rf: (_, ly) => c3.copy(c1.set('#64742a')).lerp(c2.set('#849033'), clamp(ly / 0.48 + 0.5, 0, 1)),
        sway: sw,
        ao: 0.14,
      });
    }
  }
  return k.geometry(true);
}
/**
 * Quả đậu treo dọc dài 0,30 rộng 0,09 nằm ngoài tán: bốn hạt phồng căng tròn, sống viền sẫm tôn màu vàng chanh #cfe063.
 */
function traiDau(n) {
  const H = [
      [0.14, 0.044, 1],
      [0.27, 0.029, 0],
      [0.39, 0.045, 1],
      [0.51, 0.029, 0],
      [0.625, 0.045, 1],
      [0.74, 0.028, 0],
      [0.855, 0.042, 1],
    ],
    m = H.length,
    p = [-0.075, 0.028, 0],
    ix = [],
    nr = [0, 0.85, 0.52];
  for (const [t, R, hat] of H) {
    const cx = Math.sin(t * Math.PI * 0.9) * 0.03 + (hat ? 0.005 : -0.002),
      y = -0.3 * t;
    for (let j = 0; j < n; j++) {
      const a = (j / n) * 6.2832,
        ca = Math.cos(a),
        sa = Math.sin(a),
        l = Math.hypot(ca, 0.38, sa) || 1;
      p.push(cx + ca * R, y, sa * R * 0.88);
      nr.push(ca / l, 0.38 / l, sa / l);
    }
  }
  const cuoi = 1 + m * n;
  p.push(0.012, -0.3, 0);
  nr.push(0.15, -0.95, 0.25);
  for (let j = 0; j < n; j++) {
    const j1 = (j + 1) % n;
    ix.push(0, 1 + j1, 1 + j, 1 + (m - 1) * n + j, 1 + (m - 1) * n + j1, cuoi);
  }
  for (let i = 0; i < m - 1; i++)
    for (let j = 0; j < n; j++) {
      const j1 = (j + 1) % n,
        a = 1 + i * n + j,
        b = 1 + i * n + j1,
        c = a + n,
        d = b + n;
      ix.push(a, b, c, b, d, c);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nr, 3));
  g.setIndex(ix);
  return g;
}
function bean() {
  const k = new Kit(),
    sw = (y) => clamp(y * 0.35, 0, 0.5),
    xa = traiDau(4),
    gan = traiDau(5),
    c1 = new THREE.Color(),
    c2 = new THREE.Color(),
    c3 = new THREE.Color();
  k.cyl(0.015, 0.0195, 0.77, 4, '#a9814f', { p: [0, 0.385, 0], sway: sw, ao: 0.38 });
  k.cone(0.016, 0.11, 3, '#589c3c', { p: [-0.005, 0.8, 0.006], r: [0.14, 0, 0.22], ripe: '#4e8c36', sway: sw, k: 6 });
  for (const [a, y] of [
    [0.5, 0.77],
    [3.65, 0.785],
  ])
    laMem(k, Math.cos(a) * 0.016, y, Math.sin(a) * 0.016, a, {
      L: 0.125,
      W: 0.068,
      cong: 0.032,
      ru: 0.04,
      c1: '#5aa044',
      c2: '#418032',
      r1: '#4c8638',
      r2: '#356a28',
      gon: true,
      sway: sw,
    });
  for (let i = 0; i < 13; i++) {
    const t = i / 12,
      egg = Math.sin(Math.PI * (0.12 + 0.8 * t)) * (1 - 0.22 * t),
      a = i * 2.39996 + 0.25,
      y = 0.12 + t * 0.58,
      d = 0.015 + egg * 0.028;
    const [ca, cb, ra, rb] = [
      ['#4b903a', '#35702a', '#3c752d', '#295920'],
      ['#569c43', '#3d7b31', '#458034', '#306325'],
      ['#60a54a', '#448336', '#4d883b', '#376b2a'],
    ][i % 3];
    laMem(k, Math.cos(a) * d, y, Math.sin(a) * d, a, {
      L: 0.134 + 0.02 * egg,
      W: 0.082 + 0.012 * egg,
      cong: 0.04,
      ru: 0.055,
      khum: 0.016,
      c1: ca,
      c2: cb,
      r1: ra,
      r2: rb,
      gon: true,
      sway: sw,
    });
  }
  /* 5 quả vàng chanh #cfe063 treo dọc tách hẳn ngoài tán lá sẫm, quay mặt phồng 4 hạt về phía người nhìn, gân viền
     sẫm rõ rệt */
  const hatPhong = (ly) => Math.max(0, Math.cos(((ly / -0.3 - 0.14) / 0.238) * 6.2832));
  const vien = (lx, ly, lz) =>
    smooth(0.62, 0.98, 1 - Math.abs(lz) / (Math.hypot(lx - 0.02, lz) + 1e-3)) * 0.88 +
    smooth(-0.032, 0.015, ly) * 0.82 +
    smooth(-0.268, -0.3, ly) * 0.85;
  const cf = (lx, ly, lz) =>
    c3
      .copy(c1.set('#84bc52'))
      .lerp(c2.set('#446d22'), clamp(vien(lx, ly, lz), 0, 0.9))
      .multiplyScalar(0.88 + 0.18 * hatPhong(ly));
  const rf = (lx, ly, lz) => {
    const h = hatPhong(ly),
      v = clamp(vien(lx, ly, lz) * (1 - h * 0.15), 0, 0.96);
    return c3
      .copy(c1.set('#cfe063'))
      .lerp(c2.set('#f0fa92'), h * 0.56)
      .lerp(c2.set('#425715'), v * 0.9);
  };
  const QUA_DAU = [
    [-0.08, 0.61, 0.228, 0.25],
    [0.58, 0.42, 0.246, -0.25],
    [1.46, 0.5, 0.24, -1.1],
    [2.42, 0.41, 0.248, -2.55],
    [3.16, 0.6, 0.23, -3.1],
  ];
  for (const [a, y, d, ry] of QUA_DAU) {
    const x = Math.cos(a) * d,
      z = Math.sin(a) * d,
      fx = Math.cos(a) * (d - 0.075),
      fz = Math.sin(a) * (d - 0.075);
    const b = { p: [x, y, z], r: [0, ry, 0], cf, rf, fruit: [fx, y + 0.02, fz], sway: sw, ao: 0.03 };
    k.add(xa, '#84bc52', { ...b, muc: 0 });
    k.add(gan, '#84bc52', { ...b, muc: 2 });
  }
  {
    const fx = 0.055,
      fy = 0.68,
      fz = 0.085,
      dau = k.a.aFruit.length;
    for (let j = 0; j < 3; j++)
      fan(k, fx, fy, fz, 0.8 + (j - 1) * 1.15, {
        L: j === 1 ? 0.058 : 0.048,
        W: 0.032,
        leaves: 1,
        color: '#c4a0e0',
        ripe: '#498638',
        sway: sw,
        tilt: 0.45,
      });
    for (let i = dau; i < k.a.aFruit.length; i += 4) {
      k.a.aFruit[i] = fx;
      k.a.aFruit[i + 1] = fy;
      k.a.aFruit[i + 2] = fz;
      k.a.aFruit[i + 3] = 1;
    }
  }
  return k.geometry(true);
}
export function pumpkinBody(k, r, o = {}) {
  const g = new THREE.SphereGeometry(r, 24, 9),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i),
      a = Math.atan2(z, x),
      f = 0.86 + 0.15 * Math.sqrt(Math.abs(Math.cos(a * 4)));
    p.setXYZ(i, x * f, y * 0.74 - Math.exp(-(x * x + z * z) * 40) * 0.05 * Math.sign(y), z * f);
  }
  g.computeVertexNormals();
  k.add(g, o.c ?? '#7f9d45', { ...o, ao: 0.4 });
}
function pumpkin() {
  const k = new Kit(),
    r = rng(3),
    sw = (y) => clamp(y * 0.25, 0, 0.16);
  for (let i = 0; i < 8; i++) {
    const a = i * 0.8 + r() * 0.3,
      d = 0.3 + (i % 2) * 0.14,
      y = 0.16 + (i % 3) * 0.07;
    fan(k, Math.cos(a) * d * 0.72, y + 0.03, Math.sin(a) * d * 0.72, a, {
      L: 0.3,
      W: 0.095,
      leaves: 5,
      spread: 1.25,
      color: i % 2 ? '#4f9640' : '#67ab4a',
      ripe: i % 3 ? '#5f9a42' : '#93a349',
      sway: sw,
      tilt: 0.3,
    });
    k.cyl(0.014, 0.018, y, 3, '#7fae4d', { p: [Math.cos(a) * d * 0.9, y / 2, Math.sin(a) * d * 0.9] });
  }
  /* lá non mọc từ giữa gốc, phủ kín lòng bụi; quả lớn lên thì nằm khuất dưới quả */
  for (let i = 0; i < 7; i++) {
    const a = i * 0.9 + 0.4,
      d = i % 2 ? -0.13 : 0.03;
    fan(k, Math.cos(a) * d, 0.12 + (i % 3) * 0.05, Math.sin(a) * d, a, {
      L: 0.29,
      W: 0.13,
      leaves: 3,
      spread: 0.7,
      color: i % 2 ? '#5fa845' : '#7cbb52',
      ripe: '#5f9a42',
      sway: sw,
      tilt: 0.25,
    });
  }
  const f = [0.02, 0.05, 0.02];
  pumpkinBody(k, 0.34, { p: [0.02, 0.25, 0.02], ripe: '#f27a14', fruit: f });
  k.cyl(0.03, 0.05, 0.14, 5, '#5e7a35', { p: [0.03, 0.54, 0.02], r: [0.2, 0, -0.25], fruit: f });
  return k.geometry(true);
}
/** Mận bay: bụi lá thấp, quả cam như củ cải chổng ngược, kéo cuống dựng lên trời. */
function plum() {
  const k = new Kit(),
    r = rng(21),
    sw = (y) => clamp(y * 0.5, 0, 0.7);
  for (let i = 0; i < 9; i++) {
    const a = i * 0.72 + r() * 0.3,
      d = 0.12 + (i % 3) * 0.07,
      y = 0.12 + (i % 3) * 0.06;
    fan(k, Math.cos(a) * d, y, Math.sin(a) * d, a, {
      L: 0.24,
      W: 0.075,
      leaves: 4,
      spread: 1.1,
      color: i % 2 ? '#3f8f56' : '#5aa765',
      ripe: i % 3 ? '#4d9a58' : '#7cb258',
      sway: sw,
      tilt: 0.4,
    });
  }
  for (let i = 0; i < 7; i++) {
    const a = i * 2.4 + 0.4,
      d = i ? 0.1 + (i % 3) * 0.07 : 0,
      h = 0.5 + ((i * 5) % 7) * 0.075,
      x = Math.cos(a) * d,
      z = Math.sin(a) * d,
      f = [x, h, z];
    k.cyl(0.008, 0.013, h - 0.1, 3, '#79a852', {
      p: [x * 0.75, (h + 0.1) / 2, z * 0.75],
      r: [z * 0.3, 0, -x * 0.3],
      sway: sw,
    });
    k.qua(0.092, '#9fbf62', {
      p: [x, h + 0.1, z],
      s: [1, 1.05, 1],
      ripe: i % 2 ? '#f58a26' : '#f7a13a',
      fruit: f,
      sway: sw,
      ao: 0.25,
    });
    k.cone(0.05, 0.13, 6, '#a9c56a', { p: [x, h + 0.235, z], ripe: '#e8662a', fruit: f, sway: sw });
    for (const q of [0, 2.1, 4.2]) leaf2(k, x, h + 0.01, z, q + a, 0.1, 0.03, '#4d9a4c', sw);
  }
  return k.geometry(true);
}
function leaf2(k, x, y, z, a, L, W, c, sway) {
  fan(k, x, y, z, a, { L, W, leaves: 1, color: c, ripe: c, sway, tilt: 0.5 });
}
/** Hoa kèn: thủy tiên vàng, loa cam chĩa ra trước, chín thì loe hết cỡ. */
function daffodil() {
  const k = new Kit(),
    r = rng(31),
    sw = (y) => clamp(y * y * 0.9, 0, 0.9);
  for (let i = 0; i < 5; i++) {
    const a = i * 1.26,
      h = 0.34 + r() * 0.14;
    k.cone(0.03, h, 3, '#4f9a48', {
      p: [Math.cos(a) * 0.06, h / 2, Math.sin(a) * 0.06],
      r: [Math.sin(a) * 0.32, a, -Math.cos(a) * 0.32],
      s: [1, 1, 0.4],
      ripe: '#69a84c',
      sway: sw,
    });
  }
  const n = new THREE.Vector3(),
    u = new THREE.Vector3(),
    v = new THREE.Vector3(),
    c1 = new THREE.Color(),
    c2 = new THREE.Color();
  for (const [x, z, h, a, cao] of [
    [0.03, 0.05, 0.64, 0.32, 0.42],
    [-0.09, -0.03, 0.47, -0.12, 0.55],
  ]) {
    const y = h + 0.02,
      f = [x, y, z];
    n.set(Math.sin(a) * Math.cos(cao), Math.sin(cao), Math.cos(a) * Math.cos(cao));
    u.crossVectors(UP, n).normalize();
    v.crossVectors(n, u);
    k.cyl(0.013, 0.017, h, 4, '#5fa04a', { p: [x * 0.6, h / 2, z * 0.6], sway: sw, ao: 0.35 });
    for (let j = 0; j < 6; j++) {
      const b = (j * Math.PI) / 3 + 0.26,
        d = u.clone().multiplyScalar(Math.cos(b)).addScaledVector(v, Math.sin(b));
      c1.set('#b9cf7a');
      c2.set(j % 2 ? '#ffd42e' : '#ffe869');
      leaf(
        k,
        new THREE.Vector3(x, y, z).addScaledVector(d, 0.018).addScaledVector(n, j % 2 ? 0.012 : 0),
        n.clone(),
        d,
        0.17,
        0.062,
        c1.toArray(),
        K.NONE,
        sw(y),
        0.15,
        c2.toArray(),
      );
    }
    /* loa kèn: loe dần, viền sáng, lòng sẫm */
    const xoay = [Math.atan2(n.z, n.y), 0, Math.asin(-n.x)],
      P = (q) => [x + n.x * q, y + n.y * q, z + n.z * q];
    k.cyl(0.082, 0.036, 0.14, 10, '#a9b84a', { p: P(0.075), r: xoay, ripe: '#ff9416', fruit: f, sway: sw, ao: 0.1 });
    k.cyl(0.09, 0.082, 0.02, 10, '#b9c45a', { p: P(0.15), r: xoay, ripe: '#ffc04a', fruit: f, sway: sw, ao: 0 });
    k.cyl(0.066, 0.066, 0.008, 9, '#8f8a3a', { p: P(0.163), r: xoay, ripe: '#c4500c', fruit: f, sway: sw, ao: 0 });
  }
  return k.geometry(true);
}
/** Củ nhảy: củ tím tròn lăn lóc nửa trên mặt đất, chòm lá như tóc; chín thì tưng tưng tại chỗ. */
function bulb() {
  const k = new Kit(),
    sw = (y) => clamp((y - 0.3) * 0.7, 0, 0.6),
    f = [0, 0.05, 0];
  k.ball(0.23, '#8f9a5e', { d: 2, p: [0, 0.17, 0], s: [1.05, 0.88, 1.05], ripe: '#8a4fc0', fruit: f, ao: 0.4 });
  for (const [y, q, c] of [
    [0.1, 0.225, '#6d37a0'],
    [0.19, 0.238, '#a873d8'],
    [0.27, 0.19, '#7a42b0'],
  ])
    k.cyl(q, q * 1.01, 0.02, 14, '#7f8a50', { p: [0, y, 0], ripe: c, fruit: f, ao: 0 });
  k.cone(0.1, 0.16, 8, '#a9b36a', { p: [0, 0.4, 0], ripe: '#b98be0', fruit: f });
  for (let i = 0; i < 7; i++) {
    const a = i * 0.9;
    fan(k, Math.cos(a) * 0.03, 0.42, Math.sin(a) * 0.03, a, {
      L: 0.25,
      W: 0.05,
      leaves: 1,
      color: i % 2 ? '#4f9a58' : '#6fb060',
      ripe: i % 2 ? '#56a65c' : '#8cc062',
      sway: sw,
      tilt: 0.15,
    });
  }
  for (let i = 0; i < 5; i++) {
    const a = i * 1.26 + 0.3;
    k.cyl(0.007, 0.012, 0.12, 3, '#cdb98a', {
      p: [Math.cos(a) * 0.2, 0.03, Math.sin(a) * 0.2],
      r: [Math.sin(a) * 1.0, 0, -Math.cos(a) * 1.0],
    });
  }
  return k.geometry(true);
}
/**
 * Một quả dâu: vai tròn thót đuôi, hạt vàng, năm lá đài nhỏ ôm sát vai quả. Chóp quả nghiêng về phía người nhìn để thấy
 * quả chứ không thấy đài.
 */
function quaDau(k, x, y, z, s, o = {}) {
  const t = 0.3,
    lech = Math.sin(x * 40) * 0.24,
    ch = new THREE.Vector3(lech, -Math.cos(t), Math.sin(t)).normalize(),
    P = (d) => [x + ch.x * d * s, y + ch.y * d * s, z + ch.z * d * s],
    q = new THREE.Quaternion().setFromUnitVectors(UP, ch),
    e = new THREE.Euler().setFromQuaternion(q),
    v = new THREE.Vector3();
  k.add(spindle([0.8, 1, 0.8, 0.42], 8), o.non ?? '#dfe3b0', {
    sm: true,
    p: [x, y, z],
    s: [0.076 * s, 0.112 * s, 0.076 * s],
    r: [e.x, e.y, e.z],
    ripe: '#f2342c',
    fruit: o.f,
    sway: o.sway,
    ao: 0.16,
  });
  for (let i = 0; i < 12; i++) {
    const a = i * 2.4,
      h = (i % 4) * 0.034 - 0.04,
      R = 0.072 - Math.max(0, h + 0.01) * 0.52;
    v.set(Math.cos(a) * R * s, h * s, Math.sin(a) * R * s).applyQuaternion(q);
    k.ball(0.0085 * s, '#e8d98a', {
      muc: 2,
      d: 0,
      p: [x + v.x, y + v.y, z + v.z],
      ripe: '#ffd86a',
      fruit: o.f,
      sway: o.sway,
      ao: 0,
      ink: false,
    });
  }
  const goc = new THREE.Vector3(...P(-0.117)),
    truc = ch.clone().negate(),
    c1 = new THREE.Color('#6fae43'),
    c2 = new THREE.Color('#4f9238'),
    sw = o.sway ? o.sway(y) : 0,
    dau = k.a.aFruit.length;
  for (let i = 0; i < 5; i++) {
    const a = i * 1.257 + 0.5;
    v.set(Math.cos(a), 0, Math.sin(a)).applyQuaternion(q);
    leaf(
      k,
      goc.clone(),
      truc.clone().addScaledVector(v, 0.5).normalize(),
      v.clone().addScaledVector(truc, -0.36).normalize(),
      0.09 * s,
      0.026 * s,
      c1.toArray(),
      K.NONE,
      sw,
      0.1,
      c2.toArray(),
    );
  }
  if (o.f)
    for (let i = dau; i < k.a.aFruit.length; i += 4)
      for (let j = 0; j < 4; j++)
        k.a.aFruit[i + j] = j < 3 ? o.f[j] : 1; /* đài phồng cùng quả, không thì chìm vào trong */
  k.cyl(0.006 * s, 0.009 * s, 0.05 * s, 3, '#8fb65a', {
    p: P(-0.135),
    r: [e.x, e.y, e.z],
    ripe: '#7ba84a',
    fruit: o.f,
    sway: o.sway,
    ao: 0,
    ink: false,
  });
}
/** Dâu tây: bụi lá mềm kín cả tâm bụi, hoa trắng nhỏ, khi chín vẫn xanh mướt với quả đỏ nằm trên và quanh lá. */
function strawberry() {
  const k = new Kit(),
    r = rng(17),
    sw = (y) => clamp(y * 0.3, 0, 0.2);
  /* chùm lá đọt ở ngay tâm bụi để dâu non không bị rỗng giữa */
  for (let i = 0; i < 4; i++) {
    const a = i * 1.5708 + 0.35 + (r() - 0.5) * 0.22,
      y = 0.235 + (i % 2) * 0.018;
    laMem(k, Math.cos(a + 3.14) * 0.035, y, Math.sin(a + 3.14) * 0.035, a, {
      L: 0.165,
      W: 0.082,
      cong: 0.038,
      ru: 0.045,
      c1: '#59a648',
      c2: '#3e8636',
      r1: '#5aa546',
      r2: '#3e8435',
      gan: '#7bc05a',
      sway: sw,
    });
  }
  /* tầng lá giữa và tầng lá rìa phủ rộng quá 45% diện tích bụi khi chín */
  for (let i = 0; i < 14; i++) {
    const ngoai = i >= 6,
      a = ngoai ? (i - 6) * 0.7854 + 0.18 + (r() - 0.5) * 0.16 : i * 1.0472 + 0.52,
      d = ngoai ? 0.145 + (i % 2) * 0.028 : 0.075 + (i % 2) * 0.02;
    const y = (ngoai ? 0.155 : 0.205) + (r() - 0.5) * 0.022;
    k.cyl(0.006, 0.009, y, 3, '#7da84e', {
      p: [Math.cos(a) * d * 0.6, y / 2, Math.sin(a) * d * 0.6],
      r: [Math.sin(a) * 0.45, 0, -Math.cos(a) * 0.45],
      sway: sw,
      ink: false,
    });
    const [ca, cb] = i % 2 ? ['#54a044', '#3a8034'] : ['#64b04e', '#468e3c'];
    laMem(k, Math.cos(a) * d, y, Math.sin(a) * d, a, {
      L: ngoai ? 0.175 : 0.16,
      W: ngoai ? 0.088 : 0.08,
      cong: 0.036,
      ru: 0.052,
      c1: ca,
      c2: cb,
      r1: ca,
      r2: cb,
      gan: '#7ec25c',
      sway: sw,
    });
  }
  /* 7 quả đỏ: 3 quả nằm nổi trên tán lá giữa, 4 quả rủ quanh rìa lá; nhìn từ xa phải thấy đỏ nhiều hơn xanh thì mới
     biết là chín */
  for (let i = 0; i < 7; i++) {
    const tren = i < 3,
      a = tren ? i * 2.0944 + 0.85 : (i - 3) * 1.5708 + 0.28,
      d = tren ? 0.11 : 0.225 + (i % 2) * 0.018;
    const x = Math.cos(a) * d,
      z = Math.sin(a) * d + (tren ? 0.02 : 0),
      y = tren ? 0.295 + i * 0.014 : 0.175 + (i % 2) * 0.016;
    quaDau(k, x, y, z, tren ? 1.12 : 1.04, { f: [x * 0.85, 0.2, z * 0.85], sway: sw });
  }
  for (let i = 0; i < 2; i++) {
    const a = i * 3.1 + 2.15,
      x = Math.cos(a) * 0.115,
      z = Math.sin(a) * 0.115;
    for (let j = 0; j < 5; j++)
      fan(k, x, 0.285, z, j * 1.257, {
        L: 0.044,
        W: 0.021,
        leaves: 1,
        color: '#ffffff',
        ripe: '#ffffff',
        sway: sw,
        tilt: 0.55,
      });
    k.ball(0.016, '#ffd23a', { d: 1, p: [x, 0.294, z], sway: sw, ink: false });
  }
  return k.geometry(true);
}
/** Một rổ quả bay lên lúc hái: bụi ở lại, chỉ quả rời cành. */
function berries() {
  const k = new Kit();
  for (let i = 0; i < 5; i++) {
    const a = i * 1.26;
    quaDau(k, Math.cos(a) * 0.13, 0.1 + (i % 2) * 0.1, Math.sin(a) * 0.13, 1.25, {});
  }
  return k.geometry(true);
}
/** Rễ cong thuôn dần: P các điểm, R bán kính ở từng điểm. */
function reCong(P, R, n = 6) {
  const p = [],
    T = new THREE.Vector3(),
    u = new THREE.Vector3(),
    v = new THREE.Vector3(),
    V3 = P.map((q) => new THREE.Vector3(...q)),
    m = P.length,
    vong = (i) => {
      T.subVectors(V3[Math.min(m - 1, i + 1)], V3[Math.max(0, i - 1)]).normalize();
      u.set(0.3, 0.2, 1).cross(T).normalize();
      v.crossVectors(T, u);
      return Array.from({ length: n }, (_, j) => {
        const a = (j / n) * 6.2832,
          k = R[i] * (1 + Math.sin(j * 2.6 + i * 1.7) * 0.13);
        return [
          V3[i].x + (u.x * Math.cos(a) + v.x * Math.sin(a)) * k,
          V3[i].y + (u.y * Math.cos(a) + v.y * Math.sin(a)) * k,
          V3[i].z + (u.z * Math.cos(a) + v.z * Math.sin(a)) * k,
        ];
      });
    },
    L = V3.map((_, i) => vong(i));
  for (let i = 0; i < m - 1; i++)
    for (let j = 0; j < n; j++) {
      const a = L[i][j],
        b = L[i][(j + 1) % n],
        c = L[i + 1][j],
        d = L[i + 1][(j + 1) % n];
      p.push(...a, ...b, ...c, ...b, ...d, ...c);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.computeVertexNormals();
  return g;
}
/** Củ nhân sâm nặn tay: dáng quả lê, vỏ gồ ghề có nếp dọc, chừa phẳng khoảng mặt. */
function thanSam() {
  const H = [
      [-0.2, 0.02],
      [-0.17, 0.1],
      [-0.11, 0.178],
      [-0.03, 0.222],
      [0.05, 0.218],
      [0.115, 0.188],
      [0.175, 0.188],
      [0.24, 0.198],
      [0.31, 0.18],
      [0.37, 0.135],
      [0.415, 0.06],
      [0.43, 0.012],
    ],
    n = 18,
    p = [],
    Q = [];
  for (let i = 0; i < H.length; i++)
    for (let j = 0; j < n; j++) {
      const a = (j / n) * 6.2832,
        [y, R] = H[i],
        mat = smooth(0.45, 0.85, Math.sin(a)) * smooth(0.06, 0.13, y) * (1 - smooth(0.3, 0.36, y)),
        go =
          (Math.sin(a * 3 + y * 7) * 0.05 + Math.sin(a * 5 - y * 16 + 1) * 0.045 + (hash(i, j) - 0.5) * 0.09) *
          (1 - mat);
      Q.push([Math.cos(a) * R * (1 + go), y + (hash(j, i) - 0.5) * 0.016 * (1 - mat), Math.sin(a) * R * (0.95 + go)]);
    }
  for (let i = 0; i < H.length - 1; i++)
    for (let j = 0; j < n; j++) {
      const a = Q[i * n + j],
        b = Q[i * n + ((j + 1) % n)],
        c = Q[(i + 1) * n + j],
        d = Q[(i + 1) * n + ((j + 1) % n)];
      p.push(...a, ...c, ...b, ...b, ...c, ...d);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.computeVertexNormals();
  return g;
}
/** Nhân sâm: chòm lá dựng, dưới là củ sần có tay rễ, chân rễ và cái mặt ngủ say. Chín thì trồi hẳn đầu lên khỏi đất. */
function mandrake() {
  const k = new Kit(),
    sw = (y) => clamp((y - 0.42) * 0.6, 0, 0.5),
    f = [0, -0.16, 0],
    VO = { fruit: f, k: 6 },
    c1 = new THREE.Color(),
    c2 = new THREE.Color(),
    c3 = new THREE.Color();
  /* màu vỏ: nâu đất ở chân, vàng kem ở má, sẫm trong nếp dọc và ở mấy ngấn ngang so le */
  const vo = (a, b, dat) => (x, y, z) => {
    const g = Math.atan2(z, x),
      mat = smooth(0.45, 0.85, Math.sin(g)) * smooth(0.06, 0.13, y) * (1 - smooth(0.3, 0.36, y)),
      nep =
        smooth(0.35, 0.9, Math.sin(g * 5 - y * 16 + 4.2)) * 0.5 +
        smooth(0.72, 0.98, Math.sin(y * 58 + Math.sin(g * 2.3) * 2.2)) * 0.55;
    return c3
      .copy(c1.set(a))
      .lerp(c2.set(b), nep * (1 - mat))
      .lerp(c2.set(dat), smooth(0.02, -0.17, y) * 0.75)
      .lerp(c2.set('#efd3a2'), mat * 0.35);
  };
  k.add(thanSam(), '#a8946a', {
    ...VO,
    sm: true,
    cf: vo('#b09c70', '#86734a', '#6f5a38'),
    rf: vo('#cda46c', '#8d6236', '#6e4524'),
    ao: 0.26,
  });
  for (const s of [-1, 1]) {
    const re = (P, R, n, muc) =>
      k.add(
        reCong(
          P.map(([x, y, z]) => [x * s, y, z]),
          R,
          n,
        ),
        '#a08c60',
        {
          ...VO,
          muc,
          sm: true,
          rf: (x) => c3.copy(c1.set('#bd9059')).lerp(c2.set('#7d5430'), smooth(0.24, 0.42, Math.abs(x))),
          ao: 0.2,
        },
      );
    re(
      [
        [0.15, 0.1, 0.03],
        [0.24, 0.1, 0.07],
        [0.31, 0.05, 0.1],
        [0.36, 0.06, 0.11],
        [0.42, 0.1, 0.1],
      ],
      [0.062, 0.05, 0.036, 0.024, 0.006],
      7,
    );
    re(
      [
        [0.31, 0.055, 0.1],
        [0.37, 0.02, 0.13],
        [0.41, -0.01, 0.13],
      ],
      [0.022, 0.014, 0.004],
      5,
      2,
    );
    re(
      [
        [0.33, 0.055, 0.1],
        [0.385, 0.05, 0.15],
        [0.42, 0.06, 0.18],
      ],
      [0.018, 0.012, 0.004],
      5,
      2,
    );
    re(
      [
        [0.09, -0.12, 0.08],
        [0.15, -0.17, 0.13],
        [0.17, -0.19, 0.2],
        [0.21, -0.17, 0.25],
      ],
      [0.075, 0.055, 0.036, 0.008],
      7,
    );
  }
  for (let i = 0; i < 7; i++) {
    const a = i * 0.93 + 0.5,
      x = Math.cos(a),
      z = Math.sin(a),
      y = -0.02 + (i % 3) * 0.05;
    if (z > 0.55) continue;
    k.add(
      reCong(
        [
          [x * 0.2, y, z * 0.2],
          [x * 0.27, y - 0.02, z * 0.27],
          [x * 0.31, y + 0.015, z * 0.31],
        ],
        [0.012, 0.007, 0.002],
        4,
      ),
      '#a08c60',
      { ...VO, ripe: '#8d6236', ink: false, muc: 2 },
    );
  }
  /* mặt ngủ: mi mắt cụp có nếp, hàng mi cong liền nét, má hồng nhạt, mũi củ hành, miệng há ngáy */
  const M_ = { fruit: f, k: 6, ao: 0, ink: false },
    zM = (x) => 0.183 - x * x * 2.3;
  for (const s of [-1, 1]) {
    k.ball(0.036, '#b9a678', {
      ...M_,
      d: 1,
      sm: true,
      p: [s * 0.076, 0.246, zM(0.076) - 0.004],
      r: [0, s * 0.36, 0],
      s: [1.05, 0.72, 0.42],
      ripe: '#dcb27c',
    });
    k.add(
      reCong(
        [-1, -0.6, 0, 0.6, 1].map((q) => [
          s * 0.076 + q * 0.04,
          0.238 - (1 - q * q) * 0.019,
          zM(s * 0.076 + q * 0.04) + 0.014 - q * q * 0.003,
        ]),
        [0.0028, 0.0062, 0.0072, 0.0062, 0.0028],
        5,
      ),
      '#4a2c16',
      { ...M_, ripe: '#43250f' },
    );
    k.ball(0.03, '#c9a678', {
      ...M_,
      d: 1,
      p: [s * 0.122, 0.196, zM(0.122) - 0.003],
      r: [0, s * 0.55, 0],
      s: [1.05, 0.7, 0.32],
      ripe: '#d99068',
    });
  }
  k.ball(0.03, '#a8946a', { ...M_, d: 1, sm: true, p: [0, 0.158, 0.184], s: [1, 1.05, 0.36], ripe: '#b07a4a' });
  k.ball(0.021, '#4a2c16', { ...M_, d: 1, p: [0, 0.157, 0.193], s: [1, 1.12, 0.32], ripe: '#4a2114' });
  k.ball(0.024, '#b9a678', { ...M_, d: 1, sm: true, p: [0, 0.207, 0.194], s: [1.05, 0.85, 0.75], ripe: '#d8a86e' });
  /* chòm 6 lá bầu cong rủ có gân giữa nổi sáng và hai nửa hai sắc xanh; phía trước nâng cao để không che mặt củ lúc
     chín */
  const LA_SAM = [
    [0.18, 0.34, 0.094, 0.096, 0.132],
    [2.94, 0.33, 0.092, 0.096, 0.128],
    [-0.62, 0.35, 0.098, 0.102, 0.14],
    [-2.52, 0.35, 0.098, 0.102, 0.14],
    [-1.55, 0.315, 0.09, 0.104, 0.115],
    [1.56, 0.255, 0.082, 0.096, 0.046],
  ];
  LA_SAM.forEach(([a, L, W, cong, ru], i) => {
    const [ca, cb] = i % 2 ? ['#57a850', '#35783c'] : ['#64b458', '#3e8644'];
    laMem(k, Math.cos(a) * 0.008, 0.416 + (i % 2) * 0.006, Math.sin(a) * 0.008 - 0.008, a, {
      L,
      W,
      cong,
      ru,
      khum: 0.022,
      nghieng: 0.26,
      c1: ca,
      c2: cb,
      r1: ca,
      r2: cb,
      gan: '#92d468',
      ganR: '#92d468',
      sway: sw,
    });
  });
  for (let j = 0; j < 5; j++)
    fan(k, 0.035, 0.495, 0.035, j * 1.257, {
      L: 0.055,
      W: 0.024,
      leaves: 1,
      color: '#b9a8e0',
      ripe: '#8f6fd0',
      sway: sw,
      tilt: 0.48,
    });
  k.ball(0.017, '#ffe27a', { d: 1, p: [0.035, 0.504, 0.035], sway: sw, ink: false });
  /* thân ngả ra sau cho cái mặt ngửa lên phía người nhìn; chòm lá chỉ ngả nhẹ, mọc từ đỉnh đầu */
  const g = k.geometry(true),
    M = () => new THREE.Matrix4(),
    S = M().makeScale(1.12, 1.12, 1.12),
    than = M().makeTranslation(0, 0, 0.07).multiply(M().makeRotationX(-0.72)).multiply(S),
    la = M()
      .makeTranslation(0, 0.37, -0.2)
      .multiply(M().makeRotationX(-0.16))
      .multiply(S)
      .multiply(M().makeTranslation(0, -0.43, 0)),
    v = new THREE.Vector3(),
    P = g.attributes.position,
    N = g.attributes.normal,
    q = g.attributes.aFruit;
  for (let i = 0; i < q.count; i++) {
    const m = q.getW(i) > 0.5 ? than : la;
    v.fromBufferAttribute(P, i).applyMatrix4(m);
    P.setXYZ(i, v.x, v.y, v.z);
    v.fromBufferAttribute(N, i).transformDirection(m);
    N.setXYZ(i, v.x, v.y, v.z);
    v.set(q.getX(i), q.getY(i), q.getZ(i)).applyMatrix4(m);
    q.setXYZ(i, v.x, v.y, v.z);
  }
  return g;
}
export const cropGeometry = {
  lua: wheat,
  dau: bean,
  bi: pumpkin,
  man: plum,
  ken: daffodil,
  nhay: bulb,
  dautay: strawberry,
  sam: mandrake,
};
/** Hình bay lên lúc cắt; dâu tây chỉ bay quả. */
export const flingGeometry = { ...cropGeometry, dautay: berries };

function soilGeometry(seed) {
  const W = SIZE + 0.07,
    g = new THREE.PlaneGeometry(W, W, 42, 16);
  g.rotateX(-Math.PI / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i),
      z = p.getZ(i);
    const ex = Math.abs(x) / (W / 2),
      ez = Math.abs(z) / (W / 2),
      e = Math.max(ex, ez),
      h = hash(i, seed) - 0.5;
    if (e < 0.96) {
      x += h * 0.022 * (1 - e);
      z += (hash(seed, i) - 0.5) * 0.05 * (1 - e);
    }
    const u = x / SIZE + Math.sin(z * 2.1 + seed * 1.7) * 0.014,
      pha = u * Math.PI * 2 * 5 + Math.PI;
    const ridge = (0.5 + 0.5 * Math.cos(pha)) ** 0.88,
      mep = smooth(0.92, 1, ez),
      vien = smooth(0.95, 1, e);
    const y0 = 0.016 + ridge * 0.15 * (1 - mep * 0.55) + h * 0.007 * (0.4 + ridge * 0.6);
    p.setXYZ(i, x, clamp(lerp(y0, 0.045, vien), 0.014, 0.167), z);
  }
  g.computeVertexNormals();
  const k = new Kit(),
    c = new THREE.Color(),
    r = rng(seed * 19 + 7);
  k.add(g, '#ffffff', {
    ao: 0,
    cf: (x, y, z) => {
      const pha = (x / SIZE + Math.sin(z * 2.1 + seed * 1.7) * 0.014) * Math.PI * 10 + Math.PI,
        suon = Math.sin(pha);
      const sang =
        (0.68 + clamp((y - 0.016) / 0.15, 0, 1) * 0.5) * (1 - Math.max(0, suon) * 0.24 + Math.max(0, -suon) * 0.08) +
        (hash(Math.round(x * 9), Math.round(z * 9)) - 0.5) * 0.09;
      return c.set('#a3673e').multiplyScalar(sang);
    },
  });
  for (const u0 of [-0.47, -0.3, -0.1, 0.1, 0.3, 0.47])
    for (let j = 0; j < 7; j++) {
      if (Math.abs(u0) > 0.4 && j % 2) continue;
      const zc = ((j + 0.18 + r() * 0.64) / 7 - 0.5) * (SIZE - 0.28),
        xc = (u0 - Math.sin(zc * 2.1 + seed * 1.7) * 0.014) * SIZE + (r() - 0.5) * 0.095;
      const rc = 0.026 + r() * 0.017,
        yc = 0.147 - Math.abs(xc - u0 * SIZE) * 0.22;
      k.ball(rc, r() < 0.55 ? '#c48658' : '#8d532e', {
        d: 0,
        p: [xc, Math.min(yc, 0.167 - rc * 0.56), zc],
        s: [1.18, 0.48, 0.96],
        r: [0, r() * 6, 0],
        jit: 0.22,
        ao: 0.46,
        ink: false,
      });
    }
  return k.geometry();
}

const DRY = ['#d9c7ae', '#c2a283', '#a57d5f', '#86604a'].map((c) => new THREE.Color(c));
const M = new THREE.Matrix4(),
  P = new THREE.Vector3(),
  Q = new THREE.Quaternion(),
  S = new THREE.Vector3();

export class Field {
  constructor(scene) {
    this.mat = mat({ crop: true });
    this.mesh = {};
    this.cells = {};
    for (const c of Object.keys(GRID)) {
      const nx = GRID[c],
        nz = HANG_Z[c] ?? nx,
        tong = nx * nz,
        g = cropGeometry[c](),
        cap = tong * MAX_PLOTS;
      const grow = new THREE.InstancedBufferAttribute(new Float32Array(cap * 2), 2);
      g.setAttribute('aGrow', grow);
      const tint = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4).fill(1), 4);
      tint.setUsage(THREE.DynamicDrawUsage);
      g.setAttribute('aTint', tint);
      const m = new THREE.InstancedMesh(g, this.mat, cap);
      m.castShadow = m.receiveShadow = true;
      m.frustumCulled = false;
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      grow.setUsage(THREE.DynamicDrawUsage);
      scene.add(m);
      this.mesh[c] = m;
      this.cells[c] = Array.from({ length: tong }, (_, i) => {
        const span = SIZE - LE[c],
          u = nx > 1 ? (i % nx) / (nx - 1) - 0.5 : 0,
          v = nz > 1 ? Math.floor(i / nx) / (nz - 1) - 0.5 : 0;
        if (c === 'lua')
          return {
            x: u * 2.04 + 0.12 + (hash(i, 1) - 0.5) * 0.05,
            z: lerp(-0.29, 1.21, v + 0.5) + (hash(i, 2) - 0.5) * 0.04,
            ry: (hash(i, 3) - 0.5) * 0.2,
            s: 0.94 + hash(i, 4) * 0.12,
            late: (hash(i, 5) - 0.5) * 0.16,
          };
        return {
          x: u * span + (hash(i, 1) - 0.5) * 0.12,
          z: v * span + (hash(i, 2) - 0.5) * 0.12,
          ry:
            c === 'dau'
              ? (hash(i, 3) - 0.5) * 0.52
              : c === 'ken' || c === 'sam'
                ? (hash(i, 3) - 0.5) * 0.8
                : c === 'dautay'
                  ? (hash(i, 3) - 0.5) * 1.5
                  : hash(i, 3) * 6.3,
          s: 0.88 + hash(i, 4) * 0.26,
          late: (hash(i, 5) - 0.5) * 0.16,
        };
      });
    }
    /* gốc rạ còn lại sau khi gặt */
    const st = new Kit();
    for (let i = 0; i < 5; i++)
      st.cyl(0.014, 0.018, 0.14, 3, '#cfa652', {
        p: [Math.cos(i * 1.3) * 0.07, 0.06, Math.sin(i * 1.3) * 0.07],
        r: [0.1 * i - 0.2, 0, 0.15],
      });
    this.stub = new THREE.InstancedMesh(st.geometry(), mat(), 64 * MAX_PLOTS);
    this.stub.receiveShadow = true;
    this.stub.frustumCulled = false;
    this.stub.count = 0;
    this.stub.visible = false;
    scene.add(this.stub);

    /* khung gỗ quanh luống: bốn thanh viền, bốn trụ góc vát đầu */
    const kg = new Kit(),
      kh = SIZE / 2 + 0.045;
    for (const s of [-1, 1]) {
      kg.box(kh * 2, 0.2, 0.1, '#b8742f', { p: [0, 0.05, s * kh] });
      kg.box(0.1, 0.2, kh * 2, '#ad6a2a', { p: [s * kh, 0.05, 0] });
      for (const q of [-1, 1]) {
        kg.box(0.17, 0.27, 0.17, '#a4622a', { p: [s * kh, 0.075, q * kh] });
        kg.box(0.13, 0.05, 0.13, '#c98a44', { p: [s * kh, 0.225, q * kh], ink: false });
      }
    }
    this.khungGeo = kg.geometry();
    this.khung = [mat(), inkOf()].map((m, i) => {
      const q = new THREE.InstancedMesh(i ? this.khungGeo.muc : this.khungGeo, m, MAX_PLOTS);
      q.castShadow = q.receiveShadow = !i;
      q.frustumCulled = false;
      q.count = 0;
      scene.add(q);
      return q;
    });

    this.scene = scene;
    this.plots = [];
    this.zero();
    this.acc = 9;
  }

  soilGeo(i) {
    return ((this.geo ??= {})[i] ??= soilGeometry(i));
  }
  /** Khớp số luống và chỗ đặt với trạng thái. giau: luống đang cầm trên tay (hay cả tập luống) thì ẩn đi. */
  layout(state, giau = -1) {
    while (this.plots.length < state.plots.length) {
      const n = this.plots.length,
        m = new THREE.Mesh(this.soilGeo((n % 3) + 1), mat({ soil: true }));
      if (n % 6 > 2) m.rotation.y = Math.PI;
      /* ba kiểu đất, ba luống sau quay ngược */
      m.receiveShadow = true;
      this.scene.add(m);
      this.plots.push({ x: 0, z: 0, soil: m, cut: null, crop: null, born: -9 });
    }
    while (this.plots.length > state.plots.length) this.scene.remove(this.plots.pop().soil);
    this.plots.forEach((p, i) => {
      [p.x, p.z] = center(ITEMS.luong, state.plots[i]);
      p.hide = giau === i || !!giau.has?.(i);
      p.soil.visible = !p.hide;
      p.soil.position.set(p.x, 0, p.z);
      this.setStub(i, null);
    });
    this.khung.forEach((m) => {
      let n = 0;
      for (const p of this.plots) if (!p.hide) m.setMatrixAt(n++, M.makeTranslation(p.x, 0, p.z));
      m.count = n;
      m.instanceMatrix.needsUpdate = true;
    });
    this.acc = 9;
  }

  zero() {
    M.makeScale(0, 0, 0);
    for (const m of Object.values(this.mesh)) {
      for (let i = 0; i < m.count; i++) m.setMatrixAt(i, M);
      m.instanceMatrix.needsUpdate = true;
    }
  }

  at(x, z, pad = 0.06) {
    return this.plots.findIndex((p) => Math.abs(x - p.x) < SIZE / 2 + pad && Math.abs(z - p.z) < SIZE / 2 + pad);
  }

  /** Gieo: cây mới nhú lần lượt từ chỗ ngón tay. */
  planted(i, crop, x, z, now) {
    const p = this.plots[i];
    p.crop = crop;
    p.cut = new Uint8Array(this.cells[crop].length);
    p.born = now;
    p.from = [x - p.x, z - p.z];
    p.stub = false;
    this.setStub(i, null);
  }

  /** Cắt những cây nằm trong tầm lưỡi liềm; trả về toạ độ từng cây vừa cắt. */
  cutAt(i, crop, x, z, reach = REACH[crop] * (this.liem ?? 1)) {
    const p = this.plots[i],
      out = [],
      cells = this.cells[crop];
    p.crop = crop;
    p.cut ??= new Uint8Array(cells.length);
    cells.forEach((c, j) => {
      if (p.cut[j] || Math.hypot(p.x + c.x - x, p.z + c.z - z) > reach) return;
      p.cut[j] = 1;
      out.push([p.x + c.x, p.z + c.z]);
    });
    if (out.length) {
      this.acc = 9;
      if (crop === 'lua') this.setStub(i, p.cut);
    }
    return out;
  }
  /** Xoa tay vun gốc: đánh dấu những khóm trong tầm tay, trả về số khóm vừa chạm. */
  cutShare(i) {
    const c = this.plots[i].cut;
    return c ? c.reduce((a, b) => a + b, 0) / c.length : 0;
  }
  leftover(i) {
    const p = this.plots[i];
    return this.cells[p.crop].filter((_, j) => !p.cut?.[j]).map((c) => [p.x + c.x, p.z + c.z]);
  }
  cleared(i) {
    const p = this.plots[i];
    p.cut = null;
    p.crop = null;
  }

  /** Gốc rạ: chỉ gom những gốc đang có, chưa gặt thì không vẽ gì. */
  setStub(i, cut) {
    this.goc ??= [];
    this.goc[i] = cut;
    let n = 0;
    this.plots.forEach((p, q) => {
      if (!p.hide)
        this.goc[q]?.forEach((co, j) => {
          if (!co) return;
          const c = this.cells.lua[j];
          M.compose(P.set(p.x + c.x, 0.1, p.z + c.z), Q.setFromAxisAngle(UP, c.ry), S.setScalar(1));
          this.stub.setMatrixAt(n++, M);
        });
    });
    this.stub.count = n;
    this.stub.visible = n > 0;
    this.stub.instanceMatrix.needsUpdate = true;
  }

  update(state, now, dt) {
    this.plots.forEach((p, i) => {
      const s = state.plots[i],
        wet = s.wet > 0 ? 0.56 + 0.12 * (1 - Math.min(1, s.wet * 2)) : 1;
      const t = p.soil.material.u.uMul.value,
        d = DRY[s.soil];
      const k = 1 - Math.exp(-dt * 5);
      t.r += (d.r * wet * 1.75 - t.r) * k;
      t.g += (d.g * wet * 1.75 - t.g) * k;
      t.b += (d.b * wet * 1.8 - t.b) * k;
    });
    this.acc += dt;
    const popping = this.plots.some((p) => now - p.born < 1.3);
    const tung =
      !popping &&
      this.plots.some((p, i) => ['nhay', 'sam'].includes(state.plots[i].crop) && state.plots[i].g >= 1 && !p.hide); // củ nhảy đã chín thì tưng, nhân sâm chín thì thở phì phò
    if (this.acc < (popping || tung ? 0 : 0.12)) return;
    this.acc = 0;
    for (const c of Object.keys(GRID)) {
      const m = this.mesh[c],
        cells = this.cells[c],
        g = m.geometry.attributes.aGrow,
        tm = m.geometry.attributes.aTint;
      let n = 0,
        doi = false;
      const ret = c === 'lua' ? 1 : 1 - 0.26 * U.uSnow.value; // cây đóng băng rũ thấp xuống
      this.plots.forEach((p, i) => {
        const s = state.plots[i];
        if (s.crop !== c || p.hide) return;
        const mg = MAU[s.giong],
          [r0, g0, b0] = mg ?? [1, 1, 1],
          w0 = mg ? 0 : 1;
        const giu = CROPS[c].luot && (s.hai ?? 0) < CROPS[c].luot - 1,
          full = giu || s.hai ? lerp(0.86, 1, clamp((s.g - 0.35) / 0.65)) : 1 - (1 - s.g) ** 1.6; // dâu tây hái xong bụi còn nguyên
        cells.forEach((q, j) => {
          let G = s.g;
          if (p.cut?.[j]) {
            if (!giu) return;
            G = 0.35;
          }
          let pop = 1;
          if (now - p.born < 1.3 && p.from)
            pop = ease.back(clamp((now - p.born) * 2.4 - Math.hypot(q.x - p.from[0], q.z - p.from[1]) * 0.42));
          const hurt = (s.hurt ? 0.86 : 1) * ret,
            w = lerp(0.42, 1, full) * q.s * pop * hurt,
            h = lerp(0.17, 1, full) * q.s * pop * hurt;
          let y = 0.09,
            sy = 1;
          if (c === 'nhay' && G >= 1) {
            const b =
              Math.max(0, Math.sin(now * 5.2 + j * 1.9 + i)) * (Math.sin(now * 0.9 + j * 2.7 + i) > 0.1 ? 1 : 0.12);
            y += b * 0.3;
            sy = b < 0.12 ? 0.9 : 1.05;
          }
          if (c === 'sam') {
            y -= 0.16 * (1 - smooth(0.7, 1, G));
            if (G >= 1) sy = 1 + Math.sin(now * 1.6 + j * 1.3 + i) * 0.035;
          }
          M.compose(
            P.set(p.x + q.x, y, p.z + q.z),
            Q.setFromAxisAngle(UP, q.ry),
            S.set(w / Math.sqrt(sy), h * sy, w / Math.sqrt(sy)),
          );
          m.setMatrixAt(n, M);
          g.setXY(n, G, G >= 1 ? 0.1 : q.late);
          if (tm.getW(n) !== w0 || (mg && tm.getX(n) !== Math.fround(r0))) {
            tm.setXYZW(n, r0, g0, b0, w0);
            doi = true;
          }
          n++;
        });
      });
      m.count = Math.max(n, 0);
      m.visible = n > 0;
      m.instanceMatrix.needsUpdate = true;
      g.needsUpdate = true;
      if (doi) tm.needsUpdate = true;
    }
  }
}
