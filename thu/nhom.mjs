// node nhom.mjs : hai phần chơi cùng người thật, chạy thẳng trên mã máy chủ viết sẵn. Kết bạn, mở cửa, tưới giùm, cảm
// ơn, dấu khách; rồi nhóm giúp làng: lập, vào, góp, xong đơn, chia quà, sang tuần.
import * as R from '../src/rules.js';
import * as K from '../src/cap.js';
import * as BB from '../src/banbe.js';
import * as N from '../src/nhomlang.js';
import { kiem, dungKhuon } from '../src/kiem.js';
import { coAo } from '../src/ao.js';
import { taoTrangTrai, khoNho, GIOI } from '../may-chu/trangtrai.js';
import { khoFirestore } from '../may-chu/firestore.js';
let sai = 0,
  dem = 0;
const dung = (dk, ten, them = '') => {
  dem++;
  if (!dk) {
    sai++;
    console.log('SAI', ten, typeof them === 'string' ? them : JSON.stringify(them)?.slice(0, 500));
  }
};
const H = 36e5,
  D = 24 * H;
let gio = Date.UTC(2026, 11, 27, 3); // Chủ nhật, tuần mới mở hôm qua
const HO = {};
for (const [u, ten, nha] of [
  ['an', 'An', 'Gryffindor'],
  ['binh', 'Bình <b>', 'Hufflepuff'],
  ['chi', 'Chi', 'Gryffindor'],
  ['dung', 'Dung', 'Slytherin'],
  ['em', 'Em', 'Gryffindor'],
  ['phu', 'Phú', 'Ravenclaw'],
  ['giang', 'Giang', 'Ravenclaw'],
  ['hoa', 'Hoa', null],
])
  HO[u] = { ten, nha };
const taoTrai = (rong) => {
  const s = R.newGame(7);
  s.mo = true;
  s.gap = true;
  s.phep.hoc = true;
  while (s.story < R.STORY.length) {
    const o = s.order;
    for (const [k, n] of Object.entries(o.need ?? {})) s.bag[k] += n;
    if (o.viec) s.viec = o.viec[1];
    if (!R.deliver(s)) throw new Error(`kẹt ${s.story}`);
  }
  s.stage = 5;
  for (const k in s.kim) s.kim[k] = 0;
  s.cu = { cap: rong ? 40 : 3 };
  s.capNhan = K.capTrai(s);
  if (rong) s.khu = ['ao', 'doi', 'sau', 'rung'];
  R.vaoNhipThat(s, gio);
  s.luc = gio;
  BB.dungFloo(s);
  for (const k in s.bag) s.bag[k] = k === 'phan' || R.coMon(s, k) ? 200 : 0;
  s.plots.forEach((p) => Object.assign(p, { crop: 'bi', g: 0.05, wet: 0, hurt: false }));
  return s;
};
/** Một người chơi thật: giữ trại trên máy mình, tải, lưu, nhận thư như game. */
function nguoiChoi(M, kho, uid, rong = true) {
  const o = {
    uid,
    s: taoTrai(rong),
    n: `phien-${uid}`,
    goi: () =>
      JSON.stringify({
        game: 'hang-soc-2',
        v: 1,
        phien: 'x',
        lastSavedAt: gio,
        level: 1,
        galleons: o.s.xu,
        hpvnInboxSeq: o.s.thu ?? 0,
        trai: o.s,
      }),
    hoi: (op, d = {}) => M.xuLy(uid, o.n, { op, ...d }),
    nhan(L) {
      const m = (L ?? []).filter((e) => e.seq > (o.s.thu ?? 0)),
        g = BB.nhanGiup(o.s, m, gio),
        q = N.nhanQuaNhom(o.s, m);
      R.nhanThu(o.s, m);
      return { g: g.ra, q };
    },
    async tai() {
      const r = await o.hoi('load');
      return o.nhan(r.result.inbox);
    },
    async luu() {
      R.denGio(o.s, gio);
      const r = await o.hoi('save', { save: o.goi() });
      if (r.error) throw new Error(`${uid} ${r.code}`);
      return o.nhan(r.result.inbox);
    },
    async lang(viec, d = {}) {
      const r = await o.hoi('village', { viec, ...d });
      if (r.result) r.thu = o.nhan(r.result.inbox);
      return r;
    },
    async gop(g, so) {
      const v = await o.lang('xem'),
        don = v.result.nhom.don,
        c = N.deRieng(
          o.s,
          g,
          Math.min(so, don.con[g]),
          don.tuan,
          `gop-${uid}-${Math.random().toString(36).slice(2, 10)}`,
        );
      if (!c) return null;
      await o.luu();
      const r = await o.lang('gop', { ma: c.id });
      if (r.error) {
        if (r.code !== 'NOT_SAVED') N.chotRieng(o.s, 0);
        return r;
      }
      N.chotRieng(o.s, r.result.nhan);
      await o.luu();
      return r;
    },
  };
  kho.D.set(uid, { save: o.goi(), nhan: gio });
  return o;
}
const dungMay = (kho = khoNho()) => {
  const bao = [],
    M = taoTrangTrai({
      kho,
      gio: () => gio,
      nguoi: async (u) => (Object.hasOwn(HO, u) ? HO[u] : null),
      bao: async (u, l) => bao.push([u, l]),
    });
  return { kho, M, bao, nguoi: (u, rong) => nguoiChoi(M, kho, u, rong) };
};

/* kết bạn bằng mã trại, hai người khác nhà */
{
  const { M, kho, bao, nguoi } = dungMay(),
    an = nguoi('an'),
    binh = nguoi('binh'),
    chi = nguoi('chi');
  for (const p of [an, binh, chi]) await p.tai();
  let r = await an.hoi('friends');
  const ma = r.result.toi.ma;
  dung(
    BB.docMa(ma) === ma &&
      BB.docMa(` ${BB.veMa(ma).toLowerCase()} `) === ma &&
      !r.result.ban.length &&
      !r.result.goiY.length,
    'trại mới có mã, danh bạ trống',
    r,
  );
  dung((await an.hoi('friends')).result.toi.ma === ma, 'mã trại không đổi');
  dung(
    (await binh.hoi('visit', { hostUid: 'an' })).code === 'NOT_FOUND' &&
      (await binh.hoi('befriend', { hostUid: 'an' })).code === 'NOT_FOUND',
    'chưa quen thì không sang được và không xin bừa được',
  );
  dung(
    (await binh.hoi('befriend', { code: 'AAAAAA' })).code === 'NO_CODE' &&
      (await binh.hoi('befriend', { code: 'O0I1' })).code === 'NO_CODE' &&
      (await an.hoi('befriend', { code: ma })).code === 'SELF',
    'mã sai',
  );
  r = await binh.hoi('befriend', { code: BB.veMa(ma) });
  dung(r.result?.ok && r.result.ten === 'An', 'gửi lời bằng mã', r);
  await binh.hoi('befriend', { code: ma });
  let t = await an.tai();
  dung(
    t.g.length === 1 && t.g[0].viec === 'xin' && t.g[0].ten === 'Bình <b>' && /kết bạn/.test(BB.loiGiup(t.g[0])),
    'chủ trại nhận đúng một lời',
    t,
  );
  r = await an.hoi('friends');
  dung(r.result.xin.length === 1 && r.result.xin[0].uid === 'binh' && !r.result.ban.length, 'lời đang chờ', r);
  dung((await binh.hoi('visit', { hostUid: 'an' })).code === 'NOT_FOUND', 'chưa nhận lời thì chưa sang được');
  dung((await an.hoi('answer', { hostUid: 'chi', ok: true })).code === 'NOT_FOUND', 'tự nhận người chưa xin');
  await an.hoi('answer', { hostUid: 'binh', ok: true });
  r = await binh.hoi('visit', { hostUid: 'an' });
  dung(
    r.result?.ban.quen && r.result.trai && !/"xu"|"bag"|"nhom"|"ban":|"thu"/.test(JSON.stringify(r.result.trai)),
    'nhận lời rồi thì sang được, không lộ kho',
    r.code,
  );
  t = await binh.tai();
  dung(t.g[0]?.viec === 'nhan', 'người xin được báo', t);
  {
    const h = kho.D.get('chi');
    await binh.hoi('befriend', { code: (await chi.hoi('friends')).result.toi.ma });
    dung(h !== undefined && kho.D.get('chi').thu.length === 1, 'lời kết bạn nằm chờ');
    await chi.hoi('answer', { hostUid: 'binh', ok: false });
    dung(!(await chi.tai()).g.length, 'trả lời rồi thì thư ngỏ lời không hiện lại');
  }
  dung(
    (await an.hoi('friends')).result.ban[0].uid === 'binh' && (await binh.hoi('friends')).result.ban[0].uid === 'an',
    'hai bên có tên nhau',
  );
  /* tưới giùm, dấu khách, cảm ơn */
  gio += H;
  /* bí đất khô chín sau 100 phút: ghé lúc 1 giờ thì còn đang lớn */
  r = await binh.hoi('help', {
    hostUid: 'an',
    viec: 'tuoi',
    luong: [2, 3],
  });
  dung(r.result?.ok, 'bạn thật tưới giùm', r);
  await binh.hoi('help', { hostUid: 'an', viec: 'thiep', thiep: 'hoa' });
  t = await an.tai();
  dung(
    t.g.length === 2 && t.g[0].uid === 'binh' && t.g[0].n === 2 && an.s.plots[2].wet > 0.9,
    'chủ trại nhận nước và thiệp',
    t,
  );
  const dau = BB.dauKhach(an.s, gio);
  dung(dau.length === 2 && dau[0].o === 2 && dau[1].thiep === 'hoa', 'dấu khách nằm trong sân', dau);
  dung(BB.dsCamOn(an.s, gio).join() === 'binh', 'biết ai chưa được cảm ơn');
  r = await an.hoi('thank', { uids: ['binh', 'binh', 'chi', 'nhom:x', 7] });
  dung(r.result?.gui === 1, 'một chạm cảm ơn, chỉ người đã ghé', r);
  BB.daCamOn(an.s, 'binh');
  dung(!BB.dsCamOn(an.s, gio).length && !BB.dauKhach(an.s, gio).length, 'cảm ơn rồi thì dấu khách được cất');
  dung((await an.hoi('thank', { uids: ['binh'] })).result.gui === 0, 'mỗi lần ghé một lời cảm ơn');
  t = await binh.tai();
  dung(t.g.length === 1 && t.g[0].viec === 'camon' && t.g[0].ten === 'An', 'người giúp nhận lời cảm ơn', t);
  await an.luu();
  await binh.luu();
  dung(!bao.length, 'chơi thật mà bị nghi', bao);
  dung(!BB.dauKhach(an.s, gio + 3 * D).length, 'dấu khách không nằm mãi');
  await an.hoi('unfriend', { hostUid: 'binh' });
  dung(
    (await binh.hoi('visit', { hostUid: 'an' })).code === 'NOT_FOUND' && !(await binh.hoi('friends')).result.ban.length,
    'thôi kết bạn thì hai bên cùng thôi',
  );
  /* mở cửa cho người cùng nhà */
  dung((await chi.hoi('visit', { hostUid: 'an' })).code === 'NOT_FOUND', 'cùng nhà mà cửa đóng');
  await an.hoi('door', { open: true });
  r = await chi.hoi('friends');
  dung(
    r.result.goiY.map((x) => x.uid).join() === 'an' && !(await binh.hoi('friends')).result.goiY.length,
    'chỉ người cùng nhà thấy trại mở cửa',
    r,
  );
  r = await chi.hoi('visit', { hostUid: 'an' });
  dung(r.result && !r.result.ban.quen && !r.result.ban.daXin, 'cùng nhà sang chơi được', r.code);
  await chi.hoi('befriend', { hostUid: 'an' });
  dung((await chi.hoi('visit', { hostUid: 'an' })).result.ban.daXin, 'biết là đã ngỏ lời');
  await an.hoi('answer', { hostUid: 'chi', ok: false });
  await chi.hoi('befriend', { hostUid: 'an' });
  dung(!(await an.hoi('friends')).result.xin.length, 'từ chối rồi thì một tháng không bị xin lại');
  gio += 31 * D;
  await an.tai();
  await chi.hoi('befriend', { hostUid: 'an' });
  dung((await an.hoi('friends')).result.xin.length === 1, 'tháng sau xin lại được');
  await an.hoi('door', { open: false });
  dung(
    (await chi.hoi('visit', { hostUid: 'an' })).code === 'NOT_FOUND' && !(await chi.hoi('friends')).result.goiY.length,
    'đóng cửa có hiệu lực ngay',
  );
  await an.hoi('door', { open: true });
  gio += 20 * D;
  dung(!(await chi.hoi('friends')).result.goiY.length, 'trại bỏ lâu không được gợi ý');
  await an.tai();
  dung((await chi.hoi('friends')).result.goiY.length === 1, 'chủ trại mở game lại thì lại được gợi ý');
  for (let i = 0; i < GIOI.saiMa + 3; i++) r = await binh.hoi('befriend', { code: 'ZZZZZZ' });
  dung(r.code === 'LIMIT', 'dò mã thì bị chặn', r);
  for (const x of ['__proto__', 'cua:Gryffindor', `ma:${ma}`, '', null, {}])
    dung(
      (await binh.hoi('visit', { hostUid: x })).code === 'NOT_FOUND' &&
        (await binh.hoi('befriend', { hostUid: x })).error &&
        (await binh.hoi('help', { hostUid: x, viec: 'tuoi', luong: [0] })).error,
      `mã lạ ${x}`,
    );
}

/* nhóm giúp làng: bốn người, góp tới xong, ai góp cũng có quà */
{
  gio = Date.UTC(2026, 11, 27, 3);
  const { M, kho, bao, nguoi } = dungMay(),
    P = ['an', 'binh', 'chi', 'dung'].map((u) => nguoi(u)),
    [an, binh, chi, dung_] = P;
  for (const p of P) await p.tai();
  kho.D.get('an').ban = ['binh', 'chi'];
  kho.D.get('binh').ban = ['an'];
  kho.D.get('chi').ban = ['an'];
  let r = await an.lang('xem');
  dung(r.result.nhom === null && !r.result.ds.length, 'chưa có nhóm', r);
  r = await an.lang('lap', { ten: 3, moi: false });
  const id = r.result.nhom.id;
  dung(
    r.result.nhom.ten === 3 && r.result.nhom.nguoi.length === 1 && !r.result.nhom.don,
    'lập nhóm, một mình thì chưa có đơn',
    r,
  );
  r = await binh.lang('xem');
  dung(r.result.ds.length === 1 && r.result.ds[0].ban[0].ten === 'An', 'thấy nhóm của bạn mình', r);
  dung((await dung_.lang('vao', { nhom: id })).code === 'NOT_FOUND', 'người lạ không tự vào nhóm riêng');
  r = await binh.lang('vao', { nhom: id });
  dung(r.result.nhom.nguoi.length === 2 && r.result.nhom.don, 'hai người là có đơn', r);
  await chi.lang('vao', { nhom: id });
  dung((await dung_.lang('ghep')).result.nhom.id !== id, 'ghép không đưa vào nhóm riêng');
  await dung_.lang('roi');
  await an.lang('mo', { moi: true });
  r = await dung_.lang('vao', { nhom: id });
  dung(r.result?.nhom.nguoi.length === 4, 'mở nhóm thì người lạ vào được', r);
  dung((await dung_.hoi('visit', { hostUid: 'an' })).result, 'cùng nhóm thì sang thăm được');
  const don = r.result.nhom.don,
    xu = an.s.xu,
    lua = an.s.bag.lua;
  dung(don.need.lua === 16 && don.con.lua === 16, 'đơn tính theo số người lúc nhận', don);
  /* góp: trừ đúng kho, gửi lại không trừ hai lần */
  const c = N.deRieng(an.s, 'lua', 10, don.tuan, 'gop-an-000001');
  dung(
    an.s.bag.lua === lua - 10 && c.n === 10 && !N.deRieng(an.s, 'banh', 1, don.tuan, 'gop-an-000002'),
    'để riêng từng phần một',
  );
  dung((await an.lang('gop', { ma: c.id })).code === 'NOT_SAVED', 'chưa lưu thì máy chủ không nhận');
  await an.luu();
  r = await an.lang('gop', { ma: c.id });
  dung(r.result?.nhan === 10 && r.result.nhom.don.gop.lua === 10, 'góp mười bó lúa', r);
  r = await an.lang('gop', { ma: c.id });
  dung(r.result?.nhan === 10 && r.result.nhom.don.gop.lua === 10, 'gửi lại cùng mã thì không cộng thêm', r);
  await an.luu();
  dung(!bao.length, 'mất mạng giữa chừng mà bị nghi', bao);
  N.chotRieng(an.s, r.result.nhan);
  await an.luu();
  dung(an.s.nhom.gop.lua === 10 && !an.s.nhom.cho && !bao.length, 'ghi sổ hàng đã góp', bao);
  {
    const kx = structuredClone(kho.D.get('an'));
    an.s.bag.lua += 10;
    an.s.nhom.gop.lua = 0;
    await an.hoi('save', { save: an.goi() });
    dung(
      bao.some(([u, l]) => u === 'an' && (l.includes('nhom') || l.includes('di-lui'))),
      'góp rồi lấy lại hàng thì bị bắt',
      bao,
    );
    kho.D.set('an', kx);
    an.s.bag.lua -= 10;
    an.s.nhom.gop.lua = 10;
    bao.length = 0;
  }
  {
    const kx = structuredClone(kho.D.get('binh')),
      s = structuredClone(binh.s);
    binh.s.nhom = { n: 1, qua: { leutrai: 1 }, gop: {} };
    binh.s.co.leutrai = (binh.s.co.leutrai ?? 0) + 1;
    await binh.hoi('save', { save: binh.goi() });
    dung(
      bao.some(([u, l]) => u === 'binh' && l.includes('nhom')),
      'tự ghi quà nhóm thì bị bắt',
      bao,
    );
    kho.D.set('binh', kx);
    binh.s = s;
    bao.length = 0;
  }
  /* chi góp rồi rời nhóm; bốn ổ bánh mới đủ GOP_IT công theo bảng giá cân lại 2027-01-01 (một ổ nay ba công) */
  await chi.gop('banh', Math.ceil(N.GOP_IT / N.CONG.banh));
  r = await chi.lang('roi');
  dung(r.result.nhom === null && kho.D.get('chi').nhomCu.length === 1, 'rời nhóm', r);
  /* một người không ôm hết được */
  for (let i = 0; i < 40; i++) {
    const v = (await an.lang('xem')).result.nhom.don,
      g = Object.keys(v.con).find((k) => v.con[k]);
    if (!g) break;
    await an.gop(g, 99);
  }
  r = await an.lang('xem');
  dung(
    !r.result.nhom.don.xong && r.result.nhom.don.du && r.result.nhom.nguoi.find((x) => x.toi).phan <= 0.5,
    'một người không ôm hết đơn',
    r.result.nhom.nguoi,
  );
  for (let i = 0; i < 80 && !(await binh.lang('xem')).result.nhom.don.xong; i++)
    for (const p of [binh, dung_]) {
      const v = (await p.lang('xem')).result.nhom.don,
        g = Object.keys(v.con).find((k) => v.con[k]);
      if (g && !v.xong) await p.gop(g, 5);
    }
  r = await binh.lang('xem');
  dung(r.result.nhom.don.xong && r.result.nhom.xong === 1, 'cả nhóm góp xong đơn', r.result.nhom.don);
  {
    const w = r.result.nhom.don,
      g = Object.keys(w.con).find((x) => w.con[x]);
    if (g) await binh.gop(g, 99);
  }
  await an.lang('xem');
  const [k, sl] = N.NHOM[r.result.nhom.don.i].tang;
  await chi.tai();
  for (const p of [an, binh, chi]) {
    await p.luu();
    dung(p.s.nhom.n === 1 && p.s.nhom.qua[k] === sl && p.s.co[k] >= sl, `${p.uid} có quà`, p.s.nhom);
  }
  dung(an.s.xu === xu, 'không ai được Sickle');
  await an.tai();
  dung(an.s.nhom.n === 1, 'quà chỉ trao một lần');
  /* phú vào sau khi đơn đã xong: góp nốt phần tối thiểu là vẫn có quà */
  const phu = nguoi('phu', false);
  await phu.tai();
  await phu.lang('vao', { nhom: id });
  r = await phu.lang('xem');
  const g1 = Object.keys(r.result.nhom.don.con).find((x) => r.result.nhom.don.con[x] && R.coMon(phu.s, x));
  dung(!!g1, 'tới muộn vẫn góp được', r.result.nhom.don.con);
  await phu.gop(g1, 99);
  await phu.lang('xem');
  await phu.luu();
  dung(
    phu.s.nhom.n === 1 && !(await phu.lang('xem')).result.nhom.don.con[g1],
    'tới muộn góp đủ phần thì có quà, rồi thôi',
    phu.s.nhom,
  );
  dung(!bao.length, 'chơi thật mà bị nghi', bao);
  /* sang tuần: đơn mới, tuần đầy bỏ dở vẫn có hoa */
  gio += 7 * D;
  for (const p of [an, binh, dung_, phu]) {
    p.s.luc = gio - 1000;
    await p.tai();
    await p.luu();
  }
  r = await an.lang('xem');
  dung(
    r.result.nhom.don.i === 1 && !r.result.nhom.don.xong && !Object.keys(r.result.nhom.don.gop).length,
    'tuần sau có đơn mới',
    r.result.nhom.don,
  );
  const hoa = an.s.nhom.qua.hoa ?? 0;
  await an.gop('sua', 5);
  gio += 7 * D;
  await an.tai();
  await an.luu();
  dung((an.s.nhom.qua.hoa ?? 0) === hoa + 2 && an.s.nhom.n === 1, 'đơn bỏ dở vẫn có hai khóm hoa', an.s.nhom);
  dung(!bao.filter(([, l]) => l.includes('nhom')).length, 'sang tuần mà bị nghi', bao);
  dung(coAo({ nhom: { n: 2 } }, 'm', 'h2') && !coAo({ nhom: { n: 1 } }, 'm', 'h2'), 'hai đơn thì có màu sơn');
}

/* ghép nhóm, đầy nhóm, người vắng nhường chỗ, đổi nhóm trong tuần không được hai phần quà */
{
  gio = Date.UTC(2026, 11, 27, 3);
  const { kho, nguoi } = dungMay(),
    P = Object.keys(HO).map((u) => nguoi(u));
  for (const p of P) await p.tai();
  let r;
  for (const p of P.slice(0, 6)) r = await p.lang('ghep');
  const id = r.result.nhom.id;
  dung(r.result.nhom.nguoi.length === 6, 'sáu người được ghép chung', r.result.nhom.nguoi.length);
  r = await P[6].lang('ghep');
  dung(r.result.nhom.id !== id && r.result.nhom.nguoi.length === 1, 'nhóm đầy thì lập nhóm mới', r);
  dung((await P[7].lang('vao', { nhom: id })).error, 'không chen vào nhóm đầy');
  gio += 15 * D;
  for (const p of P.slice(1)) {
    p.s.luc = gio - 1000;
    await p.tai();
  }
  await P[1].lang('mo', { moi: true });
  r = await P[7].lang('vao', { nhom: id });
  dung(
    r.result?.nhom.nguoi.length === 6 && !r.result.nhom.nguoi.some((x) => x.uid === 'an'),
    'người vắng hai tuần nhường chỗ',
    r,
  );
  await P[0].tai();
  r = await P[0].lang('xem');
  dung(r.result.nhom === null && r.result.matCho === 1, 'người mất chỗ được báo', r);
  const lamXong = async (L) => {
    for (let i = 0; i < 90; i++) {
      for (const p of L) {
        const v = (await p.lang('xem')).result.nhom.don;
        if (v.xong) {
          for (const q of L) {
            const w = (await q.lang('xem')).result.nhom.don,
              g = Object.keys(w.con).find((x) => w.con[x]);
            if (g) await q.gop(g, 99);
            await q.lang('xem');
          }
          return true;
        }
        const g = Object.keys(v.con).filter((x) => v.con[x])[
          i % Math.max(1, Object.values(v.con).filter(Boolean).length)
        ];
        if (g) {
          for (const k in p.s.bag) p.s.bag[k] = Math.max(p.s.bag[k], 200);
          await p.gop(g, 12);
        }
      }
    }
    return false;
  };
  const [, b, c, d, e, f] = P;
  for (const p of [b, c, d, e, f, P[7]]) await p.luu();
  dung(await lamXong([b, c, d, e, f, P[7]]), 'nhóm sáu người làm xong đơn');
  const n1 = b.s.nhom.n;
  dung(n1 >= 1, 'có quà');
  await b.lang('roi');
  await P[0].lang('lap', { ten: 1, moi: true });
  await P[0].luu();
  await b.lang('vao', { nhom: (await P[0].lang('xem')).result.nhom.id });
  await P[6].lang('xem');
  dung(await lamXong([P[0], b]), 'nhóm hai người cũng làm xong đơn');
  await b.tai();
  dung(b.s.nhom.n === n1 && P[0].s.nhom.n === 1, 'đổi nhóm trong tuần không được hai phần quà', [
    b.s.nhom.n,
    n1,
    P[0].s.nhom.n,
  ]);
}

/* khuôn kho Firestore: đọc ngoài giao dịch, chỉ ghi tài liệu có đổi */
{
  const D = new Map([['a', { x: 1 }]]),
    ghi = [],
    ref = (id) => ({ id }),
    snap = (r) => ({ data: () => structuredClone(D.get(r.id)) }),
    db = {
      collection: () => ({ doc: ref }),
      getAll: async (...L) => L.map(snap),
      runTransaction: (f) =>
        f({
          getAll: async (...L) => L.map(snap),
          set: (r, v) => {
            ghi.push(r.id);
            D.set(r.id, v);
          },
        }),
    },
    F = khoFirestore(db);
  dung((await F.doc(['a', 'b', 'a'])).size === 2 && (await F.doc([])).size === 0, 'đọc nhiều tài liệu');
  await F.giaoDich(['a', 'b'], async (M) => {
    M.get('b').y = 2;
  });
  dung(ghi.join() === 'b' && D.get('b').y === 2, 'chỉ ghi chỗ đổi', ghi);
  gio = Date.UTC(2026, 11, 27, 3);
  D.clear();
  const kho = { D, ...khoFirestore(db) },
    { M, nguoi } = dungMay(kho),
    a = nguoi('an'),
    b = nguoi('binh');
  await a.tai();
  await b.tai();
  const ma = (await a.hoi('friends')).result.toi.ma;
  await b.hoi('befriend', { code: ma });
  await a.hoi('answer', { hostUid: 'binh', ok: true });
  const id = (await a.lang('lap', { ten: 0 })).result.nhom.id;
  await b.lang('vao', { nhom: id });
  const r = await b.gop('lua', 5);
  dung(r.result?.nhan === 5 && !!M, 'cả chuỗi chạy trên khuôn Firestore', r);
}
console.log(sai ? `${sai} chỗ sai trên ${dem}` : `đúng cả ${dem}`);
process.exit(sai ? 1 : 0);
