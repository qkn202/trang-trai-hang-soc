// Câu nói bâng quơ trên đầu người trong sân
import { clamp } from '../kit.js';
import { groundY } from '../dat.js';
import { chung, goi } from './chung.js';
import { $ } from './trangthai.js';
import { folk, lun, sinh } from './canh.js';
import { view, chieuGoc, toScreen } from './mayquay.js';
import { khoi, datKhung, TEN } from './giaodien.js';
import { sheet } from './bongbong.js';
import { xay } from './xay.js';

/** Câu nói bâng quơ trên đầu một người trong lúc chơi: không chặn tay, tự tan. */
chung.nhoAi = null;
let nhoT = 0;
let dangChao = false;
const daNoi = new Map();
{
  const chao0 = sinh.chao.bind(sinh);
  sinh.chao = (ten) => {
    dangChao = true;
    try {
      chao0(ten);
    } finally {
      dangChao = false;
    }
  };
}
{
  lun.cho = (x, z, R0) => {
    if (!khoi.length) datKhung();
    let tot = null,
      xaTot = -1e9;
    for (const le of [28, 14])
      for (let i = 0; i < 36; i++) {
        const a = Math.random() * 6.2832,
          d = 1.4 + Math.random() * R0,
          px = clamp(x + Math.cos(a) * d, -7, 7),
          pz = clamp(z + Math.sin(a) * d, -3.4, 9.6);
        if (!lun.nav.free(px, pz)) continue;
        const [sx, sy] = chieuGoc(px, groundY(px, pz) + 0.45, pz);
        if (sx < 38 || sx > innerWidth - 38 || sy < 72 || sy > innerHeight - 72) continue;
        let gan = 1e9;
        for (const r of khoi) gan = Math.min(gan, Math.max(r.left - sx, sx - r.right, r.top - sy, sy - r.bottom));
        if (gan >= le) return [px, pz];
        if (gan > xaTot) {
          xaTot = gan;
          tot = [px, pz];
        }
      }
    return tot ?? lun.nav.near(x, z);
  };
}
const deThoai = (l, t, w, h) => {
  const hEl = $('#hint');
  if (chung.hintT > 0 || hEl.classList.contains('on')) {
    const r = hEl.getBoundingClientRect();
    if (r.width && l < r.right + 6 && l + w > r.left - 6 && t < r.bottom + 6 && t + h + 9 > r.top - 6) return true;
  }
  for (const p of document.querySelectorAll('#pins .pin:not([hidden])')) {
    const r = p.getBoundingClientRect();
    if (r.width && l < r.right + 6 && l + w > r.left - 6 && t < r.bottom + 8 && t + h + 9 > r.top - 6) return true;
  }
  return false;
};
const lapThoai = (l) => {
  const cu = daNoi.get(l);
  return !!cu && Math.max(chung.clock - cu[0], (performance.now() - cu[1]) / 1000) < 600;
};
export function noiNho(ten, l) {
  const e = $('#thoai');
  if (!l) {
    chung.nhoAi = null;
    e.hidden = true;
    return;
  }
  let cau = l;
  if (dangChao && lapThoai(cau)) {
    for (let i = 0; i < 6 && lapThoai(cau); i++) cau = sinh.cau(ten) || cau;
  }
  if (!dangChao && lapThoai(cau)) {
    chung.nhoAi = null;
    e.hidden = true;
    queueMicrotask(() => {
      if (!chung.nhoAi) {
        sinh.dap = null;
        sinh.cap = null;
        sinh.capT = 0;
        sinh.noiT = Math.min(sinh.noiT, 5);
      }
    });
    return;
  }
  e.innerHTML = `<b>${TEN[ten] ?? ''}</b> ${cau}`;
  e.hidden = false;
  const [x, y] = toScreen(...folk.dau(ten)),
    w = e.offsetWidth,
    h = e.offsetHeight,
    lx = clamp(x - w / 2, 10, innerWidth - w - 10),
    ty = clamp(y - h - 12, 64, innerHeight - h - 60);
  const ngoai = y < 40 || y > innerHeight || x < 0 || x > innerWidth;
  if (ngoai || deThoai(lx, ty, w, h)) {
    chung.nhoAi = null;
    e.hidden = true;
    if (dangChao) folk.noi(ten, cau.length * 0.05);
    else
      queueMicrotask(() => {
        if (!chung.nhoAi) {
          sinh.dap = null;
          sinh.cap = null;
          sinh.capT = 0;
          sinh.noiT = Math.min(sinh.noiT, 5);
        }
      });
    return;
  }
  daNoi.set(cau, [chung.clock, performance.now()]);
  chung.nhoAi = ten;
  nhoT = 2.2 + cau.length * 0.055;
  folk.noi(ten, cau.length * 0.05);
  e.style.transform = `translate(${lx}px,${ty}px)`;
  e.style.setProperty('--x', `${clamp(x - lx, 20, w - 20)}px`);
  e.animate(
    [
      { opacity: 0, scale: '.86' },
      { opacity: 1, scale: '1' },
    ],
    { duration: 200, easing: 'cubic-bezier(.2,1.4,.4,1)' },
  );
}
export function datNho(dt) {
  if (!chung.nhoAi) return;
  const e = $('#thoai'),
    [x, y] = toScreen(...folk.dau(chung.nhoAi)),
    w = e.offsetWidth,
    h = e.offsetHeight,
    l = clamp(x - w / 2, 10, innerWidth - w - 10),
    ty = clamp(y - h - 12, 64, innerHeight - h - 60);
  if (
    (nhoT -= dt) < 0 ||
    chung.dang ||
    sheet.open ||
    xay.on ||
    view.film ||
    y < 40 ||
    y > innerHeight ||
    x < 0 ||
    x > innerWidth ||
    deThoai(l, ty, w, h)
  ) {
    chung.nhoAi = null;
    e.hidden = true;
    return;
  }
  e.style.transform = `translate(${l}px,${ty}px)`;
  e.style.setProperty('--x', `${clamp(x - l, 20, w - 20)}px`);
}
/* cho các phần nạp trước gọi tới */
Object.assign(goi, { noiNho });
