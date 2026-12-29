// Luật Cúp Nhà ở phía trại: lịch tuần, điểm mỗi màn, mốc vụ mùa của nông trại, bảng tổng. Hàm thuần, khớp với src/hpvn/houseCup.ts đang chạy trên HPVN.
import { DSC } from './luattro.js';

/** Khóa nhà là tên máy chủ dùng, đừng đổi. ngoc: màu ngọc trong đồng hồ cát. */
export const NHA = {
  Gryffindor: { vi: 'Gryffindor', mau: '#b3261e', ngoc: '#ff3b2f', ten: 'hồng ngọc' }, Hufflepuff: { vi: 'Hufflepuff', mau: '#c98a12', ngoc: '#ffc21f', ten: 'hoàng ngọc' },
  Ravenclaw: { vi: 'Ravenclaw', mau: '#2a5db0', ngoc: '#3f8bff', ten: 'lam ngọc' }, Slytherin: { vi: 'Slytherin', mau: '#1f7a4d', ngoc: '#1fce74', ten: 'ngọc lục bảo' },
};
export const NHA4 = Object.keys(NHA), MON = ['farm', ...DSC], DU = 5; // DU: số màn mới tối thiểu trong tuần để môn đó có điểm
const GIO = 3_600_000, NGAY = 24 * GIO, VN = 7 * GIO, nguyen = (v) => Math.max(0, Math.floor(Number(v) || 0));
const DAI = [[15, 20, 80], [40, 25, 110], [80, 30, 145], [Infinity, 35, 185]], dai = (n) => DAI.find(([m]) => n <= m);
/** Điểm một màn mới (hay một mốc vụ mùa mới) mang về cho Nhà: màn càng cao điểm càng nhiều. */
export const diemMan = (n) => dai(n)[1];
/** Mốc vụ mùa thứ n cần bao nhiêu điểm việc nhà nông. */
export const canMoc = (n) => dai(n)[2];
const HANG = [[1, 100], [2, 80], [3, 65], [5, 50], [10, 35], [Infinity, 20]];

/** Tuần thi: 17:00 thứ Sáu tới 16:00 thứ Sáu sau, giờ Việt Nam; giữa hai tuần nghỉ một giờ để chốt điểm. */
export function chuKy(ms) {
  const d = new Date(ms + VN); let tu = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - ((d.getUTCDay() + 2) % 7), 17) - VN; if (tu > ms) tu -= 7 * NGAY;
  const den = tu + 7 * NGAY - GIO, thi = ms < den, q = thi ? tu : tu + 7 * NGAY; return { pha: thi ? 'thi' : 'nghi', tu: q, den: q + 7 * NGAY - GIO, khoa: khoaTuan(q + 7 * NGAY - GIO) };
}
/** Mã tuần ISO theo giờ Việt Nam, ví dụ 2026-W52. */
export function khoaTuan(ms) { const v = new Date(ms + VN), d = new Date(Date.UTC(v.getUTCFullYear(), v.getUTCMonth(), v.getUTCDate())); d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7)); return `${d.getUTCFullYear()}-W${String(Math.ceil(((d - Date.UTC(d.getUTCFullYear(), 0, 1)) / NGAY + 1) / 7)).padStart(2, '0')}`; }
const soTuan = (khoa) => { const [, y, w] = /^(\d{4})-W(\d+)$/.exec(khoa), j = Date.UTC(+y, 0, 4); return Math.round((j - ((new Date(j).getUTCDay() || 7) - 1) * NGAY + (w - 1) * 7 * NGAY - Date.UTC(1970, 0, 5)) / (7 * NGAY)); };
const LIEN = [
  [['Liên Minh Ánh Dương', 'Gryffindor', 'Hufflepuff'], ['Liên Minh Nguyệt Ảnh', 'Slytherin', 'Ravenclaw']],
  [['Liên Minh Lửa & Trí', 'Gryffindor', 'Ravenclaw'], ['Liên Minh Ngọc Rừng', 'Slytherin', 'Hufflepuff']],
  [['Liên Minh Song Hùng', 'Gryffindor', 'Slytherin'], ['Liên Minh Tinh Tú', 'Ravenclaw', 'Hufflepuff']],
];
/** Hai liên minh của tuần: ba cặp xoay vòng, không tuần nào giống tuần trước. */
export const lienMinh = (khoa) => LIEN[((soTuan(khoa) % 3) + 3) % 3].map(([ten, a, b]) => ({ ten, nha: [a, b] }));

/* ---- phần của người chơi, nằm trong bản lưu ---- */
const rong = () => ({ man: 0, diem: 0, van: 0 });
export function soCup(s, ms) {
  const { khoa } = chuKy(ms), c = (s.cup ??= { khoa, mon: {}, tuan: 0, xem: '' });
  if (c.khoa !== khoa) { const n = duMon(c).length; c.truoc = { khoa: c.khoa, mon: n }; c.tuan = n ? c.tuan + 1 : 0; c.khoa = khoa; c.mon = {}; } return c;
}
/** Lễ trao cúp tuần trước. Trả về null khi đã xem; người mới vào thì chỉ ghi nhận chứ không chiếu lễ của tuần mình chưa chơi. */
export function traoCup(s, nhat, ms) {
  const c = soCup(s, ms); if (!nhat?.khoa || c.xem === nhat.khoa) return null; const moi = !c.xem && !c.truoc; c.xem = nhat.khoa; if (moi) return null;
  const phan = c.truoc?.khoa === nhat.khoa ? c.truoc.mon : 0; if (phan) { s.bag.phan += phan; c.truoc.mon = 0; } return { qua: phan ? { phan, mon: phan } : null };
}
const duMon = (c) => MON.filter((id) => (c.mon[id]?.man ?? 0) >= DU);
export const phanCua = (s, id, ms) => soCup(s, ms).mon[id] ?? rong();
/** Ghi một ván thắng vào tuần này. man: số màn vừa qua; moi: lần đầu qua màn đó. Giờ nghỉ chốt điểm thì không ghi, trò ngoài Cúp Nhà cũng không. */
export function ghiCup(s, id, man, moi, ms) {
  if (chuKy(ms).pha !== 'thi' || !MON.includes(id)) return 0; const c = soCup(s, ms), m = (c.mon[id] ??= rong()); m.van += 1; if (!moi) return 0; const d = diemMan(man); m.man += 1; m.diem += d; return d;
}
/** Môn chơi nhiều ván nhất tuần này, để biết đủ điều kiện nhận thưởng chưa. Nông trại không tính. */
export function vanNhieu(s, ms) { const c = soCup(s, ms); let id = null, van = 0; for (const k of DSC) if ((c.mon[k]?.van ?? 0) > van) { van = c.mon[k].van; id = k; } return { id, van }; }

/* ---- mốc vụ mùa: việc nhà nông đổi thành điểm. Cộng từ các ô đếm trong s.dem nên máy chủ tính lại được y hệt. ---- */
export const VIEC = { lua: 2, dau: 5, bi: 12, sua: 6, banh: 6, banhbi: 14, don: 28, lun: 2, man: 7, ken: 4, nhay: 9, trung: 2, tao: 1, banhtao: 14, keo: 14, nuoc: 14, sup: 15, dautay: 4, sam: 16, len: 7, aolen: 18 }, TRAN_NGAY = 480;
const tongViec = (s) => Object.entries(VIEC).reduce((n, [k, v]) => n + v * nguyen(s.dem?.[k]), 0);
export const soVu = (s) => (s.vu ??= { moc: 0, xp: 0, tong: 0, da: tongViec(s), ngay: 0, hom: 0 });
/** Trả về số mốc vừa vượt. Mỗi ngày tính tối đa TRAN_NGAY điểm, để không ai phải thức cày. */
export function tinhVu(s, ms) {
  const v = soVu(s), t = tongViec(s), ngay = Math.floor((ms + VN) / NGAY); if (v.ngay !== ngay) { v.ngay = ngay; v.hom = 0; }
  const them = Math.min(Math.max(0, t - v.da), TRAN_NGAY - v.hom); v.da = t; if (them <= 0) return 0; v.hom += them; v.xp += them; v.tong += them; let n = 0;
  while (v.xp >= canMoc(v.moc + 1)) { v.xp -= canMoc(v.moc + 1); v.moc += 1; n += 1; ghiCup(s, 'farm', v.moc, true, ms); } return n;
}

/** Ô số màn đặt đúng tên game cũ, để máy chủ Cúp Nhà đang chạy đọc được ngay. Nằm cạnh trại trong bản lưu. */
export function choMayChu(s, ms) {
  const xong = (id) => nguyen(s.tro?.rec?.[id]?.xong), c = soCup(s, ms), f = c.mon.farm ?? rong(), v = soVu(s);
  return {
    puzzleArcade: { sudokuCleared: xong('sudoku'), blockCleared: xong('blocks') },
    bonusArcade: Object.fromEntries(DSC.filter((k) => k !== 'sudoku' && k !== 'blocks').map((k) => { const r = s.tro?.rec?.[k]; return [k, { unlockedStage: xong(k) + 1, clearedStages: xong(k), highestVerifiedStage: xong(k), bestScore: nguyen(r?.diem), bestCombo: nguyen(r?.chuoi), winsCount: nguyen(r?.van) }]; })),
    farmScore: { weeklyWeekKey: c.khoa, clearedMilestones: v.moc, weeklyMilestonesCleared: f.man, weeklyWeightedScore: f.diem, totalSeasonXp: v.tong },
  };
}

/* ---- bảng tổng. Bản thử chưa nối HPVN thì đấu với học trò Hogwarts do máy dựng, cùng tuần cho ra cùng bảng. ---- */
const TRO_NHA = {
  Gryffindor: ['Neville', 'Seamus', 'Dean', 'Lavender', 'Parvati'], Hufflepuff: ['Cedric', 'Hannah', 'Ernie', 'Susan', 'Justin'],
  Ravenclaw: ['Cho', 'Padma', 'Terry', 'Michael', 'Marietta'], Slytherin: ['Draco', 'Pansy', 'Blaise', 'Theodore', 'Daphne'],
};
const bam = (t) => { let h = 2166136261; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619); h ^= h >>> 13; h = Math.imul(h, 1597334677); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
/** Bảng một môn, xếp từ cao xuống. Người chơi có mặt khi đủ DU màn mới. */
export function bangThu(s, id, nha, ms) {
  const { khoa, tu, den } = chuKy(ms), q = Math.min(1, Math.max(0, (ms - tu) / (den - tu))), L = [];
  for (const h of NHA4) TRO_NHA[h].forEach((ten) => { const k = `${khoa}${id}${ten}`; if (bam(k) < 0.4) return; const man = Math.floor((5 + bam(`${k}m`) * 17) * Math.min(1, q * (0.75 + bam(`${k}n`) * 0.6))); if (man >= DU) L.push({ ten, nha: h, man, diem: man * [20, 25, 30][Math.floor(bam(`${k}d`) * 3)] }); });
  const m = phanCua(s, id, ms); if (nha && m.man >= DU) L.push({ ten: 'Bạn', nha, man: m.man, diem: m.diem, toi: true }); return xepHang(L);
}
export function xepHang(L) { L.sort((a, b) => b.diem - a.diem || b.man - a.man); let r = 0, d = -1; L.forEach((e, i) => { if (e.diem !== d) { r = i + 1; d = e.diem; } e.hang = r; e.gop = HANG.find(([m]) => r <= m)[1]; }); return L; }
export function cupThu(s, ms) {
  const k = chuKy(ms), nha = s.nha ?? 'Gryffindor', mon = {}; for (const id of MON) { const o = (mon[id] = Object.fromEntries(NHA4.map((h) => [h, 0]))); for (const e of bangThu(s, id, nha, ms)) o[e.nha] += e.gop; }
  const truoc = chuKy(k.tu - 2 * GIO), a = lienMinh(truoc.khoa), v = vanNhieu(s, ms); return tomTat({ thu: true, ...k, nha, mon, nhat: { ...a[bam(`${truoc.khoa}thang`) < 0.5 ? 0 : 1], khoa: truoc.khoa }, thuong: { quy: 200_000, can: DU, ...v, du: v.van >= DU } });
}
/** Cộng các môn thành tổng từng nhà và từng liên minh. */
export function tomTat(c) {
  c.tong ??= Object.fromEntries(NHA4.map((h) => [h, MON.reduce((n, id) => n + nguyen(c.mon?.[id]?.[h]), 0)]));
  c.lien ??= lienMinh(c.khoa).map((l) => ({ ...l, diem: l.nha.reduce((n, h) => n + c.tong[h], 0) })); c.dau = NHA4.reduce((a, h) => (c.tong[h] > c.tong[a] ? h : a), NHA4[0]); if (!c.tong[c.dau]) c.dau = null; return c;
}
