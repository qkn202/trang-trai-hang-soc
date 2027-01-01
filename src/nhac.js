// Nhạc nền và tiếng thiên nhiên. Tệp do nhac/nhac.py dựng, mỗi lúc chỉ giữ một bản nhạc trong bộ nhớ.
const TEP = {
  sang: () => import('../assets/nhac/sang.js'),
  bep: () => import('../assets/nhac/bep.js'),
  toi: () => import('../assets/nhac/toi.js'),
  mua: () => import('../assets/nhac/mua.js'),
  hoi: () => import('../assets/nhac/hoi.js'),
  thuong: () => import('../assets/nhac/thuong.js'),
  tro: () => import('../assets/nhac/tro.js'),
  tet: () => import('../assets/nhac/tet.js'),
  nngay: () => import('../assets/nhac/nngay.js'),
  ndem: () => import('../assets/nhac/ndem.js'),
  nmua: () => import('../assets/nhac/nmua.js'),
};
/** Mỗi tâm trạng: các bản luân phiên, độ to, và quãng nghỉ giữa hai bản (giây) để trại còn nghe được tiếng suối. */
const LOAI = {
  ngay: [['sang', 'bep'], 0.5, [14, 30]],
  dem: [['toi'], 0.5, [18, 36]],
  tet: [['tet', 'sang', 'tet', 'bep'], 0.48, [14, 30]],
  mua: [['mua'], 0.46, [12, 26]],
  hoi: [['hoi'], 0.52, [1, 2]],
  thuong: [['thuong'], 0.6, [2, 4]],
  tro: [['tro'], 0.36, [6, 12]],
};

export class Nhac {
  constructor() {
    this.loai = null;
    this.lan = {};
    this.nen = null;
    this.dangPhat = null;
    this.cho = 0;
    this.hong = false;
    this.co = 1;
    this.to = 1;
  }
  /** c: AudioContext, out: đầu ra chung của trại. */
  noi(c, out, nen = out) {
    this.c = c;
    this.g = c.createGain();
    this.g.gain.value = this.co * this.to;
    this.gn = c.createGain();
    this.gn.connect(nen);
    this.g.connect(out);
    this.cho = c.currentTime + 0.4;
  }
  tat(v) {
    this.co = v ? 0 : 1;
    this.g?.gain.setTargetAtTime(this.co * this.to, this.c.currentTime, 0.15);
  }
  async doc(k) {
    const m = (await TEP[k]()).default,
      s = atob(m.mp3),
      b = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
    const buf = await new Promise((ok, no) => {
      const r = this.c.decodeAudioData(b.buffer, ok, no);
      r?.catch?.(no);
    });
    return { buf, dai: m.dai };
  }
  phat(k, to, vao, vong) {
    const { buf, dai } = k,
      c = this.c,
      s = c.createBufferSource(),
      g = c.createGain(),
      t = c.currentTime;
    s.buffer = buf;
    s.connect(g).connect(vong ? this.gn : this.g);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(to, t + vao);
    if (vong) {
      s.loop = true;
      s.loopStart = 0.3;
      s.loopEnd = 0.3 + dai;
    }
    s.start(t, vong ? 0.3 : 0);
    return { s, g, to };
  }
  nho(p, ra) {
    if (!p) return;
    const t = this.c.currentTime;
    p.g.gain.cancelScheduledValues(t);
    p.g.gain.setValueAtTime(Math.max(0.0001, p.g.gain.value), t);
    p.g.gain.linearRampToValueAtTime(0.0001, t + ra);
    p.s.onended = null;
    p.s.stop(t + ra + 0.05);
  }
  /** Gọi đều đều với tâm trạng và nền cần có; tự chuyển mềm khi đổi. */
  cap(loai, nen) {
    if (!this.c || this.c.state !== 'running') return;
    const t = this.c.currentTime;
    if (loai !== this.loai) {
      this.loai = loai;
      const g = ['hoi', 'thuong'].includes(loai) ? 0.9 : 2.4;
      this.nho(this.dangPhat, g);
      this.dangPhat = null;
      this.luot = (this.luot ?? 0) + 1;
      this.tai = null;
      this.cho = t + (loai === 'hoi' ? 0.1 : g * 0.6);
    }
    if (loai && this.co && !this.dangPhat && !this.tai && t >= this.cho && !this.hong) {
      const [ds, to, nghi] = LOAI[loai],
        i = (this.lan[loai] = (this.lan[loai] ?? -1) + 1),
        l = this.luot;
      this.tai = this.doc(ds[i % ds.length])
        .then((k) => {
          if (l !== this.luot) return;
          this.tai = null;
          const p = (this.dangPhat = this.phat(k, to, loai === 'hoi' ? 0.05 : 0.6));
          p.ten = ds[i % ds.length];
          p.s.onended = () => {
            if (this.dangPhat === p) {
              this.dangPhat = null;
              this.cho = this.c.currentTime + nghi[0] + Math.random() * (nghi[1] - nghi[0]);
            }
          };
        })
        .catch((e) => {
          console.warn('nhạc không tải được', e);
          this.hong = true;
        });
    }
    if (nen !== this.nen) {
      this.nen = nen;
      const l = (this.luotN = (this.luotN ?? 0) + 1);
      if (!nen) {
        this.nho(this.phatN, 1.4);
        this.phatN = null;
      } else
        this.doc(nen)
          .then((k) => {
            if (l !== this.luotN) return;
            this.nho(this.phatN, 3);
            this.phatN = this.phat(k, nen === 'nmua' ? 1.25 : 0.85, 3, true);
          })
          .catch(() => {
            this.hong = true;
          });
    }
  }
}
