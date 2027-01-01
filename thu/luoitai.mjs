// node luoitai.mjs : chỉ tải khi cần. Trại mới chỉ có hình nhà và vườn; cầm món thuộc bộ chưa tải thì đợi rồi hiện ra;
// mất mạng giữa chừng thì báo và bấm lại được; ai về nhà mới tải dáng của người đó.
import { moTrinhDuyet, moGame, song } from './trinhduyet.mjs';
let sai = 0;
const dung = (dk, ten) => {
    if (!dk) {
      sai++;
      console.log('SAI', ten);
    }
  },
  b = await moTrinhDuyet();
await song(
  [
    ['dt', 390, 844],
    ['pc', 1280, 720],
  ],
  2,
  async ([k, w, h]) => {
    const { page: p, loi, dong } = await moGame(b, { w, h }),
      L = await p.evaluate(() => performance.getEntriesByType('resource').map((r) => r.name));
    p.on('request', (r) => L.push(r.url()));
    const T = (f, a) => p.evaluate(f, a),
      bo = async () => [...new Set(L.map((u) => u.match(/assets\/(\w+)\/luoi/)?.[1]).filter(Boolean))].sort().join(),
      dang = (ten) => L.some((u) => new RegExp(`assets/(di|viec|vui|ngoi)-${ten}\\.webp$`).test(u));
    await p.waitForTimeout(2500);
    dung((await bo()) === 'nha,vuon', `${k} trại mới tải ${await bo()}`);
    dung(!dang('\\w+'), `${k} chưa tải dáng của người chưa về`);
    await T(() => {
      const { S } = window.trai;
      S.gap = S.mo = true;
      S.co.coden = 1;
      S.co.duhe = 1;
      window.trai.xay.open();
    });
    await p.waitForTimeout(300);
    /* mất mạng: bấm món, máy báo, có mạng bấm lại thì được */
    let chan = true;
    await p.route(/hoimua\/(mau|noi|mat)/, (r) => (chan ? r.abort() : r.continue()));
    await T(() => window.trai.xay.lay('duhe'));
    await p
      .waitForFunction(() => /Mạng chậm/.test(document.querySelector('#hint').textContent), null, { timeout: 9000 })
      .catch(() => dung(false, `${k} báo mạng chậm`));
    dung(await T(() => !window.trai.xay.cam), `${k} chưa cầm khi thiếu hình`);
    chan = false;
    await T(() => window.trai.xay.lay('duhe'));
    await p
      .waitForFunction(() => window.trai.xay.cam?.k === 'duhe', null, { timeout: 9000 })
      .catch(() => dung(false, `${k} bấm lại thì cầm được`));
    await T(() => {
      const { xay } = window.trai;
      xay.huy();
      xay.lay('coden');
    });
    await p
      .waitForFunction(() => window.trai.xay.cam?.k === 'coden', null, { timeout: 9000 })
      .catch(() => dung(false, `${k} cầm cột đèn`));
    await T(() => {
      window.trai.xay.dat();
      window.trai.step(4);
    });
    dung(
      await T(() => window.trai.S.do.some((o) => o.k === 'coden') && window.trai.vuon.im.coden?.list[0].count === 1),
      `${k} cột đèn hiện trong sân`,
    );
    /* món tự mọc trong sân lúc hình chưa tải: hiện ra khi tải xong */
    await T(() => {
      const { S, R, bay } = window.trai;
      window.trai.xay.close();
      R.datGan(S, 'kebanh', [3, -2]);
      bay();
      window.trai.step(2);
    });
    await p
      .waitForFunction(() => window.trai.vuon.im.kebanh?.list[0].count === 1, null, { timeout: 9000 })
      .catch(() => dung(false, `${k} kệ bánh tự hiện`));
    /* Arthur về nhà thì dáng đi của Arthur mới tải */
    await T(() => {
      const g = window.trai;
      g.S.stage = 2;
      g.applyStage(false);
    });
    for (let i = 0; i < 40 && !dang('arthur'); i++) await p.waitForTimeout(150);
    dung(dang('arthur'), `${k} tải dáng Arthur`);
    dung(!dang('hagrid'), `${k} chưa tải dáng Hagrid`);
    dung(!L.some((u) => /trangtri\/|moccap\/|lon\d\/|cuoi\//.test(u)), `${k} không tải thừa bộ nào`);
    const la = loi.filter((x) => !/ERR_FAILED/.test(x));
    dung(!la.length, `${k} lỗi: ${la.join(' ')}`);
    await dong();
  },
);
await b.close();
console.log(sai ? `${sai} chỗ sai` : 'chỉ tải khi cần, mất mạng vẫn chơi tiếp');
process.exit(sai ? 1 : 0);
