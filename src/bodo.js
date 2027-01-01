// Bộ đồ theo chủ đề: đủ các món của bộ đứng gần nhau thì mở một màu sơn nhà, dùng mãi dù sau đó cất đồ đi. Luật thuần.
// Trong bản lưu: s.bo = ['loiden', …], các bộ đã đủ. Không tốn và không cho Sickle.
import { ITEMS, soMon } from './rules.js';
import { C, center } from './dat.js';
import { BO_DO } from './maubo.js';

/** Trong vòng bấy nhiêu ô, tính từ tâm món giữa bộ. */
const GAN_BO = 8;
/** Món thay được cho nhau trong một bộ. Món đứng đầu là món dễ kiếm nhất, bấm vào món còn thiếu thì tới món đó. */
export const NHOM_BO = {
  den: ['den', 'gx_den', 'coden', 'denga', 'odenmau', 'muvui', 'dentet', 'dengiay', 'denbuucuc', 'densach'],
  ghe: ['ghe', 'gx_ghe', 'gheban'],
  rao: ['rao', 'raotrang', 'gx_rao'],
  da: ['da', 'dagach', 'gx_gach'],
  bon: ['bon', 'gx_bon', 'bonngay'],
  bi: ['bi', 'gx_bi'],
  bunhin: ['bunhin', 'bunhin2', 'bunhinhoa', 'gx_bunhin'],
  hopthu: ['thungthu', 'gx_thu', 'hopthu'],
  chong: ['chongchong', 'chongbay', 'gx_chong'],
  lun: ['tuonglun', 'gx_lun'],
  leu: ['leutrai', 'leurong'],
  boncham: ['boncham', 'gx_chim'],
};
const TRONG = new Map(Object.entries(NHOM_BO).flatMap(([n, L]) => L.map((k) => [k, n]))),
  nhomCua = (k) => TRONG.get(k) ?? (k.startsWith('chau_') ? 'bon' : k);
export const TEN_NHOM = {
  rao: 'hàng rào',
  da: 'ô đường lát',
  den: 'đèn',
  ghe: 'ghế',
  bon: 'bồn hoa',
  bi: 'bí khắc đèn',
  bunhin: 'bù nhìn',
  hopthu: 'hộp thư cú',
  chong: 'chong chóng',
  lun: 'tượng thần lùn',
  leu: 'lều',
  boncham: 'bồn tắm chim',
};
export const monNhom = (n) => NHOM_BO[n]?.[0] ?? n;
export const tenNhom = (n) => TEN_NHOM[n] ?? ITEMS[n].vi.toLowerCase();
/** Có đủ n cái của nhóm trong tay không, cả đã bày lẫn trong khay. */
export const coNhom = (s, n) =>
  (NHOM_BO[n] ?? [n]).reduce(
    (t, k) => t + soMon(s, k),
    n === 'bon' ? s.do.filter((o) => o.k.startsWith('chau_')).length : 0,
  );
const daBo = (s, id) => !!s?.bo?.includes(id);
/** Đồ trên đất xếp theo nhóm, mỗi món kèm tâm tính bằng ô. */
function xepNhom(s) {
  const M = {};
  for (const o of s.do) {
    const [x, z] = center(ITEMS[o.k], o);
    (M[nhomCua(o.k)] ??= []).push([o, x / C, z / C]);
  }
  return M;
}
/**
 * Một bộ đang được tới đâu ở chỗ tốt nhất trên trại: { co: số món đã đứng đúng chỗ, can, thieu: { nhóm: số cái }, mon:
 * các món đó }.
 */
export function xemBo(s, id, M = xepNhom(s)) {
  const can = Object.entries(BO_DO[id][3]),
    tong = can.reduce((t, [, n]) => t + n, 0),
    giua = can[0][0],
    coG = can.filter(([n]) => M[n]?.length).sort((a, b) => M[a[0]].length - M[b[0]].length)[0],
    neo = M[giua]?.length ? M[giua] : coG ? M[coG[0]] : [];
  let hay = null;
  for (const [, x, z] of neo) {
    const L = can.map(([n, c]) => {
        const q = [];
        for (const e of M[n] ?? []) {
          const d = Math.hypot(e[1] - x, e[2] - z);
          if (d <= GAN_BO) q.push([d, e[0]]);
        }
        if (q.length > c) q.sort((a, b) => a[0] - b[0]);
        return q.slice(0, c).map((e) => e[1]);
      }),
      co = L.reduce((t, q) => t + q.length, 0);
    if (!hay || co > hay.co) hay = { co, L };
    if (co === tong) break;
  }
  return {
    id,
    co: hay?.co ?? 0,
    can: tong,
    thieu: Object.fromEntries(can.map(([n, c], q) => [n, c - (hay?.L[q].length ?? 0)]).filter(([, c]) => c > 0)),
    mon: hay?.L.flat() ?? [],
  };
}
export const xemHet = (s) => {
  const M = xepNhom(s);
  return Object.keys(BO_DO).map((id) => ({ ...xemBo(s, id, M), du: daBo(s, id) }));
};
/** Ghi các bộ vừa đủ. Trả về danh sách mới mở, mỗi bộ kèm các món của nó. */
export function moBo(s) {
  const con = Object.keys(BO_DO).filter((id) => !daBo(s, id));
  if (!con.length) return [];
  const M = xepNhom(s),
    L = con.map((id) => xemBo(s, id, M)).filter((r) => r.co === r.can);
  if (L.length) s.bo = [...(s.bo ?? []), ...L.map((r) => r.id)];
  return L;
}
/* ---- máy chủ soi ---- */
export const khuonBo = (s) =>
  s.bo === undefined ||
  (Array.isArray(s.bo) && s.bo.every((id) => Object.hasOwn(BO_DO, id)) && new Set(s.bo).size === s.bo.length)
    ? []
    : ['bo-do'];
/** Bộ đã mở thì không mất. Bộ vừa mở có món không mua bán được thì món đó phải còn trong trại. */
export function kiemBo(truoc, sau) {
  const a = truoc.bo ?? [],
    b = sau.bo ?? [];
  if (a.some((id) => !b.includes(id))) return ['di-lui'];
  return b.some(
    (id) =>
      !a.includes(id) &&
      Object.entries(BO_DO[id][3]).some(
        ([n, c]) => (NHOM_BO[n] ?? [n]).every((k) => ITEMS[k].ky) && coNhom(sau, n) < c,
      ),
  )
    ? ['bo-do']
    : [];
}
