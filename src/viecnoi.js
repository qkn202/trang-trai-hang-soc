// Nối việc ở phố (viecpho.js) và lời nhờ riêng của bạn thân (than2.js) vào trại: hàng trong thẻ Hôm nay, dấu nhỏ trên
// đầu người đang nhờ, mốc gọi mưa, chụp ảnh, gặt. Bảng và chữ nằm ở tệp nạp lười.
import { ngayTrai } from './cap.js';
import { themHang } from './ngan.js';
import { ITEMS, center, tenNho } from './rules.js';
import { baoCan, baoChup, baoMua, dangNho, moNho, soatNho, tongLoi, viecNho } from './than2.js';
import { MON_PHO, duPho, moPho, phoMo, phoNay, soPho, xongMay } from './viecpho.js';

/** [tên tiệm, khoá ảnh của người nói] */
export const TIEM_TEN = {
  bacaychoi: ['Ba Cây Chổi', 'hog-bacaychoi'],
  keo: ['Công tước Mật', 'keo'],
  buucuc: ['Bưu cục cú', 'percy'],
  sach: ['Sách cũ và mới', 'hermione'],
  gion: ['Tiệm Giỡn', 'fred'],
  gievui: ['Áo chùng Giẻ Vui', 'fleur'],
};
/** Còn mấy ngày nữa thì sang tuần mới. */
export const conTuan = (s) => 7 - ((((ngayTrai(s) - 2) % 7) + 7) % 7);
const BONG =
  '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 5h22q3 0 3 3v11q0 3-3 3H17l-5 7-1-7H5q-3 0-3-3V8q0-3 3-3Z" fill="#fff6dc" stroke="#6b3f1c" stroke-width="2.200" stroke-linejoin="round"/><path d="M16 19C6 13 11 7 16 11c5-4 10 2 0 8Z" fill="#c9472c"/></svg>';

/**
 * g: S, khach(), ranh(), che(): lúc không được hiện dấu, hint, luu, ten(w), dau(w), thay(w): người đó đang đứng ngoài
 * sân, toScreen, moPho(), moNho(w), xemNho()
 */
export function noiViecMoi(g) {
  let t = 0,
    lon = {},
    chu = null;
  const dau = {},
    co = () => !g.khach();
  themHang({
    ma: 'viecPho',
    ngan: 'tuan',
    thu: 40,
    du: (s) => duPho(s) || (!!s.vp && !s.vp.xem),
    mo: () => g.moPho(),
    ve: (s) => {
      const p = co() && phoNay(s);
      if (!p) return null;
      const [ten, hinh] = TIEM_TEN[p.t],
        n = conTuan(s);
      return {
        hinh,
        ten: `${ten} nhờ ba việc`,
        nho: duPho(s) ? 'Xong cả rồi, ghé nhận quà nhé' : `Xong ${xongMay(s)} trên 3, tuần này còn ${n} ngày`,
        nut: duPho(s) ? 'Nhận' : 'Xem',
      };
    },
    ghim: { p: (s) => xongMay(s) / 3, chu: (s) => `${xongMay(s)} trên 3`, xong: (s) => !!s.vp?.xong },
  });
  themHang({
    ma: 'loiNho',
    ngan: 'duong',
    thu: 40,
    du: (s) => dangNho(s).some((w) => viecNho(s, w).du),
    mo: () => g.xemNho(),
    ve: (s) => {
      const L = co() ? dangNho(s) : [];
      if (!L.length) return null;
      const du = L.filter((w) => viecNho(s, w).du);
      return {
        hinh: du[0] ?? L[0],
        ten: L.length > 1 ? `${L.length} người bạn có lời nhờ riêng` : `${g.ten(L[0])} có lời nhờ riêng`,
        nho: du.length
          ? `Xong việc của ${g.ten(du[0])} rồi, ghé nghe chuyện nhé`
          : 'Không hẹn ngày, lúc nào tiện thì làm',
        nut: du.length ? 'Nghe' : 'Xem',
      };
    },
  });
  const du = (L) => {
    if (!L.length) return;
    g.luu();
    setTimeout(() => g.hint(`Xong việc ${g.ten(L[0])} nhờ rồi. Chạm vào ${g.ten(L[0])} để nghe chuyện.`, 5), 1500);
  };
  return {
    /** Mỗi khung hình: đặt dấu lên đầu người đang nhờ. Mỗi giây: xem có ai vừa nhờ, việc nào vừa xong. */
    khung(dt) {
      const s = g.S;
      if ((t -= dt) < 0 && co()) {
        t = 1;
        if (g.ranh()) {
          const dauTien = !s.vp,
            lanDau = !s.than2,
            moi = moPho(s),
            w = moNho(s);
          if (moi || w) g.luu();
          if (moi && dauTien)
            g.hint(
              `Phố Hogsmeade bắt đầu nhờ việc. ${TIEM_TEN[s.vp.tiem][0]} mở hàng trước, xem ở thẻ Hôm nay của Sổ trại nhé.`,
              7,
            );
          else if (w && lanDau) g.hint(`${g.ten(w)} có chuyện muốn nhờ riêng bạn. Chạm vào ${g.ten(w)} để nghe.`, 7);
        }
        du(soatNho(s));
      }
      const L = co() && !g.che() ? dangNho(s).filter(g.thay) : [];
      for (const w of L) {
        const [x, y] = g.toScreen(...g.dau(w));
        let e = dau[w];
        if (!e) {
          e = dau[w] = document.createElement('button');
          e.className = 'dauNho';
          e.innerHTML = BONG;
          e.setAttribute('aria-label', `${g.ten(w)} có lời nhờ riêng`);
          e.onclick = () => g.moNho(w);
          g.hop.prepend(e);
        }
        /* hai cột nút ở nửa dưới hai bên: dấu lọt vào đó thì giấu đi, không nằm lấp sau nút */
        const le = y > innerHeight * 0.45 ? 96 : 24,
          hien = x > le && x < innerWidth - le && y > (innerHeight < 500 ? 74 : 90) && y < innerHeight - 120;
        if (e.hidden === hien) e.hidden = !hien;
        if (hien) e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
        const d = viecNho(s, w).du;
        if (e.du !== d) {
          e.du = d;
          e.classList.toggle('du', d);
        }
      }
      for (const w in dau) if (!L.includes(w) && !dau[w].hidden) dau[w].hidden = true;
    },
    /** Chạm vào người đang nhờ thì mở lời nhờ luôn. */
    cham(w) {
      if (!co() || !dangNho(g.S).includes(w)) return false;
      g.moNho(w);
      return true;
    },
    sapMua() {
      lon = {};
      for (const p of g.S.plots) if (p.crop && p.g < 1) lon[p.crop] = (lon[p.crop] ?? 0) + 1;
    },
    mua(tot) {
      if (co()) du(baoMua(g.S, tot, lon));
    },
    can(cay, d) {
      if (co() && d) du(baoCan(g.S, cay, d));
    },
    /** ds: những gì chụp được. k: khung ngắm { x, y, c } trên màn hình. */
    chup(ds, k) {
      if (!co() || !dangNho(g.S).length) return;
      const mon = g.S.do
        .filter((o) => {
          const [x, z] = center(ITEMS[o.k], o),
            [a, b] = g.toScreen(x, 0.5, z);
          return Math.max(Math.abs(a - k.x), Math.abs(b - k.y)) < k.c / 2;
        })
        .map((o) => o.k);
      du(baoChup(g.S, ds, mon));
    },
    /** Chạm vào món riêng đang bày ở sân. */
    chamMon(k) {
      if (!/^(vp|th)_/.test(k)) return false;
      void (chu ??= Promise.all([import('./viecphochu.js'), import('./than2chu.js')])).then(
        ([a, b]) => g.hint({ ...a.LOI_MON, ...b.LOI_MON2 }[k] ?? ITEMS[k].vi, 5),
        () => {
          chu = null;
        },
      );
      return true;
    },
    /** Hàng đứng đầu bảng Thân thiết. */
    theNho(hinh) {
      const s = g.S,
        L = co() ? dangNho(s) : [];
      return L.map((w) => {
        const d = viecNho(s, w).du;
        return `<button class="row dt ${d ? 'du' : ''}" data-nho="${w}">${hinh(w)}<span><b>${g.ten(w)} có lời nhờ riêng</b><small>${d ? 'Xong rồi, ghé nghe chuyện nhé' : 'Lúc nào tiện thì làm, không hẹn ngày'}</small></span><em>${d ? 'Nghe' : 'Xem'}</em></button>`;
      }).join('');
    },
    nutNgheLai(w) {
      const n = g.S.than2?.ai?.[w]?.[0] ?? 0;
      return n ? `<button class="plain" data-nghelai="${w}">Nghe lại ${n} chuyện sau này</button>` : '';
    },
    so: () => ({ pho: soPho(g.S), nho: tongLoi(g.S), mo: phoMo(g.S), mon: MON_PHO.map(tenNho) }),
  };
}
