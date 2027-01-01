// node chamnguoi.mjs : chạm thẳng vào đầu, ngực, chân của cả mười một người giữ trò, bác Molly thì ra tờ đơn (không qua
// bong bóng mời) thì phải hiện đúng lời mời của trò người đó; riêng bác Arthur thử ở cạnh xe và ở xa xe, lúc xe chưa
// sửa và đã sửa. Chạm xe bay vẫn ra bảng sửa xe.
import { moTrinhDuyet, moGame, RA, song } from './trinhduyet.mjs';
import { TRO } from '../src/luattro.js';
const b = await moTrinhDuyet(),
  hong = [];
await song(
  [
    ['dt', 390, 844],
    ['pc', 1366, 768],
  ],
  2,
  async ([ten, w, h]) => {
    const { page: p, loi, dong } = await moGame(b, { w, h });
    p.setDefaultTimeout(9000);
    await p.evaluate(async () => {
      const q = window.trai,
        S = q.S;
      S.gap = true;
      S.mo = true;
      for (const k in S.kim) S.kim[k] = 0;
      S.stage = 4;
      S.t = 0.4;
      S.cuoi = { b: 1, tu: 1, gop: {} };
      S.story = 16;
      S.order = { ...S.order, need: { banhbi: 90 } };
      q.applyStage(false);
      await q.dayDu;
      await q.dangDu;
      q.step(3);
    });
    /* đặt người vào chỗ thử, đưa máy quay tới, dẹp những người khác ra xa để chỉ còn người này dưới ngón tay */
    const dat = (ai, at) =>
      p.evaluate(
        ([ai, at]) => {
          const q = window.trai,
            f = q.folk;
          document.querySelector('#sheet').open && document.querySelector('#sheet').close();
          for (const g of f.all)
            if (g.ten !== ai && g.ten !== 'molly') {
              g.way = null;
              g.sh = { k: 'nha', t: 99 };
              g.x = 14;
              g.z = 14;
            }
          q.vatNho.meo.x = 14;
          q.vatNho.meo.z = 14;
          /* chú mèo đi dạo tới sát chân thì cú chạm là của mèo */
          const g = f.by[ai];
          g.way = null;
          g.sh = { k: 'nha', t: 99 };
          [g.x, g.z] = at ?? [q.SPOT.arthur.x, q.SPOT.arthur.z];
          q.view.film = null;
          q.view.zoom = 1.3;
          q.view.pan.set(g.x - q.view.t.x, 0, g.z - q.view.t.z);
          q.step(2);
          const [x, y] = q.toScreen(...f.dau(ai)),
            [cx, cy] = q.toScreen(g.x, 0, g.z);
          return [
            ['đầu', 0.16],
            ['ngực', 0.5],
            ['chân', 0.86],
          ].map(([n, k]) => [
            n,
            x + (cx - x) * k,
            y + (cy - y) * k,
            document.elementFromPoint(x + (cx - x) * k, y + (cy - y) * k)?.id,
          ]);
        },
        [ai, at],
      );
    const bam = async (x, y) => {
      await p.mouse.click(x, y);
      await p.waitForTimeout(260);
      return p.evaluate(() => {
        const s = document.querySelector('#sheet'),
          t = s.open
            ? (s.querySelector('.moi ~ h2')?.textContent ?? `bảng ${s.querySelector('h2')?.textContent}`)
            : 'không hiện gì';
        if (s.open) s.close();
        return t;
      });
    };
    const thu = async (id, nhan, at) => {
      const ai = TRO[id].ai,
        kq = [];
      for (const [n] of [['đầu'], ['ngực'], ['chân']]) {
        const [, x, y, tren] = (await dat(ai, at)).find((c) => c[0] === n);
        if (tren !== 'view') {
          kq.push(`${n}: bị ${tren} che`);
          hong.push(`${ten} ${ai} ${nhan} ${n}: chỗ thử bị ${tren} che`);
          continue;
        }
        const t = await bam(x, y);
        kq.push(`${n}: ${t}`);
        if (t !== TRO[id].ten) hong.push(`${ten} chạm ${n} ${ai} ${nhan}: ${t}, đáng lẽ ${TRO[id].ten}`);
      }
      console.log(ten, ai.padEnd(8), nhan.padEnd(22), kq.join(' | '));
    };
    const TRONG = [0.6, -5.4]; // khoảng sân trống trước cầu
    for (const id of Object.keys(TRO)) if (TRO[id].ai !== 'arthur') await thu(id, 'giữa sân', TRONG);
    /* Harry và Luna chưa bày trò thì chạm vào chỉ chào, không mở bảng */
    await p.evaluate(() => {
      window.trai.S.story = 9;
    });
    for (const ai of ['harry', 'luna']) {
      const [, x, y] = (await dat(ai, TRONG)).find((c) => c[0] === 'ngực'),
        t = await bam(x, y);
      console.log(ten, ai.padEnd(8), 'chưa mở trò:', t);
      if (t !== 'không hiện gì') hong.push(`${ten} chạm ${ai} lúc chưa mở trò: ${t}`);
    }
    await p.evaluate(() => {
      window.trai.S.story = 16;
    });
    {
      const [, x, y] = (await dat('molly', TRONG)).find((c) => c[0] === 'ngực'),
        t = await bam(x, y);
      console.log(ten, 'molly   ', t);
      if (t !== 'bảng Bác Molly') hong.push(`${ten} chạm bác Molly: ${t}, đáng lẽ tờ đơn`);
    }
    for (const sua of [false, true]) {
      await p.evaluate((v) => {
        window.trai.S.mill = v;
      }, sua);
      const x = sua ? 'xe đã sửa' : 'xe chưa sửa';
      await thu('screw_jam', `cạnh xe, ${x}`);
      await thu('screw_jam', `xa xe, ${x}`, TRONG);
    }
    /* bác đi vắng khỏi chỗ đậu xe: chạm xe vẫn là chuyện của xe */
    await p.evaluate(() => {
      window.trai.S.mill = false;
    });
    await dat('arthur', TRONG);
    const xe = await p.evaluate(() => {
      const q = window.trai;
      q.view.pan.set(q.SPOT.xe.x - q.view.t.x, 0, q.SPOT.xe.z - q.view.t.z);
      q.step(1);
      return q.toScreen(q.SPOT.xe.x, 0.8, q.SPOT.xe.z);
    });
    const t = await bam(...xe);
    console.log(ten, 'xe bay  ', t);
    if (t !== 'bảng Sửa xe bay') hong.push(`${ten} chạm xe bay: ${t}`);
    /* bác đứng ngay cạnh xe thì chạm vào thân xe vẫn là chuyện của xe */
    await dat('arthur');
    const xe2 = await bam(
      ...(await p.evaluate(() => {
        const q = window.trai;
        return q.toScreen(q.SPOT.xe.x - 0.3, 0.6, q.SPOT.xe.z);
      })),
    );
    console.log(ten, 'xe bay, có bác đứng cạnh  ', xe2);
    if (xe2 !== 'bảng Sửa xe bay') hong.push(`${ten} chạm xe lúc bác đứng cạnh: ${xe2}`);
    /* có người đứng trước nhà thì chạm mái nhà vẫn ra đơn hàng */
    await dat('percy', TRONG);
    const nha = await bam(
      ...(await p.evaluate(() => {
        const q = window.trai;
        return q.toScreen(q.SPOT.nha.x + 1.2, 3.4, q.SPOT.nha.z + 1.4);
      })),
    );
    console.log(ten, 'mái nhà  ', nha);
    if (!nha.startsWith('bảng ')) hong.push(`${ten} chạm mái nhà: ${nha}`);
    await dat('arthur');
    await p.screenshot({ path: `${RA}chamnguoi-${ten}.jpg`, type: 'jpeg', quality: 84 });
    hong.push(...loi.map((l) => `${ten} ${l}`));
    await dong();
  },
);
await b.close();
console.log(hong.length ? `HỎNG\n${hong.join('\n')}` : 'sạch');
process.exit(hong.length ? 1 : 0);
