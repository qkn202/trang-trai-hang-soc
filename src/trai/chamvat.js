// Thần lùn, bò, lò, gà, cây táo
import * as R from '../rules.js';
import { clamp } from '../kit.js';
import { SPOT } from '../world.js';
import { groundY } from '../dat.js';
import { gioRo } from '../demgio.js';
import { chan } from '../mang.js';
import { goi } from './chung.js';
import { $, S, save } from './trangthai.js';
import { cow, lun, bits, snd } from './canh.js';
import { toScreen } from './mayquay.js';
import { hint, TEN, num, fly } from './giaodien.js';
import { cauHam, nenMang } from './bangdon.js';
import { chuGiup, openOven } from './banglo.js';
import { buzz } from './ruong.js';

/** Chạm có trúng thần lùn không: đo tới cả đoạn từ chân lên đầu, them là số điểm ảnh được lệch ra ngoài thân. */
export function trungLun(px, py, them) {
  if (!lun.running) return false;
  const g = groundY(lun.x, lun.z),
    [a, b] = toScreen(lun.x, g, lun.z),
    [c, d] = toScreen(lun.x, g + lun.cao, lun.z),
    l = (c - a) ** 2 + (d - b) ** 2,
    t = l ? clamp(((px - a) * (c - a) + (py - b) * (d - b)) / l) : 0;
  return Math.hypot(a + (c - a) * t - px, b + (d - b) * t - py) <= them + Math.sqrt(l) * 0.28;
}
/** Ném thần lùn vườn qua hàng rào, bác Molly trả công. */
export function tapGnome(px, py) {
  if (!trungLun(px, py, 40)) return false;
  const [x, y] = toScreen(lun.x, 0.45, lun.z);
  snd.start();
  if (!lun.toss()) return false;
  const cong = R.tossGnome(S);
  snd.no();
  snd.win();
  buzz(20);
  num(x, y - 10, cong ? `+${cong}` : 'Vèo!', cong ? 'Vèo!' : '');
  if (cong) fly('xu', x, y, '#xu', 1);
  if (S.stats.lun === 1) hint('Đuổi được một thần lùn! Nó sẽ còn quay lại.', 4);
  save();
  return true;
}
function choBoAn() {
  if (!R.feedCow(S)) return false;
  cow.pet();
  snd.moo();
  hint(
    S.that
      ? `Cúc đang ăn đậu. Chừng ${gioRo(R.conBo(S))} nữa có sữa và phân bón.${chuGiup('bo')}`
      : 'Cúc đang ăn đậu. Lát nữa có sữa và phân bón.',
  );
  save();
  return true;
}
function aiCanDau() {
  if ((S.order?.need?.sua ?? 0) > S.bag.sua + (S.cow.milk || 0)) return null; // việc chính đang thiếu sữa: cho Cúc ăn là đúng, đừng can
  const h = R.hoiNay(S),
    ds = [
      S.order && [TEN[S.order.who ?? 'molly'], S.order.need?.dau ?? 0],
      ...(S.cho ?? []).map((o) => [TEN[o.who ?? 'molly'], o.need?.dau ?? 0]),
      S.sang?.lon && [TEN[S.sang.lon.who ?? 'molly'], S.sang.lon.need?.dau ?? 0],
      h && !h.het && [TEN.luna, h.need?.dau ?? 0],
    ].filter((q) => q && q[1] > 0);
  let con = S.bag.dau - 1;
  for (const [ten, n] of ds) if ((con -= n) < 0) return ten;
  return null;
}
export function tapCow() {
  snd.start();
  const [x, y] = toScreen(cow.pos.x, 1.1, cow.pos.z);
  if (R.milkCow(S)) {
    cow.pet();
    snd.win();
    num(x, y, `+${1 + R.bac(S, 'bo')}`, 'sữa và phân');
    fly('sua', x, y, '[data-good=sua]');
    fly('phan', x, y, '[data-seed=phan]');
    save();
    return;
  }
  if (S.bag.dau >= 1 && !(S.cow.food > 0)) {
    const ai = aiCanDau();
    if (ai) {
      const e = $('#chan'),
        ngoai = (ev) => {
          if (ev.target === e) e.querySelector('button')?.click();
        },
        phim = (ev) => {
          if (ev.key === 'Escape') e.querySelector('button')?.click();
        };
      e.addEventListener('click', ngoai);
      addEventListener('keydown', phim);
      void chan('Cho Cúc ăn?', `Đậu này đang để dành cho đơn của ${ai}. Vẫn cho Cúc ăn?`, [
        'Để dành',
        'Cho Cúc ăn',
      ]).then((i) => {
        e.removeEventListener('click', ngoai);
        removeEventListener('keydown', phim);
        if (i === 1) choBoAn();
      });
      return;
    }
    if (choBoAn()) return;
  }
  cow.pet();
  snd.moo();
  bits.burst(cow.pos.x, 1.6, cow.pos.z, 7, ['#ff6a7c', '#ff9aa8'], { up: 2, size: 0.06, g: 1.5, life: 1.2 });
  hint(
    S.cow.food > 0
      ? `Cúc đang nhai, còn ${gioRo(R.conBo(S))} nữa thì có sữa.${chuGiup('bo')}${nenMang() ? ' Sửa máng cỏ thì mỗi lần vắt được thêm một bình, xem trong bảng đơn.' : ''}`
      : R.hangHam(S)?.dau
        ? cauHam()
        : 'Cúc thích đậu lắm. Trồng đậu cho Cúc đi.',
    5,
  );
}
export function tapOven(o = 'oven') {
  snd.start();
  if (o === 'que') S.que ??= { kind: null, p: 0, ready: null };
  const L = R.daXong(S, o),
    loai = [...new Set(L)],
    bac = loai.map((q) => R.tayNghe(S, q));
  if (!R.takeBread(S, o)) return openOven(o);
  const at = SPOT[o],
    [x, y] = toScreen(at.x, 1, at.z),
    n = 1 + (o === 'oven' ? R.bac(S, 'lo') : 0);
  snd.win();
  loai.forEach((q, i) => {
    const m = n * L.filter((e) => e === q).length;
    setTimeout(() => {
      num(x, y + i * 58, `+${m}`, R.RECIPES[q].vi.toLowerCase());
      fly(q, x, y, `[data-good=${q}]`, m);
    }, i * 420);
  });
  save();
  const k = loai.find((q, i) => R.tayNghe(S, q) > bac[i]);
  if (k) {
    hint(`Lên tay nghề ${R.RECIPES[k].vi.toLowerCase()}! Từ giờ món này xong nhanh hơn.`, 5);
    snd.big();
    bits.burst(at.x, 1.4, at.z, 40, ['#ffd257', '#fff1d6', '#ff9a4a'], {
      up: 4,
      out: 2.4,
      size: 0.05,
      life: 1.4,
      g: 4,
    });
  }
}
/** Chuồng gà: nhặt trứng hoặc rải lúa mì. */
export function tapGa() {
  snd.start();
  snd.ga();
  const [x, y] = toScreen(SPOT.ga.x, 1, SPOT.ga.z),
    n = S.ga.trung,
    k = R.chamGa(S);
  if (k === 'trung') {
    snd.win();
    num(x, y, `+${n}`, 'trứng');
    fly('trung', x, y, '[data-good=trung]', n);
    save();
    return;
  }
  if (k === 'an') {
    for (let i = 0; i < 18; i++)
      bits.add(
        SPOT.ga.x - 0.3,
        0.9,
        SPOT.ga.z + 0.5,
        (Math.random() - 0.3) * 2.4,
        1.4 + Math.random(),
        (Math.random() - 0.3) * 2.4,
        0.03,
        0.03,
        0.03,
        ['#ffd257', '#e8b04a'][i % 2],
        0.9,
        6,
      );
    hint(
      `Gà Dậu mổ lúa rồi.${S.that ? ` Chừng ${gioRo(R.conGa(S))} nữa là có trứng.${chuGiup('ga')}` : ' Lát nữa có trứng.'}`,
    );
    save();
    return;
  }
  hint(
    !R.coMon(S, 'trung')
      ? 'Gà Dậu nhìn bạn rất nghiêm. Chưa tới lúc đẻ trứng.'
      : S.ga.an > 0
        ? `Gà Dậu đang đẻ, đừng nhìn. Còn ${gioRo(R.conGa(S))}.${chuGiup('ga')}`
        : 'Gà Dậu đòi một bó lúa mì mới chịu đẻ.',
  );
}
/** Cây táo: rung cho rụng hai quả. */
export function tapCay(o) {
  snd.start();
  const [cx, cz] = R.center(R.ITEMS.cay, o);
  snd.la();
  for (let i = 0; i < 9; i++)
    bits.add(
      cx + (Math.random() - 0.5) * 1.4,
      1.5 + Math.random() * 0.7,
      cz + (Math.random() - 0.5),
      (Math.random() - 0.5) * 0.8,
      0.2,
      (Math.random() - 0.5) * 0.8,
      0.05,
      0.012,
      0.04,
      ['#6fae43', '#8cc05a'][i % 2],
      1.3,
      1.6,
    );
  const n = R.cayChin(S, o) ? R.haiTao(S, o) : 0;
  if (!n) {
    hint(
      !R.coMon(S, 'tao')
        ? 'Táo còn xanh. Chờ ít hôm nữa.'
        : S.that && S.tao?.n < R.CAY_CHIN
          ? `Cây này vừa hái xong. Còn ${gioRo(R.conQuaTao(S))} nữa có thêm cây chín.${chuGiup('tao')}`
          : 'Cây này vừa hái xong, quả mới đang lớn.',
    );
    return;
  }
  const [x, y] = toScreen(cx, 1.6, cz);
  snd.thump();
  snd.win();
  num(x, y, `+${n}`, 'táo');
  fly('tao', x, y, '[data-good=tao]', n);
  for (let i = 0; i < 5; i++)
    bits.add(
      cx + (Math.random() - 0.5) * 1.2,
      1.7,
      cz + 0.3,
      Math.random() - 0.5,
      0.5,
      0.6,
      0.09,
      0.09,
      0.09,
      '#e0402e',
      0.8,
      9,
    );
  save();
}
/* cho các phần nạp trước gọi tới */
Object.assign(goi, { trungLun, tapCow, tapOven, tapGa, tapCay });
