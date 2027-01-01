// node goi.mjs : đóng gói rồi thử chính bản gói: không thiếu tệp nào, mọi bộ hình và mười một trò mở được, đo thời gian
// vào trại trên mạng giả lập và giữ trong ngân sách.
import { execFile, execFileSync } from 'node:child_process';
import { chromium } from '@playwright/test';
import { phucVu } from './phucvu.mjs';
const G = new URL('..', import.meta.url).pathname;
console.log(
  execFileSync('node', [`${G}dong-goi.mjs`], { encoding: 'utf8' })
    .trim()
    .split('\n')
    .at(-1)
    .replace(G, ''),
);
const may = await phucVu(`${G}goi/`),
  loi = [];
const br = await chromium.launch({ channel: 'chrome', args: ['--no-first-run'] }),
  VAO = 'window.trai?.S && document.querySelector("#boot").classList.contains("gone")';
/* 1. mọi tệp, mọi bộ hình, mười một trò */
const du = async () => {
  const c = await br.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true }),
    p = await c.newPage();
  p.on('response', (r) => {
    if (r.status() >= 400) loi.push(`${r.status()} ${r.url().replace(may.dia, '')}`);
  });
  p.on('pageerror', (e) => loi.push(String(e.stack).slice(0, 260)));
  p.on('console', (m) => {
    if (m.type() === 'error') loi.push(m.text().slice(0, 200));
  });
  await p.goto(`${may.dia}?dung=1`);
  await p.waitForFunction(VAO, null, { timeout: 30000 });
  await p.evaluate(async () => {
    const T = window.trai,
      S = T.S,
      R = T.R;
    S.gap = true;
    S.story = R.STORY.length;
    for (const k in S.kim) S.kim[k] = 0;
    S.cuoi = { b: 1, tu: 1, gop: {} };
    S.stage = 5;
    S.mo = true;
    S.order = { ...R.EXTRA[0] };
    S.capNhan = 1;
    await T.dayDu;
    await T.dangDu;
    await T.taiHet();
    T.applyStage(false);
    T.bay();
    T.step(5);
  });
  for (const id of await p.evaluate(() => Object.keys(window.trai.tro.DS ?? window.trai.TRO))) {
    await p.evaluate((k) => window.trai.tro.vao(k, 1), id);
    const f = await (await p.waitForSelector('#tro iframe', { timeout: 9000 })).contentFrame();
    await p
      .waitForFunction(
        () => document.querySelector('#tro').classList.contains('xong') || document.querySelector('#tro .xong'),
        null,
        { timeout: 12000 },
      )
      .catch(() => loi.push(`trò ${id} không mở được`));
    void f;
    await p.waitForTimeout(250);
    await p.evaluate(() => window.trai.tro.dong());
    await p.waitForTimeout(150);
  }
  await c.close();
};
/* 2. thời gian vào trại */
const MANG = [
  ['nhanh', null, 1, 1200],
  ['4G, máy yếu', { latency: 60, downloadThroughput: 9e6 / 8, uploadThroughput: 3e6 / 8 }, 4, 3900],
  ['3G', { latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 7.5e5 / 8 }, 2, 13500],
];
const do_ = async ([ten, m, cpu, tran]) => {
  const c = await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true }),
    p = await c.newPage(),
    k = await c.newCDPSession(p);
  let n = 0;
  k.on('Network.loadingFinished', (e) => {
    n += e.encodedDataLength;
  });
  await k.send('Network.enable');
  if (m) await k.send('Network.emulateNetworkConditions', { offline: false, ...m });
  if (cpu > 1) await k.send('Emulation.setCPUThrottlingRate', { rate: cpu });
  const t = performance.now();
  await p.goto(may.dia, { waitUntil: 'commit' });
  let ve = 0;
  await p
    .waitForFunction(() => performance.getEntriesByName('first-contentful-paint').length, null, { timeout: 40000 })
    .then(() => {
      ve = performance.now() - t;
    });
  await p.waitForFunction(VAO, null, { timeout: 60000 });
  const ms = performance.now() - t;
  console.log(
    `${ten.padEnd(12)} thấy chữ ${(ve / 1000).toFixed(1)} giây, vào trại ${(ms / 1000).toFixed(1)} giây, tải ${(n / 1048576).toFixed(1)} MB`,
  );
  if (ms > tran) loi.push(`${ten}: ${Math.round(ms)} ms, quá ${tran}`);
  await c.close();
};
await du();
for (const m of MANG) await do_(m);
await br.close();
/* 3. đi qua mọi chỗ nạp tệp muộn (làng Hogsmeade, Hội Tết, mùa đông) và so mã nguồn với gói: thu/goi404.mjs */
{
  /* không dùng lệnh chờ đồng bộ: máy phục vụ gói chạy ngay trong tiến trình này */
  const [ma, ra] = await new Promise((ok) =>
    execFile(
      'node',
      [`${G}thu/goi404.mjs`],
      { env: { ...process.env, DIA: `${may.dia}index.html` }, encoding: 'utf8', maxBuffer: 1 << 24 },
      (e, a, b) => ok([e ? (e.code ?? 1) : 0, `${a ?? ''}${b ?? ''}`.trim().split('\n')]),
    ),
  );
  console.log(`   goi404: ${ra.at(-1)}`);
  if (ma) loi.push(...ra.slice(-8).map((d) => `goi404: ${d.slice(0, 200)}`));
}
may.dong();
console.log(loi.length ? `HỎNG\n${[...new Set(loi)].slice(0, 12).join('\n')}` : 'sạch');
process.exit(loi.length ? 1 : 0);
