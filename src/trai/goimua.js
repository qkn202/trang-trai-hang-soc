// Vẽ bùa gọi mưa
import * as R from '../rules.js';
import { Dua } from '../phep.js';
import { chung, goi } from './chung.js';
import { $, S, save } from './trangthai.js';
import { field, folk, mua, snd } from './canh.js';
import { shake } from './mayquay.js';
import { hint } from './giaodien.js';
import { VM } from './giaodon.js';

/* ---------- gọi mưa ---------- */
export const dua = new Dua($('#phep'));
export function moPhep() {
  if (chung.dang || dua.on) return;
  if (!R.canRain(S)) {
    hint('Đũa cần nghỉ. Sáng mai mới gọi mưa được tiếp.');
    snd.no();
    return;
  }
  goi.xay.close();
  $('#hint').classList.remove('on');
  chung.hintT = 0;
  document.body.classList.add('phep');
  snd.phep();
  dua.open({
    tay: () => {
      snd.start();
      snd.tick();
    },
    hut: () => {
      snd.no();
      folk.by.arthur.wave = 1.5;
      $('#phepLoi').textContent = [
        'Gần đúng rồi! Vòng tròn trước, rồi kéo thẳng xuống.',
        'Vẽ to hơn một chút, liền một nét nhé.',
      ][Math.floor(Math.random() * 2)];
    },
    xong: (d) => {
      document.body.classList.remove('phep');
      goiMua(d);
    },
  });
}
export function goiMua(d) {
  VM.sapMua();
  const r = R.castRain(S, d);
  if (!r) return;
  VM.mua(r.tot);
  const P = field.plots,
    x = P.map((p) => p.x),
    z = P.map((p) => p.z),
    a = Math.min(...x),
    b = Math.max(...x),
    c = Math.min(...z),
    e = Math.max(...z);
  mua.start({ x: (a + b) / 2, z: (c + e) / 2, w: (b - a) / 2 + 1.6, d: (e - c) / 2 + 1.6 }, r.tot);
  field.acc = 9;
  snd.sam();
  snd.phep();
  shake.v = 0.6;
  $('#phepLoi').textContent = 'Vẽ một vòng tròn, rồi kéo thẳng xuống.';
  if (S.order.viec?.[0] !== 'mua')
    hint(r.tot ? 'Nét đũa tuyệt đẹp! Mưa kèm cầu vồng, cây lớn thêm một đoạn.' : 'Mưa rồi! Mọi luống đều đủ nước.', 5);
  save();
}
$('#dua').onclick = () => {
  snd.start();
  moPhep();
};
$('#thoiPhep').onclick = () => {
  dua.close();
  document.body.classList.remove('phep');
  $('#phepLoi').textContent = 'Vẽ một vòng tròn, rồi kéo thẳng xuống.';
};
/* cho các phần nạp trước gọi tới */
Object.assign(goi, { dua, moPhep });
