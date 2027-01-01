// node hinhlat.mjs : bốn kiểu trình duyệt (mới; nhận lệnh lật hình mà không lật; không có createImageBitmap; trang
// nhúng chặn fetch) đều phải ra hình đúng chiều, cùng một khung cảnh.
import { DIA, moTrinhDuyet } from './trinhduyet.mjs';
const b = await moTrinhDuyet(),
  KIEU = ['mới', 'không lật', 'không có', 'chặn fetch'],
  A = [];
let sai = 0;
const dung = (dk, ten) => {
  if (!dk) {
    sai++;
    console.log('SAI', ten);
  }
};
for (const kieu of KIEU) {
  const p = await b.newPage({ viewport: { width: 390, height: 844 } }),
    loi = [];
  p.on('pageerror', (e) => loi.push(String(e).slice(0, 200)));
  await p.addInitScript((g) => {
    const cu = window.createImageBitmap;
    if (g === 'không lật') window.createImageBitmap = (x) => cu(x, { premultiplyAlpha: 'none' });
    if (g === 'không có') delete window.createImageBitmap;
    if (g === 'chặn fetch') window.fetch = () => Promise.reject(new TypeError('Failed to fetch'));
  }, kieu);
  await p.goto(`${DIA}?dung=1`);
  await p.waitForFunction('window.trai?.S && document.querySelector("#boot").classList.contains("gone")', null, {
    timeout: 25000,
  });
  await p.evaluate(() => window.trai.dayDu);
  const r = await p.evaluate(() => {
    const T = window.trai,
      t = T.W.moi.anh.mau;
    T.S.gap = true;
    T.S.t = 0.4;
    T.view.film = null;
    T.folk.all.forEach((q) => {
      q.on = false;
    });
    T.step(5);
    const c = document.createElement('canvas');
    c.width = 48;
    c.height = 96;
    const x = c.getContext('2d');
    T.step(1);
    x.drawImage(T.gl.domElement, 0, 0, 48, 96);
    return [t.image.constructor.name, t.flipY, [...x.getImageData(0, 0, 48, 96).data]];
  });
  dung(
    kieu === 'mới' ? r[0] === 'ImageBitmap' && !r[1] : r[0] === 'HTMLImageElement' && r[1],
    `${kieu}: ${r[0]} lật ${r[1]}`,
  );
  A.push(r[2]);
  const lech = r[2].reduce((a, v, i) => a + Math.abs(v - A[0][i]), 0) / r[2].length;
  dung(lech < 4, `${kieu} khác khung đầu ${lech.toFixed(1)}`);
  dung(!loi.length, `${kieu} lỗi ${loi.join(' ')}`);
  await p.close();
}
await b.close();
console.log(sai ? `${sai} chỗ sai` : 'bốn kiểu trình duyệt ra cùng một hình');
process.exit(sai ? 1 : 0);
