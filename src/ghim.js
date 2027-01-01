// Ghim một mục tiêu ra màn hình chính: đang ghim gì, đã đi được bao xa, còn thiếu gì, xong hay quá hẹn chưa. Hàm thuần,
// không phát gì cả; thẻ nhỏ và nút ghim ở theghim.js.
// s.ghim: vắng mặt khi chưa ghim lần nào, null khi đã gỡ, hoặc { k, n, d }. k: 'loại:món'. n: con số lúc ghim (số
// chặng, số tuần, số món đang có), dùng để biết đã xong chưa. d: hàng của phần khác đã từng nhận được (xem hang).
import { CHUONG1, GOODS, ITEMS, NHA_MUA, coKhu, doDai, duGio, hoiNay, priceOf, soMon } from './rules.js';
import {
  CAP_BAN_XE,
  DAT_MO,
  LON,
  XE,
  capCua,
  capMo,
  changKe,
  conXu,
  coXe,
  daGop,
  daMua,
  doanLon,
  gioTrai,
  hangXe,
  moRong,
  muaDuoc,
  tenChang,
  thieu,
  tuanTrai,
  xayDuoc,
} from './cap.js';
import {
  CUOI,
  buocCuoi,
  chang,
  choCap,
  conNgay,
  daGopCuoi,
  duCuoi,
  thieuCuoi,
  viecCuoi,
  xongDuoc,
} from './chuongbon.js';
import { CHANG5, buoc5, chang5, conNgay5, daGop5, du5, thieu5, thuCan5, viec5, xongDuoc5 } from './hogluat.js';
import { TEN_CHUONG } from './hogchuong.js';
import { LANG, daGopLang, donLang, duLang, soLang, thieuLang } from './donlang.js';
import { SUAT, coBep, coHang, monQuan, quanXong, tenBep, tuanTrai as tuanBep } from './bepluat.js';
import { MOCSAO, tongSao } from './luattro.js';
import { hangCua } from './ngan.js';

/** Món bán bằng Sickle từ giá này trở lên thì ghim được để dành tiền. */
const DAT_TIEN = 1_000;
const giaMon = (s, k) => XE[k] ?? priceOf(s, k);
const co1 = (o, k) => Object.hasOwn(o, k),
  nguyen = (v) => Math.max(0, Math.floor(Number(v) || 0)),
  so = (n) => Math.round(n).toLocaleString('vi-VN'),
  cho = (n) => Math.max(0, Math.min(1, n || 0));
/** Phần đã góp của một danh sách hàng, cộng việc tay và số thư nếu có. */
const phan = (need, daCo, ...them) => {
  const L = [
    ...Object.entries(need ?? {}).map(([g, n]) => cho(daCo(g) / n)),
    ...them.filter(Boolean).map((v) => cho(v.co / v.n)),
  ];
  return L.length ? L.reduce((a, b) => a + b, 0) / L.length : 1;
};
/** Trừ hàng đang có trong kho: còn lại là thứ phải làm thêm. */
const phaiLam = (s, th) =>
  Object.fromEntries(
    Object.entries(th)
      .map(([g, n]) => [g, n - Math.max(0, coHang(s, g))])
      .filter(([, n]) => n > 0),
  );
/** Chữ ngắn dưới tên: thiếu hàng thì để thẻ vẽ hình món, không thì một câu. */
const gop = (s, th, xong) => {
  const mon = phaiLam(s, th),
    con = Object.keys(mon).length;
  return con ? { mon } : Object.keys(th).length ? { chu: 'Góp được', du: true } : xong;
};
const ngayNua = (n) => `Còn ${n} ngày`;

/**
 * Mỗi loại mục tiêu: co(s, k): lúc này ghim được không. goc(s, k): con số ghi lại lúc ghim. xong(s, k, n): tới nơi chưa. qua(s, k, n): hết hẹn mà chưa xong.
 * ve(s, k, n, g): { hinh, ten, p (0 tới 1), chu (câu ngắn), mon (hàng còn thiếu), xu (Sickle còn thiếu), du (bấm vào là làm được ngay) }.
 */
export const LOAI = {
  lon: {
    co: (s, k) => co1(LON, k) && moRong(s),
    goc: doanLon,
    xong: (s, k, n) => doanLon(s, k) > n,
    ve: (s, k, n, g) => {
      const d = LON[k],
        c = changKe(s, k),
        t = s.tho,
        r = { hinh: k, ten: d.vi, nho: tenChang(s, k) };
      if (t?.k === k) {
        const nay = gioTrai(s, g?.gio ?? 0),
          het = nay >= t.den;
        return {
          ...r,
          p: cho((nay - t.tu) / (t.den - t.tu)),
          chu: het ? 'Xong rồi' : s.that ? `Còn ${doDai((t.den - nay) / 1000)}` : 'Đang xây',
        };
      }
      if (capMo(s) < d.cap) return { ...r, p: cho(capMo(s) / d.cap), chu: `Chờ cấp ${d.cap}` };
      const th = thieu(s, k),
        xu = Math.max(0, conXu(s, k) - s.xu),
        p = (phan(c.need, (g2) => daGop(s, k, g2)) + cho(1 - conXu(s, k) / c.xu)) / 2;
      return {
        ...r,
        p,
        ...(Object.keys(th).length
          ? gop(s, th)
          : xu
            ? { xu }
            : t
              ? { chu: 'Chờ thợ' }
              : { chu: 'Gọi thợ', du: xayDuoc(s, k) }),
      };
    },
  },
  dat: {
    co: (s, k) => co1(DAT_MO, k) && moRong(s) && !coKhu(s, k),
    goc: () => 0,
    xong: (s, k) => coKhu(s, k),
    ve: (s, k) => {
      const d = DAT_MO[k],
        r = { hinh: { ao: 'dautay', doi: 'x-cuu', sau: 'x-luong', rung: 'sam' }[k], ten: d.vi },
        xu = Math.max(0, conXu(s, k) - s.xu);
      return capMo(s) < d.cap
        ? { ...r, p: cho(capMo(s) / d.cap), chu: `Chờ cấp ${d.cap}` }
        : { ...r, p: cho(1 - xu / d.xu), ...(xu ? { xu } : { chu: 'Mở được', du: true }) };
    },
  },
  cuoi: {
    co: (s) => !!chang(s),
    goc: buocCuoi,
    xong: (s, k, n) => buocCuoi(s) > n,
    ve: (s) => {
      const c = chang(s),
        v = viecCuoi(s),
        cap = choCap(s),
        ngay = conNgay(s);
      return {
        hinh: c.who,
        ten: c.ten,
        p: phan(c.need, (g) => daGopCuoi(s, g), v),
        ...(v && !v.du && !Object.keys(phaiLam(s, thieuCuoi(s))).length
          ? { tay: [v.k, v.n - v.co] }
          : gop(
              s,
              thieuCuoi(s),
              duCuoi(s) && cap
                ? { chu: `Chờ cấp ${cap}` }
                : ngay
                  ? { chu: ngayNua(ngay) }
                  : { chu: 'Xem ngay', du: xongDuoc(s) },
            )),
      };
    },
  },
  hog: {
    co: (s) => !!chang5(s),
    goc: buoc5,
    xong: (s, k, n) => buoc5(s) > n,
    ve: (s) => {
      const c = chang5(s),
        v = viec5(s),
        t = thuCan5(s),
        ngay = conNgay5(s),
        L = CHANG5.filter((q) => q.ch === c.ch);
      return {
        hinh: 'hog-lang',
        ten: TEN_CHUONG[c.ch],
        nho: `Chặng ${L.indexOf(c) + 1} trên ${L.length}`,
        p: phan(c.need, (g) => daGop5(s, g), v, t),
        ...(Object.keys(thieu5(s)).length
          ? gop(s, thieu5(s))
          : v && !v.du
            ? { tay: [v.k, v.n - v.co] }
            : t && !t.du
              ? { chu: `${t.n - t.co} lá thư` }
              : du5(s) && ngay
                ? { chu: ngayNua(ngay) }
                : { chu: 'Xong được', du: xongDuoc5(s) }),
      };
    },
  },
  lang: {
    co: (s) => !!donLang(s),
    goc: soLang,
    xong: (s, k, n) => soLang(s) > n,
    ve: (s) => {
      const c = donLang(s);
      return {
        hinh: c?.who ?? 'cu',
        ten: c?.ten ?? 'Đơn của làng',
        p: phan(c?.need, (g) => daGopLang(s, g)),
        ...gop(s, thieuLang(s), { chu: 'Chở đi', du: duLang(s) }),
      };
    },
  },
  hoi: {
    co: (s) => {
      const h = hoiNay(s);
      return !!h && !h.het;
    },
    goc: (s) => s.hoi?.tuan ?? 0,
    xong: (s, k, n) => {
      const h = hoiNay(s);
      return !!h && s.hoi.tuan === n && h.het;
    },
    qua: (s, k, n) => !hoiNay(s) || s.hoi.tuan !== n,
    am: true,
    ve: (s) => {
      const h = hoiNay(s),
        con = h.viec ? h.viec[1] - h.lam : 0;
      return {
        hinh: `x-${h.mon}`,
        ten: h.vi,
        nho: `${h.buoc} trên ${h.tong} giỏ`,
        p: h.buoc / h.tong,
        ...(h.con <= 0
          ? { chu: 'Mai tiếp' }
          : duGio(s)
            ? { chu: 'Giao giỏ', du: true }
            : con > 0
              ? { tay: [h.viec[0], con] }
              : { mon: phaiLam(s, h.need) }),
      };
    },
  },
  quan: {
    co: (s) => !!monQuan(s) && !quanXong(s),
    goc: tuanBep,
    xong: (s, k, n) => tuanBep(s) === n && quanXong(s),
    qua: (s, k, n) => tuanBep(s) !== n,
    ve: (s) => {
      const m = monQuan(s),
        c = coBep(s, m);
      return {
        mon1: m,
        ten: tenBep(m),
        nho: 'Món quán nhờ',
        p: cho(c / SUAT),
        ...(c >= SUAT ? { chu: 'Gửi quán', du: true } : { chu: `${c} trên ${SUAT}` }),
      };
    },
  },
  tet: {
    co: (s) => !!s.tet && !s.tet.het && nguyen(s.tet.b) < 14,
    goc: (s) => nguyen(s.tet?.nam),
    xong: (s, k, n) => nguyen(s.tet?.nam) === n && nguyen(s.tet?.b) >= 14,
    qua: (s, k, n) => !s.tet || !!s.tet.het || nguyen(s.tet.nam) !== n,
    ve: (s) => ({
      hinh: 'x-neu',
      ten: 'Hội Tết',
      nho: 'Mười bốn việc',
      p: nguyen(s.tet.b) / 14,
      chu: `${nguyen(s.tet.b)} trên 14`,
    }),
  },
  cap: {
    co: (s, k) => moRong(s) && +k > capCua(s).cap && +k <= 999,
    goc: (s) => capCua(s).cap,
    xong: (s, k) => capCua(s).cap >= +k,
    ve: (s, k, n) => {
      const q = capCua(s);
      return {
        cap: +k,
        ten: `Trại cấp ${k}`,
        p: cho((q.cap - n + q.co / q.can) / Math.max(1, +k - n)),
        chu: `Đang cấp ${q.cap}`,
      };
    },
  },
  sao: {
    co: (s, k) => MOCSAO.includes(+k) && tongSao(s) < +k,
    goc: tongSao,
    xong: (s, k) => tongSao(s) >= +k,
    ve: (s, k) => ({
      hinh: 'cup',
      ten: `${so(+k)} sao`,
      nho: 'Hộp pháo hoa Weasley',
      p: cho(tongSao(s) / +k),
      chu: `${so(tongSao(s))} sao`,
    }),
  },
  mon: {
    co: (s, k) =>
      co1(ITEMS, k) &&
      (XE[k] || (!ITEMS[k].ky && ITEMS[k].gia > 0)) &&
      giaMon(s, k) >= DAT_TIEN &&
      !(NHA_MUA.includes(k) && soMon(s, k)),
    goc: soMon,
    xong: (s, k, n) => soMon(s, k) > n,
    ve: (s, k) => {
      const gia = giaMon(s, k),
        xu = Math.max(0, gia - s.xu),
        ban = !XE[k] || (coXe(s) && hangXe(tuanTrai(s)).includes(k) && !daMua(s, k)),
        cap = XE[k] ? CAP_BAN_XE : ITEMS[k].cap,
        du = XE[k] ? capMo(s) >= CAP_BAN_XE && s.story >= CHUONG1 : muaDuoc(s, k);
      return {
        hinh: `x-${k}`,
        ten: ITEMS[k].vi,
        p: cho(1 - xu / gia),
        ...(!du
          ? { chu: `Chờ cấp ${cap}` }
          : xu
            ? { xu }
            : ban
              ? { chu: 'Mua được', du: true }
              : { chu: 'Chờ xe hàng' }),
      };
    },
  },
  /**
   * Hàng do phần khác góp vào bảng bằng themHang: ten, nho lấy từ hàng đó; nhận được rồi nhận xong thì tính là tới nơi.
   */
  hang: {
    co: (s, k, g) => {
      const h = hangCua(k);
      return !!h && (!!h.du || !!h.ghim) && !!h.ve(s, g?.so);
    },
    goc: () => 0,
    xong: (s, k, n, g) => {
      const h = hangCua(k);
      return !!h && (h.ghim?.xong ? !!h.ghim.xong(s, n) : !!s.ghim?.d && !h.du?.(s, g?.so));
    },
    qua: (s, k, n, g) => {
      const h = hangCua(k);
      return !h || !h.ve(s, g?.so);
    },
    ve: (s, k, n, g) => {
      const h = hangCua(k),
        v = h.ve(s, g?.so),
        du = !!h.du?.(s, g?.so);
      return {
        hinh: v.hinh,
        ten: v.ten,
        p: cho(h.ghim?.p?.(s) ?? (du ? 1 : 0)),
        ...(du ? { chu: v.nut ?? 'Xem', du } : { chu: h.ghim?.chu?.(s) ?? v.nho }),
      };
    },
  },
};
export const tachGhim = (k) => {
  const i = String(k).indexOf(':');
  return i < 0 ? [String(k), ''] : [String(k).slice(0, i), String(k).slice(i + 1)];
};
/** Mục k ('lon:guong') lúc này có ghim được không. */
export function ghimDuoc(s, k, g) {
  const [l, m] = tachGhim(k);
  return s.story >= CHUONG1 && co1(LOAI, l) && !!LOAI[l].co(s, m, g);
} // chương một chưa ghim gì, để màn hình thoáng
export const dangGhim = (s, k) => !!s.ghim && s.ghim.k === k;
/** Ghim mục k, thay mục đang ghim. Trả về true khi đã ghim. */
export function ghim(s, k, g) {
  const [l, m] = tachGhim(k);
  if (!ghimDuoc(s, k, g)) return false;
  s.ghim = { k, n: Math.floor(LOAI[l].goc(s, m)) || 0 };
  return true;
}
export function boGhim(s) {
  const c = s.ghim?.k ?? null;
  s.ghim = null;
  return c;
}
/** Mục đang ghim để vẽ lên thẻ, null khi không ghim gì. xong: vừa tới nơi. qua: đã lỡ hẹn. */
export function mucGhim(s, g) {
  const o = s.ghim;
  if (!o) return null;
  const [l, m] = tachGhim(o.k),
    L = co1(LOAI, l) ? LOAI[l] : null;
  if (!L) return { k: o.k, qua: true, ten: '' };
  if (L.xong(s, m, o.n, g)) return { k: o.k, xong: true };
  if (L.qua?.(s, m, o.n, g)) return { k: o.k, qua: true };
  if (!L.co(s, m, g)) return { k: o.k, qua: true };
  const v = L.ve(s, m, o.n, g);
  if (l === 'hang' && v.du && !o.d) o.d = 1;
  return { k: o.k, loai: l, ma: m, ...v };
}
/** Tên của mục đang ghim, kể cả khi vừa xong và chặng đó không còn trong sổ việc. */
export function tenGhim(s, g) {
  const o = s.ghim;
  if (!o) return '';
  const [l, m] = tachGhim(o.k);
  return (
    {
      lon: LON[m]?.vi,
      dat: DAT_MO[m]?.vi,
      cuoi: CUOI[o.n]?.ten,
      hog:
        CHANG5[o.n] &&
        `${TEN_CHUONG[CHANG5[o.n].ch]}, chặng ${CHANG5.slice(0, o.n + 1).filter((c) => c.ch === CHANG5[o.n].ch).length}`,
      lang: LANG[o.n % LANG.length]?.ten,
      hoi: 'Hội mùa',
      quan: 'Món quán nhờ',
      tet: 'Hội Tết',
      cap: `Trại cấp ${m}`,
      sao: `${so(+m)} sao`,
      mon: ITEMS[m]?.vi,
      hang: hangCua(m)?.ve(s, g?.so)?.ten,
    }[l] ?? 'Mục tiêu'
  );
}
/** Thiếu gì, nói thành câu cho trình đọc màn hình và cho thẻ rộng. */
export const thieuGhim = (v) =>
  v.xu
    ? `còn thiếu ${so(v.xu)} Sickle`
    : v.mon
      ? `còn thiếu ${Object.entries(v.mon)
          .slice(0, 3)
          .map(([g, n]) => `${n} ${GOODS[g] ?? tenBep(g)}`)
          .join(', ')}`
      : v.tay
        ? `còn ${v.tay[1]} lần làm tay`
        : (v.chu ?? '');

/** Khuôn của s.ghim trong bản lưu. Ghim không phát gì nên không cần so với bản trước. */
export function khuonGhim(s) {
  const o = s.ghim;
  if (o === undefined || o === null) return [];
  if (
    typeof o !== 'object' ||
    Array.isArray(o) ||
    typeof o.k !== 'string' ||
    o.k.length > 40 ||
    !Number.isInteger(o.n) ||
    Object.keys(o).some((k) => !['k', 'n', 'd'].includes(k)) ||
    (o.d !== undefined && o.d !== 1)
  )
    return ['ghim'];
  const [l, m] = tachGhim(o.k);
  return co1(LOAI, l) &&
    /^[\w-]*$/.test(m) &&
    (l !== 'lon' || co1(LON, m)) &&
    (l !== 'dat' || co1(DAT_MO, m)) &&
    (l !== 'mon' || co1(ITEMS, m)) &&
    (l !== 'cap' || (+m > 0 && +m <= 999))
    ? []
    : ['ghim'];
}
