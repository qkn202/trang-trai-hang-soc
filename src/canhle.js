// Cảnh mở và cảnh khép của ba mùa lễ, chạy bằng lời trong truyenle.js. Cùng cách dựng với canhtet.js.
import { lanLe } from './le.js';
import { TRUYEN_LE } from './truyenle.js';
import { hop, ke } from './canhlang.js';

const MAU = {
  tutruong: ['#b5232c', '#e6a824', '#2d5aa6', '#1f7a4d'],
  halloween: ['#ff8a1e', '#a86bff', '#ffe27a'],
  giangsinh: ['#ff6a5a', '#ffe27a', '#8fe0a0', '#ffffff'],
};
/** Lần đầu dự lễ dùng bộ câu đầu, từ lần hai đổi qua lại hai bộ sau. */
const cauMo = (id, lan) => TRUYEN_LE[id].mo[lan ? 1 + ((lan - 1) % 2) : 0];
const cauKet = (id, lan) => (lan ? TRUYEN_LE[id].ketSau : TRUYEN_LE[id].ket);
/** Việc nhỏ xen vào từng cảnh: dau chạy trước câu đầu, cuoi chạy sau câu chót. */
const XEN = {
  tutruong: {
    dau: async (g) => {
      g.cu();
      await g.doi(0.4);
    },
    cuoi: async (g, x, z) => {
      g.cu();
      for (let i = 0; i < 3; i++) {
        g.not(x, z, 5);
        await g.doi(0.5);
      }
    },
  },
  halloween: {
    dau: async (g) => {
      for (let i = 0; i < 3; i++) {
        g.snd.go();
        g.rung(0.16);
        await g.doi(0.24);
      }
    },
    cuoi: async (g, x, z) => {
      for (let i = 0; i < 3; i++) {
        g.snd.go();
        await g.doi(0.2);
      }
      g.no(x, 2.4, z, MAU.halloween, 50);
      await g.doi(0.8);
    },
  },
  giangsinh: {
    dau: async (g, x, z) => {
      if (g.vat('caythong', x + 2.1, z - 0.6, true)) {
        g.snd.go();
        await g.doi(0.7);
      }
    },
    cuoi: async (g, x, z) => {
      g.tim(x, 2.4, z);
      g.not(x, z, 8);
      await g.doi(1);
    },
  },
};
async function dien(g, ket) {
  const { k: id, nam } = g.S.le,
    q = TRUYEN_LE[id],
    lan = lanLe(g.S, id, nam),
    L = ket ? cauKet(id, lan) : cauMo(id, lan),
    A = [...new Set(L.map(([t]) => t))];
  if (ket && q.dem) g.dem(true);
  const [x, z] = await hop(
    g,
    A,
    q.o,
    Math.max(15.5 + A.length * 1.1, g.daiKhung(A.length * 1.56 + (q.vat && !ket ? 1.6 : 0))),
  );
  await XEN[id][ket ? 'dauKet' : 'dau']?.(g, x, z);
  await ke(g, L);
  if (ket) await XEN[id].cuoi(g, x, z);
  else {
    g.no(x, 2.2, z, MAU[id], 36);
    g.snd.phep();
  }
  await g.doi(0.8);
}
export const CANH_LE = { 'le-mo': (g) => dien(g, false), 'le-ket': (g) => dien(g, true) };
