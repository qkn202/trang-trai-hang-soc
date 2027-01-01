// Gieo, tưới, bón, gặt, quét tuyết, gặt hết và gieo lại
import * as R from '../rules.js';
import * as K from '../cap.js';
import { clamp, lerp } from '../kit.js';
import { SIZE as CO_LUONG, mauGiong } from '../crops.js';
import * as L5 from '../laigiong.js';
import { CHO_NAM, CHO_BAI } from '../viecdat3d.js';
import { PHU_SA, daBoi } from '../viecdat.js';
import { mauDat } from '../ao.js';
import { hinhGiong, moSoGiong } from '../sogiong.js';
import { ghiTuan } from '../cantuan.js';
import { gioRo } from '../demgio.js';
import { loiMoi } from '../luattro.js';
import { CD, meoMoi } from '../caidat.js';
import { GatNut } from '../gatnut.js';
import { chung, goi } from './chung.js';
import { $, S, cuaMinh, save } from './trangthai.js';
import { icon, field, bits, fling, tuyet, lap, ngheo, snd } from './canh.js';
import { view, dMaxMep, khepNhin, shake, quay, thaMay, toScreen, ground } from './mayquay.js';
import { pic, hint, TEN, choGio, soGio, num, fly } from './giaodien.js';
import { sheet } from './bongbong.js';
import { open } from './bang.js';
import { openOrder } from './bangdon.js';
import { chuGiup } from './banglo.js';
import { openHoi } from './banghoi.js';
import { tro } from './trochoi.js';
import { canThu, khoeCan, choXem } from './socan.js';
import { VM } from './giaodon.js';
import { dua, moPhep } from './goimua.js';
import { xay } from './xay.js';

/* ---------- thao tác trên ruộng ---------- */
export const act = {
  dau: null,
  xa: 0,
  ria: false,
  kind: null,
  x: 0,
  z: 0,
  n: 0,
  move: 0,
  done: new Set(),
  cho: -1,
  choT: 0,
  lien: 0,
  vun: 0,
  goc: null,
  gat: false,
}; // goc: lần chạm này bắt đầu ở luống chưa chín (xem, tưới, vun), gặp luống chín thì gặt, qua rồi làm tiếp việc cũ. gat: lần chạm này đã gặt gì chưa. cho: luống đã đủ để gặt, đang chờ xem có quét nốt không. lien: số luống gặt sạch liền tay. vun: số luống vừa vun trong lần chạm này. dang: luống đã quét dở từ lần chạm trước, gặt nốt được nhưng không tính là gặt sạch
export const buzz = (ms) => {
  if (CD.rung)
    try {
      navigator.vibrate?.(ms);
    } catch {
      /* không có rung */
    }
};
export const need = (p, i = S.plots.indexOf(p)) =>
  chung.khach
    ? p.crop && p.g < 1 && p.wet <= 0.35
      ? 'tuoi'
      : 'xem'
    : p.crop && p.g >= 1
      ? 'gat'
      : p.crop && p.wet <= 0.35
        ? 'tuoi'
        : !p.crop
          ? chung.seed === 'phan'
            ? 'bon'
            : 'gieo'
          : chung.seed === 'phan' && !(R.canVun(S, i) && (p.soil >= 3 || S.bag.phan < 1))
            ? 'bon'
            : R.canVun(S, i)
              ? 'vun'
              : 'xem'; // đang cầm phân mà đất đã đủ màu mỡ thì xoa tay vẫn vun được mầm
/**
 * Luống có việc nằm sát bên chỗ chạm: ngón tay đặt lệch mép một chút vẫn là muốn quét luống đó, không phải kéo cả trại.
 */
export const luongRia = (x, z) => {
  let best = -1,
    bd = 0.6;
  field.plots.forEach((f, i) => {
    if (!S.plots[i] || need(S.plots[i], i) === 'xem') return;
    const d = Math.hypot(Math.max(0, Math.abs(x - f.x) - CO_LUONG / 2), Math.max(0, Math.abs(z - f.z) - CO_LUONG / 2));
    if (d < bd) {
      bd = d;
      best = i;
    }
  });
  return best;
};
export function begin(i, x, z) {
  field.liem = R.tamLiem(S);
  act.ria = false;
  act.kind = need(S.plots[i]);
  act.n = act.lien = act.vun = 0;
  act.vunO = null;
  act.daVun = new Set();
  act.qua = {};
  act.cho = -1;
  act.dang = new Set(field.plots.flatMap((f, q) => (f.cut && field.cutShare(q) > 0 ? [q] : [])));
  act.done.clear();
  act.x = x;
  act.z = z;
  act.goc = ['xem', 'tuoi', 'vun'].includes(act.kind) ? act.kind : null;
  act.gat = false;
  act.tuoiKho = false;
  if (act.dau) return;
  /* đặt tay lên biểu tượng: chưa làm gì, đợi xem là chạm hay quét */
  if (act.kind === 'xem') {
    info(i);
    if (chung.khach) {
      act.kind = null;
      return;
    }
  }
  stroke(x, z, x, z);
}
/** Luống i còn bao lâu nữa chín. Đất khô thì nói cả hai số: tưới ngay, và để vậy. */
const conCay = (i) =>
  S.plots[i].wet <= 0 && R.conLai(S, i) > R.conTuoi(S, i)
    ? `đất đang khô: tưới ngay thì còn ${gioRo(R.conTuoi(S, i))}, để vậy thì ${gioRo(R.conLai(S, i))}`
    : `còn ${gioRo(R.conLai(S, i))} nữa thì chín`;
/**
 * Biểu tượng trên luống trống ở ngay dưới ngón tay: ['ngheo' | 'lap', luống]. Chạm trên mặt ruộng thì vùng chạm là 24
 * điểm ảnh quanh nó; chạm ngoài ruộng thì phải trúng đúng hình, kẻo cướp cú chạm của vạc, lò đứng cạnh.
 */
export function trungDau(px, py) {
  if (!R.CROPS[chung.seed]) return null;
  /* cầm phân bò thì chạm là bón luôn */
  let best = null,
    bd = 24;
  const ngoai = field.at(...ground(px, py, 0.15)) < 0;
  for (const [ten, L] of [
    ['lap', lap],
    ['ngheo', ngheo],
  ])
    L.d.forEach((o, i) => {
      if (!o.visible || L.k[i] < 0.5 || !S.plots[i]) return;
      const [a, b] = toScreen(o.position.x, o.position.y, o.position.z),
        d = Math.hypot(a - px, b - py);
      if (
        d <= bd &&
        (!ngoai || d <= Math.abs(toScreen(o.position.x, o.position.y + o.scale.y / 2, o.position.z)[1] - b) + 2)
      ) {
        bd = d;
        best = [ten, i];
      }
    });
  return best;
}
chung.dauCu = null; // biểu tượng vừa giải thích: [luống, hạt đang cầm, lúc chạm]. Chạm lại chính luống đó trong 8 giây thì gieo
/** Chạm đơn vào biểu tượng thì chỉ nói nó là gì, hậu quả ra sao, chữa thế nào. Không gieo. */
export function giaiDau([ten, i]) {
  if (!R.CROPS[chung.seed]) return;
  chung.dauCu = [i, chung.seed, performance.now()];
  const c = R.CROPS[chung.seed].vi.toLowerCase(),
    dat = R.SOIL_NAMES[S.plots[i].soil];
  snd.pop();
  hint(
    ten === 'lap'
      ? `Dấu trồng lặp: vụ trước luống này đã trồng ${c}. Trồng ${c} nữa thì mất 1 phần thu hoạch. Nên chọn hạt khác bên dưới. Chạm lần nữa nếu vẫn muốn gieo.`
      : `Dấu đất nghèo: luống này đất ${dat}, gieo ${c} thì được ít hơn. Trồng đậu hoặc quét phân bò cho đất tốt lại. Chạm lần nữa nếu vẫn muốn gieo.`,
    8,
  );
}
function info(i) {
  const p = S.plots[i];
  if (chung.khach) {
    hint(
      p.crop
        ? `${R.CROPS[p.crop].vi} của ${chung.khach.ban.ten}, ${p.g >= 1 ? 'chín rồi' : `lớn ${Math.floor(p.g * 100)}%`}.`
        : 'Luống này còn trống.',
      3,
    );
    return;
  }
  const y = R.yieldOf(S, p);
  hint(
    `${R.CROPS[p.crop].vi} ${conCay(i)}.${chuGiup('luong', i)} Đất ${R.SOIL_NAMES[p.soil]}. ${R.canVun(S, i) ? 'Quét ngang luống để vun gốc cho mau lớn. ' : ''}${S.can ? canThu(p, y.n) : `Sẽ được ${y.n}${y.why.length ? ` (${y.why.join(', ')})` : ''}.`}`,
    S.can ? 5.5 : 4.5,
  );
}
const VUN_DU = 1.4; // quét qua hơn nửa bề ngang luống là vun xong, quét ở chỗ nào trong luống cũng được
export function stroke(x0, z0, x1, z1) {
  const L = Math.hypot(x1 - x0, z1 - z0),
    n = Math.max(1, Math.ceil(L / 0.3)),
    dx = L ? ((x1 - x0) / L) * 2 : 0,
    dz = L ? ((z1 - z0) / L) * 2 : 0;
  for (let q = 1; q <= n; q++) {
    const x = lerp(x0, x1, q / n),
      z = lerp(z0, z1, q / n),
      i = field.at(x, z);
    if (act.cho >= 0 && i !== act.cho) gatXong(act.cho);
    if (i < 0) continue;
    const p = S.plots[i];
    if (act.goc && !chung.khach) {
      const k = need(p, i);
      act.kind = ['gat', 'tuoi', 'vun'].includes(k) ? k : act.goc;
    }
    /* đặt tay ở luống còn xanh rồi quét tiếp thì luống nào chín vẫn gặt, luống nào khát vẫn tưới */
    const [px, py] = toScreen(field.plots[i].x, 0.6, field.plots[i].z);
    if (act.kind === 'gat' && p.crop && p.g >= 1) {
      act.gat = true;
      const crop = p.crop,
        cut = field.cutAt(i, crop, x, z);
      if (!cut.length) continue;
      chop(crop, cut, dx, dz, p.giong);
      snd.cut(act.n++, crop);
      buzz(7);
      const phan = field.cutShare(i);
      if (phan >= SACH) gatXong(i);
      else if (phan > (crop === 'lua' ? 0.6 : 0.55)) {
        act.cho = i;
        act.choT = 0.7;
      }
    } else if ((act.kind === 'vun' || act.kind === 'tuoi') && p.crop && p.g < 1) {
      /* một đường quét làm cả hai việc: luống khát thì tưới, luống có mầm thì vun luôn */
      if (!act.done.has(i)) {
        act.done.add(i);
        const kho = p.wet <= 0;
        /* đúng ngưỡng hiện giọt nước ở trại mình */
        if (R.water(S, i)) {
          if (kho) act.tuoiKho = true;
          snd.splash();
          buzz(8);
          if (chung.khach) goi.thamBan.tuoi(i);
          else {
            if (chung.guide === 1) {
              chung.guide = 2;
              chung.guideT = 2;
            }
            save();
          }
        }
      }
      if (chung.khach || act.daVun.has(i) || !R.canVun(S, i)) continue;
      act.qua[i] = (act.qua[i] ?? 0) + L / n;
      if (!L) continue;
      if (act.n++ % 3 === 0) snd.la();
      for (let k = 0; k < 3; k++)
        bits.add(
          x + (Math.random() - 0.5) * 0.5,
          0.2,
          z + (Math.random() - 0.5) * 0.4,
          (Math.random() - 0.5) * 1.6,
          1 + Math.random(),
          (Math.random() - 0.5) * 1.6,
          0.035,
          0.03,
          0.035,
          k % 2 ? '#8a5c38' : '#7cc04a',
          0.6,
          5,
        );
      if (act.qua[i] < VUN_DU) continue;
      act.daVun.add(i);
      act.vun += 1;
      const g0 = p.g;
      if (!R.vunGoc(S, i)) continue;
      field.acc = 9;
      snd.seed();
      snd.pop();
      buzz(12);
      act.vunO = [px, py, Math.round((p.g - g0) * 100)];
      bits.burst(field.plots[i].x, 0.7, field.plots[i].z, 20, ['#7cc04a', '#b8e07a', '#8a5c38'], { out: 1.9, up: 2.4 });
      if (p.g >= 1) snd.coin();
      save();
    } else if (act.kind === 'gieo' && !p.crop && !act.done.has(i)) {
      act.done.add(i);
      const yeu = R.datYeu(p, chung.seed);
      if (!R.sow(S, i, chung.seed)) continue;
      const la = L5.gieoGiong(S, i);
      field.planted(i, chung.seed, x, z, chung.clock);
      field.acc = 9;
      snd.seed();
      if (la) {
        snd.phep();
        bits.burst(field.plots[i].x, 0.6, field.plots[i].z, 40, [L5.GIONG[la][3], '#fff6cf', '#ffe27a'], {
          out: 2,
          up: 3.4,
          g: 2,
          life: 1.4,
        });
        hint('Có mầm lạ lẫn trong luống này! Chăm kỹ rồi gặt nhé.', 6);
      }
      buzz(10);
      for (let k = 0; k < 22; k++)
        bits.add(
          x,
          0.95,
          z,
          (Math.random() - 0.5) * 3.4,
          0.6 + Math.random(),
          (Math.random() - 0.5) * 3.4,
          0.03,
          0.03,
          0.03,
          k % 2 ? '#f2cf86' : '#a5673f',
          0.8,
        );
      if (la);
      else if (p.last === chung.seed /* gieo xong mà vẫn còn dấu giống cũ là có bị tính lặp */) {
        if (meoMoi('lap1') || meoMoi('lap2') || meoMoi('lap3'))
          hint(
            'Trồng lặp giống cũ: mất 1 phần thu hoạch. Luống nào có hai mũi tên xoay vòng thì đổi giống khác nhé.',
            5,
          );
      } else if (chung.guide === 2) chung.guide = 3;
      else if (yeu && meoMoi('datyeu'))
        hint(`Đất ${R.SOIL_NAMES[p.soil]} nên vụ này được ít hơn. Vụ sau trồng đậu hoặc bón phân trước nhé.`, 6);
      save();
    } else if (act.kind === 'bon' && !act.done.has(i)) {
      act.done.add(i);
      if (R.fertilize(S, i)) {
        snd.seed();
        num(px, py, 'Đất tốt lên', R.SOIL_NAMES[p.soil]);
        bits.burst(field.plots[i].x, 0.7, field.plots[i].z, 34, ['#6d4528', '#8a5c38', '#7cc04a'], {
          out: 2.2,
          up: 2.2,
        });
        save();
      } else {
        hint(S.bag.phan ? 'Đất này đã màu mỡ rồi.' : 'Hết phân. Cho bò Cúc ăn đậu để có thêm.');
        snd.no();
      }
    }
  }
}
/** Quét đống tuyết dưới tay: kéo qua lại cho tan. Hết cả sân thì nặn thêm một phần người tuyết. */
export function quetDong(x, z, d) {
  const q = tuyet.cham(x, z);
  if (q < 0) return;
  const [a, y, b] = tuyet.o[q];
  if (Math.random() < 0.3) snd.la();
  if (!tuyet.quet(q, d)) return;
  const r = R.quetTuyet(S, q);
  if (!r) return;
  snd.pop();
  buzz(12);
  bits.burst(a, y + 0.4, b, 26, ['#ffffff', '#dcebf8', '#f4faff'], { up: 3, out: 2.4, size: 0.06, life: 1, g: 5 });
  tuyet.dat(S);
  const [px, py] = toScreen(a, 0.7, b);
  chung.drawn = '';
  if (r.con) {
    num(px, py, 'Sạch', `còn ${r.con} đống`);
    save();
    return;
  }
  num(px, py, `+${r.phan}`, 'phân bón');
  fly('phan', px, py, '[data-seed=phan]', r.phan);
  snd.win();
  save();
  if (!r.nan) {
    hint('Sân sạch bong. Người tuyết đứng gác, bạn cứ yên tâm nướng bánh.', 5);
    return;
  }
  const n = tuyet.nguoi();
  if (n) {
    quay(n[0], 0.8, n[2], chung.calm ? view.d : view.d * 0.6);
    setTimeout(() => {
      bits.burst(n[0], 1.4, n[2], 40, ['#ffffff', '#dcebf8', '#ffe27a'], {
        up: 3.6,
        out: 2.6,
        size: 0.06,
        life: 1.4,
        g: 4,
      });
      snd.big();
    }, 700);
    setTimeout(thaMay, 3400);
  }
  hint(
    [
      'Tuyết quét được vừa đủ nặn thân người tuyết. Mai quét tiếp nhé!',
      'Người tuyết có mình và hai tay rồi. Còn thiếu mỗi cái đầu.',
      'Người tuyết xong rồi! Chạm vào để đổi khăn bốn Nhà. Harry gửi thêm một chiếc đèn, mở Xây để bày.',
    ][r.nan - 1],
    6,
  );
}
/** Chạm người tuyết: chưa xong thì nhắc, xong rồi thì đổi khăn. */
export function chamTuyet() {
  snd.start();
  const n = tuyet.nguoi();
  if (!R.doiKhan(S)) {
    hint(R.conTuyet(S) ? 'Quét hết tuyết trong sân thì nặn tiếp được.' : 'Mai có tuyết mới, mình nặn tiếp.');
    snd.pop();
    return;
  }
  snd.pop();
  tuyet.dat(S);
  bits.burst(n[0], 1.7, n[2], 14, ['#ffffff', '#ffe27a'], { up: 2, out: 1.6, size: 0.05, life: 0.9, g: 3 });
  hint(`Khăn nhà ${['Gryffindor', 'Slytherin', 'Ravenclaw', 'Hufflepuff'][S.tuyet.khan]}.`, 2.5);
  save();
}
/** Dời hẳn khung nhìn tới (a, c), máy quay thả ra là đứng yên. gan: phóng gần ít nhất chừng này. */
export function nhinToi(a, c, gan = 0) {
  const rx = K.moRong(S) ? 12.5 : 8.5;
  if (gan && view.zoom >= gan && Math.hypot(a - view.t.x - view.pan.x, c - view.t.z - view.pan.z) < 2.2) return;
  view.gocDich = 0;
  if (gan) view.zoom = Math.max(view.zoom, gan);
  const dm = dMaxMep(a, c, 0);
  if (dm < 1e8 && view.d / view.zoom > dm) view.zoom = clamp(view.d / (dm * 0.96), 0.72, 2.4);
  view.pan.set(clamp(a - view.t.x, -rx, rx), 0, clamp(c - view.t.z, -8, 12.5));
  khepNhin();
  quay(view.t.x + view.pan.x, view.t.y, view.t.z + view.pan.z, view.d / view.zoom);
  setTimeout(thaMay, 700);
}
/** Bới xong ụ phù sa: người nhận ra món đó kể một câu. */
function xongBoi(r) {
  save();
  chung.drawn = '';
  if (!r.mon) {
    const [x, y] = toScreen(CHO_BAI[0], 0.9, CHO_BAI[1]);
    if (r.phan) num(x, y, `Phấn ${r.phan.n}/${r.phan.can}`, L5.GIONG[r.phan.id][2].toLowerCase());
    hint('Lần này suối mang tới một nhúm phấn lạ. Sổ giống có thêm phấn rồi.', 4);
    return;
  }
  const [, ten, ai, loi] = r.mon;
  setTimeout(() => {
    if (sheet.open || chung.dang) return;
    open(
      `<div class="speaker">${pic(ai, TEN[ai])}<div><h2>${ten}</h2><p>${loi}</p></div></div><p class="phu">Món thứ ${daBoi(S).length} trên ${PHU_SA.length} suối để lại.${r.mau ? ` Đủ ${r.mau} món, bác Arthur pha được màu sơn ${mauDat('p', r.mau)}. Vào Xây để sơn nhà.` : ''}</p><button class="go wide">Cất vào sổ</button>`,
      (b) => {
        b.querySelector('.go').onclick = () => sheet.close();
      },
    );
  }, 700);
}
function xongHat(r) {
  save();
  chung.drawn = '';
  const [x, y] = toScreen(CHO_NAM[2][0], 1.2, CHO_NAM[2][1]);
  if (r.phan) num(x, y, `Phấn ${r.phan.n}/${r.phan.can}`, L5.GIONG[r.phan.id][2].toLowerCase());
  hint(
    r.mau
      ? `Thuộc ${r.so} bài rồi! Nấm tặng màu sơn ${mauDat('n', r.mau)}. Vào Xây để sơn nhà.`
      : r.moi
        ? `Cháu thuộc bài “${r.ten}” rồi. Mai nấm dạy bài khác.`
        : `Cả vòng nấm hát lại bài “${r.ten}” cho cháu nghe.`,
    5,
  );
}
/** Từ bảng Hôm nay tới thẳng chỗ làm việc đó. */
export function lamViec(k) {
  if (k === 'don' || k === 'lon' || k === 'qua') {
    openOrder();
    if (k !== 'don') $(`[data-sang=${k}]`)?.closest('.row').scrollIntoView({ block: 'center' });
    return;
  }
  if (k === 'hoi') {
    openHoi();
    return;
  }
  sheet.close();
  if (k === 'tuyet') {
    const q = tuyet.o?.findIndex((_, i) => !(S.tuyet.quet & (1 << i))) ?? -1;
    if (q < 0) {
      hint('Sân sạch rồi. Mai có tuyết mới.');
      return;
    }
    const [a, , c] = tuyet.o[q];
    nhinToi(a, c);
    hint('Kéo tay qua lại trên đống tuyết cho tan.', 4);
    return;
  }
  if (k === 'phusa') {
    nhinToi(...CHO_BAI, 1.4);
    hint('Chạm vào ụ phù sa để bới.', 4);
    return;
  }
  if (k === 'tro') {
    const id = loiMoi(S);
    if (id) tro.moi(id);
    return;
  }
  if (k === 'tho') {
    if (S.tho) goi.soTrai.lon(S.tho.k);
    return;
  }
  if (k === 'anh') {
    goi.mayAnh.mo();
    return;
  }
  if (k === 'mua') moPhep();
}
/** Quét sạch tới mức này trong một lần chạm thì tính là gặt khéo. */
const SACH = 0.9;
/**
 * Gặt xong luống i: phần còn sót tự rụng theo. Quét sạch thì nông sản nặng cân hơn, sạch liền mấy luống thì nặng thêm
 * nữa.
 */
export function gatXong(i, nut = false) {
  // nut: gặt bằng nút Gặt, không tính khéo tay
  if (!nut) act.cho = -1;
  const p = S.plots[i],
    f = field.plots[i];
  if (!p?.crop || p.g < 1) return;
  const crop = p.crop,
    [px, py] = toScreen(f.x, 0.6, f.z),
    sach = !nut && field.cutShare(i) >= SACH && !act.dang?.has(i);
  if (!nut) act.lien = sach ? act.lien + 1 : 0;
  const lien = act.lien,
    kheo = sach ? Math.min(1, 0.4 + 0.3 * (lien - 1)) : 0;
  if (nut) field.cutAt(i, crop, f.x, f.z, -1);
  /* ghi cho ruộng biết đang gặt giống gì */
  const rest = field.leftover(i),
    gi = p.giong,
    ph = L5.thuPhan(S, i),
    lc = R.bacLiem(S),
    r = R.harvest(S, i, kheo),
    ct = ghiTuan(S, r),
    gm = L5.ghiGiong(S, i, gi),
    tr = S;
  if (chung.gioTrai !== S) {
    chung.gioTrai = S;
    for (const k in choGio) delete choGio[k];
    chung.hangCo = null;
  }
  choGio[crop] = (choGio[crop] ?? 0) + r.n;
  VM.can(crop, r.can?.d);
  save();
  baoLai(ph, gm, px, py, i);
  if (R.bacLiem(S) > lc) {
    snd.big();
    setTimeout(() => {
      num(innerWidth / 2, innerHeight * 0.4, 'Liềm sắc hơn', `bậc ${R.bacLiem(S)}`);
      hint('Tay quen việc rồi: từ giờ mỗi đường quét rộng hơn hẳn.', 5);
    }, 900);
  }
  if (crop === 'lua') field.cutAt(i, crop, f.x, f.z, 9);
  field.cleared(i);
  field.acc = 9;
  rest.forEach((c, j) =>
    setTimeout(() => {
      chop(crop, [c], 0, 0, gi);
      if (j % 4 === 0) snd.cut(act.n++, crop);
    }, j * 14),
  );
  setTimeout(
    () => {
      num(
        px,
        py,
        `+${r.n}`,
        sach && r.can ? (lien > 1 ? `gặt sạch liền ${lien} luống` : 'gặt sạch') : (r.why[0] ?? ''),
      );
      fly(crop, px, py, `[data-seed=${crop}]`, r.n, (cuoi) => {
        if (chung.gioTrai === tr) {
          choGio[crop] = Math.max(0, (choGio[crop] ?? 0) - 1);
          const b = $(`[data-seed="${crop}"] i`);
          if (b) {
            const m = soGio(crop);
            b.lastChild.textContent = m;
            b.nextElementSibling.textContent = `trong kho có ${m}`;
            b.classList.toggle('zero', !m);
          }
        }
        if (cuoi) save();
      });
      snd.win();
      if (sach && r.can)
        bits.burst(f.x, 0.8, f.z, 10 + 8 * Math.min(3, lien), ['#ffe27a', '#fff6cf', '#ffc23c'], {
          out: 2.2,
          up: 3.2,
          size: 0.045,
          life: 1.1,
          g: 3,
        });
      buzz(24);
      shake.v = 0.7;
      khoeCan(r, i, px, py, ct);
    },
    120 + rest.length * 14,
  );
  if (chung.guide === 0 && (R.ready(S) || !S.plots.some((q) => q.crop && q.g >= 1))) {
    chung.guide = 1;
    chung.guideT = 1.2;
    chung.hintT = 0.01;
  }
  if (!nut && !sach && r.can && !r.can.moi && meoMoi('gatsach'))
    setTimeout(
      () => hint('Quét kín cả luống trong một lần chạm thì nông sản nặng cân hơn. Liền tay mấy luống càng nặng.', 6),
      1600,
    );
}
/** Nút Gặt và Gieo lại (gatnut.js): gặt từng luống như tay, gieo lại đúng giống vừa gặt. */
export const gatNut = new GatNut({
  S: () => S,
  ranh: () =>
    chung.san &&
    !chung.khach &&
    !chung.dang &&
    !xay.on &&
    !dua.on &&
    !goi.mayAnh.on &&
    !sheet.open &&
    !view.film &&
    !chung.pho?.o &&
    !act.kind,
  dung: () => !!(chung.dang || sheet.open || xay.on || dua.on || chung.pho?.o),
  dau: () => {
    snd.start();
    snd.pop();
  },
  het: () => {
    if (meoMoi('gatnut'))
      setTimeout(() => hint('Gặt bằng nút thì không được điểm khéo tay. Quét tay thì nặng cân hơn.', 6), 900);
  },
  gat: (i) => {
    snd.cut(act.n++, S.plots[i].crop);
    buzz(7);
    gatXong(i, true);
  },
  gieo: (ds) => gieoLai(ds),
});
function gieoLai(ds) {
  snd.start();
  let la = null,
    n = 0;
  for (const [i, c] of ds) {
    if (!R.sow(S, i, c)) continue;
    const q = field.plots[i],
      l = L5.gieoGiong(S, i);
    la ??= l;
    field.planted(i, c, q.x, q.z, chung.clock + n * 0.06);
    n += 1;
    for (let k = 0; k < 8; k++)
      bits.add(
        q.x + (Math.random() - 0.5),
        0.9,
        q.z + (Math.random() - 0.5),
        (Math.random() - 0.5) * 2,
        0.6 + Math.random(),
        (Math.random() - 0.5) * 2,
        0.03,
        0.03,
        0.03,
        k % 2 ? '#f2cf86' : '#a5673f',
        0.8,
      );
  }
  if (!n) return;
  field.acc = 9;
  snd.seed();
  buzz(14);
  if (chung.guide === 2) chung.guide = 3;
  if (la) {
    snd.phep();
    hint('Có mầm lạ lẫn trong ruộng này! Chăm kỹ rồi gặt nhé.', 6);
  }
  chung.drawn = '';
  save();
}
/** Nhấc tay: gặt nốt luống đang chờ, còn luống quét dở thì nói rõ là chưa xong. */
export function nhacTay(cham) {
  if (act.kind === 'gat' || act.gat) {
    if (act.cho >= 0) gatXong(act.cho);
    else {
      const i = field.plots.findIndex(
        (f, q) => S.plots[q]?.crop && S.plots[q].g >= 1 && f.cut && field.cutShare(q) > 0,
      );
      if (i >= 0) {
        const f = field.plots[i],
          [a, b] = toScreen(f.x, 0.6, f.z);
        if (cham) num(a, b, 'Quét ngón tay', 'qua luống để gặt');
        else num(a, b, 'Còn nữa', 'quét thêm một đường');
        snd.pop();
      }
    }
  }
  if (act.vunO)
    num(act.vunO[0], act.vunO[1], `+${act.vunO[2]}%`, act.vun > 1 ? `${act.vun} luống lớn thêm` : 'cây lớn thêm');
  act.vunO = null;
  if (act.kind === 'vun' && !act.vun && !act.gat) {
    const i = field.at(act.x, act.z);
    if (cham && i >= 0) info(i);
    else if (i >= 0) hint('Quét ngang cả luống thì mới vun xong gốc.', 3);
  }
  act.cho = -1;
}
/** Báo phấn lai và giống mới sau khi gặt. */
function baoLai(ph, gm, x, y, i) {
  if (gm?.nhuom) {
    setTimeout(() => {
      num(x, Math.max(y - 40, Math.min(210, innerHeight * 0.46)), `Giỏ ${gm.nhuom}/${gm.can}`, L5.GIONG[gm.id][2]);
      if (gm.nhuom >= gm.can) {
        snd.win();
        hint(
          `Bác Molly nấu xong nồi sơn màu ${L5.GIONG[gm.id][2].toLowerCase()}. Vào Xây, chạm Hang Sóc rồi Đổi màu để sơn.`,
          6,
        );
      }
    }, 1750);
    return;
  }
  if (gm) {
    snd.big();
    bits.burst(field.plots[i].x, 1.2, field.plots[i].z, 60, [L5.GIONG[gm.id][3], '#fff6cf', '#ffc93f'], {
      out: 3,
      up: 4.6,
    });
    void goi.taiBo('giong');
    void hinhGiong(gm.id, icon[L5.GIONG[gm.id][0]]).then((hinh) => {
      const q = field.plots[i];
      choXem.giong = {
        hinh,
        at: [q.x, 1.9, q.z],
        lam: () => {
          moSoGiong(SO5, gm.id);
          for (const [, m] of gm.qua) if (m.mon) hint(`${R.ITEMS[m.mon].vi} nằm trong khay Xây rồi.`, 5);
        },
      };
    });
    setTimeout(() => {
      num(x, y, L5.GIONG[gm.id][2], 'giống mới!');
      hint(`${L5.GIONG[gm.id][2]}, giống mới của trại! Chạm vào bong bóng để ghi vào sổ.`, 6);
    }, 1750);
    return;
  }
  if (!ph) return;
  const [c, b] = L5.GIONG[ph.id].map((k) => R.CROPS[k]?.vi.toLowerCase());
  if (ph.kho) {
    if (!S.lai?.nhac && ph.n === 0) {
      cuaMinh().lai ??= { phan: {}, co: [], chon: {}, moc: 0 };
      S.lai.nhac = 1;
      hint(`${b[0].toUpperCase()}${b.slice(1)} trồng cạnh ${c} mà tưới đều thì lai được giống lạ đấy.`, 6);
    }
    return;
  }
  setTimeout(
    () => num(x, Math.max(y - 40, Math.min(210, innerHeight * 0.46)), `Phấn ${ph.n}/${ph.can}`, `${c} × ${b}`),
    1750,
  );
  if (ph.du) setTimeout(() => hint(`Đủ phấn rồi! Gieo ${c} lần tới sẽ mọc ra giống lạ.`, 6), 2300);
  else if (ph.n === 1 && !S.lai?.co?.length)
    setTimeout(() => hint(`Phấn ${b} dính sang ${c}! Gặt thêm ${ph.can - 1} lần như vậy là có giống lạ.`, 6), 2300);
}
export const SO5 = {
  get S() {
    return S;
  },
  open,
  sheet,
  snd,
  hint,
  icon: (k) => icon[k],
  luu: () => {
    chung.drawn = '';
    save();
  },
};
function chop(crop, pts, dx, dz, giong) {
  const mg = giong ? mauGiong(giong) : null,
    col = mg
      ? [L5.GIONG[giong][3], '#63a84a', '#fff4da']
      : {
          lua: ['#ffc93f', '#f2b134', '#fff0b8'],
          dau: ['#e8503a', '#63a84a', '#f0743c'],
          bi: ['#ff8a1f', '#62a546', '#ffb35c'],
          dautay: ['#e5322d', '#6fae43', '#ff8a7a'],
          sam: ['#c9a06a', '#5aa85a', '#8f6636'],
          man: ['#f7a13a', '#5aa765', '#ffd08a'],
          ken: ['#ffd83a', '#ff9a1f', '#fff2a8'],
          nhay: ['#8a4fc0', '#b98be0', '#6fb060'],
        }[crop];
  for (const [x, z] of pts) {
    fling.add(crop, x, z, dx, dz, mg);
    const n = crop === 'lua' ? 4 : crop === 'ken' ? 5 : 7;
    for (let i = 0; i < n; i++)
      bits.add(
        x,
        0.5 + Math.random() * 0.4,
        z,
        dx * 0.7 + (Math.random() - 0.5) * 2.2,
        1.6 + Math.random() * 2.4,
        dz * 0.7 + (Math.random() - 0.5) * 2.2,
        0.028,
        crop === 'lua' ? 0.06 : 0.035,
        0.028,
        col[i % 3],
        0.9,
        6,
      );
  }
}
/* cho các phần nạp trước gọi tới */
Object.assign(goi, { act, buzz, conCay, nhinToi, xongBoi, xongHat });
