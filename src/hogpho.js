// Phố Hogsmeade: con phố 3D của chương năm, tải lúc sang làng lần đầu. Đứng chung cảnh với trại nhưng ở xa hẳn (X0),
// nên nắng, đêm, mưa, tuyết, viền mực, người và máy quay của trại dùng lại được nguyên vẹn.
// Lúc ở phố, máy quay chỉ nhìn lớp LOP: phố, người, đèn, khói, trời. Trại không phải vẽ, nhưng vẫn chạy đúng giờ.
// main.js giữ một bản ở G.pho; luật ở hogluat.js, chữ ở hogtruyen.js, kiểu dáng ở hog.css.
import * as THREE from '../vendor/three.min.js';
import { U, clamp, smooth } from './kit.js';
import { gan, loadBaked, nhanLoc } from './baked.js';
import { groundY } from './dat.js';
import { ngayTrai } from './cap.js';
import { bepMo, tauMo, thungCho, xuongMo } from './bepluat.js';
import { buoc5, camOnCho, chang5, thuCho, viec5, xongDuoc5, xongId } from './hogluat.js';
import { rongO } from './thula.js';
import { duPho, phoNay } from './viecpho.js';
import { TIEM_TEN } from './viecnoi.js';
import { TIEM } from './hogtruyen.js';
import { DEN_THEM, PhoThem } from './hogthem.js';
import { napCss } from './hogcanh.js';
import { caoDoi, luaXanh, matDuong, rungDoi, suongXa, tanSoi, thongPho } from './hogduong.js';

/**
 * X0: phố cách trại bao xa. CO: cỡ phố so với mô hình; cửa cao hơn bác Molly một chút là vừa. LOP: lớp hình máy quay
 * nhìn lúc ở phố.
 */
const X0 = 400,
  CO = 1,
  LOP = 5,
  TAN12 = Math.tan((12 * Math.PI) / 180),
  GOC = 0.23;
/**
 * Chỗ từng món trên phố: x, z, góc xoay. Nhà không có lưng nên không xoay thêm. Dòng sau của cay và thong là cây đứng
 * tiền cảnh.
 */
const NHA = {
  tiem1: [-19.9, -6.9, 0.04],
  bacaychoi: [-10.8, -7.2, 0],
  buucuc: [-1.5, -6.6, -0.03],
  tiem2: [5.2, -6.8, 0.03],
  tiem3: [11.9, -6.6, -0.04],
  tiem4: [19.6, -7.0, 0.02],
  lo: [-20.5, 5.2, 0.55],
  bien: [-15.8, 4.7, 0.2],
  quan_ban: [-13.5, -1.75, 0],
  pho_hoi: [0, 0, 0],
};
const DO = {
  den: [
    [-16.1, -2.8],
    [-5.3, -3.0],
    [1.8, -3.2],
    [15.1, -3.2],
    [-9, 4],
    [9, 4],
  ],
  ghe: [
    [4.2, -3.0, 0],
    [11.2, 4.4, 3.14],
  ],
  thung: [
    [-16.2, -4.2, 0.3],
    [8.6, -4.0, -0.4],
  ],
  tuong: [
    [0.5, 5.4],
    [4.6, 5.4],
    [16, 5.3],
    [20.1, 5.4],
  ],
  cay: [
    [13.5, 7],
    [-24.4, -11.6, 1],
    [-11.5, 13.5, 2.2],
  ],
  thong: [
    [-27.4, -8.4],
    [26, -8.5, 1],
    [25.5, 6.5, 2],
    [-26, 7.5, 3],
    [-18.5, 15.5, 0.6],
    [-4.2, 16.5, 2.6],
    [3.6, 14.2, 1.4],
    [8.2, 17.5, 4],
    [18.8, 13.6, 5],
    [-24.5, 13, 1.9],
    [27.5, 14.5, 0.3],
    [-36.5, -6, 2.2],
    [36.5, 3.4, 3.4],
  ],
};
/** Chỗ người đứng trước từng nơi, và chỗ quen của hai người hay ở phố. */
const TRUOC = {
  bacaychoi: [-8.6, 0.4],
  buucuc: [0.6, -1.1],
  lo: [-17.2, 3.4],
  pho: [-5.2, 0.2],
  keo: [-18.6, -0.9],
  gion: [6.2, 0.3],
  sach: [12.6, 0.2],
  gievui: [19.2, -0.6],
  leu: [-32.0, -13.1],
  san: [-3, 10.2],
  ga: [27.2, 0.6],
  dauheo: [-28.6, 0.6],
};
const CHO = {
  percy: [1.0, -0.5, -1],
  molly: [-8.4, -1.5, 1],
  ron: [-18.4, -2.0, 1],
  hermione: [13.6, -1.9, -1],
  fred: [5.0, -1.7, 1],
  george: [6.6, -1.6, -1],
  fleur: [18.4, -2.2, 1],
};
/** Chỗ nào rộng thì máy quay lùi thêm: [thêm mét ở màn dọc, thêm ở màn ngang, ngắm cao thêm, lệch sang phải]. */
const LUI = { leu: [4.5, 3, 0.5, 0], ga: [7, 5, 0.6, 1.1], dauheo: [4.5, 3, 0.4, 0], san: [3, 3, 0.2, 0] };
/**
 * Bốn tiệm bỏ không mở lại dần theo truyện. id: chặng làm tiệm mở, hieu: hiệu ứng trong cảnh đó, k: tên trong TIEM2, x:
 * giữa cửa, z: mép thềm, ai: người đứng quen trước tiệm.
 */
const TIEM_MO = {
    tiem1: { id: 'motieng', hieu: 'sangkeo', k: 'keo', x: -18.4, z: -3.2, ai: ['ron'] },
    tiem3: { id: 'sachngay', hieu: 'sangsach', k: 'sach', x: 12.2, z: -3.0, ai: ['hermione'] },
    tiem2: { id: 'khaitruong', hieu: 'sanggion', k: 'gion', x: 5.6, z: -3.2, ai: ['fred', 'george'] },
    tiem4: { id: 'maudo', hieu: 'sanggie', k: 'gievui', x: 19.4, z: -3.0, ai: ['fleur'] },
  },
  TIEM_K = Object.fromEntries(Object.entries(TIEM_MO).map(([t, o]) => [o.k, t]));
const TIEM4 = ['tiem1', 'tiem2', 'tiem3', 'tiem4'],
  v = new THREE.Vector3(),
  M = new THREE.Matrix4(),
  Q = new THREE.Quaternion(),
  S1 = new THREE.Vector3();
/** Chạm vào người thì như chạm vào chỗ người đó trông. */
const NHA_CUA = {
  percy: 'buucuc',
  molly: 'bacaychoi',
  ...Object.fromEntries(Object.entries(TIEM_MO).flatMap(([t, o]) => o.ai.map((a) => [a, t]))),
};
/** Từ số chặng nào thì thấy Lều Hét, cầu môn, nhà ga với quán Đầu Heo, bàn tiệc với dây đèn. */
const LEU_TU = 21,
  CAU_TU = 29,
  GA_TU = 35,
  HET = 42;
const doiX = (x) => X0 + x * CO;

export class Pho {
  /**
   * g: S, scene, cam, gl, view, light, folk, sinh, smoke, bits, lop (các khối phải thấy ở phố), snd, hint, hinh(k),
   * bang (hogBang), lua (quaLua), quay, tia(px, py), toScreen, pin, bay, applyStage, fit, khach(), canh(), dong() đóng
   * mọi thứ đang mở ở trại
   */
  constructor(g) {
    this.g = g;
    this.o = false;
    this.cast = null;
    this.luot = {};
    this.xem = -1;
    this.nhay = 0;
    this.dang = null;
    this.sang = {};
    this.ruc = {};
    this.he = 0;
    this.luCo = 1;
    this.them = new PhoThem(this);
    void import('./hogthu2.js')
      .then((m) => {
        this.loi2 = m.TIEM2;
      })
      .catch(() => 0);
  }

  /* ---- dựng phố ---- */
  async tai() {
    const { g } = this,
      [H, dat] = await Promise.all([loadBaked('hog1'), matDuong(X0), napCss()]),
      nhom = (this.nhom = new THREE.Group()),
      khoi = (this.khoi = {});
    nhom.position.set(X0, 0, 0);
    nhom.scale.setScalar(CO);
    const them = (k, [x, z, r = 0]) => {
      const m = H[k];
      m.position.set(x, 0, z);
      m.rotation.y = r;
      nhom.add(m);
      return (khoi[k] = m);
    };
    for (const [k, p] of Object.entries(NHA)) {
      them(k, p);
      for (const duoi of ['_van', '_mo', '_bien', '_den', '_cui']) if (H[k + duoi]) them(k + duoi, p);
    }
    {
      const m = luaXanh(),
        [x, z, r] = NHA.lo;
      m.position.set(x, 0, z);
      m.rotation.y = r;
      nhom.add(m);
    }
    for (const [k, L] of Object.entries(DO)) {
      if (k === 'thong') continue;
      const m = new THREE.InstancedMesh(H[k].geometry, H[k].material, L.length);
      L.forEach(([x, z, r = 0], i) =>
        m.setMatrixAt(i, M.compose(v.set(x, 0, z), Q.setFromAxisAngle(S1.set(0, 1, 0), r), S1.set(1, 1, 1))),
      );
      m.castShadow = m.receiveShadow = true;
      m.computeBoundingSphere();
      nhom.add(gan(m));
      khoi[k] = m;
    }
    this.demT = {};
    for (const k of TIEM4) {
      const m = khoi[k].material;
      m.u = { ...m.u, uNight: (this.demT[k] = { value: 0 }) };
    }
    this.dem1 = this.demT.tiem1; // mỗi tiệm có đêm riêng, để ánh đèn trong nhà thấy được cả ban ngày
    H.matduong.material = H.nui.material = dat;
    for (const [k, p] of [
      ['matduong', [0, 0]],
      ['nui', [0, -21]],
    ]) {
      const m = them(k, p);
      m.castShadow = false;
      for (const c of [...m.children]) m.remove(c);
    }
    suongXa(H.lau_dai.material);
    {
      const m = them('lau_dai', [-12.6, -23.4]);
      for (const c of [...m.children]) m.remove(c);
    }
    nhom.add(rungDoi(), thongPho(DO.thong), (this.tanLa = tanSoi(DO.cay, khoi.cay)));
    nhom.add((this.quang = this.den()), this.them.nhom);
    for (const k of TIEM4) khoi[k].material.u.uGlow.value = 0;
    for (const k of ['tiem1_van', 'tiem2_van', 'tiem3_van', 'tiem4_van', 'buucuc_van', 'matduong', 'nui'])
      khoi[k].material.u.uGlow.value = 0;
    this.hop3 = Object.fromEntries(
      Object.keys(NHA)
        .filter((k) => !['bien', 'quan_ban', 'pho_hoi'].includes(k))
        .map((k) => {
          const G3 = khoi[k].geometry;
          G3.computeBoundingBox();
          khoi[k].updateMatrix();
          return [k, G3.boundingBox.clone().applyMatrix4(khoi[k].matrix)];
        }),
    );
    nhom.traverse((q) => q.layers.set(LOP));
    g.scene.add(nhom);
    nhom.updateMatrixWorld(true);
    nhom.visible = false;
    for (const q of g.lop) q.layers.enable(LOP);
    for (const p of g.folk.all) for (const q of [p.s.mesh, p.s.cast, p.s.dot]) q.layers.enable(LOP);
    g.scene.traverse((q) => {
      if (q.isLight) q.layers.enable(LOP);
    });
    this.datNguoi();
    this.khoi3();
    this.thanh();
    for (let i = 0; i < 30 && !(H.anh.pbr.source.data?.width > 4); i++) await new Promise((ok) => setTimeout(ok, 100)); // hình độ nhám tới sau cùng, thiếu nó thì vũng nước đen kịt
    for (const t of [...Object.values(H.anh), ...dat.anh]) g.gl.initTexture(t);
  }
  /**
   * Ánh đèn ban đêm: vũng sáng trên mặt đường và quầng quanh bóng đèn. Không thêm đèn thật, để máy yếu không phải tính
   * thêm.
   */
  den() {
    const L = [],
      O = (this.quangO = {}),
      nhom = (k, ds) => {
        O[k] = ds.map((q, i) => L.length + i);
        L.push(...ds);
      };
    for (const [x, z] of DO.den) L.push([x, 0.13, z + 0.35, 6.2, 0, 1], [x, 3.25, z, 2.3, 1, 0.8]);
    L.push([-10.3, 0.13, -1.7, 9.5, 0, 1.05], [-8.6, 2.5, -2.6, 2.2, 1, 0.75]);
    nhom('buucuc', [
      [-1.4, 0.13, -1.7, 6.5, 0, 0.95],
      [-3.3, 2.6, -3.3, 2.2, 1, 0.8],
    ]);
    for (const [t, o] of Object.entries(TIEM_MO)) nhom(t, [[o.x, 0.13, o.z + 1.2, t === 'tiem4' ? 8 : 6.8, 0, 0.95]]);
    for (const [k, ds] of Object.entries(DEN_THEM)) nhom(k, ds);
    const g = new THREE.PlaneGeometry(1, 1);
    g.setAttribute('aD', new THREE.InstancedBufferAttribute(new Float32Array(L.flatMap((q) => [q[4], q[5]])), 2));
    const m = new THREE.InstancedMesh(
      g,
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uNight: U.uNight, uChop: (this.chopU = { value: 1 }) },
        polygonOffset: true,
        polygonOffsetFactor: -4,
        polygonOffsetUnits: -4,
        vertexShader:
          'attribute vec2 aD; varying vec2 vUv; varying float vA; void main() { vUv = uv - .5; vA = aD.y*(aD.x > .5 ? 1. : .62); float s = length(instanceMatrix[0].xyz); vec4 c = modelViewMatrix * instanceMatrix * vec4(aD.x > .5 ? vec3(0.) : vec3(position.x, 0., -position.y), 1.); if (aD.x > .5) c += vec4(position.xy * s, .5, 0.); gl_Position = projectionMatrix * c; }',
        fragmentShader:
          'varying vec2 vUv; varying float vA; uniform float uNight, uChop; void main() { float d = 1. - min(1., length(vUv)*2.); gl_FragColor = vec4(vec3(1., .62, .24)*d*d*smoothstep(.25, .9, uNight)*vA*uChop, 1.); }',
      }),
      L.length,
    );
    this.quangCo = L.map((q) => q[3]);
    const tat = new Set(Object.values(O).flat());
    L.forEach((q, i) =>
      m.setMatrixAt(i, M.compose(v.set(q[0], q[1], q[2]), Q.identity(), S1.setScalar(tat.has(i) ? 0.0001 : q[3]))),
    );
    m.frustumCulled = false;
    m.renderOrder = 1;
    return m;
  }
  /** Độ sáng của một cụm vũng đèn và quầng: k từ 0 tới 1. */
  quangSang(ten, k) {
    const L = this.quangO[ten],
      q = (this.quangK ??= {});
    if (!L || q[ten] === k) return;
    q[ten] = k;
    for (const i of L) {
      this.quang.getMatrixAt(i, M);
      M.decompose(v, Q, S1);
      this.quang.setMatrixAt(i, M.compose(v, Q.identity(), S1.setScalar(Math.max(0.0001, this.quangCo[i] * k))));
    }
    this.quang.instanceMatrix.needsUpdate = true;
  }
  /** Chân người ở phố đứng trên mặt đường phẳng, không theo dốc đồi của trại; chỗ tính đỉnh đầu cũng phải theo. */
  datNguoi() {
    const { folk } = this.g,
      xa = (x) => x > X0 - 80;
    for (const p of folk.all) {
      const goc = p.s.place;
      p.s.place = function (x, y, z, ...a) {
        return goc.call(this, x, xa(x) ? 0.05 + (z < -14.5 ? caoDoi(x - X0, z) : 0) : y, z, ...a);
      };
    }
    const dau = folk.dau;
    folk.dau = function (t) {
      const q = dau.call(this, t),
        p = this.by[t];
      if (xa(p.x)) q[1] += 0.05 - groundY(p.x, p.z);
      return q;
    };
  }
  /** Khói bếp của quán: tìm miệng ống khói ngay trên lưới. */
  khoi3() {
    const p = this.khoi.bacaychoi.geometry.attributes.position,
      [bx, bz] = NHA.bacaychoi;
    for (const s of [-1, 1]) {
      let x = 0,
        y = 0,
        z = 0,
        n = 0;
      for (let i = 0; i < p.count; i++) if (p.getX(i) * s > 0) y = Math.max(y, p.getY(i));
      for (let i = 0; i < p.count; i++)
        if (p.getX(i) * s > 0 && p.getY(i) > y - 0.2) {
          x += p.getX(i);
          z += p.getZ(i);
          n++;
        }
      this.g.smoke.src.push({
        x: doiX(bx + x / n),
        y: (y + 0.15) * CO,
        z: (bz + z / n) * CO,
        every: s > 0 ? 0.55 : 1.3,
        size: s > 0 ? 0.42 : 0.3,
        on: () => this.o,
      });
    }
  }
  thanh() {
    const e = (this.e = document.createElement('div'));
    e.id = 'phoLang';
    e.hidden = true;
    e.innerHTML = `<header>${this.g.hinh('hog-lang')}<b>Làng Hogsmeade</b></header><button class="loiTat" data-noi="bacaychoi" aria-label="Vào ${TIEM.bacaychoi.ten}">Vào ${TIEM.bacaychoi.ten}</button><button class="loiTat" data-noi="buucuc" aria-label="Ghé ${TIEM.buucuc.ten}">Ghé ${TIEM.buucuc.ten}</button>${[...Object.keys(TIEM_K), 'leu', 'ga', 'dauheo'].map((k) => `<button class="loiTat" data-noi="${k}" hidden></button>`).join('')}<button class="go" data-ve>Về trại</button>`;
    document.body.append(e);
    e.querySelector('[data-ve]').onclick = () => {
      this.g.snd.start();
      this.g.snd.pop();
      void this.ve();
    };
    e.querySelectorAll('[data-noi]').forEach((b) => {
      b.onclick = () => {
        this.g.snd.start();
        this.toi(b.dataset.noi);
      };
    }); // lối cho bàn phím, chỉ hiện khi được chọn tới; nơi chưa mở thì ẩn hẳn
  }

  /* ---- đi và về ---- */
  /** Ném bột Floo sang làng. Đang ở đó rồi thì thôi. */
  vao() {
    return this.o
      ? Promise.resolve()
      : (this.dang ??= this.g
          .lua(() => this.vaoNgay())
          .finally(() => {
            this.dang = null;
          }));
  }
  async vaoNgay() {
    const { g } = this,
      { view } = g;
    if (this.o || g.khach() || (g.canh() && !g.canh().startsWith('hog'))) return;
    /* cảnh của trại đã bắt đầu trong lúc tải thì ở lại */
    g.dong();
    g.sinh.ve();
    this.nhom.visible = true;
    this.cu = {
      zoom: view.zoom,
      pan: view.pan.clone(),
      goc: view.goc,
      bong: { ...g.light.sun.shadow.camera },
      dich: g.light.sun.target.position.clone(),
    };
    this.o = true;
    g.cam.layers.set(LOP);
    document.body.classList.add('oLang');
    this.e.hidden = false;
    view.film = null;
    view.zoom = 1;
    view.goc = view.gocDich = 0;
    g.fit();
    this.nhinDau();
    {
      const c = g.light.sun.shadow.camera,
        R = 31 * CO;
      Object.assign(c, { left: -R, right: R, top: R, bottom: -R, near: -34, far: 84 });
      c.updateProjectionMatrix();
      this.bongO = null;
    }
    nhanLoc(Object.values(this.khoi).filter((m) => m.geometry.vien));
    this.xep();
    this.trang();
    try {
      await Promise.race([g.gl.compileAsync(g.scene, g.cam), new Promise((ok) => setTimeout(ok, 5000))]);
    } catch {
      /* biên dịch lúc vẽ cũng được */
    }
  }
  /** Về trại qua lửa xanh. */
  ve() {
    return this.dang
      ? this.dang.catch(() => 0).then(() => this.ve()) /* đang sang dở thì đợi tới nơi rồi mới về */
      : !this.o
        ? Promise.resolve()
        : (this.dang ??= this.g
            .lua(() => this.veNgay())
            .finally(() => {
              this.dang = null;
            }));
  }
  /** Về ngay, không diễn lửa: trả lại máy quay, bóng đổ, người và giao diện đúng như lúc đi. */
  veNgay() {
    if (!this.o) return;
    const { g, cu } = this,
      { view } = g,
      s = g.light.sun;
    this.o = false;
    this.cast = null;
    this.nhay = 0;
    g.dong();
    g.cam.layers.set(0);
    this.nhom.visible = false;
    document.body.classList.remove('oLang');
    this.e.hidden = true;
    const { left, right, top, bottom, near, far } = cu.bong;
    Object.assign(s.shadow.camera, { left, right, top, bottom, near, far });
    s.shadow.camera.updateProjectionMatrix();
    s.position.add(cu.dich).sub(s.target.position);
    s.target.position.copy(cu.dich);
    s.target.updateMatrixWorld();
    view.film = null;
    view.zoom = cu.zoom;
    view.pan.copy(cu.pan);
    view.goc = view.gocDich = cu.goc;
    g.fit();
    for (const p of g.folk.all) if (p.x > X0 - 80) this.veNha(p);
    g.applyStage();
    g.bay();
  }
  veNha(p) {
    p.way = null;
    p.dang = null;
    p.cao = 0;
    [p.x, p.z] = p.home;
    p.o = [p.x, p.z];
  }

  /* ---- máy quay ---- */
  get ti() {
    return innerWidth / innerHeight;
  }
  /** Xa nhất và gần nhất. Màn hình dọc phải lùi đủ để thấy hai căn nhà. */
  get xaNhat() {
    return CO * clamp(17.5 / (2 * TAN12 * this.ti), 58 * Math.min(1, 1.9 / this.ti), 88);
  }
  get ganNhat() {
    return CO * (this.ti < 1 ? 26 : 19);
  }
  fit() {
    const { view } = this.g;
    view.t.set(X0, 1.5 * CO, 0);
    view.d = this.xaNhat * (this.ti < 1 ? 0.96 : 0.84);
    this.khep();
  }
  /** Góc nhìn lúc vừa tới: quán và bưu cục nằm giữa. */
  nhinDau() {
    this.g.view.pan.set(-5.8 * CO, 0, -4.5 * CO);
    this.khep();
  }
  khep() {
    const { view } = this.g;
    if (view.film || !innerWidth || !innerHeight) return;
    view.gocDich = 0;
    view.zoom = clamp(view.zoom, view.d / this.xaNhat, view.d / this.ganNhat);
    this.kepPan(view.d / view.zoom / CO);
  }
  /**
   * Giữ chỗ nhìn trong phố. Có thêm Lều Hét thì đi được xa hơn về bên trái và lên bìa rừng, có nhà ga thì xa hơn về bên
   * phải; sân cỏ trước phố cũng xuống được khi đã có cầu môn.
   */
  kepPan(d) {
    const { pan } = this.g.view,
      b = buoc5(this.g.S),
      rong = d * TAN12 * this.ti,
      gan = clamp((88 - d) / 60),
      be = (xa) => Math.max(1.5, xa - rong * 0.9);
    pan.x = clamp(pan.x, -be(b >= LEU_TU ? 35 : 24) * CO, be(b >= GA_TU ? 37 : 24) * CO);
    const len = b >= LEU_TU ? 9.5 * smooth(-11, -24, pan.x) : 0,
      xuong = b >= CAU_TU ? 5 * gan * smooth(9, 3, Math.abs(pan.x + 3)) : 0;
    pan.z = clamp(pan.z, (-5.5 + gan - len) * CO, (-2.5 + 7 * gan + xuong) * CO);
  }

  /* ---- người ---- */
  dat(ten, x, z, mat) {
    const p = this.g.folk.by[ten];
    if (!p) return;
    p.way = null;
    p.xong?.();
    p.xong = null;
    p.lam = p.dang = null;
    p.cao = 0;
    p.on = true;
    if (p.x < X0 - 80) p.pop = 0.35;
    p.x = doiX(x);
    p.z = z * CO;
    p.o = [p.x, p.z];
    if (mat) p.s.flip = mat;
  }
  /** Ai đang ở phố khi không diễn cảnh. */
  get quen() {
    const s = this.g.S,
      b = buoc5(s),
      L = [];
    if (b >= 1) L.push('percy');
    if (chang5(s)?.id === 'quan') L.push('molly');
    /* tiệm nào mở rồi thì có chủ đứng trước cửa. Mỗi ngày hai người thay phiên, để máy yếu không phải vẽ đông */
    const C = Object.values(TIEM_MO)
        .filter((o) => xongId(s, o.id))
        .map((o) => o.ai),
      n = C.length;
    if (n) {
      const i = ngayTrai(s) % n;
      L.push(...C[i]);
      if (C[i].length < 2) {
        const k = [1, 2, 3].map((q) => C[(i + q) % n]).find((q) => q !== C[i] && q.length < 2);
        if (k) L.push(...k);
      }
    }
    return L;
  }
  /** Đưa mọi người về đúng chỗ: đang diễn thì giữ nhóm, không thì chỉ còn người quen của phố. */
  xep() {
    const { folk } = this.g,
      L = this.cast ?? this.quen.map((t) => [t, ...CHO[t]]),
      co = new Set(L.map((q) => q[0]));
    for (const p of folk.all) if (p.x > X0 - 80 && !co.has(p.ten)) this.veNha(p);
    for (const q of L) this.dat(...q);
  }
  /** Đưa nhóm ai ra trước nơi noi, quay mặt vào nhau, và ngắm máy quay. */
  async hop(ai, noi) {
    const { g } = this,
      doc = this.ti < 1,
      [x, z0] = TRUOC[noi] ?? TRUOC.pho,
      [ld, ln, lc, lx] = LUI[noi] ?? [0, 0, 0, 0],
      z = z0 - (doc ? 1.6 : 0) /* màn dọc đứng sát mặt tiền cho quán lọt vào giữa khung */,
      n = ai.length,
      hai = n > 3,
      c = Math.cos(GOC),
      t = Math.sin(GOC);
    if (!this.o) await this.vao();
    this.trang();
    /* đứng thành vòng cung nhìn ra máy quay: người ở giữa lùi vào một chút */
    this.cast = ai.map((ten, i) => {
      const u = ((i - (n - 1) / 2) * (doc ? (hai ? 1.08 : 1.28) : hai ? 1.32 : 1.5)) / CO,
        w = (n > 2 && i > 0 && i < n - 1 ? -0.75 : 0) / CO;
      return [ten, x + u * c + w * t, z - u * t + w * c, u < 0 || (!u && i % 2) ? 1 : -1];
    });
    this.xep();
    this.mayQuay = [
      doiX(x + lx),
      (innerHeight <= 520 ? 4.7 : doc ? 2.5 : 2.2) + lc,
      z * CO,
      /* điện thoại nằm ngang: ngắm cao lên cho người đứng thấp xuống, bong bóng lời không che mặt */
      doc ? 13.6 + n * 1.65 + ld : 17.5 + n * 1.9 + ln,
    ];
    this.noi = noi;
    g.quay(...this.mayQuay);
    await g.doi(1.1);
  }
  /**
   * Tan nhóm: người của trại về trại trong một nhúm bột xanh. Cảnh cuối chương thì ván của Công tước Mật hắt ra chút
   * ánh đèn.
   */
  tan() {
    const o = this.quen,
      { g } = this;
    if (!this.o) return;
    for (const [t] of this.cast ?? [])
      if (!o.includes(t)) {
        const p = g.folk.by[t];
        g.bits.burst(p.x, 1.1, p.z, 16, ['#3fd07c', '#8bf5ae', '#eafff0'], {
          up: 2.2,
          out: 1.2,
          size: 0.05,
          life: 1,
          g: 1.5,
        });
      }
    this.cast = null;
    this.xep();
    this.mayQuay = null;
    {
      const [x, z] = TRUOC[this.noi] ?? TRUOC.pho;
      g.view.pan.set(x * CO, 0, (z - 3) * CO);
      this.kepPan(g.view.d / g.view.zoom / CO);
    } /* hết cảnh thì máy quay dừng ngay trước chỗ vừa diễn */
    if (g.canh() === 'hogden') {
      this.nhay = 3.2;
      g.view.pan.set(-15 * CO, 0, 0);
      g.view.zoom = Math.max(1, g.view.zoom);
    }
  }

  /* ---- chạm ---- */
  cham(px, py) {
    const { g } = this;
    g.snd.start();
    for (const t of this.quen) {
      const p = g.folk.by[t];
      if (!p.on) continue;
      const [a, b] = g.toScreen(p.x, 1.1, p.z),
        r = Math.max(26, Math.abs(g.toScreen(p.x, 2.3, p.z)[1] - b) * 1.1);
      if (Math.hypot(a - px, b - py) < r) return this.toi(NHA_CUA[t] ?? 'bacaychoi');
    }
    const tia = g.tia(px, py),
      M4 = this.nhom.matrixWorld.clone().invert();
    tia.applyMatrix4(M4);
    let co = null;
    for (const no of [0, 0.7, 1.6]) {
      let xa = 1e9;
      for (const [k, h] of [...Object.entries(this.hop3), ...this.them.hop()]) {
        const q = tia.intersectBox((this.tam ??= new THREE.Box3()).copy(h).expandByScalar(no), v);
        if (q && q.distanceTo(tia.origin) < xa) {
          xa = q.distanceTo(tia.origin);
          co = k;
        }
      }
      if (co) break;
    }
    if (co) return this.toi(co);
    const y = tia.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), v);
    if (y) g.bits.burst(doiX(y.x), 0.2, y.z * CO, 5, ['#d9c9a8', '#fff1d6'], { up: 1.2, size: 0.04, g: 3, life: 0.6 });
  }
  toi(k) {
    const { g } = this;
    g.snd.pop();
    if (k === 'lo') {
      void this.ve();
      return;
    }
    if (k === 'bacaychoi') {
      this.xem = buoc5(g.S);
      void (!chang5(g.S) && bepMo(g.S) && g.bang.moBep ? g.bang.moBep() : g.bang.moQuan());
      return;
    }
    /* còn truyện thì quán đưa lời nhờ của chặng, hết truyện thì vào thẳng chạn bếp */
    if (k === 'buucuc') {
      void g.bang.moBuuCuc();
      return;
    }
    const o = TIEM_MO[TIEM_K[k] ?? k],
      mo = o ? this.tiemMo(TIEM_K[k] ?? k) : !TIEM[k],
      ten = o && mo ? o.k : (TIEM_K[k] ?? k),
      B = g.bang,
      s = g.S;
    /* nơi có bảng riêng thì mở bảng; bảng chưa có hoặc chưa tới lúc thì đọc một câu */
    const bang =
      mo &&
      {
        keo: bepMo(s) && B.moBep,
        gion: xuongMo(s) && B.moXuong,
        sach: B.moNam,
        ga: tauMo(s) && B.moTau,
        leu: rongO(s) === 'leu' && B.moRong,
      }[ten];
    if (bang) {
      void bang.call(B);
      return;
    }
    const t = (mo && this.loi2?.[ten]) || TIEM[ten] || TIEM[TIEM_K[ten]];
    if (!t) return;
    const L = (ten === 'leu' && rongO(s) === 'leu' && t.rong) || t.loi,
      i = (this.luot[ten] = (this.luot[ten] ?? -1) + 1);
    g.hint(`${t.ten}. ${L[i % L.length]}`, 5);
  }
  /** Tiệm đã mở chưa. Đang diễn đúng cảnh mở tiệm thì đợi hiệu ứng trong lời thoại rồi mới mở. */
  tiemMo(t) {
    const o = TIEM_MO[t];
    return !!o && xongId(this.g.S, o.id) && (this.g.canh() !== `hog${o.id}` || this.them.da.has(o.hieu));
  }
  cuaTiem(t) {
    return [TIEM_MO[t].x, TIEM_MO[t].z];
  }
  /** Mở một tiệm ngay trong cảnh: ván biến mất, đèn trong nhà rực lên rồi dịu lại. */
  moTiem(t) {
    this.trang();
    this.ruc[t] = 1.6;
  }
  /** Công tước Mật hé cửa một khe trong cảnh đầu chương sáu. */
  heCua() {
    this.he = 1;
  }
  /** Đèn của phố mạnh yếu bao nhiêu: tiếng hú làm đèn chớp, đêm cuối thì cả phố chờ bác Arthur châm. */
  chop(k) {
    if (this.luCo === k) return;
    this.luCo = this.chopU.value = k;
    this.khoi.den.material.u.uGlow.value = k;
  }

  /* ---- mỗi khung ---- */
  /**
   * Trạng thái theo bản lưu, theo số chặng đã xong. Cảnh diễn sau khi bản lưu đã sang chặng mới, nên món mà cảnh sắp
   * trao còn được giấu tới lúc treo() hay thap() gọi.
   */
  trang() {
    const { g, khoi: K } = this,
      b = buoc5(g.S),
      canh = g.canh(),
      mo = b >= 2,
      bien = b >= 5 && (canh !== 'hogtapsu' || !!this.daTreo),
      den = b >= 7 && (canh !== 'hogden' || !!this.daThap);
    if (!canh) {
      this.daTreo = this.daThap = false;
      this.he = 0;
      if (this.them.da.size) this.them.da.clear();
      if (this.luCo !== 1) this.chop(1);
    }
    this.trangThem(b, canh);
    const ky = `${b},${bien},${den}`;
    if (this.ky === ky) return;
    this.ky = ky;
    this.mo = mo;
    K.buucuc_van.visible = !mo;
    K.buucuc_mo.visible = K.buucuc_den.visible = mo;
    K.buucuc.material.u.uGlow.value = mo ? 1 : 0;
    K.quan_ban.visible = b >= 4;
    K.buucuc_bien.visible = bien;
    K.pho_hoi.visible = den;
    if (!bien || !canh) {
      this.roi = 0;
      K.buucuc_bien.position.y = 0;
    }
    if (!den || !canh) {
      this.len = 0;
      this.sangDen(den ? 1 : 0);
    }
  }
  /** Các tiệm, các nơi ở rìa phố và đồ của những chương sau. */
  trangThem(b, canh) {
    const s = this.g.S,
      K = this.khoi,
      da = this.them.da,
      cho = (id, hieu) => xongId(s, id) && (canh !== `hog${id}` || da.has(hieu));
    for (const t of TIEM4) {
      const mo = this.tiemMo(t);
      if (this.sang[t] === mo) continue;
      this.sang[t] = mo;
      K[`${t}_van`].visible = !mo;
      this.quangSang(t, mo ? 1 : 0);
    }
    const tiec = b >= HET ? s.hog.tu === ngayTrai(s) || !!canh : cho('baytiec', 'bayban'),
      sang = cho('thapden', 'thapden');
    if (canh === 'hogthapden' && !sang) this.chop(0.12);
    this.them.trang({
      leu: b >= LEU_TU,
      xa: b >= GA_TU,
      cau: b >= CAU_TU,
      denga: cho('denhieu', 'denga'),
      tiec,
      day: b >= HET || cho('baytiec', 'bayban'),
      sang,
      rongLeu: rongO(s) === 'leu',
      tauCho: thungCho(s) && (!canh || da.has('tau')),
      canh: !!canh,
    });
    const ky = `${TIEM4.map((t) => this.sang[t])},${b >= LEU_TU},${b >= GA_TU},${!!this.loi2}`;
    if (ky === this.kyNut) return;
    this.kyNut = ky;
    const mo = { leu: b >= LEU_TU, ga: b >= GA_TU, dauheo: b >= GA_TU };
    for (const e of this.e.querySelectorAll('.loiTat')) {
      const k = e.dataset.noi,
        q = this.loi2?.[k];
      if (k === 'bacaychoi' || k === 'buucuc') continue;
      e.hidden = !q || !(TIEM_K[k] ? this.sang[TIEM_K[k]] : mo[k]);
      if (q) e.textContent = `Ghé ${q.ten}`;
    }
  }
  /** Đèn đồng trước cửa bưu cục và dây đèn của phố: k từ 0 (tắt) tới 1 (sáng), kèm quầng và vũng sáng. */
  sangDen(k) {
    const K = this.khoi;
    K.buucuc_den.material.u.uGlow.value = K.pho_hoi.material.u.uGlow.value = k;
    this.quangSang('buucuc', k);
  }
  /** Cảnh cuối: Percy châm đèn, sáng dần trong một giây. Gọi lại lần nữa cũng không sao. */
  thap() {
    if (this.daThap || !this.khoi) return;
    this.daThap = true;
    this.trang();
    this.sangDen(0);
    this.len = 1;
  }
  /** Cảnh tập sự: Fred và George treo biển, biển rơi xuống rồi nảy nhẹ. */
  treo() {
    if (this.daTreo || !this.khoi) return;
    this.daTreo = true;
    this.trang();
    this.roi = 0.7;
    this.khoi.buucuc_bien.position.y = 1;
  }
  dienDo(dt) {
    if (this.len > 0) {
      this.len = Math.max(0, this.len - dt);
      const t = 1 - this.len;
      this.sangDen(t * t * (3 - 2 * t) * (this.len ? 0.94 + 0.06 * Math.sin(t * 40) : 1));
    }
    if (this.roi > 0) {
      this.roi = Math.max(0, this.roi - dt);
      const t = 1 - this.roi / 0.7;
      this.khoi.buucuc_bien.position.y =
        t < 0.5 ? 1 - 4 * t * t : 0.16 * Math.sin((t - 0.5) * 2 * Math.PI) * (1 - t) * 2;
    }
  }
  buoc(dt, now) {
    const { g } = this,
      s = g.S,
      { view } = g;
    this.them.buoc(dt, now);
    /* cảnh ở trại cũng có hiệu ứng nên chạy cả lúc không ở phố */
    if (!this.o) {
      this.moi(false, false, s);
      return;
    }
    if (!g.canh()) {
      this.trang();
      const q = this.quen.join();
      if (!this.cast && q !== this.quenCu) {
        this.quenCu = q;
        this.xep();
      }
    }
    /* bóng đổ đi theo chỗ đang nhìn, từng bước lớn để mép bóng không run */
    {
      const t = view.film?.now?.t ?? v.copy(view.t).add(view.pan),
        x = Math.round(t.x / 6) * 6,
        z = Math.round(t.z / 6) * 6 - 2,
        ky = `${x},${z}`;
      if (ky !== this.bongO) {
        this.bongO = ky;
        const n = g.light.sun;
        n.position.sub(n.target.position);
        n.target.position.set(x, 0, z);
        n.position.add(n.target.position);
        n.target.updateMatrixWorld();
      }
    }
    for (const t of TIEM4) {
      const mo = this.sang[t],
        u = this.khoi[t].material.u.uGlow;
      this.ruc[t] = Math.max(0, (this.ruc[t] ?? 0) - dt * 0.55);
      const lua = Math.min(1, this.ruc[t]);
      u.value = mo ? (1 + lua * 0.8) * this.luCo : 0;
      this.demT[t].value = Math.max(U.uNight.value, mo ? 0.58 + lua * 0.4 : 0);
    }
    if (!this.sang.tiem1) {
      const u = this.khoi.tiem1.material.u.uGlow;
      if (this.nhay > 0) {
        if (!g.canh() && !document.querySelector('#sheet').open) {
          this.khep();
          this.nhay -= dt;
        }
        /* đợi hết cảnh và gấp bảng lại rồi mới nháy, kẻo không ai thấy */
        const t = 3.2 - this.nhay;
        u.value = t > 1 && t < 2.6 && Math.sin(now * 31) + Math.sin(now * 17) > -0.5 ? 1.6 : 0;
        if (u.value) this.dem1.value = 1;
      } else if (this.he) {
        u.value = 0.75 + 0.15 * Math.sin(now * 3.1);
        this.dem1.value = 1;
      }
    }
    {
      const la = U.uSnow.value < 0.3;
      this.tanLa.visible = la;
      this.khoi.cay.visible = !la;
    }
    this.dienDo(dt);
    const c = chang5(s),
      tay = viec5(s);
    this.moi(
      !!c && (xongDuoc5(s) || (s.hog.tu === ngayTrai(s) && this.xem !== buoc5(s))),
      thuCho(s).length + camOnCho(s).length > 0 || (tay?.k === 'xep' && !tay.du),
      s,
    );
  }
  /** Hai bong bóng của phố. Khung nào cũng phải gọi, kể cả lúc đã về trại, không thì cái cũ kẹt lại trên màn hình. */
  moi(quan, thu, s) {
    const { g } = this;
    g.pin('Quán Ba Cây Chổi có việc', quan, [doiX(-10.6), 6.2 * CO, -3 * CO], g.hinh(chang5(s)?.who ?? 'molly'), () => {
      g.snd.start();
      this.toi('bacaychoi');
    });
    g.pin('Thư ở bưu cục', thu, [doiX(-1.5), 6.2 * CO, -3.4 * CO], g.hinh('cu'), () => {
      g.snd.start();
      this.toi('buucuc');
    });
    {
      const p = this.o ? phoNay(s) : null,
        [x, z] = !p
          ? [0, 0]
          : p.t === 'bacaychoi'
            ? [-7.9, -3]
            : p.t === 'buucuc'
              ? [1.1, -3.4]
              : this.cuaTiem(TIEM_K[p.t]);
      g.pin(
        'Tiệm đang nhờ ba việc',
        !!p,
        [doiX(x), (duPho(s) ? 5.4 : 5) * CO, z * CO],
        `${g.hinh(p ? TIEM_TEN[p.t][1] : 'hog-lang')}<b>${duPho(s) ? 'Xong!' : 'Nhờ'}</b>`,
        () => {
          g.snd.start();
          g.snd.pop();
          void g.bang.moViecPho();
        },
      );
    }
    g.pin(
      'Tàu chở thùng quà đang đợi ở ga',
      this.o && thungCho(s),
      [doiX(30.6), 5.6 * CO, -2.6 * CO],
      g.hinh('percy'),
      () => {
        g.snd.start();
        this.toi('ga');
      },
    );
  }
}
