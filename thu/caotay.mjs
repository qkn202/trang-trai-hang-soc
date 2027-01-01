// Máy cao tay: chơi có chiến thuật chứ không chỉ bấm nhanh. dokho.mjs dùng để biết trò có thưởng cho người biết tính
// hay không.
import { dau, buaMay } from './dauvuon.mjs';
import '../tro/muc.js';
import '../tro/vuon-luat.js';
const { Tran, man, choMan, HANG } = globalThis.VuonLuat;

/**
 * Màn có lùn khổng lồ: thêm bướm, để dành nắng và vạc cho khổng lồ, súng đứng lùi về sau. Con số dò được bằng cách cho
 * máy chơi thử bảy mươi thói quen khác nhau.
 */
const CHONG_TO = {
  nb: 12,
  d: 11,
  b0: 5.2,
  ng: 172,
  vac: 1070,
  xa: 2.2,
  giu: 17,
  san: 7,
  day: [6, 5, 4],
  the: ['buom', 'xuctu', 'vac', 'bay', 'gai', 'soi', 'duoc'],
};
/** Xem trước quân của màn rồi mới chọn cách bày, như người chơi giỏi. */
export const vuonGioi = (m, hat, nghi = 0.7, bua = true) =>
  man(m, hat)
    .dot.flat()
    .some((q) => q.k === 'to')
    ? dau(m, hat, 0.7 / nghi, 0, CHONG_TO, bua)
    : vuonKhon(m, hat, nghi, bua);

/**
 * Vườn Thủ: gai sát đất đặt ngay trước bẫy dây leo để kẻ dừng lại cắn bẫy đứng trên gai; nắng trước, súng sau; vạc để
 * dành cho cụm đông.
 */
export function vuonKhon(m, hat, nghi = 0.7, bua = true) {
  const cfg = man(m, hat),
    co = choMan(m),
    uu = (
      cfg.dot.flat().some((q) => q.k === 'to')
        ? ['buom', 'xuctu', 'vac', 'soi', 'bay', ...(co.includes('duoc') ? ['duoc'] : []), 'gai', 'lua']
        : ['buom', 'xuctu', 'bay', 'gai', 'vac', 'soi', 'sam', 'lua', 'duoc', 'bi']
    )
      .filter((k) => co.includes(k))
      .slice(0, 6),
    T = new Tran(cfg, uu),
    lan = [...cfg.lan];
  let k = 0;
  const BAY = 3,
    GAI = 2; // hàng của bẫy và của gai
  while (!T.xong && T.t < 420) {
    T.buoc(1 / 30);
    T.su.length = 0;
    if ((k -= 1 / 30) > 0) continue;
    k = nghi;
    if (bua && buaMay(T, cfg, 1)) continue;
    const o = (c, h) => T.cay(c, h),
      dem = (q) => T.o.flat().reduce((n, p) => n + (p?.k === q ? p.sao : 0), 0),
      dat = (q, c, h) => T.duoc(q) && T.kieu(q, c, h) && (q !== 'vac' || T.kieu(q, c, h) === 'moi') && T.trong(q, c, h);
    const L = lan.map((c) => {
      const e = T.lun.filter((x) => x.c === c),
        mau = e.reduce((n, x) => n + x.mau, 0);
      let bh =
        [BAY, BAY + 1, BAY - 1].find((h) => o(c, h)?.k === 'bay') ??
        [BAY, BAY + 1, BAY - 1].find((h) => !T.o[c][h] && !T.o[c][h - 1]?.da) ??
        BAY;
      const gh = bh - 1,
        g = T.gai(c, gh)?.sao ?? 0,
        ban = T.o[c].reduce(
          (n, p) => n + (['xuctu', 'soi', 'lua'].includes(p?.k) ? p.sao * (p.k === 'soi' ? 1.2 : 1) : 0),
          0,
        );
      return {
        c,
        e,
        mau,
        bh,
        gh,
        g,
        bay: o(c, bh)?.k === 'bay' ? o(c, bh) : null,
        ban,
        gan: Math.max(-1, ...e.map((x) => x.y)),
      };
    });
    /* lùn khổng lồ giẫm nát gai và bẫy: để dành vạc, dồn súng và hoa sói vào làn đó */
    const kl = L.map((n) => ({ n, x: n.e.filter((q) => q.k === 'to').sort((a, b) => b.y - a.y)[0] }))
      .filter((q) => q.x)
      .sort((a, b) => b.x.y - a.x.y);
    /* nhìn trước đợt sau: làn nào có khổng lồ thì dựng sẵn súng ba bậc, gốc đuốc phía trước và hoa sói làm chậm */
    const toi = [...T.hang, ...(T.cho < 24 ? (cfg.dot[T.dot + 1] ?? []) : [])]
        .filter((q) => q.k === 'to')
        .map((q) => L.find((n) => n.c === q.c)),
      lo = [...new Set([...kl.map((q) => q.n), ...toi])].filter(Boolean).sort((a, b) => a.ban - b.ban)[0];
    if (lo && dem('buom') >= Math.min(6, 3 + T.t / 14)) {
      const H = T.o[lo.c],
        co2 = (q) => H.some((p) => p?.k === q),
        xa = Math.max(-1, ...lo.e.map((x) => x.y)),
        cho = (h) => h > xa + 0.9;
      if (!co2('soi') && [4, 5].some((h) => cho(h) && dat('soi', lo.c, h))) continue;
      if (co2('xuctu') && !co2('duoc') && [3, 2, 4].some((h) => cho(h) && dat('duoc', lo.c, h))) continue;
      if (lo.ban < 7 && [6, 5, 4].some((h) => cho(h) && dat('xuctu', lo.c, h))) continue;
    }
    if (kl.length) {
      const { n, x } = kl[0];
      if (T.duoc('vac')) {
        if (x.y > 0.2 && [0, 1, -1].some((d) => dat('vac', n.c, Math.max(0, Math.min(7, Math.floor(x.y + 0.5) + d)))))
          continue;
      } else if (T.the.includes('vac') && x.y > 1 && T.hoi.vac < 4 && T.nang < 260 && x.y < 5) continue;
      if (
        n.ban < 6 &&
        (!T.o[n.c].some((p) => p?.k === 'soi') ? ['soi', 'xuctu', 'lua'] : ['xuctu', 'lua', 'soi']).some((q) =>
          [5, 6, 4, 7].some((h) => h > x.y + 0.8 && dat(q, n.c, h)),
        )
      )
        continue;
      if (
        T.duoc('sam') &&
        !T.o[n.c].some((p) => p?.k === 'sam') &&
        [4, 5, 3].some((h) => h > x.y + 0.8 && dat('sam', n.c, h))
      )
        continue;
    }
    /* cứu: cụm đông thì vạc nổ */
    const dong = T.lun
      .filter((x) => !x.ngam && x.y > 0.3)
      .map((x) => ({
        x,
        s: T.lun.filter((y) => Math.hypot(y.x - x.x, y.y - x.y) < 1.5).reduce((s, y) => s + Math.min(y.mau, 1250), 0),
      }))
      .sort((a, b) => b.s - a.s)[0];
    if (
      dong &&
      dong.s > (dong.x.y > 4 ? 380 : 1000) &&
      T.duoc('vac') &&
      [0, 1, -1].some((d) => dat('vac', dong.x.c, Math.max(0, Math.min(7, Math.floor(dong.x.y + 0.5) + d))))
    )
      continue;
    const ds = L.filter((n) => n.e.length).sort(
      (a, b) => b.mau / (1 + b.g * 3 + b.ban) - a.mau / (1 + a.g * 3 + a.ban),
    );
    let lam = false;
    for (const n of ds) {
      if (n.gan > n.bh + 0.2 && !n.bay) {
        const h = Math.min(6, Math.floor(n.gan) + 1);
        if (dat('bay', n.c, h)) {
          lam = true;
          break;
        }
      }
      if (!n.bay && n.gan > -0.4 && dat('bay', n.c, n.bh)) {
        lam = true;
        break;
      }
      if (n.bay && n.bay.mau < n.bay.day * 0.35 && n.bay.sao < 3 && dat('bay', n.c, n.bay.h)) {
        lam = true;
        break;
      }
      if (n.bay && n.bay.mau < 700 && T.duoc('bi') && dat('bi', n.c, n.bay.h)) {
        lam = true;
        break;
      }
      if (co.includes('gai')) {
        if (n.g < (n.mau > 900 ? 3 : n.mau > 350 ? 2 : 1) && dat('gai', n.c, n.gh)) {
          lam = true;
          break;
        }
      }
      if (
        n.ban < (co.includes('gai') ? (n.mau > 500 ? 2 : 1) : 1 + n.mau / 260) &&
        ['xuctu', 'soi'].some((q) => [5, 4, 6].some((h) => dat(q, n.c, h)))
      ) {
        lam = true;
        break;
      }
    }
    if (lam) continue;
    const kho = ds.some((n) => n.mau / (1 + n.g * 3 + n.ban) > 200);
    if (!kho && dem('buom') < 11 && T.duoc('buom')) {
      const x =
        lan.flatMap((c) => [7, 6].map((h) => [c, h])).find(([c, h]) => T.kieu('buom', c, h) === 'moi') ??
        lan.map((c) => [c, 7]).find(([c, h]) => o(c, h)?.k === 'buom' && o(c, h).sao < 3);
      if (x && dat('buom', ...x)) continue;
    }
    /* dư nắng thì lai: xúc tu lửa thả thêm bướm thành phượng hoàng, thêm vạc nữa thành bậc cao nhất; không có lửa
       thì pháo */
    if (T.nang > 330) {
      const S = T.o.flat().filter((p) => p?.k === 'xuctu'),
        lai = (q, f) =>
          T.duoc(q) &&
          S.filter(f)
            .sort((a, b) => b.sao - a.sao)
            .some((p) => T.seRa(q, p.c, p.h) && T.trong(q, p.c, p.h));
      if (
        lai('vac', (p) => p.he === 'phuong') ||
        lai('buom', (p) => p.he === 'lua' && p.sao > 1) ||
        lai('lua', (p) => !p.he && p.sao > 1) ||
        (!kl.length && !toi.length && lai('vac', (p) => !p.he && p.sao > 1))
      )
        continue;
    }
    if (T.nang > 210) {
      const n = L.slice().sort((a, b) => a.g * 3 + a.ban + (a.bay ? 1 : 0) - b.g * 3 - b.ban - (b.bay ? 1 : 0))[0];
      if (!n.bay && dat('bay', n.c, n.bh)) continue;
      if (co.includes('gai') && n.g < 3 && dat('gai', n.c, n.gh)) continue;
      if (['xuctu', 'soi', 'lua', 'sam'].some((q) => [5, 4, 6].some((h) => dat(q, n.c, h)))) continue;
    }
  }
  return { thang: T.xong === 1, bu: T.bu.filter(Boolean).length, t: Math.round(T.t) };
}

/**
 * Chiếm Thành: chọn một tháp vừa sức rồi dồn mọi tháp vào đó; không gửi quân nhỏ giọt; để dành sao băng và phúc lạc cho
 * lượt đánh lớn.
 */
export function thanhKhon(E, Kit) {
  return (man, bien, nghi, r, them = {}) => {
    const s = E.createGameState(man, { variant: bien, suc: Kit.muc('chiem-thanh', man, 1), ...them }),
      ta = s.playerFaction,
      dich = s.enemyFaction;
    let t = nghi,
      muc = null;
    const D = (a, b) => Math.hypot(a.x - b.x, a.y - b.y),
      thu = (d) => d.troops * E.ARCHETYPE_META[d.archetype].defMult * (d.shieldTimer > 0 ? 2 : 1);
    for (let n = 0; n < 6000 && s.status === 'playing'; n++) {
      if ((t -= 0.05) <= 0) {
        t = nghi * (0.6 + 0.8 * r());
        const nha = s.towers.filter((x) => x.owner === ta),
          tong = nha.reduce((a, x) => a + x.troops, 0),
          den = (d) => s.troops.filter((u) => u.toId === d.id && u.owner === ta).length;
        if (muc !== null && s.towers[muc].owner === ta) muc = null;
        const nguy = nha
          .map((x) => ({ x, n: s.troops.filter((u) => u.toId === x.id && u.owner !== ta).length }))
          .sort((a, b) => b.n - a.n)[0];
        if (nguy && nguy.n > 9 && nguy.x.troops < nguy.n + 4 && s.spells.protego > 0) {
          E.castSpell(s, 'protego');
          continue;
        }
        if (muc === null || r() < 0.12) {
          let hay = null;
          for (const d of s.towers) {
            if (d.owner === ta) continue;
            const g = nha.map((x) => D(x, d)).sort((a, b) => a - b),
              gan = g[0] ?? 0,
              can = thu(d) + (d.owner === dich ? (gan / 112) * 1.1 + 3 : 0) - den(d),
              du = nha.filter((x) => D(x, d) < gan + 260).reduce((a, x) => a + Math.max(0, x.troops - 2), 0);
            if (can > du * 1.05) continue;
            const v =
              (d.owner === dich ? 26 : 10) +
              (d.archetype === 'barracks' ? 14 : d.archetype === 'turret' ? 5 : 0) -
              can * 0.9 -
              gan * 0.07 +
              r() * 3;
            if (!hay || v > hay.v) hay = { v, id: d.id };
          }
          if (hay) muc = hay.id;
          else if (muc === null) {
            const L = s.towers.filter((d) => d.owner === dich).sort((a, b) => thu(a) - thu(b))[0];
            if (L && tong > thu(L) * 1.6) muc = L.id;
          }
        }
        if (muc === null) continue;
        const d = s.towers[muc],
          ra = nha
            .filter((x) => x.troops > 5 && !E.getOutgoingLanes(s, x.id).some((l) => l.toId === muc))
            .sort((a, b) => D(a, d) - D(b, d))[0];
        const lon = d.owner === dich && thu(d) > 13;
        if (lon && s.spells.meteor > 0 && nha.some((x) => E.getOutgoingLanes(s, x.id).some((l) => l.toId === muc))) {
          E.castSpell(s, 'meteor', muc);
          continue;
        }
        if (ra) {
          for (const l of E.getOutgoingLanes(s, ra.id)) if (s.towers[l.toId].owner === ta) E.removeLane(s, l.id);
          E.addOrToggleLane(s, ra.id, muc, ta);
        } else if (s.spells.surge > 0 && d.owner === dich) E.castSpell(s, 'surge');
        for (const x of nha)
          for (const l of E.getOutgoingLanes(s, x.id))
            if (s.towers[l.toId].owner === ta && s.towers[l.toId].troops > 25) {
              E.removeLane(s, l.id);
              break;
            }
      }
      s.events.length = 0;
      E.stepGame(s, 0.05);
    }
    return { thang: s.status === 'won', t: s.elapsed };
  };
}
