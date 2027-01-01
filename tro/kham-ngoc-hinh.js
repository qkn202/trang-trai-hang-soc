// Hình của Khảm Ngọc: bảy viên ngọc, mỗi màu một kiểu cắt, và lòng hộp nhung. Vẽ một lần bằng mã rồi dùng lại.
window.NgocHinh = (() => {
  // [tối, thân, sáng, lóe], số cạnh, góc xoay, độ vuông của viền
  const NGOC = [
    { mau: ['#6d0f1c', '#c5202f', '#ff7a6b', '#ffe3d2'], n: 12, xoay: 0.262, vuong: 3.4 },
    { mau: ['#8a3408', '#e2701a', '#ffb765', '#fff0c8'], n: 6, xoay: 0, vuong: 2.3 },
    { mau: ['#8e5c06', '#e9b020', '#ffe27a', '#fffbe0'], n: 16, xoay: 0.196, vuong: 2 },
    { mau: ['#0b4a2a', '#1e9150', '#7fdc94', '#eafff0'], n: 8, xoay: 0.393, vuong: 2.7 },
    { mau: ['#0a4f5e', '#1d9fae', '#86e6e2', '#edffff'], n: 4, xoay: 0.785, vuong: 5 },
    { mau: ['#122a6e', '#2b5cc4', '#83b1f6', '#eaf4ff'], n: 10, xoay: 0.314, vuong: 4 },
    { mau: ['#3f1560', '#8438b4', '#cd92ee', '#faedff'], n: 5, xoay: -1.571, vuong: 2.6 },
    { mau: ['#4b423c', '#83776c', '#b8ab9c', '#e8dfd0'], n: 12, xoay: 0.262, vuong: 3.4 },
  ];
  const hx = (c) => {
      const n = parseInt(c.slice(1), 16);
      return [n >> 16, (n >> 8) & 255, n & 255];
    },
    tron = (a, b, t) => {
      const x = hx(a),
        y = hx(b);
      return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(',')})`;
    };
  const mauO = (m, t) =>
    t < 0.45
      ? tron(m[0], m[1], t / 0.45)
      : t < 0.85
        ? tron(m[1], m[2], (t - 0.45) / 0.4)
        : tron(m[2], m[3], Math.min(1, (t - 0.85) / 0.15));
  const kho = new Map(),
    CO = 144;
  /** Đỉnh viền: đa giác n cạnh ép về gần hình vuông để khối liền nhau vẫn đọc được. */
  const vien = (o, r, lech = 0) =>
    Array.from({ length: o.n }, (_, i) => {
      const a = o.xoay + ((i + lech) / o.n) * Math.PI * 2,
        c = Math.cos(a),
        s = Math.sin(a),
        k = 1 / (Math.abs(c) ** o.vuong + Math.abs(s) ** o.vuong) ** (1 / o.vuong);
      return [c * k * r, s * k * r];
    });
  function ngoc(i, boc = false) {
    const khoa = `${i}${boc}`;
    if (kho.has(khoa)) return kho.get(khoa);
    const o = NGOC[i] ?? NGOC[0],
      c = document.createElement('canvas');
    c.width = c.height = CO;
    const g = c.getContext('2d'),
      R = CO * (boc ? 0.4 : 0.468);
    g.translate(CO / 2, CO / 2);
    let hat = 17 + i * 31;
    const r = () => (hat = (hat * 16807) % 2147483647) / 2147483647;
    const da = (ds, m) => {
      g.beginPath();
      ds.forEach(([x, y]) => g.lineTo(x, y));
      g.closePath();
      g.fillStyle = m;
      g.fill();
      g.strokeStyle = m;
      g.lineWidth = 0.8;
      g.stroke();
    };
    const sang = (ds) => {
      let x = 0,
        y = 0;
      for (const p of ds) {
        x += p[0];
        y += p[1];
      }
      const l = Math.hypot(x, y) || 1;
      return 0.5 + ((-x * 0.5 - y * 0.78) / l) * 0.4;
    };
    if (boc) {
      const q = g.createLinearGradient(-60, -60, 60, 60);
      q.addColorStop(0, '#fff3b8');
      q.addColorStop(0.4, '#e6af3c');
      q.addColorStop(1, '#7a4a0c');
      g.fillStyle = q;
      g.beginPath();
      vien(o, CO * 0.485).forEach(([x, y]) => g.lineTo(x, y));
      g.closePath();
      g.fill();
      g.lineWidth = 2;
      g.strokeStyle = '#5a3408';
      g.stroke();
    }
    const A = vien(o, R),
      B = vien(o, R * 0.8, 0.5),
      C = vien(o, R * 0.56),
      n = o.n;
    for (let k = 0; k < n; k++) {
      const k1 = (k + 1) % n,
        t1 = [A[k], A[k1], B[k]],
        t2 = [A[k1], B[k], B[k1]],
        t3 = [B[k], C[k], C[k1]],
        t4 = [B[k], B[k1], C[k1]];
      da(t1, mauO(o.mau, sang(t1) + (r() - 0.5) * 0.1));
      da(t2, mauO(o.mau, sang(t2) - 0.08 + (r() - 0.5) * 0.16));
      da(t3, mauO(o.mau, sang(t3) + 0.14 + (r() - 0.5) * 0.2));
      da(t4, mauO(o.mau, sang(t4) + 0.04 + (r() - 0.5) * 0.2));
    }
    g.save();
    g.beginPath();
    C.forEach(([x, y]) => g.lineTo(x, y));
    g.closePath();
    const q = g.createLinearGradient(-R * 0.4, -R * 0.5, R * 0.4, R * 0.5);
    q.addColorStop(0, o.mau[2]);
    q.addColorStop(0.5, o.mau[1]);
    q.addColorStop(1, tron(o.mau[1], o.mau[2], 0.55));
    g.fillStyle = q;
    g.fill();
    g.clip();
    for (let k = 0; k < n; k++) {
      const a = C[k],
        b = C[(k + 1) % n],
        z = [(a[0] + b[0]) * 0.12, (a[1] + b[1]) * 0.12];
      g.globalAlpha = 0.2 + r() * 0.26;
      da([a, z, [0, 0]], k % 2 ? o.mau[3] : o.mau[0]);
    }
    g.globalAlpha = 0.5;
    g.fillStyle = o.mau[3];
    g.beginPath();
    g.ellipse(-R * 0.2, -R * 0.3, R * 0.26, R * 0.1, -0.5, 0, 7);
    g.fill();
    g.restore();
    g.lineWidth = 2.4;
    g.strokeStyle = tron(o.mau[0], '#1a0606', 0.45);
    g.beginPath();
    A.forEach(([x, y]) => g.lineTo(x, y));
    g.closePath();
    g.stroke();
    g.globalAlpha = 0.75;
    g.lineWidth = 1.5;
    g.strokeStyle = o.mau[3];
    g.beginPath();
    C.forEach(([x, y]) => g.lineTo(x, y));
    g.closePath();
    g.stroke();
    g.globalAlpha = 1;
    const loe = (x, y, s) => {
      g.fillStyle = '#fffdf2';
      g.beginPath();
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * 6.283,
          l = k % 2 ? s * 0.22 : s;
        g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
      }
      g.closePath();
      g.fill();
    };
    loe(-R * 0.5, -R * 0.52, R * 0.2);
    loe(R * 0.46, R * 0.34, R * 0.1);
    if (boc)
      for (const [x, y] of [
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ]) {
        const w = g.createRadialGradient(x * CO * 0.33 - 2, y * CO * 0.33 - 2, 0, x * CO * 0.33, y * CO * 0.33, 9);
        w.addColorStop(0, '#fffbe0');
        w.addColorStop(0.5, '#e6af3c');
        w.addColorStop(1, '#80500e');
        g.fillStyle = w;
        g.beginPath();
        g.arc(x * CO * 0.33, y * CO * 0.33, 8.5, 0, 7);
        g.fill();
      }
    kho.set(khoa, c);
    return c;
  }
  /** Viên ngọc bom: ngọc sẫm cắt giác bọc viền đồng tán đinh, có cổ đồng và ngòi dây bện ở góc trên phải. */
  function bom() {
    if (kho.has('bom')) return kho.get('bom');
    const o = { mau: ['#160910', '#381926', '#6e3b4e', '#edd0dc'], n: 12, xoay: 0.262, vuong: 3.4 };
    const c = document.createElement('canvas');
    c.width = c.height = CO;
    const g = c.getContext('2d'),
      R = CO * 0.39;
    g.translate(CO / 2, CO / 2);
    let hat = 313;
    const r = () => (hat = (hat * 16807) % 2147483647) / 2147483647;
    const da = (ds, m) => {
      g.beginPath();
      ds.forEach(([x, y]) => g.lineTo(x, y));
      g.closePath();
      g.fillStyle = m;
      g.fill();
      g.strokeStyle = m;
      g.lineWidth = 0.8;
      g.stroke();
    };
    const sang = (ds) => {
      let x = 0,
        y = 0;
      for (const p of ds) {
        x += p[0];
        y += p[1];
      }
      const l = Math.hypot(x, y) || 1;
      return 0.5 + ((-x * 0.5 - y * 0.78) / l) * 0.4;
    };
    /* viền đồng cổ */
    const vd = g.createLinearGradient(-62, -62, 62, 62);
    vd.addColorStop(0, '#ffe3a8');
    vd.addColorStop(0.38, '#cd7f34');
    vd.addColorStop(0.78, '#7c4114');
    vd.addColorStop(1, '#442008');
    g.fillStyle = vd;
    g.beginPath();
    vien(o, CO * 0.482).forEach(([x, y]) => g.lineTo(x, y));
    g.closePath();
    g.fill();
    g.lineWidth = 2.4;
    g.strokeStyle = '#331604';
    g.stroke();
    g.lineWidth = 1.4;
    g.strokeStyle = 'rgba(255,232,184,.58)';
    g.beginPath();
    vien(o, CO * 0.448).forEach(([x, y]) => g.lineTo(x, y));
    g.closePath();
    g.stroke();
    /* thân ngọc sẫm cắt giác */
    const A = vien(o, R),
      B = vien(o, R * 0.8, 0.5),
      C = vien(o, R * 0.55),
      n = o.n;
    for (let k = 0; k < n; k++) {
      const k1 = (k + 1) % n,
        t1 = [A[k], A[k1], B[k]],
        t2 = [A[k1], B[k], B[k1]],
        t3 = [B[k], C[k], C[k1]],
        t4 = [B[k], B[k1], C[k1]];
      da(t1, mauO(o.mau, sang(t1) + (r() - 0.5) * 0.08));
      da(t2, mauO(o.mau, sang(t2) - 0.08 + (r() - 0.5) * 0.14));
      da(t3, mauO(o.mau, sang(t3) + 0.14 + (r() - 0.5) * 0.16));
      da(t4, mauO(o.mau, sang(t4) + 0.04 + (r() - 0.5) * 0.16));
    }
    g.save();
    g.beginPath();
    C.forEach(([x, y]) => g.lineTo(x, y));
    g.closePath();
    const q = g.createRadialGradient(0, 4, 2, 0, 0, R * 0.62);
    q.addColorStop(0, '#a83c24');
    q.addColorStop(0.45, o.mau[1]);
    q.addColorStop(1, o.mau[0]);
    g.fillStyle = q;
    g.fill();
    g.clip();
    for (let k = 0; k < n; k++) {
      const a = C[k],
        b = C[(k + 1) % n],
        z = [(a[0] + b[0]) * 0.14, (a[1] + b[1]) * 0.14];
      g.globalAlpha = 0.22 + r() * 0.2;
      da([a, z, [0, 0]], k % 2 ? o.mau[3] : o.mau[0]);
    }
    g.globalAlpha = 0.45;
    g.fillStyle = o.mau[3];
    g.beginPath();
    g.ellipse(-R * 0.2, -R * 0.28, R * 0.25, R * 0.1, -0.5, 0, 7);
    g.fill();
    g.restore();
    g.lineWidth = 2.4;
    g.strokeStyle = '#18070b';
    g.beginPath();
    A.forEach(([x, y]) => g.lineTo(x, y));
    g.closePath();
    g.stroke();
    g.globalAlpha = 0.62;
    g.lineWidth = 1.4;
    g.strokeStyle = '#e39e8c';
    g.beginPath();
    C.forEach(([x, y]) => g.lineTo(x, y));
    g.closePath();
    g.stroke();
    g.globalAlpha = 1;
    /* đinh đồng ở ba góc */
    for (const [x, y] of [
      [-1, -1],
      [-1, 1],
      [1, 1],
    ]) {
      const w = g.createRadialGradient(x * CO * 0.33 - 2, y * CO * 0.33 - 2, 0, x * CO * 0.33, y * CO * 0.33, 8.5);
      w.addColorStop(0, '#fff2cf');
      w.addColorStop(0.5, '#cf8036');
      w.addColorStop(1, '#5d2d0b');
      g.fillStyle = w;
      g.beginPath();
      g.arc(x * CO * 0.33, y * CO * 0.33, 8, 0, 7);
      g.fill();
    }
    /* cổ đồng và dây ngòi bện ở góc trên phải */
    g.save();
    g.translate(CO * 0.25, -CO * 0.25);
    g.rotate(0.78);
    const co = g.createLinearGradient(-9, -6, 9, 6);
    co.addColorStop(0, '#ffe4ad');
    co.addColorStop(0.5, '#c97b32');
    co.addColorStop(1, '#5c2c0a');
    g.fillStyle = co;
    g.strokeStyle = '#331604';
    g.lineWidth = 1.8;
    g.beginPath();
    g.roundRect(-8.5, -7, 17, 12, 3.5);
    g.fill();
    g.stroke();
    g.restore();
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(CO * 0.28, -CO * 0.28);
    g.quadraticCurveTo(CO * 0.42, -CO * 0.43, CO * 0.36, -CO * 0.37);
    g.strokeStyle = '#3b200c';
    g.lineWidth = 7.5;
    g.stroke();
    g.strokeStyle = '#cfa065';
    g.lineWidth = 4.4;
    g.stroke();
    g.setLineDash([3.2, 3.2]);
    g.strokeStyle = '#8b5a2b';
    g.lineWidth = 4.2;
    g.stroke();
    g.setLineDash([]);
    kho.set('bom', c);
    return c;
  }
  /**
   * Lớp băng trong xanh bọc ngoài viên ngọc: thấy rõ ngọc bên trong, có vệt sáng chéo và vết nứt (day=false: nứt dày
   * sau lần xoá đầu).
   */
  function bang(day = true) {
    const khoa = `bang_${day ? 2 : 1}`;
    if (kho.has(khoa)) return kho.get(khoa);
    const c = document.createElement('canvas');
    c.width = c.height = CO;
    const g = c.getContext('2d');
    g.translate(CO / 2, CO / 2);
    const o = { n: 12, xoay: 0.262, vuong: 4.2 },
      P = vien(o, CO * 0.478),
      Q = vien(o, CO * 0.375);
    const cat = (ds) => {
      g.beginPath();
      ds.forEach(([x, y]) => g.lineTo(x, y));
      g.closePath();
    };
    /* mặt vát băng quanh rìa để có chiều dày thuỷ tinh mà giữa vẫn trong suốt thấy viên ngọc */
    for (let k = 0; k < o.n; k++) {
      const k1 = (k + 1) % o.n,
        mx = (P[k][0] + P[k1][0]) * 0.5,
        my = (P[k][1] + P[k1][1]) * 0.5,
        anh = (-mx * 0.6 - my * 0.8) / (CO * 0.48);
      cat([P[k], P[k1], Q[k1], Q[k]]);
      g.fillStyle =
        anh > 0.15
          ? `rgba(232,251,255,${day ? 0.56 : 0.38})`
          : anh > -0.2
            ? `rgba(135,218,250,${day ? 0.42 : 0.28})`
            : `rgba(22,126,178,${day ? 0.52 : 0.36})`;
      g.fill();
    }
    cat(Q);
    const nen = g.createLinearGradient(-50, -55, 50, 55);
    nen.addColorStop(0, `rgba(224,249,255,${day ? 0.34 : 0.2})`);
    nen.addColorStop(0.5, `rgba(116,210,248,${day ? 0.22 : 0.13})`);
    nen.addColorStop(1, `rgba(36,154,210,${day ? 0.34 : 0.2})`);
    g.fillStyle = nen;
    g.fill();
    /* vệt sáng chéo qua mặt băng */
    g.save();
    cat(P);
    g.clip();
    g.fillStyle = `rgba(255,255,255,${day ? 0.44 : 0.32})`;
    g.beginPath();
    g.moveTo(-68, -22);
    g.lineTo(-18, -70);
    g.lineTo(6, -70);
    g.lineTo(-68, 4);
    g.closePath();
    g.fill();
    g.fillStyle = `rgba(255,255,255,${day ? 0.3 : 0.22})`;
    g.beginPath();
    g.moveTo(-58, 26);
    g.lineTo(34, -66);
    g.lineTo(46, -66);
    g.lineTo(-58, 38);
    g.closePath();
    g.fill();
    /* vết nứt: lớp nguyên có nứt nhẹ ở góc, sau lần xoá đầu nứt toác nhiều nhánh qua tâm */
    const nut = (ds, dam, sang) => {
      g.lineCap = 'round';
      g.lineJoin = 'round';
      g.beginPath();
      ds.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
      g.strokeStyle = `rgba(10,66,104,${dam})`;
      g.lineWidth = day ? 2.2 : 2.8;
      g.stroke();
      g.beginPath();
      ds.forEach(([x, y], i) => (i ? g.lineTo(x + 1.1, y - 1.1) : g.moveTo(x + 1.1, y - 1.1)));
      g.strokeStyle = `rgba(245,253,255,${sang})`;
      g.lineWidth = day ? 1.3 : 1.7;
      g.stroke();
    };
    if (day) {
      nut(
        [
          [-58, -16],
          [-36, -8],
          [-22, -20],
        ],
        0.65,
        0.85,
      );
      nut(
        [
          [56, 18],
          [35, 10],
          [24, 24],
        ],
        0.6,
        0.8,
      );
    } else {
      nut(
        [
          [-62, -24],
          [-26, -8],
          [4, 2],
          [32, -18],
          [62, -30],
        ],
        0.88,
        0.95,
      );
      nut(
        [
          [4, 2],
          [18, 30],
          [46, 56],
        ],
        0.86,
        0.92,
      );
      nut(
        [
          [-26, -8],
          [-42, 24],
          [-58, 46],
        ],
        0.82,
        0.9,
      );
      nut(
        [
          [4, 2],
          [-8, -36],
          [-2, -62],
        ],
        0.8,
        0.88,
      );
      nut(
        [
          [18, 30],
          [-14, 44],
          [-24, 62],
        ],
        0.78,
        0.86,
      );
    }
    g.restore();
    cat(P);
    g.lineWidth = 2.4;
    g.strokeStyle = day ? 'rgba(235,252,255,.92)' : 'rgba(215,246,255,.78)';
    g.stroke();
    cat(Q);
    g.lineWidth = 1.2;
    g.strokeStyle = 'rgba(255,255,255,.45)';
    g.stroke();
    kho.set(khoa, c);
    return c;
  }
  /** Dây leo rừng quấn quanh viên ngọc, có bóng đổ sát mặt ngọc, tua cuốn và lá nhỏ hai sắc. */
  function dayLeo() {
    if (kho.has('leo')) return kho.get('leo');
    const c = document.createElement('canvas');
    c.width = c.height = CO;
    const g = c.getContext('2d');
    g.translate(CO / 2, CO / 2);
    g.lineCap = 'round';
    g.lineJoin = 'round';
    const than = (fn, day1) => {
      g.save();
      g.translate(2, 3.2);
      g.beginPath();
      fn();
      g.strokeStyle = 'rgba(12,24,10,.36)';
      g.lineWidth = day1 + 3;
      g.stroke();
      g.restore();
      g.beginPath();
      fn();
      g.strokeStyle = '#152e16';
      g.lineWidth = day1 + 3.2;
      g.stroke();
      g.strokeStyle = '#336d29';
      g.lineWidth = day1;
      g.stroke();
      g.save();
      g.translate(-0.9, -1.1);
      g.beginPath();
      fn();
      g.strokeStyle = '#84c64e';
      g.lineWidth = Math.max(1.8, day1 * 0.34);
      g.stroke();
      g.restore();
    };
    /* hai nhánh chính ôm vòng quanh rìa để lộ rõ mặt ngọc ở giữa */
    than(() => {
      g.moveTo(-58, 30);
      g.bezierCurveTo(-56, -34, -18, -58, 46, -42);
      g.bezierCurveTo(60, -38, 56, -12, 34, -6);
    }, 6.6);
    than(() => {
      g.moveTo(-42, 48);
      g.bezierCurveTo(10, 60, 56, 36, 54, -22);
    }, 6.2);
    than(() => {
      g.moveTo(-46, 12);
      g.bezierCurveTo(-18, 22, 18, -18, 44, -10);
    }, 4.6);
    /* tua cuốn mảnh */
    g.beginPath();
    g.moveTo(34, -6);
    g.bezierCurveTo(22, -2, 20, -16, 29, -17);
    g.strokeStyle = '#1b3b1a';
    g.lineWidth = 3;
    g.stroke();
    g.strokeStyle = '#8fd158';
    g.lineWidth = 1.5;
    g.stroke();
    /* lá nhỏ có sống lá */
    const la = (x, y, goc, s) => {
      g.save();
      g.translate(x, y);
      g.rotate(goc);
      g.scale(s, s);
      g.fillStyle = 'rgba(12,24,10,.3)';
      g.beginPath();
      g.moveTo(1, 3);
      g.quadraticCurveTo(12, -8, 24, 2);
      g.quadraticCurveTo(12, 12, 1, 3);
      g.fill();
      g.beginPath();
      g.moveTo(0, 0);
      g.quadraticCurveTo(11, -10, 23, 0);
      g.quadraticCurveTo(11, 10, 0, 0);
      g.closePath();
      g.fillStyle = '#3b7a2e';
      g.fill();
      g.beginPath();
      g.moveTo(0, 0);
      g.quadraticCurveTo(11, -10, 23, 0);
      g.closePath();
      g.fillStyle = '#8ad053';
      g.fill();
      g.beginPath();
      g.moveTo(0, 0);
      g.quadraticCurveTo(11, -10, 23, 0);
      g.quadraticCurveTo(11, 10, 0, 0);
      g.closePath();
      g.lineWidth = 2;
      g.strokeStyle = '#142c15';
      g.stroke();
      g.beginPath();
      g.moveTo(2, 0);
      g.lineTo(19, 0);
      g.lineWidth = 1.2;
      g.strokeStyle = '#d9f6a8';
      g.stroke();
      g.restore();
    };
    la(-48, -10, -0.75, 0.95);
    la(-12, -46, 0.25, 0.92);
    la(28, -44, -0.45, 0.82);
    la(-16, 48, -0.35, 0.92);
    la(36, 32, -1.1, 0.95);
    la(48, -2, 0.55, 0.84);
    kho.set('leo', c);
    return c;
  }
  /** Lòng hộp nhung đỏ rượu, 64 ô lún, chỉ vàng khâu ở mép. */
  function nhung(g, size, pad, cell, N) {
    let hat = 77;
    const r = () => (hat = (hat * 16807) % 2147483647) / 2147483647,
      q = g.createLinearGradient(0, 0, size * 0.5, size);
    q.addColorStop(0, '#8c2738');
    q.addColorStop(1, '#5a1424');
    g.fillStyle = q;
    g.fillRect(0, 0, size, size);
    for (let i = 0; i < 420; i++) {
      const x = r() * size,
        y = r() * size,
        a = 0.6 + r() * 0.5;
      g.strokeStyle = r() < 0.5 ? 'rgba(255,170,160,.05)' : 'rgba(40,0,10,.08)';
      g.lineWidth = 2 + r() * 7;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + Math.cos(a) * 26, y + Math.sin(a) * 26);
      g.stroke();
    }
    for (let i = 0; i < N; i++)
      for (let j = 0; j < N; j++) {
        const x = pad + j * cell,
          y = pad + i * cell,
          z = g.createLinearGradient(x, y, x + cell * 0.3, y + cell);
        z.addColorStop(0, 'rgba(40,2,12,.62)');
        z.addColorStop(0.55, 'rgba(60,8,20,.34)');
        z.addColorStop(1, 'rgba(255,170,160,.16)');
        g.beginPath();
        g.roundRect(x + cell * 0.05, y + cell * 0.05, cell * 0.9, cell * 0.9, cell * 0.24);
        g.fillStyle = z;
        g.fill();
        g.lineWidth = 1;
        g.strokeStyle = 'rgba(255,190,170,.13)';
        g.stroke();
      }
    g.setLineDash([5, 4]);
    g.lineWidth = 1.4;
    g.strokeStyle = 'rgba(240,196,110,.7)';
    g.beginPath();
    g.roundRect(4, 4, size - 8, size - 8, 9);
    g.stroke();
    g.setLineDash([]);
  }
  return { ngoc, bom, bang, dayLeo, nhung, NGOC };
})();
