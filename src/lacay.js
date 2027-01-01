// Tấm bốn chùm vẽ bằng mã: hai chùm lá tròn, một chùm hoa, một cành thông. Tán cây ghép từ các chùm này nên rìa mềm,
// nhìn ra tán lá chứ không ra từng mảnh giấy.
// R: sáng tối trong chùm (128 là giữ nguyên), G: chỗ có lá, B: nhụy hoa. Không tải thêm hình nào.
import * as THREE from '../vendor/three.min.js';
import { rng } from './num.js';

const N = 256,
  xam = (v) => {
    const q = Math.round(Math.max(0, Math.min(255, v)));
    return `rgb(${q},${q},${q})`;
  };
function o(ve) {
  // một ô: vẽ hai lần cùng đường nét, lần đầu lấy sáng tối, lần sau lấy hình
  const lop = [0, 1, 2].map((loai) => {
    const c = document.createElement('canvas');
    c.width = c.height = N;
    const x = c.getContext('2d', { willReadFrequently: true });
    x.fillStyle = loai ? '#000' : '#747474';
    x.fillRect(0, 0, N, N);
    x.translate(N / 2, N / 2);
    x.lineCap = x.lineJoin = 'round';
    ve(x, loai);
    return x.getImageData(0, 0, N, N).data;
  });
  return (i) => lop.map((d) => d[i * 4]);
}
/** Một chiếc lá bầu, gốc ở (0,0), ngọn hướng lên. */
const duong = (x, L, W) => {
  x.beginPath();
  x.moveTo(0, 0);
  x.bezierCurveTo(W * 1.15, -L * 0.18, W * 1.05, -L * 0.72, 0, -L);
  x.bezierCurveTo(-W * 1.05, -L * 0.72, -W * 1.15, -L * 0.18, 0, 0);
};
function chumLa(seed) {
  return (x, loai) => {
    const r = rng(seed),
      L = [];
    for (let i = 0; i < 9; i++) L.push([i * 0.698 + r() * 0.34, 34 + r() * 14, 66 + r() * 12, 25 + r() * 6, 104]); // vòng ngoài sẫm hơn
    for (let i = 0; i < 6; i++) L.push([i * 1.047 + 0.4 + r() * 0.4, 8 + r() * 10, 62 + r() * 12, 25 + r() * 5, 128]);
    for (let i = 0; i < 4; i++) L.push([i * 1.57 + 0.9 + r() * 0.5, -10 + r() * 6, 50 + r() * 10, 22 + r() * 4, 150]); // lá trên cùng sáng nhất
    for (const [a, d, dai, rong, v] of L) {
      const q = v + (r() - 0.5) * 22;
      x.save();
      x.rotate(a);
      x.translate(0, -d);
      duong(x, dai, rong);
      if (loai === 2) {
        x.fillStyle = '#000';
        x.fill();
        x.restore();
        continue;
      }
      if (loai) {
        x.fillStyle = '#fff';
        x.fill();
        x.restore();
        continue;
      }
      const g = x.createLinearGradient(0, 0, 0, -dai);
      g.addColorStop(0, xam(q - 34));
      g.addColorStop(0.45, xam(q));
      g.addColorStop(1, xam(q + 20));
      x.fillStyle = g;
      x.fill();
      x.save();
      x.clip();
      x.fillStyle = 'rgba(255,255,255,.1)';
      x.fillRect(-rong * 1.2, -dai, rong * 1.2, dai);
      x.restore(); // nửa lá sáng nửa lá tối
      x.strokeStyle = xam(q - 46);
      x.lineWidth = 2.4;
      x.stroke();
      x.strokeStyle = xam(q + 34);
      x.lineWidth = 2.2;
      x.beginPath();
      x.moveTo(0, -4);
      x.lineTo(0, -dai * 0.84);
      x.stroke();
      x.restore();
    }
  };
}
const chumHoa = (x, loai) => {
  const r = rng(9);
  for (const [cx, cy, R] of [
    [-52, -44, 36],
    [44, -58, 32],
    [4, 6, 40],
    [-62, 48, 31],
    [58, 42, 36],
    [0, 80, 29],
    [-4, -92, 25],
  ]) {
    const a0 = r() * 6;
    x.save();
    x.translate(cx, cy);
    x.rotate(a0);
    for (let j = 0; j < 5; j++) {
      x.save();
      x.rotate(j * 1.2566);
      x.beginPath();
      x.ellipse(0, -R * 0.56, R * 0.41, R * 0.5, 0, 0, 6.3);
      if (loai === 2) x.fillStyle = '#000';
      else if (loai) x.fillStyle = '#fff';
      else {
        const g = x.createLinearGradient(0, 0, 0, -R);
        g.addColorStop(0, xam(96));
        g.addColorStop(0.5, xam(134));
        g.addColorStop(1, xam(158));
        x.fillStyle = g;
      }
      x.fill();
      if (!loai) {
        x.strokeStyle = xam(98);
        x.lineWidth = 2;
        x.stroke();
      }
      x.restore();
    }
    x.beginPath();
    x.arc(0, 0, R * 0.24, 0, 6.3);
    x.fillStyle = loai ? '#fff' : xam(150);
    x.fill();
    x.restore();
  }
};
/** Cành thông: gốc ở mép trên, rủ xuống dưới, hai bên là kim lá dài ngắn không đều. */
const canhThong = (x, loai) => {
  const r = rng(31);
  x.translate(0, -N / 2 + 4);
  if (loai === 2) return;
  for (let lop = 0; lop < 3; lop++)
    for (let i = 0; i < 30; i++)
      for (const s of [-1, 1]) {
        const t = i / 29,
          y = 8 + t * 196,
          rong = (28 + 74 * Math.sin(Math.min(1, t * 1.25 + 0.16) * 2.5)) * (0.92 - lop * 0.24) * (0.84 + r() * 0.3),
          v = 92 + lop * 26 + t * 24 + (r() - 0.5) * 26;
        x.strokeStyle = loai ? '#fff' : xam(v);
        x.lineWidth = 9 - lop * 1.4;
        x.beginPath();
        x.moveTo(0, y - 10);
        x.quadraticCurveTo(s * rong * 0.55, y - 2, s * rong, y + 26 + r() * 12);
        x.stroke();
      }
  x.strokeStyle = loai ? '#fff' : xam(84);
  x.lineWidth = 5;
  x.beginPath();
  x.moveTo(0, 0);
  x.lineTo(0, 222);
  x.stroke();
};
function make() {
  const O = [o(chumLa(5)), o(chumLa(23)), o(chumHoa), o(canhThong)],
    px = new Uint8Array(N * N * 16);
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++)
      for (let k = 0; k < 4; k++) {
        const j = (((k >> 1) * N + (N - 1 - y)) * 2 * N + (k & 1) * N + x) * 4,
          v = O[k](y * N + x);
        px[j] = v[0];
        px[j + 1] = v[1];
        px[j + 2] = v[2];
        px[j + 3] = 255;
      }
  const t = new THREE.DataTexture(px, 2 * N, 2 * N, THREE.RGBAFormat);
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}
let made;
export const tamLa = () => (made ??= make());
