// node bo.mjs : bảng bộ mô hình (src/bo.js) khớp với tệp đã nướng, món nào cũng có hình nhỏ, trại mới không tải thừa.
import { existsSync, readdirSync, statSync } from 'node:fs';
import * as R from '../src/rules.js';
import { BO, BO_CANH, boCua, canBo } from '../src/bo.js';
import { KIEU } from '../src/ao.js';
import { GIONG } from '../src/laigiong.js';
let sai = 0;
const dung = (dk, ten) => {
    if (!dk) {
      sai++;
      console.log('SAI', ten);
    }
  },
  A = new URL('../assets/', import.meta.url),
  nhom = {};
for (const bo of readdirSync(A).filter((d) => existsSync(new URL(`${d}/luoi.js`, A))))
  nhom[bo] = Object.keys((await import(new URL(`${bo}/luoi.js`, A))).default.nhom);
const goc = [...nhom.nha, ...nhom.vuon];
dung(
  Object.keys(nhom)
    .filter((b) => !['nha', 'vuon'].includes(b))
    .every((b) => BO[b] || KIEU[b.replace(/^mai/, '')]),
  'bộ nào cũng có trong bảng',
);
for (const k in KIEU) dung(nhom[`mai${k}`]?.join() === 'than,mai', `kiểu mái ${k} có đủ hai khối lợp`); // mái do src/aonha.js tải lúc cần
const PHU = { sanbong: 'sanbong', nhakinh: 'nhakinh', coixay: 'coixay1', chuongcuu: 'leucuu' };
for (const [bo, L] of Object.entries(BO))
  for (const k of L) dung(nhom[bo]?.includes(PHU[k] ?? k), `${k} nằm trong bộ ${bo}`);
const TAY = ['luong', 'hoa', 'chuong', 'lo'],
  KHOI = { hangsoc: 'than', xebay: 'xe' };
const CHAU = Object.keys(R.ITEMS).filter((k) => k.startsWith('chau_')),
  MON = Object.keys(R.ITEMS).filter((k) => !CHAU.includes(k));
/* chậu giống lạ dựng bằng mã từ lưới cây ngoài ruộng, hình nhỏ vẽ từ hình nông sản: chỉ cần giống có thật và hình
   cây gốc có thật */
dung(CHAU.length === Object.keys(GIONG).length && !boCua(CHAU[0]), 'mỗi giống lạ một chậu, không đòi bộ nào');
for (const k of CHAU) {
  const g = GIONG[k.slice(5)];
  dung(
    g && R.CROPS[g[0]] && [`mon/${g[0]}.webp`, `${g[0]}.webp`].some((f) => existsSync(new URL(f, A))),
    `${k} có giống và hình cây gốc`,
  );
}
for (const k of MON)
  dung(
    boCua(k) || goc.includes(KHOI[k] ?? R.ITEMS[k].goc ?? k) || TAY.includes(R.ITEMS[k].goc ?? k),
    `${k} có mô hình`,
  );
for (const k of MON.filter((k) => !R.ITEMS[k].nha || ['vac', 'cupnha', 'que', 'chuongcuu'].includes(k))) {
  const f = new URL(`mon/x-${k}.webp`, A);
  dung(
    existsSync(f) && statSync(f).size > 400 && statSync(f).size < 20000,
    `hình nhỏ của ${k} (chạy node thu/hinhmon.mjs)`,
  );
}
for (const L of Object.values(BO_CANH)) for (const b of L) dung(BO[b], `cảnh cần bộ ${b}`);
/* trại mới chỉ có nhà và vườn; có món gì, trong sân hay trong khay, thì cần đúng bộ đó */
const s = R.newGame(3);
dung(!canBo(s).length, `trại mới cần ${canBo(s)}`);
s.co.coden = 1;
dung(canBo(s).join() === 'kyniem', 'món trong khay');
s.co.coden = 0;
s.do.push({ k: 'kebanh', i: 0, j: 0, r: 0 });
dung(canBo(s).join() === 'suasang', 'món trong sân');
s.story = R.STORY.length;
dung(canBo(s).includes('khudat'), 'mở đất thì cần bộ khu đất');
dung(!canBo(s).includes('trangtri'), 'chưa mua đồ trang trí thì chưa tải');
console.log(sai ? `${sai} chỗ sai` : `${Object.keys(BO).length} bộ, ${Object.keys(R.ITEMS).length} món đều khớp`);
process.exit(sai ? 1 : 0);
