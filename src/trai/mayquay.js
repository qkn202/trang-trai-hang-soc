// Máy quay: khung nhìn, kéo, phóng, lướt
import * as THREE from '../../vendor/three.min.js';
import * as K from '../cap.js';
import { U, nhinGan, clamp, lerp, smooth, ease } from '../kit.js';
import { SPOT } from '../world.js';
import { groundY } from '../dat.js';
import { loVien } from '../baked.js';
import { HUONG } from '../painted.js';
import { Nhip } from '../nhip.js';
import { chung, goi } from './chung.js';
import { S } from './trangthai.js';
import { canvas, gl, scene, cam, troiDem } from './canh.js';

/* ---------- máy quay ---------- */
export const YAW = 0.23,
  PITCH = 0.77,
  view = { d: 40, t: new THREE.Vector3(0, 0, 0), zoom: 1, pan: new THREE.Vector3(), film: null, goc: 0, gocDich: 0 },
  GOC_MAX = 0.62;
chung.pho = null; // phố Hogsmeade (hogpho.js), có từ lần sang làng đầu tiên; pho.o là đang ở phố
/**
 * Chuyện của trại (bảng, cảnh, quà, tiếng, lời nhắc trễ) chỉ diễn khi đang ở trại; lúc ở làng hay đang qua lửa thì đợi.
 * veTrai: làm ngay nếu được, không thì đợi về.
 */
export const oTrai = () => !chung.pho?.o && !chung.pho?.dang,
  veTrai = (f) => (oTrai() ? f() : void setTimeout(() => veTrai(f), 700));
export const DIR = new THREE.Vector3(),
  RIGHT = new THREE.Vector3(),
  FWD = new THREE.Vector3(),
  v = new THREE.Vector3();
/** Hướng nhìn: goc là phần người chơi xoay thêm quanh trại, tối đa chừng 35 độ mỗi bên. */
function huongNhin(goc) {
  const y = YAW + goc,
    s = Math.sin(y),
    c = Math.cos(y),
    p = Math.cos(PITCH);
  DIR.set(s * p, Math.sin(PITCH), c * p);
  RIGHT.set(c, 0, -s);
  FWD.set(-s, 0, -c);
  HUONG.v = y;
}
huongNhin(0);
const MEP_NAM = Array.from({ length: 57 }, (_, i) => {
  const x = -42 + i * 1.5;
  return [x, groundY(x, 24), 24];
});
const MEP_DONG = Array.from({ length: 21 }, (_, i) => {
  const z = -6 + i * 1.5;
  return [42, groundY(42, z), z];
});
const MEP_TAY = Array.from({ length: 21 }, (_, i) => {
  const z = -6 + i * 1.5;
  return [-42, groundY(-42, z), z];
});
/** Khoảng cách máy quay tối đa tại tâm (tx, tz) và góc xoay g để mép dưới mặt đất luôn nằm ngoài khung. */
export function dMaxMep(tx, tz, g) {
  if (!innerWidth || !innerHeight || chung.pho?.o) return 1e9;
  const y = YAW + g,
    sy = Math.sin(y),
    cy = Math.cos(y),
    sp = Math.sin(PITCH),
    cp = Math.cos(PITCH),
    th = Math.tan((FOV0 * Math.PI) / 360),
    th2 = th * 1.035,
    tw = th * (innerWidth / innerHeight) + 0.06,
    A = sp + th2 * cp,
    B = cp - th2 * sp;
  const ds = sy > 0.05 ? [...MEP_NAM, ...MEP_DONG] : sy < -0.05 ? [...MEP_NAM, ...MEP_TAY] : MEP_NAM;
  let dm = 1e9;
  for (let i = 0; i < ds.length; i++) {
    const [bx, by, bz] = ds[i],
      dx = bx - tx,
      dz = bz - tz,
      u = dx * sy + dz * cy,
      w = dx * cy - dz * sy,
      duoi = (u * A - by * B) / th2,
      ben = Math.abs(w) / tw + u * cp + by * sp;
    /* điểm mép đã khuất khi nằm dưới cạnh dưới HOẶC ngoài cạnh bên, lấy khoảng cách rộng hơn trong hai */
    if (duoi * th2 > 2) dm = Math.min(dm, Math.max(duoi, ben));
  }
  return dm;
}
/** Giữ kéo và thu nhỏ trong tầm mặt đất để mép dưới không bao giờ lọt vào dưới khay hạt. */
export function khepNhin(xoay) {
  if (chung.pho?.o) return chung.pho.khep();
  if (!innerWidth || !innerHeight || view.film || chung.dang || ngua || chung.nguaDich) return;
  const rx = K.moRong(S) ? 12.5 : 8;
  view.pan.x = clamp(view.pan.x, -rx, rx);
  view.pan.z = clamp(view.pan.z, -8, 12.5);
  for (const g of [view.goc, view.gocDich]) {
    const d = view.d / view.zoom,
      dm = dMaxMep(view.t.x + view.pan.x, view.t.z + view.pan.z, g);
    if (d > dm) {
      const y = YAW + g,
        th2 = Math.tan((FOV0 * Math.PI) / 360) * 1.035,
        A = Math.sin(PITCH) + th2 * Math.cos(PITCH),
        du = ((d - dm) * th2) / A;
      view.pan.x = clamp(view.pan.x - du * Math.sin(y), -rx, rx);
      view.pan.z = clamp(view.pan.z - du * Math.cos(y), -8, 12.5);
    }
  }
  if (xoay) return; /* xoay thì máy quay tự lại gần lúc vẽ (placeCam), trả góc về là như cũ */
  let zMin = 0.72;
  for (const g of [view.goc, view.gocDich]) {
    const dm = dMaxMep(view.t.x + view.pan.x, view.t.z + view.pan.z, g);
    if (dm < 1e8) zMin = Math.max(zMin, view.d / dm);
  }
  view.zoom = clamp(view.zoom, Math.min(2.4, zMin), goi.mayAnh.on ? 5 : 2.4);
}
/** Phóng to nhất được bao nhiêu lần. Phố có mức gần nhất riêng: màn dọc bắt đầu từ rất xa nên 2,4 lần chưa tới nơi. */
export const zMax = () => (goi.mayAnh.on ? 5 : chung.pho?.o ? view.d / chung.pho.ganNhat : 2.4);
/** Toạ độ màn hình ở góc nhìn mặc định (không kéo, không xoay, thu phóng 1). */
export function chieuGoc(wx, wy, wz) {
  const th = Math.tan((FOV0 * Math.PI) / 360),
    tw = th * (innerWidth / innerHeight),
    dx = wx - view.t.x,
    dz = wz - view.t.z,
    sy = Math.sin(YAW),
    cy = Math.cos(YAW),
    sp = Math.sin(PITCH),
    cp = Math.cos(PITCH);
  const u = dx * sy + dz * cy,
    w = dx * cy - dz * sy,
    zd = Math.max(0.5, view.d - u * cp - wy * sp);
  return [(0.5 + w / (2 * zd * tw)) * innerWidth, (0.5 - (-u * sp + wy * cp) / (2 * zd * th)) * innerHeight];
}
/** Chọn khoảng cách sao cho ruộng, chuồng, lò và Hang Sóc nằm gọn giữa hai mép giao diện. */
const coGl = new THREE.Vector2();
export function fit() {
  const w = innerWidth,
    h = innerHeight;
  if (w < 40 || h < 40) return;
  const tall = h > w * 1.1,
    flat = h < 520;
  {
    const net = Math.min(devicePixelRatio || 1, chung.ratio);
    if (net !== gl.getPixelRatio() || gl.getSize(coGl).x !== w || coGl.y !== h) {
      gl.setPixelRatio(net);
      gl.setSize(w, h, false);
    }
  }
  /* cỡ không đổi thì không đụng khung vẽ, kẻo chớp trắng */
  cam.aspect = w / h;
  cam.fov = 24;
  cam.updateProjectionMatrix();
  if (chung.pho?.o) return chung.pho.fit();
  const top = tall ? 134 : flat ? 12 : 24,
    bot = tall ? 158 : flat ? 72 : 104,
    side = tall ? 2 : 30;
  const box = [-1 + (2 * side) / w, 1 - (2 * side) / w, -1 + (2 * bot) / h, 1 - (2 * top) / h];
  const pts = [
    [-2.9, 0, 9.1],
    [2.9, 0, 9.1],
    [-2.95, 0, 0.3],
    [4.0, 0.9, -2.2],
    [-3.7, 1.6, -3],
    ...(flat
      ? []
      : [
          [-1.8, 4.2, -10.4],
          [3.4, 5.4, -11.6],
          [0.5, 7.9, -11.6],
        ]),
  ].map((p) => new THREE.Vector3(...p));
  view.t.set(0, 0, 0);
  view.d = 40;
  huongNhin(0);
  for (let i = 0; i < 24; i++) {
    cam.position.copy(view.t).addScaledVector(DIR, view.d);
    cam.lookAt(view.t);
    cam.updateMatrixWorld();
    let x0 = 9,
      x1 = -9,
      y0 = 9,
      y1 = -9;
    for (const p of pts) {
      v.copy(p).project(cam);
      x0 = Math.min(x0, v.x);
      x1 = Math.max(x1, v.x);
      y0 = Math.min(y0, v.y);
      y1 = Math.max(y1, v.y);
    }
    const s = Math.max((x1 - x0) / (box[1] - box[0]), (y1 - y0) / (box[3] - box[2])),
      hh = view.d * Math.tan((cam.fov * Math.PI) / 360);
    view.t
      .addScaledVector(RIGHT, ((x0 + x1 - box[0] - box[1]) / 2) * hh * cam.aspect)
      .addScaledVector(FWD, (((y0 + y1 - box[2] - box[3]) / 2) * hh) / Math.sin(PITCH));
    view.d *= lerp(1, s, 0.8);
  }
  /* điện thoại dọc: đẩy trại sang phải để góc trái của ruộng không nằm dưới nút đồng hồ, quét từ mép luống sẽ không
     bấm nhầm */
  if (tall) {
    cam.position.copy(view.t).addScaledVector(DIR, view.d);
    cam.lookAt(view.t);
    cam.updateMatrixWorld();
    const X = (q) => ((v.set(...q).project(cam).x + 1) / 2) * w,
      thieu = Math.min(82 - X([-2.9, 0, 9.1]), w + 18 - X([4.0, 0.9, -2.2]));
    if (thieu > 0)
      view.t.addScaledVector(RIGHT, -(thieu / w) * 2 * view.d * Math.tan((cam.fov * Math.PI) / 360) * cam.aspect);
  }
  huongNhin(view.goc);
  khepNhin();
  cam.position
    .copy(view.t)
    .add(view.pan)
    .addScaledVector(DIR, view.d / view.zoom);
  cam.lookAt(v.copy(view.t).add(view.pan));
  cam.updateMatrixWorld();
}
chung.ratio = 2;
export const nhip = new Nhip({
  doi: (b) => goi.vaoBac(b),
  luu: !/[?&]dung=/.test(location.search),
  may: {
    nhan: navigator.hardwareConcurrency,
    nho: navigator.deviceMemory,
    cham: matchMedia('(pointer:coarse)').matches,
    chip: tenChip(),
  },
});
function tenChip() {
  const g = gl.getContext(),
    e = g.getExtension('WEBGL_debug_renderer_info');
  return e ? String(g.getParameter(e.UNMASKED_RENDERER_WEBGL)) : '';
}
export const shake = { v: 0 };
let ganNhin = true;
export function placeCam(dt, now) {
  const g = view.film || chung.dang || goi.dua.on || ngua || chung.nguaDich ? 0 : view.gocDich;
  view.goc += (g - view.goc) * (1 - Math.exp(-dt * (chung.calm ? 60 : 9)));
  if (Math.abs(g - view.goc) < 0.0008) view.goc = g;
  huongNhin(view.goc);
  let d = view.d / view.zoom,
    t = v.copy(view.t).add(view.pan);
  if (!view.film && !chung.dang && !ngua && !chung.nguaDich) d = Math.min(d, dMaxMep(t.x, t.z, view.goc));
  if (view.film) {
    const f = view.film;
    f.t += dt;
    const k = ease.io(clamp(Math.min(f.t / 0.9, (f.dur - f.t) / 0.9)));
    if (f.tu) {
      const q = ease.io(clamp(f.t / 1.5));
      d = lerp(f.tu.d, f.d * f.gan, q);
      t.lerpVectors(f.tu.t, f.at, q);
      if (f.dur < 1e8) {
        d = lerp(view.d / view.zoom, d, k);
        t.lerp(tmpT.copy(view.t).add(view.pan), 1 - k);
      }
    } else {
      t.lerp(f.at, k);
      d = lerp(d, f.d, k);
    }
    f.now = { t: t.clone(), d };
    if (f.t >= f.dur) view.film = null;
  }
  shake.v = Math.max(0, shake.v - dt * 3.2);
  cam.position.copy(t).addScaledVector(DIR, d);
  if (!chung.calm)
    cam.position.addScaledVector(RIGHT, Math.sin(now * 61) * shake.v * 0.05).y += Math.sin(now * 47) * shake.v * 0.05;
  {
    const diem = (innerHeight * gl.getPixelRatio()) / (d * 0.4252);
    if (diem > 118 * (ganNhin ? 0.94 : 1)) {
      if (!ganNhin) nhinGan((ganNhin = true));
    } else if (ganNhin) nhinGan((ganNhin = false));
  } // một đơn vị đất hiện ra bao nhiêu điểm ảnh: ít thì bỏ những mặt quá nhỏ
  loVien(cam, Math.abs(g - view.goc) > 0.004);
  ngua += (chung.nguaDich - ngua) * (1 - Math.exp(-dt * 2.6));
  if (Math.abs(chung.nguaDich - ngua) < 0.002) ngua = chung.nguaDich;
  {
    const k = ngua ? ease.io(clamp(ngua)) : 0,
      doc = innerHeight > innerWidth,
      F = lerp(FOV0, doc ? 44 : 38, k);
    if (Math.abs(cam.fov - F) > 0.001) {
      cam.fov = F;
      cam.updateProjectionMatrix();
    }
    /* lùi ra và mở ống kính: thấy trọn căn nhà, cả nhà đứng dưới sân, nửa trên là trời cho pháo */
    if (k) {
      const lui = doc ? 26 : 24.5,
        day =
          Math.atan(Math.tan(((doc ? 44 : 38) * Math.PI) / 360) * (chung.dang ? 0.84 : 1)) - Math.atan(6 / (lui - 5.1));
      /* mép dưới khung dừng ở bờ suối, trước chuồng bò; có dải đen thì trừ dải đen */
      cam.position.lerp(tmpT.set(SPOT.nha.x + (doc ? 1.2 : 1.9), 6, SPOT.nha.z + lui), k);
      t.lerp(tmpT.set(SPOT.nha.x + (doc ? 1.0 : 1.7), 6 + (lui + 3) * Math.tan(day), SPOT.nha.z - 3), k);
    }
  }
  cam.lookAt(t.clone());
  cam.updateMatrixWorld();
  troiDem.update(dt, smooth(0.35, 0.8, ngua), cam);
  scene.fog.near = Math.max(50, d + 9);
  scene.fog.far = scene.fog.near + 75; // sương bám theo khoảng cách máy quay, màn hình dọc không bị nhạt
  U.uInk.value = clamp(
    (0.66 * 2 * d * Math.tan(0.2094)) / (innerHeight * Math.min(gl.getPixelRatio(), 2)),
    0.005,
    0.03,
  ); // viền mảnh, chừng gần một điểm ảnh, để đồ vật và nhân vật cùng một nét
}
const FOV0 = cam.fov,
  tmpT = new THREE.Vector3();
export let ngua = 0;
chung.nguaDich = 0; // máy quay ngẩng lên trời, dùng cho pháo hoa
/** Máy quay cho cảnh kể chuyện: lướt từ chỗ đang đứng tới (x, y, z) rồi giữ ở đó tới khi có lệnh khác. */
export const quay = (x, y, z, d, doc) => {
  const m = innerHeight > innerWidth,
    o = m && doc,
    f = view.film;
  view.film = {
    at: new THREE.Vector3(o?.x ?? x, o?.y ?? y, o?.z ?? z),
    d: o?.d ?? d,
    gan: m ? 1.18 : 0.92,
    dur: 1e9,
    t: 0,
    tu: f?.now ?? { t: view.t.clone().add(view.pan), d: view.d / view.zoom },
  };
};
/** Đưa máy quay lướt về một chỗ đứng mà không khoá tay người chơi: chạm hay lăn chuột là thôi ngay. */
export let lan = null;
export const luotVe = (x, z, zoom) => {
  if (view.film || chung.calm) {
    lan = null;
    view.pan.set(x, 0, z);
    view.zoom = zoom;
    khepNhin();
    return;
  }
  lan = { t: 0, tu: [view.pan.x, view.pan.z, view.zoom], toi: [x, z, zoom] };
};
export function luot(dt) {
  if (!lan) return;
  if (view.film || chung.dang || chung.pho?.o) {
    lan = null;
    return;
  }
  lan.t += dt;
  const k = ease.io(clamp(lan.t / 0.5)),
    [x, z, m] = lan.tu.map((a, i) => (k >= 1 ? lan.toi[i] : lerp(a, lan.toi[i], k)));
  view.pan.set(x, 0, z);
  view.zoom = m;
  if (k >= 1) {
    lan = null;
    khepNhin();
  }
}
for (const e of ['pointerdown', 'wheel'])
  canvas.addEventListener(
    e,
    () => {
      lan = null;
    },
    { passive: true, capture: true },
  );
export const thaMay = () => {
  const f = view.film;
  if (f?.tu) {
    f.dur = f.t + 0.9;
  }
};
export const film = (at, d, dur) => {
  view.film = { at, d, dur, t: 0 };
};
export const toScreen = (x, y, z) => {
  v.set(x, y, z).project(cam);
  return [((v.x + 1) / 2) * innerWidth, ((1 - v.y) / 2) * innerHeight];
};
export const ray = new THREE.Raycaster(),
  plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0),
  hit = new THREE.Vector3();
export function ground(px, py, y = 0) {
  ray.setFromCamera({ x: (px / innerWidth) * 2 - 1, y: 1 - (py / innerHeight) * 2 }, cam);
  plane.constant = -y;
  return ray.ray.intersectPlane(plane, hit) ? [hit.x, hit.z] : [99, 99];
}
/* cho các phần nạp trước gọi tới */
Object.assign(goi, { view, toScreen });
