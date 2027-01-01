// node giocho.mjs [luat|dt|pc] : giờ chờ và đơn hàng (đợt 3, 2026-12-31, sau lượt chơi của người chấm mới).
// luat: chuyện nối cứ ba đơn một cảnh, nhãn "cả nhà đang giúp" khớp số thật, dòng "Lâu nhất" của đơn đủ dè dặt, và
// không con số nào về giờ, giá, sản lượng bị đổi. Không có luat: xem trong Chrome trên điện thoại (dt) và máy tính
// (pc).
import { createHash } from 'node:crypto';
import * as R from '../src/rules.js';
import * as NC from '../src/noichuyen.js';
import { kiem } from '../src/kiem.js';
import { dangChay, gioRo, gon } from '../src/demgio.js';
const hong = [],
  la = (chu, dung, them = '') => {
    if (!dung) hong.push(chu);
    console.log(dung ? 'được ' : 'HỎNG', chu, them);
  },
  sao = (s) => JSON.parse(JSON.stringify(s)),
  T0 = Date.UTC(2026, 11, 31, 3);
const toi = (n, hat = 7) => {
    const s = R.newGame(hat);
    s.gap = true;
    while (s.story < n) {
      for (const [k, q] of Object.entries(s.order.need ?? {})) s.bag[k] = q;
      if (s.order.viec) s.viec = s.order.viec[1];
      R.deliver(s);
      if (R.xongChuong(s) && !s.that) R.vaoNhipThat(s, T0);
    }
    return s;
  },
  so = (id) => R.STORY.findIndex((o) => o.id === id);
const sach = (s) => {
  for (const p of s.plots) {
    Object.assign(p, { crop: null, g: 0, wet: 1, soil: 2, last: null, hurt: false });
    delete p.giup;
  }
  for (const k in s.bag) s.bag[k] = 0;
  s.cow = { food: 0, milk: 0 };
  s.ga = { an: 0, trung: 0 };
  for (const o of ['oven', 'vac', 'que']) s[o] = { kind: null, p: 0, ready: null };
  return s;
};
/**
 * Mọi con số về giờ, giá, thưởng, sản lượng, mức giúp, và kết quả của một trại chạy thật. Dấu ở DAU lấy lại 2027-01-01
 * sau khi chủ game bảo trả giờ chờ về như cũ (một nửa giờ gốc tới khi mở đủ mười một trò) và bảng giá tính lại theo giờ
 * đó; dấu gia lấy lại lần nữa cùng ngày khi sữa, len có hạn đơn riêng và giá cây hạ xuống; con số cụ thể được so trong
 * gio.mjs. Đổi giờ hay giá có chủ ý thì chạy `node giocho.mjs dau src/rules.js` rồi chép dấu mới.
 */
export function soLieu(R) {
  const chay = (n) => {
    const s = toiBang(R, n),
      ra = [];
    Object.assign(s.bag, { lua: 30, dau: 30, bi: 9, sua: 3, tao: 6, trung: 3, ken: 9, man: 9, nhay: 9, len: 9 });
    s.cow = { food: 0, milk: 0 };
    s.ga = { an: 0, trung: 0 };
    s.plots.forEach((p, i) => {
      Object.assign(p, { crop: null, g: 0, wet: 1, soil: 2, last: null });
      delete p.giup;
      R.sow(s, i, ['lua', 'dau', 'bi', 'man', 'ken', 'nhay'][i % 6]);
    });
    R.feedCow(s);
    R.chamGa(s);
    for (const k of ['banhbi', 'banh', 'banhtao', 'keo', 'nuoc']) {
      ra.push(R.gioLam(s, k));
      R.bake(s, k);
    }
    for (const k in R.CROPS) ra.push(R.gioCay(s, k));
    s.luc = T0;
    for (const t of [30, 75, 240, 480, 900, 3600, 9000]) {
      R.denGio(s, T0 + t * 1000);
      ra.push(s.cow.food, s.cow.milk, s.ga.an, s.oven.p, s.oven.kind, s.vac.p, s.tao, ...s.plots.map((p) => p.g));
    }
    s.plots.forEach((_, i) => ra.push(R.harvest(s, i)?.n));
    R.milkCow(s);
    R.takeBread(s);
    ra.push(
      ['lua', 'dau', 'bi', 'man', 'ken', 'nhay', 'sua', 'banh', 'banhbi', 'banhtao', 'phan'].map((k) => s.bag[k]),
      s.xu,
      R.tien(s, s.order),
    );
    return ra;
  };
  return {
    nhip: [
      R.NHIP,
      R.GIUP_CAY,
      R.GIUP_LO,
      R.GIUP_THU,
      R.GIUP_ME,
      R.CHO_LO,
      R.TRUNG,
      R.TAO_CAY,
      R.CAY_CHIN,
      R.LEN,
      R.AN_CUU,
      R.TAY,
    ],
    gia: [
      Object.entries(R.RECIPES).map(([k, r]) => [k, r.need]),
      [...R.STORY, ...R.EXTRA, ...R.NHO, ...R.LON_DON].map((o) => [o.id, o.who, o.need, o.viec, o.xu, o.phan]),
      Object.entries(R.NANG).map(([k, n]) => [k, n.gia]),
      R.CU_MET,
      R.DON_DOI,
      R.LUN_XU,
      R.LUN_NGAY,
      R.MILL_COST,
      Object.entries(R.ITEMS)
        .filter(([, o]) => o.gia > 0)
        .map(([k, o]) => [k, o.gia]),
      [0, 2, 3, 30, 60, 100, 299, 300, 5000].map((n) => R.phanDon(n)),
    ],
    chuongHai: chay(9),
    chuongBa: chay(16),
    chuongBon: chay(R.STORY.length),
  };
}
function toiBang(R, n) {
  const s = R.newGame(7);
  s.gap = true;
  while (s.story < n) {
    for (const [k, q] of Object.entries(s.order.need ?? {})) s.bag[k] = q;
    if (s.order.viec) s.viec = s.order.viec[1];
    R.deliver(s);
    if (R.xongChuong(s) && !s.that) R.vaoNhipThat(s, T0);
  }
  return s;
}
const dau = (o) => createHash('sha256').update(JSON.stringify(o)).digest('hex').slice(0, 16),
  /* chụp lại 2027-01-01 theo bảng giờ và bảng giá chủ game duyệt; đổi giờ hay giá có chủ ý thì chụp lại */
  DAU = {
    nhip: 'de3dfdba4c7f4b58',
    gia: 'b051057179674c2f',
    chuongHai: '84c29d8f35845b4d',
    chuongBa: '9ab6ccbb283758d9',
    chuongBon: '06dccd6410afcf79',
  };
/**
 * Người chơi siêng năng chỉ lo đúng một đơn: xong thứ gì lấy ngay, thiếu gì làm nấy, tưới một lần lúc gieo. Trả về số
 * giây tới lúc đủ hàng.
 */
function choi(s, o) {
  const T = (q) => R.trongLo(s, q) * (1 + ((R.RECIPES[q].o ?? 'oven') === 'oven' ? R.bac(s, 'lo') : 0));
  s.luc = T0;
  let t = 0;
  for (; t < 86_400 && !R.has(s, o.need); t += 5) {
    for (const lo of ['oven', 'vac', 'que']) if (s[lo]?.ready) R.takeBread(s, lo);
    if (s.cow.milk) R.milkCow(s);
    if (s.ga.trung) R.chamGa(s);
    s.plots.forEach((p, i) => {
      if (p.crop && p.g >= 1) R.harvest(s, i);
    });
    if (R.has(s, o.need)) break;
    const can = { ...o.need };
    for (const k in o.need)
      if (R.RECIPES[k])
        for (const [q, n] of Object.entries(R.RECIPES[k].need))
          can[q] = (can[q] ?? 0) + n * Math.max(0, o.need[k] - s.bag[k] - T(k));
    if ((can.sua ?? 0) > s.bag.sua) can.dau = (can.dau ?? 0) + 1;
    if ((can.trung ?? 0) > s.bag.trung) can.lua = (can.lua ?? 0) + 1;
    if ((can.tao ?? 0) > s.bag.tao) {
      const c = s.do.find((q) => q.k === 'cay' && R.cayChin(s, q));
      if (c) R.haiTao(s, c);
    }
    if ((can.sua ?? 0) > s.bag.sua) R.feedCow(s);
    if ((can.trung ?? 0) > s.bag.trung && !s.ga.trung) R.chamGa(s);
    for (const k in o.need)
      if (R.RECIPES[k])
        while (
          s.bag[k] + T(k) < o.need[k] &&
          Object.entries(R.RECIPES[k].need).every(([q, n]) => s.bag[q] - n >= 0) &&
          R.bake(s, k)
        );
    for (const k in can)
      if (R.CROPS[k]) {
        let co = s.plots.filter((p) => p.crop === k).length * 2;
        for (let i = 0; i < s.plots.length && s.bag[k] + co < can[k]; i++)
          if (!s.plots[i].crop && R.sow(s, i, k)) {
            s.plots[i].wet = 1;
            co += 2;
          }
      }
    R.denGio(s, T0 + (t + 5) * 1000);
  }
  return t;
}
if (process.argv[2] === 'dau') {
  const G = await import(new URL(process.argv[3], `file://${process.cwd()}/`));
  console.log(JSON.stringify(Object.fromEntries(Object.entries(soLieu(G)).map(([k, v]) => [k, dau(v)]))));
  process.exit(0);
}
if (process.argv[2] === 'luat') {
  /* 1. chuyện nối: ba đơn một cảnh, cảnh đầu hai đơn, không cho gì */
  {
    const s = toi(R.STORY.length);
    s.dem.don = 60;
    NC.moNoi(s);
    la(
      'cứ ba đơn một cảnh, cảnh đầu vẫn chỉ hai đơn, mỗi ngày ba cảnh',
      NC.CACH_DON === 3 && NC.NOI_NGAY === 3 && NC.conDon(s) === 2,
    );
    s.dem.don += 2;
    const truoc = sao(s);
    NC.xemNoi(s);
    const sau = sao(s);
    delete truoc.noi;
    delete sau.noi;
    la('xem cảnh nối không được Sickle hay món nào', JSON.stringify(truoc) === JSON.stringify(sau));
    la('cảnh sau cần ba đơn', NC.conDon(s) === 3);
  }
  /* 2. không con số nào bị đổi */
  {
    const L = soLieu(R);
    for (const k in L) la(`${k}: giờ, giá, sản lượng y như trước đợt sửa`, dau(L[k]) === DAU[k], dau(L[k]));
  }
  /* 3. nhãn giúp */
  {
    const s = sach(toi(so('george')));
    Object.assign(s.bag, { lua: 9, dau: 9, bi: 3, sua: 1 });
    const goc = sao(s),
      it = [R.thuongMon(s, 'banhbi'), R.gioLam(s, 'banhbi'), R.thuongMon(s, 'banh')];
    la(
      'bánh bí của việc: giờ rút và giờ thường',
      it[1] === R.GIUP_LO && it[0] === 450 && it[2] === 0,
      it.map(Math.round).join(),
    );
    R.bake(s, 'banhbi');
    la(
      'mẻ đang nướng có nhãn, còn đúng bằng số đã hứa trên hàng công thức',
      R.meGiup(s)[0] === it[0] && Math.abs(R.conLo(s) - it[1]) < 1,
      `${R.conLo(s)}`,
    );
    R.feedCow(s);
    la(
      'bò đang được giúp',
      R.thuongCho(s, 'bo') === R.nhip(s).bo && R.conBo(s) <= R.GIUP_THU + 1e-6,
      `${R.conBo(s)} thường ${R.thuongCho(s, 'bo')}`,
    );
    for (let i = 0; i < 5; i++) R.sow(s, i, i < 4 ? 'bi' : 'lua');
    s.bag.bi = 0;
    R.sow(s, 5, 'bi');
    const nhan = s.plots.map((p, i) => (R.thuongCho(s, 'luong', i) > 0 ? 1 : 0)),
      giup = s.plots.map((p) => p.giup ?? 0);
    la(
      'luống có nhãn đúng khi thật sự lớn nhanh hơn',
      nhan.every((v, i) => v === (giup[i] && s.plots[i].crop === 'bi' ? 1 : 0)) && nhan.includes(1) && nhan.includes(0),
      nhan.join(''),
    );
    const L = dangChay(s, T0);
    la(
      'thẻ giờ mang cùng nhãn',
      L.some((v) => v.k === 'bo' && v.thuong) && L.every((v) => v.noi !== 'luong' || !!v.thuong === !!nhan[v.i]),
    );
    void goc;
  }
  {
    const s = sach(toi(so('trung')));
    s.bag.lua = 3;
    R.chamGa(s);
    la('gà đang được giúp', R.thuongCho(s, 'ga') === R.nhip(s).ga);
  }
  {
    const s = sach(toi(so('tao') < 0 ? 15 : so('tao')));
    s.order = { ...s.order, need: { tao: 4 } };
    s.tao = { n: 0, p: 0 };
    const c = R.conQuaTao(s);
    la('táo đang được giúp, số đếm là số thật', R.thuongCho(s, 'tao') === R.nhip(s).tao && c === R.GIUP_THU);
    s.luc = T0;
    R.denGio(s, T0 + c * 1000 - 500);
    const a = s.tao.n;
    R.denGio(s, T0 + c * 1000 + 500);
    la('đúng lúc đó cây chín', a === 0 && s.tao.n === 1);
  }
  for (const [ten, s] of [
    ['chương một', toi(3)],
    ['chương bốn', toi(R.STORY.length)],
    [
      'bản công khai',
      (() => {
        const q = toi(9);
        delete q.that;
        return q;
      })(),
    ],
  ]) {
    sach(s);
    Object.assign(s.bag, { lua: 30, dau: 9, bi: 9, sua: 9 });
    s.plots.forEach((_, i) => R.sow(s, i, 'bi'));
    s.bag.sua = 0;
    R.feedCow(s);
    s.bag.sua = 9;
    R.bake(s, 'banh');
    la(
      `${ten}: không có nhãn giúp nào`,
      dangChay(s, T0).every((v) => !v.thuong) && !Object.keys(R.RECIPES).some((k) => R.thuongMon(s, k)),
    );
  }
  la(
    'giờ viết chữ khớp với thẻ giờ',
    gioRo(75) === '1 phút 15 giây' &&
      gon(75) === '1:15' &&
      gioRo(480) === '8 phút' &&
      gioRo(45) === '45 giây' &&
      gioRo(599.5) === '10 phút' &&
      gioRo(4080) === '1 giờ 8 phút',
    [75, 480, 45, 599.5, 4080].map(gioRo).join(', '),
  );
  /* 4. dòng Lâu nhất */
  {
    const s = sach(toi(R.STORY.length)),
      o = { who: 'ron', need: { sua: 2 } };
    s.bag.dau = 9;
    const N = R.nhip(s).bo,
      a = R.lauNhat(s, o);
    la('hai bình sữa: hai lượt ăn', a.k === 'sua' && Math.abs(a.giay - 2 * N) < 1, `${a.giay}`);
    s.cow.food = 0.5;
    la('đang ăn dở thì tính phần còn lại', Math.abs(R.lauNhat(s, o).giay - 1.5 * N) < 1);
    s.cow = { food: 0, milk: 1 };
    s.bag.sua = 1;
    la('sữa đang chờ vắt thì không phải chờ nữa', R.lauNhat(s, o).giay === 0);
    s.bag.sua = 2;
    la('đủ hàng thì không có dòng nào', R.lauNhat(s, o) === null);
  }
  {
    const s = sach(toi(so('george')));
    s.bag.dau = 9;
    const a = R.lauNhat(s, { id: 'george', need: { sua: 1 } }),
      b = R.lauNhat(s, { need: { sua: 1 } });
    la(
      'việc truyện dùng giờ đã rút, đơn cú dùng giờ thường',
      a.giay <= R.GIUP_THU + 1 && b.giay === R.nhip(s).bo,
      `${a.giay} và ${b.giay}`,
    );
  }
  {
    const lech = [],
      tl = [];
    let doi = 0;
    for (const n of [
      ...Array.from({ length: R.STORY.length - R.CHUONG1 }, (_, i) => R.CHUONG1 + i),
      ...Array(3).fill(R.STORY.length),
    ])
      for (const [i, o] of (n < R.STORY.length ? [null] : R.EXTRA).entries())
        for (const co of [0, 1]) {
          const s = sach(toi(n)),
            d = o ?? s.order;
          if (
            !Object.keys(d.need ?? {}).length ||
            !Object.keys(d.need).every((k) => R.coMon(s, k) && k !== 'len' && k !== 'aolen')
          )
            continue;
          if (!s.do.some((q) => q.k === 'cay')) s.do.push({ k: 'cay', i: -9, j: 9, r: 0 });
          if (o) s.order = { ...o };
          if (co) Object.assign(s.bag, { lua: 6, dau: 4, bi: 2, sua: 1 });
          if (!R.lauNhat(s, d)) continue;
          const truoc = JSON.stringify(s),
            a = R.lauNhat(s, d);
          if (JSON.stringify(s) !== truoc) doi++;
          const that = choi(s, d);
          tl.push(a.giay / Math.max(5, that));
          if (that > a.giay + 60)
            lech.push(`việc ${n}${o ? ` đơn ${i}` : ''} ${a.k}: báo ${Math.round(a.giay)}, thật ${that}`);
        }
    la(
      'người chơi siêng không bao giờ phải chờ lâu hơn số đã báo',
      !lech.length,
      lech.slice(0, 5).join('; ') || `${tl.length} đơn`,
    );
    tl.sort((a, b) => a - b);
    la(
      'mà cũng không báo quá đà',
      tl[tl.length >> 1] < 2,
      `giữa ${tl[tl.length >> 1]?.toFixed(2)}, cao nhất ${tl.at(-1)?.toFixed(2)} lần`,
    );
    la('chỉ đọc, không đổi trại', !doi);
  }
  {
    const s = toi(R.STORY.length),
      truoc = sao(s);
    s.gioThuong = 1;
    la(
      'máy chủ nhận trại đã ghi dấu nghe lời dặn chương bốn',
      kiem(truoc, s, T0, T0 + 60_000).ok && R.moTrai(sao(s)).gioThuong === 1,
    );
  }
} else {
  const { RA, boQua, moGame, moTrinhDuyet, song } = await import('./trinhduyet.mjs'),
    b = await moTrinhDuyet();
  await song(
    [
      ['dt', 390, 844],
      ['pc', 1366, 768],
    ].filter(([k]) => (process.argv[2] ?? k) === k),
    2,
    async ([ten, w, h]) => {
      const { page: p, loi, dong } = await moGame(b, { w, h, q: '?canh=0' });
      p.setDefaultTimeout(9000);
      const chup = (k) => p.screenshot({ path: `${RA}giocho-${ten}-${k}.png` }),
        nhac = () => p.evaluate(() => document.querySelector('#hint').textContent),
        bang = () =>
          p.evaluate(() =>
            document.querySelector('#sheet').open
              ? document.querySelector('#sheetBody').innerText.replace(/\s+/g, ' ')
              : '',
          ),
        nghi = (ms) => p.waitForTimeout(ms),
        dongBang = () => p.evaluate(() => document.querySelector('#sheet').close());
      /** Đưa trại tới việc thứ n, kho và ruộng sạch, chạy nhịp giờ thật nếu that. */
      const den = async (n, that, kho = {}) => {
        await p.evaluate(
          async ([n, that, kho]) => {
            const q = trai,
              S = q.S,
              R = q.R;
            document.querySelector('#sheet').close();
            S.gap = true;
            S.gioThuong = 1;
            S.xu = 9000;
            while (S.story < n) {
              for (const [k, m] of Object.entries(S.order.need ?? {})) S.bag[k] = m;
              if (S.order.viec) S.viec = S.order.viec[1];
              R.deliver(S);
            }
            if (that && !S.that) R.vaoNhipThat(S, Date.now());
            S.weather = S.next = 'nang';
            for (const o of S.plots) {
              Object.assign(o, { crop: null, g: 0, wet: 1, soil: 2, last: null, hurt: false });
              delete o.giup;
            }
            for (const k in S.bag) S.bag[k] = kho[k] ?? 0;
            S.cow = { food: 0, milk: 0 };
            S.ga = { an: 0, trung: 0 };
            for (const o of ['oven', 'vac', 'que']) S[o] = { kind: null, p: 0, ready: null };
            if (S.capNhan === undefined) S.capNhan = 99;
            q.applyStage(false);
            await q.dangDu;
          },
          [n, that, kho],
        );
        await nghi(500);
        await dongBang();
      };
      /* B3 ở nhịp nhanh, chương một: việc bác Molly cần một bánh bí và một sữa */
      await den(4, 0, { bi: 3, lua: 6, sua: 1 });
      await p.evaluate(() => trai.moLo('oven'));
      await nghi(350);
      const h1 = await p.evaluate(() =>
        document.querySelector('#sheetBody [data-k=banhbi]').closest('.row').innerText.replace(/\s+/g, ' '),
      );
      la(
        `${ten}: hàng bánh bí nói trước là dùng sữa của việc`,
        /Dùng 1 sữa của việc bác Molly, phải vắt thêm\./.test(h1),
        h1,
      );
      la(`${ten}: nhịp nhanh không có nhãn giúp`, !/Cả nhà đang giúp/.test(await bang()));
      await chup('laysua');
      await p.click('[data-k=banhbi]');
      await nghi(400);
      const n1 = `${await nhac()} ${await bang()}`;
      la(
        `${ten}: nướng luôn, có lời nói rõ vì sao sữa tụt`,
        (await p.evaluate(() => trai.S.oven.kind)) === 'banhbi' &&
          /Mẻ này dùng 1 sữa của việc bác Molly\. Nhớ vắt thêm nhé\./.test(n1),
        n1.slice(0, 120),
      );
      await chup('laysua2');
      await p.evaluate(() => {
        document.querySelector('#sheet').close();
        const S = trai.S;
        S.oven = { kind: null, p: 0, ready: null };
        S.bag.banhbi = 1;
        S.bag.sua = 1;
        trai.moLo('oven');
      });
      await nghi(300);
      await p.click('[data-k=banhbi]');
      await nghi(350);
      const h2 = await bang();
      la(
        `${ten}: đã đủ bánh mà nướng nữa thì hỏi lại`,
        /Vẫn nướng bánh bí\?/.test(h2) && (await p.evaluate(() => !trai.S.oven.kind && trai.S.bag.sua === 1)),
        h2,
      );
      await chup('hoilai');
      await p.click('#thoiNau');
      await nghi(300);
      la(
        `${ten}: Thôi thì về lại bảng lò, không mất gì`,
        /Lò gạch/.test(await bang()) && (await p.evaluate(() => trai.S.bag.sua === 1)),
      );
      await p.click('[data-k=banhbi]');
      await nghi(300);
      await p.click('#vanNau');
      await nghi(300);
      la(`${ten}: Vẫn nướng thì nướng`, await p.evaluate(() => trai.S.oven.kind === 'banhbi' && trai.S.bag.sua === 0));
      await dongBang();
      /* B2: nhận việc mới thì giờ tụt, phải nói vì sao */
      await den(6, 1, { dau: 5, lua: 9 });
      await p.evaluate(() => {
        const { S, R } = trai;
        S.cow.food = 0.8;
        for (const i of [0, 1, 2, 3]) R.sow(S, i, i < 3 ? 'bi' : 'dau');
        S.viec = 5;
      }); /* việc ném thần lùn đủ số thì bảng tự mở cho chọn Sickle hay nguyên liệu */
      await p.waitForFunction(
        () => /^Xong việc, nhận/.test(document.querySelector('#sheet[open] .go.wide')?.textContent ?? ''),
        null,
        { timeout: 9000 },
      );
      await p.click('#sheet .go.wide');
      await p.waitForFunction('trai.S.story === 7', null, { timeout: 9000 });
      await boQua(p);
      await p
        .waitForFunction(
          () => {
            const e = document.querySelector('#sheet');
            if (e.open) e.close();
            /* thẻ giới thiệu thứ mới mở lên trước, đóng rồi mới tới lời báo */
            return /Cả nhà xúm vào/.test(document.querySelector('#hint').textContent);
          },
          null,
          { timeout: 25000 },
        )
        .catch(() => 0);
      const n2 = await nhac();
      la(
        `${ten}: việc mới tới thì báo thứ nào vừa được rút`,
        n2 === 'Cả nhà xúm vào giúp việc này: sữa và bí đỏ sẽ xong sớm.',
        n2,
      );
      await nghi(700);
      const so1 = await p.evaluate(() =>
        [...document.querySelectorAll('.num')].map((e) => e.innerText.replace(/\s+/g, ' ')),
      );
      la(
        `${ten}: chữ nổi tại từng thứ`,
        so1.length > 0 && so1.every((q) => /(Sữa|Bí đỏ|\d+ luống bí đỏ,) \d:\d\d.*cả nhà giúp/.test(q)),
        so1.join(' | '),
      );
      await chup('xumvao');
      const gio = await p.evaluate(() =>
        [...document.querySelectorAll('.gioNho:not([hidden])')].map((e) => [
          e.textContent,
          e.classList.contains('duocGiup'),
          e.offsetWidth,
        ]),
      );
      la(
        `${ten}: thẻ giờ có dấu được giúp, thẻ khác thì không`,
        gio.some((q) => q[1]) && gio.every((q) => q[2] > 20 && q[2] < 100),
        JSON.stringify(gio),
      );
      await nghi(6400);
      la(
        `${ten}: chỉ báo một lần`,
        (await p.evaluate(() => trai.choGiup)) === null &&
          !(await p.evaluate(
            () =>
              document.querySelector('#hint').classList.contains('on') &&
              /xúm vào/.test(document.querySelector('#hint').textContent),
          )),
      );
      await chup('the');
      const bo = await p.evaluate(() => {
        const [x, y] = trai.cowAt();
        return [x, y];
      });
      if (bo[0] > 20 && bo[0] < w - 20) {
        await p.mouse.click(...bo);
        await nghi(300);
        const c = await nhac();
        la(
          `${ten}: chạm Cúc thì nói đang được giúp`,
          /Cúc đang nhai, còn .*Cả nhà đang giúp \(thường 15 phút\)/.test(c),
          c,
        );
        await chup('bo');
      }
      {
        const o = await p.evaluate(() => {
          const q = trai;
          for (let i = 0; i < 3; i++) {
            q.S.plots[i].wet = 1;
            q.S.plots[i].vun = 2;
            const f = q.field.plots[i],
              [x, y] = q.toScreen(f.x, 0.3, f.z),
              e = document.elementFromPoint(x, y);
            if (q.S.plots[i].giup && e?.tagName === 'CANVAS') return [x, y];
          }
          return null;
        });
        if (o) {
          await p.mouse.click(...o);
          await nghi(300);
          const c = await nhac();
          la(
            `${ten}: chạm luống thì nói đang được giúp`,
            /Bí đỏ còn .* nữa thì chín\. Cả nhà đang giúp \(thường /.test(c),
            c,
          );
          await chup('luong');
        } else la(`${ten}: có luống bí để chạm`, false);
      }
      await p.evaluate(() => document.querySelector('#dangCho').click());
      await nghi(350);
      const bc = await bang();
      la(
        `${ten}: bảng Đang chờ nói đang được giúp`,
        /Cả nhà đang giúp \(thường 15 phút\)/.test(bc) && /Cả nhà đang giúp 2 luống/.test(bc),
        bc.slice(0, 260),
      );
      await chup('dangcho');
      await dongBang();
      /* lò: hàng công thức, dòng đang nướng và mẻ thêm */
      await p.evaluate(() => {
        Object.assign(trai.S.bag, { bi: 6, lua: 9, sua: 6 });
        trai.moLo('oven');
      });
      await nghi(300);
      const l1 = await bang();
      la(
        `${ten}: hàng công thức ghi giờ rút và giờ thường`,
        /Bánh bí Cả nhà đang giúp: 1 phút 15 giây \(thường 7 phút 30 giây\)/.test(l1) &&
          /Bánh mì 2 phút 30 giây/.test(l1),
        l1.slice(0, 240),
      );
      await chup('lo1');
      await p.click('[data-k=banhbi]');
      await nghi(200);
      await p.click('[data-k=banhbi]');
      await nghi(300);
      const l2 = await bang();
      la(
        `${ten}: đang nướng nói vì sao nhanh, mẻ thêm nói rõ là giờ thường`,
        /Đang nướng bánh bí, còn 1 phút 1\d giây\. Cả nhà đang giúp \(thường 7 phút 30 giây.*Cả 2 mẻ xong sau 2 phút (2\d|30) giây/.test(
          l2,
        ) && /Bánh bí Việc đã đủ mẻ, nướng thêm mất 7 phút 30 giây/.test(l2),
        l2.slice(0, 330),
      );
      await chup('lo2');
      await dongBang();
      /* B1c: việc truyện */
      await p.evaluate(() => {
        const S = trai.S;
        S.oven = { kind: null, p: 0, ready: null };
        S.bag.sua = 0;
        S.bag.banhbi = 2;
        S.cow = { food: 0, milk: 0 };
        trai.moDon();
      });
      await nghi(300);
      const d1 = await bang();
      la(
        `${ten}: việc truyện báo món lâu nhất theo giờ đã rút`,
        /Lâu nhất: sữa, khoảng 2 phút/.test(d1),
        d1.slice(0, 260),
      );
      await chup('don1');
      await dongBang();
      /* táo */
      await den(15, 1, { lua: 3, trung: 3 });
      await p.evaluate(() => {
        const S = trai.S;
        S.tao = { n: 0, p: 0.1 };
      });
      await nghi(500);
      const t1 = await p.evaluate(() => {
        document.querySelector('#dangCho').click();
        return document.querySelector('#sheetBody').innerText.replace(/\s+/g, ' ');
      });
      la(
        `${ten}: táo được giúp có nhãn và số thật`,
        /Cây táo chín lứa nữa Cả nhà đang giúp \(thường (20|2[1-3]) phút( \d+ giây)?\).*1:0\d/.test(t1),
        t1.slice(0, 200),
      );
      await dongBang();
      /* B1b, B1c: chương bốn */
      await p.evaluate(() => trai.hangDoi.ve());
      /* như vừa quay về trại: được tự mở thêm một bảng */
      await den(20, 1, { dau: 5, lua: 9 });
      await p.evaluate(() => {
        const S = trai.S;
        delete S.gioThuong;
        S.order = { ...trai.R.EXTRA.find((o) => o.need.sua) };
        S.cho = null;
        trai.R.doCho(S);
        S.cho[0] = { ...trai.R.EXTRA.find((o) => o.need.sua > 1), need: { sua: 2 } };
      });
      const co = await p
          .waitForFunction(
            () =>
              document.querySelector('#sheet').open &&
              /Ai về việc nấy/.test(document.querySelector('#sheetBody').innerText),
            null,
            { timeout: 15000 },
          )
          .then(
            () => true,
            () => false,
          ),
        c1 = await bang();
      la(
        `${ten}: sang chương bốn thì có lời dặn, kèm số thật`,
        co && /Cúc ăn xong chừng 15 phút mới có 1 bình sữa/.test(c1) && /mỗi lần vắt được 2 bình/.test(c1),
        c1,
      );
      await nghi(300);
      await chup('chuongbon');
      await p.click('#sheetBody .go');
      await nghi(400);
      la(`${ten}: nút dẫn tới máng cỏ`, /Sửa sang Hang Sóc/.test(await bang()));
      await dongBang();
      await nghi(7000);
      la(
        `${ten}: không hiện lần hai`,
        !/Ai về việc nấy/.test(await bang()) && (await p.evaluate(() => trai.S.gioThuong === 1)),
      );
      la(
        `${ten}: dấu đã nghe nằm trong bản lưu`,
        await p.evaluate(() => /"gioThuong":1/.test(JSON.stringify(Object.values(localStorage)).replace(/\\/g, ''))),
      );
      await dongBang();
      await p.evaluate(() => trai.moDon());
      await nghi(300);
      const d2 = await bang(),
        n = await p.evaluate(() =>
          [...document.querySelectorAll('.choLau')].map((e) => [
            e.textContent,
            e.closest('[data-dong]').dataset.dong,
            e.scrollWidth <= e.clientWidth + 1,
          ]),
        );
      la(
        `${ten}: đơn chính và đơn cú có dòng Lâu nhất`,
        n.some((q) => q[1] === 'chinh') &&
          n.some((q) => q[1] === 'cho-0' && /sữa, khoảng 30 phút/.test(q[0])) &&
          n.every((q) => q[2]),
        JSON.stringify(n),
      );
      la(`${ten}: chương bốn không có nhãn giúp`, !/đang giúp|xúm vào/.test(d2));
      await chup('don4');
      await p.evaluate(() => {
        document.querySelector('[data-dong="cho-0"]').scrollIntoView({ block: 'center' });
      });
      await nghi(150);
      await chup('don4b');
      await p.evaluate(() => {
        for (const o of [trai.S.order, ...trai.S.cho]) for (const k in o.need) trai.S.bag[k] = 40;
        trai.moDon();
      });
      la(`${ten}: đủ hàng thì không còn dòng nào`, await p.evaluate(() => !document.querySelector('.choLau')));
      la(`${ten}: không có lỗi trang`, !loi.length, loi[0] ?? '');
      await dong();
    },
  );
  await b.close();
}
console.log(hong.length ? `HỎNG ${hong.length}: ${hong.join('; ')}` : 'đạt hết');
process.exit(hong.length ? 1 : 0);
