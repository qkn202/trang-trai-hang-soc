// node dethi.mjs [luat|trang] : luật tuần của Cúp Nhà (10 màn mỗi trò, 4 trò cao nhất) và Đề thi tuần cho trò đã xong
// 150 màn.
import * as C from '../src/cup.js';
import * as L from '../src/luattro.js';
import * as R from '../src/rules.js';
import { kiem } from '../src/kiem.js';
import { bangMon, chenhLech, soGop, tongCup, vanNhieuNhat } from '../may-chu/cupnha.js';
const PHAN = process.argv[2] ?? 'ca',
  hong = [],
  dung = (ok, t, x = '') => {
    if (!ok) hong.push(`${t} ${typeof x === 'string' ? x : JSON.stringify(x)}`);
  };
const T = Date.UTC(2026, 11, 29, 5),
  TUAN = 7 * 864e5,
  K = C.chuKy(T).khoa,
  sao = structuredClone;
const trai = (xong = {}) => {
  const s = R.newGame(3);
  s.that = { ngay: R.ngayThat(T) };
  s.tro = {
    rec: Object.fromEntries(Object.entries(xong).map(([k, n]) => [k, { xong: n, diem: 0, chuoi: 1 }])),
    ngay: 0,
    qua: 0,
    moi: false,
    ky: [],
  };
  return s;
};
/** Thắng một ván như PhongTro làm: ghi màn rồi ghi cúp. */
const an = (s, id, man, sao3 = 3, ms = T, thi = false) => {
  const k = L.thang(s, id, man, 100, 1, R, sao3);
  return C.ghiCup(s, id, man, k.moi, ms, thi ? { khoa: thi === true ? C.chuKy(ms).khoa : thi, sao: k.sao } : null);
};

if (PHAN !== 'trang') {
  {
    const s = trai({ pvz: 20 });
    let d = 0;
    for (let m = 21; m <= 33; m++) d += an(s, 'pvz', m);
    const p = C.phanCua(s, 'pvz', T);
    dung(p.man === 10 && p.diem === 250 && d === 250 && p.van === 13, 'mỗi trò tính 10 màn', p);
    dung(an(s, 'pvz', 5) === 0 && C.phanCua(s, 'pvz', T).van === 14, 'màn cũ không có điểm khi chưa xong 150');
    dung(!C.deCua(s, 'pvz', T).length, 'chưa xong 150 thì chưa có đề');
  }
  {
    const s = trai({ pvz: 10, blocks: 60, sudoku: 90, spot_diff: 0, screw_jam: 45 });
    for (const id of Object.keys(s.tro.rec)) {
      const x = s.tro.rec[id].xong;
      for (let m = x + 1; m <= x + 6; m++) an(s, id, m);
    }
    const g = C.gopNha(s, T);
    dung(
      Object.keys(g.mon).length === 4 && !g.mon.spot_diff && g.tong === 210 + 180 + 180 + 125,
      'cộng bốn trò cao nhất',
      g,
    );
    C.tinhVu(s, T);
    (s.dem ??= {}).don = (s.dem.don ?? 0) + 17;
    C.tinhVu(s, T);
    const f = C.gopNha(s, T);
    dung(
      f.mon.farm > 0 && Object.keys(f.mon).length === 5 && f.tong === g.tong + f.mon.farm,
      'nông trại tính riêng',
      f,
    );
  }
  /* mức tối đa mỗi người: cộng cho Nhà đúng 1.000, bảng từng trò vẫn giữ điểm thật, chơi thêm không làm tổng tụt */
  {
    const ds = ['pvz', 'blocks', 'sudoku', 'spot_diff', 'screw_jam'],
      s = trai(Object.fromEntries(ds.map((k) => [k, 150])));
    let truoc = 0,
      tut = 0;
    for (let i = 0; i < 10; i++)
      for (const id of ds) {
        an(s, id, C.deCua(s, id, T)[i].man, 3, T, true);
        const g = C.gopNha(s, T);
        if (g.tong < truoc) tut += 1;
        truoc = g.tong;
        dung(
          Object.values(g.mon).reduce((a, b) => a + b, 0) === g.tong &&
            Object.values(g.mon).every((n) => Number.isInteger(n) && n > 0),
          'các môn phải cộng đúng bằng tổng',
          g,
        );
      }
    const g = C.gopNha(s, T);
    dung(
      C.TRAN === 1000 &&
        g.tong === 1000 &&
        Object.keys(g.mon).length === 4 &&
        Object.values(g.mon).every((n) => n === 250) &&
        !tut,
      'mỗi người góp nhiều nhất 1.000',
      g,
    );
    const c = C.choMayChu(s, T).cupTuan;
    dung(ds.every((k) => c.mon[k].diem === 350) && c.gop.tong === 1000, 'bảng từng trò giữ điểm thật', c);
    const v = C.gopTu([['farm', 300], ...ds.slice(0, 4).map((k) => [k, 350])]);
    dung(
      v.mon.farm === 176 && v.tong === 1000 && ds.slice(0, 4).every((k) => v.mon[k] === 206),
      'ví dụ trong CUP-NHA.md',
      v,
    );
    dung(
      C.gopTu([
        ['pvz', 340],
        ['blocks', 340],
        ['sudoku', 320],
      ]).tong === 1000 && C.gopTu([['pvz', 40]]).mon.pvz === 40,
      'chưa quá trần thì giữ nguyên',
    );
  }
  {
    const s = trai({ blocks: 150 }),
      de = C.deCua(s, 'blocks', T).map((q) => q.man);
    dung(
      de.length === 10 && de.every((m, i) => m >= 101 + i * 5 && m <= 105 + i * 5),
      'đề mười màn, mỗi quãng năm màn một',
      de,
    );
    dung(String(C.deThi(K, 'blocks')) === String(de), 'ai cũng cùng một đề');
    dung(
      String(C.deThi(C.chuKy(T + TUAN).khoa, 'blocks')) !== String(de) && String(C.deThi(K, 'pvz')) !== String(de),
      'tuần khác, trò khác thì đề khác',
    );
    dung(
      an(s, 'blocks', de[0], 1, T, true) === 20 &&
        an(s, 'blocks', de[0], 3, T, true) === 15 &&
        an(s, 'blocks', de[0], 2, T, true) === 0,
      'một sao 20, đủ ba sao thêm 15, thi lại kém hơn thì giữ',
    );
    dung(an(s, 'blocks', de[1], 3, T) === 0, 'chơi lại thường không phải thi');
    dung(an(s, 'blocks', de[1], 3, T, '2026-W01') === 0, 'đề tuần khác không tính');
    const la = Array.from({ length: 50 }, (_, i) => 101 + i).find((m) => !de.includes(m));
    dung(an(s, 'blocks', la, 3, T, true) === 0, 'màn ngoài đề không tính');
    for (const m of de) an(s, 'blocks', m, 3, T, true);
    const p = C.phanCua(s, 'blocks', T);
    dung(p.man === 10 && p.diem === 350, 'đủ đề được 350', p);
    C.soCup(s, T + TUAN);
    dung(
      C.phanCua(s, 'blocks', T + TUAN).diem === 0 &&
        C.deCua(s, 'blocks', T + TUAN).every((q) => !q.sao) &&
        s.cup.tuan === 1,
      'tuần mới làm lại từ đầu',
      s.cup,
    );
  }
  {
    const s = trai({ sudoku: 147 });
    for (const m of [148, 149, 150]) an(s, 'sudoku', m);
    const de = C.deCua(s, 'sudoku', T);
    dung(de.length === 7, 'xong 150 giữa tuần thì đề còn 7 màn', de.length);
    for (const q of de) an(s, 'sudoku', q.man, 3, T, true);
    dung(
      C.phanCua(s, 'sudoku', T).man === 10 && C.phanCua(s, 'sudoku', T).diem === 350,
      'không vượt 10 màn',
      C.phanCua(s, 'sudoku', T),
    );
  }
  /* mười một trò đều là môn thi: màn mới, đề thi, phần góp cho Nhà, bảng của máy chủ và máy soi bản lưu đều nhận */
  dung(C.MON.length === 12 && L.DS.every((id) => C.MON.includes(id)), 'mọi trò phải là một môn', C.MON);
  for (const id of ['goods_sort', 'minesweeper', 'fish_shooter']) {
    {
      const s = trai({ [id]: 45 }),
        cu = sao(s);
      let d = 0;
      for (let m = 46; m <= 48; m++) d += an(s, id, m);
      dung(
        d === 90 && C.gopNha(s, T).mon[id] === 90 && C.vanNhieu(s, T).id === id && C.vanNhieu(s, T).van === 3,
        `${id}: ba màn mới được 90 điểm`,
        C.gopNha(s, T),
      );
      dung(!C.kiemCup(cu, s, T).length, `${id}: máy soi phải nhận`, C.kiemCup(cu, s, T));
      const g = soGop({ cupTuan: C.choMayChu(s, T).cupTuan }, { uid: 1, ten: 'A', nha: 'Ravenclaw' }),
        b = tongCup([g], K);
      dung(
        b.houses.Ravenclaw === 90 &&
          b.disciplines[id].Ravenclaw === 90 &&
          bangMon([g], K, id)[0]?.weeklyScore === 90 &&
          !(id in C.choMayChu(s, T).bonusArcade),
        `${id}: máy chủ cộng đúng`,
        b,
      );
    }
    {
      const s = trai({ [id]: 150 }),
        de = C.deCua(s, id, T);
      dung(
        de.length === 10 && an(s, id, de[0].man, 3, T, true) === 35 && C.gopNha(s, T).tong === 35,
        `${id}: đề thi có điểm`,
      );
    }
  }
  {
    const gio = C.chuKy(T).den + 60_000,
      s = trai({ blocks: 150 });
    dung(
      C.chuKy(gio).pha === 'nghi' && an(s, 'blocks', C.deCua(s, 'blocks', gio)[0].man, 3, gio, true) === 0,
      'giờ chốt điểm không ghi',
    );
  }
  {
    const s = trai({ pvz: 40, blocks: 5 });
    s.cup = {
      khoa: K,
      mon: { pvz: { man: 23, diem: 640, van: 30 }, blocks: { man: 3, diem: 60, van: 3 } },
      tuan: 2,
      xem: '',
    };
    const a = C.phanCua(s, 'pvz', T),
      b = C.phanCua(s, 'blocks', T);
    dung(a.man === 10 && a.dau === 18 && b.man === 3 && b.diem === 60 && b.van === 3, 'sổ tuần kiểu cũ đọc được', [
      a,
      b,
    ]);
  }
  {
    const s = trai({ pvz: 30 });
    s.tro.rec.pvz.do = { man: 5, d: 'ab', ms: 1, thi: K };
    dung(
      L.doHop(s.tro.rec.pvz, s.tro.rec.pvz.do) && !L.doHop(s.tro.rec.pvz, { ...s.tro.rec.pvz.do, thi: 'x' }),
      'ván dở của đề có tuần',
    );
  }
  /* Máy chủ: chơi thật thì qua, sửa sổ thì bị giữ. */
  const G = 36e5,
    a = trai({ pvz: 20, blocks: 150 });
  a.luc = T;
  C.soCup(a, T);
  const ma = (s, van = null) => kiem(a, s, T, T + G, van).loi,
    moi = (f) => {
      const s = sao(a);
      f(s);
      return s;
    },
    de = C.deCua(a, 'blocks', T);
  const that = moi((s) => {
    for (let m = 21; m <= 24; m++) an(s, 'pvz', m);
    an(s, 'blocks', de[0].man, 1, T, true);
    an(s, 'blocks', de[1].man, 3, T, true);
  });
  dung(!ma(that).length, 'chơi thật phải qua', ma(that));
  dung(
    ma(that, { pvz: 4, blocks: 1 }).includes('ve-blocks') && !ma(that, { pvz: 4, blocks: 2 }).length,
    'màn thi phải có vé ván chơi',
    ma(that, { pvz: 4, blocks: 1 }),
  );
  const GIAN = {
    'khai màn chưa qua': [
      (s) => {
        s.cup.mon.pvz = { dau: 21, moi: 5, thi: '', van: 5 };
      },
      'cup-moi',
    ],
    'khai màn đã qua từ tuần trước': [
      (s) => {
        L.thang(s, 'pvz', 21, 1, 1, R, 1);
        s.cup.mon.pvz = { dau: 20, moi: 1, thi: '', van: 1 };
      },
      'cup-moi',
    ],
    'khai màn cao điểm': [
      (s) => {
        L.thang(s, 'pvz', 21, 1, 1, R, 1);
        s.cup.mon.pvz = { dau: 90, moi: 1, thi: '', van: 1 };
      },
      'cup-moi',
    ],
    'quá 10 màn': [
      (s) => {
        s.cup.mon.blocks = { dau: 0, moi: 0, thi: '33333333333', van: 11 };
      },
      'cup',
    ],
    'thi khi chưa xong 150': [
      (s) => {
        s.cup.mon.pvz = { dau: 0, moi: 0, thi: '3000000000', van: 1 };
      },
      'cup-thi',
    ],
    'sao thi lạ': [
      (s) => {
        s.cup.mon.blocks = { dau: 0, moi: 0, thi: '9000000000', van: 1 };
      },
      'cup',
    ],
    'tuần sau': [
      (s) => {
        s.cup.khoa = '2027-W09';
      },
      'cup',
    ],
    'trò lạ': [
      (s) => {
        s.cup.mon.abc = { dau: 0, moi: 0, thi: '', van: 0 };
      },
      'cup',
    ],
  };
  for (const [t, [f, m]] of Object.entries(GIAN)) dung(ma(moi(f)).includes(m), `phải giữ: ${t}`, ma(moi(f)));
  {
    const b = sao(that);
    b.cup.mon.blocks.thi = '1000000000';
    dung(kiem(that, b, T, T + G).loi.includes('cup-thi'), 'sao thi không lùi', kiem(that, b, T, T + G).loi);
  }
  {
    const s = moi((q) => {
      for (const d of de) an(q, 'blocks', d.man, 3, T, true);
    });
    dung(
      kiem(a, s, T, T + 5000).loi.includes('man-blocks'),
      'mười màn thi trong năm giây',
      kiem(a, s, T, T + 5000).loi,
    );
  }
  {
    const g = C.choMayChu(that, T).cupTuan;
    dung(
      g.khoa === K && g.mon.pvz.man === 4 && g.mon.pvz.diem === 100 && g.mon.blocks.diem === 55 && g.gop.tong === 155,
      'ô cho máy chủ',
      g,
    );
    const q = C.cupThu(that, T);
    dung(C.NHA4.reduce((n, h) => n + q.tong[h], 0) === q.lien[0].diem + q.lien[1].diem, 'tổng hai liên minh');
  }
  {
    // máy chủ cộng dồn từng lần lưu phải bằng tính lại từ đầu, kể cả khi một trò bị đẩy khỏi bốn trò cao nhất hoặc đổi
    // nhà giữa tuần
    const goi = (s) => JSON.stringify(C.choMayChu(s, T)),
      P = [
        ['a', 'Gryffindor'],
        ['b', 'Slytherin'],
        ['c', 'Slytherin'],
      ].map(([uid, nha], i) => ({
        uid,
        ten: uid,
        nha,
        s: trai(
          i === 1
            ? { pvz: 100, blocks: 120, sudoku: 100, screw_jam: 100, spot_diff: 150 }
            : { pvz: 3 + i, blocks: 20, sudoku: 45, screw_jam: 100, spot_diff: 150 },
        ),
        so: null,
      })),
      don = {};
    for (let v = 0; v < 60; v++)
      for (const p of P) {
        const id = ['pvz', 'blocks', 'sudoku', 'screw_jam', 'spot_diff'][(v + P.indexOf(p)) % 5];
        if (id === 'spot_diff') {
          const q = C.deCua(p.s, id, T).find((x) => !x.sao);
          if (q) an(p.s, id, q.man, 1 + (v % 3), T, true);
        } else an(p.s, id, p.s.tro.rec[id].xong + 1);
        if (v === 30 && p.uid === 'c') p.nha = 'Ravenclaw';
        const m = soGop(goi(p.s), p, p.so);
        for (const [h, o] of Object.entries(chenhLech(p.so, m)))
          for (const [k, d] of Object.entries(o)) (don[h] ??= {})[k] = (don[h][k] ?? 0) + d;
        p.so = m;
      }
    const t = tongCup(
      P.map((p) => p.so),
      K,
    );
    let lech = 0;
    for (const h of C.NHA4) for (const id of C.MON) lech += Math.abs((don[h]?.[id] ?? 0) - t.disciplines[id][h]);
    dung(!lech && t.houses.Gryffindor > 0, 'cộng dồn khác tính lại', [don, t]);
    dung(
      P[1].so &&
        Object.values(P[1].so.gop).reduce((n, d) => n + d, 0) === 1000 &&
        Object.values(P[1].so.mon).reduce((n, m) => n + m.diem, 0) > 1000,
      'người chạm trần trong bài cộng dồn',
      P[1].so,
    );
    dung(!t.houses.Ravenclaw && P[2].so.nha === 'Slytherin', 'đổi nhà giữa tuần vẫn góp cho nhà cũ', t.houses);
    dung(
      Object.keys(P[0].so.gop).length === 4 &&
        bangMon(
          P.map((p) => p.so),
          K,
          'pvz',
        ).length === 3,
      'bảng môn có đủ tên',
    );
    dung(vanNhieuNhat(P[0].so).van >= 10, 'số ván xét thưởng', vanNhieuNhat(P[0].so));
    dung(soGop(goi(P[0].s), { ...P[0], nghi: true }) === null, 'trại bị giữ không có điểm');
  }
}

if (PHAN !== 'luat') {
  const { RA, moGame, moTrinhDuyet, song } = await import('./trinhduyet.mjs'),
    b = await moTrinhDuyet();
  await song(
    [
      ['dt', 390, 844],
      ['nho', 320, 568],
      ['ngang', 844, 390],
      ['pc', 1280, 760],
    ],
    2,
    async ([ten, w, h]) => {
      const { page: p, loi, dong } = await moGame(b, { w, h, q: '?canh=0' }),
        chup = (t) => p.screenshot({ path: `${RA}dethi-${ten}-${t}.png` }),
        chu = () => p.evaluate(() => document.querySelector('#sheetBody').innerText.replace(/\s+/g, ' '));
      await p.evaluate(async () => {
        const { S, R } = trai;
        await trai.dayDu;
        S.gap = true;
        S.mo = true;
        for (const k in S.kim) S.kim[k] = 0;
        S.story = R.STORY.length;
        S.cuoi ??= { b: 1, tu: 1, gop: {} };
        S.tro = {
          rec: { blocks: { xong: 150, diem: 1, chuoi: 1, sao: '1'.repeat(150) }, pvz: { xong: 20, diem: 1, chuoi: 1 } },
          ngay: 0,
          qua: 0,
          moi: false,
          ky: [],
        };
        delete S.cup;
        R.dungCup(S);
        trai.applyStage(false);
        await trai.layCup(true);
        S.cup.dk = Date.now(); // từ tuần 2027-W02 phải ghi tên mới tính điểm
        trai.tro.moi('blocks');
      });
      await p.waitForSelector('#sheetBody .deThi');
      await p.waitForTimeout(400);
      await chup('moi');
      let t = await chu();
      dung(/Đề thi tuần, 0 trên 10 màn/.test(t) && /Vào màn thi 1/.test(t), `${ten}: bảng mời`, t.slice(0, 300));
      dung(
        await p.evaluate(() => {
          const d = document.querySelector('#sheet');
          return d.scrollWidth <= d.clientWidth + 1;
        }),
        `${ten}: bảng tràn ngang`,
      );
      await p.click('#sheetBody .go');
      await p.waitForSelector('#tro.xong');
      const f = () => p.frames().find((x) => x.url().includes('tro/sinh-vat'));
      await f().waitForFunction('window.sinhVat?.engine');
      await p.waitForTimeout(700);
      dung(
        /Đề thi tuần, màn 1 trên 10/.test(await p.textContent('#tro header small')),
        `${ten}: đầu khung`,
        await p.textContent('#tro header small'),
      );
      const g1 = await f().evaluate('JSON.stringify(sinhVat.engine.grid)');
      /* chơi dở, về trại rồi vào lại thì đúng bàn thi đó */
      await f().evaluate(() => {
        const d = sinhVat.doi();
        sinhVat.bam(d[0]);
        sinhVat.bam(d[1]);
      });
      await p.waitForTimeout(700);
      await p.click('#tro [data-k=ve]');
      await p.waitForTimeout(700);
      const dv = await p.evaluate(() => trai.S.tro.rec.blocks.do);
      dung(/^\d{4}-W\d\d$/.test(dv?.thi ?? ''), `${ten}: ván dở của đề`, dv?.thi);
      await p.evaluate(() => trai.tro.moi('blocks'));
      await p.waitForTimeout(300);
      t = await chu();
      dung(/Chơi tiếp ván dở/.test(t), `${ten}: nút chơi tiếp`, t.slice(0, 200));
      await p.click('#sheetBody .go');
      await p.waitForSelector('#tro.xong');
      await f().waitForFunction('window.sinhVat?.engine');
      await p.waitForTimeout(700);
      dung(
        /màn 1 trên 10/.test(await p.textContent('#tro header small')) &&
          (await f().evaluate('sinhVat.engine.matchedPairs')) === 1,
        `${ten}: mở lại ván dở`,
        await p.textContent('#tro header small'),
      );
      await f().evaluate(() => sinhVat.kit.win({ score: 900, combo: 3, sao: [true, true] }));
      await p.waitForTimeout(1500);
      await chup('thang');
      const the = await f().evaluate(() => document.querySelector('.hsk-card').innerText.replace(/\s+/g, ' '));
      dung(
        /Xong màn thi 1/.test(the) && /Thêm 35 điểm Cúp/.test(the) && /Màn thi 2/.test(the),
        `${ten}: thẻ thắng`,
        the,
      );
      await f().evaluate(() => document.querySelector('.hsk-actions .hsk-btn').click());
      await p.waitForTimeout(700);
      dung(
        /màn 2 trên 10/.test(await p.textContent('#tro header small')),
        `${ten}: sang màn thi 2`,
        await p.textContent('#tro header small'),
      );
      dung((await f().evaluate('JSON.stringify(sinhVat.engine.grid)')) !== g1, `${ten}: bàn khác`);
      /* thắng nốt cả đề: hết màn thiếu thì nút đầu là về trại hoặc chơi lại */
      for (let i = 0; i < 9; i++) {
        await f().evaluate(() => sinhVat.kit.win({ score: 900, combo: 3, sao: [true, true] }));
        await p.waitForTimeout(250);
        if (i < 8) {
          await f().evaluate(() => document.querySelector('.hsk-actions .hsk-btn').click());
          await p.waitForTimeout(350);
        }
      }
      await p.waitForTimeout(900);
      const cuoi = await f().evaluate(() =>
        [...document.querySelectorAll('.hsk-actions .hsk-btn')].map((x) => x.textContent),
      );
      dung(!cuoi.some((x) => /thi/.test(x)) && cuoi.includes('Về trại'), `${ten}: hết đề`, cuoi);
      await p.click('#tro [data-k=ve]', { force: true });
      await p.waitForTimeout(900);
      const d = await p.evaluate(() => trai.S.cup.mon.blocks);
      dung(d.thi === '3333333333', `${ten}: sổ tuần`, d);
      await p.evaluate(() => trai.xemCup());
      await p.waitForTimeout(1500);
      await chup('bang');
      t = await chu();
      dung(
        /Tuần này bạn góp 350 điểm/.test(t) && /10\/10 màn thi, 350 điểm/.test(t),
        `${ten}: bảng cúp`,
        t.slice(0, 500),
      );
      dung(
        await p.evaluate(() => {
          const q = document.querySelector('#sheet');
          return q.scrollWidth <= q.clientWidth + 1;
        }),
        `${ten}: bảng cúp tràn ngang`,
      );
      await p.click('#sheetBody [data-id=blocks]');
      await p.waitForTimeout(700);
      await chup('mon');
      t = await chu();
      dung(/10\/10 màn thi, 350 điểm/.test(t) && /Bạn/.test(t), `${ten}: bảng một trò`, t.slice(0, 300));
      /* chạm mức tối đa: bảng Cúp, bảng một trò và bảng mời đều phải nói, không tràn ngang */
      await p.evaluate(async () => {
        const { S } = trai;
        for (const id of ['sudoku', 'screw_jam', 'pvz']) {
          S.tro.rec[id] = { ...(S.tro.rec[id] ?? { diem: 1, chuoi: 1 }), xong: 150 };
          S.cup.mon[id] = { dau: 0, moi: 0, thi: '3333333330', van: 9 };
        }
        await trai.layCup(true);
        trai.xemCup();
      });
      await p.waitForTimeout(1200);
      await chup('tran');
      t = await chu();
      dung(
        /Tuần này bạn góp 1\.000 điểm, đủ mức tối đa/.test(t) && !/chưa cộng/.test(t),
        `${ten}: bảng cúp khi chạm trần`,
        t.slice(0, 500),
      );
      const ngang = () =>
        p.evaluate(() => {
          const q = document.querySelector('#sheet');
          return q.scrollWidth <= q.clientWidth + 1;
        });
      dung(await ngang(), `${ten}: bảng chạm trần tràn ngang`);
      await p.click('#sheetBody [data-id=sudoku]');
      await p.waitForTimeout(600);
      t = await chu();
      dung(/Bạn đã góp đủ 1\.000 điểm cho Nhà tuần này/.test(t), `${ten}: bảng một trò khi chạm trần`, t.slice(0, 300));
      await p.evaluate(() => trai.tro.moi('sudoku'));
      await p.waitForSelector('#sheetBody .deThi');
      await p.waitForTimeout(300);
      t = await chu();
      dung(
        /Bạn đã góp đủ 1\.000 điểm Cúp Nhà tuần này/.test(t) && (await ngang()),
        `${ten}: bảng mời khi chạm trần`,
        t.slice(0, 400),
      );
      await chup('tran-moi');
      if (loi.length) hong.push(`${ten}: ${loi.join('|')}`);
      console.log(ten, 'xong');
      await dong();
    },
  );
  await b.close();
}
console.log(hong.length ? `HỎNG ${hong.length}\n${hong.slice(0, 20).join('\n')}` : 'sạch');
process.exit(hong.length ? 1 : 0);
