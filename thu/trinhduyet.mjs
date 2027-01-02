// Dùng chung cho các bài thử: mở game trong Chrome, gom lỗi. Cần `npm run dev` đang chạy ở cổng 5173.
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
export const RA = process.env.RA ?? new URL('./out/', import.meta.url).pathname;
mkdirSync(RA, { recursive: true });
export const DIA =
  process.env.DIA ?? 'http://localhost:5173/game/trang-trai-hang-soc/index.html';
/**
 * Không nối đường báo sửa tệp của Vite: có người sửa tệp trong lúc bài thử đang chạy thì trang không tự nạp lại giữa
 * chừng.
 */
export const moTrinhDuyet = async () => {
  const b = await chromium.launch({ channel: 'chrome', args: ['--no-first-run', '--no-default-browser-check'] }),
    moi = b.newContext.bind(b);
  b.newContext = async (o) => {
    const c = await moi(o);
    await c.routeWebSocket(/^wss?:\/\/localhost:\d+\//, () => {});
    /* LECH_NGAY=8 node <bài> : chạy bài thử như thể hôm nay là tám ngày nữa, để biết bài nào hỏng theo lịch */
    if (+process.env.LECH_NGAY)
      await c.addInitScript((ms) => {
        const D = Date;
        window.Date = class extends D {
          constructor(...a) {
            if (a.length) super(...a);
            else super(D.now() + ms);
          }
          static now() {
            return D.now() + ms;
          }
        };
      }, +process.env.LECH_NGAY * 86_400_000);
    return c;
  };
  return b;
};
/** Trả về { page, loi }: loi là danh sách lỗi gặp phải. */
export async function moGame(b, { w = 390, h = 844, dpr = 1, cham = w < 500, q = '?dung=1', nap = null } = {}) {
  const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, hasTouch: cham }),
    page = await c.newPage(),
    loi = [];
  await page.addInitScript(() => performance.setResourceTimingBufferSize(3000));
  /* mặc định chỉ ghi 250 tệp, bản chạy thử tải nhiều hơn thế */
  if (nap)
    await page.addInitScript((t) => {
      if (!localStorage.getItem('hang-soc-ve-tay-v2')) localStorage.setItem('hang-soc-ve-tay-v2', t);
    }, nap);
  page.on('pageerror', (e) => loi.push(String(e.stack).slice(0, 400)));
  page.on('console', (m) => {
    if (m.type() === 'error') loi.push(m.text().slice(0, 300));
  });
  await page.goto(DIA + q);
  await page.waitForFunction('window.trai?.S', null, { timeout: 25000 });
  await page.waitForFunction(
    "document.querySelector('#boot').classList.contains('gone') && getComputedStyle(document.querySelector('#boot')).opacity === '0'",
    null,
    { timeout: 15000 },
  );
  return { page, loi, dong: () => c.close() };
}
/** Chạy song song tối đa n việc một lúc. */
export async function song(ds, n, viec) {
  const q = [...ds];
  await Promise.all(
    Array.from({ length: n }, async () => {
      while (q.length) await viec(q.shift());
    }),
  );
}
/** Bấm "Bỏ qua" nếu còn đang diễn cảnh. Cảnh tự hết đúng lúc bấm thì thôi, không phải lỗi. */
export const boQua = async (p) => {
  if (await p.evaluate(() => document.body.classList.contains('canh')))
    await p.click('#qua', { timeout: 3000 }).catch(() => {});
  await p.waitForFunction('!document.body.classList.contains("canh")', null, { timeout: 25000 });
};
/** Đợi máy quay đứng hẳn. Máy bận thì khung hình thưa, đợi theo giây là chạm lệch chỗ. */
export const dungMay = (p) =>
  p.evaluate(
    () =>
      new Promise((ok) => {
        let c = trai.cam.position.clone(),
          n = 0;
        const xem = () => {
          n = !trai.view.film && trai.cam.position.distanceTo(c) < 0.0015 ? n + 1 : 0;
          c = trai.cam.position.clone();
          n > 5 ? ok() : requestAnimationFrame(xem);
        };
        xem();
        setTimeout(ok, 12000);
      }),
  );
