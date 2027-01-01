// Dọn trại của bản cũ sang bản mới. Hàm thuần: đọc bản lưu cũ, trả về trại mới. Bản lưu cũ không bị sửa.
// Nguyên tắc: Sickle và số màn giữ nguyên từng đồng, từng màn. Nhà cửa, ruộng, đồ trang trí đổi thành món để dựng lại
// và bậc sửa sang, không đổi ra Sickle, vì Sickle đổi được sang tiền của diễn đàn.
const nguyen = (v) => Math.max(0, Math.floor(Number(v) || 0)),
  kep = (v, a, b) => Math.max(a, Math.min(b, v));
export const laTraiCu = (o) =>
  !!o &&
  typeof o === 'object' &&
  o.game === undefined &&
  Array.isArray(o.buildings) &&
  Number.isFinite(Number(o.level)) &&
  Number.isFinite(Number(o.galleons));

/** Số màn đã qua của từng trò, và kỷ lục ở tháp màn cũ nếu cao hơn 150. */
function manCu(o, id) {
  const p = o.puzzleArcade ?? {},
    b = o.bonusArcade?.[id] ?? {};
  const n =
    id === 'sudoku'
      ? (p.sudokuCleared ?? nguyen(p.sudokuStage) - 1)
      : id === 'blocks'
        ? (p.blockCleared ?? nguyen(p.blockStage) - 1)
        : Math.max(nguyen(b.clearedStages), nguyen(b.highestVerifiedStage));
  return {
    xong: nguyen(n),
    kyLuc: Math.max(nguyen(n), nguyen(o.legacyStageRecords?.[id])),
    diem: nguyen(b.bestScore),
    chuoi: Math.max(1, nguyen(b.bestCombo)),
  };
}
const NHOM = [
  ['luong', /^farmland_plot/],
  ['da', /path|road|cobble|pav/],
  ['rao', /fence|hedge|wall/],
  ['den', /lamp|lantern|torch|light/],
  ['cay', /tree|oak|pine|willow|orchard/],
  ['ghe', /bench|seat/],
  ['hoa', /flower|rose|tulip|bush|garden|topiary|lavender/],
];
/** Cứ bấy nhiêu món cũ thì được một món mới, và nhiều nhất là bao nhiêu. Đất trại mới nhỏ hơn bản cũ nhiều. */
const DOI = { luong: [6, 6], da: [4, 30], rao: [3, 20], den: [3, 6], cay: [3, 8], ghe: [2, 4], hoa: [3, 16] };

/** Tóm tắt trại cũ để người chơi xem trước khi dọn. */
export function xemTrai(o, DS, MAN) {
  const dem = Object.fromEntries(NHOM.map(([k]) => [k, 0]));
  let nha = 0;
  for (const b of [...o.buildings, ...(o.unknownBuildings ?? [])]) {
    const id = String(b?.itemId ?? ''),
      n = NHOM.find(([, r]) => r.test(id));
    if (n) dem[n[0]] += 1;
    else nha += 1;
  }
  const man = Object.fromEntries(DS.map((id) => [id, manCu(o, id)])),
    cap = nguyen(o.level),
    moc = cap >= 90 ? 3 : cap >= 50 ? 2 : cap >= 20 ? 1 : 0;
  return {
    ten:
      String(o.parkName ?? '')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 28) || 'Trang trại Hang Sóc',
    cap,
    danhVong: nguyen(o.fameRank),
    xu: Math.min(nguyen(o.galleons), Number.MAX_SAFE_INTEGER),
    man,
    tongMan: DS.reduce((n, id) => n + Math.min(MAN, man[id].xong), 0),
    nha,
    dem,
    moc,
    kho: Object.fromEntries(
      Object.entries(DOI)
        .map(([k, [m, tran]]) => [k, dem[k] ? kep(Math.round(dem[k] / m), 1, tran) : 0])
        .filter(([, n]) => n),
    ),
  };
}

/** Trại mới dựng từ trại cũ. R là rules.js, T là luattro.js. */
export function doiTrai(o, now, R, T) {
  const x = xemTrai(o, T.DS, T.MAN),
    s = R.newGame(nguyen(now) % 1e6),
    t = T.soTro(s);
  s.xu = x.xu;
  s.thu = nguyen(o.hpvnInboxSeq);
  for (const [k, n] of Object.entries(x.kho)) s.co[k] = (s.co[k] ?? 0) + n;
  for (const id of T.DS) {
    const m = x.man[id];
    if (m.xong) t.rec[id] = { xong: Math.min(T.MAN, m.xong), diem: m.diem, chuoi: m.chuoi, van: 0 };
  }
  T.buKy(s); // qua màn 10 thì có món kỷ niệm
  if (x.moc) s.nang = Object.fromEntries(Object.entries(R.NANG).map(([k, n]) => [k, Math.min(x.moc, n.gia.length)]));
  s.co.bien = 1;
  s.cu = {
    ten: x.ten,
    cap: x.cap,
    danhVong: x.danhVong,
    xu: x.xu,
    tongMan: x.tongMan,
    kyLuc: Object.fromEntries(T.DS.filter((id) => x.man[id].kyLuc > T.MAN).map((id) => [id, x.man[id].kyLuc])),
    luc: now,
  };
  R.dungBien(s);
  R.bayNang(s);
  return s;
}
