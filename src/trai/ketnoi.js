// Nối máy chủ HPVN, cài đặt, mức hình
import * as R from '../rules.js';
import { inkOf } from '../kit.js';
import { nhanTin } from '../tin.js';
import * as BB from '../banbe.js';
import { nhanGhe } from '../soghe.js';
import { CD, itDong, moCaiDat } from '../caidat.js';
import { soLoi } from '../baocao.js';
import { Ket } from '../ket.js';
import { chung, goi } from './chung.js';
import { $, small, mang, S, docMoi, cuaMinh, save } from './trangthai.js';
import { gl, owl, gioNay, light, snd } from './canh.js';
import { veTrai, fit, nhip } from './mayquay.js';
import { hint, datKhung, fly } from './giaodien.js';
import { sheet } from './bongbong.js';
import { open } from './bang.js';
import { moSua } from './suasang.js';
import { nhanNhom } from './thambanbe.js';

const ket = new Ket({
  S: () => S,
  mang,
  open,
  sheet,
  sua: () => moSua(),
  xong: (chu) => {
    snd.coin();
    snd.win();
    hint(chu, 5);
    chung.drawn = '';
    save();
  },
});
$('#xu').onclick = () => {
  snd.start();
  snd.pop();
  ket.mo();
};
if (mang) {
  mang.lay = cuaMinh;
  mang.thu((L) => {
    const T = cuaMinh(),
      gh = BB.nhanGiup(
        T,
        (Array.isArray(L) ? L : []).filter((e) => Number.isSafeInteger(e?.seq) && e.seq > (T.thu ?? 0)),
        gioNay(),
      );
    chung.khachTet = gh.ra.find((o) => o.viec === 'tuoi' || o.viec === 'thiep')?.ten ?? chung.khachTet;
    if (gh.ra.length)
      veTrai(() =>
        hint(
          `${gh.ra[0].ten} ${BB.loiGiup(gh.ra[0])}${gh.ra.length > 1 ? `, và ${gh.ra.length - 1} lượt ghé nữa` : ''}.`,
          5.5,
        ),
      );
    const gk = nhanGhe(
      T,
      (Array.isArray(L) ? L : []).filter((e) => Number.isSafeInteger(e?.seq) && e.seq > (T.thu ?? 0)),
      gioNay(),
    );
    if (gk.length && !gh.ra.length) veTrai(() => hint(`${gk[0].ten} vừa sang chơi, ${BB.loiGiup(gk[0])}.`, 5.5));
    if (
      nhanTin(
        T,
        (Array.isArray(L) ? L : []).filter((e) => e?.seq > (T.thu ?? 0)),
        gioNay(),
      )
    )
      veTrai(() => owl.fly());
    nhanNhom((Array.isArray(L) ? L : []).filter((e) => Number.isSafeInteger(e?.seq) && e.seq > (T.thu ?? 0)));
    const mon = R.nhanMon(T, L, mang.uid);
    if (mon.length)
      veTrai(() => {
        owl.fly();
        snd.win();
        hint(
          `Bạn nhận được vật phẩm độc quyền: ${mon.map((k) => R.ITEMS[k].vi).join(', ')}! Mở khay Xây để đặt nhé.`,
          6,
        );
      });
    const n = R.nhanThu(T, L);
    if (n)
      veTrai(() => {
        hint(`Gringotts chuyển ${n.toLocaleString('vi-VN')} Sickle vào trại.`, 5);
        fly('xu', innerWidth / 2, innerHeight / 2, '#xu', 5);
        snd.coin();
      });
    chung.drawn = '';
    save();
  });
  if (docMoi.length) {
    save();
    hint(`Bạn có vật phẩm độc quyền: ${docMoi.map((k) => R.ITEMS[k].vi).join(', ')} trong khay Xây.`, 6);
  }
}
export const noiAm = (m) =>
  hint(['Đã tắt hết âm thanh.', 'Đã tắt nhạc, còn tiếng động và tiếng suối.', 'Đã bật nhạc và tiếng động.'][m], 2.5);
export const caiDat = () => {
  snd.start();
  snd.pop();
  moCaiDat({
    open,
    sheet,
    snd,
    soLoi,
    mang: !!mang,
    nhac: !!mang?.nhac,
    khi: (k) => {
      if (k === 'nhac') chung.nhacV?.doi();
      if (k === 'dong') chung.calm = itDong();
      if (k === 'hinh') datNet();
      if (k === 'chu') datKhung();
    },
  });
};
$('#caiDat').onclick = caiDat;
/** Đưa mức hình của nhịp vẽ vào cảnh: độ nét, tấm bóng đổ, viền mực. */
export function datNet() {
  nhip.datCo(CD.hinh);
}
function vaoBac(b) {
  chung.half = b.net < 1.3;
  chung.ratio = b.net;
  inkOf().visible = b.vien;
  light.envScale = b.net <= 1 && !b.vien ? 0.55 : 1;
  const m = light.sun.shadow,
    to = b.to || (small ? 1536 : 2048);
  if (m.mapSize.x !== to) {
    m.mapSize.setScalar(to);
    m.radius = Math.max(0.9, (1.7 * to) / 2048);
    m.map?.dispose();
    m.map = null;
  }
  gl.shadowMap.needsUpdate = true;
  fit();
}
$('#sleep').onclick = () => {
  snd.start();
  if (chung.sleepTo || S.that) return;
  if (!R.nguDuoc(S)) {
    snd.no();
    hint(`Trời còn sáng, chưa ngủ được. Chừng ${R.doDai(R.conNgu(S))} nữa là chập tối.`, 3.5);
    return;
  }
  chung.sleepTo = S.day + 1;
  $('#sleep').classList.add('busy');
};
/* cho các phần nạp trước gọi tới */
Object.assign(goi, { vaoBac });
