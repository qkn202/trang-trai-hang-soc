// Lai cây, ba lớp ô, chiêu của lùn, bốn kiểu vua và địa hình của Vườn Thủ. node vuonlai.mjs luat: luật (không cần trình
// duyệt). node vuonlai.mjs suc: bảng sức từng cây lai. node vuonlai.mjs trang [390x844,...]: bấm thật trên bốn cỡ màn.
import '../tro/muc.js';
import '../tro/vuon-luat.js';
const { Tran, man, CAY, LAI, LUN, VUA, NUOC, COT, HANG, timLai, theCua, moLai } = globalThis.VuonLuat,
  hong = [],
  dung = (x, t) => {
    if (!x) hong.push(t);
  },
  che = process.argv[2] ?? 'luat';
const moi = (m = 24, o = {}, the = Object.keys(CAY)) => {
  const T = new Tran(
    { ...man(m), troi: 'nang', nuoc: false, da: [], bia: [], be: [], chieu: { ...man(150).chieu }, ...o },
    the,
  );
  T.nang = 1e5;
  T.cho = 1e9;
  return T;
};
const tha = (T, k, c, h) => {
    T.hoi[k] = 0;
    return T.trong(k, c, h);
  },
  chay = (T, s) => {
    for (let i = 0; i < s * 30; i++) T.buoc(1 / 30);
  },
  su = (T, k) => T.su.filter((e) => e.k === k);
/**
 * Trồng đúng theo công thức, tính cả công thức lồng nhau. Vỏ bí úp lên Hoa Gầm vì cây trong vỏ được nhận phép trước.
 */
const lam = (T, q, c, h) => {
  if (q.k === 'vo') {
    if (!T.cay(c, h)) tha(T, 'sam', c, h);
    tha(T, 'bi', c, h);
    return tha(T, q.them, c, h);
  }
  const g = LAI.find((x) => x.ma === q.tu);
  if (g) lam(T, g, c, h);
  else {
    tha(T, q.tu, c, h);
    for (let i = 1; i < (q.sao ?? 1); i++) tha(T, q.tu, c, h);
  }
  return tha(T, q.them, c, h);
};
const ra = (T, c, h) => {
  const p = T.cay(c, h),
    d = T.gai(c, h);
  return [
    p && timLai(p.k, p.he, p.sao)?.ma,
    p?.vo > 0 && timLai('vo', p.vk)?.ma,
    d && timLai('gai', d.he, d.sao)?.ma,
  ].filter(Boolean);
};

if (che === 'luat') {
  /* sổ: 24 công thức, mỗi công thức làm ra đúng cây của nó và báo đúng tên */
  dung(
    LAI.length === 24 && new Set(LAI.map((q) => q.ma)).size === 24 && new Set(LAI.map((q) => q.ten)).size === 24,
    `sổ có ${LAI.length} công thức`,
  );
  for (const q of LAI) {
    const T = moi(),
      v = lam(T, q, 2, 5),
      x = ra(T, 2, 5);
    dung(v === 'nhuom' && x.includes(q.ma), `${q.ma}: trồng theo công thức ra ${x}`);
    dung(su(T, 'trong').at(-1).lai === q.ma, `${q.ma}: không báo tên cây lai vừa ra`);
    dung(q.vi.length > 12 && q.vi.length < 70, `${q.ma}: lời tả dài ${q.vi.length}`);
    const U = Tran.mo(T.cfg, ((T.t = 5), T.goi()));
    dung(U && ra(U, 2, 5).includes(q.ma), `${q.ma}: mở lại trận thì mất cây lai`);
    dung(theCua(q).length <= 6 && moLai(q) <= 27, `${q.ma}: không mang đủ thẻ để làm`);
  }
  /* thả ngược và Găng Tay: vẫn ra cây đó */
  for (const q of LAI)
    if (q.k !== 'vo' && q.k !== 'gai' && !LAI.some((x) => x.ma === q.tu) && q.them !== 'vac') {
      const T = moi();
      tha(T, q.them, 1, 5);
      for (let i = 1; i < (q.sao ?? 1); i++) tha(T, q.them, 1, 5);
      if ((q.sao ?? 1) === 1) {
        tha(T, q.tu, 1, 5);
        dung(ra(T, 1, 5).includes(q.ma), `${q.ma}: thả ngược ra ${ra(T, 1, 5)}`);
      }
      const G = moi();
      tha(G, q.tu, 1, 5);
      for (let i = 1; i < (q.sao ?? 1); i++) tha(G, q.tu, 1, 5);
      tha(G, q.them, 3, 5);
      const cho = G.kieuNhac(3, 5, 1, 5);
      dung(
        cho === 'nhuom' && G.nhac(3, 5, 1, 5) && ra(G, 1, 5).includes(q.ma) && !G.cay(3, 5),
        `${q.ma}: Găng Tay không ghép được`,
      );
    }
  {
    const T = moi();
    lam(
      T,
      LAI.find((q) => q.ma === 'xtlua'),
      1,
      5,
    );
    lam(
      T,
      LAI.find((q) => q.ma === 'xtnang'),
      3,
      5,
    );
    dung(
      T.nhac(1, 5, 3, 5) === 'nhuom' && ra(T, 3, 5).includes('phuong') && T.cay(3, 5).sao === 2,
      'ghép Xúc Tu Lửa với Xúc Tu Nắng phải ra phượng hoàng',
    );
  }
  {
    const T = moi();
    tha(T, 'xuctu', 1, 5);
    tha(T, 'xuctu', 1, 5);
    T.hoi.lua = 0;
    dung(
      T.seRa('lua', 1, 5)?.ma === 'lienlua' && T.seRa('buom', 1, 5)?.ma === 'xtnang' && T.seRa('xuctu', 1, 5) === null,
      'báo trước tên cây sắp ra bị sai',
    );
    const g = T.cay(1, 5).gia,
      n = T.nang;
    tha(T, 'lua', 1, 5);
    dung(T.nang === n - CAY.lua.gia && T.cay(1, 5).gia === g + CAY.lua.gia, 'lai phải trừ đúng nắng');
    dung(!tha(T, 'vac', 1, 5), 'cây đã mang lửa thì không nhận vạc');
  }
  /* ba lớp: gai dưới chân cây khác, vỏ bí ngoài cùng; xẻng bứng từ trên xuống */
  {
    const T = moi();
    tha(T, 'bay', 2, 4);
    dung(tha(T, 'gai', 2, 4) === 'luon' && T.cay(2, 4).k === 'bay' && T.gai(2, 4), 'gai phải luồn được dưới bẫy');
    tha(T, 'bi', 2, 4);
    const e = T.them('noi', 2, 3.2);
    chay(T, 4);
    dung(
      e.mau < e.day - 80 && e.y < 4,
      `kẻ đang cắn bẫy phải bị gai dưới chân bẫy đâm (${Math.round(e.mau)}/${Math.round(e.day)})`,
    );
    const n = T.dat.flat().filter(Boolean).length;
    T.xuc(2, 4);
    dung(!T.cay(2, 4) && T.gai(2, 4) && n === 1, 'xẻng phải bứng cây trước, gai còn lại');
    T.xuc(2, 4);
    dung(!T.gai(2, 4), 'xẻng lần hai phải bứng gai');
    tha(T, 'gai', 3, 3);
    dung(tha(T, 'xuctu', 3, 3) === 'moi' && T.gai(3, 3), 'cây khác phải trồng được trên gai');
  }
  {
    const T = moi();
    tha(T, 'gai', 1, 6);
    T.hoiBua.gang = 0;
    dung(T.nhac(1, 6, 1, 3) === 'doi' && T.gai(1, 3) && !T.gai(1, 6), 'Găng Tay phải dời được gai');
  }
  {
    const T = moi();
    tha(T, 'xuctu', 1, 5);
    tha(T, 'bi', 1, 5);
    tha(T, 'lua', 1, 5);
    dung(ra(T, 1, 5).join() === 'xtlua', 'cây trong vỏ phải nhận phép trước');
    tha(T, 'lua', 1, 5);
    dung(ra(T, 1, 5).join() === 'xtlua,bilua', 'thả lần nữa thì phép vào vỏ');
  }
  /* cây lai làm đúng việc của nó */
  const trong = (ma, c = 2, h = 5, m = 24, o) => {
    const T = moi(m, o);
    lam(
      T,
      LAI.find((q) => q.ma === ma),
      c,
      h,
    );
    return T;
  };
  {
    const T = trong('xtphao'),
      a = T.them('noi', 2, 1),
      b = T.them('noi', 3, 1);
    chay(T, 5);
    dung(a.mau < a.day && b.mau < b.day, 'Xúc Tu Pháo phải nổ lan sang làn bên');
  }
  {
    const T = trong('bayrung', 2, 4),
      e = T.them('noi', 2, 3.3);
    chay(T, 1.5);
    dung(su(T, 'het').some((x) => x.rung) && e.y < 3.3, 'Bẫy Rung Đất phải hất kẻ cắn lùi lại');
  }
  {
    const T = trong('bayno', 2, 4),
      p = T.cay(2, 4),
      e = T.them('to', 2, 3.3);
    chay(T, 14);
    dung(
      su(T, 'no').filter((x) => x.nho).length === 3 && !T.cay(2, 4) && e.mau < e.day - 400,
      `Bẫy Thuốc Nổ phải nổ ba lần (${su(T, 'no').length})`,
    );
    void p;
  }
  {
    const T = trong('tuongda', 2, 4),
      U = moi();
    tha(U, 'bay', 2, 4);
    for (const X of [T, U]) {
      X.them('to', 2, 3.4);
      chay(X, 5);
    }
    const mat = (X) => (X.cay(2, 4) ? X.cay(2, 4).day - X.cay(2, 4).mau : 9e9);
    dung(mat(T) < mat(U) * 0.7, 'Tường Đá Đen phải chịu đòn tốt hơn Bẫy');
  }
  for (const [ma, s] of [
    ['duocnang', 16],
    ['baynang', 18],
    ['binang', 16],
    ['phuong', 12],
  ]) {
    const T = trong(ma);
    T.roiT = 1e9;
    chay(T, s);
    dung(
      su(T, 'nang').some((e) => e.q.tu === 'cay'),
      `${ma} phải tự tỏa nắng`,
    );
  }
  {
    const T = moi();
    tha(T, 'duoc', 2, 3);
    tha(T, 'soi', 2, 3);
    tha(T, 'xuctu', 2, 6);
    const e = T.them('to', 2, 0.5),
      f = T.them('noi', 3, 0.5);
    chay(T, 3);
    dung(e.cham > 0 && f.mau < f.day, 'hạt qua Đuốc Lam phải vừa nổ lan vừa làm chậm');
  }
  {
    const T = trong('socnhiet');
    T.them('to', 2, 0.6);
    chay(T, 9);
    dung(su(T, 'soc').length >= 1, 'Hoa Sốc Nhiệt phải gây sốc nhiệt');
  }
  {
    const dam = (ma) => {
        const T = ma ? trong(ma, 2, 4) : moi();
        if (!ma) tha(T, 'gai', 2, 4);
        const e = T.them('noi', 2, 4.2);
        e.choang = 9;
        chay(T, 2);
        return e.day - e.mau;
      },
      g = dam();
    dung(dam('gailua') > g * 1.4 && dam('gaida') > g * 1.8, 'gai lai phải đâm đau hơn gai thường');
    const T = trong('gaibang', 2, 4),
      e = T.them('noi', 2, 4);
    chay(T, 0.5);
    dung(e.cham > 0, 'Gai Băng phải làm chậm');
  }
  for (const [ma, ok] of [
    ['bigai', 1],
    ['gaida', 1],
    ['bilua', 0],
  ]) {
    const T = trong(ma, 2, 4);
    if (ma !== 'gaida') Object.assign(T.cay(2, 4), { k: 'buom', t: 99 });
    if (ma === 'gaida') (tha(T, 'soi', 2, 4), tha(T, 'xuctu', 2, 4));
    const e = T.them('nhanh', 2, 3.2);
    e.mau = e.day = 5000;
    e.ne = true;
    chay(T, 1.2);
    dung(!su(T, 'nhay').length === !!ok, `${ma}: chân sáo ${ok ? 'không được' : 'phải'} nhảy qua`);
  }
  {
    const T = trong('bibang', 2, 4),
      e = T.them('noi', 2, 3.4);
    T.cay(2, 4).k = 'buom';
    T.cay(2, 4).t = 99;
    chay(T, 3);
    dung(su(T, 'dongbang').length >= 1 && e.choang > 0, 'Vỏ Bí Băng phải đóng băng kẻ cắn');
  }
  {
    const T = trong('phuong', 2, 5),
      p = T.cay(2, 5);
    T.dauCay(p, 9999);
    dung(T.cay(2, 5) === p && p.mau > 0 && su(T, 'taisinh').length === 1 && !(T.mat > 0), 'phượng hoàng phải sống lại');
    T.t = 5;
    const U = Tran.mo(T.cfg, T.goi());
    U.dauCay(U.cay(2, 5), 9999);
    dung(!U.cay(2, 5), 'mở lại trận thì phượng hoàng lại có thêm một mạng');
    T.dauCay(p, 9999);
    dung(!T.cay(2, 5) && T.mat === 1, 'phượng hoàng chỉ sống lại một lần');
  }
  {
    const T = trong('tan', 2, 5),
      L = [1, 2, 3].map((c) => T.them('to', c, 0.5));
    chay(T, 6);
    dung(
      L.every((e) => e.mau < e.day) && su(T, 'tia').length >= 1,
      'Phượng Hoàng Hủy Diệt phải bắn ba làn và quét cả làn',
    );
  }
  /* xúc tu ngoái lại */
  {
    const T = moi();
    tha(T, 'xuctu', 2, 3);
    tha(T, 'soi', 1, 3);
    const a = T.them('noi', 2, 5.5),
      b = T.them('noi', 1, 5.5);
    chay(T, 3);
    dung(a.mau < a.day && b.mau === b.day, 'chỉ Xúc Tu biết bắn kẻ ở sau lưng');
  }
  /* chiêu của lùn */
  {
    const T = moi();
    tha(T, 'xuctu', 2, 4);
    const e = T.them('noi', 2, 1);
    chay(T, 4);
    dung(
      su(T, 'gonoi').length === 1 && T.cay(2, 4).met > 0 && T.nhipO(T.cay(2, 4)) === 0.7,
      'lùn đội nồi phải gõ nồi làm cây choáng',
    );
    T.danh(e, e.mau - e.day * 0.4);
    dung(e.trong && su(T, 'roinoi').length === 1, 'còn bốn phần mười máu thì phải rơi nồi');
    T.su.length = 0;
    chay(T, 8);
    dung(!su(T, 'gonoi').length, 'rơi nồi rồi thì hết gõ');
  }
  {
    const T = moi();
    tha(T, 'xuctu', 2, 6);
    const e = T.them('nhanh', 2, 1);
    e.mau = e.day = 4000;
    chay(T, 4);
    dung(su(T, 'ne').length === 1 && e.mau < e.day, 'chân sáo chỉ né đúng hạt đầu');
    const U = moi(24, { chieu: man(20).chieu });
    tha(U, 'xuctu', 2, 6);
    U.them('nhanh', 2, 1);
    chay(U, 3);
    dung(!su(U, 'ne').length, 'trước màn 24 chân sáo chưa biết né');
  }
  {
    const T = moi();
    tha(T, 'buom', 1, 7);
    tha(T, 'bay', 1, 2);
    const e = T.them('dao', 1, 1);
    e.mau = e.day = 1e5;
    chay(T, 30);
    dung(
      e.len && !e.ngam && !T.cay(1, 7) && T.cay(1, 2) && T.bu[1],
      'lùn đào hầm phải trồi ở hàng cuối rồi ăn ngược lên, không động tới bù nhìn',
    );
    chay(T, 75);
    dung(!T.cay(1, 2) && e.len === false, 'ăn hết làn thì phải quay lại đi xuống');
    const U = moi();
    tha(U, 'gai', 1, 3);
    const f = U.them('dao', 1, 1);
    f.mau = f.day = 9999;
    chay(U, 6);
    dung(!f.ngam && !f.len, 'gai phải lôi lùn đào hầm lên, hết vòng ra sau');
  }
  {
    const T = moi();
    tha(T, 'bay', 2, 3);
    tha(T, 'buom', 2, 7);
    const e = T.them('nem', 2, 1.2);
    chay(T, 5);
    dung(
      su(T, 'nemda').length === 1 &&
        T.cay(2, 7).mau < T.cay(2, 7).day &&
        T.cay(2, 3).mau === T.cay(2, 3).day &&
        e.y < 1.5,
      'lùn ném đá phải đứng xa ném vào hàng sau cùng',
    );
    chay(T, 40);
    dung(e.da === 0 && e.y > 1.5, 'hết đá thì phải đi tiếp');
  }
  {
    const T = moi(),
      e = T.them('to', 0, 1);
    T.danh(e, e.day * 0.6);
    dung(e.cau && su(T, 'cau').length === 1, 'lùn khổng lồ gần gục phải nổi cáu');
  }
  /* bốn kiểu vua: còn nửa máu thì đổi chiêu, một lần */
  for (const kv of Object.keys(VUA)) {
    const T = moi(100, { kv });
    for (let c = 0; c < COT; c++) {
      tha(T, 'xuctu', c, 6);
      tha(T, 'bay', c, 5);
    }
    const e = T.them('vua', 2, 1.5),
      n0 = T.lun.length;
    T.danh(e, e.day * 0.55);
    dung(e.nua && su(T, 'nua').length === 1, `vua ${kv} không đổi chiêu`);
    if (kv === 'thuong')
      dung(
        T.lun.some((x) => x.k === 'to'),
        'vua thường phải gọi vệ sĩ',
      );
    if (kv === 'lua') {
      dung(T.daBay.length === 5, 'vua lửa phải mưa củ cải');
      chay(T, 2.5);
      dung(T.o.flat().filter((p) => p && p.mau + p.vo < p.day).length >= 3, 'củ cải lửa phải trúng cây');
    }
    if (kv === 'bang')
      dung(
        T.o.flat().filter((p) => p?.bang > 0).length === 4 && T.lun.filter((x) => x.k === 'nhanh').length === 2,
        'vua băng phải đóng băng hai làn',
      );
    if (kv === 'dem')
      dung(
        T.o.flat().filter((p) => p?.k === 'bia').length === 2 && T.lun.length === n0 + 2,
        'vua bóng đêm phải dựng hai bia đá',
      );
    T.danh(e, 1);
    dung(su(T, 'nua').length === 1, 'chiêu nửa máu chỉ được dùng một lần');
  }
  /* địa hình */
  {
    const T = moi(24, { nuoc: true, be: [7, 5, 3] });
    dung(
      tha(T, 'xuctu', NUOC, 6) === null && tha(T, 'xuctu', NUOC, 5) === 'moi' && tha(T, 'gai', NUOC, 4) === 'moi',
      'dưới nước chỉ trồng được trên lá súng, trừ gai',
    );
    dung(tha(T, 'bi', NUOC, 6) === 'be' && tha(T, 'xuctu', NUOC, 6) === 'moi', 'vỏ bí phải làm được bè');
    tha(T, 'buom', 0, 7);
    T.hoiBua.gang = 0;
    dung(T.nhac(0, 7, NUOC, 2) === null, 'Găng Tay không được thả cây xuống nước');
    T.t = 5;
    const U = Tran.mo(T.cfg, T.goi());
    dung(
      U.be.join('') === T.be.join('') && U.cay(NUOC, 6) && U.gai(NUOC, 4),
      'mở lại trận phải còn bè và gai dưới nước',
    );
    const a = moi(24, { nuoc: true, be: [] }),
      x = a.them('thuong', NUOC, 0),
      y = a.them('thuong', 0, 0);
    chay(a, 5);
    dung(x.y < y.y, 'lội nước phải chậm hơn');
  }
  {
    const T = moi(24, { troi: 'bang' });
    tha(T, 'xuctu', 0, 5);
    tha(T, 'xuctu', 4, 5);
    tha(T, 'duoc', 4, 4);
    dung(
      T.nhipO(T.cay(0, 5)) === 0.85 && T.nhipO(T.cay(4, 5)) === 1.1,
      'băng giá: cây lạnh phải chậm, cây cạnh lửa phải ấm',
    );
  }
  {
    const T = moi(24, { troi: 'hoang' }),
      e = T.them('noi', 0, 2);
    T.roiT = 1e9;
    T.su.length = 0;
    T.danh(e, 1e5);
    dung(su(T, 'nang').length === 1, 'hoàng hôn: lùn khó gục phải rơi nắng');
  }
  {
    const T = moi(60, {
      bia: [
        [1, 3],
        [3, 2],
      ],
    });
    dung(tha(T, 'xuctu', 1, 3) === null, 'không trồng được lên bia đá');
    T.hoiBua.bua = 0;
    dung(T.dap(1, 3) === 'pha' && !T.o[1][3], 'Búa Thần phải phá được bia');
    T.t = 5;
    const U = Tran.mo(T.cfg, T.goi());
    dung(!U.o[1][3] && U.o[3][2]?.k === 'bia', 'bia đã phá phải mất hẳn khi mở lại trận');
    T.dot = T.cfg.dot.length - 2;
    T.cho = 0.01;
    T.buoc(1 / 30);
    dung(
      su(T, 'bia').length === 1 && T.lun.some((e) => e.c === 3 && e.y > 2),
      'đợt cuối phải có lùn chui ra từ bia còn đứng',
    );
    const V = moi(60, { bia: [[2, 3]] });
    tha(V, 'vac', 2, 4);
    chay(V, 1.2);
    dung(!V.o[2][3], 'Vạc Nổ phải phá được bia');
  }
  /* 150 màn: mọi màn đều hợp lệ */
  for (let m = 1; m <= 150; m++)
    for (const hat of [0, 77]) {
      const c = man(m, hat),
        L = c.dot.flat();
      if (
        c.nuoc &&
        (L.some((q) => q.k === 'dao' && q.c === NUOC) ||
          c.da.some((o) => o[0] === NUOC) ||
          c.vua ||
          c.bia.some((o) => o[0] === NUOC))
      )
        hong.push(`màn ${m}: lạch nước vướng hầm, ổ hoặc vua`);
      if (c.vua !== L.some((q) => q.k === 'vua') || (c.vua && !VUA[c.kv])) hong.push(`màn ${m}: vua sai`);
      if (L.some((q) => LUN[q.k].tu > m || q.c < 0 || q.c >= COT)) hong.push(`màn ${m}: quân lạ`);
      if (L.filter((q) => q.tinh).length !== (m > 1 ? 1 : 0)) hong.push(`màn ${m}: sai số lùn phát sáng`);
      if (c.dot.some((d) => !d.length)) hong.push(`màn ${m}: có đợt trống`);
    }
  /* gói trận: đầy cả ba lớp vẫn dưới trần 2.400 ký tự, mở lại giống hệt */
  {
    const T = moi(150, { bia: [[0, 1]] });
    let i = 0;
    for (let c = 0; c < COT; c++)
      for (let h = 0; h < HANG; h++) {
        tha(T, 'gai', c, h);
        if (T.o[c][h]) continue;
        const q = LAI.filter((x) => x.k !== 'gai' && x.k !== 'vo')[i++ % 17];
        tha(T, 'xuctu', c, h);
        T.hoa(T.cay(c, h), q.k, q.he);
        T.cay(c, h).vo = 1500;
        T.cay(c, h).vk = [null, 'lua', 'soi', 'buom', 'gai'][i % 5];
      }
    for (let j = 0; j < 45; j++) {
      const e = T.them(['noi', 'dao', 'nem', 'to', 'nhanh'][j % 5], j % COT, j / 8);
      if (j % 7 === 0) e.trong = true;
      if (e.k === 'dao' && j % 2) {
        e.ngam = false;
        e.len = true;
      }
    }
    T.t = 200;
    T.dot = 3;
    const d = T.goi(),
      U = Tran.mo(T.cfg, d);
    dung(d.length <= 2400 && /^[\w.,:-]*$/.test(d), `gói trận dài ${d.length}`);
    dung(
      U.goi()
        .split('.')
        .every((x, k) => k === 6 || x === d.split('.')[k]),
      'mở lại rồi gói lại phải giống hệt',
    );
    dung(
      U.lun.filter((e) => e.len).length === T.lun.filter((e) => e.len).length &&
        U.lun.filter((e) => e.trong).length === T.lun.filter((e) => e.trong).length,
      'mở lại phải nhớ kẻ đang ăn ngược và kẻ rơi nồi',
    );
    chay(U, 3);
    dung(
      Number.isFinite(U.nang) && U.o.flat().every((p) => !p || p.da || Number.isFinite(p.mau)),
      'mở lại rồi chạy tiếp ra số hỏng',
    );
    for (const x of ['', 'zz', '000', 'zzzzzzzzzzzzzzzz', '--1']) {
      let ok = true;
      try {
        const Z = Tran.mo(man(60), `${d.split('.').slice(0, 15).join('.')}.${x}`);
        if (Z) chay(Z, 1);
      } catch {
        ok = false;
      }
      dung(ok, `ô địa hình hỏng "${x}" làm lỗi trận`);
    }
  }
  /* trận gói bằng bản trước: gai nằm chung lớp với cây, màn chưa có nước */
  {
    const T = moi(24);
    tha(T, 'xuctu', 1, 5);
    T.t = 9;
    const q = T.goi().split('.');
    q[12] = `0a510 ${''}`.trim() + '0jg000b0k';
    const cu = q.slice(0, 15).join('.'),
      g = '0b5100jg0000b0k',
      U = Tran.mo(T.cfg, [...q.slice(0, 12), g, q[13], q[14]].join('.'));
    dung(U && U.gai(1, 3) && !U.cay(1, 3), 'gai trong trận cũ phải về đúng lớp gai');
    void cu;
    const N = Tran.mo(man(23), [...T.goi().split('.').slice(0, 12), '0m1100gc0000b0k', '-'].join('.'));
    dung(N && N.cay(2, 6) && N.be[6] === 1, 'cây của trận cũ nằm trên lạch nước mới phải còn đứng được');
  }
} else if (che === 'suc') {
  /* Một làn, lùn đội nồi tới đều, bẫy thường làm chỗ dừng: cây lai gây bao nhiêu sát thương so với số nắng bỏ ra. */
  const do_ = (f, gia) => {
    const T = moi(60, { chieu: {} });
    T.r = () => 0.5;
    f(T);
    let n = 0,
      dau = 0;
    for (let i = 0; i < 30 * 90; i++) {
      if (i % 150 === 0) {
        T.them('noi', 2);
        T.them('noi', 3);
      }
      const truoc = new Map(T.lun.map((e) => [e, e.mau]));
      T.buoc(1 / 30);
      for (const [e, x] of truoc) dau += Math.max(0, x - Math.max(0, e.mau));
      T.su.length = 0;
      T.xong = 0;
      T.bu.fill(1);
      T.chay = [];
      T.lun = T.lun.filter((e) => e.y < 7.4);
      n = i;
      const w = T.cay(2, 3);
      if (w) w.mau = w.day;
      const p = T.cay(2, 5);
      if (p) p.mau = p.day;
      void n;
    }
    return [Math.round(dau / 90), gia];
  };
  const co = (ten, f, gia) => {
      const [d, g] = do_(f, gia);
      return [ten, d, g, +(d / (g / 100)).toFixed(1)];
    },
    bang = [];
  for (let s = 1; s <= 3; s++)
    bang.push(
      co(
        `Xúc Tu bậc ${s}`,
        (T) => {
          tha(T, 'bay', 2, 3);
          for (let i = 0; i < s; i++) tha(T, 'xuctu', 2, 5);
        },
        100 * s,
      ),
    );
  for (const q of LAI) {
    const gia = (x) => {
      const g = LAI.find((y) => y.ma === x.tu);
      return (
        (g ? gia(g) : (x.tu === 'bi' ? 0 : CAY[x.tu].gia) * (x.sao ?? 1)) + CAY[x.them].gia + (x.k === 'vo' ? 100 : 0)
      );
    };
    bang.push(
      co(
        q.ten,
        (T) => {
          if (q.k === 'bay') lam(T, q, 2, 3);
          else if (q.k === 'vo') {
            tha(T, 'bay', 2, 3);
            lam(T, q, 2, 3);
          } else {
            tha(T, 'bay', 2, 3);
            if (q.k === 'gai') {
              lam(T, q, 1, 1);
              T.hoiBua.gang = 0;
              T.nhac(1, 1, 2, 3);
            } else if (q.k === 'duoc') {
              lam(T, q, 2, 4);
              tha(T, 'xuctu', 2, 5);
            } else lam(T, q, 2, 5);
          }
        },
        gia(q) + (q.k === 'duoc' ? 100 : 0),
      ),
    );
  }
  for (const x of bang)
    console.log(
      x[0].padEnd(24),
      `đau ${String(x[1]).padStart(4)}/giây`,
      `giá ${String(x[2]).padStart(4)}`,
      `mỗi 100 nắng ${x[3]}`,
    );
}
if (che === 'trang') {
  const { DIA, RA, moTrinhDuyet } = await import('./trinhduyet.mjs'),
    CO = process.argv[3]?.split(',').map((x) => x.split('x').map(Number)) ?? [
      [320, 568],
      [390, 844],
      [844, 390],
      [1366, 768],
    ],
    b = await moTrinhDuyet(),
    tim = (f) => {
      for (let m = 28; m <= 150; m++) if (f(man(m))) return m;
      return 60;
    },
    mNuoc = tim((c) => c.nuoc),
    mBang = tim((c) => c.troi === 'bang' && c.vua),
    mDem = tim((c) => c.bia.length > 1);
  await Promise.all(
    CO.map(async ([w, h]) => {
      const cham = w < 1000,
        c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: cham }),
        p = await c.newPage(),
        loi = [],
        K = (x, t) => dung(x, `${w}x${h}: ${t}`),
        tt = (s) => p.evaluate(s),
        chup = (k) => p.screenshot({ path: `${RA}lai-${w}-${k}.png` });
      p.setDefaultTimeout(12000);
      p.on('pageerror', (e) => loi.push(String(e.stack).slice(0, 300)));
      p.on('requestfailed', (r) => loi.push(`tải hỏng ${r.url().slice(-50)}`));
      const mo = async (m) => {
          await p.goto(`${DIA.replace('index.html', '')}tro/vuon-thu.html?stage=${m}`);
          await p.waitForFunction('window.vuonThu?.T');
          await p.waitForTimeout(350);
        },
        bam = async (x, y) => (cham ? p.touchscreen.tap(x, y) : p.mouse.click(x, y)),
        giua = async (q) => {
          const r = await p.locator(q).boundingBox();
          await bam(r.x + r.width / 2, r.y + r.height / 2);
        },
        the = (k) => giua(`#day [data-k='${k}']`),
        o = async (c1, h1) => bam(...(await p.evaluate(([c1, h1]) => vuonThu.cho(c1, h1), [c1, h1])));
      const goi =
        "(q) => [...document.querySelectorAll(q)].filter((b) => { b.scrollIntoView({ block: 'nearest' }); const r = b.getBoundingClientRect(); return r.width < 40 || r.height < 40 || r.left < 0 || r.right > innerWidth + 1 || r.top < 0 || r.bottom > innerHeight + 1; }).map((b) => b.id || b.textContent.slice(0, 20))";
      /* bảng chuẩn bị: đếm quân, bấm xem chiêu, sổ mở từ đây */
      await mo(mNuoc);
      await chup('chuanbi');
      const quan = await tt(
          "[...document.querySelectorAll('.quan button')].map((b) => Number(b.textContent.replace(/\\D/g, '')))",
        ),
        that = man(mNuoc).dot.flat().length;
      K(quan.reduce((n, x) => n + x, 0) === that, `bảng chuẩn bị đếm ${quan} mà màn có ${that} tên`);
      await p.locator('.quan button').first().click();
      K((await tt("document.querySelector('#moLun').textContent")).length > 20, 'bấm vào lùn không hiện lời tả');
      K(
        !(await tt(`(${goi})('.quan button, #vao, #xemSo')`)).length,
        `nút trong bảng chuẩn bị nhỏ hoặc lọt ra ngoài: ${await tt(`(${goi})('.quan button, #vao, #xemSo')`)}`,
      );
      await p.click('#xemSo');
      await p.waitForTimeout(300);
      await chup('so');
      K((await tt("document.querySelectorAll('.cong li').length")) === 24, 'sổ phải có đủ 24 cây');
      K(
        await tt(
          "document.querySelector('.cong').scrollWidth <= document.querySelector('.cong').clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth",
        ),
        'sổ bị tràn ngang',
      );
      await tt("document.querySelector('.cong:last-of-type li:last-child').scrollIntoView()");
      await p.waitForTimeout(400);
      K(
        await tt("[...document.querySelectorAll('.cong img')].every((i) => i.complete && i.naturalWidth > 0)"),
        'có hình trong sổ không tải được',
      );
      K(
        await tt(
          "(() => { const r = document.querySelector('[data-dong]').getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; })()",
        ),
        'cuộn sổ xuống thì mất nút Đóng',
      );
      await p.click('[data-dong]');
      K(await tt("document.querySelector('#so').hidden && !vuonThu.dung"), 'đóng sổ rồi mà trận vẫn đứng');
      await p.evaluate(() => {
        for (const k of ['buom', 'xuctu', 'bay', 'lua', 'bi', 'gai']) {
          const b = document.querySelector(`.chon [data-k="${k}"]`);
          if (b.getAttribute('aria-pressed') === 'false') {
            const bo = [...document.querySelectorAll('.chon [aria-pressed="true"]')].find(
              (x) => !['buom', 'xuctu', 'bay', 'lua', 'bi', 'gai'].includes(x.dataset.k),
            );
            bo.click();
            b.click();
          }
        }
      });
      K(
        (await tt("document.querySelector('#xemSo').textContent")).match(/\d+/) !== null,
        'phải báo bộ thẻ lai được mấy cây',
      );
      await p.click('#vao');
      await p.waitForTimeout(300);
      const nut = await tt(
        "[...document.querySelectorAll('#dau button, #day button')].filter((b) => { const r = b.getBoundingClientRect(); return r.width < 40 || r.height < 40 || r.right > innerWidth || r.bottom > innerHeight; }).map((b) => b.id || b.title)",
      );
      K(!nut.length, `nút trong trận quá nhỏ hoặc ra ngoài: ${nut}`);
      K(await tt("document.querySelector('#dot').offsetWidth >= 50"), 'thanh đợt bị ép quá hẹp');
      /* lai bằng tay thật: xúc tu, lửa, bướm ra phượng hoàng; sổ ghi lại */
      const day = async () =>
        tt('(() => { const { T } = vuonThu; T.nang = 3000; T.roi = []; for (const k in T.hoi) T.hoi[k] = 0; })()');
      for (const [k, x] of [
        ['xuctu', null],
        ['lua', 'xtlua'],
        ['buom', 'phuong'],
      ]) {
        await day();
        await the(k);
        if (x) {
          const r = await tt('vuonThu.T.seRa(vuonThu.cam, 1, 5)?.ma');
          K(r === x, `cầm ${k} phải báo trước ${x}, lại báo ${r}`);
        }
        await o(1, 5);
        await p.waitForTimeout(120);
      }
      K((await tt('vuonThu.T.cay(1, 5)?.he')) === 'phuong', 'bấm thẻ lên cây không ra phượng hoàng');
      K((await tt("localStorage.getItem('hs-vuon-so')")) === '["xtlua","phuong"]', 'sổ không ghi cây vừa tạo');
      K(
        await tt(
          "(() => { const b = document.querySelector('#moSo'), s = b.firstElementChild.getBoundingClientRect(), r = b.getBoundingClientRect(); return b.classList.contains('coMoi') && Math.abs(s.left + s.width / 2 - r.left - r.width / 2) < 2; })()",
        ),
        'có cây mới thì nút sổ phải có chấm đỏ, hình vẫn nằm giữa',
      );
      /* lạch nước: không trồng được giữa dòng, có bè thì được */
      await day();
      await the('xuctu');
      await o(2, 6);
      await p.waitForTimeout(80);
      K(await tt('!vuonThu.T.cay(2, 6)'), 'trồng được cả xuống nước');
      await tt('vuonThu.chon(null)');
      await the('bi');
      await o(2, 6);
      await p.waitForTimeout(80);
      await day();
      await the('xuctu');
      await o(2, 6);
      await p.waitForTimeout(80);
      K((await tt('vuonThu.T.cay(2, 6)?.k')) === 'xuctu', 'thả bè rồi mà không trồng được');
      await day();
      await the('gai');
      await o(1, 5);
      await p.waitForTimeout(80);
      K(await tt('!!vuonThu.T.gai(1, 5) && !!vuonThu.T.cay(1, 5)'), 'gai không luồn được dưới cây');
      await chup('nuoc');
      /* tạm dừng */
      await p.click('#dungLai');
      await p.waitForTimeout(250);
      await chup('dung');
      const t0 = await tt('vuonThu.T.t');
      await p.waitForTimeout(300);
      K((await tt('vuonThu.T.t')) === t0, 'bấm tạm dừng mà trận vẫn chạy');
      await p.click('[data-so]');
      await p.waitForTimeout(150);
      K((await tt("document.querySelectorAll('.cong li.roi').length")) === 2, 'sổ phải đánh dấu hai cây đã tạo');
      if (cham) await p.click('[data-dong]');
      else await p.keyboard.press('Escape');
      await p.waitForTimeout(250);
      K((await tt('vuonThu.T.t')) > t0, 'đóng bảng mà trận không chạy tiếp');
      if (!cham) {
        await p.keyboard.press(' ');
        await p.waitForTimeout(80);
        K(await tt('vuonThu.dung'), 'phím cách phải tạm dừng');
        await p.keyboard.press('Escape');
      }
      /* đợt đầu: chữ lớn không bị lời Fred che */
      await tt('vuonThu.T.cho = 0.01');
      await p.waitForTimeout(250);
      K(
        await tt("vuonThu.T.dot === 0 && document.querySelector('#loi').classList.contains('an')"),
        'lời Fred vẫn che chữ "Thần lùn tới!"',
      );
      await chup('dot1');
      /* mọi loại lùn, bốn kiểu vua, băng giá và đêm có bia: vẽ được, không lỗi */
      for (const m of [mBang, mDem]) {
        await mo(m);
        await p.click('#vao');
        await tt(
          `(() => { const { T, cfg } = vuonThu; for (const k in T.hoi) T.hoi[k] = 0; T.nang = 9000; for (const [k, c1, h1] of [['xuctu', 0, 5], ['soi', 0, 5], ['bay', 1, 4], ['xuctu', 4, 6]]) if (T.the.includes(k)) { T.hoi[k] = 0; T.trong(k, c1, h1); } T.cho = 99; T.dot = 0; ['noi', 'nhanh', 'nem', 'to', 'dao'].forEach((k, i) => { T.them(k, i, 1.4); }); if (cfg.vua) { const e = T.them('vua', 2, 1.6); T.danh(e, e.day * 0.55); } else { T.dot = cfg.dot.length - 2; T.cho = 0.2; } })()`,
        );
        await p.waitForTimeout(1500);
        await chup(m === mBang ? 'bang' : 'dem');
      }
      await p.waitForTimeout(1500);
      K(!loi.length, loi[0]);
      await c.close();
    }),
  );
  await b.close();
}
if (che !== 'suc') {
  console.log(hong.length ? `HỎNG ${hong.length}\n${[...new Set(hong)].join('\n')}` : 'Lai cây Vườn Thủ đạt.');
  process.exit(hong.length ? 1 : 0);
}
