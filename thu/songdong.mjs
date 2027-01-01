// node songdong.mjs [dt|pc] : đầu, mắt và hơi thở của người trong trại. Đo số thật của từng người trong 20 giây, chụp
// cận mặt lúc mở mắt và lúc nhắm.
import { moTrinhDuyet, moGame, RA } from './trinhduyet.mjs';
const pc = process.argv[2] === 'pc',
  b = await moTrinhDuyet(),
  { page: p, loi, dong } = await moGame(b, pc ? { w: 1366, h: 768 } : { w: 390, h: 844 }),
  hong = [],
  ten = pc ? 'pc' : 'dt';
await p.evaluate(async () => {
  const q = window.trai;
  await q.dangDu;
  const S = q.S,
    R = q.R;
  S.gap = true;
  S.story = R.STORY.length;
  S.stage = 5;
  S.mill = S.mo = true;
  S.phep.hoc = true;
  S.cap = 12;
  for (const k in S.kim) S.kim[k] = 0;
  S.weather = 'nang';
  S.t = 0.4;
  S.order = R.EXTRA[7];
  q.applyStage(false);
  q.bay();
  q.step(30, 1 / 30);
});
const M = await p.evaluate(() => {
  const q = window.trai,
    M = {};
  for (let i = 0; i < 600; i++) {
    q.S.t = 0.4;
    q.step(1, 1 / 30);
    for (const x of q.folk.all)
      if (x.on) {
        const u = x.s.u,
          m = (M[x.ten] ??= { a: 9, z: -9, chop: 0, cu: 0, mat: 0, th: 0 });
        m.a = Math.min(m.a, u.uGat.value);
        m.z = Math.max(m.z, u.uGat.value);
        m.th = Math.max(m.th, u.uTho.value);
        if (x.s.coMat) m.mat++;
        if (u.uNham.value > 0.8 && m.cu <= 0.8) m.chop++;
        m.cu = u.uNham.value;
      }
  }
  return M;
});
console.log(
  Object.entries(M)
    .map(([k, m]) => `${k} ${(m.z - m.a).toFixed(2)}/${m.chop}`)
    .join('  '),
);
for (const [k, m] of Object.entries(M)) {
  const d = m.z - m.a;
  if (!(d > 0.01 && d < 0.34)) hong.push(`${k}: đầu nghiêng ${d.toFixed(3)} rad`);
  if (!(m.th > 0.01)) hong.push(`${k} không thở`);
  if (m.mat > 400 && (m.chop < 2 || m.chop > 18)) hong.push(`${k}: chớp ${m.chop} lần trong 20 giây`);
}
/* nói thì gật, ngừng nói thì thôi; người khác không gật theo */
const noi = await p.evaluate(() => {
  const q = window.trai,
    x = q.folk.by.hermione;
  q.sinh.chao('hermione');
  const bat = x.noi;
  q.step(200, 1 / 30);
  return [bat, x.noi, q.folk.by.harry.noi ?? 0];
});
if (!(noi[0] > 0.5 && noi[1] === 0)) hong.push('lời nói không đi cùng cái gật: ' + noi);
/* bước đi: hai chân đổi trước sau, quãng đường mỗi bước bằng đúng sải chân nên giày không trượt */
const di = await p.evaluate(() => {
  const q = window.trai,
    g = q.folk.by.percy,
    kq = {};
  g.sh = { k: 'di', t: 99, v: {} };
  g.x = -4;
  g.z = 9.6;
  g.way = [[30, 9.6]];
  g.v = 1.25;
  q.step(1, 1 / 60);
  const x0 = g.x;
  let vong = 0,
    cu = g.s.u.uBuoc.value.w;
  const dau = cu;
  for (let i = 0; i < 180; i++) {
    q.step(1, 1 / 60);
    const w = g.s.u.uBuoc.value.w;
    if (w < cu) vong++;
    cu = w;
  }
  kq.met = (g.x - x0) / (vong + (cu - dau) / (Math.PI * 2));
  kq.sai = g.s.sai * 4;
  kq.hinh = g.s.ten;
  g.x = g.home[0];
  g.z = g.home[1];
  g.way = null;
  g.sh = { k: 'nha', t: 9 };
  return kq;
});
if (di.hinh !== 'di-percy' || Math.abs(di.met / di.sai - 1) > 0.15) hong.push('bước chân trượt: ' + JSON.stringify(di));
console.log('Percy đi', di.met.toFixed(2), 'mỗi vòng, sải', di.sai.toFixed(2));
/* giảm chuyển động thì đầu gần như đứng yên */
const nhe = await p.evaluate(() => {
  const q = window.trai,
    cu = q.folk.nhe;
  q.folk.nhe = () => true;
  q.step(60, 1 / 30);
  let a = 9,
    z = -9;
  for (let i = 0; i < 240; i++) {
    q.step(1, 1 / 30);
    const v = q.folk.by.luna.gat;
    a = Math.min(a, v);
    z = Math.max(z, v);
  }
  q.folk.nhe = cu;
  return z - a;
});
if (nhe > 0.09) hong.push('giảm chuyển động mà đầu vẫn nghiêng ' + nhe.toFixed(3));
for (const [k, v] of [
  ['mo', 0],
  ['nham', 1],
]) {
  await p.evaluate((v) => {
    const q = window.trai;
    for (const x of q.folk.all) {
      x.chop = 0;
      x.chopT = 9;
      x.gat = v ? 0.09 : -0.09;
    }
    const g = q.folk.by.harry;
    q.quay(g.x, 1.4, g.z, 15);
    q.step(45, 1 / 30);
    for (const x of q.folk.all) {
      x.s.u.uNham.value = x.s.coMat ? v : 0;
      x.s.u.uGat.value = (v ? 0.09 : -0.09) * x.s.bien;
    }
    window.__giu = setInterval(() => q.gl.render(q.scene, q.cam), 30);
  }, v);
  await p.waitForTimeout(120);
  await p.screenshot({ path: `${RA}sd-${ten}-${k}.jpg`, type: 'jpeg', quality: 88 });
  await p.evaluate(() => clearInterval(window.__giu));
}
await dong();
await b.close();
hong.push(...loi);
console.log(hong.length ? 'HỎNG\n' + hong.join('\n') : 'sạch');
process.exit(hong.length ? 1 : 0);
