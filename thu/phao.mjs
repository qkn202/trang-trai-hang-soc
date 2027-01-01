// node phao.mjs : chạm vào mọi loại món đặc biệt trong trại, rồi bắn hộp pháo hoa ở bậc 1, 3, 5, 6. Chụp liên tiếp để
// soi.
import { moTrinhDuyet, moGame, RA, song } from './trinhduyet.mjs';
const b = await moTrinhDuyet(),
  loi = [];
await song(
  [
    [25, 390, 844, 'dt1'],
    [240, 1280, 720, 'pc3'],
    [1000, 844, 390, 'ngang5'],
    [2000, 390, 844, 'dt6'],
  ],
  2,
  async ([sao, w, h, k]) => {
    const { page: p, loi: L, dong } = await moGame(b, { w, h, q: '?canh=0&cap=5' });
    p.setDefaultTimeout(9000);
    try {
      await p.evaluate((n) => {
        const { S, R } = trai;
        S.gap = true;
        S.mo = true;
        S.story = R.STORY.length;
        S.stage = 5;
        for (const q in S.kim) S.kim[q] = 0;
        S.order = { ...R.EXTRA[0], need: { banhbi: 60 } };
        S.stats.harvests = 9;
        const DS = [
          'screw_jam',
          'hogwarts_conquest',
          'block_blast',
          'pvz',
          'spot_diff',
          'sudoku',
          'blocks',
          'magic_coloring',
        ];
        S.tro = { rec: {}, ngay: 0, qua: 0, moi: false, ky: [] };
        let con = n;
        for (const id of DS) {
          const x = Math.min(150, Math.ceil(con / 3));
          if (!x) break;
          S.tro.rec[id] = { xong: x, diem: 1, chuoi: 1, sao: '3'.repeat(x) };
          con -= x * 3;
        }
        S.nang = { lo: 1 };
        S.t = 0.4;
        R.datGan(S, 'phaohoa', [3, 9]);
        R.datGan(S, 'conghoa', [7, 8]);
        R.datGan(S, 'kebanh', [6, 5]);
        trai.applyStage?.(false);
      }, sao);
      await p.evaluate('trai.dayDu');
      await p.evaluate('trai.bay?.()');
      await p.waitForTimeout(600);
      const cham = async (mon) => {
        const v = await p.evaluate((m) => {
          const o = trai.S.do.find((q) => q.k === m);
          const [x, z] = trai.R.center(trai.R.ITEMS[m], o);
          return trai.toScreen(x, 0.8, z);
        }, mon);
        await p.mouse.click(...v);
      };
      if (k === 'pc3')
        for (const [mon, chu] of [
          ['conghoa', /Hội/],
          ['kebanh', /Sửa sang/],
        ]) {
          await cham(mon);
          await p.waitForTimeout(400);
          const t = await p.evaluate(() =>
            document.querySelector('#sheet').open ? document.querySelector('#sheet').textContent : '',
          );
          if (!chu.test(t)) loi.push(`chạm ${mon}: "${t.slice(0, 60)}"`);
          await p.keyboard.press('Escape');
          await p.waitForTimeout(200);
        }
      await cham('phaohoa');
      for (const [i, t] of [900, 1500, 1500, 1500, 1700, 1900, 1900, 1900, 1900, 1900].entries()) {
        await p.waitForTimeout(t);
        await p.screenshot({ path: `${RA}phao-${k}-${i}.png` });
      }
      await p.waitForFunction(() => !document.body.classList.contains('xemPhao'), null, { timeout: 60000 });
      await p.waitForTimeout(1500);
      await p.screenshot({ path: `${RA}phao-${k}-het.png` });
    } catch (e) {
      loi.push(`${k} ${String(e).slice(0, 200)}`);
      await p.screenshot({ path: `${RA}phao-${k}-hong.png` }).catch(() => 0);
    }
    if (L.length) loi.push(k + L.join(' | ').slice(0, 400));
    await dong();
  },
);
await b.close();
console.log(loi.length ? loi.join('\n') : 'sạch');
process.exit(loi.length ? 1 : 0);
