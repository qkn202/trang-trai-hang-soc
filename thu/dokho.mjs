// Đo độ khó từng màn: máy chơi như người rồi in tỉ lệ thắng ngay ván đầu. node dokho.mjs [số ván] [trò,...] [màn,...]
// Màn viết được cả khoảng: 11-150. LECH=<số> đổi bộ ván thử. GHI=<tệp> ghi thêm số thô (JSON) và in các màn lệch: tay
// thường dưới sàn quá 8 điểm hoặc tay giỏi dưới đường quá 15 điểm.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { writeFileSync } from 'node:fs';
import * as T from './maytro.mjs';
const LECH = Number(process.env.LECH ?? 0);
const TRO = {
  'go-an': () => {
    const f = T.goAn();
    return (m, i, r, gioi, b) => f(m, b || null, gioi ? 0.02 : 0.12, r, gioi ? 0.8 : 0.35);
  },
  'kham-ngoc': () => {
    const f = T.khamNgoc();
    return (m, i, r, gioi, b) => f(m, b, gioi ? 0.98 : 0.8, r, 1, gioi ? 1.5 : 6);
  },
  'chiem-thanh': async () => {
    const f = T.chiemThanh(),
      k = (await import('./caotay.mjs')).thanhKhon(f.E, T.Kit);
    return (m, i, r, gioi, b) => (gioi ? k(m, b, 1.2, r) : f(m, b, 2.2, r));
  },
  'sinh-vat': () => {
    const f = T.sinhVat();
    return (m, i, r, gioi, b) => f(m, b, gioi ? 0.17 : 0.32, r, null, !!gioi);
  },
  'soi-tranh': async () => {
    const f = await T.soiTranh(),
      b_ = {};
    return async (m, i, r, gioi, b) => {
      const k = `${m}.${b}`;
      b_[k] ??= await f.bay(m, b);
      const t = f.giay(b_[k], gioi ? 27 : 42, r);
      return { thang: t <= b_[k].gio, t };
    };
  },
  'kinh-mau': () => {
    const f = T.kinhMau();
    return (m, i, r, gioi) => {
      const k = f.van(m, gioi ? 0.72 : 1, r),
        g = T.Kit.muc('kinh-mau', m, 0);
      return { thang: !k.hong && (!g || k.t <= g), t: k.t };
    };
  },
  'vuon-thu': async () => {
    const { dau, THUONG } = await import('./dauvuon.mjs'),
      { vuonGioi } = await import('./caotay.mjs');
    return (m, i, r, gioi, b) =>
      gioi
        ? vuonGioi(m, b || i + LECH * 1000)
        : dau(
            m,
            b || i + LECH * 1000,
            1,
            0,
            THUONG,
            i % 2 === 0,
          ); /* tay thường: nửa số ván có dùng bùa, nửa quên bùa */
  },
  'do-min': () => {
    const f = T.doMin();
    return (m, i, r, gioi) => f(m, gioi ? 'gioi' : 'thuong', r);
  },
  'ban-ca': () => {
    const f = T.banCa();
    return (m, i, r, gioi) => f(m, gioi ? 'gioi' : 'thuong', r);
  },
  'xep-ke': () => {
    const f = T.xepKe();
    return (m, i, r, gioi, b) => f(m, b, gioi ? 'gioi' : 'thuong', r);
  },
};
if (!isMainThread) {
  const may = {};
  parentPort.on('message', async ({ tro, lan, m, bien }) => {
    const f = (may[tro] ??= await TRO[tro]()),
      o = { tro, m };
    for (const g of [0, 1]) {
      let w = 0,
        t = 0;
      const n = tro === 'vuon-thu' && !bien ? Math.max(6, lan >> 1) : lan;
      for (let i = 0; i < n; i++) {
        const b = bien ? 1 + ((i * 97 + m * 13) % bien) : 0,
          x = await f(m, i, T.Kit.mulberry32(m * 977 + i * 31 + g + LECH * 1000003), g, b);
        w += x.thang;
        t += x.t ?? x.di ?? 0;
      }
      o[g ? 'gioi' : 'thuong'] = w / n;
      o[g ? 'tg' : 'tt'] = t / n;
    }
    parentPort.postMessage(o);
  });
} else {
  const lan = Number(process.argv[2] ?? 30),
    chi = (process.argv[3] || Object.keys(TRO).join(',')).split(','),
    ds = process.argv[4]?.split(',').flatMap((x) => {
      const [a, b = a] = x.split('-').map(Number);
      return Array.from({ length: b - a + 1 }, (_, i) => a + i);
    }) ?? [
      1, 3, 5, 8, 10, 15, 20, 27, 30, 35, 40, 46, 50, 58, 65, 70, 77, 85, 90, 96, 100, 108, 115, 120, 127, 135, 140,
      146, 149, 150,
    ],
    bien = Number(process.env.BIEN ?? 0),
    pt = (x) => `${Math.round(x * 100)}`.padStart(4);
  const viec = chi.flatMap((tro) => ds.map((m) => ({ tro, lan, m, bien }))),
    luong = Math.min(5, Math.max(1, Number(process.env.LUONG ?? 5)), viec.length),
    gom = Object.fromEntries(chi.map((t) => [t, []]));
  await Promise.all(
    Array.from(
      { length: luong },
      () =>
        new Promise((ok, hong) => {
          const w = new Worker(new URL(import.meta.url)),
            sau = () => {
              const v = viec.shift();
              if (v) w.postMessage(v);
              else {
                w.terminate();
                ok();
              }
            };
          w.on('message', (o) => {
            gom[o.tro].push(o);
            sau();
          });
          w.on('error', hong);
          sau();
        }),
    ),
  );
  const kq = chi.map((t) => [t, gom[t].sort((a, b) => a.m - b.m)]);
  console.log(`${'màn'.padEnd(14)}${ds.map((m) => String(m).padStart(4)).join('')}`);
  for (const [t, r] of kq) {
    console.log(`${t.padEnd(14)}${r.map((x) => pt(x.thuong)).join('')}   tay thường, % thắng ván đầu`);
    console.log(`${''.padEnd(14)}${r.map((x) => pt(x.gioi)).join('')}   tay giỏi`);
    console.log(
      `${''.padEnd(14)}${r.map((x) => String(Math.round(x.tt)).padStart(4)).join('')}   ${t === 'kham-ngoc' ? 'số khối đã đặt' : t === 'go-an' ? '' : 'giây mỗi ván'}`,
    );
  }
  console.log(`${'muốn'.padEnd(14)}${ds.map((m) => pt(T.dich(m))).join('')}   sàn tay thường định trước`);
  console.log(`${'muốn giỏi'.padEnd(14)}${ds.map((m) => pt(T.dichGioi(m))).join('')}   đường tay giỏi định trước`);
  if (process.env.GHI) {
    writeFileSync(process.env.GHI, JSON.stringify({ lan, bien, lech: LECH, kq: Object.fromEntries(kq) }));
    for (const [t, r] of kq) {
      const l = r.filter((x) => x.thuong < T.dich(x.m) - 0.08 || x.gioi < T.dichGioi(x.m) - 0.15);
      console.log(
        `lệch ${t}: ${l.length} trên ${r.length} màn. ${l.map((x) => `${x.m} (${pt(x.thuong).trim()}/${pt(T.dich(x.m)).trim()}, giỏi ${pt(x.gioi).trim()}/${pt(T.dichGioi(x.m)).trim()})`).join('  ')}`,
      );
    }
  }
}
