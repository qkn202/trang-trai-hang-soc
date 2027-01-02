// Vòng lặp mỗi khung hình
import * as THREE from '../../vendor/three.min.js';
import * as R from '../rules.js';
import * as K from '../cap.js';
import { U, clamp, lerp, smooth, ease } from '../kit.js';
import { SPOT } from '../world.js';
import { groundY } from '../dat.js';
import { nightAt } from '../light.js';
import { macDo, soanDo } from '../tudo.js';
import { shareLight } from '../painted.js';
import * as TL from '../thula.js';
import { chuyenNay, nguoiKe } from '../chuyenngay.js';
import { chan } from '../mang.js';
import { TRO, loiMoi, conMoi } from '../luattro.js';
import * as BB from '../banbe.js';
import { CD } from '../caidat.js';
import { demKhung, ghiLoi } from '../baocao.js';
import { chung, goi } from './chung.js';
import { $, small, mang, S, save } from './trangthai.js';
import {
  gl,
  scene,
  cam,
  boAo,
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
  phao,
  denTroi,
  bits,
  fling,
  cuaKinh,
  bongRong,
  cup3,
  gioNay,
  sinh,
  luaTrai,
  vatNho,
  datMoi,
  tuyet,
  viecDat,
  smoke,
  sky,
  tools,
  thirst,
  mam,
  lap,
  ngheo,
  light,
  snd,
  nhaCua,
  bay,
} from './canh.js';
import { view, oTrai, nhip, placeCam, ngua, luot, toScreen } from './mayquay.js';
import { pic, hint, datKhung, drawHud } from './giaodien.js';
import { O_LUONG, doMat, cho2, dauTrong, cayGan, pin, xongPin, sheet } from './bongbong.js';
import { nhacKhay, demGio } from './bang.js';
import { viecCup } from './cupnha.js';
import { viecTt } from './thanhtuu.js';
import { moDongDon, openOrder } from './bangdon.js';
import { chayLo, openMill } from './banglo.js';
import { canTay, veMuiLun, soiTay, openHoi } from './banghoi.js';
import { theoGio, baoVang } from './vangmat.js';
import { rising, setCao } from './nhasoc.js';
import { hen, noiAi, datLoi, nhacCanh, kem, quang, chum, hangDoi, dien } from './diencanh.js';
import { troMo, viecTro, tro } from './trochoi.js';
import { choXem, moXem1 } from './socan.js';
import { VM } from './giaodon.js';
import { give } from './giaoviec.js';
import { dua } from './goimua.js';
import { xay } from './xay.js';
import { act, gatXong, gatNut } from './ruong.js';
import { datNho } from './noinho.js';
import { choTro } from './cham.js';
import { mayAnh } from './chupanh.js';
import { dungFloo } from './thambanbe.js';
import { khachXongDat, thuTai, taiThuLa, moTet, muaLe } from './hoivale.js';
import { theGhim } from './datdai.js';
import { tapCuu, pinTrai } from './chotrai.js';
import { tranDau, viecTrai } from './viectrai.js';
import { tapCow, tapOven, tapGa, tapCay } from './chamvat.js';
import { veLaBan, canXuyen } from './ngontay.js';
import { nhoO, veNho, veChonO } from './banphim.js';
import { coach, meoNho } from './loidan.js';

/* ---------- vòng lặp ---------- */
let tuyetKy = '';
let demHien = false;
let ngayBan = -1;
let hong = 0;
chung.clock = 0;
let last = 0;
let saveT = 0;
chung.half = false;
const sunV = new THREE.Vector3();
const nhacSuong = () => {
  const L = R.deHong(S).map((c) => R.CROPS[c].vi.toLowerCase());
  return L.length ? `, gặt ${L.length > 2 ? 'cây dễ héo' : L.join(' và ')} trước đêm` : '';
};
const tanh = () =>
  !!chung.dang &&
  chung.dang !== 'ngay' &&
  S.weather === 'mua'; /* cả nhà tụ lại diễn cảnh thì mưa tạnh một lúc, khỏi vạch ngang mặt người */
function skyKind(night) {
  const s = R.vuCua(S);
  if (S.weather === 'mua' && !tanh()) return 'mua';
  if (S.weather === 'tuyet') return 'tuyet';
  if (night > 0.6) return s === 3 ? '' : 'dom';
  return ['hoa', '', 'la', ''][s];
}
const poof = (x, y, z, n) =>
  bits.burst(x, y + 0.2, z, 8 * n, ['#8a6238', '#b98a55', '#7aa04a'], { up: 2, out: 1.3, size: 0.045, life: 0.7 });
const trail = (x, y, z) =>
  bits.add(
    x,
    y,
    z,
    (Math.random() - 0.5) * 0.5,
    0.1,
    (Math.random() - 0.5) * 0.5,
    0.05,
    0.05,
    0.05,
    Math.random() < 0.5 ? '#ffe27a' : '#bff3ee',
    1.3,
    0.5,
  );
/** Lời hẹn đã tới giờ, và giờ trong ngày đang được tua nhanh. */
function henGio(dt) {
  for (const h of [...hen])
    if ((h.t -= dt) <= 0 || chung.chay) /* bỏ qua: không lời hẹn nào phải đợi nữa */ {
      hen.splice(hen.indexOf(h), 1);
      h.ok();
    }
  if (chung.toiT) {
    S.t = Math.min(chung.toiT, S.t + dt * 0.16);
    if (S.t >= chung.toiT) chung.toiT = 0;
  }
}
/** Trại chạy thêm dt giây: sang ngày, chín cây, có sữa, chín bánh. */
function tinTrai(dt, playing) {
  for (const e of theoGio(dt * (chung.sleepTo ? 13 : 1), playing, chung.nghiTro)) {
    if (chung.nghiTro) {
      viecTro.push(e);
      continue;
    } // máy quay còn đang bay tới chỗ chơi
    if (e.k === 'day') {
      hint(
        e.newSeason
          ? `Mùa ${R.seasonOf(S).vi} về. ${R.ghiChuMua(S)}`
          : `${S.that ? 'Sang' : 'Sáng'} ngày ${S.day}, trời ${R.WEATHER[S.weather].vi}. Mai ${R.WEATHER[S.next].vi}${S.next === 'mua' ? ', khỏi tưới' : S.next === 'suong' ? nhacSuong() : ''}.`,
        4.5,
      );
      save();
      if (S.day >= chung.sleepTo) {
        chung.sleepTo = 0;
        $('#sleep').classList.remove('busy');
      }
    }
    if (!oTrai()) continue; // tiếng, hạt sáng và lời báo của sân trại không theo sang làng
    if (e.k === 'canh') hint('Ron canh lửa cả đêm, sương giá không làm gì được.', 4.5);
    if (e.k === 'frost') hint('Sương giá làm đậu và bí héo bớt.', 4.5);
    if (e.k === 'ripe') {
      const p = field.plots[e.i];
      bits.burst(p.x, 1, p.z, 14, ['#ffe27a', '#fff6cf'], { up: 2.4, size: 0.04, g: 2, life: 1.2 });
      snd.coin();
    }
    if (e.k === 'milk') snd.moo();
    if (e.k === 'trung') snd.ga();
    if (e.k === 'len') snd.be();
    if (e.k === 'bread') snd.win();
  }
}
/** Lời kể lúc đi vắng, và đơn tự giao khi vừa đủ hàng. */
function viecToiLuot(playing) {
  if (chung.vang && playing && chung.san && oTrai()) {
    const v = chung.vang;
    chung.vang = null;
    hangDoi.ve();
    hangDoi.them('vang', () => baoVang(v));
    hangDoi.nhip(true);
  }
  if (
    chung.san /* mở xong game đã, không thì cảnh truyện chưa có gì để diễn */ &&
    !chung.dang &&
    !chung.khach &&
    !chung.pho?.o &&
    !xay.on &&
    S.order.viec &&
    R.ready(S)
  ) {
    /* từ chương hai thì mở bảng cho chọn Sickle hay nguyên liệu; đóng lại thì bấm Giao lúc nào cũng được */
    if (S.order.viec[0] !== 'mua' || mua.t > 0.6) {
      if (S.story < R.CHUONG1) give();
      else if (chung.daMoiChon !== S.story && !sheet.open) {
        chung.daMoiChon = S.story;
        openOrder();
      }
    }
  }
  if (noiAi) datLoi();
  if (nightAt(S.t) > 0.75 !== demHien) {
    demHien = !demHien;
    drawHud();
  }
}
/** Giờ trong ngày, mùa, áo mặc theo mùa, ánh sáng. Trả về [độ tối, vụ]. */
function troiDat(dt) {
  chung.toi += Math.sign(chung.toiDich - chung.toi) * Math.min(Math.abs(chung.toiDich - chung.toi), dt / 1.1);
  const tAnh = chung.toi ? lerp(S.t, 0.87, chung.toi * chung.toi * (3 - 2 * chung.toi)) : S.t,
    night = nightAt(tAnh),
    vu = R.vuCua(S);
  macDo(boAo(S, vu));
  if (S.t > 0.6) void soanDo(boAo(S, R.vuMai(S)));
  light.update(dt * (chung.sleepTo || chung.toi ? 6 : 1), tAnh, vu, mua.mua ? 'mua' : tanh() ? 'nang' : S.weather);
  if (ngua) {
    const k = 1 - 0.42 * clamp(ngua);
    light.sun.intensity *= k;
    light.hemi.intensity *= k;
  }
  return [night, vu];
}
/** Máy quay, dụng cụ trên tay, hạt nước và hơi vạc. Trả về việc tay đang làm. */
function tayLam(dt) {
  placeCam(dt, chung.clock);
  const work = chung.mode === 'act' && act.kind !== 'xem' ? act.kind : null;
  act.move = Math.max(0, act.move - dt * 3);
  U.uPush.value.set(act.x, lerp(U.uPush.value.y, work ? 1 : 0, Math.min(1, dt * 12)), act.z);
  if (act.cho >= 0 && (act.choT -= dt) <= 0) gatXong(act.cho);
  gatNut.ve(dt);
  tools.show(
    { gat: 'liem', tuoi: 'binh', gieo: chung.seed === 'phan' ? null : 'tui' }[work],
    act.x,
    act.z,
    dt,
    act.move,
  );
  if (S.vac.kind && Math.random() < dt * 7)
    bits.add(
      SPOT.vac.x - 0.12 + (Math.random() - 0.5) * 0.5,
      1.0,
      SPOT.vac.z + (Math.random() - 0.5) * 0.4,
      0,
      0.7 + Math.random() * 0.5,
      0,
      0.05,
      0.05,
      0.05,
      ['#d58bff', '#ffb3e6', '#ffe27a'][Math.floor(Math.random() * 3)],
      1.1,
      -0.3,
    );
  if (work === 'tuoi')
    for (let i = 0; i < 3; i++)
      bits.add(
        act.x - 0.1 + (Math.random() - 0.5) * 0.24,
        1.2,
        act.z + (Math.random() - 0.5) * 0.24,
        -0.6 + (Math.random() - 0.5) * 0.7,
        -0.4,
        (Math.random() - 0.5) * 0.7,
        0.022,
        0.06,
        0.022,
        '#7fd3f7',
        0.6,
      );
  return work;
}
/** Mọi thứ cử động trong trại: lễ hội, vật nuôi, người, tàu xe, khói, pháo. */
function canhSong(dt, night, playing) {
  if ((chung.tetT -= dt) < 0) {
    chung.tetT = 1;
    nhacKhay();
    if (!chung.hoiTet) void moTet();
    khachXongDat();
    if (!thuTai && chung.san && !chung.dang && (TL.soThu(S) || (!chung.khach && TL.thuDen(S)))) void taiThuLa();
  }
  chung.hoiTet?.update(dt, chung.clock, night);
  muaLe.update(dt, chung.clock, night);
  viecDat.update(dt, chung.clock, night);
  field.update(S, chung.clock, dt);
  cow.update(dt, chung.clock, S, night);
  shareLight(light, W.warm);
  const sunDir = sunV.copy(light.sun.position).sub(light.sun.target.position);
  W.troi(sunDir, clamp(light.sun.intensity / 3.2) * 0.75, dt);
  if (U.uSnow.value > 0.5 !== !!vuon.tro || vuon.laThu(S) !== !!vuon.thu) {
    vuon.tro = U.uSnow.value > 0.5;
    bay(xay.cam?.ref);
  }
  /* mùa đông cây lá rộng rụng lá, chỉ còn cành */
  veBo.update(dt, chung.clock, sunDir);
  sinh.update(dt, chung.clock, night, !!chung.dang || xay.on || chung.dangBan || !!chung.pho?.o);
  luaTrai.update(dt, chung.clock, night, !!chung.dang || xay.on || chung.dangBan || !!chung.pho?.o);
  folk.update(dt, chung.clock, night, sunDir, lun, !!chung.dang || !!chung.pho?.o);
  vatNho.dienCanh = !!chung.dang;
  datNho(dt);
  if (kem?.visible) {
    quang.material.opacity = 0.75 + Math.sin(chung.clock * 9) * 0.05 + Math.sin(chung.clock * 23) * 0.05;
    if (Math.random() < dt * 5)
      bits.add(
        kem.position.x + (Math.random() - 0.5) * 0.8,
        2.1,
        kem.position.z,
        (Math.random() - 0.5) * 0.3,
        0.7,
        0,
        0.025,
        0.025,
        0.025,
        '#ffe27a',
        1.2,
        -0.2,
      );
  }
  if (chum?.visible) {
    const q = folk.dau(chum.ai);
    chum.position.set(q[0] - 0.1, q[1] + 0.62, q[2] + 0.05);
  }
  mua.update(dt, chung.clock, sunDir);
  phao.update(dt, gl.domElement.height, cam.fov);
  denTroi.update(dt);
  xay.update(dt, chung.clock);
  nhaCua.update(dt, canXuyen());
  cup3.update(dt, chung.clock, night);
  cuaKinh.update(dt, chung.clock, night);
  bongRong.update(dt);
  if ((chung.tayT += dt) > 0.4) {
    chung.tayT = 0;
    soiTay();
    lun.nhanh = canTay('lun');
  }
  if (playing && chung.san) {
    viecCup(dt);
    viecTt(dt);
  }
  dua.update(dt);
  hens.update(dt, chung.clock, night, sunDir);
  owl.update(dt, chung.clock, sunDir);
  lun.update(playing ? dt : 0, chung.clock, sunDir, poof);
  if (chung.lunSang > 0) {
    chung.lunSang = lun.running ? chung.lunSang - dt : 0;
    if (playing && !chung.calm && Math.random() < dt * 22)
      bits.add(
        lun.x + (Math.random() - 0.5) * 0.6,
        groundY(lun.x, lun.z) + 0.3 + Math.random() * 0.9,
        lun.z,
        0,
        0.8 + Math.random(),
        0,
        0.045,
        0.045,
        0.045,
        Math.random() < 0.5 ? '#ffe27a' : '#fff6cf',
        0.8,
        0.5,
      );
  }
  car.update(dt, chung.clock, S.mill, trail);
  bits.update(dt);
  fling.update(dt);
  smoke.update(dt);
  smoke.m.visible = ngua < 0.4;
  return sunDir;
}
/** Trời, và các dấu nhắc trên luống: khát, lặp giống, đất nghèo, cần vun, tuyết. */
function dauLuong(dt, night, work, vu) {
  sky.set(skyKind(night));
  sky.update(dt, chung.clock, view.t.x + view.pan.x, view.t.z + view.pan.z);
  thirst.update(
    S,
    chung.clock,
    dt,
    (!!work && work !== 'tuoi') || !!chung.dang || xay.on,
    field.plots,
    chung.khach && S.weather !== 'mua' ? 0.35 : 0,
  );
  lap.update(
    S.plots.length,
    (i) =>
      !chung.khach &&
      (!work || work === 'gieo') &&
      !chung.dang &&
      !xay.on &&
      !view.film &&
      chung.guide > 2 /* đang được chỉ việc thì chưa hiện */ &&
      !!R.CROPS[chung.seed] &&
      !S.plots[i].crop &&
      R.lapGiong(S.plots[i], chung.seed),
    chung.clock,
    dt,
    field.plots,
  );
  ngheo.update(
    S.plots.length,
    (i) =>
      !chung.khach &&
      (!work || work === 'gieo') &&
      !chung.dang &&
      !xay.on &&
      !view.film &&
      chung.guide > 2 &&
      !!R.CROPS[chung.seed] &&
      !S.plots[i].crop &&
      R.datYeu(S.plots[i], chung.seed) &&
      !R.lapGiong(S.plots[i], chung.seed),
    chung.clock,
    dt,
    field.plots,
  );
  mam.update(
    S.plots.length,
    (i) => !chung.khach && !work && !chung.dang && !xay.on && !view.film && R.canVun(S, i),
    chung.clock,
    dt,
    field.plots,
    dauTrong,
  );
  {
    const T = chung.khach ? null : R.tuyetNay(S),
      ky = T ? `${T.ngay},${T.quet},${T.cao},${T.khan}` : '';
    if (ky !== tuyetKy) {
      tuyetKy = ky;
      tuyet.dat(chung.khach ? null : S);
    }
  }
  tuyet.update(dt, chung.clock);
  {
    const co = R.coMon(S, 'tao'),
      c = co ? S.do.find((o) => o.k === 'cay') : null,
      k = co ? `${R.conTao(S)},${c?.i},${c?.j}` : '';
    if (k !== chung.taoKy) {
      chung.taoKy = k;
      vuon.quaTao(S);
    }
    vuon.im.tao.list[0].visible = co || vu === 1 || vu === 2;
  }
}
/** Nến bay, đèn nhà, hạt sáng bữa tiệc, nhà đang mọc lên. */
function denNen(dt, night) {
  W.nen.forEach((c, i) => {
    const k = smooth(0.12, 0.42, night - i * 0.05);
    c.visible = k > 0.01;
    c.position.y = Math.sin(chung.clock * 0.9 + i * 2.1) * 0.12 + (k - 1) * 1.2;
  });
  W.warm.intensity = S.stage ? night * (S.stage >= 4 ? 40 : 20) : 0;
  W.warm.getWorldPosition(sunV);
  U.uAm.value.set(sunV.x, sunV.z, 0, W.warm.intensity / 34);
  if (S.stage === 4 && night > 0.5 && Math.random() < dt * 6)
    bits.add(
      SPOT.tiec.x + (Math.random() - 0.5) * 6,
      3.4,
      SPOT.tiec.z + (Math.random() - 0.5) * 3,
      0.15,
      0,
      0,
      0.035,
      0.035,
      0.035,
      ['#ffe27a', '#fff6cf', '#7fe0d6', '#ffc23c'][Math.floor(Math.random() * 4)],
      3,
      0.6,
    );
  for (let i = rising.length - 1; i >= 0; i--) {
    const r = rising[i];
    r.t += dt / (r.tang ? 1.5 : 0.75);
    const k = ease.back(clamp(r.t));
    if (r.tang) {
      setCao(r.t >= 1 ? 1 : Math.max(0.02, k));
      if (Math.random() < 0.7) poof(SPOT.nha.x - 0.2 + (Math.random() - 0.5) * 2.6, 5 + k, SPOT.nha.z + 1.2, 1);
      if (r.t >= 1) rising.splice(i, 1);
      continue;
    }
    const co = r.to ?? 1;
    r.g.scale.set(k * co, k * co * (1 + Math.sin(clamp(r.t) * Math.PI) * 0.12), k * co);
    if (r.t >= 1) {
      r.g.scale.setScalar(co);
      rising.splice(i, 1);
    }
  }
}
/** Khách ghé đầu ngày, chú mèo, thú lạ, việc của trại, trận đấu. */
function dauNgay(dt, night, vu, sunDir, playing) {
  if (ngayBan !== S.day && playing && chung.san && oTrai()) {
    ngayBan = S.day;
    dungFloo();
    if (!mang && S.ban) {
      const t = BB.banGiupLai(S, gioNay());
      if (t) {
        const g = BB.nhanGiup(S, [t], gioNay());
        chung.khachTet = g.ra[0].ten;
        chung.gheMay = t;
        hint(`${g.ra[0].ten} vừa ghé, ${BB.loiGiup(g.ra[0])}.`, 5);
        save();
      }
    }
  }
  vatNho.update(dt, chung.clock, night, vu, chung.half || chung.calm, sunDir);
  vatNho.meo.update(dt, chung.clock, night, sunDir, S.weather === 'mua' || S.weather === 'tuyet');
  if (!chung.pho?.o) chung.thuLa?.update(dt, chung.clock, night, sunDir, { canh: !!chung.dang, an: chung.dangBan });
  mayAnh.update(dt);
  chung.gion?.update(dt);
  chung.viecT?.update(dt, chung.clock);
  datMoi.update(dt, chung.clock, night, K.gioTrai(S, gioNay()));
  if (chung.khach || chung.pho?.o) chung.diXa = true;
  else {
    if (chung.diXa) {
      chung.diXa = false;
      hangDoi.ve();
    }
    viecTrai(dt);
  }
  tranDau.update(dt, chung.clock, sunDir, cam);
}
/** Khung giao diện: thẻ đơn, la bàn, ô đang chọn. */
function veKhung(dt) {
  if ((chung.theT -= dt) < 0) {
    chung.theT = 0.4;
    datKhung();
    if (!chung.khach && !chung.dang) theGhim?.ve();
  }
  drawHud();
  veLaBan();
  if (chung.chonO >= 0) veChonO();
  if (nhoO >= 0) veNho(dt);
}
/** Bong bóng nhắc việc trên từng chỗ. Gọi pin() theo đúng thứ tự muốn được nhường chỗ. */
function bongViec(dt, playing) {
  cho2.length = 0;
  chung.viecO = [];
  doMat();
  pin(
    'Bác Hagrid mở hầm',
    !!R.hangHam(S),
    folk.by.hagrid?.on ? folk.dau('hagrid') : [SPOT.cu.x, SPOT.cu.y + 1.3, SPOT.cu.z],
    pic('hagrid'),
    () => moDongDon('ham'),
  );
  pin(
    'Bác Hagrid vừa cân',
    !!choXem.can,
    choXem.can?.at ?? [0, 0, 0],
    '<img src="assets/mat-hagrid.webp" alt="">',
    () => moXem1('can'),
  );
  pin(
    'Giống lạ mới',
    !!choXem.giong,
    choXem.giong?.at ?? [0, 0, 0],
    choXem.giong ? `<img src="${choXem.giong.hinh}" alt="">` : '',
    () => moXem1('giong'),
  );
  pin('Lấy sữa', S.cow.milk > 0, [cow.pos.x, 1.6, cow.pos.z], pic('sua'), tapCow);
  pin('Lấy bánh', !!S.oven.ready, [SPOT.oven.x, 1.75, SPOT.oven.z], pic(S.oven.ready ?? 'banh'), () => tapOven());
  pin('Lấy món trong vạc', !!S.vac.ready, [SPOT.vac.x, 1.7, SPOT.vac.z], pic(S.vac.ready ?? 'keo'), () =>
    tapOven('vac'),
  );
  pin('Lấy áo len', !!S.que?.ready, [SPOT.que.x, 1.9, SPOT.que.z], pic('aolen'), () => tapOven('que'));
  {
    const c = datMoi.tamCuu();
    pin('Xén len', !!c && S.cuu?.len > 0, c ?? [0, 0, 0], pic('len'), tapCuu);
  }
  pinTrai();
  VM.khung(dt);
  chung.pho?.buoc(dt, chung.clock);
  chung.hoiTet?.pins();
  muaLe.pins();
  pin('Nhặt trứng', S.ga.trung > 0, [SPOT.ga.x, 1.9, SPOT.ga.z], pic('trung'), tapGa);
  {
    const o = R.conTao(S) && (S.bag.tao < 6 || R.conTao(S) === R.CAY_CHIN) ? cayGan() : null,
      [a, b] = o ? R.center(R.ITEMS.cay, o) : [0, 0];
    /* con dê hay món ngày lễ nấp sau tán cây: cất bong bóng táo đi, kẻo bấm vào nó lại thành hái táo */
    const che = (L) => {
      const [u, v] = toScreen(a, 2.5, b);
      return L.some(([, x, y, z]) => {
        const [q, r] = toScreen(x, y, z);
        return Math.hypot(q - u, r - v) < 56;
      });
    };
    pin('Hái táo', !!o && !che([...(chung.hoiTet?.d3.cho() ?? []), ...muaLe.cho()]), [a, 2.5, b], pic('tao'), () =>
      tapCay(o),
    );
  }
  chung.viecO = [
    ...(R.coMon(S, 'trung') ? [[SPOT.ga.x, 0.8, SPOT.ga.z]] : []),
    [cow.pos.x, 0.8, cow.pos.z],
    [SPOT.oven.x, 0.9, SPOT.oven.z],
    ...(S.do.some((o) => o.k === 'vac') ? [[SPOT.vac.x, 0.7, SPOT.vac.z]] : []),
    ...field.plots.slice(0, S.plots.length).flatMap((q) => O_LUONG.map(([a, b]) => [q.x + a, 0.3, q.z + b])),
  ]
    .map((q) => toScreen(...q))
    .filter(([x, y]) => x > -40 && y > -40 && x < innerWidth + 40 && y < innerHeight + 80);
  {
    const id = !chung.dang && conMoi(S) && !R.ready(S) ? loiMoi(S) : null;
    for (const k in TRO)
      pin(`Trò ${TRO[k].ten}`, id === k, choTro(k), `<img src="assets/mat-${TRO[k].ai}.webp" alt="">`, () => {
        snd.start();
        tro.moi(k);
      });
  }
  S.cho?.forEach((o, i) =>
    pin(
      `Đơn chờ ${i + 1}`,
      R.duCho(S, i) && S.cho.findIndex((_, q) => R.duCho(S, q)) === i,
      [SPOT.cu.x, SPOT.cu.y + 1.3, SPOT.cu.z],
      pic(o.who ?? 'molly'),
      () => moDongDon(`cho-${i}`),
    ),
  );
  {
    const p = folk.by.luna;
    pin('Hội mùa', !!p?.on && R.duGio(S), p?.on ? folk.dau('luna') : [0, 0, 0], pic('luna'), openHoi);
  }
  {
    const c = !chung.dangBan && playing && S.story > R.CHUONG1 ? chuyenNay(S) : null,
      p = c && folk.by[nguoiKe(c)[0]];
    pin(
      'Chuyện nhà hôm nay',
      !!p?.on,
      p?.on ? folk.dau(p.ten) : [0, 0, 0],
      '<span class="noi"><i></i><i></i><i></i></span>',
      () => {
        snd.start();
        dien('ngay');
      },
    );
  }
  pin(
    'Sửa xe bay',
    S.stage >= 2 && !S.mill && S.xu >= R.MILL_COST && !R.ready(S),
    [SPOT.xe.x, 1.6, SPOT.xe.z],
    pic('xe'),
    openMill,
  );
}
/** Xếp chỗ bong bóng, thẻ giờ, lời nhắc, tiếng nền, tự lưu. */
function sauCung(dt, night, playing) {
  xongPin();
  veMuiLun();
  demGio.ve(
    S,
    dt,
    playing &&
      !chung.khach &&
      !chung.pho?.o &&
      !view.film &&
      !chung.dang &&
      !chung.dangBan &&
      !mayAnh.on &&
      !xay.on &&
      !dua.on &&
      !sheet.open,
    CD.gio,
    toScreen,
    cho2,
  );
  if (chung.hintT > 0 && (chung.hintT -= dt) <= 0) $('#hint').classList.remove('on');
  coach(dt);
  meoNho(dt);
  chayLo(dt);
  luot(dt);
  snd.ambient(night, tanh() ? 'nang' : S.weather, chung.dangBan, chung.dang ? nhacCanh : null);
  if (!mang && (saveT += dt) > 5) {
    saveT = 0;
    save();
  }
}
/** Một bước của trại. Các bước chạy đúng thứ tự này; thêm việc mới thì đặt vào bước hợp với nó. */
export function step(dt) {
  chung.clock += dt;
  U.uTime.value = chung.clock;
  const playing =
    !sheet.open &&
    !chung.nghiTro &&
    !chung.dang &&
    !xay.on &&
    !dua.on &&
    !chung.khach &&
    !(view.film && !chung.sleepTo);
  henGio(dt);
  tinTrai(dt, playing);
  viecToiLuot(playing);
  const [night, vu] = troiDat(dt);
  const work = tayLam(dt);
  const sunDir = canhSong(dt, night, playing);
  dauLuong(dt, night, work, vu);
  denNen(dt, night);
  dauNgay(dt, night, vu, sunDir, playing);
  veKhung(dt);
  bongViec(dt, playing);
  sauCung(dt, night, playing);
}
/** Người chơi rời tay một lúc trên máy cầm tay, hoặc đang đọc bảng che gần hết cảnh, thì vẽ nửa nhịp cho mát máy. */
chung.cham = 0;
for (const e of ['pointerdown', 'pointermove', 'keydown', 'wheel'])
  addEventListener(
    e,
    () => {
      chung.cham = performance.now();
    },
    { passive: true, capture: true },
  );
const thuaNhip = (ms) =>
  !act.kind &&
  !view.film &&
  !chung.dang &&
  !dua.on &&
  !chung.dangBan &&
  !mayAnh.on &&
  ((sheet.open && ms - chung.cham > 700) || (small && ms - chung.cham > 40000));
export function loop(ms) {
  if (chung.nghiTro && !view.film) {
    const dt = Math.min(1, Math.max(0, (ms - last) / 1000));
    last = ms;
    viecTro.push(...theoGio(dt, false, true));
    /* trại vẫn chạy trong lúc chơi trò */
    snd.ambient(0, '', false, null, troMo === 'block_blast' ? 'im' : 'tro');
    return;
  }
  if (!nhip.den(ms, thuaNhip(ms))) return;
  const dt = Math.min(0.05, (ms - last) / 1000 || 0.016),
    that = ms - last;
  last = ms;
  try {
    for (let i = 0; i < (chung.chay ? 9 : 1); i++) step(dt);
    hong = 0;
  } catch (e) {
    ghiLoi(e, 'vòng lặp');
    console.error(e);
    if (++hong > 90) {
      gl.setAnimationLoop(null);
      save();
      void chan('Trại gặp trục trặc', 'Trại đã được lưu. Tải lại trang là chơi tiếp được.', ['Tải lại']).then(() =>
        mang ? mang.taiLai() : location.reload(),
      );
      return;
    }
  }
  if (nhip.bong) gl.shadowMap.needsUpdate = true;
  gl.render(scene, cam);
  demKhung(that);
  nhip.do(that);
}

/* cho các phần nạp trước gọi tới */
Object.assign(goi, { poof });
