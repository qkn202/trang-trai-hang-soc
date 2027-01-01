// Khung chọn kiểu mái và màu cho Hang Sóc, nhà kho và các căn nhà mua ở cửa hàng, nằm ngay ở khay xây. Chạm món nào là
// nhà đổi theo món đó cho xem trước, ưng mới mua.
import { ITEMS } from './rules.js';
import { GOC, KIEU, MAU, PHAN, capAo, coAo, dangAo, demNhuom, giaAo, macAo, muaAo, tenAo, tuNhuom } from './ao.js';

const TEN = { k: 'Kiểu mái', m: 'Màu mái', t: 'Tường', g: 'Khung và cửa' },
  NHA = { nha: 'Hang Sóc', kho: 'Nhà kho' },
  RIENG = {
    kho: { m: 'Mái tôn', t: 'Ván gỗ', g: 'Khung' },
    choitra: { m: 'Mái', t: 'Nệm và vách', g: 'Cột và diềm' },
    thapcu: { m: 'Mái', t: 'Đá', g: 'Gỗ' },
    nhacay: { m: 'Mái', t: 'Vách', g: 'Khung và cửa' },
    nhahagrid: { m: 'Mái', t: 'Đá', g: 'Khung và cửa' },
    tiemweasley: { m: 'Mái', t: 'Tường', g: 'Khung và cửa' },
  },
  so = (n) => n.toLocaleString('vi-VN');
/** Từ giá này trở lên thì bấm Mua phải bấm thêm lần nữa mới trả tiền. */
export const HOI_LAI = 5000;
export class BangAo {
  /** g: { S, khay, tay, snd, mac(thu): mặc lên mô hình, luu(), mung(cho), nhin(cho), thoi() } */
  constructor(g) {
    this.g = g;
    this.on = false;
    this.cho = 'nha';
    this.loai = 'k';
    this.thu = null;
    this.chac = false;
  }
  mo(cho) {
    this.on = true;
    this.cho = cho;
    this.loai = PHAN[cho][0];
    this.thu = null;
    this.chac = false;
    document.body.classList.add('son');
    this.g.nhin(cho);
    this.ve(true);
  }
  /** Rời khung: món đang ướm mà chưa mua thì trả lại như cũ. */
  dong() {
    if (!this.on) return;
    this.on = false;
    this.thu = null;
    document.body.classList.remove('son');
    this.g.mac(null);
    this.g.thoi();
  }
  chon(id) {
    this.chac = false;
    const { S, snd } = this.g,
      { cho, loai } = this;
    if (coAo(S, loai, id)) {
      this.thu = null;
      macAo(S, cho, loai, id);
      this.g.luu();
      snd.pop();
    } else {
      this.thu = { cho, loai, id };
      snd.tick();
    }
    this.g.mac(this.thu);
    this.ve();
  }
  mua() {
    const t = this.thu,
      { S, snd } = this.g;
    if (!t) return snd.no();
    if (giaAo(t.loai, t.id) >= HOI_LAI && S.xu >= giaAo(t.loai, t.id) && !this.chac) {
      this.chac = true;
      snd.tick();
      return this.ve();
    }
    const tra = () => {
      this.chac = false;
      if (!muaAo(S, t.cho, t.loai, t.id)) return snd.no();
      this.thu = null;
      this.g.luu();
      this.g.mac(null);
      this.g.mung(t.cho);
      this.ve();
    };
    if (giaAo(t.loai, t.id) >= HOI_LAI) return tra();
    /* món đắt đã hỏi bằng lần bấm thứ hai ở trên */
    this.g.hoiTra(`Mua ${tenAo(t.loai, t.id).replace(/^./, (c) => c.toLowerCase())}`, giaAo(t.loai, t.id), tra);
  }
  doiLoai(l) {
    if (l === this.loai) return;
    this.loai = l;
    this.chac = false;
    if (this.thu) {
      this.thu = null;
      this.g.mac(null);
    }
    this.g.snd.tick();
    this.ve(true);
  }
  /** dau: kéo khay về món đang mặc. */
  ve(dau) {
    const { S, khay, tay } = this.g,
      { cho, loai, thu } = this,
      a = dangAo(S, cho, thu),
      dang = a[loai] ?? '',
      hoa = cho === 'nha' && a.k === 'co',
      ten = (l) => (l === 'm' && hoa ? 'Màu hoa' : (RIENG[cho]?.[l] ?? TEN[l]));
    khay.innerHTML =
      [
        '',
        ...Object.keys(loai === 'k' ? KIEU : MAU[loai])
          .filter((id) => !tuNhuom(loai, id) || coAo(S, loai, id))
          .sort((x, y) => tuNhuom(loai, y) - tuNhuom(loai, x)),
      ]
        .map((id) => {
          const co = coAo(S, loai, id),
            cap = capAo(loai, id),
            hinh =
              loai === 'k'
                ? `<img src="assets/mon/k-${id || 'ngoi'}.webp" alt="" draggable="false">`
                : `<i class="mau" style="--c:${id ? MAU[loai][id][1] : loai === 'm' && cho === 'nha' ? GOC.nha.m[a.k ?? ''] : GOC[cho][loai]}"></i>`;
          return `<button class="mon ao" data-ao="${id}" aria-pressed="${id === dang}">${hinh}<b>${tenAo(loai, id)}</b><small>${id === (S.ao?.[cho]?.[loai] ?? '') ? 'Đang dùng' : co ? (tuNhuom(loai, id) ? (id.startsWith('b-') ? 'Từ bộ đồ' : 'Tự nhuộm') : giaAo(loai, id) ? 'Đã mua' : 'Có sẵn') : cap ? `Cấp ${cap} tặng` : `${so(giaAo(loai, id))} Sickle`}</small></button>`;
        })
        .join('') +
      (loai !== 'k' && S.lai?.co?.length && demNhuom(S)[0] < demNhuom(S)[1]
        ? `<p class="nhuom">Đã nhuộm ${demNhuom(S)[0]} trên ${demNhuom(S)[1]} màu. Gặt ba giỏ một giống lạ, hay đạt Vàng ở hội cân tuần, là có thêm màu.</p>`
        : '');
    const capThu = thu ? capAo(thu.loai, thu.id) : 0,
      gia = thu ? giaAo(thu.loai, thu.id) : 0,
      thieu = gia - S.xu;
    tay.hidden = false;
    tay.innerHTML = `<div class="theAo" role="tablist" aria-label="${NHA[cho] ?? ITEMS[cho].vi}">${PHAN[cho].map((l) => `<button role="tab" data-loai="${l}" aria-selected="${l === loai}">${ten(l)}</button>`).join('')}</div>${thu && !capThu ? `<button class="go mua ${this.chac ? 'chac' : ''}" data-mua ${thieu > 0 ? 'disabled' : ''}>${thieu > 0 ? `Còn thiếu ${so(Math.ceil(thieu))} Sickle` : this.chac ? `Bấm lần nữa để trả ${so(gia)}` : `Mua ${tenAo(thu.loai, thu.id).toLowerCase()}, ${so(gia)} Sickle`}</button>` : `<p class="mua cho">${capThu ? `Trại lên cấp ${capThu} thì được tặng` : 'Chạm một kiểu để ướm thử'}</p>`}`; // chưa ướm gì thì vẫn chừa đúng chỗ của nút Mua, để hàng thẻ không nhảy dưới ngón tay
    if (dau) {
      const e = khay.querySelector('[aria-pressed=true]');
      khay.scrollLeft = e ? e.offsetLeft - khay.clientWidth / 2 + e.offsetWidth / 2 : 0;
    }
  }
}
