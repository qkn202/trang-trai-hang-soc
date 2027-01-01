// Mọi món bày được và giá của chúng, ô đặc, hạn luống
import { cells, I0, I1, J0, J1 } from '../dat.js';
import { dsGiong } from '../laigiong.js';
import { soTay } from './hoimua.js';
import { near } from './datmon.js';

export const ITEMS = {
  luong: { vi: 'Luống đất', w: 4, d: 4, gia: 160 },
  gieng: { vi: 'Giếng', w: 2, d: 2, gia: 180, giup: 'Luống ở gần lâu khô gấp đôi' },
  tong: { vi: 'Tổ ong', w: 2, d: 1, gia: 140, xoay: true, giup: 'Đậu, bí, mận, hoa ở gần được thêm 1' },
  bunhin: { vi: 'Bù nhìn', w: 2, d: 1, gia: 100, giup: 'Lúa mì ở gần được thêm 1' },
  den: { vi: 'Đèn bão', w: 1, d: 1, gia: 80, xoay: true, giup: 'Luống ở gần không dính sương giá' },
  cay: { vi: 'Cây táo', w: 2, d: 2, gia: 120 },
  rao: { vi: 'Hàng rào', w: 2, d: 1, gia: 16, xoay: true },
  da: { vi: 'Đường đá', w: 1, d: 1, gia: 8, xoay: true },
  hoa: { vi: 'Bụi hoa', w: 1, d: 1, gia: 32 },
  bon: { vi: 'Bồn hoa', w: 1, d: 1, gia: 40 },
  ghe: { vi: 'Ghế gỗ', w: 2, d: 1, gia: 60, xoay: true },
  minphale: {
    vi: 'Tượng mìn pha lê',
    w: 4,
    d: 4,
    gia: 0,
    xoay: true,
    ky: 'rieng',
    nhu: 'den',
    giup: 'Vật phẩm độc quyền — sáng rực như đèn bão, luống ở gần không dính sương giá',
  },
  bi: { vi: 'Bí khắc đèn', w: 2, d: 1, gia: 50, xoay: true },
  xebi: { vi: 'Xe bí', w: 3, d: 2, gia: 160 },
  goc: { vi: 'Gốc chẻ củi', w: 2, d: 2, gia: 40, xoay: true },
  coden: {
    vi: 'Cột đèn Muggle',
    w: 1,
    d: 1,
    gia: 0,
    xoay: true,
    ky: 'screw_jam',
    nhu: 'den',
    giup: 'Sáng như đèn bão: luống ở gần không dính sương giá',
  },
  quanco: { vi: 'Quân mã đá', w: 2, d: 2, gia: 0, xoay: true, ky: 'hogwarts_conquest' },
  tunho: { vi: 'Tủ trang sức', w: 2, d: 1, gia: 0, ky: 'block_blast' },
  bunhin2: {
    vi: 'Bù nhìn đội nồi',
    w: 2,
    d: 1,
    gia: 0,
    ky: 'pvz',
    nhu: 'bunhin',
    giup: 'Canh như bù nhìn: lúa mì ở gần được thêm 1',
  },
  kinhlup: {
    vi: 'Kính lúp khổng lồ',
    w: 2,
    d: 1,
    gia: 0,
    ky: 'spot_diff',
    nhu: 'bunhin',
    giup: 'Soi kỹ từng bông: lúa mì ở gần được thêm 1',
  },
  dongho: {
    vi: 'Đồng hồ mặt trời',
    w: 1,
    d: 1,
    gia: 0,
    ky: 'sudoku',
    nhu: 'gieng',
    giup: 'Nhắc đúng giờ tưới: luống ở gần lâu khô gấp đôi',
  },
  otrung: {
    vi: 'Ổ trứng rồng',
    w: 2,
    d: 2,
    gia: 0,
    xoay: true,
    ky: 'blocks',
    nhu: 'tong',
    giup: 'Ấm đất: đậu, bí, mận, hoa ở gần được thêm 1',
  },
  kegiavi: { vi: 'Kệ gia vị', w: 2, d: 1, gia: 0, xoay: true, ky: 'goods_sort' },
  bando: { vi: 'Bản Đồ Đạo Tặc', w: 2, d: 1, gia: 0, xoay: true, ky: 'minesweeper' },
  beca: { vi: 'Bồn cá Plimpy', w: 2, d: 2, gia: 0, xoay: true, ky: 'fish_shooter' },
  odenmau: {
    vi: 'Lồng đèn kính màu',
    w: 1,
    d: 1,
    gia: 0,
    xoay: true,
    ky: 'magic_coloring',
    nhu: 'den',
    giup: 'Sáng như đèn bão: luống ở gần không dính sương giá',
  },
  bien: { vi: 'Biển trại cũ', w: 3, d: 1, gia: 0, xoay: true, ky: 'cu' },
  kebanh: { vi: 'Kệ bánh', w: 3, d: 1, gia: 0, xoay: true, ky: 'nang' },
  bomnuoc: { vi: 'Bơm nước', w: 2, d: 2, gia: 0, xoay: true, ky: 'nang' },
  khomco: { vi: 'Máng cỏ', w: 3, d: 1, gia: 0, xoay: true, ky: 'nang' },
  uphan: { vi: 'Thùng ủ', w: 2, d: 2, gia: 0, xoay: true, ky: 'nang' },
  tuhat: { vi: 'Tủ hạt giống', w: 2, d: 1, gia: 0, xoay: true, ky: 'nang' },
  chuongcu: { vi: 'Chuồng cú', w: 2, d: 2, gia: 0, xoay: true, ky: 'nang' },
  dentroi: {
    vi: 'Cây đèn trời',
    w: 2,
    d: 2,
    gia: 0,
    ky: 'truyen',
    nhu: 'den',
    giup: 'Đèn giấy sáng cả đêm: luống ở gần không dính sương giá',
  },
  bigiai: { vi: 'Quả bí giải nhất', w: 2, d: 2, gia: 0, xoay: true, ky: 'can' },
  phaohoa: { vi: 'Hộp pháo hoa Weasley', w: 2, d: 1, gia: 0, xoay: true, ky: 'sao' },
  conghoa: { vi: 'Cổng hoa Hội Xuân', w: 3, d: 1, gia: 0, xoay: true, ky: 'hoi' },
  duhe: { vi: 'Quầy nước Hội Nắng', w: 2, d: 2, gia: 0, xoay: true, ky: 'hoi' },
  thapbi: {
    vi: 'Tháp bí Hội Thu',
    w: 2,
    d: 2,
    gia: 0,
    xoay: true,
    ky: 'hoi',
    nhu: 'den',
    giup: 'Bí khắc cháy cả đêm: luống ở gần không dính sương giá',
  },
  caythong: {
    vi: 'Cây thông Hội Đông',
    w: 2,
    d: 2,
    gia: 0,
    xoay: true,
    ky: 'hoi',
    nhu: 'den',
    giup: 'Đèn trên cây giữ ấm: luống ở gần không dính sương giá',
  },
  lo: { vi: 'Lò gạch', w: 4, d: 3, nha: true },
  ga: { vi: 'Chuồng gà', w: 4, d: 3, nha: true },
  chuong: { vi: 'Chuồng bò', w: 6, d: 4, nha: true },
  kho: { vi: 'Nhà kho', w: 5, d: 4, nha: true },
  vac: { vi: 'Vạc của Hermione', w: 2, d: 2, nha: true },
  cupnha: { vi: 'Đồng hồ cát Cúp Nhà', w: 3, d: 1, nha: true, xoay: true },
  raotrang: { vi: 'Rào trắng', w: 2, d: 1, gia: 30, xoay: true, cap: 3 },
  dagach: { vi: 'Đường gạch', w: 1, d: 1, gia: 14, xoay: true, cap: 7 },
  thungthu: { vi: 'Hộp thư cú', w: 1, d: 1, gia: 0, xoay: true, ky: 'xe' },
  chongchong: { vi: 'Chong chóng gió', w: 1, d: 1, gia: 0, xoay: true, ky: 'xe' },
  boncham: { vi: 'Bồn tắm chim', w: 1, d: 1, gia: 0, ky: 'xe' },
  tuonglun: { vi: 'Tượng thần lùn', w: 1, d: 1, gia: 0, xoay: true, ky: 'xe' },
  giachoi: { vi: 'Giá chổi bay', w: 2, d: 1, gia: 0, xoay: true, ky: 'xe' },
  banan: { vi: 'Bàn ăn ngoài vườn', w: 3, d: 2, gia: 0, xoay: true, ky: 'xe' },
  xichdu: { vi: 'Xích đu giàn hoa', w: 3, d: 2, gia: 0, xoay: true, ky: 'xe' },
  leutrai: {
    vi: 'Lều cắm trại',
    w: 4,
    d: 3,
    gia: 0,
    xoay: true,
    ky: 'xe',
    nhu: 'den',
    giup: 'Trong lều thắp đèn cả đêm: luống ở gần không dính sương giá',
  },
  leucuoi: {
    vi: 'Lều cưới',
    w: 5,
    d: 4,
    gia: 0,
    xoay: true,
    ky: 'cuoi',
    nhu: 'den',
    giup: 'Đèn trong lều thắp cả đêm: luống ở gần không dính sương giá',
  },
  sannhay: { vi: 'Sàn nhảy', w: 4, d: 4, gia: 0, ky: 'cuoi', giup: 'Tối tới có người nhảy ở đây' },
  banhcuoi: { vi: 'Bánh cưới', w: 2, d: 2, gia: 0, ky: 'cuoi' },
  dongho10: {
    vi: 'Đồng hồ ngoài sân',
    w: 2,
    d: 1,
    gia: 0,
    xoay: true,
    ky: 'cuoi',
    giup: 'Mười một kim, có một kim khắc tên bạn',
  },
  giaanh: { vi: 'Giá ảnh', w: 2, d: 1, gia: 0, xoay: true, ky: 'anh', giup: 'Treo tấm ảnh đẹp nhất của trại' },
  mayanh: { vi: 'Máy ảnh chân gỗ', w: 1, d: 1, gia: 0, xoay: true, ky: 'anh', giup: 'Chạm vào là cầm máy ra chụp' },
  lofloo: {
    vi: 'Lò sưởi Floo',
    w: 4,
    d: 2,
    gia: 0,
    xoay: true,
    ky: 'floo',
    nhu: 'den',
    giup: 'Chạm vào là sang thăm trại bạn bè',
  },
  kehat: { vi: 'Kệ hạt giống', w: 2, d: 1, gia: 0, xoay: true, ky: 'giong', giup: 'Chạm vào là mở sổ giống lạ' },
  bunhinhoa: {
    vi: 'Bù nhìn cài hoa',
    w: 1,
    d: 1,
    gia: 0,
    xoay: true,
    ky: 'giong',
    nhu: 'bunhin',
    giup: 'Giữ ruộng như bù nhìn thường, mà chim lại thích',
  },
  ...Object.fromEntries(
    Object.entries(dsGiong()).map(([id, [, , ten]]) => [
      `chau_${id}`,
      { vi: `Chậu ${ten.replace(/^./, (c) => c.toLowerCase())}`, w: 1, d: 1, gia: 0, ky: 'chau' },
    ]),
  ),
  /* đồ Tết: quà mốc Lộc và quà của truyện Tết (tet.js), chỉ để bày, không giúp luống */
  neu: { vi: 'Cây nêu', w: 1, d: 1, gia: 0, xoay: true, ky: 'tet' },
  canhdao: { vi: 'Cành đào của cô Mai', w: 1, d: 1, gia: 0, xoay: true, ky: 'tet', giup: 'Tết nào cũng nở hoa' },
  dentet: { vi: 'Đèn lồng đỏ', w: 1, d: 1, gia: 0, xoay: true, ky: 'tet' },
  quat: { vi: 'Chậu quất', w: 1, d: 1, gia: 0, xoay: true, ky: 'tet' },
  caudoi: { vi: 'Cổng câu đối', w: 3, d: 1, gia: 0, xoay: true, ky: 'tet' },
  nguqua: { vi: 'Mâm ngũ quả', w: 2, d: 1, gia: 0, xoay: true, ky: 'tet' },
  noibanh: { vi: 'Nồi bánh chưng', w: 2, d: 2, gia: 0, xoay: true, ky: 'tet' },
  tuongde: { vi: 'Tượng dê năm Mùi', w: 2, d: 2, gia: 0, xoay: true, ky: 'tet' },
  congden: { vi: 'Cổng đèn lồng', w: 3, d: 1, gia: 0, xoay: true, ky: 'tet' },
  banhchung: { vi: 'Đĩa bánh chưng', w: 1, d: 1, gia: 0, xoay: true, ky: 'tet' },
  /* đồ làng Hogsmeade: quà của chương năm và của hai người viết thư (hogluat.js), chỉ để bày */
  hopthu: { vi: 'Hộp thư Hogsmeade', w: 1, d: 1, gia: 0, xoay: true, ky: 'hog' },
  thungbia: { vi: 'Thùng bia bơ', w: 1, d: 1, gia: 0, xoay: true, ky: 'hog' },
  denbuucuc: { vi: 'Đèn bưu cục', w: 1, d: 1, gia: 0, xoay: true, ky: 'hog' },
  ghemuriel: { vi: 'Ghế bành của dì Muriel', w: 2, d: 2, gia: 0, xoay: true, ky: 'hog' },
  dengiay: { vi: 'Đèn giấy kiểu Pháp', w: 1, d: 1, gia: 0, xoay: true, ky: 'hog' },
  /* đồ sơn lại từ mẫu có sẵn. goc: mẫu gốc, mau: màu sơn (dogion.js). ky 'hog' là quà của truyện làng và thư,
     'xuong' là đồ giỡn đóng ở nhà kho (bepluat.js) */
  ...Object.fromEntries(
    [
      ['densach', 'Đèn đọc sách', 1, 1, 'den', '#6fc08a'],
      ['kekeo', 'Kệ kẹo Công tước Mật', 3, 1, 'kebanh', '#f3a0c4'],
      ['phaotim', 'Pháo khai trương', 2, 1, 'phaohoa', '#a77be0'],
      ['muvui', 'Lồng đèn khai trương', 1, 1, 'odenmau', '#d85fb4'],
      ['leurong', 'Lều canh rồng', 4, 3, 'leutrai', '#8aa566'],
      ['trungda', 'Ổ trứng đá', 2, 2, 'otrung', '#b7aecb'],
      ['gheban', 'Ghế khán đài', 2, 1, 'ghe', '#d8574a'],
      ['congco', 'Cổng cờ trận cầu', 3, 1, 'conghoa', '#e3a83c'],
      ['denga', 'Đèn hiệu nhà ga', 1, 1, 'coden', '#d95f45'],
      ['dongholang', 'Đồng hồ Ở làng', 2, 1, 'dongho10', '#5fae9e'],
      ['bepkeo', 'Kệ gia vị Ba Cây Chổi', 2, 1, 'kegiavi', '#7fae6a'],
      ['chongbay', 'Chong chóng mận bay', 1, 1, 'chongchong', '#9a6ad0'],
      ['bonngay', 'Bồn cây biết ngáy', 1, 1, 'bon', '#8cc06a'],
      ['trungrong', 'Ngựa đá Romania', 2, 2, 'quanco', '#8fb39a'],
      ['maivang', 'Cành mai vàng', 1, 1, 'canhdao', '#f2cf4a'],
    ].map(([k, vi, w, d, goc, mau]) => [
      k,
      { vi, w, d, gia: 0, ...(goc === 'bon' ? {} : { xoay: true }), ky: 'hog', goc, mau },
    ]),
  ),
  /* quà của sáu tiệm ở phố (viecpho.js) và món riêng của mười bốn người bạn thân (than2.js), cũng là đồ sơn lại. Số
     1 cuối hàng: món không xoay */
  ...Object.fromEntries(
    [
      ['vp_thung', 'Thùng bia gõ nhịp', 1, 1, 'thungbia', '#5f86b8'],
      ['vp_ban', 'Bàn số bảy', 3, 2, 'banan', '#a8503a'],
      ['vp_thap', 'Tháp kẹo mưa đầu mùa', 2, 2, 'banhcuoi', '#8fc7e8', 1],
      ['vp_keo', 'Tủ kẹo bảy ngăn', 2, 1, 'tunho', '#e88aa8', 1],
      ['vp_hop', 'Hộp thư gửi chậm', 1, 1, 'hopthu', '#6d8fc0'],
      ['vp_kinh', 'Kính ngắm đường cú', 2, 2, 'kinhthienvan', '#8a68b8', 1],
      ['vp_soi', 'Kính soi chữ bên lề', 2, 1, 'kinhlup', '#4fa08f', 1],
      ['vp_ghe', 'Ghế của hai người đọc', 2, 2, 'ghemuriel', '#7d9a5a'],
      ['vp_phao', 'Hộp pháo xin lỗi', 2, 1, 'phaohoa', '#e8a0b0'],
      ['vp_hong', 'Kệ Món Hỏng', 2, 1, 'kehat', '#dd7038'],
      ['vp_bunhin', 'Bù nhìn người mẫu', 1, 1, 'bunhinhoa', '#b06fd0'],
      ['vp_san', 'Sàn diễn Giẻ Vui', 4, 4, 'sannhay', '#8fb6e6', 1],
      ['th_molly', 'Kệ để phần', 3, 1, 'kebanh', '#dd9a48'],
      ['th_arthur', 'Đồng hồ mặt trời lắp pin', 1, 1, 'dongho', '#c8684a', 1],
      ['th_ron', 'Xe đồ ăn khuya', 3, 2, 'xebi', '#7f9fd0', 1],
      ['th_ginny', 'Giá chổi đội Ginny', 2, 1, 'giachoi', '#3f9a6a'],
      ['th_hagrid', 'Bồn nuôi Đứa Nhỏ Nào Đó', 2, 2, 'beca', '#8aa84e'],
      ['th_hermione', 'Tủ thẻ tra cứu', 2, 1, 'tuhat', '#8a6fc0'],
      ['th_harry', 'Cây đèn chờ cửa', 2, 2, 'dentroi', '#5f8fd0', 1],
      ['th_luna', 'Xích đu trăng', 3, 2, 'xichdu', '#9fb0ea'],
      ['th_fred', 'Tháp bí chọc cười', 2, 2, 'thapbi', '#a8cf4a'],
      ['th_george', 'Máy chụp mặt nhăn', 1, 1, 'mayanh', '#58a8c0'],
      ['th_percy', 'Chuồng cú giờ hành chính', 2, 2, 'chuongcu', '#4f7fb5'],
      ['th_charlie', 'Máng ăn chống lửa', 3, 1, 'khomco', '#c0503a'],
      ['th_bill', 'Biển chỉ đường về', 3, 1, 'bien', '#c99a3a'],
      ['th_fleur', 'Quầy nước hoa nhài', 2, 2, 'duhe', '#e7a6c8'],
    ].map(([k, vi, w, d, goc, mau, yen]) => [
      k,
      { vi, w, d, gia: 0, ...(yen ? {} : { xoay: true }), ky: 'hog', goc, mau },
    ]),
  ),
  ...Object.fromEntries(
    [
      ['gx_bunhin', 'Bù nhìn nhảy múa', 2, 1, 'bunhin', '#b57ad6'],
      ['gx_rao', 'Rào gợn sóng', 2, 1, 'raotrang', '#8fd0ea'],
      ['gx_bon', 'Bồn hoa phun phấn', 1, 1, 'bon', '#f0b2de'],
      ['gx_den', 'Đèn đổi màu', 1, 1, 'den', '#e8d25a'],
      ['gx_ghe', 'Ghế biết kêu', 2, 1, 'ghe', '#93c45a'],
      ['gx_bi', 'Bí biết cười', 2, 1, 'bi', '#b48ae2'],
      ['gx_chong', 'Chong chóng chóng mặt', 1, 1, 'chongchong', '#48c0b0'],
      ['gx_lun', 'Thần lùn nhún nhảy', 1, 1, 'tuonglun', '#6aa6e4'],
      ['gx_gach', 'Gạch kẹo', 1, 1, 'dagach', '#f2a4c2'],
      ['gx_phao', 'Hộp pháo giấy', 2, 1, 'phaohoa', '#58b898'],
      ['gx_chim', 'Bồn tắm bong bóng', 1, 1, 'boncham', '#96d4f2'],
      ['gx_thu', 'Hộp thư biết cãi', 1, 1, 'thungthu', '#e59a58'],
    ].map(([k, vi, w, d, goc, mau]) => [
      k,
      { vi, w, d, gia: 0, ...(/^b(on|unhin|oncham)$/.test(goc) ? {} : { xoay: true }), ky: 'xuong', goc, mau },
    ]),
  ),
  cotco: {
    vi: 'Cột cờ trại',
    w: 2,
    d: 2,
    gia: 0,
    ky: 'cap',
    giup: 'Lá cờ của riêng trại bạn, bạn bè ghé thăm sẽ thấy',
  },
  vong: { vi: 'Võng ngủ trưa', w: 4, d: 2, gia: 0, xoay: true, ky: 'cap', giup: 'Chạm vào xem hôm nay ai ngủ quên' },
  daiphun: {
    vi: 'Đài phun Snitch',
    w: 3,
    d: 3,
    gia: 0,
    ky: 'cap',
    nhu: 'gieng',
    giup: 'Hơi nước mát: luống ở gần lâu khô gấp đôi',
  },
  kinhthienvan: { vi: 'Kính thiên văn', w: 2, d: 2, gia: 0, ky: 'cap', giup: 'Mỗi đêm ngắm được một chòm sao' },
  phuonghoang: {
    vi: 'Phượng hoàng',
    w: 2,
    d: 2,
    gia: 0,
    ky: 'cap',
    nhu: 'den',
    giup: 'Lông ấm cả đêm: luống ở gần không dính sương giá',
  },
  cupvang: { vi: 'Cúp vàng Hang Sóc', w: 2, d: 2, gia: 0, ky: 'cap', giup: 'Khắc lại những gì bạn đã làm được ở trại' },
  chuongcuu: { vi: 'Bãi cừu', w: 6, d: 5, nha: true },
  que: { vi: 'Ghế đan của bác Molly', w: 2, d: 2, nha: true },
  coixay: { vi: 'Cối xay gió', w: 4, d: 4, nha: true },
  nhakinh: { vi: 'Nhà kính số Ba', w: 6, d: 4, nha: true },
  sanbong: { vi: 'Sân Quidditch', w: 7, d: 6, nha: true },
  /* nhà mua ở cửa hàng Hẻm Xéo: chỉ để đẹp, không giúp gì thêm. mot: mỗi trại một căn. dan: lời giới thiệu */
  choitra: {
    vi: 'Chòi trà',
    w: 4,
    d: 4,
    gia: 15_000,
    xoay: true,
    cap: 5,
    mot: true,
    dan: 'Chòi tám cạnh mái hồng, trên nóc là ấm trà to, bên trong bày sẵn bánh ngọt',
  },
  thapcu: {
    vi: 'Tháp cú',
    w: 3,
    d: 3,
    gia: 25_000,
    xoay: true,
    cap: 9,
    mot: true,
    dan: 'Tháp đá cao có mấy ô cửa cho cú đậu nghỉ',
  },
  nhacay: {
    vi: 'Nhà trên cây',
    w: 4,
    d: 4,
    gia: 40_000,
    xoay: true,
    cap: 13,
    mot: true,
    dan: 'Căn nhà gỗ trên chạc sồi, có thang dây và đèn lồng',
  },
  nhahagrid: {
    vi: 'Nhà gỗ của bác Hagrid',
    w: 5,
    d: 4,
    gia: 60_000,
    xoay: true,
    cap: 18,
    mot: true,
    dan: 'Hai gian tám cạnh, ống khói đá, bí to để trước cửa',
  },
  tiemweasley: {
    vi: 'Tiệm của Fred và George',
    w: 5,
    d: 4,
    gia: 90_000,
    xoay: true,
    cap: 24,
    mot: true,
    dan: 'Hai ô kính đầy pháo và thuốc giỡn, trên nóc có chiếc mũ biết cười',
  },
  hangsoc: { vi: 'Hang Sóc', w: 12, d: 7, nha: true, dan: 'Hang Sóc: sân trước và cả nhà dời theo' },
  xebay: { vi: 'Chỗ đậu xe bay', w: 5, d: 2, nha: true, dan: 'Chỗ đậu xe bay: bác Arthur dời theo' },
};
/** Các căn nhà mua được, xếp theo giá. Để cạnh ITEMS vì tính ngay lúc nạp tệp. */
export const NHA_MUA = Object.keys(ITEMS).filter((k) => ITEMS[k].mot);
/**
 * Phần đặc của món, tính từ ô góc: [cột đầu, cột cuối, hàng đầu, hàng cuối]. Quanh thân nhà và cạnh xe bay còn chỗ cho
 * người đi.
 */
const DAC = { hangsoc: [1, 10, 0, 5], xebay: [0, 2, 0, 1] };
/** Các ô người không đi xuyên qua được và cỏ không mọc. */
export const oDac = (k, o) => {
  const L = cells(ITEMS[k], o),
    d = DAC[k];
  return d ? L.filter(([i, j]) => i - o.i >= d[0] && i - o.i <= d[1] && j - o.j >= d[2] && j - o.j <= d[3]) : L;
};
/** Sân trước nhà: ba hàng ô ngay trước cửa, để trống cho cả nhà đứng. */
export const sanNha = (o) => cells({ w: ITEMS.hangsoc.w, d: 3 }, { i: o.i, j: o.j + ITEMS.hangsoc.d, r: 0 });
/** Chỗ ban đầu của nhà và xe bay. */
export const CHO_DAU = { hangsoc: [-4, -20], xebay: [-10, -15] };
/** Món phải lên cấp mới mua được. cap.js đặt hàm này để hai tệp khỏi gọi vòng nhau lúc nạp. */
export let duCap = () => true;
export const datDuCap = (f) => {
  duCap = f;
};
/** hogluat.js đăng ký: trả lại quà của làng khi mở trại (nhập thẳng từ đây thì thành vòng nhập). */
export let traTang = () => {};
export const datTraTang = (f) => {
  traTang = f;
};
/** Đất nhà mười hai luống, mỗi khu đất mở thêm được hai luống nữa. MAX_PLOTS: nhiều nhất có thể, để dựng hình. */
export const LUONG_NHA = 12,
  LUONG_KHU = 2,
  maxLuong = (s) => LUONG_NHA + LUONG_KHU * Math.min(4, s.khu?.length ?? 0);
/** Liềm sắc dần: gặt đủ chừng này luống thì mỗi đường quét rộng thêm một nấc. Chỉ đỡ mỏi tay, không thêm nông sản. */
export const LIEM = [100, 400, 1200],
  bacLiem = (s) => LIEM.filter((n) => soTay(s, 'gat') >= n).length,
  tamLiem = (s) => 1 + 0.28 * bacLiem(s);
/**
 * SO_O: số ô của cả bản đồ. Đồ bày không giới hạn số món, hết đất mới thôi; máy chủ dùng số này để chặn bản lưu bịa.
 */
export const MAX_PLOTS = LUONG_NHA + LUONG_KHU * 4,
  SO_O = (I1 - I0 + 1) * (J1 - J0 + 1);
/** Món lớn đang ở bậc mấy (xem cap.js). */
export const bacLon = (s, k) => s.lon?.[k]?.bac ?? 0;
/** Luống nằm sát nhà kính: tính tới mép nhà vì nhà kính dài. */
const GAN_KINH = 4.6;
export const trongKinh = (s, p, n = 1) => bacLon(s, 'nhakinh') >= n && near(s, p, 'nhakinh', GAN_KINH);
