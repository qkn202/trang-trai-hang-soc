// node luat.mjs : trại ban đầu không có ô chồng nhau, mua bán lại đúng giá, đồ quan trọng không bán được.
// kiểm luật: chỗ đặt ban đầu không chồng nhau, mua bán đủ giá, chơi hết chương
import * as R from '../src/rules.js';
import { landOk, cells } from '../src/dat.js';
const s = R.newGame(3),
  seen = new Map();
let bad = 0;
for (const ref of R.refs(s)) {
  const k = R.kindOf(s, ref),
    o = R.boxOf(s, ref);
  for (const [i, j] of cells(R.ITEMS[k], o)) {
    const q = `${i},${j}`;
    if (seen.has(q) || !landOk(i, j)) {
      bad++;
      console.log('chồng/đất xấu', k, q, seen.get(q) ?? 'đất');
    }
    seen.set(q, k);
  }
}
console.log('ô lỗi ban đầu', bad);
s.xu = 500;
const a = JSON.stringify(s.xu);
for (const k of Object.keys(R.ITEMS).filter((k) => !R.ITEMS[k].nha && !R.ITEMS[k].ky && !R.NHA_MUA.includes(k))) {
  let o = null;
  for (let j = 9; j > -8 && !o; j--)
    for (let i = 3; i < 12; i++)
      if (R.canPut(s, k, { i, j, r: 0 })) {
        o = { i, j, r: 0 };
        break;
      }
  const x0 = s.xu,
    ref = R.buyItem(s, k, o),
    paid = x0 - s.xu,
    back = R.removeItem(s, ref);
  console.log(k, 'mua', paid, 'bán', back, s.xu === x0 ? 'ok' : 'SAI');
}
{
  /* nhà có khóa cấp: đủ tiền mà thiếu cấp thì không bán, đủ cấp thì mua và bán lại đúng giá, không mua được căn thứ
     hai */
  const K = await import('../src/cap.js'),
    M = R.NHA_MUA;
  if (M.length !== 5 || M.some((k) => !(R.ITEMS[k].cap > 1))) console.log('nhà có khóa cấp: SAI', M.length);
  for (const k of M) {
    const q = R.newGame(3);
    q.xu = 200_000;
    q.khu = Object.keys(K.DAT_MO);
    let o = null;
    for (let j = 13; j > -20 && !o; j--)
      for (let i = -20; i < 20 && !o; i++) if (R.canPut(q, k, { i, j, r: 0 })) o = { i, j, r: 0 };
    const chan = R.buyItem(q, k, o) === null && q.xu === 200_000;
    q.dem ??= {};
    q.dem.don ??= 0;
    while (K.capTrai(q) < R.ITEMS[k].cap) q.dem.don += 25;
    const ref = R.buyItem(q, k, o),
      paid = 200_000 - q.xu;
    let o2 = null;
    for (let j = 13; j > -20 && !o2; j--)
      for (let i = -20; i < 20 && !o2; i++) if (R.canPut(q, k, { i, j, r: 0 })) o2 = { i, j, r: 0 };
    const hai = o2 && R.buyItem(q, k, o2) === null,
      back = ref && R.removeItem(q, ref);
    console.log(
      k,
      `cấp ${R.ITEMS[k].cap} mua`,
      paid,
      'bán',
      back,
      chan && hai && ref && paid === R.ITEMS[k].gia && back === paid && q.xu === 200_000 ? 'ok' : 'SAI',
    );
  }
}
for (const k of Object.keys(R.ITEMS).filter((k) => R.ITEMS[k].ky)) {
  let o = null;
  for (let j = 9; j > -8 && !o; j--)
    for (let i = 3; i < 12; i++)
      if (R.canPut(s, k, { i, j, r: 0 })) {
        o = { i, j, r: 0 };
        break;
      }
  const khong = R.buyItem(s, k, o) === null;
  s.co[k] = 1;
  const x0 = s.xu,
    ref = R.buyItem(s, k, o);
  R.removeItem(s, ref);
  console.log(k, 'món kỷ niệm: không mua được', khong, s.co[k] === 1 && s.xu === x0 && khong ? 'ok' : 'SAI');
}
console.log('không bán nhà', R.removeItem(s, { do: 0 }), 'không bán luống có cây', R.removeItem(s, { luong: 2 }));

/* Việc 10: quà chọn trong ngày, màu theo cấp, hội mùa mới, bác Molly ươm hoa, mốc giống lạ */
{
  const { QUAY_TRANG, chonQuaNgay, coQuaNgay, homNay, quaNgay, soXong } = await import('../src/homnay.js');
  const { MAU, tuNhuom, aoHop, capAo, coAo, giaAo, macAo, mauTheoCap, muaAo, tienAo } = await import('../src/ao.js');
  const { capTrai, nhanCap, quaCap } = await import('../src/cap.js');
  const { GIONG, MOC_GIONG, ghiGiong, giongGan, tangGiong, tangPhan } = await import('../src/laigiong.js');
  let sai = 0;
  const ok = (ten, dk, them = '') => {
    if (!dk) {
      sai++;
      console.log('SAI', ten, them);
    }
  };
  const traiSau = (story = R.STORY.length) => {
    const q = R.newGame(9);
    q.gap = true;
    while (q.story < story) {
      const o = q.order;
      for (const [k, n] of Object.entries(o.need ?? {})) q.bag[k] += n;
      if (o.viec) q.viec = o.viec[1];
      R.deliver(q);
    }
    for (const k in q.bag) if (k === 'phan' || R.coMon(q, k)) q.bag[k] = 20;
    return q;
  };
  /* A. Quà của ba việc: chọn 1 lần, hết quãng tự nhận món bày sân, phấn không vượt. Nhịp nhanh giữ danh sách trọn
     một mùa. */
  {
    const som = traiSau(R.CHUONG1);
    ok(
      'vừa vào chương hai thì chưa có ba việc',
      homNay(som) === null && R.sangNay(som) === null && R.hoiNay(som) === null && !R.coCan(som),
    );
    const a = traiSau(R.MO_DAN.homnay);
    homNay(a);
    ok('chưa mở lai giống thì bảng quà chỉ có 2 thẻ', quaNgay(a).length === 2 && quaNgay(a).every((q) => !q.giong));
    const b = traiSau();
    b.lai = { phan: { 'bi-trang': 2 }, co: [], chon: {}, moc: 0 };
    const h = homNay(b);
    ok('chưa đủ ba việc thì chưa được chọn quà', !coQuaNgay(b) && chonQuaNgay(b, 0) === null);
    h.L = ['lon', 'qua', 'lon'];
    b.sang.lon = null;
    b.sang.qua = null;
    ok('đơn lớn quá hẹn bay mất thì không tính là xong', soXong(b) === 0);
    h.ok = ['lon', 'qua'];
    ok(
      'đủ ba việc và đã mở lai giống thì có 3 thẻ, ưu tiên giống gần xong',
      coQuaNgay(b) && quaNgay(b).length === 3 && quaNgay(b)[0].giong === 'bi-trang',
    );
    const x0 = b.xu,
      r1 = chonQuaNgay(b, 0);
    ok(
      'chọn phấn giống lạ cộng đúng 1, không vượt trần, không cho Sickle',
      r1?.giong === 'bi-trang' && b.lai.phan['bi-trang'] === 3 && b.xu === x0,
    );
    ok(
      'quà ngày chỉ nhận đúng một lần',
      !coQuaNgay(b) && chonQuaNgay(b, 0) === null && chonQuaNgay(b, 1) === null && chonQuaNgay(b, 2) === null,
    );
    ok('phấn đã đầy thì không cộng vượt số cần', tangPhan(b, 'bi-trang') === null && b.lai.phan['bi-trang'] === 3);
    const du16 = traiSau();
    du16.lai = { phan: {}, co: Object.keys(GIONG), chon: {}, moc: 5 };
    ok('đủ 16 giống thì không còn thẻ phấn', giongGan(du16) === null && quaNgay(du16).every((q) => !q.giong));
    /* xoay vòng 7 đồ trang trí của ngày, vào s.co không bán lại được */
    for (let d = 0; d < QUAY_TRANG.length; d++) {
      const q = traiSau();
      q.day = 9 + 4 * d;
      const hn = homNay(q);
      hn.L = ['lon', 'qua', 'lon'];
      hn.ok = ['lon', 'qua'];
      const [mon, sl] = QUAY_TRANG[q.day % QUAY_TRANG.length],
        c0 = q.co[mon] ?? 0,
        xu = q.xu,
        ch = chonQuaNgay(q, 1);
      ok(`xoay vòng đồ ngày ${d}: ${mon}`, ch?.mon === mon && q.co[mon] === c0 + sl && q.xu === xu);
    }
    /* hết mùa mà chưa chọn thì tự nhận món bày sân; chưa xong đủ 3 việc thì không tự cộng */
    const q1 = traiSau();
    const h1 = homNay(q1);
    h1.L = ['lon', 'qua', 'lon'];
    h1.ok = ['lon', 'qua'];
    soXong(q1);
    const p0 = q1.bag.phan,
      [m1, n1] = QUAY_TRANG[h1.ngay % QUAY_TRANG.length],
      g1 = q1.co[m1] ?? 0;
    q1.day += 1;
    ok(
      'sang ngày trong cùng một mùa thì danh sách giữ nguyên, việc xong vẫn là xong',
      homNay(q1) === h1 && soXong(q1) === 3,
    );
    q1.day += R.SEASON_DAYS - 1;
    homNay(q1);
    ok(
      'hết mùa mà chưa chọn thì tự nhận món bày sân, không phải phân',
      q1.bag.phan === p0 && q1.co[m1] === g1 + n1 && (q1.dem?.homnay ?? 0) === 1,
    );
    const q2 = traiSau();
    homNay(q2);
    const p2 = q2.bag.phan;
    q2.day += R.SEASON_DAYS;
    homNay(q2);
    ok('chưa đủ ba việc thì qua ngày không tự nhận', q2.bag.phan === p2 && !q2.dem?.homnay);
  }
  /* A2. Quà không dồn thành phân: đếm trên chính các bảng quà */
  {
    const { CHUYEN } = await import('../src/chuyenngay.js'),
      { MOC_ANH } = await import('../src/albumanh.js'),
      { MOC_BAN } = await import('../src/banbe.js');
    ok(
      'giỏ hội, sạp làng và quà cấp không có phân',
      !/phan/.test(JSON.stringify([R.QUA_GIO, R.SAP])) &&
        Array.from({ length: 118 }, (_, i) => quaCap(i + 2)).every(
          (q) => !q.phan && (q.mau || q.mon || q.lua || q.dau || Object.keys(q).length),
        ),
    );
    const n = CHUYEN.filter((c) => c.qua?.phan).length;
    ok('chuyện nhà: chưa tới một phần mười mẩu tặng phân', n > 0 && n < CHUYEN.length / 10, `${n}/${CHUYEN.length}`);
    ok(
      'mốc album và bạn bè nhiều nhất hai mốc phân',
      [...MOC_ANH, ...MOC_BAN].filter(([, q]) => q.bag?.phan).length <= 2,
    );
    const s = traiSau();
    s.bag.phan = R.DU_PHAN;
    homNay(s).ok = [...homNay(s).L];
    ok('kho đủ phân thì ba việc không đưa thêm phân', soXong(s) === 3 && quaNgay(s).every((q) => !q.phan));
    s.bag.phan = 1;
    ok(
      'kho cạn phân thì vẫn chọn được phân',
      quaNgay(s).some((q) => q.phan),
    );
  }
  /* B. Màu nhà theo cấp */
  {
    const ds = Object.entries(MAU).flatMap(([l, M]) =>
      Object.entries(M)
        .filter(([, v]) => v[3])
        .map(([id, v]) => [l, id, v[3], v[1]]),
    );
    ok(
      'đúng 15 màu mới theo cấp (5 mái, 5 tường, 5 khung)',
      ds.length === 15 && ['m', 't', 'g'].every((l) => ds.filter(([x]) => x === l).length === 5),
    );
    ok(
      'màu theo cấp không bán bằng Sickle và mã màu không trùng',
      ds.every(([l, id]) => giaAo(l, id) === 0) &&
        ((L) => new Set(L).size === L.length)(
          Object.entries(MAU).flatMap(([l, M]) =>
            Object.entries(M)
              .filter(([id]) => !tuNhuom(l, id))
              .map(([, v]) => v[1].toLowerCase()),
          ),
        ) &&
        ((L) =>
          L.length >= 32 &&
          new Set(L).size === L.length &&
          L.every((id) => giaAo('m', id) === 0 && !muaAo({ xu: 1e6 }, 'nha', 'm', id)))(
          Object.keys(MAU.m).filter((id) => tuNhuom('m', id) && !id.startsWith('b-')),
        ),
    ); /* màu của bộ đồ (b-…) có bài riêng: khayxay.mjs */
    ok(
      'cấp 4, 9, 16, 21, 25 tặng màu mới, không kèm phân, cấp 21 tặng màu mái',
      [4, 9, 16, 21, 25].every((n) => quaCap(n).mau && !quaCap(n).phan) &&
        capAo('m', 'lasen') === 21 &&
        mauTheoCap(21)?.[1] === 'lasen',
    );
    const c = traiSau();
    c.xu = 50_000;
    c.capNhan = 20;
    ok(
      'chưa tới cấp 21 thì chưa có màu, không mua và không mặc được',
      !coAo(c, 'm', 'lasen') && !muaAo(c, 'nha', 'm', 'lasen') && !macAo(c, 'nha', 'm', 'lasen') && c.xu === 50_000,
    );
    c.dem ??= {};
    c.dem.don = 0;
    while (capTrai(c) < 21) c.dem.don += 10;
    const len = nhanCap(c);
    ok(
      'lên cấp 21 tự có màu từ capNhan, mặc được ngay, không ghi thêm vào ao.co',
      len.mau.some(([l, id]) => l === 'm' && id === 'lasen') &&
        coAo(c, 'm', 'lasen') &&
        macAo(c, 'nha', 'm', 'lasen') &&
        !c.ao?.co &&
        tienAo(c) === 0 &&
        aoHop(c) &&
        R.moTrai(structuredClone(c)).ao?.nha?.m === 'lasen',
    );
  }
  /* C. Hội mùa 5 giỏ mới */
  {
    const { lamTay } = await import('./may.mjs'),
      lamHet = (s) => {
        const x = s.xu,
          h = R.hoiNay(s);
        if (h?.viec?.[0] === 'gat') s.dem.lua = (s.dem.lua ?? 0) + h.viec[1];
        else for (let i = 0; i < 6; i++) lamTay(s);
        s.xu = x;
      }; // giỏ nhờ việc tay: làm cho đủ, không tính Sickle của thần lùn
    const T0 = Date.UTC(2026, 11, 25, 18),
      a = traiSau(8);
    a.hoi = { tuan: 0, buoc: 0, ngay: 0, hom: 0, xong: 0 };
    /* trại cũ mở hội từ chương hai, lúc chưa có lai giống */
    R.vaoNhipThat(a, T0);
    for (const k in a.bag) a.bag[k] = 50;
    a.bag.phan = 0;
    const x0 = a.xu,
      q = [];
    for (let i = 0; i < 5; i++) {
      if (i) R.denGio(a, T0 + i * 86_400_000);
      lamHet(a);
      q.push(R.giaoGio(a));
    }
    ok(
      'hội khi chưa mở lai: giỏ 1 và 4 trả khóm hoa thay phấn, giỏ 3 trả 2 bồn hoa, không giỏ nào trả phân hay Sickle',
      q.length === 5 &&
        q[0]?.qua.co?.hoa === 2 &&
        q[1]?.qua.lua === 3 &&
        q[1]?.qua.co?.hoa === 2 &&
        q[2]?.qua.co?.bon === 2 &&
        q[3]?.qua.dau === 3 &&
        q[3]?.qua.co?.hoa === 2 &&
        q.every((g) => !g?.qua.phan) &&
        a.bag.phan === 0 &&
        !!q[4]?.mon &&
        (a.co.bon ?? 0) >= 2 &&
        a.xu === x0,
    );
    const b = traiSau();
    R.vaoNhipThat(b, T0);
    for (const k in b.bag) b.bag[k] = 50;
    b.lai = { phan: { 'lua-tim': 2 }, co: [], chon: {}, moc: 0 };
    const r1 = R.giaoGio(b);
    R.denGio(b, T0 + 86_400_000);
    lamHet(b);
    R.giaoGio(b);
    R.denGio(b, T0 + 2 * 86_400_000);
    lamHet(b);
    R.giaoGio(b);
    R.denGio(b, T0 + 3 * 86_400_000);
    lamHet(b);
    const r4 = R.giaoGio(b);
    ok(
      'hội khi đã mở lai: giỏ 1 và 4 cho phấn giống lạ',
      r1?.qua.giong === 'lua-tim' &&
        b.lai.phan['lua-tim'] === 3 &&
        !!r4?.qua.giong &&
        r4.qua.giong !== 'lua-tim' &&
        b.lai.phan[r4.qua.giong] === 1,
    );
  }
  /* D. Bác Molly ươm hoa: tối đa 3 lần mỗi ngày */
  {
    const u = traiSau();
    u.bag.phan = 20;
    const b0 = u.co.bon ?? 0,
      x0 = u.xu;
    ok(
      'ươm hoa đổi 3 lần được 3 bồn hoa, tốn 12 phân, lần thứ 4 trong ngày bị chặn',
      R.uomHoa(u) &&
        R.uomHoa(u) &&
        R.uomHoa(u) &&
        !R.uomHoa(u) &&
        u.bag.phan === 8 &&
        u.co.bon === b0 + 3 &&
        u.xu === x0 &&
        R.conUom(u) === 0,
    );
    u.day += 1;
    ok(
      'sang ngày mới lại ươm được, thiếu phân thì chặn',
      R.conUom(u) === 3 && R.uomHoa(u) && R.uomHoa(u) && !R.uomHoa(u) && u.bag.phan === 0,
    );
  }
  /* E. Mốc giống lạ mới */
  {
    const m = traiSau(),
      ids = Object.keys(GIONG);
    m.khu = ['ao', 'doi', 'sau', 'rung'];
    m.lai = { phan: {}, co: [], chon: {}, moc: 0 };
    for (const id of ids) {
      m.lai.phan[id] = GIONG[id][4];
      m.plots[0].crop = null;
      ghiGiong(m, 0, id);
    }
    ok(
      'mốc giống 2, 4, 8, 12, 16 tặng đúng món vào s.co',
      MOC_GIONG.length === 5 &&
        tangGiong(m, 'hoa') === 3 &&
        tangGiong(m, 'kehat') === 1 &&
        tangGiong(m, 'boncham') === 1 &&
        tangGiong(m, 'bunhinhoa') === 1 &&
        tangGiong(m, 'xichdu') === 1 &&
        m.co.xichdu >= 1 &&
        m.co.boncham >= 1,
    );
  }
  console.log('Việc 10 (luật):', sai ? `${sai} SAI` : 'ok');
  if (sai) process.exit(1);
}

/* Việc 11: chậu giống lạ, ươm vào chậu (3 phân, tối đa 2 chậu), 16 câu đố */
{
  const { CAU_DO, CHAU_TOI_DA, GIONG, PHAN_CHAU, soChau, uomChau } = await import('../src/laigiong.js');
  let sai = 0;
  const ok = (ten, dk, them = '') => {
    if (!dk) {
      sai++;
      console.log('SAI', ten, them);
    }
  };
  const ids = Object.keys(GIONG),
    chauKeys = Object.keys(R.ITEMS).filter((k) => k.startsWith('chau_'));
  ok(
    'đúng 16 món chậu giống lạ trong ITEMS (1x1, gia 0, ky chau)',
    chauKeys.length === 16 &&
      ids.every((id) => {
        const it = R.ITEMS[`chau_${id}`],
          ten = GIONG[id][2];
        return (
          it &&
          it.w === 1 &&
          it.d === 1 &&
          it.gia === 0 &&
          it.ky === 'chau' &&
          it.vi === `Chậu ${ten.replace(/^./, (c) => c.toLowerCase())}`
        );
      }),
  );
  ok(
    'đủ 16 câu đố khớp mã giống',
    Object.keys(CAU_DO).length === 16 && ids.every((id) => typeof CAU_DO[id] === 'string' && CAU_DO[id].length > 20),
  );
  const q = R.newGame(11);
  q.story = R.STORY.length;
  q.bag.phan = 10;
  q.lai = { phan: {}, co: ['lua-tim'], chon: {}, moc: 0 };
  const x0 = q.xu;
  ok(
    'giống chưa có hoặc mã lạ thì không ươm được chậu',
    !uomChau(q, 'bi-trang') && !uomChau(q, 'la') && !uomChau(q, 'constructor') && q.bag.phan === 10,
  );
  ok(
    'ươm chậu thứ nhất trừ 3 phân, vào s.co, không đổi Sickle',
    PHAN_CHAU === 3 &&
      CHAU_TOI_DA === 2 &&
      uomChau(q, 'lua-tim') &&
      q.bag.phan === 7 &&
      q.co['chau_lua-tim'] === 1 &&
      soChau(q, 'lua-tim') === 1 &&
      q.xu === x0,
  );
  ok(
    'ươm chậu thứ hai được, chậu thứ ba bị chặn',
    uomChau(q, 'lua-tim') &&
      !uomChau(q, 'lua-tim') &&
      q.bag.phan === 4 &&
      q.co['chau_lua-tim'] === 2 &&
      soChau(q, 'lua-tim') === 2,
  );
  let o = null;
  for (let j = 9; j > -8 && !o; j--)
    for (let i = -8; i < 10 && !o; i++) if (R.canPut(q, 'chau_lua-tim', { i, j, r: 0 })) o = { i, j, r: 0 };
  const ref = R.buyItem(q, 'chau_lua-tim', o);
  ok(
    'đặt 1 chậu ra sân + 1 chậu trong kho vẫn tính đủ 2, không ươm thêm được',
    !!ref && q.co['chau_lua-tim'] === 1 && soChau(q, 'lua-tim') === 2 && !uomChau(q, 'lua-tim'),
  );
  const back = R.removeItem(q, ref);
  ok('cất chậu về kho không ra Sickle', back === 0 && q.co['chau_lua-tim'] === 2 && q.xu === x0);
  q.lai.co.push('bi-trang');
  q.bag.phan = 2;
  ok('thiếu phân (< 3) thì không ươm được', !uomChau(q, 'bi-trang') && q.bag.phan === 2 && soChau(q, 'bi-trang') === 0);
  console.log('Việc 11 (luật):', sai ? `${sai} SAI` : 'ok');
  if (sai) process.exit(1);
}
