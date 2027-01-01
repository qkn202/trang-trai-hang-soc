// Lai giống: hai giống khác nhau trồng ở hai luống sát nhau, chăm tưới tốt thì mỗi lần gặt được một chút phấn. Đủ phấn
// thì lần gieo sau ra giống lạ.
// Mười sáu giống, mỗi cây hai giống. Chỉ khác màu và để sưu tầm: năng suất, giá bán giữ nguyên, không sinh Sickle.
import { CROPS, GAN, ITEMS, MO, center, coMon, soMon } from './rules.js';

/**
 * id: [cây mang giống, cây hàng xóm, tên, màu, số lần gặt cần, lời giáo sư Sprout]. Hàm để rules.js gọi được ngay khi
 * hai tệp nạp vòng nhau.
 */
export function dsGiong() {
  return {
    'lua-tim': [
      'lua',
      'dau',
      'Lúa mì tím',
      '#a86ad0',
      3,
      'Bột của nó làm bánh mì màu hoa cà. Ron tưởng bánh hỏng, ăn thử rồi xin thêm.',
    ],
    'bi-trang': ['bi', 'lua', 'Bí trắng sương', '#f6efdd', 3, 'Để ngoài sân đêm trăng, trông như có ma ngồi.'],
    'dau-lam': [
      'dau',
      'bi',
      'Đậu ngọc lam',
      '#35b9c4',
      3,
      'Nấu chín vẫn xanh. Món ruột của Percy, vì trông rất nghiêm chỉnh.',
    ],
    'bi-xanh': ['bi', 'dau', 'Bí xanh Slytherin', '#3f9a58', 4, 'Bác Hagrid thề là nó lườm bác.'],
    'lua-bac': ['lua', 'man', 'Lúa mì bạc', '#dfe7ee', 4, 'Gió thổi qua nghe leng keng rất khẽ.'],
    'man-trang': ['man', 'dau', 'Mận trăng', '#8fb6ff', 4, 'Chỉ bay lên khi có trăng, ban ngày thì lửng lơ ngang gối.'],
    'ken-vang': ['ken', 'lua', 'Kèn vàng', '#ffc93a', 4, 'Thổi một tiếng là gà mái xếp hàng.'],
    'dau-hong': ['dau', 'ken', 'Đậu hồng', '#ff8fb8', 4, 'Ginny giấu một nắm trong túi áo, bảo là để làm giống.'],
    'ken-dem': ['ken', 'man', 'Kèn đêm', '#4b4fb8', 5, 'Nở lúc nửa đêm và chỉ hát bè trầm.'],
    'nhay-hong': ['nhay', 'dau', 'Củ nhảy hồng', '#ff7f9e', 5, 'Nhảy cao hơn anh em nó đúng một gang tay.'],
    'nhay-bacha': ['nhay', 'ken', 'Củ nhảy bạc hà', '#79dcb2', 5, 'Ai cầm lâu cũng hắt hơi ra mùi kẹo.'],
    'man-do': ['man', 'nhay', 'Mận son', '#e0404f', 5, 'Fred và George đã xin cả cây để “nghiên cứu”.'],
    'dautay-trang': ['dautay', 'lua', 'Dâu tuyết', '#fff3ee', 5, 'Chín rồi vẫn trắng, chim không biết nên không mổ.'],
    'dautay-vang': ['dautay', 'man', 'Dâu nắng', '#ffc23c', 5, 'Ngọt hơn khi hái buổi sáng. Luna bảo vì nó vừa tỉnh.'],
    'sam-tuyet': [
      'sam',
      'bi',
      'Nhân sâm tuyết',
      '#eef4ff',
      6,
      'Tiếng khóc nhỏ như gió lùa khe cửa. Vẫn nên đeo bịt tai.',
    ],
    'sam-do': ['sam', 'nhay', 'Nhân sâm đỏ', '#d8583a', 6, 'Đỏ mặt vì giận. Hát ru cho nó thì đỡ.'],
  };
}
export const GIONG = dsGiong();
export const CAU_DO = {
  'lua-tim': 'Hàng xóm của lúa leo cọc và mọc thành chùm. Cứ để hai đứa kề vai, lúa sẽ đỏ mặt thành tím.',
  'bi-trang': 'Bí mà ngủ cạnh thứ làm ra bánh mì, sáng dậy da trắng như bột.',
  'dau-lam': 'Thứ tròn nhất vườn nằm kế bên, đậu sẽ xanh lên vì ghen.',
  'bi-xanh': 'Cho bí đứng cạnh một bụi dây leo. Nó sẽ học thói leo trèo và đổi màu áo của Nhà rắn.',
  'lua-bac': 'Cạnh loại quả biết bay, lúa bắt chước ánh trăng.',
  'man-trang': 'Mận muốn bay cao phải có dây mà níu. Dây nào có quả xanh dài thì tốt.',
  'ken-vang': 'Đặt kèn cạnh cánh đồng vàng nhất. Nghe lâu, kèn cũng vàng theo.',
  'dau-hong': 'Đậu nghe nhạc nhiều thì hồng má.',
  'ken-dem': 'Kèn thổi cho quả bay nghe suốt đêm, nên mới có màu đêm.',
  'nhay-hong': 'Thứ hay nhảy cần chỗ vịn. Tìm cho nó một dây leo.',
  'nhay-bacha': 'Nhảy phải có nhạc. Nhạc hơi the the thì ra mùi bạc hà.',
  'man-do': 'Quả bay gặp củ nhảy, ngượng quá hóa đỏ.',
  'dautay-trang': 'Dâu nằm cạnh lúa, tưởng mình là hạt gạo.',
  'dautay-vang': 'Dâu ngước nhìn thứ quả treo lơ lửng trên trời, thấy cả nắng.',
  'sam-tuyet': 'Đứa hay khóc sẽ nín nếu có bạn tròn trịa nằm bên.',
  'sam-do': 'Đứa hay khóc mà ở cạnh đứa hay nhảy thì chỉ có tức đỏ mặt.',
};
/** Gặt đủ bấy nhiêu giỏ giống lạ thì bác Molly nấu được một nồi sơn màu đó (xem NHUOM trong ao.js). */
export const GIO_NHUOM = 3;
export const soNhuom = (s, id) => so(s.lai?.nhuom?.[id]);
export const SO_GIONG = Object.keys(GIONG).length,
  KE = 3.35; // hai luống cách nhau không quá chừng này, tâm tới tâm, thì coi là sát nhau
/** Đủ số giống thì được quà. Không quà nào là Sickle. */
export const MOC_GIONG = [
  [2, { mon: 'hoa', n: 3 }],
  [4, { mon: 'kehat' }],
  [8, { mon: 'boncham' }],
  [12, { mon: 'bunhinhoa' }],
  [16, { mon: 'xichdu' }],
];
export const coLai = (s) => s.story >= MO.man;
const so = (v) => (Number.isInteger(v) && v > 0 ? v : 0),
  cua = (s) => (s.lai ??= { phan: {}, co: [], chon: {}, moc: 0 });
export const daCo = (s, id) => !!s.lai?.co?.includes(id);
/** Các giống có thể lai từ một luống, xét những luống sát bên đang có cây khác giống đã lớn quá nửa. */
export function ghep(s, p) {
  if (!p?.crop || !coLai(s)) return [];
  const [x, z] = center(ITEMS.luong, p),
    ben = new Set(
      s.plots
        .filter(
          (q) =>
            q !== p &&
            q.crop &&
            q.crop !== p.crop &&
            q.g >= 0.5 &&
            ((c) => Math.hypot(c[0] - x, c[1] - z) <= KE)(center(ITEMS.luong, q)),
        )
        .map((q) => q.crop),
    );
  return Object.keys(GIONG).filter((id) => {
    const [c, ban] = GIONG[id];
    return c === p.crop && ben.has(ban) && !daCo(s, id);
  });
}
/** Luống này có được tưới đều không: ít nhất bốn phần năm thời gian lớn có đất ẩm. */
const tuoiDeu = (p) => (p.nuoc ?? 0) / Math.max(0.05, p.g) >= 0.8;
/**
 * Gọi ngay trước khi gặt luống i. Trả về { id, n, can, du } nếu được phấn, { id, kho: true } nếu thiếu nước, hoặc null.
 */
export function thuPhan(s, i) {
  const p = s.plots[i];
  if (!p?.crop || p.g < 1) return null;
  if (p.giong && GIONG[p.giong] && !daCo(s, p.giong)) return null;
  /* giống lạ đã có thì gieo tiếp vẫn lai được giống khác; chỉ luống đang nảy giống mới là chưa */
  const l = cua(s),
    L = ghep(s, p).filter((id) => so(l.phan[id]) < GIONG[id][4]);
  if (!L.length) return null;
  const id = L.sort((a, b) => so(l.phan[b]) / GIONG[b][4] - so(l.phan[a]) / GIONG[a][4])[0],
    can = GIONG[id][4];
  if (!tuoiDeu(p)) return { id, kho: true, n: so(l.phan[id]), can };
  l.phan[id] = so(l.phan[id]) + 1;
  return { id, n: l.phan[id], can, du: l.phan[id] >= can };
}
/**
 * Gọi ngay sau khi gieo luống i: hạt lạ đang chờ thì nảy ở đây, không thì theo giống người chơi đã chọn. Trả về mã
 * giống.
 */
export function gieoGiong(s, i) {
  const p = s.plots[i];
  delete p.giong;
  if (!p.crop || !s.lai) return null;
  const l = cua(s),
    cho = Object.keys(GIONG).find(
      (id) =>
        GIONG[id][0] === p.crop &&
        !daCo(s, id) &&
        so(l.phan[id]) >= GIONG[id][4] &&
        !s.plots.some((q) => q !== p && q.giong === id),
    );
  const id = cho ?? (daCo(s, l.chon[p.crop]) ? l.chon[p.crop] : null);
  if (id) p.giong = id;
  return cho ?? null;
}
/**
 * Gọi ngay sau khi gặt; giong là mã giống của luống trước khi gặt. Trả về { id, qua: [[mốc, quà]] } khi vừa có thêm
 * giống mới.
 */
export function ghiGiong(s, i, giong) {
  const p = s.plots[i];
  if (!p.crop) delete p.giong;
  if (!GIONG[giong]) return null;
  const l = cua(s);
  if (daCo(s, giong)) {
    l.nhuom ??= {};
    const n = so(l.nhuom[giong]);
    if (n >= GIO_NHUOM) return null;
    l.nhuom[giong] = n + 1;
    return { id: giong, nhuom: n + 1, can: GIO_NHUOM };
  } /* gặt giống đã có: để dành hạt nấu màu sơn */
  if (so(l.phan[giong]) < GIONG[giong][4]) return null;
  l.co.push(giong);
  delete l.phan[giong];
  l.chon[GIONG[giong][0]] = giong;
  const qua = [];
  while (MOC_GIONG[l.moc] && l.co.length >= MOC_GIONG[l.moc][0]) {
    const m = MOC_GIONG[l.moc];
    l.moc += 1;
    if (m[1].mon) s.co[m[1].mon] = (s.co[m[1].mon] ?? 0) + (m[1].n ?? 1);
    for (const [k, n] of Object.entries(m[1].bag ?? {})) s.bag[k] = (s.bag[k] ?? 0) + n;
    qua.push(m);
  }
  return { id: giong, qua };
}
export function chonGiong(s, crop, id) {
  if (!CROPS[crop] || (id && (!daCo(s, id) || GIONG[id][0] !== crop))) return false;
  const l = cua(s);
  if (id) l.chon[crop] = id;
  else delete l.chon[crop];
  return true;
}
/** Lời chỉ cách có giống này. */
export const cachLai = (id) => {
  const [c, b, , , can] = GIONG[id];
  return `${CROPS[c].vi} trồng sát ${CROPS[b].vi.toLowerCase()}, tưới đều, gặt ${can} lần`;
};
export const moDuocGiong = (s, id) => coMon(s, GIONG[id][0]) && coMon(s, GIONG[id][1]);
/**
 * Giống đang lai gần xong nhất (đã mở đủ hai cây, chưa có, chưa đầy phấn; chưa giống nào có phấn thì lấy giống đầu tiên
 * mở được).
 */
export function giongGan(s) {
  if (!coLai(s) || (s.lai?.co?.length ?? 0) >= SO_GIONG) return null;
  const ph = s.lai?.phan ?? {};
  const L = Object.keys(GIONG).filter((id) => !daCo(s, id) && moDuocGiong(s, id) && so(ph[id]) < GIONG[id][4]);
  return L.sort((a, b) => so(ph[b]) / GIONG[b][4] - so(ph[a]) / GIONG[a][4])[0] ?? null;
}
/** Thêm 1 phấn cho một giống lạ hợp lệ, không bao giờ vượt số cần. */
export function tangPhan(s, id = giongGan(s)) {
  if (!id || !coLai(s) || !Object.hasOwn(GIONG, id) || daCo(s, id) || !moDuocGiong(s, id)) return null;
  const l = cua(s),
    can = GIONG[id][4];
  if (so(l.phan[id]) >= can) return null;
  l.phan[id] = Math.min(can, so(l.phan[id]) + 1);
  return { id, n: l.phan[id], can, du: l.phan[id] >= can };
}
/** Món k đã được tặng mấy cái nhờ các mốc giống lạ. */
export const tangGiong = (s, k) =>
  MOC_GIONG.slice(0, Math.min(s.lai?.moc ?? 0, MOC_GIONG.filter(([m]) => m <= (s.lai?.co?.length ?? 0)).length)).reduce(
    (n, [, q]) => n + (q.mon === k ? (q.n ?? 1) : 0),
    0,
  );
export const PHAN_CHAU = 3,
  CHAU_TOI_DA = 2;
export const soChau = (s, id) => (Object.hasOwn(GIONG, id) ? soMon(s, `chau_${id}`) : 0);
/** Ươm một giống lạ đã có vào chậu đất nung để bày ngoài sân: tốn 3 phân bò, mỗi giống tối đa 2 chậu. */
export function uomChau(s, id) {
  if (!Object.hasOwn(GIONG, id) || !daCo(s, id) || soChau(s, id) >= CHAU_TOI_DA || (s.bag?.phan ?? 0) < PHAN_CHAU)
    return false;
  s.bag.phan -= PHAN_CHAU;
  const k = `chau_${id}`;
  s.co[k] = (s.co[k] ?? 0) + 1;
  return true;
}
/** Máy chủ soi: mã lạ, trùng, phấn quá mức, giống tăng nhanh hơn số lần gặt. */
export function kiemLai(cu, s, gat, gatThat = gat) {
  const l = s.lai,
    loi = [];
  if (!l) {
    if (cu?.lai?.co?.length) loi.push('di-lui');
    return loi;
  }
  const L = Array.isArray(l.co) ? l.co : [],
    tong = (q) =>
      (q?.co ?? []).reduce((a, id) => a + (GIONG[id]?.[4] ?? 0), 0) +
      Object.values(q?.phan ?? {}).reduce((a, n) => a + so(n), 0);
  if (
    !Array.isArray(l.co) ||
    new Set(L).size !== L.length ||
    L.some((id) => !Object.hasOwn(GIONG, id)) ||
    Object.entries(l.phan ?? {}).some(
      ([id, n]) => !Object.hasOwn(GIONG, id) || !Number.isInteger(n) || n < 0 || n > GIONG[id][4],
    ) ||
    Object.entries(l.chon ?? {}).some(([c, id]) => !L.includes(id) || GIONG[id][0] !== c) ||
    (l.moc ?? 0) > MOC_GIONG.filter(([m]) => m <= L.length).length ||
    s.plots.some((p) => p.giong && !Object.hasOwn(GIONG, p.giong))
  )
    loi.push('lai-la');
  {
    const N = l.nhuom ?? {},
      C = cu?.lai?.nhuom ?? {},
      cong = (q) => Object.values(q).reduce((a, n) => a + so(n), 0);
    if (Object.entries(N).some(([id, n]) => !L.includes(id) || !Number.isInteger(n) || n < 0 || n > GIO_NHUOM))
      loi.push('lai-la');
    if (Object.keys(C).some((id) => so(N[id]) < so(C[id]))) loi.push('di-lui');
    if (cong(N) - cong(C) > Math.max(0, gatThat)) loi.push('lai');
  }
  if (L.length && !coLai(s)) loi.push('lai-la');
  if ((cu?.lai?.co ?? []).some((id) => !L.includes(id)) || (l.moc ?? 0) < (cu?.lai?.moc ?? 0)) loi.push('di-lui');
  if (tong(l) - tong(cu?.lai) > gat) loi.push('lai');
  return loi;
}
export { GAN };
