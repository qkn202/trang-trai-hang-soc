// Máy chủ tệp tĩnh nhỏ cho bài thử bản đóng gói: gửi tệp .br hoặc .gz nén sẵn như dặn trong MAY-CHU.md, cổng tự chọn,
// tự tắt khi bài thử xong.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
const LOAI = {
  html: 'text/html; charset=utf-8',
  js: 'text/javascript',
  css: 'text/css',
  webp: 'image/webp',
  woff2: 'font/woff2',
  mp3: 'audio/mpeg',
  json: 'application/json',
  png: 'image/png',
  svg: 'image/svg+xml',
};
export async function phucVu(goc) {
  const nho = new Map(),
    s = createServer(async (q, r) => {
      try {
        let u = decodeURIComponent(q.url.split('?')[0]);
        if (u.endsWith('/')) u += 'index.html';
        const f = path.join(goc, path.normalize(u));
        if (!f.startsWith(goc)) throw 0;
        const duoi = f.split('.').pop();
        const nhan = q.headers['accept-encoding'] ?? '',
          thu = [
            ['br', '.br'],
            ['gzip', '.gz'],
            [null, ''],
          ].filter(([n]) => !n || nhan.includes(n));
        let b, ma;
        for (const [n, d] of thu) {
          if (!nho.has(f + d)) nho.set(f + d, await readFile(f + d).catch(() => null));
          if ((b = nho.get(f + d))) {
            ma = n;
            break;
          }
        }
        if (!b) throw 0;
        r.writeHead(200, {
          'content-type': LOAI[duoi] ?? 'application/octet-stream',
          'content-length': b.length,
          'cache-control': /\/src\/|style-/.test(u)
            ? 'public, max-age=31536000, immutable'
            : duoi === 'html'
              ? 'no-cache'
              : 'public, max-age=604800, stale-while-revalidate=86400',
          vary: 'accept-encoding',
          ...(ma ? { 'content-encoding': ma } : {}),
        });
        r.end(b);
      } catch {
        r.writeHead(404);
        r.end();
      }
    });
  await new Promise((ok) => s.listen(0, '127.0.0.1', ok));
  return { dia: `http://127.0.0.1:${s.address().port}/`, dong: () => s.close() };
}
