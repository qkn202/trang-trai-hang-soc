// node suav-yen.mjs : Số Học, lời Percy dài ngắn thế nào thì bàn số và hàng phím cũng đứng yên, và lời không bị cắt. Dò
// Mìn, dấu chân trang trí không bao giờ nằm trên ô có số.
import { DIA, moTrinhDuyet, song } from './trinhduyet.mjs';
const b = await moTrinhDuyet(),
  hong = [],
  goc = DIA.replace('index.html', ''),
  la = (ten, dung, them = '') => {
    console.log(dung ? 'đạt ' : 'HỎNG', ten, them);
    if (!dung) hong.push(ten);
  };
/** Mở trò trong một khung cùng cỡ với khung của trại (thanh đầu trang cao 56). */
const mo = async (tep, w, h, man) => {
  const c = await b.newContext({ viewport: { width: w, height: h - 56 }, hasTouch: true }),
    p = await c.newPage(),
    loi = [];
  p.on('pageerror', (e) => loi.push(String(e)));
  await p.goto(`${goc}tro/${tep}.html?stage=${man}`);
  await p.waitForTimeout(900);
  await p.evaluate(() => {
    document.body.classList.remove('hsk-standalone');
    document.body.classList.add('is-embed');
    document.querySelector('.hsk-bar')?.remove();
    dispatchEvent(new Event('resize'));
  });
  await p.waitForTimeout(200);
  return { c, p, loi };
};
const CAU = [
  'Viết mực.',
  'Đã ghi mọi số còn vừa vào ô trống.',
  'Sổ hôm nay: vừa sức. Bắt đầu từ chỗ còn ít ô trống nhất.',
  'Chọn ô trống rồi bấm số. Mỗi hàng, cột, ô vuông lớn có đủ 1 tới 9.',
  'Khoan đã. Số 5 ở đây chưa đúng, xóa nó rồi tính tiếp.',
  'Ô vuông thứ 5 chưa có số 7, và chỉ ô này còn chỗ cho nó.',
  'Hàng, cột và ô vuông quanh đây đã dùng tám số. Chỉ còn số 4.',
  'Ô vuông thứ 9: số 5 chỉ nằm trong hàng 5, nên chỗ khác của hàng 5 không có 5. Ô này chỉ còn đúng một số vừa.',
  'Ô vuông thứ 9: số 5 chỉ nằm trong hàng 5, nên chỗ khác của hàng 5 không có 5. Vậy số 5 trong ô vuông thứ 7 chỉ còn vừa ô này.',
  'Ô vuông thứ 5: hai ô này chỉ có thể là 3 và 7, nên chỗ khác không dùng hai số đó. Vậy số 5 trong ô vuông thứ 7 chỉ còn vừa ô này.',
];
await song(
  [
    [390, 844],
    [320, 568],
    [360, 740],
    [1366, 768],
    [844, 390],
    [932, 430],
    [667, 375],
    [568, 320],
  ],
  2,
  async ([w, h]) => {
    const { c, p, loi } = await mo('so-hoc', w, h, 40),
      kq = await p.evaluate((CAU) => {
        const q = (s) => document.querySelector(s).getBoundingClientRect(),
          so0 = q('#so'),
          ph0 = q('#phim'),
          xau = [];
        let nhay = 0,
          cao = 0;
        for (const t of CAU) {
          if (soHoc.noi) soHoc.noi(t);
          else document.querySelector('#cau').textContent = t;
          const s = q('#so'),
            f = q('#phim'),
            l = q('#loi'),
            g = document.createRange();
          g.selectNodeContents(document.querySelector('#cau'));
          const u = g.getBoundingClientRect();
          nhay = Math.max(
            nhay,
            Math.abs(s.top - so0.top),
            Math.abs(s.left - so0.left),
            Math.abs(s.width - so0.width),
            Math.abs(f.top - ph0.top),
          );
          cao = Math.max(cao, l.height);
          const de = (a, k) =>
            a.left < k.right - 1 && a.right > k.left + 1 && a.top < k.bottom - 1 && a.bottom > k.top + 1;
          if (u.top < l.top - 0.5 || u.bottom > l.bottom + 0.5 || l.top < -0.5)
            xau.push(`lời ${t.length} chữ cái bị cắt (${Math.round(l.top)} tới ${Math.round(l.bottom)})`);
          if (de(l, s)) xau.push(`lời ${t.length} chữ cái đè lên bàn ${Math.round(l.bottom - s.top)}`);
          if (de(l, f)) xau.push(`lời ${t.length} chữ cái đè lên phím`);
        }
        return { nhay, cao, xau };
      }, CAU);
    la(
      `Số Học ${w}×${h}: bàn đứng yên`,
      kq.nhay < 0.5,
      `nhảy ${kq.nhay.toFixed(1)}, lời cao nhất ${Math.round(kq.cao)}`,
    );
    la(`Số Học ${w}×${h}: lời đọc được trọn`, !kq.xau.length, kq.xau.join('; '));
    if (loi.length) la(`Số Học ${w}×${h}: lỗi trang`, false, loi[0]);
    await c.close();
  },
);
{
  const { c, p, loi } = await mo('do-min', 390, 844, 1);
  let dau = 0,
    de = 0;
  for (let v = 0; v < 12; v++) {
    const r = await p.evaluate(async (v) => {
      doMin.kit.stage;
      const m = 1 + (v % 6);
      document.querySelectorAll('.chan').forEach((e) => e.remove());
      doMin.kit.loadStage?.(m);
      const s = doMin.s,
        O = [...document.querySelectorAll('#ban > *')].filter((e) => e.matches('.o, .v'));
      const i = s.mo.findIndex(
        (x, i) => !x && !s.tuong[i] && !s.co[i] && (!s.bom || (!s.bom[i] && !doMin.D.quanh(s, i))),
      );
      if (i < 0) return [0, 0];
      doMin.cham(i);
      const C = [...document.querySelectorAll('.chan')],
        so = O.filter((e) => e.classList.contains('mo') && e.textContent.trim()).map((e) =>
          [
            parseFloat(getComputedStyle(e).getPropertyValue('--x')),
            parseFloat(getComputedStyle(e).getPropertyValue('--y')),
          ].join(),
        ),
        co = parseFloat(getComputedStyle(document.querySelector('#ban')).getPropertyValue('--co'));
      return [
        C.length,
        C.filter((e) =>
          so.includes([Math.floor(parseFloat(e.style.left) / co), Math.floor(parseFloat(e.style.top) / co)].join()),
        ).length,
      ];
    }, v);
    dau += r[0];
    de += r[1];
    if (r[0] || v % 2) {
      await p.reload();
      await p.waitForTimeout(700);
    }
  }
  la(
    'Dò Mìn: dấu chân không nằm trên ô có số',
    dau > 0 && !de && !loi.length,
    `${dau} dấu chân, ${de} dấu đè lên số ${loi[0] ?? ''}`,
  );
  await c.close();
}
await b.close();
console.log(hong.length ? `HỎNG ${hong.length} chỗ` : 'đạt hết');
process.exit(hong.length ? 1 : 0);
