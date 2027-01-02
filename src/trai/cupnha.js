// Cúp Nhà trong trại
import * as R from '../rules.js';
import { HAN, NHA, TRAN, daDk, gopNha, tinhVu, cupThu, bangThu, traoCup } from '../cup.js';
import { BangCup } from '../bangcup.js';
import { chung, goi } from './chung.js';
import { mang, S, save } from './trangthai.js';
import { bits, cup3, gioNay, snd, bay } from './canh.js';
import { view, oTrai, quay, thaMay, toScreen } from './mayquay.js';
import { hint, num } from './giaodien.js';
import { sheet } from './bongbong.js';
import { open } from './bang.js';

/* ---------- Cúp Nhà ---------- */
export let cupNay = null;
chung.cupLuc = -1e9;
let vuT = 2;
/** Lấy bảng tổng: từ máy chủ HPVN, hoặc bảng máy dựng ở bản thử. */
export async function layCup(moi) {
  if (!moi && cupNay && chung.clock - chung.cupLuc < 60) return cupNay;
  chung.cupLuc = chung.clock;
  const dau = !cupNay,
    c = mang ? await mang.cup() : cupThu(S, gioNay());
  if (!c) return cupNay;
  cupNay = c;
  bangCup.g.cup = c;
  if (!chung.nghiTro) cup3.diem(c.tong, c.nhat, dau, c.khoa, c.dau);
  return c;
}
export const cupHong = () => null;
export const bangCup = new BangCup({
  get S() {
    return S;
  },
  open,
  sheet,
  snd,
  gio: gioNay,
  luu: save,
  cup: null,
  lay: layCup,
  dangKy: () => goi.moDangKy(),
  bang: (id) => (mang ? mang.bang(id) : Promise.resolve(bangThu(S, id, S.nha ?? 'Gryffindor', gioNay()))),
  moi: (id) => {
    snd.start();
    goi.tro.moi(id);
  },
  phao: () => {
    for (let i = 0; i < 6; i++) setTimeout(() => goi.G.phao(i), i * 260);
  },
});
export const choCup = () => {
  const o = S.do.find((q) => q.k === 'cupnha');
  return o ? R.center(R.ITEMS.cupnha, o) : null;
};
export function xemCup() {
  snd.start();
  const p = choCup();
  if (p && !chung.calm && !view.film) {
    quay(p[0], 1.0, p[1] + 0.4, view.d * 0.36);
    sheet.addEventListener('close', thaMay, { once: true });
  }
  layCup().catch(cupHong);
  bangCup.mo();
}
/** Giá đồng hồ cát hiện ra giữa sân, dùng trong cảnh cuối chương một. */
export async function dungGia() {
  await goi.taiBo('kyniem');
  R.dungCup(S);
  bay();
  const p = choCup();
  if (!p) return;
  quay(p[0], 0.9, p[1] + 0.6, 17);
  await goi.doi(0.7);
  snd.phep();
  bits.burst(p[0], 0.9, p[1], 60, ['#ff5b4a', '#ffd35a', '#5b9cff', '#3fd98a', '#fff1d6'], {
    up: 3.4,
    out: 2.6,
    size: 0.05,
    life: 1.5,
    g: 4,
  });
  cup3.n.fill(0);
  await layCup(true).catch(cupHong);
  await goi.doi(2.6);
}
/** Mỗi giây một lần: việc nhà nông thành mốc vụ mùa, hết tuần thì trao cúp. */
let mocCho = null; // mốc vụ mùa vừa đạt, chờ về trại mới báo
export function viecCup(dt) {
  if ((vuT -= dt) > 0) return;
  vuT = 1;
  const g0 = gopNha(S, gioNay()).tong,
    n = tinhVu(S, gioNay());
  if (!choCup()) return;
  if (n) {
    mocCho = { them: (mocCho?.them ?? 0) + gopNha(S, gioNay()).tong - g0, g0: mocCho?.g0 ?? g0 };
    save();
    layCup(true).catch(cupHong);
  }
  if (mocCho && oTrai()) {
    const { them, g0 } = mocCho;
    mocCho = null;
    hint(
      `Mốc vụ mùa ${S.vu.moc}! ${!daDk(S, gioNay()) ? 'Ruộng đồng ghi thêm một vụ đẹp.' : them > 0 ? `Thêm ${them} điểm cho ${NHA[cupNay?.nha]?.vi ?? 'Nhà bạn'}.` : g0 >= TRAN ? `Bạn đã góp đủ ${TRAN.toLocaleString('vi-VN')} điểm tuần này.` : `Tuần này đã đủ ${HAN} mốc tính điểm.`}`,
      4.5,
    );
    snd.win();
    const [a, b] = toScreen(...((p) => [p[0], 1.2, p[1]])(choCup()));
    num(a, b, `Mốc ${S.vu.moc}`, 'vụ mùa');
  }
  if (chung.clock - chung.cupLuc > (cupNay ? 300 : 20)) layCup(true).catch(cupHong);
  if (
    !oTrai() ||
    chung.dang ||
    sheet.open ||
    goi.xay.on ||
    goi.dua.on ||
    view.film ||
    goi.act.kind ||
    chung.vang ||
    !cupNay ||
    cupNay.pha === 'nghi' ||
    !goi.hangDoi.luot ||
    goi.hangDoi.cho().length
  )
    return; /* lễ trao cúp đợi lượt tự mở bảng, sau mọi bảng khác */
  const le = traoCup(S, cupNay.nhat, gioNay());
  if (le) {
    goi.hangDoi.dung();
    save();
    chung.drawn = '';
    const p = choCup();
    quay(p[0], 1.1, p[1] + 0.4, view.d * 0.4);
    sheet.addEventListener('close', thaMay, { once: true });
    const q = le.qua?.ba,
      c = cupNay;
    void (q ? import('../quabave.js').catch(() => null) : Promise.resolve(null)).then((m) =>
      bangCup.le(c, le.qua, m && [m.theHtml(goi.soTrai.g, q), (e) => m.noiThe(e, goi.soTrai.g, q)]),
    );
  }
}
