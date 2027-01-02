// node cup.mjs : Cúp Nhà ở bản thử: giá đồng hồ cát, bảng tổng, bảng môn, chơi trò có điểm, mốc vụ mùa, lễ trao cúp.
import { moTrinhDuyet, moGame, song, RA } from './trinhduyet.mjs';
import { mkdirSync } from 'node:fs';
const b = await moTrinhDuyet();
mkdirSync(RA + 'cup', { recursive: true });
await song(
  [
    ['dt', 390, 844],
    ['pc', 1280, 720],
    ['ngang', 844, 390],
  ],
  3,
  async ([ten, w, h]) => {
    const { page: p, loi, dong } = await moGame(b, { w, h, q: '?canh=0' }),
      log = [],
      st = (f, a) => p.evaluate(f, a),
      chup = (t) => p.screenshot({ path: `${RA}cup/${ten}-${t}.jpg`, type: 'jpeg', quality: 84 }),
      chu = () =>
        st(() =>
          document.querySelector('#sheet')?.open
            ? document.querySelector('#sheetBody').innerText.replace(/\s+/g, ' ').slice(0, 260)
            : 'ĐÓNG',
        );
    await st(async () => {
      const { S, R } = trai;
      await trai.dayDu;
      for (let i = 0; i < R.STORY.length; i++) {
        S.story = i;
        S.order = R.STORY[i];
        for (const [g, q] of Object.entries(S.order.need ?? {})) S.bag[g] = q;
        if (S.order.viec) S.viec = S.order.viec[1];
        R.deliver(S);
      }
      trai.applyStage(false);
      S.mo = true;
      R.dungCup(S);
      trai.bay();
      await trai.layCup(true);
      S.cup.dk = Date.now(); // từ tuần 2027-W02 phải ghi tên mới tính điểm
      S.t = 0.3;
    });
    await p.waitForTimeout(1500);
    await chup('trai');
    const at = await st(() => {
      const o = trai.S.do.find((q) => q.k === 'cupnha'),
        [x, z] = trai.R.center(trai.R.ITEMS.cupnha, o);
      return trai.toScreen(x, 0.8, z);
    });
    log.push(`giá ở ${at.map(Math.round)}`);
    await p.mouse.click(...at);
    await p.waitForTimeout(1900);
    await chup('bang');
    log.push('bảng: ' + (await chu()));
    /* bảng phải có đủ mọi trò: nông trại và mười một trò. Trò mới thêm vào luattro.js mà quên ở đây thì hỏng */
    {
      const thieu = await st(() => {
        const co = new Set([...document.querySelectorAll('#sheetBody .mon1')].map((e) => e.dataset.id));
        return ['farm', ...Object.keys(trai.TRO)].filter((id) => !co.has(id));
      });
      if (thieu.length) loi.push(`bảng Cúp thiếu ${thieu.join(', ')}`);
      const n = await st(() => {
        document.querySelector('#sheetBody [data-id=goods_sort]').scrollIntoView({ block: 'center' });
        return ['goods_sort', 'minesweeper', 'fish_shooter'].map((id) =>
          document.querySelector(`#sheetBody [data-id=${id}]`).innerText.replace(/\s+/g, ' '),
        );
      });
      await p.waitForTimeout(200);
      await chup('ngoai');
      log.push('ba trò mới: ' + n.join(' | '));
      await st(() => {
        trai.S.tro.rec.goods_sort = { xong: 4, diem: 1, chuoi: 1 };
        trai.S.cup.mon.goods_sort = { dau: 1, moi: 4, thi: '', van: 4 };
        trai.xemCup();
      });
      await p.waitForTimeout(500);
      if (
        !(await st(() =>
          /4\/10 màn, 80 điểm/.test(
            document.querySelector('#sheetBody [data-id=goods_sort]').innerText.replace(/\s+/g, ' '),
          ),
        ))
      )
        loi.push('Xếp Kệ qua 4 màn mà bảng Cúp không ghi 80 điểm');
      await p.click('#sheetBody [data-id=goods_sort]');
      await p.waitForTimeout(700);
      await chup('xepke');
      if (!/Xếp Kệ.*4\/10 màn, 80 điểm/.test(await chu())) loi.push('bảng riêng của Xếp Kệ sai: ' + (await chu()));
      await st(() => {
        delete trai.S.cup.mon.goods_sort;
        trai.xemCup();
      });
      await p.waitForTimeout(500);
    }
    await p.click('#sheetBody [data-id=farm]');
    await p.waitForTimeout(500);
    await chup('farm');
    await p.click('[data-ve]');
    await p.waitForTimeout(300);
    await p.click('#sheetBody [data-id=screw_jam]');
    await p.waitForTimeout(500);
    await chup('mon');
    log.push('môn: ' + (await chu()).slice(0, 120));
    await p.click('#sheetBody .x');
    await p.waitForTimeout(1300);
    const n0 = await st(() => trai.cupNay.tong.Gryffindor);
    await st(() => {
      trai.S.vu.ngay = 0;
      trai.S.dem = { ...trai.S.dem, don: (trai.S.dem?.don ?? 0) + 17 };
    });
    /* ngày mới, vì cốt truyện ở trên đã dùng hết hạn mức việc nhà nông của ngày */
    await p.waitForTimeout(2600);
    await chup('moc');
    log.push(
      `mốc vụ mùa ${await st(() => trai.S.vu.moc)}, Gryffindor ${n0} -> ${await st(() => trai.cupNay.tong.Gryffindor)}, câu: ${await st(() => document.querySelector('#hint').textContent)}`,
    );
    if (!((await st(() => trai.cupNay.tong.Gryffindor)) > n0)) loi.push('qua mốc vụ mùa mà điểm Nhà không tăng');
    await st(() => {
      trai.S.cup.xem = 'cu';
      trai.S.cup.truoc = { khoa: trai.cupNay.nhat.khoa, mon: 3 };
    });
    await p.waitForTimeout(3000);
    await chup('le');
    log.push('lễ: ' + (await chu()));
    await p.click('#sheetBody .go');
    await p.waitForTimeout(400);
    await st(() => {
      trai.S.t = 0.8;
      trai.view.zoom = 2.1;
    });
    await p.waitForTimeout(1600);
    await chup('dem');
    if (loi.length) process.exitCode = 1;
    console.log(`== ${ten}\n${log.join('\n')}\n${loi.length ? 'LỖI ' + loi.join('\n') : 'sạch lỗi'}`);
    await dong();
  },
);
await b.close();
