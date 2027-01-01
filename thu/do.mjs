// node do.mjs : ngón tay chạm thật (CDP) và thời gian mỗi khung hình.
import { moTrinhDuyet, moGame } from './trinhduyet.mjs';
const b = await moTrinhDuyet();
{
  const { page: p, loi, dong } = await moGame(b, { q: '?canh=0' }),
    c = await p.context().newCDPSession(p);
  await p.waitForTimeout(500);
  const P = await p.evaluate(() =>
      trai.S.plots.flatMap((q, i) =>
        q.crop && q.g >= 1
          ? [
              [
                [-0.95, -0.75],
                [0.95, -0.4],
                [-0.95, 0.1],
                [0.95, 0.5],
                [-0.95, 0.95],
              ].map(([a, d]) => trai.toScreen(trai.field.plots[i].x + a, 0.3, trai.field.plots[i].z + d)),
            ]
          : [],
      ),
    ),
    T = (type, q) => c.send('Input.dispatchTouchEvent', { type, touchPoints: q ? [{ x: q[0], y: q[1] }] : [] });
  for (const L of P) {
    await T('touchStart', L[0]);
    for (let i = 1; i < L.length; i++)
      for (let k = 1; k <= 5; k++)
        await T(
          'touchMove',
          L[i - 1].map((v, j) => v + ((L[i][j] - v) * k) / 5),
        );
    await T('touchEnd');
    await p.waitForTimeout(250);
  }
  await p.waitForTimeout(500);
  console.log(
    'quét bằng ngón tay:',
    await p.evaluate(() => `gặt ${trai.S.stats.harvests} luống, ${trai.S.bag.lua} lúa, trang cuộn ${scrollY}`),
    loi.length ? loi.join('|') : 'sạch lỗi',
  );
  await dong();
}
for (const [ten, w, h, dpr] of [
  ['máy tính 2x', 1280, 800, 2],
  ['điện thoại', 390, 844, 2],
]) {
  const { page: p, dong } = await moGame(b, { w, h, dpr });
  const t = await p.evaluate(() => performance.now());
  console.log(
    ten,
    'vào game sau',
    Math.round(t),
    'ms;',
    await p.evaluate(() => {
      const g = trai,
        gl = document.querySelector('#view').getContext('webgl2'),
        px = new Uint8Array(4),
        O = [];
      for (const [st, gio] of [
        [2, 0.3],
        [4, 0.86],
      ]) {
        g.S.stage = st;
        g.applyStage(false);
        g.S.t = gio;
        g.step(12);
        const T = [];
        for (let i = 0; i < 80; i++) {
          const a = performance.now();
          g.step(1);
          gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
          T.push(performance.now() - a);
        }
        T.sort((a, c) => a - c);
        O.push(
          `${gio < 0.5 ? 'ngày' : 'đêm tiệc'} ${T[40].toFixed(1)} ms (chậm nhất 5%: ${T[76].toFixed(1)}), ${g.info().calls} lệnh vẽ, ${Math.round(g.info().triangles / 1000)}k tam giác`,
        );
      }
      return O.join('; ');
    }),
  );
  await dong();
}
await b.close();
