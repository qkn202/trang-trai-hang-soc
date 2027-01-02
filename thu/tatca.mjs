// node tatca.mjs [luat|trang|goi|<tên bài>,...] : chạy hết các bài thử, mỗi bài một dòng, chi tiết ghi vào thu/kq/. Trả
// về mã lỗi khi có bài hỏng.
// luat: luật thuần, không cần trình duyệt (chạy được trong cổng kiểm của dự án). trang: chơi thật trong Chrome, cần
// `npm run dev` ở cổng 5173. goi: thử bản đóng gói.
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { cpus } from 'node:os';
const THU = new URL('./', import.meta.url).pathname,
  KQ = `${THU}kq/`;
mkdirSync(KQ, { recursive: true });
/* [tên, tham số, giây tối đa]. Bài đo tốc độ khung hình chạy một mình ở đầu, không thì máy bận làm sai số đo. */
const LUAT = [
  ['soatma', '', 60],
  ['thutunap', '', 60],
  ['cantuan', 'luat', 40],
  ['quaba', 'luat', 40],
  ['thanhtuu', 'luat', 40],
  ['dangky', 'luat', 40],
  ['bangnay', 'luat', 40],
  ['haicach', 'luat', 40],
  ['chonqua', 'luat', 40],
  ['namluat', '', 60],
  ['phothan', 'luat', 20],
  ['loivan', '', 20],
  ['luat', '', 60],
  ['viecmoi', '', 60],
  ['sauviec', 'luat', 60],
  ['suanot', 'luat', 40],
  ['giocho', 'luat', 40],
  ['bonnho', 'luat', 40],
  ['noichuyen', 'luat', 40],
  ['thula', 'luat', 40],
  ['demgio', 'luat', 40],
  ['dethi', 'luat', 40],
  ['bua', 'luat', 40],
  ['vuonlai', 'luat', 40],
  ['doinha', 'luat', 40],
  ['aonha', 'luat', 40],
  ['cuahang', 'luat', 40],
  ['hetdat', 'luat', 40],
  ['khayxay', 'luat', 40],
  ['tet', 'luat', 40],
  ['hoi', 'luat', 40],
  ['le', 'luat', 40],
  ['gio', '', 60],
  ['net', '', 60],
  ['nhip', '', 60],
  ['bo', '', 60],
  ['sao', '', 60],
  ['kiem', '', 240],
  ['maychu', '', 60],
  ['anninh', '', 120],
  ['nhom', '', 40],
  ['viectay', 'luat', 40],
  ['donlang', '', 40],
  ['than', '', 40],
  ['loidon', '', 60],
  ['daihan', '40', 240],
  ['thunhap', '6', 200],
  ['dokho', '20 chiem-thanh,vuon-thu 40,90,150', 200],
  ['caothu', 'luat', 90],
  ['hogluat', '', 60],
  ['gatnhanh', 'luat', 20],
  ['sualat4', 'luat', 40],
];
const MOT = [['do', '', 90]],
  GOI = [['goi', '', 260]];
/* các bài của lượt sửa 2027-01-01: lưu trại an toàn, bớt việc mỗi khung hình, món vào khay khi sân kín, bảng lò đếm
   giờ, máy quay, chữ nổi, chuyện nhỏ, ba trò ở màn ngang, bàn Số Học đứng yên */
const SUA = [
  ['suau-luu', '', 240],
  ['suau-khung', '', 240],
  ['suau-khay', '', 240],
  ['suau-lo', '', 240],
  ['suau-may', '', 240],
  ['suau-chu', '', 300],
  ['suau-nho', '', 240],
  ['suav-ngang', '', 400],
  ['suav-yen', '', 240],
];
const TRANG = [
  ...['dt', 'pc', 'ngang', 'nho'].flatMap((c) => [
    ['cantuan', c, 200],
    ['quaba', c, 200],
    ['thanhtuu', c, 150],
    ['dangky', c, 150],
  ]),
  ['phothan', 'dt', 200],
  ['phothan', 'pc', 200],
  ['phothan', 'ngang', 200],
  ['phothan', 'hep', 200],
  ['phothan', 'san', 240],
  ...['dt', 'ngang', 'nho', 'pc'].map((m) => ['bangnay', m, 150]),
  ['bangnay', 'moi', 420],
  ['bangnay', 'xemlai', 300],
  ...['dt', 'ngang', 'nho', 'pc'].map((m) => ['chonqua', m, 150]),
  ['haicach', 'dt', 150],
  ['haicach', 'ngang', 150],
  ['haicach', 'nho', 150],
  ['haicach', 'pc', 150],
  ['bep', 'choi', 240],
  ['bep', 'xuong', 150],
  ['bep', 'tau', 150],
  ['bep', 'khung', 260],
  ['bep', 'cham', 150],
  ['dogion', 'dt', 150],
  ['dogion', 'pc', 150],
  ...[5, 6, 7, 8, 9, 10].map((c) => ['hogcanh2', `canh ${c} dt`, 240]),
  ['hogcanh2', 'canh 5 ngang', 240],
  ['hogcanh2', 'canh 8 ngang', 240],
  ['hogcanh2', 'canh 9 ngang', 240],
  ['hogcanh2', 'canh 8 hep', 240],
  ['hogcanh2', 'canh 10 pc', 240],
  ['hogcanh2', 'boqua', 240],
  ['hogcanh2', 'sosanh', 150],
  ['hogcanh2', 'pho', 150],
  ['hogcanh2', 'it', 150],
  ['thula', 'dt', 240],
  ['khayxay', 'dt', 240],
  ['khayxay', 'ngang', 240],
  ['khayxay', 'hep', 240],
  ['khayxay', 'pc', 240],
  ['khayxay', 'nhanh', 180],
  ['thula', 'pc', 240],
  ['thula', 'nho', 150],
  ['hog', 'nen', 150],
  ['hog', 'truyen dt', 260],
  ['hog', 'truyen ngang', 220],
  ['hog', 'truyen pc', 220],
  ['hog', 'lang dt', 420],
  ['hog', 'lang ngang', 420],
  ['hog', 'lang pc', 420],
  ['hog', 'thu dt', 110],
  ['hog', 'thu ngang', 110],
  ['hog', 'thu pc', 110],
  ['hog', 'boqua', 220],
  ['hog', 'mang', 170],
  ['sauviec', '', 100],
  ['suanot', '', 100],
  ['chamruong', 'nhanh', 200],
  ['chamruong', 'that', 200],
  ['giocho', 'dt', 150],
  ['giocho', 'pc', 150],
  ['muaxay', 'dt', 150],
  ['muaxay', 'pc', 150],
  ['bonnho', '', 150],
  ['noichuyen', '', 110],
  ['bangthang', '', 100],
  ['nhipmoi', '', 110],
  ['homnay', '', 110],
  ['duongdi', '', 60],
  ['bongbong', '', 90],
  ['ocroi', '', 20],
  ['chamnhanh', '', 40],
  ['chamnguoi', '', 60],
  ['loichoi', '', 60],
  ['gopy', '', 110],
  ['vong3', 'dt', 100],
  ['vong3', 'pc', 100],
  ['vong4', 'dt', 110],
  ['vong4', 'pc', 110],
  ['vong5', 'dt', 80],
  ['vong5', 'pc', 80],
  ['viectay', 'dt', 80],
  ['viectay', 'pc', 80],
  ['viecdat', '', 60],
  ['doinha', 'tay', 110],
  ['doinha', 'canh', 110],
  ['aonha', 'dt,pc', 110],
  ['aonha', 'nho,ngang', 110],
  ...['dt', 'pc', 'nho', 'ngang'].map((m) => ['cuahang', m, 100]),
  ['hetdat', 'dt', 80],
  ['hetdat', 'pc', 80],
  ...['dt', 'pc', 'ngang'].flatMap((m) =>
    ['0,1,2,3,4', '5,6,7,8', '9,10,11,12,13'].map((n) => ['tet', `${m} ${n}`, 160]),
  ),
  ['tetthat', '', 110],
  ...['dt', 'ngang', 'hep', 'pc'].flatMap((m) =>
    ['tutruong', 'halloween', 'giangsinh'].map((l) => ['le', `${m} ${l}`, 200]),
  ),
  ['lethat', '', 150],
  ['tetthay', '', 80],
  ['lon', 'dt', 180],
  ['lon', 'pc', 180],
  ['mang', 'moi,vang,may,cup,mat', 200],
  ['mang', 'hai,cu,don,vi', 200],
  ['mang', 'nhap,ban,loi,dem', 150],
  ['mang', 'hainguoi', 90],
  ['dangky', 'mang', 90],
  ['dangky', 'toi', 150],
  ...['dt', 'pc'].flatMap((m) => [
    ['choi', `${m} 1`, 200],
    ['choi', `${m} 2 6`, 200],
    ['choi', `${m} 3 13 16`, 200],
    ['choi', `${m} 3 16 18`, 200],
    ['choi', `${m} 3 18`, 200],
  ]),
  ['giaodien', '', 200],
  ['modau', '', 90],
  ['banbe', '', 120],
  ['lofloo', '', 100],
  ['caidat', '', 120],
  ['luoitai', '', 60],
  ['hinhlat', '', 60],
  ['cuoi', '', 160],
  ['album', '', 120],
  ['sinhhoat', '', 160],
  ['songdong', 'dt', 90],
  ['songdong', 'pc', 90],
  ['ducthung', '', 60],
  ['aodong', '', 90],
  ['vatnho', '', 120],
  ['hoi', '', 160],
  ['hoican', '', 120],
  ['kyniem', '', 120],
  ['ngay', '', 160],
  ...['dt', 'pc', 'nho', 'ngang'].map((m) => ['phepcay', m, 120]),
  ...['dt', 'pc', 'ngang'].map((m) => ['lai', m, 90]),
  ...['dt', 'pc', 'nho', 'ngang'].map((m) => ['xoay', m, 80]),
  ...['dt', 'pc'].map((m) => ['moccap', m, 80]),
  ...['dt', 'pc'].map((m) => ['luatrai', m, 100]),
  ['phao', '', 120],
  ['xay', '', 160],
  ['tro', '', 160],
  ['vando', '', 160],
  ['xepke', '', 100],
  ['domin', '', 90],
  ['banca', '', 110],
  ['sinhvat', '', 30],
  ['dethi', 'trang', 70],
  ['bua', 'trang', 70],
  ...['320x568,390x844', '844x390,1366x768'].map((m) => ['vuonlai', `trang ${m}`, 90]),
  ['matdiu', '', 90],
  ['chamtranh', '', 90],
  ['matchuot', 'do-min,ban-ca', 90],
  ['demgio', 'trang', 90],
  ['matchuot', 'chiem-thanh,go-an,kham-ngoc,kinh-mau', 100],
  ['matchuot', 'sinh-vat,so-hoc,soi-tranh,vuon-thu,xep-ke', 100],
  ['thang', '', 120],
  ['thethua', '', 120],
  ['giaisohoc', '', 120],
  ['am', '', 120],
  ['co', '', 160],
  ['chungay', '', 60],
  ['don', '', 60],
  ['dungcho', '', 90],
  ['lanchoi', '', 90],
  ['tran', 'dt', 90],
  ['caothu', 'trang', 100],
  ...['dt', 'pc', 'hep', 'ngang'].flatMap((m) => [
    ['gatnhanh', m, 60],
    ['sualat4', m, 80],
  ]),
];
/* t8: việc lúc đi thăm, nhắc khi có việc, đo máy, bài soát cho HPVN */
LUAT.push(['thamviec', 'luat', 20], ['nhacviec', 'luat', 20], ['soatnoi', '', 20], ['soatthu', '', 60]);
TRANG.push(
  ...['dt', 'ngang', 'hep', 'pc'].map((c) => ['thamviec', c, 200]),
  ['thamviec', 'mang', 120],
  ['nhacviec', 'dt', 200],
  ['nhacviec', 'do', 120],
);
const chon = (process.argv[2] ?? 'luat,trang,goi').split(','),
  co = (n, L) => (chon.includes(n) ? L : L.filter(([t]) => chon.includes(t))),
  kq = [],
  t0 = Date.now(),
  XAU = /(^|\s)(SAI|HỎNG|KHÔNG ĐẠT)\b|(^|\n)\s*(\w*Error|Uncaught)\b|\d+ (chỗ sai|lỗi mới)/;
const chay1 = ([ten, q, sec]) =>
  new Promise((ok) => {
    const t = Date.now(),
      p = spawn('node', [`${THU}${ten}.mjs`, ...q.split(' ').filter(Boolean)], {
        env: { ...process.env, HAN: String(sec * 1000 - 9000) },
      });
    let ra = '',
      qua = false;
    const hen = setTimeout(() => {
      qua = true;
      p.kill('SIGKILL');
    }, sec * 1000);
    for (const s of [p.stdout, p.stderr])
      s.on('data', (d) => {
        ra += d;
      });
    p.on('close', (ma) => {
      clearTimeout(hen);
      const cuoi = ra.trim().split('\n').filter(Boolean).at(-1) ?? '(không in gì)',
        dat = !qua && ma === 0 && !XAU.test(ra),
        nhan = `${ten}${q ? ` ${q}` : ''}`;
      writeFileSync(`${KQ}${nhan.replace(/[^\w]+/g, '-')}.log`, ra);
      kq.push([nhan, dat]);
      console.log(
        `${dat ? 'đạt ' : 'HỎNG'} ${nhan.padEnd(28)} ${String(Math.round((Date.now() - t) / 1000)).padStart(3)} giây  ${qua ? 'quá giờ' : cuoi.slice(0, 110)}`,
      );
      ok();
    });
  });
const loat = async (L, n) => {
  const q = [...L].sort((a, b) => b[2] - a[2]);
  await Promise.all(
    Array.from({ length: n }, async () => {
      while (q.length) await chay1(q.shift());
    }),
  );
};
await loat(co('trang', MOT), 1);
await loat(co('luat', LUAT), Math.min(5, Math.max(1, cpus().length >> 1)));
await loat(co('trang', [...TRANG, ...SUA]), +(process.env.LUONG ?? 3));
await loat(co('goi', GOI), 1);
const hong = kq.filter(([, d]) => !d);
console.log(
  hong.length
    ? `HỎNG ${hong.length} trên ${kq.length} bài: ${hong.map(([n]) => n).join('; ')}`
    : `đạt cả ${kq.length} bài, ${Math.round((Date.now() - t0) / 1000)} giây`,
);
process.exit(hong.length ? 1 : 0);
