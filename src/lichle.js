// Lịch lễ trong năm và những thứ của lễ giữ được lâu dài: màu sơn, kiểu trang hoàng nhà. Chỉ là bảng ngày, không gọi
// tệp nào, nên ao.js và máy chủ dùng chung được.
/** Mỗi lễ dài tám ngày: bảy ngày mỗi ngày mở một việc, ngày cuối để làm bù. */
export const DAI_LE = 8,
  VIEC_LE = 7,
  BAO_TRUOC = 3,
  TU_NAM = 2027;
/**
 * Thêm một lễ là thêm một dòng ở đây, một bộ việc ở le.js và một bộ lời ở truyenle.js.
 * tu: [tháng, ngày] mở lễ theo giờ Việt Nam, năm nào cũng vậy; rieng: năm nào lệch thì ghi riêng. mau: số của màu sơn trong ao.js (chữ e). trang: tên kiểu trang hoàng nhà.
 * sap: câu báo trước ba ngày, ở bảng Hôm nay.
 */
export const LE = {
  tutruong: {
    ten: 'Mùa tựu trường',
    nut: 'Tựu trường',
    tu: [8, 28],
    rieng: {},
    mau: 1,
    trang: 'Cờ bốn Nhà',
    sap: 'Mấy đứa nhỏ trong làng sắp lên tàu, bác Molly lo bữa tiễn.',
  },
  halloween: {
    ten: 'Halloween ở Hang Sóc',
    nut: 'Halloween',
    tu: [10, 25],
    rieng: {},
    mau: 2,
    trang: 'Bí khắc và đèn cam',
    sap: 'Con ma xó trên gác đang tập gõ ống nước theo nhạc.',
  },
  giangsinh: {
    ten: 'Giáng Sinh ở Hang Sóc',
    nut: 'Giáng Sinh',
    tu: [12, 19],
    rieng: {},
    mau: 3,
    trang: 'Dây đèn nhấp nháy',
    sap: 'Bác Molly giấu rổ len sau lưng, hỏi thì bác nói lảng.',
  },
};
export const DS_LE = Object.keys(LE);
const NGAY = 864e5;
/** Ngày thật (đếm từ 1970, giờ Việt Nam) lễ id của năm nam mở. */
export const dauLe = (id, nam) => {
  const [t, n] = LE[id].rieng[nam] ?? LE[id].tu;
  return Math.floor(Date.UTC(nam, t - 1, n) / NGAY);
};
const namCua = (ngay) => new Date(ngay * NGAY).getUTCFullYear();
/** Ngày này nằm trong lễ nào: { id, nam, n: ngày thứ mấy, từ 0 }. */
export function leCua(ngay) {
  const nam = namCua(ngay);
  if (nam < TU_NAM) return null;
  for (const id of DS_LE) {
    const n = ngay - dauLe(id, nam);
    if (n >= 0 && n < DAI_LE) return { id, nam, n };
  }
  return null;
}
/** Lễ sắp tới trong ba ngày: { id, nam, con: còn mấy ngày }. */
export function leSap(ngay) {
  for (let con = 1; con <= BAO_TRUOC; con++) {
    const L = leCua(ngay + con);
    if (L?.n === 0) return { id: L.id, nam: L.nam, con };
  }
  return null;
}

/**
 * Năm mốc quà, tính bằng số việc đã xong trong một mùa lễ. Mốc thứ hai là kiểu trang hoàng nhà, mốc thứ tư là màu sơn.
 */
export const MOC_LE = [1, 2, 4, 5, 7],
  MOC_TRANG = 2,
  MOC_SON = 5;
/** Số việc đã xong của lễ id năm nam. */
export const viecXong = (s, id, nam) => {
  const n = s?.le?.so?.[id]?.[nam];
  return Number.isInteger(n) ? n : 0;
};
const nhieuNhat = (s, id) => Math.max(0, ...Object.keys(s?.le?.so?.[id] ?? {}).map((n) => viecXong(s, id, n)));
/** Màu sơn số n và kiểu trang hoàng của lễ id, được rồi thì giữ luôn. */
export const coMauLe = (s, n) => DS_LE.some((id) => LE[id].mau === n && nhieuNhat(s, id) >= MOC_SON);
export const coTrang = (s, id) => !!LE[id] && nhieuNhat(s, id) >= MOC_TRANG;
/** Kiểu đang treo trên nhà, null là không treo gì. */
export const dangTrang = (s) => (coTrang(s, s?.le?.mac) ? s.le.mac : null);
/** Trại bạn chỉ cần biết nhà đang treo gì. */
export const sachLe = (L) => (LE[L?.mac] ? { mac: L.mac, so: { [L.mac]: { [TU_NAM]: MOC_TRANG } } } : null);
