// node soatnoi.mjs : soát máy chủ giả trong bộ nhớ (may-chu/trangtrai.js), để biết bài soát này chạy đúng.
// node soatnoi.mjs <địa chỉ> : soát máy chủ thật của HPVN. Báo từng thao tác đạt hay hỏng theo MAY-CHU.md, thoát mã 1
// khi có chỗ hỏng.
// Hai tài khoản thử, cùng nhà, đặt khoá đăng nhập vào biến môi trường (đừng gõ vào dòng lệnh, bài này không in khoá
// ra):
//     SOAT_KHOA_A, SOAT_KHOA_B   nội dung sau chữ Bearer. Cần cookie thì đặt SOAT_COOKIE_A, SOAT_COOKIE_B.
//   --than=goi     thân là { data: { action: 'farm', op, nonce, … } }, kiểu hàm callable của Firebase (mặc định)
//   --than=phang   thân là { action: 'farm', op, nonce, … }
// --gop thử cả góp hàng cho nhóm. Việc này sửa túi đồ của trại thử nên trại đó sẽ bị gắn cờ, xong gỡ bằng goNghi
//   --de           cho phép ghi đè trại đang có. Không có cờ này thì gặp trại lạ là dừng, không ghi gì
// Chạy lại trong cùng một ngày được: việc có hạn mức ngày trả LIMIT thì vẫn tính là đạt.
import { taoTrangTrai, khoNho } from '../may-chu/trangtrai.js';
import * as R from '../src/rules.js';
import * as BB from '../src/banbe.js';
import { DAU, VAT } from '../src/thamviec.js';

const A = process.argv.slice(2),
  URL_ = A.find((x) => !x.startsWith('--')),
  co = (k) => A.includes(`--${k}`),
  THAN = A.find((x) => x.startsWith('--than='))?.slice(7) ?? 'goi',
  HAN = 20_000,
  LA = 'nguoi-la-khong-co-that',
  TRO = [
    'sudoku',
    'blocks',
    'block_blast',
    'pvz',
    'screw_jam',
    'spot_diff',
    'magic_coloring',
    'hogwarts_conquest',
    'goods_sort',
    'minesweeper',
    'fish_shooter',
  ];
const so = { dat: 0, hong: 0, bo: 0 },
  hong = [],
  dau = (k, ten, them) => {
    so[k]++;
    if (k === 'hong') hong.push(ten);
    console.log(`${{ dat: 'đạt  ', hong: 'HỎNG ', bo: 'bỏ qua' }[k]} ${ten}${them ? `: ${them}` : ''}`);
  };
const goc = (x) => (x === undefined ? 'không có gì' : JSON.stringify(x)).slice(0, 160),
  dat = (dk, ten, r) => {
    dau(dk ? 'dat' : 'hong', ten, dk ? '' : goc(r));
    return !!dk;
  },
  bo = (ten, vi) => dau('bo', ten, vi);

/* ---- hai đường nối: trong bộ nhớ, hoặc qua mạng ---- */
/**
 * Đưa mọi kiểu trả lời về { kq } hoặc { ma, loi }: { result }, { result: { error, code } }, { error: { status, details
 * } }, { error, code }.
 */
const chuan = (j) => {
  const e = j?.error ?? j?.result?.error;
  if (e)
    return {
      ma: String(j.code ?? j.result?.code ?? e.details?.code ?? e.code ?? e.status ?? 'LOI'),
      loi: String(e.message ?? e),
    };
  if (j?.result?.result && typeof j.result.result === 'object') return { kq: j.result.result };
  return j && 'result' in j ? { kq: j.result } : { ma: 'KHUON', loi: 'trả lời không có ô result' };
};
function noiNho() {
  const kho = khoNho(),
    HO = {
      a: { ten: 'Soát Một', nha: 'Gryffindor' },
      b: { ten: 'Soát Hai', nha: 'Gryffindor' },
      c: { ten: 'Trại Cũ', nha: 'Slytherin' },
    };
  kho.D.set('c', { save: JSON.stringify({ level: 42, galleons: 9000, buildings: [], puzzleArcade: {} }) });
  const TT = taoTrangTrai({ kho, nguoi: async (u) => HO[u] ?? null });
  return {
    ten: 'máy chủ giả trong bộ nhớ',
    coCu: true,
    hoi: async (ai, nonce, d) => chuan(await TT.xuLy(ai, nonce, JSON.parse(JSON.stringify(d)))),
  };
}
function noiMang(u) {
  const khoa = {
    a: [process.env.SOAT_KHOA_A, process.env.SOAT_COOKIE_A],
    b: [process.env.SOAT_KHOA_B, process.env.SOAT_COOKIE_B],
  };
  if (!khoa.a.some(Boolean) || !khoa.b.some(Boolean)) {
    console.log('Thiếu khoá đăng nhập của hai tài khoản thử. Đặt SOAT_KHOA_A và SOAT_KHOA_B rồi chạy lại.');
    process.exit(2);
  }
  if (new URL(u).protocol !== 'https:' && !/^(localhost|127\.0\.0\.1)$/.test(new URL(u).hostname)) {
    console.log('Địa chỉ phải là https, vì bài soát gửi kèm khoá đăng nhập.');
    process.exit(2);
  }
  return {
    ten: new URL(u).host,
    hoi: async (ai, nonce, d) => {
      const than = { action: 'farm', nonce, ...d },
        [k, c] = khoa[ai];
      try {
        const r = await fetch(u, {
            method: 'POST',
            redirect: 'error',
            signal: AbortSignal.timeout(HAN),
            headers: {
              'content-type': 'application/json',
              ...(k ? { authorization: `Bearer ${k}` } : {}),
              ...(c ? { cookie: c } : {}),
            },
            body: JSON.stringify(THAN === 'phang' ? than : { data: than }),
          }),
          chu = await r.text();
        try {
          return chuan(JSON.parse(chu));
        } catch {
          return { ma: `HTTP_${r.status}`, loi: 'trả lời không phải JSON' };
        }
      } catch (e) {
        return {
          ma: 'MANG',
          loi: e.name === 'TimeoutError' ? `quá ${HAN / 1000} giây` : String(e.cause?.code ?? e.message),
        };
      }
    },
  };
}

/* ---- soát ---- */
const N = URL_ ? noiMang(URL_) : noiNho(),
  ma = () => `soat-${Math.random().toString(36).slice(2, 12)}`,
  phien = { a: ma(), b: ma(), c: ma() },
  hoi = (ai, op, d = {}) => N.hoi(ai, phien[ai], { op, ...d });
/** Trại thử: trại mới tinh, thêm một dấu để lần sau nhận ra là trại của bài soát. */
const DAU_SOAT = 'soat',
  traiThu = () => {
    const s = R.newGame(7);
    s[DAU_SOAT] = 1;
    return s;
  },
  goi = (s, seq = 0) =>
    JSON.stringify({
      game: 'hang-soc-2',
      v: 1,
      lastSavedAt: Date.now(),
      level: 1,
      galleons: s.xu,
      hpvnInboxSeq: seq,
      trai: s,
    }),
  doc = (x) => {
    try {
      return JSON.parse(x);
    } catch {
      return null;
    }
  };
const tuChoi = (r, ...m) => m.includes(r.ma),
  lim = (r) => r.ma === 'LIMIT' || r.ma === 'HOST_FULL';
console.log(`Soát ${N.ten}\n`);

const t0 = Date.now(),
  la = await hoi('a', 'load'),
  lb = await hoi('b', 'load');
if (!la.kq || !lb.kq) {
  dat(false, 'load', la.kq ? lb : la);
  console.log('\nChưa tải được trại thì dừng ở đây. Xem lại địa chỉ, khoá đăng nhập và --than.');
  process.exit(1);
}
for (const [t, l] of [
  ['một', la],
  ['hai', lb],
]) {
  const o = doc(l.kq.save);
  if (l.kq.save && !o?.trai?.[DAU_SOAT] && !co('de')) {
    console.log(
      `Tài khoản thử ${t} đang có trại không phải của bài soát. Đổi tài khoản khác, hoặc thêm --de nếu chắc chắn muốn ghi đè.`,
    );
    process.exit(2);
  }
}
const F = Array.isArray(la.kq.features) ? la.kq.features : [];
let s = doc(la.kq.save)?.trai ?? traiThu();
s[DAU_SOAT] = 1;
dat(
  Number.isFinite(la.kq.serverNow) && Math.abs(la.kq.serverNow - t0) < 10 * 60_000,
  'load: serverNow là giờ máy chủ, mili giây',
  la.kq.serverNow,
);
dat(Array.isArray(la.kq.inbox), 'load: có hộp thư inbox', la.kq.inbox);
dat(la.kq.save === null || typeof la.kq.save === 'string', 'load: save là chuỗi, chưa có thì null', la.kq.save);
dat(F.length > 0, 'load: khai báo features', la.kq.features);

{
  // lưu
  const d = { a: traiThu(), b: doc(lb.kq.save)?.trai ?? traiThu() };
  d.a = s;
  const seq = (l) => Math.max(0, ...l.kq.inbox.map((x) => x.seq ?? 0));
  d.a.thu = Math.max(d.a.thu ?? 0, seq(la));
  d.b.thu = Math.max(d.b.thu ?? 0, seq(lb));
  d.b[DAU_SOAT] = 1;
  let r = await hoi('a', 'save', { save: goi(d.a, d.a.thu) });
  dat(
    r.kq && Array.isArray(r.kq.inbox) && Number.isFinite(r.kq.serverNow),
    'save: cất được, trả serverNow và inbox',
    r,
  );
  await hoi('b', 'save', { save: goi(d.b, d.b.thu) });
  r = await hoi('a', 'save', { save: '{hỏng' });
  dat(tuChoi(r, 'BAD_SAVE'), 'save: bản méo bị từ chối BAD_SAVE', r);
  r = await hoi('a', 'save', { save: 'x'.repeat(1_000_001) });
  dat(tuChoi(r, 'TOO_LARGE'), 'save: bản quá 1.000.000 byte bị từ chối TOO_LARGE', r);
  const cu = phien.a;
  phien.a = ma();
  r = await hoi('a', 'load');
  const o = doc(r.kq?.save);
  dat(o?.trai?.[DAU_SOAT] && o.trai.thu === d.a.thu, 'load: trả đúng bản vừa lưu', r.kq?.save);
  dat(o && Number.isFinite(o.galleons) && o.galleons === o.trai.xu, 'save: ô galleons do máy chủ tính lại từ trại', {
    galleons: o?.galleons,
    xu: o?.trai?.xu,
  });
  r = await N.hoi('a', cu, { op: 'save', save: goi(d.a, d.a.thu) });
  dat(tuChoi(r, 'REPLACED'), 'save: máy mở trước mất quyền ghi, nhận REPLACED', r);
  s = o?.trai ?? s;
  r = await hoi('a', 'save', { save: goi(s, s.thu) });
  const l = (await hoi('a', 'load')).kq?.previousSaves;
  if (F.includes('restore')) {
    dat(
      Array.isArray(l) && l.length && l.every((x) => Number.isFinite(x.savedAt)),
      'load: previousSaves có bản dự phòng',
      l,
    );
    if (l?.length) {
      r = await hoi('a', 'restore', { savedAt: l[0].savedAt });
      dat(r.kq, 'restore: mở lại được bản dự phòng', r);
    }
    r = await hoi('a', 'restore', { savedAt: 1 });
    dat(tuChoi(r, 'NOT_FOUND'), 'restore: giờ không có thì NOT_FOUND', r);
  } else bo('restore', 'máy chủ chưa khai báo');
  r = await hoi('a', 'viec-khong-co');
  dat(r.ma && !r.kq, 'thao tác lạ bị từ chối', r);
}
{
  // dọn trại cũ
  if (!F.includes('archive')) dau('hong', 'archive', 'chưa khai báo, người có trại của game cũ sẽ không vào được');
  else {
    const r = await hoi('a', 'archive');
    dat(tuChoi(r, 'NOT_FOUND') || r.kq, 'archive: trại mới thì không có gì để cất', r);
    if (N.coCu) {
      await hoi('c', 'load');
      const t = await hoi('c', 'save', { save: goi(traiThu()) });
      dat(tuChoi(t, 'NEED_ARCHIVE'), 'archive: chưa cất trại cũ thì không cho ghi đè', t);
      dat((await hoi('c', 'archive')).kq, 'archive: cất trại cũ', '');
      dat((await hoi('c', 'save', { save: goi(traiThu()) })).kq, 'archive: cất rồi thì lưu được', '');
    } else bo('archive: cất trại cũ thật', 'phải thử tay bằng một bản sao trại cũ, xem DANH-SACH-NOI.md');
  }
}
let maB = '',
  uidB = '',
  uidA = '';
if (!F.includes('friends')) bo('friends và các việc thăm bạn', 'máy chủ chưa khai báo friends, game giấu lò sưởi Floo');
else {
  // bạn bè
  const fa = await hoi('a', 'friends'),
    fb = await hoi('b', 'friends'),
    ma6 = (r) => BB.docMa(r.kq?.toi?.ma) === r.kq?.toi?.ma && !!r.kq?.toi?.ma;
  dat(
    ma6(fa) && ma6(fb) && fa.kq.toi.ma !== fb.kq.toi.ma && ['ban', 'xin', 'goiY'].every((k) => Array.isArray(fa.kq[k])),
    'friends: mã trại riêng, đủ ban, xin, goiY',
    fa,
  );
  maB = fb.kq?.toi?.ma;
  let r = await hoi('a', 'friends', { uid: LA, hostUid: LA });
  dat(r.kq?.toi?.ma && r.kq.toi.ma === fa.kq?.toi?.ma, 'uid lấy từ phiên đăng nhập, không lấy từ thân yêu cầu', r);
  r = await hoi('a', 'visit', { hostUid: LA });
  dat(tuChoi(r, 'NOT_FOUND'), 'visit: trại lạ thì NOT_FOUND', r);
  r = await hoi('a', 'befriend', { code: fa.kq?.toi?.ma });
  dat(tuChoi(r, 'SELF'), 'befriend: mã của chính mình thì SELF', r);
  r = await hoi('a', 'befriend', { code: maB });
  dat(r.kq?.ok || tuChoi(r, 'LIMIT'), 'befriend: ngỏ lời bằng mã trại', r);
  const xin = (await hoi('b', 'friends')).kq?.xin ?? [],
    daBan = (await hoi('b', 'friends')).kq?.ban ?? [];
  uidA = (xin.at(-1) ?? daBan[0])?.uid ?? '';
  if (xin.length) {
    r = await hoi('b', 'answer', { hostUid: uidA, ok: true });
    dat(r.kq?.ok, 'answer: nhận lời', r);
  } else if (daBan.length) bo('answer', 'hai trại thử đã là bạn từ trước');
  else dat(false, 'answer: lời ngỏ phải hiện ở ô xin của bên kia', xin);
  const f2 = await hoi('a', 'friends'),
    b = (f2.kq?.ban ?? []).find((x) => x.ten && x.uid && x.uid !== uidA);
  uidB = b?.uid ?? '';
  dat(
    b && Number.isFinite(b.cap) && Number.isFinite(b.khat),
    'friends: danh bạ có bạn mới, kèm cấp và số luống khát',
    f2.kq?.ban,
  );
  if (uidB) {
    r = await hoi('a', 'visit', { hostUid: uidB });
    const t = JSON.stringify(r.kq?.trai ?? '');
    let mo = null;
    try {
      mo = BB.moXem(r.kq?.trai);
    } catch {
      /* méo */
    }
    dat(mo && r.kq.ban?.uid === uidB, 'visit: trả phần cho xem, game mở được', r);
    dat(r.kq && !/"(xu|bag|order|thu|galleons)":/.test(t), 'visit: không lộ Sickle, túi đồ, đơn hàng, hộp thư', t);
    r = await hoi('a', 'help', { hostUid: uidB, viec: 'thiep', thiep: 'chao' });
    dat(r.kq?.ok || lim(r), 'help: gửi thiệp', r);
    const l2 = await hoi('a', 'help', { hostUid: uidB, viec: 'thiep', thiep: 'chao' });
    dat(lim(l2), 'help: lần hai trong ngày bị chặn LIMIT', l2);
    r = await hoi('a', 'help', { hostUid: uidB, viec: 'tuoi', luong: [0, 1, 2, 3, 4, 5] });
    dat(r.kq?.ok || lim(r) || tuChoi(r, 'NOT_NEEDED'), 'help: tưới giúp, hoặc báo ruộng còn ướt', r);
    phien.b = ma();
    const th = (await hoi('b', 'load')).kq?.inbox ?? [];
    dat(
      th.some((x) => x.kind === 'giup' && x.uid === uidA && Number.isFinite(x.seq)) || lim(l2),
      'help: thư tới hộp của chủ trại, có seq và uid do máy chủ ghi',
      th.slice(-2),
    );
    r = await hoi('b', 'thank', { uids: [uidA, LA] });
    dat(Number.isFinite(r.kq?.gui) && r.kq.gui <= 1, 'thank: chỉ gửi cho người thật sự đã ghé', r);
  }
  r = await hoi('a', 'door', { open: true });
  dat(r.kq?.mo === true, 'door: mở cửa cho người cùng nhà', r);
  r = await hoi('a', 'door', { open: false });
  dat(r.kq?.mo === false, 'door: đóng cửa', r);
}
if (!F.includes('friends2'))
  bo('treat, find, stamp, praise', 'máy chủ chưa khai báo friends2, game giấu bốn việc lúc đi thăm');
else if (!uidB) bo('treat, find, stamp, praise', 'chưa kết bạn được nên chưa thử được');
else {
  // việc lúc đi thăm
  let r = await hoi('a', 'treat', { hostUid: uidB, con: 'bo' });
  dat(r.kq?.ok || lim(r), 'treat: cho bò ăn vặt', r);
  r = await hoi('a', 'treat', { hostUid: uidB, con: 'bo' });
  dat(lim(r), 'treat: lần hai trong ngày bị chặn LIMIT', r);
  r = await hoi('a', 'treat', { hostUid: LA, con: 'bo' });
  dat(tuChoi(r, 'NOT_FOUND'), 'treat: trại lạ thì NOT_FOUND', r);
  r = await hoi('a', 'find', { hostUid: uidB, vat: 'vàng' });
  const v = r.kq?.vat;
  dat(VAT.includes(v), 'find: máy chủ tự nói món gì, không nghe game', r);
  r = await hoi('a', 'find', { hostUid: uidB });
  dat(r.kq?.vat === v, 'find: hỏi lại thì đáp y như lần đầu', r);
  r = await hoi('a', 'stamp', { hostUid: uidB, dau: 'chữ tự do' });
  dat(r.ma && !r.kq, 'stamp: con dấu lạ bị từ chối', r);
  r = await hoi('a', 'stamp', { hostUid: uidB, dau: DAU[0] });
  dat(r.kq?.ok || lim(r), 'stamp: đóng dấu', r);
  r = await hoi('a', 'praise', { hostUid: uidB });
  dat(tuChoi(r, 'NOT_NEEDED'), 'praise: trại chưa có huy hiệu thì không khen được', r);
}
if (!F.includes('village')) bo('village', 'máy chủ chưa khai báo, game giấu thẻ Nhóm');
else {
  // nhóm giúp làng
  const V = (ai, viec, d) => hoi(ai, 'village', { viec, ...d });
  await V('a', 'roi');
  await V('b', 'roi');
  let r = await V('a', 'lap', { ten: 0, moi: false });
  const id = r.kq?.nhom?.id;
  dat(id && Array.isArray(r.kq.inbox), 'village lap: lập nhóm', r);
  if (id) {
    r = await V('b', 'xem');
    dat(!uidB || r.kq?.ds?.some((x) => x.id === id), 'village xem: thấy nhóm của bạn', r);
    r = await V('b', 'vao', { nhom: id });
    dat(!uidB || r.kq?.nhom?.id === id, 'village vao: vào nhóm của bạn', r);
    r = await V('a', 'mo', { moi: true });
    dat(r.kq?.nhom, 'village mo: nhận người lạ', r);
    await V('a', 'mo', { moi: false });
    r = await V('a', 'gop', { ma: 'ma-khong-co' });
    dat(tuChoi(r, 'NOT_SAVED'), 'village gop: hàng chưa nằm trong bản lưu thì NOT_SAVED', r);
    if (co('gop') || !URL_) {
      const G = (await V('a', 'xem')).kq?.nhom,
        don = G?.don,
        g = Object.keys(don?.need ?? {})[0];
      if (!g) dat(false, 'village gop: nhóm phải có đơn tuần', G);
      else {
        const l = await hoi('a', 'load'),
          t = doc(l.kq?.save)?.trai;
        t.nhom = { ...(t.nhom ?? {}), cho: { id: ma(), tuan: don.tuan, g, n: 1 } };
        await hoi('a', 'save', { save: goi(t, t.thu) });
        r = await V('a', 'gop', { ma: t.nhom.cho.id });
        dat(r.kq?.nhan === 1, 'village gop: nhận đúng số nằm trong bản lưu', r);
        const r2 = await V('a', 'gop', { ma: t.nhom.cho.id });
        dat(r2.kq?.nhan === 1, 'village gop: gửi lại cùng mã thì đáp y như lần đầu', r2);
      }
    } else bo('village gop: góp thật', 'thêm --gop để thử');
    await V('b', 'roi');
    r = await V('a', 'roi');
    dat(r.kq && !r.kq.nhom, 'village roi: rời nhóm', r);
  }
}
if (uidB) {
  const r = await hoi('a', 'unfriend', { hostUid: uidB });
  dat(r.kq?.ok && !(await hoi('b', 'friends')).kq?.ban?.some((x) => x.uid === uidA), 'unfriend: gỡ cả hai bên', r);
}
if (!F.includes('nhac')) bo('remind', 'máy chủ chưa khai báo nhac, game giấu nút nhắc');
else {
  // nhắc khi cây chín
  let r = await hoi('a', 'remind', {
    moc: [
      { luc: Date.now() - 5000, ma: 'cay' },
      { luc: Date.now() + 5 * 36e5, ma: 'la-hoac' },
    ],
  });
  dat(r.kq?.so === 0, 'remind: bỏ mốc đã qua và mã lạ', r);
  const luc = (Math.floor(Date.now() / 864e5) + 1) * 864e5 + 4 * 36e5; // 11 giờ sáng mai hoặc hôm nay, luôn trong hai ngày
  r = await hoi('a', 'remind', { moc: [{ luc, ma: 'cay' }] });
  dat(r.kq?.so === 1, 'remind: cất một mốc ban ngày', r);
  r = await hoi('a', 'remind', { moc: [] });
  dat(r.kq?.so === 0, 'remind: danh sách rỗng là tắt', r);
}
if (!F.includes('metrics')) bo('metrics', 'máy chủ chưa khai báo, sẽ không có số liệu chơi thử');
else {
  const r = await hoi('a', 'metrics', {
    summary: {
      v: 1,
      game: 'hang-soc-2',
      session: 'soatnoi1',
      seq: 1,
      seconds: 20,
      activeSeconds: 10,
      device: { kind: 'touch', width: 390, bootMs: 900 },
      dem: {},
      loi: [],
    },
  });
  dat(r.kq, 'metrics: nhận số liệu', r);
}
if (!F.includes('runs')) bo('run-start, run-finish', 'máy chủ chưa khai báo runs, Cúp Nhà chưa kiểm được ván thắng');
else
  for (const g of TRO) {
    // vé ván chơi, đủ mười một trò
    const r = await hoi('a', 'run-start', { gameId: g }),
      v = r.kq?.ticket,
      k = v ? await hoi('a', 'run-finish', { gameId: g, ticket: v, stage: 1, score: 10 }) : {};
    dat(
      typeof v === 'string' && v && k.kq && k.kq.reason !== 'unknown-game' && k.kq.ok !== true,
      `vé ván chơi ${g}: phát vé, biết trò này, và chê ván thắng ngay tức thì`,
      v ? k : r,
    );
  }
console.log(`\n${so.dat} đạt, ${so.hong} hỏng, ${so.bo} bỏ qua`);
if (hong.length) {
  console.log(`Cần xem: ${hong.join('; ')}`);
  process.exitCode = 1;
}
