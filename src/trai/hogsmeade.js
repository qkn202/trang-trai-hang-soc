// Đường sang làng Hogsmeade, thư, việc ở phố
import * as R from '../rules.js';
import * as K from '../cap.js';
import * as H5 from '../hogluat.js';
import * as BEP from '../bepluat.js';
import { BIEN } from '../datmoi.js';
import { boCua } from '../bo.js';
import { nutGhim } from '../ghimnap.js';
import { chung, goi } from './chung.js';
import { $, S } from './trangthai.js';
import { gl, scene, cam, icon, folk, lun, bits, sinh, datMoi, smoke, sky, light, snd, bay } from './canh.js';
import { view, fit, quay, thaMay, toScreen, ray, ground } from './mayquay.js';
import { hint, TEN, VIEC, hinhViec } from './giaodien.js';
import { deViec, sach, xinPin, sheet } from './bongbong.js';
import { open } from './bang.js';
import { lamTay } from './banghoi.js';
import { applyStage } from './nhasoc.js';
import { doi, G, hangDoi, dien } from './diencanh.js';
import { VM } from './giaodon.js';
import { xay } from './xay.js';
import { act, buzz } from './ruong.js';
import { noiNho } from './noinho.js';
import { taiBo, taiCan, mayAnh } from './chupanh.js';

/* ---------- chương năm và làng Hogsmeade ---------- */
/** Bảng của làng: tải lúc mở lần đầu. Phố 3D (hogpho.js) tự gắn vào G.pho; chưa có thì mọi việc làm từ trại. */
let hogTai = null,
  hogXem = '',
  hogNgay = 0;
try {
  hogNgay = +localStorage.getItem('hang-soc-hog-xem') || 0;
} catch {
  /* máy không cho nhớ thì mỗi lần mở trang nhắc một lần */
}
const goiHog = (ten, ...a) =>
  chung.khach
    ? null
    : (hogTai ??= import('../hogbang.js').then(
        ({ HogBang }) =>
          new HogBang({
            get S() {
              return S;
            },
            get pho() {
              return G.pho;
            },
            open,
            sheet,
            snd,
            hint,
            calm: () => chung.calm,
            luu: goi.luuBang,
            hinh: goi.hinhBang,
            ten: (k) => TEN[k] ?? k,
            lamTay: (k) => lamTay(k),
            tenTay: (k) => VIEC[k],
            hinhTay: hinhViec,
            dien: dienHog,
            rung: buzz,
            moRong: () => hogBang.moRong(),
            nutGhim: (k, ten) => nutGhim(S, k, ten, { to: true }),
            daMo: () => hangDoi.dung(),
            xay: () => {
              const mo = () => {
                sheet.close();
                xay.open();
              };
              if (!G.pho.o) return mo();
              sheet.close();
              void G.pho.ve().then(mo);
            },
          }),
      ))
        .then((b) => b[ten](...a))
        .catch((e) => {
          console.warn('chưa mở được bảng của làng', e);
          hogTai = null;
          hint('Chưa mở được, thử lại sau nhé.', 3);
        });
/** Mở bảng quán hay bưu cục: ghi là đã xem để bong bóng ở trại lui, và tải trước phố nếu sắp sang làng. */
const moBangHog = (ten, ...a) => {
  if (!chung.khach && H5.hogMo(S)) {
    hogDaXem(ten === 'moQuan');
    G.pho.tai();
  }
  return goiHog(ten, ...a);
};
export const hogBang = {
  moThu: () => goiHog('moThu'),
  moQuan: () => moBangHog('moQuan'),
  moBuuCuc: (the) => moBangHog('moBuuCuc', the),
  moBep: (k) => goiHog('moBep', k),
  moXuong: () => goiHog('moXuong'),
  moTau: () => goiHog('moTau'),
  moNam: () => goiHog('moNam'),
  moViecPho: () => moBangHog('moViecPho'),
  moRong: async () => {
    await goi.taiThuLa();
    if (chung.thuBang) await chung.thuBang.moRong();
    else hint('Chưa mở được, thử lại sau nhé.', 3);
  },
};
document.addEventListener(
  'error',
  (e) => {
    const m = e.target;
    if (m.tagName !== 'IMG' || !/mon\//.test(m.src)) return;
    if (/hog-lang/.test(m.src)) m.src = icon['x-lofloo'];
    else if (/hog-/.test(m.src)) m.style.display = 'none';
    else if (H5.MON_HOG.some((k) => m.src.includes(`x-${k}.`))) m.style.visibility = 'hidden';
  },
  true,
); // hình của làng chưa tải được thì mượn hình lò sưởi hoặc để trống, không hiện khung hỏng
chung.gion = null; // trò của đồ giỡn, tải sau khi trại đủ hình
chung.viecT = null;
chung.nhacV = null;
chung.gheMay = null; // việc lúc đi thăm (viectham.js), lời nhắc (nhacviec.js), bạn học do máy dựng vừa ghé
chung.sapCanh = null; // cảnh làng sắp diễn: bản lưu đã sang chặng mới, phố chưa được bày sẵn món mà cảnh sắp trao
async function dienHog(id) {
  if (chung.dang) return;
  chung.sapCanh = `hog${id}`;
  try {
    hint('Chờ một chút, mọi người đang tới.', 2.5);
    await goi.dangCua(() => true);
    for (let i = 0; i < 40 && (chung.dang || sheet.open); i++) await doi(0.1);
    await dien(`hog${id}`);
  } finally {
    chung.sapCanh = null;
  }
}
/** Đường sang phố: tải hogpho.js và bộ hình của phố ở lần đi đầu tiên, trong lúc lửa xanh còn che màn hình. */
let phoTai = null;
const layPho = () =>
  (phoTai ??= import('../hogpho.js')
    .then(async ({ Pho }) => {
      const p = new Pho({
        get S() {
          return S;
        },
        scene,
        cam,
        gl,
        view,
        light,
        folk,
        sinh,
        smoke,
        bits,
        lop: [bits.m, smoke.m, sky.m, sky.la, sky.gan, sky.xa, sky.vong],
        snd,
        hint,
        hinh: goi.hinhBang,
        bang: hogBang,
        lua: (f) => goi.thamBan.quaLua(f),
        quay,
        doi,
        toScreen,
        tia: (px, py) => {
          ground(px, py);
          return ray.ray;
        },
        pin: (ten, on, ...a) => xinPin.push([ten, on, ...a]),
        bay: () => bay(),
        applyStage: () => applyStage(false),
        fit,
        khach: () => !!chung.khach,
        canh: () => chung.dang ?? chung.sapCanh,
        dong: () => {
          if (sheet.open) sheet.close();
          xay.close();
          mayAnh.dong();
          lun.k = 'an';
          lun.t = 14;
          chung.mode = null;
          act.kind = null;
          noiNho('molly', '');
          $('#hint').classList.remove('on');
          chung.hintT = 0;
          chung.drawn = '';
        },
      });
      await p.tai();
      return (chung.pho = p);
    })
    .catch((e) => {
      phoTai = null;
      throw e;
    }));
const sangPho = async () => {
  if (chung.pho?.o) return;
  if (chung.khach || goi.thamBan.ban || chung.dangBan || chung.nghiTro) {
    hint('Về lại sân trại mình đã, rồi hẵng sang làng nhé.', 4);
    return;
  }
  try {
    if (!chung.pho) hint('Đang nhóm lửa xanh, chờ một chút nhé.', 6);
    await layPho();
    await chung.pho.vao();
  } catch (e) {
    if (chung.dang) throw e;
    console.warn('chưa sang được làng', e);
    hint('Lửa tắt giữa chừng, chưa sang được làng. Thử lại sau nhé.', 4.5);
  }
};
G.pho = {
  get o() {
    return !!chung.pho?.o;
  },
  vao: sangPho,
  ve: async () => {
    await chung.pho?.ve();
  },
  hop: (ai, noi) => chung.pho.hop(ai, noi),
  tan: () => chung.pho?.tan(),
  cham: (x, y) => chung.pho?.cham(x, y),
  get ban() {
    return chung.pho;
  },
};
/** Tải trước phố, chỉ khi trại đã góp đủ chặng đầu (sắp đi chuyến đầu) hoặc đã đi rồi. */
G.pho.tai = () => {
  if (!chung.khach && H5.hogMo(S) && (H5.buoc5(S) > 0 || !Object.keys(H5.thieu5(S)).length))
    void layPho().catch(() => 0);
};
/** Cảnh đợi phố tối đa tám giây, bấm Bỏ qua thì thôi đợi ngay; false thì diễn ở trại. */
G.pho.cho = () =>
  new Promise((ok) => {
    if (chung.pho) return ok(true);
    const t0 = performance.now(),
      xong = (v) => {
        clearInterval(h);
        ok(v);
      },
      h = setInterval(() => {
        if (chung.chay || performance.now() - t0 > 8000) xong(false);
      }, 100);
    layPho().then(
      () => xong(true),
      () => xong(false),
    );
  });
/** Có việc gì của làng đang đợi người chơi không. Thư đã xem rồi thì thôi nhắc, tới khi có lá mới. */
const hogThu = () => [...H5.thuCho(S), ...H5.camOnCho(S)].join();
/** quan: vừa mở bảng quán, tức đã đọc lời nhờ hôm nay. */
function hogDaXem(quan) {
  hogXem = hogThu();
  if (!quan) return;
  hogNgay = K.ngayTrai(S);
  try {
    localStorage.setItem('hang-soc-hog-xem', hogNgay);
  } catch {
    /* không nhớ được thì thôi */
  }
}
export function hogCho() {
  if (!H5.hogMo(S) || G.pho?.o) return false;
  const c = H5.chang5(S);
  if (c && hogNgay !== K.ngayTrai(S)) return true;
  /* mỗi ngày nhắc tới khi mở bảng, để khỏi quên chương */
  if (hogThu() && hogThu() !== hogXem) return true;
  return (
    !!c &&
    !H5.conNgay5(S) &&
    (H5.viec5(S)?.du ?? true) &&
    (H5.thuCan5(S)?.du ?? true) &&
    Object.entries(H5.thieu5(S)).every(([g, n]) => BEP.coHang(S, g) - (S.order.need?.[g] ?? 0) >= n)
  );
}
/**
 * Bong bóng ở lò sưởi là lối duy nhất vào bảng của làng, nên có người đứng cạnh lò thì nó nhích sang chỗ trống chứ
 * không ẩn đi.
 */
let hogO = 0;
const CHO_HOG = [
  [0, 2.9],
  [0, 3.7],
  [1.1, 2.9],
  [-1.1, 2.9],
  [1.6, 3.7],
  [-1.6, 3.7],
  [0, 4.5],
];
export function choHog(a, b) {
  const duoc = ([x, y]) => {
    const [u, w] = toScreen(a + x, y, b);
    return sach(u, w, 'day') && !deViec(u, w, 'day');
  };
  if (!duoc(CHO_HOG[hogO])) hogO = Math.max(0, CHO_HOG.findIndex(duoc));
  const [x, y] = CHO_HOG[hogO];
  return [a + x, y, b];
}
function chamHog(x, z) {
  const xa = (o) => {
      const [a, b] = R.center(R.ITEMS[o.k], o);
      return Math.hypot(a - x, b - z);
    },
    o = S.do.filter((q) => R.ITEMS[q.k].ky === 'hog').sort((a, b) => xa(a) - xa(b))[0];
  if (o && VM.chamMon(o.k)) return;
  hint(
    {
      hopthu: 'Trong hộp có tờ giấy của Percy: “Đã kiểm tra. Trống đúng quy định.”',
      thungbia: 'Thùng vẫn còn ấm. Ron bảo chỉ ngửi thôi, chưa uống.',
      denbuucuc: 'Đèn sáng thế này thì con cú nào cũng tìm được đường.',
      ghemuriel: 'Ghế êm lắm. Cứ như dì Muriel đang nhìn mình ngồi.',
      dengiay: 'Đèn giấy của Gabrielle đung đưa. Người ở xa cũng thấy.',
      densach: 'Đèn đủ sáng để đọc thêm một trang. Hermione nói câu đó từ ba chương trước.',
      kekeo: 'Hũ nào cũng còn nguyên. Ron nhìn thôi mà hũ đã vơi.',
      phaotim: 'Hộp pháo màu tím khẽ rung. Fred dặn đừng ngồi lên.',
      muvui: 'Lồng đèn rung rung mỗi lần Tiệm Giỡn có người cười.',
      leurong: 'Trên vải lều còn vết cháy tròn, vừa bằng cái hắt hơi của bé rồng.',
      trungda: 'Quả trứng đá này không nở đâu. Bác Hagrid vẫn đắp chăn cho nó.',
      gheban: 'Ghế khán đài, chỗ nhìn rõ nhất. Ginny bảo hôm đó nghe được cả tiếng cháu hò.',
      congco: 'Cổng treo cờ của làng. Góc cờ bị con dê gặm mất một miếng.',
      denga: 'Đèn hiệu nhà ga, bác Arthur sửa bằng đúng một sợi dây và rất nhiều hy vọng.',
      dongholang: 'Đồng hồ này chỉ đúng giờ cơm. Mấy giờ khác nó đoán.',
      bepkeo: 'Kệ gia vị của bác Rosmerta. Lọ nào cũng ghi tên, trừ cái lọ bác giấu.',
      chongbay: 'Ông Lovegood bảo nó quay là vì có con gì vô hình đang thổi.',
      bonngay: 'Suỵt, bồn cây đang ngáy. Giáo sư Sprout dặn cứ ngồi cạnh nó một lúc.',
      trungrong: 'Ngựa đá từ trại rồng Romania. Dưới bụng có năm chữ ký giành chỗ nhau.',
      maivang: 'Cành mai của cô Mai. Vàng nhất là mấy hôm gió ấm.',
    }[o?.k] ?? '',
    4,
  );
}
/** Tải trước phần hình của món k mà người chơi đang xem trong sổ (bỏ trống: chỉ những gì trại cần). */
export const chuan = (k) =>
  Promise.all([taiCan(), ...[k === 'cuoi' || k === 'anh' ? k : boCua(k)].filter(Boolean).map(taiBo)]);
let xemRoi = false;
chung.xemSo = 0; // xemSo tăng khi cảnh khác đã giành máy quay, bảng đóng thì không trả về nữa
/** Đưa máy quay tới chỗ đang nói tới, đóng bảng thì trả về. */
export function xemCho(k) {
  if (chung.calm || (view.film && !xemRoi)) return;
  const [x, z, d] =
    k === 'xe'
      ? [...(datMoi.xeO ?? [0, 0]), 0.42]
      : [BIEN[k][0] * 1.22, BIEN[k][1] + (innerHeight > innerWidth ? 2.4 : 0), 0.62];
  quay(x, 0.4, z, view.d * d);
  if (xemRoi) return;
  xemRoi = true;
  const so = ++chung.xemSo;
  sheet.addEventListener(
    'close',
    () => {
      xemRoi = false;
      if (so === chung.xemSo) thaMay();
    },
    { once: true },
  );
}
/* cho các phần nạp trước gọi tới */
Object.assign(goi, { hogBang, chamHog, chuan });
