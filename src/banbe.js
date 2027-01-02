// Luật thăm trại bạn: xem được gì, giúp được gì, quà gì. Hàm thuần, máy chủ chép dùng chung.
// Không chuyển Sickle hay hàng giữa hai người, nên lập nhiều tài khoản cũng không lợi gì.
import { sachAo } from './ao.js';
import { tuanTrai } from './cap.js';
import { MOC, NAM, THIEP_TET, mocCao } from './lichtet.js';
import { quaBa } from './quaba.js';
import { coTrang, sachLe } from './lichle.js';
import {
  CROPS,
  ITEMS,
  canPut,
  daMo,
  denGio,
  hopMua,
  newGame,
  ngayThat,
  nhanQua,
  seasonOf,
  water,
  xongChuong,
  MAX_PLOTS,
} from './rules.js';

export const GIUP_NGAY = 3,
  QUA_GIUP = 2; // mỗi ngày giúp ba trại có quà: chọn một trong ba thứ, ngang hai bao phân (quaba.js)
/** Thiệp chọn sẵn, không có ô gõ chữ, để không phải duyệt lời lẽ. */
export const THIEP = {
  chao: 'Mình ghé chơi mà bạn đi vắng. Trại đẹp quá!',
  bi: 'Bí nhà bạn to thật, bác Hagrid mà thấy thì mê.',
  cuc: 'Mình vuốt đầu bò Cúc rồi. Nó đòi thêm đậu.',
  lun: 'Mình thấy một thần lùn núp sau giếng đó, coi chừng!',
  hoa: 'Vườn hoa của bạn thơm tới tận lò sưởi.',
  choi: 'Hôm nào thi bay chổi với mình nhé!',
  banh: 'Ngửi thấy mùi bánh mà không dám ăn vụng.',
  ngu: 'Cú nhà bạn ngủ gật kìa. Để nó nghỉ một chút nhé.',
};
/** Mọi tấm thiệp máy chủ nhận: thiệp thường và tám tấm chúc Tết. */
const MOI_THIEP = { ...THIEP, ...THIEP_TET };
/** Mốc tình bạn: tổng số lần giúp. Quà là đồ bày trong sân. */
export const MOC_BAN = [
  [1, { co: { hoa: 3 } }],
  [6, { mon: 'chongchong' }],
  [15, { ba: 8 }],
  [30, { mon: 'xichdu' }],
  [60, { co: { bon: 4 } }],
  [120, { mon: 'leutrai' }],
];

/** Danh bạ tối đa, và mã trại sáu ký tự để tìm nhau. Bỏ O, 0, I, 1, L cho khỏi đọc nhầm. */
export const BAN_TOI_DA = 40,
  CHU_MA = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
export const docMa = (t) => {
    const m = String(t ?? '')
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '');
    return m.length === 6 && [...m].every((c) => CHU_MA.includes(c)) ? m : null;
  },
  veMa = (m) => (m ? `${m.slice(0, 3)} ${m.slice(3)}` : '');
/** Cảm ơn được trong mấy ngày sau khi khách ghé, và dấu khách nằm trong sân bao lâu. */
export const HAN_CAM_ON = 7 * 864e5,
  DAU_LAU = 48 * 36e5;

/** Món k đã được tặng mấy cái nhờ giúp bạn. */
export const tangBan = (s, k) =>
  MOC_BAN.slice(0, s.ban?.moc ?? 0).reduce((t, [, q]) => t + (q.mon === k ? 1 : 0) + (q.co?.[k] ?? 0), 0);
/** Trại nào được phép có lò sưởi. Mốc tự dựng là MO_DAN.floo; trại cũ có lò sớm hơn mốc đó thì vẫn hợp lệ. */
export const flooDuoc = (s) => xongChuong(s);
/** Lò đang nằm trong khay Xây, chưa bày ra sân. */
export const flooKhay = (s) => !!s.co?.lofloo && !s.do.some((o) => o.k === 'lofloo');
/** Lò sưởi tự có một lần, đặt vào chỗ trống gần sân nhất. */
export function dungFloo(s) {
  if (!flooDuoc(s) || s.do.some((o) => o.k === 'lofloo') || s.co?.lofloo) return false;
  s.ban ??= { ngay: -1, giup: [], n: 0, moc: 0, ai: {}, so: [] };
  /* thư của khách có thể tới trước khi có lò */
  s.co ??= {};
  let best = null,
    bd = 1e9;
  const lo = s.do.find((o) => o.k === 'lo'),
    truocLo = (i, j) =>
      !!lo && j >= lo.j && j < lo.j + 6 && i > lo.i - 3 && i < lo.i + 5; /* đứng trước lò bánh thì che mất lò */
  for (let j = -9; j < 13; j++)
    for (let i = -13; i < 11; i++) {
      const o = { i, j, r: 0 },
        d = Math.hypot(i + 6, (j + 1) * 1.5) + (truocLo(i, j) ? 7 : 0);
      if (d < bd && canPut(s, 'lofloo', o)) {
        bd = d;
        best = o;
      }
    }
  if (best) s.do.push({ k: 'lofloo', ...best, cu: 1 });
  else s.co.lofloo = 1;
  return true;
}
const homNay = (s) => {
  const n = s.that ? s.that.ngay : s.day,
    b = s.ban;
  if (b.ngay !== n) {
    b.ngay = n;
    b.giup = [];
  }
  return b;
};
export const daGiup = (s, uid) => !!s.ban && homNay(s).giup.includes(uid),
  conGiup = (s) => (s.ban ? Math.max(0, GIUP_NGAY - homNay(s).giup.length) : 0);
/** Ghi một lần giúp trại uid. Trả về quà vừa nhận, null khi trại này hôm nay giúp rồi. */
export function ghiGiup(s, uid) {
  if (!s.ban || daGiup(s, uid)) return null;
  const b = homNay(s),
    co = b.giup.length < GIUP_NGAY,
    r = { qua: [], ba: [], mon: null, tim: 0 };
  b.giup.push(uid);
  b.n += 1;
  b.ai[uid] = (b.ai[uid] ?? 0) + 1;
  r.tim = timBan(s, uid);
  if (co) r.ba.push(quaBa(s, 'giup', QUA_GIUP));
  const m = MOC_BAN[b.moc];
  if (m && b.n >= m[0]) {
    b.moc += 1;
    if (m[1].co) r.qua.push(nhanQua(s, m[1]));
    if (m[1].ba) r.ba.push(quaBa(s, 'ban', m[1].ba));
    if (m[1].mon) {
      r.mon = m[1].mon;
      s.co ??= {};
      s.co[r.mon] = (s.co[r.mon] ?? 0) + 1;
    }
  }
  return r;
}
/** Tình bạn với một người, 0 tới 5 trái tim. */
export const timBan = (s, uid) => {
  const n = s.ban?.ai?.[uid] ?? 0;
  return n >= 40 ? 5 : n >= 20 ? 4 : n >= 9 ? 3 : n >= 3 ? 2 : n ? 1 : 0;
};

/** Phần trại cho người khác xem. Không có Sickle, túi đồ, đơn hàng, tên tài khoản hay giờ giấc chơi. */
const O_XEM = [
  'v',
  'gia4',
  'nhip2',
  'seed',
  'day',
  't',
  'weather',
  'next',
  'story',
  'stage',
  'kim',
  'khu',
  'cuoi',
  'can',
  'nha',
  'mo',
];
export function traiXem(s) {
  const o = {};
  for (const k of O_XEM) if (s[k] !== undefined) o[k] = structuredClone(s[k]);
  if (o.cuoi) o.cuoi = { b: o.cuoi.b };
  const ao = sachAo(s.ao, true);
  if (ao) o.ao = ao;
  o.plots = s.plots.map(({ i, j, crop, g, wet, soil, last, hurt, giong }) => ({
    i,
    j,
    crop,
    g,
    wet,
    soil,
    last,
    hurt,
    cu: 1,
    ...(giong ? { giong } : {}),
  }));
  o.do = s.do.map(({ k, i, j, r }) => ({ k, i, j, r, cu: 1 }));
  o.lon = Object.fromEntries(Object.entries(s.lon ?? {}).map(([k, v]) => [k, { bac: v.bac ?? 0, tu: v.tu ?? 0 }]));
  if (s.nang) o.nang = structuredClone(s.nang);
  if (s.cuu) o.cuu = { len: s.cuu.len ? 1 : 0 };
  if (s.that) o.that = { ...s.that };
  const tet = sachTet(s.tet && { ...s.tet, moc: mocCao(s) });
  if (tet) o.tet = tet;
  if (s.tham?.de && s.tham.de.tuan === tuanTrai(s)) o.huyDe = s.tham.de.tuan;
  /* huy hiệu đề bày trại của tuần này */
  const le = sachLe(s.le);
  if (le && coTrang(s, le.mac)) o.le = le;
  return o;
}
/**
 * Phần Tết cho khách xem: cây nêu cao tới bậc nào, cả nhà có đang mặc áo Tết không. het: khách không chơi hội ở trại
 * này.
 */
const sachTet = (T) =>
  NAM[T?.nam]
    ? { nam: T.nam, b: 0, moc: Math.min(MOC.length, Math.max(0, T.moc | 0)), het: 1, ...(T.mac ? { mac: 1 } : {}) }
    : null;
/** Dựng lại thành trại đầy đủ để vẽ. Ô thiếu lấy theo trại mới, ô lạ bỏ đi. */
export function moXem(x) {
  const g = newGame(1),
    s = {
      ...g,
      ...Object.fromEntries(
        Object.entries(x ?? {}).filter(
          ([k]) => O_XEM.includes(k) || ['plots', 'do', 'lon', 'nang', 'that'].includes(k),
        ),
      ),
    };
  s.do = (Array.isArray(s.do) ? s.do : g.do)
    .filter((o) => Object.hasOwn(ITEMS, o?.k) && Number.isFinite(o.i) && Number.isFinite(o.j))
    .map((o) => ({ k: o.k, i: o.i, j: o.j, r: o.r | 0, cu: 1 }));
  for (const q of g.do) if (ITEMS[q.k].nha && !s.do.some((o) => o.k === q.k)) s.do.push(q);
  s.plots = (Array.isArray(s.plots) ? s.plots : g.plots)
    .filter((p) => Number.isFinite(p?.i) && Number.isFinite(p?.j))
    .map((p) => ({
      cu: 1,
      last: null,
      hurt: false,
      ...p,
      crop: Object.hasOwn(CROPS, p.crop) ? p.crop : null,
      g: Math.min(1, Math.max(0, +p.g || 0)),
      wet: Math.min(1, Math.max(0, +p.wet || 0)),
      soil: Math.min(3, Math.max(0, p.soil | 0)),
    }));
  if (s.weather === 'mua') for (const p of s.plots) p.wet = 1;
  /* trời đang mưa thì ruộng không khát */
  const ao = sachAo(x?.ao, true);
  if (ao) s.ao = ao;
  s.xu = 0;
  s.co = {};
  s.cho = [];
  if (x?.cuu) s.cuu = { len: x.cuu.len ? 1 : 0, p: 0 };
  const tet = sachTet(x?.tet);
  if (tet) s.tet = tet;
  if (Number.isInteger(x?.huyDe)) s.tham = { de: { tuan: x.huyDe, n: 1 } };
  const le = sachLe(x?.le);
  if (le) s.le = le;
  return s;
}
/** Luống nào ở trại đang xem cần tưới. */
export const canTuoi = (s) =>
  (s.weather === 'mua' ? [] : s.plots).flatMap((p, i) => (p.crop && p.g < 1 && p.wet <= 0.35 ? [i] : []));

/** Máy chủ dùng: ghi lần giúp vào hộp thư của chủ trại. luong chỉ nhận số luống, tối đa MAX_PLOTS. */
export const thuGiup = (ten, nha, d) => ({
  kind: 'giup',
  ...(d.uid ? { uid: d.uid } : {}),
  ten: String(ten ?? '').slice(0, 40),
  nha,
  viec: d.viec === 'tuoi' ? 'tuoi' : 'thiep',
  ...(d.viec === 'tuoi'
    ? {
        luong: [
          ...new Set(
            (Array.isArray(d.luong) ? d.luong : []).filter((i) => Number.isInteger(i) && i >= 0 && i < MAX_PLOTS),
          ),
        ],
      }
    : { thiep: Object.hasOwn(MOI_THIEP, d.thiep) ? d.thiep : 'chao' }),
  luc: d.luc,
});
/** Thư ngắn giữa hai người quen: xin kết bạn, đã nhận lời, cảm ơn. Không có chữ tự do. */
export const thuBan = (uid, ten, nha, viec, luc) => ({
  kind: 'ban',
  uid,
  ten: String(ten ?? '').slice(0, 40),
  nha,
  viec,
  luc,
});
const VIEC_BAN = ['xin', 'nhan', 'camon'];
/**
 * Chủ trại nhận thư: nước được tính từ lúc bạn tưới, nên cây lớn đúng như thể mình tự tưới lúc đó. Trả về các việc để
 * kể lại.
 */
export function nhanGiup(s, L, nay) {
  const ds = L.filter((e) => e?.kind === 'giup' || (e?.kind === 'ban' && VIEC_BAN.includes(e.viec))).sort(
      (a, b) => (a.luc ?? 0) - (b.luc ?? 0),
    ),
    ra = [];
  if (!ds.length) return { ra, ev: [] };
  const chua = !s.ban && !daMo(s, 'floo');
  /* trại còn nhỏ, chưa có lò sưởi: vẫn được tưới giùm, chỉ chưa ghi sổ khách */
  s.ban ??= {
    ngay: -1,
    giup: [],
    n: 0,
    moc: 0,
    ai: {},
    so: [],
  };
  const ev = [];
  for (const e of ds) {
    const o = {
      ten: String(e.ten ?? 'Một người bạn').slice(0, 40),
      nha: e.nha ?? null,
      viec: e.viec,
      luc: e.luc ?? nay,
      ...(typeof e.uid === 'string' && e.uid.length <= 128 ? { uid: e.uid } : {}),
    };
    if (e.viec === 'tuoi') {
      if (e.luc > (s.luc ?? nay) && e.luc <= nay) ev.push(...denGio(s, e.luc));
      o.n = 0;
      for (const i of e.luong ?? []) {
        const p = s.plots[i];
        if (p?.crop && p.g < 1 && water(s, i)) {
          o.n += 1;
          o.o ??= i;
        }
      }
    } else if (e.kind === 'giup') o.thiep = Object.hasOwn(MOI_THIEP, e.thiep) ? e.thiep : 'chao';
    ra.push(o);
    s.ban.so.unshift(o);
  }
  if (chua) {
    delete s.ban;
    return { ra, ev };
  }
  s.ban.so.length = Math.min(s.ban.so.length, 20);
  s.ban.moi = (s.ban.moi ?? 0) + ra.length;
  return { ra, ev };
}
/** Khách đã giúp mà mình chưa cảm ơn. */
const GIUP = ['tuoi', 'thiep', 'anvat'];
export const choCamOn = (o, nay) => !!o.uid && !o.on && GIUP.includes(o.viec) && nay - o.luc < HAN_CAM_ON;
/** Những người chờ một lời cảm ơn, mỗi người một lần. */
export const dsCamOn = (s, nay) => [...new Set((s.ban?.so ?? []).filter((o) => choCamOn(o, nay)).map((o) => o.uid))];
export const daCamOn = (s, uid) => {
  for (const o of s.ban?.so ?? []) if (o.uid === uid && GIUP.includes(o.viec)) o.on = 1;
};
/**
 * Dấu khách trong sân: bốn lượt tưới, ba tấm thiệp và hai lượt cho thú ăn vặt mới nhất chưa được cảm ơn. o: luống đã
 * tưới.
 */
export const dauKhach = (s, nay) => {
  const L = (s.ban?.so ?? []).filter((o) => !o.on && nay - o.luc < DAU_LAU),
    co = new Set();
  return [
    ...L.filter((o) => o.viec === 'tuoi' && o.n && s.plots[o.o] && !co.has(o.o) && co.add(o.o)).slice(0, 4),
    ...L.filter((o) => o.viec === 'thiep').slice(0, 3),
    ...L.filter((o) => o.viec === 'anvat').slice(0, 2),
  ];
};
const LOI_BAN = {
    xin: 'muốn kết bạn với bạn',
    nhan: 'giờ có tên trong danh bạ của bạn',
    camon: 'cảm ơn bạn đã ghé giúp',
    dau: 'đóng một con dấu vào sổ khách',
    khen: 'khen góc bày tuần này của bạn',
  },
  CON_VAT = { bo: 'Cúc', ga: 'gà Dậu', cuu: 'cừu Ba Dư' };
export const loiGiup = (o) =>
  LOI_BAN[o.viec] ??
  (o.viec === 'anvat' ? `cho ${CON_VAT[o.con] ?? 'Cúc'} ăn vặt` : null) ??
  (o.viec === 'tuoi'
    ? o.n
      ? `tưới giúp ${o.n} luống`
      : 'ghé tưới, mà ruộng còn ướt'
    : `để lại thiệp: “${MOI_THIEP[o.thiep]}”`);

/* ---- trại bạn học do máy dựng, chỉ dùng ở bản thử chưa nối HPVN ---- */
const ngauTu = (seed) => {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
export const BAN_THU = [
  {
    uid: 'thu-neville',
    ten: 'Neville',
    nha: 'Gryffindor',
    cap: 14,
    hieu: 'Bàn tay xanh',
    ao: { nha: { k: 'co', t: 'baha' }, kho: { t: 'baha' } },
    loi: 'Trồng gì cũng xanh, kể cả thứ biết cắn.',
    do: [
      'conghoa',
      'bon',
      'bon',
      'hoa',
      'hoa',
      'hoa',
      'hoa',
      'tuhat',
      'uphan',
      'ghe',
      'boncham',
      'boncham',
      'cay',
      'cay',
    ],
    cay: ['nhay', 'sam', 'dau', 'man'],
    bo: {
      hangsoc: [-13, -6],
      xebay: [-11, -18],
      kho: [4, -19],
      chuong: [-5, -18],
      lo: [-3, 5],
      ga: [6, 6],
      luong: [
        [1, -4],
        [5, -4],
        [1, 0],
        [5, 0],
        [1, 4],
        [-7, 7],
        [-7, 11],
      ],
    },
  },
  {
    uid: 'thu-hannah',
    ten: 'Hannah',
    nha: 'Hufflepuff',
    cap: 11,
    hieu: 'Hàng xóm vàng',
    ao: { nha: { k: 'rom', t: 'bo', g: 'trang' }, kho: { m: 'vang' } },
    loi: 'Nướng bánh từ gà gáy.',
    giay: 'Tớ mang bánh ra chợ rồi. Ruộng hơi khát, cậu tưới giúp nhé, trên bệ cửa còn phần cậu đấy.',
    do: ['kebanh', 'banan', 'banan', 'giachoi', 'bon', 'hoa', 'hoa', 'den', 'den', 'ghe', 'thungthu', 'cay'],
    cay: ['lua', 'lua', 'bi', 'dau'],
    bo: {
      hangsoc: [1, -20],
      xebay: [-13, -16],
      kho: [-7, -20],
      chuong: [-8, -7],
      lo: [4, -5],
      ga: [7, 0],
      luong: [
        [-6, 0],
        [-2, 0],
        [2, 0],
        [-6, 4],
        [-2, 4],
        [2, 4],
        [-2, 8],
      ],
    },
  },
  {
    uid: 'thu-cho',
    ten: 'Cho',
    nha: 'Ravenclaw',
    cap: 19,
    hieu: 'Mắt cú mèo',
    ao: { nha: { k: 'vay', t: 'sua', g: 'lam' }, kho: { m: 'lam', g: 'lam' } },
    loi: 'Thích đèn lồng và chong chóng.',
    giay: 'Tớ đang tập bay. Đừng tắt đèn lồng nhé, từ trên cao tớ nhìn chúng để tìm đường về.',
    do: [
      'chongchong',
      'chongchong',
      'den',
      'den',
      'odenmau',
      'xichdu',
      'quanco',
      'hoa',
      'hoa',
      'bon',
      'bon',
      'ghe',
      'cay',
    ],
    cay: ['ken', 'ken', 'man', 'nhay'],
    bo: {
      hangsoc: [-12, 0],
      xebay: [4, -17],
      kho: [-8, -20],
      chuong: [-9, 11],
      lo: [-3, 11],
      ga: [2, 10],
      luong: [
        [2, -4],
        [6, -4],
        [2, 0],
        [6, 0],
        [2, 4],
        [6, 4],
      ],
    },
  },
  {
    uid: 'thu-theodore',
    ten: 'Theodore',
    nha: 'Slytherin',
    cap: 9,
    hieu: 'Giáo sư Số Học',
    ao: { nha: { m: 'luc', t: 'bac', g: 'den' }, kho: { m: 'luc', g: 'den' } },
    loi: 'Ít nói, vườn thì gọn từng viên đá.',
    giay: 'Không có nhà. Đi trên lối sỏi. Cảm ơn đã ghé.',
    do: ['caythong', 'da', 'da', 'da', 'da', 'da', 'da', 'tuonglun', 'den', 'goc', 'goc', 'tong', 'caythong'],
    cay: ['sam', 'bi', 'nhay', 'dau'],
    bo: {
      hangsoc: [-3, -20],
      xebay: [-11, -15],
      kho: [-11, -20],
      chuong: [1, -6],
      lo: [-7, -6],
      ga: [6, 9],
      luong: [
        [-7, 1],
        [-3, 1],
        [1, 1],
        [5, 1],
        [-7, 6],
        [-3, 6],
        [1, 6],
      ],
    },
  },
];
/** Xếp trại theo bản vẽ riêng: nhà và xưởng về chỗ mới, luống theo sau, món lặt vặt nào vướng thì bỏ. */
function xepLai(s, bo) {
  const cu = s.do;
  s.do = [];
  s.plots = [];
  const nha = cu.filter((o) => ITEMS[o.k].nha),
    dat = (o) => {
      if (canPut(s, o.k, o)) s.do.push(o);
    };
  for (const o of nha) {
    const [i, j] = bo[o.k] ?? [o.i, o.j],
      m = { ...o, i, j };
    s.do.push(canPut(s, o.k, m) ? m : o);
  }
  for (const [i, j] of bo.luong)
    if (canPut(s, 'luong', { i, j, r: 0 }))
      s.plots.push({ i, j, crop: null, g: 0, wet: 0, soil: 2, last: null, hurt: false, cu: 1 });
  for (const o of cu) if (!ITEMS[o.k].nha && !cheLuong(s, o.k, o) && !satQua(s, o.k, o)) dat(o);
}
/** Cây cao đứng ngay trước luống hay chuồng bò thì che mất chúng. */
const CAO = ['cay', 'caythong', 'conghoa', 'leutrai', 'tuhat', 'quanco'];
const cheLuong = (s, k, o) =>
  CAO.includes(k) &&
  [...s.plots.map((p) => [p, ITEMS.luong]), ...s.do.filter((q) => q.k === 'chuong').map((q) => [q, ITEMS.chuong])].some(
    ([p, m]) => o.i + 2 > p.i && o.i < p.i + m.w && o.j >= p.j && o.j < p.j + m.d + 4,
  );
/** Ghế, xích đu phải chừa lối ngồi: cách luống, nhà, chuồng và mọi món khác ít nhất một ô về mọi phía. */
const satQua = (s, k, o) => {
  if (k !== 'ghe' && k !== 'xichdu') return false;
  const co = (m, r) => (r % 2 ? [m.d, m.w] : [m.w, m.d]),
    [w, d] = co(ITEMS[k], o.r ?? 0);
  return [...s.plots.map((p) => [p, ITEMS.luong]), ...s.do.filter((q) => q !== o).map((q) => [q, ITEMS[q.k]])].some(
    ([p, m]) => {
      const [a, b] = co(m, p.r ?? 0);
      return o.i + w + 1 > p.i && o.i - 1 < p.i + a && o.j + d + 1 > p.j && o.j - 1 < p.j + b;
    },
  );
};
/** Trại của một bạn học: cùng ngày thì giống nhau, ngày khác thì ruộng khác. */
export function traiThu(b, ngay, chu) {
  let h = 7;
  for (const c of b.uid) h = (h * 31 + c.charCodeAt(0)) | 0;
  const r = ngauTu(h),
    n = ngauTu(h ^ Math.imul(ngay, 2654435761)),
    s = newGame(Math.abs(h) % 9999);
  Object.assign(s, {
    stage: 5,
    story: 9,
    mo: true,
    day: chu.day,
    t: chu.t,
    weather: chu.weather,
    next: chu.next,
    nha: b.nha,
    ao: structuredClone(b.ao),
    kim: { ...s.kim },
    that: chu.that ? { ...chu.that } : undefined,
  });
  if (b.bo) xepLai(s, b.bo);
  s.do = s.do.filter((o) => ITEMS[o.k].nha || r() < 0.55);
  for (const [i, j] of [
    [-8, 8],
    [4, 8],
    [-8, 4],
  ])
    if (s.plots.length < 8 && canPut(s, 'luong', { i, j, r: 0 }))
      s.plots.push({ i, j, crop: null, g: 0, wet: 0, soil: 2, last: null, hurt: false, cu: 1 });
  s.do = s.do.filter((o) => !satQua(s, o.k, o)); /* luống thêm sau có thể áp sát cái ghế đã đặt */
  for (const k of b.do)
    for (let q = 0; q < 60; q++) {
      const o = {
        i: Math.floor(r() * 24) - 13,
        j: Math.floor(r() * 20) - 6,
        r: ITEMS[k].xoay ? (r() < 0.8 ? 0 : 1) : 0,
      };
      if (canPut(s, k, o) && !cheLuong(s, k, o) && !satQua(s, k, o)) {
        s.do.push({ k, ...o, cu: 1 });
        break;
      }
    }
  const mua = seasonOf(s),
    hop = b.cay.filter((c) => hopMua(mua, c));
  s.plots.forEach((p, i) => {
    const crop = n() < 0.8 ? (hop.length ? hop : ['lua'])[Math.floor(n() * Math.max(1, hop.length))] : 'lua',
      g = n();
    Object.assign(p, {
      crop,
      g: g > 0.82 ? 1 : 0.15 + g * 0.8,
      wet: n() < 0.45 ? 0.1 : 0.8,
      soil: 1 + Math.floor(n() * 3),
      i: p.i,
      j: p.j,
    });
    if (i === 0) Object.assign(p, { g: 0.4, wet: 0.1 });
  });
  return s;
}
/** Bạn học thỉnh thoảng cũng sang giúp lại: mỗi ngày nhiều nhất một lần, chỉ người mình đã giúp. */
export function banGiupLai(s, nay) {
  const n = s.that ? ngayThat(nay) : s.day,
    b = s.ban;
  if (!b || b.lai === n) return null;
  b.lai = n;
  const quen = BAN_THU.filter((x) => b.ai[x.uid]),
    bo = Object.keys(s.tet && !s.tet.het ? THIEP_TET : THIEP);
  if (!quen.length) return null;
  const r = ngauTu(n * 97 + b.n),
    x = quen[Math.floor(r() * quen.length)],
    kho = canTuoi(s),
    tuoi = kho.length && r() < 0.6;
  return thuGiup(
    x.ten,
    x.nha,
    tuoi
      ? { uid: x.uid, viec: 'tuoi', luong: kho.slice(0, 2), luc: nay }
      : { uid: x.uid, viec: 'thiep', thiep: bo[Math.floor(r() * bo.length)], luc: nay },
  );
}
