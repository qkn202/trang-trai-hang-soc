// Sổ đăng ký thi Cúp Nhà: bảng mời ghi tên tối thứ Sáu, hàng ở Hôm nay và dòng trạng thái trong bảng Cúp. Luật ở cup.js.
import { NHA, chuKy, dangKy, giuDiem, khongThi, soDk, thieuTro, ttDk } from './cup.js';
import { themHang } from './ngan.js';

const VN = 7 * 3_600_000,
  hai = (n) => String(n).padStart(2, '0'),
  gioCua = (ms) => {
    const d = new Date(ms + VN);
    return `${hai(d.getUTCHours())}:${hai(d.getUTCMinutes())}`;
  },
  ngayCua = (ms) => {
    const d = new Date(ms + VN);
    return `${d.getUTCDate()}/${d.getUTCMonth() + 1}`;
  };
const THU = ['Chủ nhật', 'thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy'];
/** "23:50 tối nay", hay "23:50 Chủ nhật 3/1" khi sổ mở nhiều ngày. */
export const hanGhi = (ms) => {
  const { dong } = soDk(ms);
  return `${gioCua(dong)} ${ngayCua(dong) === ngayCua(ms) ? 'tối nay' : `${THU[new Date(dong + VN).getUTCDay()]} ${ngayCua(dong)}`}`;
};
/** "16:40 tới 23:50 thứ Sáu 8/1" */
const khiMo = (q) => `${gioCua(q.mo)} tới ${gioCua(q.dong)} thứ Sáu ${ngayCua(q.mo)}`;

/** Trạng thái sổ của người này, cho bảng Cúp: { tt, ten, nho, nut }. */
export function loiDk(s, ms) {
  const tt = ttDk(s, ms),
    q = soDk(ms),
    thieu = thieuTro(s),
    can = thieu ? ` Bạn cần mở thêm ${thieu} trò nữa.` : '';
  return {
    tt,
    ...(tt === 'co'
      ? { ten: 'Bạn đã ghi tên thi tuần này', nho: `Điểm tính tới 16 giờ thứ Sáu ${ngayCua(chuKy(ms).den)}.` }
      : tt === 'moi'
        ? {
            ten: 'Sổ đăng ký thi đang mở',
            nho: `Ghi tên trước ${hanGhi(ms)} thì tuần này mới tính điểm.`,
            nut: 'Ghi tên',
          }
        : tt === 'thieu'
          ? { ten: 'Mở đủ mười một trò để được ghi tên', nho: `Còn thiếu ${thieu} trò. Chơi vẫn có sao và quà.` }
          : tt === 'cu'
            ? {
                ten: 'Sắp có sổ đăng ký thi',
                nho: `Mở ${khiMo(q)}. Từ tuần đó có ghi tên mới tính điểm.${can}`,
              }
            : tt === 'cho'
              ? { ten: 'Đang chốt điểm tuần trước', nho: `Sổ đăng ký thi mở lúc ${gioCua(q.mo)} hôm nay.${can}` }
              : {
                  ten: 'Tuần này bạn không thi',
                  nho: `Chơi vẫn có sao và quà, chỉ không tính điểm. Sổ mở lại ${khiMo(q)}.${can}`,
                }),
  };
}
/** Một câu cho người chưa có tên trong sổ, hiện ở bảng mời của từng trò. */
export const loiChua = (s, ms) =>
  ({
    moi: `Ghi tên thi trước ${hanGhi(ms)} thì màn mới được tính điểm Cúp Nhà`,
    cho: 'Đang chốt điểm Cúp Nhà. Sổ đăng ký thi mở lúc 16:40',
  })[ttDk(s, ms)] ?? 'Tuần này chơi cho vui, không tính điểm Cúp Nhà';
/**
 * Bảng mời ghi tên. g: S, open, sheet, snd, luu(), ngay() lưu gấp, gio(), nha() khoá nhà của người chơi, khien(khoá)
 * hình khiên, phao(), sau() gọi khi đã chọn. thu: chỉ xem thử, không ghi gì.
 */
export function moDangKy(g, { thu = false } = {}) {
  const ms = g.gio();
  if (!thu && ttDk(g.S, ms) !== 'moi') return false;
  const q = soDk(ms),
    k = chuKy(q.mo),
    giu = giuDiem(ms),
    nha = NHA[g.nha()],
    khien = nha ? g.khien(g.nha()) : '',
    tenNha = nha ? `Nhà ${nha.vi}` : 'Nhà của bạn';
  g.snd.pop();
  g.open(
    `<div class="soThi"><div class="speaker"><img src="assets/mat-percy.webp" alt="Percy"><div><h2>Đăng ký thi Cúp Nhà</h2><p>Tôi đang giữ sổ thí sinh tuần này. Cậu có ghi tên không?</p></div></div>
    <div class="giayThi">${khien}<b>${tenNha}</b><small>Tuần thi từ 17:00 ${ngayCua(k.tu)} tới 16:00 ${ngayCua(k.den)}</small><span class="hanThi">Sổ đóng lúc <b>${hanGhi(ms)}</b></span></div>
    <ul class="luatThi"><li class="co"><b>Ghi tên</b><span>${giu ? 'Điểm bạn có từ đầu tuần được giữ, chơi tiếp thì cộng thêm cho Nhà.' : `Màn mới, màn thi và mốc vụ mùa từ ${ms < k.tu ? '17:00' : 'lúc này'} được cộng điểm cho Nhà.`}</span></li><li><b>Không ghi tên</b><span>Vẫn chơi đủ mười một trò, vẫn có sao và quà. Chỉ không tính điểm tuần.</span></li></ul>
    ${thu ? '<p class="phu">Đây là bản xem thử, bấm nút nào cũng không ghi gì.</p>' : ''}
    <button class="go wide" data-thi>Ghi tên thi tuần này</button><button class="plain" data-thoi>Tuần này chơi thôi</button></div>`,
    (b) => {
      b.querySelector('[data-thoi]').onclick = () => {
        if (!thu) {
          khongThi(g.S, g.gio());
          g.luu();
        }
        b.querySelector('.soThi').innerHTML =
          `<h2>Hẹn tuần sau nhé</h2><p>Tuần này bạn chơi thoải mái, không tính điểm. Đổi ý thì mở bảng Cúp Nhà trước ${hanGhi(ms)}.</p><button class="go wide">Đồng ý</button>`;
        b.querySelector('.go').onclick = () => g.sheet.close();
        b.querySelector('.go').focus();
        g.sau?.(false);
      };
      b.querySelector('[data-thi]').onclick = () => {
        if (!thu && !dangKy(g.S, g.gio())) {
          g.snd.no();
          b.querySelector('.soThi').innerHTML =
            `<h2>Sổ vừa đóng mất rồi</h2><p>Sổ mở lại ${khiMo(soDk(g.gio()))}. Tuần này bạn vẫn chơi như thường.</p><button class="go wide">Đồng ý</button>`;
          b.querySelector('.go').onclick = () => g.sheet.close();
          return;
        }
        if (!thu) {
          g.luu();
          g.ngay?.();
        }
        g.snd.win();
        g.phao?.();
        b.querySelector('.soThi').innerHTML =
          `<div class="giayThi daKy">${khien}<b>Đã có tên trong sổ</b><small>${tenNha}, tuần ${ngayCua(k.tu)} tới ${ngayCua(k.den)}</small><i class="trien" aria-hidden="true">Đã ghi</i></div><p>${giu ? 'Điểm từ đầu tuần được giữ nguyên, chơi tiếp là có thêm.' : g.gio() < k.tu ? 'Mười bảy giờ bắt đầu tính điểm.' : 'Từ giờ màn nào qua được cũng tính điểm.'} Chúc bạn may mắn!</p><button class="go wide">Vào tuần thi</button>`;
        b.querySelector('.go').onclick = () => g.sheet.close();
        b.querySelector('.go').focus();
        g.sau?.(true);
      };
    },
  );
  return true;
}

/** Hàng ở Hôm nay trong mấy tiếng sổ mở. Bấm vào thì mở lại bảng ghi tên, kể cả khi đã nói không thi. */
themHang({
  ma: 'dangky',
  ngan: 'lam',
  thu: 5,
  ve: (s, so) =>
    ttDk(s, so.g.gio()) === 'moi'
      ? {
          hinh: 'cup',
          ten: 'Đăng ký thi Cúp Nhà',
          nho: s.cup.thoi
            ? `Bạn chọn không thi. Đổi ý được tới ${hanGhi(so.g.gio())}`
            : `Sổ đóng lúc ${hanGhi(so.g.gio())}`,
          nut: 'Ghi tên',
        }
      : null,
  du: (s) => !s.cup?.thoi,
  mo: (so) => so.g.moDangKy(),
});
