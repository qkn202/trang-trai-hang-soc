// Mục tiêu đang ghim, mở khu đất, xây món lớn
import * as R from '../rules.js';
import * as K from '../cap.js';
import { streamZ, GUONG } from '../dat.js';
import { BIEN } from '../datmoi.js';
import { huyCap } from '../sotrai.js';
import { hangCua } from '../ngan.js';
import { napGhim } from '../ghimnap.js';
import { coQuaNgay } from '../homnay.js';
import { chung, goi } from './chung.js';
import { $, S, cuaMinh, save } from './trangthai.js';
import { bits, gioNay, datMoi, snd, bay } from './canh.js';
import { view, oTrai, shake, quay, thaMay } from './mayquay.js';
import { pic, hint, datKhung, VIEC, hinhViec, num } from './giaodien.js';
import { sheet } from './bongbong.js';
import { openHoi } from './banghoi.js';
import { doi, hangDoi } from './diencanh.js';
import { tro } from './trochoi.js';
import { HOI_TRA, hoiTra, manTrong } from './suasang.js';
import { xay, cuaHang } from './xay.js';
import { buzz } from './ruong.js';
import { hogBang, chuan } from './hogsmeade.js';
import { hinhBang, dungFloo } from './thambanbe.js';
import { soTrai } from './hoivale.js';

/* ---------- thẻ mục tiêu đang ghim ---------- */
export let theGhim = null;
export const taiGhim = () =>
  napGhim()
    .then(({ TheGhim }) => {
      theGhim = new TheGhim(
        {
          get S() {
            return cuaMinh();
          },
          so: soTrai,
          sheet,
          snd,
          hint,
          luu: () => {
            save();
            chung.drawn = '';
          },
          gio: () => gioNay(),
          ranh: () => manTrong() && oTrai() && chung.hintT <= 0,
          hinh: (k) => soTrai.hinh(k),
          hinhBep: hinhBang,
          hinhTay: hinhViec,
          tenTay: (k) => VIEC[k],
          huy: (c, p) => huyCap(c, p),
          xu: pic('xu'),
          khung: () => datKhung(),
          mung: (e) => {
            const q = $('#cotTrai').getBoundingClientRect();
            num(q.left + 40, q.top, 'Xong!', 'mục tiêu');
            buzz(20);
          },
          toi: toiGhim,
        },
        $('#theGhim'),
      );
    })
    .catch((e) => console.warn('chưa tải được phần ghim', e));
/** Bấm thẻ ghim thì mở đúng bảng của mục tiêu đó. */
export function toiGhim(l, m) {
  if (soTrai[l] && ['lon', 'dat', 'cuoi', 'hog', 'lang'].includes(l)) return void soTrai[l](m);
  if (l === 'mon') {
    const gian = R.NHA_MUA.includes(m)
      ? 'nha'
      : ['luong', 'gieng', 'tong', 'bunhin', 'den', 'cay'].includes(m)
        ? 'nong'
        : 'trang';
    cuaHang.mo(gian);
    return void $(`#sheetBody [data-mon="${m}"]`)?.scrollIntoView({ block: 'center' });
  }
  ({
    hoi: () => openHoi(),
    quan: () => hogBang.moBep('quan'),
    tet: () => chung.hoiTet?.mo(),
    cap: () => soTrai.mo('nay'),
    sao: () => tro.danhSach(),
    hang: () => hangCua(m)?.mo(soTrai),
  })[l]?.();
}
for (const g of [xay.g, xay.ao.g, cuaHang.g, soTrai.g]) ((g.hoiTra = hoiTra), (g.hoiTu = HOI_TRA));
$('#trai').onclick = async () => {
  snd.start();
  const dau = S.capNhan === undefined,
    r = K.nhanCap(S);
  hangDoi.bo('so');
  if (!r) {
    snd.pop();
    if (coQuaNgay(S)) soTrai.chonQua();
    else soTrai.mo();
    return;
  }
  save();
  chung.drawn = '';
  snd.big();
  const cham = setTimeout(() => hint('Đang bê quà ra, chờ một chút nhé…', 5), 350);
  await chuan();
  clearTimeout(cham);
  $('#hint').classList.remove('on');
  chung.hintT = 0;
  soTrai.len(r, dau);
  dungFloo();
};
/** Mở một khu: máy quay tới nơi, bụi rậm rạp xuống, đất trống hiện ra. */
export async function moKhu(k) {
  const [bx, bz] = BIEN[k];
  chung.xemSo++;
  await chuan();
  document.body.classList.add('xemPhao');
  quay(bx * 1.24, 0.3, bz, chung.calm ? view.d : view.d * 0.56);
  await doi(chung.calm ? 0.1 : 0.9);
  datMoi.phatQuang(k);
  snd.phep();
  for (let i = 0; i < 4; i++)
    setTimeout(() => {
      snd.la();
      snd.go();
    }, i * 420);
  await doi(1.4);
  bay();
  datMoi.veHoang();
  await doi(1.3);
  snd.big();
  shake.v = 0.5;
  for (let i = 0; i < 3; i++)
    bits.burst(bx * 1.24 + (i - 1) * 2, 0.8, bz + (i % 2) * 2, 36, ['#ffd35a', '#8cc05a', '#fff1d6', '#f29ab4'], {
      up: 4,
      out: 3,
      size: 0.05,
      life: 1.5,
      g: 4,
    });
  document.body.classList.remove('xemPhao');
  hint(
    {
      ao: 'Bãi ven ao đã quang! Hạt dâu tây có sẵn trong khay.',
      doi: 'Ba Dư dẫn cả đàn cừu tới ở luôn. Chạm vào để xén len.',
      sau: 'Đất đen bên suối! Luống đặt ở đây lâu khô gấp đôi.',
      rung: 'Bìa rừng đã quang! Nhân sâm có sẵn trong khay, nhổ lúc trời tối thì được thêm.',
    }[k],
    6,
  );
  await doi(1.6);
  thaMay();
  chung.drawn = '';
}
export const choLon = (k) =>
  k === 'guong'
    ? [GUONG.x, streamZ(GUONG.x)]
    : (() => {
        const o = S.do.find((q) => q.k === k);
        return o ? R.center(R.ITEMS[k], o) : null;
      })();
/** Chỗ để vật liệu của món đang góp tiền: cạnh món đó, chưa có món thì ở chỗ sẽ dựng. */
export const DS_GOP = [...Object.keys(K.LON), 'rung'],
  choGop = (k) => {
    if (k === 'rung') return [BIEN.rung[0] - 1.6, BIEN.rung[1] + 1.2];
    if (k === 'guong') return [GUONG.x - 2.2, streamZ(GUONG.x) + 1.9];
    const it = R.ITEMS[k],
      c = choLon(k);
    if (c) return [c[0], c[1] + it.d * 0.365 + 0.75];
    const [i, j] = K.LON[k].canh,
      q = R.choGan(S, k, [i, j]);
    return R.center(it, q ?? { i, j, r: 0 });
  };
/**
 * Chỗ góp của từng công trình, nhớ lại tới khi sân đổi (bay() xoá sổ này): tìm chỗ trống là việc nặng, không làm mỗi
 * khung hình.
 */
let gopNho = {};
chung.gopKy = null;
export const choGopNho = (k) => {
  if (chung.gopKy?.[0] !== S || chung.gopKy[1] !== S.do.length || chung.gopKy[2] !== S.plots.length) {
    gopNho = {};
    chung.gopKy = [S, S.do.length, S.plots.length];
  }
  return (gopNho[k] ??= choGop(k));
};
/** Thợ vừa nhận việc. */
async function khoiCong(k) {
  await chuan(k);
  bay();
  const [x, z] = choLon(k);
  quay(x, 1.0, z, chung.calm ? view.d : view.d * 0.48);
  await doi(chung.calm ? 0.1 : 0.8);
  snd.phep();
  snd.go();
  bits.burst(x, 0.7, z, 70, ['#d9b98a', '#8a6238', '#ffe27a', '#fff1d6'], {
    up: 3.4,
    out: 3,
    size: 0.07,
    life: 1.2,
    g: 4,
  });
  for (let i = 1; i < 5; i++) setTimeout(() => snd.go(), i * 260);
  hint(`Thợ đã bắt tay ${R.bacLon(S, k) < 3 ? 'xây ' : ''}${K.tenChang(S, k).toLowerCase()}. Còn ${soTrai.con()}.`, 5);
  await doi(2.4);
  thaMay();
}
/** Thợ vừa xong một chặng. */
export async function xongXay(k) {
  await chuan(k);
  const b = R.bacLon(S, k),
    d = K.LON[k];
  bay();
  chung.drawn = '';
  save();
  const [x, z] = choLon(k);
  quay(x, 1.4, z, chung.calm ? view.d : view.d * 0.5);
  await doi(chung.calm ? 0.1 : 0.9);
  snd.big();
  snd.thump();
  shake.v = 0.8;
  for (let i = 0; i < 4; i++)
    bits.burst(
      x + (i - 1.5) * 0.9,
      1 + (i % 2) * 1.4,
      z + 0.6,
      46,
      ['#ffd35a', '#ff8a5a', '#8fe0c0', '#fff1d6', '#c58be6'],
      { up: 4.4, out: 3, size: 0.055, life: 1.7, g: 4 },
    );
  const n = K.tuBo(S, k);
  hint(
    n ? `${d.vi}: tu bổ xong lần ${n}! ${K.khenTu(n)}` : `${d.vi}: xong ${d.ten[b - 1].toLowerCase()}! ${d.y[b - 1]}.`,
    7,
  );
  await doi(3.2);
  thaMay();
}
/* cho các phần nạp trước gọi tới */
Object.assign(goi, { moKhu, khoiCong });
