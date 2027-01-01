// node net.mjs : bộ chấm nét đũa phải nhận mọi cách vẽ hợp lý và từ chối hình khác.
import { cham } from '../src/phep.js';
const rung = (p, r) => p.map(([x, y], i) => [x + Math.sin(i * 1.7) * r, y + Math.cos(i * 2.3) * r]),
  tron = (d, n = 30, R = 80, vong = 1, ex = 1) =>
    Array.from({ length: n + 1 }, (_, i) => {
      const a = d + (i / n) * Math.PI * 2 * vong;
      return [Math.cos(a) * R * ex, Math.sin(a) * R];
    }),
  keo = (p, y, dx = 0) => {
    const [a, b] = p.at(-1);
    return p.concat(Array.from({ length: 12 }, (_, i) => [a + (dx * (i + 1)) / 12, b + ((y - b) * (i + 1)) / 12]));
  };
const P = Math.PI,
  dung = {
    'từ đáy': keo(tron(P / 2), 200),
    'từ đỉnh, kéo xuyên': keo(tron(-P / 2), 200),
    'từ đỉnh, ngược chiều': keo(
      tron(-P / 2).map(([x, y]) => [-x, y]),
      220,
    ),
    'từ phải': keo(tron(0), 190),
    'từ trái': keo(tron(P), 190),
    'chéo trên phải': keo(tron(-P / 4), 180),
    'run tay': rung(keo(tron(-P / 2), 210), 7),
    'vòng dẹt': keo(tron(-P / 2, 30, 80, 1, 1.35), 200),
    'vòng hở 85%': keo(tron(-P / 2, 30, 80, 0.86), 210),
    'kéo lệch': keo(tron(P / 2), 210, 40),
    'đuôi ngắn': keo(tron(P / 2), 125),
  };
const sai = {
  'gạch ngang': Array.from({ length: 20 }, (_, i) => [i * 14, i]),
  'gạch dọc': Array.from({ length: 20 }, (_, i) => [i, i * 14]),
  'chỉ vòng tròn': tron(-P / 2),
  'chữ V': [...Array(12)]
    .map((_, i) => [i * 10, i * 16])
    .concat([...Array(12)].map((_, i) => [120 + i * 10, 192 - i * 16])),
  ziczac: [...Array(40)].map((_, i) => [i * 6, (Math.floor(i / 8) % 2 ? 8 - (i % 8) : i % 8) * 14]),
  'chữ L': [...Array(12)].map((_, i) => [0, i * 14]).concat([...Array(12)].map((_, i) => [i * 12, 160])),
  'nửa vòng': tron(-P / 2, 30, 80, 0.5),
  'chữ S': [...Array(40)].map((_, i) => [Math.sin(i / 6.3) * 60, i * 6]),
};
let hong = 0;
for (const [n, p] of Object.entries(dung)) {
  const d = cham(p);
  if (d < 0.62) hong++;
  console.log(d < 0.62 ? 'HỎNG' : 'nhận ', d.toFixed(2), n);
}
for (const [n, p] of Object.entries(sai)) {
  const d = cham(p);
  if (d >= 0.62) hong++;
  console.log(d >= 0.62 ? 'HỎNG' : 'chối ', d.toFixed(2), n);
}
console.log(hong ? `${hong} hỏng` : 'đạt cả');
