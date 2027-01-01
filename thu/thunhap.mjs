// node thunhap.mjs [số ngày] : ba kiểu người chơi máy ở nhịp giờ thật, đo Sickle thu mỗi ngày. Chạy bằng luật thuần,
// không mở trình duyệt.
import * as R from '../src/rules.js';
import { tinhVu, chuKy, soCup, canMoc } from '../src/cup.js';
import { soTro } from '../src/luattro.js';
import { lam } from './may.mjs';
const G = 36e5,
  D = 24 * G,
  N = +(process.argv[2] ?? 30),
  T0 = Date.UTC(2026, 11, 25, 17); // 0 giờ thứ Bảy, giờ Việt Nam
/** Kiểu chơi: giờ ghé trong ngày và số phút mỗi lần. */
if (process.argv[3] === 'cu') {
  for (const k in R.MO) R.MO[k] = 999;
} // đo lại như trước khi có cây phép
const KIEU = {
  'Ít (3 lần ghé, mỗi lần 6 phút)': [
    [7, 6],
    [12, 6],
    [20, 6],
  ],
  'Đều (6 lần ghé, mỗi lần 12 phút)': [
    [7, 12],
    [10, 12],
    [12, 12],
    [16, 12],
    [19, 12],
    [22, 12],
  ],
  'Nhiều (mở game 10 tiếng)': [
    [8, 180],
    [13, 180],
    [19, 240],
  ],
  'Máy cày 24 giờ': [[0, 1439]],
};
const moc = (s) => ({ xu: s.xu, don: s.dem?.don ?? 0 });
for (const [ten, ghe] of Object.entries(KIEU)) {
  const s = R.newGame(11);
  s.story = R.STORY.length;
  R.dungVac(s);
  s.stage = 5;
  s.mo = true;
  s.phep.hoc = true;
  for (const k in s.kim) s.kim[k] = 0;
  s.order = { need: { lua: 4, dau: 2 }, xu: 0, say: 'đầu' };
  if (process.argv[3] !== 'nua') {
    soTro(s).rec.goods_sort = { xong: 1, diem: 0, chuoi: 1 };
    if (process.argv[3] !== 'chang') s.cuoi = { b: 10, tu: 1, gop: {} };
  }
  /* đã mở đủ trò và cưới xong, tức là giờ chờ đủ mức thường; 'nua': cố tình không mở đủ để giữ giờ chờ một nửa;
     'chang': mới xong chặng đầu */
  R.vaoNhipThat(s, T0);
  R.doCho(s);
  let thu = 0;
  const ngay = [],
    tuan = [];
  let xaCu = 0;
  for (let d = 0; d < N; d++) {
    const dau = moc(s);
    let lun = 0,
      tien = 0;
    for (const [h, m] of ghe) {
      const a = T0 + d * D + h * G;
      for (let t = 0; t <= m * 60; t += 20) {
        R.denGio(s, a + t * 1000);
        if (R.canRain(s)) R.castRain(s, 0.8);
        lam(s);
        for (let q = 0; q < 4 && R.ready(s); q++) {
          const x = s.xu;
          R.deliver(s);
          tien += s.xu - x;
        }
        for (let q = 0; q < s.cho.length; q++) tien += R.giaoCho(s, q)?.xu ?? 0;
        for (const q of ['lon', 'qua']) tien += R.giaoSang(s, q)?.xu ?? 0;
        if (t % 40 === 0 && t > 60) {
          lun++;
          tien += R.tossGnome(s);
        }
        tinhVu(s, a + t * 1000);
        soCup(s, a + t * 1000);
      }
    }
    if (d > 1 && s.plots.length < 12) {
      s.do = s.do.filter((o) => R.ITEMS[o.k].nha || o.k === 'cay');
      for (let j = 13; j > -20; j--)
        for (let i = -14; i < 14; i++)
          if (s.plots.length < 12 && R.canPut(s, 'luong', { i, j, r: 0 }) && s.xu > R.priceOf(s, 'luong')) {
            R.buyItem(s, 'luong', { i, j, r: 0 });
          }
    }
    if (process.argv[3] !== 'khong')
      for (let co = true; co; ) {
        co = false;
        const k = Object.keys(R.NANG)
          .filter((q) => R.giaNang(s, q) !== null)
          .sort((a, b) => R.giaNang(s, a) - R.giaNang(s, b))[0];
        if (k) co = R.nangCap(s, k);
      }
    ngay.push([tien, moc(s).don - dau.don, lun]);
    thu += tien;
    if (d % 7 === 6) {
      tuan.push(s.vu.moc - xaCu);
      xaCu = s.vu.moc;
    }
  }
  const tb = (L, i) => Math.round(L.reduce((n, e) => n + e[i], 0) / L.length),
    cuoi = ngay.slice(-7);
  console.log(
    `${ten}\n   tuần đầu ${tb(ngay.slice(0, 7), 0)} Sickle một ngày, tuần cuối ${tb(cuoi, 0)} (${tb(cuoi, 1)} đơn, ${tb(cuoi, 2)} thần lùn), ${s.plots.length} luống, mốc vụ mùa mỗi tuần ${tuan.join(', ')}, còn ${s.xu} Sickle, sửa sang ${JSON.stringify(s.nang ?? {})}`,
  );
}
