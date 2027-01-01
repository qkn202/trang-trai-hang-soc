// Trang "Tuần này" trong sổ cân của bác Hagrid và lời bác nói sau khi cân. Luật ở cantuan.js. Chỉ tải khi cần.
import { CROPS, HUY, huyCua, tenNho } from './rules.js';
import { MUA_TUAN, SO_MAU, Y_TUAN, chonBac, haiBac, mocKe, quaDong, tuanNay } from './cantuan.js';
import { MAU, mauDat } from './ao.js';
import { TEN_Y } from './hangtuan.js';

const so = (n) => n.toLocaleString('vi-VN'),
  thuong = (t) => t.replace(/^./, (c) => c.toLowerCase()),
  hoa = (t) => t.replace(/^./, (c) => c.toUpperCase());
/**
 * 24 lời của bác: tám theo giống, tám theo mốc (mỗi mốc hai câu, từ chưa có tới Vàng), tám theo cách chăm (đất, nước,
 * chỗ đặt, đổi giống, mưa, tay gặt, sương, đủ cả).
 */
export const LOI = [
  'Bó lúa chắc nịch. Fang ngửi một cái rồi hắt hơi suốt buổi.',
  'Đậu nặng thế này, leo cọc chắc mỏi tay lắm. À, đậu làm gì có tay.',
  'Quả bí này bác ôm vừa một vòng tay. Vòng tay của bác nhé.',
  'Chùm mận cứ đòi bay khỏi cân. Bác phải xòe ô chặn lại đấy.',
  'Kèn nó thổi ngay trên cân. Bác đợi hết bài mới đọc được số.',
  'Củ này nhảy khỏi cân ba lần. Bác cân đúng lúc nó đang rơi xuống.',
  'Rổ dâu vơi một quả là tại bác. Có nếm thì mới chấm được chứ.',
  'Nó khóc to quá nên bác bịt tai mà cân. Mắt bác vẫn đọc rõ số.',
  'Chưa tới Đồng, nhưng lá xanh thế kia là cây nó quý cháu rồi.',
  'Nhẹ một chút thôi. Tưới đều rồi vụ sau mình lại cân.',
  'Đồng rồi đấy! Để bác tìm cái đinh treo lên cho cháu.',
  'Cỡ Đồng. Luống đầu tiên của bác ngày xưa chẳng được thế này.',
  'Bạc! Bác lau cân hai lần cho chắc là mình không nhìn nhầm.',
  'Cỡ Bạc, sáng choang. Fang soi vào đó rồi sủa chính nó.',
  'Vàng! Bác không khóc đâu, bụi bay vào mắt ấy mà.',
  'Cỡ Vàng! Bác mà đang đội mũ thì bác ngả mũ rồi.',
  'Đất còn gầy đấy. Cháu bón cho nó một bữa, vụ sau nó trả công.',
  'Cây này có lúc khát, bác nhìn cuống là biết. Tưới đều tay nhé.',
  'Luống này thiếu hàng xóm. Tổ ong, bù nhìn hay giếng, tùy giống mà đặt.',
  'Trồng mãi một giống thì đất cũng chán. Vụ sau cháu đổi cây khác xem.',
  'Thiếu một trận mưa gọi cho đẹp. Bác thì chịu, bác chỉ có cái ô thôi.',
  'Nhát gặt hơi vội, rơi mất mấy phần ngon. Quét gọn một đường là đủ.',
  'Luống này dính sương, bác thương quá. Treo đèn gần đó cho nó ấm nhé.',
  'Đất, nước, chỗ đứng, tay gặt, cái gì cũng đủ. Bác hết chuyện mách rồi.',
];
const LAN = { 0.5: 'gấp rưỡi', 1: 'gấp đôi' },
  CHAM = [
    ['nuoc', 'Tưới đều suốt lúc cây lớn', 250],
    ['dat', 'Đất màu mỡ lúc gặt', 250],
    ['tay', 'Gặt sạch liền tay', 150],
    ['gan', 'Chỗ đặt hợp giống', 100],
    ['doi', 'Khác giống vụ trước', 100],
    ['bua', 'Gọi mưa thật đẹp', 100],
  ],
  GAN = { lua: 'gần bù nhìn', nhay: 'gần giếng' };
const hinh = (g, k) => `<img src="${g.icon(k) ?? ''}" alt="">`;

/** Trang tuần này. g: như của sổ trại, thêm moCan() và huyVe(n, i). */
export function moTuan(g, vua = '') {
  const s = g.S,
    c = tuanNay(s);
  if (!c) return g.moCan();
  const h = huyCua(c.d),
    ke = mocKe(c),
    [dm, dn] = quaDong(c.tuan),
    ten = CROPS[c.cay].vi,
    qua = [
      `${dn} ${tenNho(dm)}`,
      'chọn một trong hai món bày',
      c.nhan < 3
        ? c.mau < SO_MAU
          ? `màu sơn ${thuong(mauDat('c', c.mau + 1))} <i class="chamMau" style="--c:${MAU.m[`c${c.mau + 1}`][1]}"></i>`
          : 'món bày lớn'
        : 'đã nhận',
    ];
  const moc = HUY.map(
    ([t, n], i) =>
      `<li class="${h > i ? 'co' : ''}">${g.huyVe(h, i)}<span><b>${t}, ${so(n)} điểm</b><small>${h > i ? (i === 0 ? `Đã nhận ${qua[0]}` : i === 1 ? (c.bac.includes(c.tuan) ? 'Chọn quà ở trên nhé' : 'Đã nhận quà') : c.so[2] <= SO_MAU ? `Đã nhận màu sơn ${thuong(mauDat('c', c.mau))} <i class="chamMau" style="--c:${MAU.m[`c${c.mau}`][1]}"></i>` : 'Đã nhận món bày lớn') : hoa(qua[i])}</small></span></li>`,
  ).join('');
  const bac = c.bac
    .map(
      (t) =>
        `<h3 class="tieu">Quà huy chương Bạc</h3><div class="baQua hai2" data-tuanbac="${t}" role="group" aria-label="Chọn một trong hai">${haiBac(
          t,
        )
          .map(
            (q, i) =>
              `<button class="theQua" data-bac="${i}"><span class="anhQua">${hinh(g, q.hinh)}<i>+${q.n}</i></span><span class="chuQua"><b>${q.ten}</b><small>${q.nho}</small></span><em class="chonNut">Chọn</em></button>`,
          )
          .join('')}</div>`,
    )
    .join('');
  const su = c.su.length
    ? `<h3 class="tieu">Các tuần đã qua</h3><ul class="daiHuy">${[...c.su]
        .reverse()
        .map(
          ([, k, hu, d]) =>
            `<li aria-label="${CROPS[k].vi}: ${so(d)} điểm, ${hu ? `cỡ ${HUY[hu - 1][0]}` : 'chưa tới Đồng'}"><span>${hu ? g.huyVe(hu, hu - 1) : '<i class="trongHuy"></i>'}</span>${hinh(g, k)}<small>${so(d)}</small></li>`,
        )
        .join('')}</ul>`
    : '';
  g.open(
    `<div class="speaker"><img src="assets/mat-hagrid.webp" alt=""><div><h2>Hội cân tuần này</h2><p>${vua || LOI[c.loi] || `Tuần này bác cân ${ten.toLowerCase()}. Luống nào đẹp nhất thì cháu gặt cho bác xem.`}</p></div></div>
  <div class="theSo" role="tablist" aria-label="Sổ cân"><button role="tab" aria-selected="true">Tuần này</button><button role="tab" aria-selected="false" data-kyluc>Kỷ lục</button></div>${bac}
  <div class="row tuanCan">${hinh(g, c.cay)}<span><b>${ten}</b><small>${c.d ? `Tốt nhất ${so(c.d)} điểm${ke ? `, thêm ${so(ke[1])} là tới ${ke[0]}` : ''}` : 'Chưa cân luống nào'}</small><i class="thangHuy" style="--k:${Math.max(0, Math.min(100, ((c.d - 1000) / 850) * 100)).toFixed(0)}%" aria-hidden="true"></i></span></div>
  <p class="yBac">Tuần này bác để ý <b>${TEN_Y[c.y]}</b>, chấm ${LAN[Y_TUAN[c.y]]}.</p><ul class="mocCan">${moc}</ul>
  <details class="chuyen"><summary><b>Bác chấm những gì</b></summary><ul class="chamCan"><li><span>Cây nào cũng có sẵn</span><b>${so(1000 + MUA_TUAN)}</b></li>${CHAM.map(([k, t, n]) => `<li class="${k === c.y ? 'y' : ''}"><span>${k === 'gan' ? `Đặt ${GAN[c.cay] ?? 'gần tổ ong'}` : t}</span><b>${so(n * (1 + (k === c.y ? Y_TUAN[k] : 0)))}</b></li>`).join('')}</ul><p>Cân lên cân xuống có khi lệch 40 điểm. Chạm vào cây đang lớn thì bác mách còn thiếu gì.</p></details>${su}<button class="go wide">Đóng</button>`,
    (b) => {
      b.querySelector('.go.wide').onclick = () => g.sheet.close();
      b.querySelector('[data-kyluc]').onclick = () => {
        g.snd.tick();
        g.moCan();
        document.querySelector('#sheetBody .theSo [aria-selected=true]')?.focus({ preventScroll: true });
      };
      b.querySelectorAll('[data-bac]').forEach((x) => {
        x.onclick = () => {
          const q = chonBac(s, +x.parentElement.dataset.tuanbac, +x.dataset.bac);
          if (!q) return g.snd.no();
          g.snd.win();
          g.luu();
          moTuan(g, `${hoa(q.ten)} đây, bác gói sẵn rồi. Cháu mở Xây là thấy.`);
        };
      });
    },
  );
}
let gom = null;
/**
 * Vừa gặt giống của tuần. Quét liền mấy luống thì gom lại báo một lần, lấy luống nặng nhất. r: kết quả ghiTuan, cho:
 * giây chờ trước khi báo, coQua: gọi khi có quà để mời chạm vào bác.
 */
export function khoe(g, r, cho, coQua) {
  const o = (gom ??= { n: 0, w: -1, cao: false, qua: [], cho: 0 });
  o.n += 1;
  if (r.w > o.w) Object.assign(o, { w: r.w, huy: r.huy, loi: r.loi });
  o.cao ||= r.cao;
  o.ke = r.ke;
  o.nhat = Math.max(r.cu, r.w, o.nhat ?? 0);
  o.qua.push(...r.qua);
  o.cho = Math.max(o.cho, cho);
  clearTimeout(o.hen);
  if (r.qua.length) coQua?.();
  o.hen = setTimeout(() => {
    gom = null;
    const mau = o.qua.find((q) => q.mau)?.mau,
      co = o.huy ? `, cỡ ${HUY[o.huy - 1][0]}` : '';
    if (!o.cao && o.huy === 3) return; /* đã có Vàng thì thôi nhắc */
    g.hint(
      mau
        ? `Hội cân tuần: ${so(o.w)} điểm, cỡ Vàng! Bác Hagrid tặng màu sơn ${thuong(mau)}.`
        : o.qua.length
          ? `Hội cân tuần: ${so(o.w)} điểm${co}! Chạm vào bác Hagrid để xem quà.`
          : o.cao
            ? `Hội cân tuần: ${so(o.w)} điểm${co}.${o.ke ? ` Thêm ${so(o.ke[1])} là tới ${o.ke[0]}.` : ''} Bác Hagrid: “${LOI[o.loi]}”`
            : `Bác Hagrid chấm ${so(o.w)} điểm, tuần này tốt nhất vẫn là ${so(o.nhat)}. “${LOI[o.loi]}”`,
      6.5,
    );
    if (o.qua.length) g.snd.win();
  }, o.cho * 1000);
}
