// Việc ở phố: xong chương sáu thì mỗi tuần một tiệm ở Hogsmeade nhờ ba việc nhỏ (mang hàng, việc tay, việc bếp). Chỉ có
// id, con số và luật; chữ ở viecphochu.js.
// Hàm thuần để máy chủ tính lại được (chép nguyên tệp). Không trả Sickle: hàng mang sang là mất hẳn, quà là một món bày
// sân. Bỏ dở không mất gì: phần đã góp nằm lại ở tiệm, lần sau tiệm nhờ tiếp đúng việc đó.
// Bản lưu: s.vp = { tuan, tiem, dau, xong, xem, so: { tiệm: [số lần đã xong, tuần nhờ gần nhất, { hàng đã góp }] } }.
// tuan, tiem: tuần này tiệm nào nhờ. dau: mốc đếm việc tay. xong: 1 là tuần này đã xong. xem: 1 là đã đọc lời nhờ.
import { coHang, laMon, laNl, noiDung } from './bepluat.js';
import { tuanTrai } from './cap.js';
import { xongChuong, xongId } from './hogluat.js';
import { dem, soMon, soTay, stock } from './rules.js';

const nguyen = (v) => Math.max(0, Math.floor(Number(v) || 0)),
  laSo = (v) => Number.isInteger(v) && v >= 0,
  laO = (o) => !!o && typeof o === 'object' && !Array.isArray(o);
/**
 * Sáu tiệm, theo thứ tự nhờ lần đầu. Ba Cây Chổi, bưu cục, Công tước Mật và hiệu sách có từ chương sáu; hai tiệm sau
 * vào vòng khi truyện mở cửa chúng.
 */
export const TIEM_PHO = ['bacaychoi', 'keo', 'buucuc', 'sach', 'gion', 'gievui'];
const MO = { gion: 'khaitruong', gievui: 'maudo' };
/**
 * Mỗi tiệm năm lần nhờ nối thành một chuyện. mang: hàng ở kho. tay: [việc tay, số lần], đếm từ lúc tiệm nhờ. nau: [món trong chạn, số phần]. qua: [món bày sân, số cái].
 * Lượng hàng tính cho người ghé trại hai lần một ngày: xong trong ba ngày mà vẫn còn hàng giao đơn.
 */
export const VIEC_PHO = {
  bacaychoi: [
    { mang: { lua: 16, trung: 6 }, tay: ['gat', 8], nau: ['taoam', 1], qua: ['hoa', 3] },
    { mang: { sua: 6, banh: 4 }, tay: ['lun', 3], nau: ['banhmut', 2], qua: ['dagach', 6] },
    { mang: { bi: 8, tao: 8 }, tay: ['bay', 2], nau: ['biabo', 1], qua: ['vp_thung', 1] },
    { mang: { banhbi: 3, man: 10 }, tay: ['chup', 1], nau: ['khucui', 2], qua: ['den', 1] },
    { mang: { sup: 4, banhtao: 3 }, tay: ['khuay', 1], nau: ['biabo', 3], qua: ['vp_ban', 1] },
  ],
  keo: [
    { mang: { tao: 9, sua: 5 }, tay: ['khuay', 1], nau: ['ech', 1], qua: ['bon', 2] },
    { mang: { man: 12, ken: 6 }, tay: ['mua', 1], nau: ['taoam', 2], qua: ['raotrang', 4] },
    { mang: { banh: 4, trung: 8 }, tay: ['gat', 10], nau: ['banhmut', 2], qua: ['vp_thap', 1] },
    { mang: { keo: 4, dau: 10 }, tay: ['lun', 4], nau: ['ech', 2], qua: ['bi', 1] },
    { mang: { keo: 5, nuoc: 3 }, tay: ['khuay', 1], nau: ['pudding', 2], qua: ['vp_keo', 1] },
  ],
  buucuc: [
    { mang: { lua: 18, dau: 8 }, tay: ['chup', 1], nau: ['banhmut', 1], qua: ['dagach', 6] },
    { mang: { ken: 8, trung: 6 }, tay: ['bay', 2], nau: ['taoam', 2], qua: ['hoa', 3] },
    { mang: { sua: 6, tao: 8 }, tay: ['gat', 10], nau: ['khucui', 1], qua: ['vp_hop', 1] },
    { mang: { sup: 3, nuoc: 3 }, tay: ['lun', 3], nau: ['taoam', 2], qua: ['ghe', 1] },
    { mang: { banh: 5, man: 10 }, tay: ['chup', 2], nau: ['nhabanh', 1], qua: ['vp_kinh', 1] },
  ],
  sach: [
    { mang: { ken: 8, dau: 10 }, tay: ['gat', 8], nau: ['taoam', 1], qua: ['den', 1] },
    { mang: { tao: 10, banh: 3 }, tay: ['bay', 2], nau: ['banhmut', 2], qua: ['bon', 2] },
    { mang: { lua: 18, nhay: 6 }, tay: ['lun', 4], nau: ['khucui', 2], qua: ['vp_soi', 1] },
    { mang: { sua: 6, man: 8 }, tay: ['chup', 2], nau: ['pudding', 1], qua: ['raotrang', 4] },
    { mang: { banhtao: 3, nuoc: 3 }, tay: ['mua', 1], nau: ['nhabanh', 1], qua: ['vp_ghe', 1] },
  ],
  gion: [
    { mang: { trung: 10, ken: 6 }, tay: ['lun', 4], nau: ['ech', 1], qua: ['bi', 1] },
    { mang: { bi: 10, dau: 8 }, tay: ['khuay', 1], nau: ['pudding', 1], qua: ['hoa', 3] },
    { mang: { nhay: 8, sua: 5 }, tay: ['bay', 3], nau: ['ech', 2], qua: ['vp_phao', 1] },
    { mang: { man: 12, keo: 3 }, tay: ['chup', 1], nau: ['biabo', 2], qua: ['dagach', 6] },
    { mang: { banhbi: 4, trung: 8 }, tay: ['lun', 5], nau: ['nhabanh', 1], qua: ['vp_hong', 1] },
  ],
  gievui: [
    { mang: { ken: 10, man: 6 }, tay: ['chup', 1], nau: ['taoam', 1], qua: ['bon', 2] },
    { mang: { trung: 8, lua: 14 }, tay: ['bay', 2], nau: ['banhmut', 2], qua: ['hoa', 3] },
    { mang: { lua: 20, bi: 6 }, tay: ['gat', 10], nau: ['khucui', 1], qua: ['vp_bunhin', 1] },
    { mang: { dau: 14, tao: 8 }, tay: ['mua', 1], nau: ['biabo', 2], qua: ['den', 1] },
    { mang: { banh: 5, ken: 10 }, tay: ['khuay', 1], nau: ['pudding', 2], qua: ['vp_san', 1] },
  ],
};
export const VONG = 5;
/** Món chỉ có ở việc phố, mỗi món một cái. */
export const MON_PHO = Object.values(VIEC_PHO)
  .flat()
  .map((v) => v.qua[0])
  .filter((k) => k.startsWith('vp_'));
/** Từ vòng hai trở đi món riêng đã có rồi thì tặng thứ này. */
const QUA_THAY = { 2: ['den', 1], 4: ['bon', 3] };
/**
 * Việc của lần nhờ thứ n (đếm từ 0) ở tiệm t. Hết năm lần thì quay vòng: hàng, việc tay và món bếp ghép lại kiểu khác
 * nên không lần nào y như lần trước, và mỗi vòng nhiều hàng thêm một chút.
 */
export function viecPho(t, n) {
  const L = VIEC_PHO[t],
    i = n % VONG,
    v = Math.floor(n / VONG),
    { mang } = L[(i + v) % VONG],
    k = 1 + 0.15 * Math.min(v, 4),
    q = L[i].qua;
  return {
    i,
    v,
    mang: v ? Object.fromEntries(Object.entries(mang).map(([g, m]) => [g, Math.round(m * k)])) : mang,
    tay: L[(i + 2 * v) % VONG].tay,
    nau: L[(i + 3 * v) % VONG].nau,
    qua: v && q[0].startsWith('vp_') ? QUA_THAY[i] : q,
  };
}
const canCua = (t, n) => {
  const v = viecPho(t, n);
  return { ...v.mang, [v.nau[0]]: v.nau[1] };
};

export const phoMo = (s) => xongChuong(s, 6);
export const tiemMo = (s, t) => phoMo(s) && (!MO[t] || xongId(s, MO[t]));
/** Tiệm t đã nhờ xong mấy lần; tổng của cả phố. */
export const lanPho = (s, t) => nguyen(s.vp?.so?.[t]?.[0]);
export const soPho = (s) => TIEM_PHO.reduce((n, t) => n + lanPho(s, t), 0);
/**
 * Gọi lúc mở trại và sang ngày: sang tuần mới thì tới lượt tiệm lâu chưa nhờ nhất, tiệm nào chưa kể trọn chuyện thì
 * được trước. Trả về true nếu vừa có tiệm mới nhờ.
 */
export function moPho(s) {
  const tuan = tuanTrai(s);
  if (!phoMo(s) || nguyen(s.vp?.tuan) >= tuan + (s.vp ? 0 : 1)) return false;
  const so = { ...s.vp?.so },
    cu = (t) => so[t]?.[1] ?? -1,
    vong = (t) => Math.floor(lanPho(s, t) / VONG),
    t = TIEM_PHO.filter((q) => tiemMo(s, q) && q !== s.vp?.tiem).sort((a, b) => vong(a) - vong(b) || cu(a) - cu(b))[0];
  so[t] = [lanPho(s, t), tuan, so[t]?.[2] ?? {}];
  s.vp = { tuan, tiem: t, dau: soTay(s, viecPho(t, so[t][0]).tay[0]), so };
  return true;
}
/** Lời nhờ của tuần này: { t, n, i, v, mang, tay, nau, qua }, null là chưa có hoặc đã xong. */
export const phoNay = (s) => {
  const q = s.vp;
  if (!q || !phoMo(s) || q.xong) return null;
  const n = lanPho(s, q.tiem);
  return { t: q.tiem, n, ...viecPho(q.tiem, n) };
};
export const daGopPho = (s, g) => nguyen(s.vp?.so?.[s.vp.tiem]?.[2]?.[g]);
export const thieuPho = (s) => {
  const p = phoNay(s),
    r = {};
  if (p) for (const [g, n] of Object.entries(canCua(p.t, p.n))) if (n > daGopPho(s, g)) r[g] = n - daGopPho(s, g);
  return r;
};
const cuaBep = (g) => laNl(g) || laMon(g);
/** Góp hàng g, chừa lại giu món trong kho. Món trong chạn không trừ kho: chạn tự tính lại. Trả về số đã góp. */
export function gopPho(s, g, giu = 0) {
  const n = Math.min(thieuPho(s)[g] ?? 0, Math.max(0, coHang(s, g) - giu));
  if (!n) return 0;
  if (!cuaBep(g)) s.bag[g] -= n;
  const q = s.vp.so[s.vp.tiem];
  s.vp.so = { ...s.vp.so, [s.vp.tiem]: [q[0], q[1], { ...q[2], [g]: daGopPho(s, g) + n }] };
  return n;
}
/** Việc tay của tuần: { k, n, co, du }. */
export const tayPho = (s) => {
  const p = phoNay(s);
  if (!p) return null;
  const [k, n] = p.tay,
    nay = soTay(s, k),
    co = Math.max(0, Math.min(n, nay - (laSo(s.vp.dau) ? s.vp.dau : nay)));
  return { k, n, co, du: co >= n };
};
export const duPho = (s) => !!phoNay(s) && !Object.keys(thieuPho(s)).length && tayPho(s).du;
/** Ba việc đã xong mấy, để hiện ở Hôm nay. */
export const xongMay = (s) => {
  const p = phoNay(s),
    th = thieuPho(s);
  return p ? [Object.keys(p.mang).every((g) => !th[g]), tayPho(s).du, !th[p.nau[0]]].filter(Boolean).length : 3;
};
/** Xong cả ba việc: nhận quà, tiệm ghi thêm một lần. Trả về lời nhờ vừa xong, null nếu chưa đủ. */
export function xongPho(s) {
  if (!duPho(s)) return null;
  const p = phoNay(s),
    [k, n] = p.qua,
    q = s.vp.so[p.t];
  s.co[k] = stock(s, k) + n;
  s.vp = { ...s.vp, xong: 1, so: { ...s.vp.so, [p.t]: [p.n + 1, q[1], {}] } };
  dem(s, 'pho');
  return p;
}

/* ---- luật cho máy chủ ---- */
const moiLan = (s, f) => {
  let n = 0;
  for (const t of TIEM_PHO) for (let i = 0; i < lanPho(s, t); i++) n += f(t, i);
  return n;
};
/** Món k trong chạn đã mang sang phố bao nhiêu. */
noiDung((s, k) =>
  cuaBep(k) && s.vp
    ? moiLan(s, (t, i) => canCua(t, i)[k] ?? 0) + TIEM_PHO.reduce((n, t) => n + nguyen(s.vp.so?.[t]?.[2]?.[k]), 0)
    : 0,
);
/** Hàng đã ra khỏi kho cho việc phố. tong: cách kiem.js đếm một bọc hàng. */
export const daDoPho = (s, tong) =>
  moiLan(s, (t, i) => tong(viecPho(t, i).mang)) +
  TIEM_PHO.reduce(
    (n, t) => n + tong(Object.fromEntries(Object.entries(s.vp?.so?.[t]?.[2] ?? {}).filter(([k]) => !cuaBep(k)))),
    0,
  );
/** Đồ bày sân món k mà phố đã tặng tới giờ. */
export const tangPho = (s, k) =>
  moiLan(s, (t, i) => {
    const q = viecPho(t, i).qua;
    return q[0] === k ? q[1] : 0;
  });
export function khuonPho(s) {
  const q = s.vp,
    l = MON_PHO.some((k) => soMon(s, k) > tangPho(s, k)) ? ['viec-pho'] : [];
  if (q === undefined) return l;
  if (
    !laO(q) ||
    !laO(q.so) ||
    !phoMo(s) ||
    !laSo(q.tuan) ||
    q.tuan > tuanTrai(s) ||
    !laSo(q.dau) ||
    !Array.isArray(q.so[q.tiem]) ||
    q.so[q.tiem][1] !== q.tuan ||
    ![q.xong, q.xem].every((v) => v === undefined || v === 1) ||
    soPho(s) > nguyen(s.dem?.pho)
  )
    return ['viec-pho'];
  for (const [t, v] of Object.entries(q.so)) {
    if (
      !TIEM_PHO.includes(t) ||
      !tiemMo(s, t) ||
      !Array.isArray(v) ||
      v.length !== 3 ||
      !laSo(v[0]) ||
      !laSo(v[1]) ||
      v[1] > q.tuan ||
      v[0] > v[1] + 1 ||
      !laO(v[2])
    )
      return ['viec-pho'];
    const can = canCua(t, v[0]);
    if (
      Object.entries(v[2]).some(([g, n]) => !laSo(n) || n > (can[g] ?? 0)) ||
      (q.xong && t === q.tiem && Object.keys(v[2]).length)
    )
      return ['viec-pho'];
  }
  return l;
}
/** So hai bản lưu. d: hàm đọc sổ đếm giữa hai bản. ngay: nhiều nhất mấy ngày đã qua. */
export function kiemPho(truoc, sau, d, ngay) {
  const a = truoc.vp,
    b = sau.vp;
  if (!b) return a ? ['di-lui'] : [];
  if (!a) return soPho(sau) > Math.ceil(ngay / 7) + 1 ? ['viec-pho'] : [];
  if (
    b.tuan < a.tuan ||
    TIEM_PHO.some(
      (t) =>
        lanPho(sau, t) < lanPho(truoc, t) ||
        (lanPho(sau, t) === lanPho(truoc, t) &&
          Object.entries(a.so[t]?.[2] ?? {}).some(([g, n]) => nguyen(b.so[t]?.[2]?.[g]) < n)),
    )
  )
    return ['di-lui'];
  const them = soPho(sau) - soPho(truoc);
  if (
    them > Math.min(d('pho'), b.tuan - a.tuan + (a.xong ? 0 : 1)) ||
    (b.tuan === a.tuan && (b.tiem !== a.tiem || b.dau !== a.dau || (a.xong && !b.xong)))
  )
    return ['viec-pho'];
  /* việc tay của từng lần vừa xong phải có trong sổ đếm */
  for (const t of TIEM_PHO)
    for (let i = lanPho(truoc, t); i < lanPho(sau, t); i++) {
      const [k, n] = viecPho(t, i).tay;
      if (soTay(sau, k) - (a.tiem === t && !a.xong ? a.dau : soTay(truoc, k)) < n) return ['viec-pho'];
    }
  return [];
}
