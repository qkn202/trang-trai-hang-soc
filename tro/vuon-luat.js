// Luật Vườn Thủ, không đụng tới hình ảnh: chạy được cả trong trang lẫn trong Node để máy tự đấu.
(() => {
  const COT = 5, HANG = 8, NOP = 7.95;
  /** gia: nắng; hoi: giây hồi thẻ; mau: máu; tu: màn bắt đầu có. */
  const CAY = {
    buom: { ten: 'Bụi Bướm Vàng', gia: 50, hoi: 5, mau: 260, tu: 1, vi: 'Cho 25 nắng đều đều.' },
    xuctu: { ten: 'Xúc Tu Phun', gia: 100, hoi: 5, mau: 300, tu: 1, vi: 'Phun hạt thẳng lên theo làn.' },
    bay: { ten: 'Bẫy Dây Leo', gia: 50, hoi: 14, mau: 1500, tu: 2, vi: 'Chắn đường, chịu cắn rất lâu.' },
    vac: { ten: 'Vạc Nổ', gia: 150, hoi: 22, mau: 9999, tu: 4, vi: 'Nổ tung cả vùng. Hạ gục lùn khổng lồ.' },
    soi: { ten: 'Hoa Sói Lạnh', gia: 150, hoi: 6, mau: 300, tu: 6, vi: 'Phun sương, kẻ trúng đi chậm một nửa.' },
    gai: { ten: 'Gai Sát Đất', gia: 100, hoi: 7, mau: 700, tu: 9, vi: 'Đâm kẻ giẫm qua, lôi cả bọn đào hầm lên.' },
    lua: { ten: 'Bụi Hạt Lửa', gia: 175, hoi: 7, mau: 320, tu: 12, vi: 'Ném cầu lửa, cháy lan sang kẻ bên cạnh.' },
    sam: { ten: 'Nhân Sâm Hét', gia: 100, hoi: 7, mau: 420, tu: 16, vi: 'Hét đẩy lùi cả ba làn trước mặt.' },
    bi: { ten: 'Vỏ Bí', gia: 100, hoi: 14, mau: 1300, tu: 21, vi: 'Úp lên cây khác làm áo giáp.' },
    duoc: { ten: 'Gốc Đuốc', gia: 125, hoi: 9, mau: 500, tu: 27, vi: 'Hạt bay qua thành lửa. Xua sương mù.' },
  };
  /** diem: giá khi xếp quân; tu: màn bắt đầu gặp. */
  const LUN = {
    thuong: { ten: 'Thần lùn', mau: 170, di: 0.25, can: 42, diem: 1, tu: 1 }, noi: { ten: 'Lùn đội nồi', mau: 470, di: 0.235, can: 46, diem: 2.3, tu: 3 }, nhanh: { ten: 'Lùn chân sáo', mau: 160, di: 0.47, can: 40, diem: 1.7, tu: 5 },
    dao: { ten: 'Lùn đào hầm', mau: 260, di: 0.3, can: 44, diem: 2.4, tu: 11 }, to: { ten: 'Lùn khổng lồ', mau: 1350, di: 0.155, can: 230, diem: 5.6, tu: 15 }, vua: { ten: 'Vua lùn', mau: 3300, di: 0.17, can: 260, diem: 0, tu: 10 },
  };
  const TROI = { nang: 'Nắng đẹp', mua: 'Mưa: thẻ hồi nhanh, lửa yếu', suong: 'Sương mù: phía xa không thấy rõ', dem: 'Đêm: trời không rơi nắng', da: 'Chuột chũi đào đất: mấy ô không trồng được' };
  const rng = (a) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const choMan = (m) => Object.keys(CAY).filter((k) => CAY[k].tu <= m);

  /** Bày một màn: các đợt quân đã xếp sẵn giờ ra và làn. */
  function man(m, hat = 0, giup = 0) {
    const r = rng(m * 7919 + hat * 31 + 5), vua = m % 10 === 0, troi = m < 8 ? 'nang' : ['nang', 'mua', 'da', 'suong', 'nang', 'dem', 'da', 'mua', 'dem', 'suong'][(m * 3 + Math.floor(m / 10)) % 10], lan = m === 1 ? [1, 2, 3] : [0, 1, 2, 3, 4];
    const muc = (m - 1) / 149, tong = m === 1 ? 5 : m === 2 ? 8 : 9 + 2.7 * Math.pow(m - 2, 0.62) + (m % 10 === 9 ? 3 : 0) - (vua ? 4 : 0) - (troi === 'dem' ? 3 : 0), n = m === 1 ? 2 : m < 10 ? 3 : m < 60 ? 4 : 5, suc = (globalThis.MUC?.['vuon-thu']?.[m - 1] ?? 1) * (1 - 0.1 * giup), khoe = (1 + muc * 0.74) * suc, dot = [], co = Object.keys(LUN).filter((k) => k !== 'vua' && LUN[k].tu <= m);
    /* mỗi màn nghiêng về một loại quân để người chơi phải đổi cách bày */
    const chinh = m < 5 ? null : co[1 + (m % (co.length - 1))]; let truoc = -1;
    for (let d = 0; d < n; d++) {
      let quy = (tong * (0.6 + d * 0.42)) / (n * 0.6 + (0.42 * n * (n - 1)) / 2), t = d === 0 ? 0 : 2; const q = [], cuoi = d === n - 1;
      while (quy > 0.4) { const ds = co.filter((k) => LUN[k].diem <= quy + 0.5 && (k !== 'to' || d > 0)), k = ds.length === 0 ? 'thuong' : chinh && ds.includes(chinh) && r() < 0.42 ? chinh : ds[Math.floor(r() * r() * ds.length)] ?? 'thuong'; let c = lan[Math.floor(r() * lan.length)]; if (c === truoc) c = lan[Math.floor(r() * lan.length)]; truoc = c; q.push({ t, k, c }); quy -= LUN[k].diem; t += (cuoi ? 0.9 : 2.6) * (0.5 + r()) * (1 - muc * 0.35) * (d === 0 ? 2.1 : 1); }
      if (cuoi && vua) q.push({ t: 1, k: 'vua', c: 2 }); dot.push(q);
    }
    const da = []; if (troi === 'da') while (da.length < 4 + (m % 3)) { const o = [Math.floor(r() * COT), 1 + Math.floor(r() * 5)]; if (!da.some((q) => q[0] === o[0] && q[1] === o[1])) da.push(o); }
    return { m, troi, dot, khoe, suc, da, vua, lan, nang: (m === 1 ? 150 : troi === 'dem' ? 300 : 175) + 50 * giup, the: choMan(m) };
  }

  class Tran {
    /** the: các thẻ mang theo. su: những việc vừa xảy ra, trang vẽ đọc rồi xoá. */
    constructor(cfg, the) {
      Object.assign(this, { cfg, the, t: 0, nang: cfg.nang, o: Array.from({ length: COT }, () => Array(HANG).fill(null)), lun: [], dan: [], roi: [], hoi: Object.fromEntries(the.map((k) => [k, 0])), bu: Array(COT).fill(1), chay: [], dot: -1, cho: cfg.m === 1 ? 16 : 20, hang: [], xong: 0, su: [], diem: 0, ha: 0, id: 0, roiT: 6, r: rng(cfg.m * 13 + 3) });
      for (const [c, h] of cfg.da) this.o[c][h] = { k: 'da', da: true };
    }
    /**
     * Gói trận đang đánh thành chuỗi ngắn để mở lại chơi tiếp; null là lúc này chưa gói được (vừa vào, đã ngã ngũ, hay bù nhìn đang xông lên).
     * Hạt đang bay thì bỏ, nắng đang rơi tính là đã nhặt.
     */
    goi() {
      if (this.xong || this.t < 2 || this.chay.length) return null; const K = Object.keys(CAY), Q = Object.keys(LUN), HE = [null, 'lua', 'soi', 'buom'], s = (n, d) => Math.max(0, Math.min(36 ** d - 1, Math.round(n))).toString(36).padStart(d, '0'), nang = this.nang + this.roi.reduce((n, q) => n + (q.nhat ? 0 : q.v), 0);
      return [
        [this.t * 10, nang, this.dot + 1, this.cho * 10, this.diem, this.ha, this.id, this.roiT * 10, this.mat ?? 0].map((n) => Math.max(0, Math.round(n))).join('.'), this.bu.map(Number).join(''), this.the.map((k) => s(K.indexOf(k), 1) + s(this.hoi[k] * 10, 2)).join(''), this.hang.map((q) => s(Q.indexOf(q.k), 1) + q.c + s(q.t * 10, 2)).join('') || '-',
        this.o.flat().map((p) => (p && !p.da ? s(p.c * HANG + p.h, 2) + s(K.indexOf(p.k), 1) + p.sao + HE.indexOf(p.he) + s(p.mau, 3) + s(p.vo, 3) + s(p.t * 10, 2) + s(p.gia / 5, 2) : '')).join('') || '-',
        this.lun.filter((e) => !e.ha).map((e) => s(Q.indexOf(e.k), 1) + e.c + s((e.y + 2) * 100, 2) + s(e.mau, 3) + s(e.day, 3) + s((e.ngam ? 1 : 0) + (e.nhay ? 2 : 0) + (e.xong ? 4 : 0), 1) + s(e.cham * 10, 1) + s(e.t, 2)).join('') || '-',
      ].join('.');
    }
    /** Dựng lại trận từ chuỗi goi(). Trả về null khi chuỗi không khớp. */
    static mo(cfg, d) {
      const q = d.split('.'), K = Object.keys(CAY), Q = Object.keys(LUN), HE = [null, 'lua', 'soi', 'buom'], n = (x) => parseInt(x, 36) || 0, cat = (x, d) => (x === '-' ? [] : x.match(new RegExp(`.{${d}}`, 'g')) ?? []); if (q.length !== 14 || !q.slice(0, 9).every((x) => /^\d+$/.test(x))) return null;
      const so = q.slice(0, 9).map(Number), the = cat(q[10], 3), T = new Tran(cfg, the.map((x) => K[n(x[0])])); if (so[2] > cfg.dot.length || !the.length || T.the.some((k) => !k)) return null;
      Object.assign(T, { t: so[0] / 10, nang: so[1], dot: so[2] - 1, cho: so[3] / 10, diem: so[4], ha: so[5], id: so[6], roiT: so[7] / 10, mat: so[8], bu: Array.from({ length: COT }, (_, i) => (q[9][i] === '1' ? 1 : 0)), r: rng(cfg.m * 13 + 3 + so[0]) }); the.forEach((x, i) => { T.hoi[T.the[i]] = n(x.slice(1)) / 10; });
      T.hang = cat(q[11], 4).map((x) => ({ k: Q[n(x[0])], c: +x[1], t: n(x.slice(2)) / 10 })).filter((e) => e.k);
      for (const x of cat(q[12], 15)) { const i = n(x.slice(0, 2)), c = Math.floor(i / HANG), h = i % HANG, k = K[n(x[2])], sao = Math.max(1, Math.min(3, +x[3] || 1)); if (!k || c >= COT || T.o[c][h]) continue; T.o[c][h] = { k, c, h, sao, he: HE[+x[4]] ?? null, mau: n(x.slice(5, 8)), day: sao === 1 ? CAY[k].mau : CAY[k].mau * (k === 'bay' ? [0, 1, 2, 3.3][sao] : 1 + (sao - 1) * 0.5), vo: n(x.slice(8, 11)), t: n(x.slice(11, 13)) / 10, sinh: -9, gia: n(x.slice(13, 15)) * 5 }; }
      for (const x of cat(q[13], 14)) { const k = Q[n(x[0])]; if (!k) continue; const c = n(x.slice(10, 11)), e = { id: (T.id += 1), k, c: +x[1], x: +x[1], y: n(x.slice(2, 4)) / 100 - 2, mau: n(x.slice(4, 7)), day: n(x.slice(7, 10)), cham: n(x[11]) / 10, choang: 0, ngam: (c & 1) > 0, nhay: (c & 2) > 0, an: 0, t: n(x.slice(12, 14)), goi: 6, ha: false }; if (c & 4) e.xong = true; T.lun.push(e); }
      return T;
    }
    cay(c, h) { const p = this.o[c]?.[h]; return p && !p.da ? p : null; }
    /** 'moi' trồng mới, 'sao' lên bậc, 'nhuom' nhuộm phép, 'vo' úp vỏ bí, null là không được. */
    kieu(k, c, h) {
      if (c < 0 || c >= COT || h < 0 || h >= HANG || !this.cfg.lan.includes(c)) return null; const p = this.o[c][h]; if (!p) return k === 'bi' ? null : 'moi'; if (p.da || p.k === 'vac') return null; if (k === 'bi') return p.k !== 'gai' && (p.vo ?? 0) < CAY.bi.mau * 0.7 ? 'vo' : null;
      if (p.k === k) return p.sao < 3 ? 'sao' : null; return ['xuctu', 'bay'].includes(p.k) && ['lua', 'soi', 'buom'].includes(k) && p.he !== k ? 'nhuom' : null;
    }
    duoc(k) { return this.the.includes(k) && this.hoi[k] <= 0 && this.nang >= CAY[k].gia; }
    trong(k, c, h) {
      const v = this.duoc(k) && this.kieu(k, c, h); if (!v) return null; this.nang -= CAY[k].gia; this.hoi[k] = CAY[k].hoi * (this.cfg.troi === 'mua' ? 0.7 : 1); const p = this.o[c][h];
      if (v === 'moi') this.o[c][h] = { k, c, h, sao: 1, he: null, mau: CAY[k].mau, day: CAY[k].mau, vo: 0, t: k === 'buom' ? 5 : k === 'vac' ? 0.9 : 0.4, sinh: this.t, gia: CAY[k].gia };
      else if (v === 'sao') { p.sao += 1; p.day = CAY[k].mau * (k === 'bay' ? [0, 1, 2, 3.3][p.sao] : 1 + (p.sao - 1) * 0.5); p.mau = p.day; p.gia += CAY[k].gia; } else if (v === 'nhuom') { p.he = k; p.mau = p.day; p.gia += CAY[k].gia; } else { p.vo = CAY.bi.mau; p.gia += CAY.bi.gia; }
      this.su.push({ k: 'trong', v, cay: k, c, h }); return v;
    }
    xuc(c, h) { const p = this.cay(c, h); if (!p) return false; this.nang += Math.round((p.gia * 0.5) / 5) * 5; this.o[c][h] = null; this.su.push({ k: 'xuc', c, h }); return true; }
    nhat(q) { if (q.nhat) return; q.nhat = true; this.nang += q.v; this.su.push({ k: 'nhat', q }); }
    them(k, c, y = -0.55) { const L = LUN[k], mau = L.mau * (k === 'vua' ? (0.72 + this.cfg.m / 95) * this.cfg.suc : this.cfg.khoe), e = { id: (this.id += 1), k, c, x: c, y, mau, day: mau, cham: 0, choang: 0, ngam: k === 'dao', nhay: k === 'nhanh', an: 0, t: 0, goi: 6, ha: false }; this.lun.push(e); return e; }
    danh(e, n, he, tu) {
      if (e.ha) return; e.mau -= n; e.dau = 0.12; if (he === 'soi') e.cham = Math.max(e.cham, 2.4); if (e.mau <= 0) { e.ha = true; this.ha += 1; this.diem += Math.round((LUN[e.k].diem || 20) * 20); this.su.push({ k: 'ha', e, tu }); }
    }
    no(c, y, R, n, he, tru) { for (const e of this.lun) if (!e.ha && e !== tru && Math.hypot(e.x - c, (e.y - y) * 0.95) <= R) { e.ngam = false; this.danh(e, tru === 'vac' && e.k === 'to' ? n * TO_SO_VAC : n, he, 'no'); } }
    roiNang(c, y, v, tu) { const q = { id: (this.id += 1), x: c + (this.r() - 0.5) * 0.4, y, v, t: 0, tu, nhat: false }; this.roi.push(q); this.su.push({ k: 'nang', q }); }

    buoc(dt) {
      if (this.xong) return; this.t += dt; for (const k in this.hoi) this.hoi[k] = Math.max(0, this.hoi[k] - dt); const mua = this.cfg.troi === 'mua';
      if (this.cfg.troi !== 'dem' && (this.roiT -= dt) < 0) { this.roiT = 7.5; this.roiNang(this.cfg.lan[Math.floor(this.r() * this.cfg.lan.length)], 1 + this.r() * 5, 25, 'troi'); }
      for (const q of this.roi) { q.t += dt; if (q.t > 3.2) this.nhat(q); } this.roi = this.roi.filter((q) => !q.nhat);
      /* đợt quân */
      if (this.dot < this.cfg.dot.length - 1) { this.cho -= dt; const het = this.dot >= 0 && !this.hang.length && this.lun.length === 0; if (this.cho <= 0 || (het && this.cho > 3.5 && (this.cho = 3.5) && false)) { this.dot += 1; this.hang = this.cfg.dot[this.dot].map((q) => ({ ...q })); this.cho = 26 + this.cfg.dot[this.dot].at(-1).t; this.su.push({ k: 'dot', n: this.dot, cuoi: this.dot === this.cfg.dot.length - 1 }); } else if (het && this.cho > 4) this.cho = 4; }
      for (const q of this.hang) if ((q.t -= dt) <= 0) this.them(q.k, q.c); this.hang = this.hang.filter((q) => q.t > 0);
      this.cayLam(dt, mua); this.danBay(dt, mua); this.lunDi(dt);
      for (const b of this.chay) { b.y -= dt * 5.2; for (const e of this.lun) if (!e.ha && Math.abs(e.x - b.c) < 0.6 && Math.abs(e.y - b.y) < 0.55 && !b.da.has(e.id)) { b.da.add(e.id); e.ngam = false; this.danh(e, e.k === 'vua' ? 700 : 9999, null, 'bu'); } } this.chay = this.chay.filter((b) => b.y > -1.4);
      this.lun = this.lun.filter((e) => !e.ha); if (!this.xong && this.dot === this.cfg.dot.length - 1 && !this.hang.length && !this.lun.length) { this.xong = 1; this.diem += this.bu.filter(Boolean).length * 100 + Math.floor(this.nang / 5); this.su.push({ k: 'thang' }); }
    }
    cayLam(dt, mua) {
      for (let c = 0; c < COT; c++) for (let h = 0; h < HANG; h++) {
        const p = this.cay(c, h); if (!p) continue; const y = h + 0.5, s = p.sao; p.t -= dt; const truoc = (R = 99) => this.lun.some((e) => !e.ha && !e.ngam && Math.abs(e.x - c) < 0.5 && e.y < y + 0.15 && e.y > y - R && e.y > -0.35);
        if (p.k === 'buom') { if (p.t <= 0) { p.t = 11.5; p.phun = 0.4; this.roiNang(c, y - 0.1, [0, 25, 50, 80][s], 'cay'); } }
        else if (p.k === 'xuctu' || p.k === 'soi' || p.k === 'lua') { if (p.t <= 0 && truoc()) { const he = p.k === 'xuctu' ? p.he : p.k, n = p.k === 'xuctu' ? s : 1; p.t = p.k === 'lua' ? 1.9 : 1.25; p.phun = 0.25; for (let i = 0; i < n; i++) this.dan.push({ c, x: c + (n > 1 ? (i - (n - 1) / 2) * 0.16 : 0), y: y - 0.35 - i * 0.12, n: p.k === 'xuctu' ? (he === 'lua' ? 30 : 23) : p.k === 'soi' ? [0, 21, 38, 62][s] : [0, 36, 66, 108][s] * (mua ? 0.65 : 1), he, sao: s, id: (this.id += 1) }); this.su.push({ k: 'phun', p, he }); } }
        else if (p.k === 'gai') { let co = false; for (const e of this.lun) if (!e.ha && Math.abs(e.x - c) < 0.5 && Math.abs(e.y - y) < 0.55) { co = true; if (e.ngam) { e.ngam = false; this.su.push({ k: 'troi', e }); } this.danh(e, [0, 34, 62, 100][s] * dt, null, 'gai'); if (e.k === 'to' || e.k === 'vua') p.mau -= 130 * dt; } p.dam = co ? 0.2 : 0; if (p.mau <= 0) this.chet(p); }
        else if (p.k === 'sam') { if (p.t <= 0 && this.lun.some((e) => !e.ha && !e.ngam && Math.abs(e.x - c) < 1.5 && e.y < y + 0.2 && e.y > y - 2.3)) { p.t = 2.7; p.phun = 0.5; for (const e of this.lun) if (!e.ha && !e.ngam && Math.abs(e.x - c) < 1.5 && e.y < y + 0.2 && e.y > y - 2.3) { this.danh(e, [0, 40, 72, 115][s], null, 'het'); e.y -= (e.k === 'to' ? 0.12 : e.k === 'vua' ? 0.03 : 0.38) * (1 + s * 0.12); e.choang = Math.max(e.choang, 0.25); } this.su.push({ k: 'het', p }); } }
        else if (p.k === 'vac') { if (p.t <= 0) { this.o[c][h] = null; this.no(c, y, 1.62, 1250, null, 'vac'); this.su.push({ k: 'no', c, y, R: 1.62 }); } }
        if (p.phun > 0) p.phun -= dt; if (p.dau > 0) p.dau -= dt;
      }
    }
    danBay(dt, mua) {
      for (const d of this.dan) {
        const y0 = d.y; d.y -= dt * 6.4; if (!d.duoc && d.he !== 'soi') { const h = Math.floor(d.y), q = this.cay(d.c, h); if (q?.k === 'duoc') { d.duoc = true; if (d.he !== 'lua' || d.n < 36) { d.n *= [0, 1.6, 2, 2.5][q.sao] * (mua ? 0.8 : 1); d.he = 'lua'; } } }
        let e = null; for (const q of this.lun) if (!q.ha && !q.ngam && Math.abs(q.x - d.c) < 0.5 && q.y <= y0 + 0.2 && q.y >= d.y - 0.22 && (!e || q.y > e.y)) e = q;
        if (e) { d.ha = true; this.danh(e, d.n, d.he, 'dan'); if (d.he === 'lua') this.no(e.x, e.y, 1.05, d.n * 0.45, null, e); if (d.he === 'buom') { d.k = this.dem = (this.dem ?? 0) + 1; if (this.dem % 7 === 0) this.roiNang(e.x, e.y, 15, 'cay'); } this.su.push({ k: 'trung', e, d }); }
      } this.dan = this.dan.filter((d) => !d.ha && d.y > -0.7);
    }
    chet(p) { this.o[p.c][p.h] = null; this.mat = (this.mat ?? 0) + 1; this.su.push({ k: 'chet', p }); }
    lunDi(dt) {
      for (const e of this.lun) {
        if (e.ha) continue; const L = LUN[e.k]; e.t += dt; if (e.dau > 0) e.dau -= dt; e.an = Math.max(0, e.an - dt); e.x += (e.c - e.x) * Math.min(1, dt * 5); if (e.choang > 0) { e.choang -= dt; continue; } const cham = e.cham > 0 ? 0.5 : 1; e.cham = Math.max(0, e.cham - dt);
        if (e.ngam) { e.y += L.di * dt * cham * 1.25; if (e.y > 3.5) { e.ngam = false; this.su.push({ k: 'troi', e }); } continue; }
        if (e.k === 'vua' && !this.vuaLam(e, dt)) continue;
        const h = Math.floor(e.y + 0.42), p = h >= 0 && h < HANG ? this.cay(e.c, h) : null, chan = p && p.k !== 'gai' && p.k !== 'vac' && e.y + 0.42 < h + 0.62;
        if (chan) {
          if (e.nhay && p.k !== 'bay') { e.nhay = false; e.bay = 0.55; e.y = h + 0.75; this.su.push({ k: 'nhay', e }); continue; } if (e.nhay) { e.nhay = false; this.su.push({ k: 'vuong', e }); }
          const n = L.can * dt * cham; e.an = 0.15; p.dau = 0.1; if (p.vo > 0) { p.vo -= n; if (p.vo <= 0) this.su.push({ k: 'vovo', p }); } else p.mau -= n; if (p.k === 'bay') { if (p.he === 'lua') this.danh(e, 26 * p.sao * dt, null, 'gai'); if (p.he === 'soi') e.cham = 0.5; if (p.he === 'buom') { p.gop = (p.gop ?? 0) + n; if (p.gop > 260) { p.gop = 0; this.roiNang(p.c, h + 0.4, 25, 'cay'); } } } if (p.mau <= 0) this.chet(p); continue;
        }
        if (e.bay > 0) e.bay -= dt; e.y += L.di * dt * cham * (e.k === 'nhanh' && !e.nhay ? 0.62 : 1) * (e.k === 'vua' ? (e.xong || e.mau < e.day * 0.4 ? 0.8 : e.y > 2.2 ? 0 : 1) : 1);
        if (e.y > NOP) { if (this.bu[e.c]) { this.bu[e.c] = 0; this.chay.push({ c: e.c, y: 8.1, da: new Set() }); this.su.push({ k: 'bu', c: e.c }); } else if (!this.chay.some((b) => b.c === e.c) && e.y > HANG + 0.35) { this.xong = -1; this.su.push({ k: 'thua', e }); return; } }
      }
    }
    /** Vua lùn: gọi quân, ném củ cải vào cây, đổi làn; gần gục hoặc đứng lâu quá LI giây thì xông thẳng, để ván nào cũng ngã ngũ. */
    vuaLam(e, dt) {
      if (!e.xong && e.t > LI) { e.xong = true; this.su.push({ k: 'gian', e }); }
      e.goi -= dt; if (e.goi <= 0) { e.goi = e.mau < e.day * 0.5 ? 7 : 9.5; e.luot = (e.luot ?? 0) + 1; if (e.luot % 3 === 0) { const c = e.c + (e.c === 0 ? 1 : e.c === 4 ? -1 : this.r() < 0.5 ? 1 : -1); if (!this.cay(c, Math.floor(e.y + 0.42))) e.c = c; } for (const d of [-1, 1]) { const c = e.c + d; if (c >= 0 && c < COT && this.lun.length < 26) this.them(e.luot % 4 === 3 ? 'noi' : 'thuong', c, Math.max(-0.5, e.y - 0.3)); } e.an = 0.6; this.su.push({ k: 'goi', e }); }
      e.nem = (e.nem ?? 4) - dt; if (e.nem <= 0) { e.nem = 3.4; const ds = this.o.flat().filter((p) => p && !p.da && p.k !== 'vac' && p.k !== 'gai'); if (ds.length) { const p = ds[Math.floor(this.r() * ds.length)]; if (p.vo > 0) p.vo -= 130; else p.mau -= 130; p.dau = 0.2; this.su.push({ k: 'nem', e, p }); if (p.mau <= 0) this.chet(p); } } return true;
    }
  }
  const TO_SO_VAC = 1.9; // lùn khổng lồ sợ Vạc Nổ: để dành đúng lúc thì một vạc hạ một tên
  const LI = 80; // vua lùn chờ lâu nhất chừng này giây
  globalThis.VuonLuat = { COT, HANG, CAY, LUN, TROI, man, choMan, Tran, rng };
})();
