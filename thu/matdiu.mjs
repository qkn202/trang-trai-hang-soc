// node matdiu.mjs [tệp html khác để so] : bàn trò Sinh Vật phải dịu mắt. Chụp bàn đầy và bàn gỡ dở trên bốn màn hình
// rồi đo chênh sáng, phần gần trắng, phần gần đen, và canh xem có gì nhấp nháy lúc đứng yên không.
import { readFileSync } from 'node:fs';
import { DIA, RA, moTrinhDuyet, song } from './trinhduyet.mjs';
const hong = [],
  b = await moTrinhDuyet(),
  do_ = (p, png) =>
    p.evaluate(
      async (u) => {
        const i = new Image();
        i.src = u;
        await i.decode();
        const c = document.createElement('canvas');
        c.width = i.width;
        c.height = i.height;
        const g = c.getContext('2d');
        g.drawImage(i, 0, 0);
        const r = document.querySelector('#paStage').getBoundingClientRect(),
          k = i.width / innerWidth,
          d = g.getImageData(r.left * k, r.top * k, r.width * k, r.height * k).data,
          L = [],
          tt = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
        for (let q = 0; q < d.length; q += 16)
          L.push(0.2126 * tt(d[q]) + 0.7152 * tt(d[q + 1]) + 0.0722 * tt(d[q + 2]));
        const S = [...L].sort((a, z) => a - z),
          v = (x) => S[Math.floor(S.length * x)];
        return {
          chenh: +((v(0.9) + 0.05) / (v(0.1) + 0.05)).toFixed(1),
          trang: +((L.filter((x) => x > 0.9).length / L.length) * 100).toFixed(1),
          den: +((L.filter((x) => x < 0.03).length / L.length) * 100).toFixed(1),
        };
      },
      `data:image/png;base64,${png.toString('base64')}`,
    );
await song(
  [
    ['nho', 320, 568, 5],
    ['dt', 390, 844, 70],
    ['pc', 1280, 760, 70],
    ['ngang', 844, 390, 20],
  ],
  2,
  async ([k, w, h, man]) => {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    if (process.argv[2])
      await p.route('**/tro/sinh-vat.html*', (q) =>
        q.fulfill({ contentType: 'text/html', body: readFileSync(process.argv[2], 'utf8') }),
      );
    p.on('pageerror', (e) => hong.push(`${k}: ${String(e).slice(0, 200)}`));
    await p.goto(DIA.replace('index.html', `tro/sinh-vat.html?stage=${man}`));
    await p.waitForFunction('window.sinhVat?.engine');
    await p.waitForTimeout(900);
    const day = await do_(p, await p.screenshot());
    await p.evaluate(() => {
      const g = sinhVat.engine.grid;
      for (let r = 0; r < g.length; r++)
        for (let c = 0; c < g[r].length; c++) if ((r * 7 + c * 3) % 5 < 3) g[r][c] = null;
    });
    await p.waitForTimeout(300);
    const tam = await p.screenshot({ path: `${RA}matdiu-${k}.png` }),
      do2 = await do_(p, tam);
    /* sắp hết giờ và đang mách đôi: hai lúc bản cũ nhấp nháy. Lấy hai mươi hai khung hình, chia mặt bàn thành 48×48
       ô, đếm ô sáng lên rồi tối đi từ hai lần; chữ số đồng hồ nhảy một nhịp thì không tính */
    const chop = await p.evaluate(async () => {
      const e = sinhVat.engine;
      e.timeRemainingSec = 8;
      document.querySelector('#btnPaOnetHint').click();
      await new Promise((ok) => setTimeout(ok, 250));
      const c = document.querySelector('#paBoardCanvas'),
        v = document.createElement('canvas');
      v.width = 48;
      v.height = 48;
      const g = v.getContext('2d', { willReadFrequently: true }),
        L = [];
      g.imageSmoothingQuality = 'high';
      for (let i = 0; i < 22; i++) {
        await new Promise((ok) => setTimeout(ok, 70));
        await new Promise(requestAnimationFrame);
        g.drawImage(c, 0, 0, 48, 48);
        const d = g.getImageData(0, 0, 48, 48).data;
        L.push(Array.from({ length: 2304 }, (_, q) => (d[q * 4] * 2 + d[q * 4 + 1] * 5 + d[q * 4 + 2]) / 8));
      }
      let to = 0;
      for (let q = 0; q < 2304; q++) {
        const a = L.map((x) => x[q]);
        let moc = a[0],
          chieu = 0,
          doi = 0;
        for (const x of a) {
          const d = x - moc;
          if (Math.abs(d) < 6) continue;
          if (chieu && Math.sign(d) !== chieu) doi++;
          chieu = Math.sign(d);
          moc = x;
        }
        if (doi >= 2) to++;
      }
      return to;
    });
    /* bàn đầy thì phần tối là nét đậm của chính các hình vẽ, nên mức chênh cho rộng hơn */
    for (const [t, v, max] of [
      ['đầy', day, 6.5],
      ['gỡ dở', do2, 3.5],
    ])
      if (v.chenh > max || v.trang > 2 || v.den > 12) hong.push(`${k} bàn ${t} chói: ${JSON.stringify(v)}`);
    if (chop > 1) hong.push(`${k} nhấp nháy ${chop} ô`);
    console.log(k, 'đầy', JSON.stringify(day), 'gỡ dở', JSON.stringify(do2), 'ô nhấp nháy', chop);
    await p.close();
  },
);
await b.close();
console.log(hong.length ? `HỎNG ${hong.length}\n${hong.join('\n')}` : 'sạch');
process.exit(hong.length ? 1 : 0);
