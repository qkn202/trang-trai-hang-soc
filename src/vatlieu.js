// Đống vật liệu bên cạnh món lớn đang được góp tiền: mỗi phần góp thì có thêm một món chở về. Hình dựng bằng mã, chỉ để
// nhìn, không chiếm ô đất.
import { Kit, mat } from './kit.js';
import { groundY } from './dat.js';

/** Năm món theo thứ tự chở về: đá, gỗ, thùng đinh, cuộn dây, đèn và cờ báo đã đủ. */
const MON = [
  (k) => {
    for (const [x, y, z, r] of [
      [-0.62, 0.13, 0.1, 0.2],
      [-0.24, 0.12, 0.2, -0.3],
      [-0.45, 0.36, 0.13, 0.1],
      [-0.3, 0.13, -0.22, 0.5],
    ])
      k.box(0.36, 0.25, 0.28, x < -0.5 ? '#9a948b' : '#b3aca0', { p: [x, y, z], r: [0, r, 0] });
  },
  (k) => {
    for (let i = 0; i < 5; i++)
      k.box(1.25, 0.09, 0.2, i % 2 ? '#c08a52' : '#a87240', {
        p: [0.52, 0.06 + Math.floor(i / 2) * 0.1, -0.12 + (i % 2) * 0.23],
        r: [0, 0.12 + i * 0.03, 0],
      });
  },
  (k) => {
    k.cyl(0.2, 0.17, 0.4, 12, '#8a5a34', { p: [-0.05, 0.2, 0.52] });
    k.cyl(0.208, 0.208, 0.05, 12, '#4f4a48', { p: [-0.05, 0.3, 0.52] });
    k.cyl(0.17, 0.17, 0.03, 12, '#6f6a68', { p: [-0.05, 0.4, 0.52] });
  },
  (k) => {
    for (let i = 0; i < 3; i++)
      k.cyl(0.2 - i * 0.02, 0.2 - i * 0.02, 0.07, 14, i % 2 ? '#d8bd86' : '#c9a86a', {
        p: [0.52, 0.04 + i * 0.07, 0.46],
      });
  },
  (k) => {
    k.cyl(0.03, 0.035, 1.3, 6, '#7a4a28', { p: [0.05, 0.65, -0.4] });
    k.box(0.46, 0.27, 0.03, '#c8402f', { p: [0.3, 1.13, -0.4], r: [0, 0, -0.06] });
    k.ball(0.05, '#f6bd3e', { d: 1, p: [0.05, 1.33, -0.4] });
  },
];
export class VatLieu {
  constructor({ scene }) {
    this.scene = scene;
    this.o = {};
  }
  /** L: [[mã, số phần đã góp, [x, z]], ...]. Món nào không có trong danh sách thì cất. */
  dat(L) {
    const co = new Set(L.map(([k]) => k));
    for (const k in this.o)
      if (!co.has(k))
        this.o[k].forEach((o) => {
          o.visible = false;
        });
    for (const [k, n, [x, z]] of L) {
      this.mat ??= mat();
      const D = (this.o[k] ??= MON.map((fn) => {
        const q = new Kit();
        fn(q);
        const o = q.mesh(this.mat);
        this.scene.add(o);
        return o;
      }));
      D.forEach((o, i) => {
        o.visible = i < n;
        o.position.set(x, groundY(x, z), z);
      });
    }
  }
}
