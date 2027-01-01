// node ducthung.mjs : khung hình phải đục hoàn toàn. Có chỗ trong suốt thì Safari ghép với nền trang, mép lá ra chấm
// đen.
import { moTrinhDuyet, moGame } from './trinhduyet.mjs';
const b = await moTrinhDuyet(),
  hong = [],
  { page: p, loi, dong } = await moGame(b, { w: 390, h: 844, dpr: 2, q: '?dung=1' });
for (const [ten, day, t] of [
  ['hạ', 20, 0.35],
  ['đông', 10, 0.35],
  ['đêm', 20, 0.95],
]) {
  const n = await p.evaluate(
    ([d, gio]) => {
      const g = window.trai,
        gl = g.gl.getContext();
      g.S.day = d;
      g.S.t = gio;
      g.bay();
      for (let i = 0; i < 30; i++) g.step(1 / 30);
      const w = gl.drawingBufferWidth,
        h = gl.drawingBufferHeight,
        a = new Uint8Array(w * h * 4);
      gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, a);
      let k = 0;
      for (let i = 3; i < a.length; i += 4) if (a[i] < 250) k++;
      return k;
    },
    [day, t],
  );
  console.log(`${ten}: ${n} điểm ảnh trong suốt`);
  if (n > 0) hong.push(ten);
}
if (loi.length) hong.push(...loi);
console.log(hong.length ? `HỎNG ${hong.join('; ')}` : 'sạch');
await dong();
await b.close();
process.exit(hong.length ? 1 : 0);
