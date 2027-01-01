// node than.mjs : luật của đơn cả mâm và Giao đẹp: đơn lớn dần theo cấp, món kèm, tim, quà, và máy chủ soi được.
import * as R from '../src/rules.js';
import * as T from '../src/than.js';
import * as K from '../src/cap.js';
import { kiem, dungKhuon } from '../src/kiem.js';
import { loiDon, LOI_MAM } from '../src/loidon.js';
const hong = [],
  dung = (dk, ten, them = '') => {
    if (!dk) hong.push(`${ten} ${typeof them === 'string' ? them : JSON.stringify(them)}`);
  },
  D = 864e5,
  T0 = Date.UTC(2026, 11, 25, 17),
  sao = (s) => JSON.parse(JSON.stringify(s));
function trai(cap, story = R.STORY.length, h = 7) {
  const s = R.newGame(h);
  s.gap = true;
  s.mo = true;
  s.phep.hoc = true;
  while (s.story < story) {
    const o = s.order;
    for (const [k, n] of Object.entries(o.need ?? {})) s.bag[k] += n;
    if (o.viec) s.viec = o.viec[1];
    R.deliver(s);
  }
  R.vaoNhipThat(s, T0);
  s.cu = { ten: 'x', cap };
  s.capNhan = K.capTrai(s);
  R.doCho(s);
  return s;
}
/* chữ */
for (const w of T.AI_THAN) {
  dung(
    T.THICH[w]?.length >= 4 && T.LOI_THICH[w] && LOI_MAM[w] && T.CHUYEN_THAN[w].length === T.MOC_TIM.length,
    `thiếu phần của ${w}`,
  );
  for (const [k, n] of T.THICH[w])
    dung(
      k in R.NANG_MON && R.NANG_MON[k] * n >= 35 && R.NANG_MON[k] * n <= 215,
      `món kèm quá nhẹ hoặc quá nặng công: ${w} ${k}`,
    ) /* so theo độ nặng công, không theo giá Sickle: một ổ bánh mì 38, một bát súp 213 */;
  for (const [ten, a, b, [k, n]] of T.CHUYEN_THAN[w]) {
    dung(R.ITEMS[k] && n > 0, `quà lạ ${k}`);
    for (const t of [ten, a, b]) dung(!/\d|—|–|;/.test(t) && t.length < 115, `sai kiểu chữ: ${t}`);
  }
}
dung(
  new Set(T.AI_THAN.flatMap((w) => T.CHUYEN_THAN[w].map((c) => c[0]))).size === T.SO_CHUYEN_THAN &&
    T.SO_CHUYEN_THAN === 42,
  'trùng tên chuyện',
);
/* Fleur chỉ nhờ và chỉ hiện trong sổ khi đã sang ở */
{
  const s = trai(30),
    hoi = () => {
      const ai = new Set();
      for (let q = 0; q < 700; q++) {
        const i = q % s.cho.length;
        for (const g in s.cho[i].need) s.bag[g] = 99;
        R.giaoCho(s, i);
        ai.add(s.cho[i].who ?? 'molly');
      }
      return ai;
    };
  dung(!hoi().has('fleur') && !T.aiThan(s).includes('fleur') && T.soChuyenThan(s) === 39, 'Fleur chưa tới mà đã nhờ');
  s.cuoi = { b: 1, tu: 1, gop: {} };
  const ai = hoi();
  dung(
    ai.has('fleur') && ai.has('harry') && T.aiThan(s).includes('fleur') && T.soChuyenThan(s) === 42,
    'Fleur tới rồi mà không nhờ',
    [...ai],
  );
  dung(!!T.kemDep(s, { ...R.EXTRA.find((o) => o.who === 'fleur') }), 'đơn của Fleur có phần Giao đẹp');
}
/* đơn lớn dần */
const ty = (cap) => {
  const s = trai(cap);
  let n = 0,
    m = 0,
    gia = 0;
  for (let q = 0; q < 900; q++) {
    const i = q % s.cho.length;
    if (q % 9 === 0) s.hom = null;
    for (const g in s.cho[i].need) s.bag[g] = 99;
    const r = R.giaoCho(s, i),
      o = s.cho[i];
    if (!r) {
      dung(false, 'không giao được');
      break;
    }
    if (o.nho) continue;
    n++;
    if (o.them) {
      m++;
      dung(o.need[o.them[0]] === o.them[1] && o.xu <= R.DON_MAX && o.xu > 0, 'đơn cả mâm sai món hoặc sai giá', o);
      dung(R.coMon(s, o.them[0]), 'xin món chưa mở', o);
      dung(loiDon(o).endsWith(LOI_MAM[o.who ?? 'molly']), 'thiếu câu nối');
    }
    gia += Object.entries(o.need).reduce((x, [k, v]) => x + R.NANG_MON[k] * v, 0);
    const han = s.cho.flatMap(R.nhomHan);
    dung(
      new Set(han).size === han.length,
      'hai đơn chờ cùng xin một nhóm món có hạn',
      s.cho.map((d) => d.need),
    );
  }
  return [m / n, gia / n];
};
const [a5, a10, a16, a30] = [5, 10, 16, 30].map(ty);
dung(a5[0] === 0, 'cấp 5 chưa có đơn cả mâm', a5);
dung(a10[0] > 0.12 && a10[0] < 0.4, 'cấp 10', a10);
dung(a30[0] > 0.38 && a30[0] < 0.62, 'cấp 30', a30);
dung(
  a5[1] < a10[1] && a10[1] < a16[1] && a16[1] < a30[1],
  'cấp càng cao đơn càng lớn',
  [a5, a10, a16, a30].map((x) => Math.round(x[1])),
);
dung(R.nhoNgay(trai(5)) === 3 && R.nhoNgay(trai(12)) === 2 && R.nhoNgay(trai(20)) === 1, 'đơn nhỏ thưa dần');
/* mở lại trại: đơn cả mâm giữ nguyên món và giá */
{
  const s = trai(30);
  let q = 0;
  while (!s.cho.some((o) => o.them) && q++ < 200) {
    for (const g in s.cho[q % s.cho.length].need) s.bag[g] = 99;
    R.giaoCho(s, q % s.cho.length);
  }
  const cu = sao(s.cho),
    m = R.moTrai(sao(s));
  dung(JSON.stringify(m.cho) === JSON.stringify(cu), 'mở lại trại đổi đơn');
  for (const x of ['keo', ['keo', 99], ['la', 1], [], 5]) {
    const b = sao(s);
    b.cho[0] = { ...R.EXTRA[5], them: x };
    const o = R.moTrai(b).cho[0];
    dung(!o.them && o.xu > 0 && o.xu <= R.DON_MAX, 'đơn cả mâm hỏng thì thành đơn thường', o);
  }
}
/* giao đẹp */
{
  const s = trai(10, R.CHUONG2 - 1);
  dung(T.kemDep(s, { say: 'x', need: { lua: 1 } }) === null, 'chưa tới chương ba thì chưa có');
}
{
  const s = trai(30);
  let ngay = 1;
  const o = { ...R.EXTRA[5], l: 1 },
    w = o.who;
  dung(T.kemDep(s, { ...o, nho: 1 }) === null && T.kemDep(s, R.STORY[0]) === null, 'đơn nhỏ và đơn truyện không có');
  for (let n = 1, tim = 0; tim < 15; n++) {
    R.denGio(s, T0 + ngay * D);
    const don = { ...o, l: n % 4, ...(n % 3 ? {} : { them: ['sup', 1], need: { ...o.need, sup: 1 } }) },
      d = T.kemDep(s, don);
    if (!d) {
      dung(false, `ngày ${ngay} không có món kèm`);
      break;
    }
    dung(!(d[0] in don.need), 'món kèm trùng món của đơn');
    for (const k in s.bag) if (R.coMon(s, k)) s.bag[k] = Math.max(s.bag[k], 9);
    const cu = sao(s),
      xu = s.xu;
    s.dem.don = (s.dem.don ?? 0) + 1;
    R.soNgay(s).don += 1;
    const r = T.guiDep(s, don, d);
    tim = Math.min(15, tim + T.timDon(don));
    dung(r && r.tim === tim && s.bag[d[0]] === cu.bag[d[0]] - d[1] && s.xu === xu, 'tim, hàng, tiền', [r, tim]);
    dung(T.kemDep(s, don) === null, 'mỗi ngày một lần');
    if (r?.moc !== null) dung(s.co[r.qua[0]] >= r.qua[1], 'có quà');
    const k = kiem(cu, s, T0 + ngay * D, T0 + ngay * D + 6e4);
    dung(k.ok, `máy chủ nhận ngày ${ngay}`, k.loi);
    ngay++;
  }
  dung(T.bacThan(s, w) === 3 && T.kemDep(s, o) === null && T.daNgheThan(s) === 3, 'đủ mười lăm tim thì thôi');
  for (const k of new Set(T.CHUYEN_THAN[w].map((c) => c[3][0]))) dung(T.tangThan(s, k) > 0, `đếm quà ${k}`);
  dung(!!R.moTrai(sao(s)).than?.[w], 'mở lại còn tim');
  {
    const x = trai(30),
      don = { ...R.EXTRA[5], l: 1 },
      D2 = T0 + 2 * D;
    R.denGio(x, D2);
    x.giup = { ...x.giup, tim: 2 };
    const m = T.kemDep(x, don);
    x.bag[m[0]] = m[1];
    const cu = sao(x),
      r = T.guiDep(x, don, m);
    dung(r?.tim === 2 && x.giup.tim === 1, 'hộp bánh thêm một tim', [r, x.giup]);
    dung(
      kiem(cu, { ...sao(x), dem: { ...x.dem, don: (x.dem?.don ?? 0) + 1 } }, D2, D2 + 6e4).loi.every(
        (l) => l !== 'than',
      ),
      'máy chủ nhận tim của hộp bánh',
      kiem(cu, x, D2, D2 + 6e4).loi,
    );
    dung(T.kiemThan(cu, { ...x, than: { [don.who]: [4, 1] } }, 1, 1).includes('than'), 'bốn tim một đơn là gian');
  }
  const doi = (f) => {
    const b = sao(s);
    f(b);
    return kiem(s, b, T0 + ngay * D, T0 + ngay * D + 6e4).loi;
  };
  dung(
    doi((b) => {
      b.than.ginny = [9, b.that.ngay];
    }).includes('than'),
    'tự thêm tim',
  );
  dung(
    T.kiemThan(s, { ...s, than: { [w]: [2, 1] } }, 9, 9).includes('di-lui') &&
      T.kiemThan(s, { ...s, than: undefined }, 9, 9).includes('di-lui'),
    'luật tim đi lùi',
  );
  dung(
    doi((b) => {
      b.than[w] = [2, 1];
    }).length > 0,
    'tim đi lùi',
  );
  dung(
    doi((b) => {
      delete b.than;
    }).length > 0,
    'xoá sổ tim',
  );
  dung(
    doi((b) => {
      b.than.bong = [1, 1];
    }).includes('than'),
    'người lạ',
  );
  dung(
    doi((b) => {
      b.than[w] = [15, b.that.ngay + 9];
    }).includes('than'),
    'ngày tương lai',
  );
  dung(
    doi((b) => {
      b.co.tuonglun = (b.co.tuonglun ?? 0) + 1;
    }).includes('mon-xe'),
    'tự thêm tượng',
  );
  dung(!dungKhuon(s).length, 'khuôn', dungKhuon(s));
}
console.log(
  `tỉ lệ đơn cả mâm ở cấp 5, 10, 16, 30: ${[a5, a10, a16, a30].map((x) => `${Math.round(x[0] * 100)}%`).join(', ')}, giá trị hàng mỗi đơn ${[a5, a10, a16, a30].map((x) => Math.round(x[1])).join(', ')}`,
);
console.log(hong.length ? `HỎNG ${hong.length}\n${[...new Set(hong)].slice(0, 20).join('\n')}` : 'sạch');
process.exit(hong.length ? 1 : 0);
