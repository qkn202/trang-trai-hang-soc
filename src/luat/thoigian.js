// Trại chạy theo thời gian, sang ngày, giờ máy chủ
import { khuCua } from '../dat.js';
import { dung } from '../luattro.js';
import { DAY, coMon } from './danhmuc.js';
import { GIO, nhip, GIUP_THU, conCan, tocCay } from './nhip.js';
import { bac } from './suasang.js';
import { bacLon, trongKinh } from './mon.js';
import { CHUONG1 } from './modan.js';
import { vuCua, seasonOf, NGAY, VN, ngayThat, troiThat, sangToi, rollWeather } from './lich.js';
import { near } from './datmon.js';
import { LEN, TRUNG, CAY_CHIN } from './conlo.js';
import { sangNay } from './don.js';
import { nhanhLo } from './congio.js';

/** Đất của luống p khô đi bao nhiêu mỗi giây. */
export const khoCua = (s, p) => {
  const N = nhip(s),
    ha = seasonOf(s).id === 'ha';
  return (
    (near(s, p, 'gieng') || khuCua(p.i, p.j) === 'sau' ? 0.5 : 1) /
    (1 + 0.25 * bac(s, 'nuoc') + 0.15 * Math.max(0, bacLon(s, 'guong') - 1)) /
    (N.uong && p.crop ? N.uong * N.cay[p.crop] * (ha ? N.khoHa / N.kho : 1) : ha ? N.khoHa : N.kho)
  );
};
export const troiUot = (s) => s.weather === 'mua' || s.weather === 'tuyet';
export const KHAT = 0.5; // đất khô thì cây chỉ lớn bằng chừng này

/**
 * Cây, bò và lò đi tiếp sec giây trong cùng một ngày. Dùng công thức đóng, nên tính một lần cho cả buổi vắng mặt
 * cũng ra đúng như tính từng khung hình, và máy chủ tính lại được y hệt.
 */
function troi(s, sec) {
  const ev = [],
    N = nhip(s),
    uot = troiUot(s);
  s.plots.forEach((p, i) => {
    const kho = khoCua(s, p),
      am = uot ? sec : Math.min(sec, p.wet / kho);
    p.wet = uot ? 1 : Math.max(0, p.wet - sec * kho);
    if (!p.crop || p.g >= 1) return;
    const v = tocCay(s, p);
    p.nuoc = (p.nuoc ?? 0) + Math.min(1 - p.g, v * am); // phần cây lớn lên lúc đất còn ẩm
    p.g += v * (am + (sec - am) * KHAT);
    if (p.g >= 1 - 1e-9) {
      p.g = 1;
      ev.push({ k: 'ripe', i, crop: p.crop });
    }
  });
  if (s.cow.food > 0) {
    s.cow.food -= sec / N.bo;
    if (s.cow.food <= 1e-9) {
      s.cow.food = 0;
      s.cow.milk = 1;
      ev.push({ k: 'milk' });
    }
  }
  for (const o of ['oven', 'vac', 'que']) {
    const m = s[o];
    for (let con = sec; m?.kind; ) {
      /* mẻ này xong thì phần giờ còn lại chuyển cho mẻ xếp sau */
      const v = nhanhLo(s, m.kind) / N.lo[m.kind],
        p = m.p + con * v;
      if (p < 1 - 1e-9) {
        m.p = p;
        break;
      }
      const banh = m.kind,
        ke = m.cho?.shift();
      if (m.ready) (m.xong ??= []).push(banh);
      else m.ready = banh;
      ev.push({ k: 'bread', banh, o });
      con = Math.max(0, (p - 1) / v);
      m.kind = ke?.[0] ?? null;
      m.p = ke?.[1] ?? 0;
    }
  }
  if (coMon(s, 'tao')) {
    const T = (s.tao ??= { n: CAY_CHIN, p: 0 });
    if (T.n < CAY_CHIN) {
      T.p += sec / (conCan(s, 'tao') > 0 ? Math.min(N.tao, GIUP_THU) : N.tao);
      /* táo cho việc truyện cũng chín nhanh */
      const n = Math.min(CAY_CHIN - T.n, Math.floor(T.p + 1e-9));
      if (n) {
        T.n += n;
        T.p = T.n >= CAY_CHIN ? 0 : Math.max(0, T.p - n);
        ev.push({ k: 'tao' });
      }
    }
  }
  if (s.cuu?.an > 0) {
    s.cuu.an -= sec / N.cuu;
    if (s.cuu.an <= 1e-9) {
      s.cuu.an = 0;
      s.cuu.len = LEN;
      ev.push({ k: 'len' });
    }
  }
  if (s.ga.an > 0) {
    s.ga.an -= sec / N.ga;
    if (s.ga.an <= 1e-9) {
      s.ga.an = 0;
      s.ga.trung = TRUNG;
      ev.push({ k: 'trung' });
    }
  }
  return ev;
}

/**
 * Bác Arthur than nắng gắt và dạy bùa gọi mưa: chừng nào chưa trả xong việc này thì trời còn nắng, kẻo lời bác nói trái
 * với trời.
 */
export function nangChoBac(s) {
  if (s.order?.id !== 'mua') return;
  s.weather = 'nang';
  if (s.next === 'mua') s.next = 'nang';
}

/** Các giống đang đứng trên ruộng mà một đêm sương giá làm héo được. Rỗng thì khỏi nhắc gặt. */
export const deHong = (s) =>
  dung(s, 'den')
    ? []
    : [
        ...new Set(
          s.plots
            .filter(
              (p) =>
                p.crop && !['lua', 'nhay', 'sam'].includes(p.crop) && !p.hurt && !near(s, p, 'den') && !trongKinh(s, p),
            )
            .map((p) => p.crop),
        ),
      ];
/** Sang ngày mới: đổi trời, đổi mùa, sương giá. */
function sangNgay(s) {
  const truoc = vuCua(s);
  s.day += 1;
  s.bag.phan += bac(s, 'dat');
  if (s.that) s.that.ngay += 1;
  s.weather = s.next;
  s.next = s.that ? troiThat(s.that.ngay + 1) : rollWeather(s, s.day + 1);
  nangChoBac(s);
  const ev = [];
  if (bacLon(s, 'guong')) for (const p of s.plots) p.wet = 1; // guồng nước tưới sẵn mỗi sáng
  if (s.weather === 'suong' && dung(s, 'den')) ev.push({ k: 'canh' });
  else if (s.weather === 'suong') {
    let n = 0;
    for (const p of s.plots)
      if (p.crop && !['lua', 'nhay', 'sam'].includes(p.crop) && !p.hurt && !near(s, p, 'den') && !trongKinh(s, p)) {
        p.hurt = true;
        n += 1;
      }
    if (n) ev.push({ k: 'frost', hit: n });
  }
  sangNay(s);
  ev.push({ k: 'day', newSeason: vuCua(s) !== truoc });
  return ev;
}

/**
 * Nhịp nhanh, người chơi đang ở trong một trò: cây, con vật và lò đi tiếp dt giây, còn ngày và mùa đứng yên chờ, để
 * không ai mất cây vì sương giá mà không thấy.
 */
export const troiTiep = (s, dt) => troi(s, dt);
/**
 * Nhịp nhanh chỉ ngủ được từ lúc chập tối. Ngủ giữa trưa thì mỗi lần bấm nút là xong hết cây với bánh, chẳng còn gì để
 * chờ.
 */
export const NGU_TU = 0.6;
export const nguDuoc = (s) => !s.that && s.t >= NGU_TU;
/** Còn bao nhiêu giây nữa thì ngủ được. */
export const conNgu = (s) => Math.max(0, NGU_TU - s.t) * DAY;
/** Nhịp nhanh: chạy tiếp dt giây; trả về các việc vừa xảy ra để màn hình phản ứng. */
export function tick(s, dt) {
  const ev = troi(s, dt);
  s.t += dt / DAY;
  if (s.t >= 1) {
    s.t -= 1;
    ev.push(...sangNgay(s));
  }
  return ev;
}

/* ---- giờ máy chủ ---- */
/**
 * Đưa trại tới giờ máy chủ now. s.luc là giờ đã tính tới lần trước.
 * Nhịp thật: qua từng ngày một. Nhịp nhanh: cây, bò, lò đi tiếp, còn ngày và mùa đứng yên chờ người chơi.
 * Giờ lùi (máy chủ sửa lại giờ sai) thì chỉ đặt lại mốc, không tính gì.
 */
export function denGio(s, now) {
  const luc = s.luc ?? now,
    ev = [];
  s.luc = now;
  if (now <= luc) return ev;
  if (!s.that) return troi(s, Math.min(GIO, (now - luc) / 1000));
  if (now - luc > 120 * NGAY) {
    const ngay = ngayThat(now) - 1,
      bo = ngay - s.that.ngay;
    for (const p of s.plots) if (p.crop) p.g = 1;
    s.that.ngay = ngay;
    s.day += bo;
    s.next = troiThat(ngay + 1);
  }
  for (let t = Math.max(luc, now - 120 * NGAY); t < now; ) {
    const het = (s.that.ngay + 1) * NGAY - VN,
      toi = Math.min(now, Math.max(t, het));
    ev.push(...troi(s, (toi - t) / 1000));
    if (toi === het || het < t) ev.push(...sangNgay(s));
    t = toi;
  }
  return ev;
}
/** Hết chương một thì trại vào nhịp thật. */
export const xongChuong = (s) => s.story >= CHUONG1;
export function vaoNhipThat(s, now) {
  const ngay = ngayThat(now);
  s.that = { ngay, lech: (s.t - sangToi(now) + 1) % 1 };
  s.luc = now; // lech: sáng tối nối tiếp từ chỗ đang chơi
  s.weather = troiThat(ngay);
  s.next = troiThat(ngay + 1);
  s.phep.ngay = 0;
  s.sang = null;
  sangNay(s);
}
