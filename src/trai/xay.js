// Khay Xây, sơn nhà, cửa hàng Hẻm Xéo
import * as R from '../rules.js';
import { SPOT } from '../world.js';
import { boCua } from '../bo.js';
import { CuaHang } from '../cuahang.js';
import { Xay } from '../xaydung.js';
import { chung, goi } from './chung.js';
import { $, S, save } from './trangthai.js';
import { scene, icon, vuon, field, bits, snd, nhaCua, aoNha, bay } from './canh.js';
import { view, quay, luotVe, thaMay, toScreen, ray, ground } from './mayquay.js';
import { hint, num } from './giaodien.js';
import { sheet } from './bongbong.js';
import { open } from './bang.js';
import { moSua } from './suasang.js';

/* ---------- xây ---------- */
/** Câu nhắc lúc đang nhấc nhà: chỗ này nhà có che mất ruộng không. */
const nhacNho = (c) => {
  if (c.k !== 'hangsoc') return null;
  nhaCua.hop(c.x - 0.76, c.z + 0.255);
  const { luong, mon } = nhaCua.khuat(S);
  return luong
    ? `Nhà sẽ đứng chắn trước ${luong} luống. Chạm vào luống là nhìn xuyên qua được`
    : mon > 2
      ? `Nhà sẽ đứng chắn trước ${mon} món`
      : null;
};
/** Chỗ máy quay ngắm lúc đổi màu: x, độ cao, z, cự ly máy ngang, cự ly máy dọc, độ cao chùm sao mừng. */
const choSon = (cho) => {
  if (cho === 'nha') {
    const q = SPOT.nha,
      n = innerWidth > innerHeight;
    return [q.x, n ? 0.6 : 1.7, q.z, 38, 31, 3.4];
  }
  if (cho === 'kho') return [SPOT.kho.x, 0.2, SPOT.kho.z, 23, 23, 1.4];
  const [x, z] = R.center(
      R.ITEMS[cho],
      S.do.find((o) => o.k === cho),
    ),
    cao = cho === 'choitra' || cho === 'nhahagrid' ? 0.9 : 1.4;
  return [x, cao, z - 0.4, 27, 25, cao + 1.4];
};
export const xay = new Xay({
  tatNhac: () => {
    $('#hint').classList.remove('on');
    chung.hintT = 0;
  },
  ao: {
    mac: (thu) => aoNha.mac(S, thu),
    luu: () => {
      save();
      chung.drawn = '';
    },
    thoi: () => thaMay(),
    nhin: (cho) => {
      const [x, y, z, a, b] = choSon(cho),
        ngang = innerWidth > innerHeight;
      quay(x, y, z + (ngang ? 1.6 : 0.8), ngang ? a : b);
    },
    mung: (cho) => {
      const [x, , z, , , cao] = choSon(cho);
      snd.win();
      snd.coin();
      goi.buzz(14);
      if (!chung.calm)
        bits.burst(x, cao, z + 1.4, 70, ['#ffc23c', '#fff1d6', '#7fe0d6', '#e27c93'], {
          out: 3,
          up: 3.6,
          size: 0.05,
          life: 1.3,
          g: 5,
        });
    },
  },
  get S() {
    return S;
  },
  scene,
  vuon,
  field,
  snd,
  hint,
  ground: (...a) => ground(...a),
  pan: (dx, dy) => goi.pan(dx, dy, (2 * (view.d / view.zoom) * Math.tan(0.2094)) / innerHeight),
  icon: (k) => icon[`x-${k}`] ?? icon[k],
  cuaHang: (gian, mon) => {
    xay.close();
    cuaHang.mo(gian, mon);
  },
  man: (x, y, z) => toScreen(x, y, z),
  rung: (ms) => goi.buzz(ms),
  bui: (x, z) =>
    bits.burst(x, 0.2, z, 12, ['#8a6238', '#b98a55', '#7aa04a', '#fff1d6'], {
      up: 2,
      out: 1.6,
      size: 0.045,
      life: 0.6,
    }),
  toiCho: (x, z) => {
    const k = document.body.matches('.khayrong:not(.dangdat)') ? 0.24 : 0,
      [a, b] = ground(innerWidth / 2, innerHeight / 2),
      [c, d] = ground(innerWidth / 2, innerHeight * (0.5 + k));
    goi.nhinToi(x + c - a, z + d - b); /* khay lớn che nửa dưới thì đưa chỗ đó lên nửa trên */
  },
  mung: (x, z) => {
    if (!chung.calm)
      bits.burst(x, 0.5, z, 9, ['#ffc23c', '#fff1d6', '#7fe0d6', '#e27c93'], {
        out: 1.6,
        up: 3,
        size: 0.05,
        life: 1.2,
        g: 4,
      });
  },
  denGan: (x, z) => {
    const [a, b] = toScreen(x, 1, z),
      day = document.body.matches('.khayrong:not(.dangdat)') ? innerHeight * 0.47 : innerHeight - 160;
    if (a < 60 || a > innerWidth - 60 || b < Math.min(150, day - 60) || b > day) xay.g.toiCho(x, z);
  },
  lam: (giau) => bay(giau),
  co: (k) => goi.coHinh(k),
  trungNha: (px, py) => {
    ground(px, py);
    return nhaCua.trung(ray.ray) ?? vuon.trung(ray.ray);
  },
  khuatNha: () => {
    const { luong, mon } = nhaCua.khuat(S);
    return luong + mon > 0;
  },
  nhacNho,
  tai: (k) => goi.taiBo(boCua(k)),
  mid: () => ground(innerWidth / 2, innerHeight * 0.52, 0),
  xong: (k, x, z, d, gia = 0) => {
    if (k) chung.khaySau = performance.now() + 350;
    bay();
    save();
    if (k) {
      snd.thump();
      snd.go();
      goi.buzz(14);
      bits.burst(x, 0.2, z, 22, ['#8a6238', '#b98a55', '#7aa04a', '#fff1d6'], {
        up: 2.2,
        out: 2,
        size: 0.05,
        life: 0.7,
      });
    }
    if (gia < 0) {
      const [a, b] = toScreen(x, 0.6, z);
      num(a, b, `+${-gia}`, 'Sickle');
      snd.coin();
    }
    if (k && !d) veSauMua();
    if (['den', 'xay'].includes(S.order.viec?.[0]) && R.ready(S)) xay.close();
  },
});
/** Cửa hàng Hẻm Xéo: món nào mua được thì mở Xây và cầm sẵn món đó, bấm Đặt mới trừ tiền. */
export const cuaHang = new CuaHang({
  get S() {
    return S;
  },
  open,
  sheet,
  snd,
  hint,
  icon: (k) => icon[k],
  luu: () => {
    save();
    chung.drawn = '';
  },
  lay: (k) => {
    xay.open();
    if (choXay) choXay.hang = true;
    xay.lay(k);
  },
  son: (cho) => {
    const co = cho === 'nha' || cho === 'kho' || goi.coHinh(cho);
    if (co) xay.son(cho);
    else {
      goi.taiBo(boCua(cho));
      hint('Nhà đang tải về, chờ chút rồi bấm lại nhé.');
    }
  },
  tai: (k) => {
    if (!goi.coHinh(k)) goi.taiBo(boCua(k));
  },
  sua: () => moSua(),
  get soTrai() {
    return goi.soTrai;
  },
});
/* Vào Xây thì nhớ chỗ máy quay đang đứng, bấm Xong là về đúng chỗ đó. Nhà mua ở cửa hàng đặt xong cũng vậy, sau khi
   kịp ngắm một chút. */
let choXay = null;
{
  const mo = xay.open,
    dong = xay.close;
  xay.open = function () {
    if (!this.on) choXay = { x: view.pan.x, z: view.pan.z, zoom: view.zoom, hang: false };
    mo.call(this);
  };
  xay.close = function () {
    const c = this.on && choXay;
    dong.call(this);
    if (!c) return;
    choXay = null;
    if (!chung.dang && !chung.pho?.o) luotVe(c.x, c.z, c.zoom);
  };
}
const veSauMua = () => {
  const c = choXay;
  if (!c?.hang) return;
  c.hang = false;
  setTimeout(() => {
    if (choXay === c && !xay.cam && !chung.dang) luotVe(c.x, c.z, c.zoom);
  }, 1100);
};
$('#cuaHang').onclick = () => {
  snd.start();
  snd.pop();
  cuaHang.mo();
};
$('#xay').onclick = () => {
  snd.start();
  xay.open();
};
$('#xongXay').onclick = () => xay.xong();
/* cho các phần nạp trước gọi tới */
Object.assign(goi, { xay });
