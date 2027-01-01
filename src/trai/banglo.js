// Bảng lò gạch, vạc, ghế đan, cối xay
import * as THREE from '../../vendor/three.min.js';
import * as R from '../rules.js';
import * as K from '../cap.js';
import * as BEP from '../bepluat.js';
import { SPOT } from '../world.js';
import { LOI_KHUAY, noiKhuay, theKhuay } from '../khuay.js';
import * as L5 from '../laigiong.js';
import { conKhuay, khuayVac } from '../viecdat.js';
import { gioRo } from '../demgio.js';
import { chung, goi } from './chung.js';
import { $, S, save } from './trangthai.js';
import { icon, folk, car, bits, snd } from './canh.js';
import { film } from './mayquay.js';
import { pic, TEN, needRow } from './giaodien.js';
import { sheet } from './bongbong.js';
import { open } from './bang.js';
import { bao } from './bangdon.js';

/** Dãy ô của lò, vạc, ghế đan: mẻ đã xong, mẻ đang làm, mẻ xếp sẵn, ô còn trống. */
function dayLo(o) {
  const n = R.choLo(S, o);
  if (n < 2) return '';
  const m = S[o],
    L = [
      ...R.daXong(S, o).map((k) => [k, 'xong', 'đã xong']),
      ...(m.kind ? [[m.kind, 'nay', 'đang làm']] : []),
      ...(m.cho ?? []).map(([k]) => [k, '', 'xếp sẵn']),
    ];
  return `<ol class="lo" aria-label="Các mẻ đang giữ">${Array.from({ length: n }, (_, i) => (L[i] ? `<li class="${L[i][1]}">${pic(L[i][0], `${R.RECIPES[L[i][0]].vi} ${L[i][2]}`)}</li>` : '<li class="trong"></li>')).join('')}</ol>`;
}
/** Lời báo giờ của một nơi đang làm. lam: đang nướng, đang nấu. */
const gioLo = (o, lam) => {
  const m = S[o],
    n = m.cho?.length ?? 0;
  return `${lam} ${R.RECIPES[m.kind].vi.toLowerCase()}, còn ${gioRo(R.conLo(S, o))}.${R.meGiup(S, o)[0] ? ` Cả nhà đang giúp (thường ${gioRo(R.meGiup(S, o)[0])}).` : ''}${n ? ` Cả ${n + 1} mẻ xong sau ${gioRo(R.conHet(S, o))}.` : R.choLo(S, o) > 1 ? ' Xếp thêm mẻ thì chúng tự nối nhau, bạn đi vắng cũng được.' : ''}`;
};
const conCho = (o) => R.meLo(S, o) < R.choLo(S, o),
  lamThem = (o) =>
    conCho(o) &&
    R.choLo(S, o) > 1 &&
    Object.entries(R.RECIPES).some(([k, r]) => (r.o ?? 'oven') === o && R.coMon(S, k) && R.has(S, r.need));
/** Vì sao giờ đang ngắn hơn thường: chỉ có chữ khi thứ đó đang được cả nhà giúp. */
export const chuGiup = (noi, i) => {
  const n = R.thuongCho(S, noi, i);
  return n ? ` Cả nhà đang giúp (thường ${gioRo(n)}).` : '';
};
/**
 * Giờ của một mẻ nếu bấm nấu bây giờ. Việc đã đủ mẻ thì mẻ nấu thêm chạy giờ thường, nói rõ để khỏi tưởng đồng hồ nhảy.
 */
const gioMon = (o, k) => {
  const n = R.thuongMon(S, k),
    g = gioRo(R.gioLam(S, k)),
    m = S[o];
  return n
    ? `<small class="duocGiup"> Cả nhà đang giúp: ${g} (thường ${gioRo(n)})</small>`
    : `<small> ${R.meGiup(S, o).some((q, i) => q && (i ? m.cho[i - 1][0] : m.kind) === k) ? `Việc đã đủ mẻ, ${{ oven: 'nướng', que: 'đan' }[o] ?? 'nấu'} thêm mất ${g}` : g}</small>`;
};
/** Nấu món k thì lấy mất hàng việc chính đang cần. L: [món, mấy cái]. can: chính món k là thứ việc chính còn thiếu. */
export function layNau(k) {
  const m = S.order?.need ?? {},
    r = R.RECIPES[k],
    L = Object.entries(r.need)
      .filter(([q, n]) => m[q] && S.bag[q] - n < m[q])
      .map(([q, n]) => [q, Math.min(n, m[q] - S.bag[q] + n)]),
    lam = [
      ...new Set(
        L.map(([q]) => ({ sua: 'vắt', trung: 'nhặt', tao: 'hái', len: 'xén' })[q] ?? (R.CROPS[q] ? 'trồng' : 'nấu')),
      ),
    ]
      .map((q) => `${q} thêm`)
      .join(' và ');
  return L.length && R.has(S, r.need)
    ? {
        L,
        lam,
        chu: `${L.map(([q, n]) => `${n} ${R.GOODS[q]}`).join(' và ')} của việc ${TEN[S.order.who ?? 'molly'].replace(/^Bác/, 'bác')}`,
        can: (m[k] ?? 0) > S.bag[k] + R.trongLo(S, k) * (1 + ((r.o ?? 'oven') === 'oven' ? R.bac(S, 'lo') : 0)),
      }
    : null;
}
const nhacLay = (k) => {
  const y = layNau(k);
  return y?.can ? `<small class="luu">Dùng ${y.chu}, phải ${y.lam}.</small>` : '';
};
/**
 * Bấm nấu: mẻ lấy hàng của việc chính để làm món khác thì hỏi lại, còn làm đúng món việc chính cần thì nấu luôn rồi nói
 * rõ vì sao số trên đơn tụt.
 */
function nauMe(o, k, nau) {
  const y = layNau(k);
  if (!y) {
    nau();
    return;
  }
  if (y.can) {
    nau();
    bao(`Mẻ này dùng ${y.chu}. Nhớ ${y.lam} nhé.`, 5);
    return;
  }
  const lam = o === 'oven' ? 'nướng' : o === 'vac' ? 'nấu' : 'đan';
  snd.pop();
  open(
    `<h2>Vẫn ${lam} ${R.RECIPES[k].vi.toLowerCase()}?</h2><p>Mẻ này dùng ${y.chu}. ${lam.replace(/^./, (c) => c.toUpperCase())} rồi thì phải ${y.lam}.</p><button class="go wide" id="vanNau">Vẫn ${lam}</button><button class="plain" id="thoiNau">Thôi</button>`,
    (b) => {
      b.querySelector('#thoiNau').onclick = () => openOven(o);
      b.querySelector('#vanNau').onclick = nau;
    },
  );
}
/** Dòng "Lâu nhất" của một đơn còn thiếu hàng, chỉ ở nhịp giờ thật. */
export const choLau = (o) => {
  const t = S.that && R.lauNhat(S, o);
  return !t || t.giay === Infinity
    ? ''
    : `<small class="choLau">${t.giay ? `Lâu nhất: ${R.GOODS[t.k]}, khoảng ${R.doDai(Math.ceil(t.giay / 60) * 60)}` : 'Món còn thiếu đã xong, ra lấy là đủ'}</small>`;
};
/**
 * Bảng lò, vạc, ghế đan đang mở: dòng giờ tự chạy, có mẻ xong thì cả bảng đổi theo mà giữ nguyên chỗ đang cuộn và nút
 * đang chọn.
 */
let nhanBang = false,
  loT = 0;
sheet.addEventListener('pointerdown', () => {
  nhanBang = true;
});
for (const e of ['pointerup', 'pointercancel'])
  addEventListener(
    e,
    () => {
      nhanBang = false;
    },
    true,
  );
const loKy = (o) => [S[o].kind, S[o].cho?.length ?? 0, R.daXong(S, o).length].join(),
  loiLo = (o) => gioLo(o, o === 'que' ? 'Hai que đang tự đan' : o === 'vac' ? 'Đang nấu' : 'Đang nướng'),
  loiXong = (o) => `Xong rồi: ${[...new Set(R.daXong(S, o))].map((k) => R.RECIPES[k].vi.toLowerCase()).join(', ')}.`;
const nutLay = (o) => (R.daXong(S, o).length ? '<button class="go wide" data-lay>Lấy ra</button>' : ''),
  noiLay = (b, o) => {
    const e = b.querySelector('[data-lay]');
    if (e)
      e.onclick = () => {
        sheet.close();
        goi.tapOven(o);
      };
  };
export function chayLo(dt) {
  if ((loT -= dt) > 0 || !sheet.open || nhanBang) return;
  loT = 0.25;
  const e = $('#sheetBody [data-lo]'),
    o = e?.dataset.lo;
  if (!o) return;
  if (e.dataset.ky === loKy(o)) {
    if (S[o].kind) {
      const t = loiLo(o);
      if (e.textContent !== t) e.textContent = t;
    }
    return;
  }
  const y = sheet.scrollTop,
    B = $('#sheetBody'),
    k = B.contains(document.activeElement) ? document.activeElement.dataset.k : null,
    tin = B.querySelector('.camOn');
  openOven(o);
  if (tin) B.querySelector('.x').after(tin);
  if (k) B.querySelector(`[data-k="${k}"]`)?.focus({ preventScroll: true });
  sheet.scrollTop = y;
}
/** Bảng lò gạch (oven) và vạc (vac): chọn mẻ, xem tay nghề từng món. */
export function openOven(o = 'oven') {
  if (o === 'que') return openQue();
  const V = o === 'vac',
    busy = S[o].kind,
    lam = V ? 'Nấu' : 'Nướng',
    at = SPOT[o];
  open(
    `${V && icon['x-vac'] ? `<div class="speaker vac">${pic('x-vac')}<div><h2>Vạc của Hermione</h2>` : `<h2>${V ? 'Vạc của Hermione' : 'Lò gạch'}</h2>`}<p data-lo="${o}" data-ky="${loKy(o)}">${busy ? loiLo(o) : R.daXong(S, o).length ? loiXong(o) : V ? `Khuấy ngược chiều kim đồng hồ, và đừng rời mắt.${S.khuay === K.ngayTrai(S) ? '' : ' Cho một mẻ vào là khuấy được.'}` : S.mill ? 'Có xe bay chở bột từ làng về nên nướng nhanh gấp đôi.' : 'Chọn một mẻ để nướng.'}</p>${V && icon['x-vac'] ? '</div></div>' : ''}${V && conKhuay(S) ? theKhuay(S.vac.kind) : ''}${dayLo(o)}${nutLay(o)}${Object.entries(
      R.RECIPES,
    )
      .filter(([k, r]) => (r.o ?? 'oven') === o && R.coMon(S, k))
      .map(([k, r]) => {
        const b = R.tayNghe(S, k),
          sau = R.TAY[b];
        return `<div class="row cong">${pic(k)}<span><b>${r.vi}</b>${gioMon(o, k)}<span style="display:flex;flex-wrap:wrap;gap:2px 10px">${needRow(r)}</span>${nhacLay(k)}<span class="tay"><span class="bac">${R.TAY.map((_, q) => `<i class="${q < b ? 'on' : ''}"></i>`).join('')}</span><small>${sau ? `Còn ${sau - (S.dem?.[k] ?? 0)} mẻ lên bậc ${b + 1} (${lam.toLowerCase()} nhanh hơn ${(b + 1) * 12}%)` : `Tay nghề cao nhất (${lam.toLowerCase()} nhanh hơn 36%)`}</small></span></span><button class="go" data-k="${k}" ${conCho(o) && R.has(S, r.need) ? '' : 'disabled'}>${busy && conCho(o) && R.has(S, r.need) ? 'Xếp thêm' : lam}</button></div>`;
      })
      .join(
        '',
      )}${!V && !chung.khach && BEP.bepMo(S) ? `<button class="row dt" id="veChan">${goi.hinhBang('banhmut')}<span><b>Chạn bếp</b><small>Món hai tầng cho làng và cho quán, nấu xong cất ở đây</small></span><em>Mở</em></button>` : ''}`,
    (b) => {
      noiLay(b, o);
      const ch = b.querySelector('#veChan');
      if (ch)
        ch.onclick = () => {
          snd.pop();
          void goi.hogBang.moBep();
        };
      const kh = b.querySelector('[data-khuay]');
      if (kh)
        noiKhuay(kh, {
          nac: () => {
            snd.soi();
            goi.buzz(8);
            bits.burst(at.x - 0.1, 1, at.z + 0.1, 8, ['#c56bff', '#ff9ad8', '#ffe27a'], { up: 1.6, size: 0.035, g: 2 });
          },
          xong: () => xongKhuay(),
        });
      b.querySelectorAll('[data-k]').forEach((x) => {
        x.onclick = () =>
          nauMe(o, x.dataset.k, () => {
            if (R.bake(S, x.dataset.k)) {
              if (lamThem(o) || (V && conKhuay(S))) {
                const y = sheet.scrollTop;
                openOven(o);
                sheet.scrollTop = y;
              } else sheet.close();
              if (V) {
                snd.soi();
                snd.phep();
              } else {
                snd.lua();
                if (S.mill) car.fly();
              }
              bits.burst(
                at.x + (V ? -0.1 : 0.25),
                1,
                at.z + (V ? 0.1 : 0.9),
                16,
                V ? ['#c56bff', '#ff9ad8', '#ffe27a'] : ['#ffb02e', '#ff6a3c'],
                { up: 2, size: 0.035, g: 2 },
              );
              save();
            }
          });
      });
    },
  );
}
/** Đủ ba vòng: vạc sáng lên, Hermione nói một câu, có khi vớt được chút phấn giống lạ. */
function xongKhuay() {
  const r = khuayVac(S);
  if (!r) return '';
  snd.win();
  snd.phep();
  goi.buzz(14);
  chung.drawn = '';
  save();
  const p = folk.by.hermione;
  if (p?.on) p.wave = 3;
  const f = r.phan;
  return `${LOI_KHUAY[K.ngayTrai(S) % LOI_KHUAY.length]}${f ? ` Vớt được 1 phấn ${L5.GIONG[f.id][2].toLowerCase()} (${f.n}/${f.can}).` : ''}`;
}
/** Ghế đan: que tự động của bác Molly, ba cuộn len một áo. */
function openQue() {
  const m = (S.que ??= { kind: null, p: 0, ready: null }),
    t = R.RECIPES.aolen,
    du = S.bag.len >= t.need.len;
  open(
    `<div class="speaker">${pic('molly', 'Bác Molly')}<div><h2>Ghế đan của bác Molly</h2><p data-lo="que" data-ky="${loKy('que')}">${m.kind ? loiLo('que') : R.daXong(S, 'que').length ? loiXong('que') : 'Đọc thần chú một lần, que tự đan tới hết áo. Bác chỉ việc ngồi uống trà.'}</p></div></div>${dayLo('que')}${nutLay('que')}<div class="row cong">${pic('aolen')}<span><b>Áo len</b><span class="need ${du ? 'ok' : ''}">${pic('len')}${Math.min(S.bag.len, t.need.len)}/${t.need.len} cuộn len</span></span><button class="go" data-dan ${du && conCho('que') ? '' : 'disabled'}>Đan</button></div>`,
    (b) => {
      noiLay(b, 'que');
      b.querySelector('[data-dan]').onclick = () =>
        nauMe('que', 'aolen', () => {
          if (!R.bake(S, 'aolen')) return;
          if (lamThem('que')) openQue();
          else sheet.close();
          snd.phep();
          bits.burst(SPOT.que.x, 1.3, SPOT.que.z + 0.4, 30, ['#c8402e', '#ffd35a', '#fff1d6'], {
            up: 2.6,
            out: 1.6,
            size: 0.04,
            life: 1.1,
            g: 3,
          });
          save();
        });
    },
  );
}
export function openMill() {
  open(
    `<div class="speaker">${pic('xe', 'Xe bay')}<div><h2>Sửa xe bay</h2><p>Chiếc Ford Anglia của bác Arthur rụng mất nửa số ốc. Bay được thì nó chở bột từ làng về, lò gạch nướng nhanh gấp đôi.</p></div></div><button class="go wide" ${S.xu >= R.MILL_COST ? '' : 'disabled'}>${S.xu >= R.MILL_COST ? `Mua phụ tùng, hết ${R.MILL_COST} Sickle` : `Cần ${R.MILL_COST} Sickle, bạn có ${S.xu}`}</button>`,
    (b) => {
      b.querySelector('.go').onclick = () => {
        if (!R.buildMill(S)) return;
        sheet.close();
        film(new THREE.Vector3(SPOT.xe.x + 0.8, 1.4, SPOT.xe.z), innerHeight > innerWidth ? 26 : 20, 5);
        folk.by.arthur.wave = 4;
        setTimeout(() => {
          snd.big();
          snd.thump();
          bits.burst(SPOT.xe.x, 0.6, SPOT.xe.z, 60, ['#7fe0d6', '#ffe27a', '#ffffff'], { out: 3.4, up: 4, size: 0.06 });
        }, 900);
        setTimeout(() => car.fly(), 2400);
        save();
      };
    },
  );
}
/* cho các phần nạp trước gọi tới */
Object.assign(goi, { chuGiup, choLau, openOven });
