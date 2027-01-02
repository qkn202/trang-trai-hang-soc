// node thu/caothu.mjs [luat|do [số ván]|trang] : kiểm luật, đo độ khó và thử màn hình cho chặng Cao Thủ sau màn 150.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { readFileSync } from 'node:fs';
import * as L from '../src/luattro.js';
import * as C from '../src/cup.js';
import * as R from '../src/rules.js';
import { kiem, dungKhuon } from '../src/kiem.js';
import * as T from './maytro.mjs';

try {
  new Function('window', readFileSync(new URL('../tro/go-an-ct.js', import.meta.url), 'utf8'))(globalThis);
} catch {
  /* chưa soạn bảng Gỡ Ấn Cao Thủ */
}

const CAO_THU_TEP = [
  ['go-an', 'screw_jam'],
  ['chiem-thanh', 'hogwarts_conquest'],
  ['kham-ngoc', 'block_blast'],
  ['vuon-thu', 'pvz'],
  ['sinh-vat', 'blocks'],
  ['xep-ke', 'goods_sort'],
  ['do-min', 'minesweeper'],
  ['ban-ca', 'fish_shooter'],
];
const MOC_N = [1, 25, 50, 150, 300, 600];
const DICH_GIOI = { 1: 64, 25: 58, 50: 53, 150: 43, 300: 37, 600: 32 };
const DICH_DOMIN = { 1: 85, 25: 80, 50: 76, 150: 70, 300: 67, 600: 65 };

/* ---- Luồng phụ cho phần `do` ---- */
if (!isMainThread) {
  globalThis.HSKit = T.Kit;
  const may = {};
  const taoMay = {
    'go-an': () => {
      const f = T.goAn();
      return (m, k, i, r, gioi) => {
        const hat = T.Kit.banCaoThu('screw_jam', k),
          quet = T.Kit.muc('go-an-giup', m, f.G.sweepsOf(m)),
          lo = f.G.extraHolesOf(m);
        return f(m, hat, gioi ? 0.02 : 0.12, r, gioi ? 0.8 : 0.35, quet, lo);
      };
    },
    'kham-ngoc': () => {
      const f = T.khamNgoc();
      return (m, k, i, r, gioi) => f(m, T.Kit.banCaoThu('block_blast', k), gioi ? 0.98 : 0.8, r, 1, gioi ? 1.5 : 6);
    },
    'chiem-thanh': async () => {
      const f = T.chiemThanh(),
        kh = (await import('./caotay.mjs')).thanhKhon(f.E, T.Kit);
      return (m, k, i, r, gioi) => {
        const b = T.Kit.banCaoThu('hogwarts_conquest', k);
        return gioi ? kh(m, b, 1.2, r) : f(m, b, 2.2, r);
      };
    },
    'sinh-vat': () => {
      const f = T.sinhVat();
      return (m, k, i, r, gioi) => f(m, T.Kit.banCaoThu('blocks', k), gioi ? 0.17 : 0.32, r, null, !!gioi);
    },
    'vuon-thu': async () => {
      const { dau, THUONG } = await import('./dauvuon.mjs'),
        { vuonGioi } = await import('./caotay.mjs');
      return (m, k, i, r, gioi) => {
        const h = T.Kit.banCaoThu('pvz', k) + i;
        return gioi ? vuonGioi(m, h) : dau(m, h, 1, 0, THUONG, i % 2 === 0);
      };
    },
    'xep-ke': () => {
      const f = T.xepKe();
      return (m, k, i, r, gioi) => {
        const b = T.Kit.banCaoThu('goods_sort', k),
          goc = f.ban(m, b),
          them = T.Kit.muc('xep-ke', m, 8),
          toiDa = goc.chuan + them;
        const res = f(m, b, gioi ? 'gioi' : 'thuong', r, toiDa);
        return { ...res, them, sai: them < 2 || toiDa < goc.chuan ? 1 : 0 };
      };
    },
    'do-min': () => T.doMin(),
    'ban-ca': () => {
      const f = T.banCa();
      return (m, k, i, r, gioi) => {
        const giay = T.Kit.muc('ban-ca', m, 90);
        return { ...f(m, gioi ? 'gioi' : 'thuong', r, giay), giay };
      };
    },
  };
  parentPort.on('message', async ({ tep, id, n, k, lan }) => {
    const f = (may[tep] ??= await taoMay[tep]());
    const m = T.Kit.gocCaoThu(id, k);
    T.Kit.datCaoThu(k);
    const soVan = tep === 'vuon-thu' ? Math.max(6, Math.ceil(lan / 2)) : lan;
    const o = {
      tep,
      n,
      k,
      m,
      thuong: 0,
      gioi: 0,
      doan: 0,
      sai: 0,
      botMax: 0,
      msMax: 0,
      msList: [],
      matDoMax: 0,
      minDu: 999,
      minGiay: 999,
    };
    if (tep === 'do-min') {
      const D = f.D,
        p0 = D.thongSo(m),
        bom = T.Kit.muc('do-min', m, p0.b),
        soLem = T.Kit.muc('do-min-lem', m, p0.lem),
        gi0 = D.giup(m),
        gi = [gi0[0], T.Kit.muc('do-min-goi', m, gi0[1])],
        oTrong = D.mat(p0.vach, p0.w, p0.h).filter((v) => !v).length;
      o.matDoMax = bom / oTrong;
      let w0 = 0,
        w1 = 0;
      for (let i = 0; i < soVan; i++) {
        const rb = T.Kit.mulberry32(k * 1997 + m * 131 + i * 37 + 9);
        const s = D.moi(m, bom, Math.floor(rb() * 1e6), soLem);
        const trong = s.tuong.map((_, q) => q).filter((q) => !s.tuong[q]),
          rong = Math.max(...trong.map((q) => s.ke[q].length)),
          dau = trong.filter((q) => s.ke[q].length === rong)[
            Math.floor(rb() * trong.filter((q) => s.ke[q].length === rong).length)
          ];
        const t0 = performance.now();
        D.rai(s, dau, T.Kit.mulberry32);
        const ms = performance.now() - t0;
        const ban = { s, dau };
        o.msList.push(ms);
        if (ms > o.msMax) o.msMax = ms;
        if (s.doan) o.doan += s.doan;
        if (bom - s.b > o.botMax) o.botMax = bom - s.b;
        if (f(m, 'thuong', T.Kit.mulberry32(k * 1997 + m * 131 + i * 37), bom, ban, gi).thang) w0++;
        if (f(m, 'gioi', T.Kit.mulberry32(k * 1997 + m * 131 + i * 37 + 1), bom, ban, gi).thang) w1++;
      }
      o.thuong = w0 / soVan;
      o.gioi = w1 / soVan;
    } else {
      for (const g of [0, 1]) {
        let w = 0;
        for (let i = 0; i < soVan; i++) {
          const x = await f(m, k, i, T.Kit.mulberry32(k * 1997 + m * 131 + i * 37 + g), g);
          if (x.thang) w++;
          if (x.sai) o.sai += x.sai;
          if (x.them !== undefined && x.them < o.minDu) o.minDu = x.them;
          if (x.giay !== undefined && x.giay < o.minGiay) o.minGiay = x.giay;
        }
        o[g ? 'gioi' : 'thuong'] = w / soVan;
      }
    }
    T.Kit.datCaoThu(0);
    parentPort.postMessage(o);
  });
  await new Promise(() => {});
}

/* ---- Kiểm bàn Số Học: đúng luật 1..9 mỗi hàng/cột/ô 3×3 và có đúng một lời giải ---- */
function kiemSoHoc(dsN) {
  const w = {};
  new Function('window', readFileSync(new URL('../tro/so-hoc-ban.js', import.meta.url), 'utf8'))(w);
  const B = w.SoHocBan;
  const hang = (i) => (i / 9) | 0,
    cot = (i) => i % 9,
    hop = (i) => ((hang(i) / 3) | 0) * 3 + ((cot(i) / 3) | 0);
  const layBan = (m, v) => {
    const [giai, goi] = B.ban[m - 1];
    let n = 0n;
    for (const c of goi) n = n * 36n + BigInt(parseInt(c, 36));
    const bit = n.toString(2).padStart(81, '0');
    let G = [...giai].map(Number),
      C = [...bit].map((c) => c === '1');
    if (v) {
      const r = T.Kit.mulberry32(v * 7919 + m);
      const tron = (a) => {
        for (let i = a.length - 1; i > 0; i--) {
          const j = (r() * (i + 1)) | 0;
          [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
      };
      const so = tron([1, 2, 3, 4, 5, 6, 7, 8, 9]),
        day = () => tron([0, 1, 2]).flatMap((b) => tron([0, 1, 2]).map((k) => b * 3 + k));
      const H = day(),
        K = day(),
        xoay = r() < 0.5,
        g = [],
        c = [];
      for (let i = 0; i < 81; i++) {
        const a = H[hang(i)],
          b = K[cot(i)],
          j = xoay ? b * 9 + a : a * 9 + b;
        g.push(so[G[j] - 1]);
        c.push(C[j]);
      }
      G = g;
      C = c;
    }
    return { G, C };
  };
  const demNghiem = (o) => {
    const r = new Int32Array(9),
      c = new Int32Array(9),
      b = new Int32Array(9),
      a = o.slice();
    for (let i = 0; i < 81; i++) {
      const d = a[i];
      if (!d) continue;
      const bit = 1 << d;
      if (r[hang(i)] & bit || c[cot(i)] & bit || b[hop(i)] & bit) return 0;
      r[hang(i)] |= bit;
      c[cot(i)] |= bit;
      b[hop(i)] |= bit;
    }
    let tong = 0;
    const di = () => {
      if (tong >= 2) return;
      let chon = -1,
        it = 10,
        mask = 0;
      for (let i = 0; i < 81; i++) {
        if (a[i]) continue;
        const m = 0x3fe & ~(r[hang(i)] | c[cot(i)] | b[hop(i)]);
        if (!m) return;
        let k = 0;
        for (let x = m; x; x &= x - 1) k++;
        if (k < it) {
          it = k;
          chon = i;
          mask = m;
          if (k === 1) break;
        }
      }
      if (chon < 0) {
        tong++;
        return;
      }
      const hi = hang(chon),
        ci = cot(chon),
        bi = hop(chon);
      for (let m = mask; m; m &= m - 1) {
        const bit = m & -m,
          d = Math.clz32(bit) ^ 31;
        a[chon] = d;
        r[hi] |= bit;
        c[ci] |= bit;
        b[bi] |= bit;
        di();
        a[chon] = 0;
        r[hi] &= ~bit;
        c[ci] &= ~bit;
        b[bi] &= ~bit;
        if (tong >= 2) return;
      }
    };
    di();
    return tong;
  };
  let hong = 0;
  for (const n of dsN) {
    const m = T.Kit.gocCaoThu('sudoku', n),
      v = T.Kit.banCaoThu('sudoku', n),
      { G, C } = layBan(m, v);
    const du9 = (arr) => new Set(arr).size === 9 && arr.every((d) => d >= 1 && d <= 9);
    let hopLe = true;
    for (let k = 0; k < 9; k++) {
      if (!du9(G.slice(k * 9, k * 9 + 9))) hopLe = false;
      if (!du9(Array.from({ length: 9 }, (_, i) => G[i * 9 + k]))) hopLe = false;
      const top = ((k / 3) | 0) * 27 + (k % 3) * 3;
      if (!du9(Array.from({ length: 9 }, (_, i) => G[top + ((i / 3) | 0) * 9 + (i % 3)]))) hopLe = false;
    }
    const o = G.map((d, i) => (C[i] ? d : 0));
    const nghiem = hopLe ? demNghiem(o) : 0;
    if (!hopLe || nghiem !== 1) hong++;
  }
  return { tong: dsN.length, hong };
}

const PHAN = process.argv[2] ?? 'luat';
const hong = [],
  dung = (ok, ten, x = '') => {
    if (!ok) hong.push(`${ten} ${typeof x === 'string' ? x : JSON.stringify(x)}`);
  };
const sao = structuredClone;
const T0 = Date.UTC(2026, 11, 29, 5);
const traiFull = () => {
  const s = R.newGame(3);
  s.story = R.STORY.length;
  s.stage = 5;
  s.mo = true;
  s.gap = true;
  for (const k in s.kim) s.kim[k] = 0;
  s.luc = T0;
  R.vaoNhipThat(s, T0);
  s.xu = 5000;
  s.tro = {
    rec: Object.fromEntries(L.DS.map((id) => [id, { xong: L.MAN, diem: 100, chuoi: 1, sao: '2'.repeat(L.MAN) }])),
    ngay: 0,
    qua: 0,
    moi: false,
    ky: [],
  };
  delete s.cup;
  R.dungCup(s);
  return s;
};

/* ========================================================================== */
/* 1. LUẬT: không cần trình duyệt, dưới 40 giây                               */
/* ========================================================================== */
if (PHAN === 'luat') {
  const Kit = T.Kit;
  dung(
    L.CAO_THU.length === 9 && !L.CAO_THU.includes('spot_diff') && !L.CAO_THU.includes('magic_coloring'),
    'danh sách 9 trò Cao Thủ',
    L.CAO_THU,
  );
  dung(String(Kit.CAO_THU) === String(L.CAO_THU), 'khung.js và luattro.js cùng danh sách Cao Thủ', [
    Kit.CAO_THU,
    L.CAO_THU,
  ]);

  /* Độ siết k(n) = n / (n + 120): thuần, tăng nghiêm ngặt, nhỏ hơn 1 */
  let truocK = 0;
  for (let n = 1; n <= 2000; n++) {
    const k = Kit.doSiet(n),
      dungK = n / (n + 120);
    if (Math.abs(k - dungK) > 1e-12 || !(k > truocK && k < 1)) {
      dung(false, `doSiet(${n})`, [k, truocK]);
      break;
    }
    truocK = k;
  }

  /* Màn gốc gocCaoThu(id, n) cho n = 1..2000 ở đủ 9 trò (Gỡ Ấn lấy theo bảng tro/go-an-ct.js) */
  for (const id of L.CAO_THU) {
    if (id === 'screw_jam') {
      const bang = globalThis.GO_AN_CT;
      dung(Array.isArray(bang) && bang.length === 300, 'go-an-ct.js có đủ 300 cặp', bang?.length);
      if (Array.isArray(bang) && bang.length === 300) {
        const duyNhat = new Set(bang.map(([m, h]) => `${m}.${h}`));
        dung(duyNhat.size === 300, '300 cặp Gỡ Ấn đôi một khác nhau', duyNhat.size);
        let truoc = '';
        const kho100 = new Set(bang.slice(200).map(([bm, bh]) => `${bm}.${bh}`));
        const dsSau = [];
        for (let n = 1; n <= 2000; n++) {
          const m = Kit.gocCaoThu(id, n),
            b = Kit.banCaoThu(id, n),
            khoa = `${m}.${b}`;
          if (m !== Kit.gocCaoThu(id, n) || b !== Kit.banCaoThu(id, n)) {
            dung(false, `screw_jam không tất định ở ${n}`);
            break;
          }
          if (!Number.isInteger(m) || m < 101 || m > 150 || !Number.isInteger(b) || b < 1 || b > 160) {
            dung(false, `screw_jam ngoài biên`, [n, m, b]);
            break;
          }
          if (n > 1 && khoa === truoc) {
            dung(false, `screw_jam trùng bàn liền nhau`, [n, khoa]);
            break;
          }
          if (n <= 300 && (m !== bang[n - 1][0] || b !== bang[n - 1][1])) {
            dung(false, `screw_jam lệch bảng ở ${n}`);
            break;
          }
          if (n > 300) {
            if (!kho100.has(khoa)) {
              dung(false, `screw_jam sau 300 ngoài 100 bàn khó nhất`, [n, m, b]);
              break;
            }
            dsSau.push(khoa);
          }
          truoc = khoa;
        }
        let du100 = true;
        for (let c = 0; c < 17; c++) {
          if (new Set(dsSau.slice(c * 100, c * 100 + 100)).size !== 100) {
            du100 = false;
            break;
          }
        }
        dung(
          du100 && dsSau.slice(0, 100).join(',') !== dsSau.slice(100, 200).join(','),
          'mỗi chặng 100 màn sau 300 đi hết 100 bàn khó nhất theo thứ tự xáo khác nhau',
        );
        /* Kiểm toàn bộ 300 bàn Gỡ Ấn: giải được và không ốc nào đè nhau (q >= 1 như ocroi.mjs) */
        const { G } = T.goAn();
        let bi = 0,
          de = 0;
        for (const [m, h] of bang) {
          const v = G.generateStage(m, h);
          if (!G.verifyStageSolvable(v.plates, v.screws, v.boxQueue)) bi++;
          let a = 1e9,
            c = -1e9,
            bb = 1e9,
            d = -1e9;
          for (const p of v.plates) {
            const hw = p.w / 2,
              hh = p.h / 2,
              co = Math.abs(Math.cos(p.angle)),
              si = Math.abs(Math.sin(p.angle)),
              ex =
                p.shape === 'circle'
                  ? Math.min(hw, hh)
                  : p.shape === 'diamond'
                    ? Math.max(hw * co, hh * si)
                    : hw * co + hh * si,
              ey =
                p.shape === 'circle'
                  ? Math.min(hw, hh)
                  : p.shape === 'diamond'
                    ? Math.max(hw * si, hh * co)
                    : hw * si + hh * co;
            a = Math.min(a, p.cx - ex);
            c = Math.max(c, p.cx + ex);
            bb = Math.min(bb, p.cy - ey);
            d = Math.max(d, p.cy + ey);
          }
          const k = Math.max(1, Math.min(1.5, 0.92 / (c - a), 0.9 / (d - bb))),
            S = v.screws;
          let trung = false;
          for (let i = 0; i < S.length && !trung; i++)
            for (let j = 0; j < i; j++)
              if ((Math.hypot(S[i].x - S[j].x, S[i].y - S[j].y) * k) / 0.082 < 1) {
                trung = true;
                break;
              }
          if (trung) de++;
        }
        dung(bi === 0 && de === 0, '300 bàn go-an-ct.js đều giải được và không ốc đè nhau', { bi, de });
      }
      continue;
    }
    const ds = [];
    for (let n = 1; n <= 2000; n++) {
      const m = Kit.gocCaoThu(id, n);
      if (m !== Kit.gocCaoThu(id, n)) {
        dung(false, `${id} không tất định ở ${n}`);
        break;
      }
      if (!Number.isInteger(m) || m < 101 || m > 150) {
        dung(false, `${id} màn gốc ngoài 101..150`, [n, m]);
        break;
      }
      if (n > 1 && m === ds[n - 2]) {
        dung(false, `${id} trùng gốc liền nhau`, [n, m]);
        break;
      }
      if ((n % 10 === 0) !== (m % 10 === 0)) {
        dung(false, `${id} màn trùm lệch nhịp 10`, [n, m]);
        break;
      }
      ds.push(m);
      const b = Kit.banCaoThu(id, n);
      if (!(b > 9973) || b !== Kit.banCaoThu(id, n)) {
        dung(false, `${id} banCaoThu sai`, [n, b]);
        break;
      }
    }
    let minKhac = 10;
    for (let i = 0; i <= ds.length - 10; i++) {
      const u = new Set(ds.slice(i, i + 10)).size;
      if (u < minKhac) minKhac = u;
    }
    dung(minKhac >= 8, `${id}: 10 màn liền phải có ít nhất 8 gốc khác nhau`, minKhac);
    const tb = (a, z) => ds.slice(a, z).reduce((x, y) => x + y, 0) / (z - a);
    const dau = tb(0, 100),
      giua = tb(200, 400),
      cuoi = tb(1500, 2000);
    dung(dau < giua && giua < cuoi && cuoi > 135, `${id}: n lớn phải nghiêng về 150`, [
      dau.toFixed(1),
      giua.toFixed(1),
      cuoi.toFixed(1),
    ]);
  }

  /* variant() trong HSKit.create ở Cao Thủ: > 9973 và không đổi theo dayKey */
  {
    const mk = (dayKey) => {
      const listeners = [];
      const doc = {
        body: { classList: { add() {}, remove() {} }, prepend() {}, append() {} },
        addEventListener() {},
        createElement: () => T.GIA,
        hidden: false,
      };
      const win = {
        location: { search: '?embed=1&token=tok', origin: 'https://test.local', href: 'https://test.local/a.html' },
        parent: {},
        addEventListener: (t, fn) => {
          if (t === 'message') listeners.push(fn);
        },
        setTimeout: () => 0,
        clearTimeout() {},
        setInterval: () => 0,
        performance: { now: () => 0 },
        document: doc,
        URLSearchParams,
        MUC: T.MUC,
      };
      new Function('window', 'document', readFileSync(new URL('../tro/khung.js', import.meta.url), 'utf8'))(win, doc);
      let loaded = 0;
      const kit = win.HSKit.create({
        id: 'pvz',
        loadStage: (m) => {
          loaded = m;
        },
      });
      kit.start();
      listeners[0]({
        source: win.parent,
        origin: 'https://test.local',
        data: {
          channel: 'hs-bonus-arcade',
          gameId: 'pvz',
          token: 'tok',
          type: 'init',
          record: { unlockedStage: 150, clearedStages: 150, ct: 11 },
          dayKey,
          startStage: 162,
        },
      });
      return { kit, loaded, v: kit.variant() };
    };
    const a = mk('2026-12-29'),
      b = mk('2027-03-15');
    dung(
      a.kit.caoThu === 12 && a.loaded === T.Kit.gocCaoThu('pvz', 12) && a.v > 9973 && a.v === b.v,
      'variant() ở Cao Thủ > 9973 và không đổi theo ngày',
      [a.v, b.v, a.kit.caoThu, a.loaded],
    );
  }

  /* Bảng SIET: giữ ngưỡng giải được, datCaoThu(0) trả đúng MUC gốc */
  {
    const o = {};
    new Function('window', readFileSync(new URL('../tro/do-min-luat.js', import.meta.url), 'utf8'))(o);
    let okSiet = true;
    for (const n of [1, 10, 14, 15, 50, 150, 600, 2000]) {
      Kit.datCaoThu(n);
      for (let m = 101; m <= 150; m++) {
        if (Kit.muc('xep-ke', m, 8) < 2) okSiet = false;
        if (Kit.muc('so-hoc-soat', m, 2) < 1) okSiet = false;
        if (Kit.muc('sinh-vat-huyt', m, 2) < 1) okSiet = false;
        if (Kit.muc('sinh-vat', m, 200) < 20) okSiet = false;
        if (Kit.muc('ban-ca', m, 80) < 25) okSiet = false;
        const p0 = o.DoMin.thongSo(m),
          oTrong = o.DoMin.mat(p0.vach, p0.w, p0.h).filter((v) => !v).length,
          bm = Kit.muc('do-min', m, p0.b),
          lem = Kit.muc('do-min-lem', m, p0.lem),
          goi = Kit.muc('do-min-goi', m, o.DoMin.giup(m)[1]);
        if (bm < p0.b || bm / oTrong > 0.29 || lem < p0.lem || lem > 20 || (n >= 15 ? goi !== 0 : goi !== 1))
          okSiet = false;
      }
    }
    Kit.datCaoThu(0);
    dung(okSiet && o.DoMin.moi(120, 0, 1).soLem === o.DoMin.thongSo(120).lem, 'bảng SIET giữ đúng biên giải được');
    dung(
      Kit.muc('xep-ke', 150, 8) === T.MUC['xep-ke'][149] && Kit.muc('vuon-thu', 150, 1) === T.MUC['vuon-thu'][149],
      'tắt Cao Thủ trả về đúng MUC gốc',
    );
  }

  /* Kiểm Số Học: 20 bàn Cao Thủ đúng luật và duy nhất một lời giải */
  {
    const k = kiemSoHoc([1, 2, 3, 5, 10, 25, 50, 100, 150, 300, 600, 1200, 2000]);
    dung(k.hong === 0, 'bàn Cao Thủ Số Học đúng luật và duy nhất một lời giải', k);
  }

  /* Luật thắng, thua, ván dở, quà ngày, Cúp Nhà không thêm điểm, Sickle và sao không đổi */
  {
    const s = traiFull(),
      xu0 = s.xu,
      sao0 = L.tongSao(s),
      co0 = JSON.stringify(s.co),
      ky0 = JSON.stringify(s.tro.ky);
    for (let i = 0; i < L.CAO_THU.length; i++) {
      const id = L.CAO_THU[i];
      dung(L.thang(s, id, 152, 500, 2, R, 3) === null, `${id}: cấm nhảy thẳng lên Cao Thủ 2`);
      dung(
        L.giuVan(s, id, { man: 151, d: '1.2-a', ms: 500 }) === true && s.tro.rec[id].do.man === 151,
        `${id}: giữ được ván dở Cao Thủ`,
      );
      dung(
        L.giuVan(s, id, { man: 151, d: '1.2', ms: 500, thi: '2026-W53' }) === false,
        `${id}: ván dở Cao Thủ không gắn mã thi`,
      );
      L.thua(s, id, 151);
      L.thua(s, id, 151);
      L.thua(s, id, 151);
      dung(
        s.tro.rec[id].truot[0] === 151 && s.tro.rec[id].truot[1] === 3 && !s.tro.rec[id].do,
        `${id}: thua Cao Thủ ghi truot và xoá ván dở`,
      );
      const k = L.thang(s, id, 151, 900, 4, R, 3);
      const cupDiem = C.ghiCup(s, id, 151, k.moi, T0, null);
      dung(
        k &&
          k.moi === false &&
          k.sao === 0 &&
          k.them === 0 &&
          k.moc === 0 &&
          k.ky === null &&
          k.phao === 0 &&
          k.ct === 1,
        `${id}: thắng Cao Thủ đúng khuôn`,
        k,
      );
      dung(
        s.tro.rec[id].ct === 1 && s.tro.rec[id].xong === 150 && !s.tro.rec[id].truot && !s.tro.rec[id].do,
        `${id}: tăng ct, giữ xong 150`,
      );
      dung(cupDiem === 0, `${id}: Cúp Nhà không thêm điểm`, cupDiem);
      dung(i < L.QUA_NGAY ? !!k.qua : k.qua === null, `${id}: quà ngày tính đúng ba ván đầu`, [i, k.qua]);
      dung(L.thang(s, id, 151, 900, 4, R, 3) === null, `${id}: đã qua Cao Thủ 1 thì không nhận thắng lại 151`);
    }
    dung(
      s.xu === xu0 && L.tongSao(s) === sao0 && JSON.stringify(s.co) === co0 && JSON.stringify(s.tro.ky) === ky0,
      'Sickle, sao, kho đồ và kỷ niệm không đổi',
    );
    dung(C.gopNha(s, T0).tong === 0, 'tổng điểm Cúp Nhà vẫn bằng 0', C.gopNha(s, T0));
    /* Soi Tranh & Kính Màu không có Cao Thủ */
    for (const id of ['spot_diff', 'magic_coloring']) {
      dung(L.thang(s, id, 151, 500, 2, R, 3) === null, `${id}: từ chối thắng 151`);
      dung(L.giuVan(s, id, { man: 151, d: '1.2', ms: 100 }) === false, `${id}: từ chối ván dở 151`);
      L.thua(s, id, 151);
      dung(!s.tro.rec[id].truot, `${id}: từ chối thua 151`);
    }
    /* Chưa xong 150 thì từ chối 151 */
    const s2 = traiFull();
    s2.tro.rec.pvz.xong = 149;
    s2.tro.rec.pvz.sao = '2'.repeat(149);
    dung(
      L.thang(s2, 'pvz', 151, 500, 1, R, 3) === null && L.giuVan(s2, 'pvz', { man: 151, d: '1', ms: 10 }) === false,
      'chưa xong 150 thì không vào được Cao Thủ',
    );
  }

  /* Máy chủ kiem(): trại cũ không ct hợp lệ, chơi thật hợp lệ, 6 kiểu gian lận bị bắt */
  {
    const a = traiFull();
    dung(
      dungKhuon(a).length === 0 && kiem(a, sao(a), T0, T0 + 30_000).ok,
      'trại cũ không có ct vẫn hợp lệ',
      dungKhuon(a),
    );

    const that = sao(a);
    L.thang(that, 'pvz', 151, 900, 2, R, 3);
    L.thang(that, 'pvz', 152, 950, 3, R, 3);
    L.giuVan(that, 'pvz', { man: 153, d: '10.20', ms: 400 });
    L.thua(that, 'sudoku', 151);
    const kThat = kiem(a, that, T0, T0 + 60_000, { pvz: 2 });
    dung(kThat.ok, 'chơi Cao Thủ thật (kèm ván dở, truot và vé) hợp lệ', kThat);

    /* 1. Nhảy cóc nhiều màn */
    const nhay = sao(a);
    nhay.tro.rec.pvz.ct = 20;
    dung(
      kiem(a, nhay, T0, T0 + 30_000).loi.includes('man-pvz'),
      'bắt gian lận: nhảy cóc nhiều màn Cao Thủ',
      kiem(a, nhay, T0, T0 + 30_000),
    );

    /* 2. Có ct khi chưa xong 150 */
    const som = sao(a);
    som.tro.rec.pvz.xong = 149;
    som.tro.rec.pvz.sao = '2'.repeat(149);
    som.tro.rec.pvz.ct = 1;
    dung(
      kiem(a, som, T0, T0 + 30_000).loi.includes('ct-la'),
      'bắt gian lận: có ct khi chưa xong 150',
      kiem(a, som, T0, T0 + 30_000),
    );

    /* 3. ct ở Soi Tranh (và Kính Màu) */
    const soi = sao(a);
    soi.tro.rec.spot_diff.ct = 1;
    const kinh = sao(a);
    kinh.tro.rec.magic_coloring.ct = 1;
    dung(
      kiem(a, soi, T0, T0 + 30_000).loi.includes('ct-la') && kiem(a, kinh, T0, T0 + 30_000).loi.includes('ct-la'),
      'bắt gian lận: ct ở Soi Tranh / Kính Màu',
    );

    /* 4. ct lùi */
    const b0 = sao(a);
    b0.tro.rec.pvz.ct = 5;
    const lui = sao(b0);
    lui.tro.rec.pvz.ct = 4;
    dung(
      kiem(b0, lui, T0, T0 + 30_000).loi.includes('lui-pvz'),
      'bắt gian lận: ct lùi',
      kiem(b0, lui, T0, T0 + 30_000),
    );

    /* 5. Số lẻ / âm / vượt 99999 */
    for (const val of [1.5, -1, 100000, '2']) {
      const le = sao(a);
      le.tro.rec.pvz.ct = val;
      dung(kiem(a, le, T0, T0 + 30_000).loi.includes('ct-la'), `bắt gian lận: ct không hợp lệ (${val})`);
    }

    /* 6. Quá hạn mức ván (vé ván, tốc độ VAN_NHANH, hạn mức ngày VAN_NGAY, cộng chung với đề thi) */
    const ve = sao(a);
    L.thang(ve, 'pvz', 151, 500, 1, R, 3);
    L.thang(ve, 'pvz', 152, 500, 1, R, 3);
    dung(kiem(a, ve, T0, T0 + 60_000, { pvz: 1 }).loi.includes('ve-pvz'), 'bắt gian lận: vượt vé ván Cao Thủ');
    const gopThi = sao(a);
    const de = C.deCua(gopThi, 'pvz', T0);
    const kThi = L.thang(gopThi, 'pvz', de[0].man, 500, 1, R, 3);
    C.ghiCup(gopThi, 'pvz', de[0].man, kThi.moi, T0, { khoa: C.chuKy(T0).khoa, sao: kThi.sao });
    L.thang(gopThi, 'pvz', 151, 500, 1, R, 3);
    dung(
      kiem(a, gopThi, T0, T0 + 60_000, { pvz: 1 }).loi.includes('ve-pvz') &&
        kiem(a, gopThi, T0, T0 + 60_000, { pvz: 2 }).ok,
      'vé ván cộng chung màn thi và Cao Thủ',
    );
    const nhanh = sao(a);
    nhanh.tro.rec.sudoku.ct = 8;
    dung(kiem(a, nhanh, T0, T0 + 5_000).loi.includes('man-sudoku'), 'bắt gian lận: quá tốc độ VAN_NHANH');
    const quaNgay = sao(a);
    quaNgay.tro.rec.sudoku.ct = 605;
    dung(kiem(a, quaNgay, T0, T0 + 86_400_000).loi.includes('man-sudoku'), 'bắt gian lận: quá hạn mức ngày VAN_NGAY');
  }

  console.log(
    hong.length ? `HỎNG ${hong.length}\n${hong.join('\n')}` : 'đạt luật Cao Thủ (9 trò, n=1..2000, kiem 6 gian lận)',
  );
  process.exit(hong.length ? 1 : 0);
}

/* ========================================================================== */
/* 2. ĐO ĐỘ KHÓ: node thu/caothu.mjs do [số ván] [trò,...] [n,...] (<=4 luồng)*/
/* ========================================================================== */
if (PHAN === 'do') {
  const lan = Math.max(4, Number(process.argv[3] ?? 24));
  const argTro = process.argv[4] ? process.argv[4].split(',').filter(Boolean) : CAO_THU_TEP.map(([t]) => t);
  const coSoHoc = !process.argv[4] || argTro.includes('so-hoc');
  const dsTro = CAO_THU_TEP.filter(([t]) => argTro.includes(t));
  const moc = process.argv[5]
    ? process.argv[5]
        .split(',')
        .map(Number)
        .filter((x) => x >= 1)
    : MOC_N;
  const viec = dsTro.flatMap(([tep, id]) =>
    moc.flatMap((n) => Array.from({ length: 10 }, (_, d) => ({ tep, id, n, k: n + d, lan }))),
  );
  const soLuong = Math.min(4, Math.max(1, Number(process.env.LUONG ?? 4)), viec.length || 1);
  const gom = Object.fromEntries(dsTro.map(([t]) => [t, Object.fromEntries(moc.map((n) => [n, []]))]));
  const t0 = Date.now();
  if (viec.length) {
    await Promise.all(
      Array.from(
        { length: soLuong },
        () =>
          new Promise((ok, err) => {
            const w = new Worker(new URL(import.meta.url));
            const sau = () => {
              const v = viec.shift();
              if (v) w.postMessage(v);
              else {
                w.terminate();
                ok();
              }
            };
            w.on('message', (o) => {
              gom[o.tep][o.n].push(o);
              sau();
            });
            w.on('error', err);
            sau();
          }),
      ),
    );
  }
  const pt = (x) => `${Math.round(x * 100)}%`.padStart(6);
  console.log(
    `Đo chặng Cao Thủ (trung bình 10 màn n..n+9, ${lan} ván/màn, Vườn Thủ ${Math.max(6, Math.ceil(lan / 2))}, ${soLuong} luồng, ${((Date.now() - t0) / 1000).toFixed(1)} giây)`,
  );
  console.log(`${'trò'.padEnd(14)}${moc.map((n) => `n=${n}`.padStart(6)).join('')}   ghi chú`);
  let loiDo = 0;
  const kqTong = [];
  for (const [tep] of dsTro) {
    const hang = moc.map((n) => {
      const L = gom[tep][n];
      return {
        n,
        thuong: L.reduce((a, x) => a + x.thuong, 0) / L.length,
        gioi: L.reduce((a, x) => a + x.gioi, 0) / L.length,
        doan: L.reduce((a, x) => a + x.doan, 0),
        sai: L.reduce((a, x) => a + x.sai, 0),
        botMax: Math.max(...L.map((x) => x.botMax)),
        msMax: Math.max(...L.map((x) => x.msMax)),
        msList: L.flatMap((x) => x.msList ?? []),
        matDoMax: Math.max(...L.map((x) => x.matDoMax)),
        minDu: Math.min(...L.map((x) => x.minDu)),
        minGiay: Math.min(...L.map((x) => x.minGiay)),
      };
    });
    kqTong.push([tep, hang]);
    const dich = tep === 'do-min' ? DICH_DOMIN : DICH_GIOI;
    const lech = hang
      .map((x) => (dich[x.n] !== undefined ? Math.round(x.gioi * 100) - dich[x.n] : null))
      .filter((x) => x !== null);
    const maxLech = lech.length ? Math.max(...lech.map(Math.abs)) : 0;
    const phu = [];
    if (tep === 'do-min') {
      const msAll = hang.flatMap((x) => x.msList).sort((a, b) => a - b);
      const p50 = msAll.length ? Math.round(msAll[msAll.length >> 1]) : 0;
      const p95 = msAll.length ? Math.round(msAll[Math.floor(msAll.length * 0.95)]) : 0;
      phu.push(
        `mật độ<=${Math.max(...hang.map((x) => x.matDoMax)).toFixed(3)}`,
        `bớt<=${Math.max(...hang.map((x) => x.botMax))}`,
        `sinh p50=${p50}ms/p95=${p95}ms/max=${Math.round(Math.max(...hang.map((x) => x.msMax)))}ms`,
        `đoán=${hang.reduce((a, x) => a + x.doan, 0)}`,
      );
    }
    if (tep === 'xep-ke') phu.push(`dư>=${Math.min(...hang.map((x) => x.minDu))}`);
    if (tep === 'ban-ca') phu.push(`giây>=${Math.min(...hang.map((x) => x.minGiay))}`);
    console.log(`${tep.padEnd(14)}${hang.map((x) => pt(x.thuong)).join('')}   tay thường`);
    console.log(
      `${''.padEnd(14)}${hang.map((x) => pt(x.gioi)).join('')}   tay giỏi (lệch<=${maxLech}${phu.length ? '; ' + phu.join(', ') : ''})`,
    );
    const doan = hang.reduce((a, x) => a + x.doan, 0),
      sai = hang.reduce((a, x) => a + x.sai, 0);
    if (doan || sai) {
      loiDo++;
      console.log(`  CẢNH BÁO ${tep}: doan=${doan}, sai=${sai}`);
    }
  }
  if (kqTong.length > 1) {
    const tbT = moc.map((_, i) => kqTong.reduce((a, [, h]) => a + h[i].thuong, 0) / kqTong.length);
    const tbG = moc.map((_, i) => kqTong.reduce((a, [, h]) => a + h[i].gioi, 0) / kqTong.length);
    console.log(`${'TRUNG BÌNH'.padEnd(14)}${tbT.map(pt).join('')}   tay thường`);
    console.log(`${''.padEnd(14)}${tbG.map(pt).join('')}   tay giỏi`);
  }
  if (moc.every((n) => DICH_GIOI[n] !== undefined)) {
    console.log(
      `${'đích'.padEnd(14)}${moc.map((n) => `${DICH_GIOI[n]}%`.padStart(6)).join('')}   đích tay giỏi (Bắn Cá, Xếp Kệ, Vườn Thủ…)`,
    );
    if (dsTro.some(([t]) => t === 'do-min'))
      console.log(
        `${'đích dò mìn'.padEnd(14)}${moc.map((n) => `${DICH_DOMIN[n]}%`.padStart(6)).join('')}   đích tay giỏi Dò Mìn`,
      );
  }
  let shHong = 0;
  if (coSoHoc) {
    const sh = kiemSoHoc(moc.flatMap((n) => Array.from({ length: 10 }, (_, d) => n + d)));
    shHong = sh.hong;
    console.log(`so-hoc        đạt ${sh.tong - sh.hong}/${sh.tong} bàn (đúng luật Sudoku, duy nhất 1 lời giải)`);
  }
  process.exit(loiDo || shHong ? 1 : 0);
}

/* ========================================================================== */
/* 3. TRANG: trình duyệt, dưới 100 giây, nhiều nhất 3 luồng                   */
/* ========================================================================== */
if (PHAN === 'trang') {
  const { DIA, moGame, moTrinhDuyet, song } = await import('./trinhduyet.mjs');
  const b = await moTrinhDuyet();
  const mocKit = () => {
    let v;
    Object.defineProperty(window, 'HSKit', {
      configurable: true,
      get: () => v,
      set: (x) => {
        const tao = x.create;
        v = { ...x, create: (g) => (window.__kit = tao(g)) };
      },
    });
  };
  const caiTrai150 = async (p, extra = {}) =>
    p.evaluate(
      async ({ extra }) => {
        const { S, R } = trai;
        await trai.dayDu;
        S.gap = true;
        S.mo = true;
        for (const k in S.kim) S.kim[k] = 0;
        S.story = R.STORY.length;
        S.cuoi = { b: 1, tu: 1, gop: {} };
        S.xu = 5000;
        const rec = {};
        for (const id of Object.keys(extra.rec ?? {})) rec[id] = extra.rec[id];
        S.tro = { rec, ngay: 0, qua: 0, moi: false, ky: [] };
        delete S.cup;
        R.dungCup(S);
        trai.applyStage?.(false);
        await trai.layCup?.(true);
        S.cup.dk = Date.now(); // từ tuần 2027-W02 phải ghi tên mới tính điểm
      },
      { extra },
    );

  /* A. Cả 9 trò Cao Thủ: mở từ bảng mời, kiểm tiêu đề/nút, thắng 1 màn, về trại mở lại đúng số màn, không thêm
     Sickle/Cúp/sao */
  await song(L.CAO_THU, 3, async (id) => {
    const T0id = L.TRO[id];
    const g = await moGame(b, { w: 390, h: 844, q: '?canh=0' }),
      p = g.page;
    p.setDefaultTimeout(12000);
    await p.addInitScript(mocKit);
    try {
      await caiTrai150(p, { rec: { [id]: { xong: 150, diem: 100, chuoi: 1, sao: '3'.repeat(150) } } });
      await p.evaluate((id) => trai.tro.moi(id), id);
      await p.waitForSelector('#vaoCT');
      const moiTxt = await p.evaluate(() => document.querySelector('#sheetBody').innerText.replace(/\s+/g, ' '));
      dung(
        /Chặng Cao Thủ, màn 1/.test(moiTxt) &&
          /Màn tự sinh, khó dần, không có màn cuối\. Không tính điểm Cúp Nhà\./.test(moiTxt) &&
          !/Đã qua \d+ màn/.test(moiTxt),
        `${id}: bảng mời màn 1`,
        moiTxt,
      );
      dung(
        await p.evaluate(() => {
          const d = document.querySelector('#sheet');
          return d.scrollWidth <= d.clientWidth + 1;
        }),
        `${id}: bảng mời tràn ngang`,
      );

      await p.click('#vaoCT');
      await p.waitForSelector('#tro.xong');
      const f = p.frames().find((x) => x.url().includes(`tro/${T0id.tep}`));
      await f.waitForFunction('window.__kit && window.__kit.caoThu === 1');
      await p.waitForTimeout(450);

      const dau = (await p.textContent('#tro header small')).trim();
      dung(dau === 'Cao Thủ, màn 1', `${id}: đầu khung trò`, dau);
      const info = await f.evaluate(() => ({
        ct: __kit.caoThu,
        st: __kit.stage,
        v: __kit.variant(),
        txt: document.body.innerText.replace(/\s+/g, ' '),
      }));
      dung(
        info.ct === 1 &&
          info.st >= 101 &&
          info.st <= 150 &&
          (id === 'screw_jam' ? info.v >= 1 && info.v <= 160 : info.v > 9973),
        `${id}: kit state`,
        info,
      );
      dung(!/\bMàn 1\d\d\b/.test(info.txt), `${id}: lọt chữ Màn 1xx trong trò`, info.txt.slice(0, 200));
      if (id === 'pvz') {
        const tCB = (await f.textContent('#tCB'))?.trim() ?? '';
        dung(/^Cao Thủ 1\b/.test(tCB) && !/Màn \d+/.test(tCB), 'pvz: bảng chuẩn bị ghi Cao Thủ 1', tCB);
        await f.click('#vao');
        await p.waitForTimeout(250);
        await f.click('#dungLai');
        await p.waitForTimeout(200);
        const tDung = (await f.textContent('#so'))?.replace(/\s+/g, ' ') ?? '';
        dung(/Cao Thủ 1/.test(tDung) && !/Màn 1\d\d/.test(tDung), 'pvz: bảng tạm dừng ghi Cao Thủ 1', tDung);
        await f.click('#so [data-dong]');
      }

      await f.evaluate(() => __kit.win({ score: 1200, combo: 4, sao: [1, 1], stats: [['Điểm', '1.200']] }));
      await f.waitForSelector('.hsk-card');
      await p.waitForTimeout(450);
      const the = await f.evaluate(() => ({
        title: document.querySelector('.hsk-title')?.textContent?.trim(),
        sao: document.querySelectorAll('.hsk-sao').length,
        btns: [...document.querySelectorAll('.hsk-actions .hsk-btn')].map((x) => x.textContent.trim()),
      }));
      dung(the.title === 'Xong màn Cao Thủ 1', `${id}: tiêu đề thẻ thắng`, the);
      dung(the.sao === 0, `${id}: không vẽ hàng sao`, the);
      dung(
        the.btns[0] === 'Màn Cao Thủ 2' && !the.btns.includes('Chơi lại') && the.btns.includes('Về trại'),
        `${id}: nút thẻ thắng`,
        the,
      );

      const sau = await p.evaluate(
        (id) => ({ r: trai.S.tro.rec[id], xu: trai.S.xu, cup: trai.S.cup?.mon?.[id] ?? null }),
        id,
      );
      dung(
        sau.r.ct === 1 && sau.r.xong === 150 && sau.r.sao.length === 150 && sau.xu === 5000 && !(sau.cup?.diem > 0),
        `${id}: trạng thái sau khi thắng`,
        sau,
      );

      await p.click('#tro [data-k=ve]', { force: true });
      await p.waitForTimeout(500);
      await p.evaluate((id) => trai.tro.moi(id), id);
      await p.waitForSelector('#vaoCT');
      const moi2 = await p.evaluate(() => document.querySelector('#sheetBody').innerText.replace(/\s+/g, ' '));
      dung(
        /Chặng Cao Thủ, màn 2/.test(moi2) &&
          /Đã qua 1 màn\. Màn tự sinh, khó dần, không có màn cuối\. Không tính điểm Cúp Nhà\./.test(moi2),
        `${id}: về trại mở lại đúng màn 2`,
        moi2,
      );
      if (g.loi.length) hong.push(`${id}: lỗi trang ${g.loi.join('|')}`);
      console.log('  đạt', id);
    } catch (e) {
      hong.push(`${id}: ${String(e).split('\n')[0]}`);
    }
    await g.dong();
  });

  /* B. Soi Tranh & Kính Màu không có Cao Thủ; thắng màn 150; bảng thua & ván dở Cao Thủ; mở thẳng tệp */
  {
    const g = await moGame(b, { w: 390, h: 844, q: '?canh=0' }),
      p = g.page;
    p.setDefaultTimeout(12000);
    await p.addInitScript(mocKit);
    const rec = Object.fromEntries(
      L.DS.map((id) => [
        id,
        { xong: 150, diem: 100, chuoi: 1, sao: '3'.repeat(150), ...(id === 'blocks' ? { ct: 12 } : {}) },
      ]),
    );
    await caiTrai150(p, { rec });

    for (const id of ['spot_diff', 'magic_coloring']) {
      await p.evaluate((id) => trai.tro.moi(id), id);
      await p.waitForSelector('#sheetBody .go');
      const txt = await p.evaluate(() => document.querySelector('#sheetBody').innerText);
      dung(
        !/Cao Thủ/i.test(txt) && (await p.locator('#vaoCT').count()) === 0,
        `${id}: không có chữ Cao Thủ trên bảng mời`,
        txt.slice(0, 200),
      );
    }

    /* Danh sách 11 trò: vào giờ nghỉ chốt điểm (không có đề thi) thì 9 trò hiện Cao Thủ, 2 trò kia không */
    await p.evaluate(() => {
      const cu = trai.tro.de.bind(trai.tro);
      trai.tro.de = () => null;
      trai.tro.danhSach();
      trai.tro.de = cu;
    });
    await p.waitForSelector('#sheetBody .ds');
    const dsTxt = await p.evaluate(() =>
      Object.fromEntries(
        [...document.querySelectorAll('#sheetBody .ds [data-id]')].map((x) => [
          x.dataset.id,
          x.querySelector('small').textContent.trim(),
        ]),
      ),
    );
    dung(
      dsTxt.blocks === 'Cao Thủ 13, 450 sao' && dsTxt.pvz === 'Cao Thủ 1, 450 sao',
      'danh sách hiện Cao Thủ khi không có đề thi',
      dsTxt,
    );
    dung(
      !/Cao Thủ/.test(dsTxt.spot_diff) && !/Cao Thủ/.test(dsTxt.magic_coloring),
      'Soi Tranh và Kính Màu không có Cao Thủ trong danh sách',
      dsTxt,
    );

    /* Khi không còn màn thi thì nút chính ghi "Vào màn Cao Thủ 13" và đi thẳng vào Cao Thủ 13 */
    await p.evaluate(() => {
      const cu = trai.tro.de.bind(trai.tro);
      trai.tro.de = () => null;
      trai.tro.moi('blocks');
      trai.tro.de = cu;
    });
    await p.waitForSelector('#sheetBody .go');
    const nutChinhCT = (await p.textContent('#sheetBody .go')).trim();
    dung(nutChinhCT === 'Vào màn Cao Thủ 13', 'nút chính khi không còn màn thi ghi Vào màn Cao Thủ 13', nutChinhCT);

    /* Thắng màn 150 ở Sinh Vật (có nút Vào chặng Cao Thủ + Chơi lại) và Soi Tranh (không có) */
    await p.evaluate(() => {
      document.querySelector('#sheet')?.close();
      trai.S.tro.rec.blocks = { xong: 149, diem: 100, chuoi: 1, sao: '3'.repeat(149) };
      trai.tro.vao('blocks', 150);
    });
    await p.waitForSelector('#tro.xong');
    let f = p.frames().find((x) => x.url().includes('tro/sinh-vat'));
    await f.waitForFunction('window.__kit');
    await p.waitForTimeout(350);
    await f.evaluate(() => __kit.win({ score: 900, combo: 3, sao: [1, 1] }));
    await f.waitForSelector('.hsk-card');
    const nut150 = await f.evaluate(() =>
      [...document.querySelectorAll('.hsk-actions .hsk-btn')].map((x) => x.textContent.trim()),
    );
    dung(
      nut150[0] === 'Vào chặng Cao Thủ' && nut150.includes('Chơi lại'),
      'thắng màn 150 có nút Vào chặng Cao Thủ và Chơi lại',
      nut150,
    );
    await f.evaluate(() => document.querySelector('.hsk-actions .hsk-btn').click());
    await f.waitForFunction('window.__kit.caoThu === 1');
    dung(
      (await p.textContent('#tro header small')).trim() === 'Cao Thủ, màn 1',
      'bấm Vào chặng Cao Thủ sang Cao Thủ 1',
    );

    /* Thua màn Cao Thủ 1 -> tiêu đề Chưa qua màn Cao Thủ 1, có Chơi lại, không hàng sao */
    await f.evaluate(() => __kit.lose({ score: 200, note: 'Hết giờ rồi.' }));
    await f.waitForSelector('.hsk-card');
    const thuaThe = await f.evaluate(() => ({
      title: document.querySelector('.hsk-title')?.textContent?.trim(),
      sao: document.querySelectorAll('.hsk-sao').length,
      btns: [...document.querySelectorAll('.hsk-actions .hsk-btn')].map((x) => x.textContent.trim()),
    }));
    dung(
      thuaThe.title === 'Chưa qua màn Cao Thủ 1' && thuaThe.sao === 0 && thuaThe.btns.includes('Chơi lại'),
      'bảng thua Cao Thủ đúng khuôn',
      thuaThe,
    );
    await p.click('#tro [data-k=ve]', { force: true });
    await p.waitForTimeout(500);

    /* Thắng màn 150 ở Soi Tranh -> KHÔNG có nút Vào chặng Cao Thủ */
    await p.evaluate(() => {
      trai.S.tro.rec.spot_diff = { xong: 149, diem: 100, chuoi: 1, sao: '3'.repeat(149) };
      trai.tro.vao('spot_diff', 150);
    });
    await p.waitForSelector('#tro.xong');
    f = p.frames().find((x) => x.url().includes('tro/soi-tranh'));
    await f.waitForFunction('window.__kit');
    await p.waitForTimeout(350);
    await f.evaluate(() => __kit.win({ score: 900, combo: 3, sao: [1, 1] }));
    await f.waitForSelector('.hsk-card');
    const nutSoi = await f.evaluate(() =>
      [...document.querySelectorAll('.hsk-actions .hsk-btn')].map((x) => x.textContent.trim()),
    );
    dung(!nutSoi.some((x) => /Cao Thủ/.test(x)), 'thắng màn 150 Soi Tranh không có nút Cao Thủ', nutSoi);
    await p.click('#tro [data-k=ve]', { force: true });
    await p.waitForTimeout(500);

    /* Ván dở của Cao Thủ: chơi dở Số Học màn Cao Thủ 1, đóng trang, mở lại đúng bàn và ô đã điền */
    await p.evaluate(() => {
      trai.S.tro.rec.sudoku = { xong: 150, diem: 100, chuoi: 1, sao: '3'.repeat(150) };
      trai.tro.vao('sudoku', 151);
    });
    await p.waitForSelector('#tro.xong');
    f = p.frames().find((x) => x.url().includes('tro/so-hoc'));
    await f.waitForFunction('window.soHoc?.s');
    await p.waitForTimeout(350);
    for (let k = 0; k < 5; k++)
      await f.evaluate(() => {
        const s = soHoc.s,
          i = s.o.findIndex((d) => !d);
        s.chon = i;
        soHoc.viet(s.G[i]);
      });
    await p.waitForTimeout(600);
    const banTruoc = await f.evaluate('soHoc.s.o.join("") + ":" + soHoc.s.v');
    await p.click('#tro [data-k=ve]', { force: true });
    await p.waitForTimeout(600);
    await p.evaluate(() => trai.save?.());
    await p.reload();
    await p.waitForFunction("window.trai?.S && document.querySelector('#boot').classList.contains('gone')");
    await p.waitForTimeout(300);
    await p.evaluate(() => trai.tro.moi('sudoku'));
    await p.waitForSelector('#sheetBody .go');
    const nutDo = (await p.textContent('#sheetBody .go')).trim();
    dung(nutDo === 'Chơi tiếp ván dở màn Cao Thủ 1', 'nút chơi tiếp ván dở Cao Thủ', nutDo);
    await p.click('#sheetBody .go');
    await p.waitForSelector('#tro.xong');
    f = p.frames().find((x) => x.url().includes('tro/so-hoc'));
    await f.waitForFunction('window.soHoc?.s');
    await p.waitForTimeout(350);
    const banSau = await f.evaluate('soHoc.s.o.join("") + ":" + soHoc.s.v');
    dung(
      banSau === banTruoc && (await p.textContent('#tro header small')).trim() === 'Cao Thủ, màn 1',
      'ván dở Cao Thủ mở lại đúng bàn',
      [banTruoc.slice(0, 30), banSau.slice(0, 30)],
    );
    if (g.loi.length) hong.push(`phần B: lỗi trang ${g.loi.join('|')}`);
    await g.dong();
  }

  /* C. Mở thẳng tệp (standalone): ?stage=151, mũi tên › qua 150 sang Cao Thủ 1, 2; Soi Tranh dừng ở 150 */
  {
    const goc = DIA.replace('index.html', 'tro/');
    const p = await b.newPage({ viewport: { width: 390, height: 844 } });
    p.setDefaultTimeout(10000);
    await p.goto(`${goc}so-hoc.html?stage=151`);
    await p.waitForFunction('window.soHoc?.s');
    const t1 = (await p.textContent('.hsk-bar-stage')).trim();
    await p.click('[data-hsk="next"]');
    const t2 = (await p.textContent('.hsk-bar-stage')).trim();
    await p.click('[data-hsk="prev"]');
    await p.click('[data-hsk="prev"]');
    const t3 = (await p.textContent('.hsk-bar-stage')).trim();
    dung(t1 === 'Cao Thủ 1' && t2 === 'Cao Thủ 2' && t3 === 'Màn 150/150', 'thanh mở thẳng tệp qua 150 sang Cao Thủ', [
      t1,
      t2,
      t3,
    ]);
    await p.goto(`${goc}soi-tranh.html?stage=150`);
    await p.waitForSelector('.hsk-bar-stage');
    const ts = (await p.textContent('.hsk-bar-stage')).trim(),
      khoa = await p.locator('[data-hsk="next"]').isDisabled();
    dung(ts === 'Màn 150/150' && khoa, 'Soi Tranh mở thẳng dừng ở 150', [ts, khoa]);
    const cap301 = T.Kit.goAnCT(301);
    const gocIdx = (globalThis.GO_AN_CT ?? []).findIndex(([bm, bh]) => cap301 && bm === cap301[0] && bh === cap301[1]);
    await p.goto(`${goc}go-an.html?stage=${151 + gocIdx}`);
    await p.waitForFunction('window.goAn?.state?.screws?.length');
    const gaGoc = await p.evaluate(() => ({
      x0: goAn.state.screws[0].x,
      q: goAn.state.boxQueue.join(','),
      hat: goAn.state.hat,
    }));
    await p.goto(`${goc}go-an.html?stage=451`);
    await p.waitForFunction('window.goAn?.state?.screws?.length');
    const ga301 = await p.evaluate(() => ({
      x0: goAn.state.screws[0].x,
      q: goAn.state.boxQueue.join(','),
      hat: goAn.state.hat,
    }));
    dung(
      gocIdx >= 200 && gaGoc.hat === ga301.hat && Math.abs(gaGoc.x0 + ga301.x0 - 1) < 1e-6 && gaGoc.q !== ga301.q,
      'Gỡ Ấn sau 300 lấy trong 100 bàn khó nhất, lật trái phải và đổi màu',
      [gocIdx, gaGoc, ga301],
    );
    /* Dò Mìn Cao Thủ n=15: bỏ lượt nhờ Harry, nút mờ hẳn và nhãn đúng, bấm không hỏng; thua 3 ván liền được lại 1
       lượt + khiên */
    await p.goto(`${goc}do-min.html?stage=165`);
    await p.waitForFunction('window.doMin?.s');
    const dm15 = await p.evaluate(() => {
      const b = document.querySelector('#goi');
      b.click();
      return {
        goi: doMin.s.goi,
        dis: b.disabled,
        khong: b.classList.contains('khong'),
        op: parseFloat(getComputedStyle(b).opacity),
        aria: b.getAttribute('aria-label'),
        lem: doMin.s.soLem,
      };
    });
    dung(
      dm15.goi === 0 &&
        dm15.dis &&
        dm15.khong &&
        dm15.op < 0.5 &&
        dm15.aria === 'Harry không giúp ở màn này' &&
        dm15.lem <= 20,
      'Dò Mìn Cao Thủ 15 tắt nhờ Harry đúng nhãn và mờ hẳn',
      dm15,
    );
    await p.close();
    /* Thua 3 ván liền ở Dò Mìn Cao Thủ 15 (nhúng trong trại) -> được thêm 1 khiên VÀ lại 1 lượt nhờ Harry */
    const gDm = await moGame(b, { w: 390, h: 844, q: '?canh=0' }),
      pDm = gDm.page;
    pDm.setDefaultTimeout(12000);
    await pDm.evaluate(async () => {
      const { S, R } = trai;
      await trai.dayDu;
      S.gap = true;
      S.mo = true;
      for (const k in S.kim) S.kim[k] = 0;
      S.story = R.STORY.length;
      S.cuoi = { b: 1, tu: 1, gop: {} };
      S.xu = 5000;
      S.tro = {
        rec: { minesweeper: { xong: 150, ct: 14, diem: 100, chuoi: 1, sao: '3'.repeat(150), truot: [165, 3] } },
        ngay: 0,
        qua: 0,
        moi: false,
        ky: [],
      };
      trai.applyStage?.(false);
      trai.tro.vao('minesweeper', 165);
    });
    await pDm.waitForSelector('#tro.xong');
    const fDm = pDm.frames().find((x) => x.url().includes('tro/do-min'));
    await fDm.waitForFunction('window.doMin?.s');
    await pDm.waitForTimeout(300);
    const dmGiup = await fDm.evaluate(() => ({
      goi: doMin.s.goi,
      khien: doMin.s.khien,
      dis: document.querySelector('#goi').disabled,
    }));
    dung(
      dmGiup.goi === 1 && dmGiup.khien === 1 && !dmGiup.dis,
      'Dò Mìn Cao Thủ 15 thua 3 ván liền được lại 1 lượt nhờ Harry ngoài khiên',
      dmGiup,
    );
    if (gDm.loi.length) hong.push(`Dò Mìn CT 15: lỗi trang ${gDm.loi.join('|')}`);
    await gDm.dong();
  }

  await b.close();
  console.log(
    hong.length
      ? `HỎNG ${hong.length}\n${hong.join('\n')}`
      : 'đạt màn hình Cao Thủ (9 trò, 2 trò loại trừ, màn 150, ván dở, mở thẳng)',
  );
  process.exit(hong.length ? 1 : 0);
}

console.log('Dùng: node thu/caothu.mjs luat | do [số ván] | trang');
process.exit(1);
