// Chỗ nối ba mùa lễ vào trại: hàng ở bảng Hôm nay, nút ở cột trái, và lúc nào thì mới tải phần nặng (hoile.js,
// trangnha.js).
// Tệp này luôn được nạp nên chỉ gọi bảng ngày; ngày thường lễ không tải gì thêm.
import { LE, VIEC_LE, coTrang, dangTrang, leCua, leSap, viecXong } from './lichle.js';
import { tetCua } from './lichtet.js';
import { themHang } from './ngan.js';

/** ?le=tutruong, halloween hay giangsinh: xem trước lễ ở bản thử, giống ?tet=1. Trại chạy theo ngày thật thì bỏ qua. */
const XEM = (() => {
    const m = /[?&]le=([a-z]+)/.exec(globalThis.location?.search ?? '');
    return LE[m?.[1]] ? m[1] : null;
  })(),
  HINH = { tutruong: 'cu', halloween: 'x-bi', giangsinh: 'x-caythong' };
/**
 * g: những thứ HoiLe cần (xem main.js), thêm: mo(s) trại đã tới lúc có lễ chưa; ngay(): ngày thật hôm nay; roi(): sân đang rảnh, đúng trại mình; xem(): trại đang hiện trên màn; nha, phu, vuon; taiBo(bộ), boCua(món); nutE: nút ở cột trái.
 */
export function noiLe(g) {
  let hoi = null,
    tai = null,
    trang = null,
    taiTrang = null,
    t = 1;
  const ngay = (s) => s.that?.ngay ?? g.ngay(),
    dip = (s) => {
      if (!g.mo(s) || (s.tet?.thu && !s.tet.het)) return null;
      if (s.that) return tetCua(s.that.ngay) ? null : leCua(s.that.ngay);
      const T = s.le,
        L = leCua(ngay(s));
      if (T?.thu && (viecXong(s, T.k, T.nam) < VIEC_LE || s.day <= T.cuoi) && !(XEM && XEM !== T.k))
        return { id: T.k, nam: T.nam };
      return XEM ? { id: XEM, nam: 0 } : L && viecXong(s, L.id, L.nam) < VIEC_LE ? L : null;
    };
  const sap = (s) => (g.mo(s) && !g.khach() && !dip(s) && !tetCua(ngay(s)) ? leSap(ngay(s)) : null),
    mau = (s) => (g.khach() ? [] : Object.keys(LE).filter((id) => coTrang(s, id)));
  const nut = (v) => {
    const e = g.nutE;
    e.hidden = !v;
    if (!v) return;
    if (e.dataset.le !== v.id) {
      e.dataset.le = v.id;
      e.setAttribute('aria-label', v.chu);
      e.innerHTML = `${g.hinh(HINH[v.id])}<span>Lễ</span>`;
    }
    e.classList.toggle('goi', v.goi);
  };
  function moLe() {
    const s = g.S(),
      L = g.roi() && dip(s);
    if (!L) return null;
    if (hoi) {
      if (!s.that && !hoi.h && hoi.moThu(s, L)) g.luu();
      return null;
    }
    return (tai ??= Promise.all([
      import('./hoile.js'),
      import('./le.js'),
      L.id === 'giangsinh' ? g.taiBo(g.boCua('caythong')) : 0,
    ])
      .then(([{ HoiLe }, { moThuLe }]) => {
        hoi = new HoiLe({ ...g, nut });
        hoi.moThu = (q, l) => moThuLe(q, l.id, l.nam);
        if (!s.that && hoi.moThu(s, L)) g.luu();
      })
      .catch((e) => {
        console.warn('chưa mở được mùa lễ', e);
        setTimeout(() => {
          tai = null;
        }, 20000);
      }));
  }
  /** Nhà của trại đang hiện treo gì thì treo nấy, kể cả trại bạn. */
  function treo() {
    const id = dangTrang(g.xem());
    if (trang) trang.dat(id);
    else if (id)
      taiTrang ??= import('./trangnha.js')
        .then(({ TrangNha }) => {
          trang = new TrangNha(g);
          treo();
        })
        .catch((e) => {
          console.warn('chưa treo được đồ lễ', e);
          setTimeout(() => {
            taiTrang = null;
          }, 20000);
        });
  }
  const mo = () => hoi?.mo(),
    bangTrang = () => import('./hoile.js').then((m) => m.bangTrang(g)).catch((e) => console.warn(e));
  g.nutE.onclick = () => {
    g.snd.start();
    void mo();
  };
  const le = () => (g.khach() ? null : hoi?.h);
  themHang({
    ma: 'le',
    ngan: 'lam',
    thu: 5,
    ve: () => {
      const h = le();
      return h
        ? {
            hinh: HINH[h.id],
            ten: LE[h.id].ten,
            nho: h.viec
              ? `${h.viec.ten}. Đã xong ${h.b} trên ${VIEC_LE} việc`
              : h.b >= VIEC_LE
                ? 'Xong đủ bảy việc, hẹn sang năm'
                : `Đã xong ${h.b} trên ${VIEC_LE} việc, mai có việc mới`,
          }
        : null;
    },
    du: () => !!le() && !!hoi?.coLam,
    mo,
  });
  themHang({
    ma: 'leSap',
    ngan: 'tuan',
    thu: 5,
    ve: (s) => {
      const q = sap(s);
      return q
        ? {
            hinh: HINH[q.id],
            ten: q.con === 1 ? `Mai là ${LE[q.id].nut}` : `Còn ${q.con} ngày nữa tới ${LE[q.id].nut}`,
            nho: LE[q.id].sap,
            nut: 'Nghe',
          }
        : null;
    },
    mo: () => {
      const q = sap(g.S());
      g.sheet.close();
      if (q) g.hint(`${LE[q.id].nut} dài tám ngày, mỗi ngày một việc nhỏ, làm bù được hết.`, 6);
    },
  });
  themHang({
    ma: 'leTrang',
    ngan: 'duong',
    thu: 90,
    ve: (s) => {
      const L = mau(s),
        id = dangTrang(s);
      return L.length
        ? {
            hinh: HINH[id ?? L[0]],
            ten: 'Trang hoàng nhà',
            nho: id ? `Đang treo: ${LE[id].trang}` : `Đang có ${L.length} kiểu cất trong kho`,
            nut: 'Chọn',
          }
        : null;
    },
    mo: bangTrang,
  });
  return {
    get h() {
      return le();
    },
    get canLun() {
      return !g.khach() && !!hoi?.canLun;
    },
    get d3() {
      return hoi?.d3;
    },
    mo,
    bangTrang,
    get hoi() {
      return hoi;
    },
    get trang() {
      return trang;
    },
    pins: () => hoi?.pins(),
    cho: () => (g.khach() ? [] : (hoi?.d3.cho() ?? [])),
    bam: (k) => hoi?.bam(k),
    update(dt, clock, night) {
      if ((t -= dt) < 0) {
        t = 1;
        void moLe();
        treo();
      }
      hoi?.update(dt, clock, night);
      trang?.update(clock, night);
    },
  };
}
