// Bảng của ba mùa lễ: lời nhờ, việc tay ngoài sân, năm mốc quà và kiểu trang hoàng nhà. Luật ở le.js, lời ở
// truyenle.js, hình ở le3d.js.
// Chỉ tải khi đang có lễ (noile.js gọi), nên ngày thường không nặng thêm gì.
import * as R from './rules.js';
import {
  DAI_LE,
  LE,
  MOC_LE,
  VIEC_LE,
  chamDo,
  conGiu,
  doNay,
  duViecLe,
  lamTam,
  leNay,
  quaLe,
  thieuDo,
  treoTrang,
  xongViecLe,
} from './le.js';
import { coTrang, dangTrang, dauLe } from './lichle.js';
import { TRUYEN_LE } from './truyenle.js';
import { MAU } from './ao.js';
import { Le3D } from './le3d.js';

const GAN = 1.7,
  SO = Array.from({ length: VIEC_LE }, (_, i) => i);
/** Tên việc tay lúc đếm, và chữ trên nút dẫn tới chỗ làm. */
const TAY = { gat: ['Gặt luống', 'Ra ruộng'], lun: ['Ném thần lùn', 'Tìm thần lùn'], net: ['Nét đũa', 'Cầm đũa lên'] };
const DO = {
  dohoc: ['Nhặt đồ để quên', 'Ra sân nhặt', 'Chạm vào từng món đồ học trong sân.'],
  thu: ['Thả thư', 'Ra sân thả', 'Chạm vào từng lá, nó tự bay lên.'],
  den: ['Thắp đèn', 'Ra thắp đèn', 'Chạm vào từng cây đèn để thắp.'],
  bi: ['Khắc bí', 'Ra chỗ mấy quả bí', 'Chạm vào quả bí, đũa phép tự khắc.'],
  keo: ['Nhặt kẹo', 'Ra sân nhặt', 'Chạm vào từng viên kẹo.'],
  len: ['Nhặt cuộn len', 'Đuổi theo cuộn len', 'Chạm vào từng cuộn len.'],
  chau: ['Treo quả châu', 'Ra cây thông', 'Chạm vào cây thông, quả châu dưới gốc tự bay lên.'],
};
/** Nét đũa của từng lễ: mỗi lễ hai nét. Toạ độ từ 0 tới 1, gốc ở góc trái trên. */
const cung = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n)),
  P2 = Math.PI * 2;
const NET = {
  tutruong: [
    cung(40, (t) => [0.04 + t * 0.92, 0.5 + Math.sin(t * P2 * 1.5) * 0.26]),
    cung(36, (t) => [0.5 + Math.sin(t * P2) * (0.14 + t * 0.3), 0.5 - Math.cos(t * P2) * (0.14 + t * 0.3)]),
  ],
  halloween: [
    cung(36, (t) => [0.5 + Math.sin(t * P2) * 0.42, 0.5 - Math.cos(t * P2) * 0.42]),
    cung(32, (t) => [0.08 + t * 0.84, 0.3 + Math.abs(((t * 2) % 1) - 0.5) * 0.9]),
  ],
  giangsinh: [
    cung(44, (t) => [0.5 + Math.sin(t * P2) * 0.44, 0.5 + Math.sin(t * P2 * 2) * 0.24]),
    cung(36, (t) => [0.5 + Math.sin(t * P2) * 0.3 * (1 - t * 0.4), 0.06 + t * 0.88]),
  ],
};
const LOI_NET = {
  tutruong: ['Nét thứ nhất: lượn sóng từ trái sang phải.', 'Nét thứ hai: một vòng xoắn nở dần ra.'],
  halloween: ['Nét thứ nhất: một vòng tròn kín.', 'Nét thứ hai: răng bí, xuống lên hai lần.'],
  giangsinh: ['Nét thứ nhất: thắt một cái nơ nằm ngang.', 'Nét thứ hai: thả đuôi nơ xuống, uốn nhẹ.'],
};
const ICO = {
  tutruong:
    '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M5 11q19 9 38 0" fill="none" stroke="#5a3a22" stroke-width="2.500"/><path d="M8 13h8l-4 14ZM17 15.500h7l-3.500 14Z" fill="#b5232c"/><path d="M17 15.500h7l-3.500 14Z" fill="#e6a824"/><path d="M26 15.500h7l-3.500 14Z" fill="#2d5aa6"/><path d="M34 13h7l-3 14Z" fill="#1f7a4d"/></svg>',
  halloween:
    '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 10q20 10 40 0" fill="none" stroke="#2f3a2a" stroke-width="2"/><circle cx="12" cy="16" r="4" fill="#ff8a1e"/><circle cx="24" cy="18" r="4" fill="#a86bff"/><circle cx="36" cy="16" r="4" fill="#ffb52e"/><ellipse cx="24" cy="34" rx="12" ry="9" fill="#e8791f"/><path d="m18 32 3-4 3 4ZM25 32l3-4 3 4ZM17 36q7 5 14 0l-2 4H19Z" fill="#ffe27a"/></svg>',
  giangsinh:
    '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 14q10 14 20 2 10 14 20-2" fill="none" stroke="#2f3a2a" stroke-width="2"/><circle cx="9" cy="21" r="4.500" fill="#ff4a3a"/><circle cx="17" cy="24" r="4.500" fill="#ffd23e"/><circle cx="25" cy="19" r="4.500" fill="#43c46a"/><circle cx="33" cy="25" r="4.500" fill="#4a9bff"/><circle cx="41" cy="20" r="4.500" fill="#ff7ad0"/></svg>',
};
const mauSon = (id) => MAU.m[`e${LE[id].mau}`],
  giot = (c) =>
    `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5c9 11 14 17 14 24a14 14 0 0 1-28 0C10 22 15 16 24 5Z" fill="${c}" stroke="#7a4e2a" stroke-width="2"/><path d="M17 29a7 7 0 0 0 6 8" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2.500" stroke-linecap="round"/></svg>`;
export const tenQua = (q, id) =>
  q.trang
    ? `Trang hoàng nhà: ${LE[id].trang}`
    : q.mau
      ? `Màu sơn ${mauSon(id)[0]}`
      : Object.entries(q.co)
          .map(([k, n]) => `${n > 1 ? `${n} ` : ''}${n > 1 ? R.tenNho(k) : R.ITEMS[k].vi}`)
          .join(', ');
const ngayThang = (ngay) => {
  const d = new Date(ngay * 864e5);
  return `${d.getUTCDate()} tháng ${d.getUTCMonth() + 1}`;
};
/** Bảng chọn kiểu trang hoàng, mở được quanh năm. g: open, sheet, snd, luu, S(), bay, ngamNha(). */
export function bangTrang(g) {
  const s = g.S(),
    dang = dangTrang(s),
    L = Object.keys(LE).filter((id) => coTrang(s, id));
  g.open(
    `<h2>Trang hoàng nhà</h2><p>Treo lúc nào cũng được, không cần đợi lễ. Dời nhà thì đồ treo đi theo.</p>${L.map((id) => `<div class="row">${ICO[id]}<span><b>${LE[id].trang}</b><small>${id === dang ? 'Đang treo trên mái' : `Quà của ${LE[id].nut}`}</small></span><button class="go ${id === dang ? 'nhat' : ''}" data-trang="${id === dang ? '' : id}">${id === dang ? 'Cất' : 'Treo'}</button></div>`).join('')}`,
    (b) =>
      b.querySelectorAll('[data-trang]').forEach((e) => {
        e.onclick = () => {
          const id = e.dataset.trang || null;
          if (!treoTrang(s, id)) return;
          g.luu();
          g.snd.pop();
          if (id) {
            g.sheet.close();
            g.ngamNha();
          } else bangTrang(g);
        };
      }),
  );
}

export class HoiLe {
  /** g: xem noiLe trong main.js. */
  constructor(g) {
    this.g = g;
    this.d3 = new Le3D(g.san);
    this.t = 0;
    this.cu = null;
    this.ban = false;
    this.h = null;
  }
  get S() {
    return this.g.S();
  }
  update(dt, clock, night) {
    if ((this.t -= dt) <= 0) {
      this.t = 0.4;
      this.soat();
    }
    this.d3.update(dt, clock, night);
  }
  soat() {
    const { g, S: s } = this,
      h = (this.h = leNay(s));
    if (!h) {
      if (this.co) {
        this.co = false;
        this.d3.het();
        g.nut(null);
      }
      return;
    }
    this.co = true;
    if (g.khach()) {
      if (!this.d3.an) this.d3.giau(true);
      return;
    }
    if (this.d3.an) this.d3.giau(false);
    const v = h.viec,
      du = duViecLe(s);
    this.d3.dat(h, doNay(s), conGiu(s));
    g.nut({ id: h.id, goi: du || (!!v && s.le.xem !== h.b), chu: LE[h.id].nut });
    /* việc tay đủ lần thì tự xong; việc mang hàng thì đợi người chơi giao */
    if (v?.tay && !v.need && du && g.ranh() && !this.ban) {
      if ((this.dem = (this.dem ?? 0) + 1) > 2) {
        this.dem = 0;
        void this.xong();
      }
    } else this.dem = 0;
    if (v?.tay && this.cu?.b === h.b && h.lam > this.cu.lam && h.lam < v.tay[1] && ['gat', 'lun'].includes(v.tay[0]))
      g.hint(`${TAY[v.tay[0]][0]} cho ${LE[h.id].nut}: ${h.lam}/${v.tay[1]}.`, 2.4);
    this.cu = { b: h.b, lam: h.lam };
  }
  /** Đang chờ ném thần lùn thì lùn thò lên thường hơn. */
  get canLun() {
    const v = this.h?.viec;
    return !!v && v.tay?.[0] === 'lun' && this.h.lam < v.tay[1];
  }
  /** Có việc làm được ngay: việc tay thì lúc nào cũng làm được, việc mang hàng thì đợi đủ hàng. */
  get coLam() {
    const v = this.h?.viec;
    return !!v && (!v.need || duViecLe(this.S));
  }
  loi(h) {
    return TRUYEN_LE[h.id].viec[h.viec.so].say;
  }
  pins() {
    const { g, S: s, h } = this,
      co = !!h && !g.khach(),
      v = h?.viec,
      moi = co && !!v && (!s.le.mo || s.le.xem !== h.b),
      du = co && duViecLe(s),
      c = co && s.le.xem === h.b && this.d3.con[0];
    g.pin('Chuyện lễ', co && (moi || (du && !!v && !v.tay)), g.choMolly(), g.hinh(v ? this.loi(h)[0] : 'molly'), () => {
      g.snd.start();
      void this.mo();
    });
    g.pin(
      'Việc lễ',
      !!c,
      c ? [c.m.position.x, 0.95, c.m.position.z] : [0, 0, 0],
      g.hinh(v ? this.loi(h)[0] : 'molly'),
      () => {
        g.snd.start();
        this.cham(c.i);
      },
    );
  }
  bam(i) {
    this.cham(+i);
  }
  cham(i) {
    const { S: s, g } = this,
      v = leNay(s)?.viec;
    if (g.khach() || this.ban || !v) return;
    if (chamDo(s, i) === null) return;
    const p = this.d3.cham(i);
    g.luu();
    const h = leNay(s);
    if (v.kieu === 'tha' && i === 0) g.cu();
    if (p) g.so(p, `${h.lam}/${v.tay[1]}`, DO[v.vat][0]);
    if (s.le.xem !== h.b) s.le.xem = h.b;
  }

  /* ---- bảng ---- */
  async mo() {
    const { S: s, g } = this,
      h = leNay(s);
    if (!h || g.khach() || this.ban) return;
    if (!s.le.mo) {
      s.le.mo = 1;
      g.luu();
      this.ban = true;
      try {
        await g.dien('le-mo');
      } finally {
        this.ban = false;
      }
      g.bay();
    }
    this.bang();
  }
  bang() {
    const { S: s, g } = this,
      h = leNay(s);
    if (!h) return;
    this.h = h;
    const L = LE[h.id],
      q = TRUYEN_LE[h.id],
      v = h.viec,
      du = duViecLe(s),
      het = h.b >= VIEC_LE;
    if (v && s.le.xem !== h.b) {
      s.le.xem = h.b;
      g.luu();
    }
    const [ai, loi] = v
        ? this.loi(h)
        : het
          ? q.sang
          : [q.sang[0], 'Việc hôm nay xong cả rồi. Sáng mai lại có việc mới.'],
      t = v?.tay,
      ten = t && (TAY[t[0]]?.[0] ?? DO[v.vat][0]),
      hoi = g.hoi(),
      hang = (hinh, b, nho, nut = '') =>
        `<div class="row">${hinh}<span><b>${b}</b><small>${nho}</small></span>${nut}</div>`,
      cuoi = s.that ? ngayThang(dauLe(h.id, h.nam) + DAI_LE - 1) : '';
    g.open(
      `<div class="speaker">${g.hinh(ai, g.ten(ai))}<div><h2>${L.ten}</h2><p>Ngày ${h.n + 1} trên ${DAI_LE}${cuoi ? `, hết ngày ${cuoi}` : ''}</p></div></div>
      <ol class="ngayTet ngayLe" aria-label="Đã xong ${h.b} trên ${VIEC_LE} việc">${SO.map((i) => `<li class="${i < h.b ? 'xong' : ''} ${i === h.b && v ? 'nay' : ''} ${i > h.n ? 'sau' : ''}"><i>${i < h.b ? '✓' : i + 1}</i></li>`).join('')}</ol>
      <div class="viecTet">${v ? `<h3>${v.ten}</h3>` : ''}<p>“${loi}”</p>${v ? `<div class="canTet">${v.need ? g.needRow({ need: v.need }) : ''}${t ? `<span class="need ${h.lam >= t[1] ? 'ok' : ''}">${ten} ${h.lam}/${t[1]}</span>` : ''}</div><button class="go wide" data-le="${du ? 'xong' : t ? 'lam' : ''}" ${du || t ? '' : 'disabled'}>${du ? (v.need ? 'Mang tới' : 'Xong rồi!') : t ? (TAY[t[0]]?.[1] ?? DO[v.vat][1]) : 'Chưa đủ hàng'}</button>` : ''}${v && h.tre ? `<small class="bu">${h.tre} việc của mấy hôm trước vẫn đợi bạn. Làm bù lúc nào cũng được, một ngày mấy việc cũng được.</small>` : ''}</div>
      <h3 class="tieu">Năm món quà của mùa này</h3><ul class="quaLe">${MOC_LE.map((m, i) => {
        const r = quaLe(s, h.id, h.nam, i);
        return `<li class="${h.b >= m ? 'co' : ''}">${r.trang ? ICO[h.id] : r.mau ? giot(mauSon(h.id)[1]) : g.hinh(`x-${Object.keys(r.co)[0]}`)}<span>${tenQua(r, h.id)}</span><em>${h.b >= m ? 'Đã có' : `Việc thứ ${m}`}</em></li>`;
      }).join('')}</ul>
      ${coTrang(s, h.id) ? hang(ICO[h.id], LE[h.id].trang, dangTrang(s) === h.id ? 'Đang treo trên mái' : 'Đang cất trong kho', `<button class="go nhat" data-le="trang">${dangTrang(s) === h.id ? 'Cất' : 'Treo'}</button>`) : ''}
      ${hoi ? hang(g.hinh('luna', 'Luna'), `${hoi.vi} vẫn mở`, hoi.het ? 'Hội đã giao đủ giỏ. Hai bên tính riêng, không lẫn hàng của nhau.' : 'Giỏ hội thì giao cho Luna, việc lễ thì làm ở đây. Hai bên tính riêng.', '<button class="go nhat" data-le="hoi">Xem hội</button>') : ''}`,
      (b) =>
        b.querySelectorAll('[data-le]').forEach((e) => {
          e.onclick = () => {
            g.snd.pop();
            this.lam(e.dataset.le);
          };
        }),
    );
  }
  lam(k) {
    const { g, S: s } = this,
      h = leNay(s),
      v = h?.viec;
    if (k === 'hoi') return g.moHoi();
    if (k === 'trang') {
      const id = dangTrang(s) === h.id ? null : h.id;
      treoTrang(s, id);
      g.luu();
      if (id) {
        g.sheet.close();
        g.ngamNha();
      } else this.bang();
      return;
    }
    if (k === 'xong') return void this.xong();
    if (!v?.tay) return;
    if (v.tay[0] === 'net') return this.ve();
    if (v.tay[0] !== 'le') return g.lamTay(v.tay[0]);
    if (thieuDo(s) && !this.d3.con.length) {
      while (lamTam(s));
      g.snd.la();
      g.luu();
      this.bang();
      return;
    }
    /* sân kín chỗ: phần thiếu làm luôn trong bảng */
    this.d3.dat(h, doNay(s), conGiu(s));
    g.sheet.close();
    const c = this.d3.con[0];
    if (c) g.nhin(c.m.position.x, c.m.position.z, GAN);
    g.hint(DO[v.vat][2], 5);
  }
  ve() {
    const { S: s, g } = this,
      h = leNay(s),
      i = Math.min(1, h.lam);
    g.sheet.close();
    g.vietNet(NET[h.id][i], LOI_NET[h.id][i], () => {
      R.dem(s, 'net');
      g.luu();
      g.snd.phep();
      if (i) {
        this.t = 0;
        return;
      }
      g.hint('Nét đẹp lắm. Còn một nét nữa.', 2.5);
      setTimeout(() => {
        const q = leNay(s);
        if (q?.viec?.tay?.[0] === 'net' && q.lam === 1 && !g.khach()) this.ve();
      }, 1100);
    });
  }

  /* ---- xong việc, nhận quà ---- */
  async xong() {
    const { S: s, g } = this;
    if (this.ban || g.khach()) return;
    const r = xongViecLe(s);
    if (!r) return;
    this.ban = true;
    if (g.sheet.open) g.sheet.close();
    g.luu();
    g.snd.win();
    this.t = 0;
    const xong = TRUYEN_LE[r.id].viec[r.so].xong;
    if (r.b >= VIEC_LE) {
      try {
        await g.dien('le-ket');
      } finally {
        this.ban = false;
      }
    } else {
      this.ban = false;
      if (xong) g.hint(`${g.ten(xong[0])}: ${xong[1]}`, 6.5);
    }
    g.bay();
    if (r.qua.length) this.quaVe(r, r.b >= VIEC_LE ? 500 : 3600);
  }
  quaVe(r, tre) {
    const { g, S: s } = this,
      [q] = r.qua,
      mon = Object.keys(q.co ?? {})[0],
      mo = () => {
        if (g.khach() || !g.ranh() || this.ban) {
          setTimeout(mo, 700);
          return;
        }
        g.snd.big();
        const phu = q.trang
          ? 'Treo lên mái hay cất đi lúc nào cũng được.'
          : q.mau
            ? 'Sơn được mái, tường và khung của mọi căn nhà.'
            : 'Đã nằm sẵn trong khay Xây.';
        g.open(
          `<div class="le"><h2>Xong ${r.b} việc</h2><div class="row">${q.trang ? ICO[r.id] : q.mau ? giot(mauSon(r.id)[1]) : g.hinh(`x-${mon}`)}<span><b>${tenQua(q, r.id)}</b><small>${phu}</small></span></div>${r.b >= VIEC_LE ? `<p>Đủ bảy việc rồi. Hẹn ${LE[r.id].nut} sang năm, lúc ấy có chuyện khác.</p>` : ''}</div><button class="go wide">${q.trang ? 'Treo lên nhà' : q.mau ? 'Mở khay sơn' : 'Bày ra sân'}</button><button class="plain">Để sau</button>`,
          (b) => {
            b.querySelector('.plain').onclick = () => g.sheet.close();
            b.querySelector('.go').onclick = () => {
              g.sheet.close();
              if (q.trang) {
                treoTrang(s, r.id);
                g.luu();
                g.ngamNha();
              } else if (q.mau) g.son(`e${LE[r.id].mau}`);
              else g.bayMon(mon);
            };
          },
        );
      };
    if (r.b >= VIEC_LE && g.tuMo)
      g.tuMo('le', () => {
        mo();
        return true;
      });
    else {
      g.daMo?.();
      setTimeout(mo, tre);
    } /* vừa diễn xong cảnh khép lễ thì bảng quà đi qua hàng đợi bảng tự mở (hangdoi.js) */
  }
}
