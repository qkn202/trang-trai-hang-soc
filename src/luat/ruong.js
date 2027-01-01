// Gieo, tưới, vun, bón, gặt, sản lượng
import { dung } from '../luattro.js';
import { CROPS, coMon, hopMua } from './danhmuc.js';
import { giupCay, giupLuong } from './nhip.js';
import { trongKinh } from './mon.js';
import { daMo } from './modan.js';
import { seasonOf } from './lich.js';
import { near } from './datmon.js';
import { dem } from './phep.js';
import { canCay } from './can.js';

export const has = (s, need) => Object.entries(need).every(([k, n]) => s.bag[k] >= n);
export const take = (s, need) => {
  for (const [k, n] of Object.entries(need)) s.bag[k] -= n;
};

/**
 * Tốc độ lớn của một giống trong mùa này. Mùa đông cây nào cũng còn lớn, chỉ chậm đi; hai giống ưa lạnh thì khỏe hơn.
 */
export const CHAM_DONG = 0.7;
export function seasonFactor(season, crop) {
  if (season.id === 'dong') return crop === 'nhay' || crop === 'sam' ? 1.2 : CHAM_DONG;
  return hopMua(season, crop) ? 1.35 : 0.85;
}

/** Tốc độ lớn của luống p theo mùa, có tính nhà kính bậc 3 ở gần. */
export const tocMua = (s, p, crop = p.crop) => {
  const v = seasonFactor(seasonOf(s), crop);
  return trongKinh(s, p, 3) ? Math.max(1.35, v) : v;
};
/** Trời đang tối: từ chập tối tới gần sáng. */
const nuaDem = (s) => s.t > 0.74 || s.t < 0.04;
/** Sản lượng nếu gặt luống này, kèm lý do để người chơi hiểu. */
export function yieldOf(s, p) {
  let n = 3;
  const why = [];
  if (p.soil >= 3) {
    n += 1;
    why.push('đất màu mỡ +1');
  }
  if (p.soil === 1) {
    n -= 1;
    why.push('đất nghèo −1');
  }
  if (p.soil <= 0) {
    n -= 2;
    why.push('đất bạc màu −2');
  }
  if (hopMua(seasonOf(s), p.crop)) {
    n += 1;
    why.push('đúng mùa +1');
  } else if (trongKinh(s, p, 2)) {
    n += 1;
    why.push('trong nhà kính +1');
  }
  if (CROPS[p.crop].dem && nuaDem(s)) {
    n += 1;
    why.push('nhổ lúc nó ngủ +1');
  }
  if (p.last === p.crop) {
    n -= 1;
    why.push('trồng lặp −1');
  }
  if (p.crop === 'lua' && near(s, p, 'bunhin')) {
    n += 1;
    why.push('có bù nhìn +1');
  }
  if (!['lua', 'nhay', 'sam'].includes(p.crop) && near(s, p, 'tong')) {
    n += 1;
    why.push('có ong +1');
  }
  if (p.hurt) {
    n -= 1;
    why.push('dính sương giá −1');
  }
  return { n: Math.max(1, n), why };
}

/** Gieo crop vào luống p có bị tính trồng lặp không. */
export const lapGiong = (p, crop) => p.last === crop;
/** Đất luống p nghèo tới mức gieo crop bây giờ sẽ mất nông sản. Đậu trả màu cho đất nên không tính. */
export const datYeu = (p, crop) => p.soil <= 1 && !(CROPS[crop]?.soil > 0);

export function sow(s, i, crop) {
  const p = s.plots[i];
  if (p.crop || !coMon(s, crop)) return false;
  const giup = giupCay(s, crop);
  Object.assign(p, { crop, g: 0.001, hurt: false, nuoc: 0, bua: 0, hai: 0, vun: 0 });
  if (giup) p.giup = 1;
  else delete p.giup;
  return true;
}

/**
 * Vun gốc: việc tay lúc cây đang lớn, có từ chương hai. Mỗi lần cây lớn thêm một đoạn; một lần lúc còn non, một lần từ giữa vụ.
 * Đất khô thì chưa vun được.
 */
const VUN = 0.1;
export const canVun = (s, i) => {
  const p = s.plots[i];
  return daMo(s, 'vun', s.dem?.vun) && !!p?.crop && p.g < 1 && p.wet > 0 && (p.vun ?? 0) < (p.g >= 0.5 ? 2 : 1);
};
export function vunGoc(s, i) {
  if (!canVun(s, i)) return false;
  const p = s.plots[i],
    len = Math.min(VUN, 1 - p.g);
  p.vun = (p.vun ?? 0) + 1;
  p.g = p.g + len >= 1 - 1e-9 ? 1 : p.g + len;
  p.nuoc = (p.nuoc ?? 0) + len;
  dem(s, 'vun');
  return true;
}

export function water(s, i) {
  const p = s.plots[i];
  if (p.wet > 0.35) return false;
  p.wet = 1;
  return true;
}

/**
 * Nhổ cây đang lớn vì trồng nhầm: luống trống lại ngay, không được gì, đất và dấu giống cũ giữ nguyên. Cây chín rồi thì
 * gặt chứ không nhổ. Trả về giống vừa nhổ.
 */
export function nhoBo(s, i) {
  const p = s.plots[i];
  if (!p?.crop || p.g >= 1) return null;
  const k = p.crop;
  Object.assign(p, { crop: null, g: 0, hurt: false, nuoc: 0, bua: 0, hai: 0, vun: 0 });
  delete p.giup;
  delete p.giong;
  giupLuong(s);
  return k;
}

/** kheo: 0 tới 1, đường quét sạch và liền tay tới đâu. Chỉ làm nông sản nặng cân hơn, không thêm số lượng. */
export function harvest(s, i, kheo = 0) {
  const p = s.plots[i];
  if (!p.crop || p.g < 1) return null;
  const { n: goc, why } = yieldOf(s, p),
    n = goc + (dung(s, 'vu') ? 1 : 0);
  if (n > goc) why.unshift('Fred giữ vườn +1');
  const crop = p.crop,
    can = canCay(s, p, kheo);
  s.bag[crop] += n;
  delete p.giup;
  s.stats.harvests += 1;
  dem(s, crop);
  s.stats.best = Math.max(s.stats.best, n);
  const con = (CROPS[crop].luot ?? 1) - 1 - (p.hai ?? 0); // dâu tây hái xong mọc lại từ lá, chỉ lượt cuối mới tốn đất
  if (con > 0)
    Object.assign(p, {
      g: 0.35,
      hai: (p.hai ?? 0) + 1,
      hurt: false,
      nuoc: 0.35 * Math.min(1, p.nuoc ?? 0),
      bua: 0,
      vun: 0,
    });
  else
    Object.assign(p, {
      crop: null,
      g: 0,
      hai: 0,
      last: crop,
      hurt: false,
      soil: Math.max(0, Math.min(3, p.soil + CROPS[crop].soil)),
    });
  return { crop, n, why, can, con };
}
