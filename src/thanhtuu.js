// Thành tựu của trại: thành tựu ba bậc Đồng, Bạc, Vàng, mấy thành tựu bí mật, mốc quà và danh hiệu.
// Hàm thuần, máy chủ chép dùng chung. Không thành tựu nào cho Sickle hay phân bón: quà chỉ có món bày, màu sơn, khung
// huy hiệu và danh hiệu.
// Tiến độ suy ra từ các sổ đếm đã có nên người chơi cũ được tính cả phần đã làm. Trong trại: s.tt = { nhan: { mã: bậc
// đã nhận }, moc: số mốc quà đã nhận, deo: mã danh hiệu đang đeo, bm: [mã bí mật đã gặp], cao: điểm Cúp Nhà cao nhất
// một tuần }. Vắng là chưa mở tủ huy chương.
// Đừng nâng số trong ô moc của thành tựu đã ra mắt: ai đã nhận mà thành chưa đạt thì máy chủ báo lỗi.
import { CROPS, STORY, bacLon, huyCua, stock, tenNho } from './rules.js';
import { DS, MAN, TRO, dangMo, tongSao } from './luattro.js';
import { SO_GIONG } from './laigiong.js';
import { SO_ANH, soAnh } from './albumanh.js';
import { BO_DO } from './maubo.js';
import { THU, soThu } from './thula.js';
import { daNgheThan } from './than.js';
import { LON, capTrai } from './cap.js';
import { CHANG5, buoc5 } from './hogluat.js';
import { demNhuom } from './ao.js';
import { TRAN, gopSo } from './cup.js';

const so = (n) => n.toLocaleString('vi-VN'),
  nguyen = (v) => Math.max(0, Math.floor(Number(v) || 0)),
  D = (s, ...L) => L.reduce((n, k) => n + nguyen(s.dem?.[k]), 0),
  /** Số việc đã làm xong ở ba mùa lễ, cộng mọi năm. */
  viecLe = (s) =>
    Object.values(s.le?.so ?? {}).reduce((n, L) => n + Object.values(L ?? {}).reduce((a, b) => a + nguyen(b), 0), 0),
  xongCua = (s, id) => nguyen(s.tro?.rec?.[id]?.xong);

export const BAC = ['Đồng', 'Bạc', 'Vàng'];
export const NHOM_TT = {
  ruong: 'Ruộng đồng',
  bep: 'Bếp lò',
  vat: 'Con vật',
  nguoi: 'Người quanh trại',
  nha: 'Sân nhà',
  xa: 'Truyện và đường xa',
  tro: 'Mười một trò',
  cup: 'Cúp Nhà',
  bm: 'Bí mật',
};
/** Danh hiệu khi đạt Vàng ở từng trò. */
const DANH_TRO = {
  screw_jam: 'Thợ phá ấn',
  hogwarts_conquest: 'Chủ nhân tòa thành',
  block_blast: 'Thợ kim hoàn',
  pvz: 'Tướng giữ vườn',
  spot_diff: 'Mắt cú mèo',
  sudoku: 'Giáo sư Số Học',
  blocks: 'Người thuần thú',
  magic_coloring: 'Họa sĩ kính màu',
  goods_sort: 'Chủ tiệm gọn gàng',
  minesweeper: 'Người dò đường',
  fish_shooter: 'Ngư thủ Hồ Đen',
};
/**
 * mã: { nhom, ten, moc: [Đồng, Bạc, Vàng], loi(số) việc phải làm, dem(trại) đã làm được bao nhiêu, hinh: khoá ảnh,
 * danh: danh hiệu khi đạt Vàng }.
 */
export const TT = {
  gat: {
    nhom: 'ruong',
    ten: 'Tay liềm',
    moc: [50, 600, 4000],
    loi: (n) => `Gặt ${n} luống`,
    dem: (s) => D(s, ...Object.keys(CROPS)),
    hinh: 'lua',
    danh: 'Tay liềm vàng',
  },
  lua: {
    nhom: 'ruong',
    ten: 'Vựa lúa mì',
    moc: [30, 300, 1500],
    loi: (n) => `Gặt ${n} luống lúa mì`,
    dem: (s) => D(s, 'lua'),
    hinh: 'x-tuhat',
    danh: 'Chủ vựa lúa',
  },
  bi: {
    nhom: 'ruong',
    ten: 'Ruộng bí của Hagrid',
    moc: [10, 120, 600],
    loi: (n) => `Gặt ${n} luống bí đỏ`,
    dem: (s) => D(s, 'bi'),
    hinh: 'bi',
    danh: 'Chúa bí ngô',
  },
  sam: {
    nhom: 'ruong',
    ten: 'Bịt tai thật chặt',
    moc: [3, 40, 200],
    loi: (n) => `Nhổ ${n} luống nhân sâm`,
    dem: (s) => D(s, 'sam'),
    hinh: 'sam',
    danh: 'Tai sắt',
  },
  tao: {
    nhom: 'ruong',
    ten: 'Vườn táo sai quả',
    moc: [20, 300, 1500],
    loi: (n) => `Hái ${n} quả táo`,
    dem: (s) => D(s, 'tao'),
    hinh: 'tao',
    danh: 'Chủ vườn táo',
  },
  vun: {
    nhom: 'ruong',
    ten: 'Gốc nào cũng ấm',
    moc: [50, 600, 4000],
    loi: (n) => `Vun gốc ${n} lần`,
    dem: (s) => D(s, 'vun'),
    hinh: 'hagrid',
    danh: 'Bàn tay xanh',
  },
  giong: {
    nhom: 'ruong',
    ten: 'Nhà lai giống',
    moc: [2, 8, SO_GIONG],
    loi: (n) => `Lai được ${n} giống lạ`,
    dem: (s) => s.lai?.co?.length ?? 0,
    hinh: 'x-kehat',
    danh: 'Nhà lai giống',
  },
  can: {
    nhom: 'ruong',
    ten: 'Nặng nhất làng',
    moc: [3, 12, 24],
    loi: (n) => `Được ${n} huy chương ở cái cân của bác Hagrid`,
    dem: (s) => Object.values(s.can ?? {}).reduce((n, d) => n + huyCua(d), 0),
    hinh: 'x-bigiai',
    danh: 'Vua hội cân',
  },
  banh: {
    nhom: 'bep',
    ten: 'Bếp lúc nào cũng thơm',
    moc: [15, 200, 1000],
    loi: (n) => `Nướng ${n} mẻ bánh`,
    dem: (s) => D(s, 'banh', 'banhbi', 'banhtao'),
    hinh: 'banh',
    danh: 'Thợ bánh Hang Sóc',
  },
  vac: {
    nhom: 'bep',
    ten: 'Vạc sôi lục bục',
    moc: [10, 120, 600],
    loi: (n) => `Nấu ${n} mẻ trong vạc`,
    dem: (s) => D(s, 'keo', 'nuoc', 'sup'),
    hinh: 'sup',
    danh: 'Bậc thầy độc dược',
  },
  ao: {
    nhom: 'bep',
    ten: 'Áo len có chữ cái',
    moc: [3, 40, 150],
    loi: (n) => `Đan ${n} chiếc áo len`,
    dem: (s) => D(s, 'aolen'),
    hinh: 'aolen',
    danh: 'Que đan của Molly',
  },
  nau: {
    nhom: 'bep',
    ten: 'Món của làng Hogsmeade',
    moc: [3, 25, 100],
    loi: (n) => `Nấu ${n} món ở chạn bếp`,
    dem: (s) => D(s, 'nau'),
    hinh: 'x-bepkeo',
    danh: 'Đầu bếp Ba Cây Chổi',
  },
  dong: {
    nhom: 'bep',
    ten: 'Xưởng đồ giỡn',
    moc: [2, 20, 80],
    loi: (n) => `Đóng ${n} món ở xưởng của Fred và George`,
    dem: (s) => D(s, 'dong'),
    hinh: 'fred',
    danh: 'Thợ đồ giỡn',
  },
  sua: {
    nhom: 'vat',
    ten: 'Cúc rất tự hào',
    moc: [10, 100, 400],
    loi: (n) => `Vắt sữa ${n} lần`,
    dem: (s) => D(s, 'sua'),
    hinh: 'sua',
    danh: 'Bạn thân của Cúc',
  },
  trung: {
    nhom: 'vat',
    ten: 'Ổ trứng gà Dậu',
    moc: [20, 200, 800],
    loi: (n) => `Nhặt ${n} quả trứng`,
    dem: (s) => D(s, 'trung'),
    hinh: 'trung',
    danh: 'Người giữ ổ trứng',
  },
  len: {
    nhom: 'vat',
    ten: 'Mượt như Ba Dư',
    moc: [10, 150, 600],
    loi: (n) => `Xén ${n} cuộn len`,
    dem: (s) => D(s, 'len'),
    hinh: 'len',
    danh: 'Thợ xén len',
  },
  thu: {
    nhom: 'vat',
    ten: 'Bạn của muôn loài',
    moc: [1, 4, THU.length],
    loi: (n) => `Gặp ${n} sinh vật huyền bí`,
    dem: soThu,
    hinh: 'charlie',
    danh: 'Bạn của muôn loài',
  },
  don: {
    nhom: 'nguoi',
    ten: 'Cú bay mỏi cánh',
    moc: [20, 400, 2500],
    loi: (n) => `Giao ${n} đơn`,
    dem: (s) => D(s, 'don'),
    hinh: 'cu',
    danh: 'Trưởng bưu cục cú',
  },
  lang: {
    nhom: 'nguoi',
    ten: 'Người của làng',
    moc: [2, 12, 40],
    loi: (n) => `Xong ${n} đơn lớn của làng`,
    dem: (s) => D(s, 'lang'),
    hinh: 'x-hopthu',
    danh: 'Người của làng',
  },
  than: {
    nhom: 'nguoi',
    ten: 'Đôi tai biết lắng nghe',
    moc: [3, 15, 30],
    loi: (n) => `Nghe ${n} chuyện riêng của người trong nhà`,
    dem: daNgheThan,
    hinh: 'molly',
    danh: 'Người giữ bí mật',
  },
  ban: {
    nhom: 'nguoi',
    ten: 'Hàng xóm tốt',
    moc: [1, 20, 120],
    loi: (n) => `Giúp trại bạn bè ${n} lần`,
    dem: (s) => nguyen(s.ban?.n),
    hinh: 'x-lofloo',
    danh: 'Hàng xóm vàng',
  },
  nhom: {
    nhom: 'nguoi',
    ten: 'Chung tay với làng',
    moc: [1, 8, 30],
    loi: (n) => `Xong ${n} đơn cùng nhóm giúp làng`,
    dem: (s) => nguyen(s.nhom?.n),
    hinh: 'x-chuongcu',
    danh: 'Trưởng nhóm làng',
  },
  lun: {
    nhom: 'nguoi',
    ten: 'Ném thần lùn',
    moc: [30, 500, 3000],
    loi: (n) => `Tiễn ${n} thần lùn qua hàng rào`,
    dem: (s) => D(s, 'lun'),
    hinh: 'x-tuonglun',
    danh: 'Kiện tướng ném lùn',
  },
  cap: {
    nhom: 'nha',
    ten: 'Trại mỗi ngày một lớn',
    moc: [10, 30, 60],
    loi: (n) => `Đưa trại lên cấp ${n}`,
    dem: capTrai,
    hinh: 'arthur',
    danh: 'Đại điền chủ',
  },
  bay: {
    nhom: 'nha',
    ten: 'Bàn tay bày sân',
    moc: [15, 120, 500],
    loi: (n) => `Bày ${n} món ra sân`,
    dem: (s) => D(s, 'bay'),
    hinh: 'hoa',
    danh: 'Kiến trúc sư sân vườn',
  },
  bo: {
    nhom: 'nha',
    ten: 'Bộ nào ra bộ nấy',
    moc: [1, 5, Object.keys(BO_DO).length],
    loi: (n) => `Bày đủ ${n} bộ đồ`,
    dem: (s) => s.bo?.length ?? 0,
    hinh: 'x-banan',
    danh: 'Mắt thẩm mỹ',
  },
  mau: {
    nhom: 'nha',
    ten: 'Hang Sóc thay áo',
    moc: [2, 12, 28],
    loi: (n) => `Nhuộm được ${n} màu sơn`,
    dem: (s) => demNhuom(s)[0],
    hinh: 'x-odenmau',
    danh: 'Thợ sơn cầu vồng',
  },
  lon: {
    nhom: 'nha',
    ten: 'Bốn công trình lớn',
    moc: [1, 2, Object.keys(LON).length],
    loi: (n) => `Xây xong ${n} món lớn`,
    dem: (s) => Object.keys(LON).filter((k) => bacLon(s, k) === 3).length,
    hinh: 'coixay',
    danh: 'Thợ cả Hang Sóc',
  },
  dat: {
    nhom: 'nha',
    ten: 'Đất rộng chim đậu',
    moc: [1, 2, 4],
    loi: (n) => `Mở ${n} khu đất mới`,
    dem: (s) => s.khu?.length ?? 0,
    hinh: 'dautay',
    danh: 'Người mở đất',
  },
  truyen: {
    nhom: 'xa',
    ten: 'Người trong nhà',
    moc: [6, 13, STORY.length],
    loi: (n) => `Xong ${n} việc trong truyện Hang Sóc`,
    dem: (s) => nguyen(s.story),
    hinh: 'ron',
    danh: 'Một Weasley danh dự',
  },
  pho: {
    nhom: 'xa',
    ten: 'Phố làng dưới tuyết',
    moc: [5, 20, CHANG5.length],
    loi: (n) => `Qua ${n} chặng truyện ở làng Hogsmeade`,
    dem: buoc5,
    hinh: 'x-denbuucuc',
    danh: 'Cư dân Hogsmeade',
  },
  anh: {
    nhom: 'xa',
    ten: 'Thợ ảnh của trại',
    moc: [10, 30, SO_ANH],
    loi: (n) => `Dán ${n} khoảnh khắc vào album`,
    dem: soAnh,
    hinh: 'x-mayanh',
    danh: 'Thợ ảnh của trại',
  },
  suoi: {
    nhom: 'xa',
    ten: 'Quà của suối và rừng',
    moc: [4, 12, 24],
    loi: (n) => `Tìm được ${n} món của suối và bài của nấm`,
    dem: (s) => (s.phusa?.co?.length ?? 0) + nguyen(s.nam?.bai),
    hinh: 'x-beca',
    danh: 'Người của suối',
  },
  nay: {
    nhom: 'xa',
    ten: 'Ba việc mỗi ngày',
    moc: [5, 40, 200],
    loi: (n) => `Xong ba việc nhỏ trong ${n} ngày`,
    dem: (s) => D(s, 'homnay'),
    hinh: 'percy',
    danh: 'Người của nề nếp',
  },
  hoi: {
    nhom: 'xa',
    ten: 'Hội nào cũng có mặt',
    moc: [3, 14, 30],
    loi: (n) => `Làm xong ${n} việc ở Tết và các mùa lễ`,
    dem: (s) => D(s, 'tet') + viecLe(s),
    hinh: 'x-caythong',
    danh: 'Linh hồn lễ hội',
  },
  dutro: {
    nhom: 'tro',
    ten: 'Đủ mặt mười một trò',
    moc: [3, 7, DS.length],
    loi: (n) => `Mở ${n} trò`,
    dem: (s) => dangMo(s).length,
    hinh: 'x-cupvang',
    danh: 'Khách quen mọi trò',
  },
  man: {
    nhom: 'tro',
    ten: 'Qua màn như đi chợ',
    moc: [50, 500, DS.length * MAN],
    loi: (n) => `Qua ${n} màn ở mọi trò gộp lại`,
    dem: (s) => DS.reduce((n, id) => n + xongCua(s, id), 0),
    hinh: 'ginny',
    danh: 'Huyền thoại Đại Sảnh',
  },
  sao: {
    nhom: 'tro',
    ten: 'Hũ sao đầy',
    moc: [100, 1000, 4000],
    loi: (n) => `Gom ${n} sao`,
    dem: tongSao,
    hinh: 'x-phaohoa',
    danh: 'Người hái sao',
  },
  ct: {
    nhom: 'tro',
    ten: 'Lên chặng Cao Thủ',
    moc: [3, 30, 150],
    loi: (n) => `Qua ${n} màn Cao Thủ`,
    dem: (s) => DS.reduce((n, id) => n + nguyen(s.tro?.rec?.[id]?.ct), 0),
    hinh: 'harry',
    danh: 'Cao Thủ',
  },
  ...Object.fromEntries(
    DS.map((id) => [
      `t-${id}`,
      {
        nhom: 'tro',
        ten: TRO[id].ten,
        moc: [30, 90, MAN],
        loi: (n) => `Qua màn ${n} của ${TRO[id].ten}`,
        dem: (s) => xongCua(s, id),
        hinh: `x-${TRO[id].ky[0]}`,
        danh: DANH_TRO[id],
      },
    ]),
  ),
  thi: {
    nhom: 'cup',
    ten: 'Sĩ tử của Nhà',
    moc: [1, 8, 30],
    loi: (n) => `Ghi tên thi Cúp Nhà ${n} tuần`,
    dem: (s) => D(s, 'thi'),
    hinh: 'cup',
    danh: 'Sĩ tử kỳ cựu',
  },
  cao: {
    nhom: 'cup',
    ten: 'Công thần',
    moc: [200, 600, TRAN],
    loi: (n) => `Góp ${n} điểm Cúp Nhà trong một tuần`,
    dem: (s) => nguyen(s.tt?.cao),
    hinh: 'x-cupvang',
    danh: 'Công thần của Nhà',
  },
  vu: {
    nhom: 'cup',
    ten: 'Vụ mùa bội thu',
    moc: [10, 80, 300],
    loi: (n) => `Đạt ${n} mốc vụ mùa`,
    dem: (s) => nguyen(s.vu?.moc),
    hinh: 'x-thapbi',
    danh: 'Vụ mùa vàng',
  },
};
export const DS_TT = Object.keys(TT);

const bay = (s, k) => s.do.filter((o) => o.k === k).length,
  gioVn = (ms) => new Date(ms + 7 * 3_600_000).getUTCHours();
/** Thành tựu bí mật: gặp một lần là có, ghi vào s.tt.bm. goi: gợi ý khi chưa gặp. du(trại, giờ thật). */
export const BM = {
  trangtay: {
    ten: 'Trắng tay',
    goi: 'Gringotts bảo chưa thấy cái túi nào sạch đến thế.',
    xong: 'Trong túi không còn một Sickle',
    du: (s) => s.story >= 6 && s.xu === 0,
    hinh: 'ron',
    danh: 'Trắng tay mà vui',
  },
  bay7: {
    ten: 'Con số may mắn',
    goi: 'Cô giáo Số Học rất thích khi túi tiền toàn số bảy.',
    xong: 'Túi có đúng 777, 7.777 hoặc 77.777 Sickle',
    du: (s) => [777, 7777, 77777].includes(s.xu),
    hinh: 'x-dongho',
    danh: 'Kẻ may mắn',
  },
  kho: {
    ten: 'Hầm vàng dưới gối',
    goi: 'Yêu tinh ngân hàng bắt đầu chào cháu bằng cả họ tên.',
    xong: 'Để dành tới 100.000 Sickle',
    du: (s) => s.xu >= 100_000,
    hinh: 'x-phuonghoang',
    danh: 'Khách quý Gringotts',
  },
  motmau: {
    ten: 'Một màu cả cánh đồng',
    goi: 'Nhìn từ trên chổi xuống, ruộng như một tấm thảm trơn.',
    xong: 'Tám luống trở lên cùng trồng một giống',
    du: (s) => s.plots.length >= 8 && !!s.plots[0].crop && s.plots.every((p) => p.crop === s.plots[0].crop),
    hinh: 'nhay',
    danh: 'Người dệt đồng',
  },
  gadau: {
    ten: 'Dậy trước gà Dậu',
    goi: 'Gà Dậu tức lắm, sáng nay có người dậy sớm hơn nó.',
    xong: 'Ra trại lúc năm giờ sáng',
    du: (s, ms) => s.story >= 6 && !!s.that && gioVn(ms) === 5,
    hinh: 'trung',
    danh: 'Dậy trước gà',
  },
  rungden: {
    ten: 'Đường về sáng rực',
    goi: 'Bác Molly tắt đèn bếp, vì ngoài sân đã đủ sáng.',
    xong: 'Bày 25 cây đèn bão trong sân',
    du: (s) => bay(s, 'den') >= 25,
    hinh: 'den',
    danh: 'Người thắp đèn',
  },
  bunhin: {
    ten: 'Họp mặt bù nhìn',
    goi: 'Lũ quạ đếm tới năm rồi bay thẳng sang làng bên.',
    xong: 'Bày năm con bù nhìn trong sân',
    du: (s) => bay(s, 'bunhin') >= 5,
    hinh: 'bunhin',
    danh: 'Ác mộng của lũ quạ',
  },
};
export const DS_BM = Object.keys(BM),
  /** Tất cả có bấy nhiêu huy chương. */
  TONG_HUY = DS_TT.length * 3 + DS_BM.length;

/** Mốc quà: [số huy chương đã nhận, quà]. co: món vào khay Xây. mau: màu sơn u<n> trong ao.js. khung: viền huy hiệu. */
export const MOC_TT = [
  [5, { co: { hoa: 4 } }],
  [12, { mau: 1 }],
  [20, { khung: 1 }],
  [32, { co: { den: 4 } }],
  [45, { mau: 2 }],
  [60, { khung: 2 }],
  [76, { co: { ghe: 4, bon: 4 } }],
  [94, { mau: 3 }],
  [112, { khung: 3 }],
  [125, { co: { bi: 6, raotrang: 12 } }],
  [138, { mau: 4 }],
  [150, { mau: 5 }],
];

/* ---- đọc ---- */
const soTt = (s) => (s.tt ??= { nhan: {}, moc: 0, deo: '', bm: [], cao: 0 });
/** Bậc đã đạt của một thành tựu: 0 tới 3. */
export const bacTt = (s, id) => {
  const n = TT[id].dem(s);
  return TT[id].moc.filter((m) => n >= m).length;
};
export const nhanTt = (s, id) => nguyen(s.tt?.nhan?.[id]);
/** Một thành tựu lúc này: { n: đã làm, bac: bậc đạt, nhan: bậc đã nhận, can: số phải tới, k: phần đã đi 0 tới 1 }. */
export function xemTt(s, id) {
  const { moc, dem: d } = TT[id],
    n = d(s),
    bac = moc.filter((m) => n >= m).length,
    can = moc[Math.min(2, bac)];
  return { n: Math.min(n, can), bac, nhan: nhanTt(s, id), can, k: Math.min(1, n / can) };
}
/** Số huy chương đã nhận. Bí mật tính ngay lúc gặp, không phải nhận. */
export const soHuy = (s) =>
  Object.values(s.tt?.nhan ?? {}).reduce((n, b) => n + nguyen(b), 0) + (s.tt?.bm?.length ?? 0);
/** Các thành tựu đang có bậc chưa nhận. */
export const choTt = (s) => DS_TT.filter((id) => bacTt(s, id) > nhanTt(s, id));
/** Mốc quà kế tiếp: { i, can, qua, du }, null khi đã nhận hết. */
export const mocTt = (s) => {
  const i = nguyen(s.tt?.moc),
    m = MOC_TT[i];
  return m ? { i, can: m[0], qua: m[1], du: soHuy(s) >= m[0] } : null;
};
export const coNhanTt = (s) => choTt(s).length > 0 || !!mocTt(s)?.du;
/** Mấy thành tựu sắp lên bậc nhất, để bảng gợi ý làm tiếp. Việc chưa bắt đầu thì không kể. */
export const sapDat = (s, n = 3) =>
  DS_TT.map((id) => [id, xemTt(s, id)])
    .filter(([, x]) => x.bac < 3 && x.bac === x.nhan && x.k >= 0.4)
    .sort((a, b) => b[1].k - a[1].k)
    .slice(0, n)
    .map(([id]) => id);

/* ---- làm ---- */
/** Mở tủ huy chương lần đầu. */
export const moTt = (s) => !s.tt && !!soTt(s);
/**
 * Nhìn qua trại một lượt: ghi bí mật vừa gặp và điểm Cúp cao nhất tuần. Trả về các mã bí mật vừa thêm. Chưa mở tủ thì
 * không ghi gì.
 */
export function nhinTt(s, ms) {
  const t = s.tt;
  if (!t) return [];
  const g = gopSo(s).tong;
  if (g > nguyen(t.cao)) t.cao = g;
  const moi = DS_BM.filter((id) => !t.bm.includes(id) && BM[id].du(s, ms));
  t.bm.push(...moi);
  return moi;
}
/** Nhận mọi bậc đã đạt của một thành tựu. Trả về số huy chương vừa nhận. */
export function nhanBac(s, id) {
  if (!TT[id]) return 0;
  const b = bacTt(s, id),
    n = b - nhanTt(s, id);
  if (n <= 0) return 0;
  soTt(s).nhan[id] = b;
  return n;
}
export const nhanHet = (s) => choTt(s).reduce((n, id) => n + nhanBac(s, id), 0);
/** Nhận quà mốc kế tiếp. Trả về phần quà, null khi chưa đủ huy chương. */
export function nhanMocTt(s) {
  const m = mocTt(s);
  if (!m?.du) return null;
  soTt(s).moc = m.i + 1;
  for (const [k, n] of Object.entries(m.qua.co ?? {})) {
    s.co ??= {};
    s.co[k] = stock(s, k) + n;
  }
  return m.qua;
}
const TEN_KHUNG = ['', 'đồng', 'bạc', 'vàng'];
export const tenMocTt = (q, mau) =>
  q.co
    ? Object.entries(q.co)
        .map(([k, n]) => `${n} ${tenNho(k)}`)
        .join(' và ')
    : q.mau
      ? `Màu sơn ${mau}`
      : `Khung ${TEN_KHUNG[q.khung]} quanh huy hiệu trại`;

/* ---- danh hiệu, khung, màu ---- */
/** Mã danh hiệu đã có: thành tựu đã nhận Vàng, và bí mật đã gặp. */
export const coDanh = (s, id) =>
  Object.hasOwn(TT, id) ? nhanTt(s, id) >= 3 : Object.hasOwn(BM, id) && !!s.tt?.bm?.includes(id);
export const dsDanh = (s) => [...DS_TT, ...DS_BM].filter((id) => coDanh(s, id));
export const tenDanh = (id) => (Object.hasOwn(TT, id) ? TT[id] : Object.hasOwn(BM, id) ? BM[id] : null)?.danh ?? '';
/** Danh hiệu đang đeo, chuỗi rỗng khi không đeo. */
export const danhHieu = (s) => (s?.tt?.deo && coDanh(s, s.tt.deo) ? tenDanh(s.tt.deo) : '');
export function deoDanh(s, id) {
  if (id && !coDanh(s, id)) return false;
  soTt(s).deo = id || '';
  return true;
}
const daMoc = (s, f) => MOC_TT.slice(0, nguyen(s?.tt?.moc)).filter(([, q]) => f(q));
export const khungTt = (s) => Math.max(0, ...daMoc(s, (q) => q.khung).map(([, q]) => q.khung));
/** Số món k đã được tặng từ các mốc, để máy chủ không coi là món lạ. */
export const tangTt = (s, k) => daMoc(s, (q) => q.co).reduce((n, [, q]) => n + (q.co[k] ?? 0), 0);

/* ---- máy chủ soi ---- */
export function khuonTt(s) {
  const t = s.tt;
  if (t === undefined) return [];
  const n = (v, max) => Number.isInteger(v) && v >= 0 && v <= max;
  if (
    !t ||
    typeof t !== 'object' ||
    !t.nhan ||
    typeof t.nhan !== 'object' ||
    !Array.isArray(t.bm) ||
    !n(t.moc, MOC_TT.length) ||
    !n(t.cao, TRAN) ||
    typeof t.deo !== 'string'
  )
    return ['thanh-tuu'];
  return Object.entries(t.nhan).some(([id, b]) => !Object.hasOwn(TT, id) || !n(b, 3) || b > bacTt(s, id)) ||
    t.bm.some((id, i) => !Object.hasOwn(BM, id) || t.bm.indexOf(id) !== i) ||
    (t.moc && soHuy(s) < MOC_TT[t.moc - 1][0]) ||
    (t.deo && !coDanh(s, t.deo))
    ? ['thanh-tuu']
    : [];
}
/** Huy chương, mốc và bí mật chỉ thêm chứ không bớt; điểm tuần cao nhất phải có trong sổ Cúp. */
export function kiemTt(truoc, sau) {
  const a = truoc.tt,
    b = sau.tt;
  if (!b) return a ? ['thanh-tuu'] : [];
  const cung = truoc.cup?.khoa === sau.cup?.khoa,
    cao = Math.max(nguyen(a?.cao), cung ? gopSo(sau).tong : TRAN);
  return Object.entries(a?.nhan ?? {}).some(([id, n]) => nguyen(b.nhan[id]) < n) ||
    b.moc < nguyen(a?.moc) ||
    (a?.bm ?? []).some((id) => !b.bm.includes(id)) ||
    b.cao < nguyen(a?.cao) ||
    b.cao > cao
    ? ['thanh-tuu']
    : [];
}
/** Câu của một thành tựu, số có dấu chấm ngăn hàng nghìn. */
export const loiTt = (id, bac) => TT[id].loi(so(TT[id].moc[Math.min(2, bac)]));
