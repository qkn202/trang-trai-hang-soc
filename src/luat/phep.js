// Gọi mưa, sổ đếm việc, thư máy chủ, món độc quyền
import { CROPS } from './danhmuc.js';
import { ITEMS } from './mon.js';
import { canPut, stock, soMon } from './datmon.js';

/* ---- phép gọi mưa ---- */
export const canRain = (s) => s.phep.hoc && s.phep.ngay !== s.day;
/** dep: nét đũa giống mẫu tới đâu (0 tới 1). Nét thật đẹp thì cây lớn thêm một đoạn. */
export function castRain(s, dep) {
  if (!canRain(s)) return null;
  s.phep.ngay = s.day;
  const tot = dep >= 0.86;
  for (const p of s.plots) {
    p.wet = 1;
    if (tot && p.crop && p.g < 1) {
      const len = Math.min(0.22, 1 - p.g);
      p.g += len;
      p.nuoc = (p.nuoc ?? 0) + len;
      p.bua = 1;
    }
  }
  s.stats.mua = (s.stats.mua ?? 0) + 1;
  dem(s, 'mua');
  return { tot };
}

/** Đếm việc đã làm, để tính mốc vụ mùa (cup.js). Chỉ tăng, không bao giờ giảm. */
export const dem = (s, k, n = 1) => {
  s.dem ??= {};
  s.dem[k] = (s.dem[k] ?? 0) + n;
  const v = s.order.viec?.[0];
  if (v === k || (v === 'gat' && CROPS[k])) s.viec += n;
};
/** Dựng giá đồng hồ cát ở chỗ trống gần sau luống nhất; đã có thì thôi. */
export function dungCup(s) {
  if (s.do.some((o) => o.k === 'cupnha')) return false;
  let best = null,
    bd = 1e9;
  for (let j = -4; j < 13; j++)
    for (let i = -13; i < 11; i++) {
      const d = Math.hypot(i - 1, (j + 1) * 1.6),
        o = { i, j, r: 0 };
      if (d < bd && canPut(s, 'cupnha', o)) {
        bd = d;
        best = o;
      }
    }
  if (!best) return false;
  s.do.push({ k: 'cupnha', ...best, cu: 1 });
  return true;
}

/**
 * Thư máy chủ gửi (Sickle đổi ở Gringotts, quà Cúp Đợt). Mỗi thư nhận đúng một lần theo số thứ tự. Trả về số Sickle vừa
 * nhận.
 */
export function nhanThu(s, L) {
  let n = 0;
  for (const e of (Array.isArray(L) ? L : [])
    .filter((q) => Number.isSafeInteger(q?.seq) && q.seq > (s.thu ?? 0))
    .sort((a, b) => a.seq - b.seq)) {
    if (['sickles', 'cup', 'stand-sale'].includes(e.kind) && Number.isSafeInteger(e.sickle) && e.sickle > 0) {
      s.xu += e.sickle;
      n += e.sickle;
    }
    s.thu = e.seq;
  }
  return n;
}
/** Vật phẩm độc quyền gắn cố định theo mã tài khoản HPVN (1 thành viên duy nhất). */
export const DOC_QUYEN = { minphale: 'pangting' };
export const laChuDocQuyen = (k, uid) =>
  !!DOC_QUYEN[k] && typeof uid === 'string' && uid.trim().toLowerCase() === DOC_QUYEN[k].toLowerCase();
/** Cấp tự động vật phẩm độc quyền đúng chủ sở hữu khi chưa có (tối đa 1 cái). */
export function capDocQuyen(s, uid) {
  const daCap = [];
  for (const k of Object.keys(DOC_QUYEN))
    if (laChuDocQuyen(k, uid) && soMon(s, k) === 0) {
      s.co[k] = 1;
      daCap.push(k);
    }
  return daCap;
}
/**
 * Nhận vật phẩm độc quyền (ky === 'rieng', tối đa 1 cái) do máy chủ trao qua hộp thư. Gọi trước nhanThu để không lỡ
 * thư.
 */
export function nhanMon(s, L, uid = null) {
  const daNhan = [];
  for (const e of (Array.isArray(L) ? L : [])
    .filter((q) => Number.isSafeInteger(q?.seq) && q.seq > (s.thu ?? 0))
    .sort((a, b) => a.seq - b.seq)) {
    if (
      e.kind === 'mon' &&
      ITEMS[e.mon]?.ky === 'rieng' &&
      (!DOC_QUYEN[e.mon] || uid === null || laChuDocQuyen(e.mon, uid)) &&
      soMon(s, e.mon) === 0
    ) {
      s.co[e.mon] = 1;
      daNhan.push(e.mon);
    }
  }
  return daNhan;
}
/** Dựng biển trại cũ cạnh cổng nếu còn chỗ; hết chỗ thì để trong khay Xây. */
export function dungBien(s) {
  if (!stock(s, 'bien')) return false;
  let best = null,
    bd = 1e9;
  for (let j = -2; j < 13; j++)
    for (let i = -13; i < 11; i++) {
      const d = Math.hypot(i - 5, j - 11),
        o = { i, j, r: 0 };
      if (d < bd && canPut(s, 'bien', o)) {
        bd = d;
        best = o;
      }
    }
  if (!best) return false;
  s.co.bien -= 1;
  s.do.push({ k: 'bien', ...best, cu: 1 });
  return true;
}
