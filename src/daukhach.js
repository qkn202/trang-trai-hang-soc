// Dấu khách để lại trong sân: bình tưới cắm cờ màu nhà bên luống khách đã tưới, thiệp gác trên bệ lò sưởi. Chạm vào là
// cảm ơn, xong thì cất đi.
// Hình dựng bằng mã, chỉ để nhìn, không chiếm ô đất. Luật xem dauKhach trong banbe.js.
import { SIZE } from './crops.js';
import { mauNha } from './dauban.js';
import { groundY } from './dat.js';
import { Kit, mat } from './kit.js';
import { ITEMS, center } from './rules.js';

const CO = 1.45,
  DONG = '#c9824a',
  DONG2 = '#a5632f',
  GO = '#8a5a34',
  GIAY = '#fff4da';
/** Bình tưới đồng, quai cong, vòi hoa sen, cây cờ đuôi nheo màu nhà của khách. */
const binh = (k, mau) => {
  k.cyl(0.15, 0.18, 0.25, 16, DONG, { p: [0, 0.13, 0] });
  k.cyl(0.158, 0.158, 0.03, 16, DONG2, { p: [0, 0.255, 0] });
  k.cyl(0.186, 0.186, 0.03, 16, DONG2, { p: [0, 0.02, 0] });
  k.cyl(0.13, 0.13, 0.012, 14, '#6fb6cf', { p: [0, 0.265, 0] });
  k.cyl(0.022, 0.034, 0.3, 8, DONG, { p: [0.235, 0.21, 0], r: [0, 0, -0.85] });
  k.cyl(0.062, 0.026, 0.06, 12, DONG2, { p: [0.36, 0.315, 0], r: [0, 0, -0.85] });
  for (let i = 0; i < 6; i++) {
    const a = 0.35 + i * 0.46,
      b = a + 0.46,
      r = 0.13,
      p = (q) => [-0.15 - Math.sin(q) * r * 0.8, 0.17 + Math.cos(q) * r],
      [x, y] = p(a),
      [u, v] = p(b);
    k.cyl(0.016, 0.016, Math.hypot(u - x, v - y) + 0.012, 6, DONG2, {
      p: [(x + u) / 2, (y + v) / 2, 0],
      r: [0, 0, Math.atan2(-(u - x), v - y)],
    });
  }
  k.cyl(0.018, 0.022, 0.98, 6, GO, { p: [-0.03, 0.62, -0.2] });
  k.ball(0.036, '#f6bd3e', { d: 1, p: [-0.03, 1.13, -0.2] });
  k.box(0.3, 0.2, 0.022, mau, { p: [0.13, 0.98, -0.2], r: [0, 0.12, -0.05] });
  k.box(0.12, 0.09, 0.02, mau, { p: [0.31, 1.015, -0.222], r: [0, 0.12, 0.3] });
  k.box(0.12, 0.09, 0.02, mau, { p: [0.31, 0.925, -0.222], r: [0, 0.12, -0.42] });
  k.box(0.3, 0.03, 0.026, '#f6d27a', { p: [0.13, 0.905, -0.2], r: [0, 0.12, -0.05] });
};
/** Tấm thiệp gấp đôi dựng đứng, dấu sáp màu nhà. */
const thiep = (k, mau) => {
  k.box(0.2, 0.25, 0.014, GIAY, { p: [0, 0.125, 0.03], r: [-0.2, 0, 0] });
  k.box(0.2, 0.25, 0.014, '#f1ddb0', { p: [0, 0.125, -0.035], r: [0.2, 0, 0] });
  k.cyl(0.042, 0.042, 0.014, 12, mau, { p: [0, 0.12, 0.052], r: [Math.PI / 2 - 0.2, 0, 0] });
  k.box(0.12, 0.012, 0.008, '#c9a86a', { p: [0, 0.2, 0.03], r: [-0.2, 0, 0] });
};
/** Giỏ đồ ăn vặt còn sót mấy mẩu, cắm cờ màu nhà. */
const gio = (k, mau) => {
  k.cyl(0.19, 0.14, 0.17, 16, '#c99552', { p: [0, 0.09, 0] });
  k.cyl(0.2, 0.2, 0.03, 16, '#a5702f', { p: [0, 0.18, 0] });
  k.cyl(0.17, 0.17, 0.014, 14, '#7a5230', { p: [0, 0.187, 0] });
  for (const [x, z, c] of [
    [-0.07, 0.03, '#e8b45a'],
    [0.06, 0.06, '#d4502a'],
    [0.02, -0.07, '#8cc05a'],
  ])
    k.ball(0.055, c, { d: 1, p: [x, 0.215, z] });
  k.cyl(0.014, 0.016, 0.62, 6, GO, { p: [0.15, 0.42, -0.1] });
  k.box(0.24, 0.16, 0.02, mau, { p: [0.27, 0.64, -0.1], r: [0, 0.12, -0.05] });
};

export class DauKhach {
  constructor({ scene }) {
    this.scene = scene;
    this.kho = { tuoi: {}, thiep: {}, anvat: {} };
    this.o = [];
    this.khoa = '';
  }
  /**
   * L: dấu khách cần bày; o: các luống trên cảnh; lo: lò sưởi trong trại; choCon(con): [x, z] chỗ để giỏ ăn vặt của con
   * đó.
   */
  dat(L, o, lo, choCon) {
    const K =
      L.map(
        (d) =>
          `${d.viec}${d.uid ?? ''}${d.luc}${d.o ?? ''}${d.viec === 'tuoi' && o[d.o] ? `${o[d.o].x},${o[d.o].z}` : ''}`,
      ).join('|') + (lo ? `@${lo.i},${lo.j},${lo.r}` : '');
    if (K === this.khoa) return;
    this.khoa = K;
    for (const x of this.o) this.scene.remove(x.m);
    this.o = [];
    let t = 0,
      v0 = 0;
    const tl = L.filter((d) => d.viec === 'thiep').length;
    for (const d of L) {
      const mau = mauNha(d.nha),
        H = this.kho[d.viec],
        g = (H[mau] ??= (() => {
          const k = new Kit();
          ({ tuoi: binh, thiep, anvat: gio })[d.viec](k, mau);
          return k.mesh((this.mat ??= mat()));
        })()),
        m = g.clone();
      let x, y, z;
      if (d.viec === 'tuoi') {
        const f = o[d.o];
        if (!f) continue;
        x = f.x + SIZE / 2 - 0.02;
        z = f.z + SIZE / 2 + 0.03;
        y = groundY(x, z) + 0.185;
        /* đứng trên trụ góc khung gỗ, khỏi che luống nào */
        m.rotation.y = -0.5;
        m.scale.setScalar(CO);
      } else if (d.viec === 'anvat') {
        const q = choCon?.(d.con);
        if (!q) continue;
        x = q[0] + v0++ * 0.5;
        z = q[1];
        y = groundY(x, z);
        m.rotation.y = -0.3;
        m.scale.setScalar(CO);
      } else {
        if (!lo) continue;
        const [a, b] = center(ITEMS.lofloo, lo),
          r = -(lo.r * Math.PI) / 2,
          u = (t++ - (tl - 1) / 2) * 0.27,
          v = 0.26;
        x = a + u * Math.cos(r) + v * Math.sin(r);
        z = b - u * Math.sin(r) + v * Math.cos(r);
        y = groundY(a, b) + 1.055;
        m.rotation.y = r + (t % 2 ? 0.16 : -0.12);
      }
      m.position.set(x, y, z);
      m.visible = true;
      this.scene.add(m);
      this.o.push({ d, m, x, y, z });
    }
  }
  /**
   * Chạm trúng bình tưới hay giỏ ăn vặt nào không. Thiệp thì để lò sưởi tự mở bảng. chieu(x, y, z) đổi ra điểm trên màn
   * hình.
   */
  bam(px, py, chieu, r = 30) {
    let best = null,
      bd = r;
    for (const o of this.o) {
      if (o.d.viec === 'thiep') continue;
      for (const h of [0.25, 1.05]) {
        const [a, b] = chieu(o.x + 0.08, o.y + h, o.z),
          l = Math.hypot(a - px, b - py);
        if (l < bd) {
          bd = l;
          best = o;
        }
      }
    }
    return best;
  }
}
