// DIA=<địa chỉ index.html của bản đóng gói> node goi404.mjs : bản gói không được thiếu tệp nào. Không tự đóng gói,
// không mặc định cổng nào.
// Phần 1 (không cần trình duyệt): mọi đường dẫn tệp viết cứng trong mã nguồn, mọi tệp hình tiếng phông và mọi mảnh mã
// tải muộn đều phải tải được từ bản gói.
// Phần 2: chơi trên bản gói, đi qua mọi chỗ nạp tệp muộn (làng Hogsmeade, mười một trò, cửa hàng, sổ trại, bảng Cúp,
// mùa đông, Hội Tết). Ghi mọi trả lời 4xx, 5xx và lỗi console.
import { readFile, readdir } from 'node:fs/promises';
import * as R from '../src/rules.js';
import * as K from '../src/cap.js';
import * as H from '../src/hogluat.js';
import { CUOI } from '../src/chuongbon.js';

if (!process.env.DIA) {
  console.log('Cần địa chỉ bản đóng gói: DIA=http://127.0.0.1:<cổng>/index.html node thu/goi404.mjs');
  process.exit(2);
}
const GOC = new URL('.', process.env.DIA).href,
  G = new URL('..', import.meta.url).pathname,
  loi = new Set();
/** Ngoại lệ đã biết: game cũ dò giờ máy chủ bằng một hình không có trong gói. */
const BO_QUA = /\/game\/trang-trai-hang-soc\/sprites\/ui_icon_staff\.webp\?clock=/;

/* ---- 1. quét mã ---- */
const liet = async (d) =>
  (
    await Promise.all(
      (await readdir(G + d, { withFileTypes: true }))
        .filter((e) => !e.name.startsWith('.'))
        .map((e) => (e.isDirectory() ? liet(`${d}${e.name}/`) : [d + e.name])),
    )
  ).flat();
const KHO = (await Promise.all(['assets/', 'tro/', 'fonts/'].map(liet))).flat(),
  MA = [
    ...(await liet('src/')).filter((f) => f.endsWith('.js')),
    ...KHO.filter((f) => /^tro\/.*\.(js|html|css)$/.test(f)),
    'index.html',
    ...(await liet('css/')),
    'hog.css',
  ];
const DUONG =
    /(?<=['"`]|url\()(?:[\w./-]|\$\{(?:[^{}]|\{[^{}]*\})*\})+\.(?:css|webp|png|mp3|ogg|json|woff2|html|glb)(?=['"`)?#])/g,
  can = new Map(); // can: tệp cần có -> nơi nhắc tới
for (const f of MA) {
  for (const [t] of (await readFile(G + f, 'utf8')).matchAll(DUONG)) {
    const cho = [],
      u = new URL(
        t.replace(/\$\{(?:[^{}]|\{[^{}]*\})*\}/g, () => `__${cho.push(1)}__`),
        `http://x/${f.startsWith('tro/') ? 'tro/' : f.startsWith('css/') ? 'css/' : ''}`,
      ).pathname.slice(1);
    if (!cho.length) {
      can.set(u, f);
      continue;
    }
    /* đường dẫn ghép: khớp với mọi tệp nguồn cùng dạng; chỗ ghép đứng đầu thì được gồm cả thư mục */
    const mau = new RegExp(
        `^${u
          .replace(/[.]/g, '\\.')
          .replace(t.startsWith('${') ? /__1__/ : /^$/, '.*')
          .replace(/__\d+__/g, '[^/]*')}$`,
      ),
      khop = KHO.filter((k) => mau.test(k));
    if (!khop.length) loi.add(`mã nhắc ${t} (${f}) mà không tệp nào khớp`);
    for (const k of khop) can.set(k, f);
  }
}
for (const f of KHO) if (!f.endsWith('.js') && !can.has(f)) can.set(f, 'thư mục nguồn');
/* mã của bản gói: đi từ index.html qua mọi mảnh, kể cả mảnh chỉ tải muộn */
const goi = new Map(),
  lay = async (u) => {
    if (goi.has(u)) return;
    goi.set(u, '');
    const r = await fetch(GOC + u);
    if (!r.ok) {
      loi.add(`${r.status} ${u} (mảnh mã của bản gói)`);
      return;
    }
    const t = await r.text();
    goi.set(u, t);
    const ds = u.endsWith('.html')
      ? [...t.matchAll(/(?:src|href)="(src\/[^"]+\.js|[^"/]+\.css)"/g)].map((m) => m[1])
      : u.endsWith('.js')
        ? [...t.matchAll(/["'`]\.\/([\w.-]+\.js)["'`]/g)].map((m) => `src/${m[1]}`)
        : [];
    await Promise.all(ds.map(lay));
  };
await lay('index.html');
const chu = [...goi.values()].join('\n');
const thieu = [];
const hang = [...can];
await Promise.all(
  Array.from({ length: 16 }, async () => {
    while (hang.length) {
      const [u, f] = hang.pop(),
        r = await fetch(GOC + u, { method: 'HEAD' });
      if (!r.ok) thieu.push([u, f, r.status]);
    }
  }),
);
for (const [u, f, ma] of thieu) {
  /* css/*.css gộp thành một tệp style-<dấu băm>.css: gói không còn nhắc tên cũ và tệp gộp có đủ mọi lớp của tệp này */
  if (/^css\/[\w-]+\.css$/.test(u) && !chu.includes(u)) {
    const ten = [...goi.keys()].find((k) => /^style-[0-9a-f]{8}\.css$/.test(k)),
      nguon = (await readFile(G + u, 'utf8')).replace(/\/\*[\s\S]*?\*\//g, '').replace(/url\([^)]*\)/g, ''),
      co = new Set((goi.get(ten) ?? '').match(/[.#][a-zA-Z][\w-]*/g)),
      hut = [...new Set(nguon.match(/[.#][a-zA-Z][\w-]*(?=[^;{}]*\{)/g))].filter((k) => !co.has(k));
    if (ten && !hut.length) continue;
    loi.add(`${u}: ${ten ? `tệp CSS gộp thiếu ${hut.slice(0, 4).join(' ')}` : 'không thấy tệp CSS gộp'}`);
    continue;
  }
  /* tệp CSS ở gốc được đổi tên kèm dấu băm: mã trong gói phải trỏ tên mới và không còn nhắc tên cũ */
  const goc = /^([\w-]+)\.css$/.exec(u)?.[1],
    moi = goc && new RegExp(`${goc}-[0-9a-f]{8}\\.css`).exec(chu)?.[0];
  if (moi && !new RegExp(`["'\`]${goc}\\.css["'\`]`).test(chu) && (await fetch(GOC + moi, { method: 'HEAD' })).ok)
    continue;
  loi.add(`${ma} ${u} (nhắc ở ${f})`);
}
console.log(
  `quét mã: ${can.size} tệp, ${[...goi.keys()].filter((u) => u.endsWith('.js')).length} mảnh mã, ${loi.size} chỗ thiếu`,
);

/* ---- 2. chơi trên bản gói ---- */
const { moTrinhDuyet, moGame } = await import('./trinhduyet.mjs');
/** Trại đã xong ba chương đầu và đám cưới, kho đầy, làng Hogsmeade đã mở. Cùng cách dựng với hog.mjs. */
function mau() {
  const s = R.newGame(9);
  s.gap = true;
  s.kim.molly = 0;
  while (s.story < R.STORY.length) {
    const o = s.order;
    for (const [k, n] of Object.entries(o.need ?? {})) s.bag[k] += n;
    if (o.viec) s.viec = o.viec[1];
    R.deliver(s);
  }
  for (const k in s.kim) s.kim[k] = 0;
  Object.assign(s, { stage: 5, day: 40, t: 0.3, weather: 'nang', next: 'nang', mo: true, cu: { cap: 40 } });
  s.cuoi = { b: 5, tu: 40, gop: {}, ...(CUOI[5]?.viec ? { dau: R.soTay(s, CUOI[5].viec[0]) } : {}) };
  for (const k in s.bag) if (R.coMon(s, k)) s.bag[k] = 200;
  for (let q = 0; q < 200 && K.nhanCap(s); q++);
  H.moHog(s);
  return s;
}
const br = await moTrinhDuyet();
/** Mở một trang, nghe mọi phản hồi từ đầu. yen: chờ tới khi không còn tệp nào đang tải. */
async function mo(q) {
  let dang = 0,
    luc = Date.now();
  const nghe = (p) => {
    p.on('request', () => {
      dang++;
      luc = Date.now();
    });
    p.on('requestfinished', () => {
      dang--;
      luc = Date.now();
    });
    p.on('requestfailed', (r) => {
      dang--;
      const e = r.failure()?.errorText ?? '';
      if (!/ERR_ABORTED/.test(e) && !BO_QUA.test(r.url())) loi.add(`hỏng tải ${r.url().replace(GOC, '')} ${e}`);
    });
    p.on('response', (r) => {
      if (r.status() >= 400 && !BO_QUA.test(r.url())) loi.add(`${r.status()} ${r.url().replace(GOC, '')}`);
    });
    p.on('pageerror', (e) => loi.add(String(e.stack).slice(0, 260)));
    p.on('console', (m) => {
      if (m.type() === 'error' && !BO_QUA.test(m.location().url))
        loi.add(`console: ${m.text().slice(0, 200)} ${m.location().url.replace(GOC, '')}`);
    });
  };
  const moi = br.newContext.bind(br),
    b = {
      newContext: async (o) => {
        const c = await moi(o);
        c.on('page', nghe);
        return c;
      },
    };
  const g = await moGame(b, { q, nap: JSON.stringify(mau()) });
  g.yen = async () => {
    const het = Date.now() + 15000;
    while (Date.now() < het && (dang > 0 || Date.now() - luc < 600)) await g.page.waitForTimeout(100);
  };
  return g;
}
/** Một chặng đi. Hỏng giữa chừng thì ghi lại rồi đi tiếp chặng sau. */
const chang = async (g, ten, lam) => {
  try {
    await lam();
    await g.yen();
  } catch (e) {
    loi.add(`${ten}: ${String(e.message).split('\n')[0]}`);
  }
};
const dongBang = (p) =>
  p.evaluate(() => {
    const d = document.querySelector('#sheet');
    if (d.open) d.close();
  });
const { DIA } = await import('./trinhduyet.mjs');
if (DIA !== process.env.DIA) throw new Error('sai địa chỉ');

const g = await mo('?dung=1&canh=0'),
  p = g.page,
  E = (f, a) => p.evaluate(f, a),
  buoc = (n = 4) => E((n) => window.trai.step(n), n);
await chang(g, 'mở trại', async () => {
  await E(async () => {
    await window.trai.dangDu;
    await window.trai.taiHet();
    window.trai.applyStage(false);
    window.trai.bay();
    window.trai.step(5);
  });
});
await chang(g, 'làng Hogsmeade', async () => {
  await p.waitForFunction(() => window.trai.G.pho, null, { timeout: 15000 });
  await E(() => window.trai.G.pho.vao());
  await p.waitForFunction(() => window.trai.G.pho.o && document.body.classList.contains('oLang'), null, {
    timeout: 25000,
  });
  await g.yen();
  await buoc(30);
  if (
    !(await E(() =>
      [...document.styleSheets].some((s) => /\/hog(-[0-9a-f]{8})?\.css$/.test(s.href ?? '') && s.cssRules.length > 0),
    ))
  )
    loi.add('làng Hogsmeade: kiểu dáng của làng không được nạp');
  await E(() => window.trai.hogBang.moQuan());
  await p.waitForSelector('#sheet .hogQuan');
  await g.yen();
  await dongBang(p);
  /* bấm thật: nút bị thứ khác đè thì không bấm được */
  await p.locator('#phoLang [data-ve]').click({ timeout: 6000 });
  await p.waitForFunction(() => !window.trai.G.pho.o && !document.body.classList.contains('oLang'), null, {
    timeout: 25000,
  });
});
await dongBang(p);
let soTro = 0;
for (const id of await E(() => Object.keys(window.trai.TRO))) {
  await chang(g, `trò ${id}`, async () => {
    await E((k) => window.trai.tro.vao(k, 1), id);
    const f = await (await p.waitForSelector('#tro iframe', { timeout: 9000 })).contentFrame();
    await p.waitForFunction(
      () => document.querySelector('#tro').classList.contains('xong') || document.querySelector('#tro .xong'),
      null,
      { timeout: 15000 },
    );
    await f.evaluate(() => document.fonts.ready.then(() => 0));
    await g.yen();
    soTro++;
  });
  await E(() => window.trai.tro.dong());
  await p.waitForTimeout(150);
}
if (soTro !== 11) loi.add(`mở được ${soTro} trên 11 trò`);
await chang(g, 'cửa hàng', async () => {
  await dongBang(p);
  await E(() => window.trai.cuaHang.mo());
  await p.waitForTimeout(400);
});
await chang(g, 'sổ trại', async () => {
  await dongBang(p);
  for (const t of ['nay', 'suu']) {
    await E((t) => window.trai.soTrai.mo(t), t);
    await g.yen();
  }
});
await chang(g, 'bảng Cúp', async () => {
  await dongBang(p);
  await E(() => window.trai.xemCup());
  await p.waitForTimeout(400);
});
await chang(g, 'mùa đông', async () => {
  await dongBang(p);
  await E(async () => {
    const T = window.trai,
      S = T.S;
    while (T.R.vuCua(S) !== 3) S.day++;
    S.t = 0.35;
    S.weather = 'tuyet';
    await T.taiHet();
    for (const k of ['rom', 'vay', 'co']) await T.aoNha.tai(k);
    T.applyStage(false);
    T.bay();
  });
  for (let i = 0; i < 20; i++) {
    await buoc(10);
    await p.waitForTimeout(100);
  }
});
await g.dong();
const t = await mo('?dung=1&canh=0&tet=1');
await chang(t, 'Hội Tết', async () => {
  await t.page.evaluate(async () => {
    await window.trai.dangDu;
    window.trai.step(5);
    await window.trai.moTet();
    window.trai.step(30);
  });
  await t.page.waitForFunction(() => window.trai.hoiTet?.h, null, { timeout: 20000 });
  await t.yen();
  await t.page.evaluate(() => {
    window.trai.hoiTet.mo();
    window.trai.step(10);
  });
  await t.page.waitForTimeout(500);
});
await t.dong();
await br.close();
console.log(
  loi.size
    ? `HỎNG ${loi.size} chỗ\n${[...loi].slice(0, 40).join('\n')}`
    : `sạch: đủ tệp, đi hết làng, ${soTro} trò, cửa hàng, sổ trại, bảng Cúp, mùa đông, Hội Tết`,
);
process.exit(loi.size ? 1 : 0);
