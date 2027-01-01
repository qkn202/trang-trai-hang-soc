// Hội Tết trong trại: bảng Tết, nồi bánh, cây nêu, các việc tay và quà mốc. Luật ở tet.js, lời ở truyentet.js, hình
// trên sân ở tet3d.js.
// Tệp này chỉ được tải khi đang có hội (xem moTet trong main.js), nên ngày thường không nặng thêm gì.
import * as R from './rules.js';
import {
  BAO,
  BUI,
  CANH_NGAY,
  DE_NGAY,
  LOC,
  MOC,
  NHAN,
  TEN_NGAY,
  XONG_NGAY,
  bacNeu,
  buiNay,
  coAoTet,
  coDe,
  coMauTet,
  conBao,
  doiAoTet,
  dungNeu,
  duViecTet,
  gheNoi,
  goiBanh,
  goiDuoc,
  haiLoc,
  khachXong,
  luaDe,
  noiNay,
  quetBui,
  quetTam,
  tetNay,
  thieuBui,
  votBanh,
  xongDat,
  xongDuoc,
  xongViecTet,
} from './tet.js';
import { NAM, quaMoc } from './lichtet.js';
import { CHUYEN_NOI, LOI_BAO, LOI_DE, TRUYEN_TET } from './truyentet.js';
import { chotBanh, deBanh } from './tet.js';
import { hinhBanh, manGoi } from './goibanh.js';
import { sach } from './dauban.js';
import { coMat } from './canhtet.js';
import { Tet3D } from './tet3d.js';

const GAN = 1.8; // phóng gần khi chỉ cho người chơi một món nhỏ
export const VIEC = {
  ca: 'Thả cá chép',
  bui: 'Quét chỗ bụi',
  gat: 'Gặt luống',
  de: 'Xua dê',
  goi: 'Gói một mẻ bánh',
  noi: 'Vớt bánh chín',
  xong: 'Xông đất trại bạn',
  cau: 'Viết nét câu đối',
  loc: 'Hái phong bao',
  chup: 'Chụp ảnh',
  bay: 'Bày món ra sân',
};
const BAC = ['', 'đèn lồng', 'chuông gió', 'cá chép giấy', 'dây pháo'];
/** Hai nét câu đối: một nét lượn từ trên xuống, một nét ngang có vòng ở giữa. */
const NET = [
    Array.from({ length: 33 }, (_, i) => [0.5 + Math.sin((i / 32) * 6.2832) * 0.24, i / 32]),
    Array.from({ length: 41 }, (_, i) => {
      const t = i / 40;
      return [0.02 + t * 0.96 - Math.sin(t * 6.2832) * 0.26, 0.42 + Math.cos(t * 6.2832) * 0.2];
    }),
  ],
  LOI_NET = ['Nét thứ nhất: lượn từ trên xuống, mềm như dải lụa.', 'Nét thứ hai: kéo ngang, lượn một vòng ở giữa.'];
export const tenQua = (i, nam) => {
  const q = quaMoc(i, nam);
  return q.mau
    ? 'Hai màu sơn Tết'
    : q.ao
      ? 'Áo Tết cho cả nhà'
      : Object.entries(q.co)
          .map(([k, n]) => `${n > 1 ? `${n} ` : ''}${n > 1 ? R.tenNho(k) : R.ITEMS[k].vi}`)
          .join(', ');
};
const hinhQua = (i, nam) => {
  const q = quaMoc(i, nam);
  return q.mau ? 'mau' : q.ao ? 'ao' : `x-${Object.keys(q.co)[0]}`;
};
const SVG = {
  mau: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="18" cy="26" r="13" fill="#c0392b"/><circle cx="31" cy="21" r="13" fill="#f0b429" fill-opacity=".92"/></svg>',
  ao: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M17 7h14l10 7-5 9-4-2 3 20H13l3-20-4 2-5-9Z" fill="#c8281e" stroke="#7d1510" stroke-width="2" stroke-linejoin="round"/><path d="M19 7c1 5 9 5 10 0M24 11v29" stroke="#f2bc2e" stroke-width="2.400" fill="none"/></svg>',
};
const CHOI =
  '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M36 5 21 26" stroke="#8a5a34" stroke-width="4" stroke-linecap="round"/><path d="M17 23l9 6-3 13c-6 2-12-1-15-6Z" fill="#e2b04a" stroke="#7a4a22" stroke-width="2.400" stroke-linejoin="round"/><path d="M14 33l-3 5M19 35l-2 6" stroke="#7a4a22" stroke-width="2"/></svg>';
const phan = (p) => Math.floor(Math.min(1, p) * 100);

export class HoiTet {
  /** g: xem moTet trong main.js. */
  constructor(g) {
    this.g = g;
    this.d3 = new Tet3D(g.san, g.S());
    this.t = 0;
    this.cu = null;
    this.ban = false;
    this.h = null;
  }
  get S() {
    return this.g.S();
  }
  /** Đang gói tới đâu, cho bài thử. */
  get goiNay() {
    return manGoi.nay;
  }
  /** Món Tết nằm trong khay Xây chưa bày. */
  get khay() {
    return Object.keys(this.S.co).filter((k) => R.ITEMS[k]?.ky === 'tet' && this.S.co[k] > 0);
  }

  /* ---- mỗi khung hình ---- */
  update(dt, clock, night) {
    if ((this.t -= dt) <= 0) {
      this.t = 0.4;
      this.soat();
    }
    this.d3.update(dt, clock, night);
  }
  soat() {
    const { g, S: s } = this,
      h = (this.h = tetNay(s));
    if (!h) {
      if (this.co) {
        this.co = false;
        this.d3.het();
        g.nut(null);
      }
      if (s.tet?.het && !s.tet.chao && g.ranh()) {
        s.tet.chao = 1;
        g.luu();
        g.hint(
          s.tet.thua
            ? 'Hết Tết rồi. Bánh chưng còn thừa bày được một đĩa, nằm trong khay Xây.'
            : 'Hết Tết rồi. Hẹn cô Mai sang năm nhé.',
          6,
        );
      }
      return;
    }
    this.co = true;
    if (g.khach()) {
      if (!this.d3.an) this.d3.giau(true);
      return;
    }
    this.d3.an = false;
    if (!s.tet.neu && g.ranh()) this.dungNeu();
    this.d3.dat(s, h, noiNay(s, g.gio()), buiNay(s));
    const v = h.viec,
      du = duViecTet(s);
    g.nut({
      goi: du || conBao(s) > 0 || !!noiNay(s, g.gio())?.chin,
      qua: this.khay.length > 0,
      chu: h.con ? `Còn ${h.con + 1} ngày` : 'Hôm nay',
    });
    /* việc tay đủ lần thì cảnh tự diễn, giống đơn của truyện; việc phải mang hàng thì chờ người chơi giao */
    if (v?.tay && !v.need && !v.banh && du && g.ranh() && !this.ban) {
      if ((this.dem = (this.dem ?? 0) + 1) > 3) {
        this.dem = 0;
        void this.xong();
      }
    } else this.dem = 0;
    if (
      v?.tay &&
      this.cu?.b === h.b &&
      h.lam > this.cu.lam &&
      h.lam < v.tay[1] &&
      ['gat', 'bay', 'chup'].includes(v.tay[0])
    )
      g.hint(`${VIEC[v.tay[0]]}: ${h.lam}/${v.tay[1]}.`, 2.4);
    this.cu = { b: h.b, lam: h.lam };
  }
  dungNeu() {
    const { g, S: s } = this,
      o = dungNeu(s);
    s.tet.neu = 1;
    g.luu();
    if (!o) return;
    if (o === 'khay') {
      g.hint('Tết đến rồi! Cây nêu đang nằm trong khay Xây vì sân kín chỗ. Bấm nút Tết để xem thư.', 7);
      return;
    }
    g.bay();
    const [x, z] = R.center(R.ITEMS.neu, o);
    g.nhin(x, z);
    g.snd.big();
    g.no(x, 1.6, z, 70);
    g.hint('Có thư từ Ai Cập, và ai đó vừa dựng cây nêu trong sân. Chạm vào cây nêu nhé.', 7);
  }
  pins() {
    const { g, S: s, h } = this,
      co = !!h && !g.khach(),
      at = this.d3.neu ? [this.d3.neu[0], 4.6, this.d3.neu[1]] : g.choMolly(),
      v = h?.viec,
      du = co && duViecTet(s),
      moi = co && !!v && s.tet.xem !== h.b,
      chin = co && !!noiNay(s, g.gio())?.chin,
      ai = v ? this.say(h)[0] : 'molly';
    g.pin('Chuyện Tết', co && (du || moi), at, g.hinh(ai), () => {
      g.snd.start();
      this.mo();
    });
    g.pin('Hái phong bao', co && !(du || moi) && conBao(s) > 0, at, g.hinh('tet-bao'), () => {
      g.snd.start();
      this.neu();
    });
    {
      const c = co && this.d3.ca.find((m) => m.visible && !m.boi),
        m = co && this.d3.bui.find((q) => q.visible && !q.quet),
        d = co && this.d3.giuLa && !this.d3.de?.chay && this.d3.de,
        q = c ? this.d3.ca.indexOf(c) : 0,
        w = m ? this.d3.bui.indexOf(m) : 0;
      g.pin('Thả cá', !!c, c ? [c.position.x, 0.75, c.position.z] : [0, 0, 0], g.hinh('tet-ca'), () => {
        g.snd.start();
        this.tha(q);
      });
      g.pin('Quét bụi', !!m, m ? [m.o[0], 0.7, m.o[1]] : [0, 0, 0], CHOI, () => {
        g.snd.start();
        this.quet(w);
      });
      g.pin('Xua dê', !!d, d ? [d.x, 1.75, d.z] : [0, 0, 0], g.hinh('tet-de'), () => {
        g.snd.start();
        this.xua();
      });
    }
    g.pin('Lấy bánh chưng', chin, [this.d3.oNoi[0], 1.7, this.d3.oNoi[1]], g.hinh('x-banhchung'), () => {
      g.snd.start();
      this.vot();
    });
  }
  say(h) {
    const q = TRUYEN_TET[h.b];
    return h.viec.thay && q.thay ? q.thay : q.say;
  }

  /* ---- chạm trên sân ---- */
  bam(k, i) {
    if (k === 'tet-de') this.xua();
    else if (k === 'tet-noi') this.bangNoi();
    else if (k === 'tet-ca') this.tha(+i);
    else if (k === 'tet-bui') this.quet(+i);
    else this.neu();
  }
  neu() {
    const { S: s, g } = this;
    if (g.khach()) return;
    if (conBao(s) > 0 && !(this.h?.viec && s.tet.xem !== this.h.b)) this.hai();
    else this.mo();
  }
  hai() {
    const { S: s, g } = this;
    for (let i = 0; i < BAO; i++) {
      const r = haiLoc(s, i);
      if (!r) continue;
      const p = this.d3.hai(i)?.clone();
      g.snd.giay();
      g.snd.coin();
      const l = LOI_BAO[(s.tet.ngay * 3 + i) % LOI_BAO.length];
      g.luu();
      if (p) {
        g.no(p.x, p.y, p.z, 14);
        g.so([p.x, p.y + 0.3, p.z], `+${r.n}`, 'Lộc');
      }
      g.bao(`Trong phong bao viết: “${l}”`, 4.5);
      this.quaVe(r.qua);
      return true;
    }
    return false;
  }
  tha(i) {
    const { S: s, g } = this;
    if (tetNay(s)?.viec?.id !== 'ca' || !this.d3.tha(i)) return;
    R.dem(s, 'ca');
    g.luu();
    this.soLan(this.d3.oCa[i], 0.7);
  }
  quet(i) {
    const { S: s, g } = this,
      o = this.d3.bui[i]?.o;
    if (!o || !this.d3.quet(i)) return;
    quetBui(s, i);
    g.luu();
    this.soLan(o, 0.7);
  }
  soLan([x, z], y) {
    const h = tetNay(this.S),
      t = h?.viec?.tay;
    if (t) this.g.so([x, y, z], `${h.lam}/${t[1]}`, VIEC[t[0]]);
  }
  xua() {
    const { S: s, g } = this,
      d = this.d3.de;
    if (!d || d.chay) return;
    const viec = tetNay(s)?.viec?.id === 'de',
      r = luaDe(s);
    this.d3.xua();
    if (!r) return;
    g.luu();
    if (r.n) g.so([d.x, 1.3, d.z], `+${r.n}`, 'Lộc');
    if (r.nhat) g.no(d.x, 0.5, d.z, 26);
    const h = tetNay(s);
    g.bao(
      viec && h?.viec?.id === 'de' && h.lam < 3
        ? `Be be! Xua được ${h.lam}/3 lần. Nó sẽ quay lại chồng lá ngay thôi.`
        : r.nhat
          ? 'Nó nhả ra một phong bao đỏ, hơi ướt. Thêm 2 Lộc.'
          : LOI_DE[(s.tet.ngay + s.tet.de) % LOI_DE.length],
      4,
    );
    this.quaVe(r.qua);
  }

  /* ---- bảng Tết ---- */
  mo() {
    const { S: s, g } = this,
      h = tetNay(s);
    if (!h || g.khach()) return;
    const q = h.viec && TRUYEN_TET[h.b];
    if (q?.thu && s.tet.doc !== h.b + 1) {
      this.thu(h.b, () => {
        s.tet.doc = h.b + 1;
        this.bang();
      });
      return;
    }
    this.bang();
  }
  thu(i, xong) {
    const { g } = this,
      t = TRUYEN_TET[i].thu;
    g.snd.giay();
    g.open(
      `<div class="thuTet"><small>Thư của ${t.tu}</small><h2>${t.ten}</h2>${t.loi.map((l) => `<p>${l}</p>`).join('')}<b>${t.tu}</b></div><button class="go wide">Đọc xong</button>`,
      (b) => {
        b.querySelector('.go').onclick = xong;
      },
    );
  }
  bang() {
    const { S: s, g } = this,
      h = tetNay(s);
    if (!h) return;
    const T = s.tet,
      v = h.viec,
      du = duViecTet(s),
      noi = noiNay(s, g.gio());
    if (v && T.xem !== h.b) {
      T.xem = h.b;
      g.luu();
    }
    const [ai, loi] = v
      ? this.say(h)
      : [
          'molly',
          h.b >= TRUYEN_TET.length
            ? 'Đủ mười bốn việc rồi, Tết năm nay trọn vẹn lắm. Cháu cứ hái lộc, chơi với dê tới khi hạ nêu nhé.'
            : T.hom >= 3
              ? 'Hôm nay cháu làm ba việc rồi đấy. Ngồi nghỉ, uống trà với bác đã.'
              : `Việc Tết hôm nay xong cả rồi. ${h.n < 13 ? `Mai là ${TEN_NGAY[h.n + 1].replace(/^./, (c) => c.toLowerCase())}, lại có việc mới.` : ''}`,
        ];
    const hinh = (k, chu = '') => g.hinh(k, chu),
      hang = (img, ten, phu, nut = '') =>
        `<div class="row">${img}<span><b>${ten}</b><small>${phu}</small></span>${nut}</div>`,
      bam = (k, chu, cls = '') => `<button class="go ${cls}" data-tet="${k}">${chu}</button>`,
      truoc = h.moc ? MOC[h.moc - 1][0] : 0;
    g.open(
      `<div class="speaker">${hinh(ai, g.ten(ai))}<div><h2>Tết ${NAM[h.nam].ten}</h2><p>${h.ten}, ${h.con ? `còn ${h.con} ngày nữa là hạ nêu` : 'hôm nay hạ nêu'}</p></div></div>
      <ol class="ngayTet" aria-label="Đã xong ${h.b} trên 14 việc">${TEN_NGAY.map((t, i) => `<li class="${i < h.b ? 'xong' : ''} ${i === h.n ? 'nay' : ''} ${i > h.n ? 'sau' : ''}"><i>${i < 7 ? 23 + i : i - 6}</i></li>`).join('')}</ol>
      <div class="viecTet">${v ? `<h3>${v.ten}</h3>` : ''}<p>“${loi}”</p>${v ? `<div class="canTet">${v.need ? g.needRow({ need: v.need }) : ''}${v.tay ? `<span class="need ${h.lam >= v.tay[1] ? 'ok' : ''}">${VIEC[v.tay[0]]} ${h.lam}/${v.tay[1]}</span>` : ''}${v.banh ? `<span class="need ${T.banh >= v.banh ? 'ok' : ''}">${hinh('x-banhchung')}${Math.min(T.banh, v.banh)}/${v.banh} bánh chưng</span>` : ''}</div>${this.nutViec(v, du, h)}` : ''}${v && h.tre ? `<small class="bu">Bạn lỡ ${h.tre} việc. Mỗi ngày làm bù được hai việc, chuyện vẫn kể đủ.</small>` : ''}${v && TRUYEN_TET[h.b].thu ? '<button class="plain" data-tet="thu">Đọc lại thư</button>' : ''}</div>
      <div class="locTet"><b>${hinh('tet-bao')}${h.loc} Lộc</b><i class="vach" style="--k:${h.ke ? (((h.loc - truoc) / (h.ke[0] - truoc)) * 100).toFixed(0) : 100}%"></i><small>${h.ke ? `Thêm ${h.ke[0] - h.loc} Lộc nữa: ${tenQua(h.moc, h.nam)}` : 'Đủ tám món quà. Cây nêu nhà mình cao nhất làng!'}</small></div>
      ${hang(hinh('tet-bao'), 'Phong bao trên cây nêu', conBao(s) ? `Còn ${conBao(s)} cái, mỗi cái ${h.n === 10 ? 'hai' : 'một'} Lộc` : 'Hái hết rồi, sáng mai có thêm', conBao(s) ? bam('hai', 'Hái') : '')}
      ${h.b >= 5 ? hang(hinh('x-noibanh'), 'Nồi bánh chưng', noi ? (noi.chin ? 'Bánh chín rồi, vớt thôi!' : `Chín ${phan(noi.p)}%. ${noi.to ? 'Lửa đang to.' : 'Lửa nhỏ rồi, thêm củi đi.'}`) : `${T.banh ? `Có sẵn ${T.banh} cái. ` : ''}Mỗi mẻ ba cái, sôi tám tiếng`, bam('noi', noi?.chin ? 'Vớt' : noi ? 'Ghé nồi' : 'Gói')) : ''}
      ${coDe(s) ? hang(hinh('tet-de'), 'Con dê của cụ Aberforth', T.de < DE_NGAY ? `Xua ${T.de}/${DE_NGAY} lần, lần thứ ba nó nhả phong bao` : 'Hôm nay nó chịu ngoan rồi', bam('de', 'Tìm dê', 'nhat')) : ''}
      ${xongDuoc(s) && g.coBan() ? hang(hinh('x-lofloo'), 'Xông đất', T.xd.length < XONG_NGAY ? `Hôm nay ${T.xd.length}/${XONG_NGAY} trại, mỗi trại ${LOC.xong} Lộc` : 'Xông đủ ba trại rồi, mai đi tiếp', bam('xong', 'Đi', 'nhat')) : ''}
      ${xongDuoc(s) && T.khach && T.kx ? hang(hinh('molly'), `${sach(T.kx)} xông đất trại mình`, `Người đầu tiên bước qua cổng hôm nay, thêm ${LOC.chu} Lộc`) : ''}
      ${g.coNhom() ? hang(hinh('x-congden'), 'Nồi bánh của nhóm', `Góp bánh chưng, đủ nồi thì ai góp cũng có cổng đèn lồng`, bam('nhom', 'Xem', 'nhat')) : ''}
      ${coAoTet(s) ? hang(SVG.ao, 'Áo Tết cho cả nhà', T.mac ? 'Cả nhà đang diện áo mới' : 'Ginny là phẳng hết rồi', bam('ao', T.mac ? 'Cất áo' : 'Mặc áo', T.mac ? 'nhat' : '')) : ''}
      ${this.khay.length ? hang(hinh(`x-${this.khay[0]}`), 'Quà Tết trong khay', `${this.khay.length} món chưa bày ra sân`, bam('khay', 'Bày')) : ''}
      <details class="mocTet"><summary>Tám món quà của mùa Tết</summary><ul>${MOC.map(([n], i) => `<li class="${i < h.moc ? 'co' : ''}">${SVG[hinhQua(i, h.nam)] ?? hinh(hinhQua(i, h.nam))}<span>${tenQua(i, h.nam)}</span><em>${i < h.moc ? 'Đã có' : `${n} Lộc`}</em></li>`).join('')}</ul>${coMauTet(s) ? '<p>Hai màu Đỏ Tết và Vàng mai nằm trong khay Xây, phần sơn nhà.</p>' : ''}</details>`,
      (b) =>
        b.querySelectorAll('[data-tet]').forEach((e) => {
          e.onclick = () => {
            g.snd.pop();
            this.lam(e.dataset.tet);
          };
        }),
    );
  }
  nutViec(v, du, h) {
    if (du)
      return `<button class="go wide" data-tet="xong-viec">${v.id === 'ha' ? 'Để bánh ra thềm' : v.need ? 'Mang tới' : 'Xong rồi!'}</button>`;
    if (v.banh) return '<button class="go wide" data-tet="noi">Ra nồi bánh</button>';
    if (!v.tay) return '';
    const chu = {
      ca: 'Ra bờ suối',
      bui: thieuBui(this.S) && this.d3.bui.every((m) => !m.visible) ? 'Quét ngay' : 'Ra sân quét',
      gat: 'Ra ruộng',
      de: 'Tìm con dê',
      goi: 'Gói bánh',
      noi: 'Ra nồi bánh',
      xong: 'Mở lò Floo',
      cau: `Vẽ nét thứ ${h.lam ? 'hai' : 'nhất'}`,
      loc: 'Hái phong bao',
      chup: 'Cầm máy ảnh',
      bay: 'Mở khay Xây',
    }[v.tay[0]];
    return `<button class="go wide" data-tet="v-${v.tay[0]}">${chu}</button>`;
  }
  lam(k) {
    const { g, S: s } = this;
    if (k === 'thu') return this.thu(s.tet.b, () => this.bang());
    if (k === 'xong-viec') return void this.xong();
    if (k === 'hai' || k === 'v-loc') {
      this.hai();
      if (g.sheet.open) this.bang();
      return;
    }
    if (k === 'ao') {
      doiAoTet(s);
      g.luu();
      g.doiAo();
      this.bang();
      return;
    }
    if (k === 'noi' || k === 'v-goi' || k === 'v-noi') {
      if (k === 'v-goi' && goiDuoc(s) && R.has(s, NHAN)) return void this.goi();
      if (noiNay(s, g.gio())?.chin) return this.vot();
      return this.bangNoi();
    }
    if (k === 'nhom') return g.moNhom();
    if (k === 'xong' || k === 'v-xong') return g.moBan();
    if (k === 'v-cau') return this.vietChu();
    if (k === 'v-bui' && !this.d3.bui.some((m) => m.visible)) {
      while (quetTam(s));
      g.snd.la();
      g.luu();
      this.bang();
      return;
    }
    if (k === 'v-ca' && !this.d3.ca.length) {
      R.dem(s, 'ca');
      g.luu();
      this.bang();
      return;
    }
    g.sheet.close();
    if (k === 'khay') return g.bayMon(this.khay[0]);
    if (k === 'v-bay') return g.bayMon(null);
    if (k === 'v-chup') {
      const c = this.d3.neu;
      if (c) {
        g.tuHop(...c);
        g.nhin(...c, 1.5);
      }
      g.moAnh(
        c && {
          o: [c[0], 1.1, c[1]],
          ten: 'Cả nhà bên cây nêu',
          loi: 'Cây nêu vào khung rồi. Đợi cả nhà đứng đủ thì bấm chụp nhé.',
          tinh: () => {
            R.dem(this.S, 'chup');
            g.luu();
          },
        },
      );
      g.hint('Cả nhà đang chạy lại bên cây nêu. Đợi đủ người rồi hẵng bấm chụp.', 4);
      return;
    }
    if (k === 'v-gat') return g.hint('Luống nào chín cũng tính. Lúa mì là nhanh nhất.', 5);
    if (k === 'v-ca') {
      g.nhin(this.d3.oCa[1][0], this.d3.oCa[1][1], GAN);
      g.hint('Chạm vào từng con cá để thả xuống suối.', 5);
    } else if (k === 'v-bui') {
      const m = this.d3.bui.find((q) => q.visible && !q.quet);
      if (m) g.nhin(...m.o, GAN);
      g.hint(`Chạm vào từng chỗ bụi trong sân. Có ${BUI} chỗ cả thảy.`, 5);
    } else {
      const d = this.d3.de;
      if (!d) {
        this.xuaTam();
        return;
      }
      g.nhin(d.x, d.z, GAN);
      g.hint('Nó kia rồi! Chạm vào con dê để xua.', 4);
    }
  }
  /** Chưa tải được hình con dê thì xua ngay trong bảng, để chuyện không bị kẹt. */
  xuaTam() {
    const r = luaDe(this.S);
    if (r) {
      this.g.snd.be();
      this.g.luu();
      this.quaVe(r.qua);
    }
    this.bang();
  }

  /* ---- nồi bánh ---- */
  bangNoi() {
    const { S: s, g } = this,
      h = tetNay(s);
    if (!h || g.khach()) return;
    const q = noiNay(s, g.gio()),
      T = s.tet,
      gio = (ms) => {
        const p = Math.max(1, Math.round(ms / 6e4)),
          a = Math.floor(p / 60);
        return a ? `${a} giờ${p % 60 >= 10 ? ` ${p % 60} phút` : ''}` : `${p} phút`;
      };
    const cau = q
      ? q.chin
        ? 'Bánh chín rồi, thơm lừng cả bờ suối.'
        : `Chín ${phan(q.p)}%.${s.that ? ` Để vậy thì còn chừng ${gio(q.con)}.` : ''} ${q.to ? 'Lửa đang to.' : 'Lửa nhỏ rồi nên bánh chín chậm một nửa.'}`
      : 'Nồi đang trống. Một mẻ ba cái, sôi chừng tám tiếng. Cứ đi làm việc khác, lửa không tắt đâu.';
    g.open(
      `<div class="speaker noiTet">${g.hinh('x-noibanh')}<div><h2>Nồi bánh chưng</h2><p>${cau}</p></div></div>${q ? `<i class="vach chinTet" style="--k:${phan(q.p)}%"></i>` : `<div class="canTet">${g.needRow({ need: NHAN })}</div>`}
      <button class="go wide" ${q ? (q.chin || q.ghe ? '' : 'disabled') : goiDuoc(s) && R.has(s, NHAN) ? '' : 'disabled'}>${q ? (q.chin ? 'Vớt bánh' : q.ghe ? 'Thêm củi, nghe chuyện' : 'Lửa còn to, lát nữa ghé lại') : 'Gói một mẻ'}</button>
      <div class="banhCo">${T.banh ? `${Array.from({ length: Math.min(6, T.banh) }, (_, i) => hinhBanh(T.vuong > i, i)).join('')}<span>Có ${T.banh} cái bánh</span>` : '<span>Chưa có bánh nào.</span>'}</div><p class="ghiTet">Bánh chưng để đãi khách, góp nồi của nhóm và đặt ra thềm hôm hạ nêu. Bánh này không bán.${q && !q.chin && T.canh < CANH_NGAY ? ` Ghé thêm củi được ${LOC.canh} Lộc, ngày ba lần.` : ''}</p>`,
      (b) => {
        b.querySelector('.go').onclick = () => {
          if (!q) void this.goi();
          else if (q.chin) this.vot();
          else this.them();
        };
      },
    );
  }
  async goi() {
    const { S: s, g } = this;
    if (!goiDuoc(s) || !R.has(s, NHAN) || this.ban) return;
    this.ban = true;
    if (!g.sheet.open) g.open('<h2>Gói bánh chưng</h2>');
    const dep = await manGoi({ B: g.than(), snd: g.snd, calm: g.calm(), nut: 'Xếp vào nồi' });
    this.ban = false;
    if (dep === null) {
      g.sheet.close();
      return;
    }
    if (!goiBanh(s, dep, g.gio())) return;
    g.luu();
    g.snd.soi();
    this.t = 0;
    if (duViecTet(s)) g.sheet.close();
    else this.bangNoi();
  }
  them() {
    const { S: s, g } = this,
      r = gheNoi(s, g.gio());
    if (!r) return;
    const L = CHUYEN_NOI.filter(([t]) => coMat(s, t)),
      [ai, l] = L[r.ke % L.length];
    g.luu();
    g.snd.cui(0.6);
    this.bangNoi();
    g.bao(l, 11, { ai });
    if (r.n) g.so([this.d3.oNoi[0], 1.4, this.d3.oNoi[1]], `+${r.n}`, 'Lộc');
    this.quaVe(r.qua);
  }
  vot() {
    const { S: s, g } = this,
      dep = s.tet?.noi?.dep ?? 0,
      n = votBanh(s, g.gio());
    if (!n) return this.bangNoi();
    s.tet.vuong = dep;
    g.luu();
    g.snd.win();
    g.no(this.d3.oNoi[0], 1.2, this.d3.oNoi[1], 30);
    this.t = 0;
    g.bao(
      `Vớt được ${n} cái bánh chưng${dep === 3 ? ', cái nào cũng vuông' : dep ? `, ${dep} cái vuông` : '. Hình thù hơi lạ, mùi thì thơm lắm'}.`,
      5,
    );
    if (g.sheet.open) {
      if (duViecTet(s) && tetNay(s)?.viec?.tay) g.sheet.close();
      else this.bangNoi();
    }
  }

  /* ---- viết câu đối ---- */
  vietChu() {
    const { S: s, g } = this,
      i = tetNay(s)?.lam ?? 0;
    g.sheet.close();
    g.vietNet(NET[Math.min(1, i)], LOI_NET[Math.min(1, i)], () => {
      R.dem(s, 'cau');
      g.luu();
      g.snd.phep();
      g.hint(i ? 'Cả hai nét đều xong! Mực còn đang bò ra khỏi giấy.' : 'Nét đẹp lắm. Còn một nét nữa.', 3);
      if (!i)
        setTimeout(() => {
          if (tetNay(s)?.viec?.id === 'cau') this.vietChu();
        }, 1100);
    });
  }

  /* ---- xong việc, nhận quà ---- */
  async xong() {
    const { S: s, g } = this;
    if (this.ban || g.khach()) return;
    const r = xongViecTet(s);
    if (!r) return;
    this.ban = true;
    if (g.sheet.open) g.sheet.close();
    g.luu();
    g.snd.win();
    try {
      await g.dien(`tet${r.i}`);
    } finally {
      this.ban = false;
    }
    this.t = 0;
    g.bay();
    if (r.qua.length || r.tang) this.quaVe(r.qua, r.tang, 400);
    else {
      g.snd.coin();
      g.hint(`Thêm ${LOC.viec} Lộc cho cả nhà.`, 4);
    }
  }
  /** Chạm mốc thì mở bảng quà. tang: món của truyện (cành đào của cô Mai). */
  quaVe(L, tang = null, tre = 900) {
    // tre 400: vừa diễn xong một cảnh, bảng quà đi qua hàng đợi bảng tự mở; còn lại là người chơi vừa tự tay làm
    if (!L.length && !tang) return;
    const { g, S: s } = this,
      nam = s.tet.nam,
      thu = () => {
        if (g.khach() || g.dangCanh() || this.ban) {
          setTimeout(thu, 800);
          return;
        }
        g.bay();
        g.snd.big();
        const m = L.at(-1)?.moc ?? 0,
          bac = bacNeu(s),
          lenBac = L.some((q) => q.moc % 2 === 1) && bac > 0,
          mon = [...L.flatMap((q) => Object.keys(q.co ?? {})), ...(tang ? [tang] : [])];
        g.open(
          `<div class="le"><h2>${tang ? 'Cành đào của cô Mai' : `Chạm mốc ${MOC[m - 1][0]} Lộc`}</h2>${tang ? `<div class="row">${g.hinh(`x-${tang}`)}<span><b>${R.ITEMS[tang].vi}</b><small>Để lại trên bậc thềm lúc rạng sáng mùng 7. Tết năm nào cành cũng nở hoa.</small></span></div>` : ''}${L.map(
            (q) => {
              const i = q.moc - 1;
              return `<div class="row">${SVG[hinhQua(i, nam)] ?? g.hinh(hinhQua(i, nam))}<span><b>${tenQua(i, nam)}</b><small>${q.mau ? 'Đỏ Tết và Vàng mai, sơn được cho nhà và xưởng.' : q.ao ? 'Mặc hay cất lúc nào cũng được, trong bảng Tết.' : 'Đã nằm sẵn trong khay Xây.'}</small></span></div>`;
            },
          ).join(
            '',
          )}${lenBac ? `<p>Cây nêu vừa có thêm ${BAC[bac]}.</p>` : ''}</div>${mon.length ? '<button class="go wide">Bày ra sân</button><button class="plain">Để sau</button>' : '<button class="go wide">Cảm ơn cả nhà</button>'}`,
          (b) => {
            b.querySelector('.go').onclick = () => {
              g.sheet.close();
              if (mon.length) g.bayMon(mon[0]);
            };
            const p = b.querySelector('.plain');
            if (p) p.onclick = () => g.sheet.close();
          },
        );
      };
    if (tre === 400 && g.tuMo)
      g.tuMo('tet', () => {
        thu();
        return true;
      });
    else {
      g.daMo?.();
      setTimeout(thu, tre);
    }
  }

  /* ---- xông đất ---- */
  /** Vừa bước vào trại bạn. */
  toiTrai(ban) {
    const r = xongDat(this.S, ban.uid);
    if (!r) return;
    this.g.luu();
    setTimeout(() => {
      this.g.snd.win();
      this.g.hint(`Bước chân phải trước! Bạn xông đất trại của ${ban.ten}, được ${r.n} Lộc.`, 5);
    }, 1300);
    this.quaVe(r.qua);
  }
  /** Có bạn vừa ghé trại mình. */
  khachToi(ten) {
    const r = khachXong(this.S);
    if (!r) return;
    this.S.tet.kx = String(ten).slice(0, 40);
    this.g.luu();
    const chao = () =>
      this.g.dangCanh()
        ? setTimeout(chao, 800)
        : this.g.hint(`${ten} tới xông đất trại mình, mang theo ${r.n} Lộc.`, 5);
    setTimeout(chao, 5200); // đang ở làng hay đang diễn cảnh thì đợi
    this.quaVe(r.qua);
  }

  /** Trại bạn học ở bản thử cũng đón Tết: có cây nêu, vài chiếc đèn, người thì diện áo mới. */
  trangTri(s, b) {
    const i = b.uid.length % 4;
    s.tet = {
      nam: this.h?.nam ?? this.S.tet.nam,
      b: 0,
      moc: [3, 7, 5, 1][i],
      het: 1,
      ...(i === 1 || i === 2 ? { mac: 1 } : {}),
    };
    R.datGan(s, 'neu', [2, 3]);
    for (let q = 0; q < 2; q++) R.datGan(s, i % 2 ? 'dentet' : 'quat', [q * 5 - 4, 2]);
    return s;
  }

  /* ---- nồi bánh của nhóm, nằm trong thẻ Nhóm của lò sưởi (bangnhom.js) ---- */
  nhomHtml(t, nguoi, B) {
    const { S: s, g } = this;
    if (!t || !tetNay(s)) return '';
    const T = s.tet,
      c = T.cho,
      n = Math.min(t.con, T.banh),
      ban = B.dangGui || !!c,
      ai = nguoi
        .filter((p) => t.ai[p.uid])
        .map((p) => `${p.toi ? 'bạn' : sach(p.ten)} ${t.ai[p.uid]}`)
        .join(', ');
    const nut = c
      ? `<button class="go" data-banh="gui" ${B.dangGui ? 'disabled' : ''}>${B.dangGui ? 'Đang chở' : 'Chở lại'}</button>`
      : !t.con
        ? '<em>Phần bạn đủ</em>'
        : `${n > 1 ? `<button class="go nhat" data-banh="1" ${ban ? 'disabled' : ''}>Góp 1</button>` : ''}<button class="go" data-banh="${n}" ${n && !ban ? '' : 'disabled'}>${n ? `Góp ${n}` : 'Chưa có'}</button>`;
    return `<h3 class="tieu">Nồi bánh Tết của nhóm</h3><div class="row gop ${t.xong ? 'du' : ''}">${g.hinh('x-banhchung')}<span><b>${Math.min(t.gop, t.can)}/${t.can} bánh chưng</b><i class="vach" style="--k:${Math.min(100, (t.gop / t.can) * 100).toFixed(0)}%"></i><small>${c ? `${c.n} cái đang chờ mạng để chở đi` : ai ? `Đã góp: ${ai}` : 'Chưa ai góp cái nào'}</small></span>${nut}</div><div class="row ${t.toi && t.xong ? 'du' : ''}">${g.hinh('x-congden')}<span><b>Một cổng đèn lồng cho mỗi người đã góp</b><small>${t.xong ? (t.toi ? 'Nồi đầy rồi, cổng của bạn nằm trong khay Xây' : 'Nồi đầy rồi, bạn góp một cái là vẫn có phần') : `Mỗi cái bánh thêm ${LOC.nhom} Lộc. Bạn có ${T.banh} cái.`}</small></span></div>`;
  }
  nhomNoi(b, B) {
    b.querySelectorAll('[data-banh]').forEach((e) => {
      e.onclick = () => {
        const k = e.dataset.banh;
        if (
          k !== 'gui' &&
          !deBanh(this.S, +k, `banh-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`)
        )
          return this.g.snd.no();
        this.g.snd.go();
        this.g.luu();
        void this.guiBanh(B);
      };
    });
  }
  /**
   * Chở bánh đang để riêng sang làng. Máy chủ từ chối hẳn thì bánh về lại nhà; mất mạng thì để đó, lần sau chở tiếp.
   */
  async guiBanh(B) {
    const { S: s, g } = this,
      c = s.tet?.cho;
    if (!c || B.dangGui) return;
    B.dangGui = true;
    B.g.veLai();
    try {
      const r = await B.g.noi.hoi('gopbanh', { ma: c.id }),
        q = chotBanh(s, r.nhan);
      B.nhan(r);
      g.luu();
      g.snd.pop();
      if (q?.n)
        g.hint(
          `Góp ${q.q} cái bánh cho làng, thêm ${q.n} Lộc.${q.q < c.n ? ` Còn ${c.n - q.q} cái mang về.` : ''}`,
          4.5,
        );
      this.quaVe(q?.qua ?? []);
    } catch (e) {
      console.warn('chưa góp được bánh', e);
      if (['FULL', 'OLD_ORDER', 'NOT_MEMBER', 'NOT_FOUND'].includes(e.code)) {
        chotBanh(s, 0);
        g.luu();
        g.hint(
          e.code === 'FULL'
            ? 'Nồi vừa có người góp đủ, bánh đã về lại nhà.'
            : 'Nồi của nhóm đã đóng, bánh đã về lại nhà.',
          4.5,
        );
      }
    } finally {
      B.dangGui = false;
      B.g.veLai();
    }
  }
}
