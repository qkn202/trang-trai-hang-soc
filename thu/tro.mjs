// node tro.mjs [khóa trò,...] : từ trại vào từng trò, giả thắng, nhận quà, quay ra. Bốn trò cùng lúc, bước nào quá 8
// giây là báo hỏng.
import { moTrinhDuyet, moGame, RA, song } from './trinhduyet.mjs';
import { TRO, DS } from '../src/luattro.js';
const b = await moTrinhDuyet(),
  ds = process.argv[2]?.split(',') ?? DS;
let hong = 0;
await song(ds, 4, async (id) => {
  const T = TRO[id],
    { page: p, loi, dong } = await moGame(b, { q: '?canh=0' }),
    t = (s) => p.screenshot({ path: `${RA}tro-${T.tep}-${s}.png` });
  p.setDefaultTimeout(8000);
  try {
    // ngày được chọn sao cho trò này là trò được mời, để bấm đúng chiếc ghim của nó
    await p.evaluate(
      ({ i, ds }) => {
        const s = trai.S;
        s.gap = true;
        s.mo = true;
        for (const k in s.kim) s.kim[k] = 0;
        s.cuoi = { b: 1, tu: 1, gop: {} };
        s.story = 16;
        /* Fleur đã tới ở, Harry và Luna đã bày trò */
        s.stats.harvests = 9;
        /* qua phần dạy gặt lúa rồi, không thì bàn tay chỉ dẫn hiện trước và lời mời phải nhường */
        s.day = ds.length + i;
        trai.applyStage?.(false);
      },
      { i: DS.indexOf(id), ds: DS },
    );
    const g = p.locator(`.pin[aria-label="Trò ${T.ten}"]`);
    await g.waitFor({ state: 'visible' });
    if (id === ds[0]) await t('trai');
    await g.click();
    await p.waitForSelector('#sheet .go');
    await p.waitForTimeout(250);
    await t('moi');
    await p.click('#sheet .go');
    await p.waitForSelector('#tro.xong');
    await p.waitForTimeout(1500);
    await t('choi');
    const f = p.frames().find((x) => x.url().includes(`tro/${T.tep}`));
    const ma = await p.evaluate('trai.tro.ma');
    await f.evaluate(
      ({ id, token }) =>
        parent.postMessage(
          {
            channel: 'hs-bonus-arcade',
            gameId: id,
            token,
            type: 'victory',
            runId: 'thu_1',
            stage: 1,
            score: 500,
            combo: 3,
          },
          '*',
        ),
      { id, token: ma },
    );
    await p.waitForFunction((id) => trai.S.tro.rec[id]?.xong === 1, id);
    const q = await p.evaluate('JSON.stringify([trai.S.giup, trai.S.tro.qua, trai.S.tro.moi])');
    await p.click('#tro [data-k=ve]');
    await p.waitForFunction("document.querySelector('#tro').hidden");
    console.log(T.ten, q, loi.length ? `LỖI ${loi.join(' | ').slice(0, 300)}` : 'sạch lỗi');
    if (loi.length) hong += 1;
    if (id === ds[0]) {
      await p.click('#kimBtn');
      await p.waitForTimeout(350);
      await t('ds');
    }
  } catch (e) {
    hong += 1;
    await t('hong').catch(() => 0);
    console.log(T.ten, 'HỎNG', String(e).split('\n')[0]);
  }
  await dong();
});
await b.close();
process.exit(hong ? 1 : 0);
