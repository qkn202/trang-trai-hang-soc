// node chamnhanh.mjs : Sinh Vật, nối một đôi rồi chạm ngay con khác trước khi đàn kịp dồn, qua đủ tám kiểu dồn đàn.
// Không được báo lỗi, con đang chọn phải còn trên bàn, và bàn vẫn nối tiếp được.
import { moTrinhDuyet, DIA, song } from './trinhduyet.mjs';
const b = await moTrinhDuyet(),
  DS = [4, 5, 6, 7, 8, 9, 10, 11, 12];
let hong = 0;
const kieu = new Set();
await song(DS, 3, async (man) => {
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true }),
    p = await c.newPage(),
    loi = [];
  p.on('pageerror', (e) => loi.push(String(e.message)));
  await p.goto(DIA.replace('index.html', `tro/sinh-vat.html?stage=${man}`));
  await p.waitForFunction('window.sinhVat?.s?.b?.length');
  const r = await p.evaluate(async (man) => {
    const V = window.sinhVat,
      nghi = (ms) => new Promise((o) => setTimeout(o, ms)),
      ra = { don: '', lac: 0, noi: 0, ket: 0 };
    if (V.kit.stage !== man) V.kit.start?.(man);
    await nghi(300);
    document.querySelector('.hs-card button, .hs-kit-card button')?.click();
    await nghi(200);
    ra.don = V.s.don;
    ra.man = V.kit.stage;
    for (let n = 0; n < 14 && V.s.con > 6 && !V.s.xong; n++) {
      const d = V.doi();
      if (!d) break;
      const con0 = V.s.con;
      V.s.chon = -1;
      V.bam(d[0]);
      V.bam(d[1]);
      if (V.s.con !== con0 - 2) {
        ra.ket++;
        break;
      }
      ra.noi++;
      const con = V.s.b.map((v, i) => [v, i]).filter(([v]) => v),
        [ai, o] = con[(n * 7 + 3) % con.length];
      V.bam(o);
      const chon = V.s.b[V.s.chon];
      await nghi(330);
      if (V.s.chon >= 0 && V.s.b[V.s.chon] !== chon) ra.lac++;
      void ai;
    }
    return ra;
  }, man);
  const xau = r.lac || r.ket || loi.length || r.noi < 8;
  hong += !!xau;
  kieu.add(r.don);
  console.log(
    `màn ${r.man} dồn ${r.don}: nối ${r.noi} đôi, lạc chọn ${r.lac}, kẹt ${r.ket}${loi.length ? `, ${loi.length} lỗi: ${loi[0].slice(0, 90)}` : ''} ${xau ? 'HỎNG' : 'được'}`,
  );
  await c.close();
});
console.log(`${kieu.size} kiểu dồn`);
await b.close();
console.log(hong ? `HỎNG ${hong}` : 'sạch');
process.exit(hong ? 1 : 0);
