// node sao.mjs : luật ba sao, tổng sao và bậc hộp pháo hoa (không cần trình duyệt).
import { MON } from '../src/cup.js';
import * as R from '../src/rules.js';
import * as T from '../src/luattro.js';
import { coFleur } from '../src/chuongbon.js';
let sai = 0;
const la = (t, ok, x = '') => {
  if (!ok) {
    sai++;
    console.log('SAI', t, x);
  }
};
const s = R.newGame(1);
s.kim.fred = 0;
const k1 = T.thang(s, 'pvz', 1, 100, 2, R, 2);
la('màn 1 hai sao', k1.sao === 2 && k1.them === 2 && s.tro.rec.pvz.sao === '2', s.tro.rec.pvz.sao);
T.thang(s, 'pvz', 1, 100, 2, R, 1);
la('chơi lại kém hơn thì giữ sao cũ', s.tro.rec.pvz.sao === '2');
const k2 = T.thang(s, 'pvz', 1, 100, 2, R, 3);
la('chơi lại hơn thì lên', k2.them === 1 && !k2.moi && s.tro.rec.pvz.sao === '3');
la('nhảy màn', T.thang(s, 'pvz', 5, 1, 1, R, 3) === null);
la('sao lạ bị kẹp', T.thang(s, 'pvz', 2, 1, 1, R, 99).sao === 3 && T.thang(s, 'pvz', 3, 1, 1, R, undefined).sao === 1);
const c = R.newGame(1);
c.tro = { rec: { pvz: { xong: 20, diem: 1, chuoi: 1 } }, ngay: 0, qua: 0, moi: false, ky: [] };
la('trại cũ mỗi màn một sao', T.saoCua(c, 'pvz') === 20);
c.kim.fred = 0;
const k = T.thang(c, 'pvz', 21, 1, 1, R, 3);
la('cộng tiếp từ trại cũ', T.saoCua(c, 'pvz') === 23 && c.tro.rec.pvz.sao.length === 21);
la('chưa có pháo hoa', !c.co.phaohoa && k.phao === 0);
const q = T.thang(c, 'pvz', 22, 1, 1, R, 3);
la('đủ 25 sao có hộp pháo hoa', q.phao === 1 && c.co.phaohoa === 1, JSON.stringify(q));
la('đặt được hộp', !!R.datGan(c, 'phaohoa', [3, 9]));
c.co.phaohoa = 0;
T.buKy(c);
la('không tặng hai hộp', !c.co.phaohoa);
for (const id of T.DS) la('mỗi trò hai mục tiêu', T.TRO[id].sao.length === 2, id);
let n = 0;
const d = R.newGame(1);
for (const id of T.DS) {
  d.tro ??= { rec: {}, ngay: 0, qua: 0, moi: false, ky: [] };
  d.tro.rec[id] = { xong: 150, diem: 1, chuoi: 1, sao: '3'.repeat(150) };
}
n = T.tongSao(d);
la('tối đa mỗi trò 450 sao, bậc 6', n === T.DS.length * 450 && T.bacPhao(d) === 6, n);
/* Xếp Kệ: mở khi Fleur tới ở, quà là hộp bánh thêm tim, đã đủ ba hộp (hoặc chưa có Giao đẹp) thì được phân bón */
{
  const id = 'goods_sort',
    x = R.newGame(2);
  for (const k in x.kim) x.kim[k] = 0;
  la('Fleur chưa tới thì chưa mở', !T.moDuoc(x, id) && T.dangMo(x).length === 8);
  x.cuoi = { b: 1, tu: 3, gop: {} };
  la('Fleur tới ở thì mở', T.moDuoc(x, id) && coFleur(x) && T.dangMo(x).includes(id));
  const p0 = x.bag.phan,
    a = T.thang(x, id, 1, 900, 2, R, 3);
  la(
    'chưa có Giao đẹp thì tặng phân bón',
    x.bag.phan === p0 + (a.doi ? 2 : 1) && !x.giup.tim && /phân bón/.test(a.qua),
    a.qua,
  );
  x.story = R.CHUONG2;
  for (let m = 2; m <= 12; m++) {
    x.tro.ngay = 0;
    x.tro.qua = 0;
    T.thang(x, id, m, 900, 2, R, 2);
  }
  la('giữ nhiều nhất ba hộp bánh', x.giup.tim === T.TIM_GIU && x.bag.phan > p0 + 1, x.giup.tim);
  la('màn 10 có kệ gia vị', x.co.kegiavi === 1 && x.tro.ky.includes('kegiavi'));
  la('trại cũ chưa có ngăn hộp bánh', !T.dung({ giup: { lo: 1 } }, 'tim'));
  la('Cúp Nhà có mười một trò và nông trại', MON.length === 12 && MON.includes(id));
}
/* Dò Mìn và Bắn Cá: Harry và Luna không có kim nên mở theo truyện; quà là việc giúp ở trại, không có Sickle, có điểm
   Cúp Nhà */
{
  const x = R.newGame(3),
    xu = x.xu,
    man = R.STORY.findIndex((o) => o.id === 'man');
  for (const k in x.kim) x.kim[k] = 0;
  x.story = R.CHUONG2 - 1;
  la('trước bữa tối đủ chín người thì chưa mở', !T.moDuoc(x, 'minesweeper') && !T.moDuoc(x, 'fish_shooter'));
  x.story = R.CHUONG2;
  la('đủ chín người thì mở Dò Mìn', T.moDuoc(x, 'minesweeper') && !T.moDuoc(x, 'fish_shooter'));
  x.story = man;
  la('đang nhận đơn mận thì chưa mở Bắn Cá', !T.moDuoc(x, 'fish_shooter'));
  x.story = man + 1;
  la('giao mận xong thì mở Bắn Cá', T.moDuoc(x, 'fish_shooter') && T.dangMo(x).length === 10);
  const g = R.seasonOf(x).love ?? 'lua',
    n0 = x.bag[g],
    a = T.thang(x, 'minesweeper', 1, 500, 1, R, 3);
  la('Harry nhặt giúp nông sản', x.bag[g] === n0 + (a.doi ? 4 : 2), x.bag[g] - n0);
  for (const p of x.plots) p.wet = 0;
  T.thang(x, 'fish_shooter', 1, 500, 1, R, 3);
  la(
    'Luna tưới mọi luống',
    x.plots.every((p) => p.wet === 1),
  );
  for (const id of ['minesweeper', 'fish_shooter']) {
    for (let m = 2; m <= 10; m++) T.thang(x, id, m, 1, 1, R, 2);
    const k = T.TRO[id].ky[0];
    la('màn 10 có món kỷ niệm', x.co[k] === 1 && x.tro.ky.includes(k) && !!R.ITEMS[k], k);
    la('là một môn của Cúp Nhà', MON.includes(id));
  }
  la('chơi trò không ra Sickle', x.xu === xu, x.xu - xu);
}
console.log(sai ? `${sai} SAI` : 'đạt cả');
process.exit(sai ? 1 : 0);
