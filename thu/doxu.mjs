// Đo Sickle mỗi ngày bằng daihan.mjs, trung bình nhiều hạt giống, bốn lượt cùng lúc. node doxu.mjs <số ngày> <số hạt>
// <kiểu,...>
// Kiểu: Ít, Đều, Nhiều, Máy. Thêm :6 là sáu luống, :k là không tưới không bón, :K0 là không mở khu đất nào, :q là lấy
// quà thay Sickle ở nửa số đơn, :n là lấy nguyên liệu đang thiếu, :nk là chỉ lấy khi nhờ nó mà giao ngay được đơn đắt
// hơn.
import { execFile } from 'node:child_process';
const [ngay = 90, sohat = 3, kieu = 'Ít,Đều,Đều:6,Nhiều,Máy'] = process.argv.slice(2),
  viec = [],
  kq = {};
for (const k of kieu.split(',')) for (let i = 0; i < +sohat; i++) viec.push([k, 5 + i * 13]);
const chay = ([k, h]) =>
  new Promise((ok, hong) => {
    const [ai, ...o] = k.split(':'),
      e = { ...process.env, JS: '1', HAT: String(h) };
    if (ai === 'Máy') e.MAY = '1';
    else e.AI = ai;
    for (const x of o) {
      if (/^\d+$/.test(x)) e.LUONG = x;
      if (x === 'k') e.TUOI = e.BON = '0';
      if (x[0] === 'K') e.KHU = x.slice(1).replaceAll('+', ',');
      if (x === 'q') e.QUA = 'nua';
      if (x === 'n') e.QUA = 'nl';
      if (x === 'nk') e.QUA = 'nlk';
    }
    execFile(
      process.execPath,
      [`${import.meta.dirname}/daihan.mjs`, String(ngay)],
      { env: e, maxBuffer: 3e7 },
      (er, ra, l) => {
        if (er) return hong(new Error(`${k} ${h}: ${l.slice(0, 300)}`));
        (kq[k] ??= []).push(JSON.parse(ra.split('@@')[1]));
        ok();
      },
    );
  });
await Promise.all(
  [0, 1, 2, 3].map(async () => {
    while (viec.length) await chay(viec.shift());
  }),
);
const tb = (L) => Math.round(L.reduce((a, b) => a + b, 0) / L.length),
  doan = (L, a, b) => (L[0].ngay.length > a ? tb(L.map((r) => tb(r.ngay.slice(a, b)))) : '-');
for (const k of kieu.split(',')) {
  const L = kq[k],
    m = L.map((r) => r.tb);
  console.log(
    `${k.padEnd(8)} trung bình ${tb(m)} (từ ${Math.min(...m)} tới ${Math.max(...m)}), 45 ngày đầu ${doan(L, 0, 45)}, tuần đầu ${doan(L, 0, 7)}, sau ngày 90 ${doan(L, 90)}, ${tb(L.map((r) => tb(r.donNgay)))} đơn một ngày, cấp ${tb(L.map((r) => r.cap))}, ${tb(L.map((r) => r.luong))} luống, truyện chặng ${(L.reduce((a, r) => a + r.hog, 0) / L.length).toFixed(1)}`,
  );
}
