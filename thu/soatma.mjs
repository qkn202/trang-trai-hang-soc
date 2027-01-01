// node soatma.mjs [--ghi] : soát mã mà không cần chạy game. Bắt tên gõ sai, thứ nhập mà không có, khai báo thừa, nhập ngược thứ tự trong src/trai, tệp thiếu dòng giới thiệu.
// Danh sách tệp cuối SO-DO-MA.md lấy từ dòng giới thiệu đầu mỗi tệp; --ghi thì viết lại danh sách đó.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import ts from 'typescript';

const G = new URL('../', import.meta.url).pathname,
  GHI = process.argv.includes('--ghi'),
  NHOM = [
    ['src/trai', 'Trại đang chạy: cảnh, giao diện, ngón tay, vòng lặp (thứ tự nạp ở `src/main.js`)'],
    ['src/luat', 'Luật chơi (gom ở `src/rules.js`)'],
    ['src', 'Từng phần của game'],
    ['may-chu', 'Mẫu cho máy chủ HPVN'],
    ['css', 'Kiểu dáng (thứ tự nạp ở `index.html`)'],
  ],
  loi = [];
const doc = (f) => readFileSync(G + f, 'utf8'),
  liet = (d, duoi) =>
    readdirSync(G + d)
      .filter((f) => f.endsWith(duoi))
      .map((f) => `${d}/${f}`),
  JS = ['src', 'src/trai', 'src/luat', 'may-chu'].flatMap((d) => liet(d, '.js'));

/* ---- tên và khai báo: nhờ bộ soát của TypeScript, chỉ lấy những lỗi chắc chắn là sai ---- */
const SAI = new Set([2304, 2305, 2448, 2552, 2614, 2724, 18004]),
  THUA = new Set([6133, 6192, 6196, 6198]);
const pr = ts.createProgram(
  JS.map((f) => G + f),
  {
    allowJs: true,
    checkJs: true,
    noEmit: true,
    noUnusedLocals: true,
    skipLibCheck: true,
    strict: false,
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    types: [],
  },
);
for (const f of JS) {
  const sf = pr.getSourceFile(G + f);
  for (const d of pr.getSemanticDiagnostics(sf)) {
    if (!SAI.has(d.code) && !THUA.has(d.code)) continue;
    const dong = sf.getLineAndCharacterOfPosition(d.start).line + 1;
    loi.push(
      `${f}:${dong} ${THUA.has(d.code) ? 'thừa' : 'sai tên'}: ${ts.flattenDiagnosticMessageText(d.messageText, ' ').slice(0, 120)}`,
    );
  }
}

/* ---- thứ tự nạp ---- */
const nhapTinh = (f) =>
  [...doc(f).matchAll(/^(?:import|export)\s[^;]*?from '([^']+)';|^import '([^']+)';/gm)].map((m) => m[1] ?? m[2]);
const THU_TU = nhapTinh('src/main.js')
  .filter((t) => t.startsWith('./trai/'))
  .map((t) => t.slice(7));
for (const f of liet('src/trai', '.js')) {
  const ten = f.split('/').pop(),
    vt = THU_TU.indexOf(ten);
  if (ten === 'chung.js') continue;
  if (vt < 0) loi.push(`${f}: src/main.js chưa nạp tệp này`);
  for (const t of nhapTinh(f))
    if (t.startsWith('./') && t !== './chung.js' && THU_TU.indexOf(t.slice(2)) >= vt)
      loi.push(`${f}: nhập từ ${t} là phần nạp sau. Dùng goi.tên() trong chung.js`);
}
for (const f of JS)
  if (!f.startsWith('src/luat/') && f !== 'src/rules.js' && nhapTinh(f).some((t) => t.includes('/luat/')))
    loi.push(`${f}: nhập thẳng từ luat/. Nhập từ rules.js`);

/* ---- css: tệp nào cũng được nạp ---- */
const html = doc('index.html');
for (const f of liet('css', '.css')) if (!html.includes(`href="${f}"`)) loi.push(`${f}: index.html chưa nạp tệp này`);

/* ---- danh sách tệp trong SO-DO-MA.md ---- */
const gioi = (f) => {
  const L = doc(f).split('\n'),
    n = L.findIndex((d) => !d.startsWith('// ')),
    d = f.endsWith('.css')
      ? L[0]
      : L.slice(0, n)
          .map((x, i) => (i ? x.slice(3) : x))
          .join(' '),
    m = f.endsWith('.css') ? d.match(/^\/\* (.+) \*\/$/) : d.match(/^\/\/ (.+)$/);
  if (!m) {
    loi.push(`${f}: dòng đầu phải là lời giới thiệu tệp`);
    return '';
  }
  return m[1].split(/(?<=[^.]\.) (?=[A-ZÀ-Ỹ])/)[0].replace(/\|/g, '/');
};
const DAU = '<!-- danh sách tự sinh: node thu/soatma.mjs --ghi -->',
  bang = NHOM.map(([d, la]) => {
    const L = [...liet(d, d === 'css' ? '.css' : '.js'), ...(d === 'css' ? ['hog.css'] : [])];
    return `### ${la}\n\n| Tệp | Dòng | Nói về |\n|---|---|---|\n${L.map((f) => `| \`${f}\` | ${Math.round(doc(f).split('\n').length / 50) * 50 || 50} | ${gioi(f)} |`).join('\n')}\n`;
  }).join('\n');
if (existsSync(`${G}SO-DO-MA.md`)) {
  const t = doc('SO-DO-MA.md'),
    i = t.indexOf(DAU);
  if (i < 0) loi.push('SO-DO-MA.md: thiếu dòng đánh dấu danh sách tự sinh');
  else if (GHI) writeFileSync(`${G}SO-DO-MA.md`, `${t.slice(0, i) + DAU}\n\n${bang}`);
  else {
    const co = new Set([...t.slice(i).matchAll(/^\| `([^`]+)`/gm)].map((m) => m[1])),
      nay = new Set([...bang.matchAll(/^\| `([^`]+)`/gm)].map((m) => m[1]));
    const thieu = [...nay].filter((f) => !co.has(f)),
      du = [...co].filter((f) => !nay.has(f));
    if (thieu.length || du.length)
      loi.push(
        `SO-DO-MA.md cũ rồi (thiếu ${thieu.join(', ') || 'không'}; dư ${du.join(', ') || 'không'}). Chạy node thu/soatma.mjs --ghi`,
      );
  }
} else loi.push('thiếu SO-DO-MA.md');

for (const l of loi) console.log('SAI', l);
console.log(loi.length ? `HỎNG ${loi.length}` : `soát mã: đạt, ${JS.length} tệp mã`);
process.exit(loi.length ? 1 : 0);
