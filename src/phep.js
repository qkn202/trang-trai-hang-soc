// Vẽ bùa bằng nét đũa: so nét vẽ với mẫu, không cần đúng cỡ hay đúng chỗ.
const N = 48;
/** Bùa gọi mưa: một vòng tròn rồi kéo thẳng xuống. */
export const MAU = (() => {
  const p = [];
  for (let i = 0; i <= 32; i++) {
    const a = Math.PI / 2 + (i / 32) * Math.PI * 2;
    p.push([0.5 + Math.cos(a) * 0.3, 0.32 + Math.sin(a) * 0.3]);
  }
  for (let i = 1; i <= 12; i++) p.push([0.5, 0.62 + (i / 12) * 0.38]);
  return p;
})();
const dai = (p) => p.reduce((s, q, i) => s + (i ? Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0), 0);
function deu(p) {
  const step = dai(p) / (N - 1),
    out = [p[0]];
  let left = step,
    a = p[0];
  for (let i = 1; i < p.length; ) {
    const d = Math.hypot(p[i][0] - a[0], p[i][1] - a[1]);
    if (d >= left && d > 0) {
      a = [a[0] + ((p[i][0] - a[0]) * left) / d, a[1] + ((p[i][1] - a[1]) * left) / d];
      out.push(a);
      left = step;
    } else {
      left -= d;
      a = p[i];
      i++;
    }
  }
  while (out.length < N) out.push(p.at(-1));
  return out.slice(0, N);
}
function chuan(p, goc = 0) {
  let q = deu(p);
  const cx = q.reduce((s, a) => s + a[0], 0) / N,
    cy = q.reduce((s, a) => s + a[1], 0) / N,
    c = Math.cos(goc),
    t = Math.sin(goc);
  q = q.map(([x, y]) => [(x - cx) * c - (y - cy) * t, (x - cx) * t + (y - cy) * c]);
  const w = Math.max(...q.map((a) => a[0])) - Math.min(...q.map((a) => a[0])),
    h = Math.max(...q.map((a) => a[1])) - Math.min(...q.map((a) => a[1])),
    k = 1 / Math.max(w, h, 1e-6);
  return q.map(([x, y]) => [x * k, y * k]);
}
/* người chơi có thể bắt đầu vòng tròn ở bất cứ đâu, rồi kéo xuống ngắn hay dài */
const kieu = (dau, keo) => {
  const p = [],
    R = 0.3;
  for (let i = 0; i <= 32; i++) {
    const a = dau + (i / 32) * Math.PI * 2;
    p.push([Math.cos(a) * R, Math.sin(a) * R]);
  }
  const [x, y] = p.at(-1);
  for (let i = 1; i <= 14; i++) p.push([x + (0 - x) * 0.15 * (i / 14), y + (i / 14) * (R - y + keo)]);
  return p;
};
const CO = [0.5, 0, 1, 1.5, 0.25, 0.75, 1.25, 1.75]
  .flatMap((d) => [0.22, 0.42, 0.7].map((k) => kieu(d * Math.PI, k)))
  .flatMap((m) => [m, m.map(([x, y]) => [-x, y])])
  .map((m) => chuan(m));
/** Góc xoay lớn nhất tính từ đầu nét (độ): phải có một vòng gần kín mới là bùa mưa. */
function xoay(p) {
  const q = deu(p);
  let t = 0,
    max = 0;
  for (let i = 4; i < N; i += 2) {
    const a = Math.atan2(q[i - 2][1] - q[i - 4][1], q[i - 2][0] - q[i - 4][0]),
      b = Math.atan2(q[i][1] - q[i - 2][1], q[i][0] - q[i - 2][0]);
    let d = b - a;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    t += d;
    max = Math.max(max, Math.abs(t));
  }
  return (max * 180) / Math.PI;
}
/** Điểm 0 tới 1: nét càng giống mẫu càng cao. Chịu được nét nghiêng tới 25 độ. */
export function cham(p) {
  if (p.length < 8 || dai(p) < 90 || xoay(p) < 235) return 0;
  let best = 9;
  for (let g = -25; g <= 25; g += 5) {
    const q = chuan(p, (g * Math.PI) / 180);
    for (const m of CO) {
      let d = 0;
      for (let i = 0; i < N; i++) d += Math.hypot(q[i][0] - m[i][0], q[i][1] - m[i][1]);
      best = Math.min(best, d / N + Math.abs(g) * 0.0006);
    }
  }
  return Math.max(0, Math.min(1, 1.08 - best * 2.6));
}

/** Chấm nét p theo mẫu M bất kỳ, vẽ xuôi hay ngược đều được, nghiêng tới 20 độ. Dùng cho hai nét câu đối ngày Tết. */
function chamNet(p, M) {
  if (p.length < 8 || dai(p) < 90) return 0;
  let best = 9;
  const A = [chuan(M), chuan([...M].reverse())];
  for (let g = -20; g <= 20; g += 5) {
    const q = chuan(p, (g * Math.PI) / 180);
    for (const m of A) {
      let d = 0;
      for (let i = 0; i < N; i++) d += Math.hypot(q[i][0] - m[i][0], q[i][1] - m[i][1]);
      best = Math.min(best, d / N + Math.abs(g) * 0.0006);
    }
  }
  return Math.max(0, Math.min(1, 1.08 - best * 2.6));
}

export class Dua {
  constructor(root) {
    this.root = root;
    this.c = root.querySelector('canvas');
    this.g = this.c.getContext('2d');
    this.on = false;
    this.bui = [];
    this.p = [];
    this.vet = [];
    const xy = (e) => [e.clientX, e.clientY];
    this.c.addEventListener('pointerdown', (e) => {
      if (!this.on || this.xong) return;
      try {
        this.c.setPointerCapture(e.pointerId);
      } catch {
        /* bỏ qua */
      }
      this.p = [xy(e)];
      this.ve = e.pointerId;
      this.tay?.();
    });
    this.c.addEventListener('pointermove', (e) => {
      if (this.ve !== e.pointerId) return;
      const L = e.getCoalescedEvents?.();
      for (const q of L?.length ? L : [e]) {
        const a = xy(q),
          b = this.p.at(-1);
        if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 3) {
          this.p.push(a);
          this.rac(a, 2);
        }
      }
    });
    const nha = (e) => {
      if (this.ve !== e.pointerId) return;
      this.ve = null;
      const d = this.net ? chamNet(this.p, this.net) : cham(this.p);
      this.vet = this.p;
      this.p = [];
      if (d >= 0.62) {
        this.xong = 0.0001;
        this.dep = d;
        for (let i = 0; i < this.vet.length; i += 2) this.rac(this.vet[i], 3);
      } else {
        this.sai = 1;
        this.hut?.(d);
      }
    };
    this.c.addEventListener('pointerup', nha);
    this.c.addEventListener('pointercancel', nha);
  }
  rac(a, n) {
    for (let i = 0; i < n; i++)
      this.bui.push({
        x: a[0],
        y: a[1],
        vx: (Math.random() - 0.5) * 90,
        vy: (Math.random() - 0.7) * 90,
        t: 0,
        d: 0.5 + Math.random() * 0.6,
        s: 1.5 + Math.random() * 3,
      });
  }
  /** net: mẫu khác với bùa mưa, toạ độ 0 tới 1. */
  open({ xong, hut, tay, net = null }) {
    this.net = net;
    this.root.hidden = false;
    this.on = true;
    this.xong = 0;
    this.sai = 0;
    this.t = 0;
    this.p = [];
    this.vet = [];
    this.bui = [];
    this.cb = xong;
    this.hut = hut;
    this.tay = tay;
    const k = Math.min(devicePixelRatio || 1, 2);
    this.k = k;
    this.c.width = innerWidth * k;
    this.c.height = innerHeight * k;
  }
  close() {
    this.on = false;
    this.root.hidden = true;
  }
  mau(q) {
    const s = Math.min(innerWidth * 0.62, innerHeight * 0.4),
      [x, y] = q;
    return [innerWidth / 2 + (x - 0.5) * s * 1.25, innerHeight * 0.47 + (y - 0.5) * s * 1.25];
  }
  update(dt) {
    if (!this.on) return;
    const g = this.g,
      k = this.k;
    this.t += dt;
    g.setTransform(k, 0, 0, k, 0, 0);
    g.clearRect(0, 0, innerWidth, innerHeight);
    g.lineCap = g.lineJoin = 'round';
    const line = (P, w, c, blur) => {
      if (P.length < 2) return;
      g.beginPath();
      P.forEach((q, i) => (i ? g.lineTo(...q) : g.moveTo(...q)));
      g.lineWidth = w;
      g.strokeStyle = c;
      g.shadowColor = blur ? '#ffb52e' : 'transparent';
      g.shadowBlur = blur;
      g.stroke();
      g.shadowBlur = 0;
    };
    if (!this.xong) {
      const M = (this.net ?? MAU).map((q) => this.mau(q));
      g.setLineDash([2, 13]);
      line(M, 5, 'rgba(255,244,214,.8)', 0);
      g.setLineDash([]);
      if (!this.p.length) {
        const n = M.length - 1,
          f = ((this.t * 0.42) % 1.25) * n,
          i = Math.min(n - 1, Math.floor(f)),
          u = Math.min(1, f - i),
          a = M[i],
          b = M[i + 1];
        if (f < n) {
          const x = a[0] + (b[0] - a[0]) * u,
            y = a[1] + (b[1] - a[1]) * u;
          line(M.slice(Math.max(0, i - 9), i + 1).concat([[x, y]]), 7, 'rgba(255,205,92,.75)', 14);
          this.sao(x, y, 13);
          if (Math.random() < 0.4) this.rac([x, y], 1);
        }
      }
    }
    line(this.p, 13, 'rgba(255,190,70,.5)', 22);
    line(this.p, 5, '#fff6d8', 0);
    if (this.p.length) this.sao(...this.p.at(-1), 17);
    if (this.sai > 0) {
      this.sai -= dt * 1.6;
      line(this.vet, 6, `rgba(190,200,215,${Math.max(0, this.sai) * 0.8})`, 0);
    }
    if (this.xong) {
      this.xong += dt;
      const e = this.xong / 0.75;
      line(
        this.vet.map(([x, y]) => [x + (innerWidth / 2 - x) * e * 0.35, y - e * e * 260]),
        12 + e * 16,
        `rgba(255,226,140,${Math.max(0, 1 - e)})`,
        34,
      );
      if (e >= 1) {
        this.close();
        this.cb?.(this.dep);
        return;
      }
    }
    this.bui = this.bui.filter((b) => (b.t += dt) < b.d);
    for (const b of this.bui) {
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.vy += 110 * dt;
      g.globalAlpha = 1 - b.t / b.d;
      this.sao(b.x, b.y, b.s * 2);
    }
    g.globalAlpha = 1;
  }
  sao(x, y, s) {
    const g = this.g;
    g.fillStyle = '#fff3c4';
    g.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * 6.2832 + this.t * 2,
        r = i % 2 ? s * 0.26 : s;
      g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
    }
    g.fill();
  }
}
