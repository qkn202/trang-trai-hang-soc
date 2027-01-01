// Chụp các cảnh dựng sẵn của Vườn Thủ để nhìn bằng mắt. node canhvuon.mjs <thư mục ra> [tên cảnh,...]
import { DIA, moTrinhDuyet } from './trinhduyet.mjs';
import '../tro/muc.js';
import '../tro/vuon-luat.js';
const RA = process.argv[2] ?? './out',
  loc = process.argv[3]?.split(','),
  { man } = globalThis.VuonLuat,
  tim = (f) => {
    for (let m = 28; m <= 150; m++) {
      const c = man(m);
      if (f(c)) return m;
    }
    return 60;
  },
  b = await moTrinhDuyet();
const DUNG = `(o) => { const { T, chay } = vuonThu, V = VuonLuat; T.nang = 640; T.roi = []; const tha = (k, c, h) => { T.hoi[k] = 0; T.trong(k, c, h); }; T.the = Object.keys(V.CAY); for (const k of T.the) T.hoi[k] = 0; const n0 = T.nang; T.nang = 1e6; for (const [c, h, ...ks] of o.cay) for (const k of ks) tha(k, c, h); T.nang = n0; for (const [k, c, y, s] of o.lun) Object.assign(T.them(k, c, y), s); for (const q of V.LAI) if (vuonThu.A[q.ma] === undefined) { const i = new Image(); i.src = 'hinh/lai/' + q.ma + '.webp'; if (q.ma !== 'baybang') { vuonThu.A[q.ma] = null; i.onload = () => { vuonThu.A[q.ma] = i; }; } } T.su.length = 0; T.dot = 1; T.cho = 99; }`;
const CANH = {
  nuoc: [
    tim((c) => c.nuoc && c.troi === 'nang'),
    {
      cay: [
        [2, 7, 'buom'],
        [2, 5, 'xuctu', 'lua'],
        [2, 3, 'bay', 'lua'],
        [2, 6, 'bi'],
        [2, 6, 'xuctu', 'soi'],
        [2, 4, 'gai'],
        [0, 7, 'buom'],
        [4, 7, 'buom'],
        [1, 6, 'xuctu', 'buom'],
        [3, 6, 'xuctu', 'vac'],
        [1, 4, 'gai', 'soi'],
        [1, 4, 'bay', 'sam'],
        [3, 4, 'bay', 'vac'],
        [0, 5, 'xuctu', 'xuctu', 'lua'],
        [4, 5, 'xuctu', 'xuctu', 'soi'],
        [0, 4, 'duoc', 'soi'],
        [4, 4, 'duoc', 'buom'],
      ],
      lun: [
        ['thuong', 2, 1.3, {}],
        ['noi', 2, 0, {}],
        ['nem', 3, 1.2, {}],
        ['noi', 0, 1.6, {}],
        ['nhanh', 4, 1.4, {}],
      ],
    },
  ],
  bang: [
    tim((c) => c.troi === 'bang' && c.vua),
    {
      cay: [
        [0, 7, 'buom'],
        [1, 7, 'buom'],
        [3, 7, 'buom'],
        [2, 6, 'xuctu', 'lua', 'buom'],
        [1, 6, 'xuctu', 'lua', 'buom', 'vac'],
        [2, 4, 'sam'],
        [2, 4, 'bi', 'lua'],
        [3, 5, 'soi'],
        [3, 5, 'bi', 'soi'],
        [0, 5, 'soi'],
        [0, 5, 'bi', 'buom'],
        [4, 5, 'soi'],
        [4, 5, 'bi', 'gai'],
        [3, 6, 'lua', 'soi'],
        [4, 6, 'xuctu', 'soi'],
        [1, 3, 'gai', 'bay'],
        [3, 3, 'gai', 'lua'],
        [0, 3, 'bay', 'soi'],
        [4, 3, 'bay', 'lua', 'sam'],
        [1, 4, 'duoc'],
      ],
      lun: [
        ['vua', 2, 1.6, { nua: true, goi: 99, nem: 0.4 }],
        ['nhanh', 1, 1, {}],
        ['noi', 3, 1, {}],
        ['noi', 0, 0.8, { trong: true }],
      ],
    },
  ],
  dem: [
    tim((c) => c.bia.length > 1),
    {
      cay: [
        [0, 7, 'buom'],
        [1, 7, 'buom'],
        [2, 7, 'buom'],
        [0, 6, 'xuctu', 'lua'],
        [2, 6, 'xuctu', 'xuctu', 'lua'],
        [4, 6, 'lua', 'soi'],
        [3, 6, 'xuctu', 'soi'],
        [1, 5, 'duoc'],
      ],
      lun: [
        ['dao', 0, 2, {}],
        ['to', 2, 1, { cau: true, mau: 300 }],
        ['noi', 4, 1.4, {}],
      ],
    },
  ],
  hoang: [
    tim((c) => c.troi === 'hoang' && !c.nuoc && !c.vua),
    {
      cay: [
        [0, 7, 'buom'],
        [1, 7, 'buom'],
        [4, 7, 'buom'],
        [0, 5, 'xuctu', 'lua'],
        [2, 6, 'xuctu', 'lua', 'buom', 'vac'],
        [3, 5, 'bay', 'buom'],
        [4, 5, 'xuctu', 'buom'],
        [1, 6, 'xuctu', 'lua', 'buom'],
      ],
      lun: [
        ['noi', 1, 1, {}],
        ['noi', 2, 1.4, {}],
        ['nhanh', 3, 1.6, {}],
        ['thuong', 4, 2, {}],
        ['nem', 0, 1.1, {}],
      ],
    },
  ],
};
const viec = [];
for (const [ten, [m, o]] of Object.entries(CANH))
  if (!loc || loc.includes(ten))
    for (const [w, h] of [
      [390, 844],
      [1280, 760],
    ])
      viec.push([ten, m, o, w, h]);
await Promise.all(
  viec.map(async ([ten, m, o, w, h]) => {
    const p = await (
      await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1.5, hasTouch: w < 500 })
    ).newPage();
    p.on('pageerror', (e) => console.log(ten, w, String(e.stack).slice(0, 300)));
    await p.goto(`${DIA.replace('index.html', '')}tro/vuon-thu.html?stage=${m}`);
    await p.waitForFunction('window.vuonThu?.T');
    await p.waitForTimeout(400);
    if (w < 500) await p.screenshot({ path: `${RA}/${ten}-chuanbi.png` });
    await p.click('#vao');
    await p.evaluate(`(${DUNG})(${JSON.stringify(o)})`);
    await p.waitForTimeout(1300);
    await p.evaluate(
      "document.querySelector('#loi').classList.add('an'); vuonThu.chon(vuonThu.T.the.includes('lua') ? 'lua' : 'soi')",
    );
    await p.waitForTimeout(500);
    await p.screenshot({ path: `${RA}/${ten}-${w}.png` });
    if (ten === 'nuoc') {
      await p.click('#moSo');
      await p.waitForTimeout(500);
      await p.screenshot({ path: `${RA}/so-${w}.png` });
    }
  }),
);
console.log('đã chụp', viec.length, 'cảnh');
await b.close();
