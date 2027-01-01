// node suau-may.mjs : bấm Xong ở khay Xây thì máy quay về đúng chỗ cũ; nhà mua ở cửa hàng đặt xong cũng vậy; la bàn
// hiện khi kéo xa và đưa về giữa trại.
import { moTrinhDuyet, moGame } from './trinhduyet.mjs';
let hong = 0;
const la = (t, d, x = '') => {
    hong += !d;
    console.log(`${d ? 'đạt ' : 'SAI '} ${t} ${x}`);
  },
  b = await moTrinhDuyet();
for (const [w, h] of [
  [390, 844],
  [320, 568],
  [844, 390],
  [1366, 768],
]) {
  const { page: p, loi, dong } = await moGame(b, { w, h }),
    cho = () =>
      p.evaluate(() => {
        const v = trai.view;
        return [v.pan.x, v.pan.z, v.zoom, v.gocDich].map((x) => +x.toFixed(4));
      }),
    gan = (a, c) => a.every((x, i) => Math.abs(x - c[i]) < 0.002);
  await p.evaluate(async () => {
    const { S, R } = trai;
    S.gap = S.mo = true;
    S.phep.hoc = true;
    S.stage = 5;
    S.story = R.STORY.length;
    for (const k in S.kim) S.kim[k] = 0;
    S.xu = 9e5;
    S.capGiu = 40;
    S.cu = { ...(S.cu ?? {}), cap: 40 };
    S.order = { who: 'molly', need: { sua: 99 }, say: 'thử' };
    R.datDuCap(() => true);
    trai.bay();
    await trai.taiHet();
    trai.view.zoom = 1.4;
    trai.view.pan.set(1.5, 0, 2);
    trai.step(60);
  });
  const a = await cho();
  await p.click('#xay');
  await p.evaluate(() => {
    trai.step(10);
    trai.view.pan.set(-4, 0, -3);
    trai.view.zoom = 1.9;
    trai.step(10);
    trai.xay.lay('den');
    trai.step(5);
    trai.xay.dat();
    trai.xay.cam && trai.xay.huy();
    trai.step(5);
  });
  await p.waitForTimeout(450);
  await p.click('#xongXay');
  await p.evaluate(() => trai.step(60));
  const c = await cho();
  la(`${w}: Xong thì về đúng chỗ và độ phóng cũ`, gan(a, c), `${a} rồi ${c}`);
  /* nhà mua ở cửa hàng */
  const m = await p.evaluate(() => {
    const { R, S, K } = trai;
    const k = R.NHA_MUA.find((q) => !R.soMon(S, q));
    trai.cuaHang.g.lay(k);
    trai.step(5);
    const o = R.choGan(S, k, [-14, -10]) ?? trai.xay.cam?.o;
    if (!trai.xay.cam) return `không cầm được ${k}`;
    trai.xay.lay(k, o);
    trai.view.pan.set(-6, 0, -5);
    trai.view.zoom = 1.1;
    trai.step(5);
    trai.xay.dat(true);
    trai.step(5);
    return R.soMon(S, k) ? k : `chưa đặt được ${k} ${trai.xay.cam?.loi}`;
  });
  await p.waitForTimeout(1300);
  await p.evaluate(() => trai.step(60));
  const d = await cho();
  la(`${w}: đặt nhà mua ở cửa hàng xong thì về chỗ cũ`, gan(a, d) && !/ /.test(m), `${m} ${d}`);
  await p.waitForTimeout(400);
  await p.evaluate(() => {
    trai.xay.on && trai.xay.xong();
    trai.step(40);
  });
  la(`${w}: rồi bấm Xong vẫn ở đó`, gan(a, await cho()));
  /* la bàn */
  const an = () =>
    p.evaluate(() => {
      trai.step(2);
      return document.querySelector('#laBan').hidden;
    });
  la(`${w}: gần giữa thì la bàn ẩn`, await an());
  await p.evaluate(() => {
    trai.view.pan.set(-8, 0, 4);
    trai.view.zoom = 2.2;
    trai.step(5);
  });
  la(`${w}: kéo xa thì la bàn hiện`, !(await an()));
  la(
    `${w}: la bàn không đè nút khác, không tràn`,
    await p.evaluate(() => {
      const r = [...document.querySelectorAll('header > *')]
          .map((e) => e.getBoundingClientRect())
          .filter((q) => q.width),
        q = document.querySelector('#laBan').getBoundingClientRect();
      return (
        q.width >= 36 &&
        q.height >= 44 &&
        q.right <= innerWidth &&
        r.every((a, i) => r.every((c, j) => j <= i || a.right <= c.left + 1 || a.bottom <= c.top + 1))
      );
    }),
  );
  await p.click('#laBan');
  await p.evaluate(() => trai.step(40));
  const e = await cho();
  la(`${w}: bấm la bàn là về giữa trại`, Math.hypot(e[0], e[1]) < 3 && e[3] === 0 && (await an()), e.join());
  /* đang lướt mà chạm thì thôi */
  await p.evaluate(() => {
    trai.view.pan.set(-8, 0, 4);
    trai.view.zoom = 2.2;
    trai.step(3);
  });
  await p.click('#laBan');
  const f = await p.evaluate(() => {
    trai.step(4);
    document.querySelector('canvas').dispatchEvent(new PointerEvent('pointercancel', { pointerId: 9 }));
    document.querySelector('canvas').dispatchEvent(new WheelEvent('wheel', { deltaY: 0, cancelable: true }));
    const x = trai.view.pan.x;
    trai.step(20);
    return [x, trai.view.pan.x];
  });
  la(`${w}: chạm vào là máy quay thôi lướt`, f[0] === f[1] && f[0] < -0.5, f.join());
  la(`${w}: không lỗi`, !loi.filter((x) => !/404/.test(x)).length, loi.join());
  await dong();
}
await b.close();
console.log(hong ? `HỎNG ${hong} chỗ` : 'đạt hết');
process.exit(hong ? 1 : 0);
