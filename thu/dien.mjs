// node dien.mjs "<biểu thức chạy trước>" <giây,giây> "<biểu thức in ra>": soi nhanh một tình huống.
import { moTrinhDuyet, moGame, RA } from './trinhduyet.mjs';
const b = await moTrinhDuyet(),
  { page: p, loi } = await moGame(b, process.env.PC ? { w: 1280, h: 720 } : {});
setTimeout(() => {
  console.log('QUÁ GIỜ', loi.join('\n'));
  process.exit(1);
}, 30000);
await p.evaluate(`(() => { ${process.argv[2]} })()`);
let i = 0;
for (const s of (process.argv[3] ?? '2').split(',')) {
  await p.waitForTimeout(1000 * s);
  console.log(s, JSON.stringify(await p.evaluate(process.argv[4] ?? 'trai.dang')));
  await p.screenshot({ path: `${RA}dien-${i++}.jpg`, type: 'jpeg', quality: 80 });
}
console.log(loi.length ? 'LỖI ' + loi.join('\n') : 'sạch lỗi');
process.exit(0);
