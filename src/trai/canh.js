// Dựng cảnh 3D, mọi mô hình trong trại, bày lại theo trạng thái
import * as THREE from '../../vendor/three.min.js';
import * as R from '../rules.js';
import * as K from '../cap.js';
import * as H5 from '../hogluat.js';
import * as BEP from '../bepluat.js';
import { buildWorld, SPOT, PEN } from '../world.js';
import { C, Z0 } from '../dat.js';
import { Field, flingGeometry } from '../crops.js';
import { DatMoi } from '../datmoi.js';
import { BO } from '../bo.js';
import { Cow, Folk, Hens, Gnome, Owl, Car, coMatLuc } from '../actors.js';
import { Bits, Fling, Lap, Mam, Ngheo, Smoke, Sky, Tools, Thirst } from '../fx.js';
import { VatLieu } from '../vatlieu.js';
import { Tuyet } from '../tuyet.js';
import { LuaTrai } from '../luatrai.js';
import { Light, nightAt } from '../light.js';
import { SinhHoat } from '../sinhhoat.js';
import { taiChuSau } from '../chusau.js';
import { VatNho } from '../vatnho.js';
import { Sound } from '../audio.js';
import { loadBaked, bakedMat, nhanLoc } from '../baked.js';
import { Meo } from '../meo.js';
import { ViecDat } from '../viecdat3d.js';
import { macSan } from '../tudo.js';
import { loadArt, PaintedCow, ICONS } from '../painted.js';
import { Mua } from '../mua.js';
import { Phao } from '../phao.js';
import { TroiDem } from '../troidem.js';
import { DenTroi } from '../dentroi.js';
import { Cup3D } from '../cup3d.js';
import { Bien3D, AnhTreo, BienNha } from '../bien3d.js';
import { ghiLoi } from '../baocao.js';
import { CuaKinh, BongRong } from '../cuaso.js';
import { NhaCua } from '../nhacua.js';
import { AoNha } from '../aonha.js';
import { chung, goi } from './chung.js';
import { $, KEY, small, mang, S, save } from './trangthai.js';

/* ---------- cảnh ---------- */
export const canvas = $('#view');
export const gl = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
gl.toneMapping = THREE.NeutralToneMapping;
gl.toneMappingExposure = 1.06;
gl.localClippingEnabled = true;
gl.shadowMap.enabled = true;
gl.shadowMap.autoUpdate = false;
/* bóng đổ vẽ lại theo nhịp, xem nhip.js */
gl.shadowMap.type = THREE.PCFShadowMap;
export const scene = new THREE.Scene(),
  cam = new THREE.PerspectiveCamera(24, 1, 4, 130);

/* hình nhỏ cho giao diện: vẽ sẵn từ chính mô hình trong game bằng thu/hinhmon.mjs */
export const icon = Object.fromEntries(
  [
    ...[
      'sua',
      'banh',
      'banhbi',
      'man',
      'ken',
      'nhay',
      'trung',
      'tao',
      'banhtao',
      'keo',
      'nuoc',
      'sup',
      'dautay',
      'sam',
      'len',
      'aolen',
      'phan',
      'xu',
      'xe',
      'cup',
      'tet-bao',
      'tet-de',
      'tet-ca',
      'hog-lang',
      'hog-bacaychoi',
      'hog-buucuc',
    ],
    ...Object.keys(R.ITEMS)
      .filter(
        (k) => (!R.ITEMS[k].nha || ['vac', 'cupnha', 'que', 'chuongcuu', 'kho'].includes(k)) && !k.startsWith('chau_'),
      )
      .map((k) => `x-${k}`),
  ].map((k) => [k, `assets/mon/${k}.webp`]),
);
chung.san = false; // trại đã mở cho chơi
/** Bộ đồ cả nhà đang mặc: áo Tết nếu trại đã bật, còn lại theo mùa. */
export const boAo = (s, vu) => (s.tet?.mac ? 'aotet' : vu === 3);
export const KY = [
  ...BO.kyniem,
  ...BO.suasang,
  ...BO.hoimua,
  'dentroi',
  'bigiai',
  'kegiavi',
  ...BO.bansuoi,
  ...H5.MON_HOG,
  ...BEP.MON_QUAN,
  'vac',
  'chuongcuu',
  'que',
]; // còn món nào trong khay thì nút Xây nhấp nháy
gl.setClearColor(0x000000, 0);

Object.assign(icon, ICONS, { cu: 'assets/cu-dau.webp', fleur: 'assets/mat-fleur.webp' });
const loi = (t) => {
  $('#boot').classList.remove('gone');
  $('#boot p').textContent = t;
};
export const noiSau = [taiChuSau],
  maiSan = S.ao?.nha?.k ? { [S.ao.nha.k]: loadBaked(`mai${S.ao.nha.k}`, noiSau) } : {},
  [moi, art] = await Promise.all([
    loadBaked('nha', noiSau),
    loadBaked('vuon', noiSau),
    macSan(boAo(S, R.vuCua(S))).then(() => loadArt(coMatLuc(S.stage, S.kim))),
    document.fonts?.load('800 40px "Be Vietnam Pro"', 'HANG SÓC').catch(() => 0),
  ]).catch((e) => {
    loi(`Không tải được cảnh (${e?.message ?? e}). Tải lại trang giúp nhé.`);
    throw e;
  });
canvas.addEventListener('webglcontextlost', (e) => {
  ghiLoi('mất phần vẽ hình');
  e.preventDefault();
  save();
  loi('Máy vừa ngắt phần vẽ hình. Tải lại trang để chơi tiếp, trại đã được lưu.');
});
export const W = buildWorld(scene, moi, art),
  vuon = W.vuon,
  nav = vuon.nav,
  field = new Field(scene),
  cow = new Cow(scene),
  folk = Object.assign(new Folk(scene, nav), { may: cam }),
  veBo = new PaintedCow(scene, cow),
  hens = new Hens(scene, nav),
  lun = new Gnome(scene, nav),
  owl = new Owl(scene),
  car = new Car(W.xe, W.ban);
export const mua = new Mua(scene),
  phao = new Phao(scene),
  troiDem = new TroiDem(scene),
  denTroi = new DenTroi(scene),
  bits = new Bits(scene, 700),
  fling = new Fling(scene, Object.fromEntries(Object.entries(flingGeometry).map(([k, f]) => [k, f()])), field.mat);
export const cuaKinh = new CuaKinh(W.nha),
  bongRong = new BongRong(scene);
export const anhTreo = new AnhTreo(scene),
  bien3 = new Bien3D(scene),
  bienNha = new BienNha(W.nha),
  cup3 = new Cup3D(scene),
  gioNay = () => (mang ? mang.gio() : Date.now());
folk.nhe = () => chung.calm;
export const sinh = new SinhHoat({
  folk,
  cow,
  hens,
  bits,
  field,
  nav,
  S: () => S,
  noi: (t, l) => goi.noiNho(t, l),
  mua: () => R.vuCua(S),
  chin: () => goi.luongDay() >= 0 && S.plots.some((p) => p.crop && p.g >= 1),
  dondu: () => R.ready(S),
  ranh: () =>
    !goi.sheet.open &&
    !goi.mayAnh.on &&
    !chung.dang &&
    !chung.pho?.o &&
    !goi.xay.on &&
    !goi.view.film &&
    !goi.dua.on &&
    !chung.dangBan,
  thay: (p) => {
    const [x, y] = goi.toScreen(...folk.dau(p.ten));
    return x > 40 && x < innerWidth - 40 && y > 96 && y < innerHeight - 190;
  },
});
export const luaTrai = new LuaTrai({
  scene,
  folk,
  nav,
  bits,
  S: () => S,
  ngay: () => K.ngayTrai(S),
  kin: () => {
    const m = R.taken(S);
    return (x, z) => {
      const q = m.get(`${Math.floor(x / C)},${Math.floor((z - Z0) / C)}`);
      return q ? R.kindOf(S, q) : null;
    };
  },
  di: (p, x, z) => sinh.di(p, x, z, 1.35),
  nha: (p) => sinh.veNha(p),
  tieng: (v) => snd.cui(v),
  mo: async () => {
    await goi.taiBo('luatrai');
    if (!vuon.anh.luatrai) throw new Error('chưa có mô hình bếp lửa');
    vuon.v = 0;
    const g = vuon.ghost('luatrai', field),
      m = bakedMat(vuon.anh.luatrai);
    g.traverse((q) => {
      if (q.isMesh && q.material.map) {
        q.material = m;
        q.castShadow = true;
      }
    });
    g.visible = false;
    return g;
  },
});
export const vatNho = new VatNho(scene, { bits, folk, S: () => S });
vatNho.meo = new Meo(scene, { nav, S: () => S, chim: vatNho, bits, tieng: () => snd.meo(), lua: () => luaTrai.dang });
export const datMoi = new DatMoi({ scene, vuon, bits, base: W.base, gon: W.gon }),
  tuyet = new Tuyet({ scene, bits }),
  vatLieu = new VatLieu({ scene });
/** Bãi phù sa và vòng nấm hát ở hai khu đất cuối. */
export const viecDat = new ViecDat({
  scene,
  bits,
  get snd() {
    return snd;
  },
  S: () => S,
  khach: () => !!chung.khach,
  night: () => nightAt(S.t),
  toi: (x, z, gan) => goi.nhinToi(x, z, gan),
  thay: (x, z) => goi.trongKhung(x, 0.3, z),
  hint: (t, n) => goi.hint(t, n),
  rung: (n) => goi.buzz(n),
  xongBoi: (r) => goi.xongBoi(r),
  xongHat: (r) => goi.xongHat(r),
});
export const smoke = new Smoke(scene),
  sky = new Sky(scene, small ? 200 : 280),
  tools = new Tools(scene),
  thirst = new Thirst(scene, R.MAX_PLOTS),
  mam = new Mam(scene, R.MAX_PLOTS),
  lap = new Lap(scene, R.MAX_PLOTS),
  ngheo = new Ngheo(scene, R.MAX_PLOTS),
  light = new Light(scene, small ? 1536 : 2048),
  snd = new Sound();
light.initEnv(gl);
smoke.src = [
  { x: 0, y: 2.25, z: 0, every: 0.42, size: 0.2, on: () => !!S.oven.kind },
  { x: SPOT.nha.x + 1.07, y: 3.0, z: SPOT.nha.z + 0.62, every: 0.5, size: 0.3, on: () => S.stage >= 1 },
  {
    x: SPOT.xe.x - 0.6,
    y: 0.85,
    z: SPOT.xe.z + 0.55,
    every: 1.5,
    size: 0.13,
    on: () => S.stage >= 2 && !S.mill && !car.vang,
  },
];
export const nhaCua = new NhaCua({ W, moi, car, folk, smoke, cam, vuon, kinh: cuaKinh.g }),
  aoNha = new AoNha({ moi, nhaCua, vuon, gl, san: maiSan, bay: () => bay(goi.xay.cam?.ref) });
folk.canh = () => !!chung.dang || !!chung.pho?.o;
if (S.ao?.nha?.k) await aoNha.tai(S.ao.nha.k, noiSau).catch(() => 0); // mái đã đổi thì mở trang là thấy ngay mái mới
/** Khớp mọi thứ trên đất với trạng thái: luống, đồ đạc, chỗ của lò, bò và gà. */
export function bay(giau) {
  chung.gopKy = null;
  if (chung.san) void goi.taiCan(); // vừa có món thuộc bộ chưa tải thì tải, xong tự bày lại
  aoNha.mac(S, goi.xay.ao.thu);
  const bo = giau?.bo /* đang kéo cả cụm: các món đó tạm vắng trên sân */,
    T = bo ? { ...S, plots: S.plots.filter((o) => !bo.has(o)), do: S.do.filter((o) => !bo.has(o)) } : S,
    tay = (k) => S.do[giau?.do]?.k === k || (!!bo && [...bo].some((o) => o.k === k));
  nhaCua.truoc(S, S.do[giau?.do]?.k);
  field.layout(S, bo ? new Set(S.plots.flatMap((p, n) => (bo.has(p) ? [n] : []))) : (giau?.luong ?? -1));
  vuon.apply(T, giau);
  nhaCua.sau(S);
  datMoi.dat(T, giau);
  tuyet.dat(chung.khach ? null : S);
  cup3.dat(S, !!vuon.parts.cupnha && !tay('cupnha'));
  bien3.dat(S, !!vuon.parts.bien && !tay('bien'));
  treoAnh(!tay('giaanh'));
  const at = (k) =>
    R.center(
      R.ITEMS[k],
      S.do.find((o) => o.k === k),
    );
  let [x, z] = at('lo');
  SPOT.oven.set(x - 0.12, 0, z + 0.1);
  if (S.do.some((o) => o.k === 'vac')) {
    const [a, b] = at('vac');
    SPOT.vac.set(a, 0, b);
  }
  smoke.src[0].x = x - 0.4;
  smoke.src[0].z = z - 0.4;
  if (S.do.some((o) => o.k === 'que')) {
    const [a, b] = at('que');
    SPOT.que.set(a, 0, b);
  }
  [x, z] = at('ga');
  SPOT.ga.set(x, 0, z);
  [x, z] = at('kho');
  SPOT.kho.set(x - 0.265, 0, z - 0.28);
  [x, z] = at('chuong');
  const dx = x - (PEN.x0 + PEN.x1) / 2,
    dz = z - (PEN.z0 + PEN.z1) / 2;
  if (dx || dz) {
    PEN.x0 += dx;
    PEN.x1 += dx;
    PEN.z0 += dz;
    PEN.z1 += dz;
    cow.pos.x += dx;
    cow.pos.z += dz;
    cow.goal = null;
  }
  {
    const N = W.moi,
      L = [N.than, N.mai, N.tang, N.mo, N.hien, N.dong, N.kho, N.ga, ...aoNha.khoi];
    for (const [k, q] of Object.entries(vuon.im)) if (k !== 'cay') L.push(...q.list);
    nhanLoc(L.filter((o) => o?.geometry?.vien));
  }
}
/** Ảnh treo trên giá: tấm người chơi chọn, không thì tấm nhiều sao nhất có trên máy này. */
export function treoAnh(hien = true) {
  if (chung.khach || !vuon.parts.giaanh || !S.do.some((o) => o.k === 'giaanh')) {
    anhTreo.m.visible = false;
    return;
  }
  let K = {};
  try {
    K = JSON.parse(localStorage.getItem(`${KEY}-anh`) ?? '{}');
  } catch {
    /* chế độ riêng tư */
  }
  const id = K[S.anhTreo] ? S.anhTreo : Object.keys(K).sort((a, b) => (S.anh?.[b] ?? 0) - (S.anh?.[a] ?? 0))[0];
  anhTreo.dat(S, hien, K[id]);
}
SPOT.que = new THREE.Vector3(99, 0, 99);
light.update(0, 0.3, 1, 'nang', true);
/* cho các phần nạp trước gọi tới */
Object.assign(goi, { gl, snd });
