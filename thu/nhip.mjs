// node nhip.mjs : nhịp vẽ và mức hình tự chỉnh (src/nhip.js) trên các máy giả: màn hình 60 tới 240 Hz, máy yếu, máy
// khoá 30 hình, máy chậm một lúc.
import { Nhip, BAC, doanBac } from '../src/nhip.js';
let sai = 0;
const dung = (dk, ten) => {
  if (!dk) {
    sai++;
    console.log('SAI', ten);
  }
};
/* 1. màn hình tần số cao không vẽ thừa */
for (const [hz, a, b] of [
  [60, 59, 61],
  [75, 74, 76],
  [90, 89, 91],
  [120, 59, 61],
  [144, 71, 73],
  [165, 81, 84],
  [240, 59, 61],
])
  for (const thua of [false, true]) {
    const n = new Nhip({ luu: false });
    let ve = 0,
      t = 1000;
    for (let i = 0; i < hz * 6; i++) {
      t += 1000 / hz;
      if (n.den(t, thua) && i >= hz * 2) ve++;
    }
    const c = thua ? 2 : 1;
    dung(ve / 4 >= a / c - 1 && ve / 4 <= b / c + 1, `${hz} Hz ${thua ? 'đứng yên' : ''} vẽ ${ve / 4} hình một giây`);
  }
/** Chạy giay giây trên máy cần ms(bậc, giây thứ) mili giây một khung; trả về các lần đổi bậc. */
const may = (n, giay, ms) => {
  const L = [];
  let t = 0;
  n.doi = () => L.push([+(t / 1000).toFixed(1), n.b]);
  while (t < giay * 1000) {
    const can = ms(n.b, t / 1000),
      nh = BAC[n.b].nua ? 33.4 : 16.7,
      dt = Math.max(nh, Math.ceil(can / 16.7) * 16.7);
    t += dt;
    n.den(t);
    n.do(dt);
  }
  return L;
};
/* 2. máy khoẻ giữ nguyên hình đẹp nhất; máy yếu dừng ở bậc đầu tiên đủ nhanh, trong mười lăm giây, rồi thôi không
   nhảy qua nhảy lại */
{
  const n = new Nhip({ luu: false });
  dung(!may(n, 120, () => 9).length && n.b === 0, 'máy khoẻ giữ bậc 0');
}
for (const [ten, gia, dich] of [
  ['hơi yếu', [21, 15, 11, 9, 8, 8], 1],
  ['yếu', [40, 28, 21, 15, 11, 11], 3],
  ['rất yếu', [90, 70, 52, 40, 29, 29], 5],
]) {
  const n = new Nhip({ luu: false }),
    L = may(n, 300, (b) => gia[b]),
    dau = L.find(([, b]) => b >= dich);
  dung(dau && dau[0] < 18, `máy ${ten} tới bậc ${dich} lúc ${dau?.[0]} giây`);
  dung(n.b === dich && L.length <= dich + 2, `máy ${ten} dừng ở bậc ${n.b} sau ${L.length} lần đổi`);
}
/* 3. khoá 30 hình (tiết kiệm pin): hạ hình không nhanh hơn thì trả lại hình đẹp */
{
  const n = new Nhip({ luu: false });
  may(n, 60, () => 30);
  dung(n.b === 0, `khoá 30 hình: còn bậc ${n.b}`);
}
/* 4. chậm mười giây rồi êm: hình đẹp quay lại */
{
  const n = new Nhip({ luu: false });
  may(n, 120, (b, t) => (t > 4 && t < 9 ? 34 - b * 12 : 9));
  dung(n.b === 0, `chậm một lúc rồi êm: bậc ${n.b}`);
}
/* 5. người chơi tự chọn thì máy không đổi nữa; bậc đầu đoán theo máy */
{
  const n = new Nhip({ luu: false });
  n.datCo('net');
  dung(!may(n, 30, () => 60).length && n.bac === BAC[0], 'chọn Nét thì giữ nét');
  n.datCo('nhe');
  dung(n.bac === BAC[3], 'chọn Nhẹ máy');
}
dung(
  doanBac({ nhan: 8, nho: 8, cham: true, chip: 'Apple GPU' }) === 0 &&
    doanBac({ nhan: 8, nho: 2, cham: true, chip: 'Adreno (TM) 506' }) === 3 &&
    doanBac({ nhan: 4, nho: 3, cham: true, chip: 'Mali-G52' }) === 2 &&
    doanBac({ chip: 'Google SwiftShader' }) === 5,
  'đoán bậc theo máy',
);
for (let i = 1; i < BAC.length; i++)
  dung(BAC[i].net <= BAC[i - 1].net && (BAC[i].bong >= BAC[i - 1].bong || BAC[i].nua), `bậc ${i} nhẹ hơn bậc ${i - 1}`);
console.log(sai ? `${sai} chỗ sai` : 'nhịp vẽ đạt trên mọi máy giả');
process.exit(sai ? 1 : 0);
