// Bảng lời nhờ riêng của bạn thân: nghe lời nhờ, làm việc, nghe chuyện, đọc lại. Luật ở than2.js, chữ ở than2chu.js.
import { DAT_MAU, mauThan } from './ao.js';
import { coHang, laMon, laNl, tenBep } from './bepluat.js';
import { GOODS, ITEMS, kgCua, tenNho } from './rules.js';
import { VONG2, daDua, duaNho, loiNho, soLoi, tongLoi, viecNho, xongNho } from './than2.js';
import { LOI_MON2, NHO_CHU, NHO_MO } from './than2chu.js';

const cau = (L) => L.map((l) => `<p>${l}</p>`).join(''),
  vach = (co, n) => `<i class="vach" style="--k:${Math.min(100, (co / n) * 100).toFixed(0)}%"></i>`;
const laBep = (k) => laMon(k) || laNl(k),
  tenHang = (k) => GOODS[k] ?? tenBep(k),
  mau = (w) => {
    const id = mauThan(w);
    return DAT_MAU.a[id.slice(1)];
  };
/** [việc phải làm, chữ trên nút, việc của nút]. Nút trống là việc làm ở ngoài ruộng. */
const ta = (v, ten) =>
  ({
    mua: () => [
      v.cay ? `Gọi mưa lúc có ${v.can} luống ${GOODS[v.cay]} đang lớn` : 'Gọi một trận mưa, nét đũa vẽ thật đẹp',
      'Gọi mưa',
      'mua',
    ],
    chup: () => [`Chụp ${ten} được ${v.sao} sao${v.mon ? `, có ${tenNho(v.mon)} trong khung` : ''}`, 'Chụp', 'chup'],
    can: () => [`Gặt được ${GOODS[v.cay]} nặng từ ${kgCua(v.cay, v.diem)}`, '', ''],
    dat: () => [`Bày thêm ${v.n} ${tenNho(v.mon)} gần ${tenNho(v.canh)}`, 'Bày', 'bay'],
    luong: () => [`Có ${v.n} luống ${GOODS[v.cay]} chín cùng lúc`, '', ''],
    kho: () => [`Trong kho có ${v.n} thứ, mỗi thứ từ ${v.moi}`, '', ''],
    gat: () => [`Gặt ${v.n} luống ${GOODS[v.cay]}`, '', ''],
    tay: () => [v.viec === 'lun' ? `Ném ${v.n} thần lùn` : `Khuấy ${v.n} vạc trúng nhịp`, 'Làm luôn', v.viec],
  })[v.k]();
const MEO = {
  can: 'Bón phân, tưới đủ, rồi quét kín cả luống trong một lần chạm thì nông sản nặng hơn.',
  dat: 'Cách ba ô trở lại là gần. Món đang ở đó rồi thì dời đi, lát sau bày lại cũng tính.',
  luong: 'Gieo cùng lúc thì chín cùng lúc. Chín rồi cứ để đó, cây không hỏng.',
  kho: 'Chỉ cần có trong kho, không mất món nào.',
};
const HINH = { can: (v) => v.cay, dat: (v) => `x-${v.mon}`, luong: (v) => v.cay, kho: () => 'lua', gat: (v) => v.cay };

export class NhoBang {
  /**
   * g: S, open, sheet, snd, luu, hinh(khoá), mat(người), ten, hinhTay(k), lamTay(k), moBep(k), xay(), than(): về bảng
   * Thân thiết
   */
  constructor(g) {
    this.g = g;
  }
  nghe(b, V) {
    for (const [k, f] of Object.entries(V))
      b.querySelectorAll(`[data-${k}]`).forEach((e) => {
        e.onclick = () => {
          this.g.snd.start();
          f(e.dataset[k]);
        };
      });
  }
  dau(w, nho, ten, L) {
    return `<div class="speaker nhoDau">${this.g.mat(w)}<div><small>${nho}</small><h2>${ten}</h2>${cau(L)}</div></div>`;
  }
  qua(w, q, xong) {
    if (q === 'mau') {
      const [ten, c] = mau(w);
      return `<div class="row ${xong ? 'du' : ''}"><i class="mau nhoMau" style="--c:${c}"></i><span><b>Màu sơn ${ten}</b><small>${xong ? 'Đã có trong cọ sơn, sơn được mọi món' : 'Dùng với cọ sơn trong khay Xây'}</small></span></div>`;
    }
    return `<div class="row ${xong ? 'du' : ''}">${this.g.hinh(`x-${q[0]}`)}<span><b>${q[1] > 1 ? `${q[1]} ${tenNho(q[0])}` : ITEMS[q[0]].vi}</b><small>${xong ? (LOI_MON2[q[0]] ?? 'Đã nằm trong khay Xây') : 'Bày được trong sân trại'}</small></span></div>`;
  }
  mo(w) {
    const { g } = this,
      s = g.S,
      v = viecNho(s, w);
    if (!v) return g.than();
    const C = NHO_CHU[w][v.i],
      ten = g.ten(w);
    const than =
      v.k === 'mang'
        ? Object.entries(v.can)
            .map(([k, n]) => {
              const bep = laBep(k),
                co = daDua(s, w, k),
                kho = coHang(s, k),
                giu = bep ? 0 : (s.order.need?.[k] ?? 0),
                gop = Math.min(n - co, Math.max(0, kho - giu));
              return `<div class="row gop ${co >= n ? 'du' : ''}">${g.hinh(k)}<span><b>${co}/${n} ${tenHang(k)}</b>${vach(co, n)}${co >= n ? '' : bep ? `<small>Trong chạn có ${kho}</small>` : giu && kho ? `<small>Chừa ${Math.min(giu, kho)} cho việc của ${g.ten(s.order.who)}</small>` : ''}</span>${co >= n ? '<em>Đủ</em>' : gop ? `<button class="go" data-dua="${k}">Đưa ${gop}</button>` : bep ? `<button class="go nhat" data-bep="${k}">Vào bếp</button>` : '<button class="go" disabled>Chưa có</button>'}</div>`;
            })
            .join('')
        : (() => {
            const [t, nut, lam] = ta(v, ten),
              can = v.k === 'can',
              co = can ? v.co : v.co,
              n = can ? v.diem : v.n;
            return `<div class="row gop ${v.du ? 'du' : ''}">${HINH[v.k] ? g.hinh(HINH[v.k](v)) : g.hinhTay(lam)}<span><b>${t}</b>${vach(co, n)}<small>${v.du ? 'Xong rồi' : can ? (co ? `Nặng nhất tới giờ: ${kgCua(v.cay, co)}` : 'Chưa gặt từ lúc nhờ') : n > 1 ? `Mới được ${co} trên ${n}` : 'Chưa làm'}</small></span>${v.du ? '<em>Đủ</em>' : nut ? `<button class="go" data-tay="${lam}">${nut}</button>` : ''}</div>${!v.du && MEO[v.k] ? `<p class="phu">${MEO[v.k]}</p>` : ''}`;
          })();
    g.open(
      `${this.dau(w, `${ten} nhờ riêng bạn`, C[0], v.v % 2 ? C[3] : C[1])}${tongLoi(s) ? '' : `<p class="nhoMo">${NHO_MO}</p>`}${than}<h3 class="tieu">Xong thì có</h3>${this.qua(w, v.qua)}<button class="go wide" data-xong ${v.du ? '' : 'disabled'}>${v.du ? `Nghe ${ten} kể` : 'Lúc nào tiện thì làm'}</button><button class="plain" data-than>Thân thiết</button>`,
      (b) =>
        this.nghe(b, {
          dua: (k) => {
            if (!duaNho(s, w, k, laBep(k) ? 0 : (s.order.need?.[k] ?? 0))) return g.snd.no();
            g.snd.go();
            g.snd.pop();
            g.luu();
            const y = g.sheet.scrollTop;
            this.mo(w);
            g.sheet.scrollTop = y;
          },
          bep: (k) => {
            g.snd.pop();
            g.moBep(k);
          },
          tay: (k) => g.lamTay(k),
          than: () => {
            g.snd.tick();
            g.than();
          },
          xong: () => this.xong(w),
        }),
    );
  }
  xong(w) {
    const { g } = this,
      r = xongNho(g.S, w);
    if (!r) return g.snd.no();
    g.luu();
    g.snd.win();
    const C = NHO_CHU[w][r.i];
    g.open(
      `${this.dau(w, `${g.ten(w)} kể lại`, C[0], r.v % 2 ? C[4] : C[2])}${this.qua(w, r.qua, true)}<button class="go wide" data-xay>Mở khay Xây</button><button class="plain" data-ra>Để lát nữa</button>`,
      (b) => this.nghe(b, { xay: () => g.xay(), ra: () => g.sheet.close() }),
    );
  }
  /** Đọc lại mọi chuyện đã nghe của một người. */
  lai(w) {
    const { g } = this,
      n = soLoi(g.S, w);
    g.snd.giay();
    g.open(
      `<div class="speaker nhoDau">${g.mat(w)}<div><small>Chuyện sau mười lăm tim</small><h2>${g.ten(w)}</h2></div></div>${Array.from(
        { length: Math.min(n, 2 * VONG2) },
        (_, q) => {
          const { i, v } = loiNho(w, q),
            C = NHO_CHU[w][i];
          return `<h3 class="tieu">${C[0]}${v ? ', lần sau' : ''}</h3>${cau(v ? C[4] : C[2])}`;
        },
      ).join('')}<button class="plain" data-than>Quay lại</button>`,
      (b) =>
        this.nghe(b, {
          than: () => {
            g.snd.tick();
            g.than();
          },
        }),
    );
  }
}
