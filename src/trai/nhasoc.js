// Hang Sóc lớn lên theo truyện, đổi kiểu nhà
import * as B4 from '../chuongbon.js';
import { SPOT, HA } from '../world.js';
import { nightAt } from '../light.js';
import { chung, goi } from './chung.js';
import { S } from './trangthai.js';
import { moi, W, nav, folk, owl, car, bits, cuaKinh, sinh, snd } from './canh.js';
import { shake } from './mayquay.js';

/* ---------- Hang Sóc đổi theo đơn ---------- */
{
  const f = owl.fly.bind(owl);
  owl.fly = () => {
    snd.canh();
    f();
  };
}
export const rising = [];
function raise(g, anim) {
  g.visible = true;
  if (anim && !chung.calm) {
    g.scale.setScalar(0.01);
    rising.push({ g, t: 0 });
  } else g.scale.setScalar(1);
}
export function setCao(k) {
  W.tang.visible = k > 0.01;
  W.tang.scale.set(1, Math.max(0.01, k), 1);
  moi.mai.position.set(HA[0] * (1 - k), HA[1] * (1 - k), HA[2] * (1 - k));
}
export function applyStage(anim, n = S.stage, di = anim) {
  W.dongG.visible = n < 1;
  for (const m of [moi.than, moi.dong, moi.mai]) {
    const u = m.material.u;
    u.uGray.value = n < 1 ? 0.42 : 0;
    u.uMul.value.setScalar(n < 1 ? 0.88 : 1);
    u.uGlow.value = n < 1 ? 0 : 1;
  }
  cuaKinh.bat(n >= 5, anim && n === 5 && !chung.calm);
  [
    [W.mo, 1],
    [W.tiec, 4],
    [W.hoi, 4],
  ].forEach(([g, at]) => {
    if (n >= at) {
      if (!g.visible || !anim) raise(g, anim && n === at);
    } else g.visible = false;
  });
  if (anim && n === 3 && !chung.calm) {
    setCao(0);
    rising.push({ t: 0, tang: true });
  } else setCao(n >= 3 ? 1 : 0);
  const mayDung = /^thu-/.test(chung.khach?.ban.uid ?? '');
  W.aoLen(!mayDung);
  if (!anim) car.vang = n < 2 || mayDung;
  nav.chanThem('san', W.doSan());
  folk.kim = { ...S.kim, fleur: B4.coFleur(S) ? 0 : 9 };
  folk.khach = chung.khach?.ban.uid ?? null;
  folk.stage(n, di);
  if (!di && !chung.dang && S.gap) sinh.raSan(nightAt(S.t));
  if (chung.san) void goi.dangCua();
  if (chung.pho?.o) chung.pho.xep();
}
export function doiNha(n) {
  applyStage(true, n);
  snd.big();
  snd.thump();
  shake.v = 1;
  if (n === 2 || n === 5) return;
  bits.burst(
    SPOT.nha.x,
    n === 3 ? 5.2 : 1.6,
    SPOT.nha.z + 2,
    n === 4 ? 150 : 90,
    ['#ffc23c', '#ff6a3c', '#7fe0d6', '#fff1d6', '#c58be6'],
    { out: 4.4, up: 6, size: 0.065, life: 1.9, g: 6, long: 0.4 },
  );
}
/* cho các phần nạp trước gọi tới */
Object.assign(goi, { applyStage });
