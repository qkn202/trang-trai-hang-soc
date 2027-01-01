// Lời nhờ của bạn thân: ai đã đủ mười lăm tim thì thỉnh thoảng nhờ riêng một việc hợp tính người đó. Chỉ có id, con số
// và luật; chữ ở than2chu.js.
// Hàm thuần để máy chủ tính lại được (chép nguyên tệp). Không trả Sickle, không thêm tim: xong thì nghe một mẩu chuyện
// và nhận một món bày sân hoặc một màu sơn. Không hết hạn.
// Bản lưu: s.than2 = { ngay: ngày gần nhất có người lên tiếng, ai: { người: [số lời đã xong, ngày nhờ gần nhất] },
// dang: { người: { dau?, gop?, co? } } }.
// dau: mốc đếm lúc nhờ. gop: hàng đã đưa. co: việc làm trong một lần thì được mấy phần (cân: nông sản nặng nhất từ lúc
// nhờ).
import { anhDuoc } from './albumanh.js';
import { biet, coHang, laMon, laNl, nlMo, noiDung } from './bepluat.js';
import { ngayTrai } from './cap.js';
import { span } from './dat.js';
import { CAN_MAX, GOODS, ITEMS, coCan, coMon, dem, soMon, soTay, stock } from './rules.js';
import { AI_THAN, aiThan, bacThan } from './than.js';

const nguyen = (v) => Math.max(0, Math.floor(Number(v) || 0)),
  laSo = (v) => Number.isInteger(v) && v >= 0,
  laO = (o) => !!o && typeof o === 'object' && !Array.isArray(o);
/**
 * Mỗi người ba mươi ngày một lời nhờ. Hai người lên tiếng cách nhau ít nhất hai ngày, và mỗi lúc nhiều nhất ba người
 * đang nhờ.
 */
export const NGHI = 30,
  GIAN = 2,
  CUNG = 3,
  VONG2 = 5;
/** Đặt "gần" là cách nhau không quá ba ô đất. */
const GAN_O = 3;
/* mang: đưa hàng. mua: gọi mưa, dep là nét đũa phải đẹp, cay là lúc đang có n luống cây đó chưa chín. chup: ảnh người đó từ sao ngôi sao, mon là có món đó trong khung.
   can: gặt được một món nặng từ diem. dat: bày thêm n món gần một chỗ. luong: n luống chín cùng lúc. kho: trong kho có loai thứ, mỗi thứ từ n. gat: gặt n luống. tay: việc tay n lần. */
const mang = (can) => ({ k: 'mang', can }),
  dat = (mon, n, canh) => ({ k: 'dat', mon, n, canh }),
  chup = (sao, mon) => ({ k: 'chup', sao, mon, n: 1 }),
  can = (cay, diem) => ({ k: 'can', cay, diem, n: 1 }),
  luong = (cay, n) => ({ k: 'luong', cay, n }),
  kho = (loai, moi) => ({ k: 'kho', n: loai, moi }),
  gat = (cay, n) => ({ k: 'gat', cay, n }),
  tay = (viec, n) => ({ k: 'tay', viec, n }),
  mua = (cay, n) => ({ k: 'mua', cay, can: n, n: 1 });
/**
 * Năm lời nhờ của từng người: [lần đầu, lần quay lại]. Hai lời cuối hay cần món nấu ở chạn bếp, ai chưa nấu được thì
 * người đó chưa nhờ.
 */
export const NHO = {
  molly: [
    [mang({ trung: 10, sua: 4 }), mang({ banhtao: 3, sua: 5 })],
    [dat('bon', 2, 'hangsoc'), dat('hoa', 3, 'hangsoc')],
    [mua(), mua()],
    [chup(2, 'bon'), chup(3)],
    [mang({ khucui: 2 }), mang({ banhmut: 3 })],
  ],
  arthur: [
    [can('bi', 1500), can('lua', 1600)],
    [dat('den', 2, 'xebay'), dat('den', 2, 'kho')],
    [mang({ nuoc: 4, banh: 4 }), mang({ nuoc: 5, banhtao: 3 })],
    [kho(8, 4), kho(10, 5)],
    [mang({ taoam: 2, banhbi: 2 }), mang({ biabo: 2, banh: 4 })],
  ],
  ron: [
    [mang({ banhbi: 3 }), mang({ banhtao: 3 })],
    [tay('lun', 6), tay('lun', 8)],
    [luong('lua', 6), luong('bi', 4)],
    [dat('ghe', 1, 'lo'), dat('ghe', 1, 'ga')],
    [mang({ ech: 2, banh: 4 }), mang({ pudding: 2, banhbi: 2 })],
  ],
  ginny: [
    [tay('lun', 5), tay('lun', 7)],
    [dat('raotrang', 3, 'giachoi'), dat('hoa', 3, 'giachoi')],
    [mang({ dau: 12, trung: 8 }), mang({ tao: 12, sua: 4 })],
    [chup(2, 'giachoi'), chup(3)],
    [mang({ biabo: 2, banh: 4 }), mang({ ech: 3 })],
  ],
  hagrid: [
    [can('nhay', 1500), can('bi', 1650)],
    [dat('bi', 2, 'chuong'), dat('bi', 2, 'ga')],
    [mang({ trung: 12, sua: 6 }), mang({ bi: 10, sua: 6 })],
    [luong('nhay', 4), luong('nhay', 6)],
    [mang({ sup: 3, botmi: 2 }), mang({ biabo: 3 })],
  ],
  hermione: [
    [kho(7, 5), kho(11, 4)],
    [chup(3), chup(2, 'den')],
    [gat('ken', 8), gat('dau', 12)],
    [dat('den', 2, 'ghe'), dat('ghe', 1, 'cay')],
    [mang({ nhabanh: 1, tao: 10 }), mang({ taoam: 3 })],
  ],
  harry: [
    [mang({ keo: 3, banh: 3 }), mang({ banhtao: 3, keo: 2 })],
    [mua('lua', 4), mua('dau', 4)],
    [gat('lua', 12), gat('bi', 8)],
    [chup(2, 'cay'), chup(3)],
    [mang({ pudding: 2, sua: 4 }), mang({ banhmut: 3 })],
  ],
  luna: [
    [luong('ken', 4), luong('man', 4)],
    [dat('hoa', 3, 'xichdu'), dat('bon', 2, 'xichdu')],
    [mua(), mua('man', 3)],
    [can('man', 1500), can('ken', 1600)],
    [mang({ taoam: 2, man: 8 }), mang({ banhmut: 2, ken: 10 })],
  ],
  fred: [
    [mang({ trung: 14 }), mang({ keo: 4 })],
    [dat('tuonglun', 1, 'hangsoc'), dat('bi', 2, 'hangsoc')],
    [tay('lun', 7), tay('lun', 9)],
    [chup(2, 'bunhin'), chup(3)],
    [mang({ ech: 3 }), mang({ biabo: 2, nhay: 10 })],
  ],
  george: [
    [mang({ man: 12, dau: 8 }), mang({ trung: 16 })],
    [tay('khuay', 1), tay('khuay', 2)],
    [can('dau', 1500), can('nhay', 1600)],
    [dat('chongchong', 1, 'kho'), dat('chongchong', 1, 'lo')],
    [mang({ pudding: 2 }), mang({ nhabanh: 2 })],
  ],
  percy: [
    [kho(9, 3), kho(12, 4)],
    [dat('thungthu', 1, 'hangsoc'), dat('den', 2, 'thungthu')],
    [mang({ sua: 5, banh: 4 }), mang({ nuoc: 4, trung: 6 })],
    [chup(3), chup(2, 'thungthu')],
    [mang({ banhmut: 2, taoam: 1 }), mang({ khucui: 2 })],
  ],
  charlie: [
    [mang({ sup: 4 }), mang({ bi: 12, sup: 2 })],
    [dat('boncham', 1, 'ga'), dat('ghe', 2, 'chuong')],
    [luong('bi', 3), luong('bi', 5)],
    [mua(), mua('bi', 3)],
    [mang({ biabo: 3 }), mang({ khucui: 3 })],
  ],
  bill: [
    [can('lua', 1550), can('dau', 1650)],
    [dat('cay', 1, 'hangsoc'), dat('bon', 3, 'hangsoc')],
    [mang({ banhtao: 3, ken: 8 }), mang({ ken: 12, nuoc: 3 })],
    [gat('dau', 12), gat('nhay', 8)],
    [mang({ khucui: 2, sup: 2 }), mang({ biabo: 3 })],
  ],
  fleur: [
    [mang({ trung: 8, lua: 12 }), mang({ trung: 6, tao: 10 })],
    [dat('ghe', 1, 'xichdu'), dat('hoa', 4, 'ghe')],
    [chup(2, 'hoa'), chup(3)],
    [luong('ken', 3), luong('ken', 5)],
    [mang({ nhabanh: 1, botmi: 3 }), mang({ pudding: 3 })],
  ],
};
/**
 * Quà của năm lời nhờ: [món, số cái], hoặc 'mau' là màu sơn mang tên người đó. Lời thứ năm là món riêng, mỗi người một
 * món.
 */
const QUA = {
  molly: [['hoa', 3], ['bon', 2], 'mau', ['den', 1]],
  arthur: [['den', 1], ['dagach', 6], 'mau', ['ghe', 1]],
  ron: [['bi', 1], ['raotrang', 3], 'mau', ['dagach', 6]],
  ginny: [['raotrang', 4], ['hoa', 3], 'mau', ['bon', 2]],
  hagrid: [['bi', 1], ['bon', 2], 'mau', ['hoa', 4]],
  hermione: [['den', 1], ['bon', 2], 'mau', ['ghe', 1]],
  harry: [['bon', 2], ['ghe', 1], 'mau', ['den', 1]],
  luna: [['hoa', 4], ['bon', 2], 'mau', ['bi', 1]],
  fred: [['dagach', 6], ['bi', 1], 'mau', ['hoa', 3]],
  george: [['hoa', 3], ['dagach', 6], 'mau', ['bi', 1]],
  percy: [['den', 1], ['raotrang', 4], 'mau', ['dagach', 8]],
  charlie: [['bon', 2], ['bi', 1], 'mau', ['raotrang', 4]],
  bill: [['dagach', 6], ['den', 1], 'mau', ['bon', 2]],
  fleur: [['bon', 2], ['hoa', 4], 'mau', ['ghe', 1]],
};
/** Từ vòng hai, màu và món riêng đã có rồi thì tặng thứ này. */
const QUA_LAI = [
  ['bon', 2],
  ['den', 1],
];
export const MON_THAN2 = AI_THAN.map((w) => `th_${w}`);
/** Lời nhờ thứ n (đếm từ 0) của người w: i là lời nào trong năm lời, v là vòng mấy. */
export const loiNho = (w, n) => {
  const i = n % VONG2,
    v = Math.floor(n / VONG2);
  return {
    ...NHO[w][i][v % 2],
    i,
    v,
    qua: v ? (i === 2 ? QUA_LAI[0] : i === 4 ? QUA_LAI[1] : QUA[w][i]) : i === 4 ? [`th_${w}`, 1] : QUA[w][i],
  };
};

export const soLoi = (s, w) => nguyen(s.than2?.ai?.[w]?.[0]);
export const tongLoi = (s) => AI_THAN.reduce((n, w) => n + soLoi(s, w), 0);
/** Ai đang nhờ, người nhờ trước đứng trước. */
export const dangNho = (s) =>
  Object.keys(s.than2?.dang ?? {})
    .filter((w) => NHO[w])
    .sort((a, b) => nguyen(s.than2.ai[a]?.[1]) - nguyen(s.than2.ai[b]?.[1]));
/**
 * Trại đã làm được việc này chưa: món đã mở, đã biết nấu, đã có máy ảnh. Bill hay kể chuyện Fleur nên chờ Fleur tới đã.
 */
const duocHang = (s, g) => (laMon(g) ? biet(s, g) : laNl(g) ? nlMo(s, g) : coMon(s, g));
export const nhoDuoc = (s, w, n = soLoi(s, w)) => {
  const L = loiNho(w, n);
  return (
    (L.k !== 'mang' || Object.keys(L.can).every((g) => duocHang(s, g))) &&
    (!L.cay || coMon(s, L.cay)) &&
    (L.k !== 'can' || coCan(s)) &&
    (L.k !== 'chup' || anhDuoc(s)) &&
    (L.k !== 'mua' || !!s.phep?.hoc) &&
    (L.viec !== 'khuay' || s.do.some((o) => o.k === 'vac')) &&
    (w !== 'bill' || (s.cuoi?.b ?? 0) >= 1) &&
    (L.k !== 'kho' || Object.keys(GOODS).filter((g) => coMon(s, g)).length >= L.n)
  );
};
const sanSang = (s, w) =>
  bacThan(s, w) >= 3 &&
  !s.than2?.dang?.[w] &&
  (!s.than2?.ai?.[w] || ngayTrai(s) >= s.than2.ai[w][1] + NGHI) &&
  nhoDuoc(s, w);

const ga = (s, o, k) => o.k === k || ITEMS[o.k]?.goc === k;
/** Hai món cách nhau mấy ô, tính từ mép; 0 là sát nhau. */
const cach = (a, b) => {
  const A = span(ITEMS[a.k], a),
    B = span(ITEMS[b.k], b);
  return Math.max(0, a.i - b.i - B[0], b.i - a.i - A[0], a.j - b.j - B[1], b.j - a.j - A[1]);
};
/** Đang có mấy món k nằm gần chỗ canh. */
export const soGan = (s, k, canh) => {
  const C = s.do.filter((o) => ga(s, o, canh));
  return s.do.filter((o) => ga(s, o, k) && C.some((c) => c !== o && cach(o, c) <= GAN_O)).length;
};
/** Số đang có ngay lúc này của loại việc nhìn vào trại là biết. */
const nhin = (s, L) =>
  L.k === 'dat'
    ? soGan(s, L.mon, L.canh)
    : L.k === 'luong'
      ? s.plots.filter((p) => p.crop === L.cay && p.g >= 1).length
      : L.k === 'kho'
        ? Object.keys(GOODS).filter((g) => g !== 'phan' && nguyen(s.bag?.[g]) >= L.moi).length
        : L.k === 'gat'
          ? nguyen(s.dem?.[L.cay])
          : L.k === 'tay'
            ? soTay(s, L.viec)
            : 0;
const COI = new Set(['dat', 'gat', 'tay']),
  CHOT = new Set(['luong', 'kho']);
/** Gọi khi sang ngày: tới lượt ai thì người đó lên tiếng. Trả về tên người vừa nhờ, null là chưa có ai. */
export function moNho(s) {
  const nay = ngayTrai(s);
  if ((s.than2 && nay < nguyen(s.than2.ngay) + GIAN) || dangNho(s).length >= CUNG) return null;
  const cu = (w) => s.than2?.ai?.[w]?.[1] ?? -1,
    L = aiThan(s)
      .filter((w) => sanSang(s, w))
      .sort((a, b) => cu(a) - cu(b) || THU_TU.indexOf(a) - THU_TU.indexOf(b)),
    w = L[0];
  if (!w) return null;
  const q = loiNho(w, soLoi(s, w));
  s.than2 = {
    ngay: nay,
    ai: { ...s.than2?.ai, [w]: [soLoi(s, w), nay] },
    dang: { ...s.than2?.dang, [w]: COI.has(q.k) ? { dau: nhin(s, q) } : {} },
  };
  return w;
}
/** Nhiều người cùng đủ tim thì ai nhờ trước. */
const THU_TU = [
  'luna',
  'ron',
  'molly',
  'hagrid',
  'hermione',
  'fred',
  'arthur',
  'ginny',
  'percy',
  'harry',
  'fleur',
  'charlie',
  'george',
  'bill',
];
/** Việc của người w tới đâu rồi: { ...lời nhờ, co, du }, null là đang không nhờ. Loại mang hàng thì có thêm thieu. */
export function viecNho(s, w) {
  const q = s.than2?.dang?.[w];
  if (!q) return null;
  const L = loiNho(w, soLoi(s, w));
  if (L.k === 'mang') {
    const thieu = {};
    let co = 0,
      n = 0;
    for (const [g, m] of Object.entries(L.can)) {
      const x = nguyen(q.gop?.[g]);
      co += x;
      n += m;
      if (x < m) thieu[g] = m - x;
    }
    return { ...L, co, n, thieu, du: !Object.keys(thieu).length };
  }
  if (L.k === 'can') return { ...L, co: nguyen(q.co), du: nguyen(q.co) >= L.diem }; /* co là điểm cân cao nhất */
  const co = Math.min(
    L.n,
    q.co ? L.n : COI.has(L.k) ? Math.max(0, nhin(s, L) - nguyen(q.dau)) : CHOT.has(L.k) ? nhin(s, L) : 0,
  );
  return { ...L, co, du: co >= L.n };
}
export const daDua = (s, w, g) => nguyen(s.than2?.dang?.[w]?.gop?.[g]);
const sua = (s, w, o) => {
  s.than2 = { ...s.than2, dang: { ...s.than2.dang, [w]: { ...s.than2.dang[w], ...o } } };
};
const cuaBep = (g) => laNl(g) || laMon(g);
/** Đưa hàng g cho người w, chừa lại giu món trong kho. Trả về số đã đưa. */
export function duaNho(s, w, g, giu = 0) {
  const v = viecNho(s, w),
    n = Math.min(v?.thieu?.[g] ?? 0, Math.max(0, coHang(s, g) - giu));
  if (!n) return 0;
  if (!cuaBep(g)) s.bag[g] -= n;
  sua(s, w, { gop: { ...s.than2.dang[w].gop, [g]: daDua(s, w, g) + n } });
  return n;
}
/**
 * Việc nhìn thấy được mà đã đủ thì chốt lại, kẻo gặt lúa hay giao hàng xong lại thành chưa đủ. Món đã bày sẵn gần đó mà
 * dời đi rồi bày lại thì cũng tính. Trả về những người vừa đủ.
 */
export function soatNho(s) {
  const r = [];
  for (const w of dangNho(s)) {
    let v = viecNho(s, w);
    if (v.k === 'dat' && !v.du && nhin(s, v) < nguyen(s.than2.dang[w].dau)) {
      sua(s, w, { dau: nhin(s, v) });
      v = viecNho(s, w);
    }
    if ((CHOT.has(v.k) || v.k === 'dat') && v.du && !s.than2.dang[w].co) {
      sua(s, w, { co: 1 });
      r.push(w);
    }
  }
  return r;
}
const bao = (s, f) => {
  const r = [];
  for (const w of dangNho(s)) {
    const v = viecNho(s, w);
    if (!v.du && f(v, w)) {
      sua(s, w, { co: 1 });
      r.push(w);
    }
  }
  return r;
};
/** Vừa gọi mưa. tot: nét đũa đẹp. lon: trước lúc mưa mỗi thứ có mấy luống đang lớn. */
export const baoMua = (s, tot, lon) => bao(s, (v) => v.k === 'mua' && (v.cay ? (lon[v.cay] ?? 0) >= v.can : !!tot));
/** Vừa chụp: ds là [{ id, sao }] như catAnh, mon là tên những món bày sân nằm trong khung. */
export const baoChup = (s, ds, mon) =>
  bao(
    s,
    (v, w) =>
      v.k === 'chup' &&
      ds.some((d) => d.id === `p-${w}` && d.sao >= v.sao) &&
      (!v.mon || mon.some((m) => m === v.mon || ITEMS[m]?.goc === v.mon)),
  );
/** Vừa gặt một món nặng d điểm. */
export function baoCan(s, cay, d) {
  const r = [];
  for (const w of dangNho(s)) {
    const v = viecNho(s, w);
    if (v.k === 'can' && v.cay === cay && !v.du && d > v.co) {
      sua(s, w, { co: Math.min(CAN_MAX, d) });
      if (d >= v.diem) r.push(w);
    }
  }
  return r;
}
/** Nghe chuyện và nhận quà. Trả về lời nhờ vừa xong, null nếu chưa đủ. */
export function xongNho(s, w) {
  const v = viecNho(s, w);
  if (!v?.du) return null;
  const { [w]: _, ...dang } = s.than2.dang;
  s.than2 = { ...s.than2, ai: { ...s.than2.ai, [w]: [soLoi(s, w) + 1, s.than2.ai[w][1]] }, dang };
  if (v.qua !== 'mau') s.co[v.qua[0]] = stock(s, v.qua[0]) + v.qua[1];
  dem(s, 'than2');
  return v;
}

/* ---- luật cho máy chủ ---- */
const moiLoi = (s, f) => {
  let n = 0;
  for (const w of AI_THAN) for (let i = 0; i < soLoi(s, w); i++) n += f(loiNho(w, i));
  return n;
};
const moiGop = (s, f) => Object.values(s.than2?.dang ?? {}).reduce((n, q) => n + f(q?.gop ?? {}), 0);
noiDung((s, k) =>
  cuaBep(k) && s.than2 ? moiLoi(s, (L) => (L.k === 'mang' ? (L.can[k] ?? 0) : 0)) + moiGop(s, (g) => nguyen(g[k])) : 0,
);
/** Hàng đã ra khỏi kho cho các lời nhờ. tong: cách kiem.js đếm một bọc hàng. */
export const daDoThan2 = (s, tong) => {
  const tho = (o) => tong(Object.fromEntries(Object.entries(o).filter(([k]) => !cuaBep(k))));
  return moiLoi(s, (L) => (L.k === 'mang' ? tho(L.can) : 0)) + moiGop(s, tho);
};
/** Đồ bày sân món k mà các lời nhờ đã tặng tới giờ. */
export const tangThan2 = (s, k) => moiLoi(s, ({ qua }) => (qua[0] === k ? qua[1] : 0));
export function khuonThan2(s) {
  const q = s.than2,
    l = MON_THAN2.some((k) => soMon(s, k) > tangThan2(s, k)) ? ['than2'] : [];
  if (q === undefined) return l;
  const nay = ngayTrai(s);
  if (
    !laO(q) ||
    !laO(q.ai) ||
    !laO(q.dang) ||
    !laSo(q.ngay) ||
    q.ngay > nay ||
    Object.keys(q.dang).length > CUNG ||
    tongLoi(s) > nguyen(s.dem?.than2)
  )
    return ['than2'];
  for (const [w, v] of Object.entries(q.ai))
    if (
      !Object.hasOwn(NHO, w) ||
      bacThan(s, w) < 3 ||
      !Array.isArray(v) ||
      v.length !== 2 ||
      !v.every(laSo) ||
      v[1] > q.ngay ||
      v[0] * NGHI > v[1] + NGHI
    )
      return ['than2'];
  for (const [w, v] of Object.entries(q.dang)) {
    if (
      !q.ai[w] ||
      !laO(v) ||
      Object.keys(v).some((k) => !['dau', 'gop', 'co'].includes(k)) ||
      !['dau', 'co'].every((k) => v[k] === undefined || (laSo(v[k]) && (k === 'dau' || v[k] <= CAN_MAX))) ||
      (v.gop !== undefined && !laO(v.gop))
    )
      return ['than2'];
    const L = loiNho(w, soLoi(s, w));
    if (Object.entries(v.gop ?? {}).some(([g, n]) => !laSo(n) || n > (L.can?.[g] ?? 0))) return ['than2'];
  }
  return l;
}
/** So hai bản lưu. d: hàm đọc sổ đếm giữa hai bản. ngay: nhiều nhất mấy ngày đã qua. */
export function kiemThan2(truoc, sau, d, ngay) {
  const a = truoc.than2,
    b = sau.than2;
  if (!b) return a ? ['di-lui'] : [];
  if (
    a &&
    (b.ngay < a.ngay ||
      Object.keys(a.ai).some(
        (w) =>
          soLoi(sau, w) < soLoi(truoc, w) ||
          nguyen(b.ai[w]?.[1]) < a.ai[w][1] ||
          (soLoi(sau, w) === soLoi(truoc, w) &&
            a.dang[w] &&
            (!b.dang[w] || Object.entries(a.dang[w].gop ?? {}).some(([g, n]) => nguyen(b.dang[w].gop?.[g]) < n))),
      ))
  )
    return ['di-lui'];
  const them = tongLoi(sau) - tongLoi(truoc),
    moi = Object.keys(b.ai).filter(
      (w) => nguyen(b.ai[w][1]) > (a?.ai?.[w]?.[1] ?? -1),
    ).length; /* mỗi người chỉ nhờ một lời trong ba mươi ngày */
  return them > Math.min(d('than2'), Object.keys(a?.dang ?? {}).length + Math.floor(ngay / GIAN) + 1) ||
    moi > Math.floor(ngay / GIAN) + 1
    ? ['than2']
    : [];
}
