// Ba thẻ quà để chọn một: dùng chung cho bảng lễ trao cúp, bảng sau trận Quidditch, bảng sau chuyện nhà và hàng "quà
// chờ bạn chọn" ở Hôm nay. Luật ở quaba.js.
import { hinhGiong } from './sogiong.js';
import { choBa, chonBa, theBa } from './quaba.js';

const TEN = {
  giup: ['Quà cảm ơn của bạn bè', 'Bạn vừa giúp một trại khác, trại ấy gửi quà qua lò sưởi.'],
  ban: ['Mười lăm lần giúp bạn', 'Cả làng góp lại một phần quà lớn cho bạn.'],
  tran: ['Quà cho khán giả ngoan', 'Bác Hagrid thấy bạn ngồi xem hết trận.'],
  cup: ['Quà góp sức cho Nhà', 'Giáo sư McGonagall ghi công bạn trong tuần thi vừa rồi.'],
  nha: ['Quà của người nhà', 'Kể chuyện xong, cả nhà dúi cho bạn một món.'],
};
/** Ba nút chọn của phần quà q. */
export const theHtml = (g, q) =>
  `<div class="baQua" data-phan="${q[0]}" role="group" aria-label="Chọn một trong ba">${theBa(g.S, q)
    .map(
      (t, i) =>
        `<button class="theQua" data-ba="${i}"><span class="anhQua"><img src="${g.icon(t.hinh)}" alt=""><i>+${t.giong ? 1 : (t.n ?? t.phan)}</i></span><span class="chuQua"><b>${t.ten}</b><small>${t.nho}</small></span><em class="chonNut">Chọn</em></button>`,
    )
    .join('')}</div>`;
/** Nối ba nút trong bảng b. Chọn xong thì ba thẻ thu lại thành một dòng báo ngay tại chỗ, rồi gọi xong(thẻ). */
export function noiThe(b, g, q, xong) {
  const o = b.querySelector(`[data-phan="${q[0]}"]`);
  if (!o) return;
  const L = theBa(g.S, q);
  o.querySelectorAll('[data-ba]').forEach((x) => {
    const t = L[+x.dataset.ba],
      img = x.querySelector('img');
    if (t.giong)
      hinhGiong(t.giong, img.src)
        .then((u) => {
          img.src = u;
        })
        .catch(() => 0);
    x.onclick = () => {
      const r = chonBa(g.S, q[0], +x.dataset.ba);
      if (!r) return g.snd.no();
      g.snd.win();
      g.luu();
      const e = document.createElement('div');
      e.className = 'row du';
      e.setAttribute('role', 'status');
      e.innerHTML = `<img src="${img.src}" alt=""><span><b>Đã nhận ${r.giong ? '1 phấn giống lạ' : r.ten}</b><small>${r.giong ? 'Ghi vào sổ giống lạ rồi' : r.mon ? 'Nằm trong khay Xây, bày lúc nào cũng được' : 'Cất vào túi đồ'}</small></span>`;
      o.replaceWith(e);
      xong?.(r);
    };
  });
}
/**
 * Mở một phần quà đang chờ. dau: [tên, lời] thay cho lời mặc định; q: phần quà cần mở, bỏ trống thì lấy phần cũ nhất.
 * Chọn xong còn phần khác thì hiện tiếp ngay trong bảng này.
 */
export function moQua(g, dau = null, q = choBa(g.S)[0]) {
  if (!q || !choBa(g.S).includes(q)) {
    g.sheet.close();
    return;
  }
  const [ten, loi] = dau ?? TEN[q[1]],
    con = choBa(g.S).length - 1;
  g.open(
    `<h2>${ten}</h2><p>${loi} Chọn một trong ba nhé.</p>${theHtml(g, q)}<button class="plain" data-sau>${con ? `Để sau, còn ${con} phần nữa` : 'Để sau'}</button>`,
    (b) => {
      b.querySelector('[data-sau]').onclick = () => g.sheet.close();
      noiThe(b, g, q, (r) => {
        if (choBa(g.S).length) {
          setTimeout(() => {
            if (g.sheet.open && b.querySelector('.row.du[role=status]')) moQua(g);
          }, 700);
          return;
        }
        g.sheet.close();
        g.daChonQua?.(r);
      });
    },
  );
}
