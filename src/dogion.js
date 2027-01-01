// Đồ giỡn đóng ở nhà kho: chạm vào trong sân thì mỗi món làm một trò. Chỉ là hình và tiếng, không đụng tới bản lưu (đèn
// đổi màu nhớ màu tới khi tải lại trang).
// main.js gọi cham(o) lúc người chơi chạm vào một món, và update(dt) mỗi khung. Lúc không có trò nào thì update chỉ
// quay mấy cánh chong chóng.
import * as THREE from '../vendor/three.min.js';
import { ITEMS, center } from './rules.js';
import { XUONG } from './bepluat.js';
import { groundY, cells } from './dat.js';
import { SAC_DEN, mauQuang } from './vuon.js';

const M = new THREE.Matrix4(),
  P = new THREE.Vector3(),
  Q = new THREE.Quaternion(),
  Q2 = new THREE.Quaternion(),
  S = new THREE.Vector3(),
  E = new THREE.Euler(),
  TRUC_Z = new THREE.Vector3(0, 0, 1);
/** Mỗi trò kéo dài mấy giây. */
const DAI = { nhay: 1.5, gon: 0.6, phan: 0.5, doimau: 0.35, keu: 0.9, cuoi: 1.1, xoay: 0.4, phao: 0.45, bong: 0.6 };
const PHAN_HOA = ['#f29ab4', '#ffd35a', '#c58be6', '#fff1d6', '#ef6f7e'],
  GIAY = ['#ffd35a', '#ff6a7c', '#58b898', '#6aa6e4', '#c58be6', '#fff1d6'];
const CAU = {
  gx_ghe: ['Bee! Ngồi nhẹ thôi!', 'Ghế kêu: lại là cậu à?', 'Cót két, cót két, bee.'],
  gx_thu: ['Hộp thư cãi: thư này không phải của tôi!', 'Hộp thư bảo nó đang nghỉ trưa.', 'Hộp thư: dán tem chưa đấy?'],
  gx_bi: ['Quả bí cười khúc khích.', 'Bí ta nhột lắm!'],
};
const vien = (cao) => Math.abs(Math.sin(cao));

export class DoGion {
  constructor(g) {
    this.g = g;
    this.ds = [];
    this.lech = new Map();
    this.bong = [];
    this.lan = -1;
    this.cau = 0;
    this.gocQuay = new Map();
  }

  /** Chạm vào món o (một phần tử của S.do). Trả về false nếu món này không có trò. */
  cham(o) {
    const tro = o && XUONG[o.k]?.tro;
    if (!tro) return false;
    const { vuon, snd, bits, hint } = this.g,
      [x, z] = center(ITEMS[o.k], o),
      y = groundY(x, z),
      khoa = `${o.i},${o.j}`;
    if (this.ds.some((a) => a.khoa === khoa)) return true;
    const it = ITEMS[o.k],
      dinh =
        y + (o.k === 'gx_chim' ? 0.8 : o.k === 'gx_den' || o.k === 'gx_chong' ? 1.35 : o.k === 'gx_gach' ? 0.15 : 0.9);
    const moi = (q, tre = 0, loai = tro) => {
      const [a, b] = center(ITEMS[q.k], q),
        P = this.phan(q, a, b);
      if (P.length) this.ds.push({ khoa: `${q.i},${q.j}`, tro: loai, t: -tre, P, x: a, z: b });
    };
    this.lan = vuon.lan;
    if (tro === 'gon') {
      for (const [q, buoc] of this.day(o)) moi(q, buoc * 0.11);
      snd.pop();
      snd.tick();
      bits.burst(x, y + 0.5, z, 10, ['#fff6cf', '#ffffff', ITEMS[o.k].mau], { up: 1.8, size: 0.035, g: 2 });
      return true;
    }
    if (tro === 'xoay') {
      this.lech.set(khoa, { x, z, v: 26 });
      snd.phep();
      bits.burst(x, dinh, z + 0.1, 16, GIAY, { up: 1.4, out: 1.6, size: 0.035, g: 2 });
    } else if (tro === 'nhay') {
      moi(o);
      snd.nay();
      bits.burst(x, y + 0.15, z, 8, ['#d9c08a', '#8cc05a'], { up: 1.2, out: 1.4, size: 0.035 });
    } else if (tro === 'phan') {
      moi(o);
      snd.seed();
      for (let i = 0; i < 3; i++)
        bits.burst(x, y + 0.7 + i * 0.12, z, 24, PHAN_HOA, { up: 2.2, out: 1.2, size: 0.032, life: 1.6, g: 2.2 });
    } else if (tro === 'doimau') {
      const n = ((vuon.denMau.get(khoa) ?? 0) + 1) % SAC_DEN.length;
      vuon.denMau.set(khoa, n);
      vuon.toMau();
      moi(o);
      snd.tick();
      snd.pop();
      bits.burst(x, dinh, z, 22, [`#${mauQuang(o.k, SAC_DEN[n]).getHexString(THREE.SRGBColorSpace)}`, '#fff6cf'], {
        up: 1.6,
        out: 1.4,
        size: 0.04,
        g: 2.5,
      });
    } else if (tro === 'keu') {
      moi(o);
      if (o.k === 'gx_ghe') snd.be();
      else snd.meo();
      hint(this.loi(o.k), 2.4);
      bits.burst(x, y + 1.0, z, 8, ['#fff1d6', '#ffe27a'], { up: 1.8, size: 0.035, g: 3 });
    } else if (tro === 'cuoi') {
      moi(o);
      snd.nay();
      snd.pop();
      hint(this.loi(o.k), 2.4);
      this.hen = { t: 0.55, x, y: y + 0.8, z };
    } else if (tro === 'phao') {
      moi(o);
      snd.pop();
      snd.big();
      for (let i = 0; i < 2; i++)
        bits.burst(x + (i ? 0.3 : -0.3) * (it.w > 1 ? 1 : 0), y + 0.9, z, 45, GIAY, {
          up: 4.6,
          out: 2,
          size: 0.05,
          life: 1.6,
          g: 4.5,
        });
    } else if (tro === 'bong') {
      moi(o);
      snd.splash();
      for (let i = 0; i < 18; i++)
        this.bong.push({
          t: -i * 0.09,
          x: x + (Math.random() - 0.5) * 0.45,
          y: dinh,
          z: z + (Math.random() - 0.5) * 0.45,
          s: 0.05 + Math.random() * 0.085,
          f: Math.random() * 6,
          v: 0.45 + Math.random() * 0.4,
          doi: 2 + Math.random() * 1.2,
        });
    }
    return true;
  }
  loi(k) {
    const L = CAU[k];
    return L ? L[this.cau++ % L.length] : ITEMS[k].vi;
  }

  /** Dãy cùng loại nằm kề nhau tính từ o: [món, cách mấy bước]. */
  day(o) {
    const O = (q) => new Set(cells(ITEMS[q.k], q).map(([i, j]) => `${i},${j}`)),
      ds = this.g.S.do.filter((q) => q.k === o.k),
      ra = [[o, 0]],
      xong = new Set([o]);
    for (let h = 0; h < ra.length; h++) {
      const [a, buoc] = ra[h],
        ke = cells(ITEMS[a.k], a);
      for (const b of ds) {
        if (xong.has(b)) continue;
        const s = O(b);
        if (
          ke.some(([i, j]) =>
            [
              [1, 0],
              [-1, 0],
              [0, 1],
              [0, -1],
            ].some(([u, v]) => s.has(`${i + u},${j + v}`)),
          )
        ) {
          xong.add(b);
          ra.push([b, buoc + 1]);
        }
      }
    }
    return ra;
  }
  /** Các bản vẽ đang dựng nên món q trong sân: nhớ chỗ đứng gốc để lắc xong trả về y nguyên. */
  phan(q, x, z) {
    const { vuon } = this.g,
      L = [];
    for (const b of vuon.bits(q.k, x, z, q.r ?? 0, Math.abs(q.i * 7 + q.j * 3))) {
      const im = vuon.im[b[0]];
      if (!im || b[0].endsWith(':chongchongc')) continue;
      for (let i = 0; i < im.list[0].count; i++) {
        im.list[0].getMatrixAt(i, M);
        const e = M.elements;
        if (Math.hypot(e[12] - b[1], e[13] - b[2], e[14] - b[3]) < 0.02) {
          L.push({ list: im.list, i, goc: M.clone() });
          break;
        }
      }
    }
    return L;
  }

  /** Dời một món khỏi chỗ gốc: nhấc (dy), lệch ngang (dx), nghiêng (nz), bè ra hay vươn lên (sy). */
  dat(a, dx = 0, dy = 0, nz = 0, sy = 1) {
    for (const p of a.P) {
      p.goc.decompose(P, Q, S);
      P.x += dx;
      P.y += dy;
      Q.premultiply(Q2.setFromAxisAngle(TRUC_Z, nz));
      const ngang = 1 / Math.sqrt(sy);
      S.x *= ngang;
      S.z *= ngang;
      S.y *= sy;
      M.compose(P, Q, S);
      for (const m of p.list) {
        m.setMatrixAt(p.i, M);
        m.instanceMatrix.needsUpdate = true;
      }
    }
  }
  buoc(a) {
    const u = Math.min(1, a.t / DAI[a.tro]),
      tat = 1 - u;
    if (a.tro === 'nhay') {
      const h = vien(u * Math.PI * 3);
      this.dat(
        a,
        0,
        h * 0.42 * (0.45 + tat * 0.55),
        Math.sin(u * Math.PI * 6) * 0.11 * tat,
        1 + (h - 0.45) * 0.2 * tat,
      );
    } else if (a.tro === 'gon') {
      const h = Math.sin(u * Math.PI);
      this.dat(a, 0, h * 0.22, 0, 1 + h * 0.18);
    } else if (a.tro === 'keu')
      this.dat(
        a,
        Math.sin(a.t * 46) * 0.035 * tat,
        0,
        Math.sin(a.t * 37) * 0.09 * tat,
        1 + Math.abs(Math.sin(a.t * 12)) * 0.08 * tat,
      );
    else if (a.tro === 'cuoi')
      this.dat(
        a,
        Math.sin(a.t * 52) * 0.04 * tat,
        vien(a.t * 11) * 0.08 * tat,
        Math.sin(a.t * 30) * 0.08 * tat,
        1 + Math.sin(a.t * 22) * 0.09 * tat,
      );
    else if (a.tro === 'phao') {
      const h = Math.sin(u * Math.PI);
      this.dat(a, 0, h * 0.14, 0, 1 + h * 0.14);
    } else {
      const h = Math.sin(u * Math.PI);
      this.dat(a, 0, 0, Math.sin(u * Math.PI * 4) * 0.05 * tat, 1 + h * 0.1);
    }
    return u >= 1;
  }

  update(dt) {
    const { vuon } = this.g;
    if (this.lan !== vuon.lan) {
      this.lan = vuon.lan;
      this.ds.length = 0;
    } // sân vừa bày lại: mọi thứ đã về chỗ
    for (let i = this.ds.length - 1; i >= 0; i--) {
      const a = this.ds[i];
      a.t += dt;
      if (a.t < 0) continue;
      if (this.buoc(a)) {
        this.dat(a);
        this.ds.splice(i, 1);
      }
    }
    if (this.hen && (this.hen.t -= dt) <= 0) {
      const { x, y, z } = this.hen;
      this.hen = null;
      this.g.snd.phep();
      this.g.bits.burst(x, y, z, 30, ['#ffd35a', '#fff6cf', '#ffc23c'], {
        up: 3,
        out: 2,
        size: 0.06,
        life: 1.3,
        g: 3.5,
      });
    }
    this.quay(dt);
    if (this.bong.length || this.cauBong?.visible) this.thoiBong(dt);
  }
  /** Cánh chong chóng sơn lại quay đều, lúc bị chạm thì quay tít rồi chậm dần. */
  quay(dt) {
    const L = this.g.vuon.quat;
    if (!L?.length) return;
    for (const [ten, i, x, y, z, a] of L) {
      const k = ten + i,
        them = [...this.lech.values()].find(
          (q) => Math.hypot(q.x + Math.sin(a) * 0.1 - x, q.z + Math.cos(a) * 0.1 - z) < 0.05,
        );
      let g = this.gocQuay.get(k) ?? 0;
      g += dt * (2.1 + (i % 3) * 0.5 + (them?.v ?? 0));
      this.gocQuay.set(k, g);
      M.compose(P.set(x, y, z), Q.setFromEuler(E.set(0, a, -g, 'YXZ')), S.setScalar(1));
      for (const m of this.g.vuon.im[ten]?.list ?? []) {
        m.setMatrixAt(i, M);
        m.instanceMatrix.needsUpdate = true;
      }
    }
    for (const [k, q] of this.lech) if ((q.v *= Math.exp(-dt * 0.9)) < 0.2) this.lech.delete(k);
  }
  /** Bong bóng xà phòng: viền óng ánh, lòng trong, bay lên lắc lư rồi vỡ. */
  thoiBong(dt) {
    if (!this.cauBong) {
      const m = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        vertexShader:
          'varying vec3 vN, vV; void main() { vec4 p = modelViewMatrix * instanceMatrix * vec4(position, 1.); vN = normalize(mat3(modelViewMatrix * instanceMatrix) * normal); vV = -p.xyz; gl_Position = projectionMatrix * p; }',
        fragmentShader:
          'varying vec3 vN, vV; void main() { vec3 n = normalize(vN); float f = pow(1. - abs(dot(n, normalize(vV))), 1.6), s = pow(max(0., dot(n, normalize(vec3(-.5, .6, .6)))), 24.); vec3 c = mix(vec3(.55,.82,1.), vec3(1.,.66,.92), .5 + .5*sin(n.x*4. + n.y*3.)); gl_FragColor = vec4(mix(c, vec3(1.), s), clamp(.12 + f*.85 + s, 0., 1.));\n#include <colorspace_fragment>\n}',
      });
      this.cauBong = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 14, 10), m, 60);
      this.cauBong.frustumCulled = false;
      this.cauBong.renderOrder = 4;
      this.g.vuon.scene.add(this.cauBong);
    }
    let n = 0;
    for (let i = this.bong.length - 1; i >= 0; i--) {
      const b = this.bong[i];
      b.t += dt;
      if (b.t > b.doi) {
        this.bong.splice(i, 1);
        this.g.bits.burst(b.x, b.y, b.z, 3, ['#dff4ff', '#ffffff'], {
          up: 0.5,
          out: 0.8,
          size: 0.015,
          life: 0.3,
          g: 1,
        });
        continue;
      }
      if (b.t < 0 || n >= 60) continue;
      b.y += b.v * dt;
      b.x += Math.sin(b.t * 2.6 + b.f) * 0.22 * dt;
      const s = b.s * Math.min(1, 0.3 + b.t * 2.5);
      this.cauBong.setMatrixAt(n++, M.compose(P.set(b.x, b.y, b.z), Q.identity(), S.setScalar(s)));
    }
    this.cauBong.count = n;
    this.cauBong.visible = n > 0;
    this.cauBong.instanceMatrix.needsUpdate = true;
  }
}
