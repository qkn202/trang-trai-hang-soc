// Mười bốn cảnh ngắn của Tết Hang Sóc, chạy bằng lời trong truyentet.js. Cô Mai và cụ Aberforth không có hình nên không
// bao giờ đứng trong cảnh.
import { O_NHA } from './rules.js';
import { viecCua } from './tet.js';
import { TRUYEN_TET } from './truyentet.js';
import { hop, ke } from './canhlang.js';

const DO = ['#c8281e', '#f2bc2e', '#ff6a3c', '#fff1d6'],
  XANH = ['#3fd07c', '#8bf5ae', '#eafff0'],
  NHA9 = new Set(['molly', 'arthur', 'bill', 'charlie', 'percy', 'fred', 'george', 'ron', 'ginny']);
/** Người nhà chưa về thì chưa đứng trong cảnh được. */
export const coMat = (s, ai) => !NHA9.has(ai) || s.kim[ai] === O_NHA;
export const loiCanh = (s, i) => {
  const t = TRUYEN_TET[i],
    q = t.ve && viecCua(s, i).thay ? t.ve : t;
  return q.vang && q.canh.some(([t]) => !coMat(s, t)) ? q.vang : q.canh;
};
const go = async (g) => {
  for (let i = 0; i < 3; i++) {
    g.snd.go();
    g.rung(0.16);
    await g.doi(0.24);
  }
};
/** Việc nhỏ xen giữa các câu: số là làm trước câu thứ mấy, cuoi là làm sau câu chót. */
const XEN = {
  0: {
    0: async (g, x, z) => {
      g.no(x + 1.4, 0.4, z + 0.3, ['#8fd3ea', '#d9f2fa'], 24);
      g.snd.splash();
      await g.doi(0.4);
    },
    3: go,
  },
  1: { 0: go, 3: go },
  2: { cuoi: (g, x, z) => g.tim(x, 2.4, z) },
  3: {
    0: async (g, x, z) => {
      g.nem('lua', x, z + 0.8, 5);
      await g.doi(0.5);
    },
  },
  4: {
    0: (g, x, z) => g.de(x + 0.9, z + 1.25),
    2: async (g) => {
      g.snd.be();
      await g.doi(0.5);
    },
  },
  5: {
    0: async (g, x, z) => {
      g.vat('banhchung', x, z + 0.85, true);
      g.snd.go();
      await g.doi(0.6);
    },
  },
  6: {
    0: async (g, x, z) => {
      g.snd.floo();
      g.no(x, 1.3, z - 1.2, XANH, 60);
      await g.doi(0.7);
    },
    cuoi: async (g) => {
      for (let i = 0; i < 9; i++) {
        g.phao(i);
        if (i % 2) g.phao(i + 5);
        await g.doi(0.42);
      }
      await g.doi(1.2);
    },
  },
  7: {
    0: (g, x, z) => g.de(x + 0.2, z + 1.3),
    3: async (g) => {
      g.snd.be();
      await g.doi(0.4);
    },
  },
  8: {
    0: async (g, x, z) => {
      g.vat('nguqua', x, z + 0.95, true);
      await g.doi(0.6);
    },
  },
  9: {
    1: async (g, x, z) => {
      g.no(x, 2.2, z, DO, 40);
      g.snd.phep();
      await g.doi(0.5);
    },
  },
  10: {
    1: async (g, x, z) => {
      g.snd.be();
      g.de(x + 1.4, z + 1.1);
      await g.doi(0.5);
    },
  },
  11: {
    0: (g, x, z) => g.de(x - 1.3, z + 1.1),
    2: async (g, x, z) => {
      if (viecCua(g.S, 11).thay) g.snd.giay();
      else {
        g.snd.chup();
        g.no(x, 1.6, z + 1.2, ['#ffffff', '#fff6cf'], 60);
      }
      await g.doi(0.6);
    },
  },
  12: { cuoi: (g, x, z) => g.tim(x, 2.4, z) },
  13: {
    0: async (g, x, z) => {
      g.vat('canhdao', x, z + 0.9, true);
      await g.doi(0.8);
    },
    cuoi: async (g, x, z) => {
      g.tim(x, 2.5, z);
      await g.doi(0.8);
    },
  },
};
async function dien(g, i) {
  const q = TRUYEN_TET[i],
    L = loiCanh(g.S, i),
    A = [...new Set(L.map(([t]) => t))],
    xen = XEN[i] ?? {};
  if (q.dem || q.sang) g.dem(true);
  const [x, z] = await hop(g, A, q.o, 15.5 + A.length * 1.1);
  if (q.sang) {
    await g.doi(0.6);
    g.dem(false);
    await g.doi(1);
  }
  for (let n = 0; n < L.length; n++) {
    await xen[n]?.(g, x, z);
    await ke(g, [L[n]]);
  }
  await xen.cuoi?.(g, x, z);
  await g.doi(0.9);
}
export const CANH_TET = Object.fromEntries(TRUYEN_TET.map((_, i) => [`tet${i}`, (g) => dien(g, i)]));
