// node hoi.mjs : hội mùa. Luật bốn mùa ở hai nhịp, rồi giao đủ năm giỏ trong trang, chụp bảng và món mùa ngày lẫn đêm.
import * as R from '../src/rules.js';
import { lamTay } from './may.mjs';
import { DIA, RA, moTrinhDuyet, song } from './trinhduyet.mjs';
/** Giỏ nhờ việc tay thì làm cho đủ rồi mới giao. Thần lùn có cho vài Sickle, bài này chỉ soi phần của hội. */
const lamHet = (s) => { const x = s.xu, v = R.hoiNay(s)?.viec; if (!v) return; if (v[0] === 'gat') R.dem(s, 'lua', v[1]); else for (let i = 0; i < 6; i++) lamTay(s); s.xu = x; };
const loi = [], la = (t, ok, them = '') => { if (!ok) loi.push(`${t} ${them}`); };
for (let m = 0; m < 4; m++) { // nhịp thật: năm ngày năm giỏ
  const s = R.newGame(3); la('chưa xong chương một thì chưa có hội', R.hoiNay(s) === null); s.story = R.MO_DAN.hoi; s.phep.hoc = true; s.order = R.EXTRA[0]; let t = Date.UTC(2026, 11, 25, 18) + m * 7 * 864e5; R.vaoNhipThat(s, t); const h = R.hoiNay(s), xu = s.xu; la('đúng mùa', h.mon === R.HOI[R.vuCua(s)].mon); la('giao khi thiếu hàng', R.giaoGio(s) === null);
  for (const k in s.bag) s.bag[k] = 99; for (let n = 0; n < 5; n++) { if (R.hoiNay(s).viec) la(`mùa ${m} giỏ ${n} chưa làm mà đã giao được`, R.giaoGio(s) === null); lamHet(s); const r = R.giaoGio(s); la(`mùa ${m} giỏ ${n}`, !!r && !!r.mon === (n === 4), JSON.stringify(r)); la('hai giỏ một ngày', R.giaoGio(s) === null); if (n < 4) { t += 864e5; R.denGio(s, t); } }
  la('có món mùa', s.co[h.mon] === 1); la('không cho Sickle', s.xu === xu); la('hết hội', R.hoiNay(s).het); la('mở lại được', !!R.moTrai(JSON.parse(JSON.stringify(s)))); R.denGio(s, t + 7 * 864e5); la('tuần sau hội mới', R.hoiNay(s).buoc === 0 && R.hoiNay(s).mon !== h.mon); const o = R.datGan(s, h.mon, [3, 10]); la('đặt được món mùa', !!o); la('không mua được món mùa', R.buyItem(s, h.mon === 'duhe' ? 'conghoa' : 'duhe', { i: -12, j: 5, r: 0 }) === null);
}
{ const s = R.newGame(3); s.story = R.MO_DAN.hoi; s.phep.hoc = true; for (const k in s.bag) s.bag[k] = 99; let n = 0; for (let d = 0; d < 4; d++) { lamHet(s); while (R.giaoGio(s)) { n++; lamHet(s); } s.day += 1; } la('nhịp nhanh đủ năm giỏ trong bốn ngày', n >= 5, n); }
const b = await moTrinhDuyet();
await song([[0, 'dt', 390, 844], [1, 'pc', 1280, 720], [2, 'ngang', 844, 390], [3, 'dt', 390, 844]], 2, async ([m, ten, w, h]) => {
  const p = await b.newPage({ viewport: { width: w, height: h }, hasTouch: w < 900 }), k = `${m}-${ten}`; p.on('pageerror', (e) => loi.push(k + String(e.stack).slice(0, 300))); p.on('console', (q) => { if (q.type() === 'error' || /chưa tải/.test(q.text())) loi.push(k + q.text().slice(0, 200)); });
  await p.goto(DIA + '?cap=5'); await p.waitForFunction('window.trai?.S && document.querySelector("#boot").classList.contains("gone")', null, { timeout: 30000 });
  await p.evaluate((q) => { const { S, R } = trai; S.gap = true; S.mo = true; S.story = R.STORY.length; S.stage = 5; for (const x in S.kim) S.kim[x] = 0; S.order = { ...R.EXTRA[0], need: { banhbi: 60 } }; S.stats.harvests = 9; S.cho = null; R.doCho(S); for (const x in S.bag) S.bag[x] = 30; R.jumpToSeason(S, q); R.hoiNay(S); S.hoi.buoc = 2; S.dem ??= {}; const v = R.hoiNay(S).viec; if (v) S.dem[v[0]] = (S.dem[v[0]] ?? 0) + v[1]; }, m); await p.evaluate('trai.dayDu'); await p.waitForTimeout(900);
  la(`${k} chấm đỏ ở lịch`, await p.locator('#date.coHoi').count()); await p.click('#date'); await p.waitForTimeout(500); await p.screenshot({ path: `${RA}hoi-${k}.png` }); await p.locator('[data-hoi]').scrollIntoViewIfNeeded(); await p.click('[data-hoi]'); await p.waitForTimeout(300); await p.evaluate(() => { trai.S.hoi.buoc = 4; trai.S.hoi.hom = 0; const b = document.querySelector('#sheet'); if (b.open) b.close(); /* giao xong bảng ở lại */ }); await p.click('#date'); await p.waitForTimeout(400); await p.locator('[data-hoi]').scrollIntoViewIfNeeded(); await p.click('[data-hoi]'); await p.waitForTimeout(3000); await p.screenshot({ path: `${RA}hoi-mon-${k}.png` });
  la(`${k} món mùa chưa dựng`, await p.evaluate((q) => trai.S.do.some((o) => o.k === trai.R.HOI[q].mon), m)); await p.evaluate(() => { trai.S.t = 0.86; }); await p.waitForTimeout(700); await p.screenshot({ path: `${RA}hoi-dem-${k}.png` }); await p.close();
});
await b.close(); console.log(loi.length ? loi.join('\n') : 'sạch'); process.exit(loi.length ? 1 : 0);
