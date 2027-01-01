// Mùa, trời, giống cây, nông sản, công thức

export const DAY = 60;
export const SEASON_DAYS = 4;

export const SEASONS = [
  {
    id: 'xuan',
    vi: 'Xuân',
    love: 'dau',
    phep: 'ken',
    khu: 'dautay',
    note: 'Mưa nhiều. Đậu lên nhanh nhất.',
    sky: { nang: 5, mua: 5 },
  },
  {
    id: 'ha',
    vi: 'Hạ',
    love: 'lua',
    phep: 'man',
    note: 'Nắng to, đất mau khô. Lúa mì trĩu bông.',
    sky: { nang: 7, mua: 3 },
  },
  { id: 'thu', vi: 'Thu', love: 'bi', note: 'Bí lớn nhanh. Coi chừng sương giá.', sky: { nang: 5, mua: 2, suong: 3 } },
  {
    id: 'dong',
    vi: 'Đông',
    love: null,
    phep: 'nhay',
    khu: 'sam',
    note: 'Tuyết phủ trắng đồi. Cây nào cũng lớn chậm.',
    sky: { nang: 5, tuyet: 5 },
  },
];

export const WEATHER = {
  nang: { vi: 'nắng' },
  mua: { vi: 'mưa' },
  suong: { vi: 'sương giá' },
  tuyet: { vi: 'tuyết' },
};

/** soil: đất được thêm hay mất bao nhiêu màu sau vụ. */
export const CROPS = {
  lua: { vi: 'Lúa mì', soil: -1, unit: 'bó lúa mì' },
  dau: { vi: 'Đậu', soil: 1, unit: 'rổ đậu' },
  bi: { vi: 'Bí đỏ', soil: -2, unit: 'quả bí' },
  /* cây phép của chương ba: mỗi cây gặt một kiểu */
  man: { vi: 'Mận bay', soil: -2, unit: 'chùm mận bay' },
  ken: { vi: 'Hoa kèn', soil: -1, unit: 'bó hoa kèn' },
  nhay: { vi: 'Củ nhảy', soil: 1, unit: 'củ nhảy' },
  /* giống của các khu mở thêm. luot: hái xong mọc lại, tổng số lượt hái của một lần gieo. dem: nhổ lúc trời tối được
     thêm 1 */
  dautay: { vi: 'Dâu tây', soil: -1, unit: 'rổ dâu tây', luot: 3 },
  sam: { vi: 'Nhân sâm', soil: -2, unit: 'củ nhân sâm', dem: true },
};
/** Món nào mở từ việc thứ mấy của cốt truyện; món không ghi ở đây có từ đầu. */
export const MO = { trung: 13, man: 14, tao: 15, banhtao: 15, ken: 16, keo: 17, nuoc: 17, nhay: 18, sup: 18 };
/** Món chỉ có khi đã mở khu đất của nó. */
export const MO_KHU = { dautay: 'ao', len: 'doi', aolen: 'doi', sam: 'rung' };
export const coKhu = (s, k) => !!s.khu?.includes(k);
export const coMon = (s, k) => s.story >= (MO[k] ?? 0) && (!MO_KHU[k] || coKhu(s, MO_KHU[k]));
/** Cây hợp mùa: mỗi mùa có một cây thường và một cây phép. */
export const hopMua = (season, crop) => season.love === crop || season.phep === crop || season.khu === crop;

export const GOODS = {
  lua: 'lúa mì',
  dau: 'đậu',
  bi: 'bí đỏ',
  sua: 'sữa',
  banh: 'bánh mì',
  banhbi: 'bánh bí',
  phan: 'phân bò',
  man: 'mận bay',
  ken: 'hoa kèn',
  nhay: 'củ nhảy',
  trung: 'trứng',
  tao: 'táo',
  banhtao: 'bánh táo',
  keo: 'kẹo kèn',
  nuoc: 'nước mận bay',
  sup: 'súp củ nhảy',
  dautay: 'dâu tây',
  sam: 'nhân sâm',
  len: 'cuộn len',
  aolen: 'áo len',
};

export const RECIPES = {
  banh: { vi: 'Bánh mì', need: { lua: 2 } },
  banhbi: { vi: 'Bánh bí', need: { bi: 1, lua: 1, sua: 1 } },
  banhtao: { vi: 'Bánh táo', need: { tao: 2, lua: 1, trung: 1 } },
  /* đan bằng que tự động của bác Molly */
  aolen: { vi: 'Áo len', need: { len: 3 }, o: 'que' },
  /* nấu trong vạc của Hermione */
  keo: { vi: 'Kẹo kèn', need: { ken: 2, sua: 1 }, o: 'vac' },
  nuoc: { vi: 'Nước mận bay', need: { man: 2, tao: 1 }, o: 'vac' },
  sup: { vi: 'Súp củ nhảy', need: { nhay: 2, dau: 1 }, o: 'vac' },
};
/** Tay nghề từng món: làm đủ chừng này mẻ thì lên một bậc, mỗi bậc món đó xong nhanh hơn 12%. */
export const TAY = [5, 20, 60];
export const tayNghe = (s, k) => TAY.filter((n) => (s.dem?.[k] ?? 0) >= n).length;
