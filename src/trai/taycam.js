// Trại đứng vào chỗ lần đầu, và tay cầm window.trai cho bài thử
import * as R from '../rules.js';
import * as K from '../cap.js';
import * as B4 from '../chuongbon.js';
import * as H5 from '../hogluat.js';
import * as BEP from '../bepluat.js';
import { SPOT, dich } from '../world.js';
import { BO } from '../bo.js';
import * as LG from '../donlang.js';
import * as GI from '../chuyengiua.js';
import * as NC from '../noichuyen.js';
import * as L5 from '../laigiong.js';
import { moSoGiong } from '../sogiong.js';
import { Sprite, tex } from '../painted.js';
import * as TL from '../thula.js';
import * as T5 from '../than.js';
import { TRO } from '../luattro.js';
import * as A from '../albumanh.js';
import * as BB from '../banbe.js';
import { CD } from '../caidat.js';
import { ghiLoi, soLoi } from '../baocao.js';
import { chung, goi } from './chung.js';
import { $, mang, S, doiNhip } from './trangthai.js';
import {
  gl,
  scene,
  cam,
  icon,
  W,
  vuon,
  field,
  cow,
  folk,
  veBo,
  hens,
  lun,
  owl,
  car,
  mua,
  bits,
  cup3,
  sinh,
  luaTrai,
  vatNho,
  datMoi,
  tuyet,
  vatLieu,
  viecDat,
  lap,
  ngheo,
  light,
  snd,
  nhaCua,
  aoNha,
  bay,
  treoAnh,
} from './canh.js';
import { view, fit, nhip, quay, thaMay, film, toScreen, ground } from './mayquay.js';
import { hint, DUA, num } from './giaodien.js';
import { pinCho, chonPin } from './bongbong.js';
import { cupNay, layCup, bangCup, xemCup } from './cupnha.js';
import { openOrder } from './bangdon.js';
import { openOven } from './banglo.js';
import { applyStage } from './nhasoc.js';
import { G, gioiThieu, dien, xemKim } from './diencanh.js';
import { tro } from './trochoi.js';
import { keThan, moThan } from './giaodon.js';
import { give } from './giaoviec.js';
import { dua, moPhep, goiMua } from './goimua.js';
import { xay, cuaHang } from './xay.js';
import { lamViec, SO5 } from './ruong.js';
import { daCo, taiBo, vatChup, mayAnh } from './chupanh.js';
import { dienCuoi, xemNoi, diTruyen, moCuoi, xongCuoi } from './damcuoi.js';
import { hogBang, chuan } from './hogsmeade.js';
import { bangNhom, dauKhach, bayDau, thamBan, dungFloo } from './thambanbe.js';
import { taiThuLa, xemThuLa, chamThu, moTet, soTrai } from './hoivale.js';
import { moKhu } from './datdai.js';
import { moTin } from './chotrai.js';
import { caiDat, datNet } from './ketnoi.js';

import { step } from './vonglap.js';

doiNhip();
bay();
fit();
datNet();
W.hoi.visible = W.tiec.visible = W.mo.visible = false;
applyStage(false);
light.update(0, S.t, R.vuCua(S), S.weather, true);
$('#xuIcon').src = icon.xu;
$('#hud').hidden = false;
$('#dua i').innerHTML = DUA;
car.khoi = (p) => {
  if (Math.random() < 0.5)
    bits.add(
      p.x,
      p.y + 0.5,
      p.z,
      (Math.random() - 0.5) * 0.8,
      0.5,
      (Math.random() - 0.5) * 0.8,
      0.13,
      0.13,
      0.13,
      Math.random() < 0.5 ? '#57504a' : '#8d857b',
      1.4,
      0.2,
    );
};
window.trai = {
  get hoiTet() {
    return chung.hoiTet;
  },
  TL,
  get thuLa() {
    return chung.thuLa;
  },
  get thuBang() {
    return chung.thuBang;
  },
  taiThuLa,
  xemThuLa,
  chamThu,
  BEP,
  get gion() {
    return chung.gion;
  },
  xemKim,
  moTet,
  bangNhom,
  dauKhach,
  bayDau,
  hogBang,
  H5,
  G,
  T5,
  moDon: () => openOrder(),
  chonPin: (L) => chonPin(L.map((n) => [n])).map((p) => p[0]),
  get pinCho() {
    return pinCho;
  },
  NC,
  xemNoi,
  diTruyen,
  gioiThieu,
  num,
  moThan,
  keThan,
  tamO: (k, o) => R.center(R.ITEMS[k], o),
  LG,
  GI,
  vatLieu,
  lap,
  moLo: (o) => openOven(o),
  tuyet,
  viecDat,
  ngheo,
  lamViec: (k) => lamViec(k),
  cuaHang,
  nhaCua,
  aoNha,
  dich,
  ground,
  L5,
  luaTrai,
  moSoGiong: (m) => moSoGiong(SO5, m),
  moTin,
  TRO,
  taiHet: () => Promise.all(Object.keys(BO).map(taiBo)),
  taiBo,
  daCo,
  CD,
  soLoi,
  ghiLoi,
  caiDat,
  get chonO() {
    return chung.chonO;
  },
  thamBan,
  BB,
  dungFloo,
  get khach() {
    return chung.khach;
  },
  nhac: hint,
  snd,
  K,
  datMoi,
  sinh,
  vatNho,
  soTrai,
  chuan,
  moKhu,
  icon,
  SPOT,
  quay,
  bay,
  cup3,
  bangCup,
  layCup,
  xemCup,
  get cupNay() {
    return cupNay;
  },
  /* bài thử cần đủ hình của phần chơi đầu, dù trại chưa có món */
  get dayDu() {
    return goi.dayDu.then(() => Promise.all(['kyniem', 'suasang', 'hoimua', 'chuongba', 'hoican'].map(taiBo)));
  },
  get dangDu() {
    return this.dayDu.then(() => goi.dangCua(() => true));
  },
  Sprite,
  tex,
  mang,
  tro,
  hens,
  veBo,
  light,
  scene,
  cam,
  gl,
  get S() {
    return S;
  },
  R,
  view,
  step: (n = 1, dt = 1 / 30) => {
    for (let i = 0; i < n; i++) step(dt);
    gl.shadowMap.needsUpdate = true;
    gl.render(scene, cam);
  },
  nhip,
  info: () => gl.info.render,
  applyStage,
  toScreen,
  lun,
  car,
  owl,
  folk,
  W,
  field,
  vuon,
  xay,
  dua,
  mua,
  dien,
  dienCuoi,
  mayAnh,
  A,
  vatChup,
  treoAnh,
  cow,
  B4,
  moCuoi,
  xongCuoi,
  give,
  goiMua,
  moPhep,
  thaMay,
  get dang() {
    return chung.dang;
  },
  get gio() {
    return chung.clock;
  },
  set chay(v) {
    chung.chay = v;
    snd.im = v;
  },
  film,
  cowAt: () => toScreen(cow.pos.x, 0.8, cow.pos.z),
};
