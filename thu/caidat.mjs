// node caidat.mjs : bảng Cài đặt trên bốn khổ màn hình, cỡ chữ, giảm chuyển động, độ nét, âm lượng; rồi chơi cả vòng
// gieo tưới gặt chỉ bằng bàn phím.
import { moTrinhDuyet, moGame, song, RA } from './trinhduyet.mjs';
let sai = 0;
const dung = (dk, ten) => {
    if (!dk) {
      sai++;
      console.log('SAI', ten);
    }
  },
  br = await moTrinhDuyet();
await song(
  [
    ['dt', 390, 844],
    ['nho', 360, 640],
    ['pc', 1280, 720],
    ['ngang', 844, 390],
    ['phim', 1280, 720],
  ],
  4,
  async ([k, w, h]) => {
    const { page: p, loi, dong } = await moGame(br, { w, h, dpr: 1 }),
      chup = (n) => p.screenshot({ path: `${RA}cd-${k}-${n}.jpg`, type: 'jpeg', quality: 80 });
    await p.evaluate(() => {
      const T = window.trai;
      T.S.t = 0.4;
      T.S.gap = true;
      T.S.mo = true;
      T.S.weather = T.S.next = 'nang';
      T.step(20);
    });
    if (k !== 'phim') {
      await p.click('#caiDat');
      await p.waitForTimeout(300);
      await chup('1');
      const tran = () =>
        p.evaluate(() => {
          const b = document.querySelector('#sheet'),
            r = b.getBoundingClientRect();
          return (
            b.scrollWidth <= b.clientWidth + 1 &&
            r.left >= -1 &&
            r.right <= innerWidth + 1 &&
            [...b.querySelectorAll('button,input[type=range],label')].every((e) => {
              const q = e.getBoundingClientRect();
              return q.width === 0 || (q.height >= 40 && q.right <= r.right + 1);
            })
          );
        });
      dung(await tran(), `${k} bảng vừa khung`);
      for (const v of ['1', '2']) {
        await p.click(`[data-cd=chu][data-v="${v}"]`);
        await p.waitForTimeout(80);
        dung(await tran(), `${k} chữ cỡ ${v} vừa khung`);
      }
      await chup('2chu');
      await p.click('[data-cd=dong][data-v=it]');
      dung(await p.evaluate(() => document.documentElement.classList.contains('itDong')), `${k} giảm chuyển động`);
      await p.click('[data-cd=hinh][data-v=nhe]');
      dung(await p.evaluate(() => window.trai.gl.getPixelRatio() <= 1.15), `${k} nhẹ máy`);
      await p.evaluate(() => {
        const a = document.querySelector('[data-am=nhac]');
        a.value = 0;
        a.dispatchEvent(new Event('input'));
      });
      dung(
        await p.evaluate(
          () => window.trai.snd.muc === 1 && window.trai.snd.to('nhac') === 0 && window.trai.snd.to('tieng') === 1,
        ),
        `${k} tắt nhạc còn tiếng`,
      );
      await p.evaluate(() => {
        for (const [n, v] of [
          ['tieng', 0],
          ['nhac', 40],
        ]) {
          const a = document.querySelector(`[data-am=${n}]`);
          a.value = v;
          a.dispatchEvent(new Event('input'));
        }
      });
      dung(
        await p.evaluate(
          () =>
            window.trai.snd.muc === 2 &&
            window.trai.snd.to('tieng') === 0 &&
            Math.abs(window.trai.snd.to('nhac') - 0.4) < 0.01,
        ),
        `${k} chỉ còn nhạc`,
      );
      await p.click('#sheetBody .x');
      await p.evaluate(() => {
        window.trai.nhac('Chữ cỡ rất lớn cũng phải nằm gọn trong màn hình này.', 5);
        window.trai.step(3);
      });
      await p.waitForTimeout(200);
      await chup('3lon');
      dung(
        await p.evaluate(() => {
          const r = document.querySelector('#hint').getBoundingClientRect();
          return r.left >= 0 && r.right <= innerWidth;
        }),
        `${k} lời nhắc cỡ lớn`,
      );
      await p.reload();
      await p.waitForFunction('window.trai?.S && document.querySelector("#boot").classList.contains("gone")', null, {
        timeout: 25000,
      });
      dung(
        await p.evaluate(
          () =>
            window.trai.CD.chu === 2 &&
            window.trai.gl.getPixelRatio() <= 1.15 &&
            document.documentElement.classList.contains('chuRatTo'),
        ),
        `${k} nhớ lựa chọn`,
      );
    } else {
      const o = () =>
          p.evaluate(() => {
            const T = window.trai;
            T.step(2);
            return {
              i: T.chonO,
              chu: document.querySelector('#tieuDiem').hidden ? '' : document.querySelector('#tieuDiem').innerText,
              P: T.S.plots.map((q) => [q.crop, q.g >= 1, q.wet > 0.35]),
              lua: T.S.bag.lua,
              loi: T.S.stats.harvests,
            };
          }),
        bam = async (...L) => {
          for (const q of L) {
            await p.keyboard.press(q);
            await p.evaluate(() => window.trai.step(2));
          }
        };
      const a = await o();
      await bam('ArrowDown');
      let b = await o();
      dung(b.i >= 0 && b.chu.length > 5, `mũi tên chọn luống ${b.chu}`);
      await chup('1phim');
      const thay = new Set();
      for (const q of [
        'ArrowUp',
        'ArrowUp',
        'ArrowUp',
        'ArrowLeft',
        'ArrowLeft',
        'ArrowDown',
        'ArrowRight',
        'ArrowDown',
        'ArrowDown',
        'ArrowLeft',
      ]) {
        await bam(q);
        thay.add((await o()).i);
      }
      dung(thay.size >= 4, `mũi tên đi khắp ruộng: ${[...thay]}`);
      for (let i = 0; i < 6; i++) {
        for (let q = 0; q < 14 && (await o()).i !== i; q++) {
          const T = await p.evaluate((n) => {
            const T = window.trai,
              f = T.field.plots,
              a = T.toScreen(f[T.chonO].x, 0.3, f[T.chonO].z),
              b = T.toScreen(f[n].x, 0.3, f[n].z);
            return [b[0] - a[0], b[1] - a[1]];
          }, i);
          await bam(
            Math.abs(T[0]) > Math.abs(T[1])
              ? T[0] > 0
                ? 'ArrowRight'
                : 'ArrowLeft'
              : T[1] > 0
                ? 'ArrowDown'
                : 'ArrowUp',
          );
        }
        for (let q = 0; q < 3; q++) await bam('Enter');
      }
      await p.waitForTimeout(900);
      b = await o();
      dung(
        b.loi > a.loi && b.P.every(([c, , uot]) => c && uot),
        `gặt, gieo, tưới bằng bàn phím ${JSON.stringify(b.P)}`,
      );
      await bam('Escape');
      dung((await o()).i === -1, 'Esc bỏ chọn');
      await bam('c');
      dung(await p.evaluate(() => document.querySelector('#sheet').open), 'phím C mở cài đặt');
      await p.waitForTimeout(250);
      await chup('2phim');
    }
    dung(!loi.length, `${k} lỗi: ${loi.join(' ')}`);
    await dong();
  },
);
await br.close();
console.log(sai ? `${sai} chỗ sai` : 'sạch');
