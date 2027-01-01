// Lửa trại buổi tối: trời sẩm là nhóm bếp ở bãi cỏ trống gần cầu, sáu người đem gốc cây ra ngồi quanh, mỗi tối một nhóm
// khác nhau. Trời mưa thì thôi.
// Chỉ là phần nhìn, không đụng luật chơi và không ghi vào bản lưu. Chỗ nhóm lửa tự né đồ người chơi đã đặt; kín chỗ thì
// tối đó không nhóm.
import * as THREE from '../vendor/three.min.js';
import { HINH } from './hinh.js';
import { LUA } from './painted.js';
import { groundY, pathDist, SPOT, streamZ } from './world.js';

/** Chỗ ngồi quanh lửa: hai bên và phía sau, chừa phía trước cho thấy ngọn lửa. */
const GHE = [
    [-1.78, 0.5],
    [-1.62, -0.62],
    [-0.64, -1.36],
    [0.7, -1.38],
    [1.66, -0.66],
    [1.86, 0.5],
  ],
  O = 0.73;
/** Món đứng cao, nằm trước bếp thì che mất lửa. */
const CAO = new Set([
  'cay',
  'ga',
  'kho',
  'lo',
  'gieng',
  'bunhin',
  'bunhin2',
  'chuong',
  'chuongcuu',
  'coixay',
  'nhakinh',
  'sanbong',
  'conghoa',
  'leutrai',
  'cotco',
  'daiphun',
  'kinhthienvan',
  'phuonghoang',
  'cupvang',
  'giachoi',
  'tuhat',
  'den',
  'dongho',
  'dongho10',
  'leucuoi',
  'minphale',
]);
const VERT =
  'uniform vec2 uCo; varying vec2 vUv; void main() { vUv = uv; vec3 o = (modelMatrix * vec4(0., 0., 0., 1.)).xyz; vec3 R = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), Up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]); gl_Position = projectionMatrix * viewMatrix * vec4(o + R * position.x * uCo.x + Up * position.y * uCo.y, 1.); }';
const LUA_FRAG = `
  uniform float uT, uK; varying vec2 vUv;
  float h(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
  float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + vec2(1., 1.)), f.x), f.y); }
  /* ba lưỡi lửa chồng nhau, mỗi lưỡi một nhịp lay */
  float luoi(vec2 p, float x0, float cao, float rong, float s) {
    float y = p.y / cao, w = n(vec2(x0 * 9. + p.x * 1.5, p.y * 2.4 - uT * 2.2 - s)) - .5 + (n(vec2(p.x * 4. + s, p.y * 6. - uT * 4.1)) - .5) * .5;
    float x = p.x - x0 * (1. - y * .55) + w * .62 * y, r = rong * pow(max(0., y + .05), .42) * pow(max(0., 1. - y), .82) * 1.7;
    return y > 1. ? -1. : 1. - abs(x) / max(r, .001);
  }
  void main() {
    vec2 p = vec2(vUv.x * 2. - 1., vUv.y); float k = .55 + .45 * uK;
    float d = max(luoi(p, 0., .97 * k, .5, 0.), max(luoi(p, -.3, .62 * k, .34, 5.3), luoi(p, .32, .7 * k, .32, 9.1))); if (d < 0.) discard;
    float l = max(luoi(p, .02, .62 * k, .3, 0.), max(luoi(p, -.24, .36 * k, .2, 5.3), luoi(p, .26, .4 * k, .2, 9.1)));
    vec3 c = mix(vec3(.86, .12, .015), vec3(1., .36, .03), smoothstep(0., .3, d)); c = mix(c, vec3(1., .56, .07), smoothstep(.06, .3, l)); c = mix(c, vec3(1., .86, .4), smoothstep(.5, .8, l));
    gl_FragColor = vec4(c * 1.08, smoothstep(0., .13, d) * smoothstep(0., .05, vUv.y) * uK);
    #include <colorspace_fragment>
  }`;
const QUANG_FRAG =
  'uniform float uK; varying vec2 vUv; void main() { float d = length(vUv - .5) * 2.; gl_FragColor = vec4(vec3(1., .42, .1) * uK * pow(max(0., 1. - d), 2.2), 1.); }';

export class LuaTrai {
  /**
   * g: { scene, folk, nav, bits, S(): trại, kin(): ô đã có đồ, mo(): tải mô hình bếp rồi trả về nhóm hình, ngay(): số
   * ngày, tieng(): tiếng củi nổ }.
   */
  constructor(g) {
    this.g = g;
    this.k = 0;
    this.o = null;
    this.ngoi = [];
    this.bep = null;
    this.cho = 0;
    this.no = 1;
  }
  /** Có đang nhóm lửa không, để mèo và lời nói biết. */
  get dang() {
    return this.o && this.k > 0.4 ? this.o : null;
  }

  /** Tìm bãi trống gần đầu cầu: đủ chỗ cho bếp, cho người ngồi, và không có cây hay nhà che phía trước. */
  timCho() {
    const { nav } = this.g,
      kin = this.g.kin(),
      o = (x, z) => nav.free(x, z) && !kin(x, z);
    let best = null,
      bd = 1e9;
    for (let x = -9.4; x <= 8.6; x += O / 2)
      for (let z = -9.2; z <= 6; z += O / 2) {
        if (Math.abs(z - streamZ(x)) < 1.35 || Math.abs(z - 1.4 - streamZ(x)) < 0.9) continue;
        let d = Math.hypot(x + 3.6, (z + 0.8) * 0.9);
        if (d > bd) continue;
        d += Math.max(0, 1.5 - pathDist(x, z)) * 3;
        for (const [q, r] of [
          [SPOT.oven, 2.9],
          [SPOT.ga, 3],
          [SPOT.cow, 3.4],
          [SPOT.vac, 2],
          [SPOT.xe, 2],
        ])
          d += Math.max(0, r - Math.hypot(x - q.x, z - q.z)) * 2.4;
        if (d > bd) continue;
        if (
          ![
            [0, 0],
            [-0.75, 0],
            [0.75, 0],
            [0, -0.7],
            [0, 0.7],
            [1.2, 0.4],
            [-0.6, -0.6],
            [0.6, -0.6],
            [-0.6, 0.6],
            [0.6, 0.6],
          ].every(([a, b]) => o(x + a, z + b)) ||
          GHE.filter(([a, b]) => o(x + a, z + b)).length < 5
        )
          continue;
        for (const b of [1.4, 2.1, 2.8])
          for (const a of [-0.8, 0, 0.8]) {
            const k = kin(x + a, z + b);
            if (k) d += CAO.has(k) ? 1.6 : 0.3;
          }
        if (d < bd) {
          bd = d;
          best = [x, z];
        }
      }
    return best;
  }
  /** Tối nay ai ra ngồi: xoay vòng theo ngày, người to ngồi ngoài rìa. */
  chon() {
    const L = this.g.folk.all.filter((p) => p.on && p.ten !== 'molly' && HINH[`ngoi-${p.ten}`]),
      n = this.g.ngay() * 5;
    if (L.length < 3) return [];
    const ds = L.map((p, i) => [(i + L.length * 7 - (n % L.length)) % L.length, p])
        .sort((a, b) => a[0] - b[0])
        .slice(0, GHE.length)
        .map(([, p]) => p),
      to = ds.findIndex((p) => p.ten === 'hagrid');
    if (to > 0) ds.unshift(...ds.splice(to, 1));
    return ds;
  }
  dung() {
    if (this.ve3d) return;
    const { scene } = this.g,
      m = (frag, w, h, blend) =>
        new THREE.ShaderMaterial({
          uniforms: { uT: { value: 0 }, uK: { value: 0 }, uCo: { value: new THREE.Vector2(w, h) } },
          vertexShader: VERT,
          fragmentShader: frag,
          transparent: true,
          depthWrite: false,
          blending: blend,
        }),
      tam = new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0);
    this.lua = new THREE.Mesh(tam, m(LUA_FRAG, 1.5, 1.34, THREE.NormalBlending));
    this.hao = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m(QUANG_FRAG, 4.6, 4.2, THREE.AdditiveBlending));
    this.nen = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
      new THREE.ShaderMaterial({
        uniforms: { uK: { value: 0 } },
        vertexShader:
          'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
        fragmentShader: QUANG_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        polygonOffset: true,
        polygonOffsetFactor: -6,
        polygonOffsetUnits: -6,
      }),
    );
    this.nen.scale.set(8.4, 1, 6.6);
    this.lua.renderOrder = 3;
    this.hao.renderOrder = 4;
    this.nen.renderOrder = 1;
    for (const q of [this.lua, this.hao, this.nen]) {
      q.frustumCulled = false;
      q.visible = false;
      scene.add(q);
    }
    this.ve3d = true;
  }
  /** Mời từng người ra chỗ ngồi. Bác Hagrid ngồi thì bỏ ghế ngay sau lưng bác, vì bác che hết người đó. */
  moi() {
    const ds = this.chon(),
      [x, z] = this.o,
      o = GHE.filter(([a, b]) => this.g.nav.free(x + a, z + b)),
      thuTu = [0, 5, 1, 4, 2, 3]
        .filter((i) => i !== 1 || ds[0]?.ten !== 'hagrid')
        .map((i) => GHE[i])
        .filter((v) => o.includes(v));
    this.ngoi = ds.slice(0, thuTu.length).map((p, i) => ({ p, o: thuTu[i], den: false }));
  }
  /** Đứng dậy, ai về chỗ nấy. */
  tan() {
    for (const { p } of this.ngoi)
      if (p.sh?.k === 'lua') {
        p.lam = null;
        this.g.nha(p);
      }
    this.ngoi = [];
  }
  /** Tắt ngay, khi đổi sang xem trại khác. */
  don() {
    this.tan();
    this.k = 0;
    this.o = null;
    this.vuong = false;
    this.cho = 1;
    LUA.value.w = 0;
    if (this.bep) this.bep.visible = false;
    if (this.ve3d) for (const q of [this.lua, this.hao, this.nen]) q.visible = false;
  }
  /** Đốm lửa bay lên khi người chơi chạm vào bếp. */
  chao() {
    if (!this.dang) return null;
    const [x, z] = this.o;
    for (let i = 0; i < 26; i++) this.tan1(x, z, 1.6);
    this.g.tieng(1);
    const L = this.ngoi.filter((q) => q.den);
    return L.length ? L[Math.floor(Math.random() * L.length)].p.ten : null;
  }
  tan1(x, z, v = 1) {
    this.g.bits.add(
      x + (Math.random() - 0.5) * 0.4,
      0.55 + groundY(x, z),
      z,
      (Math.random() - 0.5) * 0.7 * v,
      (1.1 + Math.random() * 1.2) * v,
      (Math.random() - 0.5) * 0.4,
      0.022,
      0.022,
      0.022,
      Math.random() < 0.5 ? '#ffb23e' : '#ff7a24',
      1.1 + Math.random(),
      -0.4,
    );
  }

  update(dt, now, dem, nghi) {
    const S = this.g.S(),
      toi = S.stage >= 4 && S.weather !== 'mua' && (this.o ? dem > 0.24 : dem > 0.36);
    if (toi && !this.o && !nghi && (this.cho -= dt) < 0) {
      this.cho = 6;
      if (this.chon().length) {
        if (!this.bep)
          this.g
            .mo()
            .then((b) => {
              this.bep = b;
            })
            .catch(() => {
              this.cho = 60;
            });
        else {
          const o = this.timCho();
          if (o) {
            this.dung();
            this.o = o;
            const y = groundY(...o);
            this.bep.position.set(o[0], y, o[1]);
            this.lua.position.set(o[0], y + 0.1, o[1] + 0.34);
            this.hao.position.set(o[0], y + 0.7, o[1]);
            this.nen.position.set(o[0], y + 0.05, o[1]);
            this.moi();
          } else this.cho = 45;
        }
      }
    }
    if (!this.o) return;
    /* người chơi vừa đặt món gì vào giữa bếp thì dọn bếp, lát nữa tìm chỗ khác */
    if ((this.xet = (this.xet ?? 0) - dt) < 0) {
      this.xet = 1.5;
      const kin = this.g.kin();
      if (
        [
          [0, 0],
          [-0.7, 0],
          [0.7, 0],
        ].some(([a, b]) => kin(this.o[0] + a, this.o[1] + b))
      )
        this.vuong = true;
    }
    const bo = !toi || this.vuong;
    if (bo && this.ngoi.length) this.tan();
    this.k += ((bo ? 0 : 1) - this.k) * Math.min(1, dt * (bo ? 1.6 : 0.9));
    if (bo && this.k < 0.03) {
      this.k = 0;
      this.o = null;
      this.vuong = false;
      this.cho = 3;
      for (const q of [this.bep, this.lua, this.hao, this.nen]) q.visible = false;
      LUA.value.w = 0;
      return;
    }
    const chay = this.k * (0.86 + 0.09 * Math.sin(now * 9.1) + 0.06 * Math.sin(now * 14.7 + 2)),
      len = Math.min(1, this.k * 2.2);
    for (const q of [this.bep, this.lua, this.hao, this.nen]) q.visible = true;
    this.bep.scale.setScalar(Math.max(0.02, len));
    this.lua.material.uniforms.uT.value = now;
    this.lua.material.uniforms.uK.value = Math.min(1, this.k * 1.1);
    this.hao.material.uniforms.uK.value = chay * 0.34 * Math.min(1, dem * 1.6);
    this.nen.material.uniforms.uK.value = chay * 0.62 * Math.min(1, dem * 1.5);
    LUA.value.set(this.o[0], groundY(...this.o) + 0.5, this.o[1] + 0.5, chay * 0.62 * Math.min(1, dem * 1.4));
    if (Math.random() < dt * 5 * this.k) this.tan1(...this.o);
    if (Math.random() < dt * 2.2 * this.k)
      this.g.bits.add(
        this.o[0] + (Math.random() - 0.5) * 0.2,
        1.5,
        this.o[1],
        0.12,
        0.45,
        0,
        0.05,
        0.05,
        0.05,
        '#8d8794',
        1.6,
        -0.1,
      );
    if ((this.no -= dt) < 0) {
      this.no = 0.5 + Math.random() * 1.9;
      this.g.tieng(this.k * 0.5);
    }
    if (nghi || bo) return;
    for (const q of this.ngoi) {
      const { p, o } = q;
      if (!p.on || p.pop < 1 || p.duoi || q.thoi) {
        q.den = false;
        continue;
      }
      const x = this.o[0] + o[0],
        z = this.o[1] + o[1];
      if (p.sh.k !== 'lua') {
        p.lam = p.vac = p.den = null;
        p.way = null;
        p.sh = { k: 'lua', t: 0 };
        q.den = false;
      }
      if (p.way) {
        q.den = false;
        continue;
      }
      if (Math.hypot(p.x - x, p.z - z) > 0.4) {
        q.den = false;
        p.lam = null;
        if (!this.g.nav.free(x, z)) {
          q.thoi = true;
          this.g.nha(p);
        } else this.g.di(p, x, z);
        continue;
      }
      q.den = true;
      p.s.flip = o[0] < 0 ? 1 : -1;
      p.lam = `ngoi-${p.ten}`;
    }
  }
}

/** Chuyện kể bên lửa, chỉ nghe được khi người đó đang ngồi quanh bếp. */
export const LOI_LUA = {
  arthur: [
    'Người Muggle nhóm lửa bằng que quẹt. Quẹt một cái, có lửa! Mà họ gọi đó là bình thường.',
    'Cái đèn pin này có hai cục pin. Bác đặt tên cho cả hai rồi.',
    'Lửa nhỏ thôi cháu ạ. Lửa nhỏ thì ngồi sát nhau hơn.',
  ],
  ron: [
    'Tớ thắng hai ván liền. Đối thủ là tớ, mà tớ cũng giỏi đấy chứ.',
    'Có ai nướng bánh mì không? Tớ hỏi hộ cái bụng.',
    'Kể chuyện ma cũng được, miễn con ma không có tám chân.',
  ],
  fred: [
    'Que pháo này cháy được tới sáng. Lần thử trước cháy tới thứ Năm.',
    'Tớ kể chuyện ma nhé. Ngày xưa có một anh tên Percy rất thích nội quy.',
    'Nhìn lửa lâu là thấy ý tưởng. Tớ vừa thấy ba cái, mẹ sẽ ghét cả ba.',
  ],
  george: [
    'Chuyện này cười muốn xỉu. Khoan, để tớ cười xong đã rồi kể.',
    'Fred bỏ gì vào lửa đấy? Sao khói lại hát?',
    'Ngồi cạnh Hagrid là kín gió nhất. Tớ đặt chỗ này rồi.',
  ],
  percy: [
    'Báo hôm nay không có tin gì. Đó là loại tin tôi thích nhất.',
    'Tôi định về phòng lúc chín giờ. Tôi đã định như thế ba lần rồi.',
    'Trà nguội rồi. Không sao, chuyện còn nóng.',
  ],
  charlie: [
    'Anh gọt con rồng này cho đứa nhỏ ở trại rồng. Nó thích ngậm đồ gỗ.',
    'Lửa trại hiền thật. Lửa ở chỗ anh thì biết đuổi theo người.',
    'Nghe củi nổ lách tách là anh buồn ngủ. Ở Romania nghe tiếng đó là anh chạy.',
  ],
  bill: [
    'Bài này anh học ở Ai Cập. Khúc sau anh quên nên sáng nào cũng khác.',
    'Ai hát đi. Percy cũng được, anh đánh to hơn cho.',
    'Đi xa bao nhiêu nước, anh vẫn nhớ đúng mùi khói này.',
  ],
  ginny: [
    'Suỵt, nó vừa ngủ. Nó mơ thấy sâu, chân cứ bới bới.',
    'Kể chuyện gì có chổi bay đi. Đừng có công chúa ngủ, tớ muốn cô ấy bay cơ.',
    'Mai tớ dậy sớm nhất. Tối nay tớ ngủ sau cùng. Cả hai luôn.',
  ],
  harry: [
    'Hồi trước giờ này tớ nằm đếm tiếng tủ kêu. Giờ tớ đếm sao.',
    'Ca cao bác Molly pha ngọt lắm. Tớ uống chậm cho nó lâu hết.',
    'Chưa ai bảo đi ngủ cả. Tớ thích lắm, đừng nhắc họ nhé.',
  ],
  hermione: [
    'Còn hai trang nữa là hết chương. Chương sau ngắn lắm. Chương sau nữa cũng ngắn.',
    'Ánh lửa này đọc được đấy, chỉ là chữ cứ nhảy múa.',
    'Trong sách có kể người xưa ngồi quanh lửa rồi thành một nhà. Đúng y vậy.',
  ],
  luna: [
    'Lửa đang kể chuyện lúc nó còn là cái cây.',
    'Đốm lửa bay lên là đi thăm mấy ngôi sao. Chúng là bà con mà.',
    'Tớ kết vòng hoa này cho bóng của cậu. Bóng cậu tối nay đẹp lắm.',
  ],
  hagrid: [
    'Khăn này cho Na Uy. Cổ nó ngắn mà bác đan hơi quá tay.',
    'Rừng về đêm hiền lắm, cháu ạ. Chỉ có mấy đứa hay bị hiểu lầm thôi.',
    'Bác ngồi xa lửa một chút. Bộ râu này cháy một lần rồi, nhớ mãi.',
  ],
  fleur: [
    'Ở nhà em, tối nào bà cũng kể chuyện sông. Ở đây tối nào cũng có người cướp lời.',
    'Trà của bác Molly đặc thật. Em bắt đầu quen, rồi bắt đầu nhớ.',
    'Khói cứ bay theo em. Bill bảo khói cũng biết chọn chỗ ngồi.',
  ],
};
