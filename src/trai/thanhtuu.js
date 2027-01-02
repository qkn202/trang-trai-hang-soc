// Thành tựu và sổ đăng ký thi Cúp Nhà trong trại: báo huy chương mới, tự mời ghi tên tối thứ Sáu
import * as R from '../rules.js';
import { nenMoi } from '../cup.js';
import { khien } from '../bangcup.js';
import { moDangKy } from '../dangky.js';
import { BAC, BM, DS_TT, TT, bacTt, coNhanTt, nhanTt, nhinTt } from '../thanhtuu.js';
import { chung, goi } from './chung.js';
import { $, S, cuaMinh, mang, save } from './trangthai.js';
import { gioNay, icon, snd } from './canh.js';
import { oTrai } from './mayquay.js';
import { hint } from './giaodien.js';
import { sheet } from './bongbong.js';
import { open } from './bang.js';
import { bangCup, choCup, cupNay } from './cupnha.js';
import { hangDoi, ranTay } from './diencanh.js';

/* ---------- sổ đăng ký thi ---------- */
const HOI_LAI = 3_600_000; // đóng bảng mà chưa chọn thì một giờ thật sau mới tự hỏi lại, kể cả lúc đang chơi trò
let hoiLuc = -Infinity;
const moSoThi = (thu) =>
  moDangKy(
    {
      S: cuaMinh(),
      open,
      sheet,
      snd,
      gio: gioNay,
      luu: save,
      ngay: () => mang?.ngay(),
      nha: () => cupNay?.nha ?? (mang ? null : (cuaMinh().nha ?? 'Gryffindor')),
      khien,
      phao: () => bangCup.g.phao(),
      sau: () => {
        hangDoi.bo('thi');
        chung.drawn = '';
      },
    },
    { thu },
  );
function viecDk() {
  if (!choCup() || !nenMoi(S, gioNay()) || hangDoi.co('thi') || gioNay() - hoiLuc < HOI_LAI) return;
  hoiLuc = gioNay();
  hangDoi.them('thi', moSoThi);
  hangDoi.ve(); /* sổ chỉ mở một tối, nên được mở bảng ngay cả khi lượt này đã tự mở bảng khác */
}

/* ---------- huy chương mới ---------- */
const IM = /[?&](dung|canh)=/.test(location.search); // bản mở không cảnh cho bài thử: không tự giới thiệu
let t = 2,
  biet = null,
  cuaAi = null;
const cho = [];
const the = document.createElement('button');
the.id = 'huyMoi';
the.hidden = true;
const doc = document.createElement('span'); // cho trình đọc màn hình: thẻ là nút nên không tự đọc
doc.className = 'an';
doc.setAttribute('role', 'status');
$('#hint').after(the, doc);
let henTat = 0;
const tat = () => {
  clearTimeout(henTat);
  the.classList.remove('on');
  document.body.classList.remove('coHuy');
  henTat = setTimeout(() => {
    the.hidden = true;
  }, 300);
};
the.onclick = () => {
  tat();
  cho.length = 0;
  goi.soTrai.mo('tt');
};
/** Thẻ nhỏ báo huy chương, chạm vào thì mở tủ. */
function bao({ hinh, lop, ten, nho }) {
  clearTimeout(henTat);
  the.innerHTML = `<span class="huy ${lop}"><img src="${icon[hinh] ?? icon[`x-${hinh}`] ?? `assets/hinh-${hinh}.webp`}" alt=""></span><span><b>${ten}</b><small>${nho}</small></span>`;
  doc.textContent = `${ten}. ${nho}`;
  the.hidden = false;
  document.body.classList.add('coHuy');
  requestAnimationFrame(() => the.classList.add('on'));
  snd.win();
  henTat = setTimeout(tat, 5200);
}
/** Mỗi hai giây một lần: có huy chương nào vừa đạt thì xếp hàng báo từng cái. */
export function viecTt(dt) {
  if ((t -= dt) > 0) return;
  t = 2;
  if (chung.khach || chung.nhaThat) return;
  viecDk();
  if (!goi.soMo() || !R.daMo(S, 'tt', S.tt)) return;
  if (!S.tt) {
    if (!IM && !hangDoi.co('tt')) hangDoi.them('tt');
    return;
  }
  const bm = nhinTt(S, gioNay());
  if (bm.length) save();
  for (const id of bm) cho.push({ hinh: BM[id].hinh, lop: 'hVang bm', ten: `Bí mật: ${BM[id].ten}`, nho: BM[id].xong });
  const nay = Object.fromEntries(DS_TT.map((id) => [id, bacTt(S, id)]));
  if (biet && cuaAi === S)
    for (const id of DS_TT)
      if (nay[id] > biet[id])
        cho.push({
          id,
          bac: nay[id],
          hinh: TT[id].hinh,
          lop: ['', 'hDong', 'hBac', 'hVang'][nay[id]],
          ten: TT[id].ten,
          nho: `Huy chương ${BAC[nay[id] - 1]} đang chờ trong tủ`,
        });
  biet = nay;
  cuaAi = S;
  const co = coNhanTt(S);
  if (co !== chung.ttCho) {
    chung.ttCho = co;
    chung.capVe = null;
  }
  for (let i = cho.length; i--; )
    if (cho[i].id && nhanTt(S, cho[i].id) >= cho[i].bac) cho.splice(i, 1); /* đã tự vào tủ nhận rồi */
  if (!cho.length || the.classList.contains('on') || !oTrai() || sheet.open || !ranTay() || chung.hintT > 0) return;
  if (cho.length > 3) {
    const n = cho.length;
    cho.length = 0;
    bao({ hinh: 'x-cupvang', lop: 'hVang', ten: `${n} huy chương mới`, nho: 'Chạm để mở tủ huy chương' });
  } else bao(cho.shift());
}
Object.assign(goi, {
  /** Người chơi tự mở sổ, từ bảng Cúp hoặc Hôm nay. Sổ vừa đóng thì nói một câu. */
  moDangKy: (thu) => {
    if (!moSoThi(!!thu)) hint('Sổ đăng ký thi đóng rồi. Hẹn bạn tối thứ Sáu tới nhé.', 4);
  },
});
/* Xem thử bảng ghi tên ở bản chơi trên máy: ?dangky=1. Không ghi gì vào trại. */
if (!mang && /[?&]dangky=1\b/.test(location.search)) {
  chung.thuThi = true;
  hangDoi.them('thi', () => {
    chung.thuThi = false;
    return moSoThi(true);
  });
}
