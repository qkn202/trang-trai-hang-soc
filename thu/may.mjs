// Người chơi máy dùng chung cho thunhap.mjs và kiem.mjs: nhìn mọi đơn đang chờ, tính ngược ra cần trồng, nuôi, nướng,
// nấu gì.
import * as R from '../src/rules.js';
import { chonBa, theBa } from '../src/quaba.js';
import * as K from '../src/cap.js';
import * as B from '../src/chuongbon.js';
import * as LG from '../src/donlang.js';
import * as GI from '../src/chuyengiua.js';
import { catAnh } from '../src/albumanh.js';
import { khuayVac } from '../src/viecdat.js';
const DEM = { lua: 5, dau: 3, bi: 3, man: 2, ken: 2, nhay: 2, dautay: 2, sam: 1 };
/**
 * Việc tay mà giỏ hội hoặc chặng cưới đang chờ, làm bằng đúng luật như người. lun: có ném thần lùn trong lượt này
 * không. Trả về Sickle nhặt được.
 */
export function lamTay(s, lun = true) {
  let xu = 0;
  for (const k of [R.hoiNay(s), B.viecCuoi(s)].map((v) =>
    v?.k ? !v.du && v.k : v?.viec && v.lam < v.viec[1] && v.viec[0],
  )) {
    if (k === 'lun' && lun) xu += R.tossGnome(s);
    if (k === 'mua') R.castRain(s, 0.8);
    if (k === 'tuyet') for (let q = 0; q < R.DONG_TUYET; q++) R.quetTuyet(s, q);
    if (k === 'chup') catAnh(s, [{ id: 'molly', sao: 1 }]);
    if (k === 'khuay') khuayVac(s);
    if (k === 'bay') {
      const c = R.choGan(s, 'hoa', [0, 6]),
        r = c && R.buyItem(s, 'hoa', c);
      if (r?.do !== undefined) R.removeItem(s, r);
    }
  }
  return xu;
}
/** Một lượt làm việc ở trại, chưa giao đơn. Trả về số việc đã làm. */
export function lam(s, { nuoc = true, bon = true, gop = {} } = {}) {
  let n = 0;
  const b = s.bag,
    T = {};
  for (const d of [s.order, ...(s.cho ?? []), ...(s.sang?.lon ? [s.sang.lon] : [])])
    for (const [k, q] of Object.entries(d.need ?? {})) T[k] = (T[k] ?? 0) + q;
  const rieng = { ...T };
  for (const [k, q] of Object.entries(gop)) T[k] = (T[k] ?? 0) + q;
  for (const [k, r] of Object.entries(R.RECIPES)) {
    const thieu = Math.max(0, (T[k] ?? 0) - b[k]);
    for (const [g, q] of Object.entries(r.need)) T[g] = (T[g] ?? 0) + thieu * q;
  }
  T.dau = (T.dau ?? 0) + Math.max(0, (T.sua ?? 0) + 1 - b.sua);
  if ((T.trung ?? 0) > b.trung) T.lua = (T.lua ?? 0) + 1;
  for (let i = 0; i < s.plots.length; i++) if (R.harvest(s, i)) n++;
  const cay = Object.keys(R.CROPS).filter((c) => R.coMon(s, c));
  for (let i = 0; i < s.plots.length; i++) {
    const p = s.plots[i];
    if (bon && p.soil <= 1 && !p.crop) R.fertilize(s, i);
    if (!p.crop) {
      const muon = (c) => (T[c] ?? 0) + DEM[c] - b[c] - s.plots.filter((q) => q.crop === c).length * 3.4,
        k = cay.filter((c) => c !== p.last || p.soil > 2).sort((x, y) => muon(y) - muon(x));
      for (const c of k)
        if (R.sow(s, i, c)) {
          n++;
          break;
        }
    }
    if (nuoc && R.water(s, i)) n++;
    if (R.vunGoc(s, i)) n++;
  }
  if (R.milkCow(s)) n++;
  if ((T.sua ?? 0) + 2 > b.sua && b.dau > (rieng.dau ?? 0) && R.feedCow(s)) n++;
  if (s.ga.trung || ((T.trung ?? 0) + 2 > b.trung && b.lua > (rieng.lua ?? 0))) n += R.chamGa(s) ? 1 : 0;
  if ((T.tao ?? 0) + 3 > b.tao)
    for (let q = 0; q < 4; q++)
      if (
        R.haiTao(
          s,
          s.do.find((o) => R.cayChin(s, o)),
        )
      )
        n++;
  if (R.coKhu(s, 'doi') && (s.cuu?.len || ((T.len ?? 0) > b.len && b.lua > (rieng.lua ?? 0) + 1)))
    n += R.chamCuu(s) ? 1 : 0;
  for (const o of ['oven', 'vac', 'que']) {
    if (R.takeBread(s, o)) n++;
    const L = Object.entries(R.RECIPES)
      .filter(([k, r]) => (r.o ?? 'oven') === o && R.coMon(s, k))
      .sort((x, y) => (rieng[y[0]] ?? 0) - b[y[0]] - ((rieng[x[0]] ?? 0) - b[x[0]]));
    for (let q = 0; q < 6; q++)
      for (const [k, r] of L) {
        const co = b[k] + R.trongLo(s, k);
        if (
          ((rieng[k] ?? 0) + (gop[k] ?? 0) > co ||
            (co < 2 && Object.entries(r.need).every(([g, m]) => b[g] >= (rieng[g] ?? 0) + m))) &&
          R.bake(s, k)
        ) {
          n++;
          break;
        }
      }
  }
  return n;
}
/** Phần dài hạn: nhận cấp, mở đất, góp hàng, gọi và đãi thợ, mua xe hàng, xem trận. giu: số Sickle chừa lại. */
export function lamLon(s, now, { giu = 0 } = {}) {
  if (!K.moRong(s)) return null;
  const x = K.xongTho(s, K.gioTrai(s, now));
  K.nhanCap(s);
  for (const k in K.DAT_MO) if (s.xu - K.DAT_MO[k].xu >= giu) K.moDat(s, k);
  const muc = Object.keys(K.LON)
      .filter((k) => K.changKe(s, k) && K.capMo(s) >= K.LON[k].cap && s.tho?.k !== k)
      .sort((p, q) => K.changKe(s, p).xu - K.changKe(s, q).xu)[0],
    can = {};
  for (const e of [s.order, ...(s.cho ?? [])])
    for (const [k, q] of Object.entries(e.need ?? {})) can[k] = (can[k] ?? 0) + q;
  const gop = muc ? K.thieu(s, muc) : {};
  if (muc) {
    for (const g in gop) K.gopVao(s, muc, g, Math.min(can[g] ?? 0, 3));
    if (s.xu - K.changKe(s, muc).xu >= giu) K.goiTho(s, muc, K.gioTrai(s, now));
  }
  if (s.tho && s.bag.banh > 4) K.anTrua(s);
  for (const k of [...Object.keys(K.LON), ...Object.keys(K.DAT_MO)])
    if (K.gopDuoc(s, k) && s.xu - K.phanXu(s, k) >= giu + 12_000) K.gopXu(s, k); /* món đắt: góp dần từng phần */
  LG.moLang(s);
  for (const g in LG.thieuLang(s)) LG.gopLang(s, g, Math.min(can[g] ?? 0, 3));
  LG.giaoLang(s);
  GI.xemGiua(s);
  const lg = LG.thieuLang(s);
  if (K.coXe(s)) for (const k of K.hangXe(K.tuanTrai(s))) if (s.xu - K.XE[k] >= giu) K.muaXe(s, k);
  if (K.coTran(s)) {
    const r = K.xemTran(s);
    chonBa(s, r.ba[0], theBa(s, r.ba).length - 1); /* máy lấy phân, như trước */
  }
  const them = muc ? { ...K.thieu(s, muc) } : {};
  for (const g in lg) them[g] = (them[g] ?? 0) + lg[g];
  return { xong: x, gop: them };
}
