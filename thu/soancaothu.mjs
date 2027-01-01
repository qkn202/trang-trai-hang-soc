// Soạn bảng 300 bàn Cao Thủ cho Gỡ Ấn: dò màn gốc 101..150, số hiệu 1..160; chỉ nhận bàn giải được, không ốc đè nhau,
// tay giỏi hơn tay thường >= 25 điểm; xếp từ dễ tới khó (tay giỏi từ ~80% xuống ~35%).
// node thu/soancaothu.mjs [--write]   (nhiều nhất 4 luồng)
import { Worker, isMainThread, parentPort } from 'node:worker_threads';
import { writeFileSync } from 'node:fs';
import * as T from './maytro.mjs';

const R_OC = 0.082;
const SO_CHON = 300;
const MAN_TU = 101,
  MAN_DEN = 150,
  HAT_DEN = 160;

/** Kiểm tra không cặp ốc nào đè nhau (q >= 1 như ocroi.mjs). */
function khongDe(v) {
  let a = 1e9,
    c = -1e9,
    b = 1e9,
    d = -1e9;
  for (const p of v.plates) {
    const hw = p.w / 2,
      hh = p.h / 2,
      co = Math.abs(Math.cos(p.angle)),
      si = Math.abs(Math.sin(p.angle));
    const ex =
      p.shape === 'circle' ? Math.min(hw, hh) : p.shape === 'diamond' ? Math.max(hw * co, hh * si) : hw * co + hh * si;
    const ey =
      p.shape === 'circle' ? Math.min(hw, hh) : p.shape === 'diamond' ? Math.max(hw * si, hh * co) : hw * si + hh * co;
    a = Math.min(a, p.cx - ex);
    c = Math.max(c, p.cx + ex);
    b = Math.min(b, p.cy - ey);
    d = Math.max(d, p.cy + ey);
  }
  const k = Math.max(1, Math.min(1.5, 0.92 / (c - a), 0.9 / (d - b)));
  const S = v.screws;
  for (let i = 0; i < S.length; i++) {
    for (let j = 0; j < i; j++) {
      if ((Math.hypot(S[i].x - S[j].x, S[i].y - S[j].y) * k) / R_OC < 1) return false;
    }
  }
  return true;
}

if (!isMainThread) {
  const f = T.goAn(),
    { G } = f;
  const choi1 = (m, h, soVan, gocSeed, gioi) => {
    let w = 0;
    const nham = gioi ? 0.02 : 0.12,
      khon = gioi ? 0.8 : 0.35,
      lech = gioi ? 70001 : 0;
    for (let i = 0; i < soVan; i++) {
      if (f(m, h, nham, T.Kit.mulberry32(m * 9973 + h * 137 + i * 31 + gocSeed + lech), khon, 0, 0).thang) w++;
    }
    return w / soVan;
  };
  parentPort.on('message', (msg) => {
    if (msg.buoc === 1) {
      const m = msg.m,
        ra = [];
      let sach = 0,
        qua1 = 0;
      for (let h = 1; h <= HAT_DEN; h++) {
        const v = G.generateStage(m, h);
        if (!khongDe(v)) continue;
        sach++;
        const khoa = `${m}.${h}`;
        f.kho.set(khoa, v);
        const g1 = choi1(m, h, 8, 1, true);
        if (g1 < 0.18 || g1 > 0.92) {
          f.kho.delete(khoa);
          continue;
        }
        const t1 = choi1(m, h, 8, 1, false);
        if (g1 - t1 < 0.12) {
          f.kho.delete(khoa);
          continue;
        }
        qua1++;
        const g2 = choi1(m, h, 24, 303, true);
        if (g2 < 0.24 || g2 > 0.88) {
          f.kho.delete(khoa);
          continue;
        }
        const t2 = choi1(m, h, 24, 303, false);
        f.kho.delete(khoa);
        if (g2 - t2 >= 0.2 && G.verifyStageSolvable(v.plates, v.screws, v.boxQueue)) {
          ra.push({ m, h, t: t2, g: g2 });
        }
      }
      parentPort.postMessage({ m, sach, qua1, ra });
    } else {
      const ra = [];
      for (const { m, h } of msg.ds) {
        const khoa = `${m}.${h}`;
        const v = G.generateStage(m, h);
        f.kho.set(khoa, v);
        const g = choi1(m, h, 64, 999, true);
        const t = choi1(m, h, 64, 999, false);
        f.kho.delete(khoa);
        if (
          g >= 0.28 &&
          g <= 0.86 &&
          g - t >= 0.25 &&
          khongDe(v) &&
          G.verifyStageSolvable(v.plates, v.screws, v.boxQueue)
        ) {
          ra.push({ m, h, t, g });
        }
      }
      parentPort.postMessage(ra);
    }
  });
  await new Promise(() => {});
}

const ghi = process.argv.includes('--write');
const luong = Math.min(4, Math.max(1, Number(process.env.LUONG ?? 4)));
const t0 = Date.now();
const workers = Array.from({ length: luong }, () => new Worker(new URL(import.meta.url)));

/* Bước 1+2 gộp: mỗi màn 101..150 sinh đúng 1 lần, kiểm ốc không đè, lọc 8 ván -> 24 ván -> verifyStageSolvable */
const hangMan = Array.from({ length: MAN_DEN - MAN_TU + 1 }, (_, i) => MAN_TU + i);
let xongMan = 0,
  tongSach = 0,
  tongQua1 = 0;
const qua2 = [];
await Promise.all(
  workers.map(
    (w) =>
      new Promise((ok, err) => {
        const sau = () => {
          const m = hangMan.shift();
          if (m !== undefined) w.postMessage({ buoc: 1, m });
          else ok();
        };
        w.on('message', (o) => {
          xongMan++;
          tongSach += o.sach;
          tongQua1 += o.qua1;
          qua2.push(...o.ra);
          if (xongMan % 10 === 0 || xongMan === MAN_DEN - MAN_TU + 1) {
            console.log(
              `Quét ${xongMan}/${MAN_DEN - MAN_TU + 1} màn (${((Date.now() - t0) / 1000).toFixed(1)}s): sạch ${tongSach}, qua lọc 8v=${tongQua1}, qua lọc 24v=${qua2.length}`,
            );
          }
          sau();
        });
        w.on('error', err);
        sau();
      }),
  ),
);

/* Nếu vòng 2 dư nhiều, lấy tối đa 520 ứng viên phủ đều từ 82% xuống 30% để đo kỹ 64 ván ở vòng 3 */
let vao3 = qua2;
if (qua2.length > 520) {
  const tmp = qua2.slice();
  vao3 = [];
  for (let i = 0; i < 520; i++) {
    const dichG = 0.82 - 0.52 * (i / 519);
    let hay = 0,
      diem = 1e9;
    for (let j = 0; j < tmp.length; j++) {
      const d = Math.abs(tmp[j].g - dichG) - (tmp[j].g - tmp[j].t) * 0.04;
      if (d < diem) {
        diem = d;
        hay = j;
      }
    }
    vao3.push(tmp.splice(hay, 1)[0]);
  }
}

const chia = Array.from({ length: luong }, () => []);
vao3.forEach((x, i) => chia[i % luong].push(x));
const dat = (
  await Promise.all(
    workers.map(
      (w, i) =>
        new Promise((ok, err) => {
          if (!chia[i].length) return ok([]);
          w.removeAllListeners('message');
          w.removeAllListeners('error');
          w.once('message', ok);
          w.once('error', err);
          w.postMessage({ buoc: 3, ds: chia[i] });
        }),
    ),
  )
).flat();
for (const w of workers) await w.terminate();
console.log(
  `Vòng 3 (${((Date.now() - t0) / 1000).toFixed(1)}s): ${dat.length}/${vao3.length} bàn đạt chuẩn (giỏi - thường >= 25%, giỏi 28%..86%)`,
);

if (dat.length < SO_CHON) {
  console.error(`Thiếu bàn: chỉ có ${dat.length}/${SO_CHON}`);
  process.exit(1);
}

/* Chọn 300 cặp phủ đều từ giỏi 80% xuống 35%, xếp từ dễ tới khó */
const con = dat.slice().sort((a, b) => b.g - a.g || b.g - b.t - (a.g - a.t) || a.m - b.m || a.h - b.h);
const chon = [];
for (let i = 0; i < SO_CHON; i++) {
  const dichG = 0.8 - 0.45 * Math.pow(i / (SO_CHON - 1), 0.78);
  const truocM = chon.length ? chon[chon.length - 1].m : -1;
  let hay = 0,
    diem = 1e9;
  for (let j = 0; j < con.length; j++) {
    const x = con[j];
    const d = Math.abs(x.g - dichG) + (x.m === truocM ? 0.012 : 0) - (x.g - x.t) * 0.02;
    if (d < diem) {
      diem = d;
      hay = j;
    }
  }
  chon.push(con.splice(hay, 1)[0]);
}
chon.sort((a, b) => b.g - a.g || b.g - b.t - (a.g - a.t) || a.m - b.m || a.h - b.h);

const xem = (tu, den) => {
  const L = chon.slice(tu, den);
  const tbG = Math.round((L.reduce((a, x) => a + x.g, 0) / L.length) * 100);
  const tbT = Math.round((L.reduce((a, x) => a + x.t, 0) / L.length) * 100);
  const minChenh = Math.round(Math.min(...L.map((x) => x.g - x.t)) * 100);
  return `${tu + 1}..${den}: giỏi ${tbG}%, thường ${tbT}%, chênh>=${minChenh}%`;
};
console.log([xem(0, 10), xem(24, 34), xem(49, 59), xem(149, 159), xem(290, 300)].join(' | '));
console.log(
  `Đầu bảng: giỏi ${Math.round(chon[0].g * 100)}% (thường ${Math.round(chon[0].t * 100)}%) -> Cuối bảng: giỏi ${Math.round(chon[299].g * 100)}% (thường ${Math.round(chon[299].t * 100)}%)`,
);

if (ghi) {
  const tep = new URL('../tro/go-an-ct.js', import.meta.url);
  const dong = [];
  for (let i = 0; i < chon.length; i += 10) {
    dong.push(
      '  ' +
        chon
          .slice(i, i + 10)
          .map((x) => `[${x.m},${x.h}]`)
          .join(',') +
        ',',
    );
  }
  writeFileSync(
    tep,
    `// Tự sinh bởi thu/soancaothu.mjs: 300 cặp [màn gốc, số hiệu] cho chặng Cao Thủ của Gỡ Ấn, xếp từ dễ tới khó theo tay giỏi.\n(typeof window === 'undefined' ? globalThis : window).GO_AN_CT = [\n${dong.join('\n')}\n];\n`,
  );
  console.log('Đã ghi tro/go-an-ct.js');
}
