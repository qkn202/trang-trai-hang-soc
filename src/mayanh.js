// Màn chụp ảnh: khung ngắm, nút chụp, tấm ảnh in ra, và quyển album. Luật nằm ở albumanh.js.
import { ANH, MOC_ANH, quaNho, SO_ANH, TRANG, anhNho, catAnh, chamAnh, hangAnh, saoAnh, soAnh } from './albumanh.js';
import { tenQua } from './rules.js';

const SAO = (n, to = 14) =>
  `<span class="saoAnh" aria-label="${n} sao">${[1, 2, 3].map((i) => `<svg viewBox="0 0 24 24" width="${to}" height="${to}" aria-hidden="true"><path class="${i <= n ? 'co' : ''}" d="m12 2.500 2.900 6.100 6.600.9-4.800 4.600 1.200 6.600L12 17.500l-5.900 3.200 1.200-6.600L2.500 9.500l6.600-.9Z"/></svg>`).join('')}</span>`;
const hoa = (t) => t.replace(/^./, (c) => c.toUpperCase());
export class MayAnh {
  /**
   * g: S, canvas, ve() vẽ lại một khung hình, vat() các thứ đang thấy, hint, snd, luu, open, sheet, khoa (tên ngăn cất
   * ảnh), chuan, mo/dong (đổi chế độ máy quay), ten ngày.
   */
  constructor(g) {
    this.g = g;
    this.on = false;
    const e = (this.e = document.createElement('div'));
    e.id = 'mayAnh';
    e.hidden = true;
    e.innerHTML =
      '<div class="ngam"><i></i><i></i><i></i><i></i><b></b></div><p role="status"></p><nav><button class="thoi">Thôi</button><button class="bam" aria-label="Chụp"><span></span></button><button class="xemAlbum">Album</button></nav><div class="chop"></div>';
    document.body.append(e);
    this.ngam = e.querySelector('.ngam');
    this.p = e.querySelector('p');
    e.querySelector('.thoi').onclick = () => this.dong();
    e.querySelector('.bam').onclick = () => this.chup();
    e.querySelector('.xemAlbum').onclick = () => {
      this.dong();
      this.album();
    };
    this.t = 0;
  }
  kho() {
    try {
      return JSON.parse(localStorage.getItem(this.g.khoa) ?? '{}');
    } catch {
      return {};
    }
  }
  /** Cất ảnh nhỏ trên máy này. Hết chỗ thì bỏ tấm cũ nhất. */
  cat(ds, anh) {
    const K = this.kho();
    for (const id of ds) {
      delete K[id];
      K[id] = anh;
    }
    for (let i = 0; i < 12; i++)
      try {
        localStorage.setItem(this.g.khoa, JSON.stringify(K));
        return;
      } catch {
        const cu = Object.keys(K)[0];
        if (!cu) return;
        delete K[cu];
      }
  }
  khung() {
    const r = this.ngam.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2, c: r.width };
  }
  /**
   * dich: { o: [x, y, z], loi, ten, tinh() } là thứ phải có trong ảnh nhưng không thuộc album, như cây nêu ngày Tết.
   * Máy tự ngắm vào đó trong hai giây đầu, chạm tay là thôi.
   */
  mo(dich = null) {
    if (this.on) return;
    this.on = true;
    this.dich = dich;
    this.nhamT = dich ? 2 : 0;
    this.e.hidden = false;
    document.body.classList.add('chupAnh');
    this.g.mo();
    this.t = 0;
    const n = anhNho(this.g.S);
    this.p.textContent =
      n && !n.xong ? `Hôm nay bác Arthur nhờ chụp: ${ANH[n.id][1]}.` : 'Kéo để ngắm, chụm hai ngón để tới gần.';
    this.cho = 2.4;
    this.e.animate([{ opacity: 0 }, { opacity: 1 }], 200);
  }
  coDich(k = this.khung()) {
    if (!this.dich) return false;
    const [x, y] = this.g.diem(this.dich.o);
    return Math.max(Math.abs(x - k.x), Math.abs(y - k.y)) < k.c * 0.45;
  }
  dong() {
    if (!this.on) return;
    this.on = false;
    this.e.hidden = true;
    document.body.classList.remove('chupAnh');
    this.g.dong();
  }
  /** Những thứ nằm trong khung, nhiều sao trước; tối đa ba thứ một tấm. */
  thay() {
    const k = this.khung(),
      L = [];
    for (const v of this.g.vat()) {
      const [x, y] = v.o,
        lech = Math.max(Math.abs(x - k.x), Math.abs(y - k.y)) / (k.c / 2),
        sao = chamAnh(v.id, { to: v.cao / k.c, lech, dep: v.dep, che: v.che });
      if (sao) L.push({ id: v.id, che: v.che, sao, lech, to: v.cao / k.c });
    }
    const best = {};
    for (const v of L)
      if (!best[v.id] || best[v.id].sao < v.sao || (best[v.id].sao === v.sao && best[v.id].lech > v.lech))
        best[v.id] = v;
    return Object.values(best)
      .sort((a, b) => b.sao - a.sao || a.lech - b.lech)
      .slice(0, 3);
  }
  update(dt) {
    if (!this.on || (this.t -= dt) > 0) return;
    this.t = 0.16;
    if (this.nhamT > 0) {
      this.nhamT -= 0.16;
      const k = this.khung();
      this.g.nham(this.dich.o, k.x, k.y);
    }
    if ((this.cho -= 0.16) > 0) return;
    const [v] = this.thay(),
      d = !v && this.coDich(),
      h = v ? `${v.id}${v.sao}${v.che ? 'c' : ''}` : d ? 'dich' : '';
    if (h === this.h) return;
    this.h = h;
    this.ngam.classList.toggle('trung', !!v || d);
    if (d) this.p.textContent = this.dich.loi;
    else if (!v) this.p.textContent = 'Đưa một ai đó hoặc một thứ gì đó vào giữa khung.';
    else
      this.p.innerHTML = `<b>${ANH[v.id][1]}</b> ${SAO(v.sao, 18)}${v.sao < 3 ? `<small>${v.che ? 'Có người đứng che mất rồi' : v.sao < 2 ? 'Tới gần thêm và để vào giữa' : `Ba sao: ${ANH[v.id][2]}`}</small>` : '<small>Đẹp quá, bấm chụp đi!</small>'}`;
  }
  chup() {
    if (this.dangIn) return;
    const g = this.g,
      ds = this.thay(),
      k = this.khung();
    g.snd.start();
    g.snd.chup?.();
    this.e.querySelector('.chop').animate([{ opacity: 0.95 }, { opacity: 0 }], { duration: 420, easing: 'ease-out' });
    g.ve();
    const c = g.canvas,
      r = c.width / innerWidth,
      a = document.createElement('canvas');
    a.width = a.height = 640;
    a.getContext('2d').drawImage(c, (k.x - k.c / 2) * r, (k.y - k.c / 2) * r, k.c * r, k.c * r, 0, 0, 640, 640);
    const n = document.createElement('canvas');
    n.width = n.height = 220;
    n.getContext('2d').drawImage(a, 0, 0, 220, 220);
    const kq = catAnh(g.S, ds);
    kq.dich = this.coDich(k) ? this.dich.ten : '';
    if (kq.dich && !ds.length) this.dich.tinh();
    if (ds.length) {
      this.cat(
        [...kq.moi, ...kq.hon, ...ds.map((d) => d.id).filter((id) => !this.kho()[id])],
        n.toDataURL('image/jpeg', 0.74),
      );
      g.luu();
    }
    g.chup?.(ds, k);
    this.in(a, ds, kq);
  }
  /** Tấm ảnh giấy: ảnh vuông, viền trắng, dòng chữ dưới chân. */
  to(a, ds, ten = '') {
    const c = document.createElement('canvas');
    c.width = 720;
    c.height = 830;
    const x = c.getContext('2d');
    x.fillStyle = '#fffaf0';
    x.fillRect(0, 0, 720, 830);
    x.drawImage(a, 40, 40);
    x.strokeStyle = 'rgba(90,47,20,.25)';
    x.lineWidth = 2;
    x.strokeRect(40, 40, 640, 640);
    x.fillStyle = '#4a2a14';
    x.textAlign = 'center';
    x.font = '800 38px "Be Vietnam Pro", sans-serif';
    x.fillText(ten || (ds.length ? ANH[ds[0].id][1] : 'Một góc Hang Sóc'), 360, 742, 640);
    x.font = '600 24px "Be Vietnam Pro", sans-serif';
    x.fillStyle = '#8a5a34';
    x.fillText(this.g.ngay(), 360, 786, 640);
    return c;
  }
  in(a, ds, kq) {
    const g = this.g,
      c = this.to(a, ds, kq.dich),
      b = document.createElement('div');
    this.dangIn = true;
    b.className = 'tamAnh';
    const quaChu = kq.qua.map(([n, q]) => (q.mon ? g.tenMon(q.mon) : tenQua(q))).join(' và ');
    b.innerHTML = `<div class="giay"></div><div class="kq">${ds.map((d) => `<p><b>${ANH[d.id][1]}</b>${SAO(d.sao, 20)}<em>${kq.moi.includes(d.id) ? 'Mới' : kq.hon.includes(d.id) ? 'Đẹp hơn' : ''}</em></p>`).join('') || `<p>${kq.dich ? `<b>${kq.dich}</b>` : 'Chưa rõ là chụp gì, nhưng trông cũng hay.'}</p>`}${kq.nho ? `<p class="qua">Bác Arthur thích lắm! Nhận ${tenQua(kq.nho)}.</p>` : ''}${quaChu ? `<p class="qua">Album đủ ${kq.qua.at(-1)[0]} thứ, nhận ${quaChu}.</p>` : ''}</div><nav><button class="plain luu">Lưu về máy</button><button class="go">Chụp tiếp</button></nav>`;
    b.querySelector('.giay').append(c);
    this.e.append(b);
    c.animate(
      [
        { transform: 'translateY(70%) rotate(-7deg)', opacity: 0 },
        { transform: 'none', opacity: 1 },
      ],
      { duration: 480, easing: 'cubic-bezier(.2,1.2,.4,1)' },
    );
    if (kq.moi.length || kq.qua.length) g.snd.win();
    else g.snd.pop();
    b.querySelector('.go').onclick = () => {
      b.remove();
      this.dangIn = false;
      this.h = null;
    };
    b.querySelector('.luu').onclick = () => this.luuVe(c);
    b.querySelector('.go').focus();
  }
  luuVe(c) {
    c.toBlob(
      async (blob) => {
        const ten = `hang-soc-ngay-${this.g.S.day}.jpg`,
          f = new File([blob], ten, { type: 'image/jpeg' });
        if (navigator.canShare?.({ files: [f] }) && matchMedia('(pointer: coarse)').matches) {
          try {
            await navigator.share({ files: [f] });
            return;
          } catch (e) {
            if (e.name === 'AbortError') return;
          }
        }
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = ten;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      },
      'image/jpeg',
      0.92,
    );
  }
  /** Quyển album: mỗi thứ một ô, có ảnh mình chụp, số sao và gợi ý. */
  album(trang = 'nguoi') {
    const g = this.g,
      s = g.S,
      K = this.kho(),
      n = soAnh(s),
      ke = MOC_ANH.find(([m]) => m > n),
      nho = anhNho(s);
    g.open(
      `<div class="dauSo"><img class="mayNho" src="${g.hinhMay()}" alt=""><div><h2>Album của trại</h2><p>${hangAnh(s)}. Đã chụp ${n} trên ${SO_ANH} thứ, được ${saoAnh(s)} sao.</p></div></div>${ke ? `<p class="phu">Đủ ${ke[0]} thứ thì nhận ${ke[1].mon ? g.tenMon(ke[1].mon).toLowerCase() : tenQua(ke[1])}.</p>` : ''}
      ${nho ? `<div class="row ${nho.xong ? 'du' : ''}"><img src="${g.icon('arthur')}" alt=""><span><b>${nho.xong ? 'Hôm nay bác Arthur có ảnh rồi' : `Bác Arthur nhờ chụp ${ANH[nho.id][1]}`}</b><small>${nho.xong ? 'Mai bác lại nhờ tấm khác' : `Từ hai sao trở lên, bác cho ${tenQua(quaNho(s))}`}</small></span></div>` : ''}<button class="go wide" data-chup>Cầm máy ra chụp</button>
      <div class="the" role="tablist">${Object.entries(TRANG)
        .map(([k, t]) => {
          const L = Object.keys(ANH).filter((id) => ANH[id][0] === k);
          return `<button role="tab" aria-selected="${k === trang}" data-trang="${k}">${t}<small>${L.filter((id) => s.anh?.[id]).length}/${L.length}</small></button>`;
        })
        .join('')}</div>
      <div class="luoiAnh">${Object.entries(ANH)
        .filter(([, a]) => a[0] === trang)
        .map(([id, a]) => {
          const v = s.anh?.[id] ?? 0;
          return `<figure class="${v ? 'co' : ''}">${v && K[id] ? `<img src="${K[id]}" alt="${a[1]}">` : `<div class="trong">${v ? 'Ảnh nằm ở máy khác' : '?'}</div>`}<figcaption><b>${a[1]}</b>${SAO(v, 15)}<small>${v < 3 ? hoa(a[2]) : 'Tấm đẹp nhất'}</small></figcaption>${v && K[id] && s.do.some((o) => o.k === 'giaanh') ? `<button class="treo" data-treo="${id}" aria-pressed="${s.anhTreo === id}">${s.anhTreo === id ? 'Đang treo' : 'Treo lên giá'}</button>` : ''}</figure>`;
        })
        .join('')}</div>`,
      (b) => {
        b.querySelector('[data-chup]').onclick = () => {
          g.sheet.close();
          this.mo();
        };
        b.querySelectorAll('[data-treo]').forEach((x) => {
          x.onclick = () => {
            g.snd.pop();
            s.anhTreo = x.dataset.treo;
            g.luu();
            g.treo?.();
            const y = g.sheet.scrollTop;
            this.album(trang);
            g.sheet.scrollTop = y;
          };
        });
        b.querySelectorAll('[data-trang]').forEach((x) => {
          x.onclick = () => {
            g.snd.pop();
            const y = g.sheet.scrollTop;
            this.album(x.dataset.trang);
            g.sheet.scrollTop = y;
          };
        });
      },
    );
  }
}
