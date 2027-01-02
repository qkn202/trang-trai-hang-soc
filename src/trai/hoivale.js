// Hội Tết, sinh vật huyền bí, mùa lễ trong năm
import * as R from '../rules.js';
import { SPOT } from '../world.js';
import { boCua } from '../bo.js';
import { SoTrai } from '../sotrai.js';
import * as L5 from '../laigiong.js';
import { moSoGiong } from '../sogiong.js';
import { LOI_TET, tetCua } from '../lichtet.js';
import * as TL from '../thula.js';
import * as A from '../albumanh.js';
import * as BB from '../banbe.js';
import { noiLe } from '../noile.js';
import { chung, goi } from './chung.js';
import { $, mang, S, cuaMinh, save } from './trangthai.js';
import { scene, icon, moi, W, vuon, nav, owl, bits, gioNay, sinh, datMoi, smoke, snd, nhaCua, bay } from './canh.js';
import { view, oTrai, shake, quay, thaMay, toScreen } from './mayquay.js';
import { pic, hint, TEN, VIEC, hinhViec, needRow, num, fly } from './giaodien.js';
import { pinCho, pin, sheet } from './bongbong.js';
import { open } from './bang.js';
import { bao, openOrder } from './bangdon.js';
import { openOven } from './banglo.js';
import { lamTay, openHoi } from './banghoi.js';
import { G, GIOI, TEN_BANG, hangDoi, dien } from './diencanh.js';
import { tro } from './trochoi.js';
import { moTuan, moCan, moSo } from './socan.js';
import { TIM, moThan } from './giaodon.js';
import { dua } from './goimua.js';
import { xay } from './xay.js';
import { act, nhinToi, lamViec, SO5 } from './ruong.js';
import { taiBo, mayAnh } from './chupanh.js';
import { xongLang, moCuoi, xongCuoi } from './damcuoi.js';
import { hogBang, chuan, xemCho } from './hogsmeade.js';
import { hinhBang, luuBang, bangNhom, thamBan } from './thambanbe.js';

/* ---------- hội Tết ---------- */
/** Tới dịp Tết mới tải phần này (hoitet.js và hai bộ hình). Bản thử mở sớm được bằng ?tet=1. */
const TET_XEM = /[?&]tet=1\b/.test(location.search);
chung.hoiTet = null;
chung.tetT = 1;
let tetTai = null;
chung.khachTet = null;
/**
 * Có người ghé trại mình trong dịp Tết: người đầu tiên trong ngày tính là xông đất. Hội chưa tải xong thì nhớ tên lại.
 */
export function khachXongDat() {
  if (chung.khachTet && chung.hoiTet?.h && !chung.khach && !chung.dang && oTrai()) {
    chung.hoiTet.khachToi(chung.khachTet);
    chung.khachTet = null;
  }
}
/* ---------- sinh vật huyền bí (thula.js) ---------- */
/** Hình, lời và bảng của chúng chỉ tải khi trại đã có, hoặc sắp có, con đầu tiên. */
chung.thuLa = null;
chung.thuBang = null;
export let thuTai = null;
export function taiThuLa() {
  return (thuTai ??= goi.dayDu
    .then(() => Promise.all([import('../thula3d.js'), import('../thulabang.js')]))
    .then(([a, b]) => {
      chung.thuLa = new a.ThuLa(scene, {
        nav,
        S: () => S,
        bits,
        snd,
        xe: () => datMoi.xeO,
        rung: (v) => {
          if (!chung.calm) shake.v = v;
        },
      });
      chung.thuBang = new b.BangThu({
        get S() {
          return S;
        },
        open,
        sheet,
        snd,
        hint,
        icon: (k) => icon[k],
        ten: (k) => TEN[k],
        tim: TIM,
        thuLa: () => chung.thuLa,
        luu: () => {
          chung.drawn = '';
          save();
        },
        veSo: () => soTrai.mo('suu'),
      });
    })
    .catch((e) => {
      console.warn('chưa tải được mấy con vật', e);
      setTimeout(() => {
        thuTai = null;
      }, 20000);
    }));
}
/** Một con mới tới, hoặc một chuyện mới của con đang ở: diễn cảnh rồi ghi sổ. */
export async function xemThuLa() {
  if (chung.dang || chung.khach) return;
  await taiThuLa();
  const c = TL.thuDen(S),
    k = c ? null : TL.chuyenThu(S),
    con = c ?? k?.con;
  if (!con || !chung.thuLa || chung.dang) return;
  try {
    await chung.thuLa.tai(con.id);
  } catch {
    hint('Chưa tải được hình, thử lại sau nhé.', 4);
    return;
  }
  G.thuDien = { con, i: c ? 0 : k.i };
  await dien('sv');
  chung.thuLa.het();
  if (c) {
    if (!TL.nhanThu(S, con.id)) return;
    save();
    chung.drawn = '';
    snd.win();
    hangDoi.them('con', () => {
      chung.thuBang.moThu(con.id, { moi: true });
      return true;
    });
    chung.trT = 0.3;
    return;
  }
  const r = TL.xemThu(S, con.id);
  if (!r) return;
  save();
  chung.drawn = '';
  snd.win();
  hint(`Có ${r.qua[1]} ${R.tenNho(r.qua[0])} trong khay Xây. ${con.ten} được thêm một tim.`, 5);
}
/** Chạm vào con vật: đói thì mở thẻ cho ăn, no rồi thì vuốt. */
export function chamThu(id) {
  snd.start();
  if (!chung.khach && TL.chuyenThu(S)?.con.id === id) {
    void xemThuLa();
    return;
  }
  chung.thuLa.chao(id);
  if (!chung.khach && TL.duAn(S, id)) chung.thuBang.moThu(id);
  else hint(chung.thuBang.vuot(id), 3.5);
}
const dipTet = (s) =>
  R.daMo(s, 'tet', s.tet) &&
  ((!!s.tet && !s.tet.het) ||
    (s.that ? !!tetCua(s.that.ngay) : !s.tet?.het && (TET_XEM || !!tetCua(R.ngayThat(gioNay())))));
export function moTet() {
  const s = cuaMinh();
  if (!chung.san || chung.dang || chung.khach || !dipTet(s)) return;
  return (tetTai ??= Promise.all([import('../hoitet.js'), import('../tet.js'), taiBo('tetqua'), taiBo('tet')])
    .then(([{ HoiTet }, { moThu }]) => {
      if (!s.that && moThu(s, tetCua(R.ngayThat(gioNay()))?.nam ?? 2027)) save();
      chung.hoiTet = new HoiTet({
        san: {
          scene,
          vuon,
          bits,
          nav,
          smoke,
          get snd() {
            return snd;
          },
          calm: () => chung.calm,
        },
        S: cuaMinh,
        khach: () => !!chung.khach,
        gio: () => gioNay(),
        calm: () => chung.calm,
        dangCanh: () => !!chung.dang || !!view.film || !oTrai(),
        ranh: () =>
          chung.san &&
          oTrai() &&
          !sheet.open &&
          !mayAnh.on &&
          !chung.dang &&
          !xay.on &&
          !view.film &&
          !dua.on &&
          !chung.dangBan &&
          !act.kind &&
          !chung.nghiTro &&
          !chung.khach,
        open,
        sheet,
        snd,
        hint,
        bao,
        luu: luuBang,
        hinh: pic,
        ten: (k) => TEN[k],
        needRow,
        pin,
        than: () => $('#sheetBody'),
        dien,
        tuMo: (k, f) => {
          hangDoi.them(k, f);
          chung.trT = 0.3;
        },
        daMo: () => hangDoi.dung(),
        bay: () => bay(xay.cam?.ref),
        nhin: (x, z, d) => nhinToi(x, z, d),
        no: (x, y, z, n) =>
          bits.burst(x, y, z, n, ['#ff5a3c', '#ffd35a', '#fff1d6', '#c8281e'], {
            up: 3,
            out: 1.6,
            size: 0.05,
            life: 1.3,
            g: 3.4,
          }),
        so: (p, a, b) => {
          const [x, y] = toScreen(...p);
          num(x, y, a, b);
        },
        choMolly: () => [SPOT.molly.x - 1.3, 2.7, SPOT.molly.z + 0.5],
        coBan: () => R.daMo(S, 'floo', S.ban) && (!mang || !!mang.ban),
        moBan: () => void thamBan.mo(),
        coNhom: () => !!(bangNhom && cuaMinh().nhom),
        moNhom: () => void thamBan.mo('nhom'),
        doiAo: () => {},
        bayMon: (k) => {
          xay.open();
          if (k) xay.lay(k);
        },
        moAnh: (dich) => mayAnh.mo(dich),
        tuHop: (x, z) => sinh.tuHop(x, z),
        vietNet: moNet,
        nut: nutTet,
      });
    })
    .catch((e) => {
      console.warn('chưa mở được hội Tết', e);
      setTimeout(() => {
        tetTai = null;
      }, 20000);
    }));
}
/** Nút Tết ở cột trái chỉ có trong mười bốn ngày hội. */
function nutTet(v) {
  const e = $('#tet');
  e.hidden = !v;
  snd.tet = !!v;
  if (!v) return;
  e.classList.toggle('goi', v.goi);
  e.classList.toggle('qua', v.qua);
}
$('#tet').onclick = () => chung.hoiTet?.mo();
/** Ba mùa lễ trong năm (noile.js): chỉ tải phần nặng khi đang có lễ hay khi nhà có treo đồ lễ. */
export const muaLe = noiLe({
  san: {
    scene,
    bits,
    nav,
    get snd() {
      return snd;
    },
    calm: () => chung.calm,
  },
  S: cuaMinh,
  xem: () => S,
  khach: () => !!chung.khach,
  calm: () => chung.calm,
  mo: (s) => R.daMo(s, 'tet', s.le),
  ngay: () => R.ngayThat(gioNay()),
  roi: () => chung.san && !chung.dang && !chung.khach,
  ranh: () =>
    chung.san &&
    oTrai() &&
    !sheet.open &&
    !mayAnh.on &&
    !chung.dang &&
    !xay.on &&
    !view.film &&
    !dua.on &&
    !chung.dangBan &&
    !act.kind &&
    !chung.nghiTro &&
    !chung.khach,
  open,
  sheet,
  get snd() {
    return snd;
  },
  hint,
  luu: luuBang,
  hinh: pic,
  ten: (k) => TEN[k],
  needRow,
  pin,
  dien,
  tuMo: (k, f) => {
    hangDoi.them(k, f);
    chung.trT = 0.3;
  },
  daMo: () => hangDoi.dung(),
  taiBo,
  boCua,
  vuon,
  nha: W.nha,
  mai: moi.mai,
  phu: nhaCua.phu,
  nutE: $('#le'),
  cu: () => owl.fly(),
  bay: () => bay(xay.cam?.ref),
  nhin: (x, z, d) => nhinToi(x, z, d),
  vietNet: moNet,
  lamTay: (k) =>
    k === 'gat' ? (sheet.close(), nhinToi(...G.ruong()), hint('Giống nào gặt cũng được tính.', 4)) : lamTay(k),
  so: (p, a, b) => {
    const [x, y] = toScreen(...p);
    num(x, y, a, b);
  },
  choMolly: () => [SPOT.molly.x - 1.3, 2.7, SPOT.molly.z + 0.5],
  hoi: () => R.hoiNay(S),
  moHoi: () => openHoi(),
  son: (id) => soTrai.g.sonNha(['m', id]),
  bayMon: (k) =>
    taiBo(boCua(k)).then(() => {
      xay.open();
      xay.lay(k);
    }),
  ngamNha: () => {
    quay(SPOT.nha.x + 0.4, 3, SPOT.nha.z, chung.calm ? view.d : 19);
    setTimeout(thaMay, 4200);
  },
});
function chamTet(x, z) {
  const o = S.do
    .filter((q) => R.ITEMS[q.k].ky === 'tet')
    .map((q) => [q, R.center(R.ITEMS[q.k], q)])
    .sort((a, b) => Math.hypot(a[1][0] - x, a[1][1] - z) - Math.hypot(b[1][0] - x, b[1][1] - z))[0]?.[0];
  if (o?.k === 'neu' && chung.hoiTet?.h && !chung.khach) chung.hoiTet.neu();
  else if (o) hint(LOI_TET[o.k], 4);
}
/** Vẽ một nét đũa theo mẫu net rồi gọi xong: câu đối Tết của Ginny. */
function moNet(net, loi, xong) {
  if (chung.dang || dua.on) return;
  const cu = $('#phepLoi').textContent;
  xay.close();
  $('#hint').classList.remove('on');
  chung.hintT = 0;
  $('#phepLoi').textContent = loi;
  document.body.classList.add('phep');
  snd.phep();
  dua.open({
    net,
    tay: () => {
      snd.start();
      snd.tick();
    },
    hut: () => {
      snd.no();
      $('#phepLoi').textContent = `Gần đúng rồi, vẽ theo vệt sáng nhé. ${loi}`;
    },
    xong: () => {
      document.body.classList.remove('phep');
      $('#phepLoi').textContent = cu;
      xong();
    },
  });
}
export const soTrai = new SoTrai({
  get S() {
    return S;
  },
  tet: () => (chung.khach ? null : chung.hoiTet?.h),
  moTet: () => chung.hoiTet?.mo(),
  moTuan: () => moTuan(),
  moDangKy: () => goi.moDangKy(),
  khoeHuy: () => goi.G.phao(2),
  tetGoi: () => $('#tet').classList.contains('goi'),
  choXem: () =>
    hangDoi.cho().map((k) => {
      const [ai, ten] = GIOI[k] ?? TEN_BANG[k] ?? ['molly', 'Chuyện mới'];
      return { k, ai, ten };
    }),
  moSach: () => void moSo(() => soTrai.mo('suu')),
  moChoXem: () => {
    const k = hangDoi.cho()[0];
    sheet.close();
    if (k) hangDoi.mo(k);
  },
  open,
  sheet,
  snd,
  hint,
  icon: (k) => icon[k],
  ten: (w) => TEN[w ?? 'molly'],
  luu: () => {
    chung.drawn = '';
    chung.capVe = null;
    save();
  },
  gio: () => gioNay(),
  chuan,
  xem: xemCho,
  phat: (...a) => goi.moKhu(...a),
  khoiCong: (...a) => goi.khoiCong(...a),
  moCuoi: () => moCuoi(),
  xongCuoi: () => xongCuoi(),
  xongLang: (r) => void xongLang(r),
  moHog: () => hogBang.moQuan(),
  bep: hinhBang,
  moBep: (k) => hogBang.moBep(k),
  moXuong: () => hogBang.moXuong(),
  moTau: () => hogBang.moTau(),
  moNam: () => hogBang.moNam(),
  moTin: () => goi.moTin(),
  nhom: () => (S.ban && bangNhom ? bangNhom : null),
  moNhom: () => void thamBan.mo('nhom'),
  flooKhay: () => (!mang || !!mang.ban) && BB.flooKhay(S),
  datFloo: () => {
    sheet.close();
    xay.open();
    xay.lay('lofloo');
  },
  pinCho: () => pinCho,
  moThan: () => moThan(),
  moThu: () => taiThuLa().then(() => chung.thuBang?.moSo()),
  moDon: () => openOrder(),
  moCan: () => moCan(),
  lamTay: (k) => lamTay(k),
  tenTay: (k) => VIEC[k],
  hinhTay: (k) => hinhViec(k),
  moTro: () => tro.danhSach(),
  moLo: (o) => openOven(o),
  ngamSao: () => {
    sheet.close();
    const o = S.do.find((q) => q.k === 'kinhthienvan');
    if (!o) {
      xay.open();
      if (R.stock(S, 'kinhthienvan') > 0) xay.lay('kinhthienvan');
      hint('Kính thiên văn đây. Chọn chỗ trống rồi bấm Đặt nhé.', 5);
      return;
    }
    const [a, c] = R.center(R.ITEMS.kinhthienvan, o);
    quay(a, 0.8, c, view.d * 0.45);
    setTimeout(thaMay, 2600);
    hint(goi.VUI.kinhthienvan(), 4.5);
  },
  album: () => mayAnh.album(),
  giong: () => moSoGiong(SO5),
  chupDuoc: () => A.anhDuoc(S),
  lamViec,
  sonNha: (c) => {
    xay.son('nha');
    if (c) {
      xay.ao.doiLoai(c[0]);
      const e = xay.khay.querySelector(`[data-ao="${c[1]}"]`);
      if (e) xay.khay.scrollLeft = e.offsetLeft - xay.khay.clientWidth / 2 + e.offsetWidth / 2;
    }
  },
  daChonQua: (q) => {
    const b = $('#trai').getBoundingClientRect(),
      x = b.left + b.width / 2,
      y = b.bottom;
    if (q.phan) {
      num(x, y + 70, `+${q.phan}`, 'phân bò');
      fly('phan', x, y, '[data-seed=phan]', q.phan);
    } else if (q.mon) hint(`Nhận ${q.ten}. Mở Xây để bày trong sân.`, 4.5);
    else if (q.giong) hint(`Thêm 1 phấn cho ${L5.GIONG[q.giong][2].toLowerCase()}!`, 4.5);
  },
});
/* cho các phần nạp trước gọi tới */
Object.assign(goi, { taiThuLa, chamThu, muaLe, chamTet, soTrai });
