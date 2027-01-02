// Mở mười một trò và trả quà khi về trại
import * as R from '../rules.js';
import * as B4 from '../chuongbon.js';
import { SPOT, PEN } from '../world.js';
import { streamZ } from '../dat.js';
import { daNghe, soMau } from '../chuyenngay.js';
import { PhongTro } from '../tro.js';
import { conQua } from '../luattro.js';
import { HAN, NHA, TOP, TRAN, chuKy, daDk, ghiCup, giuDiem, gopNha, phanCua, ttDk } from '../cup.js';
import { hanGhi } from '../dangky.js';
import { moHet } from '../luattro.js';
import { chung, goi } from './chung.js';
import { S, save } from './trangthai.js';
import { icon, field, gioNay, snd } from './canh.js';
import { view, quay, thaMay } from './mayquay.js';
import { hint, TEN } from './giaodien.js';
import { sheet } from './bongbong.js';
import { open } from './bang.js';
import { cupNay, layCup, cupHong, xemCup } from './cupnha.js';
import { hangDoi, xemKim } from './diencanh.js';

/* ---------- trò của người nhà và bạn bè ---------- */
/** Hình đồng hồ chín kim trên nút: ai về nhà thì kim người đó sáng vàng, ai còn đi xa thì kim xám. */
function veKim() {
  const L = B4.kimDu(S),
    m = Object.keys(L).length,
    kim = Object.keys(L)
      .map((k, i) => {
        const nha = L[k] === R.O_NHA;
        return `<g transform="rotate(${((i + 0.5) * 360) / m} 24 24)"><path d="M24 8.500l2.700 5.200-1.500.4V24h-2.400v-9.900l-1.500-.4Z" fill="${nha ? (i % 2 ? '#e08a1e' : '#c9472c') : '#c3b08c'}"/></g>`;
      })
      .join('');
  return `<circle cx="24" cy="24" r="22" fill="#8a4f22"/><circle cx="24" cy="24" r="20" fill="#e9b13e"/><circle cx="24" cy="24" r="16.500" fill="#fff6df" stroke="#8a4f22" stroke-width="1.200"/>${kim}<circle cx="24" cy="24" r="3.200" fill="#5a2f14"/>`;
}
/** Chỗ bấm của từng trò trong trại, [x, cao, z]. */
export const CHO = {
  xe: () => [SPOT.xe.x + 1.7, 1.5, SPOT.xe.z + 0.4],
  ban: () => [SPOT.tiec.x - 1.6, 1.5, SPOT.tiec.z + 0.6],
  ruong: () => [SPOT.nha.x + 2.4, 1.6, SPOT.nha.z + 3.1],
  rao: () => [4.9, 1.4, 7.6],
  kho: () => [SPOT.kho.x + 1.2, 2, SPOT.kho.z + 1.6],
  hop: () => [SPOT.nha.x - 2.4, 2, SPOT.nha.z + 2.8],
  chuong: () => [PEN.x1 + 0.6, 1.4, PEN.z1],
  cua: () => [SPOT.nha.x + 0.4, 4.4, SPOT.nha.z + 1.6],
  bep: () => [SPOT.nha.x, 4.4, SPOT.nha.z + 1.6],
  hien: () => [SPOT.nha.x + 3.4, 1.6, SPOT.nha.z + 3.6],
  suoi: () => [-1, 1.4, streamZ(-1) - 1.8],
};
chung.nghiTro = false;
export let troMo = null;
export let viecTro = [];
/** Vừa ra khỏi một trò: những gì trại đã xong trong lúc đó, gói vào một câu. */
function baoTro() {
  const co = (k) => viecTro.some((e) => e.k === k),
    L = [],
    n = S.plots.filter((p) => p.crop && p.g >= 1).length;
  if (co('ripe') && n) L.push(`${n} luống chín`);
  if (co('milk') && S.cow.milk) L.push('Cúc có sữa');
  if (co('trung') && S.ga.trung) L.push('gà Dậu đẻ trứng');
  if (co('len') && S.cuu?.len) L.push('cừu Ba Dư dày lông lại');
  if (co('bread') && ['oven', 'vac', 'que'].some((o) => S[o]?.ready)) L.push('có mẻ vừa xong');
  viecTro = [];
  return L.length ? `Trong lúc bạn chơi, trại vẫn chạy: ${L.join(', ')}.` : '';
}
export const tro = new PhongTro({
  icon: (k) => icon[k],
  kim: () => {
    const L = B4.kimDu(S),
      xa = Object.keys(L)
        .filter((k) => L[k] !== R.O_NHA)
        .map((k) => `${TEN[k] ?? k} ${(R.CHO[L[k]] ?? 'đi xa').toLowerCase()}`);
    return [Object.keys(L).length - xa.length, Object.keys(L).length, xa];
  },
  xemKim: () => {
    sheet.close();
    xemKim();
  },
  so: () => [daNghe(S).length, soMau(S)],
  moSo: (...a) => goi.moSo(...a),
  moCan: (...a) => goi.moCan(...a),
  can: () =>
    S.can ? [Object.values(S.can).reduce((a, d) => a + R.huyCua(d), 0), 3 * Object.keys(R.CAN).length] : null,
  cup: () => {
    sheet.close();
    xemCup();
  },
  cupLoi: () => {
    const c = cupNay;
    return !c
      ? 'Bốn đồng hồ cát trước sân'
      : `Còn ${R.doDai((c.den - gioNay()) / 1000)}, ${c.dau ? `${NHA[c.dau].vi} dẫn đầu` : 'chưa nhà nào có điểm'}`;
  },
  gio: () => gioNay(),
  ghi: (id, man, moi, thi) => {
    const truoc = gopNha(S, gioNay()).tong,
      d = ghiCup(S, id, man, moi, gioNay(), thi),
      them = gopNha(S, gioNay()).tong - truoc,
      nha = NHA[cupNay?.nha]?.vi;
    chung.cupLuc = -999;
    return thi && thi.khoa !== chuKy(gioNay()).khoa
      ? 'Đề tuần trước đã đóng nên ván này không tính điểm Cúp'
      : !daDk(S, gioNay())
        ? !moHet(S) || !(moi || thi)
          ? ''
          : ttDk(S, gioNay()) === 'moi'
            ? giuDiem(gioNay())
              ? `Ván này được giữ điểm. Ghi tên trước ${hanGhi(gioNay())} thì mới cộng cho Nhà`
              : `Ván này chưa tính điểm Cúp. Về trại ghi tên trước ${hanGhi(gioNay())} thì các ván sau được tính`
            : ttDk(S, gioNay()) === 'cho'
              ? 'Đang giờ chốt điểm. Sổ đăng ký thi mở lúc 16:40 hôm nay'
              : 'Tuần này bạn không ghi tên thi nên ván này không tính điểm Cúp'
        : chuKy(gioNay()).pha !== 'thi'
          ? moi || thi
            ? 'Đang giờ chốt điểm. Từ 17:00 các ván mới được tính điểm Cúp'
            : ''
          : !nha
            ? ''
            : them
              ? `Thêm ${them} điểm Cúp cho ${nha}`
              : truoc >= TRAN && (d || moi)
                ? `Bạn đã góp đủ ${TRAN.toLocaleString('vi-VN')} điểm Cúp tuần này`
                : d
                  ? `Ván này được ${d} điểm. Cúp Nhà chỉ cộng ${TOP} trò bạn cao điểm nhất trong tuần, trò này chưa lọt vào nên tổng chưa đổi`
                  : moi && phanCua(S, id, gioNay()).man >= HAN
                    ? `Trò này đã đủ ${HAN} màn tính điểm Cúp tuần này`
                    : '';
  },
  get S() {
    return S;
  },
  R,
  open,
  sheet,
  hint,
  snd,
  save,
  ve: () => {
    chung.drawn = '';
    field.acc = 9;
  },
  nghi: (v, id) => {
    chung.nghiTro = v;
    troMo = id;
    document.body.classList.toggle('troi', v);
    snd.im = v;
  },
  bay: (id) => {
    const [x, y, z] = goi.choTro(id);
    quay(x, y - 0.5, z, view.d * 0.42);
    return chung.calm ? 0 : new Promise((ok) => setTimeout(ok, 520));
  },
  xong: () => {
    thaMay();
    hangDoi.ve();
    setTimeout(() => layCup(true).catch(cupHong), 900);
    setTimeout(() => {
      const t = baoTro();
      if (t) hint(t, 5);
      else if (conQua(S)) hint(`Hôm nay còn ${conQua(S)} phần quà từ các trò.`, 3.5);
    }, 500);
  },
});
/* cho các phần nạp trước gọi tới */
Object.assign(goi, { veKim, tro });
