// node ocroi.mjs : sinh đủ 150 bàn Gỡ Ấn, không hai con ốc nào đè nhau quá một phần tư, bàn nào cũng gỡ xong được.
import { goAn, Kit } from './maytro.mjs';
const { G } = goAn(),
  R = 0.082;
let lau = 0,
  bi = 0,
  xau = 0,
  cap = 0,
  tong = 0,
  nang = 0;
const ds = [];
for (let m = 1; m <= 150; m++) {
  const t0 = performance.now();
  const v = G.generateStage(m, Kit.muc('go-an', m, 1));
  lau = Math.max(lau, performance.now() - t0);
  if (!G.verifyStageSolvable(v.plates, v.screws, v.boxQueue)) bi++;
  let a = 1e9,
    c = -1e9,
    b = 1e9,
    d = -1e9;
  for (const p of v.plates) {
    const hw = p.w / 2,
      hh = p.h / 2,
      co = Math.abs(Math.cos(p.angle)),
      si = Math.abs(Math.sin(p.angle)),
      ex =
        p.shape === 'circle'
          ? Math.min(hw, hh)
          : p.shape === 'diamond'
            ? Math.max(hw * co, hh * si)
            : hw * co + hh * si,
      ey =
        p.shape === 'circle'
          ? Math.min(hw, hh)
          : p.shape === 'diamond'
            ? Math.max(hw * si, hh * co)
            : hw * si + hh * co;
    a = Math.min(a, p.cx - ex);
    c = Math.max(c, p.cx + ex);
    b = Math.min(b, p.cy - ey);
    d = Math.max(d, p.cy + ey);
  }
  const k = Math.max(1, Math.min(1.5, 0.92 / (c - a), 0.9 / (d - b)));
  let n = 0,
    min = 9;
  const S = v.screws;
  tong += S.length;
  for (let i = 0; i < S.length; i++)
    for (let j = 0; j < i; j++) {
      const q = (Math.hypot(S[i].x - S[j].x, S[i].y - S[j].y) * k) / R;
      min = Math.min(min, q);
      if (q < 1) {
        n++;
        if (q < 0.6) nang++;
      }
    }
  cap += n;
  if (n) {
    xau++;
    ds.push(`${m}:${n}(${min.toFixed(2)})`);
  }
}
const hong = tong && (ds.some((d) => Number(d.match(/\(([\d.]+)\)/)[1]) < 0.75) || cap > 60 || bi);
console.log(
  `${xau}/150 màn có ốc đè nhau, ${cap} cặp, ${nang} cặp đè quá 40%, ${tong} ốc, sinh ván lâu nhất ${lau.toFixed(1)} ms, ${bi} bàn người gỡ mẫu không xong\n${ds.join(' ')}`,
);
console.log(hong ? 'HỎNG' : 'sạch');
process.exit(hong ? 1 : 0);
