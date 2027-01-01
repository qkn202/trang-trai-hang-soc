// node viectay.mjs [luat|dt|pc] : việc tay thay cho góp hàng (giỏ hội, chặng cưới) và khuấy vạc. luat: luật thuần và
// luật máy chủ. dt, pc: làm bằng tay thật trên màn hình.
import * as R from '../src/rules.js';
import * as K from '../src/cap.js';
import * as B from '../src/chuongbon.js';
import * as V from '../src/viecdat.js';
import { kiem } from '../src/kiem.js';
import { lamTay } from './may.mjs';
import { GIO_MOI } from '../src/giohoi.js';
const che = process.argv[2] ?? 'luat';
let sai = 0;
const dung = (dk, ten) => {
  console.log(dk ? 'đạt ' : 'SAI ', ten);
  if (!dk) sai++;
};
if (che === 'luat') {
  const T0 = Date.UTC(2026, 11, 25, 18),
    D = 864e5,
    moi = (tuan = 0) => {
      const s = R.newGame(3);
      s.story = R.STORY.length;
      s.mo = true;
      s.phep.hoc = true;
      R.dungVac(s);
      for (const k in s.kim) s.kim[k] = 0;
      s.order = { ...R.EXTRA[0] };
      R.vaoNhipThat(s, T0 + tuan * 7 * D);
      s.cu = { cap: 50 };
      s.co.hoa = 3;
      return s;
    },
    sao = (s) => structuredClone(s);
  for (const h of [...R.HOI, ...GIO_MOI.flat()]) {
    const n = h.gio.filter((g) => g[2]).length;
    dung(
      n === 1 &&
        h.gio.every(
          ([need, say, v]) => say && (Object.keys(need).length || (v && R.VIEC_TAY.includes(v[0]) && v[1] > 0)),
        ),
      `${h.ten ?? h.vi}: một giỏ là việc tay`,
    );
  }
  for (let m = 0; m < 4; m++) {
    const L = [R.HOI[m], ...GIO_MOI[m]].map((h) => h.gio.find((g) => g[2])[2][0]);
    dung(new Set(L).size === 3, `${R.HOI[m].vi}: ba bộ ba việc tay khác nhau (${L.join(', ')})`);
  }
  {
    const L = B.CUOI.filter((c) => c.viec);
    dung(
      L.length >= 4 && new Set(L.map((c) => c.viec[0])).size === L.length,
      `đám cưới có ${L.length} việc tay khác nhau: ${L.map((c) => c.viec.join(' ')).join(', ')}`,
    );
  }
  for (let t = 0; t < 12; t++) {
    /* mười hai tuần là đủ ba bộ của bốn mùa. Làm trước khi tới lượt thì không tính, làm đủ mới giao được, máy chủ
       cho qua; ghi khống thì bị giữ */
    const s = moi(t),
      G = (R.hoiNay(s), R.gioNay(s)),
      i = G.gio.findIndex((g) => g[2]),
      [, , v] = G.gio[i],
      t0 = T0 + t * 7 * D;
    R.dem(s, v[0] === 'gat' ? 'lua' : v[0], 20);
    R.hoiNay(s);
    s.hoi.buoc = i;
    const h = R.hoiNay(s);
    dung(h.viec === v && h.lam === 0 && !R.duGio(s), `${h.ten ?? h.vi}: việc làm từ trước không tính`);
    const a = sao(s),
      khong = sao(s);
    khong.hoi.buoc = i + 1;
    khong.luc = t0 + D;
    R.denGio(khong, t0 + D);
    dung(kiem(a, khong, t0, t0 + D).loi.includes('hoi'), `${h.ten ?? h.vi}: chưa làm mà ghi đã giao thì máy chủ giữ`);
    if (v[0] === 'gat')
      for (let q = 0; q < v[1]; q++) {
        Object.assign(s.plots[q % s.plots.length], { crop: 'lua', g: 1, wet: 1 });
        R.harvest(s, q % s.plots.length);
      }
    else for (let q = 0; q < 6 && !R.duGio(s); q++) lamTay(s);
    dung(R.duGio(s), `${h.ten ?? h.vi}: làm đủ ${v} thì giao được`);
    const xu = s.xu;
    dung(!!R.giaoGio(s) && s.xu === xu, `${h.ten ?? h.vi}: quà không có Sickle`);
    const k = kiem(a, s, t0, t0 + 36e5);
    dung(!k.loi.includes('hoi') && !k.loi.includes('viec-tay'), `${h.ten ?? h.vi}: máy chủ cho qua (${k.loi})`);
  }
  {
    /* chặng cưới có việc tay, và bản lưu cũ */
    const s = moi();
    B.moCuoi(s);
    s.cuoi = { b: 1, tu: K.ngayTrai(s) - 9, gop: { ken: 30, sua: 4 } };
    const k0 = s.bag.ken;
    B.donCuoi(s);
    dung(
      s.bag.ken === k0 + 30 && !('ken' in s.cuoi.gop) && s.cuoi.gop.sua === 4 && Number.isInteger(s.cuoi.dau),
      'bản lưu cũ: món không cần nữa được trả về kho',
    );
    s.bag.sua = 40;
    B.gopCuoi(s, 'sua');
    dung(!B.xongDuoc(s) && !B.duCuoi(s), 'đủ hàng mà chưa gọi mưa thì chưa xong');
    const a = sao(s),
      g = sao(s);
    g.cuoi = { b: 2, tu: K.ngayTrai(g), gop: {} };
    dung(kiem(a, g, T0, T0 + 36e5).loi.includes('cuoi'), 'bỏ qua việc tay thì máy chủ giữ');
    const l = sao(a);
    l.cuoi.dau -= 5;
    dung(kiem(a, l, T0, T0 + 36e5).loi.includes('cuoi'), 'sửa mốc đếm thì máy chủ giữ');
    R.castRain(s, 0.8);
    R.denGio(s, T0 + D);
    R.castRain(s, 0.8);
    dung(B.viecCuoi(s).du && B.xongDuoc(s), 'gọi đủ hai trận mưa thì xong');
    s.co = {};
    dung(B.xongChang(s)?.id === 'phong' && B.donCuoi(sao(s)).cuoi.b === 2, 'sang chặng sau');
    s.luc = T0 + D;
    const k = kiem(a, s, T0, T0 + D);
    dung(!k.loi.includes('cuoi') && !k.loi.includes('viec-tay'), `làm thật thì máy chủ cho qua (${k.loi})`);
  }
  {
    /* khuấy vạc: có mẻ mới khuấy được, mỗi ngày một lượt, không cho Sickle */
    const s = moi();
    dung(!V.conKhuay(s) && !V.khuayVac(s), 'vạc trống thì không khuấy');
    s.bag.ken = 9;
    s.bag.sua = 9;
    R.bake(s, 'keo');
    const a = sao(s),
      xu = s.xu,
      r = V.khuayVac(s);
    dung(r && s.xu === xu && !V.khuayVac(s), `khuấy một lượt, hôm nay hết ${JSON.stringify(r)}`);
    const k = kiem(a, s, T0, T0 + 6e4);
    dung(k.ok, `máy chủ cho qua (${k.loi})`);
    const g = sao(s);
    g.dem.khuay += 5;
    dung(kiem(a, g, T0, T0 + 6e4).loi.includes('khuay'), 'khuấy khống thì máy chủ giữ');
    R.denGio(s, T0 + D);
    if (!s.vac.kind) {
      s.vac.ready = null;
      R.takeBread(s, 'vac');
      R.bake(s, 'keo');
    }
    dung(V.conKhuay(s), 'hôm sau khuấy tiếp được');
  }
  console.log(sai ? `HỎNG ${sai}` : 'sạch');
  process.exit(sai ? 1 : 0);
}
const { moTrinhDuyet, moGame, RA } = await import('./trinhduyet.mjs'),
  [w, h] = che === 'pc' ? [1280, 800] : [390, 844];
const br = await moTrinhDuyet(),
  { page: p, loi, dong } = await moGame(br, { q: '?dung=1&canh=0', w, h, cham: false }),
  E = (f, a) => p.evaluate(f, a),
  cho = (ms) => p.waitForTimeout(ms),
  buoc = (n) => E((q) => window.trai.step(q), n),
  anh = (t) => p.screenshot({ path: `${RA}/viectay-${che}-${t}.jpg`, quality: 80, type: 'jpeg' });
await E(() => {
  const T = window.trai,
    S = T.S,
    R = T.R;
  S.t = 0.4;
  S.gap = true;
  for (let i = 0; i < R.STORY.length; i++) {
    S.story = i;
    S.order = R.STORY[i];
    for (const [g, m] of Object.entries(S.order.need ?? {})) S.bag[g] = m;
    if (S.order.viec) S.viec = S.order.viec[1];
    R.deliver(S);
  }
  S.story = R.STORY.length;
  for (const k in S.kim) S.kim[k] = 0;
  S.cu = { cap: 50 };
  S.capNhan = 50;
  S.day = 1;
  for (const k in S.bag) S.bag[k] = 40;
  T.applyStage(false);
  T.step(30);
});
await E(() => window.trai.taiHet());
await buoc(20);
/* khuấy vạc bằng ngón tay */
{
  await E(() => {
    const { S, R } = window.trai;
    R.takeBread(S, 'vac');
    S.vac.kind = null;
    S.vac.cho = [];
    S.vac.ready = null;
  });
  await E(() => window.trai.moLo('vac'));
  await cho(300);
  await p.locator('#sheet [data-k="keo"]').click();
  await cho(300);
  const e = p.locator('#sheet [data-khuay] svg');
  dung((await e.count()) === 1, 'vừa cho mẻ vào thì mặt vạc hiện ra');
  await e.scrollIntoViewIfNeeded();
  await anh('vac');
  const b = await e.boundingBox(),
    x = b.x + b.width / 2,
    y = b.y + b.height / 2,
    r = b.width * 0.28,
    di = async (vong, chieu) => {
      for (let q = 0; q <= vong * 24; q++)
        await p.mouse.move(x + Math.cos(chieu * (q / 24) * 6.2832) * r, y + Math.sin(chieu * (q / 24) * 6.2832) * r);
    };
  await p.mouse.move(x + r, y);
  await p.mouse.down();
  await di(0.6, 1);
  dung(/Ngược chiều/.test(await p.locator('#sheet .khuay p').innerText()), 'khuấy xuôi chiều thì bị nhắc');
  await di(1.2, -1);
  await anh('vac-giua');
  await di(2.6, -1);
  await p.mouse.up();
  await cho(700);
  const t = await p.locator('#sheet .khuay p').innerText();
  dung((await E(() => window.trai.S.dem.khuay === 1)) && t.length > 12, `đủ ba vòng: ${t}`);
  await anh('vac-xong');
  await E(() => window.trai.moLo('vac'));
  await cho(200);
  dung((await p.locator('#sheet [data-khuay]').count()) === 0, 'mỗi ngày một lượt');
  await E(() => document.querySelector('#sheet').close());
}
/* giỏ hội nhờ việc tay: bốn mùa, mỗi mùa bấm Làm luôn phải tới đúng chỗ */
for (const [m, k] of [
  [0, 'lun'],
  [1, 'mua'],
  [2, 'gat'],
  [3, 'tuyet'],
]) {
  await E((q) => {
    const { S, R } = window.trai;
    document.querySelector('#sheet').close();
    document.body.classList.remove('phep');
    window.trai.dua.close();
    R.jumpToSeason(S, q);
    S.order = { who: 'molly', need: { banh: 99 }, say: 'x', xu: 9 };
    R.hoiNay(S);
    S.hoi.bo = 0;
    S.hoi.buoc = R.HOI[q].gio.findIndex((g) => g[2]);
    S.hoi.hom = 0;
    R.hoiNay(S);
  }, m);
  await buoc(20);
  await p.click('#date');
  await cho(350);
  const n = p.locator(`#sheet [data-tay="${k}"]`);
  if (!(await n.count())) {
    dung(false, `mùa ${m} không có nút Làm luôn cho ${k}`);
    continue;
  }
  await n.scrollIntoViewIfNeeded();
  await anh(`hoi-${k}`);
  await n.click();
  await cho(250);
  dung(
    await E(
      (q) =>
        !document.querySelector('#sheet').open &&
        (q === 'mua' ? window.trai.dua.on : document.querySelector('#hint').classList.contains('on')),
      k,
    ),
    `giỏ ${k}: bấm Làm luôn thì được dẫn tới việc`,
  );
  if (k === 'lun') {
    await E(() => {
      const { S, R } = window.trai;
      window.trai.step(20);
      R.tossGnome(S);
      window.trai.step(20);
      R.tossGnome(S);
      window.trai.step(20);
      R.tossGnome(S);
      window.trai.step(20);
    });
    await cho(1500);
    dung(
      /Luna/.test(await p.locator('#hint').innerText()),
      `ném đủ thì có lời báo: ${await p.locator('#hint').innerText()}`,
    );
    await p.click('#date');
    await cho(300);
    dung(await p.locator('#sheet [data-hoi]').isEnabled(), 'xong việc thì nhận được quà');
    await p.locator('#sheet [data-hoi]').scrollIntoViewIfNeeded();
    await anh('hoi-xong');
  }
}
/* đám cưới: chặng có việc tay */
{
  await E(() => {
    const T = window.trai,
      S = T.S;
    document.querySelector('#sheet').close();
    T.dua.close();
    document.body.classList.remove('phep');
    S.cuoi = { b: 1, tu: S.day - 20, gop: {}, dau: T.R.soTay(S, 'mua') };
    T.step(4);
    T.soTrai.cuoi();
  });
  await cho(300);
  await anh('cuoi-mua');
}
{
  await E(() => {
    const T = window.trai,
      S = T.S;
    document.querySelector('#sheet').close();
    T.dua.close();
    document.body.classList.remove('phep');
    S.cuoi = { b: 4, tu: S.day - 20, gop: {}, dau: T.R.soTay(S, 'lun') };
    T.step(4);
    T.soTrai.cuoi();
  });
  await cho(350);
  dung(
    (await p.locator('#sheet [data-tay="lun"]').count()) === 1 && (await p.locator('#sheet [data-xem]').isDisabled()),
    'chặng gấu váy nhờ ném thần lùn',
  );
  await anh('cuoi');
  await E(() => {
    const { S, R } = window.trai;
    for (let i = 0; i < 6; i++) R.tossGnome(S);
    S.bag.ken = 60;
    window.trai.soTrai.cuoi();
  });
  await p.locator('#sheet [data-gop="ken"]').click();
  await cho(200);
  dung(await p.locator('#sheet [data-xem]').isEnabled(), 'ném đủ và góp đủ thì xem được');
  await anh('cuoi-du');
}
dung(!loi.length, `không lỗi trang ${loi[0] ?? ''}`);
await dong?.();
await br.close();
console.log(sai ? `HỎNG ${sai}` : 'sạch');
process.exit(sai ? 1 : 0);
