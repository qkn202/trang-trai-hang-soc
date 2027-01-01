// node co.mjs : quét nhiều cỡ màn hình, báo ô giao diện đè nhau hoặc tràn ra ngoài, ở bốn chế độ.
import { moTrinhDuyet, moGame, song, RA } from './trinhduyet.mjs';
import { mkdirSync } from 'node:fs';
mkdirSync(RA + 'co', { recursive: true });
const S = [
    [320, 568],
    [360, 640],
    [390, 844],
    [430, 932],
    [472, 490],
    [568, 320],
    [600, 500],
    [667, 375],
    [700, 400],
    [740, 360],
    [759, 900],
    [760, 900],
    [820, 1180],
    [844, 390],
    [932, 430],
    [1024, 768],
    [1280, 800],
    [1920, 1080],
  ],
  b = await moTrinhDuyet(),
  xau = [];
let n = 0;
await song([0, 1, 2], 3, async (k) => {
  const { page: p, loi, dong } = await moGame(b, { w: 390, h: 844, q: '?canh=0' });
  await p.evaluate(() => {
    const T = trai,
      S = T.S;
    for (let i = 0; i < 5; i++) {
      S.story = i;
      S.order = T.R.STORY[i];
      for (const [g, q] of Object.entries(S.order.need ?? {})) S.bag[g] = q;
      if (S.order.viec) S.viec = S.order.viec[1];
      T.R.deliver(S);
    }
    S.gap = true;
    S.kim.molly = 0;
    S.xu = 1230;
    T.applyStage(false);
    T.bay();
  });
  for (const [w, h] of S.filter((_, i) => i % 3 === k)) {
    await p.setViewportSize({ width: w, height: h });
    await p.waitForTimeout(260);
    for (const che of ['thường', 'xây', 'đồng hồ', 'phép']) {
      const o = await p.evaluate(async (che) => {
        const $ = (q) => document.querySelector(q),
          cho = (t) => new Promise((ok) => setTimeout(ok, t));
        trai.xay.close();
        trai.dua.close();
        document.body.classList.remove('phep');
        $('#dongho').hidden = true;
        const H = $('#hint');
        H.textContent = 'Lúa chín rồi! Quét ngón tay qua luống vàng để gặt.';
        H.style.transition = 'none';
        if (che === 'xây') {
          trai.xay.open();
          trai.xay.lay('rao');
        }
        if (che === 'đồng hồ') $('#kimBtn').click();
        if (che === 'phép') {
          trai.S.phep.ngay = 0;
          trai.moPhep();
        }
        await cho(480);
        if (che !== 'phép') H.classList.add('on');
        await cho(30);
        const q = {
            thường: [
              '#date',
              '#xu',
              '#caiDat',
              '#order',
              '#hint',
              '#goods',
              '#tray',
              '#kimBtn',
              '#xay',
              '#dua',
              '#sleep',
            ],
            xây: ['#date', '#xu', '#caiDat', '#hint', '#xongXay', '#tay', '#khay'],
            'đồng hồ': ['.dh', '.dhloi'],
            phép: ['#phepLoi', '#thoiPhep'],
          }[che],
          r = q
            .map((i) => [i, $(i).getBoundingClientRect()])
            .filter(([i, r]) => r.width && getComputedStyle($(i)).opacity !== '0'),
          o = [];
        for (let i = 0; i < r.length; i++) {
          const [a, A] = r[i];
          if (A.left < -1 || A.right > innerWidth + 1 || A.top < -1 || A.bottom > innerHeight + 1) o.push(`${a} tràn`);
          for (let j = i + 1; j < r.length; j++) {
            const [c, B] = r[j],
              x = Math.min(A.right, B.right) - Math.max(A.left, B.left),
              y = Math.min(A.bottom, B.bottom) - Math.max(A.top, B.top);
            if (x > 1 && y > 1) o.push(`${a}+${c} ${Math.round(x)}x${Math.round(y)}`);
          }
        }
        for (const e of document.querySelectorAll(
          'nav button:not([hidden]),#tray b,#tray small,#khay button,#tay button,#order b',
        ))
          if (e.scrollWidth > e.clientWidth + 1 && e.clientWidth)
            o.push(`chữ tràn ở ${e.innerText.slice(0, 18).replace(/\n/g, ' ')}`);
        return o;
      }, che);
      n++;
      if (o.length) xau.push(`${w}x${h} ${che}: ${o.join(', ')}`);
      if (
        o.length ||
        [
          [320, 568],
          [844, 390],
          [820, 1180],
        ].some(([a, c]) => a === w && c === h)
      )
        await p.screenshot({
          path: `${RA}co/${w}x${h}-${['thường', 'xây', 'đồng hồ', 'phép'].indexOf(che)}.jpg`,
          type: 'jpeg',
          quality: 74,
        });
    }
  }
  if (loi.length) xau.push('LỖI ' + loi.join(' | '));
  await dong();
});
console.log(`đã quét ${n} lượt, vướng ${xau.length}\n${xau.join('\n')}`);
await b.close();
