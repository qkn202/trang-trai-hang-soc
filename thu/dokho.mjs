// Đo độ khó từng màn: máy chơi như người rồi in tỉ lệ thắng ngay ván đầu. node dokho.mjs [số ván] [trò,...] [màn,...]
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import * as T from './maytro.mjs';
const TRO = {
  'go-an': () => { const f = T.goAn(); return (m, i, r, gioi) => f(m, null, gioi ? 0.02 : 0.12, r, gioi ? 0.8 : 0.35); },
  'kham-ngoc': () => { const f = T.khamNgoc(); return (m, i, r, gioi) => f(m, 0, gioi ? 0.98 : 0.8, r, 1, gioi ? 1.5 : 6); },
  'chiem-thanh': async () => { const f = T.chiemThanh(), k = (await import('./caotay.mjs')).thanhKhon(f.E, T.Kit); return (m, i, r, gioi) => (gioi ? k(m, 0, 1.2, r) : f(m, 0, 2.2, r)); },
  'sinh-vat': () => { const f = T.sinhVat(); return (m, i, r, gioi) => f(m, 0, gioi ? 0.17 : 0.32, r); },
  'soi-tranh': async () => { const f = await T.soiTranh(), b = {}; return async (m, i, r, gioi) => { b[m] ??= await f.bay(m); const t = f.giay(b[m], gioi ? 27 : 42, r); return { thang: t <= b[m].gio, t }; }; },
  'kinh-mau': () => { const f = T.kinhMau(); return (m, i, r, gioi) => { const k = f.van(m, gioi ? 0.72 : 1, r), g = T.Kit.muc('kinh-mau', m, 0); return { thang: !k.hong && (!g || k.t <= g), t: k.t }; }; },
  'vuon-thu': async () => { const { dau, THUONG } = await import('./dauvuon.mjs'), { vuonGioi } = await import('./caotay.mjs'); return (m, i, r, gioi) => (gioi ? vuonGioi(m, i) : dau(m, i, 1, 0, THUONG, i % 2 === 0)); /* tay thường: nửa số ván có dùng bùa, nửa quên bùa */ },
  'do-min': () => { const f = T.doMin(); return (m, i, r, gioi) => f(m, gioi ? 'gioi' : 'thuong', r); },
  'ban-ca': () => { const f = T.banCa(); return (m, i, r, gioi) => f(m, gioi ? 'gioi' : 'thuong', r); },
  'xep-ke': () => { const f = T.xepKe(); return (m, i, r, gioi) => f(m, 0, gioi ? 'gioi' : 'thuong', r); },
};
if (!isMainThread) { const { tro, lan, ds } = workerData, f = await TRO[tro](), ra = []; for (const m of ds) { const o = { m }; for (const g of [0, 1]) { let w = 0, t = 0; const n = tro === 'vuon-thu' ? Math.max(6, lan >> 1) : lan; for (let i = 0; i < n; i++) { const x = await f(m, i, T.Kit.mulberry32(m * 977 + i * 31 + g), g); w += x.thang; t += x.t ?? x.di ?? 0; } o[g ? 'gioi' : 'thuong'] = w / n; o[g ? 'tg' : 'tt'] = t / n; } ra.push(o); } parentPort.postMessage(ra); }
else {
  const lan = Number(process.argv[2] ?? 30), chi = (process.argv[3] || Object.keys(TRO).join(',')).split(','), ds = process.argv[4]?.split(',').map(Number) ?? [1, 3, 5, 8, 10, 15, 20, 27, 30, 35, 40, 46, 50, 58, 65, 70, 77, 85, 90, 96, 100, 108, 115, 120, 127, 135, 140, 146, 149, 150], pt = (x) => `${Math.round(x * 100)}`.padStart(4);
  const kq = await Promise.all(chi.map(async (tro) => { const nhom = tro === 'do-min' || tro === 'ban-ca' ? 5 : tro === 'vuon-thu' ? 3 : tro === 'kham-ngoc' ? 2 : 1, p = await Promise.all(Array.from({ length: nhom }, (_, k) => new Promise((ok, hong) => { const w = new Worker(new URL(import.meta.url), { workerData: { tro, lan, ds: ds.filter((_, i) => i % nhom === k) } }); w.on('message', ok); w.on('error', hong); }))); return [tro, p.flat().sort((a, b) => a.m - b.m)]; }));
  console.log(`${'màn'.padEnd(14)}${ds.map((m) => String(m).padStart(4)).join('')}`); for (const [t, r] of kq) { console.log(`${t.padEnd(14)}${r.map((x) => pt(x.thuong)).join('')}   tay thường, % thắng ván đầu`); console.log(`${''.padEnd(14)}${r.map((x) => pt(x.gioi)).join('')}   tay giỏi`); console.log(`${''.padEnd(14)}${r.map((x) => String(Math.round(x.tt)).padStart(4)).join('')}   ${t === 'kham-ngoc' ? 'số khối đã đặt' : t === 'go-an' ? '' : 'giây mỗi ván'}`); }
  console.log(`${'muốn'.padEnd(14)}${ds.map((m) => pt(T.dich(m))).join('')}   đường độ khó định trước`);
}
