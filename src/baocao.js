// Ghi lỗi và tóm tắt phiên chơi. Chỉ gồm số đếm, tên lỗi, loại máy: không tên, không mã tài khoản, không địa chỉ trang.
// Chỉ gửi khi đã nối HPVN, máy chủ khai báo `metrics` và người chơi để bật mục báo lỗi trong Cài đặt.
const KHOA = 'hang-soc-loi',
  LOI = [],
  MO = {},
  khung = [];
let nghe = null,
  dangHien = !document.hidden,
  tuLuc = performance.now(),
  hien = 0;
try {
  const o = JSON.parse(localStorage.getItem(KHOA) ?? '[]');
  if (Array.isArray(o))
    LOI.push(
      ...o
        .filter((e) => typeof e?.t === 'string')
        .slice(-20)
        .map((e) => ({ t: e.t.slice(0, 220), n: e.n | 0, cu: true })),
    );
} catch {
  /* bỏ qua */
}
/** Bỏ địa chỉ trang và phần sau dấu # (nơi HPVN đưa định danh), chỉ chừa tên tệp và số dòng. */
export const lamSach = (t) =>
  String(t ?? '')
    .replace(
      /(?:https?|blob|file):\/\/[^\s)'"]*/g,
      (u) => u.split(/[?#]/)[0].split('/').pop() + (/(:\d+){1,2}$/.exec(u)?.[0] ?? ''),
    )
    .replace(/hpvn-[\w=%-]+/g, '')
    .replace(/[\w.+-]+@[\w-]+\.\w+/g, '')
    .slice(0, 220);
export function ghiLoi(e, o = '') {
  const t = lamSach(
      `${o ? `${o}: ` : ''}${e?.message ?? e}${
        e?.stack
          ? ` | ${String(e.stack)
              .split('\n')
              .filter((x) => /:\d+/.test(x))
              .slice(0, 2)
              .map((x) => x.trim())
              .join(' < ')}`
          : ''
      }`,
    ),
    c = LOI.find((x) => x.t === t && !x.cu);
  if (c) {
    c.n += 1;
    return;
  }
  if (LOI.filter((x) => !x.cu).length >= 12) return;
  LOI.push({ t, n: 1 });
  try {
    localStorage.setItem(KHOA, JSON.stringify(LOI.slice(-20).map(({ t: a, n }) => ({ t: a, n }))));
  } catch {
    /* bỏ qua */
  }
  nghe?.();
}
export const soLoi = () => LOI;
addEventListener('error', (e) => {
  if (e.error || e.message) ghiLoi(e.error ?? e.message);
});
addEventListener('unhandledrejection', (e) => ghiLoi(e.reason, 'hứa'));
export const demKhung = (ms) => {
    khung.push(ms);
    if (khung.length > 600) khung.shift();
  },
  demMo = (k) => {
    MO[k] = (MO[k] ?? 0) + 1;
  };
document.addEventListener('visibilitychange', () => {
  const t = performance.now();
  if (dangHien) hien += t - tuLuc;
  tuLuc = t;
  dangHien = !document.hidden;
});

/** Bật việc gửi. g: gui(tóm tắt), S(), tt(): { nac, tai, net }, cho(): người chơi có cho gửi không */
export function batBaoCao(g) {
  const phien = Math.random().toString(36).slice(2, 10),
    dem = (o) => Object.fromEntries(Object.entries(o ?? {}).filter(([, v]) => Number.isFinite(v))),
    dau = dem(g.S().dem),
    cau = g.S().story,
    bat = performance.now();
  let so = 0,
    hen = 0;
  const tom = () => {
    const s = g.S(),
      cuoi = dem(s.dem),
      f = [...khung].sort((a, b) => a - b),
      t = performance.now();
    return {
      v: 1,
      game: 'hang-soc-2',
      session: phien,
      seq: ++so,
      seconds: Math.round((t - bat) / 1000),
      activeSeconds: Math.round((hien + (dangHien ? t - tuLuc : 0)) / 1000),
      device: {
        kind: matchMedia('(pointer:coarse)').matches ? 'touch' : 'mouse',
        width: innerWidth,
        renderer: 'webgl2',
        bootMs: Math.round(g.tt().tai),
        frameP95Ms: Math.round(f[Math.floor(f.length * 0.95)] ?? 0),
        contextLost: LOI.filter((x) => !x.cu && /mất phần vẽ/.test(x.t)).length,
        errors: LOI.filter((x) => !x.cu).reduce((a, x) => a + x.n, 0),
      },
      story: { from: cau, to: s.story },
      day: s.day,
      did: Object.fromEntries(
        Object.entries(cuoi)
          .map(([k, v]) => [k, v - (dau[k] ?? 0)])
          .filter(([, v]) => v),
      ),
      opened: { ...MO },
      loi: LOI.filter((x) => !x.cu).map(({ t: a, n }) => ({ t: a, n })),
    };
  };
  const gui = () => {
    if (g.cho()) g.gui(tom());
  };
  nghe = () => {
    clearTimeout(hen);
    hen = setTimeout(gui, 4000);
  };
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) gui();
  });
  setInterval(() => {
    if (!document.hidden) gui();
  }, 5 * 60_000);
  if (LOI.some((x) => !x.cu)) nghe();
  return { tom, gui };
}
