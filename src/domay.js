// Bảng đo máy, chỉ mở khi địa chỉ có ?do=1: loại máy, giờ vào trại, số khung hình mỗi giây trong 60 giây máy quay tự đi
// quanh trại, bộ nhớ nếu trình duyệt cho biết.
// Không gửi gì đi đâu. Người thử tự bấm chép rồi dán cho người làm game.
const GIAY = Math.min(60, Math.max(5, +new URLSearchParams(location.search).get('giay') || 60)); // bài thử rút ngắn bằng &giay=6
/** Vòng đi quanh trại: [x, z, cự ly so với lúc thường]. Có chỗ xa, chỗ gần, chỗ nhiều cây. */
const VONG = [
  [0, 0, 1],
  [-5, -7, 0.7],
  [3, -9, 0.62],
  [6, -3, 0.66],
  [5, 5, 0.6],
  [0, 7, 0.72],
  [-6, 5, 0.6],
  [-3, -1, 0.5],
  [0, 2, 1.25],
  [0, 0, 1],
];
/** Loại máy: trình duyệt Chromium cho biết tên máy, các trình duyệt khác thì đọc chuỗi nhận dạng. */
async function tenMay() {
  const u = navigator.userAgent,
    d = navigator.userAgentData;
  let t = '';
  try {
    const h = await d?.getHighEntropyValues?.(['model', 'platformVersion']);
    if (h) t = [h.model, d.platform, h.platformVersion].filter(Boolean).join(' ');
  } catch {
    /* máy không cho hỏi */
  }
  t ||= /iPhone|iPad/.test(u)
    ? `${/iPad/.test(u) ? 'iPad' : 'iPhone'}, iOS ${(u.match(/OS (\d+[_\d]*)/)?.[1] ?? '?').replace(/_/g, '.')}`
    : (u.match(/Android [^;)]*;\s*([^;)]+)/)?.[0] ?? u.match(/\(([^)]+)\)/)?.[1] ?? 'không rõ');
  if (/Macintosh/.test(u) && navigator.maxTouchPoints > 1) t = `iPad, ${t}`;
  const b = u.match(/(Edg|CriOS|FxiOS|Firefox|SamsungBrowser|Chrome|Version)\/(\d+)/),
    ten = {
      Edg: 'Edge',
      CriOS: 'Chrome trên iOS',
      FxiOS: 'Firefox trên iOS',
      Version: 'Safari',
      SamsungBrowser: 'Samsung Internet',
    };
  return [t, b ? `${ten[b[1]] ?? b[1]} ${b[2]}` : 'trình duyệt lạ'];
}
const veMay = (gl) => {
  try {
    const c = gl.getContext(),
      e = c.getExtension('WEBGL_debug_renderer_info');
    return String(c.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : c.RENDERER)).slice(0, 90);
  } catch {
    return 'không rõ';
  }
};
const giay = (ms) => `${(ms / 1000).toFixed(1).replace('.', ',')} giây`,
  mb = () => {
    const m = performance.memory;
    return m ? `${Math.round(m.usedJSHeapSize / 1048576)} MB` : 'trình duyệt không cho biết';
  };
/**
 * Tóm tắt các khoảng thời gian giữa hai khung hình: trung bình, mức của 1 phần trăm khung chậm nhất, số lần khựng quá
 * 100 ms.
 */
function tomKhung(L) {
  if (!L.length) return { tb: 0, cham: 0, khung: 0, khua: 0 };
  const t = L.reduce((a, b) => a + b, 0),
    S = [...L].sort((a, b) => b - a),
    n = Math.max(1, Math.round(L.length / 100));
  return {
    tb: Math.round((1000 * L.length) / t),
    cham: Math.round((1000 * n) / S.slice(0, n).reduce((a, b) => a + b, 0)),
    khung: L.length,
    khua: L.filter((x) => x > 100).length,
  };
}
/** Kết quả dạng chữ để dán vào tin nhắn. */
const chuDo = (r) =>
  [
    'Đo máy, Hang Sóc 3D',
    `Máy: ${r.may}`,
    `Trình duyệt: ${r.duyet}`,
    `Chip hình: ${r.chip}`,
    `Màn hình: ${r.man}`,
    `Tải xong mã: ${giay(r.tai)}`,
    `Vào được trại: ${giay(r.vao)}`,
    r.k
      ? `Khung hình: ${r.k.tb} mỗi giây, lúc chậm nhất ${r.k.cham}, khựng ${r.k.khua} lần trong ${r.giay} giây`
      : 'Khung hình: chưa đo',
    `Độ nét: ${r.net}`,
    `Bộ nhớ: ${r.nho}`,
    `Trại: cấp ${r.cap}, ${r.mon} món`,
  ].join('\n');

/**
 * g: gl, quay, thaMay, view, khung() số khung đã vẽ, vao và tai (mili giây từ lúc mở trang), net() độ nét đang dùng,
 * CD, S(), cap(s), giuNhip() báo là người chơi còn đang nhìn
 */
export async function moDo(g) {
  const e = document.createElement('div');
  e.id = 'doMay';
  e.setAttribute('role', 'region');
  e.setAttribute('aria-label', 'Đo máy');
  document.body.append(e);
  const [may, duyet] = await tenMay(),
    s = g.S();
  const r = {
    may,
    duyet,
    chip: veMay(g.gl),
    man: `${innerWidth}×${innerHeight}, điểm ảnh ×${devicePixelRatio}`,
    tai: g.tai,
    vao: g.vao,
    k: null,
    giay: GIAY,
    net: '',
    nho: mb(),
    cap: g.cap(s),
    mon: s.do.length,
  };
  let dang = false,
    dung = false;
  const ve = (nut) => {
    r.net = `${g.net().toFixed(2)}, mức ${{ tuy: 'tự chỉnh', net: 'nét nhất', nhe: 'nhẹ máy' }[g.CD.hinh]}`;
    e.innerHTML = `<b>Đo máy</b><pre tabindex="0">${chuDo(r).split('\n').slice(1).join('\n').replace(/[<&]/g, '')}</pre><p role="status"></p><div>${nut}</div>`;
    const q = (k, f) => {
      const b = e.querySelector(`[data-${k}]`);
      if (b) b.onclick = f;
    };
    q('do', () => void chay());
    q('dung', () => {
      dung = true;
    });
    q('chep', () => void chep());
    q('dong', () => e.remove());
  };
  const xong = () =>
    ve(
      `<button class="go" data-${r.k ? 'chep' : 'do'}>${r.k ? 'Chép kết quả' : `Đo ${GIAY} giây`}</button>${r.k ? '<button class="plain" data-do>Đo lại</button>' : ''}<button class="plain" data-dong>Đóng</button>`,
    );
  async function chep() {
    const t = chuDo(r),
      bao = e.querySelector('p');
    try {
      await navigator.clipboard.writeText(t);
      bao.textContent = 'Đã chép. Dán vào tin nhắn là xong.';
    } catch {
      const p = e.querySelector('pre'),
        c = getSelection(),
        v = document.createRange();
      v.selectNodeContents(p);
      c.removeAllRanges();
      c.addRange(v);
      bao.textContent = 'Máy không cho chép tự động. Chữ đã chọn sẵn, nhấn giữ rồi chọn Sao chép.';
    }
  }
  async function chay() {
    if (dang) return;
    dang = true;
    dung = false;
    ve('<button class="plain" data-dung>Dừng</button>');
    const L = [],
      t0 = performance.now(),
      d0 = g.view.d,
      y = g.view.t.y,
      lau = GIAY * 1000;
    let truoc = t0,
      khung = g.khung(),
      i = -1;
    await new Promise((ok) => {
      const buoc = () => {
        const t = performance.now(),
          q = t - t0;
        if (dung || q >= lau) return ok();
        requestAnimationFrame(buoc);
        g.giuNhip();
        if (document.hidden) {
          truoc = t;
          khung = g.khung();
          return;
        }
        const n = Math.min(VONG.length - 1, Math.floor((q / lau) * VONG.length));
        if (n !== i) {
          i = n;
          const [x, z, d] = VONG[i];
          g.quay(x, y, z, d0 * d);
        }
        const k = g.khung();
        if (k > khung) {
          if (q > 800) L.push((t - truoc) / (k - khung));
          khung = k;
          truoc = t;
        }
        const p = e.querySelector('p'),
          c = `Máy quay đang đi quanh trại, còn ${Math.ceil((lau - q) / 1000)} giây. Cứ để yên máy nhé.`;
        if (p.textContent !== c) p.textContent = c;
      };
      requestAnimationFrame(buoc);
    });
    g.thaMay();
    dang = false;
    r.k = tomKhung(L);
    r.giay = Math.round((performance.now() - t0) / 1000);
    r.nho = mb();
    xong();
  }
  xong();
  return { r, chay, e };
}
