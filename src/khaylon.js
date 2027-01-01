// Khay Xây mở rộng: lưới món theo ngăn, ô tìm, bộ đồ theo chủ đề, bố cục đã lưu, và chọn nhiều món để dời cả cụm. Mở
// Xây rồi mới tải tệp này.
import * as THREE from '../vendor/three.min.js';
import * as R from './rules.js';
import { C, I0, I1, J0, J1, Z0, cells, center, groundY, moO, nuocO } from './dat.js';
import { XE, muaDuoc } from './cap.js';
import { NGAN, khongDau, nganCua, timMon } from './khayxay.js';
import { banDo, canXoay, catCum, choCum, chonDuoc, doiCum, loiCum, nhacCum, trongKhung, vuongCum } from './cumxay.js';
import { TEN_CUC, apCuc, docCuc, luuCuc, soMonCuc, xoaCuc } from './bocuc.js';
import { NHOM_BO, moBo, monNhom, xemHet } from './bodo.js';
import { BO_DO } from './maubo.js';

const GIAN = { trong: 'nong', nha: 'nha' },
  loai = (o) => o.k ?? 'luong';
const TEN_NGAN = [['vua', 'Vừa dùng'], ...Object.entries(NGAN).map(([k, v]) => [k, v[0]])];
/** Tên ngắn của nhóm món trong thẻ bộ đồ. */
const NGON = {
  banan: 'Bàn ăn',
  ghe: 'Ghế',
  bon: 'Bồn hoa',
  den: 'Đèn',
  da: 'Đường lát',
  hoa: 'Bụi hoa',
  rao: 'Hàng rào',
  cay: 'Cây táo',
  tong: 'Tổ ong',
  xebi: 'Xe bí',
  bi: 'Bí khắc',
  bunhin: 'Bù nhìn',
  goc: 'Gốc củi',
  gieng: 'Giếng',
  boncham: 'Bồn chim',
  hopthu: 'Hộp thư',
  chong: 'Chong chóng',
  lun: 'Thần lùn',
  leu: 'Lều',
};
const MAU_NGAN = {
  trong: '#7d5334',
  duong: '#d8c7a0',
  hoa: '#d86f9a',
  den: '#ffcf4a',
  ban: '#b57e46',
  nha: '#a34a24',
  qua: '#7d5bb0',
};
const M = new THREE.Matrix4(),
  M2 = new THREE.Matrix4(),
  Q = new THREE.Quaternion(),
  P = new THREE.Vector3(),
  S1 = new THREE.Vector3(1, 1, 1),
  UP = new THREE.Vector3(0, 1, 0),
  MAU = new THREE.Color();
/** "2 đèn bão, 1 ghế gỗ và 3 món nữa" */
const keMon = (T, toi = 4) => {
  const L = Object.entries(T).sort((a, b) => b[1] - a[1]),
    c = L.slice(0, toi).map(([k, n]) => `${n} ${R.tenNho(k)}`),
    du = L.slice(toi).reduce((t, [, n]) => t + n, 0);
  return du
    ? `${c.join(', ')} và ${du} món nữa`
    : c.length > 1
      ? `${c.slice(0, -1).join(', ')} và ${c.at(-1)}`
      : c.join('');
};
const tongCua = (T) => Object.values(T).reduce((a, b) => a + b, 0);

export class KhayLon {
  constructor(x) {
    this.x = x;
    this.on = false;
    this.the = 'mon';
    this.ngan = 'vua';
    this.chu = '';
    this.cuon = {};
    this.ky = '';
    this.nhieu = false;
    this.chon = new Set();
    this.cum = null;
    const tim = document.createElement('label');
    tim.className = 'timMon';
    tim.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.500" cy="10.500" r="6.500"/><path d="m15.500 15.500 5 5"/></svg><input type="text" role="searchbox" enterkeyhint="search" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="30" placeholder="Tìm món" aria-label="Tìm món theo tên"><button type="button" aria-label="Xoá chữ đang tìm" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg></button>';
    const xep = document.createElement('button');
    xep.className = 'xepKhay';
    xep.setAttribute('aria-label', 'Thu gọn khay');
    xep.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
    x.bang.prepend(tim, xep);
    this.tim = tim.querySelector('input');
    this.nutXoa = tim.querySelector('button');
    this.nutXoa.onclick = (e) => {
      e.preventDefault();
      this.xoaTim();
      this.ve();
      this.tim.focus();
    };
    this.xep = xep;
    xep.onclick = () => {
      x.g.snd.pop();
      this.dong();
      x.ve();
    };
    this.tim.addEventListener('input', () => {
      this.chu = this.tim.value;
      this.the = 'mon';
      x.khay.scrollTop = 0;
      this.ve();
    });
    this.tim.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (e.key === 'Escape') {
        if (this.chu) this.xoaTim();
        else this.tim.blur();
        this.ve();
      } else if (e.key === 'Enter') this.tim.blur();
    });
    /* bàn phím điện thoại che nửa dưới: đẩy khay lên trên bàn phím */
    const vv = window.visualViewport,
      phim = () => {
        const h =
          this.on && document.activeElement === this.tim && vv
            ? Math.max(0, innerHeight - vv.height - vv.offsetTop)
            : 0;
        document.body.style.setProperty('--phim', `${Math.round(h)}px`);
      };
    vv?.addEventListener('resize', phim);
    vv?.addEventListener('scroll', phim);
    this.tim.addEventListener('focus', phim);
    this.tim.addEventListener('blur', () => setTimeout(phim, 60));
    x.the.addEventListener('click', (e) => {
      const b = e.target.closest('[data-ngan]');
      if (b) this.doiNgan(b.dataset.ngan);
    });
    x.the.addEventListener('keydown', (e) => {
      const c = { ArrowRight: 1, ArrowLeft: -1 }[e.key],
        b = e.target.closest('[data-ngan]');
      if (!c || !b) return;
      e.preventDefault();
      const L = [...x.the.querySelectorAll('[data-ngan]')],
        n = L[(L.indexOf(b) + c + L.length) % L.length];
      this.doiNgan(n.dataset.ngan);
      x.the.querySelector('[aria-selected=true]')?.focus();
    });
    x.khay.addEventListener('click', (e) => {
      if (!this.on) return;
      const d = e.target.closest('button')?.dataset;
      if (!d) return;
      if (d.thieu) this.toiMon(d.thieu);
      else if (d.sonbo) this.sonBo(d.sonbo);
      else if (d.xembo) this.xemCho(d.xembo);
      else if (d.cuc) this.lamCuc(d.cuc, +d.o, d.t);
    });
    x.khay.addEventListener(
      'scroll',
      () => {
        if (this.on) this.cuon[this.khoa()] = x.khay.scrollTop;
      },
      { passive: true },
    );
    this.khungV = document.createElement('div');
    this.khungV.id = 'khungChon';
    this.khungV.hidden = true;
    x.bang.after(this.khungV);
  }
  get S() {
    return this.x.S;
  }
  khoa() {
    return this.chu ? 'tim' : this.the === 'mon' ? this.ngan : this.the;
  }
  /** the: 'mon', 'bo' hay 'cuc'. mon: mở đúng ngăn có món này và đưa nó vào tầm mắt. */
  mo(the = 'mon', mon) {
    const { x } = this;
    if (x.nhieu) this.tatNhieu(true);
    this.the = the;
    if (mon) {
      this.xoaTim();
      this.ngan = nganCua(mon) ?? this.ngan;
    }
    this.sang = mon;
    if (the === 'cuc') this.hoi = this.ke = null;
    if (!this.on) {
      this.on = true;
      document.body.classList.add('khayrong');
      x.the.setAttribute('role', 'tablist');
    }
    this.ky = '';
    x.ve();
  }
  dong() {
    if (this.nhieu) this.tatNhieu(true);
    if (!this.on) return;
    this.on = false;
    this.xoaTim();
    this.tim.blur();
    document.body.classList.remove('khayrong');
    document.body.style.setProperty('--phim', '0px');
    this.x.the.setAttribute('role', 'group');
    this.x.the.innerHTML = '';
    this.ky = '';
    this.x.khay.scrollTop = 0;
  }
  xoaTim() {
    this.chu = this.tim.value = '';
  }
  /** Esc: lùi một lớp. Trả về false nếu không còn lớp nào của khay lớn. */
  lui() {
    if (this.nhieu) {
      if (this.cum) this.traCum();
      else this.tatNhieu();
      return true;
    }
    if (this.on) {
      this.dong();
      this.x.ve();
      return true;
    }
    return false;
  }
  doiNgan(n) {
    this.x.g.snd.tick();
    this.xoaTim();
    if (n === 'bo' || n === 'cuc') {
      this.the = n;
      this.hoi = this.ke = null;
    } else {
      this.the = 'mon';
      this.ngan = n;
    }
    this.sang = null;
    this.ky = '';
    this.ve();
  }

  ve() {
    const { x, S } = this,
      tab = this.the === 'mon' ? (this.chu ? '' : this.ngan) : this.the,
      T = this.the === 'mon' ? this.veMon() : null,
      L = [
        ...TEN_NGAN.filter(([k]) => k === 'vua' || (this.coNgan?.has(k) ?? true)),
        ...(S.story >= 12 ? [['bo', 'Bộ đồ']] : []),
        ...(S.story >= R.CHUONG2 ? [['cuc', 'Bố cục']] : []),
      ];
    const html = T ?? (this.the === 'bo' ? this.veBo() : this.veCuc()),
      the = L.map(
        ([k, t]) =>
          `<button role="tab" data-ngan="${k}" aria-selected="${k === tab}" tabindex="${k === tab || (!tab && k === 'vua') ? 0 : -1}">${t}</button>`,
      ).join('');
    this.nutXoa.hidden = !this.chu;
    x.the.hidden = false;
    if (this.theCu !== the || !x.the.querySelector('[data-ngan]')) {
      const cu = x.the.scrollLeft;
      x.the.innerHTML = this.theCu = the;
      x.the.scrollLeft = cu;
      const e = x.the.querySelector('[aria-selected=true]');
      if (
        e &&
        (e.offsetLeft < x.the.scrollLeft + 8 || e.offsetLeft + e.offsetWidth > x.the.scrollLeft + x.the.clientWidth - 8)
      )
        x.the.scrollLeft = e.offsetLeft - (x.the.clientWidth - e.offsetWidth) / 2;
    }
    x.khay.dataset.the = this.the;
    if (html !== this.ky) {
      x.khay.innerHTML = this.ky = html;
      if (this.the === 'mon') x.hinhChau();
      if (this.the === 'cuc') this.veBanDo();
    }
    x.khay.scrollTop = this.cuon[this.khoa()] ?? 0;
    if (this.sang) {
      const e = x.khay.querySelector(`[data-mon="${this.sang}"]`);
      this.sang = null;
      if (e) {
        e.classList.add('sangMon');
        x.khay.scrollTop = e.offsetTop - x.khay.offsetTop - (x.khay.clientHeight - e.offsetHeight) / 2;
      }
    }
  }
  /* ---- lưới món ---- */
  veMon() {
    const { x, S } = this,
      { co, can, cho } = x.cacMon(),
      hang = (k) => (cho.includes(k) || can.includes(k) ? 0 : R.stock(S, k) > 0 ? 1 : 2),
      the = (k) => x.theMon(k, can);
    this.coNgan = new Set(co.map(nganCua));
    const dau = [...cho, ...can.filter((k) => !cho.includes(k))];
    if (khongDau(this.chu)) {
      const L = timMon(co, this.chu);
      return L.length
        ? L.map(the).join('')
        : `<p class="khongCo">Khay chưa có món nào tên như vậy. Thử gõ một tiếng thôi nhé.</p>${x.theHang('trang')}`;
    }
    if (this.ngan === 'vua') {
      const V = x.monVua().filter((k) => co.includes(k) && !dau.includes(k)),
        D = co.filter((k) => R.stock(S, k) > 0 && !dau.includes(k) && !V.includes(k));
      return `${dau.map(the).join('')}${V.map(the).join('')}${D.length ? `<h3>Có sẵn trong khay</h3>${D.map(the).join('')}` : ''}${!dau.length && !V.length && !D.length ? '<p class="khongCo">Món bạn vừa bày sẽ nằm ở đây, lần sau khỏi tìm.</p>' : ''}${x.theSon()}${x.theHang()}`;
    }
    const xep = (a, b) => hang(a) - hang(b) || (hang(a) === 2 ? R.priceOf(S, a) - R.priceOf(S, b) : 0);
    return `${dau.map(the).join('')}${co
      .filter((k) => nganCua(k) === this.ngan && !dau.includes(k))
      .sort(xep)
      .map(the)
      .join(
        '',
      )}${this.ngan === 'nha' ? x.theSon() : ''}${x.theHang(GIAN[this.ngan] ?? (this.ngan === 'qua' ? 'suu' : 'trang'))}`;
  }
  /* ---- bộ đồ theo chủ đề ---- */
  veBo() {
    const { S, x } = this,
      L = xemHet(S),
      du = L.filter((r) => r.du).length;
    L.sort((a, b) => a.du - b.du || b.co / b.can - a.co / a.can);
    return `<p class="dan">Bày đủ món trong vòng tám ô là có màu sơn mới, cất đồ đi màu vẫn còn. Đã mở ${du} trên ${L.length} màu.</p>${L.map(
      (r) => {
        const [ten, mau, hex, can] = BO_DO[r.id];
        return `<article class="boDo ${r.du ? 'du' : ''}"><header><i class="mau" style="--c:${hex}"></i><span><b>${ten}</b><small>${r.du ? `Đã mở màu ${mau.replace(/^./, (c) => c.toLowerCase())}` : `Mở màu ${mau.replace(/^./, (c) => c.toLowerCase())}`}</small></span>${r.du ? `<button class="go" data-sonbo="${r.id}">Sơn nhà</button>` : r.co ? `<button class="nho" data-xembo="${r.id}" aria-label="Xem chỗ đang bày ${r.co} trên ${r.can} món">${r.co}/${r.can}</button>` : `<em>0/${r.can}</em>`}</header>${
          r.du
            ? ''
            : `<div>${Object.entries(can)
                .map(([n, c]) => {
                  const t = r.thieu[n] ?? 0,
                    k = monNhom(n);
                  return `<button data-thieu="${n}" class="${t ? '' : 'xong'}" aria-label="${NGON[n]}: ${c - t} trên ${c}${t ? ', bấm để lấy thêm' : ''}"><img src="${x.g.icon(k)}" alt=""><span>${NGON[n]}</span><b>${t ? `${c - t}/${c}` : '✓'}</b></button>`;
                })
                .join('')}</div>`
        }</article>`;
      },
    ).join('')}`;
  }
  /** Bấm món còn thiếu: có sẵn hay mua được thì tới đúng món đó trong khay, không thì tới chỗ bán ở cửa hàng. */
  toiMon(n) {
    const { S, x } = this,
      L = NHOM_BO[n] ?? [n],
      k = L.find((q) => R.stock(S, q) > 0) ?? L.find((q) => !R.ITEMS[q].ky && muaDuoc(S, q));
    x.g.snd.pop();
    if (k) {
      this.the = 'mon';
      this.xoaTim();
      this.ngan = nganCua(k);
      this.sang = k;
      this.ky = '';
      return this.ve();
    }
    const b = L.find((q) => q in XE) ?? L[0];
    x.g.cuaHang(GIAN[nganCua(b)] ?? 'trang', b);
  }
  sonBo(id) {
    const { x } = this;
    x.son('nha');
    x.ao.doiLoai('m');
    const e = x.khay.querySelector(`[data-ao="b-${id}"]`);
    if (e) x.khay.scrollLeft = e.offsetLeft - x.khay.clientWidth / 2 + e.offsetWidth / 2;
  }
  xemCho(id) {
    const { x } = this,
      r = xemHet(this.S).find((q) => q.id === id);
    if (!r?.mon.length) return;
    x.g.snd.tick();
    this.loe(r.mon, 2.6);
    const [a, b] = center(R.ITEMS[r.mon[0].k], r.mon[0]);
    x.g.toiCho?.(a, b);
  }
  /** Sau mỗi lần bày: bộ nào vừa đủ thì sáng lên và mở màu. */
  soatBo() {
    const { S, x } = this;
    if (S.story < 12) return;
    const L = moBo(S);
    if (!L.length) return;
    x.g.ao.luu();
    this.ky = '';
    const g = x.g;
    g.snd.win();
    g.rung?.(18);
    this.loe(
      L.flatMap((r) => r.mon),
      3.2,
    );
    for (const r of L.slice(0, 3))
      for (const o of r.mon) {
        const [a, b] = center(R.ITEMS[o.k], o);
        g.mung?.(a, b);
      }
    const t =
      L.length > 1
        ? `${L.length} bộ đồ đã đủ, nhà có thêm ${L.length} màu sơn mới!`
        : `Đủ bộ ${BO_DO[L[0].id][0]}! Nhà có thêm màu sơn ${BO_DO[L[0].id][1].replace(/^./, (c) => c.toLowerCase())}.`;
    if (x.cam || this.nhieu) x.bao(t);
    else x.noi(t);
  }
  /* ---- bố cục ---- */
  veCuc() {
    const { S } = this,
      L = docCuc(S),
      nay = S.that?.ngay ?? S.day,
      ngay = (n) => (nay - n <= 0 ? 'hôm nay' : nay - n === 1 ? 'hôm qua' : `${nay - n} ngày trước`);
    if (this.hoi !== null && this.hoi !== undefined)
      return `<p class="dan">Đặt tên cho bố cục ở ô ${this.hoi + 1}${L[this.hoi] ? `. Bố cục ${TEN_CUC[L[this.hoi].t]} đang ở đó sẽ được thay` : ''}.</p><div class="tenCuc">${TEN_CUC.map((t, n) => `<button data-cuc="ten" data-o="${this.hoi}" data-t="${n}">${t}</button>`).join('')}</div><button class="plain" data-cuc="thoi" data-o="0">Thôi, chưa lưu</button>`;
    return `<p class="dan ${this.ke ? 'ke' : ''}" role="status">${this.ke ?? 'Chụp lại chỗ đứng của mọi món, hôm sau bấm một cái là bày lại như cũ.'}</p>${L.map((c, n) => `<article class="oCuc"><canvas width="${(I1 - I0 + 1) * 4}" height="${(J1 - J0 + 1) * 4}" data-ve="${n}" aria-hidden="true"></canvas><div><b>${c ? TEN_CUC[c.t] : `Ô ${n + 1} còn trống`}</b><small>${c ? `${soMonCuc(c)} món, lưu ${ngay(c.n)}` : 'Lưu cách bày của trại lúc này'}</small><span>${c ? `<button class="go" data-cuc="ap" data-o="${n}">Bày lại</button><button data-cuc="luu" data-o="${n}">Lưu mới</button><button data-cuc="xoa" data-o="${n}">${this.chac === n ? 'Xoá thật nhé?' : 'Xoá'}</button>` : `<button class="go" data-cuc="luu" data-o="${n}">Lưu bố cục</button>`}</span></div></article>`).join('')}`;
  }
  /** Hình thu nhỏ của bố cục: mỗi ô đất bốn điểm ảnh, màu theo ngăn của món. */
  veBanDo() {
    const { S, x } = this,
      L = docCuc(S);
    x.khay.querySelectorAll('canvas[data-ve]').forEach((v) => {
      const g = v.getContext('2d'),
        c = L[+v.dataset.ve],
        o = (i, j, m, n = 4) => {
          g.fillStyle = m;
          g.fillRect((i - I0) * 4, (j - J0) * 4, n, n);
        };
      for (let j = J0; j <= J1; j++)
        for (let i = I0; i <= I1; i++) o(i, j, nuocO(i, j, 0.9) ? '#8fc3d4' : moO(i, j, S.khu) ? '#bccf8c' : '#a3b67a');
      if (!c) return;
      for (const [k, t] of Object.entries(c.m))
        for (const e of t.match(/.{3}/g)) {
          const n = parseInt(e, 36),
            W = I1 - I0 + 1,
            q = { i: ((n >> 2) % W) + I0, j: Math.floor((n >> 2) / W) + J0, r: n & 3 },
            m = k === 'cay' || k === 'caythong' ? '#4f8238' : MAU_NGAN[nganCua(k)];
          for (const [a, b] of cells(R.ITEMS[k], q)) o(a, b, m, cells(R.ITEMS[k], q).length > 1 ? 4 : 3);
        }
    });
  }
  lamCuc(v, n, t) {
    const { S, x } = this,
      g = x.g,
      chac = this.chac;
    this.chac = null;
    this.ky = '';
    if (v === 'luu') {
      this.hoi = n;
      g.snd.pop();
      this.cuon.cuc = 0;
    } else if (v === 'thoi') {
      this.hoi = null;
      g.snd.tick();
    } else if (v === 'ten') {
      luuCuc(S, n, +t);
      g.ao.luu();
      g.snd.win();
      this.hoi = null;
      this.ke = `Đã lưu bố cục ${TEN_CUC[+t]}.`;
    } else if (v === 'xoa') {
      if (chac !== n) {
        this.chac = n;
        g.snd.tick();
      } else {
        const c = docCuc(S)[n];
        xoaCuc(S, n);
        g.ao.luu();
        g.snd.pop();
        this.ke = `Đã xoá bố cục ${TEN_CUC[c.t]}. Đồ trên sân vẫn ở nguyên.`;
      }
    } else if (v === 'ap') {
      const ten = TEN_CUC[docCuc(S)[n].t],
        r = x.buoc(() => apCuc(S, n), `bày lại theo ${ten}`);
      if (r.loi) {
        g.snd.no();
        this.ke = `Chưa bày lại được: hết chỗ cho ${R.tenNho(r.loi)}. Cất bớt đồ rồi thử lại nhé.`;
      } else {
        const vuong = tongCua(r.vuong),
          thua = tongCua(r.thua);
        this.ke = `${r.doi ? `Đã bày lại theo ${ten}` : `Trại đang đúng như ${ten}`}.${tongCua(r.thieu) ? ` Còn thiếu ${keMon(r.thieu)}.` : ''}${vuong ? ` ${vuong} món chưa có chỗ vì vướng luống hay nhà.` : ''}${thua ? ` ${thua} món thừa đã vào khay.` : ''}`;
        if (r.doi) {
          g.xong(null, 0, 0, null, 0);
          if (!x.on) return;
          g.snd.thump();
          g.snd.go();
          const L = [...r.dat.map(([o]) => o), ...r.moi];
          for (let q = 0; q < L.length && q < 60; q += Math.max(1, Math.floor(L.length / 14))) {
            const [a, b] = center(R.ITEMS[loai(L[q])], L[q]);
            g.bui?.(a, b);
          }
          this.soatBo();
        } else g.snd.pop();
        x.noi(this.ke);
      }
      this.cuon.cuc = 0;
    }
    x.ve();
  }

  /* ---- chọn nhiều, dời cả cụm ---- */
  batNhieu() {
    const { x } = this;
    if (this.nhieu) return this.tatNhieu();
    x.huy(true);
    this.dong();
    this.nhieu = true;
    this.chon.clear();
    document.body.classList.add('dangdat', 'nhieu');
    x.g.snd.pop();
    x.g.tatNhac();
    x.ve();
  }
  tatNhieu(im) {
    if (!this.nhieu) return;
    this.thoiKeo();
    this.traCum(true);
    this.nhieu = false;
    this.chon.clear();
    this.veO();
    document.body.classList.remove('dangdat', 'nhieu', 'dangkeo');
    if (!im) {
      this.x.g.snd.pop();
      this.x.ve();
    }
  }
  veTay() {
    const { x } = this,
      n = this.chon.size,
      c = this.cum,
      q = (v, t, them = '') => `<button data-v="${v}" ${them}>${t}</button>`,
      tat = n ? '' : 'disabled';
    x.tay.hidden = false;
    x.tay.innerHTML = `<p role="status">${this.tin ?? (c?.loi ? c.loi : n ? `Đã chọn ${n} món. Kéo một món là cả cụm đi theo` : 'Chạm từng món hoặc kéo khung bao cả góc')}</p>${q('xoay', 'Xoay', tat)}${q('cat', 'Cất vào khay', c ? 'disabled' : tat)}${c ? q('tra', 'Trả lại') : q('bochon', 'Bỏ chọn', tat)}${c ? q('dat', 'Đặt', `class="go" ${c.loi ? 'disabled' : ''}`) : q('het', 'Xong', 'class="go"')}`;
    this.tin = null;
  }
  lam(v) {
    const { x, S } = this,
      g = x.g;
    if (v === 'het') return this.tatNhieu();
    if (v === 'bochon') {
      this.chon.clear();
      g.snd.tick();
    } else if (v === 'tra') return this.traCum();
    else if (v === 'dat') return this.datCum();
    else if (v === 'xoay') {
      if (!this.chon.size) return;
      const k = canXoay(nhacCum([...this.chon]));
      if (k) {
        g.snd.no();
        this.tin = `${R.ITEMS[k].vi} không xoay được, bỏ chọn nó trước nhé`;
        return this.veTay();
      }
      this.nhac();
      this.cum.quay = (this.cum.quay + 1) % 4;
      this.dung();
      this.doCho();
      g.snd.tick();
      if (!this.cum.loi) return this.datCum();
    } else if (v === 'cat') {
      const L = [...this.chon],
        r = x.buoc(() => catCum(S, L)),
        lai = [...new Set(r.lai)].map((k) => (k === 'luong' ? 'luống đang trồng' : R.tenNho(k)));
      this.loc();
      if (r.cat) {
        g.xong(null, 0, 0, null, 0);
        if (!x.on) return;
        g.snd.thump();
      } else g.snd.no();
      this.tin = `${r.cat ? `Đã cất ${r.cat} món vào khay` : 'Mấy món này phải ở lại sân'}${r.cat && lai.length ? `, ${lai.slice(0, 2).join(', ')} ở lại` : ''}`;
    }
    this.veO();
    x.ve();
  }
  /** Bỏ khỏi danh sách chọn những món không còn trên sân. */
  loc() {
    const con = new Set([...this.S.plots, ...this.S.do]);
    for (const o of this.chon) if (!con.has(o)) this.chon.delete(o);
  }
  truocLui() {
    if (this.nhieu) this.traCum(true);
  }
  sauLui() {
    if (this.nhieu) {
      this.loc();
      this.veO();
    } else this.ky = '';
  }
  cham(px, py) {
    const { x } = this,
      ref = x.tim(px, py),
      o = ref && R.boxOf(this.S, ref),
      trung = !!o && (this.chon.has(o) || (!!this.cum && this.trungCum(px, py)));
    this.keo = {
      px,
      py,
      x: px,
      y: py,
      ref,
      doi: trung || (!!this.cum && this.trungCum(px, py)),
      at: x.g.ground(px, py, 0.1),
      dau: this.cum ? [this.cum.di, this.cum.dj] : [0, 0],
      xa: 0,
    };
    return true;
  }
  /** Ngón tay có nằm trên một ô của cụm đang nhấc không. */
  trungCum(px, py) {
    const [x, z] = this.x.g.ground(px, py, 0.1),
      i = Math.floor(x / C),
      j = Math.floor((z - Z0) / C);
    return choCum(this.cum).some((p) =>
      cells(R.ITEMS[p.k], p).some(([a, b]) => Math.abs(a - i) <= 1 && Math.abs(b - j) <= 1),
    );
  }
  toi(px, py) {
    const k = this.keo;
    if (!k) return;
    k.x = px;
    k.y = py;
    k.xa = Math.max(k.xa, Math.hypot(px - k.px, py - k.py));
    if (k.xa < 9) return;
    document.body.classList.add('dangkeo');
    if (!k.doi) {
      const s = this.khungV.style;
      this.khungV.hidden = false;
      s.left = `${Math.min(px, k.px)}px`;
      s.top = `${Math.min(py, k.py)}px`;
      s.width = `${Math.abs(px - k.px)}px`;
      s.height = `${Math.abs(py - k.py)}px`;
      return;
    }
    if (!this.cum) {
      this.nhac();
      this.dung();
      this.x.g.snd.pop();
      this.x.g.rung?.(10);
    }
    const [x, z] = this.x.g.ground(px, py, 0.1),
      di = k.dau[0] + Math.round((x - k.at[0]) / C),
      dj = k.dau[1] + Math.round((z - k.at[1]) / C);
    if (di === this.cum.di && dj === this.cum.dj && this.cum.P) return;
    this.cum.di = di;
    this.cum.dj = dj;
    this.x.g.snd.tick();
    this.doCho();
  }
  tha() {
    const k = this.keo,
      { x, S } = this;
    this.keo = null;
    this.khungV.hidden = true;
    document.body.classList.remove('dangkeo');
    if (!k) return;
    if (k.xa < 9) {
      if (this.cum) return;
      if (!k.ref) return;
      if (!chonDuoc(S, k.ref)) {
        x.g.snd.no();
        this.tin = `${R.ITEMS[R.kindOf(S, k.ref)].vi} đứng riêng, muốn dời thì bấm Xong rồi chạm vào`;
        return this.veTay();
      }
      const o = R.boxOf(S, k.ref);
      if (this.chon.has(o)) this.chon.delete(o);
      else this.chon.add(o);
      x.g.snd.tick();
      this.veO();
      return x.ve();
    }
    if (k.doi) {
      if (!this.cum) return;
      if (!this.cum.di && !this.cum.dj && !this.cum.quay) return this.traCum();
      if (!this.cum.loi) return this.datCum();
      x.g.snd.no();
      return this.veTay();
    }
    const [a, b] = [Math.min(k.px, k.x), Math.max(k.px, k.x)],
      [c, d] = [Math.min(k.py, k.y), Math.max(k.py, k.y)],
      L = trongKhung(S, (ref) => {
        const o = R.boxOf(S, ref),
          [X, Z] = center(R.ITEMS[R.kindOf(S, ref)], o),
          [u, v] = x.g.man(X, groundY(X, Z) + 0.15, Z);
        return u >= a && u <= b && v >= c && v <= d;
      });
    if (this.cum) return;
    let moi = 0;
    for (const o of L)
      if (!this.chon.has(o)) {
        this.chon.add(o);
        moi++;
      }
    x.g.snd[moi ? 'pop' : 'tick']();
    this.veO();
    x.ve();
  }
  /** Đang kéo dở mà bị ngắt (ngón thứ hai chạm xuống): thôi khung, cụm đang nhấc thì để yên chỗ đó chờ bấm. */
  thoiKeo() {
    if (!this.keo) return;
    this.keo = null;
    this.khungV.hidden = true;
    document.body.classList.remove('dangkeo');
    if (this.cum) {
      if (!this.cum.P || (!this.cum.di && !this.cum.dj && !this.cum.quay)) this.traCum(true);
      this.x.ve();
    }
  }
  nhac() {
    if (this.cum) return;
    const L = [...this.chon];
    this.cum = Object.assign(nhacCum(L), { ban: banDo(this.S, L), P: null, loi: null });
    this.x.g.lam({ bo: this.chon });
  }
  /** Xem cả cụm có chỗ không, tô ô vàng cho món ổn, ô đỏ cho món vướng. */
  doCho() {
    const c = this.cum,
      S = this.S;
    c.P = choCum(c);
    const V = vuongCum(S, c.P, c.ban);
    c.loi = loiCum(S, c.P, c.ban, V);
    this.bong?.to(!V.length);
    this.veO(c.P, new Set(V));
    this.x.ve();
  }
  datCum() {
    const { x, S } = this,
      c = this.cum;
    if (!c?.P || c.loi) return;
    const P = c.P;
    this.boBong();
    this.cum = null;
    if (!x.buoc(() => doiCum(S, P))) {
      x.g.lam();
      x.g.snd.no();
      this.veO();
      return x.ve();
    }
    const [a, b] = center(R.ITEMS[P[0].k], P[0]);
    x.g.xong(P[0].k, a, b, [1, 0]);
    if (!x.on) return;
    for (const p of P.slice(1, 9)) {
      const [u, v] = center(R.ITEMS[p.k], p);
      x.g.bui?.(u, v);
    }
    this.veO();
    this.soatBo();
    x.ve();
  }
  /** Thả cụm về chỗ cũ, chưa có gì đổi trong trại. */
  traCum(im) {
    if (!this.cum) return;
    this.boBong();
    this.cum = null;
    this.x.g.lam();
    this.veO();
    if (!im) {
      this.x.g.snd.tick();
      this.x.ve();
    }
  }
  /** Bóng của cả cụm: mỗi loại món vẽ một lượt cho mọi cái, nên cụm vài trăm món vẫn nhẹ. */
  dung() {
    this.boBong();
    const { vuon, field, scene } = this.x.g,
      c = this.cum,
      goc = choCum({ ...c, di: 0, dj: 0 }),
      theo = {},
      nhom = new THREE.Group(),
      mau = [];
    for (const p of goc)
      (theo[
        `${p.k} ${['cay', 'hoa', 'bon'].includes(R.ITEMS[p.k].goc ?? p.k) ? Math.abs(p.o.i * 7 + p.o.j * 3) % 15 : 0}`
      ] ??= []).push(p); /* cây và hoa có nhiều dáng, giữ đúng dáng đang thấy trên sân */
    for (const [t, L] of Object.entries(theo)) {
      const [k, v] = t.split(' ');
      vuon.v = +v;
      const g = vuon.ghost(k, field);
      scene.remove(g);
      mau.push(g);
      for (const q of g.children) {
        q.updateMatrix();
        const m = new THREE.InstancedMesh(q.geometry, q.material, L.length);
        m.castShadow = true;
        m.frustumCulled = false;
        L.forEach((p, n) => {
          const [x, z] = center(R.ITEMS[k], p);
          M.compose(P.set(x, groundY(x, z), z), Q.setFromAxisAngle(UP, k === 'luong' ? 0 : -(p.r * Math.PI) / 2), S1);
          m.setMatrixAt(n, M2.multiplyMatrices(M, q.matrix));
        });
        nhom.add(m);
      }
    }
    nhom.position.set(c.di * C, 0.16, c.dj * C);
    nhom.to = (ok) => mau.forEach((g) => g.tint(ok));
    scene.add(nhom);
    this.bong = nhom;
  }
  boBong() {
    if (!this.bong) return;
    this.x.g.scene.remove(this.bong);
    for (const m of this.bong.children) m.dispose();
    this.bong = null;
  }
  /** Ô dưới chân món đang chọn (hay của cụm đang kéo). */
  veO(
    D = [...this.chon].map((o) => ({ o, k: loai(o), i: o.i, j: o.j, r: o.r ?? 0 })),
    do_ = new Set(),
    mau = this.cum ? '#8fd05a' : '#ffc23c',
  ) {
    const g = this.x.g;
    if (!this.oV) {
      if (!D.length) return;
      const geo = new THREE.PlaneGeometry(C * 0.96, C * 0.96);
      geo.rotateX(-Math.PI / 2);
      const lop = (o, xuyen) => {
        const m = new THREE.InstancedMesh(
          geo,
          new THREE.MeshBasicMaterial({
            transparent: true,
            opacity: o,
            depthWrite: false,
            depthTest: !xuyen,
            toneMapped: false,
            fog: false,
          }),
          R.SO_O,
        );
        m.frustumCulled = false;
        m.renderOrder = xuyen ? 9 : 2;
        return m;
      };
      this.oV = lop(0.8);
      this.oX = lop(0.2, true);
      this.oX.instanceMatrix = this.oV.instanceMatrix;
      /* lớp đậm nằm dưới chân món, lớp nhạt phủ lên để món cao che hết ô vẫn thấy */
      this.oV.setColorAt(0, MAU);
      this.oX.instanceColor = this.oV.instanceColor;
      g.scene.add(this.oV, this.oX);
    }
    let n = 0;
    for (const p of D) {
      MAU.set(do_.has(p) ? '#e0382a' : mau);
      for (const [i, j] of cells(R.ITEMS[p.k], p)) {
        if (n >= R.SO_O) break;
        const x = (i + 0.5) * C,
          z = Z0 + (j + 0.5) * C;
        this.oV.setMatrixAt(n, M.makeTranslation(x, groundY(x, z) + 0.05, z));
        this.oV.setColorAt(n++, MAU);
      }
    }
    this.oV.count = this.oX.count = n;
    this.oV.visible = this.oX.visible = n > 0;
    this.oV.instanceMatrix.needsUpdate = true;
    if (this.oV.instanceColor) this.oV.instanceColor.needsUpdate = true;
    this.tat = 0;
  }
  /** Cho mấy món sáng lên trong chốc lát. */
  loe(L, giay) {
    const con = new Set(this.S.do);
    this.veO(
      L.filter((o) => con.has(o)).map((o) => ({ o, k: o.k, i: o.i, j: o.j, r: o.r ?? 0 })),
      new Set(),
      '#ffd35a',
    );
    this.tat = giay;
  }
  update(dt, now) {
    if (this.oV?.visible) {
      const s = this.tat ? Math.abs(Math.sin(now * 5)) : 0.6;
      this.oV.material.opacity = 0.5 + 0.4 * s;
      this.oX.material.opacity = 0.1 + 0.14 * s;
      if (this.tat && (this.tat -= dt) <= 0) {
        this.tat = 0;
        this.veO();
      }
    }
    if (!this.nhieu) return;
    const k = this.keo;
    if (k?.doi && this.cum) {
      const w = innerWidth,
        h = innerHeight,
        b = Math.min(70, w * 0.12),
        dx = k.x < b ? k.x - b : k.x > w - b ? k.x - w + b : 0,
        dy = k.y < 130 ? k.y - 130 : k.y > h * 0.8 ? k.y - h * 0.8 : 0;
      if (dx || dy) {
        this.x.g.pan(-dx * dt * 4, -dy * dt * 4);
        this.toi(k.x, k.y);
      }
    }
    if (this.bong) {
      const p = this.bong.position,
        q = Math.min(1, dt * 18);
      p.x += (this.cum.di * C - p.x) * q;
      p.z += (this.cum.dj * C - p.z) * q;
      p.y += (0.16 + Math.sin(now * 4) * 0.03 - p.y) * q;
    }
  }
}
