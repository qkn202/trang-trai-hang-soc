// Soạn con số riêng của từng màn (giây, số khối, sức địch, số hiệu bàn) sao cho tay thường thắng ngay ván đầu đúng theo đường dich() trong maytro.mjs.
// node soanman.mjs            chỉ xem          node soanman.mjs --write [trò,...]   ghi vào tro/muc.js
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { readFileSync, writeFileSync } from 'node:fs';
import * as T from './maytro.mjs';
const { dich, Kit, MUC } = T, rng = (m, i) => Kit.mulberry32(m * 7717 + i * 131 + 9), tile = (n, f) => { let w = 0; for (let i = 0; i < n; i++) w += f(i); return w / n; };
/** Giá trị mà đúng phần q số ván xong trong đó. Ván hỏng tính là vô cùng. */
const phan = (a, q) => { a.sort((x, y) => x - y); return a[Math.min(a.length - 1, Math.max(0, Math.ceil(a.length * q) - 1))]; };
/** Dò số x trong [a, b] mà tỉ lệ thắng f(x) giảm dần, tới khi bằng q. */
const do_ = (a, b, q, f, n = 6) => { for (let i = 0; i < n; i++) { const c = (a + b) / 2; if (f(c) > q) a = c; else b = c; } return (a + b) / 2; };
/** Người mới còn đang học luật: mấy màn đầu cho dư giờ. */
const du = (m) => (m >= 10 ? 1 : 1 + (10 - m) * 0.13), nam = (x) => Math.ceil(x / 5) * 5, tran = (m, a, b) => a + (b - a) * Math.min(1, m / 30);
export const SOAN = {
  /* chọn bàn mà tay thường thắng đúng mức, còn tay biết tính trước thì hơn hẳn: thắng nhờ nghĩ chứ không nhờ may */
  'go-an': () => { const f = T.goAn(); return (m) => { const q = dich(m), tl = (h, n) => tile(n, (i) => f(m, h, 0.12, rng(m, i), 0.35).thang), gioi = (h, n) => tile(n, (i) => f(m, h, 0.02, rng(m, i + 500), 0.8).thang); let ds = []; for (let h = 1; h <= 90; h++) ds.push([h, Math.abs(tl(h, 24) - q)]); ds = ds.sort((a, b) => a[1] - b[1]).slice(0, 14).map(([h]) => [h, Math.abs(tl(h, 120) - q) + 0.5 * Math.max(0, Math.min(0.95, q + 0.3) - gioi(h, 40))]).sort((a, b) => a[1] - b[1]); return ds[0][0]; }; },
  'chiem-thanh': () => { const f = T.chiemThanh(); return (m) => (m < 3 ? 1 : +do_(0.7, tran(m, 1.05, 2), dich(m), (x) => tile(36, (i) => f(m, 0, 2.2, rng(m, i), { suc: x }).thang), 7).toFixed(2)); },
  'kham-ngoc': () => { const f = T.khamNgoc(); return (m) => { MUC['kham-ngoc'] = []; if (m < 6) return 0; const x = phan(Array.from({ length: 70 }, (_, i) => { const k = f(m, 0, 0.8, rng(m, i), 1, 6, 170); return k.thang ? k.di : 999; }), dich(m)); return Math.min(160, x); }; },
  'sinh-vat': () => { const f = T.sinhVat(); return (m) => { /* lượt huýt vừa đủ để chín phần mười số ván không kẹt, phần khó còn lại là giờ */ MUC['sinh-vat'] = Array(150).fill(1e5); const ds = Array.from({ length: 80 }, (_, i) => f(m, 0, 0.32, rng(m, i), 20)), h = Math.max(m <= 10 ? 2 : 1, phan(ds.map((k) => k.dung), 0.9)); const co = ds.filter((k) => k.thang && k.dung <= h); return [nam(phan(ds.map((k) => (co.includes(k) ? k.can : 1e5)), Math.min(dich(m), co.length / ds.length)) * du(m)), h]; }; },
  'soi-tranh': async () => { const f = await T.soiTranh(); return async (m) => { MUC['soi-tranh'] = []; const b = await f.bay(m); return nam(phan(Array.from({ length: 400 }, (_, i) => f.giay(b, 42, rng(m, i))), Math.min(0.97, dich(m))) * du(m)); }; },
  'kinh-mau': () => { const f = T.kinhMau(); return (m) => { if (m < 5) return 0; const ds = Array.from({ length: 500 }, (_, i) => f.van(m, 1, rng(m, i))), x = phan(ds.map((k) => (k.hong ? 9e4 : k.t)), dich(m)); /* màn mà quá nửa số ván hỏng vì gắn nhầm: lấy giờ của những ván còn lành, không thì đồng hồ thành 25 tiếng */ return nam((x < 9e4 ? x : phan(ds.filter((k) => !k.hong).map((k) => k.t), dich(m))) * du(m)); }; },
  'vuon-thu': async () => { const { dau, THUONG } = await import('./dauvuon.mjs'), { vuonGioi } = await import('./caotay.mjs'), gioi = (m, i, x) => { (globalThis.MUC['vuon-thu'] ??= [])[m - 1] = x; return vuonGioi(m, i).thang; }, van = (m, i, x) => dau(m, i % 6 ? i : 0, 1, x, THUONG, i % 2 === 0).thang; /* nửa số ván có dùng bùa, nửa quên bùa: ai cũng chơi được, biết dùng thì dễ thở hơn */ return (m) => {
    if (m < 4) return 1; const cao = tran(m, 1.2, 2.1), q = dich(m), x = do_(0.45, cao, q, (x) => tile(18, (i) => van(m, i, x)), 6), mau = [];
    /* 18 ván mỗi mức còn lệch nhiều: đánh thêm 400 ván ở tám mức quanh đó, khớp một đường cong thắng thua rồi lấy đúng chỗ cắt */
    for (const k of [0.68, 0.78, 0.87, 0.95, 1.03, 1.12, 1.24, 1.4]) { const y = x * k; for (let i = 0; i < 50; i++) mau.push([Math.log(k), van(m, 301 + i + Math.round(k * 100) * 50, y) ? 1 : 0]); }
    let a = 0, b = -4; for (let l = 0; l < 25; l++) { let ga = 0, gb = -0.02 * (b + 4), haa = 1e-6, hab = 0, hbb = 0.02; for (const [z, w] of mau) { const p = 1 / (1 + Math.exp(-(a + b * z))), v = p * (1 - p); ga += w - p; gb += (w - p) * z; haa += v; hab += v * z; hbb += v * z * z; } const d = haa * hbb - hab * hab; a += Math.max(-2, Math.min(2, (hbb * ga - hab * gb) / d)); b += Math.max(-3, Math.min(3, (haa * gb - hab * ga) / d)); }
    let y = b < -0.5 ? x * Math.exp(Math.max(-0.45, Math.min(0.4, (Math.log(q / (1 - q)) - a) / b))) : x; y = Math.min(cao, y);
    /* tay giỏi mà cũng chỉ thắng dưới 45% thì màn đó quá gắt */
    for (let k = 0; k < 4 && tile(24, (i) => gioi(m, 901 + i, y)) < 0.45; k++) y *= 0.93; return +y.toFixed(2);
  }; },
  /* số lượt được thêm so với lời giải ngắn nhất, để tay thường vừa đủ thắng theo đường đã định */
  'xep-ke': () => { const f = T.xepKe(); return (m) => { const chuan = f.ban(m).chuan, x = phan(Array.from({ length: 240 }, (_, i) => { const k = f(m, 0, 'thuong', rng(m, i), 400); return k.thang ? k.di : 999; }), dich(m)); return Math.max(2, Math.min(60, Math.ceil((x - chuan) * du(m)))); }; },
  /* số giây của màn. Máy khóa con cá y như người, chỉ đều tay hơn, nên cộng thêm một phần tám; không màn nào dưới 45 giây */
  'ban-ca': () => { const f = T.banCa(); return (m) => Math.max(45, nam(phan(Array.from({ length: 160 }, (_, i) => f(m, 'thuong', rng(m, i), 500).t), Math.min(0.97, dich(m))) * 1.125 * du(m))); },
};
const CAN = { 'xep-ke': 2, 'ban-ca': 3, 'vuon-thu': 40, 'chiem-thanh': 6, 'kham-ngoc': 12, 'go-an': 6, 'sinh-vat': 12, 'soi-tranh': 1, 'kinh-mau': 1 };
if (!isMainThread) { const may = {}; parentPort.on('message', async ([tro, m]) => { may[tro] ??= await SOAN[tro](); parentPort.postMessage([tro, m, await may[tro](m)]); }); }
else if (process.argv[1]?.endsWith('soanman.mjs')) {
  const ghi = process.argv.includes('--write'), chi = process.argv.slice(2).find((a) => !a.startsWith('--'))?.split(',') ?? Object.keys(SOAN), tep = new URL('../tro/muc.js', import.meta.url), ra = { ...MUC }, viec = chi.flatMap((t) => Array.from({ length: 150 }, (_, i) => [t, i + 1])).sort((a, b) => CAN[b[0]] - CAN[a[0]] || b[1] - a[1]); for (const t of chi) ra[t] = Array(150);
  await Promise.all(Array.from({ length: 9 }, () => new Promise((ok, hong) => { const w = new Worker(new URL(import.meta.url)), sau = () => { const v = viec.shift(); if (v) w.postMessage(v); else { w.terminate(); ok(); } }; w.on('message', ([t, m, x]) => { ra[t][m - 1] = x; sau(); }); w.on('error', hong); sau(); })));
  if (Array.isArray(ra['sinh-vat']?.[0])) { ra['sinh-vat-huyt'] = ra['sinh-vat'].map((v) => v[1]); ra['sinh-vat'] = ra['sinh-vat'].map((v) => v[0]); chi.push('sinh-vat-huyt'); }
  for (const t of chi) console.log(t.padEnd(12), [1, 3, 5, 8, 10, 15, 20, 30, 40, 50, 65, 80, 100, 120, 140, 149, 150].map((m) => `${m}:${ra[t][m - 1]}`).join('  '));
  if (ghi) { const thu = ['go-an', 'chiem-thanh', 'kham-ngoc', 'sinh-vat', 'sinh-vat-huyt', 'soi-tranh', 'kinh-mau', 'vuon-thu', 'xep-ke', 'ban-ca'].filter((t) => ra[t]); writeFileSync(tep, `// Tự sinh bởi thu/soanman.mjs: con số riêng của từng màn, 150 số mỗi trò, soạn bằng máy chơi thử. Không sửa tay.\n// go-an: số hiệu bàn. chiem-thanh, vuon-thu: sức quân địch. kham-ngoc: số khối được đặt (0 là không giới hạn). sinh-vat, soi-tranh, kinh-mau, ban-ca: số giây (0 là không tính giờ). sinh-vat-huyt: số lượt huýt sáo. xep-ke: số lượt nhấc được thêm so với lời giải ngắn nhất.\n(typeof window === 'undefined' ? globalThis : window).MUC = {\n${thu.map((t) => `  '${t}': [${ra[t].join(',')}],`).join('\n')}\n};\n`); console.log('đã ghi tro/muc.js'); }
  void readFileSync;
}
