// Nhà cửa dựng trong Blender: lưới gọn cộng ba tấm ảnh đã nướng (màu, độ gồ ghề, bóng khe kẽ). Nắng, đêm, tuyết vẫn do game tính.
import * as THREE from '../vendor/three.min.js';
import { U } from './kit.js';
import { taiHinh } from './taihinh.js';

const picture = (url, srgb = false) => taiHinh(url, { srgb, muot: 8 });

/** mau: màu sơn. noi: độ gồ ghề. mat: R bóng khe kẽ, G chỗ phát sáng ban đêm, B chỗ tuyết bám được. */
const LUOI = {
  nha: () => import('../assets/nha/luoi.js'),
  vuon: () => import('../assets/vuon/luoi.js'),
  kyniem: () => import('../assets/kyniem/luoi.js'),
  suasang: () => import('../assets/suasang/luoi.js'),
  hoimua: () => import('../assets/hoimua/luoi.js'),
  chuongba: () => import('../assets/chuongba/luoi.js'),
  hoican: () => import('../assets/hoican/luoi.js'),
  bepmolly: () => import('../assets/bepmolly/luoi.js'),
  bansuoi: () => import('../assets/bansuoi/luoi.js'),
  cuoi: () => import('../assets/cuoi/luoi.js'),
  anh: () => import('../assets/anh/luoi.js'),
  floo: () => import('../assets/floo/luoi.js'),
  giong: () => import('../assets/giong/luoi.js'),
  moccap: () => import('../assets/moccap/luoi.js'),
  luatrai: () => import('../assets/luatrai/luoi.js'),
  khudat: () => import('../assets/khudat/luoi.js'),
  trangtri: () => import('../assets/trangtri/luoi.js'),
  lon1: () => import('../assets/lon1/luoi.js'),
  lon2: () => import('../assets/lon2/luoi.js'),
  mairom: () => import('../assets/mairom/luoi.js'),
  maivay: () => import('../assets/maivay/luoi.js'),
  maico: () => import('../assets/maico/luoi.js'),
  xom1: () => import('../assets/xom1/luoi.js'),
  xom2: () => import('../assets/xom2/luoi.js'),
  minphale: () => import('../assets/minphale/luoi.js'),
  tetqua: () => import('../assets/tetqua/luoi.js'),
  tet: () => import('../assets/tet/luoi.js'),
  hog1: () => import('../assets/hog1/luoi.js'),
  hogqua: () => import('../assets/hogqua/luoi.js'),
};
/** Bản khác của cùng một vật liệu, dùng chung mọi thông số với bản gốc nên không tốn gì khi chưa dùng. xuyen: thủng lỗ li ti theo uMo để nhìn qua. mau: đổi màu từng vùng theo uVung. */
export function bienThe(goc, xuyen, mau) {
  const k = (xuyen ? 1 : 0) + (mau ? 2 : 0);
  return k ? ((goc.bt ??= [])[k] ??= bakedMat(null, goc, k)) : goc;
}
export function bakedMat(anh, goc, k = 0) {
  const { mau, noi, mat, pbr } = anh ?? { mau: goc.map, noi: goc.normalMap };
  const m = new THREE.MeshStandardMaterial({
    map: mau,
    normalMap: noi,
    normalScale: new THREE.Vector2(1.22, 1.22),
    roughness: 1.0,
    metalness: 1.0,
    envMapIntensity: 1.0,
  });
  if (k) m.defines = { ...(k & 1 ? { XUYEN: 1 } : {}), ...(k & 2 ? { VUNG: 1 } : {}) };
  m.u = goc?.u ?? {
    uMo: { value: 1 },
    uVung: { value: [] },
    uSnow: U.uSnow,
    uNight: U.uNight,
    uBrush: U.uBrush,
    uMask: { value: mat },
    uPbr: { value: pbr ?? pbrMac() },
    uMul: { value: new THREE.Color(1, 1, 1) },
    uGray: { value: 0 },
    uGlow: { value: 1 },
    uPhaLe: { value: 0 },
  };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, m.u);
    s.vertexShader = s.vertexShader
      .replace(
        '#include <common>',
        '#include <common>\nvarying vec3 vW;\n#ifdef VUNG\nattribute vec4 aVung; varying float vVg;\n#endif',
      )
      .replace(
        '#include <project_vertex>',
        '#include <project_vertex>\nvec4 wq = vec4(transformed, 1.);\n#ifdef USE_INSTANCING\nwq = instanceMatrix * wq;\n#endif\nvW = (modelMatrix * wq).xyz;\n#ifdef VUNG\nvVg = aVung.x;\n#endif',
      );
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <common>',
        '#include <common>\nuniform sampler2D uMask, uPbr, uBrush; uniform vec3 uMul; uniform float uSnow, uNight, uGray, uGlow, uMo, uPhaLe; varying vec3 vW;\n#ifdef VUNG\nuniform vec4 uVung[5]; varying float vVg;\n#endif\nfloat ca(vec2 a) { a = floor(a); return fract(a.x*.5 + a.y*a.y*.75); }',
      )
      .replace(
        '#include <map_fragment>',
        `#include <map_fragment>
        #ifdef XUYEN
        if (ca(gl_FragCoord.xy*.5)*.25 + ca(gl_FragCoord.xy) >= uMo) discard;
        #endif
        vec3 mask = texture2D(uMask, vMapUv).rgb, pbrVal = texture2D(uPbr, vMapUv).rgb, own = diffuseColor.rgb;
        #ifdef VUNG
        vec4 ao = uVung[int(vVg + .5)]; float sg = dot(own, vec3(.3,.55,.15)); /* giữ chỗ đậm chỗ nhạt của tranh gốc, thêm chút ngả màu cho khỏi bệt */
        diffuseColor.rgb = mix(own, min(ao.rgb * pow(sg, .85), vec3(1.05)) + (own - sg)*.12, ao.w);
        #endif
        diffuseColor.rgb *= uMul;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(.3,.5,.2)))*vec3(1.,.97,.9), uGray);
        float snCover = 0.;
        if (uSnow > .001) { float sn = texture2D(uBrush, vW.xz*.19 + .11).g, sn2 = texture2D(uBrush, vW.xz*.085 + .37).g, wash = texture2D(uBrush, vW.xz*.5 + vW.y*.3).g, ny = (vec4(normalize(vNormal), 0.) * viewMatrix).y;
        /* tuyết nằm thành mảng theo hướng mặt và nhiễu mảng lớn; mặt nạ lấy thật mờ để không lốm đốm theo từng viên ngói */
        float hold = mix(texture2D(uMask, vMapUv, 4.0).b, smoothstep(.30, .52, ny), .78) * smoothstep(.006, .07, mask.b);
        snCover = smoothstep(.60,.72, hold + (sn-.5)*1.15 + (sn2-.5)) * smoothstep(sn*.55, sn*.55+.4, uSnow);
        diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.66,.75,.93), vec3(.9,.93,.98), smoothstep(.34,.68, wash*.45+mask.r*.45)), snCover); }`,
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
        roughnessFactor = clamp(mix(pbrVal.r, 0.88, snCover), 0.06, 0.96);`,
      )
      .replace(
        '#include <metalnessmap_fragment>',
        `#include <metalnessmap_fragment>
        metalnessFactor = clamp(mix(pbrVal.g, 0.0, snCover), 0.0, 0.96);`,
      )
      .replace(
        '#include <lights_fragment_maps>',
        `#include <lights_fragment_maps>
        iblIrradiance *= 0.06;
        radiance *= mix(0.20, 1.35, pbrVal.b) * (1. - snCover * 0.85);`,
      )
      .replace(
        '#include <emissivemap_fragment>',
        '#include <emissivemap_fragment>\nfloat am = smoothstep(-.04, .1, own.b - own.r); /* kính cửa sổ ban ngày xanh, tối lên đèn vàng */\ntotalEmissiveRadiance += mix(own*vec3(1.5,1.05,.55), mix(own*.5, vec3(1.5,.84,.3)*(.22 + dot(own, vec3(.45))), uNight), am)*mask.g*uGlow*(.16+uNight*1.5);\nif (uPhaLe > .5) { float isCrystal = smoothstep(.65, .92, pbrVal.b) * (1. - smoothstep(.35, .6, pbrVal.g)) * (1. - mask.g); totalEmissiveRadiance += own * isCrystal * uNight * 1.35; totalEmissiveRadiance += own * vec3(1.6, 1.15, .55) * mask.g * uNight * 1.1; }',
      )
      .replace(
        '#include <opaque_fragment>',
        `
        /* khe kẽ chỉ chặn ánh sáng trời, chỗ nắng rọi vẫn sáng */
        outgoingLight -= reflectedLight.indirectDiffuse * (1. - mask.r) * .42 * (1. - snCover * .8);
        float fres = pow(1. - abs(dot(normalize(normal), normalize(vViewPosition))), 3.2);
        float glossMask = smoothstep(0.45, 0.95, pbrVal.b) * (1. - snCover);
        outgoingLight += mix(vec3(1.0, .92, .74), vec3(.58, .78, 1.0), .35) * fres * glossMask * (.16 * (1. - uNight*.7));
        float lit = dot(outgoingLight, vec3(.34)) / max(dot(diffuseColor.rgb, vec3(.34)), .02);
        outgoingLight *= mix(vec3(.98,.94,1.04), vec3(1.04,1.,.93), smoothstep(.4,1.35,lit));
        #include <opaque_fragment>`,
      );
  };
  m.shadowSide = THREE.DoubleSide; // lưới đã bỏ mặt khuất nên bóng phải tính cả hai mặt
  m.customProgramCacheKey = () => `nuong-pbr-${k}`;
  return m;
}

/** Đọc lưới do blender/nen.py xếp: vị trí riêng, chỉ số vị trí, pháp tuyến gói hai số, uv, chỉ số mặt; mỗi phần ghi hiệu với số trước. */
function unpack(buf, h, uv) {
  let o = h.o;
  const two = (n) => {
    const a = new Uint16Array(n);
    for (let i = 0; i < n; i++) a[i] = buf[o + i] | (buf[o + n + i] << 8);
    o += n * 2;
    return a;
  };
  const sum = (a) => {
      let v = 0;
      for (let i = 0; i < a.length; i++) a[i] = v += (a[i] >>> 1) ^ -(a[i] & 1);
      return a;
    },
    seen = (a) => {
      let m = 0;
      for (let i = 0; i < a.length; i++) {
        a[i] = m - a[i];
        if (a[i] === m) m++;
      }
      return a;
    };
  const P = [0, 1, 2].map(() => sum(two(h.v))),
    at = seen(two(h.d)),
    N = [0, 1].map(() => {
      const a = new Int8Array(h.d);
      let v = 0;
      for (let i = 0; i < h.d; i++) a[i] = v = ((v + buf[o + i]) << 24) >> 24;
      o += h.d;
      return a;
    }),
    T = [0, 1].map(() => sum(two(h.d))),
    index = seen(two(h.c)),
    muc = buf.slice(o, (o += Math.ceil(h.c / 8)));
  const p = new Float32Array(h.d * 3),
    n = new Int8Array(h.d * 4),
    t = new Uint16Array(h.d * 2),
    v = new THREE.Vector3();
  for (let i = 0; i < h.d; i++) {
    for (let j = 0; j < 3; j++) p[i * 3 + j] = h.lo[j] + P[j][at[i]] * h.s;
    let x = N[0][i] / 127,
      y = N[1][i] / 127;
    const z = 1 - Math.abs(x) - Math.abs(y);
    if (z < 0) [x, y] = [(1 - Math.abs(y)) * (x < 0 ? -1 : 1), (1 - Math.abs(x)) * (y < 0 ? -1 : 1)];
    v.set(x, y, z).normalize();
    n[i * 4] = Math.round(v.x * 127);
    n[i * 4 + 1] = Math.round(v.y * 127);
    n[i * 4 + 2] = Math.round(v.z * 127);
    t[i * 2] = Math.round((T[0][i] / uv) * 65535);
    t[i * 2 + 1] = Math.round((T[1][i] / uv) * 65535);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(n, 4, true));
  g.setAttribute('uv', new THREE.BufferAttribute(t, 2, true));
  g.setIndex(new THREE.BufferAttribute(index, 1));
  g.vien = canhVien(p, at, index, muc);
  if (h.m !== undefined) {
    const a = new Uint8Array(h.d * 4);
    let q = 0;
    for (let i = 0; i < h.d; i++) a[i * 4] = q = (q + buf[o + i]) & 255;
    g.setAttribute('aVung', new THREE.BufferAttribute(a, 4));
  }
  /* phần lợp mái xếp cuối bảng chỉ số, nên bỏ mái chỉ là cắt đuôi */
  if (h.m)
    g.khongMai = () => {
      const r = new THREE.BufferGeometry(),
        I = index.slice(0, h.c - h.m);
      for (const k in g.attributes) r.setAttribute(k, g.attributes[k]);
      r.setIndex(new THREE.BufferAttribute(I, 1));
      r.boundingSphere = g.boundingSphere;
      r.vien = canhVien(p, at, I, muc);
      return r;
    };
  return g;
}

/**
 * Viền mực: mỗi cạnh được blender/nen.py đánh dấu thành một dải mỏng. Lúc vẽ, chỉ cạnh đang nằm đúng đường viền (một mặt quay ra, một mặt quay vào) mới hiện,
 * và dải lùi ra sau một chút nên chỗ ghép sát nhau không bị kẻ đậm.
 */
function canhVien(p, at, index, muc) {
  const doi = new Map(),
    A = [],
    n = new THREE.Vector3(),
    u = new THREE.Vector3(),
    w = new THREE.Vector3(),
    phap = (t) => {
      const [a, b, c] = [0, 1, 2].map((j) => index[t * 3 + j] * 3);
      u.set(p[b] - p[a], p[b + 1] - p[a + 1], p[b + 2] - p[a + 2]);
      w.set(p[c] - p[a], p[c + 1] - p[a + 1], p[c + 2] - p[a + 2]);
      n.crossVectors(u, w).normalize();
      return [n.x, n.y, n.z];
    };
  for (let i = 0; i < index.length; i++) {
    if (!(muc[i >> 3] & (128 >> (i & 7)))) continue;
    const t = Math.floor(i / 3),
      a = index[i],
      b = index[t * 3 + ((i + 1) % 3)],
      x = at[a],
      y = at[b],
      k = Math.min(x, y) * 65536 + Math.max(x, y),
      e = doi.get(k);
    if (e) {
      e[3] = phap(t);
      doi.delete(k);
    } else {
      const q = [a, b, phap(t), null];
      doi.set(k, q);
      A.push(q);
    }
  }
  if (!A.length) return null;
  const P = new Float32Array(A.length * 12),
    Q = new Float32Array(A.length * 12),
    N1 = new Int8Array(A.length * 16),
    N2 = new Int8Array(A.length * 16),
    I = A.length * 4 > 65535 ? new Uint32Array(A.length * 6) : new Uint16Array(A.length * 6);
  A.forEach(([a, b, n1, n2], e) => {
    for (let c = 0; c < 4; c++) {
      const [x, y] = c < 2 ? [a, b] : [b, a],
        o = e * 4 + c;
      for (let j = 0; j < 3; j++) {
        P[o * 3 + j] = p[x * 3 + j];
        Q[o * 3 + j] = p[y * 3 + j];
        N1[o * 4 + j] = Math.round(n1[j] * 127);
        N2[o * 4 + j] = n2 ? Math.round(n2[j] * 127) : 0;
      }
      N1[o * 4 + 3] = c === 0 || c === 3 ? 127 : -127;
      N2[o * 4 + 3] = n2 ? 0 : 127;
    }
    I.set(
      [0, 1, 2, 2, 1, 3].map((c) => e * 4 + c),
      e * 6,
    );
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(P, 3));
  g.setAttribute('aB', new THREE.BufferAttribute(Q, 3));
  g.setAttribute('aN1', new THREE.BufferAttribute(N1, 4, true));
  g.setAttribute('aN2', new THREE.BufferAttribute(N2, 4, true));
  g.setIndex(new THREE.BufferAttribute(I, 1));
  return g;
}
const MUC = new THREE.ShaderMaterial({
  side: THREE.DoubleSide,
  fog: true,
  uniforms: {
    ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog),
    uInk: U.uInk,
    uNight: U.uNight,
    uLui: { value: 0.055 },
  },
  vertexShader: `attribute vec3 aB; attribute vec4 aN1, aN2; uniform float uInk, uLui; varying float vFogDepth;
    void main() {
      mat4 mv = modelViewMatrix;
      #ifdef USE_INSTANCING
      mv = modelViewMatrix * instanceMatrix;
      #endif
      vec3 a = (mv * vec4(position, 1.)).xyz, b = (mv * vec4(aB, 1.)).xyz; float s1 = dot(mat3(mv) * aN1.xyz, -a), s2 = dot(mat3(mv) * aN2.xyz, -a);
      vec2 d = a.xy/a.z - b.xy/b.z; float l = length(d); vFogDepth = -a.z;
      if (l < 1e-6 || !(aN2.w > .5 ? s1 > 0. : s1 * s2 <= 0.)) { gl_Position = vec4(2., 2., 2., 1.); return; }
      d /= l; a.xy += vec2(-d.y, d.x) * aN1.w * uInk * 0.62 - d * uInk * .32;
      vec4 p = projectionMatrix * vec4(a, 1.), q = projectionMatrix * vec4(a.xy, a.z - uLui, 1.); p.z = q.z / q.w * p.w; gl_Position = p;
    }`,
  fragmentShader: `uniform float uNight; varying float vFogDepth; uniform vec3 fogColor; uniform float fogNear, fogFar;
    void main() { gl_FragColor = vec4(mix(vec3(.20,.095,.048), vec3(.028,.024,.045), uNight), 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, smoothstep(fogNear, fogFar, vFogDepth) * .8); }`,
});
/** Gắn viền mực vào một khối đã nướng; khối nhiều bản thì dùng chung bảng vị trí. Bảng chỉ số để riêng từng khối vì loVien lọc theo hướng nhìn của khối đó. */
export function gan(m) {
  const g = m.geometry.vien;
  if (!g) return m;
  let q;
  const r = new THREE.BufferGeometry();
  for (const k in g.attributes) r.setAttribute(k, g.attributes[k]);
  r.setIndex(g.index);
  r.boundingSphere = m.geometry.boundingSphere;
  if (m.isInstancedMesh) {
    q = new THREE.InstancedMesh(r, MUC, 1);
    q.instanceMatrix = m.instanceMatrix;
    Object.defineProperty(q, 'count', { get: () => m.count, set: () => {} });
  } else q = new THREE.Mesh(r, MUC);
  q.frustumCulled = m.frustumCulled;
  q.laVien = true;
  q.du = g.index;
  m.add(q);
  return m;
}

/** Thay lưới của một khối, viền mực đổi theo. */
export function doiLuoi(m, g) {
  if (m.geometry === g) return;
  const c = m.children.find((q) => q.laVien);
  if (c) {
    m.geometry.khoiVien = c;
    m.remove(c);
  }
  m.geometry = g;
  if (g.khoiVien) m.add(g.khoiVien);
  else gan(m);
}

/* Trại chỉ nhìn từ một hướng, nên phần lớn cạnh không bao giờ nằm trên đường viền: lọc sẵn cạnh nào có thể hiện ra rồi chỉ vẽ chừng đó. */
const LOC = { ds: [], i: 0 },
  D0 = new THREE.Vector3(),
  M4 = new THREE.Matrix4();
/** Nhận các khối đứng yên cần lọc; gọi lại mỗi khi bày lại đồ. */
export function nhanLoc(ds) {
  LOC.ds = ds.map((m) => m.children.find((c) => c.laVien)).filter(Boolean);
  for (const q of LOC.ds) q.huong = null;
}
const veDu = (q) => {
  if (q.geometry.index !== q.du) q.geometry.setIndex(q.du);
  q.geometry.setDrawRange(0, Infinity);
  q.huong = null;
};
/** Mỗi khung xem lại hai khối. dang: góc nhìn đang xoay thì vẽ đủ cạnh, xoay xong mới lọc lại. */
export function loVien(cam, dang) {
  const { ds } = LOC;
  if (dang) {
    if (!LOC.du) {
      ds.forEach(veDu);
      LOC.du = true;
    }
    return;
  }
  LOC.du = false;
  for (let k = 0; k < 2 && ds.length; k++) {
    const q = ds[(LOC.i = (LOC.i + 1) % ds.length)],
      m = q.parent;
    if (!m?.visible) continue;
    const n = m.isInstancedMesh ? m.count : 1;
    if (n > 3) {
      if (q.huong) veDu(q);
      continue;
    }
    if (!n) continue;
    const H = [];
    for (let i = 0; i < n; i++) {
      if (m.isInstancedMesh) {
        m.getMatrixAt(i, M4);
        M4.premultiply(m.matrixWorld);
      } else M4.copy(m.matrixWorld);
      D0.copy(cam.position).applyMatrix4(M4.invert());
      H.push([D0.x, D0.y, D0.z, D0.length()]);
    } // chỗ đặt máy quay, tính theo khối
    if (
      q.huong?.length === n &&
      H.every((h, i) => {
        const c = q.huong[i];
        return (
          Math.hypot(h[0] - c[0], h[1] - c[1], h[2] - c[2]) < c[3] * 0.045 ||
          (h[0] * c[0] + h[1] * c[1] + h[2] * c[2] > 0.9992 * h[3] * c[3] && h[3] > c[3] * 0.8)
        );
      })
    )
      continue; // lệch chưa tới ba độ
    q.huong = H;
    const { aN1, aN2, position } = q.geometry.attributes,
      A = aN1.array,
      B = aN2.array,
      P = position.array,
      so = A.length / 16,
      I = (q.loc ??= new THREE.BufferAttribute(new q.du.array.constructor(q.du.array.length), 1));
    let c = 0;
    if (I.usage !== THREE.DynamicDrawUsage) I.setUsage(THREE.DynamicDrawUsage);
    for (let e = 0; e < so; e++) {
      const o = e * 16,
        p = e * 12,
        bien = B[o + 3] > 0;
      let co = false;
      for (const [cx, cy, cz, xa] of H) {
        const x = cx - P[p],
          y = cy - P[p + 1],
          z = cz - P[p + 2],
          w = xa * 9,
          s1 = A[o] * x + A[o + 1] * y + A[o + 2] * z;
        if (
          bien
            ? s1 > -w
            : !(
                (s1 > w && B[o] * x + B[o + 1] * y + B[o + 2] * z > w) ||
                (s1 < -w && B[o] * x + B[o + 1] * y + B[o + 2] * z < -w)
              )
        ) {
          co = true;
          break;
        }
      }
      if (co) {
        const v = e * 4;
        I.array[c] = v;
        I.array[c + 1] = v + 1;
        I.array[c + 2] = v + 2;
        I.array[c + 3] = v + 2;
        I.array[c + 4] = v + 1;
        I.array[c + 5] = v + 3;
        c += 6;
      }
    }
    I.clearUpdateRanges();
    I.addUpdateRange(0, c);
    I.needsUpdate = true;
    if (q.geometry.index !== I) q.geometry.setIndex(I);
    q.geometry.setDrawRange(0, c);
  }
}

let pbrDef;
function pbrMac() {
  if (pbrDef) return pbrDef;
  const c = document.createElement('canvas');
  c.width = c.height = 4;
  const g = c.getContext('2d');
  g.fillStyle = 'rgb(155,0,56)';
  g.fillRect(0, 0, 4, 4);
  pbrDef = new THREE.CanvasTexture(c);
  pbrDef.colorSpace = THREE.NoColorSpace;
  pbrDef.flipY = true;
  return pbrDef;
}
/** Hình PBR đến sau: rough ~0.61, metal 0, sheen ~0.22 mặc định cho tới khi pbr.webp về. */
function pbrSau(url, noiSau) {
  const c = document.createElement('canvas');
  c.width = c.height = 4;
  const g = c.getContext('2d');
  g.fillStyle = 'rgb(155,0,56)';
  g.fillRect(0, 0, 4, 4);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.NoColorSpace;
  t.flipY = true;
  t.anisotropy = 4;
  const tai = () =>
    picture(url)
      .then((n) => {
        t.dispose();
        t.source = n.source;
        t.flipY = n.flipY;
        t.needsUpdate = true;
      })
      .catch(() => 0);
  if (noiSau) noiSau.push(tai);
  else void tai();
  return t;
}
/** Hình gồ ghề đến sau: mở trại bằng mặt phẳng trước, tải xong thì thay hình trong chính tấm đó nên mọi khối dùng chung đều đổi theo. */
function phang(url, noiSau) {
  const c = document.createElement('canvas');
  c.width = c.height = 4;
  const g = c.getContext('2d');
  g.fillStyle = 'rgb(128,128,255)';
  g.fillRect(0, 0, 4, 4);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.NoColorSpace;
  t.flipY = true;
  t.anisotropy = 8;
  noiSau.push(() =>
    picture(url)
      .then((n) => {
        t.dispose();
        t.source = n.source;
        t.flipY = n.flipY;
        t.needsUpdate = true;
      })
      .catch(() => 0),
  );
  return t;
}
/** noiSau: mảng nhận các việc tải sau; bỏ trống thì tải đủ ngay. ten: thư mục trong assets. Lưới là mô-đun JS chứ không tải bằng fetch, vì khung cách ly của Safari chặn fetch. */
export async function loadBaked(ten, noiSau = null) {
  const dir = `assets/${ten}`,
    [{ default: j }, mau, noi, mat] = await Promise.all([
      LUOI[ten](),
      picture(`${dir}/mau.webp`, true),
      noiSau ? phang(`${dir}/noi.webp`, noiSau) : picture(`${dir}/noi.webp`),
      picture(`${dir}/mat.webp`),
    ]);
  const pbr = pbrSau(`${dir}/pbr.webp`, noiSau);
  const zip = Uint8Array.from(atob(j.b64), (c) => c.charCodeAt(0)),
    buf = await inflate(zip),
    out = {};
  for (const [k, h] of Object.entries(j.nhom)) {
    const matBaked = bakedMat({ mau, noi, mat, pbr });
    if (ten === 'minphale') matBaked.u.uPhaLe.value = 1;
    const m = new THREE.Mesh(unpack(buf, h, j.uv), matBaked);
    m.castShadow = m.receiveShadow = true;
    out[k] = gan(m);
  }
  return Object.assign(out, { anh: { mau, noi, mat, pbr } }, j.sang && { sang: j.sang });
}
async function inflate(zip) {
  const s = new DecompressionStream('deflate'),
    w = s.writable.getWriter(),
    rd = s.readable.getReader(),
    parts = [];
  w.write(zip);
  w.close();
  let n = 0;
  for (;;) {
    const { done, value } = await rd.read();
    if (done) break;
    parts.push(value);
    n += value.length;
  }
  const out = new Uint8Array(n);
  let o = 0;
  for (const q of parts) {
    out.set(q, o);
    o += q.length;
  }
  return out;
}
