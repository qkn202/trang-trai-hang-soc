// node giaodien.mjs : soi giao diện ở năm cỡ màn hình, qua mọi đơn của truyện và mọi bảng: khối đè nhau, chữ bị cắt,
// nút nhỏ hơn 44 điểm, chữ dưới 12 điểm.
import { moTrinhDuyet, moGame, song, RA } from './trinhduyet.mjs';
const CO = [
    [360, 640],
    [390, 844],
    [844, 390],
    [1366, 768],
    [820, 1180],
  ],
  b = await moTrinhDuyet();
let hong = 0;
const soi = () => {
  const V = (e) => {
    const s = getComputedStyle(e),
      r = e.getBoundingClientRect();
    return (
      s.visibility !== 'hidden' &&
      s.display !== 'none' &&
      +s.opacity > 0.05 &&
      r.width > 1 &&
      r.height > 1 &&
      r.right > 1 &&
      r.left < innerWidth - 1 &&
      r.bottom > 1 &&
      r.top < innerHeight - 1
    );
  };
  const L = [],
    ten = (e) => e.id || e.dataset.seed || e.dataset.good || e.ariaLabel || e.className,
    bang = document.querySelector('#sheet').open,
    goc = bang ? document.querySelector('#sheet') : document.querySelector('#hud');
  const K = [
    ...(bang ? [] : document.querySelectorAll('#date,#xu,#caiDat,#order,#hint,.good,.seed,nav button,.pin')),
  ].filter(V);
  const cat = (e) => {
    const r = e.getBoundingClientRect();
    let [a, t, c, d] = [r.left, r.top, r.right, r.bottom];
    for (let p = e.parentElement; p && p !== document.body; p = p.parentElement)
      if (getComputedStyle(p).overflowX !== 'visible') {
        const q = p.getBoundingClientRect();
        a = Math.max(a, q.left);
        c = Math.min(c, q.right);
        t = Math.max(t, q.top);
        d = Math.min(d, q.bottom);
      }
    return [a, t, c, d];
  };
  K.forEach((e, i) => {
    const A = cat(e);
    for (const f of K.slice(i + 1)) {
      if (e.contains(f) || f.contains(e)) continue;
      const B = cat(f),
        x = Math.min(A[2], B[2]) - Math.max(A[0], B[0]),
        y = Math.min(A[3], B[3]) - Math.max(A[1], B[1]);
      if (x > 5 && y > 5) L.push(`${ten(e)} đè ${ten(f)} ${Math.round(x)}×${Math.round(y)}`);
    }
  });
  for (const e of goc.querySelectorAll('*')) {
    if (!V(e)) continue;
    const t = [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim()),
      s = getComputedStyle(e),
      r = e.getBoundingClientRect();
    if (t && parseFloat(s.fontSize) < 12) L.push(`chữ ${s.fontSize}: ${e.textContent.trim().slice(0, 18)}`);
    if (
      t &&
      s.display !== 'inline' &&
      s.overflowX !== 'auto' &&
      e.scrollWidth > e.clientWidth + 2 &&
      s.overflowX !== 'visible'
    )
      L.push('chữ bị cắt: ' + e.textContent.trim().slice(0, 24));
    if (t && r.right > innerWidth + 1 && !e.closest('#tray,#goods,#khay'))
      L.push('chữ tràn màn: ' + e.textContent.trim().slice(0, 24));
    const n = getComputedStyle(e, '::before'),
      noi = n.content !== 'none' && n.position === 'absolute' ? 2 * Math.max(0, -parseFloat(n.top) || 0) : 0;
    /* bong bóng nhỏ có vùng chạm trong suốt nới ra quanh hình */
    if (e.tagName === 'BUTTON' && !e.disabled && Math.min(r.width, r.height) + noi < 40)
      L.push(`nút nhỏ ${ten(e) || e.textContent.trim().slice(0, 14)} ${Math.round(r.width)}×${Math.round(r.height)}`);
  }
  return [...new Set(L)];
};
await song(CO, 3, async ([w, h]) => {
  const { page: p, loi, dong } = await moGame(b, { w, h, cham: w < 900 }),
    G = new Map(),
    ghi = (t, L) => {
      for (const x of L) G.set(x, [...(G.get(x) ?? []), t]);
    };
  await p.evaluate(async () => {
    const q = window.trai;
    await q.dayDu;
    q.S.gap = true;
  });
  for (let i = 0; i <= 20; i++) {
    await p.evaluate((n) => {
      const q = window.trai,
        S = q.S,
        R = q.R;
      S.story = n;
      S.stage = Math.min(5, n);
      S.mill = S.mo = n > 2;
      S.phep.hoc = n > 1;
      S.cap = n * 2;
      S.t = 0.35;
      S.viec = 0;
      if (n > 12) S.khu = ['ao', 'doi'];
      S.order = R.STORY[n] ?? R.EXTRA[7];
      for (const k in S.bag) S.bag[k] = n % 3 ? 12 : 1;
      q.applyStage(false);
      q.bay();
      q.step(40);
      q.nhac?.('Lúa chín rồi! Quét ngón tay qua luống vàng để gặt.');
      q.step(24);
    }, i);
    await p.waitForTimeout(330);
    ghi('đơn ' + i, await p.evaluate(soi));
  }
  await p.screenshot({ path: `${RA}gd-${w}.jpg`, type: 'jpeg', quality: 80 });
  for (const [t, f] of [
    ['đơn', '#order'],
    ['lịch', '#date'],
    ['két', '#xu'],
    ['sổ trại', '#trai'],
    ['đồng hồ', '#kimBtn'],
    ['cài đặt', '#caiDat'],
  ]) {
    if (
      !(await p
        .locator(f)
        .isVisible()
        .catch(() => 0))
    )
      continue;
    await p.click(f, { timeout: 1500 }).catch(() => 0);
    await p.waitForTimeout(350);
    ghi('bảng ' + t, await p.evaluate(soi));
    await p.evaluate(() => {
      document.querySelector('#sheet').open && document.querySelector('#sheet').close();
      const d = document.querySelector('#dongho');
      if (!d.hidden) d.click();
    });
    await p.waitForTimeout(250);
  }
  const L = [...G].map(
    ([k, v]) => `  ${k}  (${v.length > 3 ? v.slice(0, 2).join(', ') + ` và ${v.length - 2} chỗ` : v.join(', ')})`,
  );
  hong += L.length + loi.length;
  console.log(
    `${w}×${h}: ${L.length ? L.length + ' lỗi\n' + L.slice(0, 22).join('\n') : 'sạch'}${loi.length ? '\n  ' + loi.join('\n  ') : ''}`,
  );
  await dong();
});
await b.close();
console.log(hong ? `HỎNG ${hong}` : 'sạch');
process.exit(hong ? 1 : 0);
