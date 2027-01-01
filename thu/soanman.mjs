// Soạn con số riêng của từng màn (giây, số khối, sức địch, số hiệu bàn) sao cho từ màn 11 tay giỏi theo dichGioi() và
// tay thường không rơi dưới sàn dich() trong maytro.mjs.
// node soanman.mjs            chỉ xem          node soanman.mjs --write [trò,...]   ghi vào tro/muc.js
// node soanman.mjs --va [--write] <trò,...> chỉ sửa màn còn lệch của go-an, kham-ngoc, chiem-thanh, sinh-vat; màn đã ổn
// giữ nguyên số. LECH=<số> đổi bộ ván thử.
// node soanman.mjs --va --noi [--write] <trò,...> chỉ NỚI những màn khó quá mức: tay thường dưới sàn quá 8 điểm, hoặc
// tay giỏi dưới đường quá 15 điểm. Không bao giờ làm khó thêm. MAN=<màn,...> chọn màn, SO=<số ván> đo kỹ hơn, EP=1 bỏ
// bước dò lệch (dùng khi đã đo riêng bằng nhiều bộ ván).
import { Worker, isMainThread, parentPort } from 'node:worker_threads';
import { readFileSync, writeFileSync } from 'node:fs';
import * as T from './maytro.mjs';
const { dich, dichGioi, Kit, MUC } = T,
  rng = (m, i) => Kit.mulberry32(m * 7717 + i * 131 + 9),
  tile = (n, f) => {
    let w = 0;
    for (let i = 0; i < n; i++) w += f(i);
    return w / n;
  };
/** Giá trị mà đúng phần q số ván xong trong đó. Ván hỏng tính là vô cùng. */
const phan = (a, q) => {
  const b = a.slice().sort((x, y) => x - y);
  return b[Math.min(b.length - 1, Math.max(0, Math.ceil(b.length * q) - 1))];
};
/** Dò số x trong [a, b] mà tỉ lệ thắng f(x) giảm dần, tới khi bằng q. */
const do_ = (a, b, q, f, n = 7) => {
  for (let i = 0; i < n; i++) {
    const c = (a + b) / 2;
    if (f(c) > q) a = c;
    else b = c;
  }
  return (a + b) / 2;
};
/** Người mới còn đang học luật: mấy màn đầu cho dư giờ. */
const du = (m) => (m >= 10 ? 1 : 1 + (10 - m) * 0.13),
  nam = (x) => Math.ceil(x / 5) * 5,
  tran = (m, a, b) => a + (b - a) * Math.min(1, m / 30);
/** Độ đè ốc của một bàn Gỡ Ấn: trả về [số cặp đè, khoảng cách nhỏ nhất theo cỡ ốc]. */
const deOc = (v) => {
  let a = 1e9,
    c = -1e9,
    b = 1e9,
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
    b = Math.min(b, p.cy - ey);
    d = Math.max(d, p.cy + ey);
  }
  const k = Math.max(1, Math.min(1.5, 0.92 / (c - a), 0.9 / (d - b))),
    S = v.screws;
  let n = 0,
    min = 9;
  for (let i = 0; i < S.length; i++)
    for (let j = 0; j < i; j++) {
      const q = (Math.hypot(S[i].x - S[j].x, S[i].y - S[j].y) * k) / 0.082;
      if (q < min) min = q;
      if (q < 1) n++;
    }
  return [n, min];
};
/** Trộn bàn gốc (bien=0) và vài bàn biến thể (chỉ còn dùng ở các trò giữ nguyên). */
const bienMau = (i, k = 16) => (i % 2 === 0 ? 0 : 1 + (((i >> 1) * 97) % k));
/** Số khối bản gốc (b6ac15d) của Khảm Ngọc để giữ chặt điều kiện số khối mới không vượt số cũ. */
const CU_NGOC = [
  0, 0, 0, 0, 0, 38, 40, 43, 40, 41, 21, 50, 44, 50, 58, 53, 34, 55, 34, 61, 40, 60, 37, 59, 61, 55, 31, 62, 45, 67, 31,
  66, 39, 65, 72, 68, 40, 71, 36, 75, 33, 66, 31, 73, 76, 72, 32, 75, 32, 80, 29, 81, 43, 82, 87, 79, 36, 85, 37, 91,
  34, 81, 40, 85, 92, 89, 31, 95, 31, 96, 33, 86, 34, 89, 98, 96, 28, 100, 39, 97, 31, 93, 33, 96, 105, 97, 31, 99, 36,
  112, 33, 97, 45, 108, 117, 98, 31, 107, 34, 115, 36, 113, 31, 113, 110, 114, 33, 120, 29, 111, 37, 108, 33, 124, 123,
  124, 48, 121, 36, 133, 31, 118, 27, 116, 133, 112, 33, 125, 37, 121, 35, 116, 38, 138, 124, 104, 40, 117, 30, 123, 33,
  134, 31, 112, 125, 141, 35, 127, 38, 110,
];
export const SOAN = {
  /* chọn bàn giải được, không đè ốc, canh trực tiếp trên bàn gốc: giữ sàn cứng tay thường (>=10%), loại bàn tay giỏi
     hơn tay thường <=15đ, ưu tiên chênh >=30đ */
  'go-an': () => {
    const f = T.goAn(),
      G = f.G,
      goc = (MUC['go-an'] ?? []).slice();
    return (m) => {
      if (m <= 10 && goc[m - 1] !== undefined) return goc[m - 1];
      const qT = dich(m),
        qG = dichGioi(m),
        sanT = 0.19,
        tranT = Math.min(0.8, qT + 0.11);
      const mucT = m >= 101 ? Math.max(0.24, Math.min(0.33, qT + 0.03)) : Math.max(0.24, Math.min(0.7, qT));
      const mucG = m >= 101 ? Math.min(0.85, Math.max(qG + 0.08, 0.78)) : Math.min(0.98, qG);
      const tlT = (h, n, lech = 0) => tile(n, (i) => f(m, h, 0.12, rng(m, i + lech), 0.35).thang);
      const tlG = (h, n, lech = 500) => tile(n, (i) => f(m, h, 0.02, rng(m, i + lech), 0.8).thang);
      const uuTien = (t, g, nDe) => {
        const chenh = g - t,
          minChenh = m <= 15 ? 0.18 : 0.3;
        let bac = 3;
        if (t >= sanT && t <= tranT && g >= 0.56 && chenh >= minChenh && (m < 101 || g <= 0.92)) bac = 0;
        else if (t >= sanT && t <= tranT && g >= 0.52 && chenh > 0.16) bac = 1;
        else if (t >= 0.16 && t <= qT + 0.16 && g >= 0.5 && chenh > 0.15) bac = 2;
        const phat =
          bac < 3
            ? 0
            : 8 * Math.max(0, 0.17 - t) +
              7 * Math.max(0, t - (qT + 0.16)) +
              8 * Math.max(0, 0.17 - chenh) +
              5 * Math.max(0, 0.52 - g);
        const diem =
          phat + 1.6 * Math.abs(t - mucT) + 1.0 * Math.abs(g - mucG) + 2.0 * Math.max(0, 0.3 - chenh) + nDe * 0.04;
        return [bac, diem];
      };
      const ds = [],
        tot = [];
      const quet = (tu, den) => {
        for (let h = tu; h <= den; h++) {
          if (h > 90 && tot.length >= 10) break;
          const v = G.generateStage(m, h);
          const [nDe, minQ] = deOc(v);
          if (minQ < 0.8 || nDe > 2) continue;
          if (!G.verifyStageSolvable(v.plates, v.screws, v.boxQueue)) continue;
          f.kho.set(`${m}.${h}`, v);
          const t0 = tlT(h, 12, 0);
          if (t0 < 0.05 || t0 > tranT + 0.16) {
            if (ds.length < 16) ds.push([h, 3, 9 + Math.abs(t0 - mucT), nDe]);
            continue;
          }
          const g0 = tlG(h, 12, 500),
            [bac, diem] = uuTien(t0, g0, nDe),
            item = [h, bac, diem, nDe];
          ds.push(item);
          if (bac <= 1) tot.push(item);
        }
      };
      quet(1, 260);
      if (tot.length < 3) quet(261, 450);
      if (!ds.length)
        for (let h = 1; h <= 200; h++) {
          const v = G.generateStage(m, h);
          if (G.verifyStageSolvable(v.plates, v.screws, v.boxQueue)) {
            f.kho.set(`${m}.${h}`, v);
            ds.push([h, 3, 0, deOc(v)[0]]);
          }
        }
      const dau = ds.sort((a, b) => a[1] - b[1] || a[2] - b[2]).slice(0, 12);
      const chung = dau
        .map(([h, , , nDe]) => {
          const t = tlT(h, 96, 200),
            g = tlG(h, 96, 700),
            [bac, diem] = uuTien(t, g, nDe);
          return [h, bac, diem];
        })
        .sort((a, b) => a[1] - b[1] || a[2] - b[2]);
      f.kho.clear();
      return chung[0][0];
    };
  },
  /* canh sức địch trên bàn gốc trước: quét lưới mịn quanh ngưỡng sàn-trần (gồm bước 0,01 qua bậc làm tròn quân
     địch), ưu tiên sàn >=10%, trần <= dich+0,22, rồi kéo tay giỏi gần dichGioi (101–150 <=88%) */
  'chiem-thanh': async () => {
    const f = T.chiemThanh(),
      g = (await import('./caotay.mjs')).thanhKhon(f.E, Kit),
      goc = (MUC['chiem-thanh'] ?? []).slice();
    return (m) => {
      if (m <= 10 && goc[m - 1] !== undefined) return goc[m - 1];
      if (m < 3) return 1;
      const qT = dich(m),
        qG = dichGioi(m),
        sanT = 0.19,
        sanMem = 0.15,
        tranT = Math.min(0.76, qT + 0.13),
        tranMem = Math.min(0.84, qT + 0.17);
      const mucT = m >= 101 ? Math.max(0.22, Math.min(0.32, qT + 0.05)) : Math.max(0.22, Math.min(0.68, qT + 0.02));
      const mucG = m >= 101 ? Math.min(0.84, Math.max(qG + 0.04, 0.76)) : Math.min(0.95, qG);
      const pT0 = (x, n, lech = 100) => tile(n, (i) => f(m, 0, 2.2, rng(m, i + lech), { suc: x }).thang);
      const pG0 = (x, n, lech = 400) => tile(n, (i) => g(m, 0, 1.2, rng(m, i + lech), { suc: x }).thang);
      const xTran = do_(0.55, 2.8, tranT, (x) => pT0(x, 20, 0), 6);
      const xSan = do_(0.55, 2.8, 0.15, (x) => pT0(x, 20, 200), 6);
      const lo = Math.max(0.55, Math.min(xTran, xSan) - 0.12);
      const hi = Math.min(2.8, Math.max(xTran, xSan) + 0.14);
      const buoc = Math.max(0.02, Math.ceil(((hi - lo) / 10) * 50) / 50);
      const tho = [];
      for (let x = lo; x <= hi + 1e-6; x += buoc) {
        const v = +x.toFixed(2);
        tho.push([v, pT0(v, 24, 600)]);
      }
      const ung = new Set();
      for (let i = 0; i < tho.length; i++) {
        const [v, t] = tho[i];
        if (t >= 0.08 && t <= tranMem + 0.14) ung.add(v);
        if (i > 0) {
          const [v0, t0] = tho[i - 1];
          const cat = (t0 >= sanMem && t <= tranMem) || (t >= sanMem && t0 <= tranMem);
          if (cat) {
            ung.add(v0);
            ung.add(v);
            const mid = +((v0 + v) / 2).toFixed(2);
            ung.add(mid);
            if ((t0 > tranMem && t < sanMem) || (t > tranMem && t0 < sanMem)) {
              const tM = pT0(mid, 24, 650);
              const [a, b] = (t0 > tranMem && tM < sanMem) || (tM > tranMem && t0 < sanMem) ? [v0, mid] : [mid, v];
              for (let z = a + 0.01; z < b - 1e-6; z += 0.01) ung.add(+z.toFixed(2));
            }
          }
        }
      }
      if (!ung.size) for (const [v] of tho) ung.add(v);
      const dsUng = [...ung].sort((a, b) => a - b);
      const chonUng =
        dsUng.length <= 14
          ? dsUng
          : Array.from({ length: 14 }, (_, i) => dsUng[Math.round((i * (dsUng.length - 1)) / 13)]);
      let hay = null;
      for (const x of chonUng) {
        const pt = pT0(x, 72, 900);
        const pg = pt >= 0.12 || !hay ? pG0(x, 56, 1500) : 0.5;
        let bac = 5;
        if (pt >= sanT && pt <= tranT && pg >= 0.52 && (m < 101 || pg <= 0.88)) bac = 0;
        else if (pt >= sanT && pt <= tranT && pg >= 0.5) bac = 1;
        else if (pt >= sanMem && pt <= tranMem && pg >= 0.5) bac = 2;
        else if (pt >= sanMem && pt <= tranMem) bac = 3;
        else if (pt >= sanMem) bac = 4;
        const diem =
          bac === 0
            ? 1.3 * Math.abs(pg - mucG) + 0.7 * Math.abs(pt - mucT)
            : bac === 1
              ? 2.2 * Math.max(0, pg - 0.86) + 1.0 * Math.abs(pg - mucG) + 0.7 * Math.abs(pt - mucT)
              : bac === 2
                ? 3.0 * Math.max(0, sanT - pt) +
                  2.5 * Math.max(0, pt - tranT) +
                  1.5 * Math.max(0, pg - 0.88) +
                  Math.abs(pg - mucG)
                : bac === 3
                  ? 6.0 * Math.max(0, 0.5 - pg) + 3.0 * Math.max(0, sanT - pt) + 2.5 * Math.max(0, pt - tranT)
                  : bac === 4
                    ? 8.0 * Math.max(0, pt - tranMem) + 4.0 * Math.max(0, 0.5 - pg)
                    : 12.0 * Math.max(0, sanMem - pt) + 6.0 * Math.max(0, pt - tranMem);
        if (!hay || bac < hay[0] || (bac === hay[0] && diem < hay[1])) hay = [bac, diem, x];
      }
      return +(hay ? hay[2] : xSan).toFixed(2);
    };
  },
  /* số khối mới không vượt số cũ (b6ac15d); đo trực tiếp với số khối thật (gồm cả hồi sinh +8 khối) trên bàn gốc,
     giữ tay thường đúng điều 1, 2, 4 và kéo tay giỏi cao nhất có thể */
  'kham-ngoc': () => {
    const f = T.khamNgoc(),
      goc = (MUC['kham-ngoc'] ?? []).slice();
    return (m) => {
      if (m <= 10 && goc[m - 1] !== undefined) return goc[m - 1];
      if (m < 6) return 0;
      const cap = CU_NGOC[m - 1] || 170,
        qT = dich(m),
        qG = dichGioi(m),
        sanT = 0.19,
        tranT = Math.min(0.82, qT + 0.13);
      const tranMan = m >= 101 ? Math.min(tranT, 0.39) : tranT;
      const mucT =
        m >= 101 ? Math.max(0.24, Math.min(0.36, tranMan - 0.02)) : Math.max(0.26, Math.min(0.76, qT + 0.07));
      const pT = (l, n, lech = 0) => {
        MUC['kham-ngoc'] = [];
        MUC['kham-ngoc'][m - 1] = l;
        return tile(n, (i) => f(m, 0, 0.8, rng(m, i + lech), 1, 6, 180).thang);
      };
      const pG = (l, n, lech = 400) => {
        MUC['kham-ngoc'] = [];
        MUC['kham-ngoc'][m - 1] = l;
        return tile(n, (i) => f(m, 0, 0.98, rng(m, i + lech), 1, 1.5, 180).thang);
      };
      let lo = 12,
        hi = cap;
      for (let s = 0; s < 6 && hi - lo > 2; s++) {
        const mid = (lo + hi) >> 1;
        if (pT(mid, 32, 0) < mucT) lo = mid;
        else hi = mid;
      }
      const ct = new Map(),
        cg = new Map();
      const tOf = (l) => {
        if (!ct.has(l)) ct.set(l, pT(l, 80, 200));
        return ct.get(l);
      };
      const gOf = (l) => {
        if (!cg.has(l)) cg.set(l, pG(l, 60, 700));
        return cg.get(l);
      };
      let l = Math.min(cap, Math.max(12, Math.round((lo + hi) / 2)));
      for (let k = 0; k < 20 && l < cap && tOf(l) < sanT; k++) l++;
      for (let k = 0; k < 25 && l > 12 && tOf(l) > tranMan && tOf(l - 1) >= sanT; k++) l--;
      let hay = null;
      for (let x = Math.max(12, l - 3); x <= Math.min(cap, l + 4); x++) {
        const pt = tOf(x),
          pg = gOf(x);
        let bac = 2;
        if (pt >= sanT && pt <= tranMan) bac = 0;
        else if (pt >= sanT && pt <= tranT) bac = 1;
        const diem =
          bac < 2
            ? 1.4 * Math.abs(pg - qG) + 0.6 * Math.abs(pt - mucT)
            : 8 * Math.max(0, sanT - pt) + 6 * Math.max(0, pt - tranT);
        if (!hay || bac < hay[0] || (bac === hay[0] && diem < hay[1])) hay = [bac, diem, x];
      }
      return hay ? hay[2] : l;
    };
  },
  /* giờ đủ để riêng phần giờ tay thường qua >=45% và >=1,3 lần số đôi; độ khó còn lại nằm ở lượt đổi chỗ (>=1), canh
     bàn gốc trước rồi giữ biến thể không lệch xa */
  'sinh-vat': () => {
    const f = T.sinhVat(),
      gocG = (MUC['sinh-vat'] ?? []).slice(),
      gocH = (MUC['sinh-vat-huyt'] ?? []).slice();
    return (m) => {
      if (m <= 10 && gocG[m - 1] !== undefined && gocH[m - 1] !== undefined) return [gocG[m - 1], gocH[m - 1]];
      const dsT0 = Array.from({ length: 100 }, (_, i) => f(m, 0, 0.32, rng(m, i), 30, false, 6000));
      if (m <= 10) {
        const h = Math.max(5, Math.max(...dsT0.map((k) => k.dung)) + 2),
          g = Math.max(180, nam(Math.max(...dsT0.map((k) => k.can)) * 2.2));
        return [g, h];
      }
      const dsG0 = Array.from({ length: 36 }, (_, i) => f(m, 0, 0.17, rng(m, i + 400), 30, true, 6000));
      const dsTV = Array.from({ length: 40 }, (_, i) =>
        f(m, 1 + ((i * 97 + m * 13) % 20), 0.32, rng(m, i + 800), 30, false, 6000),
      );
      const dsGV = Array.from({ length: 18 }, (_, i) =>
        f(m, 1 + ((i * 97 + m * 13) % 20), 0.17, rng(m, i + 1200), 30, true, 6000),
      );
      const pairs = dsT0.find((k) => k.thang)?.doi ?? dsG0.find((k) => k.thang)?.doi ?? 40;
      const d1T = dsT0.filter((k) => k.thang && k.dung <= 1).length / dsT0.length;
      const cansT = dsT0.map((k) => k.can);
      const tMin = Math.max(nam(pairs * 1.3), nam(phan(cansT, d1T > 0.8 ? 0.48 : 0.53)));
      const qT = dich(m),
        qG = dichGioi(m),
        sanT = 0.17,
        tranT = Math.min(0.84, qT + 0.15);
      const mucT = m >= 101 ? Math.max(0.2, Math.min(0.28, qT)) : Math.max(0.2, Math.min(0.75, qT + 0.02));
      const mucG = m >= 101 ? Math.min(0.84, Math.max(qG, 0.7)) : Math.min(0.98, qG);
      const maxH = Math.max(1, ...dsT0.map((k) => k.dung), ...dsG0.map((k) => k.dung));
      const p = (ds, h, t) => ds.filter((k) => k.thang && k.dung <= h && k.can <= t).length / ds.length;
      const ts = new Set([tMin]);
      for (const k of [...dsT0, ...dsG0]) {
        const t = nam(k.can);
        if (t >= tMin && t <= 900) ts.add(t);
      }
      ts.add(Math.min(900, Math.max(tMin, nam(phan(cansT, 0.96)))));
      let hay = null;
      for (let h = 1; h <= maxH + 1; h++) {
        for (const t of ts) {
          if (t < tMin || t > 900) continue;
          const pt0 = p(dsT0, h, t),
            pg0 = p(dsG0, h, t),
            ptV = p(dsTV, h, t),
            pgV = p(dsGV, h, t);
          let bac = 3;
          if (pt0 >= sanT && pt0 <= tranT && pg0 >= 0.56) bac = 0;
          else if (pt0 >= sanT && pg0 >= 0.54) bac = 1;
          else if (pt0 >= sanT) bac = 2;
          const lech = 1.5 * Math.max(0, Math.abs(ptV - pt0) - 0.1) + 1.5 * Math.max(0, Math.abs(pgV - pg0) - 0.1);
          const diem =
            bac === 0
              ? 1.7 * Math.abs(pt0 - mucT) + 1.0 * Math.abs(pg0 - mucG) + lech + t * 1e-5
              : bac === 1
                ? 10 * Math.max(0, pt0 - tranT) + Math.abs(pg0 - mucG) + lech + t * 1e-5
                : bac === 2
                  ? 10 * Math.max(0, 0.56 - pg0) + 4 * Math.max(0, pt0 - tranT) + lech + t * 1e-5
                  : 12 * Math.max(0, sanT - pt0) + 6 * Math.max(0, 0.56 - pg0) + t * 1e-5;
          if (!hay || bac < hay.bac || (bac === hay.bac && diem < hay.diem)) hay = { bac, diem, g: t, h };
        }
      }
      return hay ? [hay.g, hay.h] : [tMin, 1];
    };
  },
  'soi-tranh': async () => {
    const f = await T.soiTranh();
    return async (m) => {
      MUC['soi-tranh'] = [];
      const b = await f.bay(m);
      return nam(
        phan(
          Array.from({ length: 400 }, (_, i) => f.giay(b, 42, rng(m, i))),
          Math.min(0.97, dich(m)),
        ) * du(m),
      );
    };
  },
  'kinh-mau': () => {
    const f = T.kinhMau();
    return (m) => {
      if (m < 5) return 0;
      const ds = Array.from({ length: 500 }, (_, i) => f.van(m, 1, rng(m, i))),
        x = phan(
          ds.map((k) => (k.hong ? 9e4 : k.t)),
          dich(m),
        );
      /* màn mà quá nửa số ván hỏng vì gắn nhầm: lấy giờ của những ván còn lành, không thì đồng hồ thành 25 tiếng */
      return nam(
        (x < 9e4
          ? x
          : phan(
              ds.filter((k) => !k.hong).map((k) => k.t),
              dich(m),
            )) * du(m),
      );
    };
  },
  'vuon-thu': async () => {
    const { dau, THUONG } = await import('./dauvuon.mjs'),
      { vuonGioi } = await import('./caotay.mjs'),
      goc = (MUC['vuon-thu'] ?? []).slice();
    const gioi = (m, i, x) => {
      (globalThis.MUC['vuon-thu'] ??= [])[m - 1] = x;
      return vuonGioi(m, i % 10 ? i : 0).thang;
    };
    const van = (m, i, x) => dau(m, i % 10 ? i : 0, 1, x, THUONG, i % 2 === 0).thang;
    const khop = (m, x0, q, fn, lech) => {
      const mau = [];
      for (const k of [0.7, 0.8, 0.88, 0.95, 1.03, 1.12, 1.24, 1.38]) {
        const y = x0 * k;
        for (let i = 0; i < 18; i++) mau.push([Math.log(k), fn(m, lech + i + Math.round(k * 100) * 30, y) ? 1 : 0]);
      }
      let a = 0,
        b = -4;
      for (let l = 0; l < 25; l++) {
        let ga = 0,
          gb = -0.02 * (b + 4),
          haa = 1e-6,
          hab = 0,
          hbb = 0.02;
        for (const [z, w] of mau) {
          const p = 1 / (1 + Math.exp(-(a + b * z))),
            v = p * (1 - p);
          ga += w - p;
          gb += (w - p) * z;
          haa += v;
          hab += v * z;
          hbb += v * z * z;
        }
        const d = haa * hbb - hab * hab;
        a += Math.max(-2, Math.min(2, (hbb * ga - hab * gb) / d));
        b += Math.max(-3, Math.min(3, (haa * gb - hab * ga) / d));
      }
      return b < -0.4 ? x0 * Math.exp(Math.max(-0.45, Math.min(0.45, (Math.log(q / (1 - q)) - a) / b))) : x0;
    };
    return (m) => {
      if (m <= 10 && goc[m - 1] !== undefined) return goc[m - 1];
      if (m < 4) return 1;
      const cao = tran(m, 1.5, 2.5),
        qT = dich(m),
        qG = Math.min(0.95, dichGioi(m));
      const xG0 = do_(0.35, cao, qG, (x) => tile(16, (i) => gioi(m, i, x)), 6);
      const xT0 = do_(0.35, cao, qT, (x) => tile(16, (i) => van(m, i, x)), 6);
      const yG = Math.min(cao, khop(m, xG0, qG, gioi, 301)),
        yT = Math.min(cao, khop(m, xT0, qT, van, 701));
      let y = Math.max(0.35, Math.min(yG, yT));
      for (let k = 0; k < 5 && tile(24, (i) => gioi(m, 1201 + i, y)) < 0.58; k++) y *= 0.93;
      return +y.toFixed(2);
    };
  },
  /* số lượt được thêm so với lời giải ngắn nhất, chọn số nguyên gần dichGioi nhất không để tay thường rơi sâu dưới
     sàn dich và không để bàn gốc dưới 56% */
  'xep-ke': () => {
    const f = T.xepKe(),
      goc = (MUC['xep-ke'] ?? []).slice();
    return (m) => {
      if (m <= 10 && goc[m - 1] !== undefined) return goc[m - 1];
      const qT = dich(m),
        qG = dichGioi(m);
      const dsT = Array.from({ length: 120 }, (_, i) => {
        const b = i % 20,
          ch = f.ban(m, b).chuan,
          k = f(m, b, 'thuong', rng(m, i), 400);
        return k.thang ? k.di - ch : 999;
      });
      const dsG = Array.from({ length: 120 }, (_, i) => {
        const b = i % 20,
          ch = f.ban(m, b).chuan,
          k = f(m, b, 'gioi', rng(m, i + 400), 400);
        return k.thang ? k.di - ch : 999;
      });
      const ch0 = f.ban(m, 0).chuan,
        dsG0 = Array.from({ length: 48 }, (_, i) => {
          const k = f(m, 0, 'gioi', rng(m, i + 800), 400);
          return k.thang ? k.di - ch0 : 999;
        });
      const p = (ds, l) => ds.filter((x) => x <= l).length / ds.length;
      let hay = null;
      for (let l = 1; l <= 40; l++) {
        const pg = p(dsG, l),
          pt = p(dsT, l),
          pg0 = p(dsG0, l);
        const diem =
          Math.abs(pg - qG) + 1.5 * Math.max(0, qT - pt) + 3 * Math.max(0, 0.55 - pg) + 3 * Math.max(0, 0.52 - pg0);
        if (!hay || diem < hay[0]) hay = [diem, l];
      }
      return hay[1];
    };
  },
  /* số giây của màn: từ màn 11 bỏ sàn 45 giây (sàn mới 25 giây) và tính theo giờ ròng thực dùng (đã gồm cộng giờ gom
     đàn) */
  'ban-ca': () => {
    const f = T.banCa(),
      goc = (MUC['ban-ca'] ?? []).slice();
    return (m) => {
      if (m <= 10 && goc[m - 1] !== undefined) return goc[m - 1];
      const qT = dich(m),
        qG = dichGioi(m);
      const dsT = Array.from({ length: 180 }, (_, i) => f(m, 'thuong', rng(m, i), 500).can);
      const dsG = Array.from({ length: 180 }, (_, i) => f(m, 'gioi', rng(m, i + 400), 500).can);
      return Math.max(25, Math.ceil(Math.max(phan(dsG, qG), phan(dsT, qT), phan(dsG, 0.6))));
    };
  },
};
/* ---- Vá màn lệch: đo màn trên bàn gốc bằng bộ ván riêng; màn phạm điều kiện thì dò quanh số đang có, chọn số tốt
   nhất ---- */
const LECH = Number(process.env.LECH ?? 0),
  VAN = (m, i, g) => Kit.mulberry32(m * 3301 + i * 127 + g * 7919 + 5 + LECH * 1000003);
/**
 * Mức phạm của một màn khi tay thường thắng t, tay giỏi thắng g: sàn 10% và trần dich + 22% của tay thường, sàn 45% của
 * tay giỏi, giỏi phải hơn thường rõ rệt. Có chừa lề vì đo bằng ván thử.
 */
const pham = (m, [t, g]) =>
  14 * Math.max(0, 0.14 - t) +
  2 * Math.max(0, 0.17 - t) +
  8 * Math.max(0, t - Math.min(0.94, dich(m) + 0.19)) +
  3 * Math.max(0, 0.5 - g) +
  (m > 20 ? 2 * Math.max(0, 0.16 - (g - t)) : 0) +
  (m > 100 ? Math.max(0, g - 0.96) : 0);
const chamVa = (m, k) =>
  3 * pham(m, k) +
  0.6 * Math.abs(k[0] - (m > 100 ? Math.max(0.22, Math.min(0.34, dich(m) + 0.05)) : Math.max(0.24, dich(m) + 0.03))) +
  0.6 * Math.abs(k[1] - dichGioi(m));
const day = (a, b, buoc = 1) =>
  Array.from({ length: Math.max(0, Math.floor((b - a) / buoc + 1e-6) + 1) }, (_, i) => +(a + i * buoc).toFixed(2));
/** Đặt tạm số x cho màn m trong lúc đánh thử rồi trả lại. */
const thuSo = (tro, m, x, fn) => {
  const a = (MUC[tro] ??= []),
    cu = a[m - 1];
  a[m - 1] = x;
  const k = fn();
  a[m - 1] = cu;
  return k;
};
const VA = {
  'go-an': () => {
    const f = T.goAn(),
      G = f.G;
    return {
      ung: (m) =>
        day(1, 320).filter((h) => {
          const v = G.generateStage(m, h),
            [nDe, min] = deOc(v);
          if (min < 0.8 || nDe > 2 || !G.verifyStageSolvable(v.plates, v.screws, v.boxQueue)) return false;
          f.kho.set(`${m}.${h}`, v);
          return true;
        }),
      danh: (m, h, n, l) => [
        tile(n, (i) => f(m, h, 0.12, VAN(m, i + l, 0), 0.35).thang),
        tile(n, (i) => f(m, h, 0.02, VAN(m, i + l, 1), 0.8).thang),
      ],
      xong: () => f.kho.clear(),
    };
  },
  'kham-ngoc': () => {
    const f = T.khamNgoc();
    return {
      ung: (m, x) => day(Math.max(12, x - 4), Math.min(CU_NGOC[m - 1] || 170, x + 14)),
      danh: (m, x, n, l) =>
        thuSo('kham-ngoc', m, x, () => [
          tile(n, (i) => f(m, 0, 0.8, VAN(m, i + l, 0), 1, 6).thang),
          tile(n, (i) => f(m, 0, 0.98, VAN(m, i + l, 1), 1, 1.5).thang),
        ]),
    };
  },
  'chiem-thanh': async () => {
    const f = T.chiemThanh(),
      k = (await import('./caotay.mjs')).thanhKhon(f.E, Kit);
    return {
      ung: (m, x) => day(Math.max(0.5, x - 0.3), x + 0.3, 0.02),
      danh: (m, x, n, l) =>
        thuSo('chiem-thanh', m, x, () => {
          const t = tile(n, (i) => f(m, 0, 2.2, VAN(m, i + l, 0)).thang);
          if (t < 0.04 || t > 0.97) return [t, t];
          const g = tile(n, (i) => k(m, 0, 1.2, VAN(m, i + l, 1)).thang);
          return [
            t,
            g >= 0.5
              ? g
              : Math.max(
                  g,
                  tile(n, (i) => f(m, 0, 1.2, VAN(m, i + l, 2)).thang),
                ),
          ];
        }),
    }; /* bàn mà lối đánh của tay giỏi không hợp: lấy lối thường nhưng nhanh tay, vì người giỏi đổi được lối đánh */
  },
  /* số là [giây, lượt đổi chỗ]; giây không dưới 1,3 lần số đôi và riêng phần giờ thì tay thường qua ít nhất 45% */
  'sinh-vat': () => {
    const f = T.sinhVat();
    return {
      ung: (m, [g, h]) => {
        const ds = Array.from({ length: 80 }, (_, i) => f(m, 0, 0.32, VAN(m, i + 9000, 0), 30, false, 6000)),
          tMin = Math.max(
            nam((ds.find((k) => k.thang)?.doi ?? 40) * 1.3),
            nam(
              phan(
                ds.map((k) => k.can),
                0.47,
              ),
            ),
          ),
          ra = [];
        for (const q of new Set(
          [0.7, 0.8, 0.9, 1, 1.12, 1.25, 1.45, 1.7].map((k) => Math.min(900, Math.max(tMin, nam(g * k)))),
        ))
          for (const v of day(Math.max(1, h - 2), h + 3)) ra.push([q, v]);
        return ra;
      },
      danh: (m, [q, v], n, l) => [
        tile(n, (i) => f(m, 0, 0.32, VAN(m, i + l, 0), v, false, q).thang),
        tile(n, (i) => f(m, 0, 0.17, VAN(m, i + l, 1), v, true, q).thang),
      ],
    };
  },
};
const vaMan = (tro, may, m) => {
  const goc = tro === 'sinh-vat' ? [MUC['sinh-vat'][m - 1], MUC['sinh-vat-huyt'][m - 1]] : MUC[tro][m - 1],
    so = tro === 'sinh-vat' || tro === 'chiem-thanh' ? 120 : 300,
    cu = may.danh(m, goc, so, 0);
  if (pham(m, cu) < 0.06) return null;
  const tho = may
      .ung(m, goc)
      .map((x) => [x, chamVa(m, may.danh(m, x, 20, 1000))])
      .sort((a, b) => a[1] - b[1])
      .slice(0, 14)
      .map(([x]) => [x, chamVa(m, may.danh(m, x, 50, 2000))])
      .sort((a, b) => a[1] - b[1])
      .slice(0, 4),
    moc = may.danh(m, goc, so, 3000);
  const [x, k] = tho.map(([v]) => [v, may.danh(m, v, so, 3000)]).sort((a, b) => chamVa(m, a[1]) - chamVa(m, b[1]))[0];
  may.xong?.();
  return chamVa(m, k) < chamVa(m, moc) - 0.05 ? [x, moc, k] : null;
};
/* ---- Nới màn khó quá mức (--noi): mỗi trò có ung = các số dễ hơn số đang có, xếp từ nới ít tới nới nhiều ---- */
const NOI = {
  'go-an': () => VA['go-an'](),
  'kham-ngoc': () => ({ ...VA['kham-ngoc'](), ung: (m, x) => day(x + 1, Math.min(CU_NGOC[m - 1] || 170, x + 24)) }),
  'chiem-thanh': async () => ({
    ...(await VA['chiem-thanh']()),
    ung: (m, x) =>
      day(1, 40)
        .map((i) => +(x - 0.01 * i).toFixed(2))
        .filter((v) => v >= 0.4),
  }),
  'sinh-vat': () => ({
    ...VA['sinh-vat'](),
    ung: (m, [g, h]) =>
      [0, 1, 2, 3]
        .flatMap((v) => [1, 1.08, 1.16, 1.25, 1.35, 1.5].map((k) => [Math.min(900, Math.max(g, nam(g * k))), h + v]))
        .filter(([q, v]) => q > g || v > h),
  }),
  'vuon-thu': async () => {
    const { dau, THUONG } = await import('./dauvuon.mjs'),
      { vuonGioi } = await import('./caotay.mjs'),
      ban = (l, i) => 30000 + LECH * 5000 + l + i;
    return {
      ung: (m, x) =>
        day(1, 16)
          .map((i) => +(x * (1 - 0.025 * i)).toFixed(2))
          .filter((v, i, a) => v >= 0.3 && v < x && a.indexOf(v) === i),
      danh: (m, x, n, l) =>
        thuSo('vuon-thu', m, x, () => [
          tile(n, (i) => dau(m, ban(l, i), 1, 0, THUONG, i % 2 === 0).thang),
          tile(n, (i) => vuonGioi(m, ban(l, i)).thang),
        ]),
    };
  },
  'xep-ke': () => {
    const f = T.xepKe(),
      danh = (m, x, n, l) => {
        const c = f.ban(m, 0).chuan + x;
        return [
          tile(n, (i) => f(m, 0, 'thuong', VAN(m, i + l, 0), c).thang),
          tile(n, (i) => f(m, 0, 'gioi', VAN(m, i + l, 1), c).thang),
        ];
      };
    return { ung: (m, x) => day(x + 1, x + 14), danh };
  },
  'ban-ca': () => {
    const f = T.banCa();
    return {
      ung: (m, x) =>
        day(1, 16)
          .map((i) => Math.ceil(x * (1 + 0.03 * i)))
          .filter((v, i, a) => a.indexOf(v) === i),
      danh: (m, x, n, l) => [
        tile(n, (i) => f(m, 'thuong', VAN(m, i + l, 0), x).thang),
        tile(n, (i) => f(m, 'gioi', VAN(m, i + l, 1), x).thang),
      ],
    };
  },
};
const thieu = (m, [t, g]) => t < dich(m) - 0.08 || g < dichGioi(m) - 0.15,
  vuaTam = (m, [t, g]) => t >= dich(m) && t <= dich(m) + 0.12 && g >= dichGioi(m) - 0.15 && g <= dichGioi(m) + 0.15;
/**
 * Nới một màn. Trả về null khi màn không lệch, [số mới, đo cũ, đo mới, 'đủ' | 'một phần'], hoặc [null, đo cũ, đo tốt
 * nhất, 'chịu'] khi con số của màn không đủ sức.
 */
const noiMan = (tro, may, m) => {
  const goc = tro === 'sinh-vat' ? [MUC['sinh-vat'][m - 1], MUC['sinh-vat-huyt'][m - 1]] : MUC[tro][m - 1],
    so = Number(process.env.SO ?? (tro === 'sinh-vat' || tro === 'chiem-thanh' || tro === 'vuon-thu' ? 240 : 600)),
    cu = may.danh(m, goc, so, 0);
  if (!thieu(m, cu) && !process.env.EP) return null;
  /* lọc thô bằng ít ván rồi đo kỹ. Cách đích: tay thường vừa trên sàn, tay giỏi không vượt quá trần; bằng nhau thì
     lấy số gần số cũ hơn */
  const cach = ([t, g]) =>
    Math.max(0, dich(m) + 0.02 - t) +
    Math.max(0, t - dich(m) - 0.05) +
    2 * Math.max(0, g - dichGioi(m) - 0.13) +
    2 * Math.max(0, dichGioi(m) - 0.13 - g) +
    (tro === 'go-an' ? 0.3 * Math.abs(g - dichGioi(m)) : 0);
  const ds = may
    .ung(m, goc)
    .map((x) => [x, may.danh(m, x, 60, 1000)])
    .sort((a, b) => cach(a[1]) - cach(b[1]))
    .slice(0, tro === 'chiem-thanh' ? 12 : 8)
    .map(([x]) => [x, may.danh(m, x, so, 3000)])
    .sort((a, b) => cach(a[1]) - cach(b[1]));
  may.xong?.();
  const vua = ds.filter(([, k]) => vuaTam(m, k)),
    du_ = tro === 'xep-ke' ? vua.sort((a, b) => a[0] - b[0])[0] : vua[0];
  /* Xếp Kệ: số lượt càng ít càng tốt, có màn thêm sáu lượt mà chỉ thắng thêm hai điểm */
  if (du_) return [du_[0], cu, du_[1], 'đủ'];
  /* không số nào vừa cả hai đường: tay thường đang dưới sàn thì nới tới sát trần của tay giỏi; tay thường đã qua sàn
     thì để nguyên */
  const p =
    cu[0] < dich(m) - 0.08
      ? ds
          .filter(
            ([, [t, g]]) =>
              t > cu[0] + 0.03 &&
              t <= dich(m) + 0.12 &&
              g <= dichGioi(m) + 0.15 &&
              g >= Math.min(cu[1], dichGioi(m) - 0.15) - 0.03,
          )
          .sort((a, b) => b[1][0] - a[1][0])[0]
      : null;
  return p ? [p[0], cu, p[1], 'một phần'] : [null, cu, ds[0]?.[1] ?? cu, `chịu, gần nhất là ${ds[0]?.[0]}`];
};
const CAN = {
  'xep-ke': 2,
  'ban-ca': 3,
  'vuon-thu': 40,
  'chiem-thanh': 6,
  'kham-ngoc': 12,
  'go-an': 6,
  'sinh-vat': 12,
  'soi-tranh': 1,
  'kinh-mau': 1,
};
if (!isMainThread) {
  const may = {};
  parentPort.on('message', async ([tro, m, va]) => {
    may[tro] ??= await (va === 'noi' ? NOI : va ? VA : SOAN)[tro]();
    parentPort.postMessage([
      tro,
      m,
      va === 'noi' ? noiMan(tro, may[tro], m) : va ? vaMan(tro, may[tro], m) : await may[tro](m),
    ]);
  });
} else if (process.argv[1]?.endsWith('soanman.mjs')) {
  const ghi = process.argv.includes('--write'),
    va = process.argv.includes('--va') && (process.argv.includes('--noi') ? 'noi' : true),
    chi =
      process.argv
        .slice(2)
        .find((a) => !a.startsWith('--'))
        ?.split(',') ?? Object.keys(va === 'noi' ? NOI : va ? VA : SOAN),
    tep = new URL('../tro/muc.js', import.meta.url),
    ra = {},
    viec = chi
      .flatMap((t) =>
        (va ? (process.env.MAN?.split(',').map(Number) ?? day(11, 150)) : day(1, 150)).map((m) => [t, m, va]),
      )
      .sort((a, b) => CAN[b[0]] - CAN[a[0]] || b[1] - a[1]),
    luong = Math.min(5, Math.max(1, Number(process.env.LUONG ?? 5)));
  for (const t of chi)
    ra[t] = va ? (t === 'sinh-vat' ? MUC[t].map((g, i) => [g, MUC['sinh-vat-huyt'][i]]) : MUC[t].slice()) : Array(150);
  await Promise.all(
    Array.from(
      { length: luong },
      () =>
        new Promise((ok, hong) => {
          const w = new Worker(new URL(import.meta.url)),
            sau = () => {
              const v = viec.shift();
              if (v) w.postMessage(v);
              else {
                w.terminate();
                ok();
              }
            };
          w.on('message', ([t, m, x]) => {
            if (!va) ra[t][m - 1] = x;
            else if (x) {
              const pc = (k) => k.map((v) => Math.round(v * 100)).join('/');
              console.log(
                `${x[0] === null ? 'KHÔNG vá' : 'vá'} ${t} màn ${m}: ${ra[t][m - 1]} (${pc(x[1])}) thành ${x[0]} (${pc(x[2])})${x[3] ? ` ${x[3]}, sàn ${pc([dich(m), dichGioi(m)])}` : ''}`,
              );
              if (x[0] !== null) ra[t][m - 1] = x[0];
            }
            sau();
          });
          w.on('error', hong);
          sau();
        }),
    ),
  );
  if (Array.isArray(ra['sinh-vat']?.[0])) {
    ra['sinh-vat-huyt'] = ra['sinh-vat'].map((v) => v[1]);
    ra['sinh-vat'] = ra['sinh-vat'].map((v) => v[0]);
    chi.push('sinh-vat-huyt');
  }
  for (const t of chi)
    console.log(
      t.padEnd(12),
      [1, 3, 5, 8, 10, 15, 20, 30, 40, 50, 65, 80, 100, 120, 140, 149, 150]
        .map((m) => `${m}:${ra[t][m - 1]}`)
        .join('  '),
    );
  if (ghi) {
    /* đọc lại tro/muc.js ngay trước khi ghi để không bao giờ đè mất số của trò khác */
    const moi = {};
    try {
      new Function('window', readFileSync(tep, 'utf8'))(moi);
    } catch {
      /* chưa có tệp */
    }
    const gop = { ...(moi.MUC ?? {}) };
    for (const t of chi) gop[t] = ra[t];
    const thu = [
      'go-an',
      'chiem-thanh',
      'kham-ngoc',
      'sinh-vat',
      'sinh-vat-huyt',
      'soi-tranh',
      'kinh-mau',
      'vuon-thu',
      'xep-ke',
      'ban-ca',
    ].filter((t) => gop[t]);
    writeFileSync(
      tep,
      `// Tự sinh bởi thu/soanman.mjs: con số riêng của từng màn, 150 số mỗi trò, soạn bằng máy chơi thử. Không sửa tay.\n// go-an: số hiệu bàn. chiem-thanh, vuon-thu: sức quân địch. kham-ngoc: số khối được đặt (0 là không giới hạn). sinh-vat, soi-tranh, kinh-mau, ban-ca: số giây (0 là không tính giờ). sinh-vat-huyt: số lượt huýt sáo. xep-ke: số lượt nhấc được thêm so với lời giải ngắn nhất.\n(typeof window === 'undefined' ? globalThis : window).MUC = {\n${thu.map((t) => `  '${t}': [${gop[t].join(',')}],`).join('\n')}\n};\n`,
    );
    console.log('đã ghi tro/muc.js');
  }
}
