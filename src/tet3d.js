// Hình của hội Tết trên sân: con dê của cụ Aberforth, chồng lá dong, cá chép giấy, chỗ bụi, phong bao trên cây nêu và
// nồi bánh đang sôi.
// Nồi, lá và cá nằm trên dải bờ suối không xây được, nên không bao giờ vướng đồ của người chơi. Luật ở tet.js, bảng và
// lời ở hoitet.js.
import * as THREE from '../vendor/three.min.js';
import { Kit, mat, clamp } from './kit.js';
import { gan } from './baked.js';
import { C, CAY_DAI, Z0, groundY, streamZ } from './dat.js';
import { ITEMS, center } from './rules.js';
import { CO_NEU } from './vuon.js';

const bo = (x, d) => [x, streamZ(x) + d];
/** Chiều cao nhìn thấy của vài món không theo lệ chung. */
const CAO = {
  chuong: 1.1,
  ga: 1.3,
  neu: 0.6,
  conghoa: 2.2,
  tuhat: 1.8,
  leutrai: 2,
  xichdu: 1.8,
  quanco: 2.4,
  caythong: 3,
  khungbong: 2.4,
};
/**
 * Khúc bờ suối thoáng nhất để đặt nồi và chồng lá: không bị cây hay đồ cao của người chơi đứng chắn phía trước, càng
 * gần giữa sân càng tốt.
 */
function timBo(s) {
  /* [x, mép sau, cao, nửa bề ngang] của mọi thứ có thể đứng chắn */
  const L = CAY_DAI.filter(([, , , , khu]) => !khu || !s.khu?.includes(khu)).map(([x, z, co]) => [x, z - 0.6, 3.6, co]);
  for (const o of s.do) {
    const m = ITEMS[o.k];
    if (!m) continue;
    const [x, z] = center(m, o),
      [w, d] = o.r % 2 ? [m.d, m.w] : [m.w, m.d];
    L.push([
      x,
      z - (d * C) / 2,
      CAO[o.k] ?? (o.k.startsWith('cay') ? 3 : m.nha ? 2.6 : 1),
      Math.max(o.k.startsWith('cay') ? 1 : 0, (w * C) / 2),
    ]);
  }
  let best = -6.3,
    bd = 1e9;
  for (let x = -10.4; x <= 6.2; x += 0.2) {
    if (x > -4.4 && x < 1.1) continue;
    /* chân cầu */
    let d = Math.abs(x + 1) * 0.12;
    for (const [cx, sau, cao, w] of L) {
      const xa = sau - streamZ(x + 0.7) - 1.05,
        ngang = Math.max(0, x - 0.9 - cx - w, cx - w - x - 2.3);
      if (xa > -1.2 && xa < cao * 1.15 && ngang < 0.15) d += cao * (1 - Math.max(0, xa) / (cao * 1.15)) + 0.4;
    }
    if (d < bd) {
      bd = d;
      best = x;
    }
  }
  return best;
}
/** Bốn chân của con dê, tính từ tâm thân; khớp hông ở độ cao HONG. */
const CHAN = [
    [0.2, 0.1],
    [0.2, -0.1],
    [-0.23, 0.1],
    [-0.23, -0.1],
  ],
  HONG = 0.44,
  CO_DE = 1.12;
/** Ba phong bao treo quanh thân cây nêu: [lệch x, cao, lệch z, nghiêng]. */
const TREO = [
  [0.24, 1.58, 0.12, 0.14],
  [-0.22, 1.34, 0.13, -0.12],
  [0.23, 1.08, 0.14, 0.08],
].map(([x, y, z, g]) => [x * CO_NEU, y * CO_NEU, z * CO_NEU, g]);
const CO_BAO = 1.25,
  gocGan = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export class Tet3D {
  /** g: { scene, vuon, bits, snd, nav, smoke, S, calm() } */
  constructor(g, s) {
    this.g = g;
    const x0 = timBo(s);
    this.oNoi = bo(x0, 1.12);
    this.oLa = bo(x0 + 1.4, 1.14);
    this.oCa = [bo(x0 - 0.2, 1.02), bo(x0 + 0.5, 1.0), bo(x0 + 1.2, 1.03)];
    this.de = null;
    this.ca = [];
    this.bui = [];
    this.bao = [];
    this.neu = null;
    this.an = false;
    this.khoi = { x: this.oNoi[0], y: 1.0, z: this.oNoi[1], every: 0.5, size: 0.22, on: () => this.soi && !this.an };
    g.smoke.src.push(this.khoi);
  }
  mieng(k) {
    const G = new THREE.Group();
    for (const [geo, m] of this.g.vuon.parts[k] ?? []) {
      const q = new THREE.Mesh(geo, m);
      q.castShadow = q.receiveShadow = true;
      G.add(gan(q));
    }
    return G;
  }
  dung(m, x, z, y = 0) {
    m.position.set(x, groundY(x, z) + y, z);
    this.g.scene.add(m);
    return m;
  }

  /** Khớp những thứ đang có trên sân với tình hình hội. h: tetNay(s). noi: noiNay(s). bui: buiNay(s). */
  dat(s, h, noi, bui) {
    const co = !!h && !!this.g.vuon.parts.noibanh,
      viec = h?.viec?.id;
    this.soi = !!noi && !noi.chin;
    this.to = !!noi?.to;
    /* nồi bánh và chồng lá: có từ ngày gói bánh */
    const n = co && h.b >= 5;
    if (n && !this.noi) this.noi = this.dung(this.mieng('noibanh'), ...this.oNoi);
    if (this.noi) this.noi.visible = n && !this.an;
    const l = co && h.b >= 4;
    if (l && !this.la) this.la = this.dung(chongLa(), ...this.oLa);
    if (this.la) this.la.visible = l && !this.an;
    const o = (co && h.b >= 4 ? [this.oLa] : [])
      .concat(n ? [this.oNoi, [this.oNoi[0] - 0.45, this.oNoi[1]], [this.oNoi[0] + 0.45, this.oNoi[1]]] : [])
      .map(([x, z]) => this.g.nav.cell(x, z));
    this.g.nav.chanThem('tet', this.an ? [] : o);
    /* phong bao trên cây nêu */
    const cay = s.do.find((q) => q.k === 'neu');
    this.neu = cay ? center(ITEMS.neu, cay) : null;
    const khoa = co && cay ? `${cay.i},${cay.j},${cay.r}` : '';
    if (khoa !== this.khoaBao) {
      this.khoaBao = khoa;
      for (const b of this.bao) this.g.scene.remove(b);
      this.bao = [];
      if (khoa) {
        const [x, z] = this.neu,
          a = -(cay.r * Math.PI) / 2,
          c = Math.cos(a),
          t = Math.sin(a);
        for (const [u, y, w, q] of TREO) {
          const m = phongBao();
          m.rotation.set(0, a, q);
          m.scale.setScalar(CO_BAO);
          m.nghieng = q;
          this.bao.push(this.dung(m, x + u * c + w * t, z - u * t + w * c, y));
        }
      }
    }
    this.bao.forEach((b, i) => {
      b.visible = !this.an && !(s.tet.hai & (1 << i)) && !b.roi;
    });
    /* cá chép giấy: con nào chưa thả thì nằm trên bờ */
    const ca = viec === 'ca' && co && !!this.g.vuon.parts.cagiay;
    if (ca && !this.ca.length)
      this.oCa.forEach(([x, z], i) => {
        const m = this.mieng('cagiay');
        m.scale.setScalar(1.25);
        m.rotation.y = 0.5 - i * 0.35;
        m.da = i < h.lam;
        this.ca.push(this.dung(m, x, z, 0.1));
      });
    for (const m of this.ca) if (!m.boi) m.visible = ca && !m.da && !this.an;
    /* năm chỗ bụi */
    const kb = bui ? bui.cho.join('|') : '';
    if (kb !== this.khoaBui) {
      this.khoaBui = kb;
      for (const b of this.bui) this.g.scene.remove(b);
      this.bui = (bui?.cho ?? []).map(([i, j], q) => {
        const m = dongBui(q);
        m.o = [(i + 0.5) * C, Z0 + (j + 0.5) * C];
        return this.dung(m, ...m.o, 0.01);
      });
    }
    this.bui.forEach((b, i) => {
      b.visible = !this.an && (!!b.quet || !(bui.quet & (1 << i)));
    });
    /* con dê */
    const d = co && h.b >= 4 && !!this.g.vuon.parts.de && !!this.g.vuon.parts.dechan;
    if (d && !this.de) this.moDe(viec === 'de');
    if (this.de) this.de.m.visible = d && !this.an;
    this.giuLa = viec === 'de' && h.lam < 3;
    this.monTet = s.do.filter((q) => ITEMS[q.k]?.ky === 'tet').map((q) => center(ITEMS[q.k], q));
  }
  /** Sang trại bạn thì cất hết, về lại bày ra. */
  giau(v) {
    this.an = v;
    for (const m of [this.noi, this.la, this.de?.m, ...this.ca, ...this.bui, ...this.bao])
      if (m && v) m.visible = false;
    if (v) this.g.nav.chanThem('tet', []);
  }
  het() {
    this.giau(true);
    for (const m of [this.noi, this.la, this.de?.m, ...this.ca, ...this.bui, ...this.bao])
      if (m) this.g.scene.remove(m);
    const S = this.g.smoke.src,
      i = S.indexOf(this.khoi);
    if (i >= 0) S.splice(i, 1);
    this.noi = this.la = this.de = null;
    this.ca = [];
    this.bui = [];
    this.bao = [];
  }

  /** Chỗ bấm được: [tên, x, cao, z, bán kính]. */
  cho() {
    if (this.an) return [];
    const L = [];
    if (this.de?.m.visible) L.push(['trai:tet-de', this.de.x, 0.6, this.de.z, 46]);
    if (this.noi?.visible) L.push(['trai:tet-noi', this.oNoi[0], 0.6, this.oNoi[1], 54]);
    this.ca.forEach((m, i) => {
      if (m.visible && !m.boi) L.push([`trai:tet-ca:${i}`, m.position.x, 0.15, m.position.z, 36]);
    });
    this.bui.forEach((m, i) => {
      if (m.visible && !m.quet) L.push([`trai:tet-bui:${i}`, m.position.x, 0.12, m.position.z, 38]);
    });
    if (this.neu && this.bao.some((b) => b.visible)) L.push(['trai:tet-neu', this.neu[0], 1.8, this.neu[1], 50]);
    return L;
  }

  /* ---- con dê ---- */
  moDe(la) {
    const m = new THREE.Group(),
      than = this.mieng('de'),
      chan = CHAN.map(([x, z]) => {
        const c = this.mieng('dechan');
        c.position.set(x, HONG, z);
        m.add(c);
        return c;
      });
    m.add(than);
    m.scale.setScalar(CO_DE);
    this.g.scene.add(m);
    const [x, z] = this.g.nav.near(
      ...(la || !this.neu ? [this.oLa[0], this.oLa[1] + 0.9] : [this.neu[0] + 1.2, this.neu[1] + 0.8]),
    );
    this.de = {
      m,
      than,
      chan,
      x,
      z,
      a: 0.4,
      way: null,
      cho: 1.5,
      gam: 0,
      buoc: 0,
      chay: false,
      cui: 0,
      nhay: 0,
      dinh: null,
    };
  }
  /** Bị xua: nhảy dựng lên rồi chạy tới chỗ khác cách đó vài mét. */
  xua() {
    const d = this.de;
    if (!d) return;
    const { nav, bits, snd } = this.g;
    snd.be();
    d.gam = 0;
    d.nhay = 0.5;
    d.chay = true;
    bits.burst(d.x, 0.35, d.z, 18, ['#e8dabf', '#c9b48a', '#8cc05a'], { up: 2.2, out: 2, size: 0.05, life: 0.8, g: 5 });
    let t = null,
      xa = 0;
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * 6.283,
        r = 3 + Math.random() * 4,
        x = d.x + Math.cos(a) * r,
        z = d.z + Math.sin(a) * r;
      if (!nav.free(x, z) || Math.abs(x) > 8.6 || z < -5 || z > 9.4) continue;
      const q = this.monTet?.length ? Math.min(...this.monTet.map(([u, w]) => Math.hypot(u - x, w - z))) : r;
      if (q + r * 0.4 > xa) {
        xa = q + r * 0.4;
        t = [x, z];
      }
    }
    this.di(t ?? nav.near(d.x + 2, d.z + 1.5));
  }
  /** Đứng yên một chỗ trong lúc diễn cảnh. */
  dungYen(x, z) {
    const d = this.de;
    if (!d) return;
    [x, z] = this.g.nav.near(x, z);
    Object.assign(d, { x, z, way: null, chay: false, gam: 0, nhin: undefined, cho: 24, a: -0.5 });
    this.g.bits.burst(x, 0.3, z, 10, ['#e8dabf', '#c9b48a'], { up: 1.6, size: 0.05, life: 0.7 });
  }
  di(t) {
    const d = this.de;
    d.way = t ? this.g.nav.path(d.x, d.z, ...t) : null;
    d.cho = 1 + Math.random() * 3;
  }
  choMoi() {
    const { nav } = this.g,
      d = this.de;
    if (this.giuLa) return nav.near(this.oLa[0] + (Math.random() - 0.5) * 0.7, this.oLa[1] + 0.75);
    const L = this.monTet ?? [];
    if (L.length && Math.random() < 0.45) {
      const [x, z] = L[Math.floor(Math.random() * L.length)],
        a = Math.random() * 6.283;
      d.dinh = [x, z];
      return nav.near(x + Math.cos(a) * 0.95, z + Math.abs(Math.sin(a)) * 0.95);
    }
    d.dinh = null;
    const [cx, cz] = this.neu ?? [0, 2];
    return nav.near(clamp(cx + (Math.random() - 0.5) * 8, -8, 8), clamp(cz + (Math.random() - 0.5) * 6, -4.4, 9));
  }
  /** Đang gặm món Tết nào đó thì đáng để xua. */
  get dangGam() {
    const d = this.de;
    return !!d && d.gam > 0 && (this.giuLa || !!d.dinh);
  }
  buocDe(dt, night) {
    const d = this.de,
      { nav } = this.g;
    let di = 0;
    if (d.nhay > 0) d.nhay = Math.max(0, d.nhay - dt);
    if (d.way?.length) {
      const [tx, tz] = d.way[0],
        dx = tx - d.x,
        dz = tz - d.z,
        l = Math.hypot(dx, dz),
        v = d.chay ? 2.7 : 0.62;
      if (l < 0.08) {
        d.way.shift();
        if (!d.way.length) {
          d.way = null;
          const vuaChay = d.chay;
          d.chay = false;
          if (vuaChay) d.cho = 1.2;
          else if (this.giuLa || d.dinh || Math.random() < 0.5) {
            d.gam = 3 + Math.random() * 4;
            const g = this.giuLa ? this.oLa : d.dinh;
            if (g) d.nhin = Math.atan2(-(g[1] - d.z), g[0] - d.x);
          }
        }
      } else {
        const k = Math.min(l, v * dt);
        d.x += (dx / l) * k;
        d.z += (dz / l) * k;
        d.a += gocGan(Math.atan2(-dz, dx) - d.a) * Math.min(1, dt * (d.chay ? 9 : 4));
        di = v;
      }
    } else if (d.gam > 0) {
      d.gam -= dt;
      if (d.nhin !== undefined) d.a += gocGan(d.nhin - d.a) * Math.min(1, dt * 4);
      if (d.gam <= 0) {
        d.nhin = undefined;
        d.cho = 0.6;
      }
    } else if ((d.cho -= dt) < 0) {
      if (night > 0.82 && Math.random() < 0.7) d.cho = 6;
      else this.di(this.choMoi());
    }
    if (!nav.free(d.x, d.z) && !d.way) {
      [d.x, d.z] = nav.near(d.x, d.z);
    }
    d.buoc += di * dt * (d.chay ? 4.6 : 7.5);
    const bien = di ? (d.chay ? 0.85 : 0.42) : 0;
    d.bien = (d.bien ?? 0) + (bien - (d.bien ?? 0)) * Math.min(1, dt * 8);
    d.chan.forEach((c, i) => {
      c.rotation.z = Math.sin(d.buoc + (d.chay ? (i < 2 ? 0 : 2.4) : i === 0 || i === 3 ? 0 : Math.PI)) * d.bien;
    });
    const cui = d.gam > 0 ? 0.26 + Math.sin(d.gam * 7) * 0.05 : 0;
    d.cui += (cui - d.cui) * Math.min(1, dt * 5);
    d.than.rotation.z = -d.cui - (d.chay ? Math.sin(d.buoc) * 0.09 : 0);
    d.than.position.y = d.cui * 0.02 + (di ? Math.abs(Math.sin(d.buoc)) * (d.chay ? 0.07 : 0.018) : 0);
    d.m.position.set(d.x, groundY(d.x, d.z) + Math.sin((d.nhay / 0.5) * Math.PI) * 0.34, d.z);
    d.m.rotation.y = d.a;
  }

  /* ---- cá, bụi, phong bao ---- */
  tha(i) {
    const m = this.ca[i];
    if (!m || m.da || m.boi) return false;
    m.da = true;
    m.boi = { t: 0, x: m.position.x, z: m.position.z, y: m.position.y, a: m.rotation.y };
    this.g.snd.phep();
    return true;
  }
  boi(m, dt, clock) {
    const b = m.boi,
      { bits, snd } = this.g,
      sz = streamZ(b.x);
    b.t += dt;
    if (b.t < 0.75) {
      const k = b.t / 0.75;
      m.position.set(b.x, b.y + (-0.42 - b.y) * k + Math.sin(k * Math.PI) * 1.05, b.z + (sz - b.z) * k);
      m.rotation.set(0, b.a + (1.571 * 2 - b.a) * k, Math.sin(k * Math.PI) * 0.7 - k * 0.4);
      return;
    }
    if (!b.toe) {
      b.toe = true;
      snd.splash();
      bits.burst(b.x, 0, sz, 26, ['#bfe9f7', '#ffffff', '#7fd3f7'], {
        up: 2.6,
        out: 1.7,
        size: 0.045,
        life: 0.9,
        g: 6,
      });
      b.xa = 0;
    }
    b.xa += dt * (0.55 + Math.min(0.7, b.t * 0.12));
    const x = b.x - b.xa,
      z = streamZ(x) + Math.sin(clock * 2 + b.x) * 0.12;
    m.position.set(x, -0.36 + Math.sin(clock * 3.4 + b.x) * 0.025, z);
    m.rotation.set(0, Math.PI - Math.atan2(streamZ(x - 0.1) - streamZ(x), 0.1) + Math.sin(clock * 9) * 0.16, 0);
    if (Math.random() < dt * 5)
      bits.add(x + 0.25, -0.24, z, 0.3, 0.12, (Math.random() - 0.5) * 0.3, 0.028, 0.012, 0.028, '#ffffff', 0.8, 0.2);
    if (b.t > 9 || (x < -4.5 && b.t > 6)) {
      m.scale.multiplyScalar(Math.max(0, 1 - dt * 2.4));
      if (m.scale.x < 0.12) {
        m.visible = false;
        m.boi = null;
        this.g.scene.remove(m);
        if (this.ca.every((q) => q.da && !q.boi)) {
          this.ca = [];
          this.caXong = true;
        }
      }
    }
  }
  quet(i) {
    const m = this.bui[i];
    if (!m || m.quet) return false;
    m.quet = 0.0001;
    this.choi ??= cayChoi();
    this.g.scene.add(this.choi);
    this.choi.visible = true;
    this.choi.o = m.o;
    this.g.snd.la();
    return true;
  }
  /** Phong bao thứ i rời cây: bay lên rồi mở ra. */
  hai(i) {
    const m = this.bao[i];
    if (!m) return null;
    m.roi = 0.0001;
    return m.position;
  }

  update(dt, clock, night) {
    if (this.an) return;
    if (this.de?.m.visible) this.buocDe(dt, night);
    for (const m of this.ca) if (m.boi) this.boi(m, dt, clock);
    this.bao.forEach((b, i) => {
      if (b.roi) {
        b.roi += dt;
        const k = b.roi / 0.7;
        b.visible = k < 1;
        b.position.y += dt * 1.5;
        b.rotation.y += dt * 9;
        b.scale.setScalar(CO_BAO * (1 + k * 0.6));
        if (k >= 1) {
          b.roi = 0;
          b.scale.setScalar(CO_BAO);
          this.khoaBao = null;
        }
      } else if (!this.g.calm()) b.rotation.z = b.nghieng + Math.sin(clock * 1.9 + i * 1.7) * 0.1;
    });
    for (const m of this.bui)
      if (m.quet) {
        m.quet += dt;
        const k = Math.min(1, m.quet / 0.75),
          c = this.choi,
          [x, z] = m.o;
        m.scale.setScalar(Math.max(0.01, 1 - k));
        m.position.x = x + Math.sin(m.quet * 16) * 0.12;
        if (c?.o === m.o) {
          c.position.set(x + 0.18 + Math.sin(m.quet * 16) * 0.3, groundY(x, z) + 0.02, z + 0.18);
          c.rotation.z = Math.sin(m.quet * 16) * 0.36;
        }
        if (Math.random() < dt * 40)
          this.g.bits.add(
            x + (Math.random() - 0.5) * 0.5,
            0.15,
            z,
            (Math.random() - 0.3) * 2,
            0.8 + Math.random(),
            (Math.random() - 0.5) * 1.4,
            0.05,
            0.045,
            0.05,
            ['#cbb794', '#b09a76', '#e6d8b8'][Math.floor(Math.random() * 3)],
            0.8,
            1.6,
          );
        if (k >= 1) {
          m.quet = 0;
          m.visible = false;
          m.position.x = x;
          if (c?.o === m.o) c.visible = false;
        }
      }
    if (this.noi?.visible && this.soi) {
      const [x, z] = this.oNoi;
      if (Math.random() < dt * (this.to ? 22 : 7))
        this.g.bits.add(
          x + (Math.random() - 0.5) * 0.5,
          0.16,
          z + 0.28 + Math.random() * 0.14,
          (Math.random() - 0.5) * 0.2,
          0.7 + Math.random() * 0.6,
          0.05,
          0.05,
          0.075,
          0.05,
          ['#ffb02e', '#ff6a3c', '#ffd35a'][Math.floor(Math.random() * 3)],
          0.42,
          -0.6,
        );
    }
  }
}

/* ---- khối nhỏ dựng bằng mã ---- */
let baoG = null,
  laG = null;
const buiG = [],
  chat = () => (chat.m ??= mat());
function phongBao() {
  if (!baoG) {
    const k = new Kit();
    k.box(0.17, 0.25, 0.018, '#c8281e', { p: [0, 0, 0], ao: 0.12 });
    k.box(0.174, 0.055, 0.022, '#a31c16', { p: [0, 0.098, 0.001], ao: 0 });
    k.cyl(0.044, 0.044, 0.012, 14, '#f2bc2e', { p: [0, -0.01, 0.012], r: [Math.PI / 2, 0, 0], ao: 0, ink: false });
    k.cyl(0.004, 0.004, 0.2, 4, '#f2bc2e', { p: [0, 0.22, 0], ao: 0, ink: false });
    baoG = k;
  }
  return baoG.mesh(chat());
}
function chongLa() {
  if (!laG) {
    const k = new Kit(),
      M = ['#3f7d3a', '#4f9247', '#35692f', '#5da04f'];
    for (let i = 0; i < 9; i++)
      k.ball(0.34, M[i % 4], {
        d: 2,
        sm: true,
        p: [((i * 37) % 7) * 0.02 - 0.06, 0.05 + i * 0.032, ((i * 53) % 5) * 0.03 - 0.06],
        s: [1.25, 0.07, 0.6],
        r: [0, ((i * 1.1) % 0.7) - 0.35, 0],
        ao: 0.25,
      });
    k.box(0.07, 0.34, 0.5, '#d9c08a', { p: [0.02, 0.17, 0], ao: 0.1 });
    laG = k;
  }
  return laG.mesh(chat());
}
function dongBui(q) {
  const i = q % 3;
  if (!buiG[i]) {
    const k = new Kit(),
      M = ['#a8977a', '#bcab8c', '#93836a'];
    for (let n = 0; n < 7; n++) {
      const a = n * 0.9 + i,
        r = 0.08 + (n % 3) * 0.07;
      k.ball(0.11 + (n % 2) * 0.05, M[(n + i) % 3], {
        d: 2,
        sm: true,
        p: [Math.cos(a) * r, 0.04 + (n % 2) * 0.03, Math.sin(a) * r],
        s: [1.2, 0.55, 1],
        ao: 0.3,
      });
    }
    const P = [
      ['#b5652a', 0.16, 0.1],
      ['#c98a3a', -0.17, 0.06],
      ['#8a5a2c', 0.02, -0.19],
    ];
    P.forEach(([c, x, z], n) =>
      k.ball(0.075, c, { d: 1, p: [x, 0.14 - n * 0.02, z], s: [1.3, 0.16, 0.7], r: [0.2, n * 1.7 + i, 0.25], ao: 0 }),
    );
    if (i === 1) {
      k.cyl(0.04, 0.05, 0.13, 10, '#c9472c', { p: [-0.05, 0.17, 0.12], r: [0, 0.3, 1.2] });
    }
    buiG[i] = k;
  }
  const m = buiG[i].mesh(chat());
  m.rotation.y = q * 1.9;
  return m;
}
function cayChoi() {
  const k = new Kit();
  k.cyl(0.02, 0.024, 0.85, 7, '#8a5a34', { p: [0, 0.72, 0] });
  k.cone(0.15, 0.34, 9, '#d9b45a', { p: [0, 0.17, 0] });
  k.cyl(0.055, 0.06, 0.06, 9, '#c8281e', { p: [0, 0.32, 0] });
  return k.mesh(mat());
}
