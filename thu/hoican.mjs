// node hoican.mjs : hội cân nông sản. Luật (chăm đủ thì vàng, bỏ mặc thì không có gì) và đường đi trên màn hình.
import { moGame, moTrinhDuyet, RA, song } from './trinhduyet.mjs';
import * as R from '../src/rules.js';
let hong = 0;
const la = (ten, ok, them = '') => {
  if (!ok) hong++;
  console.log(ok ? 'ok  ' : 'SAI ', ten, them);
};
const trai = (mua) => {
  const s = R.newGame(5);
  s.story = R.STORY.length;
  for (s.day = 1; R.seasonOf(s) !== R.SEASONS[mua]; s.day++);
  s.weather = 'nang';
  return s;
};
for (const k of Object.keys(R.CAN)) {
  const mua = R.SEASONS.findIndex((m) => R.hopMua(m, k)),
    s = trai(mua),
    p = s.plots[0];
  s.do.push(
    { k: 'tong', i: p.i + 2, j: p.j - 2, r: 0 },
    { k: 'bunhin', i: p.i + 2, j: p.j - 1, r: 0 },
    { k: 'gieng', i: p.i - 2, j: p.j, r: 0 },
  );
  Object.assign(p, { crop: k, g: 1, soil: 3, last: 'x', nuoc: 1, bua: 1, hurt: false });
  const d = R.diemCan(s, p),
    r = R.harvest(s, 0);
  Object.assign(p, { crop: k, g: 1, soil: 0, last: k, nuoc: 0.1, bua: 0 });
  const e = R.diemCan(s, p);
  la(
    `${k}: chăm đủ thì Vàng (${R.kgCua(k, d)}), bỏ mặc thì không (${R.kgCua(k, e)})`,
    d === 2000 && r.can.huy === 3 && s.can[k] <= R.CAN_MAX && R.huyCua(e) === 0 && s.co.bigiai === 1,
  );
}
{
  const s = trai(2),
    p = s.plots[0];
  Object.assign(p, { crop: 'bi', g: 1, soil: 2, last: 'lua', nuoc: 0.6, bua: 0 });
  la('chăm vừa vừa thì cỡ Đồng', R.huyCua(R.diemCan(s, p)) === 1, String(R.diemCan(s, p)));
  s.can = { bi: 1500 };
  const x = s.xu;
  const r = R.harvest(s, 0);
  la('nhẹ hơn thì kỷ lục giữ nguyên, không có Sickle', s.can.bi === Math.max(1500, r.can.d) && s.xu === x);
}
{
  const s = R.newGame(5);
  Object.assign(s.plots[4], { g: 1 });
  la('chương một chưa cân', R.harvest(s, 4).can === null && !s.can);
}
{
  const a = trai(1),
    b = trai(1);
  for (const s of [a, b]) {
    R.vaoNhipThat(s, Date.UTC(2026, 0, 5));
    Object.assign(s.plots[0], { crop: 'bi', g: 0.01, wet: 1, nuoc: 0, bua: 0 });
  }
  const t0 = a.luc;
  R.denGio(a, t0 + 5 * 3600e3);
  for (let i = 1; i <= 50; i++) R.denGio(b, t0 + (i * 5 * 3600e3) / 50);
  la(
    'tính một lần hay năm mươi lần ra cùng phần tưới',
    Math.abs(a.plots[0].nuoc - b.plots[0].nuoc) < 1e-6 && a.plots[0].nuoc > 0 && a.plots[0].nuoc <= a.plots[0].g + 1e-9,
    `${a.plots[0].nuoc.toFixed(4)} ${b.plots[0].nuoc.toFixed(4)} trên ${a.plots[0].g.toFixed(4)}`,
  );
}
const b = await moTrinhDuyet();
await song(
  [
    ['dt', 390, 844],
    ['pc', 1280, 760],
  ],
  2,
  async ([k, w, h]) => {
    const { page: p, loi, dong } = await moGame(b, { w, h, dpr: 1.5, q: '?cap=5&canh=0' }),
      chup = (n) => p.screenshot({ path: `${RA}hoican-${k}-${n}.png` });
    await p.evaluate(() => {
      const { S, R } = trai;
      S.gap = true;
      S.mo = true;
      S.story = R.STORY.length;
      S.stage = 5;
      for (const x in S.kim) S.kim[x] = 0;
      S.order = { ...R.EXTRA[2] };
      S.vat = { ngay: S.day, nghe: [], vong: [] };
      S.weather = 'nang';
      S.t = 0.4;
      for (S.day = 1; R.seasonOf(S).love !== 'bi'; S.day++);
      S.plots.forEach((q, i) =>
        Object.assign(q, {
          crop: i < 4 ? 'bi' : 'lua',
          g: i === 3 ? 0.5 : 1,
          soil: i ? 3 : 1,
          last: 'dau',
          nuoc: i === 3 ? 0.1 : i ? 1 : 0.3,
          bua: i ? 1 : 0,
          wet: 0.5,
        }),
      );
      trai.applyStage(false);
      trai.bay();
    });
    await p.waitForTimeout(900);
    const gat = async (i) => {
      const o = await p.evaluate((i) => {
        const q = trai.field.plots[i];
        return [
          [-0.8, -0.8],
          [1, -0.9],
          [-1, -0.4],
          [1, -0.1],
          [-1, 0.2],
          [1, 0.5],
          [-1, 0.8],
          [1, 1],
        ].map(([x, z]) => trai.toScreen(q.x + x, 0.5, q.z + z));
      }, i);
      await p.mouse.move(...o[0]);
      await p.mouse.down();
      for (const q of o) await p.mouse.move(q[0], q[1], { steps: 7 });
      await p.mouse.up();
    };
    await gat(0);
    await p.waitForSelector('.pin[aria-label="Bác Hagrid vừa cân"]:not([hidden])', { timeout: 9000 });
    la(`${k}: không tự bật bảng khi vừa gặt`, await p.evaluate("!document.querySelector('#sheet').open"));
    await p.click('.pin[aria-label="Bác Hagrid vừa cân"]');
    await p.waitForSelector('dialog[open] .canr', { timeout: 9000 });
    await p.waitForTimeout(500);
    await chup(1);
    la(
      `${k}: lần cân đầu bác Hagrid tới`,
      (await p.evaluate("document.querySelector('#sheet h2').textContent")) === 'Sổ cân của bác Hagrid',
    );
    await p.click('#sheet .go');
    await p.waitForTimeout(400);
    await gat(1);
    await p.waitForTimeout(1050);
    await chup(2);
    const s = await p.evaluate(() => ({
      can: trai.S.can,
      bi: trai.S.co.bigiai,
      hint: document.querySelector('#hint').textContent,
    }));
    la(`${k}: quả bí chăm kỹ được Vàng và có quà`, s.bi === 1 && s.can.bi >= 1850, JSON.stringify(s));
    {
      const [x, y] = await p.evaluate(() => {
        trai.S.plots[3].wet = 1;
        const q = trai.field.plots[3];
        return trai.toScreen(q.x, 0.4, q.z);
      });
      await p.mouse.click(x, y);
      await p.waitForTimeout(500);
      la(
        `${k}: bấm cây đang lớn thì được mách`,
        /nặng chừng/.test(await p.evaluate("document.querySelector('#hint').textContent")),
        await p.evaluate("document.querySelector('#hint').textContent"),
      );
      await chup(3);
    }
    await p.click('#kimBtn');
    await p.waitForSelector('#soCan');
    await p.waitForTimeout(400);
    await chup(4);
    await p.click('#soCan');
    await p.waitForTimeout(500);
    await chup(5);
    await p.click('#sheet .go');
    await p.evaluate(() => {
      const { S, R } = trai;
      let o = null,
        bd = 99;
      for (let i = -12; i < 10; i++)
        for (let j = -2; j < 12; j++) {
          const d = Math.hypot(i - 6, j - 9),
            q = { i, j, r: 0 };
          if (d < bd && R.canPut(S, 'bigiai', q)) {
            bd = d;
            o = q;
          }
        }
      R.buyItem(S, 'bigiai', o);
      trai.bay();
    });
    await p.waitForTimeout(700);
    await chup(6);
    if (loi.length) {
      hong++;
      console.log(k, loi);
    }
    await dong();
  },
);
await b.close();
console.log(hong ? `${hong} SAI` : 'sạch');
process.exit(hong ? 1 : 0);
