// Luật nối mười một trò với trại: ai giữ trò nào, khi nào mở, thắng thì được gì. Hàm thuần, không đụng màn hình.
import { CHUONG2, STORY } from './rules.js'; // chỉ đọc lúc đang chạy, vì rules.js cũng gọi sang đây

export const MAN = 150,
  CT_MAX = 99999,
  QUA_NGAY = 3,
  MOC = [3, 10, 25, 50, 100, 150];
export const CAO_THU = [
  'screw_jam',
  'hogwarts_conquest',
  'block_blast',
  'pvz',
  'sudoku',
  'blocks',
  'goods_sort',
  'minesweeper',
  'fish_shooter',
];
/**
 * Khóa là tên môn trên máy chủ Cúp Nhà, đừng đổi. ai: kim đồng hồ. cho: chỗ bấm trong trại. qua: quà giúp việc. ky: món
 * kỷ niệm ở màn 10. mo: điều kiện mở riêng, trò không có thì mở khi người giữ trò về nhà. cho_: lời báo khi chưa mở.
 */
export const TRO = {
  screw_jam: {
    ten: 'Gỡ Ấn',
    tep: 'go-an',
    ai: 'arthur',
    cho: 'xe',
    viec: 'Tháo giúp mấy món đồ Muggle',
    qua: ['lo', 'Mẻ bánh kế tiếp chín nửa sẵn'],
    sao: ['Không nhờ giúp', 'Khay luôn còn 2 lỗ trống'],
    ky: ['coden', 'Cột đèn Muggle'],
  },
  hogwarts_conquest: {
    ten: 'Chiếm Thành',
    tep: 'chiem-thanh',
    ai: 'ron',
    cho: 'ban',
    viec: 'Một ván cờ phù thủy với Ron',
    qua: ['den', 'Ron đốt lửa canh đêm: đêm sương giá kế tiếp không héo cây'],
    sao: ['Xong trước giờ hẹn', 'Không dùng phép'],
    ky: ['quanco', 'Quân mã đá'],
  },
  block_blast: {
    ten: 'Khảm Ngọc',
    tep: 'kham-ngoc',
    ai: 'ginny',
    cho: 'ruong',
    viec: 'Xếp lại hộp trang sức dì Muriel',
    qua: ['hat', 'Ginny nhặt giúp 2 rổ nông sản đúng mùa'],
    sao: ['Không hồi sinh', 'Có chuỗi liền nhau'],
    ky: ['tunho', 'Tủ trang sức'],
  },
  pvz: {
    ten: 'Vườn Thủ',
    tep: 'vuon-thu',
    ai: 'fred',
    cho: 'rao',
    viec: 'Đuổi thần lùn khỏi vườn rau',
    qua: ['vu', 'Hai vụ gặt kế tiếp được thêm 1'],
    sao: ['Còn đủ bù nhìn trên sân', 'Không mất cây nào'],
    ky: ['bunhin2', 'Bù nhìn đội nồi'],
  },
  spot_diff: {
    ten: 'Soi Tranh',
    tep: 'soi-tranh',
    ai: 'george',
    cho: 'kho',
    viec: 'George đã đổi trộm thứ gì?',
    qua: ['nhai', 'Kẹo Nhanh Chân: lần tới Cúc ăn xong nhanh gấp đôi'],
    sao: ['Không cần mách', 'Không chạm nhầm'],
    ky: ['kinhlup', 'Kính lúp khổng lồ'],
  },
  sudoku: {
    ten: 'Số Học',
    tep: 'so-hoc',
    ai: 'percy',
    cho: 'hop',
    viec: 'Đối sổ sách với Percy',
    qua: ['tuoi', 'Percy lập lịch tưới: mọi luống đủ nước'],
    sao: ['Không hỏi Percy', 'Đúng ngay lần soát đầu'],
    ky: ['dongho', 'Đồng hồ mặt trời'],
  },
  blocks: {
    ten: 'Sinh Vật',
    tep: 'sinh-vat',
    ai: 'charlie',
    cho: 'chuong',
    viec: 'Tìm đôi cho đàn sinh vật',
    qua: ['thu', 'Charlie chăm thú giúp: con nào đang ăn thì xong sớm hơn một phần tư'],
    sao: ['Không nhờ mách đôi', 'Nối liền tay'],
    ky: ['otrung', 'Ổ trứng rồng'],
  },
  magic_coloring: {
    ten: 'Kính Màu',
    tep: 'kinh-mau',
    ai: 'bill',
    cho: 'cua',
    viec: 'Ghép lại ô kính cổ',
    qua: ['lon', 'Kính gom nắng: cây đang trồng lớn thêm một phần mười'],
    sao: ['Không gắn nhầm', 'Gắn liền ×10'],
    ky: ['odenmau', 'Lồng đèn kính màu'],
  },
  goods_sort: {
    ten: 'Xếp Kệ',
    tep: 'xep-ke',
    ai: 'fleur',
    cho: 'bep',
    viec: 'Dọn tủ bếp cùng Fleur',
    qua: ['tim', 'Hộp bánh Fleur gói: lần Giao đẹp kế tiếp thêm 1 tim'],
    sao: ['Không nhờ Fleur', 'Còn dư lượt nhấc'],
    ky: ['kegiavi', 'Kệ gia vị'],
    /* Fleur không có kim trên đồng hồ: cùng điều kiện với coFleur ở chuongbon.js */
    mo: (s) => (s.cuoi?.b ?? 0) >= 1,
    cho_: 'Mở khi Fleur tới ở',
  },
  /* Harry và Luna là khách, không có kim: trò của hai bạn mở theo truyện. Dò Mìn sau bữa tối đủ chín người, Bắn Cá
     sau khi giao xong đơn mận bay của Luna. */
  minesweeper: {
    ten: 'Dò Mìn',
    tep: 'do-min',
    ai: 'harry',
    cho: 'hien',
    viec: 'Tìm bom phân Fred và George giấu',
    qua: ['hat', 'Harry nhặt giúp 2 rổ nông sản đúng mùa'],
    sao: ['Không nhờ Harry', 'Không trúng quả bom nào'],
    ky: ['bando', 'Bản Đồ Đạo Tặc'],
    mo: (s) => s.story >= CHUONG2,
    cho_: 'Mở sau bữa tối đủ chín người',
  },
  fish_shooter: {
    ten: 'Bắn Cá',
    tep: 'ban-ca',
    ai: 'luna',
    cho: 'suoi',
    viec: 'Đưa bạn nhỏ Hồ Đen về nhà',
    qua: ['tuoi', 'Luna gọi nước suối lên: mọi luống đủ nước'],
    sao: ['Tự tay gom ba con', 'Tự tay, dư 10 giây'],
    ky: ['beca', 'Bồn cá Plimpy'],
    mo: (s) => s.story > STORY.findIndex((o) => o.id === 'man'),
    cho_: 'Mở khi giao mận cho Luna',
  },
};
/**
 * Mọi trò. Trò nào cũng là một môn của Cúp Nhà; trò mới thì thêm vào cuối, vì thứ tự này dùng khi hai môn bằng điểm.
 */
export const DS = Object.keys(TRO);
const ngayCua = (s) => (s.that ? s.that.ngay : s.day),
  rong = () => ({ xong: 0, diem: 0, chuoi: 1 });
export function soTro(s) {
  s.tro ??= { rec: {}, ngay: 0, qua: 0, moi: false, ky: [] };
  s.giup ??= { lo: 0, den: 0, vu: 0, nhai: 0, tim: 0 };
  return s.tro;
}
/** Món kỷ niệm đã được tặng mà không thấy trong kho lẫn trên đất thì trả lại; trại cũ qua màn 10 rồi cũng có quà. */
export function buKy(s) {
  const t = soTro(s);
  for (const id of DS) {
    const [k] = TRO[id].ky;
    if ((t.rec[id]?.xong ?? 0) >= 10 && !t.ky.includes(k)) t.ky.push(k);
    if (t.ky.includes(k) && !s.co[k] && !s.do.some((o) => o.k === k)) s.co[k] = 1;
  }
  if (bacPhao(s) && !s.co.phaohoa && !s.do.some((o) => o.k === 'phaohoa')) s.co.phaohoa = 1;
}
/** Sao của từng màn, một chữ số một màn. Màn đã qua mà chưa ghi sao (trại cũ dọn sang) tính là một sao. */
export const chuoiSao = (r) => (r.sao ?? '').padEnd(r.xong, '1').slice(0, r.xong);
export const saoCua = (s, id) => {
  let n = 0;
  for (const c of chuoiSao(recCua(s, id))) n += +c;
  return n;
};
export const tongSao = (s) => DS.reduce((n, id) => n + saoCua(s, id), 0);
/** Tổng sao tới mốc thì hộp pháo hoa của Fred và George to thêm một bậc. Mốc đầu cho luôn cái hộp. */
export const MOCSAO = [25, 90, 240, 500, 1000, 2000];
export const bacPhao = (s) => {
  const n = tongSao(s);
  return MOCSAO.filter((m) => n >= m).length;
};
export const recCua = (s, id) => soTro(s).rec[id] ?? rong();
/** Người giữ trò đang ở nhà thì chơi được; trò đã qua màn ở game cũ thì luôn mở. */
const coCT = (id) => CAO_THU.includes(id),
  ctCua = (r) => r.ct ?? 0,
  manCT = (r, id) => ((id === undefined || coCT(id)) && r.xong >= MAN && ctCua(r) < CT_MAX ? MAN + ctCua(r) + 1 : -1);
/**
 * Ván dở của trò dài: { man, d, ms, thi }. d là chuỗi do trò tự gói, ở đây chỉ kiểm khuôn. thi: tuần của đề, khi là ván
 * dở của Đề thi tuần.
 */
export const doHop = (r, v, id) =>
  !!v &&
  Number.isInteger(v.man) &&
  ((v.man >= 1 && v.man <= Math.min(MAN, r.xong + 1) && (v.thi === undefined || /^\d{4}-W\d\d$/.test(v.thi))) ||
    (v.man === manCT(r, id) && v.thi === undefined)) &&
  typeof v.d === 'string' &&
  v.d.length <= 2400 &&
  /^[\w.,:-]*$/.test(v.d) &&
  Number.isFinite(v.ms) &&
  v.ms >= 0;
export function giuVan(s, id, v) {
  const r = (soTro(s).rec[id] ??= rong());
  if (!v?.d) {
    delete r.do;
    return true;
  }
  if (!doHop(r, v, id)) return false;
  r.do = { man: v.man, d: v.d, ms: Math.round(v.ms), ...(v.thi && { thi: v.thi }) };
  return true;
}
/** Thua một ván: ghi số ván thua liền ở màn đó để ván sau nhẹ đi. Bỏ ván dở. */
export function thua(s, id, man) {
  const r = (soTro(s).rec[id] ??= rong());
  delete r.do;
  if (!((man >= 1 && man <= Math.min(MAN, r.xong + 1)) || man === manCT(r, id))) return;
  r.truot = [man, Math.min(99, (r.truot?.[0] === man ? r.truot[1] : 0) + 1)];
}
export const truotHop = (v, id, r) =>
  Array.isArray(v) &&
  v.length === 2 &&
  Number.isInteger(v[0]) &&
  Number.isInteger(v[1]) &&
  v[1] >= 1 &&
  v[1] <= 150 &&
  ((v[0] >= 1 && v[0] <= MAN) ||
    (r ? v[0] === manCT(r, id) : (id === undefined || coCT(id)) && v[0] > MAN && v[0] <= MAN + CT_MAX));
export const moDuoc = (s, id) => (TRO[id].mo ? TRO[id].mo(s) : s.kim[TRO[id].ai] === 0) || recCua(s, id).xong > 0;
/** Đã mở đủ mọi trò chưa. Chỉ đọc, vì luật giờ của trại gọi hàm này ở mọi khung hình. */
export const moHet = (s) =>
  DS.every((id) => (TRO[id].mo ? TRO[id].mo(s) : s.kim?.[TRO[id].ai] === 0) || (s.tro?.rec?.[id]?.xong ?? 0) > 0);
export const dangMo = (s) => DS.filter((id) => moDuoc(s, id));
/** Trò còn màn cho quà không: còn màn mới, còn sao chưa lấy, hoặc có chặng Cao Thủ. */
const conMan = (s, id) => {
  const r = recCua(s, id);
  return r.xong < MAN || coCT(id) || saoCua(s, id) < 3 * MAN;
};
/** Trò được mời hôm nay: xoay vòng theo ngày, thắng trò này thì quà nhân đôi. */
export function loiMoi(s) {
  const mo = dangMo(s),
    con = mo.filter((id) => conMan(s, id)),
    ds = con.length ? con : mo;
  return ds.length ? ds[ngayCua(s) % ds.length] : null;
}
export function conQua(s) {
  const t = soTro(s);
  return t.ngay === ngayCua(s) ? Math.max(0, QUA_NGAY - t.qua) : QUA_NGAY;
}
export const conMoi = (s) => {
  const t = soTro(s);
  return t.ngay !== ngayCua(s) || !t.moi;
};

/** Hộp bánh chỉ có ích khi đã mở phần Giao đẹp, và giữ được nhiều nhất ba hộp. Không thì Fleur gửi phân bón thay. */
export const TIM_GIU = 3,
  timDuoc = (s) => s.story >= CHUONG2 && (s.giup?.tim ?? 0) < TIM_GIU;
/** Lời báo quà của một ván thắng lúc này. */
export const quaCua = (s, id) =>
  TRO[id].qua[0] === 'tim' && !timDuoc(s)
    ? 'Fleur gửi 1 bao phân bón'
    : TRO[id].qua[0] === 'thu' && !dangAn(s)
      ? 'Charlie gửi 2 bao phân bón'
      : TRO[id].qua[1];
/** Có con vật nào đang ăn để Charlie chăm giúp không. */
const dangAn = (s) => s.cow?.food > 0 || s.ga?.an > 0 || s.cuu?.an > 0;
const TANG = {
  tim: (s, n) => {
    for (; n > 0; n--)
      if (timDuoc(s)) s.giup.tim = (s.giup.tim ?? 0) + 1;
      else s.bag.phan += 1;
  },
  lo: (s, n) => {
    s.giup.lo = Math.min(6, s.giup.lo + n);
  },
  den: (s) => {
    s.giup.den = 1;
  },
  vu: (s, n) => {
    s.giup.vu = Math.min(8, s.giup.vu + 2 * n);
  },
  nhai: (s, n) => {
    s.giup.nhai = Math.min(4, s.giup.nhai + n);
  },
  hat: (s, n, R) => {
    const c = R.seasonOf(s).love ?? 'lua';
    s.bag[c] += 2 * n;
  },
  thu: (s, n) => {
    if (!dangAn(s)) {
      s.bag.phan += 2 * n;
      return;
    }
    for (const [o, k] of [
      [s.cow, 'food'],
      [s.ga, 'an'],
      [s.cuu, 'an'],
    ])
      if (o?.[k] > 0) o[k] = Math.max(0.001, o[k] - 0.25 * n); /* chừa một chút, để nhịp giờ tự báo là xong */
  },
  tuoi: (s) => {
    for (const p of s.plots) p.wet = 1;
  },
  lon: (s, n) => {
    for (const p of s.plots) if (p.crop && p.g < 1) p.g = Math.min(1, p.g + 0.1 * n);
  },
};
/**
 * Trao quà cho một ván thắng (chủ game quyết 2026-12-31): mỗi ngày QUA_NGAY phần, chỉ cho màn mới, màn lấy thêm sao hoặc màn thi tuần chưa qua; chơi lại màn dễ thì không có.
 * Lần đầu thắng một trò luôn có quà riêng, không trừ vào phần trong ngày, để thử trò mới lúc nào cũng được thưởng.
 */
function trao(s, id, t, ra, R, dang, dau) {
  if (t.ngay !== ngayCua(s)) Object.assign(t, { ngay: ngayCua(s), qua: 0, moi: false });
  if (!dang) {
    ra.lai = true;
    return;
  }
  if (!dau && t.qua >= QUA_NGAY) return;
  ra.doi = !t.moi && loiMoi(s) === id;
  if (ra.doi) t.moi = true;
  if (dau) ra.dau = true;
  else t.qua += 1;
  ra.qua = quaCua(s, id);
  TANG[TRO[id].qua[0]](s, ra.doi ? 2 : 1, R);
}
/**
 * Một ván thắng. thi: màn của Đề thi tuần chưa qua tuần này, nên vẫn tính quà. Trả về những gì vừa nhận để màn hình
 * báo: qua (chữ), doi (nhân đôi), moc (màn mốc vừa chạm), ky (món kỷ niệm).
 */
export function thang(s, id, man, diem, chuoi, R, sao = 1, thi = false) {
  const t = soTro(s),
    T = TRO[id];
  if (!T || !Number.isInteger(man) || man < 1) return null;
  const r = (t.rec[id] ??= rong());
  if (man > MAN) {
    if (man !== manCT(r, id)) return null;
    if (r.do?.man === man) delete r.do;
    if (r.truot?.[0] === man) delete r.truot;
    r.ct = ctCua(r) + 1;
    r.diem = Math.max(r.diem, Math.round(diem) || 0);
    r.chuoi = Math.max(r.chuoi, Math.round(chuoi) || 1);
    r.van = (r.van ?? 0) + 1;
    const ra = { moi: false, qua: null, doi: false, moc: 0, ky: null, sao: 0, them: 0, phao: 0, ct: r.ct };
    trao(s, id, t, ra, R, true, false);
    return ra;
  }
  if (man > r.xong + 1) return null;
  if (r.do?.man === man) delete r.do;
  if (r.truot?.[0] === man) delete r.truot;
  const moi = man > r.xong,
    ra = {
      moi,
      qua: null,
      doi: false,
      moc: 0,
      ky: null,
      sao: Math.max(1, Math.min(3, Math.round(sao) || 1)),
      them: 0,
      phao: 0,
    },
    bacCu = bacPhao(s);
  if (moi) r.xong = man;
  {
    const c = chuoiSao(r),
      cu = moi ? 0 : +c[man - 1];
    ra.them = Math.max(0, ra.sao - cu);
    r.sao = c.slice(0, man - 1) + Math.max(cu, ra.sao) + c.slice(man);
  }
  r.diem = Math.max(r.diem, Math.round(diem) || 0);
  r.chuoi = Math.max(r.chuoi, Math.round(chuoi) || 1);
  r.van = (r.van ?? 0) + 1;
  trao(s, id, t, ra, R, moi || ra.them > 0 || thi, moi && man === 1);
  if (moi && MOC.includes(man)) {
    ra.moc = man;
    if (man === 10 && !t.ky.includes(T.ky[0])) {
      t.ky.push(T.ky[0]);
      s.co[T.ky[0]] = 1;
      ra.ky = T.ky[1];
    }
  }
  const b = bacPhao(s);
  if (b > bacCu) {
    ra.phao = b;
    if (!s.co.phaohoa && !s.do.some((o) => o.k === 'phaohoa')) s.co.phaohoa = 1;
  }
  return ra;
}
/* Chỗ dùng quà, gọi từ rules.js */
export const dung = (s, k) => {
  if (!(s.giup?.[k] > 0)) return false;
  s.giup[k] -= 1;
  return true;
};
