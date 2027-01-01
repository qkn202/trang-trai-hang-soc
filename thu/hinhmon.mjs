// node thu/hinhmon.mjs [đầu tên] : vẽ lại mọi hình nhỏ của giao diện từ mô hình trong game, ghi vào assets/mon/*.webp.
// Chạy lại khi đổi mô hình hoặc thêm món.
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { moTrinhDuyet, moGame } from './trinhduyet.mjs';
const b = await moTrinhDuyet(),
  { page, loi, dong } = await moGame(b, { w: 1200, h: 800 }),
  tam = mkdtempSync(join(tmpdir(), 'hinhmon-'));
const H = await page.evaluate(async () => {
  const g = window.trai;
  await g.dayDu;
  await g.taiHet();
  await Promise.all(['rom', 'vay', 'co'].map((k) => g.aoNha.tai(k)));
  return (await import(new URL('thu/hinhmon.js', location.href).href)).chupHet(g);
});
for (const [k, d] of Object.entries(H))
  if (k.startsWith(process.argv[2] ?? '')) writeFileSync(join(tam, `${k}.png`), Buffer.from(d.split(',')[1], 'base64'));
mkdirSync('assets/mon', { recursive: true });
execFileSync('python3', [
  '-c',
  `import glob, os; from PIL import Image
def cat(f):
    a = Image.open(f)
    if os.path.basename(f)[2:-4] not in ('choitra', 'thapcu', 'nhacay', 'nhahagrid', 'tiemweasley'): return a
    x0, y0, x1, y1 = a.getchannel('A').point(lambda v: 255 if v > 20 else 0).getbbox(); c = max(x1 - x0, y1 - y0) + 6; b = Image.new('RGBA', (c, c)); b.paste(a.crop((x0, y0, x1, y1)), ((c - x1 + x0) // 2, (c - y1 + y0) // 2)); return b
for f in glob.glob('${tam}/*.png'): cat(f).convert('RGBa').resize((160, 160), Image.LANCZOS).convert('RGBA').save('assets/mon/' + os.path.basename(f)[:-4] + '.webp', quality=84, alpha_quality=80, method=6)`,
]);
rmSync(tam, { recursive: true });
console.log(Object.keys(H).length, 'hình', loi.length ? loi.join(' | ') : 'sạch lỗi');
await dong();
await b.close();
