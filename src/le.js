// Lễ trong năm ở Hang Sóc: Tựu trường, Halloween, Giáng Sinh. Hàm thuần, không đụng tới hình ảnh; máy chủ chép được
// nguyên tệp này.
// Mỗi lễ bảy việc và năm mốc quà, mốc tính bằng số việc đã xong: không có Sickle, không có loại tiền nào của lễ. Lịch ở
// lichle.js, lời ở truyenle.js.
import { CHUONG1, MO_DAN, daMo, datOk, dem, has, ngayThat, soTay, stock, take, taken } from './rules.js';
import { DAI_LE, DS_LE, LE, MOC_LE, TU_NAM, VIEC_LE, coTrang, dauLe, leCua, viecXong } from './lichle.js';
import { tetCua } from './lichtet.js';
export { DAI_LE, DS_LE, LE, MOC_LE, VIEC_LE, viecXong };

/**
 * Việc của từng lễ, xếp theo thứ tự của lần đầu; việc cuối luôn là việc khép lễ. need: hàng phải mang. tay: việc tay [loại, số lần].
 * le: chạm vào từng món của lễ ngoài sân. vat: món gì; kieu: nhat (nhặt lên), sang (thắp sáng), tha (thả bay đi), khac (khắc bí), treo (treo lên cây thông).
 * net: vẽ nét đũa. gat, lun: như giỏ hội mùa.
 */
export const VIEC = {
  tutruong: [
    { id: 'quen', ten: 'Đồ để quên', tay: ['le', 5], vat: 'dohoc', kieu: 'nhat' },
    { id: 'thu', ten: 'Thư gửi trước', tay: ['le', 3], vat: 'thu', kieu: 'tha' },
    { id: 'ten', ten: 'Ghi tên lên rương', tay: ['net', 2] },
    { id: 'ruong', ten: 'Cái rương hắt hơi', tay: ['lun', 3] },
    { id: 'sang', ten: 'Bữa sáng ở sân ga', need: { banh: 3, sua: 2 } },
    { id: 'rom', ten: 'Rơm lót xe chở rương', tay: ['gat', 5] },
    { id: 'tau', ten: 'Đèn vẫy tàu', tay: ['le', 5], vat: 'den', kieu: 'sang' },
  ],
  halloween: [
    { id: 'khac', ten: 'Khắc mặt cho bí', tay: ['le', 3], vat: 'bi', kieu: 'khac' },
    { id: 'keo', ten: 'Ma xó đòi kẹo', need: { banh: 3, sua: 1 } },
    { id: 'roi', ten: 'Gói kẹo bị ném', tay: ['le', 5], vat: 'keo', kieu: 'nhat' },
    { id: 'rom', ten: 'Hình nộm rơm', tay: ['gat', 5] },
    { id: 'khan', ten: 'Thần lùn trùm khăn', tay: ['lun', 4] },
    { id: 'bua', ten: 'Bùa mời ma tử tế', tay: ['net', 2] },
    { id: 'den', ten: 'Đêm đèn ngoài ruộng', tay: ['le', 5], vat: 'den', kieu: 'sang' },
  ],
  giangsinh: [
    { id: 'len', ten: 'Năm cuộn len lăn', tay: ['le', 5], vat: 'len', kieu: 'nhat' },
    { id: 'thong', ten: 'Treo cây thông', tay: ['le', 5], vat: 'chau', kieu: 'treo' },
    { id: 'hat', ten: 'Đoàn hát dưới hiên', need: { banh: 3, sua: 2 } },
    { id: 'no', ten: 'Cái nơ hay tuột', tay: ['net', 2] },
    { id: 'rom', ten: 'Ổ rơm đêm lạnh', tay: ['gat', 5] },
    { id: 'thiep', ten: 'Thiệp gửi theo gió', tay: ['le', 3], vat: 'thu', kieu: 'tha' },
    { id: 'dia', ten: 'Đĩa bánh để phần', need: { banh: 2, sua: 1 } },
  ],
};
/**
 * Quà của năm mốc. Lần đầu chạm mốc thì nhận món đứng đầu; năm sau đã có rồi thì tới món kế, hết thì xoay vòng từ món thứ hai.
 * co: món vào khay Xây. trang: kiểu trang hoàng nhà. mau: màu sơn riêng của lễ.
 */
const TRANG = { trang: 1 },
  SON = { mau: 1 },
  co = (o) => ({ co: o });
export const QUA = {
  tutruong: [
    [co({ bon: 2 }), co({ hoa: 4 }), co({ ghe: 1 })],
    [TRANG, co({ raotrang: 6 }), co({ dagach: 8 })],
    [co({ thungthu: 1 }), co({ den: 2 }), co({ boncham: 1 })],
    [SON, co({ bon: 3 }), co({ hoa: 6 })],
    [co({ giachoi: 1 }), co({ banan: 1 }), co({ xichdu: 1 })],
  ],
  halloween: [
    [co({ bi: 1 }), co({ hoa: 4 }), co({ bon: 2 })],
    [TRANG, co({ den: 2 }), co({ raotrang: 6 })],
    [co({ tuonglun: 1 }), co({ bi: 2 }), co({ chongchong: 1 })],
    [SON, co({ dagach: 8 }), co({ bon: 3 })],
    [co({ thapbi: 1 }), co({ leutrai: 1 }), co({ giachoi: 1 })],
  ],
  giangsinh: [
    [co({ ghe: 1 }), co({ bon: 2 }), co({ hoa: 4 })],
    [TRANG, co({ raotrang: 6 }), co({ den: 2 })],
    [co({ chongchong: 1 }), co({ thungthu: 1 }), co({ tuonglun: 1 })],
    [SON, co({ bon: 3 }), co({ dagach: 8 })],
    [co({ caythong: 1 }), co({ xichdu: 1 }), co({ banan: 1 })],
  ],
};
export const MON_LE = [
  ...new Set(
    Object.values(QUA)
      .flat(2)
      .flatMap((q) => Object.keys(q.co ?? {})),
  ),
];
const cacNam = (s, id) =>
  Object.keys(s.le?.so?.[id] ?? {})
    .map(Number)
    .sort((a, b) => a - b);
/** Trước năm nam, trại đã dự lễ này mấy lần; và đã chạm mốc i mấy lần. */
export const lanLe = (s, id, nam) => cacNam(s, id).filter((n) => n < nam).length;
const lanMoc = (s, id, nam, i) => cacNam(s, id).filter((n) => n < nam && viecXong(s, id, n) >= MOC_LE[i]).length;
/** Quà của mốc i năm nay với trại này. */
export const quaLe = (s, id, nam, i) => {
  const L = QUA[id][i],
    n = lanMoc(s, id, nam, i);
  return n ? L[1 + ((n - 1) % (L.length - 1))] : L[0];
};
/** Số món k mà mọi mùa lễ đã tặng trại này. Tính lại từ sổ số việc nên không cần sổ quà riêng. */
export function tangLe(s, k) {
  let t = 0;
  for (const id of DS_LE)
    for (const nam of cacNam(s, id))
      MOC_LE.forEach((m, i) => {
        if (viecXong(s, id, nam) >= m) t += quaLe(s, id, nam, i).co?.[k] ?? 0;
      });
  return t;
}

/** Thứ tự việc của năm đó: lần đầu theo đúng mạch chuyện, các năm sau xáo lại theo số năm nên năm nào cũng khác. */
export function thuTu(s, id, nam) {
  const n = VIEC_LE - 1,
    L = Array.from({ length: n }, (_, i) => i);
  if (!lanLe(s, id, nam)) return [...L, n];
  let h = (nam * 2654435761 + DS_LE.indexOf(id) * 40503) >>> 0;
  const xao = (q) => {
    for (let i = q.length - 1; i > 0; i--) {
      h = (Math.imul(h, 1664525) + 1013904223) >>> 0;
      const j = (h >>> 8) % (i + 1);
      [q[i], q[j]] = [q[j], q[i]];
    }
    return q;
  };
  xao(L);
  const dau = L.indexOf(1 + (nam % (n - 1)));
  [L[0], L[dau]] = [L[dau], L[0]];
  return [...L, n]; // việc mở màn đi vòng theo năm và không bao giờ là việc mở màn của lần đầu, nên hai năm liền nhau luôn khác
}
/** Việc thứ i (theo thứ tự năm nay): { so: số thứ tự gốc, id, ten, need, tay, vat, kieu }. */
function viecLe(s, id, nam, i) {
  const so = thuTu(s, id, nam)[i],
    v = VIEC[id][so];
  return v ? { so, need: null, tay: null, ...v } : null;
}

const nayCua = (s) => s.that?.ngay ?? s.day;
/** Tết đang mở thì lễ nhường. Ở bản thử mỗi ngày trong trại là một ngày lễ, và lễ đợi tới khi xong đủ bảy việc. */
function lich(s) {
  if (s.that) return tetCua(s.that.ngay) ? null : leCua(s.that.ngay);
  const T = s.le;
  if (!T?.thu || (s.tet && !s.tet.het && s.tet.thu)) return null;
  return viecXong(s, T.k, T.nam) >= VIEC_LE && s.day > T.cuoi
    ? null
    : { id: T.k, nam: T.nam, n: Math.min(DAI_LE - 1, s.day - T.thu) };
}
export const moDuoc = (s) => daMo(s, 'tet', s.le); // mở cùng lúc với hội Tết: xong chương một, không ai gặp lễ trong chương đầu
/** Mở lễ ở bản thử (trang có ?le=..., hoặc máy đang ở đúng ngày lễ). Lần trước xong rồi thì coi như đã sang năm sau. */
export function moThuLe(s, id, nam = 0) {
  if (s.that || !LE[id] || !moDuoc(s) || (s.tet?.thu && !s.tet.het)) return false;
  const T = (s.le ??= { so: {} }),
    cu = cacNam(s, id).at(-1);
  if (T.thu && viecXong(s, T.k, T.nam) < VIEC_LE && T.k === id) return false;
  const moi =
    nam && viecXong(s, id, nam) < VIEC_LE
      ? nam
      : nam
        ? 0
        : Math.max(TU_NAM, cu ? cu + (viecXong(s, id, cu) >= VIEC_LE ? 1 : 0) : 0);
  if (!moi) return false;
  moKy(s, id, moi);
  T.thu = s.day;
  return true;
}
function moKy(s, id, nam) {
  const T = (s.le ??= { so: {} });
  T.k = id;
  T.nam = nam;
  for (const q of ['vb', 'dau', 'cho', 'nhat', 'giu', 'mo', 'xem', 'thu', 'cuoi']) delete T[q];
}
/**
 * Lễ đang mở hay không. n: hôm nay là ngày thứ mấy, từ 0. b: số việc đã xong. viec: việc đang tới lượt, null là hôm nay
 * hết việc. lan: trại dự lễ này lần thứ mấy, từ 0.
 */
export function leNay(s) {
  const L = lich(s);
  if (!L || !moDuoc(s)) {
    if (s.le) {
      delete s.le.cho;
      delete s.le.nhat;
      delete s.le.giu;
    }
    return null;
  }
  const T = (s.le ??= { so: {} });
  if (T.k !== L.id || T.nam !== L.nam) moKy(s, L.id, L.nam);
  const b = viecXong(s, L.id, L.nam),
    v = b < VIEC_LE && b <= L.n ? viecLe(s, L.id, L.nam, b) : null;
  if (v && T.vb !== b) {
    T.vb = b;
    T.dau = v.tay ? soTay(s, v.tay[0]) : 0;
    delete T.cho;
    delete T.nhat;
  }
  const moc = MOC_LE.filter((m) => b >= m).length;
  return {
    id: L.id,
    nam: L.nam,
    n: L.n,
    b,
    viec: v,
    lam: v?.tay ? Math.max(0, Math.min(v.tay[1], soTay(s, v.tay[0]) - T.dau)) : 0,
    tre: Math.max(0, Math.min(VIEC_LE - 1, L.n) - b),
    con: DAI_LE - 1 - L.n,
    lan: lanLe(s, L.id, L.nam),
    moc,
    ke: MOC_LE[moc] ?? null,
  };
}
export const duViecLe = (s) => {
  const h = leNay(s),
    v = h?.viec;
  return !!v && (!v.need || has(s, v.need)) && (!v.tay || h.lam >= v.tay[1]);
};
/** Xong một việc. Trả về { id, so, b: đã xong mấy việc, qua: [{ moc: thứ tự mốc, trang, mau, co }] }. */
export function xongViecLe(s) {
  if (!duViecLe(s)) return null;
  const h = leNay(s),
    T = s.le,
    v = h.viec,
    i = MOC_LE.indexOf(h.b + 1),
    q = i >= 0 ? quaLe(s, h.id, h.nam, i) : null;
  if (v.need) take(s, v.need);
  if (T.cho?.length && ['sang', 'khac', 'treo'].includes(v.kieu)) (T.giu ??= []).push([v.so, T.cho]);
  T.so[h.id] = { ...T.so[h.id], [h.nam]: h.b + 1 };
  for (const k of ['vb', 'dau', 'cho', 'nhat']) delete T[k];
  if (h.b + 1 >= VIEC_LE) T.cuoi = nayCua(s);
  for (const [k, n] of Object.entries(q?.co ?? {})) s.co[k] = stock(s, k) + n;
  return { id: h.id, so: v.so, b: h.b + 1, qua: q ? [{ moc: i, ...q }] : [] };
}
/** Treo một kiểu trang hoàng đã có lên nhà, bỏ trống id là cất. */
export function treoTrang(s, id = null) {
  if (!s.le || (id && !coTrang(s, id))) return false;
  if (id) s.le.mac = id;
  else delete s.le.mac;
  return true;
}

/* ---- đồ của lễ ngoài sân: tìm chỗ trống quanh nhà, chỉ có khi tới lượt việc đó ---- */
/** Số bit đã bật. */
const bit = (n) => {
  let c = 0;
  for (; n; n >>= 1) c += n & 1;
  return c;
};
/**
 * Chỗ của từng món: { cho: [[i, j]...], nhat: bit món đã chạm }, null khi không tới lượt. Cây thông chỉ cần một chỗ,
 * năm quả châu treo quanh nó.
 */
export function doNay(s) {
  const h = leNay(s),
    v = h?.viec;
  if (v?.tay?.[0] !== 'le') return null;
  const T = s.le;
  if (T.cho) return { cho: T.cho, nhat: T.nhat ?? 0, can: v.tay[1], treo: v.kieu === 'treo' };
  const m = taken(s),
    L = [],
    trong = (i, j) => datOk(s, i, j) && !m.has(`${i},${j}`),
    treo = v.kieu === 'treo',
    so = treo ? 1 : v.tay[1];
  for (let j = -4; j < 12; j++)
    for (let i = -10; i < 9; i++)
      if (trong(i, j) && (!treo || (trong(i + 1, j) && trong(i, j + 1) && trong(i + 1, j + 1))))
        L.push([
          ((Math.imul((i + 40) * 91 + (j + 40) * 1213 + (h.nam * 7 + h.b) * 6151, 0x9e3779b1) >>> 0) % 9973) +
            (treo ? Math.hypot(i - 1, j - 3) * 2e3 : 0) +
            (i < -8 || i > 6 || j > 8 ? 1e5 : 0),
          i,
          j,
        ]);
  const cho = [];
  for (const xa of [4, 2, 0])
    for (const [, i, j] of L.sort((a, b) => a[0] - b[0]))
      if (cho.length < so && cho.every(([a, b]) => Math.hypot(a - i, b - j) > xa)) cho.push([i, j]);
  T.cho = cho;
  T.nhat = 0;
  return { cho, nhat: 0, can: v.tay[1], treo };
}
/** Chạm vào món thứ q. Trả về số món còn lại, null nếu món đó đã chạm rồi. */
export function chamDo(s, q) {
  const D = doNay(s);
  if (!D || !(q >= 0 && q < D.can) || (D.treo ? !D.cho.length : q >= D.cho.length) || D.nhat & (1 << q)) return null;
  s.le.nhat = D.nhat | (1 << q);
  dem(s, 'le');
  return D.can - bit(s.le.nhat);
}
/**
 * Đèn đã thắp, bí đã khắc, cây thông đã treo thì để nguyên ngoài sân tới hết lễ; chỗ nào người chơi vừa bày món khác
 * thì thôi.
 */
export function conGiu(s) {
  const T = s.le,
    m = T?.giu?.length ? taken(s) : null;
  return m
    ? T.giu
        .map(([so, cho]) => {
          const v = VIEC[T.k]?.[so];
          return v?.vat
            ? {
                kieu: v.kieu,
                vat: v.vat,
                can: v.tay[1],
                cho: cho.filter(
                  ([i, j]) =>
                    !(
                      v.kieu === 'treo'
                        ? [
                            [0, 0],
                            [1, 0],
                            [0, 1],
                            [1, 1],
                          ]
                        : [[0, 0]]
                    ).some(([a, b]) => m.has(`${i + a},${j + b}`)),
                ),
              }
            : null;
        })
        .filter((q) => q?.cho.length)
    : [];
}
/** Sân kín đặc không đủ chỗ bày thì phần thiếu làm ngay trong bảng. */
export const thieuDo = (s) => {
  const D = doNay(s);
  return !D ? 0 : D.treo ? (D.cho.length ? 0 : D.can) : D.can - D.cho.length;
};
export const lamTam = (s) => {
  const h = leNay(s);
  if (!thieuDo(s) || h.lam >= h.viec.tay[1]) return false;
  dem(s, 'le');
  return true;
};

/* ---- luật cho máy chủ ---- */
const laO = (o) => !!o && typeof o === 'object' && !Array.isArray(o);
/** Bản lưu có đúng khuôn lễ không. Món được tặng do kiem.js soi bằng tangLe. */
export function khuonLe(s) {
  const T = s.le;
  if (T === undefined) return [];
  if (!laO(T) || !laO(T.so) || s.story < Math.min(CHUONG1, MO_DAN.tet)) return ['le'];
  if (
    Object.entries(T.so).some(
      ([id, o]) =>
        !LE[id] ||
        !laO(o) ||
        Object.entries(o).some(
          ([n, b]) => !/^\d{4}$/.test(n) || +n < TU_NAM || !Number.isInteger(b) || b < 1 || b > VIEC_LE,
        ),
    ) ||
    (T.k !== undefined && !LE[T.k]) ||
    (T.mac !== undefined && !coTrang(s, T.mac))
  )
    return ['le'];
  return (T.dau !== undefined && !(Number.isInteger(T.dau) && T.dau >= 0)) ||
    [T.cho, T.giu].some((q) => q !== undefined && !(Array.isArray(q) && q.length <= VIEC_LE))
    ? ['le']
    : [];
}
/** So hai bản lưu. d: hàm đọc sổ đếm giữa hai bản. nowMs: giờ máy chủ. */
export function kiemLe(truoc, sau, d, nowMs) {
  const A = truoc.le,
    B = sau.le,
    l = [];
  if (!B) return A ? ['di-lui'] : [];
  for (const id of DS_LE)
    for (const n of cacNam(truoc, id)) if (viecXong(sau, id, n) < viecXong(truoc, id, n)) return ['di-lui'];
  const can = {},
    nay = sau.that ? Math.min(ngayThat(nowMs + 3e5), sau.that.ngay) : 0;
  for (const id of DS_LE)
    for (const nam of cacNam(sau, id)) {
      const a = viecXong(truoc, id, nam),
        b = viecXong(sau, id, nam);
      if (b === a) continue;
      if (sau.that) {
        const dau = dauLe(id, nam);
        if (nay < dau || b > nay - dau + 1 || (truoc.that && truoc.that.ngay >= dau + DAI_LE)) l.push('le');
      } // việc nào ngày đó mới mở, và hết lễ rồi thì sổ của năm đó khoá lại
      for (let i = a; i < b; i++) {
        const t = viecLe(sau, id, nam, i)?.tay;
        if (t) can[t[0]] = (can[t[0]] ?? 0) + t[1];
      }
    }
  for (const [k, n] of Object.entries(can)) {
    const v = A && A.vb !== undefined ? viecLe(truoc, A.k, A.nam, A.vb)?.tay : null,
      san = v?.[0] === k && Number.isInteger(A.dau) ? Math.max(0, Math.min(v[1], soTay(truoc, k) - A.dau)) : 0;
    if (soTay(sau, k) - soTay(truoc, k) + san < n) l.push('le-viec');
  }
  return [...new Set(l)];
}
