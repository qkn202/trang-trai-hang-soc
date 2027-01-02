// Cúp Nhà theo luật mới, viết sẵn cho máy chủ HPVN. Hàm thuần: không đọc giờ, không nối mạng. Luật nằm ở ../src/cup.js,
// mô tả ở ../CUP-NHA.md.
import { MON, NHA4 } from '../src/cup.js';

/**
 * Sổ góp điểm của một người trong một tuần, đọc từ bản lưu máy chủ vừa cất (ô cupTuan do goiLai() tính lại từ trại, không phải số game gửi).
 * nguoi: { uid, ten, nha, nghi }. nghi: truyền !duocCup(hồ sơ, giờ máy chủ) của trangtrai.js, vì trại đang bị giữ hoặc tuần này thiếu quá nhiều vé ván chơi thì không có điểm. cu: sổ trước của người này; nhà của tuần giữ theo lần góp đầu tiên.
 */
export function soGop(save, nguoi, cu = null) {
  const o = typeof save === 'string' ? JSON.parse(save) : save,
    t = o?.cupTuan;
  if (!t || t.thi === false || nguoi.nghi || !NHA4.includes(nguoi.nha)) return null; // thi: tuần này có ghi tên không
  return {
    uid: nguoi.uid,
    ten: nguoi.ten,
    khoa: t.khoa,
    nha: cu?.khoa === t.khoa ? cu.nha : nguoi.nha,
    mon: t.mon,
    gop: t.gop.mon,
  };
}
/**
 * Phải cộng bao nhiêu vào từng nhà, từng môn khi sổ của một người đổi từ cu sang moi trong cùng tuần: { nhà: { môn: số
 * } }. Trò bị đẩy khỏi bốn trò cao nhất, hoặc bị chia lại vì chạm mức tối đa TRAN, cho số âm.
 */
export function chenhLech(cu, moi) {
  const ra = {},
    them = (s, dau) => {
      if (s)
        for (const [id, d] of Object.entries(s.gop)) {
          const o = (ra[s.nha] ??= {});
          o[id] = (o[id] ?? 0) + dau * d;
        }
    };
  if (cu && cu.khoa === moi?.khoa) them(cu, -1);
  them(moi, 1);
  for (const h in ra) {
    for (const id in ra[h]) if (!ra[h][id]) delete ra[h][id];
    if (!Object.keys(ra[h]).length) delete ra[h];
  }
  return ra;
}
/** Tổng của tuần từ mọi sổ: dùng để trả lời thao tác cup, hoặc để đối soát với số cộng dồn. */
export function tongCup(ds, khoa) {
  const houses = Object.fromEntries(NHA4.map((h) => [h, 0])),
    disciplines = Object.fromEntries(MON.map((id) => [id, { ...houses }]));
  for (const s of ds)
    if (s?.khoa === khoa)
      for (const [id, d] of Object.entries(s.gop)) {
        houses[s.nha] += d;
        disciplines[id][s.nha] += d;
      }
  return { houses, disciplines };
}
/**
 * Bảng tuần của một môn cho thao tác board: ai có điểm thì có tên, kể cả khi môn đó chưa vào bốn trò cao nhất của họ.
 */
export const bangMon = (ds, khoa, id) =>
  ds
    .filter((s) => s?.khoa === khoa && s.mon[id]?.diem > 0)
    .map((s) => ({
      userId: s.uid,
      name: s.ten,
      house: s.nha,
      weekKey: khoa,
      weeklyCleared: s.mon[id].man,
      weeklyScore: s.mon[id].diem,
      primaryValue: s.mon[id].man,
    }))
    .sort((a, b) => b.weeklyScore - a.weeklyScore || b.weeklyCleared - a.weeklyCleared);
/**
 * Số ván thắng nhiều nhất ở một môn, để xét điều kiện nhận phần thưởng tuần (vẫn là 5 ván như cũ). Nông trại không
 * tính.
 */
export const vanNhieuNhat = (s) =>
  Object.entries(s?.mon ?? {}).reduce((m, [id, q]) => (id !== 'farm' && q.van > m.van ? { id, van: q.van } : m), {
    id: null,
    van: 0,
  });
