// Thẻ "Nhóm làng" trong bảng lò sưởi: tìm nhóm, góp hàng cho đơn lớn, xem ai góp gì. Luật ở nhomlang.js, máy chủ giữ
// nhóm.
// Hàng góp đi ba bước: để riêng trong trại, lưu, rồi mới báo máy chủ. Mất mạng ở bước nào thì hàng vẫn nằm ở ô để
// riêng, lần sau gửi tiếp.
import { capTrai, ngayTrai } from './cap.js';
import { dauNha, sach, truoc } from './dauban.js';
import { mauDat } from './ao.js';
import {
  MOC_NHOM,
  NHOM,
  NGUOI_NHOM,
  QUA_LO,
  TEN_NHOM,
  chotRieng,
  congCua,
  deRieng,
  gopBanhNhom,
  gopNhom,
  mayBanh,
  mayGop,
  nhomMoi,
  soNhom,
  theNhom,
  traNhom,
  xemNhom,
  xoayNhom,
} from './nhomlang.js';
import { GOODS, ITEMS } from './rules.js';

const thuong = (t) => t[0].toLowerCase() + t.slice(1),
  ma = () => `gop-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
/** Máy chủ trả lời dứt khoát là không nhận: trả hàng về kho. Các lỗi khác thì giữ hàng ở ô để riêng rồi gửi lại. */
const TRA_HANG = {
  FULL: 'Món này vừa có người góp đủ, hàng đã về lại kho.',
  OLD_ORDER: 'Đơn này vừa khép lại, hàng đã về lại kho.',
  NOT_MEMBER: 'Bạn không còn ở nhóm này, hàng đã về lại kho.',
  NOT_FOUND: 'Nhóm này không còn nữa, hàng đã về lại kho.',
};
const LOI = {
  FULL_GROUP: 'Nhóm vừa đủ người rồi. Thử nhóm khác nhé.',
  IN_GROUP: 'Bạn đang ở một nhóm rồi.',
  NOT_FOUND: 'Nhóm này không còn nhận người.',
};

export class BangNhom {
  /**
   * g: S (trại của mình), noi { hoi(việc, dữ liệu) } , hinh(món), ten(người), snd, hint, luu, veLai() vẽ lại bảng,
   * sang(người) sang thăm, xong(đơn) lúc cả nhóm vừa góp đủ, tet() phần nồi bánh Tết của nhóm (hoitet.js), null ngoài
   * dịp Tết
   */
  constructor(g) {
    this.g = g;
    this.v = null;
    this.hong = false;
    this.chon = -1;
    this.hoiRoi = false;
    this.ban = false;
  }
  get cho() {
    return this.g.S().nhom?.cho ?? null;
  }
  /** Có việc đáng ghé xem: đơn chưa xong mà mình chưa góp đủ phần. */
  get nhac() {
    const d = this.v?.nhom?.don;
    return !!d && !d.xong && !d.du;
  }
  nhan(r) {
    const xongCu = this.v?.nhom?.don,
      d = r.nhom?.don;
    this.v = r;
    this.hong = false;
    if (r.nhom) soNhom(this.g.S());
    r.thu?.();
    if (d?.xong && xongCu && xongCu.tuan === d.tuan && !xongCu.xong) this.g.xong(NHOM[d.i]);
  }
  /** Hỏi máy chủ tình hình nhóm. Còn hàng để riêng từ lần trước thì gửi nốt. */
  async tai() {
    if (this.dangTai) return;
    this.dangTai = true;
    try {
      if (this.cho) await this.gui();
      await this.g.tet?.()?.guiBanh(this);
      this.nhan(await this.g.noi.hoi('xem'));
    } catch (e) {
      console.warn('chưa xem được nhóm', e);
      this.hong = true;
    } finally {
      this.dangTai = false;
      this.g.veLai();
    }
  }
  async viec(viec, d) {
    if (this.ban) return;
    this.ban = true;
    this.g.veLai();
    try {
      this.nhan(await this.g.noi.hoi(viec, d));
      this.chon = -1;
      this.hoiRoi = false;
      this.g.snd.pop();
      this.g.luu();
    } catch (e) {
      console.warn('nhóm chưa trả lời', viec, e);
      this.g.hint(LOI[e.code] ?? 'Mạng chập chờn, thử lại sau nhé.', 4);
      if (LOI[e.code]) void this.tai();
    } finally {
      this.ban = false;
      this.g.veLai();
    }
  }
  gop(g, so) {
    const s = this.g.S(),
      d = this.v?.nhom?.don;
    if (!d || this.dangGui || !deRieng(s, g, so, d.tuan, ma(), s.order.need?.[g] ?? 0)) return this.g.snd.no();
    this.g.snd.go();
    this.g.luu();
    return this.gui();
  }
  /** Gửi phần hàng đang để riêng. */
  async gui() {
    const c = this.cho;
    if (!c || this.dangGui) return;
    this.dangGui = true;
    this.g.veLai();
    try {
      const r = await this.g.noi.hoi('gop', { ma: c.id }),
        n = chotRieng(this.g.S(), r.nhan);
      this.nhan(r);
      this.g.snd.pop();
      this.g.luu();
      if (n < c.n) this.g.hint(`Làng chỉ cần thêm ${n} ${GOODS[c.g]}, phần còn lại đã về kho.`, 4.5);
    } catch (e) {
      console.warn('chưa góp được', e);
      if (TRA_HANG[e.code]) {
        chotRieng(this.g.S(), 0);
        this.g.luu();
        this.g.hint(TRA_HANG[e.code], 4.5);
        this.dangGui = false;
        await this.g.noi.hoi('xem').then(
          (r) => this.nhan(r),
          () => 0,
        );
      }
    } finally {
      this.dangGui = false;
      this.g.veLai();
    }
  }

  /** Dòng ngắn cho Sổ trại. */
  dong() {
    const G = this.v?.nhom,
      d = G?.don;
    if (!G) return ['Đơn lớn của làng', `Hai tới sáu trại cùng góp hàng mỗi tuần, ai góp cũng có quà`, 'Xem'];
    if (!d) return [TEN_NHOM[G.ten], G.nguoi.length < 2 ? 'Nhóm đang chờ thêm người' : 'Chờ đơn mới của làng', 'Xem'];
    const k = congCua(d.gop) / (congCua(d.need) || 1);
    return [
      NHOM[d.i].ten,
      d.xong
        ? 'Cả nhóm đã góp xong đơn này'
        : d.du
          ? 'Bạn góp đủ phần rồi, nhóm đang làm nốt'
          : 'Nhóm đang chờ phần của bạn',
      d.xong || d.du ? 'Xem' : 'Góp',
      k,
    ];
  }

  html() {
    if (!this.v)
      return this.hong
        ? '<p>Mạng đang chập chờn, chưa hỏi được nhóm.</p><button class="go wide" data-n="lai">Thử lại</button>'
        : '<p class="phu" role="status">Đang hỏi thăm nhóm…</p>';
    return this.v.nhom ? this.trong(this.v.nhom) : this.ngoai();
  }
  /** Chưa có nhóm nào. */
  ngoai() {
    const v = this.v,
      may = this.g.noi.thu;
    if (this.chon >= 0)
      return `<h3 class="tieu">Chọn tên nhóm</h3><div class="tenNhom" role="radiogroup" aria-label="Tên nhóm">${TEN_NHOM.map((t, i) => `<button role="radio" aria-checked="${i === this.chon}" data-ten="${i}">${t}</button>`).join('')}</div><button class="go wide" data-n="lap" ${this.ban ? 'disabled' : ''}>Lập ${TEN_NHOM[this.chon]}</button><button class="plain" data-n="thoi">Thôi</button>`;
    return `<div class="speaker">${this.g.hinh('molly')}<div><h2>Đơn lớn của làng</h2><p>${v.matCho ? 'Bạn vắng hơi lâu nên nhóm cũ đã nhường chỗ cho người khác. Mình tìm nhóm mới nhé.' : `Mỗi tuần làng nhờ một việc mà một trại làm không xuể. Hai tới sáu trại góp chung, ai góp cũng có quà bày sân.`}</p></div></div>
      ${
        v.ds?.length
          ? `<h3 class="tieu">${may ? 'Nhóm đang đợi bạn' : 'Nhóm của bạn bè'}</h3>${v.ds
              .map(
                (x) =>
                  `<div class="row">${dauNha(x.ban[0])}<span><b>${TEN_NHOM[x.ten]}</b><small>${x.so} người, có ${sach(
                    x.ban
                      .map((b) => b.ten)
                      .slice(0, 2)
                      .join(' và '),
                  )}</small></span><button class="go" data-vao="${x.id}" ${this.ban ? 'disabled' : ''}>Vào</button></div>`,
              )
              .join('')}`
          : ''
      }
      ${may ? '' : `<button class="go wide" data-n="ghep" ${this.ban ? 'disabled' : ''}>Tìm nhóm giúp tôi</button><button class="plain" data-n="chon">Lập nhóm riêng với bạn bè</button>`}`;
  }
  trong(G) {
    const s = this.g.S(),
      d = G.don,
      D = d && NHOM[d.i],
      n = s.nhom?.n ?? 0,
      moc = MOC_NHOM.find((q) => q > n),
      may = this.g.noi.thu,
      c = this.cho,
      hoa = QUA_LO.hoa;
    const nguoi = G.nguoi
      .map(
        (p) =>
          `<div class="row ng">${dauNha(p)}<span><b>${sach(p.ten)}${p.toi && p.ten !== 'Bạn' ? ' (bạn)' : ''}</b><small>${p.vang ? `Vắng ${p.vang} ngày` : !d ? `Trại cấp ${p.cap}` : p.phan ? `Đã góp ${Math.max(1, Math.round(p.phan * 100))}% đơn này` : 'Chưa góp món nào'}</small></span>${p.toi ? '' : `<button class="plain nho" data-tham="${sach(p.uid)}">Sang</button>`}</div>`,
      )
      .join('');
    const don = !d
      ? `<p>${G.nguoi.length < 2 ? 'Nhóm mới có mình bạn. Đủ hai người thì làng mới nhờ. Bạn bè của bạn sẽ thấy nhóm này ở thẻ Nhóm của họ.' : 'Đơn mới sẽ tới khi có đủ hai người còn chơi trong tuần.'}</p>`
      : `<div class="speaker">${this.g.hinh(D.who)}<div><h2>${D.ten}</h2><p>${d.xong ? D.tin : D.say}</p></div></div><p class="phu">${d.xong ? `Xong rồi! ${d.het - G.nay > 1 ? `Đơn mới tới sau ${d.het - G.nay} ngày.` : 'Ngày mai có đơn mới.'}` : `Còn ${d.het - G.nay} ngày${d.mo ? ', mấy ngày cuối ai góp bao nhiêu cũng được' : ''}. Cả nhóm góp chung.`}</p>${this.hang(d)}
      <div class="row ${d.du ? 'du' : ''}">${this.g.hinh(D.tang[0])}<span><b>${D.tang[1]} ${thuong(ITEMS[D.tang[0]].vi)} cho mỗi người đã góp</b><small>${d.du ? (d.xong ? 'Quà của bạn đã nằm trong khay Xây' : 'Bạn góp đủ phần rồi, cả nhóm xong là có quà') : `Bạn góp thêm một chút nữa là có phần${d.xong ? '' : `. Hết tuần chưa xong thì vẫn có ${hoa} khóm hoa`}`}</small></span></div>`;
    return `<h3 class="tieu tenN">${TEN_NHOM[G.ten]}<small>${G.xong ? `đã giúp làng ${G.xong} lần` : 'nhóm mới'}</small></h3>${don}${this.g.tet?.()?.nhomHtml(G.tet, G.nguoi, this) ?? ''}${moc ? `<p class="phu">${n ? `Bạn đã xong ${n} đơn cùng nhóm. ` : ''}Đủ ${moc} đơn thì có màu sơn ${thuong(mauDat('h', moc))}.</p>` : ''}
      <h3 class="tieu">${G.nguoi.length} trong ${NGUOI_NHOM} người</h3>${nguoi}${G.so.length ? `<ul class="soGop">${G.so.map((x) => `<li>${sach(x.ten)} góp ${x.n} ${GOODS[x.g]}<small>${truoc(x.luc, this.g.gio())}</small></li>`).join('')}</ul>` : ''}
      ${may ? '' : `<label class="batCd"><span><b>Cho người lạ vào nhóm</b><small>Tắt thì chỉ bạn bè của người trong nhóm vào được</small></span><input type="checkbox" data-moi ${G.moi ? 'checked' : ''} ${this.ban ? 'disabled' : ''}><i></i></label>`}<button class="plain" data-n="roi" ${c ? 'disabled' : ''}>${this.hoiRoi ? 'Chạm lần nữa để rời nhóm' : 'Rời nhóm'}</button>`;
  }
  /** Từng món của đơn, kèm nút góp. Hàng việc đang nhận cần thì chừa lại. */
  hang(d) {
    const s = this.g.S(),
      c = this.cho;
    return Object.entries(d.need)
      .map(([g, q]) => {
        const co = Math.min(q, d.gop[g] ?? 0),
          giu = s.order.need?.[g] ?? 0,
          n = Math.min(d.con[g] ?? 0, Math.max(0, (s.bag[g] ?? 0) - giu)),
          it = n > 6 ? 5 : n > 1 ? 1 : 0,
          ban = this.dangGui || !!c;
        const nut =
          c?.g === g
            ? `<button class="go" data-n="gui" ${this.dangGui ? 'disabled' : ''}>${this.dangGui ? 'Đang chở' : 'Chở lại'}</button>`
            : co >= q && !d.con[g]
              ? '<em>Đủ</em>'
              : !d.con[g]
                ? '<em>Phần bạn đủ</em>'
                : `${it ? `<button class="go nhat" data-gop="${g}" data-so="${it}" ${ban ? 'disabled' : ''}>Góp ${it}</button>` : ''}<button class="go" data-gop="${g}" data-so="${n}" ${n && !ban ? '' : 'disabled'}>${n ? `Góp ${n}` : 'Chưa có'}</button>`;
        return `<div class="row gop ${co >= q ? 'du' : ''}">${this.g.hinh(g)}<span><b>${co}/${q} ${GOODS[g]}</b><i class="vach" style="--k:${((co / q) * 100).toFixed(0)}%"></i><small>${c?.g === g ? (this.dangGui ? `Đang chở ${c.n} sang làng` : `${c.n} món đang chờ mạng để chở đi`) : co < q && giu && s.bag[g] ? `Chừa ${Math.min(giu, s.bag[g])} cho việc của ${this.g.ten(s.order.who).replace(/^Bác/, 'bác')}` : `Trong kho có ${s.bag[g] ?? 0}`}</small></span>${nut}</div>`;
      })
      .join('');
  }
  noi(b) {
    this.g.tet?.()?.nhomNoi(b, this);
    const nghe = (q, f) =>
      b.querySelectorAll(q).forEach((x) => {
        x.onclick = () => f(x.dataset, x);
      });
    nghe('[data-gop]', (d) => void this.gop(d.gop, +d.so));
    nghe('[data-vao]', (d) => void this.viec('vao', { nhom: d.vao }));
    nghe('[data-ten]', (d) => {
      this.g.snd.tick();
      this.chon = +d.ten;
      this.g.veLai();
    });
    nghe('[data-tham]', (d) => this.g.sang(this.v.nhom.nguoi.find((p) => p.uid === d.tham)));
    const L = {
      lai: () => {
        this.hong = false;
        void this.tai();
        this.g.veLai();
      },
      gui: () => void this.gui(),
      ghep: () => void this.viec('ghep'),
      chon: () => {
        this.chon = Math.floor(Math.random() * TEN_NHOM.length);
        this.g.veLai();
      },
      thoi: () => {
        this.chon = -1;
        this.g.veLai();
      },
      lap: () => void this.viec('lap', { ten: this.chon, moi: false }),
      roi: () => {
        if (this.hoiRoi) return void this.viec('roi');
        this.hoiRoi = true;
        this.g.veLai();
      },
    };
    nghe('[data-n]', (d) => {
      if (d.n !== 'gui') this.g.snd.tick();
      L[d.n]();
    });
    const m = b.querySelector('[data-moi]');
    if (m) m.onchange = () => void this.viec('mo', { moi: m.checked });
  }
}

/**
 * Nhóm bạn học do máy dựng, cho bản thử chưa nối HPVN. Trả lời y như máy chủ; nhóm nằm luôn trong bản lưu của máy này.
 * may: [{ uid, ten, nha, cap }]
 */
export function nhomMay({ S, luu, may, nhan, tet = () => null }) {
  const xem = (them = {}) => {
      const s = S(),
        n = ngayTrai(s),
        G = s.nhomMay;
      if (!G)
        return { nhom: null, ds: [{ id: 'may', ten: 0, so: may.length, xong: 0, ban: may.slice(0, 2) }], ...them };
      G.nguoi.toi = theNhom(s, { ten: 'Bạn', nha: s.nha, cap: capTrai(s) }, n, G.nguoi.toi);
      mayGop(
        G,
        may.map((b) => b.uid),
        n,
      );
      mayBanh(
        G,
        may.map((b) => b.uid),
        tet(),
        n,
      );
      const L = traNhom(G, 'toi').map((q) => ({ kind: 'nhom', ...q }));
      luu();
      return {
        nhom: xemNhom(G, 'may', 'toi', n, tet()),
        ...them,
        thu: () => {
          if (L.length) nhan(L);
        },
      };
    },
    loi = (code) => {
      throw Object.assign(new Error(code), { code });
    };
  return {
    thu: true,
    hoi: async (viec, d = {}) => {
      const s = S(),
        n = ngayTrai(s);
      if (viec === 'vao' && !s.nhomMay) {
        const G = nhomMoi(0, false, n);
        for (const b of may) G.nguoi[b.uid] = theNhom(s, b, n);
        G.nguoi.toi = theNhom(s, { ten: 'Bạn', nha: s.nha, cap: capTrai(s) }, n);
        xoayNhom(G, n);
        s.nhomMay = G;
      }
      if (viec === 'roi') delete s.nhomMay;
      if (viec === 'gop') {
        const c = s.nhom?.cho,
          G = s.nhomMay;
        if (!c || !G) loi('NOT_MEMBER');
        xem();
        if (G.don?.tuan !== c.tuan) loi('OLD_ORDER');
        const q = gopNhom(G, 'toi', c.g, c.n, n, Date.now());
        if (!q) loi('FULL');
        return xem({ nhan: q });
      }
      if (viec === 'gopbanh') {
        const c = s.tet?.cho,
          G = s.nhomMay;
        if (!c || !G) loi('NOT_MEMBER');
        xem();
        const q = gopBanhNhom(G, 'toi', c.n, tet());
        if (!q) loi('FULL');
        return xem({ nhan: q });
      }
      return xem();
    },
  };
}
/** Kể lại quà nhóm vừa nhận bằng một câu. */
export const loiQuaNhom = (t) => {
  const q = Object.entries(t.qua)
    .map(([k, n]) => `${n} ${thuong(ITEMS[k].vi)}`)
    .join(' và ');
  return t.viec === 'tet'
    ? `Nồi bánh của nhóm đầy rồi! Làng tặng bạn ${q}, nằm sẵn trong khay Xây.`
    : t.viec === 'xong'
      ? `Nhóm làng góp xong “${NHOM[t.i].ten}”! Bạn được ${q}${t.mau ? `, thêm màu sơn ${thuong(mauDat('h', t.mau))}` : ''}.`
      : `“${NHOM[t.i].ten}” chưa kịp xong. Làng vẫn gửi bạn ${q} để cảm ơn.`;
};
