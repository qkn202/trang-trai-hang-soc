// Sinh vật huyền bí tới trại ở: con nào cũng bước ra từ một chuyện đã kể từ trước. Chỉ có con số và luật, chữ kể chuyện
// nằm ở thulachu.js.
// Hàm thuần để máy chủ tính lại được. Không con nào cho Sickle: cho ăn thì mất hàng, quà là đồ bày sân.
// Bản lưu: s.sv = { ngay: ngày gần nhất có con mới tới, con: { id: [số bữa đã ăn, ngày ăn gần nhất, số cảnh đã xem] }
// }.
import { capMo } from './cap.js';
import { buocCuoi } from './chuongbon.js';
import { buoc5 } from './hogluat.js';
import { STORY, coKhu, dem, stock } from './rules.js';

const nguyen = (v) => Math.max(0, Math.floor(Number(v) || 0));
/** Cảnh thứ mấy cần ăn mấy bữa: cảnh đầu là lúc nó tới. */
const BUA_CANH = [0, 2, 5];
/**
 * an: món nó ăn mỗi ngày một lần. khi: lúc nào thì tới. can: nói cho người chơi biết còn thiếu gì. tang: quà của cảnh
 * hai và cảnh ba. cuoi: điều kiện riêng của cảnh ba.
 */
export const THU = [
  {
    id: 'arnold',
    ten: 'Arnold',
    loai: 'Lùng nhùng tí hon',
    who: 'ginny',
    an: ['banh', 1],
    khi: (s) => capMo(s) >= 7,
    moi: 'Fred và George giấu thứ gì biết kêu rừ rừ.',
    can: () => 'Trại lên cấp 7 thì gặp',
    tang: [
      ['hoa', 2],
      ['bon', 1],
    ],
  },
  {
    id: 'nauy',
    ten: 'Na Uy',
    loai: 'Gà có vảy',
    who: 'hagrid',
    an: ['lua', 3],
    khi: (s) => !!s.vat?.nghe?.includes('trung4'),
    moi: 'Bác Hagrid ủ một quả trứng ấm lạ thường.',
    can: () => 'Nghe hết chuyện quả trứng của bác Hagrid',
    tang: [
      ['raotrang', 3],
      ['den', 1],
    ],
  },
  {
    id: 'rong',
    ten: 'Bé rồng',
    loai: 'Rồng con của Charlie',
    who: 'charlie',
    an: ['bi', 2],
    khi: (s) => capMo(s) >= 11,
    moi: 'Có bóng cánh lượn qua đồi, kèm tiếng hắt hơi.',
    can: () => 'Trại lên cấp 11 thì gặp',
    tang: [
      ['dagach', 4],
      ['bi', 1],
    ],
  },
  {
    id: 'bangma',
    ten: 'Buckbeak',
    loai: 'Chim ưng ngựa',
    who: 'hagrid',
    an: ['tao', 2],
    khi: (s) => capMo(s) >= 13,
    moi: 'Con chim ưng ngựa của bác Hagrid biếng ăn.',
    can: () => 'Trại lên cấp 13 thì gặp',
    tang: [
      ['ghe', 1],
      ['bon', 2],
    ],
    cuoi: (s) => buocCuoi(s) >= 9,
    doi: 'sau đám cưới của Bill',
  },
  {
    id: 'niffler',
    ten: 'Niffler',
    loai: 'Kẻ mê đồ sáng',
    who: 'bill',
    an: ['nhay', 2],
    khi: (s) => buocCuoi(s) >= 3,
    moi: 'Nhà cứ mất thìa. Percy mất cả huy hiệu.',
    can: () => 'Giúp Bill xong ba chặng đám cưới',
    tang: [
      ['dagach', 4],
      ['den', 1],
    ],
    cuoi: (s) => buocCuoi(s) >= 9,
    doi: 'sau đám cưới của Bill',
  },
  {
    id: 'vongma',
    ten: 'Vong mã',
    loai: 'Con ngựa ít người thấy',
    who: 'luna',
    an: ['trung', 2],
    khi: (s) => capMo(s) >= 17,
    moi: 'Xe hàng Hẻm Xéo chạy về mà chẳng thấy ai kéo.',
    can: () => 'Trại lên cấp 17 thì gặp',
    tang: [
      ['den', 1],
      ['hoa', 3],
    ],
  },
  {
    id: 'kylan',
    ten: 'Kỳ lân',
    loai: 'Đứa nhỏ bìa rừng',
    who: 'hagrid',
    an: ['dau', 3],
    khi: (s) => coKhu(s, 'rung'),
    moi: 'Mấy đứa nhỏ ngoài bìa rừng chỉ chịu ăn đậu.',
    can: () => 'Mở khu Bìa rừng',
    tang: [
      ['hoa', 3],
      ['bon', 2],
    ],
  },
];
export const thuCua = (id) => THU.find((c) => c.id === id);
const ngay = (s) => (s.that ? s.that.ngay : s.day),
  so = (s, id) => s.sv?.con?.[id];
export const thuMo = (s) => s.story >= STORY.length;
export const coThu = (s, id) => !!so(s, id);
export const soThu = (s) => THU.filter((c) => coThu(s, c.id)).length;
const buaThu = (s, id) => nguyen(so(s, id)?.[0]);
/** Đã xem mấy cảnh của nó, cũng là số tim. */
export const canhThu = (s, id) => nguyen(so(s, id)?.[2]);
/** Con đang muốn tới trại. Mỗi ngày nhiều nhất một con. */
export const thuDen = (s) =>
  thuMo(s) && s.sv?.ngay !== ngay(s) ? (THU.find((c) => !coThu(s, c.id) && c.khi(s)) ?? null) : null;
/** Cảnh kế tiếp của một con đang ở trại: { con, i, bua: còn mấy bữa, doi: còn chờ chuyện gì }, null là đã xem đủ. */
export function canhKe(s, id) {
  const c = thuCua(id),
    i = canhThu(s, id);
  if (!c || !i || i >= BUA_CANH.length) return null;
  return {
    con: c,
    i,
    bua: Math.max(0, BUA_CANH[i] - buaThu(s, id)),
    doi: i === 2 && c.cuoi && !c.cuoi(s) ? c.doi : '',
  };
}
/** Cảnh đang chờ xem của mấy con đã ở trại. */
export const chuyenThu = (s) => {
  for (const c of THU) {
    const k = canhKe(s, c.id);
    if (k && !k.bua && !k.doi) return k;
  }
  return null;
};
export function nhanThu(s, id) {
  const c = thuDen(s);
  if (!c || c.id !== id) return null;
  s.sv = { ngay: ngay(s), con: { ...s.sv?.con, [id]: [0, 0, 1] } };
  return c;
}
export function xemThu(s, id) {
  const k = canhKe(s, id);
  if (!k || k.bua || k.doi) return null;
  const [m, n] = k.con.tang[k.i - 1];
  so(s, id)[2] = k.i + 1;
  s.co[m] = stock(s, m) + n;
  return { ...k, qua: [m, n] };
}
/**
 * Bé rồng đang ở đâu: 'trai' trong sân; 'leu' là giấu ở Lều Hét (giữa chương tám); 'xa' là đã về Romania. Về rồi thì cứ
 * ba ngày lại bay sang chơi một ngày.
 */
export const RONG_LEU = 23,
  RONG_VE = 28,
  GHE_NGAY = 3;
export const rongO = (s) =>
  buoc5(s) < RONG_LEU ? 'trai' : buoc5(s) < RONG_VE ? 'leu' : ngay(s) % GHE_NGAY === 0 ? 'trai' : 'xa';
/** Còn mấy ngày nữa nó ghé chơi. */
export const rongGhe = (s) => (rongO(s) === 'xa' ? GHE_NGAY - (ngay(s) % GHE_NGAY) : 0);
/** Hôm nay nó đã ăn chưa. */
export const noThu = (s, id) => so(s, id)?.[1] === ngay(s);
export const duAn = (s, id) => {
  const c = thuCua(id);
  return (
    !!c && coThu(s, id) && !noThu(s, id) && (id !== 'rong' || rongO(s) !== 'xa') && (s.bag[c.an[0]] ?? 0) >= c.an[1]
  );
};
export function choAn(s, id) {
  if (!duAn(s, id)) return false;
  const [g, n] = thuCua(id).an,
    q = so(s, id);
  s.bag[g] -= n;
  q[0] += 1;
  q[1] = ngay(s);
  if (id === 'rong') dem(s, 'rong');
  return true;
}
/** Món k đã được tặng mấy cái nhờ các con vật. */
export const tangThu = (s, k) =>
  THU.reduce(
    (n, c) => n + c.tang.slice(0, Math.max(0, canhThu(s, c.id) - 1)).reduce((m, q) => m + (q[0] === k ? q[1] : 0), 0),
    0,
  );
/** Máy chủ soi. ngayQua: số ngày nhiều nhất có thể đã qua giữa hai bản lưu. */
export function kiemThu(cu, s, ngayQua) {
  if (s.sv === undefined) return cu.sv ? ['di-lui'] : [];
  const C = s.sv?.con;
  if (
    !C ||
    typeof C !== 'object' ||
    Array.isArray(C) ||
    !thuMo(s) ||
    !Number.isInteger(s.sv.ngay) ||
    s.sv.ngay < 0 ||
    s.sv.ngay > ngay(s)
  )
    return ['sinh-vat'];
  if (Object.keys(cu.sv?.con ?? {}).some((id) => !C[id])) return ['di-lui'];
  let moi = 0;
  for (const [id, q] of Object.entries(C)) {
    const c = thuCua(id),
      p = cu.sv?.con?.[id];
    if (
      !c ||
      !c.khi(s) ||
      !Array.isArray(q) ||
      q.length !== 3 ||
      !q.every((v) => Number.isInteger(v) && v >= 0) ||
      q[1] > ngay(s) ||
      q[2] < 1 ||
      q[2] > BUA_CANH.length ||
      q[0] < BUA_CANH[q[2] - 1] ||
      (q[2] === 3 && c.cuoi && !c.cuoi(s))
    )
      return ['sinh-vat'];
    if (p && (q[0] < p[0] || q[2] < p[2])) return ['di-lui'];
    if (q[0] - nguyen(p?.[0]) > ngayQua) return ['sinh-vat'];
    moi += !p;
  }
  return moi > ngayQua ? ['sinh-vat'] : [];
}
