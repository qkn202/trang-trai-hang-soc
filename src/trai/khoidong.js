// Mở trại: tải nốt, màn chờ, việc chạy một lần
import * as R from '../rules.js';
import * as K from '../cap.js';
import * as B4 from '../chuongbon.js';
import { taiDang } from '../sinhhoat.js';
import { diemTuan, tuanNay } from '../cantuan.js';
import { taiMatDat } from '../matdat.js';
import { loadArtSau } from '../painted.js';
import { chan } from '../mang.js';
import { CD } from '../caidat.js';
import { batBaoCao } from '../baocao.js';
import { chung, goi } from './chung.js';
import { $, KEY, mang, KEY_PHIEN, phien, baoLuu, S, cuaMinh, save, nhuongThe } from './trangthai.js';
import { gl, scene, cam, noiSau, vuon, folk, bits, gioNay, snd, bay } from './canh.js';
import { view, nhip, quay, thaMay, toScreen } from './mayquay.js';
import { hint } from './giaodien.js';
import { deLuong } from './bongbong.js';
import { layNau } from './banglo.js';
import { applyStage } from './nhasoc.js';
import { hangDoi, veCho, dien } from './diencanh.js';
import { moTuan, moQuaBa, moCan } from './socan.js';
import { nhoBang, VM, moThan } from './giaodon.js';
import { baoGiup } from './suasang.js';
import { xay } from './xay.js';
import { act, trungDau } from './ruong.js';
import { taiCan } from './chupanh.js';
import { taiViecT } from './thambanbe.js';
import { muaLe, soTrai } from './hoivale.js';
import { theGhim, taiGhim, toiGhim } from './datdai.js';
import { trungLun } from './chamvat.js';
import { step, loop } from './vonglap.js';

/* Biên dịch hiệu ứng ngay trong màn chờ, để khung hình đầu không khựng (Safari mất vài giây cho việc này). */
const taiMs = performance.now(),
  DUNG = /[?&]dung=/.test(location.search),
  hen6 = new Promise((ok) => setTimeout(ok, 8000));
await Promise.race([gl.compileAsync(scene, cam).catch(() => 0), hen6]);
await Promise.race([document.fonts?.ready, hen6]);
step(1 / 60);
gl.render(scene, cam);
if (!DUNG) gl.setAnimationLoop(loop);
if (mang?.metrics) batBaoCao({ gui: mang.metrics, S: cuaMinh, tt: () => ({ tai: taiMs }), cho: () => CD.bao });
if (!mang)
  addEventListener('storage', (e) => {
    if (e.newValue && (e.key === KEY || (e.key === KEY_PHIEN && e.newValue !== phien))) nhuongThe();
  });
if (mang) mang.an = save;
if (mang)
  mang.nghe = (tt, truoc) => {
    if (tt === 'mat') hint('Mất mạng. Cháu cứ làm tiếp, có mạng trại sẽ tự lưu. Đừng đóng trang nhé.', 6);
    else if (tt === 'tot' && truoc === 'mat') hint('Có mạng rồi, trại đã lưu.', 3.5);
    else if (tt === 'to') hint('Trại lớn quá, chưa lưu được. Bạn báo HPVN giúp nhé.', 8);
    else if (tt === 'thay') {
      gl.setAnimationLoop(null);
      snd.im = true;
      chan(
        'Trại đang mở ở máy khác',
        'Mỗi trại chỉ chơi trên một máy một lúc. Những gì máy kia đã làm vẫn được giữ nguyên.',
        ['Chơi ở máy này'],
      ).then(() => mang.taiLai());
    }
  };
/* Tải tiếp khi trại đã mở, theo thứ tự cần: người trong nhà, đồ trại đang có, vân gồ ghề của nhà, rồi dáng của những
   ai đang ở đây. */
void taiMatDat().catch(() => 0);
/* giấy, khung gỗ, ván cho các bảng: về đủ mới bật, nên không bảng nào hiện dở */
void Promise.all(
  ['giay', 'khung', 'go'].map((k) => {
    const i = new Image();
    i.src = `assets/giao/${k}.webp`;
    return i.decode();
  }),
)
  .then(() => document.body.classList.add('chat'))
  .catch(() => 0);
const hinhDu = loadArtSau()
  .catch(() => 0)
  .then(() => {
    if (!chung.dang && S.stage) applyStage(false);
  });
const dayDu = hinhDu
  .then(() => {
    if (R.xongChuong(S) && !chung.khach) R.dungCup(S);
    bay(xay.cam?.ref);
    return taiCan();
  })
  .then(() => Promise.all(noiSau.map((f) => f().catch(() => 0))));
/* đồ giỡn trong sân: chạm vào thì làm trò (dogion.js); cũng quay mấy cánh chong chóng sơn lại */
void dayDu
  .then(() => import('../dogion.js'))
  .then(({ DoGion }) => {
    chung.gion = new DoGion({
      get S() {
        return S;
      },
      vuon,
      bits,
      snd,
      hint,
      toScreen,
    });
  })
  .catch((e) => console.warn('chưa tải được đồ giỡn', e));
/** Tải dáng đi, làm việc, ngồi của người thỏa điều kiện; ai mới về nhà thì applyStage gọi lại. */
const coMat = (ten) => (ten === 'fleur' ? B4.coFleur(S) : !folk.by[ten] || folk.by[ten].on),
  dangCua = (can = coMat) =>
    dayDu
      .then(() => taiDang(can))
      .then((n) => {
        if (n && !chung.dang) applyStage(false);
      });
void dangCua();
$('#boot').classList.add('gone');
chung.san = true;
if (mang?.layNhap) hint('Đã lấy lại phần trại chưa kịp lưu lúc mất mạng.', 5);
const vaoTrai = () => {
  if (!S.gap && !/[?&](dung|canh)=/.test(location.search)) dien('mo');
};
if (baoLuu) void chan(...baoLuu, ['Chơi tiếp']).then(vaoTrai);
else vaoTrai();
Object.assign(window.trai, { trungLun, deLuong, trungDau, act });
Object.assign(window.trai, { VM, nhoBang, moThan });
Object.assign(window.trai, {
  layNau,
  get choGiup() {
    return chung.choGiup;
  },
});
Object.assign(window.trai, {
  soTrai,
  baoGiupThu: (k, mon) => {
    chung.choGiup = { k, mon };
    baoGiup();
  },
}); // t4: cho bài thử
Object.assign(window.trai, { moTuan, moCan, moQuaBa, tuanNay, diemTuan });
/* việc lúc đi thăm, lời nhắc và bảng đo máy: tải sau cùng */
void dayDu.then(taiViecT);
void dayDu
  .then(() => import('../nhacviec.js'))
  .then((m) => {
    chung.nhacV = m.batNhac({ S: cuaMinh, gio: gioNay, hint, bat: () => CD.nhac, gui: mang?.nhac });
    if (mang) mang.nhacViec = chung.nhacV.gui;
  })
  .catch((e) => console.warn('chưa tải được lời nhắc', e));
if (/[?&]do=1(&|$)/.test(location.search)) {
  const vao = performance.now();
  void dayDu
    .then(() => import('../domay.js'))
    .then(({ moDo }) =>
      moDo({
        gl,
        quay,
        thaMay,
        view,
        khung: () => nhip.khung,
        vao,
        tai: taiMs,
        CD,
        net: () => chung.ratio,
        S: cuaMinh,
        cap: K.capTrai,
        giuNhip: () => {
          chung.cham = performance.now();
        },
      }),
    )
    .then((m) => {
      window.trai.doMay = m;
    });
}
Object.defineProperties(window.trai, { viecT: { get: () => chung.viecT }, nhacV: { get: () => chung.nhacV } });
Object.assign(window.trai, { taiViecT });
Object.assign(window.trai, { muaLe });
veCho();
void dayDu.then(taiGhim);
Object.assign(window.trai, { hangDoi, toiGhim });
Object.defineProperty(window.trai, 'theGhim', { get: () => theGhim });

/* cho các phần nạp trước gọi tới */
Object.assign(goi, { hinhDu, dayDu, dangCua });
