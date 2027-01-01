// node maychu.mjs : phần máy chủ viết sẵn (may-chu/trangtrai.js) với kho trong bộ nhớ: quyền ghi, gian lận, dọn trại
// cũ, thăm bạn, giới hạn giúp, số liệu.
import { taoTrangTrai, khoNho, locTomTat, GIOI } from '../may-chu/trangtrai.js';
import * as R from '../src/rules.js';
import * as BB from '../src/banbe.js';
import { nhanTin } from '../src/tin.js';
import * as H5 from '../src/hogluat.js';
import * as VT from '../src/thamviec.js';
import { mocKe } from '../src/nhacviec.js';
import { tuanTrai } from '../src/cap.js';
let sai = 0,
  dem = 0;
const dung = (dk, ten, them = '') => {
  dem++;
  if (!dk) {
    sai++;
    console.log('SAI', ten, typeof them === 'string' ? them : JSON.stringify(them));
  }
};
let gio = Date.UTC(2026, 11, 25, 3);
const H = 36e5,
  HO = {
    an: { ten: 'An', nha: 'Gryffindor', ban: ['binh', 'chi'], moCua: false },
    binh: { ten: 'Bình <b>', nha: 'Gryffindor', ban: ['an'], moCua: false },
    chi: { ten: 'Chi', nha: 'Slytherin', ban: ['an'], moCua: true },
    dung: { ten: 'Dung', nha: 'Slytherin', ban: [], moCua: true },
  };
for (let i = 0; i < 9; i++) HO[`k${i}`] = { ten: `K${i}`, nha: 'Slytherin', ban: ['chi'], moCua: false };
const kho = khoNho(),
  so = [],
  bao = [],
  M = taoTrangTrai({
    kho,
    gio: () => gio,
    nguoi: async (u) => HO[u] ?? null,
    goiY: async (u) => Object.keys(HO).filter((x) => x !== u && HO[x].moCua && HO[x].nha === HO[u].nha),
    ghiSo: async (x, n) => so.push([x, n]),
    bao: async (u, l) => bao.push([u, l]),
  });
const trai = (tu = gio) => {
    const s = R.newGame(7);
    s.mo = true;
    s.gap = true;
    s.phep.hoc = true;
    while (s.story < R.CHUONG1) {
      const o = s.order;
      for (const [k, n] of Object.entries(o.need ?? {})) s.bag[k] += n;
      if (o.viec) s.viec = o.viec[1];
      R.deliver(s);
    }
    R.vaoNhipThat(s, tu);
    s.plots.forEach((p) => Object.assign(p, { crop: 'bi', g: 0.05, wet: 0, hurt: false }));
    return s;
  },
  goi = (s, seq = 0) =>
    JSON.stringify({
      game: 'hang-soc-2',
      v: 1,
      lastSavedAt: gio,
      level: 7,
      galleons: s.xu,
      hpvnInboxSeq: seq,
      trai: s,
    });
const dat = (u, s) => kho.D.set(u, { ...(kho.D.get(u) ?? {}), save: goi(s), nhan: gio }),
  luu = (u) => JSON.parse(kho.D.get(u).save);
{
  // quyền ghi, bản hỏng, bản quá lớn
  let r = await M.xuLy('an', 'n1', { op: 'load' });
  dung(r.result.save === null && r.result.features.includes('friends') && r.result.serverNow === gio, 'trại mới');
  const s = R.newGame(3);
  s.that = undefined;
  r = await M.xuLy('an', 'n1', { op: 'save', save: goi(s) });
  dung(r.result && !kho.D.get('an').nghi, 'lưu lần đầu', kho.D.get('an').nghi);
  await M.xuLy('an', 'n2', { op: 'load' });
  dung((await M.xuLy('an', 'n1', { op: 'save', save: goi(s) })).code === 'REPLACED', 'máy cũ còn ghi được');
  dung(
    (await M.xuLy('an', 'n2', { op: 'save', save: '{hỏng' })).code === 'BAD_SAVE' &&
      (await M.xuLy('an', 'n2', { op: 'save', save: 'ă'.repeat(600_000) })).code === 'TOO_LARGE',
    'bản hỏng hoặc quá lớn',
  );
  dung(
    (await M.xuLy('an', 'n2', { op: 'constructor' })).code === 'UNSUPPORTED' &&
      (await M.xuLy('an', 'n2', null)).code === 'UNSUPPORTED',
    'việc lạ',
  );
}
{
  // gian lận: vẫn cất, chỉ khoá đổi tiền; bản dự phòng theo giờ và ngày
  const s = trai();
  dat('binh', s);
  await M.xuLy('binh', 'b', { op: 'load' });
  gio += 5 * 60_000;
  const t = structuredClone(s);
  R.denGio(t, gio);
  let r = await M.xuLy('binh', 'b', { op: 'save', save: goi(t) });
  dung(r.result && !kho.D.get('binh').nghi, 'báo nhầm người chơi thật', kho.D.get('binh').nghi);
  const g = structuredClone(t);
  g.xu += 500_000;
  gio += 60_000;
  r = await M.xuLy('binh', 'b', { op: 'save', save: goi(g) });
  dung(
    r.result && kho.D.get('binh').nghi?.loi.includes('tien') && bao.length === 1 && luu('binh').trai.xu === g.xu,
    'cộng Sickle không bị bắt',
    kho.D.get('binh').nghi,
  );
  await M.chuyenSickle('chi', 500);
  dat('chi', trai());
  r = await M.xuLy('chi', 'c', { op: 'load' });
  dung(r.result.inbox.length === 1 && r.result.inbox[0].sickle === 500, 'thư Gringotts');
  const c = luu('chi').trai;
  R.nhanThu(c, r.result.inbox);
  gio += 60_000;
  r = await M.xuLy('chi', 'c', { op: 'save', save: goi(c, 1) });
  dung(!r.result.inbox.length && !kho.D.get('chi').nghi, 'nhận Sickle thật mà bị báo', kho.D.get('chi').nghi);
  const L = kho.D.get('binh').cu;
  dung(L.length === 2 && L.some((x) => x.loai === 'ngay'), 'bản dự phòng');
  r = await M.xuLy('binh', 'b', { op: 'restore', savedAt: L[0].savedAt });
  dung(r.result && luu('binh').trai.xu < 500_000, 'mở lại bản cũ');
}
{
  // trại của game cũ
  const cu = { level: 42, galleons: 9000, buildings: [], puzzleArcade: {} };
  kho.D.set('dung', { save: JSON.stringify(cu) });
  await M.xuLy('dung', 'd', { op: 'load' });
  dung(
    (await M.xuLy('dung', 'd', { op: 'save', save: goi(trai()) })).code === 'NEED_ARCHIVE',
    'chưa cất mà ghi đè được',
  );
  dung((await M.xuLy('dung', 'd', { op: 'archive' })).result, 'cất trại cũ');
  const m = kho.D.get('dung').mong;
  dung(JSON.parse(kho.D.get('kho:dung').save).level === 42 && m.xu >= 9000, 'giữ nguyên bản cũ');
  gio += 60_000;
  const r = await M.xuLy('dung', 'd', { op: 'save', save: goi(structuredClone(m)) });
  dung(r.result && !kho.D.get('dung').nghi, 'dọn trại bị báo nhầm', kho.D.get('dung').nghi);
  dung(
    (await M.xuLy('dung', 'd', { op: 'archive' })).result && JSON.parse(kho.D.get('kho:dung').save).level === 42,
    'cất hai lần làm hỏng bản cũ',
  );
}
{
  // bạn bè: chỉ thấy phần đã lọc, chỉ thăm người quen hoặc trại mở cửa cùng nhà
  dat('an', trai());
  dat('binh', trai());
  dat('chi', trai());
  gio += 3 * H;
  let r = await M.xuLy('an', 'n', { op: 'friends' });
  dung(r.result.ban.length === 2 && r.result.ban.every((b) => b.khat > 0), 'danh sách bạn', r);
  const v = await M.xuLy('an', 'n', { op: 'visit', hostUid: 'binh' }),
    t = JSON.stringify(v.result.trai);
  dung(
    v.result && !/"xu"|"bag"|"order"|"cho"|"thu"/.test(t) && BB.moXem(v.result.trai),
    'phần cho xem lộ tiền hoặc túi',
    t.slice(0, 200),
  );
  dung(
    (await M.xuLy('an', 'n', { op: 'visit', hostUid: 'dung' })).code === 'NOT_FOUND' &&
      (await M.xuLy('chi', 'c', { op: 'visit', hostUid: 'dung' })).result &&
      (await M.xuLy('an', 'n', { op: 'visit', hostUid: 'an' })).error &&
      (await M.xuLy('an', 'n', { op: 'visit', hostUid: '__proto__' })).error,
    'thăm người lạ',
  );
  r = await M.xuLy('an', 'n', { op: 'help', hostUid: 'binh', viec: 'tuoi', luong: [0, 1, 1, 99, -1, 'x'] });
  dung(r.result?.ok, 'giúp tưới', r);
  const th = kho.D.get('binh').thu.at(-1);
  dung(th.kind === 'giup' && th.luong.join() === '0,1' && th.ten === 'An', 'thư giúp', th);
  dung(
    (await M.xuLy('an', 'n', { op: 'help', hostUid: 'binh', viec: 'tuoi', luong: [2] })).code === 'LIMIT',
    'giúp một trại hai lần',
  );
  dung(
    (await M.xuLy('an', 'n', { op: 'help', hostUid: 'binh', viec: 'thiep', thiep: '<script>', loi: 'chữ tự do' }))
      .result?.ok && !/script|tự do/.test(JSON.stringify(kho.D.get('binh').thu)),
    'thiệp mang chữ tự do',
  );
  const b = luu('binh').trai,
    x = BB.nhanGiup(b, kho.D.get('binh').thu, gio);
  dung(x.ra.length === 2 && x.ra[0].n === 2, 'chủ trại nhận giúp', x.ra);
  gio += 60_000;
  await M.xuLy('binh', 'b2', { op: 'load' });
  b.thu = kho.D.get('binh').seq;
  await M.xuLy('binh', 'b2', { op: 'save', save: goi(b, b.thu) });
  dung(
    !kho.D.get('binh').nghi || !kho.D.get('binh').nghi.loi.some((q) => /ban/.test(q)),
    'nhận giúp bị báo gian lận',
    kho.D.get('binh').nghi,
  );
  let ok = 0;
  for (let i = 0; i < 9; i++) {
    const c = await M.xuLy(`k${i}`, 'k', { op: 'help', hostUid: 'chi', viec: 'tuoi', luong: [i % 6] }),
      e = await M.xuLy(`k${i}`, 'k', { op: 'help', hostUid: 'chi', viec: 'thiep', thiep: 'chao' });
    ok += !!c.result + !!e.result;
  }
  dung(ok === GIOI.nhanNgay, 'mỗi trại nhận quá số khách một ngày', ok);
  gio += 24 * H;
  dung(
    (await M.xuLy('k0', 'k', { op: 'help', hostUid: 'chi', viec: 'thiep', thiep: 'chao' })).result?.ok,
    'hôm sau vẫn bị chặn',
  );
}
{
  // thư báo và số liệu
  await M.guiTin('an', { tieuDe: 'Bảo trì', loi: 'Tối nay\nxem https://xau.example nhé', mo: 'cup', den: gio + H });
  const s = luu('an').trai,
    L = kho.D.get('an').thu;
  dung(
    nhanTin(s, L, gio) === 1 &&
      s.tin.ds[0].mo === 'cup' &&
      !/https/.test(s.tin.ds[0].loi) &&
      nhanTin(structuredClone(s), L, gio + 2 * H) === 0,
    'thư báo',
    s.tin,
  );
  const x = {
    v: 1,
    game: 'hang-soc-2',
    session: 'abcd1234',
    seq: 1,
    seconds: 20,
    activeSeconds: 10,
    uid: 'an',
    ten: 'An',
    device: { kind: 'touch', width: 390, bootMs: 900, ua: 'Mozilla' },
    dem: { gat: 3, 'khoá lạ': 1 },
    loi: [{ t: 'hỏng ở https://a.b/c?u=1', n: 2 }],
  };
  for (let i = 0; i < 20; i++) await M.xuLy('an', 'n', { op: 'metrics', summary: x });
  dung(
    so.length === GIOI.metricsPhut &&
      !/An|"uid"|https|Mozilla|khoá/.test(JSON.stringify(so)) &&
      so[0][0].dem.gat === 3 &&
      so[0][0].device.bootMs === 900,
    'số liệu',
    so[0],
  );
  dung(locTomTat({ game: 'khac' }) === null && locTomTat(null) === null, 'số liệu lạ');
}
{
  // hai việc cùng lúc không mất phần của nhau
  await M.xuLy('chi', 'c9', { op: 'load' });
  const s0 = kho.D.get('chi').thu.length;
  gio += 24 * H;
  await Promise.all(
    [0, 1, 2, 3].map((i) => M.xuLy(`k${i}`, 'k', { op: 'help', hostUid: 'chi', viec: 'thiep', thiep: 'chao' })),
  );
  const q = kho.D.get('chi').thu;
  dung(q.length === s0 + 4 && new Set(q.map((t) => t.seq)).size === q.length, 'giao dịch chồng nhau');
}
{
  // tiền: rút, mở lại bản cũ, thư tới đúng lúc đang lưu, ô ngoài bị sửa, vé giả
  const s = trai();
  s.story = 12;
  s.dem = { ...s.dem };
  s.xu = 9000;
  s.cu = { cap: 40 };
  kho.D.set('tien', { save: goi(s), nhan: gio });
  HO.tien = { ten: 'Tiền', nha: 'Ravenclaw', ban: [], moCua: false };
  await M.xuLy('tien', 't', { op: 'load' });
  gio += 2 * H;
  await M.xuLy('tien', 't', { op: 'save', save: goi(s) });
  kho.D.get('tien').nghi = undefined;
  dung(luu('tien').level >= 40 && luu('tien').puzzleArcade, 'máy chủ tự tính cấp và điểm Cúp', luu('tien').level);
  const cu = kho.D.get('tien').cu[0].savedAt;
  let r = await M.rutSickle('tien', 8000);
  dung(r.con === 1000 && luu('tien').galleons === 1000, 'đổi Sickle', r);
  dung((await M.rutSickle('tien', 2000)).code === 'NOT_ENOUGH', 'đổi quá số đang có');
  r = await M.xuLy('tien', 't', { op: 'restore', savedAt: cu });
  dung(r.result && luu('tien').trai.xu === 1000, 'mở bản cũ để lấy lại tiền đã đổi', [r, luu('tien').trai.xu]);
  gio += 60_000;
  await M.xuLy('tien', 't', { op: 'save', save: goi(s) });
  dung(kho.D.get('tien').nghi?.loi.length > 0, 'giữ nguyên Sickle đã đổi mà không bị bắt');
  dung((await M.rutSickle('tien', 10)).code === 'LOCKED', 'đang bị nghi vẫn đổi được');
  const b = trai();
  kho.D.set('thu', { save: goi(b), nhan: gio });
  HO.thu = { ten: 'Thu', nha: 'Ravenclaw', ban: [], moCua: false };
  await M.xuLy('thu', 'x', { op: 'load' });
  await M.chuyenSickle('thu', 700);
  gio += 30_000;
  r = await M.xuLy('thu', 'x', { op: 'save', save: goi(b) });
  dung(r.result.inbox.length === 1, 'thư tới lúc đang lưu');
  R.nhanThu(b, r.result.inbox);
  gio += 30_000;
  await M.xuLy('thu', 'x', { op: 'save', save: goi(b, b.thu) });
  dung(!kho.D.get('thu').nghi, 'nhận Sickle lúc đang tự lưu mà bị báo oan', kho.D.get('thu').nghi);
  const g = JSON.parse(goi(b, b.thu));
  g.level = 120;
  g.galleons = 9e9;
  g.puzzleArcade = { sudokuStage: 151, sudokuCleared: 150 };
  gio += 30_000;
  await M.xuLy('thu', 'x', { op: 'save', save: JSON.stringify(g), ve: { pvz: 999 } });
  const o = luu('thu');
  dung(o.level < 40 && o.galleons === b.xu && !(o.puzzleArcade.sudokuCleared > 0), 'sửa ô ngoài bản lưu', [
    o.level,
    o.galleons,
    o.puzzleArcade,
  ]);
  for (let i = 0; i < 80; i++) await M.guiTin('thu', { tieuDe: 'a', loi: 'b' });
  await M.chuyenSickle('thu', 5);
  for (let i = 0; i < 80; i++) await M.guiTin('thu', { tieuDe: 'a', loi: 'b' });
  const L = kho.D.get('thu').thu;
  dung(
    L.length === GIOI.thu && L.some((x) => x.kind === 'sickles' && x.sickle === 5),
    'đầy hộp thư làm mất thư tiền',
    L.length,
  );
}
{
  // vật phẩm độc quyền (minphale): chỉ gắn cố định cho pangting, tối đa 1 cái, tự sửa bản lưu bị bắt mon-rieng, bạn ghé
  // thăm thấy bình thường
  const gianS = trai();
  dat('gianm', gianS);
  HO.gianm = { ten: 'Gian', nha: 'Slytherin', ban: [], moCua: false };
  await M.xuLy('gianm', 'g1', { op: 'load' });
  const g1 = structuredClone(gianS);
  g1.co.minphale = 1;
  gio += 60_000;
  await M.xuLy('gianm', 'g1', { op: 'save', save: goi(g1) });
  dung(
    kho.D.get('gianm').nghi?.loi.includes('mon-rieng'),
    'tự chèn minphale vào khay không bị bắt',
    kho.D.get('gianm').nghi,
  );
  const g2 = structuredClone(gianS);
  g2.do.push({ k: 'minphale', i: -11, j: 7, r: 0 });
  gio += 60_000;
  await M.xuLy('gianm', 'g1', { op: 'save', save: goi(g2) });
  dung(
    kho.D.get('gianm').nghi?.loi.includes('mon-rieng'),
    'tự đẩy minphale ra sân không bị bắt',
    kho.D.get('gianm').nghi,
  );
  dung((await M.tangMon('vip', 'minphale')).code === 'FORBIDDEN', 'trao được minphale cho người khác ngoài pangting');
  dung(R.capDocQuyen(structuredClone(gianS), 'other').length === 0, 'capDocQuyen cấp nhầm cho tài khoản khác');
  dung(
    R.nhanMon(structuredClone(gianS), [{ seq: 1, kind: 'mon', mon: 'minphale' }], 'other').length === 0,
    'nhanMon cấp nhầm cho tài khoản khác',
  );
  const vip = trai();
  dat('pangting', vip);
  HO.pangting = { ten: 'pangting', nha: 'Gryffindor', ban: ['an'], moCua: true };
  for (let i = 0; i < 80; i++) await M.guiTin('pangting', { tieuDe: 't', loi: 'n' });
  const t1 = await M.tangMon('pangting', 'minphale');
  dung(t1?.ok === true, 'trao minphale cho pangting lần đầu', t1);
  for (let i = 0; i < 80; i++) await M.guiTin('pangting', { tieuDe: 't', loi: 'n' });
  const t2 = await M.tangMon('pangting', 'minphale');
  dung(t2?.daCo === true, 'trao minphale lần hai bị nhân đôi', t2);
  dung((await M.tangMon('pangting', 'den')).code === 'BAD_REQUEST', 'trao được món thường qua tangMon');
  let r = await M.xuLy('pangting', 'v1', { op: 'load' });
  const thuMon = r.result.inbox.filter((x) => x.kind === 'mon' && x.mon === 'minphale');
  dung(thuMon.length === 1, 'đầy hộp thư làm mất thư vật phẩm độc quyền', thuMon);
  const v = luu('pangting').trai;
  const daCap = R.capDocQuyen(v, 'pangting');
  const daNhan = R.nhanMon(v, r.result.inbox, 'pangting');
  R.nhanThu(v, r.result.inbox);
  dung(
    daCap.join() === 'minphale' && daNhan.length === 0 && v.co.minphale === 1,
    'capDocQuyen cấp đúng 1 minphale cho pangting',
    [daCap, daNhan, v.co],
  );
  dung(
    R.capDocQuyen(v, 'Pangting').length === 0 && v.co.minphale === 1,
    'capDocQuyen cấp trùng không phân biệt hoa thường',
  );
  let o = null;
  for (let j = 13; j >= -20 && !o; j--)
    for (let i = -21; i <= 20 && !o; i++) if (R.canPut(v, 'minphale', { i, j, r: 0 })) o = { i, j, r: 0 };
  dung(
    !!o &&
      !!R.buyItem(v, 'minphale', o) &&
      v.co.minphale === 0 &&
      v.do.filter((q) => q.k === 'minphale' && q.cu === 1).length === 1,
    'đặt minphale từ khay',
    o,
  );
  gio += 60_000;
  r = await M.xuLy('pangting', 'v1', { op: 'save', save: goi(v, v.thu) });
  dung(r.result && !kho.D.get('pangting').nghi, 'pangting đặt minphale bị báo gian lận', kho.D.get('pangting').nghi);
  const vis = await M.xuLy('an', 'n', { op: 'visit', hostUid: 'pangting' });
  dung(
    vis.result?.trai?.do?.some((q) => q.k === 'minphale'),
    'khách ghé thăm không thấy minphale',
    vis,
  );
  const v2 = structuredClone(v);
  v2.co.minphale = 1;
  gio += 60_000;
  await M.xuLy('pangting', 'v1', { op: 'save', save: goi(v2, v2.thu) });
  dung(
    kho.D.get('pangting').nghi?.loi.includes('mon-rieng'),
    'sửa bản lưu thêm cái thứ hai không bị bắt',
    kho.D.get('pangting').nghi,
  );
}
{
  // làng Hogsmeade: bản cũ gỡ mất quà khỏi trại, bản mới trả lại và máy chủ nhận; bỏ giờ thật thì bị giữ
  const s = trai();
  s.story = R.STORY.length;
  s.order = structuredClone(R.EXTRA[0]);
  s.cu = { cap: 40 };
  s.cuoi = { b: 5, tu: s.that.ngay, gop: {}, dau: 0 };
  s.hog = { b: 0, tu: s.that.ngay, gop: {} };
  for (const k in s.bag) if (R.coMon(s, k)) s.bag[k] = 200;
  for (let i = 0; i < 2; i++) {
    for (const g in H5.thieu5(s)) H5.gop5(s, g);
    if (H5.viec5(s)) while (H5.xepThu(s));
    s.that.ngay += H5.conNgay5(s);
    H5.xongChang5(s);
  }
  s.that.ngay = R.ngayThat(gio);
  s.hog.tu = s.hogthu.tu = s.cuoi.tu = s.that.ngay;
  delete s.co.hopthu;
  dat('lang', s);
  HO.lang = { ten: 'Làng', nha: 'Ravenclaw', ban: [], moCua: false };
  await M.xuLy('lang', 'h', { op: 'load' });
  const t = R.moTrai(structuredClone(luu('lang').trai));
  dung(t.co.hopthu === 1, 'mở trại trả lại hộp thư cú', t.co.hopthu);
  gio += 60_000;
  let r = await M.xuLy('lang', 'h', { op: 'save', save: goi(t) });
  dung(r.result && !kho.D.get('lang').nghi, 'bản đã trả quà bị giữ', kho.D.get('lang').nghi);
  const g = structuredClone(t);
  delete g.that;
  g.day = t.that.ngay + 7;
  gio += 60_000;
  await M.xuLy('lang', 'h', { op: 'save', save: goi(g) });
  dung(kho.D.get('lang').nghi?.loi.includes('di-lui'), 'bỏ giờ thật không bị giữ', kho.D.get('lang').nghi);
}
{
  // việc lúc đi thăm: cho ăn vặt, tìm đồ giấu, đóng dấu, khen góc; lời nhắc
  gio += 3 * 24 * H;
  for (const u of ['an', 'binh', 'chi']) {
    kho.D.delete(u);
    dat(u, trai());
  }
  HO.an.moCua = false;
  const goiM = (u, op, d = {}) => M.xuLy(u, 'v', { op, ...d }),
    thu = (u) => kho.D.get(u).thu ?? [],
    f = (await goiM('an', 'load')).result.features;
  dung(f.includes('friends2') && f.includes('nhac'), 'khai báo tính năng mới');
  let r = await goiM('an', 'treat', { hostUid: 'binh', con: 'bo', ten: 'Kẻ khác', uid: 'chi' });
  const L = thu('binh').at(-1);
  dung(
    r.result?.ok && L.kind === 'ghe' && L.viec === 'anvat' && L.uid === 'an' && L.ten === 'An',
    'cho ăn vặt, tên do máy chủ ghi',
    L,
  );
  dung((await goiM('an', 'treat', { hostUid: 'binh', con: 'bo' })).code === 'LIMIT', 'một trại một ngày một lần');
  dung(
    (await goiM('an', 'treat', { hostUid: 'chi', con: 'rồng' })).code === 'NOT_NEEDED' &&
      (await goiM('an', 'treat', { hostUid: 'chi', con: 'ga' })).code === 'NOT_NEEDED',
    'con lạ hoặc chưa nuôi thì từ chối',
  );
  r = await goiM('an', 'stamp', { hostUid: 'binh', dau: 'hoa' });
  dung(r.result?.ok && thu('binh').at(-1).dau === 'hoa', 'đóng dấu');
  dung((await goiM('an', 'stamp', { hostUid: 'chi', dau: '<img>' })).code === 'INVALID_ARGUMENT', 'dấu lạ');
  const n = R.ngayThat(gio),
    mong = VT.vatCua('binh', n);
  r = await goiM('an', 'find', { hostUid: 'binh', vat: 'keo' });
  dung(r.result?.vat === mong, 'món giấu do máy chủ tính', [r, mong]);
  dung(
    (await goiM('an', 'find', { hostUid: 'binh' })).result?.vat === mong && kho.D.get('an').vat.length === 1,
    'hỏi lại đáp y như cũ, không thêm món',
  );
  dung((await goiM('an', 'praise', { hostUid: 'binh' })).code === 'NOT_NEEDED', 'chưa có huy hiệu thì không khen');
  const b = luu('binh').trai;
  VT.nhanGhe(
    Object.assign(b, { ban: b.ban ?? { ngay: -1, giup: [], n: 0, moc: 0, ai: {}, so: [], moi: 0 } }),
    thu('binh'),
    gio,
  );
  dung(
    b.ban.so.length === 2 && b.tham.dau.length === 1 && b.tham.dau[0].ten === 'An',
    'chủ trại nhận dấu và lượt cho ăn',
  );
  b.tham.de = { tuan: tuanTrai(b), n: 1 };
  dat('binh', b);
  const x = (await goiM('an', 'visit', { hostUid: 'binh' })).result.trai;
  dung(x.huyDe === tuanTrai(b) && !/"tham"|"dau"|"khen"/.test(JSON.stringify(x)), 'khách chỉ thấy huy hiệu');
  dung(
    (await goiM('an', 'praise', { hostUid: 'binh' })).result?.ok &&
      (await goiM('an', 'praise', { hostUid: 'binh' })).code === 'LIMIT' &&
      thu('binh').at(-1).viec === 'khen',
    'khen một lần mỗi tuần',
  );
  {
    HO.khach = { ten: 'Khách', nha: 'Ravenclaw', ban: ['h0', 'h1', 'h2', 'h3'] };
    dat('khach', trai());
    const R4 = [];
    for (let i = 0; i < 4; i++) {
      HO[`h${i}`] = { ten: `H${i}`, nha: 'Hufflepuff', ban: [] };
      const q = trai();
      q.tham = { de: { tuan: tuanTrai(q), n: 1 } };
      dat(`h${i}`, q);
      R4.push(await goiM('khach', 'praise', { hostUid: `h${i}` }));
    }
    dung(
      R4.filter((q) => q.result?.ok).length === VT.KHEN_TUAN &&
        R4[3].code === 'LIMIT' &&
        !(kho.D.get('h3').thu ?? []).length,
      'mỗi tuần nhiều nhất ba lời khen',
      R4,
    );
  }
  await goiM('an', 'load');
  const a = luu('an').trai;
  VT.ghiTim(a, 'binh', mong);
  gio += 60_000;
  await goiM('an', 'save', { save: goi(a) });
  dung(!kho.D.get('an').nghi, 'món tìm thật không bị báo', kho.D.get('an').nghi);
  gio += 24 * H;
  r = await goiM('an', 'treat', { hostUid: 'binh', con: 'bo' });
  dung(r.result?.ok, 'sang ngày ghé tiếp được');
  const s0 = structuredClone(luu('an').trai);
  R.denGio(s0, gio);
  const l = mocKe(s0, gio);
  r = await goiM('an', 'remind', { moc: l });
  dung(l.length > 0 && r.result.so === l.length && kho.D.get('an').nhacKe === l[0].luc, 'cất mốc nhắc', [l, r]);
  const gui = [];
  const dung1 = async () =>
    M.guiNhac(await kho.denHen(gio), async (u, t) => {
      gui.push([u, t]);
    });
  await dung1();
  dung(!gui.length, 'chưa tới giờ thì chưa nhắc');
  gio = l[0].luc + 60_000;
  await dung1();
  await dung1();
  dung(gui.length === 1 && gui[0][0] === 'an' && gui[0][1].loi.length > 10, 'tới giờ nhắc đúng một lần', gui);
  await goiM('an', 'remind', { moc: [] });
  dung(!kho.D.get('an').nhac && !kho.D.get('an').nhacKe, 'tắt nhắc là xoá mốc');
  await goiM('an', 'remind', { moc: [{ luc: gio + H, ma: 'cay' }] });
  gio += 10 * H;
  gui.length = 0;
  await dung1();
  dung(!gui.length && !kho.D.get('an').nhacKe, 'trễ quá thì bỏ, không nhắc dồn');
  dung(
    (await M.xuLy('an', 'phiên cũ', { op: 'remind', moc: [] })).code === 'REPLACED',
    'máy không giữ quyền ghi thì không đổi được mốc',
  );
}
console.log(sai ? `${sai} chỗ sai trên ${dem}` : `đúng cả ${dem}`);
process.exit(sai ? 1 : 0);
