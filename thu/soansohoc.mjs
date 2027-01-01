// Soạn 150 bàn Số Học: đào ô từ một bàn đủ số, luôn chỉ có một lời giải, luôn giải được bằng suy luận (không phải đoán
// mò), công sức tăng dần theo màn.
// node soansohoc.mjs [--write]
import { Worker, isMainThread, parentPort } from 'node:worker_threads';
import { readFileSync, writeFileSync } from 'node:fs';
import { Kit } from './maytro.mjs';
/* chấm bàn như người giải: mỗi mẹo tốn một công, trả về tổng công và mẹo khó nhất (6 là phải đoán) */
const UNITS = [];
for (let i = 0; i < 9; i++) {
  UNITS.push(Array.from({ length: 9 }, (_, k) => i * 9 + k));
  UNITS.push(Array.from({ length: 9 }, (_, k) => k * 9 + i));
  const top = Math.floor(i / 3) * 27 + (i % 3) * 3;
  UNITS.push(Array.from({ length: 9 }, (_, k) => top + Math.floor(k / 3) * 9 + (k % 3)));
}
const PEERS = Array.from({ length: 81 }, (_, c) =>
  [...new Set(UNITS.filter((u) => u.includes(c)).flat())].filter((x) => x !== c),
);
const bits = (m) => {
  let n = 0;
  for (; m; m &= m - 1) n++;
  return n;
};

export function rateSudoku(grid) {
  const cell = grid.flat();
  const cand = cell.map((v, c) => (v ? 0 : 0x3fe & ~PEERS[c].reduce((m, p) => m | (cell[p] ? 1 << cell[p] : 0), 0)));
  let effort = 0;
  let hardest = 1;
  const put = (c, bit) => {
    cell[c] = Math.log2(bit);
    cand[c] = 0;
    for (const p of PEERS[c]) cand[p] &= ~bit;
  };
  const strike = (list, mask) => {
    let hit = false;
    for (const c of list) {
      if (cand[c] & mask) {
        cand[c] &= ~mask;
        hit = true;
      }
    }
    return hit;
  };
  const steps = [
    // 1. Số chỉ còn một chỗ trong ô 3×3, hàng hoặc cột
    () => {
      for (const u of UNITS) {
        for (let d = 1; d <= 9; d++) {
          const at = u.filter((c) => cand[c] & (1 << d));
          if (at.length === 1) return (put(at[0], 1 << d), 1);
        }
      }
      return 0;
    },
    // 2. Ô chỉ còn một số
    () => {
      const c = cand.findIndex((m) => bits(m) === 1);
      return c >= 0 ? (put(c, cand[c]), 1.6) : 0;
    },
    // 3. Số nằm gọn trong một hàng của ô 3×3 (và ngược lại)
    () => {
      for (const u of UNITS) {
        for (let d = 1; d <= 9; d++) {
          const at = u.filter((c) => cand[c] & (1 << d));
          if (at.length < 2 || at.length > 3) continue;
          for (const v of UNITS) {
            if (
              v !== u &&
              at.every((c) => v.includes(c)) &&
              strike(
                v.filter((c) => !at.includes(c)),
                1 << d,
              )
            )
              return 4;
          }
        }
      }
      return 0;
    },
    // 4. Cặp và bộ ba
    () => {
      for (const size of [2, 3]) {
        for (const u of UNITS) {
          const open = u.filter((c) => cand[c]);
          if (open.length <= size) continue;
          const pickSets = (from, need, set) => {
            if (need === 0) {
              const mask = set.reduce((m, c) => m | cand[c], 0);
              return (
                bits(mask) === size &&
                strike(
                  open.filter((c) => !set.includes(c)),
                  mask,
                )
              );
            }
            for (let i = from; i < open.length; i++) if (pickSets(i + 1, need - 1, [...set, open[i]])) return true;
            return false;
          };
          if (pickSets(0, size, [])) return size === 2 ? 7 : 11;
        }
      }
      return 0;
    },
    // 5. Hai hàng, hai cột
    () => {
      for (let d = 1; d <= 9; d++) {
        for (const byRow of [true, false]) {
          const lines = Array.from({ length: 9 }, (_, i) =>
            Array.from({ length: 9 }, (_, k) => k).filter((k) => cand[byRow ? i * 9 + k : k * 9 + i] & (1 << d)),
          );
          for (let a = 0; a < 9; a++) {
            if (lines[a].length !== 2) continue;
            for (let b = a + 1; b < 9; b++) {
              if (lines[b].length !== 2 || lines[a][0] !== lines[b][0] || lines[a][1] !== lines[b][1]) continue;
              const rest = [];
              for (let i = 0; i < 9; i++)
                if (i !== a && i !== b) for (const k of lines[a]) rest.push(byRow ? i * 9 + k : k * 9 + i);
              if (strike(rest, 1 << d)) return 16;
            }
          }
        }
      }
      return 0;
    },
  ];
  while (cell.includes(0)) {
    const rank = steps.findIndex((step) => {
      const cost = step();
      effort += cost;
      return cost > 0;
    });
    if (rank < 0) return { effort: effort + 60 + cell.filter((v) => !v).length, hardest: 6 };
    hardest = Math.max(hardest, rank + 1);
  }
  return { effort, hardest };
}

const noi = (P, x) => {
  const i = P.findIndex(([a]) => a >= x);
  if (i <= 0) return P[Math.max(0, i)][1];
  const [x1, y1] = P[i - 1],
    [x2, y2] = P[i];
  return y1 + ((y2 - y1) * (x - x1)) / (x2 - x1);
};
/** Công cần bỏ ra, số ô cho sẵn, mẹo khó nhất của từng màn. */
export const CONG = [
    [1, 34],
    [3, 38],
    [6, 45],
    [10, 55],
    [20, 68],
    [30, 78],
    [50, 94],
    [80, 110],
    [120, 128],
    [150, 144],
  ],
  congMan = (m) => noi(CONG, m) * (m % 10 === 0 ? 1.08 : m % 10 === 1 && m > 1 ? 0.93 : 1);
const CHO = [
    [1, 46],
    [5, 40],
    [10, 35],
    [20, 31],
    [40, 28],
    [80, 26],
    [150, 24],
  ],
  meoMan = (m) => (m < 4 ? 1 : m < 9 ? 2 : m < 21 ? 3 : m < 51 ? 4 : 5);
const cung = (c) => [(c / 9) | 0, c % 9, (((c / 27) | 0) * 3 + (c % 9) / 3) | 0];
/** Đếm lời giải, dừng ở 2. */
function dem(b) {
  const H = new Uint16Array(9),
    K = new Uint16Array(9),
    O = new Uint16Array(9);
  for (let c = 0; c < 81; c++)
    if (b[c]) {
      const [h, k, o] = cung(c),
        v = 1 << b[c];
      H[h] |= v;
      K[k] |= v;
      O[o] |= v;
    }
  let n = 0;
  const di = () => {
    let hay = -1,
      it = 10,
      mh = 0;
    for (let c = 0; c < 81; c++) {
      if (b[c]) continue;
      const [h, k, o] = cung(c),
        m = 0x3fe & ~(H[h] | K[k] | O[o]),
        q = bits(m);
      if (q < it) {
        it = q;
        hay = c;
        mh = m;
        if (q < 2) break;
      }
    }
    if (hay < 0) {
      n++;
      return;
    }
    const [h, k, o] = cung(hay);
    for (let v = 2; v <= 512 && n < 2; v <<= 1)
      if (mh & v) {
        b[hay] = Math.log2(v);
        H[h] |= v;
        K[k] |= v;
        O[o] |= v;
        di();
        H[h] ^= v;
        K[k] ^= v;
        O[o] ^= v;
        b[hay] = 0;
      }
  };
  di();
  return n;
}
const tron = (a, r) => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
function dayBan(r) {
  const b = new Array(81).fill(0);
  const di = (c) => {
    if (c === 81) return true;
    const [h, k, o] = cung(c);
    for (const v of tron([1, 2, 3, 4, 5, 6, 7, 8, 9], r)) {
      let ok = true;
      for (let i = 0; i < c && ok; i++)
        if (b[i] === v) {
          const [a, d, e] = cung(i);
          if (a === h || d === k || e === o) ok = false;
        }
      if (ok) {
        b[c] = v;
        if (di(c + 1)) return true;
        b[c] = 0;
      }
    }
    return false;
  };
  di(0);
  return b;
}
function soan(m) {
  const muon = congMan(m),
    cho = Math.round(noi(CHO, m)),
    tran = meoMan(m);
  let hay = null;
  for (let t = 0; t < (m > 40 ? 1700 : 420) && !(hay && hay.lech < 1.2); t++) {
    const r = Kit.mulberry32(m * 100003 + t * 97 + 7),
      g = dayBan(r),
      b = g.slice();
    let con = 81;
    for (const c of tron([...Array(81).keys()], r)) {
      if (con <= cho + (t % 3) - 1) break;
      const v = b[c];
      b[c] = 0;
      if (dem(b.slice()) !== 1) b[c] = v;
      else con--;
    }
    const q = rateSudoku(Array.from({ length: 9 }, (_, i) => b.slice(i * 9, i * 9 + 9)));
    if (q.hardest > tran) continue;
    const lech = Math.abs(q.effort - muon) + Math.max(0, con - cho - 2) * 1.5;
    if (!hay || lech < hay.lech) hay = { lech, g, b, con, cong: Math.round(q.effort), meo: q.hardest };
  }
  return hay;
}
if (!isMainThread) parentPort.on('message', (m) => parentPort.postMessage([m, soan(m)]));
else if (process.argv[1]?.endsWith('soansohoc.mjs')) {
  const ra = [],
    viec = Array.from({ length: 150 }, (_, i) => 150 - i);
  await Promise.all(
    Array.from(
      { length: 9 },
      () =>
        new Promise((ok, hong) => {
          const w = new Worker(new URL(import.meta.url)),
            sau = () => {
              const m = viec.shift();
              if (m) w.postMessage(m);
              else {
                w.terminate();
                ok();
              }
            };
          w.on('message', ([m, x]) => {
            ra[m - 1] = x;
            sau();
          });
          w.on('error', hong);
          sau();
        }),
    ),
  );
  console.log(
    [1, 3, 5, 8, 10, 15, 20, 30, 40, 50, 65, 80, 100, 120, 140, 149, 150]
      .map(
        (m) =>
          `màn ${m}: cho ${ra[m - 1].con}, công ${ra[m - 1].cong} (muốn ${Math.round(congMan(m))}), mẹo ${ra[m - 1].meo}`,
      )
      .join('\n'),
  );
  console.log(
    'lệch nhiều nhất',
    Math.max(...ra.map((x, i) => Math.abs(x.cong - congMan(i + 1)))).toFixed(0),
    'phải đoán',
    ra.filter((x) => x.meo > 5).length,
  );
  if (process.argv.includes('--write')) {
    const t = new URL('../tro/so-hoc-ban.js', import.meta.url),
      w = {};
    new Function('window', readFileSync(t, 'utf8'))(w);
    const bac = (c) => [40, 56, 72, 90, 106, 125].filter((q) => c >= q).length,
      goi = (b) => {
        let n = 0n;
        for (const v of b) n = n * 2n + (v ? 1n : 0n);
        return n.toString(36);
      };
    writeFileSync(
      t,
      `// Tự sinh bởi thu/soansohoc.mjs: 150 bàn Số Học [lời giải, ô cho sẵn (81 bit, hệ 36), bậc, giây chuẩn].\nwindow.SoHocBan = ${JSON.stringify({ bac: w.SoHocBan.bac, ban: ra.map((x) => [x.g.join(''), goi(x.b), bac(x.cong), Math.round((x.cong * 5.2) / 30) * 30]) })};\n`,
    );
    console.log('đã ghi tro/so-hoc-ban.js');
  }
}
