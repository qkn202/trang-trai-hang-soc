// Diễn cảnh truyện, lời thoại, giới thiệu thứ vừa mở, hàng đợi bảng tự mở
import * as THREE from '../../vendor/three.min.js';
import * as R from '../rules.js';
import * as B4 from '../chuongbon.js';
import * as H5 from '../hogluat.js';
import { clamp } from '../kit.js';
import { SPOT, dich } from '../world.js';
import { groundY } from '../dat.js';
import { BO_CANH } from '../bo.js';
import { HangDoi } from '../hangdoi.js';
import { homNay } from '../homnay.js';
import { bakedMat } from '../baked.js';
import { DongHo } from '../dongho.js';
import { CANH } from '../chuyen.js';
import { dangMo } from '../luattro.js';
import { nenMoi } from '../cup.js';
import { chung, goi } from './chung.js';
import { $, S, cuaMinh, save, doiNhip } from './trangthai.js';
import {
  scene,
  cam,
  icon,
  W,
  vuon,
  nav,
  field,
  cow,
  folk,
  lun,
  owl,
  car,
  phao,
  denTroi,
  bits,
  fling,
  cuaKinh,
  bongRong,
  sinh,
  snd,
  bay,
  gioNay,
} from './canh.js';
import { view, shake, quay, thaMay, toScreen } from './mayquay.js';
import { pic, hint, TEN } from './giaodien.js';
import { sheet } from './bongbong.js';
import { open } from './bang.js';
import { dungGia } from './cupnha.js';
import { moTt } from '../thanhtuu.js';
import { openHoi } from './banghoi.js';
import { rising, applyStage, doiNha } from './nhasoc.js';

/* ---------- diễn cảnh ---------- */
chung.dang = null;
chung.chay = false;
chung.toiT = 0;
chung.kimNow = { ...S.kim };
export const hen = []; // hen: các lời hẹn chờ hết giờ hoặc chờ bấm
export const doi = (sec) => new Promise((ok) => hen.push({ t: sec, ok })),
  cho = (sec) => new Promise((ok) => hen.push({ t: sec, ok, bam: true }));
const dongho = new DongHo($('#dongho'));
export let noiAi = null;
/** Nhà hay xe đã dời thì hai người nói chuyện có khi đứng cách nhau cả khoảng sân: máy quay lia sang người sắp nói. */
async function nhinNguoi(ai) {
  if (!view.film || !(dich.nha[0] || dich.nha[1] || dich.xe[0] || dich.xe[1])) return;
  const p = folk.by[ai],
    q = view.film.at,
    xa = Math.hypot(p.x - q.x, p.z - q.z);
  if (xa < 3.6 + view.film.d * 0.06) return;
  quay(p.x, 1.35, p.z + 1.0, 24);
  await doi(0.8);
}
async function noi(ai, loi, dangMoi) {
  await nhinNguoi(ai);
  if (dangMoi) folk.dang(ai, dangMoi);
  const e = $('#loi');
  e.querySelector('b').textContent = TEN[ai];
  e.querySelector('p').textContent = loi;
  noiAi = ai;
  e.hidden = false;
  folk.noi(ai, 1.3 + loi.length * 0.05);
  datLoi();
  e.animate(
    [
      { opacity: 0, scale: '.86' },
      { opacity: 1, scale: '1' },
    ],
    { duration: 220, easing: 'cubic-bezier(.2,1.5,.4,1)' },
  );
  snd.pop();
  await cho(1.5 + loi.length * 0.052);
  e.hidden = true;
  noiAi = null;
  folk.noi(ai, 0);
}
/** Khung mặt của một người trên màn hình: [trái, trên, phải, dưới]. */
function khungMat(ten) {
  const [x, y, z] = folk.dau(ten),
    [a, b] = toScreen(x, y, z),
    p = folk.by[ten],
    cao = Math.max(24, folk.mat(ten) * (toScreen(p.x, p.x > 320 ? 0.05 : groundY(p.x, p.z), p.z)[1] - b));
  return [a - cao * 0.55, b, a + cao * 0.55, b + cao];
}
/**
 * Đặt bong bóng lời: trên đầu người nói; hết chỗ (màn thấp) thì rộng ra, sang trái, sang phải hoặc xuống dưới cằm.
 * Không bao giờ che mặt người đang nói, và né mặt người khác.
 */
let loiCo = null; // cỡ bong bóng đã đo cho câu đang nói, theo từng bề rộng
export function datLoi() {
  const e = $('#loi'),
    [x, y] = toScreen(...folk.dau(noiAi)),
    W = innerWidth,
    H = innerHeight,
    zo = +getComputedStyle(e).zoom || 1,
    thap = H <= 520,
    dinh = thap ? 30 : 56;
  const khoa = `${W}x${H}x${zo}|${e.querySelector('p').textContent}`;
  if (loiCo?.khoa !== khoa) loiCo = { khoa, co: {}, kieu: '' };
  const doCo = (rong) =>
    (loiCo.co[rong] ??= ((e.style.maxWidth = rong ? `${rong / zo}px` : ''), [e.offsetWidth * zo, e.offsetHeight * zo]));
  const mat = khungMat(noiAi),
    nut = $('#qua').getBoundingClientRect(),
    khac = folk.all.filter((p) => p.on && p.ten !== noiAi).map((p) => khungMat(p.ten)),
    giua = (mat[1] + mat[3]) / 2,
    ds = [];
  const tren = (kieu, rong, phat) => {
    const [w, h] = doCo(rong),
      l = clamp(x - w / 2, 12, W - w - 12);
    let d = 0;
    for (const [a, b, c] of khac) {
      const u = (a + c) / 2;
      if (u > l - 14 && u < l + w + 14 && b < y) d = Math.max(d, Math.min(64, y - b));
    }
    /* nâng bong bóng lên khỏi mặt người đứng cạnh, đuôi dài theo */
    const t = clamp(y - h - 16 - d, dinh, H - h - 70);
    ds.push({ kieu, rong, l, t, w, h, d, phat });
  };
  const ben = (kieu, cho) => {
    if (cho < 190) return;
    const rong = doCo(0)[0] <= cho ? 0 : Math.floor(cho / 10) * 10,
      [w, h] = doCo(rong),
      t = clamp(giua - h / 2, dinh, H - h - 56);
    ds.push({ kieu, rong, l: kieu === 'trai' ? mat[0] - 16 - w : mat[2] + 16, t, w, h, d: 0, phat: 250 });
  };
  tren('tren', 0, 0);
  if (thap) tren('rong', Math.min(560, W - 24), 120);
  ben('trai', mat[0] - 24);
  ben('phai', W - mat[2] - 24);
  {
    const [w, h] = doCo(0);
    if (mat[3] + 16 + h <= H - 56)
      ds.push({ kieu: 'duoi', rong: 0, l: clamp(x - w / 2, 12, W - w - 12), t: mat[3] + 16, w, h, d: 0, phat: 500 });
  }
  const de = (q, [a, b, c, d]) =>
    Math.max(0, Math.min(q.l + q.w, c) - Math.max(q.l, a)) * Math.max(0, Math.min(q.t + q.h, d) - Math.max(q.t, b));
  for (const q of ds)
    q.diem =
      (de(q, mat) > 0 ? 1e7 + de(q, mat) : 0) +
      khac.reduce((s, m) => s + de(q, m), 0) +
      de(q, [nut.left, nut.top, nut.right, nut.bottom]) +
      q.phat -
      (q.kieu === loiCo.kieu
        ? 1500
        : 0); /* đang đứng đâu thì ở yên đó: người nhún hay máy quay trôi nhẹ không làm bong bóng nhảy qua lại */
  const q = ds.reduce((a, b) => (b.diem < a.diem ? b : a)),
    mw = q.rong ? `${q.rong / zo}px` : '';
  loiCo.kieu = q.kieu;
  if (e.style.maxWidth !== mw) e.style.maxWidth = mw;
  for (const k of ['trai', 'phai', 'duoi']) e.classList.toggle(k, q.kieu === k);
  e.style.setProperty('--d', `${(q.d / zo).toFixed(0)}px`);
  e.style.transform = `translate(${q.l / zo}px,${q.t / zo}px)`;
  e.style.setProperty('--x', `${clamp((x - q.l) / zo, 26, q.w / zo - 26)}px`);
  e.style.setProperty('--y', `${clamp((giua - q.t) / zo, 24, q.h / zo - 24)}px`);
}
async function quayKim(ds, b, p, nhanh) {
  dongho.set(ds.length ? chung.kimNow : B4.kimDu(S));
  dongho.say(B4.cuoiXong(S) ? 'Đồng hồ nhà Weasley' : 'Đồng hồ chín kim', '');
  dongho.open();
  await doi(0.7);
  for (const [k, v] of ds) {
    chung.kimNow[k] = v;
    dongho.spin(k, v);
    snd.tick();
    await doi(nhanh ? 0.34 : 1.25);
    if (!nhanh) snd.chime(1);
  }
  dongho.say(b, p);
  await cho(1.8 + p.length * 0.05);
  dongho.close();
  await doi(0.25);
}
export const G = {
  get S() {
    return S;
  },
  folk,
  car,
  snd,
  dongho,
  doi,
  cho,
  noi,
  kim: quayKim,
  kimLai: (o) => Object.assign(chung.kimNow, o),
  quay,
  nha: doiNha,
  rung: (v) => {
    shake.v = v;
  },
  toi: (t) => {
    if (S.t < t) chung.toiT = t;
  },
  het: () => {
    chung.hetChuong = true;
  },
  nhac: (k) => {
    nhacCanh = k;
  },
  no: (x, y, z, col, n) => bits.burst(x, y, z, n, col, { up: 3, out: 3, size: 0.11, life: 1.2, g: 4 }),
  sao: (ai) => {
    const [x, y, z] = folk.dau(ai);
    bits.burst(x + 0.7, y - 0.3, z, 26, ['#ffe27a', '#fff6cf', '#ffc23c'], {
      up: 3.4,
      out: 2.6,
      size: 0.045,
      life: 1.5,
      g: 2.5,
    });
  },
  tim: (x, y, z) => {
    snd.win();
    bits.burst(x, y, z, 34, ['#ff6a7c', '#ff9aa8', '#ffd1d8', '#ffe27a'], {
      up: 3.6,
      out: 2,
      size: 0.07,
      life: 2,
      g: 2.4,
    });
  },
  /** Đặt tạm một món vào cảnh (không phải đồ của người chơi), hết cảnh thì cất. moc: mọc lên từ đất. */
  vat: (k, x, z, moc) => {
    if (!goi.coHinh(k)) return null;
    vuon.v = 0;
    const g = vuon.ghost(k, field);
    g.traverse((q) => {
      if (q.isMesh) {
        q.castShadow = q.receiveShadow = true;
        if (q.material.u?.uMul) q.material.u.uMul.value.setScalar(1);
      }
    });
    g.position.set(x, groundY(x, z), z);
    vatCanh.push(g);
    if (moc && !chung.calm) {
      g.scale.setScalar(0.01);
      rising.push({ g, t: 0 });
    }
    return g;
  },
  sanTiec: (v) => {
    W.tiec.visible = v;
    nav.chanThem('san', W.doSan()); /* cất bàn thì trả lại chỗ đứng */
  },
  goc: (o) => {
    const P = field.plots,
      rx = P.reduce((a, p) => a + p.x, 0) / P.length,
      rz = Math.max(...P.map((p) => p.z));
    return {
      ruong: [rx, rz + 1.9],
      bo: [cow.pos.x - 1, 1.2 + Math.max(cow.pos.z, 0)],
      song: [SPOT.molly.x - 3.4, SPOT.molly.z + 2.2],
      nha: [SPOT.molly.x + 0.6, SPOT.molly.z + 1.5],
      lo: [SPOT.oven.x + 0.4, SPOT.oven.z + 2.0],
      ban: [SPOT.tiec.x, SPOT.tiec.z + 2.4],
    }[o];
  },
  /** Con dê của cụ Aberforth đứng cạnh nhóm người trong cảnh Tết. */
  de: (x, z) => chung.hoiTet?.d3.dungYen(x, z),
  /** Mấy con vật lạ (thula3d.js) và cảnh của chúng đang diễn. */
  get thuLa() {
    return chung.thuLa;
  },
  thuDien: null,
  /** Máy quay phải lùi bao xa để thấy trọn một quãng rộng w. */
  daiKhung: (w) =>
    w / 2 / (Math.tan((cam.fov * Math.PI) / 360) * cam.aspect * (innerHeight > innerWidth ? 1.18 : 0.92)),
  ngua: (v) => {
    chung.nguaDich = v ? 1 : 0;
  },
  phaoTroi: (...a) => goi.banTroi(...a),
  denTroi,
  dem: (v) => {
    chung.toiDich = v ? 1 : 0;
  },
  soi: () => {
    snd.soi();
    bits.burst(SPOT.vac.x, 1.1, SPOT.vac.z, 60, ['#6fe0a0', '#c56bff', '#ffe27a'], {
      up: 4.4,
      out: 1.6,
      size: 0.06,
      life: 1.5,
      g: 3,
    });
  },
  bay: () => bay(),
  nem: (cay, x, z, n) => {
    for (let i = 0; i < n; i++)
      setTimeout(() => {
        fling.add(cay, x + (Math.random() - 0.5) * 1.3, z + (Math.random() - 0.5) * 0.8, 0, 0);
        snd.cut(i, cay);
      }, i * 130);
  },
  /** Chùm mận bay buộc trên lưng ai đó. */
  chum: (ten, on) => {
    if (!chum) {
      chum = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.TextureLoader().load(icon.man) }));
      chum.material.map.colorSpace = THREE.SRGBColorSpace;
      chum.scale.setScalar(1.7);
      scene.add(chum);
    }
    chum.visible = on;
    chum.ai = ten;
  },
  not: (x, z, n) => {
    for (let i = 0; i < n; i++)
      setTimeout(
        () =>
          bits.add(
            x + (Math.random() - 0.5) * 3,
            1.2 + Math.random(),
            z + (Math.random() - 0.5),
            (Math.random() - 0.5) * 1.2,
            2 + Math.random() * 1.4,
            0,
            0.07,
            0.07,
            0.07,
            ['#ffd257', '#ff9a4a', '#fff1d6', '#ff8ad0'][i % 4],
            1.6,
            0.8,
          ),
        i * 110,
      );
  },
  thaDen: (ten) => {
    const [x, y] = toScreen(...folk.dau(ten));
    denTroi.tha((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2 + 0.06, { xa: 24, co: 1.5, len: 0.3, dai: 7 });
  },
  /** Bánh sinh nhật: đèn ấm của sân dời về ngay trên nến, nên mặt ai cũng sáng lên theo. */
  banhKem: (v) => {
    if (!v) {
      if (kem?.visible) {
        kem.visible = false;
        quang.visible = false;
        W.warm.position.copy(kem.cu);
      }
      return;
    }
    if (!goi.coHinh('banhkem')) return;
    if (!kem) {
      vuon.v = 0;
      kem = vuon.ghost('banhkem', field);
      kem.traverse((q) => {
        if (q.isMesh) {
          q.material = bakedMat(vuon.anh.banhkem);
          q.material.u.uMul.value.setRGB(1.24, 1.16, 1.02);
          q.material.side = THREE.DoubleSide;
        }
      });
      kem.scale.setScalar(1.5);
      kem.cu = W.warm.position.clone();
      quang = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: vangSang(),
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          transparent: true,
        }),
      );
      quang.scale.setScalar(4.6);
      scene.add(quang);
    }
    const y = groundY(...v);
    kem.position.set(v[0], y, v[1]);
    kem.visible = quang.visible = true;
    quang.position.set(v[0], y + 2.0, v[1] + 0.2);
    W.warm.position.copy(W.nha.worldToLocal(new THREE.Vector3(v[0] + 0.2, y + 3.4, v[1] + 1.5)));
    rising.push({ g: kem, t: 0, to: 1.5 });
  },
  phao: (i) => {
    phao.ban(
      SPOT.nha.x + [-2.6, 2.4, 0.2, -3.4, 3.2, -1, 1.6, -2.2, 2.8, 0.4, -0.8][i % 11],
      9.2 + Math.random() * 2.6,
      SPOT.nha.z - 4 - Math.random() * 3,
    );
    setTimeout(() => snd.no2(), 400);
  },
  cup: dungGia,
  cu: () => owl.fly(),
  rong: (...a) => bongRong.bay(...a),
  cua: () => {
    const v = cuaKinh.g.getWorldPosition(new THREE.Vector3());
    return [v.x, v.y, v.z];
  },
  ruong: () => {
    const P = field.plots;
    return [P.reduce((a, p) => a + p.x, 0) / P.length, P.reduce((a, p) => a + p.z, 0) / P.length];
  },
};
const vatCanh = [];
export let nhacCanh;
chung.hetChuong = false;
export let kem = null;
export let quang = null;
export let chum = null;
const vangSang = () => {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d'),
    q = g.createRadialGradient(64, 64, 2, 64, 64, 64);
  q.addColorStop(0, 'rgba(255,214,140,.55)');
  q.addColorStop(0.3, 'rgba(255,170,80,.24)');
  q.addColorStop(1, 'rgba(255,140,40,0)');
  g.fillStyle = q;
  g.fillRect(0, 0, 128, 128);
  const m = new THREE.CanvasTexture(c);
  m.colorSpace = THREE.SRGBColorSpace;
  return m;
}; // kem: bánh kem trong cảnh sinh nhật
/** Chạy một cảnh trong chuyen.js: ẩn giao diện, tạm dừng thời gian ở trại, xong thì trả máy quay. */
/** Các thứ mở dần (R.MO_DAN): xong việc nào thì người trong nhà giới thiệu đúng một thứ vừa mở, có nút xem thử ngay. */
export const GIOI = {
  so: [
    'arthur',
    'Sổ trại',
    () => 'Bác đóng cho trại một cuốn sổ đây. Giao đơn với gặt lúa thì trại lên cấp, mỗi cấp có một món quà.',
    'Mở sổ',
    () => goi.soTrai.mo('nay'),
  ],
  nang: [
    'molly',
    'Sửa sang Hang Sóc',
    () => 'Có Sickle thì mình sửa nhà dần dần. Sửa máng cỏ thì Cúc cho thêm sữa, sửa lò thì mỗi mẻ thêm bánh.',
    'Xem thử',
    () => goi.moSua(),
  ],
  homnay: [
    'percy',
    'Ba việc nhỏ',
    () =>
      homNay(S)
        ? `Tôi đã lập danh sách: ${S.that ? 'mỗi ngày' : 'mỗi mùa'} ba việc nhỏ. Làm đủ thì được chọn một món quà.`
        : 'Tôi đang lập danh sách: mỗi mùa ba việc nhỏ, làm đủ thì được chọn một món quà. Sang mùa mới là có.',
    'Xem danh sách',
    () => goi.soTrai.mo('nay'),
  ],
  vun: [
    'hagrid',
    'Vun gốc',
    () => 'Thấy mầm xanh nổi lên giữa luống thì cháu quét tay qua. Đất tơi ra là cây lớn nhanh hơn.',
  ],
  tt: [
    'percy',
    'Tủ huy chương',
    () =>
      'Tôi đóng xong cái tủ cho huy chương của cậu rồi. Gặt lúa, giao đơn, chơi với cả nhà, việc gì cũng có huy chương riêng.',
    'Mở tủ',
    () => goi.soTrai.mo('tt'),
  ],
  hoi: [
    'luna',
    'Hội mùa',
    () =>
      'Mùa nào cũng có một hội. Cậu mang vài giỏ nông sản tới, tớ gói quà cho cậu. Muốn xem thì chạm vào ngày tháng ở góc trên.',
    'Xem giỏ đầu tiên',
    () => openHoi(),
  ],
  can: [
    'hagrid',
    'Hội cân',
    () => 'Từ giờ gặt luống nào bác cân luống đó. Chăm khéo thì nặng, nặng thì có huy chương.',
    'Xem sổ cân',
    () => goi.moCan(),
  ],
  anh: [
    'arthur',
    'Máy ảnh Muggle',
    () => 'Bác cho cháu mượn cái máy ảnh này. Chụp quanh trại, dán đầy album thì bác có quà.',
    'Mở album',
    () => goi.mayAnh.album(),
  ],
  floo: [
    'arthur',
    'Lò sưởi Floo',
    () => 'Bác vừa dựng lò sưởi Floo trong sân. Chạm vào là sang được trại bạn bè.',
    'Sang thử',
    () => void goi.thamBan.mo(),
  ],
};
let chamLuc = -9999;
for (const k of ['pointerdown', 'pointerup', 'pointercancel'])
  addEventListener(
    k,
    () => {
      chamLuc = performance.now();
    },
    true,
  ); /* tính cả lúc nhả tay: quét lâu xong là vừa mới chạm */ // bảng tự mở chỉ bật khi tay đang nghỉ và không có bảng, khay hay cảnh nào mở (hangDoi, hỏi mỗi giây trong viecTrai)
export const ranTay = () =>
  !sheet.open &&
  !chung.dang &&
  !chung.nghiTro &&
  !goi.xay.on &&
  !goi.dua.on &&
  !goi.mayAnh.on &&
  !view.film &&
  !goi.act.kind &&
  !chung.vang &&
  !chung.dangBan &&
  performance.now() - chamLuc > 900;
export function gioiThieu(k) {
  if (sheet.open || chung.dang || goi.xay.on) {
    hangDoi.them(k);
    return true;
  }
  hangDoi.bo(k);
  if (k === 'luong') {
    if (!S.mo || S.plots.length >= goi.LUONG_NHO) return false;
    goi.nhoCay();
    return true;
  }
  const g = GIOI[k];
  if (!g) return false;
  const [ai, ten, loi, nut, lam] = g;
  if (k === 'tt' && moTt(S)) save(); /* đã kể rồi thì bấm Để sau cũng không kể lại */
  snd.pop();
  open(
    `<div class="speaker">${pic(ai, TEN[ai])}<div><h2>${ten}<em class="the">Mới mở</em></h2><p>${loi()}</p></div></div>${nut ? `<button class="go wide">${nut}</button><button class="plain">Để sau</button>` : '<button class="go wide">Nhớ rồi</button>'}`,
    (b) => {
      const p = b.querySelector('.plain');
      if (p) p.onclick = () => sheet.close();
      b.querySelector('.go').onclick = () => {
        sheet.close();
        lam?.();
      };
    },
  );
  return true;
}
/**
 * Bảng tự mở: mỗi lần về trại một bảng (hangdoi.js). Tên và người kể của bảng đang chờ hiện thành một hàng đầu Sổ trại.
 */
export const TEN_BANG = {
  thi: ['percy', 'Sổ đăng ký thi Cúp Nhà'],
  het: ['molly', 'Hết một chương rồi'],
  luong: ['arthur', 'Cày thêm luống'],
  vang: ['molly', 'Lúc cháu đi vắng'],
  con: ['hagrid', 'Bạn mới của trại'],
  tet: ['molly', 'Quà hội Tết'],
  le: ['molly', 'Quà mùa lễ'],
  gio: ['molly', 'Ai về việc nấy'],
};
export const hangDoi = new HangDoi({
  get S() {
    return cuaMinh();
  },
  ranh: () => ranTay(),
  luu: () => save(),
  doi: () => veCho(),
  con: (k) =>
    k === 'luong'
      ? S.plots.length < goi.LUONG_NHO
      : k === 'het'
        ? [R.CHUONG1, R.CHUONG2, R.STORY.length].includes(S.story)
        : k === 'thi'
          ? !!chung.thuThi || nenMoi(S, gioNay())
          : k === 'tt'
            ? !cuaMinh().tt
            : true,
  mo: (k) => (k === 'het' ? goi.ending() : k === 'gio' ? goi.noiGioThuong() : gioiThieu(k)),
});
/** Chấm đỏ cho bảng còn chờ: cày luống thì ở nút Xây, còn lại ở Sổ trại. */
export function veCho() {
  const L = hangDoi.cho();
  $('#trai').classList.toggle('coCho', L.length > 0 && soMo());
  $('#xay').classList.toggle('coCho', L.includes('luong'));
}
export const soMo = () => R.daMo(S, 'so', S.capNhan !== undefined);
export async function dien(ten) {
  if (chung.dang) return;
  goi.mayAnh.dong();
  sinh.ve();
  chung.dang = ten;
  if (chung.pho?.o && !ten.startsWith('hog')) chung.pho.veNgay();
  /* cảnh của trại thì về trại đã */
  document.body.classList.add('canh');
  $('#hint').classList.remove('on');
  chung.hintT = 0;
  goi.xay.close();
  if (sheet.open) sheet.close();
  lun.k = 'an';
  lun.t = 14;
  try {
    if (ten !== 'mo')
      await Promise.race([Promise.all([goi.hinhDu, goi.taiCan(), ...(BO_CANH[ten] ?? []).map(goi.taiBo)]), doi(10)]);
    await (
      CANH[ten] ??
      (ten.startsWith('hog')
        ? (await import('../hogcanh.js')).CANH_HOG
        : ten.startsWith('tet')
          ? (await import('../canhtet.js')).CANH_TET
          : ten.startsWith('le-')
            ? (await import('../canhle.js')).CANH_LE
            : ten === 'sv'
              ? (await import('../canhthu.js')).CANH_THU
              : ten === 'lang' || ten === 'noi' || ten.startsWith('giua')
                ? (await import('../canhlang.js')).CANH_LANG
                : (await import('../canhcuoi.js')).CANH_CUOI)[ten]
    )(G);
  } catch (e) {
    console.error(e);
  }
  for (const g of vatCanh.splice(0)) scene.remove(g);
  nhacCanh = undefined;
  const boQua = chung.chay;
  chung.chay = false;
  snd.im = false;
  $('#loi').hidden = true;
  noiAi = null;
  dongho.close();
  folk.tron();
  for (const p of folk.all) {
    p.dang = null;
    p.cao = 0;
  }
  G.chum('ron', false);
  chung.toiDich = chung.nguaDich = 0;
  applyStage(false, S.stage, !boQua && !chung.pho?.o);
  if (kem?.visible) {
    setTimeout(() => {
      if (!chung.dang) G.banhKem(null);
    }, 60000);
  }
  chung.kimNow = { ...S.kim };
  thaMay();
  chung.dang = null;
  document.body.classList.remove('canh');
  chung.drawn = '';
  if (ten === 'mo' && !chung.nhaThat) {
    S.gap = true;
    chung.guide = 0;
    chung.guideT = 0.5;
  }
  doiNhip();
  save();
  if (ten === 'ngay' && G.quaVat?.ba) {
    const q = G.quaVat.ba;
    G.quaVat = null;
    goi.moQuaBa(q);
  }
  if (ten === 'ngay' && G.quaVat) {
    const [[k, n]] = Object.entries(G.quaVat);
    G.quaVat = null;
    snd.coin();
    hint(`Nhận ${n} ${R.GOODS[k] ?? R.tenNho(k)}. Mai lại có chuyện mới.`, 4);
  }
  if (chung.nhaThat) return;
  /* diễn lại chuyện cũ: không có gì mới để giới thiệu */
  hangDoi.ve();
  veCho();
  const vuaMo =
    ten === R.STORY[S.story - 1]?.id && Object.keys(R.MO_DAN).find((k) => k !== 'tet' && R.MO_DAN[k] === S.story);
  if (vuaMo === 'floo') goi.dungFloo(); /* tự báo khi dựng được, đừng để tới sáng mai */
  if (vuaMo && !(vuaMo === 'floo' && !S.ban) && !chung.hetChuong) {
    hangDoi.them(vuaMo);
    chung.trT = 0.35;
  }
  if (ten === 'mua') hint('Bấm nút Xây ở góc trái để dựng đèn.', 6);
  if (ten === 'man') hint('Luna có trò mới bên suối. Chạm vào Luna để chơi Bắn Cá.', 5);
  if (chung.hetChuong) {
    chung.hetChuong = false;
    hangDoi.them('het');
    chung.trT = 0.9;
  }
}
export const bamCanh = () => {
  const h = hen.find((q) => q.bam);
  if (h && !chung.chay) h.t = Math.min(h.t, 0.01);
};
$('#canh').addEventListener('pointerdown', (e) => {
  snd.start();
  if (!e.target.closest('#qua')) bamCanh();
});
$('#dongho').addEventListener('pointerdown', () => {
  snd.start();
  if (chung.dang) bamCanh();
  else dongho.close();
});
$('#qua').onclick = () => {
  if (!chung.dang) return;
  chung.chay = true;
  snd.im = true;
};
$('#kimBtn').onclick = () => {
  snd.start();
  if (dangMo(S).length) {
    goi.tro.danhSach();
    return;
  }
  xemKim();
};
export const xemKim = () => {
  dongho.lang(H5.xong5(S));
  const L = B4.kimDu(S),
    m = Object.keys(L).length;
  dongho.set(L);
  const n = Object.values(L).filter((v) => v === R.O_NHA).length;
  dongho.say(
    `${n} trên ${m} kim đang ở nhà`,
    m > 9
      ? 'Có cả kim của Fleur, và kim của cháu.'
      : n < 9
        ? 'Mỗi người về, Hang Sóc lại mọc thêm một phần.'
        : B4.cuoiMo(S)
          ? 'Cả nhà đông đủ, mà đồng hồ vẫn khẽ rung.'
          : 'Cả nhà đã đông đủ.',
  );
  dongho.open();
  snd.chime(1);
};
/* cho các phần nạp trước gọi tới */
Object.assign(goi, { doi, G, hangDoi, soMo, dien });
