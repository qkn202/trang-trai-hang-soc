// Hội cân của bác Hagrid, sổ cân, sổ chuyện đã qua
import * as R from '../rules.js';
import { diemTuan, mocKe, nenTuan, tuanNay } from '../cantuan.js';
import { chung, goi } from './chung.js';
import { S, datS, doiNhip } from './trangthai.js';
import { icon, field, bits, snd, bay } from './canh.js';
import { view, thaMay } from './mayquay.js';
import { pic, hint, TEN, num } from './giaodien.js';
import { sheet } from './bongbong.js';
import { open } from './bang.js';
import { applyStage } from './nhasoc.js';
import { G, dien } from './diencanh.js';

/* ---- hội cân nông sản: khoe lúc gặt, nhắc lúc chăm, sổ kỷ lục ---- */
const MAU_HUY = ['#c9793f', '#b9c3cc', '#f5b820'];
const huyVe = (n, i) =>
  `<svg viewBox="0 0 30 38" aria-hidden="true" class="${n > i ? 'on' : ''}"><path d="M7 2h7l3 14h-6ZM23 2h-7l-3 14h6Z" fill="${n > i ? '#2f62a8' : '#dcc491'}"/><circle cx="15" cy="25" r="11" fill="${n > i ? MAU_HUY[i] : '#ead7ab'}"/><path d="M15 18.500l2 4.200 4.600.6-3.400 3.200.9 4.600-4.100-2.300-4.100 2.300.9-4.600-3.400-3.200 4.600-.6Z" fill="${n > i ? '#fff4da' : '#dcc491'}"/></svg>`;
export function canThu(p, n) {
  const d = R.diemCan(S, p),
    L = R.nenLam(S, p),
    h = R.huyCua(d),
    w = diemTuan(S, p);
  if (w !== null) {
    const ke = mocKe({ d: w });
    return `Được ${n}. Hội cân tuần: chừng ${w.toLocaleString('vi-VN')} điểm${ke ? `, thêm ${ke[1]} là tới ${ke[0]}. Nên ${nenTuan(S, p)[0] ?? 'gặt sạch một đường'}` : ', cỡ Vàng rồi'}.`;
  }
  return `Được ${n}, nặng chừng ${R.kgCua(p.crop, d)}${h ? `, cỡ ${R.HUY[h - 1][0]}` : ''}.${h < 3 && L[0] ? ` Muốn nặng thêm: ${L[0]}.` : ''}`;
}
export let gatLuc = 0;
/** Mở trang hội cân tuần trong sổ cân. */
export const gTuan = () => Object.assign(Object.create(goi.soTrai.g), { moCan, huyVe }),
  moTuan = () =>
    void import('../cantuanve.js')
      .then((m) => m.moTuan(gTuan()))
      .catch(() => hint('Chưa mở được, thử lại sau nhé.', 3));
/** Mời chọn một trong ba món của phần quà q; đang bận hay mạng hỏng thì quà vẫn nằm chờ ở Hôm nay. */
export const moQuaBa = (q, dau) =>
  void import('../quabave.js')
    .then((m) => {
      if (sheet.open || chung.dang) throw 0;
      snd.win();
      m.moQua(goi.soTrai.g, dau, q);
    })
    .catch(() => hint('Có quà chờ bạn chọn ở sổ trại, thẻ Hôm nay.', 4.5));
export function khoeCan(r, i, px, py, ct) {
  gatLuc = performance.now(); // đang mải gặt thì bác Hagrid đứng chờ
  const c = r.can;
  if (!c) return;
  const kg = R.kgCua(r.crop, c.d),
    at = field.plots[i];
  if (c.moi) {
    setTimeout(() => {
      num(px, py, kg, R.CAN[r.crop][0].toLowerCase());
      hint(`${R.CAN[r.crop][0]} này nặng ${kg}! Bác Hagrid muốn ghi sổ, chạm vào bác nhé.`, 6);
      choXem.can = { at: [at.x, 1.9, at.z], lam: () => moCan(kg, r.crop) };
    }, 620);
    return;
  } // không tự bật bảng: người chơi đang mải gặt
  if (ct)
    void import('../cantuanve.js')
      .then((m) =>
        m.khoe(gTuan(), ct, c.huy > c.huyCu ? 5.2 : 0.9, () => {
          choXem.can = { at: [at.x, 1.9, at.z], lam: moTuan };
        }),
      )
      .catch(() => 0);
  if (c.huy > c.huyCu) {
    setTimeout(() => {
      num(px, py, kg, `Huy chương ${R.HUY[c.huy - 1][0]}!`);
      snd.big();
      goi.buzz(40);
      bits.burst(at.x, 1.3, at.z, 26 + 18 * c.huy, [MAU_HUY[c.huy - 1], '#fff4da', '#2f62a8'], { out: 2.6, up: 4.2 });
    }, 620);
    hint(
      c.bi
        ? 'Bác Hagrid tặng Quả bí giải nhất! Mở Xây để đặt trong vườn.'
        : `${R.CAN[r.crop][0]} nặng ${kg}, được huy chương ${R.HUY[c.huy - 1][0]}!`,
      5,
    );
  } else if (c.cu && c.d > c.cu) setTimeout(() => num(px, py, kg, 'kỷ lục mới'), 620);
}
/** Chuyện vừa có, chờ người chơi tự chạm vào bong bóng để xem. */
export const choXem = { can: null, giong: null },
  moXem1 = (k) => {
    const c = choXem[k];
    choXem[k] = null;
    snd.start();
    snd.pop();
    c?.lam();
  };
/** Sổ cân của bác Hagrid. lan: vừa được cân lần đầu thì bác tự giới thiệu. */
export function moCan(lan, cay) {
  const co = Object.keys(R.CAN).filter((k) => R.coMon(S, k)),
    het = R.demVang(S) === Object.keys(R.CAN).length;
  open(
    `<div class="speaker"><img src="assets/mat-hagrid.webp" alt=""><div><h2>Sổ cân của bác Hagrid</h2><p>${lan ? `${R.CAN[cay][0]} này ${lan}! Để bác ghi sổ. Từ giờ gặt luống nào bác cân luống đó, nặng thì có huy chương.` : het ? 'Giống nào cũng có huy chương Vàng! Bác chưa thấy vườn nào như vườn này.' : 'Nặng hay nhẹ là do tay người chăm. Bấm vào cây đang lớn, bác mách cho.'}</p></div></div>${tuanNay(S) ? '<div class="theSo" role="tablist" aria-label="Sổ cân"><button role="tab" aria-selected="false" data-tuan>Tuần này</button><button role="tab" aria-selected="true">Kỷ lục</button></div>' : '<p class="phu">Từ thứ Bảy tới, mỗi tuần bác chọn một giống để cân. Luống đẹp thì có quà.</p>'}
  ${co
    .map((k) => {
      const d = S.can?.[k] ?? 0,
        h = R.huyCua(d),
        m = R.SEASONS.find((q) => R.hopMua(q, k));
      return `<div class="row canr">${pic(k)}<span><b>${R.CROPS[k].vi}</b><small>${d ? `Kỷ lục ${R.kgCua(k, d)}` : 'Chưa cân lần nào'}</small><small>${h < 3 ? `${R.HUY[h][0]} từ ${R.kgCua(k, R.HUY[h][1])}, nặng nhất vào mùa ${m.vi}` : 'Đủ ba huy chương'}</small></span><i>${[0, 1, 2].map((i) => huyVe(h, i)).join('')}</i></div>`;
    })
    .join('')}
  <details class="chuyen"><summary><b>Làm sao cho nặng cân</b></summary><p><b>Nhiều nhất</b> đất màu mỡ lúc gặt, và tưới đều suốt lúc cây lớn.</p><p><b>Kế đó</b> trồng đúng mùa.</p><p><b>Thêm nữa</b> đổi giống sau mỗi vụ, đặt bù nhìn gần lúa, tổ ong gần cây khác, giếng gần củ nhảy, và gọi mưa thật đẹp lúc cây đang lớn.</p></details><button class="go wide">Đóng</button>`,
    (b) => {
      b.querySelector('.go').onclick = () => sheet.close();
      const t = b.querySelector('[data-tuan]');
      if (t)
        t.onclick = () => {
          snd.tick();
          moTuan();
        };
    },
  );
}
/**
 * Chuyện đã qua (xemlai.js): mọi cảnh truyện đã xem và những mẩu chuyện nhà đã nghe, bấm là diễn lại. ve: nút cuối bảng
 * dẫn về đâu.
 */
export function moSo(ve) {
  return import('../xemlai.js')
    .then((m) =>
      m.moSach({
        S,
        open,
        sheet,
        snd,
        hinh: (t) => icon[t] ?? `assets/mat-${t}.webp`,
        ten: (t) => TEN[t],
        dien: dienLai,
        ve,
      }),
    )
    .catch((e) => {
      console.warn('chưa mở được sổ chuyện', e);
      hint('Chưa mở được sổ, thử lại sau nhé.', 3);
    });
}
/**
 * Diễn lại một chuyện cũ trên bản sao của trại: trại thật không đổi, không có quà, bấm Bỏ qua là thôi. Trả về true khi
 * đã diễn và về lại chỗ cũ.
 */
async function dienLai(c) {
  if (chung.dang || chung.khach || chung.nhaThat) return false;
  if (chung.pho?.o) {
    hint('Về lại sân trại mình đã, rồi hẵng xem chuyện cũ nhé.', 4);
    return false;
  }
  hint('Đang giở lại trang cũ, chờ một chút nhé.', 2.5);
  const pan = view.pan.clone(),
    zoom = view.zoom;
  sheet.close();
  try {
    await Promise.all([
      goi.dangCua(() => true),
      ...(c.bo ?? []).map(goi.taiBo),
      c.thu && goi.taiThuLa().then(() => chung.thuLa?.tai(c.thu.con.id)),
    ]);
  } catch {
    hint('Chưa tải được hình, thử lại sau nhé.', 4);
    return false;
  }
  if (chung.dang || chung.khach || (c.thu && !chung.thuLa)) return false;
  const that = S;
  try {
    chung.nhaThat = that;
    datS(c.trai(Object.assign(structuredClone(that), { t: 0.36, weather: 'nang' })));
    G.canhCu = c.loi ?? null;
    G.thuDien = c.thu ?? null;
    chung.sapCanh = c.sap ?? null;
    chung.kimNow = { ...S.kim };
    if (S.stage !== that.stage || c.truoc !== undefined) applyStage(false, c.truoc ?? S.stage);
    chung.drawn = '';
    await dien(c.canh);
  } finally {
    if (chung.pho?.o) chung.pho.veNgay();
    datS(that);
    chung.nhaThat = G.canhCu = G.thuDien = G.quaVat = chung.sapCanh = null;
    chung.hetChuong = false;
    chung.thuLa?.het();
    chung.kimNow = { ...S.kim };
    field.acc = 9;
    chung.drawn = '';
    bay();
    applyStage(false);
    doiNhip();
    view.pan.copy(pan);
    view.zoom = zoom;
    thaMay();
  }
  return true;
}
/* cho các phần nạp trước gọi tới */
Object.assign(goi, { moQuaBa, moCan, moSo });
