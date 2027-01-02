// Thẻ Thành tựu trong Sổ trại: đường mốc quà, danh hiệu, mấy việc sắp đạt, rồi từng nhóm thành tựu. Chỉ vẽ và nối nút,
// luật ở thanhtuu.js. Nạp khi mở thẻ lần đầu.
import {
  BAC,
  BM,
  DS_BM,
  MOC_TT,
  NHOM_TT,
  TONG_HUY,
  TT,
  DS_TT,
  choTt,
  danhHieu,
  deoDanh,
  dsDanh,
  loiTt,
  mocTt,
  nhanBac,
  nhanHet,
  nhanMocTt,
  nhanTt,
  sapDat,
  soHuy,
  tenDanh,
  tenMocTt,
  xemTt,
} from './thanhtuu.js';
import { MAU, mauDat } from './ao.js';

const so = (n) => Math.round(n).toLocaleString('vi-VN'),
  LOP = ['', 'hDong', 'hBac', 'hVang'];
/** Huy chương tròn: vòng kim loại theo bậc ôm lấy hình của thành tựu. */
const huy = (g, hinh, bac, lop = '') => `<span class="huy ${LOP[bac]} ${lop}">${g.hinh(hinh)}</span>`;
const tenQuaMoc = (q) => tenMocTt(q, q.mau ? mauDat('u', q.mau).toLowerCase() : '');
const hinhMoc = (g, q) =>
  q.co
    ? g.hinh(`x-${Object.keys(q.co)[0]}`)
    : q.mau
      ? `<i class="odau" style="--c:${MAU.m[`u${q.mau}`][1]}"></i>`
      : `<span class="huy ${LOP[q.khung]} rong"></span>`;

/** Một hàng thành tựu. Có bậc chưa nhận thì cả hàng là nút Nhận. */
function hang(g, id) {
  const s = g.S,
    t = TT[id],
    x = xemTt(s, id),
    cho = x.bac > x.nhan,
    het = x.nhan >= 3;
  const ba = BAC.map((_, i) => `<i class="${i < x.nhan ? LOP[i + 1] : ''}"></i>`).join('');
  return `<${cho ? 'button' : 'div'} class="row tt ${cho ? 'cho' : het ? 'het' : ''}" data-tt="${id}">${huy(g, t.hinh, cho ? x.bac : x.nhan)}<span><b>${t.ten}</b><small>${cho ? `Đã đạt bậc ${BAC[x.bac - 1]}` : loiTt(id, x.bac)}</small>${cho || het ? '' : `<i class="vach" style="--k:${(x.k * 100).toFixed(0)}%"></i>`}</span><em>${cho ? 'Nhận' : het ? 'Đủ bậc' : `${so(x.n)}/${so(x.can)}`}<span class="baBac" role="img" aria-label="Đã nhận ${x.nhan} trên 3 bậc">${ba}</span></em></${cho ? 'button' : 'div'}>`;
}
const hangBm = (g, id) => {
  const co = g.S.tt?.bm.includes(id),
    b = BM[id];
  return `<div class="row tt ${co ? 'het' : 'kin'}">${huy(g, co ? b.hinh : 'cu', co ? 3 : 0, co ? 'bm' : 'kin')}<span><b>${co ? b.ten : 'Chưa ai kể'}</b><small>${co ? b.xong : b.goi}</small></span>${co ? '<em>Đã gặp</em>' : ''}</div>`;
};
/** Nội dung thẻ. g: sổ trại (SoTrai). */
export function theTt(g) {
  const s = g.S,
    n = soHuy(s),
    m = mocTt(s),
    cho = choTt(s),
    soCho = cho.reduce((a, id) => a + xemTt(s, id).bac - nhanTt(s, id), 0),
    truoc = m?.i ? MOC_TT[m.i - 1][0] : 0,
    danh = danhHieu(s),
    L = dsDanh(s).length,
    gan = sapDat(s);
  const nhom = Object.entries(NHOM_TT)
    .map(([k, ten]) => {
      const ds = k === 'bm' ? DS_BM : DS_TT.filter((id) => TT[id].nhom === k),
        co = k === 'bm' ? (s.tt?.bm.length ?? 0) : ds.reduce((a, id) => a + nhanTt(s, id), 0),
        tong = k === 'bm' ? ds.length : ds.length * 3,
        cham = k !== 'bm' && ds.some((id) => cho.includes(id));
      return `<details class="ngan" data-ngan="tt-${k}" ${g.moNgan[`tt-${k}`] ? 'open' : ''}><summary><span><b>${ten}</b><small>${co} trên ${tong} huy chương</small></span>${cham ? '<i class="chamDo" role="img" aria-label="Có huy chương chờ nhận"></i>' : ''}</summary><div>${ds.map((id) => (k === 'bm' ? hangBm(g, id) : hang(g, id))).join('')}</div></details>`;
    })
    .join('');
  return `<section class="tuHuy"><div class="dauHuy"><b>${n}</b><span>trên ${TONG_HUY} huy chương</span></div>
    ${
      m
        ? `<div class="duongMoc"><i class="vach" style="--k:${Math.min(100, ((n - truoc) / (m.can - truoc)) * 100).toFixed(0)}%"></i></div><${m.du ? 'button' : 'div'} class="row mocHuy ${m.du ? 'cho' : ''}" ${m.du ? 'data-moc' : ''}><span class="hinhMoc">${hinhMoc(g, m.qua)}</span><span><b>${tenQuaMoc(m.qua)}</b><small>${m.du ? 'Đủ huy chương rồi' : `Quà ở mốc ${m.can} huy chương, còn ${m.can - n}`}</small></span><em>${m.du ? 'Nhận' : `${n}/${m.can}`}</em></${m.du ? 'button' : 'div'}>`
        : '<p class="phu">Bạn đã nhận hết quà ở mọi mốc.</p>'
    }
    <button class="row dt danhHang" data-danh ${L ? '' : 'disabled'}>${huy(g, 'x-bien', danh ? 3 : 0)}<span><b>${danh || 'Chưa đeo danh hiệu'}</b><small>${L ? `Có ${L} danh hiệu, bạn bè sang thăm sẽ thấy` : 'Đạt bậc Vàng một thành tựu thì được một danh hiệu'}</small></span>${L ? '<em>Chọn</em>' : ''}</button></section>
    ${
      soCho
        ? `<section class="ngan lam"><h3><b>Chờ bạn nhận</b><i class="soViec">${soCho}</i></h3>${cho
            .slice(0, 3)
            .map((id) => hang(g, id))
            .join(
              '',
            )}${cho.length > 1 ? `<button class="go wide" data-het>Nhận cả ${soCho} huy chương</button>` : ''}</section>`
        : ''
    }
    ${gan.length ? `<h3 class="tieu">Sắp đạt</h3>${gan.map((id) => hang(g, id)).join('')}` : ''}
    <h3 class="tieu">Tất cả</h3>${nhom}`;
}
/** Nối nút của thẻ. */
export function noiTt(b, g) {
  const lai = () => {
      g.g.luu();
      const o = g.g.sheet.querySelector('#sheetBody') ?? g.g.sheet,
        y = o.scrollTop,
        y2 = g.g.sheet.scrollTop,
        tt = document.activeElement?.dataset?.tt;
      g.mo('tt');
      (
        o.querySelector(`button[data-tt="${tt}"]`) ?? o.querySelector('button[data-moc], button[data-tt], [data-danh]')
      )?.focus({
        preventScroll: true,
      });
      o.scrollTop = y;
      g.g.sheet.scrollTop = y2;
    },
    mung = (n, loi) => {
      g.g.snd.win();
      g.g.khoeHuy?.();
      g.g.hint(loi ?? `Thêm ${n} huy chương vào tủ!`, 3);
    };
  b.querySelectorAll('button[data-tt]').forEach((x) => {
    x.onclick = () => {
      const id = x.dataset.tt,
        n = nhanBac(g.S, id);
      if (!n) return g.g.snd.no();
      const vang = nhanTt(g.S, id) >= 3;
      mung(n, vang ? `Bậc Vàng! Bạn được danh hiệu ${tenDanh(id)}.` : undefined);
      lai();
    };
  });
  const het = b.querySelector('[data-het]');
  if (het)
    het.onclick = () => {
      mung(nhanHet(g.S));
      lai();
    };
  const moc = b.querySelector('[data-moc]');
  if (moc)
    moc.onclick = () => {
      const q = nhanMocTt(g.S);
      if (!q) return g.g.snd.no();
      g.g.snd.big?.();
      mung(
        0,
        q.co
          ? `${tenQuaMoc(q)} đã vào khay Xây.`
          : q.mau
            ? `${tenQuaMoc(q)} đã vào bảng Đổi màu của nhà.`
            : `${tenQuaMoc(q)} đã được gắn lên.`,
      );
      lai();
    };
  const d = b.querySelector('[data-danh]');
  if (d) d.onclick = () => chonDanh(g);
}
/** Bảng chọn danh hiệu để đeo. */
function chonDanh(g) {
  const s = g.S,
    deo = s.tt?.deo ?? '',
    L = dsDanh(s);
  g.g.snd.pop();
  g.g.open(
    `<h2>Danh hiệu</h2><p>Chọn một danh hiệu để đeo. Bạn bè thấy nó cạnh tên trại của bạn.</p><div class="dsDanh" role="group" aria-label="Danh hiệu">${['', ...L].map((id) => `<button data-deo="${id}" aria-pressed="${id === deo}">${id ? tenDanh(id) : 'Không đeo'}</button>`).join('')}</div><button class="plain" data-ve>Về tủ huy chương</button>`,
    (b) => {
      b.querySelectorAll('[data-deo]').forEach((x) => {
        x.onclick = () => {
          deoDanh(s, x.dataset.deo);
          g.g.snd.tick();
          g.g.luu();
          b.querySelectorAll('[data-deo]').forEach((y) => y.setAttribute('aria-pressed', y === x));
        };
      });
      b.querySelector('[data-ve]').onclick = () => g.mo('tt');
    },
  );
}
