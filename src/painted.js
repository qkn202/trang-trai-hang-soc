// Hình vẽ tay 2D HD đứng trong cảnh 3D: tấm hình luôn quay về máy quay, bóng đổ và màu nắng lấy từ mặt trời của cảnh.
import * as THREE from '../vendor/three.min.js';
import { lerp, clamp } from './kit.js';

import { HINH } from './hinh.js';
import { tex, taiDo } from './tudo.js';
import { KHOP, BUOC } from './khop.js';
/** Ba người này được vẽ đầu nhỏ (4,5 đầu một thân) trong khi cả nhà chừng 3 tới 3,5: phóng đầu cho cùng một kiểu vẽ. */
const DAU_TO = { bill: 0.24, fleur: 0.24, percy: 0.2 };
export { HINH, SANG, tex };

export const ICONS = {
  lua: 'assets/lua.webp',
  dau: 'assets/dau.webp',
  bi: 'assets/bi.webp',
  molly: 'assets/mat-molly.webp',
  arthur: 'assets/mat-arthur.webp',
  ron: 'assets/mat-ron.webp',
  ...Object.fromEntries(
    ['ginny', 'fred', 'george', 'percy', 'charlie', 'bill', 'harry', 'hermione', 'luna', 'hagrid'].map((k) => [
      k,
      `assets/mat-${k}.webp`,
    ]),
  ),
};
const muon = {};
/** Trước khi vào trại chỉ tải dáng thường của những ai đang có mặt (can); dáng khác và người chưa về tải sau. Hình chưa có thì tên cũng chưa có trong bảng HINH. */
const DAU = ['molly-chao', 'molly-nau', 'molly-lo', 'lun-chay', 'cu-dau', 'ga-dung', 'may', 'bo'];
export async function loadArt(can = []) {
  for (const n of Object.keys(HINH))
    if (!DAU.includes(n) && !can.includes(n)) {
      muon[n] = HINH[n];
      delete HINH[n];
    }
  await Promise.all([
    ...Object.keys(HINH).map((n) => taiDo(n, HINH[n])),
    ...['lua', 'molly'].map((k) => {
      const i = new Image();
      i.src = ICONS[k];
      return i.decode();
    }),
  ]);
}
/** Phần hình còn lại của loadArt và các hình nhỏ. Tải hỏng thì thử lại hai lần, vì thiếu hình này thì người đó không hiện ra được. */
export async function loadArtSau() {
  await Promise.all(
    Object.keys(muon).map(async (n) => {
      for (let i = 0; ; i++)
        try {
          await taiDo(n, muon[n]);
          delete muon[n];
          return;
        } catch (e) {
          if (i > 1) throw e;
          await new Promise((ok) => setTimeout(ok, 1500 * (i + 1)));
        }
    }),
  );
  for (const s of [...Object.values(ICONS), 'assets/dongho.webp']) {
    const i = new Image();
    i.src = s;
    i.decode().catch(() => 0);
  }
}

const LIGHT = { value: new THREE.Color(1, 1, 1) },
  SANG = LIGHT,
  WARM = { value: new THREE.Vector4(0, 0, 0, 0) };
/** Ánh lửa trại hắt lên người ngồi quanh: chỗ đặt lửa và độ mạnh, do luatrai.js ghi. */
export const LUA = { value: new THREE.Vector4(0, 0, 0, 0) };
/** Mặt trời của cảnh cho hình vẽ: hướng, màu viền nắng, màu trong bóng râm, bản đồ bóng đổ và phép chiếu của nó. */
const NANG = {
  uNangD: { value: new THREE.Vector3(-0.5, 0.75, 0.4) },
  uNangM: { value: new THREE.Color(0, 0, 0) },
  uRam: { value: new THREE.Color(1, 1, 1) },
  uBongDo: { value: null },
  uBongM: { value: new THREE.Matrix4() },
  uBongK: { value: 0 },
};
const VERT = `
  uniform float uSpin, uFlip, uBend, uSquash, uStep, uChan, uHong, uPhase, uNod; uniform vec4 uJoint, uCo, uBuoc; uniform vec2 uSize, uFoot; uniform float uGat, uTho, uTo;
  attribute float aCot; varying vec2 vUv, vNang; varying float vWarm, vRam; uniform vec4 uWarm, uLua; uniform vec3 uNangD; uniform mat4 uBongM; uniform float uBongK; uniform highp sampler2DShadow uBongDo;
  #include <fog_pars_vertex>
  void main() {
    vec2 diem = uv; float khe = floor(uBuoc.x * 36. + .5) / 36.; if (uBuoc.z > 0. && abs(diem.x - khe) < .001) diem.x = uBuoc.x; // mép cột gần nhất dời về đúng khe hai chân
    vUv = diem; vec2 p = vec2(diem.x - uFoot.x, diem.y - uFoot.y);
    /* khớp: phần đầu bò cúi xuống, hoặc tay cầm muôi vẫy, quay quanh một điểm */
    float m = uJoint.z < 0. ? smoothstep(uJoint.x + .1, uJoint.x - .1, diem.x) : uJoint.z > 1.5 ? smoothstep(uJoint.x - .06, uJoint.x + .04, diem.x) : 1.; m *= smoothstep(uJoint.y - uJoint.w, uJoint.y + uJoint.w, diem.y);
    vec2 j = uJoint.xy - uFoot, d = p - j; float a = uNod * m; p = j + mat2(cos(a), sin(a), -sin(a), cos(a)) * d;
    /* bước đi: chân sau khép tới rồi vượt lên thành chân trước. Hai giày giống nhau nên khép vào mở ra là đủ một bước; chân đang đưa tới thì nhấc khỏi đất, giày không bị kéo méo */
    if (uBuoc.z > 0.) { float co = min(.1, uBuoc.y * .55), k = clamp((uBuoc.y - diem.y) / (uBuoc.y - co), 0., 1.), s = aCot > khe ? 1. : -1., nua = cos(uBuoc.w) * sin(uBuoc.w) > 0. ? -1. : 1.; p.x += s * uBuoc.z * (abs(cos(uBuoc.w)) - 1.) * .94 * k; p.y += s == nua ? .035 * k * abs(sin(uBuoc.w)) : 0.; }
    /* đầu nghiêng quanh cổ, ngực phồng nhẹ theo nhịp thở; tay giơ bên cạnh đầu đứng yên */
    float mc = smoothstep(uCo.y - .035, uCo.y + .06, diem.y) * (1. - smoothstep(uCo.w, uCo.w + .16, abs(diem.x - uCo.z))) * uGat; vec2 dc = (diem - uCo.xy) * uSize;
    p += (vec2(cos(mc) * dc.x - sin(mc) * dc.y, sin(mc) * dc.x + cos(mc) * dc.y) - dc) / uSize;
    p += (diem - uCo.xy) * uTo * smoothstep(uCo.y - .01, uCo.y + .07, diem.y) * (1. - smoothstep(uCo.w, uCo.w + .2, abs(diem.x - uCo.z))); // đầu to thêm quanh khớp cổ
    p.x += (diem.x - uCo.x) * uTho * smoothstep(.3, .5, diem.y) * (1. - smoothstep(uCo.y - .1, uCo.y, diem.y));
    p.x += uStep * sin(uPhase + diem.x * 17.) * (1. - smoothstep(.0, .36, diem.y));
    p.x -= (diem.x - uHong) * uChan * (1. - smoothstep(.12, .42, diem.y)); // chân khép vào, mở ra quanh hông
    p.x += uBend * p.y * p.y; p.y *= uSquash; p.x *= uFlip * (2. - uSquash); p *= uSize;
    vec2 mid = vec2(0., (.5 - uFoot.y) * uSize.y); p = mid + mat2(cos(uSpin), sin(uSpin), -sin(uSpin), cos(uSpin)) * (p - mid);
    vec3 o = (modelMatrix * vec4(0., 0., 0., 1.)).xyz;
    vec3 R = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), Up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
    vec4 mvPosition = viewMatrix * vec4(o + R * p.x + Up * p.y, 1.); gl_Position = projectionMatrix * mvPosition;
    /* độ sâu tính như tấm hình dựng đứng, để không lún vào nhà và hàng rào phía sau */
    vec4 up = projectionMatrix * viewMatrix * vec4(o + R * p.x + vec3(0., p.y * 1.25, 0.), 1.); gl_Position.z = up.z / up.w * gl_Position.w;
    /* hướng nắng tính theo tấm hình, để tô khối và viền sáng đúng phía mặt trời */
    vNang = vec2(dot(uNangD, R)*(uFlip < 0. ? -1. : 1.), dot(uNangD, Up)*.8); vNang /= max(length(vNang), .2); vNang /= uSize;
    /* đứng trong bóng nhà, bóng cây thì người cũng râm: hỏi bản đồ bóng ở đúng chỗ đó, nhích về phía nắng để không tự che mình */
    vRam = 0.; if (uBongK > 0.) { vec3 q = o + R*p.x*.8 + vec3(0., max(p.y, .02)*1.05, 0.) + vec3(uNangD.x, 0., uNangD.z)*.62; vec4 s = uBongM*vec4(q, 1.); s.xyz /= s.w; if (all(greaterThan(s.xy, vec2(.004))) && all(lessThan(s.xy, vec2(.996))) && s.z < 1.) vRam = (1. - texture(uBongDo, vec3(s.xy, s.z - .002)))*uBongK; }
    vWarm = uWarm.w / (1. + dot(o - uWarm.xyz, o - uWarm.xyz) * .09) + uLua.w / (1. + dot(o - uLua.xyz, o - uLua.xyz) * .22);
    #include <fog_vertex>
  }`;
const FRAG = `
  uniform sampler2D map; uniform float uCat, uNham; uniform vec4 uMat; uniform vec2 uMi; uniform vec3 uLight, uDa, uNangM, uRam; varying vec2 vUv, vNang; varying float vWarm, vRam;
  #include <common>
  #include <fog_pars_fragment>
  void main() {
    vec4 c = texture2D(map, vUv); if (c.a < .08 || vUv.y < uCat) discard;
    if (uNham > .02) for (int i = 0; i < 2; i++) { // mí khép từ trên xuống, bờ mi là một nét cong
      vec2 q = (vUv - (i == 0 ? uMat.xy : uMat.zw)) / uMi; float d = length(q); if (d > 1.12) continue; float v = mix(1.15, -.42, uNham) + .3 * q.x * q.x;
      c.rgb = mix(c.rgb, uDa * .9, (1. - smoothstep(.92, 1.12, d)) * smoothstep(v - .06, v + .06, q.y));
      c.rgb = mix(c.rgb, vec3(.045, .013, .008), .85 * (1. - smoothstep(.1, .2, abs(q.y - v))) * (1. - smoothstep(.83, .98, abs(q.x))));
    }
    float foot = mix(.78, 1., smoothstep(.0, .3, vUv.y));
    /* hình vẽ phẳng được nắn khối bằng chính đường viền của nó: bản mờ của độ đục nghiêng về phía nào thì mặt quay về phía đó */
    float khoi = textureLod(map, vUv - vNang*.085, 4.2).a - textureLod(map, vUv + vNang*.085, 4.2).a, toi = smoothstep(-.05, -.62, khoi), mep = clamp(c.a - textureLod(map, vUv + vNang*.022, 1.6).a, 0., 1.)*smoothstep(.02, .3, khoi);
    float ram = clamp(vRam, 0., 1.); vec3 sang = mix(uLight*mix(vec3(1.), vec3(.70,.70,.84), toi*.72)*(1. + .10*smoothstep(.05,.6,khoi)), uLight*uRam, ram);
    gl_FragColor = vec4(c.rgb * foot * (sang + vec3(1., .62, .3) * vWarm) + (c.rgb*.75 + .12)*uNangM*mep*(1. - ram), c.a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }`;
/** Tấm hình chia cột, mỗi cột có đỉnh riêng (aCot: giữa cột), nên cắt rời được hai chân ngay ở khe. */
const COT = 36,
  HANG = 22,
  tam = () => {
    const P = [],
      U = [],
      C = [],
      I = [];
    for (let i = 0; i < COT; i++)
      for (let j = 0; j <= HANG; j++)
        for (const q of [0, 1]) {
          const x = (i + q) / COT,
            y = j / HANG;
          P.push(x - 0.5, y - 0.5, 0);
          U.push(x, y);
          C.push((i + 0.5) / COT);
          if (j < HANG && !q) {
            const a = (i * (HANG + 1) + j) * 2;
            I.push(a, a + 1, a + 3, a, a + 3, a + 2);
          }
        }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
    g.setAttribute('aCot', new THREE.Float32BufferAttribute(C, 1));
    g.setIndex(I);
    return g;
  };
const quad = tam(),
  upright = new THREE.PlaneGeometry(1, 1),
  spot = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);

/** Hướng nhìn hiện giờ quanh trục đứng, để vệt bóng dưới chân nằm ngang theo màn hình. */
export const HUONG = { v: 0.23 };
export class Sprite {
  /** h: chiều cao trên màn hình; foot: điểm chạm đất trong hình; joint: [x, y, bên (-1 trái, 2 phải), độ mềm] của khớp quay; bong: có bóng dưới chân hay không. */
  constructor(
    scene,
    name,
    { h = HINH[name][0], foot = HINH[name].slice(1), joint = [0.5, 0.5, 1, 0.1], bong = true } = {},
  ) {
    const t = tex[name],
      w = h * (t.image.width / t.image.height);
    this.h = h;
    this.w = w;
    this.foot = foot;
    this.flip = 1;
    this.scene = scene;
    this.u = {
      map: { value: t },
      uLight: LIGHT,
      uWarm: WARM,
      uLua: LUA,
      ...NANG,
      uCat: { value: 0 },
      uSpin: { value: 0 },
      uTo: { value: 0 },
      uFlip: { value: 1 },
      uBend: { value: 0 },
      uSquash: { value: 1 },
      uStep: { value: 0 },
      uChan: { value: 0 },
      uHong: { value: 0.5 },
      uPhase: { value: 0 },
      uNod: { value: 0 },
      uJoint: { value: new THREE.Vector4(...joint) },
      uCo: { value: new THREE.Vector4() },
      uBuoc: { value: new THREE.Vector4() },
      uGat: { value: 0 },
      uTho: { value: 0 },
      uNham: { value: 0 },
      uMat: { value: new THREE.Vector4() },
      uMi: { value: new THREE.Vector2(1, 1) },
      uDa: { value: new THREE.Color() },
      uSize: { value: new THREE.Vector2(w, h) },
      uFoot: { value: new THREE.Vector2(...foot) },
      ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog),
    };
    this.mesh = new THREE.Mesh(
      quad,
      new THREE.ShaderMaterial({
        uniforms: this.u,
        vertexShader: VERT,
        fragmentShader: FRAG,
        transparent: true,
        fog: true,
        side: THREE.DoubleSide,
      }),
    );
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 2;
    /* tấm dựng đứng vô hình, xoay mặt về phía mặt trời, chỉ để đổ bóng đúng dáng */
    this.cast = new THREE.Mesh(
      upright,
      new THREE.MeshBasicMaterial({
        map: t,
        alphaTest: 0.5,
        colorWrite: false,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    );
    this.cast.castShadow = true;
    /* vệt tối dưới chân, để buổi trưa nắng đứng bóng hình vẫn bám đất */
    this.dot = new THREE.Mesh(
      spot,
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
        vertexShader:
          'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
        uniforms: { uNangD: NANG.uNangD, uXoay: { value: 0 } },
        fragmentShader:
          'uniform vec3 uNangD; uniform float uXoay; varying vec2 vUv; void main() { /* lõi đậm ngay dưới giày, quầng mềm ngả theo hướng bóng */ vec2 q = (vUv - .5)*2., s = -uNangD.xz; s = vec2(cos(uXoay)*s.x - sin(uXoay)*s.y, -(sin(uXoay)*s.x + cos(uXoay)*s.y)); float loi = smoothstep(.62, .12, length(q*vec2(1.15,1.5))), quang = smoothstep(1., .1, length(q - s*.24)*1.18); gl_FragColor = vec4(.045, .075, .07, max(loi*.62, quang*.36)); }',
      }),
    );
    this.dot.scale.set(w * 1.08, 1, Math.min(w, h) * 0.56);
    this.dot.renderOrder = 1;
    scene.add(this.mesh, this.cast, this.dot);
    this.bong = bong;
    this.ten = name;
    this.k = 1;
    this.visible = true;
    this.khop();
  }
  /** Lấy khớp cổ và chỗ mắt của dáng đang dùng; dáng không có trong bảng (gà, cú, mây) thì đầu và mắt đứng yên. */
  khop() {
    const k = KHOP[this.ten],
      u = this.u,
      b = BUOC[this.ten];
    this.sai = b ? b[2] * this.w : 0;
    if (b) u.uBuoc.value.set(b[0], b[1], b[2], u.uBuoc.value.w);
    else u.uBuoc.value.set(0, 0, 0, 0);
    this.bien = k ? k[4] : 0;
    u.uTo.value = k ? (DAU_TO[this.ten.split('-').pop()] ?? 0) : 0;
    this.coMat = !!k && k.length > 5;
    u.uCo.value.set(...(k ? k.slice(0, 4) : [0.5, 2, 0.5, 0.5]));
    if (!k) u.uGat.value = u.uTho.value = 0;
    if (!this.coMat) {
      u.uNham.value = 0;
      return;
    }
    u.uMat.value.set(...k.slice(5, 9));
    u.uMi.value.set(k[9], k[10]);
    u.uDa.value.setRGB(k[11], k[12], k[13]);
  }
  get visible() {
    return this.mesh.visible;
  }
  set visible(v) {
    this.mesh.visible = this.cast.visible = v;
    this.dot.visible = v && this.bong;
  }
  /** Đổi sang hình khác (bước đi, mổ thóc) hoặc bộ đồ khác của cùng dáng, giữ nguyên chỗ đứng. */
  use(name, h = HINH[name]?.[0]) {
    const t = tex[name];
    if (!t || !HINH[name] || t === this.u.map.value) return;
    this.ten = name;
    this.foot = HINH[name].slice(1);
    this.u.uFoot.value.set(...this.foot);
    this.u.map.value = this.cast.material.map = t;
    this.h = h;
    this.w = h * (t.image.width / t.image.height);
    this.grow(this.k);
    this.khop();
  }
  /** Đầu phóng to thì đỉnh đầu cao thêm chừng này (theo chiều cao hình): bong bóng lời thoại dựa vào đây. */
  get dauThem() {
    return this.u.uTo.value * (1 - this.u.uCo.value.y);
  }
  grow(k) {
    this.k = k;
    this.u.uSize.value.set(this.w * k, this.h * k);
  }
  place(x, y, z, sun, hop = 0) {
    this.dot.position.set(x + (0.5 - this.foot[0]) * this.w * this.flip, y + 0.03, z - 0.02);
    this.dot.rotation.y = this.dot.material.uniforms.uXoay.value = HUONG.v;
    this.mesh.position.set(x, y + hop, z);
    {
      const f = this.u.uFlip;
      f.value += (this.flip - f.value) * 0.3;
      if (Math.abs(f.value) < 0.84 || f.value * this.flip < 0) f.value = 0.84 * this.flip;
    }
    /* quay mặt thì lật ngay trong một khung hình rồi nở ra, không bao giờ mỏng như tờ giấy */ const H =
      this.h * 1.12 * this.k;
    this.cast.scale.set(this.w * this.flip * this.k, H, 1);
    this.cast.rotation.y = Math.atan2(sun.x, sun.z);
    this.cast.position.set(x, y + hop + H * (0.5 - this.foot[1]), z);
  }
}

/** Màu nắng của cảnh so với buổi trưa, để hình vẽ sáng tối cùng giờ với cảnh 3D. */
const noon = new THREE.Color(0, 0, 0),
  tmp = new THREE.Color(),
  tmp2 = new THREE.Color(),
  tmp3 = new THREE.Color(),
  at = new THREE.Vector3();
const mixLight = (o, L) =>
  o
    .copy(L.hemi.color)
    .multiplyScalar(L.hemi.intensity * 0.62)
    .add(tmp.copy(L.hemi.groundColor).multiplyScalar(L.hemi.intensity * 0.3))
    .add(tmp.copy(L.sun.color).multiplyScalar(L.sun.intensity * 0.62));
export function shareLight(L, warm) {
  if (!noon.r) {
    const c = (h) => new THREE.Color(h);
    mixLight(noon, {
      hemi: { color: c('#cfe6ff'), groundColor: c('#8f9a5c'), intensity: 1.85 },
      sun: { color: c('#fff0cf'), intensity: 3.5 },
    });
  }
  mixLight(LIGHT.value, L);
  const o = LIGHT.value;
  for (const k of ['r', 'g', 'b']) o[k] = 0.9 * Math.pow(clamp(o[k] / noon[k], 0, 1.1), 0.88);
  /* đậm màu nắng chiều và màu trăng thêm một chút, vì hình vẽ vốn đã có sẵn sáng tối */
  const grey = (o.r + o.g + o.b) / 3;
  for (const k of ['r', 'g', 'b']) o[k] = Math.max(0, grey + (o[k] - grey) * 1.15);
  warm.getWorldPosition(at);
  WARM.value.set(at.x, at.y, at.z, warm.intensity / 34);
  /* nắng hắt viền; trong râm thì chỉ còn ánh trời */
  const I = L.sun.intensity,
    b = L.sun.shadow,
    dem = L.night ?? 0;
  NANG.uNangD.value.copy(L.sun.position).sub(L.sun.target.position).normalize();
  NANG.uNangM.value.copy(L.sun.color).multiplyScalar(clamp(I / 3.5) * lerp(0.62, 0.5, dem));
  mixLight(tmp2, { hemi: L.hemi, sun: { color: L.sun.color, intensity: 0 } });
  mixLight(tmp3, L);
  for (const k of ['r', 'g', 'b']) NANG.uRam.value[k] = lerp(clamp(tmp2[k] / Math.max(tmp3[k], 0.01)), 1, 0.36);
  const sau = b.map?.depthTexture;
  NANG.uBongDo.value = sau?.compareFunction ? sau : null;
  NANG.uBongM.value.copy(b.matrix);
  NANG.uBongK.value = NANG.uBongDo.value ? 1 : 0;
}

export class PaintedCow {
  constructor(scene, cow) {
    this.cow = cow;
    this.s = new Sprite(scene, 'bo', { h: 1.95, foot: [0.52, 0.07], joint: [0.44, 0.47, -1, 0.08] });
    this.last = cow.pos.clone();
    this.go = 0;
    this.nod = 0;
  }
  update(dt, now, sun) {
    const c = this.cow,
      u = this.s.u,
      vx = c.pos.x - this.last.x,
      vz = c.pos.z - this.last.z,
      v = Math.hypot(vx, vz) / Math.max(dt, 1e-3);
    this.last.copy(c.pos);
    c.g.visible = false;
    /* hình vẽ quay mặt sang trái, đi sang phải thì lật lại */
    if (v > 0.1 && Math.abs(vx) > Math.abs(vz) * 0.35) this.s.flip = vx > 0 ? -1 : 1;
    this.go += ((v > 0.1 ? 1 : 0) - this.go) * Math.min(1, dt * 6);
    u.uStep.value = this.go * 0.022;
    u.uPhase.value = now * 7;
    const want =
      c.joy > 0
        ? -0.1 - Math.sin(now * 12) * 0.05
        : c.anCo
          ? (0.75 + Math.sin(now * 8) * 0.07) * 0.42
          : clamp(c.head.rotation.x, 0, 1) * 0.42;
    this.nod += (want - this.nod) * Math.min(1, dt * (c.anCo ? 9 : 6));
    u.uNod.value = this.nod;
    u.uSquash.value = 1 + Math.sin(now * 1.8) * 0.008 - c.lie * 0.1;
    this.s.place(c.pos.x, 0, c.pos.z, sun, Math.max(0, c.g.position.y) + this.go * Math.abs(Math.sin(now * 7)) * 0.03);
  }
}
