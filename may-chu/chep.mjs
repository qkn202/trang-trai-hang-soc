// node may-chu/chep.mjs <thư mục> : chép đúng những tệp máy chủ cần (mã viết sẵn, luật chống gian lận và mọi tệp chúng nhập) sang thư mục đó, giữ nguyên src/ và may-chu/.
import { copyFile, mkdir, readdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';

const G = new URL('../', import.meta.url).pathname,
  RA = process.argv[2] && path.resolve(process.argv[2]),
  DAU = '.hang-soc-may-chu',
  VAO = ['may-chu/trangtrai.js', 'may-chu/cupnha.js', 'may-chu/firestore.js', 'src/kiem.js', 'src/doitrai.js'];
if (!RA || process.argv[2].startsWith('-')) {
  console.error('Thiếu thư mục đích. Ví dụ: node may-chu/chep.mjs ../functions/hang-soc');
  process.exit(1);
}
/* chỉ thay thư mục do chính tệp này tạo ra */
if (await stat(RA).catch(() => null)) {
  if (!(await stat(path.join(RA, DAU)).catch(() => null)) && (await readdir(RA)).length) {
    console.error(`${RA} đã có tệp khác, không ghi đè. Chọn thư mục khác nhé.`);
    process.exit(1);
  }
  await rm(RA, { recursive: true });
}
const can = new Set(),
  cho = [...VAO];
while (cho.length) {
  const f = cho.pop();
  if (can.has(f)) continue;
  can.add(f);
  const ma = await readFile(path.join(G, f), 'utf8');
  for (const m of ma.matchAll(/^(?:import|export)\s[^;]*?from '(\.[^']+)';|^import '(\.[^']+)';/gm))
    cho.push(path.normalize(path.join(path.dirname(f), m[1] ?? m[2])));
}
for (const f of can) {
  await mkdir(path.join(RA, path.dirname(f)), { recursive: true });
  await copyFile(path.join(G, f), path.join(RA, f));
}
await writeFile(path.join(RA, 'package.json'), '{ "type": "module" }\n');
await writeFile(path.join(RA, DAU), '');
console.log(`Đã chép ${can.size} tệp sang ${RA}`);
