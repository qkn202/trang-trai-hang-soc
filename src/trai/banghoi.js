// Hội mùa, sạp làng, việc làm bằng tay, bảng bốn mùa
import * as R from '../rules.js';
import * as B4 from '../chuongbon.js';
import * as H5 from '../hogluat.js';
import { clamp } from '../kit.js';
import { groundY } from '../dat.js';
import { boCua } from '../bo.js';
import * as L5 from '../laigiong.js';
import { hinhGiong } from '../sogiong.js';
import { chung, goi } from './chung.js';
import { $, mang, S, datS, save } from './trangthai.js';
import { icon, field, folk, lun, bits, snd, bay } from './canh.js';
import { view, oTrai, veTrai, quay, thaMay, toScreen } from './mayquay.js';
import { pic, khoi, hint, VIEC, viecRow, needRow } from './giaodien.js';
import { sheet } from './bongbong.js';
import { open } from './bang.js';
import { bao, nhayDong } from './bangdon.js';
import { openOven } from './banglo.js';

/** Hội mùa: bảng năm giỏ, nằm trong phiếu mùa và mở được từ bong bóng của Luna. */
function theHoi() {
  const h = R.hoiNay(S);
  if (!h) return '';
  const du = R.duGio(S),
    co = S.do.some((o) => o.k === h.mon) || R.stock(S, h.mon) > 0,
    veQua = (q, mon) =>
      [
        ...(mon && icon[`x-${mon}`] ? [`<span class="monQua">${pic(`x-${mon}`)}<b>${R.ITEMS[mon].vi}</b></span>`] : []),
        ...(q.giong
          ? [
              `<span class="monQua"><img data-giong="${q.giong}" src="${icon[L5.GIONG[q.giong][0]]}" alt="">+1 phấn ${L5.GIONG[q.giong][2].toLowerCase()}</span>`,
            ]
          : []),
        ...Object.entries(q.co ?? {}).map(
          ([k, n]) => `<span class="monQua">${pic(`x-${k}`)}+${n} ${R.tenNho(k)}</span>`,
        ),
        ...Object.entries(q)
          .filter(([k]) => k !== 'co' && k !== 'giong')
          .map(([k, n]) => `<span class="monQua">${pic(k)}+${n} ${R.GOODS[k]}</span>`),
      ].join(''),
    quaGio = h.het
      ? ''
      : `<div class="quaHoi"><div class="oQuaHoi"><small>${h.buoc < h.tong - 1 ? `Quà giỏ ${h.buoc + 1}` : 'Quà giỏ cuối'}</small><div>${veQua(h.qua, h.buoc === h.tong - 1 ? h.mon : null)}</div></div>${h.buoc < h.tong - 1 ? `<div class="oQuaHoi cuoi"><small>Quà giỏ cuối</small><div>${veQua(R.QUA_GIO[h.tong - 1], h.mon)}</div></div>` : ''}</div>`;
  return `<section class="hoi"><header>${icon[`x-${h.mon}`] ? pic(`x-${h.mon}`) : ''}<span><b>${h.ten ? `${h.vi}: ${h.ten}` : h.vi}</b><small>${h.het ? 'Hội đã mở, cả làng cảm ơn bạn.' : `Giao đủ ${h.tong} giỏ để nhận ${co ? 'thêm ' : ''}${R.tenNho(h.mon)}${h.bo ? '' : ', chỉ có ở mùa này'}.`}</small></span></header><ol>${h.gio.map((_, i) => `<li class="${i < h.buoc ? 'xong' : i === h.buoc ? 'nay' : ''}">${i < h.buoc ? '✓' : i + 1}</li>`).join('')}</ol>${h.het ? '' : `<div class="loiHoi">${pic('luna', 'Luna')}<p>${h.say}</p></div><span class="nhuHoi">${h.viec ? viecRow(h.viec, h.lam) : needRow({ need: h.need })}</span>${quaGio}${h.viec && !du && h.con > 0 ? `<button class="go wide" data-tay="${h.viec[0]}">Làm luôn</button>` : `<button class="go wide" data-hoi ${du ? '' : 'disabled'}>${h.con <= 0 ? 'Hôm nay đã giao, mai giao giỏ kế' : du ? (h.viec ? 'Xong việc, nhận quà' : `Giao giỏ ${h.buoc + 1}`) : 'Chưa đủ hàng'}</button>`}`}${theSap()}</section>`;
}
/** Sạp làng: chỗ gửi nông sản dư trong suốt mùa hội. Phần các đơn đang chờ đã được chừa lại. */
function theSap() {
  const h = R.sapNay(S),
    k = h.ke,
    truoc = h.moc ? R.SAP[h.moc - 1][0] : 0,
    L = R.thua(S)
      .filter(([, n]) => n >= 3)
      .slice(0, 4);
  return `<div class="sap"><b>Sạp làng</b><small>${k ? `Nông sản dư góp bao nhiêu cũng được. Thêm ${k[0] - h.n} món nữa thì làng gửi ${k[1].mon} ${R.tenNho(h.mon)}.` : `Bạn đã góp ${h.n} món, kệ nào cũng đầy. Cả làng cảm ơn bạn.`}</small>${k ? `<i class="vach" style="--k:${(((h.n - truoc) / (k[0] - truoc)) * 100).toFixed(0)}%"></i>` : ''}${L.map(([g, n]) => `<div data-dong="sap-${g}">${pic(g)}<span>Dư ${n} ${R.GOODS[g]}</span>${n > 10 ? `<button class="go nhe" data-sap="${g},het">Góp hết</button>` : ''}<button class="go" data-sap="${g},10">Góp ${Math.min(10, n)}</button></div>`).join('') || '<small>Kho chưa dư món nào. Phần của các đơn và giỏ hội đã được chừa lại.</small>'}</div>`;
}
/** Nút giao giỏ và nút góp sạp, dùng ở phiếu mùa và ở bảng của Luna. lai: vẽ lại đúng bảng đang mở. */
function noiHoi(b, lai) {
  const n = b.querySelector('[data-hoi]');
  if (n) n.onclick = () => giaoHoi(lai);
  const t = b.querySelector('[data-tay]');
  if (t) t.onclick = () => lamTay(t.dataset.tay);
  b.querySelectorAll('[data-giong]').forEach((e) =>
    hinhGiong(e.dataset.giong, e.src)
      .then((u) => {
        e.src = u;
      })
      .catch(() => 0),
  );
  const gop = (g, q) => {
    const r = R.gopSap(S, g, q);
    if (!r) return;
    snd.pop();
    chung.drawn = '';
    save();
    const y = sheet.scrollTop;
    lai();
    sheet.scrollTop = y;
    nhayDong($('#sheetBody')?.querySelector(`[data-dong="sap-${g}"]`) ? `[data-dong="sap-${g}"]` : '.sap');
    if (!r.qua.length) return;
    snd.win();
    bao(`Làng gửi ${r.qua.map((e) => `${e.mon[1]} ${R.tenNho(e.mon[0])}`).join(' và ')}. Cảm ơn bạn!`, 4, {
      mung: true,
    });
  };
  /* Góp hết, hay góp khi sạp đã hết quà, thì hỏi lại ngay tại dòng đó: nói rõ góp mấy món gì. */
  b.querySelectorAll('[data-sap]').forEach((x) => {
    x.onclick = () => {
      const [g, q] = x.dataset.sap.split(','),
        h = R.sapNay(S),
        co = R.thua(S).find(([k]) => k === g)?.[1] ?? 0,
        n = q === 'het' ? co : Math.min(+q, co),
        con = h?.ke ? R.SAP.at(-1)[0] - h.n : 0;
      if (!h || n <= 0) return;
      if (q !== 'het' && h.ke) return gop(g, n);
      const dong = x.closest('[data-dong]'),
        cu = [...dong.childNodes];
      dong.classList.add('hoiGop');
      dong.innerHTML = `<p role="alert">${h.ke ? `Góp ${n} ${R.GOODS[g]} vào sạp?${n > con ? ` Sạp chỉ còn quà cho ${con} món nữa.` : ''}` : `Sạp hết quà rồi. Vẫn góp ${n} ${R.GOODS[g]} chứ?`}</p><button class="go" data-co>Góp ${n}</button><button class="go nhe" data-thoi>Thôi</button>`;
      dong.querySelector('[data-co]').onclick = () => gop(g, n);
      dong.querySelector('[data-thoi]').onclick = () => {
        dong.classList.remove('hoiGop');
        dong.replaceChildren(...cu);
        x.focus();
      };
      dong.querySelector('[data-thoi]').focus();
    };
  });
}
/** Luna nói một câu lúc nhận từng giỏ. */
const LOI_GIO = [
  'vừa buộc nơ vào giỏ, cái nơ nháy mắt lại.',
  'đếm giỏ thứ hai bằng ngón chân cho đỡ mỏi tay.',
  'thấy cả làng kéo ra ngửi. Quá nửa đường rồi!',
  'treo giỏ này cao nhất, cho lũ Nargle khỏi với tới.',
];
async function giaoHoi(lai) {
  const r = R.giaoGio(S);
  if (!r) return;
  snd.win();
  const p = folk.by.luna;
  if (p?.on) p.wave = 4;
  const { co, giong, ...bag } = r.qua,
    L = [
      ...Object.entries(bag).map(([k, n]) => `${n} ${R.GOODS[k]}`),
      ...Object.entries(co ?? {}).map(([k, n]) => `${n} ${R.tenNho(k)}`),
      ...(giong ? [`1 phấn ${L5.GIONG[giong][2].toLowerCase()}`] : []),
    ].join(', ');
  chung.drawn = '';
  save();
  if (!r.mon) {
    if (lai && sheet.open) {
      const y = sheet.scrollTop;
      lai();
      sheet.scrollTop = y;
      nhayDong(`.hoi li:nth-child(${S.hoi.buoc})`);
    }
    snd.phep();
    bao(`${LOI_GIO[(S.hoi.buoc - 1) % LOI_GIO.length]} Phần của cậu: ${L}.`, 6, { ai: 'luna', mung: true });
    return;
  }
  hint(`${r.vi}: nhận ${L}.`, 4);
  sheet.close();
  await goi.taiBo(boCua(r.mon));
  S.co[r.mon] -= 1;
  const o = R.datGan(S, r.mon, [3, 10]);
  if (!o) {
    S.co[r.mon] += 1;
    hint(`${R.ITEMS[r.mon].vi} nằm trong khay Xây.`, 5);
    save();
    return;
  }
  save();
  const [x, z] = R.center(R.ITEMS[r.mon], o);
  quay(x, 1.0, z, chung.calm ? view.d : 13);
  await goi.doi(chung.calm ? 0.1 : 0.9);
  bay();
  snd.phep();
  snd.big();
  for (let i = 0; i < 3; i++)
    bits.burst(x + (i - 1) * 0.7, 1.2 + i * 0.3, z, 50, ['#ffd35a', '#ff8a5a', '#8fe0c0', '#fff1d6', '#c58be6'], {
      up: 4,
      out: 2.6,
      size: 0.05,
      life: 1.6,
      g: 4,
    });
  hint(`${R.ITEMS[r.mon].vi} đã dựng trong trại! ${r.ket ?? ''}`, r.ket ? 7 : 5);
  await goi.doi(3.2);
  thaMay();
}
/** Việc tay k đang có ai chờ không: đơn, giỏ hội hôm nay, hay chặng cưới. */
export const canTay = (k) => {
  if (S.order.viec?.[0] === k) return true;
  const h = R.hoiNay(S),
    c = B4.viecCuoi(S);
  return (
    (!!h?.viec && h.con > 0 && h.viec[0] === k && h.lam < h.viec[1]) ||
    (c?.k === k && !c.du) ||
    (hogTay()?.[1] === k && !H5.viec5(S).du) ||
    (k === 'lun' && goi.muaLe.canLun)
  );
};
/** Việc tay của chương năm làm ở trại (xếp thư thì chỉ làm ở bưu cục). */
const hogTay = () => {
  const v = H5.viec5(S);
  return v && v.k !== 'xep' ? [`g${S.hog.b}`, v.k, v.co, v.n, 'làng Hogsmeade'] : null;
};
/** Đóng bảng rồi dẫn thẳng tới chỗ làm việc tay k. */
function chiLun() {
  if (!lun.running) {
    lun.nhanh = true;
    lun.come();
    goi.poof(lun.x, groundY(lun.x, lun.z), lun.z, 2);
  }
  chung.lunSang = 12;
  lunChi = true;
  const [x, y] = toScreen(lun.x, 0.9, lun.z),
    [a, b, mx, my] = choMui(1.9, 110);
  if (
    a !== mx ||
    b !== my /* mũi tên không đứng được ngay trên đầu nó, hoặc nó chạy vài bước là ra ngoài */ ||
    !goi.trongKhung(lun.x, 0.45, lun.z) ||
    khoi.some((r) => x > r.left - 14 && x < r.right + 14 && y > r.top - 14 && y < r.bottom + 14)
  )
    goi.nhinToi(lun.x, lun.z);
  hint('Kìa, thần lùn thò lên rồi! Chạm vào nó thật nhanh.', 5);
}
/** Còn mấy giây thần lùn chạy tới đâu lấp lánh tới đó, cho dễ thấy. */
chung.lunSang = 0;
/**
 * Mũi tên chỉ trên đầu thần lùn: hiện từ lúc người chơi nhờ chỉ chỗ (lunChi) tới khi nó bị ném hay lặn, và với mọi con
 * thò lên trong lúc truyện đang nhờ ném lùn. Nó chạy ra ngoài khung thì mũi tên nép ở mép, quay về phía nó.
 */
let lunChi = false;
const MUI_LUN = document.createElement('div');
MUI_LUN.id = 'muiLun';
MUI_LUN.hidden = true;
MUI_LUN.innerHTML = '<i></i>';
$('#hud').append(MUI_LUN);
/**
 * Điểm trên đầu lùn, rồi chính điểm đó sau khi kẹp vào vùng vẽ được mũi tên. le: lề hai bên; con lùn mới thò lên chưa
 * cao hẳn nên chiLun đưa sẵn chiều cao.
 */
const choMui = (cao = lun.cao, le = 30) => {
  const [a, b] = toScreen(lun.x, groundY(lun.x, lun.z) + cao + 0.25, lun.z);
  return [a, b, clamp(a, le, innerWidth - le), clamp(b, le > 30 ? 200 : 150, innerHeight - (le > 30 ? 230 : 170))];
};
/* Khung các nút ở hai cột bên màn hình: mũi tên không đè lên chữ của nút. Đo lại nhiều nhất hai lần mỗi giây. */
let nutBen = [],
  nutLuc = -1e9;
export function veMuiLun() {
  if (!lun.running) lunChi = false;
  const co =
    lun.running &&
    (lunChi || (S.order.viec?.[0] === 'lun' && !R.ready(S))) &&
    !chung.khach &&
    !chung.dang &&
    !goi.xay.on &&
    !goi.mayAnh.on &&
    !goi.dua.on &&
    !sheet.open &&
    oTrai();
  if (MUI_LUN.hidden === co) MUI_LUN.hidden = !co;
  if (!co) return;
  if (performance.now() - nutLuc >= 500) {
    nutLuc = performance.now();
    nutBen = [...document.querySelectorAll('#hud nav button:not([hidden])')]
      .map((e) => e.getBoundingClientRect())
      .filter((r) => r.width);
  }
  let [a, b, x, y] = choMui(),
    ngoai,
    goc;
  const m = MUI_LUN.firstChild,
    l = m.offsetLeft,
    t = m.offsetTop,
    G = [
      [l, t - 12],
      [l + m.offsetWidth, t - 12],
      [l, t + m.offsetHeight],
      [l + m.offsetWidth, t + m.offsetHeight],
    ]; // 12: biên độ nhún trong @keyframes muiLun
  for (let n = 0; ; n++) {
    ngoai = Math.hypot(a - x, b - y) > 24;
    goc = ngoai ? Math.atan2(b - y, a - x) - Math.PI / 2 : 0;
    const c = Math.cos(goc),
      s = Math.sin(goc),
      X = G.map(([u, w]) => u * c - w * s),
      Y = G.map(([u, w]) => u * s + w * c),
      x0 = Math.min(...X),
      x1 = Math.max(...X),
      y0 = Math.min(...Y),
      y1 = Math.max(...Y);
    const r =
      n < 4 &&
      nutBen.find((r) => x + x0 < r.right + 5.9 && x + x1 > r.left - 5.9 && y + y0 < r.bottom && y + y1 > r.top);
    if (!r) break;
    x = r.left + r.right > innerWidth ? r.left - 6 - x1 : r.right + 6 - x0;
  }
  MUI_LUN.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
  MUI_LUN.style.rotate = `${(goc * 57.3).toFixed(0)}deg`;
}
export function lamTay(k) {
  sheet.close();
  snd.start();
  if (k === 'lun') chiLun();
  else if (k === 'mua') goi.moPhep();
  else if (k === 'bay') goi.xay.open();
  else if (k === 'khuay') openOven('vac');
  else if (k === 'chup') goi.mayAnh.mo();
  else if (k === 'nau' || k === 'nhuom') void goi.hogBang.moBep(k === 'nhuom' ? 'lennhuom' : 'mon');
  else if (k === 'dong') void goi.hogBang.moXuong();
  else if (k === 'rong') void goi.hogBang.moRong();
  else
    hint(
      {
        gat: 'Luống nào chín cũng tính. Lúa mì là nhanh nhất.',
        tuyet: R.conTuyet(S)
          ? 'Kéo tay qua lại trên từng đống tuyết cho tan.'
          : 'Sân sạch bong rồi. Sáng mai có tuyết mới, mình quét tiếp.',
      }[k] ?? '',
      5,
    );
}
/** Đang làm việc tay cho ai thì báo đã được mấy lần, đủ thì nhắc quay lại nhận. */
let tayCu = {};
chung.tayT = 0;
export function soiTay() {
  if (chung.khach) return;
  const h = R.hoiNay(S),
    c = B4.viecCuoi(S),
    nay = { trai: S };
  if (h?.viec) nay.hoi = [`h${S.hoi.tuan}.${h.buoc}`, h.viec[0], h.lam, h.viec[1], h.vi];
  if (c) nay.cuoi = [`c${S.cuoi.b}`, c.k, c.co, c.n, 'đám cưới'];
  nay.hog = hogTay();
  for (const id of ['hoi', 'cuoi', 'hog']) {
    const a = tayCu.trai === S ? tayCu[id] : null,
      b = nay[id];
    if (!a || !b || a[0] !== b[0] || b[2] <= a[2]) continue;
    chung.drawn = '';
    chung.capVe = null;
    if (b[2] < b[3]) {
      if (!$('#hint').classList.contains('on')) hint(`${VIEC[b[1]]} cho ${b[4]}: ${b[2]}/${b[3]}.`, 2.4);
      continue;
    }
    setTimeout(
      () =>
        veTrai(() => {
          snd.win();
          hint(
            id === 'hoi'
              ? `Đủ rồi! Báo cho Luna để nhận quà ${b[4]}.`
              : id === 'hog'
                ? 'Xong việc tay cho làng Hogsmeade rồi. Ghé lại xem còn thiếu gì nhé.'
                : 'Xong phần việc tay cho đám cưới rồi. Mở Sổ trại xem còn thiếu gì nhé.',
            5,
          );
        }),
      1200,
    );
  }
  tayCu = nay;
}
export function openHoi() {
  snd.start();
  goi.hangDoi.bo('hoi');
  open(theHoi(), (b) => noiHoi(b, openHoi));
}
export function openSeasons() {
  const col = ['#e07f9b', '#5c9a3c', '#d9762a', '#5b86ad'],
    cur = R.vuCua(S),
    sau = (cur + 1) % 4,
    o = (i) => (i === cur ? 'đang ở' : mang ? (i === sau ? 'kế tiếp' : '') : 'xem thử');
  open(
    `<h2>Mùa ${R.SEASONS[cur].vi}, còn ${R.conMua(S)} ngày</h2>${chung.hoiTet?.h && !chung.khach ? `<button class="row dt du" id="xemTet">${pic('x-neu')}<span><b>Tết Hang Sóc</b><small>${chung.hoiTet.h.ten}, đã xong ${chung.hoiTet.h.b} trên 14 việc</small></span><em>Xem</em></button>` : ''}<p>${R.ghiChuMua(S)} </p>${theHoi()}<p>Kế tiếp là mùa ${R.SEASONS[sau].vi}. ${R.ghiChuMua(S, sau)}</p><div class="seasons">${R.SEASONS.map((x, i) => `<${mang ? 'span' : `button data-i="${i}"`} class="${i === cur ? 'cur' : ''}" style="--s:${col[i]}">${x.vi}<small>${o(i)}</small></${mang ? 'span' : 'button'}>`).join('')}</div>${mang ? (S.that ? '<p>Mỗi ngày trong trại là một ngày thật. Cứ thứ Bảy là đổi mùa, ngay sau ngày trao Cúp Nhà.</p>' : '') : '<button class="plain" id="again">Chơi lại từ đầu</button>'}`,
    (b) => {
      noiHoi(b, openSeasons);
      {
        const e = b.querySelector('#xemTet');
        if (e) e.onclick = () => chung.hoiTet.mo();
      }
      if (mang) return; // nhảy mùa và chơi lại chỉ có ở bản thử
      b.querySelectorAll('[data-i]').forEach((x) => {
        x.onclick = () => {
          sheet.close();
          if (+x.dataset.i !== cur) {
            R.jumpToSeason(S, +x.dataset.i);
            hint(`${R.SEASONS[+x.dataset.i].vi}: ${R.SEASONS[+x.dataset.i].note}`, 5);
            save();
          }
        };
      });
      b.querySelector('#again').onclick = () =>
        open(
          `<h2>Bỏ trại này, chơi lại từ đầu?</h2><p>Trại đang ở ngày ${S.day}, có ${S.xu.toLocaleString('vi-VN')} Sickle. Xoá rồi thì không lấy lại được.</p><button class="go wide" id="giu">Giữ trại này</button><button class="plain" id="xoaHan">Xoá và chơi lại</button>`,
          (q) => {
            q.querySelector('#giu').onclick = () => sheet.close();
            q.querySelector('#xoaHan').onclick = choiLai;
          },
        );
      const choiLai = () => {
        sheet.close();
        datS(R.newGame(Date.now() % 1e6));
        field.plots.forEach((p) => {
          p.cut = null;
        });
        bay();
        lun.k = 'an';
        lun.t = 24;
        goi.applyStage(false);
        chung.guide = 0;
        goi.dien('mo');
      };
    },
  );
}
/* cho các phần nạp trước gọi tới */
Object.assign(goi, { chiLun });
