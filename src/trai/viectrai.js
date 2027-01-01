// Trận Quidditch, lên cấp, pháo hoa
import * as THREE from '../../vendor/three.min.js';
import * as R from '../rules.js';
import * as K from '../cap.js';
import * as H5 from '../hogluat.js';
import { clamp } from '../kit.js';
import { TranDau } from '../trandau.js';
import { nightAt } from '../light.js';
import { tenCay, tuanNay } from '../cantuan.js';
import { bacPhao } from '../luattro.js';
import { chung, goi } from './chung.js';
import { $, S, save } from './trangthai.js';
import { scene, cam, folk, phao, bits, gioNay, snd } from './canh.js';
import { view, quay, thaMay } from './mayquay.js';
import { hint } from './giaodien.js';
import { sheet } from './bongbong.js';
import { doi, G, ranTay, hangDoi, soMo } from './diencanh.js';
import { gatLuc, moQuaBa } from './socan.js';
import { manTrong, baoGiup } from './suasang.js';
import { dua } from './goimua.js';
import { xay } from './xay.js';
import { act } from './ruong.js';
import { daTai, mayAnh } from './chupanh.js';
import { chuan } from './hogsmeade.js';
import { choLon, xongXay } from './datdai.js';

export const tranDau = new TranDau({ scene, bits, snd, folk });
/** Trận thứ Bảy: xem một lần mỗi tuần, tỉ số do tuần quyết định nên ai cũng thấy như nhau. */
async function xemTran() {
  if (chung.dang || view.film || tranDau.on) return;
  await chuan('sanbong');
  const r = K.xemTran(S),
    c = choLon('sanbong');
  if (!r || !c) return;
  save();
  chung.drawn = '';
  const T = $('#tran'),
    [x, z] = [c[0], c[1] + 0.32];
  document.body.classList.add('xemPhao');
  quay(x, 1.55, z, innerHeight > innerWidth ? 18.5 : 11);
  T.querySelector('button').onclick = () => {
    tranDau.bo = true;
  };
  const diem = await tranDau.chieu({
    x,
    z,
    kq: r,
    coMat: (t) => !!folk.by[t]?.on,
    doi,
    noi: (t) => hint(t, 3),
    bang: (h) => {
      T.hidden = !h;
      if (h) T.querySelector('p').innerHTML = h;
    },
  });
  document.body.classList.remove('xemPhao');
  thaMay();
  await doi(0.6);
  moQuaBa(r.ba, [
    `Hết trận, ${Math.max(...diem)} : ${Math.min(...diem)}`,
    'Bác Hagrid có quà cho khán giả ngoan, thứ Bảy tuần sau lại đấu.',
  ]);
  chung.drawn = '';
}
/** Mỗi giây một lần: thợ xong việc, trại lên cấp. */
chung.diXa = false; /* vừa ở làng hay trại bạn về thì tính là một lần quay về */
chung.trT = 1.5;
let baoCap = 0;
let phoThu = false;
const choNhan = () => K.moRong(S) && K.capTrai(S) > (S.capNhan ?? 1);
export function viecTrai(dt) {
  if ((chung.trT -= dt) > 0) return;
  chung.trT = 1;
  {
    const c = chung.khach ? null : tuanNay(S);
    if (c && !c.gioi && chung.hintT <= 0 && manTrong() && ranTay()) {
      c.gioi = 1;
      hint(`Tuần này bác Hagrid mở hội cân ${tenCay(c).toLowerCase()}. Xem ở sổ trại, thẻ Hôm nay.`, 6);
    }
  }
  if (hangDoi.nhip()) return;
  if (chung.choGiup && manTrong() && chung.hintT <= 0) baoGiup();
  if (!phoThu && manTrong() && H5.hogMo(S) && !H5.buoc5(S) && !Object.keys(H5.thieu5(S)).length) {
    phoThu = true;
    void goi.dayDu.then(() => G.pho.tai());
  }
  /* đủ hàng chặng đầu: tải phố lúc rảnh để lần đầu sang làng không phải chờ */
  /* đợi ba giây trống để không chen trước bảng Hết chương ba */
  chung.nghiGio =
    S.that &&
    S.story >= R.STORY.length &&
    !S.gioThuong &&
    manTrong() &&
    ranTay() /* đang quét dở hay vừa nhả tay thì đếm lại từ đầu */
      ? chung.nghiGio + 1
      : 0;
  if (chung.nghiGio > 3 && !hangDoi.co('gio')) hangDoi.them('gio');
  if (!K.moRong(S) || chung.dang || chung.nghiTro || !soMo()) return;
  if (!daTai.khudat) chuan();
  const ban = sheet.open || mayAnh.on || xay.on || dua.on || view.film || act.kind || chung.vang || chung.dangBan;
  if (!ban) {
    const k = K.xongTho(S, K.gioTrai(S, gioNay()));
    if (k) {
      xongXay(k);
      return;
    }
  }
  if (ban || performance.now() - gatLuc < 1800 || chung.hintT > 0 || !choNhan() || baoCap === K.capTrai(S)) return;
  /* chỉ báo và để huy hiệu mời bấm, không tự mở thiệp chắn giữa lúc người chơi đang làm việc */
  baoCap = K.capTrai(S);
  chung.drawn = '';
  snd.win();
  $('#trai').animate?.([{ scale: '1' }, { scale: '1.35' }, { scale: '1' }], {
    duration: 620,
    easing: 'cubic-bezier(.2,1.6,.4,1)',
  });
  hint(
    S.capNhan === undefined
      ? 'Sổ trại có sẵn món quà đầu tiên. Bấm huy hiệu nhận quà bên phải nhé.'
      : `Trại lên cấp ${baoCap}! Bấm huy hiệu để nhận quà.`,
    5,
  );
}

/** Bắn một quả vào khoảng trời đang thấy. u, w: chỗ nở trên màn hình (-1 tới 1), kieu: xem phao.js. */
const tia = new THREE.Vector3();
function banTroi(u, w, kieu = 'cau', co = 1) {
  w = 0.33 + clamp(w, 0, 0.8) * 0.26;
  /* luôn nở dưới dải đen trên cùng và trên nóc nhà */
  tia.set(u, w, 0.5).unproject(cam).sub(cam.position).normalize();
  const xa = 31;
  phao.ban(
    cam.position.x + tia.x * xa,
    cam.position.y + tia.y * xa,
    cam.position.z + tia.z * xa,
    chung.calm && !['tim', 'chuw'].includes(kieu) ? 'lieu' : kieu,
    cam,
    co * (innerHeight > innerWidth ? 0.95 : 1.36),
  );
  if (!chung.nghiTro) snd.no2();
}
/* Hộp pháo hoa: ban ngày thì Fred tung Bột Tối Peru cho trời sập tối trước. Góp được nhiều sao thì pháo nhiều kiểu
   hơn. */
chung.toi = 0;
chung.toiDich = 0;
chung.dangBan = false;
const KIEU = [
  ['cau', 'cau', 'lieu'],
  ['vong', 'tim'],
  ['chuw', 'lieu'],
  ['snitch', 'vong'],
  ['phuong', 'kylan'],
  ['rong'],
];
async function banPhao() {
  const o = S.do.find((q) => q.k === 'phaohoa');
  if (!o || chung.dangBan || chung.dang || view.film) return;
  chung.dangBan = true;
  const [x, z] = R.center(R.ITEMS.phaohoa, o),
    b = Math.max(1, bacPhao(S)),
    sang = nightAt(S.t) < 0.6;
  document.body.classList.add('xemPhao');
  hint(sang ? 'Fred tung một nắm Bột Tối Peru. Nhìn lên trời!' : 'Châm ngòi rồi! Nhìn lên trời!', 4);
  if (sang) {
    snd.phep();
    for (let i = 0; i < 40; i++)
      bits.add(
        x,
        0.8,
        z,
        (Math.random() - 0.5) * 5,
        1 + Math.random() * 2.4,
        (Math.random() - 0.5) * 5,
        0.2,
        0.16,
        0.2,
        ['#2a2238', '#1b1626', '#3d3352'][i % 3],
        1.5,
        0.4,
      );
  }
  chung.toiDich = 1;
  quay(x, 1.6, z, innerHeight > innerWidth ? 17 : 14);
  folk.all.forEach((p, i) => {
    if (p.on) p.wave = 2 + (i % 4);
  });
  await doi(1.7);
  chung.nguaDich = 1;
  await doi(chung.calm ? 0.4 : 1.5);
  const DS = KIEU.slice(0, b).flat(),
    n = chung.calm ? 5 : 8 + b * 3,
    doc = innerHeight > innerWidth,
    ngang = doc ? 0.46 : 0.66,
    ban = (...a) => {
      banTroi(...a);
      bits.burst(x + (Math.random() - 0.5) * 1.1, 1.1, z, 8, ['#ffd35a', '#ff8a5a', '#fff1d6'], {
        up: 5,
        out: 0.8,
        size: 0.04,
        life: 0.6,
        g: 3,
      });
    };
  for (let i = 0; i < n; i++) {
    const kieu = i < 2 ? 'cau' : i % 2 ? DS[(i * 5 + b) % DS.length] : 'cau',
      hinh = !['cau', 'vong', 'lieu'].includes(kieu);
    ban(
      hinh ? (i % 4 < 2 ? -0.3 : 0.3) * (doc ? 0.6 : 1) : (((i * 0.618) % 1) * 2 - 1) * ngang,
      hinh ? 0.45 : 0.18 + ((i * 0.37) % 1) * 0.58,
      kieu,
    );
    await doi(hinh ? 1.3 : 0.46);
  }
  const to = [null, 'tim', 'chuw', 'snitch', 'phuong', 'rong'][b - 1];
  if (to) {
    await doi(0.7);
    ban(0, 0.44, to, doc ? 1.05 : 1.25);
    await doi(2.2);
  }
  for (let i = 0; i < (chung.calm ? 1 : 5); i++) {
    ban((i / 2 - 1) * ngang, 0.6 - Math.abs(i - 2) * 0.15, i % 2 ? 'cau' : 'lieu', 1.1);
    await doi(0.09);
  }
  await doi(2.6);
  chung.nguaDich = 0;
  await doi(0.9);
  chung.toiDich = 0;
  thaMay();
  document.body.classList.remove('xemPhao');
  chung.dangBan = false;
  const T = [0, 90, 240, 500, 1000, 2000][b];
  hint(
    T
      ? `Góp đủ ${T.toLocaleString('vi-VN')} sao ở các trò, Fred thêm pháo mới.`
      : 'George bảo: hết pháo to hơn rồi. Tạm thời thôi.',
    4.5,
  );
}
/* cho các phần nạp trước gọi tới */
Object.assign(goi, { xemTran, choNhan, banTroi, banPhao });
