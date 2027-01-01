// Tủ đồ của mọi người: mùa đông mặc bộ áo ấm (assets/dong/), hết đông mặc lại đồ cũ. Bộ áo Tết (assets/aotet/) là bộ
// mùa đông đổi màu nên dùng chung số liệu. Mỗi dáng chỉ giữ một bộ trong bộ nhớ, và chỉ tải bộ đang cần.
import { HINH } from './hinh.js';
import { KHOP, BUOC } from './khop.js';
import { taiHinh } from './taihinh.js';

/** Hình đang dùng của từng dáng. */
export const tex = {};
/* dong: bộ đang mặc: false đồ thường, true áo mùa đông, 'aotet' áo Tết; bo: bảng số liệu bộ đông, chỉ tải khi tới
   đông; he: số liệu bộ thường; mac: dáng nào đang mặc bộ đông */
let bo = null,
  dong = false,
  luot = 0,
  sanCho = null;
const he = {},
  mac = {};
/* ai còn thiếu dáng đứng, đi hay làm việc thì mặc đồ thường cả mùa, không để vừa đứng áo ấm vừa bước đi đã thành áo
   mỏng. Dáng ngồi ăn thiếu thì không sao: ngồi vào bàn ai cũng cởi áo khoác. */
let chuaDu = null;
const nguoi = (n) => n.replace(/^(n|di|viec|vui|ngoi)-/, '').split('-')[0];
const layBo = async () => {
  if (!bo) {
    const m = await import('./hinhdong.js');
    chuaDu = new Set(
      Object.keys(KHOP)
        .filter((n) => !/^(cuoi|ngoi)-|-an$/.test(n) && !m.HINH_DONG[n])
        .map(nguoi),
    );
    bo = m;
  }
  return bo;
};
const coDong = (n) => !!bo?.HINH_DONG[n] && !chuaDu.has(nguoi(n)),
  duong = (n, d) => `assets/${d === 'aotet' ? 'aotet/' : d ? 'dong/' : ''}${n}.webp`;
/** Đổi hình cùng lúc với số liệu của nó, để khớp cổ và mắt không lệch một khung nào. */
function ghi(n, t, d) {
  const cu = tex[n];
  tex[n] = t;
  mac[n] = d;
  [HINH[n], KHOP[n], BUOC[n]] = d ? [bo.HINH_DONG[n], bo.KHOP_DONG[n], bo.BUOC_DONG[n]] : he[n];
  if (cu && cu !== t) cu.dispose();
}
/** Tải một dáng theo mùa đang mặc. goc: số liệu bộ thường. Thiếu hình mùa đông thì mặc đồ thường. */
export async function taiDo(n, goc) {
  he[n] ??= [goc, KHOP[n], BUOC[n]];
  let d = coDong(n) && dong,
    t;
  try {
    t = await taiHinh(duong(n, d));
  } catch (e) {
    if (!d) throw e;
    d = false;
    t = await taiHinh(duong(n, false));
  }
  ghi(n, t, d);
  if (d !== (coDong(n) && dong)) void thay();
}
/** Tải xong cả bộ rồi mới thay một lượt, không để người áo ấm đứng cạnh người áo mỏng. Tải hỏng thì lát nữa thử lại. */
async function thay() {
  const l = ++luot,
    d = dong,
    lai = () =>
      setTimeout(() => {
        if (l === luot) void thay();
      }, 20000);
  if (d)
    try {
      await layBo();
    } catch {
      return void lai();
    }
  const ds = Object.keys(tex).filter((n) => coDong(n) && mac[n] !== d),
    moi = [];
  for (let i = 0; i < ds.length && l === luot; i += 4)
    await Promise.all(
      ds.slice(i, i + 4).map(async (n) => {
        try {
          moi.push([n, await taiHinh(duong(n, d))]);
        } catch {
          /* giữ bộ đang mặc */
        }
      }),
    );
  if (l !== luot) {
    moi.forEach(([, t]) => t.dispose());
    return;
  }
  for (const [n, t] of moi) ghi(n, t, d);
  if (moi.length < ds.length) lai();
}
/** Gọi trước khi tải người: trại đang giữa đông thì mặc áo ấm ngay từ đầu. */
export async function macSan(d) {
  if (d)
    try {
      await layBo();
      dong = d;
    } catch {
      /* mac() sẽ thử lại */
    }
}
/** Gọi mỗi khung hình; chỉ làm việc khi mùa đổi. */
export function macDo(d) {
  if (d !== dong) {
    dong = d;
    void thay();
  }
}
/** Chiều cuối mùa: cho trình duyệt tải sẵn bộ của ngày mai, sáng ra thay được ngay. */
export async function soanDo(d) {
  if (d === dong || sanCho === d) return;
  sanCho = d;
  try {
    await layBo();
  } catch {
    sanCho = null;
    return;
  }
  for (const n of Object.keys(tex)) if (coDong(n)) new Image().src = duong(n, d);
}
