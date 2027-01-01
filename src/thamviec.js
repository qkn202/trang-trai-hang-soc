// Việc để làm lúc sang thăm trại bạn: cho thú ăn vặt, tìm món Fred và George giấu, đóng dấu vào sổ khách, đề bày trại
// mỗi tuần và lời khen.
// Hàm thuần, máy chủ chép dùng chung. Không việc nào cho Sickle, cho hàng hay tính theo số lần ghé.
// Bản lưu: s.tham = { ngay, cho: ['anvat:uid', …], vat: [món đã tìm ra], dau: [{ uid, d, ten, nha, luc }], de: { tuan,
// n }, khen: { tuan, cho: [uid] }, duoc: { tuan, n } }. Thiếu ô nào là chưa làm việc đó.
import { ngayTrai, tuanTrai } from './cap.js';
import { ITEMS, canPut, center, coKhu, coMon, stock, taken, xongChuong } from './rules.js';
import { cells } from './dat.js';
import { DAU, SO_DAU, nhanGhe, thuGhe } from './soghe.js';

export { DAU, SO_DAU, nhanGhe, thuGhe };

const nguyen = (v) => Math.max(0, Math.floor(Number(v) || 0)),
  du = (a, n) => ((a % n) + n) % n;
/** Số nhận ra một chuỗi chữ, lần nào cũng như nhau. */
const bam = (t) => {
  let h = 2166136261;
  for (const c of String(t)) h = Math.imul(h ^ c.codePointAt(0), 16777619);
  return h >>> 0;
};
const ngauTu = (hat) => {
  let a = hat >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

/* ---- sổ việc đi thăm: mỗi việc mỗi trại mỗi ngày một lần ---- */
export const VIEC = ['anvat', 'tim', 'dau'],
  KHEN_TUAN = 3;
const so = (s) => {
  const t = (s.tham ??= {}),
    n = ngayTrai(s);
  if (t.ngay !== n) {
    t.ngay = n;
    t.cho = [];
  }
  return t;
};
export const daLam = (s, viec, uid) =>
  viec === 'khen'
    ? s.tham?.khen?.tuan === tuanTrai(s) && s.tham.khen.cho.includes(uid)
    : s.tham?.ngay === ngayTrai(s) && !!s.tham.cho?.includes(`${viec}:${uid}`);
/** Ghi là hôm nay đã làm việc này ở trại uid. Làm rồi thì trả về false. */
export function ghiLam(s, viec, uid) {
  if (daLam(s, viec, uid)) return false;
  so(s).cho.push(`${viec}:${uid}`);
  return true;
}
export const conKhen = (s) => KHEN_TUAN - (s.tham?.khen?.tuan === tuanTrai(s) ? s.tham.khen.cho.length : 0);
export function ghiKhen(s, uid) {
  if (daLam(s, 'khen', uid) || conKhen(s) <= 0) return false;
  const t = (s.tham ??= {}),
    w = tuanTrai(s);
  if (t.khen?.tuan !== w) t.khen = { tuan: w, cho: [] };
  t.khen.cho.push(uid);
  return true;
}

/* ---- cho thú ăn vặt ---- */
/** Trại này có con vật đó chưa. */
export const coCon = (s, c) => c === 'bo' || (c === 'ga' && coMon(s, 'trung')) || (c === 'cuu' && coKhu(s, 'doi'));

/* ---- món Fred và George giấu ---- */
export const VAT = ['phao', 'kinh', 'len', 'banh', 'lun', 'chong', 'bi', 'nuoc', 'tao', 'thu', 'anh', 'keo'];
/** Đủ bấy nhiêu loại thì được: mon là một món bày, mau là màu sơn mới ở ao.js. */
export const QUA_VAT = [
  [4, { mon: 'chongchong' }],
  [8, { mau: 'v8' }],
  [12, { mon: 'giachoi' }],
];
/**
 * Hôm nay ở trại uid giấu món nào. Mỗi trại đi đủ mười hai loại trong mười hai ngày, nên một người bạn cũng đủ để sưu
 * tầm hết.
 */
export const vatCua = (uid, ngay) => VAT[du(bam(uid) + ngay * 5, VAT.length)];
/** Món cao che mấy hàng ô sau lưng nó, tính theo góc nhìn từ phía trước trại. */
const CAO = {
    hangsoc: 8,
    kho: 6,
    lo: 4,
    chuong: 2,
    ga: 3,
    leutrai: 5,
    leurong: 5,
    leucuoi: 6,
    cay: 4,
    caythong: 5,
    conghoa: 4,
    cupnha: 3,
    lofloo: 4,
    xichdu: 3,
    da: 0,
    dagach: 0,
    gx_gach: 0,
    rao: 1,
    raotrang: 1,
    gx_rao: 1,
    hoa: 1,
    bon: 1,
    bi: 1,
  },
  caoCua = (k) => CAO[k] ?? (ITEMS[k].mot ? 7 : 2);
/**
 * Chỗ giấu món hôm nay: một ô trống trên đất nhà, không khuất sau món cao, hay nằm cạnh một món bày. Sân kín chỗ thì
 * trả về null.
 */
export function vatGiau(s, uid, ngay) {
  const m = taken(s),
    khuat = new Set(),
    canh = new Set(),
    r = ngauTu(bam(`${uid}|${ngay}`)),
    L = [];
  for (const o of s.do) {
    const C = cells(ITEMS[o.k], o),
      i0 = Math.min(...C.map((c) => c[0])),
      i1 = Math.max(...C.map((c) => c[0])),
      j0 = Math.min(...C.map((c) => c[1])),
      j1 = Math.max(...C.map((c) => c[1]));
    for (let i = i0 - 1; i <= i1 + 1; i++) {
      for (let j = j0 - caoCua(o.k); j < j0; j++) khuat.add(`${i},${j}`);
      for (let j = j0; j <= j1 + 1; j++) canh.add(`${i},${j}`);
    }
  }
  for (let j = -10; j <= 11; j++)
    for (let i = -11; i <= 10; i++) {
      const o = { i, j, r: 0 },
        k = `${i},${j}`;
      if (!canPut(s, 'da', o, undefined, m)) continue;
      L.push([(khuat.has(k) ? 4 : 0) + (canh.has(k) ? 0 : 1) + r(), i, j]);
    }
  L.sort((a, b) => a[0] - b[0]);
  return L[0]?.[0] < 4 ? { id: vatCua(uid, ngay), i: L[0][1], j: L[0][2] } : null;
}
/** Tìm ra món id ở trại uid. Trả về { id, moi, qua: [quà vừa nhận] }, null khi hôm nay tìm ở đây rồi. */
export function ghiTim(s, uid, id) {
  if (!VAT.includes(id) || !ghiLam(s, 'tim', uid)) return null;
  const t = s.tham,
    moi = !t.vat?.includes(id),
    qua = [];
  if (moi) {
    t.vat = [...(t.vat ?? []), id];
    const q = QUA_VAT.find(([n]) => n === t.vat.length)?.[1];
    if (q) {
      qua.push(q);
      if (q.mon) (s.co ??= {})[q.mon] = stock(s, q.mon) + 1;
    }
  }
  return { id, moi, qua };
}
export const soVat = (s) => s.tham?.vat?.length ?? 0;
/** Máy chủ: bản lưu có ghi món nào mà người này chưa từng tìm ra không. that: các món máy chủ đã trao. */
export const saiVat = (s, that = []) =>
  (Array.isArray(s?.tham?.vat) ? s.tham.vat : []).some((id) => !that.includes(id));

/* ---- đề bày trại mỗi tuần ---- */
/**
 * Các món được tính là một loại. Món đứng đầu mua được bằng Sickle từ sớm, nên đề nào cũng làm được mà không cần quà
 * của trò chơi.
 */
export const LOAI = {
  den: ['den', 'densach', 'gx_den', 'coden', 'odenmau', 'dengiay', 'denbuucuc', 'denga', 'muvui', 'dentroi', 'dentet'],
  ghe: ['ghe', 'gheban', 'gx_ghe', 'ghemuriel', 'xichdu'],
  ban: ['goc', 'banan'],
  hoa: ['hoa', 'bon', 'gx_bon', 'bonngay', 'canhdao', 'maivang'],
  cay: ['cay', 'caythong', 'quat'],
  rao: ['rao', 'raotrang', 'gx_rao'],
  duong: ['da', 'dagach', 'gx_gach'],
  bi: ['bi', 'xebi', 'gx_bi', 'bigiai', 'thapbi'],
  nuoc: ['gieng', 'boncham', 'gx_chim', 'bomnuoc', 'beca'],
  ong: ['tong'],
  rom: ['bunhin', 'bunhin2', 'bunhinhoa', 'gx_bunhin'],
};
/** Mười sáu đề xoay vòng: [mã, [[loại, mấy món], …]]. */
export const DE = [
  [
    'docsach',
    [
      ['den', 2],
      ['ghe', 1],
      ['ban', 1],
    ],
  ],
  [
    'loive',
    [
      ['duong', 4],
      ['den', 2],
    ],
  ],
  [
    'bidem',
    [
      ['bi', 2],
      ['den', 1],
      ['rao', 1],
    ],
  ],
  [
    'trabengieng',
    [
      ['nuoc', 1],
      ['ghe', 1],
      ['hoa', 2],
    ],
  ],
  [
    'raohoa',
    [
      ['rao', 3],
      ['hoa', 3],
    ],
  ],
  [
    'xomong',
    [
      ['ong', 1],
      ['hoa', 4],
    ],
  ],
  [
    'honchuyen',
    [
      ['ghe', 2],
      ['ban', 1],
      ['cay', 1],
    ],
  ],
  [
    'canhlua',
    [
      ['rom', 1],
      ['rao', 2],
      ['den', 1],
    ],
  ],
  [
    'trua',
    [
      ['cay', 2],
      ['ghe', 1],
    ],
  ],
  [
    'chocu',
    [
      ['cay', 1],
      ['den', 1],
      ['duong', 2],
    ],
  ],
  [
    'truocngo',
    [
      ['hoa', 4],
      ['duong', 2],
    ],
  ],
  [
    'bocui',
    [
      ['ban', 1],
      ['cay', 1],
      ['rao', 1],
    ],
  ],
  [
    'tiecbi',
    [
      ['bi', 2],
      ['ban', 1],
      ['ghe', 1],
    ],
  ],
  [
    'ngamsao',
    [
      ['ghe', 2],
      ['hoa', 1],
      ['cay', 1],
    ],
  ],
  [
    'bogieng',
    [
      ['nuoc', 1],
      ['duong', 4],
    ],
  ],
  [
    'ongtao',
    [
      ['ong', 1],
      ['cay', 2],
      ['hoa', 1],
    ],
  ],
].map(([id, can]) => ({ id, can }));
export const deTuan = (tuan) => DE[du(tuan * 5 + 3, DE.length)];
/** Các món của một góc nằm cách món đứng giữa nhiều nhất chừng này mét, khoảng năm ô đất. */
export const GAN_DE = 3.7;
/** Góc khá nhất trong trại theo đề: { dat, co, can, thieu: [[loại, còn mấy món]], x, z }. */
export function gocDe(s, de) {
  const can = de.can.reduce((n, [, m]) => n + m, 0),
    L = s.do.flatMap((o) => {
      const l = de.can.findIndex(([k]) => LOAI[k].includes(o.k));
      return l < 0 ? [] : [[l, ...center(ITEMS[o.k], o)]];
    });
  let hay = null;
  for (const [, x, z] of L) {
    const D = de.can.map(() => []);
    for (const [l, a, b] of L) {
      const d = Math.hypot(a - x, b - z);
      if (d <= GAN_DE) D[l].push(d);
    }
    let co = 0,
      xa = 0;
    D.forEach((q, l) => {
      const n = Math.min(de.can[l][1], q.length);
      co += n;
      xa += q
        .sort((a, b) => a - b)
        .slice(0, n)
        .reduce((a, b) => a + b, 0);
    });
    if (!hay || co > hay.co || (co === hay.co && xa < hay.xa)) hay = { co, xa, x, z, D: D.map((q) => q.length) };
    if (co === can && xa < 1) break;
  }
  return {
    dat: hay?.co === can,
    co: hay?.co ?? 0,
    can,
    thieu: de.can.map(([k, n], l) => [k, Math.max(0, n - (hay?.D[l] ?? 0))]).filter(([, n]) => n),
    x: hay?.x ?? 0,
    z: hay?.z ?? 0,
  };
}
/** Tuần này trại đã có huy hiệu chưa. */
export const huyHieu = (s) => !!s.tham?.de && s.tham.de.tuan === tuanTrai(s);
/** Quà của đề, xoay vòng theo số lần đạt: [món, mấy cái]. */
const QUA_DE = [
  ['bon', 1],
  ['ghe', 1],
  ['den', 1],
  ['tuonglun', 1],
  ['bi', 1],
  ['raotrang', 3],
  ['hoa', 3],
  ['boncham', 1],
];
export const quaDe = (s) => QUA_DE[du(nguyen(s.tham?.de?.n), QUA_DE.length)];
/** Treo huy hiệu tuần này. Trả về quà vừa nhận, null khi góc chưa đủ hoặc đã treo rồi. */
export function nhanDe(s) {
  if (huyHieu(s) || !gocDe(s, deTuan(tuanTrai(s))).dat) return null;
  const q = quaDe(s);
  (s.tham ??= {}).de = { tuan: tuanTrai(s), n: nguyen(s.tham.de?.n) + 1 };
  (s.co ??= {})[q[0]] = stock(s, q[0]) + q[1];
  return q;
}

/* ---- kiểm bản lưu ---- */
/** Món k đã được tặng mấy cái nhờ đồ giấu và đề bày trại. */
export const tangTham = (s, k) =>
  QUA_VAT.reduce((n, [m, q]) => n + (q.mon === k && soVat(s) >= m ? 1 : 0), 0) +
  QUA_DE.reduce(
    (n, [m, sl], i) => n + (m === k ? sl * Math.max(0, Math.ceil((nguyen(s.tham?.de?.n) - i) / QUA_DE.length)) : 0),
    0,
  );
const chuOk = (v, n = 128) => typeof v === 'string' && v.length <= n,
  dsOk = (L, n, f) => L === undefined || (Array.isArray(L) && L.length <= n && L.every(f));
/** Khuôn của s.tham. Trả về danh sách mã lỗi. */
export function khuonTham(s) {
  const t = s.tham;
  if (t === undefined) return [];
  if (!t || typeof t !== 'object' || Array.isArray(t) || !xongChuong(s)) return ['tham'];
  const w = tuanTrai(s),
    tuan = (o) => o === undefined || (!!o && Number.isInteger(o.tuan) && o.tuan <= w);
  const ok =
    (t.ngay === undefined || (Number.isInteger(t.ngay) && t.ngay <= ngayTrai(s))) &&
    dsOk(t.cho, 400, (x) => chuOk(x, 140)) &&
    dsOk(t.vat, VAT.length, (x) => VAT.includes(x)) &&
    new Set(t.vat).size === (t.vat?.length ?? 0) &&
    dsOk(
      t.dau,
      SO_DAU,
      (o) => !!o && chuOk(o.uid) && DAU.includes(o.d) && chuOk(o.ten, 40) && Number.isFinite(o.luc),
    ) &&
    tuan(t.de) &&
    tuan(t.khen) &&
    tuan(t.duoc) &&
    (t.de === undefined || (Number.isInteger(t.de.n) && t.de.n >= 1)) &&
    (t.khen === undefined || (dsOk(t.khen.cho, KHEN_TUAN, (x) => chuOk(x)) && Array.isArray(t.khen.cho))) &&
    (t.duoc === undefined || nguyen(t.duoc.n) === t.duoc.n);
  return ok ? [] : ['tham'];
}
export const TIM_NGAY = 10;
/**
 * So hai bản lưu. ngayQua: số ngày nhiều nhất có thể đã qua. Mỗi tuần nhiều nhất một huy hiệu, mỗi ngày nhiều nhất
 * TIM_NGAY món.
 */
export function kiemTham(truoc, sau, ngayQua) {
  const a = truoc.tham,
    b = sau.tham,
    l = [];
  if ((a?.vat ?? []).some((id) => !b?.vat?.includes(id)) || nguyen(b?.de?.n) < nguyen(a?.de?.n)) l.push('di-lui');
  if (soVat(sau) - soVat(truoc) > TIM_NGAY * ngayQua) l.push('vat-giau');
  const cung = !!truoc.that === !!sau.that,
    tuan = cung ? tuanTrai(sau) - tuanTrai(truoc) : ngayQua,
    moi = nguyen(b?.de?.n) - nguyen(a?.de?.n);
  if (moi > Math.max(0, tuan) + (cung && huyHieu(truoc) ? 0 : 1)) l.push('de-bay');
  return l;
}

/* ---- bạn học do máy dựng, chỉ dùng ở bản thử chưa nối HPVN ---- */
const BAY = { ban: 'banan', nuoc: 'boncham', duong: 'dagach', rao: 'raotrang' };
/** Bày góc theo đề vào trại s, chỗ trống gần giữa sân nhất. Không đủ chỗ thì để nguyên. */
export function bayDe(s, de) {
  const mon = de.can
      .flatMap(([k, n]) => Array.from({ length: n }, () => BAY[k] ?? LOAI[k][0]))
      .sort((a, b) => ITEMS[b].w * ITEMS[b].d - ITEMS[a].w * ITEMS[a].d),
    cho = [];
  for (let j = 0; j <= 10; j++) for (let i = -11; i <= 9; i++) cho.push([i, j]);
  cho.sort((a, b) => Math.hypot(a[0], a[1] - 5) - Math.hypot(b[0], b[1] - 5));
  const nen = taken(s),
    GAN = cho.map(([i, j]) => [i - 0, j - 5]).filter(([i, j]) => Math.hypot(i, j) < 3.6);
  for (const [i0, j0] of cho) {
    const m = new Map(nen),
      moi = [];
    for (const k of mon) {
      const q = GAN.find(([i, j]) => canPut(s, k, { i: i0 + i, j: j0 + j, r: 0 }, undefined, m));
      if (!q) break;
      const o = { k, i: i0 + q[0], j: j0 + q[1], r: 0, cu: 1 };
      moi.push(o);
      for (const [a, b] of cells(ITEMS[k], o)) m.set(`${a},${b}`, 1);
    }
    if (moi.length === mon.length && gocDe({ do: moi }, de).dat) {
      s.do.push(...moi);
      return true;
    }
  }
  return false;
}
/** Tuần này bạn học thứ mấy có huy hiệu: hai trong bốn người. */
export const banCoDe = (i, tuan) => du(tuan + i, 4) < 2;
/**
 * Bạn học vừa ghé (t là thư giúp của banGiupLai) thì tiện tay làm thêm một việc: đóng dấu nếu chưa có dấu trong sổ,
 * khen góc đẹp, không thì cho thú ăn vặt.
 */
export function gheThem(s, t) {
  const r = bam(`${t.uid}|${ngayTrai(s)}`),
    thu = (viec, d) => thuGhe(t.uid, t.ten, t.nha, viec, d, t.luc);
  if (!s.tham?.dau?.some((o) => o.uid === t.uid)) return thu('dau', { dau: DAU[bam(t.uid) % DAU.length] });
  if (huyHieu(s) && r % 2) return thu('khen');
  const C = ['bo', 'ga', 'cuu'].filter((c) => coCon(s, c));
  return thu('anvat', { con: C[r % C.length] });
}
