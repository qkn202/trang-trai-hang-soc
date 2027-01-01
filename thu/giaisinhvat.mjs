// Chơi hết Sinh Vật ở nhiều màn bằng cách bấm đôi nối được, đếm lần huýt sáo còn lại.
import { DIA, RA, moTrinhDuyet, song } from './trinhduyet.mjs';
const b = await moTrinhDuyet();
await song((process.argv[2] ?? '1,9,30,80,150').split(','), 3, async (m) => {
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1.5 }),
    loi = [];
  p.on('pageerror', (e) => loi.push(String(e)));
  await p.goto(`${DIA.replace('index.html', '')}tro/sinh-vat.html?stage=${m}`);
  await p.waitForTimeout(700);
  const h0 = await p.evaluate('sinhVat.s.huyt');
  const di = (toi) =>
    p.evaluate(async (toi) => {
      let n = 0;
      while (!sinhVat.s.xong && n < toi) {
        const d = sinhVat.doi();
        if (d) {
          sinhVat.bam(d[0]);
          sinhVat.bam(d[1]);
          n += 1;
        }
        await new Promise((r) => setTimeout(r, 250));
      }
      return n;
    }, toi);
  await di(5);
  await p.evaluate(() => {
    const d = sinhVat.doi();
    sinhVat.bam(d[0]);
    sinhVat.bam(d[1]);
  });
  await p.waitForTimeout(90);
  await p.screenshot({ path: `${RA}t-sinh-vat-${m}-noi.png` });
  await p.waitForTimeout(300);
  await di(200);
  await p.waitForTimeout(1100);
  await p.screenshot({ path: `${RA}t-sinh-vat-${m}-thang.png` });
  console.log(
    'màn',
    m,
    JSON.stringify(
      await p.evaluate('({ con: sinhVat.s.con, huyt: sinhVat.s.huyt, diem: sinhVat.s.diem, dai: sinhVat.s.dai })'),
    ),
    `lúc đầu ${h0} lần huýt`,
    loi.join('|') || 'sạch lỗi',
  );
  await p.close();
});
await b.close();
