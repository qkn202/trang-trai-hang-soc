// node sinhvat.mjs [tệp html khác để so] : lời báo của trò Sinh Vật không đè lên thẻ, và màn nào cũng có con vật.
import { readFileSync } from 'node:fs';
import { DIA, RA, moTrinhDuyet, song } from './trinhduyet.mjs';
const hong = [], b = await moTrinhDuyet();
const mo = async (w, h, man, them = '') => {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  p.on('pageerror', (e) => hong.push(`${w}×${h}: ${e}`));
  if (process.argv[2]) await p.route('**/tro/sinh-vat.html*', (q) => q.fulfill({ contentType: 'text/html', body: readFileSync(process.argv[2], 'utf8') }));
  await p.goto(DIA.replace('index.html', `tro/sinh-vat.html?stage=${man}${them}`));
  await p.waitForFunction('window.sinhVat?.engine');
  await p.waitForTimeout(500);
  return p;
};
await song([['nho', 320, 568], ['dt', 390, 844], ['ngang', 844, 390], ['pc', 1280, 760]], 2, async ([ten, w, h]) => {
  const p = await mo(w, h, 70);
  const do_ = () => p.evaluate(() => {
    const o = (q) => document.querySelector(q).getBoundingClientRect(), t = document.querySelector('.hsk-toast'), a = o('.hsk-toast'), c = o('#paBoardCanvas');
    return { hien: +getComputedStyle(t).opacity, chu: t.textContent, trong: !/^rgb\(/.test(getComputedStyle(t).backgroundColor), de: Math.min(a.right, c.right) - Math.max(a.left, c.left) > 1 && Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top) > 1, tran: t.scrollHeight > t.clientHeight + 1 || t.scrollWidth > t.clientWidth + 1, ngoai: a.top < 0 || a.left < 0 || a.right > innerWidth };
  });
  await p.click('#btnPaOnetHint');
  await p.waitForTimeout(350);
  await p.screenshot({ path: `${RA}sinhvat-${ten}.png` });
  const kq = [await do_()];
  /* lời dài nhất trò có thể nói */
  await p.evaluate(() => sinhVat.kit.toast('🔀 Hết nước đi — Tự dùng 1 ❤️ đổi vị trí bàn cờ (còn 5 ❤️)!', 2000));
  await p.waitForTimeout(250);
  kq.push(await do_());
  for (const k of kq) if (k.hien < 0.9 || k.trong || k.de || k.tran || k.ngoai) hong.push(`${ten}: ${JSON.stringify(k)}`);
  console.log(ten, kq.map((k) => `"${k.chu}" ${k.de ? 'ĐÈ BÀN' : 'không đè'}${k.tran ? ', TRÀN CHỮ' : ''}`).join(' | '));
  await p.close();
});
const p = await mo(390, 844, 1);
const dem = await p.evaluate(() => {
  const M = sinhVat.engine.constructor, vat = new Set(['niffler', 'phoenix', 'unicorn', 'hippogriff', 'dragon', 'thestral', 'puffskein', 'bowtruckle', 'sheep', 'cow', 'hen', 'gnome', 'owl']), ra = [];
  for (let m = 1; m <= 150; m += 1) {
    const e = new M(m), the = e.grid.flat().filter(Boolean), so = {};
    for (const t of the) so[t] = (so[t] ?? 0) + 1;
    ra.push({ m, loai: Object.keys(so).length, can: e.speciesCount, vat: the.filter((t) => vat.has(t)).length / the.length, le: Object.values(so).some((n) => n % 2) });
  }
  return ra;
});
for (const d of dem) {
  if (d.le) hong.push(`màn ${d.m}: có hình lẻ đôi`);
  if (d.loai !== d.can) hong.push(`màn ${d.m}: ${d.loai} loại hình, cần ${d.can}`);
  if (d.vat < (d.m < 13 ? 0.6 : 0.3)) hong.push(`màn ${d.m}: con vật chỉ ${Math.round(d.vat * 100)}% số thẻ`);
}
console.log('con vật ở màn 1, 5, 10, 20, 40, 70, 120, 150:', [1, 5, 10, 20, 40, 70, 120, 150].map((m) => `${Math.round(dem[m - 1].vat * 100)}%`).join(' '));
await b.close();
console.log(hong.length ? `HỎNG ${hong.length}\n${hong.slice(0, 12).join('\n')}` : 'sạch');
process.exit(hong.length ? 1 : 0);
