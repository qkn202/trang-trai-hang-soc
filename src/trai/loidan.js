// Hướng dẫn người mới, mẹo nhỏ lúc rảnh tay
import * as R from '../rules.js';
import { clamp, smooth } from '../kit.js';
import { chuKyHom, homNay, soXong } from '../homnay.js';
import * as L5 from '../laigiong.js';
import * as TL from '../thula.js';
import * as A from '../albumanh.js';
import { meoMoi, nhacRoi } from '../caidat.js';
import { chung, goi } from './chung.js';
import { $, S } from './trangthai.js';
import { canvas, field, vatNho, mam } from './canh.js';
import { view, toScreen, ground } from './mayquay.js';
import { khoi, hint } from './giaodien.js';
import { an, sheet } from './bongbong.js';
import { noiAi } from './diencanh.js';
import { dua } from './goimua.js';
import { xay } from './xay.js';
import { act } from './ruong.js';
import { mayAnh } from './chupanh.js';
import { touch } from './ngontay.js';

/* ---------- lời dẫn cho người mới ---------- */
let loaiCham = '';
addEventListener(
  'pointerdown',
  (e) => {
    if (e.pointerType) loaiCham = e.pointerType;
    document.documentElement.classList.remove('phim');
  },
  { passive: true, capture: true },
);
addEventListener(
  'keydown',
  (e) => {
    if (!e.metaKey && !e.ctrlKey && !e.altKey) document.documentElement.classList.add('phim');
  },
  { passive: true, capture: true },
);
const theoTay = (tay, chuot) =>
  (loaiCham ? loaiCham !== 'mouse' : matchMedia('(pointer:coarse)').matches) ? tay : chuot;
chung.guide = (S.stats?.harvests ?? 0) >= 3 ? 9 : S.story === 1 && !S.plots.some((p) => p.crop && p.g >= 1) ? 1 : 0;
chung.guideT = 0;
let lanDay = 0;
let dayCu = -1;
let yen = 0;
let hienDay = false;
let traiCham = null;
let cauDay = '';
const hatKhac = () => {
  if (chung.guide !== 2 || S.story > 1 || !S.plots.some((p) => !p.crop)) return null;
  const ds = Object.keys(R.CROPS).filter(
    (c) => c !== chung.seed && R.coMon(S, c) && S.plots.some((p) => !p.crop && p.last !== c && R.tocMua(S, p, c) > 0),
  );
  return ds.find((c) => R.hopMua(R.seasonOf(S), c)) ?? ds[0] ?? null;
};
const GUIDE = [
  () =>
    theoTay(
      'Lúa chín rồi! Quét ngón tay qua luống vàng để gặt.',
      'Lúa chín rồi! Giữ chuột rồi quét qua luống vàng để gặt.',
    ),
  () => 'Luống có giọt nước đang khát. Quét qua để tưới.',
  () => {
    const c = luongDay() < 0 ? hatKhac() : null;
    return c
      ? `Chọn hạt ${R.CROPS[c].vi.toLowerCase()} bên dưới để không bị trồng lặp giống cũ.`
      : 'Chọn hạt bên dưới rồi quét qua đất trống để gieo.';
  },
];
const luongTrong = (i) => {
  const f = field.plots[i];
  if (!f) return false;
  const [x, y] = toScreen(f.x, 0.3, f.z);
  return (
    x > 36 &&
    x < innerWidth - 36 &&
    y > (innerHeight < 520 ? 64 : 114) &&
    y < innerHeight - (innerHeight < 520 ? 74 : 140)
  );
};
/** Luống cần làm ở bước hướng dẫn này: 0 lúa chín, 1 luống khát, 2 đất trống không bị trồng lặp. */
const luongDay = () =>
  chung.guide === 0
    ? (S.stats?.harvests ?? 0) >= 3
      ? -1
      : S.plots.findIndex(
          (p, i) =>
            p.crop && p.g >= 1 && ((S.story === 0 && traiCham !== S && !(S.stats?.harvests > 0)) || luongTrong(i)),
        )
    : S.story > 1
      ? -1
      : chung.guide === 1
        ? S.plots.findIndex((p) => p.crop && p.g < 1 && p.wet <= 0)
        : chung.seed !== 'phan'
          ? S.plots.findIndex((p) => !p.crop && p.last !== chung.seed && R.tocMua(S, p, chung.seed) > 0)
          : -1;
const TAY = document.createElement('div');
TAY.id = 'chiTay';
TAY.hidden = true;
TAY.innerHTML =
  '<svg viewBox="0 0 48 56" aria-hidden="true"><path d="M18 5c2.800 0 4.700 2 4.700 4.700v14.600l1.300-.3c1.600-.4 3.200.3 4 1.600 1.300-1 3.200-1 4.500.2.500.4.8 1 1 1.500 1.300-.6 2.900-.4 4 .7.8.8 1.200 1.900 1.200 3v7.300C38.700 46.600 33 53 25.200 53c-5.400 0-9-2.400-11.700-6.800L6.300 34.500c-1.300-2.200-.8-4.700 1-6 1.700-1.200 4-.9 5.500.6l.6.6V9.700C13.400 7 15.200 5 18 5Z" fill="#fff4da" stroke="#5a2f14" stroke-width="2.600" stroke-linejoin="round"/></svg>';
$('#hud').append(TAY);
const tatDay = () => {
  traiCham = S;
  hienDay = false;
  yen = 0;
  TAY.hidden = true;
  if (cauDay && $('#hint').textContent === cauDay) {
    $('#hint').classList.remove('on');
    chung.hintT = 0;
  }
};
for (const k of ['pointerdown', 'keydown', 'wheel'])
  addEventListener(
    k,
    () => {
      yen = 0;
      if (k !== 'pointerdown') hienDay = false;
    },
    { passive: true, capture: true },
  );
addEventListener(
  'pointermove',
  () => {
    if (!hienDay || touch.size) {
      yen = 0;
      if (touch.size) hienDay = false;
    }
  },
  { passive: true, capture: true },
);
canvas.addEventListener('pointerdown', (e) => {
  if (chung.dang || view.film || xay.on || mayAnh.on || chung.khach) return;
  const [x, z] = ground(e.clientX, e.clientY, 0.15);
  if (field.at(x, z) >= 0) tatDay();
});
/** Bàn tay mẫu quét ngang luống, để người mới thấy phải làm gì mà không cần đọc. */
function chiTay(i) {
  const co = i >= 0 && !act.kind;
  an(TAY, !co);
  if (TAY.classList.contains('tren')) TAY.classList.remove('tren');
  if (!co) return;
  const f = field.plots[i],
    t = chung.calm ? 0.5 : (chung.clock * 0.42) % 1,
    k = clamp((t - 0.08) / 0.78),
    q = k * 3,
    h = Math.floor(Math.min(q, 2.999)),
    u = smooth(0, 1, q - h);
  /* luống nằm sát mép dưới thì dồn đường quét lên nửa trên, để bàn tay không che lời nhắc và giỏ hàng */
  const de = (z) => {
    const [a, b] = toScreen(f.x, 0.45, f.z + z);
    return khoi.some((r) => a + 60 > r.left && a - 60 < r.right && b + 46 > r.top && b - 6 < r.bottom);
  };
  let hut = 0;
  while (hut < 1.4 && de(0.72 - hut)) hut += 0.2;
  const z = Math.max(-0.8, 0.72 - hut) - h * 0.72 * Math.max(0, 1 - hut / 1.5),
    x = (h % 2 ? -1 : 1) * (u * 2 - 1) * 0.86,
    [a, b] = toScreen(f.x + x, 0.45, f.z + z);
  TAY.style.transform = `translate(${a - 14}px,${b - 4}px) rotate(-14deg)`;
  TAY.style.opacity = khoi.some((r) => a + 30 > r.left && a - 14 < r.right && b + 46 > r.top && b - 6 < r.bottom)
    ? 0
    : chung.calm
      ? 1
      : Math.min(1, t * 12, (1 - t) * 9);
}
const CAU_GIAO = 'Đủ 6 bó rồi! Bấm Giao cho bác Molly.';
export function coach(dt) {
  if (act.kind) tatDay();
  if (chung.guide === 0 && (S.stats?.harvests ?? 0) >= 3) chung.guide = S.story <= 1 ? 1 : 9;
  if (chung.guide > 0 && chung.guide < 3 && S.story > 1) chung.guide = 9;
  if (
    chung.guide <= 2 &&
    cauDay !== CAU_GIAO &&
    $('#hint').classList.contains('on') &&
    $('#hint').textContent === cauDay
  ) {
    const m = GUIDE[chung.guide]();
    if (m !== cauDay) $('#hint').textContent = cauDay = m;
  }
  const nghi =
      chung.guide > 2 ||
      chung.khach ||
      view.film ||
      chung.dang ||
      mayAnh.on ||
      xay.on ||
      dua.on ||
      sheet.open ||
      !!chung.sleepTo,
    giao = !nghi && S.story === 0 && R.ready(S);
  if (nghi) {
    yen = 0;
    hienDay = false;
  }
  if (giao) {
    const r = $('#give').getBoundingClientRect(),
      k = chung.calm ? 0 : Math.abs(Math.sin(chung.clock * 3.4));
    TAY.hidden = false;
    TAY.classList.add('tren');
    TAY.style.opacity = 1;
    TAY.style.transform = `translate(${r.right - 8 + k * 10}px,${r.top + r.height / 2 - 28}px) rotate(-70deg)`;
    /* chỉ từ bên phải sang, để không che chữ trên nút và lời nhắc ở dưới */
    if ((chung.guideT -= dt) < 0 || (cauDay !== CAU_GIAO && cauDay && $('#hint').textContent === cauDay)) {
      cauDay = CAU_GIAO;
      hint(cauDay, 6);
      chung.guideT = 9;
    }
    return;
  }
  if (cauDay === CAU_GIAO) {
    if ($('#hint').textContent === cauDay) {
      $('#hint').classList.remove('on');
      chung.hintT = 0;
    }
    cauDay = '';
  }
  let i = nghi ? -1 : luongDay();
  if (chung.guide === 0 && !(S.story === 0 && traiCham !== S && !(S.stats?.harvests > 0))) {
    if (i < 0) {
      yen = 0;
      hienDay = false;
    } else if (!hienDay) {
      if ((yen += dt) <= 6) i = -1;
      else {
        hienDay = true;
        chung.guideT = 0;
      }
    }
  }
  const hk = !nghi && i < 0 && !act.kind ? hatKhac() : null;
  if (hk) {
    const r = $(`#tray [data-seed="${hk}"]`)?.getBoundingClientRect();
    if (r?.width) {
      const k = chung.calm ? 0 : Math.abs(Math.sin(chung.clock * 3.4));
      TAY.hidden = false;
      TAY.classList.add('tren');
      TAY.style.opacity = 1;
      TAY.style.transform = `translate(${clamp(r.left + r.width / 2 - 24, 6, innerWidth - 58)}px,${r.top - 52 - k * 10}px) rotate(180deg)`;
    }
    if ((chung.guideT -= dt) < 0) {
      cauDay = GUIDE[2]();
      hint(cauDay, 6);
      lanDay = dayCu === 2 ? lanDay + 1 : 1;
      dayCu = 2;
      chung.guideT = lanDay > 1 ? 26 : 9;
    }
    return;
  }
  chiTay(i);
  if (i < 0 || act.kind) {
    if (i < 0 && cauDay) {
      if ($('#hint').textContent === cauDay) {
        $('#hint').classList.remove('on');
        chung.hintT = 0;
      }
      cauDay = '';
    }
    return;
  }
  if ((chung.guideT -= dt) < 0) {
    cauDay = GUIDE[chung.guide]();
    hint(cauDay, 6);
    lanDay = dayCu === chung.guide ? lanDay + 1 : 1;
    dayCu = chung.guide;
    chung.guideT = lanDay > 1 ? 26 : 9;
  } /* nhắc hai lần rồi thưa ra, bàn tay chỉ thì vẫn ở đó */
}

/* Mẹo nhỏ lúc rảnh tay: mỗi mẹo nhắc đúng một lần, chỉ khi thứ đó đã mở và người chơi chưa tự tìm ra. */
const MEO = [
  [
    'tuyet',
    () => !chung.khach && R.conTuyet(S) > 0,
    () => 'Tuyết dồn thành đống trong sân. Kéo tay qua lại cho tan, sạch cả sân thì nặn được người tuyết.',
  ],
  [
    'vun',
    () => !chung.khach && S.plots.some((_, i) => R.canVun(S, i)),
    () => 'Thấy mầm xanh nổi lên thì quét một đường ngang ruộng. Tưới hay vun gốc đều xong trong một lần quét.',
  ],
  [
    'xepme',
    () => !!S.that && R.meLo(S, 'oven') === 1 && !!S.oven.kind,
    () => 'Lò giữ được mấy mẻ liền. Xếp đầy trước lúc nghỉ, quay lại lấy một lượt.',
  ],
  [
    'debay',
    () => !!chung.viecT && !!S.ban,
    () => 'Bác Arthur ra đề bày trại mỗi tuần. Mở sổ trại, thẻ Hôm nay là thấy đề tuần này.',
  ],
  [
    'homnay',
    () => !!homNay(S) && soXong(S) < homNay(S).L.length,
    () => `Nút Việc ở bên phải ghi ba việc đáng làm nhất ${chuKyHom(S)}. Đủ cả ba thì được chọn một món quà.`,
  ],
  [
    'nhin',
    () => S.stage >= 1,
    () =>
      theoTay(
        'Vặn hai ngón tay để xoay góc nhìn quanh trại.',
        'Giữ chuột phải kéo ngang, hoặc bấm Q và E, để xoay góc nhìn.',
      ),
  ],
  [
    'ao',
    () => S.stage >= 3 && !S.ao,
    () => 'Muốn Hang Sóc khác nhà bạn bè? Vào Xây để thay kiểu mái, sơn màu mới, hay dời cả căn nhà.',
  ],
  [
    'anh',
    () => A.anhDuoc(S) && S.co.mayanh,
    () => 'Bác Arthur để lại cái máy ảnh chân gỗ. Vào Xây rồi đặt nó ra sân nhé.',
  ],
  [
    'lai',
    () => L5.coLai(S) && !S.lai?.co?.length && !Object.keys(S.lai?.phan ?? {}).length,
    () => 'Trồng hai giống khác nhau sát bên nhau, tưới đều, có khi ra giống lạ đấy.',
  ],
  [
    'thu',
    () => !!chung.thuLa && TL.soThu(S) > 0,
    () => 'Con vật lạ mỗi ngày ăn một bữa. Ăn đủ bữa thì nó quen trại, và có chuyện mới.',
  ],
  ['meo', () => vatNho.meo.co, () => 'Crookshanks thích được vuốt. Chạm vào chú mèo thử xem.'],
];
let ranh = 0;
export function meoNho(dt) {
  if (
    chung.pho?.o ||
    chung.hintT > 0 ||
    (chung.guide < 3 && S.story <= 1) ||
    chung.khach ||
    chung.dang ||
    view.film ||
    sheet.open ||
    xay.on ||
    mayAnh.on ||
    dua.on ||
    act.kind ||
    noiAi
  ) {
    ranh = 0;
    return;
  }
  if (!nhacRoi('vun') && mam.d.some((o) => o.visible) && meoMoi('vun')) {
    ranh = 0;
    hint(MEO.find((m) => m[0] === 'vun')[2](), 6);
    return;
  }
  if ((ranh += dt) < 24) return;
  ranh = 0;
  const m = MEO.find(([id, dk]) => !nhacRoi(id) && dk());
  if (m && meoMoi(m[0])) hint(m[2](), 6);
  else chung.nhacV?.yen();
}
/* cho các phần nạp trước gọi tới */
Object.assign(goi, { luongTrong, luongDay, tatDay });
