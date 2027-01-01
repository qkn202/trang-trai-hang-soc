// Bản đồ trại theo ô: đất nào dựng được, ô nào đã có đồ, đi đường nào cho khỏi đụng. Không đụng tới hình ảnh.
import { smooth } from './num.js';

export const streamZ = (x) => -6.5 + Math.sin(x * 0.32) * 0.75 + x * 0.1;
/** Ao ở mé phải trại, bán kính tính như hình bầu dục. */
export const AO = { x: 8.1, z: -0.9, r: 1.75, k: 1.3 };
/**
 * Lá súng trên ao: [lệch x, lệch z, bán kính, loại]; loại 1 có hoa, 2 có ếch. Bộ tô nước đọc cùng bảng này để đặt bóng
 * lá dưới đáy ao.
 */
export const LA_SUNG = [
  [-0.72, 0.28, 0.34, 1],
  [-0.12, 0.66, 0.27, 0],
  [0.55, 0.42, 0.36, 1],
  [0.86, -0.22, 0.26, 2],
  [-1.02, -0.26, 0.25, 0],
  [0.1, 0.02, 0.28, 2],
];
/** Đá nằm giữa dòng suối: [x, z, bán kính], tránh cầu và guồng nước. Bộ tô nước vẽ vòng bọt quanh từng hòn. */
export const DA_SUOI = [
  [-14.4, 0.22, 0.27],
  [-8.7, -0.34, 0.22],
  [-4.5, 0.3, 0.3],
  [2.6, -0.3, 0.2],
  [7.1, 0.28, 0.27],
  [15.2, -0.2, 0.25],
].map(([x, d, R]) => [x, streamZ(x) + d, R]);
/** Mười cây dại mọc quanh bìa trại: [x, z, cỡ, dáng, khu]; mở khu nào thì dọn cây khu đó. */
export const CAY_DAI = [
  [-3.9, -15.4, 1.35, 1003],
  [-10.9, -4.6, 1.2, 1002, 'doi'],
  [10.9, 2.9, 1.2, 1002, 'ao'],
  [11.4, -8.4, 1.15, 1000, 'rung'],
  [-12.2, 3.2, 1.3, 1003, 'doi'],
  [14.1, 7.0, 1.15, 1001, 'ao'],
  [-11.6, 10.4, 1.15, 1000, 'doi'],
  [11.2, 12.0, 1.25, 1],
  [-12.6, -9.6, 1.1, 1000, 'sau'],
  [7.4, -15.6, 1.35, 3],
];
export const aoD = (x, z) => Math.hypot(x - AO.x, (z - AO.z) * AO.k) - AO.r;
/** Cạnh ô, gốc z của hàng 0, và khoảng ô được dùng: cột I0..I1, hàng J0..J1. Một luống đất chiếm 4 x 4 ô. */
export const C = 0.73,
  Z0 = 0.29,
  I0 = -21,
  I1 = 20,
  J0 = -20,
  J1 = 13;
/** Đất có từ đầu là các cột -13..12. Bốn khu ngoài đó mở dần (s.khu): [cột đầu, cột cuối, hàng đầu, hàng cuối]. */
export const KHU = {
  ao: [13, 20, -6, 13],
  doi: [-21, -14, -7, 13],
  sau: [-21, -14, -20, -11],
  rung: [13, 20, -20, -10],
};
/** Ô thuộc khu nào: '' là đất có sẵn, null là không bao giờ dùng được. */
export const khuCua = (i, j) =>
  i >= -13 && i <= 12
    ? ''
    : (Object.keys(KHU).find((k) => {
        const [a, b, c, d] = KHU[k];
        return i >= a && i <= b && j >= c && j <= d;
      }) ?? null);
/** Khung của khu theo mét: [x0, x1, z0, z1]. */
export const khung = (k) => {
  const [a, b, c, d] = KHU[k];
  return [a * C, (b + 1) * C, Z0 + c * C, Z0 + (d + 1) * C];
};
/**
 * Đất trong các khu được san phẳng: 1 ở trong, giảm dần về 0 ở cách rìa ba tới tám mét, chân đồi lượn sóng cho tự
 * nhiên.
 */
const phang = (x, z) => {
  let m = 0;
  const luon = 3.4 + 4.6 * (0.5 + 0.5 * Math.sin(z * 0.52 + 0.8) * Math.cos(x * 0.31 + z * 0.17));
  for (const k in KHU) {
    const [a, b, c, d] = khung(k),
      q = Math.hypot(Math.max(a - x, 0, x - b), Math.max(c - z, 0, z - d));
    m = Math.max(m, 1 - smooth(0.4, luon, q));
  }
  return m;
};
export function groundY(x, z) {
  const p = phang(x, z),
    far = (smooth(11, 25, Math.abs(x)) * 3.4 + smooth(-14, -30, z) * 4.6) * (1 - p);
  const roll =
    (Math.sin(x * 0.35 + 1) * Math.cos(z * 0.28) + Math.sin(x * 0.13 - z * 0.21)) *
    0.28 *
    smooth(7, 13, Math.hypot(x, (z + 1) * 0.72)) *
    (1 - 0.85 * p);
  const d = Math.abs(z - streamZ(x));
  return (
    far * smooth(1.2, 8, d) +
    roll * smooth(0, 1.6, aoD(x, z)) -
    0.75 * (1 - smooth(0.55, 1.35, d)) -
    0.75 * (1 - smooth(-0.5, 0.3, aoD(x, z)))
  );
}

const W = I1 - I0 + 1,
  H = J1 - J0 + 1,
  key = (i, j) => (j - J0) * W + i - I0,
  inside = (i, j) => i >= I0 && i <= I1 && j >= J0 && j <= J1;
/** Hai đầu cầu phải để trống. Sân trước nhà và chỗ xe bay đậu dời được, nên rules.js giữ. */
const CAM = [[-1.75, 0.0, -9, -4.2]];
const DAT = new Uint8Array(W * H);
for (let j = J0; j <= J1; j++)
  for (let i = I0; i <= I1; i++) {
    const x = (i + 0.5) * C,
      z = Z0 + (j + 0.5) * C;
    DAT[key(i, j)] =
      Math.abs(z - streamZ(x)) < 1.42 || aoD(x, z) < 0.3 || CAM.some(([a, b, c, d]) => x > a && x < b && z > c && z < d)
        ? 1
        : 0;
  }
/** Đất trống về địa hình, chưa tính đồ đạc. mo: các khu đã mở. */
export const landOk = (i, j, mo) => {
  if (!inside(i, j) || DAT[key(i, j)]) return false;
  return moO(i, j, mo);
};
/** Ô thuộc đất có sẵn hoặc khu đã mở. */
export const moO = (i, j, mo) => {
  if (!inside(i, j)) return false;
  const k = khuCua(i, j);
  return k === '' || (!!k && !!mo?.includes(k));
};
/** Ô nằm trên suối hay ao. rong: người còn đứng được bao xa mép nước. */
export const nuocO = (i, j, rong = 1.42) => {
  const x = (i + 0.5) * C,
    z = Z0 + (j + 0.5) * C;
  return Math.abs(z - streamZ(x)) < rong || aoD(x, z) < (rong < 1.4 ? 0.2 : 0.3);
};

/** Guồng nước dựng trên suối ở mé phải; máng dẫn vào bể đá chiếm sáu ô bờ. */
export const GUONG = {
  x: 11.22,
  o: [
    [16, -6],
    [16, -5],
    [16, -4],
    [17, -6],
    [17, -5],
    [17, -4],
  ],
};

/** Bề ngang và bề sâu (số ô) của món o khi đã xoay. */
export const span = (it, o) => (o.r % 2 ? [it.d, it.w] : [it.w, it.d]);
export const center = (it, o) => {
  const [w, d] = span(it, o);
  return [(o.i + w / 2) * C, Z0 + (o.j + d / 2) * C];
};
/** Ô góc của món đồ khi tâm món đặt gần điểm (x, z) nhất. */
export const snap = (it, r, x, z) => {
  const [w, d] = span(it, { r });
  return { i: Math.round(x / C - w / 2), j: Math.round((z - Z0) / C - d / 2), r };
};
export const cells = (it, o) => {
  const [w, d] = span(it, o),
    a = [];
  for (let j = 0; j < d; j++) for (let i = 0; i < w; i++) a.push([o.i + i, o.j + j]);
  return a;
};

/** Lưới đường đi: suối chặn trừ mặt cầu, đồ đạc chặn trừ đường đá. */
export class Nav {
  constructor() {
    this.b = new Uint8Array(W * H);
    this.set([]);
  }
  /** Ô bị chặn thêm mà không phải đồ của người chơi (xe hàng ghé trại), giữ qua mỗi lần dựng lại lưới. */
  chanThem(k, o) {
    this.rieng ??= {};
    if (`${o}` === `${this.rieng[k] ?? ''}`) return false;
    this.rieng[k] = o;
    this.them = Object.values(this.rieng).flat();
    this.set(...(this.cu ?? [[]]));
    return true;
  }
  /** Tên ô (i, j) trong lưới. */
  ten(i, j) {
    return key(i, j);
  }
  /**
   * Đứng ở (x, z) có bị món cao hay hòn đá ngay trước mặt che không. cao: ô có đồ cao; cay: tâm các gốc cây; da: đá
   * trên mặt đất [x, z, R].
   */
  khuat(x, z) {
    if (this.vuong?.(x, z, 0.04)) return true;
    const o = (a, b) => {
      const c = key(...this.cell(x + a, z + b));
      return this.cao?.has(c) || this.caoSan?.has(c);
    };
    if (o(-0.35, 0.6) || o(0.35, 0.6) || o(-0.35, 1.2) || o(0.35, 1.2) || o(0, 1.7)) return true;
    return (
      !!this.cay?.some(([a, b]) => Math.abs(a - x) < 0.95 && b - z > -0.1 && b - z < 2.5) ||
      !!this.da?.some(([a, b, R]) => Math.abs(a - x) < R + 0.2 && b - z > -0.1 && b - z < R + 0.42)
    );
  }
  /** Chỗ trống gần (x, z) nhất mà nhìn thấy cả người; quanh đó không có thì lấy chỗ trống gần nhất. */
  thoang(x, z, xa = 2.4) {
    const ok = (u, w) => this.free(u, w) && !this.khuat(u, w) && !this.ganNguoi?.(u, w);
    if (ok(x, z)) return [x, z];
    const goc = this.near(x, z);
    let best = null,
      bd = xa + 1;
    for (let r = 0.25; r <= xa; r += 0.25)
      for (let q = 0; q < 20; q++) {
        const a = (q / 20) * 6.2832,
          X = x + Math.cos(a) * r,
          Z = z + Math.sin(a) * r,
          d = r + (Math.sin(a) < 0 ? 0.25 : 0);
        if (d < bd && ok(X, Z) && (xa > 2.5 || this.clear(X, Z, ...goc))) {
          bd = d;
          best = [X, Z];
        }
      }
    if (best) return best;
    for (let r = 0.3; r <= Math.max(xa, 3.6); r += 0.3)
      for (let q = 0; q < 20; q++) {
        const a = (q / 20) * 6.2832,
          X = x + Math.cos(a) * r,
          Z = z + Math.sin(a) * r;
        if (this.free(X, Z) && !this.vuong?.(X, Z, 0.04) && !this.ganNguoi?.(X, Z)) return [X, Z];
      }
    return goc;
  }
  set(blocked, mo) {
    this.cu = [blocked, mo];
    for (let j = J0; j <= J1; j++)
      for (let i = I0; i <= I1; i++) {
        const x = (i + 0.5) * C,
          z = Z0 + (j + 0.5) * C;
        this.b[key(i, j)] =
          (Math.abs(z - streamZ(x)) < 1.15 && i !== -2) ||
          aoD(x, z) < 0.2 ||
          (khuCua(i, j) !== '' && !mo?.includes(khuCua(i, j)))
            ? 1
            : 0;
      }
    for (const [i, j] of [...blocked, ...(this.them ?? [])]) if (inside(i, j)) this.b[key(i, j)] = 1;
  }
  cell(x, z) {
    return [Math.max(I0, Math.min(I1, Math.floor(x / C))), Math.max(J0, Math.min(J1, Math.floor((z - Z0) / C)))];
  }
  free(x, z) {
    const [i, j] = this.cell(x, z);
    return !this.b[key(i, j)];
  }
  /** Chỗ trống gần (x, z) nhất. */
  near(x, z) {
    const ok = (u, w) => this.free(u, w) && !this.vuong?.(u, w, 0.03) && !this.ganNguoi?.(u, w);
    if (ok(x, z)) return [x, z];
    for (let r = 0.2; r <= 3.2; r += 0.2) {
      let best = null,
        bd = 99;
      for (let q = 0; q < 16; q++) {
        const a = (q / 16) * 6.2832,
          X = x + Math.cos(a) * r,
          Z = z + Math.sin(a) * r;
        if (ok(X, Z) && r < bd) {
          bd = r;
          best = [X, Z];
        }
      }
      if (best) return best;
    }
    const [a, b] = this.cell(x, z);
    let best = null,
      bd = 99,
      tam = null,
      td = 99;
    for (let j = J0; j <= J1; j++)
      for (let i = I0; i <= I1; i++)
        if (!this.b[key(i, j)]) {
          const X = (i + 0.5) * C,
            Z = Z0 + (j + 0.5) * C,
            d = Math.hypot(i - a, j - b);
          if (d < td) {
            td = d;
            tam = [X, Z];
          }
          if (d < bd && !this.vuong?.(X, Z, 0.03) && !this.ganNguoi?.(X, Z)) {
            bd = d;
            best = [X, Z];
          }
        }
    return best ?? tam ?? [x, z];
  }
  clear(x0, z0, x1, z1) {
    const n = Math.ceil(Math.hypot(x1 - x0, z1 - z0) / 0.2);
    for (let q = 1; q < n; q++) if (!this.free(x0 + ((x1 - x0) * q) / n, z0 + ((z1 - z0) * q) / n)) return false;
    return true;
  }
  /**
   * Các điểm cần đi qua để tới (x1, z1), đã bỏ bớt khúc thẳng. Không có đường trống thì đi lối vướng ít nhất: lách qua
   * đồ đạc chứ không giẫm lên luống (ruong) hay lội suối.
   */
  path(x0, z0, x1, z1) {
    if (this.clear(x0, z0, x1, z1)) return [[x1, z1]];
    [x1, z1] = this.near(x1, z1);
    return this.tim(x0, z0, x1, z1) ?? this.tim(x0, z0, x1, z1, true) ?? [[x1, z1]];
  }
  tim(x0, z0, x1, z1, lach = false) {
    const gia = (k, j, i) =>
        !this.b[k]
          ? 0
          : !lach
            ? -1
            : this.ruong?.has(k) || Math.abs(Z0 + (j + 0.5) * C - streamZ((i + 0.5) * C)) < 1.15
              ? 400
              : 12,
      sach = (a, b) =>
        lach ? this.clear(...a, ...b) || Math.hypot(a[0] - b[0], a[1] - b[1]) < C * 1.5 : this.clear(...a, ...b);
    const s = this.cell(...this.near(x0, z0)),
      t = this.cell(x1, z1),
      S = key(...s),
      T = key(...t),
      from = new Int32Array(W * H).fill(-1),
      cost = new Float32Array(W * H).fill(1e9),
      open = [S];
    cost[S] = 0;
    from[S] = S;
    while (open.length) {
      let m = 0;
      for (let q = 1; q < open.length; q++) if (cost[open[q]] < cost[open[m]]) m = q;
      const c = open.splice(m, 1)[0];
      if (c === T) break;
      const ci = (c % W) + I0,
        cj = Math.floor(c / W) + J0;
      for (let dj = -1; dj <= 1; dj++)
        for (let di = -1; di <= 1; di++) {
          const i = ci + di,
            j = cj + dj;
          if ((!di && !dj) || !inside(i, j)) continue;
          const k = key(i, j),
            them = gia(k, j, i);
          if (them < 0 || (di && dj && (this.b[key(ci, j)] || this.b[key(i, cj)]))) continue;
          const g = cost[c] + Math.hypot(di, dj) + them;
          if (g < cost[k] - 1e-4) {
            cost[k] = g;
            from[k] = c;
            open.push(k);
          }
        }
    }
    if (from[T] < 0) return null;
    const p = [[x1, z1]];
    for (let c = from[T]; c !== S; c = from[c])
      p.unshift([((c % W) + I0 + 0.5) * C, Z0 + (Math.floor(c / W) + J0 + 0.5) * C]);
    const out = [];
    let a = [x0, z0];
    for (let q = 0; q < p.length; q++)
      if (q === p.length - 1 || !sach(a, p[q + 1])) {
        out.push(p[q]);
        a = p[q];
      }
    return out;
  }
}
