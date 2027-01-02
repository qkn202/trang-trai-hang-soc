// Sổ trại: cấp trại và quà lên cấp, bốn khu đất, bốn món lớn, xe hàng cuối tuần. Chỉ dựng bảng và gọi luật ở cap.js.
import { NGAN, coHangDu, hangCua, hangNgan } from './ngan.js';
import { coGhim, nutGhim } from './ghimnap.js';
import { GIONG, SO_GIONG, coLai, daCo } from './laigiong.js';
import {
  CAN,
  CHUONG1,
  CROPS,
  GOODS,
  ITEMS,
  NHA_MUA,
  RECIPES,
  TAY,
  UOM_NGAY,
  bacLon,
  coCan,
  coKhu,
  coMon,
  conUom,
  daMo,
  demVang,
  doDai,
  duCho,
  duGio,
  duSang,
  hoiNay,
  huyCua,
  kgCua,
  ready,
  sangNay,
  soMon,
  stock,
  tayNghe,
  tenQua,
  uomHoa,
  LIEM,
  LUONG_KHU,
  MO_DAN,
  bacLiem,
  soTay,
} from './rules.js';
import { VIEC, chonQuaNgay, chuKyHom, coQuaNgay, homNay, mucTieu, quaNgay, soXong, xongViec } from './homnay.js';
import { MAU, demNhuom, mauDat, tenAo } from './ao.js';
import { BAI_NAM, MOC_DAT, PHU_SA, conBoi, conHat, daBoi, daHat } from './viecdat.js';
import { hinhGiong } from './sogiong.js';
import {
  AN_TRUA,
  DAT_MO,
  LON,
  QUA_MOC,
  XE,
  anTrua,
  canCap,
  capCua,
  capMo,
  capTrai,
  changKe,
  coTran,
  coXe,
  daGop,
  daMua,
  gioTrai,
  goiTho,
  gopVao,
  hangTrai,
  hangXe,
  moAn,
  moCap,
  moDat,
  moDuoc,
  moRong,
  muaXe,
  quaCap,
  tenChang,
  khenTu,
  thieu,
  tuBo,
  tuanTrai,
  xayDuoc,
  SO_PHAN,
  conXu,
  daGopXu,
  gopDuoc,
  gopXu,
  phanXu,
  soPhan,
} from './cap.js';
import { LANG, MOC_LANG, daGopLang, donLang, duLang, giaoLang, gopLang, soLang, thieuLang } from './donlang.js';
import { giuaKe } from './chuyengiua.js';

import { ANH, SO_ANH, anhDuoc, anhNho, soAnh } from './albumanh.js';
import {
  CUOI,
  buocCuoi,
  capThu,
  chang,
  choCap,
  conNgay,
  cuoiDuoc,
  cuoiMo,
  daGopCuoi,
  duCuoi,
  gopCuoi,
  thieuCuoi,
  viecCuoi,
  xongDuoc,
} from './chuongbon.js';
import { DS, MAN, MOCSAO, bacPhao, dangMo, tongSao } from './luattro.js';
import { tinCon } from './tin.js';
import { CHANG5, buoc5, chang5, conNgay5, daGop5, du5, hogMo, thieu5, thuCan5, viec5, xongDuoc5 } from './hogluat.js';
import { TEN_CHUONG } from './hogchuong.js';
import {
  DS_XUONG,
  SUAT,
  XUONG_NGAY,
  bepMo,
  coBep,
  daDong,
  dsBiet,
  monQuan,
  quanXong,
  tauMo,
  tenBep,
  thungCho,
  xuongCon,
  xuongMo,
} from './bepluat.js';
import { daNgheThan, soChuyenThan, thanMo } from './than.js';
import { THU, duAn, soThu, thuMo } from './thula.js';
import { coNhanTt, danhHieu, khungTt, moTt } from './thanhtuu.js';

const so = (n) => Math.round(n).toLocaleString('vi-VN'),
  thuong = (t) => t.replace(/^./, (c) => c.toLowerCase());
/**
 * Huy hiệu cấp: khiên gỗ viền vàng, vòng ngoài là phần đã đi được tới cấp kế. khung: 1 đồng, 2 bạc, 3 vàng, quà mốc
 * huy chương.
 */
export const huyCap = (cap, k, to = '', khung = 0) =>
  `<svg class="huyCap ${to}" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="none" stroke="#e2c48b" stroke-width="4.500"/><circle cx="24" cy="24" r="21" fill="none" stroke="#4d8b3a" stroke-width="4.500" stroke-linecap="round" stroke-dasharray="${(k * 131.95).toFixed(1)} 132" transform="rotate(-90 24 24)"/><circle cx="24" cy="24" r="17" fill="#c9742c"/><circle cx="24" cy="24" r="17" fill="none" stroke="#8a4418" stroke-width="1.500"/><text x="24" y="${cap > 99 ? 29.5 : 30.5}" text-anchor="middle" fill="#fff4da" font-size="${cap > 99 ? 15 : 19}" font-weight="800">${cap}</text>${khung ? `<circle class="khungHuy k${khung}" cx="24" cy="24" r="22.2"/>` : ''}</svg>`;
const HINH = { ao: 'dautay', doi: 'x-cuu', sau: 'x-luong', rung: 'sam' },
  LOAI_MAU = { m: 'màu mái', t: 'màu tường', g: 'màu khung' };
const THE_SO = { nay: 'Hôm nay', suu: 'Sưu tầm', tt: 'Thành tựu', dat: 'Đất và món lớn' };
let bangTt = null; // thanhtuuve.js, nạp lúc mở thẻ Thành tựu lần đầu
const CHO_LAM = 3; // ngăn Làm ngay chứa nhiều nhất mấy hàng, kể cả hàng chọn quà và hàng đang chờ ngoài trại
const CHOM_SAO = [
  'Chòm Sư Tử',
  'Chòm Thiên Nga',
  'Sao Thiên Lang',
  'Chòm Thợ Săn',
  'Chòm Đại Hùng',
  'Sao Hôm',
  'Sao băng',
  'Chòm Con Rồng',
];

/** Mỗi phần tiền góp thì có một chuyến vật liệu về trại, kèm một câu chuyện. */
const LOI_GOP = {
  guong: [
    'Fred chở về xe đá đầu tiên, có cả một con ếch đi nhờ.',
    'Gỗ sồi tới rồi. Charlie vác hai cây một lúc.',
    'Bác Arthur đếm đinh. Đếm tới lần thứ ba rồi.',
    'Dây thừng đã về, Ron đang tự gỡ mình ra khỏi dây.',
    'Đủ cả. Thợ chỉ còn chờ được gọi.',
  ],
  coixay: [
    'Đá xây chở từ mỏ cũ về, còn dính nguyên rêu.',
    'Trục gỗ dài quá, phải bắc qua hàng rào mà khiêng.',
    'Percy dán nhãn từng thùng đinh, có đánh số.',
    'Dây buồm tới rồi. Ginny đo được mười hai sải.',
    'Đủ cả. Gió cũng đang thổi đúng hướng.',
  ],
  nhakinh: [
    'Đá kê móng về tới nơi, Luna đặt tên cho từng viên.',
    'Khung gỗ được Bill gỡ hết lời nguyền mối mọt.',
    'Đinh đồng sáng loáng. Neville xin giữ một cái làm kỷ niệm.',
    'Dây leo cũng được đặt mua, vì nó đòi đi cùng.',
    'Đủ cả. Mầm cây trong chậu đã xếp hàng chờ.',
  ],
  sanbong: [
    'Đá lát khán đài về rồi, Ron ngồi giữ chỗ luôn.',
    'Gỗ làm cột gôn cao quá, cú nhà bên đậu lên ngủ.',
    'Thùng đinh lăn xuống dốc, George đuổi theo tới tận suối.',
    'Dây cờ bốn nhà bị Fred khâu nhầm thành quần.',
    'Đủ cả. Quả Snitch thì trốn mất từ sáng.',
  ],
  rung: [
    'Bác Hagrid dọn xong lối mòn, chỉ chừa lại mấy bụi gai cho đẹp.',
    'Cọc mốc đã dựng. Nhím mượn tạm một cây để gãi lưng.',
    'Luna xin phép từng gốc cây. Cây nào cũng đồng ý.',
    'Đèn lồng treo dọc lối, đom đóm hơi ghen.',
    'Đủ cả. Khu rừng đang nín thở chờ.',
  ],
};

export class SoTrai {
  /**
   * g: S, open, sheet, snd, hint, icon, luu, bay, gio, chuan (tải hình), khoe (hiệu ứng), xem (đưa máy quay tới), xong.
   */
  constructor(g) {
    this.g = g;
    this.the = null;
    this.moNgan = { tuan: false, duong: false };
    /* ngăn nào đang mở, nhớ trong phiên */
    g.sheet?.addEventListener?.('close', () => {
      this.the = null;
    });
  }
  get S() {
    return this.g.S;
  }
  hinh(k) {
    const s =
      LON[k] || k === 'xehang' || k === 'x-cuu'
        ? `assets/hinh-${k.replace('x-', '')}.webp`
        : (this.g.icon(k) ?? this.g.icon(`x-${k}`));
    return s ? `<img src="${s}" alt="">` : '';
  }
  /** Đóng bảng đang mở rồi mở bảng khác mà không chớp nền. */
  bam(b, viec) {
    b.querySelectorAll('details[data-ngan]').forEach((x) => {
      x.ontoggle = () => {
        this.moNgan[x.dataset.ngan] = x.open;
      };
    });
    b.querySelectorAll('[data-the]').forEach((x) => {
      x.onclick = () => {
        if (x.dataset.the === this.the) return;
        this.g.snd.tick();
        this.mo(x.dataset.the);
        b.querySelector('.theSo [aria-selected=true]')?.focus({ preventScroll: true });
      };
    });
    b.querySelectorAll('[data-viec]').forEach((x) => {
      x.onclick = () => {
        this.g.snd.pop();
        this.g.lamViec(x.dataset.viec);
      };
    });
    b.querySelectorAll('[data-di]').forEach((x) => {
      x.onclick = () => {
        this.g.snd.pop();
        const [t, k] = x.dataset.di.split(':');
        if (this[t]) this[t](k);
        else hangCua(t)?.mo(this, k);
      };
    });
    if (this.the === 'tt') bangTt?.noiTt(b, this);
    const u = b.querySelector('[data-uom]');
    if (u)
      u.onclick = () => {
        if (!uomHoa(this.S)) return this.g.snd.no();
        this.g.snd.win();
        this.g.luu();
        this.g.hint('Bác Molly ươm 1 bồn hoa cất vào khay Xây.', 4);
        this.lai(() => this.mo());
      };
    viec?.(b);
  }
  /** Thẻ nào đang có quà nhận hoặc việc làm được ngay thì hiện chấm đỏ. */
  chamDo(s) {
    if (s.story >= CHUONG1) sangNay(s);
    const thu = (cuoiDuoc(s) && !cuoiMo(s)) || ((s.tin?.moi ?? 0) > 0 && tinCon(s, this.g.gio()).length > 0);
    const don = ready(s) || (s.cho ?? []).some((_, i) => duCho(s, i)) || duSang(s, 'lon') || duSang(s, 'qua');
    const xe = coXe(s) && hangXe(tuanTrai(s)).some((k) => !daMua(s, k) && s.xu >= XE[k]);
    return {
      nay:
        coQuaNgay(s) ||
        thu ||
        thungCho(s) ||
        this.quanDu() ||
        xongDuoc(s) ||
        duLang(s) ||
        (!!donLang(s) && s.lang.xem !== soLang(s)) ||
        don ||
        duGio(s) ||
        xe ||
        coHangDu(s, this) ||
        !!this.g.choXem?.().length,
      suu:
        coLai(s) &&
        Object.keys(GIONG).some(
          (id) => !daCo(s, id) && (s.lai?.phan?.[id] ?? 0) >= GIONG[id][4] && !s.plots.some((p) => p.giong === id),
        ),
      tt: !!s.tt && coNhanTt(s),
      dat:
        Object.keys(DAT_MO).some((k) => moDuoc(s, k)) ||
        Object.keys(LON).some((k) => xayDuoc(s, k)) ||
        moAn(s) ||
        (s.bag.phan >= 8 && conUom(s) > 0),
    };
  }

  mo(the) {
    const s = this.S,
      c = capCua(s),
      m = capMo(s),
      t = s.tho,
      do_ = this.chamDo(s);
    this.g.chuan();
    const coTt = daMo(s, 'tt', s.tt);
    if (the && THE_SO[the] && (the !== 'tt' || coTt)) this.the = the;
    else if (!this.the) this.the = Object.keys(THE_SO).find((k) => do_[k]) ?? 'nay';
    const theHtml = `<div class="theSo" role="tablist" aria-label="Sổ trại">${Object.entries(THE_SO)
      .filter(([k]) => k !== 'tt' || coTt)
      .map(
        ([k, ten]) =>
          `<button role="tab" data-the="${k}" aria-selected="${this.the === k}">${ten}${do_[k] ? '<i class="chamDo" aria-hidden="true"></i>' : ''}</button>`,
      )
      .join('')}</div>`;
    const than =
      this.the === 'nay'
        ? this.theNay(s, c)
        : this.the === 'suu'
          ? this.theSuu(s, c)
          : this.the === 'tt'
            ? this.theTt(s)
            : this.theDat(s, m, t);
    this.g.open(
      `<div class="dauSo">${huyCap(c.cap, c.co / c.can, 'to', khungTt(s))}<div><h2>Trại cấp ${c.cap}</h2>${danhHieu(s) ? `<em class="danhHieu">${danhHieu(s)}</em>` : ''}<p>${hangTrai(c.cap)}. Đi được ${Math.floor((c.co / c.can) * 100)}% tới cấp ${c.cap + 1}.</p><i class="vach" style="--k:${((c.co / c.can) * 100).toFixed(0)}%"></i></div></div>${theHtml}<div class="thanSo" role="tabpanel">${than}</div>`,
      (b) => this.bam(b),
    );
  }
  /** Thẻ Thành tựu: bảng nằm ở thanhtuuve.js, chưa về thì hiện một dòng rồi vẽ lại. */
  theTt(s) {
    if (moTt(s)) this.g.luu();
    if (bangTt) return bangTt.theTt(this);
    import('./thanhtuuve.js').then(
      (m) => {
        bangTt = m;
        if (this.g.sheet.open && this.g.sheet.querySelector('.choTt')) this.mo('tt');
      },
      () => this.g.hint('Chưa mở được tủ huy chương, bạn thử lại sau nhé.', 3),
    );
    return '<p class="phu choTt" role="status">Đang mở tủ huy chương…</p>';
  }
  /** Hàng do các phần khác góp vào, xem ngan.js. */
  hangThem(h, v, du) {
    return `<button class="row dt ${du ? 'du' : ''}" data-di="${h.ma}:">${this.hinh(v.hinh)}<span><b>${v.ten}</b><small>${v.nho}</small></span><em>${v.nut ?? 'Xem'}</em></button>`;
  }
  choXem() {
    this.g.moChoXem?.();
  }
  sach() {
    this.g.moSach();
  }
  hangTet() {
    const h = this.g.tet?.();
    return h
      ? `<button class="row dt du" data-di="tet:">${this.hinh('x-neu')}<span><b>Tết Hang Sóc</b><small>${h.ten}, đã xong ${h.b} trên 14 việc, ${h.loc} Lộc</small></span><em>Xem</em></button>`
      : '';
  }
  tet() {
    this.g.moTet();
  }
  /**
   * Bảng Hôm nay chia ba ngăn (NGAN trong ngan.js). Mỗi hàng: [ngăn nhà, làm được ngay, html, mục ghim, tên lúc gập].
   * Hàng làm được ngay thì lên ngăn Làm ngay, nhiều nhất CHO_LAM hàng để ngăn đó vừa một màn hình điện thoại; hết chỗ thì ở lại ngăn nhà kèm chấm đỏ.
   */
  theNay(s, c) {
    const L = this.cacHang(s, c),
      cho = this.g.choXem?.() ?? [],
      pin = this.hangCho(),
      nay = this.hangNay(),
      du = [],
      ngan = { tuan: [], duong: [] },
      toiDa = CHO_LAM - (pin ? 1 : 0) - (cho.length ? 1 : 0) - (coQuaNgay(s) ? 1 : 0);
    for (const h of L) {
      if (!h[2]) continue;
      if (h[1] && du.length < toiDa) du.push(h);
      else ngan[h[0] === 'duong' ? 'duong' : 'tuan'].push(h);
    }
    const bo = (html) => html.replace(/^\s*<h3.*?<\/h3>/, ''),
      viec = homNay(s)?.L ?? [],
      conViec = nay ? viec.filter((k) => !xongViec(s, k)).length : 0,
      n = du.length + conViec + (this.cho?.length ?? 0) + (cho.length ? 1 : 0) + (coQuaNgay(s) ? 1 : 0);
    const gioi = cho.length
      ? `<button class="row dt du" data-di="choXem:">${this.hinh(cho[0].ai)}<span><b>${cho.length > 1 ? `${cho.length} điều mới muốn kể cháu nghe` : cho[0].ten}</b><small>${cho.length > 1 ? cho.map((q) => q.ten).join(', ') : 'Đang chờ kể cháu nghe'}</small></span><em>Xem</em></button>`
      : '';
    const khoi = (k) => {
      const A = ngan[k];
      if (!A.length) return '';
      const dem = A.filter((h) => h[4]).length,
        cham = A.some((h) => h[1]);
      return `<details class="ngan" data-ngan="${k}" ${this.moNgan[k] ? 'open' : ''}><summary><span><b>${NGAN[k]}</b><small>${A.map(
        (h) => h[4],
      )
        .filter(Boolean)
        .join(
          ', ',
        )}</small></span>${dem ? `<i class="soViec">${dem}</i>` : ''}${cham ? '<i class="chamDo" role="img" aria-label="Có việc làm được ngay"></i>' : ''}</summary><div>${k === 'duong' && s.ghim === undefined ? '<p class="phu">Bấm hình đinh ghim để giữ một mục tiêu ngoài màn hình chính.</p>' : ''}${A.map((h) => coGhim(s, bo(h[2]), h[3], h[4], this.boi)).join('')}</div></details>`;
    };
    return `<section class="ngan lam" aria-label="${NGAN.lam}"><h3><b>${NGAN.lam}</b>${n ? `<i class="soViec">${n}</i>` : ''}</h3>${gioi}${du.map((h) => bo(h[2])).join('')}${nay}${pin}${n || nay ? '' : '<p class="phu">Chưa có gì phải làm ngay. Ra ruộng dạo một vòng cũng vui.</p>'}</section>${khoi('tuan')}${khoi('duong')}`;
  }
  get boi() {
    return { so: this, gio: this.g.gio() };
  }
  /** Mọi hàng của bảng, hàng đứng trước thì được lên Làm ngay trước. */
  cacHang(s, c) {
    const ke = this.quaChu(quaCap(c.cap + 1)),
      mo = moCap(c.cap + 1),
      xe = coXe(s),
      L = tinCon(s, this.g.gio()),
      moi = s.tin?.moi ?? 0,
      thuBill = cuoiDuoc(s) && !cuoiMo(s),
      m = mucTieu(s),
      gk = giuaKe(s),
      ct = capThu(s),
      sao = MOCSAO[bacPhao(s)];
    const duDon =
        (ready(s) ? 1 : 0) +
        (s.cho ?? []).filter((_, i) => duCho(s, i)).length +
        (duSang(s, 'lon') ? 1 : 0) +
        (duSang(s, 'qua') ? 1 : 0),
      tongDon = 1 + (s.cho?.length ?? 0) + (s.sang?.lon ? 1 : 0) + (s.sang?.qua ? 1 : 0),
      h = hoiNay(s),
      tet = this.g.tet?.();
    const them = hangNgan(s, this).map(([q, v, du]) => [
      q.ngan,
      du,
      this.hangThem(q, v, du),
      q.ngan === 'lam' ? '' : `hang:${q.ma}`,
      v.ten,
    ]);
    return [
      [
        'duong',
        thuBill,
        thuBill
          ? `<button class="row dt cuoi" data-di="moCuoi:">${this.hinh('bill')}<span><b>Thư của Bill đang chờ</b><small>Anh Bill gửi thư về nhà, mùi hoa ly thơm cả giỏ cú</small></span><em>Mở</em></button>`
          : '',
        '',
        'Thư của Bill',
      ],
      ['duong', xongDuoc(s), chang(s) ? this.hangCuoi() : '', 'cuoi:', chang(s)?.ten],
      ['duong', xongDuoc5(s), this.hangHog(), 'hog:', 'Làng Hogsmeade'],
      ...them.filter((q) => q[1]),
      ['tuan', !!tet && !!this.g.tetGoi?.(), this.hangTet(), 'tet:', 'Tết Hang Sóc'],
      [
        'tuan',
        duDon > 0,
        `<button class="row dt ${duDon ? 'du' : ''}" data-di="don:">${this.hinh(s.order.who ?? 'molly')}<span><b>Đơn cú hôm nay</b><small>${duDon ? `Có ${duDon} đơn đủ hàng rồi` : `Đang có ${tongDon} lời nhờ của cả nhà`}</small></span><em>${duDon ? 'Giao' : 'Xem'}</em></button>`,
        '',
        'Đơn cú',
      ],
      ['tuan', thungCho(s), this.hangTau(), '', 'Nhà ga'],
      ['tuan', this.quanDu(), this.hangQuan(), 'quan:', 'Chạn bếp'],
      ['tuan', duLang(s), this.hangLang(), 'lang:', donLang(s)?.ten ?? 'Đơn của làng'],
      [
        'tuan',
        duGio(s),
        h
          ? `<button class="row dt ${duGio(s) ? 'du' : ''}" data-viec="hoi">${this.hinh(`x-${h.mon}`)}<span><b>${h.vi}</b><small>${h.het ? 'Đã giao đủ 5 giỏ của mùa này' : duGio(s) ? `Giỏ ${h.buoc + 1} trên ${h.tong} đủ hàng rồi` : h.con <= 0 ? `Đã giao ${h.buoc}/${h.tong} giỏ, mai giao tiếp` : `Giỏ ${h.buoc + 1} trên ${h.tong}`}</small></span><em>${duGio(s) ? 'Giao' : 'Xem'}</em></button>`
          : '',
        'hoi:',
        h?.vi,
      ],
      [
        'tuan',
        false,
        m
          ? `<button class="row dt mua" data-viec="hoi">${this.hinh(m.hinh)}<span><b>${m.ten}</b><small>${m.nho}</small><i class="vach" style="--k:${(m.k * 100).toFixed(0)}%"></i></span><em class="so">${m.so}</em></button>`
          : '',
        '',
        '',
      ],
      [
        'tuan',
        moi > 0,
        L.length
          ? `<button class="row dt ${moi > 0 ? 'du' : ''}" data-di="tin:">${this.hinh('cu')}<span><b>${moi > 0 ? `Có ${moi} thư mới từ cú` : L[0].ten}</b><small>${L[0].loi.slice(0, 72)}${L[0].loi.length > 72 ? '…' : ''}</small></span><em>Đọc</em></button>`
          : '',
        '',
        'Thư cú',
      ],
      [
        'tuan',
        xe && hangXe(tuanTrai(s)).some((k) => !daMua(s, k) && s.xu >= XE[k]),
        xe
          ? `<button class="row dt xe" data-di="xe:">${this.hinh('xehang')}<span><b>Xe hàng Hẻm Xéo</b><small>Đang đỗ trong trại, tối Chủ nhật thì đi</small></span><em>Xem</em></button>`
          : '',
        '',
        'Xe hàng',
      ],
      ['tuan', !!this.g.flooKhay?.(), this.hangFloo(), '', 'Lò sưởi Floo'],
      ['tuan', false, this.hangNhom(), '', 'Nhóm làng'],
      ['tuan', false, this.hangXuong(), '', 'Xưởng đồ giỡn'],
      ...them.filter((q) => !q[1]),
      [
        'tuan',
        false,
        dangMo(s).length
          ? `<button class="row dt" data-di="sao:">${this.hinh('cup')}<span><b>Chơi với cả nhà</b><small>${dangMo(s).length < DS.length ? `Đã mở ${dangMo(s).length} trên ${DS.length} trò, trò nào cũng chơi lúc nào cũng được` : `Cả ${DS.length} trò đang mở, chơi lúc nào cũng được`}</small></span><em>Chơi</em></button>`
          : '',
        sao ? `sao:${sao}` : '',
        'Chơi với cả nhà',
      ],
      [
        'duong',
        false,
        gk
          ? `<div class="row">${this.hinh('molly')}<span><b>Ở nhà sắp có chuyện</b><small>Trại lên cấp ${gk} thì có người tới kể</small></span></div>`
          : '',
        `cap:${gk}`,
        'Ở nhà sắp có chuyện',
      ],
      [
        'duong',
        false,
        ct
          ? `<div class="row">${this.hinh('cu')}<span><b>Có lá thư đang trên đường</b><small>Con cú già bay chậm lắm. Trại lên cấp ${ct} thì nó tới</small></span></div>`
          : '',
        gk === ct ? '' : `cap:${ct}`,
        'Lá thư trên đường',
      ],
      [
        'duong',
        false,
        `<div class="row lenCap">${huyCap(c.cap + 1, c.co / c.can)}<span><b>Lên cấp ${c.cap + 1}</b><small>Được ${ke}${mo.length ? `. ${mo.join('. ')}` : ''}. Việc gì ở trại cũng giúp lên cấp, giao đơn là nhiều nhất</small></span></div>`,
        `cap:${c.cap + 1}`,
        `Lên cấp ${c.cap + 1}`,
      ],
    ];
  }
  theSuu(s, c) {
    const soHuy = Object.values(s.can ?? {}).reduce((a, d) => a + huyCua(d), 0),
      maxHuy = 3 * Object.keys(CAN).length,
      bi = s.can?.bi ? kgCua('bi', s.can.bi) : null;
    const coKinh = soMon(s, 'kinhthienvan') > 0,
      datKinh = s.do.some((o) => o.k === 'kinhthienvan'),
      chom = CHOM_SAO[s.day % CHOM_SAO.length],
      sao = tongSao(s),
      bp = bacPhao(s),
      mocS = MOCSAO[bp];
    return `${s.gap ? `<button class="row dt" data-di="sach:">${this.hinh('molly')}<span><b>Chuyện đã qua</b><small>Mọi cảnh truyện đã xem, bấm là cả nhà diễn lại</small></span><em>Mở</em></button>` : ''}${coLai(s) ? this.hangGiong() : `<h3 class="tieu">Sổ giống lạ</h3><div class="row dt khoa">${this.hinh('bi')}<span><b>Mười sáu giống lạ</b><small>Mở khi trồng được mận bay ở chương ba</small></span><em>Chờ</em></div>`}
      ${thanMo(s) ? `<h3 class="tieu">Thân thiết</h3><button class="row dt" data-di="than:">${this.hinh('molly')}<span><b>Đã nghe ${daNgheThan(s)} trên ${soChuyenThan(s)} chuyện riêng</b><small>Giao đẹp, kèm món người nhờ thích, thì được tim</small></span><em>Mở</em></button>` : ''}
      ${this.hangThu()}
      ${this.hangNam()}
      ${this.hangDat()}
      <h3 class="tieu">Bí thi cân</h3><button class="row dt ${demVang(s) ? 'du' : coCan(s) ? '' : 'khoa'}" ${coCan(s) ? 'data-di="can:"' : 'disabled'}>${this.hinh(soMon(s, 'bigiai') ? 'x-bigiai' : 'bi')}<span><b>${s.can ? `${soHuy} trên ${maxHuy} huy chương` : 'Sổ cân của bác Hagrid'}</b><small>${bi ? `Kỷ lục bí đỏ ${bi}${demVang(s) ? ', đã có Quả bí giải nhất' : ''}` : 'Gặt luống đầu sau chương một bác Hagrid sẽ cân'}</small></span><em>${coCan(s) ? 'Mở' : 'Chờ'}</em></button>
      <h3 class="tieu">Chòm sao</h3><button class="row dt ${coKinh ? '' : 'khoa'}" ${coKinh ? 'data-di="chom:"' : 'disabled'}>${this.hinh('x-kinhthienvan')}<span><b>${coKinh ? 'Tám cảnh sao trên đồi' : 'Kính thiên văn'}</b><small>${coKinh ? (datKinh ? `Đêm nay trên trời: ${chom}` : 'Kính còn nằm trong khay Xây, chưa đặt ra sân') : 'Cấp 80 tặng kính thiên văn để mỗi đêm ngắm một chòm sao'}</small></span><em>${coKinh ? (datKinh ? 'Ngắm' : 'Đặt') : 'Cấp 80'}</em></button>
      ${anhDuoc(s) ? this.hangAnh() : `<h3 class="tieu">Album ảnh</h3><div class="row dt khoa">${this.hinh('arthur')}<span><b>Năm mươi khoảnh khắc</b><small>Mở khi xong ${MO_DAN.anh} việc trong truyện, bạn đã xong ${s.story}</small></span><em>Chờ</em></div>`}
      <h3 class="tieu">Sao các trò</h3><button class="row dt ${dangMo(s).length ? '' : 'khoa'}" ${dangMo(s).length ? 'data-di="sao:"' : 'disabled'}>${this.hinh(soMon(s, 'phaohoa') ? 'x-phaohoa' : 'cup')}<span><b>${so(sao)} trên ${so(DS.length * MAN * 3)} sao</b><small>${mocS ? (bp ? `Tới ${so(mocS)} sao, pháo hoa lên bậc ${bp + 1}` : `Đủ ${mocS} sao được hộp pháo hoa Weasley`) : 'Hộp pháo hoa đã đủ sáu bậc'}</small></span><em>${dangMo(s).length ? 'Xem' : 'Chờ'}</em></button>
      <h3 class="tieu">Cột mốc cấp</h3>${QUA_MOC.map(([mc, mk]) => {
        const da = c.cap >= mc || soMon(s, mk) > 0;
        return `<div class="row dt ${da ? 'du' : 'khoa'}">${this.hinh(`x-${mk}`)}<span><b>${ITEMS[mk].vi}</b><small>${ITEMS[mk].giup}</small></span><em>${da ? 'Đã có' : `Cấp ${mc}`}</em></div>`;
      }).join('')}`;
  }
  theDat(s, m, t) {
    const dat = Object.entries(DAT_MO)
      .map(([k, d]) => {
        const co = coKhu(s, k),
          du = m >= d.cap;
        return coGhim(
          s,
          `<button class="row dt ${co ? 'du' : du ? '' : 'khoa'}" data-di="dat:${k}">${this.hinh(HINH[k])}<span><b>${d.vi}</b><small>${co ? d.moi : du ? d.moi : `Mở được từ cấp ${d.cap}`}</small></span><em>${co ? 'Đã mở' : du ? `${so(d.xu)}` : `Cấp ${d.cap}`}</em></button>`,
          co ? '' : `dat:${k}`,
          d.vi,
        );
      })
      .join('');
    const lon = Object.entries(LON)
      .map(([k, d]) => {
        const b = bacLon(s, k),
          du = m >= d.cap,
          xay = t?.k === k;
        return coGhim(
          s,
          `<button class="row dt ${b === 3 ? 'du' : du ? '' : 'khoa'}" data-di="lon:${k}">${this.hinh(k)}<span><b>${d.vi}</b><small>${xay ? `Đang ${b < 3 ? 'xây ' : ''}${thuong(tenChang(s, k))}, còn ${this.con()}` : tuBo(s, k) ? `Đã tu bổ ${tuBo(s, k)} lần` : b ? d.y[b - 1] : du ? d.y[0] : `Gọi được thợ từ cấp ${d.cap}`}</small><i class="bac">${[0, 1, 2].map((i) => `<i class="${i < b ? 'on' : i === b && xay ? 'dang' : ''}"></i>`).join('')}</i></span><em>${b === 3 ? 'Tu bổ' : du ? 'Xem' : `Cấp ${d.cap}`}</em></button>`,
          `lon:${k}`,
          d.vi,
        );
      })
      .join('');
    const tay = Object.entries(RECIPES)
      .filter(([k]) => coMon(s, k))
      .map(([k, r]) => {
        const b = tayNghe(s, k),
          sau = TAY[b],
          no = r.o ?? 'oven';
        return `<button class="row dt ${b === 3 ? 'du' : ''}" data-di="lo:${no}">${this.hinh(k)}<span><b>${r.vi}</b><small>${sau ? `Đã làm ${s.dem?.[k] ?? 0}/${sau} mẻ lên bậc ${b + 1}` : 'Đã đạt bậc 3 (nhanh hơn 36%)'}</small><i class="bac">${TAY.map((_, i) => `<i class="${i < b ? 'on' : ''}"></i>`).join('')}</i></span><em>${b === 3 ? 'Bậc 3' : `Bậc ${b}`}</em></button>`;
      })
      .join('');
    return `${this.hangUom()}${chang(s) ? '' : this.hangCuoi()}<h3 class="tieu">Mở đất</h3><p class="phu">Mỗi khu cho trại thêm ${LUONG_KHU} luống, chỗ bày đồ và việc mới để làm.</p>${dat}
      ${t ? `<h3 class="tieu">Thợ xây</h3><button class="row dt ${moAn(s) ? 'du' : ''}" data-di="lon:${t.k}">${this.hinh('banh')}<span><b>Đang làm ở ${thuong(LON[t.k].vi)}</b><small>Còn ${this.con()}${moAn(s) ? ' · Đủ bánh mời thợ ăn trưa' : ''}</small></span><em>${moAn(s) ? 'Mời ăn' : 'Xem'}</em></button>` : ''}
      <h3 class="tieu">Món lớn</h3><p class="phu">Góp hàng dần dần, đủ thì gọi thợ. Mỗi lúc chỉ xây được một món.</p>${lon}
      <h3 class="tieu">Tay nghề</h3><p class="phu">Làm đủ 5, 20 và 60 mẻ thì lên bậc, mỗi bậc nhanh hơn 12%.</p><div class="row dt ${bacLiem(s) >= LIEM.length ? 'du' : ''}">${this.hinh('lua')}<span><b>Liềm sắc</b><small>${bacLiem(s) >= LIEM.length ? 'Đường quét rộng nhất rồi' : `Đã gặt ${so(soTay(s, 'gat'))}/${so(LIEM[bacLiem(s)])} luống, tới mốc thì mỗi đường quét rộng hơn`}</small><i class="bac">${LIEM.map((_, i) => `<i class="${i < bacLiem(s) ? 'on' : ''}"></i>`).join('')}</i></span><em>Bậc ${bacLiem(s)}</em></div>${tay}`;
  }
  moCuoi() {
    this.g.sheet.close();
    this.g.moCuoi?.();
  }
  /** Mấy con vật lạ đã về trại ở. */
  hangThu() {
    const s = this.S,
      mo = thuMo(s),
      n = soThu(s),
      doi = THU.filter((c) => duAn(s, c.id)).length,
      a = THU.find((c) => s.sv?.con?.[c.id]) ?? THU[0];
    return `<h3 class="tieu">Sinh vật huyền bí</h3><button class="row dt thuHang ${mo ? '' : 'khoa'}" ${mo ? 'data-di="sinhvat:"' : 'disabled'}><img class="${n ? '' : 'bongDen'}" src="assets/thula/${a.id}-dung.webp" alt=""><span><b>Đã gặp ${n} trên ${THU.length} con vật lạ</b><small>${!mo ? 'Mở khi xong chương ba' : doi ? `${doi} con đang đói, kho đủ món cho chúng` : n ? 'Con nào cũng no, hoặc đang chờ món nó thích' : 'Nghe đâu có con gì kêu rừ rừ trên gác'}</small></span><em>${mo ? 'Xem' : 'Chờ'}</em></button>`;
  }
  sinhvat() {
    void this.g.moThu?.();
  }
  /** Ba dòng của làng: món quán nhờ tuần này, xưởng, thùng quà. Mỗi dòng một câu, chỉ hiện khi truyện đã mở. */
  quanDu() {
    const s = this.S,
      m = bepMo(s) ? monQuan(s) : null;
    return !!m && !quanXong(s) && coBep(s, m) >= SUAT;
  }
  hangQuan() {
    const s = this.S;
    if (!bepMo(s)) return '';
    const m = monQuan(s),
      xong = quanXong(s),
      du = this.quanDu(),
      cau = !m
        ? 'Trong sổ còn trang nhòe đang đợi nấu thử'
        : xong
          ? 'Món tuần này đã gửi quán rồi'
          : du
            ? `Đủ ${SUAT} ${tenBep(m)}, gửi quán được rồi`
            : `Quán nhờ ${SUAT} ${tenBep(m)}, đang có ${coBep(s, m)}`;
    return `<button class="row dt ${du ? 'du' : ''}" data-di="bep:${m && !xong ? 'quan' : 'mon'}">${this.g.bep(m ?? 'banhmut')}<span><b>Chạn bếp</b><small>${cau}</small></span><em>${du ? 'Gửi' : 'Mở'}</em></button>`;
  }
  bep(k) {
    void this.g.moBep(k);
  }
  hangXuong() {
    const s = this.S;
    if (!xuongMo(s)) return '';
    const n = xuongCon(s);
    return `<button class="row dt" data-di="xuong:">${this.hinh('x-gx_den')}<span><b>Xưởng đồ giỡn</b><small>${n ? `Hôm nay còn đóng được ${n} trên ${XUONG_NGAY} món` : 'Hôm nay đóng đủ rồi, mai xưởng mở lại'}</small></span><em>Mở</em></button>`;
  }
  xuong() {
    void this.g.moXuong();
  }
  hangTau() {
    const s = this.S;
    if (!tauMo(s)) return '';
    const co = thungCho(s);
    return `<button class="row dt ${co ? 'du' : ''}" data-di="tau:">${this.hinh('percy')}<span><b>Nhà ga Hogsmeade</b><small>${co ? 'Tàu vừa để lại một thùng quà ghi tên trại' : 'Thùng quà tuần này đã mở, tuần sau tàu lại tới'}</small></span><em>${co ? 'Nhận' : 'Xem'}</em></button>`;
  }
  tau() {
    void this.g.moTau();
  }
  hangNam() {
    const s = this.S;
    if (!hogMo(s) || !bepMo(s)) return '';
    return `<h3 class="tieu">Sổ năm</h3><button class="row dt" data-di="nam5:">${this.hinh('hog-lang')}<span><b>${buoc5(s)} trên ${CHANG5.length} chặng của làng</b><small>${dsBiet(s).length} công thức${xuongMo(s) ? `, ${DS_XUONG.filter((k) => daDong(s, k)).length} kiểu đồ giỡn` : ''}</small></span><em>Xem</em></button>`;
  }
  nam5() {
    void this.g.moNam();
  }
  tin() {
    this.g.moTin?.();
  }
  don() {
    this.g.moDon?.();
  }
  can() {
    this.g.moCan?.();
  }
  /** Hai bộ sưu tầm của khu đất cuối, chỉ hiện khi đã mở đất. */
  hangDat() {
    const s = this.S,
      a = daBoi(s).length,
      b = daHat(s),
      ke = (n, l) => {
        const m = MOC_DAT.find((q) => q > n);
        return m ? `đủ ${m} thì có màu sơn ${mauDat(l, m)}` : 'đã đủ bộ';
      },
      r = [];
    if (coKhu(s, 'sau'))
      r.push(
        `<button class="row dt ${a >= PHU_SA.length ? 'du' : ''}" data-di="phusa:">${this.hinh('arthur')}<span><b>Đồ suối để lại, ${a} trên ${PHU_SA.length}</b><small>${conBoi(s) ? 'Sáng nay bờ suối có món chưa bới' : 'Mai suối lại mang tới món khác'}, ${ke(a, 'p')}</small></span><em>Xem</em></button>`,
      );
    if (coKhu(s, 'rung'))
      r.push(
        `<button class="row dt ${b >= BAI_NAM.length ? 'du' : ''}" data-di="nam:">${this.hinh('luna')}<span><b>Vòng nấm hát, ${b} trên ${BAI_NAM.length} bài</b><small>${conHat(s) ? 'Tối nay còn một bài' : 'Mai nấm dạy bài khác'}, ${ke(b, 'n')}</small></span><em>Xem</em></button>`,
      );
    const [c, d] = demNhuom(s);
    return (
      (r.length ? `<h3 class="tieu">Bờ suối và bìa rừng</h3>${r.join('')}` : '') +
      (c ? `<p class="phu">Đã tự nhuộm ${c} trên ${d} màu sơn nhà.</p>` : '')
    );
  }
  phusa() {
    const s = this.S,
      co = new Set(daBoi(s));
    this.g.open(
      `<div class="dauLon">${this.hinh('arthur')}<h2>Đồ suối để lại</h2></div><p>Mỗi sáng nước rút, bãi phù sa bên kia suối lại lộ ra một món. Đã tìm được ${co.size} trên ${PHU_SA.length}.</p>${PHU_SA.map(([id, ten, ai, loi]) => (co.has(id) ? `<div class="row dt du">${this.hinh(ai)}<span><b>${ten}</b><small>${loi}</small></span></div>` : '<div class="row dt khoa"><span><b>Còn nằm dưới bùn</b></span></div>')).join('')}<button class="plain" data-di="mo:">Về sổ trại</button>`,
      (x) => this.bam(x),
    );
  }
  nam() {
    const s = this.S,
      n = daHat(s);
    this.g.open(
      `<div class="dauLon">${this.hinh('luna')}<h2>Vòng nấm hát</h2></div><p>Trời tối, năm cây nấm bên bìa rừng hát một bài. Chạm lại đúng thứ tự thì thuộc bài đó. Đã thuộc ${n} trên ${BAI_NAM.length}.</p><ol class="chang">${BAI_NAM.map((t, i) => `<li class="${i < n ? 'xong' : ''}"><i>${i < n ? '✓' : i + 1}</i><span><b>${i <= n ? t : 'Chưa nghe'}</b></span></li>`).join('')}</ol><button class="plain" data-di="mo:">Về sổ trại</button>`,
      (x) => this.bam(x),
    );
  }
  sao() {
    this.g.moTro?.();
  }
  lo(k) {
    this.g.moLo?.(k);
  }
  chom() {
    this.g.ngamSao?.();
  }
  con() {
    const s = this.S;
    if (!s.tho) return '';
    const ms = Math.max(0, s.tho.den - gioTrai(s, this.g.gio()));
    return s.that ? doDai(ms / 1000) : `${Math.max(1, Math.round((ms / 86_400_000) * 60))} giây chơi`;
  }
  quaChu(q) {
    return (
      [
        ...(q.mau ? [`${LOAI_MAU[q.mau[0]]} ${thuong(tenAo(...q.mau))}`] : []),
        ...Object.entries(q)
          .filter(([k]) => k !== 'mon' && k !== 'mua' && k !== 'mau')
          .map(([k, n]) => `${n} ${GOODS[k]}`),
        ...Object.entries(q.mon ?? {}).map(([k, n]) => `${n} ${thuong(ITEMS[k].vi)}`),
      ].join(' và ') || 'quà'
    );
  }

  /** Ba việc của hôm nay. Chạm vào việc nào thì tới thẳng chỗ làm việc đó. */
  hangNay() {
    const s = this.S,
      h = homNay(s);
    if (!h) return '';
    const n = soXong(s),
      chon = coQuaNgay(s),
      hinh = (k) =>
        k === ''
          ? '<svg viewBox="0 0 24 24" class="muaNho" aria-hidden="true"><path d="M12 3c3 4.500 6 7.800 6 11.500A6 6 0 0 1 6 14.500C6 10.800 9 7.500 12 3Z"/></svg>'
          : k.startsWith('mat-')
            ? `<img src="assets/${k}.webp" alt="">`
            : this.hinh(k);
    return `<section class="homNay"><header><b>${s.that ? 'Hôm nay' : 'Việc mùa này'}</b><small>${n >= h.L.length ? (h.nhan ? `Đủ ba việc rồi, đã nhận quà ${chuKyHom(s)}` : 'Đủ ba việc rồi, chọn một món quà nhé') : `Xong ${n} trên ${h.L.length}, đủ cả ba thì được chọn quà`}</small></header>${h.L.filter(
      (k) => VIEC[k],
    )
      .map((k) => {
        const v = VIEC[k],
          x = xongViec(s, k);
        return `<button data-viec="${k}" class="${x ? 'xong' : ''}">${hinh(v.hinh(s))}<span><b>${v.ten(s)}</b><small>${v.nho(s)}</small></span><i>${x ? '✓' : ''}</i></button>`;
      })
      .join('')}${chon ? '<button class="go wide chonNgay" data-di="chonQua:">Chọn quà</button>' : ''}</section>`;
  }
  hangUom() {
    const s = this.S;
    if (s.bag.phan < 8) return '';
    const c = conUom(s);
    return `<div class="row uom">${this.hinh('bon')}<span><b>Bác Molly ươm hoa: 4 phân đổi 1 bồn hoa</b><small>${c ? `Đang có ${s.bag.phan} phân bò, hôm nay còn đổi ${c}/${UOM_NGAY} lần` : 'Hôm nay đã đổi đủ 3 lần, mai ươm tiếp'}</small></span><button class="go" data-uom ${c ? '' : 'disabled'}>${c ? 'Đổi' : 'Hết lượt'}</button></div>`;
  }
  chonQua() {
    const s = this.S,
      L = quaNgay(s);
    if (!coQuaNgay(s) || !L.length) return this.mo();
    this.g.open(
      `<h2>Chọn quà ${chuKyHom(s)}</h2><p>Đủ ba việc rồi. Chọn một món mang về trại:</p><div class="baQua">${L.map((q, i) => `<button class="theQua" data-qua="${i}"><span class="anhQua">${this.hinh(q.hinh)}<i>+${q.giong ? 1 : (q.n ?? q.phan)}</i></span><span class="chuQua"><b>${q.ten}</b><small>${q.nho}</small></span><em class="chonNut">Chọn</em></button>`).join('')}</div><button class="plain" data-di="mo:">Xem sổ trại</button>`,
      (b) =>
        this.bam(b, () => {
          b.querySelectorAll('[data-qua]').forEach((x) => {
            const q = L[+x.dataset.qua];
            if (q?.giong) {
              const img = x.querySelector('img');
              if (img)
                hinhGiong(q.giong, img.src)
                  .then((u) => {
                    img.src = u;
                  })
                  .catch(() => 0);
            }
            x.onclick = () => {
              const r = chonQuaNgay(s, +x.dataset.qua);
              if (!r) return this.g.snd.no();
              this.g.snd.win();
              this.g.luu();
              this.g.sheet.close();
              this.g.daChonQua?.(r);
            };
          });
        }),
    );
  }
  /** Sổ giống lạ: đang có mấy giống, phấn nào gần đủ nhất. */
  hangGiong() {
    const s = this.S;
    if (!coLai(s)) return '';
    const n = s.lai?.co?.length ?? 0,
      g = Object.entries(s.lai?.phan ?? {})
        .filter(([id]) => GIONG[id])
        .sort((a, b) => b[1] / GIONG[b[0]][4] - a[1] / GIONG[a[0]][4])[0];
    return `<h3 class="tieu">Sổ giống lạ</h3><button class="row dt" data-di="giong:">${this.hinh('bi')}<span><b>Có ${n} trên ${SO_GIONG} giống</b><small>${g ? (g[1] >= GIONG[g[0]][4] ? `Đủ phấn rồi, gieo ${thuong(CROPS[GIONG[g[0]][0]].vi)} là ra giống lạ` : `${CROPS[GIONG[g[0]][0]].vi} lai ${thuong(CROPS[GIONG[g[0]][1]].vi)}: ${g[1]} trên ${GIONG[g[0]][4]} lần gặt`) : 'Trồng hai giống khác nhau sát bên nhau rồi tưới đều'}</small></span><em>Mở</em></button>`;
  }
  giong() {
    this.g.giong();
  }
  than() {
    this.g.moThan();
  }
  /**
   * Việc đang chờ ngoài trại mà bong bóng chưa có chỗ hiện (mỗi lúc chỉ ba cái). Thứ đã có hàng riêng trong thẻ này thì
   * thôi.
   */
  hangCho() {
    this.cho = (this.g.pinCho?.() ?? []).filter(([n]) => !/^(Thư|Kim|Làng|Đơn chờ|Hội|Xe hàng|Trò)/.test(n));
    return this.cho.length
      ? `<h3 class="tieu">Đang chờ ngoài trại</h3><div class="choNgoai">${this.cho.map(([n, , , h], i) => `<button data-di="ngoai:${i}">${h}<span>${n}</span></button>`).join('')}</div>`
      : '';
  }
  ngoai(i) {
    const p = this.cho?.[+i];
    this.g.sheet.close();
    p?.[4]();
  }
  /** Album ảnh: đã có bao nhiêu thứ, hôm nay bác Arthur nhờ chụp gì. */
  hangAnh() {
    const s = this.S;
    if (!anhDuoc(s)) return '';
    const n = anhNho(s);
    return `<h3 class="tieu">Album ảnh</h3><button class="row dt" data-di="album:">${this.hinh('arthur')}<span><b>Đã chụp ${soAnh(s)} trên ${SO_ANH} thứ</b><small>${n.xong ? 'Hôm nay bác Arthur có ảnh rồi' : `Hôm nay bác nhờ chụp ${ANH[n.id][1]}`}</small></span><em>Mở</em></button>`;
  }
  album() {
    this.g.album();
  }
  /** Hàng "Kim thứ mười" ở đầu sổ: đang ở chặng nào, còn thiếu gì. */
  /** Chương năm đang mở: chặng nào, còn thiếu gì. Bấm vào là mở lời nhờ ở quán. */
  hangHog() {
    const s = this.S,
      c = chang5(s);
    if (!c) return '';
    if (!this.loi5 || (this.loi5.cu && !this.loi5[c.id])) {
      this.loi5 = {};
      void import('./hogbang.js')
        .then((m) => m.taiLoi(s))
        .then(({ LOI5 }) => {
          this.loi5 = LOI5;
          const e = document.querySelector('#sheet [data-ten5]'),
            l = LOI5[e?.dataset.ten5];
          if (l) e.textContent = `${l.ten}, chặng`;
          if (!LOI5[c.id]) this.loi5 = null;
        })
        .catch(() => {
          this.loi5 = null;
        });
    }
    /* chữ của truyện chỉ tải khi cần, không nằm trong phần mở trại */
    const v = viec5(s),
      t = thuCan5(s),
      ngay = conNgay5(s),
      can = [
        ...(v && !v.du ? [v.k === 'xep' ? `xếp ${v.n - v.co} lá thư` : thuong(this.g.tenTay(v.k))] : []),
        ...(t && !t.du ? [`trả lời ${t.n - t.co} lá thư`] : []),
        ...Object.entries(thieu5(s)).map(([g, n]) => `${n} ${GOODS[g] ?? tenBep(g)}`),
      ],
      L = CHANG5.filter((q) => q.ch === c.ch);
    const phan = Object.entries(c.need).reduce(
      (a, [g, n]) => [a[0] + daGop5(s, g) / n, a[1] + 1],
      [(v ? v.co / v.n : 0) + (t ? t.co / t.n : 0), (v ? 1 : 0) + (t ? 1 : 0)],
    );
    return `<button class="row dt cuoi" data-di="hog:">${this.hinh('hog-lang')}<span><b>Làng Hogsmeade: ${TEN_CHUONG[c.ch]}</b><small><span data-ten5="${c.id}">${this.loi5?.[c.id] ? `${this.loi5[c.id].ten}, chặng` : 'Chặng'}</span> ${L.indexOf(c) + 1} trên ${L.length}. ${xongDuoc5(s) ? 'Xong được rồi' : du5(s) ? `Đủ cả rồi, còn ${ngay} ngày nữa tới hẹn` : `Còn thiếu ${can.slice(0, 2).join(' và ')}${can.length > 2 ? '…' : ''}`}</small><i class="vach" style="--k:${((phan[0] / phan[1]) * 100).toFixed(0)}%"></i></span><em>${xongDuoc5(s) ? 'Xem ngay' : 'Xem'}</em></button>`;
  }
  hog() {
    this.g.moHog();
  }
  hangCuoi() {
    const s = this.S,
      c = chang(s),
      b = buocCuoi(s);
    if (!s.cuoi) return '';
    const ngay = conNgay(s),
      cap = choCap(s),
      du = duCuoi(s),
      v = viecCuoi(s),
      can = [
        ...(v && !v.du ? [`${this.g.tenTay(v.k).toLowerCase()} ${v.n - v.co} lần`] : []),
        ...Object.keys(thieuCuoi(s)).map((g) => GOODS[g]),
      ];
    return `<h3 class="tieu">Kim thứ mười</h3><button class="row dt cuoi" data-di="cuoi:">${this.hinh(c?.who ?? 'fleur')}<span><b>${c ? c.ten : 'Đủ mười một kim'}</b><small>${!c ? CUOI.at(-1).tin : du ? (cap ? `Đủ hàng rồi, tin kế tới khi trại lên cấp ${cap}` : ngay ? `Đủ hàng rồi, còn ${ngay} ngày nữa tới hẹn` : 'Xong rồi, vào xem nhé') : `Chặng ${b + 1} trên ${CUOI.length}, đang cần ${can.join(' và ')}`}</small><i class="vach" style="--k:${(b / CUOI.length) * 100}%"></i></span><em>${xongDuoc(s) ? 'Xem ngay' : 'Xem'}</em></button>`;
  }
  /** Chương bốn: lời nhờ của chặng đang làm, thùng góp hàng, các chặng đã qua. */
  cuoi() {
    const s = this.S,
      c = chang(s),
      b = buocCuoi(s);
    this.g.chuan('cuoi');
    const qua = CUOI.slice(0, b)
      .map((q) => `<li class="xong"><i>✓</i><span><b>${q.ten}</b><small>${q.tin}</small></span></li>`)
      .reverse()
      .join('');
    if (!c)
      return this.g.open(
        `<div class="dauLon">${this.hinh('dongho10')}<h2>Kim thứ mười</h2></div><p>Đồng hồ nhà Weasley giờ có mười một kim. Kim khắc tên bạn trỏ Ở nhà.</p><ol class="chang">${qua}</ol><button class="plain" data-di="mo:">Về sổ trại</button>`,
        (x) => this.bam(x),
      );
    const ngay = conNgay(s),
      cap = choCap(s),
      th = thieuCuoi(s),
      het = duCuoi(s),
      v = viecCuoi(s),
      tay = v
        ? `<div class="row gop ${v.du ? 'du' : ''}">${this.g.hinhTay(v.k)}<span><b>${v.co}/${v.n} ${this.g.tenTay(v.k)}</b><i class="vach" style="--k:${((v.co / v.n) * 100).toFixed(0)}%"></i></span>${v.du ? '<em>Đủ</em>' : `<button class="go" data-tay="${v.k}">Làm luôn</button>`}</div>`
        : '',
      hang = Object.entries(c.need)
        .map(([g, n]) => {
          const co = daGopCuoi(s, g),
            giu = s.order.need?.[g] ?? 0,
            gop = Math.min(n - co, Math.max(0, s.bag[g] - giu));
          return `<div class="row gop ${co >= n ? 'du' : ''}">${this.hinh(g)}<span><b>${co}/${n} ${GOODS[g]}</b><i class="vach" style="--k:${((co / n) * 100).toFixed(0)}%"></i>${co < n && giu && s.bag[g] ? `<small>Chừa ${Math.min(giu, s.bag[g])} cho việc của ${this.g.ten(s.order.who)}</small>` : ''}</span>${co >= n ? '<em>Đủ</em>' : `<button class="go" data-gop="${g}" ${gop ? '' : 'disabled'}>${gop ? `Góp ${gop}` : 'Chưa có'}</button>`}</div>`;
        })
        .join('');
    this.g.open(
      `<div class="speaker">${this.hinh(c.who)}<div><h2>${c.ten}</h2><p>${c.say}</p></div></div>${tay}${hang}${c.qua ? `<div class="row">${this.hinh(c.qua)}<span><b>${ITEMS[c.qua].vi}</b><small>Xong chặng này thì bày được trong sân trại</small></span></div>` : ''}
      <button class="go wide" data-xem ${xongDuoc(s) ? '' : 'disabled'}>${!het ? (Object.keys(th).length ? 'Góp đủ hàng rồi mình đi tiếp' : 'Còn một việc nữa thôi') : cap ? `Đủ hàng rồi, chờ trại lên cấp ${cap}` : ngay ? `Đủ hàng rồi, còn ${ngay} ngày nữa tới hẹn` : 'Xem chuyện gì xảy ra'}</button>${nutGhim(s, 'cuoi:', c.ten, { to: true })}${qua ? `<h3 class="tieu">Chuyện đã qua</h3><ol class="chang">${qua}</ol>` : ''}<button class="plain" data-di="mo:">Về sổ trại</button>`,
      (x) =>
        this.bam(x, () => {
          x.querySelectorAll('[data-gop]').forEach((n) => {
            n.onclick = () => {
              const g = n.dataset.gop;
              if (!gopCuoi(s, g, s.order.need?.[g] ?? 0)) return this.g.snd.no();
              this.g.snd.go();
              this.g.snd.pop();
              this.g.luu();
              this.lai(() => this.cuoi());
            };
          });
          const lt = x.querySelector('[data-tay]');
          if (lt) lt.onclick = () => this.g.lamTay(lt.dataset.tay);
          x.querySelector('[data-xem]').onclick = () => {
            this.g.sheet.close();
            this.g.xongCuoi();
          };
        }),
    );
  }

  /** Đơn lớn cả nhóm cùng góp: một dòng ở thẻ Hôm nay, bấm vào thì mở thẻ Nhóm làng của lò sưởi. */
  hangNhom() {
    const n = this.g.nhom?.();
    if (!n) return '';
    const [ten, loi, nut, k] = n.dong();
    return `<button class="row dt cuoi" data-di="nhom:">${this.hinh('lofloo')}<span><b>${ten}</b><small>${loi}</small>${k === undefined ? '' : `<i class="vach" style="--k:${(k * 100).toFixed(0)}%"></i>`}</span><em>${nut}</em></button>`;
  }
  nhom() {
    this.g.moNhom();
  }
  /** Lò sưởi còn trong khay Xây: nhắc ở thẻ Hôm nay cho tới khi bày ra sân. */
  hangFloo() {
    return this.g.flooKhay?.()
      ? `<button class="row dt cuoi" data-di="floo:">${this.hinh('lofloo')}<span><b>Lò sưởi Floo</b><small>Đang nằm trong khay Xây. Đặt ra sân là sang được trại bạn bè</small></span><em>Đặt</em></button>`
      : '';
  }
  floo() {
    this.g.datFloo();
  }
  /** Đơn của làng: một dòng ở thẻ Hôm nay. */
  hangLang() {
    const s = this.S,
      c = donLang(s),
      n = soLang(s);
    if (!s.lang) return '';
    const th = Object.keys(thieuLang(s)),
      tong = c ? Object.values(c.need).reduce((a, b) => a + b, 0) : 1,
      co = c ? Object.keys(c.need).reduce((a, g) => a + daGopLang(s, g), 0) : 1;
    return `<button class="row dt cuoi" data-di="lang:">${this.hinh(c?.who ?? 'cu')}<span><b>${c ? c.ten : 'Đơn của làng'}</b><small>${!c ? `Đã giúp làng ${n} lần, đầu tuần sau có việc mới` : th.length ? `Làng nhờ, còn thiếu ${th.map((g) => GOODS[g]).join(', ')}` : 'Đủ hàng rồi, chở sang làng thôi'}</small><i class="vach" style="--k:${((co / tong) * 100).toFixed(0)}%"></i></span><em>${duLang(s) ? 'Giao' : 'Xem'}</em></button>`;
  }
  /** Bảng đơn của làng: lời nhờ, các hàng cần góp, quà, và những lần đã giúp. */
  lang() {
    const s = this.S,
      c = donLang(s),
      n = soLang(s),
      moc = MOC_LANG.find((q) => q > n),
      qua = Array.from({ length: Math.min(n, LANG.length) }, (_, i) => LANG[(n - 1 - i) % LANG.length])
        .map((q) => `<li class="xong"><i>✓</i><span><b>${q.ten}</b><small>${q.tin}</small></span></li>`)
        .join('');
    const cu = `${qua ? `<h3 class="tieu">Đã giúp làng ${n} lần</h3><ol class="chang">${qua}</ol>` : ''}<button class="plain" data-di="mo:">Về sổ trại</button>`;
    if (s.lang) s.lang.xem = n;
    this.g.luu();
    if (!c)
      return this.g.open(
        `<div class="dauLon">${this.hinh('cu')}<h2>Làng Ottery</h2></div><p>Tuần này làng yên ổn rồi. Đầu tuần sau cú mang lời nhờ mới tới.</p>${cu}`,
        (x) => this.bam(x),
      );
    const hang = Object.entries(c.need)
      .map(([g, q]) => {
        const co = daGopLang(s, g),
          giu = s.order.need?.[g] ?? 0,
          gop = Math.min(q - co, Math.max(0, s.bag[g] - giu));
        return `<div class="row gop ${co >= q ? 'du' : ''}">${this.hinh(g)}<span><b>${co}/${q} ${GOODS[g]}</b><i class="vach" style="--k:${((co / q) * 100).toFixed(0)}%"></i>${co < q && giu && s.bag[g] ? `<small>Chừa ${Math.min(giu, s.bag[g])} cho việc của ${this.g.ten(s.order.who)}</small>` : ''}</span>${co >= q ? '<em>Đủ</em>' : `<button class="go" data-gop="${g}" ${gop ? '' : 'disabled'}>${gop ? `Góp ${gop}` : 'Chưa có'}</button>`}</div>`;
      })
      .join('');
    this.g.open(
      `<div class="speaker">${this.hinh(c.who)}<div><h2>${c.ten}</h2><p>${c.say}</p></div></div><p class="phu">Góp dần trong tuần cũng được, để sang tuần cũng không sao.</p>${hang}<div class="row">${this.hinh(c.tang[0])}<span><b>${c.tang[1]} ${thuong(ITEMS[c.tang[0]].vi)} và 1 phấn giống lạ</b><small>${moc ? `Giúp đủ ${moc} lần thì có màu sơn ${thuong(mauDat('l', moc))}` : 'Làng đã tặng đủ bốn màu sơn'}</small></span></div>
      <button class="go wide" data-giao ${duLang(s) ? '' : 'disabled'}>${duLang(s) ? 'Chở sang làng' : 'Góp đủ hàng rồi mình chở đi'}</button>${nutGhim(s, 'lang:', c.ten, { to: true })}${cu}`,
      (x) =>
        this.bam(x, () => {
          x.querySelectorAll('[data-gop]').forEach((b) => {
            b.onclick = () => {
              const g = b.dataset.gop;
              if (!gopLang(s, g, s.order.need?.[g] ?? 0)) return this.g.snd.no();
              this.g.snd.go();
              this.g.snd.pop();
              this.g.luu();
              this.lai(() => this.lang());
            };
          });
          x.querySelector('[data-giao]').onclick = () => {
            const r = giaoLang(s);
            if (!r) return this.g.snd.no();
            this.g.sheet.close();
            this.g.luu();
            this.g.xongLang(r);
          };
        }),
    );
  }
  /** Tiền công của món đắt, góp làm năm phần. */
  gopTien(k) {
    const s = this.S,
      n = soPhan(s, k),
      p = phanXu(s, k);
    if (!gopDuoc(s, k) && !daGopXu(s, k)) return '';
    return `<div class="row gop ${p ? '' : 'du'}">${this.hinh('xu')}<span><b>Tiền công: ${n}/${SO_PHAN} phần</b><i class="vach" style="--k:${(n / SO_PHAN) * 100}%"></i><small>${n ? (LOI_GOP[k]?.[n - 1] ?? '') : 'Góp phần nào thì chở về phần đó, khỏi chờ đủ một lần'}</small></span>${p ? `<button class="go" data-xu ${s.xu >= p ? '' : 'disabled'}>${so(p)}</button>` : '<em>Đủ</em>'}</div>`;
  }
  noiGop(b, k, ve) {
    const x = b.querySelector('[data-xu]');
    if (x)
      x.onclick = () =>
        this.g.hoiTra(
          `Góp một phần tiền công ${thuong((DAT_MO[k] ?? LON[k]).vi)}`,
          phanXu(this.S, k),
          () => {
            if (!gopXu(this.S, k)) return this.g.snd.no();
            this.g.snd.coin();
            this.g.snd.go();
            this.g.luu();
            this.lai(ve);
          },
          ve,
        );
  }

  /** Một khu đất: lời bác Arthur, thứ mới có, giá. */
  dat(k) {
    const s = this.S,
      d = DAT_MO[k],
      co = coKhu(s, k),
      du = capMo(s) >= d.cap,
      tien = s.xu >= conXu(s, k);
    this.g.xem(k);
    this.g.open(
      `<div class="speaker">${this.hinh('arthur')}<div><h2>${d.vi}</h2><p>${d.loi}</p></div></div><div class="row">${this.hinh(HINH[k])}<span><b>${d.moi}</b><small>Trại có thêm ${LUONG_KHU} luống, và ${k === 'ao' ? 'chừng 100' : k === 'doi' ? 'chừng 160' : 'chừng 70'} ô đất để bày đồ đạc</small></span></div>${co ? '' : this.gopTien(k)}
      ${co ? '<p>Khu này đã phát quang, cứ mở Xây mà bày.</p>' : `<button class="go wide" ${moDuoc(s, k) ? '' : 'disabled'}>${!du ? `Trại lên cấp ${d.cap} thì mở được` : tien ? (conXu(s, k) ? `Phát quang, hết ${so(conXu(s, k))} Sickle` : 'Phát quang thôi') : `Còn cần ${so(conXu(s, k))} Sickle, bạn có ${so(s.xu)}`}</button>`}${nutGhim(s, `dat:${k}`, d.vi, { to: true })}<button class="plain" data-di="mo:">Về sổ trại</button>`,
      (b) =>
        this.bam(b, () => {
          this.noiGop(b, k, () => this.dat(k));
          const n = b.querySelector('.go.wide');
          if (n)
            n.onclick = () =>
              this.g.hoiTra(
                `Mở đất ${thuong(d.vi)}`,
                conXu(s, k),
                () => {
                  if (!moDat(s, k)) return this.g.snd.no();
                  this.g.sheet.close();
                  this.g.luu();
                  this.g.phat(k);
                },
                () => this.dat(k),
              );
        }),
    );
  }

  /** Một món lớn: ba chặng, thùng góp hàng, gọi thợ, bữa trưa. */
  lon(k) {
    const s = this.S,
      d = LON[k],
      b = bacLon(s, k),
      c = changKe(s, k),
      t = s.tho,
      xay = t?.k === k,
      du = capMo(s) >= d.cap,
      th = thieu(s, k),
      het = !Object.keys(th).length;
    this.g.chuan(k);
    const chang = d.ten
      .map(
        (ten, i) =>
          `<li class="${i < b ? 'xong' : i === b ? 'nay' : ''}"><i>${i < b ? '✓' : i + 1}</i><span><b>${ten}</b><small>${d.y[i]}</small></span></li>`,
      )
      .join('');
    const thung =
      !c || xay || !du
        ? ''
        : `<h3 class="tieu">Hàng cho ${b < 3 ? `chặng ${b + 1}` : thuong(tenChang(s, k))}</h3><p class="phu">Góp bao nhiêu cũng được, hôm sau góp tiếp. Công thợ ${so(c.xu)} Sickle, xây ${c.ngay} ngày.</p>${this.gopTien(k)}${Object.entries(
            c.need,
          )
            .map(([g, n]) => {
              const co = daGop(s, k, g),
                giu = s.order.need?.[g] ?? 0,
                gop = Math.min(n - co, Math.max(0, s.bag[g] - giu));
              return `<div class="row gop ${co >= n ? 'du' : ''}">${this.hinh(g)}<span><b>${co}/${n} ${GOODS[g]}</b><i class="vach" style="--k:${((co / n) * 100).toFixed(0)}%"></i>${co < n && giu && s.bag[g] ? `<small>Chừa ${Math.min(giu, s.bag[g])} cho việc của ${this.g.ten(s.order.who)}</small>` : ''}</span>${co >= n ? '<em>Đủ</em>' : `<button class="go" data-gop="${g}" ${gop ? '' : 'disabled'}>${gop ? `Góp ${gop}` : 'Chưa có'}</button>`}</div>`;
            })
            .join('')}`;
    const tho = xay
      ? `<div class="row tho">${this.hinh('banh')}<span><b>Còn ${this.con()}</b><small>${moAn(s) ? 'Mời thợ ăn trưa thì xong sớm hơn 4 giờ' : t.an ? 'Hôm nay thợ ăn rồi, mai mời tiếp' : `Mời ăn trưa cần ${AN_TRUA.banh} ổ bánh mì`}</small></span><button class="go" data-an ${moAn(s) ? '' : 'disabled'}>Mời ăn</button></div>`
      : `<button class="go wide" data-tho ${xayDuoc(s, k) ? '' : 'disabled'}>${!du ? `Trại lên cấp ${d.cap} thì gọi được thợ` : t ? `Thợ đang bận ở ${thuong(LON[t.k].vi)}` : !het ? 'Góp đủ hàng rồi gọi thợ' : s.xu >= conXu(s, k) ? (conXu(s, k) ? `Gọi thợ, hết ${so(conXu(s, k))} Sickle` : 'Gọi thợ thôi') : `Còn cần ${so(conXu(s, k))} Sickle, bạn có ${so(s.xu)}`}</button>`;
    this.g.open(
      `<div class="dauLon">${this.hinh(k)}<h2>${d.vi}</h2></div>${b < 3 ? `<ol class="chang">${chang}</ol>` : `<p>Đã xây xong cả ba chặng: ${d.y.at(-1).toLowerCase()}. ${tuBo(s, k) ? `Trại đã tu bổ ${tuBo(s, k)} lần. ${khenTu(tuBo(s, k))}` : 'Từ giờ gọi thợ tu bổ được mãi, mỗi lần cả nhà treo thêm một dây cờ.'}</p>`}${thung}${tho}${nutGhim(s, `lon:${k}`, d.vi, { to: true })}<button class="plain" data-di="mo:">Về sổ trại</button>`,
      (x) =>
        this.bam(x, () => {
          x.querySelectorAll('[data-gop]').forEach((n) => {
            n.onclick = () => {
              const g = n.dataset.gop;
              if (!gopVao(s, k, g, s.order.need?.[g] ?? 0)) return this.g.snd.no();
              this.g.snd.go();
              this.g.snd.pop();
              this.g.luu();
              this.lai(() => this.lon(k));
            };
          });
          this.noiGop(x, k, () => this.lon(k));
          const an = x.querySelector('[data-an]');
          if (an)
            an.onclick = () => {
              if (!anTrua(s)) return;
              this.g.snd.win();
              this.g.luu();
              this.g.hint('Thợ ăn no, làm nhanh hẳn!', 3.5);
              this.lai(() => this.lon(k));
            };
          const go = x.querySelector('[data-tho]');
          if (go)
            go.onclick = () =>
              this.g.hoiTra(
                `Gọi thợ xây ${thuong(d.vi)}`,
                conXu(s, k),
                () => {
                  const r = goiTho(s, k, gioTrai(s, this.g.gio()));
                  if (r === 'chat') {
                    this.g.snd.no();
                    this.g.hint(
                      `Chưa đủ chỗ trống ${ITEMS[k].w} x ${ITEMS[k].d} ô để xây. Dời bớt đồ hoặc mở thêm đất nhé.`,
                      6,
                    );
                    this.g.sheet.close();
                    return;
                  }
                  if (!r) return;
                  this.g.luu();
                  this.g.sheet.close();
                  this.g.khoiCong(k);
                },
                () => this.lon(k),
              );
        }),
    );
  }
  /** Vẽ lại bảng tại chỗ, giữ nguyên chỗ đang cuộn. */
  lai(f) {
    const y = this.g.sheet.scrollTop;
    f();
    this.g.sheet.scrollTop = y;
  }

  /** Xe hàng Hẻm Xéo: ba món tuần này. */
  xe() {
    const s = this.S;
    if (!coXe(s)) return this.g.hint('Xe hàng ghé vào thứ Bảy và Chủ nhật.', 4);
    this.g.xem('xe');
    this.g.open(
      `<div class="dauLon">${this.hinh('xehang')}<h2>Xe hàng Hẻm Xéo</h2></div><p>Mỗi tuần ba món khác nhau, mỗi món một cái. Mua về nằm trong khay Xây.</p>${hangXe(
        tuanTrai(s),
      )
        .map((k) => {
          const het = daMua(s, k),
            du = s.xu >= XE[k],
            co = stock(s, k) + s.do.filter((o) => o.k === k).length;
          return `<div class="row gian">${this.hinh(k)}<span><b>${ITEMS[k].vi}</b><small>${ITEMS[k].giup ?? (co ? `Trại đang có ${co}` : 'Trại chưa có')}</small></span>${het || du ? '' : nutGhim(s, `mon:${k}`, ITEMS[k].vi)}<button class="go" data-mua="${k}" ${het || !du ? 'disabled' : ''}>${het ? 'Đã mua' : so(XE[k])}</button></div>`;
        })
        .join('')}<p class="phu">Bạn có ${so(s.xu)} Sickle.</p>`,
      (b) => {
        b.querySelectorAll('[data-mua]').forEach((n) => {
          n.onclick = () => {
            const k = n.dataset.mua;
            this.g.hoiTra(
              `Mua ${thuong(ITEMS[k].vi)}`,
              XE[k],
              () => {
                if (!muaXe(s, k)) return this.g.snd.no();
                this.g.snd.coin();
                this.g.snd.win();
                this.g.luu();
                this.g.hint(`${ITEMS[k].vi} nằm trong khay Xây rồi.`, 4);
                this.lai(() => this.xe());
              },
              () => this.xe(),
            );
          };
        });
      },
    );
  }

  hinhMo(m) {
    const d = Object.entries(DAT_MO).find(([, v]) => m.endsWith(v.vi)),
      l = Object.entries(LON).find(([, v]) => m.endsWith(v.vi)),
      n = NHA_MUA.find((k) => m.endsWith(thuong(ITEMS[k].vi)));
    return this.hinh(d ? HINH[d[0]] : l ? l[0] : (n ?? (m.includes('Xe hàng') ? 'xehang' : '')));
  }
  /** Thiệp lên cấp. r: kết quả của nhanCap. dau: lần đầu thấy sổ trại. */
  len(r, dau) {
    this.the = null;
    const mau = r.mau ?? [],
      kem = tenQua({ bag: r.bag, co: r.mon }),
      moDau =
        !dau &&
        !mau.length &&
        r.mo.some((m) => !m.startsWith('Mua được')) &&
        Object.keys(r.mon).length + Object.keys(r.bag).length <= 1;
    if (moDau) {
      this.g.open(
        `<div class="dauCap">${huyCap(r.toi, 1)}<div><h2>Trại lên cấp ${r.toi}!</h2><small>${hangTrai(r.toi)}</small></div></div><div class="quaCap moDau">${r.mo.map((m) => `<div class="moiTo">${this.hinhMo(m)}<b>${m}</b></div>`).join('')}</div>${kem ? `<p class="phu phanCuoi">Tặng kèm ${kem}</p>` : ''}<button class="go wide">Mở sổ trại</button>`,
        (b) => {
          b.querySelector('.go').onclick = () => this.mo();
        },
      );
      return;
    }
    const q = [
        ...Object.entries(r.mon).map(([k, n]) => [k, n, thuong(ITEMS[k].vi)]),
        ...Object.entries(r.bag).map(([k, n]) => [k, n, GOODS[k]]),
      ],
      oMau = mau
        .map(
          ([l, id]) =>
            `<div class="theMau"><i class="mau" style="--c:${MAU[l][id][1]}"></i><b>${tenAo(l, id)}</b><small>${LOAI_MAU[l]}</small></div>`,
        )
        .join('');
    this.g.open(
      `<div class="le">${huyCap(r.toi, 1, 'to')}<h2>${dau ? `Sổ trại, cấp ${r.toi}` : `Trại lên cấp ${r.toi}!`}</h2><p>${dau ? 'Bác Arthur đóng cho trại một cuốn sổ. Việc gì cháu làm cũng được ghi vào, càng nhiều thì trại càng lên cấp, càng có thêm đất và thêm thứ để xây.' : `${hangTrai(r.toi)}. Cả nhà ghi thêm một trang vào sổ trại.`}</p></div>
      <div class="quaCap">${oMau}${q.map(([k, n, t]) => `<div>${this.hinh(k)}<b>${n}</b><small>${t}</small></div>`).join('')}</div>${mau.length ? '<button class="sonNgay" data-son-thu>Sơn thử ngay</button>' : ''}${r.mo.map((m) => `<div class="row moi1"><span><b>${m}</b></span></div>`).join('')}
      <button class="go wide">${r.mo.length ? 'Mở sổ trại' : 'Cảm ơn bác'}</button>`,
      (b) => {
        const s = b.querySelector('[data-son-thu]');
        if (s)
          s.onclick = () => {
            this.g.snd.pop();
            this.g.sheet.close();
            this.g.sonNha?.(mau.at(-1));
          };
        b.querySelector('.go').onclick = () => {
          if (r.mo.length) this.mo();
          else this.g.sheet.close();
        };
      },
    );
  }
}
export { canCap, capTrai, moRong, coTran, CHUONG1 };
