// Thư báo của HPVN: máy chủ bỏ vào hộp thư với kind 'tin', cú mang tới, người chơi tự mở. Chỉ có chữ, không kèm quà,
// không kèm địa chỉ.
// Dùng để báo hội, giờ bảo trì hay lời xin lỗi mà không phải sửa game. Không bao giờ tự bật lên che màn hình.
const chu = (t, n) =>
  String(t ?? '')
    .replace(/[\u0000-\u0009\u000b-\u001f\u202a-\u202e\u2066-\u2069]/g, ' ')
    .replace(/https?:\/\/\S+/g, '')
    .trim()
    .slice(0, n);
/** Bảng mà thư được phép mở khi bấm nút; mã lạ thì thư chỉ có chữ. */
const MO_DUOC = {
  cup: 'Xem Cúp Nhà',
  hoi: 'Xem hội mùa',
  album: 'Mở album',
  so: 'Mở sổ trại',
  ban: 'Sang lò sưởi',
};
/** Nhận thư vào trại, giữ năm thư mới nhất, bỏ thư đã hết hạn. Trả về số thư mới. */
export function nhanTin(s, L, nay) {
  const moi = L.filter((e) => e?.kind === 'tin' && Number.isSafeInteger(e.seq) && !(e.den < nay))
    .map((e) => ({
      id: e.seq,
      ten: chu(e.tieuDe, 60) || 'Thư từ HPVN',
      loi: chu(e.loi, 600),
      luc: Number.isFinite(e.luc) ? e.luc : nay,
      ...(Number.isFinite(e.den) ? { den: e.den } : {}),
      ...(Object.hasOwn(MO_DUOC, e.mo) ? { mo: e.mo } : {}),
    }))
    .filter((e) => e.loi);
  if (!moi.length) return 0;
  const cu = s.tin?.ds ?? [];
  s.tin = { ds: [...moi.reverse(), ...cu].slice(0, 5), moi: Math.min(5, (s.tin?.moi ?? 0) + moi.length) };
  return moi.length;
}
export const tinCon = (s, nay) => (s.tin?.ds ?? []).filter((e) => !(e.den < nay));
const sach = (t) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const trangTin = (s, nay, hinh) => {
  const L = tinCon(s, nay);
  return `<div class="speaker">${hinh}<div><h2>${L.length ? sach(L[0].ten) : 'Không còn thư'}</h2>${
    L.length
      ? L[0].loi
          .split(/\n+/)
          .map((d) => `<p>${sach(d)}</p>`)
          .join('')
      : '<p>Thư cũ đã hết hạn rồi.</p>'
  }</div></div>${L[0]?.mo ? `<button class="go wide" data-mo="${L[0].mo}">${MO_DUOC[L[0].mo]}</button>` : ''}${
    L.length > 1
      ? `<h3>Thư trước</h3>${L.slice(1)
          .map(
            (e) =>
              `<div class="row"><span><b>${sach(e.ten)}</b><small>${sach(e.loi.slice(0, 160))}${e.loi.length > 160 ? '…' : ''}</small></span></div>`,
          )
          .join('')}`
      : ''
  }`;
};
