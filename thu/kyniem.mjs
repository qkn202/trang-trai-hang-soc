// node kyniem.mjs : tặng đủ tám món kỷ niệm, bày ra sân, xem khay, chạm vào món; chụp ngày và đêm.
import { moTrinhDuyet, moGame, song, RA } from './trinhduyet.mjs';
import { mkdirSync } from 'node:fs';
const b = await moTrinhDuyet(); mkdirSync(RA + 'kyniem', { recursive: true });
await song([['dt', 390, 844], ['pc', 1280, 720]], 2, async ([ten, w, h]) => {
  const { page: p, loi, dong } = await moGame(b, { w, h, q: '?canh=0' }), log = [], st = (f, a) => p.evaluate(f, a), chup = (t) => p.screenshot({ path: `${RA}kyniem/${ten}-${t}.jpg`, type: 'jpeg', quality: 84 });
  await st(async () => { const { S, R } = trai; await trai.dayDu; for (let i = 0; i < R.STORY.length; i++) { S.story = i; S.order = R.STORY[i]; for (const [g, q] of Object.entries(S.order.need ?? {})) S.bag[g] = q; if (S.order.viec) S.viec = S.order.viec[1]; R.deliver(S); } trai.applyStage(false); S.mo = true; for (const k in R.ITEMS) if (R.ITEMS[k].ky) S.co[k] = 1; });
  await p.click('#xay'); await p.waitForTimeout(700); await chup('khay');
  log.push('khay có', await st(() => document.querySelectorAll('.mon.ky').length), 'món kỷ niệm');
  await st(() => { const { S, R } = trai; let n = 0; for (const k in R.ITEMS) if (R.ITEMS[k].ky) { let best = null, bd = 99; for (let j = 0; j < 14; j++) for (let i = -13; i < 13; i++) { const o = { i, j, r: 0 }, [x, z] = R.center(R.ITEMS[k], o), d = Math.hypot(x - (n % 2 ? 4.6 : -4.6), z - (1 + Math.floor(n / 2) * 2.1)); if (d < bd && R.canPut(S, k, o)) { bd = d; best = o; } } if (best) R.buyItem(S, k, best); n++; } });
  await p.click('#xongXay'); await st(() => { trai.bay(); trai.S.t = 0.3; trai.view.zoom = 1.25; trai.view.pan.set(0, 0, 3); }); await p.waitForTimeout(900); await chup('ngay');
  log.push('đã bày', await st(() => trai.S.do.filter((o) => trai.R.ITEMS[o.k].ky).length), 'món');
  await st(() => { trai.S.t = 0.8; }); await p.waitForTimeout(1500); await chup('dem'); await st(() => { trai.S.t = 0.3; }); await p.waitForTimeout(400);
  const at = await st(() => { const { S, R } = trai, o = S.do.find((q) => q.k === 'bunhin2'), [x, z] = R.center(R.ITEMS.bunhin2, o); return trai.toScreen(x, 0.8, z); }); await p.mouse.click(...at); await p.waitForTimeout(700); log.push('chạm bù nhìn đội nồi mở:', await st(() => document.querySelector('#sheet h2, .sheet h2')?.textContent ?? 'KHÔNG')); await chup('cham');
  console.log(`== ${ten}\n${log.join(' ')}\n${loi.length ? 'LỖI ' + loi.join('\n') : 'sạch lỗi'}`); await dong(); });
await b.close();
