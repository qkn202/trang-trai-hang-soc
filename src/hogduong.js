// Mặt đất, rừng thông và tán lá của phố Hogsmeade. Đá lát lấy từ tấm lặp (blender/gach.py), cỏ và đất dùng đúng tấm cỏ của trại (matdat.js) nên hai nơi cùng một nét.
// Không chép gì của trại: chỉ đọc U trong kit.js, nên đêm, mưa, tuyết, mùa đều theo sẵn.
import * as THREE from '../vendor/three.min.js';
import { K, Kit, U, clamp, hash, laOf, mat, rng, smooth } from './kit.js';
import { clump, the } from './foliage.js';
import { gan } from './baked.js';

/** Khung của assets/hog1/matna.webp theo tọa độ phố: x0, z0, bề ngang, bề dọc. */
const KHUNG = [-52, -62, 104, 77];

/** Bốn tấm xám xếp dọc gộp thành một hình bốn kênh, cùng cách với taiMatDat. */
async function gopKenh(url, lap) {
  const i = new Image();
  i.crossOrigin = 'anonymous';
  i.src = url;
  await i.decode();
  const w = i.width,
    h = i.height / 4,
    c = document.createElement('canvas'),
    x = c.getContext('2d', { willReadFrequently: true }),
    px = new Uint8Array(w * h * 4);
  c.width = w;
  c.height = h;
  for (let k = 0; k < 4; k++) {
    x.drawImage(i, 0, -k * h);
    const d = x.getImageData(0, 0, w, h).data;
    for (let y = 0; y < h; y++)
      for (let o = (h - 1 - y) * w * 4 + k, s = y * w * 4, e = s + w * 4; s < e; s += 4, o += 4) px[o] = d[s];
    await new Promise((ok) => setTimeout(ok, 0));
  }
  const t = new THREE.DataTexture(px, w, h, THREE.RGBAFormat);
  t.wrapS = t.wrapT = lap ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = lap ? 8 : 2;
  t.needsUpdate = true;
  return t;
}

/** Màu xa: càng lùi về sau càng ngả theo trời. Dùng chung cho đất, thông và lâu đài. */
export const XA = `vec3 mauXa() { vec3 c = mix(vec3(.40,.55,.62), vec3(.62,.42,.40), uChieu*.8); c = mix(c, vec3(.62,.70,.82), uSnow*.6); return mix(c, vec3(.028,.042,.095), smoothstep(.1,.9,uNight)); }`;
const phuXa = (z, k) => `outgoingLight = mix(outgoingLight, mauXa(), smoothstep(-14., -36., ${z})*${k});`;

/** Chất liệu mặt đất cho matduong và nui (và tấm viền đất). goc: phố nằm ở x bao nhiêu. Trả về chất liệu có .u như mọi khối đã nướng. */
export async function matDuong(goc = 400, thuMuc = 'assets/hog1') {
  const [gach, na] = await Promise.all([gopKenh(`${thuMuc}/gach.webp`, true), gopKenh(`${thuMuc}/matna.webp`, false)]),
    m = new THREE.MeshLambertMaterial();
  m.u = {
    uSnow: U.uSnow,
    uNight: U.uNight,
    uMua: U.uMua,
    uThu: U.uThu,
    uChieu: U.uChieu,
    uTime: U.uTime,
    uTint: U.uTint,
    uDat: U.uDat,
    uDatK: U.uDatK,
    uBrush: U.uBrush,
    uGach: { value: gach },
    uNa: { value: na },
    uGoc: { value: goc },
    uGlow: { value: 0 },
    uMul: { value: new THREE.Color(1, 1, 1) },
  };
  m.anh = [gach, na];
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, m.u);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vW;')
      .replace(
        '#include <project_vertex>',
        '#include <project_vertex>\nvW = (modelMatrix * vec4(transformed, 1.)).xyz;',
      );
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vW; uniform vec3 uTint[6]; uniform float uSnow, uNight, uMua, uThu, uChieu, uTime, uDatK, uGoc; uniform sampler2D uDat, uBrush, uGach, uNa; vec2 gNg; float gDa, gNuoc, gMep; ${XA}`,
      )
      .replace(
        '#include <map_fragment>',
        `
        vec2 p = vec2(vW.x - uGoc, vW.z), q = p; vec4 na = texture2D(uNa, vec2((p.x - (${KHUNG[0].toFixed(1)}))/${KHUNG[2].toFixed(1)}, 1. - (p.y - (${KHUNG[1].toFixed(1)}))/${KHUNG[3].toFixed(1)}));
        float big = texture2D(uBrush, q*.045).g, wash = texture2D(uBrush, q*.13 + .37).g, dab = texture2D(uBrush, q*vec2(.34,.27)).b, ba = texture2D(uBrush, q*.071 + .53).g, sn = texture2D(uBrush, vW.xz*.19 + .11).g;
        /* cỏ và đất: đúng tấm bốn mét và cách pha màu của trại (kit.js, nhánh ground) */
        vec2 r = vec2(q.x*.9737 - q.y*.2280, -q.x*.2280 - q.y*.9737)*.25; vec4 D1 = texture2D(uDat, r), D2 = texture2D(uDat, vec2(.37 - r.x*.87, r.y*.87 + .61));
        vec4 D = mix(vec4(.5), mix(D1, D2, smoothstep(.40,.60, big + (D2.r-D1.r)*.3)), uDatK);
        float v = .92 + (big-.5)*.25 + (wash-.5)*.18 + (dab-.5)*mix(.42,.12,uDatK);
        vec3 grass = uTint[2]*v*mix(vec3(.90,.986,1.02), vec3(1.035,1.007,.895), smoothstep(.06,.94, big*.6 + dab*.4));
        float ganDuong = 1. - smoothstep(.55,1., texture2D(uNa, vec2((p.x - (${KHUNG[0].toFixed(1)}))/${KHUNG[2].toFixed(1)}, 1. - (p.y - (${KHUNG[1].toFixed(1)}))/${KHUNG[3].toFixed(1)}), 4.5).g), doi = smoothstep(-14.,-20., p.y);
        float cao = smoothstep(-.31,.31, (ba-.50 + doi*.08)*1.7 - ganDuong*.7 + (D.g-.5)*.34 + (dab-.5)*.14), L = mix(D.r, D.g, cao), kho = smoothstep(.26,.96, texture2D(uBrush, q*.031 + .19).g + (wash-.5)*.25)*(1. - cao);
        grass *= mix(vec3(1.014,1.014,.944), vec3(.70,.90,.62), cao)*mix(vec3(1.), vec3(1.15,1.02,.68), kho*.56);
        grass *= mix(vec3(.55,.70,.68), vec3(1.), smoothstep(.10,.50, L))*mix(vec3(1.), vec3(1.30,1.22,.98), smoothstep(.50,.92, L));
        grass = mix(grass, grass*vec3(1.13,1.03,.74), ganDuong*.6);
        { vec2 hq = q*2.3, hi = floor(hq), hf = fract(hq) - .5; float h1 = fract(sin(dot(hi, vec2(127.1,311.7)))*43758.55), h2 = fract(h1*91.7), h3 = fract(h1*37.3); vec2 ho = hf - (vec2(h2, h3) - .5)*.55; float mo = smoothstep(.56,.68, texture2D(uBrush, q*.093 + .21).g)*step(.36, h1), hg = atan(ho.y, ho.x), hr = length(ho*vec2(1.,1.12)), hR = (.105 + h2*.05)*(.78 + .22*cos(hg*5. + h3*6.)), aa = max(fwidth(hr), .012);
          vec3 hm = h3 < .45 ? vec3(.93,.92,.84) : h3 < .72 ? vec3(.95,.74,.22) : mix(vec3(.80,.62,.90), uTint[4], .35); hm = mix(hm, vec3(.93,.62,.14), 1. - smoothstep(.03,.03 + aa, hr));
          if (uThu > .01) { float g2 = h2*6.283; vec2 lo = mat2(cos(g2), sin(g2), -sin(g2), cos(g2))*ho; float la = abs(lo.y) - .075*(1. - lo.x*lo.x/.0289); vec3 lm = mix(vec3(.80,.30,.07), vec3(.93,.60,.12), h3)*(lo.y > 0. ? 1.08 : .86); float cr = step(.30, h1)*step(abs(lo.x), .17); hm = mix(hm, lm, uThu); hr = mix(hr, la, uThu); hR = mix(hR, 0., uThu); mo = mix(mo, cr*smoothstep(.40,.56, ba), uThu); aa = max(fwidth(hr), .012); }
          grass = mix(grass, hm*(.86 + wash*.3), (1. - smoothstep(hR - aa, hR + aa, hr))*mo*smoothstep(.16,.05, aa)*(1. - uSnow)*step(ganDuong, .5)*.92); }
        float xuanHa = (1. - uThu)*(1. - uSnow)*(1. - smoothstep(.05,.28,uNight))*(1. - clamp(uChieu*2.2, 0., 1.));
        grass = mix(vec3(dot(grass, vec3(.32,.56,.12))), grass, mix(.90, .80, xuanHa))*mix(vec3(.95,.965,.99), vec3(1.035,.995,1.045), xuanHa);
        grass = mix(grass, mix(vec3(dot(grass, vec3(.32,.56,.12))), grass, .95)*vec3(.87,.84,.86), smoothstep(.1,.9, uNight)); /* đêm: tối bớt cho ngang cỏ trại lúc đó, kẻo đồi sáng hơn phố */
        vec3 dirt = mix(vec3(.30,.175,.080), vec3(.55,.355,.175), smoothstep(.10,.58, D.b)); dirt = mix(dirt, vec3(.74,.62,.45), smoothstep(.62,.88, D.b)); dirt *= .88 + (wash-.5)*.36 + (big-.5)*.2 + (dab-.5)*mix(.3,.1,uDatK);
        /* đá lát: tấm năm mét. Độ sáng và sắc của từng viên lấy theo nhiễu mảng lớn cộng thứ hạng của viên, nên lượt lặp sau không viên nào giống lượt trước */
        vec4 G = texture2D(uGach, vec2(p.x, -p.y)*.2);
        float hg = G.a, coDa = smoothstep(hg*.86 + .03, hg*.86 + .09, na.r), da = coDa*smoothstep(.27,.40, G.r), khe = coDa*(1. - smoothstep(.27,.40, G.r)), h4 = fract(hg*41.3), t1 = texture2D(uBrush, p*.043 + vec2(hg*7.3, hg*3.1)).g, t2 = texture2D(uBrush, p*.037 + vec2(hg*2.7, hg*9.1)).g;
        vec3 stone = mix(vec3(.545,.50,.425), vec3(.44,.455,.475), smoothstep(.40,.60, t1)); stone = mix(stone, vec3(.56,.44,.32), smoothstep(.60,.70, t2)*.8); stone *= pow(max(G.r, .02), 1.35)*1.08*(.86 + (t2-.5)*.9 + (wash-.5)*.30 + (big-.5)*.34); stone = mix(stone, stone*vec3(1.10,1.0,.86), smoothstep(.42,.62, ba));
        float reu = smoothstep(.54,.72, texture2D(uBrush, q*.10 + .83).g + (1. - na.r)*.22); vec3 keM = mix(dirt*vec3(.40,.38,.40), uTint[2]*vec3(.30,.32,.26), reu*.62*(1. - uSnow));
        stone = mix(stone, stone*mix(vec3(1.), uTint[2]*1.5, .30), reu*smoothstep(.75,.35, G.r));
        dirt *= mix(vec3(1.), vec3(.60,.58,.62), uMua); grass *= mix(vec3(1.), vec3(.86,.93,.94), uMua); stone *= mix(vec3(1.), vec3(.70,.72,.78), uMua);
        /* mép cỏ rủ xuống đất, phía nắng có vệt bóng */
        float rag = (D.r-.5)*.46 + (wash-.5)*.24 + (dab-.5)*.10, co = smoothstep(.46,.54, na.g + rag), bong = smoothstep(.20,.46, na.g + rag)*(1. - co);
        dirt *= 1. - bong*.42; vec3 base = mix(dirt, grass, co); base = mix(base, keM, khe*(1. - co)); base = mix(base, stone, da*(1. - co*step(h4, .5)*.9));
        base *= mix(.42, 1.12, smoothstep(.30,.95, na.a));
        /* vũng nước: đọng ở khe trước rồi mới lấp mặt đá, nên mép vũng ôm theo từng viên */
        float sau = na.b + (wash-.5)*.20 + (dab-.5)*.05 + uMua*.10 - (na.b > .02 ? da*(G.r-.42)*.16 : 0.); gMep = smoothstep(.34,.60, sau)*(1. - co); gNuoc = smoothstep(.56,.74, sau)*(1. - co)*(1. - uSnow); base *= mix(vec3(1.), vec3(.60,.62,.68), gMep*(1. - gNuoc*.3)); base = mix(base, base*vec3(.50,.62,.68), gNuoc);
        /* tuyết: phủ dày trên cỏ, giữa phố người đi lại nên mặt đá còn lộ từng mảng */
        float diLai = smoothstep(.55,1., na.r)*smoothstep(.40,.60, texture2D(uBrush, q*vec2(.055,.11) + .4).g + (sn-.5)*.3), cover = smoothstep(sn*.55, sn*.55+.4, uSnow)*(1. - cao*smoothstep(.62,.9, D.g)*.55*uDatK)*(1. - diLai*smoothstep(.42,.62, G.r)*.72);
        vec3 snowc = mix(vec3(.66,.75,.93), vec3(.9,.93,.98), smoothstep(.3,.66, wash*.55 + big*.3 + dab*.15 + (D.b-.5)*.10 + da*(G.r-.6)*.25))*mix(.74, 1., smoothstep(.40,.85, na.a));
        base = mix(base, snowc, cover); gDa = da*(1. - co)*(1. - gNuoc)*(1. - cover*.65); gNg = (G.gb - .5)*2.; gNuoc *= 1. - cover;
        /* sườn dốc sậm hơn đỉnh, để đồi có khối */
        vec3 wn = normalize((vec4(normalize(vNormal), 0.)*viewMatrix).xyz); base *= mix(vec3(1.), mix(vec3(.60,.70,.74), vec3(1.14,1.10,.98), smoothstep(-.30,.24, dot(wn, vec3(-.62,.0,.10)))), doi*.85);
        diffuseColor.rgb = base;`,
      )
      .replace(
        '#include <normal_fragment_maps>',
        '#include <normal_fragment_maps>\nnormal = normalize(normal + (viewMatrix*vec4(gNg.x, 0., gNg.y, 0.)).xyz*gDa*1.15);',
      )
      .replace('#include <lights_fragment_maps>', '#include <lights_fragment_maps>\niblIrradiance *= 0.0;')
      .replace(
        '#include <opaque_fragment>',
        `
        float lit = dot(outgoingLight, vec3(.34)) / max(dot(diffuseColor.rgb, vec3(.34)), .02);
        outgoingLight *= mix(vec3(.98,.94,1.04), vec3(1.04,1.,.93), smoothstep(.4,1.35,lit));
        if (gNuoc > .001) { /* mặt nước soi trời: mây trôi chậm, viền sáng mảnh sát mép */
          float may = .5 + .26*sin(p.x*1.15 + p.y*2.1 + sin(p.y*1.7 + uTime*.13)*.8 + uTime*.05) + .10*sin(p.x*2.7 - p.y*3.3 - uTime*.11); vec3 troi = mix(mix(vec3(.11,.27,.42), vec3(.36,.60,.80), smoothstep(.25,.80, may)), vec3(.80,.44,.30)*(.5 + may), uChieu*.7); troi = mix(troi, vec3(.26,.31,.36)*(.8 + may*.4), uMua*.8); troi = mix(troi, mix(vec3(.014,.024,.065), vec3(.05,.075,.15), smoothstep(.44,.62, may)), smoothstep(.1,.9, uNight));
          float na2 = texture2D(uNa, vec2((p.x - .34 - (${KHUNG[0].toFixed(1)}))/${KHUNG[2].toFixed(1)}, 1. - (p.y - .30 - (${KHUNG[1].toFixed(1)}))/${KHUNG[3].toFixed(1)})).b, loa = smoothstep(.16,.42, na.b - na2)*smoothstep(.70,.95, sau); /* một vệt nắng mềm nằm ở phía mép gần trời */
          outgoingLight = mix(outgoingLight, troi, gNuoc*.78); outgoingLight += mix(vec3(.62,.66,.62), vec3(.05,.07,.13), smoothstep(.1,.9, uNight))*loa*gNuoc*(1. - uMua*.6); outgoingLight += troi*smoothstep(.1,.5, gNuoc)*smoothstep(.95,.6, gNuoc)*.22; }
        ${phuXa('p.y', '.66')}
        #include <opaque_fragment>`,
      );
  };
  m.customProgramCacheKey = () => 'hog-duong';
  return m;
}

/** Thêm sương xa cho một khối đã nướng ở hậu cảnh (lâu đài). */
export function suongXa(m, k = 0.5) {
  const cu = m.onBeforeCompile,
    key = m.customProgramCacheKey;
  m.u = { ...m.u, uChieu: U.uChieu };
  m.onBeforeCompile = (s, r) => {
    cu.call(m, s, r);
    s.uniforms.uChieu = U.uChieu;
    s.uniforms.uNight = m.u.uNight;
    s.fragmentShader = s.fragmentShader
      .replace('varying vec3 vW;', `varying vec3 vW; uniform float uChieu; ${XA}`)
      .replace(
        '#include <opaque_fragment>',
        `{ vec3 wn = normalize((vec4(normalize(vNormal), 0.)*viewMatrix).xyz); float nang = smoothstep(-.55,.75, dot(wn, vec3(-.78,.30,.45))); outgoingLight *= mix(vec3(1.), mix(vec3(.70,.84,1.10), vec3(1.26,1.10,.86), nang), 1. - uNight); } /* phía nắng ấm, phía râm lạnh */
outgoingLight = mix(outgoingLight, mauXa(), smoothstep(-14., -31., vW.z)*${k.toFixed(2)}*(1. - mask.g*uNight*.9));\n#include <opaque_fragment>`,
      );
  };
  m.customProgramCacheKey = () => `${key.call(m)}-xa${k}`;
  m.needsUpdate = true;
  return m;
}

/** Chất liệu cây của trại, thêm sương xa. la: lớp lá. Lưới chỉ giữ mặt trước nên bóng đổ tính cả hai mặt. */
const KHO = {};
function suongKit(la = false) {
  if (KHO[la]) return KHO[la];
  const m = mat({ la }),
    cu = m.onBeforeCompile,
    key = m.customProgramCacheKey;
  m.shadowSide = THREE.DoubleSide;
  m.onBeforeCompile = (s, r) => {
    cu.call(m, s, r);
    s.fragmentShader = s.fragmentShader
      .replace('varying float vKind;', `${XA}\nvarying float vKind;`)
      .replace('#include <opaque_fragment>', `${phuXa('vW.z', '.80')}\n#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => `${key.call(m)}-hogxa`;
  return (KHO[la] = m);
}

/* ---- cây: lấy đúng cọ của rừng trong trại ---- */
const n = new THREE.Vector3();
/** Một cây thông rừng xa: lõi sẫm, năm tầng cành rủ, ngọn nhọn. rong, H: dáng cây. */
function thongXa(seed, rong, H, T = 5, M = 7, sang = 0.8) {
  const k = new Kit(),
    lf = new Kit(),
    q = rng(seed),
    sway = (h) => 0.02 + h * 0.07;
  k.cyl(0.08, 0.14, 0.7, 6, '#6d4a34', { p: [0, 0.32, 0], ink: false });
  k.cone(rong * 0.56, H * 0.96, 7, '#a2a2a2', {
    tho: true,
    p: [0, 0.5 + H * 0.46, 0],
    k: K.PINE,
    ao: 0.25,
    ink: false,
  });
  for (let i = 0; i < T; i++) {
    const u = i / (T - 1),
      R = rong * (1 - u * 0.86) * (0.95 + q() * 0.1),
      y = 0.62 + H * 0.9 * u,
      m = Math.max(4, Math.round(M * (1 - u * 0.6))),
      a0 = q() * 0.5;
    for (let j = 0; j < m; j++) {
      const a = 1.34 - ((j + 0.5 + (q() - 0.5) * 0.5) / m - 0.5) * 4.1 + a0 * 0.4,
        doc = 0.95 + u * 1.7,
        dai = R * (0.96 + q() * 0.26) + H * 0.1,
        S = (0.46 + R * (M > 8 ? 0.38 : 0.46)) * (0.92 + q() * 0.2),
        t =
          sang *
          (0.8 + 0.28 * u) *
          (0.72 + 0.4 * smooth(-0.6, 0.9, -Math.cos(a) * 0.7 + Math.sin(a) * 0.4) + (q() - 0.5) * 0.14);
      n.set(Math.cos(a) * 0.85, 0.5, Math.sin(a) * 0.85).normalize();
      the(
        lf,
        new THREE.Vector3(Math.cos(a) * R * 0.2, y + H * 0.13, Math.sin(a) * R * 0.2),
        n.clone(),
        S,
        0,
        [t * 0.95, t, t * 0.95],
        K.PINE,
        sway(u),
        3,
        {
          flat: 0.22,
          dir: new THREE.Vector3(Math.cos(a), -doc, Math.sin(a)),
          dai: dai * Math.sqrt(1 + doc * doc) * 0.74,
        },
      );
    }
  }
  for (let j = 0; j < 3; j++) {
    const a = 1.34 + (j - 1) * 1.1;
    n.set(Math.cos(a) * 0.8, 0.6, Math.sin(a) * 0.8).normalize();
    the(lf, new THREE.Vector3(0, 0.62 + H * 1.06, 0), n.clone(), 0.22, 0, [1, 1.05, 1], K.PINE, 0.1, 3, {
      flat: 0.15,
      dir: new THREE.Vector3(Math.cos(a) * 0.3, -1, Math.sin(a) * 0.3),
      dai: 0.5,
    });
  }
  lf.ix[1] = lf.ix[1].filter((_, i) => i % 12 < 6);
  /* góc nhìn ở phố gần như cố định: bỏ mặt sau của cành */ return [k.geometry(), lf.geometry()];
}
/** Cao độ mặt đồi tại x, z của phố; khớp với nui() trong blender/hog.py. */
export function caoDoi(x, z) {
  const s = smooth(-14.5, -25, z),
    t = smooth(-25, -44, z);
  return (
    s * (1.2 + 0.8 * Math.sin(x * 0.085 + 0.8) + 0.55 * Math.sin(x * 0.19 + z * 0.2)) +
    t * (1.8 + 1.5 * Math.sin(x * 0.07 + 2.2) + 0.9 * Math.sin(x * 0.16 - z * 0.1))
  );
}
const LOI = [
  [-6.35, -9],
  [-6.5, -12.5],
  [-4.9, -14.8],
  [-7, -17.2],
  [-10.6, -18.4],
  [-10.2, -20.2],
  [-12.2, -21.6],
  [-12.4, -23],
];
const xaLoi = (x, z) =>
  Math.min(
    ...LOI.slice(1).map(([bx, bz], i) => {
      const [ax, az] = LOI[i],
        t = clamp(((x - ax) * (bx - ax) + (z - az) * (bz - az)) / ((bx - ax) ** 2 + (bz - az) ** 2));
      return Math.hypot(x - ax - (bx - ax) * t, z - az - (bz - az) * t);
    }),
  );
const nhanBan = (D, CHO, base, la, cao) => {
  const nhom = new THREE.Group(),
    M = new THREE.Matrix4(),
    Q = new THREE.Quaternion(),
    V = new THREE.Vector3(),
    S = new THREE.Vector3(),
    Y = new THREE.Vector3(0, 1, 0),
    C = new THREE.Color();
  D.forEach(
    (G, v) =>
      CHO[v].length &&
      G.forEach((g, i) => {
        const m = new THREE.InstancedMesh(g, i ? la : base, CHO[v].length);
        CHO[v].forEach(([x, z, s, h], j) => {
          m.setMatrixAt(
            j,
            M.compose(
              V.set(x, cao(x, z), z),
              Q.setFromAxisAngle(Y, (h - 0.5) * 0.7),
              S.set(s, s * (0.92 + h * 0.18), s),
            ),
          );
          const t = 1 + (h - 0.5) * 0.24;
          m.setColorAt(j, C.setRGB(t, t, t * (1.05 + (0.5 - h) * 0.3)));
        });
        m.castShadow = m.receiveShadow = true;
        m.computeBoundingSphere();
        nhom.add(m);
      }),
  );
  nhom.soCay = CHO.map((L) => L.length);
  return nhom;
};
/** Đường ray của nhà ga: điểm tàu đỗ và hướng chạy ra khúc cua sau rừng. Hướng này song song với cạnh thềm trong hình nhà ga (ve/phothem.py). */
export const RAY_O = [31.5, -1.2],
  RAY = [0.631, -0.776];
/** Khoảng rừng phải để quang: quanh Lều Hét và dọc đường ray. */
const quang2 = (x, z) =>
  ((x + 30.6) / 7.4) ** 2 + ((z + 15.4) / 4.8) ** 2 < 1 ||
  ((dx, dz) => {
    const t = dx * RAY[0] + dz * RAY[1];
    return t > 0 && t < 27 && Math.abs(dx * RAY[1] - dz * RAY[0] + 0.7) < 2.6;
  })(x - RAY_O[0], z - RAY_O[1]);
/** Rừng thông trên đồi sau phố. Càng lên cao cây càng nhỏ và nhạt, nên quãng đồi ngắn trông như xa hàng dặm. Cây mọc thành cụm, chừa lối mòn, lâu đài và vài khoảng trống. Trả về một Group, tọa độ theo phố. */
export function rungDoi(base = suongKit(), la = suongKit(true)) {
  const r = rng(808),
    CHO = [[], [], []];
  for (let i = 0, thu = 0; i < 290 && thu < 9000; thu++) {
    const x = -46 + r() * 92,
      z = -14.8 - Math.pow(r(), 0.9) * 24,
      xa = smooth(-13, -29, z),
      dam =
        Math.sin(x * 0.23 + 1.1) * Math.sin(z * 0.42 + x * 0.05) +
        (hash(Math.floor(x / 3), Math.floor(z / 3)) - 0.5) * 0.8,
      quang = Math.hypot((x + 12.6) / 1.35, z + 22.6);
    if (dam < 0.05 - xa * 0.25 || xaLoi(x, z) < 1.5 - xa * 0.8 || quang < 3.4 || (Math.abs(x + 10.4) < 2.2 && z < -18))
      continue;
    const v = Math.floor(r() * 3),
      s = (r() < 0.2 ? 0.6 : 1) * (0.95 + r() * 0.45) * (1 - xa * 0.72);
    if (CHO.some((L) => L.some((c) => Math.hypot(c[0] - x, c[1] - z) < 0.62 * (c[2] + s)))) continue;
    CHO[v].push([x, z, s, r()]);
    i++;
  }
  CHO.forEach((L, v) => {
    CHO[v] = L.filter(([x, z]) => !quang2(x, z));
  }); /* bỏ sau khi trồng xong, để những cây còn lại vẫn đứng đúng chỗ cũ */
  return nhanBan(
    [thongXa(3, 0.62, 3.6, 5, 5), thongXa(8, 0.95, 2.9, 4, 7), thongXa(15, 1.18, 2.4, 4, 7)],
    CHO,
    base,
    la,
    (x, z) => caoDoi(x, z) - 0.1,
  );
}
/** Thông đứng quanh phố, dày cành hơn vì ở gần máy quay. L: [x, z, góc][] như DO.thong. */
export const thongPho = (L, base = suongKit(), la = suongKit(true)) =>
  nhanBan(
    [thongXa(8, 0.95, 2.9, 6, 10, 0.88), thongXa(15, 1.14, 2.5, 6, 10, 0.88)],
    [0, 1].map((v) =>
      L.filter((_, i) => i % 2 === v).map(([x, z, h = 0], i) => [
        x,
        z,
        1.35 + ((h * 7.3 + i * 0.37) % 1) * 0.45,
        (h * 3.7) % 1,
      ]),
    ),
    base,
    la,
    () => -0.05,
  );
/** Bỏ những cành thò ra ngoài tán lá: giữ thân và phần cành nằm gọn trong lòng tán. Trả về lưới mới dùng chung bảng đỉnh, kèm viền mực đã lọc. */
function tiaCanh(g) {
  const p = g.attributes.position,
    co = (x, y, z) => y < 3.1 || (x / 1.75) ** 2 + ((y - 4.05) / 1.15) ** 2 + ((z - 0.1) / 0.8) ** 2 < 1,
    I = g.index.array,
    J = [],
    r = new THREE.BufferGeometry();
  for (let i = 0; i < I.length; i += 3)
    if ([0, 1, 2].every((j) => co(p.getX(I[i + j]), p.getY(I[i + j]), p.getZ(I[i + j]))))
      J.push(I[i], I[i + 1], I[i + 2]);
  for (const k in g.attributes) r.setAttribute(k, g.attributes[k]);
  r.setIndex(J);
  r.boundingSphere = g.boundingSphere;
  const v = g.vien;
  if (!v) return r;
  const P = v.attributes.position.array,
    E = [];
  for (let e = 0; e < P.length / 12; e++)
    if (co(P[e * 12], P[e * 12 + 1], P[e * 12 + 2]) && co(P[e * 12 + 6], P[e * 12 + 7], P[e * 12 + 8])) E.push(e);
  const w = (r.vien = new THREE.BufferGeometry());
  for (const k in v.attributes) {
    const a = v.attributes[k],
      n = a.itemSize * 4,
      b = new a.array.constructor(E.length * n);
    E.forEach((e, i) => b.set(a.array.subarray(e * n, e * n + n), i * n));
    w.setAttribute(k, new THREE.BufferAttribute(b, a.itemSize, a.normalized));
  }
  w.setIndex(E.flatMap((_, i) => [0, 1, 2, 2, 1, 3].map((c) => i * 4 + c)));
  return r;
}
/** Cây sồi có lá: tán theo mùa cộng thân đã tỉa cành thò ra ngoài. Hiện nhóm này thì ẩn khối cay trụi, mùa đông thì ngược lại. L: [x, z, góc][] như DO.cay; cay: khối cay đã nướng. */
export function tanSoi(L, cay, base = mat(), la = laOf()) {
  const k = new Kit(),
    lf = new Kit(),
    r = rng(33),
    cum = [
      [[0, 4.15, 0.1], 1.25],
      [[-1.2, 3.75, 0.3], 0.98],
      [[1.2, 3.85, 0.15], 1.0],
      [[-0.55, 4.85, -0.05], 0.76],
      [[0.62, 4.95, -0.1], 0.74],
      [[0.25, 3.45, 0.95], 0.72],
      [[-0.75, 3.2, 0.8], 0.56],
      [[1.75, 3.3, 0.35], 0.52],
      [[-1.85, 3.2, 0.2], 0.5],
      [[0.1, 5.4, -0.1], 0.5],
    ];
  for (const [p, q] of cum)
    clump(k, lf, r, p, q, K.LEAF, {
      sway: (y) => clamp((y - 2.4) * 0.06, 0, 0.18),
      L: 0.34,
      dense: 1.1,
      tranh: cum,
      day: 2.7,
      dinh: 5.8,
    });
  const nhom = new THREE.Group(),
    M = new THREE.Matrix4();
  for (const [g, m] of [
    [k.geometry(), base],
    [lf.geometry(), la],
  ]) {
    const q = new THREE.InstancedMesh(g, m, L.length);
    L.forEach(([x, z, a = 0], i) => q.setMatrixAt(i, M.makeRotationY(a * 0.12).setPosition(x, 0, z)));
    q.castShadow = q.receiveShadow = true;
    q.computeBoundingSphere();
    nhom.add(q);
  }
  if (cay) {
    const q = new THREE.InstancedMesh(tiaCanh(cay.geometry), cay.material, L.length),
      Q = new THREE.Quaternion(),
      Y = new THREE.Vector3(0, 1, 0),
      S = new THREE.Vector3(1, 1, 1);
    L.forEach(([x, z, a = 0], i) => q.setMatrixAt(i, M.compose(n.set(x, 0, z), Q.setFromAxisAngle(Y, a), S)));
    q.castShadow = q.receiveShadow = true;
    q.computeBoundingSphere();
    nhom.add(gan(q));
  }
  return nhom;
}

/** Lửa Floo trong lò, vẽ bằng công thức nên lay động được: bốn lưỡi lửa hình giọt dính chân vào nhau, lồng ba lớp, lõi bạc hà, thân ngọc lục, ngọn sẫm, mép mờ. Kèm ánh xanh hắt lên miệng lò và mặt đường. Đặt trùng chỗ với khối lo. */
export function luaXanh() {
  const nhom = new THREE.Group(),
    u = { uTime: U.uTime, uNight: U.uNight },
    V =
      'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }';
  const lua = new THREE.Mesh(
    new THREE.PlaneGeometry(1.7, 1.9),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: u,
      vertexShader: V,
      fragmentShader: `varying vec2 vUv; uniform float uTime, uNight; vec4 ra;
    /* một lưỡi: giọt nước đáy tròn, ngọn thuôn uốn cong theo gió lửa. Trả về khoảng cách tới mép, dương là ở trong */
    float luoi(vec2 p, float x0, float w, float h, float f) {
      h *= 1. + .08*sin(uTime*(2.9 + f*.5) + f*5.) + .03*sin(uTime*6.1 + f*2.); float t = p.y/h, tt = clamp(t, 0., 1.);
      float x = p.x - x0 - (sin(tt*4.4 - uTime*2.4 + f*2.7)*.17 + sin(f*4.1)*.10)*tt*sqrt(tt)*(.45 + h*.5);
      float r = w*(tt < .26 ? sqrt(max(0., 1. - pow((.26 - tt)/.30, 2.))) : pow(max(0., 1. - pow((tt - .26)/.74, 1.15)), .92)); return r - abs(x) - max(0., t - 1.)*2. - max(0., -t)*2.;
    }
    float hoa(float a, float b, float k) { float h = clamp(.5 + .5*(a - b)/k, 0., 1.); return mix(b, a, h) + k*h*(1. - h); } /* hai lưỡi dính vào nhau ở chân, kẽ giữa bo tròn */
    float lop(vec2 p, float q) { p.y -= .02; p /= q; return hoa(hoa(luoi(p, .03, .33, 1.44, 3.), luoi(p, -.40, .25, .98, 1.), .10), hoa(luoi(p, .42, .25, 1.10, 2.), luoi(p, .16, .20, .74, 4.), .06), .10)*q; }
    void main() {
      vec2 p = vec2((vUv.x - .5)*1.7, vUv.y*1.9 - .08); float d0 = lop(p, 1.), d1 = lop(p, .74), d2 = lop(p*vec2(1.05,1.), .47), y = p.y;
      vec3 c = mix(vec3(.018,.40,.160), vec3(.003,.10,.050), smoothstep(.35,1.25, y)); c = mix(c, mix(vec3(.10,.78,.38), vec3(.020,.42,.17), smoothstep(.25,.98, y)), smoothstep(-.01,.10, d1)); c = mix(c, mix(vec3(.80,1.,.88), vec3(.30,.92,.55), smoothstep(.12,.62, y)), smoothstep(-.03,.10, d2)); ra = vec4(c, smoothstep(0., .06, d0)*.97);
      if (ra.a < .01) discard; gl_FragColor = vec4(ra.rgb*(1. + uNight*.55), ra.a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
    }),
  );
  lua.position.set(0, 1.2, 0.1);
  lua.rotation.x = -0.32;
  lua.renderOrder = 2;
  /* vẽ sau quầng sáng, để quầng rọi vách lò mà không làm bạc ngọn lửa */ nhom.add(lua);
  const quang = (w, h, k) =>
    new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: u,
        polygonOffset: true,
        polygonOffsetFactor: -4,
        polygonOffsetUnits: -4,
        vertexShader: V,
        fragmentShader: `varying vec2 vUv; uniform float uTime, uNight; void main() { float d = 1. - min(1., length(vUv - .5)*2.); gl_FragColor = vec4(vec3(.10,.80,.40)*d*d*${k.toFixed(2)}*mix(.30, 1., smoothstep(.1,.9, uNight))*(1. + .10*sin(uTime*5.3) + .06*sin(uTime*8.9)), 1.); }`,
      }),
    );
  const mieng = quang(3.5, 3.1, 0.5),
    san = quang(5.4, 4.2, 0.62);
  mieng.position.set(0, 1.15, 0.95);
  mieng.rotation.x = -0.5;
  san.position.set(0, 0.24, 1.7);
  san.rotation.x = -Math.PI / 2;
  nhom.add(mieng, san);
  mieng.renderOrder = san.renderOrder = 1;
  return nhom;
}
