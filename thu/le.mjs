// node le.mjs luat | dt | ngang | hep | pc [tên lễ,...] : ba mùa lễ trong năm. luat: lịch, lời, quà, chơi ba năm liền
// qua máy chủ, gian lận, trại cũ, bản thử. Trang: cảnh mở, bảy việc bấm thật, nhận quà, treo đồ lên nhà, cảnh khép.
import * as R from '../src/rules.js';
import * as L from '../src/le.js';
import { BAO_TRUOC, LE, MOC_TRANG, TU_NAM, coMauLe, coTrang, dangTrang, dauLe, leCua, leSap } from '../src/lichle.js';
import { NAM, TRUOC, DAI, tetCua } from '../src/lichtet.js';
import { TRUYEN_LE } from '../src/truyenle.js';
import { XE } from '../src/cap.js';
import { coAo, daNhuom, demNhuom } from '../src/ao.js';
import { kiem } from '../src/kiem.js';
import { moXem, traiXem } from '../src/banbe.js';
const luc = (ngay, gio = 9) => ngay * 864e5 + (gio - 7) * 36e5,
  sao = (s) => structuredClone(s),
  [che = 'luat', ...them] = process.argv.slice(2);
let sai = 0;
const ok = (t, d, x = '') => {
  if (!d) {
    sai++;
    console.log('SAI', t, x);
  }
};
const traiSau = (story) => {
  const q = R.newGame(9);
  q.gap = true;
  q.kim.molly = 0;
  while (q.story < story) {
    const o = q.order;
    for (const [k, n] of Object.entries(o.need ?? {})) q.bag[k] += n;
    if (o.viec) q.viec = o.viec[1];
    R.deliver(q);
  }
  return q;
};
const traiThat = (ngay, story = R.STORY.length) => {
  const s = traiSau(story);
  R.vaoNhipThat(s, luc(ngay));
  s.that.ngay = ngay;
  s.luc = luc(ngay);
  dayKho(s);
  return s;
};
const dayKho = (s) => {
  s.cow.milk = 0;
  for (const k in s.bag) if (R.coMon(s, k)) s.bag[k] = 60;
};
/** Sang ngày khác rồi trả lại đúng như một bản lưu lúc ấy. */
const sang = (s, ngay) => {
  R.denGio(s, luc(ngay));
  s.luc = luc(ngay);
  dayKho(s);
  L.leNay(s);
  return sao(s);
};
/** Làm cho đủ việc tay đang tới lượt, đúng bằng những hàm trong trang gọi. */
function lam(s) {
  const v = L.leNay(s)?.viec;
  if (!v?.tay) return;
  const [k, n] = v.tay,
    xu = s.xu;
  if (k === 'le') {
    const D = L.doNay(s);
    for (let i = 0; i < n; i++) L.chamDo(s, i);
    while (L.lamTam(s));
    ok('sân trại mẫu đủ chỗ bày', D.treo ? D.cho.length === 1 : D.cho.length === n, `${v.id} ${D.cho.length}`);
  } else if (k === 'net') R.dem(s, 'net', n);
  else if (k === 'gat') {
    R.dem(s, 'lua', n);
    s.stats.harvests += n;
  } else for (let i = 0; i < n + 2 && L.leNay(s).lam < n; i++) R.tossGnome(s);
  s.xu = xu;
}

if (che === 'luat') {
  /* lịch */
  for (const [id, a, b] of [
    ['tutruong', '28/8', '4/9'],
    ['halloween', '25/10', '1/11'],
    ['giangsinh', '19/12', '26/12'],
  ])
    for (const nam of [2027, 2028, 2031]) {
      const d = dauLe(id, nam),
        chu = (n) => {
          const q = new Date(n * 864e5);
          return `${q.getUTCDate()}/${q.getUTCMonth() + 1}`;
        };
      ok(`${id} ${nam} đúng ngày`, chu(d) === a && chu(d + 7) === b, `${chu(d)} ${chu(d + 7)}`);
      ok(`${id} ${nam} tám ngày`, leCua(d)?.n === 0 && leCua(d + 7)?.n === 7 && !leCua(d - 1) && !leCua(d + 8));
      ok(
        `${id} báo trước ba ngày`,
        leSap(d - 1)?.con === 1 && leSap(d - BAO_TRUOC)?.con === 3 && !leSap(d - 4) && !leSap(d),
      );
    }
  ok('trước năm đầu thì chưa có', !leCua(dauLe('giangsinh', TU_NAM - 1)));
  ok(
    'ngày đổi lúc 0 giờ Việt Nam',
    leCua(R.ngayThat(Date.UTC(2027, 7, 27, 16, 59))) === null &&
      leCua(R.ngayThat(Date.UTC(2027, 7, 27, 17, 0)))?.id === 'tutruong',
  );
  for (const q of Object.values(NAM))
    for (let n = -BAO_TRUOC; n < DAI; n++)
      ok('không đè lên Hội Tết', !leCua(q.mung1 - TRUOC + n) && !leSap(q.mung1 - TRUOC + n));
  /* lời */
  for (const id of L.DS_LE) {
    const q = TRUYEN_LE[id],
      cau = [...q.mo.flat(), ...q.viec.flatMap((v) => [v.say, v.xong].filter(Boolean)), ...q.ket, ...q.ketSau, q.sang];
    ok(
      `${id} đủ bảy việc bảy lời`,
      q.viec.length === L.VIEC_LE && L.VIEC[id].length === L.VIEC_LE && q.mo.length === 3,
    );
    for (const [ai, c] of cau) {
      ok(`câu dài ${c.length}`, c.length <= 84, c);
      ok('quá hai câu', (c.match(/[.!?…]+["”]?(\s|$)/g) ?? []).length <= 2, c);
      ok('gạch dài', !/[–—]/.test(c), c);
      ok(
        'người có ở nhà',
        ['molly', 'arthur', 'ron', 'ginny', 'fred', 'harry', 'hermione', 'luna', 'hagrid', 'neville'].includes(ai),
        ai,
      );
      ok('không nhắc tiền khác', !/Galleon|vàng bạc|đồng xu/i.test(c), c);
    }
    L.VIEC[id].forEach((v, i) => {
      const say = q.viec[i].say[1];
      for (const n of [...Object.values(v.need ?? {}), ...(v.tay ? [v.tay[1]] : [])])
        ok('lời nhờ có đủ số', say.includes(String(n)), say);
    });
    ok(`${id} có việc tay ngoài sân`, L.VIEC[id].filter((v) => v.tay?.[0] === 'le').length >= 2);
    ok(`${id} năm mốc`, L.QUA[id].length === 5 && L.QUA[id][1][0].trang === 1 && L.QUA[id][3][0].mau === 1);
    for (const c of [LE[id].ten, LE[id].sap]) ok('tên và câu báo gọn', c.length <= 70, c);
  }
  for (const k of L.MON_LE)
    ok(
      `${k} là món bày có bán bằng giá thường`,
      !!R.ITEMS[k] &&
        (!!XE[k] ||
          R.ITEMS[k].gia > 0 ||
          R.HOI.some((h) => h.mon === k) ||
          ['hoa', 'dagach', 'raotrang', 'bon', 'den', 'bi', 'ghe'].includes(k)),
      k,
    );
  /* chơi đủ ba năm, máy chủ soi từng ngày */
  {
    const s = traiThat(dauLe('tutruong', 2027) - 2),
      dauTien = {},
      thuTu = {},
      xu = s.xu;
    ok('trước lễ thì không có gì', L.leNay(s) === null && !s.le);
    for (const nam of [2027, 2028, 2029])
      for (const id of L.DS_LE) {
        const d = dauLe(id, nam),
          ma = `${id} ${nam}`;
        for (let n = 0; n < 8; n++) {
          const a = sang(s, d + n),
            h = L.leNay(s);
          ok(
            `${ma} ngày ${n}`,
            h?.id === id && h.nam === nam && h.n === n && h.b === Math.min(7, n),
            JSON.stringify(h),
          );
          if (n === 7) {
            ok(`${ma} ngày cuối hết việc`, !h.viec);
            continue;
          }
          if (!n) {
            (dauTien[id] ??= []).push(h.viec.id);
            (thuTu[id] ??= []).push(L.thuTu(s, id, nam).join());
          }
          if (n === 6) ok(`${ma} việc cuối là việc khép lễ`, h.viec.so === 6);
          const kho = sao(s.co);
          ok(`${ma} chưa làm thì chưa xong`, h.viec.need ? true : L.xongViecLe(s) === null);
          lam(s);
          const r = L.xongViecLe(s);
          ok(
            `${ma} việc ${n}`,
            r?.b === n + 1 && r.qua.length === (L.MOC_LE.includes(n + 1) ? 1 : 0),
            JSON.stringify(r),
          );
          ok(`${ma} mỗi ngày một việc`, L.leNay(s).viec === null && L.xongViecLe(s) === null);
          for (const q of r.qua)
            for (const [k, c] of Object.entries(q.co ?? {}))
              ok(`${ma} quà ${k} vào khay`, (s.co[k] ?? 0) === (kho[k] ?? 0) + c);
          const k = kiem(a, s, luc(d + n), luc(d + n) + 36e5);
          ok(`${ma} ngày ${n} máy chủ cho qua`, k.ok, k.loi.join());
          ok('mở lại được', JSON.stringify(R.moTrai(JSON.parse(JSON.stringify(s))).le) === JSON.stringify(s.le));
        }
        ok(
          `${ma} được màu và kiểu trang hoàng`,
          coMauLe(s, LE[id].mau) && coTrang(s, id) && daNhuom(s, `e${LE[id].mau}`) && coAo(s, 'm', `e${LE[id].mau}`),
        );
        ok('hết lễ thì đóng', (sang(s, d + 8), L.leNay(s) === null));
      }
    for (const id of L.DS_LE) {
      ok(`${id} ba năm ba thứ tự`, new Set(thuTu[id]).size === 3, thuTu[id].join(' | '));
      ok(`${id} ba năm ba việc mở màn`, new Set(dauTien[id]).size === 3, dauTien[id].join());
      for (let i = 0; i < 5; i++)
        ok(
          `${id} mốc ${i} ba năm ba món`,
          new Set([2027, 2028, 2029].map((n) => JSON.stringify(L.quaLe(s, id, n, i)))).size === 3,
        );
    }
    ok('lễ không cho Sickle', s.xu === xu, `${xu} ${s.xu}`);
    const g = sao(s),
      T = luc(s.that.ngay);
    g.co.thapbi = (g.co.thapbi ?? 0) + 1;
    ok('tự thêm một món lễ thì bị giữ', !kiem(s, g, T, T + 6e4).ok);
    const c = sao(s);
    c.le.so.halloween[2030] = 7;
    c.co.thapbi = (c.co.thapbi ?? 0) + 1;
    ok('ghi trước lễ năm sau thì bị giữ', kiem(s, c, T, T + 6e4).loi.includes('le'));
    const b = sao(s);
    delete b.le;
    ok('xoá sổ lễ thì bị giữ', kiem(s, b, T, T + 6e4).loi.length > 0);
  }
  /* vào muộn, làm bù, hết lễ, gian lận */
  {
    const d = dauLe('halloween', 2027),
      s = traiThat(d + 4),
      a = sao(s);
    let n = 0;
    while (L.leNay(s).viec) {
      lam(s);
      ok('làm bù', !!L.xongViecLe(s));
      n++;
    }
    ok('ngày thứ năm làm được năm việc', n === 5 && L.leNay(s).tre === 0, n);
    let k = kiem(a, s, luc(d + 4), luc(d + 4) + 36e5);
    ok('làm bù một mạch máy chủ cho qua', k.ok, k.loi.join());
    const T = luc(d + 4),
      thu = (sua, tu = s) => {
        const g = sao(tu);
        sua(g);
        return kiem(tu, g, T, T + 36e5).loi;
      };
    ok(
      'ghi khống việc chưa mở',
      thu((g) => {
        g.le.so.halloween[2027] = 6;
      }).includes('le'),
    );
    ok(
      'ghi khống việc tay',
      thu((g) => {
        g.le = { so: { halloween: { 2027: 3 } } };
      }, a).includes('le-viec'),
    );
    ok(
      'ghi lễ khác mùa',
      thu((g) => {
        g.le.so.giangsinh = { 2027: 1 };
      }).includes('le'),
    );
    ok(
      'lùi sổ',
      thu((g) => {
        g.le.so.halloween[2027] = 2;
      }).length > 0,
    );
    ok(
      'treo kiểu chưa có',
      thu((g) => {
        g.le.mac = 'giangsinh';
      }).includes('le'),
    );
    ok(
      'sơn màu chưa có',
      thu((g) => {
        g.ao = { co: [], nha: { m: 'e3' } };
      }).length > 0,
    );
    ok(
      'treo kiểu đã có',
      thu((g) => {
        L.treoTrang(g, 'halloween');
      }).length === 0,
    );
    ok(
      'sổ hỏng khuôn',
      thu((g) => {
        g.le.so.halloween[2027] = 9;
      }).includes('le'),
    );
    ok(
      'năm lạ',
      thu((g) => {
        g.le.so.halloween[1999] = 7;
      }).includes('le'),
    );
    const q = sang(s, d + 9);
    ok('hết lễ thì sổ năm đó khoá', L.leNay(s) === null);
    {
      const g = sao(q);
      g.le.so.halloween[2027] = 7;
      R.dem(g, 'le', 5);
      R.dem(g, 'net', 2);
      R.dem(g, 'lun', 9);
      ok('ghi thêm sau khi hết lễ', kiem(q, g, luc(d + 9), luc(d + 9) + 6e4).loi.includes('le'));
    }
    const m = traiThat(d + 7);
    n = 0;
    while (L.leNay(m).viec) {
      lam(m);
      L.xongViecLe(m);
      n++;
    }
    ok('ngày cuối mới vào vẫn kịp cả bảy', n === 7);
    /* đang làm dở thì đóng trang, hôm sau mở lại làm tiếp */
    const p = traiThat(d);
    L.chamDo(p, 0);
    L.chamDo(p, 1);
    const p1 = sang(p, d + 1);
    ok('việc dở giữ nguyên', L.leNay(p).lam === 2 && L.doNay(p).nhat === 3);
    ok('chạm lại món đã chạm thì thôi', L.chamDo(p, 1) === null);
    L.chamDo(p, 2);
    ok('làm nốt', !!L.xongViecLe(p));
    k = kiem(p1, p, luc(d + 1), luc(d + 1) + 36e5);
    ok('làm nốt việc dở máy chủ cho qua', k.ok, k.loi.join());
  }
  /* ai thấy, ai chưa */
  {
    const d = dauLe('tutruong', 2027),
      s = traiThat(d, R.MO_DAN.tet - 1);
    ok('chưa tới chương hai thì chưa có lễ', L.leNay(s) === null && !s.le && !L.moDuoc(s));
    const q = traiThat(d, R.MO_DAN.tet);
    ok('vừa tới chương hai là có', L.leNay(q)?.viec?.id === 'quen');
    const e = traiThat(dauLe('tutruong', 2027) - 40),
      dem0 = demNhuom(e).join();
    e.le = { so: {} };
    ok('chưa có màu lễ thì bảng màu không đếm thiếu', demNhuom(e).join() === dem0);
    delete e.le;
    ok('trại cũ không có ô le vẫn qua', kiem(e, sao(e), luc(e.that.ngay), luc(e.that.ngay) + 6e4).ok);
  }
  /* sân kín: phần thiếu làm trong bảng */
  {
    const s = traiThat(dauLe('tutruong', 2027));
    for (let j = -14; j < 13; j++)
      for (let i = -13; i < 12; i++)
        if (R.datOk(s, i, j) && !R.taken(s).has(`${i},${j}`)) s.do.push({ k: 'dagach', i, j, r: 0, cu: 1 });
    const D = L.doNay(s);
    ok('sân kín không có chỗ', D.cho.length === 0 && L.thieuDo(s) === 5, D.cho.length);
    while (L.lamTam(s));
    ok('vẫn làm xong được', L.duViecLe(s) && !!L.xongViecLe(s));
  }
  /* trại bạn */
  {
    const d = dauLe('giangsinh', 2027),
      s = traiThat(d + 1);
    while (L.leNay(s).viec) {
      lam(s);
      L.xongViecLe(s);
    }
    ok(
      'hai việc là treo được',
      L.treoTrang(s, 'giangsinh') && dangTrang(s) === 'giangsinh' && !L.treoTrang(s, 'halloween'),
    );
    const x = traiXem(s);
    ok(
      'bạn thấy nhà treo đèn, không thấy gì hơn',
      dangTrang(moXem(JSON.parse(JSON.stringify(x)))) === 'giangsinh' &&
        Object.keys(x.le).join() === 'mac,so' &&
        x.le.so.giangsinh[TU_NAM] === MOC_TRANG,
      JSON.stringify(x.le),
    );
    L.treoTrang(s);
    ok('cất thì bạn cũng không thấy', dangTrang(s) === null && !traiXem(s).le);
    ok('trại bạn gửi bậy thì bỏ qua', !moXem({ ...x, le: { mac: '<img>' } }).le);
  }
  /* bản thử: mỗi ngày trong trại là một ngày lễ, xong thì năm sau đổi chuyện */
  {
    const s = traiSau(R.STORY.length);
    dayKho(s);
    ok('bản thử chưa xem trước thì không có', L.leNay(s) === null);
    ok('mở xem trước', L.moThuLe(s, 'giangsinh') && !L.moThuLe(s, 'giangsinh'));
    let n = 0;
    for (let i = 0; i < 12 && L.leNay(s); i++) {
      const a = sao(s);
      if (L.leNay(s).viec) {
        lam(s);
        if (L.xongViecLe(s)) n++;
      }
      s.day += 1;
      dayKho(s);
      void a;
    }
    ok('đủ bảy việc', n === 7, n);
    ok('xong rồi thì đóng', L.leNay(s) === null);
    ok('mở lại là sang năm sau', L.moThuLe(s, 'giangsinh') && L.leNay(s).nam === 2028 && L.leNay(s).lan === 1);
    const T = { ...traiSau(R.STORY.length), tet: { thu: 1, nam: 2027, b: 0 } };
    ok('đang Hội Tết thì lễ nhường', !L.moThuLe(T, 'halloween'));
  }
  for (const q of Object.values(NAM)) {
    const s = traiThat(q.mung1);
    ok('ngày Tết không có lễ', !!tetCua(s.that.ngay) && L.leNay(s) === null);
  }
  console.log(sai ? `SAI ${sai} chỗ` : 'luật ba mùa lễ: đạt');
  process.exit(sai ? 1 : 0);
}

/* ---- chơi đủ bảy việc trong trình duyệt, bấm thật ---- */
const { moTrinhDuyet, moGame, song, boQua, dungMay, RA } = await import('./trinhduyet.mjs');
const CO = { dt: [390, 844], ngang: [844, 390], hep: [320, 568], pc: [1280, 800] },
  b = await moTrinhDuyet(),
  CAC = (them[0] ?? 'tutruong,halloween,giangsinh').split(',');
await song(
  che.split(',').flatMap((ten) => CAC.map((id) => [ten, id])),
  3,
  async ([ten, id]) => {
    const [w, h] = CO[ten],
      ma = `${ten} ${id}`,
      { page: p, loi, dong } = await moGame(b, { w, h, cham: ten !== 'pc', q: `?cap=30&canh=0&le=${id}` }),
      la = (t, d, x) => ok(`${ma}: ${t}`, d, x === undefined ? '' : JSON.stringify(x)),
      chup = (n) => p.screenshot({ path: `${RA}le-${id}-${ten}-${n}.jpg`, type: 'jpeg', quality: 84 }),
      E = (f, x) => p.evaluate(f, x),
      cho = (f, x, ms = 9000) => p.waitForFunction(f, x, { timeout: ms });
    const dongBang = () => E(() => document.querySelector('#sheet').open && document.querySelector('#sheet').close()),
      nut = () => p.locator('.viecTet .go.wide').click();
    const gon = async (t) => {
      const r = await E(() => {
        const B = document.querySelector('#sheet'),
          k = B.getBoundingClientRect(),
          L = [...B.querySelectorAll('button,p,b,small,span,li,em')].filter((e) => {
            const q = e.getBoundingClientRect();
            return q.width && (q.right > k.right + 1 || q.left < k.left - 1);
          }),
          N = [...B.querySelectorAll('button')].filter((e) => {
            const q = e.getBoundingClientRect();
            return q.width && q.height < 43.5;
          });
        return [
          B.open,
          B.scrollWidth - B.clientWidth,
          L.slice(0, 3).map((e) => e.textContent.slice(0, 40)),
          N.map((e) => `${e.textContent.slice(0, 20)} ${Math.round(e.getBoundingClientRect().height)}`),
        ];
      });
      la(`${t} vừa khung, nút đủ lớn`, r[0] && r[1] <= 1 && !r[2].length && !r[3].length, r);
    };
    p.setDefaultTimeout(9000);
    try {
      await E(async () => {
        const t = trai,
          { S, R } = t;
        await t.dayDu;
        S.gap = true;
        S.story = R.STORY.length;
        S.stage = 5;
        for (const k in S.kim) S.kim[k] = 0;
        S.t = 0.35;
        S.weather = 'nang';
        t.applyStage(false);
        t.dungFloo();
        t.bay();
        for (const k in S.bag) if (R.coMon(S, k)) S.bag[k] = Math.max(40, S.bag[k]);
      });
      await cho('window.trai?.muaLe?.h', null, 20000);
      const xu = await E('trai.S.xu');
      await p.waitForTimeout(500);
      la('nút lễ hiện', await p.locator('#le').isVisible());
      {
        const r = await E(() => {
          const a = document.querySelector('#le').getBoundingClientRect();
          return [
            a.width,
            a.height,
            a.left,
            a.top,
            [...document.querySelectorAll('#cotTrai button,#cotPhai button,#order,#tray button')]
              .filter((e) => e.id !== 'le' && e.offsetParent)
              .filter((e) => {
                const q = e.getBoundingClientRect();
                return (
                  q.width &&
                  q.left < a.right - 2 &&
                  q.right > a.left + 2 &&
                  q.top < a.bottom - 2 &&
                  q.bottom > a.top + 2
                );
              })
              .map((e) => e.id || e.textContent),
          ];
        });
        la('nút lễ đủ lớn và không đè nút khác', r[0] >= 44 && r[1] >= 44 && r[2] >= 0 && r[3] >= 0 && !r[4].length, r);
      }
      await chup('0a-trai');
      await p.click('#le');
      await cho('document.body.classList.contains("canh")').catch(() => la('cảnh mở có diễn', false));
      await p.waitForTimeout(5200);
      await chup('0b-mo');
      await boQua(p);
      await cho('document.querySelector("#sheet").open');
      await p.waitForTimeout(400);
      la('mở một lần thôi', (await E('trai.S.le.mo')) === 1);
      for (let i = 0; i < 7; i++) {
        await E(() => {
          trai.S.t = 0.35;
          trai.S.weather = 'nang';
          trai.muaLe.hoi.t = 0;
        });
        await cho((i) => trai.muaLe.h?.b === i && trai.muaLe.h.viec, i);
        if (!(await E(() => document.querySelector('#sheet').open))) {
          await E(() => trai.muaLe.mo());
          await p.waitForTimeout(350);
        }
        await gon(`bảng ${i}`);
        if (i < 2 || i === 4) await chup(`${i}c-bang`);
        const v = await E(() => trai.muaLe.h.viec),
          [k, n] = v.tay ?? [];
        if (!k) await nut();
        else if (k === 'le') {
          await nut();
          await dungMay(p);
          await p.waitForTimeout(200);
          await chup(`${i}d-san`);
          const so = await E(() => trai.muaLe.d3.con.length);
          la(`${v.id} bày đủ món`, so === n, so);
          const ghim = p.locator('#pins [aria-label="Việc lễ"]');
          la(`${v.id} có ghim chỉ chỗ`, (await ghim.count()) === 1);
          await E(() => {
            document.querySelector('#pins').style.visibility = 'hidden';
          }); /* ghim của việc khác có thể nằm ngay trên món, người chơi thì thấy và tránh được */
          for (let q = 0; q < n; q++) {
            const o = await E((q) => {
              const e = trai.muaLe.d3.L.find((x) => x.nay && x.i === q);
              trai.muaLe.hoi.g.nhin(e.m.position.x, e.m.position.z, 1.5);
              return true;
            }, q);
            void o;
            await dungMay(p);
            const t = await E((q) => {
              const c = trai.muaLe.cho().find((x) => x[0] === `trai:le-do:${q}`);
              return c && trai.toScreen(c[1], c[2], c[3]);
            }, q);
            if (t) await p.mouse.click(...t);
            await p.waitForTimeout(260);
            if (
              !(await E(
                (q) => !!(trai.S.le.nhat & (1 << q)) || (trai.muaLe.h.b > 0 && trai.S.le.nhat === undefined),
                q,
              ))
            ) {
              la(`${v.id} chạm món ${q}`, false, t);
              await E((q) => trai.muaLe.bam(q), q);
            }
            if (q === n - 2) await chup(`${i}e-dangLam`);
          }
          await E(() => {
            document.querySelector('#pins').style.visibility = '';
          });
        } else if (k === 'net')
          for (let q = 0; q < 2; q++) {
            if (!q) await nut();
            await cho('trai.dua.on');
            await p.waitForTimeout(300);
            await chup(`${i}d-net${q}`);
            const Q = await E(() => trai.dua.net.map((v) => trai.dua.mau(v))),
              n0 = await E(() => trai.S.dem?.net ?? 0);
            await p.mouse.move(...Q[0]);
            await p.mouse.down();
            for (const v of Q) await p.mouse.move(v[0] + 2, v[1] - 2);
            await p.mouse.up();
            await cho((n0) => (trai.S.dem?.net ?? 0) === n0 + 1, n0);
          }
        else if (k === 'gat') {
          await nut();
          await p.waitForTimeout(600);
          await E(() => trai.R.dem(trai.S, 'lua', 5));
        } else {
          await nut();
          await p.waitForTimeout(500);
          la('thần lùn được gọi tên', await E(() => trai.muaLe.canLun));
          await E((n) => {
            for (let q = 0; q < n; q++) trai.R.dem(trai.S, 'lun');
          }, n);
        }
        await cho((i) => trai.S.le.so[trai.S.le.k]?.[trai.S.le.nam] === i + 1, i, 15000);
        if (i === 6) {
          await cho('document.body.classList.contains("canh")').catch(() => la('cảnh khép có diễn', false));
          await p.waitForTimeout(6200);
          await chup('6f-ket');
          await boQua(p);
        } else {
          await p.waitForTimeout(500);
          if (i < 2) await chup(`${i}g-xong`);
        }
        if ([1, 2, 4, 5, 7].includes(i + 1)) {
          await cho('!!document.querySelector("#sheet[open] .le")', null, 15000);
          await p.waitForTimeout(300);
          await gon(`quà ${i}`);
          await chup(`${i}h-qua`);
          if (i === 1) {
            await p.click('#sheet .go.wide');
            await cho('trai.muaLe.trang?.G', null, 9000);
            await p.waitForTimeout(2600);
            await chup('1i-nha');
            await E(() => {
              trai.S.t = 0.9;
            });
            await p.waitForTimeout(2400);
            await E(() => trai.muaLe.hoi.g.ngamNha());
            await p.waitForTimeout(2600);
            await chup('1j-nhaDem');
            await p.waitForTimeout(2400);
            await E(() => {
              trai.S.t = 0.35;
            });
          } else if (i === 4) {
            await p.click('#sheet .go.wide');
            await p.waitForTimeout(900);
            await chup('4i-son');
            la('khay sơn có màu của lễ', (await p.locator('[data-ao^="e"], [data-ao*=".e"]').count()) > 0);
            await E(() => document.querySelector('#xongXay').click());
            await p.waitForTimeout(400);
          } else if (i === 6) {
            await p.click('#sheet .go.wide');
            await p.waitForTimeout(1600);
            await chup('6i-bay');
            la('mở khay để bày món', await E(() => document.body.classList.contains('xay')));
            await E(() => {
              trai.xay?.huy?.(true);
              document.querySelector('#xongXay').click();
            });
            await p.waitForTimeout(400);
          } else await p.click('#sheet .plain');
        }
        if (i === 0) {
          await dongBang();
          await E(() => trai.muaLe.mo());
          await p.waitForTimeout(300);
          await gon('hết việc hôm nay');
          await chup('0k-het');
          await dongBang();
        }
        if (i < 6)
          await E(() => {
            trai.S.day += 1;
          });
      }
      await dongBang();
      await E(() => trai.muaLe.mo());
      await p.waitForTimeout(350);
      await gon('bảng đủ bảy việc');
      await chup('7a-du');
      await p.keyboard.press('Escape');
      await p.waitForTimeout(300);
      la('Esc đóng được', !(await E(() => document.querySelector('#sheet').open)));
      await E(() => ((trai.soTrai.moNgan = { tuan: true, duong: true }), trai.soTrai.mo('nay')));
      await p.waitForTimeout(400);
      la('có hàng trong Hôm nay', (await p.locator('[data-di="le:"]').count()) === 1);
      await p.locator('[data-di="leTrang:"]').scrollIntoViewIfNeeded();
      await gon('Hôm nay');
      await chup('7b-homnay');
      await p.click('[data-di="leTrang:"]');
      await p.waitForTimeout(400);
      await gon('bảng trang hoàng');
      await chup('7c-trang');
      await p.locator('[data-trang=""]').click();
      await cho('!trai.muaLe.trang.G');
      la('cất được đồ treo', true);
      la('lễ không cho Sickle', (await E('trai.S.xu')) <= xu + 400, [xu, await E('trai.S.xu')]);
    } catch (e) {
      la('chạy hết', false, String(e.stack).slice(0, 500));
      await chup('loi').catch(() => 0);
    }
    la('không lỗi trang', !loi.length, loi.slice(0, 3));
    await dong();
  },
);
await b.close();
console.log(sai ? `${sai} chỗ sai` : `lễ trong trang (${che}): đạt`);
process.exit(sai ? 1 : 0);
