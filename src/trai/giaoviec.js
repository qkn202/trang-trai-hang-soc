// Giao việc chính, lời cảm ơn, cảnh kết
import * as R from '../rules.js';
import { SPOT } from '../world.js';
import { loiCamOn } from '../loicamon.js';
import { dangChay } from '../demgio.js';
import { chung, goi } from './chung.js';
import { $, mang, S, save } from './trangthai.js';
import { icon, folk, owl, bits, gioNay, snd } from './canh.js';
import { toScreen } from './mayquay.js';
import { pic, hint, TEN, fly } from './giaodien.js';
import { sheet } from './bongbong.js';
import { open } from './bang.js';
import { bao, openOrder } from './bangdon.js';
import { dien } from './diencanh.js';
import { ghiGiup } from './suasang.js';
import { layNl } from '../laynl.js';

/** Giao việc chính. k: món người chơi chọn lấy thay Sickle (laynl.js), bỏ trống là lấy Sickle. */
export function give(k = null) {
  const o = S.order,
    gio0 = dangChay(S, gioNay()),
    lay = k ? layNl(S, -1, k) : null,
    r = k ? lay?.r : R.deliver(S);
  if (!r) return openOrder();
  chung.giaoSau = performance.now() + 400;
  if (r.id) ghiGiup(gio0);
  const [x, y] = toScreen(SPOT.molly.x, 1.6, SPOT.molly.z);
  Object.entries(o.need).forEach(([k]) => {
    const [a, b] = [innerWidth / 2, innerHeight - 130];
    const e = document.createElement('img');
    e.src = icon[k];
    e.className = 'fly';
    $('#hud').append(e);
    e.animate([{ transform: `translate(${a}px,${b}px)` }, { transform: `translate(${x}px,${y}px) scale(.6)` }], {
      duration: 620,
      easing: 'ease-in',
    }).onfinish = () => e.remove();
  });
  folk.by.molly.wave = 3.2;
  if (S.stage >= 3 && Object.keys(o.need).some((k) => k.startsWith('banh'))) folk.by.ron.wave = 5;
  owl.fly();
  snd.win();
  setTimeout(
    () => {
      if (lay) return goi.bayNl(lay);
      fly('xu', x, y, '#xu', 5);
      snd.coin();
    },
    o.viec ? 60 : 620,
  );
  save();
  if (r.id)
    void dien(r.id).then(() => {
      if (r.phan) {
        chung.drawn = '';
        bao(`cho cháu ${r.phan} bao phân bón. Luống nào đất nghèo thì cầm Phân bò quét lên nhé.`, 6, { ai: 'molly' });
      }
    });
  else camOn(o.who ?? 'molly');
}
/**
 * Người nhờ cảm ơn bằng giọng của mình: đứng trong khung hình thì nói ngay trên đầu, không thì lời hiện ở dòng nhắc.
 */
chung.vuaGiao = null;
chung.vayTay = null; // đang mở bảng đơn thì câu cảm ơn nằm ngay đầu bảng; đóng bảng thì người đó vẫy tay
sheet.addEventListener('close', () => {
  chung.vuaGiao = null;
  if (!chung.vayTay || chung.dang) return;
  const p = folk.by[chung.vayTay];
  chung.vayTay = null;
  if (p?.on) vuiMung(p);
});
function vuiMung(p) {
  p.wave = 3.2;
  if (!p.s.visible) return;
  const [x, y, z] = folk.dau(p.ten);
  bits.burst(x, y, z, 14, ['#ff8fa3', '#ffd166', '#fff1d6'], { up: 2.2, out: 1.3, size: 0.045, life: 1.1, g: 2.4 });
}
function camOn(ten) {
  if (sheet.open) {
    chung.vuaGiao = [ten, loiCamOn(ten, S.dem?.don ?? 0)];
    chung.vayTay = ten;
    return;
  }
  const p = folk.by[ten],
    cau = loiCamOn(ten, S.dem?.don ?? 0);
  if (p?.on && p.s.visible) {
    vuiMung(p);
    $('#hint').classList.remove('on');
    chung.hintT = 0;
    goi.noiNho(ten, cau);
    if (chung.nhoAi === ten) return;
  }
  hint(`${TEN[ten]}: ${cau}`, 4.5);
}
function ending() {
  if (S.story >= R.STORY.length) {
    open(
      `<div class="speaker">${pic('molly', 'Bác Molly')}<div><h2>Hết chương ba</h2><p>Sinh nhật vui nhất của bác Molly, sau ${S.day} ngày và ${S.stats.harvests} lần thu hoạch.</p></div></div><p>Cây đèn trời đã dựng cạnh sân: chạm vào là thả được một ngọn. Người nhà bắt đầu nhờ những món mới, và mỗi món nấu nhiều thì lên tay nghề.</p><button class="go wide">Ở lại Hang Sóc</button>`,
      (b) => {
        b.querySelector('.go').onclick = () => sheet.close();
      },
    );
    return;
  }
  if (S.story === R.CHUONG2) {
    open(
      `<div class="speaker">${pic('molly', 'Bác Molly')}<div><h2>Hết chương hai</h2><p>Chín kim cùng trỏ Ở nhà, sau ${S.day} ngày và ${S.stats.harvests} lần thu hoạch.</p></div></div><p>Cả tám trò của người nhà đã mở. Harry cũng vừa bày trò Dò Mìn, chạm vào Harry là chơi được. Mỗi ngày có một trò được mời với quà nhân đôi, thứ Sáu chốt Cúp Nhà, thứ Bảy đổi mùa. Mà khoan, Ginny đang đứng sau lưng mẹ, đặt ngón tay lên môi ra hiệu với bạn.</p><button class="go wide">Chơi tiếp</button>`,
      (b) => {
        b.querySelector('.go').onclick = () => sheet.close();
      },
    );
    return;
  }
  if (S.story !== R.CHUONG1) return false;
  open(
    `<div class="speaker">${pic('molly', 'Bác Molly')}<div><h2>Hết chương một</h2><p>Bốn kim đã về nhà sau ${S.day} ngày và ${S.stats.harvests} lần thu hoạch${S.stats.lun ? `. Bạn ném ${S.stats.lun} thần lùn vườn` : ''}.</p></div></div><p>Chương hai, năm kim còn lại: Fred và George đang quậy gì đó sau kho, còn ba người nữa ở rất xa. ${mang ? `Từ giờ trại chạy theo giờ thật: lúa chín sau vài phút, bí cần vài giờ, và cây vẫn lớn khi bạn đi vắng. Tuần này trên đồi là mùa ${R.seasonOf(S).vi}.` : 'Mỗi người về lại bày thêm một trò.'}</p><button class="go wide">Chơi tiếp</button>`,
    (b) => {
      b.querySelector('.go').onclick = () => sheet.close();
    },
  );
}
/* cho các phần nạp trước gọi tới */
Object.assign(goi, { give, camOn, ending });
