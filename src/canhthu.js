// Cảnh của mấy con vật lạ: người đứng nói chuyện, con vật đứng bên cạnh và làm theo lời. Lời nằm ở thulachu.js.
import { hop } from './canhlang.js';
import { TRUYEN } from './thulachu.js';

export const CANH_THU = {
  async sv(g) {
    const { con, i } = g.thuDien,
      c = TRUYEN[con.id].canh[i],
      { folk } = g,
      T = g.thuLa;
    if (c.dem) g.dem(true);
    const A = [...new Set(c.loi.map(([t]) => t))],
      [x, z] = await hop(g, A, c.o, 17),
      P = A.map((t) => folk.by[t]),
      to = T.to(con.id);
    /* con to đứng cạnh cả nhóm nếu chỗ đó trống, không thì đứng phía trước; con nhỏ luôn đứng ngay trước mặt mọi
       người */
    const x0 = Math.min(...P.map((p) => p.x)),
      x1 = Math.max(...P.map((p) => p.x)),
      [cx, cz] = T.choDien(
        to
          ? [
              [x1 + 1.5, z + 0.3],
              [x0 - 1.5, z + 0.3],
              [x + 0.9, z + 2],
              [x - 0.9, z + 2],
              [x, z + 2.4],
            ]
          : [
              [x + 0.5, z + 1.25],
              [x - 0.6, z + 1.25],
              [x + 0.6, z + 1.8],
              [x, z + 2.2],
            ],
        to,
      );
    if (c.bong) {
      g.rong(cx + 9, cz - 9, cx - 5, cz + 5, 2.4);
      g.snd.gio();
      await g.doi(1.3);
    }
    T.len(con.id, cx, cz, i ? 0 : 1);
    const a = Math.min(x0 - 1, cx - (to ? 1.1 : 0.6)),
      b = Math.max(x1 + 1, cx + (to ? 1.1 : 0.6)),
      xa = Math.max(16.5, Math.min(31, g.daiKhung(b - a)));
    g.quay((a + b) / 2, 1.5, z + (cz - z) * 0.35, xa);
    await g.doi(i ? 0.5 : 1.1);
    for (let k = 0; k <= c.loi.length; k++) {
      if (c.lam?.[k]) {
        T.lam(con.id, c.lam[k]);
        await g.doi(0.55);
      }
      if (k === c.loi.length) break;
      const [t, l] = c.loi[k];
      folk.by[t].wave = 0.5;
      T.nhin(con.id, folk.by[t].x);
      await g.noi(t, l);
    }
    if (c.het === 'tim') {
      g.tim(cx, 2.1, cz);
      T.lam(con.id, 'nay');
      await g.doi(1.2);
    } else await g.doi(0.4);
    if (c.dem) g.dem(false);
  },
};
