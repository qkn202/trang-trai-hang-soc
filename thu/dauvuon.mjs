// Máy tự đấu Vườn Thủ để chỉnh độ khó. node dauvuon.mjs [số lần mỗi màn] [màn,...]
import '../tro/muc.js';
import '../tro/vuon-luat.js';
const V = globalThis.VuonLuat,
  { Tran, man, CAY, choMan, HANG } = V;
export function chonThe(cfg) {
  const co = choMan(cfg.m),
    uu = ['buom', 'xuctu', 'bay', 'vac', 'soi', 'lua', 'duoc', 'gai', 'sam', 'bi'];
  return uu.filter((k) => co.includes(k) && !(cfg.troi === 'mua' && k === 'lua')).slice(0, 6);
}
/** Người chơi trung bình: mỗi 0,7 giây làm nhiều nhất một việc, không nhìn trước đợt quân. */
/**
 * P: thói quen của người chơi: nb trần số bướm, d bướm theo màn, ng máu mỗi súng thì mới thêm súng, vac cụm đáng nổ,
 * giu nắng để dành vạc khi có khổng lồ, uu thứ tự thẻ.
 */
export const THUONG = { nb: 10, d: 8, b0: 5, ng: 120, vac: 900, xa: 0.4, giu: 0, dat: 0, san: 5, day: [5, 4, 6] };
/**
 * Dùng bùa như người chơi. gioi 0: tay thường, búa hồi xong tám giây mới nhớ ra, Tinh Hoa để dành tới lúc sắp thủng,
 * chọn thẻ theo ý thích. gioi 1: biết chọn thẻ, đập đúng lúc, dời súng từ làn vắng sang làn nguy. Trả true nếu vừa làm
 * một việc.
 */
export function buaMay(T, cfg, gioi) {
  if (!cfg.bua) return false;
  if (T.moi) {
    const uu = ['bunhin', 'lua', 'tinh', 'nang', 'sam', 'gai', 'bang', 'tay', 'hoi', 'lai', 'thanh'];
    T.chonThe(gioi ? T.moi.slice().sort((a, b) => uu.indexOf(a) - uu.indexOf(b))[0] : T.moi[0]);
    return true;
  }
  const L = T.lun.filter((e) => !e.ha && e.y > 0.2);
  if (!L.length) return false;
  const R = T.tamBua(),
    n = T.dauBua();
  if (T.hoiBua.bua > 0) T.ranh = T.t;
  if (T.hoiBua.bua <= 0 && (gioi || T.t - (T.ranh ?? 0) > 8)) {
    const b = L.map((e) => ({
      e,
      s: L.filter((x) => Math.hypot(x.x - Math.round(e.x), (x.y - e.y) * 0.95) <= R).reduce(
        (s, x) => s + Math.min(x.mau, n),
        0,
      ),
    })).sort((a, b) => b.s - a.s)[0];
    if (
      b.s >= (b.e.y > 5 ? 40 : gioi ? 100 : 150) &&
      T.dap(Math.round(b.e.x), Math.min(7, Math.max(0, Math.floor(b.e.y))))
    )
      return true;
  }
  if (T.tinh > 0) {
    const nguy = L.slice().sort((a, b) => b.y - a.y)[0];
    if (nguy.y > (gioi ? 3 : 4.2) || (gioi && T.tinh >= 3)) {
      const c = Math.round(nguy.x),
        p = T.o[c]
          .filter((q) => q && !q.da && q.h > nguy.y - 0.5)
          .sort(
            (a, b) =>
              (['xuctu', 'soi', 'lua', 'bay'].includes(b.k) ? b.sao : 0) -
              (['xuctu', 'soi', 'lua', 'bay'].includes(a.k) ? a.sao : 0),
          )[0];
      if (p && p.k !== 'buom' && p.k !== 'vac' && T.nap(p.c, p.h)) return true;
    }
  }
  if (gioi && T.hoiBua.gang <= 0) {
    const suc = (c) => L.filter((e) => Math.round(e.x) === c).reduce((s, e) => s + e.mau, 0),
      ban = (c) => T.o[c].reduce((s, p) => s + (['xuctu', 'soi', 'lua'].includes(p?.k) ? p.sao : 0), 0),
      lan = cfg.lan.map((c) => ({ c, v: suc(c) / (ban(c) + 0.5) })).sort((a, b) => b.v - a.v),
      x = lan[0],
      y = lan.filter((q) => !suc(q.c) && ban(q.c) > 1).at(-1);
    if (x.v > 350 && y) {
      const p = T.o[y.c].filter((q) => ['xuctu', 'soi', 'lua'].includes(q?.k)).sort((a, b) => b.sao - a.sao)[0],
        h = [6, 5, 4].find((h) => T.kieuNhac(p.c, p.h, x.c, h));
      if (h !== undefined && T.nhac(p.c, p.h, x.c, h)) return true;
    }
  }
  return false;
}
export function dau(m, hat, gioi = 1, suc = 0, P = THUONG, bua = true) {
  if (suc) {
    (globalThis.MUC ??= {})['vuon-thu'] ??= [];
    globalThis.MUC['vuon-thu'][m - 1] = suc;
  }
  const cfg = man(m, hat),
    T = new Tran(cfg, P.the?.filter((k) => choMan(m).includes(k)).slice(0, 6) ?? chonThe(cfg)),
    nghi = 0.7 / gioi;
  let k = 0;
  const lan = [...cfg.lan];
  while (!T.xong && T.t < 420) {
    T.buoc(1 / 30);
    T.su.length = 0;
    if ((k -= 1 / 30) > 0) continue;
    k = nghi;
    if (bua && buaMay(T, cfg, P === THUONG ? 0 : 1)) continue;
    const hang = (c) => Array.from({ length: HANG }, (_, h) => T.o[c][h]),
      dem = (q) => T.o.flat().filter((p) => p?.k === q).length,
      sosao = (q) => T.o.flat().reduce((n, p) => n + (p?.k === q ? p.sao : 0), 0);
    const nguy = lan.map((c) => {
      const e = T.lun.filter((x) => x.c === c && !x.ngam),
        hoa = hang(c).reduce((n, p) => n + (['xuctu', 'soi', 'lua'].includes(p?.k) ? p.sao * (p.he ? 1.4 : 1) : 0), 0);
      return { c, hoa, e, mau: e.reduce((n, x) => n + x.mau, 0), gan: Math.max(-1, ...e.map((x) => x.y)) };
    });
    const dat = (q, c, hs) => {
      for (const h of hs) if ((q !== 'vac' || T.kieu('vac', c, h) === 'moi') && T.trong(q, c, h)) return true;
      return false;
    }; /* vạc thả lên cây là lai chứ không nổ: muốn nổ thì phải thả vào ô trống */
    const dong = nguy
      .flatMap((n) => n.e)
      .find(
        (x) =>
          T.lun.filter((y) => Math.hypot(y.x - x.x, y.y - x.y) < 1.5).reduce((s, y) => s + Math.min(y.mau, 1250), 0) >
            P.vac && x.y > P.xa,
      );
    if (
      dong &&
      T.duoc('vac') &&
      dat('vac', dong.c, [
        Math.min(7, Math.floor(dong.y + 0.7)),
        Math.floor(dong.y),
        Math.min(7, Math.floor(dong.y) + 2),
      ])
    )
      continue;
    const gap = nguy.filter((n) => n.e.length && n.gan > 3).sort((a, b) => b.gan - a.gan)[0];
    if (
      gap &&
      T.duoc('bay') &&
      !hang(gap.c).some((p) => p?.k === 'bay') &&
      dat('bay', gap.c, [Math.min(6, Math.floor(gap.gan) + 1), Math.min(7, Math.floor(gap.gan) + 2)])
    )
      continue;
    const can = nguy.filter((n) => n.e.length).sort((a, b) => b.mau / (b.hoa + 0.5) - a.mau / (a.hoa + 0.5))[0],
      muon = Math.min(P.nb, P.b0 + m / P.d),
      doi = P.giu && T.the.includes('vac') && T.hoi.vac < 5 && T.nang < 150 + P.giu && T.lun.some((x) => x.k === 'to');
    if (doi) continue;
    if (sosao('buom') < muon && (sosao('buom') < 2 || !can || can.hoa > 0 || can.gan < 1.5) && T.duoc('buom')) {
      const cho = lan.flatMap((c) => [7, 6].map((h) => [c, h])).find(([c, h]) => T.kieu('buom', c, h) === 'moi');
      if (cho ? T.trong('buom', ...cho) : lan.some((c) => T.trong('buom', c, 7))) continue;
    }
    /* nửa số người chơi mở Sổ lai tạo: chưa bị dồn thì thả thẻ nào ra cây lai quý hơn, ưu tiên làn đang nặng và cây
       bậc cao */
    if (bua && T.nang > 120 && !nguy.some((n) => n.gan > 4.5)) {
      const v = [...nguy]
        .sort((a, b) => b.mau - a.mau)
        .slice(0, 3)
        .flatMap(({ c }) => T.o[c].filter((p) => p && !p.da && !['buom', 'vac', 'bay'].includes(p.k)))
        .sort((a, b) => b.sao - a.sao)
        .flatMap((p) =>
          ['buom', 'lua', 'soi']
            .filter(
              (q) =>
                T.duoc(q) &&
                T.kieu(q, p.c, p.h) === 'nhuom' &&
                (T.seRa(q, p.c, p.h)?.bac ?? 0) >
                  (V.timLai(p.k, p.he, p.sao)?.bac ?? (p.sao > 1 || q === 'buom' ? 1 : 2)),
            )
            .map((q) => [q, p]),
        )[0];
      if (v && T.trong(v[0], v[1].c, v[1].h)) continue;
    }
    const thu =
      can && can.mau / (can.hoa + 0.4) > P.ng
        ? can
        : sosao('buom') >= Math.min(P.san, muon)
          ? nguy.slice().sort((a, b) => a.hoa - b.hoa)[0]
          : null;
    if (thu) {
      const q = ['lua', 'soi', 'xuctu'].filter((q) => T.duoc(q));
      const c = thu.c,
        H = hang(c);
      if (
        T.duoc('duoc') &&
        !H.some((p) => p?.k === 'duoc') &&
        H.filter((p) => p?.k === 'xuctu').length &&
        dat('duoc', c, [3, 2])
      )
        continue;
      if (q.includes('soi') && !H.some((p) => p?.k === 'soi') && thu.hoa >= 1 && dat('soi', c, [5, 4, 6])) continue;
      if (q.includes('lua') && thu.hoa >= 1 && dat('lua', c, [6, 5, 4])) continue;
      if (
        q.includes('xuctu') &&
        dat(
          'xuctu',
          c,
          [...P.day].sort((a, b) => (T.o[c][b]?.k === 'xuctu') - (T.o[c][a]?.k === 'xuctu')),
        )
      )
        continue;
    }
    if (T.nang > 260 && T.duoc('bay')) {
      const n = nguy.find((n) => !hang(n.c).some((p) => p?.k === 'bay'));
      if (n && dat('bay', n.c, [2, 1, 3])) continue;
    }
    if (T.nang > 320 && T.duoc('gai')) {
      const n = nguy.find((n) => !T.dat[n.c].some(Boolean));
      if (n && dat('gai', n.c, [1, 3, 0])) continue;
    }
  }
  return { thang: T.xong === 1, bu: T.bu.filter(Boolean).length, t: Math.round(T.t), ha: T.ha };
}
if (process.argv[1]?.endsWith('dauvuon.mjs')) {
  const lan = Number(process.argv[2] ?? 6),
    ds =
      process.argv[3]?.split(',').map(Number) ??
      Array.from({ length: 30 }, (_, i) => i * 5 + 1)
        .concat([2, 3, 4, 10, 20, 50, 100, 150])
        .sort((a, b) => a - b);
  let d = '';
  for (const m of ds) {
    const r = Array.from({ length: lan }, (_, i) => dau(m, i));
    d += `${m}:${r.filter((x) => x.thang).length}/${lan} bù${(r.reduce((n, x) => n + x.bu, 0) / lan).toFixed(1)} ${Math.round(r.reduce((n, x) => n + x.t, 0) / lan)}s ${man(m).troi}${man(m).vua ? ' VUA' : ''} | `;
  }
  console.log(d);
}
