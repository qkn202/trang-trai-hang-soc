// Luật Dò Mìn, không đụng tới hình ảnh: chạy được cả trong trang lẫn trong Node để máy tự chơi.
// Bàn rộng w, cao h, ô số i = hàng * w + cột. tuong: vách, không có ô. lem: số bị mực lem, mở ra không đọc được.
// bom chỉ được rải sau lần chạm đầu, và rải sao cho cả bàn giải được bằng suy luận: không ván nào phải đoán mò.
(() => {
  const G = typeof window === 'undefined' ? globalThis : window;
  const DAU = [
    [6, 7, 4],
    [6, 8, 6],
    [7, 8, 7],
    [7, 9, 8],
    [8, 9, 9],
    [8, 9, 10],
    [8, 10, 11],
    [8, 10, 12],
    [9, 10, 13],
    [9, 11, 14],
  ]; // mười màn đầu: [cột, hàng, bom]
  const CO = [
    [8, 10],
    [8, 11],
    [9, 11],
    [9, 12],
    [9, 13],
    [10, 12],
    [10, 13],
    [10, 14],
  ];
  /**
   * Thông số của màn: cỡ bàn, số bom, kiểu vách (từ màn 12), số ô lem mực (từ màn 26), và bậc suy luận khó nhất được
   * phép cần tới.
   */
  function thongSo(m) {
    if (m <= 10) {
      const [w, h, b] = DAU[m - 1];
      return { w, h, b, vach: 0, lem: 0, bac: m < 4 ? 1 : 2 };
    }
    const x = (m - 10) / 140,
      nhip = [0, -1, 0, 0, 1, -1, 0, 0, 1, 1][(m - 1) % 10],
      c = Math.max(
        0,
        Math.min(CO.length - 1, m >= 96 ? CO.length - 1 : Math.round((CO.length - 1) * Math.pow(x, 0.58)) + nhip),
      ),
      [w, h] = CO[c];
    const vach = m === 12 ? 1 : m >= 101 ? (m % 10 === 5 ? 2 : 0) : m > 12 && m % 3 !== 1 ? 1 + ((m * 7) % 6) : 0;
    const lem =
      m < 26
        ? 0
        : m === 26
          ? 3
          : Math.min(
              16,
              Math.round(3 + 13 * Math.pow((m - 26) / 124, 0.32)) + (m % 10 === 0 ? 1 : m % 10 === 1 ? -1 : 0),
            );
    const matDo = Math.min(
      0.27,
      0.15 + 0.12 * Math.pow(x, 0.09) + (m % 10 === 0 ? 0.008 : m % 10 === 1 ? -0.006 : nhip * 0.003),
    );
    const b = Math.floor(mat(vach, w, h).filter((v) => !v).length * matDo);
    return { w, h, b, vach, lem: Math.max(0, Math.min(16, lem)), bac: m < 30 ? 2 : 3 };
  }
  /** Đầu ván được mấy khiên và mấy lần nhờ Harry. Hết màn 30 thì không còn khiên: suy cho chắc rồi mới mở. */
  const giup = (m) => [m <= 12 ? 2 : m <= 30 ? 1 : 0, m <= 40 ? 2 : 1];
  /**
   * Mặt bằng lâu đài: 0 trống trơn, 1 bốn góc tháp, 2 sân giữa, 3 hàng cột, 4 hai phòng thông nhau, 5 hành lang so le,
   * 6 cổng vào.
   */
  function mat(kieu, w, h) {
    const t = Array(w * h).fill(0),
      d = (x, y) => {
        if (x >= 0 && y >= 0 && x < w && y < h) t[y * w + x] = 1;
      },
      X = (w - 1) / 2,
      Y = (h - 1) / 2;
    if (kieu === 1)
      for (const [x, y] of [
        [0, 0],
        [1, 0],
        [0, 1],
      ]) {
        d(x, y);
        d(w - 1 - x, y);
        d(x, h - 1 - y);
        d(w - 1 - x, h - 1 - y);
      }
    if (kieu === 2)
      for (let y = Math.ceil(Y - 1); y <= Y + 1; y++) for (let x = Math.ceil(X - 0.5); x <= X + 0.5; x++) d(x, y);
    if (kieu === 3)
      for (let y = 2; y < h - 2; y += 3) {
        d(2, y);
        d(w - 3, y);
      }
    if (kieu === 4) {
      const y = Math.round(Y);
      for (let x = 0; x < w; x++) if (Math.abs(x - X) > 1.1) d(x, y);
    }
    if (kieu === 5)
      for (let q = 1; q <= 3; q++) {
        const y = Math.round((q * h) / 4);
        for (let x = 0; x < w * 0.4; x++) d(q % 2 ? x : w - 1 - x, y);
      }
    if (kieu === 6)
      for (let y = 0; y < 3; y++) {
        d(Math.floor(X), h - 1 - y);
        d(Math.ceil(X), h - 1 - y);
        if (y < 2) {
          d(0, y);
          d(w - 1, y);
        }
      }
    return t;
  }
  /** Các ô kề của từng ô. Vách thì không có ô kề. */
  function noi(w, h, tuong) {
    return tuong.map((v, i) => {
      if (v) return [];
      const x = i % w,
        y = (i - x) / w,
        L = [];
      for (let b = -1; b <= 1; b++)
        for (let a = -1; a <= 1; a++) {
          const X = x + a,
            Y = y + b;
          if ((a || b) && X >= 0 && Y >= 0 && X < w && Y < h && !tuong[Y * w + X]) L.push(Y * w + X);
        }
      return L;
    });
  }
  /** Xoay bàn cho hợp màn hình rộng: đổi cột thành hàng. */
  function xoay(s) {
    const D = (a) =>
        a &&
        Array.from({ length: a.length }, (_, i) => {
          const x = i % s.h,
            y = (i - x) / s.h;
          return a[x * s.w + y];
        }),
      t = { ...s, w: s.h, h: s.w };
    for (const k of ['tuong', 'lem', 'bom', 'mo', 'co', 'go']) t[k] = D(s[k]);
    t.ke = noi(t.w, t.h, t.tuong);
    return t;
  }
  function moi(m, soBom, hat, soLem = null) {
    const p = thongSo(m),
      n = p.w * p.h,
      tuong = mat(p.vach, p.w, p.h),
      o = () => Array(n).fill(0);
    const lem = soLem == null ? p.lem : Math.max(0, Math.min(20, Math.floor(soLem)));
    return {
      m,
      hat,
      w: p.w,
      h: p.h,
      b: soBom || p.b,
      tuong,
      ke: noi(p.w, p.h, tuong),
      lem: o(),
      soLem: lem,
      bac: p.bac,
      bom: null,
      mo: o(),
      co: o(),
      go: o(),
      lan: 0,
      doan: 0,
    };
  }
  const soO = (s) => s.tuong.reduce((n, v) => n + (v ? 0 : 1), 0),
    quanh = (s, i) => {
      let n = 0;
      for (const j of s.ke[i]) n += s.bom[j];
      return n;
    };
  /** Số ô an toàn chưa mở. */
  const con = (s) => {
    let n = 0;
    for (let i = 0; i < s.tuong.length; i++) if (!s.tuong[i] && !s.mo[i] && !(s.bom && s.bom[i])) n++;
    return n;
  };

  /* ---- Suy luận: chỉ dùng những gì người chơi đang nhìn thấy ---- */
  /** Mỗi số đang đọc được thành một luật: [những ô chưa biết quanh nó, trong đó còn mấy quả bom]. */
  function docLuat(s, B) {
    const ra = [];
    for (let i = 0; i < s.tuong.length; i++) {
      if (!s.mo[i] || s.lem[i]) continue;
      const L = [];
      let c = 0;
      for (const j of s.ke[i]) {
        if (s.bom[j]) {
          if (B[j]) continue;
          c++;
        } else if (s.mo[j]) continue;
        L.push(j);
      }
      if (L.length) ra.push([L, c, i]);
    }
    return ra;
  }
  /**
   * Điều chắc chắn dễ thấy nhất lúc này: { bac, an: [ô an toàn], bom: [ô có bom] }, null là không suy ra được gì. bac
   * 1: nhìn một số. 2: so hai số. 3: xét cả cụm, đếm cả bom còn lại. biet: những ô bom người chơi đã biết.
   */
  function suy(s, biet, toiDa = 3, gh = 40000, dem_ = null, vet_ = null) {
    const B = biet ?? s.go,
      luat = [],
      an = new Set(),
      bom = new Set();
    for (const l of docLuat(s, B)) {
      const [L, c, idx] = l;
      if (c === 0) {
        if (vet_) vet_.t1.push(idx);
        L.forEach((j) => an.add(j));
      } else if (c === L.length) {
        if (vet_) vet_.t1.push(idx);
        L.forEach((j) => bom.add(j));
      } else luat.push(l);
    }
    if (an.size || bom.size || toiDa < 2) return an.size || bom.size ? { bac: 1, an: [...an], bom: [...bom] } : null;
    for (const [A, a, ia] of luat) {
      const T = new Set(A);
      for (const [C, c, ic] of luat) {
        if (A === C) continue;
        let chung = 0;
        for (let i = 0; i < C.length; i++) if (T.has(C[i])) chung++;
        if (!chung) continue;
        const d = C.filter((j) => !T.has(j));
        if (chung === A.length) {
          if (c - a === 0 && d.length) {
            if (vet_) vet_.t2.push(ia, ic);
            d.forEach((j) => an.add(j));
          } else if (c - a === d.length) {
            if (vet_) vet_.t2.push(ia, ic);
            d.forEach((j) => bom.add(j));
          }
        } else if (d.length && c - a === d.length) {
          if (vet_) vet_.t2.push(ia, ic);
          const Q = new Set(C);
          d.forEach((j) => bom.add(j));
          A.forEach((j) => {
            if (!Q.has(j)) an.add(j);
          });
        }
      }
    }
    if (an.size || bom.size || toiDa < 3) return an.size || bom.size ? { bac: 2, an: [...an], bom: [...bom] } : null;
    if (vet_) for (const l of luat) vet_.t3.push(l[2]);
    const k = xetCum(s, B, luat, gh, dem_);
    return k && (k.an.length || k.bom.length) ? { bac: 3, an: k.an, bom: k.bom } : null;
  }
  /**
   * Liệt kê mọi cách đặt bom hợp với các số đang thấy, theo từng cụm ô dính nhau, rồi gộp với tổng số bom còn lại. Trả
   * về thêm p: khả năng có bom của từng ô.
   */
  function xetCum(s, B, luat, GH = 40000, dem_ = null) {
    const n = s.tuong.length,
      cha = new Map(),
      tim = (x) => {
        while (cha.get(x) !== x) x = cha.get(x);
        return x;
      };
    for (const [L] of luat)
      for (const j of L) {
        if (!cha.has(j)) cha.set(j, j);
        cha.set(tim(j), tim(L[0]));
      }
    let conBom = s.b;
    const kin = [];
    for (let i = 0; i < n; i++)
      if (!s.tuong[i]) {
        if (B[i]) conBom--;
        else if (!s.mo[i]) kin.push(i);
      }
    const cum = new Map();
    for (const j of cha.keys()) {
      const g = tim(j);
      if (!cum.has(g)) cum.set(g, { o: [], L: [] });
      cum.get(g).o.push(j);
    }
    for (const l of luat) cum.get(tim(l[0][0])).L.push(l);
    const ds = [];
    let buoc = 0;
    for (const c of cum.values()) {
      const O = c.o,
        vt = new Map(O.map((j, q) => [j, q])),
        theo = O.map(() => []),
        can = c.L.map(([L, k]) => ({ k, con: L.length }));
      c.L.forEach(([L], q) => L.forEach((j) => theo[vt.get(j)].push(q)));
      const thu = [];
      {
        const xong = new Set();
        for (const [L] of c.L)
          for (const j of L)
            if (!xong.has(j)) {
              xong.add(j);
              thu.push(vt.get(j));
            }
      }
      const dem = new Map(),
        gan = new Uint8Array(O.length);
      const di = (q, bs) => {
        if (++buoc > GH) return;
        if (q === thu.length) {
          let t = dem.get(bs);
          if (!t) dem.set(bs, (t = { n: 0, o: new Float64Array(O.length) }));
          t.n++;
          for (let z = 0; z < O.length; z++) t.o[z] += gan[z];
          return;
        }
        const z = thu[q];
        for (const v of [0, 1]) {
          let ok = true;
          for (const l of theo[z]) {
            can[l].con--;
            can[l].k -= v;
            if (can[l].k < 0 || can[l].k > can[l].con) ok = false;
          }
          if (ok && bs + v <= conBom) {
            gan[z] = v;
            di(q + 1, bs + v);
          }
          gan[z] = 0;
          for (const l of theo[z]) {
            can[l].con++;
            can[l].k += v;
          }
        }
      };
      const b0 = buoc;
      di(0, 0);
      if (dem_) dem_.c += buoc - b0;
      if (buoc > GH) return null;
      ds.push({ O, dem });
    }
    /* gộp các cụm: số bom của các cụm cộng với phần ngoài phải bằng số bom còn lại */
    const ngoai = kin.filter((j) => !cha.has(j)),
      F = ngoai.length,
      lnC = (a, b) => {
        if (b < 0 || b > a) return -Infinity;
        let r = 0;
        for (let i = 1; i <= b; i++) r += Math.log((a - b + i) / i);
        return r;
      };
    const nhanh = (boQua) => {
      let t = new Map([[0, 1]]);
      ds.forEach((d, q) => {
        if (q === boQua) return;
        const r = new Map();
        for (const [a, x] of t) for (const [b, y] of d.dem) r.set(a + b, (r.get(a + b) ?? 0) + x * y.n);
        t = r;
      });
      return t;
    };
    const het = nhanh(-1);
    if (!het.size) return null;
    let dinh = -Infinity;
    for (const a of het.keys()) dinh = Math.max(dinh, lnC(F, conBom - a));
    const nang = (a) => Math.exp(lnC(F, conBom - a) - dinh);
    let tong = 0,
      bomNgoai = 0;
    for (const [a, x] of het) {
      const w = x * nang(a);
      tong += w;
      bomNgoai += w * (conBom - a);
    }
    if (!(tong > 0)) return null;
    const p = {},
      an = [],
      bom = [],
      ghi = (j, v) => {
        p[j] = v;
        if (v < 1e-9) an.push(j);
        else if (v > 1 - 1e-9) bom.push(j);
      };
    ds.forEach((d, q) => {
      const kia = nhanh(q),
        t = new Float64Array(d.O.length);
      for (const [b, y] of d.dem) {
        let w = 0;
        for (const [a, x] of kia) w += x * nang(a + b);
        for (let z = 0; z < t.length; z++) t[z] += y.o[z] * w;
      }
      d.O.forEach((j, z) => ghi(j, t[z] / tong));
    });
    if (F) {
      const v = bomNgoai / tong / F;
      for (const j of ngoai) ghi(j, v);
    }
    return { an, bom, p };
  }

  /* ---- Mở ô ---- */
  /**
   * Mở lan từ ô i: gặp ô trống trơn thì mở luôn các ô quanh. Ô lem vẫn chặn lại như ô có số. Trả về [ô, xa mấy bước]. Ô
   * cắm cờ thì chừa ra.
   */
  function loang(s, i) {
    const ra = [],
      hang = [[i, 0]],
      da = new Set([i]);
    for (let q = 0; q < hang.length; q++) {
      const [j, d] = hang[q];
      if (s.mo[j] || (s.co[j] && j !== i)) continue;
      s.mo[j] = 1;
      ra.push([j, d]);
      if (!quanh(s, j))
        for (const k of s.ke[j])
          if (!da.has(k) && !s.mo[k]) {
            da.add(k);
            hang.push([k, d + 1]);
          }
    }
    return ra;
  }
  /** Giải nhanh: trả về mảng số bước [bậc 1, 2, 3] nếu giải trọn không đoán, null nếu kẹt ở bất kỳ bước nào. */
  function giaiNhanh(s, dau, gh = 4500, dem_ = null, vet_ = null) {
    if (dem_) dem_.g++;
    const t = { ...s, mo: s.mo.slice().fill(0), co: s.co.slice().fill(0), go: s.go.slice().fill(0) },
      biet = t.go.slice(),
      bac = [0, 0, 0];
    loang(t, dau);
    for (let v = 0; v < 400 && con(t); v++) {
      const k = suy(t, biet, t.bac, gh, dem_, vet_);
      if (!k) return null;
      bac[k.bac - 1]++;
      for (const j of k.bom) biet[j] = 1;
      for (const j of k.an) if (!t.mo[j]) loang(t, j);
    }
    return bac;
  }
  /**
   * Rải bom sau lần chạm đầu ở ô dau, tránh ô đó và các ô kề. Rải và chỉnh bom theo hạn mức bước cố định (không phụ
   * thuộc đồng hồ) để cùng hat và ô đầu luôn ra đúng một bàn giải trọn không đoán.
   */
  function rai(s, dau, rng, toiDa = 1500, BOT = 110) {
    const n = s.tuong.length,
      gh = 2200,
      dem = { c: 0, g: 0 };
    const cam = new Set([dau, ...s.ke[dau]]),
      cho = s.tuong.map((_, i) => i).filter((i) => !s.tuong[i] && !cam.has(i)),
      bGoc = Math.min(s.b, cho.length - 1);
    const sua = (bTry, hat) => {
      const r = rng(hat >>> 0),
        bom = Array(n).fill(0);
      if (s.m >= 31 && s.ke[dau].length >= 6) {
        const dx = (a, z) => Math.abs((a % s.w) - (z % s.w)),
          dy = (a, z) => Math.abs(((a / s.w) | 0) - ((z / s.w) | 0)),
          v2 = cho.filter((q) => Math.max(dx(q, dau), dy(q, dau)) === 2);
        for (let q = v2.length - 1; q > 0; q--) {
          const z = Math.floor(r() * (q + 1));
          [v2[q], v2[z]] = [v2[z], v2[q]];
        }
        const it = Math.min(4, Math.floor(v2.length * 0.35), bTry);
        for (let q = 0; q < it; q++) bom[v2[q]] = 1;
        const con_ = cho.filter((q) => !bom[q]);
        for (let q = 0; q < bTry - it; q++) {
          const z = q + Math.floor(r() * (con_.length - q));
          [con_[q], con_[z]] = [con_[z], con_[q]];
          bom[con_[q]] = 1;
        }
      } else {
        const L = cho.slice();
        for (let q = 0; q < bTry; q++) {
          const z = q + Math.floor(r() * (L.length - q));
          [L[q], L[z]] = [L[z], L[q]];
          bom[L[q]] = 1;
        }
      }
      s.b = bTry;
      s.bom = bom;
      s.lem.fill(0);
      for (let rep = 0; rep < (bTry < bGoc - 1 ? 32 : 22); rep++) {
        dem.g++;
        const t = { ...s, mo: Array(n).fill(0), co: Array(n).fill(0), go: Array(n).fill(0) },
          biet = Array(n).fill(0),
          bac = [0, 0, 0];
        loang(t, dau);
        let ket = false;
        for (let v = 0; v < 400 && con(t); v++) {
          const k = suy(t, biet, s.bac, gh, dem);
          if (!k) {
            ket = true;
            break;
          }
          bac[k.bac - 1]++;
          for (const j of k.bom) biet[j] = 1;
          for (const j of k.an) if (!t.mo[j]) loang(t, j);
        }
        if (!ket) return { b: bTry, bom, bac, lan: rep + 1 };
        const vien = [],
          sau = [];
        for (const q of cho) if (!t.mo[q] && !biet[q]) (s.ke[q].some((j) => t.mo[j]) ? vien : sau).push(q);
        const vB = vien.filter((q) => bom[q]),
          vA = vien.filter((q) => !bom[q]),
          sB = sau.filter((q) => bom[q]),
          sA = sau.filter((q) => !bom[q]);
        if (vB.length && sA.length && r() < 0.5) {
          const a = vB[Math.floor(r() * vB.length)],
            c = sA[Math.floor(r() * sA.length)];
          bom[a] = 0;
          bom[c] = 1;
        } else if (vA.length && sB.length) {
          const a = vA[Math.floor(r() * vA.length)],
            c = sB[Math.floor(r() * sB.length)];
          bom[a] = 1;
          bom[c] = 0;
        } else if (vB.length && vA.length) {
          const a = vB[Math.floor(r() * vB.length)],
            c = vA[Math.floor(r() * vA.length)];
          bom[a] = 0;
          bom[c] = 1;
        } else break;
      }
      return null;
    };
    let kq = null;
    if (s.m >= 11) {
      const sc0 = (z) => z[2] * 100 + z[1] * 18;
      for (let att = 0; att < 22 && !kq; att++) {
        const bTry = att >= 12 ? Math.max(4, bGoc - 2) : att >= 6 ? Math.max(4, bGoc - 1) : bGoc;
        kq = sua(bTry, s.hat * 7919 + dau * 104729 + att * 15485863 + 11);
      }
      if (kq && s.m >= 80 && kq.b === bGoc && dem.g < 18 && dem.c < 18000) {
        for (let ex = 1; ex <= 5 && dem.g < 30 && dem.c < 26000; ex++) {
          const k2 = sua(bGoc, s.hat * 7919 + dau * 104729 + (30 + ex) * 15485863 + 11);
          if (k2 && sc0(k2.bac) > sc0(kq.bac)) kq = k2;
        }
      }
    }
    if (!kq) {
      let hay = null,
        b = bGoc,
        minB = Math.max(4, bGoc - 2);
      for (let l = 0; l < toiDa; l++) {
        if (l && l % BOT === 0 && b > (l < 880 ? minB : 4)) b--;
        s.b = b;
        const r = rng((s.hat * 7919 + dau * 104729 + l * 15485863 + 11) >>> 0),
          L = cho.slice(),
          bom = Array(n).fill(0);
        for (let q = 0; q < b; q++) {
          const z = q + Math.floor(r() * (L.length - q));
          [L[q], L[z]] = [L[z], L[q]];
          bom[L[q]] = 1;
        }
        s.bom = bom;
        s.lem.fill(0);
        const d = giai(s, dau);
        if (!hay || d.doan < hay.doan) hay = { doan: d.doan, b, bom, bac: d.bac, lan: l + 1 };
        if (!d.doan) break;
      }
      s.b = hay.b;
      s.bom = hay.bom;
      s.lem.fill(0);
      s.lan = hay.lan;
      s.doan = hay.doan;
      kq = hay.doan === 0 ? hay : null;
    } else {
      s.b = kq.b;
      s.bom = kq.bom;
      s.lem.fill(0);
      s.lan = kq.lan;
      s.doan = 0;
    }
    if (!kq) return s;
    let cur = kq.bac;
    const rr = rng((s.hat * 99991 + dau * 1337 + 7) >>> 0);
    /* từ màn 31: dịch vài quả bom để tạo cụm cần suy luận bậc 2 và bậc 3, theo hạn mức bước cố định riêng cho khâu
       tối ưu */
    const exG = Math.max(0, dem.g - 26),
      exC = Math.max(0, dem.c - 20000);
    const maxG = s.m < 31 ? 0 : Math.max(24, Math.round(35 + 115 * Math.pow((s.m - 30) / 120, 0.6)) - exG),
      maxC = Math.max(18000, maxG * 840 - exC),
      opt = { c: 0, g: 0 };
    const sc = (z) => z[2] * 100 + z[1] * 18;
    if (maxG > 0 && dem.c < 45000) {
      const bom_ = cho.filter((q) => s.bom[q]),
        dichB3 = s.m < 60 ? 3 : s.m < 95 ? 7 : 12;
      for (let k = 0; k < 55 && cur[2] < dichB3 && opt.g < maxG * 0.22 && opt.c < maxC * 0.22; k++) {
        const mi = Math.floor(rr() * bom_.length),
          a = bom_[mi];
        const neo = rr() < 0.35 ? bom_[Math.floor(rr() * bom_.length)] : a;
        const nb = s.ke[neo].filter((q) => !s.bom[q] && !cam.has(q));
        if (!nb.length) continue;
        const c = nb[Math.floor(rr() * nb.length)];
        s.bom[a] = 0;
        s.bom[c] = 1;
        const d = giaiNhanh(s, dau, gh, opt);
        if (d && (sc(d) > sc(cur) || (sc(d) === sc(cur) && rr() < 0.25))) {
          cur = d;
          bom_[mi] = c;
        } else {
          s.bom[a] = 1;
          s.bom[c] = 0;
        }
      }
    }
    /* đặt đúng số ô lem mực (nhiều nhất 16): nhắm thẳng ô then chốt của bước bậc 2/3 (đẩy lên bậc 3) và bậc 1 (đẩy
       lên bậc 2) */
    if (s.soLem > 0) {
      let vet = { t1: [], t2: [], t3: [] },
        dat = 0;
      const c0 = giaiNhanh(s, dau, gh, opt, vet);
      if (c0) cur = c0;
      const daThu = new Uint8Array(n);
      const loc = (a) => {
        const f = new Map();
        for (const q of a) if (!s.lem[q] && !daThu[q] && q !== dau && quanh(s, q) > 0) f.set(q, (f.get(q) ?? 0) + 1);
        return [...f.entries()].sort((x, y) => y[1] - x[1]).map((x) => x[0]);
      };
      while (dat < s.soLem && opt.g < maxG && opt.c < maxC) {
        const c2 = loc(vet.t2),
          c3 = loc(vet.t3),
          c1 = loc(vet.t1);
        const nguon = c2.length ? c2 : c3.length ? c3 : c1;
        if (!nguon.length) break;
        const q = nguon[Math.floor(rr() * Math.min(nguon.length, 6))];
        daThu[q] = 1;
        s.lem[q] = 1;
        const v2 = { t1: [], t2: [], t3: [] },
          d = giaiNhanh(s, dau, gh, opt, v2);
        if (d && sc(d) > sc(cur)) {
          cur = d;
          vet = v2;
          dat++;
        } else s.lem[q] = 0;
      }
      if (dat < s.soLem) {
        const ds = [];
        for (let q = 0; q < n; q++)
          if (!s.tuong[q] && !s.bom[q] && !s.lem[q] && q !== dau && quanh(s, q) > 0)
            ds.push([q, -quanh(s, q) * 0.55 + rr() * 0.5]);
        ds.sort((a, b) => a[1] - b[1]);
        const bo = [...new Set([...vet.t2, ...vet.t1, ...ds.map((x) => x[0])])];
        for (const q of bo) {
          if (dat >= s.soLem) break;
          if (s.lem[q] || s.bom[q] || s.tuong[q] || q === dau || !quanh(s, q)) continue;
          s.lem[q] = 1;
          const d = giaiNhanh(s, dau, gh + 400, opt);
          if (d) {
            cur = d;
            dat++;
          } else s.lem[q] = 0;
        }
      }
    }
    return s;
  }
  /** Máy giải từ ô đầu. doan: số lần kẹt phải nhìn trộm (0 là giải trọn bằng suy luận), bac: [số bước bậc 1, 2, 3]. */
  function giai(s, dau) {
    const t = { ...s, mo: s.mo.slice(), co: s.co.slice().fill(0), go: s.go.slice() },
      biet = s.go.slice(),
      bac = [0, 0, 0];
    let doan = 0;
    loang(t, dau);
    for (let v = 0; v < 400 && con(t); v++) {
      const k = suy(t, biet, t.bac);
      if (!k) {
        doan++;
        if (doan > 3) return { doan: doan + con(t), bac };
        const j = t.tuong.findIndex((_, i) => !t.tuong[i] && !t.mo[i] && !t.bom[i]);
        loang(t, j);
        continue;
      }
      bac[k.bac - 1]++;
      for (const j of k.bom) biet[j] = 1;
      for (const j of k.an) if (!t.mo[j]) loang(t, j);
    }
    return { doan, bac };
  }
  /**
   * Chạm mở ô i. ra.mo: các ô vừa mở, ra.no: trúng bom mà hết khiên, ra.khien: trúng bom nhưng khiên đỡ (bom thành đã
   * gỡ).
   */
  function moO(s, i, rng) {
    if (s.tuong[i] || s.mo[i] || s.co[i] || s.go[i]) return null;
    if (!s.bom) rai(s, i, rng);
    if (s.bom[i]) {
      if (s.khien > 0) {
        s.khien--;
        s.go[i] = 1;
        return { mo: [], no: false, khien: i };
      }
      s.no = i;
      return { mo: [], no: true, khien: -1 };
    }
    return { mo: loang(s, i), no: false, khien: -1 };
  }
  /** Chạm vào một số đã mở: cờ và bom đã gỡ quanh nó đủ bằng số ấy thì mở hết những ô còn lại. */
  function cum(s, i, rng) {
    if (!s.mo[i] || s.lem[i]) return null;
    const L = s.ke[i],
      c = L.reduce((n, j) => n + (s.co[j] || s.go[j] ? 1 : 0), 0),
      q = quanh(s, i);
    if (!q || c !== q) return null;
    const D = L.filter((j) => !s.mo[j] && !s.co[j] && !s.go[j]);
    if (!D.length) return null;
    const ra = { mo: [], no: false, khien: -1 };
    for (const j of D) {
      if (s.mo[j]) continue;
      const k = moO(s, j, rng);
      if (!k) continue;
      ra.mo.push(...k.mo.map(([a, d]) => [a, d + 1]));
      if (k.khien >= 0) ra.khien = k.khien;
      if (k.no) {
        ra.no = true;
        break;
      }
    }
    return ra;
  }
  /**
   * Harry dò giúp: một ô chắc chắn an toàn, kèm những ô bom làm nên điều đó. Không suy ra được thì lấy ô an toàn sát
   * chỗ đã mở.
   */
  function mach(s) {
    const biet = s.go.slice();
    let k = null;
    for (let v = 0; v < 60; v++) {
      k = suy(s, biet);
      if (!k || k.an.length) break;
      for (const j of k.bom) biet[j] = 1;
    }
    const sat = (i) => s.ke[i].filter((j) => s.mo[j]).length;
    const L = (k?.an ?? []).filter((i) => !s.co[i]).sort((a, b) => sat(b) - sat(a));
    let i = L[0];
    if (i === undefined)
      i = s.tuong
        .map((_, q) => q)
        .filter((q) => !s.tuong[q] && !s.mo[q] && !s.bom[q])
        .sort((a, b) => sat(b) - sat(a))[0];
    if (i === undefined) return null;
    return {
      an: i,
      bom: s.ke[i]
        .flatMap((j) => (s.mo[j] ? s.ke[j] : []))
        .filter((j, q, A) => biet[j] && !s.co[j] && !s.go[j] && A.indexOf(j) === q)
        .slice(0, 2),
      bac: k?.an.includes(i) ? k.bac : 0,
    };
  }
  G.DoMin = {
    thongSo,
    giup,
    mat,
    noi,
    moi,
    xoay,
    soO,
    con,
    quanh,
    suy,
    luat: docLuat,
    xetCum,
    rai,
    giai,
    loang,
    moO,
    cum,
    mach,
  };
})();
