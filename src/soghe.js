// Thư khách để lại khi sang chơi: cho thú ăn vặt, đóng dấu vào sổ khách, khen góc bày. Hàm thuần, máy chủ chép dùng
// chung.
// Tách riêng khỏi thamviec.js vì hộp thư cần ngay lúc mở trại, còn phần kia tải sau.
import { tuanTrai } from './cap.js';

/** Tám con dấu, hình có sẵn, không có ô gõ chữ. Sổ giữ nhiều nhất SO_DAU người. */
export const DAU = ['cu', 'phuong', 'bi', 'xe', 'aolen', 'lun', 'hoa', 'khien'],
  SO_DAU = 40;
const VIEC_GHE = ['anvat', 'dau', 'khen'],
  CON = ['bo', 'ga', 'cuu'];
/** Máy chủ dùng: uid, tên và giờ do máy chủ ghi, phần còn lại chỉ nhận mã có sẵn. */
export const thuGhe = (uid, ten, nha, viec, d, luc) => ({
  kind: 'ghe',
  uid,
  ten: String(ten ?? '').slice(0, 40),
  nha,
  viec,
  ...(viec === 'anvat'
    ? { con: CON.includes(d?.con) ? d.con : 'bo' }
    : viec === 'dau'
      ? { dau: DAU.includes(d?.dau) ? d.dau : DAU[0] }
      : {}),
  luc,
});
/**
 * Chủ trại nhận thư: ghi vào sổ khách ghé, mỗi người một ô dấu. Trả về các việc để kể lại. Trại chưa có lò sưởi thì bỏ
 * qua.
 */
export function nhanGhe(s, L, nay) {
  const ra = [];
  if (!s.ban) return ra;
  for (const e of (Array.isArray(L) ? L : [])
    .filter((q) => q?.kind === 'ghe' && typeof q.uid === 'string' && q.uid.length <= 128 && VIEC_GHE.includes(q.viec))
    .sort((a, b) => (a.luc ?? 0) - (b.luc ?? 0))) {
    const { kind: _, ...o } = thuGhe(
      e.uid,
      e.ten ?? 'Một người bạn',
      e.nha ?? null,
      e.viec,
      e,
      Number.isFinite(e.luc) ? e.luc : nay,
    );
    ra.push(o);
    s.ban.so.unshift(o);
    const T = (s.tham ??= {});
    if (o.viec === 'dau')
      T.dau = [
        { uid: o.uid, d: o.dau, ten: o.ten, nha: o.nha, luc: o.luc },
        ...(T.dau ?? []).filter((q) => q.uid !== o.uid),
      ].slice(0, SO_DAU);
    if (o.viec === 'khen') {
      const w = tuanTrai(s);
      T.duoc = { tuan: w, n: (T.duoc?.tuan === w ? T.duoc.n : 0) + 1 };
    }
  }
  if (ra.length) {
    s.ban.so.length = Math.min(s.ban.so.length, 20);
    s.ban.moi = Math.max(0, Math.floor(s.ban.moi) || 0) + ra.length;
  }
  return ra;
}
