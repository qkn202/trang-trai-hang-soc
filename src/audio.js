// Tiếng động tổng hợp ngay trên máy; nhạc và tiếng thiên nhiên ở nhac.js.
import { Nhac } from './nhac.js';

const KHOA = 'hang-soc-am',
  KHOA2 = 'hang-soc-am-luong';
export class Sound {
  constructor() {
    this.step = 0;
    this.next = 0;
    this.nhac = new Nhac();
    let m = 2;
    try {
      m = +(localStorage.getItem(KHOA) ?? 2);
    } catch {
      /* trang riêng tư chặn bộ nhớ */
    }
    this.muc = m;
    this.vol = { nhac: 1, tieng: 1 };
    try {
      const o = JSON.parse(localStorage.getItem(KHOA2) ?? '{}');
      for (const k of ['nhac', 'tieng']) if (o[k] >= 0 && o[k] <= 1) this.vol[k] = o[k];
    } catch {
      /* bỏ qua */
    }
  }
  /** Âm lượng đang nghe thấy, 0 tới 1. */
  to(k) {
    return this.muc < (k === 'nhac' ? 2 : 1) ? 0 : this.vol[k];
  }
  /** Kéo thanh âm lượng: về 0 là tắt, kéo lên lại là bật. */
  datTo(k, v) {
    const nhac = k === 'nhac' ? v : this.to('nhac'),
      tieng = k === 'tieng' ? v : this.to('tieng');
    this.muc = nhac > 0 ? 2 : tieng > 0 ? 1 : 0;
    if (nhac > 0) this.vol.nhac = nhac;
    if (tieng > 0 || nhac > 0) this.vol.tieng = tieng;
    try {
      localStorage.setItem(KHOA, this.muc);
      localStorage.setItem(KHOA2, JSON.stringify(this.vol));
    } catch {
      /* bỏ qua */
    }
    if (this.c) {
      const t = this.c.currentTime;
      this.out.gain.setTargetAtTime(this.on ? 0.75 : 0, t, 0.05);
      this.sfx.gain.setTargetAtTime(this.vol.tieng, t, 0.05);
      this.nhac.to = this.vol.nhac;
      this.nhac.tat(this.muc < 2);
    }
  }
  /** Mức âm thanh: 2 đủ cả, 1 chỉ tiếng động, 0 tắt hẳn. */
  get on() {
    return this.muc > 0;
  }
  start() {
    if (this.c) {
      if (this.c.state === 'suspended') this.c.resume();
      return;
    }
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A) return;
    const c = (this.c = new A());
    this.out = c.createGain();
    this.out.gain.value = this.on ? 0.75 : 0;
    const lim = c.createDynamicsCompressor();
    this.out.connect(lim).connect(c.destination);
    this.sfx = c.createGain();
    this.sfx.gain.value = this.vol.tieng;
    this.sfx.connect(this.out);
    const n = c.createBuffer(1, c.sampleRate * 1.5, c.sampleRate),
      d = n.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.noise = n;
    const e = c.createDelay(0.6),
      f = c.createGain(),
      w = c.createGain();
    e.delayTime.value = 0.31;
    f.gain.value = 0.32;
    w.gain.value = 0.34;
    this.echo = c.createGain();
    this.echo.connect(e);
    e.connect(f).connect(e);
    e.connect(w).connect(this.sfx);
    this.next = c.currentTime + 0.3;
    this.nhac.co = this.muc > 1 ? 1 : 0;
    this.nhac.to = this.vol.nhac;
    this.nhac.noi(c, this.out, this.sfx);
    import('../assets/nhac/tieng.js')
      .then(async (m) => {
        const s = atob(m.default.mp3),
          b = new Uint8Array(s.length);
        for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
        this.moc = {
          cho: m.default.cho,
          buf: await new Promise((ok, no) => {
            c.decodeAudioData(b.buffer, ok, no)?.catch?.(no);
          }),
        };
      })
      .catch(() => {});
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) c.suspend();
      else c.resume();
    });
  }
  doiMuc() {
    this.muc = (this.muc + 2) % 3;
    try {
      localStorage.setItem(KHOA, this.muc);
    } catch {
      /* không lưu được thì thôi */
    }
    if (this.c) {
      this.out.gain.setTargetAtTime(this.on ? 0.75 : 0, this.c.currentTime, 0.05);
      this.nhac.tat(this.muc < 2);
    }
    return this.muc;
  }
  /**
   * Phát một tiếng mộc (nhac/tieng.py). Trả false khi chưa tải xong, để dùng tiếng gõ bằng máy thay. n: số bản khác
   * nhau.
   */
  moctieng(ten, vol = 0.5, { n = 0, lech = 0.06, tre = 0 } = {}) {
    if (!this.moc) return false;
    if (this.im) return true;
    const c = this.c,
      k = this.moc.cho[n ? ten + Math.floor(Math.random() * n) : ten],
      s = c.createBufferSource(),
      g = c.createGain();
    s.buffer = this.moc.buf;
    s.playbackRate.value = 1 + (Math.random() - 0.5) * 2 * lech;
    g.gain.value = vol;
    s.connect(g).connect(this.sfx);
    s.start(c.currentTime + tre, k[0], k[1] + 0.03);
    return true;
  }
  hiss(t, dur, f0, f1, vol, q = 1.2, type = 'bandpass') {
    if (!this.c || this.im) return;
    const c = this.c,
      s = c.createBufferSource(),
      f = c.createBiquadFilter(),
      g = c.createGain();
    s.buffer = this.noise;
    f.type = type;
    f.Q.value = q;
    f.frequency.setValueAtTime(f0, t);
    f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.18);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g).connect(this.sfx);
    s.start(t, Math.random());
    s.stop(t + dur + 0.02);
  }
  tone(t, f, dur, vol, { type = 'triangle', to = f, wet = 0 } = {}) {
    if (!this.c || this.im) return;
    const c = this.c,
      o = c.createOscillator(),
      g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.sfx);
    if (wet) {
      const w = c.createGain();
      w.gain.value = wet;
      g.connect(w).connect(this.echo);
    }
    o.start(t);
    o.stop(t + dur + 0.03);
  }
  get t() {
    return this.c?.currentTime ?? 0;
  }
  /** Tiếng liềm: soạt một cái, kèm nốt cao dần khi quét liền tay. */
  cut(n, crop) {
    const S = [0, 2, 4, 7, 9],
      k = Math.min(n, 24),
      f = 330 * 2 ** ((S[k % 5] + 12 * Math.floor(k / 5)) / 12 / 1.35);
    if (!this.moctieng('gat', 0.42, { n: 3, lech: 0.12 }))
      this.hiss(this.t, 0.13, 2600 + Math.random() * 900, 6200, 0.2, 0.9);
    this.tone(this.t + 0.01, f, 0.2, 0.085, { wet: 0.5 });
    if (crop === 'ken') return void this.hoaKen(n);
    if (crop === 'nhay') this.nay();
    if (crop === 'man') this.tone(this.t, 420, 0.32, 0.12, { type: 'sine', to: 980, wet: 0.5 });
    if (crop === 'sam') this.oe(n);
    if (crop === 'dautay') this.tone(this.t, 720, 0.06, 0.08, { type: 'sine', to: 1100 });
    if (crop === 'bi') this.tone(this.t, 190, 0.16, 0.3, { type: 'sine', to: 70 });
    if (crop === 'dau') this.tone(this.t, 900, 0.05, 0.09, { type: 'square', to: 380 });
  }
  /** Một tiếng kèn đồng nhỏ, hơi mũi: hoa kèn thổi. */
  ken(t, f, dur = 0.22, vol = 0.07) {
    if (!this.c || this.im) return;
    const c = this.c,
      l = c.createBiquadFilter(),
      g = c.createGain();
    l.type = 'lowpass';
    l.Q.value = 3;
    l.frequency.setValueAtTime(f * 1.6, t);
    l.frequency.linearRampToValueAtTime(f * 5, t + 0.045);
    l.frequency.linearRampToValueAtTime(f * 3, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.03);
    g.gain.setValueAtTime(vol * 0.85, t + dur * 0.7);
    g.gain.linearRampToValueAtTime(0.0001, t + dur);
    l.connect(g).connect(this.sfx);
    const w = c.createGain();
    w.gain.value = 0.35;
    g.connect(w).connect(this.echo);
    for (const [k, d] of [
      [1, 0],
      [1, 6],
      [2, -4],
    ]) {
      const o = c.createOscillator();
      o.type = 'sawtooth';
      o.detune.value = d;
      o.frequency.setValueAtTime(f * k * 0.94, t);
      o.frequency.exponentialRampToValueAtTime(f * k, t + 0.05);
      o.connect(l);
      o.start(t);
      o.stop(t + dur + 0.03);
    }
  }
  /** Gặt hoa kèn: mỗi bông một nốt, quét liền tay thì thành bài. n: bông thứ mấy trong lượt quét. */
  hoaKen(n) {
    const B = [0, 0, 2, 0, 5, 4, 0, 0, 2, 0, 7, 5, 0, 0, 12, 9, 5, 4, 2, 10, 10, 9, 5, 7, 5];
    this.ken(this.t, 392 * 2 ** (B[n % B.length] / 12), 0.2);
  }
  /** Cả dàn hoa kèn thổi mừng sinh nhật. */
  khuc() {
    [
      [0, 0],
      [0.32, 0],
      [0.5, 2],
      [1, 0],
      [1.5, 5],
      [2, 4],
      [3, 0],
      [3.32, 0],
      [3.5, 2],
      [4, 0],
      [4.5, 7],
      [5, 5],
    ].forEach(([t, k], i) => {
      const d = i === 5 || i === 11 ? 0.8 : 0.4;
      this.ken(this.t + t * 0.62, 392 * 2 ** (k / 12), d * 0.62 + 0.06, 0.08);
      this.ken(this.t + t * 0.62 + 0.012, 196 * 2 ** (k / 12), d * 0.62 + 0.06, 0.04);
    });
  }
  /** Củ nhảy văng ra: bóng nảy ba lần. */
  nay() {
    [0, 0.13, 0.23].forEach((d, i) =>
      this.tone(this.t + d, 210 + i * 70, 0.1, 0.17 - i * 0.045, { type: 'sine', to: 430 + i * 90 }),
    );
  }
  /** Củi nổ lách tách: vài tiếng khô, nhỏ, cách nhau không đều. */
  cui(v = 0.5) {
    if (!this.c || this.im) return;
    let t = this.t;
    for (let i = 0, n = 1 + Math.floor(Math.random() * 3); i < n; i++) {
      this.hiss(
        t,
        0.028 + Math.random() * 0.03,
        4200 - Math.random() * 1800,
        900,
        0.09 * v * (0.5 + Math.random()),
        1.4,
      );
      t += 0.04 + Math.random() * 0.16;
    }
  }
  /** Cừu kêu: giọng rung, hơi mũi. */
  be() {
    if (!this.c || this.im) return;
    const t = this.t,
      f = 330 + Math.random() * 90;
    for (let i = 0; i < 7; i++)
      this.ken(t + i * 0.055, f * (1 - i * 0.012) * (i % 2 ? 0.96 : 1), 0.075, 0.045 * (1 - i * 0.08));
  }
  /** Nhân sâm bị nhổ: oe một tiếng ngắn rồi ngủ tiếp. */
  oe(n) {
    if (!this.c || this.im || n % 2) return;
    const t = this.t;
    this.tone(t, 640 + (n % 5) * 40, 0.2, 0.06, { type: 'sawtooth', to: 880, wet: 0.3 });
    this.tone(t + 0.19, 860, 0.26, 0.05, { type: 'sawtooth', to: 520, wet: 0.3 });
  }
  soi() {
    if (this.moctieng('nau', 0.5)) return;
    for (let i = 0; i < 5; i++)
      this.tone(this.t + i * 0.09 + Math.random() * 0.05, 260 + Math.random() * 240, 0.1, 0.07, {
        type: 'sine',
        to: 700,
      });
  }
  ga() {
    if (this.moctieng('ga', 0.42, { n: 2, lech: 0.1 })) return;
    for (const [d, f] of [
      [0, 520],
      [0.12, 560],
      [0.24, 720],
    ])
      this.tone(this.t + d, f, 0.09, 0.07, { type: 'sawtooth', to: f * 0.7 });
  }
  win() {
    [0, 4, 7, 12].forEach((s, i) => this.tone(this.t + i * 0.065, 523 * 2 ** (s / 12), 0.42, 0.13, { wet: 0.7 }));
  }
  big() {
    [0, 4, 7, 12, 16, 19, 24].forEach((s, i) =>
      this.tone(this.t + i * 0.1, 392 * 2 ** (s / 12), 0.8, 0.13, { wet: 0.8 }),
    );
  }
  /** Màn trập máy ảnh cũ: hai tiếng tách sát nhau. */
  chup() {
    this.tone(this.t, 1900, 0.03, 0.16, { type: 'square', to: 700 });
    this.tone(this.t + 0.075, 1300, 0.04, 0.14, { type: 'square', to: 420 });
  }
  pop() {
    this.tone(this.t, 300, 0.1, 0.16, { type: 'sine', to: 620 });
  }
  seed() {
    if (this.moctieng('xoi', 0.5, { n: 2, lech: 0.1 })) return;
    for (let i = 0; i < 5; i++) this.hiss(this.t + i * 0.035, 0.05, 1500, 900, 0.1, 2);
    this.tone(this.t, 240, 0.12, 0.13, { type: 'sine', to: 150 });
  }
  splash() {
    if (this.moctieng('nuoc', 0.42, { n: 2, lech: 0.1 })) return;
    this.hiss(this.t, 0.42, 3800, 900, 0.12, 0.7);
    for (let i = 0; i < 4; i++)
      this.tone(this.t + 0.05 + i * 0.07, 700 + Math.random() * 700, 0.07, 0.04, { type: 'sine', to: 1700 });
  }
  coin() {
    if (this.moctieng('xu', 0.3)) {
      this.tone(this.t + 0.06, 1760, 0.3, 0.05, { type: 'sine', wet: 0.4 });
      return;
    }
    this.tone(this.t, 1180, 0.09, 0.1, { type: 'sine' });
    this.tone(this.t + 0.07, 1760, 0.3, 0.1, { type: 'sine', wet: 0.4 });
  }
  no() {
    this.tone(this.t, 220, 0.12, 0.1, { to: 170 });
  }
  tick() {
    this.tone(this.t, 1500, 0.035, 0.05, { type: 'square', to: 900 });
  }
  /** Chuông đồng hồ: n tiếng. */
  chime(n) {
    for (let i = 0; i < n; i++)
      for (const [f, v] of [
        [392, 0.12],
        [784, 0.05],
        [1175, 0.03],
      ])
        this.tone(this.t + i * 0.55, f, 1.6, v, { type: 'sine', wet: 0.8 });
  }
  phep() {
    [0, 7, 12, 16, 19, 24, 28].forEach((k, i) =>
      this.tone(this.t + i * 0.055, 660 * 2 ** (k / 12), 0.5, 0.05, { type: 'sine', wet: 0.9 }),
    );
    this.hiss(this.t, 0.7, 3000, 9000, 0.06, 0.6);
  }
  /** Lửa Floo bùng lên: hơi lửa dâng, vài tiếng leng keng rồi tắt. */
  /** Mèo kêu một tiếng rồi gừ gừ. */
  meo() {
    this.tone(this.t, 640, 0.16, 0.05, { type: 'triangle', to: 880 });
    this.tone(this.t + 0.15, 880, 0.26, 0.055, { type: 'triangle', to: 520 });
    for (let i = 0; i < 26; i++)
      this.hiss(this.t + 0.5 + i * 0.045, 0.034, 190, 120, i % 13 > 10 ? 0.05 : 0.13, 0.9, 'lowpass');
  }
  floo() {
    this.hiss(this.t, 0.75, 300, 2600, 0.3, 0.5, 'lowpass');
    this.hiss(this.t + 0.55, 0.9, 2200, 240, 0.2, 0.5, 'lowpass');
    this.tone(this.t, 90, 0.7, 0.16, { type: 'sine', to: 210 });
    [0, 5, 9, 14].forEach((k, i) =>
      this.tone(this.t + 0.35 + i * 0.07, 520 * 2 ** (k / 12), 0.5, 0.035, { type: 'sine', wet: 0.9 }),
    );
  }
  /** Xe bay nổ lụp bụp rồi tắt máy. */
  xe() {
    for (let i = 0; i < 16; i++) {
      const t = this.t + i * 0.2 + (i % 3) * 0.03;
      this.tone(t, 95 - i * 2.4, 0.11, 0.2, { type: 'sawtooth', to: 48 });
      if (i % 4 === 3) this.hiss(t, 0.14, 900, 240, 0.22, 0.8);
    }
  }
  sam() {
    this.hiss(this.t, 1.9, 220, 60, 0.3, 0.5, 'lowpass');
  }
  gio() {
    this.hiss(this.t, 2.6, 300, 900, 0.2, 0.9);
    this.hiss(this.t + 0.7, 1.4, 700, 180, 0.16, 0.6);
  }
  no2() {
    this.hiss(this.t + 0.05, 0.5, 1400, 200, 0.16, 0.5);
    for (let i = 0; i < 6; i++)
      this.tone(this.t + 0.12 + i * 0.04, 1200 + Math.random() * 2400, 0.12, 0.025, { type: 'sine' });
  }
  /** Lửa bùng trong lò, cành táo rung, cú vỗ cánh, giấy da, gõ gỗ. */
  lua() {
    this.moctieng('lua', 0.5);
  }
  la() {
    if (!this.moctieng('la', 0.5)) this.hiss(this.t, 0.3, 2400, 900, 0.12);
  }
  canh() {
    this.moctieng('canh', 0.45);
  }
  giay() {
    this.moctieng('giay', 0.3);
  }
  go() {
    if (!this.moctieng('go', 0.5)) this.thump();
  }
  thump() {
    this.tone(this.t, 130, 0.2, 0.32, { type: 'sine', to: 48 });
    this.hiss(this.t, 0.16, 500, 200, 0.18);
  }
  moo() {
    if (!this.c || this.moctieng('bo', 0.5, { lech: 0.05 })) return;
    const c = this.c,
      t = this.t,
      o = c.createOscillator(),
      f = c.createBiquadFilter(),
      g = c.createGain();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(128, t);
    o.frequency.linearRampToValueAtTime(172, t + 0.25);
    o.frequency.linearRampToValueAtTime(112, t + 1.05);
    f.type = 'bandpass';
    f.Q.value = 2.4;
    f.frequency.setValueAtTime(260, t);
    f.frequency.linearRampToValueAtTime(680, t + 0.35);
    f.frequency.linearRampToValueAtTime(330, t + 1.0);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.34, t + 0.14);
    g.gain.linearRampToValueAtTime(0.0001, t + 1.1);
    o.connect(f).connect(g).connect(this.sfx);
    o.start(t);
    o.stop(t + 1.15);
  }
  /**
   * Mỗi khung hình: chọn nhạc và nền theo giờ, trời, cảnh truyện. this.tet: đang trong hội Tết (nutTet trong main.js).
   * canh: nhạc do cảnh yêu cầu; tro: đang ở trong một trò.
   */
  ambient(night, weather, party, canh, tro) {
    if (!this.c || !this.on) return;
    const mua = weather === 'mua',
      toi = night > 0.55;
    this.nhac.cap(
      tro
        ? tro === 'im'
          ? null
          : 'tro'
        : (canh ?? (party ? 'hoi' : mua ? 'mua' : toi ? 'dem' : this.tet ? 'tet' : 'ngay')),
      tro ? null : mua ? 'nmua' : toi ? 'ndem' : 'nngay',
    );
    if (this.nhac.hong && !tro) this.duPhong(night, weather, party);
  }
  /** Nhạc dự phòng gõ bằng máy, chỉ dùng khi tệp nhạc không tải được. */
  duPhong(night, weather, party) {
    const t = this.t;
    if (t < this.next - 0.12) return;
    const beat = party ? 0.27 : night > 0.6 ? 0.62 : 0.44;
    this.next = Math.max(t, this.next) + beat;
    const i = this.step++,
      P = [0, 2, 4, 7, 9, 12, 14, 16],
      R = [0, -5, -3, -8][Math.floor(i / 16) % 4];
    const seq = [0, 2, 4, -1, 5, 4, -1, 2, 1, 3, 4, -1, 2, -1, 1, -1],
      q = seq[(i * (party ? 1 : 1) + (Math.floor(i / 32) % 2) * 3) % 16];
    if (q >= 0)
      this.tone(this.next, 294 * 2 ** ((P[q] + (party ? 12 : 0)) / 12), 0.9, party ? 0.05 : 0.036, { wet: 0.8 });
    if (i % 8 === 0) this.tone(this.next, 147 * 2 ** (R / 12), 2.4, 0.075, { type: 'sine' });
    if (weather === 'mua') {
      this.hiss(this.next, 0.95, 1300, 1000, 0.05, 0.35);
    } else if (night > 0.6) {
      if (i % 3 === 0)
        for (let j = 0; j < 3; j++) this.tone(this.next + j * 0.055, 4300, 0.035, 0.011, { type: 'sine' });
    } else if (Math.random() < 0.13) {
      const f = 2300 + Math.random() * 1300;
      for (let j = 0; j < 3; j++)
        this.tone(this.next + j * 0.1, f, 0.08, 0.02, { type: 'sine', to: f * 1.35, wet: 0.5 });
    }
  }
}
