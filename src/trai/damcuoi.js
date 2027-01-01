// Đám cưới Bill và Fleur, chuyện giữa chương, làng bên
import * as R from '../rules.js';
import * as B4 from '../chuongbon.js';
import { BO_CANH } from '../bo.js';
import * as GI from '../chuyengiua.js';
import * as NC from '../noichuyen.js';
import * as L5 from '../laigiong.js';
import { mauDat } from '../ao.js';
import { chung, goi } from './chung.js';
import { S, save } from './trangthai.js';
import { snd } from './canh.js';
import { hint } from './giaodien.js';
import { sheet } from './bongbong.js';
import { applyStage } from './nhasoc.js';
import { doi, dien } from './diencanh.js';
import { taiBo } from './chupanh.js';

/* ---------- chương bốn: đám cưới Bill và Fleur ---------- */
/** Đủ hình cho cảnh cưới rồi mới diễn. */
export async function dienCuoi(n) {
  if (chung.dang) return;
  hint('Chờ một chút, cả nhà đang ra sân.', 2.5);
  await Promise.all([goi.dangCua(() => true), taiBo('cuoi'), ...(BO_CANH[`cuoi${n}`] ?? []).map(taiBo)]);
  for (let i = 0; i < 40 && (chung.dang || sheet.open); i++) await doi(0.1);
  await dien(`cuoi${n}`);
  applyStage(false);
}
/** Đã chở hàng sang làng: diễn cảnh ngắn rồi báo quà. */
export async function xongLang(r) {
  save();
  chung.drawn = '';
  snd.go();
  if (!chung.dang) await dien('lang');
  const [k, n] = r.don.tang,
    them = r.phan ? `, thêm 1 phấn ${L5.GIONG[r.phan.id][2].toLowerCase()}` : '';
  snd.win();
  hint(`${r.don.tin} Có ${n} ${R.tenNho(k)} trong khay Xây${them}.`, 6);
  if (r.mau)
    setTimeout(
      () =>
        hint(
          `Làng tặng màu sơn ${mauDat('l', r.mau).replace(/^./, (c) => c.toLowerCase())}. Vào Xây, chạm Hang Sóc rồi Đổi màu để sơn.`,
          6,
        ),
      6500,
    );
}
/** Chuyện ở cấp 8, 10, 12. */
export async function xemGiua() {
  const c = GI.giuaCho(S);
  if (!c || chung.dang) return;
  await dien(c.id);
  if (!GI.xemGiua(S)) return;
  save();
  chung.drawn = '';
  snd.win();
  hint(`Có ${c.tang[1]} ${R.tenNho(c.tang[0])} trong khay Xây. Sổ trại ghi thêm một chuyện.`, 5);
}
/** Chuyện nối (noichuyen.js): giao đủ vài đơn thì có một cảnh. */
export async function xemNoi() {
  const c = NC.noiCho(S);
  if (!c || chung.dang) return;
  await dien('noi');
  if (!NC.xemNoi(S)) return;
  save();
  chung.drawn = '';
  snd.win();
  const m = NC.canhNoi(S);
  if (c.i < 2 && m) hint('Giao thêm vài đơn là có chuyện tiếp. Mục tiêu nằm ngay dưới đơn ở góc trên.', 5);
}
export const diTruyen = () => {
  const m = NC.mucTieu(S);
  if (m)
    ({
      noi: () => void xemNoi(),
      thu: () => void moCuoi(),
      cuoi: () => void xongCuoi(),
      giua: () => void xemGiua(),
      so: () => goi.soTrai.mo(),
    })[m.di]();
};
export async function moCuoi() {
  if (!B4.moCuoi(S)) return;
  save();
  chung.drawn = '';
  await dienCuoi(0);
  hint('Việc cần nhờ nằm ở đầu Sổ trại, góp dần dần thôi nhé.', 5);
}
export async function xongCuoi() {
  const n = B4.buocCuoi(S) + 1,
    c = B4.xongChang(S);
  if (!c) return;
  save();
  chung.drawn = '';
  await dienCuoi(n);
  if (c.qua) {
    snd.win();
    hint(`${R.ITEMS[c.qua].vi} nằm trong khay Xây rồi. Bày ở đâu tùy cháu.`, 6);
  } else if (n === 1) hint('Fleur dọn tới Hang Sóc ở rồi. Chạm vào Fleur để chơi Xếp Kệ.', 5);
  else hint(c.tin, 4);
}
