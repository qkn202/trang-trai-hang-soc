// Hỏi lại khi trả nhiều tiền, sửa sang nhà, báo giờ được giúp
import * as R from '../rules.js';
import { clamp } from '../kit.js';
import { SPOT } from '../world.js';
import { dangChay, gioRo, gon } from '../demgio.js';
import { chung, goi } from './chung.js';
import { S, save } from './trangthai.js';
import { icon, field, bits, gioNay, snd, bay } from './canh.js';
import { view, veTrai, toScreen } from './mayquay.js';
import { pic, hint, num } from './giaodien.js';
import { sheet } from './bongbong.js';
import { open, choViec } from './bang.js';

/** Lần trả từ chừng này Sickle trở lên thì hỏi lại một bước. */
export const HOI_TRA = 1000;
let chamSau = 0;
chung.giaoSau = 0;
chung.khaySau = 0; // ngay sau khi bảng hỏi hiện ra hoặc vừa mua xong, nút nằm dưới ngón tay không nhận cú chạm (chống bấm đúp)
/* giaoSau: vừa giao xong thì nút Giao đã đổi thành Xem của đơn kế; khaySau: vừa đặt xong thì khay Xây hiện lại đúng
   dưới ngón tay */
addEventListener(
  'click',
  (e) => {
    const nay = performance.now(),
      o = e.target;
    if (
      (nay < chamSau && o.closest?.('#sheet, #tay') && !o.closest('.x')) ||
      (nay < chung.giaoSau && o.closest?.('#order')) ||
      (nay < chung.khaySau && o.closest?.('#khay'))
    ) {
      e.stopPropagation();
      e.preventDefault();
    }
  },
  true,
);
/** mua: việc trả tiền như cũ. ve: vẽ lại bảng đang đứng trước khi hỏi, không có thì đóng bảng. */
export function hoiTra(ten, gia, mua, ve = () => sheet.close()) {
  if (gia < HOI_TRA || S.xu < gia) return mua();
  const y = sheet.open ? sheet.scrollTop : 0,
    lai = () => {
      ve();
      sheet.scrollTop = y;
    };
  open(
    `<h2>${ten}?</h2><p>Giá <b>${gia.toLocaleString('vi-VN')} Sickle</b>. Mua xong bạn còn <b>${Math.floor(S.xu - gia).toLocaleString('vi-VN')} Sickle</b>.</p><button class="go wide" id="traCo">Mua</button><button class="plain" id="traThoi">Thôi</button>`,
    (b) => {
      b.classList.remove('tiem');
      b.onclick = null;
      b.querySelector('#traThoi').onclick = () => {
        snd.tick();
        lai();
      };
      b.querySelector('#traCo').onclick = () => {
        lai();
        mua();
        chamSau = performance.now() + 400;
      };
    },
  );
  chamSau = performance.now() + 400;
}
/** Sửa sang: sáu việc, mỗi việc vài bậc, giá tăng dần. */
export function moSua(vua) {
  open(
    `<h2>Sửa sang Hang Sóc</h2><p>Bạn có ${S.xu.toLocaleString('vi-VN')} Sickle.</p>${Object.entries(R.NANG)
      .map(([k, n]) => {
        const b = R.bac(S, k),
          g = R.giaNang(S, k);
        return `<div class="row nang" data-dong="${k}">${icon[`x-${n.mon}`] ? pic(`x-${n.mon}`) : ''}<span><b>${n.vi}</b><small>${b ? `Đang có: ${n.y(b).toLowerCase()}` : 'Chưa sửa lần nào'}${g === null ? '' : `<br>Bậc ${b + 1}: ${n.y(b + 1).toLowerCase()}`}</small><span class="bac">${n.gia.map((_, i) => `<i class="${i < b ? 'on' : ''}"></i>`).join('')}</span></span>${g === null ? '<b class="nhan">Đã xong</b>' : `<button class="go" data-nang="${k}" ${S.xu >= g ? '' : 'disabled'}>${pic('xu')}${g.toLocaleString('vi-VN')}</button>`}</div>`;
      })
      .join(
        '',
      )}${S.stage >= 1 ? `<button class="row dt" data-son><img src="assets/mon/k-${S.ao?.nha?.k ?? 'ngoi'}.webp" alt=""><span><b>Kiểu mái và màu nhà</b><small>Ngói, rơm, vảy cá hay cỏ hoa, sơn màu nào cũng được</small></span></button>` : ''}<button class="plain">Đóng</button>`,
    (b) => {
      b.querySelector('.plain').onclick = () => sheet.close();
      const son = b.querySelector('[data-son]');
      if (son)
        son.onclick = () => {
          sheet.close();
          goi.xay.son('nha');
        };
      b.querySelectorAll('[data-nang]').forEach((x) => {
        x.onclick = () => {
          const k = x.dataset.nang;
          hoiTra(
            `Sửa ${R.NANG[k].vi.replace(/^./, (c) => c.toLowerCase())} lên bậc ${R.bac(S, k) + 1}`,
            R.giaNang(S, k),
            () => {
              if (!R.nangCap(S, k)) return;
              snd.big();
              snd.thump();
              bits.burst(SPOT.nha.x, 2.2, SPOT.nha.z + 2.4, 60, ['#ffc23c', '#ff6a3c', '#7fe0d6', '#fff1d6'], {
                out: 3.4,
                up: 4.6,
                size: 0.05,
                life: 1.5,
                g: 6,
              });
              bay();
              chung.drawn = '';
              save();
              moSua(k);
            },
            () => moSua(),
          );
        };
      });
      if (vua)
        b.querySelector(`[data-dong=${vua}]`)?.animate([{ background: '#ffe08a' }, { background: '#fbe6b8' }], 900);
    },
  );
}
/** Việc truyện mới vừa tới làm giờ của mấy thứ tụt xuống: ghi lại, đợi cảnh diễn xong mới báo (baoGiup). */
chung.choGiup = null;
chung.nghiGio = 0;
const tongGio = (v) => v.het ?? v.con;
export function ghiGiup(truoc) {
  const cu = new Map(truoc.map((v) => [v.k, tongGio(v)])),
    L = dangChay(S, gioNay()).filter(
      (v) =>
        cu.get(v.k) - tongGio(v) > 1 && (v.thuong || (['oven', 'vac'].includes(v.k) && R.meGiup(S, v.k).some(Boolean))),
    );
  const mon = L.flatMap((v) =>
    ['oven', 'vac'].includes(v.k)
      ? [v.mon, ...(S[v.k].cho ?? []).map(([k]) => k)].filter((_, i) => R.meGiup(S, v.k)[i])
      : [v.mon],
  );
  chung.choGiup = L.length ? { k: L.map((v) => v.k), mon: [...new Set(mon)].map((k) => R.GOODS[k]) } : null;
}
/** Màn hình đang trống: không bảng, khay hay cảnh nào mở. */
export const manTrong = () =>
  chung.san &&
  !sheet.open &&
  !chung.dang &&
  !chung.nghiTro &&
  !goi.xay.on &&
  !goi.dua.on &&
  !goi.mayAnh.on &&
  !view.film &&
  !chung.vang &&
  !chung.dangBan;
/** Một lần cho mỗi việc: kể tên những thứ vừa được rút giờ, và chữ nổi ngay tại từng thứ còn đang chạy. */
export function baoGiup() {
  const { k, mon } = chung.choGiup,
    L = dangChay(S, gioNay()).filter((v) => k.includes(v.k) && v.thuong);
  chung.choGiup = null;
  hint(
    `Cả nhà xúm vào giúp việc này: ${mon.join(', ').replace(/, ([^,]*)$/, ' và $1')} ${L.length ? 'sẽ xong sớm' : 'xong sớm rồi'}.`,
    6,
  );
  /* các luống cùng giống gộp một dòng, treo phía trên ruộng để không đè chỗ đang gieo */
  const G = Object.values(
      L.reduce((o, v) => {
        (o[v.noi === 'luong' ? v.mon : v.k] ??= []).push(v);
        return o;
      }, {}),
    ),
    soNhom = G.filter((q) => q[0].noi === 'luong').length;
  G.forEach((q, i) =>
    setTimeout(
      () =>
        veTrai(() => {
          const w = dangChay(S, gioNay()).filter((z) => q.some((v) => v.k === z.k)),
            c = w[0] && choViec(w[0]);
          if (!c || !manTrong()) return;
          const ten = R.GOODS[w[0].mon];
          let [x, y] = toScreen(...c),
            chu = `${ten.replace(/^./, (t) => t.toUpperCase())} ${gon(w[0].con)}`;
          if (w[0].noi === 'luong') {
            const P = field.plots.slice(0, S.plots.length).map((f) => toScreen(f.x, 0.25, f.z - 0.9)[1]);
            y = clamp(Math.min(...P) - (soNhom - 1) * 56, 200, innerHeight - 180);
            if (w.length > 1) chu = `${w.length} luống ${ten}, ${gon(w[0].con)}`;
          }
          if (x > 0 && x < innerWidth && y > 90 && y < innerHeight - 60) num(x, y, chu, 'cả nhà giúp');
        }),
      i * 520,
    ),
  );
}
/**
 * Sang chương bốn thì không còn ai giúp: bác Molly nói một lần cho mỗi trại (S.gioThuong), kèm con số thật và cách đỡ
 * chờ sữa.
 */
function noiGioThuong() {
  S.gioThuong = 1;
  save();
  snd.pop();
  const N = R.nhip(S),
    n = 1 + R.bac(S, 'bo'),
    sua = R.giaNang(S, 'bo') !== null;
  open(
    `<div class="speaker">${pic('molly', 'Bác Molly')}<div><h2>Ai về việc nấy</h2><p>Xong tiệc rồi, cả nhà ai cũng có việc riêng, không còn xúm vào giúp cháu như trước nữa.</p></div></div><p>Từ giờ mọi thứ chạy theo giờ thường: Cúc ăn xong chừng ${gioRo(N.bo)} mới có ${n} bình sữa, một mẻ bánh mì chừng ${gioRo(R.gioLam(S, 'banh'))}, một mẻ bánh bí chừng ${gioRo(R.gioLam(S, 'banhbi'))}.</p>${sua ? `<p>Muốn đỡ chờ sữa thì sửa máng cỏ cho Cúc, mỗi lần vắt được ${n + 1} bình.</p><button class="go wide">Xem máng cỏ</button><button class="plain">Để sau</button>` : '<button class="go wide">Nhớ rồi</button>'}`,
    (b) => {
      const p = b.querySelector('.plain');
      if (p) p.onclick = () => sheet.close();
      b.querySelector('.go').onclick = () => {
        sheet.close();
        if (sua) moSua('bo');
      };
    },
  );
}
/* cho các phần nạp trước gọi tới */
Object.assign(goi, { moSua, manTrong, noiGioThuong });
