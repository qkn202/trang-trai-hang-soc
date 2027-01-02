// Hàng đợi chung cho các bảng TỰ mở (người chơi tự bấm thì không tính): mỗi lần quay về trại chỉ mở một bảng, bảng cần
// nhất đi trước.
// Phần còn lại nằm chờ, thành chấm đỏ ở nút Sổ trại hoặc nút Xây và một hàng đầu bảng Hôm nay, rồi mở vào lần quay về
// sau. Tệp này không đụng màn hình.
/**
 * Thứ tự đứng trước thì mở trước: sổ đăng ký thi Cúp Nhà chỉ mở một tối mỗi tuần, hết chương, rồi thứ bắt buộc cho việc truyện kế tiếp, rồi tin vừa xảy ra, rồi lời
 * giới thiệu theo thứ tự mở trong truyện.
 */
export const UU_TIEN = [
  'thi',
  'het',
  'luong',
  'vang',
  'con',
  'tet',
  'le',
  'gio',
  'so',
  'homnay',
  'nang',
  'hoi',
  'vun',
  'tt',
  'can',
  'anh',
  'floo',
];
/** Mấy bảng dựng lại được từ bản lưu thì ghi vào s.bangCho, tải lại trang không mất. Còn lại là tin của phiên này. */
export const GIU_LAI = ['het', 'luong', 'so', 'homnay', 'nang', 'hoi', 'vun', 'tt', 'can', 'anh', 'floo'];

export class HangDoi {
  /**
   * g: S (trại của người chơi), ranh(): lúc này mở bảng được không, mo(k): mở bảng k, trả về false khi bảng đó không
   * còn gì để nói, con(k): chuyện của bảng k còn đúng không, luu(), doi(): danh sách chờ vừa đổi
   */
  constructor(g) {
    this.g = g;
    this.nho = new Map();
    this.luot = 1;
    this.so = 0;
    this.nhatKy = [];
  }
  /** Vừa quay về trại: được tự mở thêm một bảng. Lượt cũ chưa dùng thì không cộng dồn. */
  ve() {
    this.luot = 1;
    this.so += 1;
  }
  /** Bảng đang chờ, xếp theo mức cần. */
  cho() {
    const L = new Set([...(this.g.S.bangCho ?? []), ...this.nho.keys()]);
    return UU_TIEN.filter((k) => L.has(k) && (this.g.con?.(k) ?? true));
  }
  co(k) {
    return this.nho.has(k) || !!this.g.S.bangCho?.includes(k);
  }
  /** Xin mở bảng k. f: cách mở riêng cho lần này, chỉ nhớ trong phiên. */
  them(k, f) {
    const s = this.g.S;
    if (!UU_TIEN.includes(k)) return;
    const moi = !this.co(k);
    if (f) this.nho.set(k, f);
    else if (GIU_LAI.includes(k)) {
      if (moi) {
        s.bangCho = [...(s.bangCho ?? []), k];
        this.g.luu();
      }
    } else this.nho.set(k, null);
    if (moi) this.g.doi?.();
  }
  /** Người chơi đã tự xem phần đó thì thôi không mở nữa. */
  bo(...L) {
    const s = this.g.S;
    let doi = false;
    for (const k of L) {
      if (this.nho.delete(k)) doi = true;
      if (s.bangCho?.includes(k)) {
        s.bangCho = s.bangCho.filter((q) => q !== k);
        if (!s.bangCho.length) delete s.bangCho;
        doi = true;
      }
    }
    if (doi) {
      this.g.luu();
      this.g.doi?.();
    }
    return doi;
  }
  /** Mở bảng k ngay, do người chơi bấm hoặc do tới lượt. Trả về true khi có bảng hiện ra. */
  mo(k) {
    const f = this.nho.get(k);
    this.bo(k);
    return (f ? f() : this.g.mo(k)) !== false;
  }
  /** Một bảng vừa hiện ra theo việc người chơi vừa làm: coi như lượt này đã dùng. */
  dung() {
    this.luot = 0;
  }
  /**
   * Gọi mỗi giây. ngay: không đợi tay nghỉ (lúc vừa mở game). Bảng nào hết chuyện để nói thì bỏ qua, không tính lượt.
   */
  nhip(ngay = false) {
    if (!this.luot || !(ngay || this.g.ranh())) return false;
    const cu = (this.g.S.bangCho ?? []).filter((k) => this.g.con?.(k) === false);
    if (cu.length) this.bo(...cu); /* đã tự làm xong việc đó thì thôi khỏi kể */
    for (const k of this.cho())
      if (this.mo(k)) {
        this.luot = 0;
        this.nhatKy.push([this.so, k]);
        if (this.nhatKy.length > 60) this.nhatKy.shift();
        return true;
      }
    return false;
  }
}
/** Khuôn của s.bangCho. */
export function khuonBangCho(s) {
  const L = s.bangCho;
  return L === undefined ||
    (Array.isArray(L) && L.length <= GIU_LAI.length && L.every((k, i) => GIU_LAI.includes(k) && L.indexOf(k) === i))
    ? []
    : ['bang-cho'];
}
