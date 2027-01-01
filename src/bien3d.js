// Chữ khắc trên biển trại cũ: tên trại, cấp và số màn đã qua. Khung gỗ là đồ nướng trong Blender (blender/kyniem.py), ở
// đây chỉ vẽ chữ.
import * as THREE from '../vendor/three.min.js';
import { groundY } from './dat.js';
import { ITEMS, center } from './rules.js';

export class Bien3D {
  constructor(scene) {
    this.c = document.createElement('canvas');
    this.c.width = 768;
    this.c.height = 384;
    this.tex = new THREE.CanvasTexture(this.c);
    this.tex.colorSpace = THREE.SRGBColorSpace;
    this.tex.anisotropy = 4;
    this.m = new THREE.Mesh(
      new THREE.PlaneGeometry(1.1, 0.55),
      new THREE.MeshLambertMaterial({
        map: this.tex,
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
      }),
    );
    this.m.visible = false;
    this.m.renderOrder = 2;
    scene.add(this.m);
    this.chu = '';
  }
  /** Chữ khắc: bóng tối lệch lên, viền sáng lệch xuống, như nét đục vào ván. */
  ve(cu) {
    const khoa = `${cu.ten}|${cu.cap}|${cu.tongMan}`;
    if (khoa === this.chu) return;
    this.chu = khoa;
    const g = this.c.getContext('2d'),
      W = 768;
    g.clearRect(0, 0, W, 384);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const khac = (t, y, co, dam) => {
      let s = co;
      do {
        g.font = `${dam} ${s}px 'Be Vietnam Pro', sans-serif`;
        s -= 3;
      } while (g.measureText(t).width > W - 74 && s > 26);
      g.fillStyle = 'rgba(255,226,170,.75)';
      g.fillText(t, W / 2 + 1, y + 4);
      g.fillStyle = '#4a2410';
      g.fillText(t, W / 2, y);
    };
    const tu = cu.ten.split(' ');
    if (cu.ten.length > 15 && tu.length > 2) {
      let i = 1;
      while (tu.slice(0, i + 1).join(' ').length <= cu.ten.length / 2 + 1) i += 1;
      khac(tu.slice(0, i).join(' '), 92, 92, 800);
      khac(tu.slice(i).join(' '), 188, 92, 800);
    } else khac(cu.ten, 140, 118, 800);
    khac(`Cấp ${cu.cap}${cu.tongMan ? `, ${cu.tongMan} màn` : ''}`, 304, 58, 700);
    this.tex.needsUpdate = true;
  }
  dat(S, hien) {
    const o = S.do.find((q) => q.k === 'bien');
    this.m.visible = !!o && !!S.cu && hien;
    if (!this.m.visible) return;
    this.ve(S.cu);
    const [x, z] = center(ITEMS.bien, o),
      a = -(o.r * Math.PI) / 2,
      d = 0.052;
    this.m.position.set(x + Math.sin(a) * d, groundY(x, z) + 0.915, z + Math.cos(a) * d);
    this.m.rotation.y = a;
  }
}

/** Tấm ảnh của người chơi dán giữa giá ảnh ngoài sân. Chưa có ảnh trên máy này thì để khung trống. */
export class AnhTreo {
  constructor(scene) {
    this.m = new THREE.Mesh(
      new THREE.PlaneGeometry(0.72, 0.72),
      new THREE.MeshLambertMaterial({
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
      }),
    );
    this.m.visible = false;
    this.m.renderOrder = 2;
    scene.add(this.m);
    this.src = '';
  }
  dat(S, hien, src) {
    const o = S.do.find((q) => q.k === 'giaanh');
    this.m.visible = !!o && hien && !!src;
    if (!this.m.visible) return;
    if (src !== this.src) {
      this.src = src;
      const t = new THREE.TextureLoader().load(src);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
      this.m.material.map?.dispose();
      this.m.material.map = t;
      this.m.material.needsUpdate = true;
    }
    const [x, z] = center(ITEMS.giaanh, o),
      a = -(o.r * Math.PI) / 2,
      d = 0.095 * 0.98;
    this.m.position.set(x + Math.sin(a) * d, groundY(x, z) + 0.86 * 0.98, z + Math.cos(a) * d);
    this.m.rotation.y = a;
  }
}

/**
 * Bảng tên trên mái khi sang thăm trại bạn: phủ lên bảng "Hang Sóc" một tấm ván ghi tên chủ trại. Chỗ đặt lấy đúng theo
 * bang_ten trong blender/hangsoc.py.
 */
export class BienNha {
  constructor(nha) {
    this.c = document.createElement('canvas');
    this.c.width = 1024;
    this.c.height = 336;
    this.tex = new THREE.CanvasTexture(this.c);
    this.tex.colorSpace = THREE.SRGBColorSpace;
    this.tex.anisotropy = 4;
    this.ten = '';
    const m = (this.m = new THREE.Mesh(
        new THREE.PlaneGeometry(3.54, 1.16),
        new THREE.MeshLambertMaterial({ map: this.tex }),
      )),
      at = (p, r, s) =>
        new THREE.Matrix4().compose(
          new THREE.Vector3(...p),
          new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)),
          new THREE.Vector3(...s),
        );
    m.matrixAutoUpdate = false;
    m.matrix
      .copy(at([0, 0, -0.4], [0, -0.5, 0], [0.93, 1.023, 0.93]))
      .multiply(at([2.4, 1.98, 0.02], [0, Math.PI / 2, 0], [0.62, 0.62, 0.62]))
      .multiply(at([0, 0, 0], [-0.16, 0, 0], [1, 1, 1]))
      .multiply(at([0, 0, 0.09], [0, 0, 0], [1, 1, 1]));
    m.receiveShadow = true;
    m.visible = false;
    nha.add(m);
  }
  /** ten: tên chủ trại; bỏ trống là về trại mình, bảng cũ hiện lại. */
  dat(ten) {
    this.m.visible = !!ten;
    if (!ten || ten === this.ten) return;
    this.ten = ten;
    const g = this.c.getContext('2d'),
      W = 1024,
      H = 336,
      r = (i) => {
        const v = Math.sin(i * 127.1 + 3.7) * 43758.5;
        return v - Math.floor(v);
      };
    for (let i = 0; i < 3; i++) {
      const y = (i * H) / 3,
        l = 62 + r(i) * 6;
      g.fillStyle = `hsl(${34 + r(i + 9) * 3} 48% ${l}%)`;
      g.fillRect(0, y, W, H / 3);
      for (let j = 0; j < 26; j++) {
        const x = r(i * 50 + j) * W,
          v = y + r(i * 70 + j) * (H / 3),
          d = 90 + r(j) * 260;
        g.strokeStyle = `hsla(28 50% ${r(j + 5) < 0.5 ? 44 : 76}% / .28)`;
        g.lineWidth = 1.5 + r(j + 7) * 3;
        g.beginPath();
        g.moveTo(x, v);
        g.quadraticCurveTo(x + d / 2, v + (r(j + 3) - 0.5) * 12, x + d, v);
        g.stroke();
      }
      g.fillStyle = 'rgba(92,52,20,.55)';
      g.fillRect(0, y - 2, W, 4);
    }
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const khac = (t, y, co) => {
      let s = co;
      do {
        g.font = `800 ${s}px 'Be Vietnam Pro', sans-serif`;
        s -= 4;
      } while (g.measureText(t).width > W - 90 && s > 40);
      g.fillStyle = 'rgba(255,232,184,.8)';
      g.fillText(t, W / 2 + 2, y + 6);
      g.fillStyle = '#4b2a12';
      g.fillText(t, W / 2, y);
    };
    const tu = ten.toLocaleUpperCase('vi').split(/\s+/),
      nua = Math.ceil(tu.length / 2);
    if (ten.length > 13 && tu.length > 1) {
      khac(`NHÀ ${tu.slice(0, nua).join(' ')}`, 98, 128);
      khac(tu.slice(nua).join(' '), 242, 128);
    } else khac(`NHÀ ${tu.join(' ')}`, 178, 176);
    this.tex.needsUpdate = true;
  }
}
