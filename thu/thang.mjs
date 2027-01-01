// node thang.mjs [khóa trò,...] : bảng thắng thật của từng trò khi mở từ trại (điện thoại, máy tính), chụp ba khung để
// soi hiệu ứng.
import { moTrinhDuyet, moGame, RA, song } from './trinhduyet.mjs';
import { TRO, DS } from '../src/luattro.js';
const b = await moTrinhDuyet(),
  ds = process.argv[2]?.split(',') ?? DS;
let hong = 0;
await song(
  ds.flatMap((id) => [
    [id, 390, 844, 'dt'],
    [id, 1280, 720, 'pc'],
  ]),
  4,
  async ([id, w, h, k]) => {
    const T = TRO[id],
      { page: p, loi, dong } = await moGame(b, { w, h, q: '?canh=0' });
    p.setDefaultTimeout(9000);
    await p.addInitScript(() => {
      let v;
      Object.defineProperty(window, 'HSKit', {
        configurable: true,
        get: () => v,
        set: (x) => {
          const tao = x.create;
          v = { ...x, create: (g) => (window.__kit = tao(g)) };
        },
      });
    });
    try {
      await p.evaluate(
        ({ id }) => {
          const s = trai.S;
          s.gap = true;
          s.mo = true;
          for (const q in s.kim) s.kim[q] = 0;
          s.cuoi = { b: 1, tu: 1, gop: {} };
          s.story = 16;
          trai.applyStage?.(false);
          trai.tro.moi(id);
        },
        { id },
      );
      await p.click('#sheet .go');
      await p.waitForSelector('#tro.xong');
      await p.waitForTimeout(1200);
      const f = p.frames().find((x) => x.url().includes(`tro/${T.tep}`));
      await f.evaluate(() =>
        __kit.win({
          score: 1240,
          combo: 7,
          sao: [1, 0],
          stats: [
            ['Điểm', '1.240'],
            ['Thời gian', '1:24'],
            ['Chuỗi', '×7'],
          ],
        }),
      );
      for (const t of [350, 700, 1500]) {
        await p.waitForTimeout(t);
        await p.screenshot({ path: `${RA}thang-${T.tep}-${k}-${t}.png` });
      }
      console.log(id, k, loi.length ? loi.join(' | ').slice(0, 300) : 'sạch lỗi');
    } catch (e) {
      hong++;
      console.log(id, k, 'HỎNG', String(e).slice(0, 300));
    }
    await dong();
  },
);
/* khung ngang và bản đồ màn */
for (const [w, h, k] of [
  [844, 390, 'ngang'],
  [320, 568, 'nho'],
  [390, 844, 'dt'],
  [1280, 720, 'pc'],
]) {
  const { page: p, loi, dong } = await moGame(b, { w, h, q: '?canh=0' });
  p.setDefaultTimeout(9000);
  await p.addInitScript(() => {
    let v;
    Object.defineProperty(window, 'HSKit', {
      configurable: true,
      get: () => v,
      set: (x) => {
        const tao = x.create;
        v = { ...x, create: (g) => (window.__kit = tao(g)) };
      },
    });
  });
  await p.evaluate(() => {
    const s = trai.S;
    s.gap = true;
    s.mo = true;
    for (const q in s.kim) s.kim[q] = 0;
    trai.applyStage?.(false);
    trai.tro.moi('block_blast');
    s.tro.rec.block_blast = {
      xong: 41,
      diem: 900,
      chuoi: 5,
      sao: '33213332133313332133323133321333213332231'.slice(0, 41),
    };
    s.tro.rec.pvz = { xong: 7, diem: 1, chuoi: 2 };
    trai.tro.danhSach();
  });
  await p.waitForTimeout(450);
  await p.screenshot({ path: `${RA}sao-ds-${k}.png` });
  await p.click('[data-id=block_blast]');
  await p.waitForTimeout(450);
  await p.screenshot({ path: `${RA}sao-moi-${k}.png` });
  await p.click('#banDo');
  await p.waitForTimeout(450);
  await p.screenshot({ path: `${RA}sao-bando-${k}.png` });
  await p.click('[data-man="33"]');
  await p.waitForSelector('#tro.xong');
  await p.waitForTimeout(1100);
  const f = p.frames().find((x) => x.url().includes('kham-ngoc'));
  const man = await f.evaluate(() => {
    __kit.win({
      score: 5,
      combo: 3,
      sao: [1, 1],
      stats: [
        ['Điểm', '5'],
        ['Hàng đã xóa', '9'],
        ['Chuỗi', '×3'],
      ],
    });
    return __kit.stage;
  });
  await p.waitForTimeout(900);
  await p.screenshot({ path: `${RA}sao-thang-${k}.png` });
  const r = await p.evaluate(() => trai.S.tro.rec.block_blast);
  if (man !== 33 || r.sao[32] !== '3' || r.xong !== 41 || r.sao.length !== 41 || loi.length) {
    hong++;
    console.log('SAI bản đồ', k, man, JSON.stringify(r), loi.join('|').slice(0, 300));
  }
  await dong();
}
await b.close();
process.exit(hong ? 1 : 0);
