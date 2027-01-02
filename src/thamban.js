// Sang thăm trại bạn qua lò sưởi Floo. Bốn thẻ: đi chơi, kết bạn, khách ghé, nhóm làng; và thanh nút lúc đang đứng ở
// trại bạn. Luật ở banbe.js.
import { THIEP_TET } from './lichtet.js';
import {
  BAN_TOI_DA,
  GIUP_NGAY,
  MOC_BAN,
  THIEP,
  canTuoi,
  choCamOn,
  conGiup,
  daCamOn,
  daGiup,
  docMa,
  dsCamOn,
  loiGiup,
  timBan,
  veMa,
} from './banbe.js';
import { NHA } from './cup.js';
import { dauNha, sach, timVe, truoc } from './dauban.js';
import { ITEMS, tenQua } from './rules.js';
import { camOnCho, sangLangDuoc, thuCho, xongDuoc5 } from './hogluat.js';

/** Gộp các phần quà cùng món, để câu báo không nói "1 bụi hoa và 3 bụi hoa". */
const gopQua = (L) => {
  const r = { bag: {}, co: {} };
  for (const q of L)
    for (const o of ['bag', 'co']) for (const [k, n] of Object.entries(q[o] ?? {})) r[o][k] = (r[o][k] ?? 0) + n;
  return r;
};

const $ = (s) => document.querySelector(s),
  TEN_THE = { di: 'Đi chơi', ketban: 'Kết bạn', khach: 'Khách', nhom: 'Nhóm' };
/** Máy chủ từ chối thì nói đúng lý do. Mã lạ hoặc mất mạng thì mới nói mạng chập chờn. */
const LOI_TUOI = {
    LIMIT: 'Hôm nay bạn đã tưới giúp trại này rồi.',
    NOT_NEEDED: 'Có người nhanh tay tưới trước mất rồi.',
    HOST_FULL: 'Hôm nay trại này đón đủ khách rồi, mai ghé lại nhé.',
    NOT_FOUND: 'Trại này vừa đóng cửa.',
  },
  LOI_THIEP = { ...LOI_TUOI, LIMIT: 'Hôm nay bạn đã gửi thiệp cho trại này rồi.' };
const LOI_XIN = {
  NO_CODE: 'Không trại nào mang mã này. Xem lại từng chữ nhé.',
  SELF: 'Đây là mã trại của bạn mà.',
  LIMIT: 'Hôm nay thử nhiều quá rồi, mai kết bạn tiếp nhé.',
  BOOK_FULL: `Danh bạ đã đủ ${BAN_TOI_DA} người.`,
  NOT_FOUND: 'Trại này đang đóng cửa.',
};

export class ThamBan {
  /**
   * g: S (trại của mình), open, sheet, snd, hint, hinh(món), gio(), mang (ds, tham, giup, camOn, và khi nối HPVN thì
   * thêm cua, xin, traLoi, bo), nhom (BangNhom hoặc null), viec (ViecTham, null khi chưa tải hoặc máy chủ chưa có),
   * sang(bạn, trại), ve(), luu, thuong(uid), camOnXong(uid[])
   */
  constructor(g) {
    this.g = g;
    this.khach = null;
    this.du = null;
    this.the = 'di';
    this.moi = 0;
    this.bao = '';
    this.nho = {};
    const e = (this.e = document.createElement('div'));
    e.id = 'tham';
    e.hidden = true;
    e.innerHTML =
      '<header><i></i><span><b></b><small></small></span></header><p role="status"></p><nav><button class="plain" data-thiep>Gửi thiệp</button><button class="plain" data-ban>Kết bạn</button><button class="plain" data-ke>Trại kế</button><button class="go" data-ve>Về nhà</button></nav>';
    document.body.append(e);
    const l = (this.lua = document.createElement('div'));
    l.id = 'luaFloo';
    l.hidden = true;
    l.innerHTML = '<i></i><i></i><i></i>';
    document.body.append(l);
    const nut = (k, f) => {
      e.querySelector(`[data-${k}]`).onclick = () => {
        this.g.snd.pop();
        f();
      };
    };
    nut('ve', () => void this.ve());
    nut('thiep', () => this.bangThiep());
    nut('ban', () => void this.ketBanKhach());
    nut('ke', () => {
      const b = this.keTiep();
      if (b) void this.sang(b);
    });
  }
  /** Lửa xanh trùm màn hình, gọi doi() lúc kín hẳn rồi rút xuống. */
  async quaLua(doi) {
    const l = this.lua,
      cho = (ms) => new Promise((ok) => setTimeout(ok, ms));
    l.hidden = false;
    l.className = '';
    void l.offsetWidth;
    l.classList.add('len');
    this.g.snd.floo?.();
    await cho(620);
    try {
      await doi();
    } finally {
      await cho(120);
      l.classList.add('tan');
      await cho(700);
      l.hidden = true;
      l.className = '';
    }
  }

  /* ---- bảng lò sưởi ---- */
  get dangMo() {
    return this.g.sheet.open && !!$('#sheet .theFloo');
  }
  get ds() {
    return [...(this.du?.ban ?? []).map((x) => ({ ...x, quen: true })), ...(this.du?.goiY ?? [])];
  }
  laBan(uid) {
    return !!this.du?.ban.some((x) => x.uid === uid);
  }
  /**
   * the: thẻ muốn xem. Bỏ trống thì có khách mới vào thẻ khách, có người ngỏ lời vào thẻ kết bạn, không thì đi chơi.
   */
  async mo(the) {
    const b = this.g.S().ban;
    if (!b) return;
    if (this.g.S().do.some((o) => o.k === 'lofloo')) b.xem = 1;
    const moi = b.moi ?? 0;
    if (!this.dangMo) {
      this.moi = 0;
      this.bao = '';
      this.nho = {};
    }
    if (moi) {
      this.moi = moi;
      the ??= this.g.mang.xin && b.so.slice(0, moi).some((o) => o.viec === 'xin') ? 'ketban' : 'khach';
      b.moi = 0;
      this.g.luu();
    }
    this.the = the ?? 'di';
    this.veBang();
    if (this.the === 'nhom') void this.g.nhom?.tai();
    await this.tai();
  }
  async tai() {
    this.hong = false;
    try {
      const r = await this.g.mang.ds();
      this.du = { ban: [], xin: [], goiY: [], ...r };
    } catch (e) {
      console.warn('chưa lấy được bạn bè', e);
      this.hong = true;
    }
    this.lai();
  }
  /** Vẽ lại tại chỗ: giữ chỗ đang cuộn và nút đang chọn. */
  lai() {
    if (!this.dangMo) return;
    const s = this.g.sheet,
      y = s.scrollTop,
      o = document.activeElement?.id === 'maBan' ? document.activeElement : null,
      vt = o?.value === (this.nho.ma ?? '') ? o.selectionStart : 9;
    this.veBang();
    s.scrollTop = y;
    if (o) {
      const m = $('#maBan');
      m?.focus({ preventScroll: true });
      m?.setSelectionRange(vt, vt);
    }
  }
  veBang() {
    const s = this.g.S(),
      T = ['di', ...(this.g.mang.xin ? ['ketban'] : []), 'khach', ...(this.g.nhom ? ['nhom'] : [])],
      cham = { ketban: !!this.du?.xin.length, khach: dsCamOn(s, this.g.gio()).length > 0, nhom: !!this.g.nhom?.nhac };
    if (!T.includes(this.the)) this.the = 'di';
    const than = {
      di: () => this.theDi(),
      ketban: () => this.theKetBan(),
      khach: () => this.theKhach(),
      nhom: () => this.g.nhom.html(),
    }[this.the]();
    this.g.open(
      `<div class="dauFloo">${this.g.hinh('lofloo')}<h2>Lò sưởi Floo</h2></div><div class="theSo theFloo" role="tablist" aria-label="Lò sưởi Floo">${T.map((k) => `<button role="tab" data-the="${k}" aria-selected="${k === this.the}">${TEN_THE[k]}${cham[k] ? '<i class="chamDo" aria-hidden="true"></i>' : ''}</button>`).join('')}</div>${than}`,
      (b) => {
        const nghe = (q, f) =>
          b.querySelectorAll(q).forEach((x) => {
            x.onclick = () => f(x.dataset, x);
          });
        nghe('[data-the]', (d) => {
          if (d.the === this.the) return;
          this.g.snd.tick();
          this.the = d.the;
          this.bao = '';
          this.nho = {};
          this.veBang();
          $('.theFloo [aria-selected=true]')?.focus({ preventScroll: true });
          if (d.the === 'nhom') void this.g.nhom.tai();
        });
        nghe('[data-lang]', () => {
          this.g.snd.pop();
          this.g.sheet.close();
          void this.g.sangLang?.();
        });
        nghe('[data-sang]', (d) => void this.sang(this.ds[+d.sang]));
        nghe('[data-lai]', () => {
          this.hong = false;
          this.du = null;
          this.lai();
          void this.tai();
        });
        nghe('[data-toi]', (d) => {
          this.the = d.toi;
          this.veBang();
        });
        nghe(
          '[data-camon]',
          (d) => void this.camOn(d.camon ? [this.so[+d.camon].uid] : dsCamOn(this.g.S(), this.g.gio())),
        );
        nghe('[data-ghe]', (d) => void this.sang(this.so[+d.ghe]));
        nghe('[data-lam]', (d) => void this.xin({ hostUid: this.so[+d.lam].uid }, this.so[+d.lam].ten));
        this.g.viec?.noi(b);
        if (b.querySelector('.goMa')) this.noiKetBan(b, nghe);
        if (this.the === 'nhom') this.g.nhom.noi(b);
      },
    );
  }
  cho() {
    return this.hong
      ? '<p>Lửa chưa bén, mạng đang chập chờn.</p><button class="go wide" data-lai>Thử lại</button>'
      : '<p class="phu" role="status">Đang gọi tên các bạn vào ngọn lửa…</p>';
  }
  theDi() {
    const s = this.g.S(),
      b = s.ban,
      con = conGiup(s),
      m = MOC_BAN[b.moc],
      qua = m
        ? [m[1].ba ? 'một phần quà lớn tự chọn' : tenQua(m[1]), m[1].mon && ITEMS[m[1].mon].vi.toLowerCase()]
            .filter(Boolean)
            .join(' và ')
        : '';
    const dau = `<p>Ném một nhúm bột, đọc tên một người bạn, là sang tới trại của họ. ${con ? `Hôm nay giúp ${con === GIUP_NGAY ? `${GIUP_NGAY} trại đầu` : `thêm ${con} trại`} thì mỗi trại được một phần quà tự chọn.` : 'Hôm nay nhận đủ quà rồi, sang giúp nữa thì bạn mình vẫn vui.'}</p>${this.hangLang()}`;
    const moc = m
      ? `<div class="row">${m[1].mon ? this.g.hinh(m[1].mon) : this.g.hinh(Object.keys(m[1].co ?? {})[0] ?? 'phan')}<span><b>Giúp bạn ${b.n} trên ${m[0]} lần</b><small>Tới ${m[0]} lần được ${qua}</small><i class="vach" style="--k:${Math.min(100, (b.n / m[0]) * 100)}%"></i></span></div>`
      : `<p class="phu">Bạn đã giúp ${b.n} lần. Cả làng Ottery đều biết tên bạn.</p>`;
    if (!this.du || this.hong) return `${dau}${this.cho()}${moc}`;
    const hang = ([x, i]) => {
      const da = daGiup(s, x.uid),
        n = x.khat ?? 0;
      return `<button class="row dt" data-sang="${i}">${dauNha(x)}<span><b>${sach(x.ten)} ${timVe(timBan(s, x.uid))}</b>${x.hieu ? `<i class="danhNho">${sach(x.hieu)}</i>` : ''}<small>${da ? 'Hôm nay giúp rồi' : n ? `${n} luống đang khát` : 'Ruộng còn ướt, để lại thiệp cũng vui'}${x.cap ? `, trại cấp ${x.cap}` : ''}</small></span><em>Sang</em></button>`;
    };
    const Q = this.ds.map((x, i) => [x, i]).sort((a, c) => this.canGhe(c[0]) - this.canGhe(a[0])),
      ban = Q.filter(([x]) => x.quen),
      goi = Q.filter(([x]) => !x.quen);
    return `${dau}${this.du.thu ? '<p class="phu">Bản thử chưa nối HPVN, nên đây là bạn học do máy dựng.</p>' : ''}${ban.map(hang).join('')}${ban.length ? '' : this.g.mang.xin ? '<p>Danh bạ còn trống. Xin bạn mình mã trại rồi gõ vào thẻ Kết bạn là sang chơi được.</p><button class="go wide" data-toi="ketban">Kết bạn bằng mã trại</button>' : '<p>Chưa có ai trong danh bạ.</p>'}${goi.length ? `<h3 class="tieu">Trại cùng nhà đang mở cửa</h3>${goi.map(hang).join('')}` : ''}${this.g.viec?.hangDi() ?? ''}${moc}`;
  }
  /** Đường sang làng Hogsmeade, chỉ có khi đã mở đường và phố đã sẵn sàng (g.sangLang). */
  hangLang() {
    const s = this.g.S();
    if (!this.g.sangLang || !sangLangDuoc(s)) return '';
    const n = thuCho(s).length;
    return `<button class="row dt" data-lang>${this.g.hinh('hog-lang')}<span><b>Làng Hogsmeade</b><small>${xongDuoc5(s) ? 'Việc của làng xong rồi, sang xem nhé' : camOnCho(s).length ? 'Bưu cục có thư cảm ơn vừa tới' : n ? `Bưu cục có ${n} lá thư đang chờ trả lời` : 'Quán Ba Cây Chổi, bưu cục cú và một con phố dài'}</small></span><em>Sang</em></button>`;
  }
  /** Trại đáng ghé: ruộng khát mà hôm nay mình chưa giúp. */
  canGhe(x) {
    return x.khat > 0 && !daGiup(this.g.S(), x.uid) ? 1 : 0;
  }
  theKetBan() {
    if (!this.du || this.hong) return this.cho();
    const d = this.du,
      t = d.toi ?? {},
      n = this.nho;
    return `${d.xin.length ? `<h3 class="tieu">Đang chờ bạn trả lời</h3>${d.xin.map((x) => `<div class="row">${dauNha(x)}<span><b>${sach(x.ten)}</b><small>Muốn kết bạn${x.cap ? `, trại cấp ${x.cap}` : ''}</small></span><button class="plain nho" data-khong="${sach(x.uid)}">Thôi</button><button class="go" data-nhan="${sach(x.uid)}">Nhận lời</button></div>`).join('')}` : ''}
      <h3 class="tieu">Mã trại của bạn</h3><div class="maTrai"><b aria-label="${(t.ma ?? '').split('').join(' ')}">${veMa(t.ma) || '…'}</b><button class="go" data-chep ${t.ma ? '' : 'disabled'}>${n.chep ? 'Đã chép' : 'Chép mã'}</button></div><p class="phu">Đưa mã này cho bạn mình. Có mã thì khác nhà cũng kết bạn được.</p>
      <h3 class="tieu">Bạn mình có mã</h3><form class="goMa"><input id="maBan" aria-label="Mã trại của bạn mình" placeholder="Sáu chữ, ví dụ ABC 234" maxlength="9" autocomplete="off" autocapitalize="characters" spellcheck="false" enterkeyhint="send" value="${sach(n.ma ?? '')}"><button class="go" ${n.dang ? 'disabled' : ''}>Kết bạn</button></form><p class="phu baoMa" role="status">${sach(this.bao)}</p>
      <label class="batCd"><span><b>Mở cửa cho người cùng nhà</b><small>Người cùng nhà thấy trại bạn ở thẻ Đi chơi, sang tưới giúp được dù chưa kết bạn</small></span><input type="checkbox" data-cua ${t.moCua ? 'checked' : ''}><i></i></label>
      ${d.ban.length ? `<details class="danhBa" ${n.ba ? 'open' : ''}><summary>Danh bạ, ${d.ban.length} trên ${BAN_TOI_DA} người</summary>${d.ban.map((x) => `<div class="row">${dauNha(x)}<span><b>${sach(x.ten)}</b><small>${x.hpvn ? 'Bạn trên HPVN' : x.cap ? `Trại cấp ${x.cap}` : ''}</small></span>${x.hpvn ? '' : `<button class="plain nho" data-bo="${sach(x.uid)}">${n.bo === x.uid ? 'Chạm lần nữa' : 'Thôi kết bạn'}</button>`}</div>`).join('')}</details>` : ''}`;
  }
  noiKetBan(b, nghe) {
    const lam = async (f, xong) => {
      try {
        await f();
        this.g.snd.pop();
        xong?.();
      } catch (e) {
        console.warn('kết bạn chưa xong', e);
        this.g.snd.no();
        this.bao = LOI_XIN[e.code] ?? 'Mạng chập chờn, thử lại sau nhé.';
      }
      await this.tai();
    };
    nghe('[data-nhan]', (d) => {
      const x = this.du.xin.find((q) => q.uid === d.nhan);
      void lam(
        () => this.g.mang.traLoi(d.nhan, true),
        () => {
          this.g.snd.win();
          this.bao = `Bạn và ${x.ten} đã có tên trong danh bạ của nhau.`;
        },
      );
    });
    nghe('[data-khong]', (d) => void lam(() => this.g.mang.traLoi(d.khong, false)));
    nghe('[data-chep]', async () => {
      const m = veMa(this.du.toi.ma);
      try {
        await navigator.clipboard.writeText(m);
      } catch {
        /* trang nhúng có thể cấm chép: chọn sẵn chữ rồi chép kiểu cũ */
        const r = document.createRange();
        r.selectNodeContents($('.maTrai b'));
        const c = getSelection();
        c.removeAllRanges();
        c.addRange(r);
        if (!document.execCommand('copy')) {
          this.bao = 'Nhấn giữ vào mã để chép nhé.';
          this.g.snd.no();
          return void this.baoMa();
        }
        c.removeAllRanges();
      }
      this.g.snd.pop();
      this.nho.chep = 1;
      this.lai();
    });
    const f = b.querySelector('.goMa'),
      o = b.querySelector('#maBan');
    o.oninput = () => {
      this.nho.ma = o.value;
    };
    f.onsubmit = (e) => {
      e.preventDefault();
      if (this.nho.dang) return;
      const m = docMa(o.value);
      this.nho.ma = o.value;
      if (!m) {
        this.bao = 'Mã trại gồm sáu chữ và số, không có O, I, L, 0, 1.';
        this.g.snd.no();
        this.lai();
        return;
      }
      this.nho.dang = 1;
      this.lai();
      void this.xin({ code: m }).then(() => this.tai());
    };
    const c = b.querySelector('[data-cua]');
    c.onchange = () => {
      const mo = c.checked;
      this.du.toi.moCua = mo;
      void lam(
        () => this.g.mang.cua(mo),
        () => {
          this.bao = '';
          this.g.hint(
            mo ? 'Cửa trại đã mở. Người cùng nhà ghé được rồi.' : 'Cửa trại đã đóng. Bạn bè vẫn sang được.',
            3.5,
          );
        },
      );
    };
    nghe('[data-bo]', (d) => {
      if (this.nho.bo !== d.bo) {
        this.nho.bo = d.bo;
        this.nho.ba = 1;
        this.g.snd.tick();
        return this.lai();
      }
      this.nho.bo = null;
      void lam(() => this.g.mang.bo(d.bo));
    });
    const L = b.querySelector('.danhBa');
    if (L)
      L.ontoggle = () => {
        this.nho.ba = L.open;
      };
  }
  baoMa() {
    const x = $('.baoMa');
    if (x) x.textContent = this.bao;
  }
  /** Ngỏ lời kết bạn, bằng mã trại hoặc với người vừa gặp. Trả về true nếu máy chủ đã nhận lời. */
  async xin(d, ten) {
    try {
      const r = await this.g.mang.xin(d);
      this.nho.dang = 0;
      if (d.code) this.nho.ma = '';
      this.g.snd.pop();
      this.bao = r.da
        ? `Bạn và ${r.ten} đã có tên trong danh bạ của nhau.`
        : `Cú đã mang lời kết bạn tới ${r.ten ?? ten}. Chờ bạn ấy nhận lời nhé.`;
      if (this.the !== 'ketban' || !this.dangMo) this.g.hint(this.bao, 4.5);
      (this.daXin ??= new Set()).add(d.hostUid);
      this.lai();
      return r;
    } catch (e) {
      console.warn('chưa ngỏ lời được', e);
      this.nho.dang = 0;
      this.g.snd.no();
      this.bao = LOI_XIN[e.code] ?? 'Mạng chập chờn, thử lại sau nhé.';
      if (this.the !== 'ketban' || !this.dangMo) this.g.hint(this.bao, 4);
      this.lai();
      return null;
    }
  }
  theKhach() {
    const s = this.g.S(),
      nay = this.g.gio(),
      L = (this.so = s.ban.so),
      cho = dsCamOn(s, nay),
      nut = (o, i) => {
        if (choCamOn(o, nay)) return `<button class="go" data-camon="${i}">Cảm ơn</button>`;
        if (o.viec === 'xin')
          return this.g.mang.xin && this.du?.xin.some((x) => x.uid === o.uid)
            ? '<button class="go" data-toi="ketban">Trả lời</button>'
            : '';
        if (!o.uid) return '';
        if (this.g.mang.xin && this.du && !this.laBan(o.uid))
          return this.daXin?.has(o.uid)
            ? '<em>Đã ngỏ lời</em>'
            : `<button class="plain nho" data-lam="${i}">Kết bạn</button>`;
        return `<button class="plain nho" data-ghe="${i}">Sang</button>`;
      };
    if (!L.length)
      return `<p>Chưa có ai ghé trại mình. ${this.g.mang.xin ? 'Kết bạn, hoặc mở cửa cho người cùng nhà, thì sẽ có người sang tưới giúp.' : 'Bạn sang giúp người ta trước, mai họ sẽ ghé lại.'}</p><button class="go wide" data-toi="${this.g.mang.xin ? 'ketban' : 'di'}">${this.g.mang.xin ? 'Kết bạn' : 'Đi chơi'}</button>`;
    return `<p>Khách tưới giúp thì để lại bình tưới bên luống, gửi thiệp thì cú gác trên bệ lò. Chạm vào là cảm ơn, hoặc cảm ơn ở đây.</p>${this.g.viec?.hangKhach() ?? ''}${cho.length > 1 ? `<button class="go wide" data-camon="">Cảm ơn cả ${cho.length} người</button>` : ''}${L.map((o, i) => `<div class="row ghe ${i < this.moi ? 'vuaToi' : ''}">${dauNha(o)}<span><b>${sach(o.ten)}</b><small>${loiGiup(o)}</small><small class="gioGhe">${truoc(o.luc, nay)}${o.on ? ', đã cảm ơn' : ''}</small></span>${nut(o, i)}</div>`).join('')}`;
  }
  /** Gửi lời cảm ơn. Dấu khách biến mất ngay; mạng hỏng thì bày lại như cũ. */
  async camOn(L) {
    const s = this.g.S(),
      U = L.filter(Boolean);
    if (!U.length) return;
    const cu = s.ban.so.filter((o) => U.includes(o.uid) && !o.on);
    for (const u of U) daCamOn(s, u);
    const ten = [...new Set(cu.map((o) => o.ten))];
    this.g.snd.pop();
    this.g.camOnXong(cu);
    this.lai();
    try {
      await this.g.mang.camOn(U);
      this.g.luu();
      this.g.hint(`Cú đã mang lời cảm ơn tới ${ten.length > 1 ? `${ten.length} người bạn` : ten[0]}.`, 3.5);
    } catch (e) {
      console.warn('chưa cảm ơn được', e);
      for (const o of cu) delete o.on;
      this.g.hint('Mạng chập chờn, lời cảm ơn chưa đi được.', 3.5);
      this.lai();
    }
  }

  /* ---- lúc đang ở trại bạn ---- */
  /** Sang trại b. Đang ở trại khác thì đi thẳng, khỏi về nhà. */
  async sang(b) {
    if (!b?.uid || this.ban) return;
    this.ban = true;
    this.g.sheet.close();
    const cu = this.khach;
    if (!cu) this.daGhe = new Set();
    if (cu?.tuoi.size && !cu.gui) await this.gui();
    this.daGhe.add(b.uid);
    try {
      await this.quaLua(async () => {
        const x = await this.g.mang.tham(b.uid),
          ban = { ...b, ...(x.ban ?? {}) };
        await this.g.sang(ban, x.trai);
        this.khach = { b: ban, tuoi: new Set(), gui: false, thiep: false };
        document.body.classList.add('tham');
        $('#hint').classList.remove('on');
        /* lời nhắc của trại mình không theo sang nhà bạn */
        this.e.hidden = false;
        this.veThanh();
        this.g.viec?.vao();
      });
    } catch (e) {
      console.warn('chưa sang được', e);
      this.g.hint(
        e.code === 'NOT_FOUND'
          ? `Trại của ${b.ten} đang đóng cửa.`
          : `Lửa tắt giữa chừng, chưa sang được trại ${b.ten}. Thử lại sau nhé.`,
        4.5,
      );
      this.veThanh();
    } finally {
      this.ban = false;
    }
  }
  /** Trại đáng ghé tiếp theo mà chuyến này chưa ghé. */
  keTiep() {
    return this.ds.find((x) => this.canGhe(x) && !this.daGhe?.has(x.uid)) ?? null;
  }
  veThanh() {
    const k = this.khach;
    if (!k) return;
    const e = this.e,
      n = canTuoi(this.g.dangXem()).length,
      da = daGiup(this.g.S(), k.b.uid),
      nut = (q, an) => {
        e.querySelector(`[data-${q}]`).hidden = an;
      };
    e.querySelector('header i').outerHTML = dauNha(k.b);
    e.querySelector('b').textContent = `Trại của ${k.b.ten}`;
    /* có danh hiệu thì hiện thay dòng nhà và cấp: huy hiệu nhà đã nằm cạnh tên, thêm nữa thì thanh dài quá */
    e.querySelector('small').textContent =
      k.b.hieu || [NHA[k.b.nha] && `Nhà ${NHA[k.b.nha].vi}`, k.b.cap && `cấp ${k.b.cap}`].filter(Boolean).join(', ');
    e.querySelector('p').textContent = n
      ? `${n} luống đang khát. Quét tay qua để tưới giúp.`
      : k.tuoi.size
        ? 'Tưới xong cả rồi. Cảm ơn bạn!'
        : da
          ? 'Hôm nay bạn đã giúp trại này.'
          : this.g.dangXem().weather === 'mua'
            ? 'Trời đang mưa, ruộng khỏi tưới. Gửi một tấm thiệp nhé.'
            : (k.b.loi ?? 'Ruộng còn ướt. Gửi một tấm thiệp nhé.');
    nut('thiep', k.thiep);
    nut('ban', !this.g.mang.xin || k.b.quen !== false);
    nut('ke', !!n || !this.keTiep());
    const b = e.querySelector('[data-ban]');
    b.disabled = !!k.b.daXin;
    b.textContent = k.b.daXin ? 'Đã ngỏ lời' : 'Kết bạn';
  }
  async ketBanKhach() {
    const k = this.khach;
    if (!k || k.b.daXin) return;
    k.b.daXin = true;
    this.veThanh();
    const r = await this.xin({ hostUid: k.b.uid }, k.b.ten);
    if (!r) k.b.daXin = false;
    else if (r.da) k.b.quen = true;
    this.veThanh();
  }
  /** Vừa tưới xong luống i ở trại bạn. */
  tuoi(i) {
    const k = this.khach;
    if (!k) return;
    k.tuoi.add(i);
    this.veThanh();
    if (!canTuoi(this.g.dangXem()).length) void this.gui();
  }
  /** Báo máy chủ các luống đã tưới. Máy chủ nhận rồi mới có quà. */
  async gui() {
    const k = this.khach;
    if (!k || k.gui || !k.tuoi.size) return;
    k.gui = true;
    try {
      await this.g.mang.giup(k.b.uid, { viec: 'tuoi', luong: [...k.tuoi] });
      this.qua(k);
    } catch (e) {
      console.warn('chưa gửi được', e);
      if (LOI_TUOI[e.code]) this.g.hint(LOI_TUOI[e.code], 4);
      else {
        k.gui = false;
        this.g.hint('Mạng chập chờn, chưa báo được cho bạn. Lúc rời trại sẽ thử lại.', 4);
      }
    }
  }
  qua(k) {
    const r = this.g.thuong(k.b.uid);
    if (r) {
      this.g.snd.win();
      const mon = r.mon ? ITEMS[r.mon].vi.toLowerCase() : '';
      const chon = r.ba.length ? `${r.ba.length > 1 ? 'hai' : 'một'} phần quà tự chọn` : '';
      this.g.hint(
        r.qua.length || mon || chon
          ? `Cảm ơn ${`${k.b.ten}`.trim()} đã đón khách! Bạn được ${[tenQua(gopQua(r.qua)), mon && `một ${mon}`, chon].filter(Boolean).join(', ')}${chon ? ', về trại mở Hôm nay để chọn' : ''}.`
          : `${k.b.ten} sẽ thấy tên bạn khi về trại.`,
        5,
      );
    }
    this.veThanh();
  }
  bangThiep() {
    const k = this.khach;
    if (!k) return;
    this.g.open(
      `<h2>Gửi thiệp cho ${sach(k.b.ten)}</h2><p>Chọn một tấm, cú sẽ gác nó trên bệ lò sưởi.</p>${Object.entries(
        this.g.tet?.() ? { ...THIEP_TET, ...THIEP } : THIEP,
      )
        .map(
          ([id, t]) =>
            `<button class="row dt thiep ${THIEP_TET[id] ? 'thiepTet' : ''}" data-t="${id}"><span><b>${t}</b></span></button>`,
        )
        .join('')}`,
      (x) =>
        x.querySelectorAll('[data-t]').forEach((n) => {
          n.onclick = async () => {
            this.g.sheet.close();
            k.thiep = true;
            this.veThanh();
            try {
              await this.g.mang.giup(k.b.uid, { viec: 'thiep', thiep: n.dataset.t });
              this.g.snd.pop();
              if (!daGiup(this.g.S(), k.b.uid)) this.qua(k);
              else this.g.hint('Thiệp đã nằm trên bệ lò sưởi.', 3);
            } catch (e) {
              console.warn('chưa gửi được thiệp', e);
              if (!LOI_THIEP[e.code]) k.thiep = false;
              this.g.hint(LOI_THIEP[e.code] ?? 'Mạng chập chờn, thiệp chưa gửi được.', 3.5);
              this.veThanh();
            }
          };
        }),
    );
  }
  async ve() {
    const k = this.khach;
    if (!k || this.ban) return;
    this.ban = true;
    if (k.tuoi.size && !k.gui) await this.gui();
    try {
      await this.quaLua(async () => {
        this.khach = null;
        document.body.classList.remove('tham');
        this.e.hidden = true;
        this.g.viec?.ra();
        await this.g.ve();
      });
    } finally {
      this.ban = false;
    }
  }
}
