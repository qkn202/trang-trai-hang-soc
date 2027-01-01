// Vẽ sẵn mọi hình nhỏ của giao diện từ mô hình 3D. Chỉ chạy trong thu/hinhmon.mjs, không nằm trong bản phát hành: máy
// người chơi khỏi phải dựng chừng một trăm hình lúc mở trại.
import * as THREE from '../vendor/three.min.js';
import { Kit, mat, U } from '../src/kit.js';
import { cropGeometry, flingGeometry } from '../src/crops.js';
import { bakedMat, gan, loadBaked } from '../src/baked.js';

export { THREE, bakedMat };
export const RA = {};
let gl;
export const datGl = (g) => {
  gl = g;
};
export function shoot(name, obj, { look = [0, 0.4, 0], size = 1.5, from = [0.9, 0.75, 1.6], px = 256 } = {}) {
  const sc = new THREE.Scene(),
    h = new THREE.HemisphereLight('#ffffff', '#c9b28a', 2.4),
    d = new THREE.DirectionalLight('#fff1d6', 3);
  d.position.set(-1.4, 3, 2.4);
  sc.add(h, d, obj);
  /* trong trại, lá không ghi độ trong suốt vì nền luôn đặc; chụp trên nền trống thì phải ghi, không thì phần lá nhô
     ra bị gọt mất */
  obj.traverse((q) => {
    if (q.material?.la) {
      q.material.blendSrcAlpha = q.material.blendDstAlpha = THREE.OneFactor;
      q.material.needsUpdate = true;
    }
  });
  const c = new THREE.OrthographicCamera(-size / 2, size / 2, size / 2, -size / 2, 0.1, 30),
    t = new THREE.Vector3(...look);
  c.position
    .set(...from)
    .multiplyScalar(6)
    .add(t);
  c.lookAt(t);
  gl.setPixelRatio(1);
  gl.setSize(px, px, false);
  gl.setClearColor(0, 0);
  gl.clear();
  gl.render(sc, c);
  RA[name] = gl.domElement.toDataURL();
  sc.remove(obj);
}
/**
 * Huy hiệu Cúp Nhà: khiên bốn màu viền vàng trên nền trống, thứ tự như phù hiệu của trường: đỏ, xanh lá, vàng, xanh
 * dương.
 */
function huyHieu(ten) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d'),
    khien = (q) => {
      g.beginPath();
      const X = (v) => 128 + v * q,
        Y = (v) => 126 + v * q;
      g.moveTo(X(-92), Y(-94));
      g.quadraticCurveTo(X(-44), Y(-84), X(0), Y(-108));
      g.quadraticCurveTo(X(44), Y(-84), X(92), Y(-94));
      g.bezierCurveTo(X(98), Y(10), X(74), Y(78), X(0), Y(114));
      g.bezierCurveTo(X(-74), Y(78), X(-98), Y(10), X(-92), Y(-94));
      g.closePath();
    };
  khien(1);
  g.fillStyle = '#6d3d16';
  g.fill();
  khien(0.965);
  let d = g.createLinearGradient(40, 20, 210, 230);
  d.addColorStop(0, '#ffe9a6');
  d.addColorStop(0.45, '#e3ab3f');
  d.addColorStop(1, '#a86d1f');
  g.fillStyle = d;
  g.fill();
  khien(0.83);
  g.fillStyle = '#6d3d16';
  g.fill();
  g.save();
  khien(0.8);
  g.clip();
  for (const [x, y, a, b] of [
    [0, 0, '#d0403a', '#9c211f'],
    [1, 0, '#4a9a4c', '#246a34'],
    [0, 1, '#f1c04a', '#cf9320'],
    [1, 1, '#4c80c8', '#264f94'],
  ]) {
    d = g.createLinearGradient(x * 128, y * 126, x * 128 + 60, y * 126 + 128);
    d.addColorStop(0, a);
    d.addColorStop(1, b);
    g.fillStyle = d;
    g.fillRect(x * 128, y ? 122 : 0, 128, y ? 134 : 122);
  }
  d = g.createRadialGradient(92, 60, 10, 92, 60, 130);
  d.addColorStop(0, 'rgba(255,255,255,.34)');
  d.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = d;
  g.fillRect(0, 0, 256, 256);
  g.fillStyle = '#7a4a17';
  g.fillRect(122, 0, 12, 256);
  g.fillRect(0, 116, 256, 12);
  g.fillStyle = '#f0c25a';
  g.fillRect(125, 0, 6, 256);
  g.fillRect(0, 119, 256, 6);
  g.restore();
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5,
      r = i % 2 ? 13 : 28;
    g.lineTo(128 + Math.cos(a) * r, 122 + Math.sin(a) * r);
  }
  g.closePath();
  g.lineJoin = 'round';
  g.lineWidth = 7;
  g.strokeStyle = '#7a4a17';
  g.stroke();
  g.fillStyle = '#ffd95e';
  g.fill();
  RA[ten] = c.toDataURL();
}
const kitIcon = (name, fn, o) => {
  Kit.min = true;
  const k = new Kit();
  fn(k);
  const g = new THREE.Group();
  g.add(k.mesh(mat()));
  Kit.min = false;
  shoot(name, g, o);
};

/** g: window.trai đã tải đủ mọi bộ mô hình. */
export async function chupHet(g) {
  const phoHog = await loadBaked('hog1');
  await new Promise((ok) => setTimeout(ok, 1500)); // bộ hình của phố Hogsmeade không nằm trong bảng của trại; đợi thêm cho hình độ nhám về đủ
  gl = g.gl;
  const { vuon, field, light, W, scene } = g;
  light.update(0, 0.3, 1, 'nang', true);
  U.uSnow.value = 0;
  U.uNight.value = 0;
  kitIcon(
    'sua',
    (k) => {
      k.cyl(0.26, 0.3, 0.62, 10, '#ffffff', { p: [0, 0.31, 0], ao: 0.12 });
      k.cyl(0.14, 0.26, 0.2, 10, '#ffffff', { p: [0, 0.72, 0] });
      k.cyl(0.17, 0.17, 0.13, 10, '#4f9bc4', { p: [0, 0.88, 0] });
      k.box(0.36, 0.26, 0.05, '#4f9bc4', { p: [0, 0.33, 0.27] });
    },
    { look: [0, 0.46, 0], size: 1.16 },
  );
  const loaf = (k, c) => {
    k.ball(0.32, c, { d: 2, p: [0, 0.24, 0], s: [1.75, 0.82, 0.88], ao: 0.35 });
    for (const x of [-0.27, 0, 0.27])
      k.box(0.05, 0.05, 0.34, '#ffe2a8', { p: [x, 0.49 - Math.abs(x) * 0.12, 0], r: [0, 0.55, 0] });
  };
  kitIcon('banh', (k) => loaf(k, '#dd9142'), { look: [0, 0.26, 0], size: 1.28 });
  kitIcon(
    'banhbi',
    (k) => {
      k.cyl(0.52, 0.42, 0.2, 14, '#dd9142', { p: [0, 0.12, 0] });
      k.cyl(0.46, 0.46, 0.07, 14, '#ff8a1f', { p: [0, 0.23, 0], ao: 0 });
      for (let i = 0; i < 14; i++)
        k.ball(0.075, '#e8a456', { d: 1, p: [Math.cos(i * 0.449) * 0.49, 0.25, Math.sin(i * 0.449) * 0.49] });
      k.ball(0.15, '#fff6e6', { p: [0, 0.32, 0], s: [1, 0.75, 1] });
    },
    { look: [0, 0.18, 0], size: 1.22 },
  );
  /* món của chương ba */
  const manQua = (k, x, y, z, s = 1, c = '#f58a26') => {
    k.ball(0.2 * s, c, { d: 3, p: [x, y, z], s: [1, 1.06, 1] });
    k.cone(0.115 * s, 0.26 * s, 12, '#ee7430', { p: [x, y + 0.27 * s, z] });
    k.cyl(0.016, 0.02, 0.26 * s, 5, '#7fa04a', { p: [x, y - 0.3 * s, z] });
    for (const a of [0.4, 2.5, 4.6])
      k.ball(0.11 * s, '#5f9a46', {
        d: 1,
        p: [x + Math.cos(a) * 0.1 * s, y - 0.2 * s, z + Math.sin(a) * 0.1 * s],
        s: [1, 0.22, 0.45],
        r: [0, -a, 0.3],
      });
  };
  kitIcon(
    'man',
    (k) => {
      manQua(k, -0.24, 0.42, 0, 0.95, '#f7a13a');
      manQua(k, 0.26, 0.4, 0.05, 0.92);
      manQua(k, 0.02, 0.7, 0.12, 1.08);
    },
    { look: [0, 0.55, 0], size: 1.2 },
  );
  kitIcon(
    'ken',
    (k) => {
      for (let j = 0; j < 6; j++) {
        const b = (j * Math.PI) / 3 + 0.3;
        k.ball(0.24, j % 2 ? '#ffd83a' : '#ffe46a', {
          d: 2,
          p: [Math.cos(b) * 0.28, 0.6 + Math.sin(b) * 0.28, 0],
          s: [1.15, 0.72, 0.28],
          r: [0, 0, b],
          ao: 0.1,
        });
      }
      k.cyl(0.21, 0.1, 0.36, 16, '#ff9a1f', { p: [0, 0.6, 0.18], r: [Math.PI / 2, 0, 0], ao: 0.1 });
      k.cyl(0.17, 0.17, 0.02, 16, '#c8540f', { p: [0, 0.6, 0.365], r: [Math.PI / 2, 0, 0], ao: 0 });
      k.cyl(0.03, 0.036, 0.5, 7, '#5f9a46', { p: [0.02, 0.16, -0.08] });
      for (const s of [-1, 1])
        k.cone(0.07, 0.5, 5, '#6fae50', { p: [s * 0.15, 0.17, -0.06], r: [0, 0, -s * 0.35], s: [1, 1, 0.35] });
    },
    { look: [0, 0.46, 0], size: 1.22, from: [0.45, 0.35, 1.6] },
  );
  kitIcon(
    'nhay',
    (k) => {
      k.ball(0.38, '#8a4fc0', { d: 3, p: [0, 0.34, 0], s: [1.06, 0.9, 1.06], ao: 0.35 });
      for (const [y, r, c] of [
        [0.2, 0.385, '#6d37a0'],
        [0.36, 0.408, '#a873d8'],
        [0.5, 0.35, '#7a42b0'],
      ])
        k.cyl(r, r, 0.035, 22, c, { p: [0, y, 0], ao: 0 });
      k.cone(0.16, 0.22, 12, '#b98be0', { p: [0, 0.72, 0] });
      for (const a of [-0.8, -0.35, 0.1, 0.5, 0.95])
        k.cone(0.055, 0.42, 6, a > 0 ? '#6fb060' : '#4f9a58', {
          p: [a * 0.24, 0.96, 0],
          r: [0, 0, -a * 0.75],
          s: [1, 1, 0.45],
        });
    },
    { look: [0, 0.54, 0], size: 1.28 },
  );
  kitIcon(
    'trung',
    (k) => {
      for (let i = 0; i < 26; i++) {
        const a = i * 0.7;
        k.cyl(0.022, 0.022, 0.42, 4, ['#d9b061', '#c89a48', '#e6c67a'][i % 3], {
          p: [Math.cos(a) * 0.37, 0.08 + (i % 4) * 0.035, Math.sin(a) * 0.37],
          r: [Math.PI / 2, 0, a + 0.3 * ((i % 3) - 1)],
        });
      }
      for (const [x, z, c, r] of [
        [-0.17, 0.06, '#fff4e0', 0.25],
        [0.18, 0.02, '#f6d9b4', -0.3],
        [0.01, -0.16, '#ffeccb', 0.05],
      ])
        k.ball(0.185, c, { d: 3, p: [x, 0.32, z], s: [0.92, 1.25, 0.92], r: [0, 0, r], ao: 0.2 });
    },
    { look: [0, 0.24, 0], size: 1.14 },
  );
  kitIcon(
    'tao',
    (k) => {
      k.ball(0.38, '#e0402e', { d: 3, p: [0, 0.38, 0], s: [1.04, 0.94, 1.04], ao: 0.35 });
      k.ball(0.12, '#f58a6a', { d: 2, p: [-0.17, 0.52, 0.27], s: [1, 1.3, 0.3], r: [-0.5, -0.5, 0.3], ao: 0 });
      k.cyl(0.022, 0.03, 0.26, 6, '#6b4526', { p: [0.02, 0.82, 0], r: [0, 0, -0.2] });
      k.ball(0.17, '#6fae43', { d: 2, p: [0.2, 0.88, 0], s: [1.2, 0.22, 0.6], r: [0.3, 0, 0.35] });
    },
    { look: [0.03, 0.5, 0], size: 1.16 },
  );
  kitIcon(
    'banhtao',
    (k) => {
      k.cyl(0.52, 0.42, 0.2, 18, '#dd9142', { p: [0, 0.12, 0] });
      k.cyl(0.46, 0.46, 0.06, 18, '#c8432e', { p: [0, 0.22, 0], ao: 0 });
      for (const q of [-0.3, -0.1, 0.1, 0.3]) {
        const L = Math.sqrt(0.46 ** 2 - q * q) * 2;
        k.box(L, 0.05, 0.075, '#f0b768', { p: [0, 0.27, q] });
        k.box(0.075, 0.05, L, '#e8a456', { p: [q, 0.3, 0] });
      }
      for (let i = 0; i < 16; i++)
        k.ball(0.07, '#e8a456', { d: 1, p: [Math.cos(i * 0.3927) * 0.49, 0.25, Math.sin(i * 0.3927) * 0.49] });
    },
    { look: [0, 0.2, 0], size: 1.2 },
  );
  kitIcon(
    'keo',
    (k) => {
      k.cyl(0.32, 0.24, 0.4, 18, '#fff0d2', { p: [0, 0.2, 0], ao: 0.2 });
      for (const y of [0.1, 0.26]) k.cyl(0.262 + y * 0.2, 0.25 + y * 0.2, 0.07, 18, '#c8432e', { p: [0, y, 0], ao: 0 });
      for (const [x, z, r, c, h] of [
        [-0.18, 0, 0.35, '#ff9a1f', 0.62],
        [0.02, 0.08, -0.04, '#e8604a', 0.7],
        [0.2, -0.02, -0.4, '#ffd23a', 0.6],
      ]) {
        k.cyl(0.13, 0.03, 0.34, 14, c, {
          p: [x + Math.sin(-r) * 0.12 + (x > 0 ? 0.04 : -0.02), h, z],
          r: [0, 0, r],
          ao: 0.1,
        });
        k.cyl(0.095, 0.095, 0.02, 14, '#fff6e2', {
          p: [x - Math.sin(r) * 0.31, h + Math.cos(r) * 0.18, z],
          r: [0, 0, r],
          ao: 0,
        });
      }
    },
    { look: [0, 0.44, 0], size: 1.2 },
  );
  kitIcon(
    'nuoc',
    (k) => {
      k.ball(0.34, '#ffa63a', { d: 3, p: [0, 0.36, 0], ao: 0.15 });
      k.cyl(0.33, 0.33, 0.03, 20, '#ffd98a', { p: [0, 0.44, 0], ao: 0 });
      k.cyl(0.1, 0.14, 0.3, 14, '#dff0ea', { p: [0, 0.78, 0], ao: 0.1 });
      k.cyl(0.135, 0.135, 0.05, 14, '#f2fbf7', { p: [0, 0.94, 0], ao: 0 });
      k.cyl(0.085, 0.1, 0.14, 10, '#a9784a', { p: [0, 1.02, 0] });
      k.ball(0.09, '#fff6e2', { d: 2, p: [-0.15, 0.48, 0.27], s: [0.8, 1.4, 0.3], ao: 0 });
      for (const [x, y, r] of [
        [0.4, 0.8, 0.07],
        [-0.38, 0.9, 0.055],
        [0.3, 1.08, 0.045],
      ])
        k.ball(r, '#ffd08a', { d: 2, p: [x, y, 0], ao: 0 });
    },
    { look: [0, 0.57, 0], size: 1.24 },
  );
  kitIcon(
    'sup',
    (k) => {
      k.ball(0.48, '#4f9bc4', { d: 3, p: [0, 0.34, 0], s: [1, 0.68, 1], ao: 0.3 });
      k.cyl(0.5, 0.5, 0.09, 22, '#6fb4d6', { p: [0, 0.42, 0], ao: 0 });
      k.cyl(0.43, 0.43, 0.04, 22, '#9a62cf', { p: [0, 0.47, 0], ao: 0 });
      for (const [x, z, r] of [
        [-0.15, 0.08, 0.11],
        [0.16, 0.12, 0.09],
        [0.04, -0.17, 0.1],
      ])
        k.ball(r, '#b98be0', { d: 2, p: [x, 0.5, z], s: [1, 0.6, 1], ao: 0.1 });
      for (const [x, z] of [
        [0.02, 0.05],
        [-0.22, -0.12],
        [0.24, -0.08],
      ])
        k.ball(0.07, '#6fae43', { d: 1, p: [x, 0.52, z], s: [1.3, 0.25, 0.6], r: [0, x * 9, 0] });
      k.cyl(0.02, 0.03, 0.66, 7, '#c99a5c', { p: [0.4, 0.66, -0.06], r: [0, 0, -0.75] });
    },
    { look: [0.04, 0.4, 0], size: 1.26 },
  );
  /* hàng của các khu đất mở thêm */
  {
    const g = new THREE.Mesh(flingGeometry.dautay(), mat({ crop: true }));
    {
      const [xa, chung, gan] = g.geometry.muc3;
      g.geometry.setDrawRange(xa, chung + gan);
    }
    g.geometry.setAttribute(
      'aGrow',
      new THREE.Float32BufferAttribute(new Float32Array(g.geometry.attributes.position.count * 2).fill(1), 2),
    );
    shoot('dautay', g, { look: [0, 0.165, 0], size: 0.58, from: [0.35, 0.8, 1.6] });
  }
  {
    const g = new THREE.Mesh(cropGeometry.sam(), mat({ crop: true }));
    {
      const [xa, chung, gan] = g.geometry.muc3;
      g.geometry.setDrawRange(xa, chung + gan);
    }
    g.geometry.setAttribute(
      'aGrow',
      new THREE.Float32BufferAttribute(new Float32Array(g.geometry.attributes.position.count * 2).fill(1), 2),
    );
    shoot('sam', g, { look: [0, 0.32, 0], size: 0.98, from: [0.15, 0.35, 1.6] });
  }
  kitIcon(
    'len',
    (k) => {
      k.ball(0.4, '#c8402e', { d: 3, p: [0, 0.4, 0], ao: 0.3 });
      for (let i = 0; i < 9; i++)
        k.add(new THREE.TorusGeometry(0.4, 0.022, 6, 40), i % 2 ? '#e8604a' : '#b03324', {
          p: [0, 0.4, 0],
          r: [0.5 + (i % 3) * 0.62, i * 0.7, 0],
          ao: 0.05,
          ink: false,
        });
      for (const [x, r] of [
        [-0.12, 0.5],
        [0.16, -0.42],
      ]) {
        k.cyl(0.024, 0.014, 1.1, 8, '#e0b270', { p: [x, 0.62, 0.1], r: [0.12, 0, r] });
        k.ball(0.052, '#ffd35a', { d: 2, p: [x - Math.sin(r) * 0.56, 0.62 + Math.cos(r) * 0.55, 0.17], ao: 0 });
      }
    },
    { look: [0, 0.54, 0], size: 1.3 },
  );
  kitIcon(
    'aolen',
    (k) => {
      const c = '#a8322e',
        d = '#8a2622';
      k.box(0.56, 0.62, 0.2, c, { p: [0, 0.4, 0], ao: 0.25 });
      for (const s of [-1, 1]) {
        k.box(0.2, 0.56, 0.18, c, { p: [s * 0.4, 0.42, 0], r: [0, 0, s * 0.32], ao: 0.25 });
        k.box(0.215, 0.09, 0.195, d, { p: [s * 0.49, 0.17, 0], r: [0, 0, s * 0.32], ao: 0 });
      }
      k.box(0.58, 0.09, 0.215, d, { p: [0, 0.1, 0], ao: 0 });
      k.add(new THREE.TorusGeometry(0.13, 0.045, 8, 22), d, { p: [0, 0.71, 0.02], r: [1.2, 0, 0], ao: 0 });
      for (const [x, r] of [
        [-0.135, 0.24],
        [-0.045, -0.24],
        [0.045, 0.24],
        [0.135, -0.24],
      ])
        k.box(0.05, 0.27, 0.03, '#ffd35a', { p: [x, 0.42, 0.112], r: [0, 0, r], ao: 0, ink: false });
    },
    { look: [0, 0.42, 0], size: 1.18, from: [0.3, 0.45, 1.6] },
  );
  kitIcon(
    'phan',
    (k) => {
      k.ball(0.42, '#8a5c38', { d: 2, p: [0, 0.2, 0], s: [1.15, 0.62, 1], jit: 0.18 });
      k.ball(0.24, '#9b6a42', { d: 1, p: [0.02, 0.45, 0], jit: 0.2 });
      k.cyl(0.02, 0.03, 0.26, 4, '#6fae3f', { p: [0.03, 0.72, 0] });
      for (const s of [-1, 1])
        k.ball(0.12, '#7cc04a', { d: 1, p: [0.03 + s * 0.12, 0.86, 0], s: [1.2, 0.45, 0.7], r: [0, 0, s * 0.5] });
    },
    { look: [0.02, 0.46, 0], size: 1.24 },
  );
  kitIcon(
    'xu',
    (k) => {
      k.cyl(0.5, 0.5, 0.14, 18, '#b9c4cf', { r: [Math.PI / 2, 0, 0], ao: 0 });
      k.cyl(0.38, 0.38, 0.18, 18, '#e6edf3', { r: [Math.PI / 2, 0, 0], ao: 0 });
      for (const a of [0, 0.785]) k.box(0.27, 0.27, 0.2, '#8d9cab', { r: [0, 0, a], ao: 0 });
    },
    { look: [0, 0, 0], size: 1.12, from: [0.35, 0.2, 1.6] },
  );
  {
    const x = W.moi.xe,
      q = new THREE.Mesh(x.geometry, bakedMat(W.moi.anh));
    shoot('xe', q, { look: [0, 0.62, 0], size: 2.35, from: [-0.75, 0.6, 1.5] });
  }
  /* khay xây: [món, cỡ khung, độ cao giữa khung] */
  const mon = (k, o, ten = `x-${k}`, y) => {
    vuon.v = 0;
    const q = vuon.ghost(k, field);
    scene.remove(q);
    q.tint(true);
    if (y !== undefined) q.position.y = y;
    shoot(ten, q, { from: [0.35, 0.85, 1.6], ...o });
  };
  for (const [k, size, y] of [
    ...[
      ['luong', 3.6, 0],
      ['gieng', 2.9, 0.95],
      ['tong', 1.8, 0.6],
      ['bunhin', 2.7, 1.15],
      ['den', 2.3, 0.85],
      ['cay', 3.5, 1.55],
      ['rao', 1.75, 0.4],
      ['da', 1.05, 0],
      ['hoa', 1.25, 0.3],
      ['bon', 1.45, 0.45],
      ['ghe', 2.45, 0.86],
      ['bi', 1.5, 0.22],
      ['xebi', 2.9, 0.55],
      ['goc', 1.7, 0.35],
    ],
    ...[
      ['dentroi', 2.7, 1.1],
      ['coden', 2.9, 1.15],
      ['quanco', 2.05, 0.78],
      ['tunho', 1.75, 0.75],
      ['kegiavi', 2.2, 0.82],
      ['bando', 2.35, 0.86],
      ['beca', 1.95, 0.55],
      ['bunhin2', 2.5, 1.0],
      ['kinhlup', 2.1, 0.88],
      ['dongho', 1.7, 0.6],
      ['otrung', 1.5, 0.3],
      ['odenmau', 2.5, 0.98],
      ['bien', 2.6, 0.95],
      ['kebanh', 2.5, 0.75],
      ['bomnuoc', 1.9, 0.55],
      ['khomco', 2.4, 0.45],
      ['uphan', 1.8, 0.4],
      ['tuhat', 2.0, 0.6],
      ['chuongcu', 2.7, 1.1],
      ['conghoa', 2.8, 1.05],
      ['duhe', 2.7, 1.0],
      ['thapbi', 2.0, 0.6],
      ['caythong', 2.9, 1.1],
      ['phaohoa', 2.1, 0.55],
      ['bigiai', 2.1, 0.6],
    ],
    ...Object.values({
      trangtri: [
        ['raotrang', 1.75, 0.42],
        ['dagach', 1.15, 0],
        ['thungthu', 1.85, 0.72],
        ['chongchong', 2.1, 0.86],
        ['boncham', 1.4, 0.45],
        ['tuonglun', 1.35, 0.5],
        ['giachoi', 2.1, 0.75],
        ['banan', 2.4, 0.5],
        ['xichdu', 2.7, 0.95],
        ['leutrai', 3.1, 0.85],
      ],
      floo: [['lofloo', 3.0, 1.1]],
      giong: [
        ['kehat', 2.5, 0.85],
        ['bunhinhoa', 2.6, 1.0],
      ],
      khudat: [
        ['que', 2.15, 0.62],
        ['chuongcuu', 4.9, 0.5],
      ],
      cuoi: [
        ['leucuoi', 5.0, 1.0],
        ['sannhay', 4.0, 0.65],
        ['banhcuoi', 2.2, 0.72],
        ['dongho10', 2.9, 1.1],
      ],
      anh: [
        ['giaanh', 2.0, 0.8],
        ['mayanh', 1.75, 0.7],
      ],
      moccap: [
        ['cotco', 4.3, 1.75],
        ['vong', 3.5, 0.6],
        ['daiphun', 3.2, 0.85],
        ['kinhthienvan', 2.6, 0.85],
        ['phuonghoang', 2.9, 1.0],
        ['cupvang', 2.7, 0.95],
      ],
      xom: [
        ['choitra', 4.95, 1.8],
        ['thapcu', 5.4, 2.2],
        ['nhacay', 5.7, 2.2],
        ['nhahagrid', 4.95, 1.4],
        ['tiemweasley', 5.3, 1.8],
        ['kho', 4.6, 1.3],
      ],
      minphale: [['minphale', 5.0, 2.15]],
      tet: [
        ['canhdao', 1.95, 0.82],
        ['dentet', 1.75, 0.68],
        ['quat', 2.1, 0.8],
        ['caudoi', 3.1, 1.15],
        ['nguqua', 1.9, 0.55],
        ['noibanh', 2.1, 0.65],
        ['tuongde', 2.3, 0.8],
        ['congden', 3.1, 1.15],
        ['banhchung', 1.15, 0.28],
      ],
    }).flat(),
  ])
    mon(k, { look: [0, y, 0], size });
  /* Tết: cây nêu đủ bốn bậc, con dê, cá chép giấy, phong bao */
  {
    const cu = vuon.day;
    vuon.day = { ...cu, tet: { nam: 2027, b: 14, moc: 8 } };
    mon('neu', { look: [0.2, 2.57, 0], size: 5.9, from: [0.2, 0.3, 1.6] });
    vuon.day = cu;
    const de = new THREE.Group();
    for (const [x, z] of [
      [0.2, 0.1],
      [0.2, -0.1],
      [-0.23, 0.1],
      [-0.23, -0.1],
    ]) {
      const m = new THREE.Mesh(vuon.parts.dechan[0][0], vuon.parts.dechan[0][1]);
      m.position.set(x, 0.44, z);
      de.add(m);
    }
    const t = new THREE.Mesh(vuon.parts.de[0][0], vuon.parts.de[0][1]);
    de.add(t);
    shoot('tet-de', de, { look: [0.12, 0.62, 0], size: 1.45, from: [0.75, 0.5, 1.6] });
    shoot('tet-ca', new THREE.Mesh(vuon.parts.cagiay[0][0], vuon.parts.cagiay[0][1]), {
      look: [0, 0.12, 0],
      size: 0.8,
      from: [0.5, 0.9, 1.5],
    });
    kitIcon(
      'tet-bao',
      (k) => {
        k.box(0.62, 0.9, 0.07, '#c8281e', { p: [0, 0.5, 0], r: [0, 0, -0.12] });
        k.box(0.63, 0.2, 0.08, '#a31c16', { p: [0.045, 0.86, 0.004], r: [0, 0, -0.12] });
        k.cyl(0.17, 0.17, 0.03, 20, '#f2bc2e', { p: [0.01, 0.5, 0.045], r: [Math.PI / 2, 0, 0], ao: 0 });
        k.box(0.1, 0.1, 0.03, '#c8281e', { p: [0.01, 0.5, 0.058], r: [0, 0, 0.66], ao: 0 });
        for (const s of [-1, 1])
          k.box(0.42, 0.025, 0.02, '#f2bc2e', {
            p: [s * 0.0 - 0.03 + (s > 0 ? 0.06 : -0.04), 0.5 + s * 0.3, 0.045],
            r: [0, 0, -0.12],
            ao: 0,
          });
      },
      { look: [0, 0.52, 0], size: 1.22, from: [0.25, 0.25, 1.6] },
    );
  }
  /* năm món của làng Hogsmeade trong khay, và ba hình quán, bưu cục, phố */
  mon('hopthu', { look: [0, 0.7, 0], size: 1.62 });
  mon('thungbia', { look: [0, 0.38, 0.03], size: 1.15 });
  mon('denbuucuc', { look: [0, 1.0, 0], size: 2.05 });
  mon('ghemuriel', { look: [0, 0.55, 0], size: 1.95 });
  mon('dengiay', { look: [0, 0.8, 0], size: 1.75 });
  {
    const H = phoHog,
      xep = (...L) => {
        const q = new THREE.Group();
        for (const [n, x = 0, z = 0, r = 0] of L) {
          const m = gan(new THREE.Mesh(H[n].geometry, H[n].material));
          m.position.set(x, 0, z);
          m.rotation.y = r;
          q.add(m);
        }
        return q;
      };
    shoot('hog-bacaychoi', xep(['bacaychoi']), { look: [0, 4.75, 0], size: 13.6, from: [0.4, 0.85, 1.6], px: 512 });
    shoot('hog-buucuc', xep(['buucuc'], ['buucuc_mo']), {
      look: [-0.2, 5.7, 0],
      size: 14,
      from: [0.3, 0.85, 1.6],
      px: 512,
    });
    shoot('hog-lang', xep(['bien', 0, 1.2, 0.1], ['den', 2.35, 0.9], ['thong', -1.5, -1.8], ['thong', 1.2, -2.4, 2]), {
      look: [0.2, 2.75, 0],
      size: 8,
      from: [0.35, 0.85, 1.6],
      px: 512,
    });
  }
  /* bốn kiểu mái: phần trên của nhà, chụp ngang tầm mái */
  for (const [ten, k] of [
    ['ngoi', ''],
    ['rom', 'rom'],
    ['vay', 'vay'],
    ['co', 'co'],
  ]) {
    const q = new THREE.Group(),
      M = W.moi,
      b = g.aoNha?.bo[k];
    for (const n of ['than', 'mai']) {
      const l = M[n].day ?? M[n].geometry,
        y = M[n].position.y;
      const r = new THREE.Mesh(k ? l.khongMai() : l, bakedMat(M.anh));
      r.position.y = y;
      q.add(r);
      if (k) {
        const m = new THREE.Mesh(b[n].geometry, bakedMat(b.anh));
        m.position.y = y;
        q.add(m);
      }
    }
    shoot(`k-${ten}`, q, { look: [0.1, 4.3, 0], size: 6.6, from: [0.55, 0.62, 1.6] });
  }
  mon('cupnha', { look: [0, 0.86, 0], size: 2.5, from: [0.2, 0.5, 1.6] });
  huyHieu('cup');
  mon('vac', { look: [0.1, 0.5, 0], size: 1.9 });
  return RA;
}
