// Mở các trò mà không cần trình duyệt, rồi cho máy chơi như người: tay thường thì nhìn sót, tay giỏi thì ít sót.
// dokho.mjs và soanman.mjs dùng chung.
import { readFileSync } from 'node:fs';
const DAY = new URL('../tro/', import.meta.url),
  doc = (f) => readFileSync(new URL(f, DAY), 'utf8');
/** Vật giả thay cho trang web: gọi gì cũng trả về chính nó. */
export const GIA = new Proxy(function () {}, {
  get: (t, k) =>
    k === Symbol.toPrimitive
      ? () => 0
      : k === Symbol.iterator
        ? () => [][Symbol.iterator]()
        : k === 'then'
          ? undefined
          : GIA,
  apply: () => GIA,
  construct: () => GIA,
  set: () => true,
  has: () => true,
  deleteProperty: () => true,
});
const goc = {};
try {
  new Function('window', doc('muc.js'))(goc);
} catch {
  /* chưa soạn lần nào */
}
new Function('window', 'document', doc('khung.js'))(goc, GIA);
export const Kit = goc.HSKit,
  MUC = (goc.MUC ??= {});
/**
 * Tỉ lệ thắng ngay ván đầu mà tay giỏi nên có (dichGioi) và sàn của tay thường (dich) ở từng màn. Màn trùm khó hơn một
 * bậc, màn ngay sau đó nghỉ một nhịp.
 */
const DUONG = [
  [1, 1],
  [3, 1],
  [5, 0.96],
  [10, 0.91],
  [20, 0.74],
  [30, 0.63],
  [50, 0.48],
  [80, 0.35],
  [120, 0.25],
  [150, 0.18],
];
const DUONG_GIOI = [
  [1, 1],
  [10, 1],
  [20, 0.97],
  [30, 0.94],
  [50, 0.88],
  [80, 0.8],
  [120, 0.72],
  [150, 0.65],
];
const noiSuy = (D, m) => {
  const i = D.findIndex(([a]) => a >= m),
    [x1, y1] = D[Math.max(0, i - 1)],
    [x2, y2] = D[i],
    y = x2 === x1 ? y2 : y1 + ((y2 - y1) * (m - x1)) / (x2 - x1);
  return Math.max(0, Math.min(1, m < 6 ? y : y - (m % 10 === 0 ? 0.07 : 0) + (m % 10 === 1 ? 0.05 : 0)));
};
export const dich = (m) => noiSuy(DUONG, m);
export const dichGioi = (m) => noiSuy(DUONG_GIOI, m);
/** Kit giả: chỉ giữ số màn, kết quả ván. */
const kitGia = (kq) => ({
  ...Kit,
  create: (g) => {
    kq.game = g;
    return new Proxy(
      {
        begin: () => {
          kq.thang = null;
        },
        variant: () => kq.bien ?? 0,
        dangDo: () => null,
        giup: () => kq.giup ?? 0,
        win: (r) => {
          kq.thang = true;
          kq.r = r;
        },
        lose: (r) => {
          kq.thang = false;
          kq.r = r;
        },
        elapsedMs: () => kq.ms ?? 0,
        stage_: 0,
        isCardOpen: () => false,
      },
      { get: (t, k) => (k in t ? t[k] : k === 'stage' ? kq.man : GIA) },
    );
  },
});
/** Chạy đoạn mã chính của một trò và lấy ra các hàm bên trong. */
export function mo(tep, ra, them = {}) {
  const h = doc(tep),
    kq = {},
    m = [...h.matchAll(/<script(?: id="[\w-]+")?>([\s\S]*?)<\/script>/g)].map((x) => x[1]).pop(),
    i = m.lastIndexOf('})();'),
    W = new Proxy(
      { HSKit: kitGia(kq) },
      {
        get: (t, k) => (k in t ? t[k] : (them[k] ?? GIA)),
        set: (t, k, v) => {
          t[k] = v;
          return true;
        },
      },
    );
  const ten = {
    window: W,
    document: GIA,
    HSKit: W.HSKit,
    localStorage: GIA,
    performance: { now: () => kq.ms ?? 0 },
    requestAnimationFrame: () => 0,
    cancelAnimationFrame: () => 0,
    setTimeout: (f) => {
      (kq.hen ??= []).push(f);
      return 0;
    },
    clearTimeout: () => 0,
    setInterval: (f) => {
      kq.nhip = f;
      return 0;
    },
    clearInterval: () => 0,
    addEventListener: () => 0,
    matchMedia: () => ({ matches: true }),
    Image: GIA,
    Path2D: GIA,
    Audio: GIA,
    ResizeObserver: GIA,
    IntersectionObserver: GIA,
    MutationObserver: GIA,
    navigator: GIA,
    location: { search: '', origin: '' },
    parent: GIA,
    getComputedStyle: () => GIA,
    innerWidth: 390,
    innerHeight: 844,
    devicePixelRatio: 1,
    URLSearchParams,
    NgocHinh: GIA,
    AnHinh: GIA,
    ...them,
  };
  const x = {};
  new Function(...Object.keys(ten), '__ra', `${m.slice(0, i)}\n;Object.assign(__ra, { ${ra} });\n${m.slice(i)}`)(
    ...Object.values(ten),
    x,
  );
  return { ...x, kq };
}
const chon = (a, r) => a[Math.floor(r() * a.length)];

/* ---- Khảm Ngọc: xếp từng khối, tránh để bàn lởm chởm, chừa chỗ cho khối còn trong khay. Tay thường nhìn sót và ước
   lượng lệch ---- */
export function khamNgoc() {
  const G = mo(
      'kham-ngoc.html',
      'state, setupStage, placePieceOnBoard, canPlacePieceAt, applyPlaceAndClearMask, gridToRowMasks, performRevive, GRID',
    ),
    bit = new Uint8Array(256);
  for (let i = 1; i < 256; i++) bit[i] = bit[i >> 1] + (i & 1);
  /** Số cạnh giữa ô có và ô trống (mép bàn coi như có): càng ít thì bàn càng gọn. */
  const gon = (m) => {
      let n = 0;
      for (let r = 0; r < 8; r++) {
        const x = m[r];
        n += bit[(x ^ ((x << 1) | 1)) & 255] + (x & 128 ? 0 : 1) + bit[x ^ (r ? m[r - 1] : 255)];
      }
      return n + bit[m[7] ^ 255];
    },
    day = (m) => {
      let n = 0;
      for (let r = 0; r < 8; r++) n += bit[m[r]];
      return n;
    };
  const to = (m) => {
    let a = 0,
      b = 0,
      c = 0;
    for (let r = 0; r < 8; r++) {
      const x = ~m[r] & 255;
      if (x & (x >> 1) & (x >> 2) & (x >> 3) & (x >> 4)) b = 1;
      if (r < 6) {
        const y = ~(m[r] | m[r + 1] | m[r + 2]) & 255;
        if (y & (y >> 1) & (y >> 2)) a = 1;
        if (r < 4 && ~(m[r] | m[r + 1] | m[r + 2] | m[r + 3] | m[r + 4]) & 255) c = 1;
      }
    }
    return a * 5 + b * 3 + c * 3;
  };
  const vua = (m, p) => {
    for (let a = 0; a <= 8 - p.rows; a++)
      for (let b = 0; b <= 8 - p.cols; b++) if (p.cells.every(([i, j]) => !(m[a + i] & (1 << (b + j))))) return true;
    return false;
  };
  const f = (man, bien, nhin, r, hoi = 1, lech = 5, toiDa = 700) => {
    G.kq.man = man;
    G.kq.bien = bien;
    G.setupStage(man);
    const s = G.state,
      ngoc = s.gemGoals.length > 0;
    let di = 0;
    f.vet = [];
    while (di < toiDa) {
      if (s.status === 'won') return { thang: true, di };
      if (s.status !== 'playing') {
        if (hoi && s.revivesLeft > 0) {
          G.performRevive();
          continue;
        }
        return { thang: false, di };
      }
      const m = G.gridToRowMasks(s.grid);
      let hay = null;
      s.tray.forEach((p, k) => {
        if (!p) return;
        const kia = s.tray.filter((q, i) => q && i !== k);
        for (let a = 0; a <= 8 - p.rows; a++)
          for (let b = 0; b <= 8 - p.cols; b++) {
            if (!G.canPlacePieceAt(p, a, b)) continue;
            const { next, clearedLines: x } = G.applyPlaceAndClearMask(m, p, a, b);
            let q = 0;
            if (x && ngoc) {
              for (let i = 0; i < 8; i++) {
                let h = 1,
                  c = 1;
                for (let j = 0; j < 8; j++) {
                  if (!(m[i] & (1 << j)) && !p.cells.some(([u, v]) => u + a === i && v + b === j)) h = 0;
                  if (!(m[j] & (1 << i)) && !p.cells.some(([u, v]) => u + a === j && v + b === i)) c = 0;
                }
                if (h) for (let j = 0; j < 8; j++) q += !!s.grid[i][j]?.gemId;
                if (c) for (let j = 0; j < 8; j++) q += !!s.grid[j][i]?.gemId;
              }
            }
            const d =
              x * 7 +
              (x > 1 ? x * 3 : 0) +
              q * 1.6 -
              gon(next) * 0.9 -
              day(next) * 0.32 +
              to(next) -
              kia.reduce((n, o) => n + (vua(next, o) ? 0 : 16), 0) +
              r() * lech -
              (r() > nhin ? 12 : 0);
            if (!hay || d > hay.d) hay = { d, k, a, b };
          }
      });
      if (!hay) return { thang: false, di };
      G.placePieceOnBoard(hay.k, hay.a, hay.b);
      di++;
      if (f.ghi) f.vet.push([s.score, s.gemGoals.reduce((n, g) => n + g.cleared, 0)]);
    }
    return { thang: false, di };
  };
  f.G = G;
  return f;
}

/* ---- Gỡ Ấn: thấy ấn vừa hộp thì gỡ, thỉnh thoảng gỡ bừa; tay giỏi khi phải gỡ bừa thì chọn màu sắp có hộp ---- */
export function goAn() {
  const G = mo(
    'go-an.html',
    'generateStage, computeScrewBlockedBy, getStageConfig, STAGE_STEPS, sweepsOf, extraHolesOf, BUFFER_CAPACITY, ACTIVE_BOX_COUNT, BOX_SLOTS, verifyStageSolvable',
  );
  G.kq.man = 1;
  const kho = new Map(),
    ban = (m, h) => {
      const k = `${m}.${h}`;
      if (!kho.has(k)) kho.set(k, G.generateStage(m, h));
      return kho.get(k);
    };
  const f = (man, hat, nham, r, khon = 0, quet = G.sweepsOf(man), lo = G.extraHolesOf(man)) => {
    const g = { ...ban(man, hat ?? Kit.muc('go-an', man, 1)) },
      het = new Set(),
      P = new Set(g.plates.map((p) => p.id)),
      con = new Map(),
      giu = [];
    for (const s of g.screws) con.set(s.plateId, (con.get(s.plateId) || 0) + 1);
    let ke = 0,
      da = 0,
      q = quet,
      them = lo;
    const hop = Array.from({ length: G.ACTIVE_BOX_COUNT }, () =>
      ke < g.boxQueue.length ? { m: g.boxQueue[ke++], n: 0 } : null,
    );
    const don = () => {
      for (let lai = true; lai; ) {
        lai = false;
        hop.forEach((h, b) => {
          if (!h) return;
          for (let i = giu.length - 1; i >= 0 && h.n < G.BOX_SLOTS; i--)
            if (giu[i] === h.m) {
              giu.splice(i, 1);
              h.n++;
              lai = true;
            }
          if (h.n >= G.BOX_SLOTS) {
            hop[b] = ke < g.boxQueue.length ? { m: g.boxQueue[ke++], n: 0 } : null;
            lai = true;
          }
        });
      }
    };
    let cho = G.BUFFER_CAPACITY;
    const bo = (s) => {
      het.add(s.id);
      con.set(s.plateId, con.get(s.plateId) - 1);
      if (!con.get(s.plateId)) P.delete(s.plateId);
    };
    /* quét khay: gom trọn một hộp của màu nhiều nhất trong khay, thiếu thì lấy thẳng trên bàn */
    const quetKhay = () => {
        const d = {};
        for (const c of giu) d[c] = (d[c] ?? 0) + 1;
        const c = +Object.keys(d).sort((a, b) => d[b] - d[a])[0];
        let h = hop.findIndex((x) => x && x.m === c),
          can = h >= 0 ? G.BOX_SLOTS - hop[h].n : G.BOX_SLOTS;
        for (let i = giu.length - 1; i >= 0 && can; i--)
          if (giu[i] === c) {
            giu.splice(i, 1);
            can--;
          }
        for (const s of g.screws)
          if (can && !het.has(s.id) && s.colorIdx === c) {
            bo(s);
            can--;
          }
        if (h >= 0) hop[h] = ke < g.boxQueue.length ? { m: g.boxQueue[ke++], n: 0 } : null;
        else {
          const j = g.boxQueue.indexOf(c, ke);
          if (j >= 0) (g2.push(j), (g.boxQueue = g.boxQueue.filter((_, i) => i !== j)));
        }
        don();
      },
      g2 = [];
    while (het.size < g.screws.length) {
      const mo_ = g.screws.filter(
        (s) =>
          !het.has(s.id) &&
          s.iceCount <= da &&
          !(s.lockedByScrewId && !het.has(s.lockedByScrewId)) &&
          !G.computeScrewBlockedBy(s, g.plates, P),
      );
      if (!mo_.length) return { thang: false, da };
      const vua = mo_.filter((s) => hop.some((h) => h && h.m === s.colorIdx));
      let pool = vua.length && r() > nham ? vua : mo_;
      if (!vua.length && r() < khon) {
        const sau = g.boxQueue.slice(ke, ke + 2),
          t = mo_.filter((s) => sau.includes(s.colorIdx));
        if (t.length) pool = t;
      }
      /* tay giỏi: gỡ màu có hộp trước; phải gửi khay thì chọn màu đã có trong khay hoặc sắp có hộp, và ưu tiên làm
         rơi tấm che */
      const cham = (s) => {
          const h = hop.find((x) => x && x.m === s.colorIdx),
            sau = g.boxQueue.indexOf(s.colorIdx, ke) - ke;
          return (
            (h ? 100 + h.n * 20 : giu.filter((c) => c === s.colorIdx).length * 18 - (sau < 0 ? 9 : sau) * 7) +
            (con.get(s.plateId) === 1 ? 14 : 0) +
            r() * 12
          );
        },
        tot = khon >= 0.8 ? mo_.map((s) => [cham(s), s]).sort((a, b) => b[0] - a[0])[0][1] : null;
      const s = tot ?? chon(pool, r),
        h = hop.find((h) => h && h.m === s.colorIdx);
      if (!h && giu.length >= cho) {
        if (them-- > 0) {
          cho += 1;
          continue;
        }
        if (q-- > 0) {
          quetKhay();
          continue;
        }
        return { thang: false, da };
      }
      het.add(s.id);
      da++;
      con.set(s.plateId, con.get(s.plateId) - 1);
      if (!con.get(s.plateId)) P.delete(s.plateId);
      if (h) h.n++;
      else giu.push(s.colorIdx);
      don();
    }
    return { thang: true, da };
  };
  f.G = G;
  f.kho = kho;
  return f;
}

/* ---- Chiếm Thành: mỗi lượt nghĩ kéo được một đường quân ---- */
export function chiemThanh() {
  const o = { HSKit: Kit };
  new Function('globalThis', doc('chiem-thanh.html').match(/<script id="hc-engine">([\s\S]*?)<\/script>/)[1])(o);
  const E = o.HCEngine;
  const f = (man, bien, nghi, r, them = {}) => {
    const s = E.createGameState(man, { variant: bien, suc: Kit.muc('chiem-thanh', man, 1), ...them });
    let t = nghi;
    for (let n = 0; n < 6000 && s.status === 'playing'; n++) {
      if ((t -= 0.05) <= 0) {
        t = nghi * (0.6 + 0.8 * r());
        let hay = null;
        for (const m of s.towers) {
          if (m.owner !== s.playerFaction || m.troops < 5) continue;
          const ra = E.getOutgoingLanes(s, m.id);
          if (ra.length >= E.getLaneCap(m.troops) && ra.some((l) => s.towers[l.toId].owner !== s.playerFaction))
            continue;
          for (const d of s.towers) {
            if (d.owner === s.playerFaction || ra.some((l) => l.toId === d.id)) continue;
            const gia =
              Math.hypot(d.x - m.x, d.y - m.y) * 0.65 +
              d.troops * E.ARCHETYPE_META[d.archetype].defMult * 11 -
              (d.archetype === 'barracks' ? 60 : 0) -
              m.troops * 3 +
              r() * 60;
            if (!hay || gia < hay.gia) hay = { a: m.id, b: d.id, gia };
          }
        }
        if (hay) E.addOrToggleLane(s, hay.a, hay.b, s.playerFaction);
        else if (s.elapsed > 6 && s.spells.surge > 0) E.castSpell(s, 'surge');
        else if (s.elapsed > 15 && s.spells.meteor > 0) E.castSpell(s, 'meteor', null);
        else if (s.elapsed > 20 && s.spells.protego > 0) E.castSpell(s, 'protego');
      }
      s.events.length = 0;
      E.stepGame(s, 0.05);
    }
    return { thang: s.status === 'won', t: s.elapsed, chuan: s.parTime, sao: E.computeStars?.(s) ?? 0 };
  };
  f.E = E;
  return f;
}

/* ---- Sinh Vật: tìm một đôi mất lâu hơn khi bàn đông mà ít đôi nối được; nối đúng thêm 3 giây. Tay giỏi chọn đôi để
   sau khi dồn còn nhiều đường nối (đỡ kẹt bàn), tay thường chọn bừa ---- */
export function sinhVat() {
  const G = mo('sinh-vat.html', 'moMan, bam, doi, duong, lay: () => s, eng: () => engine');
  const demDoi = (e) => {
    const g = new Map();
    for (let r = 0; r < e.rows; r++)
      for (let c = 0; c < e.cols; c++) {
        const v = e.grid[r][c];
        if (v) {
          let a = g.get(v);
          if (!a) g.set(v, (a = []));
          a.push({ r, c });
        }
      }
    let n = 0;
    for (const p of g.values())
      for (let i = 0; i < p.length; i++)
        for (let j = i + 1; j < p.length; j++) if (e.findConnectionPath(p[i], p[j])) n++;
    return n;
  };
  return (man, bien, cham, r, huyt = null, khon = false, giay = null) => {
    G.kq.man = man;
    G.kq.bien = bien;
    G.kq.ms = 0;
    G.kq.hen = [];
    G.moMan(man);
    const s = G.lay(),
      e = G.eng();
    if (giay !== null) {
      e.timeLimitSec = giay;
      e.timeRemainingSec = giay;
    }
    if (huyt !== null) s.huyt = huyt;
    const t0 = s.giay,
      h0 = s.huyt,
      cong = e.matchBonusSec;
    let doiTong = 0,
      luot = 0,
      can = 0;
    const xa = () => {
      const h = G.kq.hen;
      G.kq.hen = [];
      for (const f of h) f();
    };
    xa();
    while (!s.xong && luot++ < 400) {
      const g = {};
      s.b.forEach((v, i) => {
        if (v) (g[v.k] ??= []).push(i);
      });
      const ds = [];
      for (const k in g)
        for (let i = 0; i < g[k].length; i++)
          for (let j = i + 1; j < g[k].length; j++) if (G.duong(g[k][i], g[k][j])) ds.push([g[k][i], g[k][j]]);
      if (!ds.length) {
        xa();
        if (s.xong || !s.con) break;
        if (!G.doi()) return { thang: false, vi: 'ket', t: G.kq.ms / 1000, doi: doiTong, can, dung: h0 - s.huyt };
        continue;
      }
      const N = s.b.filter(Boolean).length,
        tb = 1 + (cham * N) / ds.length,
        tt = Math.min(40, 0.8 + tb * -Math.log(1 - r() * 0.98));
      G.kq.ms += tt * 1000;
      s.giay -= tt;
      can = Math.max(can, G.kq.ms / 1000 - doiTong * cong);
      if (s.giay <= 0) return { thang: false, vi: 'gio', t: G.kq.ms / 1000, doi: doiTong, can, dung: h0 - s.huyt };
      let ch = chon(ds, r);
      if (khon && ds.length > 1) {
        const mau =
          ds.length <= 8 ? ds : Array.from({ length: 8 }, (_, q) => ds[Math.floor(((q + r()) / 8) * ds.length)]);
        let hay = -1;
        for (const [a, b] of mau) {
          const snap = e.grid.map((row) => row.slice());
          e.grid[(a / e.cols) | 0][a % e.cols] = null;
          e.grid[(b / e.cols) | 0][b % e.cols] = null;
          if (e.shiftMode !== 'none') {
            e.applyStageShift();
            e.slideVfxQueue.length = 0;
          }
          const sc = demDoi(e) + r() * 0.5;
          e.grid = snap;
          if (sc > hay) {
            hay = sc;
            ch = [a, b];
          }
        }
      }
      s.chon = -1;
      G.bam(ch[0]);
      G.bam(ch[1]);
      xa();
      doiTong++;
    }
    return {
      thang: s.con === 0,
      vi: s.con ? 'huyt' : '',
      t: G.kq.ms / 1000,
      doi: doiTong,
      con: s.giay,
      huyt: s.huyt,
      can,
      dung: h0 - s.huyt,
    };
  };
}

/* ---- Soi Tranh: mỗi chỗ khác có một nhịp phát hiện riêng, chỗ càng mờ càng lâu ---- */
export async function soiTranh() {
  const w = {};
  new Function('window', doc('soi-ds.js'))(w);
  class Anh {
    set src(_) {
      queueMicrotask(() => this.onload());
    }
  }
  const G = mo('soi-tranh.html', 'moMan, lay: () => s', { SOI: w.SOI, Image: Anh });
  const KHO = { thuong: 1, guong: 1.5, dem: 1.7, chop: 1.4, duoi: 0.8 },
    kho = new Map();
  const bay = async (m, bien = 0) => {
    const k = `${m}.${bien}`;
    if (!kho.has(k)) {
      G.kq.man = m;
      G.kq.bien = bien;
      const p = G.moMan(m);
      await p;
      const s = G.lay();
      kho.set(k, { ch: s.ch.map((c) => c.d), can: s.can, hien: s.hien, kieu: s.kieu, mach: s.mach, gio: s.gio });
    }
    return kho.get(k);
  };
  /** Trả về số giây cần để xong, kể cả giờ phạt chạm nhầm. */
  return {
    bay,
    giay(b, tam, r, mach = b.mach) {
      const con = b.ch.slice(0, b.hien);
      let sau = b.hien,
        t = 0,
        n = 0,
        cho = 0;
      while (n < b.can && t < 900) {
        const L = con.map((d) => 1 / (tam * KHO[b.kieu] * Math.pow(1100 / d, 0.55))),
          tong = L.reduce((a, x) => a + x, 0),
          dt = -Math.log(1 - r()) / tong;
        if (cho + dt > 38 && mach > 0) {
          mach--;
          t += 38 - cho + 5;
          cho = 0;
          con.splice(Math.floor(r() * con.length), 1);
        } else {
          t += dt + 1.2 + (r() < dt / 45 ? 8 : 0);
          cho = 0;
          let x = r() * tong,
            i = 0;
          while ((x -= L[i]) > 0 && i < L.length - 1) i++;
          con.splice(i, 1);
        }
        n++;
        if (b.kieu === 'duoi' && sau < b.ch.length) con.push(b.ch[sau++]);
        if (!con.length) break;
      }
      return t;
    },
  };
}

/* ---- Kính Màu: gắn từng mảnh, đổi màu, đọc số khi kính mờ, thỉnh thoảng gắn nhầm ---- */
export function kinhMau() {
  const w = {};
  new Function('window', doc('kinh-ds.js'))(w);
  const G = mo('kinh-mau.html', 'doan', { KINH_DS: w.KINH_DS });
  return {
    doan: (m) => ({ ...G.doan(m), n: G.doan(m).k[2] }),
    van(m, tay, r) {
      const d = this.doan(m),
        chuan = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(6.283 * r()),
        nhanh = tay * Math.exp(chuan() * 0.24),
        moi = (d.mo ? 1.75 : 0.85) + (d.lan ? 0.5 : 0) + (d.kho ? 0.2 : 0),
        mau = d.kho ? 11 : 7;
      let t = mau * 1.6 * nhanh,
        sai = 0;
      for (let i = 0; i < d.n; i++) {
        t += moi * nhanh * (0.5 + r());
        if (r() < (d.mo ? 0.026 : 0.012) * tay) {
          sai++;
          t += 0.8;
        }
      }
      return { t, sai, hong: d.nham > 0 && sai >= d.nham };
    },
  };
}

/* ---- Xếp Kệ: tay thường sót loài, ước lượng lệch, lâu lâu nhấc nhầm; tay giỏi thì ít sót. Kẹt thì xin Fleur cái
   khay, mỗi ván một lần ---- */
export const TAY_KE = {
  thuong: { sot: 0.3, lech: 1.7, nham: 0.07, nghi: 1.5 },
  gioi: { sot: 0.05, lech: 0.35, nham: 0.01, nghi: 0.8 },
};
export function xepKe() {
  const o = {};
  new Function('window', doc('xep-ke-luat.js'))(o);
  const X = o.XepKe,
    kho = new Map(),
    ban = (m, b = 0) => {
      const k = `${m}.${b}`;
      if (!kho.has(k)) kho.set(k, X.banCua(m, b, Kit.mulberry32));
      return kho.get(k);
    };
  /** luot: số lượt được nhấc, bỏ trống là lấy theo muc.js. Trả về số lượt đã dùng và số giây ước chừng. */
  const f = (m, bien, tay, r, luot = null) => {
    const goc = ban(m, bien),
      s = X.sao(goc),
      T = TAY_KE[tay],
      toiDa = luot ?? goc.chuan + Kit.muc('xep-ke', m, 8);
    let di = 0,
      t = 3,
      khay = false,
      thay = {};
    const nhin = (k) => (thay[k] ??= r() > T.sot);
    while (s.con && di < toiDa) {
      let b = null;
      if (r() < T.nham) {
        const a = s.ke.flatMap((k, i) => k.lop[0].flatMap((_, j) => (X.nhac(s, i, j) ? [[i, j]] : []))),
          c = s.ke.map((_, i) => [i, X.trongO(s, i)]).filter(([, q]) => q >= 0),
          [i, j] = chon(a, r),
          L = c.filter(([q]) => q !== i);
        if (L.length) b = [i, j, ...chon(L, r)];
      }
      b ??= X.nghi(s, r, T.lech, nhin) ?? X.nghi(s, r, T.lech);
      if (!b) {
        if (khay) return { thang: false, vi: 'ket', di, t };
        khay = true;
        s.ke.push({ cho: 1, khoa: 0, lop: [[-1]] });
        t += 3;
        continue;
      }
      const k = X.dat(s, ...b);
      di++;
      t += 1 + T.nghi * (0.4 + 1.2 * r());
      if (k.bo >= 0) {
        thay = {};
        t += 0.5;
      }
    }
    return { thang: !s.con, vi: s.con ? 'luot' : '', di, t, khay };
  };
  f.X = X;
  f.ban = ban;
  return f;
}

/* ---- Dò Mìn: suy ra được thì mở, tay thường hay bỏ sót nước phải so hai số hoặc xét cả cụm, lâu lâu đọc nhầm. Kẹt
   thì nhờ Harry, hết lượt nhờ thì chọn ô trông an toàn nhất ---- */
export const TAY_BOM = {
  thuong: { sot: [0, 0.36, 0.7], nham: 0.02, lech: 0.12, nghi: [1.1, 3.2, 6] },
  gioi: { sot: [0, 0.04, 0.2], nham: 0.0025, lech: 0.02, nghi: [0.7, 1.8, 4] },
};
export function doMin() {
  const o = {};
  new Function('window', doc('do-min-luat.js'))(o);
  const D = o.DoMin;
  /** soBom bỏ trống là lấy theo luật. ban: dùng lại một bàn đã rải để đỡ mất giờ, { s, dau }. */
  const f = (m, tay, r, soBom = null, ban = null, gi = D.giup(m)) => {
    const T = TAY_BOM[tay],
      B = ban ?? f.ban(m, soBom ?? 0, r),
      s = { ...B.s, mo: B.s.mo.slice(), co: B.s.co.slice(), go: B.s.go.slice(), khien: gi[0] };
    let goi = gi[1],
      t = 2,
      di = 1;
    D.loang(s, B.dau);
    const biet = s.go.slice();
    const mo = (i) => {
      di++;
      const k = D.moO(s, i, Kit.mulberry32);
      if (k?.khien >= 0) biet[k.khien] = 1;
      return !k?.no;
    };
    for (let v = 0; v < 500 && D.con(s); v++) {
      let k = D.suy(s, biet);
      if (k && r() < T.sot[k.bac - 1]) k = null;
      t += k ? T.nghi[k.bac - 1] * (0.5 + r()) : 4;
      if (!k && goi > 0) {
        goi--;
        const g = D.mach(s);
        if (g) {
          D.moO(s, g.an, Kit.mulberry32);
          continue;
        }
      }
      if (k) {
        for (const j of k.bom) {
          biet[j] = 1;
          t += 0.7;
        }
        for (const j of k.an) {
          if (s.mo[j]) continue;
          if (r() < T.nham) {
            const q = s.ke[j].filter((z) => !s.mo[z] && !biet[z]);
            if (q.length && !mo(chon(q, r))) return { thang: false, t, di };
            t += 1;
          }
          if (!s.mo[j]) {
            t += 0.5;
            if (!mo(j)) return { thang: false, t, di };
          }
        }
        continue;
      }
      /* không thấy nước chắc: ước chừng theo mấy con số sát bên, như mắt người, rồi liều ô trông nhẹ nhất */
      const p = {};
      for (const [L, c] of D.luat(s, biet)) for (const j of L) p[j] = Math.max(p[j] ?? 0, c / L.length);
      const L = Object.keys(p)
          .map((j) => [+j, p[j] + (r() - 0.5) * T.lech * 2])
          .sort((a, b) => a[1] - b[1]),
        i = L[0]?.[0] ?? s.tuong.findIndex((_, q) => !s.tuong[q] && !s.mo[q] && !biet[q]);
      if (i < 0) break;
      if (!mo(i)) return { thang: false, t, di };
    }
    return { thang: !D.con(s), t, di, khien: s.khien };
  };
  f.D = D;
  f.ban = (m, b, r) => {
    const s = D.moi(m, b, Math.floor(r() * 1e6)),
      trong_ = s.tuong.map((_, i) => i).filter((i) => !s.tuong[i]),
      rong = Math.max(...trong_.map((i) => s.ke[i].length)),
      dau = chon(
        trong_.filter((i) => s.ke[i].length === rong),
        r,
      );
    D.rai(s, dau, Kit.mulberry32);
    return { s, dau };
  };
  return f;
}

/* ---- Bắn Cá: chọn con đang cần, chạm để khóa, bắn tới khi nó vào lưới rồi mới đổi. Tay thường chậm hơn, hay chạm hụt và ít khi chờ gom đàn. Trả về số giây để xong việc của màn ----
   nghi: giây để tìm và chạm con kế. hut: tỉ lệ chạm trượt ra chỗ trống. gom: chuộng chỗ đông cá tới đâu. bo: tỉ lệ quên đổi cỡ lưới. chon: tỉ lệ nhắm đúng loài đang cần. bong: tỉ lệ để ý bong bóng phép. suong: đông mấy con thì gọi sương giá. lo: để ý loài nào còn thiếu nhiều tới đâu. */
export const TAY_CA = {
  thuong: { nghi: 0.62, hut: 0.13, gom: 0.15, bo: 0.5, chon: 0.8, bong: 0.4, suong: 14, lo: 0.4 },
  gioi: { nghi: 0.34, hut: 0.03, gom: 0.5, bo: 0.06, chon: 0.98, bong: 0.75, suong: 10, lo: 1.8 },
};
export function banCa() {
  const o = {};
  new Function('window', doc('ban-ca-luat.js'))(o);
  const B = o.BanCa;
  /** giay bỏ trống là lấy theo muc.js. */
  const f = (m, tay, r, giay = null, ti = r() < 0.5 ? 0.66 : 1.7) => {
    const T = TAY_CA[tay] ?? null,
      g0 = giay ?? Kit.muc('ban-ca', m, 90),
      s = B.moi(m, g0, Math.floor(r() * 1e6), ti),
      v = { x: s.w / 2, y: 80, ban: false, khoa: null },
      dt = 1 / 40,
      trong = (c) => c.x > 12 && c.x < s.w - 12 && c.y > 8,
      W = T ?? { nghi: 0.02, hut: 0, gom: 0, chon: 1, lo: 0 };
    let cho = 0.7,
      trat = 0,
      nho = g0;
    while (!s.xong) {
      const c = v.khoa;
      if (c && (c.het || !trong(c))) {
        v.khoa = null;
        cho = W.nghi * (0.6 + 0.8 * r());
      }
      if (trat > 0) trat -= dt;
      if (!v.khoa && trat <= 0 && (cho -= dt) <= 0) {
        const L = s.ca.filter(
            (c) => trong(c) && !(s.muc.some((k) => Math.hypot(k.x - c.x, k.y - c.y) < k.r) && r() < 0.7),
          ),
          can = L.filter((c) => B.con(s, c.k) > 0),
          D = can.length && r() < W.chon ? can : T ? L : [];
        let hay = -1e9;
        const dong = (c) => s.ca.filter((z) => Math.hypot(z.x - c.x, z.y - c.y) < 88).length;
        const bong = T && s.bong[0] && r() < (s.vo < s.p.phep ? 0.8 : T.bong) ? s.bong[0] : null;
        if (bong) v.khoa = bong;
        else
          for (const c of D) {
            const q =
              (T ? r() * 1.4 : r()) -
              (c.mau / c.day) * 0.5 +
              (dong(c) - 1) * W.gom +
              (B.con(s, c.k) / (s.p.can.find(([k]) => k === c.k)?.[1] ?? 1)) * W.lo;
            if (q > hay) {
              hay = q;
              v.khoa = c;
            }
          }
        if (T && v.khoa?.k && B.CA[v.khoa.k]) {
          const n = dong(v.khoa);
          if (r() >= T.bo) s.luoi = n >= 4 ? 2 : n >= 2 ? 1 : 0;
          if (s.goi > 0 && L.length >= T.suong && r() < 0.5) B.suongGia(s);
        }
        if (v.khoa && r() < W.hut) {
          v.x = v.khoa.x + (r() - 0.5) * 120;
          v.y = v.khoa.y + (r() - 0.5) * 120;
          v.khoa = null;
          trat = 0.3;
        } else if (!v.khoa) cho = 0.15;
      }
      v.ban = !!v.khoa || trat > 0;
      v.cham = !T;
      B.buoc(s, dt, v);
      if (s.gio < nho) nho = s.gio;
      s.tin.length = 0;
    }
    return {
      thang: s.xong === 'thang',
      t: s.t,
      du: s.gio,
      can: g0 - nho,
      dai: s.dai,
      gom: s.gom,
      ti: s.trung / Math.max(1, s.ban),
      goi: s.dungGoi,
      s,
    };
  };
  f.B = B;
  return f;
}
