// Hang Sóc và chỗ đậu xe bay lúc người chơi dời chỗ: nhấc lên, đặt xuống, và nhìn xuyên qua nhà khi nó đứng chắn trước
// ruộng.
import * as THREE from '../vendor/three.min.js';
import { SPOT, pathDist, LOI_CHINH } from './world.js';
import { groundY, streamZ, aoD, C, Z0, I0, I1, J0, J1 } from './dat.js';
import { ITEMS, center, refs, kindOf, boxOf, taken } from './rules.js';
import { bienThe } from './baked.js';

/** Từ tâm khoảnh đất của món ra chỗ đặt khối: [mốc trong SPOT, món, lệch x, lệch z]. */
const LECH = [
  ['nha', 'hangsoc', -0.76, 0.255],
  ['xe', 'xebay', -0.425, -0.27],
];
/**
 * Khối bao của nhà quanh gốc nhà, để biết nhà che chỗ nào: tầng đá rộng ở dưới, tháp gỗ hẹp ở trên. [x0, x1, y0, y1,
 * z0, z1]
 */
const KHOI = [
  [-2.5, 2.7, 0, 2.9, -2.0, 1.5],
  [-1.5, 1.6, 2.9, 7.1, -1.2, 1.3],
];
const XE = [-1.15, 1.15, 0, 1.15, -0.62, 0.62],
  MO = 0.3,
  DAT_DUOC = [1.06, 1.12, 1.02],
  VUONG = [1.35, 0.5, 0.42];

/** Lối đất từ cửa mỗi món lớn ra đường chính: dò theo ô, né đồ đạc, suối và ao, để đất mở rộng không trống trơn. */
const MON_LOI = ['coixay', 'nhakinh', 'chuongcuu', 'sanbong'],
  W0 = I1 - I0 + 1;
function loiMonLon(s, tay) {
  const L = s.do.filter((o) => MON_LOI.includes(o.k) && o.k !== tay);
  if (!L.length) return [];
  const m = taken(s),
    ra = [];
  const tam = (i, j) => [(i + 0.5) * C, Z0 + (j + 0.5) * C],
    chan = (i, j) => {
      if (i < I0 || i > I1 || j < J0 || j > J1 || m.has(`${i},${j}`)) return true;
      const [x, z] = tam(i, j);
      return Math.abs(z - streamZ(x)) < 1.7 || aoD(x, z) < 0.75;
    };
  for (const o of L) {
    const { w, d } = ITEMS[o.k],
      i0 = o.i + Math.floor(w / 2),
      j0 = o.j + d,
      k = (i, j) => (j - J0) * W0 + i - I0;
    if (chan(i0, j0)) continue;
    const tu = new Map([[k(i0, j0), null]]),
      hang = [[i0, j0]];
    let dich = null;
    for (let h = 0; h < hang.length && !dich; h++) {
      const [i, j] = hang[h],
        [x, z] = tam(i, j);
      if (pathDist(x, z, LOI_CHINH) < 0.5) {
        dich = [i, j];
        break;
      }
      for (const [a, b] of [
        [1, 0],
        [-1, 0],
        [0, -1],
        [0, 1],
        [1, -1],
        [-1, -1],
        [1, 1],
        [-1, 1],
      ]) {
        const p = i + a,
          q = j + b;
        if (tu.has(k(p, q)) || chan(p, q) || (a && b && (chan(p, j) || chan(i, q)))) continue;
        tu.set(k(p, q), [i, j]);
        hang.push([p, q]);
      }
    }
    if (!dich || hang.length < 3) continue;
    let P = [];
    for (let q = dich; q; q = tu.get(k(...q))) P.push(tam(...q));
    P.reverse();
    if (P.length < 3 || P.length > 34) continue;
    for (let n = 0; n < 3; n++)
      P = P.map((p, q) =>
        q && q < P.length - 1
          ? [(P[q - 1][0] + p[0] * 2 + P[q + 1][0]) / 4, (P[q - 1][1] + p[1] * 2 + P[q + 1][1]) / 4]
          : p,
      );
    ra.push(P.filter((_, q) => q % 2 === 0 || q === P.length - 1));
  }
  return ra;
}

export class NhaCua {
  /** g: { W, moi, car, folk, smoke, cam, vuon, S(): trại } */
  constructor(g) {
    this.g = g;
    const { W, moi } = g;
    this.khoi = [moi.than, moi.mai, moi.tang, moi.mo, moi.hien, moi.dong];
    this.k = 1;
    this.dich = 1;
    this.lau = 0;
    this.o = KHOI.map(() => new THREE.Box3());
    this.r = new THREE.Ray();
    this.oXe = new THREE.Box3();
    this.p = new THREE.Vector3();
    this.q = new THREE.Vector3();
    this.d = new THREE.Vector3();
    this.mo = null;
    g.vuon.nhacCa = { hangsoc: () => this.nhacNha(), xebay: () => this.nhacXe() };
    this.phu = [W.mo, W.tiec, W.dongG]
      .flatMap((q) => q.children.filter((c) => !this.khoi.includes(c)))
      .concat(W.hoi, W.bui);
  }
  /** Đọc chỗ của nhà và xe từ trại, dời mốc trước khi vẽ lại đồ đạc. tay: món đang cầm trên tay thì chưa dời. */
  truoc(s, tay) {
    const { W, smoke, car } = this.g;
    let doi = false;
    for (const [k, mon, dx, dz] of LECH) {
      const o = s.do.find((q) => q.k === mon);
      if (!o || tay === mon) continue;
      const [x, z] = center(ITEMS[mon], o);
      if (W.doiCho(k, x + dx, z + dz)) doi = true;
    }
    W.bongDuoi(tay !== 'hangsoc');
    if (tay !== 'hangsoc') W.datNha(SPOT.nha.x, SPOT.nha.z);
    if (doi) {
      const X = SPOT.xe;
      this.khoiBep();
      Object.assign(smoke.src[2], { x: X.x - 0.6, y: 0.85 + groundY(X.x, X.z), z: X.z + 0.55 });
      car.doi();
    }
    this.hop(SPOT.nha.x, SPOT.nha.z);
    this.doi = doi;
    W.loiToi(loiMonLon(s, tay));
  }
  /** Sau khi đồ đạc đã vào chỗ: người nhà theo sang sân mới, đá lót né những món nằm trên lối. */
  sau(s) {
    if (this.doi) {
      this.g.vuon.nav.chanThem('san', this.g.W.doSan());
      this.g.folk.doiSan();
    }
    const m = taken(s);
    this.g.W.latDa((x, z) => {
      const q = m.get(`${Math.floor(x / C)},${Math.floor((z - Z0) / C)}`);
      return !!q && kindOf(s, q) !== 'hangsoc' && kindOf(s, q) !== 'xebay';
    });
  }
  /** Khói bếp bay lên từ đúng ống khói, kể cả lúc nhà đang nhấc trên tay. */
  khoiBep() {
    const p = this.g.W.nha.position;
    Object.assign(this.g.smoke.src[1], { x: p.x + 1.07, y: 3.0 + p.y, z: p.z + 0.62 });
  }
  hop(x, z) {
    KHOI.forEach(([a, b, c, d, e, f], i) => {
      this.o[i].min.set(x + a, c, z + e);
      this.o[i].max.set(x + b, d, z + f);
    });
  }

  nhacNha() {
    const g = new THREE.Group(),
      { W } = this.g,
      L = this.khoi.map((m) => [m.material.u.uMul.value, m.material.u.uMul.value.clone()]);
    g.k = 'hangsoc';
    g.tint = (ok) => {
      const c = ok ? DAT_DUOC : VUONG;
      for (const [v, cu] of L) v.setRGB(cu.r * c[0], cu.g * c[1], cu.b * c[2]);
    };
    g.theo = () => {
      const p = g.position,
        x = p.x + LECH[0][2],
        z = p.z + LECH[0][3];
      W.datNha(x, z, p.y - groundY(p.x, p.z));
      this.hop(x, z);
      this.khoiBep();
    };
    g.tha = () => {
      for (const [v, cu] of L) v.copy(cu);
    };
    return g;
  }
  nhacXe() {
    const g = new THREE.Group(),
      { car } = this.g;
    g.k = 'xebay';
    g.tint = (ok) => {
      car.mau = ok ? DAT_DUOC : VUONG;
    };
    g.theo = () => {
      const p = g.position;
      car.tam = { x: p.x + LECH[1][2], z: p.z + LECH[1][3], cao: p.y - groundY(p.x, p.z) };
    };
    g.tha = () => {
      car.mau = car.tam = null;
    };
    return g;
  }

  /** Từ máy quay nhìn xuống, điểm (x, z) trên đất có bị nhà che không. */
  che(x, z, y = 0.25) {
    const c = this.g.cam.position;
    this.p.set(x, y, z);
    this.d.copy(c).sub(this.p).normalize();
    this.r.set(this.p, this.d);
    return this.o.some((b) => !b.containsPoint(this.p) && this.r.intersectsBox(b));
  }
  /** Tia từ ngón tay trúng nhà hay xe bay: tên món đứng gần hơn, không trúng thì null. */
  trung(ray) {
    const P = SPOT.xe,
      [a, b, c, d, e, f] = XE;
    this.oXe.min.set(P.x + a, c, P.z + e);
    this.oXe.max.set(P.x + b, d, P.z + f);
    const xa = (h) => (ray.intersectBox(h, this.q) ? this.q.distanceTo(ray.origin) : 1e9),
      n = this.xuyen ? 1e9 : Math.min(...this.o.map(xa)),
      x = xa(this.oXe);
    return n < 1e9 && n <= x ? 'hangsoc' : x < 1e9 ? 'xebay' : null;
  }
  /** Mờ thì cất viền mực và đồ treo quanh nhà, hiện lại thì bày ra. */
  hienMo() {
    const l = this.dangMo ? 31 : 0;
    for (const m of this.khoi) {
      this.vatLieu(m);
      for (const c of m.children) if (c.laVien) c.layers.set(l);
    }
    for (const q of [...this.phu, ...(this.g.kinh ? [this.g.kinh] : [])]) q.traverse((c) => c.layers.set(l));
  }
  /** Chọn đúng bản vật liệu cho khối m: đang mờ hay không, có sơn màu hay không. */
  vatLieu(m) {
    m.goc ??= m.material;
    m.material = bienThe(m.goc, !!this.dangMo, m.coMau);
  }
  /** Bao nhiêu luống và món khác đang nằm khuất sau nhà. */
  khuat(s) {
    let luong = 0,
      mon = 0;
    for (const ref of refs(s)) {
      const k = kindOf(s, ref);
      if (k === 'hangsoc' || k === 'xebay') continue;
      const [x, z] = center(ITEMS[k], boxOf(s, ref));
      if (this.che(x, z)) k === 'luong' ? luong++ : mon++;
    }
    return { luong, mon };
  }
  /** Đang nhìn xuyên nhà: người chơi thấy và bấm được vào thứ ở sau. */
  get xuyen() {
    return this.dich < 1;
  }
  /** can: lúc này có cần nhìn xuyên qua nhà không; thôi cần thì nửa giây sau nhà hiện lại. */
  update(dt, can) {
    this.lau = can ? 0.5 : Math.max(0, this.lau - dt);
    this.dich = this.lau > 0 ? MO : 1;
    if (this.k === this.dich) return;
    this.k += (this.dich - this.k) * Math.min(1, dt * 11);
    if (Math.abs(this.k - this.dich) < 0.01) this.k = this.dich;
    const on = this.k < 0.995;
    if (on !== !!this.dangMo) {
      this.dangMo = on;
      this.hienMo();
    }
    for (const m of this.khoi) m.material.u.uMo.value = this.k;
  }
}
