// node dong-goi.mjs [thư mục ra, mặc định goi/] [--hpvn] [--map <thư mục>] : gói trại thành thư mục tĩnh để đặt lên
// HPVN: mã gộp và rút gọn, tệp mã có dấu băm trong tên.
// --hpvn: bản đặt lên HPVN, bắt buộc có VITE_HPVN_PARENT_HOSTS. --map: ghi source map của mã gộp ra thư mục riêng
// (ngoài gói) để tra ngược lỗi người chơi gửi về.
import { build, transform } from 'esbuild';
import { cp, mkdir, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { brotliCompress, constants, gzip } from 'node:zlib';
import { promisify } from 'node:util';
import { createHash } from 'node:crypto';
import path from 'node:path';
const DOI = process.argv.slice(2);
let HPVN = false,
  MAP = null,
  noiRa = null;
for (let i = 0; i < DOI.length; i++) {
  const a = DOI[i];
  if (a === '--hpvn') HPVN = true;
  else if (a === '--map') {
    if (!DOI[i + 1] || DOI[i + 1].startsWith('--')) {
      console.error('--map cần một thư mục đi kèm.');
      process.exit(1);
    }
    MAP = path.resolve(DOI[++i]);
  } else if (a.startsWith('--') || noiRa !== null) {
    console.error(`Không hiểu tham số ${a}.`);
    process.exit(1);
  } else noiRa = a;
}
const CHA = process.env.VITE_HPVN_PARENT_HOSTS?.trim();
if (HPVN && !CHA) {
  console.error(
    'Thiếu VITE_HPVN_PARENT_HOSTS nên không dựng bản HPVN. Đặt biến này là tên miền của trang cha, nhiều tên thì cách nhau bằng dấu phẩy.',
  );
  process.exit(1);
}
const G = new URL('.', import.meta.url).pathname,
  RA = path.resolve(noiRa ?? path.join(G, 'goi')),
  DAU = '.hang-soc-goi',
  t0 = performance.now(),
  bam = (s) => createHash('sha256').update(s).digest('hex').slice(0, 8);
if (MAP && !path.relative(RA, MAP).startsWith('..')) {
  console.error('Thư mục source map phải nằm ngoài gói.');
  process.exit(1);
}
/* chỉ xoá thư mục do chính tệp này tạo ra */
if (await stat(RA).catch(() => null)) {
  if (!(await stat(path.join(RA, DAU)).catch(() => null)) && (await readdir(RA)).length) {
    console.error(`${RA} đã có tệp khác, không ghi đè. Chọn thư mục khác nhé.`);
    process.exit(1);
  }
  await rm(RA, { recursive: true });
}
await mkdir(path.join(RA, 'src'), { recursive: true });
await writeFile(path.join(RA, DAU), '');
/* Các tệp css/ trong index.html gộp thành một, đúng thứ tự nạp. Gói để CSS ở ngay thư mục gốc nên đường dẫn hình lùi một bậc.
   CSS ghi trước: hog.css nạp muộn từ trong mã (hogcanh.js) nên lúc gộp mã phải biết tên mới của nó */
let html = await readFile(path.join(G, 'index.html'), 'utf8');
const KHOI_CSS = /<!-- css:[\s\S]*?<!-- hết css -->/,
  khoiCss = html.match(KHOI_CSS)?.[0];
if (!khoiCss) throw new Error('index.html thiếu khối css');
const TEP_CSS = [...khoiCss.matchAll(/href="([^"]+\.css)"/g)].map((m) => m[1]);
const goiCss = async (ten, tep) => {
    const goc = (await Promise.all(tep.map((t) => readFile(path.join(G, t), 'utf8'))))
        .join('\n')
        .replaceAll('url(../', 'url('),
      ma = (
        await transform(goc, {
          loader: 'css',
          minify: true,
          target: ['safari16.4', 'chrome109', 'firefox115'],
        })
      ).code,
      moi = `${ten}-${bam(ma)}.css`;
    await writeFile(path.join(RA, moi), ma);
    return moi;
  },
  tenCss = await goiCss('style', TEP_CSS),
  tenHog = await goiCss('hog', ['hog.css']);
const g = await build({
  entryPoints: [path.join(G, 'src/main.js')],
  bundle: true,
  splitting: true,
  format: 'esm',
  minify: true,
  target: ['es2022', 'safari16.4', 'chrome109', 'firefox115'],
  outdir: path.join(RA, 'src'),
  entryNames: '[name]-[hash]',
  chunkNames: 'k-[hash]',
  legalComments: 'none',
  metafile: true,
  define: {
    'import.meta.env': JSON.stringify({
      DEV: false,
      PROD: true,
      MODE: 'production',
      BASE_URL: './',
      ...(CHA ? { VITE_HPVN_PARENT_HOSTS: CHA } : {}),
    }),
    'import.meta.env.HOG_CSS': JSON.stringify(tenHog),
  },
  sourcemap: MAP ? 'external' : false,
  logLevel: 'warning',
});
/* source map dời ra ngoài gói trước khi đếm và nén, giữ cùng tên với tệp mã */
if (MAP) {
  await mkdir(path.join(MAP, 'src'), { recursive: true });
  for (const f of await readdir(path.join(RA, 'src')))
    if (f.endsWith('.map')) {
      const p = path.join(RA, 'src', f);
      await writeFile(path.join(MAP, 'src', f), await readFile(p));
      await rm(p);
    }
}
const vao = Object.entries(g.metafile.outputs).find(([, o]) => o.entryPoint?.endsWith('src/main.js')),
  tep = path.basename(vao[0]),
  tinh = vao[1].imports.filter((i) => i.kind === 'import-statement').map((i) => path.basename(i.path)),
  luoi = Object.entries(g.metafile.outputs)
    .filter(([, o]) => /assets\/(nha|vuon)\/luoi\.js$/.test(o.entryPoint ?? ''))
    .map(([f]) => path.basename(f));
if (luoi.length !== 2) throw new Error('không thấy lưới của nhà và vườn');
const doi = (a, b) => {
  if (html.split(a).length !== 2) throw new Error(`index.html thiếu ${a}`);
  html = html.replace(a, b);
};
doi(khoiCss, `<link rel="stylesheet" href="${tenCss}">`);
doi('<script type="module" src="src/main.js"></script>', `<script type="module" src="src/${tep}"></script>`);
doi('</head>', `${[...tinh, ...luoi].map((t) => `<link rel="modulepreload" href="src/${t}">`).join('')}</head>`);
await writeFile(
  path.join(RA, 'index.html'),
  html.replace(/<meta name="claude:search"[^>]*>\s*/, '').replace(/\n\s+/g, '\n'),
);
/* hình, tiếng, phông: chép nguyên. Lưới đã nằm trong mã nên bỏ tệp .js */
await cp(path.join(G, 'assets'), path.join(RA, 'assets'), {
  recursive: true,
  filter: (s) => !s.endsWith('.js') && !path.basename(s).startsWith('.'),
});
await cp(path.join(G, 'fonts'), path.join(RA, 'fonts'), { recursive: true });
/* các trò: trang riêng nằm trong khung, mã thường (không phải mô-đun) nên chỉ rút gọn từng tệp */
const gon = async (ma, loader) =>
  (await transform(ma, { loader, minify: true, target: ['es2022', 'safari16.4'] })).code;
await cp(path.join(G, 'tro'), path.join(RA, 'tro'), {
  recursive: true,
  filter: (s) => !path.basename(s).startsWith('.'),
});
for (const f of await readdir(path.join(RA, 'tro'))) {
  const p = path.join(RA, 'tro', f);
  if (f.endsWith('.js')) await writeFile(p, await gon(await readFile(p, 'utf8'), 'js'));
  if (f.endsWith('.css')) await writeFile(p, await gon(await readFile(p, 'utf8'), 'css'));
  if (f.endsWith('.html')) {
    let h = await readFile(p, 'utf8');
    for (const m of [...h.matchAll(/<(script|style)>([\s\S]*?)<\/\1>/g)]) {
      const r = await gon(m[2], m[1] === 'script' ? 'js' : 'css');
      h = h.replace(m[0], () => `<${m[1]}>${r.replace(/<\/(script|style)/g, '<\\/$1')}</${m[1]}>`);
    }
    await writeFile(p, h);
  }
}
/* nén sẵn: máy chủ chỉ việc gửi tệp .br hoặc .gz nằm cạnh, không tốn sức nén lại mỗi lượt, mà nén kỹ hơn nén tại chỗ */
const di = async (d) =>
    (
      await Promise.all(
        (await readdir(d, { withFileTypes: true })).map(async (e) =>
          e.isDirectory() ? di(path.join(d, e.name)) : [path.join(d, e.name)],
        ),
      )
    ).flat(),
  L = await di(RA),
  GZ = promisify(gzip),
  BR = promisify(brotliCompress),
  co = {};
let tong = 0;
await Promise.all(
  L.map(async (f) => {
    const b = await readFile(f);
    tong += b.length;
    if (!/\.(js|css|html|svg|json)$/.test(f) || b.length < 600) return;
    const [z, r] = await Promise.all([
      GZ(b, { level: 9 }),
      BR(b, {
        params: {
          [constants.BROTLI_PARAM_QUALITY]: 11,
          [constants.BROTLI_PARAM_LGWIN]: 22,
          [constants.BROTLI_PARAM_SIZE_HINT]: b.length,
        },
      }),
    ]);
    co[path.relative(RA, f)] = [b.length, z.length, r.length];
    if (z.length < b.length * 0.95) await writeFile(`${f}.gz`, z);
    if (r.length < b.length * 0.95) await writeFile(`${f}.br`, r);
  }),
);
/* báo cỡ */
const cong = (T, i) => (T.reduce((a, t) => a + (co[t]?.[i] ?? 0), 0) / 1024).toFixed(0),
  MO = ['index.html', tenCss, ...[tep, ...tinh].map((t) => `src/${t}`)],
  MA = Object.keys(co);
console.log(
  `${RA}: ${L.length} tệp, ${(tong / 1048576).toFixed(1)} MB; mã ${cong(MA, 0)} KB, gzip ${cong(MA, 1)}, brotli ${cong(MA, 2)}; phần tải lúc mở ${cong(MO, 0)} KB, gzip ${cong(MO, 1)}, brotli ${cong(MO, 2)}; ${((performance.now() - t0) / 1000).toFixed(1)} giây`,
);
/* in ra luồng lỗi để dòng báo cỡ vẫn là dòng cuối của luồng ra (goi.mjs đọc dòng đó) */
if (!CHA)
  console.warn(
    'CHÚ Ý: Bản này chưa khoá trang cha: chỉ dùng cho trang chơi công khai. Bản đặt lên HPVN phải dựng với VITE_HPVN_PARENT_HOSTS=<tên miền trang cha> và cờ --hpvn.',
  );
