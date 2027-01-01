// Ngón tay và chuột: quét, kéo, phóng, xoay
import * as R from '../rules.js';
import { clamp } from '../kit.js';
import { dich } from '../world.js';
import { chung, goi } from './chung.js';
import { $, S } from './trangthai.js';
import { canvas, cam, field, vatNho, tuyet, snd, nhaCua } from './canh.js';
import { PITCH, view, GOC_MAX, RIGHT, FWD, khepNhin, zMax, fit, lan, luotVe, toScreen, ground } from './mayquay.js';
import { hint } from './giaodien.js';
import { openOrder } from './bangdon.js';
import { openSeasons } from './banghoi.js';
import { give } from './giaoviec.js';
import { dua } from './goimua.js';
import { xay } from './xay.js';
import { act, luongRia, begin, trungDau, giaiDau, stroke, quetDong, gatXong, nhacTay } from './ruong.js';
import { tapThing } from './cham.js';
import { mayAnh } from './chupanh.js';
import { diTruyen } from './damcuoi.js';
import { tapKhach, dauKhach, tapDau } from './thambanbe.js';
import { tapGnome } from './chamvat.js';

/* ---------- ngón tay ---------- */
export const touch = new Map();
chung.mode = null;
let start = null;
let pinch = 0;
let van = 0;
let vanDau = 0;
/** Xoay quanh trại. Hai ngón vặn, chuột phải kéo ngang, hoặc phím Q và E; nút la bàn trả về hướng cũ. */
export const xoayNhin = (d) => {
    if (chung.pho?.o) return;
    view.gocDich = clamp(view.gocDich + d, -GOC_MAX, GOC_MAX);
    khepNhin(true);
  },
  gocTay = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]),
  LB = $('#laBan');
LB.onclick = () => {
  snd.pop();
  view.gocDich = 0;
  khepNhin(true);
  luotVe(0, 0, Math.min(view.zoom, 1.3));
};
/** La bàn: hiện khi đã xoay hoặc đã kéo xa giữa trại, bấm vào là thẳng góc và về giữa trại. */
export function veLaBan() {
  const xa =
      !chung.pho?.o && !mayAnh.on && !xay.on && Math.hypot(lan?.toi[0] ?? view.pan.x, lan?.toi[1] ?? view.pan.z) > 5,
    on = (Math.abs(view.gocDich) > 0.05 || xa) && !view.film && !chung.dang && !dua.on;
  if (LB.hidden === on) LB.hidden = !on;
  if (on) LB.firstElementChild.style.rotate = `${(view.goc * 57.3).toFixed(1)}deg`;
}
canvas.addEventListener('contextmenu', (e) => e.preventDefault());
/** Nhà đã dời tới trước ruộng thì lúc cần (đang xây, tay hay chuột ở chỗ khuất) nhìn xuyên qua được. */
let re = null;
canvas.addEventListener('pointermove', (e) => {
  re = e.pointerType === 'mouse' && !touch.size ? [e.clientX, e.clientY] : null;
});
canvas.addEventListener('pointerleave', () => {
  re = null;
});
export function canXuyen() {
  if ((!dich.nha[0] && !dich.nha[1]) || chung.dang || view.film) return false;
  if (xay.on) {
    const c = xay.cam;
    return c?.k !== 'hangsoc' && (xay.xuyen || (!!c && nhaCua.che(c.x, c.z)));
  }
  if (chung.mode === 'act') return nhaCua.che(act.x, act.z);
  if (chung.chonO >= 0 && field.plots[chung.chonO])
    return nhaCua.che(field.plots[chung.chonO].x, field.plots[chung.chonO].z);
  if (!re) return false;
  const [x, z] = ground(...re, 0.15);
  return field.at(x, z) >= 0 && nhaCua.che(x, z);
}
canvas.addEventListener('pointerdown', (e) => {
  snd.start();
  try {
    canvas.setPointerCapture(e.pointerId);
  } catch {
    /* bỏ qua */
  }
  touch.set(e.pointerId, [e.clientX, e.clientY]);
  if (touch.size === 2) {
    const [a, b] = [...touch.values()];
    pinch = Math.hypot(a[0] - b[0], a[1] - b[1]);
    van = gocTay(a, b);
    vanDau = 0;
    if (act.cho >= 0) gatXong(act.cho);
    chung.mode = 'pinch';
    act.kind = null;
    if (xay.on) xay.thoiKeo();
    return;
  }
  if (e.button === 2) {
    chung.mode = chung.dang || view.film || chung.pho?.o ? null : 'xoay';
    start = null;
    return;
  }
  if (mayAnh.on) {
    mayAnh.nhamT = 0;
    start = null;
    chung.mode = 'pan';
    return;
  }
  if (chung.dang) return;
  if (view.film) {
    if (!chung.khach && tapGnome(e.clientX, e.clientY)) {
      chung.mode = null;
      return;
    }
    /* máy quay còn đang lướt tới thần lùn mà chạm trúng thì vẫn tính */
    view.film.t = Math.max(view.film.t, view.film.dur - 0.9);
    return;
  }
  if (chung.pho?.o) {
    start = [e.clientX, e.clientY];
    chung.mode = 'pan';
    return;
  }
  if (xay.on) {
    start = [e.clientX, e.clientY];
    chung.mode = xay.cham(e.clientX, e.clientY) ? 'keo' : 'pan';
    return;
  }
  start = [e.clientX, e.clientY];
  act.xa = 0;
  act.dau = null;
  if (!chung.khach && tapGnome(e.clientX, e.clientY)) {
    chung.mode = null;
    return;
  }
  if (!chung.khach)
    act.dau = dauKhach.bam(e.clientX, e.clientY, toScreen, 30 * Math.max(1, view.zoom))
      ? ['khach']
      : trungDau(e.clientX, e.clientY);
  /* biểu tượng và bình tưới của khách chỉ nhận chạm đơn, quét qua thì vẫn là làm ruộng */
  let [x, z] = ground(e.clientX, e.clientY, 0.15),
    i = field.at(x, z);
  {
    const o = act.dau && act.dau[0] !== 'khach' ? act.dau[1] : i;
    if (
      chung.dauCu &&
      chung.dauCu[0] === o &&
      chung.dauCu[1] === chung.seed &&
      performance.now() - chung.dauCu[2] < 8000
    ) {
      if (act.dau && act.dau[0] !== 'khach') {
        act.dau = null;
        if (i !== o) {
          i = o;
          ({ x, z } = field.plots[o]);
        } /* biểu tượng nổi cao hơn mặt đất: gieo đúng luống của nó */
      }
    }
    chung.dauCu = null;
  }
  vatNho.duoi(x, z);
  const r = i < 0 ? luongRia(x, z) : -1;
  if (i >= 0) {
    chung.mode = 'act';
    begin(i, x, z);
  } else if (!chung.khach && tuyet.cham(x, z) >= 0) {
    chung.mode = 'tuyet';
    act.x = x;
    act.z = z;
    snd.start();
    quetDong(x, z, 0.52);
  } else if (r >= 0) {
    chung.mode = 'act';
    begin(r, x, z);
    act.ria = true;
  } else chung.mode = 'pan';
});
canvas.addEventListener('pointermove', (e) => {
  const o = touch.get(e.pointerId);
  if (!o) return;
  const p = [e.clientX, e.clientY];
  touch.set(e.pointerId, p);
  if (start) act.xa = Math.max(act.xa, Math.hypot(p[0] - start[0], p[1] - start[1]));
  const unit = (((2 * view.d) / view.zoom) * Math.tan((cam.fov * Math.PI) / 360)) / innerHeight;
  if (chung.mode === 'pinch' && touch.size === 2) {
    const [a, b] = [...touch.values()],
      d = Math.hypot(a[0] - b[0], a[1] - b[1]);
    view.zoom = clamp(view.zoom * (d / pinch), 0.72, zMax());
    pinch = d;
    pan((p[0] - o[0]) * 0.5, (p[1] - o[1]) * 0.5, unit);
    const g = gocTay(a, b),
      q = Math.atan2(Math.sin(g - van), Math.cos(g - van));
    van = g;
    vanDau += q;
    if (Math.abs(vanDau) > 0.14) xoayNhin(q); /* vặn rõ tay mới xoay, chụm để phóng thì đứng yên */
  } else if (chung.mode === 'xoay') xoayNhin(-(p[0] - o[0]) * 0.0045);
  else if (chung.mode === 'keo') xay.toi(p[0], p[1]);
  else if (chung.mode === 'pan') pan(p[0] - o[0], p[1] - o[1], unit);
  else if (chung.mode === 'tuyet') {
    const L = e.getCoalescedEvents?.();
    /* máy chậm gộp nhiều lần kéo vào một khung, phải tính đủ từng lần */
    for (const q of L?.length ? L : [e]) {
      const [x, z] = ground(q.clientX, q.clientY, 0.15),
        d = Math.hypot(x - act.x, z - act.z);
      if (d <= 0.02) continue;
      act.x = x;
      act.z = z;
      quetDong(x, z, Math.min(0.5, d));
    }
  } else if (chung.mode === 'act' && act.kind && act.dau && act.xa < 10); // tay còn đứng trên biểu tượng
  else if (chung.mode === 'act' && act.kind) {
    act.dau = null;
    const L = e.getCoalescedEvents?.();
    for (const q of L?.length ? L : [e]) {
      const [x, z] = ground(q.clientX, q.clientY, 0.15);
      act.move = Math.min(1, act.move + Math.hypot(x - act.x, z - act.z));
      stroke(act.x, act.z, x, z);
      act.x = x;
      act.z = z;
      if (act.ria && field.at(x, z) >= 0) {
        act.ria = false;
        goi.tatDay();
      }
    }
    if (act.ria && start && Math.hypot(p[0] - start[0], p[1] - start[1]) > 34) {
      chung.mode = 'pan';
      act.kind = null;
      act.ria = false;
      start = null;
    } /* kéo mãi không vào luống thì là đang kéo trại */
  }
});
function pan(dx, dy, u) {
  view.pan.addScaledVector(RIGHT, -dx * u).addScaledVector(FWD, (dy * u) / Math.sin(PITCH));
  khepNhin();
}
const end = (e) => {
  if (!touch.delete(e.pointerId)) return;
  if (act.dau && act.xa < 10 && (chung.mode === 'act' || chung.mode === 'pan' || chung.mode === 'tuyet')) {
    if (act.dau[0] === 'khach') tapDau(e.clientX, e.clientY);
    else giaiDau(act.dau);
    act.dau = null;
    act.kind = null;
    if (!touch.size) chung.mode = null;
    return;
  }
  act.dau = null;
  if (chung.mode === 'act' && act.kind) {
    if (act.xa > 10) chung.quetLuc = performance.now();
    else if (!act.ria) goi.moNho(field.at(act.x, act.z));
  }
  if (
    (chung.mode === 'pan' || (chung.mode === 'act' && act.ria)) &&
    start &&
    Math.hypot(e.clientX - start[0], e.clientY - start[1]) < 9
  ) {
    if (chung.pho?.o) {
      if (!chung.dang) chung.pho.cham(e.clientX, e.clientY);
    } else if (xay.on) xay.bam(e.clientX, e.clientY);
    else if (chung.khach) tapKhach(e.clientX, e.clientY);
    else if (!chung.dang) tapThing(e.clientX, e.clientY);
  }
  if (chung.mode === 'keo') xay.tha();
  if (chung.mode === 'act' && act.kind && !act.ria)
    nhacTay(!!start && Math.hypot(e.clientX - start[0], e.clientY - start[1]) < 12);
  if (chung.mode === 'act' && act.tuoiKho && act.xa <= 10) goi.nhacKho();
  if (!touch.size) {
    chung.mode = null;
    act.kind = null;
  }
};
canvas.addEventListener('pointerup', end);
canvas.addEventListener('pointercancel', (e) => {
  touch.delete(e.pointerId);
  act.dau = null;
  if (act.cho >= 0) gatXong(act.cho);
  chung.mode = null;
  act.kind = null;
  if (xay.on) xay.thoiKeo();
});
canvas.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault();
    view.zoom = clamp(view.zoom * Math.exp(-e.deltaY * 0.0012), 0.72, zMax());
    khepNhin();
  },
  { passive: false },
);
for (const k of ['touchstart', 'touchmove']) canvas.addEventListener(k, (e) => e.preventDefault(), { passive: false }); // Safari trong khung nhúng hay giành thao tác vuốt để cuộn trang
addEventListener('resize', () => fit());
if (window.ResizeObserver) new ResizeObserver(() => fit()).observe(document.documentElement);

/** Vừa cầm hạt c mà luống trống đang nghèo màu, hoặc vụ trước đã trồng đúng giống này: nói ngay, trước khi gieo. */
const truocGieo = (c) => {
  if (chung.guide <= 2) return '';
  const T = S.plots.filter((p) => !p.crop),
    y = T.filter((p) => R.datYeu(p, c)).length,
    l = T.filter((p) => R.lapGiong(p, c)).length,
    ten = R.CROPS[c].vi.toLowerCase();
  return y
    ? `${y > 1 ? `${y} luống trống` : 'Luống trống'} đang nghèo đất, gieo ${ten} thì được ít. ${S.bag.phan ? 'Bón phân trước, hoặc trồng đậu.' : 'Trồng đậu trước cho đất tốt lại.'}`
    : l && l === T.length
      ? `Vụ trước đã trồng ${ten}, trồng lại thì mất 1 phần. Đổi giống khác nhé.`
      : '';
};
$('#tray').addEventListener('click', (e) => {
  const b = e.target.closest('[data-seed]');
  if (!b) return;
  chung.seed = b.dataset.seed;
  snd.start();
  snd.pop();
  hint(
    chung.seed === 'phan'
      ? 'Quét lên luống nghèo để đất tốt lại.'
      : truocGieo(chung.seed) ||
          `${R.CROPS[chung.seed].vi}: ${{ dau: 'trả màu cho đất, bò rất thích', bi: 'ăn nhiều màu đất, giá cao', lua: 'ăn ít màu đất, dùng nướng bánh', man: 'ăn nhiều màu đất, hái là bay lên trời', ken: 'quét liền tay thì thổi thành bài', nhay: 'vừa lớn vừa xới đất, chịu được lạnh', dautay: 'gieo một lần, hái ba lượt', sam: 'nhổ lúc trời tối được thêm 1, chịu được lạnh' }[chung.seed]}${S.that ? `. Đủ nước thì ${R.doDai(R.gioCay(S, chung.seed))} là chín` : ''}.`,
  );
});
$('#order').onclick = (e) => {
  snd.start();
  if (e.target.closest('#truyen')) return void diTruyen();
  R.ready(S) && e.target.closest('#give') ? give() : openOrder();
}; // chỉ chạm đúng nút Giao mới giao; chạm mặt người nhờ thì mở tờ đơn ra đọc
$('#date').onclick = openSeasons;
/* cho các phần nạp trước gọi tới */
Object.assign(goi, { touch, pan });
