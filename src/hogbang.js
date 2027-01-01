// Các bảng của làng Hogsmeade: thư mở chương, lời nhờ của từng chặng, xếp thư kẹt, bưu cục cú với ba thẻ (thư tới, thư
// cảm ơn, sổ tem). Luật ở hogluat.js, chữ của truyện ở hogtruyen.js, kiểu dáng ở hog.css.
// Tệp này chỉ được tải khi mở bảng lần đầu (xem hogBang trong main.js). Phố (g.pho) có thể chưa có: mọi bảng vẫn mở
// được từ trại.
import { GOODS, ITEMS, tenNho } from './rules.js';
import { ngayTrai } from './cap.js';
import {
  CHANG5,
  NGUOI_THU,
  THU,
  buoc5,
  buuCucMo,
  camOnCho,
  chang5,
  chuong5,
  conNgay5,
  daGop5,
  docCamOn,
  du5,
  gop5,
  guiThu,
  hogMo,
  moHog,
  ngayThuKe,
  sangLangDuoc,
  soTem,
  soThuGui,
  thieu5,
  thieuThu,
  thuCan5,
  thuCho,
  viec5,
  xepThu,
  xong5,
  xongChang5,
  xongDuoc5,
} from './hogluat.js';
import { CHUYEN_THU, TEN_CHUONG } from './hogchuong.js';
import {
  DS_MON,
  DS_XUONG,
  SUAT,
  bepMo,
  coBep,
  coHang,
  daDong,
  dsBiet,
  laMon,
  laNl,
  moThung,
  monQuan,
  quanXong,
  tauMo,
  tenBep,
  thungCho,
  xuongMo,
} from './bepluat.js';
import { THU as CON_LA, soThu } from './thula.js';
import { duPho, phoMo } from './viecpho.js';
import './than2.js'; // để chạn bếp trừ cả món đã đưa cho bạn thân
import * as T5 from './hogtruyen.js';
import { napCss } from './hogcanh.js';

const { THU_MO, TIEM } = T5;
/**
 * Lời của cả truyện, ghép dần vào một chỗ. Chương năm có sẵn; lời của chương sau nằm ở ba tệp riêng, truyện tới đâu mới
 * tải tới đó.
 */
export const LOI = { LOI5: { ...T5.LOI5 }, LOI_THU: { ...T5.LOI_THU }, NGUOI_HOG: { ...T5.NGUOI_HOG } };
const { LOI5, LOI_THU, NGUOI_HOG } = LOI,
  TEP = {
    sau: [7, () => import('./hogtruyen6.js')],
    tam: [21, () => import('./hogtruyen8.js')],
    thu: [7, () => import('./hogthu2.js')],
  },
  daLay = {};
/** Tệp nào tải hỏng thì bảng vẫn mở với phần đã có, lần mở sau tải lại. */
export async function taiLoi(s) {
  await Promise.all(
    Object.entries(TEP)
      .filter(([, [b]]) => buoc5(s) >= b)
      .map(
        ([k, [, lay]]) =>
          (daLay[k] ??= lay()
            .then(({ LOI6, LOI8, LOI_THU2, NGUOI_HOG2, ...con }) => {
              Object.assign(LOI5, LOI6, LOI8);
              Object.assign(LOI_THU, LOI_THU2);
              Object.assign(NGUOI_HOG, NGUOI_HOG2);
              Object.assign(LOI, con);
            })
            .catch((e) => {
              console.warn('chưa tải được lời của làng', k, e);
              delete daLay[k];
            })),
      ),
  );
  return LOI;
}
/** Chặng thứ i nằm ở chương nào, thứ mấy của chương đó, chương có mấy chặng. */
const oChuong = (i) => {
  const ch = CHANG5[Math.min(i, CHANG5.length - 1)].ch,
    L = CHANG5.filter((c) => c.ch === ch);
  return { ch, ten: TEN_CHUONG[ch], so: i - CHANG5.indexOf(L[0]) + 1, tong: L.length };
};
const loiCua = (id) => LOI5[id] ?? { ten: 'Việc của làng', say: '', tin: '' },
  thuCua = (id) => LOI_THU[id] ?? { ten: 'Một lá thư', loi: [], camon: [], tem: 'Tem lạ' };

const la = (id) => THU.find((t) => t.id === id),
  tenAi = (ai) => NGUOI_HOG[ai]?.ten ?? 'Người quen',
  nguoi = (id) => tenAi(la(id).ai),
  giua = (id) =>
    nguoi(id).replace(/^(Dì|Ông|Bà|Cụ|Cô|Giáo sư|Trại)(?= )/, (t) =>
      t.toLowerCase(),
    ) /* đứng giữa câu thì viết thường */,
  TEN_THE = { toi: 'Thư tới', camon: 'Thư cảm ơn', tem: 'Sổ tem' },
  LO_XEP = [5, 2, 9, 0, 7, 10, 3, 6, 11, 1, 8, 4],
  LO_MAT = [1, 4, 8, 11]; // LO_XEP: lá thứ mấy vào lỗ nào. LO_MAT: lỗ nào có cú ngồi nhìn ra
const tenHang = (k) => GOODS[k] ?? tenBep(k),
  lietKe = (o) =>
    Object.entries(o)
      .map(([k, n]) => `${n} ${tenHang(k)}`)
      .join(', '),
  doan = (L) => L.map((l) => `<p>${l}</p>`).join(''),
  laBep = (k) => laMon(k) || laNl(k),
  SO_CHU = { 2: 'hai', 8: 'tám', 10: 'mười' };
/** Việc tay làm ở bảng khác: chữ trên nút dẫn tới bảng đó. */
const NUT_TAY = { nau: 'Vào bếp', nhuom: 'Vào bếp', dong: 'Ra xưởng', rong: 'Thăm bé' };
/** Phong bì vẽ bằng nét, ba màu giấy. */
const biThu = (i = 0) => {
  const [a, b] = [
    ['#fff6df', '#e9d3a4'],
    ['#f6e3bd', '#dcc08a'],
    ['#fdeee0', '#e8c9ab'],
  ][i % 3];
  return `<svg class="biThu" viewBox="0 0 60 42" aria-hidden="true"><rect x="1.500" y="1.500" width="57" height="39" rx="4" fill="${a}" stroke="#8a5a34" stroke-width="2.400"/><path d="M3 39 23 20M57 39 37 20" stroke="#c9a26a" stroke-width="2"/><path d="M3 3l24 20q3 2.500 6 0L57 3" fill="${b}" stroke="#8a5a34" stroke-width="2.400" stroke-linejoin="round"/><circle cx="30" cy="23" r="5.500" fill="${['#c9472c', '#7b4bb0', '#3f7f9a'][i % 3]}"/></svg>`;
};
const GOI =
  '<svg class="goiHang" viewBox="0 0 60 50" aria-hidden="true"><rect x="3" y="12" width="54" height="35" rx="5" fill="#d9a865" stroke="#7a4a22" stroke-width="2.600"/><path d="M30 12v35M3 27h54" stroke="#c9472c" stroke-width="5"/><path d="M30 12C20-2 8 6 30 12 52 6 40-2 30 12Z" fill="#c9472c" stroke="#7a2413" stroke-width="2.200" stroke-linejoin="round"/></svg>';

const SO_NAM =
  '<svg class="goiHang" viewBox="0 0 60 50" aria-hidden="true"><path d="M30 9C22 3 11 3 4 6v36c8-3 18-2 26 4 8-6 18-7 26-4V6c-7-3-18-3-26 3Z" fill="#fff6df" stroke="#7a4a22" stroke-width="2.600" stroke-linejoin="round"/><path d="M30 9v37" stroke="#7a4a22" stroke-width="2.200"/><path d="M10 15c5-1 10 0 14 2M10 23c5-1 10 0 14 2M10 31c5-1 10 0 14 2M36 17c4-2 9-3 14-2M36 25c4-2 9-3 14-2" fill="none" stroke="#c9a26a" stroke-width="2.400" stroke-linecap="round"/><path d="M42 3v17l4-4 4 4V4" fill="#c9472c"/></svg>';
/** Mấy nơi mở từ bảng của làng, theo lúc truyện mở ra. */
const NOI = [
  ['bep', bepMo, 'Chạn bếp', (g) => g.hinh('banhmut')],
  ['xuong', xuongMo, 'Xưởng giỡn', (g) => g.hinh('gx_den')],
  ['tau', tauMo, 'Thùng quà', () => GOI],
  ['nam', (s) => buoc5(s) >= 7, 'Sổ năm', () => SO_NAM],
  ['viecpho', phoMo, 'Việc ở phố', (g) => g.hinh('hog-lang')],
];

export class HogBang {
  /**
   * g: S, pho (con phố, undefined khi chưa có), open, sheet, snd, hint, calm(), luu(), hinh(món), ten(người),
   * lamTay(k), tenTay(k), hinhTay(k), dien(id chặng), xay(): mở khay Xây, moRong()
   */
  constructor(g) {
    this.g = g;
    this.ban = false;
    this.chuaLuu = 0;
    this.the = 'toi';
    this.bao = '';
    this.loi = LOI;
    g.sheet.addEventListener('close', () => {
      this.luuXep();
      this.bao = '';
    });
  }
  get S() {
    return this.g.S;
  }
  get than() {
    return this.g.sheet.querySelector('#sheetBody');
  }
  get trongLang() {
    return !!this.g.pho?.o;
  }
  /** Kiểu dáng và lời phải về đủ rồi mới dựng bảng. */
  san() {
    return Promise.all([napCss(), taiLoi(this.S)]);
  }
  /** Vẽ lại tại chỗ, giữ chỗ đang cuộn. */
  lai(ve) {
    const y = this.g.sheet.scrollTop;
    ve();
    this.g.sheet.scrollTop = y;
  }
  nghe(b, V) {
    for (const [k, f] of Object.entries(V))
      b.querySelectorAll(`[data-${k}]`).forEach((e) => {
        e.onclick = () => {
          this.g.snd.start();
          f(e.dataset[k], e);
        };
      });
  }

  /* ---- thư mở chương ---- */
  async moThu() {
    await this.san();
    if (hogMo(this.S)) return this.moQuan();
    const { g } = this;
    g.open(
      `<div class="thuHog"><small>Cú mang tới cho bác Molly</small><h2>${THU_MO.ten}</h2>${doan(THU_MO.loi)}<b>${NGUOI_HOG.rosmerta.ten}</b></div><button class="go wide" data-xong>Đọc xong</button>`,
      (b) =>
        this.nghe(b, {
          xong: () => {
            if (moHog(this.S)) g.luu();
            g.sheet.close();
            g.hint('Việc của bà Rosmerta nằm ở lò sưởi Floo. Góp dần dần thôi nhé.', 6);
          },
        }),
    );
  }

  /* ---- lời nhờ của chặng đang làm ---- */
  async moQuan() {
    await this.san();
    if (hogMo(this.S)) this.quan();
  }
  quan() {
    const { g, S: s } = this,
      c = chang5(s),
      b = buoc5(s),
      pho = !!g.pho && sangLangDuoc(s) && !this.trongLang,
      sang = pho ? '<button class="plain hogSang" data-sang>Sang làng</button>' : '',
      buu = buuCucMo(s) ? this.hangBuu() : '',
      cuoi = `${this.hangNoi()}${sang}${this.daQua()}`;
    const V = {
      sang: () => void this.sangLang(),
      buu: () => void this.moBuuCuc(),
      gop: (k) => {
        if (!gop5(s, k, laBep(k) ? 0 : (s.order.need?.[k] ?? 0))) return g.snd.no();
        g.snd.go();
        g.snd.pop();
        g.luu();
        this.lai(() => this.quan());
      },
      tay: (k) => void this.lamTay(k),
      xong: () => void this.xong(),
      bep: (k) => {
        g.snd.pop();
        void this.moBep(k);
      },
      xuong: () => {
        g.snd.pop();
        void this.moXuong();
      },
      tau: () => {
        g.snd.pop();
        void this.moTau();
      },
      nam: () => {
        g.snd.giay();
        void this.moNam();
      },
      viecpho: () => {
        g.snd.pop();
        void this.moViecPho();
      },
    };
    if (!c) {
      const cau = TIEM.bacaychoi.loi;
      return g.open(
        `<div class="hogQuan speaker">${g.hinh('hog-bacaychoi')}<div><small>${TIEM.bacaychoi.ten}</small><h2>Đã trọn một năm</h2><p>${loiCua(CHANG5.at(-1).id).tin}</p></div></div><p class="hogVong">${NGUOI_HOG.rosmerta.ten} nói vọng ra: “${cau[ngayTrai(s) % cau.length]}”</p>${buu}${cuoi}`,
        (e) => this.nghe(e, V),
      );
    }
    const ngay = conNgay5(s),
      v = viec5(s),
      t = thuCan5(s),
      l = loiCua(c.id),
      ch = oChuong(b),
      het = !Object.keys(thieu5(s)).length,
      vach = (co, n) => `<i class="vach" style="--k:${((co / n) * 100).toFixed(0)}%"></i>`;
    const hang = Object.entries(c.need)
      .map(([k, n]) => {
        const bep = laBep(k),
          co = daGop5(s, k),
          kho = coHang(s, k),
          giu = bep ? 0 : (s.order.need?.[k] ?? 0),
          gop = Math.min(n - co, Math.max(0, kho - giu)),
          phu =
            co >= n
              ? ''
              : bep
                ? `<small>Trong chạn có ${kho}</small>`
                : giu && kho
                  ? `<small>Chừa ${Math.min(giu, kho)} cho việc của ${g.ten(s.order.who)}</small>`
                  : '';
        return `<div class="row gop ${co >= n ? 'du' : ''}">${g.hinh(k)}<span><b>${co}/${n} ${tenHang(k)}</b>${vach(co, n)}${phu}</span>${co >= n ? '<em>Đủ</em>' : gop ? `<button class="go" data-gop="${k}">Góp ${gop}</button>` : bep ? `<button class="go nhat" data-bep="${k}">Vào bếp</button>` : `<button class="go" data-gop="${k}" disabled>Chưa có</button>`}</div>`;
      })
      .join('');
    const tay = v
      ? `<div class="row gop ${v.du ? 'du' : ''}">${v.k === 'xep' ? biThu(1) : g.hinhTay(v.k)}<span><b>${v.co}/${v.n} ${v.k === 'xep' ? 'Xếp thư ở bưu cục' : g.tenTay(v.k)}</b>${vach(v.co, v.n)}</span>${v.du ? '<em>Đủ</em>' : `<button class="go" data-tay="${v.k}">${NUT_TAY[v.k] ?? 'Làm luôn'}</button>`}</div>`
      : '';
    const thu = t
      ? `<div class="row gop ${t.du ? 'du' : ''}">${biThu(0)}<span><b>Đã trả lời ${t.co} trên ${t.n} lá thư</b>${vach(t.co, t.n)}</span>${t.du ? '<em>Đủ</em>' : '<button class="go" data-buu>Xem thư</button>'}</div>`
      : '';
    g.open(
      `<div class="hogQuan speaker">${g.hinh(c.who)}<div><small>${ch.ten}, chặng ${ch.so} trên ${ch.tong}</small><h2>${l.ten}</h2><p>${l.say}</p></div></div>${tay}${thu}${hang}${c.qua ? `<div class="row">${g.hinh(c.qua)}<span><b>${ITEMS[c.qua].vi}</b><small>Xong chặng này thì bày được trong sân trại</small></span></div>` : ''}
      ${ngay && !du5(s) ? `<p class="hogNgay">Còn ${ngay} ngày nữa mới tới phần sau, cứ thong thả.</p>` : ''}<button class="go wide" data-xong ${xongDuoc5(s) ? '' : 'disabled'}>${xongDuoc5(s) ? 'Xong rồi!' : du5(s) ? `Đủ cả rồi, còn ${ngay} ngày nữa là tới phần sau` : !het ? 'Góp đủ hàng rồi mình đi tiếp' : 'Còn một việc nữa thôi'}</button>${g.nutGhim?.('hog:', TEN_CHUONG[c.ch]) ?? ''}${t && !t.du ? '' : buu}${cuoi}`,
      (e) => this.nghe(e, V),
    );
  }
  /** Chuyện đã qua, gấp theo chương: chương đang đọc thì mở sẵn. */
  daQua() {
    const s = this.S,
      b = buoc5(s),
      nay = chuong5(s),
      L = Object.keys(TEN_CHUONG)
        .map(Number)
        .map((ch) => [ch, CHANG5.slice(0, b).filter((c) => c.ch === ch), CHANG5.filter((c) => c.ch === ch).length])
        .filter(([, q]) => q.length)
        .reverse();
    if (!L.length) return '';
    return `<h3 class="tieu">Chuyện đã qua</h3>${L.map(
      ([ch, q, n]) =>
        `<details class="hogChuong" ${ch === nay || L.length === 1 ? 'open' : ''}><summary><b>${TEN_CHUONG[ch]}</b><small>${q.length < n ? `${q.length} trên ${n} chặng` : 'Đã trọn chương'}</small></summary><ol class="chang">${q
          .map(
            (c) =>
              `<li class="xong"><i>✓</i><span><b>${loiCua(c.id).ten}</b><small>${loiCua(c.id).tin}</small></span></li>`,
          )
          .reverse()
          .join('')}</ol></details>`,
    ).join('')}`;
  }
  /** Năm lối đi: chạn bếp, xưởng, thùng quà, sổ năm, việc ở phố. Nơi nào có việc làm được ngay thì có chấm đỏ. */
  hangNoi() {
    const s = this.S,
      m = bepMo(s) ? monQuan(s) : null,
      cham = { bep: !!m && !quanXong(s) && coBep(s, m) >= SUAT, tau: thungCho(s), viecpho: duPho(s) },
      L = NOI.filter(([, mo]) => mo(s));
    return L.length
      ? `<div class="hogNoiDi">${L.map(([k, , ten, hinh]) => `<button data-${k}="">${hinh(this.g)}<b>${ten}</b>${cham[k] ? '<i class="chamDo" aria-hidden="true"></i>' : ''}</button>`).join('')}</div>`
      : '';
  }
  /** Hàng dẫn sang bưu cục khi có thư. */
  hangBuu() {
    const s = this.S,
      a = thuCho(s).length,
      b = camOnCho(s).length;
    return `<button class="row dt ${a || b ? 'du' : ''}" data-buu>${biThu(0)}<span><b>${TIEM.buucuc.ten}</b><small>${b ? 'Có thư cảm ơn vừa tới' : a ? `${a} lá thư đang chờ trả lời` : this.chuKe()}</small></span><em>Ghé</em></button>`;
  }
  async sangLang() {
    this.g.snd.pop();
    this.g.sheet.close();
    await this.g.pho?.vao();
  }
  /** Việc tay: xếp thư thì sang tận bưu cục (có phố), còn lại làm ở trại. */
  async lamTay(k) {
    const { g } = this;
    if (k === 'xep') {
      if (g.pho && !g.pho.o) {
        g.sheet.close();
        await g.pho.vao();
      }
      return this.moBuuCuc();
    }
    if (NUT_TAY[k]) {
      g.snd.pop();
      return k === 'dong' ? this.moXuong() : k === 'rong' ? g.moRong() : this.moBep(k === 'nhuom' ? 'lennhuom' : 'mon');
    } /* mấy việc này làm ngay trong bảng, đứng ở đâu cũng được */
    if (this.trongLang) {
      g.sheet.close();
      await g.pho.ve();
    }
    g.lamTay(k);
  }
  /** Xong chặng: lưu ngay, diễn cảnh của chặng đó rồi báo quà. */
  async xong() {
    if (this.ban) return;
    const { g } = this,
      c = xongChang5(this.S);
    if (!c) return g.snd.no();
    this.ban = true;
    g.luu();
    g.sheet.close();
    g.snd.win();
    try {
      await g.dien(c.id);
    } finally {
      this.ban = false;
    }
    if (xong5(this.S)) {
      g.snd.win();
      g.daMo?.();
      await this.moNam();
    }
    if (!c.qua) g.hint(loiCua(c.id).tin, 5);
    else if (g.sheet.open)
      g.sheet.addEventListener('close', () => this.quaVe(c.qua), {
        once: true,
      });
    /* chữ nhắc nằm sau bảng thì không ai thấy */ else this.quaVe(c.qua);
  }
  quaVe(k) {
    this.g.hint(`${ITEMS[k].vi} nằm trong khay Xây rồi. Bày ở đâu tùy cháu.`, 6);
  }

  /* ---- mấy nơi mở thêm ---- */
  /** Chạn bếp. k: tên thẻ (nl, mon, quan) hoặc một món đang cần tìm. */
  async moBep(k) {
    await this.san();
    this.bep ??= new (await import('./bepbang.js')).BepBang(this);
    this.bep.mo(k);
  }
  /** Việc ở phố: mỗi tuần một tiệm nhờ ba việc. */
  async moViecPho() {
    await this.san();
    this.vpho ??= new (await import('./viecphobang.js')).ViecPhoBang(this);
    this.vpho.mo();
  }
  async moXuong() {
    await this.san();
    this.xuong ??= new (await import('./xuongbang.js')).XuongBang(this);
    this.xuong.mo();
  }
  /** Thùng quà theo tàu: mỗi tuần một thùng, mở là có. */
  async moTau() {
    await this.san();
    const { g, S: s } = this,
      cho = thungCho(s),
      con = 7 - (ngayTrai(s) % 7),
      dau = (p) =>
        `<div class="hogQuan speaker nho2">${g.hinh('percy')}<div><h2>${LOI.TIEM2?.ga?.ten ?? 'Nhà ga'}</h2><p>${p}</p></div></div>`,
      ra = { ra: () => g.sheet.close() };
    if (!tauMo(s))
      return g.open(
        `${dau('Ga còn khóa cửa, bảng giờ vẫn trống. Truyện đi tiếp thì tàu mới chạy lại.')}<button class="plain" data-ra>Đóng</button>`,
        (b) => this.nghe(b, ra),
      );
    if (!cho)
      return g.open(
        `${dau('Tuần này thùng quà đã ký nhận rồi. Tôi có đủ ba bản sao.')}<div class="hogTrong">${GOI}<p>Còn ${con} ngày nữa tàu mang thùng mới tới. Đã nhận ${s.tau?.n ?? 0} thùng.</p></div><button class="plain" data-ra>Đóng</button>`,
        (b) => this.nghe(b, ra),
      );
    g.open(
      `${dau('Có thùng ghi tên trại. Ký vào đây, và vào đây, và một chữ nữa ở góc.')}<div class="hogThung">${GOI}</div><button class="go wide" data-mo>Mở thùng</button>`,
      (b) =>
        this.nghe(b, {
          mo: () => {
            const r = moThung(s);
            if (!r) return g.snd.no();
            g.luu();
            g.snd.go();
            g.snd.win();
            const L = LOI.TAU_LOI ?? [];
            g.open(
              `<div class="hogMoi"><h2>Thùng thứ ${r.n + 1}</h2></div>${L.length ? `<div class="thuHog"><small>Mẩu giấy kẹp trong thùng</small><p>${L[r.n % L.length]}</p></div>` : ''}${this.hangQua(r.qua)}<button class="go wide" data-xay>Mở khay Xây</button><button class="plain" data-ra>Để lát nữa</button>`,
              (e) => this.nghe(e, { ...ra, xay: () => g.xay() }),
            );
          },
        }),
    );
  }
  /** Đồ bày sân nhận được: { món: số cái }. */
  keQua(o) {
    return Object.entries(o ?? {})
      .map(([k, n]) => `${n} ${tenNho(k)}`)
      .join(', ');
  }
  /** Các hàng quà nằm sẵn trong khay Xây. */
  hangQua(o) {
    return Object.entries(o ?? {})
      .map(
        ([k, n]) =>
          `<div class="row du">${this.g.hinh(`x-${k}`)}<span><b>${n} ${tenNho(k)}</b><small>Đã nằm trong khay Xây</small></span></div>`,
      )
      .join('');
  }
  /** Sổ năm: sáu chương và mọi thứ đã gom được. Xong cả năm thì có trang cuối. */
  async moNam() {
    await this.san();
    const { g, S: s } = this,
      b = buoc5(s),
      het = xong5(s),
      K = LOI.KET_NAM,
      thu = !!s.hogthu,
      o = [
        [soThuGui(s), THU.length, 'lá thư'],
        [soTem(s), THU.length, 'con tem'],
        [dsBiet(s).length, DS_MON.length, 'công thức'],
        [DS_XUONG.filter((k) => daDong(s, k)).length, DS_XUONG.length, 'đồ giỡn'],
        [soThu(s), CON_LA.length, 'con vật lạ'],
        [s.day, 0, 'ngày ở trại'],
      ];
    const chuong = Object.keys(TEN_CHUONG)
      .map(Number)
      .map((ch, i) => {
        const L = CHANG5.filter((c) => c.ch === ch),
          n = Math.max(0, Math.min(L.length, b - CHANG5.indexOf(L[0]))),
          toi = b >= CHANG5.indexOf(L[0]);
        return `<li class="${n === L.length ? 'xong' : toi && !het ? 'nay' : ''}"><i>${n === L.length ? '✓' : i + 1}</i><span><b>${toi ? TEN_CHUONG[ch] : 'Trang còn trống'}</b><small>${n === L.length ? 'Đã trọn chương' : toi ? `${n} trên ${L.length} chặng` : 'Truyện chưa kể tới đây'}</small></span></li>`;
      })
      .join('');
    g.open(
      `<div class="hogQuan speaker hogNam">${SO_NAM}<div><small>Từ mùa này sang mùa khác</small><h2>Sổ năm</h2></div></div>${het && K ? `<div class="thuHog hogKet"><h2>${K.ten}</h2>${doan(K.loi)}<b>${K.ky}</b></div>` : ''}<ul class="hogDemNam">${o.map(([n, m, t]) => `<li class="${m && n >= m ? 'du' : ''}"><b>${n}${m ? `<small>/${m}</small>` : ''}</b>${t}</li>`).join('')}</ul><h3 class="tieu">Sáu chương của năm</h3><ol class="chang">${chuong}</ol>${thu ? '<button class="plain hogSang" data-tem>Xem sổ tem</button>' : ''}<button class="plain" data-ra>Gấp sổ</button>`,
      (e) =>
        this.nghe(e, {
          tem: () => {
            g.snd.giay();
            void this.moBuuCuc('tem');
          },
          ra: () => g.sheet.close(),
        }),
    );
  }

  /* ---- bưu cục ---- */
  /** the: thẻ muốn xem. Bỏ trống thì có thư cảm ơn mà hết thư chờ thì vào thư cảm ơn, còn lại vào thư tới. */
  async moBuuCuc(the) {
    await this.san();
    const { g, S: s } = this;
    if (buuCucMo(s)) {
      const a = thuCho(s).length,
        b = camOnCho(s).length;
      this.the = ['toi', 'camon', 'tem'].includes(the) ? the : b && !a ? 'camon' : 'toi';
      return this.bang();
    }
    if (chang5(s)?.id === 'buucuc') return this.bangXep();
    g.open(
      `<div class="hogQuan speaker">${g.hinh('hog-buucuc')}<div><h2>${TIEM.buucuc.ten}</h2><p>${TIEM.buucuc.dong}</p></div></div><button class="go wide" data-ra>Để lúc khác</button>`,
      (b) => this.nghe(b, { ra: () => g.sheet.close() }),
    );
  }

  /* xếp thư kẹt: một lần chạm là một lá, chạm nhanh bao nhiêu cũng được */
  bangXep() {
    const { g, S: s } = this,
      v = viec5(s),
      lo = Array.from({ length: v.n }, (_, i) => {
        const k = LO_XEP.indexOf(i);
        return `<i class="${LO_MAT.includes(i) ? 'mat' : ''} ${k < v.co ? 'co' : ''}">${k < v.co ? biThu(k) : ''}</i>`;
      }).join('');
    const dong = Array.from({ length: v.n - v.co }, (_, i) => {
      const k = v.n - 1 - i,
        x = ((k * 47) % 61) - 30,
        y = ((k * 29) % 37) - 18;
      return `<i style="--x:${x}%;--y:${y}%;--r:${((k * 53) % 64) - 32}deg">${biThu(k)}</i>`;
    }).join('');
    g.open(
      `<div class="hogQuan speaker">${g.hinh('percy')}<div><h2>${LOI5.buucuc.ten}</h2><p>${TIEM.buucuc.dong}</p></div></div>
      <div class="hogXep"><div class="loThu" aria-hidden="true">${lo}</div><button class="dongThu" aria-label="Xếp một lá thư vào ngăn" ${v.du ? 'hidden' : ''}><span>${dong}</span><b>Chạm để xếp từng lá</b></button><div class="hogSau">${v.du ? this.xepXong() : ''}</div></div>
      <p class="hogDem" role="status"><b>${v.co}</b> trên ${v.n} lá</p>`,
      (b) => {
        const e = b.querySelector('.dongThu');
        e.onpointerdown = (q) => {
          if (q.button) return;
          g.snd.start();
          this.xepLa();
        };
        e.onclick = (q) => {
          if (!q.detail) this.xepLa();
        };
        /* detail 0: bấm bằng bàn phím */
        this.noiXep(b);
        const dau = b.querySelector('[data-quan]') ?? e;
        dau.autofocus = true;
        dau.focus({
          preventScroll: true,
        }); /* vào bằng bàn phím thì gõ tiếp được ngay; bảng chưa mở thì focus() chưa ăn, autofocus để showModal chọn đúng nút này */
      },
    );
  }
  xepXong() {
    return `<div class="row hogNoi">${this.g.hinh('percy')}<span><b>${this.g.ten('percy')}</b><small>“Mười hai lá, lá nào cũng thẳng mép. Tôi xin phép xúc động một phút.”</small></span></div><button class="go wide" data-quan>Xem còn thiếu gì</button>`;
  }
  noiXep(b) {
    this.nghe(b, {
      quan: () => {
        this.g.snd.pop();
        void this.moQuan();
      },
    });
  }
  xepLa() {
    const { g, S: s } = this;
    if (!xepThu(s)) return;
    const v = viec5(s),
      k = v.co - 1,
      b = this.than,
      tu = b.querySelector('.dongThu span i:last-child'),
      lo = b.querySelectorAll('.loThu i')[LO_XEP[k]];
    this.chuaLuu++;
    if (v.du || this.chuaLuu >= 4) this.luuXep();
    g.snd.giay();
    b.querySelector('.hogDem b').textContent = v.co;
    const vao = () => {
      lo.classList.add('co');
      lo.innerHTML = biThu(k);
      g.snd.tick();
    };
    if (tu && !g.calm()) {
      const p = tu.getBoundingClientRect(),
        q = lo.getBoundingClientRect(),
        e = document.createElement('i');
      e.className = 'hogBay';
      e.innerHTML = biThu(k);
      e.style.width = `${q.width * 0.8}px`;
      g.sheet.append(e);
      const w = e.offsetWidth,
        h = e.offsetHeight,
        x0 = p.left + p.width / 2 - w / 2,
        y0 = p.top + p.height / 2 - h / 2,
        x1 = q.left + q.width / 2 - w / 2,
        y1 = q.top + q.height / 2 - h / 2,
        r = tu.style.getPropertyValue('--r');
      e.animate(
        [
          { transform: `translate(${x0}px,${y0}px) rotate(${r}) scale(1.5)` },
          {
            transform: `translate(${(x0 + x1) / 2}px,${Math.min(y0, y1) + (y0 - y1) * 0.2 - 26}px) rotate(200deg) scale(1.25)`,
            offset: 0.5,
          },
          { transform: `translate(${x1}px,${y1}px) rotate(360deg) scale(1)` },
        ],
        { duration: 380, easing: 'cubic-bezier(.3,.1,.4,1)', fill: 'forwards' },
      );
      setTimeout(() => {
        e.remove();
        vao();
      }, 370);
      b.querySelector('.dongThu span').animate([{ transform: 'scale(.96,.92)' }, { transform: 'none' }], 160);
    } else vao();
    tu?.remove();
    if (v.du) {
      b.querySelector('.dongThu').hidden = true;
      setTimeout(() => {
        const o = b.querySelector('.hogSau');
        if (!g.sheet.open || !o || o.firstChild) return;
        g.snd.win();
        o.innerHTML = this.xepXong();
        this.noiXep(b);
        o.querySelector('[data-quan]').focus({ preventScroll: true });
        o.scrollIntoView({ block: 'nearest', behavior: g.calm() ? 'auto' : 'smooth' });
      }, 480);
    }
  }
  luuXep() {
    if (!this.chuaLuu) return;
    this.chuaLuu = 0;
    this.g.luu();
  }

  /* đã mở lại: ba thẻ */
  bang() {
    const { g, S: s } = this,
      cau = TIEM.buucuc.loi,
      cham = { toi: thuCho(s).length > 0, camon: camOnCho(s).length > 0 },
      than = { toi: () => this.theToi(), camon: () => this.theCamOn(), tem: () => this.theTem() }[this.the]();
    g.open(
      `<div class="hogQuan speaker nho2">${g.hinh('percy')}<div><h2>${TIEM.buucuc.ten}</h2><p>“${cau[ngayTrai(s) % cau.length]}”</p></div></div><div class="theSo hogBuu" role="tablist" aria-label="${TIEM.buucuc.ten}">${Object.entries(
        TEN_THE,
      )
        .map(
          ([k, t]) =>
            `<button role="tab" data-buuthe="${k}" aria-selected="${k === this.the}">${t}${cham[k] ? '<i class="chamDo" aria-hidden="true"></i>' : ''}</button>`,
        )
        .join('')}</div><p class="hogBao" role="status">${this.bao}</p>${than}`,
      (b) =>
        this.nghe(b, {
          buuthe: (k) => {
            if (k === this.the) return;
            g.snd.tick();
            this.the = k;
            this.bao = '';
            this.bang();
            this.than.querySelector('.hogBuu [aria-selected=true]')?.focus({ preventScroll: true });
          },
          la: (id) => {
            g.snd.giay();
            this.bao = '';
            this.docThu(id);
          },
          doc: (id) => {
            g.snd.giay();
            this.bao = '';
            this.docTra(id);
          },
        }),
    );
  }
  /** Mấy chuyến thư đã mở, chuyến kế mở sau chặng thứ mấy. */
  chuyen() {
    const m = 1 + (this.S.hogthu.m?.length ?? 0);
    return { mo: CHUYEN_THU.slice(0, m), ke: CHUYEN_THU[m] };
  }
  /** Bao giờ có thư nữa. Hết chuyến này mà chuyến sau còn đợi truyện thì nói đúng như vậy. */
  chuKe() {
    const s = this.S,
      n = ngayThuKe(s);
    if (n !== null) return `Còn ${Math.max(1, n)} ngày nữa cú mới mang thư tới`;
    const { mo, ke } = this.chuyen();
    if (!ke) return 'Cả ba mươi lá thư đều đã được trả lời';
    return `Cả ${SO_CHU[mo.at(-1)[1]] ?? mo.at(-1)[1]} lá của chuyến này đã được trả lời. Truyện đi thêm ${Math.max(1, ke[0] - buoc5(s))} chặng nữa thì cú mang chuyến sau tới`;
  }
  /** Xếp thư theo người viết, giữ thứ tự người nào viết trước đứng trước. Một người thì khỏi ghi tên lên đầu. */
  theoNguoi(L, hang) {
    const ai = [...new Set(THU.map((t) => t.ai))].filter((a) => L.some((id) => la(id).ai === a));
    return ai
      .map(
        (a) =>
          `${ai.length > 1 ? `<h3 class="tieu hogTen ${a}">${tenAi(a)}</h3>` : ''}${L.filter((id) => la(id).ai === a)
            .map(hang)
            .join('')}`,
      )
      .join('');
  }
  theToi() {
    const s = this.S,
      L = thuCho(s);
    if (!L.length) return `<div class="hogTrong">${biThu(1)}<p>${this.chuKe()}.</p></div>`;
    return this.theoNguoi(L, (id) => {
      const th = thieuThu(s, id),
        du = !Object.keys(th).length;
      return `<button class="row dt ${du ? 'du' : ''}" data-la="${id}">${biThu(THU.indexOf(la(id)))}<span><b>${thuCua(id).ten}</b><small>${nguoi(id)}. ${du ? 'Đủ hàng rồi, gói gửi được ngay' : `Còn thiếu ${lietKe(th)}`}</small></span><em>Mở</em></button>`;
    });
  }
  /** Món người viết xin. Đứng ở trại thì chạm vào món thiếu là được dẫn tới chỗ làm ra nó. */
  canCo(xin) {
    const s = this.S;
    return Object.entries(xin)
      .map(([k, n]) => {
        const co = Math.min(coHang(s, k), n),
          du = co >= n,
          nut = !du && (!this.trongLang || laBep(k));
        return `<${nut ? `button type="button" data-chi="${k}" aria-label="${co} trên ${n} ${tenHang(k)}, chỉ cho tôi chỗ làm"` : 'span'} class="need ${du ? 'ok' : ''}">${this.g.hinh(k)}${co}/${n} ${tenHang(k)}</${nut ? 'button' : 'span'}>`;
      })
      .join('');
  }
  docThu(id) {
    const { g, S: s } = this,
      l = thuCua(id),
      th = thieuThu(s, id),
      du = !Object.keys(th).length;
    g.open(
      `<div class="thuHog ${la(id).ai}"><small>Thư của ${giua(id)}</small><h2>${l.ten}</h2>${doan(l.loi)}<b>${nguoi(id)}</b></div><div class="hogCan">${this.canCo(la(id).xin)}</div><button class="go wide" data-gui ${du ? '' : 'disabled'}>${du ? 'Gửi gói' : `Còn thiếu ${lietKe(th)}`}</button><button class="plain" data-ve>Về bưu cục</button>`,
      (b) =>
        this.nghe(b, {
          gui: () => void this.gui(id),
          ve: () => {
            g.snd.pop();
            this.bang();
          },
        }),
    );
  }
  async gui(id) {
    const { g } = this;
    if (this.ban) return;
    if (!guiThu(this.S, id)) return g.snd.no();
    g.luu();
    g.snd.giay();
    g.snd.canh();
    const b = this.than,
      nut = b.querySelector('[data-gui]');
    nut.disabled = true;
    nut.textContent = 'Cú đang cất cánh…';
    if (!g.calm()) {
      this.ban = true;
      const e = document.createElement('i');
      e.className = 'hogGui';
      e.innerHTML = `<img src="assets/cu-bay.webp" alt="">${GOI}`;
      g.sheet.append(e);
      b.querySelector('.thuHog').classList.add('gui');
      await new Promise((ok) => setTimeout(ok, 1050));
      e.remove();
      this.ban = false;
    }
    if (!g.sheet.open || !nut.isConnected) return;
    g.snd.pop();
    this.the = 'toi';
    this.bao = `Gói hàng đi rồi. Mai có thư cảm ơn của ${giua(id)}.`;
    this.bang();
  }
  theCamOn() {
    const s = this.S,
      cho = camOnCho(s),
      doc = s.hogthu.doc,
      gui = THU.map((t) => t.id).filter((id) => s.hogthu.gui[id] !== undefined);
    if (!gui.length)
      return `<div class="hogTrong">${biThu(2)}<p>Chưa gửi gói nào. Gửi hôm nay thì mai có thư cảm ơn.</p></div>`;
    const hang = (id) => {
      const l = thuCua(id),
        moi = cho.includes(id),
        da = doc.includes(id);
      return moi || da
        ? `<button class="row dt ${moi ? 'du' : ''}" data-doc="${id}">${biThu(THU.indexOf(la(id)))}<span><b>${nguoi(id)} cảm ơn</b><small>${moi ? 'Thư vừa tới, trong phong bì có một con tem' : `Tem ${l.tem}`}</small></span><em>${moi ? 'Đọc' : 'Đọc lại'}</em></button>`
        : `<div class="row dt">${GOI}<span><b>Gói gửi ${giua(id)}</b><small>Cú đang bay, mai có thư trả lời</small></span></div>`;
    };
    const moi = [...cho, ...gui.filter((id) => !cho.includes(id) && !doc.includes(id))].map(hang).join(''),
      cu = doc.slice().reverse(),
      ai = [...new Set(cu.map((id) => la(id).ai))];
    return (
      moi +
      (ai.length < 2
        ? cu.map(hang).join('')
        : ai
            .map((a, i) => {
              const L = cu.filter((id) => la(id).ai === a);
              return `<details class="hogChuong" ${i && !this.moAi?.has(a) ? '' : 'open'}><summary><b>${tenAi(a)}</b><small>${L.length} trên 5 lá</small></summary>${L.map(hang).join('')}</details>`;
            })
            .join(''))
    );
  }
  docTra(id) {
    const { g } = this,
      moi = camOnCho(this.S).includes(id);
    g.open(
      `<div class="thuHog ${la(id).ai}"><small>Thư cảm ơn</small><h2>${thuCua(id).ten}</h2>${doan(thuCua(id).camon)}<b>${nguoi(id)}</b></div>${moi ? '<button class="go wide" data-tem>Nhận tem</button>' : ''}<button class="plain" data-ve>Về bưu cục</button>`,
      (b) =>
        this.nghe(b, {
          tem: () => this.nhanTem(id),
          ve: () => {
            g.snd.pop();
            this.bang();
          },
        }),
    );
  }
  nhanTem(id) {
    const { g } = this,
      r = docCamOn(this.S, id);
    if (!r) return g.snd.no();
    g.luu();
    g.snd.thump();
    setTimeout(() => (r.qua ? g.snd.big() : g.snd.win()), 220);
    const ai = la(id).ai,
      n = this.soTem(ai);
    g.open(
      `<div class="hogMoi"><h2>Thêm một con tem</h2>${this.tem(id)}<b>${thuCua(id).tem}</b><p>${tenAi(ai)}: ${n} trên 5 lá</p></div>${r.qua ? `<div class="row du">${g.hinh(r.qua)}<span><b>${ITEMS[r.qua].vi}</b><small>Đã nằm trong khay Xây, bày ở đâu tùy cháu</small></span></div>` : ''}<button class="go wide" data-so>Xem sổ tem</button>`,
      (b) =>
        this.nghe(b, {
          so: () => {
            g.snd.giay();
            this.the = 'tem';
            this.bang();
          },
        }),
    );
    if (r.qua) g.sheet.addEventListener('close', () => this.quaVe(r.qua), { once: true });
  }
  soTem(ai) {
    return this.S.hogthu.doc.filter((id) => la(id).ai === ai).length;
  }
  /** Con tem in hình món người viết xin; lá nào xin món nấu trong chạn thì in món đó cho mỗi con một khác. */
  tem(id) {
    const L = Object.keys(la(id).xin);
    return `<span class="tem ${la(id).ai}"><i>${this.g.hinh(L.find(laMon) ?? L[0])}</i></span>`;
  }
  /** Mỗi người viết một trang năm con. Người chưa tới lượt viết thì chưa có trang. */
  theTem() {
    const s = this.S,
      doc = s.hogthu.doc,
      n30 = this.chuyen().mo.reduce((n, [, k]) => n + k, 0),
      ai = [...new Set(THU.slice(0, n30).map((t) => t.ai))],
      con = Object.keys(NGUOI_THU).length - ai.length;
    return `<p class="hogDemTem">Đã dán ${doc.length} trên ${THU.length} con tem</p><div class="soTem">${ai
      .map((a) => {
        const { qua } = NGUOI_THU[a],
          n = this.soTem(a);
        return `<section class="${n >= 5 ? 'du' : ''}"><header>${this.g.hinh(qua)}<span><b>${tenAi(a)}</b><small>${NGUOI_HOG[a]?.gioi ?? ''}</small><small class="quaTem">${n} trên 5 lá, ${n >= 5 ? 'đã nhận' : 'đủ thì có'} ${ITEMS[qua].vi}</small></span></header><ol>${THU.filter(
          (t) => t.ai === a,
        )
          .map(({ id }) =>
            doc.includes(id)
              ? `<li>${this.tem(id)}<small>${thuCua(id).tem}</small></li>`
              : '<li class="trong" aria-label="Chưa có tem"><span></span></li>',
          )
          .join('')}</ol></section>`;
      })
      .join(
        '',
      )}</div>${con ? `<p class="phu">Còn ${con} người nữa chưa viết tới. Truyện của làng đi tới đâu, thư tới đó.</p>` : ''}`;
  }
}
