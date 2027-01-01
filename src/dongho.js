// Đồng hồ chín kim nhà Weasley: tấm hình vẽ tay làm mặt, kim và chữ dựng bằng SVG để quay được.
import { DONGHO } from './hinh.js';
import { NHA9, CHO, O_NHA } from './rules.js';

/** Chín người con nhà Weasley, thêm Fleur và chính người chơi sau chương bốn. */
const KIM_DU = [...NHA9, ['fleur', 'Fleur'], ['chau', 'Cháu']];

const goc = (p) => p * 40,
  MAT = Object.fromEntries(
    ['molly', 'arthur', 'bill', 'charlie', 'percy', 'fred', 'george', 'ron', 'ginny', 'fleur'].map((k) => [
      k,
      `mat-${k}`,
    ]),
  );
/** Nhiều kim cùng trỏ một chỗ thì xếp thành quạt ba hàng. Ai ở nhà thì khuôn mặt to hơn. */
function xep(kim) {
  const by = {};
  KIM_DU.forEach(([k]) => {
    if (kim[k] !== undefined) (by[kim[k]] ??= []).push(k);
  });
  const L = {};
  for (const [p, a] of Object.entries(by)) {
    const n = a.length,
      nha = +p === O_NHA,
      to = nha ? ([0, 1.3, 0.95, 0.9, 0.9][n] ?? 0.7) : n < 3 ? 0.85 : 0.7;
    let i = 0;
    for (const [r, cho] of n < 3
      ? [[nha ? 50 : 54, 2]]
      : nha && n < 5
        ? [
            [56, 2],
            [31, 2],
          ]
        : n > 9
          ? [
              [59, 5],
              [41, 4],
              [24, 2],
            ]
          : [
              [57, 4],
              [39, 3],
              [22, 2],
            ]) {
      const m = Math.min(cho, n - i),
        b = (26 * to + 1.5) / r;
      for (let q = 0; q < m; q++) L[a[i + q]] = { a: goc(+p) + (q - (m - 1) / 2) * b * 57.3, r, to };
      i += m;
    }
  }
  return L;
}
export class DongHo {
  constructor(root) {
    this.root = root;
    const { cx, cy, r, tl } = DONGHO;
    this.at = {};
    root.innerHTML = `<div class="dh"><img loading="lazy" src="assets/dongho.webp" alt="Đồng hồ chín kim nhà Weasley"><svg viewBox="-100 -100 200 200" style="left:${(cx - r) * 100}%;top:${(cy - r / tl) * 100}%;width:${r * 200}%"><defs><linearGradient id="dg" x1="0" x2="1"><stop offset="0" stop-color="#f6d98a"/><stop offset=".5" stop-color="#c8923a"/><stop offset="1" stop-color="#8a5a1e"/></linearGradient><clipPath id="dc"><circle r="11"/></clipPath></defs>
      ${CHO.map((t, i) => {
        const a = (goc(i) * Math.PI) / 180,
          x = Math.sin(a) * 78,
          y = -Math.cos(a) * 80 + 1,
          w = t.split(' '),
          two = w.length > 1;
        return `<text x="${x}" y="${y + (two ? -2 : 4)}" class="${i === O_NHA ? 'nha' : ''}">${two ? `<tspan x="${x}">${w[0]}</tspan><tspan x="${x}" dy="12.500">${w.slice(1).join(' ')}</tspan>` : t}</text>`;
      }).join(
        '',
      )}<text class="oLang" x="31" y="-81" style="display:none;font-size:10.500px;fill:#4d6b2c" transform="rotate(21 31 -81)">Ở làng</text>
      <g>${KIM_DU.map(([k]) => `<g data-k="${k}" class="kim"><g class="can"><path d="M-2.200 6 L-1.300 -10 L-.9 -100 L.9 -100 L1.300 -10 L2.200 6 Q0 10 -2.200 6Z" fill="url(#dg)" stroke="#5a3414" stroke-width=".7"/></g></g>`).join('')}</g><circle r="6" fill="url(#dg)" stroke="#5a3414"/><circle r="2" fill="#5a3414"/><g>${KIM_DU.map(([k, ten]) => `<g data-k="${k}" class="kim"><g class="mat"><circle r="13" fill="url(#dg)" stroke="#5a3414" stroke-width="1"/><circle r="11" class="nen"/>${MAT[k] ? `<image href="assets/${MAT[k]}.webp" x="-11" y="-11" width="22" height="22" clip-path="url(#dc)"/>` : ''}${k === 'chau' ? '<path d="M0-7.500 2.200-2.600 7.500-2 3.500 1.600 4.700 7 0 4.200-4.700 7-3.500 1.600-7.500-2-2.200-2.600Z" fill="#d9822b"/>' : `<text class="chu" y="4.500">${ten[0]}</text>`}<title>${ten}</title></g></g>`).join('')}</g></svg></div><div class="dhloi"><b></b><p></p></div>`;
    this.b = root.querySelector('.dhloi b');
    this.p = root.querySelector('.dhloi p');
  }
  /** Đặt kim ngay, không quay. quen: những người đã về, lộ mặt thật; người chưa về chỉ có chữ cái. */
  set(kim, quen) {
    this.kim = { ...kim };
    this.quen = new Set(quen ?? KIM_DU.map(([k]) => k).filter((k) => kim[k] === O_NHA));
    this.draw(false);
  }
  draw(anim) {
    const L = xep(this.kim),
      moi = {};
    for (const g of this.root.querySelectorAll('.kim')) {
      const k = g.dataset.k;
      g.style.display = L[k] ? '' : 'none';
      if (!L[k]) continue;
      const { a, r, to: co } = L[k],
        old = this.at[k] ?? a,
        to = moi[k] ?? (anim ? old + ((((a - old) % 360) + 540) % 360) - 180 : a);
      moi[k] = to;
      g.style.transition = anim ? '' : 'none';
      g.style.transform = `rotate(${to}deg)`;
      const m = g.querySelector('.mat');
      if (m) {
        m.style.transition = anim ? '' : 'none';
        m.style.transform = `translateY(${-r}px) rotate(${-to}deg) scale(${co})`;
      } else g.querySelector('.can').style.transform = `scaleY(${(r - 11 * co) / 100})`;
      g.classList.toggle('quen', this.quen.has(k));
    }
    this.at = moi;
  }
  /** Quay kim của một người: rung lên rồi chạy một vòng về chỗ mới. */
  spin(k, pos) {
    this.kim[k] = pos;
    if (pos === O_NHA) this.quen.add(k);
    this.at[k] = (this.at[k] ?? 0) - 360;
    for (const g of this.root.querySelectorAll(`[data-k=${k}]`)) {
      g.parentNode.append(g);
      g.classList.add('sang');
      setTimeout(() => g.classList.remove('sang'), 2600);
    }
    this.draw(true);
  }
  /** Chữ nhỏ "Ở làng" tự viết thêm lên mặt sau khi truyện một năm của làng xong. */
  lang(on) {
    this.root.querySelector('.oLang').style.display = on ? '' : 'none';
  }
  say(b, p = '') {
    this.b.textContent = b;
    this.p.textContent = p;
  }
  open() {
    this.root.hidden = false;
    this.root.style.pointerEvents = '';
    this.root.animate([{ opacity: 0 }, { opacity: 1 }], 260);
    this.root.querySelector('.dh').animate([{ transform: 'scale(.8) rotate(-3deg)' }, { transform: 'none' }], {
      duration: 420,
      easing: 'cubic-bezier(.2,1.4,.4,1)',
    });
  }
  close() {
    if (this.root.hidden) return;
    this.root.style.pointerEvents = 'none'; // đang mờ dần thì nhường chạm cho trại
    this.root.animate([{ opacity: 1 }, { opacity: 0 }], 220).onfinish = () => {
      this.root.hidden = true;
    };
  }
}
