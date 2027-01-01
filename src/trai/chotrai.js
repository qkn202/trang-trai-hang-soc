// Cừu, món xe hàng, các chỗ bấm được và bong bóng của chúng
import * as R from '../rules.js';
import * as K from '../cap.js';
import * as B4 from '../chuongbon.js';
import * as H5 from '../hogluat.js';
import { SPOT } from '../world.js';
import { BIEN } from '../datmoi.js';
import * as LG from '../donlang.js';
import * as GI from '../chuyengiua.js';
import * as NC from '../noichuyen.js';
import { nightAt } from '../light.js';
import { tinCon, trangTin } from '../tin.js';
import { CHO_NAM, CHO_BAI, TOI } from '../viecdat3d.js';
import { conBoi, conHat } from '../viecdat.js';
import * as TL from '../thula.js';
import { chung, goi } from './chung.js';
import { $, S, save } from './trangthai.js';
import { icon, vuon, folk, bits, gioNay, datMoi, vatLieu, viecDat, snd } from './canh.js';
import { toScreen } from './mayquay.js';
import { pic, hint, TEN, num, fly } from './giaodien.js';
import { pin, sheet } from './bongbong.js';
import { open } from './bang.js';
import { xemCup } from './cupnha.js';
import { openHoi } from './banghoi.js';
import { xay } from './xay.js';
import { mayAnh } from './chupanh.js';
import { xemGiua, xemNoi, moCuoi } from './damcuoi.js';
import { hogBang, hogCho, choHog } from './hogsmeade.js';
import { bayDau, thamBan } from './thambanbe.js';
import { xemThuLa, muaLe, soTrai } from './hoivale.js';
import { choLon, DS_GOP, choGopNho } from './datdai.js';

export function tapCuu() {
  snd.start();
  const c = datMoi.tamCuu(),
    [x, y] = toScreen(...c),
    n = S.cuu?.len,
    k = R.chamCuu(S);
  for (const q of datMoi.cuu) if (Math.random() < 0.7) q.vui = 0.7;
  snd.be();
  if (k === 'len') {
    snd.win();
    num(x, y, `+${n}`, 'cuộn len');
    fly('len', x, y, '[data-good=len]', n);
    for (const q of datMoi.cuu)
      for (let i = 0; i < 9; i++)
        bits.add(
          q.x + (Math.random() - 0.5) * 0.6,
          0.7,
          q.z + (Math.random() - 0.5) * 0.4,
          (Math.random() - 0.5) * 2,
          1.4 + Math.random() * 1.4,
          (Math.random() - 0.5) * 1.4,
          0.08,
          0.07,
          0.08,
          i % 2 ? '#fff8ea' : '#efe2c8',
          1.3,
          1.6,
        );
    chung.drawn = '';
    save();
    return;
  }
  if (k === 'an') {
    hint(`Cừu Ba Dư ăn lúa rồi. Chừng ${R.doDai(S.cuu.an * R.nhip(S).cuu)} nữa lông mọc lại.`);
    save();
    return;
  }
  hint(
    S.cuu?.an > 0
      ? `Lông đang mọc, còn ${R.doDai(S.cuu.an * R.nhip(S).cuu)}. Cả đàn mặc tạm áo len của Ron.`
      : `Cừu Ba Dư đòi ${R.AN_CUU} bó lúa mì mới chịu mọc lông.`,
  );
}
/** Món mua ở xe hàng: chạm vào thì mỗi món đáp lại một câu. */
const VUI = {
  thungthu: 'Hộp thư trống. Cú vừa lấy hết rồi.',
  chongchong: 'Chong chóng quay tít. Gió đang thổi từ phía suối.',
  boncham: 'Một chú chim sẻ vừa tắm xong, nước bắn tung tóe.',
  tuonglun: 'Bức tượng nháy mắt. Chắc là hoa mắt thôi.',
  giachoi: 'Cây chổi ngoài cùng hơi rung. Nó muốn bay.',
  banan: 'Còn thiếu món chính. Chắc bác Molly đang bưng ra.',
  xichdu: 'Xích đu tự đung đưa. Luna bảo có người đang ngồi.',
  leutrai: 'Bên ngoài bé tí, bên trong ba phòng ngủ một cái bếp.',
  cotco: 'Lá cờ của trại bay phần phật. Percy đứng nghiêm chào mỗi sáng.',
  phuonghoang: 'Chú chim hát một khúc ngắn. Nghe xong thấy ấm cả người.',
  daiphun: () => {
    nuocBan = 1;
    return 'Trái Snitch vẫy cánh, nước bắn tung lên.';
  },
  vong: () =>
    [
      'Ron ngủ quên, bánh còn dở trên tay.',
      'Hermione đọc tới trang bốn trăm rồi thiếp đi.',
      'Mèo Crookshanks chiếm võng. Đừng hòng ai lay.',
      'Bác Arthur nằm nghĩ xem vì sao máy bay Muggle không rơi.',
      'Võng trống. Nằm một lát đi, ruộng vẫn còn đó.',
      'Luna nằm ngược đầu, bảo vậy mới thấy đúng bầu trời.',
      'Harry vừa chợp mắt được năm phút.',
    ][S.day % 7],
  kinhthienvan: () =>
    nightAt(S.t) < 0.35
      ? 'Ban ngày chỉ thấy mây. Tối hãy ngắm.'
      : [
          'Chòm Sư Tử. Neville nhận ra ngay.',
          'Chòm Thiên Nga đang bay dọc dải Ngân Hà.',
          'Sao Thiên Lang, sáng nhất trời đêm.',
          'Chòm Thợ Săn với ba ngôi sao thẳng hàng.',
          'Chòm Đại Hùng. Bác Hagrid gọi là con gấu của bác.',
          'Sao Hôm vừa lặn sau đồi.',
          'Có vệt sao băng! Ước nhanh đi.',
          'Chòm Con Rồng cuộn quanh sao Bắc Cực. Charlie thích nhất chòm này.',
        ][S.day % 8],
  cupvang: () =>
    `Trên cúp khắc: ${S.stats.harvests.toLocaleString('vi-VN')} lần thu hoạch, ${(S.dem?.don ?? 0).toLocaleString('vi-VN')} đơn đã giao, trại cấp ${K.capTrai(S)}.`,
};
let nuocBan = 0;
function vuiDo(x, z) {
  const o = S.do.find(
    (q) => VUI[q.k] && Math.hypot(R.center(R.ITEMS[q.k], q)[0] - x, R.center(R.ITEMS[q.k], q)[1] - z) < 0.1,
  );
  if (o) hint(typeof VUI[o.k] === 'function' ? VUI[o.k]() : VUI[o.k], 4);
}
/** Các chỗ bấm được của phần dài hạn: [tên, x, cao, z, bán kính]. */
function choTrai() {
  if (!K.moRong(S)) return [];
  const L = [],
    c = datMoi.tamCuu();
  if (S.cuu && c) L.push(['trai:cuu', c[0], 0.5, c[2], 74]);
  if (SPOT.que.x < 90) L.push(['trai:que', SPOT.que.x, 0.6, SPOT.que.z, 44]);
  if (datMoi.xeO) L.push(['trai:xe', datMoi.xeO[0], 0.9, datMoi.xeO[1], 70]);
  if (datMoi.bien) for (const k in BIEN) if (!R.coKhu(S, k)) L.push([`trai:dat:${k}`, BIEN[k][0], 0.9, BIEN[k][1], 50]);
  for (const k in K.LON) {
    const p = (R.bacLon(S, k) || S.tho?.k === k) && choLon(k);
    if (p) L.push([`trai:lon:${k}`, p[0], 1.1, p[1], k === 'sanbong' || k === 'nhakinh' ? 84 : 64]);
  }
  return [...L, ...viecDat.cho()];
}
function bamTrai(t) {
  const [a, k] = t.split(':');
  if (a.startsWith('tet-')) chung.hoiTet?.bam(a, k);
  else if (a === 'le-do') muaLe.bam(k);
  else if (a === 'phusa' || a === 'nam') viecDat.bam(a, k);
  else if (a === 'cuu') tapCuu();
  else if (a === 'que') goi.tapOven('que');
  else if (a === 'xe') soTrai.xe();
  else if (a === 'dat') soTrai.dat(k);
  else if (k === 'sanbong' && K.coTran(S)) goi.xemTran();
  else soTrai.lon(k);
}
const trongKhung = (...p) => {
  const [x, y] = toScreen(...p);
  return x > 36 && x < innerWidth - 36 && y > 90 && y < innerHeight - 150;
};
/** Bong bóng nhắc việc, chỉ hiện khi việc đó làm được ngay. */
const BANG_TIN = {
  cup: () => xemCup(),
  hoi: () => openHoi(),
  album: () => mayAnh.album(),
  so: () => $('#date').click(),
  ban: () => void thamBan.mo(),
};
export function moTin() {
  snd.start();
  snd.pop();
  S.tin.moi = 0;
  save();
  open(trangTin(S, gioNay(), pic('cu', 'Cú đưa thư')), (b) => {
    const n = b.querySelector('[data-mo]');
    if (n)
      n.onclick = () => {
        sheet.close();
        BANG_TIN[n.dataset.mo]?.();
      };
  });
}
/**
 * Đầu chương hai: bác Arthur nhờ cày thêm cho đủ tám luống, vì nhiều người chơi không biết là mua thêm được. Bấm rồi mà
 * chưa cày thì mai bác nhắc lại.
 */
const LUONG_NHO = 8;
let cayNgay = -1;
function nhoCay() {
  snd.start();
  cayNgay = S.day;
  const n = S.plots.length,
    gia = R.stock(S, 'luong') ? 0 : R.priceOf(S, 'luong');
  open(
    `<div class="speaker">${pic('arthur', TEN.arthur)}<div><h2>Cày thêm luống</h2><p>Nhà đông dần rồi, ${n} luống sao mà đủ ăn. Cháu cày thêm cho được ${LUONG_NHO} luống nhé.</p></div></div><div class="row">${pic('x-luong')}<span><b>Đang có ${n} luống</b><small>Trại cày được tới ${R.maxLuong(S)} luống. Nằm ở đầu khay Xây, lúc nào mua cũng được.</small></span></div><button class="go wide">${gia ? `Cày luống mới, ${gia} Sickle` : 'Bày luống đang có'}</button><button class="plain">Để sau</button>`,
    (b) => {
      b.querySelector('.plain').onclick = () => sheet.close();
      b.querySelector('.go').onclick = () => {
        sheet.close();
        xay.open();
        xay.lay('luong');
      };
    },
  );
}
export function pinTrai() {
  if (!chung.calm) {
    // giọt nước quanh đài phun, đốm lửa quanh phượng hoàng ban đêm
    const f = vuon.parts.daiphun && S.do.find((q) => q.k === 'daiphun'),
      h = vuon.parts.phuonghoang && nightAt(S.t) > 0.3 && S.do.find((q) => q.k === 'phuonghoang'),
      r = () => Math.random() - 0.5;
    if (f && (nuocBan > 0 || Math.random() < 0.35)) {
      const [a, b] = R.center(R.ITEMS.daiphun, f);
      for (let n = nuocBan > 0 ? 26 : 1; n--; ) {
        const g = Math.random() * 6.28;
        bits.add(
          a + Math.cos(g) * 0.42,
          1.12,
          b + Math.sin(g) * 0.42,
          Math.cos(g) * 0.4,
          (nuocBan > 0 ? 2.2 : 0.7) * Math.random(),
          Math.sin(g) * 0.4,
          0.028,
          0.034,
          0.028,
          Math.random() < 0.5 ? '#bfeeff' : '#ffffff',
          0.7,
          4.5,
        );
      }
      nuocBan = 0;
    }
    if (h && Math.random() < 0.22) {
      const [a, b] = R.center(R.ITEMS.phuonghoang, h);
      bits.add(
        a + r() * 1.3,
        1.3 + Math.random() * 0.6,
        b + r() * 0.3,
        r() * 0.2,
        0.35,
        0.05,
        0.03,
        0.03,
        0.03,
        Math.random() < 0.5 ? '#ffb13a' : '#ff6a2a',
        1.4,
        -0.25,
      );
    }
  }
  pin('Bới bãi phù sa', conBoi(S), [CHO_BAI[0], 1.5, CHO_BAI[1]], pic('arthur'), () => {
    snd.start();
    viecDat.bam('phusa');
  });
  pin(
    'Vòng nấm đang hát',
    conHat(S) && R.coKhu(S, 'rung') && nightAt(S.t) > TOI && !viecDat.dangHat,
    [CHO_NAM[2][0], 1.7, CHO_NAM[2][1]],
    pic('luna'),
    () => {
      snd.start();
      viecDat.bam('nam', 2);
    },
  );
  pin(
    'Thư từ HPVN',
    !chung.khach && S.tin?.moi > 0 && tinCon(S, gioNay()).length > 0,
    [SPOT.nha.x - 1.6, 1.9, SPOT.nha.z + 2.5],
    pic('cu'),
    moTin,
  );
  {
    const o = S.ban && vuon.parts.lofloo && S.do.find((q) => q.k === 'lofloo'),
      [a, b] = o ? R.center(R.ITEMS.lofloo, o) : [0, 0];
    pin('Có bạn ghé trại', !!o && (S.ban.moi > 0 || (!S.ban.n && !S.ban.xem)), [a, 2.9, b], pic('x-lofloo'), () => {
      snd.start();
      S.ban.xem = 1;
      save();
      void thamBan.mo();
    });
    if (o && !chung.calm && Math.random() < 0.28)
      bits.add(
        a - 0.05 + (Math.random() - 0.5) * 0.36,
        0.42,
        b + 0.36,
        (Math.random() - 0.5) * 0.12,
        0.5 + Math.random() * 0.4,
        0.05,
        0.035,
        0.05,
        0.035,
        ['#3fd07c', '#8bf5ae', '#eafff0'][Math.floor(Math.random() * 3)],
        0.55,
        -0.4,
      );
  }
  {
    const mo = B4.cuoiDuoc(S) && !B4.cuoiMo(S),
      xong = B4.xongDuoc(S),
      c = B4.chang(S),
      M = SPOT.molly;
    const o = [M.x + 0.9, 2.9, M.z];
    /* hai tên là hai bong bóng: mỗi cái phải được gọi mỗi lần vẽ, không thì cái cũ kẹt lại trên màn hình */
    pin('Thư của Bill', mo && !!icon.fleur, o, pic('bill'), () => {
      snd.start();
      moCuoi();
    });
    pin('Kim thứ mười', !mo && xong && !!icon.fleur, o, pic(c?.who ?? 'bill'), () => {
      snd.start();
      soTrai.cuoi();
    });
  }
  {
    const M = SPOT.molly,
      o = vuon.parts.lofloo && S.do.find((q) => q.k === 'lofloo'),
      [a, b] = o ? R.center(R.ITEMS.lofloo, o) : [M.x - 0.7, M.z];
    pin('Thư của bà Rosmerta', H5.hogDuoc(S) && !H5.hogMo(S), [M.x - 0.7, 3.1, M.z], pic('cu'), () => {
      snd.start();
      hogBang.moThu();
    });
    pin('Làng Hogsmeade', hogCho(), choHog(a, b), pic('hog-lang'), () => {
      snd.start();
      hogBang.moQuan();
    });
  }
  {
    if (!chung.khach) LG.moLang(S);
    const c = LG.donLang(S),
      M = SPOT.molly,
      moi = !!c && S.lang.xem !== S.lang.n;
    pin('Làng Ottery nhờ', !chung.khach && !!c && (moi || LG.duLang(S)), [M.x - 2.3, 2.6, M.z + 0.5], pic('cu'), () => {
      snd.start();
      soTrai.lang();
    });
    const g = chung.khach ? null : GI.giuaCho(S);
    const nc = g || chung.khach ? null : NC.noiCho(S);
    pin('Chuyện ở nhà', !!g || !!nc, [M.x + 2.4, 2.7, M.z + 0.4], pic(g?.who ?? nc?.loi[0][0] ?? 'arthur'), () => {
      snd.start();
      void (GI.giuaCho(S) ? xemGiua() : xemNoi());
    });
  }
  {
    const c = chung.khach ? null : TL.thuDen(S),
      k = chung.khach || c ? null : TL.chuyenThu(S),
      M = SPOT.molly,
      id =
        chung.khach || !chung.thuLa
          ? null
          : (TL.THU.find((q) => TL.duAn(S, q.id) && chung.thuLa.dau(q.id))?.id ?? null);
    pin(
      'Chuyện con vật lạ',
      !!chung.thuLa && !!(c || k),
      (k && chung.thuLa?.dau(k.con.id)) || [M.x + 4.1, 2.5, M.z + 1.0],
      pic((c ?? k?.con)?.who ?? 'hagrid'),
      () => {
        snd.start();
        void xemThuLa();
      },
    );
    pin(
      'Cho con vật ăn',
      !!id && k?.con.id !== id,
      id ? chung.thuLa.dau(id) : [0, 0, 0],
      id ? `<img src="assets/thula/${id}-dung.webp" alt="">` : '',
      () => {
        snd.start();
        chung.thuBang.moThu(id);
      },
    );
  }
  bayDau();
  vatLieu.dat(
    chung.khach
      ? []
      : DS_GOP.map((k) => [k, S.tho?.k === k || R.coKhu(S, k) ? 0 : K.soPhan(S, k)])
          .filter(([, n]) => n > 0)
          .map(([k, n]) => [k, n, choGopNho(k)]),
  );
  {
    const p = folk.by.arthur,
      M = SPOT.molly;
    pin(
      'Cày thêm luống',
      !chung.khach &&
        S.mo &&
        S.story >= R.MO_DAN.luong &&
        S.plots.length < LUONG_NHO &&
        S.plots.length < R.maxLuong(S) &&
        cayNgay !== S.day &&
        (R.stock(S, 'luong') > 0 || S.xu >= R.priceOf(S, 'luong')),
      p?.on ? folk.dau('arthur') : [M.x - 1.6, 2.6, M.z + 0.5],
      pic('x-luong'),
      nhoCay,
    );
  }
  const mo = K.moRong(S);
  for (const k in BIEN)
    pin(
      `Mở ${K.DAT_MO[k].vi}`,
      mo && !!datMoi.bien && K.moDuoc(S, k) && trongKhung(BIEN[k][0], 1.9, BIEN[k][1]),
      [BIEN[k][0], 1.9, BIEN[k][1]],
      pic(k === 'doi' ? 'len' : k === 'sau' ? 'x-luong' : k === 'ao' ? 'dautay' : 'sam'),
      () => {
        snd.start();
        soTrai.dat(k);
      },
    );
  const x = datMoi.xeO;
  pin(
    'Xe hàng Hẻm Xéo',
    !!x && S.xeGhe !== K.tuanTrai(S),
    x ? [x[0], 2.7, x[1]] : [0, 0, 0],
    '<img src="assets/hinh-xehang.webp" alt="">',
    () => {
      snd.start();
      S.xeGhe = K.tuanTrai(S);
      soTrai.xe();
    },
  );
  const p = K.coTran(S) ? choLon('sanbong') : null;
  pin('Trận Quidditch', !!p, p ? [p[0], 3.4, p[1]] : [0, 0, 0], pic('ginny'), () => {
    snd.start();
    goi.xemTran();
  });
}
/* cho các phần nạp trước gọi tới */
Object.assign(goi, { VUI, vuiDo, choTrai, bamTrai, trongKhung, moTin, LUONG_NHO, nhoCay });
