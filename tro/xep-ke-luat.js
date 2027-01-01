// Luật Xếp Kệ, không đụng tới hình ảnh: chạy được cả trong trang lẫn trong Node để máy tự chơi.
// ke: [{ cho: 3 hoặc 1, khoa, lop: [[món, món, món], ...] }]. lop[0] là hàng ngoài cùng, -1 là chỗ trống.
// Một món là số k. k + 100: đang trùm khăn, ra tới hàng ngoài thì bỏ khăn. k + 200: dính mứt, không nhấc được, phải đem
// hai món kia lại.
(() => {
  const G = typeof window === 'undefined' ? globalThis : window,
    SO_MON = 24,
    loai = (v) => v % 100,
    dinh = (v) => v >= 200,
    trum = (v) => v >= 100 && v < 200;
  const DAU = [
    [3, 4, 0],
    [4, 5, 0],
    [5, 5, 0],
    [6, 5, 1],
    [6, 6, 0],
    [7, 6, 1],
    [8, 6, 1],
    [8, 7, 0],
    [9, 7, 1],
    [10, 7, 1],
  ]; // mười màn đầu: [số bộ ba, số ngăn, có dãy chỗ lẻ không]
  /**
   * Thông số của màn: T bộ ba, N loài khác nhau, ke3 ngăn ba chỗ, le chỗ lẻ, trong_ chỗ trống hàng ngoài, và ba thứ gây
   * khó vào lần lượt ở màn 11, 16, 26.
   */
  function thongSo(m) {
    if (m <= 10) {
      const [T, k, l] = DAU[m - 1];
      return { T, N: Math.min(T, 9), ke3: k, le: l * 3, trong_: m < 4 ? 5 : 4, khoa: [], trum: 0, dinh: 0 };
    }
    const x = (m - 10) / 140,
      nhip = [0, -1, 0, 0, 1, -1, 0, 0, 1, 1][(m - 1) % 10],
      T = Math.max(9, Math.min(13, Math.round(10 + 2.5 * Math.pow(x, 0.75)) + (m < 101 ? nhip : 0))),
      kieu = m % 5;
    const ke3 = T <= 11 ? 7 : 8,
      le = kieu === 2 || kieu === 4 ? 3 : 0;
    const trong_ = m > 100 ? 3 : m > 60 && (kieu === 3 || kieu === 0) ? 3 : 4;
    return {
      T,
      N: Math.min(SO_MON, m > 40 ? T : Math.round(T * (0.85 + 0.15 * x))),
      ke3: ke3 - (le ? 1 : 0),
      le,
      trong_,
      khoa:
        m === 11 || (m > 11 && kieu !== 3) ? (m >= 50 && kieu !== 1 ? [2 + (m % 2), 4 + (m % 3)] : [2 + (m % 3)]) : [],
      trum: m === 16 ? 0.4 : m > 16 && kieu !== 2 ? 0.2 + 0.62 * x : 0,
      dinh: m === 26 ? 1 : m > 26 && kieu !== 1 ? 1 + Math.floor(2.4 * x) : 0,
    };
  }
  const tronDeu = (a, r) => {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const bo3 = (h) => h.length === 3 && h[0] >= 0 && loai(h[0]) === loai(h[1]) && loai(h[1]) === loai(h[2]);
  const sao = (s) => ({ ...s, ke: s.ke.map((k) => ({ cho: k.cho, khoa: k.khoa, lop: k.lop.map((h) => h.slice()) })) });

  /** Rải món ngẫu nhiên lên tủ: hàng ngoài chừa đúng số chỗ trống, phần còn lại chia đều cho các hàng sau. */
  function rai(p, r) {
    const ten = tronDeu(
        Array.from({ length: SO_MON }, (_, i) => i),
        r,
      ).slice(0, p.N),
      mon = [];
    for (let i = 0; i < p.T; i++) for (let q = 0; q < 3; q++) mon.push(ten[i % p.N]);
    tronDeu(mon, r);
    const ke = [
      ...Array.from({ length: p.ke3 }, () => ({ cho: 3, khoa: 0, lop: [] })),
      ...Array.from({ length: p.le }, () => ({ cho: 1, khoa: 0, lop: [] })),
    ];
    tronDeu(
      Array.from({ length: p.ke3 }, (_, i) => i),
      r,
    )
      .slice(0, p.khoa.length)
      .forEach((i, n) => {
        ke[i].khoa = p.khoa[n];
      });
    const cho = [];
    ke.forEach((k, i) => {
      k.lop.push(Array(k.cho).fill(-1));
      for (let j = 0; j < k.cho; j++) cho.push([i, j]);
    });
    /* chỗ trống không nằm sau cửa khoá, và mỗi ngăn tối đa hai chỗ */
    const trong_ = new Set();
    {
      const dem = {};
      for (const [i, j] of tronDeu(
        cho.filter(([i]) => !ke[i].khoa),
        r,
      )) {
        if (trong_.size >= p.trong_) break;
        if ((dem[i] ?? 0) >= Math.min(2, ke[i].cho)) continue;
        dem[i] = (dem[i] ?? 0) + 1;
        trong_.add(`${i}.${j}`);
      }
    }
    for (const [i, j] of cho) if (!trong_.has(`${i}.${j}`) && mon.length) ke[i].lop[0][j] = mon.pop();
    while (mon.length) {
      const L = ke.filter((k) => k.cho === 3 || (k.lop[0][0] >= 0 && k.lop.length < 3)),
        sau = Math.min(...L.map((k) => k.lop.length)),
        ds = L.filter((k) => k.lop.length === sau),
        k = ds[Math.floor(r() * ds.length)],
        n = Math.min(k.cho, mon.length, k.cho === 3 ? 2 + (r() < 0.6 ? 1 : 0) : 1),
        h = Array(k.cho).fill(-1),
        o = tronDeu(
          Array.from({ length: k.cho }, (_, i) => i),
          r,
        );
      for (let q = 0; q < n; q++) h[o[q]] = mon.pop();
      k.lop.push(h);
    }
    /* chỗ lẻ để trống thì phía sau cũng trống. Không hàng nào có sẵn ba món giống nhau */
    for (let lan = 0; lan < 30; lan++) {
      const hong = ke.flatMap((k, i) => k.lop.flatMap((h, l) => (bo3(h) ? [[i, l]] : [])));
      if (!hong.length) break;
      for (const [i, l] of hong) {
        const a = ke[Math.floor(r() * ke.length)],
          h = a.lop[Math.floor(r() * a.lop.length)],
          j = Math.floor(r() * h.length);
        if (h[j] >= 0) {
          const t = h[j];
          h[j] = ke[i].lop[l][0];
          ke[i].lop[l][0] = t;
        }
      }
    }
    /* khăn trùm lên món ở hàng sau; mứt dính một món ở hàng ngoài, mỗi loài và mỗi ngăn nhiều nhất một món */
    if (p.trum)
      for (const k of ke)
        for (const h of k.lop.slice(1))
          h.forEach((v, j) => {
            if (v >= 0 && r() < p.trum) h[j] = v + 100;
          });
    if (p.dinh) {
      const da = new Set();
      let n = p.dinh;
      for (const i of tronDeu(
        ke.map((_, q) => q),
        r,
      )) {
        const k = ke[i],
          j = Math.floor(r() * k.cho),
          v = k.lop[0][j];
        if (!n) break;
        if (k.cho < 3 || k.khoa || v < 0 || da.has(v)) continue;
        da.add(v);
        k.lop[0][j] = v + 200;
        n--;
      }
    }
    return { ke, con: p.T, da: 0 };
  }

  const mo = (s, i) => s.ke[i].khoa <= s.da,
    trongO = (s, i) => (mo(s, i) ? s.ke[i].lop[0].indexOf(-1) : -1);
  const nhac = (s, i, j) => mo(s, i) && s.ke[i].lop[0][j] >= 0 && !dinh(s.ke[i].lop[0][j]);
  /** Hàng ngoài trống hẳn thì hàng sau trượt ra, bỏ khăn. */
  function truot(k) {
    let n = 0;
    while (k.lop.length > 1 && k.lop[0].every((v) => v < 0)) {
      k.lop.shift();
      k.lop[0] = k.lop[0].map((v) => (trum(v) ? v - 100 : v));
      n++;
    }
    return n;
  }
  /**
   * Nhấc món ở ngăn i chỗ j sang ngăn b chỗ c. Trả về null nếu không được, không thì { bo: loài vừa gom đủ hoặc -1,
   * truot: các ngăn có hàng sau trượt ra }.
   */
  function dat(s, i, j, b, c) {
    if (i === b || !nhac(s, i, j) || !mo(s, b) || s.ke[b].lop[0][c] !== -1) return null;
    const A = s.ke[i],
      B = s.ke[b];
    B.lop[0][c] = A.lop[0][j];
    A.lop[0][j] = -1;
    const ra = { bo: -1, truot: [] };
    if (bo3(B.lop[0])) {
      ra.bo = loai(B.lop[0][0]);
      B.lop[0].fill(-1);
      s.con -= 1;
      s.da += 1;
      if (truot(B)) ra.truot.push(b);
    }
    if (truot(A)) ra.truot.push(i);
    return ra;
  }
  const hetCho = (s) => s.con > 0 && !s.ke.some((_, i) => trongO(s, i) >= 0);

  /**
   * Nước nên đi: [ngăn, chỗ, ngăn, chỗ], null là bí. nhin(k): loài này người chơi có thấy không; nhieu: độ lệch khi ước
   * lượng.
   */
  function nghi(s, r = () => 0.5, nhieu = 0, nhin = () => true) {
    const n = s.ke.length,
      mat = {};
    let trong_ = 0;
    for (let i = 0; i < n; i++) {
      if (!mo(s, i)) continue;
      s.ke[i].lop[0].forEach((v, j) => {
        if (v < 0) trong_++;
        else (mat[loai(v)] ??= []).push([i, j]);
      });
    }
    if (!trong_) return null;
    /** Chỗ để tạm một món loài k, tránh các ngăn trong bo. */
    const gui = (k, bo) => {
      let hay = null;
      for (let b = 0; b < n; b++) {
        if (bo.includes(b)) continue;
        const c = trongO(s, b);
        if (c < 0) continue;
        const h = s.ke[b].lop[0],
          q = h.filter((v) => v >= 0 && loai(v) === k).length,
          co = h.filter((v) => v >= 0).length,
          d =
            q * 3 +
            (s.ke[b].cho === 1 ? 1.2 : 0) -
            (co === 0 && s.ke[b].cho === 3 ? 0.8 : 0) -
            (s.ke[b].lop.length > 1 && co === 1 && !q ? 0.6 : 0) +
            r() * nhieu;
        if (!hay || d > hay[0]) hay = [d, b, c];
      }
      return hay;
    };
    let hay = null;
    for (const k0 in mat) {
      const k = +k0,
        L = mat[k];
      if (L.length < 3 || !nhin(k)) continue;
      const cung = L.filter(([i, j]) => dinh(s.ke[i].lop[0][j]));
      for (let t = 0; t < n; t++) {
        if (s.ke[t].cho < 3 || !mo(s, t) || cung.some(([i]) => i !== t)) continue;
        const h = s.ke[t].lop[0],
          can = h.map((v, j) => (v >= 0 && loai(v) !== k ? j : -1)).filter((j) => j >= 0);
        if (can.some((j) => dinh(h[j]))) continue;
        const o = trongO(s, t),
          ngoai = L.filter(([i]) => i !== t),
          co = 3 - can.length - h.filter((v) => v < 0).length,
          them = 3 - co;
        if (ngoai.length < them) continue;
        const troNgoai = trong_ - h.filter((v) => v < 0).length;
        if (can.length && !troNgoai && o < 0) continue;
        /* lấy món nào trước: món đứng một mình trước hàng sau thì mở được hàng sau */
        const xep = ngoai
          .map(([i, j]) => {
            const q = s.ke[i].lop[0].filter((v) => v >= 0).length;
            return [(q === 1 && s.ke[i].lop.length > 1 ? 1 : 0) + (s.ke[i].cho === 1 ? 0.5 : 0), i, j];
          })
          .sort((a, b) => b[0] - a[0])
          .slice(0, them);
        const gia =
          them +
          can.length -
          xep.reduce((a, q) => a + q[0] * 0.5, 0) -
          (s.ke[t].lop.length > 1 ? 0.7 : 0) +
          (troNgoai + them - can.length < 1 ? 2 : 0) +
          r() * nhieu;
        if (hay && gia >= hay[0]) continue;
        let di;
        if (can.length && (troNgoai || o < 0)) {
          const j = can[0],
            g = gui(loai(h[j]), [t]);
          if (!g) continue;
          di = [t, j, g[1], g[2]];
        } else di = [xep[0][1], xep[0][2], t, o];
        if (di[3] < 0) continue;
        hay = [gia, di];
      }
    }
    if (hay) return hay[1];
    /* chưa loài nào đủ ba: mở hàng sau, chọn ngăn phải dời ít món nhất */
    let mo_ = null;
    for (let i = 0; i < n; i++) {
      const k = s.ke[i];
      if (!mo(s, i) || k.lop.length < 2 || k.lop[0].some((v) => v >= 0 && dinh(v))) continue;
      const c = k.lop[0].filter((v) => v >= 0).length,
        ngoai = trong_ - (k.cho - c);
      if (ngoai < c) continue;
      const d = c - (k.lop.length > 2 ? 0.3 : 0) + (ngoai - c < 1 ? 0.8 : 0) + r() * nhieu;
      if (!mo_ || d < mo_[0]) mo_ = [d, i];
    }
    if (mo_) {
      const i = mo_[1],
        j = s.ke[i].lop[0].findIndex((v) => v >= 0),
        g = gui(loai(s.ke[i].lop[0][j]), [i]);
      if (g) return [i, j, g[1], g[2]];
    }
    return null;
  }
  /** Chơi hết ván theo nghi(). Trả về số lượt đã dùng, -1 là kẹt. */
  function choi(s0, r, nhieu, toiDa = 200) {
    const s = sao(s0);
    let di = 0;
    while (s.con && di < toiDa) {
      const b = nghi(s, r, nhieu);
      if (!b || !dat(s, ...b)) return -1;
      di++;
    }
    return s.con ? -1 : di;
  }
  /**
   * Lời giải ngắn nhất tìm được sau một số lần chơi thử, -1 là chưa giải được hoặc tủ dễ đi vào ngõ cụt (quá một phần
   * mười số lần thử bị kẹt).
   */
  function giai(s, r, lan = 36) {
    let hay = -1,
      ket = 0;
    for (let i = 0; i < lan; i++) {
      const d = choi(s, r, i ? 0.4 + (i % 4) * 0.6 : 0, 3 * s.con + 40);
      if (d < 0) {
        if (++ket > lan * 0.1) return -1;
      } else if (hay < 0 || d < hay) hay = d;
    }
    return hay;
  }
  /** Tủ của màn m, biến thể bien. Bày đi bày lại tới khi giải được. chuan: số lượt của lời giải ngắn nhất đã tìm. */
  function banCua(m, bien, rng) {
    const p = thongSo(m);
    for (let h = 0; h < 60; h++) {
      const r = rng(m * 9176 + bien * 131 + h * 7919 + 3),
        q = h > 30 ? { ...p, dinh: 0, khoa: p.khoa.slice(0, 1), trong_: p.trong_ + 1 } : p,
        s = rai(q, r),
        d = giai(s, r);
      if (d > 0) return Object.assign(s, { chuan: d, lan: h });
    }
    throw new Error(`man ${m} khong bay duoc`);
  }

  G.XepKe = {
    SO_MON,
    thongSo,
    rai,
    dat,
    nghi,
    giai,
    choi,
    banCua,
    sao,
    loai,
    dinh,
    trum,
    mo,
    nhac,
    trongO,
    hetCho,
    bo3,
  };
})();
