// Nút ghim trên các hàng và bảng, và thẻ mục tiêu đang ghim ở cột trái màn hình chính. Luật ở ghim.js; kiểu dáng ở khối
// "t3" cuối style.css.
import { boGhim, dangGhim, ghim, ghimDuoc, mucGhim, tachGhim, tenGhim, thieuGhim } from './ghim.js';
export * as LUAT from './ghim.js';

const DINH =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.400 2.200 21.800 9.600 20.300 11.100 19 10.900 15.600 14.300 15.700 17.900 14 19.600 9.700 15.300 4.200 20.800 2.900 21.100 3.200 19.800 8.700 14.300 4.400 10 6.100 8.300 9.700 8.400 13.100 5 12.900 3.700Z"/></svg>';
const so = (n) => Math.round(n).toLocaleString('vi-VN');
/** Nút ghim cho mục k ('lon:guong'). to: nút dài có chữ, dùng trong bảng chi tiết. Không ghim được thì không vẽ gì. */
export function nutGhim(s, k, ten, { to = false, g } = {}) {
  if (!ghimDuoc(s, k, g)) return '';
  const on = dangGhim(s, k);
  return `<button type="button" class="${to ? 'ghimTo' : 'ghimNut'}" data-ghim="${k}" aria-pressed="${on}" aria-label="Ghim ${ten} ra màn hình chính">${DINH}${to ? `<span>${on ? 'Đang ghim ngoài màn hình' : 'Ghim ra màn hình chính'}</span>` : ''}</button>`;
}
/** Một hàng có nút ghim bên phải. Chữ "Xem" nhường chỗ cho nút, cả hàng vẫn bấm được. */
export const coGhim = (s, html, k, ten, g) => {
  const n = html && k ? nutGhim(s, k, ten, { g }) : '';
  return n ? `<div class="coGhim">${html.replace(/<em>(Xem|Mở|Chơi)<\/em>/, '')}${n}</div>` : html;
};

const MUNG = [
  (t) => `${t}: xong! Cả nhà vỗ tay, Ron vỗ to nhất.`,
  (t) => `${t}: xong rồi. Bác Molly đã cắt sẵn một miếng bánh mừng.`,
  (t) => `${t}: xong! Fred đòi đốt pháo, may mà Percy giấu diêm.`,
  (t) => `${t}: xong rồi. Bác Arthur ngắm đi ngắm lại tới ba lần.`,
  (t) => `${t}: xong! Luna bảo nó tự biết là sẽ xong.`,
];

export class TheGhim {
  /**
   * g: S, so (sổ trại), snd, hint, luu, gio(), ranh(): màn hình đang trống, hinh(k), hinhBep(k), hinhTay(k), huy(cấp),
   * tenTay(k), xu (ảnh Sickle), toi(loại, mã): mở đúng chỗ, sheet
   */
  constructor(g, e) {
    this.g = g;
    this.e = e;
    this.cu = '';
    this.mo = e.querySelector('.ghimMo');
    this.bo = e.querySelector('.ghimBo');
    let giu = 0,
      roi = false;
    const tha = () => clearTimeout(giu);
    this.mo.addEventListener('pointerdown', () => {
      roi = false;
      tha();
      giu = setTimeout(() => {
        roi = true;
        this.go();
      }, 650);
    });
    for (const k of ['pointerup', 'pointerleave', 'pointercancel']) this.mo.addEventListener(k, tha);
    this.mo.addEventListener('contextmenu', (ev) => ev.preventDefault());
    this.mo.onclick = () => {
      tha();
      if (roi) {
        roi = false;
        return;
      }
      const o = g.S.ghim;
      if (!o) return;
      g.snd.start();
      g.snd.pop();
      g.toi(...tachGhim(o.k));
    };
    this.bo.onclick = () => {
      g.snd.start();
      this.go();
    };
    g.sheet.addEventListener('click', (ev) => {
      const n = ev.target.closest?.('[data-ghim]');
      if (!n) return;
      ev.stopPropagation();
      this.bam(n.dataset.ghim);
    });
  }
  get boi() {
    return { so: this.g.so, gio: this.g.gio() };
  }
  /** Bấm nút ghim trên một hàng: ghim, hoặc gỡ nếu đang ghim. */
  bam(k) {
    const { g } = this,
      s = g.S;
    if (dangGhim(s, k)) boGhim(s);
    else if (!ghim(s, k, this.boi)) return g.snd.no();
    g.snd.tick();
    g.luu();
    this.ve();
    g.sheet.querySelectorAll('[data-ghim]').forEach((n) => {
      const on = dangGhim(s, n.dataset.ghim),
        t = n.querySelector('span');
      n.setAttribute('aria-pressed', on);
      if (t) t.textContent = on ? 'Đang ghim ngoài màn hình' : 'Ghim ra màn hình chính';
    });
  }
  go() {
    const { g } = this,
      ten = tenGhim(g.S, this.boi);
    if (!g.S.ghim) return;
    boGhim(g.S);
    g.snd.tick();
    g.luu();
    this.ve();
    g.hint(`Đã gỡ ghim ${ten}. Muốn ghim lại thì mở Sổ trại.`, 3.5);
  }
  /** Vẽ lại thẻ. Gọi mỗi giây và sau mỗi lần lưu. */
  ve() {
    const { g, e } = this,
      s = g.S,
      v = mucGhim(s, this.boi);
    if (!v) {
      if (this.cu) {
        this.cu = '';
        e.hidden = true;
      }
      return;
    }
    if (v.xong || v.qua) {
      if (!g.ranh()) return;
      const ten = this.ten && this.k === v.k ? this.ten : tenGhim(s, this.boi);
      boGhim(s);
      g.luu();
      this.cu = '';
      e.hidden = true;
      if (v.xong) {
        g.snd.win();
        g.mung?.(e);
        g.hint(MUNG[(s.day + v.k.length) % MUNG.length](ten), 5);
      } else g.hint(`${ten} đã qua hẹn nên thẻ ghim tự gỡ rồi.`, 4);
      return;
    }
    this.ten = v.loai === 'hog' ? tenGhim(s, this.boi) : v.ten;
    this.k = v.k;
    const hinh = v.cap ? g.huy(v.cap, v.p) : v.mon1 ? g.hinhBep(v.mon1) : g.hinh(v.hinh),
      con = v.xu
        ? `<span>${g.xu}${so(v.xu)}</span>`
        : v.mon
          ? Object.entries(v.mon)
              .slice(0, 3)
              .map(([k, n]) => `<span>${g.hinhBep(k)}${n}</span>`)
              .join('')
          : v.tay
            ? `<span>${g.hinhTay(v.tay[0])}${v.tay[1]}</span>`
            : `<span class="chu">${v.chu ?? ''}</span>`;
    const html = `<span class="gHinh">${hinh}</span><b>${v.ten}</b><small>${con}</small><i class="vach" style="--k:${(v.p * 100).toFixed(0)}%"></i>`;
    if (html === this.cu) return;
    const moi = !this.cu;
    this.cu = html;
    this.mo.innerHTML = html;
    e.hidden = false;
    e.classList.toggle('goi', !!v.du);
    this.mo.setAttribute(
      'aria-label',
      `Đang ghim: ${v.ten}, ${v.tay ? `${g.tenTay(v.tay[0]).toLowerCase()} ${v.tay[1]} lần nữa` : thieuGhim(v)}. Bấm để tới nơi, giữ để gỡ`,
    );
    this.bo.setAttribute('aria-label', `Gỡ ghim ${v.ten}`);
    if (moi) g.khung?.();
  }
}
