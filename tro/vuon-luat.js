// Luật Vườn Thủ, không đụng tới hình ảnh: chạy được cả trong trang lẫn trong Node để máy tự đấu.
(() => {
  const COT = 5,
    HANG = 8,
    NOP = 7.95,
    NUOC = 2; // NUOC: làn có thể thành lạch nước
  /** gia: nắng; hoi: giây hồi thẻ; mau: máu; tu: màn bắt đầu có. */
  const CAY = {
    buom: { ten: 'Bụi Bướm Vàng', gia: 50, hoi: 5, mau: 260, tu: 1, vi: 'Cho 25 nắng đều đều.' },
    xuctu: { ten: 'Xúc Tu Phun', gia: 100, hoi: 5, mau: 300, tu: 1, vi: 'Phun hạt thẳng lên theo làn.' },
    bay: { ten: 'Bẫy Dây Leo', gia: 50, hoi: 14, mau: 1500, tu: 2, vi: 'Chắn đường, chịu cắn rất lâu.' },
    vac: { ten: 'Vạc Nổ', gia: 150, hoi: 22, mau: 9999, tu: 4, vi: 'Nổ tung cả vùng. Hạ gục lùn khổng lồ.' },
    soi: { ten: 'Hoa Sói Lạnh', gia: 150, hoi: 6, mau: 300, tu: 6, vi: 'Phun sương, kẻ trúng đi chậm một nửa.' },
    gai: {
      ten: 'Gai Sát Đất',
      gia: 100,
      hoi: 7,
      mau: 700,
      tu: 9,
      vi: 'Đâm kẻ giẫm qua, lôi cả bọn đào hầm lên. Luồn được dưới chân cây khác.',
    },
    lua: { ten: 'Bụi Hạt Lửa', gia: 175, hoi: 7, mau: 320, tu: 12, vi: 'Ném cầu lửa, cháy lan sang kẻ bên cạnh.' },
    sam: { ten: 'Nhân Sâm Hét', gia: 100, hoi: 7, mau: 420, tu: 16, vi: 'Hét đẩy lùi cả ba làn trước mặt.' },
    bi: {
      ten: 'Vỏ Bí',
      gia: 100,
      hoi: 14,
      mau: 1300,
      tu: 21,
      vi: 'Úp lên cây khác làm áo giáp. Thả xuống nước thì thành bè.',
    },
    duoc: { ten: 'Gốc Đuốc', gia: 125, hoi: 9, mau: 500, tu: 27, vi: 'Hạt bay qua thành lửa. Xua sương mù.' },
  };
  /* ---- lai cây ----
   * Cây trên sân là { k: thân, he: phép mang trên thân, sao: bậc }. Gai nằm ở lớp đất riêng (Tran.dat), vỏ bí là lớp ngoài (p.vo, p.vk là phép của vỏ).
   * PHA[thân][phép đang mang][cây thả lên] là phép mới. Thả ngược (thân lên cây phép) cũng ra đúng cây đó. */
  const PHA = {
    xuctu: {
      '': { lua: 'lua', soi: 'soi', buom: 'buom', vac: 'vac' },
      lua: { soi: 'soi', buom: 'phuong' },
      soi: { lua: 'lua', buom: 'buom' },
      buom: { lua: 'phuong', soi: 'soi' },
      phuong: { vac: 'tan' },
    },
    bay: {
      '': { lua: 'lua', soi: 'soi', buom: 'buom', sam: 'sam', vac: 'vac' },
      lua: { soi: 'soi', buom: 'buom', sam: 'da' },
      soi: { lua: 'lua', buom: 'buom' },
      buom: { lua: 'lua', soi: 'soi' },
      sam: { lua: 'da' },
    },
    duoc: { '': { buom: 'buom', soi: 'soi' }, buom: { soi: 'soi' }, soi: { buom: 'buom' } },
    lua: { '': { soi: 'soi' } },
    gai: { '': { lua: 'lua', soi: 'soi', bay: 'bay' }, lua: { soi: 'soi' }, soi: { lua: 'lua' } },
    vo: {
      '': { lua: 'lua', soi: 'soi', buom: 'buom', gai: 'gai' },
      lua: { soi: 'soi', buom: 'buom' },
      soi: { lua: 'lua', buom: 'buom' },
      buom: { lua: 'lua', soi: 'soi' },
    },
  };
  /**
   * Sổ lai tạo: 24 công thức. k, he: cây ra được; tu: từ cây nào (khóa CAY hoặc mã công thức khác); them: thả thêm cây
   * gì; sao: bậc thân ít nhất; bac: độ quý. Thứ tự là số hiệu trong bản lưu, chỉ được thêm vào cuối.
   */
  const LAI = [
    {
      ma: 'xtnang',
      ten: 'Xúc Tu Nắng',
      k: 'xuctu',
      he: 'buom',
      tu: 'xuctu',
      them: 'buom',
      bac: 2,
      nhom: 'phun',
      vi: 'Bắn trúng nhiều thì rơi thêm nắng.',
    },
    {
      ma: 'xtlua',
      ten: 'Xúc Tu Hỏa Long',
      k: 'xuctu',
      he: 'lua',
      tu: 'xuctu',
      them: 'lua',
      bac: 2,
      nhom: 'phun',
      vi: 'Hạt lửa cháy lan sang kẻ đứng cạnh.',
    },
    {
      ma: 'xtbang',
      ten: 'Xúc Tu Sói Băng',
      k: 'xuctu',
      he: 'soi',
      tu: 'xuctu',
      them: 'soi',
      bac: 2,
      nhom: 'phun',
      vi: 'Hạt sương làm lùn đi chậm một nửa.',
    },
    {
      ma: 'xtphao',
      ten: 'Xúc Tu Pháo',
      k: 'xuctu',
      he: 'vac',
      tu: 'xuctu',
      them: 'vac',
      bac: 2,
      nhom: 'phun',
      vi: 'Bắn vạc con nổ rộng, làm cả cụm lùn choáng.',
    },
    {
      ma: 'socnhiet',
      ten: 'Hoa Sốc Nhiệt',
      k: 'lua',
      he: 'soi',
      tu: 'lua',
      them: 'soi',
      bac: 3,
      nhom: 'phun',
      vi: 'Bắn lửa rồi băng. Kẻ đang lạnh gặp lửa thì nổ tung.',
    },
    {
      ma: 'baylua',
      ten: 'Bẫy Hạt Lửa',
      k: 'bay',
      he: 'lua',
      tu: 'bay',
      them: 'lua',
      bac: 2,
      nhom: 'chan',
      vi: 'Kẻ cắn bẫy bị bỏng.',
    },
    {
      ma: 'baybang',
      ten: 'Bẫy Sương',
      k: 'bay',
      he: 'soi',
      tu: 'bay',
      them: 'soi',
      bac: 2,
      nhom: 'chan',
      vi: 'Kẻ cắn bẫy cóng tay, cắn chậm một nửa.',
    },
    {
      ma: 'baynang',
      ten: 'Bẫy Ánh Dương',
      k: 'bay',
      he: 'buom',
      tu: 'bay',
      them: 'buom',
      bac: 2,
      nhom: 'chan',
      vi: 'Tỏa nắng, càng bị cắn càng rơi nhiều.',
    },
    {
      ma: 'bayrung',
      ten: 'Bẫy Rung Đất',
      k: 'bay',
      he: 'sam',
      tu: 'bay',
      them: 'sam',
      bac: 2,
      nhom: 'chan',
      vi: 'Bị cắn thì hét, hất cả đám lùi lại.',
    },
    {
      ma: 'bayno',
      ten: 'Bẫy Thuốc Nổ',
      k: 'bay',
      he: 'vac',
      tu: 'bay',
      them: 'vac',
      bac: 2,
      nhom: 'chan',
      vi: 'Nứt lần nào nổ lần đó, vỡ hẳn thì nổ lớn.',
    },
    {
      ma: 'tuongda',
      ten: 'Tường Đá Đen',
      k: 'bay',
      he: 'da',
      tu: 'baylua',
      them: 'sam',
      bac: 3,
      nhom: 'chan',
      vi: 'Rất dày, chỉ đau hai phần ba, cắn vào là bỏng.',
    },
    {
      ma: 'duocnang',
      ten: 'Đuốc Mặt Trời',
      k: 'duoc',
      he: 'buom',
      tu: 'duoc',
      them: 'buom',
      bac: 2,
      nhom: 'phun',
      vi: 'Vừa đốt hạt thành lửa vừa tỏa nắng.',
    },
    {
      ma: 'duoclam',
      ten: 'Đuốc Lam',
      k: 'duoc',
      he: 'soi',
      tu: 'duoc',
      them: 'soi',
      bac: 3,
      nhom: 'phun',
      vi: 'Hạt bay qua thành lửa xanh: vừa nổ lan vừa làm chậm.',
    },
    {
      ma: 'gaibang',
      ten: 'Gai Băng',
      k: 'gai',
      he: 'soi',
      tu: 'gai',
      them: 'soi',
      bac: 2,
      nhom: 'dat',
      vi: 'Kẻ giẫm qua vừa đau vừa đi chậm.',
    },
    {
      ma: 'gailua',
      ten: 'Gai Dung Nham',
      k: 'gai',
      he: 'lua',
      tu: 'gai',
      them: 'lua',
      bac: 2,
      nhom: 'dat',
      vi: 'Đâm đau gấp rưỡi, sưởi ấm ô bên cạnh.',
    },
    {
      ma: 'gaida',
      ten: 'Gai Đá Đen',
      k: 'gai',
      he: 'bay',
      tu: 'gai',
      them: 'bay',
      bac: 3,
      nhom: 'dat',
      vi: 'Đâm đau gấp đôi, rất bền, chân sáo hết nhảy.',
    },
    {
      ma: 'bilua',
      ten: 'Vỏ Bí Lửa',
      k: 'vo',
      he: 'lua',
      tu: 'bi',
      them: 'lua',
      bac: 2,
      nhom: 'vo',
      vi: 'Kẻ cắn vỏ bị bỏng, vỏ vỡ thì nổ.',
    },
    {
      ma: 'bibang',
      ten: 'Vỏ Bí Băng',
      k: 'vo',
      he: 'soi',
      tu: 'bi',
      them: 'soi',
      bac: 2,
      nhom: 'vo',
      vi: 'Kẻ cắn vỏ lâu lâu bị đóng băng.',
    },
    {
      ma: 'binang',
      ten: 'Vỏ Bí Nắng',
      k: 'vo',
      he: 'buom',
      tu: 'bi',
      them: 'buom',
      bac: 2,
      nhom: 'vo',
      vi: 'Vỏ còn là còn tỏa nắng.',
    },
    {
      ma: 'bigai',
      ten: 'Vỏ Bí Gai',
      k: 'vo',
      he: 'gai',
      tu: 'bi',
      them: 'gai',
      bac: 2,
      nhom: 'vo',
      vi: 'Đâm lại kẻ cắn, chân sáo không nhảy qua được.',
    },
    {
      ma: 'lienlua',
      ten: 'Liên Thanh Hỏa Long',
      k: 'xuctu',
      he: 'lua',
      sao: 2,
      tu: 'xuctu',
      them: 'lua',
      bac: 3,
      nhom: 'phun',
      vi: 'Xúc Tu bậc 2 trở lên mang lửa: xả cả loạt hạt lửa.',
    },
    {
      ma: 'lienbang',
      ten: 'Liên Thanh Sói Băng',
      k: 'xuctu',
      he: 'soi',
      sao: 2,
      tu: 'xuctu',
      them: 'soi',
      bac: 3,
      nhom: 'phun',
      vi: 'Xúc Tu bậc 2 trở lên mang sương: xả cả loạt hạt lạnh.',
    },
    {
      ma: 'phuong',
      ten: 'Phượng Hoàng Nắng',
      k: 'xuctu',
      he: 'phuong',
      tu: 'xtlua',
      them: 'buom',
      bac: 3,
      nhom: 'phun',
      vi: 'Phun lửa, tỏa nắng, gục một lần thì sống lại.',
    },
    {
      ma: 'tan',
      ten: 'Phượng Hoàng Hủy Diệt',
      k: 'xuctu',
      he: 'tan',
      tu: 'phuong',
      them: 'vac',
      bac: 4,
      nhom: 'phun',
      vi: 'Phun lửa ba làn, chín giây quét cả làn một lần.',
    },
  ];
  /** Tên cây lai của một thân, phép, bậc; null khi là cây thường. Bậc 2 trở lên thì lấy công thức liên thanh nếu có. */
  const timLai = (k, he, sao = 1) =>
    he ? (LAI.filter((q) => q.k === k && q.he === he && sao >= (q.sao ?? 1)).at(-1) ?? null) : null;
  /** Công thức này cần những thẻ cây nào trên tay. */
  const theCua = (q) => {
    const g = LAI.find((x) => x.ma === q.tu);
    return [...new Set([...(g ? theCua(g) : [q.tu]), q.them])];
  };
  /** Màn đầu tiên đủ cây để làm công thức này. */
  const moLai = (q) => Math.max(...theCua(q).map((k) => CAY[k].tu));
  const HE = [null, 'lua', 'soi', 'buom', 'vac', 'sam', 'da', 'phuong', 'tan', 'bay', 'gai'],
    VK = [null, 'lua', 'soi', 'buom', 'gai']; // số hiệu trong bản lưu
  const DAY_HE = {
    bay: { vac: 1.3, sam: 1.2, da: 2 },
    duoc: { soi: 1.25, buom: 1.15 },
    xuctu: { phuong: 1.8, tan: 2.6 },
    gai: { lua: 1.2, soi: 1.2, bay: 2.4 },
  };
  const mauDay = (k, sao, he) =>
    CAY[k].mau * (k === 'bay' ? [0, 1, 2, 3.3][sao] : 1 + (sao - 1) * 0.5) * (DAY_HE[k]?.[he] ?? 1);
  /* cây tỏa hơi ấm quanh mình ở màn băng giá */
  const nongAm = (p) =>
    !!p &&
    !p.da &&
    (p.k === 'lua' || p.k === 'duoc' || ['lua', 'phuong', 'tan', 'da'].includes(p.he) || (p.vo > 0 && p.vk === 'lua'));

  /** diem: giá khi xếp quân; tu: màn bắt đầu gặp. chieu: chiêu riêng, tu là màn bắt đầu biết dùng. */
  const LUN = {
    thuong: { ten: 'Thần lùn', mau: 170, di: 0.25, can: 42, diem: 1, tu: 1 },
    noi: {
      ten: 'Lùn đội nồi',
      mau: 470,
      di: 0.235,
      can: 46,
      diem: 2.3,
      tu: 3,
      chieu: { tu: 13, vi: 'Gõ nồi làm cây gần nhất choáng, ra đòn chậm. Đánh rơi nồi thì hết gõ.' },
    },
    nhanh: {
      ten: 'Lùn chân sáo',
      mau: 160,
      di: 0.47,
      can: 40,
      diem: 1.7,
      tu: 5,
      chieu: { tu: 24, vi: 'Lộn người né hạt đầu tiên. Hạt nổ lan thì vẫn trúng.' },
    },
    dao: {
      ten: 'Lùn đào hầm',
      mau: 260,
      di: 0.3,
      can: 44,
      diem: 2.4,
      tu: 11,
      chieu: {
        tu: 19,
        vi: 'Đào tới tận luống cà rốt rồi ăn ngược lên. Gai và Búa lôi nó lên sớm, Xúc Tu biết ngoái lại bắn.',
      },
    },
    nem: {
      ten: 'Lùn ném đá',
      mau: 330,
      di: 0.21,
      can: 38,
      diem: 2.6,
      tu: 33,
      vi: 'Đứng xa ném đá vào cây ở tận hàng sau. Hết đá mới chịu đi tiếp.',
    },
    to: {
      ten: 'Lùn khổng lồ',
      mau: 1350,
      di: 0.155,
      can: 230,
      diem: 5.6,
      tu: 15,
      chieu: { tu: 29, vi: 'Gần gục thì nổi cáu, đi và phá nhanh hơn một phần ba.' },
    },
    vua: {
      ten: 'Vua lùn',
      mau: 3300,
      di: 0.17,
      can: 260,
      diem: 0,
      tu: 10,
      chieu: { tu: 20, vi: 'Còn nửa máu thì đổi chiêu.' },
    },
  };
  const LUN_SO = ['thuong', 'noi', 'nhanh', 'dao', 'to', 'vua', 'nem']; // số hiệu trong bản lưu, chỉ được thêm vào cuối
  /** Bốn kiểu vua lùn. nua: chuyện xảy ra khi còn nửa máu. */
  const VUA = {
    thuong: { ten: 'Vua lùn', nua: 'Vệ sĩ đâu!', vi: 'Còn nửa máu thì gọi một lùn khổng lồ ra đỡ đòn.' },
    lua: {
      ten: 'Vua lùn Lửa',
      nua: 'Mưa củ cải lửa!',
      vi: 'Củ cải của nó cháy lan. Còn nửa máu thì ném năm củ một lúc.',
    },
    bang: {
      ten: 'Vua lùn Băng',
      nua: 'Đóng băng hết!',
      vi: 'Củ cải của nó làm cây đóng băng. Còn nửa máu thì đóng băng hai làn và gọi hai lùn chân sáo.',
    },
    dem: {
      ten: 'Vua lùn Bóng Đêm',
      nua: 'Đá ơi, dựng dậy!',
      vi: 'Còn nửa máu thì dựng hai bia đá giữa vườn, có lùn nấp sau.',
    },
  };
  /* ---- bùa hỗ trợ: ba công cụ luôn có trên tay từ màn 2, và thẻ bùa chọn 1 trong 3 khi đợt 2 và đợt 4 tới ---- */
  /** Sức bùa nhỏ hơn bản gốc vì vườn này chỉ năm làn tám hàng: bùa đỡ một tay chứ không thắng thay cây.
   *  hoi: giây hồi. Găng Tay dời hoặc ghép cây; Búa Thần đập một cụm lùn; Tinh Hoa siêu nạp một cây, lùn phát sáng gục thì rơi ra. */
  const BUA = {
    gang: {
      ten: 'Găng Tay',
      hoi: 6,
      gon: 'dời cây, hoặc ghép hai cây.',
      vi: 'Nhấc một cây sang ô khác, hoặc ghép lên cây cùng loại.',
    },
    bua: {
      ten: 'Búa Thần',
      hoi: 20,
      dau: 70,
      tam: 1.1,
      choang: 0.9,
      gon: 'đập choáng một cụm lùn.',
      vi: 'Đập một cụm lùn: đau, choáng, lôi kẻ đào hầm lên. Đập ổ chuột chũi thì lấp được ô đó.',
    },
    tinh: {
      ten: 'Tinh Hoa',
      hoi: 0,
      giay: 2.4,
      gon: 'siêu nạp một cây.',
      vi: 'Siêu nạp một cây: đầy máu và ra đòn dồn dập. Lùn phát sáng gục thì rơi ra.',
    },
  };
  const TINH_MAX = 3,
    BO_QUA = 75;
  /** Thẻ bùa có tác dụng tới hết màn. can: các cây phải mang theo thì thẻ mới có ích. */
  const THE_BUA = {
    nang: {
      ten: 'Nắng Rực Rỡ',
      hinh: 'nang',
      vi: 'Thêm 100 nắng ngay. Bụi Bướm tỏa nắng nhanh hơn một phần ba.',
      can: ['buom'],
    },
    lua: {
      ten: 'Hoả Long',
      hinh: 'lua',
      vi: 'Hạt lửa và Vạc Nổ đau hơn 30%, nổ rộng hơn 20%.',
      can: ['lua', 'duoc', 'vac'],
    },
    bang: { ten: 'Băng Giá', hinh: 'soi', vi: 'Sương lạnh giữ lâu hơn, đôi khi đóng băng hẳn kẻ trúng.', can: ['soi'] },
    tay: { ten: 'Nhanh Tay', hinh: 'gang', vi: 'Găng Tay và Búa Thần hồi nhanh gấp đôi, dùng được ngay.' },
    thanh: {
      ten: 'Thành Luỹ',
      hinh: 'bay',
      vi: 'Mọi Bẫy Dây Leo và cây có Vỏ Bí đầy máu, thêm một lớp giáp dày.',
      can: ['bay', 'bi'],
    },
    tinh: { ten: 'Tinh Hoa Dồi Dào', hinh: 'tinh', vi: 'Thêm 1 Tinh Hoa. Siêu nạp kéo dài gấp rưỡi.' },
    hoi: { ten: 'Hồi Hạt Thần Tốc', hinh: 'xuctu', vi: 'Mọi thẻ cây hồi nhanh hơn một phần tư.' },
    gai: { ten: 'Gai Xuyên', hinh: 'gai', vi: 'Gai Sát Đất đâm đau hơn 45% và làm chậm kẻ giẫm qua.', can: ['gai'] },
    bunhin: { ten: 'Dựng Lại Bù Nhìn', hinh: 'bunhin', vi: 'Làn đã mất bù nhìn lại có một bù nhìn mới đứng gác.' },
    lai: { ten: 'Tinh Thể Lai Tạo', hinh: 'duoc', vi: 'Cây đã lên bậc hoặc nhuộm phép ra đòn nhanh hơn 22%.' },
    sam: { ten: 'Sấm Sét', hinh: 'bua', vi: 'Búa Thần đập đau gấp đôi và lan rộng hơn.' },
    soc: {
      ten: 'Sốc Nhiệt',
      hinh: 'lua',
      vi: 'Hoa Sốc Nhiệt và Đuốc Lam nổ đau hơn 60%.',
      can: ['lua', 'duoc'],
      canDu: ['soi'],
    },
  };
  const TROI = {
    nang: 'Nắng đẹp',
    mua: 'Mưa: thẻ hồi nhanh, lửa yếu',
    suong: 'Sương mù: phía xa không thấy rõ',
    dem: 'Đêm: trời không rơi nắng',
    da: 'Chuột chũi đào đất: mấy ô không trồng được',
    hoang: 'Hoàng hôn: lùn đi nhanh, lửa cháy to, lùn khó rơi nắng',
    bang: 'Băng giá: cây chậm đi, cây lửa sưởi ấm quanh mình',
  };
  const rng = (a) => () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const choMan = (m) => Object.keys(CAY).filter((k) => CAY[k].tu <= m);

  /** Bày một màn: các đợt quân đã xếp sẵn giờ ra và làn. */
  function man(m, hat = 0, giup = 0) {
    const r = rng(m * 7919 + hat * 31 + 5),
      vua = m % 10 === 0 || (m >= 35 && m % 10 === 5),
      nuoc = m >= 23 && (m % 10 === 3 || m % 10 === 7),
      sau = m >= 28;
    const troi =
        m < 8
          ? 'nang'
          : (sau
              ? ['nang', 'mua', 'da', 'suong', 'hoang', 'dem', 'bang', 'hoang', 'dem', 'bang']
              : ['nang', 'mua', 'da', 'suong', 'nang', 'dem', 'da', 'mua', 'dem', 'suong'])[
              (m * 3 + Math.floor(m / 10)) % 10
            ],
      lan = m === 1 ? [1, 2, 3] : [0, 1, 2, 3, 4];
    /* càng về sau đội lùn càng đông và càng nhiều loại */
    const muc = (m - 1) / 149,
      dong = 1 + 0.65 * Math.max(0, Math.min(1, (m - 12) / 45)),
      tong =
        m === 1
          ? 5
          : m === 2
            ? 8
            : (9 + 2.7 * Math.pow(m - 2, 0.62) + (m % 10 === 9 ? 3 : 0) - (vua ? 4 : 0) - (troi === 'dem' ? 3 : 0)) *
              dong,
      n = m === 1 ? 2 : m < 10 ? 3 : m < 60 ? 4 : 5;
    const suc =
        (globalThis.HSKit?.muc
          ? globalThis.HSKit.muc('vuon-thu', m, 1)
          : (globalThis.MUC?.['vuon-thu']?.[m - 1] ?? 1)) *
        (1 - 0.1 * giup),
      khoe = (1 + muc * 0.74) * suc,
      dot = [],
      co = Object.keys(LUN).filter((k) => k !== 'vua' && LUN[k].tu <= m);
    const chieu = Object.fromEntries(Object.keys(LUN).map((k) => [k, !!LUN[k].chieu && m >= LUN[k].chieu.tu]));
    /* mỗi màn nghiêng về một loại quân để người chơi phải đổi cách bày */
    const chinh = m < 5 ? null : co[1 + (m % (co.length - 1))];
    let truoc = -1;
    const boc = (ds) =>
      m < 13 ? ds[Math.floor(r() * r() * ds.length)] : ds[Math.floor(Math.pow(r(), 1.6) * ds.length)];
    for (let d = 0; d < n; d++) {
      let quy = (tong * (0.6 + d * 0.42)) / (n * 0.6 + (0.42 * n * (n - 1)) / 2),
        t = d === 0 ? 0 : 2;
      const q = [],
        cuoi = d === n - 1;
      while (quy > 0.4) {
        const ds = co.filter((k) => LUN[k].diem <= quy + 0.5 && (k !== 'to' || d > 0)),
          k =
            ds.length === 0
              ? 'thuong'
              : chinh && ds.includes(chinh) && r() < (m < 13 ? 0.42 : 0.34)
                ? chinh
                : (boc(ds) ?? 'thuong');
        let c = lan[Math.floor(r() * lan.length)];
        if (c === truoc) c = lan[Math.floor(r() * lan.length)];
        if (nuoc && k === 'dao' && c === NUOC) c = NUOC + (r() < 0.5 ? -1 : 1); // đào hầm thì không chui được dưới nước
        truoc = c;
        q.push({ t, k, c });
        quy -= LUN[k].diem;
        t += ((cuoi ? 0.9 : 2.6) * (0.5 + r()) * (1 - muc * 0.35) * (d === 0 ? 2.1 : 1)) / (m < 13 ? 1 : dong);
      }
      if (cuoi && vua) q.push({ t: 1, k: 'vua', c: 2 });
      dot.push(q);
    }
    /* lùn phát sáng mang Tinh Hoa: một tên giữa màn */
    if (m > 1) {
      const L = dot.flat().filter((q) => q.k !== 'vua');
      L[Math.max(1, Math.floor(L.length * 0.45))].tinh = 1;
    }
    const oTrong = (ds) => {
      for (;;) {
        const o = [Math.floor(r() * COT), 1 + Math.floor(r() * 5)];
        if (!(nuoc && o[0] === NUOC) && !ds.some((q) => q[0] === o[0] && q[1] === o[1])) return o;
      }
    };
    const da = [];
    if (troi === 'da') while (da.length < 4 + (m % 3)) da.push(oTrong(da));
    /* bia đá cũ: đêm nào từ màn 26 cũng có, tới đợt cuối thì lùn nấp sau bia chui ra */
    const bia = [];
    if (troi === 'dem' && m >= 26) while (bia.length < 2 + (m > 70 ? 1 : 0) + (m % 2)) bia.push(oTrong(bia));
    /* lá súng mọc sẵn trên lạch nước: đủ chỗ cho bụi nắng, cây phun và bẫy */
    const be = nuoc ? (m < 80 ? [7, 5, 3] : [7, 5]) : [];
    const kv = vua ? (m < 30 ? 'thuong' : ['thuong', 'bang', 'lua', 'dem'][Math.floor(m / 5) % 4]) : null;
    return {
      m,
      troi,
      dot,
      khoe,
      suc,
      da,
      bia,
      nuoc,
      be,
      vua,
      kv,
      lan,
      chieu,
      nang: (m === 1 ? 150 : troi === 'dem' ? 300 : 175) + 50 * giup,
      the: choMan(m),
      bua: m > 1,
      hat,
    };
  }

  /**
   * Ghép thân k đang mang phép he với cây them: trả về { k, he } của cây lai, thử cả chiều ngược lại (them mới là
   * thân).
   */
  const lai = (k, he, them) => {
    const a = PHA[k]?.[he ?? '']?.[them];
    if (a) return { k, he: a };
    const b = !he && PHA[them]?.['']?.[k];
    return b ? { k: them, he: b } : null;
  };
  /** Hai cây cùng thân gộp lại thì mang phép nào; hai phép hợp nhau thì ra phép mới. */
  const gopHe = (k, a, b) => {
    if (!a || !b || a === b) return a ?? b ?? null;
    const x = PHA[k]?.[a]?.[b];
    return x && x !== a && x !== b ? x : a;
  };
  const VO_LAI = 1700,
    TOA = { duoc: { buom: 14 }, xuctu: { phuong: 10, tan: 10 }, bay: { buom: 17 }, vo: 15 }; // TOA: bao nhiêu giây thì cây lai tỏa một phần nắng
  const cayMoi = (k, c, h, sinh) => ({
    k,
    c,
    h,
    sao: 1,
    he: null,
    mau: CAY[k].mau,
    day: CAY[k].mau,
    vo: 0,
    vk: null,
    t: k === 'buom' ? 5 : k === 'vac' ? 0.9 : 0.4,
    sinh,
    gia: CAY[k].gia,
  });
  const luoi = () => Array.from({ length: COT }, () => Array(HANG).fill(null));

  class Tran {
    /**
     * the: các thẻ mang theo. su: những việc vừa xảy ra, trang vẽ đọc rồi xoá. o: lớp cây, dat: lớp gai, be: ô nào của
     * lạch nước đã có lá súng hay bè.
     */
    constructor(cfg, the) {
      Object.assign(this, {
        cfg,
        the,
        t: 0,
        nang: cfg.nang,
        o: luoi(),
        dat: luoi(),
        be: Array(HANG).fill(0),
        lun: [],
        dan: [],
        daBay: [],
        roi: [],
        hoi: Object.fromEntries(the.map((k) => [k, 0])),
        bu: Array(COT).fill(1),
        chay: [],
        dot: -1,
        cho: cfg.m === 1 ? 16 : 20,
        hang: [],
        xong: 0,
        su: [],
        diem: 0,
        ha: 0,
        id: 0,
        roiT: 6,
        r: rng(cfg.m * 13 + 3),
        hoiBua: { gang: 0, bua: 0 },
        tinh: cfg.bua ? 1 : 0,
        phu: [],
        moi: null,
        doi: 1,
        lap: 0,
        am: null,
        amT: 0,
      });
      for (const [c, h] of cfg.da) this.o[c][h] = { k: 'da', da: true };
      for (const [c, h] of cfg.bia) this.o[c][h] = { k: 'bia', da: true };
      for (const h of cfg.be) this.be[h] = 1;
    }
    /**
     * Gói trận đang đánh thành chuỗi ngắn để mở lại chơi tiếp; null là lúc này chưa gói được (vừa vào, đã ngã ngũ, hay bù nhìn đang xông lên).
     * Hạt và đá đang bay thì bỏ, nắng đang rơi tính là đã nhặt.
     */
    goi() {
      if (this.xong || this.t < 2 || this.chay.length) return null;
      const KB = Object.keys(THE_BUA),
        K = Object.keys(CAY),
        s = (n, d) =>
          Math.max(0, Math.min(36 ** d - 1, Math.round(n)))
            .toString(36)
            .padStart(d, '0'),
        nang = this.nang + this.roi.reduce((n, q) => n + (q.nhat ? 0 : q.v), 0);
      const bia = this.o
        .flatMap((cot, c) => cot.map((p, h) => (p?.k === 'bia' ? s(c * HANG + h, 2) : '')))
        .filter(Boolean);
      return [
        [this.t * 10, nang, this.dot + 1, this.cho * 10, this.diem, this.ha, this.id, this.roiT * 10, this.mat ?? 0]
          .map((n) => Math.max(0, Math.round(n)))
          .join('.'),
        this.bu.map(Number).join(''),
        this.the.map((k) => s(K.indexOf(k), 1) + s(this.hoi[k] * 10, 2)).join(''),
        this.hang.map((q) => s(LUN_SO.indexOf(q.k) + (q.tinh ? 18 : 0), 1) + q.c + s(q.t * 10, 2)).join('') || '-',
        this.o
          .flat()
          .map((p) =>
            p && !p.da
              ? s(p.c * HANG + p.h, 2) +
                s(K.indexOf(p.k), 1) +
                s(p.sao + 4 * VK.indexOf(p.vk ?? null), 1) +
                s(HE.indexOf(p.he ?? null) + (p.lai ? 16 : 0), 1) +
                s(p.mau, 3) +
                s(p.vo, 3) +
                s(p.t * 10, 2) +
                s(p.gia / 5, 2)
              : '',
          )
          .join('') || '-',
        this.lun
          .filter((e) => !e.ha)
          .map(
            (e) =>
              s(LUN_SO.indexOf(e.k), 1) +
              s(e.c + (e.len ? 5 : 0) + (e.trong ? 10 : 0), 1) +
              s((e.y + 2) * 100, 2) +
              s(e.mau, 3) +
              s(e.day, 3) +
              s((e.ngam ? 1 : 0) + (e.nhay ? 2 : 0) + (e.xong ? 4 : 0) + (e.tinh ? 8 : 0) + (e.ne ? 16 : 0), 1) +
              s(e.cham * 10, 1) +
              s(e.t, 2),
          )
          .join('') || '-',
        s(this.hoiBua.gang * 10, 2) +
          s(this.hoiBua.bua * 10, 2) +
          this.tinh +
          this.doi +
          (this.moi ? 1 : 0) +
          s(this.lap, 2) +
          this.phu.map((k) => s(KB.indexOf(k), 1)).join(''),
        s(
          this.be.reduce((n, x, h) => n + (x ? 1 << h : 0), 0),
          2,
        ) +
          s(bia.length, 1) +
          bia.join('') +
          this.dat
            .flat()
            .map((p) =>
              p
                ? s(p.c * HANG + p.h, 2) + s(p.sao, 1) + s(HE.indexOf(p.he ?? null), 1) + s(p.mau, 3) + s(p.gia / 5, 2)
                : '',
            )
            .join(''),
      ].join('.');
    }
    /**
     * Dựng lại trận từ chuỗi goi(). Trả về null khi chuỗi không khớp. Chuỗi của bản trước (chưa có bùa, chưa có lai
     * cây) vẫn mở được.
     */
    static mo(cfg, d) {
      const q = d.split('.'),
        K = Object.keys(CAY),
        n = (x) => parseInt(x, 36) || 0,
        cat = (x, d) => (x === '-' ? [] : (x.match(new RegExp(`.{${d}}`, 'g')) ?? []));
      if (q.length < 14 || q.length > 16 || !q.slice(0, 9).every((x) => /^\d+$/.test(x))) return null;
      const so = q.slice(0, 9).map(Number),
        the = cat(q[10], 3),
        T = new Tran(
          cfg,
          the.map((x) => K[n(x[0])]),
        );
      if (so[2] > cfg.dot.length || !the.length || T.the.some((k) => !k)) return null;
      Object.assign(T, {
        t: so[0] / 10,
        nang: so[1],
        dot: so[2] - 1,
        cho: so[3] / 10,
        diem: so[4],
        ha: so[5],
        id: so[6],
        roiT: so[7] / 10,
        mat: so[8],
        bu: Array.from({ length: COT }, (_, i) => (q[9][i] === '1' ? 1 : 0)),
        r: rng(cfg.m * 13 + 3 + so[0]),
      });
      the.forEach((x, i) => {
        T.hoi[T.the[i]] = n(x.slice(1)) / 10;
      });
      T.hang = cat(q[11], 4)
        .map((x) => ({
          k: LUN_SO[n(x[0]) % 18],
          c: Math.min(COT - 1, +x[1] || 0),
          t: n(x.slice(2)) / 10,
          tinh: n(x[0]) >= 18 ? 1 : 0,
        }))
        .filter((e) => e.k);
      const dung = (k, i, sao, he, mau, gia) => {
        const c = Math.floor(i / HANG),
          h = i % HANG;
        if (!k || c >= COT) return null;
        const p = cayMoi(k, c, h, -9);
        p.sao = Math.max(1, Math.min(3, sao || 1));
        p.he = he && timLai(k, he) ? he : null;
        p.day = mauDay(k, p.sao, p.he);
        p.mau = Math.min(p.day, mau);
        p.gia = gia;
        return p;
      };
      /* phần địa hình và gai; bản trước không có ô này */
      const x15 = q[15];
      if (x15) {
        const be = n(x15.slice(0, 2));
        if (cfg.nuoc) T.be = T.be.map((_, h) => (be >> h) & 1);
        for (const [c, h] of cfg.bia) if (T.o[c][h]?.k === 'bia') T.o[c][h] = null;
        const nb = n(x15[2]);
        for (const x of cat(x15.slice(3, 3 + nb * 2), 2)) {
          const i = n(x),
            c = Math.floor(i / HANG);
          if (c < COT && !T.o[c][i % HANG]) T.o[c][i % HANG] = { k: 'bia', da: true };
        }
        for (const x of cat(x15.slice(3 + nb * 2), 9)) {
          const p = dung('gai', n(x.slice(0, 2)), n(x[2]), HE[n(x[3])], n(x.slice(4, 7)), n(x.slice(7, 9)) * 5);
          if (p) T.dat[p.c][p.h] = p;
        }
      }
      for (const x of cat(q[12], 15)) {
        const v = n(x[3]),
          p = dung(K[n(x[2])], n(x.slice(0, 2)), v % 4, HE[n(x[4]) % 16], n(x.slice(5, 8)), n(x.slice(13, 15)) * 5);
        if (!p) continue;
        if (n(x[4]) >= 16) p.lai = 1;
        if (p.he === 'vac') p.nut = p.mau <= p.day * 0.33 ? 2 : p.mau <= p.day * 0.66 ? 1 : 0;
        const { c, h } = p;
        if (p.k === 'gai') {
          T.dat[c][h] ??= p;
          continue;
        } /* bản trước để gai chung lớp với cây */
        if (T.o[c][h]?.k === 'bia' && !x15) T.o[c][h] = null;
        if (T.o[c][h]) continue;
        if (T.nuocO(c, h)) T.be[h] = 1;
        p.vo = n(x.slice(8, 11));
        p.vk = p.vo > 0 ? (VK[v >> 2] ?? null) : null;
        p.t = n(x.slice(11, 13)) / 10;
        T.o[c][h] = p;
      }
      for (const x of cat(q[13], 14)) {
        const k = LUN_SO[n(x[0])];
        if (!k) continue;
        const c = n(x[10]),
          cc = n(x[1]),
          lan = Math.min(COT - 1, cc % 5),
          e = Object.assign(T.them(k, lan, n(x.slice(2, 4)) / 100 - 2), {
            mau: n(x.slice(4, 7)),
            day: n(x.slice(7, 10)),
            cham: n(x[11]) / 10,
            ngam: (c & 1) > 0,
            nhay: (c & 2) > 0,
            t: n(x.slice(12, 14)),
          });
        if (c & 4) e.xong = true;
        if (c & 8) e.tinh = 1;
        if (c & 16) e.ne = true;
        if (cc % 10 >= 5) e.len = true;
        if (cc >= 10) e.trong = true;
        if (k === 'to' && cfg.chieu.to) e.cau = e.mau <= e.day * 0.42;
        if (k === 'vua') e.nua = e.mau <= e.day * 0.5;
        if (k === 'nem') e.da = Math.max(0, 6 - Math.floor(Math.max(0, e.t - 9) / 6));
      }
      /* phần bùa; trận gói từ trước khi có bùa thì không có ô này */
      const b = q[14];
      if (b && cfg.bua) {
        const KB = Object.keys(THE_BUA);
        T.hoiBua = { gang: n(b.slice(0, 2)) / 10, bua: n(b.slice(2, 4)) / 10 };
        T.tinh = Math.min(TINH_MAX, +b[4] || 0);
        T.doi = +b[5] ? 1 : 0;
        T.lap = n(b.slice(7, 9));
        T.phu = [...new Set([...b.slice(9)].map((x) => KB[n(x)]).filter(Boolean))];
        if (+b[6]) T.moi = T.rut();
        cfg.da.forEach(([c, h], i) => {
          if (T.lap & (1 << i) && T.o[c][h]?.da) T.o[c][h] = null;
        });
      }
      return T;
    }
    cay(c, h) {
      const p = this.o[c]?.[h];
      return p && !p.da ? p : null;
    }
    gai(c, h) {
      return this.dat[c]?.[h] ?? null;
    }
    /** Thứ người chơi chạm vào ở ô này: cây trước, không có cây thì gai. */
    tren(c, h) {
      return this.cay(c, h) ?? this.gai(c, h);
    }
    /** Ô nước chưa có lá súng hay bè: chỉ gai và vỏ bí thả xuống được. */
    nuocO(c, h) {
      return !!this.cfg.nuoc && c === NUOC && !this.be[h];
    }
    /**
     * Thả thẻ k xuống ô (c, h) thì ra gì: { v, tang, k, he } hoặc null.
     * v: 'moi' trồng mới, 'luon' luồn gai dưới cây, 'be' thả vỏ bí làm bè, 'sao' lên bậc, 'vo' úp vỏ, 'nhuom' lai ra cây khác. tang: 'cay', 'dat' (lớp gai) hay 'vo'.
     */
    xem(k, c, h) {
      if (c < 0 || c >= COT || h < 0 || h >= HANG || !this.cfg.lan.includes(c)) return null;
      const p = this.o[c][h],
        d = this.dat[c][h];
      if (p?.da || p?.k === 'vac') return null;
      if (k === 'gai') {
        if (p?.vo > 0 && PHA.vo[p.vk ?? '']?.gai) return { v: 'nhuom', tang: 'vo', he: 'gai' };
        if (d) return d.sao < 3 ? { v: 'sao', tang: 'dat' } : null;
        return { v: p ? 'luon' : 'moi', tang: 'dat' };
      }
      if (!p) {
        const he = d && PHA.gai[d.he ?? '']?.[k];
        if (he) return { v: 'nhuom', tang: 'dat', he };
        if (this.nuocO(c, h)) return k === 'bi' ? { v: 'be', tang: 'cay' } : null;
        return k === 'bi' ? null : { v: 'moi', tang: 'cay' };
      }
      if (k === 'bi') return p.vo < CAY.bi.mau * 0.7 ? { v: 'vo', tang: 'vo' } : null;
      if (p.k === k) return p.sao < 3 ? { v: 'sao', tang: 'cay' } : null;
      const x = lai(p.k, p.he, k);
      if (x) return { v: 'nhuom', tang: 'cay', ...x };
      const v = p.vo > 0 && PHA.vo[p.vk ?? '']?.[k];
      return v ? { v: 'nhuom', tang: 'vo', he: v } : null;
    }
    kieu(k, c, h) {
      return this.xem(k, c, h)?.v ?? null;
    }
    /** Công thức sẽ ra khi thả thẻ k xuống ô này, null khi không phải lai. */
    seRa(k, c, h) {
      const x = this.xem(k, c, h);
      if (!x) return null;
      const p = x.tang === 'dat' ? this.dat[c][h] : this.o[c][h];
      return x.v === 'nhuom'
        ? timLai(x.tang === 'vo' ? 'vo' : x.tang === 'dat' ? 'gai' : x.k, x.he, p.sao)
        : x.v === 'sao'
          ? timLai(p.k, p.he, p.sao + 1)
          : null;
    }
    duoc(k) {
      return this.the.includes(k) && this.hoi[k] <= 0 && this.nang >= CAY[k].gia;
    }
    trong(k, c, h) {
      const x = this.duoc(k) && this.xem(k, c, h);
      if (!x) return null;
      const { v, tang } = x,
        gia = CAY[k].gia;
      this.nang -= gia;
      this.hoi[k] = this.hoiCay(k);
      const L = tang === 'dat' ? this.dat : this.o,
        p = L[c][h];
      let ra = null;
      if (v === 'moi' || v === 'luon') L[c][h] = cayMoi(k, c, h, this.t);
      else if (v === 'be') this.be[h] = 1;
      else {
        p.gia += gia;
        if (v === 'vo') p.vo = Math.max(CAY.bi.mau, p.vk ? VO_LAI : 0);
        else if (tang === 'vo') {
          p.vk = x.he;
          p.vo = VO_LAI;
          ra = timLai('vo', p.vk);
        } else {
          if (v === 'sao') p.sao += 1;
          this.hoa(p, x.k ?? p.k, v === 'sao' ? p.he : x.he);
          ra = timLai(p.k, p.he, p.sao);
        }
      }
      this.su.push({ k: 'trong', v, cay: k, c, h, tang, lai: ra?.ma });
      return v;
    }
    /** Cây đổi thân hoặc đổi phép: tính lại máu và đầy máu. */
    hoa(p, k, he) {
      p.k = k;
      p.he = he ?? null;
      p.day = mauDay(k, p.sao, p.he);
      p.mau = p.day;
      p.nut = 0;
      delete p.ts;
      delete p.tia;
      if (p.t > 2) p.t = 1;
    }
    /** Số giây hồi thẻ cây, đã tính mưa và thẻ bùa. */
    hoiCay(k) {
      return CAY[k].hoi * (this.cfg.troi === 'mua' ? 0.7 : 1) * (this.co('hoi') ? 0.75 : 1);
    }
    hoiCua(k) {
      return BUA[k].hoi * (this.co('tay') ? 0.5 : 1);
    }
    co(k) {
      return this.phu.includes(k);
    }

    /* ---- công cụ ---- */
    /**
     * Nhấc cây ở (c, h) sang (c1, h1): { v: 'doi' ô trống, 'ghep' cùng loại, 'nhuom' lai; k, he, sao của cây ra được },
     * null là không được.
     */
    xemNhac(c, h, c1, h1) {
      const p = this.tren(c, h);
      if (
        !p ||
        p.k === 'vac' ||
        (c === c1 && h === h1) ||
        c1 < 0 ||
        c1 >= COT ||
        h1 < 0 ||
        h1 >= HANG ||
        !this.cfg.lan.includes(c1)
      )
        return null;
      const o = this.o[c1][h1];
      if (o?.da || o?.k === 'vac') return null;
      const q = p.k === 'gai' ? this.dat[c1][h1] : o;
      if (!q) return p.k !== 'gai' && this.nuocO(c1, h1) ? null : { v: 'doi' };
      if (q.k === p.k) {
        const he = gopHe(q.k, q.he, p.he),
          moi = he && he !== q.he && he !== p.he;
        return q.sao + p.sao <= 3 || moi
          ? { v: moi ? 'nhuom' : 'ghep', k: q.k, he, sao: Math.min(3, q.sao + p.sao) }
          : null;
      }
      const x = (!p.he && lai(q.k, q.he, p.k)) || (!q.he && lai(p.k, p.he, q.k));
      return x ? { v: 'nhuom', ...x, sao: x.k === q.k ? q.sao : p.sao } : null;
    }
    kieuNhac(...o) {
      return this.xemNhac(...o)?.v ?? null;
    }
    nhac(c, h, c1, h1) {
      const x = this.cfg.bua && this.hoiBua.gang <= 0 && this.xemNhac(c, h, c1, h1);
      if (!x) return null;
      const { v } = x,
        p = this.tren(c, h),
        L = p.k === 'gai' ? this.dat : this.o,
        q = L[c1][h1];
      L[c][h] = null;
      let ra = null;
      if (v === 'doi') {
        p.c = c1;
        p.h = h1;
        p.sinh = this.t;
        L[c1][h1] = p;
      } else {
        q.sao = x.sao;
        if (p.vo > q.vo) {
          q.vo = p.vo;
          q.vk = p.vk;
        }
        q.gia += p.gia;
        this.hoa(q, x.k, x.he);
        ra = timLai(q.k, q.he, q.sao);
      }
      this.hoiBua.gang = this.hoiCua('gang');
      this.su.push({ k: 'nhac', v, c: c1, h: h1, c0: c, h0: h, lai: ra?.ma });
      return v;
    }
    tamBua() {
      return this.co('sam') ? 1.7 : BUA.bua.tam;
    }
    dauBua() {
      return BUA.bua.dau * (this.co('sam') ? 2 : 1);
    }
    /** Búa Thần đập vào ô (c, h): cụm lùn trong tầm, ổ chuột chũi, bia đá, hoặc cây bậc 3 (tốn 50 nắng, nạp ngắn). */
    dap(c, h) {
      if (!this.cfg.bua || this.hoiBua.bua > 0 || c < 0 || c >= COT || h < -1 || h >= HANG) return null;
      const y = h + 0.5,
        R = this.tamBua(),
        n = this.dauBua(),
        ds = this.lun.filter((e) => !e.ha && Math.hypot(e.x - c, (e.y - y) * 0.95) <= R),
        p = this.cay(c, h);
      let v = null;
      if (ds.length) {
        v = 'dap';
        for (const e of ds) {
          this.keoLen(e);
          e.nhay = false;
          if (e.k === 'noi') this.roiNoi(e);
          e.choang = Math.max(e.choang, e.k === 'vua' ? 0.4 : BUA.bua.choang);
          this.danh(e, n, null, 'bua');
        }
      } else if (this.o[c][h]?.k === 'bia') {
        v = 'pha';
        this.phaBia(c, h);
      } else if (this.o[c][h]?.da) {
        v = 'lap';
        this.o[c][h] = null;
        this.lap |= 1 << this.cfg.da.findIndex((q) => q[0] === c && q[1] === h);
      } else if (p && (p.sao === 3 || (timLai(p.k, p.he, p.sao)?.bac ?? 0) >= 3) && this.nang >= 50) {
        v = 'vang';
        this.nang -= 50;
        p.mau = Math.min(p.day, p.mau + p.day * 0.35);
        p.sieu = Math.max(p.sieu ?? 0, 1.8);
        p.t = 0;
      } else return null;
      this.hoiBua.bua = this.hoiCua('bua');
      this.su.push({ k: 'bua', v, c, h, R, n: ds.length });
      return v;
    }
    phaBia(c, h) {
      this.o[c][h] = null;
      this.su.push({ k: 'phabia', c, h });
    }
    /** Lôi kẻ đào hầm lên mặt đất, nó quên luôn chuyện đào vòng ra sau. */
    keoLen(e) {
      if (!e.ngam) return;
      e.ngam = false;
      this.su.push({ k: 'troi', e });
    }
    roiNoi(e) {
      if (e.trong) return;
      e.trong = true;
      this.su.push({ k: 'roinoi', e });
    }
    /** Tinh Hoa: đầy máu, siêu nạp vài giây, và một cú bộc phát riêng của từng loại cây. */
    nap(c, h) {
      const p = this.tren(c, h);
      if (!this.cfg.bua || this.tinh <= 0 || !p || p.k === 'vac') return false;
      const y = h + 0.5,
        song = this.lun.filter((e) => !e.ha),
        day = (e, d) => {
          e.y = Math.max(-0.6, e.y - d * (e.k === 'to' || e.k === 'vua' ? 0.33 : 1));
        };
      this.tinh -= 1;
      p.mau = p.day;
      p.sieu = BUA.tinh.giay * (this.co('tinh') ? 1.5 : 1);
      p.t = 0.05;
      p.met = p.bang = 0;
      if (p.k === 'buom') {
        p.t = 11.5;
        for (let i = 0; i < 6; i++) this.roiNang(c + (this.r() - 0.5) * 1.2, y - 0.2 + (this.r() - 0.5), 25, 'cay');
      } else if (p.k === 'bay' || p.k === 'bi') {
        p.vo = Math.max(p.vo, 700);
        for (const e of song)
          if (Math.hypot(e.x - c, (e.y - y) * 0.95) <= 1.9) {
            this.danh(e, p.he === 'lua' || p.he === 'da' ? 120 : 80, null, 'no');
            day(e, 1.15);
          }
      } else if (p.k === 'gai') {
        for (const e of song)
          if (Math.abs(e.x - c) < 0.5) {
            this.keoLen(e);
            this.danh(e, p.he === 'bay' ? 200 : 120, p.he === 'soi' ? 'soi' : null, 'gai');
          }
      } else if (p.k === 'duoc') {
        for (const e of song)
          if (Math.abs(e.x - c) < 0.5 && e.y < y) this.danh(e, 130, p.he === 'soi' ? 'lam' : 'lua', 'no');
      } else if (p.k === 'sam') {
        for (const e of song)
          if (Math.abs(e.x - c) < 1.5 && e.y < y + 0.4 && e.y > y - 4.5) {
            this.danh(e, 80, null, 'het');
            day(e, 1.4);
          }
      }
      this.su.push({ k: 'sieu', p });
      return true;
    }

    /* ---- thẻ bùa ---- */
    /** Ba thẻ của đợt này: cùng màn, cùng đợt thì cùng ba thẻ, nên tải lại trang không đổi được bài. */
    rut() {
      const r = rng(this.cfg.m * 401 + this.dot * 53 + this.doi * 17 + (this.cfg.hat ?? 0) * 7 + 2),
        ds = Object.keys(THE_BUA).filter(
          (k) =>
            !this.co(k) &&
            (k !== 'bunhin' || this.cfg.lan.some((c) => !this.bu[c])) &&
            (!THE_BUA[k].can || THE_BUA[k].can.some((q) => this.the.includes(q))) &&
            (THE_BUA[k].canDu ?? []).every((q) => this.the.includes(q)),
        ),
        ra = [];
      while (ra.length < 3 && ds.length) ra.push(ds.splice(Math.floor(r() * ds.length), 1)[0]);
      return ra;
    }
    doiThe() {
      if (!this.moi || !this.doi) return false;
      this.doi = 0;
      this.moi = this.rut();
      return true;
    }
    /** Chọn một thẻ đang mời; k rỗng là bỏ qua lấy nắng. */
    chonThe(k) {
      if (!this.moi || (k && !this.moi.includes(k))) return false;
      this.moi = null;
      if (!k) {
        this.nang += BO_QUA;
        return true;
      }
      this.phu.push(k);
      if (k === 'nang') this.nang += 100;
      else if (k === 'tay') this.hoiBua = { gang: 0, bua: 0 };
      else if (k === 'tinh') this.tinh = Math.min(TINH_MAX, this.tinh + 1);
      else if (k === 'thanh') {
        for (const p of this.o.flat())
          if (p && !p.da && (p.k === 'bay' || p.vo > 0)) {
            p.mau = p.day;
            p.vo = Math.max(p.vo, 500);
          }
      } else if (k === 'bunhin') {
        const c = this.cfg.lan.find((q) => !this.bu[q]);
        if (c !== undefined) this.bu[c] = 1;
      }
      this.su.push({ k: 'the', the: k });
      return true;
    }
    /** Xẻng: bứng cây trước, ô chỉ còn gai thì bứng gai. */
    xuc(c, h) {
      const p = this.tren(c, h);
      if (!p) return false;
      this.nang += Math.round((p.gia * 0.5) / 5) * 5;
      (p.k === 'gai' ? this.dat : this.o)[c][h] = null;
      this.su.push({ k: 'xuc', c, h });
      return true;
    }
    nhat(q) {
      if (q.nhat) return;
      q.nhat = true;
      this.nang += q.v;
      this.su.push({ k: 'nhat', q });
    }
    them(k, c, y = -0.55) {
      const L = LUN[k],
        { m, suc, khoe, chieu } = this.cfg,
        mau =
          L.mau *
          (k === 'vua' ? (0.72 + m / 95) * suc * (m % 10 ? 0.72 : 1) : khoe * (k === 'dao' && chieu.dao ? 0.75 : 1)),
        e = {
          id: (this.id += 1),
          k,
          c,
          x: c,
          y,
          mau,
          day: mau,
          cham: 0,
          choang: 0,
          nong: 0,
          ngam: k === 'dao',
          nhay: k === 'nhanh',
          an: 0,
          t: 0,
          goi: 6,
          ha: false,
        };
      if (k === 'nem') e.da = 6;
      this.lun.push(e);
      return e;
    }
    danh(e, n, he, tu) {
      if (e.ha) return;
      const nong = he === 'lua' || he === 'lam';
      if (this.co('lua') && (nong || tu === 'vac')) n *= 1.3;
      if (nong && this.cfg.troi === 'hoang') n *= 1.15;
      e.mau -= n;
      e.dau = 0.12;
      if (nong) e.nong = 2.6;
      if (he === 'soi' || he === 'lam') {
        const b = this.co('bang');
        e.cham = Math.max(e.cham, b ? 3.4 : 2.4);
        if (b && this.r() < 0.24) e.choang = Math.max(e.choang, e.k === 'vua' ? 0.25 : 1.1);
      }
      if (e.mau <= 0) {
        e.ha = true;
        if (e.tinh) {
          this.tinh = Math.min(TINH_MAX, this.tinh + 1);
          this.su.push({ k: 'tinh', e });
        }
        if (this.cfg.troi === 'hoang' && e.k !== 'thuong' && e.k !== 'vua')
          this.roiNang(e.x, Math.max(0, e.y), 25, 'cay');
        this.ha += 1;
        this.diem += Math.round((LUN[e.k].diem || 20) * 20);
        this.su.push({ k: 'ha', e, tu });
        return;
      }
      if (e.k === 'noi' && e.mau <= e.day * 0.42) this.roiNoi(e);
      if (e.k === 'to' && this.cfg.chieu.to && !e.cau && e.mau <= e.day * 0.42) {
        e.cau = true;
        this.su.push({ k: 'cau', e });
      }
      if (e.k === 'vua' && this.cfg.chieu.vua && !e.nua && e.mau <= e.day * 0.5) {
        e.nua = true;
        this.vuaNua(e);
      }
    }
    no(c, y, R, n, he, tru) {
      if (this.co('lua')) R *= 1.2;
      for (const e of this.lun)
        if (!e.ha && e !== tru && Math.hypot(e.x - c, (e.y - y) * 0.95) <= R) {
          this.keoLen(e);
          this.danh(e, tru === 'vac' && e.k === 'to' ? n * TO_SO_VAC : n, he, tru === 'vac' ? 'vac' : 'no');
        }
      if (tru === 'vac')
        for (let q = 0; q < COT; q++)
          for (let h = 0; h < HANG; h++)
            if (this.o[q][h]?.k === 'bia' && Math.hypot(q - c, (h + 0.5 - y) * 0.95) <= R) this.phaBia(q, h);
    }
    roiNang(c, y, v, tu) {
      const q = { id: (this.id += 1), x: c + (this.r() - 0.5) * 0.4, y, v, t: 0, tu, nhat: false };
      this.roi.push(q);
      this.su.push({ k: 'nang', q });
    }

    buoc(dt) {
      if (this.xong) return;
      this.t += dt;
      for (const k in this.hoi) this.hoi[k] = Math.max(0, this.hoi[k] - dt);
      for (const k in this.hoiBua) this.hoiBua[k] = Math.max(0, this.hoiBua[k] - dt);
      const mua = this.cfg.troi === 'mua';
      if (this.cfg.troi !== 'dem' && (this.roiT -= dt) < 0) {
        this.roiT = 7.5;
        this.roiNang(this.cfg.lan[Math.floor(this.r() * this.cfg.lan.length)], 1 + this.r() * 5, 25, 'troi');
      }
      for (const q of this.roi) {
        q.t += dt;
        if (q.t > 3.2) this.nhat(q);
      }
      this.roi = this.roi.filter((q) => !q.nhat);
      /* đợt quân */
      if (this.dot < this.cfg.dot.length - 1) {
        this.cho -= dt;
        const het = this.dot >= 0 && !this.hang.length && this.lun.length === 0;
        if (this.cho <= 0) {
          this.dot += 1;
          const cuoi = this.dot === this.cfg.dot.length - 1;
          this.hang = this.cfg.dot[this.dot].map((q) => ({ ...q }));
          this.cho = 26 + this.cfg.dot[this.dot].at(-1).t;
          this.su.push({ k: 'dot', n: this.dot, cuoi });
          if (this.cfg.bua && (this.dot === 1 || this.dot === 3)) this.moi = this.rut();
          if (cuoi) this.biaMo();
        } else if (het && this.cho > 4) this.cho = 4;
      }
      for (const q of this.hang)
        if ((q.t -= dt) <= 0) {
          const e = this.them(q.k, q.c);
          if (q.tinh) e.tinh = 1;
        }
      this.hang = this.hang.filter((q) => q.t > 0);
      this.cayLam(dt, mua);
      this.danBay(dt, mua);
      this.lunDi(dt);
      for (const d of this.daBay)
        if ((d.t += dt) >= d.lau) {
          d.xong = true;
          const p = this.cay(d.c, d.h);
          this.su.push({ k: 'rotda', c: d.c, h: d.h, lua: d.lua });
          if (p && p.k !== 'vac') this.dauCay(p, d.n);
        }
      this.daBay = this.daBay.filter((d) => !d.xong);
      for (const b of this.chay) {
        b.y -= dt * 5.2;
        for (const e of this.lun)
          if (!e.ha && Math.abs(e.x - b.c) < 0.6 && Math.abs(e.y - b.y) < 0.55 && !b.da.has(e.id)) {
            b.da.add(e.id);
            e.ngam = false;
            this.danh(e, e.k === 'vua' ? 700 : 9999, null, 'bu');
          }
      }
      this.chay = this.chay.filter((b) => b.y > -1.4);
      this.lun = this.lun.filter((e) => !e.ha);
      if (!this.xong && this.dot === this.cfg.dot.length - 1 && !this.hang.length && !this.lun.length) {
        this.xong = 1;
        this.diem += this.bu.filter(Boolean).length * 100 + Math.floor(this.nang / 5);
        this.su.push({ k: 'thang' });
      }
    }
    /** Đợt cuối: lùn nấp sau bia đá còn đứng chui ra ngay giữa vườn. */
    biaMo() {
      let n = 0;
      this.o.forEach((cot, c) =>
        cot.forEach((p, h) => {
          if (p?.k !== 'bia' || n >= (this.cfg.m < 80 ? 2 : 3)) return;
          const e = this.them(n === 0 ? 'noi' : 'thuong', c, h + 0.55);
          e.choang = 1;
          n += 1;
          this.su.push({ k: 'bia', e, c, h });
        }),
      );
    }

    /* ---- cây ---- */
    /**
     * Cây làm nhanh hay chậm lúc này: lạnh thì chậm, đứng gần lửa thì ấm, bị gõ nồi thì choáng, bị đóng băng thì đứng
     * im.
     */
    nhipO(p) {
      if (p.bang > 0) return 0;
      return (p.met > 0 ? 0.7 : 1) * (this.cfg.troi === 'bang' ? (this.amO(p.c, p.h) ? 1.1 : 0.85) : 1);
    }
    /** Ô này có được cây lửa ở quanh sưởi không. Tính lại nửa giây một lần. */
    amO(c, h) {
      if (!this.am || this.t >= this.amT) {
        this.amT = this.t + 0.5;
        const L = (this.am = luoi());
        for (let i = 0; i < COT; i++)
          for (let j = 0; j < HANG; j++)
            if (nongAm(this.o[i][j]) || nongAm(this.dat[i][j]))
              for (let a = -1; a < 2; a++)
                for (let b = -1; b < 2; b++) if (L[i + a] && j + b >= 0 && j + b < HANG) L[i + a][j + b] = 1;
      }
      return !!this.am[c][h];
    }
    /** Trong làn c có lùn ở phía trên (hg -1) hoặc phía dưới (hg 1) hàng y không. */
    coLun(c, y, hg = -1) {
      return this.lun.some(
        (e) => !e.ha && !e.ngam && Math.abs(e.x - c) < 0.5 && (hg < 0 ? e.y < y + 0.15 && e.y > -0.35 : e.y > y + 0.15),
      );
    }
    toaNang(p, chu, ten, dt, v = 25) {
      p[ten] = (p[ten] ?? chu * 0.5) - dt * (this.co('nang') ? 1.35 : 1);
      if (p[ten] <= 0) {
        p[ten] = chu;
        p.toa = 0.4;
        this.roiNang(p.c, p.h + 0.4, v, 'cay');
      }
    }
    cayLam(dt0, mua) {
      for (let c = 0; c < COT; c++)
        for (let h = 0; h < HANG; h++) {
          const d = this.dat[c][h];
          if (d) this.gaiDam(d, dt0);
          const p = this.cay(c, h);
          if (!p) continue;
          const y = h + 0.5,
            s = p.sao,
            sieu = p.sieu > 0,
            dt = dt0 * this.nhipO(p);
          if (sieu) p.sieu -= dt0;
          const nhip = this.co('lai') && (s > 1 || p.he) ? 1 / 1.22 : 1;
          p.t -= dt;
          for (const x of ['met', 'bang', 'dau', 'phun', 'toa']) if (p[x] > 0) p[x] -= dt0;
          if (p.tr > 0) p.tr -= dt;
          const chu = TOA[p.k]?.[p.he];
          if (chu) this.toaNang(p, chu, 'ts', dt);
          if (p.vo > 0 && p.vk === 'buom') this.toaNang(p, TOA.vo, 'tv', dt);
          if (p.bang > 0) continue;
          if (p.k === 'buom') {
            if (p.t <= 0) {
              p.t = 11.5 / (this.co('nang') ? 1.35 : 1);
              p.phun = 0.4;
              this.roiNang(c, y - 0.1, [0, 25, 50, 80][s], 'cay');
            }
          } else if (p.k === 'xuctu' || p.k === 'soi' || p.k === 'lua') {
            if (p.he === 'tan' && (p.tia = (p.tia ?? 4) - dt) <= 0) {
              if (this.coLun(c, y)) {
                p.tia = 9;
                p.phun = 0.5;
                for (const e of this.lun)
                  if (!e.ha && Math.abs(e.x - c) < 0.5 && e.y < y) {
                    this.keoLen(e);
                    this.danh(e, 280, 'lua', 'no');
                  }
                this.su.push({ k: 'tia', p });
              } else p.tia = 0.4;
            }
            if (p.t <= 0) {
              const lan = p.he === 'tan' ? [c - 1, c, c + 1].filter((x) => this.cfg.lan.includes(x)) : [c];
              if (lan.some((x) => this.coLun(x, y)))
                this.phunHat(p, lan, -1, sieu, nhip, mua); /* xúc tu mềm, ngoái lại bắn được kẻ ở sau lưng */
              else if (p.k === 'xuctu' && this.coLun(c, y, 1)) this.phunHat(p, [c], 1, sieu, nhip, mua);
            }
          } else if (p.k === 'sam') {
            if (
              p.t <= 0 &&
              this.lun.some((e) => !e.ha && !e.ngam && Math.abs(e.x - c) < 1.5 && e.y < y + 0.2 && e.y > y - 2.3)
            ) {
              p.t = sieu ? 0.8 : 2.7 * nhip;
              p.phun = 0.5;
              for (const e of this.lun)
                if (!e.ha && !e.ngam && Math.abs(e.x - c) < 1.5 && e.y < y + 0.2 && e.y > y - 2.3) {
                  this.danh(e, [0, 40, 72, 115][s], null, 'het');
                  e.y -= (e.k === 'to' ? 0.12 : e.k === 'vua' ? 0.03 : 0.38) * (1 + s * 0.12);
                  e.choang = Math.max(e.choang, 0.25);
                }
              this.su.push({ k: 'het', p });
            }
          } else if (p.k === 'vac') {
            if (p.t <= 0) {
              this.o[c][h] = null;
              this.no(c, y, 1.62, 1250, null, 'vac');
              this.su.push({ k: 'no', c, y, R: 1.62 });
            }
          }
        }
    }
    /** Một loạt hạt của cây phun. lan: các làn bắn; hg: -1 bắn lên, 1 bắn ngược xuống. */
    phunHat(p, lan, hg, sieu, nhip, mua) {
      const s = p.sao,
        y = p.h + 0.5,
        dan = (c, x, lech, o) =>
          this.dan.push({ c, x, y: y + hg * (0.35 + lech), hg, sao: s, id: (this.id += 1), ...o });
      let he = p.k === 'xuctu' ? p.he : p.k;
      p.phun = 0.25;
      p.quay = hg;
      if (p.k === 'lua' && p.he === 'soi') {
        p.xen = !p.xen;
        he = p.xen ? 'lua' : 'soi';
        p.t = sieu ? 0.4 : 1.7 * nhip;
        dan(p.c, p.c, 0, { n: [0, 36, 66, 108][s] * (mua && he === 'lua' ? 0.65 : 1), he, soc: 1 });
      } else if (p.k === 'lua') {
        p.t = sieu ? 0.42 : 1.9 * nhip;
        dan(p.c, p.c, 0, { n: [0, 36, 66, 108][s] * (mua ? 0.65 : 1), he });
      } else if (p.k === 'soi') {
        p.t = sieu ? 0.26 : 1.25 * nhip;
        dan(p.c, p.c, 0, { n: [0, 21, 38, 62][s], he });
      } else if (he === 'vac') {
        p.t = sieu ? 0.5 : 1.9 * nhip;
        dan(p.c, p.c, 0, { n: [0, 34, 62, 102][s], he });
      } else if (he === 'tan') {
        he = 'lua';
        p.t = sieu ? 0.5 : 1.3 * nhip;
        for (const c of lan) dan(c, p.c, 0, { n: [0, 44, 64, 92][s], he });
      } else {
        const n = he === 'lua' ? 30 : he === 'phuong' ? 34 : 23;
        if (he === 'phuong') he = 'lua';
        p.t = sieu ? 0.26 : 1.25 * nhip;
        for (let i = 0; i < s; i++) dan(p.c, p.c + (s > 1 ? (i - (s - 1) / 2) * 0.16 : 0), i * 0.12, { n, he });
      }
      this.su.push({ k: 'phun', p, he });
    }
    /** Lớp gai: đâm kẻ đứng trên. Luồn dưới chân cây khác thì đâm cả kẻ đang cắn cây đó. */
    gaiDam(d, dt) {
      const y = d.h + 0.5,
        tren = y - 0.55 - (this.cay(d.c, d.h) ? 0.5 : 0),
        n =
          [0, 34, 62, 100][d.sao] *
          ({ lua: 1.5, bay: 2, soi: 1.1 }[d.he] ?? 1) *
          (this.co('gai') ? 1.45 : 1) *
          (d.sieu > 0 ? 3 : 1) *
          (this.cfg.troi === 'bang' ? (this.amO(d.c, d.h) ? 1.1 : 0.85) : 1);
      if (d.sieu > 0) d.sieu -= dt;
      let co = false;
      for (const e of this.lun)
        if (!e.ha && Math.abs(e.x - d.c) < 0.5 && e.y > tren && e.y < y + 0.55) {
          co = true;
          this.keoLen(e);
          if (d.he === 'bay' && e.nhay) {
            e.nhay = false;
            this.su.push({ k: 'vuong', e });
          }
          this.danh(e, n * dt, null, 'gai');
          if (d.he === 'soi') e.cham = Math.max(e.cham, 0.8);
          else if (this.co('gai')) e.cham = Math.max(e.cham, 0.4);
          if (e.k === 'to' || e.k === 'vua') d.mau -= 130 * dt;
        }
      d.dam = co ? 0.2 : 0;
      if (d.mau <= 0) this.chet(d);
    }
    danBay(dt, mua) {
      for (const d of this.dan) {
        const y0 = d.y,
          len = d.hg < 0;
        d.y += d.hg * dt * 6.4;
        if (!d.duoc && d.he !== 'vac') {
          const q = this.cay(d.c, Math.floor(d.y));
          if (q?.k === 'duoc') {
            if (q.he === 'soi') {
              d.duoc = true;
              d.n *= [0, 1.7, 2.1, 2.6][q.sao];
              d.he = 'lam';
            } else if (d.he !== 'soi') {
              d.duoc = true;
              if (d.he !== 'lua' || d.n < 36) {
                d.n *= [0, 1.6, 2, 2.5][q.sao] * (mua ? 0.8 : 1);
                d.he = 'lua';
              }
            }
          }
        }
        let e = null;
        for (const q of this.lun)
          if (
            !q.ha &&
            !q.ngam &&
            q.id !== d.trat &&
            Math.abs(q.x - d.c) < 0.5 &&
            (len
              ? q.y <= y0 + 0.2 && q.y >= d.y - 0.22 && (!e || q.y > e.y)
              : q.y >= y0 - 0.2 && q.y <= d.y + 0.22 && (!e || q.y < e.y))
          )
            e = q;
        if (!e) continue;
        /* chân sáo né hạt đầu tiên, trừ hạt nổ lan */
        if (
          e.k === 'nhanh' &&
          this.cfg.chieu.nhanh &&
          !e.ne &&
          !(e.choang > 0) &&
          (!d.he || d.he === 'soi' || d.he === 'buom')
        ) {
          e.ne = true;
          d.trat = e.id;
          if (!this.cay(e.c, Math.floor(e.y + 0.75))) e.y += 0.3;
          this.su.push({ k: 'ne', e });
          continue;
        }
        d.ha = true;
        const lanh = e.cham > 0,
          nong = e.nong > 0,
          them = this.co('soc') ? 1.6 : 1;
        this.danh(e, d.n, d.he === 'vac' ? null : d.he, 'dan');
        if (d.soc && (d.he === 'lua' ? lanh : nong)) {
          for (const q of this.lun)
            if (!q.ha && !q.ngam && Math.hypot(q.x - e.x, (q.y - e.y) * 0.95) <= 1.3)
              q.choang = Math.max(q.choang, q.k === 'vua' ? 0.2 : 0.8);
          this.no(e.x, e.y, 1.3, d.n * 1.6 * them, null, 0);
          this.su.push({ k: 'soc', e });
        } else if (d.he === 'lua') this.no(e.x, e.y, 1.05, d.n * 0.45, null, e);
        else if (d.he === 'lam') this.no(e.x, e.y, 1.15, d.n * 0.45 * them, 'soi', e);
        else if (d.he === 'vac') {
          for (const q of this.lun)
            if (!q.ha && Math.hypot(q.x - e.x, (q.y - e.y) * 0.95) <= 1.25)
              q.choang = Math.max(q.choang, q.k === 'vua' ? 0.08 : 0.25);
          this.no(e.x, e.y, 1.25, d.n * 0.65, null, e);
        }
        if (d.he === 'buom') {
          this.dem = (this.dem ?? 0) + 1;
          if (this.dem % 7 === 0) this.roiNang(e.x, e.y, 15, 'cay');
        }
        this.su.push({ k: 'trung', e, d });
      }
      this.dan = this.dan.filter((d) => !d.ha && d.y > -0.7 && d.y < HANG + 0.4);
    }
    chet(p) {
      if ((p.he === 'phuong' || p.he === 'tan') && !p.lai) {
        p.lai = 1;
        p.mau = p.day * 0.5;
        this.su.push({ k: 'taisinh', p });
        return;
      } // phượng hoàng sống lại một lần
      (p.k === 'gai' ? this.dat : this.o)[p.c][p.h] = null;
      this.mat = (this.mat ?? 0) + 1;
      this.su.push({ k: 'chet', p });
      if (p.k === 'bay' && p.he === 'vac') this.noNho(p, 1.7, 550);
    }
    noNho(p, R, n) {
      this.no(p.c, p.h + 0.2, R, n, null, 0);
      this.su.push({ k: 'no', c: p.c, y: p.h + 0.2, R, nho: 1 });
    }
    /** Cây chịu n máu đau; vỏ bí đỡ trước. */
    dauCay(p, n) {
      p.dau = 0.1;
      if (p.vo > 0) {
        p.vo -= n;
        if (p.vo <= 0) {
          const vk = p.vk;
          p.vo = 0;
          p.vk = null;
          this.su.push({ k: 'vovo', p });
          if (vk === 'lua') this.noNho(p, 1.5, 300);
        }
        return;
      }
      p.mau -= p.he === 'da' ? n * 0.65 : n;
      if (p.k === 'bay' && p.he === 'vac' && p.mau > 0) {
        const k = p.mau / p.day,
          nut = k <= 0.33 ? 2 : k <= 0.66 ? 1 : 0;
        if (nut > (p.nut ?? 0)) {
          p.nut = nut;
          this.noNho(p, 1.4 + nut * 0.1, 140 + nut * 50);
        }
      }
      if (p.mau <= 0) this.chet(p);
    }
    /** Cây lai đánh trả kẻ đang cắn nó. */
    canLai(e, p, dt) {
      if (p.vo > 0) {
        if (p.vk === 'lua') this.danh(e, 24 * dt, null, 'gai');
        else if (p.vk === 'gai') this.danh(e, 34 * (this.co('gai') ? 1.45 : 1) * dt, null, 'gai');
        else if (p.vk === 'soi') {
          e.cham = Math.max(e.cham, 0.5);
          if ((p.tb = (p.tb ?? 1.6) - dt) <= 0) {
            p.tb = 2.6;
            e.choang = Math.max(e.choang, e.k === 'vua' ? 0.2 : 0.8);
            this.su.push({ k: 'dongbang', e });
          }
        }
      }
      if (p.k !== 'bay') return;
      if (p.he === 'lua') this.danh(e, 26 * p.sao * dt, null, 'gai');
      else if (p.he === 'da') this.danh(e, 36 * p.sao * dt, null, 'gai');
      else if (p.he === 'soi') e.cham = Math.max(e.cham, 0.5);
      else if (p.he === 'buom') {
        p.gop = (p.gop ?? 0) + LUN[e.k].can * dt;
        if (p.gop > 260) {
          p.gop = 0;
          this.roiNang(p.c, p.h + 0.4, 25, 'cay');
        }
      } else if (p.he === 'sam' && !(p.tr > 0) && !(p.bang > 0)) {
        p.tr = 3;
        p.phun = 0.5;
        const y = p.h + 0.5;
        for (const q of this.lun)
          if (!q.ha && !q.ngam && Math.hypot(q.x - p.c, (q.y - y) * 0.95) <= 1.9) {
            this.danh(q, [0, 30, 54, 86][p.sao], null, 'het');
            q.y = Math.max(-0.5, q.y - (q.k === 'to' ? 0.18 : q.k === 'vua' ? 0.05 : 0.55));
            q.choang = Math.max(q.choang, 0.3);
          }
        this.su.push({ k: 'het', p, rung: 1 });
      }
    }

    /* ---- lùn ---- */
    lunDi(dt) {
      const { chieu, troi, nuoc } = this.cfg,
        troiNhanh = troi === 'hoang' ? 1.08 : 1;
      for (const e of this.lun) {
        if (e.ha) continue;
        const L = LUN[e.k];
        e.t += dt;
        if (e.dau > 0) e.dau -= dt;
        if (e.vung > 0) e.vung -= dt;
        if (e.nong > 0) e.nong -= dt;
        e.an = Math.max(0, e.an - dt);
        e.x += (e.c - e.x) * Math.min(1, dt * 5);
        if (e.choang > 0) {
          e.choang -= dt;
          continue;
        }
        const cham = e.cham > 0 ? 0.5 : 1;
        e.cham = Math.max(0, e.cham - dt);
        if (e.ngam) {
          e.y += L.di * dt * cham * 1.25;
          if (e.y > (chieu.dao ? 7.85 : 3.5)) {
            e.ngam = false;
            e.len = chieu.dao;
            this.su.push({ k: 'troi', e });
          }
          continue;
        }
        if (e.k === 'vua' && !this.vuaLam(e, dt)) continue;
        if (e.k === 'noi' && chieu.noi && !e.trong) this.goNoi(e, dt * cham);
        if (e.k === 'nem' && this.nemDa(e, dt * cham)) continue;
        /* mép trước của lùn: đi xuống thì ở dưới, kẻ vòng sau lưng đi ngược lên thì ở trên */
        const mep = e.y + (e.len ? -0.42 : 0.42),
          h = Math.floor(mep),
          p = h >= 0 && h < HANG ? this.cay(e.c, h) : null,
          chan = p && p.k !== 'vac' && (e.len ? mep > h + 0.38 : mep < h + 0.62);
        if (chan) {
          const cao = p.k === 'bay' || (p.vo > 0 && p.vk === 'gai') || this.dat[e.c][h]?.he === 'bay';
          if (e.nhay && !cao) {
            e.nhay = false;
            e.bay = 0.55;
            e.y = h + 0.75;
            this.su.push({ k: 'nhay', e });
            continue;
          }
          if (e.nhay) {
            e.nhay = false;
            this.su.push({ k: 'vuong', e });
          }
          e.an = 0.15;
          this.canLai(e, p, dt);
          if (!e.ha) this.dauCay(p, L.can * dt * cham * (e.cau ? 1.35 : 1));
          continue;
        }
        if (e.bay > 0) e.bay -= dt;
        const di =
          L.di *
          dt *
          cham *
          troiNhanh *
          (e.cau ? 1.35 : 1) *
          (nuoc && e.c === NUOC ? 0.85 : 1) *
          (e.k === 'nhanh' && !e.nhay ? 0.62 : 1);
        if (e.len) {
          e.y -= di;
          if (e.y < -0.2) e.len = false;
          continue;
        } // ăn ngược hết làn thì quay lại đi xuống
        e.y += di * (e.k === 'vua' ? (e.xong || e.mau < e.day * 0.4 ? 0.8 : e.y > 2.2 ? 0 : 1) : 1);
        if (e.y > NOP) {
          if (this.bu[e.c]) {
            this.bu[e.c] = 0;
            this.chay.push({ c: e.c, y: 8.1, da: new Set() });
            this.su.push({ k: 'bu', c: e.c });
          } else if (!this.chay.some((b) => b.c === e.c) && e.y > HANG + 0.35) {
            this.xong = -1;
            this.su.push({ k: 'thua', e });
            return;
          }
        }
      }
    }
    /** Lùn đội nồi gõ nồi: cây gần nhất trong làn choáng, làm chậm ba phần mười trong hơn ba giây. */
    goNoi(e, dt) {
      if (e.y < -0.2 || (e.go = (e.go ?? 3.5) - dt) > 0) return;
      let p = null;
      for (let h = Math.max(0, Math.floor(e.y)); h < Math.min(HANG, e.y + 4.5); h++) {
        const q = this.cay(e.c, h);
        if (q && q.k !== 'vac') {
          p = q;
          break;
        }
      }
      if (!p) {
        e.go = 0.8;
        return;
      }
      e.go = 6.4;
      e.vung = 0.45;
      p.met = 3.2;
      this.su.push({ k: 'gonoi', e, p });
    }
    /** Lùn ném đá: đứng xa ném vào cây ở hàng sau cùng. Trả true khi nó đang đứng ném. */
    nemDa(e, dt) {
      if (e.y < 1.1 || !(e.da > 0) || e.mau <= e.day * 0.35) return false;
      let p = null;
      for (let h = HANG - 1; h > e.y + 0.6 && !p; h--) {
        const q = this.cay(e.c, h);
        if (q && q.k !== 'vac') p = q;
      }
      if (!p) return false;
      if ((e.nt = (e.nt ?? 2.4) - dt) <= 0) {
        e.nt = 6;
        e.da -= 1;
        e.vung = 0.45;
        this.nemToi(e, p, 95);
        this.su.push({ k: 'nemda', e });
      }
      return true;
    }
    nemToi(e, p, n, o = {}) {
      this.daBay.push({ c: p.c, h: p.h, x0: e.x, y0: e.y, t: 0, lau: 1.05, n, ...o });
    }
    caySong() {
      return this.o.flat().filter((p) => p && !p.da && p.k !== 'vac');
    }
    /**
     * Vua lùn: gọi quân, ném củ cải vào cây, đổi làn; gần gục hoặc đứng lâu quá LI giây thì xông thẳng, để ván nào cũng
     * ngã ngũ.
     */
    vuaLam(e, dt) {
      const { kv } = this.cfg;
      if (!e.xong && e.t > LI) {
        e.xong = true;
        this.su.push({ k: 'gian', e });
      }
      e.goi -= dt;
      if (e.goi <= 0) {
        e.goi = e.mau < e.day * 0.5 ? 7 : 9.5;
        e.luot = (e.luot ?? 0) + 1;
        if (e.luot % 3 === 0) {
          const c = e.c + (e.c === 0 ? 1 : e.c === 4 ? -1 : this.r() < 0.5 ? 1 : -1);
          if (!this.cay(c, Math.floor(e.y + 0.42))) e.c = c;
        }
        for (const d of [-1, 1]) {
          const c = e.c + d;
          if (c >= 0 && c < COT && this.lun.length < 26)
            this.them(e.luot % 4 === 3 ? 'noi' : 'thuong', c, Math.max(-0.5, e.y - 0.3));
        }
        e.an = 0.6;
        this.su.push({ k: 'goi', e });
      }
      e.nem = (e.nem ?? 4) - dt;
      if (e.nem <= 0) {
        e.nem = 3.4;
        const ds = this.caySong();
        if (ds.length) {
          const p = ds[Math.floor(this.r() * ds.length)];
          this.su.push({ k: 'nem', e, p, kv });
          this.dauCay(p, kv === 'lua' ? 105 : 130);
          p.dau = 0.2;
          if (kv === 'bang') p.bang = Math.max(p.bang ?? 0, 2.2);
          if (kv === 'lua')
            for (const q of ds)
              if (q !== p && Math.abs(q.c - p.c) <= 1 && Math.abs(q.h - p.h) <= 1 && this.o[q.c][q.h] === q)
                this.dauCay(q, 28);
        }
      }
      return true;
    }
    /** Vua còn nửa máu: mỗi kiểu vua một chiêu lớn, dùng một lần. */
    vuaNua(e) {
      const { kv } = this.cfg,
        ben = [e.c - 1, e.c + 1]
          .filter((c) => c >= 0 && c < COT)
          .sort((a, b) => this.lun.filter((x) => x.c === a).length - this.lun.filter((x) => x.c === b).length);
      this.su.push({ k: 'nua', e, kv });
      if (kv === 'lua') {
        const ds = this.caySong();
        for (let i = 0; i < 5 && ds.length; i++)
          this.nemToi(e, ds.splice(Math.floor(this.r() * ds.length), 1)[0], 110, { t: -i * 0.22, lua: 1 });
      } else if (kv === 'bang') {
        for (const p of this.caySong()) if (p.c === e.c || p.c === ben[0]) p.bang = Math.max(p.bang ?? 0, 3.6);
        for (const c of ben) this.them('nhanh', c, Math.max(-0.5, e.y - 0.2));
      } else if (kv === 'dem') {
        for (let i = 0, n = 0; i < 40 && n < 2; i++) {
          const c = Math.floor(this.r() * COT),
            h = 1 + Math.floor(this.r() * 4);
          if (this.o[c][h] || this.dat[c][h] || this.nuocO(c, h)) continue;
          this.o[c][h] = { k: 'bia', da: true };
          const x = this.them(n ? 'thuong' : 'noi', c, h + 0.55);
          x.choang = 1;
          this.su.push({ k: 'bia', e: x, c, h, moc: 1 });
          n += 1;
        }
      } else {
        const x = this.them('to', ben[0], Math.max(-0.5, e.y - 0.4));
        x.mau = x.day *= 0.45;
      }
    }
  }
  const TO_SO_VAC = 1.9; // lùn khổng lồ sợ Vạc Nổ: để dành đúng lúc thì một vạc hạ một tên
  const LI = 80; // vua lùn chờ lâu nhất chừng này giây
  globalThis.VuonLuat = {
    COT,
    HANG,
    NUOC,
    CAY,
    LUN,
    LAI,
    VUA,
    TROI,
    BUA,
    THE_BUA,
    TINH_MAX,
    BO_QUA,
    man,
    choMan,
    timLai,
    theCua,
    moLai,
    nongAm,
    Tran,
    rng,
  };
})();
