// Khuấy vạc bằng ngón tay: ba vòng ngược chiều kim đồng hồ trên mặt vạc nhìn từ trên xuống. Chỉ lo phần vẽ và cảm giác
// tay, luật nằm ở viecdat.js.
const MAU = { keo: ['#8a3fb8', '#c77be8'], nuoc: ['#b83262', '#f08aa8'], sup: ['#c9822b', '#f6c667'] },
  TRON = Math.PI * 2;
/** Hermione nói một câu lúc khuấy xong, mỗi ngày một câu. */
export const LOI_KHUAY = [
  'Đúng ba vòng. Cậu đếm thầm, tớ thấy môi cậu nhép kìa.',
  'Mịn lắm! Neville phải làm chảy sáu cái vạc mới khuấy được thế này.',
  'Thầy Snape mà thấy thì cũng chỉ hừ một tiếng. Thế là khen đấy.',
  'Thơm chưa! Ron đứng ngửi từ nãy tới giờ.',
  'Nghe kìa, vạc kêu lục bục đều như đồng hồ. Vậy là chín tới.',
  'Sách ghi khuấy ba vòng. Tớ đọc ba lần cho chắc rồi.',
];
export const theKhuay = (k) => {
  const [toi, sang] = MAU[k] ?? MAU.keo;
  return `<div class="khuay" data-khuay tabindex="0" role="button" aria-label="Khuấy vạc ba vòng ngược chiều kim đồng hồ. Bấm mũi tên trái để khuấy.">
  <svg viewBox="0 0 220 220" aria-hidden="true"><circle cx="110" cy="110" r="102" fill="none" stroke="rgba(58,34,20,.16)" stroke-width="8"/><circle class="vong" cx="110" cy="110" r="102" fill="none" stroke="#ffb52e" stroke-width="8" stroke-linecap="round" pathLength="100" stroke-dasharray="0 100" transform="rotate(-90 110 110) scale(1 -1) translate(0 -220)"/>
    <circle cx="110" cy="110" r="90" fill="#3b4149"/><circle cx="110" cy="110" r="90" fill="none" stroke="#6b7480" stroke-width="5"/><circle cx="110" cy="110" r="76" fill="${toi}"/>
    <g class="mat" fill="none" stroke="${sang}" stroke-width="7" stroke-linecap="round" opacity=".8"><path d="M110 58a52 52 0 0 0-52 52"/><path d="M110 162a52 52 0 0 0 52-52"/><path d="M84 110a26 26 0 0 0 26 26"/><path d="M136 110a26 26 0 0 0-26-26"/><circle cx="72" cy="78" r="4" fill="${sang}"/><circle cx="146" cy="148" r="5" fill="${sang}"/><circle cx="150" cy="82" r="3" fill="${sang}"/></g>
    <g class="chi" fill="none" stroke="#fff6dc" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M166.400 89.500A60 60 0 1 0 166.400 130.500"/><path d="M152.600 138.500 166.400 130.500 171.900 145.500"/></g>
    <g class="muoi"><path d="M150 110H214" stroke="#7a4a22" stroke-width="13" stroke-linecap="round"/><path d="M150 110H214" stroke="#c98a4b" stroke-width="7" stroke-linecap="round"/><ellipse cx="146" cy="110" rx="19" ry="13" fill="#c98a4b" stroke="#7a4a22" stroke-width="4"/></g></svg>
  <div><b>Khuấy ba vòng</b><p role="status">Đặt tay lên thìa rồi xoay ngược chiều kim đồng hồ.</p></div></div>`;
};
/** Nối tay vào mặt vạc. nac: mỗi nửa vòng. sai: khuấy xuôi chiều. xong: đủ ba vòng, trả về câu để hiện. */
export function noiKhuay(e, { vong = 3, nac, xong }) {
  const s = e.querySelector('svg'),
    p = e.querySelector('p'),
    V = e.querySelector('.vong'),
    M = e.querySelector('.mat'),
    T = e.querySelector('.muoi'),
    noi = (t) => {
      if (p.textContent !== t) p.textContent = t;
    };
  let goc = null,
    tay = null,
    tong = 0,
    nguoc = 0,
    nua = 0,
    het = false,
    dat = 0;
  const ve = () => {
    V.setAttribute('stroke-dasharray', `${Math.min(100, (tong / (vong * TRON)) * 100)} 100`);
    M.setAttribute('transform', `rotate(${(-tong * 57.3 * 0.8).toFixed(1)} 110 110)`);
    T.setAttribute('transform', `rotate(${(dat * 57.3).toFixed(1)} 110 110)`);
  };
  const them = (d) => {
    if (het) return;
    e.classList.add('dang');
    if (d < 0) {
      tong -= d;
      nguoc = 0;
      const n = Math.floor(tong / Math.PI);
      if (n > nua) {
        nua = n;
        nac?.(n);
      }
      const v = Math.floor(tong / TRON);
      noi(v < 1 ? 'Đúng rồi, cứ thế nhé.' : v < vong ? `Được ${v} vòng rồi, còn ${vong - v} vòng nữa.` : '');
      if (tong >= vong * TRON) {
        het = true;
        e.classList.add('xong');
        noi(xong() ?? '');
      }
    } else if ((nguoc += d) > 1.3) noi('Ngược chiều kim đồng hồ cơ! Xuôi chiều là nó sôi trào đấy.');
    ve();
  };
  const g = (q) => {
    const r = s.getBoundingClientRect(),
      x = q.clientX - r.left - r.width / 2,
      y = q.clientY - r.top - r.height / 2;
    return Math.hypot(x, y) < r.width * 0.07 ? null : Math.atan2(y, x);
  };
  s.addEventListener('pointerdown', (q) => {
    if (het) return;
    q.preventDefault();
    try {
      s.setPointerCapture(q.pointerId);
    } catch {
      /* bỏ qua */
    }
    tay = q.pointerId;
    goc = g(q);
    if (goc !== null) {
      dat = goc;
      ve();
    }
  });
  s.addEventListener('pointermove', (q) => {
    if (tay !== q.pointerId || het) return;
    for (const c of q.getCoalescedEvents?.().length ? q.getCoalescedEvents() : [q]) {
      const a = g(c);
      if (a === null) {
        goc = null;
        continue;
      }
      if (goc !== null) {
        const d = Math.atan2(Math.sin(a - goc), Math.cos(a - goc));
        dat = a;
        if (Math.abs(d) < 1.6) them(d);
      }
      goc = a;
    }
  });
  for (const k of ['pointerup', 'pointercancel'])
    s.addEventListener(k, (q) => {
      if (tay === q.pointerId) {
        tay = null;
        goc = null;
      }
    });
  e.addEventListener('keydown', (q) => {
    if (!['ArrowLeft', 'Enter', ' '].includes(q.key)) return;
    q.preventDefault();
    dat -= Math.PI / 4;
    them(-Math.PI / 4);
  });
  ve();
}
