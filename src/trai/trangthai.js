// Trạng thái trại: đọc, lưu, nhiều thẻ cùng mở, nhịp giờ
import * as R from '../rules.js';
import * as K from '../cap.js';
import * as B4 from '../chuongbon.js';
import { moMang, chan } from '../mang.js';
import { buKy } from '../luattro.js';
import { itDong } from '../caidat.js';
import { chung, goi } from './chung.js';

export const $ = (s) => document.querySelector(s);
export const KEY = 'hang-soc-ve-tay-v2';
chung.calm = itDong();
export const small = Math.min(innerWidth, innerHeight) < 600;

/* ---------- trạng thái ---------- */
export const mang = await moMang(); // null là bản thử: lưu trên máy, thời gian chạy nhịp nhanh
/* Bản công khai lưu ngay trên máy: bản chính ở KEY, bản trước (đã đọc lại được) ở KEY_TRUOC, bản hỏng cất ở
   KEY_HONG, thẻ nào đang giữ trại thì ghi tên ở KEY_PHIEN. */
export const KEY_TRUOC = `${KEY}-truoc`,
  KEY_HONG = `${KEY}-hong`,
  KEY_PHIEN = `${KEY}-phien`,
  phien = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
export let baoLuu = null,
  luuHong = '',
  thoiLuu = false,
  lucTruoc = 0;
const kho = (k) => {
  try {
    return localStorage.getItem(k);
  } catch {
    return null; /* máy không cho đọc */
  }
};
const docTrai = (t) => {
  try {
    return t ? B4.donCuoi(K.giuCap(R.moTrai(JSON.parse(t)))) : null;
  } catch {
    return null;
  }
};
function load() {
  try {
    localStorage.setItem(KEY_PHIEN, phien);
  } catch {
    /* lần lưu đầu sẽ báo */
  }
  const t = kho(KEY),
    s = docTrai(t),
    cu = kho(KEY_TRUOC) ?? '',
    i = cu.indexOf('|');
  lucTruoc = +cu.slice(0, Math.max(0, i)) || 0;
  if (s || (!t && !cu)) return s;
  if (t) {
    const h = `${Date.now()}|${t}`;
    try {
      localStorage.setItem(KEY_HONG, h);
    } catch {
      /* hết chỗ thì dời hẳn sang, khỏi giữ hai lần */
      try {
        localStorage.removeItem(KEY);
        localStorage.setItem(KEY_HONG, h);
      } catch {
        /* đành thôi */
      }
    }
  }
  const s2 = docTrai(cu.slice(i + 1)),
    luc = new Date(lucTruoc);
  baoLuu = s2
    ? [
        'Trại mở lại từ bản trước',
        `Bản lưu mới nhất bị hỏng, trại mở lại từ bản lưu lúc ${luc.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })} ngày ${luc.getDate()}/${luc.getMonth() + 1}.`,
      ]
    : [
        'Không mở được trại cũ',
        'Bản lưu trên máy này bị hỏng nên bạn bắt đầu một trại mới. Bản hỏng vẫn được cất riêng, chưa bị xoá.',
      ];
  return s2;
}
export let S = (mang ? mang.trai : load()) ?? R.newGame(Date.now() % 1e6);
buKy(S);
export const docMoi = mang ? R.capDocQuyen(S, mang.uid) : [];
chung.khach = null; // đang thăm trại bạn: { ban, nha: trại của mình }. Lúc đó S là trại bạn, chỉ để xem
chung.nhaThat = null; // trại thật, đứng yên trong lúc S là bản sao để diễn lại một chuyện cũ (dienLai)
export const cuaMinh = () => chung.khach?.nha ?? chung.nhaThat ?? S;
export const save = () => {
  if (mang) mang.ghi(cuaMinh());
  else ghiMay();
};
function ghiMay() {
  if (thoiLuu) return;
  const ai = kho(KEY_PHIEN);
  if (ai && ai !== phien) {
    nhuongThe();
    return;
  }
  const t = JSON.stringify(cuaMinh()),
    ghi = () => localStorage.setItem(KEY, t),
    day = (e) => e?.name === 'QuotaExceededError';
  try {
    try {
      ghi();
    } catch (e) {
      if (!day(e) || !kho(KEY_TRUOC)) throw e;
      localStorage.removeItem(KEY_TRUOC);
      lucTruoc = Date.now();
      ghi();
    }
    luuHong = '';
  } catch (e) {
    const moi = !luuHong;
    luuHong = day(e) ? 'Máy hết chỗ, chưa lưu' : 'Chưa lưu được';
    if (moi)
      goi.hint(
        day(e)
          ? 'Máy hết chỗ lưu, trại chưa lưu được. Bạn dọn bớt chỗ trên máy nhé, trại sẽ tự lưu lại.'
          : 'Trình duyệt không cho lưu, trại chưa lưu được. Đóng trang là mất phần vừa chơi.',
        8,
      );
    return;
  }
  if (Math.abs(Date.now() - lucTruoc) < 300_000) return;
  lucTruoc = Date.now();
  if (docTrai(kho(KEY)))
    try {
      localStorage.setItem(KEY_TRUOC, `${lucTruoc}|${t}`);
    } catch {
      localStorage.removeItem(KEY_TRUOC); /* nhường chỗ cho bản chính */
    }
}
/** Thẻ khác vừa mở trại này: thẻ này đứng hẳn và thôi lưu, để không ghi đè lên bản mới hơn. */
export function nhuongThe() {
  if (thoiLuu) return;
  thoiLuu = true;
  goi.gl.setAnimationLoop(null);
  goi.snd.im = true;
  document.querySelectorAll('dialog[open]').forEach((d) => d.close());
  void chan(
    'Trại đang mở ở thẻ khác',
    'Mỗi trại chỉ chơi ở một thẻ một lúc. Những gì thẻ kia đã làm vẫn được giữ nguyên.',
    ['Chơi ở thẻ này'],
  ).then(() => location.reload());
}
/** Trại online đã xong chương một thì chạy theo giờ thật. */
chung.sleepTo = 0;
export const doiNhip = () => {
  if (mang && !S.that && R.xongChuong(S)) {
    R.vaoNhipThat(S, mang.gio());
    chung.sleepTo = 0;
    $('#sleep').classList.remove('busy');
    return true;
  }
  return false;
};
window.claude?.hot?.snapshot?.(() => {
  save();
  return {};
});
/** Đổi S từ phần khác. */
export const datS = (moi) => (S = moi);
