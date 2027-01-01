// Đồ đạc trong sân vườn: mỗi loại vẽ một lượt cho mọi bản đang có trên đất. Giữ bản đồ bóng, chỗ có đồ và đường đi luôn
// khớp với cách bày của người chơi.
import * as THREE from '../vendor/three.min.js';
import { Kit, K, U, mat, laOf, inkOf, rng, smooth, clamp } from './kit.js';
import { clump } from './foliage.js';
import { LOAI, dungCay, dungThu, dungTru } from './caykhac.js';
import { bienThe, bakedMat, gan } from './baked.js';
import { C, Z0, I0, I1, J0, J1, GUONG, Nav, groundY, cells } from './dat.js';
import {
  ITEMS,
  NANG,
  NHA_MUA,
  bac,
  bacLon,
  coGuong,
  datOk,
  refs,
  kindOf,
  boxOf,
  center,
  coMon,
  cayChin,
  oDac,
  sanNha,
  vuCua,
} from './rules.js';
import { GIONG } from './laigiong.js';
import { bacNeu, daoNo } from './lichtet.js';
import { cropGeometry, mauGiong } from './crops.js';
/** Món sơn lại mượn lưới, cỡ, bóng và đèn của mẫu gốc. */
const gocCua = (k) => ITEMS[k]?.goc ?? k;
/**
 * Cách sơn theo mẫu gốc: [sắc chủ đạo của mẫu, phần ngả màu cho chỗ nhạt và xám (trắng, đá, sắt), phần giữ lại chênh
 * lệch sắc, có giữ nguyên màu xanh lá hay không (bỏ trống là giữ)]. ve/sonmon.py đọc đúng bảng này để tô hình nhỏ.
 */
const SON = {
  den: [0.1, 0.8, 0.45],
  coden: [0.1, 0.85, 0.45],
  odenmau: [0.1, 0.75, 0.12, 0],
  kebanh: [0.08, 0.25, 0.8],
  phaohoa: [0.76, 0.25, 0.45],
  leutrai: [0.11, 0.85, 0.45],
  otrung: [0.08, 0.4, 0.35],
  ghe: [0.08, 0.35, 0.45],
  conghoa: [0.07, 0.3, 0.45],
  dongho10: [0.06, 0.4, 0.45],
  kegiavi: [0.08, 0.25, 0.7],
  chongchong: [0.1, 0.3, 0.16, 0],
  bon: [0.06, 0.15, 0.45],
  quanco: [0.11, 0.8, 0.45],
  canhdao: [0.96, 0.25, 0.3],
  thungbia: [0.08, 0.3, 0.45],
  banan: [0.08, 0.35, 0.45],
  banhcuoi: [0.08, 0.7, 0.45],
  tunho: [0.08, 0.35, 0.45],
  hopthu: [0.02, 0.3, 0.45],
  kinhthienvan: [0.1, 0.35, 0.45],
  kinhlup: [0.1, 0.35, 0.45],
  ghemuriel: [0.0, 0.3, 0.45],
  kehat: [0.08, 0.3, 0.6],
  bunhinhoa: [0.07, 0.35, 0.45],
  sannhay: [0.08, 0.4, 0.45],
  dongho: [0.1, 0.5, 0.45],
  xebi: [0.07, 0.3, 0.45],
  giachoi: [0.08, 0.3, 0.45],
  beca: [0.1, 0.4, 0.45],
  tuhat: [0.08, 0.3, 0.6],
  dentroi: [0.08, 0.4, 0.45],
  xichdu: [0.08, 0.6, 0.45],
  thapbi: [0.07, 0.2, 0.45],
  mayanh: [0.08, 0.35, 0.45],
  chuongcu: [0.08, 0.35, 0.45],
  khomco: [0.08, 0.3, 0.45],
  bien: [0.08, 0.3, 0.45],
  duhe: [0.06, 0.6, 0.45],
  bunhin: [0.07, 0.35, 0.45],
  raotrang: [0.1, 0.92, 0.45],
  bi: [0.07, 0.2, 0.45],
  tuonglun: [0.0, 0.3, 0.55],
  dagach: [0.03, 0.2, 0.45],
  boncham: [0.11, 0.75, 0.45],
  thungthu: [0.0, 0.3, 0.45],
};
/** Sắc đèn đổi màu: số vòng cộng thêm vào sắc sơn, lần chạm thứ n lấy số thứ n. */
export const SAC_DEN = [0, 0.17, 0.33, 0.5, 0.67, 0.83];
const LA_DEN = new Set(['den', 'coden', 'odenmau']);
/** Màu quầng đèn của món sơn k, lệch thêm `them` vòng sắc: cùng tông với sơn nhưng tươi và sáng. */
export function mauQuang(k, them = 0) {
  const h = new THREE.Color(ITEMS[k].mau).getHSL({}, THREE.SRGBColorSpace).h;
  return new THREE.Color().setHSL((h + them) % 1, 0.85, 0.56, THREE.SRGBColorSpace);
}
/**
 * Sơn lại một vật liệu đã nướng ngay trong shader: sắc chủ đạo của mẫu quay sang sắc sơn, các sắc khác đi theo một phần nên vẫn nhiều tông;
 * chỗ xám và trắng ngả màu theo độ sáng sẵn có, lá xanh giữ nguyên. Sáng tối và nét vẽ còn nguyên, viền mực là khối riêng nên không đổi.
 * uMul (bóng mờ lúc đặt), tuyết và đèn đêm vẫn tính sau đó như thường.
 */
function sonMat(anh, k) {
  const it = ITEMS[k],
    [goc, nhat, giu, xanh = 1] = SON[it.goc] ?? [0.08, 0.4, 0.45],
    den = k === 'gx_den',
    sang = LA_DEN.has(it.goc),
    m = bakedMat(anh),
    truoc = m.onBeforeCompile;
  const n = parseInt(it.mau.slice(1), 16),
    c = [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255],
    lum = c[0] * 0.3 + c[1] * 0.55 + c[2] * 0.15,
    mx = Math.max(...c),
    sat = (mx - Math.min(...c)) / mx;
  const H = new THREE.Color(it.mau).getHSL({}, THREE.SRGBColorSpace).h,
    q = mauQuang(k);
  Object.assign(m.u, {
    uSonLa: { value: xanh },
    uSonA: { value: new THREE.Vector4(goc, H, nhat, giu) },
    uSonB: { value: new THREE.Vector4(c[0] / lum, c[1] / lum, c[2] / lum, THREE.MathUtils.clamp(sat / 0.6, 0.6, 1.2)) },
    uSonDen: { value: new THREE.Vector4(q.r, q.g, q.b, sang ? 0.75 : 0) },
  });
  m.son = { anh, k };
  m.onBeforeCompile = (s) => {
    truoc(s);
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform vec4 uSonA, uSonB, uSonDen; uniform float uSonLa;
        vec3 sonHsv(vec3 c) { float mx = max(c.r, max(c.g, c.b)), d = mx - min(c.r, min(c.g, c.b)), h = 0.; if (d > 1e-5) h = mx == c.r ? mod((c.g - c.b)/d, 6.) : mx == c.g ? (c.b - c.r)/d + 2. : (c.r - c.g)/d + 4.; return vec3(h/6., mx > 1e-5 ? d/mx : 0., mx); }
        vec3 sonRgb(vec3 c) { return c.z * mix(vec3(1.), clamp(abs(mod(c.x*6. + vec3(0., 4., 2.), 6.) - 3.) - 1., 0., 1.), c.y); }`,
      )
      .replace('#include <color_fragment>', '') /* màu từng bản chỉ để chở sắc đèn, không nhân vào hình */
      .replace(
        'diffuseColor.rgb *= uMul;',
        `{ vec3 g0 = pow(diffuseColor.rgb, vec3(1./2.2)), hsv = sonHsv(g0);
          float la = uSonLa * smoothstep(.19, .23, hsv.x) * (1. - smoothstep(.43, .48, hsv.x)) * smoothstep(.2, .35, hsv.y);
          float lech = fract(hsv.x - uSonA.x + .5) - .5;
          vec3 q = sonRgb(vec3(fract(uSonA.y + lech*uSonA.w), min(1., hsv.y*uSonB.w), hsv.z));
          float lum = dot(g0, vec3(.3, .55, .15));
          q = mix(q, min(uSonB.rgb * lum, vec3(1.)), (1. - smoothstep(.2, .55, hsv.y)) * uSonA.z);
          q = mix(q, g0, la);
          #ifdef USE_COLOR
          if (vColor.r > 0.) { vec3 w = sonHsv(q); q = sonRgb(vec3(fract(w.x + vColor.r), w.y, w.z)); }
          #endif
          diffuseColor.rgb = pow(q, vec3(2.2)); }
        diffuseColor.rgb *= uMul;`,
      );
    /* đèn sơn lại: quầng trên kính cũng ngả theo màu sơn, đèn đổi màu thì theo sắc của từng cây */
    s.fragmentShader = s.fragmentShader.replace(
      'if (uPhaLe > .5)',
      `if (uSonDen.w > 0.) { vec3 md = uSonDen.rgb;
        #ifdef USE_COLOR
        if (vColor.r > 0.) { vec3 w = sonHsv(md); md = sonRgb(vec3(fract(w.x + vColor.r), w.y, w.z)); }
        #endif
        totalEmissiveRadiance = mix(totalEmissiveRadiance, md * dot(totalEmissiveRadiance, vec3(.5)) * 1.3, uSonDen.w); }
        if (uPhaLe > .5)`,
    );
  };
  m.customProgramCacheKey = () => (den ? 'nuong-son-den' : 'nuong-son');
  return m;
}
/** Đồ thấp: đứng sau vẫn thấy mặt. */
const THAP = new Set([
  'luong',
  'da',
  'duonggach',
  'hoa',
  'bon',
  'ghe',
  'rao',
  'raotrang',
  'bien',
  'boncham',
  'tuonglun',
  'thungthu',
  'chuongcu',
  'nguqua',
  'banhchung',
  'hopthu',
  'thungbia',
]);

export const CO_NEU = 1.32; // cao quá mái xưởng, đứng đâu trong sân cũng thấy
const NEU = ['neuden', 'neuchuong', 'neuca', 'neuphao'];
const LEN = Object.fromEntries(Object.entries(NANG).map(([k, n]) => [n.mon, k]));

const M = new THREE.Matrix4(),
  P = new THREE.Vector3(),
  Q = new THREE.Quaternion(),
  S = new THREE.Vector3(),
  UP = new THREE.Vector3(0, 1, 0),
  HOP = new THREE.Box3();
/** Góc đặt đúng như lúc nướng (mặt khuất đã bỏ), và cỡ của từng món. */
const XOAY = { lo: -0.3, xebi: 0.75, bunhin: 0.12 },
  CO = {
    da: 0.73,
    rao: 0.974,
    bi: 0.95,
    goc: 0.92,
    song: 0.974,
    cupnha: 0.75,
    bomnuoc: 0.95,
    uphan: 1.05,
    tuhat: 1.02,
    conghoa: 0.95,
    duhe: 0.92,
    caythong: 0.98,
    raotrang: 0.974,
    dagach: 0.73,
    que: 0.95,
    giachoi: 0.86,
    banan: 1.02,
    xichdu: 0.96,
    leutrai: 0.98,
    leucuoi: 1.05,
    sannhay: 1.0,
    banhcuoi: 1.15,
    dongho10: 1.0,
    giaanh: 0.98,
    mayanh: 0.84,
    cotco: 1.1,
    vong: 0.86,
    daiphun: 0.95,
    kinhthienvan: 1.08,
    phuonghoang: 1.2,
    cupvang: 0.95,
  },
  LECH = { xebi: [-0.3, 0.12], lo: [-0.12, 0.1], ga: [-0.05, -0.15] };
const HOA = ['#f29ab4', '#ffd35a', '#c58be6', '#ffffff', '#ef6f7e'],
  NHIEU = { da: 160, rao: 160, song: 24, raotrang: 60, dagach: 80 };
/** Góc nghiêng dựng sẵn trong mô hình, chỉ để bóng nền xoay theo. */
const NGHIENG = { nhacay: -0.45, tiemweasley: -0.3 };
/** Đèn của năm căn nhà mua ở cửa hàng, tính từ tâm nhà lúc chưa xoay: x, y, z, độ sáng. */
const DEN_NHA = {
  denbuucuc: [[0, 1.45, 0.06, 1.05]],
  dengiay: [[0.16, 1.02, 0.06, 0.95]],
  dentet: [[0.17, 0.9, 0.06, 0.85]],
  congden: [
    [0, 1.5, 0.1, 1.1],
    [-0.62, 1.2, 0.1, 0.7],
    [0.62, 1.2, 0.1, 0.7],
  ],
  noibanh: [[0, 0.22, 0.34, 0.9]],
  choitra: [
    [-0.56, 1.32, 1.19, 1.1],
    [0.05, 0.8, 0.5, 0.9],
  ],
  thapcu: [[0.17, 0.95, 1.0, 1.0]],
  nhacay: [[-0.72, 2.45, 0.3, 1.3]],
  nhahagrid: [
    [-0.46, 0.9, 1.3, 1.3],
    [0.2, 0.7, 1.1, 0.9],
  ],
  tiemweasley: [
    [-1.55, 1.4, 0.69, 1.0],
    [0.82, 1.4, 1.42, 1.0],
    [-1.0, 0.8, 0.95, 1.2],
    [0.35, 0.8, 1.35, 1.2],
  ],
};
/** Các phần của món lớn ở từng bậc, cùng một gốc. Phần quay được (cánh cối, bánh guồng) do datmoi.js giữ. */
export const PHAN = {
  coixay: [[], ['coixay', 'coixay1'], ['coixay', 'coixay2'], ['coixay', 'coixay2', 'coixay3']],
  guong: [[], ['guong'], ['guong', 'guong2'], ['guong', 'guong2', 'guong3']],
  nhakinh: [[], ['nhakinh'], ['nhakinh', 'nhakinh2'], ['nhakinh', 'nhakinh2', 'nhakinh3']],
  sanbong: [[], ['sanbong'], ['sanbong', 'sanbong2'], ['sanbong', 'sanbong2', 'sanbong3']],
};
/** Diện tích đổ bóng nền: nửa rộng, nửa sâu, độ đậm, độ mềm. */
const BONG = {
  hopthu: [0.2, 0.18, 0.85, 0.4],
  thungbia: [0.27, 0.26, 0.9, 0.4],
  denbuucuc: [0.22, 0.2, 0.85, 0.4],
  ghemuriel: [0.6, 0.52, 0.95, 0.5],
  dengiay: [0.24, 0.17, 0.8, 0.4],
  neu: [0.16, 0.16, 0.85, 0.5],
  canhdao: [0.3, 0.3, 0.8, 0.5],
  dentet: [0.26, 0.26, 0.85, 0.4],
  quat: [0.36, 0.36, 0.9, 0.5],
  caudoi: [0.95, 0.2, 0.75, 0.4],
  nguqua: [0.62, 0.32, 0.8, 0.4],
  noibanh: [0.6, 0.6, 0.9, 0.5],
  tuongde: [0.62, 0.55, 0.95],
  congden: [0.95, 0.2, 0.75, 0.4],
  banhchung: [0.3, 0.26, 0.85, 0.4],
  minphale: [1.42, 1.42, 0.95],
  kegiavi: [0.68, 0.28, 0.85, 0.45],
  bando: [0.56, 0.3, 0.7, 0.4],
  beca: [0.66, 0.62, 0.92],
  choitra: [1.12, 1.12, 0.95],
  thapcu: [0.86, 0.86, 1],
  nhacay: [0.9, 0.86, 0.85, 0.7],
  nhahagrid: [1.42, 1.0, 1],
  tiemweasley: [1.28, 0.98, 1],
  cotco: [0.5, 0.45, 0.9],
  vong: [1.35, 0.32, 0.7, 0.4],
  daiphun: [0.95, 0.92, 0.95],
  kinhthienvan: [0.55, 0.5, 0.7, 0.4],
  phuonghoang: [0.55, 0.5, 0.9],
  cupvang: [0.66, 0.62, 0.95],
  kehat: [0.85, 0.3, 0.9],
  bunhinhoa: [0.42, 0.3, 0.8, 0.4],
  lofloo: [0.85, 0.42, 0.9],
  giaanh: [0.45, 0.35, 0.8],
  mayanh: [0.3, 0.28, 0.75],
  leucuoi: [1.7, 1.25, 0.95],
  sannhay: [1.35, 1.3, 0.3, 0.3],
  banhcuoi: [0.6, 0.55, 0.95],
  dongho10: [0.4, 0.3, 0.95],
  raotrang: [0.72, 0.04, 0.5, 0.3],
  thungthu: [0.14, 0.14, 0.8, 0.4],
  chongchong: [0.14, 0.14, 0.8, 0.4],
  boncham: [0.26, 0.26, 0.85, 0.4],
  tuonglun: [0.2, 0.2, 0.85, 0.35],
  giachoi: [0.66, 0.14, 0.75, 0.35],
  banan: [0.8, 0.5, 0.75, 0.4],
  xichdu: [0.9, 0.35, 0.8, 0.4],
  leutrai: [1.0, 0.85, 0.95],
  que: [0.42, 0.42, 0.85, 0.4],
  coixay: [1.15, 1.1, 1],
  nhakinh: [1.85, 1.1, 0.95],
  sanbong: [2.2, 0.2, 0.3],
  bigiai: [0.85, 0.8, 0.95],
  vac: [0.95, 0.75, 0.85],
  dentroi: [0.4, 0.4, 0.8],
  conghoa: [0.95, 0.25, 0.75],
  duhe: [0.8, 0.7, 0.8],
  thapbi: [0.6, 0.5, 0.95],
  caythong: [0.6, 0.55, 1, 0.75],
  kebanh: [1.0, 0.25, 0.9],
  bomnuoc: [0.45, 0.45, 0.8],
  khomco: [0.85, 0.25, 0.8],
  uphan: [0.5, 0.4, 0.9],
  tuhat: [0.62, 0.22, 0.95],
  chuongcu: [0.14, 0.14, 0.8, 0.6],
  bien: [0.75, 0.08, 0.5, 0.3],
  lo: [0.95, 0.95, 0.9],
  ga: [0.95, 0.75, 1],
  kho: [1.4, 1.0, 1],
  gieng: [0.55, 0.55, 0.9],
  xebi: [0.75, 0.45, 0.8],
  bunhin: [0.1, 0.1, 0.8],
  cay: [0.24, 0.24, 0.85, 0.95],
  rao: [0.72, 0.04, 0.6, 0.3],
  den: [0.1, 0.1, 0.8, 0.4],
  ghe: [0.55, 0.2, 0.7, 0.3],
  bi: [0.5, 0.2, 0.8, 0.3],
  tong: [0.4, 0.25, 0.7, 0.35],
  bon: [0.28, 0.28, 0.85, 0.35],
  goc: [0.3, 0.3, 0.8, 0.4],
  coden: [0.16, 0.16, 0.85, 0.35],
  quanco: [0.4, 0.4, 0.9, 0.35],
  tunho: [0.48, 0.2, 0.75, 0.3],
  bunhin2: [0.16, 0.12, 0.8, 0.35],
  kinhlup: [0.14, 0.14, 0.8, 0.35],
  dongho: [0.38, 0.38, 0.85, 0.3],
  otrung: [0.45, 0.45, 0.85, 0.3],
  odenmau: [0.12, 0.12, 0.8, 0.35],
  cupnha: [1.12, 0.2, 0.85, 0.3],
  hoa: [0.22, 0.22, 0.8, 0.45],
  da: [0.3, 0.3, 0.25, 0.2],
  luong: [1.32, 1.32, 0.9, 0.3],
};

/** Ba dáng tán: tròn, tròn lệch và cao. Hai dáng đầu là cây ăn quả. */
const TAN = [
  [
    [[0, 1.98, 0.02], 0.8],
    [[0.6, 1.62, 0.22], 0.56],
    [[-0.55, 1.72, -0.18], 0.55],
    [[-0.14, 2.52, 0.08], 0.47],
    [[0.12, 1.6, 0.52], 0.44],
    [[-0.42, 1.42, 0.32], 0.36],
  ],
  [
    [[0.06, 1.9, 0], 0.78],
    [[-0.62, 1.58, 0.2], 0.52],
    [[0.58, 1.8, -0.14], 0.56],
    [[0.2, 2.44, 0.06], 0.48],
    [[-0.2, 1.52, 0.52], 0.42],
    [[0.5, 1.4, 0.34], 0.38],
  ],
  [
    [[0, 1.62, 0], 0.72],
    [[0.03, 2.3, 0], 0.6],
    [[-0.04, 2.92, 0.02], 0.41],
    [[0.5, 1.46, 0.24], 0.44],
    [[-0.5, 1.54, 0.06], 0.45],
    [[0.02, 1.32, 0.46], 0.4],
  ],
];
/* dáng thứ ba trước đây là ba quả cầu chồng nhau, nhìn ra người tuyết: thay bằng ba cây rừng khác nhau: cao lệch,
   xòe rộng, hai ngọn */
TAN[2] = [
  [[-0.14, 1.7, 0.04], 0.74],
  [[0.24, 2.22, -0.06], 0.6],
  [[0.02, 2.72, 0.02], 0.42],
  [[0.56, 1.62, 0.16], 0.46],
  [[-0.62, 1.96, 0.02], 0.42],
  [[-0.1, 1.4, 0.48], 0.4],
  [[0.42, 2.66, 0.1], 0.3],
];
TAN[3] = [
  [[0, 1.92, -0.04], 0.74],
  [[-0.78, 1.78, 0.06], 0.54],
  [[0.8, 1.86, -0.02], 0.52],
  [[-0.36, 2.28, 0.04], 0.5],
  [[0.4, 2.36, 0], 0.5],
  [[0.2, 1.56, 0.54], 0.44],
  [[-0.44, 1.5, 0.44], 0.38],
  [[1.12, 1.62, 0.12], 0.34],
];
TAN[4] = [
  [[-0.3, 1.72, 0.06], 0.6],
  [[0.34, 1.6, 0.04], 0.56],
  [[-0.42, 2.34, 0], 0.5],
  [[-0.36, 2.84, 0.04], 0.34],
  [[0.44, 2.14, 0], 0.46],
  [[0.48, 2.56, 0.04], 0.3],
  [[0.04, 1.38, 0.46], 0.4],
];
const dangCay = (v) => (v % 3 < 2 ? v % 3 : 2 + (Math.floor(v / 3) % 3));
/** Tán sồi của nhà trên cây: ôm phía sau và hai bên, chừa mặt trước cho căn nhà. */
const TAN_SOI = [
  [[0.02, 3.98, -1.28], 0.74],
  [[-0.72, 3.7, -1.2], 0.56],
  [[0.78, 3.72, -1.2], 0.56],
  [[-1.32, 3.1, -0.98], 0.6],
  [[1.32, 3.14, -1.02], 0.6],
  [[-1.66, 2.42, -0.82], 0.42],
  [[1.66, 2.46, -0.86], 0.42],
  [[0.04, 3.22, -1.42], 0.66],
  [[-0.68, 3.04, -1.34], 0.55],
  [[0.72, 3.08, -1.36], 0.55],
];
/** Điểm xa nhất của tán theo hướng d kể từ giữa tán. */
const meTan = (cum, d) =>
  Math.max(
    0,
    ...cum.map(([[a, b, c], R]) => {
      const o = [-a, 1.75 - b, -c],
        k = d[0] * o[0] + (d[1] * o[1]) / 0.774 + d[2] * o[2],
        A = d[0] ** 2 + d[1] ** 2 / 0.774 + d[2] ** 2,
        q = k * k - A * (o[0] ** 2 + o[1] ** 2 / 0.774 + o[2] ** 2 - R * R);
      return q < 0 ? 0 : (-k + Math.sqrt(q)) / A;
    }),
  );
function tanCay(
  kind,
  seed,
  base,
  cum = TAN[{ 21: 0, 47: 1 }[seed] ?? 2],
  day = 0.95,
  dinh = seed === 33 ? 3.25 : 2.95,
) {
  const k = new Kit(),
    lf = new Kit(),
    r = rng(seed),
    o = {
      sway: (y) => clamp((y - 0.8) * 0.13, 0, 0.3),
      L: 0.24,
      W: 0.085,
      dense: 1.3,
      core: 0.5,
      mix: kind === K.BLOOM ? 0.13 : 0,
    };
  for (const [p, q] of cum) clump(k, lf, r, p, q, kind, { ...o, tranh: cum, day, dinh });
  return [
    [k.geometry(), base],
    [lf.geometry(), laOf()],
  ];
}
/** Đổi sắc cả tán: cây ngả vàng, cây ngả xanh sẫm, để rừng không cùng một màu. */
function nhuom(tan, r, g, b) {
  for (const [m] of tan) {
    const a = m.attributes.aMau;
    for (let i = 0; i < a.count; i++)
      a.setXYZ(i, Math.min(1, a.getX(i) * r), Math.min(1, a.getY(i) * g), Math.min(1, a.getZ(i) * b));
  }
  return tan;
}
function buiHoa(c, seed, base, h = 0.5, R = 0.4) {
  const k = new Kit(),
    lf = new Kit();
  clump(k, lf, rng(seed), [0, h * R * 1.24, 0], R, K.LEAF, { L: 0.16, W: 0.06, dense: 1.8, hoa: c });
  return [
    [k.geometry(), base],
    [lf.geometry(), laOf()],
  ];
}

/** Khối tròn xoay khép kín không mối nối để viền mực liền mạch và pháp tuyến miệng chậu hướng thẳng lên đón tuyết. */
function vongQuay(H, n = 18) {
  const p = [],
    ix = [];
  for (const [r, y] of H)
    for (let j = 0; j < n; j++) {
      const a = (j / n) * Math.PI * 2;
      p.push(Math.cos(a) * r, y, Math.sin(a) * r);
    }
  for (let i = 0; i < H.length - 1; i++)
    for (let j = 0; j < n; j++) {
      const j1 = (j + 1) % n,
        a = i * n + j,
        b = i * n + j1,
        c = a + n,
        d = b + n;
      ix.push(a, c, b, b, c, d);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setIndex(ix);
  g.computeVertexNormals();
  return g;
}
/** Chậu đất nung vẽ tay dùng chung cho mọi giống lạ: vành miệng dày đón tuyết mùa đông, lòng chậu vun đất nâu. */
function dungChauGom(base) {
  const k = new Kit(),
    c1 = new THREE.Color(),
    c2 = new THREE.Color();
  k.add(
    vongQuay(
      [
        [0.006, 0.004],
        [0.192, 0.004],
        [0.204, 0.032],
        [0.22, 0.12],
        [0.242, 0.22],
        [0.26, 0.305],
      ],
      18,
    ),
    '#c8683a',
    {
      ao: 0.28,
      cf: (x, y, z) => c1.set('#a84a24').lerp(c2.set('#d5723e'), clamp(y / 0.3 + Math.sin(x * 9 + z * 7) * 0.06, 0, 1)),
    },
  );
  k.cyl(0.251, 0.245, 0.024, 18, '#b5552b', { p: [0, 0.232, 0], ao: 0.12, ink: false });
  k.add(
    vongQuay(
      [
        [0.258, 0.302],
        [0.312, 0.318],
        [0.32, 0.35],
        [0.308, 0.365],
        [0.264, 0.365],
        [0.252, 0.332],
      ],
      18,
    ),
    '#df824e',
    { ao: 0.14 },
  );
  k.add(
    vongQuay(
      [
        [0.255, 0.334],
        [0.185, 0.348],
        [0.095, 0.356],
        [0.005, 0.359],
      ],
      16,
    ),
    '#5b381f',
    {
      ao: 0.1,
      ink: false,
      cf: (x, y, z) => c1.set('#4e2f19').lerp(c2.set('#714628'), clamp(0.5 + (x - z) * 1.4, 0, 1)),
    },
  );
  for (const [x, z, r] of [
    [-0.11, 0.09, 0.022],
    [0.12, 0.07, 0.019],
    [0.03, -0.12, 0.021],
  ])
    k.ball(r, '#7a4d2c', { d: 0, p: [x, 0.35, z], s: [1.2, 0.55, 1], ao: 0.3, ink: false });
  const g = k.geometry();
  return [[g, base], ...(g.muc ? [[g.muc, inkOf()]] : [])];
}
/** Tỉ lệ và độ cao từng cây trong chậu để tổng chiều cao chậu + cây luôn quanh 0,9. */
const CO_CAY_CHAU = {
  lua: [0.42, 0.33, 0, 0, 4, 0.07],
  dau: [0.8, 0.33, 0, 0, 3, 0.06],
  bi: [0.9, 0.34, -0.015, -0.015],
  man: [0.47, 0.315, 0, 0],
  ken: [0.69, 0.33, 0.02, -0.02],
  nhay: [1.16, 0.34, 0, 0],
  dautay: [1.22, 0.34, 0, 0],
  sam: [1.1, 0.36, 0, 0.04],
};
/** Trồng nhiều khóm quanh tâm chậu cho đầy: nhân lưới thành n bản, mỗi bản xoay đều và lệch tâm một chút. */
function nhanKhom(g, n, lech) {
  const ra = new THREE.BufferGeometry(),
    dem = g.attributes.position.count,
    xoay = { position: lech, normal: 0, aFruit: lech };
  for (const [ten, a] of Object.entries(g.attributes)) {
    const k = a.itemSize,
      m = new a.array.constructor(a.array.length * n),
      q = new THREE.BufferAttribute(m, k, a.normalized);
    for (let b = 0; b < n; b++) {
      m.set(a.array, b * a.array.length);
      if (!(ten in xoay)) continue;
      const t = (b / n) * Math.PI * 2 + 0.4,
        co = Math.cos(t),
        si = Math.sin(t),
        l = xoay[ten];
      for (let i = 0; i < dem; i++) {
        const j = b * dem + i,
          x = a.getX(i),
          z = a.getZ(i);
        if (ten === 'aFruit' && !a.getW(i)) continue;
        q.setX(j, x * co + z * si + l * co);
        q.setZ(j, z * co - x * si - l * si);
      }
    }
    ra.setAttribute(ten, q);
  }
  const I = g.index.array,
    L = new Uint32Array(I.length * n);
  for (let b = 0; b < n; b++) for (let i = 0; i < I.length; i++) L[b * I.length + i] = I[i] + b * dem;
  ra.setIndex(new THREE.BufferAttribute(L, 1));
  return ra;
}
function dungChauCay(id, cropMat) {
  const [c] = GIONG[id],
    [sc, y0, dx, dz, khom = 1, lech = 0] = CO_CAY_CHAU[c];
  let g = cropGeometry[c]();
  if (khom > 1) g = nhanKhom(g, khom, lech / sc);
  const P0 = g.attributes.position,
    F0 = g.attributes.aFruit,
    n = P0.count;
  for (let i = 0; i < n; i++) {
    let x = P0.getX(i) * sc + dx,
      y = P0.getY(i) * sc + y0,
      z = P0.getZ(i) * sc + dz;
    if (y < 0.34) {
      y = Math.max(0.05, y);
      const r = Math.hypot(x, z),
        rm = 0.16 + y * 0.22;
      if (r > rm) {
        x *= rm / r;
        z *= rm / r;
      }
    }
    P0.setXYZ(i, x, y, z);
    if (F0.getW(i) > 0) F0.setXYZ(i, F0.getX(i) * sc + dx, F0.getY(i) * sc + y0, F0.getZ(i) * sc + dz);
  }
  const grow = new Float32Array(n * 2),
    tint = new Float32Array(n * 4),
    [mr, mg, mb] = mauGiong(id) ?? [1, 1, 1];
  for (let i = 0; i < n; i++) {
    grow[i * 2] = 1;
    grow[i * 2 + 1] = 0.1;
    tint[i * 4] = mr;
    tint[i * 4 + 1] = mg;
    tint[i * 4 + 2] = mb;
    tint[i * 4 + 3] = 0;
  }
  g.setAttribute('aGrow', new THREE.Float32BufferAttribute(grow, 2));
  g.setAttribute('aTint', new THREE.Float32BufferAttribute(tint, 4));
  g.computeBoundingSphere();
  return [[g, cropMat]];
}
/**
 * Lọc bỏ 3 ngăn gỗ và 14 lọ nướng sẵn bên trong kệ hạt, giữ nguyên khung cột, vách lưng, mái ngói, bảng treo và hoa lá.
 */
function gonKeHat(g) {
  const pos = g.attributes.position,
    ix = g.index.array,
    m = new Map(),
    idOf = new Int32Array(pos.count),
    T = [],
    khoa = (x, y, z) => `${Math.round(x * 1024)},${Math.round(y * 1024)},${Math.round(z * 1024)}`;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      y = pos.getY(i),
      z = pos.getZ(i),
      k = khoa(x, y, z);
    let u = m.get(k);
    if (u === undefined) {
      m.set(k, (u = T.length));
      T.push([x, y, z, k]);
    }
    idOf[i] = u;
  }
  const adj = Array.from({ length: T.length }, () => []);
  for (let t = 0; t < ix.length; t += 3) {
    const a = idOf[ix[t]],
      b = idOf[ix[t + 1]],
      c = idOf[ix[t + 2]];
    adj[a].push(b, c);
    adj[b].push(a, c);
    adj[c].push(a, b);
  }
  const vis = new Uint8Array(T.length),
    xoa = new Uint8Array(T.length),
    xoaK = new Set();
  for (let v = 0; v < T.length; v++) {
    if (vis[v] || !adj[v].length) continue;
    const q = [v],
      comp = [];
    vis[v] = 1;
    let x0 = 1e9,
      x1 = -1e9,
      y0 = 1e9,
      y1 = -1e9,
      z0 = 1e9,
      z1 = -1e9;
    while (q.length) {
      const u = q.pop(),
        [x, y, z] = T[u];
      comp.push(u);
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      y0 = Math.min(y0, y);
      y1 = Math.max(y1, y);
      z0 = Math.min(z0, z);
      z1 = Math.max(z1, z);
      for (const w of adj[u])
        if (!vis[w]) {
          vis[w] = 1;
          q.push(w);
        }
    }
    if (
      y1 < 1.36 &&
      z1 > -0.17 &&
      ((x0 > -0.78 && x1 < 0.78 && z1 < 0.3) || x1 - x0 > 1.5 || (z0 < -0.15 && z1 > 0.24 && y1 - y0 < 0.12))
    )
      for (const u of comp) {
        xoa[u] = 1;
        xoaK.add(T[u][3]);
      }
  }
  const I = [];
  for (let t = 0; t < ix.length; t += 3) if (!xoa[idOf[ix[t]]]) I.push(ix[t], ix[t + 1], ix[t + 2]);
  g.setIndex(new THREE.BufferAttribute(new ix.constructor(I), 1));
  if (g.vien) {
    const { position: vp, aB: vb, aN1: vn1, aN2: vn2 } = g.vien.attributes,
      so = vp.count / 4,
      E = [];
    for (let e = 0; e < so; e++) {
      const o = e * 4;
      if (
        !xoaK.has(khoa(vp.getX(o), vp.getY(o), vp.getZ(o))) &&
        !xoaK.has(khoa(vp.getX(o + 2), vp.getY(o + 2), vp.getZ(o + 2)))
      )
        E.push(e);
    }
    const P2 = new Float32Array(E.length * 12),
      B2 = new Float32Array(E.length * 12),
      N1 = new Int8Array(E.length * 16),
      N2 = new Int8Array(E.length * 16),
      VI = new (E.length * 4 > 65535 ? Uint32Array : Uint16Array)(E.length * 6);
    E.forEach((e, i) => {
      P2.set(vp.array.subarray(e * 12, e * 12 + 12), i * 12);
      B2.set(vb.array.subarray(e * 12, e * 12 + 12), i * 12);
      N1.set(vn1.array.subarray(e * 16, e * 16 + 16), i * 16);
      N2.set(vn2.array.subarray(e * 16, e * 16 + 16), i * 16);
      VI.set(
        [0, 1, 2, 2, 1, 3].map((c) => i * 4 + c),
        i * 6,
      );
    });
    g.vien.setAttribute('position', new THREE.BufferAttribute(P2, 3));
    g.vien.setAttribute('aB', new THREE.BufferAttribute(B2, 3));
    g.vien.setAttribute('aN1', new THREE.BufferAttribute(N1, 4, true));
    g.vien.setAttribute('aN2', new THREE.BufferAttribute(N2, 4, true));
    g.vien.setIndex(new THREE.BufferAttribute(VI, 1));
  }
}
const KE_NGAN = [
  [0.08, 0.52, 0.22],
  [0.36, 0.45, 0.16],
  [0.64, 0.38, 0.1],
  [0.92, 0.32, 0.05],
];
function dungNganKe(base) {
  const k = new Kit();
  KE_NGAN.forEach(([y, d], i) => {
    k.box(1.68, 0.046, d, i % 2 ? '#a96e35' : '#b77b40', { p: [0, y, -0.18 + d / 2], ao: 0.2 });
    k.box(1.68, 0.058, 0.028, '#875327', { p: [0, y - 0.008, -0.18 + d], ao: 0.18 });
    for (const s of [-1, 1]) k.box(0.065, 0.052, 0.44, '#7d4c24', { p: [s * 0.82, y - 0.03, 0.04], ao: 0.25 });
  });
  const g = k.geometry();
  return [[g, base], ...(g.muc ? [[g.muc, inkOf()]] : [])];
}
function dungLoKe(ds, base) {
  const k = new Kit(),
    hu = vongQuay(
      [
        [0.004, 0],
        [0.074, 0],
        [0.088, 0.02],
        [0.09, 0.118],
        [0.066, 0.148],
        [0.058, 0.164],
      ],
      14,
    ),
    nhan = vongQuay(
      [
        [0.0915, 0.056],
        [0.0915, 0.078],
      ],
      14,
    ),
    NAP = ['#d9604a', '#e8b04a', '#6f9a4a', '#c98a5a'];
  ds.forEach((id, i) => {
    const tang = i >> 2,
      cot = i % 4,
      [yN, , zL] = KE_NGAN[tang],
      x = -0.54 + cot * 0.36,
      y = yN + 0.023,
      z = zL + ((cot + tang) % 2 ? 0.014 : -0.012),
      mau = GIONG[id][3];
    k.at(
      x,
      y,
      z,
      (((i * 1.7) % 1) - 0.5) * 0.4,
      () => {
        k.add(hu, mau, { ao: 0.22 });
        k.add(nhan, '#f7ecd0', { ao: 0.05, ink: false });
        k.cyl(0.066, 0.066, 0.014, 12, '#7a4c24', { p: [0, 0.156, 0], ao: 0.1, ink: false });
        k.ball(0.08, NAP[(i + tang) % 4], { d: 1, sm: true, p: [0, 0.172, 0], s: [1, 0.44, 1], ao: 0.18 });
      },
      0.96,
    );
  });
  const g = k.geometry();
  return [[g, base], ...(g.muc ? [[g.muc, inkOf()]] : [])];
}

/**
 * Cây rụng lá mùa đông: cành chính từ thân tỏa tới từng cụm tán, rồi nhánh và cành con chạm mép tán. qua: chỗ treo quả,
 * có sẵn cành con tới đó.
 */
function canhTro(seed, base, cum, qua = [], goc = [0, 1.02, 0], to = 1) {
  const k = new Kit(),
    r = rng(seed),
    a = new THREE.Vector3(),
    b = new THREE.Vector3(),
    q = new THREE.Quaternion(),
    e = new THREE.Euler(),
    len = new THREE.Vector3(0, 1, 0),
    sway = (y) => clamp((y - 0.9) * 0.08, 0, 0.2);
  const que = (A, B, r1, r2, mau, n = 5) => {
    a.set(...A);
    b.set(...B);
    const d = b.clone().sub(a),
      L = d.length();
    if (L < 0.03) return;
    e.setFromQuaternion(q.setFromUnitVectors(len, d.divideScalar(L)));
    k.cyl(r2, r1, L * 1.04, n, mau, {
      p: a.add(b).multiplyScalar(0.5).toArray(),
      r: [e.x, e.y, e.z],
      sway,
      ao: 0.1,
      ink: r1 > 0.03,
    });
  };
  const giua = (A, B, t, xe) => A.map((v, i) => v + (B[i] - v) * t + (r() - 0.5) * xe),
    M = ['#6f4e38', '#7a5840', '#64452f'],
    mau = () => M[Math.floor(r() * 3)],
    tam = cum.map(([p, R]) => ({ p, R }));
  const nhanh = (A, B, r1, sau) => {
    const g = giua(A, B, 0.5, 0.1);
    g[1] += 0.04;
    que(A, g, r1, r1 * 0.74, mau());
    que(g, B, r1 * 0.74, r1 * 0.4, mau());
    if (sau > 0)
      for (let i = 0; i < 2; i++) {
        const s = i ? g : giua(g, B, 0.55, 0),
          d = [B[0] - A[0], B[1] - A[1], B[2] - A[2]],
          l = Math.hypot(...d) * (0.42 + r() * 0.2),
          c = 0.9 * (i ? 1 : -1) + (r() - 0.5) * 0.5,
          x = d[0] * Math.cos(c) - d[2] * Math.sin(c),
          z = d[0] * Math.sin(c) + d[2] * Math.cos(c),
          m = Math.hypot(x, d[1], z) || 1;
        nhanh(
          s,
          [s[0] + (x / m) * l, s[1] + (Math.abs(d[1]) / m) * l * 0.8 + l * 0.45, s[2] + (z / m) * l],
          r1 * 0.42,
          sau - 1,
        );
      }
  };
  for (const { p, R } of tam) {
    const day = [p[0] * 0.75, p[1] - R * 0.2, p[2] * 0.75];
    const g = giua(goc, day, 0.5, 0.12);
    que(goc, g, 0.1 * to, 0.075 * to, mau(), 6);
    que(g, day, 0.075 * to, 0.05 * to, mau(), 6);
    for (let i = 0; i < 5; i++) {
      const c = i * 1.257 + r() * 0.8,
        h = 0.15 + r() * 0.75,
        w = Math.sqrt(1 - h * h);
      nhanh(
        i % 2 ? day : giua(g, day, 0.6, 0),
        [p[0] + Math.cos(c) * w * R * 0.92, p[1] + h * R * 0.86, p[2] + Math.sin(c) * w * R * 0.92],
        0.036 * to,
        1,
      );
    }
  }
  for (const Q of qua) {
    const g = tam.reduce((m, t) =>
      Math.hypot(...t.p.map((v, i) => v - Q[i])) < Math.hypot(...m.p.map((v, i) => v - Q[i])) ? t : m,
    );
    que(giua(g.p, Q, 0.25, 0.05), [Q[0], Q[1] + 0.06, Q[2]], 0.02, 0.011, mau(), 4);
  }
  return [[k.geometry(), base]];
}

export class Vuon {
  constructor(scene, art, moi, base) {
    this.scene = scene;
    this.anh = {};
    this.moi = moi;
    this.nav = new Nav();
    this.im = {};
    this.parts = {};
    this.vatSonCo = {};
    this.denMau = new Map();
    this.quat = [];
    this.lan = 0;
    this.khac = [];
    this.art = art;
    this.nhaMua = {};
    this.base = base;
    for (const [k, m] of Object.entries(art)) if (m.isMesh) this.parts[k] = [[m.geometry, m.material]];
    /* cây: thân nướng trong Blender, tán lá ghép từng chiếc; hoa và bồn hoa thêm lá */
    this.tan = [
      tanCay(K.BLOOM, 21, base),
      tanCay(K.BLOOM, 47, base),
      tanCay(K.LEAF, 33, base),
      nhuom(tanCay(K.LEAF, 34, base, TAN[3], 0.95, 2.8), 1.14, 1.03, 0.78),
      nhuom(tanCay(K.LEAF, 35, base, TAN[4], 0.95, 3.05), 0.8, 0.93, 1.02),
    ];
    const choQua = [],
      tao = new Kit(),
      r = rng(8);
    for (let i = 0, thu = 0; i < 26 && thu < 900; thu++) {
      const a = r() * 6.3,
        h = r() * 1.15 - 0.4,
        q = Math.sqrt(1 - h * h),
        d = [Math.cos(a) * q, h, Math.sin(a) * q],
        [A, B] = [meTan(TAN[0], d), meTan(TAN[1], d)];
      if (Math.abs(A - B) > 0.07 || Math.min(A, B) < 0.4) continue;
      const R = (A + B) / 2 + 0.035;
      tao.qua(0.08, r() < 0.78 ? '#d8402c' : '#e8a03a', { p: [d[0] * R, 1.75 + d[1] * R, d[2] * R], ink: false });
      choQua.push([d[0] * R, 1.75 + d[1] * R, d[2] * R]);
      i++;
    } // chỉ treo ở chỗ hai dáng tán cùng có lá, nên quả không lơ lửng
    this.tan.forEach((t, i) => {
      this.parts[`tan${i}`] = t;
    });
    this.dungTru = () => {
      this.dungTru = null;
      TAN.forEach((t, i) => {
        if (this.tan[i]) this.parts[`tru${i}`] = canhTro(140 + i, base, t, i < 2 ? choQua : []);
      });
      Object.assign(this.parts, dungTru(base, canhTro));
    };
    /* cành trụi lá dựng khi cần, để mở trại nhanh hơn */
    this.parts.tao = [[tao.geometry(), base]];
    Object.assign(this.parts, dungCay(base));
    HOA.forEach((c, i) => {
      this.parts[`hoa${i}`] = buiHoa(c, 60 + i, base);
      this.parts[`bonla${i}`] = buiHoa(c, 80 + i, base, 1.15, 0.33);
    });
    /* quầng sáng quanh đèn ban đêm */
    this.quang = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uNight: U.uNight },
        vertexShader:
          'varying vec2 vUv; void main() { vUv = uv - .5; vec4 c = modelViewMatrix * instanceMatrix * vec4(0., 0., 0., 1.); float s = length(instanceMatrix[0].xyz); gl_Position = projectionMatrix * (c + vec4(position.xy * s, .5, 0.)); }',
        fragmentShader:
          'varying vec2 vUv; uniform float uNight; void main() { float d = 1. - min(1., length(vUv)*2.); gl_FragColor = vec4(vec3(1., .66, .26)*d*d*uNight*.85, 1.); }',
      }),
      24,
    );
    this.quang.frustumCulled = false;
    this.quang.renderOrder = 3;
    scene.add(this.quang);
    this.ghostMat = {};
    this.site = new Uint8Array(256 * 256 * 4);
    this.tex = new THREE.DataTexture(this.site, 256, 256, THREE.RGBAFormat);
    this.tex.magFilter = this.tex.minFilter = THREE.LinearFilter;
    U.uSite.value = this.tex;
  }

  /** Đồ kỷ niệm và giá đồng hồ cát tải sau khi trại đã mở, để màn chờ không lâu thêm. */
  them(art) {
    for (const [k, m] of Object.entries(art))
      if (m.isMesh) {
        let vl = m.material;
        if (NHA_MUA.includes(k)) this.nhaMua[k] = { goc: (vl = bakedMat(art.anh)), sang: art.sang?.[k] }; // mỗi căn một vật liệu, để màu của căn này không lây sang căn kia
        if (k === 'kehat') {
          gonKeHat(m.geometry);
          this.parts.kehat_ngan ??= dungNganKe(this.base);
          this.keHatKy = null;
        }
        this.parts[k] = [[m.geometry, vl]];
        this.anh[k] = art.anh;
        if (k === 'nhacay') {
          this.parts.tansoi ??= tanCay(K.LEAF, 91, this.base, TAN_SOI, 1.7, 4.4);
          this.parts.trusoi ??= canhTro(151, this.base, TAN_SOI, [], [0, 1.5, -0.5], 1.5);
        }
      }
  }

  /** Chỉ dựng chậu và cây giống lạ đúng lúc giống đó lần đầu được cầm hoặc bày ra sân. */
  damBaoChau(k) {
    const id = k.slice(5);
    if (!Object.hasOwn(GIONG, id)) return;
    this.parts.chau_gom ??= dungChauGom(this.base);
    if (!this.parts[k]) {
      this.cropMat ??= Object.assign(mat({ crop: true }), { crop: true });
      this.parts[k] = dungChauCay(id, this.cropMat);
    }
  }

  mesh(k, n) {
    const have = this.im[k];
    if (have && have.cap >= n) return have;
    have?.list.forEach((m) => {
      this.scene.remove(m);
      m.dispose();
    });
    const cap = Math.max(4, NHIEU[k] ?? 0, Math.ceil(n * 1.5));
    const list = this.parts[k].map(([g, m], i) => {
      const vien = m === inkOf(),
        q = new THREE.InstancedMesh(g, m, cap);
      q.castShadow =
        !vien && !(i === 1 && /^(tan|thu(?!ng)|hoa|bonla)/.test(k.split(':').pop())) && k !== 'tao' && k !== 'da';
      q.receiveShadow = !vien;
      q.frustumCulled = false;
      this.scene.add(vien ? q : gan(q));
      return q;
    });
    return (this.im[k] = { cap, list });
  }
  /** Các phần tạo nên một món đặt tại (x, z), xoay a: [tên phần, x, y, z, góc, cỡ]. */
  bits(k, x, z, r, v = 0, s = 1) {
    if (ITEMS[k]?.goc) return this.bitsSon(k, x, z, r, v, s);
    const y = groundY(x, z),
      a = (XOAY[k] ?? 0) - (r * Math.PI) / 2,
      [lx, lz] = LECH[k] ?? [0, 0];
    if (k === 'cay' && v >= 1000) {
      const t = LOAI[(v - 1000) % LOAI.length];
      return [
        [`than_${t}`, x, y, z, 0, s],
        [`${this.tro ? 'tru' : this.thu ? 'thu' : 'tan'}${t}`, x, y, z, 0, s],
      ];
    } // cây dại: loài khác hẳn cây ăn quả
    if (k === 'cay')
      return [
        ['cay', x, y, z, v * 1.7, s],
        [`${this.tro ? 'tru' : 'tan'}${dangCay(v)}`, x, y - 0.02, z, 0, s],
        ['tao', x, y, z, 0, v % 3 === 2 ? 0 : s],
      ];
    if (k === 'hoa') return [[`hoa${v % 5}`, x, y, z, 0, s]];
    if (k === 'bon')
      return [
        ['bon', x, y, z, 0, 0.9],
        [`bonla${v % 5}`, x, y, z, 0, 0.9],
      ];
    if (k.startsWith('chau_')) {
      this.damBaoChau(k);
      return [
        ['chau_gom', x, y, z, a, 1],
        [k, x, y, z, a + (v % 7) * 0.45, 1],
      ];
    }
    if (k === 'kehat')
      return [
        ['kehat', x, y, z, a, 1],
        ['kehat_ngan', x, y, z, a, 1],
        ...(this.parts.kehat_lo ? [['kehat_lo', x, y, z, a, 1]] : []),
      ];
    if (k === 'nhacay')
      return [
        [k, x, y, z, a, 1],
        ['nhacayt', x, y, z, 0, 1],
        [this.tro ? 'trusoi' : 'tansoi', x, y, z, 0, 1],
      ]; // xoay căn nhà, còn gốc và tán đứng yên để lá không che cửa
    if (PHAN[k]) return PHAN[k][this.mauBac ?? bacLon(this.day, k)].map((q) => [q, x, y, z, 0, 1]);
    if (k === 'neu') return ['neu', ...NEU.slice(0, bacNeu(this.day ?? {}))].map((q) => [q, x, y, z, a, CO_NEU]); // cây nêu cao dần theo mốc Lộc
    if (k === 'canhdao')
      return ['canhdao', ...(daoNo(this.day ?? {}) ? ['canhdaohoa'] : [])].map((q) => [q, x, y, z, a, 1]);
    /* món sửa sang: mỗi bậc cộng thêm một phần dựng cùng gốc */
    const n = LEN[k] ? bac(this.day, LEN[k]) : 1;
    if (LEN[k])
      return [k, `${k}2`, `${k}3`]
        .slice(0, Math.max(1, n))
        .filter((q) => this.parts[q])
        .map((q) => [q, x, y, z, a, CO[k] ?? 1]);
    return [[k, x + lx, y, z + lz, a, CO[k] ?? 1]];
  }
  /**
   * Món sơn lại: các phần của mẫu gốc, mỗi phần mang tên riêng "món:phần" với vật liệu đã sơn. Bộ hình của mẫu gốc chưa
   * về thì chưa có gì để bày.
   */
  bitsSon(k, x, z, r, v, s) {
    const goc = ITEMS[k].goc,
      a = (XOAY[goc] ?? 0) - (r * Math.PI) / 2;
    const L =
      goc === 'canhdao'
        ? ['canhdao', 'canhdaohoa'].map((p) => [p, x, groundY(x, z), z, a, 1])
        : this.bits(goc, x, z, r, v, s);
    if (goc === 'chongchong')
      L.push(['chongchongc', x + Math.sin(a) * 0.1, groundY(x, z) + 1.36, z + Math.cos(a) * 0.1, a, 1]); // cánh quạt là phần riêng, dogion.js quay
    return L.flatMap(([p, ...q]) => {
      const bui = p.startsWith('bonla'),
        ten = `${k}:${bui ? 'bonla' : p}`;
      if (!this.parts[ten]) {
        if (bui)
          this.parts[ten] = buiHoa(ITEMS[k].mau, 90 + (k.length % 7), this.base, 1.15, 0.33); // bụi hoa trên chậu nở đúng màu sơn
        else if (this.parts[p])
          this.parts[ten] = this.parts[p].map(([g, m]) => {
            if (!m.map || !m.u) return [g, m];
            const anh = this.anh[p] ?? this.art.anh;
            return [g, (this.vatSonCo[`${k}|${anh.mau.uuid}`] ??= sonMat(anh, k))];
          });
        else return [];
      }
      return [[ten, ...q]];
    });
  }
  /** Đèn đổi màu: mỗi cây mang sắc riêng trong màu của bản đó, quầng sáng đổi theo. */
  toMau() {
    const q = this.im['gx_den:den'];
    if (!q) return;
    const c = new THREE.Color(),
      p = new THREE.Vector3(),
      H = this.den ?? [];
    for (const m of q.list) {
      for (let i = 0; i < m.count; i++) {
        m.getMatrixAt(i, M);
        p.setFromMatrixPosition(M);
        /* so theo khoảng cách: số trong ma trận đã làm tròn */
        const o = this.day.do.find((d) => {
            if (d.k !== 'gx_den') return false;
            const [x, z] = center(ITEMS.gx_den, d);
            return Math.hypot(x - p.x, z - p.z) < 0.05;
          }),
          n = (o && this.denMau.get(`${o.i},${o.j}`)) ?? 0;
        m.setColorAt(i, c.setRGB(SAC_DEN[n], 0, 0));
        if (m === q.list[0]) {
          const j = H.findIndex((b) => b[7] === 'gx_den' && Math.hypot(b[4] - p.x, b[5] - p.z) < 0.05);
          if (j >= 0) {
            H[j][6] = mauQuang('gx_den', SAC_DEN[n]);
            if (j < 24) this.quang.setColorAt(j, H[j][6]);
          }
        }
      }
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
    }
    this.quang.instanceColor.needsUpdate = true;
  }
  /**
   * Quầng đèn mặc định vàng ấm; dạy thêm cho nó nhận màu từng ngọn. Làm ở lần bày đầu vì world.js thay phần đỉnh sau
   * khi dựng.
   */
  quangNhieuMau() {
    const m = this.quang.material;
    if (this.quang.instanceColor) return;
    m.vertexShader = m.vertexShader.replace('void main() {', 'varying vec3 vMau; void main() { vMau = instanceColor;');
    m.fragmentShader = `varying vec3 vMau; ${m.fragmentShader.replace('vec3(1., .66, .26)', 'vMau')}`;
    const c = new THREE.Color(1, 0.66, 0.26);
    for (let i = 0; i < 24; i++) this.quang.setColorAt(i, c);
    m.needsUpdate = true;
  }

  /** Cây dại đang mang lá vàng: cả mùa thu, và mấy giây đầu đông khi lá chưa rụng hết. */
  laThu(s) {
    const v = vuCua(s);
    return v === 2 || (v === 3 && !this.tro);
  }
  /** Vẽ lại mọi món theo trạng thái. giau: món đang cầm trên tay. */
  apply(s, giau) {
    this.thu = this.laThu(s);
    if (this.thu && !this.parts.thubach) Object.assign(this.parts, dungThu(this.base));
    if (this.tro) this.dungTru?.();
    else if (this.thu) setTimeout(() => this.dungTru?.(), 6000); // đang mùa thu thì dựng sẵn cành trụi lá lúc rảnh, tuyết đầu mùa không làm khựng
    if (this.parts.kehat) {
      const ds = (Array.isArray(s.lai?.co) ? s.lai.co : []).filter((id) => Object.hasOwn(GIONG, id)).slice(0, 16),
        ky = ds.join(',');
      if (ky !== this.keHatKy) {
        this.keHatKy = ky;
        this.im.kehat_lo?.list.forEach((m) => {
          this.scene.remove(m);
          m.dispose();
        });
        delete this.im.kehat_lo;
        this.parts.kehat_lo?.forEach(([g]) => g.dispose());
        this.parts.kehat_lo = ds.length ? dungLoKe(ds, this.base) : null;
      }
    }
    const L = {},
      put = (b) => {
        if (this.parts[b[0]]) (L[b[0]] ??= []).push(b);
      },
      lights = [],
      shade = this.nenBong.filter((q) => !q.an && (!q.khu || !s.khu?.includes(q.khu)));
    this.day = s;
    this.lan++;
    this.quangNhieuMau();
    const co = (x, z, k, r) => {
      const g = gocCua(k),
        q = BONG[g] ?? (k.startsWith('chau_') ? BONG.bon : null);
      if (q)
        shade.push([x, z, r % 2 ? q[1] : q[0], r % 2 ? q[0] : q[1], XOAY[g] ?? NGHIENG[g] ?? 0, q[2], q[3] ?? 0.55]);
    };
    for (const ref of refs(s)) {
      const k = kindOf(s, ref),
        o = boxOf(s, ref),
        [x, z] = center(ITEMS[k], o);
      if (giau && giau.luong === ref.luong && giau.do === ref.do) continue;
      co(x, z, k, o.r ?? 0);
      if (k === 'ga' || k === 'kho') {
        const m = this.moi[k];
        m.visible = true;
        m.position.set(x, groundY(x, z), z);
        m.rotation.y = XOAY[k] ?? 0;
      } else if (k === 'chuong') {
        this.chuong(x, z).forEach(put);
        for (const [sx, sz, w, d] of [
          [x, z - 1.46, 2.19, 0.03],
          [x, z + 1.46, 2.19, 0.03],
          [x - 2.19, z, 0.03, 1.46],
          [x + 2.19, z, 0.03, 1.46],
        ])
          shade.push([sx, sz, w, d, 0, 0.6, 0.3]);
      } else if (k === 'chuongcuu') {
        this.baiCuu(x, z).forEach(put);
        for (const [sx, sz, w, d] of [
          [x, z + 1.82, 2.19, 0.03],
          [x - 2.19, z + 0.36, 0.03, 1.46],
          [x + 2.19, z + 0.36, 0.03, 1.46],
        ])
          shade.push([sx, sz, w, d, 0, 0.6, 0.3]);
        shade.push([x, z - 1.05, 1.15, 0.6, 0, 0.95, 0.5]);
      } else if (k !== 'luong') this.bits(k, x, z, o.r, Math.abs(o.i * 7 + o.j * 3)).forEach(put);
      const gk = gocCua(k),
        tu = lights.length;
      if (gk === 'den') {
        const a = -(o.r * Math.PI) / 2;
        lights.push([x + Math.cos(a) * 0.399, 0.979 + groundY(x, z), z - Math.sin(a) * 0.399, 1, x, z]);
      }
      if (gk === 'ghe') {
        const a = -(o.r * Math.PI) / 2,
          c = Math.cos(a),
          t = Math.sin(a);
        lights.push([
          x + 1.058 * c - 0.334 * t,
          0.841 + groundY(x, z),
          z - 1.058 * t - 0.334 * c,
          0.6,
          x + 0.72 * c - 0.3 * t,
          z - 0.72 * t - 0.3 * c,
        ]);
      }
      if (gk === 'bi') lights.push([x, 0.3 + groundY(x, z), z + 0.25, 0.45]);
      if (gk === 'lo') lights.push([x - 0.52, 0.85 + groundY(x, z), z + 0.43, 0.6, x - 0.6, z + 0.7]);
      if (DEN_NHA[k]) {
        const a = -(o.r * Math.PI) / 2,
          c = Math.cos(a),
          t = Math.sin(a);
        for (const [u, h, w, q] of DEN_NHA[k])
          lights.push([x + u * c + w * t, h + groundY(x, z), z - u * t + w * c, q]);
      }
      if (gk === 'lofloo') lights.push([x - 0.5, 1.3 + groundY(x, z), z + 0.3, 0.9]);
      if (gk === 'phuonghoang') lights.push([x, 1.35 + groundY(x, z), z + 0.35, 1.5]);
      if (gk === 'minphale') {
        const a = -(o.r * Math.PI) / 2,
          c = Math.cos(a),
          t = Math.sin(a),
          gy = groundY(x, z);
        lights.push(
          [x, 2.76 + gy, z, 2.6],
          [x - 0.98 * c + 0.35 * t, 1.08 + gy, z + 0.98 * t + 0.35 * c, 1.45],
          [x + 0.98 * c + 0.35 * t, 1.08 + gy, z - 0.98 * t + 0.35 * c, 1.45],
          [x + 0.96 * t, 0.78 + gy, z + 0.96 * c, 1.45],
        );
      }
      if (gk === 'leucuoi') lights.push([x, 0.95 + groundY(x, z), z + 0.4, 1.9]);
      if (gk === 'sannhay')
        for (const [a, b] of [
          [-0.95, -0.95],
          [0.95, -0.95],
          [0.95, 0.95],
          [-0.95, 0.95],
        ])
          lights.push([x + a, 1.15 + groundY(x, z), z + b, 0.8]);
      if (gk === 'leutrai') lights.push([x, 0.75 + groundY(x, z), z + 0.5, 1.2]);
      if (gk === 'nhakinh' && bacLon(s, k) > 1) lights.push([x + 0.3, 0.9 + groundY(x, z), z + 0.4, 2.1]);
      if (gk === 'coixay' && bacLon(s, k) > 1) lights.push([x, 1.1 + groundY(x, z), z + 1.4, 1.1]);
      if (gk === 'vac') lights.push([x - 0.12, 0.95 + groundY(x, z), z + 0.1, 1.0]);
      if (gk === 'dentroi') lights.push([x, 1.45 + groundY(x, z), z + 0.1, 1.5]);
      if (gk === 'thapbi') lights.push([x, 0.6 + groundY(x, z), z + 0.4, 1.1]);
      if (gk === 'caythong') lights.push([x, 1.0 + groundY(x, z), z + 0.2, 1.5]);
      if (gk === 'kebanh' && bac(s, 'lo') > 2) lights.push([x + 0.66, 1.0 + groundY(x, z), z + 0.42, 0.7]);
      if (gk === 'coden') lights.push([x, 1.84 + groundY(x, z), z, 1.15]);
      if (gk === 'odenmau') {
        const a = -(o.r * Math.PI) / 2;
        lights.push([x + Math.cos(a) * 0.44, 1.3 + groundY(x, z), z - Math.sin(a) * 0.44, 1, x, z]);
      }
      if (ITEMS[k].goc)
        for (let n = tu; n < lights.length; n++) {
          lights[n][4] ??= lights[n][0];
          lights[n][5] ??= lights[n][2];
          lights[n][6] = mauQuang(k);
          lights[n][7] = k;
        }
    }
    for (const [x, z, sz, v, k] of this.cayXa) {
      if (k && s.khu?.includes(k)) continue; // cây của khu đã dọn thì thôi
      this.bits('cay', x, z, 0, v, sz).forEach(put);
    }
    put(['cau', -1, 0, streamCau, 0.06, 1]);
    lights.push(
      ...(this.denCau ??= (() => {
        const p = this.art.cau?.geometry?.attributes?.position,
          ca = Math.cos(0.06),
          sa = Math.sin(0.06),
          D = [];
        if (p)
          for (const [sx, sz] of [
            [-1, 1],
            [1, 1],
            [1, -1],
          ]) {
            let x0 = 9,
              x1 = -9,
              y0 = 9,
              y1 = -9,
              z0 = 9,
              z1 = -9,
              n = 0;
            for (let i = 0; i < p.count; i++) {
              const x = p.getX(i),
                y = p.getY(i),
                z = p.getZ(i);
              if (y > 0.95 && y < 1.25 && x * sx > 0.2 && z * sz > 0.5) {
                x0 = Math.min(x0, x);
                x1 = Math.max(x1, x);
                y0 = Math.min(y0, y);
                y1 = Math.max(y1, y);
                z0 = Math.min(z0, z);
                z1 = Math.max(z1, z);
                n++;
              }
            }
            if (n)
              D.push([
                -1 + ((x0 + x1) / 2) * ca + ((z0 + z1) / 2) * sa,
                (y0 + y1) / 2,
                streamCau - ((x0 + x1) / 2) * sa + ((z0 + z1) / 2) * ca,
                0.78,
              ]);
          }
        return D.length ? D : [[-2.0, 1.2, streamCau + 1.5, 0.9]];
      })()),
    );
    for (const [k, q] of Object.entries(this.im))
      if (!L[k])
        q.list.forEach((m) => {
          m.count = 0;
          m.visible = false;
        });
    for (const [k, a] of Object.entries(L)) {
      const { list } = this.mesh(k, a.length);
      a.forEach((b, i) => {
        M.compose(P.set(b[1], b[2], b[3]), Q.setFromAxisAngle(UP, b[4]), S.setScalar(b[5]));
        for (const m of list) m.setMatrixAt(i, M);
      });
      if (k === 'gx_den:den') {
        const c = new THREE.Color(0, 0, 0);
        for (const m of list) a.forEach((_, i) => m.setColorAt(i, c));
      }
      for (const m of list) {
        m.count = a.length;
        m.visible = true;
        m.instanceMatrix.needsUpdate = true;
      }
    }
    const giua = (b) => (b[4] ?? b[0]) ** 2 + ((b[5] ?? b[2]) + 2) ** 2;
    lights.sort((a, b) => b[3] - a[3] || giua(a) - giua(b));
    const am = new THREE.Color(1, 0.66, 0.26);
    lights.forEach((b, i) => {
      if (i < 24) {
        this.quang.setMatrixAt(i, M.compose(P.set(b[0], b[1], b[2]), Q.identity(), S.setScalar(1.7 * b[3] + 0.3)));
        this.quang.setColorAt(i, b[6] ?? am);
      }
    });
    this.quang.instanceColor.needsUpdate = true;
    this.quang.count = Math.min(24, lights.length);
    this.quang.instanceMatrix.needsUpdate = true;
    U.uDen.value.forEach((v, i) => {
      const b = lights[i];
      if (b) v.set(b[4] ?? b[0], b[5] ?? b[2], b[3]);
      else v.set(0, 0, 0);
    });
    if (bacLon(s, 'guong') > 2) lights.push([GUONG.x - 1.4, 1.2, -4.2, 0.9]);
    this.den = lights;
    this.quat = Object.entries(L)
      .filter(([k]) => k.endsWith(':chongchongc'))
      .flatMap(([k, a]) => a.map((b, i) => [k, i, ...b.slice(1)]));
    this.toMau();
    this.map(s, shade, giau);
    this.taoL = L.tao ?? [];
    this.quaTao(s);
  }
  /** Cây táo của trại: chín thì đỏ quả, vừa hái thì chỉ còn lá. */
  quaTao(s) {
    const m = this.im.tao?.list[0];
    if (!m) return;
    const cua = coMon(s, 'tao')
      ? s.do.filter((o) => o.k === 'cay').map((o) => [...center(ITEMS.cay, o), cayChin(s, o)])
      : [];
    this.taoL.forEach((b, i) => {
      const c = cua.find(([x, z]) => Math.hypot(x - b[1], z - b[3]) < 0.06),
        co = c ? (c[2] ? b[5] || 1 : 0) : this.tro ? 0 : b[5];
      m.setMatrixAt(i, M.compose(P.set(b[1], b[2], b[3]), Q.setFromAxisAngle(UP, b[4]), S.setScalar(co)));
    });
    m.instanceMatrix.needsUpdate = true;
  }
  /** Căn nhà mua ở cửa hàng nằm dưới ngón tay: xét cả khối cao chứ không chỉ chỗ chân nhà. */
  trung(tia) {
    let gan = null,
      xa = 1e9;
    for (const k of Object.keys(this.nhaMua)) {
      const m = this.im[k]?.list[0];
      if (!m?.count || !m.visible) continue;
      const g = m.geometry;
      if (!g.boundingBox) g.computeBoundingBox();
      m.getMatrixAt(0, M);
      HOP.copy(g.boundingBox);
      HOP.min.x *= 0.82;
      HOP.max.x *= 0.82;
      HOP.min.z *= 0.82;
      HOP.max.z *= 0.82;
      HOP.applyMatrix4(M);
      const p = tia.intersectBox(HOP, P);
      if (p) {
        const d = p.distanceTo(tia.origin);
        if (d < xa) {
          xa = d;
          gan = k;
        }
      }
    }
    return gan;
  }
  /** Hàng rào chuồng bò và máng ăn quanh tâm (x, z). */
  chuong(x, z) {
    const L = [],
      q = 1.46;
    for (let i = -1; i <= 1; i++) {
      L.push(['song', x + i * q, 0, z - q, Math.PI, 0.974], ['song', x + i * q, 0, z + q, 0, 0.974]);
    }
    for (const j of [-0.5, 0.5])
      L.push(
        ['song', x - 1.5 * q, 0, z + j * q, -Math.PI / 2, 0.974],
        ['song', x + 1.5 * q, 0, z + j * q, Math.PI / 2, 0.974],
      );
    L.push(['mang', x + 1.15, 0, z - 1.0, 0, 1]);
    return L;
  }

  /** Bãi cừu: rào ba phía, lán gỗ thay cho khúc rào giữa ở phía sau. */
  baiCuu(x, z) {
    const L = [['leucuu', x, groundY(x, z), z - 1.12, 0, 1]],
      q = 1.46,
      zc = z + 0.365;
    for (let i = -1; i <= 1; i++) {
      if (i) L.push(['song', x + i * q, 0, zc - q, Math.PI, 0.974]);
      L.push(['song', x + i * q, 0, zc + q, 0, 0.974]);
    }
    for (const j of [-0.5, 0.5])
      L.push(
        ['song', x - 1.5 * q, 0, zc + j * q, -Math.PI / 2, 0.974],
        ['song', x + 1.5 * q, 0, zc + j * q, Math.PI / 2, 0.974],
      );
    L.push(['mang', x + 1.2, 0, zc + 0.95, 0, 1]);
    return L;
  }

  map(s, shade, giau) {
    const N = 256,
      px = this.site,
      own = [],
      nav = [],
      rieng = []; // rieng: ô quanh nhà và xe, đi qua được mà không xây được
    for (let o = 0; o < px.length; o += 4) {
      px[o] = this.duong[o >> 2];
      px[o + 1] = 0;
      px[o + 2] = this.loiMoi ? this.loiMoi[o >> 2] : 0;
      px[o + 3] = 0;
    }
    for (const [sx, sz, w, d, a = 0, k = 1, soft = 0.55] of shade) {
      const c = Math.cos(a),
        t = Math.sin(a),
        R = Math.hypot(w, d) + soft,
        lo = (v) => Math.max(0, Math.floor(((v - R) / 32 + 0.5) * N)),
        hi = (v) => Math.min(N - 1, Math.ceil(((v + R) / 32 + 0.5) * N));
      for (let j = lo(sz); j <= hi(sz); j++)
        for (let i = lo(sx); i <= hi(sx); i++) {
          const x = ((i + 0.5) / N - 0.5) * 32,
            z = ((j + 0.5) / N - 0.5) * 32,
            u = Math.abs((x - sx) * c - (z - sz) * t) - w,
            v = Math.abs((x - sx) * t + (z - sz) * c) - d,
            q = Math.hypot(Math.max(u, 0), Math.max(v, 0));
          if (q < soft) {
            const o = (j * N + i) * 4 + 1;
            px[o] = Math.max(px[o], 255 * k * (1 - smooth(-0.1, soft, q)));
          }
        }
    }
    for (const ref of refs(s)) {
      if (giau && giau.luong === ref.luong && giau.do === ref.do) continue;
      const k = kindOf(s, ref),
        o = boxOf(s, ref);
      for (const c of oDac(k, o)) {
        own.push([c, k]);
        if (k !== 'da') nav.push(c);
      }
      if (k === 'hangsoc') rieng.push(...cells(ITEMS[k], o), ...sanNha(o));
      else if (k === 'xebay') rieng.push(...cells(ITEMS[k], o));
    }
    const fill = (i, j, ch, v) => {
      const a = (q) => Math.round((q / 32 + 0.5) * N);
      for (let y = a(Z0 + j * C); y < a(Z0 + (j + 1) * C); y++)
        for (let x = a(i * C); x < a((i + 1) * C); x++)
          if (x >= 0 && x < N && y >= 0 && y < N) px[(y * N + x) * 4 + ch] = v;
    };
    for (let j = J0; j <= J1; j++) for (let i = I0; i <= I1; i++) if (!datOk(s, i, j)) fill(i, j, 3, 255);
    for (const [i, j] of rieng) fill(i, j, 3, 255);
    for (const [[i, j], k] of own) {
      fill(i, j, 3, 255);
      if (
        ![
          'cay',
          'den',
          'rao',
          'hoa',
          'bunhin',
          'ghe',
          'chuong',
          'coden',
          'bunhin2',
          'kinhlup',
          'odenmau',
          'bien',
          'chuongcu',
          'conghoa',
          'raotrang',
          'thungthu',
          'chongchong',
          'boncham',
          'tuonglun',
          'chuongcuu',
          'neu',
          'canhdao',
          'dentet',
          'quat',
          'caudoi',
          'congden',
          'hopthu',
          'thungbia',
          'denbuucuc',
          'dengiay',
        ].includes(gocCua(k))
      )
        fill(i, j, 2, 255);
    }
    if (coGuong(s))
      for (const [i, j] of GUONG.o) {
        nav.push([i, j]);
        fill(i, j, 2, 255);
      }
    this.nav.cao = new Set(
      own.filter(([, k]) => !THAP.has(gocCua(k)) && !k.startsWith('chau_')).map(([[i, j]]) => this.nav.ten(i, j)),
    );
    this.nav.cay = s.do.filter((o) => o.k === 'cay').map((o) => center(ITEMS.cay, o));
    this.tex.needsUpdate = true;
    this.nav.ruong = new Set(own.filter(([, k]) => k === 'luong').map(([[i, j]]) => this.nav.ten(i, j)));
    this.nav.set(nav, s.khu);
  }

  /** Bản mờ của món đang cầm: xanh là dựng được, đỏ là vướng. */
  ghost(k, field) {
    if (this.nhacCa?.[k]) {
      const g = this.nhacCa[k]();
      this.scene.add(g);
      return g;
    } // nhà và xe: nhấc chính khối đang có, không làm bản mờ
    const g = new THREE.Group();
    g.k = k;
    const add = (geo, m) => {
      const q = new THREE.Mesh(geo, m);
      q.castShadow = true;
      g.add(q);
      return q;
    };
    const tint = (m) =>
      (this.ghostMat[m.uuid] ??= (() => {
        if (m.son) return sonMat(m.son.anh, m.son.k);
        /* bản riêng, để màu xanh đỏ lúc đặt không lây sang món đã bày */
        const c = m.u.uSite ? mat({ la: m.la, crop: m.crop }) : bakedMat(this.anh[k] ?? this.art.anh);
        if (
          m === this.moi.kho.material ||
          m === this.moi.ga.material ||
          (this.nhaMua[k] && m === this.parts[k][0][1])
        ) {
          const q = bakedMat(this.nhaMua[k] ? this.anh[k] : this.moi.anh);
          q.u.uVung = m.u.uVung;
          return bienThe(q, false, !!m.defines?.VUNG);
        }
        return c;
      })());
    if (k === 'luong') {
      const q = add(field.soilGeo(1), mat({ soil: true }));
      add(field.khungGeo, mat());
      q.material.u.uMul.value.set('#c2a283').multiplyScalar(1.5);
    } else if (k === 'ga' || k === 'kho')
      add(this.moi[k].geometry, tint(this.moi[k].material)).rotation.y = XOAY[k] ?? 0;
    else
      for (const b of k === 'chuong'
        ? this.chuong(0, 0)
        : k === 'chuongcuu'
          ? this.baiCuu(0, 0)
          : this.bits(k, 0, 0, 0, this.v ?? 0))
        for (const [geo, m] of this.parts[b[0]] ?? [])
          if (m !== inkOf()) {
            const q = add(geo, tint(m));
            q.position.set(b[1], k === 'chuong' ? b[2] : b[2] - groundY(0, 0), b[3]);
            q.rotation.y = b[4];
            q.scale.setScalar(b[5]);
          }
    if (k === 'chongchong' && this.parts.chongchongc)
      for (const [geo, m] of this.parts.chongchongc) add(geo, tint(m)).position.set(0, 1.36, 0.1);
    g.tint = (ok) =>
      g.traverse((q) => {
        if (q.isMesh && !q.laVien) {
          const u = q.material.u;
          if (k === 'luong') u.uMul.value.set(ok ? '#c2a283' : '#d0483a').multiplyScalar(1.5);
          else if (ok) u.uMul.value.setRGB(1.06, 1.12, 1.02);
          else u.uMul.value.setRGB(1.35, 0.5, 0.42);
        }
      });
    this.scene.add(g);
    return g;
  }
}
const streamCau = -6.5 + Math.sin(-0.32) * 0.75 - 0.1;
