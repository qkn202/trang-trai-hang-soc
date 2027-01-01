// Nhịp giờ, lúc nào được cả nhà giúp, cú mệt
import { moHet } from '../luattro.js';
import { DAY, coMon, RECIPES } from './danhmuc.js';
import { bac } from './suasang.js';
import { soNgay } from './hoimua.js';
import { CHUONG1 } from './modan.js';
import { STORY } from './truyen.js';
import { seasonOf } from './lich.js';
import { seasonFactor, tocMua } from './ruong.js';
import { trongLo, TRUNG } from './conlo.js';
import { nhanhLo } from './congio.js';

/**
 * Hai nhịp thời gian, tính bằng giây. nhanh: chương một và bản thử. that: từ chương hai, chạy theo giờ máy chủ.
 * cay: từ gieo tới chín khi đủ nước. kho, khoHa: đất ướt được bao lâu.
 * uong: ở nhịp thật, cây uống hết nước sau chừng này thời gian lớn, nên giống nào cũng chỉ cần tưới một hai lần. bo: bò ăn xong. lo: một mẻ bánh.
 * Bảng that là bảng giờ chủ game duyệt 2027-01-01 (docs/de-xuat-gio-cho-2027-01.md): lúa vừa một lần ngồi, mỗi con vật một
 * nhịp riêng, nhân sâm gieo trước khi ngủ thì sáng ra chín. Đổi giờ ở đây thì tính lại GIA trong gia.js.
 */
export const PHUT = 60,
  GIO = 3600;
export const NHIP = {
  nhanh: {
    cay: {
      lua: 1.5 * DAY,
      dau: 1.1 * DAY,
      bi: 2 * DAY,
      man: 1.7 * DAY,
      ken: 1.2 * DAY,
      nhay: 1.8 * DAY,
      dautay: 1.3 * DAY,
      sam: 2.2 * DAY,
    },
    kho: DAY / 0.9,
    khoHa: DAY / 1.15,
    bo: 0.45 * DAY,
    ga: 0.5 * DAY,
    cuu: 0.5 * DAY,
    tao: 0.2 * DAY,
    lo: { banh: 14, banhbi: 20, banhtao: 18, keo: 14, nuoc: 18, sup: 22, aolen: 26 },
  },
  that: {
    cay: {
      lua: 3 * PHUT,
      dau: 30 * PHUT,
      bi: 4 * GIO,
      man: 90 * PHUT,
      ken: 10 * PHUT,
      nhay: 3 * GIO,
      dautay: 30 * PHUT,
      sam: 8 * GIO,
    },
    kho: GIO,
    khoHa: 47 * PHUT,
    uong: 0.85,
    bo: 30 * PHUT,
    ga: 15 * PHUT,
    cuu: 2 * GIO,
    tao: 45 * PHUT,
    lo: {
      banh: 5 * PHUT,
      banhbi: 15 * PHUT,
      banhtao: 12 * PHUT,
      keo: 8 * PHUT,
      nuoc: 12 * PHUT,
      sup: 20 * PHUT,
      aolen: 30 * PHUT,
    },
  },
};
/**
 * Trại mới: khi chưa mở đủ mọi trò thì mọi việc chờ chỉ mất chừng này phần thời gian (chủ game quyết 2026-12-29). Thợ
 * xây và ngày, mùa không đổi.
 */
export const CHO_MOI = 0.5;
const rut = (v) =>
    typeof v === 'number' ? v * CHO_MOI : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, rut(x)])),
  nuaNhip = (N) => {
    const { cay, bo, ga, cuu, tao, lo } = N;
    return { ...N, ...rut({ cay, bo, ga, cuu, tao, lo }) };
  };
let nua = null; // tính một lần khi cần
/** Đang ở nhịp trại mới (chờ còn một nửa) không. */
export const choNhanh = (s) => !moHet(s);
export const nhipKhi = (that, nhanh) => {
  const N = that ? NHIP.that : NHIP.nhanh;
  if (!nhanh) return N;
  nua ??= new Map([
    [NHIP.that, nuaNhip(NHIP.that)],
    [NHIP.nhanh, nuaNhip(NHIP.nhanh)],
  ]);
  return nua.get(N);
};
export const nhip = (s) => nhipKhi(!!s.that, choNhanh(s));

/**
 * Chương hai và ba: người nhà về tới đâu thì xúm vào giúp tới đó. Cây với món mà việc truyện đang làm còn thiếu thì chỉ mất chừng này giây, bò với gà cũng ăn nhanh,
 * để việc truyện chỉ phải chờ vài phút (không việc truyện nào chờ quá chừng tám phút). Chỉ đúng số còn thiếu, trồng dư thì lớn như thường. p.giup ghi ở luống lúc gieo.
 * GIUP_ME: đơn cần nhiều mẻ thì cả loạt mẻ cũng chỉ mất chừng này, mỗi mẻ không dưới nửa phút, nên đơn trên mười mẻ thì lâu hơn.
 */
export const GIUP_CAY = 4 * PHUT,
  GIUP_LO = 1.25 * PHUT,
  GIUP_THU = 1.25 * PHUT,
  GIUP_ME = 5 * PHUT;
export const dangGiup = (s) => !!s.that && s.story >= CHUONG1 && s.story < STORY.length && !!s.order?.need;
/** Việc truyện đang làm còn thiếu mấy món k; đồ đem nấu thì tính cả phần cho các mẻ còn phải nấu. */
export function conCan(s, k) {
  if (!dangGiup(s)) return 0;
  let n = s.order.need[k] ?? 0;
  if (RECIPES[k]) return n - s.bag[k] - trongLo(s, k);
  for (const q in s.order.need) if (RECIPES[q]?.need[k]) n += RECIPES[q].need[k] * Math.max(0, conCan(s, q));
  if (k === 'dau')
    n += Math.max(
      0,
      Math.ceil(Math.max(0, conCan(s, 'sua')) / (1 + bac(s, 'bo'))) - (s.cow?.food > 0 || s.cow?.milk > 0 ? 1 : 0),
    ); // đậu cho Cúc ăn để đủ sữa
  if (k === 'lua' && coMon(s, 'trung'))
    n += Math.max(0, Math.ceil(Math.max(0, conCan(s, 'trung')) / TRUNG) - (s.ga?.an > 0 || s.ga?.trung > 0 ? 1 : 0)); // lúa cho gà ăn để đủ trứng
  return n - (s.bag[k] ?? 0);
}
/**
 * Việc truyện kiểu "gặt mấy luống": còn thiếu mấy lượt gặt. Lúc đó giống nào cũng được giúp, vì luống có khi đang kẹt
 * cây dài ngày.
 */
const gatThieu = (s) => (dangGiup(s) && s.order.viec?.[0] === 'gat' ? Math.max(0, s.order.viec[1] - (s.viec ?? 0)) : 0);
export const giupCay = (s, k) => {
  const g = gatThieu(s);
  return (g || conCan(s, k)) - s.plots.filter((p) => p.giup && (g || p.crop === k)).length > 0;
};
/** Việc mới vừa tới: luống đang trồng sẵn đúng giống thì cũng được giúp luôn. */
export function giupLuong(s) {
  if (!dangGiup(s)) return;
  for (const p of s.plots) if (p.crop && p.g < 1 && !p.giup && giupCay(s, p.crop)) p.giup = 1;
  if (s.cow?.food > 0 && conCan(s, 'sua') > 0) s.cow.food = Math.min(s.cow.food, anGiup(s, 'bo'));
  if (s.ga?.an > 0 && conCan(s, 'trung') > 0) s.ga.an = Math.min(s.ga.an, anGiup(s, 'ga'));
  giupMe(s);
}
/** Bò hay gà được giúp thì bữa này chỉ còn mấy phần. */
export const anGiup = (s, k) => Math.min(1, GIUP_THU / nhip(s)[k]);
/** Việc truyện cần tất cả mấy mẻ ở lò hay vạc này, và mỗi mẻ được giúp thì mất mấy giây. */
const meDon = (s, o) =>
  Object.keys(s.order?.need ?? {}).reduce(
    (n, q) => n + (RECIPES[q] && (RECIPES[q].o ?? 'oven') === o ? s.order.need[q] : 0),
    0,
  );
export const gioGiup = (s, k) =>
  Math.min(GIUP_LO, Math.max(30, GIUP_ME / Math.max(1, meDon(s, RECIPES[k].o ?? 'oven'))));
/** Mẻ đang nướng dở hay đang xếp hàng mà việc truyện cần thì cũng được đẩy nhanh, tính đúng số còn thiếu. */
function giupMe(s) {
  for (const o of ['oven', 'vac']) {
    const m = s[o];
    if (!m?.kind) continue;
    const da = {};
    const day = (k, p) => {
      const thieu = (s.order.need[k] ?? 0) - (s.bag[k] ?? 0) - (da[k] ?? 0);
      da[k] = (da[k] ?? 0) + 1;
      if (thieu <= 0) return p;
      const n = nhip(s).lo[k] / nhanhLo(s, k);
      return Math.max(p, 1 - Math.min(n, gioGiup(s, k)) / n);
    };
    m.p = day(m.kind, m.p);
    if (m.cho?.length) m.cho = m.cho.map(([k, p]) => [k, day(k, p)]);
  }
}
/** Mỗi giây luống p lớn thêm bao nhiêu khi đủ nước. */
export const tocCay = (s, p) => {
  const v = (tocMua(s, p) * (1 + 0.05 * bac(s, 'giong'))) / nhip(s).cay[p.crop];
  return p.giup ? Math.max(v, 1 / GIUP_CAY) : v;
};
/** Gieo giống k, nấu món k bây giờ thì mất chừng mấy giây. */
export const gioCay = (s, k) => {
  const n = nhip(s).cay[k] / seasonFactor(seasonOf(s), k);
  return giupCay(s, k) ? Math.min(n, GIUP_CAY) : n;
};
export const gioLam = (s, k) => {
  const n = nhip(s).lo[k] / nhanhLo(s, k);
  return conCan(s, k) > 0 ? Math.min(n, gioGiup(s, k)) : n;
};

export const SOIL_NAMES = ['bạc màu', 'hơi nghèo', 'tốt', 'màu mỡ'];
export const MILL_COST = 360; // sửa xe bay của bác Arthur
export const LUN_XU = 10,
  LUN_NGAY = 15; // tiền công ném một thần lùn vườn, trả tối đa chừng này con mỗi ngày
export const DON_DOI = 3; // số đơn đầu ngày được trả gấp đôi
/**
 * Cú bay nhiều thì mệt: từ đơn thứ mấy trong ngày thì mỗi đơn còn được trả mấy phần. Người chơi vài lượt một ngày không chạm tới.
 * Mốc mệt giống nhau cho mọi trại, không đổi theo giờ chờ.
 * Từ đơn thứ CU_NGHI trong ngày cú nghỉ hẳn, không chở Sickle nữa (chủ game duyệt 2027-01-01, số đo ở docs/de-xuat-kinh-te-2027-01.md):
 * đơn vẫn giao được, quà kèm và sổ đếm vẫn tính. Người ngồi liền dưới ba giờ rưỡi không chạm tới; máy cày 24 giờ thì hết lợi.
 */
export const CU_NGHI = 300;
export const CU_MET = [
  [CU_NGHI, 0],
  [150, 0.2],
  [100, 0.3],
];
export const phanDon = (n) => (n < DON_DOI ? 2 : (CU_MET.find(([tu]) => n >= tu)?.[1] ?? 1));
/** Đơn kế tiếp của hôm nay được trả mấy phần. */
export const phanNay = (s) => phanDon(soNgay(s).don);
/** Hôm nay cú đã nghỉ chở Sickle chưa. */
export const cuNghi = (s) => phanNay(s) === 0;
