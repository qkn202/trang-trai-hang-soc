// Nút "Chọn quà khác" và khay chọn trong tờ đơn: nhường Sickle để lấy nguyên liệu (laynl.js) hoặc món quà riêng của đơn
// (haicach.js). g: những thứ bảng đơn cho mượn.
import { layQua, quaDon } from './haicach.js';
import { GIONG } from './laigiong.js';
import { dangThieu, dsLay, xongO, xuO } from './laynl.js';
import { laNl, tenBep } from './bepluat.js';
import { mocKe, timCua } from './than.js';
import { GOODS, has, tenNho } from './rules.js';
const thuong = (t) => t.replace(/^./, (c) => c.toLowerCase());
export function taoHaiCach(g) {
  const ten = (w) => g.ten(w).replace(/^Bác/, 'bác'),
    chu = (q) =>
      q.loai === 'tim'
        ? `${q.n} tim của ${ten(q.w)}`
        : q.loai === 'phan'
          ? `1 phấn ${thuong(GIONG[q.id][2])}`
          : `${q.n} ${tenNho(q.k)}`;
  const hinh = (q) =>
    q.loai === 'tim'
      ? g.TIM
      : q.loai === 'mon'
        ? g.hinh(`x-${q.k}`)
        : `<i class="phanGiong" style="--c:${GIONG[q.id][3]}" aria-hidden="true"></i>`;
  const tenNl = (k) => (laNl(k) ? tenBep(k) : GOODS[k]);
  /** Một thẻ trong khay chọn. */
  const the = (nut, h, so, tenMon, nho, noi) =>
    `<button class="theNl${nho ? ' can' : ''}" ${nut} aria-label="Giao việc này, lấy ${noi} thay Sickle">${h}<b>${so}</b><span>${tenMon}</span>${nho ? `<small>${nho}</small>` : ''}</button>`;
  return {
    chu,
    quaDon,
    tenNl,
    coChon: (s, o, i) => xongO(s, i) && (dsLay(s, i).length > 0 || !!(o && quaDon(s, o))),
    /** Nút mở khay chọn của việc i (-1 là việc chính, 'lon' là đơn lớn sáng nay), chỉ hiện khi đã xong việc. */
    nut(s, o, i, rong = '', mo = false) {
      return this.coChon(s, o, i)
        ? `<button class="layQua ${rong}" data-chon="${i}" aria-expanded="${mo}" aria-label="${mo ? 'Cất khay chọn quà' : 'Chọn nguyên liệu hay quà khác thay Sickle'}"><span>${mo ? 'Cất lại' : rong ? 'Chọn quà khác thay Sickle' : 'Quà khác'}</span></button>`
        : '';
    },
    /** Khay chọn: ba nguyên liệu ngẫu nhiên của việc này, món kho đang thiếu đứng đầu; quà riêng của đơn nằm dưới. */
    khay(s, o, i) {
      const q = o && i !== 'lon' ? quaDon(s, o) : null,
        thieu = dangThieu(s, i),
        L = dsLay(s, i).sort((a, b) => !!thieu[b[0]] - !!thieu[a[0]]),
        ba = L.map(([k, n]) =>
          the(
            `data-nl="${k}"`,
            g.hinh(k),
            `${n}`,
            tenNl(k),
            thieu[k] ? `đang thiếu&nbsp;${thieu[k]}` : '',
            `${n} ${tenNl(k)}`,
          ),
        ).join(''),
        qua = q
          ? `<button class="layQua wide" data-nl="qua" aria-label="Giao việc này, lấy ${chu(q)} thay Sickle">${hinh(q)}<span>${ba ? 'Hoặc lấy' : 'Lấy'} ${chu(q)}</span></button>`
          : '',
        dau = L.length > 1 ? `lấy một trong ${L.length === 2 ? 'hai' : 'ba'} món này` : 'lấy món này';
      return `<div class="khayNl" data-khay="${i}" role="group" aria-label="Chọn quà thay Sickle"><p>Nhường ${xuO(s, i)} Sickle, ${dau}:</p>${ba ? `<div class="luoiNl">${ba}</div>` : ''}${qua}</div>`;
    },
    /** Chưa đủ hàng thì chỉ nói trước món quà riêng của đơn. */
    noi(s, o) {
      const q = quaDon(s, o);
      return q && !has(s, o.need)
        ? `<small class="hoacLay">Hoặc lấy ${chu(q)} hay nguyên liệu, thay Sickle</small>`
        : '';
    },
    /** Lần đầu có việc chọn quà được thì giải thích một câu, tới khi đóng bảng. */
    gioi(s) {
      if (s.haiCach || ![-1, ...(s.cho ?? []).keys()].some((i) => xongO(s, i) && dsLay(s, i).length)) return '';
      return '<p class="nhoDep" id="gioiLay">Xong việc nào bạn cũng được chọn: nhận Sickle như cũ, hoặc bấm nút viền đỏ để chọn một trong ba nguyên liệu.</p>';
    },
    /** Giao và lấy quà. Trả về { r, cau }: cau là câu báo đã được gì, null là chưa giao được. */
    lay(s, i) {
      const r = layQua(s, i);
      if (!r) return null;
      const { q } = r,
        p = r.phan;
      return {
        r,
        cau:
          q.loai === 'tim'
            ? `quý bạn thêm ${q.n} tim, được ${timCua(s, q.w)} trên ${mocKe(s, q.w)}.`
            : p
              ? `gửi ${chu(q)}, được ${p.n} trên ${p.can}.${p.du ? ' Gieo luống mới là nảy giống lạ.' : ''}`
              : `gửi ${chu(q)}, đã cất trong khay Xây.`,
      };
    },
  };
}
