// Đơn cú chờ thêm, đơn lớn, giao đẹp, lấy quà thay Sickle, thân thiết
import * as R from '../rules.js';
import { SPOT } from '../world.js';
import { cuaViecMoi } from '../viecmoi.js';
import { loiDon } from '../loidon.js';
import * as T5 from '../than.js';
import { taoHaiCach } from '../haicachbang.js';
import { layNl } from '../laynl.js';
import { laNl } from '../bepluat.js';
import { chung, goi } from './chung.js';
import { $, S, save } from './trangthai.js';
import { icon, folk, owl, viecDat, snd } from './canh.js';
import { view, toScreen } from './mayquay.js';
import { pic, hint, TEN, hinhViec, needRow, num, fly } from './giaodien.js';
import { sheet } from './bongbong.js';
import { open } from './bang.js';
import { openOrder } from './bangdon.js';
import { choLau } from './banglo.js';
import { lamTay } from './banghoi.js';

/** Đơn này lấy mất hàng mà việc chính đang cần thì nói trước, để người chơi tự cân nhắc. */
function layMat(o) {
  const m = S.order.id && S.order.need;
  if (!m) return '';
  const L = Object.entries(o.need)
    .filter(([k, n]) => m[k] && S.bag[k] >= n && S.bag[k] - n < m[k])
    .map(([k]) => R.GOODS[k]);
  return L.length
    ? `<small class="luu">Giao rồi thì thiếu ${L.join(' và ')} cho ${TEN[S.order.who ?? 'molly']}.</small>`
    : '';
}
/** Lời nhờ sáng nay: đơn lớn hẹn hai ngày có quà kèm, và đơn trả bằng đồ thay Sickle. */
const tangVe = (t) =>
  t.phan
    ? `<span class="need ok kem">${pic('phan')}+${t.phan} phân bón</span>`
    : `<span class="need ok kem">${icon[`x-${t.mon[0]}`] ? pic(`x-${t.mon[0]}`) : ''}+${t.mon[1]} ${R.tenNho(t.mon[0])}</span>`;
function donSang() {
  const g = R.sangNay(S);
  if (!g) return '';
  const nay = S.that?.ngay ?? S.day,
    hang = (k, o, the, nut, noi, chon = '') => {
      const du = R.duSang(S, k),
        ai = o.who ?? 'molly';
      return [
        du ? 1 : 0,
        `<div class="row don ${du ? 'du' : ''}" data-dong="sang-${k}">${pic(ai, TEN[ai])}<span><b>${TEN[ai]}<em class="the">${the}</em></b><small>${loiDon(o)}</small><span class="nhu">${needRow(o)}</span><span class="nhu">${tangVe(o.tra ?? { mon: o.tang })}</span>${layMat(o)}</span><div class="nut">${chon}<button class="go" data-sang="${k}" ${du ? '' : 'disabled'} aria-label="${du ? noi : `Chưa đủ hàng. ${noi}`}">${nut}</button></div></div>${chon ? khayChon(o, k) : ''}`,
      ];
    };
  const L = [];
  if (g.lon)
    L.push(
      hang(
        'lon',
        g.lon,
        nay >= g.lon.den ? 'Hẹn hết hôm nay' : 'Hẹn hết ngày mai',
        `${pic('xu')}${R.tienLon(S, g.lon)}`,
        `Giao đơn lớn, nhận ${R.tienLon(S, g.lon)} Sickle và quà`,
        nutChon(g.lon, 'lon'),
      ),
    );
  if (g.qua) L.push(hang('qua', g.qua, 'Đổi lấy đồ', 'Đổi', 'Đổi hàng lấy đồ, không có Sickle'));
  L.sort((a, b) => b[0] - a[0]);
  return `<h3 class="tieu" data-dong="sang">Lời nhờ sáng nay</h3><p class="phu">${L.length ? 'Làm hay không tùy bạn, quá hẹn thì cú mang đi, không mất gì.' : 'Xong cả rồi. Sáng mai cú mang lời nhờ mới tới.'}</p>${L.map((q) => q[1]).join('')}`;
}
/** Hiệu ứng lúc giao đơn lớn hay đơn đổi đồ. r: kết quả giao có sẵn, khi người chơi đã đổi Sickle lấy nguyên liệu. */
function giaoLon(k, r = R.giaoSang(S, k)) {
  if (!r) return;
  owl.fly();
  snd.win();
  const ai = r.o.who ?? 'molly',
    [x, y] = toScreen(SPOT.cu.x, SPOT.cu.y + 0.4, SPOT.cu.z);
  if (r.xu) {
    num(x, y, `+${r.xu}`, `${TEN[ai]} cảm ơn`);
    fly('xu', x, y, '#xu', 5);
    snd.coin();
  }
  const p = folk.by[ai];
  if (p?.on) p.wave = 3;
  if (r.tra.phan) {
    num(x, y - (r.xu ? 46 : 0), `+${r.tra.phan}`, 'phân bón');
    fly('phan', x, y, '[data-seed=phan]', Math.min(5, r.tra.phan));
  } else hint(`${TEN[ai]} gửi ${r.tra.mon[1]} ${R.tenNho(r.tra.mon[0])}. Mở Xây để bày trong sân.`, 5);
  chung.drawn = '';
  save();
}
/** Giao đẹp (than.js): tim của người nhờ, món kèm, và nút gửi kèm. i = -1 là đơn chính. */
export const TIM =
  '<svg class="traiTim" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21C5 15.500 2.500 12 2.500 8.300A5 5 0 0 1 12 6a5 5 0 0 1 9.500 2.300C21.500 12 19 15.500 12 21Z"/></svg>';
const theTim = (o) => {
  const w = o.who ?? 'molly';
  return T5.thanMo(S) && T5.THICH[w] && !o.id
    ? `<em class="the timSo" aria-label="Thân thiết ${T5.timCua(S, w)} trên ${T5.mocKe(S, w)} tim">${TIM}${T5.timCua(S, w)}/${T5.mocKe(S, w)}</em>`
    : '';
};
const theMam = (o) => (o.them ? '<em class="the">Cả mâm</em>' : '');
const nhuDep = (o) => {
  const d = T5.kemDep(S, o);
  if (!d) return '';
  const co = Math.min(S.bag[d[0]], d[1]),
    du = co >= d[1],
    nut = !du && R.coMon(S, d[0]);
  return `<${nut ? `button type="button" data-chi="${d[0]}" aria-label="Món kèm để giao đẹp: ${co} trên ${d[1]} ${R.GOODS[d[0]]}, chỉ cho tôi chỗ làm"` : 'span'} class="need dep ${du ? 'ok' : ''}">${TIM}${pic(d[0])}${co}/${d[1]} ${R.GOODS[d[0]]}</${nut ? 'button' : 'span'}>`;
};
const nutDep = (o, i, rong = '') => {
  const d = T5.kemDep(S, o);
  return d && T5.duDep(S, o) && R.has(S, o.need)
    ? `<button class="go dep ${rong}" data-dep="${i}" aria-label="Giao đẹp: kèm ${d[1]} ${R.GOODS[d[0]]}, thêm ${T5.timGui(S, o)} tim">Giao đẹp${rong ? `, kèm ${d[1]} ${R.GOODS[d[0]]}` : ''} <span>+${T5.timGui(S, o)}${TIM}</span></button>`
    : '';
};
function giaoDep(i) {
  const o = i < 0 ? S.order : S.cho?.[i],
    d = T5.kemDep(S, o);
  if (!d || !T5.duDep(S, o) || !R.has(S, o.need)) return null;
  if (i < 0) goi.give();
  else giaoDon(i);
  const r = T5.guiDep(S, o, d);
  if (!r) return null;
  chung.vuaGiao = [r.w, T5.LOI_THICH[r.w]];
  chung.vayTay = r.w;
  chung.drawn = '';
  save();
  return r;
}
/**
 * Chọn quà thay Sickle (haicach.js, laynl.js, haicachbang.js). gioiDang: câu giải thích của lần đầu, giữ tới khi đóng
 * bảng. khayNl: khay chọn đang mở của việc nào.
 */
chung.gioiDang = null;
chung.khayNl = null;
sheet.addEventListener('close', () => {
  chung.gioiDang = null;
  chung.khayNl = null;
});
const haiCach = taoHaiCach({ ten: (w) => TEN[w], TIM, hinh: (k) => goi.hinhBang(k) });
const dangMo = (i) => chung.khayNl === String(i);
/** Việc chính thì khay nằm ngay dưới nút; đơn khác thì khay là một hàng riêng dưới dòng của đơn. */
const nutChon = (o, i, rong = '') => haiCach.nut(S, o, i, rong, dangMo(i)) + (rong && R.ready(S) ? khayChon(o, i) : '');
const khayChon = (o, i) => (dangMo(i) && haiCach.coChon(S, o, i) ? haiCach.khay(S, o, i) : '');
/** Giao việc i, lấy món k thay Sickle. */
function giaoNl(i, k) {
  const x = layNl(S, i, k);
  if (!x) return null;
  const ai = x.o.who ?? 'molly';
  if (i === 'lon') giaoLon('lon', x.r);
  else {
    owl.fly();
    snd.win();
  }
  bayNl(x);
  chung.vuaGiao = [ai, `gửi ${x.n} ${haiCach.tenNl(k)}, ${laNl(k) ? 'đã cất vào chạn bếp' : 'đã vào kho'}.`];
  chung.vayTay = ai;
  chung.drawn = '';
  save();
  return x;
}
/** Món vừa chọn bay vào kho. */
function bayNl({ k, n }) {
  const [x, y] = toScreen(SPOT.cu.x, SPOT.cu.y + 0.4, SPOT.cu.z);
  num(x, y, `+${n}`, haiCach.tenNl(k));
  if (icon[k]) fly(k, x, y, k === 'phan' || R.CROPS[k] ? `[data-seed=${k}]` : `[data-good=${k}]`, Math.min(5, n));
}
function giaoLay(i) {
  const o = i < 0 ? S.order : S.cho?.[i],
    ai = o?.who ?? 'molly',
    x = haiCach.lay(S, i);
  if (!x) return null;
  owl.fly();
  snd.win();
  chung.vuaGiao = [ai, x.cau];
  chung.vayTay = ai;
  chung.drawn = '';
  save();
  return x.r;
}
/** Đủ tim: người đó kể một chuyện riêng và tặng một món bày sân. */
export function keThan(r) {
  const c = T5.CHUYEN_THAN[r.w][r.moc],
    [k, n] = r.qua;
  chung.vuaGiao = null;
  snd.big();
  void goi.chuan();
  open(
    `<div class="speaker">${pic(r.w, TEN[r.w])}<div><h2>${c[0]}</h2><p class="timLon">${TIM.repeat(r.moc + 1)}</p></div></div><p>${c[1]}</p><p>${c[2]}</p><div class="row">${goi.soTrai.hinh(k)}<span><b>${n} ${R.tenNho(k)}</b><small>${TEN[r.w]} tặng, đã cất trong khay Xây</small></span></div><button class="go wide">Cảm ơn ${TEN[r.w].replace(/^Bác/, 'bác')}</button>`,
    (b) => {
      b.querySelector('.go').onclick = () => openOrder();
    },
  );
}
/* lời nhờ riêng của bạn thân và việc ở phố: luật ở than2.js và viecpho.js, cửa nạp lười ở viecmoi.js */
const matAi = (w) => `<span class="mat2"><img src="${icon[w] ?? `assets/mat-${w}.webp`}" alt=""></span>`;
let nhoTai = null;
export const nhoBang = (ten, w) =>
  void (nhoTai ??= import('../than2bang.js').then(
    ({ NhoBang }) =>
      new NhoBang({
        get S() {
          return S;
        },
        open,
        sheet,
        snd,
        luu: goi.luuBang,
        hinh: goi.hinhBang,
        mat: matAi,
        ten: (k) => TEN[k] ?? k,
        hinhTay: hinhViec,
        lamTay: (k) => lamTay(k),
        moBep: (k) => goi.hogBang.moBep(k),
        than: () => moThan(),
        xay: () => {
          sheet.close();
          goi.xay.open();
        },
      }),
  ))
    .then((b) => b[ten](w))
    .catch((e) => {
      console.warn('chưa mở được lời nhờ', e);
      nhoTai = null;
      hint('Chưa mở được, thử lại sau nhé.', 3);
    });
const nghe2 = (b) => {
  b.querySelectorAll('[data-nho]').forEach((e) => {
    e.onclick = () => {
      snd.pop();
      nhoBang('mo', e.dataset.nho);
    };
  });
  b.querySelectorAll('[data-nghelai]').forEach((e) => {
    e.onclick = () => nhoBang('lai', e.dataset.nghelai);
  });
};
export const VM = cuaViecMoi({
  get S() {
    return S;
  },
  hop: $('#pins'),
  khach: () => !!chung.khach,
  ranh: () => goi.manTrong() && chung.hintT <= 0,
  che: () =>
    !chung.san ||
    view.film ||
    !!chung.dang ||
    goi.mayAnh.on ||
    goi.xay.on ||
    sheet.open ||
    goi.dua.on ||
    !!chung.pho?.o ||
    chung.dangBan ||
    viecDat.dangHat,
  hint,
  luu: () => goi.luuBang(),
  ten: (w) => TEN[w] ?? w,
  dau: (w) => folk.dau(w),
  thay: (w) => !!folk.by[w]?.on,
  toScreen,
  moPho: () => void goi.hogBang.moViecPho(),
  moNho: (w) => {
    snd.start();
    snd.pop();
    nhoBang('mo', w);
  },
  xemNho: () => {
    const L = Object.keys(S.than2?.dang ?? {});
    if (L.length === 1) nhoBang('mo', L[0]);
    else moThan();
  },
});
/** Sổ thân thiết: mỗi người mấy tim, chuyện nào đã nghe. */
export function moThan() {
  open(
    `<h2>Thân thiết</h2><p>Đã nghe ${T5.daNgheThan(S)} trên ${T5.soChuyenThan(S)} chuyện riêng. Giao đơn mà kèm món người đó thích thì được tim, mỗi người mỗi ngày một lần.</p>${VM.theNho(matAi)}${T5.aiThan(
      S,
    )
      .map((w) => {
        const b = T5.bacThan(S, w),
          t = T5.timCua(S, w),
          m = T5.mocKe(S, w);
        return `<details class="chuyen than"><summary><span class="mat2"><img src="${icon[w] ?? `assets/mat-${w}.webp`}" alt=""></span><b>${TEN[w]}<small>${b >= 3 ? 'Đã nghe đủ ba chuyện' : `${t} trên ${m} tim`}</small></b><span class="timLon" aria-hidden="true">${[0, 1, 2].map((i) => (i < b ? TIM : TIM.replace('class="traiTim"', 'class="traiTim rong"'))).join('')}</span></summary>${T5.CHUYEN_THAN[
          w
        ]
          .slice(0, b)
          .map((c) => `<p><b>${c[0]}.</b> ${c[1]} ${c[2]}</p>`)
          .join('')}${
          b < 3
            ? `<p class="trong">Thích ${T5.THICH[w]
                .filter(([k]) => R.coMon(S, k))
                .map(([k]) => R.GOODS[k])
                .join(', ')}.</p>`
            : ''
        }${VM.nutNgheLai(w)}</details>`;
      })
      .join('')}<button class="go wide">Đóng</button>`,
    (b) => {
      b.querySelector('.go').onclick = () => sheet.close();
      nghe2(b);
    },
  );
}
/** Các đơn cú chờ thêm, nằm dưới việc chính. */
/**
 * Cú đã bay đủ CU_NGHI chuyến trong ngày: đơn vẫn giao được nhưng không còn Sickle. Nói rõ ngay trong bảng đơn, kẻo
 * người chơi tưởng game hỏng.
 */
const LOI_CU_NGHI = () =>
  `Hôm nay cú đã bay ${R.soNgay(S).don} chuyến, mệt quá nên nghỉ chở Sickle tới nửa đêm. Đơn vẫn giao được, quà kèm vẫn có.`;
function donKhac() {
  if (!S.cho?.length) return '';
  const doi = Math.max(0, R.DON_DOI - R.soNgay(S).don),
    phan = R.phanNay(S),
    ds = S.cho.map((o, i) => [o, i, R.duCho(S, i)]).sort((a, b) => b[2] - a[2]);
  return `<h3 class="tieu">Đơn cú khác</h3><p class="phu">${doi ? `${doi} đơn nữa trong hôm nay được trả gấp đôi.` : phan === 0 ? 'Cú đang nghỉ chở Sickle tới nửa đêm, các đơn này cũng vậy.' : phan < 1 ? `Hôm nay cú đã bay ${R.soNgay(S).don} chuyến nên mệt, mỗi đơn chỉ còn trả ${Math.round(phan * 100)}% tới nửa đêm.` : 'Hôm nay đã nhận đủ phần trả gấp đôi.'}${S.cho.some((o) => R.kem(S, o)) ? ' Đơn có món mới được tặng kèm phân bón.' : ''}</p>${ds.map(([o, i, du]) => `<div class="row don ${du ? 'du' : ''}" data-dong="cho-${i}">${pic(o.who ?? 'molly', TEN[o.who ?? 'molly'])}<span><b>${TEN[o.who ?? 'molly']}${o.nho ? '<em class="the">Đơn nhỏ</em>' : ''}${theMam(o)}${o.nho ? '' : theTim(o)}</b><small>${loiDon(o)}</small><span class="nhu">${needRow(o)}${nhuDep(o)}${R.kem(S, o) ? `<span class="need ok kem">${pic('phan')}+1 phân bón</span>` : ''}</span>${choLau(o)}${layMat(o)}${haiCach.noi(S, o)}</span><div class="nut">${!du && R.conDoi(S) ? `<button class="doiDon" data-doi="${i}">Đổi đơn khác</button>` : ''}${nutDep(o, i)}${nutChon(o, i)}<button class="go" data-cho="${i}" ${du ? '' : 'disabled'} aria-label="${du ? `Giao đơn này, nhận ${R.tien(S, o)} Sickle` : `Chưa đủ hàng, trả ${R.tien(S, o)} Sickle`}">${pic('xu')}${R.tien(S, o)}</button></div></div>${khayChon(o, i)}`).join('')}`;
}
function giaoDon(i) {
  const r = R.giaoCho(S, i);
  if (!r) return;
  owl.fly();
  snd.win();
  const [x, y] = toScreen(SPOT.cu.x, SPOT.cu.y + 0.4, SPOT.cu.z);
  num(x, y, `+${r.xu}`, `${TEN[r.o.who ?? 'molly']} cảm ơn`);
  fly('xu', x, y, '#xu', 5);
  snd.coin();
  goi.camOn(r.o.who ?? 'molly');
  chung.drawn = '';
  save();
}
/* cho các phần nạp trước gọi tới */
Object.assign(goi, {
  donSang,
  giaoLon,
  theTim,
  theMam,
  nhuDep,
  nutDep,
  giaoDep,
  haiCach,
  giaoLay,
  giaoNl,
  bayNl,
  nutChon,
  keThan,
  LOI_CU_NGHI,
  donKhac,
  giaoDon,
});
