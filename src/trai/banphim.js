// Chơi bằng bàn phím, nút nhổ cây
import * as R from '../rules.js';
import { clamp } from '../kit.js';
import { chung, goi } from './chung.js';
import { $, S, save } from './trangthai.js';
import { canvas, field, bits, snd } from './canh.js';
import { view, toScreen } from './mayquay.js';
import { hint } from './giaodien.js';
import { sheet } from './bongbong.js';
import { open } from './bang.js';
import { bamCanh } from './diencanh.js';
import { dua, moPhep } from './goimua.js';
import { xay } from './xay.js';
import { act, need, begin, stroke, nhacTay } from './ruong.js';
import { mayAnh } from './chupanh.js';
import { thamBan } from './thambanbe.js';
import { xoayNhin } from './ngontay.js';
import { noiAm, caiDat } from './ketnoi.js';

/* ---------- chơi ruộng bằng bàn phím ---------- */
/* Nút nhổ cây: hiện cạnh luống vài giây sau khi chạm vào cây đang lớn, để ai gieo nhầm còn sửa được. Bấm thì hỏi lại
   rồi mới nhổ. */
const NB = document.createElement('button');
NB.id = 'nhoBo';
NB.hidden = true;
NB.textContent = 'Nhổ cây';
$('#hud').append(NB);
export let nhoO = -1,
  nhoGio = 0;
export function veNho(dt) {
  const q =
    nhoO >= 0 &&
    (nhoGio -= dt) > 0 &&
    !chung.khach &&
    !chung.dang &&
    !xay.on &&
    !mayAnh.on &&
    !sheet.open &&
    !view.film &&
    S.plots[nhoO]?.crop &&
    S.plots[nhoO].g < 1
      ? field.plots[nhoO]
      : null;
  NB.hidden = !q;
  if (!q) {
    nhoO = -1;
    return;
  }
  const [x, y] = toScreen(q.x, 0.3, q.z);
  NB.style.translate = `${clamp(x, 64, innerWidth - 64).toFixed(1)}px ${Math.max(120, y - 52).toFixed(1)}px`;
}
NB.onclick = () => {
  const i = nhoO,
    p = S.plots[i];
  if (!p?.crop || p.g >= 1) return;
  snd.start();
  const ten = R.CROPS[p.crop].vi;
  open(
    `<h2>Nhổ ${ten.toLowerCase()} ở luống này?</h2><p>Cây đang lớn ${Math.floor(p.g * 100)}% sẽ mất, không được gì. Luống trống lại ngay để gieo giống khác.</p><button class="go wide" id="nhoCo">Nhổ cây</button><button class="plain" id="nhoThoi">Thôi, để nó lớn</button>`,
    (b) => {
      b.querySelector('#nhoThoi').onclick = () => sheet.close();
      b.querySelector('#nhoCo').onclick = () => {
        sheet.close();
        if (!R.nhoBo(S, i)) return;
        field.cleared(i);
        nhoO = -1;
        snd.thump();
        const q = field.plots[i];
        bits.burst(q.x, 0.6, q.z, 18, ['#6d4528', '#8a5c38', '#7cc04a'], { out: 1.8, up: 2 });
        save();
        chung.drawn = '';
        hint(`Đã nhổ ${ten.toLowerCase()}. Luống trống rồi, gieo giống khác nhé.`, 4);
      };
    },
  );
};
const TD = document.createElement('div');
TD.id = 'tieuDiem';
TD.hidden = true;
TD.setAttribute('role', 'status');
TD.innerHTML = '<span></span>';
$('#hud').append(TD);
chung.chonO = -1;
const tenViec = (i) => {
  const p = S.plots[i],
    k = need(p);
  return p.crop
    ? `${R.CROPS[p.crop].vi}${k === 'gat' ? ' chín, Enter để gặt' : k === 'tuoi' ? ' khát, Enter để tưới' : k === 'bon' ? ', Enter để bón phân' : k === 'vun' ? ', Enter để vun gốc' : `, lớn ${Math.floor(p.g * 100)}%`}`
    : k === 'bon'
      ? 'Đất trống, Enter để bón phân'
      : `Đất trống, Enter để gieo ${R.CROPS[chung.seed].vi.toLowerCase()}`;
};
export function veChonO() {
  const p =
    chung.chonO >= 0 && S.plots[chung.chonO] && !chung.dang && !xay.on && !mayAnh.on && !sheet.open && !view.film
      ? field.plots[chung.chonO]
      : null;
  TD.hidden = !p;
  if (!p) return;
  const [x, y] = toScreen(p.x, 0.3, p.z);
  TD.style.translate = `${x}px ${y}px`;
  const t = tenViec(chung.chonO);
  if (TD.firstChild.textContent !== t) TD.firstChild.textContent = t;
}
/**
 * Vừa chạm đơn vào luống i: cây đang lớn thì cho hiện nút Nhổ cây. Cú chạm dính ngay sau một đường quét thì không tính.
 */
/**
 * Lần đầu trong mỗi lần mở trang chạm đơn mà tưới được một luống có giọt nước thì nói giọt nước là gì. Đang có lời báo
 * khác thì để lần sau.
 */
let daNhacKho = false;
function nhacKho() {
  if (daNhacKho || chung.khach || chung.guide < 3 || S.story >= R.CHUONG2 || chung.hintT > 0) return;
  daNhacKho = true;
  hint('Giọt nước là luống đang khát, cây lớn chậm. Bạn vừa tưới xong rồi.', 5);
}
chung.quetLuc = -1e9;
function moNho(i) {
  if (
    !chung.khach &&
    ['xem', 'vun'].includes(act.kind) &&
    !act.gat &&
    !act.vun &&
    S.plots[i]?.crop &&
    S.plots[i].g < 1 &&
    performance.now() - chung.quetLuc > 500
  ) {
    nhoO = i;
    nhoGio = 6;
  }
}
/** Đi tới luống gần nhất theo hướng mũi tên trên màn hình. */
function diO(dx, dy) {
  const P = S.plots.map((_, i) => toScreen(field.plots[i].x, 0.3, field.plots[i].z));
  if (chung.chonO < 0 || !P[chung.chonO]) {
    chung.chonO = Math.max(
      0,
      S.plots.findIndex((p) => ['gat', 'tuoi'].includes(need(p))),
    );
    veChonO();
    return;
  }
  const [x, y] = P[chung.chonO];
  let best = -1,
    bd = 1e9;
  P.forEach(([a, b], i) => {
    const u = a - x,
      w = b - y,
      doc = u * dx + w * dy,
      ngang = Math.abs(u * dy) + Math.abs(w * dx);
    if (i !== chung.chonO && doc > 8 && doc + ngang * 2.2 < bd) {
      bd = doc + ngang * 2.2;
      best = i;
    }
  });
  if (best >= 0) {
    chung.chonO = best;
    snd.pop();
  }
  veChonO();
}
/** Làm trọn việc của luống đang chọn: vài đường quét ngang, như ngón tay. */
function lamO() {
  const p = field.plots[chung.chonO];
  if (!p || !S.plots[chung.chonO]) return;
  snd.start();
  begin(chung.chonO, p.x - 0.95, p.z - 0.75);
  if (!act.kind || act.kind === 'xem') {
    moNho(chung.chonO);
    act.kind = null;
    return;
  }
  for (let q = 0; q < 6 && act.kind; q++) {
    const z = p.z - 0.75 + q * 0.3;
    stroke(p.x - 0.95, z, p.x + 0.95, z);
  }
  nhacTay(false);
  act.kind = null;
  veChonO();
}
const MUI_TEN = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
addEventListener('keydown', (e) => {
  const o = document.activeElement;
  if (
    chung.dang ||
    chung.pho?.o ||
    sheet.open ||
    xay.on ||
    dua.on ||
    mayAnh.on ||
    chung.nghiTro ||
    e.metaKey ||
    e.ctrlKey ||
    e.altKey
  )
    return;
  if (MUI_TEN[e.key]) {
    e.preventDefault();
    diO(...MUI_TEN[e.key]);
  } else if ((e.key === 'Enter' || e.key === ' ') && chung.chonO >= 0 && (!o || o === document.body || o === canvas)) {
    e.preventDefault();
    lamO();
  } else if (e.key === 'Escape') {
    chung.chonO = -1;
    veChonO();
  }
});
canvas.addEventListener('pointerdown', () => {
  chung.chonO = nhoO = -1;
  NB.hidden = TD.hidden = true;
});
addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (
    (k !== 'q' && k !== 'e') ||
    sheet.open ||
    chung.dang ||
    dua.on ||
    chung.nghiTro ||
    e.metaKey ||
    e.ctrlKey ||
    e.altKey ||
    /INPUT|TEXTAREA/.test(document.activeElement?.tagName)
  )
    return;
  xoayNhin(k === 'q' ? -0.2 : 0.2);
});
addEventListener('keydown', (e) => {
  if (chung.khach) {
    if (e.key === 'Escape' && !sheet.open) void thamBan.ve();
    return;
  }
  if (mayAnh.on) {
    if (e.key === 'Escape') mayAnh.dong();
    else if (e.key === ' ' && !mayAnh.dangIn) {
      e.preventDefault();
      mayAnh.chup();
    }
    return;
  }
  if (chung.dang) {
    if (e.key === ' ' || e.key === 'Enter') bamCanh();
    return;
  }
  if (chung.pho?.o) {
    if (e.key === 'Escape' && !sheet.open) void chung.pho.ve();
    else if (MUI_TEN[e.key] && !sheet.open) {
      e.preventDefault();
      view.pan.x += MUI_TEN[e.key][0] * 2.5;
      view.pan.z += MUI_TEN[e.key][1] * 2;
      chung.pho.khep();
    }
    return;
  }
  if (xay.on) {
    if (e.target.tagName === 'INPUT') return;
    if (e.key === 'Escape') xay.thoat();
    if (e.key === 'r' && !e.metaKey && !e.ctrlKey) xay.xoay();
    if (e.key === 'Enter') xay.dat();
    return;
  }
  if (sheet.open || dua.on) return;
  const k = [...document.querySelectorAll('[data-seed]')][+e.key - 1];
  if (+e.key > 0 && k) k.click();
  if (e.key === 'n') $('#sleep').click();
  if (e.key === 'm') {
    snd.start();
    noiAm(snd.doiMuc());
  }
  if (e.key === 'c') caiDat();
  if (e.key === 'b' && S.mo) xay.open();
  if (e.key === 'r' && S.phep.hoc) moPhep();
});
/* cho các phần nạp trước gọi tới */
Object.assign(goi, { nhacKho, moNho });
