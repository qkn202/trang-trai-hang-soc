// node sinhvat.mjs [tệp html khác để so] : khung lời dẫn của Charlie và lời báo không đè lên thẻ, câu nào cũng vừa
// khung, không còn emoji, và màn nào cũng có con vật.
import { readFileSync } from 'node:fs';
import { DIA, RA, moTrinhDuyet, song } from './trinhduyet.mjs';
const hong = [],
  b = await moTrinhDuyet();
const mo = async (w, h, man, them = '') => {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  p.on('pageerror', (e) => hong.push(`${w}×${h}: ${e}`));
  if (process.argv[2])
    await p.route('**/tro/sinh-vat.html*', (q) =>
      q.fulfill({ contentType: 'text/html', body: readFileSync(process.argv[2], 'utf8') }),
    );
  await p.goto(DIA.replace('index.html', `tro/sinh-vat.html?stage=${man}${them}`));
  await p.waitForFunction('window.sinhVat?.engine');
  await p.waitForTimeout(500);
  return p;
};
await song(
  [
    ['nho', 320, 568],
    ['dt', 390, 844],
    ['ngang', 844, 390],
    ['pc', 1280, 760],
  ],
  2,
  async ([ten, w, h]) => {
    const p = await mo(w, h, 70);
    const do_ = () =>
      p.evaluate(() => {
        const o = (q) => document.querySelector(q).getBoundingClientRect(),
          bao = document.querySelector('.hsk-toast'),
          dungBao = bao && +getComputedStyle(bao).opacity > 0.5 && bao.textContent,
          t = dungBao ? bao : document.querySelector('#loi'),
          a = t.getBoundingClientRect(),
          c = o('#paBoardCanvas');
        return {
          hien: +getComputedStyle(t).opacity,
          chu: t.textContent,
          trong: !/^rgb\(/.test(getComputedStyle(t).backgroundColor),
          de:
            Math.min(a.right, c.right) - Math.max(a.left, c.left) > 1 &&
            Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top) > 1,
          tran: t.scrollHeight > t.clientHeight + 1 || t.scrollWidth > t.clientWidth + 1,
          ngoai: a.top < 0 || a.left < 0 || a.right > innerWidth,
        };
      });
    await p.click('#btnPaOnetHint');
    await p.waitForTimeout(350);
    await p.screenshot({ path: `${RA}sinhvat-${ten}.png` });
    const kq = [await do_()];
    /* lời dài nhất trò có thể nói */
    await p.evaluate(() =>
      sinhVat.kit.toast('Bánh táo của bà Molly: thêm 2 lượt đổi chỗ, 35 giây và một lần nhờ Charlie.', 2000),
    );
    await p.waitForTimeout(250);
    kq.push(await do_());
    await p.waitForTimeout(2300);
    const chat = await p.evaluate(async () => {
      const ra = [],
        k = document.querySelector('#loi'),
        c = document.querySelector('#cau'),
        h0 = document.querySelector('#paStage').getBoundingClientRect();
      for (const t of sinhVat.cau) {
        sinhVat.noi(t, true);
        await new Promise(requestAnimationFrame);
        const r = k.getBoundingClientRect(),
          q = document.querySelector('#paStage').getBoundingClientRect(),
          d = c.getBoundingClientRect(),
          so = document.querySelector('#so').getBoundingClientRect();
        if (
          d.top < r.top + 3 ||
          d.bottom > r.bottom - 3 ||
          c.scrollWidth > c.clientWidth + 1 ||
          (d.right > so.left + 1 && d.bottom > so.top + 1 && d.top < so.bottom - 1)
        )
          ra.push(`tràn: ${t}`);
        if (Math.abs(q.height - h0.height) > 1 || Math.abs(q.width - h0.width) > 1) ra.push(`bàn nhảy cỡ: ${t}`);
      }
      const emoji = document.body.innerText.match(/\p{Extended_Pictographic}/u);
      if (emoji) ra.push(`còn emoji ${emoji[0]}`);
      for (const b of document.querySelectorAll('#paControls button')) {
        const r = b.getBoundingClientRect();
        if (r.height < 44 || r.bottom > innerHeight || b.scrollWidth > b.clientWidth + 1)
          ra.push(`nút ${b.textContent.trim()} ${Math.round(r.height)}`);
      }
      return ra;
    });
    for (const x of chat) hong.push(`${ten}: ${x}`);
    for (const k of kq)
      if (k.hien < 0.9 || k.trong || k.de || k.tran || k.ngoai) hong.push(`${ten}: ${JSON.stringify(k)}`);
    console.log(
      ten,
      kq.map((k) => `"${k.chu}" ${k.de ? 'ĐÈ BÀN' : 'không đè'}${k.tran ? ', TRÀN CHỮ' : ''}`).join(' | '),
    );
    await p.close();
  },
);
const p = await mo(390, 844, 1);
const dem = await p.evaluate(() => {
  const M = sinhVat.engine.constructor,
    vat = new Set([
      'niffler',
      'phoenix',
      'unicorn',
      'hippogriff',
      'dragon',
      'thestral',
      'puffskein',
      'bowtruckle',
      'sheep',
      'cow',
      'hen',
      'gnome',
      'owl',
    ]),
    ra = [];
  for (let m = 1; m <= 150; m += 1) {
    const e = new M(m),
      the = e.grid.flat().filter(Boolean),
      so = {};
    for (const t of the) so[t] = (so[t] ?? 0) + 1;
    ra.push({
      m,
      loai: Object.keys(so).length,
      can: e.speciesCount,
      vat: the.filter((t) => vat.has(t)).length / the.length,
      le: Object.values(so).some((n) => n % 2),
    });
  }
  return ra;
});
for (const d of dem) {
  if (d.le) hong.push(`màn ${d.m}: có hình lẻ đôi`);
  if (d.loai !== d.can) hong.push(`màn ${d.m}: ${d.loai} loại hình, cần ${d.can}`);
  if (d.vat < (d.m < 13 ? 0.6 : 0.3)) hong.push(`màn ${d.m}: con vật chỉ ${Math.round(d.vat * 100)}% số thẻ`);
}
console.log(
  'con vật ở màn 1, 5, 10, 20, 40, 70, 120, 150:',
  [1, 5, 10, 20, 40, 70, 120, 150].map((m) => `${Math.round(dem[m - 1].vat * 100)}%`).join(' '),
);
await b.close();
console.log(hong.length ? `HỎNG ${hong.length}\n${hong.slice(0, 12).join('\n')}` : 'sạch');
process.exit(hong.length ? 1 : 0);
