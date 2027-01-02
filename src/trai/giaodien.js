// Thẻ đơn, khay hạt, kho, lời nhắc, số bay
import * as R from '../rules.js';
import * as K from '../cap.js';
import * as B4 from '../chuongbon.js';
import { clamp } from '../kit.js';
import { huyCap } from '../sotrai.js';
import { khungTt } from '../thanhtuu.js';
import * as NC from '../noichuyen.js';
import { coQuaNgay, homNay, soXong } from '../homnay.js';
import { nightAt } from '../light.js';
import * as L5 from '../laigiong.js';
import { hinhGiong } from '../sogiong.js';
import { chung, goi } from './chung.js';
import { $, mang, luuHong, S, save } from './trangthai.js';
import { icon, KY, folk, gioNay, snd } from './canh.js';

/* ---------- giao diện ---------- */
export const pic = (k, alt = '') => `<img src="${icon[k]}" alt="${alt}">`;
export const WX = {
  nang: '<circle cx="22" cy="22" r="6.5" fill="#f39a1f"/><g stroke="#f39a1f" stroke-width="2.6" stroke-linecap="round"><path d="M22 10v2M22 32v2M10 22h2M32 22h2M13.6 13.6l1.4 1.4M29 29l1.4 1.4M30.4 13.6 29 15M15 29l-1.4 1.4"/></g>',
  mua: '<path style="fill:#6b8fa6" d="M15 24a5 5 0 0 1 .7-9.9 7 7 0 0 1 13.3 1.8A4.2 4.2 0 0 1 28.600 24Z"/><g stroke="#3fa9dc" stroke-width="2.6" stroke-linecap="round"><path d="M17 28l-1 4M23 28l-1 4M29 28l-1 4"/></g>',
  suong:
    '<g stroke="#5a9ec2" stroke-width="2.6" stroke-linecap="round"><path d="M22 12v20M13.300 17l17.400 10M30.700 17 13.300 27"/></g><circle cx="22" cy="22" r="3" fill="#5a9ec2"/>',
  trang:
    '<path style="fill:#5f6fb4" d="M27.500 27.400A8.600 8.600 0 0 1 19 13.300a9.200 9.200 0 1 0 10.900 13.300 8.800 8.800 0 0 1-2.400.8Z"/><g fill="#f2b63c"><circle cx="28.500" cy="16" r="1.900"/><circle cx="32" cy="22.500" r="1.200"/></g>',
  tuyet:
    '<g fill="#7ea6c9"><circle cx="16" cy="16" r="3"/><circle cx="28" cy="19" r="3"/><circle cx="19" cy="27" r="3"/><circle cx="30" cy="30" r="2.200"/></g>',
};
chung.seed = 'lua';
chung.hintT = 0;
export let khoi = []; // khung của mọi khối giao diện đang hiện, để bong bóng không đè lên
export function hint(text, sec = 3.2) {
  const h = $('#hint');
  h.textContent = text;
  h.classList.add('on');
  chung.hintT = sec;
  datKhung();
}
/**
 * Khung của mọi khối đang thấy được. Sang phố thì khối của trại đã ẩn: đo lại, kẻo bong bóng ở phố né những khối không
 * còn đó.
 */
const doKhoi = () =>
  [
    '#order',
    '#date',
    '#xu',
    '#caiDat',
    '#goods',
    '#tray',
    '#gatNut',
    ...($('#hint').classList.contains('on') ? ['#hint'] : []),
  ]
    .map((k) => $(k))
    .concat(...document.querySelectorAll('nav button:not([hidden])'))
    .map((e) => e.getBoundingClientRect())
    .filter((r) => r.width);
/**
 * Thẻ đơn cao thêm một dòng thì lời nhắc lùi xuống, khay hạt cao thêm thì hai cột nút nhích lên: đo lại mỗi khi một
 * trong ba khối đổi cỡ.
 */
export function datKhung() {
  const o = $('#order').getBoundingClientRect(),
    b = $('#hud');
  if (!o.width) {
    khoi = doKhoi();
    return;
  }
  const f = $('footer').getBoundingClientRect(),
    g = $('#goods').offsetHeight ? $('#goods').getBoundingClientRect().top : f.top;
  b.style.setProperty('--duoi', `${Math.ceil(o.bottom)}px`);
  {
    const c = $('#cotPhai').getBoundingClientRect();
    if (c.width) b.style.setProperty('--phai', `${Math.ceil(innerWidth - c.left)}px`);
  }
  b.style.setProperty('--chan', `${Math.ceil(f.bottom - Math.min(f.top, g))}px`);
  khoi = doKhoi();
}
{
  const ro = new ResizeObserver(datKhung);
  for (const k of ['#order', '#hint', 'footer', '#goods']) ro.observe($(k));
}
const seedNote = (c) =>
  R.hopMua(R.seasonOf(S), c)
    ? ['love', 'Đúng mùa']
    : R.seasonFactor(R.seasonOf(S), c) <= R.CHAM_DONG
      ? ['', 'Lớn chậm']
      : ['', 'Trái mùa'];
export const TEN = {
    molly: 'Bác Molly',
    arthur: 'Bác Arthur',
    ron: 'Ron',
    ginny: 'Ginny',
    fred: 'Fred',
    george: 'George',
    percy: 'Percy',
    charlie: 'Charlie',
    bill: 'Bill',
    harry: 'Harry',
    hermione: 'Hermione',
    luna: 'Luna',
    hagrid: 'Bác Hagrid',
    fleur: 'Fleur',
    neville: 'Neville',
  },
  VIEC = {
    mua: 'Gọi mưa',
    den: 'Đặt đèn',
    lun: 'Ném thần lùn',
    gat: 'Gặt luống',
    xay: 'Bày thêm món',
    tuyet: 'Quét đống tuyết',
    bay: 'Bày món ra sân',
    chup: 'Chụp ảnh quanh trại',
    khuay: 'Khuấy vạc',
    nau: 'Nấu món trong bếp',
    nhuom: 'Nhuộm len',
    dong: 'Đóng đồ giỡn',
    rong: 'Cho bé rồng ăn',
  };
export const hinhViec = (k) =>
  k === 'den'
    ? pic('x-den')
    : k === 'xay' || k === 'bay'
      ? pic('x-ghe')
      : k === 'tuyet'
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M3.300 7l17.400 10M20.700 7 3.300 17M9.500 3.500 12 6l2.500-2.500M9.500 20.500 12 18l2.500 2.500" fill="none" stroke="#4f9fd0" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>'
        : k === 'chup'
          ? pic(icon['x-mayanh'] ? 'x-mayanh' : 'arthur')
          : k === 'khuay'
            ? pic(icon['x-vac'] ? 'x-vac' : 'keo')
            : k === 'gat'
              ? pic('lua')
              : k === 'nau' || k === 'nhuom'
                ? goi.hinhBang(k === 'nau' ? 'banhmut' : 'lennhuom')
                : k === 'dong'
                  ? pic('x-gx_den')
                  : k === 'rong'
                    ? '<img src="assets/thula/rong-dung.webp" alt="" style="object-fit:contain">'
                    : k === 'lun'
                      ? '<img src="assets/lun-chay.webp" alt="" style="object-fit:contain">'
                      : DUA;
/** Dòng việc tay của giỏ hội hay chặng cưới: [việc, số lần], đã làm mấy lần. */
export const viecRow = ([k, n], co) =>
  `<span class="need ${co >= n ? 'ok' : ''}">${hinhViec(k)}${VIEC[k]} ${co}/${n}</span>`;
/**
 * gon: dòng ngắn trên thẻ đơn, chỉ có hình. Trong bảng thì món còn thiếu là một nút, chạm vào được dẫn tới chỗ làm ra
 * nó.
 */
export const needRow = (o, gon) =>
  o.viec
    ? `<span class="need ${S.viec >= o.viec[1] ? 'ok' : ''}">${hinhViec(o.viec[0])}${VIEC[o.viec[0]]} ${Math.min(S.viec, o.viec[1])}/${o.viec[1]}</span>`
    : Object.entries(o.need)
        .map(([k, n]) => {
          const du = S.bag[k] >= n,
            nut = !gon && !du && R.coMon(S, k);
          return `<${nut ? `button type="button" data-chi="${k}" aria-label="${Math.min(S.bag[k], n)} trên ${n} ${R.GOODS[k]}, chỉ cho tôi chỗ làm"` : 'span'} class="need ${du ? 'ok' : ''}">${pic(k, gon ? R.GOODS[k] : '')}${Math.min(S.bag[k], n)}/${n}${gon ? '' : ` ${R.GOODS[k]}`}</${nut ? 'button' : 'span'}>`;
        })
        .join('');
export const DUA =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.200 21.300 2.700 19.800 13.600 8.900l1.500 1.500Z"/><path d="m17.500 2 1.100 3.400L22 6.500l-3.400 1.100-1.100 3.400-1.100-3.400L13 6.500l3.400-1.100ZM7.500 3l.7 2.100 2.100.7-2.100.7-.7 2.100-.7-2.100-2.100-.7 2.100-.7ZM19.500 14l.6 1.900 1.900.6-1.900.6-.6 1.900-.6-1.900-1.900-.6 1.900-.6Z"/></svg>';
chung.drawn = '';
chung.capVe = null;
chung.gioTrai = null;
chung.hangCo = null;
let kyHat = '';
let thuTuHat = [];
export const choGio = {},
  anhGiong = {};
export const soGio = (c) => Math.max(0, (S.bag[c] ?? 0) - (chung.gioTrai === S ? (choGio[c] ?? 0) : 0));
const capMep = (e) => {
  if (!e) return;
  const d =
    (e.id !== 'tray' || (e.classList.contains('dai') && getComputedStyle(e).overflowX !== 'visible')) &&
    e.scrollWidth - e.clientWidth > 8;
  e.classList.toggle('moTrai', d && e.scrollLeft > 2);
  e.classList.toggle('moPhai', d && e.scrollLeft + e.clientWidth < e.scrollWidth - 2);
};
for (const k of ['#tray', '#khay']) {
  const e = $(k);
  e.addEventListener('scroll', () => capMep(e), { passive: true });
  new ResizeObserver(() => capMep(e)).observe(e);
  new MutationObserver(() => capMep(e)).observe(e, { childList: true });
}
let cungVe = '';
export function drawHud() {
  if (chung.khach) return;
  if (chung.gioTrai !== S) {
    chung.gioTrai = S;
    for (const k in choGio) delete choGio[k];
    chung.hangCo = null;
  }
  const dtHat = innerWidth < 760 || innerHeight <= 520,
    se = R.seasonOf(S),
    key = JSON.stringify([
      nightAt(S.t) > 0.75,
      !!chung.sleepTo || R.nguDuoc(S),
      S.dem?.keo,
      S.day,
      S.weather,
      S.next,
      S.xu,
      S.bag,
      S.story,
      S.viec,
      S.order.need,
      S.cho,
      S.sang,
      S.nang,
      S.hoi,
      chung.seed,
      S.mo,
      S.phep,
      S.kim,
      S.cuoi,
      S.giua,
      S.noi,
      S.dem?.don,
      K.capMo(S),
      S.co,
      !!S.that,
      mang?.tt,
      luuHong,
      S.lai?.chon,
      dtHat,
    ]);
  {
    const a = `${(113.1 * (S.that ? R.phanNgay(gioNay()) : S.t)).toFixed(1)} 113.1`;
    if (a !== cungVe) $('#arc').setAttribute('stroke-dasharray', (cungVe = a));
  }
  const cap = K.moRong(S) ? K.capCua(S) : null,
    chon = coQuaNgay(S),
    sang =
      cap &&
      (chung.ttCho ||
        Object.keys(K.DAT_MO).some((k) => K.moDuoc(S, k)) ||
        Object.keys(K.LON).some((k) => K.xayDuoc(S, k))),
    kc =
      cap &&
      `${cap.cap},${Math.floor((cap.co / cap.can) * 60)},${sang},${goi.choNhan()},${chon},${homNay(S) ? soXong(S) : ''}`;
  if (kc !== chung.capVe) {
    chung.capVe = kc;
    $('#trai').hidden = !cap || !goi.soMo();
    if (cap) {
      $('#trai i').innerHTML = huyCap(cap.cap, cap.co / cap.can, '', khungTt(S));
      const q = goi.choNhan();
      $('#trai').classList.toggle('goi', !!sang && !q && !chon);
      $('#trai').classList.toggle('qua', q || chon);
      const hn = homNay(S),
        xn = hn ? soXong(S) : 0;
      $('#trai span').textContent = q
        ? 'Có quà'
        : chon
          ? 'Chọn quà'
          : hn && xn < hn.L.length
            ? `Việc ${xn}/${hn.L.length}`
            : 'Sổ trại';
      $('#trai').setAttribute(
        'aria-label',
        q
          ? `Nhận quà lên cấp ${cap.cap}`
          : chon
            ? 'Chọn quà hôm nay'
            : `Sổ trại, cấp ${cap.cap}${hn ? `, hôm nay xong ${xn} trên ${hn.L.length} việc` : ''}`,
      );
    }
  }
  if (key === chung.drawn) return;
  chung.drawn = key;
  $('#wx').innerHTML = WX[S.weather === 'nang' && nightAt(S.t) > 0.75 ? 'trang' : S.weather];
  $('#dayText').textContent = `Ngày ${S.day}, mùa ${se.vi}`;
  $('#nextText').textContent = mang?.tt === 'mat' ? 'Mất mạng, chưa lưu' : luuHong || `Mai: ${R.WEATHER[S.next].vi}`;
  $('#date').classList.toggle('mat', mang?.tt === 'mat' || !!luuHong);
  $('#date').classList.toggle('coHoi', R.duGio(S));
  $('#sleep').hidden = !!S.that;
  $('#sleep').classList.toggle('het', !chung.sleepTo && !R.nguDuoc(S));
  $('#xuText').textContent =
    S.xu < 1e6 ? S.xu.toLocaleString('vi-VN') : `${(Math.floor(S.xu / 1e4) / 100).toLocaleString('vi-VN')} tr`;
  $('#needs').innerHTML = needRow(S.order, true);
  $('#who').textContent = `${TEN[S.order.who ?? 'molly']} ${S.order.viec ? 'nhờ' : 'cần'}`;
  $('#face').src = icon[S.order.who ?? 'molly'];
  {
    if (!chung.khach && NC.moNoi(S)) save();
    const m = chung.khach ? null : NC.mucTieu(S),
      e = $('#truyen');
    e.hidden = !m;
    if (m) {
      e.innerHTML = `<b>${m.chu}</b><i>${m.phu}</i>`;
      e.classList.toggle('goi', !!m.goi);
    }
  }
  const ready = R.ready(S);
  $('#order').classList.toggle('ready', ready);
  $('#give').textContent = ready ? 'Giao' : 'Xem';
  folk.vui = S.stage < 1 ? 'ngu' : ready ? 'xong' : 'nau';
  $('#dua').hidden = !S.phep.hoc;
  $('#dua').classList.toggle('het', !R.canRain(S));
  $('#dua').classList.toggle('goi', S.order.viec?.[0] === 'mua');
  $('#xay').hidden = $('#cuaHang').hidden = !S.mo;
  $('#xay').classList.toggle('goi', ['den', 'xay'].includes(S.order.viec?.[0]) || KY.some((k) => S.co[k]));
  {
    const L = Object.values(B4.kimDu(S));
    $('#kimSo').textContent = `${L.filter((v) => v === R.O_NHA).length}/${L.length}`;
  }
  $('#kimVe').innerHTML = goi.veKim();
  const cay = Object.keys(R.CROPS).filter((c) => R.coMon(S, c)),
    hatMoi = cay.filter((c) => (R.MO[c] || R.MO_KHU[c]) && !(S.dem?.[c] > 0)) /* hạt vừa mở mà chưa gặt lần nào */,
    kh = `${S === chung.gioTrai}|${cay.join(',')}|${dtHat ? 1 : 0}`;
  /* mỗi hạt một chỗ cố định, đổi mùa cũng không dời, để tay quen chỗ; hạt mới mở nằm cuối dãy và dãy tự cuộn tới đó */
  const xepLai = kh !== kyHat;
  if (xepLai) {
    kyHat = kh;
    thuTuHat = [cay[0], 'phan', ...cay.slice(1)]; /* điện thoại và máy tính cùng một thứ tự */
  }
  const tray = $('#tray'),
    cuonHat = tray.scrollLeft;
  tray.classList.toggle('dai', cay.length > 3);
  tray.innerHTML = thuTuHat
    .map((c) => {
      const [cls, note] = c === 'phan' ? ['', 'Bón đất'] : seedNote(c),
        n = soGio(c),
        giong = c !== 'phan' && S.lai?.chon?.[c],
        la = giong && L5.daCo(S, giong) ? giong : null,
        hinh = la && anhGiong[la] ? `<img src="${anhGiong[la]}" alt="">` : pic(c);
      if (la && !anhGiong[la])
        void hinhGiong(la, icon[c])
          .then((u) => {
            anhGiong[la] = u;
            const im = $(`#tray [data-seed="${c}"] img`);
            if (im && S.lai?.chon?.[c] === la) im.src = u;
          })
          .catch(() => 0);
      return `<button class="seed" data-seed="${c}" aria-pressed="${chung.seed === c}">${hinh}<b>${c === 'phan' ? 'Phân bò' : R.CROPS[c].vi}</b><small class="${cls}">${note}</small>${hatMoi.includes(c) ? '<em class="hatMoi">Mới</em>' : ''}<i class="${n ? '' : 'zero'}" aria-hidden="true">${GIO_NHO}${n}</i><span class="an">trong kho có ${n}</span></button>`;
    })
    .join('');
  tray.scrollLeft = xepLai ? (hatMoi.length ? 9999 : 0) : cuonHat;
  capMep(tray);
  const hang = Object.keys(R.GOODS).filter((k) => !R.CROPS[k] && k !== 'phan' && R.coMon(S, k)),
    dau = !chung.hangCo,
    GH = $('#goods');
  chung.hangCo ??= new Set();
  for (const e of [...GH.children]) if (!hang.includes(e.dataset.good)) e.remove();
  hang.forEach((k, idx) => {
    const n = S.bag[k] ?? 0;
    let e = GH.querySelector(`[data-good="${k}"]`);
    if (!e) {
      e = document.createElement('span');
      e.className = 'good zero';
      e.dataset.good = k;
      e.innerHTML = `${pic(k, R.GOODS[k])}0`;
      e.onanimationend = () => e.classList.remove('moi');
      GH.append(e);
    }
    if (GH.children[idx] !== e) GH.insertBefore(e, GH.children[idx] ?? null);
    if (e.lastChild.data !== String(n)) e.lastChild.data = String(n);
    if (n > 0) {
      if (!dau && !chung.hangCo.has(k)) e.classList.add('moi');
      e.classList.remove('zero');
      chung.hangCo.add(k);
    } else {
      e.classList.remove('moi');
      e.classList.add('zero');
      chung.hangCo.delete(k);
    }
  });
}
const GIO_NHO =
  '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 7C4.500 1.500 11.500 1.500 11.500 7" fill="none" stroke="currentColor" stroke-width="1.700"/><path d="M1.500 6.500h13L13 14H3Z" fill="currentColor"/></svg>';
const dangNum = [];
export function num(px, py, text, sub = '') {
  const now = performance.now();
  let x0 = clamp(px, 70, innerWidth - 70);
  const gop = dangNum.find((o) => !o.tan && now - o.t < 500 && o.text === text && o.sub === sub);
  if (gop) {
    gop.n += 1;
    gop.t = now;
    gop.chu.data = `${text} ×${gop.n}`;
    if (gop.anim) {
      gop.anim.onfinish = null;
      gop.anim.cancel();
    }
    gop.anim = gop.e.animate(
      [
        { transform: `translate(${gop.x}px,${gop.y - 34}px) translate(-50%,-50%) scale(1.22)`, opacity: 1 },
        { transform: `translate(${gop.x}px,${gop.y - 46}px) translate(-50%,-50%) scale(1)`, opacity: 1, offset: 0.72 },
        { transform: `translate(${gop.x}px,${gop.y - 80}px) translate(-50%,-50%) scale(.95)`, opacity: 0 },
      ],
      { duration: 1350, easing: 'ease-out', fill: 'both' },
    );
    gop.anim.onfinish = () => gop.xoa();
    return;
  }
  while (dangNum.filter((o) => !o.tan).length >= 6) {
    const cu = dangNum.find((o) => !o.tan);
    if (!cu) break;
    cu.tan = true;
    const op = getComputedStyle(cu.e).opacity || '1';
    cu.e.animate([{ opacity: op }, { opacity: 0 }], { duration: 180, easing: 'ease-out', fill: 'forwards' }).onfinish =
      () => cu.xoa();
  }
  const e = document.createElement('div'),
    chu = document.createTextNode(text);
  e.className = 'num';
  e.append(chu);
  if (sub) {
    const s = document.createElement('small');
    s.textContent = sub;
    e.append(s);
  }
  $('#hud').append(e);
  const h = e.offsetHeight || (sub ? 52 : 30),
    w2 = (e.offsetWidth || 120) / 2 + 8,
    vua = (v) => (innerWidth > 2 * w2 ? clamp(v, w2, innerWidth - w2) : innerWidth / 2);
  x0 = vua(x0);
  /* chữ trước còn hiện (chưa tới 1,4 giây) mà chữ sau rơi gần đó thì xếp thành cột, kể cả lúc máy chậm làm chữ sau
     tới trễ */
  let cot = null;
  for (let i = dangNum.length - 1; i >= 0; i--) {
    const o = dangNum[i];
    if (
      !o.tan &&
      now - o.cuoi < 1400 &&
      Math.abs(x0 - o.x) < 130 &&
      (Math.abs(py - o.y0) < 100 || Math.abs(py - o.yCu) < 100)
    ) {
      cot = o.goc;
      break;
    }
  }
  let x = x0,
    y = py,
    tre = 0;
  if (cot && !cot.tan) {
    x = vua(cot.x);
    const buoc = sub || cot.subCu ? Math.max(34, Math.ceil((cot.hCu + h) / 2) + 4) : 34;
    y = Math.min(innerHeight - 36, cot.yCu + buoc);
    cot.batDau = Math.max(now, cot.batDau) + 120;
    tre = cot.batDau - now;
    cot.yCu = y;
    cot.hCu = h;
    cot.subCu = !!sub;
    cot.cuoi = now;
  }
  {
    /* nút đồng hồ ở mép màn hình: chữ nổi (nở tới 1,15 lần, bay lên chừng 80 điểm) dạt sang bên cạnh, không đè lên
       nút */
    const r = $('#kimBtn').getBoundingClientRect(),
      n = w2 * 1.15;
    if (r.width && x - n < r.right && x + n > r.left && y - 80 - h * 0.6 < r.bottom && y + h * 0.6 > r.top)
      x = vua(r.left + r.right < innerWidth ? r.right + n : r.left - n);
  }
  const muc = {
    e,
    chu,
    text,
    sub,
    n: 1,
    t: now,
    cuoi: now,
    x,
    y0: py,
    y,
    yCu: y,
    hCu: h,
    subCu: !!sub,
    batDau: now + tre,
    tan: false,
    anim: null,
    goc: null,
    xoa() {
      if (this.anim) {
        this.anim.onfinish = null;
        this.anim.cancel();
      }
      this.e.remove();
      const k = dangNum.indexOf(this);
      if (k >= 0) dangNum.splice(k, 1);
    },
  };
  muc.goc = cot && !cot.tan ? cot : muc;
  dangNum.push(muc);
  muc.anim = e.animate(
    [
      { transform: `translate(${x}px,${y}px) translate(-50%,-50%) scale(.4)`, opacity: 0 },
      { transform: `translate(${x}px,${y - 34}px) translate(-50%,-50%) scale(1.15)`, opacity: 1, offset: 0.2 },
      { transform: `translate(${x}px,${y - 46}px) translate(-50%,-50%) scale(1)`, opacity: 1, offset: 0.75 },
      { transform: `translate(${x}px,${y - 80}px) translate(-50%,-50%) scale(.95)`, opacity: 0 },
    ],
    { duration: 1500, delay: tre, easing: 'ease-out', fill: 'both' },
  );
  muc.anim.onfinish = () => muc.xoa();
}
export function fly(k, px, py, sel, n = 1, then) {
  let el = $(sel);
  if (!el) {
    for (let i = 0; i < n; i++) then?.(i === n - 1);
    return;
  }
  if (!el.offsetWidth) el = $('#tray');
  const b = el.getBoundingClientRect(),
    tx = b.left + b.width / 2,
    ty = b.top + b.height / 2;
  for (let i = 0; i < n; i++) {
    const e = document.createElement('img');
    e.src = icon[k];
    e.className = 'fly';
    $('#hud').append(e);
    const a = Math.random() * 6.3,
      r = 26 + Math.random() * 30,
      mx = px + Math.cos(a) * r,
      my = py + Math.sin(a) * r - 26;
    let xong = false;
    const ket = () => {
      if (xong) return;
      xong = true;
      e.remove();
      snd.pop();
      $(sel)?.animate([{ scale: '1' }, { scale: '1.14' }, { scale: '1' }], 180);
      then?.(i === n - 1);
    };
    const h = e.animate(
      [
        { transform: `translate(${px}px,${py}px) scale(.5)` },
        { transform: `translate(${mx}px,${my}px) scale(1.15)`, offset: 0.36, easing: 'cubic-bezier(.6,0,.9,.6)' },
        { transform: `translate(${tx}px,${ty}px) scale(.7)` },
      ],
      { duration: 640 + i * 85, easing: 'ease-out', fill: 'forwards' },
    );
    h.onfinish = h.oncancel = ket;
  }
}
/* cho các phần nạp trước gọi tới */
Object.assign(goi, { hint });
