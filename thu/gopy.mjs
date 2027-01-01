// node gopy.mjs : bốn góp ý của người chơi thử. Ba màn đầu Chiếm Thành quân địch đợi mình ra tay; sang trại bạn không
// ai đứng trên luống; trại vắng chủ có mẩu giấy; tab "Hôm nay" có lối vào các trò.
import { moTrinhDuyet, moGame, RA } from './trinhduyet.mjs';
import * as T from './maytro.mjs';
let sai = 0;
const dung = (dk, ten) => {
  console.log(dk ? 'đạt ' : 'SAI ', ten);
  if (!dk) sai++;
};
{
  const { E } = T.chiemThanh(),
    dich = (s) => s.lanes.some((l) => s.towers[l.fromId]?.owner === s.enemyFaction);
  for (const m of [1, 2, 3, 4]) {
    const s = E.createGameState(m, { playerFaction: E.FACTIONS[0], variant: 0, suc: 1 }),
      cua = () => s.towers.filter((t) => t.owner === s.playerFaction).length,
      dau = cua();
    let gui = 0;
    for (let t = 0; t < 24 * 30; t++) {
      E.stepGame(s, 1 / 30);
      gui ||= dich(s) ? s.elapsed : 0;
    }
    if (m < 4) dung(!gui && cua() === dau, `Chiếm Thành màn ${m}: ngồi đọc luật 24 giây chưa bị đánh`);
    else dung(gui > 0, `Chiếm Thành màn 4: quân địch ra quân sau ${gui.toFixed(1)} giây`);
    if (m === 1) {
      for (let t = 0; t < 12 * 30; t++) {
        E.stepGame(s, 1 / 30);
        gui ||= dich(s) ? s.elapsed : 0;
      }
      dung(gui > 24, `quá 25 giây thì Ron cũng ra quân (giây ${gui.toFixed(1)})`);
    }
  }
}
const br = await moTrinhDuyet(),
  { page: p, loi, dong } = await moGame(br, { q: '?dung=1&canh=0' });
await p.evaluate(() => {
  const T = window.trai,
    S = T.S,
    R = T.R;
  S.t = 0.4;
  S.gap = true;
  for (let i = 0; i < R.STORY.length; i++) {
    S.story = i;
    S.order = R.STORY[i];
    for (const [g, m] of Object.entries(S.order.need)) S.bag[g] = m;
    R.deliver(S);
  }
  S.story = R.STORY.length;
  for (const k in S.kim) S.kim[k] = 0;
  T.applyStage(false);
  T.step(60);
  T.thaMay();
});
const xau = [],
  giay = [];
for (let i = 0; i < 4; i++)
  for (let l = 0; l < 3; l++) {
    /* mọi người đang đi dở qua giữa trại mình thì mình bước vào lửa */
    await p.evaluate(async (q) => {
      const T = window.trai;
      for (const m of T.folk.all)
        if (m.on) {
          m.x = [6, 2, 6, 5][q];
          m.z = [0, 0, 4, 4][q];
          m.way = [[m.x + 3, m.z]];
        }
      const B = T.BB.BAN_THU[q];
      T.thamBan.ds = null;
      await T.thamBan.sang({ uid: B.uid, ten: B.ten, nha: B.nha, cap: B.cap, loi: B.loi, giay: B.giay });
    }, i);
    const r = await p.evaluate(() => {
      const T = window.trai,
        xem = (luc) =>
          T.folk.all
            .filter((m) => m.on && T.field.at(m.x, m.z) >= 0)
            .map((m) => `${m.ten} ở trại ${T.khach.ban.ten} ${luc}`),
        ra = xem('lúc vừa sang');
      T.step(30);
      return [...ra, ...xem('nửa giây sau')];
    });
    xau.push(...r);
    await p.waitForTimeout(1700);
    if (!l) {
      giay.push(
        await p.evaluate(() => {
          const T = window.trai;
          return [
            T.khach.ban.ten,
            document.querySelector('#hint').textContent,
            !!document.querySelector('#hint.on'),
            T.folk.all
              .filter((m) => m.on)
              .map((m) => m.ten)
              .join(' '),
          ];
        }),
      );
      await p.screenshot({ path: `${RA}/gopy-tham-${i}.jpg`, quality: 80, type: 'jpeg' });
    }
    await p.evaluate(() => window.trai.thamBan.ve());
  }
dung(!xau.length, `sang trại bạn 12 lần không ai đứng trên luống ${xau.join('; ')}`);
for (const [ten, chu, hien, ai] of giay)
  dung(
    ten === 'Neville' ? /neville/.test(ai) : hien && chu.startsWith(`Mẩu giấy ${ten}`),
    `trại ${ten}: ${ten === 'Neville' ? 'Neville ra đón' : chu}`,
  );
await p.evaluate(() => window.trai.soTrai.mo('nay'));
await p.waitForTimeout(500);
const lo = p.locator('#sheet [data-di="sao:"]');
dung((await lo.count()) === 1, 'tab Hôm nay có lối vào các trò');
await p.screenshot({ path: `${RA}/gopy-so.jpg`, quality: 80, type: 'jpeg' });
if (await lo.count()) {
  await p.locator('details[data-ngan=tuan]>summary').click();
  await lo.click();
  await p.waitForTimeout(500);
  dung(await p.evaluate(() => document.querySelector('#sheet').open), 'chạm vào thì mở danh sách trò');
  await p.screenshot({ path: `${RA}/gopy-tro.jpg`, quality: 80, type: 'jpeg' });
}
dung(!loi.length, `không lỗi trang ${loi[0] ?? ''}`);
await dong?.();
await br.close();
console.log(sai ? `HỎNG ${sai}` : 'sạch');
process.exit(sai ? 1 : 0);
