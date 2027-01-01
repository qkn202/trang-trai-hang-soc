// Hình của Gỡ Ấn: bàn thợ gỗ của bác Arthur và sáu chất liệu tấm, tô cọ bằng mã một lần rồi dùng lại.
window.GoAnHinh = (() => {
  const CHAT = [
    { nen: '#4a86a3', dam: '#2f6078', canh: '#21485c', vien: '#f3e6c4', loai: 'men' },
    { nen: '#c0543a', dam: '#94382a', canh: '#6b241a', vien: '#f6e3bd', loai: 'men' },
    { nen: '#6d9150', dam: '#4c6f38', canh: '#355027', vien: '#f3e8c2', loai: 'men' },
    { nen: '#d9ab4c', dam: '#ac7a28', canh: '#7a5116', vien: '#fbe6a6', loai: 'dong' },
    { nen: '#a9aea6', dam: '#7d837d', canh: '#565c58', vien: '#e9ece2', loai: 'thiec' },
    { nen: '#a86a42', dam: '#7d4727', canh: '#573017', vien: '#ecc99a', loai: 'da' },
  ];
  const rnd = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647,
    hoa = [];
  const cv = (w, h) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  };
  const hx = (c, a) => {
    const n = parseInt(c.slice(1), 16);
    return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
  };
  /** Vết cọ chồng lên nhau quanh một màu, cho bề mặt có chiều sâu thay vì phẳng lì. */
  function co(g, w, h, sang, toi, so, dai, r, goc = 0.35) {
    for (let i = 0; i < so; i++) {
      const x = r() * w,
        y = r() * h,
        a = goc + (r() - 0.5) * 0.5,
        l = dai * (0.5 + r());
      g.strokeStyle = r() < 0.5 ? hx(sang, 0.05 + r() * 0.1) : hx(toi, 0.05 + r() * 0.1);
      g.lineWidth = 2 + r() * 9;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(x, y);
      g.quadraticCurveTo(
        x + Math.cos(a) * l * 0.5,
        y + Math.sin(a) * l * 0.5 + (r() - 0.5) * 8,
        x + Math.cos(a) * l,
        y + Math.sin(a) * l,
      );
      g.stroke();
    }
  }
  function chat(i) {
    i %= CHAT.length;
    if (hoa[i]) return hoa[i];
    const m = CHAT[i],
      c = cv(384, 384),
      g = c.getContext('2d'),
      r = rnd(91 + i * 37),
      q = g.createLinearGradient(0, 0, 300, 384);
    q.addColorStop(0, m.nen);
    q.addColorStop(1, m.dam);
    g.fillStyle = q;
    g.fillRect(0, 0, 384, 384);
    co(
      g,
      384,
      384,
      '#fff3d0',
      '#2a1408',
      m.loai === 'da' ? 320 : 220,
      m.loai === 'dong' || m.loai === 'thiec' ? 190 : 70,
      r,
      m.loai === 'dong' || m.loai === 'thiec' ? 0.05 : 0.5,
    );
    if (m.loai === 'men')
      for (let k = 0; k < 26; k++) {
        const x = r() * 384,
          y = r() * 384,
          s = 2 + r() * 6;
        g.fillStyle = '#5a4030';
        g.beginPath();
        for (let a = 0; a < 7; a++) g.lineTo(x + Math.cos(a) * s * (0.6 + r()), y + Math.sin(a) * s * (0.6 + r()));
        g.fill();
        g.strokeStyle = hx('#fff3d0', 0.45);
        g.lineWidth = 1;
        g.stroke();
      }
    if (m.loai === 'thiec')
      for (let k = 0; k < 14; k++) {
        const x = r() * 384,
          y = r() * 384,
          s = 8 + r() * 26,
          z = g.createRadialGradient(x, y, 0, x, y, s);
        z.addColorStop(0, 'rgba(168,92,40,.42)');
        z.addColorStop(1, 'rgba(168,92,40,0)');
        g.fillStyle = z;
        g.fillRect(x - s, y - s, s * 2, s * 2);
      }
    return (hoa[i] = Object.assign(c, { m }));
  }
  /** Hình in trên tấm: đồ Muggle mà bác Arthur mê. Nét kem mờ, không lẫn với ốc. */
  const IN = [
    (g, s) => {
      g.beginPath();
      for (let i = 0; i < 32; i++) {
        const a = (i / 32) * 6.283,
          k = i % 4 < 2 ? s : s * 0.78;
        g.lineTo(Math.cos(a) * k, Math.sin(a) * k);
      }
      g.closePath();
      g.moveTo(s * 0.35, 0);
      g.arc(0, 0, s * 0.35, 0, 7);
      g.stroke();
    },
    (g, s) => {
      g.strokeRect(-s * 0.5, -s * 0.35, s, s * 0.75);
      g.beginPath();
      g.moveTo(-s * 0.25, -s * 0.35);
      g.lineTo(-s * 0.25, -s * 0.9);
      g.moveTo(s * 0.25, -s * 0.35);
      g.lineTo(s * 0.25, -s * 0.9);
      g.moveTo(0, s * 0.4);
      g.bezierCurveTo(0, s * 0.9, s * 0.7, s * 0.5, s * 0.8, s);
      g.stroke();
    },
    (g, s) => {
      g.beginPath();
      g.arc(0, -s * 0.2, s * 0.62, 0.7, 2.44, true);
      g.lineTo(-s * 0.26, s * 0.6);
      g.lineTo(s * 0.26, s * 0.6);
      g.closePath();
      g.moveTo(-s * 0.24, s * 0.78);
      g.lineTo(s * 0.24, s * 0.78);
      g.moveTo(-s * 0.2, s * 0.2);
      g.lineTo(-s * 0.1, -s * 0.2);
      g.lineTo(0, s * 0.05);
      g.lineTo(s * 0.1, -s * 0.2);
      g.lineTo(s * 0.2, s * 0.2);
      g.stroke();
    },
    (g, s) => {
      g.beginPath();
      g.arc(0, 0, s * 0.85, 0, 7);
      g.stroke();
      for (let i = 0; i < 9; i++) {
        const a = Math.PI * (0.85 + i * 0.1625);
        g.beginPath();
        g.moveTo(Math.cos(a) * s * 0.7, Math.sin(a) * s * 0.7);
        g.lineTo(Math.cos(a) * s * 0.55, Math.sin(a) * s * 0.55);
        g.stroke();
      }
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(s * 0.36, -s * 0.4);
      g.stroke();
    },
    (g, s) => {
      g.beginPath();
      g.moveTo(-s, s * 0.3);
      g.lineTo(-s, 0);
      g.quadraticCurveTo(-s * 0.7, -s * 0.05, -s * 0.5, -s * 0.45);
      g.lineTo(s * 0.35, -s * 0.45);
      g.quadraticCurveTo(s * 0.6, -s * 0.05, s, 0);
      g.lineTo(s, s * 0.3);
      g.closePath();
      g.moveTo(-s * 0.32, s * 0.3);
      g.arc(-s * 0.55, s * 0.32, s * 0.22, 0, 7);
      g.moveTo(s * 0.78, s * 0.3);
      g.arc(s * 0.55, s * 0.32, s * 0.22, 0, 7);
      g.stroke();
    },
    (g, s) => {
      g.beginPath();
      g.arc(-s * 0.5, 0, s * 0.36, 0, 7);
      g.moveTo(-s * 0.14, 0);
      g.lineTo(s * 0.9, 0);
      g.moveTo(s * 0.6, 0);
      g.lineTo(s * 0.6, s * 0.3);
      g.moveTo(s * 0.84, 0);
      g.lineTo(s * 0.84, s * 0.36);
      g.stroke();
    },
  ];
  const inHinh = (g, i, s) => {
    g.save();
    g.lineWidth = Math.max(1.6, s * 0.09);
    g.lineJoin = g.lineCap = 'round';
    IN[i % IN.length](g, s);
    g.restore();
  };
  let ban = null;
  /** Mặt bàn gỗ trong khung, vẽ một lần cho mỗi cỡ. */
  function matBan(w, h, dpr) {
    const k = `${w | 0}x${h | 0}`;
    if (ban?.k === k) return ban;
    const c = cv(Math.ceil(w * dpr), Math.ceil(h * dpr)),
      g = c.getContext('2d'),
      r = rnd(4711);
    g.scale(dpr, dpr);
    const n = 5,
      dw = w / n;
    for (let i = 0; i < n; i++) {
      const t = ['#dcb98a', '#d3ad7b', '#e0c093', '#cfa874', '#dab586'][i];
      g.fillStyle = t;
      g.fillRect(i * dw, 0, dw + 1, h);
      g.save();
      g.beginPath();
      g.rect(i * dw, 0, dw, h);
      g.clip();
      for (let q = 0; q < 34; q++) {
        const x = i * dw + r() * dw,
          a = r() * 10;
        g.strokeStyle = r() < 0.6 ? `rgba(122,78,38,${0.05 + r() * 0.12})` : `rgba(255,240,205,${0.06 + r() * 0.12})`;
        g.lineWidth = 0.6 + r() * 2.6;
        g.beginPath();
        g.moveTo(x, -5);
        for (let y = 0; y <= h; y += 40) g.lineTo(x + Math.sin(y * 0.012 + a) * 5, y);
        g.stroke();
      }
      if (r() < 0.8) {
        const x = i * dw + dw * (0.3 + r() * 0.4),
          y = h * r();
        for (let q = 5; q > 0; q--) {
          g.strokeStyle = `rgba(110,66,30,${0.3 - q * 0.04})`;
          g.lineWidth = 1.4;
          g.beginPath();
          g.ellipse(x, y, q * 2.4, q * 4.6, 0.1, 0, 7);
          g.stroke();
        }
      }
      g.restore();
      g.fillStyle = 'rgba(70,38,16,.42)';
      g.fillRect(i * dw - 0.8, 0, 1.6, h);
      g.fillStyle = 'rgba(255,240,210,.35)';
      g.fillRect(i * dw + 1, 0, 1, h);
    }
    for (let i = 0; i < 16; i++) {
      const x = r() * w,
        y = r() * h;
      g.strokeStyle = `rgba(80,44,18,${0.1 + r() * 0.14})`;
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + (r() - 0.5) * 60, y + (r() - 0.5) * 22);
      g.stroke();
    }
    const o = g.createRadialGradient(w * 0.35, h * 0.2, w * 0.1, w * 0.5, h * 0.5, Math.max(w, h) * 0.8);
    o.addColorStop(0, 'rgba(255,238,196,.32)');
    o.addColorStop(0.6, 'rgba(255,238,196,0)');
    o.addColorStop(1, 'rgba(66,32,10,.4)');
    g.fillStyle = o;
    g.fillRect(0, 0, w, h);
    return (ban = Object.assign(c, { k }));
  }
  return { CHAT, chat, inHinh, matBan, hx };
})();
