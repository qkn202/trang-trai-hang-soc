// Nút nhỏ trên khay hạt: "Gặt N luống", gặt lần lượt xong thì hỏi "Gieo lại". Luật ở gatnhanh.js, việc thật do main.js
// làm (g.gat, g.gieo).
import { gatDuoc, gieoDuoc, luongChin } from './gatnhanh.js';

const LIEM =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 21 11 14M11 14C6 9 9 2 17 3c-5 1-7 5-4 8s6 2 8-1c0 7-6 9-10 4Z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

export class GatNut {
  /**
   * g: S() trại đang mở, ranh() trại đang rảnh tay để bấm, dung() đang bận nên tạm ngừng gặt, gat(i) gặt một luống,
   * het() gặt xong cả lượt, gieo(ds) gieo lại.
   */
  constructor(g) {
    this.g = g;
    this.hang = [];
    this.xong = [];
    this.t = 0;
    this.moi = null;
    this.het = 0;
    const o = (this.o = document.createElement('div'));
    o.id = 'gatNut';
    o.hidden = true;
    o.innerHTML =
      '<button type="button" class="go gatChinh"></button><button type="button" class="gatThoi" aria-label="Thôi, chưa gieo lại" hidden>×</button>';
    document.querySelector('footer').append(o);
    [this.nut, this.thoi] = o.children;
    this.nut.onclick = () => this.bam();
    this.thoi.onclick = () => this.bo();
    addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.moi && !o.hidden) this.bo();
    });
  }
  bo() {
    this.moi = null;
    this.chu = '';
    this.o.hidden = true;
  }
  bam() {
    const s = this.g.S();
    if (!this.g.ranh()) return;
    if (this.moi) {
      const ds = gieoDuoc(s, this.moi);
      this.bo();
      this.g.gieo(ds);
      return;
    }
    if (!gatDuoc(s)) return;
    this.s = s;
    this.hang = luongChin(s);
    this.xong = [];
    this.cach = Math.min(0.22, 1.6 / this.hang.length);
    this.t = 0;
    this.g.dau();
    this.ve(0);
  }
  /** Mỗi khung hình. Đổi trại thì bỏ dở: luống chưa gặt vẫn còn nguyên trên ruộng. */
  ve(dt) {
    const s = this.g.S();
    if (s !== this.s && (this.hang.length || this.moi)) {
      this.hang = [];
      this.moi = null;
    }
    if (this.hang.length) {
      this.o.hidden = true;
      if (this.g.dung() || (this.t -= dt) > 0) return;
      this.t = this.cach;
      const i = this.hang.shift(),
        c = s.plots[i]?.crop;
      if (c && s.plots[i].g >= 1) {
        this.g.gat(i);
        if (!s.plots[i].crop) this.xong.push([i, c]);
      }
      if (!this.hang.length && this.xong.length) {
        this.moi = this.xong;
        this.het = 20;
      }
      if (!this.hang.length) this.g.het();
      return;
    }
    const ranh = this.g.ranh();
    if (this.moi) {
      if (ranh) this.het -= dt;
      if (this.het <= 0 || !gieoDuoc(s, this.moi).length) this.moi = null;
    }
    const n = this.moi ? gieoDuoc(s, this.moi).length : gatDuoc(s) ? luongChin(s).length : 0,
      chu = n && ranh ? `${this.moi ? 'g' : 'c'}${n}` : '';
    if (chu === this.chu) return;
    this.chu = chu;
    this.o.hidden = !chu;
    if (!chu) return;
    this.thoi.hidden = !this.moi;
    this.nut.innerHTML = this.moi
      ? `<span>Gieo lại ${n} luống</span><small>trồng lặp: bớt 1 phần</small>`
      : `${LIEM}<span>Gặt ${n} luống</span>`;
  }
}
