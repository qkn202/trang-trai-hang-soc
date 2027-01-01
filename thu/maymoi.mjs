// Dạy máy chơi dài hạn (daihan.mjs) ba việc mới: gửi món kèm để kết thân, làm việc ở phố, làm lời nhờ riêng của bạn
// thân. Chỉ dùng đúng luật của game.
import * as R from '../src/rules.js';
import * as P from '../src/bepluat.js';
import * as T5 from '../src/than.js';
import * as V from '../src/viecpho.js';
import * as N from '../src/than2.js';
import { catAnh } from '../src/albumanh.js';
import { khuayVac } from '../src/viecdat.js';

/** Giao một đơn, có món người đó thích thì gửi kèm. giao: cách giao, trả về Sickle. */
export function giaoKem(s, o, giao, dien, d) {
  const k = o && T5.kemDep(s, o),
    du = k && T5.duDep(s, o) && R.has(s, o.need),
    xu = giao();
  if (du && s.bag[k[0]] >= k[1]) {
    const r = T5.guiDep(s, o, k);
    if (r?.moc != null) dien(d, `chuyện thân ${r.w} ${r.moc + 1}`, 'than');
  }
  return xu;
}
/** Mỗi lần ghé: có ai nhờ mới không. */
export function moiMo(s) {
  V.moPho(s);
  N.moNho(s);
  N.soatNho(s);
}
const nho = (s) =>
  N.dangNho(s)
    .map((w) => [w, N.viecNho(s, w)])
    .filter(([, v]) => !v.du);
/** Hàng cần làm thêm cho việc mới. raTho: quy món trong chạn ra nông sản. */
export function moiMuon(s, muon, raTho) {
  for (const [g, n] of Object.entries(V.thieuPho(s))) raTho(muon, g, n);
  const them = (g, n) => {
    muon[g] = Math.max(muon[g] ?? 0, n);
  };
  for (const [, v] of nho(s)) {
    if (v.k === 'mang') for (const [g, n] of Object.entries(v.thieu)) raTho(muon, g, n);
    if (v.k === 'kho') for (const g in R.GOODS) if (g !== 'phan' && R.coMon(s, g)) them(g, v.moi + 2);
    if (v.cay) them(v.cay, (s.bag[v.cay] ?? 0) + 4 * (v.k === 'mua' ? v.can : v.n));
  }
}
/** Gọi mưa: có người chờ mưa trên ruộng thì đợi ruộng đủ cây đang lớn, tới cuối lượt ghé thì thôi. */
export function goiMua(s, cuoi) {
  if (!R.canRain(s)) return;
  const lon = {};
  for (const p of s.plots) if (p.crop && p.g < 1) lon[p.crop] = (lon[p.crop] ?? 0) + 1;
  if (!cuoi && nho(s).some(([, v]) => v.k === 'mua' && v.cay && (lon[v.cay] ?? 0) < v.can)) return;
  if (R.castRain(s, 0.8)) N.baoMua(s, true, lon);
}
/** Trước khi gặt: có người chờ nông sản nặng thì quét cho khéo. */
export function gatNang(s) {
  N.soatNho(s);
  const cay = new Set(
    nho(s)
      .filter(([, v]) => v.k === 'can')
      .map(([, v]) => v.cay),
  );
  if (cay.size)
    s.plots.forEach((p, i) => {
      if (cay.has(p.crop) && p.g >= 1) {
        const c = p.crop,
          r = R.harvest(s, i, 0.7);
        if (r?.can) N.baoCan(s, c, r.can.d);
      }
    });
}
function bay(s, k, gan) {
  const o = gan && s.do.find((q) => q.k === gan || R.ITEMS[q.k].goc === gan),
    [x, z] = o ? [o.i + R.ITEMS[o.k].w, o.j + R.ITEMS[o.k].d] : [0, 6],
    c = R.choGan(s, k, [x, z]);
  return !!c && R.buyItem(s, k, c)?.do !== undefined;
}
function viecTay(s, k) {
  if (k === 'khuay') khuayVac(s);
  if (k === 'chup') catAnh(s, [{ id: 'molly', sao: 1 }]);
  if (k === 'bay') bay(s, 'hoa');
}
/** Góp hàng, làm việc tay, nhận quà. can: hàng của các đơn đang chờ. vaoBep(k, n): nấu cho đủ n phần. */
export function moiLam(s, d, can, dien, vaoBep) {
  const bep = (o) => {
      for (const [k, n] of Object.entries(o)) if (P.laMon(k) || P.laNl(k)) vaoBep(k, n);
    },
    giu = (g) => Math.min(can[g] ?? 0, 3);
  const th = V.thieuPho(s);
  bep(th);
  for (const g in th) V.gopPho(s, g, giu(g));
  const t = V.tayPho(s);
  if (t && !t.du) viecTay(s, t.k);
  {
    const r = V.xongPho(s);
    if (r) dien(d, `phố ${r.t} ${r.n + 1}`, 'pho');
  }
  for (const [w, v] of nho(s)) {
    if (v.k === 'mang') {
      bep(v.thieu);
      for (const g in v.thieu) N.duaNho(s, w, g, giu(g));
    }
    if (v.k === 'chup') {
      const ds = [{ id: `p-${w}`, sao: v.sao }];
      catAnh(s, ds);
      N.baoChup(s, ds, v.mon ? [v.mon] : []);
    }
    if (v.k === 'tay') viecTay(s, v.viec);
    if (v.k === 'dat') {
      if (!s.do.some((o) => o.k === v.canh || R.ITEMS[o.k].goc === v.canh)) bay(s, v.canh);
      bay(s, v.mon, v.canh);
    }
  }
  for (const w of N.dangNho(s)) {
    const r = N.xongNho(s, w);
    if (r) dien(d, `lời nhờ ${w} ${N.soLoi(s, w)}`, 'nho');
  }
}
