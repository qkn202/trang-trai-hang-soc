// Cảnh của phần chơi dài hạn: bốn khu đất hoang và lúc phát quang, đàn cừu, que đan, món lớn đang xây và phần quay của
// chúng, xe hàng cuối tuần.
import * as THREE from '../vendor/three.min.js';
import { K, Kit, laOf, rng, clamp, lerp, ease } from './kit.js';
import { clump, tuft, daReu } from './foliage.js';
import { bakedMat, gan } from './baked.js';
import { PHAN } from './vuon.js';
import { GUONG, KHU, aoD, cells, center, groundY, khung, streamZ, C, Z0 } from './dat.js';
import { ITEMS, bacLon, canPut, coGuong, coKhu } from './rules.js';
import { DAT_MO, LON, capMo, coXe, doanLon, moRong, tuBo } from './cap.js';

const M = new THREE.Matrix4(),
  P = new THREE.Vector3(),
  Q = new THREE.Quaternion(),
  S = new THREE.Vector3(),
  E = new THREE.Euler(),
  UP = new THREE.Vector3(0, 1, 0);
/** Biển ghi tên khu dựng ở mép trong, chỗ máy quay thấy ngay. */
export const BIEN = { ao: [10.0, 4.6], doi: [-10.0, 3.6], sau: [-10.0, -9.2], rung: [10.1, -8.3] };
/** Khối cao tới đâu, để khối đang xây hiện dần từ dưới lên. */
const CACH_CUU = 1.02; // hai con cừu đứng cách nhau ít nhất chừng này
const CAO = { coixay: [2.9, 4.2, 4.7], guong: [0.9, 1.6, 2.6], nhakinh: [2.7, 2.9, 3.8], sanbong: [2.1, 1.8, 3.9] };
/** Chỗ dựng giàn giáo quanh tâm món: [x, z, góc]. */
const GIAN = {
  coixay: [
    [1.05, 1.0, 0.2],
    [-1.35, 0.7, 1.2],
  ],
  guong: [[-0.2, 1.15, 0]],
  nhakinh: [
    [-0.9, 1.45, 0],
    [1.1, 1.4, 0],
  ],
  sanbong: [
    [-1.2, 1.9, 0],
    [1.7, -1.2, 0],
  ],
};

/** Dây cờ của các lần tu bổ: bốn lần đầu mỗi lần thêm một cạnh, từ lần thứ năm từng dây đổi sang cờ vàng kim. */
const MAU_CO = ['#c8402f', '#f6bd3e', '#3f74c4', '#3f9660'],
  VANG_CO = ['#ffd95e', '#eeb036'],
  CANH = [
    [-1, 1, 1, 1],
    [1, 1, 1, -1],
    [-1, -1, -1, 1],
    [1, -1, -1, -1],
  ];

/** Bãi cừu có máng cỏ ở góc: gần máng thì chỉ được đứng tới đây, đầu vừa thò vào máng chứ mình không lún vào. */
const mangZ = (b, x = b.x + 1) => (b.w < 1.5 ? 1e9 : b.z + 0.2 + clamp((b.x + 0.55 - x) / 0.5) * 0.9);

export class DatMoi {
  /** g: scene, vuon, bits (hạt bay), base (chất liệu cọ vẽ), gon (ba vòng gôn cũ), snd. */
  constructor(g) {
    this.g = g;
    this.t = 0;
    this.don = null;
    this.cuu = [];
    this.xe = null;
    this.khoa = '';
    const scene = g.scene,
      r = rng(77),
      bui = [0, 1].map((i) => {
        const k = new Kit(),
          lf = new Kit();
        clump(k, lf, r, [0, 0.42, 0], 0.56, K.LEAF, {
          L: 0.2,
          W: 0.072,
          dense: 1.25,
          core: 0.36,
          hoa: i ? '#e9e2d0' : null,
        });
        clump(k, lf, r, [0.42, 0.28, 0.16], 0.36, K.LEAF, { L: 0.18, W: 0.066, dense: 1.3, core: 0.34 });
        return [k, lf];
      });
    const lau = new Kit();
    for (let i = 0; i < 6; i++)
      tuft(lau, r, (r() - 0.5) * 0.7, 0, (r() - 0.5) * 0.5, {
        h: 0.56 + r() * 0.3,
        blades: 7,
        w: 0.027,
        mau: i % 3 ? [0.62, 0.84, 0.46] : [1.02, 0.96, 0.52],
      });
    const da = new Kit();
    daReu(da, r, 0, 0.14, 0, 0.36, true);
    daReu(da, r, 0.4, 0.08, 0.16, 0.2, false);
    const nam = new Kit();
    for (const [x, z, s] of [
      [0, 0, 1],
      [0.24, 0.1, 0.7],
      [-0.17, 0.16, 0.55],
    ]) {
      nam.cyl(0.05 * s, 0.075 * s, 0.24 * s, 8, '#f3e6cb', { p: [x, 0.12 * s, z] });
      nam.ball(0.16 * s, '#c8402e', { d: 1, sm: true, p: [x, 0.25 * s, z], s: [1, 0.62, 1], ao: 0.3 });
      for (let i = 0; i < 6; i++) {
        const a = i * 1.05;
        nam.ball(0.022 * s, '#fff4e0', {
          d: 0,
          p: [x + Math.cos(a) * 0.1 * s, (0.25 + (i % 2) * 0.05) * s, z + Math.sin(a) * 0.1 * s],
          ao: 0,
          ink: false,
        });
      }
    }
    const go = new Kit();
    go.cyl(0.19, 0.22, 1.5, 12, '#7a5a3c', { p: [0, 0.18, 0], r: [0, 0.3, Math.PI / 2], jit: 0.08, ao: 0.4 });
    go.cyl(0.16, 0.16, 0.02, 12, '#d9b483', { p: [0.73, 0.18, -0.22], r: [0, 0.3, Math.PI / 2], ao: 0 });
    for (let i = 0; i < 5; i++)
      go.ball(0.08, '#6f9a48', { d: 1, p: [-0.5 + i * 0.25, 0.36, 0.13 - i * 0.07], s: [1.4, 0.4, 1], ink: false });
    /* mỗi loại một lượt vẽ cho cả bốn khu */
    this.hoang = {};
    const them = (ten, kit, vien, bong) => {
      const m = (this.hoang[ten] ??= { mesh: [], o: [] }),
        q = new THREE.InstancedMesh(kit.geometry(), ten[0] === 'b' && !bong ? laOf() : g.base, 120);
      q.castShadow = bong;
      q.receiveShadow = true;
      q.frustumCulled = false;
      q.count = 0;
      scene.add(q);
      m.mesh.push(q);
    };
    bui.forEach(([k, lf], i) => {
      them(`bui${i}`, k, 0, true);
      them(`bui${i}`, lf, 0, false);
    });
    them('lau', lau, 0, false);
    them('da', da, 0, true);
    them('nam', nam, 0, true);
    them('go', go, 0, true);
    for (const k of Object.keys(KHU)) this.trongHoang(k, r);
    /* búa bay của thợ Hẻm Xéo: phép giữ, tự go */
    const b = new Kit();
    b.cyl(0.03, 0.036, 0.52, 8, '#b98a55', { p: [0, 0, 0] });
    b.box(0.13, 0.13, 0.3, '#5b6470', { p: [0, 0.27, 0.02] });
    b.box(0.15, 0.15, 0.05, '#7d8794', { p: [0, 0.27, 0.17] });
    this.bua = new THREE.InstancedMesh(b.geometry(), g.base, 4);
    this.bua.castShadow = true;
    this.bua.frustumCulled = false;
    this.bua.count = 0;
    scene.add(this.bua);
    this.cat = new THREE.Plane(new THREE.Vector3(0, -1, 0), 1);
    this.lon = {};
    this.nhom = new THREE.Group();
    scene.add(this.nhom);
    this.dangXay = new THREE.Group();
    scene.add(this.dangXay);
    this.kinh = this.dungKinh();
    this.nuoc = this.dungNuoc();
  }

  /** Rải cây dại trong khu k, chừa suối, ao và chỗ dựng biển. */
  trongHoang(k, r) {
    const [x0, x1, z0, z1] = khung(k),
      [bx, bz] = BIEN[k],
      dat = (ten, n, s0, s1) => {
        for (let i = 0, thu = 0; i < n && thu < n * 6; thu++) {
          const x = lerp(x0 + 0.35, x1 + 0.5, r()),
            z = lerp(z0 + 0.3, z1 - 0.2, r());
          if (
            Math.abs(z - streamZ(x)) < 1.7 ||
            aoD(x, z) < 0.6 ||
            (ten[0] === 'b' && this.g.vuon.cayXa.some(([a, b]) => Math.hypot(a - x, b - z) < 1.7)) ||
            (Math.abs(x - bx) < 0.9 && z > bz - 0.7 && z < bz + 1.5)
          )
            continue;
          this.hoang[ten].o.push({
            k,
            x,
            z,
            y: groundY(x, z),
            a: r() * 6.3,
            s: lerp(s0, s1, r()),
            tre: r() * 0.9 + Math.abs(x - bx) * 0.12,
          });
          i++;
        }
      },
      S0 = ((x1 - x0) * (z1 - z0)) / 85;
    dat('bui0', Math.round(12 * S0), 0.7, 1.35);
    dat('bui1', Math.round(7 * S0), 0.6, 1.1);
    dat('lau', Math.round((k === 'doi' ? 34 : 20) * S0), 0.8, 1.4);
    dat('da', Math.round((k === 'sau' ? 14 : 6) * S0), 0.7, 1.5);
    dat('go', k === 'rung' ? 3 : 1, 0.8, 1.2);
    if (k === 'rung') dat('nam', 9, 0.9, 1.7);
  }

  /** Vách và mái kính của nhà kính: tấm trong suốt đặt sát khung gỗ, thêm vài vệt nắng chéo. */
  dungKinh() {
    const W = 1.84,
      D = 1.08,
      y0 = 0.44,
      y1 = 1.5,
      y2 = 2.32,
      pos = [],
      uv = [],
      quad = (a, b, c, d) => {
        for (const [p, u] of [
          [a, [0, 0]],
          [b, [1, 0]],
          [c, [1, 1]],
          [a, [0, 0]],
          [c, [1, 1]],
          [d, [0, 1]],
        ]) {
          pos.push(...p);
          uv.push(...u);
        }
      };
    quad([-W, y0, D], [W, y0, D], [W, y1, D], [-W, y1, D]);
    quad([W, y0, D], [W, y0, -D], [W, y1, -D], [W, y1, D]);
    quad([-W, y0, -D], [-W, y0, D], [-W, y1, D], [-W, y1, -D]);
    /* mái cong như thùng, hai đầu khum về ngọn: mỗi điểm chân mái kéo cong lên điểm neo trên nóc */
    const xn = 1.08,
      chan = [
        [-xn, D, -xn],
        [xn, D, xn],
      ];
    for (let i = 1; i <= 8; i++) {
      const a = Math.PI / 2 - (i / 8) * Math.PI,
        m = Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a)));
      chan.push([xn + (0.76 * Math.cos(a)) / m, (D * Math.sin(a)) / m, xn]);
    }
    for (let i = 1; i <= 4; i++) {
      const a = Math.PI / 2 - (i / 8) * Math.PI,
        m = Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a)));
      chan.unshift([-xn - (0.76 * Math.cos(a)) / m, (D * Math.sin(a)) / m, -xn]);
    }
    const diem = ([bx, bz, ax], t) => {
      const f = Math.max(0, Math.cos((t * Math.PI) / 2)) ** 0.8;
      return [ax + (bx - ax) * f, y1 + (y2 - y1) * Math.sin((t * Math.PI) / 2) ** 0.92, bz * f];
    };
    for (let i = 1; i < chan.length; i++)
      for (let j = 0; j < 7; j++) {
        const a = chan[i - 1],
          b = chan[i],
          u0 = j / 7,
          u1 = (j + 1) / 7;
        for (const [c, t, u] of [
          [a, u0, 0],
          [b, u0, 1],
          [b, u1, 1],
          [a, u0, 0],
          [b, u1, 1],
          [a, u1, 0],
        ]) {
          pos.push(...diem(c, t));
          uv.push(u, 0.5 + t / 2);
        }
      }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    const m = new THREE.Mesh(
      g,
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        uniforms: { uNight: { value: 0 }, uAm: { value: 0 } },
        vertexShader:
          'varying vec2 vUv; varying vec3 vP; void main() { vUv = uv; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
        fragmentShader:
          'varying vec2 vUv; varying vec3 vP; uniform float uNight, uAm; void main() { float t = fract((vP.x*.9 + vP.y*1.3 - vP.z*.6)*.62), v = smoothstep(.08,.1,t)*(1.-smoothstep(.2,.22,t)) + smoothstep(.27,.28,t)*(1.-smoothstep(.31,.32,t))*.7; vec3 c = mix(vec3(.74,.93,.92), vec3(1.,.78,.42), uNight*uAm); float a = mix(.15, .22, uNight*uAm) + v*.24*(1.-uNight*.8) + pow(vUv.y,3.)*.06; gl_FragColor = vec4(c + v*.25, a); }',
      }),
    );
    m.renderOrder = 3;
    m.visible = false;
    this.g.scene.add(m);
    return m;
  }
  /** Dòng nước chảy trong máng guồng ra bể đá. */
  dungNuoc() {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(0.17, 1, 1, 1),
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { t: { value: 0 } },
        vertexShader:
          'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
        fragmentShader:
          'varying vec2 vUv; uniform float t; void main() { float a = sin(vUv.y*34. + t*9. + sin(vUv.x*9.)*1.2)*.5+.5; gl_FragColor = vec4(mix(vec3(.3,.66,.72), vec3(.86,.97,.98), a*a*.75), .82); }',
      }),
    );
    m.visible = false;
    m.renderOrder = 1;
    return m;
  }

  /** Lấy một phần đã nướng làm vật riêng (không gộp lượt vẽ). */
  phan(k, m) {
    const q = new THREE.Mesh(this.g.vuon.parts[k][0][0], m ?? this.g.vuon.parts[k][0][1]);
    q.castShadow = q.receiveShadow = true;
    return gan(q);
  }
  co(k) {
    return !!this.g.vuon.parts[k];
  }

  /** Khớp mọi thứ với trạng thái. giau: món đang cầm trên tay lúc xây. */
  dat(s, giau) {
    this.s = s;
    const mo = moRong(s),
      vuon = this.g.vuon;
    this.veHoang();
    if (this.co('biendat') && !this.bien) {
      this.bien = {};
      for (const k in BIEN) {
        const m = (this.bien[k] = this.phan('biendat')),
          [x, z] = BIEN[k];
        m.position.set(x, groundY(x, z), z);
        m.rotation.y = x > 0 ? -0.25 : 0.5;
        this.g.scene.add(m);
      }
    }
    if (this.bien) for (const k in BIEN) this.bien[k].visible = mo && !coKhu(s, k);
    const gx = coKhu(s, 'sau') ? -17.4 : -11.6;
    this.g.gon.position.set(gx, groundY(gx, -7.6), -7.6);
    /* đàn cừu: hai con đứng nhờ ngoài đồi hoang khi sắp mở, bốn con khi đã có bãi */
    const bai = s.do.findIndex((o) => o.k === 'chuongcuu'),
      an = giau?.do === bai && bai >= 0;
    if (this.co('cuu')) {
      const n = bai >= 0 ? 4 : mo && capMo(s) >= DAT_MO.doi.cap - 4 ? 2 : 0;
      const [cx, cz] = bai >= 0 ? center(ITEMS.chuongcuu, s.do[bai]) : [-11.3, 4.6];
      this.baiCuu =
        bai >= 0 ? { x: cx, z: cz + 0.42, w: 1.62, d: 0.92, an } : { x: cx, z: cz, w: 1.1, d: 0.9, an: false };
      this.demCuu(n);
    }
    const que = s.do.findIndex((o) => o.k === 'que');
    this.que = que >= 0 && giau?.do !== que ? center(ITEMS.que, s.do[que]) : null;
    if (this.co('quek') && !this.kim) {
      this.kim = this.phan('quek');
      this.g.scene.add(this.kim);
    }
    /* món lớn: phần quay, kính, khối đang xây */
    for (const k of ['coixay', 'nhakinh', 'sanbong']) {
      const i = s.do.findIndex((o) => o.k === k);
      this.lon[k] = i >= 0 && giau?.do !== i ? center(ITEMS[k], s.do[i]) : null;
    }
    const bc = bacLon(s, 'coixay'),
      bg = bacLon(s, 'guong'),
      bk = bacLon(s, 'nhakinh');
    if (this.co('coixayc') && !this.canh) {
      this.canh = this.phan('coixayc');
      this.canh.matrixAutoUpdate = false;
      this.g.scene.add(this.canh);
    }
    if (this.canh) this.canh.visible = bc >= 2 && !!this.lon.coixay;
    if (this.co('guong') && !this.nhomGuong) {
      const n = (this.nhomGuong = new THREE.Group()),
        x = GUONG.x;
      n.position.set(x, 0, streamZ(x));
      n.rotation.y = -Math.atan(0.24 * Math.cos(x * 0.32) + 0.1);
      this.g.scene.add(n);
      this.guong = ['guong', 'guong2', 'guong3'].map((k) => {
        const m = this.phan(k);
        n.add(m);
        return m;
      });
      this.banh = this.phan('guongb');
      this.banh.position.set(0, 0.62, 0);
      n.add(this.banh);
      this.nuoc.rotation.x = -Math.PI / 2;
      n.add(this.nuoc);
    }
    if (this.nhomGuong) {
      this.guong.forEach((m, i) => {
        m.visible = bg > i;
      });
      this.banh.visible = bg > 0;
      this.nuoc.visible = bg > 1;
    }
    this.kinh.visible = bk > 0 && !!this.lon.nhakinh;
    if (this.kinh.visible) {
      const [x, z] = this.lon.nhakinh;
      this.kinh.position.set(x, groundY(x, z), z);
      this.kinh.material.uniforms.uAm.value = bk > 1 ? 1 : 0;
    }
    this.dungXay(s, giau);
    this.treoCo(s);
    /* chong chóng của khay Xây */
    this.chong = s.do
      .filter((o, i) => o.k === 'chongchong' && giau?.do !== i)
      .map((o) => [...center(ITEMS.chongchong, o), o.r ?? 0]);
    if (this.co('chongchongc') && !this.chongIm) {
      const [[geo, m]] = vuon.parts.chongchongc;
      this.chongIm = new THREE.InstancedMesh(geo, m, 24);
      this.chongIm.castShadow = true;
      this.chongIm.frustumCulled = false;
      this.g.scene.add(gan(this.chongIm));
    }
    if (this.chongIm) this.chongIm.count = Math.min(24, this.chong.length);
    /* tượng mìn pha lê: vỏ lấp lánh cầu vồng + sao 4 cánh bay quanh */
    this.minPhaLe = s.do
      .filter((o, i) => o.k === 'minphale' && giau?.do !== i)
      .map((o) => [...center(ITEMS.minphale, o), o.r ?? 0]);
    if (this.minPhaLe.length && !this.minShell) this.dungMinFx();
    if (this.minShell) {
      const n = Math.min(8, this.minPhaLe.length);
      this.minShell.count = n;
      this.minShell.visible = n > 0;
      this.minHalo.count = n;
      this.minHalo.visible = n > 0;
      for (let i = 0; i < n; i++) {
        const [x, z] = this.minPhaLe[i];
        M.compose(P.set(x, groundY(x, z) + 2.76, z), Q.identity(), S.setScalar(1.0));
        this.minShell.setMatrixAt(i, M);
        M.compose(P.set(x, groundY(x, z) + 2.76, z), Q.identity(), S.setScalar(5.0));
        this.minHalo.setMatrixAt(i, M);
      }
      this.minShell.instanceMatrix.needsUpdate = true;
      this.minHalo.instanceMatrix.needsUpdate = true;
      this.minStars.count = n * 16;
      this.minStars.visible = n > 0;
    }
    this.datXe(s);
  }

  veHoang() {
    for (const h of Object.values(this.hoang)) {
      let n = 0;
      for (const o of h.o) {
        const mo = coKhu(this.s, o.k),
          don = this.don?.k === o.k;
        if (
          (mo && !don) ||
          (coGuong(this.s) && Math.abs(o.x - GUONG.x) < 2.9 && Math.abs(o.z - streamZ(GUONG.x) - 1) < 2.9)
        )
          continue;
        const q = don ? 1 - ease.out(clamp((this.don.t - o.tre) / 0.45)) : 1;
        if (q <= 0.01) continue;
        M.compose(
          P.set(o.x, o.y - (1 - q) * 0.2, o.z),
          Q.setFromAxisAngle(UP, h === this.hoang.bui0 || h === this.hoang.bui1 || h === this.hoang.lau ? 0 : o.a),
          S.set(o.s * (0.6 + q * 0.4) * (q > 0.99 ? 1 : 1 + Math.sin(q * 20) * 0.05), o.s * q, o.s * (0.6 + q * 0.4)),
        );
        for (const m of h.mesh) if (n < 120) m.setMatrixAt(n, M);
        n++;
      }
      for (const m of h.mesh) {
        m.count = Math.min(120, n);
        m.visible = n > 0;
        m.instanceMatrix.needsUpdate = true;
      }
    }
  }
  /** Phát quang khu k: bụi rậm rạp xuống lần lượt từ phía biển đất ra. */
  phatQuang(k) {
    this.don = { k, t: 0 };
    this.veHoang();
  }

  demCuu(n) {
    while (this.cuu.length < n) {
      const i = this.cuu.length,
        b = this.baiCuu;
      this.cuu.push({
        x: b.x + ((i % 2) * 2 - 1) * b.w * 0.55,
        z: b.z + (i < 2 ? -0.35 : 0.5) * b.d,
        a: i % 2 ? 2.7 : 0.2,
        co: [0.86, 1, 1.08, 0.94][i % 4],
        dich: null,
        cho: 1 + i * 1.3,
        buoc: 0,
        gam: 0,
      });
    }
    this.cuu.length = n;
    if (!this.cuuIm) {
      this.cuuIm = ['cuu', 'cuu0'].map((k, j) => {
        const [[geo, m]] = this.g.vuon.parts[k],
          q = new THREE.InstancedMesh(geo, m, 4);
        q.castShadow = q.receiveShadow = true;
        q.frustumCulled = false;
        if (!j) {
          const nen = new THREE.Color('#fff3dc'),
            c = new THREE.Color();
          ['#fff3dc', '#fffaf0', '#d9d2c8', '#e6cfa8'].forEach((s, i) => {
            c.set(s);
            c.setRGB(c.r / nen.r, c.g / nen.g, c.b / nen.b);
            q.setColorAt(i, c);
          });
          q.instanceColor.needsUpdate = true;
          m.needsUpdate = true;
        }
        this.g.scene.add(gan(q));
        return q;
      });
    }
    for (const c of this.cuu) {
      const b = this.baiCuu;
      if (Math.abs(c.x - b.x) > b.w + 0.3 || Math.abs(c.z - b.z) > b.d + 0.3) {
        c.x = b.x + (Math.random() * 2 - 1) * b.w;
        c.z = b.z + (Math.random() * 2 - 1) * b.d;
        c.dich = null;
      }
    }
  }

  treoCo(s) {
    const L = Object.keys(LON)
        .filter((k) => tuBo(s, k))
        .map((k) =>
          k === 'guong'
            ? [k, 17 * C, Z0 - 4.5 * C, 2, 3]
            : this.lon[k]
              ? [k, ...this.lon[k], ITEMS[k].w, ITEMS[k].d]
              : null,
        )
        .filter(Boolean),
      khoa = L.map((l) => `${l.join(',')}:${tuBo(s, l[0])}`).join('|');
    if (khoa === this.khoaCo) return;
    this.khoaCo = khoa;
    if (this.co_) {
      this.g.scene.remove(this.co_);
      this.co_.geometry.dispose();
      this.co_ = null;
    }
    if (!L.length) return;
    const q = new Kit();
    for (const [k, x, z, w, d] of L) {
      const n = tuBo(s, k),
        hx = (w * C) / 2 - 0.08,
        hz = (d * C) / 2 - 0.08,
        H = 1.3,
        goc = new Set();
      CANH.slice(0, n).forEach(([ax, az, bx, bz], c) => {
        const a = [x + ax * hx, z + az * hz],
          b = [x + bx * hx, z + bz * hz],
          dai = Math.hypot(b[0] - a[0], b[1] - a[1]),
          so = Math.max(4, Math.round(dai / 0.36)),
          xoay = -Math.atan2(b[1] - a[1], b[0] - a[0]),
          vang = n > 4 + c,
          ya = groundY(...a) + H,
          yb = groundY(...b) + H;
        for (const [p, y] of [
          [a, ya],
          [b, yb],
        ]) {
          const id = p.join();
          if (goc.has(id)) continue;
          goc.add(id);
          q.cyl(0.038, 0.05, H + 0.1, 8, '#8a5b36', { p: [p[0], y - H / 2, p[1]] });
          q.ball(0.062, vang ? '#f6cf55' : '#e8dcc0', { d: 2, p: [p[0], y + 0.08, p[1]] });
        }
        for (let i = 0; i < so; i++) {
          const t = (i + 0.5) / so,
            vong = Math.sin(t * Math.PI) * 0.11 * dai,
            y = ya + (yb - ya) * t - vong,
            doc = Math.atan(Math.cos(t * Math.PI) * Math.PI * 0.11),
            p = [a[0] + (b[0] - a[0]) * t, y, a[1] + (b[1] - a[1]) * t];
          q.box(dai / so / Math.cos(doc) + 0.01, 0.026, 0.026, '#f3ead2', { p, r: [0, xoay, -doc], ink: false, ao: 0 });
          q.cone(0.19, 0.36, 3, vang ? VANG_CO[i % 2] : MAU_CO[(i + c) % 4], {
            p: [p[0], y - 0.17, p[2]],
            r: [Math.PI, xoay + (az === bz ? 0 : 0.55), 0],
            s: [1, 1, 0.2],
            ao: 0.12,
          });
        }
      });
    }
    this.co_ = new THREE.Mesh(q.geometry(), this.g.base);
    this.co_.castShadow = this.co_.receiveShadow = true;
    this.co_.frustumCulled = false;
    this.g.scene.add(this.co_);
  }

  /** Khối của chặng đang xây hiện dần theo giờ, quanh nó là giàn giáo và ba chiếc búa tự go. */
  dungXay(s, giau) {
    const t = s.tho,
      G = this.dangXay,
      co = t && this.co('dangiao') && (PHAN[t.k][bacLon(s, t.k) + 1] ?? []).every((q) => this.co(q)),
      khoa = co ? `${t.k}${doanLon(s, t.k)}` : '';
    if (khoa !== this.khoa) {
      this.khoa = khoa;
      G.clear();
      if (co) {
        const b = bacLon(s, t.k),
          cu = PHAN[t.k][b],
          anh = this.g.vuon.anh;
        for (const q of PHAN[t.k][b + 1] ?? [])
          if (!cu.includes(q)) {
            const m = bakedMat(anh[q]);
            m.clippingPlanes = [this.cat];
            m.side = THREE.DoubleSide;
            G.add(this.phan(q, m));
          }
        for (const [x, z, a] of GIAN[t.k]) {
          const m = this.phan('dangiao');
          m.position.set(x, 0, z);
          m.rotation.y = a;
          G.add(m);
        }
      }
    }
    const at = co ? (t.k === 'guong' ? [GUONG.x, streamZ(GUONG.x)] : this.lon[t.k]) : null;
    G.visible = !!at;
    this.xayO = at;
    if (at) {
      G.position.set(at[0], t.k === 'guong' ? 0 : groundY(...at), at[1]);
      G.rotation.y = t.k === 'guong' && this.nhomGuong ? this.nhomGuong.rotation.y : 0;
    }
    this.bua.count = at ? 3 : 0;
  }

  /** Dựng hiệu ứng pha lê cầu vồng lấp lánh (vỏ lăng kính + sao 4 cánh) cho tượng mìn pha lê. */
  dungMinFx() {
    const shellGeo = new THREE.IcosahedronGeometry(1.095, 2);
    const shellMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.FrontSide,
      uniforms: { uTime: { value: 0 }, uNight: { value: 0 } },
      vertexShader:
        'varying vec3 vN; varying vec3 vP; varying vec3 vV; void main() { vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.); vN = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal); vP = position; vV = normalize(cameraPosition - wp.xyz); gl_Position = projectionMatrix * viewMatrix * wp; }',
      fragmentShader: `
        uniform float uTime, uNight; varying vec3 vN, vP, vV;
        vec3 pal(float t) { return 0.55 + 0.45 * cos(6.28318 * (t + vec3(0.0, 0.33, 0.67))); }
        void main() {
          float fres = pow(1.0 - max(0.0, dot(normalize(vN), normalize(vV))), 2.2);
          float band = sin((vP.x * 2.1 + vP.y * 1.7 + vP.z * 1.3) - uTime * 2.4) * 0.5 + 0.5;
          float glint = pow(max(0.0, sin(vP.x * 8.0 + uTime * 3.1) * sin(vP.y * 7.0 - uTime * 2.5) * cos(vP.z * 9.0 + uTime * 2.9)), 6.0);
          vec3 col = pal(vP.y * 0.45 + vP.x * 0.35 + uTime * 0.16);
          float str = (0.14 + 0.52 * uNight) * (fres * 1.55 + band * 0.42) + glint * (0.48 + 0.75 * uNight);
          gl_FragColor = vec4(col * str + vec3(1.0, 0.96, 0.86) * (glint * (0.35 + 0.45 * uNight) + fres * 0.28 * uNight), 1.0);
        }`,
    });
    this.minShell = new THREE.InstancedMesh(shellGeo, shellMat, 8);
    this.minShell.frustumCulled = false;
    this.minShell.renderOrder = 4;
    this.minShell.count = 0;
    this.g.scene.add(this.minShell);

    const haloGeo = new THREE.PlaneGeometry(1, 1);
    const haloMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 }, uNight: { value: 0 } },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv - 0.5;
          vec4 c = modelViewMatrix * instanceMatrix * vec4(0., 0., 0., 1.);
          float s = length(instanceMatrix[0].xyz);
          gl_Position = projectionMatrix * (c + vec4(position.xy * s, -0.5, 0.));
        }`,
      fragmentShader: `
        varying vec2 vUv; uniform float uTime, uNight;
        vec3 pal(float t) { return 0.62 + 0.38 * cos(6.28318 * (t + vec3(0.0, 0.33, 0.67))); }
        void main() {
          if (uNight < 0.01) discard;
          float r = length(vUv) * 2.0;
          if (r > 1.0) discard;
          float ring = smoothstep(0.18, 0.44, r);
          float glow = (exp(-r * r * 3.2) * 0.42 + exp(-r * r * 1.25) * 0.24) * ring;
          vec3 rainbow = pal(atan(vUv.y, vUv.x) * 0.15915 + uTime * 0.06);
          vec3 col = mix(vec3(1.0, 0.90, 0.68), rainbow, smoothstep(0.18, 0.68, r) * 0.68);
          gl_FragColor = vec4(col * glow * uNight * (1.0 - r * r), 1.0);
        }`,
    });
    this.minHalo = new THREE.InstancedMesh(haloGeo, haloMat, 8);
    this.minHalo.frustumCulled = false;
    this.minHalo.renderOrder = 3;
    this.minHalo.count = 0;
    this.g.scene.add(this.minHalo);

    const starGeo = new THREE.PlaneGeometry(1, 1);
    const phases = new Float32Array(128);
    for (let i = 0; i < 128; i++) phases[i] = i * 1.73 + Math.sin(i * 3.1) * 0.6;
    starGeo.setAttribute('aPhase', new THREE.InstancedBufferAttribute(phases, 1));
    const starMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 }, uNight: { value: 0 } },
      vertexShader: `
        attribute float aPhase; uniform float uTime, uNight; varying vec2 vUv; varying float vTw; varying float vHue;
        void main() {
          vUv = uv - 0.5;
          float tw = 0.5 + 0.5 * sin(uTime * 3.6 + aPhase * 2.7);
          vTw = pow(tw, 1.6);
          vHue = fract(aPhase * 0.19 + uTime * 0.05);
          vec4 c = modelViewMatrix * instanceMatrix * vec4(0., 0., 0., 1.);
          float s = length(instanceMatrix[0].xyz) * (0.55 + 0.72 * vTw) * (1.0 + 0.22 * uNight);
          gl_Position = projectionMatrix * (c + vec4(position.xy * s, 0.4, 0.));
        }`,
      fragmentShader: `
        varying vec2 vUv; varying float vTw; varying float vHue; uniform float uNight;
        vec3 pal(float t) { return 0.62 + 0.38 * cos(6.28318 * (t + vec3(0.0, 0.33, 0.67))); }
        void main() {
          vec2 p = abs(vUv) * 2.0;
          float crossStar = max(exp(-p.x * 11.0) * (1.0 - smoothstep(0.0, 1.0, p.y)), exp(-p.y * 11.0) * (1.0 - smoothstep(0.0, 1.0, p.x)));
          float core = exp(-length(p) * 3.6);
          float a = clamp(crossStar * 1.15 + core * 0.9, 0.0, 1.0);
          if (a < 0.02) discard;
          vec3 tint = mix(vec3(1.0, 0.92, 0.52), pal(vHue), 0.38);
          vec3 col = mix(tint, vec3(1.0, 0.99, 0.92), core * 0.75);
          gl_FragColor = vec4(col * a * (0.78 + 1.05 * uNight) * (0.35 + 0.95 * vTw), 1.0);
        }`,
    });
    this.minStars = new THREE.InstancedMesh(starGeo, starMat, 128);
    this.minStars.frustumCulled = false;
    this.minStars.renderOrder = 5;
    this.minStars.count = 0;
    this.g.scene.add(this.minStars);
  }

  /** Xe hàng đỗ ở chỗ trống gần sân trước nhà nhất, tránh mọi món đang có. */
  datXe(s) {
    if (!coXe(s) || !this.co('xehang')) {
      if (this.xe) this.xe.visible = false;
      this.xeO = null;
      this.g.vuon.nav.chanThem('xe', []);
      return;
    }
    if (!this.xe) {
      this.xe = this.phan('xehang');
      this.g.scene.add(this.xe);
    }
    const w = 5,
      d = 3,
      trong = (i, j) => {
        for (let b = 0; b < d; b++)
          for (let a = 0; a < w; a++) if (!canPut(s, 'da', { i: i + a, j: j + b, r: 0 }, null, this.ban)) return false;
        return true;
      };
    this.ban = new Map();
    s.plots.forEach((p) => cells(ITEMS.luong, p).forEach(([i, j]) => this.ban.set(`${i},${j}`, 1)));
    s.do.forEach((o) => cells(ITEMS[o.k], o).forEach(([i, j]) => this.ban.set(`${i},${j}`, 1)));
    let best = null,
      bd = 1e9;
    for (let j = -17; j <= 11; j++)
      for (let i = -13; i <= 8; i++) {
        let e = Math.hypot(i - 5, (j - 6) * 0.9) + (j < -5 ? 14 : 0);
        if (e >= bd || !trong(i, j)) continue;
        /* chừa lối đi quanh xe: mỗi ô sát xe đã có đồ thì kém đi một chút, phía trước mặt quầy tính nặng hơn */
        for (let a = -1; a <= w; a++)
          for (const [m, n, g] of [
            [a, -1, 0.25],
            [a, d, 0.8],
            ...(a >= 0 && a < d
              ? [
                  [-1, a, 0.35],
                  [w, a, 0.35],
                ]
              : []),
          ])
            if (this.ban.has(`${i + m},${j + n}`)) e += g;
        if (e < bd) {
          bd = e;
          best = [i, j];
        }
      }
    const [i, j] = best ?? [1, 14];
    const x = (i + w / 2) * C,
      z = Z0 + (j + d / 2) * C;
    this.xeO = [x, z];
    this.xe.visible = true;
    this.xe.position.set(x, groundY(x, z), z);
    this.g.vuon.nav.chanThem(
      'xe',
      Array.from({ length: w * d }, (_, q) => [i + (q % w), j + Math.floor(q / w)]),
    ); // không ai đi xuyên qua xe
  }

  update(dt, now, night, gio) {
    const s = this.s;
    if (!s) return;
    this.t = now;
    const bits = this.g.bits;
    if (this.don) {
      const d = this.don;
      d.t += dt;
      for (const h of Object.values(this.hoang))
        for (const o of h.o)
          if (o.k === d.k && d.t - dt < o.tre && d.t >= o.tre)
            bits.burst(o.x, o.y + 0.4, o.z, 9, ['#7aa04a', '#8a6238', '#a9c46a'], {
              up: 2.4,
              out: 1.8,
              size: 0.05,
              life: 0.8,
            });
      if (d.t > 3.2) this.don = null;
      this.veHoang();
    }
    this.diCuu(dt, now, night);
    if (this.kim) {
      const o = this.que,
        dan = o && s.que?.kind ? 1 : 0;
      this.kim.visible = !!o;
      if (o) {
        const x = o[0] + 0.59,
          z = o[1] - 0.04,
          y = groundY(o[0], o[1]) + 0.76;
        /* chỗ áo len: khớp LECH_MAU trong blender/dodung.py; rảnh thì lơ lửng yên, đang đan thì que chạy */
        this.kim.position.set(
          x + Math.sin(now * 0.9) * 0.02 * (1 + dan),
          y + Math.sin(now * 1.7) * (0.012 + dan * 0.03),
          z,
        );
        this.kim.rotation.set(-0.12, 0.24 + Math.sin(now * 1.1) * 0.04 * (1 + dan), dan * Math.sin(now * 11) * 0.05);
        if (dan && Math.random() < dt * 3)
          bits.add(
            x + (Math.random() - 0.5) * 0.7,
            y + 0.1,
            z + 0.15,
            0,
            0.35,
            0,
            0.03,
            0.03,
            0.03,
            Math.random() < 0.5 ? '#ffe27a' : '#c56bff',
            0.9,
            -0.1,
          );
      }
    }
    if (this.canh?.visible) {
      const [x, z] = this.lon.coixay,
        v = s.oven.kind ? 1.5 : 0.55;
      this.gocCanh = (this.gocCanh ?? 0) + dt * (this.vCanh = lerp(this.vCanh ?? 0.5, v, Math.min(1, dt)));
      this.canh.matrix
        .makeTranslation(x - 0.351, groundY(x, z) + 3.12, z + 1.376)
        .multiply(M.makeRotationY(-0.25))
        .multiply(M.makeRotationX(-0.06))
        .multiply(M.makeRotationZ(-this.gocCanh))
        .multiply(M.makeScale(0.78, 0.78, 1));
      /* cánh gọn trong phần đất của cối, không quét sang nhà bên */
      this.canh.matrixWorldNeedsUpdate = true;
    }
    if (this.banh?.visible) {
      this.banh.rotation.z -= dt * 0.7;
      this.nuoc.material.uniforms.t.value = now;
      if (Math.random() < dt * 16) {
        const n = this.nhomGuong.position;
        bits.add(
          n.x + (Math.random() - 0.5) * 0.9,
          -0.15,
          n.z + (Math.random() - 0.5) * 0.6,
          (Math.random() - 0.3) * 0.9,
          1.2 + Math.random(),
          0.3,
          0.035,
          0.035,
          0.035,
          Math.random() < 0.5 ? '#bfeaf5' : '#7fc8dc',
          0.6,
          5,
        );
      }
    }
    if (this.kinh.visible) this.kinh.material.uniforms.uNight.value = night;
    if (this.chongIm)
      for (let i = 0; i < this.chongIm.count; i++) {
        const [x, z, r] = this.chong[i],
          a = -(r * Math.PI) / 2;
        M.makeRotationY(a).setPosition(x + Math.sin(a) * 0.1, groundY(x, z) + 1.36, z + Math.cos(a) * 0.1);
        this.chongIm.setMatrixAt(i, M.multiply(new THREE.Matrix4().makeRotationZ(-now * (2.1 + (i % 3) * 0.6))));
        this.chongIm.instanceMatrix.needsUpdate = true;
      }
    if (this.dangXay.visible && s.tho) {
      const t = s.tho,
        [x, z] = this.xayO,
        y = this.dangXay.position.y,
        p = clamp((gio - t.tu) / Math.max(1, t.den - t.tu)),
        H = CAO[t.k][Math.min(2, bacLon(s, t.k))];
      this.cat.constant = y + lerp(0.22, 1, p) * H + 0.02;
      for (let i = 0; i < 3; i++) {
        const k = now * 2.6 + i * 2.1,
          go = Math.max(0, Math.sin(k)),
          [gx, gz] = GIAN[t.k][i % GIAN[t.k].length],
          bx = x + gx + (i - 1) * 0.62,
          bz = z + gz + 0.1 + (i % 2) * 0.24,
          by = y + 0.75 + (i % 2) * 0.55 + Math.sin(now * 1.3 + i) * 0.08;
        M.compose(P.set(bx, by, bz), Q.setFromEuler(E.set(0.2 + go * 1.15, 0.4 * (i - 1), 0)), S.setScalar(1.05));
        this.bua.setMatrixAt(i, M);
        if (Math.sin(k) < 0 && Math.sin(k - dt * 2.6) >= 0)
          bits.burst(bx, by + 0.05, bz + 0.32, 4, ['#ffe27a', '#d9b98a', '#fff1d6'], {
            up: 1.6,
            out: 1.1,
            size: 0.035,
            life: 0.5,
            g: 4,
          });
      }
      this.bua.instanceMatrix.needsUpdate = true;
    }
    if (this.xe?.visible && Math.random() < dt * 1.2) {
      const [x, z] = this.xeO;
      bits.add(
        x + (Math.random() - 0.5) * 2.2,
        1 + Math.random(),
        z + 0.8,
        0,
        0.3,
        0,
        0.03,
        0.03,
        0.03,
        ['#ffd35a', '#c58be6', '#7fe0d6'][Math.floor(Math.random() * 3)],
        1.2,
        -0.15,
      );
    }
    if (this.minShell?.visible && this.minPhaLe?.length) {
      this.minShell.material.uniforms.uTime.value = now;
      this.minShell.material.uniforms.uNight.value = night;
      this.minHalo.material.uniforms.uTime.value = now;
      this.minHalo.material.uniforms.uNight.value = night;
      this.minStars.material.uniforms.uTime.value = now;
      this.minStars.material.uniforms.uNight.value = night;
      const n = Math.min(8, this.minPhaLe.length);
      for (let i = 0; i < n; i++) {
        const [bx, bz] = this.minPhaLe[i],
          by = groundY(bx, bz);
        for (let j = 0; j < 16; j++) {
          const ang = (j / 16) * 6.28318 + now * (0.28 + (j % 3) * 0.09) + i * 0.7;
          const rad = 1.25 + (j % 4) * 0.24 + Math.sin(now * 1.4 + j) * 0.08;
          const sy = by + 1.85 + ((j * 0.43 + 0.2) % 2.65) + Math.sin(now * 1.9 + j * 1.3) * 0.14;
          const sc = j % 3 === 0 ? 0.56 : 0.36;
          M.compose(P.set(bx + Math.cos(ang) * rad, sy, bz + Math.sin(ang) * rad), Q.identity(), S.setScalar(sc));
          this.minStars.setMatrixAt(i * 16 + j, M);
        }
      }
      this.minStars.instanceMatrix.needsUpdate = true;
    }
  }

  /** Cừu lững thững trong bãi, thỉnh thoảng cúi gặm cỏ. Lông dày hay vừa xén tuỳ trạng thái. */
  diCuu(dt, now, night) {
    if (!this.cuuIm) return;
    const s = this.s,
      b = this.baiCuu,
      day = !s.cuu || s.cuu.len > 0,
      an = s.cuu?.an > 0,
      n = b?.an ? 0 : this.cuu.length;
    this.cuuIm.forEach((m, i) => {
      m.count = (i === 0) === day ? n : 0;
      m.visible = m.count > 0;
    });
    /* hai con đứng sát quá thì nhích ra, không lồng vào nhau */
    for (let i = 1; i < n; i++)
      for (let j = 0; j < i; j++) {
        const p = this.cuu[i],
          q = this.cuu[j];
        let dx = p.x - q.x,
          dz = p.z - q.z,
          d = Math.hypot(dx, dz);
        if (d >= CACH_CUU) continue;
        if (d < 0.02) {
          dx = 0.02;
          dz = 0;
          d = 0.02;
        }
        const v = (CACH_CUU - d) * Math.min(0.5, dt * 1.6);
        for (const [c, h] of [
          [p, 1],
          [q, -1],
        ]) {
          c.x = clamp(c.x + (dx / d) * v * h, b.x - b.w, b.x + b.w);
          c.z = clamp(c.z + (dz / d) * v * h, b.z - b.d, Math.min(b.z + b.d, mangZ(b, c.x)));
        }
      }
    const im = this.cuuIm[day ? 0 : 1];
    for (let i = 0; i < n; i++) {
      const c = this.cuu[i];
      let di = false;
      if (c.gam > 0) c.gam -= dt;
      else if (!c.dich) {
        if ((c.cho -= dt) < 0 && night < 0.8) {
          const mang = an && Math.random() < 0.6;
          c.dich = mang
            ? [b.x + 0.85 + Math.random() * 0.7, mangZ(b)]
            : [b.x + (Math.random() * 2 - 1) * b.w, b.z + (Math.random() * 2 - 1) * b.d];
          c.mang = mang;
          c.dich[1] = Math.min(c.dich[1], mangZ(b, c.dich[0]));
        }
        if (c.mang && !c.dich) {
          let e = -1.571 - c.a;
          e = Math.atan2(Math.sin(e), Math.cos(e));
          c.a += e * Math.min(1, dt * 3);
        }
      } else {
        const dx = c.dich[0] - c.x,
          dz = c.dich[1] - c.z,
          d = Math.hypot(dx, dz),
          dung = this.cuu.some(
            (q, j) =>
              j !== i &&
              Math.hypot(q.x - c.x - (dx / (d || 1)) * 0.5, q.z - c.z - (dz / (d || 1)) * 0.5) < CACH_CUU - 0.25,
          );
        if (d < 0.08 || dung) {
          c.dich = null;
          c.cho = 1.5 + Math.random() * 5;
          if (Math.random() < 0.6) c.gam = 1.4 + Math.random() * 2;
        } else {
          di = true;
          const v = Math.min(d, dt * 0.42);
          c.x += (dx / d) * v;
          c.z += (dz / d) * v;
          let e = Math.atan2(-dz, dx) - c.a;
          e = Math.atan2(Math.sin(e), Math.cos(e));
          c.a += e * Math.min(1, dt * 3.4);
        }
      }
      c.z = Math.min(c.z, mangZ(b, c.x));
      c.buoc = di ? c.buoc + dt * 9 : 0;
      const nhun = Math.abs(Math.sin(c.buoc)) * 0.05,
        cui = c.gam > 0 ? -0.13 - Math.sin(now * 6 + i) * 0.025 : 0;
      c.vui = Math.max(0, (c.vui ?? 0) - dt);
      const nhay = c.vui > 0 ? Math.abs(Math.sin(c.vui * 9)) * 0.22 : 0;
      M.compose(
        P.set(c.x, groundY(c.x, c.z) + nhun + nhay, c.z),
        Q.setFromEuler(E.set(di ? Math.sin(c.buoc) * 0.03 : 0, c.a, cui, 'YXZ')),
        S.set(1, 1 + Math.sin(now * 1.9 + i * 2) * 0.012, 1).multiplyScalar(c.co ?? 1),
      );
      im.setMatrixAt(i, M);
    }
    im.instanceMatrix.needsUpdate = true;
  }
  /** Chỗ bong bóng trên đàn cừu. */
  tamCuu() {
    const b = this.baiCuu;
    return b ? [b.x, 1.35, b.z] : null;
  }
}
export { LON };
