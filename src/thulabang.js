// Bảng của mấy con vật lạ: thẻ từng con (cho ăn, chuyện đã nghe) và trang sưu tầm trong Sổ trại. Chỉ tải cùng lúc với
// hình của chúng.
import { GOODS } from './rules.js';
import { RONG_VE, THU, canhKe, canhThu, choAn, coThu, duAn, noThu, rongGhe, rongO, soThu, thuCua } from './thula.js';
import { ngayTrai } from './cap.js';
import { buoc5 } from './hogluat.js';
import { TRUYEN } from './thulachu.js';

const mat = (id) => `assets/thula/${id}-dung.webp`,
  hoa = (t) => t.replace(/^./, (c) => c.toUpperCase());
export class BangThu {
  /** g: { S, open, sheet, snd, hint, icon, ten, luu, tim, thuLa, veSo } */
  constructor(g) {
    this.g = g;
  }
  loi(id, k) {
    const L = TRUYEN[id][k];
    this.luot = (this.luot ?? Math.floor(Math.random() * 3)) + 1;
    return L[this.luot % L.length];
  }
  tim(id) {
    const n = canhThu(this.g.S, id);
    return `<p class="timLon" aria-label="${n} trên 3 tim">${[0, 1, 2].map((i) => (i < n ? this.g.tim : this.g.tim.replace('class="traiTim"', 'class="traiTim rong"'))).join('')}</p>`;
  }
  /** Còn gì nữa thì có chuyện mới. */
  ke(id) {
    const k = canhKe(this.g.S, id);
    return !k
      ? 'Đã nghe đủ ba chuyện của nó.'
      : k.doi && !k.bua
        ? `Chuyện kế tiếp kể ${k.doi}.`
        : k.bua
          ? `Cho ăn ${k.bua} bữa nữa thì có chuyện mới.`
          : 'Có chuyện mới đang chờ ở sân.';
  }
  chuyen(id) {
    const s = this.g.S;
    return TRUYEN[id].canh
      .slice(0, canhThu(s, id))
      .map(
        (c) =>
          `<details class="chuyen"><summary><span class="mat2">${[...new Set(c.loi.map(([t]) => t))]
            .slice(0, 2)
            .map((t) => `<img src="${this.g.icon(t) ?? `assets/mat-${t}.webp`}" alt="">`)
            .join(
              '',
            )}</span><b>${c.ten}</b></summary>${c.loi.map(([t, l]) => `<p><b>${this.g.ten(t)}:</b> ${l}</p>`).join('')}</details>`,
      )
      .join('');
  }
  /**
   * Bé rồng đang ở đâu: trai, leu (Lều Hét), xa (Romania), ghe (hôm bay về chơi). Lời nằm trong tệp của chương tám nên
   * chỉ tải khi nó đã rời trại lần đầu.
   */
  rongDau() {
    const s = this.g.S,
      o = rongO(s);
    return o === 'trai' && buoc5(s) >= RONG_VE ? 'ghe' : o;
  }
  async taiRong() {
    if (this.rongLoi || this.rongDau() === 'trai') return;
    try {
      this.rongLoi = (await import('./hogtruyen8.js')).RONG_LOI;
    } catch (e) {
      console.warn('chưa tải được lời của bé rồng', e);
    }
  }
  rongCau(o = this.rongDau()) {
    const L = this.rongLoi?.[o];
    return L
      ? L[ngayTrai(this.g.S) % L.length]
      : ({ leu: 'Bé rồng đang trốn trong Lều Hét.', xa: 'Bé rồng đang ở Romania.', ghe: 'Bé rồng về chơi hôm nay.' }[
          o
        ] ?? '');
  }
  /** Thẻ bé rồng, mở từ Lều Hét, từ việc của làng hoặc từ sổ. Chưa có rồng thì nói là chưa. */
  async moRong(tu = {}) {
    await this.taiRong();
    if (!coThu(this.g.S, 'rong'))
      return this.g.open(
        `<div class="dauLon thuLa"><img class="bongDen" src="${mat('rong')}" alt=""><h2>Chưa có ai ở nhà</h2></div><p>${hoa(thuCua('rong').can())}.</p><button class="plain">Đóng</button>`,
        (b) => {
          b.querySelector('.plain').onclick = () => this.g.sheet.close();
        },
      );
    this.moThu('rong', { ...tu, daTai: true });
  }
  /** Thẻ của một con. moi: vừa tới. ve: mở từ trang sưu tầm nên có nút quay lại. */
  moThu(id, { moi = false, ve = false, daTai = false } = {}) {
    if (id === 'rong' && !daTai && !this.rongLoi && this.rongDau() !== 'trai') return void this.moRong({ moi, ve });
    const s = this.g.S,
      c = thuCua(id),
      [g, n] = c.an,
      no = noThu(s, id),
      co = s.bag[g] ?? 0,
      o = id === 'rong' ? this.rongDau() : 'trai',
      xa = o === 'xa',
      ghe = rongGhe(s),
      cau =
        o === 'trai'
          ? ''
          : `<p class="rongO"><b>${{ leu: 'Đang ở Lều Hét', xa: `Đang ở Romania, còn ${ghe} ngày nữa ghé chơi`, ghe: 'Hôm nay về chơi' }[o]}</b><br>${this.rongCau(o)}</p>`;
    this.g.open(
      `<div class="dauLon thuLa"><img src="${mat(id)}" alt=""><h2>${c.ten}${moi ? '<em class="the">Mới tới</em>' : ''}</h2>${this.tim(id)}</div>${cau || `<p>${TRUYEN[id].ta}</p>`}
      ${xa ? '' : `<div class="row"><img src="${this.g.icon(g)}" alt=""><span><b>${no ? 'Hôm nay ăn rồi' : `Mỗi ngày ${n} ${GOODS[g].toLowerCase()}`}</b><small>${no ? 'Mai lại đói' : `Trong kho có ${co}`}. ${this.ke(id)}</small></span></div>`}
      ${no || xa ? '' : `<button class="go wide" ${duAn(s, id) ? '' : 'disabled'}>${duAn(s, id) ? 'Cho ăn' : `Thiếu ${n - co} ${GOODS[g].toLowerCase()}`}</button>`}${this.chuyen(id)}<button class="plain">${ve ? 'Về trang sinh vật' : 'Đóng'}</button>`,
      (b) => {
        const a = b.querySelector('.go');
        if (a) a.onclick = () => this.choAn(id);
        b.querySelector('.plain').onclick = () => {
          this.g.snd.pop();
          if (ve) this.moSo();
          else this.g.sheet.close();
        };
      },
    );
  }
  choAn(id) {
    const s = this.g.S;
    if (!choAn(s, id)) return;
    const leu = id === 'rong' && rongO(s) === 'leu';
    this.g.luu();
    this.g.sheet.close();
    if (!leu) this.g.thuLa()?.an(id);
    /* nó ở Lều Hét thì trong sân không có ai để cúi xuống ăn */
    this.g.snd.win();
    const k = canhKe(s, id);
    this.g.hint(`${this.loi(id, 'an')}${k && !k.bua && !k.doi ? ' Hình như có chuyện mới.' : ''}`, 4.5);
  }
  vuot(id) {
    return this.loi(id, 'vuot');
  }
  /** Trang sưu tầm: con đã tới thì mở được thẻ, con chưa tới chỉ thấy bóng và một lời gợi. */
  moSo() {
    const s = this.g.S;
    this.g.open(
      `<h2>Sinh vật huyền bí</h2><p>Đã có ${soThu(s)} trên ${THU.length} con về ở. Mỗi ngày cho ăn một bữa thì nó quen trại hơn, và cả nhà lại có chuyện để kể.</p>${THU.map((c) => (coThu(s, c.id) ? `<button class="row dt ${noThu(s, c.id) ? 'du' : ''} thuHang" data-thu="${c.id}"><img src="${mat(c.id)}" alt=""><span><b>${c.ten}</b><small>${c.loai}. ${c.id === 'rong' && rongO(s) !== 'trai' ? { leu: 'Đang ở Lều Hét', xa: `Đang ở Romania, ${rongGhe(s)} ngày nữa ghé chơi` }[rongO(s)] : this.ke(c.id)}</small></span><em>${noThu(s, c.id) ? 'Đã no' : 'Xem'}</em></button>` : `<div class="row dt khoa thuHang"><img class="bongDen" src="${mat(c.id)}" alt=""><span><b>Chưa gặp</b><small>${c.moi} ${hoa(c.can())}.</small></span></div>`)).join('')}<button class="plain">Về sổ trại</button>`,
      (b) => {
        b.querySelectorAll('[data-thu]').forEach((x) => {
          x.onclick = () => {
            this.g.snd.pop();
            this.moThu(x.dataset.thu, { ve: true });
          };
        });
        b.querySelector('.plain').onclick = () => this.g.veSo();
      },
    );
  }
}
