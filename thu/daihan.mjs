// [MAY=1] [HOG=0] node daihan.mjs [số ngày] [tat] : ba kiểu người chơi máy chơi dài hạn: mở đất, đặt thợ, mua xe hàng, lên cấp. tat: không dùng phần mới, để so thu nhập.
import { execFile } from 'node:child_process';
import * as R from '../src/rules.js';
import * as K from '../src/cap.js';
import * as B from '../src/chuongbon.js';
import * as LG from '../src/donlang.js';
import * as H from '../src/hogluat.js';
import * as P from '../src/bepluat.js';
import { catAnh } from '../src/albumanh.js';
import { khuayVac } from '../src/viecdat.js';
import { lam, lamTay } from './may.mjs';
if (process.env.CUU) R.NHIP.that.cuu = +process.env.CUU * 60; if (process.env.SAM) R.NHIP.that.cay.sam = +process.env.SAM * 3600; // thử nhịp khác
const G = 36e5, D = 24 * G, N = +(process.argv[2] ?? 90), TAT = process.argv[3] === 'tat', T0 = Date.UTC(2026, 11, 25, 17);
const KIEU = process.env.MAY ? { 'Máy 24 giờ': [[0, 1439]] } : { Ít: [[7, 6], [12, 6], [20, 6]], Đều: [[7, 12], [10, 12], [12, 12], [16, 12], [19, 12], [22, 12]], Nhiều: [[8, 180], [13, 180], [19, 240]] };
export const ketQua = {};
/* Chương năm "Con cú lạc" và thư (HOG=0 là tắt hết, để đo trước và sau). Chơi như đám cưới: làm ra hàng chặng và thư đang xin, chừa phần cho đơn, tới hẹn thì dồn cho truyện, việc tay làm bằng đúng luật. */
const HOG = process.env.HOG !== '0' && !TAT;
/** Món trong chạn quy ra nông sản phải để dành. */
const raTho = (muon, k, n) => { if (P.laMon(k)) for (const g of P.MON[k].nau) raTho(muon, g, n); else if (P.laNl(k)) for (const [g, q] of Object.entries(P.NL[k].tu)) muon[g] = (muon[g] ?? 0) + Math.ceil(n / P.ME) * q; else muon[k] = (muon[k] ?? 0) + n; };
function hogMuon(s, d, muon, dien) { if (H.moHog(s)) dien(d, 'Hogsmeade mở'); for (const [g, n] of Object.entries(H.thieu5(s))) raTho(muon, g, n); for (const id of H.thuCho(s)) for (const [g, n] of Object.entries(H.THU.find((t) => t.id === id).xin)) raTho(muon, g, n); }
/** Vào bếp cho đủ n phần k, chừa hàng của đơn đang nhận. Thiếu nguyên liệu thì thôi, hôm sau làm tiếp. */
function vaoBep(s, k, n, can) {
  if (P.laNl(k)) { while (P.coBep(s, k) < n && P.meDuoc(s, k, can) > 0) P.lamNl(s, k); return P.coBep(s, k) >= n; }
  while (!P.biet(s, k)) { const m = P.monMo(s); if (!m || !P.MON[m].nau.every((g) => (P.laNl(g) ? vaoBep(s, g, 1, can) : (s.bag[g] ?? 0) > (can[g] ?? 0))) || !P.nauThu(s, P.MON[m].nau)?.xong) return false; }
  while (P.coBep(s, k) < n) if (!P.MON[k].nau.every((g) => (P.laNl(g) ? vaoBep(s, g, 1, can) : (s.bag[g] ?? 0) > (can[g] ?? 0))) || !P.nauMon(s, k)) return false; return true;
}
const vaoBepHet = (s, o, can) => { for (const [k, n] of Object.entries(o)) if (P.laMon(k) || P.laNl(k)) vaoBep(s, k, n, can); };
function hogLam(s, d, can, dien) {
  const toi = !H.conNgay5(s); vaoBepHet(s, H.thieu5(s), toi ? {} : can); for (const g in H.thieu5(s)) H.gop5(s, g, toi ? 0 : Math.min(can[g] ?? 0, 3));
  const v = H.viec5(s); if (v && !v.du) { if (v.k === 'xep') while (H.xepThu(s)); if (v.k === 'khuay') khuayVac(s); if (v.k === 'chup') catAnh(s, [{ id: 'molly', sao: 1 }]); if (v.k === 'nau') vaoBep(s, 'banhmut', P.coBep(s, 'banhmut') + 1, can); if (v.k === 'nhuom') P.lamNl(s, 'lennhuom'); if (v.k === 'dong') for (const k of P.DS_XUONG) if (P.dongDuoc(s, k)) { P.dongDo(s, k); break; } if (v.k === 'rong' && s.dem.ngayRong !== d) { s.dem.ngayRong = d; s.bag.bi = Math.max(0, s.bag.bi - 2); s.dem.rong = (s.dem.rong ?? 0) + 1; } }
  for (const id of H.thuCho(s)) { vaoBepHet(s, H.THU.find((t) => t.id === id).xin, can); if (H.guiThu(s, id)) { const n = H.soThuGui(s); if (n === 1 || n % 10 === 0) dien(d, `thư trả lời thứ ${n}`); } }
  for (const id of H.camOnCho(s)) { const r = H.docCamOn(s, id); if (r?.qua) dien(d, `quà thư ${r.qua}`); }
  { const m = P.monQuan(s); if (m && !P.quanXong(s) && vaoBep(s, m, P.SUAT, can)) P.guiQuan(s); } P.moThung(s); if (P.xuongMo(s)) for (const k of P.DS_XUONG) { const [[g, n]] = Object.entries(P.XUONG[k].tu); if ((s.bag[g] ?? 0) > n + 250) P.dongDo(s, k); } // chỉ đóng đồ khi kho dư hẳn
  const c = H.xongChang5(s); if (c) dien(d, `Hogsmeade xong chặng ${H.buoc5(s)} (${c.id})`);
}
/** Người chơi thường để dành cho thứ rẻ nhất trong những thứ đang mở: sửa sang, khu đất, món lớn. */
const reNhat = (s) => Math.min(...Object.keys(R.NANG).map((k) => R.giaNang(s, k) ?? Infinity), ...Object.keys(K.DAT_MO).filter((k) => !R.coKhu(s, k) && K.capMo(s) >= K.DAT_MO[k].cap).map((k) => K.DAT_MO[k].xu), ...Object.keys(K.LON).filter((k) => K.capMo(s) >= K.LON[k].cap && !s.tho && !Object.keys(K.thieu(s, k)).length).map((k) => K.changKe(s, k).xu));
/* Gọi thẳng thì mỗi kiểu người chạy trong một tiến trình riêng, cùng lúc; in ra theo đúng thứ tự. */
const chinh = process.argv[1]?.endsWith('daihan.mjs') && !process.env.AI && Object.keys(KIEU).length > 1;
if (chinh) { const L = await Promise.all(Object.keys(KIEU).map((k) => new Promise((ok) => execFile(process.execPath, process.argv.slice(1), { env: { ...process.env, AI: k }, maxBuffer: 1e7 }, (e, ra, loi) => ok([e, ra + loi]))))); for (const [e, ra] of L) { process.stdout.write(ra); if (e) process.exitCode = 1; } }
for (const [ten, ghe] of chinh ? [] : Object.entries(KIEU).filter(([k]) => !process.env.AI || k === process.env.AI)) { const donNgay = [];
  const s = R.newGame(+(process.env.HAT ?? 11)); s.story = R.STORY.length; R.dungVac(s); s.stage = 5; s.mo = true; s.phep.hoc = true; for (const k in s.kim) s.kim[k] = 0; s.order = { need: { lua: 4, dau: 2 }, xu: 0, say: 'đầu' }; R.vaoNhipThat(s, T0); R.doCho(s); K.nhanCap(s);
  const ngay = [], cap = [], moc = [], dien = (d, v) => moc.push(`ngày ${d + 1} ${v}`); let muaXe = 0;
  for (let d = 0; d < N; d++) { let tien = 0; const donDau = s.dem?.don ?? 0;
    for (const [h, m] of ghe) { const a = T0 + d * D + h * G; for (let t = 0; t <= m * 60; t += 20) { const now = a + t * 1000; R.denGio(s, now); const x = K.xongTho(s, now); if (x) dien(d, `${K.LON[x].vi} ${K.doanLon(s, x)}`); if (R.canRain(s)) R.castRain(s, 0.8);
      const muc = TAT ? null : Object.keys(K.LON).filter((k) => K.changKe(s, k) && K.capMo(s) >= K.LON[k].cap).sort((p, q) => K.changKe(s, p).xu - K.changKe(s, q).xu)[0], gop = muc ? K.thieu(s, muc) : {};
      if (!TAT && B.moCuoi(s)) dien(d, 'thư của Bill'); const gc = TAT ? {} : B.thieuCuoi(s), gop2 = { ...gop }; const lg = TAT ? {} : (LG.moLang(s), LG.thieuLang(s)); for (const g in lg) gop2[g] = (gop2[g] ?? 0) + lg[g]; for (const g in gc) gop2[g] = (gop2[g] ?? 0) + gc[g]; if (HOG) hogMuon(s, d, gop2, dien); lam(s, { gop: gop2 }); for (let q = 0; q < 4 && R.ready(s); q++) { const y = s.xu; R.deliver(s); tien += s.xu - y; } for (let q = 0; q < s.cho.length; q++) tien += R.giaoCho(s, q)?.xu ?? 0; if (t % 40 === 0 && t > 60) tien += R.tossGnome(s);
      { const can = {}; for (const e of [s.order, ...s.cho]) for (const [k, q] of Object.entries(e.need ?? {})) can[k] = (can[k] ?? 0) + q; const toi = !B.choCap(s) && !B.conNgay(s); /* tới hẹn rồi thì người chơi để dành cho truyện trước */ for (const g in gc) B.gopCuoi(s, g, toi ? 0 : Math.min(can[g] ?? 0, 3)); if (HOG) hogLam(s, d, can, dien); if (!TAT) tien += lamTay(s, t % 40 === 20); for (const g in lg) LG.gopLang(s, g, Math.min(can[g] ?? 0, 3)); if (!TAT) { const v = LG.giaoLang(s); if (v) dien(d, `làng ${LG.soLang(s)}`); } const c = TAT ? null : B.xongChang(s); if (c) dien(d, `cưới ${B.buocCuoi(s)}`); }
      if (muc) { const can = {}; for (const e of [s.order, ...s.cho]) for (const [k, q] of Object.entries(e.need ?? {})) can[k] = (can[k] ?? 0) + q; for (const g in gop) K.gopVao(s, muc, g, Math.min(can[g] ?? 0, 3)); if (K.changKe(s, muc).xu <= reNhat(s)) K.goiTho(s, muc, now); if (t === 0 && s.bag.banh > 4) K.anTrua(s); } if (!TAT && K.coTran(s)) K.xemTran(s); } }
    const toiDa = process.env.LUONG ? +process.env.LUONG : R.maxLuong(s); if (d > 1 && s.plots.length < toiDa) { s.do = s.do.filter((o) => R.ITEMS[o.k].nha || o.k === 'cay'); for (let j = 13; j > -20; j--) for (let i = -14; i < 14; i++) if (s.plots.length < toiDa && R.canPut(s, 'luong', { i, j, r: 0 }) && s.xu > R.priceOf(s, 'luong')) R.buyItem(s, 'luong', { i, j, r: 0 }); }
    for (let co = true; co;) { co = false; const k = Object.keys(R.NANG).filter((q) => R.giaNang(s, q) !== null).sort((a, b) => R.giaNang(s, a) - R.giaNang(s, b))[0]; if (k && (TAT || R.giaNang(s, k) <= reNhat(s))) co = R.nangCap(s, k); }
    if (!TAT) { K.nhanCap(s); for (const k in K.DAT_MO) if (K.DAT_MO[k].xu <= reNhat(s) && K.moDat(s, k)) dien(d, `mở ${K.DAT_MO[k].vi}`); if (K.coXe(s)) for (const k of K.hangXe(K.tuanTrai(s))) if (s.xu > 60_000 && K.muaXe(s, k)) muaXe += K.XE[k]; }
    donNgay.push((s.dem?.don ?? 0) - donDau); ngay.push(tien); cap.push(K.capTrai(s)); }
  const tb = (a, b) => { const L = ngay.slice(a, b); return Math.round(L.reduce((p, q) => p + q, 0) / L.length); }; ketQua[ten] = { cuoi: tb(-14), cap, s, moc };
  const phu = `   cả đợt ${(donNgay.reduce((a, b) => a + b, 0) / N).toFixed(2)} đơn/ngày, 14 ngày cuối ${(donNgay.slice(-14).reduce((a, b) => a + b, 0) / 14).toFixed(2)}; Sickle tổng ${ngay.reduce((a, b) => a + b, 0)}; cấp ngày 30/60/90/120/150: ${[30, 60, 90, 120, 150].filter((n) => n <= N).map((n) => cap[n - 1]).join(' ')}`;
  const ket = !HOG ? '' : `\n   Hogsmeade cuối đợt: chặng ${H.buoc5(s)}/${H.CHANG5.length}, thư gửi ${H.soThuGui(s)}/${H.THU.length}, tem ${H.soTem(s)}${H.xong5(s) && H.soThuGui(s) === H.THU.length ? '' : `; còn kẹt: thiếu ${JSON.stringify(H.thieu5(s))}, việc ${JSON.stringify(H.viec5(s))}, thư cần ${JSON.stringify(H.thuCan5(s))}, thư chờ ${JSON.stringify(H.thuCho(s).map((id) => [id, H.thieuThu(s, id)]))}`}`;
  console.log(`${ten}: Sickle/ngày tuần 1 ${tb(0, 7)}, ngày 24–30 ${tb(23, 30)}, 14 ngày cuối ${tb(-14)}, cả đợt ${tb(0)}; ${Math.round(donNgay.slice(-14).reduce((a, b) => a + b, 0) / 14)} đơn/ngày; còn ${s.xu}; cấp ngày 1/7/14/30/60/90: ${[1, 7, 14, 30, 60, 90].filter((n) => n <= N).map((n) => cap[n - 1]).join(' ')}; xe hàng ${muaXe}${moc.length ? `\n   ${moc.join(', ')}` : ''}`);
  console.log(phu + ket);
}
