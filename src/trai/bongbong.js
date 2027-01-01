// Bong bóng nhắc việc: xếp chỗ, né nhau, nép mép màn hình
import * as R from '../rules.js';
import { clamp } from '../kit.js';
import { groundY } from '../dat.js';
import { SIZE as CO_LUONG } from '../crops.js';
import { chung, goi } from './chung.js';
import { $, S } from './trangthai.js';
import { canvas, field, folk, viecDat } from './canh.js';
import { view, toScreen, ground } from './mayquay.js';
import { khoi } from './giaodien.js';

/* bong bóng chỉ hiện ở chỗ đang có việc */
const pins = {};
/** Ghim đi theo người. Người đi ngang ruộng thì ghim không được nằm trên luống. */
const PIN_NGUOI = /^(Trò|Hội mùa|Chuyện nhà|Bác Hagrid mở|Cày thêm)/;
let neLuong = false,
  luongO = [],
  boCham = false; // neLuong: ghim đang xếp phải tránh hẳn mặt luống. luongO: bốn góc từng luống trên màn hình. boCham: cú chạm này đã trao cho ruộng hoặc thần lùn, ghim không nhận
/* Quét bắt đầu ngay trên bong bóng thì vẫn là quét ruộng hay kéo bản đồ. Chỉ chạm gọn mới là bấm bong bóng. */
{
  let q = null;
  const trao = () => {
    const [pointerId, clientX, clientY, pointerType, button] = q;
    q = null;
    canvas.dispatchEvent(
      new PointerEvent('pointerdown', {
        pointerId,
        clientX,
        clientY,
        pointerType,
        button,
        isPrimary: true,
        bubbles: true,
      }),
    );
  };
  addEventListener(
    'pointerdown',
    (e) => {
      if (!e.isTrusted) return;
      if (q && e.pointerId !== q[0]) trao();
      boCham = false;
      if (!e.target.closest?.('#pins')) return;
      q = [e.pointerId, e.clientX, e.clientY, e.pointerType, e.button];
      boCham =
        !chung.khach &&
        (goi.trungLun(e.clientX, e.clientY, 4) ||
          (PIN_NGUOI.test(e.target.closest('.pin')?.getAttribute('aria-label') ?? '') &&
            field.at(...ground(e.clientX, e.clientY, 0.15)) >= 0));
      if (boCham || goi.touch.size || e.button === 2) trao();
    },
    true,
  );
  for (const k of ['pointerup', 'pointercancel'])
    addEventListener(k, () => {
      q = null;
    });
  addEventListener('pointermove', (e) => {
    if (q && e.pointerId === q[0] && Math.hypot(e.clientX - q[1], e.clientY - q[2]) >= 10) trao();
  });
}
chung.theT = 0;
let soMep = 0;
let mepMoi = 0; // số bong bóng nép mép trong khung hình này, và trong đó bao nhiêu là lời mời
export const O_LUONG = [-0.95, 0, 0.95].flatMap((a) => [-0.95, 0, 0.95].map((b) => [a, b])); // chín điểm trong một luống, để bong bóng né cả mặt luống chứ không chỉ né tâm
chung.viecO = []; // tâm chuồng gà, bò, lò, vạc và mặt các luống trên màn hình: bong bóng mời chơi và kể chuyện phải né, để không che chỗ làm việc
const matNguoi = []; // khuôn mặt mọi người trên màn hình: [giữa, đỉnh đầu, nửa bề ngang, chiều cao]. Bong bóng không được đè lên mặt ai
export function doMat() {
  matNguoi.length = 0;
  for (const p of folk.all)
    if (p.on && p.s.visible) {
      const [x, y] = toScreen(...folk.dau(p.ten));
      if (x < -40 || x > innerWidth + 40 || y < -40 || y > innerHeight + 40) continue;
      const [, c] = toScreen(p.x, groundY(p.x, p.z), p.z),
        h = Math.abs(c - y) * folk.mat(p.ten);
      matNguoi.push([x, y, h * 0.52, h]);
    }
}
export const cho2 = []; // chỗ các bong bóng đã chiếm trong khung hình này: [tâm x, tâm y, nửa ngang, nửa cao]
const THU_DAY = [0, 6, -6, 11, -11, 17, -17, 22, -22]
  .flatMap((dx) => [0, -6, -12, -18, -24, -30].map((dy) => [dx, dy]))
  .sort((a, b) => a[0] * a[0] + a[1] * a[1] - b[0] * b[0] - b[1] * b[1]);
const THU_NHO = [0, 4, -4, 9, -9, 14, -14];
/** Dấu đứng ở luống i có nhìn thấy trọn không: trong khung hình và không bị nút nào che. */
export const dauTrong = (i) => {
  const f = field.plots[i],
    [a, b] = toScreen(f.x, 1.15, f.z - 0.15);
  return (
    a > 26 &&
    a < innerWidth - 26 &&
    b > 60 &&
    b < innerHeight - 26 &&
    !khoi.some((r) => a + 24 > r.left && a - 24 < r.right && b + 24 > r.top && b - 24 < r.bottom)
  );
};
chung.taoKy = '';
/** Cây táo chín để chỉ cho người chơi: ưu tiên cây đang nằm trong khung hình. */
export function cayGan() {
  let best = null,
    bd = 1e9;
  for (const o of S.do)
    if (R.cayChin(S, o)) {
      const [cx, cz] = R.center(R.ITEMS.cay, o),
        [x, y] = toScreen(cx, 2.5, cz),
        ngoai = Math.max(0, 40 - x, x - innerWidth + 40, 230 - y, y - innerHeight + 210),
        d = ngoai * 9 + Math.hypot(x - innerWidth / 2, y - innerHeight / 2) * 0.1;
      if (d < bd) {
        bd = d;
        best = o;
      }
    }
  return best;
}
const trongMan = (a, b, d) =>
  d === 'nho'
    ? a >= 22 && a <= innerWidth - 22 && b >= 45 && b <= innerHeight - 8
    : d === 'ngoai'
      ? a >= 40 && a <= innerWidth - 40 && b >= 74 && b <= innerHeight - 20
      : a >= 32 && a <= innerWidth - 32 && b >= 64 && b <= innerHeight - 10;
const deGiao = (a, b, d) =>
  d === 'nho'
    ? khoi.some((r) => a + 22 > r.left && a - 22 < r.right && b + 2 > r.top && b - 45 < r.bottom)
    : khoi.some((r) => a + 29 > r.left && a - 29 < r.right && b + 3 > r.top && b - 61 < r.bottom);
export const deViec = (a, b, d) =>
  d === 'nho'
    ? chung.viecO.some(([m, n]) => Math.abs(m - a) < 26 && n > b - 49 && n < b + 4)
    : chung.viecO.some(([m, n]) => Math.abs(m - a) < 34 && n > b - 66 && n < b + 6);
/** Ghim cỡ d đặt ở (a, b) có đè lên mặt luống nào không. */
export function deLuong(a, b, d) {
  const w = d === 'nho' ? 19 : 29,
    l = a - w,
    r = a + w,
    t = b - (d === 'nho' ? 41 : 61),
    u = b - (d === 'nho' ? 1 : 0),
    G = [
      [l, t],
      [r, t],
      [r, u],
      [l, u],
    ];
  return luongO.some(
    (q) =>
      !(
        q.every((o) => o[0] < l) ||
        q.every((o) => o[0] > r) ||
        q.every((o) => o[1] < t) ||
        q.every((o) => o[1] > u) ||
        q.some((o, i) => {
          const [m, n] = q[(i + 1) % 4],
            ben = (x, y) => (m - o[0]) * (y - o[1]) - (n - o[1]) * (x - o[0]),
            k = Math.sign(ben(...q[(i + 2) % 4]));
          return G.every((g) => ben(...g) * k < 0);
        })
      ),
  );
}
export function sach(a, b, d) {
  if (!trongMan(a, b, d) || deGiao(a, b, d) || (neLuong && deLuong(a, b, d))) return false;
  const nho = d === 'nho',
    cy = nho ? b - 20.5 : b - 30.5,
    rw = nho ? 19 : d === 'ngoai' ? 33 : 29,
    rh = nho ? 21 : d === 'ngoai' ? 31.5 : 30.5;
  if (cho2.some(([mx, my, mw, mh]) => Math.abs(mx - a) < mw + rw && Math.abs(my - cy) < mh + rh)) return false;
  return nho
    ? !matNguoi.some(([m, n, w, h]) => Math.abs(m - a) < 17 + w && n + h > b - 40 && n + 5 < b - 6)
    : !matNguoi.some(([m, n, w, h]) => Math.abs(m - a) < 28 + w && n + h > b - 60 && n + 5 < b - 8);
}
function timDay(gx, gy, kViec, e) {
  if (
    !e.hidden &&
    e.dang === 'day' &&
    Math.abs(e.dx) <= 22 &&
    e.dy <= 0 &&
    e.dy >= -30 &&
    sach(gx + e.dx, gy + e.dy, 'day') &&
    (!kViec || !deViec(gx + e.dx, gy + e.dy, 'day'))
  )
    return [gx + e.dx, gy + e.dy, e.dx, e.dy];
  for (let i = 0; i < THU_DAY.length; i++) {
    const [dx, dy] = THU_DAY[i],
      X = gx + dx,
      Y = gy + dy;
    if (sach(X, Y, 'day') && (!kViec || !deViec(X, Y, 'day'))) return [X, Y, dx, dy];
  }
  return null;
}
function timNho(gx, gy, kViec, e) {
  if (
    !e.hidden &&
    e.dang === 'nho' &&
    Math.abs(e.dx) <= 14 &&
    e.dy === 0 &&
    sach(gx + e.dx, gy, 'nho') &&
    (!kViec || !deViec(gx + e.dx, gy, 'nho'))
  )
    return [gx + e.dx, gy, e.dx, 0];
  for (let i = 0; i < THU_NHO.length; i++) {
    const dx = THU_NHO[i],
      X = gx + dx;
    if (sach(X, gy, 'nho') && (!kViec || !deViec(X, gy, 'nho'))) return [X, gy, dx, 0];
  }
  return null;
}
/** Tìm chỗ nép mép (hoặc ngay rìa khối giao diện đang đè lên chủ) cho bong bóng hạng 0. */
function choMep(x0, y0, mep, e, moi) {
  const tx = mep ? clamp(x0, 44, innerWidth - 44) : x0,
    ty = mep ? clamp(y0, 92, innerHeight - 52) : y0;
  for (let lan = 0; lan < (moi ? 1 : 2); lan++) {
    // lời mời không có chỗ trống thì thôi, không che chỗ làm việc
    if (
      !e.hidden &&
      e.dang === 'ngoai' &&
      Math.hypot(e.dx, e.dy) <= (mep ? 300 : 330) &&
      sach(tx + e.dx, ty + e.dy, 'ngoai') &&
      (lan || !deViec(tx + e.dx, ty + e.dy, 'ngoai'))
    )
      return [tx + e.dx, ty + e.dy, e.dx, e.dy];
    if (mep) {
      const doc = tx <= 46 || tx >= innerWidth - 46;
      for (let r = 0; r <= 300; r += 9)
        for (let s = 0; s < (r ? 2 : 1); s++) {
          const d = s ? -r : r,
            X = doc ? tx : tx + d,
            Y = doc ? ty + d : ty;
          if (Y >= 90 && Y <= innerHeight - 48 && sach(X, Y, 'ngoai') && (lan || !deViec(X, Y, 'ngoai')))
            return [X, Y, X - tx, Y - ty];
        }
    }
    for (let r = 12; r <= 330; r += 14)
      for (let i = 0; i < 16; i++) {
        const a = Math.ceil(i / 2) * (i % 2 ? 1 : -1) * (6.2832 / 16) - 1.5708,
          X = tx + Math.cos(a) * r,
          Y = ty + Math.sin(a) * r;
        if (sach(X, Y, 'ngoai') && (lan || !deViec(X, Y, 'ngoai'))) return [X, Y, X - tx, Y - ty];
      }
  }
  return null;
}
/**
 * Mũi tên của bong bóng nép mép: góc chỉ về chủ, --k là khoảng từ tâm ra tới viền bo góc theo góc đó, để mũi tên luôn
 * mọc ra từ bong bóng.
 */
function muiTen(e, dx, dy) {
  if (!e.rong && !e.classList.contains('nho') && e.offsetWidth >= 56) e.rong = e.offsetWidth;
  const g = Math.atan2(dy, dx),
    c = Math.abs(Math.cos(g)),
    s = Math.abs(Math.sin(g)),
    w = (e.rong || 56) / 2,
    h = 26,
    r = 18;
  let k = Math.min(w / (c || 1e-6), h / (s || 1e-6));
  if (k * c > w - r && k * s > h - r) {
    const m = c * (w - r) + s * (h - r);
    k = m + Math.sqrt(Math.max(0, m * m - (w - r) ** 2 - (h - r) ** 2 + r * r));
  }
  e.style.setProperty('--h', `${g.toFixed(2)}rad`);
  e.style.setProperty('--k', `${k.toFixed(1)}px`);
}
/**
 * Mỗi khung hình các nơi gọi pin() để xin hiện bong bóng; xongPin() chọn ra mấy cái đáng làm nhất. Tin quan trọng (thư,
 * giống mới, cân xong) đứng đầu, rồi tới thứ nhặt được ngay và đơn giao được, lời mời đứng sau.
 */
export const xinPin = [];
export let pinCho = [];
/* việc đang chờ mà chưa có chỗ hiện bong bóng: nằm ở thẻ Hôm nay của Sổ trại */
const hangPin = (n) =>
    /^(Thư|Giống|Bác Hagrid|Quán Ba)/.test(n)
      ? -1
      : /^Kim/.test(n)
        ? -0.9 /* việc của truyện */
        : /^Chuyện ở nhà/.test(n)
          ? -0.8 /* cả trò chỉ có ba lần */
          : /^Cày/.test(n)
            ? 1.2 /* nằm đó tới khi bấm, nên đứng sau việc thu hoạch và việc có hẹn */
            : /^(Lấy|Nhặt|Hái|Xén|Đơn chờ|Thả cá|Quét bụi|Xua dê)/.test(n)
              ? 0
              : /^Chuyện/.test(n)
                ? 0.5 /* chuyện trong ngày đứng trước mọi lời mời */
                : /^Làng/.test(n)
                  ? -0.5 /* mỗi tuần một lần, xem rồi thì thôi */
                  : /^(Hội|Có bạn|Xe hàng|Trận)/.test(n)
                    ? 1
                    : 2,
  NHIEU_PIN = 3,
  nhieuMep = () => (innerWidth < 760 || innerHeight < 500 ? 2 : 3),
  dungYen = (n) => /^(Xe hàng|Trận|Mở|Sửa|Bới|Vòng)/.test(n) /* lời mời của đồ vật, không phải của người đang đi lại */,
  hetMep = (h) =>
    soMep >= nhieuMep() || (h > 0 && mepMoi > (h <= 1 ? 1 : 0)); /* việc mỗi tuần một lần thì hai cái cùng nép được */ // thư, giống mới, bác Hagrid không bao giờ bị giấu; lời mời của người ở ngoài khung thì mỗi lúc chỉ một cái, khi mép còn trống
export function pin(name, on, ...a) {
  xinPin.push([
    name,
    !!on && !chung.khach && !chung.pho?.o && !viecDat.dangHat,
    ...a,
  ]); /* nấm đang hát thì bong bóng lui hết, kẻo che mất cây phải chạm */
}
/**
 * Chọn những bong bóng được hiện. Lời mời của truyện nằm lại tới khi được bấm, nên khi có việc đang đợi thì chúng chỉ
 * được hai chỗ, chỗ còn lại để lấy bánh, lấy sữa.
 */
export function chonPin(L) {
  const xep = L.map((p, i) => [hangPin(p[0]) * 100 + i, p]).sort((a, b) => a[0] - b[0]),
    moi = xep.filter((p) => p[0] < 0),
    viec = xep.filter((p) => p[0] >= 0);
  return [...moi.slice(0, viec.length ? NHIEU_PIN - 1 : NHIEU_PIN), ...viec].slice(0, NHIEU_PIN).map((p) => p[1]);
}
export function xongPin() {
  {
    const n = CO_LUONG / 2;
    luongO = field.plots
      .slice(0, S.plots.length)
      .map((f) =>
        [
          [-n, -n],
          [n, -n],
          [n, n],
          [-n, n],
        ].map(([a, b]) => toScreen(f.x + a, 0.15, f.z + b)),
      )
      .filter((q) => q.some(([x, y]) => x > -60 && y > -60 && x < innerWidth + 60 && y < innerHeight + 90));
  }
  soMep = mepMoi = 0;
  const co = chonPin(xinPin.filter((p) => p[1]));
  for (const p of co) vePin(p[0], true, p[2], p[3], p[4]);
  for (const p of xinPin) if (!co.includes(p)) vePin(p[0], false, p[2], p[3], p[4]);
  pinCho = xinPin.filter((p) => p[1] && !co.includes(p));
  xinPin.length = 0;
}
/** Ẩn hay hiện, chỉ đụng vào trang khi thật sự đổi: những chỗ này chạy mỗi khung hình. */
export const an = (e, v) => {
  if (e.hidden !== v) e.hidden = v;
};
function vePin(name, on, pos, html, act) {
  let e = pins[name];
  if (!e) {
    e = pins[name] = document.createElement('button');
    e.className = 'pin';
    e.hidden = true;
    e.setAttribute('aria-label', name);
    e.o = [0, 0, 0, 0];
    e.dang = '';
    e.doiT = -9;
    e.dx = 0;
    e.dy = 0;
    $('#pins').append(e);
  }
  const show = on && !view.film && !chung.dang && !goi.mayAnh.on && !goi.xay.on && !$('#sheet').open;
  if (!show) {
    an(e, true);
    return;
  }
  const [x0, y0] = toScreen(...pos),
    hang = hangPin(name),
    giu = !e.hidden && chung.clock - e.doiT < 0.6,
    dem = giu && e.dang === 'ngoai' ? 18 : 0;
  const ngoaiMan = x0 < 6 + dem || x0 > innerWidth - 6 - dem || y0 < 62 + dem || y0 > innerHeight - 24 - dem;
  let dangMoi = '',
    chon = null;
  neLuong = PIN_NGUOI.test(name);
  let datRa = false;
  if (neLuong) {
    // người đang đi ngang ruộng thì ghim tạm ẩn; đứng hẳn lại sát ruộng thì ghim dạt ra ngoài khung ruộng
    if (
      !e.p0 ||
      Math.hypot(pos[0] - e.p0[0], pos[2] - e.p0[2]) > 0.15 /* đứng nghiêng ngó thì đầu cũng xê dịch chút ít */
    ) {
      e.diT = chung.clock;
      e.p0 = pos;
    }
    const tren = !ngoaiMan && deLuong(x0, y0, 'nho');
    if (tren) e.luongT = chung.clock;
    if (chung.clock - e.diT < 0.5 && chung.clock - (e.luongT ?? -9) < 0.4) {
      an(e, true);
      return;
    }
    datRa = tren && !mepMoi;
  }
  if (ngoaiMan) {
    if (e.hidden && !(e.xinT > chung.clock - 0.5)) e.choT = chung.clock;
    e.xinT = chung.clock;
    const tinh = dungYen(name);
    if (hetMep(hang) || (hang > 0 && !tinh && x0 > 0 && x0 < innerWidth && y0 > -20 && y0 < innerHeight)) {
      an(e, true);
      return;
    } // đầu chạm mép mà thân còn trong khung: bong bóng nép mép sẽ che đúng mặt người đó
    chon = choMep(
      x0,
      y0,
      true,
      e,
      hang > 0 && !(tinh && hang <= 1 && chung.clock - e.choT > 3),
    ) /* xe hàng, trận đấu: đợi ba giây mà mép vẫn kín thì được đứng sát chỗ làm việc */;
    if (!chon) {
      an(e, true);
      return;
    }
    dangMoi = 'ngoai';
    soMep++;
    mepMoi += hang > 0;
  } else {
    for (let kViec = 1; kViec >= 0 && !chon; kViec--) {
      if (giu && e.dang === 'nho') {
        chon = timNho(x0, y0, kViec, e);
        if (chon) dangMoi = 'nho';
      }
      if (!chon) {
        chon = kViec || hang <= 0 ? timDay(x0, y0, kViec, e) : null;
        /* lời mời của người đứng sát luống: chỉ dùng cỡ nhỏ ngay trên đầu họ */
        if (chon) dangMoi = 'day';
        else {
          chon = timNho(x0, y0, kViec, e);
          if (chon) dangMoi = 'nho';
        }
      }
    }
    if (!chon) {
      const duoiGiao = !THU_NHO.some((dx) => trongMan(x0 + dx, y0, 'nho') && !deGiao(x0 + dx, y0, 'nho'));
      if ((!datRa && (!duoiGiao || hang > 0)) || hetMep(hang)) {
        an(e, true);
        return;
      } // lời mời của người đang nằm sau thanh giao diện thì đợi họ hiện ra
      chon = choMep(x0, y0, false, e, datRa);
      if (!chon) {
        an(e, true);
        return;
      }
      dangMoi = 'ngoai';
      soMep++;
      mepMoi += hang > 0;
    }
  }
  const [x, y, dx, dy] = chon,
    o = e.o,
    lat = e.classList,
    vuaHien = e.hidden;
  o[0] = x;
  o[1] = dangMoi === 'nho' ? y - 20.5 : y - 30.5;
  o[2] = dangMoi === 'nho' ? 19 : dangMoi === 'ngoai' ? 33 : 29;
  o[3] = dangMoi === 'nho' ? 21 : dangMoi === 'ngoai' ? 31.5 : 30.5;
  cho2.push(o);
  e.dx = dx;
  e.dy = dy;
  if (e.h !== html) {
    e.innerHTML = e.h = html;
    e.rong = 0;
  }
  e.onclick = (v) => {
    if (!boCham || !v.detail) act();
  };
  lat.toggle('nho', dangMoi === 'nho');
  lat.toggle('ngoai', dangMoi === 'ngoai');
  if (vuaHien || e.dang !== dangMoi) {
    e.dang = dangMoi;
    e.doiT = chung.clock;
  }
  e.style.translate = `${x}px ${y}px`; // dùng translate, không dùng transform: lúc nảy to nhỏ thì chỗ đứng không bị kéo theo
  if (vuaHien) {
    e.hidden = false;
    e.animate([{ scale: '.3' }, { scale: '1.12' }, { scale: '1' }], 260);
  }
  if (dangMoi === 'ngoai') muiTen(e, x0 - x, y0 - y + 34);
  else if (dangMoi === 'day') {
    if (!e.rong && e.offsetWidth >= 56) e.rong = e.offsetWidth;
    const w = Math.max(0, (e.rong || 56) / 2 - 18);
    e.style.setProperty('--lech', `${clamp(x0 - x, -w, w).toFixed(1)}px`);
  }
}
export const sheet = $('#sheet');
/* cho các phần nạp trước gọi tới */
Object.assign(goi, { sheet });
