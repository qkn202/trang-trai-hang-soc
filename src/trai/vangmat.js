// Trại chạy theo giờ máy chủ và lời kể lúc đi vắng về
import * as R from '../rules.js';
import * as K from '../cap.js';
import { chung } from './chung.js';
import { mang, S, save } from './trangthai.js';
import { field, gioNay } from './canh.js';
import { pic, WX, hint } from './giaodien.js';
import { sheet } from './bongbong.js';
import { open } from './bang.js';

/* ---------- lúc bạn đi vắng ---------- */
chung.vang = null; // { cach: giây vắng mặt, ev: các việc đã xảy ra }, chờ lúc rảnh màn hình mới hiện
/** Đưa trại tới giờ máy chủ. Trả về các việc vừa xảy ra trong khung hình này. */
export function theoGio(dt, chay, tro = false) {
  if (chung.khach || chung.nhaThat) return []; // trại mình được tính bù khi về, trại bạn chỉ để xem
  if (!mang) return tro ? R.troiTiep(S, dt) : chay ? R.tick(S, dt) : [];
  const nay = mang.gio(),
    cach = (nay - (S.luc ?? nay)) / 1000;
  if (cach > 60) {
    const ev = R.denGio(S, nay);
    if (cach > 180) chung.vang = { cach: cach + (chung.vang?.cach ?? 0), ev: [...(chung.vang?.ev ?? []), ...ev] };
    field.acc = 9;
    if (chung.clock > 1) {
      save();
      mang.ngay();
    }
    if (S.that) S.t = R.sangToi(nay, S.that.lech);
    return [];
  }
  if (S.that) {
    S.t = R.sangToi(nay, S.that.lech);
    return R.denGio(S, nay);
  }
  S.luc = nay;
  return tro ? R.troiTiep(S, dt) : chay ? R.tick(S, dt) : [];
}
export function baoVang({ cach, ev }) {
  const dem = {},
    dong = [],
    co = (k) => ev.some((e) => e.k === k),
    them = (p, chu) => dong.push(`<div class="row">${p}<span>${chu}</span></div>`);
  for (const p of S.plots) if (p.crop && p.g >= 1) dem[p.crop] = (dem[p.crop] ?? 0) + 1;
  if (co('ripe'))
    for (const [k, n] of Object.entries(dem)) them(pic(k), `${n} luống ${R.CROPS[k].vi.toLowerCase()} đã chín`);
  if (co('milk') && S.cow.milk) them(pic('sua'), 'Cúc có sữa rồi');
  const me = (o, mot, nhieu) => {
    const L = R.daXong(S, o);
    if (co('bread') && L.length) them(pic(L[0]), L.length > 1 ? `${nhieu} xong ${L.length} mẻ` : mot(L[0]));
  };
  me('oven', (k) => `Mẻ ${R.RECIPES[k].vi.toLowerCase()} đã chín`, 'Lò nướng');
  me('vac', (k) => `${R.RECIPES[k].vi} đã nấu xong`, 'Vạc nấu');
  if (co('trung') && S.ga.trung) them(pic('trung'), 'Gà Dậu đẻ trứng rồi');
  if (co('len') && S.cuu?.len) them(pic('len'), 'Cừu Ba Dư dày lông lại rồi');
  if (co('bread') && S.que?.ready) them(pic('aolen'), 'Áo len đan xong');
  if (S.tho && gioNay() >= S.tho.den)
    them(pic('banh'), `Thợ xây xong ${K.LON[S.tho.k].ten[R.bacLon(S, S.tho.k)].toLowerCase()} rồi, ra xem nhé`);
  if (co('tao') && R.conTao(S)) them(pic('tao'), `${R.conTao(S)} cây táo đã chín`);
  const het = S.plots.filter((p) => p.hurt).length;
  if (co('frost') && het)
    them(
      `<svg viewBox="0 0 44 44" width="44" height="44" aria-hidden="true">${WX.suong}</svg>`,
      `Sương giá làm héo ${het} luống. Đèn bão giữ ấm được luống ở gần.`,
    );
  if (!dong.length) {
    hint('Mừng cháu về trại!', 3.5);
    return false;
  }
  const mua = ev.some((e) => e.newSeason) ? `Mùa ${R.seasonOf(S).vi} đã về. ` : '';
  open(
    `<div class="speaker">${pic('molly', 'Bác Molly')}<div><h2>Cháu về rồi à!</h2><p>${mua}Cháu đi vắng ${R.doDai(cach)}, ở nhà có mấy việc này.</p></div></div>${dong.join('')}<button class="go wide">Ra trại</button>`,
    (b) => {
      b.querySelector('.go').onclick = () => sheet.close();
    },
  );
}
