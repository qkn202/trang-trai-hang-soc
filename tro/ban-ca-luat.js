// Luật Bắn Cá, không đụng tới hình ảnh: chạy được cả trong trang lẫn trong Node để máy tự chơi.
// Hồ luôn rộng đúng DT đơn vị vuông, chỉ khác tỉ lệ ngang dọc theo màn hình, nên máy nào chơi cũng khó như nhau.
// Mỗi bước: buoc(s, dt, { x, y, ban, khoa, cham }). x, y là chỗ đang ngắm; khoa là con cá hay bong bóng đang bám theo,
// súng tự đón đầu nó; cham là súng tự bắn, nhịp chậm hơn bắn tay.
// Chuyện vừa xảy ra nằm trong s.tin để trang vẽ và phát tiếng.
(() => {
  const G = typeof window === 'undefined' ? globalThis : window;
  const DT = 432000,
    BAN_KINH_SUNG = 46,
    NAY = 1; // NAY: lưới dội vách được mấy lần
  /** r: nửa thân, mau: sức, diem, v: tốc độ thấp nhất và cao nhất, dan: đi thành đàn mấy con, mo: gặp từ màn nào. */
  const CA = {
    plimpy: { ten: 'cá Plimpy', r: 18, mau: 2, diem: 20, v: [112, 156], dan: [3, 6], mo: 1, nhun: [10, 1.3] },
    haima: { ten: 'hải mã', r: 23, mau: 4, diem: 40, v: [92, 130], dan: [1, 3], mo: 2, nhun: [22, 1.7] },
    thuyxa: { ten: 'thủy xà', r: 27, mau: 7, diem: 75, v: [82, 114], dan: [1, 2], mo: 4, nhun: [30, 1.2] },
    sua: { ten: 'sứa trăng', r: 26, mau: 8, diem: 90, v: [48, 74], dan: [1, 3], mo: 7, nhun: [34, 2.1] },
    noc: { ten: 'cá nóc gai', r: 29, mau: 10, diem: 120, v: [66, 94], dan: [1, 1], mo: 9, nhun: [14, 1.1] },
    duoi: { ten: 'cá đuối vàng', r: 37, mau: 18, diem: 230, v: [96, 132], dan: [1, 1], mo: 13, nhun: [40, 0.8] },
    muc: { ten: 'Mực Khổng Lồ', r: 52, mau: 52, diem: 700, v: [50, 66], dan: [1, 1], mo: 10, nhun: [26, 0.7] },
  };
  /**
   * Ba cỡ lưới. Nhỏ: nhanh, hợp một con to. To: chậm mà ôm cả đàn. hoi: nghỉ giữa hai lần bắn, luc: sức trúng, loe: sức
   * với con ở gần, r: miệng lưới, v: tốc độ.
   */
  const LUOI = [
    { hoi: 0.15, luc: 1, loe: 0.4, r: 24, v: 980 },
    { hoi: 0.29, luc: 1.7, loe: 1.15, r: 48, v: 860 },
    { hoi: 0.6, luc: 2.7, loe: 2.35, r: 86, v: 720 },
  ];
  /** Phép trong bong bóng: bắn vỡ bong bóng thì lưới có phép ấy trong mấy giây. */
  const PHEP = {
      banhanh: { ten: 'Ba nhánh', t: 11 },
      set: { ten: 'Tia sét', t: 10 },
      xuyen: { ten: 'Xuyên lưới', t: 10 },
      xoay: { ten: 'Xoáy nước', t: 9 },
      bang: { ten: 'Giá buốt', t: 10 },
    },
    TEN_PHEP = Object.keys(PHEP);
  const SUONG = 5,
    NOC_R = 122,
    NOC_LUC = 6; // sương giá đứng mấy giây; cá nóc nổ rộng và mạnh bao nhiêu
  const NAP_SUONG = 14,
    GOI_TOI_DA = 2,
    GOM = 3,
    TU_CHAM = 1.6; // bắt đủ mấy con thì được thêm một lượt sương giá, giữ nhiều nhất mấy lượt; một lưới mấy con thì tính là gom; súng tự bắn chậm hơn mấy lần

  function mul(a) {
    a >>>= 0;
    return () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  /**
   * Việc của từng màn: can = [[loài, số con]...], cộng thêm phep: số bong bóng phép phải bắn vỡ, gom: mấy lần phải bắt
   * từ ba con trở lên bằng một lưới.
   */
  function thongSo(m) {
    const x = (m - 1) / 149,
      r = mul(m * 7717 + 5),
      trum = m % 10 === 0,
      day = 1 + Math.min(0.9, Math.pow(m - 1, 0.68) * 0.027),
      nhanh = 1 + 0.3 * Math.pow(x, 0.8),
      so = Math.round(13 + 3 * x) + (trum ? 1 : 0);
    const DAU = {
      1: [['plimpy', 10]],
      2: [
        ['plimpy', 14],
        ['haima', 5],
      ],
      3: [
        ['plimpy', 14],
        ['haima', 12],
      ],
      4: [
        ['haima', 9],
        ['thuyxa', 7],
      ],
      5: [
        ['plimpy', 22],
        ['thuyxa', 9],
      ],
      6: [
        ['haima', 15],
        ['thuyxa', 11],
      ],
      7: [
        ['sua', 10],
        ['plimpy', 22],
      ],
      8: [
        ['sua', 11],
        ['thuyxa', 12],
      ],
      9: [
        ['noc', 7],
        ['haima', 16],
      ],
      10: [
        ['muc', 1],
        ['sua', 9],
      ],
    };
    let can = DAU[m],
      phep = m === 5 ? 1 : 0,
      gom = m === 6 ? 1 : 0;
    if (!can) {
      /* sức phải bỏ ra tăng dần, chia cho hai hoặc ba loài đổi nhau theo màn */
      let suc =
        (165 + 105 * Math.pow(x, 0.75)) * [0.86, 0.92, 0.98, 1.03, 1.1, 0.9, 0.96, 1.02, 1.08, 1.16][(m - 1) % 10];
      const L = Object.keys(CA).filter((k) => k !== 'muc' && CA[k].mo <= m);
      can = [];
      if (trum) {
        can.push(['muc', m >= 100 ? 2 : 1]);
        suc -= can[0][1] * 38;
      }
      const n = trum ? 1 + (m >= 50 ? 1 : 0) : 2 + (m % 3 === 0 || m > 90 ? 1 : 0);
      for (let i = L.length - 1; i > 0; i--) {
        const j = Math.floor(r() * (i + 1));
        [L[i], L[j]] = [L[j], L[i]];
      }
      const chon = L.slice(0, n);
      for (const k of chon)
        can.push([
          k,
          Math.max(1, Math.min(k === 'plimpy' ? 36 : k === 'haima' ? 24 : 18, Math.round(suc / n / CA[k].mau))),
        ]);
      if (!trum && m % 4 === 3) phep = 1 + (m > 60 ? 1 : 0);
      if (!trum && m % 5 === 1) gom = 2 + Math.round(2.4 * x);
    }
    const dong =
      m >= 31 && (m % 5 === 2 || (m > 90 && m % 5 === 4)) ? (r() < 0.5 ? -1 : 1) * Math.round(70 + 90 * x) : 0; // dòng nước đẩy lưới sang bên
    return { can, phep, gom, day, nhanh, so, dong, trum };
  }
  /** Vào ván. giay: thời gian, hat: mầm ngẫu nhiên, ti: bề ngang chia bề cao của hồ. */
  function moi(m, giay, hat, ti = 0.7) {
    const p = thongSo(m),
      t = Math.max(0.6, Math.min(2.6, ti)),
      w = Math.sqrt(DT * t),
      h = DT / w;
    return {
      m,
      p,
      w,
      h,
      giay,
      gio: giay,
      t: 0,
      r: mul(hat * 2654435761 + m),
      ca: [],
      dan: [],
      bong: [],
      muc: [],
      tin: [],
      xong: '',
      goc: -Math.PI / 2,
      nap: 0,
      luoi: 0,
      phep: '',
      phepT: 0,
      suong: 0,
      bat: {},
      vo: 0,
      lien: 0,
      dai: 0,
      diem: 0,
      ban: 0,
      trung: 0,
      goi: p.trum ? 2 : 1,
      napGoi: 0,
      gom: 0,
      tu: 0,
      gomTay: 0,
      tha: false,
      dungGoi: false,
      cuu: false,
      them: 0,
      id: 0,
      choCa: 0.1,
      choBong: 6 + (hat % 3),
      choDan: 15,
      choTrum: 1.2,
    };
  }
  const con = (s, k) => {
    const v = s.p.can.find(([q]) => q === k);
    return v ? Math.max(0, v[1] - (s.bat[k] ?? 0)) : 0;
  };
  /** Các việc của màn: { k, can, co, xong }. */
  const viec = (s) =>
    [
      ...s.p.can.map(([k, n]) => ({ k, can: n, co: Math.min(n, s.bat[k] ?? 0) })),
      ...(s.p.phep ? [{ k: 'phep', can: s.p.phep, co: Math.min(s.p.phep, s.vo) }] : []),
      ...(s.p.gom ? [{ k: 'gom', can: s.p.gom, co: Math.min(s.p.gom, s.gom) }] : []),
    ].map((v) => ({ ...v, xong: v.co >= v.can }));
  const lucLien = (s) => (s.lien >= 45 ? 1.35 : s.lien >= 25 ? 1.22 : s.lien >= 10 ? 1.1 : 1),
    nhanDiem = (s) => Math.min(3, 1 + Math.floor(s.lien / 10) * 0.25);
  const sungX = (s) => s.w / 2,
    sungY = (s) => s.h - 8;

  function tha(s, k, x0) {
    const c = CA[k],
      r = s.r,
      d = r() < 0.5 ? 1 : -1,
      v = (c.v[0] + r() * (c.v[1] - c.v[0])) * s.p.nhanh,
      y0 = 46 + r() * Math.max(20, s.h * 0.66 - 60),
      n = x0 ?? c.dan[0] + Math.floor(r() * (c.dan[1] - c.dan[0] + 1)),
      pha = r() * 6.28;
    for (let i = 0; i < n; i++) {
      const hang = Math.floor((i + 1) / 2) * (i % 2 ? 1 : -1);
      s.ca.push({
        id: ++s.id,
        k,
        d,
        v,
        r: c.r,
        mau: c.mau * s.p.day * (k === 'muc' && s.m >= 60 ? 1.25 : 1),
        day: c.mau * s.p.day * (k === 'muc' && s.m >= 60 ? 1.25 : 1),
        x: d > 0 ? -c.r * 2.4 - Math.abs(hang) * c.r * 2.1 : s.w + c.r * 2.4 + Math.abs(hang) * c.r * 2.1,
        y0: Math.max(c.r + 14, Math.min(s.h * 0.72, y0 + hang * c.r * 1.35)),
        y: 0,
        pha: pha + i * 0.35,
        bien: c.nhun[0],
        nhip: c.nhun[1],
        lanh: 0,
        chop: 0,
        voi: 0,
        phun: 0,
        t: 0,
      });
      s.ca[s.ca.length - 1].y = s.ca[s.ca.length - 1].y0;
    }
  }
  /** Loài đang cần mà trong hồ không còn con nào. */
  const vang = (s) => s.p.can.map(([k]) => k).find((k) => k !== 'muc' && con(s, k) > 0 && !s.ca.some((c) => c.k === k));
  /** Chọn loài kế tiếp: loài còn thiếu nhiều được thả nhiều hơn, xen vài loài khác cho hồ đỡ trống. */
  function chonLoai(s) {
    const L = Object.keys(CA).filter((k) => k !== 'muc' && CA[k].mo <= s.m),
      W = L.map((k) => {
        const n = con(s, k),
          dang = s.ca.reduce((a, c) => a + (c.k === k ? 1 : 0), 0);
        return n > 0
          ? dang >= n + 1
            ? 0.5
            : (6 / CA[k].dan[1]) * (0.5 + 1.5 * (n / s.p.can.find(([q]) => q === k)[1]))
          : 0.5 / CA[k].dan[1];
      });
    let z = s.r() * W.reduce((a, b) => a + b, 0);
    for (let i = 0; i < L.length; i++) if ((z -= W[i]) <= 0) return L[i];
    return L[0];
  }
  const tin = (s, t, o) => s.tin.push({ t, ...o });
  function batDuoc(s, c) {
    if (c.het) return;
    c.het = true;
    s.bat[c.k] = (s.bat[c.k] ?? 0) + 1;
    if (++s.napGoi >= NAP_SUONG) {
      s.napGoi = 0;
      if (s.goi < GOI_TOI_DA) {
        s.goi++;
        tin(s, 'themSuong', {});
      }
    }
    const d = Math.round(CA[c.k].diem * nhanDiem(s));
    s.diem += d;
    tin(s, 'bat', { ca: c, diem: d });
    if (c.k === 'noc') {
      tin(s, 'no', { x: c.x, y: c.y });
      for (const o of s.ca) if (!o.het && Math.hypot(o.x - c.x, o.y - c.y) < NOC_R + o.r * 0.5) dau(s, o, NOC_LUC);
    }
    if (s.bong.length < 2 && s.r() < { muc: 1, duoi: 0.45, noc: 0.3, sua: 0.14, thuyxa: 0.12 }[c.k])
      thaBong(s, c.x, c.y);
  }
  function dau(s, c, luc) {
    if (c.het) return;
    const tr = c.mau / c.day;
    c.mau -= luc;
    c.chop = 0.12;
    if (c.mau <= 0.001) {
      batDuoc(s, c);
      return;
    }
    const sau = c.mau / c.day;
    if (c.k === 'muc')
      for (const n of [0.7, 0.35])
        if (tr > n && sau <= n) {
          s.muc.push({ x: c.x, y: c.y, r: 0, R: 105 + 30 * Math.min(1, s.m / 100), t: 0, song: 4.2 });
          c.voi = 1.3;
          tin(s, 'phun', { x: c.x, y: c.y });
        }
  }
  function thaBong(s, x, y) {
    const k = TEN_PHEP[Math.floor(s.r() * Math.min(TEN_PHEP.length, s.m < 8 ? 2 : s.m < 14 ? 4 : 5))];
    s.bong.push({
      id: ++s.id,
      k,
      x: x ?? s.w * (0.14 + 0.72 * s.r()),
      y: y ?? s.h * (0.16 + 0.4 * s.r()),
      pha: s.r() * 6.28,
      t: 0,
      r: 23,
    });
    tin(s, 'bong', {});
  }
  /**
   * Con cá hay bong bóng phép gần chỗ chạm nhất, còn nằm trong tầm ngón tay. them: ngón tay che rộng thêm mấy đơn vị.
   */
  function nham(s, x, y, them = 26) {
    let ra = null,
      hay = 1;
    for (const o of s.bong) {
      const q = Math.hypot(o.x - x, o.y - y) / (o.r + them);
      if (q < hay) {
        hay = q;
        ra = o;
      }
    }
    for (const c of s.ca) {
      if (c.het || c.x < 4 || c.x > s.w - 4) continue;
      const q = Math.hypot(c.x - x, c.y - y) / (c.r + them) + (con(s, c.k) > 0 ? 0 : 0.18);
      if (q < hay) {
        hay = q;
        ra = c;
      }
    }
    return ra;
  }
  /** Chỗ phải ngắm để lưới gặp con đang khóa: tính cả đường nó bơi lẫn dòng nước đẩy lưới. */
  function donDau(s, o) {
    const v = LUOI[s.luoi].v,
      cham = (s.suong > 0 ? 0.12 : 1) * (o.lanh > 0 ? 0.42 : 1),
      X = sungX(s),
      Y = sungY(s);
    let x = o.x,
      y = o.y;
    if (!o.v) return { x, y };
    for (let i = 0; i < 4; i++) {
      const t = Math.max(0, Math.hypot(x - X, y - Y) - BAN_KINH_SUNG) / v,
        z = t * cham;
      x =
        o.x +
        o.d * o.v * z * (1 + 0.22 * Math.sin((o.pha + z * o.nhip * 0.5) * 0.7)) * (o.voi > 0 ? 2.6 : 1) -
        s.p.dong * 1.2 * t * t;
      y = o.y0 + Math.sin(o.pha + z * o.nhip) * o.bien;
    }
    return { x, y };
  }
  function banLuoi(s, cham) {
    const L = LUOI[s.luoi],
      P = s.phep,
      g = P === 'banhanh' ? [-0.17, 0, 0.17] : [0];
    s.nap = L.hoi * (P === 'bang' ? 0.78 : 1) * (cham ? TU_CHAM : 1);
    s.ban++;
    if (cham) s.tu++;
    const nhom = { trung: false, con: g.length, tu: !!cham };
    for (const a of g)
      s.dan.push({
        id: ++s.id,
        x: sungX(s) + Math.cos(s.goc + a) * BAN_KINH_SUNG,
        y: sungY(s) + Math.sin(s.goc + a) * BAN_KINH_SUNG,
        vx: Math.cos(s.goc + a) * L.v,
        vy: Math.sin(s.goc + a) * L.v,
        L: s.luoi,
        P,
        luc: L.luc * lucLien(s) * (g.length > 1 ? 0.72 : 1),
        loe: L.loe * lucLien(s) * (g.length > 1 ? 0.72 : 1),
        r: L.r,
        nay: NAY,
        xuyen: P === 'xuyen' ? 3 : 0,
        da: null,
        nhom,
        t: 0,
      });
    tin(s, 'ban', { L: s.luoi });
  }
  const tong = (s) => {
    let n = 0;
    for (const k in s.bat) n += s.bat[k];
    return n;
  };
  /** Lưới bung ra ở x, y. c: con trúng thẳng. */
  function bung(s, d, c) {
    const xo = d.P === 'xoay',
      R = d.r * (xo ? 1.55 : 1),
      truoc = tong(s);
    if (!d.nhom.trung) {
      d.nhom.trung = true;
      s.tha = false;
      s.lien++;
      s.dai = Math.max(s.dai, s.lien);
      s.trung++;
    }
    tin(s, 'trung', { x: d.x, y: d.y, r: R, P: d.P, k: c.k });
    const cu = s.ca.slice();
    for (const o of cu) {
      if (o.het || o === c) continue;
      const q = Math.hypot(o.x - d.x, o.y - d.y);
      if (xo && q < 150) {
        o.keo = { x: d.x, y: d.y, t: 0.35 };
      }
      if (q < R + o.r * 0.45) {
        if (d.P === 'bang') o.lanh = 2.6;
        dau(s, o, xo ? Math.max(d.loe, d.luc * 0.7) : d.loe);
      }
    }
    if (d.P === 'bang') c.lanh = 2.6;
    dau(s, c, d.luc);
    if (d.P === 'set') {
      let x = d.x,
        y = d.y;
      const da = new Set([c]);
      for (let i = 0; i < 3; i++) {
        let g = null,
          q = 190;
        for (const o of s.ca)
          if (!o.het && !da.has(o)) {
            const z = Math.hypot(o.x - x, o.y - y);
            if (z < q) {
              q = z;
              g = o;
            }
          }
        if (!g) break;
        tin(s, 'set', { x, y, x2: g.x, y2: g.y });
        da.add(g);
        x = g.x;
        y = g.y;
        dau(s, g, d.luc * 0.65);
      }
    }
    const n = tong(s) - truoc;
    if (n >= GOM) {
      const g = Math.min(4, n - 1);
      s.gom++;
      if (!d.nhom.tu) s.gomTay++;
      s.gio += g;
      tin(s, 'gom', { x: d.x, y: d.y, n, giay: g });
    }
  }
  /**
   * Hai điều được thêm sao: tự tay gom ba con một lưới, và còn dư 10 giây mà không để súng tự bắn quá nửa số phát. tu:
   * số phát súng tự bắn, gomTay: số lần gom bằng phát tự tay.
   */
  const saoVan = (s) => [s.gomTay > 0, s.gio >= 10 && !s.cuu && s.tu * 2 <= s.ban];
  /** Gọi sương giá: cả hồ đứng lại mấy giây. */
  function suongGia(s) {
    if (s.goi <= 0 || s.xong || s.suong > 0) return false;
    s.goi--;
    s.dungGoi = true;
    s.suong = SUONG;
    tin(s, 'suong', {});
    return true;
  }

  function buoc(s, dt, v) {
    if (s.xong) return;
    s.t += dt;
    s.gio -= dt;
    if (s.suong > 0) s.suong -= dt;
    if (s.phepT > 0 && (s.phepT -= dt) <= 0) {
      s.phep = '';
      tin(s, 'hetphep', {});
    }
    /* ngắm: súng chỉ quay trong nửa trên */
    if (v?.khoa && !v.khoa.het) v = { ...v, ...donDau(s, v.khoa) };
    if (v) {
      const g = Math.atan2(v.y - sungY(s), v.x - sungX(s)),
        q = g > Math.PI / 2 ? -Math.PI + 0.12 : g > -0.12 ? -0.12 : g < -Math.PI + 0.12 ? -Math.PI + 0.12 : g;
      s.goc = q;
    }
    s.nap -= dt;
    if (v?.ban && s.nap <= 0) banLuoi(s, v.cham);
    /* thả cá */
    if ((s.choCa -= dt) <= 0) {
      s.choCa = 0.32;
      const v = vang(s);
      if (v && s.ca.length < s.p.so + 6) tha(s, v); /* hồ đang kín loài khác vẫn phải có con mình cần */
      else if (s.ca.length < s.p.so) tha(s, chonLoai(s));
    }
    if (s.m >= 5 && (s.choDan -= dt) <= 0) {
      s.choDan = 17 + s.r() * 7;
      tha(s, 'plimpy', 7);
      tin(s, 'dan', {});
    }
    if (con(s, 'muc') > 0 && !s.ca.some((c) => c.k === 'muc') && (s.choTrum -= dt) <= 0) {
      s.choTrum = 2.5;
      tha(s, 'muc');
      tin(s, 'trum', {});
    }
    if ((s.choBong -= dt) <= 0) {
      const thieu = s.vo < s.p.phep;
      s.choBong = thieu ? 6 + s.r() * 3 : 11 + s.r() * 6;
      if (s.m >= 3 && s.bong.length < 2) thaBong(s);
    }
    /* cá bơi */
    const cham = s.suong > 0 ? 0.12 : 1;
    for (const c of s.ca) {
      if (c.lanh > 0) c.lanh -= dt;
      if (c.chop > 0) c.chop -= dt;
      if (c.voi > 0) c.voi -= dt;
      const k = cham * (c.lanh > 0 ? 0.42 : 1),
        z = dt * k;
      c.t += z;
      c.pha += z * c.nhip;
      c.x += c.d * c.v * z * (1 + 0.22 * Math.sin(c.pha * 0.7)) * (c.voi > 0 ? 2.6 : 1);
      if (c.keo) {
        c.keo.t -= dt;
        const q = Math.min(1, dt * 7);
        c.x += (c.keo.x - c.x) * q;
        c.y0 += (c.keo.y - c.y) * q;
        if (c.keo.t <= 0) c.keo = null;
      }
      const y = c.y0 + Math.sin(c.pha) * c.bien;
      c.vy = (y - c.y) / Math.max(1e-3, dt);
      c.y = y;
      if (c.d > 0 ? c.x > s.w + c.r * 3.2 : c.x < -c.r * 3.2) {
        if ((c.k === 'muc' || c.k === 'duoi') && con(s, c.k) > 0) {
          c.d = -c.d;
          c.y0 = c.r + 20 + s.r() * s.h * 0.45;
        } else c.het = true;
      } /* mực và cá đuối còn cần thì bơi quay lại, giữ nguyên sức đã mất */
    }
    for (const o of s.bong) {
      o.t += dt;
      o.pha += dt * 1.7;
      o.y -= dt * 5;
      if (o.t > 15) o.het = true;
    }
    for (const o of s.muc) {
      o.t += dt;
      o.r = o.R * Math.min(1, o.t * 3);
    }
    /* lưới bay */
    for (const d of s.dan) {
      const n = Math.max(1, Math.ceil((LUOI[d.L].v * dt) / 14));
      for (let i = 0; i < n && !d.het; i++) {
        const z = dt / n;
        d.t += z;
        d.vx += s.p.dong * 2.4 * z;
        d.x += d.vx * z;
        d.y += d.vy * z;
        if (d.x < 6 || d.x > s.w - 6) {
          if (d.nay-- > 0) {
            d.vx = -d.vx;
            d.x = Math.max(6, Math.min(s.w - 6, d.x));
            tin(s, 'nay', { x: d.x, y: d.y });
          } else d.het = true;
        }
        if (d.y < 4 || d.y > s.h + 20 || d.t > 2.4) d.het = true;
        if (d.het) break;
        for (const o of s.bong)
          if (!o.het && Math.hypot(o.x - d.x, o.y - d.y) < o.r + 9) {
            o.het = true;
            s.vo++;
            s.phep = o.k;
            s.phepT = PHEP[o.k].t;
            if (!d.nhom.trung) {
              d.nhom.trung = true;
              s.tha = false;
              s.trung++;
            }
            tin(s, 'phep', { k: o.k, x: o.x, y: o.y });
            if (!d.xuyen) d.het = true;
            break;
          }
        if (d.het) break;
        for (const c of s.ca) {
          if (c.het || (d.da && d.da.has(c.id))) continue;
          const cr = c.r * 0.92 + 5;
          if ((c.x - d.x) ** 2 + (c.y - d.y) ** 2 < cr * cr) {
            bung(s, d, c);
            if (d.xuyen > 0) {
              d.xuyen--;
              (d.da ??= new Set()).add(c.id);
            } else d.het = true;
            break;
          }
        }
      }
      if (d.het && --d.nhom.con <= 0 && !d.nhom.trung) {
        /* trượt một phát thì được tha, trượt hai phát liền mới đếm lại */
        if (s.lien >= 3 && !s.tha) {
          s.tha = true;
          tin(s, 'tha', { x: d.x, y: d.y });
        } else {
          if (s.lien >= 5) tin(s, 'dut', { x: d.x, y: d.y, n: s.lien });
          s.lien = 0;
          s.tha = false;
        }
      }
    }
    s.ca = s.ca.filter((c) => !c.het);
    s.dan = s.dan.filter((d) => !d.het);
    s.bong = s.bong.filter((o) => !o.het);
    s.muc = s.muc.filter((o) => o.t < o.song);
    if (viec(s).every((q) => q.xong)) {
      s.xong = 'thang';
      s.diem += Math.round(Math.max(0, s.gio)) * 10;
    } else if (s.gio <= 0) {
      s.gio = 0;
      s.xong = 'thua';
    }
  }
  G.BanCa = {
    CA,
    LUOI,
    PHEP,
    TEN_PHEP,
    SUONG,
    thongSo,
    moi,
    buoc,
    viec,
    con,
    saoVan,
    suongGia,
    nhanDiem,
    lucLien,
    sungX,
    sungY,
    thaBong,
    nham,
    donDau,
    NAP_SUONG,
    GOI_TOI_DA,
  };
})();
