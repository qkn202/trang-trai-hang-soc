// Màn gói bánh chưng: ba cái, mỗi cái bốn bước xếp lá, đổ nếp, rải đậu, buộc lạt. Làm khéo thì bánh vuông, vụng thì
// bánh méo; chỉ khác cái hình, ăn như nhau.
const BUOC = [
  ['Xếp lá', 'Lá đang xoay. Chạm khi lá nằm thẳng trong khuôn.', 'Đặt lá'],
  ['Đổ nếp', 'Giữ nút để đổ, thả ra khi nếp chạm vạch vàng.', 'Giữ để đổ'],
  ['Rải đậu', 'Giữ nút để rải, thả ra khi đậu chạm vạch vàng.', 'Giữ để rải'],
  ['Buộc lạt', 'Chạm bốn nút lạt theo thứ tự sáng lên.', ''],
];
const MEO = [
    'Bánh này năm góc. Ron bảo góc thừa là lộc.',
    'Hơi tròn. Con dê nhìn nó rất trìu mến.',
    'Nghiêng một bên, như Hang Sóc vậy.',
  ],
  VUONG = ['Vuông bốn góc!', 'Hermione đo thử: không lệch chút nào.', 'Đẹp như trong thư cô Mai tả.'];
/** Hình cái bánh gói xong. */
export const hinhBanh = (dep, i = 0) => {
  const d = dep
    ? 'M22 22h76v76H22Z'
    : [
        'M20 34 58 16 102 40 92 98 30 94Z',
        'M60 16c30-2 46 18 44 44-2 28-20 44-46 42-28-2-44-18-40-46 4-24 18-38 42-40Z',
        'M34 18 104 30 90 100 18 90Z',
      ][i % 3];
  return `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="${d}" fill="#4f8a3c" stroke="#2f5d27" stroke-width="4" stroke-linejoin="round"/><path d="M34 40 84 34M30 60h58M34 82l52-4" stroke="#6faa55" stroke-width="3" stroke-linecap="round" opacity=".7"/><path d="M46 ${dep ? 22 : 24}V${dep ? 98 : 94}M74 ${dep ? 22 : 26}V${dep ? 98 : 95}M${dep ? 22 : 26} 46H${dep ? 98 : 94}M${dep ? 22 : 26} 74H${dep ? 98 : 94}" stroke="#e8cf96" stroke-width="5" stroke-linecap="round"/></svg>`;
};

/**
 * Chạy trong bảng B. cham: máy bật giảm chuyển động. Trả về số bánh vuông (0 tới 3), hoặc null khi người chơi đóng
 * bảng.
 */
export function manGoi({ B, snd, calm = false, nut = 'Gói xong' }) {
  return new Promise((ra) => {
    let c = 0,
      b = 0,
      dep = 0,
      diem = 0,
      t = 0,
      giu = false,
      day = 0,
      song = true,
      moc = 0,
      lat = 0,
      loi = 0,
      raf = 0,
      cu = performance.now();
    const kq = [];
    B.innerHTML = `<button class="x" aria-label="Đóng">×</button><h2>Gói bánh chưng</h2><div class="goiB"><div class="khay">${[0, 1, 2].map(() => '<i></i>').join('')}</div><svg class="khuon" viewBox="0 0 240 240" role="img" aria-label="Khuôn bánh"><rect x="30" y="30" width="180" height="180" rx="10" fill="#8a5a34"/><rect x="42" y="42" width="156" height="156" rx="4" fill="#fff1cf"/><g class="la"></g><g class="nhan" clip-path="url(#goiK)"></g><clipPath id="goiK"><rect x="50" y="50" width="140" height="140"/></clipPath><g class="lat"></g></svg><p class="buoc" role="status"></p><button class="go wide lam"></button><button class="plain hoBac">Để bác Molly gói nốt</button></div>`;
    const $ = (q) => B.querySelector(q),
      la = $('.la'),
      nhan = $('.nhan'),
      Lat = $('.lat'),
      nutLam = $('.lam'),
      het = (v) => {
        if (!song) return;
        song = false;
        cancelAnimationFrame(raf);
        removeEventListener('pointerup', tha);
        ra(v);
      };
    B.querySelector('.x').onclick = () => het(null);
    const LA = (g, m) =>
      `<g transform="rotate(${g} 120 120)"><path d="M46 92c30-14 118-14 148 0 6 18 6 38 0 56-30 14-118 14-148 0-6-18-6-38 0-56Z" fill="${m}" stroke="#2f5d27" stroke-width="3"/><path d="M50 120h140" stroke="#7fb866" stroke-width="3"/></g>`;
    const NUT = [
      [120, 58],
      [182, 120],
      [120, 182],
      [58, 120],
    ];
    function ve() {
      const [ten, chi, chu] = BUOC[b];
      $('.buoc').innerHTML = `<b>${ten}</b>${chi}`;
      nutLam.hidden = b === 3;
      nutLam.textContent = chu;
      B.querySelectorAll('.khay i').forEach((e, i) => {
        e.innerHTML = i < kq.length ? hinhBanh(kq[i], i) : '';
        e.className = i === c ? 'nay' : '';
      });
      if (b === 0) {
        nhan.innerHTML = Lat.innerHTML = '';
      } else {
        la.innerHTML = LA(90 + moc * 0.6, '#3f7d3a') + LA(moc, '#4f9247');
      }
      if (b < 3) Lat.innerHTML = '';
      if (b === 3) {
        lat = 0;
        loi = 0;
        veLat();
      }
    }
    function veNhan() {
      const m = b === 1 ? 0.62 : 0.55,
        h = 132 * day;
      nhan.innerHTML = `${b === 2 ? '<rect x="54" y="106" width="132" height="80" rx="8" fill="#fffaf0"/>' : ''}<rect x="${b === 1 ? 54 : 74}" y="${186 - h - (b === 2 ? 14 : 0)}" width="${b === 1 ? 132 : 92}" height="${h}" rx="8" fill="${b === 1 ? '#fffaf0' : '#f0cf62'}" stroke="${b === 1 ? '#e3d6b8' : '#cfa738'}" stroke-width="2"/><path d="M50 ${186 - 132 * m - (b === 2 ? 14 : 0)}h140" stroke="#ffb01f" stroke-width="5" stroke-dasharray="10 7"/>`;
    }
    function veLat() {
      nhan.innerHTML =
        '<rect x="50" y="50" width="140" height="140" rx="6" fill="#4f8a3c" stroke="#2f5d27" stroke-width="3"/><path d="M60 78 180 70M58 120h124M60 166l120-6" stroke="#6faa55" stroke-width="3" opacity=".7"/>';
      Lat.innerHTML = `${lat > 0 ? '<path d="M96 50v140" stroke="#e8cf96" stroke-width="7"/>' : ''}${lat > 1 ? '<path d="M50 96h140" stroke="#e8cf96" stroke-width="7"/>' : ''}${lat > 2 ? '<path d="M144 50v140" stroke="#e8cf96" stroke-width="7"/>' : ''}${lat > 3 ? '<path d="M50 144h140" stroke="#e8cf96" stroke-width="7"/>' : ''}${NUT.map(([x, y], i) => `<g data-lat="${i}" role="button" tabindex="0" aria-label="Nút lạt ${i + 1}${i === THU[lat] ? ', đang sáng' : ''}"><circle cx="${x}" cy="${y}" r="26" fill="transparent"/><circle cx="${x}" cy="${y}" r="17" fill="${i === THU[lat] ? '#ffc23c' : '#e8cf96'}" stroke="#8a5a34" stroke-width="4"/></g>`).join('')}`;
      Lat.querySelectorAll('[data-lat]').forEach((e) => {
        const bam = (q) => {
          q.preventDefault();
          if (!song || b !== 3) return;
          if (+e.dataset.lat === THU[lat]) {
            snd.tick();
            lat += 1;
            if (lat === 4) xongBuoc(loi === 0 ? 1 : loi < 3 ? 0.5 : 0);
            else veLat();
          } else {
            loi += 1;
            snd.no();
          }
        };
        e.onpointerdown = bam;
        e.onkeydown = (q) => {
          if (q.key === 'Enter' || q.key === ' ') bam(q);
        };
      });
    }
    let THU = [0, 2, 1, 3];
    function xongBuoc(d) {
      diem += d;
      snd[d >= 1 ? 'pop' : 'tick']();
      giu = false;
      if (b < 3) {
        b += 1;
        day = 0;
        t = 0;
        ve();
        return;
      }
      const tot = diem >= 3;
      kq.push(tot ? 1 : 0);
      dep += tot ? 1 : 0;
      $('.buoc').innerHTML = `<b>Cái thứ ${['nhất', 'hai', 'ba'][c]}</b>${(tot ? VUONG : MEO)[c]}`;
      tot ? snd.win() : snd.go();
      c += 1;
      b = 0;
      diem = 0;
      day = 0;
      t = 0;
      THU = c === 1 ? [1, 3, 0, 2] : [3, 0, 2, 1];
      la.innerHTML = Lat.innerHTML = '';
      nhan.innerHTML = `<g transform="translate(50 50) scale(1.17)">${hinhBanh(tot, c - 1).replace(/<\/?svg[^>]*>/g, '')}</g>`;
      nutLam.hidden = false;
      B.querySelectorAll('.khay i').forEach((e, i) => {
        e.innerHTML = i < kq.length ? hinhBanh(kq[i], i) : '';
      });
      nutLam.textContent = c < 3 ? 'Gói cái nữa' : nut;
      b = 9;
      $('.hoBac').hidden = c >= 3;
    }
    /** Độ lệch của lá lúc này, tính bằng độ. */
    const lech = () => Math.sin(t * (calm ? 1.1 : 1.9)) * 38;
    nutLam.onclick = () => {
      if (b === 9) {
        if (c >= 3) return het(dep);
        b = 0;
        ve();
      } else if (b === 0) {
        moc = lech();
        xongBuoc(Math.abs(moc) < 9 ? 1 : Math.abs(moc) < 18 ? 0.5 : 0);
      }
    };
    const an = (e) => {
        if (b !== 1 && b !== 2) return;
        e.preventDefault?.();
        giu = true;
      },
      tha = () => {
        if (!giu) return;
        giu = false;
        const m = b === 1 ? 0.62 : 0.55,
          d = Math.abs(day - m);
        if (day < 0.12) return;
        xongBuoc(d < 0.07 ? 1 : d < 0.16 ? 0.5 : 0);
      };
    nutLam.onpointerdown = an;
    addEventListener('pointerup', tha);
    nutLam.onpointercancel = tha;
    nutLam.onkeydown = (e) => {
      if ((e.key === ' ' || e.key === 'Enter') && (b === 1 || b === 2)) {
        e.preventDefault();
        if (!e.repeat) an(e);
      }
    };
    nutLam.onkeyup = (e) => {
      if (e.key === ' ' || e.key === 'Enter') tha();
    };
    nutLam.oncontextmenu = (e) => e.preventDefault();
    $('.hoBac').onclick = () => het(dep);
    function nhip(ms) {
      if (!song) return;
      if (!B.isConnected || !$('.goiB')) return het(null);
      const dt = Math.min(0.05, (ms - cu) / 1000);
      cu = ms;
      t += dt;
      if (b === 0) la.innerHTML = LA(90, '#3f7d3a') + LA(lech(), '#4f9247');
      else if (b === 1 || b === 2) {
        if (giu) {
          day = Math.min(1, day + dt * (calm ? 0.3 : 0.44));
          if (day >= 1) tha();
        }
        if (b < 3) veNhan();
      }
      raf = requestAnimationFrame(nhip);
    }
    ve();
    raf = requestAnimationFrame(nhip);
    manGoi.nay = {
      get b() {
        return b;
      },
      get c() {
        return c;
      },
      get lech() {
        return lech();
      },
      get day() {
        return day;
      },
      get sang() {
        return THU[lat];
      },
    };
  });
}
