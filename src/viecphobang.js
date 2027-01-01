// Bảng việc ở phố: lời nhờ của tiệm tuần này, ba việc, đoạn kết khi xong và sổ ghé tiệm để đọc lại. Luật ở viecpho.js,
// chữ ở viecphochu.js. Dùng chung khung với HogBang (h).
import { GOODS, ITEMS, tenNho } from './rules.js';
import { coHang, tenBep } from './bepluat.js';
import { TIEM_TEN, conTuan } from './viecnoi.js';
import { LOI_MON, PHO_CHU, PHO_MO } from './viecphochu.js';
import {
  TIEM_PHO,
  VONG,
  daGopPho,
  duPho,
  gopPho,
  lanPho,
  phoMo,
  phoNay,
  soPho,
  tayPho,
  thieuPho,
  xongPho,
} from './viecpho.js';

const cau = (L) => L.map((l) => `<p>${l}</p>`).join('');
/** Lời trong tiệm: có mặt người nói thì hiện mặt, người không được vẽ thì là tờ giấy nhắn. */
const loiTiem = (t, L, ten, hinh, nho = '') => {
  const C = PHO_CHU[t];
  if (C.giay)
    return `<div class="thuHog phoGiay"><small>${nho || `Giấy nhắn ở ${TIEM_TEN[t][0]}`}</small><h2>${ten}</h2>${cau(L)}<b>${C.ai}</b></div>`;
  const hai = L.some(Array.isArray);
  return `<div class="hogQuan speaker">${hinh(C.hinh)}<div><small>${nho || TIEM_TEN[t][0]}</small><h2>${ten}</h2>${hai ? '' : cau(L)}</div></div>${hai ? `<div class="phoHai">${L.map(([ai, l]) => `<p><b>${ai}:</b> ${l}</p>`).join('')}</div>` : ''}`;
};
const vach = (co, n) => `<i class="vach" style="--k:${((co / n) * 100).toFixed(0)}%"></i>`;

export class ViecPhoBang {
  constructor(h) {
    this.h = h;
  }
  mo() {
    const s = this.h.S;
    if (s.vp && !s.vp.xem) {
      this.moi = soPho(s) === 0;
      s.vp.xem = 1;
      this.h.g.luu();
    }
    this.ve();
  }
  ve() {
    const { h } = this,
      { g, S: s } = h,
      p = phoNay(s),
      V = { ra: () => g.sheet.close(), so: () => this.so(), sang: () => void h.sangLang() };
    if (!p)
      return g.open(
        `<div class="hogQuan speaker">${g.hinh('hog-lang')}<div><small>Phố Hogsmeade</small><h2>${phoMo(s) ? 'Tuần này xong việc rồi' : 'Phố chưa nhờ gì'}</h2><p>${phoMo(s) ? `Còn ${conTuan(s)} ngày nữa thì tới lượt một tiệm khác. Các tiệm gửi lời cảm ơn.` : 'Xong chương sáu thì các tiệm mới mở đủ cửa.'}</p></div></div>${soPho(s) ? '<button class="go wide" data-so>Đọc lại sổ ghé tiệm</button>' : ''}<button class="plain" data-ra>Đóng</button>`,
        (b) => h.nghe(b, V),
      );
    const C = PHO_CHU[p.t],
      L = C.L[p.i],
      ly = p.v ? ['', '', ''] : L.ly,
      th = thieuPho(s),
      v = tayPho(s),
      du = duPho(s),
      muc = (ten, l) => `<h3 class="tieu">${ten}</h3>${l ? `<p class="phu">${l}.</p>` : ''}`;
    const hang = (k, n, bep) => {
      const co = daGopPho(s, k),
        kho = coHang(s, k),
        giu = bep ? 0 : (s.order.need?.[k] ?? 0),
        gop = Math.min(n - co, Math.max(0, kho - giu));
      return `<div class="row gop ${co >= n ? 'du' : ''}">${g.hinh(k)}<span><b>${co}/${n} ${GOODS[k] ?? tenBep(k)}</b>${vach(co, n)}${co >= n ? '' : bep ? `<small>Trong chạn có ${kho}</small>` : giu && kho ? `<small>Chừa ${Math.min(giu, kho)} cho việc của ${g.ten(s.order.who)}</small>` : ''}</span>${co >= n ? '<em>Đủ</em>' : gop ? `<button class="go" data-gop="${k}">Góp ${gop}</button>` : bep ? `<button class="go nhat" data-bep="${k}">Vào bếp</button>` : '<button class="go" disabled>Chưa có</button>'}</div>`;
    };
    Object.assign(V, {
      gop: (k) => {
        if (!gopPho(s, k, GOODS[k] ? (s.order.need?.[k] ?? 0) : 0)) return g.snd.no();
        g.snd.go();
        g.snd.pop();
        g.luu();
        h.lai(() => this.ve());
      },
      bep: (k) => {
        g.snd.pop();
        void h.moBep(k);
      },
      tay: (k) => void h.lamTay(k),
      xong: () => this.xong(),
    });
    g.open(
      `${loiTiem(p.t, p.v ? L.chao2 : L.chao, p.v ? `${L.ten}, lần nữa` : L.ten, g.hinh, `${TIEM_TEN[p.t][0]}, ${C.chuyen.toLowerCase()}`)}${this.moi ? `<p class="hogVong">${PHO_MO}</p>` : ''}
      ${muc('Mang sang', ly[0])}${Object.entries(p.mang)
        .map(([k, n]) => hang(k, n))
        .join('')}
      ${muc('Việc tay', ly[1])}<div class="row gop ${v.du ? 'du' : ''}">${g.hinhTay(v.k)}<span><b>${v.co}/${v.n} ${g.tenTay(v.k)}</b>${vach(v.co, v.n)}</span>${v.du ? '<em>Đủ</em>' : `<button class="go" data-tay="${v.k}">Làm luôn</button>`}</div>
      ${muc('Nấu trong chạn', ly[2])}${hang(...p.nau, true)}
      <h3 class="tieu">Xong thì có</h3><div class="row">${g.hinh(`x-${p.qua[0]}`)}<span><b>${p.qua[1] > 1 ? `${p.qua[1]} ${tenNho(p.qua[0])}` : ITEMS[p.qua[0]].vi}</b><small>Bày được trong sân trại</small></span></div>
      <p class="hogNgay">${Object.keys(th).length || !v.du ? `Tuần này còn ${conTuan(s)} ngày. Chưa xong thì lần sau tiệm nhờ tiếp, phần đã góp vẫn nằm đó.` : 'Đủ cả ba việc rồi!'}</p><button class="go wide" data-xong ${du ? '' : 'disabled'}>${du ? 'Ghé báo tin' : 'Còn việc chưa xong'}</button>${soPho(s) ? '<button class="plain" data-so>Sổ ghé tiệm</button>' : ''}${g.pho && !h.trongLang ? '<button class="plain hogSang" data-sang>Sang làng</button>' : ''}`,
      (b) => h.nghe(b, V),
    );
  }
  xong() {
    const { h } = this,
      { g, S: s } = h,
      r = xongPho(s);
    if (!r) return g.snd.no();
    g.luu();
    g.snd.win();
    this.moi = false;
    const L = PHO_CHU[r.t].L[r.i];
    g.open(
      `${loiTiem(r.t, r.v ? L.ket2 : L.ket, L.ten, g.hinh, `${TIEM_TEN[r.t][0]} nhắn lại`)}<div class="row du">${g.hinh(`x-${r.qua[0]}`)}<span><b>${r.qua[1] > 1 ? `${r.qua[1]} ${tenNho(r.qua[0])}` : ITEMS[r.qua[0]].vi}</b><small>${LOI_MON[r.qua[0]] ?? 'Đã nằm trong khay Xây'}</small></span></div><button class="go wide" data-xay>Mở khay Xây</button><button class="plain" data-ra>Để lát nữa</button>`,
      (b) => h.nghe(b, { xay: () => g.xay(), ra: () => g.sheet.close() }),
    );
  }
  /** Chuyện của từng tiệm, lần nào đã xong thì đọc lại được. */
  so() {
    const { h } = this,
      { g, S: s } = h;
    g.snd.giay();
    const dong = (l) => (Array.isArray(l) ? `<b>${l[0]}:</b> ${l[1]}` : l);
    g.open(
      `<h2>Sổ ghé tiệm</h2><p>Đã giúp phố ${soPho(s)} lần.</p>${TIEM_PHO.filter((t) => lanPho(s, t))
        .map((t) => {
          const C = PHO_CHU[t],
            n = lanPho(s, t);
          return `<details class="chuyen phoSo"><summary>${g.hinh(TIEM_TEN[t][1])}<b>${C.chuyen}<small>${TIEM_TEN[t][0]}, ${n >= VONG ? 'đã trọn chuyện' : `${n} trên ${VONG} phần`}</small></b></summary>${C.L.slice(
            0,
            n,
          )
            .map(
              (e, i) =>
                `<h3>${e.ten}</h3>${e.ket.map((l) => `<p>${dong(l)}</p>`).join('')}${n > VONG + i ? e.ket2.map((l) => `<p>${dong(l)}</p>`).join('') : ''}`,
            )
            .join('')}</details>`;
        })
        .join('')}<button class="plain" data-lui>Quay lại</button>`,
      (b) => h.nghe(b, { lui: () => this.ve() }),
    );
  }
}
