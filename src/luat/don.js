// Đơn hàng: ra đơn, giao, đổi đơn, lời nhờ sáng nay
import { SEASON_DAYS, SEASONS, CROPS, MO, coMon, RECIPES } from './danhmuc.js';
import { giupLuong, MILL_COST, LUN_XU, LUN_NGAY, phanNay } from './nhip.js';
import { bac, datGan } from './suasang.js';
import { hoiNay, soNgay, tien } from './hoimua.js';
import { CHUONG1, daMo, DU_PHAN } from './modan.js';
import { STORY } from './truyen.js';
import { NANG_MON, MAM_TU, MON_MAM, capDon, giaMam, EXTRA, nhoNgay, NHO, LON_DON, QUA_DON } from './gia.js';
import { rand, seasonIndex, seasonOf, rollWeather } from './lich.js';
import { stock } from './datmon.js';
import { dem } from './phep.js';
import { CHAM_DONG, has, take, seasonFactor } from './ruong.js';
import { trongLo, dungVac } from './conlo.js';
import { nangChoBac } from './thoigian.js';

/** Đơn hàng hay việc đang làm đã đủ để trả chưa. */
export const ready = (s) => (s.order.viec ? s.viec >= s.order.viec[1] : has(s, s.order.need));
/** Đơn cú hằng ngày: mỗi người nhà một giọng, không lặp lại người vừa nhờ. */
/** Đơn chỉ hỏi món đã mở; ai không còn cây táo nào thì không bị hỏi món có táo. */
const lamDuoc = (s) => (e) =>
  (e.who !== 'fleur' || (s.cuoi?.b ?? 0) >= 1) &&
  Object.keys(e.need).every(
    (k) => coMon(s, k) && (!['tao', 'banhtao', 'nuoc'].includes(k) || s.do.some((o) => o.k === 'cay')),
  );
/**
 * Mỗi đơn có bốn lời (loidon.js). Số thứ tự lời đi theo số đơn đã giao, nên lần sau gặp lại món này thì nghe câu khác.
 */
const coLoi = (s, e) => {
  if (!e) return e;
  const l = ((s.dem?.don ?? 0) * 3 + EXTRA.indexOf(e) + (s.cho?.length ?? 0)) % 4;
  return l ? { ...e, l } : { ...e };
};
/**
 * Mỗi đơn mang một số riêng, rút lúc ra đơn: ba nguyên liệu chọn thay Sickle (laynl.js) suy từ số này nên đứng yên tới
 * lúc giao. Chỉ nhìn số ngẫu nhiên đang có, không rút thêm.
 */
const danhSo = (s, e) => e && { ...e, so: (s.seed >>> 0) % 1_000_003 };
/** Thêm một món vào đơn. han: những nhóm có hạn đang có đơn khác xin rồi, nên đơn này không xin nữa. */
function lonDan(s, e, han) {
  const cap = capDon(s),
    dat = Math.max(0, s.plots.length - 12) / 2;
  if (!e || cap < MAM_TU || rand(s) >= Math.min(0.5, 0.2 + (cap - MAM_TU) * 0.02) + 0.05 * dat) return e; // dat: số khu đất đã mở thêm luống
  const L = MON_MAM.filter(
    (k) => !(k in e.need) && lamDuoc(s)({ need: { [k]: 1 } }) && !dinh([...han, ...nhomHan(e)], { need: { [k]: 1 } }),
  );
  if (!L.length) return e;
  const k = L[Math.floor(rand(s) * L.length)],
    n = Math.max(
      1,
      Math.min(
        5 + Math.floor(dat),
        Math.round(((1 + 0.15 * dat) * (cap >= 22 ? 190 : cap >= 14 ? 150 : 110)) / NANG_MON[k]),
      ),
    );
  return { ...e, need: { ...e.need, [k]: n }, them: [k, n], xu: giaMam(e.need, [k, n]) };
}
export function donCu(s, truoc) {
  const han = (s.cho ?? []).flatMap(nhomHan),
    L = EXTRA.filter(lamDuoc(s)).filter(
      (e) => !dinh(han, e) && e.say !== truoc.say && (e.who ?? 'molly') !== (truoc.who ?? 'molly'),
    );
  return danhSo(s, lonDan(s, coLoi(s, L[Math.floor(rand(s) * L.length)]), han));
}
/** Món kèm theo việc, chỉ đưa một lần. */
export function giaoKho(s) {
  for (const [k, n] of Object.entries(s.order.kho ?? {})) s.co[k] = stock(s, k) + n;
  if (s.order.kho) s.mo = true;
}
/** qua: nhường Sickle để lấy quà (haicach.js), đơn vẫn tính như thường. */
export function deliver(s, qua = false) {
  const o = s.order;
  if (!ready(s)) return null;
  const xu = qua ? 0 : tien(s, o);
  take(s, o.need);
  nhanKem(s, o);
  dem(s, 'don');
  if (!o.id) soNgay(s).don += 1;
  s.xu += xu;
  const story = s.story < STORY.length,
    truoc = s.stage,
    phan = (story && STORY[s.story].phan) || 0;
  if (story) {
    s.story += 1;
    s.stage = o.stage;
    Object.assign(s.kim, o.kim);
    s.bag.phan += phan;
  }
  s.viec = 0;
  s.order = s.story < STORY.length ? STORY[s.story] : donCu(s, o);
  giaoKho(s);
  if (s.order.viec?.[0] === 'mua') {
    s.phep.hoc = true;
    s.phep.ngay = 0;
    nangChoBac(s);
    for (const p of s.plots) p.wet = 0;
  }
  if (s.order.viec?.[0] === 'den') {
    s.mo = true;
    s.co.den = stock(s, 'den') + s.order.viec[1];
  }
  if (story && o.mon && !datGan(s, o.mon, [5, -1])) s.co[o.mon] = stock(s, o.mon) + 1;
  if (s.order.vac) dungVac(s);
  giupLuong(s);
  doCho(s);
  sangNay(s);
  return { xu, id: story ? o.id : null, stage: story && s.stage !== truoc ? s.stage : null, phan };
}

/**
 * Mùa đông cây lớn chậm mà việc của cốt truyện đang thiếu nông sản: bác Hagrid có đồ để dành trong hầm. Trả về hàng còn thiếu, null là chưa cần tới bác.
 * Chỉ ở nhịp nhanh, mỗi việc xin được một lần, và chỉ vừa đủ cho việc đó. Lúa mì thì mau chín nên bác không cho mượn.
 */
export function hangHam(s) {
  const o = s.order;
  if (s.that || !o.id || s.xin === s.story || seasonOf(s).id !== 'dong') return null;
  const can = {},
    ra = {};
  const them = (k, n) => {
    if (!RECIPES[k]) {
      can[k] = (can[k] ?? 0) + n;
      return;
    }
    const thieu = n - s.bag[k] - trongLo(s, k);
    if (thieu > 0) for (const [q, m] of Object.entries(RECIPES[k].need)) them(q, m * thieu);
  };
  for (const [k, n] of Object.entries(o.need ?? {})) them(k, n);
  const sua = (can.sua ?? 0) - s.bag.sua - s.cow.milk - (s.cow.food > 0 ? 1 : 0);
  if (sua > 0) can.dau = (can.dau ?? 0) + sua; // thiếu sữa nghĩa là thiếu đậu cho bò
  for (const [k, n] of Object.entries(can)) {
    if (
      !CROPS[k] ||
      k === 'lua' ||
      seasonFactor(SEASONS[3], k) > CHAM_DONG ||
      s.plots.some((p) => p.crop === k && p.g >= 1)
    )
      continue;
    if (n > s.bag[k]) ra[k] = n - s.bag[k];
  }
  return Object.keys(ra).length ? ra : null;
}
export function xinHam(s) {
  const h = hangHam(s);
  if (!h) return null;
  for (const [k, n] of Object.entries(h)) s.bag[k] += n;
  s.xin = s.story;
  return h;
}

/** Đơn cú chờ thêm bên cạnh việc chính, có từ sau chương một. Giao đơn nào cũng được. */
export function doCho(s) {
  if (s.story < CHUONG1) return;
  s.cho ??= [];
  const n = 2 + bac(s, 'cu');
  while (s.cho.length < n) s.cho.push(donMoi(s));
}
/**
 * Món có hạn chia hai nhóm: trứng, táo và đồ vạc; sữa và len. Mỗi lúc mỗi nhóm chỉ một đơn hỏi tới, kể cả đơn chính sau
 * truyện, nên các đơn khác vẫn chạy đều.
 */
const HAN = [
  ['trung', 'tao', 'banhtao', 'nuoc', 'sup'],
  ['sua', 'banhbi', 'keo', 'len', 'aolen'],
];
export const nhomHan = (o) => HAN.flatMap((L, i) => (Object.keys(o?.need ?? {}).some((k) => L.includes(k)) ? [i] : []));
const dinh = (han, o) => nhomHan(o).some((i) => han.includes(i));
function donMoi(s, bo = -1) {
  const co = [s.order, ...(s.cho ?? []).filter((_, i) => i !== bo), s.sang?.lon, s.sang?.qua].filter(Boolean),
    han = co.flatMap(nhomHan),
    khac = (e) => co.every((o) => o.say !== e.say && (o.who ?? 'molly') !== (e.who ?? 'molly'));
  if (!co.some((o) => o.nho) && (soNgay(s).nho ?? 0) < nhoNgay(s)) {
    s.hom.nho = (s.hom.nho ?? 0) + 1;
    const N0 = NHO.filter((e) => !dinh(han, e)),
      N = N0.filter(khac),
      L = N.length ? N : N0.length ? N0 : NHO,
      e = L[Math.floor(rand(s) * L.length)],
      l = Math.floor(rand(s) * 4);
    return danhSo(s, l ? { ...e, l } : e);
  }
  const L = EXTRA.filter(lamDuoc(s)).filter((e) => !dinh(han, e) && co.every((o) => o.say !== e.say)),
    M = L.filter(khac);
  return danhSo(s, lonDan(s, coLoi(s, (M.length ? M : L)[Math.floor(rand(s) * (M.length || L.length))]), han));
}
/** Đổi một đơn chờ lấy đơn khác, mỗi ngày ba lần. i = -1: đơn chính, đổi được khi đã hết truyện. */
const DOI_NGAY = 3;
export const conDoi = (s) => DOI_NGAY - (soNgay(s).doi ?? 0);
export const doiDuoc = (s, i) => conDoi(s) > 0 && (i < 0 ? s.story >= STORY.length && !s.order.id : !!s.cho?.[i]);
export function doiDon(s, i) {
  if (!doiDuoc(s, i)) return false;
  soNgay(s).doi = (soNgay(s).doi ?? 0) + 1;
  if (i < 0) s.order = donCu(s, s.order);
  else s.cho[i] = donMoi(s, i);
  return true;
}
export const duCho = (s, i) => !!s.cho?.[i] && has(s, s.cho[i].need);
/** Đơn có món của chương ba thì người nhờ gửi kèm một bao phân bón, thay cho tiền; mỗi ngày tối đa năm bao. */
export const kem = (s, o) =>
  !o.id && (soNgay(s).kem ?? 0) < 5 && Object.keys(o.need ?? {}).some((k) => k in MO) ? 1 : 0;
const nhanKem = (s, o) => {
  const n = kem(s, o);
  if (n) {
    s.bag.phan += n;
    s.hom.kem = (s.hom.kem ?? 0) + n;
  }
};
export function giaoCho(s, i, qua = false) {
  if (!duCho(s, i)) return null;
  const o = s.cho[i],
    xu = qua ? 0 : tien(s, o);
  take(s, o.need);
  nhanKem(s, o);
  soNgay(s).don += 1;
  s.xu += xu;
  dem(s, 'don');
  s.cho[i] = donMoi(s, i);
  return { xu, o };
}

/* ---- lời nhờ sáng nay: một đơn lớn hẹn hai ngày, một đơn trả bằng đồ ---- */
const HEN_LON = 2,
  ngayNay = (s) => s.that?.ngay ?? s.day;
/** Lúa và đậu để dành cho bò, gà, cừu ăn. */
const DE_DANH = 6;
/**
 * Nông sản dư trong kho sau khi chừa phần các đơn và giỏ hội đang chờ: [món, số dư], món nhiều giá trị nhất đứng đầu.
 */
export function thua(s) {
  const giu = {};
  for (const o of [s.order, ...(s.cho ?? []), s.sang?.lon])
    for (const [k, n] of Object.entries(o?.need ?? {})) giu[k] = (giu[k] ?? 0) + n;
  const h = hoiNay(s);
  if (h && !h.het) for (const [k, n] of Object.entries(h.need)) giu[k] = (giu[k] ?? 0) + n;
  for (const k of ['lua', 'dau']) giu[k] = (giu[k] ?? 0) + DE_DANH;
  return Object.keys(CROPS)
    .filter((k) => coMon(s, k))
    .map((k) => [k, Math.max(0, s.bag[k] - (giu[k] ?? 0))])
    .sort((a, b) => b[1] * NANG_MON[b[0]] - a[1] * NANG_MON[a[0]]);
}
/**
 * Đơn trả bằng đồ: kho càng dư thì xin càng nhiều và trả càng nhiều, có mức trần. Kho đã nhiều phân bón thì người nhờ
 * trả bằng món bày sân.
 */
function donQua(s) {
  const ai = [s.order, ...(s.cho ?? []), s.sang?.lon].map((o) => o?.who ?? (o ? 'molly' : null)),
    L = QUA_DON.filter((e) => !ai.includes(e.who) && !(e.phan && s.bag.phan >= DU_PHAN)),
    e = (L.length ? L : QUA_DON)[Math.floor(rand(s) * (L.length || QUA_DON.length))],
    [k, du] = thua(s)[0];
  const gia = Math.max(160, Math.min(480, du * NANG_MON[k] * 0.4)),
    n = Math.max(3, Math.round(gia / NANG_MON[k]));
  return {
    who: e.who,
    say: e.say,
    l: Math.floor(rand(s) * 3),
    xu: 0,
    need: { [k]: n },
    tra: e.phan
      ? { phan: Math.max(2, Math.min(6, Math.round((n * NANG_MON[k]) / 80))) }
      : { mon: [e.mon[0], Math.max(1, Math.min(6, Math.round((n * NANG_MON[k]) / 1.6 / e.mon[1])))] },
  };
}
/** Bày lời nhờ của ngày mới. Đơn lớn quá hẹn thì bay đi, không phạt gì. */
export function sangNay(s) {
  if (!daMo(s, 'homnay', s.sang)) return null;
  const nay = ngayNay(s),
    g = (s.sang ??= { ngay: 0, lon: null, qua: null });
  if (g.ngay === nay) return g;
  g.ngay = nay;
  if (g.lon && nay > g.lon.den) g.lon = null;
  g.qua = null;
  if (!g.lon) {
    const co = [s.order, ...(s.cho ?? [])].map((o) => o?.who ?? 'molly'),
      D = LON_DON.filter(lamDuoc(s)),
      L = D.filter((e) => !co.includes(e.who ?? 'molly') && e.say !== g.cu);
    const e = (L.length ? L : D)[Math.floor(rand(s) * (L.length || D.length))];
    g.lon = danhSo(s, { ...e, den: nay + HEN_LON - 1 });
    g.cu = e.say;
  }
  g.qua = donQua(s);
  return g;
}
/**
 * Nhịp nhanh giữ danh sách ba việc suốt một mùa, nên việc nào làm xong thì ghi lại ngay, kẻo sang ngày mới lại thành
 * chưa xong.
 */
export function ghiXong(s, k) {
  const h = s.homnay;
  if (!s.that && h?.L?.includes(k) && !(h.ok ??= []).includes(k)) h.ok.push(k);
}
export const duSang = (s, k) => !!s.sang?.[k] && has(s, s.sang[k].need);
/**
 * Giao đơn lớn (lon) hoặc đơn trả bằng đồ (qua). nhuong: nhường phần Sickle để lấy nguyên liệu (laynl.js). Cả hai không được nhân đôi và cũng không chiếm chỗ của ba đơn nhân đôi
 * trong ngày.
 */
export const tienLon = (s, o) => Math.round((o.xu * (1 + 0.05 * bac(s, 'cu')) * Math.min(1, phanNay(s))) / 5) * 5;
export function giaoSang(s, k, nhuong = false) {
  if (!duSang(s, k)) return null;
  const o = s.sang[k],
    xu = k === 'lon' && !nhuong ? tienLon(s, o) : 0,
    tra = o.tra ?? { mon: o.tang };
  take(s, o.need);
  s.xu += xu;
  dem(s, 'don');
  s.sang[k] = null;
  ghiXong(s, k);
  if (tra.phan) s.bag.phan += tra.phan;
  if (tra.mon) s.co[tra.mon[0]] = stock(s, tra.mon[0]) + tra.mon[1];
  return { xu, o, tra };
}

export function tossGnome(s) {
  const h = soNgay(s),
    xu = h.lun < LUN_NGAY ? LUN_XU : 0;
  h.lun += 1;
  s.xu += xu;
  dem(s, 'lun');
  s.stats.lun = (s.stats.lun ?? 0) + 1;
  return xu;
}

/** Sửa xe bay: xe chở bột từ làng về nên lò nướng nhanh gấp đôi. */
export function buildMill(s) {
  if (s.mill || s.xu < MILL_COST) return false;
  s.xu -= MILL_COST;
  s.mill = true;
  return true;
}

/** Nhảy tới ngày đầu của một mùa (nút xem thử). */
export function jumpToSeason(s, index) {
  do s.day += 1;
  while (seasonIndex(s.day) !== index || (s.day - 1) % SEASON_DAYS !== 0);
  s.t = 0.12;
  s.weather = index === 3 ? 'tuyet' : 'nang';
  s.next = rollWeather(s, s.day + 1);
}
