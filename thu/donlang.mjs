// node donlang.mjs : luật thuần của Đợt 16. Luống theo khu đất, liềm sắc dần, góp tiền từng phần, đơn của làng, ba
// chuyện cấp 8/10/12, và phần máy chủ soi.
import * as R from '../src/rules.js';
import * as K from '../src/cap.js';
import * as LG from '../src/donlang.js';
import * as GI from '../src/chuyengiua.js';
import * as L5 from '../src/laigiong.js';
import { kiem, dungKhuon, cuaCai } from '../src/kiem.js';
import { coAo, daNhuom } from '../src/ao.js';
import { CANH_LANG } from '../src/canhlang.js';
let sai = 0;
const dung = (dk, ten, them = '') => {
  if (!dk) {
    sai++;
    console.log('SAI', ten, them);
  }
};
const T0 = Date.UTC(2026, 11, 28, 3),
  D = 864e5,
  sao = (o) => structuredClone(o);
const trai = (cap = 40) => {
  const s = R.newGame(3);
  s.story = R.STORY.length;
  s.mo = true;
  s.stage = 5;
  for (const k in s.kim) s.kim[k] = 0;
  s.order = { need: { lua: 4 }, xu: 0, say: '' };
  R.vaoNhipThat(s, T0);
  s.cu = { cap };
  s.luc = T0;
  return s;
};
/* luống: đất nhà 12, mỗi khu thêm 2 */
{
  const s = trai();
  dung(R.maxLuong(s) === 12, 'đất nhà 12 luống');
  s.khu = ['ao'];
  dung(R.maxLuong(s) === 14, 'một khu 14');
  s.khu = ['ao', 'doi', 'sau', 'rung'];
  dung(R.maxLuong(s) === 20 && R.MAX_PLOTS === 20, 'đủ bốn khu 20');
  s.khu = ['ao'];
  s.xu = 9e6;
  for (let j = 13; j > -20; j--)
    for (let i = -14; i < 24; i++) if (R.canPut(s, 'luong', { i, j, r: 0 })) R.buyItem(s, 'luong', { i, j, r: 0 });
  dung(s.plots.length === 14, 'mua tới đúng 14 luống', s.plots.length);
  dung(!dungKhuon(s).includes('qua-nhieu-mon'), '14 luống hợp lệ khi có một khu');
  const q = sao(s);
  q.khu = [];
  dung(dungKhuon(q).includes('qua-nhieu-mon'), 'chưa mở khu mà 14 luống thì bị giữ');
}
/* liềm */
{
  const s = trai();
  s.dem = {};
  const B = [0, 99, 100, 399, 400, 1199, 1200].map((n) => {
    s.dem.lua = n;
    return R.bacLiem(s);
  });
  dung(B.join() === '0,0,1,1,2,2,3', 'bậc liềm theo số luống đã gặt', B);
  dung(R.tamLiem(s) > 1.8 && R.tamLiem(s) < 1.9, 'tầm liềm bậc ba', R.tamLiem(s));
}
/* góp tiền từng phần: tổng của cải không đổi, đủ năm phần thì mở không tốn thêm */
{
  const s = trai(70);
  s.xu = 400_000;
  const k = Object.keys(K.DAT_MO).find((q) => K.DAT_MO[q].xu >= K.GOP_TU);
  dung(!!k, 'có khu đất đắt');
  const w = cuaCai(s),
    gia = K.DAT_MO[k].xu;
  s.capNhan = K.capTrai(s);
  let n = 0;
  const a = sao(s);
  while (K.gopXu(s, k)) {
    n++;
    dung(K.soPhan(s, k) === n, `phần thứ ${n}`, K.soPhan(s, k));
    dung(cuaCai(s) === w, 'của cải giữ nguyên khi góp');
  }
  dung(n === 5 && s.xu === 400_000 - gia && K.conXu(s, k) === 0, 'năm phần là đủ', [n, s.xu]);
  dung(kiem(a, s, T0, T0 + 3e4).ok, 'máy chủ nhận góp tiền', JSON.stringify(kiem(a, s, T0, T0 + 3e4)));
  const b = sao(s);
  dung(K.moDat(s, k) && s.xu === 400_000 - gia && !s.gopXu[k], 'mở đất không tốn thêm');
  dung(cuaCai(s) === w, 'mở xong của cải vẫn vậy');
  dung(kiem(b, s, T0, T0 + 3e4).ok, 'máy chủ nhận mở đất', JSON.stringify(kiem(b, s, T0, T0 + 3e4)));
  const c = sao(b);
  c.gopXu[k] = gia + 1;
  dung(!kiem(b, c, T0, T0 + 3e4).ok, 'góp quá giá thì bị giữ');
  const d = sao(a),
    kd = Object.keys(K.DAT_MO).find((q) => K.DAT_MO[q].xu >= 80_000);
  d.gopXu = { [kd]: 60_000 };
  dung(kiem(a, d, T0, T0 + 3e4).loi.includes('tien'), 'góp khống thì bị giữ');
  /* thử ở khu đất đắt: 60.000 vượt xa mức kiếm được trong nửa phút */
  const e = sao(a);
  e.gopXu = { trang: 5 };
  dung(!kiem(a, e, T0, T0 + 3e4).ok, 'góp cho món lạ thì bị giữ');
  const re = Object.keys(K.DAT_MO).find((q) => K.DAT_MO[q].xu < K.GOP_TU);
  dung(!K.gopXu(trai(70), re), 'món rẻ thì trả một lần');
}
{
  const s = trai(70);
  s.xu = 900_000;
  s.lon = { guong: { bac: 2 } };
  const c = K.changKe(s, 'guong');
  if (c.xu >= K.GOP_TU) {
    K.gopXu(s, 'guong');
    K.gopXu(s, 'guong');
    const x = s.xu;
    for (const [g, n] of Object.entries(c.need)) {
      s.bag[g] = n;
      K.gopVao(s, 'guong', g, 0);
    }
    dung(K.goiTho(s, 'guong', T0) && s.xu === x - (c.xu - 2 * Math.ceil(c.xu / 5)), 'gọi thợ chỉ trả phần còn thiếu', [
      x,
      s.xu,
      c.xu,
    ]);
    dung(!s.gopXu.guong && !K.gopDuoc(s, 'guong'), 'đang xây thì không góp nữa');
  }
}
/* đặt làm thêm món kỷ niệm đã có */
{
  const s = trai(20);
  s.xu = 5000;
  s.capNhan = K.capTrai(s);
  dung(!K.datThem(s, 'quanco'), 'chưa có thì chưa làm thêm được');
  s.tro = { ...(s.tro ?? {}), ky: ['quanco'], rec: { hogwarts_conquest: { xong: 10, diem: 1, chuoi: 1 } } };
  s.co.quanco = 1;
  const a = sao(s),
    w = cuaCai(s);
  dung(
    K.datThem(s, 'quanco') && s.co.quanco === 2 && s.xu === 5000 - K.THEM.quanco && cuaCai(s) === w,
    'làm thêm trừ đúng tiền',
  );
  const q = kiem(a, s, T0, T0 + 3e4);
  dung(q.ok, 'máy chủ nhận món làm thêm', JSON.stringify(q));
  const b = sao(a);
  b.co.quanco = 3;
  dung(!kiem(a, b, T0, T0 + 3e4).ok, 'tự thêm món thì bị giữ');
  const c = sao(a);
  c.them = { quanco: 1 };
  c.co.quanco = 2;
  dung(kiem(a, c, T0, T0 + 3e4).loi.includes('tien'), 'ghi đã đặt mà không trả tiền');
  const e = sao(s);
  delete e.them;
  dung(!kiem(s, e, T0, T0 + 3e4).ok, 'xoá sổ đặt thêm');
  for (const k in K.THEM) dung(R.ITEMS[k] && K.THEM[k] >= 300 && K.THEM[k] <= 1200, `${k} giá vừa`);
  s.co.conghoa = 1;
  s.hoi = { ...(s.hoi ?? { tuan: 0, buoc: 0, ngay: 0, hom: 0 }), xong: 1 };
  const h = sao(s);
  K.datThem(s, 'conghoa');
  const m = kiem(h, s, T0, T0 + 3e4);
  dung(!m.loi.includes('hoi'), 'làm thêm món hội không bị coi là gian', JSON.stringify(m));
}
/* đơn của làng */
{
  const s = trai(14);
  dung(!LG.moLang(s), 'cấp 14 chưa có');
  s.cu.cap = 15;
  dung(LG.moLang(s) && !LG.moLang(s) && !!LG.donLang(s), 'cấp 15 mở một lần');
  dung(LG.LANG.length === 12 && new Set(LG.LANG.map((c) => c.id)).size === 12, 'mười hai đơn');
  for (const c of LG.LANG) {
    for (const g in c.need) dung(R.GOODS[g], `${c.id} cần ${g}`);
    dung(R.ITEMS[c.tang[0]] && c.tang[1] > 0, `${c.id} tặng ${c.tang[0]}`);
    dung(
      c.canh.length >= 3 && c.canh.every(([, l]) => l.length <= 96 && (l.match(/[.!?](\s|$)/g) ?? []).length <= 3),
      `${c.id} câu thoại gọn`,
      c.canh.map(([, l]) => l.length),
    );
  }
  for (const khu of [[], ['ao'], ['ao', 'doi'], ['ao', 'doi', 'rung']]) {
    const q = trai(20);
    q.khu = khu;
    for (let n = 0; n < 12; n++)
      for (const g in LG.hangLang(n, khu))
        dung(R.coMon(q, g), `khu ${khu.join('+') || 'chưa có'}: đơn ${n + 1} xin ${g} làm được`);
  }
  for (const k of ['sam', 'aolen', 'dautay'])
    dung(LG.LANG.filter((c) => c.need[k]).length >= 3, `${k} có mặt trong ít nhất ba đơn`);
  const L = Object.keys(LG.donLang(s).need),
    xu = s.xu,
    phan = s.bag.phan;
  for (const g of L) {
    s.bag[g] = 200;
    LG.gopLang(s, g);
    dung(s.bag[g] === 200 - LG.donLang(s).need[g], `trừ đúng ${g}`);
  }
  s.khu = ['ao'];
  dung(LG.duLang(s), 'mở thêm đất giữa chừng thì số hàng không đổi');
  s.khu = [];
  s.capNhan = K.capTrai(s);
  const a = sao(s),
    r = LG.giaoLang(s);
  dung(
    r && s.lang.n === 1 && !LG.donLang(s) && s.xu === xu && s.bag.phan === phan,
    'giao xong: không Sickle, không phân bón',
  );
  dung(s.co[r.don.tang[0]] >= r.don.tang[1], 'có món trang trí');
  dung(!!r.phan, 'có phấn giống lạ');
  dung(kiem(a, s, T0, T0 + 3e4).ok, 'máy chủ nhận', JSON.stringify(kiem(a, s, T0, T0 + 3e4)));
  const b = sao(s);
  b.lang.n = 2;
  b.dem.lang = 2;
  dung(!kiem(s, b, T0, T0 + 3e4).ok, 'hai đơn một tuần thì bị giữ');
  const c = sao(a);
  c.lang = { n: 1, tuan: K.tuanTrai(s), khu: [], gop: {} };
  dung(!kiem(a, c, T0, T0 + 3e4).ok, 'không ghi sổ đếm thì bị giữ');
  const d = sao(s);
  d.lang.n = 0;
  dung(!kiem(s, d, T0, T0 + 3e4).ok, 'không đi lùi');
  const e = sao(s);
  e.lang.gop = { lua: 900 };
  dung(!kiem(s, e, T0, T0 + 3e4).ok, 'góp quá số');
  const f = sao(s);
  delete f.lang;
  dung(!kiem(s, f, T0, T0 + 3e4).ok, 'xoá sổ làng');
  R.denGio(s, T0 + 8 * D);
  dung(!!LG.donLang(s), 'tuần sau có đơn mới');
  s.lang.n = 2;
  s.dem.lang = 2;
  for (const g in LG.donLang(s).need) {
    s.bag[g] = 200;
    LG.gopLang(s, g);
  }
  const m = LG.giaoLang(s);
  dung(m.mau === 3 && daNhuom(s, 'l3') && !daNhuom(s, 'l6'), 'đơn thứ ba cho màu sơn');
  dung(coAo(s, 'm', 'l3'), 'màu sơn dùng được cho mái');
  const h = LG.hangLang(12, []);
  dung(
    Object.values(h).reduce((x, y) => x + y) > Object.values(LG.hangLang(0, [])).reduce((x, y) => x + y),
    'vòng hai xin nhiều hơn',
  );
}
/* mười ba đơn liền nhau, tuần nào cũng giao: máy chủ nhận hết, quà không vượt số được tặng */
{
  const s = trai(40);
  s.khu = ['ao', 'doi', 'rung'];
  LG.moLang(s);
  s.capNhan = K.capTrai(s);
  s.lang.khu = [...s.khu];
  const co = {};
  for (let n = 1; n <= 13; n++) {
    R.denGio(s, T0 + (n * 7 + 1) * D);
    for (const k in s.bag) s.bag[k] = 400;
    const a = sao(s);
    for (const g in LG.donLang(s).need) LG.gopLang(s, g);
    const r = LG.giaoLang(s);
    dung(!!r, `giao đơn ${n}`);
    if (!r) break;
    co[r.don.tang[0]] = (co[r.don.tang[0]] ?? 0) + r.don.tang[1];
    const q = kiem(a, s, T0 + (n * 7 + 1) * D, T0 + (n * 7 + 1) * D + 6e4);
    dung(q.ok, `máy chủ nhận đơn ${n}`, JSON.stringify(q.loi));
  }
  for (const k in co) dung(LG.tangLang(s, k) === co[k], `đếm đúng quà ${k}`, [LG.tangLang(s, k), co[k]]);
  const b = sao(s);
  b.co.leutrai += 1;
  dung(dungKhuon(b).includes('mon-xe'), 'tự thêm lều thì bị giữ');
}
/* ba chuyện */
{
  const s = trai(7);
  dung(!GI.giuaCho(s) && GI.giuaKe(s) === 8, 'cấp 7 báo chuyện sắp tới');
  s.cu.cap = 8;
  dung(GI.giuaCho(s)?.id === 'giua1', 'cấp 8 có chuyện');
  const a = sao(s),
    c = GI.xemGiua(s);
  dung(c && s.giua === 1 && s.co[c.tang[0]] >= c.tang[1] && !GI.giuaCho(s), 'xem xong có quà, chờ cấp 9');
  a.capNhan = s.capNhan = K.capTrai(s);
  dung(kiem(a, s, T0, T0 + 3e4).ok, 'máy chủ nhận chuyện', JSON.stringify(kiem(a, s, T0, T0 + 3e4)));
  const b = sao(s);
  b.giua = 3;
  dung(!kiem(s, b, T0, T0 + 3e4).ok, 'nhảy chuyện thì bị giữ');
  s.cu.cap = 10;
  GI.xemGiua(s);
  GI.xemGiua(s);
  dung(s.giua === 3 && !GI.giuaCho(s) && !GI.giuaKe(s), 'xem đủ ba chuyện');
  const d = trai(12);
  d.cuoi = { b: 0, tu: 0, gop: {} };
  dung(!GI.giuaCho(d), 'đã sang chương bốn thì thôi');
  for (const g of GI.GIUA) dung(CANH_LANG[g.id] && R.ITEMS[g.tang[0]], `${g.id} có cảnh và quà`);
}
/* lai giống: gieo tiếp giống lạ đã có cạnh cây khác thì vẫn được phấn của giống khác, không im lặng */
{
  const s = trai(20),
    [x, z] = R.center(R.ITEMS.luong, s.plots[0]),
    ke = s.plots.findIndex((q, i) => i && ((c) => Math.hypot(c[0] - x, c[1] - z) <= L5.KE)(R.center(R.ITEMS.luong, q))),
    dat = (i, crop) => Object.assign(s.plots[i], { crop, g: 1, nuoc: 1, wet: 1 });
  let doi = 0;
  for (const crop of Object.keys(R.CROPS)) {
    const D = Object.entries(L5.GIONG).filter(([, v]) => v[0] === crop);
    if (D.length < 2) continue;
    doi++;
    const [[a], [b, v]] = D;
    s.lai = { phan: {}, co: [a], chon: { [crop]: a }, moc: 0 };
    dat(0, crop);
    s.plots[0].giong = a;
    dat(ke, v[1]);
    const r = L5.thuPhan(s, 0);
    dung(r?.id === b && r.n === 1, `gieo ${a} cạnh ${v[1]} vẫn ra phấn ${b}`, JSON.stringify(r));
    s.plots[0].giong = b;
    dung(!L5.thuPhan(s, 0), 'luống đang nảy giống mới thì chưa cho phấn');
  }
  dung(doi >= 5, 'có đủ cây hai giống để thử', doi);
}
console.log(sai ? `HỎNG ${sai}` : 'sạch');
process.exit(sai ? 1 : 0);
