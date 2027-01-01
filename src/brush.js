// Tấm vết cọ sinh bằng mã, lặp kín bốn cạnh. R: nét dài dọc thớ, G: mảng loang, B: chấm cọ ngắn như cỏ.
import * as THREE from '../vendor/three.min.js';
import { rng } from './num.js';

const N = 512;
function layer(paint) {
  const c = document.createElement('canvas');
  c.width = c.height = N;
  const x = c.getContext('2d', { willReadFrequently: true });
  x.fillStyle = '#808080';
  x.fillRect(0, 0, N, N);
  x.lineCap = 'round';
  x.lineJoin = 'round';
  /* vẽ lặp ở chín ô để mép nối liền */
  paint((px, py, r, fn) => {
    for (const a of [-N, 0, N])
      for (const b of [-N, 0, N]) {
        if (px + a < -r || px + a > N + r || py + b < -r || py + b > N + r) continue;
        x.save();
        x.translate(px + a, py + b);
        fn(x);
        x.restore();
      }
  });
  const d = x.getImageData(0, 0, N, N).data,
    v = new Float32Array(N * N);
  let m = 0,
    s = 0;
  for (let i = 0; i < v.length; i++) m += v[i] = d[i * 4];
  m /= v.length;
  for (let i = 0; i < v.length; i++) s += (v[i] - m) ** 2;
  s = Math.sqrt(s / v.length);
  return v.map((q) => Math.min(255, Math.max(0, 128 + ((q - m) / s) * 44)));
}
function make() {
  const r = rng(77),
    g = (a) => {
      const v = Math.round(40 + r() * 175);
      return `rgba(${v},${v},${v},${a})`;
    };
  const long = layer((put) => {
    for (let i = 0; i < 620; i++) {
      const L = 50 + r() * 170,
        w = 4 + r() * 11,
        a = (r() - 0.5) * 0.12,
        bend = (r() - 0.5) * 10;
      put(r() * N, r() * N, L, (x) => {
        x.rotate(a);
        for (let j = 0; j < 4; j++) {
          x.strokeStyle = g(0.13 + r() * 0.15);
          x.lineWidth = Math.max(1, w / 3);
          const y = (j - 1.5) * w * 0.3,
            e = r() * 22;
          x.beginPath();
          x.moveTo(-L / 2 + e, y);
          x.quadraticCurveTo(0, y + bend, L / 2 - r() * 22, y);
          x.stroke();
        }
      });
    }
  });
  const wash = layer((put) => {
    for (let i = 0; i < 190; i++) {
      const R = 18 + r() * 58,
        pts = Array.from({ length: 9 }, () => 0.7 + r() * 0.5),
        col = g(0.16 + r() * 0.14),
        sq = 0.55 + r() * 0.5,
        a = r() * 3;
      put(r() * N, r() * N, R * 1.6, (x) => {
        x.rotate(a);
        x.fillStyle = col;
        x.beginPath();
        for (let j = 0; j <= 18; j++) {
          const t = (j / 18) * 6.283,
            q = pts[Math.floor(j / 2) % 9];
          x.lineTo(Math.cos(t) * R * q, Math.sin(t) * R * q * sq);
        }
        x.fill();
      });
    }
  });
  const dab = layer((put) => {
    for (let i = 0; i < 2400; i++) {
      const L = 9 + r() * 17,
        w = 2.5 + r() * 3.5,
        a = -1.57 + (r() - 0.5) * 1.5,
        col = g(0.3 + r() * 0.3);
      put(r() * N, r() * N, L + 6, (x) => {
        x.rotate(a);
        x.fillStyle = col;
        x.beginPath();
        x.moveTo(-L / 2, 0);
        x.quadraticCurveTo(0, -w, L / 2, 0);
        x.quadraticCurveTo(0, w, -L / 2, 0);
        x.fill();
      });
    }
  });
  const px = new Uint8Array(N * N * 4);
  for (let i = 0; i < N * N; i++) {
    px[i * 4] = long[i];
    px[i * 4 + 1] = wash[i];
    px[i * 4 + 2] = dab[i];
    px[i * 4 + 3] = 255;
  }
  const t = new THREE.DataTexture(px, N, N, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}
let made;
export const brush = () => (made ??= make());
/** Độ loang (kênh G) ở toạ độ lặp u, v: để mã đặt cỏ đúng vào những đám cỏ cao mà bộ tô vẽ. */
export const loang = (u, v) => {
  const d = brush().image.data,
    o = (t) => Math.floor((t - Math.floor(t)) * N) % N;
  return d[(o(v) * N + o(u)) * 4 + 1] / 255;
};
