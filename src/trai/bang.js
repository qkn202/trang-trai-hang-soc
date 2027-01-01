// Mở bảng giấy, dẫn tới chỗ làm ra một món
import * as R from '../rules.js';
import * as BEP from '../bepluat.js';
import { SPOT } from '../world.js';
import { DemGio } from '../demgio.js';
import { demMo } from '../baocao.js';
import { chung, goi } from './chung.js';
import { $, S } from './trangthai.js';
import { field, cow, gioNay, datMoi, snd } from './canh.js';
import { view } from './mayquay.js';
import { pic, hint } from './giaodien.js';
import { cayGan, sheet } from './bongbong.js';

export function open(html, wire) {
  $('#sheetBody').innerHTML = `<button class="x" aria-label="Đóng">×</button>${html}`;
  $('#sheetBody .x').onclick = () => sheet.close();
  wire?.($('#sheetBody'));
  if (!sheet.open) {
    sheet.showModal();
    snd.giay();
  }
  demMo($('#sheetBody h2')?.textContent.replace(/\d+/g, '').trim().slice(0, 24) || 'bảng');
  sheet.scrollTop = 0;
}
/* cuộn xuống thì hàng thẻ của Sổ trại dính lên đầu bảng, bảng khác thì có dải giấy che sau nút đóng */
sheet.addEventListener(
  'scroll',
  () => sheet.classList.toggle('cuon', sheet.scrollTop > ($('#sheetBody .theSo') ? 46 : 16)),
  { passive: true },
);
sheet.addEventListener('click', (e) => {
  if (e.target === sheet) sheet.close();
  const n = e.target.closest?.('[data-chi]');
  if (n) {
    snd.start();
    snd.pop();
    chiDuong(n.dataset.chi);
  }
});
/** Món của truyện không có chỗ đứng vì sân kín: nằm trong khay Xây, nhắc một lần mỗi lượt mở trại. */
const CAU_KHAY = {
    vac: 'Sân hết chỗ, cái vạc nằm trong khay Xây. Dọn một chỗ trống rồi đặt nhé.',
    chuongcuu: 'Sân hết chỗ, bãi cừu nằm trong khay Xây. Dọn một chỗ trống rồi đặt nhé.',
    que: 'Sân hết chỗ, ghế đan nằm trong khay Xây. Dọn một chỗ trống rồi đặt nhé.',
  },
  daNhacKhay = new Set();
export function nhacKhay() {
  const k = Object.keys(CAU_KHAY).find((q) => R.stock(S, q) > 0 && !daNhacKhay.has(q));
  if (!k || !chung.san || chung.dang || chung.khach || view.film || sheet.open || goi.xay.on || chung.hintT > 0) return;
  daNhacKhay.add(k);
  hint(CAU_KHAY[k], 7);
}
/**
 * Dẫn người chơi tới chỗ làm ra món k: hạt thì cầm sẵn trên tay, món nấu thì mở lò, còn lại đưa máy quay tới con vật
 * hay cái cây.
 */
function chiDuong(k) {
  if (BEP.laMon(k) || BEP.laNl(k)) {
    void goi.hogBang.moBep(k);
    return;
  }
  const o = R.RECIPES[k] && (R.RECIPES[k].o ?? 'oven'),
    cat = k === 'len' ? 'chuongcuu' : o;
  if (CAU_KHAY[cat] && R.stock(S, cat) > 0) {
    sheet.close();
    goi.xay.open();
    hint(CAU_KHAY[cat], 6);
    return;
  }
  if (o && (o !== 'vac' || S.do.some((q) => q.k === 'vac'))) {
    goi.openOven(o);
    const d = $('#sheetBody').querySelector(`[data-k="${k}"]`)?.closest('.row');
    if (d) {
      d.scrollIntoView({ block: 'nearest' });
      d.classList.add('vuaGiao');
    }
    return;
  }
  sheet.close();
  const T = R.GOODS[k];
  if (R.CROPS[k]) {
    const chin = S.plots.findIndex((p) => p.crop === k && p.g >= 1),
      lon = S.plots.findIndex((p) => p.crop === k),
      trong = S.plots.findIndex((p) => !p.crop),
      i = chin >= 0 ? chin : trong >= 0 ? trong : lon,
      f = field.plots[i];
    if (chin < 0 && trong >= 0 && chung.seed !== k) {
      $(`#tray [data-seed="${k}"]`)?.click();
      $(`#tray [data-seed="${k}"]`)?.scrollIntoView({ block: 'nearest', inline: 'center' });
    }
    if (f && !goi.luongTrong(i)) goi.nhinToi(f.x, f.z);
    hint(
      chin >= 0
        ? `Có ${T} chín sẵn rồi, quét ngang luống để gặt.`
        : trong >= 0
          ? `Đã cầm hạt ${R.CROPS[k].vi.toLowerCase()} trên tay. Quét qua đất trống để gieo.`
          : lon >= 0
            ? `${R.CROPS[k].vi} đang lớn, ${goi.conCay(lon)}.${goi.chuGiup('luong', lon)}`
            : `Luống nào cũng đang bận. Gặt xong thì gieo ${R.CROPS[k].vi.toLowerCase()} nhé.`,
      5,
    );
    return;
  }
  const cay = k === 'tao' ? (cayGan() ?? S.do.find((q) => q.k === 'cay')) : null,
    chuong = S.do.find((q) => q.k === 'chuongcuu'),
    C = {
      sua: [cow.pos.x, cow.pos.z, 'Cho bò Cúc ăn đậu, lát sau chạm vào là vắt được sữa.'],
      trung: [SPOT.ga.x, SPOT.ga.z, 'Rải lúa mì cho gà Dậu và hai cô bạn, trứng đẻ ngay trong chuồng.'],
      tao: cay
        ? [
            ...R.center(R.ITEMS.cay, cay),
            R.cayChin(S, cay)
              ? 'Táo chín rồi, chạm vào cây để hái.'
              : 'Táo chưa chín. Cây nào đỏ quả thì chạm vào để hái.',
          ]
        : [0, 0, 'Trồng một cây táo trong khay Xây trước đã nhé.'],
      len: chuong ? [...R.center(R.ITEMS.chuongcuu, chuong), 'Cho cừu Ba Dư ăn lúa mì, lông dày rồi thì xén.'] : null,
    }[k];
  if (!C) {
    hint(`Kho đang thiếu ${T}.`, 3);
    return;
  }
  goi.nhinToi(C[0], C[1]);
  hint(C[2], 5);
}

/** Chỗ đứng trong trại của một việc đang chạy, để treo thẻ giờ và để đưa máy quay tới. */
export function choViec(v) {
  if (v.noi === 'luong') {
    const f = field.plots[v.i];
    return f ? [f.x, 0.25, f.z] : null;
  }
  if (v.noi === 'bo') return [cow.pos.x, 1.7, cow.pos.z];
  if (v.noi === 'ga') return [SPOT.ga.x, 1.6, SPOT.ga.z];
  if (v.noi === 'cuu') return datMoi.tamCuu();
  if (v.noi === 'tao') {
    const o = S.do.find((q) => q.k === 'cay' && !R.cayChin(S, q)) ?? S.do.find((q) => q.k === 'cay'),
      c = o && R.center(R.ITEMS.cay, o);
    return c ? [c[0], 2.2, c[1]] : null;
  }
  if (v.noi === 'tho') {
    const c = datMoi.xayO;
    return c ? [c[0], 2.4, c[1]] : null;
  }
  const c = SPOT[v.noi];
  return c ? [c.x, v.noi === 'oven' ? 1.6 : 1.5, c.z] : null;
}
export const demGio = new DemGio({
  xa: () => view.zoom < 0.86,
  luong: (i) => [field.plots[i].x, field.plots[i].z],
  get S() {
    return () => S;
  },
  pic,
  cho: choViec,
  toi: (v) => {
    const c = choViec(v);
    if (c) goi.nhinToi(c[0], c[2], 1.15);
  },
  open,
  sheet,
  snd,
  gio: () => gioNay(),
  ranh: () => chung.hintT <= 0,
  doiNhip: () => {
    snd.win();
    hint('Đủ trò rồi, cả nhà ai cũng có việc riêng. Trại chạy theo nhịp thường nhé!', 5);
  },
});
