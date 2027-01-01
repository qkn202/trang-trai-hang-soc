// Bảng đơn hàng, báo tin trong bảng
import * as R from '../rules.js';
import { loiDon } from '../loidon.js';
import * as T5 from '../than.js';
import { chung, goi } from './chung.js';
import { $, S, save } from './trangthai.js';
import { owl, snd } from './canh.js';
import { pic, hint, TEN, needRow } from './giaodien.js';
import { sheet } from './bongbong.js';
import { open } from './bang.js';

/** Mùa đông mà thiếu đồ trồng không được: bác Hagrid mở hầm cho mượn. */
export const cauHam = () => {
  const h = R.hangHam(S);
  return h
    ? `Trời lạnh nên cây lớn lâu lắm. Bác Hagrid còn ${Object.entries(h)
        .map(([k, n]) => `${n} ${R.CROPS[k].unit}`)
        .join(' với ')} để dành trong hầm.`
    : '';
};
/** Thẻ lời ở đầu bảng: dính trên cùng một lúc cho kịp đọc rồi thôi dính. Chạm vào thì cất luôn. */
function henThe(e, sec = 3.5) {
  if (!e) return;
  e.onclick = () => {
    e.onclick = null;
    e.classList.add('tan');
    setTimeout(() => e.remove(), chung.calm ? 0 : 180);
  };
  setTimeout(() => {
    if (!e.isConnected || !e.onclick) return;
    if (sheet.scrollTop < 6) {
      e.classList.add('yen');
      return;
    }
    e.classList.add('tan');
    setTimeout(
      () => {
        if (e.onclick) {
          e.classList.add('yen');
          e.classList.remove('tan');
        }
      },
      chung.calm ? 0 : 260,
    );
  }, sec * 1000);
}
/**
 * Báo tin: bảng đang mở thì tin nằm ngay trong bảng, vì chữ nhắc ở ngoài bị bảng che. ai: người nói. mung: rắc giấy
 * màu.
 */
export function bao(chu, sec = 4, { ai = null, mung = false } = {}) {
  if (!sheet.open) {
    hint(ai && /^\p{Ll}/u.test(chu) ? `${TEN[ai]} ${chu}` : chu, sec);
    return;
  }
  /* ngoài bảng không có tên người nói đứng trước, nên câu bắt đầu bằng chữ thường thì thêm tên vào */
  const B = $('#sheetBody');
  B.querySelector('.camOn')?.remove();
  const e = document.createElement('div');
  e.className = 'camOn';
  e.setAttribute('role', 'status');
  e.innerHTML = `${ai ? pic(ai, TEN[ai]) : ''}<p>${ai ? `<b>${TEN[ai]}</b> ` : ''}</p>`;
  e.lastChild.append(chu);
  B.querySelector('.x').after(e);
  if (mung && !chung.calm) {
    const g = document.createElement('span');
    g.className = 'giay';
    g.innerHTML = Array.from(
      { length: 18 },
      (_, i) =>
        `<i style="--x:${Math.round(Math.random() * 200 - 100)}px;--y:${-30 - Math.round(Math.random() * 60)}px;--q:${Math.round(Math.random() * 540)}deg;left:${12 + i * 4.4}%"></i>`,
    ).join('');
    e.append(g);
    setTimeout(() => g.remove(), 1500);
  }
  henThe(e, sec);
}
export function nhayDong(sel) {
  const d = sel && $('#sheetBody')?.querySelector(sel);
  if (d) {
    d.classList.remove('vuaGiao');
    void d.offsetWidth;
    d.classList.add('vuaGiao');
  }
}
/** Đang thiếu sữa cho các đơn, tính cả sữa để nướng bánh và nấu kẹo, mà đủ tiền sửa máng cỏ cho Cúc thì nên mách. */
export function nenMang() {
  const g = R.giaNang(S, 'bo');
  if (S.stage < 1 || g === null || S.xu < g) return false;
  const can = [S.order, ...(S.cho ?? [])].reduce(
    (n, o) =>
      n +
      Object.entries(o?.need ?? {}).reduce(
        (m, [k, q]) =>
          m +
          (k === 'sua'
            ? q
            : R.RECIPES[k]?.need.sua
              ? R.RECIPES[k].need.sua * Math.max(0, q - (S.bag[k] ?? 0) - R.trongLo(S, k))
              : 0),
        0,
      ),
    0,
  );
  return can > S.bag.sua + (S.cow.milk ? 1 + R.bac(S, 'bo') : 0);
}
const theMang = () =>
  nenMang()
    ? `<button class="row" data-mang>${pic('sua')}<span><b>Hay thiếu sữa?</b><small>Sửa máng cỏ cho Cúc, mỗi lần vắt được ${2 + R.bac(S, 'bo')} bình. Giá ${R.giaNang(S, 'bo').toLocaleString('vi-VN')} Sickle.</small></span><i class="nhan">Xem</i></button>`
    : '';
function theHam() {
  const h = R.hangHam(S);
  if (!h) return '';
  return `<div class="row" data-dong="ham">${pic('hagrid', 'Bác Hagrid')}<span><b>Bác Hagrid mở hầm</b><small>Trời lạnh thế này cây lớn lâu lắm. Bác còn ${Object.entries(
    h,
  )
    .map(([k, n]) => `${n} ${R.CROPS[k].unit}`)
    .join(' với ')} để dành, cháu lấy mà dùng.</small></span><button class="go" data-ham>Nhận</button></div>`;
}
/** Mở bảng đơn rồi đưa đúng dòng vừa bấm vào giữa bảng và nháy sáng, khỏi phải cuộn tìm. */
export function moDongDon(dong) {
  snd.start();
  openOrder();
  const sel = `[data-dong="${dong}"]`;
  $('#sheetBody').querySelector(sel)?.scrollIntoView({ block: 'center' });
  setTimeout(() => nhayDong(sel), 260);
}
export function openOrder(vua) {
  const o = S.order,
    ok = R.ready(S),
    who = o.who ?? 'molly',
    phanPhu =
      !R.duSang(S, 'lon') && !R.duSang(S, 'qua') && S.cho?.some((_, i) => R.duCho(S, i))
        ? `${goi.donKhac()}${goi.donSang()}`
        : `${goi.donSang()}${goi.donKhac()}`;
  const veLai = (dong) => {
    const y = sheet.scrollTop;
    openOrder(dong);
    sheet.scrollTop = y;
  };
  const cam = chung.vuaGiao
    ? `<div class="camOn" role="status">${pic(chung.vuaGiao[0], TEN[chung.vuaGiao[0]])}<p><b>${TEN[chung.vuaGiao[0]]}</b> ${chung.vuaGiao[1]}</p></div>`
    : '';
  chung.vuaGiao = null;
  if (chung.gioiDang === null && !(!S.than && T5.kemDep(S, o))) {
    const q = goi.haiCach.gioi(S);
    if (q) {
      chung.gioiDang = q;
      S.haiCach = 1;
      save();
    }
  }
  const gioiLay = chung.gioiDang ?? '';
  open(
    `${cam}<div class="speaker">${pic(who, TEN[who])}<div><h2>${TEN[who]}${goi.theMam(o)}${goi.theTim(o)}</h2><p>${loiDon(o)}</p></div></div><div class="row" data-dong="chinh"><span style="display:flex;flex-wrap:wrap;gap:6px 16px">${needRow(o)}${goi.nhuDep(o)}${goi.choLau(o)}</span></div>${!S.than && T5.kemDep(S, o) ? `<p class="nhoDep">Kèm thêm món có trái tim thì ${TEN[who].replace(/^Bác/, 'bác')} vui, thân rồi sẽ kể chuyện riêng. Tiền vẫn như cũ.</p>` : ''}<button class="go wide" ${ok || o.viec ? '' : 'disabled'}>${ok ? `${o.viec ? 'Xong việc' : 'Giao hàng'}, nhận ${R.tien(S, o)} Sickle` : o.viec ? (o.viec[0] === 'lun' ? 'Chỉ chỗ thần lùn' : 'Làm luôn') : `Chưa đủ hàng (trả ${R.tien(S, o)} Sickle)`}</button>${ok ? goi.nutDep(o, -1, 'wide') : ''}${ok ? goi.nutChon(o, -1, 'wide') : goi.haiCach.noi(S, o)}${gioiLay}${!ok && R.doiDuoc(S, -1) ? '<button class="plain" data-doi="-1">Đổi đơn khác</button>' : ''}${R.cuNghi(S) && !o.id ? `<p class="nhoDep">${goi.LOI_CU_NGHI()}</p>` : ''}${R.dangGiup(S) && !ok ? `<p class="nhoDep">${S.story < R.CHUONG2 ? 'Người nhà về tới đâu xúm vào giúp tới đó: cây, sữa, trứng với món cho việc này chỉ vài phút là xong.' : 'Cả nhà lén giúp một tay: cây với món cho việc này chỉ vài phút là xong.'}</p>` : ''}${theHam()}${theMang()}${phanPhu}${R.nangMo(S) ? '<button class="row" id="suaSang"><span><b>Sửa sang Hang Sóc</b><small>Lò gạch, mương nước, chuồng cú và ba thứ nữa</small></span><i class="nhan">Xem</i></button>' : ''}`,
    (b) => {
      henThe(b.querySelector('.camOn'));
      if (vua) nhayDong(`[data-dong="${vua}"]`);
      const mg = b.querySelector('[data-mang]');
      if (mg) mg.onclick = () => goi.moSua('bo');
      const ham = b.querySelector('[data-ham]');
      if (ham)
        ham.onclick = () => {
          const h = R.xinHam(S);
          if (!h) return;
          snd.win();
          chung.drawn = '';
          save();
          veLai('chinh');
          bao(
            `cho cháu ${Object.entries(h)
              .map(([k, n]) => `${n} ${R.CROPS[k].unit}`)
              .join(' với ')}. Lấy mà dùng!`,
            4,
            { ai: 'hagrid' },
          );
        };
      b.querySelectorAll('[data-cho]').forEach((x) => {
        x.onclick = () => {
          const i = +x.dataset.cho;
          goi.giaoDon(i);
          veLai(`cho-${i}`);
        };
      });
      b.querySelectorAll('[data-dep]').forEach((x) => {
        x.onclick = () => {
          const i = +x.dataset.dep,
            r = goi.giaoDep(i);
          if (!r) return snd.no();
          if (r.moc !== null) return goi.keThan(r);
          veLai(i < 0 ? 'chinh' : `cho-${i}`);
        };
      });
      b.querySelectorAll('[data-chon]').forEach((x) => {
        x.onclick = () => {
          const i = x.dataset.chon;
          snd.pop();
          chung.khayNl = chung.khayNl === i ? null : i;
          veLai();
          const k = $('#sheetBody').querySelector('.khayNl');
          if (k) {
            /* chỉ cuộn trong bảng: scrollIntoView kéo cả trang game lên theo */
            const r = k.getBoundingClientRect(),
              v = sheet.getBoundingClientRect(),
              y = Math.min(r.bottom - v.bottom + 14, r.top - v.top - 130);
            if (y > 0) sheet.scrollBy({ top: y, behavior: chung.calm ? 'auto' : 'smooth' });
          }
          (k?.querySelector('button') ?? $('#sheetBody').querySelector(`[data-chon="${i}"]`))?.focus({
            preventScroll: true,
          });
        };
      });
      b.querySelectorAll('[data-nl]').forEach((x) => {
        x.onclick = () => {
          const c = x.closest('[data-khay]').dataset.khay,
            i = c === 'lon' ? c : +c,
            k = x.dataset.nl;
          if (i === -1 && o.id) {
            chung.khayNl = null;
            sheet.close();
            goi.give(k);
            return;
          }
          const r = k === 'qua' ? goi.giaoLay(i) : goi.giaoNl(i, k);
          if (!r) return snd.no();
          chung.khayNl = null;
          if (r.moc != null) return goi.keThan(r);
          veLai(i === 'lon' ? 'sang' : i < 0 ? 'chinh' : `cho-${i}`);
        };
      });
      b.querySelectorAll('[data-sang]').forEach((x) => {
        x.onclick = () => {
          const k = x.dataset.sang;
          if (k === 'qua') {
            sheet.close();
            goi.giaoLon(k);
            return;
          }
          goi.giaoLon(k);
          veLai('sang');
        };
      });
      b.querySelectorAll('[data-doi]').forEach((x) => {
        x.onclick = () => {
          if (!R.doiDon(S, +x.dataset.doi)) return;
          snd.pop();
          owl.fly();
          chung.drawn = '';
          save();
          veLai(+x.dataset.doi < 0 ? 'chinh' : `cho-${+x.dataset.doi}`);
          const c = R.conDoi(S);
          bao(
            c ? `Cú mang đơn khác tới. Hôm nay còn đổi được ${c} lần.` : 'Cú mệt rồi, mai mới đổi đơn được tiếp.',
            3.5,
          );
        };
      });
      const ss = b.querySelector('#suaSang');
      if (ss) ss.onclick = () => goi.moSua();
      b.querySelector('.go').onclick = () => {
        if (ok && !o.id) {
          goi.give();
          veLai('chinh');
          return;
        }
        sheet.close();
        if (ok) goi.give();
        else if (o.viec[0] === 'mua') goi.moPhep();
        else if (o.viec[0] === 'lun') goi.chiLun();
        else if (o.viec[0] === 'gat') hint('Luống nào chín cũng tính. Lúa mì là nhanh nhất.', 5);
        else goi.xay.open();
      };
    },
  );
}
