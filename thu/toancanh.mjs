// node toancanh.mjs : ảnh toàn trại lúc đã chơi lâu (nhiều món, nhiều luống), sáng, chiều, đêm, mưa, trên điện thoại và
// máy tính.
import { moGame, moTrinhDuyet, RA, song } from './trinhduyet.mjs';
let hong = 0;
const b = await moTrinhDuyet(),
  V = [
    ['dt', 390, 844, 0.36, 'nang'],
    ['dt', 390, 844, 0.72, 'nang'],
    ['dt', 390, 844, 0.93, 'nang'],
    ['pc', 1280, 760, 0.4, 'nang'],
    ['pc', 1280, 760, 0.74, 'nang'],
    ['pc', 1280, 760, 0.94, 'nang'],
    ['pc', 1280, 760, 0.45, 'mua'],
    ['ngang', 844, 390, 0.4, 'nang'],
    ['bang', 768, 1024, 0.4, 'nang'],
    ['nho', 360, 640, 0.4, 'nang'],
    ['lun', 320, 440, 0.4, 'nang'],
    ['bang2', 1024, 768, 0.4, 'nang'],
  ];
await song(V, 3, async ([k, w, h, t, tr], i) => {
  const { page: p, loi, dong } = await moGame(b, { w, h, dpr: 1, q: '?cap=5&canh=0' });
  await p.evaluate(
    ({ t, tr }) => {
      const { S, R } = trai;
      S.gap = true;
      S.mo = true;
      S.story = R.STORY.length;
      S.stage = 5;
      for (const x in S.kim) S.kim[x] = 0;
      S.order = { ...R.EXTRA[2] };
      S.vat = { ngay: S.day, nghe: [], vong: [] };
      S.weather = tr;
      S.t = t;
      S.xu = 2480;
      for (const c in S.bag) S.bag[c] = 6;
      S.plots.forEach((q, i) => {
        q.crop = ['lua', 'dau', 'bi', 'ken', 'man', 'nhay'][i % 6];
        q.g = [1, 1, 0.6, 1, 1, 0.3][i % 6];
      });
      trai.applyStage(false);
      trai.bay();
    },
    { t, tr },
  );
  await p.waitForTimeout(1600);
  await p.evaluate(() => window.trai.step?.(1));
  const de = await p.evaluate(() => {
    // mọi nút và thẻ đang thấy không được đè nhau
    const thay = (e) => {
      const r = e.getBoundingClientRect(),
        g = e.closest('#tray,#goods')?.getBoundingClientRect();
      if (!r.width || getComputedStyle(e).visibility === 'hidden' || e.closest('[hidden]')) return null;
      const x0 = Math.max(r.left, g?.left ?? 0, 0),
        x1 = Math.min(r.right, g?.right ?? innerWidth, innerWidth);
      return x1 - x0 < 6 ? null : [x0, r.top, x1, r.bottom, e.id || e.dataset.seed || e.dataset.good || e.className];
    };
    const O = [...document.querySelectorAll('nav button, header > *, #order, .seed, #goods .good, #hint.on')]
        .map(thay)
        .filter(Boolean),
      ra = [];
    for (let i = 0; i < O.length; i++)
      for (let j = i + 1; j < O.length; j++) {
        const [a, b] = [O[i], O[j]],
          x = Math.min(a[2], b[2]) - Math.max(a[0], b[0]),
          y = Math.min(a[3], b[3]) - Math.max(a[1], b[1]);
        if (x > 3 && y > 3) ra.push(`${a[4]}/${b[4]} ${Math.round(x)}x${Math.round(y)}`);
      }
    return ra;
  });
  if (de.length) {
    hong += de.length;
    console.log(k, w, h, 'ĐÈ NHAU', de.slice(0, 8).join(', '));
  }
  await p.screenshot({ path: `${RA}toancanh-${i ?? V.findIndex((v) => v[0] === k && v[3] === t && v[4] === tr)}.png` });
  if (loi.length) console.log(k, t, loi);
  await dong();
});
await b.close();
console.log(hong ? `${hong} chỗ đè nhau` : 'sạch');
process.exit(hong ? 1 : 0);
