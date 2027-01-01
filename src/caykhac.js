// Cây dại đủ loài, mỗi loài một dáng đọc ra được từ xa: bạch dương thân trắng, dương cao như cột, liễu rủ bên nước, sồi
// già tán rộng. Cây ăn quả của trại vẫn ở vuon.js.
import * as THREE from '../vendor/three.min.js';
import { K, Kit, clamp, laOf, rng } from './kit.js';
import { EYE, clump, leaf, the } from './foliage.js';

/** Thứ tự loài, khớp với số v từ 1000 trở lên trong danh sách cây của khung cảnh. */
export const LOAI = ['bach', 'duongcot', 'lieu', 'soigia'];
/** Bề rộng và chiều cao tán từng loài, để đổ bóng cho cây đứng ngoài tầm bóng thật. */
export const TAM = { bach: [0.8, 4.0], duongcot: [0.62, 4.6], lieu: [1.35, 3.3], soigia: [1.6, 3.2] };

/* cụm tán: [[x, y, z], bán kính, độ dẹt] */
const TAN = {
  bach: [
    [[0.1, 1.98, 0.06], 0.52, 0.92],
    [[0.3, 2.5, 0], 0.48, 1.0],
    [[-0.22, 2.62, 0.02], 0.47, 1.05],
    [[0.06, 3.14, 0.02], 0.44, 1.12],
    [[0, 3.68, 0], 0.27, 1.5],
  ],
  duongcot: [
    [[0, 1.12, 0.04], 0.44, 1.05],
    [[0.05, 1.72, 0], 0.54, 1.12],
    [[-0.05, 2.4, 0.03], 0.52, 1.2],
    [[0.04, 3.1, 0], 0.44, 1.28],
    [[-0.01, 3.76, 0.02], 0.32, 1.4],
    [[0.01, 4.3, 0], 0.18, 1.7],
  ],
  lieu: [
    [[0.1, 2.62, 0], 0.78, 0.72],
    [[-0.56, 2.42, 0.1], 0.56, 0.72],
    [[0.78, 2.36, 0.06], 0.54, 0.72],
    [[0.14, 2.32, 0.56], 0.5, 0.72],
  ],
  soigia: [
    [[0, 2.12, -0.1], 0.86, 0.8],
    [[-1.02, 1.86, 0.02], 0.62, 0.78],
    [[1.04, 1.94, -0.04], 0.62, 0.78],
    [[-0.52, 2.6, -0.02], 0.58, 0.8],
    [[0.5, 2.68, 0], 0.6, 0.8],
    [[0.1, 1.66, 0.62], 0.5, 0.74],
    [[-1.5, 1.56, 0.16], 0.36, 0.76],
    [[1.52, 1.6, 0.14], 0.38, 0.76],
    [[0.02, 3.02, -0.04], 0.4, 0.8],
  ],
};
/* sắc lá nhân lên màu theo mùa: bạch dương non và ngả vàng, liễu xanh vàng, sồi sẫm */
const SAC = {
  bach: [1.1, 1.22, 0.86],
  duongcot: [0.9, 1.05, 0.82],
  lieu: [0.98, 1.02, 0.6],
  soigia: [0.8, 0.86, 0.72],
};
/* mùa thu mỗi loài một màu: bạch dương vàng tươi, dương vàng đất, liễu còn xanh vàng, sồi nâu đỏ */
const SAC_THU = {
  bach: [1.12, 1.78, 0.9],
  duongcot: [1.0, 1.4, 0.9],
  lieu: [0.78, 1.42, 1.1],
  soigia: [0.84, 0.66, 0.7],
};
const sway = (y) => clamp((y - 0.8) * 0.11, 0, 0.32);

/** Thân cong theo các điểm [x, y, z, bán kính]. */
function than(k, P, mau, o = {}) {
  const a = new THREE.Vector3(),
    b = new THREE.Vector3(),
    e = new THREE.Euler(),
    q = new THREE.Quaternion(),
    up = new THREE.Vector3(0, 1, 0);
  for (let i = 1; i < P.length; i++) {
    a.set(...P[i - 1]);
    b.set(...P[i]);
    const r1 = P[i - 1][3],
      r2 = P[i][3],
      d = b.clone().sub(a),
      L = d.length();
    e.setFromQuaternion(q.setFromUnitVectors(up, d.divideScalar(L)));
    k.cyl(r2, r1, L * 1.05, r1 > 0.1 ? 10 : 6, typeof mau === 'function' ? mau(i) : mau, {
      p: a.add(b).multiplyScalar(0.5).toArray(),
      r: [e.x, e.y, e.z],
      sway,
      ao: 0.12,
      jit: 0.04,
      ink: r1 > 0.05,
      ...o,
    });
  }
}
/** Gốc xòe vài nhánh rễ. */
function re(k, r, R, n, mau) {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.283 + r() * 0.6,
      l = R * (1.5 + r() * 0.7);
    than(
      k,
      [
        [Math.cos(a) * R * 0.4, R * 1.15, Math.sin(a) * R * 0.4, R * 0.42],
        [Math.cos(a) * l, 0.02, Math.sin(a) * l, R * 0.13],
      ],
      mau,
    );
  }
}

const THAN = {
  bach(k, r) {
    const T = '#e9e3d6',
      X = '#3a332e',
      chinh = [
        [0, -0.05, 0, 0.13],
        [0.03, 0.75, 0.01, 0.105],
        [-0.03, 1.6, 0.02, 0.088],
        [0.05, 2.6, 0, 0.062],
        [0.02, 3.5, 0, 0.034],
      ],
      phu = [
        [0.1, -0.05, 0.05, 0.08],
        [0.26, 0.8, 0.08, 0.066],
        [0.4, 1.7, 0.04, 0.045],
        [0.44, 2.4, 0, 0.026],
      ];
    than(k, chinh, T, { jit: 0.02 });
    than(k, phu, '#dfd8ca', { jit: 0.02 });
    than(
      k,
      [
        [-0.02, 1.7, 0.02, 0.05],
        [-0.42, 2.35, 0, 0.026],
      ],
      T,
    );
    than(
      k,
      [
        [0.03, 2.3, 0, 0.042],
        [0.34, 3.0, 0, 0.022],
      ],
      T,
    );
    /* vệt đen ngang thân, chỉ rải phía mắt nhìn thấy */
    const vet = (P, n) => {
      for (let i = 0; i < n; i++) {
        const y = 0.1 + ((i + r() * 0.7) / n) * 2.3;
        let j = 1;
        while (j < P.length - 1 && P[j][1] < y) j++;
        const [A, B] = [P[j - 1], P[j]],
          t = clamp((y - A[1]) / (B[1] - A[1])),
          R = A[3] + (B[3] - A[3]) * t,
          a = 1.34 + (r() - 0.5) * 2.4;
        k.ball(1, X, {
          d: 0,
          sm: true,
          p: [A[0] + (B[0] - A[0]) * t + Math.cos(a) * R * 0.9, y, A[2] + (B[2] - A[2]) * t + Math.sin(a) * R * 0.9],
          s: [R * (0.36 + r() * 0.4), 0.012 + r() * 0.016, R * 0.2],
          r: [0, -a + Math.PI / 2, 0],
          ao: 0,
          ink: false,
          sway,
        });
      }
    };
    vet(chinh, 11);
    vet(phu, 6);
    k.cyl(0.135, 0.17, 0.2, 9, '#5a4e44', { p: [0, 0.05, 0], ao: 0.2 });
  },
  duongcot(k, r) {
    than(
      k,
      [
        [0, -0.05, 0, 0.16],
        [0.02, 0.5, 0, 0.12],
        [0, 1.6, 0, 0.09],
        [0, 3.2, 0, 0.04],
      ],
      '#7d6a55',
    );
    re(k, r, 0.13, 4, '#6f5c49');
  },
  lieu(k, r) {
    const M = '#75583e';
    than(
      k,
      [
        [-0.12, -0.05, 0, 0.27],
        [-0.06, 0.5, 0.02, 0.21],
        [0.08, 1.15, 0, 0.17],
        [0.12, 1.75, 0, 0.14],
      ],
      M,
    );
    than(
      k,
      [
        [0.08, 1.2, 0, 0.13],
        [-0.36, 1.85, 0.06, 0.08],
        [-0.6, 2.4, 0.08, 0.05],
      ],
      M,
    );
    than(
      k,
      [
        [0.1, 1.5, 0, 0.12],
        [0.55, 2.0, 0.04, 0.07],
        [0.8, 2.4, 0.05, 0.045],
      ],
      M,
    );
    re(k, r, 0.24, 6, '#6a4f37');
  },
  soigia(k, r) {
    const M = '#6e4f37';
    than(
      k,
      [
        [0, -0.05, 0, 0.34],
        [0, 0.45, 0, 0.26],
        [0.02, 1.0, 0, 0.23],
        [0, 1.6, -0.04, 0.17],
      ],
      M,
    );
    than(
      k,
      [
        [-0.05, 0.92, 0, 0.17],
        [-0.52, 1.35, 0.03, 0.115],
        [-1.05, 1.7, 0.04, 0.07],
      ],
      M,
    );
    than(
      k,
      [
        [0.05, 1.0, 0, 0.17],
        [0.56, 1.45, 0, 0.115],
        [1.08, 1.8, 0, 0.07],
      ],
      M,
    );
    than(
      k,
      [
        [0, 1.05, 0.05, 0.11],
        [0.06, 1.5, 0.42, 0.06],
      ],
      M,
    );
    re(k, r, 0.3, 7, '#644631');
    k.ball(0.085, '#2c1e14', { d: 1, p: [0.07, 0.66, 0.235], s: [0.72, 1.1, 0.35], ink: false, ao: 0 });
  },
};

/** Tán một loài. thu: sắc mùa thu, cùng một hình. */
function tan(ten, seed, base, thu) {
  const k = new Kit(),
    lf = new Kit(),
    r = rng(seed),
    cum = TAN[ten],
    day = cum.reduce((m, [p, R]) => Math.min(m, p[1] - R), 9),
    dinh = cum.reduce((m, [p, R]) => Math.max(m, p[1] + R), 0),
    [a, b, c] = (thu ? SAC_THU : SAC)[ten],
    nho = { bach: 0.19, duongcot: 0.2, lieu: 0.2, soigia: 0.25 }[
      ten
    ]; /* chùm lá to hơn cây trong sân một chút: cây rừng đứng xa, bớt được một phần ba số lá */
  for (const [p, R, squash = 0.88] of cum)
    clump(k, lf, r, p, R, K.LEAF, { sway, L: nho, dense: 1.15, squash, tranh: cum.map(([q, S]) => [q, S]), day, dinh });
  if (ten === 'lieu') {
    /* rèm lá rủ: dải cành mảnh nâu xanh mọc từ trong tán cong mềm rồi buông; lá bám sát hai bên cành, nửa trên dày,
       đầu sợi thưa */
    const n = new THREE.Vector3(),
      d = new THREE.Vector3(),
      P = new THREE.Vector3(),
      T = new THREE.Vector3(),
      B = new THREE.Vector3(),
      N0 = new THREE.Vector3(),
      S = 5;
    for (const [ci, m, dai, sg] of [
      [0, 17, 1.48, 0.96],
      [0, 9, 1.08, 0.62],
      [1, 11, 1.42, 0.92],
      [2, 11, 1.42, 0.92],
      [3, 8, 1.32, 0.95],
    ]) {
      const [[cx, cy, cz], R0] = cum[ci];
      for (let i = 0; i < m; i++) {
        const g = ((i + r() * 0.65) / m) * 6.283,
          x = Math.cos(g),
          z = Math.sin(g);
        n.set(x * 0.8, 0.5, z * 0.8).normalize();
        if (x * EYE.x + z * EYE.z < -0.55) continue;
        const t0 = sg * (0.84 + 0.26 * clamp(-x * 0.6 + z * 0.3 + 0.4) + r() * 0.12),
          l = dai * (0.74 + r() * 0.4),
          nga = (r() - 0.5) * 0.18,
          ngaZ = (r() - 0.5) * 0.11,
          y0 = cy + (0.04 + r() * 0.2) * R0,
          sw0 = sway(y0);
        const diem = (u, O) => {
          const rad = R0 * (0.38 + 0.76 * Math.sin(u * 1.32) + 0.08 * u);
          return O.set(
            cx + x * rad + nga * u * u,
            y0 + 0.06 * Math.sin(u * 2.1) * (1 - u) - l * (0.16 * u + 0.84 * u * u),
            cz + z * rad * 0.96 + ngaZ * u * u,
          );
        };
        const dau = k.dinh,
          KA = k.a;
        for (let s = 0; s <= S; s++) {
          const u = s / S,
            w = (0.012 - 0.007 * u) * 0.5,
            sw = sw0 * (1 - u * 0.3) + u * 0.24,
            sh = (0.74 + 0.28 * clamp(-x * 0.5 + 0.35)) * (1.04 - u * 0.14);
          diem(u, P);
          diem(Math.min(1, u + 0.08), T).sub(diem(Math.max(0, u - 0.08), B));
          if (T.lengthSq() < 1e-6) T.set(0, -1, 0);
          T.normalize();
          B.crossVectors(T, EYE);
          if (B.lengthSq() < 1e-6) B.set(1, 0, 0);
          B.normalize();
          N0.set(EYE.x * 0.7 + x * 0.3, 0.24 + (1 - u) * 0.25, EYE.z * 0.7 + z * 0.3).normalize();
          const mr = (0.31 * sh) / a,
            mg = (0.36 * sh) / b,
            mb = (0.17 * sh) / c;
          for (const sx of [-1, 1]) {
            KA.position.push(P.x + B.x * sx * w, P.y + B.y * sx * w, P.z + B.z * sx * w);
            KA.normal.push(N0.x, N0.y, N0.z, 0);
            KA.mau.push(mr, mg, mb, sw / 2);
            KA.aRipe.push(mr, mg, mb);
            KA.aFruit.push(0, 0, 0, 0);
            KA.aT.push(u * l, 9, sx * w, 9);
            KA.vien.push(0, 0, 0, 0);
          }
          if (s) {
            const q = dau + (s - 1) * 2;
            k.ix[1].push(q, q + 1, q + 3, q, q + 3, q + 2);
            k.dem += 6;
          }
        }
        const M = Math.max(8, Math.round(l * 8.1));
        for (let j = 0; j < M; j++) {
          const u = 0.11 + 0.86 * ((j + (j % 2) * 0.12) / Math.max(1, M - 1)) ** 1.58,
            s = j % 2 ? 1 : -1,
            sw = sw0 * (1 - u * 0.3) + u * 0.24,
            t1 = t0 * (1.06 - u * 0.22) * (0.94 + r() * 0.12);
          diem(u, P);
          diem(Math.min(1, u + 0.06), T)
            .sub(diem(Math.max(0, u - 0.06), B))
            .normalize();
          B.crossVectors(T, EYE).normalize();
          d.copy(T)
            .addScaledVector(B, s * (0.38 - u * 0.1))
            .normalize();
          leaf(lf, P, n, d, 0.225 - u * 0.068, 0.032 - u * 0.008, [t1 * 0.96, t1 * 1.02, t1 * 0.8], K.LEAF, sw, 0.5);
        }
      }
    }
  }
  if (ten === 'bach') {
    /* nhánh nhỏ rủ ở mép tán, cho đường viền tơi ra chứ không tròn như mây */
    const n = new THREE.Vector3();
    for (let i = 0; i < 30; i++) {
      const g = r() * 6.283,
        h = 1.62 + r() * 1.95,
        R = 0.62 * (1 - ((h - 1.62) / 2.6) ** 1.6) * (0.92 + r() * 0.2),
        x = Math.cos(g),
        z = Math.sin(g),
        t = 0.7 + 0.32 * clamp(-x * 0.5 + (h - 1.6) * 0.3 + 0.25) + r() * 0.1;
      n.set(x * 0.85, 0.5, z * 0.85).normalize();
      if (n.dot(EYE) < -0.3) continue;
      the(
        lf,
        new THREE.Vector3(0.04 + x * R, h, z * R),
        n.clone(),
        0.24 + r() * 0.08,
        0,
        [t, t, t * 0.94],
        K.LEAF,
        sway(h),
        r() < 0.5 ? 0 : 1,
        { flat: 0.4, dir: new THREE.Vector3(x * 0.75, -1, z * 0.75), dai: 0.34 + r() * 0.16 },
      );
    }
  }
  for (const q of [k, lf])
    for (let i = 0; i < q.dinh; i++) {
      q.a.mau[i * 4] *= a;
      q.a.mau[i * 4 + 1] *= b;
      q.a.mau[i * 4 + 2] *= c;
    }
  return [
    [k.geometry(), base],
    [lf.geometry(), laOf()],
  ];
}
/** Cành trần mùa đông. canh: hàm dựng cành của vuon.js. */
function tru(ten, seed, base, canh) {
  const cum = TAN[ten].filter(([, R]) => ten !== 'soigia' || R > 0.45).map(([p, R]) => [p, R]),
    goc = { bach: [0, 1.6, 0.02], duongcot: [0, 0.9, 0], lieu: [0.1, 1.7, 0], soigia: [0, 1.4, 0] }[ten],
    L = canh(seed, base, cum, [], goc, { bach: 0.5, duongcot: 0.55, lieu: 0.8, soigia: 1.15 }[ten]);
  if (ten !== 'lieu') return L;
  /* sợi mùa đông mọc trực tiếp từ cành thật trong L, uốn cong mềm rồi rủ, không có que thẳng đứng lơ lửng */
  const g0 = L[0][0],
    VP = g0.attributes.position,
    VI = g0.index.array,
    ke = Array.from({ length: VP.count }, () => []),
    da = new Uint8Array(VP.count),
    nhanh = [];
  for (let i = 0; i < VI.length; i += 3) {
    const a = VI[i],
      b = VI[i + 1],
      c = VI[i + 2];
    ke[a].push(b, c);
    ke[b].push(a, c);
    ke[c].push(a, b);
  }
  for (let i = 0; i < VP.count; i++)
    if (!da[i]) {
      const q = [i];
      da[i] = 1;
      for (let h = 0; h < q.length; h++)
        for (const nb of ke[q[h]])
          if (!da[nb]) {
            da[nb] = 1;
            q.push(nb);
          }
      if (q.length < 12) continue;
      let cx = 0,
        cy = 0,
        cz = 0;
      for (const v of q) {
        cx += VP.getX(v);
        cy += VP.getY(v);
        cz += VP.getZ(v);
      }
      cx /= q.length;
      cy /= q.length;
      cz /= q.length;
      let xa = q[0],
        bd = -1;
      for (const v of q) {
        const d2 = (VP.getX(v) - cx) ** 2 + (VP.getY(v) - cy) ** 2 + (VP.getZ(v) - cz) ** 2;
        if (d2 > bd) {
          bd = d2;
          xa = v;
        }
      }
      const al = Math.sqrt(bd) || 1,
        ax = (VP.getX(xa) - cx) / al,
        ay = (VP.getY(xa) - cy) / al,
        az = (VP.getZ(xa) - cz) / al;
      let t0 = 9,
        t1 = -9;
      for (const v of q) {
        const t = (VP.getX(v) - cx) * ax + (VP.getY(v) - cy) * ay + (VP.getZ(v) - cz) * az;
        if (t < t0) t0 = t;
        if (t > t1) t1 = t;
      }
      const A = [0, 0, 0, 0],
        B = [0, 0, 0, 0];
      for (const v of q) {
        const t = (VP.getX(v) - cx) * ax + (VP.getY(v) - cy) * ay + (VP.getZ(v) - cz) * az;
        if (t < t0 + 0.03) {
          A[0] += VP.getX(v);
          A[1] += VP.getY(v);
          A[2] += VP.getZ(v);
          A[3]++;
        }
        if (t > t1 - 0.03) {
          B[0] += VP.getX(v);
          B[1] += VP.getY(v);
          B[2] += VP.getZ(v);
          B[3]++;
        }
      }
      let P0 = [A[0] / A[3], A[1] / A[3], A[2] / A[3]],
        P1 = [B[0] / B[3], B[1] / B[3], B[2] / B[3]];
      if (P0[1] > P1[1]) [P0, P1] = [P1, P0];
      if (P1[1] > 1.98 && Math.hypot(P1[0] - 0.1, P1[2]) > 0.4) nhanh.push([P0, P1, Math.atan2(P1[2], P1[0] - 0.1)]);
    }
  nhanh.sort((a, b) => a[2] - b[2]);
  const k = new Kit(),
    r = rng(seed + 5),
    P = new THREE.Vector3(),
    T = new THREE.Vector3(),
    B = new THREE.Vector3(),
    N0 = new THREE.Vector3(),
    S = 5,
    M = Math.min(35, nhanh.length),
    KA = k.a;
  for (let i = 0; i < M; i++) {
    const [A, B1] = nhanh[Math.floor(((i + r() * 0.6) / M) * nhanh.length) % nhanh.length],
      t = 0.5 + r() * 0.48;
    const ox = A[0] + (B1[0] - A[0]) * t,
      oy = A[1] + (B1[1] - A[1]) * t,
      oz = A[2] + (B1[2] - A[2]) * t;
    let dx = ox - 0.1 + (B1[0] - A[0]) * 0.5,
      dz = oz + (B1[2] - A[2]) * 0.5;
    const dl = Math.hypot(dx, dz) || 1;
    dx /= dl;
    dz /= dl;
    const l = 0.85 + r() * 0.65,
      vong = 0.16 + r() * 0.14,
      nga = (r() - 0.5) * 0.2 + (dx > 0 ? 0.06 : -0.06),
      ngaZ = (r() - 0.5) * 0.13,
      sw0 = clamp((oy - 0.9) * 0.08, 0, 0.2),
      c0 = r() < 0.5 ? [0.34, 0.33, 0.17] : [0.27, 0.28, 0.14];
    const diem = (u, O) => {
      const ra = vong * Math.sin(u * 1.3) + 0.09 * u;
      return O.set(
        ox + dx * ra + nga * u * u,
        oy + 0.03 * Math.sin(u * 2.2) * (1 - u) - l * (0.18 * u + 0.82 * u * u),
        oz + dz * ra + ngaZ * u * u,
      );
    };
    const dau = k.dinh;
    for (let s = 0; s <= S; s++) {
      const u = s / S,
        w = (0.012 - 0.007 * u) * 0.5,
        sw = sw0 + u * 0.14,
        sh = 1.04 - u * 0.16;
      diem(u, P);
      diem(Math.min(1, u + 0.08), T).sub(diem(Math.max(0, u - 0.08), B));
      if (T.lengthSq() < 1e-6) T.set(0, -1, 0);
      T.normalize();
      B.crossVectors(T, EYE);
      if (B.lengthSq() < 1e-6) B.set(1, 0, 0);
      B.normalize();
      N0.set(EYE.x * 0.75 + dx * 0.25, 0.16 + (1 - u) * 0.18, EYE.z * 0.75 + dz * 0.25).normalize();
      for (const sx of [-1, 1]) {
        KA.position.push(P.x + B.x * sx * w, P.y + B.y * sx * w, P.z + B.z * sx * w);
        KA.normal.push(N0.x, N0.y, N0.z, 0);
        KA.mau.push(c0[0] * sh, c0[1] * sh, c0[2] * sh, sw / 2);
        KA.aRipe.push(c0[0] * sh, c0[1] * sh, c0[2] * sh);
        KA.aFruit.push(0, 0, 0, 0);
        KA.aT.push(u * l, 9, sx * w, 9);
        KA.vien.push(0, 0, 0, 0);
      }
      if (s) {
        const q = dau + (s - 1) * 2;
        k.ix[1].push(q, q + 1, q + 3, q, q + 3, q + 2);
        k.dem += 6;
      }
    }
  }
  return [...L, [k.geometry(), base]];
}
/** Các phần của mọi loài: than_<loài>, tan<loài> khi có lá. */
export function dungCay(base) {
  const P = {};
  LOAI.forEach((t, i) => {
    const k = new Kit();
    THAN[t](k, rng(300 + i));
    P[`than_${t}`] = [[k.geometry(), base]];
    P[`tan${t}`] = tan(t, 320 + i, base);
  });
  return P;
}
/** tru<loài>: cành trụi lá, chỉ dựng khi mùa đông tới. */
export const dungTru = (base, canh) => Object.fromEntries(LOAI.map((t, i) => [`tru${t}`, tru(t, 340 + i, base, canh)]));
/** Tán mùa thu, chỉ dựng khi mùa thu tới. */
export const dungThu = (base) => Object.fromEntries(LOAI.map((t, i) => [`thu${t}`, tan(t, 320 + i, base, true)]));
/** Loài của cây dại đứng trong rừng tại (x, z): mọc thành đám chứ không rải đều. null là cây lá kim. */
export function loaiRung(x, z, hash) {
  const o = hash(Math.floor((x + 60) / 6.5), Math.floor((z + 60) / 7.5)),
    q = hash(x * 1.7, z * 2.3);
  if (o < 0.24) return q < 0.72 ? 0 : null;
  if (o < 0.36) return q < 0.62 ? 3 : null;
  if (o < 0.47) return q < 0.6 ? 1 : null;
  return null;
}
