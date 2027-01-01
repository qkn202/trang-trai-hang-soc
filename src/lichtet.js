// Lịch Tết, mốc Lộc và những thứ giữ được qua các năm. Tệp này không gọi tệp nào khác, nên ao.js và rules.js dùng được
// mà không vòng lặp.
const soNgayCua = (nam, thang, ngay) => Math.floor(Date.UTC(nam, thang - 1, ngay) / 864e5);
/** Mùng 1 Tết theo giờ Việt Nam. Mỗi năm thêm một dòng: ngày mùng 1, tên năm, con giáp và món tượng của năm đó. */
export const NAM = { 2027: { mung1: soNgayCua(2027, 2, 6), ten: 'Đinh Mùi', con: 'dê', tuong: 'tuongde' } };
export const TRUOC = 7,
  DAI = 14;
/** Tên từng ngày của hội. Tháng Chạp năm nay có 29 ngày nên 29 là giao thừa. */
export const TEN_NGAY = [
  '23 tháng Chạp',
  '24 tháng Chạp',
  '25 tháng Chạp',
  '26 tháng Chạp',
  '27 tháng Chạp',
  '28 tháng Chạp',
  'Giao thừa',
  'Mùng 1',
  'Mùng 2',
  'Mùng 3',
  'Mùng 4',
  'Mùng 5',
  'Mùng 6',
  'Mùng 7',
];
/** Ngày thật này có nằm trong mười bốn ngày của năm nào không: { nam, n: ngày thứ mấy, từ 0 }. */
export function tetCua(ngay) {
  for (const [nam, q] of Object.entries(NAM)) {
    const n = ngay - (q.mung1 - TRUOC);
    if (n >= 0 && n < DAI) return { nam: +nam, n };
  }
  return null;
}
/**
 * Mốc Lộc và quà. co: món vào khay Xây. mau: hai màu sơn Tết. ao: áo Tết cho cả nhà. Tượng của mốc cuối đổi theo con
 * giáp.
 */
export const MOC = [
  [10, { co: { dentet: 2 } }],
  [25, { co: { quat: 1 } }],
  [45, { co: { caudoi: 1 } }],
  [70, { mau: 1 }],
  [95, { co: { nguqua: 1 } }],
  [125, { ao: 1 }],
  [155, { co: { noibanh: 1 } }],
  [190, { tuong: 1 }],
];
export const quaMoc = (i, nam) => {
  const q = MOC[i][1];
  return q.tuong ? { co: { [NAM[nam].tuong]: 1 } } : q;
};
const MOC_MAU = MOC.findIndex(([, q]) => q.mau) + 1,
  MOC_AO = MOC.findIndex(([, q]) => q.ao) + 1;
/** Các năm trại đã dự: [[năm, số việc, số mốc]]. */
export const cacNam = (s) =>
  s.tet ? [...Object.entries(s.tet.cu ?? {}).map(([n, [b, m]]) => [+n, b, m]), [s.tet.nam, s.tet.b, s.tet.moc]] : [];
export const mocCao = (s) => Math.max(0, ...cacNam(s).map(([, , m]) => m));
/** Màu sơn và áo Tết được rồi thì giữ luôn. */
export const coMauTet = (s) => mocCao(s) >= MOC_MAU,
  coAoTet = (s) => mocCao(s) >= MOC_AO;
/**
 * Cành đào của cô Mai nở từ bảy ngày trước Tết tới hai mươi mốt ngày sau. Bản thử không chạy theo ngày thật nên lúc nào
 * cũng nở.
 */
export const daoNo = (s) =>
  !s.that || Object.values(NAM).some((q) => s.that.ngay >= q.mung1 - TRUOC && s.that.ngay <= q.mung1 + 21);
/** Chạm vào món Tết ngoài sân thì nghe một câu. */
export const LOI_TET = {
  neu: 'Cây nêu báo cho cả làng biết nhà mình đang Tết.',
  canhdao: 'Cành đào của cô Mai. Molly nói chuyện với nó mỗi sáng.',
  dentet: 'Đèn giấy đỏ, gió thổi là đu đưa.',
  quat: 'Quả nào cũng đủ ngọt để Fred ăn vụng.',
  caudoi: 'Hai câu đối: “Tết vui” và “Nhà ấm”. Chữ thỉnh thoảng đổi chỗ cho nhau.',
  nguqua: 'Năm thứ quả, đếm lại chỉ còn bốn. Con dê nhìn đi chỗ khác.',
  noibanh: 'Nồi bánh đã nguội, mà ghé sát vẫn thơm mùi lá.',
  tuongde: 'Tượng dê năm Đinh Mùi. Nhìn lâu có cảm giác nó đang nhai.',
  congden: 'Cổng đèn lồng, cả nhóm cùng góp bánh mới có.',
  banhchung: 'Đĩa bánh chưng. Percy đã chia sẵn thành chín phần đều nhau.',
};
/** Cây nêu cao dần: 0 thân tre, 1 đèn lồng, 2 chuông gió, 3 cá giấy, 4 dây pháo. */
export const bacNeu = (s) => {
  const m = mocCao(s);
  return m >= 7 ? 4 : m >= 5 ? 3 : m >= 3 ? 2 : m >= 1 ? 1 : 0;
};
/** Tám câu chúc Tết chọn sẵn, gửi cho trại bạn. */
export const THIEP_TET = {
  tet1: 'Chúc mừng năm mới! Trại bạn năm nay được mùa nhé.',
  tet2: 'Mình tới xông đất đây, bước chân phải trước rồi đó.',
  tet3: 'Cây nêu nhà bạn cao quá, đứng từ suối cũng thấy.',
  tet4: 'Chúc cả nhà ăn no, ngủ kỹ, bánh chưng vuông bốn góc.',
  tet5: 'Mình để phần bạn một miếng bánh chưng, con dê chưa biết.',
  tet6: 'Năm mới bớt thần lùn, thêm bạn bè nhé.',
  tet7: 'Mùi bánh từ trại bạn bay sang tận bên này.',
  tet8: 'Chúc bạn một năm đủ kim về nhà.',
};
