// Tán lá ghép từ từng chiếc lá, như những chấm cọ chồng lên nhau. Máy quay giữ một góc cố định nên chỉ đặt lá ở phía
// nhìn thấy.
import * as THREE from '../vendor/three.min.js';
import { K } from './kit.js';
import { clamp, hash, rng, smooth } from './num.js';

const YAW = 0.23,
  PITCH = 0.77;
export const EYE = new THREE.Vector3(Math.sin(YAW) * Math.cos(PITCH), Math.sin(PITCH), Math.cos(YAW) * Math.cos(PITCH));
const SUN = new THREE.Vector3(-0.5, 0.78, 0.38).normalize();
const face = new THREE.Vector3(),
  tip = new THREE.Vector3(),
  side = new THREE.Vector3(),
  n = new THREE.Vector3(),
  v = new THREE.Vector3();

const LA = [
  [0, 0],
  [0.8, 0.26],
  [1, 0.52],
  [0, 1],
  [-1, 0.52],
  [-0.8, 0.26],
];
/** Một chiếc lá: p gốc lá, nor pháp tuyến để nhận nắng, dir hướng ngọn lá, L dài, W nửa bề rộng, c màu [r,g,b]. */
export function leaf(k, p, nor, dir, L, W, c, kind, sway, flat = 0.75, ripe = c) {
  face.copy(EYE).multiplyScalar(flat).add(nor).normalize();
  tip.copy(dir).addScaledVector(face, -dir.dot(face));
  if (tip.lengthSq() < 1e-4) tip.set(0.01, 1, 0).addScaledVector(face, -face.y);
  tip.normalize();
  side.crossVectors(tip, face);
  const a = k.a,
    kd = (kind + hash(k.dem, 5) * 0.9) / 4,
    d = k.dinh;
  for (const [sx, t] of LA) {
    v.copy(p)
      .addScaledVector(tip, t * L)
      .addScaledVector(side, sx * W);
    a.position.push(v.x, v.y, v.z);
    a.normal.push(nor.x, nor.y, nor.z, 0);
    const s = 0.8 + t * 0.3 + (sx < 0 ? 0.05 : -0.04);
    a.mau.push(c[0] * s, c[1] * s, c[2] * s, sway / 2);
    a.aRipe.push(ripe[0] * s, ripe[1] * s, ripe[2] * s);
    a.aFruit.push(0, 0, 0, 0);
    a.aT.push(t * L, 9, sx * W, 9);
    a.vien.push(0, 0, 0, kd);
  }
  k.ix[1].push(d, d + 2, d + 3, d, d + 3, d + 4);
  k.ix[2].push(d, d + 1, d + 2, d, d + 4, d + 5);
  k.dem += 12; // nhìn xa chỉ vẽ hình thoi, nhìn gần thêm hai mép cong
}

/**
 * Một chùm lá vẽ sẵn (lacay.js): p tâm chùm, nor pháp tuyến nhận nắng, S bề ngang, xoay góc quay trong mặt tấm, o số ô
 * (0, 1 lá, 2 hoa, 3 cành thông). dir: chùm rủ theo hướng này từ p thay vì xoay quanh tâm.
 */
export function the(k, p, nor, S, xoay, c, kind, sway, o = 0, { flat = 0.6, dir = null, dai = S } = {}) {
  face.copy(EYE).multiplyScalar(flat).add(nor).normalize();
  if (dir) tip.copy(dir).negate();
  else tip.set(Math.sin(xoay), Math.cos(xoay), 0);
  tip.addScaledVector(face, -tip.dot(face));
  if (tip.lengthSq() < 1e-4) tip.set(0, 0, -1).addScaledVector(face, face.z);
  tip.normalize();
  side.crossVectors(tip, face);
  const a = k.a,
    kd = (kind + hash(k.dem, 5) * 0.9) / 4,
    d = k.dinh;
  for (const [u, t] of [
    [0, 0],
    [1, 0],
    [1, 1],
    [0, 1],
  ]) {
    v.copy(p)
      .addScaledVector(side, (u - 0.5) * S)
      .addScaledVector(tip, dir ? (t - 1) * dai : (t - 0.5) * S);
    a.position.push(v.x, v.y, v.z);
    a.normal.push(nor.x, nor.y, nor.z, 0);
    a.mau.push(...c, sway / 2);
    a.aRipe.push(...c);
    a.aFruit.push(0, 0, 0, 0);
    a.aT.push(u, 9, t, 10 + o);
    a.vien.push(0, 0, 0, kd);
  }
  k.ix[1].push(d, d + 1, d + 2, d, d + 2, d + 3, d, d + 2, d + 1, d, d + 3, d + 2);
  k.dem += 6;
}

/**
 * Tán lá kiểu cũ rút số ngẫu nhiên cho từng chiếc lá. Rút lại đúng chừng ấy để đá, cỏ, hoa dựng sau đó vẫn nằm nguyên
 * chỗ người chơi đã quen.
 */
function rutSo(r, R, dense, petal, mix) {
  for (let i = 0, m = Math.round(R * R * 470 * dense); i < m; i++) {
    const h = 1 - 2 * ((i + 0.5) / m),
      a = i * 2.39996,
      q = Math.sqrt(1 - h * h);
    if (n.set(Math.cos(a) * q, h, Math.sin(a) * q).dot(EYE) < -0.34) continue;
    r();
    r();
    if (petal && r() < 0.42) {
      r();
      r();
      r();
      continue;
    }
    for (let j = mix ? 6 : 5; j > 0; j--) r();
  }
}

/**
 * Phủ chùm lá lên một khối tròn. k: khối đặc bên trong, lf: lớp lá, tranh: các cụm khác của cùng một tán [[x, y, z],
 * bán kính].
 */
export function clump(
  k,
  lf,
  rNgoai,
  [x, y, z],
  R,
  kind,
  {
    sway = 0,
    L = 0.26,
    squash = 0.88,
    dense = 1,
    mix = 0,
    hoa = null,
    tranh = null,
    day = y - R,
    dinh = y + R,
    o: oLa = -1,
  } = {},
) {
  const petal = hoa && new THREE.Color(hoa),
    sw = typeof sway === 'function' ? sway : () => sway;
  const r = rng(Math.floor(hash(x * 13.7, y * 7.3, z * 11.1) * 1e6) + 1),
    ngaVang = (r() - 0.5) * 0.3;
  rutSo(rNgoai, R, dense, petal, mix); // mỗi cụm ngả màu một chút
  /* sáng ở đỉnh, tối ở đáy: tính theo cụm rồi theo cả tán, nên mắt đọc ra vài khối lớn trước khi thấy lá */
  const sang = (h) => {
    const u = 0.62 + smooth(-0.45, 0.95, n.dot(SUN)) * 0.44;
    return u * (0.84 + 0.22 * clamp((h - day) / (dinh - day)));
  };
  k.ball(R * 0.86, '#fff', {
    d: R > 0.6 ? 2 : 1,
    p: [x, y, z],
    s: [1, squash, 1],
    k: kind,
    ao: 0,
    sway: sw,
    ink: false,
    cf: (a, b, c) => {
      n.set(a, b, c).normalize();
      const q = Math.round(sang(y + b * squash) * 0.74 * 255);
      return `rgb(${q},${q},${q})`;
    },
  });
  const S = Math.max(L * 1.75, R * 0.5),
    count = Math.max(9, Math.round(((12.57 * R * R) / (S * S)) * 2.1 * Math.min(1.5, Math.max(1, dense))));
  const chim = (p) =>
    tranh?.some(
      ([q, S]) => S !== R && (p.x - q[0]) ** 2 + ((p.y - q[1]) / squash) ** 2 + (p.z - q[2]) ** 2 < (S * 0.8) ** 2,
    ); // chùm nằm chìm trong cụm bên cạnh thì không ai thấy
  for (let i = 0; i < count; i++) {
    const h = 1 - 2 * ((i + 0.5) / count),
      a = i * 2.39996 + r() * 0.3,
      q = Math.sqrt(1 - h * h);
    n.set(Math.cos(a) * q, h, Math.sin(a) * q);
    if (n.dot(EYE) < -0.34) continue; // chừa cả phần lộ ra khi người chơi xoay góc nhìn
    const d = R * (0.86 + r() * 0.12),
      p = new THREE.Vector3(x + n.x * d, y + n.y * d * squash, z + n.z * d),
      t = sang(p.y) * (0.95 + r() * 0.12),
      am = (t - 0.85) * 0.5 + ngaVang,
      xanh = mix && r() < mix,
      cu = r(),
      o = oLa < 0 ? (r() < 0.5 ? 0 : 1) : (r(), oLa),
      to = S * (0.86 + r() * 0.3),
      xoay = r() * 6.283;
    if (chim(p)) continue;
    const nor = n.clone();
    the(
      lf,
      p,
      nor,
      to,
      xoay,
      xanh ? [t * 0.95, t, t * 0.9] : [t * (1 + am * 0.4), t, t * (1 - am * 0.5)],
      xanh ? K.LEAF : kind,
      sw(p.y),
      o,
    );
    if (petal && cu < 0.42 && nor.y > -0.25) {
      const s = 0.62 + t * 0.42;
      the(
        lf,
        p.addScaledVector(nor, R * 0.09 + 0.02),
        nor,
        S * (0.62 + cu * 0.3),
        xoay * 1.7,
        [petal.r * s, petal.g * s, petal.b * s],
        K.NONE,
        sw(p.y),
        2,
        { flat: 0.9 },
      );
    }
  }
}

/** Lá kép xòe quạt cho cây trồng: nhìn được từ mọi phía vì ngửa lên trời. */
export function fan(
  k,
  x,
  y,
  z,
  a,
  { L = 0.16, W = 0.06, leaves = 3, spread = 1.1, color, ripe = color, sway = () => 0, tilt = 0.35 },
) {
  const c = new THREE.Color(color),
    q = new THREE.Color(ripe),
    up = new THREE.Vector3(Math.cos(a) * tilt, 1, Math.sin(a) * tilt).normalize();
  for (let j = 0; j < leaves; j++) {
    const b = a + (leaves > 1 ? j / (leaves - 1) - 0.5 : 0) * spread * 2,
      s = 0.86 + hash(j, a) * 0.3;
    leaf(
      k,
      new THREE.Vector3(x, y, z),
      up,
      new THREE.Vector3(Math.cos(b), -0.25, Math.sin(b)),
      L * (1 - Math.abs(j - (leaves - 1) / 2) * 0.1),
      W,
      [c.r * s, c.g * s, c.b * s],
      K.NONE,
      sway(y),
      0,
      [q.r * s, q.g * s, q.b * s],
    );
  }
}
/** Khối thoi mềm có khía: bông lúa, trái đậu. */
export function spindle(rings = [0.5, 1, 0.72, 0.42], n = 5) {
  const m = rings.length,
    p = [],
    pt = (i, j) => {
      if (i < 0) return [0, -1, 0];
      if (i >= m) return [0, 1, 0];
      const a = ((j + (i % 2) * 0.5) / n) * 6.283;
      return [Math.cos(a) * rings[i], -0.72 + (m > 1 ? i / (m - 1) : 0.46) * 1.4, Math.sin(a) * rings[i]];
    };
  for (let i = -1; i < m; i++)
    for (let j = 0; j < n; j++) {
      const a = pt(i, j),
        b = pt(i, j + 1),
        c = pt(i + 1, j),
        d = pt(i + 1, j + 1);
      if (i >= 0) p.push(...a, ...c, ...b);
      if (i < m - 1) p.push(...b, ...c, ...d);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.computeVertexNormals();
  return g;
}

/** Bụi cỏ: vài ngọn lá mảnh xòe từ một gốc. */
export function tuft(lf, r, x, y, z, { h = 0.3, blades = 5, kind = K.GRASS, w = 0.032, mau = [0.98, 1, 0.82] } = {}) {
  const up = new THREE.Vector3(0, 1, 0);
  for (let j = 0; j < blades; j++) {
    const a = (j / blades - 0.5) * 1.5 + (r() - 0.5) * 0.4,
      t = 0.66 + r() * 0.44,
      L = h * (0.75 + r() * 0.5),
      p = new THREE.Vector3(x + a * 0.07, y - 0.01, z + (r() - 0.5) * 0.08),
      base = lf.dinh;
    leaf(
      lf,
      p,
      up,
      new THREE.Vector3(Math.sin(a), 1, (r() - 0.5) * 0.3),
      L,
      w,
      [t * mau[0], t * mau[1], t * mau[2]],
      kind,
      0,
      0.9,
    );
    for (let i = base; i < lf.dinh; i++) {
      const cao = lf.a.position[i * 3 + 1] - y,
        q = 0.6 + 0.4 * clamp((cao / h) * 1.3);
      lf.a.mau[i * 4 + 3] = clamp(cao * 1.1) / 2;
      for (let c = 0; c < 3; c++) lf.a.mau[i * 4 + c] *= q;
    } // gốc cỏ sẫm dần xuống đất
  }
}
export function flower(lf, r, x, y, z, color) {
  const c = new THREE.Color(color),
    up = new THREE.Vector3(0, 1, 0),
    h = 0.2 + r() * 0.1,
    right = new THREE.Vector3(1, 0, 0),
    a0 = r() * 6;
  leaf(lf, new THREE.Vector3(x, y, z), up, up, h, 0.012, [0.16, 0.33, 0.06], K.NONE, 0.12, 0.9);
  for (let j = 0; j < 5; j++) {
    const a = a0 + j * 1.2566,
      s = 0.86 + r() * 0.2;
    leaf(
      lf,
      new THREE.Vector3(x, y + h, z),
      up,
      right.set(Math.cos(a), Math.sin(a) * 0.72, -Math.sin(a) * 0.7),
      0.075,
      0.03,
      [c.r * s, c.g * s, c.b * s],
      K.NONE,
      0.22,
      3,
    );
  }
  leaf(
    lf,
    new THREE.Vector3(x - 0.018, y + h - 0.01, z + 0.02),
    up,
    up,
    0.036,
    0.018,
    [0.85, 0.42, 0.06],
    K.NONE,
    0.22,
    3,
  );
}

const DA = ['#b8ab9a', '#a89c8c', '#c2b6a4', '#9d948a'];
/** Tảng đá tròn cạnh kiểu tranh cũ: màu ấm, chỏm phủ rêu xanh rủ xuống vai. reu: có rêu hay không. */
export function daReu(k, r, x, y, z, R, reu = r() < 0.6) {
  const s = [1.12 + r() * 0.2, 0.74 + r() * 0.12, 0.95 + r() * 0.12],
    a = r() * 6;
  k.ball(R, DA[Math.floor(r() * 4)], { d: 1, p: [x, y, z], s, r: [0, a, 0], jit: 0.2, ao: 0.4 });
  if (!reu) {
    r();
    return;
  }
  for (const [d, muc] of [
    [1, 0],
    [2, 2],
  ])
    k.ball(R * 0.86, '#c4c4c4', {
      d,
      muc,
      p: [x - R * 0.12, y + R * 0.44, z - R * 0.16],
      s: [s[0] * 0.84, 0.5, s[2] * 0.8],
      r: [0, a + 0.5, 0],
      jit: 0.12,
      k: K.GRASS,
      ao: 0.3,
      ink: false,
    });
  if (R > 0.24)
    k.ball(R * 0.3, '#b4b4b4', {
      d: 0,
      sm: true,
      p: [x + R * 0.62 * (r() < 0.5 ? 1 : -1), y + R * 0.12, z + R * 0.66],
      s: [1.2, 0.5, 0.8],
      jit: 0.1,
      k: K.GRASS,
      ao: 0.3,
      ink: false,
    });
  else r();
}
