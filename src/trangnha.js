// Trang hoàng Hang Sóc theo lễ: cờ bốn Nhà, bí khắc với đèn cam, dây đèn nhấp nháy. Gắn thẳng vào khối nhà nên dời nhà
// thì đi theo. Chỉ tải khi có người treo (noile.js).
import * as THREE from '../vendor/three.min.js';
import { Kit, mat } from './kit.js';

/** Mép mái của Hang Sóc, tính trong khối nhà: mái tháp và mái thấp, từ trái qua góc trước rồi sang phải. */
const MAI = [
  [
    [-2.06, 5.74, 0.36],
    [0.4, 5.66, 1.79],
    [1.63, 5.72, -0.36],
  ],
  [
    [0.02, 1.52, 2.06],
    [0.95, 1.4, 2.74],
    [3.24, 1.34, -1.24],
  ],
  [
    [-2.84, 1.5, 0.5],
    [-1.94, 1.5, 1.0],
  ],
];
/** Dây võng qua các mốc: mỗi đoạn chia thành nhịp dài chừng w, giữa nhịp chùng xuống vong. Trả về các điểm cách đều. */
function day(moc, w, vong, cach) {
  const P = [];
  for (let i = 0; i + 1 < moc.length; i++) {
    const a = new THREE.Vector3(...moc[i]),
      b = new THREE.Vector3(...moc[i + 1]),
      l = a.distanceTo(b),
      n = Math.max(1, Math.round(l / w)),
      q = Math.max(2, Math.round(l / n / cach));
    for (let j = 0; j < n; j++)
      for (let t = 0; t < q; t++) {
        const k = (j + t / q) / n,
          p = a.clone().lerp(b, k);
        p.y -= Math.sin((t / q) * Math.PI) * vong;
        p.huong = Math.atan2(-(b.z - a.z), b.x - a.x);
        P.push(p);
      }
    if (i + 2 === moc.length) {
      const p = b.clone();
      p.huong = Math.atan2(-(b.z - a.z), b.x - a.x);
      P.push(p);
    }
  }
  return P;
}
/** Dây nào treo ở mái tháp thì gắn vào nhóm G.tren: nhà chưa xây tầng trên thì mái thấp xuống, dây xuống theo. */
const choDay = (G, i) => (i ? G : G.tren);
const soi = (P, mau) =>
  new THREE.Line(new THREE.BufferGeometry().setFromPoints(P), new THREE.LineBasicMaterial({ color: mau }));
const MA = new THREE.Matrix4(),
  QU = new THREE.Quaternion(),
  NG = new THREE.Quaternion(),
  CO = new THREE.Vector3(1, 1, 1),
  UP = new THREE.Vector3(0, 1, 0),
  NGANG = new THREE.Vector3(1, 0, 0);
let tia = null;
const anhTia = () => {
  if (!tia) {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const q = c.getContext('2d'),
      r = q.createRadialGradient(32, 32, 1, 32, 32, 32);
    r.addColorStop(0, 'rgba(255,255,255,.85)');
    r.addColorStop(0.3, 'rgba(255,255,255,.28)');
    r.addColorStop(1, 'rgba(255,255,255,0)');
    q.fillStyle = r;
    q.fillRect(0, 0, 64, 64);
    tia = new THREE.CanvasTexture(c);
  }
  return tia;
};
/** Dây bóng đèn. Mỗi nhóm màu một lượt vẽ, nhấp nháy lệch nhịp nhau; quầng sáng chỉ thấy khi trời tối. */
function dayDen(G, MAU, { vong = 0.2, cach = 0.26, co = 0.062 } = {}) {
  const g = new THREE.SphereGeometry(co, 10, 8);
  return [MAI.slice(0, 1), MAI.slice(1)].flatMap((M, tang) => {
    const P = [],
      N = choDay(G, tang);
    for (const m of M) {
      const L = day(m, 1.15, vong, cach);
      N.add(soi(L, '#2f3a2a'));
      P.push(...L);
    }
    return MAU.map((c, i) => {
      const L = P.filter((_, q) => q % MAU.length === i),
        m = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ color: c }), L.length);
      L.forEach((p, q) => m.setMatrixAt(q, MA.makeTranslation(p.x, p.y - co * 0.9, p.z)));
      m.computeBoundingSphere();
      const h = new THREE.Points(
        new THREE.BufferGeometry().setFromPoints(L),
        new THREE.PointsMaterial({
          color: c,
          map: anhTia(),
          size: 0.62,
          transparent: true,
          opacity: 0,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      N.add(m, h);
      return { m, h, goc: new THREE.Color(c), i };
    });
  });
}
const nhay = (D, clock, night, yen, nhanh) => {
  for (const d of D) {
    const k = yen ? 1 : 0.55 + 0.45 * Math.sin(clock * nhanh + d.i * 2.1);
    d.m.material.color.copy(d.goc).multiplyScalar(0.72 + 0.5 * k);
    d.h.material.opacity = (0.16 + 0.84 * night) * (0.45 + 0.55 * k);
  }
};

const KIEU = {
  tutruong(G) {
    const s = new THREE.Shape();
    s.moveTo(-0.13, 0);
    s.lineTo(0.13, 0);
    s.lineTo(0, -0.32);
    s.closePath();
    const g = new THREE.ShapeGeometry(s),
      D = [MAI.slice(0, 1), MAI.slice(1)].flatMap((M, tang) => {
        const P = [],
          N = choDay(G, tang);
        for (const m of M) {
          const L = day(m, 1.5, 0.16, 0.3);
          N.add(soi(L, '#5a3a22'));
          P.push(...L);
        }
        return ['#b5232c', '#e6a824', '#2d5aa6', '#1f7a4d'].map((c, i) => {
          const L = P.filter((_, q) => q % 4 === i),
            m = new THREE.InstancedMesh(
              g,
              new THREE.MeshLambertMaterial({ color: c, side: THREE.DoubleSide, emissive: c, emissiveIntensity: 0.22 }),
              L.length,
            );
          L.forEach((p, q) => m.setMatrixAt(q, MA.makeTranslation(p.x, p.y, p.z)));
          m.computeBoundingSphere();
          N.add(m);
          return { m, L, i };
        });
      });
    return (clock, night, yen) => {
      for (const { m, L, i } of D) {
        L.forEach((p, q) => {
          const a = yen ? 0.1 : Math.sin(clock * 2.3 + p.x * 1.7 + i) * 0.32 + 0.1;
          QU.setFromAxisAngle(UP, p.huong).multiply(NG.setFromAxisAngle(NGANG, -a));
          m.setMatrixAt(q, MA.compose(p, QU, CO));
        });
        m.instanceMatrix.needsUpdate = true;
      }
    };
  },
  halloween(G, g) {
    const D = dayDen(G, ['#ff8a1e', '#a86bff', '#ffb52e'], { vong: 0.16, cach: 0.3 }),
      Q = [];
    for (const [x, y, z, a, s] of [
      [1.36, 0, 3.2, 0.5, 0.95],
      [-0.35, 0, 3.05, 0.1, 0.8],
      [2.35, 0, 1.5, 0.9, 0.72],
    ]) {
      const q = new THREE.Group();
      for (const [geo, m] of g.vuon.parts.bi ?? []) {
        const e = new THREE.Mesh(geo, m);
        e.castShadow = e.receiveShadow = true;
        q.add(e);
      }
      q.position.set(x, y, z);
      q.rotation.y = a;
      q.scale.setScalar(s);
      G.add(q);
      const h = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: anhTia(),
          color: '#ff9a3a',
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      h.position.set(x, y + 0.34 * s, z + 0.3);
      h.scale.setScalar(1.9 * s);
      G.add(h);
      Q.push(h);
    }
    return (clock, night, yen) => {
      nhay(D, clock, night, yen, 1.5);
      Q.forEach((h, i) => {
        h.material.opacity = 0.14 + 0.6 * night + (yen ? 0 : Math.sin(clock * 8 + i * 2) * 0.05);
      });
    };
  },
  giangsinh(G) {
    const D = dayDen(G, ['#ff4a3a', '#ffd23e', '#43c46a', '#4a9bff', '#ff7ad0']),
      k = new Kit();
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * 6.2832;
      k.ball(0.1, i % 2 ? '#2c6a46' : '#39805a', { p: [Math.cos(a) * 0.3, Math.sin(a) * 0.3, 0], jit: 0.2, sm: true });
    }
    for (const a of [0.5, 1.7, 2.6, 3.8, 5.6])
      k.ball(0.045, '#d4402c', { p: [Math.cos(a) * 0.3, Math.sin(a) * 0.3, 0.1], ink: false });
    for (const s of [-1, 1]) {
      k.cone(0.1, 0.2, 8, '#c8281e', { p: [s * 0.1, -0.3, 0.1], r: [0, 0, s * 1.571], s: [1, 1, 0.5] });
      k.box(0.07, 0.22, 0.03, '#c8281e', { p: [s * 0.07, -0.45, 0.09], r: [0, 0, s * 0.3] });
    }
    k.ball(0.055, '#e0473a', { p: [0, -0.3, 0.13] });
    const v = k.mesh(mat());
    v.position.set(1.02, 3.5, 0.74);
    v.rotation.y = 1.04;
    G.add(v);
    return (clock, night, yen) => nhay(D, clock, night, yen, 2.6);
  },
};
export class TrangNha {
  /** g: { nha: khối nhà, mai: khối mái tháp, phu: các khối được giấu khi nhà mờ đi, vuon, calm() } */
  constructor(g) {
    this.g = g;
    this.id = null;
    this.G = null;
  }
  dat(id) {
    const { nha, phu } = this.g;
    if (id === this.id) {
      if (this.G && this.G.parent !== nha) nha.add(this.G);
      return;
    }
    this.id = id;
    if (this.G) {
      nha.remove(this.G);
      phu.splice(phu.indexOf(this.G), 1);
      this.G.traverse((m) => {
        if (m.isInstancedMesh || m.isLine || m.isPoints || m.isSprite) {
          m.geometry?.dispose?.();
          m.material.dispose();
        }
      });
      this.G = this.ve = null;
    }
    if (!KIEU[id]) return;
    this.G = new THREE.Group();
    this.G.add((this.G.tren = new THREE.Group()));
    this.ve = KIEU[id](this.G, this.g);
    nha.add(this.G);
    phu.push(this.G);
  }
  update(clock, night) {
    if (this.G) this.G.tren.position.copy(this.g.mai.position);
    this.ve?.(clock, night, this.g.calm());
  }
}
