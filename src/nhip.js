// Nhịp vẽ: chọn mức hình vừa sức máy, không vẽ thừa khung trên màn hình tần số cao, và nhớ mức đã chọn cho lần mở sau.
// Thuần số, không đụng tới cảnh.

/**
 * Mỗi bậc: net độ nét tối đa, bong mấy khung mới vẽ lại bóng đổ, to cạnh tấm bóng (0 là để mặc định), vien có viền mực
 * của khối ghép, nua chạy nửa nhịp cho đều.
 */
export const BAC = [
  { net: 2, bong: 2, to: 0, vien: true, nua: false },
  { net: 1.6, bong: 2, to: 0, vien: true, nua: false },
  { net: 1.35, bong: 3, to: 1024, vien: true, nua: false },
  { net: 1.15, bong: 4, to: 1024, vien: true, nua: false },
  { net: 1, bong: 5, to: 1024, vien: false, nua: false },
  { net: 1, bong: 4, to: 1024, vien: false, nua: true },
];
const KHOA = 'hang-soc-nhip',
  CUOI = BAC.length - 1,
  doc = () => {
    try {
      return JSON.parse(localStorage.getItem(KHOA)) ?? null;
    } catch {
      return null;
    }
  };
const phanVi = (L, q) => [...L].sort((a, b) => a - b)[Math.min(L.length - 1, Math.floor(L.length * q))];

/**
 * Đoán bậc đầu khi chưa có số đo: máy ít nhân, ít bộ nhớ hay chip đồ hoạ đời cũ thì bắt đầu thấp cho khỏi giật ngay lúc
 * mở.
 */
export function doanBac({ nhan = 8, nho = 8, cham = false, chip = '' } = {}) {
  if (/swiftshader|llvmpipe|software|basic render/i.test(chip)) return 5;
  if (
    /mali-(4|t[678])|adreno \(tm\) [2345]\d\d|powervr (sgx|rogue g)|intel.*(hd graphics( [2-5]\d{2,3})?\b(?! 6))/i.test(
      chip,
    )
  )
    return 3;
  return cham && (nhan <= 4 || nho <= 3) ? 2 : cham && nhan <= 6 && nho <= 4 ? 1 : nhan <= 2 ? 2 : 0;
}

export class Nhip {
  /** doi(bậc): gọi khi đổi mức. may: số đo của máy cho doanBac. luu: ghi nhớ mức giữa các lần mở. */
  constructor({ doi, may = {}, luu = true } = {}) {
    this.doi = doi;
    this.luu = luu;
    const cu = luu ? doc() : null;
    this.co = 'tuy';
    this.b = Math.min(CUOI, Math.max(0, cu?.b ?? doanBac(may)));
    this.tran = cu?.tran ?? 0;
    this.hop = [];
    this.vsync = 0;
    this.truoc = 0;
    this.dem = 0;
    this.khung = 0;
    this.cho = 1600;
    this.t = 0;
    this.yen = 0;
    this.moc = null;
    this.L = [];
  }
  get bac() {
    return BAC[this.co === 'net' ? 0 : this.co === 'nhe' ? 3 : this.b];
  }
  /** co: 'tuy' tự chỉnh, 'net' nét nhất, 'nhe' nhẹ máy. */
  datCo(co) {
    this.co = co;
    this.nghiDo(1500);
    this.doi?.(this.bac);
  }
  /** Bỏ qua số đo trong ms tới: lúc vừa mở, vừa tải thêm hình, vừa quay lại trang thì khung nào cũng chậm. */
  nghiDo(ms = 1500) {
    this.cho = Math.max(this.cho, ms);
    this.L.length = 0;
    this.t = 0;
  }

  /**
   * Màn hình vừa nháy một lần, lúc ms. thua: cảnh đang đứng yên hay bị che nên nửa nhịp là đủ. Trả về có vẽ khung này
   * không.
   */
  den(ms, thua = false) {
    const kc = ms - this.truoc;
    this.truoc = ms;
    if (kc > 0 && kc < 60) {
      this.hop.push(kc);
      if (this.hop.length > 40) {
        this.vsync = phanVi(this.hop, 0.3);
        this.hop.length = 0;
      }
    }
    const chia = Math.max(1, Math.floor(16.7 / (this.vsync || 16.7) + 0.2)) * (thua || this.bac.nua ? 2 : 1);
    if (kc > 400) this.nghiDo(800);
    if (++this.dem < chia) return false;
    this.dem = 0;
    this.khung++;
    this.thua = thua;
    return true;
  }
  /** Khung này có vẽ lại bóng đổ không. */
  get bong() {
    return this.khung % this.bac.bong === 0;
  }

  /** Sau mỗi khung đã vẽ: dt mili giây từ khung trước. Chậm kéo dài thì hạ một bậc, êm lâu thì thử nâng lại một lần. */
  do(dt) {
    if (this.co !== 'tuy' || this.thua) return;
    if (this.cho > 0) {
      this.cho -= dt;
      return;
    }
    this.L.push(dt);
    this.t += dt;
    if (this.t < 1500) return;
    const tb = this.t / this.L.length,
      giat = this.L.filter((x) => x > 25).length / this.L.length,
      dich = this.bac.nua ? 33.4 : 16.7;
    this.L.length = 0;
    this.t = 0;
    if (tb > dich * 1.22 || (giat > 0.3 && !this.bac.nua)) {
      this.yen = 0;
      if (this.vua) {
        this.tran = this.b + 1;
        this.vua = false;
      } // vừa nâng đã chậm: giữ bậc thấp hơn, đừng thử nữa
      /* hạ hai bậc mà không nhanh hơn thì lỗi không ở phần hình (máy tiết kiệm pin khoá 30 hình, tab khác đang chiếm
         máy): trả lại hình đẹp */
      if (this.moc && this.b - this.moc.b >= 2 && tb > this.moc.tb * 0.92) {
        const v = this.moc.b;
        this.moc = null;
        this.cho = 60000;
        this.sang(v);
        return;
      }
      if (this.b < CUOI) {
        this.moc ??= { b: this.b, tb };
        this.sang(this.b + 1);
      }
      return;
    }
    this.moc = null;
    this.yen += 1500;
    if (this.yen > 9000) this.vua = false;
    if (this.b > this.tran && this.yen > 24000 && giat < 0.02) {
      this.yen = 0;
      this.vua = true;
      this.sang(this.b - 1);
    }
  }
  sang(b) {
    this.b = b;
    this.nghiDo(900);
    if (this.luu)
      try {
        localStorage.setItem(KHOA, JSON.stringify({ b, tran: this.tran }));
      } catch {
        /* chế độ riêng tư */
      }
    this.doi?.(this.bac);
  }
}
