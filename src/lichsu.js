// Hoàn tác và làm lại trong chế độ Xây. Luật thuần: mỗi bước nhớ đồ đạc đã đổi ra sao, lùi lại thì đồ về đúng chỗ,
// Sickle và món trong khay trả đúng bằng phần đã bỏ ra, không lời không lỗ.
// Chỉ ghi phần chênh, không chép đè số Sickle: đang xây mà cú mang thư có tiền tới thì hoàn tác không đụng vào phần đó.
// Sổ đếm đời trại (s.dem) không lùi, máy chủ dựa vào đó.
import { ITEMS, themMua } from './rules.js';

/** Nhớ nhiều nhất bấy nhiêu bước trong một lần mở Xây. */
export const BUOC_MAX = 60;
export const lichMoi = () => ({ s: null, lui: [], toi: [], mo: null });
export const xoaLich = (l) => {
  l.s = null;
  l.lui = [];
  l.toi = [];
  l.mo = null;
};
const chup = (s) => ({
  xu: s.xu,
  viec: s.viec ?? 0,
  don: s.order,
  co: { ...s.co },
  mua: { ...s.coMua },
  plots: s.plots.slice(),
  do: s.do.slice(),
  cho: new Map([...s.plots, ...s.do].map((o) => [o, [o.i, o.j, o.r]])),
});
const chenh = (a, b) => {
  const d = {};
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const n = (b[k] ?? 0) - (a[k] ?? 0);
    if (n) d[k] = n;
  }
  return d;
};
const giong = (a, b) => a.length === b.length && a.every((o, n) => o === b[n]);
/** Bắt đầu một bước. Đang dở một bước lớn hơn (một đường rải) thì nhập chung vào bước đó. */
export function moBuoc(l, s) {
  if (l.s !== s) {
    xoaLich(l);
    l.s = s;
  }
  if (l.mo) return false;
  l.mo = chup(s);
  return true;
}
/** Xong một bước: so với lúc mở, có đổi thì ghi vào sổ. ten: gọi tên bước khi kể lại, bỏ trống thì tự đặt. */
export function dongBuoc(l, s, ten) {
  const a = l.mo;
  l.mo = null;
  if (!a || l.s !== s) return null;
  const doi = [];
  for (const o of [...s.plots, ...s.do]) {
    const q = a.cho.get(o);
    if (q && (q[0] !== o.i || q[1] !== o.j || (q[2] ?? 0) !== (o.r ?? 0))) doi.push([o, q, [o.i, o.j, o.r]]);
  }
  const b = {
    doi,
    xu: s.xu - a.xu,
    viec: s.order === a.don ? (s.viec ?? 0) - a.viec : 0,
    don: a.don,
    co: chenh(a.co, s.co),
    mua: chenh(a.mua, s.coMua ?? {}),
    plots: giong(a.plots, s.plots) ? null : [a.plots, s.plots.slice()],
    do: giong(a.do, s.do) ? null : [a.do, s.do.slice()],
  };
  if (!doi.length && !b.plots && !b.do) return null;
  b.ten = ten ?? tenBuoc(b);
  l.lui.push(b);
  if (l.lui.length > BUOC_MAX) l.lui.shift();
  l.toi = [];
  return b;
}
const nho = (k) =>
    /^(Hang|Bản Đồ Đạo Tặc)/.test(ITEMS[k].vi) ? ITEMS[k].vi : ITEMS[k].vi.replace(/^./, (c) => c.toLowerCase()),
  ten1 = (L) => {
    const K = new Set(L.map((o) => o.k ?? 'luong'));
    return K.size === 1 ? `${L.length > 1 ? `${L.length} ` : ''}${nho([...K][0])}` : `${L.length} món`;
  };
/** Đồ thêm vào và đồ bớt đi của một bước. */
export const themBot = (b) => {
  const t = [],
    m = [];
  for (const q of [b.plots, b.do])
    if (q) {
      const A = new Set(q[0]),
        B = new Set(q[1]);
      t.push(...q[1].filter((o) => !A.has(o)));
      m.push(...q[0].filter((o) => !B.has(o)));
    }
  return [t, m];
};
function tenBuoc(b) {
  const [t, m] = themBot(b);
  if (t.length && !m.length && !b.doi.length) return `dựng ${ten1(t)}`;
  if (m.length && !t.length && !b.doi.length) return `${b.xu > 0 ? 'bán' : 'cất'} ${ten1(m)}`;
  if (b.doi.length && !t.length && !m.length)
    return `${b.doi.length === 1 && b.doi[0][1][0] === b.doi[0][2][0] && b.doi[0][1][1] === b.doi[0][2][1] ? 'xoay' : 'dời'} ${ten1(b.doi.map(([o]) => o))}`;
  return 'bày lại đồ';
}
/**
 * Áp một bước theo chiều c (-1: lùi, 1: làm lại). Trả về '' nếu xong, hoặc lý do: 'xu' thiếu Sickle, 'khac' trại đã
 * đổi.
 */
function ap(s, b, c) {
  const tu = c < 0 ? 1 : 0,
    toi = 1 - tu;
  if ((b.plots && !giong(s.plots, b.plots[tu])) || (b.do && !giong(s.do, b.do[tu]))) return 'khac';
  const con = new Set([...s.plots, ...s.do]);
  for (const [o, ...q] of b.doi) {
    const [i, j, r] = q[tu];
    if (!con.has(o) || o.i !== i || o.j !== j || (o.r ?? 0) !== (r ?? 0)) return 'khac';
  }
  for (const [k, n] of Object.entries(b.co)) if ((s.co[k] ?? 0) + c * n < 0) return 'khac';
  for (const [k, n] of Object.entries(b.mua)) if ((s.coMua?.[k] ?? 0) + c * n < 0) return 'khac';
  if (s.xu + c * b.xu < 0) return 'xu';
  s.xu += c * b.xu;
  for (const [k, n] of Object.entries(b.co)) s.co[k] = (s.co[k] ?? 0) + c * n;
  for (const [k, n] of Object.entries(b.mua)) themMua(s, k, c * n);
  if (b.plots) s.plots.splice(0, s.plots.length, ...b.plots[toi]);
  if (b.do) s.do.splice(0, s.do.length, ...b.do[toi]);
  for (const [o, ...q] of b.doi) {
    [o.i, o.j] = q[toi];
    if (q[toi][2] !== undefined) o.r = q[toi][2];
  }
  if (s.order === b.don && b.viec) s.viec = Math.max(0, (s.viec ?? 0) + c * b.viec);
  return '';
}
const di = (l, s, a, b, c) => {
  if (l.s !== s) xoaLich(l);
  const q = l[a].at(-1);
  if (!q) return { loi: 'het' };
  const loi = ap(s, q, c);
  if (loi === 'khac') xoaLich(l);
  if (loi) return { loi };
  l[a].pop();
  l[b].push(q);
  return { buoc: q, xu: c * q.xu };
};
/** Lùi một bước. Trả về { buoc, xu: Sickle nhận lại hay trả lại } hoặc { loi }. */
export const hoanTac = (l, s) => di(l, s, 'lui', 'toi', -1);
export const lamLai = (l, s) => di(l, s, 'toi', 'lui', 1);
