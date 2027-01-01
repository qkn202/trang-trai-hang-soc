// node bongbong.mjs : đưa máy quay đi khắp trại ở bốn cỡ màn, soi mọi bong bóng: lời mời cỡ to không đè lên luống
// (người đứng sát luống thì chỉ có cỡ nhỏ trên đầu), không che mặt ai, không hiện khi người mời đang nằm sau thanh giao
// diện, mỗi lúc chỉ một lời mời ở mép.
import { moTrinhDuyet, moGame, song } from './trinhduyet.mjs';
const CO = [
    [390, 844],
    [844, 390],
    [820, 1180],
    [1440, 900],
  ],
  b = await moTrinhDuyet();
let hong = 0;
await song(CO, 2, async ([w, h]) => {
  const { page: p, loi, dong } = await moGame(b, { w, h, cham: w < 900, q: '?cap=16&canh=0&dung=1' });
  const K = await p.evaluate(async () => {
    const t = trai,
      { S, R } = t;
    await t.dayDu;
    S.gap = true;
    S.story = R.STORY.length;
    S.stage = 5;
    for (const k in S.kim) S.kim[k] = 0;
    S.t = 0.35;
    S.ga.trung = 2;
    t.applyStage(false);
    t.bay();
    t.step(3);
    const L = [],
      ra = { hinh: 0, thay: {}, loi: [] },
      V = t.view;
    const moi = (n) => !/^(Thư|Giống|Bác Hagrid|Lấy|Nhặt|Hái|Xén|Đơn chờ)/.test(n);
    for (const z of [0.8, 1, 1.5]) for (let x = -7; x <= 7; x += 2) for (let y = -5; y <= 9; y += 2) L.push([x, y, z]);
    for (const [x, y, z] of L) {
      V.film = null;
      V.zoom = z;
      V.pan.set(x, 0, y);
      t.step(8);
      ra.hinh++;
      const o = t.field.plots.slice(0, S.plots.length).map((q) =>
        [
          [-1, -1],
          [1, -1],
          [1, 1],
          [-1, 1],
          [0, 0],
        ].map(([a, c]) => t.toScreen(q.x + a, 0.3, q.z + c)),
      );
      let mep = 0;
      for (const e of document.querySelectorAll('#pins .pin:not([hidden])')) {
        const ten = e.getAttribute('aria-label'),
          r = e.getBoundingClientRect();
        ra.thay[ten] = (ra.thay[ten] ?? 0) + 1;
        if (!moi(ten)) continue;
        if (e.classList.contains('ngoai')) mep++;
        const cx = (r.left + r.right) / 2,
          cy = (r.top + r.bottom) / 2;
        if (
          !e.classList.contains('nho') &&
          o.some((q) => {
            let k = 0;
            for (let i = 0; i < 4; i++) {
              const [ax, ay] = q[i],
                [bx, by] = q[(i + 1) % 4];
              k += Math.sign((bx - ax) * (cy - ay) - (by - ay) * (cx - ax));
            }
            return Math.abs(k) === 4;
          })
        )
          ra.loi.push(`${ten} nằm trên luống`);
        if (r.left < -2 || r.right > innerWidth + 2 || r.top < -2 || r.bottom > innerHeight + 2)
          ra.loi.push(`${ten} thò ra ngoài màn`);
      }
      if (mep > 1) ra.loi.push(`${mep} lời mời cùng ở mép`);
    }
    return {
      ...ra,
      n: ra.loi.length,
      loi: Object.entries(ra.loi.reduce((a, k) => ({ ...a, [k]: (a[k] ?? 0) + 1 }), {})),
    };
  });
  hong += K.n + loi.length;
  console.log(
    `${w}×${h}: ${K.hinh} khung, ${K.n ? 'HỎNG ' + JSON.stringify(K.loi) : 'được'} ${loi.slice(0, 2).join('|')}\n   thấy ${JSON.stringify(K.thay)}`,
  );
  await dong();
});
await b.close();
console.log(hong ? `HỎNG ${hong}` : 'sạch');
process.exit(hong ? 1 : 0);
